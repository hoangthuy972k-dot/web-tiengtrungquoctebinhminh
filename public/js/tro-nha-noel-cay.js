/* ══════════════════════════════════════════════════════════════════
   🎄 TRANG TRI CAY THONG THEO LOI 听一听，装饰圣诞树 — tro luyen NGHE mua Noel (trang /game)
   ------------------------------------------------------------------
   May DOC mot cau tieng Trung ("红色的球在上边。"), em chon dung mon do trong khay roi cham
   (hoac keo tha) vao dung cho tren cay: 上边 · 下边 · 左边 · 右边 · 中间.
   Cap 1 (cau 1–4): mau + do vat + vi tri. Cap 2 (cau 5–10): to/nho, so luong (两个…), hai ve.
   Dung: do bay len cay + lap lanh, hien cau kem pinyin + nghia. Sai: do nay ve khay, mat 1 tim,
   cho dung nhap nhay (treo lai cho dung, khong duoc diem). Xong 10 cau -> cay sang den, 圣诞快乐！

   Tro nay dung BANG TU RIENG (khong lay tu vung cua bai da chon) -> man gioi thieu co bang
   "Tu can biet" (chu Han + pinyin + nghia, cham de nghe). Pinyin chi co o bang tu va o phan
   chua bai; cau dang hoi thi khong bao gio hien pinyin.

   Giong doc: window.DocZh.doc (doc-zh.js) neu co, khong thi T.doc. May khong doc duoc tieng Trung
   (khong co giong zh / loi / khong thay su kien start) -> tu hien chu Han cua cau, khong tru diem.
   Chi hien trong mua Noel (1/12 – 10/1, gio VN) hoac khi them ?noel=1 vao dia chi.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var T = window.TroNha;
  if (!T) return;

  function trongMua() {
    try { if (/[?&]noel=1\b/.test(location.search)) return true; } catch (e) { /* bo qua */ }
    var d = new Date(Date.now() + 7 * 3600 * 1000); // gio Viet Nam
    var m = d.getUTCMonth() + 1, ngay = d.getUTCDate();
    return m === 12 || (m === 1 && ngay <= 10);
  }
  if (!trongMua()) return;

  var KEY = 'noel-cay';
  var TIM = 3;
  var SO_CAU = 10;        // 10 cau lenh moi van
  var SO_KHAY = 8;        // so mon trong khay moi cau
  var PHAT_XEM = 5;       // bam "Xem chu": cau do bi tru 5 diem
  var VIEN = '#2b1d3a';
  var W = 320, H = 350;   // khung toa do cua cay (viewBox)

  /* ---------- bang tu co dinh cua tro ---------- */
  var MAU = {
    do:    { zh: '红色', py: 'hóngsè',  vn: 'đỏ',         ma: '#e2553f' },
    lam:   { zh: '蓝色', py: 'lánsè',   vn: 'xanh dương', ma: '#4f7fd0' },
    vang:  { zh: '黄色', py: 'huángsè', vn: 'vàng',       ma: '#f6c24a' },
    luc:   { zh: '绿色', py: 'lǜsè',    vn: 'xanh lá',    ma: '#5fd16f' },
    tim:   { zh: '紫色', py: 'zǐsè',    vn: 'tím',        ma: '#9a5fd0' },
    trang: { zh: '白色', py: 'báisè',   vn: 'trắng',      ma: '#fbfbff' }
  };
  // mau: cac mau mon do nay co the mang (rong = khong noi mau, vd 星星 / 糖)
  var DO = {
    cau:    { zh: '球',   py: 'qiú',      vn: 'quả cầu',    mau: ['do', 'lam', 'vang', 'luc', 'tim', 'trang'], vd: 'do' },
    sao:    { zh: '星星', py: 'xīngxing', vn: 'ngôi sao',   mau: [], vd: '' },
    chuong: { zh: '铃铛', py: 'língdang', vn: 'cái chuông', mau: ['vang', 'do', 'lam', 'trang'], vd: 'vang' },
    qua:    { zh: '礼物', py: 'lǐwù',     vn: 'hộp quà',    mau: ['do', 'lam', 'luc', 'tim'], vd: 'lam' },
    tat:    { zh: '袜子', py: 'wàzi',     vn: 'chiếc tất',  mau: ['do', 'luc', 'lam', 'tim'], vd: 'luc' },
    keo:    { zh: '糖',   py: 'táng',     vn: 'cây kẹo',    mau: [], vd: '' }
  };
  var VT = {
    tren: { zh: '上边', py: 'shàngbian', vn: 'phía trên', o: 'ở phía trên' },
    duoi: { zh: '下边', py: 'xiàbian',   vn: 'phía dưới', o: 'ở phía dưới' },
    trai: { zh: '左边', py: 'zuǒbian',   vn: 'bên trái',  o: 'ở bên trái' },
    phai: { zh: '右边', py: 'yòubian',   vn: 'bên phải',  o: 'ở bên phải' },
    giua: { zh: '中间', py: 'zhōngjiān', vn: 'ở giữa',    o: 'ở giữa' }
  };
  var DINH = { zh: '最上边', py: 'zuì shàngbian', vn: 'trên cùng', o: 'ở trên cùng' }; // ngoi sao tren dinh cay
  var CO = { to: { zh: '大', py: 'dà', vn: 'to' }, nho: { zh: '小', py: 'xiǎo', vn: 'nhỏ' } };
  var SO = {
    1: { zh: '一个', py: 'yí ge',    vn: 'một' },
    2: { zh: '两个', py: 'liǎng ge', vn: 'hai' },   // 两个, khong phai 二个
    3: { zh: '三个', py: 'sān ge',   vn: 'ba' }
  };

  /* Cho treo tren cay (toa do theo viewBox 320×350). hop = [x, y, rong, cao] cua o cham;
     cho = cac diem treo lan luot; dinh = dinh cay, danh rieng cho ngoi sao (最上边). */
  var VUNG = {
    tren: { hop: [108, 2, 104, 132],  cho: [[160, 76], [136, 108], [184, 108]], dinh: [160, 21] },
    giua: { hop: [120, 140, 80, 92],  cho: [[160, 160], [138, 190], [182, 190], [160, 212]] },
    trai: { hop: [44, 156, 72, 96],   cho: [[92, 180], [66, 206], [100, 210], [80, 238]] },
    phai: { hop: [204, 156, 72, 96],  cho: [[228, 180], [254, 206], [220, 210], [240, 238]] },
    duoi: { hop: [96, 254, 128, 64],  cho: [[118, 276], [160, 268], [202, 276], [160, 298]] }
  };

  function ngau(a) { return a[Math.floor(Math.random() * a.length)]; }
  function f(n) { return Math.round(n * 10) / 10; }
  function pt(v, tong) { return (v / tong * 100).toFixed(2) + '%'; }
  function hoaDau(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  /* ---------- mon do: { d: do vat, m: mau, c: to|nho|'', n: so luong } ---------- */
  function mon(d, m, c, n) { return { d: d, m: m || '', c: c || '', n: n || 1 }; }
  function ma(it) { return it.d + '|' + it.m + '|' + it.c + '|' + it.n; }

  /* ---------- ghep cau dung ngu phap: [两个][红色的][大]球 + 在 + 上边 ---------- */
  function cum(it, noiSo) {
    var d = DO[it.d], m = it.m ? MAU[it.m] : null, c = it.c ? CO[it.c] : null, s = noiSo ? SO[it.n] : null;
    return {
      zh: (s ? s.zh : '') + (m ? m.zh + '的' : '') + (c ? c.zh : '') + d.zh,
      py: [s ? s.py : '', m ? m.py + ' de' : '', c ? c.py : '', d.py].filter(Boolean).join(' '),
      vn: [s ? s.vn : '', d.vn, c ? c.vn : '', m ? 'màu ' + m.vn : ''].filter(Boolean).join(' ')
    };
  }
  function cauCua(phan, noiSo) {
    var ve = phan.map(function (p) {
      var c = cum(p.mon, noiSo), v = p.dinh ? DINH : VT[p.vt];
      return { zh: c.zh + '在' + v.zh, py: c.py + ' zài ' + v.py, vn: c.vn + ' ' + v.o };
    });
    return {
      zh: ve.map(function (v) { return v.zh; }).join('，') + '。',
      py: hoaDau(ve.map(function (v) { return v.py; }).join(', ')) + '.',
      vn: hoaDau(ve.map(function (v) { return v.vn; }).join(', ')) + '.'
    };
  }

  /* ---------- len ke hoach 1 van: 10 cau, moi cau 1–2 ve, khong tran cho treo ---------- */
  function thuKeHoach() {
    var con = { tren: 3, giua: 4, trai: 4, phai: 4, duoi: 4 }, dinhTrong = true, daCo = {}, hong = false;
    function moiMon(dsDo, c, n) { // mon chua xuat hien trong van nay (theo do vat + mau)
      for (var t = 0; t < 40; t++) {
        var d = ngau(dsDo), m = DO[d].mau.length ? ngau(DO[d].mau) : '';
        if (daCo[d + '|' + m]) continue;
        daCo[d + '|' + m] = 1;
        return mon(d, m, c, n);
      }
      hong = true;
      return mon('cau', 'do', c, n);
    }
    // cap 1: 4 cau don; cap 2: to/nho, so luong, hai ve, …, cau cuoi la hai ve co so luong
    var kieu = ['don', 'don', 'don', 'don', 'co', 'so', 'hai'].concat(T.tron(['co', 'so'])).concat(['haiSo']);
    var soDs = T.tron([2, 3]);
    var saoO = Math.random() < 0.5 ? Math.floor(Math.random() * 4) : 6; // ngoi sao: 1 cau don hoac cau hai ve
    daCo['sao|'] = 1;
    var ds = kieu.map(function (k, i) {
      var phan = [], a, b;
      if (k === 'don') phan.push({ mon: i === saoO ? mon('sao') : moiMon(['cau', 'cau', 'qua', 'tat', 'chuong', 'keo']) });
      else if (k === 'co') phan.push({ mon: moiMon(['cau', 'cau', 'qua'], ngau(['to', 'nho'])) });
      else if (k === 'so') phan.push({ mon: moiMon(['cau', 'cau', 'chuong'], '', soDs.pop()) });
      else if (k === 'hai') {
        a = i === saoO ? mon('sao') : moiMon(['cau', 'qua', 'tat', 'chuong']);
        // ve sau: cung loai do nhung khac mau (nghe ky mau), hoac mot mon khac han
        b = moiMon(a.d !== 'sao' && Math.random() < 0.5 ? [a.d] : ['qua', 'tat', 'chuong', 'keo', 'cau'].filter(function (d) { return d !== a.d; }));
        phan.push({ mon: a }, { mon: b });
      } else { // haiSo: 一个…的球在…，两个…的球在…
        var ns = T.tron([1, 2]);
        phan.push({ mon: moiMon(['cau'], '', ns[0]) }, { mon: moiMon(['cau'], '', ns[1]) });
      }
      return { kieu: k, cap: i < 4 ? 1 : 2, coSo: k === 'so' || k === 'haiSo', phan: phan };
    });
    if (hong) return null;
    // chia cho treo: mon can nhieu cho xep truoc; hai ve cua mot cau o hai cho khac nhau
    var tatCa = [];
    ds.forEach(function (q, so) { q.phan.forEach(function (p) { tatCa.push({ p: p, q: q, so: so }); }); });
    var uuTien = function (x) { return x.p.mon.d === 'sao' ? 9 : x.p.mon.n; }; // ngoi sao xep truoc de chac chan duoc dinh cay
    tatCa = T.tron(tatCa).sort(function (x, y) { return uuTien(y) - uuTien(x); });
    for (var i = 0; i < tatCa.length; i++) {
      var p = tatCa[i].p, anhEm = tatCa[i].q.phan, ke = [ds[tatCa[i].so - 1], ds[tatCa[i].so + 1]];
      var trung = function (r) { return anhEm.some(function (x) { return x !== p && x.vt === r; }); };
      if (p.mon.d === 'sao' && dinhTrong && !trung('tren')) { p.vt = 'tren'; p.dinh = true; dinhTrong = false; continue; } // ngoi sao luon len dinh cay (最上边)
      var ung = Object.keys(con).filter(function (r) { return con[r] >= p.mon.n && !trung(r); });
      if (!ung.length) return null;
      // uu tien cho con trong nhieu; tranh hai cau lien nhau cung mot cho (de bi doan)
      var nang = function (r) {
        var lap = ke.some(function (q2) { return q2 && q2.phan.some(function (x2) { return x2.vt === r; }); });
        return con[r] * con[r] * (lap ? 0.1 : 1);
      };
      var tong = 0, r0 = ung[0];
      ung.forEach(function (r) { tong += nang(r); });
      var x = Math.random() * tong;
      for (var j = 0; j < ung.length; j++) { x -= nang(ung[j]); if (x <= 0) { r0 = ung[j]; break; } }
      p.vt = r0; con[r0] -= p.mon.n;
    }
    ds.forEach(function (q) {
      var c = cauCua(q.phan, q.coSo);
      q.zh = c.zh; q.py = c.py; q.vn = c.vn;
      q.khay = khayCho(q);
    });
    return ds;
  }
  function keHoach() {
    for (var lan = 0; lan < 60; lan++) { var k = thuKeHoach(); if (k) return k; }
    return thuKeHoach() || [];
  }

  /* Khay 8 mon: mon dung + cac mon "gan giong" (cung do khac mau, cung mau khac do, khac so luong, khac co) */
  function khayCho(q) {
    var ds = [], thay = {};
    function them(it) { if (!it) return; var k = ma(it); if (thay[k] || ds.length >= SO_KHAY) return; thay[k] = 1; ds.push(it); }
    function mauKhac(d, m) { var c = DO[d].mau.filter(function (x) { return x !== m; }); return c.length ? ngau(c) : ''; }
    function hop(d, m) { return !DO[d].mau.length ? '' : DO[d].mau.indexOf(m) !== -1 ? m : ngau(DO[d].mau); } // mau hop voi do vat
    var uu1 = [], uu2 = [];
    q.phan.forEach(function (p, i) {
      var it = p.mon, kia = q.phan[1 - i] && q.phan[1 - i].mon, d2, m2;
      if (q.coSo) {
        if (kia) uu1.push(mon(it.d, it.m, '', kia.n));           // dao so luong giua hai ve
        [1, 2, 3].forEach(function (n) { uu1.push(mon(it.d, it.m, '', n)); });
        m2 = mauKhac(it.d, it.m);
        uu2.push(mon(it.d, m2, '', it.n));
        d2 = it.d === 'cau' ? 'chuong' : 'cau';
        uu2.push(mon(d2, hop(d2, it.m), '', it.n));
        uu2.push(mon(it.d, m2, '', it.n === 2 ? 3 : 2));
      } else if (q.kieu === 'co') {
        var nguoc = it.c === 'to' ? 'nho' : 'to';
        uu1.push(mon(it.d, it.m, nguoc));
        m2 = mauKhac(it.d, it.m);
        uu1.push(mon(it.d, m2, it.c));
        uu2.push(mon(it.d, m2, nguoc));
        d2 = it.d === 'cau' ? 'qua' : 'cau';
        uu2.push(mon(d2, hop(d2, it.m), it.c)); uu2.push(mon(d2, hop(d2, it.m), nguoc));
      } else {
        if (DO[it.d].mau.length) uu1.push(mon(it.d, mauKhac(it.d, it.m)));
        var khac = Object.keys(DO).filter(function (d) { return d !== it.d && (!it.m || DO[d].mau.indexOf(it.m) !== -1); });
        if (khac.length) { d2 = ngau(khac); uu1.push(mon(d2, hop(d2, it.m))); }
        if (DO[it.d].mau.length) uu2.push(mon(it.d, mauKhac(it.d, it.m)));
      }
    });
    q.phan.forEach(function (p) { them(p.mon); });
    uu1.forEach(them); uu2.forEach(them);
    for (var thu = 0; ds.length < SO_KHAY && thu < 120; thu++) {
      var d = ngau(q.coSo ? ['cau', 'cau', 'chuong'] : q.kieu === 'co' ? ['cau', 'cau', 'qua'] : Object.keys(DO));
      them(mon(d, DO[d].mau.length ? ngau(DO[d].mau) : '', q.kieu === 'co' ? ngau(['to', 'nho']) : '', q.coSo ? ngau([1, 2, 3]) : 1));
    }
    return T.tron(ds);
  }

  /* ---------- hinh ve tay (SVG, net dam #2b1d3a cung kieu cua web) — khung 48×48 ---------- */
  function net(d, m) {
    var c = (m && MAU[m] && MAU[m].ma) || '#f6c24a';
    if (d === 'cau') {
      return '<rect x="20" y="4" width="8" height="8" rx="2" fill="#f6c24a" stroke="' + VIEN + '" stroke-width="2.5"/>' +
        '<circle cx="24" cy="28" r="15" fill="' + c + '" stroke="' + VIEN + '" stroke-width="3"/>' +
        '<path d="M14.5 25c1-5 4.5-8.5 9-9.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"/>' +
        '<path d="M35 33c-2.5 4-6 6.5-10 7" fill="none" stroke="' + VIEN + '" stroke-width="2.5" stroke-linecap="round" opacity=".22"/>';
    }
    if (d === 'sao') {
      return '<path d="M24 5 L28.9 18.2 L43 18.9 L32 27.7 L35.7 41.3 L24 33.5 L12.3 41.3 L16 27.7 L5 18.9 L19.1 18.2 Z" fill="#f6c24a" stroke="' + VIEN + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M19 22c1-2 2.5-3.5 5-4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>';
    }
    if (d === 'chuong') {
      return '<circle cx="24" cy="38.5" r="4.5" fill="#b06f12" stroke="' + VIEN + '" stroke-width="2.5"/>' +
        '<circle cx="24" cy="7.5" r="3.5" fill="none" stroke="' + VIEN + '" stroke-width="2.5"/>' +
        '<path d="M24 10.5c-8 0-11 7-11 15 0 4-2 6.5-5.5 9.5h33c-3.5-3-5.5-5.5-5.5-9.5 0-8-3-15-11-15z" fill="' + c + '" stroke="' + VIEN + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M17.5 21c.5-3 2.5-5.5 5.5-6" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".75"/>' +
        '<path d="M12 29.5h24" stroke="' + VIEN + '" stroke-width="2" opacity=".3"/>';
    }
    if (d === 'qua') {
      var no = m === 'vang' ? '#e2553f' : '#f6c24a';
      return '<rect x="9" y="22" width="30" height="21" rx="2" fill="' + c + '" stroke="' + VIEN + '" stroke-width="3"/>' +
        '<rect x="6" y="15" width="36" height="9" rx="2" fill="' + c + '" stroke="' + VIEN + '" stroke-width="3"/>' +
        '<path d="M24 16.5v25" stroke="' + no + '" stroke-width="5.5"/>' +
        '<path d="M24 15c-3-7.5-11.5-8.5-11.5-3.5s8.5 4.5 11.5 3.5zM24 15c3-7.5 11.5-8.5 11.5-3.5s-8.5 4.5-11.5 3.5z" fill="' + no + '" stroke="' + VIEN + '" stroke-width="2.5" stroke-linejoin="round"/>';
    }
    if (d === 'tat') {
      return '<path d="M17 10h14v16l7 6c4 4 3 9-1 11s-8 1-11-2L17 31z" fill="' + c + '" stroke="' + VIEN + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M33.5 40.5c2 .5 3.5-.5 4.5-2" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>' +
        '<rect x="14" y="4" width="20" height="9.5" rx="3.5" fill="#fff" stroke="' + VIEN + '" stroke-width="3"/>';
    }
    // keo (cay keo gay do – trang)
    var gay = 'M31 42V17.5a8.5 8.5 0 0 0-17 0V21';
    return '<path d="' + gay + '" fill="none" stroke="' + VIEN + '" stroke-width="12" stroke-linecap="round"/>' +
      '<path d="' + gay + '" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/>' +
      '<path d="' + gay + '" fill="none" stroke="#e2553f" stroke-width="6.5" stroke-dasharray="5 5.5" stroke-dashoffset="2"/>';
  }
  // Hinh trong khay: cau co so luong ve 1/2/3 mon; cau to/nho ve hai co ro rang
  function svgKhay(it, q) {
    var a = net(it.d, it.m), g = '';
    function dat(x, y, s) { g += '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + a + '</g>'; }
    if (q.coSo) {
      if (it.n === 1) dat(11.5, 11.5, 0.52);
      else if (it.n === 2) { dat(0, 12, 0.5); dat(24, 12, 0.5); }
      else { dat(13, 1, 0.46); dat(1.5, 24, 0.46); dat(24.5, 24, 0.46); }
    } else if (it.c === 'to') dat(0, 0, 1);
    else if (it.c === 'nho') dat(10.5, 10.5, 0.56);
    else dat(4.3, 4.3, 0.82);
    return '<svg class="tn-ct-do-h" viewBox="0 0 48 48" aria-hidden="true">' + g + '</svg>';
  }

  /* ---------- cay thong 3 tang + day den ---------- */
  var MAU_DEN = ['#ffd45e', '#ff7a6b', '#7fd0ff', '#b4ff8a', '#ff9ae0'];
  function tang(ay, by, hw, soSong, mau) {
    var x0 = 160 - hw, w = hw * 2 / soSong, h = by - ay, i, day = '', tuyet;
    for (i = 0; i < soSong; i++) day += ' Q' + f(x0 + w * (i + 0.5)) + ' ' + (by + 20) + ' ' + f(x0 + w * (i + 1)) + ' ' + by;
    var d = 'M160 ' + ay + ' C' + f(160 - hw * 0.28) + ' ' + f(ay + h * 0.38) + ' ' + f(160 - hw * 0.7) + ' ' + f(ay + h * 0.74) + ' ' + x0 + ' ' + by + day +
      ' C' + f(160 + hw * 0.7) + ' ' + f(ay + h * 0.74) + ' ' + f(160 + hw * 0.28) + ' ' + f(ay + h * 0.38) + ' 160 ' + ay + ' Z';
    tuyet = 'M' + x0 + ' ' + by + day;
    for (i = soSong; i > 0; i--) tuyet += ' Q' + f(x0 + w * (i - 0.5)) + ' ' + (by + 3) + ' ' + f(x0 + w * (i - 1)) + ' ' + by;
    return '<path d="' + d + '" fill="' + mau + '" stroke="' + VIEN + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="' + tuyet + ' Z" fill="#fff" stroke="' + VIEN + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function dayDen(x0, y0, cx, cy, x1, y1, n, bat) {
    var s = '<path class="tn-ct-day" d="M' + x0 + ' ' + y0 + ' Q' + cx + ' ' + cy + ' ' + x1 + ' ' + y1 + '"/>';
    for (var i = 0; i < n; i++) {
      var t = (i + 0.5) / n, u = 1 - t;
      var x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y1;
      s += '<circle class="tn-ct-den" cx="' + f(x) + '" cy="' + f(y + 3.5) + '" r="4" style="--m:' + MAU_DEN[(bat + i) % MAU_DEN.length] +
        ';animation-delay:' + (-((i * 0.37 + bat * 0.2) % 1)).toFixed(2) + 's"/>';
    }
    return s;
  }
  function svgCay() {
    return '<svg class="tn-ct-cay-h" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">' +
      '<rect x="144" y="296" width="32" height="40" rx="3" fill="#7a4a2b" stroke="' + VIEN + '" stroke-width="4"/>' +
      '<ellipse cx="160" cy="338" rx="122" ry="10" fill="#f4f6ff" stroke="' + VIEN + '" stroke-width="3"/>' +
      tang(140, 304, 146, 5, '#237a58') + tang(76, 220, 116, 4, '#2a8562') + tang(26, 130, 78, 3, '#2f8f6a') +
      '<path d="M150 58l5 5 5-5M118 150l5 5 5-5M196 150l5 5 5-5M96 258l5 5 5-5M214 258l5 5 5-5M60 290l5 5 5-5M252 290l5 5 5-5M160 244l5 5 5-5" ' +
        'fill="none" stroke="#1c5a43" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>' +
      dayDen(120, 92, 160, 116, 200, 88, 4, 0) + dayDen(80, 184, 160, 232, 242, 178, 6, 2) + dayDen(46, 266, 160, 320, 276, 258, 8, 1) +
      '</svg>';
  }

  /* ---------- giong doc: biet may co phat duoc tieng Trung khong ---------- */
  var giongZh = null;
  var mayKhongNoi = false; // lan doc gan nhat that bai -> cau sau hien chu ngay, khoi cho
  function chonGiong() {
    try {
      return (speechSynthesis.getVoices() || []).filter(function (v) {
        var l = String(v.lang || '').toLowerCase().replace('_', '-');
        return /^(zh|cmn)/.test(l) && !/^(yue|zh-hk)/.test(l);
      })[0] || null;
    } catch (e) { return null; }
  }
  if (window.speechSynthesis) {
    try { speechSynthesis.addEventListener('voiceschanged', function () { giongZh = chonGiong(); }); } catch (e) { /* bo qua */ }
  }
  // true = doc duoc · false = chac chan khong · null = chua biet (danh sach giong chua tai xong)
  function coGiong() {
    if (window.AmGame && !AmGame.docTu()) return false; // em tat "Đọc từ" (am-game.js)
    if (window.DocZh && DocZh.bat && DocZh.bat()) return true; // giong may chu (doc-zh.js)
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return false;
    if (!giongZh) giongZh = chonGiong();
    if (giongZh) return true;
    try { return (speechSynthesis.getVoices() || []).length ? false : null; } catch (e) { return false; }
  }
  // noi(text, ket, het): ket(true) = may dang phat tieng, ket(false) = khong phat duoc; het() = doc xong / dung
  function noi(text, ket, het) {
    var kq = null, bd = false, hen = 0, daHet = false;
    function tra(v) { if (kq === v || (kq === true && v === false)) return; kq = v; if (ket) ket(v); }
    function xong() { if (daHet) return; daHet = true; if (het) het(); }
    if (coGiong() === false) { tra(false); xong(); return; }
    try {
      if (window.DocZh && DocZh.doc) {
        DocZh.doc(text, {
          m: 'cau',
          onstart: function () { bd = true; clearTimeout(hen); tra(true); },
          onend: function () { clearTimeout(hen); if (kq === null) tra(bd); xong(); },
          onerror: function (e) {
            clearTimeout(hen); xong();
            if (e && (e.error === 'interrupted' || e.error === 'canceled')) { if (kq === null) kq = bd; return; } // bi cau sau ngat: khong phai loi may
            if (!bd) tra(false);
          }
        });
      } else {
        T.doc(text);
      }
    } catch (e) { tra(false); xong(); return; }
    // khong thay su kien start: nhin speechSynthesis.speaking (dien thoai khong co giong zh thuong im lang, khong bao loi)
    hen = setTimeout(function () {
      if (kq !== null) return;
      var dang = false;
      try { dang = !!(window.speechSynthesis && speechSynthesis.speaking); } catch (e) { /* bo qua */ }
      tra(bd || dang);
      if (!bd && !dang) xong();
    }, window.DocZh && DocZh.bat && DocZh.bat() ? 5000 : 2500);
  }
  function im() {
    try { if (window.DocZh && DocZh.dung) DocZh.dung(); else if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* bo qua */ }
  }
  var GHI_KHONG_NOI = '📵 Máy này chưa đọc được tiếng Trung — em đọc chữ Hán để làm nhé (không bị trừ điểm).';
  var GHI_TAT_DOC = '🔕 Em đang tắt Đọc từ — em đọc chữ Hán để làm nhé (không bị trừ điểm). Bật lại ở nút 🔊 góc trên.';

  /* ---------- bang "Tu can biet" o man gioi thieu (duoc hien pinyin) ---------- */
  function bangTu() {
    var b = T.tao('div', 'tn-ct-bang');
    function tu(x, vn, ic) {
      return '<button type="button" class="tn-ct-tu' + (ic ? ' co-ic' : '') + '" data-zh="' + T.esc(x.zh) + '">' + (ic || '') +
        '<span class="tn-ct-tu-chu"><b lang="zh">' + T.esc(x.zh) + '</b><i>' + T.esc(x.py) + '</i></span><em>' + T.esc(vn || x.vn) + '</em></button>';
    }
    function nhom(ten, h) { return '<div class="tn-ct-nhom"><div class="tn-ct-nhom-ten">' + ten + '</div><div class="tn-ct-tu-ds">' + h + '</div></div>'; }
    var h = '<div class="tn-ct-bang-tit">📖 Từ cần biết <small>chạm vào từ để nghe</small></div>';
    h += nhom('Màu sắc', Object.keys(MAU).map(function (k) {
      return tu(MAU[k], 'màu ' + MAU[k].vn, '<span class="tn-ct-cham" style="background:' + MAU[k].ma + '"></span>');
    }).join(''));
    h += nhom('Đồ trang trí', Object.keys(DO).map(function (k) {
      return tu(DO[k], k === 'keo' ? 'kẹo' : DO[k].vn, '<svg class="tn-ct-tu-ic" viewBox="0 0 48 48" aria-hidden="true">' + net(k, DO[k].vd) + '</svg>');
    }).join(''));
    h += nhom('Vị trí trên cây', ['tren', 'duoi', 'trai', 'phai', 'giua'].map(function (k) { return tu(VT[k]); }).join('') + tu(DINH));
    h += nhom('Từ khác', tu(CO.to) + tu(CO.nho) + tu(SO[1], 'một cái') + tu(SO[2], 'hai cái') + tu(SO[3], 'ba cái') +
      tu({ zh: '在', py: 'zài' }, 'ở') + tu({ zh: '的', py: 'de' }, 'nối màu với đồ vật'));
    h += '<div class="tn-ct-mau"><b>Mẫu câu</b>' +
      '<span><em lang="zh">红色的球在上边。</em><i>Hóngsè de qiú zài shàngbian.</i> Quả cầu màu đỏ ở phía trên.</span>' +
      '<span><em lang="zh">两个蓝色的球在左边。</em><i>Liǎng ge lánsè de qiú zài zuǒbian.</i> Hai quả cầu màu xanh dương ở bên trái.</span></div>';
    h += '<div class="tn-ct-bang-ghi" hidden></div>';
    b.innerHTML = h;
    var ghi = b.querySelector('.tn-ct-bang-ghi');
    function baoMay(ok) {
      mayKhongNoi = !ok;
      ghi.hidden = !!ok;
      if (!ok) ghi.textContent = (window.AmGame && !window.AmGame.docTu()) ? '🔕 Em đang tắt Đọc từ — khi chơi, câu sẽ hiện bằng chữ Hán để em đọc (không bị trừ điểm).' : '📵 Máy của em chưa đọc được tiếng Trung — khi chơi, câu sẽ hiện bằng chữ Hán để em đọc (không bị trừ điểm).';
    }
    if (coGiong() === false) baoMay(false);
    b.addEventListener('click', function (e) {
      var n = e.target && e.target.closest ? e.target.closest('.tn-ct-tu') : null;
      if (!n) return;
      noi(n.getAttribute('data-zh'), function (ok) { if (b.parentNode) baoMay(ok); });
    });
    return b;
  }

  T.dangKy({
    key: KEY,
    dau: true,
    ten: 'Trang trí cây thông',
    emoji: '🎄',
    chu: '树',
    nen: 'linear-gradient(165deg,#14204d 0%,#2a6f6a 60%,#f6c24a 135%)',
    moTa: '🎄 Mùa Noel! Luyện nghe: máy đọc một câu tiếng Trung, em chọn đúng món đồ rồi treo lên đúng chỗ trên cây thông — trên, dưới, trái, phải, giữa.',
    canToiThieu: 1, // tro dung bang tu rieng: bai da chon chi can co du lieu la mo duoc
    mo: function (hop, o) { // o.vocab khong dung toi
      var sk = T.khung(hop, this, { tim: TIM });
      var st = null, song = true, hens = [], keo = null, boQuaClick = false;
      var canh, cay, khay, loi, hangNut, vungEl = {}, nutDo = {};

      function hen(fn, ms) { var id = setTimeout(function () { if (song) fn(); }, ms); hens.push(id); return id; }
      function nut(html, lop, bam) {
        var b = T.tao('button', 'tn-nut ' + lop, html);
        b.type = 'button';
        b.addEventListener('click', bam);
        return b;
      }

      /* ---------- dung san ---------- */
      function dungSan() {
        sk.san.innerHTML = '';
        sk.duoi.innerHTML = '';
        var goc = T.tao('div', 'tn-ct');
        canh = T.tao('div', 'tn-ct-canh');
        canh.appendChild(T.tao('div', 'tn-ct-trang'));
        var tuyet = T.tao('div', 'tn-ct-tuyet');
        for (var i = 0; i < 26; i++) {
          var h = T.tao('i');
          h.style.left = (Math.random() * 100).toFixed(1) + '%';
          h.style.animationDuration = (6 + Math.random() * 6).toFixed(1) + 's';
          h.style.animationDelay = (-Math.random() * 12).toFixed(1) + 's';
          h.style.opacity = (0.45 + Math.random() * 0.5).toFixed(2);
          var kc = (3 + Math.random() * 3.5).toFixed(1) + 'px';
          h.style.width = kc; h.style.height = kc;
          tuyet.appendChild(h);
        }
        canh.appendChild(tuyet);
        canh.appendChild(T.tao('div', 'tn-ct-dat'));
        cay = T.tao('div', 'tn-ct-cay', svgCay());
        vungEl = {};
        Object.keys(VUNG).forEach(function (k) {
          var v = VUNG[k].hop, b = T.tao('button', 'tn-ct-vung');
          b.type = 'button';
          b.setAttribute('data-vt', k);
          b.setAttribute('aria-label', 'Chỗ treo ' + VT[k].vn + ' cây');
          b.style.left = pt(v[0], W); b.style.top = pt(v[1], H); b.style.width = pt(v[2], W); b.style.height = pt(v[3], H);
          b.addEventListener('click', function () { dat(k); });
          cay.appendChild(b);
          vungEl[k] = b;
        });
        canh.appendChild(cay);
        loi = T.tao('div', 'tn-ct-loi');
        loi.setAttribute('aria-live', 'polite');
        hangNut = T.tao('div', 'tn-ct-nut');
        khay = T.tao('div', 'tn-ct-khay');
        goc.appendChild(canh); goc.appendChild(loi); goc.appendChild(hangNut); goc.appendChild(khay);
        sk.san.appendChild(goc);
      }

      /* ---------- o loi: cau lenh (an khi dang nghe) + chua bai ---------- */
      function veLoi() {
        var q = st.q, h = '', lop = 'tn-ct-loi', ghi;
        if (q.het && !q.sai) lop += ' dung'; else if (q.sai) lop += ' sai'; else if (q.xem) lop += ' xem';
        if (st.dangNoi) lop += ' dang-noi';
        if (q.het || q.sai || q.xem) h += '<div class="tn-ct-zh" lang="zh">' + T.esc(q.zh) + '</div>';
        // pinyin + nghia chi hien khi da chua bai (dung / sai), khong hien luc dang hoi
        if (q.het || q.sai) h += '<div class="tn-ct-py">' + T.esc(q.py) + '</div><div class="tn-ct-vn">' + T.esc(q.vn) + '</div>';
        if (q.het && !q.sai) ghi = '✓ Đúng rồi!';
        else if (q.het) ghi = st.tim > 0 ? 'Treo xong rồi — nhớ câu này nhé.' : 'Hết tim mất rồi — xem lại câu này nhé.';
        else if (q.sai) ghi = '✗ Chưa đúng — treo lại vào chỗ đang nhấp nháy nhé.';
        else if (q.xem === 'may') ghi = (window.AmGame && !window.AmGame.docTu()) ? GHI_TAT_DOC : GHI_KHONG_NOI;
        else if (q.xem) ghi = '👀 Đã xem chữ — câu này bị trừ ' + PHAT_XEM + ' điểm.';
        else ghi = '<span class="tn-ct-song" aria-hidden="true"><i></i><i></i><i></i><i></i></span> Nghe câu tiếng Trung → chọn món đồ → chạm vào chỗ treo trên cây.';
        loi.className = lop;
        loi.innerHTML = h + '<div class="tn-ct-ghi">' + ghi + '</div>';
      }
      function veNut() {
        var q = st.q;
        hangNut.innerHTML = '';
        hangNut.appendChild(nut('🔊 Nghe lại', 'tn-ct-n-nghe', phatCau));
        if (q.het) {
          if (st.tim > 0) {
            var t = nut(st.i >= st.ds.length - 1 ? '✨ Thắp sáng cây thông' : 'Câu tiếp ▶', 'tn-nut-chinh tn-ct-n-tiep', tiep);
            hangNut.appendChild(t);
            hen(function () { try { t.focus({ preventScroll: true }); } catch (e) { /* bo qua */ } }, 60);
          }
        } else if (!q.sai && !q.xem) {
          hangNut.appendChild(nut('👀 Xem chữ <small>−' + PHAT_XEM + 'đ</small>', 'tn-ct-n-xem', xemChu));
        }
      }
      function datNoi(v) { st.dangNoi = !!v; if (loi) loi.classList.toggle('dang-noi', !!v); }
      function hienChuVi(q) { // may khong doc duoc -> hien chu Han, khong tru diem
        if (q.het || q.sai || q.xem === 'may') return;
        q.xem = 'may';
        veLoi(); veNut();
      }
      function phatCau() {
        if (!st || st.xong || !st.q) return;
        var q = st.q;
        if (mayKhongNoi) hienChuVi(q);
        noi(q.zh, function (ok) {
          if (!song || !st || st.q !== q) return;
          mayKhongNoi = !ok;
          if (ok) datNoi(true); else { datNoi(false); hienChuVi(q); }
        }, function () { if (song && st && st.q === q) datNoi(false); });
      }
      function xemChu() {
        var q = st.q;
        if (!q || q.het || q.sai || q.xem) return;
        q.xem = 'tra';
        veLoi(); veNut();
      }

      /* ---------- khay do trang tri: cham de chon, hoac keo tha len cay ---------- */
      function veKhay(q) {
        khay.innerHTML = '';
        nutDo = {};
        q.khay.forEach(function (it) {
          var k = ma(it), b = T.tao('button', 'tn-ct-do', svgKhay(it, q));
          b.type = 'button';
          b.setAttribute('data-ma', k);
          b.setAttribute('aria-pressed', 'false');
          b.setAttribute('aria-label', cum(it, q.coSo).vn);
          ganKeo(b, it);
          khay.appendChild(b);
          nutDo[k] = b;
        });
      }
      function boChon() {
        if (st && st.chon) {
          var b = nutDo[ma(st.chon)];
          if (b) { b.classList.remove('chon'); b.setAttribute('aria-pressed', 'false'); }
          st.chon = null;
        }
        if (cay) cay.classList.remove('cho-treo');
      }
      function chon(it, giu) {
        if (!st || st.xong || !st.q || st.q.het) return;
        var k = ma(it);
        if (st.chon && ma(st.chon) === k) { if (!giu) boChon(); return; }
        boChon();
        st.chon = it;
        if (nutDo[k]) { nutDo[k].classList.add('chon'); nutDo[k].setAttribute('aria-pressed', 'true'); }
        cay.classList.add('cho-treo');
      }
      function vungDuoi(x, y) {
        var el = document.elementFromPoint(x, y);
        return el && el.closest ? el.closest('.tn-ct-vung') : null;
      }
      function boKeo() {
        if (!keo) return;
        if (keo.bong && keo.bong.parentNode) keo.bong.parentNode.removeChild(keo.bong);
        Object.keys(vungEl).forEach(function (k) { vungEl[k].classList.remove('ro'); });
        keo = null;
      }
      function ganKeo(b, it) {
        b.addEventListener('click', function () {
          if (boQuaClick) { boQuaClick = false; return; }
          chon(it);
        });
        b.addEventListener('pointerdown', function (e) {
          if (!st || st.xong || !st.q || st.q.het || (e.button != null && e.button > 0)) return;
          boKeo();
          keo = { b: b, it: it, x: e.clientX, y: e.clientY, bong: null };
          try { b.setPointerCapture(e.pointerId); } catch (e2) { /* bo qua */ }
        });
        b.addEventListener('pointermove', function (e) {
          if (!keo || keo.b !== b) return;
          var g = sk.goc.getBoundingClientRect();
          if (!keo.bong) {
            if (Math.abs(e.clientX - keo.x) + Math.abs(e.clientY - keo.y) < 12) return;
            chon(it, true);
            keo.bong = T.tao('div', 'tn-ct-bong', b.innerHTML);
            sk.goc.appendChild(keo.bong);
          }
          keo.bong.style.left = (e.clientX - g.left) + 'px';
          keo.bong.style.top = (e.clientY - g.top) + 'px';
          var v = vungDuoi(e.clientX, e.clientY);
          Object.keys(vungEl).forEach(function (k) { vungEl[k].classList.toggle('ro', vungEl[k] === v); });
        });
        b.addEventListener('pointerup', function (e) {
          if (!keo || keo.b !== b) return;
          var daKeo = !!keo.bong;
          boKeo();
          if (!daKeo) return; // cham thuong: su kien click lo viec chon
          boQuaClick = true;
          setTimeout(function () { boQuaClick = false; }, 80);
          var v = vungDuoi(e.clientX, e.clientY);
          if (v) dat(v.getAttribute('data-vt'));
        });
        b.addEventListener('pointercancel', function () { if (keo && keo.b === b) boKeo(); });
      }

      /* ---------- treo len cay ---------- */
      function toaSang(m) {
        var s = T.tao('span', 'tn-ct-lap');
        s.style.left = m.style.left; s.style.top = m.style.top;
        for (var i = 0; i < 6; i++) {
          var t = T.tao('i'), g = (i * 60 + 20) * Math.PI / 180;
          t.style.setProperty('--dx', Math.round(Math.cos(g) * 26) + 'px');
          t.style.setProperty('--dy', Math.round(Math.sin(g) * 26) + 'px');
          s.appendChild(t);
        }
        cay.appendChild(s);
        hen(function () { if (s.parentNode) s.parentNode.removeChild(s); }, 800);
      }
      // Mon do bay tu khay len cho treo (WAAPI; may cu / it chuyen dong thi hien luon)
      function bayVao(m, r0, tre) {
        var daXong = false;
        function xong() { if (daXong) return; daXong = true; m.classList.add('da-treo'); toaSang(m); }
        hen(xong, 560 + tre); // du phong: tab an thi onfinish co the khong chay
        if (!m.animate || T.itChuyenDong || !r0) { if (!tre) xong(); return; }
        try {
          var r1 = m.getBoundingClientRect();
          var dx = r0.left + r0.width / 2 - (r1.left + r1.width / 2), dy = r0.top + r0.height / 2 - (r1.top + r1.height / 2);
          var a = m.animate([
            { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(1.5)' },
            { transform: 'translate(0,0) scale(1.3)', offset: 0.7 },
            { transform: 'translate(0,0) scale(0.88)', offset: 0.86 },
            { transform: 'translate(0,0) scale(1)' }
          ], { duration: 460, delay: tre, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'backwards' });
          a.onfinish = xong;
        } catch (e) { xong(); }
      }
      function treo(p, tuNut) {
        var v = VUNG[p.vt], it = p.mon, ds = [], i;
        if (p.dinh) ds.push({ xy: v.dinh, w: 14 });
        else {
          for (i = 0; i < it.n; i++) {
            var xy = v.cho[Math.min(st.day[p.vt], v.cho.length - 1)];
            st.day[p.vt]++;
            ds.push({ xy: xy, w: it.d === 'sao' ? 11.5 : it.c === 'to' ? 13 : it.c === 'nho' ? 7.4 : 9.8 });
          }
        }
        var r0 = tuNut ? tuNut.getBoundingClientRect() : null;
        ds.forEach(function (c, k) {
          var m = T.tao('span', 'tn-ct-mon' + (p.dinh ? ' la-dinh' : ''), '<svg viewBox="0 0 48 48" aria-hidden="true">' + net(it.d, it.m) + '</svg>');
          m.style.left = pt(c.xy[0], W); m.style.top = pt(c.xy[1], H);
          m.style.width = c.w + '%'; m.style.marginLeft = (-c.w / 2) + '%'; m.style.marginTop = (-c.w / 2) + '%';
          cay.appendChild(m);
          bayVao(m, r0, k * 110);
        });
      }
      // Sai: mon do bay toi cho vua cham roi nay ve khay
      function nayLai(it, vt) {
        var b = nutDo[ma(it)], v = vungEl[vt];
        if (v) { v.classList.remove('sai'); void v.offsetWidth; v.classList.add('sai'); hen(function () { v.classList.remove('sai'); }, 600); }
        if (!b) return;
        b.classList.remove('lac'); void b.offsetWidth; b.classList.add('lac');
        hen(function () { b.classList.remove('lac'); }, 700);
        if (!b.animate || T.itChuyenDong || !v) return;
        try {
          var g = sk.goc.getBoundingClientRect(), r0 = b.getBoundingClientRect(), r1 = v.getBoundingClientRect();
          var bong = T.tao('div', 'tn-ct-bong la-nay', b.innerHTML);
          bong.style.left = (r0.left + r0.width / 2 - g.left) + 'px';
          bong.style.top = (r0.top + r0.height / 2 - g.top) + 'px';
          sk.goc.appendChild(bong);
          var dx = r1.left + r1.width / 2 - (r0.left + r0.width / 2), dy = r1.top + r1.height / 2 - (r0.top + r0.height / 2);
          var go = function () { if (bong.parentNode) bong.parentNode.removeChild(bong); };
          var tam = 'translate(-50%,-50%) ';
          var a = bong.animate([
            { transform: tam + 'translate(0,0)' },
            { transform: tam + 'translate(' + dx + 'px,' + dy + 'px) scale(.8)', offset: 0.4 },
            { transform: tam + 'translate(' + (dx + 10) + 'px,' + (dy - 8) + 'px) rotate(18deg) scale(.8)', offset: 0.52 },
            { transform: tam + 'translate(0,0) rotate(0deg)' }
          ], { duration: 640, easing: 'ease-in-out' });
          a.onfinish = go;
          setTimeout(go, 900);
        } catch (e) { /* bo qua */ }
      }
      // Sau khi sai: cho dung nhap nhay + mon dung trong khay rung nhe
      function goiY() {
        Object.keys(vungEl).forEach(function (k) { vungEl[k].classList.remove('nhay'); });
        Object.keys(nutDo).forEach(function (k) { nutDo[k].classList.remove('goi-y'); });
        var q = st.q;
        if (!q || !q.sai) return;
        q.phan.forEach(function (p) {
          if (p.xong) return;
          if (vungEl[p.vt]) vungEl[p.vt].classList.add('nhay');
          if (nutDo[ma(p.mon)]) nutDo[ma(p.mon)].classList.add('goi-y');
        });
      }

      function dat(vt) {
        if (!st || st.xong || !st.q || st.q.het) return;
        if (!st.chon) { // chua chon mon do: nhac nhe, khong tru gi
          khay.classList.remove('nhac'); void khay.offsetWidth; khay.classList.add('nhac');
          hen(function () { khay.classList.remove('nhac'); }, 600);
          return;
        }
        var q = st.q, it = st.chon, k = ma(it), p = null;
        q.phan.forEach(function (x) { if (!p && !x.xong && x.vt === vt && ma(x.mon) === k) p = x; });
        if (!p) { saiMot(vt, it); return; }
        p.xong = true;
        treo(p, nutDo[k]);
        boChon();
        if (q.phan.every(function (x) { return x.xong; })) xongCau();
        else { T.keu(700, 0.08); goiY(); }
      }
      function saiMot(vt, it) {
        var q = st.q;
        nayLai(it, vt);
        boChon();
        T.rung(120);
        if (q.sai) { T.keu(180, 0.18, 'square'); goiY(); return; } // moi cau chi mat nhieu nhat 1 tim
        q.sai = true;
        st.chuoi = 0; st.tim--;
        sk.tim(st.tim, TIM);
        T.keuSai();
        st.saiDs.push(q);
        if (st.tim <= 0) {
          q.het = true; st.tong++;
          veLoi(); veNut(); goiY();
          hen(function () { ketThuc(false); }, 2400);
          return;
        }
        veLoi(); veNut(); goiY();
      }
      function xongCau() {
        var q = st.q;
        q.het = true; st.tong++;
        if (!q.sai) {
          st.dung++; st.chuoi++; st.chuoiMax = Math.max(st.chuoiMax, st.chuoi);
          var nhan = Math.min(4, 1 + Math.floor((st.chuoi - 1) / 2)); // 2 cau dung lien tiep them 1 bac, toi da ×4
          var d = Math.max(1, (q.cap === 2 ? 15 : 10) * nhan - (q.xem === 'tra' ? PHAT_XEM : 0));
          st.diem += d;
          sk.diem(st.diem);
          T.keuDung();
          sk.bay('+' + d + (nhan > 1 ? ' ×' + nhan : ''), 'dung');
        } else {
          T.keu(520, 0.12);
        }
        goiY();
        veLoi(); veNut();
      }
      function luotMoi() {
        var q = st.ds[st.i];
        st.q = q; st.chon = null; st.dangNoi = false;
        sk.deBai('<span class="tn-ct-de">🎄 Câu <b>' + (st.i + 1) + '/' + st.ds.length + '</b> · Cấp ' + q.cap + '</span>');
        Object.keys(vungEl).forEach(function (k) { vungEl[k].classList.remove('nhay', 'sai'); });
        cay.classList.remove('cho-treo');
        veKhay(q); veLoi(); veNut();
        phatCau();
      }
      function tiep() {
        if (!st || st.xong || !st.q || !st.q.het || st.tim <= 0) return;
        if (st.i >= st.ds.length - 1) { thapSang(); return; }
        st.i++;
        luotMoi();
      }

      /* ---------- xong 10 cau: cay sang den ---------- */
      function thapSang() {
        if (st.sang) return;
        st.sang = true; st.q = null;
        boChon();
        cay.classList.add('sang'); canh.classList.add('xong');
        canh.appendChild(T.tao('div', 'tn-ct-chuc', '<b lang="zh">圣诞快乐！</b><span>Shèngdàn kuàilè! · Giáng sinh vui vẻ!</span>'));
        sk.deBai('<span class="tn-ct-de">🎄 Cây thông trang trí xong rồi!</span>');
        khay.innerHTML = ''; khay.hidden = true;
        loi.className = 'tn-ct-loi dung';
        loi.innerHTML = '<div class="tn-ct-ghi">✨ Em đã làm xong ' + st.ds.length + ' câu — cây thông sáng đèn rồi!</div>';
        hangNut.innerHTML = '';
        var b = nut('Xem kết quả ▶', 'tn-nut-chinh tn-ct-n-tiep', function () { ketThuc(true); });
        hangNut.appendChild(b);
        hen(function () { try { b.focus({ preventScroll: true }); } catch (e) { /* bo qua */ } }, 60);
        T.keuThang();
        noi('圣诞快乐！');
      }

      function batDau() {
        if (window.NhacNen) window.NhacNen.tat(); // tro luyen nghe: tat nhac nen de nghe ro cau
        st = { ds: keHoach(), i: 0, q: null, chon: null, dangNoi: false, diem: 0, dung: 0, tong: 0, chuoi: 0, chuoiMax: 0, tim: TIM,
          saiDs: [], xong: false, sang: false, day: { tren: 0, giua: 0, trai: 0, phai: 0, duoi: 0 } };
        sk.diem(0); sk.tim(TIM, TIM);
        dungSan();
        luotMoi();
      }
      function ketThuc(thang) {
        if (!st || st.xong) return;
        st.xong = true;
        boKeo();
        im();
        var kyNiem = thang ? cay : null; // giu cay da trang tri len man ket qua
        T.ketQua(sk, KEY, { diem: st.diem, dung: st.dung, tong: st.tong, chuoi: st.chuoiMax, thang: thang,
          loi: thang ? 'Cây thông lung linh rồi! 圣诞快乐！' : null }, function () { batDau(); });
        var kq = sk.san.querySelector('.tn-ketqua');
        if (!kq) return;
        if (kyNiem) {
          var khung = T.tao('div', 'tn-ct-ky-niem');
          khung.appendChild(kyNiem);
          kq.insertBefore(khung, kq.firstChild);
        }
        if (st.saiDs.length) { // on lai cac cau lam chua dung (phan chua bai: duoc hien pinyin)
          var on = T.tao('div', 'tn-kq-on tn-ct-on', '<b>Ôn lại các câu em làm chưa đúng:</b>' + st.saiDs.map(function (q) {
            return '<span><em lang="zh">' + T.esc(q.zh) + '</em><i>' + T.esc(q.py) + '</i>' + T.esc(q.vn) + '</span>';
          }).join(''));
          var nutLai = kq.querySelector('.tn-nut');
          if (nutLai && nutLai.nextSibling) kq.insertBefore(on, nutLai.nextSibling); else kq.appendChild(on);
        }
      }
      function gioiThieu() {
        T.manMoi(sk, {
          ic: '🎄', ten: 'Trang trí cây thông theo lời 听一听，装饰圣诞树',
          luat: 'Máy <b>đọc một câu tiếng Trung</b> — em <b>chọn đúng món đồ</b> rồi <b>chạm vào đúng chỗ trên cây</b> (trên · dưới · trái · phải · giữa), kéo thả cũng được. ' +
            'Đúng liên tiếp được nhân điểm tới <b>×4</b>; treo sai mất 1 tim — có ' + TIM + ' tim. Làm xong <b>' + SO_CAU + ' câu</b> là cây thông sáng đèn! ' +
            '🔊 nghe lại bao nhiêu lần cũng được; 👀 xem chữ thì câu đó bị trừ ' + PHAT_XEM + ' điểm.',
          nut: 'Bắt đầu trang trí ▶'
        }, batDau);
        var moi = sk.san.querySelector('.tn-moi');
        if (!moi) return;
        var b = moi.querySelector('.tn-nut');
        moi.insertBefore(bangTu(), b);
        // bang tu nam tren nut Bat dau: khong de trinh duyet tu cuon xuong nut khi focus
        if (b) b.focus = function () { try { HTMLElement.prototype.focus.call(b, { preventScroll: true }); } catch (e) { /* bo qua */ } };
      }

      // Cho bai test doc trang thai (khong dung trong tro)
      sk.goc.__cay = function () {
        if (!st) return null;
        var q = st.q;
        return { i: st.i, soCau: st.ds.length, diem: st.diem, tim: st.tim, dung: st.dung, tong: st.tong, chuoi: st.chuoi, xong: st.xong, sang: st.sang,
          khongNoi: mayKhongNoi, chon: st.chon ? ma(st.chon) : '',
          cau: q ? { zh: q.zh, py: q.py, vn: q.vn, kieu: q.kieu, cap: q.cap, xem: q.xem || '', sai: !!q.sai, het: !!q.het,
            khay: q.khay.map(ma), phan: q.phan.map(function (p) { return { ma: ma(p.mon), vt: p.vt, dinh: !!p.dinh, xong: !!p.xong }; }) } : null,
          ds: st.ds.map(function (x) { return x.zh + ' | ' + x.py + ' | ' + x.vn; }) };
      };

      gioiThieu();
      return {
        dung: function () {
          song = false;
          hens.forEach(clearTimeout);
          boKeo();
          im();
        }
      };
    }
  });
})();
