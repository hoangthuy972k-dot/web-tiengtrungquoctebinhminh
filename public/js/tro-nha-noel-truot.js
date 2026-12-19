/* ══════════════════════════════════════════════════════════════════
   ⛷️ TRƯỢT TUYẾT QUA CỔNG CHỮ 滑雪 — tro choi mua Noel (trang /game, Sân chơi chữ Hán)
   ------------------------------------------------------------------
   Ban nho deo khan, doi mu len truot xuong doc tuyet (nhin tu tren xuong, canh cuon nguoc len).
   Thanh de hien chu Han (hoac nghia tieng Viet); phia duoi doc co 3 cong canh nhau, moi cong
   mot dap an. Em lai sang trai / phai (cham nua trai - nua phai suon doc, nut ◀ ▶, phim ← → / A D,
   vuot ngang) de chui qua DUNG cong.
     - Dung: co vay, +10 (chuoi dung nhan toi ×4), doc chu Han, cu 3 cong thi nhanh hon mot chut
     - Sai cong / dam cay thong, nguoi tuyet: nga lan trong tuyet, mat 1 tim; cong dung nhap nhay,
       hien "chu Han = nghia"
     - Bong tuyet giua cac cong: +2 diem (cho vui, khong tinh vao cau hoi)
     - Cong bang: vat can KHONG BAO GIO nam o lan cua cong dung sap toi; nhan cong luon hien it nhat
       ~3,4 giay truoc khi toi cong (may giam chuyen dong: cham hon 30%)
   3 tim; qua du DICH cong dung la thang -> man ket qua chung (TroNha.ketQua, co "on lai tu sai").
   Chi hien trong mua Noel (1/12 – 10/1, gio VN) hoac khi them ?noel=1 vao dia chi.
   Tu vung lay tu cac bai em chon o Sân chơi, khong hien pinyin.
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

  var KEY = 'noel-truot';
  var TIM = 3;
  var DICH = 15;            // qua 15 cong dung la thang
  var SO_LAN = 3;
  var TG_DAU = 4.6;         // giay tu luc cong hien o mep duoi toi luc cham nguoi truot (luc dau)
  var TG_MIN = 3.4;         // nhanh nhat (nhan phai doc duoc >= 2,5 giay)
  var TG_BOT = 0.3;         // moi MOI cong dung thi nhanh hon ngan nay giay
  var MOI = 3;
  var DIEM_BONG = 2;

  /* ---------- hinh ve tay (SVG, net dam #2b1d3a cung kieu cua web) ---------- */
  // Ban nho truot tuyet: mu len do co qua bong, kinh truot tuyet, khan vang bay, ao xanh la
  var SVG_NGUOI =
    '<svg viewBox="0 -6 84 106" aria-hidden="true">' +
      '<ellipse cx="42" cy="91" rx="25" ry="6" fill="#8fa9d1" opacity=".4"/>' +
      // gay truot
      '<path d="M14 54 L8 88M70 54 L76 88" stroke="#2b1d3a" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="8.5" cy="85" r="3.6" fill="#f6c24a" stroke="#2b1d3a" stroke-width="2"/>' +
      '<circle cx="75.5" cy="85" r="3.6" fill="#f6c24a" stroke="#2b1d3a" stroke-width="2"/>' +
      // van truot (mui huong ve phia nguoi xem)
      '<path d="M34 72 L30 97M50 72 L54 97" stroke="#2b1d3a" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M34 72 L30 97M50 72 L54 97" stroke="#e2553f" stroke-width="4.5" stroke-linecap="round"/>' +
      // chan
      '<rect x="29" y="64" width="11" height="17" rx="5" fill="#3a4a8c" stroke="#2b1d3a" stroke-width="3"/>' +
      '<rect x="44" y="64" width="11" height="17" rx="5" fill="#3a4a8c" stroke="#2b1d3a" stroke-width="3"/>' +
      // duoi khan bay ra sau
      '<g class="tn-trt-khan">' +
        '<path d="M52 45 C61 41 65 32 74 29 L79 38 C71 40 67 49 57 53 Z" fill="#f6c24a" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M67 34l4 8" stroke="#e2553f" stroke-width="3" stroke-linecap="round"/>' +
      '</g>' +
      // ao
      '<path d="M26 51 Q26 44 34 44 L50 44 Q58 44 58 51 L58 64 Q58 71 50 71 L34 71 Q26 71 26 64 Z" fill="#2f8f6a" stroke="#2b1d3a" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M42 52v17" stroke="#2b1d3a" stroke-width="2" stroke-linecap="round" opacity=".45"/>' +
      // tay + gang
      '<path d="M29 51 Q19 50 15 56M55 51 Q65 50 69 56" fill="none" stroke="#2b1d3a" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M29 51 Q19 50 15 56M55 51 Q65 50 69 56" fill="none" stroke="#2f8f6a" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="14" cy="56" r="5" fill="#e2553f" stroke="#2b1d3a" stroke-width="3"/>' +
      '<circle cx="70" cy="56" r="5" fill="#e2553f" stroke="#2b1d3a" stroke-width="3"/>' +
      // khan quang co
      '<path d="M29 42 Q42 51 55 42 L55 48 Q42 57 29 48 Z" fill="#f6c24a" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M36 46.5l1 5M47 46.5l-1 5" stroke="#e2553f" stroke-width="2.5" stroke-linecap="round"/>' +
      // dau
      '<circle cx="42" cy="28" r="17" fill="#f3c9a4" stroke="#2b1d3a" stroke-width="3.5"/>' +
      '<path d="M27 27 Q33 31 38 26 Q43 31 48 26 Q52 31 57 27 L56 22 L28 22 Z" fill="#5a3a2a"/>' +
      '<circle class="tn-trt-mat" cx="35" cy="32" r="2.4" fill="#2b1d3a"/><circle class="tn-trt-mat" cx="49" cy="32" r="2.4" fill="#2b1d3a"/>' +
      '<path class="tn-trt-mat-x" d="M32 30l6 5M38 30l-6 5M46 30l6 5M52 30l-6 5" stroke="#2b1d3a" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="30" cy="37" r="3" fill="#f08f8f" opacity=".75"/><circle cx="54" cy="37" r="3" fill="#f08f8f" opacity=".75"/>' +
      '<path d="M38 38 Q42 42 46 38" fill="none" stroke="#2b1d3a" stroke-width="2.5" stroke-linecap="round"/>' +
      // mu len + kinh
      '<path d="M25 24 Q23 5 42 5 Q61 5 59 24 Z" fill="#e2553f" stroke="#2b1d3a" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<rect x="22" y="18" width="40" height="9" rx="4.5" fill="#fff" stroke="#2b1d3a" stroke-width="3"/>' +
      '<rect x="30" y="8" width="24" height="9" rx="4.5" fill="#8fd6ff" stroke="#2b1d3a" stroke-width="2.5"/>' +
      '<path d="M42 8v9" stroke="#2b1d3a" stroke-width="2.5"/><path d="M33.5 11.5h4M45.5 11.5h4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="42" cy="2" r="5.5" fill="#fff" stroke="#2b1d3a" stroke-width="3"/>' +
    '</svg>';
  var SVG_CAY =
    '<svg viewBox="0 0 64 88" aria-hidden="true">' +
      '<ellipse cx="32" cy="82" rx="21" ry="5" fill="#8fa9d1" opacity=".4"/>' +
      '<rect x="27" y="66" width="10" height="16" fill="#7a4a2b" stroke="#2b1d3a" stroke-width="3"/>' +
      '<path d="M32 5 L49 30 L42 30 L55 50 L47 50 L60 69 L4 69 L17 50 L9 50 L22 30 L15 30 Z" fill="#2f8f6a" stroke="#2b1d3a" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M32 5 L41 18 Q36 15 32 20 Q28 15 23 18 Z" fill="#fff" stroke="#2b1d3a" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M19 33 Q25 28 31 33 Q37 28 45 33M13 53 Q21 47 29 53 Q37 47 45 53 Q49 50 51 53" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
    '</svg>';
  var SVG_NGUOI_TUYET =
    '<svg viewBox="0 0 64 84" aria-hidden="true">' +
      '<ellipse cx="32" cy="78" rx="21" ry="5" fill="#8fa9d1" opacity=".4"/>' +
      '<path d="M15 50 L4 41M4 41l-1-6M4 41l-6 1M49 50 L60 41M60 41l1-6M60 41l6 1" fill="none" stroke="#7a4a2b" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="32" cy="58" r="19" fill="#fff" stroke="#2b1d3a" stroke-width="3.5"/>' +
      '<circle cx="32" cy="31" r="13.5" fill="#fff" stroke="#2b1d3a" stroke-width="3.5"/>' +
      '<path d="M20 40 Q32 47 44 40 L44 45 Q32 52 20 45 Z" fill="#e2553f" stroke="#2b1d3a" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M40 44l5 12" stroke="#2b1d3a" stroke-width="7.5" stroke-linecap="round"/><path d="M40 44l5 12" stroke="#e2553f" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="27" cy="29" r="2.1" fill="#2b1d3a"/><circle cx="37" cy="29" r="2.1" fill="#2b1d3a"/>' +
      '<path d="M32 32 L43 35.5 L32 37.5 Z" fill="#f08a2e" stroke="#2b1d3a" stroke-width="2" stroke-linejoin="round"/>' +
      '<circle cx="32" cy="57" r="2.1" fill="#2b1d3a"/><circle cx="32" cy="65" r="2.1" fill="#2b1d3a"/>' +
      '<rect x="22" y="7" width="20" height="13" rx="2" fill="#3a3550" stroke="#2b1d3a" stroke-width="3"/>' +
      '<path d="M22 15h20" stroke="#e2553f" stroke-width="3"/><path d="M16 20h32" stroke="#2b1d3a" stroke-width="5.5" stroke-linecap="round"/>' +
    '</svg>';
  var SVG_BONG =
    '<svg viewBox="0 0 40 40" aria-hidden="true">' +
      '<circle cx="20" cy="20" r="17" fill="#e2f4ff" stroke="#2b1d3a" stroke-width="3"/>' +
      '<g fill="none" stroke="#2f7fd0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M20 8v24M9.6 14l20.8 12M9.6 26l20.8-12"/><path d="M16.5 10.5l3.5 3.5 3.5-3.5M16.5 29.5l3.5-3.5 3.5 3.5"/>' +
      '</g>' +
    '</svg>';
  var SVG_U = // u tuyet (trang tri, nam bet duoi dat, khong vien dam -> khong nham voi vat can)
    '<svg viewBox="0 0 48 20" aria-hidden="true"><path d="M2 18 Q24 -8 46 18 Z" fill="#fff"/><path d="M2 18 Q24 -8 46 18" fill="none" stroke="#c3d5ee" stroke-width="2.5" stroke-linecap="round"/><path d="M12 18h30" stroke="#d3e1f5" stroke-width="3" stroke-linecap="round"/></svg>';
  var SVG_CO_RIA = // co nho cam ben ria duong
    '<svg viewBox="0 0 24 36" aria-hidden="true"><path d="M6 34V4" stroke="#2b1d3a" stroke-width="3" stroke-linecap="round"/><path d="M7 4 L21 9 L7 15 Z" fill="#f08a2e" stroke="#2b1d3a" stroke-width="2.5" stroke-linejoin="round"/></svg>';
  function svgCot(mau, phai) { // cot cong soc trang-mau, la co tam giac tren dinh (co phai lat nguoc)
    return '<svg class="tn-trt-cot' + (phai ? ' phai' : '') + '" viewBox="0 0 30 120" aria-hidden="true">' +
      '<path d="M22 118V10" stroke="#2b1d3a" stroke-width="7.5" stroke-linecap="round"/>' +
      '<path d="M22 118V10" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M22 110v-12M22 86v-12M22 62v-12M22 38v-12" stroke="' + mau + '" stroke-width="3.5"/>' +
      '<path class="tn-trt-co" d="M21 5 L3 12.5 L21 21 Z" fill="' + mau + '" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"/>' +
      '</svg>';
  }
  var SVG_COT_T = svgCot('#e2553f', false), SVG_COT_P = svgCot('#3f78d6', true);

  T.dangKy({
    key: KEY,
    dau: true,
    ten: 'Trượt tuyết qua cổng chữ',
    emoji: '⛷️',
    chu: '雪',
    nen: 'linear-gradient(165deg,#bfe3ff 0%,#eef7ff 55%,#2f8f6a 135%)',
    moTa: '❄️ Mùa Noel! Lái bạn nhỏ trượt tuyết xuống dốc: né cây thông, nhặt bông tuyết và chui qua đúng cổng có nghĩa (hoặc chữ Hán) của từ đang hỏi.',
    canToiThieu: 4,
    mo: function (hop, o) {
      var sk = T.khung(hop, this, { tim: TIM });
      var cham = T.itChuyenDong ? 1.3 : 1;
      var layCau = T.boCau(o.vocab);
      var st = null, raf = 0, truoc = 0, choi = false, tamDung = false, henKt = 0;
      var canh = null, nen = null, lopDat = null, lop = null, nguoi = null, dap = null, tien = null;
      var W = 340, H = 440, le = 16, lanW = 100, ys = 100;

      function moi() {
        return {
          lan: 1, x: 1,                       // lan muc tieu (0..2) va vi tri dang ve (noi suy)
          diem: 0, dung: 0, tong: 0, chuoi: 0, chuoiMax: 0, tim: TIM, saiDs: [], xong: false,
          tg: TG_DAU * cham, q: null, sau: null, hang: null, soCong: 0,
          vat: [],                            // moi thu cuon theo suon doc: cong, cay, bong tuyet, u tuyet, vet truot
          dong: 0,                            // > 0: dung hinh (vua qua sai cong, dang hien dap an)
          cho: -1,                            // >= 0: dem nguoc toi cau ke tiep
          batTu: 0, nga: 0, vui: 0,
          cuon: 0, vetD: 0, canhD: 0
        };
      }
      function taoCau() {
        // 7 phan zh (chu Han -> chon nghia), 3 phan vn (nghia -> chon chu Han)
        return layCau(Math.random() < 0.7 ? 'zh' : 'vn', SO_LAN);
      }
      function xLan(l) { return le + lanW * (l + 0.5); }
      function tocDo() { return (H + 14 - ys) / st.tg; } // px / giay

      /* ---------- dung san ---------- */
      function dungSan() {
        sk.san.innerHTML = '';
        sk.duoi.innerHTML = '';
        canh = T.tao('div', 'tn-trt-canh');
        canh.setAttribute('role', 'group');
        canh.setAttribute('aria-label', 'Sườn dốc trượt tuyết 3 làn. Chạm nửa trái hoặc nửa phải, hoặc dùng phím mũi tên trái phải để lái.');
        nen = T.tao('div', 'tn-trt-nen');
        lopDat = T.tao('div', 'tn-trt-lop tn-trt-lop-dat');
        lop = T.tao('div', 'tn-trt-lop tn-trt-lop-vat');
        nguoi = T.tao('div', 'tn-trt-nguoi', '<div class="tn-trt-nguoi-h">' + SVG_NGUOI + '</div>');
        var tuyet = T.tao('div', 'tn-trt-tuyet');
        for (var i = 0; i < 16; i++) {
          var h = T.tao('i');
          h.style.left = (Math.random() * 100).toFixed(1) + '%';
          h.style.animationDuration = (4 + Math.random() * 5).toFixed(1) + 's';
          h.style.animationDelay = (-Math.random() * 9).toFixed(1) + 's';
          var kc = (3 + Math.random() * 3).toFixed(1) + 'px';
          h.style.width = kc; h.style.height = kc;
          tuyet.appendChild(h);
        }
        tien = T.tao('div', 'tn-trt-tien');
        dap = T.tao('div', 'tn-trt-dap');
        dap.hidden = true;
        canh.appendChild(nen); canh.appendChild(lopDat); canh.appendChild(lop); canh.appendChild(nguoi);
        canh.appendChild(tuyet); canh.appendChild(tien); canh.appendChild(dap);
        sk.san.appendChild(canh);

        var nut = T.tao('div', 'tn-trt-nut',
          '<button type="button" data-trt="-1" aria-label="Sang làn trái">◀</button>' +
          '<span class="tn-trt-goi">Chạm nửa trái / nửa phải sườn dốc, bấm ◀ ▶ hoặc phím ← →</span>' +
          '<button type="button" data-trt="1" aria-label="Sang làn phải">▶</button>');
        sk.duoi.appendChild(nut);
        nut.addEventListener('click', function (e) {
          var b = e.target.closest('[data-trt]');
          if (b) doiLan(+b.getAttribute('data-trt'));
        });
        // cham nua trai / nua phai, hoac vuot ngang tren suon doc
        var x0 = null, y0 = 0;
        canh.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
        canh.addEventListener('pointercancel', function () { x0 = null; });
        canh.addEventListener('pointerup', function (e) {
          if (x0 == null) return;
          var dx = e.clientX - x0, dy = e.clientY - y0;
          x0 = null;
          if (Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) { doiLan(dx > 0 ? 1 : -1); return; }
          var r = canh.getBoundingClientRect();
          doiLan(e.clientX - r.left < r.width / 2 ? -1 : 1);
        });
        doKich();
      }
      function doKich() {
        if (!canh) return;
        var r = canh.getBoundingClientRect();
        W = Math.max(240, r.width || 340);
        H = Math.max(300, r.height || 440);
        le = Math.max(12, W * 0.05);
        lanW = (W - 2 * le) / SO_LAN;
        ys = Math.round(H * 0.27);
        canh.style.setProperty('--trt-le', le.toFixed(1) + 'px');
        canh.style.setProperty('--trt-lan', lanW.toFixed(1) + 'px');
      }

      /* ---------- dieu khien ---------- */
      function doiLan(d) {
        if (!choi || !st || st.xong) return;
        var l = Math.max(0, Math.min(SO_LAN - 1, st.lan + d));
        if (l === st.lan) return;
        st.lan = l;
        T.keu(520 + l * 90, 0.04, 'triangle');
      }
      function phim(e) {
        if (!choi || !st || st.xong) return;
        if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') { e.preventDefault(); doiLan(-1); }
        else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') { e.preventDefault(); doiLan(1); }
      }
      function anTab() { tamDung = document.hidden; truoc = 0; }

      /* ---------- vat tren suon doc ---------- */
      // e.y = vi tri chan (px tinh tu mep tren san); e.lan >= 0: nam giua lan do, khong thi e.fx (0..1) theo be ngang
      function them(lopNao, lop2, html, y, cao) {
        var el = T.tao('div', lop2, html);
        var e = { el: el, kieu: '', y: y, lan: -1, fx: 0, cao: cao || 90 };
        el.style.zIndex = String(Math.max(1, Math.round(st.cuon + y)));
        lopNao.appendChild(el);
        st.vat.push(e);
        return e;
      }
      function themVatCan(kieu, lan, y) {
        var e = them(lop, 'tn-trt-vat tn-trt-can tn-trt-' + kieu, kieu === 'cay' ? SVG_CAY : SVG_NGUOI_TUYET, y);
        e.kieu = 'can'; e.loai = kieu; e.lan = lan;
        e.el.setAttribute('data-lan', lan);
        return e;
      }
      function themBong(lan, y) {
        var e = them(lop, 'tn-trt-vat tn-trt-bong', SVG_BONG, y, 50);
        e.kieu = 'bong'; e.lan = lan;
        e.el.setAttribute('data-lan', lan);
        return e;
      }
      function themCanh(y) { // trang tri: u tuyet giua duong, thong + co nho hai ben ria
        var r = Math.random(), trai = Math.random() < 0.5, e;
        if (r < 0.42) {
          e = them(lopDat, 'tn-trt-vat tn-trt-u', SVG_U, y, 30);
          e.fx = 0.12 + Math.random() * 0.76;
        } else if (r < 0.8) {
          e = them(lop, 'tn-trt-vat tn-trt-ria', SVG_CAY, y);
          e.fx = trai ? 0.012 : 0.988;
        } else {
          e = them(lop, 'tn-trt-vat tn-trt-coria', SVG_CO_RIA, y, 50);
          e.fx = trai ? 0.03 : 0.97;
        }
        e.kieu = 'canh';
      }
      function themVet(x, goc) { // vet van truot de lai tren tuyet
        var e = them(lopDat, 'tn-trt-vet', '<i></i><i></i>', ys, 20);
        e.kieu = 'vet'; e.fx = x / W; e.xoay = goc; // goc: do nghieng cua vet (skewX) khi dang re
      }
      function taoHang(q, y) {
        var html = '';
        for (var i = 0; i < SO_LAN; i++) {
          var txt = q.lua[i];
          if (txt == null) continue;
          var dai = String(txt).length;
          var cl = q.laZh ? (dai >= 5 ? ' rat-dai' : dai >= 3 ? ' dai' : '') : (dai > 30 ? ' rat-dai' : dai > 16 ? ' dai' : '');
          html += '<div class="tn-trt-cong" data-lan="' + i + '" style="left:calc(var(--trt-le) + ' + i + ' * var(--trt-lan))">' +
            SVG_COT_T + SVG_COT_P +
            '<span class="tn-trt-bien' + (q.laZh ? ' la-zh' : '') + cl + '"' + (q.laZh ? ' lang="zh"' : '') + '>' + T.esc(txt) + '</span>' +
            '</div>';
        }
        var e = them(lop, 'tn-trt-hang', html, y, 140);
        e.kieu = 'hang';
        return e;
      }
      function congCua(h, lan) { return h.el.querySelector('.tn-trt-cong[data-lan="' + lan + '"]'); }

      /* ---------- cau moi: cong + chang duong sau cong ---------- */
      function hienDe(q) {
        sk.deBai('<span class="tn-trt-de">' + q.hoi + '<small>' +
          (q.kieu === 'zh' ? '⛷️ Trượt qua cổng có <b>nghĩa đúng</b>' : '⛷️ Trượt qua cổng có <b>chữ Hán đúng</b>') + '</small></span>');
      }
      function capTien() { tien.innerHTML = '<span aria-hidden="true">🚩</span> <b>' + st.dung + '</b>/' + DICH; }
      function cauMoi() {
        if (st.xong) return;
        var q = st.sau || taoCau();
        st.sau = taoCau();                 // biet truoc cau ke tiep de dat vat can cho cong bang
        st.q = q; st.soCong++;
        hienDe(q);
        var y0 = H + 14;
        st.hang = taoHang(q, y0);
        // Chang duong SAU cong nay (toi cong ke tiep): bong tuyet o doan dau, vat can o khoang giua.
        // Vat can khong bao gio nam o lan cua cong dung ke tiep; hai cong dau chua co vat can (lam quen).
        var L = (y0 - ys) + 0.3 * tocDo();
        var lanVat = -1;
        if (st.soCong >= 2 && Math.random() < 0.62) {
          var ds = [0, 1, 2].filter(function (l) { return l !== st.sau.dung; });
          lanVat = ds[Math.floor(Math.random() * ds.length)];
          themVatCan(Math.random() < 0.6 ? 'cay' : 'nt', lanVat, y0 + L * (0.45 + Math.random() * 0.1));
        }
        var dsB = [0, 1, 2].filter(function (l) { return l !== lanVat; });
        var lanB = dsB[Math.floor(Math.random() * dsB.length)];
        var soB = Math.random() < 0.55 ? 2 : 1;
        for (var i = 0; i < soB; i++) themBong(lanB, y0 + L * (0.2 + i * 0.1));
      }

      /* ---------- qua cong ---------- */
      function quaCong() {
        var h = st.hang, q = st.q;
        st.hang = null;
        h.el.classList.add('qua');
        var lan = Math.max(0, Math.min(SO_LAN - 1, Math.round(st.x)));
        var c = congCua(h, lan), cd = congCua(h, q.dung);
        st.tong++;
        if (lan === q.dung) {
          st.dung++; st.chuoi++; st.chuoiMax = Math.max(st.chuoiMax, st.chuoi);
          var nhan = Math.min(4, 1 + Math.floor(st.chuoi / 3));
          var cong = 10 * nhan;
          st.diem += cong;
          sk.diem(st.diem);
          if (c) c.classList.add('dung');
          T.keuDung(false, q.tu);
          T.doc(q.tu.zh);
          sk.bay('+' + cong + (nhan > 1 ? ' ×' + nhan : ''), 'dung');
          st.vui = 0.5; nguoi.classList.add('vui');
          capTien();
          if (st.dung % MOI === 0) st.tg = Math.max(TG_MIN * cham, st.tg - TG_BOT * cham); // nhanh dan
          if (st.dung >= DICH) { ketThuc(true, 800); return; }
          st.cho = 0.3;
        } else {
          st.chuoi = 0; st.tim--;
          sk.tim(st.tim, TIM);
          T.keuSai(q.tu); T.rung(120);
          T.doc(q.tu.zh);
          if (st.saiDs.every(function (v) { return v.zh !== q.tu.zh; })) st.saiDs.push(q.tu);
          if (c) c.classList.add('sai');
          if (cd) cd.classList.add('mo');
          dap.innerHTML = '<b lang="zh">' + T.esc(q.tu.zh) + '</b><i>=</i><span>' + T.esc(q.tu.vn) + '</span>';
          dap.hidden = false;
          lanNga(1.0);
          st.dong = 1.7;
          // vua nga xong thi chua bi vat can dang o truoc mat dam tiep: nhap nhay (bat tu) cho toi khi di qua het chung
          var xaNhat = 0;
          st.vat.forEach(function (e) { if (e.kieu === 'can' && !e.trung && e.y > ys) xaNhat = Math.max(xaNhat, e.y - ys); });
          st.batTu = st.dong + Math.max(1.3, xaNhat / tocDo() + 0.4);
          if (st.tim <= 0) ketThuc(false, 1700);
        }
      }
      function lanNga(tg) {
        st.nga = tg;
        nguoi.classList.remove('vui');
        nguoi.classList.add('nga');
        phunTuyet(xLan(0) + (st.x) * lanW, ys - 14, 9);
      }
      function vaVat(e) {
        e.trung = true;
        e.el.classList.add('trung');
        st.chuoi = 0; st.tim--;
        sk.tim(st.tim, TIM);
        T.keu(150, 0.22, 'square'); T.rung(120);   // khong phai cau hoi nen khong dung T.keuSai (khong dat lai chuoi sao)
        sk.bay('💥 Ối!', 'sai');
        lanNga(0.9);
        st.batTu = 2.2;
        if (st.tim <= 0) ketThuc(false, 1000);
      }
      function anBong(e) {
        e.an = true;
        st.diem += DIEM_BONG;
        sk.diem(st.diem);
        T.keu(1175, 0.06, 'triangle'); T.keu(1568, 0.09, 'triangle', 0.05);
        var x = xLan(e.lan), b = T.tao('div', 'tn-trt-cong2', '+' + DIEM_BONG + ' ❄');
        b.style.left = x + 'px'; b.style.top = (e.y - 30) + 'px';
        canh.appendChild(b);
        setTimeout(function () { if (b.parentNode) b.parentNode.removeChild(b); }, 750);
        e.y = -999; // vong lap se go bo
      }
      function phunTuyet(x, y, n) {
        if (T.itChuyenDong) return;
        for (var i = 0; i < n; i++) {
          var p = T.tao('i', 'tn-trt-hat');
          var goc = Math.PI * (1 + (i + Math.random() * 0.6) / n), xa = 26 + Math.random() * 26;
          p.style.left = x + 'px'; p.style.top = y + 'px';
          p.style.setProperty('--dx', (Math.cos(goc) * xa).toFixed(0) + 'px');
          p.style.setProperty('--dy', (Math.sin(goc) * xa - 6).toFixed(0) + 'px');
          canh.appendChild(p);
          (function (el) { setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 720); })(p);
        }
      }

      /* ---------- vong lap ---------- */
      function buoc(dt) {
        if (st.batTu > 0) st.batTu -= dt;
        if (st.vui > 0) { st.vui -= dt; if (st.vui <= 0) nguoi.classList.remove('vui'); }
        if (st.nga > 0) { st.nga -= dt; if (st.nga <= 0) nguoi.classList.remove('nga'); }
        nguoi.classList.toggle('nhay', st.batTu > 0 && st.nga <= 0 && st.dong <= 0);

        var heSo = 1;
        if (st.xong && st.tim <= 0) heSo = 0;             // thua: dung lai
        else if (st.dong > 0) {
          heSo = 0;
          st.dong -= dt;
          if (st.dong <= 0) { dap.hidden = true; if (!st.xong) st.cho = 0.15; }
        } else if (st.nga > 0) heSo = 0.4;                // vua dam vat can: cham lai mot nhip
        var d = tocDo() * dt * heSo;
        st.cuon += d;

        if (st.cho >= 0 && heSo > 0) { st.cho -= dt; if (st.cho < 0) cauMoi(); }

        // nguoi truot: luot sang lan muc tieu, nghieng theo huong re
        var lech = st.lan - st.x;
        st.x += lech * Math.min(1, dt * 13);
        var xN = xLan(0) + st.x * lanW;
        var nghieng = Math.max(-1, Math.min(1, lech)) * 16;
        nguoi.style.transform = 'translate3d(' + xN.toFixed(1) + 'px,' + ys + 'px,0) rotate(' + nghieng.toFixed(1) + 'deg)';
        nguoi.setAttribute('data-lan', st.lan);

        // vet van truot
        if (d > 0 && st.nga <= 0) {
          st.vetD += d;
          if (st.vetD >= 9) {
            st.vetD = 0;
            var vx = lech * 13 * lanW, v = tocDo();
            themVet(xN, Math.max(-62, Math.min(62, Math.atan2(vx, v) * 180 / Math.PI)));
          }
        }
        // canh trang tri
        st.canhD -= d;
        if (st.canhD <= 0) { st.canhD = 56 + Math.random() * 70; themCanh(H + 60); }

        // cuon moi thu len tren
        var conSong = !st.xong;
        for (var i = st.vat.length - 1; i >= 0; i--) {
          var e = st.vat[i];
          e.y -= d;
          if (e.y < -e.cao) {
            if (e.el.parentNode) e.el.parentNode.removeChild(e.el);
            st.vat.splice(i, 1);
            continue;
          }
          var x = e.kieu === 'hang' ? 0 : e.lan >= 0 ? xLan(e.lan) : e.fx * W;
          e.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + e.y.toFixed(1) + 'px,0)' +
            (e.xoay ? ' skewX(' + e.xoay.toFixed(0) + 'deg)' : '');
          if (!conSong) continue;
          if (e.kieu === 'can' && !e.trung && st.batTu <= 0 && Math.abs(e.y - ys) < 12 && Math.abs(x - xN) < lanW * 0.4) vaVat(e);
          else if (e.kieu === 'bong' && !e.an && Math.abs(e.y - 10 - ys) < 22 && Math.abs(x - xN) < lanW * 0.45) anBong(e);
        }
        // toi cong
        if (!st.xong && st.hang && st.hang.y <= ys) quaCong();

        nen.style.transform = 'translate3d(0,' + (-(st.cuon % 260)).toFixed(1) + 'px,0)';
      }
      function vong(t) {
        if (!choi) return;
        raf = requestAnimationFrame(vong);
        if (tamDung) { truoc = 0; return; }
        var dt = truoc ? Math.min(0.05, (t - truoc) / 1000) : 0;
        truoc = t;
        buoc(dt);
      }

      function batDau() {
        clearTimeout(henKt);
        st = moi();
        sk.diem(0); sk.tim(TIM, TIM);
        dungSan();
        capTien();
        for (var y = ys - 30; y < H + 40; y += 64 + Math.random() * 40) themCanh(y); // suon doc co san canh
        choi = true; truoc = 0; tamDung = document.hidden;
        cauMoi();
        buoc(0);
        vuaManHinh();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(vong);
      }
      // Dien thoai: de + suon doc + nut lai khong vua man hinh thi cuon cho thanh de len sat mep tren
      function vuaManHinh() {
        try {
          var r = sk.goc.getBoundingClientRect(), cao = window.innerHeight || 0;
          // (khong dung scrollIntoView: trang co scroll-padding-top danh cho thanh dau trang, se chua lai mot khoang trong)
          if (cao && r.bottom > cao && r.top > 12) window.scrollBy({ top: r.top - 8, behavior: T.itChuyenDong ? 'auto' : 'smooth' });
        } catch (e) { /* bo qua */ }
      }
      function ketThuc(thang, tre) {
        if (st.xong) return;
        st.xong = true;
        henKt = setTimeout(function () {
          choi = false;
          cancelAnimationFrame(raf);
          sk.deBai('');
          T.ketQua(sk, KEY, { diem: st.diem, dung: st.dung, tong: st.tong, chuoi: st.chuoiMax, thang: thang, saiDs: st.saiDs,
            loi: thang ? 'Về đích rồi! 滑雪真好玩！ Trượt tuyết vui quá!' : null }, function () { batDau(); });
        }, tre);
      }
      function gioiThieu() {
        T.manMoi(sk, {
          ic: '⛷️', ten: 'Trượt tuyết qua cổng chữ 滑雪',
          luat: 'Bạn nhỏ đang trượt xuống dốc tuyết. Đọc <b>chữ Hán</b> (hoặc nghĩa tiếng Việt) ở thanh đề rồi lái qua <b>cổng có đáp án đúng</b>: ' +
            'chạm nửa trái / nửa phải sườn dốc, bấm ◀ ▶ hoặc phím ← →. Qua đúng liên tiếp được nhân điểm tới <b>×4</b>, nhặt bông tuyết ❄ được thêm điểm. ' +
            'Qua sai cổng hoặc đâm vào cây thông, người tuyết thì mất 1 tim — có ' + TIM + ' tim. Qua đủ <b>' + DICH + ' cổng đúng</b> là thắng. 加油！',
          nut: 'Xuống dốc thôi ▶'
        }, batDau);
      }

      document.addEventListener('visibilitychange', anTab);
      document.addEventListener('keydown', phim);
      window.addEventListener('resize', doKich);
      gioiThieu();
      return {
        dung: function () {
          choi = false;
          cancelAnimationFrame(raf);
          clearTimeout(henKt);
          document.removeEventListener('visibilitychange', anTab);
          document.removeEventListener('keydown', phim);
          window.removeEventListener('resize', doKich);
        }
      };
    }
  });
})();
