/* ══════════════════════════════════════════════════════════════════
   🧨 ĐỐT PHÁO CHỮ 放鞭炮 — tro choi mua Tet (trang /game, Sân chơi chữ Hán)
   ------------------------------------------------------------------
   Tren sao tre treo 4 day phao, moi day deo the do ghi mot tu (chu Han). Tam bang ben tren
   ghi NGHIA tieng Viet, ngoi chay dan. Em cham dung day phao co tu mang nghia do truoc khi
   ngoi chay het -> day phao no tung xac giay do, doc chu Han.
   Cham sai / ngoi chay het: mat 1 tim, day dung sang len. 3 tim.
   Moi van toi da 12 tu, KHONG lap tu; dot het cac tu la thang. Diem: 10 × chuoi (toi ×4) + nhanh +5.
   Muc do (2026-12-27, T.muc): tim = T.timMuc(3) (Dễ 4 · Vừa 3 · Khó 2); Dễ 3 day phao. Ngoi moi luot = T.gio(9, 4):
     Dễ 12→9 giay · Vừa 9→7 · Khó 6→5 (ngan dan theo T.bac, moi 4 cau dung).
   🎆 Giao thua: 3 day cuoi van (van tu 6 tu) — ngoi ngan hon 20%, dot dung duoc ×2 diem, xac phao bung to.
   Chi hien trong mua Tet (xem tro-nha-tet.js) hoac khi them ?tet=1. Khong hien pinyin.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha, G = window.TetGame;
  if (!T || !G || !G.trongMua()) return;

  var KEY = 'tet-phao';
  var TIM = 3, SO_TU = 12, SO_DAY = 4;
  var GIO_DAU = 9, GIO_MIN = 4; // giay moi luot (T.gio doi theo muc do + bac), ngan dan
  var SO_GIAO_THUA = 3;         // so day cuoi van la "giao thua" (×2 diem)

  function svgDay(soPhao) {
    var s = '<svg class="tgp-day-h" viewBox="0 0 60 ' + (14 + soPhao * 22) + '" aria-hidden="true">' +
      '<path d="M30 0V' + (10 + soPhao * 22) + '" stroke="#2b1d3a" stroke-width="3"/>';
    for (var i = 0; i < soPhao; i++) {
      var y = 8 + i * 22, lech = i % 2 ? 4 : -4;
      s += '<g transform="translate(' + (30 + lech) + ' ' + y + ') rotate(' + (i % 2 ? 14 : -14) + ')">' +
        '<rect x="-9" y="0" width="18" height="19" rx="4" fill="#c8372d" stroke="#2b1d3a" stroke-width="2.6"/>' +
        '<path d="M-8 5h16M-8 14h16" stroke="#f6c24a" stroke-width="2.4"/>' +
        '<path d="M0 19v4" stroke="#2b1d3a" stroke-width="2"/></g>';
    }
    return s + '</svg>';
  }

  T.dangKy({
    key: KEY,
    dau: true,
    ten: 'Đốt pháo chữ',
    emoji: '🧨',
    chu: '炮',
    nen: 'linear-gradient(165deg,#7a1f2b 0%,#c8372d 60%,#f39a4a 120%)',
    moTa: '🧧 Mùa Tết! Bốn dây pháo treo chữ Hán — đọc nghĩa trên tấm băng, chạm đúng dây pháo trước khi ngòi cháy hết để đốt pháo mừng xuân.',
    canToiThieu: 4,
    mo: function (hop, o) {
      var sk = T.khung(hop, this, { tim: TIM });
      var st, canh, bang, ngoi, sao, dayDs = [], raf = 0, truoc = 0, choi = false, tamDung = false, henDs = [];
      function hen(fn, ms) { henDs.push(setTimeout(fn, ms)); }

      function moi() {
        var timMax = T.timMuc(TIM), hang = G.hangTu(o.vocab, SO_TU);
        return { diem: 0, dung: 0, tong: 0, chuoi: 0, chuoiMax: 0, tim: timMax, timMax: timMax, saiDs: [], xong: false,
          hang: hang, soTu: hang.length, q: null, con: 0, gio: GIO_DAU, daChon: false, baoGT: false };
      }

      function dungSan() {
        sk.san.innerHTML = ''; sk.duoi.innerHTML = '';
        canh = T.tao('div', 'tg-canh tgp-canh');
        canh.appendChild(T.tao('div', 'tgp-may', '<i></i><i></i><i></i>'));
        bang = T.tao('div', 'tgp-bang');
        bang.innerHTML = '<span class="tgp-bang-nhan">Nghĩa</span><b class="tgp-bang-chu"></b>' +
          '<span class="tgp-ngoi" aria-hidden="true"><i></i><em></em></span>';
        ngoi = bang.querySelector('.tgp-ngoi i');
        sao = bang.querySelector('.tgp-ngoi em');
        canh.appendChild(bang);
        canh.appendChild(T.tao('div', 'tgp-sao-tre'));
        var hang = T.tao('div', 'tgp-hang');
        dayDs = [];
        for (var k = 0; k < SO_DAY; k++) {
          var b = T.tao('button', 'tgp-day');
          b.type = 'button';
          b.innerHTML = svgDay(6 + (k % 2)) + '<span class="tgp-the" lang="zh"></span>';
          (function (i) { b.addEventListener('click', function () { chon(i); }); })(k);
          hang.appendChild(b);
          dayDs.push(b);
        }
        canh.appendChild(hang);
        sk.san.appendChild(canh);
      }

      function luotMoi() {
        if (st.xong) return;
        var tu = st.hang.shift();
        if (!tu) { ketThuc(st.tim > 0); return; }
        var lc = G.luaChon(o.vocab, tu, Math.min(SO_DAY, T.muc().lua)); // Dễ: 3 day
        // giao thua: SO_GIAO_THUA day cuoi (van du dai) — ngoi ngan hon, ×2 diem
        var gt = st.soTu >= 6 && st.hang.length < SO_GIAO_THUA;
        st.q = { tu: tu, lua: lc.lua, dung: lc.dung, gt: gt };
        st.gio = T.gio(GIO_DAU, GIO_MIN);
        if (gt) st.gio = Math.max(GIO_MIN, Math.round(st.gio * 0.8));
        st.con = st.gio; st.daChon = false;
        bang.querySelector('.tgp-bang-chu').textContent = tu.vn;
        bang.classList.remove('het');
        var dua = (3.2 / T.heSo()).toFixed(2) + 's'; // day phao dua nhanh dan (muc do + bac); chi doi khi len bac
        if (canh.style.getPropertyValue('--dua') !== dua) canh.style.setProperty('--dua', dua);
        bang.classList.toggle('giao', gt);
        canh.classList.toggle('giao', gt);
        if (gt && !st.baoGT) { st.baoGT = true; sk.bay('🎆 Giao thừa! ×2 điểm', 'vang'); }
        dayDs.forEach(function (d, i) {
          var v = lc.lua[i];
          d.classList.remove('no', 'sai', 'mo', 'roi');
          d.disabled = !v;
          d.querySelector('.tgp-the').textContent = v ? v.zh : '';
          d.setAttribute('aria-label', v ? v.zh : '');
          d.style.visibility = v ? '' : 'hidden';
        });
        sk.deBai(gt ? '<span class="tg-de">🎆 <b>Giao thừa!</b> Đốt đúng được <b>×2 điểm</b> · còn ' + (st.hang.length + 1) + ' dây</span>'
          : '<span class="tg-de">🧨 Chạm dây pháo có chữ mang <b>nghĩa trên tấm băng</b> · còn ' + (st.hang.length + 1) + ' dây</span>');
      }

      function chon(i) {
        if (!choi || !st.q || st.daChon || st.xong) return;
        st.daChon = true;
        var q = st.q, dung = i === q.dung, d = dayDs[i];
        st.tong++;
        if (dung) {
          st.dung++; st.chuoi++; st.chuoiMax = Math.max(st.chuoiMax, st.chuoi);
          var nhan = Math.min(4, 1 + Math.floor(st.chuoi / 3));
          var nhanh = st.con > st.gio * 0.5 ? 5 : 0;
          var them = (10 * nhan + nhanh) * (q.gt ? 2 : 1);
          st.diem += them;
          sk.diem(st.diem);
          T.keuDung(false, q.tu); T.doc(q.tu.zh);
          d.classList.add('no');
          var p = G.tam(canh, d);
          G.bung(canh, p.x, p.y - 20, q.gt ? 30 : 18);
          if (q.gt) G.bung(canh, p.x, Math.max(30, p.y - 120), 16, 'tron'); // phao hoa tren troi
          sk.bay('噼啪! +' + them + (q.gt ? ' 🎆×2' : nhan > 1 ? ' ×' + nhan : ''), q.gt ? 'vang' : 'dung');
          hen(luotMoi, 850);
        } else {
          d.classList.add('sai');
          saiMot(q);
          if (!st.xong) hen(luotMoi, 1300);
        }
      }

      function saiMot(q) {
        st.chuoi = 0; st.tim--;
        sk.tim(st.tim, st.timMax);
        T.keuSai(q.tu); T.rung(120);
        if (dayDs[q.dung]) dayDs[q.dung].classList.add('mo');
        if (st.saiDs.every(function (v) { return v.zh !== q.tu.zh; })) st.saiDs.push(q.tu);
        sk.bay(q.tu.zh + ' = ' + q.tu.vn, 'sai');
        if (st.tim <= 0) ketThuc(false);
      }

      function vong(t) {
        if (!choi) return;
        raf = requestAnimationFrame(vong);
        if (tamDung) { truoc = t; return; }
        var dt = truoc ? Math.min(0.05, (t - truoc) / 1000) : 0;
        truoc = t;
        if (!st.q || st.daChon) return;
        st.con -= dt;
        var pt = Math.max(0, st.con / st.gio);
        ngoi.style.transform = 'scaleX(' + pt.toFixed(3) + ')';
        sao.style.left = (pt * 100).toFixed(1) + '%';
        bang.classList.toggle('gap', pt < 0.3);
        if (st.con <= 0) { // ngoi chay het
          st.daChon = true; st.tong++;
          bang.classList.add('het');
          saiMot(st.q);
          if (!st.xong) hen(luotMoi, 1300);
        }
      }

      function batDau() {
        st = moi();
        sk.diem(0); sk.tim(st.tim, st.timMax);
        dungSan();
        choi = true; truoc = 0;
        luotMoi();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(vong);
      }
      function ketThuc(thang) {
        if (st.xong) return;
        st.xong = true;
        hen(function () {
          choi = false;
          cancelAnimationFrame(raf);
          T.ketQua(sk, KEY, { diem: st.diem, dung: st.dung, tong: st.tong, chuoi: st.chuoiMax, thang: thang, saiDs: st.saiDs,
            loi: thang ? 'Pháo nổ giòn giã! 新年快乐！ Chúc mừng năm mới!' : null }, function () { batDau(); });
        }, 900);
      }
      T.manMoi(sk, {
        ic: '🧨', ten: 'Đốt pháo chữ 放鞭炮',
        luat: 'Trên sào tre có <b>4 dây pháo</b>, mỗi dây đeo một thẻ <b>chữ Hán</b>. Tấm băng phía trên ghi <b>nghĩa tiếng Việt</b> và có ngòi đang cháy dần. ' +
          'Chạm đúng dây pháo mang nghĩa đó trước khi ngòi cháy hết! Đúng liên tiếp được nhân điểm tới <b>×4</b>, chạm nhanh được thêm điểm. ' +
          'Sai hoặc để ngòi cháy hết mất 1 tim. Càng đốt đúng, ngòi càng ngắn! ' +
          '<b>🎆 Giao thừa:</b> 3 dây cuối ngòi ngắn hơn nhưng đốt đúng được <b>×2 điểm</b>. Đốt hết các dây pháo là thắng. 新年快乐！',
        nut: 'Châm ngòi ▶'
      }, batDau);
      function anTab() { tamDung = document.hidden; }
      document.addEventListener('visibilitychange', anTab);
      return {
        dung: function () {
          choi = false;
          cancelAnimationFrame(raf);
          henDs.forEach(clearTimeout);
          document.removeEventListener('visibilitychange', anTab);
        }
      };
    }
  });
})();
