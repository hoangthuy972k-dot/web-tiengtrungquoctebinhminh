/* Tom tat bai (1 man hinh): tu chinh · mau cau · cong thuc ngu phap — xem nhanh, tai anh, in.
   app.js (man bai hoc) goi: TomTatBai.mo({ lesson, cap, data (du lieu bai), diem (NGU_PHAP_TAB cua bai), noi }) */
(function () {
  'use strict';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sach(s) { return String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }

  // Gom noi dung tom tat tu du lieu bai
  function gom(o) {
    var d = o.data || {};
    var tu = (d.vocabData || []).filter(function (v) { return v && v.zh; }).slice(0, 40).map(function (v) {
      return { zh: sach(v.zh), py: sach(v.py), vn: sach(v.vn).split(/[;；]/)[0] };
    });
    // Mau cau: 2 cau dau moi doan hoi thoai (toi da 6), khong lap
    var cau = [], thay = {};
    (d.dialogData || []).forEach(function (sc) {
      (sc.lines || []).slice(0, 2).forEach(function (l) {
        var zh = sach(l.zh);
        if (!zh || thay[zh] || cau.length >= 6) return;
        thay[zh] = 1; cau.push({ zh: zh, py: sach(l.py), vn: sach(l.vn) });
      });
    });
    var np = (o.diem || []).map(function (p) {
      var vd = (p.viDu || [])[0];
      return { ten: sach(p.ten), ct: (p.cauTruc || []).map(sach).filter(Boolean).slice(0, 3), vd: vd ? { zh: sach(vd.zh), vn: sach(vd.vn) } : null };
    });
    return { tu: tu, cau: cau, np: np };
  }

  /* ---------------- man hinh ---------------- */
  var truocDo = null;
  function dong() {
    var m = document.getElementById('ttbMan');
    if (m) m.remove();
    document.removeEventListener('keydown', phim, true);
    if (truocDo && truocDo.focus) truocDo.focus();
  }
  function phim(e) {
    if (e.key === 'Escape') { e.preventDefault(); dong(); return; }
    if (e.key !== 'Tab') return;
    var m = document.getElementById('ttbMan'); if (!m) return;
    var f = m.querySelectorAll('button, a[href]');
    if (!f.length) return;
    var dau = f[0], cuoi = f[f.length - 1];
    if (e.shiftKey && document.activeElement === dau) { e.preventDefault(); cuoi.focus(); }
    else if (!e.shiftKey && document.activeElement === cuoi) { e.preventDefault(); dau.focus(); }
  }
  function mo(o) {
    var n = gom(o), l = o.lesson || {};
    truocDo = document.activeElement;
    dong();
    var tieuDe = 'Bài ' + esc(l.number) + (l.titleHanzi ? ': <span lang="zh">' + esc(l.titleHanzi) + '</span>' : '') + ' – ' + esc(l.title || '');
    var m = document.createElement('div');
    m.id = 'ttbMan'; m.className = 'ttb-nen';
    m.innerHTML = '<div class="ttb-hop" role="dialog" aria-modal="true" aria-labelledby="ttbTen">' +
      '<div class="ttb-dau"><div><p class="ttb-cap">' + esc(o.cap || '') + ' · Tóm tắt bài</p><h2 id="ttbTen">' + tieuDe + '</h2></div>' +
        '<button type="button" class="ttb-x" data-ttb-dong aria-label="Đóng">✕</button></div>' +
      '<div class="ttb-than">' +
        (n.tu.length ? '<section><h3>Từ mới <small>' + n.tu.length + ' từ</small></h3><ul class="ttb-tu">' + n.tu.map(function (v) {
          return '<li><button type="button" class="ttb-noi" data-noi="' + esc(v.zh) + '" aria-label="Nghe ' + esc(v.zh) + '"><b lang="zh">' + esc(v.zh) + '</b></button><span class="ttb-py">' + esc(v.py) + '</span><span class="ttb-vn">' + esc(v.vn) + '</span></li>';
        }).join('') + '</ul></section>' : '') +
        (n.np.length ? '<section><h3>Ngữ pháp</h3><ol class="ttb-np">' + n.np.map(function (p) {
          return '<li><b>' + esc(p.ten) + '</b>' + p.ct.map(function (c) { return '<code>' + esc(c) + '</code>'; }).join('') +
            (p.vd ? '<p><span lang="zh">' + esc(p.vd.zh) + '</span> <small>' + esc(p.vd.vn) + '</small></p>' : '') + '</li>';
        }).join('') + '</ol></section>' : '') +
        (n.cau.length ? '<section><h3>Mẫu câu trong bài</h3><ul class="ttb-cau">' + n.cau.map(function (c) {
          return '<li><button type="button" class="ttb-noi" data-noi="' + esc(c.zh) + '" aria-label="Nghe câu"><span lang="zh">' + esc(c.zh) + '</span></button><small>' + esc(c.py) + '</small><span>' + esc(c.vn) + '</span></li>';
        }).join('') + '</ul></section>' : '') +
      '</div>' +
      '<div class="ttb-nut-hang"><button type="button" class="btn btn-primary" data-ttb-anh>Tải ảnh tóm tắt</button>' +
        '<button type="button" class="btn btn-ghost" data-ttb-in>In / lưu PDF</button>' +
        '<button type="button" class="btn btn-ghost" data-ttb-dong>Đóng</button></div>' +
      '<p class="ttb-tb" role="status" aria-live="polite"></p>' +
    '</div>';
    document.body.appendChild(m);
    document.addEventListener('keydown', phim, true);
    m.addEventListener('click', function (e) {
      if (e.target === m || e.target.closest('[data-ttb-dong]')) { dong(); return; }
      var s = e.target.closest('[data-noi]');
      if (s && o.noi) { o.noi(s.getAttribute('data-noi')); return; }
      if (e.target.closest('[data-ttb-in]')) { document.body.classList.add('ttb-dang-in'); window.print(); setTimeout(function () { document.body.classList.remove('ttb-dang-in'); }, 500); return; }
      var a = e.target.closest('[data-ttb-anh]');
      if (a) taiAnh(o, n, a, m.querySelector('.ttb-tb'));
    });
    var x = m.querySelector('.ttb-x'); if (x) x.focus();
  }

  /* ---------------- anh 1080 rong (canvas) ---------------- */
  var W = 1080, LE = 64;
  function ngat(ctx, chu, rong) {
    chu = String(chu || '');
    var coHan = /[㐀-鿿]/.test(chu) && !/\s/.test(chu);
    var phan = coHan ? chu.split('') : chu.split(/(\s+)/), dong = [], cur = '';
    phan.forEach(function (p) {
      var thu = cur + p;
      if (ctx.measureText(thu).width <= rong || !cur.trim()) cur = thu;
      else { dong.push(cur.trim()); cur = p.trim(); }
    });
    if (cur.trim()) dong.push(cur.trim());
    return dong.length ? dong : [''];
  }
  function ve(ctx, o, n, thatSu) {
    var y = 72, l = o.lesson || {};
    function chu(font, mau, txt, x, rong, lh) {
      ctx.font = font; ctx.fillStyle = mau;
      var ds = ngat(ctx, txt, rong);
      ds.forEach(function (d) { if (thatSu) ctx.fillText(d, x, y); y += lh; });
      return ds.length;
    }
    if (thatSu) { ctx.fillStyle = '#fbf6ee'; ctx.fillRect(0, 0, W, ctx.canvas.height); ctx.fillStyle = '#b83a2b'; ctx.fillRect(0, 0, W, 14); }
    ctx.textBaseline = 'top';
    chu('600 28px "Be Vietnam Pro"', '#8a6d62', (o.cap || '') + ' · Tóm tắt bài', LE, W - 2 * LE, 44);
    chu('800 46px "Be Vietnam Pro", "Noto Serif SC"', '#2d2422', 'Bài ' + l.number + (l.titleHanzi ? ': ' + l.titleHanzi : '') + ' – ' + (l.title || ''), LE, W - 2 * LE, 60);
    y += 16;
    function tieuMuc(t) { y += 18; chu('800 34px "Be Vietnam Pro"', '#b83a2b', t, LE, W - 2 * LE, 50); y += 4; }
    if (n.tu.length) {
      tieuMuc('Từ mới');
      var cot = (W - 2 * LE - 32) / 2;
      for (var i = 0; i < n.tu.length; i += 2) {
        var yDau = y, cao = 0;
        [n.tu[i], n.tu[i + 1]].forEach(function (v, k) {
          if (!v) return;
          y = yDau;
          var x = LE + k * (cot + 32);
          chu('700 38px "Noto Serif SC"', '#2d2422', v.zh, x, cot, 48);
          chu('500 24px "Be Vietnam Pro"', '#b83a2b', v.py, x, cot, 32);
          chu('400 24px "Be Vietnam Pro"', '#4d413c', v.vn, x, cot, 32);
          cao = Math.max(cao, y - yDau);
        });
        y = yDau + cao + 16;
      }
    }
    if (n.np.length) {
      tieuMuc('Ngữ pháp');
      n.np.forEach(function (p, i) {
        chu('700 30px "Be Vietnam Pro", "Noto Serif SC"', '#2d2422', (i + 1) + '. ' + p.ten, LE, W - 2 * LE, 42);
        p.ct.forEach(function (c) { chu('600 28px "Be Vietnam Pro", "Noto Serif SC"', '#1f5f8b', '▸ ' + c, LE + 24, W - 2 * LE - 24, 40); });
        if (p.vd) {
          chu('500 30px "Noto Serif SC"', '#2d2422', p.vd.zh, LE + 24, W - 2 * LE - 24, 42);
          chu('400 24px "Be Vietnam Pro"', '#6d5f59', p.vd.vn, LE + 24, W - 2 * LE - 24, 32);
        }
        y += 12;
      });
    }
    if (n.cau.length) {
      tieuMuc('Mẫu câu trong bài');
      n.cau.forEach(function (c) {
        chu('500 32px "Noto Serif SC"', '#2d2422', c.zh, LE, W - 2 * LE, 44);
        chu('400 24px "Be Vietnam Pro"', '#6d5f59', c.vn, LE, W - 2 * LE, 32);
        y += 10;
      });
    }
    y += 24;
    chu('600 24px "Be Vietnam Pro"', '#8a6d62', 'Hi Hán 喜汉 · hihanchinese.online', LE, W - 2 * LE, 34);
    return y + 40;
  }
  function taiAnh(o, n, nut, tb) {
    nut.disabled = true;
    var nap = document.fonts && document.fonts.load ? Promise.all(['800 46px "Be Vietnam Pro"', '400 24px "Be Vietnam Pro"', '700 38px "Noto Serif SC"', '500 30px "Noto Serif SC"'].map(function (f) { return document.fonts.load(f).catch(function () {}); })) : Promise.resolve();
    nap.then(function () {
      var c = document.createElement('canvas'); c.width = W; c.height = 200;
      var cao = ve(c.getContext('2d'), o, n, false);
      c.height = Math.min(cao, 16000);
      ve(c.getContext('2d'), o, n, true);
      return new Promise(function (ok) { c.toBlob(ok, 'image/png'); });
    }).then(function (blob) {
      if (!blob) throw new Error();
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'tom-tat-bai-' + ((o.lesson && o.lesson.number) || '') + '.png';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      tb.textContent = '✓ Đã tải ảnh tóm tắt về máy.';
    }).catch(function () { tb.textContent = 'Chưa tạo được ảnh, em thử lại nhé.'; })
      .then(function () { nut.disabled = false; });
  }

  window.TomTatBai = { mo: mo, _gom: gom };
})();
