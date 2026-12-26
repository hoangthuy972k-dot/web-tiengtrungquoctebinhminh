/* ══════════════════════════════════════════════════════════════════
   🎅 GIAO QUÀ NOEL 圣诞送礼物 — tro choi mua Noel (trang /game, Sân chơi chữ Hán)
   ------------------------------------------------------------------
   Xe tuan loc cua Ong gia Noel bay ngang troi dem, keo theo the qua ghi chu Han
   (hoac nghia tieng Viet). Duoi dat co 3 ngoi nha, moi nha treo bien nghia (hoac chu Han).
   Em cham dung ngoi nha truoc khi xe bay khoi man hinh -> qua roi vao ong khoi, nha sang den.
   Cham sai / de xe bay qua -> mat 1 tim. Giao du DICH hop qua la thang.
   Chi hien trong mua Noel (1/12 – 10/1, gio VN) hoac khi them ?noel=1 vao dia chi.
   Tu vung lay tu cac bai em chon o Sân chơi (giong moi tro khac), khong hien pinyin.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha;
  if (!T) return;

  function trongMua() {
    try { if (/[?&]noel=1\b/.test(location.search)) return true; } catch (e) { /* bo qua */ }
    var d = new Date(Date.now() + 7 * 3600 * 1000); // gio Viet Nam
    var m = d.getUTCMonth() + 1, ngay = d.getUTCDate();
    return m === 12 && ngay <= 25; // 2026-12-26 co giao: "đừng để giáng sinh nữa" -> het Noel sau 25/12
  }
  if (!trongMua()) return;

  var TIM = 3;
  var DICH = 15;           // giao du 15 hop qua la thang
  var SO_NHA = 3;
  var MAU_NHA = ['#e2553f', '#2f8f6a', '#4f7fd0'];

  /* ---------- hinh ve tay (SVG, net dam #2b1d3a cung kieu cua web) ---------- */
  function svgNha(mau) {
    return '<svg class="tn-ng-nha-h" viewBox="0 0 120 124" aria-hidden="true">' +
      '<rect x="78" y="16" width="16" height="34" fill="#b5523b" stroke="#2b1d3a" stroke-width="4"/>' +
      '<rect x="74" y="11" width="24" height="9" rx="4.5" fill="#fff" stroke="#2b1d3a" stroke-width="3.5"/>' +
      '<path class="tn-ng-khoi" d="M86 8c-6-4 4-8-2-12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>' +
      '<rect x="20" y="58" width="80" height="60" fill="' + mau + '" stroke="#2b1d3a" stroke-width="4"/>' +
      '<path d="M8 62 L60 22 L112 62 Z" fill="#7a4a2b" stroke="#2b1d3a" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M8 62 L60 22 L112 62 C98 66 88 58 78 64 C66 70 56 60 44 66 C32 71 22 60 8 62 Z" fill="#fff" stroke="#2b1d3a" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<rect class="tn-ng-cs" x="28" y="72" width="18" height="18" rx="2" fill="#3a3550" stroke="#2b1d3a" stroke-width="3.5"/>' +
      '<rect class="tn-ng-cs" x="74" y="72" width="18" height="18" rx="2" fill="#3a3550" stroke="#2b1d3a" stroke-width="3.5"/>' +
      '<path d="M37 72v18M28 81h18M83 72v18M74 81h18" stroke="#2b1d3a" stroke-width="2.5"/>' +
      '<rect x="51" y="86" width="18" height="32" rx="2" fill="#7a4a2b" stroke="#2b1d3a" stroke-width="3.5"/>' +
      '<circle cx="60" cy="96" r="5.5" fill="none" stroke="#2f8f6a" stroke-width="3.5"/><circle cx="60" cy="101" r="1.8" fill="#e2553f"/>' +
      '</svg>';
  }
  var SVG_XE =
    '<svg class="tn-ng-xe-h" viewBox="0 0 230 96" aria-hidden="true">' +
      // tuan loc (di truoc, ben phai)
      '<path d="M162 66l-4 18M174 68l2 17M190 66l4 16M200 62l6 16" stroke="#2b1d3a" stroke-width="4.5" stroke-linecap="round"/>' +
      '<ellipse cx="182" cy="56" rx="26" ry="13" fill="#a0683f" stroke="#2b1d3a" stroke-width="4"/>' +
      '<path d="M200 50c4-10 8-14 14-16" fill="none" stroke="#a0683f" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M200 50c4-10 8-14 14-16" fill="none" stroke="#2b1d3a" stroke-width="3" stroke-linecap="round" opacity=".35"/>' +
      '<circle cx="216" cy="32" r="10" fill="#a0683f" stroke="#2b1d3a" stroke-width="4"/>' +
      '<path d="M210 23c-2-8-8-10-12-14M206 16c-4 0-6-2-8-5M218 22c2-8 0-12 4-16M220 14c4 0 6-2 7-5" fill="none" stroke="#7a4a2b" stroke-width="3.5" stroke-linecap="round"/>' +
      '<circle cx="225" cy="34" r="4.2" fill="#e2553f" stroke="#2b1d3a" stroke-width="2.5"/>' +
      '<circle cx="214" cy="29" r="1.8" fill="#2b1d3a"/>' +
      // day cuong
      '<path d="M104 40C130 46 150 52 168 52" fill="none" stroke="#f6c24a" stroke-width="3"/>' +
      // xe truot
      '<path d="M10 86 L122 86 Q142 86 146 72" fill="none" stroke="#f6c24a" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M40 74v12M100 74v12" stroke="#f6c24a" stroke-width="4"/>' +
      '<path d="M16 46 Q16 76 42 76 L118 76 Q134 76 136 60 L136 48 L66 48 Q56 30 36 34 Q18 38 16 46 Z" fill="#c8372d" stroke="#2b1d3a" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M30 60h92" stroke="#f6c24a" stroke-width="3.5" stroke-linecap="round"/>' +
      // tui qua
      '<path d="M40 44c-8-16 4-28 16-24 12-4 20 10 12 24z" fill="#8a5a2b" stroke="#2b1d3a" stroke-width="4" stroke-linejoin="round"/>' +
      '<rect x="52" y="16" width="10" height="9" rx="2" fill="#2f8f6a" stroke="#2b1d3a" stroke-width="2.5"/>' +
      // ong gia Noel
      '<circle cx="92" cy="40" r="15" fill="#c8372d" stroke="#2b1d3a" stroke-width="4"/>' +
      '<circle cx="92" cy="21" r="10" fill="#f3c9a4" stroke="#2b1d3a" stroke-width="3.5"/>' +
      '<path d="M82 23c0 12 20 12 20 0c-4 4-16 4-20 0z" fill="#fff" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M82 15c2-12 18-14 24-2c4 4 6 8 4 10" fill="#c8372d" stroke="#2b1d3a" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<path d="M81 15h20" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
      '<circle cx="111" cy="24" r="4" fill="#fff" stroke="#2b1d3a" stroke-width="2.5"/>' +
      '<circle cx="89" cy="19" r="1.6" fill="#2b1d3a"/><circle cx="96" cy="19" r="1.6" fill="#2b1d3a"/>' +
      '<path d="M104 38c6 0 8 2 8 4" stroke="#2b1d3a" stroke-width="4" stroke-linecap="round"/>' +
    '</svg>';

  T.dangKy({
    key: 'noel',
    dau: true,
    ten: 'Giao quà Noel',
    emoji: '🎅',
    chu: '礼',
    nen: 'linear-gradient(165deg,#1b2a5e 0%,#3b3a8f 55%,#c8372d 120%)',
    moTa: '🎄 Mùa Noel! Ông già Noel bay qua với hộp quà mang chữ Hán — chạm đúng ngôi nhà có nghĩa của chữ đó để thả quà xuống ống khói.',
    canToiThieu: 4,
    mo: function (hop, o) {
      var sk = T.khung(hop, this, { tim: TIM });
      var layCau = T.boCau(o.vocab);
      var st, raf = 0, truoc = 0, choi = false, tamDung = false;
      var canh, xe, the, nhaDs = [];

      function moi() {
        return { diem: 0, dung: 0, tong: 0, chuoi: 0, chuoiMax: 0, tim: TIM, giao: 0, saiDs: [], xong: false, q: null, x: 0, daChon: false, tg: 7.5, luc: 0 };
      }

      /* ---------- dung san ---------- */
      function dungSan() {
        sk.san.innerHTML = '';
        sk.duoi.innerHTML = '';
        canh = T.tao('div', 'tn-ng-canh');
        canh.appendChild(T.tao('div', 'tn-ng-trang'));
        var tuyet = T.tao('div', 'tn-ng-tuyet');
        for (var i = 0; i < 34; i++) {
          var h = T.tao('i');
          h.style.left = (Math.random() * 100).toFixed(1) + '%';
          h.style.animationDuration = (5 + Math.random() * 6).toFixed(1) + 's';
          h.style.animationDelay = (-Math.random() * 10).toFixed(1) + 's';
          h.style.opacity = (0.5 + Math.random() * 0.5).toFixed(2);
          var kc = (3 + Math.random() * 4).toFixed(1) + 'px';
          h.style.width = kc; h.style.height = kc;
          tuyet.appendChild(h);
        }
        canh.appendChild(tuyet);
        xe = T.tao('div', 'tn-ng-xe', SVG_XE);
        the = T.tao('div', 'tn-ng-the');
        xe.appendChild(the);
        canh.appendChild(xe);
        var lang = T.tao('div', 'tn-ng-lang');
        nhaDs = [];
        for (var k = 0; k < SO_NHA; k++) {
          var n = T.tao('button', 'tn-ng-nha');
          n.type = 'button';
          n.innerHTML = svgNha(MAU_NHA[k]) + '<span class="tn-ng-bien"></span>';
          (function (chiSo) { n.addEventListener('click', function () { chon(chiSo); }); })(k);
          lang.appendChild(n);
          nhaDs.push(n);
        }
        canh.appendChild(lang);
        canh.appendChild(T.tao('div', 'tn-ng-dat'));
        sk.san.appendChild(canh);
      }

      /* ---------- moi luot ---------- */
      function luotMoi() {
        if (st.xong) return;
        // 7 phan zh (chu Han tren qua -> chon nghia), 3 phan vn (nghia -> chon chu Han)
        var q = layCau(Math.random() < 0.7 ? 'zh' : 'vn', SO_NHA);
        st.q = q; st.daChon = false; st.x = -0.34; st.luc = performance.now();
        the.className = 'tn-ng-the' + (q.kieu === 'zh' ? ' la-zh' : '');
        the.textContent = q.kieu === 'zh' ? q.tu.zh : q.tu.vn;
        if (q.kieu === 'zh') the.setAttribute('lang', 'zh'); else the.removeAttribute('lang');
        nhaDs.forEach(function (n, i) {
          var b = n.querySelector('.tn-ng-bien');
          b.textContent = q.lua[i] || '';
          b.classList.toggle('la-zh', !!q.laZh);
          if (q.laZh) b.setAttribute('lang', 'zh'); else b.removeAttribute('lang');
          n.disabled = !q.lua[i];
          n.classList.remove('dung', 'sai', 'mo');
        });
        sk.deBai(q.kieu === 'zh'
          ? '<span class="tn-ng-de">🎁 Hộp quà này giao cho nhà có <b>nghĩa đúng</b></span>'
          : '<span class="tn-ng-de">🎁 Hộp quà này giao cho nhà có <b>chữ Hán đúng</b></span>');
      }

      function chon(i) {
        if (!choi || !st.q || st.daChon || st.xong) return;
        st.daChon = true;
        var q = st.q, dung = i === q.dung;
        st.tong++;
        var nha = nhaDs[i];
        thaQua(nha, function () {
          if (st.xong) return;
          if (dung) {
            st.dung++; st.giao++; st.chuoi++; st.chuoiMax = Math.max(st.chuoiMax, st.chuoi);
            var nhan = Math.min(4, 1 + Math.floor(st.chuoi / 3));
            var nhanh = (performance.now() - st.luc) < st.tg * 500 ? 5 : 0;
            st.diem += 10 * nhan + nhanh;
            sk.diem(st.diem);
            nha.classList.add('dung');
            T.keuDung(false, q.tu);
            T.doc(q.tu.zh);
            sk.bay('+' + (10 * nhan + nhanh) + (nhan > 1 ? ' ×' + nhan : ''), 'dung');
            if (st.giao % 4 === 0) st.tg = Math.max(4, st.tg - 0.5); // xe bay nhanh dan
            if (st.giao >= DICH) { ketThuc(true); return; }
          } else {
            saiMot(q);
            nha.classList.add('sai');
            if (nhaDs[q.dung]) nhaDs[q.dung].classList.add('mo');
          }
        }, dung);
      }

      function saiMot(q) {
        st.chuoi = 0; st.tim--;
        sk.tim(st.tim, TIM);
        T.keuSai(q.tu); T.rung(120);
        if (st.saiDs.every(function (v) { return v.zh !== q.tu.zh; })) st.saiDs.push(q.tu);
        sk.bay(q.tu.zh + ' = ' + q.tu.vn, 'sai');
        if (st.tim <= 0) ketThuc(false);
      }

      // Hop qua roi tu xe xuong ong khoi nha da chon (WAAPI; may cu khong co thi bo qua hieu ung)
      function thaQua(nha, xong, dung) {
        var rc = canh.getBoundingClientRect(), rx = xe.getBoundingClientRect(), rn = nha.getBoundingClientRect();
        var qua = T.tao('div', 'tn-ng-qua');
        var x0 = rx.left - rc.left + rx.width * 0.25, y0 = rx.top - rc.top + rx.height * 0.3;
        var x1 = rn.left - rc.left + rn.width * 0.7 - 14, y1 = rn.top - rc.top + rn.height * (dung ? 0.08 : 0.55);
        qua.style.left = x0 + 'px'; qua.style.top = y0 + 'px';
        canh.appendChild(qua);
        var daXong = false;
        var xongRoi = function () { if (daXong) return; daXong = true; if (qua.parentNode) qua.parentNode.removeChild(qua); xong(); };
        setTimeout(xongRoi, 900); // du phong: may tat hieu ung / tab an thi onfinish co the khong chay
        if (!qua.animate) { xongRoi(); return; }
        var dx = x1 - x0, dy = y1 - y0;
        var a = qua.animate([
          { transform: 'translate(0,0) rotate(0deg)' },
          { transform: 'translate(' + (dx * 0.5) + 'px,' + (dy * 0.25 - 30) + 'px) rotate(160deg)', offset: 0.45 },
          { transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(' + (dung ? 360 : 300) + 'deg) scale(' + (dung ? 0.6 : 1) + ')' }
        ], { duration: 620, easing: 'cubic-bezier(.4,.1,.7,1)', fill: 'forwards' });
        a.onfinish = xongRoi;
      }

      /* ---------- vong lap: xe bay ngang ---------- */
      function vong(t) {
        if (!choi) return;
        raf = requestAnimationFrame(vong);
        if (tamDung) { truoc = t; return; }
        var dt = truoc ? Math.min(0.05, (t - truoc) / 1000) : 0;
        truoc = t;
        if (!st.q) return;
        st.x += dt / st.tg * 1.36 * (st.daChon ? 3.5 : 1); // da tha qua: xe vut di nhanh cho luot sau
        xe.style.left = (st.x * 100).toFixed(2) + '%';
        // xe da bay khoi man hinh
        if (st.x > 1.02) {
          var q = st.q;
          if (!st.daChon) { st.tong++; saiMot(q); if (nhaDs[q.dung]) nhaDs[q.dung].classList.add('mo'); }
          st.q = null;
          if (!st.xong) setTimeout(luotMoi, 450);
        }
      }

      function batDau() {
        st = moi();
        sk.diem(0); sk.tim(TIM, TIM);
        dungSan();
        choi = true; truoc = 0;
        luotMoi();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(vong);
      }
      function ketThuc(thang) {
        if (st.xong) return;
        st.xong = true;
        setTimeout(function () {
          choi = false;
          cancelAnimationFrame(raf);
          T.ketQua(sk, 'noel', { diem: st.diem, dung: st.dung, tong: st.tong, chuoi: st.chuoiMax, thang: thang, saiDs: st.saiDs,
            loi: thang ? 'Giao quà xong rồi! 圣诞快乐！ Giáng sinh vui vẻ!' : null }, function () { batDau(); });
        }, 700);
      }
      function gioiThieu() {
        T.manMoi(sk, {
          ic: '🎅', ten: 'Giao quà Noel 圣诞送礼物',
          luat: 'Ông già Noel bay ngang trời với một hộp quà mang <b>chữ Hán</b> (hoặc nghĩa tiếng Việt). Chạm vào <b>ngôi nhà có nghĩa đúng</b> trước khi xe tuần lộc bay qua để thả quà vào ống khói! ' +
            'Giao liên tiếp được nhân điểm tới <b>×4</b>, chạm nhanh được thêm điểm. Giao sai hoặc để xe bay qua mất 1 tim — có ' + TIM + ' tim. Giao đủ <b>' + DICH + ' hộp quà</b> là thắng. 圣诞快乐！',
          nut: 'Lên xe tuần lộc ▶'
        }, batDau);
      }
      function anTab() { tamDung = document.hidden; }
      document.addEventListener('visibilitychange', anTab);
      gioiThieu();
      return {
        dung: function () {
          choi = false;
          cancelAnimationFrame(raf);
          document.removeEventListener('visibilitychange', anTab);
        }
      };
    }
  });
})();
