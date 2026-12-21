/* ══════════════════════════════════════════════════════════════════
   VUON GHEP CHU 拼字园 (2026-12-21) — tro tu choi o nha (/game), co man (1 bai = 1 man, game-hub.js CO_MAN)
   ------------------------------------------------------------------
   Co gui anh mau "keo bo phan dung vao cho trong" -> lam lai theo LOI CHOI (khong chep hinh):
   moi chu Han hien san cac manh, thieu 1 manh (o net dut dung vi tri trong chu: tren / duoi / trai / phai / bao quanh).
   Ben canh: nghia tieng Viet + nut loa. Duoi: 5 manh (1 dung + 4 nhieu) — KEO vao o trong hoac BAM.
   3 tim moi man, moi chu co dong ho; chon sai -> mat 1 tim, manh do mo di; het gio -> mat 1 tim, hien dap an.
   Ghep dung -> chu "khop" lai, doc chu, hien tu chua chu do. 10 chu / man (it hon neu bai it chu ghep duoc).
   Canh nen ve tay: /images/tro-choi/vuonchu-nen.svg. Khong pinyin (tro choi cua web khong hien pinyin).
   Du lieu + cach ve khung dung chung voi Ghep bo thu: window.BoThuData, window.BoThuCongCu (tro-nha-bothu.js).
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha, CC = window.BoThuCongCu;
  if (!T || !CC) return;

  var KEY = 'vuonchu', SO_CHU = 10, TOI_THIEU = 3, TIM = 3, GIAY = 25, SO_MANH = 5;

  function chuOf(s) { return Array.from ? Array.from(String(s || '')) : String(s || '').split(''); }
  function anChu(s, c) { return String(s || '').split(c).join('＿'); }

  T.dangKy({
    key: KEY,
    ten: 'Vườn ghép chữ 拼字园',
    emoji: '🌸',
    chu: '花',
    nen: 'linear-gradient(160deg,#ffd6e0 0%,#ffb37a 55%,#e0603c 100%)',
    moTa: 'Chữ Hán còn thiếu một mảnh: nhìn nghĩa, kéo mảnh đúng vào chỗ trống — 艹 + 化 → 花. 10 chữ mỗi màn, 3 tim, có đồng hồ.',
    canToiThieu: 3,
    mo: function (hop, o) {
      var dsChu = CC.gomChu(o.vocab);
      if (dsChu.length < TOI_THIEU) {
        if (window.NhacNen) window.NhacNen.tat();
        hop.innerHTML = '<div class="tn-thieu vc-thieu"><div class="vc-thieu-ic" aria-hidden="true">🌸</div>' +
          '<p>Bài này mới có <b>' + dsChu.length + '</b> chữ ghép được' +
          (dsChu.length ? ' (<span lang="zh">' + T.esc(dsChu.map(function (x) { return x.c; }).join(' ')) + '</span>)' : '') +
          ' — “Vườn ghép chữ” cần ít nhất <b>' + TOI_THIEU + '</b> chữ.</p><p>Em chọn màn khác hoặc chọn thêm bài nhé!</p></div>';
        return { dung: function () { } };
      }

      var sk = T.khung(hop, this, { gio: true, tim: TIM });
      var st = null, dh = null, hens = [], dang = true, keo = null;
      function hen(fn, ms) { hens.push(setTimeout(fn, ms)); }
      function huy() { hens.forEach(clearTimeout); hens = []; if (dh) { dh.dung(); dh = null; } }

      function gioiThieu() {
        huy();
        sk.gio('—');
        T.manMoi(sk, {
          ic: '<span class="vc-moi-vd" aria-hidden="true"><b>艹</b><i>+</i><b class="vc-moi-trong">?</b><i>→</i><b class="vc-moi-kq">花</b></span>',
          ten: 'Vườn ghép chữ 拼字园',
          luat: 'Mỗi chữ Hán còn thiếu <b>một mảnh</b> (ô nét đứt). Đọc nghĩa, rồi <b>kéo</b> mảnh đúng vào ô trống — hoặc <b>bấm</b> mảnh đó. ' +
            'Em có <b>3 tim</b>: chọn sai hoặc hết giờ mất 1 tim. Ghép nhanh được thêm điểm.' +
            '<span class="vc-dem">Màn này có <b>' + Math.min(SO_CHU, dsChu.length) + '</b> chữ.</span>',
          nut: 'Vào vườn ▶'
        }, batDau);
      }

      function batDau() {
        huy();
        st = { bo: T.tron(dsChu.slice()).slice(0, SO_CHU), i: -1, diem: 0, dung: 0, chuoi: 0, dai: 0, tim: TIM, sai: [] };
        sk.diem(0); sk.tim(TIM, TIM);
        chuMoi();
      }

      /* ---------------- moi chu ---------------- */
      function chuMoi() {
        huy();
        keo = null;
        st.i++;
        if (st.i >= st.bo.length) { ketThuc(true); return; }
        var x = st.bo[st.i], n = x.d.manh.length;
        var an = Math.floor(Math.random() * n);                       // manh bi an
        var nhieu = CC.manhNhieu(x, dsChu, SO_MANH - 1);
        var manh = T.tron([x.d.manh[an]].concat(nhieu));
        var tu = x.tu.filter(function (v) { return v.zh === x.c; })[0] || x.tu[0];
        var nghia = x.mean || (tu && tu.zh === x.c ? tu.vn : '');
        var tuDai = x.tu.filter(function (v) { return chuOf(v.zh).length >= 2; })[0];
        st.v = { x: x, an: an, dung: x.d.manh[an], sai: 0, xong: false, tu: tuDai || tu };

        sk.deBai('<span class="vc-tren">🌸 Chữ <b>' + (st.i + 1) + '</b>/' + st.bo.length +
          (st.chuoi >= 2 ? ' · <span class="vc-chuoi">🔥 ' + st.chuoi + '</span>' : '') + '</span>');
        sk.duoi.innerHTML = '';
        sk.san.innerHTML = '';

        var canh = T.tao('div', 'vc-canh');
        var cuon = T.tao('div', 'vc-cuon', '<span>Kéo mảnh đúng vào chỗ trống!</span>');
        var ban = T.tao('div', 'vc-ban');
        var the = T.tao('div', 'vc-the');
        the.appendChild(T.tao('span', 'vc-so', (st.i + 1) + ' / ' + st.bo.length));
        var k = CC.veKhung(x.d.cay, false);
        var khung = T.tao('div', 'bt-khung vc-khung');
        khung.setAttribute('role', 'group');
        khung.setAttribute('aria-label', 'Chữ cần ghép, còn trống 1 ô');
        khung.appendChild(k.el);
        var ket = T.tao('div', 'bt-ket', '<span lang="zh">' + T.esc(x.c) + '</span>');
        ket.setAttribute('aria-hidden', 'true');
        khung.appendChild(ket);
        the.appendChild(khung);
        var nhan = T.tao('div', 'vc-ghep-xong');
        nhan.setAttribute('aria-live', 'polite');
        the.appendChild(nhan);

        var benh = T.tao('div', 'vc-nghia',
          '<button type="button" class="vc-loa" aria-label="Nghe đọc chữ này">🔊</button><span class="vc-nghia-nhan">Nghĩa</span>' +
          '<p>' + T.esc(anChu(nghia || (tuDai ? tuDai.vn : ''), x.c)) + '</p>' +
          (tuDai && tuDai.zh !== x.c ? '<p class="vc-nghia-tu">Trong từ <span lang="zh">' + T.esc(anChu(tuDai.zh, x.c)) + '</span>: ' + T.esc(tuDai.vn) + '</p>' : ''));
        benh.querySelector('.vc-loa').addEventListener('click', function () { T.doc(x.c); });

        ban.appendChild(the); ban.appendChild(benh);
        var khay = T.tao('div', 'vc-khay');
        khay.setAttribute('role', 'group');
        khay.setAttribute('aria-label', 'Các mảnh để chọn');
        manh.forEach(function (g) {
          var b = T.tao('button', 'vc-m', '<span lang="zh">' + T.esc(g) + '</span>');
          b.type = 'button';
          b.setAttribute('data-g', g);
          b.setAttribute('aria-label', 'Mảnh ' + g);
          khay.appendChild(b);
        });
        canh.appendChild(cuon); canh.appendChild(ban); canh.appendChild(khay);
        sk.san.appendChild(canh);

        // cac manh co san ve vao o; o an la cho trong
        k.o.forEach(function (oo, j) {
          oo.disabled = true;
          if (j === an) { oo.classList.add('vc-trong'); oo.disabled = false; oo.setAttribute('aria-label', 'Ô trống — đặt mảnh vào đây'); }
          else { oo.classList.add('co-manh'); oo.setAttribute('aria-label', 'Mảnh ' + x.d.manh[j]); }
        });
        // ve manh sau khi khung co kich thuoc that (de do vua o)
        requestAnimationFrame(function () { k.o.forEach(function (oo, j) { if (j !== an) CC.veManh(oo, x.d.manh[j]); }); });
        st.v.khung = khung; st.v.o = k.o[an]; st.v.khay = khay; st.v.nhan = nhan; st.v.k = k;

        khay.addEventListener('click', function (e) {
          var b = e.target.closest('.vc-m');
          if (!b || b.disabled || st.v.xong || Date.now() < (st.boQua || 0)) return;
          chon(b);
        });
        khay.addEventListener('pointerdown', batKeo);
        dh = T.demNguoc(GIAY, sk.gio, hetGio);
      }

      /* ---------------- keo tha (chuot + cam ung) ---------------- */
      function batKeo(e) {
        var b = e.target.closest('.vc-m');
        if (!b || b.disabled || st.v.xong || (e.button != null && e.button > 0)) return;
        var r = b.getBoundingClientRect();
        keo = { b: b, x0: e.clientX, y0: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, bong: null, id: e.pointerId };
        document.addEventListener('pointermove', diKeo);
        document.addEventListener('pointerup', thaKeo);
        document.addEventListener('pointercancel', thaKeo);
      }
      function diKeo(e) {
        if (!keo || e.pointerId !== keo.id) return;
        if (!keo.bong) {
          if (Math.abs(e.clientX - keo.x0) + Math.abs(e.clientY - keo.y0) < 8) return;
          keo.bong = keo.b.cloneNode(true);
          keo.bong.classList.add('vc-bong');
          keo.bong.style.width = keo.b.offsetWidth + 'px';
          keo.bong.style.height = keo.b.offsetHeight + 'px';
          document.body.appendChild(keo.bong);
          keo.b.classList.add('dang-keo');
        }
        e.preventDefault();
        keo.bong.style.transform = 'translate(' + (e.clientX - keo.dx) + 'px,' + (e.clientY - keo.dy) + 'px) rotate(-4deg)';
        var r = st.v.o.getBoundingClientRect(), tren = e.clientX > r.left - 20 && e.clientX < r.right + 20 && e.clientY > r.top - 20 && e.clientY < r.bottom + 20;
        st.v.o.classList.toggle('is-tren', tren);
      }
      function thaKeo(e) {
        if (!keo || (e && e.pointerId !== keo.id)) return;
        document.removeEventListener('pointermove', diKeo);
        document.removeEventListener('pointerup', thaKeo);
        document.removeEventListener('pointercancel', thaKeo);
        var k = keo; keo = null;
        if (!k.bong) return;                                   // chi bam: de 'click' lo
        st.boQua = Date.now() + 350;                            // khong de 'click' sau khi tha chon lan nua
        var tren = st.v.o.classList.contains('is-tren');
        st.v.o.classList.remove('is-tren');
        if (k.bong.parentNode) k.bong.parentNode.removeChild(k.bong);
        k.b.classList.remove('dang-keo');
        if (tren && !st.v.xong) chon(k.b);
      }

      /* ---------------- cham ---------------- */
      function chon(b) {
        var v = st.v, g = b.getAttribute('data-g');
        if (g === v.dung) { dungRoi(b); return; }
        v.sai++;
        b.disabled = true;
        b.classList.add('is-sai');
        v.o.classList.add('is-sai');
        hen(function () { v.o.classList.remove('is-sai'); }, 450);
        T.keuSai(); T.rung(90);
        st.chuoi = 0;
        matTim('Chưa đúng!');
      }
      function matTim(loi) {
        st.tim--;
        sk.tim(st.tim, TIM);
        sk.bay(loi + ' −1 ❤', 'sai');
        if (st.v.sai === 1 && st.v.tu) st.sai.push(st.v.tu);
        if (st.tim <= 0) { st.v.xong = true; if (dh) { dh.dung(); dh = null; } lo(false); hen(function () { ketThuc(false); }, 1700); }
      }
      function lo(dung) {
        var v = st.v;
        v.xong = true;
        CC.veManh(v.o, v.dung);
        v.o.classList.remove('vc-trong');
        v.o.classList.add('co-manh', 'vua-dat');
        if (!dung) v.o.classList.add('is-lo');
        Array.prototype.forEach.call(v.khay.querySelectorAll('.vc-m'), function (m) { m.disabled = true; if (m.getAttribute('data-g') === v.dung) m.classList.add('is-dung'); });
        hen(function () {
          v.khung.classList.add('is-ghep');
          T.doc(v.tu && v.tu.zh ? v.tu.zh : v.x.c);
          v.nhan.innerHTML = '<span lang="zh">' + T.esc(v.x.c) + '</span>' + (v.tu && v.tu.zh !== v.x.c ? ' · <span lang="zh">' + T.esc(v.tu.zh) + '</span> ' + T.esc(v.tu.vn) : '');
        }, 260);
      }
      function dungRoi(b) {
        var v = st.v, con = dh ? dh.con() : 0;
        if (dh) { dh.dung(); dh = null; }
        b.classList.add('is-dung');
        lo(true);
        var them = 0;
        if (!v.sai) {
          st.dung++; st.chuoi++; st.dai = Math.max(st.dai, st.chuoi);
          them = 10 + Math.ceil(con / 3) + (st.chuoi >= 3 ? 5 : 0);
          T.keuDung();
        } else { them = 3; T.keuDung(true); }
        st.diem += them;
        sk.diem(st.diem);
        sk.bay('+' + them + (st.chuoi >= 3 && !v.sai ? ' 🔥' : ''), 'vang');
        hen(chuMoi, 1900);
      }
      function hetGio() {
        dh = null;
        if (!st || st.v.xong) return;
        if (keo) thaKeo();
        st.chuoi = 0;
        st.v.sai++;
        T.keuSai();
        matTim('Hết giờ!');
        if (st.tim > 0) { lo(false); hen(chuMoi, 2300); }
      }

      function ketThuc(thang) {
        huy();
        if (!dang) return;
        sk.gio('—'); sk.deBai('');
        T.ketQua(sk, KEY, {
          diem: st.diem, dung: st.dung, tong: st.bo.length, chuoi: st.dai, thang: thang,
          loi: thang ? (st.dung === st.bo.length ? 'Ghép đúng hết ngay lần đầu!' : 'Đi hết vườn chữ rồi!') : 'Hết tim rồi!',
          saiDs: st.sai
        }, batDau);
      }

      function doKich() { if (st && st.v && st.v.k) st.v.k.o.forEach(function (oo) { if (oo.getAttribute('data-g')) CC.khit(oo); }); }
      window.addEventListener('resize', doKich);
      gioiThieu();
      return {
        dung: function () {
          dang = false; huy();
          if (keo) thaKeo();
          window.removeEventListener('resize', doKich);
        }
      };
    }
  });
})();
