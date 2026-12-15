/* Man khen sau khi xong 1 buoc cua lo trinh bai hoc (trang lo trinh la danh sach buoc — co Thuy
   bo day den long 2026-12-15 nhung giu man khen). Chi ve giao dien — buoc nao xong, diem, luu bai
   van do app.js tinh. app.js goi:
     DenLong.thap(o)    -> man "Xong buoc X" sau khi xong 1 buoc                                   */
(function () {
  'use strict';
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  // Chiec den long sang (hinh trang tri cua man khen)
  function den() {
    return '<svg class="dl-svg" viewBox="0 0 100 130" aria-hidden="true" focusable="false">' +
      '<circle class="dl-quang" cx="50" cy="58" r="54"/>' +
      '<path class="dl-moc" d="M50 0v20" stroke-width="3"/>' +
      '<rect class="dl-nap" x="36" y="18" width="28" height="10" rx="4" stroke-width="3"/>' +
      '<ellipse class="dl-than" cx="50" cy="58" rx="40" ry="33" stroke-width="3.5"/>' +
      '<path class="dl-nan" d="M50 26c-22 10-22 54 0 64M50 26c22 10 22 54 0 64" stroke-width="3" fill="none"/>' +
      '<g fill="#3a2320"><circle cx="40" cy="60" r="3"/><circle cx="60" cy="60" r="3"/></g>' +
      '<path d="M44 67q6 8 12 0" stroke="#3a2320" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<g fill="#ff9d8a" opacity=".7"><circle cx="33" cy="67" r="4"/><circle cx="67" cy="67" r="4"/></g>' +
      '<rect class="dl-nap" x="36" y="88" width="28" height="9" rx="4" stroke-width="3"/>' +
      '<path class="dl-tua" d="M50 97v22M44 99v14M56 99v14" stroke-width="3" stroke-linecap="round"/></svg>';
  }

  // Loi moi ngan cho buoc tiep theo — noi viec em SE LAM
  var LOI = {
    warmup: 'Nhìn tranh, đoán từ',
    vocab: 'Làm quen từ mới',
    dialog: 'Xem các bạn nói gì',
    khoa: 'Nghe bài khoá',
    grammar: 'Học cách đặt câu',
    game: 'Luyện tập: chọn trò em thích',
    speak: 'Nói về chính em',
    writing: 'Viết bằng chữ của em',
    retell: 'Kể lại bằng lời của em',
    final: 'Kiểm tra cuối bài'
  };
  function loi(b) { return LOI[b.key === 'dialog' && /khoá/.test(b.title) ? 'khoa' : b.key] || b.title; }
  // Buoc ngan thi noi ro may phut; buoc dai khong doa em bang con so
  function phut(b) { return b.min <= 3 ? 'chỉ ' + b.min + ' phút' : b.min <= 5 ? 'khoảng ' + b.min + ' phút' : ''; }

  var KHEN = [['Giỏi quá!', '太棒了！'], ['Tuyệt vời!', '真棒！'], ['Làm tốt lắm!', '做得好！'], ['Chăm quá!', '你真努力！']];
  /* o.buoc: [{ i, key, title, min, xong }] (buoc bai khong co tinh la xong); o.vua: key buoc vua xong
     o.sau: buoc tiep theo (trong o.buoc) hoac null; o.dung,o.tong,o.chuoi,o.sao: so that (co thi hien)
     o.tiep(), o.nghi(): hai lua chon; o.xemLai: true -> co nut dong de xem lai phan vua lam */
  function thap(o) {
    if (document.getElementById('dlThap')) return;
    var vt = 0;
    o.buoc.forEach(function (b, j) { if (b.key === o.vua) vt = j; });
    var vua = o.buoc[vt] || { title: '' };
    var k = o.tong && o.dung / o.tong < 0.6 ? ['Xong rồi!', '加油！'] : KHEN[vt % KHEN.length];
    var xong = o.buoc.filter(function (b) { return b.xong; }).length, n = o.buoc.length;
    var con = n - xong;
    var vien = (o.tong ? '<span class="dl-vien">Đúng ' + o.dung + '/' + o.tong + '</span>' : '') +
      (o.chuoi ? '<span class="dl-vien"><img src="/images/game/kt-flame.svg" alt="" width="20" height="20">' + o.chuoi + ' ngày liền</span>' : '') +
      (o.sao ? '<span class="dl-vien"><img src="/images/game/kt-star.svg" alt="" width="20" height="20">Hôm nay ' + o.sao + ' sao</span>' : '');
    var s = o.sau, p = s && phut(s);
    var box = document.createElement('div');
    box.id = 'dlThap';
    box.className = 'dl-man';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-labelledby', 'dlThapT');
    box.innerHTML = '<div class="dl-man-trong"><p class="dl-nhan">Xong bước ' + (vt + 1) + ': ' + esc(vua.title) + '</p><div class="dl-to">' + den() + '</div>' +
      '<h2 id="dlThapT" class="dl-khen">' + k[0] + ' <span lang="zh">' + k[1] + '</span></h2>' + (vien ? '<div class="dl-viens">' + vien + '</div>' : '') +
      '<ol class="dl-nho" aria-label="Đã xong ' + xong + '/' + n + ' bước">' + o.buoc.map(function (b, j) {
        return '<li class="' + (b.xong ? 'is-xong' : b === s ? 'is-sau' : '') + '">' + (b.xong ? '✓' : j + 1) + '</li>';
      }).join('') + '</ol>' +
      '<p class="dl-con">' + (con ? 'Đã xong ' + xong + '/' + n + ' bước · còn ' + con + ' bước nữa' : 'Em đã xong cả ' + n + ' bước!') + '</p>' +
      '<div class="dl-the">' + (s ? '<p class="dl-nhan">Tiếp theo' + (p ? ' · ' + p : '') + '</p><p class="dl-ten">' + esc(loi(s)) + '</p>' : '<p class="dl-ten">Em đã đi hết bài này</p>') +
      '<button type="button" class="dl-nut" data-dl="tiep">' + (s ? 'Học tiếp' : 'Xem kết quả') + ' <span aria-hidden="true">▶</span></button>' +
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

  window.DenLong = { thap: thap };
})();
