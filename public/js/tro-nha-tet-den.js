/* ══════════════════════════════════════════════════════════════════
   🏮 ĐÈN LỒNG NGHE ĐOÁN 听灯笼 — tro luyen NGHE mua Tet (trang /game, Sân chơi chữ Hán)
   ------------------------------------------------------------------
   Day den long treo ngang troi dem, 4 chiec den moi chiec ghi mot tu (chu Han). May DOC mot tu
   (khong hien chu, khong hien nghia); em cham chiec den co dung tu vua nghe -> den sang ruc,
   them vao chuoi den da thap. Nghe lai bao nhieu lan cung duoc (khong nghe lai lan nao +5).
   Sai: den lac, mat 1 tim, den dung sang vien. 3 tim. Moi van toi da 12 tu, KHONG lap tu.
   May khong doc duoc tieng Trung (khong co giong zh / loi): hien NGHIA tieng Viet thay cho
   tieng doc, khong tru diem (cung cach tro-nha-noel-cay.js).
   Chi hien trong mua Tet (xem tro-nha-tet.js) hoac khi them ?tet=1. Khong hien pinyin.
   Muc do (2026-12-27, T.muc): tim = T.timMuc(3) (Dễ 4 · Vừa 3 · Khó 2); Dễ 3 den. Moi tu co gio = T.gio(12, 5):
     Dễ 16→12 · Vừa 12→10 · Khó 8→7 giay; het gio = sai. Den dung dua nhanh dan theo T.heSo() (3.6 giay / heSo).
   🎆 Phao hoa: cu 5 den dung lien tiep — phao hoa no tren troi, duoc them 1 tim (tim day thi +20 diem).
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha, G = window.TetGame;
  if (!T || !G || !G.trongMua()) return;

  var KEY = 'tet-den';
  var TIM = 3, SO_TU = 12, SO_DEN = 4, GIO_NGHE = 12, MOC_PHAO = 5;
  var MAU = ['#c8372d', '#d9572b', '#b8304f', '#c8372d'];

  function svgDen(mau) {
    return '<svg class="tgd-den-h" viewBox="0 0 80 118" aria-hidden="true">' +
      '<path d="M40 0v10" stroke="#2b1d3a" stroke-width="3"/>' +
      '<rect x="24" y="9" width="32" height="10" rx="3" fill="#f6c24a" stroke="#2b1d3a" stroke-width="3"/>' +
      '<ellipse class="tgd-than" cx="40" cy="52" rx="36" ry="34" fill="' + mau + '" stroke="#2b1d3a" stroke-width="3.5"/>' +
      '<path d="M40 18c-16 8-16 60 0 68M40 18c16 8 16 60 0 68M40 18v68" fill="none" stroke="#2b1d3a" stroke-width="2" opacity=".35"/>' +
      '<rect x="24" y="84" width="32" height="10" rx="3" fill="#f6c24a" stroke="#2b1d3a" stroke-width="3"/>' +
      '<path d="M33 94v20M40 94v22M47 94v20" stroke="#f6c24a" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M33 94v20M40 94v22M47 94v20" stroke="#2b1d3a" stroke-width="1" stroke-linecap="round" opacity=".4"/>' +
      '</svg>';
  }

  T.dangKy({
    key: KEY,
    dau: true,
    ten: 'Đèn lồng nghe đoán',
    emoji: '🏮',
    chu: '灯',
    nen: 'linear-gradient(165deg,#1d1640 0%,#4a2350 60%,#c8372d 125%)',
    moTa: '🧧 Mùa Tết! Nghe máy đọc một từ rồi chạm đúng chiếc đèn lồng mang chữ Hán đó để thắp sáng dây đèn đón xuân.',
    canToiThieu: 4,
    mo: function (hop, o) {
      var sk = T.khung(hop, this, { tim: TIM, gio: true });
      var st, canh, nghe, goiY, hangDen, chuoiDen, denDs = [], henDs = [], choi = false, song = true, dh = null;
      var mayKhongNoi = false;
      function hen(fn, ms) { henDs.push(setTimeout(fn, ms)); }
      function tatGio() { if (dh) { dh.dung(); dh = null; } }

      function moi() {
        var timMax = T.timMuc(TIM);
        return { diem: 0, dung: 0, tong: 0, chuoi: 0, chuoiMax: 0, tim: timMax, timMax: timMax, saiDs: [], xong: false,
          hang: G.hangTu(o.vocab, SO_TU), q: null, thap: 0 };
      }

      function dungSan() {
        sk.san.innerHTML = ''; sk.duoi.innerHTML = '';
        canh = T.tao('div', 'tg-canh tgd-canh');
        var sao = T.tao('div', 'tgd-sao');
        for (var i = 0; i < 18; i++) {
          var s = T.tao('i');
          s.style.left = (Math.random() * 100).toFixed(1) + '%';
          s.style.top = (Math.random() * 55).toFixed(1) + '%';
          s.style.animationDelay = (-Math.random() * 3).toFixed(1) + 's';
          sao.appendChild(s);
        }
        canh.appendChild(sao);
        var tren = T.tao('div', 'tgd-tren');
        nghe = T.tao('button', 'tgd-nghe', '<span aria-hidden="true">🔊</span> Nghe lại');
        nghe.type = 'button';
        nghe.addEventListener('click', function () { if (st.q && !st.q.xong) { st.q.lai = true; phat(); } });
        goiY = T.tao('div', 'tgd-goiy');
        goiY.setAttribute('aria-live', 'polite');
        tren.appendChild(nghe); tren.appendChild(goiY);
        canh.appendChild(tren);
        hangDen = T.tao('div', 'tgd-hang');
        hangDen.appendChild(T.tao('span', 'tgd-day', ''));
        denDs = [];
        for (var k = 0; k < SO_DEN; k++) {
          var b = T.tao('button', 'tgd-den');
          b.type = 'button';
          b.style.setProperty('--tre', (k * 0.35).toFixed(2) + 's');
          b.innerHTML = svgDen(MAU[k]) + '<span class="tgd-chu" lang="zh"></span>';
          (function (i) { b.addEventListener('click', function () { chon(i); }); })(k);
          hangDen.appendChild(b);
          denDs.push(b);
        }
        canh.appendChild(hangDen);
        chuoiDen = T.tao('div', 'tgd-chuoi');
        canh.appendChild(chuoiDen);
        sk.san.appendChild(canh);
      }

      function veChuoi() {
        var s = '<span class="tgd-chuoi-nhan">Đèn đã thắp</span><span class="tgd-chuoi-ds">';
        for (var i = 0; i < st.thap; i++) s += '<i></i>';
        chuoiDen.innerHTML = s + '</span><b>' + st.thap + '</b>';
      }

      // batGio (lan doc dau cua luot): goi khi may bat dau phat tieng / biet khong phat duoc — gio chi dem tu luc do
      function phat(batGio) {
        var q = st.q;
        if (!q || !song) return;
        if (mayKhongNoi) { hienNghia(q); if (batGio) batGio(); return; }
        nghe.classList.add('dang');
        G.noi(q.tu.zh, function (ok) {
          if (!song || st.q !== q) return;
          mayKhongNoi = !ok;
          if (!ok) { nghe.classList.remove('dang'); hienNghia(q); }
          if (batGio) batGio();
        }, function () { if (song) nghe.classList.remove('dang'); });
      }
      function hienNghia(q) {
        if (q.nghia) return;
        q.nghia = true;
        goiY.innerHTML = '<small>' + ((window.AmGame && !window.AmGame.docTu()) ? '🔕 Em đang tắt Đọc từ' : '📵 Máy này chưa đọc được tiếng Trung') + ' — em làm theo nghĩa (không bị trừ điểm):</small><b>' + T.esc(q.tu.vn) + '</b>';
        goiY.classList.add('hien');
      }

      function luotMoi() {
        if (st.xong) return;
        tatGio();
        var tu = st.hang.shift();
        if (!tu) { ketThuc(st.tim > 0); return; }
        var lc = G.luaChon(o.vocab, tu, Math.min(SO_DEN, T.muc().lua)); // Dễ: 3 den
        // den dua nhanh dan theo he so toc do (muc do + bac)
        var dua = (3.6 / T.heSo()).toFixed(2) + 's';
        if (canh.style.getPropertyValue('--dua') !== dua) canh.style.setProperty('--dua', dua); // chi doi khi len bac (khoi giat)
        st.q = { tu: tu, lua: lc.lua, dung: lc.dung, xong: false, lai: false, nghia: false };
        goiY.innerHTML = ''; goiY.classList.remove('hien');
        denDs.forEach(function (d, i) {
          var v = lc.lua[i];
          d.classList.remove('sang', 'sai', 'mo');
          d.disabled = !v;
          d.style.visibility = v ? '' : 'hidden';
          var c = d.querySelector('.tgd-chu');
          c.textContent = v ? v.zh : '';
          c.className = 'tgd-chu dai-' + (v ? Math.min(4, v.zh.length) : 1);
          d.setAttribute('aria-label', v ? v.zh : '');
        });
        sk.deBai('<span class="tg-de">🏮 Nghe rồi chạm chiếc đèn có <b>đúng từ vừa nghe</b> · còn ' + (st.hang.length + 1) + ' từ</span>');
        var q = st.q;
        sk.gio(T.gio(GIO_NGHE, 5));
        hen(function () {
          if (!choi || st.q !== q || q.xong) return;
          phat(function () {
            if (q.gioBat || !choi || st.q !== q || q.xong) return;
            q.gioBat = true;
            tatGio();
            dh = G.dongHo(T.gio(GIO_NGHE, 5), function (n) { sk.gio(Math.max(0, n)); }, function () {
              dh = null;
              if (!choi || st.q !== q || q.xong || st.xong) return;
              q.xong = true;
              st.tong++;
              sai(q, -1);
            });
          });
        }, 350);
      }

      function chon(i) {
        var q = st.q;
        if (!choi || !q || q.xong || st.xong) return;
        q.xong = true;
        tatGio();
        st.tong++;
        var d = denDs[i];
        if (i === q.dung) {
          st.dung++; st.chuoi++; st.chuoiMax = Math.max(st.chuoiMax, st.chuoi); st.thap++;
          var nhan = Math.min(4, 1 + Math.floor(st.chuoi / 3)), them = 10 * nhan + (q.lai || q.nghia ? 0 : 5);
          st.diem += them;
          T.keuDung(false, q.tu);
          d.classList.add('sang');
          var p = G.tam(canh, d);
          G.bung(canh, p.x, p.y, 10, 'tron');
          sk.bay(q.tu.vn + ' · +' + them + (nhan > 1 ? ' ×' + nhan : ''), 'dung');
          if (st.chuoi % MOC_PHAO === 0) phaoHoa();
          sk.diem(st.diem);
          veChuoi();
          hen(luotMoi, 1100);
        } else {
          sai(q, i);
        }
      }
      // Chon sai (i) hoac het gio (i = -1): mat 1 tim, den dung sang vien, doc lai tu
      function sai(q, i) {
        tatGio();
        st.chuoi = 0; st.tim--;
        sk.tim(st.tim, st.timMax);
        T.keuSai(q.tu); T.rung(120);
        if (denDs[i]) denDs[i].classList.add('sai');
        if (denDs[q.dung]) denDs[q.dung].classList.add('mo');
        if (st.saiDs.every(function (v) { return v.zh !== q.tu.zh; })) st.saiDs.push(q.tu);
        sk.bay((i < 0 ? '⏰ Hết giờ · ' : '') + q.tu.zh + ' = ' + q.tu.vn, 'sai');
        T.doc(q.tu.zh);
        if (st.tim <= 0) { ketThuc(false); return; }
        hen(luotMoi, 1700);
      }
      // 🎆 Phao hoa: cu MOC_PHAO den dung lien tiep — them 1 tim (tim day thi +20 diem)
      function phaoHoa() {
        var w = canh.clientWidth || 320;
        [0.2, 0.5, 0.8].forEach(function (x, k) {
          hen(function () { G.bung(canh, w * x, 50 + (k % 2) * 30, 16, 'tron'); }, k * 180);
        });
        T.keu(880, 0.12, 'triangle'); T.keu(1320, 0.16, 'triangle', 0.12);
        canh.classList.remove('phao-hoa'); void canh.offsetWidth; canh.classList.add('phao-hoa');
        if (st.tim < st.timMax) {
          st.tim++;
          sk.tim(st.tim, st.timMax);
          hen(function () { sk.bay('🎆 Pháo hoa! +1 tim', 'vang'); }, 350);
        } else {
          st.diem += 20;
          hen(function () { sk.bay('🎆 Pháo hoa! +20 điểm', 'vang'); }, 350);
        }
      }

      function batDau() {
        tatGio();
        st = moi();
        sk.diem(0); sk.tim(st.tim, st.timMax);
        dungSan();
        veChuoi();
        choi = true;
        luotMoi();
      }
      function ketThuc(thang) {
        if (st.xong) return;
        st.xong = true;
        tatGio();
        hen(function () {
          choi = false;
          T.ketQua(sk, KEY, { diem: st.diem, dung: st.dung, tong: st.tong, chuoi: st.chuoiMax, thang: thang, saiDs: st.saiDs,
            loi: thang ? 'Cả dây đèn đã sáng rực! 元宵节快乐！' : null }, function () { batDau(); });
        }, 900);
      }
      T.manMoi(sk, {
        ic: '🏮', ten: 'Đèn lồng nghe đoán 听灯笼',
        luat: 'Máy sẽ <b>đọc một từ</b> tiếng Trung — không hiện chữ, không hiện nghĩa. Dây đèn có <b>4 chiếc đèn lồng</b>, mỗi chiếc ghi một từ. ' +
          'Chạm đúng chiếc đèn có từ em vừa nghe để thắp sáng nó! Bấm <b>🔊 Nghe lại</b> bao nhiêu lần cũng được (không nghe lại lần nào được thêm điểm). ' +
          'Mỗi từ có <b>giờ đếm ngược</b> — sai hoặc hết giờ mất 1 tim; càng đúng đèn càng đung đưa nhanh! ' +
          'Đúng liền <b>5 đèn</b> thì <b>🎆 pháo hoa</b> nổ, được thêm 1 tim. Thắp hết các đèn là thắng. Nhớ bật loa nhé!',
        nut: 'Thắp đèn ▶'
      }, batDau);
      return {
        dung: function () { choi = false; song = false; tatGio(); henDs.forEach(clearTimeout); G.im(); }
      };
    }
  });
})();
