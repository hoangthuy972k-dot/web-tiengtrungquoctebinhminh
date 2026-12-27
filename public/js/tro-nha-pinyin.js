/* ══════════════════════════════════════════════════════════════════
   GHEP PINYIN 拼一拼 (2026-12-27) — tro tu choi o nha (/game), co man (1 bai = 1 man, game-hub.js CO_MAN)
   ------------------------------------------------------------------
   Co gui anh mot tro tren dien thoai (chu Han -> chon am -> chon thanh) va dan: "dau tien chon 1 trong 2 pinyin
   dung vd chi, zi, shi, sau do hoc sinh ghep thanh dieu, lam dung co am thanh". Lam lai theo LOI CHOI, hinh tu ve.
   Moi chu: hien chu Han (+ nghia / tu chua chu do, KHONG hien pinyin cua tu) ->
     buoc 1: chon 1 trong 2 am (khong dau) — am nhieu la cap de nham cua hoc sinh Viet (zh/z, ch/c, sh/s, an/ang…)
     buoc 2: chon thanh (1 · 2 · 3 · 4 · nhe) -> dau thanh hien len dung cho tren o 4 dong
   Dung ngay -> tieng "ting" + doc am tiet (giong Hi Han) + doc ca tu neu chu nam trong tu nhieu chu.
   Sai -> nut do rung va mo di, chon lai den khi dung (khong mat tim, khong dong ho — luyen ky la chinh).
   Sao man = so chu dung ngay lan dau ca 2 buoc. Am tach tu pinyin cua tu vung bai (TachAm), loc am co that (PhatAmDe).
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha, TA = window.TachAm, PA = window.PhatAmDe;
  if (!T || !TA || !PA) return;

  var KEY = 'pinyin', SO_CHU = 10, TOI_THIEU = 3;
  var TEN_THANH = ['nhẹ', 'thanh 1', 'thanh 2', 'thanh 3', 'thanh 4'];

  // Cap hoc sinh Viet hay nham — thanh mau truoc (giong vi du cua co: chi / ci / zhi / shi), roi van mau
  var CAP_DAU = [['zh', 'z'], ['ch', 'c'], ['sh', 's'], ['zh', 'j'], ['ch', 'q'], ['sh', 'x'], ['zh', 'ch'], ['z', 'c'],
    ['r', 'l'], ['n', 'l'], ['b', 'p'], ['d', 't'], ['g', 'k'], ['j', 'q'], ['f', 'h'], ['h', 'k'], ['x', 's'], ['j', 'z'], ['q', 'c']];
  var CAP_VAN = [['an', 'ang'], ['en', 'eng'], ['in', 'ing'], ['ian', 'iang'], ['uan', 'uang'], ['un', 'ong'], ['ai', 'ei'],
    ['ao', 'ou'], ['ie', 'ei'], ['iu', 'ui'], ['uo', 'ou'], ['e', 'o'], ['ue', 'ie'], ['u', 'ou'], ['i', 'ie'], ['a', 'ai'], ['ong', 'eng'], ['iao', 'iu']];

  // Tro tu luon doc nhe — chon thanh 'nhe' la dung. Chu khac doc nhe trong tu (学生 xuésheng) thi bo, de khong day sai am goc cua chu.
  var NHE = '的了吗呢吧么们啊着嘛呀';
  // 一 / 不 doi thanh theo chu sau (yí ge, bú shì) — trong tro nay hoi thanh goc cua chu
  var GOC_THANH = { '一': 1, '不': 4 };
  function goc(py) { return PA.boThanh(String(py || '')).toLowerCase(); }
  function thanh(py) { return PA.layThanh(py); }

  /* Gom chu cua bai: moi chu 1 lan, kem am tiet + tu chua no. Uu tien tu 1 chu (nghia ro), roi chu trong tu nhieu chu. */
  function gomChu(vocab) {
    var mot = [], nhieu = [], co = {};
    vocab.forEach(function (v) {
      var py = v.pyGoc || v.py;
      if (!py || !v.zh) return;
      var am = null;
      try { am = TA.tachTu(py, v.zh); } catch (e) { am = null; }
      if (!am) return;
      am.forEach(function (a) {
        if (!a.han || a.nhi || a.han.length !== 1 || co[a.han]) return;
        var g = goc(a.py);
        if (!PA.laAmTiet(g)) return;
        if (!thanh(a.py) && NHE.indexOf(a.han) === -1) return;
        co[a.han] = 1;
        var th = GOC_THANH[a.han] || thanh(a.py);
        var x = { c: a.han, g: g, th: th, py: datDau(g, th), v: v, mot: Array.from(v.zh).length === 1 };
        (x.mot ? mot : nhieu).push(x);
      });
    });
    return mot.concat(nhieu);
  }

  /* 1 am nhieu cho am g: doi thanh mau hoac van mau theo cap de nham, chi nhan am co that */
  function amNhieu(g, dsBai) {
    var p = PA.tach(g), ra = [];
    function them(x) { if (x && x !== g && PA.laAmTiet(x) && ra.indexOf(x) === -1) ra.push(x); }
    var dauCap = T.tron(CAP_DAU), vanCap = T.tron(CAP_VAN);
    dauCap.forEach(function (c) {
      var moi = c[0] === p.dau ? c[1] : c[1] === p.dau ? c[0] : null;
      if (moi) them(moi + p.cuoi);
    });
    var uuDau = ra.slice();
    vanCap.forEach(function (c) {
      var moi = c[0] === p.cuoi ? c[1] : c[1] === p.cuoi ? c[0] : null;
      if (moi) them(p.dau + moi);
    });
    // cap zh/ch/sh/z/c/s/r — dung kieu co dan — uu tien hon
    if (uuDau.length && /^(zh|ch|sh|z|c|s|r|j|q|x|n|l)$/.test(p.dau)) return uuDau[0];
    if (ra.length) return ra[0];
    // khong co cap nao: lay am khac trong bai
    var khac = T.tron(dsBai.map(function (x) { return x.g; }).filter(function (x) { return x !== g; }));
    return khac[0] || (g === 'a' ? 'e' : 'a');
  }

  function datDau(g, th) { return th ? PA.datThanh(g, th) : g; }
  // Am tiet + thanh -> chu Han doc mot cach (am-tiet.js) de giong may doc dung am chu da am (了 le / liǎo…)
  function chuDoc(x) {
    var k = x.g + x.th, A = window.AM_TIET;
    if (x.th && A && A[k]) return A[k];
    return x.mot ? x.c : x.v.zh;
  }

  // Ky hieu thanh ve bang SVG (net ro tren moi may, khong phu thuoc phong chu)
  function hinhThanh(th) {
    var d = ['M10 12 h0', 'M8 12 H32', 'M9 30 L31 10', 'M8 12 L20 30 L32 12', 'M9 10 L31 30'][th];
    if (!th) return '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="5.5" fill="currentColor"/></svg>';
    return '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  T.dangKy({
    key: KEY,
    ten: 'Ghép pinyin 拼一拼',
    emoji: '🔤',
    chu: '拼',
    nen: 'linear-gradient(160deg,#fff1c7 0%,#ffc56b 55%,#e8792d 100%)',
    moTa: 'Nhìn chữ Hán: chọn đúng âm (chi hay ci? shi hay si?) rồi ghép thanh điệu. Đúng là nghe đọc ngay. 10 chữ mỗi màn.',
    canToiThieu: 3,
    mo: function (hop, o) {
      var dsChu = gomChu(o.vocab);
      if (dsChu.length < TOI_THIEU) {
        if (window.NhacNen) window.NhacNen.tat();
        hop.innerHTML = '<div class="tn-thieu py-thieu"><div class="py-thieu-ic" aria-hidden="true">🔤</div>' +
          '<p>Bài này mới có <b>' + dsChu.length + '</b> chữ dùng được — “Ghép pinyin” cần ít nhất <b>' + TOI_THIEU + '</b> chữ.</p>' +
          '<p>Em chọn màn khác hoặc chọn thêm bài nhé!</p></div>';
        return { dung: function () { } };
      }

      var sk = T.khung(hop, this, {});
      var st = null, hens = [], dang = true;
      function hen(fn, ms) { hens.push(setTimeout(fn, ms)); }
      function huy() { hens.forEach(clearTimeout); hens = []; }

      function gioiThieu() {
        huy();
        T.manMoi(sk, {
          ic: '<span class="py-moi-vd" aria-hidden="true"><b lang="zh">吃</b><i>→</i><span class="py-moi-chon"><s>ci</s><u>chi</u></span><i>→</i><b class="py-moi-kq">chī</b></span>',
          ten: 'Ghép pinyin 拼一拼',
          luat: '<b>Bước 1:</b> nhìn chữ Hán, chọn âm đúng trong 2 âm (vd <b>chi</b> hay <b>ci</b>). ' +
            '<b>Bước 2:</b> chọn thanh điệu để ghép dấu. Đúng thì được nghe đọc chữ. ' +
            'Không mất tim, không đồng hồ: đúng ngay lần đầu thì được nhiều điểm.' +
            '<span class="py-dem">Màn này có <b>' + Math.min(SO_CHU, dsChu.length) + '</b> chữ.</span>',
          nut: 'Bắt đầu ▶'
        }, batDau);
      }

      function batDau() {
        huy();
        // giu chu 1 chu (nghia ro) len truoc, roi tron trong tung nhom de van nao cung khac
        var mot = dsChu.filter(function (x) { return x.mot; }), nh = dsChu.filter(function (x) { return !x.mot; });
        var bo = T.tron(T.tron(mot).concat(T.tron(nh)).slice(0, SO_CHU));
        st = { bo: bo, i: -1, diem: 0, dung: 0, chuoi: 0, dai: 0, sai: [], kq: [] };
        sk.diem(0);
        chuMoi();
      }

      /* ---------------- dai tien do (o chu da lam / dang lam / con khoa) ---------------- */
      function veDai() {
        return '<ol class="py-dai" aria-label="Tiến độ màn">' + st.bo.map(function (x, j) {
          var k = st.kq[j], cls = j < st.i ? (k ? 'is-dung' : 'is-gan') : j === st.i ? 'is-nay' : 'is-khoa';
          var noi = j < st.i ? '<span lang="zh">' + T.esc(x.c) + '</span>' : j === st.i ? '?' : '';
          return '<li class="' + cls + '" aria-label="Chữ ' + (j + 1) + (j < st.i ? (k ? ': đúng' : ': làm lại mới đúng') : j === st.i ? ': đang làm' : '') + '">' + noi + '</li>';
        }).join('') + '</ol>';
      }

      /* ---------------- moi chu ---------------- */
      function chuMoi() {
        huy();
        st.i++;
        if (st.i >= st.bo.length) { ketThuc(); return; }
        var x = st.bo[st.i];
        var nh = amNhieu(x.g, dsChu);
        var am = T.tron([x.g, nh]);
        st.v = { x: x, buoc: 1, sai: 0, nghe: false, xong: false };

        sk.deBai('<span class="py-tren">🔤 Chữ <b>' + (st.i + 1) + '</b>/' + st.bo.length +
          (st.chuoi >= 2 ? ' · <span class="py-chuoi">🔥 ' + st.chuoi + '</span>' : '') + '</span>');
        sk.duoi.innerHTML = '';
        sk.san.innerHTML = '';

        var tu = x.v, goiY;
        if (x.mot) goiY = '<p class="py-nghia">' + T.esc(tu.vn) + '</p>';
        else {
          var to = Array.from(tu.zh).map(function (c) { return c === x.c ? '<mark>' + T.esc(c) + '</mark>' : T.esc(c); }).join('');
          goiY = '<p class="py-nghia">Trong từ <span lang="zh" class="py-tu">' + to + '</span>: ' + T.esc(tu.vn) + '</p>';
        }

        var canh = T.tao('div', 'py-canh');
        canh.innerHTML = veDai() +
          '<div class="py-the">' +
          '  <div class="py-4dong" aria-live="polite"><span class="py-am" data-am><i class="py-cho">?</i></span></div>' +
          '  <div class="py-chu-hang"><span class="py-chu" lang="zh">' + T.esc(x.c) + '</span>' +
          '    <button type="button" class="py-loa" data-nghe aria-label="Nghe gợi ý (được ít điểm hơn)">🔊<small>gợi ý</small></button></div>' +
          goiY +
          '</div>' +
          '<div class="py-buoc is-dang" data-b1><p class="py-nhan"><b>1</b> Chọn âm đúng</p><div class="py-am-ds">' +
          am.map(function (g) { return '<button type="button" class="py-o-am" data-g="' + T.esc(g) + '">' + T.esc(g) + '</button>'; }).join('') +
          '</div></div>' +
          '<div class="py-buoc" data-b2><p class="py-nhan"><b>2</b> Chọn thanh điệu</p><div class="py-thanh-ds">' +
          [1, 2, 3, 4, 0].map(function (th) {
            return '<button type="button" class="py-o-th th' + th + '" data-th="' + th + '" disabled aria-label="' + TEN_THANH[th] + '">' + hinhThanh(th) + '<small>' + (th ? th : 'nhẹ') + '</small></button>';
          }).join('') + '</div></div>';
        sk.san.appendChild(canh);
        st.v.el = canh;

        canh.querySelector('[data-nghe]').addEventListener('click', function () {
          if (!st.v.xong) st.v.nghe = true;
          T.doc(chuDoc(x));
        });
        canh.querySelector('[data-b1]').addEventListener('click', function (e) {
          var b = e.target.closest('.py-o-am');
          if (b && !b.disabled && st.v.buoc === 1) chonAm(b);
        });
        canh.querySelector('[data-b2]').addEventListener('click', function (e) {
          var b = e.target.closest('.py-o-th');
          if (b && !b.disabled && st.v.buoc === 2) chonThanh(b);
        });
        setTimeout(function () { var b = canh.querySelector('.py-o-am'); try { b && b.focus({ preventScroll: true }); } catch (e) { /* */ } }, 60);
      }

      function saiMot(b) {
        var v = st.v;
        b.disabled = true;
        b.classList.add('is-sai');
        if (!v.sai) { st.sai.push(v.x.v); T.keuSai(v.x.v); } else T.keu(180, 0.22, 'square');
        v.sai++;
        st.chuoi = 0;
        T.rung(90);
        sk.bay('Chọn lại nhé!', 'sai');
      }

      function chonAm(b) {
        var v = st.v, g = b.getAttribute('data-g');
        if (g !== v.x.g) { saiMot(b); return; }
        b.classList.add('is-dung');
        Array.prototype.forEach.call(v.el.querySelectorAll('.py-o-am'), function (m) { m.disabled = true; if (m !== b) m.classList.add('is-mo'); });
        if (!v.sai) { st.diem += 5; sk.diem(st.diem); }
        T.keu(660, 0.08);
        v.buoc = 2;
        v.el.querySelector('[data-am]').innerHTML = '<span class="py-g">' + T.esc(g) + '</span>';
        v.el.querySelector('[data-b1]').classList.remove('is-dang');
        v.el.querySelector('[data-b1]').classList.add('is-xong');
        var b2 = v.el.querySelector('[data-b2]');
        b2.classList.add('is-dang');
        Array.prototype.forEach.call(b2.querySelectorAll('.py-o-th'), function (m) { m.disabled = false; });
        setTimeout(function () { var f = b2.querySelector('.py-o-th'); try { f && f.focus({ preventScroll: true }); } catch (e) { /* */ } }, 40);
      }

      function chonThanh(b) {
        var v = st.v, th = Number(b.getAttribute('data-th'));
        if (th !== v.x.th) {
          // hien thu dau thanh em chon tren o 4 dong (mau do) de em thay khac biet
          v.el.querySelector('[data-am]').innerHTML = '<span class="py-g is-thu">' + T.esc(datDau(v.x.g, th)) + '</span>';
          hen(function () { if (!v.xong) v.el.querySelector('[data-am]').innerHTML = '<span class="py-g">' + T.esc(v.x.g) + '</span>'; }, 700);
          saiMot(b);
          return;
        }
        v.xong = true;
        b.classList.add('is-dung');
        Array.prototype.forEach.call(v.el.querySelectorAll('.py-o-th'), function (m) { m.disabled = true; if (m !== b) m.classList.add('is-mo'); });
        v.el.querySelector('[data-b2]').classList.remove('is-dang');
        v.el.querySelector('[data-b2]').classList.add('is-xong');
        var oAm = v.el.querySelector('[data-am]');
        oAm.innerHTML = '<span class="py-g is-xong">' + T.esc(v.x.py.toLowerCase()) + '</span>';
        v.el.querySelector('.py-the').classList.add('is-xong');

        var dauTien = !v.sai, them = 0;
        st.kq[st.i] = dauTien;
        if (dauTien) {
          st.dung++; st.chuoi++; st.dai = Math.max(st.dai, st.chuoi);
          them = 5 + (v.nghe ? 0 : 5) + (st.chuoi >= 3 ? 3 : 0);
          T.keuDung(false, v.x.v);
        } else { them = 2; T.keuDung(true); }
        st.diem += them;
        sk.diem(st.diem);
        sk.bay('+' + them + (dauTien && st.chuoi >= 3 ? ' 🔥' : ''), 'vang');

        // doc am tiet, roi doc ca tu (neu chu nam trong tu nhieu chu)
        hen(function () { T.doc(chuDoc(v.x)); }, 250);
        if (!v.x.mot) hen(function () { T.doc(v.x.v.zh); }, 1500);

        sk.duoi.innerHTML = '';
        var tiep = T.tao('button', 'tn-nut tn-nut-chinh', st.i + 1 >= st.bo.length ? 'Xem kết quả 🏆' : 'Chữ tiếp theo ▶');
        tiep.type = 'button';
        tiep.addEventListener('click', function () { huy(); chuMoi(); });
        sk.duoi.appendChild(tiep);
        setTimeout(function () { try { tiep.focus({ preventScroll: true }); } catch (e) { /* */ } }, 60);
      }

      function ketThuc() {
        huy();
        if (!dang) return;
        sk.deBai('');
        var tong = st.bo.length;
        T.ketQua(sk, KEY, {
          diem: st.diem, dung: st.dung, tong: tong, chuoi: st.dai, // sao theo so chu dung ngay lan dau (khong tang sao vi 'thang')
          loi: st.dung === tong ? 'Ghép đúng hết ngay lần đầu!' : 'Ghép xong cả màn!',
          saiDs: st.sai
        }, batDau);
        // Bang on: moi chu kem pinyin dung — chu lam lai moi dung danh dau cam
        var kq = sk.san.querySelector('.tn-ketqua');
        if (kq) {
          var bang = T.tao('div', 'py-bang', '<b>Các chữ trong màn:</b><ol>' + st.bo.map(function (x, j) {
            return '<li class="' + (st.kq[j] ? 'is-dung' : 'is-gan') + '"><span lang="zh">' + T.esc(x.c) + '</span><i>' + T.esc(x.py.toLowerCase()) + '</i></li>';
          }).join('') + '</ol>');
          bang.addEventListener('click', function (e) {
            var li = e.target.closest('li');
            if (!li) return;
            var x = st.bo[Array.prototype.indexOf.call(li.parentNode.children, li)];
            if (x) T.doc(chuDoc(x));
          });
          var chen = kq.querySelector('.tn-kq-on') || kq.querySelector('.tn-nut');
          kq.insertBefore(bang, chen);
        }
      }

      gioiThieu();
      return { dung: function () { dang = false; huy(); } };
    }
  });
})();
