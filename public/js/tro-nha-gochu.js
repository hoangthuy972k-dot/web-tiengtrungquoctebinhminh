/* ══════════════════════════════════════════════════════════════════
   GO TIENG TRUNG ⌨️ 打字 (2026-12-29) — tro tu choi o nha (/game), co man (1 bai = 1 man, game-hub.js CO_MAN)
   ------------------------------------------------------------------
   Tap go chu Han bang bo go pinyin giong ban phim that tren dien thoai / may tinh:
     nhin tu (chu Han + nghia, KHONG hien pinyin) -> go pinyin khong dau (ü go bang v) -> thanh chu hien cac chu
     cung am (是 / 十 / 事…) -> chon dung chu. Co the chon ca tu 1 lan (xuesheng -> 学生) hoac tung chu (xue -> 学, sheng -> 生).
   "Bo go" = moi tu 1–4 chu cua tat ca bai (GET /api/tim/bo-go, tim-kiem.js) + chu doc mot cach (AM_TIET).
   Loi: chon sai chu -> rung, khong mat tim. Dung ngay lan dau (khong xem pinyin) moi tinh la dung.
   Muc do (T.muc): Dễ — 5 chu tren thanh chon, giu thu tu bo go, nghe 🔊 khong mat diem;
     Vừa — 6 chu, chu cung am bi tron; Khó — 8 chu, tu bac 2 chi hien nghia (bam "Xem chữ" −3 diem).
   Go xong trong T.gio(15) giay -> ⚡ +5. Ban phim may tinh: chu cai, Backspace, Space = chon chu 1, phim so = chon chu so do.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha, TA = window.TachAm;
  if (!T) return;

  var KEY = 'gochu', SO_TU = 10, TOI_THIEU = 3;
  var HANG_PHIM = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];

  // 'lǜsè' -> 'lvse' · 'wèi shénme' -> 'weishenme'
  function khoa(py) {
    return String(py || '').toLowerCase().normalize('NFC').replace(/[ǖǘǚǜü]/g, 'v')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z]/g, '');
  }
  var laHan = function (s) { return /^[\u3400-\u9fff]{1,4}$/.test(s); };

  /* ---------------- bo go ---------------- */
  var BO = null, dangTai = null;
  function boMoi() { return { tu: {}, chu: {}, khoaCua: {}, dsKhoa: [] }; }
  function themTu(bo, zh, py) {
    var k = khoa(py);
    if (!k || !laHan(zh)) return;
    if (zh.length === 1) themChu(bo, zh, k);
    else {
      var ds = bo.tu[k] || (bo.tu[k] = []);
      if (ds.indexOf(zh) === -1) { ds.push(zh); if (ds.length === 1) bo.dsKhoa.push(k); }
      bo.khoaCua[zh] = bo.khoaCua[zh] || k;
    }
    // chu le trong tu nhieu chu
    if (zh.length > 1 && TA) {
      var am = null;
      try { am = TA.tachTu(py, zh); } catch (e) { am = null; }
      if (am) am.forEach(function (a) { if (a.han && a.han.length === 1 && !a.nhi) themChu(bo, a.han, khoa(a.py)); });
    }
  }
  function themChu(bo, c, k) {
    if (!k) return;
    var ds = bo.chu[k] || (bo.chu[k] = []);
    if (ds.indexOf(c) === -1) ds.push(c);
    bo.khoaCua[c] = bo.khoaCua[c] || k;
  }
  function lapBo(ds) {
    var bo = boMoi();
    (ds || []).forEach(function (x) { if (x && x[0]) themTu(bo, x[0], x[1]); });
    var A = window.AM_TIET; // chu doc mot cach cho moi am + thanh: them lam chu cung am (xep sau)
    if (A) Object.keys(A).forEach(function (k) { themChu(bo, A[k], k.replace(/\d$/, '').replace(/ü/g, 'v')); });
    return bo;
  }
  function taiBo(xong) {
    if (BO) { xong(BO); return; }
    if (!dangTai) {
      dangTai = [];
      var het = function (ds) { BO = lapBo(ds); var cho = dangTai; dangTai = null; cho.forEach(function (f) { f(BO); }); };
      try {
        fetch('/api/tim/bo-go').then(function (r) { return r.ok ? r.json() : null; })
          .then(function (j) { het(j && j.tu); }, function () { het(null); });
      } catch (e) { het(null); }
    }
    dangTai.push(xong);
  }

  // Am tiet dai nhat o dau chuoi go co trong bo go (xuesheng -> xue)
  function amDau(bo, s) {
    for (var L = Math.min(6, s.length); L >= 1; L--) if (bo.chu[s.slice(0, L)]) return s.slice(0, L);
    return '';
  }

  /* Cac chu hien tren thanh chon cho chuoi go `go` (giong bo go that):
     tu khop ca chuoi -> chu khop ca chuoi -> tu bat dau bang chuoi -> chu cua am dau tien. */
  function ungVien(bo, go, conLai, soO, tronCung) {
    if (!go) return [];
    var ra = [], co = {};
    function them(c, k) { if (!co[c]) { co[c] = 1; ra.push({ c: c, k: k }); } }
    var cung = [];
    (bo.tu[go] || []).forEach(function (c) { cung.push({ c: c, k: go }); });
    (bo.chu[go] || []).forEach(function (c) { cung.push({ c: c, k: go }); });
    if (tronCung) cung = T.tron(cung);
    cung.forEach(function (x) { them(x.c, x.k); });
    if (go.length >= 2) {
      var dau = [];
      bo.dsKhoa.forEach(function (k) { if (k !== go && k.indexOf(go) === 0) dau.push(k); });
      dau.sort(function (a, b) { return a.length - b.length; }).slice(0, 6).forEach(function (k) { bo.tu[k].slice(0, 2).forEach(function (c) { them(c, k); }); });
    }
    var a = amDau(bo, go);
    if (a && a !== go) (tronCung ? T.tron(bo.chu[a].slice(0, 12)) : bo.chu[a]).forEach(function (c) { them(c, a); });
    // chu dung (phan dau cua phan con lai) phai co tren thanh chon neu da go dung
    var top = ra.slice(0, soO);
    if (conLai && !top.some(function (x) { return laDung(x, go, conLai); })) {
      var dung = ra.filter(function (x) { return laDung(x, go, conLai); })[0];
      if (dung) top[Math.floor(Math.random() * top.length)] = dung;
    }
    return top;
  }
  // x co phai mau tiep theo dung khong: chu / tu la dau cua phan con lai, va am cua no khop voi chuoi go
  function laDung(x, go, conLai) {
    if (conLai.indexOf(x.c) !== 0) return false;
    return x.k.indexOf(go) === 0 || go.indexOf(x.k) === 0;
  }

  T.dangKy({
    key: KEY,
    ten: 'Gõ tiếng Trung 打字',
    emoji: '⌨️',
    chu: '打',
    nen: 'linear-gradient(160deg,#e3f1ff 0%,#9cc8f5 55%,#3a78c2 100%)',
    moTa: 'Tập gõ chữ Hán bằng pinyin như bàn phím điện thoại thật: gõ âm, chọn đúng chữ trong các chữ cùng âm.',
    canToiThieu: 3,
    mo: function (hop, o) {
      var ds = (o.vocab || []).filter(function (v) { var zh = String(v.zh || '').trim(); return laHan(zh) && khoa(v.pyGoc || v.py); });
      var coDs = {};
      ds = ds.filter(function (v) { if (coDs[v.zh]) return false; coDs[v.zh] = 1; return true; });
      if (ds.length < TOI_THIEU) {
        if (window.NhacNen) window.NhacNen.tat();
        hop.innerHTML = '<div class="tn-thieu gc-thieu"><div class="gc-thieu-ic" aria-hidden="true">⌨️</div>' +
          '<p>Bài này mới có <b>' + ds.length + '</b> từ gõ được — “Gõ tiếng Trung” cần ít nhất <b>' + TOI_THIEU + '</b> từ.</p>' +
          '<p>Em chọn thêm bài nhé!</p></div>';
        return { dung: function () { } };
      }

      var sk = T.khung(hop, this, {});
      var st = null, hens = [], dang = true, bo = null, nghePhim = null;
      function hen(fn, ms) { hens.push(setTimeout(fn, ms)); }
      function huy() { hens.forEach(clearTimeout); hens = []; }
      function boPhim() { if (nghePhim) { document.removeEventListener('keydown', nghePhim); nghePhim = null; } }

      function gioiThieu() {
        huy(); boPhim();
        T.manMoi(sk, {
          ic: '<span class="gc-moi-vd" aria-hidden="true"><b lang="zh">学生</b><i>→</i><kbd>xuesheng</kbd><i>→</i><span class="gc-moi-ung"><s>1 学声</s><u>2 学生</u></span></span>',
          ten: 'Gõ tiếng Trung 打字',
          luat: 'Nhìn từ, <b>gõ pinyin không dấu</b> (âm <b>ü</b> gõ bằng phím <b>v</b>: nǚ → <kbd>nv</kbd>), rồi chọn đúng chữ trên thanh chữ — có nhiều chữ cùng âm, em phải nhìn kỹ! ' +
            'Chọn cả từ một lần hoặc từng chữ đều được. Chọn sai thì chọn lại, không mất tim. Gõ nhanh được <b>⚡ +5</b>. ' +
            '<span class="gc-muc-ghi">🌱 Dễ: ít chữ để chọn, nghe 🔊 miễn phí · ⭐ Vừa: chữ cùng âm bị xáo trộn · 🔥 Khó: nhiều chữ hơn, về sau chỉ thấy nghĩa tiếng Việt.</span>',
          nut: 'Bắt đầu ▶'
        }, batDau);
      }

      function batDau() {
        huy();
        sk.san.innerHTML = '<p class="gc-tai">⌨️ Đang mở bộ gõ…</p>';
        taiBo(function (b) {
          if (!dang) return;
          bo = b;
          // tu cua bai luon co trong bo go (am dung cua bai)
          ds.forEach(function (v) { themTu(bo, v.zh, v.pyGoc || v.py); });
          var chon = T.xepTu(ds).slice(0, SO_TU);
          st = { bo: chon, i: -1, diem: 0, dung: 0, chuoi: 0, dai: 0, sai: [], kq: [], gui: [] };
          sk.diem(0);
          batPhim();
          tuMoi();
        });
      }

      function batPhim() {
        boPhim();
        nghePhim = function (e) {
          if (!st || !st.v || e.ctrlKey || e.metaKey || e.altKey) return;
          var t = e.target && e.target.tagName;
          if (t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT') return;
          var k = e.key;
          if (st.v.xong) { if (k === 'Enter' || k === ' ') { var n = sk.duoi.querySelector('.tn-nut-chinh'); if (n) { e.preventDefault(); n.click(); } } return; }
          if (/^[a-zA-Z]$/.test(k)) { e.preventDefault(); goChu(k.toLowerCase()); }
          else if (k === 'Backspace') { e.preventDefault(); xoa(); }
          else if (k === ' ' || k === 'Enter') { if (st.v.go) { e.preventDefault(); chonSo(0); } }
          else if (/^[1-9]$/.test(k)) { e.preventDefault(); chonSo(Number(k) - 1); }
          else if (k === 'Escape') { e.preventDefault(); xoaHet(); }
        };
        document.addEventListener('keydown', nghePhim);
      }

      /* ---------------- moi tu ---------------- */
      function tuMoi() {
        huy();
        st.i++;
        if (st.i >= st.bo.length) { ketThuc(); return; }
        var w = st.bo[st.i], mId = T.muc().id, bac = T.bac();
        var py = w.pyGoc || w.py;
        st.v = {
          w: w, py: py, k: khoa(py), go: '', da: '', sai: 0, nghe: false, xemPy: false, xemChu: false, xong: false,
          soO: mId === 'de' ? 5 : mId === 'vua' ? 6 : 8, tron: mId !== 'de', mien: mId === 'de',
          an: mId === 'kho' && bac >= 2, bd: Date.now(), gioi: T.gio(15, 8)
        };
        var v = st.v;
        sk.deBai('<span class="gc-tren">⌨️ Từ <b>' + (st.i + 1) + '</b>/' + st.bo.length +
          (st.chuoi >= 2 ? ' · <span class="gc-chuoi">🔥 ' + st.chuoi + '</span>' : '') + '</span>');
        sk.duoi.innerHTML = '';
        sk.san.innerHTML = '';

        var canh = T.tao('div', 'gc-canh');
        canh.innerHTML =
          '<div class="gc-may">' +
          '  <div class="gc-chat" data-chat aria-label="Tin đã gửi">' + st.gui.slice(-3).map(function (x) {
            return '<p class="gc-bong"><span lang="zh">' + T.esc(x) + '</span><small>✓✓</small></p>';
          }).join('') + '</div>' +
          '  <div class="gc-de">' +
          '    <p class="gc-nhan">Gõ từ này</p>' +
          '    <div class="gc-tu-hang"><span class="gc-tu' + (v.an ? ' is-an' : '') + '" lang="zh" data-tu>' + (v.an ? '？' : T.esc(w.zh)) + '</span>' +
          '      <button type="button" class="gc-loa' + (v.mien ? ' is-mien' : '') + '" data-nghe aria-label="Nghe từ' + (v.mien ? '' : ' (được ít điểm hơn)') + '">🔊</button></div>' +
          '    <p class="gc-nghia">' + T.esc(w.vn) + '</p>' +
          '    <p class="gc-py" data-py hidden></p>' +
          '    <div class="gc-goiy">' +
          (v.an ? '<button type="button" class="gc-gy" data-xemchu>👁 Xem chữ <small>−3</small></button>' : '') +
          '      <button type="button" class="gc-gy" data-xempy>💡 Xem pinyin <small>tính là sai</small></button></div>' +
          '  </div>' +
          '  <div class="gc-o" data-o aria-live="polite"></div>' +
          '  <div class="gc-ung" data-ung role="listbox" aria-label="Chọn chữ"></div>' +
          '  <div class="gc-phim" data-phim>' +
          HANG_PHIM.map(function (h, j) {
            return '<div class="gc-hang">' + (j === 2 ? '<button type="button" class="gc-p gc-p-xh" data-xoahet aria-label="Xoá hết">✕</button>' : '') +
              h.split('').map(function (c) { return '<button type="button" class="gc-p" data-c="' + c + '">' + c + (c === 'v' ? '<sup>ü</sup>' : '') + '</button>'; }).join('') +
              (j === 2 ? '<button type="button" class="gc-p gc-p-xoa" data-xoa aria-label="Xoá 1 chữ cái">⌫</button>' : '') + '</div>';
          }).join('') +
          '    <div class="gc-hang"><button type="button" class="gc-p gc-p-cach" data-cach>chọn chữ 1 <small>(cách)</small></button></div>' +
          '  </div>' +
          (/v/.test(v.k) ? '<p class="gc-meo">💡 Âm <b>ü</b> gõ bằng phím <b>v</b> (lǜ → lv, nǚ → nv)</p>' : '') +
          '</div>';
        sk.san.appendChild(canh);
        v.el = canh;
        veO();

        canh.querySelector('[data-nghe]').addEventListener('click', function () { if (!v.xong && !v.mien) v.nghe = true; T.doc(w.zh); });
        canh.querySelector('[data-xempy]').addEventListener('click', function () {
          if (v.xong) return;
          if (!v.xemPy) { v.xemPy = true; T.ghiTu(w, false); }
          var p = canh.querySelector('[data-py]'); p.hidden = false; p.textContent = py + '  →  gõ: ' + v.k;
          this.disabled = true;
        });
        var xc = canh.querySelector('[data-xemchu]');
        if (xc) xc.addEventListener('click', function () {
          v.xemChu = true;
          var t = canh.querySelector('[data-tu]'); t.textContent = w.zh; t.classList.remove('is-an');
          xc.parentNode.removeChild(xc);
        });
        canh.querySelector('[data-phim]').addEventListener('click', function (e) {
          var b = e.target.closest('button');
          if (!b || v.xong) return;
          if (b.hasAttribute('data-c')) goChu(b.getAttribute('data-c'));
          else if (b.hasAttribute('data-xoa')) xoa();
          else if (b.hasAttribute('data-xoahet')) xoaHet();
          else if (b.hasAttribute('data-cach')) chonSo(0);
        });
        canh.querySelector('[data-ung]').addEventListener('click', function (e) {
          var b = e.target.closest('[data-j]');
          if (b && !v.xong) chonSo(Number(b.getAttribute('data-j')));
        });
      }

      function conLai() { return st.v.w.zh.slice(st.v.da.length); }

      function veO() {
        var v = st.v;
        v.ung = ungVien(bo, v.go, conLai(), v.soO, v.tron);
        v.el.querySelector('[data-o]').innerHTML =
          (v.da ? '<span class="gc-da" lang="zh">' + T.esc(v.da) + '</span>' : '') +
          (v.go ? '<span class="gc-go">' + T.esc(v.go) + '</span>' : '') +
          '<i class="gc-tro" aria-hidden="true"></i>' +
          (!v.da && !v.go ? '<span class="gc-cho">gõ pinyin…</span>' : '');
        var u = v.el.querySelector('[data-ung]');
        if (!v.go) u.innerHTML = '<span class="gc-ung-trong">Chữ sẽ hiện ở đây</span>';
        else if (!v.ung.length) u.innerHTML = '<span class="gc-ung-trong is-sai">Không có chữ nào đọc “' + T.esc(v.go) + '” — xoá bớt chữ cái nhé</span>';
        else u.innerHTML = v.ung.map(function (x, j) {
          return '<button type="button" class="gc-u" data-j="' + j + '" role="option"><small>' + (j + 1) + '</small><span lang="zh">' + T.esc(x.c) + '</span></button>';
        }).join('');
      }

      function goChu(c) {
        var v = st.v;
        if (v.xong || v.go.length >= 30) return;
        v.go += c;
        T.keu(520 + v.go.length * 8, 0.03, 'triangle');
        veO();
      }
      function xoa() { var v = st.v; if (v.xong || !v.go) return; v.go = v.go.slice(0, -1); veO(); }
      function xoaHet() { var v = st.v; if (v.xong) return; v.go = ''; veO(); }

      function chonSo(j) {
        var v = st.v;
        if (v.xong || !v.ung || !v.ung[j]) return;
        var x = v.ung[j];
        var nut = v.el.querySelectorAll('.gc-u')[j];
        if (!laDung(x, v.go, conLai())) {
          if (nut) { nut.classList.add('is-sai'); nut.disabled = true; }
          if (!v.sai) { st.sai.push(v.w); T.keuSai(v.w); } else T.keu(180, 0.2, 'square');
          v.sai++;
          st.chuoi = 0;
          T.rung(90);
          sk.bay('Chưa đúng chữ — nhìn kỹ lại nhé!', 'sai');
          return;
        }
        // nhan chu: bot phan chuoi go da dung
        v.da += x.c;
        v.go = x.k.indexOf(v.go) === 0 ? '' : v.go.slice(x.k.length);
        T.keu(700, 0.06);
        if (v.da === v.w.zh) { xong(); return; }
        veO();
      }

      function xong() {
        var v = st.v;
        v.xong = true;
        v.go = '';
        veO();
        v.el.querySelector('[data-ung]').innerHTML = '';
        var dauTien = !v.sai && !v.xemPy, giay = (Date.now() - v.bd) / 1000, them;
        var nhanh = dauTien && giay <= v.gioi;
        st.kq[st.i] = dauTien;
        st.gui.push(v.w.zh);
        if (dauTien) {
          st.dung++; st.chuoi++; st.dai = Math.max(st.dai, st.chuoi);
          them = 10 - (v.nghe ? 3 : 0) - (v.xemChu ? 3 : 0) + (st.chuoi >= 3 ? 3 : 0) + (nhanh ? 5 : 0);
          T.keuDung(false, v.w);
        } else { them = 3; T.keuDung(true); }
        them = Math.max(1, them);
        st.diem += them;
        sk.diem(st.diem);
        sk.bay('+' + them + (nhanh ? ' ⚡' : dauTien && st.chuoi >= 3 ? ' 🔥' : ''), 'vang');

        // tin "gui di" + hien dap an day du
        var chat = v.el.querySelector('[data-chat]');
        chat.insertAdjacentHTML('beforeend', '<p class="gc-bong is-moi"><span lang="zh">' + T.esc(v.w.zh) + '</span><small>✓✓</small></p>');
        var tu = v.el.querySelector('[data-tu]'); tu.textContent = v.w.zh; tu.classList.remove('is-an');
        var p = v.el.querySelector('[data-py]'); p.hidden = false;
        p.innerHTML = T.esc(v.py) + ' <span class="gc-py-go">→ gõ <kbd>' + T.esc(v.k) + '</kbd></span>';
        var gy = v.el.querySelector('.gc-goiy'); if (gy) gy.innerHTML = '';
        v.el.querySelector('[data-phim]').classList.add('is-tat');
        v.el.querySelector('.gc-de').classList.add('is-xong');
        hen(function () { T.doc(v.w.zh); }, 250);

        sk.duoi.innerHTML = '<p class="gc-kq-dong">' + (dauTien ? (nhanh ? '⚡ Gõ nhanh! ' : '✅ Đúng ngay! ') + Math.round(giay) + ' giây' : (v.xemPy ? '👍 Gõ xong — lần sau cố nhớ âm nhé!' : '👍 Gõ xong — lần sau nhìn kỹ chữ nhé!')) + '</p>';
        var tiep = T.tao('button', 'tn-nut tn-nut-chinh', st.i + 1 >= st.bo.length ? 'Xem kết quả 🏆' : 'Từ tiếp theo ▶');
        tiep.type = 'button';
        tiep.addEventListener('click', function () { huy(); tuMoi(); });
        sk.duoi.appendChild(tiep);
        setTimeout(function () { try { tiep.focus({ preventScroll: true }); } catch (e) { /* */ } }, 60);
      }

      function ketThuc() {
        huy(); boPhim();
        if (!dang) return;
        st.v = null;
        sk.deBai('');
        T.ketQua(sk, KEY, {
          diem: st.diem, dung: st.dung, tong: st.bo.length, chuoi: st.dai,
          loi: st.dung === st.bo.length ? 'Gõ đúng hết ngay lần đầu!' : 'Gõ xong cả màn!',
          saiDs: st.sai
        }, function () { batDau(); });
        var kq = sk.san.querySelector('.tn-ketqua');
        if (!kq) return;
        var bang = T.tao('div', 'gc-bang', '<b>Cách gõ các từ trong màn:</b><ol>' + st.bo.map(function (w, j) {
          return '<li class="' + (st.kq[j] ? 'is-dung' : 'is-gan') + '"><span lang="zh">' + T.esc(w.zh) + '</span><kbd>' + T.esc(khoa(w.pyGoc || w.py)) + '</kbd></li>';
        }).join('') + '</ol>');
        bang.addEventListener('click', function (e) {
          var li = e.target.closest('li');
          if (!li) return;
          var w = st.bo[Array.prototype.indexOf.call(li.parentNode.children, li)];
          if (w) T.doc(w.zh);
        });
        var meo = T.tao('details', 'gc-cai', '<summary>📱 Cài bàn phím tiếng Trung trên điện thoại của em</summary>' +
          '<p><b>iPhone:</b> Cài đặt → Cài đặt chung → Bàn phím → Bàn phím → Thêm bàn phím mới → Tiếng Trung, Giản thể → <b>Bính âm – QWERTY</b>.</p>' +
          '<p><b>Android (Gboard):</b> Cài đặt Gboard → Ngôn ngữ → Thêm bàn phím → Tiếng Trung (giản thể) → <b>Bính âm</b>.</p>' +
          '<p>Khi nhắn tin, bấm 🌐 để đổi sang bàn phím tiếng Trung rồi gõ y như trong trò này.</p>');
        var chen = kq.querySelector('.tn-kq-on') || kq.querySelector('.tn-nut');
        kq.insertBefore(bang, chen);
        kq.insertBefore(meo, chen);
      }

      gioiThieu();
      return { dung: function () { dang = false; huy(); boPhim(); } };
    }
  });
})();
