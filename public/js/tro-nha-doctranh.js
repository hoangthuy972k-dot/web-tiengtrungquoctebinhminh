/* Tro "Nhìn tranh đọc chữ" (key doctranh) — 2026-12-19, co giao gui anh mot app luyen doc va nho lam len web.
   Moi tu: tranh + o thanh mau / van mau + chu Han + nghia. May doc mau tung phan (ch → uān → 穿), roi em bam 🎤 doc lai;
   may cham 0–100 va to do dung phan doc lech (thanh mau, van mau hay thanh dieu) kem cach sua.
   · Tranh: anh that cua phan "Học trực quan" (v.hinh — game-hub.js lay) > tranh 3D /images/wu > emoji.
   · Doc mau tung phan: window.AM_TIET (am-tiet.js) cho san 1 chu chi co mot cach doc cho moi am tiet; thanh mau doc theo ten goi (bo po mo fo).
   · Nghe: Web Speech zh-CN (mien phi) -> POST /api/doc-am (doc-am.js). May khong nghe duoc -> ghi am, nghe lai giong minh, tu danh dau.
   · Tro nay CO hien pinyin (do la bai hoc), khac cac tro khac. Doc sai khong bi xep vao lich on tu vung (do la loi phat am). */
(function () {
  'use strict';
  var T = window.TroNha, TA = window.TachAm;
  if (!T || !TA) return;
  /* Muc do chung (T.muc, 2026-12-27) — nhe tay vi may nghe chi gan dung: so tu Dễ 6 · Vừa 8 · Khó 10;
     diem dat Dễ 70 · Vừa 80 · Khó 85; Khó: may doc mau ca tu mot lan (khong doc tach tung phan — em cham o de nghe rieng).
     Khong tim, khong dong ho. Thuong vui: doc chuan (>= 95) ngay lan dau 3 tu lien = "Phát thanh viên nhí". */
  var SO_TU_MUC = { de: 6, vua: 8, kho: 10 }, DAT_MUC = { de: 70, vua: 80, kho: 85 };
  var SO_TU = 8, DAT = 80;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var TEN_DAU = { b: '玻', p: '坡', m: '摸', f: '佛', d: '德', t: '特', n: '讷', l: '乐', g: '哥', k: '科', h: '喝', j: '机', q: '七', x: '西',
    zh: '知', ch: '吃', sh: '诗', r: '日', z: '资', c: '疵', s: '思' };
  var GOC_YW = { i: 'yi', ia: 'ya', ie: 'ye', iao: 'yao', iu: 'you', ian: 'yan', 'in': 'yin', iang: 'yang', ing: 'ying', iong: 'yong',
    u: 'wu', ua: 'wa', uo: 'wo', uai: 'wai', ui: 'wei', uan: 'wan', un: 'wen', uang: 'wang',
    'ü': 'yu', 'üe': 'yue', 'üan': 'yuan', 'ün': 'yun', o: 'wo' };
  var MEO_THANH = { 1: 'thanh 1 cao và ngang, giữ đều giọng', 2: 'thanh 2 đi lên như khi hỏi lại “hả?”', 3: 'thanh 3 xuống thấp rồi hơi lên', 4: 'thanh 4 xuống nhanh và dứt khoát', 0: 'thanh nhẹ đọc ngắn và nhẹ' };
  var MEO_DAU = { zh: 'cong lưỡi lên, không bật hơi', ch: 'cong lưỡi lên và bật hơi mạnh', sh: 'cong lưỡi lên, để hơi xát ra', r: 'cong lưỡi như sh nhưng có rung giọng',
    z: 'đầu lưỡi thẳng sau răng, không bật hơi', c: 'đầu lưỡi thẳng sau răng, bật hơi mạnh', s: 'đầu lưỡi thẳng, hơi xát nhẹ',
    j: 'mặt lưỡi áp vòm, không bật hơi', q: 'mặt lưỡi áp vòm, bật hơi mạnh', x: 'mặt lưỡi gần vòm, hơi xát nhẹ',
    p: 'mím môi rồi bật hơi mạnh', t: 'đầu lưỡi chạm răng, bật hơi mạnh', k: 'cuống lưỡi, bật hơi mạnh',
    b: 'mím môi, không bật hơi', d: 'đầu lưỡi chạm răng, không bật hơi', g: 'cuống lưỡi, không bật hơi',
    n: 'hơi ra đằng mũi', l: 'đầu lưỡi chạm rồi thả, hơi ra hai bên', h: 'hơi ra từ cuống họng', f: 'răng trên chạm môi dưới', m: 'mím môi, hơi ra đằng mũi' };
  var MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M8.5 21h7"/></svg>';
  var LOA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';

  function boThanh(s) { return s.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC'); }
  function chuDoc(khoa) { return (window.AM_TIET || {})[khoa] || ''; }
  // Chu de may doc rieng van mau: uān -> 弯 ; khong co am tiet rieng (ōng, zhī…) -> '' (doc ca am tiet)
  function docVan(a) { return a.goc === '-i' || !a.th || a.nhi ? '' : chuDoc((GOC_YW[a.goc] || a.goc) + a.th); }
  function docAm(a) { return a.nhi || !a.th ? '' : chuDoc(a.dau + boThanh(a.van) + a.th); }
  function maEmoji(e) { return Array.from(e).map(function (c) { return c.codePointAt(0).toString(16); }).filter(function (c) { return c !== 'fe0f'; }).join('-'); }
  function coGhi() { return !!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }
  function tb(ds) { return ds.length ? Math.round(ds.reduce(function (s, x) { return s + x.diem; }, 0) / ds.length) : 0; }
  function mauDiem(d) { return d >= DAT ? 'is-dat' : d >= 50 ? 'is-vua' : 'is-thap'; }

  T.dangKy({
    key: 'doctranh',
    ten: 'Nhìn tranh đọc chữ',
    emoji: '🎤',
    chu: '读',
    nen: 'linear-gradient(160deg,#ffe3b0 0%,#f2a65a 100%)',
    moTa: 'Xem tranh, nghe đọc mẫu từng phần thanh mẫu – vận mẫu, rồi em đọc lại. Máy chấm tới 100 điểm và chỉ ra chỗ đọc chưa đúng.',
    canToiThieu: 4,
    mo: function (hop, o) {
      var sk = T.khung(hop, this, {});
      var song = true, luot = 0, hens = [], g = null, tuGhi = !SR, urlGhi = '';
      var ds = [], i = 0, kq = [], cur = null, el = {}, chuan = 0, chuanLien = 0, khoMau = false;
      var kho = o.vocab.map(function (v) {
        var am = v.zh.length <= 8 ? TA.tachTu(v.pyGoc || v.py, v.zh) : null;
        if (!am || am.length > 4 || (am.length === 1 && !am[0].th)) return null;  // bo cau dai va tro tu doc nhe (吗, 的…)
        if (!v.hinh && !v.em) return null;
        return { v: v, am: am, zh: v.zh };
      }).filter(Boolean);

      function hen(f, ms) { var l = luot; hens.push(setTimeout(function () { if (song && l === luot) f(); }, ms)); }
      function dungDoc() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* bo qua */ } }
      function dungHet() {
        luot++;
        hens.forEach(clearTimeout); hens = [];
        dungDoc();
        if (!g) return;
        var s = g; g = null; s.huy = true;
        clearTimeout(s.hen);
        try { if (s.rec) s.rec.abort(); } catch (e) { /* bo qua */ }
        try { if (s.mr && s.mr.state !== 'inactive') s.mr.stop(); } catch (e) { /* bo qua */ }
        if (s.luong) s.luong.getTracks().forEach(function (t) { t.stop(); });
      }
      function tatNhac() { if (window.NhacNen) window.NhacNen.tat(); } // nhac nen lam may nghe nham

      /* ---------- doc mau ---------- */
      function doc(chu, cham, xong) {
        var l = luot, roi = false, dem = null;
        function tiep() { if (roi) return; roi = true; clearTimeout(dem); if (song && l === luot && xong) xong(); }
        dem = setTimeout(tiep, 1500 + chu.length * 700);
        try {
          var u = new SpeechSynthesisUtterance(chu);
          u.lang = 'zh-CN'; u.rate = cham || 0.8;
          u.onend = function () { setTimeout(tiep, 120); };
          u.onerror = function () { setTimeout(tiep, 400); };
          speechSynthesis.speak(u);
        } catch (e) { /* khong co giong doc: van chay hinh */ }
      }
      function sang(ds2) {
        sk.san.querySelectorAll('.dtr-sang').forEach(function (x) { x.classList.remove('dtr-sang'); });
        (ds2 || []).forEach(function (s) { sk.san.querySelectorAll(s).forEach(function (x) { x.classList.add('dtr-sang'); }); });
      }
      function docMau(xong) {
        dungHet();
        noi('👂 Nghe kỹ nhé', 'nghe');
        var buoc = [];
        if (cur.am.length <= 2 && !khoMau) cur.am.forEach(function (a, k) {
          if (!a.dau) return;
          buoc.push({ s: ['[data-o="d' + k + '"]'], c: TEN_DAU[a.dau] });
          var vm = docVan(a);
          if (vm) buoc.push({ s: ['[data-o="v' + k + '"]'], c: vm });
        });
        buoc.push({ s: ['.dtr-han'], c: cur.zh, r: 0.7 });
        (function chay(n) {
          if (n >= buoc.length) { sang([]); if (xong) xong(); return; }
          sang(buoc[n].s);
          doc(buoc[n].c, buoc[n].r, function () { chay(n + 1); });
        })(0);
      }
      function denLuot() { noi('Đến lượt em đọc 🎤', 'moi'); veMic(true); }
      function bamO(ma) {
        var k = +ma.slice(1), a = cur.am[k], c, cho = !cur.kq;
        if (ma.charAt(0) === 'd') c = TEN_DAU[a.dau];
        else if (ma.charAt(0) === 'v') c = (a.dau ? docVan(a) : '') || docAm(a) || cur.zh;
        else c = (cur.am.length > 1 && docAm(a)) || cur.zh;
        dungHet();
        sang(['[data-o="' + ma + '"]']);
        if (cho) denLuot();
        doc(c, 0.7, function () { sang([]); });
      }

      /* ---------- ve 1 tu ---------- */
      function noi(chu, kieu) { if (el.noi) { el.noi.textContent = chu; el.noi.className = 'dtr-noi' + (kieu ? ' is-' + kieu : ''); } }
      function tranh() {
        var v = cur.v, h = T.tao('div', 'dtr-tranh' + (v.hinh ? ' co-anh' : '')), im = document.createElement('img');
        im.alt = ''; im.draggable = false;
        im.onerror = function () {
          if (v.hinh && v.em && im.getAttribute('data-thu') !== '1') {
            im.setAttribute('data-thu', '1'); h.classList.remove('co-anh'); im.src = '/images/wu/' + maEmoji(v.em) + '.png';
            return;
          }
          h.classList.remove('co-anh');
          h.innerHTML = '<span class="dtr-emoji" aria-hidden="true">' + T.esc(v.em || '🖼️') + '</span>';
        };
        im.src = v.hinh || '/images/wu/' + maEmoji(v.em) + '.png';
        h.appendChild(im);
        return h;
      }
      function veTu() {
        dungHet();
        cur = ds[i]; cur.kq = null; cur.lan = 0; // lan: so lan may da cham tu nay (lan 1 = ngay lan dau)
        if (urlGhi) { URL.revokeObjectURL(urlGhi); urlGhi = ''; }
        sk.deBai('<span class="dtr-so">Từ ' + (i + 1) + '/' + ds.length + '</span>');
        sk.san.innerHTML = ''; sk.duoi.innerHTML = '';
        var b = T.tao('div', 'dtr-ban dtr-' + cur.am.length);
        b.appendChild(tranh());
        b.appendChild(T.tao('div', 'dtr-cot', cur.am.map(function (a, k) {
          return '<div class="dtr-am"><div class="dtr-pa">' +
            (a.dau ? '<button type="button" class="dtr-o" data-o="d' + k + '" aria-label="Nghe thanh mẫu ' + a.dau + '">' + a.dau + '</button>' : '') +
            '<button type="button" class="dtr-o" data-o="v' + k + '" aria-label="Nghe ' + (a.dau ? 'vận mẫu ' : 'âm ') + a.van + '">' + a.van + '</button></div>' +
            '<button type="button" class="dtr-han" data-o="h' + k + '" lang="zh-CN" aria-label="Nghe chữ ' + a.han + '">' + a.han + '</button></div>';
        }).join('')));
        b.appendChild(T.tao('p', 'dtr-nghia', T.esc(cur.v.vn)));
        el.noi = T.tao('p', 'dtr-noi'); el.noi.setAttribute('role', 'status');
        b.appendChild(el.noi);
        sk.san.appendChild(b);
        el.duoi = T.tao('div', 'dtr-duoi');
        sk.duoi.appendChild(el.duoi);
        veMic();
        hen(function () {
          docMau(function () {
            // May tinh, Android: tu tu 2 tro di tu mo micro. iPhone chi cho mo micro khi em cham nut.
            if (!IOS && !tuGhi && kq.some(function (x) { return x && !x.bo; })) batNghe(); else denLuot();
          });
        }, 350);
      }
      function nut(cls, html, nhan, f) {
        var x = T.tao('button', cls, html);
        x.type = 'button';
        if (nhan) x.setAttribute('aria-label', nhan);
        x.addEventListener('click', f);
        return x;
      }
      function veMic(moi) {
        el.duoi.innerHTML = '';
        var h = T.tao('div', 'dtr-hang');
        h.appendChild(nut('dtr-phu', LOA + '<span>Nghe lại</span>', '', function () { veMic(); docMau(denLuot); }));
        h.appendChild(nut('dtr-mic' + (moi ? ' is-moi' : ''), MIC, 'Bấm để đọc', batNghe));
        h.appendChild(nut('dtr-phu', '<b aria-hidden="true">⏭</b><span>Bỏ qua</span>', 'Bỏ qua từ này', function () { ghiKq(0, true); chuanLien = 0; tiep(); }));
        el.duoi.appendChild(h);
        el.duoi.appendChild(T.tao('p', 'dtr-chu', tuGhi ? 'Bấm micro để ghi âm giọng em' : 'Bấm micro rồi đọc to, rõ'));
      }
      function veDangNghe(chu) {
        el.duoi.innerHTML = '';
        el.duoi.appendChild(nut('dtr-song', '<span class="dtr-song-hat" aria-hidden="true">' + new Array(22).join('<i></i>') + '</span><span class="dtr-chu">' + chu + '</span>', 'Đang nghe, bấm để kết thúc', ketThuc));
        noi('🗣️ Em đọc đi!', 'doc');
      }

      /* ---------- nghe va cham ---------- */
      function batNghe() {
        dungHet(); boToMau(); sang(['.dtr-han']);
        cur.kq = null;
        if (tuGhi) { batGhi(); return; }
        var s = { pa: [], tam: '', loi: '' }, l = luot, rec;
        function phien() { return song && g === s && l === luot; }
        try { rec = s.rec = new SR(); } catch (e) { tuGhi = true; batNghe(); return; }
        g = s;
        rec.lang = 'zh-CN'; rec.continuous = false; rec.interimResults = true; rec.maxAlternatives = 5;
        rec.onresult = function (e) {
          if (!phien()) return;
          var r = e.results[e.results.length - 1];
          if (!r.isFinal) { s.tam = r[0].transcript; return; }
          for (var k = 0; k < r.length; k++) if (r[k].transcript && s.pa.indexOf(r[k].transcript) < 0) s.pa.push(r[k].transcript);
          try { rec.stop(); } catch (er) { /* bo qua */ }
        };
        rec.onerror = function (e) { s.loi = (e && e.error) || 'loi'; };
        rec.onend = function () { if (phien()) chot(s); };
        try { rec.start(); } catch (e) { g = null; denLuot(); noi('Micro đang bận, em bấm lại nhé.', 'sai'); return; }
        s.hen = setTimeout(function () { if (phien()) ketThuc(); }, 5500 + cur.am.length * 700);
        veDangNghe('Đang nghe… Bấm để kết thúc');
      }
      function ketThuc() {
        var s = g;
        if (!s || s.dung) return;
        s.dung = true;
        if (s.mr) { try { s.mr.stop(); } catch (e) { /* bo qua */ } return; }
        try { s.rec.stop(); } catch (e) { /* bo qua */ }
        setTimeout(function () { if (g === s) chot(s); }, 2200); // trinh duyet khong goi onend
      }
      function chot(s) {
        if (g !== s) return;
        g = null; clearTimeout(s.hen); sang([]);
        if (!s.pa.length && s.tam) s.pa.push(s.tam);
        if (!s.pa.length) { baoLoi(s.loi); return; }
        noi('Đang chấm…');
        el.duoi.innerHTML = '';
        cham(s.pa);
      }
      function baoLoi(l) {
        if (/^(service-not-allowed|language-not-supported)$/.test(l)) tuGhi = true;
        veMic(true);
        if (tuGhi) noi('Trình duyệt này không tự chấm được. Em ghi âm rồi nghe lại so với mẫu nhé.', 'sai');
        else if (l === 'not-allowed') noi('🔒 Chưa được dùng micro. Bấm biểu tượng cạnh địa chỉ trang, cho phép Micro rồi bấm lại.', 'sai');
        else if (l === 'audio-capture') noi('Không tìm thấy micro trên máy.', 'sai');
        else if (l === 'network') noi('📶 Mạng yếu, máy chưa nghe được. Em thử lại nhé.', 'sai');
        else noi('Máy chưa nghe thấy gì. Em đọc to và gần micro hơn nhé.', 'sai');
      }
      function cham(pa) {
        var l = luot, than = JSON.stringify({ zh: cur.zh, py: cur.am.map(function (a) { return a.py; }).join(' '), nghe: pa });
        var het = new Promise(function (_, hong) { setTimeout(function () { hong(new Error('cham')); }, 6000); });
        Promise.race([het, fetch('/api/doc-am', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: than })
          .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })])
          .catch(function () { // mat mang: so chu Han ngay tren may
            var c = cur.am.map(function (a) { return pa[0].indexOf(a.han.charAt(0)) >= 0 ? 1 : 0; }), n = c.filter(Boolean).length;
            return { diem: Math.round(100 * n / c.length), nghe: pa[0], am: c.map(function (x, k) { return { dau: x, van: x, th: x, doc: x ? cur.am[k].py : '' }; }) };
          })
          .then(function (r) { if (song && l === luot) veKq(r); });
      }
      function boToMau() {
        sk.san.querySelectorAll('.dtr-dung,.dtr-sai').forEach(function (x) { x.classList.remove('dtr-dung', 'dtr-sai'); });
        var m = sk.san.querySelector('.dtr-meo'), b = sk.san.querySelector('.dtr-ban');
        if (m) m.remove();
        if (b) b.classList.remove('co-kq', 'co-loi');
      }
      function loiKhuyen(r) {
        for (var k = 0; k < cur.am.length; k++) {
          var a = cur.am[k], x = r.am[k] || {}, ten = '<b>' + a.py + '</b>';
          if (!x.doc) return r.nghe ? 'Máy chưa nghe thấy ' + ten + '. Em đọc rõ cả từ nhé.' : 'Máy chưa nhận ra từ này. Em nghe mẫu rồi đọc theo nhé.';
          if (x.dau && x.van && x.th) continue;
          var nghe = 'Máy nghe thành <b>' + T.esc(x.doc) + '</b>. ';
          if (!x.dau && !x.van) return nghe + 'Em nghe lại ' + ten + ' rồi đọc theo nhé.';
          if (!x.dau) return nghe + (a.dau ? 'Thanh mẫu <b>' + a.dau + '</b>: ' + (MEO_DAU[a.dau] || 'nghe lại mẫu') + '.' : 'Âm này không có thanh mẫu, đọc thẳng ' + ten + '.');
          if (!x.van) return nghe + 'Chú ý vận mẫu <b>' + a.van + '</b>' + (/ng$/.test(a.goc) ? ': cuối âm đưa hơi ra mũi, miệng vẫn mở.' : /n$/.test(a.goc) ? ': cuối âm đầu lưỡi chạm chân răng trên.' : /^ü/.test(a.goc) ? ': chu tròn môi.' : '.');
          return nghe + 'Chú ý ' + MEO_THANH[a.th] + '.';
        }
        return '';
      }
      function veKq(r) {
        cur.kq = r;
        sk.san.firstChild.classList.add('co-kq');
        var dat = r.diem >= DAT, het = true;
        function to(ma, dung) { var n = sk.san.querySelector('[data-o="' + ma + '"]'); if (n) n.classList.add(dung ? 'dtr-dung' : 'dtr-sai'); }
        r.am.forEach(function (x, k) {
          var ca = x.dau && x.van && x.th;
          if (cur.am[k].dau) { to('d' + k, x.dau); to('v' + k, x.van && x.th); } else to('v' + k, ca);
          to('h' + k, ca);
          if (!ca) het = false;
        });
        noi(r.diem >= 95 ? '🎉 Chuẩn rồi!' : dat ? '👏 Tốt lắm!' : r.diem >= 50 ? 'Gần đúng rồi!' : 'Thử lại nhé!', dat ? 'dung' : 'sai');
        var lk = het ? '' : loiKhuyen(r);
        if (lk) sk.san.firstChild.classList.add('co-loi');
        if (lk) el.noi.insertAdjacentHTML('afterend', '<p class="dtr-meo">' + lk + '</p>');
        cur.lan = (cur.lan || 0) + 1;
        var moi = ghiKq(r.diem), dauTien = cur.lan === 1;
        // doc lan dau da dat: tinh combo + ghi tu da nho; doc lai moi dat van duoc sao (nhe tay); doc chua dat khong vao lich on (loi phat am)
        if (dat) { if (moi) T.keuDung(false, dauTien ? cur.v : null); else T.keuDung(true); } else T.keu(300, 0.16);
        if (dauTien && r.diem >= 95) {
          chuan++; chuanLien++;
          if (chuanLien % 3 === 0) { sk.bay('🎙️ Phát thanh viên nhí! ' + chuanLien + ' từ chuẩn liền', 'vang'); if (T.keuThang) T.keuThang(); }
        } else if (dauTien) chuanLien = 0;
        el.duoi.innerHTML = '';
        var h = T.tao('div', 'dtr-hang');
        h.appendChild(nut('dtr-phu', MIC + '<span>Đọc lại</span>', '', batNghe));
        h.appendChild(T.tao('div', 'dtr-diem ' + mauDiem(r.diem), '<b>' + r.diem + '</b><small>điểm</small>'));
        h.appendChild(nut('dtr-phu dtr-tiep', '<b aria-hidden="true">→</b><span>' + (i + 1 < ds.length ? 'Từ tiếp' : 'Kết quả') + '</span>', '', tiep));
        el.duoi.appendChild(h);
        el.duoi.appendChild(nutNgheNho());
        if (het && r.diem >= 95) hen(tiep, 2600); // dung het thi tu sang tu sau
      }
      function nutNgheNho() {
        return nut('dtr-nghemau', LOA + ' Nghe mẫu', '', function () { dungHet(); sang(['.dtr-han']); doc(cur.zh, 0.7, function () { sang([]); }); });
      }
      // Giu diem cao nhat cua tu; tra ve true neu lan nay moi dat (cong sao 1 lan / tu)
      function ghiKq(diem, bo) {
        var k = kq[i] || (kq[i] = { v: cur.v, diem: 0, bo: 1 }), truoc = k.diem >= DAT;
        if (!bo) k.bo = 0;
        if (diem > k.diem) k.diem = diem;
        sk.diem(tb(daDoc()));
        return !truoc && k.diem >= DAT;
      }
      function daDoc() { return kq.filter(function (x) { return x && !x.bo; }); }

      /* ---------- ghi am nghe lai (may khong nhan dien duoc giong) ---------- */
      function batGhi() {
        if (!coGhi()) { tuDanhDau('Máy này không ghi âm được. Em nghe mẫu rồi đọc to theo nhé.'); return; }
        var s = g = { manh: [] }, l = luot;
        navigator.mediaDevices.getUserMedia({ audio: true }).then(function (luong) {
          if (!song || g !== s || l !== luot) { luong.getTracks().forEach(function (t) { t.stop(); }); return; }
          s.luong = luong;
          var mr = s.mr = new MediaRecorder(luong);
          mr.ondataavailable = function (e) { if (e.data && e.data.size) s.manh.push(e.data); };
          mr.onstop = function () {
            luong.getTracks().forEach(function (t) { t.stop(); });
            if (s.huy || g !== s) return;
            clearTimeout(s.hen);
            if (urlGhi) URL.revokeObjectURL(urlGhi);
            urlGhi = URL.createObjectURL(new Blob(s.manh, { type: mr.mimeType || 'audio/webm' }));
            tuDanhDau('Nghe giọng em rồi so với mẫu nhé.');
          };
          mr.start();
          s.hen = setTimeout(ketThuc, 3500 + cur.am.length * 600);
          veDangNghe('Đang ghi âm… Bấm để kết thúc');
        }).catch(function () { if (song && l === luot) tuDanhDau('🔒 Chưa được dùng micro. Em nghe mẫu rồi đọc to theo nhé.'); });
      }
      function tuDanhDau(chu) {
        g = null; sang([]);
        noi(chu);
        el.duoi.innerHTML = '';
        var h = T.tao('div', 'dtr-hang'), h2 = T.tao('div', 'dtr-hang');
        h.appendChild(nutNgheNho());
        if (urlGhi) h.appendChild(nut('dtr-nghemau', '▶ Giọng em', '', function () { dungDoc(); new Audio(urlGhi).play().catch(function () { /* bo qua */ }); }));
        if (coGhi()) h2.appendChild(nut('tn-nut', 'Đọc lại', '', batNghe));
        h2.appendChild(nut('tn-nut tn-nut-chinh', 'Em đọc giống rồi ✓', '', function () { cur.tay = 1; ghiKq(100); T.keuDung(true); tiep(); }));
        el.duoi.appendChild(h); el.duoi.appendChild(h2);
      }

      /* ---------- van ---------- */
      function tiep() { if (i + 1 < ds.length) { i++; veTu(); } else hetVan(); }
      function hetVan() {
        dungHet();
        var lam = daDoc(), dat = lam.filter(function (x) { return x.diem >= DAT; }).length, tay = ds.some(function (x) { return x.tay; });
        sk.deBai('');
        // tu danh dau (khong co may cham) luu ky luc rieng, khong lan voi diem may cham
        T.ketQua(sk, tay ? 'doctranh-tu' : 'doctranh', { diem: tb(lam), dung: dat, tong: ds.length, loi: lam.length ? undefined : 'Lần sau em đọc thử nhé!' }, vanMoi);
        var chi = sk.san.querySelector('.tn-kq-chi'), b = sk.san.querySelector('.tn-ketqua');
        if (chi) chi.textContent = tay ? 'Em đã đọc ' + dat + '/' + ds.length + ' từ' : 'Điểm trung bình · đọc đạt (từ ' + DAT + ' điểm) ' + dat + '/' + ds.length + ' từ';
        if (chi && chuan && !tay) chi.insertAdjacentHTML('afterend', '<div class="dtr-chuan">🎙️ Đọc chuẩn ngay lần đầu: <b>' + chuan + '</b> từ' + (chuan >= 3 ? ' — giọng phát thanh viên!' : '') + '</div>');
        if (b && lam.length && !tay) b.appendChild(T.tao('div', 'dtr-bang', kq.map(function (x) {
          return '<span><em lang="zh-CN">' + T.esc(x.v.zh) + '</em><i>' + T.esc(x.v.pyGoc || '') + '</i><b class="' + (x.bo ? '' : mauDiem(x.diem)) + '">' + (x.bo ? '–' : x.diem) + '</b></span>';
        }).join('')));
      }
      function vanMoi() {
        tatNhac();
        var mId = T.muc().id;
        SO_TU = SO_TU_MUC[mId] || 8; DAT = DAT_MUC[mId] || 80; khoMau = mId === 'kho';
        chuan = 0; chuanLien = 0;
        var ca = T.xepTu(kho.map(function (x) { return x.v; })).map(function (v) { return kho.filter(function (x) { return x.zh === v.zh; })[0]; }).filter(Boolean);
        // Nhin tranh ma doc: uu tien tu co anh that (toi da 5 tu), con lai tranh 3D; giu thu tu tu yeu truoc
        var anh = ca.filter(function (x) { return x.v.hinh; }).slice(0, 5), con = ca.filter(function (x) { return anh.indexOf(x) < 0; }).slice(0, SO_TU - anh.length);
        ds = ca.filter(function (x) { return anh.indexOf(x) >= 0 || con.indexOf(x) >= 0; });
        ds.forEach(function (x) { x.tay = 0; });
        i = 0; kq = [];
        sk.diem(0);
        veTu();
      }

      if (kho.length < 4) {
        tatNhac();
        hop.innerHTML = '<p class="tn-thieu">Các bài đã chọn có ít từ để đọc theo tranh. Em chọn thêm bài rồi chơi lại nhé.</p>';
        return { dung: function () { } };
      }
      sk.san.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('[data-o]');
        if (b && !g) bamO(b.getAttribute('data-o'));
      });
      T.manMoi(sk, {
        ic: '🎤', ten: 'Nhìn tranh đọc chữ',
        luat: 'Nghe máy đọc mẫu từng phần, rồi em đọc lại thật to. ' +
          (tuGhi ? 'Máy này sẽ ghi âm để em nghe lại giọng mình.' : 'Máy chấm tới <b>100 điểm</b> và tô đỏ phần đọc chưa đúng.') + ' Chạm vào từng ô để nghe riêng ô đó.' +
          (tuGhi ? '' : ' Đọc chuẩn ngay lần đầu <b>3 từ liền</b> là thành <b>🎙️ phát thanh viên nhí</b>!') +
          '<span class="dtr-muc-ghi">🌱 Dễ: 6 từ, đạt từ 70 điểm · ⭐ Vừa: 8 từ, đạt từ 80 · 🔥 Khó: 10 từ, đạt từ 85, máy chỉ đọc mẫu cả từ.</span>'
      }, vanMoi);
      tatNhac();
      return { dung: function () { song = false; dungHet(); tatNhac(); if (urlGhi) URL.revokeObjectURL(urlGhi); } };
    }
  });
})();
