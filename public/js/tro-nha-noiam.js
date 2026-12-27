/* ══════════════════════════════════════════════════════════════════
   NOI CHU – AM 连一连 (2026-12-27) — tro tu choi o nha (/game), co man (1 bai = 1 man, game-hub.js CO_MAN)
   ------------------------------------------------------------------
   Co gui anh mot tro tren dien thoai (bang o lan lon chu Han va pinyin, cham chu roi cham am cua no) va dan
   "lam game nhu nay nhung giao dien dep hon". Lam lai theo LOI CHOI, giao dien tu ve.
   · Moi van 1–3 bang. Bang = cac cap chu Han ↔ pinyin (co dau) tron lan. Cham 1 o roi cham o cung cap:
     dung -> 2 o no tung, cap bay xuong "Giỏ chữ" (pinyin tren, chu duoi; cham de nghe lai) + doc chu.
     sai -> 2 o rung do; Vừa/Khó tru 2 giay.
   · Bang khong bao gio co 2 chu cung 1 am co dau (是/事 shì) — chi co 1 cach noi dung.
   · Muc do (T.muc): so cap moi bang Dễ 4·5·6 / Vừa 5·6·8 / Khó 6·8·8; gio moi bang T.gio(5 giay/cap).
     O BAY ⚠️: Vừa (bang 3) va Khó (bang 2, 3) them 1–2 o pinyin khong co chu nao — am de nham cua mot chu
     tren bang (doi thanh dieu, hoac zh/z, ch/c, sh/s…). Xong bang thi o bay lo mat.
   · Vui: combo chung (tro-nha.js), cap vang ⭐ (tu bang 2: dung duoc x2 diem va +5 giay),
     goi y 💡 moi bang 1 lan (−5 diem), xong bang som duoc thuong diem theo giay con lai.
   · Sao man = so chu noi dung ngay lan dau / tong so chu. Chu noi sai -> tu chua chu vao lich on (T.keuSai).
   Tach am tu pinyin tu vung bai (TachAm), loc am co that (PhatAmDe, AM_TIET).
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha, TA = window.TachAm, PA = window.PhatAmDe;
  if (!T || !TA || !PA) return;

  var KEY = 'noiam', TOI_THIEU = 4;
  var NHE = '的了吗呢吧么们啊着嘛呀';
  var GOC_THANH = { '一': 1, '不': 4 };
  var CAP_DAU = [['zh', 'z'], ['ch', 'c'], ['sh', 's'], ['zh', 'j'], ['ch', 'q'], ['sh', 'x'], ['n', 'l'], ['r', 'l'],
    ['b', 'p'], ['d', 't'], ['g', 'k'], ['j', 'q'], ['f', 'h']];
  var KE_HOACH = { de: [4, 5, 6], vua: [5, 6, 8], kho: [6, 8, 8] };
  var BAY = { de: [0, 0, 0], vua: [0, 0, 1], kho: [0, 1, 2] };

  function goc(py) { return PA.boThanh(String(py || '')).toLowerCase(); }
  function datDau(g, th) { return th ? PA.datThanh(g, th) : g; }
  function coThat(g, th) { // am + thanh co chu that (am-tiet.js); thieu bang thi chi xet am
    var A = window.AM_TIET;
    if (!PA.laAmTiet(g)) return false;
    return A ? !!A[g + th] : true;
  }

  function gomChu(vocab) {
    var ra = [], co = {};
    vocab.forEach(function (v) {
      var py = v.pyGoc || v.py;
      if (!py || !v.zh) return;
      var am = null;
      try { am = TA.tachTu(py, v.zh); } catch (e) { am = null; }
      if (!am) return;
      am.forEach(function (a) {
        if (!a.han || a.nhi || a.han.length !== 1 || co[a.han]) return;
        var g = goc(a.py), th = GOC_THANH[a.han] || PA.layThanh(a.py);
        if (!PA.laAmTiet(g)) return;
        if (!th && NHE.indexOf(a.han) === -1) return; // chu doc nhe trong tu (学生) -> bo, tranh day sai am goc
        co[a.han] = 1;
        ra.push({ c: a.han, g: g, th: th, k: g + th, py: datDau(g, th), v: v, mot: Array.from(v.zh).length === 1 });
      });
    });
    return ra;
  }
  function chuDoc(x) {
    var A = window.AM_TIET;
    if (x.th && A && A[x.k]) return A[x.k];
    return x.mot ? x.c : x.v.zh;
  }
  // Am bay cho chu x: doi thanh (Vừa) hoac doi thanh mau de nham (Khó uu tien), khong trung am nao tren bang
  function amBay(x, daCo, uuDau) {
    var p = PA.tach(x.g), ung = [];
    CAP_DAU.forEach(function (c) {
      var moi = c[0] === p.dau ? c[1] : c[1] === p.dau ? c[0] : null;
      if (moi && coThat(moi + p.cuoi, x.th)) ung.push({ g: moi + p.cuoi, th: x.th, dau: 1 });
    });
    [1, 2, 3, 4].forEach(function (th) { if (th !== x.th && coThat(x.g, th)) ung.push({ g: x.g, th: th, dau: 0 }); });
    ung = T.tron(ung).filter(function (u) { return !daCo[u.g + u.th]; });
    if (uuDau) ung.sort(function (a, b) { return b.dau - a.dau; });
    return ung[0] ? { k: ung[0].g + ung[0].th, py: datDau(ung[0].g, ung[0].th) } : null;
  }

  T.dangKy({
    key: KEY,
    ten: 'Nối chữ – âm 连一连',
    emoji: '🔗',
    chu: '连',
    nen: 'linear-gradient(160deg,#e6f6ee 0%,#9fd8c0 55%,#2f8f74 100%)',
    moTa: 'Bảng ô trộn lẫn chữ Hán và pinyin: chạm chữ rồi chạm đúng âm của nó. Coi chừng ô bẫy âm dễ nhầm!',
    canToiThieu: 3,
    mo: function (hop, o) {
      var dsChu = gomChu(o.vocab);
      if (dsChu.length < TOI_THIEU) {
        if (window.NhacNen) window.NhacNen.tat();
        hop.innerHTML = '<div class="tn-thieu na-thieu"><div class="na-thieu-ic" aria-hidden="true">🔗</div>' +
          '<p>Bài này mới có <b>' + dsChu.length + '</b> chữ dùng được — “Nối chữ – âm” cần ít nhất <b>' + TOI_THIEU + '</b> chữ.</p>' +
          '<p>Em chọn màn khác hoặc chọn thêm bài nhé!</p></div>';
        return { dung: function () { } };
      }
      var sk = T.khung(hop, this, { gio: true });
      var st = null, hens = [], dang = true, dh = null;
      function hen(fn, ms) { hens.push(setTimeout(fn, ms)); }
      function huy() { hens.forEach(clearTimeout); hens = []; if (dh) { dh.dung(); dh = null; } }

      // Chia chu thanh cac bang: moi chu 1 lan / van, bang khong co 2 chu cung am co dau
      function chiaBang() {
        var muc = T.muc().id, kh = KE_HOACH[muc], con = T.tron(dsChu.slice()), bangs = [];
        for (var b = 0; b < kh.length && con.length >= 3; b++) {
          var bang = [], am = {}, du = [];
          con.forEach(function (x) {
            if (bang.length < kh[b] && !am[x.k]) { bang.push(x); am[x.k] = 1; } else du.push(x);
          });
          con = du;
          if (bang.length >= 3) bangs.push(bang);
        }
        return bangs;
      }

      function gioiThieu() {
        huy();
        T.manMoi(sk, {
          ic: '<span class="na-moi-vd" aria-hidden="true"><b lang="zh">种</b><i>＋</i><u>zhǒng</u><i>→</i><span class="na-moi-kq"><small>zhǒng</small><b lang="zh">种</b></span></span>',
          ten: 'Nối chữ – âm 连一连',
          luat: 'Chạm <b>1 chữ Hán</b> rồi chạm <b>đúng pinyin</b> của nó (hoặc ngược lại). Đúng thì cặp bay vào <b>giỏ chữ</b> và được nghe đọc. ' +
            'Dọn sạch bảng trước khi hết giờ — còn nhiều giây thì được thưởng thêm điểm. ' +
            '<span class="na-ghi">⭐ Cặp vàng: điểm ×2, thêm 5 giây · 💡 gợi ý 1 lần mỗi bảng · ⚠️ mức Vừa/Khó có <b>ô bẫy</b>: pinyin gần giống nhưng không có chữ nào!</span>',
          nut: 'Bắt đầu ▶'
        }, batDau);
      }

      function batDau() {
        huy();
        var bangs = chiaBang();
        st = { bangs: bangs, b: 0, diem: 0, dung: 0, tong: 0, sai: [], ds: [], dai: 0 };
        bangs.forEach(function (x) { st.tong += x.length; });
        bangMoi();
      }

      function bangMoi() {
        huy();
        if (!dang) return;
        var ds = st.bangs[st.b], muc = T.muc().id;
        var o = [], daCo = {};
        ds.forEach(function (x, i) {
          daCo[x.k] = 1;
          x.lan = 0; // so lan noi sai lien quan chu nay
          o.push({ loai: 'c', x: x, i: i }, { loai: 'p', x: x, i: i });
        });
        var soBay = Math.min(BAY[muc][st.b] || 0, ds.length - 2);
        T.tron(ds.slice()).slice(0, soBay).forEach(function (x) {
          var b = amBay(x, daCo, muc === 'kho');
          if (b) { daCo[b.k] = 1; o.push({ loai: 'p', bay: 1, py: b.py }); }
        });
        o = T.tron(o);
        var vang = st.b >= 1 ? ds[Math.floor(Math.random() * ds.length)] : null;
        var b = { ds: ds, o: o, con: ds.length, chon: null, vang: vang, goiY: false, khoa: false };
        st.bang = b;

        sk.san.innerHTML = '';
        sk.duoi.innerHTML = '';
        veDe();
        var cot = o.length > 16 ? 5 : o.length > 9 ? 4 : 3;
        var luoi = T.tao('div', 'na-luoi');
        luoi.style.setProperty('--cot', cot);
        o.forEach(function (t, j) {
          var nut = T.tao('button', 'na-o ' + (t.loai === 'c' ? 'na-chu' : 'na-am') + (vang && t.loai === 'c' && t.x === vang ? ' na-vang' : ''),
            t.loai === 'c' ? '<span lang="zh">' + T.esc(t.x.c) + '</span>' : '<span>' + T.esc(t.bay ? t.py : t.x.py) + '</span>');
          nut.type = 'button';
          nut.setAttribute('aria-pressed', 'false');
          nut.setAttribute('data-j', j);
          if (t.loai === 'c') nut.setAttribute('lang', 'zh-CN');
          t.nut = nut;
          luoi.appendChild(nut);
        });
        luoi.addEventListener('click', function (e) {
          var n = e.target.closest('.na-o');
          if (n) cham(o[+n.getAttribute('data-j')]);
        });
        sk.san.appendChild(luoi);

        var chan = T.tao('div', 'na-chan');
        var gio = T.tao('div', 'na-gio', '<b class="na-gio-ten">🧺 Giỏ chữ</b><div class="na-gio-ds" aria-live="polite"></div>');
        var nutGoi = T.tao('button', 'na-goi', '💡 Gợi ý <small>−5</small>');
        nutGoi.type = 'button';
        nutGoi.addEventListener('click', goiY);
        chan.appendChild(gio);
        chan.appendChild(nutGoi);
        sk.duoi.appendChild(chan);
        b.gio = gio.querySelector('.na-gio-ds');
        b.nutGoi = nutGoi;

        var giay = T.gio(ds.length * 5 + 6, 12);
        dh = T.demNguoc(giay, function (n) { sk.gio(Math.max(0, n)); }, hetGio);
        sk.bay('Bảng ' + (st.b + 1) + (soBay ? ' · có ⚠️ ô bẫy!' : ''), 'tang');
      }

      function veDe() {
        var b = st.bang, cham = '';
        for (var i = 0; i < st.bangs.length; i++) cham += '<i class="' + (i < st.b ? 'xong' : i === st.b ? 'dang' : '') + '"></i>';
        sk.deBai('<span class="na-de"><span class="na-cham" aria-hidden="true">' + cham + '</span>' +
          '<b>Bảng ' + (st.b + 1) + '/' + st.bangs.length + '</b><span>còn ' + b.con + ' cặp</span></span>');
        sk.diem(st.diem);
      }

      function boChon() {
        var b = st.bang;
        if (b.chon) { b.chon.nut.classList.remove('is-chon'); b.chon.nut.setAttribute('aria-pressed', 'false'); }
        b.chon = null;
      }

      function cham(t) {
        var b = st.bang;
        if (!t || t.xong || b.khoa || !dang) return;
        if (!b.chon) { chon(t); return; }
        if (b.chon === t) { boChon(); return; }
        if (b.chon.loai === t.loai) { boChon(); chon(t); return; } // cung loai: doi o dang chon
        var a = b.chon, c = a.loai === 'c' ? a : t, p = a.loai === 'c' ? t : a;
        boChon();
        if (!p.bay && p.x === c.x) dungCap(c, p); else saiCap(c, p);
      }
      function chon(t) {
        st.bang.chon = t;
        t.nut.classList.add('is-chon');
        t.nut.setAttribute('aria-pressed', 'true');
        if (t.loai === 'p' && !t.bay) T.keu(520, 0.05, 'triangle', 0.04);
        else T.keu(440, 0.05, 'triangle', 0.04);
      }

      function dungCap(c, p) {
        var b = st.bang, x = c.x, dauTien = x.lan === 0;
        c.xong = p.xong = true;
        [c.nut, p.nut].forEach(function (n) { n.classList.add('is-dung'); n.disabled = true; });
        hen(function () { [c.nut, p.nut].forEach(function (n) { n.classList.add('is-xong'); }); }, 380);
        b.con--;
        var them = 10 + Math.min(T.combo(), 5) * 2;
        if (dauTien) { st.dung++; T.keuDung(false, x.v); } else { them = 4; T.keuDung(true); }
        if (b.vang === x) { them *= 2; if (dh) dh.them(5); sk.bay('⭐ Cặp vàng! ×2 · +5 giây', 'vang'); }
        st.diem += them;
        st.ds.push({ x: x, dung: dauTien });
        T.doc(chuDoc(x));
        var the = T.tao('button', 'na-the' + (dauTien ? '' : ' is-gan') + (b.vang === x ? ' na-vang' : ''),
          '<small>' + T.esc(x.py) + '</small><b lang="zh">' + T.esc(x.c) + '</b>');
        the.type = 'button';
        the.setAttribute('aria-label', x.c + ' ' + x.py + ' — nghe lại');
        the.addEventListener('click', function () { T.doc(chuDoc(x)); });
        b.gio.appendChild(the);
        b.gio.scrollLeft = b.gio.scrollWidth;
        veDe();
        if (!b.con) xongBang(false);
      }

      function saiCap(c, p) {
        var b = st.bang, x = c.x;
        [c.nut, p.nut].forEach(function (n) { n.classList.remove('is-sai'); void n.offsetWidth; n.classList.add('is-sai'); });
        hen(function () { [c.nut, p.nut].forEach(function (n) { n.classList.remove('is-sai'); }); }, 520);
        if (x.lan === 0) { st.sai.push(x.v); T.keuSai(x.v); } else T.keu(180, 0.22, 'square');
        x.lan++;
        if (T.muc().id !== 'de' && dh) { dh.them(-2); sk.bay(p.bay ? '⚠️ Ô bẫy! −2 giây' : '−2 giây', 'sai'); }
        else sk.bay(p.bay ? '⚠️ Ô bẫy rồi!' : 'Chưa đúng!', 'sai');
        T.rung(90);
      }

      function goiY() {
        var b = st.bang;
        if (b.goiY || b.khoa) return;
        var con = b.o.filter(function (t) { return !t.xong && !t.bay && t.loai === 'c'; });
        if (!con.length) return;
        b.goiY = true;
        b.nutGoi.disabled = true;
        var c = con[Math.floor(Math.random() * con.length)];
        var p = b.o.filter(function (t) { return t.loai === 'p' && !t.bay && t.x === c.x; })[0];
        st.diem = Math.max(0, st.diem - 5);
        c.x.lan = Math.max(c.x.lan, 1); // da xem goi y: khong tinh dung ngay lan dau
        veDe();
        [c.nut, p.nut].forEach(function (n) { n.classList.add('is-goi'); });
        hen(function () { [c.nut, p.nut].forEach(function (n) { n.classList.remove('is-goi'); }); }, 1800);
      }

      function hetGio() {
        var b = st.bang;
        if (!b || b.khoa) return;
        xongBang(true);
      }

      function xongBang(het) {
        var b = st.bang;
        b.khoa = true;
        var conGiay = dh ? Math.max(0, dh.con()) : 0;
        if (dh) { dh.dung(); dh = null; }
        b.nutGoi.disabled = true;
        // o bay lo mat
        b.o.forEach(function (t) { if (t.bay) { t.nut.classList.add('is-bay'); t.nut.disabled = true; t.nut.innerHTML += '<em>⚠️</em>'; } });
        if (het) {
          // het gio: cap con lai lo dap an, vao gio voi mau cam, vao lich on
          b.o.forEach(function (t) {
            if (t.xong || t.bay || t.loai !== 'c') return;
            if (t.x.lan === 0) { st.sai.push(t.x.v); if (window.NhoTu) window.NhoTu.ghi(t.x.v, false); }
            st.ds.push({ x: t.x, dung: false });
            var the = T.tao('span', 'na-the is-gan', '<small>' + T.esc(t.x.py) + '</small><b lang="zh">' + T.esc(t.x.c) + '</b>');
            b.gio.appendChild(the);
          });
          b.o.forEach(function (t) { if (!t.xong && !t.bay) { t.nut.disabled = true; t.nut.classList.add('is-het'); } });
          T.keu(220, 0.3, 'sawtooth', 0);
          sk.bay('⏰ Hết giờ!', 'sai');
        } else {
          var thuong = conGiay * 2;
          st.diem += thuong;
          veDe();
          T.keuThang && T.keuThang();
          sk.bay('Sạch bảng! ' + (thuong ? '+' + thuong + ' điểm thưởng' : ''), 'vang');
        }
        hen(function () {
          st.b++;
          if (st.b < st.bangs.length) bangMoi(); else ketThuc();
        }, het ? 2200 : 1500);
      }

      function ketThuc() {
        huy();
        if (!dang) return;
        sk.deBai('');
        sk.gio('—');
        T.ketQua(sk, KEY, {
          diem: st.diem, dung: st.dung, tong: st.tong,
          loi: st.dung === st.tong ? 'Nối đúng hết ngay lần đầu!' : 'Xong ' + st.bangs.length + ' bảng!',
          saiDs: st.sai
        }, batDau);
        var kq = sk.san.querySelector('.tn-ketqua');
        if (!kq) return;
        var bang = T.tao('div', 'na-on', '<b>Các chữ trong màn:</b><ol>' + st.ds.map(function (d, j) {
          return '<li class="' + (d.dung ? 'is-dung' : 'is-gan') + '" data-j="' + j + '"><span lang="zh">' + T.esc(d.x.c) + '</span><i>' + T.esc(d.x.py) + '</i></li>';
        }).join('') + '</ol>');
        bang.addEventListener('click', function (e) {
          var li = e.target.closest('li');
          if (li) T.doc(chuDoc(st.ds[+li.getAttribute('data-j')].x));
        });
        kq.insertBefore(bang, kq.querySelector('.tn-kq-on') || kq.querySelector('.tn-nut'));
      }

      gioiThieu();
      return { dung: function () { dang = false; huy(); } };
    }
  });
})();
