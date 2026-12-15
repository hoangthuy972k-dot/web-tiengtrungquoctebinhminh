/* Chia se thanh tich: ve 1 tam anh vuong 1080x1080 (chung nhan qua bai / xong cap) bang canvas,
   roi gui qua bang chia se cua dien thoai (Zalo, Messenger, Facebook...) kem duong link ve web.
   May khong chia se duoc tep (may tinh) -> tai anh ve + chep san loi moi co link.
   app.js goi: ChiaSe.thanhTich({ ten, dong1, dong2, dong3, ngay, nut })                         */
(function () {
  'use strict';
  var WEB = 'https://hihanchinese.online';
  var CO = 1080;

  function nap(f) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return Promise.all(f.map(function (x) { return document.fonts.load(x).catch(function () {}); }));
  }
  // Ngat dong theo do rong (tieng Viet theo tu, chu Han theo chu)
  function ngat(ctx, chu, rong) {
    var tu = String(chu).split(/(\s+)/), dong = [], cur = '';
    tu.forEach(function (t) {
      var thu = cur + t;
      if (ctx.measureText(thu).width <= rong || !cur.trim()) cur = thu;
      else { dong.push(cur.trim()); cur = t.trim(); }
    });
    if (cur.trim()) dong.push(cur.trim());
    var out = [];
    dong.forEach(function (d) {
      if (ctx.measureText(d).width <= rong) { out.push(d); return; }
      var c = '';
      Array.from(d).forEach(function (k) { if (ctx.measureText(c + k).width > rong && c) { out.push(c); c = k; } else c += k; });
      if (c) out.push(c);
    });
    return out;
  }
  function chuGiua(ctx, chu, y, font, mau, rong, cao) {
    ctx.font = font;
    ctx.fillStyle = mau;
    var ds = ngat(ctx, chu, rong);
    ds.forEach(function (d, i) { ctx.fillText(d, CO / 2, y + i * cao); });
    return y + ds.length * cao;
  }
  function tron(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function ve(o) {
    var c = document.createElement('canvas');
    c.width = CO; c.height = CO;
    var ctx = c.getContext('2d');
    var VN = '"Be Vietnam Pro", system-ui, sans-serif', ZH = '"Noto Serif SC", "Songti SC", serif';
    // nen kem + doi cat duoi
    ctx.fillStyle = '#fbf4e8'; ctx.fillRect(0, 0, CO, CO);
    ctx.fillStyle = '#f3dfbd';
    ctx.beginPath(); ctx.moveTo(0, 930); ctx.quadraticCurveTo(260, 860, 540, 920); ctx.quadraticCurveTo(820, 980, CO, 900); ctx.lineTo(CO, CO); ctx.lineTo(0, CO); ctx.fill();
    // chu 汉 mo o goc
    ctx.save(); ctx.globalAlpha = 0.07; ctx.fillStyle = '#c8372d'; ctx.font = '900 620px ' + ZH; ctx.textAlign = 'right';
    ctx.fillText('汉', CO + 60, 560); ctx.restore();
    // khung giay
    tron(ctx, 70, 90, CO - 140, 790, 36); ctx.fillStyle = '#fffdf8'; ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = '#3a2320'; ctx.stroke();
    tron(ctx, 92, 112, CO - 184, 746, 26); ctx.lineWidth = 2; ctx.strokeStyle = '#e0b97a'; ctx.stroke();
    // con dau 喜汉
    ctx.save(); ctx.translate(CO - 165, 190); ctx.rotate(-0.12);
    tron(ctx, -50, -50, 100, 100, 16); ctx.fillStyle = '#c8372d'; ctx.fill();
    ctx.fillStyle = '#fff6e9'; ctx.font = '900 38px ' + ZH; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('喜', 0, -20); ctx.fillText('汉', 0, 21); ctx.restore();

    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    var y = 300;
    ctx.font = '700 34px ' + VN; ctx.fillStyle = '#8f540c';
    ctx.fillText(o.nhan || 'CHỨNG NHẬN HOÀN THÀNH', CO / 2, y);
    y = chuGiua(ctx, o.ten || 'Học viên Hi Hán', y + 110, '800 78px ' + VN, '#33231d', 760, 92);
    y = chuGiua(ctx, o.dong1 || '', y + 30, '600 38px ' + VN, '#6b574b', 800, 52);
    if (o.dong2) y = chuGiua(ctx, o.dong2, y + 26, '700 64px ' + ZH, '#c8372d', 820, 80);
    if (o.dong3) y = chuGiua(ctx, o.dong3, y + 20, '700 38px ' + VN, '#33231d', 800, 52);
    // chan giay
    ctx.font = '600 30px ' + VN; ctx.fillStyle = '#6b574b';
    ctx.fillText((o.ngay ? 'Ngày ' + o.ngay + '  ·  ' : '') + 'Cô Hoàng Thùy · Hi Hán 喜汉', CO / 2, 820);
    // link ve web
    ctx.font = '800 40px ' + VN; ctx.fillStyle = '#3a2320';
    ctx.fillText('Học cùng mình tại hihanchinese.online', CO / 2, 1000);
    return c;
  }

  function thongBao(nut, chu) {
    if (!nut) return;
    var cu = nut.getAttribute('data-goc') || nut.innerHTML;
    nut.setAttribute('data-goc', cu);
    nut.textContent = chu;
    setTimeout(function () { nut.innerHTML = cu; }, 2600);
  }

  /* o: { ten, nhan, dong1, dong2 (chu Han lon), dong3, ngay, loi (loi moi kem link), nut (nut vua bam) } */
  function thanhTich(o) {
    var loi = (o.loi || 'Mình vừa hoàn thành một bài học tiếng Trung trên Hi Hán 喜汉!') + ' Học miễn phí tại ' + WEB;
    if (o.nut) o.nut.disabled = true;
    return nap(['800 78px "Be Vietnam Pro"', '600 38px "Be Vietnam Pro"', '700 64px "Noto Serif SC"', '900 38px "Noto Serif SC"']).then(function () {
      var c = ve(o);
      return new Promise(function (ok) { c.toBlob(function (b) { ok(b); }, 'image/png'); });
    }).then(function (blob) {
      var tep = blob && typeof File === 'function' ? new File([blob], 'hi-han-thanh-tich.png', { type: 'image/png' }) : null;
      if (tep && navigator.canShare && navigator.canShare({ files: [tep] })) {
        return navigator.share({ files: [tep], text: loi, title: 'Hi Hán 喜汉' }).catch(function (e) {
          if (e && e.name === 'AbortError') return; // em bam huy
          return taiVe(blob); // trinh duyet khong cho chia se -> tai anh ve
        });
      }
      return taiVe(blob);
    }).catch(function () { thongBao(o.nut, 'Chưa tạo được ảnh, em thử lại nhé'); })
      .then(function () { if (o.nut) o.nut.disabled = false; });

    // May tinh / khong chia se duoc: tai anh + chep loi moi
    function taiVe(blob) {
      if (blob) {
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'hi-han-thanh-tich.png';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }
      var chep = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(loi) : Promise.reject();
      return chep.then(function () { thongBao(o.nut, '✓ Đã tải ảnh và chép lời mời — dán vào Zalo/Facebook nhé'); },
        function () { thongBao(o.nut, '✓ Đã tải ảnh về máy'); });
    }
  }

  window.ChiaSe = { thanhTich: thanhTich, ve: ve };
})();
