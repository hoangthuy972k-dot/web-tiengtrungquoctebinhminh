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

  var KEY = 'vuonchu', SO_CHU = 10, TOI_THIEU = 3, TIM = 3, GIAY = 25;
  /* Muc do chung (T.muc, 2026-12-27): so manh trong khay Dễ 4 · Vừa 5 · Khó 6; tim T.timMuc(3) = 4 / 3 / 2;
     gio moi chu T.gio(25) ngan dan theo muc va theo bac (cang choi cang nhanh).
     Chu vang 🌼: moi van 1 chu (khong phai chu dau) — ghep dung ngay lan dau duoc gap doi diem va them 1 tim. */
  var SO_MANH = { de: 4, vua: 5, kho: 6 };
  function soManh() { return SO_MANH[T.muc().id] || 5; }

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
            'Em có <b>tim</b> (Dễ 4 · Vừa 3 · Khó 2): chọn sai hoặc hết giờ mất 1 tim. Ghép nhanh được thêm điểm. ' +
            'Khay có Dễ 4 · Vừa 5 · Khó 6 mảnh. Gặp <b>🌼 chữ vàng</b>: ghép đúng ngay lần đầu được <b>gấp đôi điểm</b> và thêm 1 tim!' +
            '<span class="vc-dem">Màn này có <b>' + Math.min(SO_CHU, dsChu.length) + '</b> chữ.</span>',
          nut: 'Vào vườn ▶'
        }, batDau);
        // Ca lop choi qua ma QR: man chieu nay + dien thoai cac em (/choi)
        var lop = T.tao('button', 'tn-nut vc-nut-lop', '📱 Cả lớp chơi qua mã QR');
        lop.type = 'button';
        lop.addEventListener('click', function () { huy(); dang = false; L = choiLop(); });
        var moi = sk.san.querySelector('.tn-moi');
        if (moi && window.qrcode) moi.appendChild(lop);
      }
      var L = null;

      function batDau() {
        huy();
        var toiDa = T.timMuc(TIM), bo = T.tron(dsChu.slice()).slice(0, SO_CHU);
        // chu vang: 1 chu ngau nhien tu chu thu 2 tro di (van it hon 3 chu thi khong co)
        var vang = bo.length >= 3 ? 1 + Math.floor(Math.random() * (bo.length - 1)) : -1;
        st = { bo: bo, i: -1, diem: 0, dung: 0, chuoi: 0, dai: 0, tim: toiDa, toiDa: toiDa, vang: vang, sai: [] };
        sk.diem(0); sk.tim(toiDa, toiDa);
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
        var nhieu = CC.manhNhieu(x, dsChu, soManh() - 1);
        var manh = T.tron([x.d.manh[an]].concat(nhieu));
        var tu = x.tu.filter(function (v) { return v.zh === x.c; })[0] || x.tu[0];
        var nghia = x.mean || (tu && tu.zh === x.c ? tu.vn : '');
        var tuDai = x.tu.filter(function (v) { return chuOf(v.zh).length >= 2; })[0];
        var vang = st.i === st.vang;
        st.v = { x: x, an: an, dung: x.d.manh[an], sai: 0, xong: false, tu: tuDai || tu, vang: vang };

        sk.deBai('<span class="vc-tren">🌸 Chữ <b>' + (st.i + 1) + '</b>/' + st.bo.length +
          (st.chuoi >= 2 ? ' · <span class="vc-chuoi">🔥 ' + st.chuoi + '</span>' : '') + '</span>');
        sk.duoi.innerHTML = '';
        sk.san.innerHTML = '';

        var canh = T.tao('div', 'vc-canh' + (vang ? ' vc-co-vang' : ''));
        var cuon = T.tao('div', 'vc-cuon', vang ? '<span>🌼 Chữ vàng! Ghép đúng ngay: gấp đôi điểm + 1 tim</span>' : '<span>Kéo mảnh đúng vào chỗ trống!</span>');
        var ban = T.tao('div', 'vc-ban');
        var the = T.tao('div', 'vc-the' + (vang ? ' vc-the-vang' : ''));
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
        dh = T.demNguoc(T.gio(GIAY, 8), sk.gio, hetGio);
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
        T.keuSai(v.sai === 1 ? v.tu : null); T.rung(90); // lan sai dau: tu vao lich on (nho-tu.js)
        st.chuoi = 0;
        matTim('Chưa đúng!');
      }
      function matTim(loi) {
        st.tim--;
        sk.tim(st.tim, st.toiDa);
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
        var them = 0, timThem = false;
        if (!v.sai) {
          st.dung++; st.chuoi++; st.dai = Math.max(st.dai, st.chuoi);
          them = 10 + Math.ceil(con / 3) + (st.chuoi >= 3 ? 5 : 0);
          if (v.vang) { // chu vang: gap doi diem + hoi 1 tim (khong qua toi da)
            them *= 2;
            if (st.tim < st.toiDa) { st.tim++; sk.tim(st.tim, st.toiDa); timThem = true; }
          }
          T.keuDung(false, v.tu);
        } else { them = 3; T.keuDung(true); }
        st.diem += them;
        sk.diem(st.diem);
        sk.bay('+' + them + (v.vang && !v.sai ? ' 🌼' + (timThem ? ' +1 ❤' : '') : st.chuoi >= 3 && !v.sai ? ' 🔥' : ''), 'vang');
        hen(chuMoi, 1900);
      }
      function hetGio() {
        dh = null;
        if (!st || st.v.xong) return;
        if (keo) thaKeo();
        st.chuoi = 0;
        st.v.sai++;
        T.keuSai(st.v.sai === 1 ? st.v.tu : null);
        matTim('Hết giờ!');
        if (st.tim > 0) { lo(false); hen(chuMoi, 2300); }
      }

      function ketThuc(thang) {
        huy();
        if (!dang) return;
        sk.gio('—'); sk.deBai('');
        T.ketQua(sk, KEY, {
          // het tim giua chung: chi tinh so chu da gap (ngay hoc can lam that tu 5 cau)
          diem: st.diem, dung: st.dung, tong: thang ? st.bo.length : Math.min(st.bo.length, st.i + 1), chuoi: st.dai, thang: thang,
          loi: thang ? (st.dung === st.bo.length ? 'Ghép đúng hết ngay lần đầu!' : 'Đi hết vườn chữ rồi!') : 'Hết tim rồi!',
          saiDs: st.sai
        }, batDau);
      }

      /* ================= CA LOP CHOI QUA MA QR (2026-12-21) =================
         Man chieu (may co) tao phong live kieu 'gv' (live.js): cac em quet ma -> /choi tren dien thoai, nhap ten.
         Moi chu: man chieu ve chu thieu 1 manh + nghia + 4 manh co ky hieu ▲◆●■ (dung mau va ky hieu nut tren dien thoai);
         dien thoai bam manh. Het gio / ca lop tra loi xong -> lat: manh dung khop vao chu, so ban chon tung manh, top 5.
         May chu cham diem (dung + nhanh + chuoi), dien thoai hien diem va hang nhu cac tro lop khac. */
      function choiLop() {
        var R = null, poll = 0, demId = 0, het = 0, chu = [], i = -1, cur = null, xong = false, soHs = 0, dsTen = '';
        var SECS = 20, HINH = ['▲', '◆', '●', '■'];
        function api(method, path, body) {
          var url = '/api/live/' + (path === 'tao' ? 'tao' : R.ma + '/' + path) + (method === 'GET' ? '?khoa=' + encodeURIComponent(R.khoa) : '');
          return fetch(url, { method: method, headers: method === 'GET' ? {} : { 'Content-Type': 'application/json' }, cache: 'no-store',
            body: method === 'GET' ? undefined : JSON.stringify(Object.assign({ khoa: R ? R.khoa : '' }, body || {})) })
            .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw new Error(d.error || 'Lỗi kết nối'); return d; }); });
        }
        function qr(link) { try { var g = window.qrcode(0, 'M'); g.addData(link); g.make(); return g.createSvgTag({ cellSize: 8, margin: 2, scalable: true }); } catch (e) { return ''; } }
        function maDep(ma) { return String(ma).replace(/(\d{3})(\d{3})/, '$1 $2'); }
        function link() { return location.origin + '/choi?ma=' + R.ma; }
        function dungPoll() { clearInterval(poll); poll = 0; clearInterval(demId); demId = 0; }
        function canh(h) { sk.duoi.innerHTML = ''; sk.san.innerHTML = ''; var c = T.tao('div', 'vc-canh vc-lop', h); sk.san.appendChild(c); return c; }
        sk.goc.classList.add('vc-dang-lop');
        sk.gio('—'); sk.deBai('<span class="vc-tren">📱 Cả lớp chơi qua mã QR</span>');
        canh('<div class="vc-cuon"><span>Đang mở phòng…</span></div>');
        api('POST', 'tao', { kieu: 'gv' }).then(function (r) { R = r; sanh(); }).catch(function (e) {
          canh('<div class="vc-cuon"><span>' + T.esc(e.message) + '</span></div>');
        });

        /* ---- sanh cho: ma QR + ten cac ban da vao ---- */
        function sanh() {
          var c = canh('<div class="vc-cuon"><span>Quét mã để vào vườn cùng cả lớp!</span></div>' +
            '<div class="vc-sanh"><div class="vc-qr-the"><div class="vc-qr">' + qr(link()) + '</div>' +
            '<p>hoặc vào <b>' + T.esc(location.host) + '/choi</b><br>nhập mã <b class="vc-ma">' + maDep(R.ma) + '</b></p></div>' +
            '<div class="vc-ds-the"><h3>Đã vào: <b data-so>0</b> bạn</h3><div class="vc-ds" data-ds><span class="vc-cho">Đang chờ các bạn quét mã…</span></div>' +
            '<p class="vc-luat">' + Math.min(SO_CHU, dsChu.length) + ' chữ · mỗi chữ ' + SECS + ' giây · chọn đúng và nhanh được nhiều điểm</p>' +
            '<button type="button" class="tn-nut tn-nut-chinh" data-bd disabled>Bắt đầu ▶</button></div></div>');
          var nut = c.querySelector('[data-bd]');
          nut.addEventListener('click', function () { dungPoll(); chu = T.tron(dsChu.slice()).slice(0, SO_CHU); i = -1; tiep(); });
          dungPoll();
          poll = setInterval(function () {
            api('GET', 'gv').then(function (d) {
              soHs = d.soHs || 0;
              var ten = (d.ds || []).map(function (h) { return h.ten; }).join('|');
              c.querySelector('[data-so]').textContent = soHs;
              nut.disabled = !soHs;
              if (ten !== dsTen) {
                dsTen = ten;
                c.querySelector('[data-ds]').innerHTML = soHs ? (d.ds || []).map(function (h) { return '<span class="vc-ten">' + T.esc(h.ten) + '</span>'; }).join('') : '<span class="vc-cho">Đang chờ các bạn quét mã…</span>';
              }
            }).catch(function () { /* thu lai lan sau */ });
          }, 1500);
        }

        /* ---- moi chu ---- */
        function tiep() {
          dungPoll();
          i++;
          if (i >= chu.length) { ketLop(); return; }
          var x = chu[i], an = Math.floor(Math.random() * x.d.manh.length), dung = x.d.manh[an];
          var opts = T.tron([dung].concat(CC.manhNhieu(x, dsChu, 3)));
          var don = x.tu.filter(function (v) { return v.zh === x.c; })[0];
          var tu = x.tu.filter(function (v) { return chuOf(v.zh).length >= 2; })[0] || x.tu[0];
          var nghia = x.mean || (don ? don.vn : '');
          // khong co nghia rieng cua chu -> goi y bang tu chua chu do (chu bi che)
          var goiY = nghia ? anChu(nghia, x.c) : (tu ? 'Trong từ ' + anChu(tu.zh, x.c) + ': ' + tu.vn : '');
          cur = { x: x, an: an, dung: opts.indexOf(dung), opts: opts, tu: tu, goiY: goiY, lat: false };
          var conLai = x.d.manh.filter(function (g, j) { return j !== an; }).join(' + ');
          api('POST', 'cau', {
            lenh: 'Chọn mảnh còn thiếu' + (goiY ? ' — ' + goiY : ''), zh: conLai + ' + ？', opts: opts, dung: cur.dung, secs: SECS,
            so: i + 1, tong: chu.length, why: x.c + ' = ' + x.d.manh.join(' + ') + (tu && tu.zh !== x.c ? ' · ' + tu.zh + ': ' + tu.vn : '')
          }).then(function () { veHoi(); }).catch(function (e) { sk.bay(e.message, 'sai'); });
        }
        function veHoi() {
          var x = cur.x;
          sk.deBai('<span class="vc-tren">🌸 Chữ <b>' + (i + 1) + '</b>/' + chu.length + '</span>');
          var c = canh('<div class="vc-cuon"><span>Chọn mảnh còn thiếu trên điện thoại!</span></div>' +
            '<div class="vc-ban"><div class="vc-the"><span class="vc-so">' + (i + 1) + ' / ' + chu.length + '</span><div class="bt-khung vc-khung" data-khung></div><div class="vc-ghep-xong" data-xong></div></div>' +
            '<div class="vc-nghia"><button type="button" class="vc-loa" aria-label="Nghe đọc chữ này">🔊</button><span class="vc-nghia-nhan">Nghĩa</span><p>' + T.esc(cur.goiY) + '</p>' +
            '<p class="vc-tl">Đã chọn: <b data-tl>0</b>/<span data-hs>' + soHs + '</span></p></div></div>' +
            '<div class="vc-khay vc-khay-lop">' + cur.opts.map(function (g, j) {
              return '<div class="vc-m vc-m-lop o' + j + '" data-j="' + j + '"><i aria-hidden="true">' + HINH[j] + '</i><span lang="zh">' + T.esc(g) + '</span><small data-pb></small></div>';
            }).join('') + '</div>' +
            '<div class="vc-qr-nho" aria-hidden="true">' + qr(link()) + '<span>' + maDep(R.ma) + '</span></div>');
          c.querySelector('.vc-loa').addEventListener('click', function () { T.doc(x.c); });
          var k = CC.veKhung(x.d.cay, false), khung = c.querySelector('[data-khung]');
          khung.appendChild(k.el);
          var ket = T.tao('div', 'bt-ket', '<span lang="zh">' + T.esc(x.c) + '</span>'); ket.setAttribute('aria-hidden', 'true'); khung.appendChild(ket);
          k.o.forEach(function (oo, j) { oo.disabled = true; oo.classList.add(j === cur.an ? 'vc-trong' : 'co-manh'); });
          requestAnimationFrame(function () { k.o.forEach(function (oo, j) { if (j !== cur.an) CC.veManh(oo, x.d.manh[j]); }); });
          cur.k = k; cur.khung = khung; cur.c = c;
          het = Date.now() + SECS * 1000;
          sk.gio(SECS);
          demId = setInterval(function () { var s = Math.max(0, Math.ceil((het - Date.now()) / 1000)); sk.gio(s); if (s <= 0) lat(); }, 250);
          poll = setInterval(function () {
            api('GET', 'gv').then(function (d) {
              if (cur.lat) return;
              soHs = d.soHs || 0;
              c.querySelector('[data-tl]').textContent = d.daTL || 0;
              c.querySelector('[data-hs]').textContent = soHs;
              if (soHs && d.daTL >= soHs) lat();
            }).catch(function () { /* */ });
          }, 1000);
          sk.duoi.innerHTML = '';
          var nutLat = T.tao('button', 'tn-nut', 'Lật đáp án ⏭'); nutLat.type = 'button';
          nutLat.addEventListener('click', lat);
          sk.duoi.appendChild(nutLat);
        }
        function lat() {
          if (!cur || cur.lat) return;
          cur.lat = true;
          dungPoll(); sk.gio('—');
          api('POST', 'lat').then(function (r) { return api('GET', 'gv').then(function (d) { veLat(r.bxh || [], d.phanBo || []); }); })
            .catch(function () { veLat([], []); });
        }
        function veLat(bxh, pb) {
          var x = cur.x, c = cur.c, o = cur.k.o[cur.an];
          CC.veManh(o, x.d.manh[cur.an]); o.classList.remove('vc-trong'); o.classList.add('co-manh', 'vua-dat');
          Array.prototype.forEach.call(c.querySelectorAll('.vc-m-lop'), function (m) {
            var j = Number(m.getAttribute('data-j'));
            m.classList.add(j === cur.dung ? 'is-dung' : 'is-mo');
            m.querySelector('[data-pb]').textContent = pb[j] != null ? pb[j] + ' bạn' : '';
          });
          setTimeout(function () {
            cur.khung.classList.add('is-ghep');
            T.doc(cur.tu && cur.tu.zh ? cur.tu.zh : x.c);
            c.querySelector('[data-xong]').innerHTML = '<span lang="zh">' + T.esc(x.c) + '</span>' + (cur.tu && cur.tu.zh !== x.c ? ' · <span lang="zh">' + T.esc(cur.tu.zh) + '</span> ' + T.esc(cur.tu.vn) : '');
          }, 260);
          var n = c.querySelector('.vc-nghia');
          var tl = n.querySelector('.vc-tl'); if (tl) tl.remove();
          if (bxh.length) n.insertAdjacentHTML('beforeend', '<ol class="vc-bxh">' + bxh.slice(0, 5).map(function (r) {
            return '<li><span>' + T.esc(r.ten) + '</span><b>' + r.diem + '</b></li>';
          }).join('') + '</ol>');
          sk.duoi.innerHTML = '';
          var nut = T.tao('button', 'tn-nut tn-nut-chinh', i + 1 >= chu.length ? 'Xem kết quả 🏆' : 'Chữ tiếp theo ▶'); nut.type = 'button';
          nut.addEventListener('click', tiep);
          sk.duoi.appendChild(nut);
          setTimeout(function () { try { nut.focus(); } catch (e) { /* */ } }, 50);
        }
        function ketLop() {
          xong = true;
          sk.deBai('<span class="vc-tren">🏆 Kết quả cả lớp</span>'); sk.gio('—'); sk.duoi.innerHTML = '';
          api('POST', 'xong').then(function (r) {
            var b = r.bxh || [], top = b.slice(0, 3), bac = [1, 0, 2];
            var c = canh('<div class="vc-cuon"><span>Cả lớp đã đi hết vườn chữ!</span></div>' +
              '<div class="vc-buc">' + bac.map(function (k) { var r2 = top[k]; return r2 ? '<div class="vc-buc-o h' + (k + 1) + '"><span class="vc-buc-ten">' + T.esc(r2.ten) + '</span><b>' + r2.diem + '</b><i>' + (k + 1) + '</i></div>' : ''; }).join('') + '</div>' +
              (b.length > 3 ? '<ol class="vc-bxh vc-bxh-cuoi" start="4">' + b.slice(3, 10).map(function (r2) { return '<li><span>' + T.esc(r2.ten) + '</span><b>' + r2.diem + '</b></li>'; }).join('') + '</ol>' : ''));
            var lai = T.tao('button', 'tn-nut tn-nut-chinh', '↻ Chơi ván mới (phòng mới)'); lai.type = 'button';
            lai.addEventListener('click', function () { dong(); L = choiLop(); });
            var ve = T.tao('button', 'tn-nut', 'Về chơi một mình'); ve.type = 'button';
            ve.addEventListener('click', function () { dong(); L = null; dang = true; sk.goc.classList.remove('vc-dang-lop'); gioiThieu(); });
            sk.duoi.appendChild(lai); sk.duoi.appendChild(ve);
            T.keuThang && T.keuThang();
            return c;
          }).catch(function (e) { sk.bay(e.message, 'sai'); });
        }
        function dong() {
          dungPoll();
          if (R && !R.daDong) { R.daDong = true; api('POST', 'dong').catch(function () { /* */ }); }
        }
        return { dong: dong };
      }

      function doKich() { if (st && st.v && st.v.k) st.v.k.o.forEach(function (oo) { if (oo.getAttribute('data-g')) CC.khit(oo); }); }
      window.addEventListener('resize', doKich);
      gioiThieu();
      return {
        dung: function () {
          dang = false; huy();
          if (L) L.dong();
          if (keo) thaKeo();
          window.removeEventListener('resize', doKich);
        }
      };
    }
  });
})();
