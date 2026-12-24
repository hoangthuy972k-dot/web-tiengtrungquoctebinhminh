/* CapThanh — "Luyện cặp thanh" (2026-12-24, muc 14 bao cao giu chan).
   Bai luyen nho, KHONG tinh vao dieu kien qua buoc Luyen tap: nghe 1 tu hai am tiet cua chinh bai,
   chon cap thanh dieu (vd. 3-4) trong 4 lua chon.
   · Lay tu: tu vung cua bai co dung 2 chu Han / 2 am tiet; it hon 6 tu thi muon them tu hai am tiet
     em da gap (On tap) cho du.
   · Mo rong dan (localStorage 'hyv_cap_thanh' .muc): muc 1 = 4 loai cap thanh hay gap nhat trong bai
     (4 nut co dinh), muc 2 = 8 loai, muc 3 = moi loai. Dung >= 80% thi duoc len muc.
   · Bien dieu: cham theo thanh GOC trong tu dien (thanh viet trong du lieu; 一 = thanh 1, 不 = thanh 4
     du sach ghi yì / bú), co ghi chu ngan: 3-3 doc thanh 2-3, 一 / 不 doi thanh. Lua chon "nghe giong"
     (vd. 2-3 cho tu 3-3) khong bao gio dua vao de khoi danh lua.
   Can DocCap (doc-cap.js) de tach am tiet pinyin.
   CapThanh.mount(hop, { tu: [{zh, py, vn, hv}], them: [...], say(zh), thoat(), url })                  */
(function () {
  'use strict';
  if (window.CapThanh) return;
  var KEY = 'hyv_cap_thanh';
  var MUC = [4, 8, 99];
  var THUONG = ['1-1', '2-4', '3-4', '4-4', '4-1', '1-4', '2-2', '3-1', '4-2', '1-2', '2-1', '3-2', '4-3', '2-3', '1-3', '3-3', '4-0', '1-0', '3-0', '2-0'];
  var MUI = ' <span aria-hidden="true">▶</span>';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sach(s) { return String(s == null ? '' : s).replace(/<[^>]*>/g, '').trim(); }
  function xao(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function docLuu() { try { var x = JSON.parse(localStorage.getItem(KEY) || '{}'); return x && typeof x === 'object' ? x : {}; } catch (e) { return {}; } }
  function ghiLuu(x) { try { localStorage.setItem(KEY, JSON.stringify(x)); } catch (e) { /* bo qua */ } }

  // Tu -> { zh, py, vn, cap: '3-4', noi: cap nghe thay neu khac (bien dieu), ghi: chu thich }
  function phanTich(v) {
    var zh = sach(v.zh), py = sach(v.py);
    if (!/^[㐀-鿿]{2}$/.test(zh) || !py || !window.DocCap) return null;
    var am = window.DocCap.amTiet(py);
    if (!am || am.length !== 2 || am[0].er || am[1].er) return null;
    var t = [am[0].t, am[1].t];
    var ghi = [], sachGhi = t.join('-');
    for (var i = 0; i < 2; i++) {
      if (zh.charAt(i) === '一') t[i] = 1;
      if (zh.charAt(i) === '不') t[i] = 4;
    }
    if (!t[0]) return null; // am dau thanh nhe: bo
    var cap = t[0] + '-' + t[1], noi = '';
    if (t[0] === 3 && t[1] === 3) {
      noi = '2-3';
      ghi.push('Hai thanh 3 đứng liền: thanh 3 đầu đọc lên thành thanh 2 (nghe như 2-3), nhưng từ điển vẫn ghi <b>3-3</b>.');
    }
    if (zh.charAt(0) === '一' && t[1]) {
      var y = t[1] === 4 ? 2 : 4;
      noi = y + '-' + t[1];
      ghi.push('<b>一</b> từ điển ghi <b>yī</b> (thanh 1). Đứng trước thanh 4 đọc thành <b>yí</b>, trước thanh 1/2/3 đọc thành <b>yì</b> — nên nghe như ' + noi + '.');
    }
    if (zh.charAt(0) === '不' && t[1] === 4) {
      noi = '2-4';
      ghi.push('<b>不</b> từ điển ghi <b>bù</b> (thanh 4). Đứng trước thanh 4 đọc thành <b>bú</b> — nên nghe như 2-4.');
    }
    if (sachGhi !== t.join('-') && (zh.indexOf('一') >= 0 || zh.indexOf('不') >= 0)) ghi.push('Sách ghi <b>' + esc(py) + '</b> là ghi theo cách đọc; bài này chấm theo thanh gốc.');
    if (!t[1]) ghi.push('Âm sau đọc <b>nhẹ</b> (thanh nhẹ): ngắn và nhẹ, không có dấu.');
    return { zh: zh, py: py, vn: sach(v.vn), cap: cap, noi: noi, ghi: ghi.join(' ') };
  }

  function ten(cap) { var p = cap.split('-'); return p[0] + ' – ' + (p[1] === '0' ? 'nhẹ' : p[1]); }
  var NET = { 1: 'M2 6 H28', 2: 'M2 21 L28 5', 3: 'M2 9 L14 22 L28 6', 4: 'M2 5 L28 22', 0: 'M12 15 h6' };
  function hinh(cap) {
    var p = cap.split('-');
    return '<svg viewBox="0 0 72 26" aria-hidden="true"><path d="' + NET[p[0]] + '"/><path transform="translate(40 0)" d="' + NET[p[1]] + '"/></svg>';
  }

  function mount(hop, o) {
    o = o || {};
    if (window.DocCap) window.DocCap.napCss();
    var say = o.say || function (zh) { if (window.DocCap) window.DocCap.noi(zh, { m: 'tu' }); };
    var thay = {}, kho = [];
    (o.tu || []).forEach(function (v) { var x = phanTich(v); if (x && !thay[x.zh]) { thay[x.zh] = 1; kho.push(x); } });
    var tuBai = kho.length;
    if (kho.length < 6) {
      xao(o.them || []).forEach(function (v) { if (kho.length >= 10) return; var x = phanTich(v); if (x && !thay[x.zh]) { thay[x.zh] = 1; x.cu = true; kho.push(x); } });
    }
    var luu = docLuu(), muc = Math.max(0, Math.min(2, luu.muc || 0));
    var thoat = '<button type="button" class="ht-lui" data-ct-thoat>' + (o.nutThoat || 'Quay lại') + '</button>';
    if (kho.length < 4) {
      hop.innerHTML = '<div class="ct"><div class="ct-the"><p class="ct-hoi">Bài này chưa đủ từ hai âm tiết để luyện cặp thanh.</p>' +
        '<p class="ct-meo">Học thêm vài bài (mở phần Từ mới) rồi quay lại nhé — bài luyện sẽ lấy thêm từ em đã gặp.</p>' + thoat + '</div></div>';
      ganThoat();
      return;
    }
    // Loai cap thanh dang luyen: loai hay gap nhat trong kho tu, mo dan theo muc
    var dem = {};
    kho.forEach(function (x) { dem[x.cap] = (dem[x.cap] || 0) + 1; });
    var loai = Object.keys(dem).sort(function (a, b) { return dem[b] - dem[a] || THUONG.indexOf(a) - THUONG.indexOf(b); });
    var dangLuyen = loai.slice(0, MUC[muc]);
    var cau = xao(kho.filter(function (x) { return dangLuyen.indexOf(x.cap) >= 0; }));
    if (cau.length < 6) cau = cau.concat(xao(kho.filter(function (x) { return cau.indexOf(x) < 0; }))).slice(0, Math.max(6, cau.length));
    cau = cau.slice(0, 10);
    cau.forEach(function (x) { if (dangLuyen.indexOf(x.cap) < 0) dangLuyen.push(x.cap); });
    // 4 nut co dinh o muc 1 (bo sung loai thuong gap cho du 4)
    var bon = dangLuyen.slice(0, 4);
    THUONG.forEach(function (c) { if (bon.length < 4 && bon.indexOf(c) < 0) bon.push(c); });
    bon.sort(function (a, b) { return a < b ? -1 : 1; });

    function luaChon(x) {
      var cam = function (c) { return c === x.noi; };
      if (muc === 0 && bon.indexOf(x.cap) >= 0 && !bon.some(cam)) return bon.slice();
      var nguon = (muc === 0 ? bon : dangLuyen).concat(THUONG).filter(function (c, i, a) { return a.indexOf(c) === i && c !== x.cap && !cam(c); });
      var p = x.cap.split('-');
      // muc cao: uu tien lua chon chi khac 1 thanh (de nham)
      var gan = nguon.filter(function (c) { var q = c.split('-'); return (q[0] === p[0]) !== (q[1] === p[1]); });
      var xa = nguon.filter(function (c) { return gan.indexOf(c) < 0; });
      var lay = (muc > 0 ? xao(gan).concat(xao(xa)) : xao(nguon)).slice(0, 3);
      return xao([x.cap].concat(lay));
    }

    var i = 0, dung = 0, sai = [];
    function ganThoat() {
      var b = hop.querySelector('[data-ct-thoat]');
      if (b) b.addEventListener('click', function () { if (o.thoat) o.thoat(); });
    }
    function veCau() {
      var x = cau[i], pa = luaChon(x);
      hop.innerHTML = '<div class="ct">' +
        '<div class="ct-dau"><span class="ct-dem">' + (i + 1) + '/' + cau.length + '</span><span class="ct-thanh"><i style="width:' + (i / cau.length * 100) + '%"></i></span>' +
          '<span class="ct-dem">Mức ' + (muc + 1) + '</span></div>' +
        '<div class="ct-the"><p class="ct-hoi">Nghe rồi chọn cặp thanh của từ</p>' +
          '<button type="button" class="ct-loa" data-ct-nghe aria-label="Nghe lại từ"><span aria-hidden="true">🔊</span></button>' +
          '<div class="ct-tu hanzi" lang="zh" aria-live="polite"></div><div class="ct-tu-py"></div><div class="ct-tu-vn"></div>' +
          '<div class="ct-pa">' + pa.map(function (c) {
            return '<button type="button" class="ct-chon" data-cap="' + c + '" aria-label="Cặp thanh ' + ten(c) + '">' + hinh(c) + '<b>' + ten(c) + '</b></button>';
          }).join('') + '</div>' +
          '<div class="ct-kq" aria-live="polite"></div>' +
        '</div>' +
        '<p class="ct-meo">' + (x.cu ? 'Từ này em đã gặp ở bài trước. ' : '') + 'Không bắt buộc — không tính vào bước Luyện tập.</p>' +
        '<p>' + thoat + '</p></div>';
      ganThoat();
      var nghe = hop.querySelector('[data-ct-nghe]');
      nghe.addEventListener('click', function () { say(x.zh); });
      var ua = navigator.userActivation;
      if (!ua || ua.isActive) say(x.zh);
      Array.prototype.forEach.call(hop.querySelectorAll('.ct-chon'), function (b) {
        b.addEventListener('click', function () {
          var chon = b.getAttribute('data-cap'), ok = chon === x.cap;
          Array.prototype.forEach.call(hop.querySelectorAll('.ct-chon'), function (n) {
            n.disabled = true;
            if (n.getAttribute('data-cap') === x.cap) n.classList.add('la-dung'); else if (n === b) n.classList.add('la-sai');
          });
          if (ok) dung++; else sai.push(x);
          hop.querySelector('.ct-tu').textContent = x.zh;
          hop.querySelector('.ct-tu-py').textContent = x.py;
          hop.querySelector('.ct-tu-vn').textContent = x.vn;
          var kq = hop.querySelector('.ct-kq');
          kq.innerHTML = (ok ? '<p class="ct-ok">Đúng rồi! ' + ten(x.cap) + '</p>' : '<p class="ct-no">Chưa đúng — từ này là <b>' + ten(x.cap) + '</b>.</p>') +
            (x.ghi ? '<p class="ct-ghi">' + x.ghi + '</p>' : '') +
            '<p><button type="button" class="ht-nut" data-ct-tiep>' + (i + 1 < cau.length ? 'Từ tiếp theo' : 'Xem kết quả') + MUI + '</button></p>';
          if (o.tieng) o.tieng(ok);
          kq.querySelector('[data-ct-tiep]').addEventListener('click', function () { i++; if (i < cau.length) veCau(); else het(); });
          kq.querySelector('[data-ct-tiep]').focus({ preventScroll: true });
        });
      });
    }
    function het() {
      var pt = Math.round(dung / cau.length * 100), len = pt >= 80 && muc < 2;
      var l = docLuu();
      if (len) l.muc = muc + 1;
      if (o.url) { l.best = l.best || {}; l.best[o.url] = Math.max(l.best[o.url] || 0, pt); }
      ghiLuu(l);
      hop.innerHTML = '<div class="ct"><div class="ct-the">' +
        '<p class="ct-het-to">Đúng ' + dung + '/' + cau.length + '</p>' +
        '<p class="ct-meo">' + (len ? 'Tai thính lắm! Lần sau thêm cặp thanh mới (mức ' + (muc + 2) + ').' : pt >= 80 ? 'Em đã ở mức cao nhất — luyện thêm bài khác nhé.' : 'Đúng từ 80% là được lên mức tiếp theo.') + '</p>' +
        (sai.length ? '<p class="ct-ghi">Nghe lại các từ sai: ' + sai.map(function (x) {
          return '<button type="button" class="dc-cuoi-tu hanzi" lang="zh" data-ct-lai="' + esc(x.zh) + '">' + esc(x.zh) + ' · ' + ten(x.cap) + '</button>';
        }).join(' ') + '</p>' : '') +
        '<p><button type="button" class="ht-nut" data-ct-lam>Luyện lượt nữa' + MUI + '</button></p>' + thoat +
      '</div></div>';
      ganThoat();
      Array.prototype.forEach.call(hop.querySelectorAll('[data-ct-lai]'), function (b) { b.addEventListener('click', function () { say(b.getAttribute('data-ct-lai')); }); });
      hop.querySelector('[data-ct-lam]').addEventListener('click', function () { mount(hop, o); });
    }
    if (tuBai < 4) cau.sort(function (a, b) { return (a.cu ? 1 : 0) - (b.cu ? 1 : 0); });
    veCau();
  }

  window.CapThanh = { mount: mount, phanTich: phanTich };
})();
