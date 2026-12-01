/* ══════════════════════════════════════════════════════════════════
   NONG TRAI — Tim tuan loc lac 找驯鹿 zhǎo xùnlù (mua Noel, 2026-12-01).
   May chu (nong-trai-noel-tuanloc.js) chon nong trai ban + vat + phia, giu dap an, cham. O day chi ve:
   - bang 'noel-tuanloc': 9 o tuan loc (da tim / chua), the manh moi (cau tieng Trung, KHONG pinyin; 💡 Gợi ý = nghia
     tieng Viet, "Xem pinyin" — ca hai ha 1 bac qua), nut "🏡 Sang nông trại của <ban>"; tab 'cau:<id>' = cau hoi khi cham tuan loc
   - dang tham nong trai ban co tuan loc cua em: chu tuan loc ve tay nap canh vat dung cho (chi may em thay) + the manh moi nho
   - nut "🦌 Tìm tuần lộc" trong bang ⋯ Thêm (cham do khi co manh moi moi) + nut tren bang chao mua Noel
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var N = window.NTX;
  if (!N) return;
  var $ = N.$, $all = N.$all, esc = N.esc, S = N.S;
  var V = '#2b1d3a';
  var D = { d: null, luc: 0 };                      // trang thai bang
  var P = { id: '', ds: [], moi: [], dang: '', bao: {} }; // tuan loc tren nong trai ban dang tham
  var Q = { id: '', khoa: false, kq: null };          // cau hoi dang mo
  var TEN_KIEU = { nghia: 'Chọn chữ Hán đúng nghĩa', chu: 'Từ này nghĩa là gì?', thieu: 'Chọn chữ còn thiếu' };
  function cat() { return (S.cat && S.cat.NTL) || null; }
  function kt() { return (S.st && S.st.kt && S.st.kt.noelTl) || null; }
  function mua() { var n = S.st && S.st.kt && S.st.kt.noel; return !!(n && n.mua && cat()); }
  function giam() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function tenNgan(t) { return window.NhanVat && NhanVat.tenNgan ? NhanVat.tenNgan(t || '') : (t || ''); }
  function laBang() { var b = N.bangDang(); return b && b.loai === 'noel-tuanloc'; }

  /* ---------------- hinh ve tay: chu tuan loc nho (cung net voi tuong tuan loc noel-tuanloc.svg) ---------------- */
  function svgTl(cls) {
    return '<svg class="' + (cls || 'ntl-svg') + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<ellipse class="ntl-bong" cx="50" cy="93" rx="30" ry="4.6" fill="#000" opacity=".16"/>' +
      '<g transform="translate(56 62) scale(1.2)" stroke-linecap="round" stroke-linejoin="round">' +
      '<g class="ntl-chan"><g stroke="' + V + '" stroke-width="5"><path d="M13 4L15 24"/><path d="M6 6L5 24"/><path d="M-11 5L-14 24"/><path d="M-5 6L-4 24"/></g>' +
      '<g stroke="#8a5530" stroke-width="2.6"><path d="M13 4L15 24"/><path d="M6 6L5 24"/><path d="M-11 5L-14 24"/><path d="M-5 6L-4 24"/></g></g>' +
      '<path class="ntl-duoi" d="M21 -3q7 -3 6 -9" fill="none" stroke="' + V + '" stroke-width="3"/>' +
      '<ellipse cx="0" cy="0" rx="22" ry="9.5" fill="#a86b3c" stroke="' + V + '" stroke-width="2.2"/>' +
      '<ellipse cx="-2" cy="4" rx="14" ry="4" fill="#e8c9a0"/>' +
      '<g class="ntl-dau-g">' +
      '<path d="M-14 -4C-18 -10 -22 -15 -24 -19L-17 -23C-14 -17 -10 -11 -6 -7Z" fill="#a86b3c" stroke="' + V + '" stroke-width="2"/>' +
      '<g fill="none" stroke="#6b4423" stroke-width="2.4"><path d="M-22 -26l-3 -11m1.5 4l-6 -3m7.5 -1l-1 -7"/><path d="M-17 -26l2 -10m-1 4l5 -4m-4 0l1 -6"/></g>' +
      '<ellipse cx="-27" cy="-23" rx="9" ry="6.2" transform="rotate(-14 -27 -23)" fill="#a86b3c" stroke="' + V + '" stroke-width="2"/>' +
      '<path d="M-19 -27l6 -4l-1 6z" fill="#e8c9a0" stroke="' + V + '" stroke-width="1.6"/>' +
      '<circle class="ntl-mat" cx="-27" cy="-25" r="1.6" fill="' + V + '"/>' +
      '<circle class="ntl-mui-hao" cx="-36.5" cy="-21" r="6" fill="#ff5252" opacity=".3"/>' +
      '<circle cx="-36" cy="-21.5" r="3.4" fill="#ff3b3b" stroke="' + V + '" stroke-width="1.4"/></g>' +
      '<path d="M-8 -9C-6 -2 6 -2 8 -9" fill="none" stroke="#c62828" stroke-width="3.2"/><circle cx="0" cy="-3" r="2.4" fill="#ffd54f" stroke="' + V + '" stroke-width="1.2"/>' +
      '</g></svg>';
  }
  N.noelSvgTuanLoc = svgTl;

  /* ---------------- manh moi ---------------- */
  function thayTen(s, ten, html) {
    var t = tenNgan(ten);
    return html ? esc(s).split('{T}').join('<b class="ntl-ten" lang="vi">' + esc(t) + '</b>') : String(s).split('{T}').join(t);
  }
  function quaChu(q) { return '+' + q.xu + ' xu · +' + q.tuyet + ' ❄'; }
  function quaSau(m) { var c = cat(); return c.QUA[Math.min(c.QUA.length - 1, (m.tru || 0) + 1)]; }
  function htmlThe(m, nho) {
    var tenB = esc(tenNgan(m.ten));
    var h = '<div class="ntl-the' + (nho ? ' nho' : '') + '" data-ntl-the="' + esc(m.id) + '">' +
      '<span class="ntl-the-ic" aria-hidden="true">' + svgTl() + '</span><div class="ntl-the-chu">' +
      '<p class="ntl-cau" lang="zh">' + thayTen(m.zh, m.ten, true) + '</p>' +
      (m.vn ? '<p class="ntl-vn">💡 ' + thayTen(m.vn, m.ten, true) + '</p>' : '') +
      (m.py ? '<p class="ntl-py">' + thayTen(m.py, m.ten, true) + '</p>' : '') +
      '<p class="ntl-qua">Dắt về được: <b>' + quaChu(m.qua) + '</b>' + (m.tru ? ' <small>(đã giảm ' + m.tru + ' bậc)</small>' : '') + '</p>';
    if (!nho) {
      var sau = quaSau(m);
      h += '<div class="ntl-nut">' +
        (S.tham && S.tham.id === m.ban ? '<button type="button" class="nt-nut nt-nut-xanh" data-ntl-dong>🔎 Tìm trên nông trại này</button>'
          : '<button type="button" class="nt-nut nt-nut-xanh" data-ntl-tham="' + esc(m.ban) + '">🏡 Sang nông trại của ' + tenB + '</button>') +
        (m.vn ? '' : '<button type="button" class="nt-nut ntl-goi" data-ntl-goi="vn" data-id="' + esc(m.id) + '">💡 Gợi ý <small>tiếng Việt · quà còn ' + quaChu(sau) + '</small></button>') +
        (m.py ? '' : '<button type="button" class="nt-nut ntl-goi" data-ntl-goi="py" data-id="' + esc(m.id) + '">Xem pinyin <small>quà còn ' + quaChu(sau) + '</small></button>') +
        '</div>';
    }
    return h + '</div></div>';
  }

  /* ---------------- tai trang thai ---------------- */
  function tai() {
    return N.goi('/api/farm/noel/tuanloc').then(function (r) {
      D.d = r; D.luc = Date.now();
      if (r.st) N.nhanTrangThai(r.st);
      return r;
    });
  }
  function laiBang() { if (laBang()) { var tb = $('#ntBangThan'), y = tb ? tb.scrollTop : 0; N.veBang(); if (tb) tb.scrollTop = y; } }

  /* ---------------- bang ---------------- */
  function htmlDau(c) {
    return '<div class="ntl-dau"><span class="ntl-dau-h" aria-hidden="true">' + svgTl() + '</span><div>' +
      '<button type="button" class="ntl-ten-bang" data-doc="' + esc(c.TEN.zh) + '"><b lang="zh">' + esc(c.TEN.zh) + '</b> ' + esc(c.TEN.py) + ' · ' + esc(c.TEN.vn) + ' 🔊</button>' +
      '<p>9 chú tuần lộc của ông già Noel bị lạc trong thị trấn! Đọc manh mối tiếng Trung, sang nông trại bạn, tìm chú tuần lộc đang nấp rồi dắt về nhé.</p></div></div>';
  }
  function htmlTienDo(r, c) {
    var h = '<div class="ntl-tien" aria-label="Đã tìm ' + r.ve + '/' + r.tong + ' chú tuần lộc">';
    for (var i = 0; i < r.tong; i++) h += '<span class="ntl-o' + (i < r.ve ? ' ve' : '') + '">' + svgTl() + '</span>';
    h += '</div><div class="ntl-xe' + (r.xe ? ' co' : '') + '">' + N.img(c.K_XE, 'ntl-xe-h') + '<p>' +
      (r.xe ? '🎉 Em đã tìm đủ 9 chú — <b>Xe tuần lộc của ông già Noel</b> <span lang="zh">驯鹿雪橇</span> đang ở trong Túi đồ!'
        : 'Tìm đủ <b>9 chú</b> (em đã tìm <b>' + r.ve + '</b>) nhận đồ trang trí độc quyền <b>Xe tuần lộc của ông già Noel</b> <span lang="zh">驯鹿雪橇</span> + ' + c.THUONG_DU.xu + ' xu') + '</p></div>';
    return h;
  }
  N.dangKy('noel-tuanloc', function (than, b) {
    $('#ntBangTit').textContent = '🦌 Tìm tuần lộc 找驯鹿';
    N.datTab([], '');
    var c = cat();
    if (!c) { than.innerHTML = '<p class="nt-trong">Phần này chưa sẵn sàng.</p>'; return; }
    var tab = (b && b.tab) || '';
    if (/^cau:/.test(tab)) { veCauBang(than, c, tab.slice(4)); return; }
    if (!D.d || Date.now() - D.luc > 20000) {
      if (!D.d) than.innerHTML = htmlDau(c) + '<p class="nt-trong">Ông già Noel đang xem tuần lộc chạy đi đâu…</p>';
      var cu = !!D.d;
      tai().then(function () { if (laBang() && !/^cau:/.test((N.bangDang() || {}).tab || '')) laiBang(); }, function (e) { if (!cu && laBang()) than.innerHTML = htmlDau(c) + '<p class="nt-trong">' + esc(e.message) + '</p>'; });
      if (!cu) return;
    }
    var r = D.d, h = '<div class="ntl-bang">' + htmlDau(c);
    if (!r.mua) h += '<p class="ntl-tb">Mùa Noel đã qua — hẹn em mùa sau nhé!</p>';
    else if (r.truoc) h += '<p class="ntl-tb">Còn <b>' + r.truoc + '</b> ngày nữa (1/12) tuần lộc mới bắt đầu lạc đường — đợi nhé! 🦌</p>';
    else {
      h += htmlTienDo(r, c);
      if (r.het && !r.dot) h += '<p class="ntl-tb">🎄 Đêm Giáng sinh rồi — ông già Noel đã thắng xe lên đường. Em đã tìm được <b>' + r.ve + '/' + r.tong + '</b> chú tuần lộc.</p>';
      else if (r.moi.length) {
        h += '<h3 class="ntl-h">Manh mối của em <small>(chỉ em thấy tuần lộc của em)</small></h3>' + r.moi.map(function (m) { return htmlThe(m); }).join('');
        h += '<p class="nt-meo">Đọc kỹ câu tiếng Trung để biết tuần lộc nấp ở <b>nông trại của ai</b> và <b>chỗ nào</b>. Tìm thấy thì chạm vào chú tuần lộc, trả lời đúng 1 câu từ bài em đã học là dắt về được. Xem gợi ý hoặc trả lời sai thì quà ít đi một chút.</p>';
      } else if (r.ve >= r.tong) h += '<p class="ntl-tb">🎉 Em đã dắt đủ 9 chú tuần lộc về với ông già Noel. Cảm ơn em! <span lang="zh">谢谢你！</span></p>';
      else if (r.thieuBan) h += '<p class="ntl-tb">Chưa có bạn nào cùng lớp mở nông trại để tuần lộc nấp — rủ bạn mở nông trại rồi quay lại nhé!</p>';
      else h += '<p class="ntl-tb">Hôm nay em đã tìm hết tuần lộc lạc rồi 👏 Mai có thêm ' + Math.min(c.MOI_NGAY, r.tong - r.mo) + ' chú nữa — nhớ quay lại nhé!</p>';
      if (r.xong && r.xong.length) h += '<p class="ntl-da">Đã tìm thấy ở nông trại: ' + r.xong.map(function (x) { return '<span>🦌 ' + esc(tenNgan(x.ten)) + '</span>'; }).join('') + '</p>';
    }
    than.innerHTML = h + '</div>';
    ganBang(than);
  });
  function ganBang(than) {
    $all('img', than).forEach(function (im) { im.addEventListener('error', function () { im.classList.add('hong'); }, { once: true }); });
    $all('[data-doc]', than).forEach(function (x) { x.addEventListener('click', function () { N.doc(x.getAttribute('data-doc')); }); });
    $all('[data-ntl-tham]', than).forEach(function (x) { x.addEventListener('click', function () { sangTham(x.getAttribute('data-ntl-tham')); }); });
    $all('[data-ntl-dong]', than).forEach(function (x) { x.addEventListener('click', N.dongBang); });
    $all('[data-ntl-goi]', than).forEach(function (x) {
      x.addEventListener('click', function () {
        if (x.disabled) return;
        x.disabled = true;
        N.goi('/api/farm/noel/tuanloc/goi', { id: x.getAttribute('data-id'), muc: x.getAttribute('data-ntl-goi') }).then(function (r) {
          capNhatMoi(r.moi);
          laiBang();
          veChip();
        }, function (e) { x.disabled = false; N.bao(e.message, 'loi'); });
      });
    });
  }
  function capNhatMoi(m) {
    if (!m) return;
    [D.d && D.d.moi, P.moi].forEach(function (ds) { if (!ds) return; for (var i = 0; i < ds.length; i++) if (ds[i].id === m.id) ds[i] = m; });
  }

  /* ---------------- sang tham nong trai ban (luong tham ban co san) ---------------- */
  function sangTham(id) {
    if (!id) return;
    if (S.tham && S.tham.id === id) { N.dongBang(); return; }
    if (typeof N.thamBan === 'function') { N.thamBan(id); return; }
    // nong-trai.js chua xuat thamBan: bam lo dat cua ban trong thi tran (cung luong voi cham lo dat)
    var tt = $('#ntThiTran');
    if (!tt) { N.bao('Mở Thị trấn để sang thăm nông trại bạn nhé.'); return; }
    var a = document.createElement('span');
    a.setAttribute('data-lo', id);
    a.hidden = true;
    tt.appendChild(a);
    a.click();
    a.remove();
  }

  /* ---------------- tuan loc tren nong trai ban ---------------- */
  function veTl() {
    var dat = $('#ntDat');
    if (!dat) return;
    $all('.ntl-tl', dat).forEach(function (x) { if (!x.classList.contains('di')) x.remove(); });
    if (!S.tham || P.id !== S.tham.id) return;
    var T = S.o || 48;
    P.ds.forEach(function (p, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ntl-tl b-' + p.ben + ' n-' + (p.nhom || '');
      b.setAttribute('data-ntl', p.id);
      b.setAttribute('aria-label', 'Chú tuần lộc đang nấp — chạm để dắt về');
      b.style.left = (p.x * T) + 'px';
      b.style.top = (p.y * T) + 'px';
      b.style.width = T + 'px';
      b.style.height = T + 'px';
      b.style.setProperty('--tre', '-' + (i * 1.3).toFixed(1) + 's');
      b.innerHTML = '<span class="ntl-dung"><span class="ntl-nap">' + svgTl() + '</span><i aria-hidden="true"></i><i aria-hidden="true"></i></span>';
      ['pointerdown', 'mousedown', 'touchstart'].forEach(function (ev) { b.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true }); });
      b.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); chamTl(p.id, b); });
      dat.appendChild(b);
    });
  }
  function chamTl(id, el) {
    if (el) el.classList.add('cham');
    N.doc('驯鹿');
    Q.id = id; Q.kq = null;
    N.moBang('noel-tuanloc', 'cau:' + id);
  }
  // the manh moi nho khi dang tham nong trai co tuan loc cua em
  function veChip() {
    var chip = $('#ntlChip');
    var ds = S.tham && P.id === S.tham.id ? P.moi : [];
    if (!ds.length || !mua()) { if (chip) chip.remove(); return; }
    if (!chip) {
      chip = document.createElement('button');
      chip.type = 'button';
      chip.id = 'ntlChip';
      chip.className = 'ntl-chip';
      chip.addEventListener('click', function () { N.moBang('noel-tuanloc'); });
      document.body.appendChild(chip);
    }
    var m = ds[0];
    chip.setAttribute('aria-label', 'Manh mối tuần lộc: ' + thayTen(m.zh, m.ten) + (m.vn ? ' — ' + thayTen(m.vn, m.ten) : ''));
    chip.innerHTML = '<span class="ntl-chip-ic" aria-hidden="true">' + svgTl() + '</span><span class="ntl-chip-chu"><b lang="zh">' + thayTen(m.zh, m.ten, true) + '</b>' +
      (m.vn ? '<small>💡 ' + thayTen(m.vn, m.ten, true) + '</small>' : '') + (m.py ? '<small class="py">' + thayTen(m.py, m.ten, true) + '</small>' : '') +
      (ds.length > 1 ? '<small>+' + (ds.length - 1) + ' chú nữa ở đây</small>' : '') + '</span>';
    datChoChip(chip);
  }
  // nam ngay tren thanh nut khi tham ban (.nt-tham-dock), khong de len nut
  function datChoChip(chip) {
    chip = chip || $('#ntlChip');
    if (!chip) return;
    var dock = $('.nt-tham-dock'), duoi = 14;
    if (dock) { var r = dock.getBoundingClientRect(); if (r.height && r.top < innerHeight) duoi = Math.max(14, Math.round(innerHeight - r.top + 8)); }
    chip.style.bottom = duoi + 'px';
  }
  window.addEventListener('resize', function () { datChoChip(); });
  function kiemTham() {
    var k = kt();
    var co = !!(S.tham && mua() && k && k.dot && (k.ban || []).indexOf(S.tham.id) >= 0);
    if (!co) {
      if (!S.tham || P.id !== S.tham.id || !k || (k.ban || []).indexOf(P.id) < 0) { P.id = ''; P.ds = []; P.moi = []; }
      veTl(); veChip();
      return;
    }
    if (P.id === S.tham.id) { veTl(); veChip(); return; }
    var id = S.tham.id;
    if (P.dang === id) return;
    P.dang = id;
    N.goi('/api/farm/noel/tuanloc/o/' + encodeURIComponent(id)).then(function (r) {
      P.dang = '';
      if (!S.tham || S.tham.id !== id) return;
      P.id = id; P.ds = r.ds || []; P.moi = r.moi || [];
      veTl(); veChip();
      if (P.ds.length && !P.bao[id]) {
        P.bao[id] = 1;
        setTimeout(function () { if (S.tham && S.tham.id === id) N.bao('🦌 Có tuần lộc của em đang nấp ở nông trại này! Đọc manh mối rồi tìm nhé.'); }, 1800);
      }
    }, function () { P.dang = ''; });
  }
  N.sauVe.push(kiemTham);

  /* ---------------- cau hoi khi cham tuan loc ---------------- */
  function veCauBang(than, c, id) {
    var dau = '<div class="ntl-dau nho"><span class="ntl-dau-h" aria-hidden="true">' + svgTl() + '</span><div>' +
      '<button type="button" class="ntl-ten-bang" data-doc="驯鹿"><b lang="zh">驯鹿</b> xùnlù · tuần lộc 🔊</button>' +
      '<p>Em tìm thấy rồi! Trả lời đúng 1 câu từ bài em đã học để dắt tuần lộc về với ông già Noel.</p></div></div>';
    if (Q.kq && Q.id === id) { than.innerHTML = dau + '<div id="ntlCau"></div>'; ganBang(than); ketQua(Q.kq.r, Q.kq.chon, Q.kq.cau, true); return; }
    than.innerHTML = dau + '<div id="ntlCau"><p class="nt-trong">Tuần lộc đang nghiêng đầu chờ em…</p></div>';
    ganBang(than);
    Q.id = id;
    N.goi('/api/farm/noel/tuanloc/cau', { id: id }).then(function (r) {
      if (!laBang() || Q.id !== id) return;
      veCau(r.cau, id);
    }, function (e) {
      var hop = $('#ntlCau');
      if (hop) hop.innerHTML = '<p class="ntl-tb">' + esc(e.message) + '</p><div class="nt-hang-nut"><button type="button" class="nt-nut" data-ntl-dong>Để sau</button></div>';
      ganBang(than);
    });
  }
  function veCau(q, id) {
    var hop = $('#ntlCau');
    if (!hop) return;
    var h = q.hoi || {}, laZh = q.k === 'nghia' || q.k === 'thieu';
    var deBai = q.k === 'nghia' ? '<div class="nt-ch-vn">' + esc(h.vn) + '</div>'
      : q.k === 'thieu' ? '<div class="nt-ch-zh" lang="zh">' + esc(h.thieu) + '</div><div class="nt-ch-goi">' + esc(h.vn || '') + '</div>'
        : '<div class="nt-ch-zh" lang="zh">' + esc(h.zh) + '</div>';
    hop.innerHTML = '<div class="nt-ch ntl-ch"><p class="nt-ch-kieu">' + (TEN_KIEU[q.k] || 'Chọn đáp án đúng') + '</p>' + deBai +
      '<div class="nt-ch-lua' + (laZh ? ' zh' : '') + '">' + q.lua.map(function (l, j) {
        return '<button type="button" data-ntl-chon="' + j + '"' + (laZh ? ' lang="zh"' : '') + '>' + esc(l) + '</button>';
      }).join('') + '</div><p class="nt-ch-giai" id="ntlGiai" aria-live="polite"></p><div id="ntlKq"></div></div>';
    Q.khoa = false;
    $all('[data-ntl-chon]', hop).forEach(function (b) {
      b.addEventListener('click', function () {
        if (Q.khoa) return;
        Q.khoa = true;
        var chon = +b.getAttribute('data-ntl-chon');
        N.goi('/api/farm/noel/tuanloc/tl', { id: id, chon: chon }).then(function (r) {
          Q.kq = { r: r, chon: chon, cau: q };
          ketQua(r, chon, q, false);
        }, function (e) { Q.khoa = false; N.bao(e.message, 'loi'); });
      });
    });
  }
  function quaHtml(ds) {
    if (N.noelQuaHtml) return N.noelQuaHtml(ds);
    var c = S.cat || {};
    return '<ul class="ntl-qua-ds">' + (ds || []).map(function (q) {
      if (q.loai === 'xu') return '<li>' + N.img('ic-xu') + ' <b>+' + q.n + '</b> xu</li>';
      if (q.loai === 'tuyet') return '<li>' + N.img('noel-tuyet') + ' <b>+' + q.n + '</b> bông tuyết <span lang="zh">雪花</span></li>';
      if (q.loai === 'tt') { var t = (c.TT || {})[q.k] || {}; return '<li>' + N.img(q.k) + ' ' + esc(t.vn || q.k) + ' <span lang="zh">' + esc(t.zh || '') + '</span> — trong Túi đồ</li>'; }
      return '';
    }).join('') + '</ul>';
  }
  function ketQua(r, chon, q, lai) {
    var hop = $('#ntlCau');
    if (!hop) return;
    if (!$('[data-ntl-chon]', hop) && q) veCau(q, Q.id);
    $all('[data-ntl-chon]', hop).forEach(function (x, j) { x.disabled = true; x.classList.add(j === r.dap ? 'dung' : j === chon ? 'sai' : 'mo'); });
    var g = $('#ntlGiai', hop);
    if (g) g.innerHTML = '<b lang="zh">' + esc(r.zh) + '</b> ' + esc(r.py) + ' — ' + esc(r.vn);
    var kq = $('#ntlKq', hop), el = $('#ntDat .ntl-tl[data-ntl="' + Q.id + '"]'), daCo = !!lai; // lai: ve lai bang (trang thai moi) — khong phat tieng / cap nhat lan nua
    if (!daCo) { N.tieng(r.dung ? 'dung' : 'sai'); if (r.zh) N.doc(r.zh); }
    if (r.dung) {
      var c = cat();
      kq.innerHTML = '<div class="ntl-ve"><div class="ntl-ve-h" aria-hidden="true">' + svgTl() + '<span class="ntl-ve-sao"></span></div>' +
        '<p class="ntl-ve-t">🎉 Đúng rồi! Chú tuần lộc đã về với ông già Noel <b>(' + r.ve + '/' + c.TONG + ')</b></p>' + quaHtml(r.qua) +
        (r.xe ? '<p class="ntl-ve-xe">' + N.img(c.K_XE, 'ntl-xe-h') + '🛷 Em đã tìm đủ 9 chú! Nhận <b>Xe tuần lộc của ông già Noel</b> <span lang="zh">驯鹿雪橇</span> — mở Túi đồ để đặt lên nông trại nhé!</p>' : '') +
        '<button type="button" class="nt-nut nt-nut-xanh" data-ntl-xong>Cảm ơn tuần lộc! <span lang="zh">谢谢！</span></button></div>';
      if (!daCo) {
        if (el) { el.classList.add('di'); setTimeout(function () { if (el.parentNode) el.remove(); }, giam() ? 300 : 1400); }
        P.ds = P.ds.filter(function (x) { return x.id !== Q.id; });
        P.moi = P.moi.filter(function (x) { return x.id !== Q.id; });
        D.d = null;
        if (r.st) N.nhanTrangThai(r.st);
        veChip();
        var h = $('.ntl-ve-h', kq);
        if (h && N.fx && N.fx.mung && !giam()) setTimeout(function () { N.fx.mung(h, !!r.xe); }, 250);
      }
    } else {
      kq.innerHTML = '<p class="ntl-tb">Chưa đúng rồi — tuần lộc giật mình chạy sang chỗ khác trên nông trại này! Đọc manh mối mới rồi tìm tiếp nhé 🦌</p>' +
        (r.moi ? htmlThe(r.moi, true) : '') +
        '<div class="nt-hang-nut"><button type="button" class="nt-nut nt-nut-xanh" data-ntl-xong>🔎 Tìm tiếp</button></div>';
      if (!daCo) {
        if (r.moi) capNhatMoi(r.moi);
        if (r.cho) {
          for (var i = 0; i < P.ds.length; i++) if (P.ds[i].id === r.cho.id) P.ds[i] = r.cho;
          if (el && !giam()) { el.classList.add('chay'); el.classList.remove('cham'); setTimeout(veTl, 900); } else veTl();
        }
        D.d = null;
        if (r.st) N.nhanTrangThai(r.st);
        veChip();
      }
    }
    var xong = $('[data-ntl-xong]', kq);
    if (xong) xong.addEventListener('click', function () { Q.kq = null; N.dongBang(); });
    $all('img', kq).forEach(function (im) { im.addEventListener('error', function () { im.classList.add('hong'); }, { once: true }); });
  }

  /* ---------------- nut trong bang ⋯ Thêm + nut tren bang chao ---------------- */
  function nutThem() {
    var luoi = $('#ntThemLuoi');
    if (!luoi || !S.st || !S.st.kt) return;
    var b = $('#ntThemNoelTl');
    if (!b) {
      b = document.createElement('button');
      b.type = 'button';
      b.className = 'nt-them-o ntl-them';
      b.id = 'ntThemNoelTl';
      b.setAttribute('data-mo', 'noel-tuanloc');
      b.innerHTML = '<span class="nt-them-emo" aria-hidden="true">🦌</span><span class="nt-muc-chu"><b>Tìm tuần lộc <span lang="zh">找驯鹿</span></b><small id="ntlPhu"></small></span><i class="nt-cham" id="ntlCham" hidden></i>';
      var sau = $('#ntThemNoelTuyet') || $('#ntThemNoelLich');
      luoi.insertBefore(b, sau ? sau.nextSibling : luoi.querySelector('.nt-them-o'));
    }
    var k = kt() || {}, on = mua() && (k.dot || k.ve > 0);
    b.hidden = !on;
    var cham = $('#ntlCham'), phu = $('#ntlPhu'), can = on && (k.moi || k.con > 0);
    if (cham && cham.hidden === !!can) cham.hidden = !can;
    if (phu) phu.textContent = k.xe ? '🛷 đã tìm đủ 9 chú!' : k.moi ? 'có tuần lộc mới lạc đường — tìm ngay!' : k.con ? k.con + ' chú đang nấp · đã tìm ' + (k.ve || 0) + '/' + (k.tong || 9) : 'đã tìm ' + (k.ve || 0) + '/' + (k.tong || 9) + ' chú tuần lộc';
  }
  function nutBan() {
    var hang = $('#ntNoelBan .nt-noel-ban-nut');
    if (!hang || hang.querySelector('[data-ntl-ban]')) return;
    var k = kt();
    if (!k || !k.dot) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'nt-nut nt-nut-nho';
    b.setAttribute('data-ntl-ban', '1');
    b.textContent = '🦌 Tìm tuần lộc';
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var bn = $('#ntNoelBan');
      if (bn) bn.remove();
      try { localStorage.setItem('hyv_noel_an', String((S.st.kt.noel || {}).nam || '')); } catch (er) { /* bo qua */ }
      N.dongThiTran();
      N.moBang('noel-tuanloc');
    });
    hang.appendChild(b);
  }
  N.sau.push(function () {
    if (!S.st || !S.st.kt) return;
    nutThem();
    if (mua()) setTimeout(nutBan, 0);
    kiemTham();
  });
  if (S.st) { nutThem(); setTimeout(nutBan, 0); kiemTham(); }
})();
