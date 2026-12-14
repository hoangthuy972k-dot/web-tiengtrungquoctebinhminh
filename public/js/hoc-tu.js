/* Tu moi "Hoc tung chang" (2026-12-14): thay vi 1 danh sach dai, em hoc 5 tu mot chang —
   nhin tranh + am Han Viet doan nghia, lat the, roi do nhanh ngay 5 tu do. Sai thi hoi lai cuoi chang.
   Chi ve giao dien va hoi; luu, sao, cham diem, lich on do app.js lam qua o.*:
     HocTu.ve(khung, tu, o)
       o.kq        mang true/false/null theo chi so tu (lan tra loi DAU cua tung tu) — luu giua chung
       o.vt        { g: chang, k: the dang xem } — cho dung lan truoc
       o.tranh(v)  html tranh · o.gan(khung) tranh hong thi thay bang emoji · o.loa(zh) doc · o.coLoa may co doc duoc khong · o.nutLoa(zh) html nut loa
       o.nhieu(v)  3 tu gay nhieu · o.ghi(i, dung) ghi lan dau · o.tieng(dung) am bao · o.luu(vt) · o.xong() het bai */
(function () {
  'use strict';
  function xao(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // 13 tu -> 5,4,4 (khong de chang cuoi con 1–2 tu); bai dai thi moi chang 6–7 tu
  function chiaChang(n) {
    var co = n > 42 ? 7 : n > 30 ? 6 : 5, so = Math.max(1, Math.round(n / co)), ds = [], tu = 0;
    for (var g = 0; g < so; g++) { var c = Math.ceil((n - tu) / (so - g)), m = []; while (c--) m.push(tu++); ds.push(m); }
    return ds;
  }
  var KHEN = ['Chuẩn luôn!', 'Đúng rồi!', 'Giỏi quá!', 'Quá hay!', 'Nhớ nhanh ghê!'];

  function ve(khung, tu, o) {
    var chang = chiaChang(tu.length), g = Math.min(chang.length - 1, (o.vt && o.vt.g) || 0), k = (o.vt && o.vt.k) || 0;
    var hang = [], chuoi = 0, lanDau = {};
    var lan = (khung.__hocTu = (khung.__hocTu || 0) + 1); // da chuyen sang man khac thi hen gio cu thoi chay
    function con() { return khung.__hocTu === lan && khung.querySelector('.ht'); }

    function dau(phan) {
      var xong = chang.slice(0, g).reduce(function (s, c) { return s + c.length; }, 0);
      return '<div class="ht-dau"><span class="ht-chang">Chặng ' + (g + 1) + '/' + chang.length + '</span>' +
        '<span class="ht-thanh" role="progressbar" aria-label="Tiến độ từ mới" aria-valuemin="0" aria-valuemax="' + tu.length + '" aria-valuenow="' + xong + '"><i style="width:' + ((xong + chang[g].length * phan) / tu.length * 100).toFixed(1) + '%"></i></span>' +
        (chuoi >= 3 ? '<span class="ht-chuoi">🔥 ' + chuoi + ' câu liền</span>' : '') + '</div>';
    }
    function man(html, phan) { khung.innerHTML = '<div class="ht">' + dau(phan) + html + '</div>'; o.gan(khung); }
    function bam(sel, fn) { Array.prototype.forEach.call(khung.querySelectorAll(sel), function (b, i) { b.addEventListener('click', function () { fn(b, i); }); }); }
    function gocLoa() { bam('[data-speak]', function (b) { o.loa(b.getAttribute('data-speak')); }); }
    function tieuDiem(sel) { var b = khung.querySelector(sel); if (b) b.focus({ preventScroll: true }); }

    /* ---- the tu: doan truoc, lat sau ---- */
    function the() {
      var ds = chang[g];
      if (k >= ds.length) { batDauDo(); return; }
      o.luu({ g: g, k: k });
      var v = tu[ds[k]], vd = v.exList && v.exList[0];
      man('<div class="ht-the" data-ht-the>' +
          '<div class="ht-tranh">' + o.tranh(v) + '</div>' +
          '<div class="ht-zh hanzi' + (v.zh.length > 4 ? ' is-dai' : '') + '" lang="zh">' + v.zh + '</div>' +
          '<div class="ht-py">' + v.py + ' ' + o.nutLoa(v.zh) + '</div>' +
          (v.hv ? '<div class="ht-hv">Âm Hán Việt: <b>' + v.hv + '</b></div>' : '') +
          '<div class="ht-nghia" hidden><div class="ht-vn">' + v.vn + '</div>' +
            (vd ? '<div class="ht-vd"><div class="ht-vd-zh hanzi" lang="zh">' + vd.zh + ' ' + o.nutLoa(vd.zh) + '</div><div class="ht-vd-py">' + (vd.py || '') + '</div><div class="ht-vd-vn">' + (vd.vn || '') + '</div></div>' : '') +
          '</div></div>' +
        '<div class="ht-nut-hang">' + (k > 0 ? '<button type="button" class="ht-lui" data-ht-lui>← Từ trước</button>' : '') +
          '<button type="button" class="ht-nut" data-ht-tiep>Đoán xong, lật thẻ</button></div>' +
        '<p class="ht-ghi">Từ ' + (k + 1) + '/' + ds.length + ' của chặng này</p>', k / ds.length * 0.5);
      gocLoa();
      o.loa(v.zh);
      var mo = false, nut = khung.querySelector('[data-ht-tiep]');
      function lat() {
        if (mo) return;
        mo = true;
        khung.querySelector('.ht-nghia').hidden = false;
        khung.querySelector('.ht-the').classList.add('da-lat');
        nut.innerHTML = k === ds.length - 1 ? 'Nhớ rồi, đố em đi! <span aria-hidden="true">▶</span>' : 'Nhớ rồi, từ tiếp <span aria-hidden="true">▶</span>';
        if (nut.scrollIntoView) nut.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
      nut.addEventListener('click', function () { if (!mo) lat(); else { k++; the(); } });
      khung.querySelector('[data-ht-the]').addEventListener('click', function (e) { if (!e.target.closest('button')) lat(); });
      bam('[data-ht-lui]', function () { k--; the(); });
      tieuDiem('[data-ht-tiep]');
    }

    /* ---- do nhanh cac tu vua hoc ---- */
    function batDauDo() {
      o.luu({ g: g, k: k });
      hang = xao(chang[g].filter(function (i) { return o.kq[i] == null; }));
      lanDau = {};
      hang.forEach(function (i) { lanDau[i] = true; });
      tong = hang.length; cau();
    }
    var tong = 0, stt = 0;
    function cau() {
      if (!hang.length) { hetChang(); return; }
      var i = hang[0], v = tu[i], kieu = ['nghe', 'nghia', 'chu'][stt++ % 3];
      if (kieu === 'nghe' && !o.coLoa) kieu = 'chu';
      var pa = xao([v].concat(o.nhieu(v))), chuHan = kieu !== 'nghia';
      var de = kieu === 'nghe' ? '<p class="ht-hoi">Nghe rồi chọn từ đúng</p><button type="button" class="ht-loa-to" data-speak="' + v.zh.replace(/"/g, '&quot;') + '">' + o.nutLoaTo + '<span>Nghe lại</span></button>'
        : kieu === 'nghia' ? '<p class="ht-hoi">Từ này nghĩa là gì?</p><div class="ht-zh hanzi' + (v.zh.length > 4 ? ' is-dai' : '') + '" lang="zh">' + v.zh + '</div>'
        : '<p class="ht-hoi">Chọn từ tiếng Trung</p><div class="ht-vn">' + v.vn + '</div>';
      man('<div class="ht-the ht-do">' + de + '<div class="ht-pa' + (chuHan ? '' : ' la-vn') + '">' + pa.map(function (p) {
          return '<button type="button" class="ht-chon' + (chuHan ? ' hanzi' : '') + '"' + (chuHan ? ' lang="zh"' : '') + '>' + (chuHan ? p.zh : p.vn) + '</button>';
        }).join('') + '</div></div><div class="ht-kq" aria-live="polite"></div>', 0.5 + (tong - hang.length) / (tong || 1) * 0.5);
      gocLoa();
      if (kieu === 'nghe') o.loa(v.zh);
      bam('.ht-chon', function (b, j) {
        if (khung.querySelector('.ht-chon:disabled')) return;
        var dung = pa[j] === v;
        Array.prototype.forEach.call(khung.querySelectorAll('.ht-chon'), function (x, t) {
          x.disabled = true;
          if (pa[t] === v) x.classList.add('la-dung'); else if (t === j) x.classList.add('la-sai');
        });
        if (lanDau[i]) { lanDau[i] = false; o.ghi(i, dung); } else o.tieng(dung);
        hang.shift();
        if (dung) chuoi++; else { chuoi = 0; tong++; hang.push(i); }
        var kq = khung.querySelector('.ht-kq');
        if (dung) {
          kq.innerHTML = '<p class="ht-ok">' + (chuoi >= 3 ? '🔥 ' + chuoi + ' câu liền!' : KHEN[stt % KHEN.length]) + '</p>';
          setTimeout(function () { if (con()) cau(); }, 750);
        } else {
          kq.innerHTML = '<p class="ht-no"><b class="hanzi" lang="zh">' + v.zh + '</b> ' + v.py + ' nghĩa là <b>' + v.vn + '</b>. Lát nữa hỏi lại em nhé.</p>' +
            '<button type="button" class="ht-nut" data-ht-tiep>Tiếp <span aria-hidden="true">▶</span></button>';
          bam('[data-ht-tiep]', cau);
          tieuDiem('[data-ht-tiep]');
          if (kieu !== 'nghe') o.loa(v.zh);
        }
      });
    }

    /* ---- het 1 chang ---- */
    function hetChang() {
      var ds = chang[g], cuoi = g === chang.length - 1;
      var dung = ds.filter(function (i) { return o.kq[i] === true; }).length;
      var goi = '<div class="ht-tui">' + ds.map(function (i) { return '<span class="ht-tui1' + (o.kq[i] === true ? '' : ' can-on') + '"><b class="hanzi" lang="zh">' + tu[i].zh + '</b>' + tu[i].vn.split(/[;,(（]/)[0] + '</span>'; }).join('') + '</div>';
      if (cuoi) {
        var het = o.kq.filter(function (x) { return x === true; }).length;
        o.luu(null);
        man('<div class="ht-the ht-het"><p class="ht-to">Xong cả ' + tu.length + ' từ!</p><p class="ht-phu">Nhớ ngay lần đầu ' + het + '/' + tu.length + ' từ.</p>' + goi +
          '<button type="button" class="ht-lui" data-ht-lai>Học lại từ đầu</button></div>', 1);
        bam('[data-ht-lai]', function () { o.lamLai(); });
        o.xong(het);
        return;
      }
      man('<div class="ht-the ht-het"><p class="ht-to">' + (dung === ds.length ? 'Nhớ trọn ' + ds.length + ' từ!' : 'Thêm ' + ds.length + ' từ vào túi!') + '</p>' +
        '<p class="ht-phu">' + (dung === ds.length ? 'Không sai câu nào.' : 'Từ viền vàng em hay quên, web sẽ hỏi lại sau.') + '</p>' + goi +
        '<button type="button" class="ht-nut" data-ht-tiep>Chặng ' + (g + 2) + ' · ' + chang[g + 1].length + ' từ <span aria-hidden="true">▶</span></button></div>', 1);
      g++; k = 0;
      o.luu({ g: g, k: 0 });
      bam('[data-ht-tiep]', the);
      tieuDiem('[data-ht-tiep]');
    }

    the();
  }
  window.HocTu = { ve: ve, chiaChang: chiaChang };
})();
