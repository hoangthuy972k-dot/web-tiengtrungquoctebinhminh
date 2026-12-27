/* ══════════════════════════════════════════════════════════════════
   🌸 HÁI LỘC ĐẦU XUÂN 采春 — tro choi mua Tet (trang /game, Sân chơi chữ Hán)
   ------------------------------------------------------------------
   Canh dao no 4 bong, moi bong ghi mot tu (chu Han). Tam the ben tren la CAU VI DU cua bai
   (ex_zh trong du lieu tu vung) da khoet mot cho trong ＿＿. Em hai bong co tu dien vao cho trong
   -> bong roi vao gio loc, cau day du hien ra va duoc doc.
   Tu khong co cau vi du dung duoc thi hoi theo NGHIA tieng Viet (chon chu Han dung).
   Duoi cau luon co NGHIA tieng Viet cua ca cau (cau vi du co the co nhieu tu "vua cho trong" — nghia cau giup chi con
   mot dap an dung). Hai trong 5 giay dau: +5.
   Cau chi con lai < 2 chu Han ngoai tu can dien (vd "＿＿！") thi khong dung, hoi theo nghia.
   Dap an nhieu: tu khac trong cac bai da chon, khong nam san trong cau, uu tien khac tu loai
   (de chi co mot dap an hop cau). Sai: bong heo, mat 1 tim (3 tim). Moi van toi da 12 tu, KHONG lap tu / cau.
   Chi hien trong mua Tet (xem tro-nha-tet.js) hoac khi them ?tet=1. Khong hien pinyin.
   Muc do (2026-12-27, T.muc): tim = T.timMuc(3) (Dễ 4 · Vừa 3 · Khó 2); Dễ 3 bong. Gio moi luot = T.gio(15, 5) voi cau
     dien tu, T.gio(10, 5) voi cau nghia: cau Dễ 20→16 · Vừa 15→12 · Khó 11→8 giay; het gio = sai.
   🧧 Bao li xi: cu 4 loc dung, mot bao li xi roi xuong canh dao — cham kip truoc cau sau duoc +10/+20/+30 diem.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha, G = window.TetGame;
  if (!T || !G || !G.trongMua()) return;

  var KEY = 'tet-loc';
  var TIM = 3, SO_TU = 12, SO_BONG = 4, CAU_DAI = 32;
  var GIO_CAU = 15, GIO_NGHIA = 10, MOC_LIXI = 4, LIXI = [10, 20, 20, 30];

  // Cau dung duoc: co chua tu dung 1 lan, ngan vua phai, khong chi gom moi tu do
  function cauCua(v) {
    var c = String(v.ex_zh || '').trim();
    if (!c || c.length > CAU_DAI || c === v.zh) return null;
    var i = c.indexOf(v.zh);
    if (i < 0 || c.indexOf(v.zh, i + v.zh.length) >= 0) return null;
    var conLai = (c.slice(0, i) + c.slice(i + v.zh.length)).match(/[\u3400-\u9fff]/g) || [];
    if (conLai.length < 2) return null;
    return { truoc: c.slice(0, i), sau: c.slice(i + v.zh.length), du: c, vn: String(v.ex_vn || '').trim() };
  }

  var SVG_CANH =
    '<svg class="tgl-canh-h" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M-10 92 C60 70 120 96 190 72 S320 40 410 58" fill="none" stroke="#6b3f2a" stroke-width="12" stroke-linecap="round"/>' +
    '<path d="M-10 92 C60 70 120 96 190 72 S320 40 410 58" fill="none" stroke="#2b1d3a" stroke-width="3" stroke-linecap="round" opacity=".35"/>' +
    '<path d="M110 84c10-20 4-36 18-50M250 58c8 18 0 34 10 48M330 50c-6-18 4-30-2-44" fill="none" stroke="#6b3f2a" stroke-width="6" stroke-linecap="round"/>' +
    '<g fill="#7cc27a" stroke="#2b1d3a" stroke-width="2"><path d="M60 80c6-10 18-10 22-4-8 6-16 8-22 4z"/><path d="M300 52c4-10 16-12 22-6-8 6-16 8-22 6z"/><path d="M180 74c-4-10-16-12-22-6 8 6 16 8 22 6z"/></g>' +
    '</svg>';
  var SVG_BONG =
    '<svg class="tgl-bong-h" viewBox="0 0 60 60" aria-hidden="true"><g stroke="#2b1d3a" stroke-width="2.6">' +
    '<circle cx="30" cy="13" r="12" fill="#f7a1b5"/><circle cx="47" cy="25" r="12" fill="#f7a1b5"/><circle cx="41" cy="45" r="12" fill="#f7a1b5"/>' +
    '<circle cx="19" cy="45" r="12" fill="#f7a1b5"/><circle cx="13" cy="25" r="12" fill="#f7a1b5"/></g>' +
    '<circle cx="30" cy="30" r="18" fill="#fde3ea"/></svg>';

  T.dangKy({
    key: KEY,
    dau: true,
    ten: 'Hái lộc đầu xuân',
    emoji: '🌸',
    chu: '春',
    nen: 'linear-gradient(165deg,#f7a1b5 0%,#f39a7a 60%,#c8372d 125%)',
    moTa: '🧧 Mùa Tết! Câu ví dụ trong bài bị khuyết một chỗ — hái đúng bông đào mang từ điền vào chỗ trống để rước lộc đầu xuân.',
    canToiThieu: 4,
    mo: function (hop, o) {
      var sk = T.khung(hop, this, { tim: TIM, gio: true });
      var st, canh, the, hangBong, gio, bongDs = [], henDs = [], choi = false, dh = null, lixi = null;
      function hen(fn, ms) { henDs.push(setTimeout(fn, ms)); }
      function tatGio() { if (dh) { dh.dung(); dh = null; } }
      function boLixi() { if (lixi && lixi.parentNode) lixi.parentNode.removeChild(lixi); lixi = null; }

      function moi() {
        var thayCau = {};
        var hang = G.hangTu(o.vocab, SO_TU).map(function (v) {
          var c = cauCua(v);
          if (c && thayCau[c.du]) c = null; // hai tu cung mot cau vi du: cau chi dung 1 lan
          if (c) thayCau[c.du] = 1;
          return { tu: v, cau: c };
        });
        var timMax = T.timMuc(TIM);
        return { diem: 0, dung: 0, tong: 0, chuoi: 0, chuoiMax: 0, tim: timMax, timMax: timMax, saiDs: [], xong: false, hang: hang, q: null, loc: 0 };
      }

      function dungSan() {
        sk.san.innerHTML = ''; sk.duoi.innerHTML = '';
        canh = T.tao('div', 'tg-canh tgl-canh');
        the = T.tao('div', 'tgl-the');
        canh.appendChild(the);
        var cay = T.tao('div', 'tgl-cay', SVG_CANH);
        hangBong = T.tao('div', 'tgl-hang');
        bongDs = [];
        for (var k = 0; k < SO_BONG; k++) {
          var b = T.tao('button', 'tgl-bong');
          b.type = 'button';
          b.innerHTML = SVG_BONG + '<span class="tgl-chu" lang="zh"></span>';
          (function (i) { b.addEventListener('click', function () { chon(i); }); })(k);
          hangBong.appendChild(b);
          bongDs.push(b);
        }
        cay.appendChild(hangBong);
        canh.appendChild(cay);
        gio = T.tao('div', 'tgl-gio');
        canh.appendChild(gio);
        sk.san.appendChild(canh);
      }
      function veGio() {
        gio.innerHTML = '<span class="tgl-gio-h" aria-hidden="true"></span><span>Giỏ lộc</span><b>' + st.loc + '</b>';
      }

      function veThe(q, daXong) {
        var c = q.cau;
        if (c) {
          var giua = daXong ? '<em class="tgl-dien">' + T.esc(q.tu.zh) + '</em>' : '<span class="tgl-trong">＿＿</span>';
          the.innerHTML = '<span class="tgl-the-nhan">Điền vào chỗ trống</span>' +
            '<p class="tgl-cau" lang="zh">' + T.esc(c.truoc) + giua + T.esc(c.sau) + '</p>' +
            (c.vn ? '<p class="tgl-vn">' + T.esc(c.vn) + '</p>' : '');
        } else {
          the.innerHTML = '<span class="tgl-the-nhan">Hái bông có chữ nghĩa là</span>' +
            '<p class="tgl-nghia">' + T.esc(q.tu.vn) + '</p>' +
            (daXong ? '<p class="tgl-cau" lang="zh"><em class="tgl-dien">' + T.esc(q.tu.zh) + '</em></p>' : '');
        }
      }

      function luotMoi() {
        if (st.xong) return;
        tatGio(); boLixi();
        var muc = st.hang.shift();
        if (!muc) { ketThuc(st.tim > 0); return; }
        var tu = muc.tu, c = muc.cau;
        var loc = null, soBong = Math.min(SO_BONG, T.muc().lua); // Dễ: 3 bong
        if (c) {
          // bo tu da nam san trong cau; uu tien khac tu loai voi dap an
          var khongTrongCau = function (v) { return c.du.indexOf(v.zh) < 0; };
          loc = tu.pos ? function (v) { return khongTrongCau(v) && v.pos && v.pos !== tu.pos; } : khongTrongCau;
          var lc0 = G.luaChon(o.vocab, tu, soBong, loc);
          // bu dap an (neu loc tu loai qua chat) van phai khong nam trong cau
          if (lc0.lua.some(function (v) { return v !== tu && !khongTrongCau(v); })) lc0 = G.luaChon(o.vocab, tu, soBong, khongTrongCau);
          st.q = { tu: tu, cau: c, lua: lc0.lua, dung: lc0.dung };
        } else {
          var lc = G.luaChon(o.vocab, tu, soBong);
          st.q = { tu: tu, cau: null, lua: lc.lua, dung: lc.dung };
        }
        st.q.xong = false; st.q.luc = Date.now();
        veThe(st.q, false);
        bongDs.forEach(function (b, i) {
          var v = st.q.lua[i];
          b.classList.remove('hai', 'heo', 'mo');
          b.disabled = !v;
          b.style.visibility = v ? '' : 'hidden';
          var ch = b.querySelector('.tgl-chu');
          ch.textContent = v ? v.zh : '';
          ch.className = 'tgl-chu dai-' + (v ? Math.min(4, v.zh.length) : 1);
          b.setAttribute('aria-label', v ? v.zh : '');
        });
        sk.deBai('<span class="tg-de">🌸 Hái bông đào mang <b>từ đúng</b> · còn ' + (st.hang.length + 1) + ' lộc</span>');
        var q = st.q;
        dh = G.dongHo(T.gio(q.cau ? GIO_CAU : GIO_NGHIA, 5), function (n) { sk.gio(Math.max(0, n)); }, function () {
          dh = null;
          if (!choi || st.q !== q || q.xong || st.xong) return;
          q.xong = true;
          st.tong++;
          sai(q, -1);
        });
      }
      // 🧧 Bao li xi roi xuong: cham kip (truoc cau sau) duoc them diem ngau nhien
      function thaLixi() {
        boLixi();
        var b = T.tao('button', 'tgl-lixi', '<span aria-hidden="true">🧧</span>');
        b.type = 'button';
        b.setAttribute('aria-label', 'Bao lì xì — chạm để nhận');
        b.style.left = (18 + Math.random() * 64).toFixed(0) + '%';
        b.addEventListener('click', function () {
          if (lixi !== b || !choi) return;
          var them = LIXI[Math.floor(Math.random() * LIXI.length)];
          st.diem += them;
          sk.diem(st.diem);
          var p = G.tam(canh, b);
          G.bung(canh, p.x, p.y, 14);
          T.keu(988, 0.1, 'triangle'); T.keu(1319, 0.14, 'triangle', 0.09);
          sk.bay('🧧 Lì xì +' + them + '!', 'vang');
          boLixi();
        });
        lixi = b;
        canh.appendChild(b);
      }

      function chon(i) {
        var q = st.q;
        if (!choi || !q || q.xong || st.xong) return;
        q.xong = true;
        tatGio();
        st.tong++;
        var b = bongDs[i];
        if (i === q.dung) {
          st.dung++; st.chuoi++; st.chuoiMax = Math.max(st.chuoiMax, st.chuoi); st.loc++;
          if (st.loc % MOC_LIXI === 0) hen(thaLixi, 350);
          var nhan = Math.min(4, 1 + Math.floor(st.chuoi / 3)), them = 10 * nhan + (Date.now() - q.luc < 5000 ? 5 : 0);
          st.diem += them;
          sk.diem(st.diem);
          T.keuDung(false, q.tu);
          T.doc(q.cau ? q.cau.du : q.tu.zh);
          b.classList.add('hai');
          var p = G.tam(canh, b);
          G.bung(canh, p.x, p.y, 10, 'hoa');
          veThe(q, true);
          sk.bay('+' + them + (nhan > 1 ? ' ×' + nhan : ''), 'dung');
          veGio();
          hen(luotMoi, (q.cau ? 2000 : 1200) + (st.loc % MOC_LIXI === 0 ? 700 : 0)); // co li xi: cho them chut de kip cham
        } else {
          sai(q, i);
        }
      }
      // Hai sai (i) hoac het gio (i = -1): bong heo, mat 1 tim, hien cau day du
      function sai(q, i) {
        tatGio();
        st.chuoi = 0; st.tim--;
        sk.tim(st.tim, st.timMax);
        T.keuSai(q.tu); T.rung(120);
        if (bongDs[i]) bongDs[i].classList.add('heo');
        if (bongDs[q.dung]) bongDs[q.dung].classList.add('mo');
        if (st.saiDs.every(function (v) { return v.zh !== q.tu.zh; })) st.saiDs.push(q.tu);
        veThe(q, true);
        sk.bay((i < 0 ? '⏰ Hết giờ · ' : '') + q.tu.zh + ' = ' + q.tu.vn, 'sai');
        if (st.tim <= 0) { ketThuc(false); return; }
        hen(luotMoi, 2300);
      }

      function batDau() {
        tatGio(); boLixi();
        st = moi();
        sk.diem(0); sk.tim(st.tim, st.timMax);
        dungSan();
        veGio();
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
            loi: thang ? 'Giỏ lộc đầy ắp! 万事如意！ Vạn sự như ý!' : null }, function () { batDau(); });
        }, 1000);
      }
      T.manMoi(sk, {
        ic: '🌸', ten: 'Hái lộc đầu xuân 采春',
        luat: 'Tấm thiệp ghi một <b>câu ví dụ trong bài</b> bị khuyết một chỗ ＿＿. Cành đào nở <b>4 bông</b>, mỗi bông mang một từ — hái đúng bông có từ điền vào chỗ trống! ' +
          'Dưới câu có nghĩa tiếng Việt để em chọn cho chắc; từ nào không có câu ví dụ thì thiệp chỉ ghi <b>nghĩa</b>. Hái nhanh trong 5 giây được thêm điểm. ' +
          'Mỗi câu có <b>giờ đếm ngược</b> (càng đúng càng ngắn) — hái sai hoặc hết giờ mất 1 tim. ' +
          'Cứ hái đúng 4 lộc sẽ có <b>🧧 bao lì xì</b> rơi xuống — chạm kịp để nhận thêm điểm! Hái hết lộc là thắng. 万事如意！',
        nut: 'Đi hái lộc ▶'
      }, batDau);
      return {
        dung: function () { choi = false; tatGio(); boLixi(); henDs.forEach(clearTimeout); }
      };
    }
  });
})();
