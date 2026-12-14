/* Trang lo trinh cua 1 bai hoc kieu "Thap den long" (cô Thùy chon 2026-12-14): moi buoc la 1 chiec den
   treo tren day, buoc cuoi la ruong kho bau. Chi ve giao dien — buoc nao xong, diem, luu bai
   van do app.js tinh nhu cu. app.js goi:
     DenLong.ve(o)      -> html khung den + the "Den tiep theo"
     DenLong.thap(o)    -> man "Vua thap them 1 den" sau khi xong 1 buoc                        */
(function () {
  'use strict';
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  // s: sang (da thap) | nay (dang cho em) | toi (chua toi)
  function den(s, so) {
    var mat = s === 'toi' ? '<text class="dl-so" x="50" y="67" text-anchor="middle" font-size="26" font-weight="800">' + so + '</text>'
      : '<g fill="#3a2320"><circle cx="40" cy="60" r="3"/><circle cx="60" cy="60" r="3"/></g>' +
        '<path d="M44 67q6 ' + (s === 'nay' ? 8 : 6) + ' 12 0" stroke="#3a2320" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<g fill="#ff9d8a" opacity=".7"><circle cx="33" cy="67" r="4"/><circle cx="67" cy="67" r="4"/></g>';
    return '<svg class="dl-svg is-' + s + '" viewBox="0 0 100 130" aria-hidden="true" focusable="false">' +
      (s === 'toi' ? '' : '<circle class="dl-quang" cx="50" cy="58" r="' + (s === 'nay' ? 62 : 54) + '"/>') +
      '<path class="dl-moc" d="M50 0v20" stroke-width="3"/>' +
      '<rect class="dl-nap" x="36" y="18" width="28" height="10" rx="4" stroke-width="3"/>' +
      '<ellipse class="dl-than" cx="50" cy="58" rx="40" ry="33" stroke-width="3.5"/>' +
      '<path class="dl-nan" d="M50 26c-22 10-22 54 0 64M50 26c22 10 22 54 0 64" stroke-width="3" fill="none"/>' + mat +
      '<rect class="dl-nap" x="36" y="88" width="28" height="9" rx="4" stroke-width="3"/>' +
      '<path class="dl-tua" d="M50 97v22M44 99v14M56 99v14" stroke-width="3" stroke-linecap="round"/></svg>';
  }
  function ruong(mo) { return '<img class="dl-ruong" src="/images/game/kt-chest-' + (mo ? 'open' : 'closed') + '.svg" alt="" width="120" height="116">'; }

  // Loi moi ngan cho tung buoc — noi viec em SE LAM, khong liet ke dai
  var LOI = {
    warmup: ['Nhìn tranh, đoán từ', 'Đoán sai cũng không sao!'],
    vocab: ['Làm quen từ mới', 'Mỗi chặng vài từ: đoán nghĩa, lật thẻ, đố nhanh.'],
    dialog: ['Xem các bạn nói gì', 'Nghe trước, rồi mở từng tin nhắn. Đóng vai luôn nếu em thích.'],
    khoa: ['Nghe bài khoá', 'Nghe một lượt, đọc theo, rồi trả lời vài câu.'],
    grammar: ['Học cách đặt câu', 'Xem ví dụ rồi tự làm ngay vài câu.'],
    game: ['Chọn trò em thích', 'Nối câu, điền từ, xếp câu… Làm 2 dạng, đúng từ 70% là đèn sáng.'],
    speak: ['Nói về chính em', 'Trả lời vài câu hỏi thật về em.'],
    writing: ['Viết bằng chữ của em', 'Viết xong máy chấm và chỉ chỗ cần sửa.'],
    retell: ['Kể lại bằng lời của em', 'Nhìn gợi ý rồi kể, máy chấm xem đủ ý chưa.'],
    final: ['Mở rương kho báu', 'Khoảng 30 câu trộn cả bài, đúng từ 70% là rương mở.']
  };
  function loi(b) {
    var l = LOI[b.key === 'dialog' && /khoá/.test(b.title) ? 'khoa' : b.key] || [b.title, ''];
    return { t: l[0], d: l[1] };
  }
  // Buoc ngan thi noi ro may phut; buoc dai khong doa em bang con so
  function phut(b) { return b.min <= 3 ? 'chỉ ' + b.min + ' phút' : b.min <= 5 ? 'khoảng ' + b.min + ' phút' : ''; }
  function ten(b) { return b.key === 'final' ? 'Về đích' : b.title; }

  function cung(t, cao, vong) { return cao + vong * Math.sin(Math.PI * t); }
  function day(cls, hai, cao, vong, h) {
    var d = [];
    for (var i = 0; i <= 60; i++) d.push((i / 60 * 100).toFixed(2) + ' ' + cung(hai ? (i === 60 ? 1 : (i / 60 * 2) % 1) : i / 60, cao, vong).toFixed(1));
    return '<svg class="dl-day ' + cls + '" viewBox="0 0 100 ' + h + '" preserveAspectRatio="none" aria-hidden="true"><path d="M' + d.join('L') + '" vector-effect="non-scaling-stroke" fill="none"/></svg>';
  }
  var DOI = '<svg class="dl-doi" viewBox="0 0 1200 130" preserveAspectRatio="none" aria-hidden="true"><path class="dl-doi-1" d="M0 70Q180 0 380 60T800 50T1200 40V130H0Z"/><path class="dl-doi-2" d="M0 100Q260 40 560 92T1200 78V130H0Z"/></svg>';

  /* o.buoc: [{ i (so thu tu goc), key, title, min, xong, thu (chua dat…), dang (lam do) }] — da bo buoc bai khong co
     o.nay: vi tri trong o.buoc cua den tiep theo (-1 = xong het); o.vua: key buoc vua thap; o.the: html the khi xong het */
  function ve(o) {
    var n = o.buoc.length, hang1 = Math.floor(n / 2);
    var ds = o.buoc.map(function (b, j) {
      var la = b.xong ? 'sang' : j === o.nay ? 'nay' : 'toi', cuoi = b.key === 'final';
      var x = (j + 0.5) / n, h = j < hang1 ? 0 : 1, m = h ? n - hang1 : hang1, mx = ((h ? j - hang1 : j) + 0.5) / m;
      var y = cuoi ? 96 : cung((x * 2) % 1, 34, 42) - 2, my = h * 140 + (cuoi ? 48 : cung(mx, 20, 18) - 1);
      var chu = b.xong ? (cuoi ? 'đã mở' : '✓ đã thắp') : b.thu ? 'chưa đạt' : b.dang ? 'đang làm dở' : la === 'nay' ? 'đang chờ em' : cuoi ? 'mở rương' : '';
      return '<li class="dl-den is-' + la + (cuoi ? ' la-ruong' : '') + (b.thu ? ' is-thu' : '') + (o.vua === b.key ? ' vua-thap' : '') +
        '" style="--x:' + (x * 100).toFixed(2) + '%;--y:' + y.toFixed(1) + 'px;--mx:' + (mx * 100).toFixed(2) + '%;--my:' + my.toFixed(1) + 'px;--r:' + (100 / n).toFixed(2) + '%;--mr:' + (100 / m).toFixed(2) + '%">' +
        '<button type="button" class="dl-bam" data-path-step="' + b.i + '" aria-label="' + esc((cuoi ? 'Rương: Kiểm tra cuối bài' : 'Đèn ' + (j + 1) + ': ' + b.title) + (chu ? ' — ' + chu.replace('✓ ', '') : '')) + '">' +
        (cuoi ? ruong(b.xong) : den(la, j + 1)) + '<b>' + esc(ten(b)) + '</b>' + (chu ? '<small>' + chu + '</small>' : '') + '</button></li>';
    }).join('');
    var b = o.buoc[o.nay], the;
    if (b) {
      var l = loi(b), p = phut(b);
      the = '<div class="dl-chu"><p class="dl-nhan">' + (b.dang ? 'Em đang làm dở phần này' : b.thu ? 'Chưa đạt — thử lại một lần nữa nhé' : (b.key === 'final' ? 'Chặng cuối' : 'Đèn tiếp theo') + (p ? ' · ' + p : '')) + '</p>' +
        '<h2 class="dl-ten">' + esc(l.t) + '</h2><p class="dl-ta' + (b.thu ? ' la-thu' : '') + '">' + esc(b.thu || l.d + (b.sgk ? ' Nhớ có Bài tập SGK.' : '')) + '</p></div>' +
        '<button type="button" class="dl-nut" data-path-step="' + b.i + '">' + (b.dang ? 'Làm tiếp' : b.thu ? 'Thử lại' : b.key === 'final' ? 'Mở rương' : 'Chơi ngay') + ' <span aria-hidden="true">▶</span></button>';
    } else the = o.the;
    return '<div class="dl-san">' + DOI + '<div class="dl-tren">' +
      day('dl-may', true, 34, 42, 110) + day('dl-dt', false, 20, 18, 60) + day('dl-dt dl-dt2', false, 20, 18, 60) +
      '<ol class="dl-ds">' + ds + '</ol></div>' +
      '<div class="dl-duoi"><img class="dl-gau" src="/images/game/luot-gautruc.svg" alt="" width="190" height="190"><div class="dl-the">' + the + '</div></div></div>';
  }

  var KHEN = [['Giỏi quá!', '太棒了！'], ['Tuyệt vời!', '真棒！'], ['Làm tốt lắm!', '做得好！'], ['Chăm quá!', '你真努力！']];
  /* o.buoc/o.vua nhu ve(); o.sau: buoc tiep theo (trong o.buoc) hoac null; o.dung,o.tong,o.chuoi,o.sao: so that (co thi hien)
     o.tiep(), o.nghi(): hai lua chon; o.xemLai: true -> co nut dong de xem lai phan vua lam */
  function thap(o) {
    var cu = document.getElementById('dlThap');
    if (cu) return;
    var vt = 0;
    o.buoc.forEach(function (b, j) { if (b.key === o.vua) vt = j; });
    var k = o.tong && o.dung / o.tong < 0.6 ? ['Xong rồi!', '加油！'] : KHEN[vt % KHEN.length];
    var con = o.buoc.filter(function (b) { return !b.xong && b.key !== 'final'; }).length;
    var moRoi = o.buoc.some(function (b) { return b.key === 'final' && b.xong; });
    var vien = (o.tong ? '<span class="dl-vien">Đúng ' + o.dung + '/' + o.tong + '</span>' : '') +
      (o.chuoi ? '<span class="dl-vien"><img src="/images/game/kt-flame.svg" alt="" width="20" height="20">' + o.chuoi + ' ngày liền</span>' : '') +
      (o.sao ? '<span class="dl-vien"><img src="/images/game/kt-star.svg" alt="" width="20" height="20">Hôm nay ' + o.sao + ' sao</span>' : '');
    var s = o.sau, l = s && loi(s), p = s && phut(s);
    var box = document.createElement('div');
    box.id = 'dlThap';
    box.className = 'dl-man';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'dlThapT');
    box.innerHTML = '<div class="dl-man-trong"><p class="dl-nhan">Vừa thắp thêm 1 đèn!</p><div class="dl-to">' + den('sang', vt + 1) + '</div>' +
      '<h2 id="dlThapT" class="dl-khen">' + k[0] + ' <span lang="zh">' + k[1] + '</span></h2>' + (vien ? '<div class="dl-viens">' + vien + '</div>' : '') +
      '<div class="dl-nho" aria-hidden="true">' + o.buoc.map(function (b, j) {
        return '<span>' + (b.key === 'final' ? ruong(b.xong) : den(b.xong ? 'sang' : b === s ? 'nay' : 'toi', j + 1)) + '</span>';
      }).join('') + '</div>' +
      '<p class="dl-con">' + (con ? 'Còn ' + con + ' đèn nữa' + (moRoi ? ' là sáng cả dây' : ' là tới rương kho báu') : moRoi ? 'Cả dây đèn đã sáng!' : 'Đủ đèn rồi, mở rương thôi!') + '</p>' +
      '<div class="dl-the">' + (s ? '<p class="dl-nhan">Tiếp theo' + (p ? ' · ' + p : '') + '</p><p class="dl-ten">' + esc(l.t) + '</p>' : '<p class="dl-ten">Em đã đi hết bài này</p>') +
      '<button type="button" class="dl-nut" data-dl="tiep">' + (s ? (s.key === 'final' ? 'Mở rương' : 'Chơi tiếp') : 'Xem kết quả') + ' <span aria-hidden="true">▶</span></button>' +
      '<button type="button" class="dl-nghi" data-dl="nghi">Nghỉ ở đây, mai học tiếp</button></div></div>' +
      (o.xemLai ? '<button type="button" class="dl-x" data-dl="dong" aria-label="Đóng, xem lại phần vừa làm">✕</button>' : '');
    document.body.appendChild(box);
    document.documentElement.classList.add('dl-khoa');
    var truoc = document.activeElement;
    function dong(lam) {
      document.removeEventListener('keydown', phim, true);
      document.documentElement.classList.remove('dl-khoa');
      box.remove();
      if (lam) lam();
      else if (truoc && truoc.focus) truoc.focus();
    }
    function phim(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); dong(); return; }
      if (e.key !== 'Tab') return;
      var nut = box.querySelectorAll('button'), dau = nut[0], cuoi = nut[nut.length - 1];
      if (e.shiftKey && document.activeElement === dau) { e.preventDefault(); cuoi.focus(); }
      else if (!e.shiftKey && document.activeElement === cuoi) { e.preventDefault(); dau.focus(); }
    }
    document.addEventListener('keydown', phim, true);
    box.addEventListener('click', function (e) {
      var t = e.target.closest('[data-dl]');
      if (!t) return;
      var v = t.getAttribute('data-dl');
      dong(v === 'tiep' ? o.tiep : v === 'nghi' ? o.nghi : null);
    });
    box.querySelector('[data-dl="tiep"]').focus({ preventScroll: true });
  }

  window.DenLong = { ve: ve, thap: thap };
})();
