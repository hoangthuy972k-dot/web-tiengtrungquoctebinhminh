/* ══════════════════════════════════════════════════════════════════
   🍃 GÓI BÁNH CHƯNG 包粽子 — tro choi mua Tet (trang /game, Sân chơi chữ Hán)
   ------------------------------------------------------------------
   Khuon la dong o giua co 2–4 o trong (= so chu cua tu). Tam giay do ghi NGHIA tieng Viet.
   Trong nong (mam tre) ben duoi co cac vien "nep" ghi tung CHU HAN: chu cua tu do (xao tron)
   + 2 chu nhieu lay tu cac tu khac trong bai. Em cham lan luot tung chu theo DUNG THU TU de xep
   vao khuon; cham o da xep de go ra. Du o thi tu kiem tra:
     - Dung: la gap lai, buoc lat, banh vao noi (+10 × chuoi, toi ×4; khong go chu nao +5), doc tu
     - Sai: khuon lac, hien thu tu dung, mat 1 tim (3 tim)
   Chi dung tu co 2–4 chu Han; moi van toi da 10 tu, KHONG lap tu. Goi het la thang.
   Muc do (2026-12-27, T.muc): tim = T.timMuc(3) (Dễ 4 · Vừa 3 · Khó 2). Chu lac: Dễ 1 · Vừa 2 (tu bac 3: 3) · Khó 3.
     Bep lua moi banh = T.gio(6 + 3 × so chu, 6): tu 2 chu Dễ 16 · Vừa 12→10 · Khó 8→7 giay; het gio = sai.
   ⭐ Banh chung vang: van tu 5 banh co 1 banh vang (tu 8 banh: 2), khong roi vao 2 banh dau — goi dung ×2 diem,
     banh vang nam rieng trong noi.
   Chi hien trong mua Tet (xem tro-nha-tet.js) hoac khi them ?tet=1. Khong hien pinyin.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha, G = window.TetGame;
  if (!T || !G || !G.trongMua()) return;

  var KEY = 'tet-banh';
  var TIM = 3, SO_BANH = 10, TOI_THIEU = 3;
  var HAN = /^[㐀-鿿]{2,4}$/;

  function chuCua(zh) { return Array.from ? Array.from(zh) : zh.split(''); }

  function svgBanh(vang) {
    return '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="5" width="30" height="30" rx="4" fill="' + (vang ? '#e9b949' : '#3f8f4f') + '" stroke="#2b1d3a" stroke-width="3"/>' +
      '<path d="M5 15h30M5 25h30M15 5v30M25 5v30" stroke="' + (vang ? '#c8372d' : '#f3e2b3') + '" stroke-width="2.6"/></svg>';
  }
  // So chu lac trong mam theo muc do (Vừa: tu bac 3 them 1 chu)
  function soNhieu() {
    var m = T.muc().id;
    return m === 'de' ? 1 : m === 'kho' ? 3 : (T.bac() >= 3 ? 3 : 2);
  }
  // Chon vi tri banh vang trong van (khong roi vao 2 banh dau)
  function viTriVang(n) {
    var ra = {};
    if (n < 5) return ra;
    var can = n >= 8 ? 2 : 1, thu = 0;
    while (Object.keys(ra).length < can && thu++ < 30) ra[2 + Math.floor(Math.random() * (n - 2))] = 1;
    return ra;
  }

  T.dangKy({
    key: KEY,
    dau: true,
    ten: 'Gói bánh chưng',
    emoji: '🍃',
    chu: '粽',
    nen: 'linear-gradient(165deg,#2f6b3f 0%,#5f9f4f 60%,#f6c24a 125%)',
    moTa: '🧧 Mùa Tết! Đọc nghĩa trên giấy đỏ, nhặt từng chữ Hán trong mâm theo đúng thứ tự xếp vào khuôn lá dong để gói bánh chưng.',
    canToiThieu: 4,
    mo: function (hop, o) {
      var sk = T.khung(hop, this, { tim: TIM, gio: true });
      var nguon = o.vocab.filter(function (v) { return HAN.test(v.zh); });
      if (nguon.length < TOI_THIEU) {
        sk.san.innerHTML = '<p class="tn-thieu">Các bài đã chọn mới có ' + nguon.length + ' từ có từ 2 chữ Hán trở lên — trò “Gói bánh chưng” cần ít nhất ' +
          TOI_THIEU + ' từ như vậy. Chọn thêm bài rồi chơi lại nhé.</p>';
        return { dung: function () { } };
      }
      var st, canh, giay, khuon, nong, noi, dh = null, henDs = [], choi = false;
      function hen(fn, ms) { henDs.push(setTimeout(fn, ms)); }
      function tatGio() { if (dh) { dh.dung(); dh = null; } }

      function moi() {
        var timMax = T.timMuc(TIM);
        return { diem: 0, dung: 0, tong: 0, chuoi: 0, chuoiMax: 0, tim: timMax, timMax: timMax, saiDs: [], xong: false,
          hang: G.hangTu(nguon, SO_BANH), q: null, banh: 0, soBanh: 0, luot: 0, vang: {}, noiDs: [] };
      }

      function dungSan() {
        sk.san.innerHTML = ''; sk.duoi.innerHTML = '';
        canh = T.tao('div', 'tg-canh tgb-canh');
        giay = T.tao('div', 'tgb-giay', '<span>Nghĩa</span><b></b>');
        canh.appendChild(giay);
        khuon = T.tao('div', 'tgb-khuon');
        canh.appendChild(khuon);
        nong = T.tao('div', 'tgb-nong');
        canh.appendChild(nong);
        noi = T.tao('div', 'tgb-noi');
        canh.appendChild(noi);
        sk.san.appendChild(canh);
      }
      function veNoi() {
        var s = '<span class="tgb-noi-nhan">Nồi bánh</span><span class="tgb-noi-ds">';
        for (var i = 0; i < st.noiDs.length; i++) s += '<i>' + svgBanh(st.noiDs[i]) + '</i>';
        noi.innerHTML = s + '</span><b>' + st.banh + '/' + st.soBanh + '</b>';
      }

      // Chu nhieu: lay tu cac tu "gan giong" truoc, khong trung chu nao cua tu dung, khong trung nhau
      function chuNhieu(tu) {
        var co = {}, ra = [], can = soNhieu();
        chuCua(tu.zh).forEach(function (c) { co[c] = 1; });
        var ds = T.nhieu(o.vocab, tu, o.vocab.length);
        for (var i = 0; i < ds.length && ra.length < can; i++) {
          var cs = T.tron(chuCua(ds[i].zh).filter(function (c) { return /[㐀-鿿]/.test(c) && !co[c]; }));
          if (cs.length) { co[cs[0]] = 1; ra.push(cs[0]); }
        }
        return ra;
      }

      function luotMoi() {
        if (st.xong) return;
        tatGio();
        var tu = st.hang.shift();
        if (!tu) { ketThuc(st.tim > 0); return; }
        var chu = chuCua(tu.zh);
        var vien = chu.map(function (c, i) { return { c: c, id: 'd' + i }; })
          .concat(chuNhieu(tu).map(function (c, i) { return { c: c, id: 'n' + i }; }));
        var vang = !!st.vang[st.luot++];
        st.q = { tu: tu, chu: chu, vien: T.tron(vien), xep: [], go: false, xong: false, vang: vang };
        giay.querySelector('b').textContent = tu.vn;
        khuon.className = 'tgb-khuon' + (vang ? ' vang' : '');
        khuon.innerHTML = '<span class="tgb-la" aria-hidden="true"></span>' + chu.map(function (c, i) {
          return '<button type="button" class="tgb-o" data-o="' + i + '" aria-label="Ô ' + (i + 1) + ' trống"></button>';
        }).join('') + '<span class="tgb-lat" aria-hidden="true"></span>';
        Array.prototype.forEach.call(khuon.querySelectorAll('.tgb-o'), function (b) {
          b.addEventListener('click', function () { goRa(+b.getAttribute('data-o')); });
        });
        nong.innerHTML = '';
        st.q.vien.forEach(function (v) {
          var b = T.tao('button', 'tgb-vien');
          b.type = 'button'; b.lang = 'zh';
          b.textContent = v.c;
          b.setAttribute('data-id', v.id);
          b.addEventListener('click', function () { xep(v, b); });
          nong.appendChild(b);
        });
        veNoi();
        sk.deBai(vang ? '<span class="tg-de">⭐ <b>Bánh chưng vàng!</b> Gói đúng được <b>×2 điểm</b></span>'
          : '<span class="tg-de">🍃 Nhặt chữ trong mâm theo <b>đúng thứ tự</b> để gói từ có nghĩa trên giấy đỏ</span>');
        if (vang) sk.bay('⭐ Bánh chưng vàng ×2', 'vang');
        // bep lua: het gio ma chua gói xong = sai
        var q = st.q;
        dh = G.dongHo(T.gio(6 + 3 * chu.length, 6), function (n) { sk.gio(Math.max(0, n)); }, function () {
          dh = null;
          if (!choi || st.q !== q || q.xong) return;
          q.xong = true;
          st.tong++;
          sai(q, true);
        });
      }

      function veKhuon() {
        var q = st.q;
        Array.prototype.forEach.call(khuon.querySelectorAll('.tgb-o'), function (b, i) {
          var v = q.xep[i];
          b.textContent = v ? v.c : '';
          b.classList.toggle('co', !!v);
          b.setAttribute('aria-label', v ? 'Ô ' + (i + 1) + ': ' + v.c + ' — chạm để gỡ' : 'Ô ' + (i + 1) + ' trống');
        });
      }
      function xep(v, b) {
        var q = st.q;
        if (!choi || !q || q.xong || b.disabled) return;
        var oTrong = -1;
        for (var i = 0; i < q.chu.length; i++) if (!q.xep[i]) { oTrong = i; break; }
        if (oTrong < 0) return;
        q.xep[oTrong] = v;
        b.disabled = true; b.classList.add('da');
        T.keu(520 + oTrong * 90, 0.07);
        veKhuon();
        if (q.xep.filter(Boolean).length === q.chu.length) { q.cho = true; tatGio(); hen(kiemTra, 260); } // cho: dang kiem tra, khong go nua
      }
      function goRa(i) {
        var q = st.q;
        if (!choi || !q || q.xong || q.cho || !q.xep[i]) return;
        var v = q.xep[i];
        q.xep[i] = null; q.go = true;
        var b = nong.querySelector('[data-id="' + v.id + '"]');
        if (b) { b.disabled = false; b.classList.remove('da'); }
        veKhuon();
      }

      function kiemTra() {
        var q = st.q;
        if (!q || q.xong) return;
        q.xong = true;
        st.tong++;
        var ghep = q.xep.map(function (v) { return v.c; }).join('');
        if (ghep === q.tu.zh) {
          st.dung++; st.chuoi++; st.chuoiMax = Math.max(st.chuoiMax, st.chuoi); st.banh++;
          st.noiDs.push(q.vang);
          var nhan = Math.min(4, 1 + Math.floor(st.chuoi / 3)), them = (10 * nhan + (q.go ? 0 : 5)) * (q.vang ? 2 : 1);
          st.diem += them;
          sk.diem(st.diem);
          T.keuDung(false, q.tu); T.doc(q.tu.zh);
          khuon.classList.add('goi');
          var p = G.tam(canh, khuon);
          G.bung(canh, p.x, p.y, q.vang ? 22 : 10, q.vang ? '' : 'la');
          sk.bay('+' + them + (q.vang ? ' ⭐×2' : nhan > 1 ? ' ×' + nhan : ''), q.vang ? 'vang' : 'dung');
          hen(function () { khuon.classList.add('vao-noi'); }, 650);
          hen(function () { veNoi(); luotMoi(); }, 1250);
        } else {
          sai(q, false);
        }
      }
      // Goi sai hoac het gio (hetGio): mat 1 tim, hien thu tu dung ngay tren khuon
      function sai(q, hetGio) {
        st.chuoi = 0; st.tim--;
        sk.tim(st.tim, st.timMax);
        T.keuSai(q.tu); T.rung(120);
        khuon.classList.add('sai');
        if (st.saiDs.every(function (v) { return v.zh !== q.tu.zh; })) st.saiDs.push(q.tu);
        Array.prototype.forEach.call(khuon.querySelectorAll('.tgb-o'), function (b, i) {
          var dung = q.xep[i] && q.xep[i].c === q.chu[i];
          b.textContent = q.chu[i];
          b.classList.add(dung ? 'dung' : 'sua');
        });
        Array.prototype.forEach.call(nong.querySelectorAll('.tgb-vien'), function (b) { b.disabled = true; });
        sk.bay((hetGio ? '⏰ Hết giờ · ' : '') + q.tu.zh + ' = ' + q.tu.vn, 'sai');
        if (st.tim <= 0) { ketThuc(false); return; }
        hen(function () { veNoi(); luotMoi(); }, 1900);
      }

      function batDau() {
        tatGio();
        st = moi();
        st.soBanh = st.hang.length;
        st.vang = viTriVang(st.soBanh);
        sk.diem(0); sk.tim(st.tim, st.timMax);
        dungSan();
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
            loi: thang ? 'Nồi bánh chưng đã đầy! 过年好！ Ăn Tết vui vẻ!' : null }, function () { batDau(); });
        }, 900);
      }
      T.manMoi(sk, {
        ic: '🍃', ten: 'Gói bánh chưng 包粽子',
        luat: 'Giấy đỏ ghi <b>nghĩa tiếng Việt</b> của một từ. Trong mâm có các viên nếp ghi <b>từng chữ Hán</b> — có cả chữ lạc vào! ' +
          'Chạm lần lượt các chữ theo <b>đúng thứ tự</b> để xếp vào khuôn lá dong (chạm ô đã xếp để gỡ ra). Đủ ô là gói bánh: đúng thì bánh vào nồi, ' +
          'sai hoặc để <b>bếp lửa hết giờ</b> mất 1 tim. Không gỡ chữ nào được thêm điểm. ' +
          'Gặp <b>⭐ bánh chưng vàng</b> thì gói đúng được ×2 điểm! Gói hết các bánh là thắng!',
        nut: 'Bắt đầu gói ▶'
      }, batDau);
      return {
        dung: function () { choi = false; tatGio(); henDs.forEach(clearTimeout); }
      };
    }
  });
})();
