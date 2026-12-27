/* Tro choi tu choi o nha — nhom co ban: Thu thach toc do, The lat.
   Dang ky vao khung chung tro-nha.js (window.TroNha). */
(function () {
  'use strict';
  var T = window.TroNha;
  if (!T) return;

  /* ══════════════ THU THACH TOC DO (Trac nghiem theo nhip do) ══════════════
     15 cau, moi cau 10 giay. Tra loi dung cang nhanh cang nhieu diem,
     dung lien tiep co thuong chuoi. Het gio mot cau = tinh la sai.
     2026-12-27: gio moi cau = T.gio(7) (nghe 9, dien cau 12): Dễ dai hon, Khó ngan hon,
     ngan dan theo T.bac. 3 cau cuoi la "Nước rút ×2" — diem gap doi.  */
  T.dangKy({
    key: 'tocdo',
    ten: 'Thử thách tốc độ',
    emoji: '⏱️',
    chu: '快',
    nen: 'linear-gradient(160deg,#7c4dff 0%,#4527a0 100%)',
    moTa: '20 câu, mỗi câu 7 giây — trả lời càng nhanh càng nhiều điểm, đúng liên tiếp được thưởng chuỗi.',
    canToiThieu: 4,
    mo: function (hop, o) {
      var SO_CAU = 20, GIAY = 7, RUT = 3; // RUT: may cau cuoi gap doi diem
      var sk = T.khung(hop, this, { gio: true });
      var lay = T.boCau(o.vocab, 14);
      var dang = true, hen = null, dh = null, st;

      function moi() {
        st = { i: 0, diem: 0, dung: 0, chuoi: 0, dai: 0, sai: [] };
        sk.diem(0);
        cau();
      }
      function cau() {
        if (!dang) return;
        if (st.i >= SO_CAU) { het(); return; }
        st.i++;
        var de = T.deHon(); // vua sai 2 cau lien: them 3 giay (boCau da bot con 3 lua chon)
        var q = lay();
        // doc cau, nghe doc can lau hon; T.gio doi theo muc do va ngan dan theo bac
        var GIO = T.gio(q.kieu === 'cau' ? 12 : q.kieu === 'nghe' ? 9 : GIAY) + (de ? 3 : 0);
        var rut = st.i > SO_CAU - RUT;
        if (st.i === SO_CAU - RUT + 1) { T.keu(880, 0.12, 'triangle'); }
        var batDau = Date.now();
        sk.deBai('<span class="tn-td-so">Câu ' + st.i + '/' + SO_CAU + (rut ? ' · <span class="tn-td-rut">⚡ Nước rút ×2</span>' : '') +
          (de ? ' · <span class="tn-de-hon">+3 giây</span>' : '') + '</span>' + q.hoi);
        sk.san.innerHTML = '';
        sk.san.classList.toggle('tn-td-dangrut', rut);
        // thanh thoi gian: dong ho ben trai, tia set chay o dau thanh
        var thanh = T.tao('div', 'tn-td-thanh',
          T.anh('speed-stopwatch', 'tn-td-dh') + '<span class="tn-td-ray"><i>' + T.anh('speed-bolt', 'tn-td-set') + '</i></span>');
        sk.san.appendChild(thanh);
        var go = T.oDapAn(sk.san, q, function (dung) {
          if (dh) dh.dung();
          traLoi(q, dung, (Date.now() - batDau) / 1000 * GIAY / GIO, rut);
        });
        // thanh thoi gian: cap nhat theo tung giay (khong dua vao CSS transition
        // vi may bat giam chuyen dong thi transition bi tat, thanh dung yen)
        var i = thanh.querySelector('i');
        if (dh) dh.dung();
        dh = T.demNguoc(GIO, function (con) {
          sk.gio(con);
          i.style.width = Math.max(0, con / GIO * 100) + '%';
          thanh.classList.toggle('thap', con <= 3);
        }, function () {
          go();
          T.keuSai(q.tu); // het gio = sai: tu vao lich on
          sk.bay('Hết giờ!', 'sai');
          traLoi(q, false, GIAY, rut);
        });
      }
      function traLoi(q, dung, giay, rut) {
        if (dung) {
          st.dung++; st.chuoi++; st.dai = Math.max(st.dai, st.chuoi);
          var cong = 50 + Math.round(50 * Math.max(0, 1 - giay / GIAY)) + Math.min(5, st.chuoi - 1) * 10;
          if (rut) cong *= 2;
          st.diem += cong;
          sk.diem(st.diem);
          sk.bay('+' + cong + (rut ? ' ⚡×2' : st.chuoi >= 3 ? ' 🔥' + st.chuoi : ''), rut ? 'vang' : '');
        } else {
          st.chuoi = 0;
          st.sai.push(q.tu);
        }
        hen = setTimeout(cau, dung ? 700 : 1500);
      }
      function het() {
        sk.gio('—');
        sk.deBai('');
        sk.san.classList.remove('tn-td-dangrut');
        T.ketQua(sk, 'tocdo', { diem: st.diem, dung: st.dung, tong: SO_CAU, chuoi: st.dai, saiDs: st.sai }, moi);
      }
      T.manMoi(sk, { ic: T.anh('speed-stopwatch', 'tn-moi-hinh'), ten: 'Thử thách tốc độ', luat: '20 câu hỏi, mỗi câu chỉ <b>7 giây</b> (câu nghe và câu điền từ được thêm giờ; Dễ thêm giờ, Khó bớt giờ, càng về sau càng gấp). Trả lời đúng càng nhanh càng nhiều điểm, đúng liên tiếp được thưởng thêm 🔥. ' +
        '<b>3 câu cuối</b> là ⚡ <b>Nước rút ×2</b> — điểm gấp đôi!' }, moi);
      return { dung: function () { dang = false; clearTimeout(hen); if (dh) dh.dung(); } };
    }
  });

  /* ══════════════ THE LAT ══════════════
     The mat truoc chu Han + pinyin, lat ra nghia + Han Viet + hinh.
     Em tu cham "Đã thuộc / Chưa thuộc"; the chua thuoc quay lai cuoi
     chong cho den khi thuoc het. Diem = so the thuoc ngay lan dau.
     2026-12-27: co man gioi thieu (chon muc do). Vừa: cu 3 the "Đã thuộc" thi 1 the
     phai qua "Kiểm tra nhanh" (nhin nghia chon chu Han); Khó: cu 2 the, dang cau hoi kho hon
     (nghe / dien cau). Kiem tra sai -> the quay lai nhu chua thuoc (vao lich on).
     Nho lien 5 the ngay lan dau: thuong +20 ("Nhớ liền").            */
  T.dangKy({
    key: 'thelat',
    ten: 'Thẻ lật',
    emoji: '🃏',
    chu: '卡',
    nen: 'linear-gradient(160deg,#ffb86b 0%,#e0702a 100%)',
    moTa: 'Lật thẻ xem nghĩa, tự chấm “Đã thuộc” hay “Chưa thuộc” — thẻ chưa thuộc sẽ quay lại cho đến khi thuộc hết.',
    canToiThieu: 1,
    mo: function (hop, o) {
      var sk = T.khung(hop, this, {});
      var dang = true, hen = null, st;

      function tinhDiem() { return st.ngay * 10 + st.thuong; }
      // Cu may the "Đã thuộc" thi kiem tra 1 the (0 = khong kiem tra). Can du 4 tu cho dap an nhieu.
      function nhipKiem() {
        if (o.vocab.length < 4) return 0;
        var m = T.muc().id;
        return m === 'kho' ? 2 : m === 'vua' ? 3 : 0;
      }
      function moi() {
        clearTimeout(hen);
        st = { chong: T.xepTu(o.vocab).slice(0, 30), tong: 0, ngay: 0, thuong: 0, lan: {}, sai: [], nho: 0, demRoi: 0 };
        st.tong = st.chong.length;
        sk.diem(0);
        ve();
      }
      function ve() {
        if (!dang) return;
        var v = st.chong[0];
        if (!v) { het(); return; }
        var thuoc = st.tong - st.chong.length;
        sk.deBai('<span class="tn-tl-dem">Đã thuộc ' + thuoc + '/' + st.tong + '</span>' +
          (st.nho >= 2 ? ' <span class="tn-tl-dem tn-tl-nho">🔥 Nhớ liền ' + st.nho + '</span>' : ''));
        sk.san.innerHTML = '';
        sk.duoi.innerHTML = '';
        // chong the phia sau (chi la hinh trang tri): het chong thi bo
        var the = T.tao('button', 'tn-tl-the' + (st.chong.length < 2 ? ' cuoi' : ''));
        the.type = 'button';
        the.setAttribute('aria-label', 'Lật thẻ');
        the.innerHTML =
          '<span class="tn-tl-mat tn-tl-truoc"><span class="tn-tl-zh">' + T.esc(v.zh) + '</span>' +
            (v.py ? '<span class="tn-tl-py">' + T.esc(v.py) + '</span>' : '') + '<span class="tn-tl-goi">' + T.anh('flip-tap') + ' Chạm để lật</span></span>' +
          '<span class="tn-tl-mat tn-tl-sau">' + T.anh('flip-sparkle', 'tn-tl-lap') + (v.em ? '<span class="tn-tl-em">' + T.esc(v.em) + '</span>' : '') +
            '<span class="tn-tl-vn">' + T.esc(v.vn) + '</span>' +
            (v.hv ? '<span class="tn-tl-hv">Hán Việt: ' + T.esc(v.hv) + '</span>' : '') +
            '<span class="tn-tl-zh2">' + T.esc(v.zh) + '</span></span>';
        the.addEventListener('click', function () {
          the.classList.toggle('lat');
          if (the.classList.contains('lat')) T.doc(v.zh);
        });
        var nghe = T.tao('button', 'tn-nut tn-tl-nghe', T.anh('flip-speaker') + ' Nghe');
        nghe.type = 'button';
        nghe.addEventListener('click', function () { T.doc(v.zh); });
        sk.san.appendChild(the);
        sk.san.appendChild(nghe);
        var chua = T.tao('button', 'tn-nut', '✗ Chưa thuộc');
        var roi = T.tao('button', 'tn-nut tn-nut-chinh', '✓ Đã thuộc');
        chua.type = roi.type = 'button';
        chua.addEventListener('click', function () { chuaThuoc(v, true); ve(); });
        roi.addEventListener('click', function () {
          var n = nhipKiem();
          // chi kiem tra the dang duoc tinh diem (thuoc ngay lan dau)
          if (!st.lan[v.zh] && n && ++st.demRoi % n === 0) { kiemTra(v); return; }
          daThuoc(v, false);
        });
        sk.duoi.appendChild(chua);
        sk.duoi.appendChild(roi);
      }
      // ghi: ghi tu sai vao lich on (kiem tra nhanh da tu ghi roi thi khong ghi lai)
      function chuaThuoc(v, ghi) {
        st.lan[v.zh] = (st.lan[v.zh] || 0) + 1;
        if (st.lan[v.zh] === 1) { st.sai.push(v); if (ghi) T.ghiTu(v, false); }
        st.nho = 0;
        st.chong.push(st.chong.shift());
      }
      // daKiem: vua qua kiem tra nhanh (oDapAn da keu "ting" roi)
      function daThuoc(v, daKiem) {
        if (!st.lan[v.zh]) {
          st.ngay++;
          st.nho++;
          if (st.nho % 5 === 0) { // nho lien 5 the ngay lan dau: thuong
            st.thuong += 20;
            sk.bay('🔥 Nhớ liền ' + st.nho + ' thẻ! +20', 'vang');
            T.keu(1320, 0.12, 'triangle', 0.1);
          }
          sk.diem(tinhDiem());
        }
        if (!daKiem) T.keuDung(true); // tu cham nen khong cong sao
        st.chong.shift();
        ve();
      }
      // Kiem tra nhanh: Vừa nhin nghia chon chu Han; Khó de khung chung chon dang (nghe / dien cau...)
      function kiemTra(v) {
        var q = T.cauHoi(o.vocab, v, T.muc().id === 'kho' ? undefined : 'vn', 4);
        sk.deBai('<span class="tn-tl-dem tn-tl-kiem">🔎 Kiểm tra nhanh</span>' + q.hoi);
        sk.san.innerHTML = '';
        sk.duoi.innerHTML = '';
        T.oDapAn(sk.san, q, function (dung) {
          if (!dang) return;
          T.ghiTu(v, dung); // khongGhi: tu ghi lich on o day, khong cong sao (the tu cham)
          if (dung) { st.thuong += 5; sk.bay('Nhớ chắc! +5', 'vang'); }
          else sk.bay('Chưa chắc — thẻ quay lại sau nhé', 'sai');
          hen = setTimeout(function () {
            if (!dang) return;
            if (dung) daThuoc(v, true);
            else { chuaThuoc(v, false); ve(); }
          }, dung ? 800 : 1500);
        }, { khongGhi: true });
      }
      function het() {
        sk.deBai('');
        T.ketQua(sk, 'thelat', {
          diem: tinhDiem(), dung: st.ngay, tong: st.tong,
          loi: st.ngay === st.tong ? 'Thuộc hết ngay lần đầu!' : 'Đã thuộc hết ' + st.tong + ' thẻ!',
          saiDs: st.sai
        }, moi);
      }
      T.manMoi(sk, {
        ic: T.anh('flip-sparkle', 'tn-moi-hinh'), ten: 'Thẻ lật',
        luat: 'Lật thẻ xem nghĩa rồi tự chấm <b>Đã thuộc</b> hay <b>Chưa thuộc</b> — thẻ chưa thuộc sẽ quay lại cho đến khi em thuộc hết. ' +
          (o.vocab.length >= 4 ? 'Mức Vừa / Khó: thỉnh thoảng có 🔎 <b>Kiểm tra nhanh</b> — trả lời sai thì thẻ quay lại. ' : '') +
          'Nhớ liền <b>5 thẻ</b> ngay lần đầu được thưởng 🔥 +20!',
        nut: 'Lật thẻ ▶'
      }, moi);
      return { dung: function () { dang = false; clearTimeout(hen); } };
    }
  });
})();
