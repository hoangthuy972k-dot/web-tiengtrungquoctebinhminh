/* Thiệp chúc Tết chữ Hán (/thiep-tet, 2026-12-26 — cô: "làm hết" danh sách ý tưởng, việc 1).
   Em chọn một câu chúc 4 chữ → nghe đọc, xem viết từng nét (HanziWriter + /api/net-chu), tập viết →
   ghi tên người nhận / người gửi / lời nhắn → chọn mẫu → thiệp vẽ trên canvas (vẽ tay bằng code, không dùng ảnh
   của ai) → Gửi (Web Share, có ảnh) hoặc Lưu ảnh. Đã đăng nhập: lần đầu mỗi ngày làm xong thiệp được +3 sao.
   Lựa chọn lưu ở localStorage hyv_thiep. /thiep-tet?cau=新年快乐 chọn sẵn câu (trang /bai-tet dẫn sang). */
(function () {
  'use strict';

  var CAU = [
    { zh: '新年快乐', py: 'xīnnián kuàilè', vn: 'Chúc mừng năm mới', hv: 'Tân niên khoái lạc', khi: 'Câu chúc phổ biến nhất, chúc ai cũng hợp.' },
    { zh: '万事如意', py: 'wànshì rúyì', vn: 'Vạn sự như ý', hv: 'Vạn sự như ý', khi: 'Chúc mọi việc đều suôn sẻ như mong muốn.' },
    { zh: '身体健康', py: 'shēntǐ jiànkāng', vn: 'Sức khoẻ dồi dào', hv: 'Thân thể kiện khang', khi: 'Hợp chúc ông bà, bố mẹ, thầy cô.' },
    { zh: '学习进步', py: 'xuéxí jìnbù', vn: 'Học hành tiến bộ', hv: 'Học tập tiến bộ', khi: 'Chúc bạn bè cùng lớp, em nhỏ đang đi học.' },
    { zh: '心想事成', py: 'xīn xiǎng shì chéng', vn: 'Muốn gì được nấy', hv: 'Tâm tưởng sự thành', khi: 'Chúc điều mong ước trong lòng đều thành.' },
    { zh: '恭喜发财', py: 'gōngxǐ fācái', vn: 'Chúc phát tài', hv: 'Cung hỷ phát tài', khi: 'Câu chúc làm ăn, hay nghe khi mừng tuổi.' },
    { zh: '阖家幸福', py: 'héjiā xìngfú', vn: 'Cả nhà hạnh phúc', hv: 'Hạp gia hạnh phúc', khi: 'Chúc cả gia đình người nhận.' },
    { zh: '平安喜乐', py: 'píng\'ān xǐlè', vn: 'Bình an, vui vẻ', hv: 'Bình an hỷ lạc', khi: 'Lời chúc nhẹ nhàng, ấm áp.' },
    { zh: '年年有余', py: 'niánnián yǒu yú', vn: 'Năm nào cũng dư dả', hv: 'Niên niên hữu dư', khi: '余 đồng âm với 鱼 (cá) nên Tết hay vẽ cá.' },
    { zh: '金榜题名', py: 'jīnbǎng tímíng', vn: 'Thi đỗ bảng vàng', hv: 'Kim bảng đề danh', khi: 'Chúc người sắp đi thi, ví dụ thi HSK!' },
    { zh: '马到成功', py: 'mǎ dào chénggōng', vn: 'Làm gì cũng thành công', hv: 'Mã đáo thành công', khi: 'Chúc khởi đầu việc gì cũng thắng lợi.' },
    { zh: '大吉大利', py: 'dàjí dàlì', vn: 'Đại cát đại lợi', hv: 'Đại cát đại lợi', khi: 'Chúc may mắn, thuận lợi mọi bề.' }
  ];
  // Năm âm lịch (khớp BANG của tet-trang-chu.js): yx = hết Rằm tháng Giêng
  var NAM = [
    { nam: 2027, yx: '2027-02-20', gc: '丁未', gcVn: 'Đinh Mùi', con: 'Dê', conZh: '羊', conPy: 'yáng' },
    { nam: 2028, yx: '2028-02-09', gc: '戊申', gcVn: 'Mậu Thân', con: 'Khỉ', conZh: '猴', conPy: 'hóu' },
    { nam: 2029, yx: '2029-02-27', gc: '己酉', gcVn: 'Kỷ Dậu', con: 'Gà', conZh: '鸡', conPy: 'jī' },
    { nam: 2030, yx: '2030-02-17', gc: '庚戌', gcVn: 'Canh Tuất', con: 'Chó', conZh: '狗', conPy: 'gǒu' }
  ];
  var MAU = [
    { k: 'do', ten: 'Đỏ – vàng', nen: ['#c8372d', '#8f1d1a'], chu: '#ffe9b0', phu: '#ffd56b', o: '#d93a2b', oVien: '#ffc83d', oChu: '#fff6d6', hoa: '#ffc21c', vien: '#ffc83d', moc: 'rgba(255,214,107,.10)' },
    { k: 'dao', ten: 'Hoa đào', nen: ['#fff3ef', '#ffd3dc'], chu: '#5a1430', phu: '#b4234a', o: '#d93a2b', oVien: '#2b1d3a', oChu: '#fff6d6', hoa: '#f58aa8', vien: '#e0597c', moc: 'rgba(217,58,43,.07)' },
    { k: 'mai', ten: 'Hoa mai', nen: ['#fff8e2', '#ffe39a'], chu: '#4a2a10', phu: '#a4411c', o: '#c8372d', oVien: '#2b1d3a', oChu: '#ffe9a8', hoa: '#ffb800', vien: '#d9902a', moc: 'rgba(200,55,45,.07)' }
  ];
  var KHOA = 'hyv_thiep', KHOA_SAO = 'hyv_thiep_sao';

  function $(s) { return document.querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function homNay() { return new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10); }
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  function noi(t) {
    if (!t) return;
    if (window.DocZh) { window.DocZh.doc(t, { m: 'tu' }); return; }
    try { var u = new SpeechSynthesisUtterance(t); u.lang = 'zh-CN'; u.rate = 0.8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { /* may khong doc */ }
  }

  var h0 = homNay(), N = NAM.filter(function (x) { return x.yx >= h0; })[0] || NAM[NAM.length - 1];
  CAU.push({ zh: N.conZh + '年大吉', py: N.conPy + ' nián dàjí', vn: 'Năm ' + N.con + ' đại cát', hv: N.gcVn + ' đại cát', khi: 'Câu chúc riêng cho năm con ' + N.con + ' (' + N.gcVn + ').' });

  var luu = {};
  try { luu = JSON.parse(localStorage.getItem(KHOA) || '{}') || {}; } catch (e) { luu = {}; }
  var chon = Math.max(0, CAU.map(function (c) { return c.zh; }).indexOf(luu.cau));
  try { var q = new URLSearchParams(location.search).get('cau'); var qi = CAU.map(function (c) { return c.zh; }).indexOf(q); if (qi >= 0) chon = qi; } catch (e) { /* bo qua */ }
  var mau = Math.max(0, MAU.map(function (m) { return m.k; }).indexOf(luu.mau));
  var a0 = auth();
  $('#ttGui').value = luu.gui || '';
  $('#ttTu').value = luu.tu != null ? luu.tu : (a0 && a0.user && (a0.user.name || a0.user.displayName)) || '';
  $('#ttNhan').value = luu.nhan || '';
  $('#ttPy').checked = luu.py !== false;
  $('#ttNam').innerHTML = 'Tết <span lang="zh">' + N.gc + '</span> ' + N.gcVn + ' · năm con ' + N.con + ' ' + N.nam;

  function ghiLuu() {
    try { localStorage.setItem(KHOA, JSON.stringify({ cau: CAU[chon].zh, mau: MAU[mau].k, gui: $('#ttGui').value, tu: $('#ttTu').value, nhan: $('#ttNhan').value, py: $('#ttPy').checked })); } catch (e) { /* bo qua */ }
  }

  /* ---------------- bước 1: câu chúc + học đọc, học viết ---------------- */
  function veCau() {
    $('#ttCau').innerHTML = CAU.map(function (c, i) {
      return '<button type="button" role="radio" class="tt-cau' + (i === chon ? ' is-chon' : '') + '" aria-checked="' + (i === chon) + '" data-cau="' + i + '">' +
        '<span class="tt-cau-zh" lang="zh">' + esc(c.zh) + '</span><span class="tt-cau-vn">' + esc(c.vn) + '</span></button>';
    }).join('');
  }
  var hwHua = null, viet = [], vietChon = 0, tokHoc = 0;
  function napHW() {
    if (typeof HanziWriter !== 'undefined') return Promise.resolve();
    if (hwHua) return hwHua;
    hwHua = new Promise(function (ok) {
      var s = document.createElement('script');
      s.src = '/js/vendor/hanzi-writer.min.js';
      s.onload = ok; s.onerror = ok;
      document.head.appendChild(s);
    });
    return hwHua;
  }
  var netNho = {};
  function layNet(c) {
    if (netNho[c]) return Promise.resolve(netNho[c]);
    return fetch('/api/net-chu/' + encodeURIComponent(c)).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d) netNho[c] = d; return d; }).catch(function () { return null; });
  }
  function veHoc() {
    var c = CAU[chon], tok = ++tokHoc;
    viet.forEach(function (w) { try { w && w.cancelQuiz(); } catch (e) { /* bo qua */ } });
    viet = []; vietChon = 0;
    var chu = Array.from(c.zh);
    $('#ttHoc').innerHTML =
      '<div class="tt-hoc-dau">' +
        '<button type="button" class="tt-hoc-zh" data-noi lang="zh" aria-label="Nghe ' + esc(c.zh) + '">' + esc(c.zh) + '</button>' +
        '<div class="tt-hoc-chu"><b>' + esc(c.py) + '</b><span>' + esc(c.vn) + ' · Hán Việt: <i>' + esc(c.hv) + '</i></span><small>' + esc(c.khi) + '</small></div>' +
      '</div>' +
      '<div class="tt-o-viet" role="group" aria-label="Viết từng chữ">' + chu.map(function (x, i) {
        return '<button type="button" class="tt-o' + (i === 0 ? ' is-chon' : '') + '" data-o="' + i + '" aria-label="Chữ ' + esc(x) + '"><span class="tt-o-cho" lang="zh">' + esc(x) + '</span></button>';
      }).join('') + '</div>' +
      '<p class="tt-hoc-bao" id="ttHocBao">Chạm vào một ô để xem chữ đó viết từng nét.</p>' +
      '<div class="tt-hoc-nut">' +
        '<button type="button" data-hoc="nghe">Nghe đọc</button>' +
        '<button type="button" data-hoc="xem">Xem viết cả câu</button>' +
        '<button type="button" class="is-chinh" data-hoc="viet">Tập viết chữ đang chọn</button>' +
      '</div>';
    Promise.all([napHW()].concat(chu.map(layNet))).then(function (r) {
      if (tok !== tokHoc || typeof HanziWriter === 'undefined') return;
      chu.forEach(function (x, i) {
        var d = r[i + 1], o = document.querySelector('[data-o="' + i + '"]');
        if (!d || !o) return;
        o.innerHTML = '';
        var kt = Math.round(o.clientWidth) || 72;
        viet[i] = HanziWriter.create(o, x, {
          width: kt, height: kt, padding: 5, showOutline: true, strokeAnimationSpeed: 1.2, delayBetweenStrokes: 180, showHintAfterMisses: 3,
          strokeColor: '#1f1a17', radicalColor: '#c8372d', outlineColor: '#eadfce', highlightColor: '#e9a23b', drawingColor: '#1f1a17',
          charDataLoader: function () { return d; }
        });
      });
    });
  }
  function xemCa() {
    var bao = $('#ttHocBao'), tok = tokHoc, i = 0;
    bao.textContent = 'Xem thứ tự nét từng chữ — nét đỏ là bộ thủ.';
    (function tiep() {
      if (tok !== tokHoc || i >= viet.length) return;
      var w = viet[i++];
      if (!w) { tiep(); return; }
      w.hideCharacter();
      w.animateCharacter({ onComplete: function () { setTimeout(tiep, 250); } });
    })();
  }
  function tapViet() {
    var w = viet[vietChon], bao = $('#ttHocBao'), tok = tokHoc, x = Array.from(CAU[chon].zh)[vietChon];
    if (!w) { bao.textContent = 'Đang tải nét chữ, em thử lại sau giây lát.'; return; }
    bao.textContent = 'Vẽ từng nét chữ ' + x + ' vào ô đang sáng nhé.';
    w.quiz({
      onMistake: function () { if (tok === tokHoc) bao.textContent = 'Chưa đúng nét, thử lại nhé. Sai 3 lần sẽ có gợi ý.'; },
      onCorrectStroke: function (s) { if (tok === tokHoc) bao.textContent = 'Đúng rồi! Còn ' + s.strokesRemaining + ' nét.'; },
      onComplete: function (s) {
        if (tok !== tokHoc) return;
        var sau = vietChon + 1 < viet.length;
        bao.textContent = (s.totalMistakes ? 'Xong chữ ' + x + ' (sai ' + s.totalMistakes + ' lần).' : 'Giỏi quá, chữ ' + x + ' đúng hết!') + (sau ? ' Chạm ô tiếp theo rồi bấm Tập viết nhé.' : ' Em viết xong cả câu rồi!');
      }
    });
  }
  $('#ttCau').addEventListener('click', function (e) {
    var b = e.target.closest('[data-cau]');
    if (!b) return;
    chon = +b.getAttribute('data-cau');
    veCau(); veHoc(); ghiLuu(); veThiep();
    noi(CAU[chon].zh);
  });
  $('#ttHoc').addEventListener('click', function (e) {
    if (e.target.closest('[data-noi]')) { noi(CAU[chon].zh); return; }
    var o = e.target.closest('[data-o]');
    if (o) {
      vietChon = +o.getAttribute('data-o');
      Array.prototype.forEach.call(document.querySelectorAll('.tt-o'), function (x, i) { x.classList.toggle('is-chon', i === vietChon); });
      var w = viet[vietChon];
      if (w) { try { w.cancelQuiz(); } catch (er) { /* bo qua */ } w.hideCharacter(); w.animateCharacter(); }
      noi(Array.from(CAU[chon].zh)[vietChon]);
      return;
    }
    var b = e.target.closest('[data-hoc]');
    if (!b) return;
    var v = b.getAttribute('data-hoc');
    if (v === 'nghe') noi(CAU[chon].zh);
    else if (v === 'xem') xemCa();
    else if (v === 'viet') tapViet();
  });

  /* ---------------- bước 3: mẫu ---------------- */
  function veMau() {
    $('#ttMau').innerHTML = MAU.map(function (m, i) {
      return '<button type="button" role="radio" class="tt-mau-o' + (i === mau ? ' is-chon' : '') + '" aria-checked="' + (i === mau) + '" data-mau="' + i + '">' +
        '<span class="tt-mau-mau" style="background:linear-gradient(' + m.nen[0] + ',' + m.nen[1] + ');border-color:' + m.vien + '"><i style="background:' + m.hoa + '"></i></span>' + esc(m.ten) + '</button>';
    }).join('');
  }
  $('#ttMau').addEventListener('click', function (e) {
    var b = e.target.closest('[data-mau]');
    if (!b) return;
    mau = +b.getAttribute('data-mau');
    veMau(); ghiLuu(); veThiep();
  });

  /* ---------------- vẽ thiệp ---------------- */
  var cv = $('#ttThiep'), g = cv.getContext('2d'), W = cv.width, H = cv.height;
  var FZ = '"Noto Serif SC", "Songti SC", "SimSun", serif', FV = '"Be Vietnam Pro", system-ui, sans-serif';
  function tron(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function den(x, y, s) { // đèn lồng vẽ tay
    g.save(); g.translate(x, y); g.scale(s, s);
    g.lineWidth = 4; g.strokeStyle = '#2b1d3a'; g.lineJoin = 'round'; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, -120); g.lineTo(0, -58); g.stroke();
    g.fillStyle = '#e9a23b'; tron(-26, -62, 52, 16, 5); g.fill(); g.stroke();
    g.fillStyle = '#e2452f'; g.beginPath(); g.ellipse(0, 0, 62, 50, 0, 0, Math.PI * 2); g.fill(); g.stroke();
    g.strokeStyle = '#ffc83d'; g.lineWidth = 3;
    [[-34], [0], [34]].forEach(function (a) { g.beginPath(); g.moveTo(a[0] * .9, -46); g.quadraticCurveTo(a[0] * 1.5, 0, a[0] * .9, 46); g.stroke(); });
    g.strokeStyle = '#2b1d3a'; g.lineWidth = 4;
    g.fillStyle = '#e9a23b'; tron(-26, 46, 52, 16, 5); g.fill(); g.stroke();
    g.strokeStyle = '#e9a23b'; g.lineWidth = 5;
    [-12, 0, 12].forEach(function (dx) { g.beginPath(); g.moveTo(dx, 62); g.lineTo(dx, dx ? 96 : 108); g.stroke(); });
    g.fillStyle = '#ffd56b'; g.font = '700 40px ' + FZ; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('福', 0, 2);
    g.restore();
  }
  function bong(x, y, r, mauHoa) {
    g.fillStyle = mauHoa; g.strokeStyle = 'rgba(43,29,58,.55)'; g.lineWidth = 2;
    for (var i = 0; i < 5; i++) { var a = (i * 72 - 90) * Math.PI / 180; g.beginPath(); g.arc(x + Math.cos(a) * r * .62, y + Math.sin(a) * r * .62, r * .55, 0, Math.PI * 2); g.fill(); g.stroke(); }
    g.fillStyle = '#c8372d'; g.beginPath(); g.arc(x, y, r * .3, 0, Math.PI * 2); g.fill();
  }
  function canh(x, y, lat, mauHoa) { // cành mai / đào mọc từ góc dưới
    g.save(); g.translate(x, y); g.scale(lat ? -1.15 : 1.15, 1.15);
    g.strokeStyle = '#5b3a2a'; g.lineCap = 'round'; g.lineWidth = 12;
    g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(40, -60, 90, -100, 170, -150); g.stroke();
    g.lineWidth = 8;
    g.beginPath(); g.moveTo(70, -78); g.bezierCurveTo(70, -130, 50, -170, 40, -220); g.stroke();
    g.beginPath(); g.moveTo(120, -118); g.bezierCurveTo(170, -110, 210, -90, 250, -60); g.stroke();
    g.lineWidth = 5;
    g.beginPath(); g.moveTo(170, -150); g.bezierCurveTo(200, -180, 230, -190, 260, -210); g.stroke();
    [[40, -222, 20], [60, -170, 16], [170, -150, 19], [250, -60, 18], [262, -210, 17], [118, -118, 15], [205, -95, 14], [228, -188, 13], [20, -40, 13]].forEach(function (b) { bong(b[0], b[1], b[2], mauHoa); });
    g.restore();
  }
  function dongChu(t, x, y, maxW) { // xuống dòng theo chữ (tiếng Việt), tối đa 2 dòng
    var tu = t.split(/\s+/), dong = [], cur = '';
    tu.forEach(function (w) { var thu = cur ? cur + ' ' + w : w; if (g.measureText(thu).width > maxW && cur) { dong.push(cur); cur = w; } else cur = thu; });
    if (cur) dong.push(cur);
    return dong.slice(0, 2);
  }
  function veThiep() {
    var m = MAU[mau], c = CAU[chon], gui = $('#ttGui').value.trim(), tu = $('#ttTu').value.trim(), nhan = $('#ttNhan').value.trim();
    g.save(); g.clearRect(0, 0, W, H);
    var nen = g.createLinearGradient(0, 0, 0, H); nen.addColorStop(0, m.nen[0]); nen.addColorStop(1, m.nen[1]);
    g.fillStyle = nen; g.fillRect(0, 0, W, H);
    // chữ 福 mờ làm nền
    g.fillStyle = m.moc; g.font = '900 560px ' + FZ; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('福', W / 2, 1030);
    // khung
    g.strokeStyle = m.vien; g.lineWidth = 8; tron(34, 34, W - 68, H - 68, 34); g.stroke();
    g.lineWidth = 2.5; tron(56, 56, W - 112, H - 112, 22); g.stroke();
    canh(70, H - 70, false, m.hoa); canh(W - 70, H - 70, true, m.hoa);
    den(170, 200, 1); den(W - 170, 200, 1);
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.fillStyle = m.phu; g.font = '600 34px ' + FV; g.fillText('Tết ' + N.gcVn + ' ' + N.nam, W / 2, 150);
    g.font = '700 46px ' + FZ; g.fillText(N.gc + '年', W / 2, 210);
    var y = 330;
    if (gui) { g.fillStyle = m.chu; g.font = '600 44px ' + FV; g.fillText('Gửi ' + gui, W / 2, y); }
    // 4 ô chữ đỏ viền như câu đối dán cửa
    var chu = Array.from(c.zh), kt = 196, gap = 20, tong = chu.length * kt + (chu.length - 1) * gap, x0 = (W - tong) / 2, yo = 400;
    chu.forEach(function (ch, i) {
      var x = x0 + i * (kt + gap);
      g.save(); g.translate(x + kt / 2, yo + kt / 2); g.rotate((i % 2 ? 1 : -1) * 0.025);
      g.fillStyle = 'rgba(43,29,58,.25)'; tron(-kt / 2 + 6, -kt / 2 + 9, kt, kt, 18); g.fill();
      g.fillStyle = m.o; g.strokeStyle = m.oVien; g.lineWidth = 5; tron(-kt / 2, -kt / 2, kt, kt, 18); g.fill(); g.stroke();
      g.strokeStyle = 'rgba(255,200,61,.65)'; g.lineWidth = 2; tron(-kt / 2 + 12, -kt / 2 + 12, kt - 24, kt - 24, 10); g.stroke();
      g.fillStyle = m.oChu; g.font = '900 136px ' + FZ; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 0, 6);
      g.restore();
    });
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    y = yo + kt + 80;
    if ($('#ttPy').checked) { g.fillStyle = m.phu; g.font = '600 50px ' + FV; g.fillText(c.py, W / 2, y); y += 76; } else y += 16;
    g.fillStyle = m.chu; g.font = '800 62px ' + FV; g.fillText(c.vn, W / 2, y); y += 84;
    if (nhan) {
      g.font = 'italic 400 40px ' + FV; g.fillStyle = m.chu;
      dongChu('“' + nhan + '”', 0, 0, 820).forEach(function (d) { g.fillText(d, W / 2, y); y += 54; });
      y += 10;
    }
    if (tu) { g.fillStyle = m.phu; g.font = '700 46px ' + FV; g.fillText('— ' + tu + ' —', W / 2, Math.max(y + 20, 990)); }
    g.fillStyle = m.phu; g.globalAlpha = .85; g.font = '600 28px ' + FV; g.fillText('hihanchinese.online · Hi Hán 喜汉', W / 2, H - 82);
    g.restore();
    cv.setAttribute('aria-label', 'Thiệp chúc Tết: ' + c.zh + ', ' + c.vn + (gui ? ', gửi ' + gui : '') + (tu ? ', từ ' + tu : ''));
  }
  var hen = 0;
  ['ttGui', 'ttTu', 'ttNhan'].forEach(function (id) {
    $('#' + id).addEventListener('input', function () { clearTimeout(hen); hen = setTimeout(function () { ghiLuu(); veThiep(); }, 120); });
  });
  $('#ttPy').addEventListener('change', function () { ghiLuu(); veThiep(); });

  /* ---------------- gửi / lưu ---------------- */
  function bao(t) { $('#ttBao').textContent = t; }
  function tenFile() { return 'thiep-tet-' + CAU[chon].zh + '.png'; }
  function layBlob() { return new Promise(function (ok) { cv.toBlob(function (b) { ok(b); }, 'image/png'); }); }
  function thuongSao() {
    var a = auth();
    if (!a) return;
    try { if (localStorage.getItem(KHOA_SAO) === homNay()) return; localStorage.setItem(KHOA_SAO, homNay()); } catch (e) { return; }
    fetch('/api/stars/game', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token }, body: JSON.stringify({ n: 3, tro: 'thiep-tet' }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) { if (j && j.gameAwarded) bao($('#ttBao').textContent + ' +' + j.gameAwarded + ' sao ⭐'); })
      .catch(function () { /* bo qua */ });
  }
  var laIos = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  layBlob().then(function (b) {
    try { if (b && navigator.canShare && navigator.canShare({ files: [new File([b], tenFile(), { type: 'image/png' })] })) $('#ttGuiDi').hidden = false; } catch (e) { /* bo qua */ }
  });
  $('#ttGuiDi').addEventListener('click', function () {
    layBlob().then(function (b) {
      var f = new File([b], tenFile(), { type: 'image/png' });
      return navigator.share({ files: [f], title: 'Thiệp chúc Tết', text: CAU[chon].zh + ' — ' + CAU[chon].vn });
    }).then(function () { bao('Đã gửi thiệp. Chúc em năm mới vui vẻ!'); thuongSao(); })
      .catch(function (e) { if (!e || e.name !== 'AbortError') bao('Chưa gửi được. Em bấm "Lưu ảnh thiệp" rồi gửi ảnh nhé.'); });
  });
  $('#ttLuu').addEventListener('click', function () {
    if (laIos) { moAnh(); return; }
    layBlob().then(function (b) {
      var u = URL.createObjectURL(b), a = document.createElement('a');
      a.href = u; a.download = tenFile(); document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
      bao('Đã lưu ảnh thiệp vào máy. Em gửi cho bạn bè, người thân nhé!');
      thuongSao();
    });
  });
  // iPhone: tải file PNG hay mở ra trang trắng → hiện ảnh to, nhấn giữ để lưu vào Ảnh
  function moAnh() {
    var h = document.getElementById('ttAnh');
    if (!h) {
      h = document.createElement('dialog'); h.id = 'ttAnh'; h.className = 'tt-anh';
      h.innerHTML = '<p>Nhấn giữ vào thiệp → chọn <b>Lưu vào Ảnh</b> (hoặc Thêm vào Ảnh).</p><img alt="Thiệp chúc Tết"><button type="button" class="tt-nut-phu">Xong</button>';
      document.body.appendChild(h);
      h.querySelector('button').onclick = function () { h.close(); };
      h.addEventListener('click', function (e) { if (e.target === h) h.close(); });
    }
    h.querySelector('img').src = cv.toDataURL('image/png');
    if (h.showModal) h.showModal(); else h.setAttribute('open', '');
    bao('Lưu ảnh xong thì gửi cho bạn bè, người thân nhé!');
    thuongSao();
  }

  veCau(); veMau(); veHoc(); veThiep();
  // vẽ lại khi phông chữ tải xong (canvas không tự vẽ lại)
  if (document.fonts && document.fonts.load) {
    Promise.all([
      document.fonts.load('900 136px "Noto Serif SC"', CAU.map(function (c) { return c.zh; }).join('') + '福年' + N.gc),
      document.fonts.load('800 62px "Be Vietnam Pro"', 'Tết Gửi ê ơ ư'),
      document.fonts.load('italic 400 40px "Be Vietnam Pro"', 'ơ'),
      document.fonts.load('600 50px "Be Vietnam Pro"', 'ā')
    ]).then(veThiep, veThiep);
  }
})();
