/* ══════════════════════════════════════════════════════════════════
   🎁 XƯỞNG GÓI QUÀ 礼物工厂 — tro choi mua Noel (trang /game, Sân chơi chữ Hán)
   ------------------------------------------------------------------
   Xuong cua Ong gia Noel: bang chuyen cho hop qua tu trai sang phai, moi hop gan mot
   the ghi CHU HAN. Ben duoi co 3 tui qua ghi NGHIA tieng Viet. Em keo hop (hoac cham hop
   roi cham tui — hop di dau duoc chon san) vao dung tui truoc khi hop roi khoi bang chuyen.
   Moi dot = 3 tu, moi tu 2 hop (6 hop); xong dot thi buoc no 3 tui, 3 tu moi toi.
   Dot chan dao chieu: the ghi nghia, tui ghi chu Han. 5 dot (30 hop) la thang.
   Bo nham tui: hop bat lai bang chuyen 1 lan (tinh la tu can on); nham lan 2 hoac de hop
   roi khoi bang chuyen: mat 1 tim (co 3 tim), tui dung nhay sang.
   Chi hien trong mua Noel (1/12 – 10/1, gio VN) hoac khi them ?noel=1 vao dia chi.
   Tu vung lay tu cac bai em chon o Sân chơi, KHONG hien pinyin.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha;
  if (!T) return;

  function trongMua() {
    try { if (/[?&]noel=1\b/.test(location.search)) return true; } catch (e) { /* bo qua */ }
    var d = new Date(Date.now() + 7 * 3600 * 1000); // gio Viet Nam
    var m = d.getUTCMonth() + 1, ngay = d.getUTCDate();
    return m === 12 || (m === 1 && ngay <= 10);
  }
  if (!trongMua()) return;

  var KEY = 'noel-goi';
  var TIM = 3;
  var SO_DOT = 5;            // 5 dot
  var SO_TUI = 3;            // moi dot 3 tui = 3 tu
  var HOP_MOI_DOT = 6;       // moi tu 2 hop
  var SAI_TOI_DA = 2;        // bo nham tui lan 2 thi mat hop
  var GIAN = [4.6, 4.2, 3.9, 3.6, 3.3]; // giay giua hai hop cua tung dot (bang chuyen nhanh dan)
  var V = '#2b1d3a';         // net ve
  var MAU_TUI = [{ m: '#d24a3c', d: '#9c241c' }, { m: '#2f8f6a', d: '#1f6b4d' }, { m: '#d09a3a', d: '#9a6417' }];
  var MAU_HOP = [
    { than: '#e2553f', nap: '#c8372d', no: '#f6c24a' },
    { than: '#3aa57c', nap: '#2f8f6a', no: '#fff2cf' },
    { than: '#5b8ad8', nap: '#4f7fd0', no: '#f6c24a' },
    { than: '#f6c24a', nap: '#e9a92b', no: '#c8372d' },
    { than: '#b07ad0', nap: '#9560b8', no: '#fff2cf' }
  ];
  var LOI_VUI = ['Giỏi quá!', 'Chuẩn luôn!', 'Tuyệt vời!', '很好！', 'Đúng rồi!'];

  /* ---------- hinh ve tay (SVG, net dam #2b1d3a cung kieu cua web) ---------- */
  function svgHop(m) {
    return '<svg class="tn-gq-hop-h" viewBox="0 0 64 60" aria-hidden="true">' +
      '<path d="M32 15C24 0 8 3 15 13c3 4 11 4 17 2z" fill="' + m.no + '" stroke="' + V + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M32 15C40 0 56 3 49 13c-3 4-11 4-17 2z" fill="' + m.no + '" stroke="' + V + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="7" y="26" width="50" height="31" rx="3" fill="' + m.than + '" stroke="' + V + '" stroke-width="3.5"/>' +
      '<rect x="26.5" y="26" width="11" height="31" fill="' + m.no + '" stroke="' + V + '" stroke-width="2.5"/>' +
      '<rect x="3" y="14" width="58" height="13" rx="3.5" fill="' + m.nap + '" stroke="' + V + '" stroke-width="3.5"/>' +
      '<rect x="26.5" y="14" width="11" height="13" fill="' + m.no + '" stroke="' + V + '" stroke-width="2.5"/>' +
      '<circle cx="32" cy="14" r="4.5" fill="' + m.no + '" stroke="' + V + '" stroke-width="2.5"/>' +
      '<path d="M13 33v16" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".4"/>' +
      '</svg>';
  }
  function svgTui(m) {
    return '<svg class="tn-gq-tui-h" viewBox="0 0 120 100" aria-hidden="true">' +
      // than tui
      '<path d="M24 34C4 52 6 96 32 96h56c26 0 28-44 8-62z" fill="' + m.m + '" stroke="' + V + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M19 60c-2 14 2 25 11 30" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".28"/>' +
      '<g transform="rotate(8 84 72)"><rect x="74" y="62" width="20" height="18" rx="2" fill="' + m.d + '" stroke="' + V + '" stroke-width="2.5"/>' +
      '<path d="M78 66v10M84 66v10M90 66v10" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".55"/></g>' +
      // mieng tui dang mo (qua lo ra dan khi em bo dung)
      '<g class="tn-gq-tui-mo">' +
        '<ellipse cx="60" cy="33" rx="38" ry="11" fill="#3a2530" stroke="' + V + '" stroke-width="4"/>' +
        '<g class="tn-gq-lo tn-gq-lo1"><rect x="38" y="16" width="19" height="18" rx="2" fill="#f6c24a" stroke="' + V + '" stroke-width="3"/><path d="M47.5 16v18" stroke="#c8372d" stroke-width="3.5"/></g>' +
        '<g class="tn-gq-lo tn-gq-lo2"><rect x="62" y="11" width="19" height="23" rx="2" fill="#5b8ad8" stroke="' + V + '" stroke-width="3"/><path d="M71.5 11v23" stroke="#fff" stroke-width="3.5"/></g>' +
        '<path d="M22 33c6 13 70 13 76 0" fill="' + m.m + '" stroke="' + V + '" stroke-width="4" stroke-linecap="round"/>' +
      '</g>' +
      // tui da buoc no (cuoi dot)
      '<g class="tn-gq-tui-buoc">' +
        '<path d="M24 36C37 31 43 22 38 10 48 3 72 3 82 10 77 22 83 31 96 36Z" fill="' + m.m + '" stroke="' + V + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M46 12c6 4 22 4 28 0" fill="none" stroke="' + V + '" stroke-width="2.5" stroke-linecap="round" opacity=".5"/>' +
        '<path d="M41 26h38" stroke="' + V + '" stroke-width="13" stroke-linecap="round"/>' +
        '<path d="M41 26h38" stroke="#f6c24a" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M56 30l-9 18M64 30l9 18" stroke="' + V + '" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M56 30l-9 18M64 30l9 18" stroke="#f6c24a" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M60 27C48 12 30 17 35 28c4 8 16 5 25-1z" fill="#f6c24a" stroke="' + V + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M60 27C72 12 90 17 85 28c-4 8-16 5-25-1z" fill="#f6c24a" stroke="' + V + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<circle cx="60" cy="27" r="6" fill="#ffd978" stroke="' + V + '" stroke-width="3"/>' +
      '</g>' +
      '</svg>';
  }
  // Chu yeu tinh giup viec (tu ve): mu xanh chuong vang, tai nhon, co ao do rang cua
  var SVG_YT =
    '<svg class="tn-gq-yt-h" viewBox="0 0 100 96" aria-hidden="true">' +
      '<path d="M28 98C28 77 38 69 50 69s22 8 22 29z" fill="#2f8f6a" stroke="' + V + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M33 74l5.5 8 5.5-7 6 7 6-7 5.5 7 5.5-8c-8-7-26-7-34 0z" fill="#c8372d" stroke="' + V + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="90" r="3" fill="#f6c24a" stroke="' + V + '" stroke-width="2"/>' +
      '<path d="M32 50L15 41l12 19z" fill="#f6cfa8" stroke="' + V + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M68 50l17-9-12 19z" fill="#f6cfa8" stroke="' + V + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<circle cx="50" cy="52" r="19" fill="#f6cfa8" stroke="' + V + '" stroke-width="4"/>' +
      '<path d="M30 44C32 22 46 8 66 8c10 0 16 6 20 14-8-4-14-2-16 6 2 6 2 10 1 16z" fill="#2f8f6a" stroke="' + V + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M29 44h43" stroke="' + V + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="M29 44h43" stroke="#c8372d" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="87" cy="24" r="5.5" fill="#f6c24a" stroke="' + V + '" stroke-width="3"/>' +
      '<g class="tn-gq-mat"><circle cx="43" cy="56" r="2.7" fill="' + V + '"/><circle cx="57" cy="56" r="2.7" fill="' + V + '"/></g>' +
      '<circle cx="37.5" cy="62" r="3.6" fill="#f08a7a" opacity=".65"/><circle cx="62.5" cy="62" r="3.6" fill="#f08a7a" opacity=".65"/>' +
      '<path class="tn-gq-mieng-cuoi" d="M44 63q6 5 12 0" fill="none" stroke="' + V + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="tn-gq-mieng-vui" d="M43 61.5q7 10 14 0z" fill="#8f2b2b" stroke="' + V + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<ellipse class="tn-gq-mieng-o" cx="50" cy="65" rx="3.4" ry="4.4" fill="#8f2b2b" stroke="' + V + '" stroke-width="2.5"/>' +
      '<g class="tn-gq-tay tn-gq-tay-t"><path d="M33 81L14 75" stroke="' + V + '" stroke-width="13" stroke-linecap="round"/>' +
        '<path d="M33 81L14 75" stroke="#2f8f6a" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="12" cy="74" r="5.5" fill="#f6cfa8" stroke="' + V + '" stroke-width="3"/></g>' +
      '<g class="tn-gq-tay tn-gq-tay-p"><path d="M67 81l19-6" stroke="' + V + '" stroke-width="13" stroke-linecap="round"/>' +
        '<path d="M67 81l19-6" stroke="#2f8f6a" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="88" cy="74" r="5.5" fill="#f6cfa8" stroke="' + V + '" stroke-width="3"/></g>' +
    '</svg>';
  // May day hop qua ra bang chuyen
  var SVG_MAY =
    '<svg class="tn-gq-may-h" viewBox="0 0 62 152" aria-hidden="true">' +
      '<rect x="-10" y="4" width="64" height="160" rx="9" fill="#c8372d" stroke="' + V + '" stroke-width="4"/>' +
      '<path d="M-10 22V13a9 9 0 0 1 9-9h46a9 9 0 0 1 9 9v9z" fill="#f6c24a" stroke="' + V + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="33" cy="46" r="13" fill="#fffdf6" stroke="' + V + '" stroke-width="3.5"/>' +
      '<path class="tn-gq-kim" d="M33 46l7-8" stroke="#c8372d" stroke-width="3" stroke-linecap="round"/><circle cx="33" cy="46" r="2.6" fill="' + V + '"/>' +
      '<circle cx="21" cy="74" r="4.6" fill="#3aa57c" stroke="' + V + '" stroke-width="2.6"/>' +
      '<circle cx="33" cy="74" r="4.6" fill="#f6c24a" stroke="' + V + '" stroke-width="2.6"/>' +
      '<circle cx="45" cy="74" r="4.6" fill="#fffdf6" stroke="' + V + '" stroke-width="2.6"/>' +
      '<path d="M20 92h27M20 103h27M20 114h27" stroke="#8f2219" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M33 124l3.4 6.6 7.2 1-5.3 5 1.3 7.2-6.6-3.5-6.6 3.5 1.3-7.2-5.3-5 7.2-1z" fill="#f6c24a" stroke="' + V + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<rect x="53" y="26" width="9" height="130" rx="3" fill="#3a2530" stroke="' + V + '" stroke-width="3"/>' +
    '</svg>';
  var SVG_CUASO =
    '<svg viewBox="0 0 64 58" aria-hidden="true">' +
      '<path d="M7 52V28a25 22 0 0 1 50 0v24z" fill="#27306f" stroke="' + V + '" stroke-width="9" stroke-linejoin="round"/>' +
      '<path d="M7 52V28a25 22 0 0 1 50 0v24z" fill="#27306f" stroke="#a0683f" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<g fill="#fff"><circle cx="17" cy="24" r="1.8"/><circle cx="25" cy="38" r="1.5"/><circle cx="42" cy="18" r="1.6"/><circle cx="47" cy="34" r="1.9"/><circle cx="38" cy="44" r="1.4"/><circle cx="14" cy="43" r="1.4"/></g>' +
      '<path d="M32 8v44M9 31h46" stroke="#a0683f" stroke-width="3.5"/>' +
      '<rect x="2" y="50" width="60" height="7" rx="3.5" fill="#fff" stroke="' + V + '" stroke-width="3"/>' +
    '</svg>';

  // Bo tu trung chu / trung nghia: moi hop chi thuoc dung 1 tui
  function locTu(ds) {
    var coZh = {}, coVn = {}, ra = [];
    (ds || []).forEach(function (v) {
      var zh = String(v.zh).trim(), vn = String(v.vn).trim().toLowerCase();
      if (!zh || !vn || coZh[zh] || coVn[vn]) return;
      coZh[zh] = coVn[vn] = 1;
      ra.push(v);
    });
    return ra;
  }
  function lopChu(chu, laZh) {
    var n = String(chu).length;
    if (laZh) return ' la-zh' + (n >= 5 ? ' rat-dai' : n >= 4 ? ' dai' : '');
    return n > 26 ? ' dai' : '';
  }
  function heSo(chuoi) { return Math.min(4, 1 + Math.floor(chuoi / 3)); }

  T.dangKy({
    key: KEY,
    dau: true,
    ten: 'Xưởng gói quà',
    emoji: '🎁',
    chu: '礼',
    nen: 'linear-gradient(165deg,#8a5a2b 0%,#c8372d 62%,#f6c24a 135%)',
    moTa: '🎄 Mùa Noel! Băng chuyền chở hộp quà gắn thẻ chữ Hán — kéo (hoặc chạm) từng hộp vào đúng túi có nghĩa của chữ đó trước khi hộp rơi khỏi băng chuyền.',
    canToiThieu: 6,
    mo: function (hop, o) {
      var vocab = locTu(o.vocab);
      if (vocab.length < SO_TUI) {
        hop.innerHTML = '<p class="tn-thieu">Các bài đã chọn chưa đủ từ khác nhau cho trò “Xưởng gói quà”. Chọn thêm bài rồi chơi lại nhé.</p>';
        return { dung: function () { } };
      }
      var sk = T.khung(hop, this, { tim: TIM });
      var IT = T.itChuyenDong;
      var st = null, raf = 0, truoc = 0, choi = false, tamDung = false;
      var henDs = [];           // hen theo dong ho tro choi (dung khi tab an)
      var gioDs = [];           // setTimeout that (don dep khi thoat)
      var canh, vung, may, bangMat, yt, loi, oDot, oNhan, tuiDs = [], ytGio = 0;
      var kt = { W: 320, x0: 100, D: 200, S: 120, xMay: 20 };
      var hang = [];

      function moi() {
        return {
          diem: 0, dung: 0, tong: 0, chuoi: 0, chuoiMax: 0, tim: TIM, saiDs: [], onLai: [], xong: false,
          gio: 0, dot: 0, lat: false, tuDot: [], cho: [], soHop: HOP_MOI_DOT, ketDot: [], xuLy: 0,
          hopDs: [], chon: null, sinhLuc: 0, soSinh: 0, chuyenDot: true, bangX: 0, daDung: {}
        };
      }
      function hen(ms, fn) { henDs.push({ t: st.gio + ms, fn: fn, van: st }); }
      function sauThat(ms, fn) { var id = setTimeout(fn, ms); gioDs.push(id); return id; }
      // Gan lop tam thoi (hieu ung 1 lan) roi go
      function nhay(el, cls, ms) {
        if (!el) return;
        el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
        clearTimeout(el['_gq' + cls]);
        el['_gq' + cls] = sauThat(ms, function () { el.classList.remove(cls); });
      }
      // Hieu ung WAAPI co du phong setTimeout (may cu / tab an thi onfinish co the khong chay)
      function bay(el, khung, ms, xong) {
        var da = false;
        function het() { if (da) return; da = true; if (xong) xong(); }
        if (IT || !el.animate) { het(); return null; }
        var a = null;
        try {
          a = el.animate(khung, { duration: ms, easing: 'cubic-bezier(.45,.05,.55,1)', fill: 'forwards' });
          a.onfinish = het;
        } catch (e) { het(); return null; }
        sauThat(ms + 350, het);
        return a;
      }

      /* ---------- yeu tinh giup viec: vui / oi ---------- */
      function yeuTinh(kieu, chu) {
        if (!yt) return;
        var y = yt, l = loi;
        y.className = 'tn-gq-yt'; void y.offsetWidth;
        if (kieu) y.classList.add(kieu);
        l.textContent = chu || '';
        l.className = 'tn-gq-loi' + (chu ? ' hien' : '') + (kieu ? ' ' + kieu : '');
        clearTimeout(ytGio);
        ytGio = sauThat(1400, function () { y.className = 'tn-gq-yt'; l.className = 'tn-gq-loi'; });
      }

      /* ---------- dung san ---------- */
      function dungSan() {
        sk.san.innerHTML = '';
        sk.duoi.innerHTML = '';
        sk.san.classList.add('tn-gq-choi');
        canh = T.tao('div', 'tn-gq-canh');
        canh.appendChild(T.tao('div', 'tn-gq-den'));
        var tren = T.tao('div', 'tn-gq-tren');
        tren.appendChild(T.tao('div', 'tn-gq-cuaso', SVG_CUASO));
        yt = T.tao('div', 'tn-gq-yt', SVG_YT);
        loi = T.tao('div', 'tn-gq-loi');
        loi.setAttribute('aria-live', 'polite');
        tren.appendChild(yt);
        tren.appendChild(loi);
        var bd = T.tao('div', 'tn-gq-bd');
        oNhan = T.tao('div', 'tn-gq-nhan');
        oDot = T.tao('div', 'tn-gq-dot');
        bd.appendChild(oNhan); bd.appendChild(oDot);
        tren.appendChild(bd);
        canh.appendChild(tren);

        vung = T.tao('div', 'tn-gq-vung');
        var bang = T.tao('div', 'tn-gq-bang');
        bangMat = T.tao('div', 'tn-gq-bang-mat');
        bang.appendChild(bangMat);
        bang.appendChild(T.tao('div', 'tn-gq-bang-than'));
        vung.appendChild(bang);
        vung.appendChild(T.tao('div', 'tn-gq-bang-cuoi'));
        may = T.tao('div', 'tn-gq-may', SVG_MAY);
        vung.appendChild(may);
        canh.appendChild(vung);

        var san = T.tao('div', 'tn-gq-san');
        tuiDs = [];
        for (var k = 0; k < SO_TUI; k++) {
          var t = T.tao('button', 'tn-gq-tui');
          t.type = 'button';
          t.innerHTML = svgTui(MAU_TUI[k]) + '<span class="tn-gq-bien"></span><span class="tn-gq-phim" aria-hidden="true">' + (k + 1) + '</span>';
          t.hinh = t.querySelector('svg');
          t.bien = t.querySelector('.tn-gq-bien');
          (function (chiSo) { t.addEventListener('click', function () { bamTui(chiSo); }); })(k);
          san.appendChild(t);
          tuiDs.push(t);
        }
        canh.appendChild(san);
        sk.san.appendChild(canh);
        doKichThuoc();
      }

      // Kich thuoc bang chuyen: x0 = cho hop ra khoi may, D = quang duong toi mep roi, S = khoang cach 2 hop
      function doKichThuoc() {
        if (!vung || !may) return;
        var W = vung.clientWidth || 320;
        var nho = W < 480;
        var theMax = nho ? 112 : 150;
        canh.classList.toggle('nho', nho);
        canh.style.setProperty('--gq-the', theMax + 'px');
        var mayW = may.offsetWidth || (nho ? 46 : 62);
        kt.W = W;
        kt.xMay = mayW * 0.4;
        kt.x0 = mayW + theMax / 2 + 2;
        kt.D = Math.max(60, W - 34 - kt.x0);
        kt.S = Math.max(theMax + 10, kt.D / 2.6);
      }
      function tocDo() { return kt.S / GIAN[Math.min(st.dot, GIAN.length - 1)]; } // px/giay

      /* ---------- chon 3 tu cho mot dot ---------- */
      function layBa() {
        var truocDo = st.tuDot || [];
        var goc = st.onLai.length ? st.onLai.shift() : null; // tu em vua lam sai quay lai o dot sau
        var i;
        if (!goc) {
          for (var lan = 0; lan < 2 && !goc; lan++) {
            if (!hang.length) hang = T.xepTu(vocab).reverse();
            for (i = hang.length - 1; i >= 0; i--) {
              if (!st.daDung[hang[i].zh]) { goc = hang.splice(i, 1)[0]; break; }
            }
            if (!goc) { hang = []; st.daDung = {}; }
          }
          if (!goc) goc = vocab[0];
        }
        var ba = [goc];
        // 2 tu con lai "gan giong" tu goc (T.nhieu): uu tien tu chua gap trong van, roi tu khong o dot truoc, roi bat ky
        var chuaGap = vocab.filter(function (v) { return !st.daDung[v.zh]; });
        var khongTruoc = vocab.filter(function (v) { return truocDo.indexOf(v) === -1; });
        var ung = T.nhieu(chuaGap, goc, 4).concat(T.nhieu(khongTruoc, goc, 4), T.nhieu(vocab, goc, vocab.length));
        for (i = 0; i < ung.length && ba.length < SO_TUI; i++) {
          if (ba.indexOf(ung[i]) === -1) ba.push(ung[i]);
        }
        ba.forEach(function (v) {
          st.daDung[v.zh] = 1;
          var k = st.onLai.indexOf(v);
          if (k !== -1) st.onLai.splice(k, 1);
        });
        return T.tron(ba);
      }
      // Thu tu hop: moi tu xuat hien deu nhau, khong de 1 tu di lien 2 hop
      function xepHop(n) {
        var idx = [], ra = [], i;
        for (i = 0; i < n; i++) idx.push(i);
        while (ra.length < HOP_MOI_DOT) {
          var luot = T.tron(idx);
          if (ra.length && luot.length > 1 && luot[0] === ra[ra.length - 1]) { var t = luot[0]; luot[0] = luot[1]; luot[1] = t; }
          ra = ra.concat(luot);
        }
        return ra.slice(0, HOP_MOI_DOT);
      }

      function veDot() {
        var s = '<b>Đợt ' + (st.dot + 1) + '/' + SO_DOT + '</b><span class="tn-gq-cham">';
        for (var i = 0; i < st.soHop; i++) s += '<i class="' + (st.ketDot[i] || '') + '"></i>';
        oDot.innerHTML = s + '</span>';
        oDot.setAttribute('aria-label', 'Đợt ' + (st.dot + 1) + ' trên ' + SO_DOT + ', đã xong ' + st.xuLy + ' trên ' + st.soHop + ' hộp');
      }
      function veNhan() {
        var n = heSo(st.chuoi + 1);
        oNhan.textContent = n > 1 ? 'Liên tiếp ×' + n : '';
        oNhan.classList.toggle('hien', n > 1);
      }

      function dotMoi() {
        if (st.xong) return;
        var ba = layBa();
        st.tuDot = ba;
        st.lat = st.dot % 2 === 1;   // dot chan (2, 4): the ghi nghia, tui ghi chu Han
        st.xuLy = 0; st.ketDot = [];
        st.cho = xepHop(ba.length);
        st.soHop = st.cho.length;
        tuiDs.forEach(function (t, i) {
          var v = ba[i];
          t.classList.remove('buoc', 'di', 'sai', 'mo', 'nhan', 'co1', 'co2', 'dich');
          t.dem = 0;
          t.hidden = !v;
          if (!v) return;
          var chu = st.lat ? v.zh : v.vn;
          t.bien.textContent = chu;
          t.bien.className = 'tn-gq-bien' + lopChu(chu, st.lat);
          if (st.lat) t.bien.setAttribute('lang', 'zh'); else t.bien.removeAttribute('lang');
          t.setAttribute('aria-label', 'Túi ' + (i + 1) + ': ' + chu);
          nhay(t, 'vao', 520);
        });
        st.sinhLuc = st.gio + (st.dot === 0 ? 900 : 1400); // cho em doc 3 tui truoc khi hop dau tien ra
        st.chuyenDot = false;
        veDot(); veNhan();
        sk.deBai(st.lat
          ? '<span class="tn-gq-de">🎁 Thẻ ghi <b>nghĩa</b> → bỏ vào túi có <b>chữ Hán đúng</b></span>'
          : '<span class="tn-gq-de">🎁 Thẻ ghi <b>chữ Hán</b> → bỏ vào túi có <b>nghĩa đúng</b></span>');
        if (st.dot > 0) yeuTinh('vui', st.lat ? 'Đổi lại nhé!' : 'Đợt mới nào!');
      }

      /* ---------- hop qua tren bang chuyen ---------- */
      function xHien(b) {
        var t = Math.min(1, b.tuoi / 0.5), em = 1 - (1 - t) * (1 - t) * (1 - t);
        return kt.x0 + b.p * kt.D - (1 - em) * (kt.x0 - kt.xMay); // 0,5 giay dau: may day hop ra
      }
      function datViTri(b) {
        var x, y = 0;
        if (b.tt === 'keo') { x = b.kx + b.dx; y = b.dy; } else x = xHien(b);
        b.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translateX(-50%)';
      }
      function sinh() {
        var i = st.cho.shift();
        var tu = st.tuDot[i];
        var chu = st.lat ? tu.vn : tu.zh;
        var b = { tu: tu, tui: i, p: 0, tuoi: 0, tt: 'bang', sai: 0, dx: 0, dy: 0, kx: 0, so: st.soHop - st.cho.length - 1 };
        var el = T.tao('button', 'tn-gq-hop');
        el.type = 'button';
        el.innerHTML = '<span class="tn-gq-hop-t"><span class="tn-gq-the' + lopChu(chu, !st.lat) + '"' + (st.lat ? '' : ' lang="zh"') + '>' +
          T.esc(chu) + '</span>' + svgHop(MAU_HOP[st.soSinh % MAU_HOP.length]) + '</span>';
        el.setAttribute('aria-label', 'Hộp quà: ' + chu);
        b.el = el; b.trong = el.firstChild; b.hinh = el.querySelector('svg');
        ganKeo(b);
        el.addEventListener('click', function () { if (choi && !st.xong && b.tt === 'bang') chonHop(b); });
        datViTri(b);
        vung.appendChild(el);
        st.hopDs.push(b);
        st.soSinh++;
        st.sinhLuc = st.gio + GIAN[Math.min(st.dot, GIAN.length - 1)] * 1000;
        nhay(may, 'day', 420);
      }
      function goHop(b) { if (b.el && b.el.parentNode) b.el.parentNode.removeChild(b.el); }

      function chonHop(b) {
        if (st.chon === b) return;
        if (st.chon && st.chon.el) st.chon.el.classList.remove('chon');
        st.chon = b || null;
        if (b) b.el.classList.add('chon');
      }
      // Khong co hop nao dang duoc chon -> tu chon hop di dau (sap roi nhat) de em chi can cham tui
      function tuChon() {
        if (st.chon && st.chon.tt !== 'xong') return;
        var dau = null;
        st.hopDs.forEach(function (b) { if (b.tt === 'bang' && (!dau || b.p > dau.p)) dau = b; });
        chonHop(dau);
      }

      /* ---------- keo tha (chuot / ngon tay) ---------- */
      function tuiTai(cx, cy) {
        for (var i = 0; i < tuiDs.length; i++) {
          if (tuiDs[i].hidden) continue;
          var r = tuiDs[i].getBoundingClientRect();
          if (cx >= r.left - 6 && cx <= r.right + 6 && cy >= r.top - 18 && cy <= r.bottom + 30) return i;
        }
        return -1;
      }
      function toDich(i) { tuiDs.forEach(function (t, k) { t.classList.toggle('dich', k === i); }); }
      function ganKeo(b) {
        var el = b.el, pid = null, x0 = 0, y0 = 0, keo = false;
        function thoi() {
          keo = false; pid = null;
          el.classList.remove('keo');
          canh.classList.remove('dang-keo');
          toDich(-1);
        }
        b.boKeo = function () { if (pid !== null) { try { el.releasePointerCapture(pid); } catch (e) { /* bo qua */ } } thoi(); };
        el.addEventListener('pointerdown', function (e) {
          if (!choi || st.xong || st.chuyenDot || b.tt !== 'bang' || (e.button != null && e.button > 0)) return;
          pid = e.pointerId; x0 = e.clientX; y0 = e.clientY; keo = false;
          try { el.setPointerCapture(pid); } catch (err) { /* bo qua */ }
          chonHop(b);
        });
        el.addEventListener('pointermove', function (e) {
          if (e.pointerId !== pid) return;
          var dx = e.clientX - x0, dy = e.clientY - y0;
          if (!keo) {
            if (dx * dx + dy * dy < 64) return;
            if (b.tt !== 'bang') { pid = null; return; }
            keo = true; b.kx = xHien(b); b.tt = 'keo';
            el.classList.add('keo');
            canh.classList.add('dang-keo');
          }
          if (b.tt !== 'keo') return;
          b.dx = dx; b.dy = dy;
          datViTri(b);
          toDich(tuiTai(e.clientX, e.clientY));
          if (e.cancelable) e.preventDefault();
        });
        function tha(e, huy) {
          if (e.pointerId !== pid) return;
          try { el.releasePointerCapture(pid); } catch (err) { /* bo qua */ }
          var dangKeo = keo;
          thoi();
          if (!dangKeo || b.tt !== 'keo') return;
          var i = huy ? -1 : tuiTai(e.clientX, e.clientY);
          if (i >= 0 && thu(b, i)) return;
          // tha ra ngoai tui: hop ve lai cho cu tren bang chuyen
          var r0 = b.hinh.getBoundingClientRect();
          b.tt = 'bang'; datViTri(b);
          var r1 = b.hinh.getBoundingClientRect();
          var a = bay(b.trong, [
            { transform: 'translate(' + (r0.left - r1.left) + 'px,' + (r0.top - r1.top) + 'px)' },
            { transform: 'translate(0,0)' }
          ], 200, function () { if (a) a.cancel(); });
        }
        el.addEventListener('pointerup', function (e) { tha(e, false); });
        el.addEventListener('pointercancel', function (e) { tha(e, true); });
      }

      /* ---------- bo hop vao tui ---------- */
      function ghiSai(tu) {
        if (st.saiDs.indexOf(tu) === -1) st.saiDs.push(tu);
        if (st.onLai.indexOf(tu) === -1 && st.tuDot.indexOf(tu) !== -1) st.onLai.push(tu);
      }
      function tamTui(tui, b) { // tam mieng tui so voi tam hop qua (toa do man hinh)
        var r = b.hinh.getBoundingClientRect(), rt = tui.hinh.getBoundingClientRect();
        return { x: rt.left + rt.width / 2 - (r.left + r.width / 2), y: rt.top + rt.height * 0.22 - (r.top + r.height / 2) };
      }
      function bamTui(i) {
        if (!choi || !st || st.xong || st.chuyenDot) return;
        tuChon();
        if (!st.chon || st.chon.tt !== 'bang') {
          if (!st.hopDs.some(function (b) { return b.tt !== 'xong'; })) yeuTinh('', 'Chờ hộp quà ra đã!');
          return;
        }
        thu(st.chon, i);
      }
      // Tra ve true neu da xu ly (dung hoac sai), false neu bo qua
      function thu(b, i) {
        if (!choi || st.xong || st.chuyenDot) return false;
        if (b.tt !== 'bang' && b.tt !== 'keo') return false;
        var tui = tuiDs[i];
        if (!tui || tui.hidden || !st.tuDot[i]) return false;
        var r0 = b.hinh.getBoundingClientRect(); // cho hop dang o (co the dang bi keo)
        if (i === b.tui) {
          /* ---- dung tui ---- */
          b.tt = 'xong';
          st.tong++; st.xuLy++;
          if (!b.sai) st.dung++;
          st.chuoi++; st.chuoiMax = Math.max(st.chuoiMax, st.chuoi);
          var nhan = heSo(st.chuoi), cong = 10 * nhan;
          st.diem += cong;
          st.ketDot[b.so] = b.sai ? 'lai' : 'dung';
          sk.diem(st.diem);
          T.keuDung(!!b.sai, b.sai ? null : b.tu);                       // thu lai moi dung thi khong tinh sao
          T.keu(1568, 0.09, 'triangle', 0.17); T.keu(2093, 0.14, 'triangle', 0.26); // leng keng
          T.doc(b.tu.zh);
          sk.bay('+' + cong + (nhan > 1 ? ' ×' + nhan : ''), 'dung');
          yeuTinh('vui', LOI_VUI[Math.floor(Math.random() * LOI_VUI.length)]);
          veDot(); veNhan();
          var d = tamTui(tui, b);
          b.el.classList.add('bay');
          bay(b.trong, [
            { transform: 'translate(0,0) scale(1) rotate(0deg)' },
            { transform: 'translate(' + (d.x * 0.55) + 'px,' + (Math.min(0, d.y * 0.2) - 34) + 'px) scale(.95) rotate(-12deg)', offset: 0.45 },
            { transform: 'translate(' + d.x + 'px,' + d.y + 'px) scale(.42) rotate(8deg)' }
          ], 430, function () {
            goHop(b);
            tui.dem = (tui.dem || 0) + 1;
            tui.classList.add(tui.dem > 1 ? 'co2' : 'co1');
            nhay(tui, 'nhan', 520);
          });
          tuChon();
          kiemDot();
          return true;
        }
        /* ---- nham tui ---- */
        b.sai++;
        st.chuoi = 0;
        ghiSai(b.tu);
        T.keuSai(); T.rung(120);
        nhay(tui, 'sai', 620);
        veNhan();
        var hetLuot = b.sai >= SAI_TOI_DA;
        b.tt = 'nay';                                // dang bat lai: chua bam duoc
        b.dx = 0; b.dy = 0;
        datViTri(b);                                 // ve lai cho tren bang chuyen roi dien hieu ung tu cho dang keo
        var r1 = b.hinh.getBoundingClientRect();
        var tu = { x: r0.left - r1.left, y: r0.top - r1.top };
        var m = tamTui(tui, b);
        if (hetLuot) {
          matHop(b, true);
          b.el.classList.add('bay');
          bay(b.trong, [
            { transform: 'translate(' + tu.x + 'px,' + tu.y + 'px) rotate(0deg)', opacity: 1 },
            { transform: 'translate(' + m.x + 'px,' + (m.y - 8) + 'px) rotate(-8deg) scale(.8)', opacity: 1, offset: 0.5 },
            { transform: 'translate(' + (m.x + 26) + 'px,' + (m.y - 54) + 'px) rotate(50deg) scale(.6)', opacity: 0 }
          ], 620, function () { goHop(b); });
          return true;
        }
        yeuTinh('oi', 'Nhầm túi rồi, thử lại!');
        b.el.classList.add('nay');
        nhay(b.el, 'nham', 700);
        var a = bay(b.trong, [
          { transform: 'translate(' + tu.x + 'px,' + tu.y + 'px) rotate(0deg) scale(1)' },
          { transform: 'translate(' + m.x + 'px,' + (m.y - 8) + 'px) rotate(-6deg) scale(.82)', offset: 0.4 },
          { transform: 'translate(' + (m.x * 0.5) + 'px,' + (m.y * 0.5 - 44) + 'px) rotate(10deg) scale(.95)', offset: 0.72 },
          { transform: 'translate(0,0) rotate(0deg) scale(1)' }
        ], 640, function () {
          if (a) a.cancel();
          b.el.classList.remove('nay');
          if (b.tt === 'nay') b.tt = 'bang';         // em duoc thu lai 1 lan
        });
        return true;
      }
      // Mat hop (roi khoi bang chuyen hoac nham tui lan 2): mat 1 tim, tui dung nhay sang
      function matHop(b, daKeu) {
        b.tt = 'xong';
        if (b.boKeo) b.boKeo();
        st.tong++; st.xuLy++;
        st.chuoi = 0;
        st.tim--;
        st.ketDot[b.so] = 'mat';
        sk.tim(st.tim, TIM);
        if (!daKeu) T.keuSai();
        T.rung(160);
        ghiSai(b.tu);
        nhay(tuiDs[b.tui], 'mo', 1600);
        sk.bay(b.tu.zh + ' = ' + b.tu.vn, 'sai');
        yeuTinh('oi', daKeu ? 'Tiếc quá, mất hộp rồi!' : 'Ối, rơi mất rồi!');
        veDot(); veNhan();
        if (st.tim <= 0) { ketThuc(false); return; }
        tuChon();
        kiemDot();
      }
      function roiHop(b) {
        matHop(b, false);
        datViTri(b);
        b.el.classList.add('roi');
        nhay(vung.querySelector('.tn-gq-bang-cuoi'), 'no', 500);
        bay(b.trong, [
          { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
          { transform: 'translate(20px,18px) rotate(40deg)', opacity: 1, offset: 0.45 },
          { transform: 'translate(30px,58px) rotate(75deg) scale(.8)', opacity: 0 }
        ], 520, function () { goHop(b); });
      }

      /* ---------- het dot: buoc no 3 tui, 3 tu moi toi ---------- */
      function kiemDot() {
        if (st.xong || st.chuyenDot || st.xuLy < st.soHop) return;
        st.chuyenDot = true;
        chonHop(null);
        hen(650, hetDot);
      }
      function hetDot() {
        if (st.xong) return;
        var cuoi = st.dot + 1 >= SO_DOT;
        tuiDs.forEach(function (t, i) {
          hen(i * 150, function () {
            if (t.hidden) return;
            t.classList.add('buoc');
            T.keu(880 + i * 220, 0.12, 'triangle');
          });
        });
        yeuTinh('vui', cuoi ? 'Gói xong hết rồi!' : 'Buộc nơ thôi!');
        sk.bay('🎀 Xong đợt ' + (st.dot + 1) + '!', 'vang');
        if (cuoi) { hen(1300, function () { ketThuc(true); }); return; }
        hen(1350, function () { tuiDs.forEach(function (t) { t.classList.add('di'); }); });
        hen(1800, function () { st.dot++; dotMoi(); });
      }

      /* ---------- vong lap: bang chuyen chay ---------- */
      function vong(t) {
        if (!choi) return;
        raf = requestAnimationFrame(vong);
        if (tamDung) { truoc = 0; return; }
        var dt = truoc ? Math.min(0.05, (t - truoc) / 1000) : 0;
        truoc = t;
        if (st.xong) return;
        st.gio += dt * 1000;
        // viec hen theo dong ho tro choi
        if (henDs.length) {
          var toi = henDs.filter(function (h) { return h.t <= st.gio; });
          if (toi.length) {
            henDs = henDs.filter(function (h) { return h.t > st.gio; });
            toi.forEach(function (h) { if (h.van === st && !st.xong) h.fn(); });
            if (!choi || st.xong) return;
          }
        }
        var v = tocDo();
        if (!IT) {
          st.bangX = (st.bangX + v * dt) % 24;
          bangMat.style.backgroundPositionX = st.bangX.toFixed(1) + 'px';
        }
        // hop moi
        if (!st.chuyenDot && st.cho.length) {
          var conHop = st.hopDs.some(function (b) { return b.tt !== 'xong'; });
          if (st.gio >= st.sinhLuc) sinh();
          else if (!conHop && st.sinhLuc - st.gio > 500 && st.soSinh > 0 && st.xuLy > 0) st.sinhLuc = st.gio + 500; // bang trong: ra hop tiep cho nhanh
        }
        // hop di chuyen
        var dp = dt * v / kt.D;
        var ds = st.hopDs.slice();
        for (var i = 0; i < ds.length; i++) {
          var b = ds[i];
          if (b.tt === 'xong') continue;
          b.tuoi += dt; b.p += dp;
          if (b.p >= 1) { roiHop(b); if (st.xong) return; continue; }
          if (b.tt !== 'keo') datViTri(b);
        }
        st.hopDs = st.hopDs.filter(function (b) { return b.tt !== 'xong'; });
        tuChon();
      }

      function batDau() {
        gioDs.forEach(clearTimeout); gioDs = [];
        henDs = [];
        st = moi();
        sk.diem(0); sk.tim(TIM, TIM);
        dungSan();
        choi = true; truoc = 0;
        dotMoi();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(vong);
        try { canh.scrollIntoView({ block: 'nearest', behavior: IT ? 'auto' : 'smooth' }); } catch (e) { /* bo qua */ }
      }
      function ketThuc(thang) {
        if (st.xong) return;
        st.xong = true;
        var van = st;
        st.hopDs.forEach(function (b) { if (b.boKeo) b.boKeo(); });
        chonHop(null);
        if (canh) canh.classList.add('het');
        sauThat(thang ? 500 : 1300, function () {
          if (st !== van) return;
          choi = false;
          cancelAnimationFrame(raf);
          sk.san.classList.remove('tn-gq-choi');
          sk.deBai('');
          canh = vung = may = yt = null;
          T.ketQua(sk, KEY, { diem: van.diem, dung: van.dung, tong: van.tong, chuoi: van.chuoiMax, thang: thang, saiDs: van.saiDs,
            loi: thang ? 'Gói xong hết quà rồi! 圣诞快乐！ Giáng sinh vui vẻ!' : null }, function () { batDau(); });
        });
      }
      function gioiThieu() {
        T.manMoi(sk, {
          ic: '<span class="tn-gq-moi-yt">' + SVG_YT + '</span>', ten: 'Xưởng gói quà 礼物工厂',
          luat: 'Băng chuyền trong xưởng của Ông già Noel chở những hộp quà gắn thẻ <b>chữ Hán</b>. <b>Kéo hộp</b> — hoặc chạm hộp rồi chạm túi — vào <b>túi có nghĩa đúng</b> trước khi hộp rơi khỏi băng chuyền! ' +
            'Mỗi đợt có 3 túi và ' + HOP_MOI_DOT + ' hộp; đợt 2 và 4 đổi lại: thẻ ghi nghĩa, túi ghi chữ Hán. Bỏ đúng liên tiếp được nhân điểm tới <b>×4</b>. ' +
            'Bỏ nhầm túi thì hộp bật lại cho em thử thêm 1 lần; để hộp rơi là mất 1 tim — có ' + TIM + ' tim. Gói xong <b>' + SO_DOT + ' đợt (' + (SO_DOT * HOP_MOI_DOT) + ' hộp)</b> là thắng. 圣诞快乐！',
          nut: 'Vào xưởng ▶'
        }, batDau);
      }

      function anTab() { tamDung = document.hidden; truoc = 0; }
      function phim(e) {
        if (!choi || !st || st.xong || e.ctrlKey || e.metaKey || e.altKey) return;
        var tg = e.target && e.target.tagName;
        if (tg === 'INPUT' || tg === 'TEXTAREA' || tg === 'SELECT') return;
        var i = ['1', '2', '3'].indexOf(e.key);
        if (i !== -1) { e.preventDefault(); bamTui(i); }
      }
      document.addEventListener('visibilitychange', anTab);
      document.addEventListener('keydown', phim);
      window.addEventListener('resize', doKichThuoc);
      anTab();
      gioiThieu();
      return {
        dung: function () {
          choi = false;
          cancelAnimationFrame(raf);
          gioDs.forEach(clearTimeout); gioDs = [];
          henDs = [];
          document.removeEventListener('visibilitychange', anTab);
          document.removeEventListener('keydown', phim);
          window.removeEventListener('resize', doKichThuoc);
        }
      };
    }
  });
})();
