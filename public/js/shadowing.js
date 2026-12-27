/* Trang /shadowing: danh sách bài + màn học (video, câu đang nói tô từng chữ, danh sách câu, đọc theo có chấm).
   Dữ liệu: /api/shadowing (shadowing.js). Video: shadowing-may.js. Chấm đọc: doc-to.js (điểm lưu hyv_docto['shadowing:<mã>']). */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function ls(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function ghi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* che do rieng tu */ } }
  function gio(t) { t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  function auth() { var a = ls('hyv_auth', null); return a && a.token ? a.token : ''; }
  var HAN = /[㐀-鿿豈-﫿]/;
  var DAT = window.DocTo ? DocTo.PASS : 70;
  var HINH_PHAT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>', HINH_DUNG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';

  var ds = [], loc = (/[?&]loc=(phat-am|truyen|tho|hat|phim)\b/.exec(location.search) || [])[1] || 'tat', bai = null, may = null, chon = -1, chuO = [], chuSang = -1;
  var caiDat = Object.assign({ py: 1, hv: 1, vi: 1, dungCau: 0, lap: 0, toc: 1, dungAm: 1 }, ls('hyv_shadowing', {}));
  // bai phat am mac dinh dung sau moi muc de em doc theo; nho rieng voi bai truyen / bai hat
  function laAm() { return !!bai && bai.loai === 'phat-am'; }
  function dungCau() { return laAm() ? caiDat.dungAm : caiDat.dungCau; }
  var motDoan = false, daDung = -1, LA_CO = !!ls('hyv_shadowing_co', 0) || /[?&]co\b/.test(location.search);

  /* ---------------- danh sách bài ---------------- */
  function diem(id) { return (ls('hyv_docto', {}) || {})['shadowing:' + id] || {}; }
  function soDat(id, n) { var b = diem(id), k = 0; for (var i = 0; i < n; i++) if (b[i] && (b[i].s >= DAT || b[i].k)) k++; return k; }
  var NHOM_AM = [['am', 'Bảng âm', 'Nghe từng âm, nhìn khẩu hình rồi đọc theo.'], ['thanh', 'Thanh điệu', 'Bốn thanh và cách ghép hai thanh liền nhau.'], ['cap', 'Cặp âm dễ nhầm', 'Đặt hai âm cạnh nhau để nghe ra chỗ khác.'], ['ve', 'Câu líu lưỡi 绕口令', 'Đọc chậm cho đúng trước, rồi nhanh dần.']];
  // phim hoat hinh: gom theo bo phim (truong bo), giu thu tu xuat hien
  function nhomBo(a) { var r = [], o = {}; a.forEach(function (b) { var k = b.bo || 'Phim khác'; if (!o[k]) r.push(o[k] = [k, []]); o[k][1].push(b); }); return r; }
  function veDs() {
    var nhom = [['tat', 'Tất cả'], ['phat-am', 'Phát âm'], ['truyen', 'Truyện, hội thoại'], ['tho', 'Thơ Đường'], ['hat', 'Bài hát'], ['phim', 'Phim hoạt hình']];
    $('shLoc').innerHTML = nhom.map(function (x) { return '<button type="button" data-loc="' + x[0] + '" aria-pressed="' + (loc === x[0]) + '">' + x[1] + '</button>'; }).join('');
    function luoi(a) { return '<div class="sh-luoi">' + a.map(veThe).join('') + '</div>'; }
    function khoi(ten, phu, a) { return a.length ? '<section class="sh-nhom"><h2>' + ten + '</h2>' + (phu ? '<p>' + phu + '</p>' : '') + luoi(a) + '</section>' : ''; }
    function loai(k) { return ds.filter(function (b) { return b.loai === k; }); }
    var h = loc === 'phim' ? nhomBo(loai('phim')).map(function (n) { return khoi(esc(n[0]), '', n[1]); }).join('')
      : loc === 'phat-am' ? NHOM_AM.map(function (n) { return khoi(n[1], n[2], loai(loc).filter(function (b) { return (b.nhom || 'am') === n[0]; })); }).join('')
      : loc === 'tat' ? nhom.slice(1).map(function (n) { return khoi(n[1], '', loai(n[0])); }).join('') : (loai(loc).length ? luoi(loai(loc)) : '');
    $('shLuoi').innerHTML = h || '<p class="sh-cho">Chưa có bài nào ở mục này.</p>';
  }
  function veThe(b) {
      var k = soDat(b.id, b.so), don = b.loai === 'phat-am' ? ' mục' : ' câu';
      return '<a class="sh-the" href="#' + esc(b.id) + '">' +
        '<span class="sh-the-anh">' + (b.vid ? '<img src="https://i.ytimg.com/vi/' + esc(b.vid) + '/mqdefault.jpg" alt="" loading="lazy" width="320" height="180">' : '') + (b.dai && b.loai !== 'phat-am' ? '<i>' + gio(b.dai) + '</i>' : '') + '</span>' +
        '<span class="sh-the-chu"><b lang="zh">' + esc(b.zh) + '</b><span>' + esc(b.vi) + '</span>' +
        '<small><em>' + esc(b.cap) + '</em>' + (b.so ? (k ? 'Đã đọc ' + k + '/' + b.so + don : b.so + don) : b.loai === 'phim' ? 'Xem và nói theo' : 'Nghe và hát theo') + '</small></span></a>';
  }
  function taiDs() {
    return fetch('/api/shadowing').then(function (r) { return r.json(); }).then(function (d) { ds = d.bai || []; veDs(); })
      .catch(function () { $('shLuoi').innerHTML = '<p class="sh-cho">Chưa tải được danh sách bài. Em kiểm tra mạng rồi tải lại trang nhé.</p>'; });
  }

  /* ---------------- màn học ---------------- */
  function mo(id) {
    dong();
    $('shDs').hidden = true; $('shHoc').hidden = false; window.scrollTo(0, 0);
    $('shBaiTen').textContent = 'Đang mở bài…';
    fetch('/api/shadowing/' + encodeURIComponent(id)).then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error); return d.bai; }); }).then(function (b) {
      if (decodeURIComponent(location.hash.slice(1)) !== id) return;
      bai = b; chon = -1; daDung = -1; motDoan = false;
      document.title = b.zh + ' · Shadowing · Hi Hán';
      $('shBaiTen').innerHTML = '<span lang="zh">' + esc(b.zh) + '</span> <small>' + esc(b.vi) + '</small>';
      $('shHoc').classList.toggle('la-am', laAm()); $('shMeo').hidden = !(laAm() && b.meo); $('shMeo').textContent = b.meo || ''; veCaiDat();
      $('shHai').classList.toggle('khong-loi', !b.cau.length); $('shHoc').classList.toggle('sh-hoc-trong', !b.cau.length);
      $('shNguon').innerHTML = (b.ghi ? esc(b.ghi) + '<br>' : '') + (b.vid ? 'Video: <a href="https://www.youtube.com/watch?v=' + esc(b.vid) + '" target="_blank" rel="noopener">' + esc(b.kenh || 'YouTube') + '</a>' + (b.phep ? ' (giấy phép ' + esc(b.phep) + ')' : '') : '');
      veDsCau();
      if (b.cau.length) chonCau(0); else { $('shCau').innerHTML = '<p class="sh-cho">' + (b.loai === 'phim' ? (b.cc ? 'Phụ đề chữ Hán của kênh tự bật trong khung video (nếu chưa thấy, em bấm nút CC trên video).' : 'Phụ đề chữ Hán có sẵn trong video.') + ' Em bấm ⏸ sau mỗi câu, nói theo, rồi bấm ▶ tiếp nhé. Câu nhanh quá thì chọn tốc độ 0.75 hoặc bấm −5s nghe lại.'
        : b.cc === 'vi' ?'Chữ Hán có sẵn trong hình, dòng phụ đề bên dưới là lời dịch tiếng Việt. Em nhìn chữ rồi hát theo nhé.' : 'Bài này chưa có lời từng câu. Em nhìn chữ trong video rồi hát theo nhé.') + '</p>'; if (LA_CO && b.loai !== 'phim') oDan(b); $('shTruoc').disabled = $('shSau').disabled = false; }
      nutTua(!b.cau.length);
      $('shTruoc').setAttribute('aria-label', b.cau.length ? 'Câu trước' : 'Lùi 5 giây'); $('shSau').setAttribute('aria-label', b.cau.length ? 'Câu sau' : 'Tới 5 giây');
      may = ShMay.tao($('shVideo'), b, { nhip: nhip, doi: doiPhat, loi: function (chu) { var l = $('shLoi'); l.hidden = false; l.textContent = chu; } });
      if (caiDat.toc !== 1) may.tocDo(caiDat.toc);
      doiPhat(false);
    }).catch(function (e) { $('shBaiTen').textContent = e.message && !/fetch|JSON/i.test(e.message) ? e.message : 'Chưa mở được bài. Em tải lại trang nhé.'; });
  }
  function dong() {
    if (window.DocTo) DocTo.stop();
    if (may) may.huy();
    may = null; bai = null; $('shLoi').hidden = true; $('shCau').innerHTML = ''; $('shDoc').innerHTML = ''; $('shDsCau').innerHTML = ''; $('shNguon').innerHTML = ''; $('shMeo').hidden = true; $('shHoc').classList.remove('la-am');
  }
  function veDsCau() {
    var b = diem(bai.id);
    $('shDsCauTen').textContent = (laAm() ? 'Các mục luyện (' : 'Danh sách câu (') + bai.cau.length + ')';
    $('shDsCau').innerHTML = bai.cau.map(function (c, i) {
      return '<li><button type="button" data-cau="' + i + '"><span class="sh-gio">' + gio(c.s) + '</span><span class="sh-ds-chu"><b lang="zh">' + esc(c.zh) + '</b>' + (laAm() && c.py.some(Boolean) ? '<span class="sh-py">' + esc(c.py.filter(Boolean).join(' ')) + '</span>' : '') + '<span class="sh-vi">' + esc(c.vi) + '</span></span><span class="sh-dat" data-dat="' + i + '">' + chamDat(b[i]) + '</span></button></li>';
    }).join('');
  }
  function chamDat(r) { return !r ? '' : r.s >= 0 ? '<i class="' + (r.s >= DAT ? 'tot' : 'chua') + '" aria-label="Đọc đúng ' + r.s + '%">' + r.s + '%</i>' : r.k ? '<i class="tot" aria-label="Đã đọc">✓</i>' : ''; }

  function chonCau(i, cuon) {
    if (!bai || !bai.cau[i] || i === chon) return;
    chon = i; chuSang = -1;
    var c = bai.cau[i], a = Array.from(c.zh), h = '', mo = '';
    // dau cau dinh vao chu dung truoc (dau mo ngoac dinh vao chu sau) de khong xuong dong mot minh
    var o = [];
    a.forEach(function (x, k) {
      if (HAN.test(x)) { o.push({ t: mo + x, py: c.py[k], hv: c.hv[k], vt: k }); mo = ''; }
      else if (/[“‘（《]/.test(x) || !o.length) mo += x; else o[o.length - 1].t += x;
    });
    if (HAN.test(c.zh)) o.forEach(function (x) { h += '<span class="sh-chu"><i class="sh-py">' + esc(x.py) + '</i><i class="sh-hv">' + esc(x.hv) + '</i><b lang="zh">' + esc(x.t) + '</b></span>'; });
    if (!HAN.test(c.zh)) c.zh.split(/\s+/).forEach(function (x) { h += '<span class="sh-chu sh-am"><b>' + esc(x) + '</b></span>'; }); // muc chi co am: b, zh, mā má mǎ mà
    $('shCau').innerHTML = '<div class="sh-chu-ds' + (a.length > 26 ? ' dai' : '') + '">' + h + '</div>' + (c.vi ? '<p class="sh-vi">' + esc(c.vi) + '</p>' : '');
    chuO = [].slice.call($('shCau').querySelectorAll('.sh-chu'));
    [].forEach.call($('shDsCau').querySelectorAll('button'), function (n, k) { n.classList.toggle('is-chon', k === i); if (k === i) n.setAttribute('aria-current', 'true'); else n.removeAttribute('aria-current'); });
    if (cuon !== false) { // chi cuon trong khung danh sach, khong keo ca trang
      var k = $('shDsCau'), n = k.children[i];
      if (n && k.scrollHeight > k.clientHeight) k.scrollTo({ top: n.offsetTop - k.clientHeight / 2 + n.offsetHeight / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    $('shTruoc').disabled = i === 0; $('shSau').disabled = i === bai.cau.length - 1;
    veDoc(i);
  }
  function cauLuc(t) { var r = 0; for (var i = 0; i < bai.cau.length; i++) if (bai.cau[i].s <= t + 0.08) r = i; return r; }
  function hetCau(i) { var c = bai.cau[i], n = bai.cau[i + 1]; return Math.min(c.e + 0.25, n ? Math.max(c.e - 0.1, n.s - 0.08) : c.e + 0.25); }

  function nhip(t, phat) {
    if (!bai || !bai.cau.length) return;
    if (phat) {
      if (daDung >= 0) { // vua bam phat lai sau khi dung o cuoi cau -> sang cau sau
        var d = daDung; daDung = -1;
        if (t >= hetCau(d) - 0.3 && !caiDat.lap && bai.cau[d + 1]) { chonCau(d + 1); if (t < bai.cau[d + 1].s - 0.4) may.den(bai.cau[d + 1].s); return; }
        if (t >= hetCau(d) - 0.3) { may.den(bai.cau[d].s); return; }
      }
      var giu = motDoan || caiDat.lap || dungCau();
      if (giu && chon >= 0 && t >= hetCau(chon) && t < hetCau(chon) + 1.5) {
        if (caiDat.lap && !motDoan) { may.den(bai.cau[chon].s); return; }
        motDoan = false; daDung = chon; may.dung(); return;
      }
      var i = cauLuc(t);
      if (i !== chon && !(giu && t < bai.cau[chon].s)) { chonCau(i); motDoan = false; }
    }
    var c = bai.cau[chon]; if (!c) return;
    $('shGio').textContent = gio(t) + (may && may.dai ? ' / ' + gio(may.dai) : '');
    var k = t < c.s || t > c.e + 0.3 ? -1 : Math.min(chuO.length - 1, Math.floor((t - c.s) / (c.e - c.s) * chuO.length));
    if (k !== chuSang) { if (chuO[chuSang]) chuO[chuSang].classList.remove('is-sang'); chuSang = k; if (chuO[k]) chuO[k].classList.add('is-sang'); }
  }
  function doiPhat(p) { $('shPhat').innerHTML = p ? HINH_DUNG : HINH_PHAT; $('shPhat').setAttribute('aria-label', p ? 'Tạm dừng' : 'Phát'); if (p && window.DocTo) DocTo.stop(); }
  function phatCau(i, mot) { if (!may) return; chonCau(i); daDung = -1; motDoan = !!mot; may.den(bai.cau[i].s); may.phat(); }

  /* ---------------- cô dán lời ngay trên trang bài hát ----------------
     Chỉ hiện trên máy của cô (đã vào trang soạn, hoặc mở bằng link có ?co). Lưu vẫn cần mật khẩu quản trị. */
  var KHOA = 'hyv_admin_pw';
  function oDan(b) {
    var coKhoa = !!sessionStorage.getItem(KHOA);
    $('shCau').innerHTML = '<form class="sh-dan"><h2>Thêm lời cho bài này</h2>' +
      '<label>Lời chữ Hán<textarea name="zh" lang="zh" rows="7" required placeholder="Dán cả bài vào đây"></textarea></label>' +
      '<label>Lời tiếng Việt (không bắt buộc)<textarea name="vi" rows="4" placeholder="Mỗi câu một dòng theo đúng thứ tự, hoặc bản chép lời tiếng Việt của YouTube"></textarea></label>' +
      '<label' + (coKhoa ? ' hidden' : '') + '>Mật khẩu quản trị<input type="password" name="mk" autocomplete="current-password"></label>' +
      '<button class="sh-nut sh-nut-chinh">Tạo phụ đề</button><p class="sh-dan-bao" role="status"></p>' +
      '<a href="/shadowing-soan#sua=' + esc(b.id) + '">Soạn kỹ từng câu</a></form>';
    var f = $('shCau').firstChild, bao = f.querySelector('.sh-dan-bao'), nut = f.querySelector('button');
    if (/[?&]co\b/.test(location.search)) f.elements.zh.focus();
    function noi(chu, loi) { bao.textContent = chu; bao.classList.toggle('loi', !!loi); }
    function goi(url, than) {
      return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Admin-Password': sessionStorage.getItem(KHOA) || '' }, body: JSON.stringify(than) })
        .catch(function () { throw new Error('Mất kết nối mạng. Cô kiểm tra mạng rồi bấm lại nhé.'); })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (d) {
            if (r.ok) return d;
            if (r.status === 401) { sessionStorage.removeItem(KHOA); f.elements.mk.parentNode.hidden = false; f.elements.mk.focus(); }
            throw new Error(d.error || 'Lỗi máy chủ (' + r.status + ').');
          });
        });
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var moi = ShLoi.tach(f.elements.zh.value), loi = ShLoi.kiem(moi);
      if (loi) { noi(loi, true); return; }
      if (f.elements.mk.value) sessionStorage.setItem(KHOA, f.elements.mk.value);
      if (!sessionStorage.getItem(KHOA)) { noi('Cô nhập mật khẩu quản trị để lưu nhé.', true); f.elements.mk.focus(); return; }
      ShLoi.ganMoc(moi, b.moc);
      nut.disabled = true; noi('Đang tạo phụ đề…');
      goi('/api/admin/shadowing/phien', { cau: moi.map(function (c) { return c.zh; }) }).then(function (d) {
        var kq = ShLoi.dung(moi, d.cau, [], f.elements.vi.value);
        if (kq.thieu) throw new Error('Có ' + kq.thieu + ' câu chưa có mốc giờ. Cô bấm “Soạn kỹ từng câu” ở dưới để lấy mốc, hoặc dán lời kèm giờ.');
        return goi('/api/admin/shadowing', { bai: Object.assign({}, b, { cau: kq.cau }) });
      }).then(function () {
        ghi('hyv_shadowing_co', 1); taiDs();
        if (bai && bai.id === b.id) mo(b.id); // mo lai: gio la man co the cau + danh sach cau
      }).catch(function (er) { noi(er.message, true); nut.disabled = false; });
    });
  }

  /* ---------------- đọc theo, máy chấm ---------------- */
  function veDoc(i) {
    if (window.DocTo) DocTo.stop(); else return;
    var ma = bai.id, than = document.createElement('div');
    than.innerHTML = '<div class="dp-lines"><div class="dp-line" data-li="' + i + '"><div class="dp-bubble"></div></div></div>';
    $('shDoc').textContent = ''; $('shDoc').appendChild(than);
    DocTo.mount(than, {
      key: 'shadowing:' + ma,
      ghi: function (li) { var x = bai && bai.cau[li]; return !!x && (!!x.ghi || !HAN.test(x.zh)); },
      doiAm: dongAm,
      scene: { lines: bai.cau.map(function (c) { return { zh: c.zh, py: '' }; }) },
      say: function () { phatCau(i, true); },
      onPass: function (li) { capNhat(ma, li); sao(ma, li); },
    });
    var mic = than.querySelector('.dt-mic'); if (mic) mic.setAttribute('aria-label', 'Đọc to câu này để máy chấm');
    new MutationObserver(function () { if (bai && bai.id === ma) capNhat(ma, i); }).observe(than.querySelector('.dt-chip') || than, { childList: true, characterData: true, subtree: true });
  }
  function dongAm(nghe, goc) { // may nghe dung am nhung viet chu khac (石四 cho 十四): may chu doi ve chu trong bai; mang cham thi cham thang
    var het = new Promise(function (r, tu) { setTimeout(tu, 2500); });
    return Promise.race([het, fetch('/api/shadowing/dong-am', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nghe: nghe, goc: goc }) }).then(function (r) { return r.json(); }).then(function (d) { return d.nghe; })]);
  }
  function capNhat(ma, li) { var o = document.querySelector('[data-dat="' + li + '"]'); if (o) o.innerHTML = chamDat(diem(ma)[li]); }
  function sao(ma, li) { // moi cau chi cong 1 lan / may; may chu con tran sao moi ngay
    var k = 'hyv_shadowing_sao', o = ls(k, {}), a = o[ma] || (o[ma] = []);
    if (!auth() || a.indexOf(li) >= 0) return;
    a.push(li); ghi(k, o);
    fetch('/api/stars/game', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + auth() }, body: JSON.stringify({ n: 1, tro: location.pathname }) }).catch(function () { /* mat mang: bo qua */ });
  }
  // bam mic thi dung video truoc (khong thi micro nghe ca tieng video)
  $('shDoc').addEventListener('click', function (e) { if (e.target.closest('.dt-mic,[data-dt-lai]') && may) { motDoan = false; may.dung(); } }, true);

  /* ---------------- nút ---------------- */
  function veCaiDat() {
    [].forEach.call(document.querySelectorAll('[data-hien]'), function (n) { var k = n.getAttribute('data-hien'); n.setAttribute('aria-pressed', !!caiDat[k]); $('shHoc').classList.toggle('an-' + k, !caiDat[k]); });
    $('shDungCau').setAttribute('aria-pressed', !!dungCau()); $('shDungCau').textContent = laAm() ? 'Dừng để em đọc theo' : 'Dừng sau mỗi câu'; $('shLap').textContent = laAm() ? 'Lặp mục này' : 'Lặp câu này'; $('shLap').setAttribute('aria-pressed', !!caiDat.lap);
    [].forEach.call(document.querySelectorAll('[data-toc]'), function (n) { n.setAttribute('aria-pressed', +n.getAttribute('data-toc') === caiDat.toc); });
    ghi('hyv_shadowing', caiDat);
  }
  var HINH_TUA = [$('shTruoc').innerHTML, $('shSau').innerHTML];
  function nutTua(co) { $('shTruoc').innerHTML = co ? '<b>−5s</b>' : HINH_TUA[0]; $('shSau').innerHTML = co ? '<b>+5s</b>' : HINH_TUA[1]; }
  function tua(n) { if (may) may.den(Math.max(0, may.luc() + n)); } // bai chua co loi: tua 5 giay
  function phatDung() {
    if (!may) return;
    if (may.dangPhat()) { motDoan = false; may.dung(); return; }
    if (daDung >= 0 && bai.cau[daDung]) { phatCau(caiDat.lap ? daDung : Math.min(daDung + 1, bai.cau.length - 1)); return; }
    if (bai.cau[chon] && (may.luc() < bai.cau[0].s - 0.5)) { phatCau(chon); return; }
    may.phat();
  }
  $('shPhat').addEventListener('click', phatDung);
  $('shTruoc').addEventListener('click', function () { if (bai && !bai.cau.length) tua(-5); else if (chon > 0) phatCau(chon - 1); });
  $('shSau').addEventListener('click', function () { if (bai && !bai.cau.length) tua(5); else if (bai && chon < bai.cau.length - 1) phatCau(chon + 1); });
  $('shDungCau').addEventListener('click', function () { var k = laAm() ? 'dungAm' : 'dungCau'; caiDat[k] = caiDat[k] ? 0 : 1; if (caiDat[k]) caiDat.lap = 0; veCaiDat(); });
  $('shLap').addEventListener('click', function () { caiDat.lap = caiDat.lap ? 0 : 1; if (caiDat.lap && !laAm()) caiDat.dungCau = 0; veCaiDat(); });
  // Mo tu the video trong Luot Han ngu (/luot): nut ← (trong bai + thanh tren) quay ve dung the cu trong Luot
  var tuLuot = false;
  try {
    // luot.js ghi 'hyv_sh_tu_luot' = '#<id video>' khi em bam the video (trang khong gui Referer)
    tuLuot = !!location.hash && sessionStorage.getItem('hyv_sh_tu_luot') === location.hash;
  } catch (e) { tuLuot = false; }
  function veLuot() { if (history.length > 1) history.back(); else location.href = '/luot'; }
  if (tuLuot) {
    var nutVe = $('shVe'), nutTren = document.querySelector('.sh-thanh a.sh-nut');
    if (nutVe) nutVe.lastElementChild.textContent = 'Lướt Hán ngữ';
    if (nutTren) { nutTren.href = '/luot'; nutTren.innerHTML = '<span aria-hidden="true">←</span> Lướt Hán ngữ'; nutTren.addEventListener('click', function (e) { e.preventDefault(); veLuot(); }); }
  }
  $('shVe').addEventListener('click', function () { if (tuLuot) { veLuot(); return; } location.hash = ''; });
  document.addEventListener('click', function (e) {
    var n = e.target.closest('[data-cau],[data-hien],[data-toc],[data-loc]'); if (!n) return;
    if (n.hasAttribute('data-cau')) phatCau(+n.getAttribute('data-cau'));
    else if (n.hasAttribute('data-hien')) { var k = n.getAttribute('data-hien'); caiDat[k] = caiDat[k] ? 0 : 1; veCaiDat(); }
    else if (n.hasAttribute('data-toc')) { caiDat.toc = +n.getAttribute('data-toc'); veCaiDat(); if (may) may.tocDo(caiDat.toc); }
    else { loc = n.getAttribute('data-loc'); veDs(); }
  });
  document.addEventListener('keydown', function (e) {
    if (!bai || e.ctrlKey || e.altKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test((e.target || {}).tagName)) return;
    if (e.key === ' ') { e.preventDefault(); phatDung(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); $('shTruoc').click(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); $('shSau').click(); }
  });

  function theoDiaChi() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (id) { mo(id); return; }
    dong(); document.title = 'Shadowing video · Hi Hán 喜汉';
    $('shHoc').hidden = true; $('shDs').hidden = false; if (ds.length) veDs();
  }
  window.addEventListener('hashchange', theoDiaChi);
  veCaiDat(); taiDs(); theoDiaChi();
  window.__sh = { may: function () { return may; }, bai: function () { return bai; }, chon: function () { return chon; }, nhip: nhip, datMay: function (m) { may = m; } }; // cho kiem thu
})();
