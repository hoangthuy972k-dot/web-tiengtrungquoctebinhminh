/* ══════════════════════════════════════════════════════════════════
   NONG TRAI — "📋 Hôm nay em nên làm gì" 今天要做的事 (2026-11-29)
   · The viec can lam gon (toi da 5 dong, viec co ich nhat truoc): HOC TRUOC (sao hom nay -> nhan cong di lam,
     han muc ban, luot quay, nhiem vu hoc), roi viec nong trai: thien tai, thu hoach / nhat san pham, cho an,
     thien tai ngay mai, don hang, qua thu thach ca lop, thu moi, tuoi cay, thu cung, vong quay, o dat trong.
   · Moi dong bam duoc: mo dung bang / chi dung o tren ban do (vien sang vai giay) / sang trang hoc.
   · Tu hien 1 lan / ngay / tai khoan khi mo nong trai (localStorage), dong duoc, khong che nong trai
     (dien thoai: the nho tren thanh duoi; may tinh: goc trai duoi). Mo lai bang nut 📋 o cot phai.
   · Khong tieng, khong hien khi sang tham ban; Che do nhe (body.nt-nhe): khong hoat anh.
   Chi dung du lieu trang thai co san (S.st) + GET /api/thu-thach-lop (chi goi khi the dang mo, nho 5 phut).
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var N = window.NTX;
  if (!N) return;
  var S = N.S, $ = N.$, $all = N.$all, esc = N.esc, img = N.img;
  var MAX = 5;
  var H = { the: null, nut: null, mo: false, tuDong: false, batDau: Date.now(), ttl: null, ttlLuc: 0, ttlTai: false, chi: null, chiHen: 0, nhipDem: 0 };

  /* ---------------- tien ich ---------------- */
  function ngayVn() { return new Date(N.bayGio() + 7 * 3600000).toISOString().slice(0, 10); }
  function gioVn() { return new Date(N.bayGio() + 7 * 3600000).getUTCHours(); }
  function khoa() {
    var id = 'khach';
    try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); if (a && a.user) id = a.user.id || a.user.email || id; } catch (e) { /* bo qua */ }
    return 'hyv_nt_homnay_' + id;
  }
  function daHienHomNay() { try { return localStorage.getItem(khoa()) === ngayVn(); } catch (e) { return false; } }
  function ghiDaHien() { try { localStorage.setItem(khoa(), ngayVn()); } catch (e) { /* bo qua */ } }
  function nhe() { return document.body.classList.contains('nt-nhe'); }
  // nong trai dang "ranh": khong bang nao mo, khong cau hoi, khong huong dan, khong sang tham / thi tran / ho cau
  function ranh() {
    var b = document.body.classList, l = $('#ntLop'), h = $('#ntHoi'), t = $('#ntThem');
    return !S.tham && S.che === 'xem' && (!l || l.hidden) && (!h || h.hidden) && (!t || t.hidden) &&
      !b.contains('co-bang') && !b.contains('co-hd') && !b.contains('kt-cd') && !b.contains('dang-tham') && !b.contains('o-thi-tran') && !b.contains('o-ho-cau');
  }
  function bam(sel) { var el = document.querySelector(sel); if (el) { el.click(); return true; } return false; }
  function linkHoc() {
    try { return N.moiBaiHoc ? N.moiBaiHoc() : '/?hoc=tiep&tu=nt'; } catch (e) { return '/?hoc=tiep&tu=nt'; }
  }

  /* ---------------- tinh danh sach viec ---------------- */
  function ds() {
    var st = S.st, c = S.cat;
    if (!st || !c) return { hoc: null, viec: [], tong: 0 };
    var kt = st.kt || {}, h = st.hoc || {}, homNay = h.homNay || 0, out = [], hocItem = null;

    // 1) HOC TRUOC
    var ncSao = kt.ncSao || c.NC_SAO || 10, soNc = kt.soNc || 0;
    var vqMoc = (st.vq && st.vq.moc || []).filter(function (m) { return !m.dat && m.sao > homNay; }).sort(function (a, b) { return a.sao - b.sao; })[0];
    var nvHoc = (st.nv && st.nv.ds || []).filter(function (x) { return x.k === 'hoc'; })[0];
    var nvMuc = nvHoc ? +((/(\d+)\s*sao/.exec(nvHoc.ten) || [])[1] || 0) : 0;
    var banHet = st.ban && st.ban.toiDa > 0 && st.ban.da >= st.ban.toiDa;
    var muc = 0, ly = [];
    if (homNay < ncSao) {
      muc = ncSao;
      if (soNc > 0) ly.push('nhân công đi làm');
      ly.push('mở thêm hạn mức bán');
      if (vqMoc && vqMoc.sao <= ncSao) ly.push('có thêm lượt quay');
    } else {
      // muc gan nhat: nhiem vu hoc hom nay / moc vong quay ke tiep
      var cho = [];
      if (nvHoc && !nvHoc.xong && nvMuc > homNay) cho.push({ sao: nvMuc, ly: 'xong nhiệm vụ học hôm nay' });
      if (vqMoc) cho.push({ sao: vqMoc.sao, ly: 'có thêm lượt quay' });
      if (cho.length) {
        muc = Math.min.apply(null, cho.map(function (m) { return m.sao; }));
        cho.forEach(function (m) { if (m.sao === muc) ly.push(m.ly); });
      }
      if (banHet) { if (!muc) muc = homNay + 5; ly.push('mở thêm hạn mức bán (mỗi sao +10 xu, mỗi câu đúng trong nông trại +3 xu)'); }
    }
    if (muc > homNay) {
      hocItem = { k: 'hoc', hoc: true, hinh: img('tb-hoc'), b: 'Học thêm ' + (muc - homNay) + ' sao',
        s: 'Hôm nay em học ' + homNay + '/' + muc + ' sao — học thêm ' + (muc - homNay) + ' sao để ' + ly.join(', ') + '.', href: linkHoc() };
      out.push(hocItem);
    }

    // 2) VIEC NONG TRAI (tu ban do + trang thai)
    var chin = [], xong = [], doi = [], tuoi = [], trong = [], xg = [];
    (st.o || []).forEach(function (o) {
      var t;
      try { t = N.trangThai(o); } catch (e) { return; }
      if (!t) return;
      if (t.loai === 'chin') chin.push(o);
      else if (t.loai === 'xong') xong.push(o);
      else if (t.loai === 'doi') doi.push(o);
      else if (t.loai === 'lon' && !o.t) tuoi.push(o);
      else if (t.loai === 'trong') trong.push(o);
      else if (t.loai === 'xgxong') xg.push(o);
    });
    var ids = function (a) { return a.map(function (o) { return o.id; }); };

    if (st.tai && !st.tai.khien) {
      out.push({ k: 'tai', hinh: '<span class="hn-emo" aria-hidden="true">⚠️</span>', b: 'Chống thiên tai: ' + esc(st.tai.vn || ''),
        zh: st.tai.zh, py: st.tai.py, s: 'Đang có thiên tai trên nông trại — làm ngay kẻo mất mùa.', mo: function () { if (!bam('#ntTai')) N.moBang('thientai'); } });
    }
    if (chin.length) {
      var cay = c.CAY[chin[0].c] || {};
      out.push({ k: 'chin', hinh: img(chin[0].c), b: 'Thu hoạch ' + chin.length + ' ô ' + (chin.length > 1 ? 'cây' : esc((cay.vn || 'cây').toLowerCase())) + ' đã chín',
        s: 'Chạm vào ô có bong bóng để thu hoạch.', chi: ids(chin) });
    }
    if (xong.length || xg.length) {
      var o0 = xong[0], sp = o0 && c.CON[o0.k] ? c.CON[o0.k].sp : '';
      var phan = [];
      if (xong.length) phan.push(xong.length + ' sản phẩm của vật nuôi');
      if (xg.length) phan.push(xg.length + ' mẻ ở nhà máy');
      out.push({ k: 'sp', hinh: sp ? img('sp-' + sp) : img('tb-xuong'), b: 'Nhặt ' + phan.join(' + '),
        s: 'Hàng làm xong rồi — chạm để cất vào kho.', chi: ids(xong.concat(xg)) });
    }
    if (doi.length) {
      out.push({ k: 'doi', hinh: img(doi[0].k + '-doi'), b: doi.length + ' con vật đang đói',
        s: 'Cho ăn bằng một lượt câu hỏi ngắn để vật nuôi làm ra sản phẩm.', chi: ids(doi) });
    }
    var tt = kt.thoitiet;
    if (tt && tt.tai && !tt.cb) {
      out.push({ k: 'maitai', hinh: img('thoitiet-radio'), b: 'Ngày mai có thiên tai — chuẩn bị trước',
        zh: tt.taiZh || '', s: 'Mở bản tin thời tiết để chuẩn bị, mai đỡ thiệt hại.', mo: function () { if (!bam('#ntTtNut')) N.moBang('thoitiet'); } });
    }
    var donGiao = 0, donCon = 0;
    (st.don || []).forEach(function (dn) {
      if (dn.xong) return;
      donCon++;
      if (Object.keys(dn.can || {}).every(function (k) { return (st.kho && st.kho[k] || 0) >= dn.can[k]; })) donGiao++;
    });
    if (donGiao) {
      out.push({ k: 'don', hinh: img('tb-don'), b: 'Giao được ' + donGiao + ' đơn hàng ngay',
        s: 'Kho đã đủ hàng' + (gioVn() >= 17 ? ' — đơn hôm nay hết hạn lúc nửa đêm.' : ' — giao để nhận xu và kinh nghiệm.'), mo: function () { N.moBang('don'); } });
    } else if (donCon && gioVn() >= 18) {
      out.push({ k: 'don', hinh: img('tb-don'), b: 'Đơn hàng hôm nay sắp hết hạn',
        s: 'Còn ' + donCon + ' đơn chưa giao, hết hạn lúc nửa đêm.', mo: function () { N.moBang('don'); } });
    }
    var x = H.ttl;
    if (x && x.coLop && x.coTheNhan > 0) {
      out.push({ k: 'ttlqua', hinh: '<span class="hn-emo" aria-hidden="true">🏆</span>', b: 'Nhận quà thử thách cả lớp',
        zh: '全班挑战', py: 'quán bān tiǎozhàn', s: 'Lớp đã đạt mốc — em nhận ' + (x.xuCoThe || 0) + ' xu.', href: '/thu-thach-lop' });
    }
    var ht = kt.homthu;
    if (ht && ht.moi > 0) {
      out.push({ k: 'thu', hinh: img('homthu-thu'), b: ht.moi + ' thư mới trong hòm thư',
        zh: '信箱', py: 'xìnxiāng', s: 'Đọc thư, giúp người trong làng nhận xu.', mo: function () { if (!bam('.ht-hom-nut')) N.moBang('homthu', 'moi'); } });
    }
    if (tuoi.length) {
      out.push({ k: 'tuoi', hinh: img('ic-tuoi'), b: 'Tưới ' + tuoi.length + ' ô cây đang lớn',
        s: 'Tưới bằng một lượt câu hỏi ngắn để cây lớn nhanh hơn 40%.', chi: ids(tuoi) });
    }
    var pet = kt.pet, vuiCan = (c.PET && c.PET.VUI_CAN) || 60;
    if (pet && pet.vui < vuiCan) {
      out.push({ k: 'pet', hinh: img('pet-' + pet.loai + '-ngoi'), b: esc(pet.ten || 'Thú cưng') + ' đang buồn',
        s: 'Độ vui ' + pet.vui + ' — chơi hoặc cho bé ăn nhé.', mo: function () { if (!bam('#ntThemPet')) N.moBang('thucung'); } });
    }
    if (st.vq && st.vq.con > 0) {
      out.push({ k: 'vq', hinh: img('ic-xu'), b: 'Còn ' + st.vq.con + ' lượt vòng quay may mắn',
        s: 'Quay để nhận quà hôm nay.', mo: function () { if (!bam('#ntVongQuay')) N.moBang('vongquay'); } });
    }
    if (x && x.coLop && !(x.coTheNhan > 0) && x.pt < 100 && x.em) {
      out.push({ k: 'ttl', hinh: '<span class="hn-emo" aria-hidden="true">🏆</span>', b: 'Thử thách cả lớp: lớp đạt ' + (x.pt || 0) + '%',
        zh: '全班挑战', py: 'quán bān tiǎozhàn', s: x.em.canCau > 0 ? 'Em góp thêm ' + x.em.canCau + ' câu đúng để cả lớp nhận quà.' : 'Học thêm để cả lớp về đích.', href: '/thu-thach-lop' });
    }
    if (trong.length) {
      out.push({ k: 'trong', hinh: img('ic-hat'), b: trong.length + ' ô đất đang trống',
        s: 'Chạm ô đất để gieo hạt.', chi: ids(trong) });
    }
    return { hoc: hocItem, viec: out.slice(0, MAX), tong: out.length, homNay: homNay };
  }

  /* ---------------- ve the ---------------- */
  function taoThe() {
    if (H.the) return H.the;
    var el = document.createElement('aside');
    el.className = 'hn-the';
    el.id = 'hnThe';
    el.hidden = true;
    el.setAttribute('aria-labelledby', 'hnTit');
    el.innerHTML = '<header class="hn-dau"><h2 id="hnTit"><span aria-hidden="true">📋</span> Hôm nay em nên làm gì</h2>' +
      '<button type="button" class="hn-zh" data-doc="今天要做的事"><b lang="zh">今天要做的事</b><span>jīntiān yào zuò de shì · việc cần làm hôm nay</span></button>' +
      '<button type="button" class="hn-dong" aria-label="Đóng">✕</button></header><div class="hn-ds" id="hnDs"></div>';
    document.body.appendChild(el);
    el.querySelector('.hn-dong').addEventListener('click', dong);
    el.querySelector('.hn-zh').addEventListener('click', function () { N.doc('今天要做的事'); });
    el.addEventListener('click', function (e) {
      var zh = e.target.closest('[data-doc-zh]');
      if (zh) { e.preventDefault(); e.stopPropagation(); N.doc(zh.getAttribute('data-doc-zh')); return; }
      var r = e.target.closest('[data-hn]');
      if (!r) return;
      var it = (H.ds || []).filter(function (x) { return x.k === r.getAttribute('data-hn'); })[0];
      if (!it) return;
      if (it.href) { dong(); return; } // the <a> tu chuyen trang
      e.preventDefault();
      dong();
      // tuoi / cho an tu 2 o tro len: mo luot "Tuoi het / Cho an het" (public/js/nong-trai-tuoihet.js) neu nut dang hien
      var nutTh = (it.k === 'tuoi' || it.k === 'doi') && it.chi && it.chi.length >= 2 ? document.querySelector('#ntTh [data-th="' + (it.k === 'tuoi' ? 'tuoi' : 'an') + '"]') : null;
      if (nutTh && nutTh.offsetParent !== null) nutTh.click();
      else if (it.chi) chiDen(it.chi);
      else if (it.mo) it.mo();
    });
    H.the = el;
    return el;
  }
  function htmlDong(it) {
    var zh = it.zh ? ' <span class="hn-dong-zh" data-doc-zh="' + esc(it.zh) + '" role="button" tabindex="0" aria-label="Đọc ' + esc(it.zh) + '"><b lang="zh">' + esc(it.zh) + '</b>' + (it.py ? '<i>' + esc(it.py) + '</i>' : '') + '</span>' : '';
    var trong = '<span class="hn-hinh">' + it.hinh + '</span><span class="hn-chu"><b>' + it.b + zh + '</b><small>' + esc(it.s) + '</small></span>' +
      (it.hoc ? '<span class="hn-di hn-di-hoc">Học bài</span>' : '<span class="hn-di" aria-hidden="true">›</span>');
    if (it.href) return '<a class="hn-viec' + (it.hoc ? ' hn-hoc' : '') + '" data-hn="' + it.k + '" href="' + esc(it.href) + '">' + trong + '</a>';
    return '<button type="button" class="hn-viec" data-hn="' + it.k + '">' + trong + '</button>';
  }
  function ve() {
    if (!H.the || H.the.hidden) return;
    var d = ds();
    H.ds = d.viec;
    var html = '';
    if (!d.hoc) html += '<p class="hn-gioi">' + img('ic-sao') + '<span>Hôm nay em đã học <b>' + d.homNay + ' sao</b> — giỏi lắm!' + (d.viec.length ? ' Giờ chăm nông trại nhé.' : '') + '</span></p>';
    html += d.viec.map(htmlDong).join('');
    if (!d.viec.length) html += '<p class="hn-trong">Nông trại ổn cả rồi 🌿 Hẹn em lúc khác!</p>';
    else if (d.tong > d.viec.length) html += '<p class="hn-them">… và ' + (d.tong - d.viec.length) + ' việc nhỏ khác</p>';
    var box = $('#hnDs');
    if (box.getAttribute('data-h') !== html) { box.innerHTML = html; box.setAttribute('data-h', html); }
  }
  function mo(tuDong) {
    if (S.tham || !S.st) return;
    taoThe();
    H.mo = true;
    H.the.hidden = false;
    document.body.classList.add('co-hn');
    H.the.classList.toggle('hn-tu', !!tuDong);
    ve();
    taiTtl();
    if (!tuDong) { var b = H.the.querySelector('.hn-viec, .hn-dong'); if (b) try { b.focus({ preventScroll: true }); } catch (e) { /* bo qua */ } }
  }
  function dong() {
    H.mo = false;
    if (H.the) H.the.hidden = true;
    document.body.classList.remove('co-hn');
  }

  /* ---------------- thu thach ca lop (re: chi goi khi the mo, nho 5 phut) ---------------- */
  function taiTtl() {
    if (H.ttlTai || Date.now() - H.ttlLuc < 5 * 60000) return;
    H.ttlTai = true;
    N.goi('/api/thu-thach-lop').then(function (r) {
      H.ttlTai = false; H.ttlLuc = Date.now();
      H.ttl = r && r.coLop ? { coLop: true, pt: r.pt || 0, coTheNhan: r.coTheNhan || 0, xuCoThe: r.xuCoThe || 0, em: r.em || null } : { coLop: false };
      ve(); veNut();
    }, function () { H.ttlTai = false; H.ttlLuc = Date.now(); });
  }

  /* ---------------- chi den vat tren ban do ---------------- */
  function chiDen(idList) {
    H.chi = idList.slice(0, 12);
    clearTimeout(H.chiHen);
    danChi();
    var el = document.querySelector('.nt-vat[data-id="' + H.chi[0] + '"]'), k = $('#ntKhung');
    if (el && k) {
      var r = ((S.ng && el.querySelector('.nt-dung')) || el).getBoundingClientRect(), kr = k.getBoundingClientRect();
      var dx = r.left + r.width / 2 - (kr.left + kr.width / 2), dy = r.top + r.height / 2 - (kr.top + kr.height / 2);
      try { k.scrollBy({ left: dx, top: dy, behavior: nhe() ? 'auto' : 'smooth' }); } catch (e) { k.scrollLeft += dx; k.scrollTop += dy; }
    }
    H.chiHen = setTimeout(function () { H.chi = null; $all('.hn-chi').forEach(function (x) { x.classList.remove('hn-chi'); }); }, 4500);
  }
  function danChi() {
    if (!H.chi) return;
    H.chi.forEach(function (id) { var el = document.querySelector('.nt-vat[data-id="' + id + '"]'); if (el) el.classList.add('hn-chi'); });
  }

  /* ---------------- nut mo lai o cot phai ---------------- */
  function veNut() {
    var cot = $('#ntPhai');
    if (!cot || !S.st) return;
    if (!H.nut) {
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'hnNut'; b.className = 'hn-nut';
      b.innerHTML = '<span aria-hidden="true">📋</span><i class="hn-nut-so" hidden></i>';
      b.addEventListener('click', function () { if (H.mo) dong(); else mo(false); });
      cot.appendChild(b); // cuoi cot phai (khong de len chip cho dem .cd-chip ngay duoi muc tieu)
      H.nut = b;
    }
    H.nut.hidden = !!S.tham;
    var d = ds(), n = d.tong, so = H.nut.querySelector('.hn-nut-so');
    so.hidden = !n;
    so.textContent = n > 9 ? '9+' : String(n);
    var nhan = 'Hôm nay em nên làm gì' + (n ? ' — ' + n + ' việc' : '');
    H.nut.setAttribute('aria-label', nhan);
    H.nut.title = nhan;
    H.nut.setAttribute('aria-expanded', H.mo ? 'true' : 'false');
  }

  /* ---------------- moc ---------------- */
  N.sau.push(function () {
    veNut();
    if (S.tham) dong();
    else ve();
  });
  N.sauVe.push(danChi);
  N.nhip.push(function () {
    if (!S.st || !S.cat) return;
    // tu hien 1 lan / ngay khi nong trai ranh (sau qua diem danh, huong dan, the len cap...)
    if (!H.tuDong && Date.now() - H.batDau > 3000 && ranh()) {
      H.tuDong = true;
      if (!daHienHomNay()) {
        ghiDaHien();
        var d = ds();
        if (d.viec.length) mo(true);
      }
    }
    if (++H.nhipDem % 15 === 0) { veNut(); ve(); } // cay chin / vat nuoi xong theo thoi gian
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && H.mo && ranh()) dong();
  });
  // dien thoai: cham vao ban do -> thu gon the (khong che ruong)
  document.addEventListener('pointerdown', function (e) {
    if (!H.mo || innerWidth > 640) return;
    var k = $('#ntKhung');
    if (k && k.contains(e.target)) dong();
  }, true);

  N.homNay = { mo: function () { mo(false); }, dong: dong, ds: ds };
})();
