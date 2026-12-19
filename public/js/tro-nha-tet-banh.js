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
   Chi hien trong mua Tet (xem tro-nha-tet.js) hoac khi them ?tet=1. Khong hien pinyin.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha, G = window.TetGame;
  if (!T || !G || !G.trongMua()) return;

  var KEY = 'tet-banh';
  var TIM = 3, SO_BANH = 10, SO_NHIEU = 2, TOI_THIEU = 3;
  var HAN = /^[㐀-鿿]{2,4}$/;

  function chuCua(zh) { return Array.from ? Array.from(zh) : zh.split(''); }

  var SVG_BANH =
    '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="5" width="30" height="30" rx="4" fill="#3f8f4f" stroke="#2b1d3a" stroke-width="3"/>' +
    '<path d="M5 15h30M5 25h30M15 5v30M25 5v30" stroke="#f3e2b3" stroke-width="2.6"/></svg>';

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
      var sk = T.khung(hop, this, { tim: TIM });
      var nguon = o.vocab.filter(function (v) { return HAN.test(v.zh); });
      if (nguon.length < TOI_THIEU) {
        sk.san.innerHTML = '<p class="tn-thieu">Các bài đã chọn mới có ' + nguon.length + ' từ có từ 2 chữ Hán trở lên — trò “Gói bánh chưng” cần ít nhất ' +
          TOI_THIEU + ' từ như vậy. Chọn thêm bài rồi chơi lại nhé.</p>';
        return { dung: function () { } };
      }
      var st, canh, giay, khuon, nong, noi, henDs = [], choi = false;
      function hen(fn, ms) { henDs.push(setTimeout(fn, ms)); }

      function moi() {
        return { diem: 0, dung: 0, tong: 0, chuoi: 0, chuoiMax: 0, tim: TIM, saiDs: [], xong: false,
          hang: G.hangTu(nguon, SO_BANH), q: null, banh: 0, soBanh: 0 };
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
        for (var i = 0; i < st.banh; i++) s += '<i>' + SVG_BANH + '</i>';
        noi.innerHTML = s + '</span><b>' + st.banh + '/' + st.soBanh + '</b>';
      }

      // Chu nhieu: lay tu cac tu "gan giong" truoc, khong trung chu nao cua tu dung, khong trung nhau
      function chuNhieu(tu) {
        var co = {}, ra = [];
        chuCua(tu.zh).forEach(function (c) { co[c] = 1; });
        var ds = T.nhieu(o.vocab, tu, o.vocab.length);
        for (var i = 0; i < ds.length && ra.length < SO_NHIEU; i++) {
          var cs = T.tron(chuCua(ds[i].zh).filter(function (c) { return /[㐀-鿿]/.test(c) && !co[c]; }));
          if (cs.length) { co[cs[0]] = 1; ra.push(cs[0]); }
        }
        return ra;
      }

      function luotMoi() {
        if (st.xong) return;
        var tu = st.hang.shift();
        if (!tu) { ketThuc(st.tim > 0); return; }
        var chu = chuCua(tu.zh);
        var vien = chu.map(function (c, i) { return { c: c, id: 'd' + i }; })
          .concat(chuNhieu(tu).map(function (c, i) { return { c: c, id: 'n' + i }; }));
        st.q = { tu: tu, chu: chu, vien: T.tron(vien), xep: [], go: false, xong: false };
        giay.querySelector('b').textContent = tu.vn;
        khuon.className = 'tgb-khuon';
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
        sk.deBai('<span class="tg-de">🍃 Nhặt chữ trong mâm theo <b>đúng thứ tự</b> để gói từ có nghĩa trên giấy đỏ</span>');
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
        if (q.xep.filter(Boolean).length === q.chu.length) hen(kiemTra, 260);
      }
      function goRa(i) {
        var q = st.q;
        if (!choi || !q || q.xong || !q.xep[i]) return;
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
          var nhan = Math.min(4, 1 + Math.floor(st.chuoi / 3)), them = 10 * nhan + (q.go ? 0 : 5);
          st.diem += them;
          sk.diem(st.diem);
          T.keuDung(false, q.tu); T.doc(q.tu.zh);
          khuon.classList.add('goi');
          var p = G.tam(canh, khuon);
          G.bung(canh, p.x, p.y, 10, 'la');
          sk.bay('+' + them + (nhan > 1 ? ' ×' + nhan : ''), 'dung');
          hen(function () { khuon.classList.add('vao-noi'); }, 650);
          hen(function () { veNoi(); luotMoi(); }, 1250);
        } else {
          st.chuoi = 0; st.tim--;
          sk.tim(st.tim, TIM);
          T.keuSai(); T.rung(120);
          khuon.classList.add('sai');
          if (st.saiDs.every(function (v) { return v.zh !== q.tu.zh; })) st.saiDs.push(q.tu);
          // hien thu tu dung ngay tren khuon
          Array.prototype.forEach.call(khuon.querySelectorAll('.tgb-o'), function (b, i) {
            var dung = q.xep[i] && q.xep[i].c === q.chu[i];
            b.textContent = q.chu[i];
            b.classList.add(dung ? 'dung' : 'sua');
          });
          sk.bay(q.tu.zh + ' = ' + q.tu.vn, 'sai');
          if (st.tim <= 0) { ketThuc(false); return; }
          hen(function () { veNoi(); luotMoi(); }, 1900);
        }
      }

      function batDau() {
        st = moi();
        st.soBanh = st.hang.length;
        sk.diem(0); sk.tim(TIM, TIM);
        dungSan();
        choi = true;
        luotMoi();
      }
      function ketThuc(thang) {
        if (st.xong) return;
        st.xong = true;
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
          'sai mất 1 tim — có ' + TIM + ' tim. Không gỡ chữ nào được thêm điểm. Gói hết các bánh là thắng!',
        nut: 'Bắt đầu gói ▶'
      }, batDau);
      return {
        dung: function () { choi = false; henDs.forEach(clearTimeout); }
      };
    }
  });
})();
