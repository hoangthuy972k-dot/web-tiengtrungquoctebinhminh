/* ══════════════════════════════════════════════════════════════════
   NONG TRAI — Mua Noel: Hat mung Giang sinh 报佳音 bào jiāyīn (2026-12-01) — luyen NOI.
   May chu (nong-trai-noel-hat.js) cham + giu moi luat (luot / ngay, qua, dan hop xuong); o day chi ve:
   - nut "🎶 Hát mừng" tren thanh tham ban + nut trong bang ⋯ Thêm (dan hop xuong cua lop).
   - bang 'noel-hat': tab 'hat' (dang tham ban: chon 1 trong 12 cau -> nghe mau -> 🎤 hat, trinh duyet nghe zh-CN, gui chu nghe
     duoc len may chu cham >= 70%; may khong nghe duoc -> Tự chấm: nghe mau, ghi am / doc theo, tu xac nhan — qua it hon),
     'lop' (Dàn hợp xướng của lớp: tong bai, moc 50/100/200, ban hat nhieu), 'nghe' (bai cac ban hat tang em), 'tap' (tap hat, khong qua).
   - ban hat mung (SVG ve tay: em be quang khan do, not nhac bay, tuyet) canh nha: nong trai cua em khi hom nay co ban hat tang;
     nong trai ban dang tham khi hom nay ban do da duoc hat tang (ke ca bai em vua hat).
   - nhat ky: 'hat' ("🎶 <ten> đã hát mừng: 圣诞快乐！"), 'hatmoc' (qua moc dan hop xuong).
   Day la bai noi (khong phai cau do) nen hien pinyin + nghia. Nhieu dien thoai khong doc duoc giong Trung -> bao nhe, van hat duoc.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var N = window.NTX;
  if (!N) return;
  var $ = N.$, $all = N.$all, esc = N.esc, goi = N.goi, bao = N.bao, S = N.S;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition || null;
  var V = '#2b1d3a';
  // H: trang thai bai dang hat (giu qua cac lan ve lai bang)
  var H = { c: -1, tu: !SR, rec: null, dem: null, loiMic: '', kq: null, daNghe: false, khongDoc: false, ghiAm: null, ghiUrl: '', gui: false, rid: '', nghe: '' };
  var D = { d: null, id: null, luc: 0 }; // du lieu bang (GET /api/farm/noel/hat)
  var THAM = { id: '', ds: [] };          // ban dang tham: bai ban do nhan hom nay (ve ban hat canh nha)

  function cat() { return (S.cat && S.cat.NOEL_HAT) || null; }
  function mua() { var n = S.st && S.st.kt && S.st.kt.noel; return !!(n && n.mua && cat()); }
  function kt() { return (S.st && S.st.kt && S.st.kt.noelHat) || { con: 0, hn: 0, moi: 0 }; }
  function giam() { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } }
  function tenNgan(t) { return window.NhanVat && NhanVat.tenNgan ? NhanVat.tenNgan(t || '') : (t || ''); }
  function maMoi() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 10); }
  function cau(i) { var c = cat(); return (c && c.cau[i]) || { zh: '', py: '', vn: '', cap: 1 }; }
  function laBang() { var b = N.bangDang(); return b && b.loai === 'noel-hat'; }
  function luc(t) {
    var p = Math.max(0, Math.floor((Date.now() - t) / 60000));
    return p < 1 ? 'vừa xong' : p < 60 ? p + ' phút trước' : p < 1440 ? Math.floor(p / 60) + ' giờ trước' : Math.floor(p / 1440) + ' ngày trước';
  }
  var HAN = /[㐀-鿿豈-﫿]/;
  var SAO_CAP = ['', '★', '★★', '★★★'];
  var TEN_CAP = ['', 'Dễ', 'Vừa', 'Khó'];

  /* ---------------- hinh ve tay ---------------- */
  // 1 not nhac (moc don / moc doi), vien dam
  function svgNot(x, y, s, mau, doi) {
    var g = '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="' + V + '" stroke-width="2" stroke-linejoin="round">';
    if (doi) g += '<path d="M6 0V-20L24 -25V-5" fill="none" stroke-width="3"/><path d="M6 -20L24 -25V-19L6 -14Z" fill="' + V + '"/>' +
      '<ellipse cx="1" cy="0" rx="6" ry="4.6" transform="rotate(-20 1 0)" fill="' + mau + '"/><ellipse cx="19" cy="-5" rx="6" ry="4.6" transform="rotate(-20 19 -5)" fill="' + mau + '"/>';
    else g += '<path d="M6 0V-22q8 3 10 10" fill="none" stroke-width="3" stroke-linecap="round"/><ellipse cx="1" cy="0" rx="6.4" ry="4.8" transform="rotate(-20 1 0)" fill="' + mau + '"/>';
    return g + '</g>';
  }
  // Em be hat mung: mu Noel, khan do, cam sach nhac mo; not nhac bay + tuyet (dung chung cho bang + canh nha)
  function svgBanHat(n) {
    var h = '<svg class="hm-svg" viewBox="0 0 120 120" aria-hidden="true" focusable="false">' +
      '<ellipse cx="54" cy="112" rx="30" ry="5" fill="#000" opacity=".14"/>' +
      '<g class="hm-nguoi">' +
      // than ao khoac xanh
      '<path d="M32 108q-2-30 22-34 24 4 22 34z" fill="#2e7d32" stroke="' + V + '" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M54 76v32" stroke="#1b5e20" stroke-width="2"/>' +
      // khan do
      '<path d="M38 74q16 8 32 0l1 7q-17 8-34 0z" fill="#e53935" stroke="' + V + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M62 80l5 18-7 2-4-17z" fill="#e53935" stroke="' + V + '" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<path d="M61 92l7-1M60 96l7-1" stroke="#fff" stroke-width="1.6"/>' +
      // dau
      '<circle cx="54" cy="56" r="17" fill="#ffd3b0" stroke="' + V + '" stroke-width="2.6"/>' +
      '<path d="M40 50q2-10 14-11 12 1 14 11-6-4-14-4-8 0-14 4z" fill="#5d4037" stroke="' + V + '" stroke-width="2"/>' +
      // mu Noel
      '<path d="M37 47q2-24 22-24 12 0 22 14l-8 4q-6-8-14-8-12 0-14 14z" fill="#e53935" stroke="' + V + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<circle cx="80" cy="40" r="5.5" fill="#fff" stroke="' + V + '" stroke-width="2"/>' +
      '<rect x="34" y="43" width="40" height="9" rx="4.5" fill="#fff" stroke="' + V + '" stroke-width="2.2"/>' +
      // mat nham vui + mieng hat (o)
      '<path d="M45 59q3-3 6 0M57 59q3-3 6 0" fill="none" stroke="' + V + '" stroke-width="2" stroke-linecap="round"/>' +
      '<ellipse class="hm-mieng" cx="54" cy="66" rx="3.4" ry="4" fill="#c62828" stroke="' + V + '" stroke-width="1.6"/>' +
      '<circle cx="43" cy="64" r="3" fill="#ff8a80" opacity=".7"/><circle cx="65" cy="64" r="3" fill="#ff8a80" opacity=".7"/>' +
      // sach nhac
      '<g transform="rotate(-8 54 92)"><path d="M36 86l18 4 18-4v16l-18 4-18-4z" fill="#fffaf0" stroke="' + V + '" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M54 90v16" stroke="' + V + '" stroke-width="1.8"/><path d="M40 92l10 2M40 96l10 2M58 94l10-2M58 98l10-2" stroke="#b0a2c0" stroke-width="1.4"/></g>' +
      '<circle cx="38" cy="96" r="4.5" fill="#ffd3b0" stroke="' + V + '" stroke-width="2"/><circle cx="70" cy="96" r="4.5" fill="#ffd3b0" stroke="' + V + '" stroke-width="2"/>' +
      '</g>' +
      // not nhac bay
      '<g class="hm-not hm-not-1">' + svgNot(86, 46, 0.7, '#ffd54f', false) + '</g>' +
      '<g class="hm-not hm-not-2">' + svgNot(92, 24, 0.6, '#ff80ab', true) + '</g>' +
      '<g class="hm-not hm-not-3">' + svgNot(14, 34, 0.6, '#40c4ff', false) + '</g>';
    for (var i = 0; i < 7; i++) h += '<circle class="hm-tuyet" cx="' + ((i * 37 + 9) % 116) + '" cy="' + ((i * 23 + 6) % 60) + '" r="' + (1.6 + (i % 3) * 0.6) + '" fill="#fff" stroke="#b3d4f5" stroke-width=".6" style="animation-delay:-' + (i % 5) * 0.9 + 's"/>';
    return h + '</svg>' + (n > 1 ? '<b class="hm-so">' + n + '</b>' : '');
  }

  /* ---------------- ban hat canh nha ---------------- */
  function soHatNha() {
    if (S.tham) return THAM.id === S.tham.id ? THAM.ds.length : 0;
    return kt().hn || 0;
  }
  function veBanHatNha() {
    var dat = $('#ntDat');
    if (!dat) return;
    $all('.hm-nha', dat).forEach(function (x) { x.remove(); });
    if (!mua()) return;
    var n = soHatNha();
    if (!n) return;
    var nha = dat.querySelector('.nt-vat.nt-k-nha');
    if (!nha) return;
    var el = document.createElement('span');
    el.className = 'hm-nha';
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', S.tham ? 'Hôm nay bạn này được hát mừng ' + n + ' bài' : 'Hôm nay các bạn hát mừng em ' + n + ' bài — chạm để xem');
    el.innerHTML = svgBanHat(n);
    var mo = function (e) { e.preventDefault(); e.stopPropagation(); moBangHat(S.tham ? 'hat' : 'nghe'); };
    el.addEventListener('click', mo);
    el.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') mo(e); });
    (nha.querySelector('.nt-dung') || nha).appendChild(el);
  }
  var thamDa = '';
  function kiemTham() {
    veNutTham();
    if (!mua() || !S.tham) { thamDa = ''; return; }
    if (thamDa === S.tham.id) return;
    thamDa = S.tham.id;
    var id = S.tham.id;
    taiDl(id).then(function (r) {
      if (r.ban && S.tham && S.tham.id === id) { THAM.id = id; THAM.ds = r.ban.ds || []; veBanHatNha(); }
    }, function () {});
  }

  /* ---------------- nut tren thanh tham ban + nut trong bang Them ---------------- */
  function veNutTham() {
    var hang = $('#ntTham .nt-tham-trai');
    if (!hang) return;
    var on = mua() && !!S.tham, b = $('#hmThamNut');
    if (!b && on) {
      b = document.createElement('button');
      b.type = 'button'; b.id = 'hmThamNut'; b.className = 'nt-cu nt-tc hm-tham-nut';
      b.innerHTML = '<span class="nt-tc-ic" aria-hidden="true">🎶</span><span class="nt-tc-chu">Hát mừng</span>';
      b.addEventListener('click', function () { if (S.tham) moBangHat('hat'); });
      hang.insertBefore(b, hang.firstChild);
    }
    if (b) b.hidden = !on;
  }
  function veNutThem() {
    var luoi = $('#ntThemLuoi');
    if (!luoi) return;
    var b = $('#hmThemNut'), t = kt(), on = mua() || t.moi > 0;
    if (!on) { if (b) b.hidden = true; return; }
    if (!b) {
      b = document.createElement('button');
      b.type = 'button'; b.id = 'hmThemNut'; b.className = 'nt-them-o hm-them'; b.setAttribute('data-mo', 'noel-hat');
      b.innerHTML = '<span class="nt-them-emo" aria-hidden="true">🎶</span><span class="nt-muc-chu"><b>Hát mừng Giáng sinh <span lang="zh">报佳音</span></b><small id="hmThemPhu"></small></span><i class="nt-cham" id="hmThemCham" hidden></i>';
      var sau = $('#thThemNut');
      luoi.insertBefore(b, sau ? sau.nextSibling : luoi.firstChild);
    }
    b.hidden = false;
    $('#hmThemPhu').textContent = t.moi ? t.moi + ' bài bạn hát tặng em — nghe nhé!' : mua() ? 'sang thăm bạn, hát chúc tiếng Trung · hôm nay còn ' + t.con + ' bài' : 'dàn hợp xướng của lớp';
    $('#hmThemCham').hidden = !t.moi;
  }

  /* ---------------- tai du lieu ---------------- */
  function taiDl(id) {
    return goi('/api/farm/noel/hat' + (id ? '?id=' + encodeURIComponent(id) : '')).then(function (r) { D.d = r; D.id = id || ''; D.luc = Date.now(); return r; });
  }
  function moBangHat(tab) {
    dungMic();
    N.moBang('noel-hat', tab || '');
  }

  /* ---------------- bang ---------------- */
  var tabCu = '';
  N.dangKy('noel-hat', function (than, b) {
    var c = cat();
    $('#ntBangTit').textContent = '🎶 Hát mừng Giáng sinh 报佳音';
    if (!c) { N.datTab([], ''); than.innerHTML = '<p class="nt-trong">Chưa sẵn sàng.</p>'; return; }
    var id = S.tham ? S.tham.id : '';
    var tabs = id ? [['hat', '🎶 Hát tặng ' + tenNgan(S.tham.ten)], ['lop', '🎄 Hợp xướng lớp']]
      : [['lop', '🎄 Hợp xướng lớp'], ['nghe', '📬 Bạn hát tặng em' + (kt().moi ? ' (' + kt().moi + ')' : '')], ['tap', '🎤 Tập hát']];
    var tab = b.tab;
    if (!tabs.some(function (x) { return x[0] === tab; })) tab = id ? 'hat' : (kt().moi ? 'nghe' : 'lop');
    if (tab !== tabCu) { dungMic(); tabCu = tab; }
    b.tab = tab;
    N.datTab(tabs, tab);
    if (!D.d || D.id !== id || Date.now() - D.luc > 15000) {
      var cu = D.d && D.id === id;
      if (!cu) than.innerHTML = '<p class="nt-trong">Đang tải…</p>';
      taiDl(id).then(function (r) {
        if (r.ban && S.tham && S.tham.id === id) { THAM.id = id; THAM.ds = r.ban.ds || []; }
        if (laBang()) N.veBang();
      }, function (e) { if (!cu) than.innerHTML = '<p class="nt-trong">' + esc(e.message) + '</p>'; });
      if (!cu) return;
    }
    if (tab === 'lop') return veLop(than);
    if (tab === 'nghe') return veNghe(than);
    veHat(than, tab === 'hat' ? D.d.ban : null);
  });

  // chu Han cua cau, chu may chua nghe ra to do (trung: theo thu tu chu Han, bo dau cau)
  function cauTo(x, trung) {
    var k = 0, s = '';
    Array.prototype.forEach.call(x.zh, function (ch) {
      if (HAN.test(ch)) { var ok = !trung || trung[k]; k++; s += '<span class="' + (ok ? '' : 'hm-sai') + '">' + esc(ch) + '</span>'; } else s += esc(ch);
    });
    return s;
  }
  function veHat(than, ban) {
    var c = cat(), r = D.d, x = H.c >= 0 ? cau(H.c) : null;
    var h = '';
    if (ban) {
      var ly = !r.mua ? 'Mùa Noel đã qua — hẹn em mùa sau nhé!' : ban.chan ? 'Bạn này hiện chưa nghe hát từ em.'
        : ban.da ? '✓ Hôm nay em đã hát tặng ' + esc(tenNgan(ban.ten)) + ' rồi — sang hát cho bạn khác nhé!'
        : !r.em.con ? 'Hôm nay em đã hát đủ ' + c.hatNgay + ' bài — giữ giọng mai hát tiếp nhé! 🎶'
        : !ban.conNhan ? 'Hôm nay ' + esc(tenNgan(ban.ten)) + ' đã nghe ' + c.nhanNgay + ' bài hát rồi — mai em quay lại nhé!' : '';
      h += '<div class="hm-dau"><div class="hm-dau-hinh">' + svgBanHat(0) + '</div><div>' +
        '<p><b>Hát chúc ' + esc(tenNgan(ban.ten)) + '</b> một câu tiếng Trung! Hát đạt (máy nghe đúng ≥ ' + c.dat + '%): em nhận <b>❄ bông tuyết</b> cho người tuyết, ' +
        esc(tenNgan(ban.ten)) + ' cũng được 1 bông và thấy tên em trong nhật ký.</p>' +
        '<p class="hm-nho">Hôm nay em còn <b>' + r.em.con + '/' + c.hatNgay + '</b> bài · mỗi bạn 1 bài/ngày' +
        (ban.ds && ban.ds.length ? ' · hôm nay ' + ban.ds.length + ' bạn đã hát cho ' + esc(tenNgan(ban.ten)) : '') + '</p></div></div>';
      if (ly) { than.innerHTML = h + '<p class="nt-trong">' + ly + '</p>' + (ban.ds && ban.ds.length ? dsDaHat(ban.ds) : ''); return; }
    } else {
      h += '<p class="nt-meo">🎤 Tập hát trước khi sang thăm bạn: chọn câu, nghe mẫu rồi hát. Tập không tính lượt, không có quà — sang nông trại bạn rồi bấm <b>🎶 Hát mừng</b> để tặng bạn nhé!</p>';
    }
    // 1. chon cau
    h += '<h3 class="hm-h">1 · Chọn câu hát <small>(★ dễ → ★★★ khó' + (ban ? ', khó hơn nhiều bông tuyết hơn' : '') + ')</small></h3><div class="hm-ds">' +
      c.cau.map(function (y, i) {
        var qua = ban ? '<em class="hm-qua">❄ ' + (c.tuyetMic[y.cap] || 1) + '</em>' : '';
        return '<button type="button" class="hm-chon' + (i === H.c ? ' bat' : '') + '" data-hm-c="' + i + '" aria-pressed="' + (i === H.c) + '">' +
          '<i class="hm-sao" title="' + TEN_CAP[y.cap] + '">' + SAO_CAP[y.cap] + '</i><b lang="zh">' + esc(y.zh) + '</b><small>' + esc(y.py) + '</small><span>' + esc(y.vn) + '</span>' + qua + '</button>';
      }).join('') + '</div>';
    // 2. hat
    h += '<h3 class="hm-h" id="hmBuoc2">2 · Hát to</h3>';
    if (!x) h += '<p class="nt-trong">Chọn một câu ở trên nhé 👆</p>';
    else {
      var kq = H.kq, trung = kq && !kq.tu && kq.trung ? kq.trung : null;
      h += '<div class="hm-the' + (kq && kq.dat ? ' dat' : '') + '"><div class="hm-the-hinh">' + svgBanHat(0) + '</div><div class="hm-the-chu">' +
        '<p class="hm-zh" lang="zh">' + cauTo(x, trung) + '</p><p class="hm-py">' + esc(x.py) + '</p><p class="hm-vn">' + esc(x.vn) + '</p>' +
        '<button type="button" class="nt-nut nt-nut-xanh nt-nut-nho" id="hmNghe">🔊 Nghe mẫu</button>' +
        (H.khongDoc ? '<p class="hm-canh">🔇 Máy này chưa phát được giọng tiếng Trung — em nhìn <b>pinyin</b> ở trên để hát nhé.</p>' : '') + '</div></div>';
      if (!H.tu) {
        h += '<div class="hm-mic-hang"><button type="button" class="hm-mic' + (H.rec ? ' dang' : '') + '" id="hmMic"' + (H.gui ? ' disabled' : '') + '>' +
          (H.rec ? '<span aria-hidden="true">⏹</span><span>Đang nghe… hát xong bấm vào đây</span>' : '<span aria-hidden="true">🎤</span><span>' + (kq ? 'Bấm rồi hát lại' : 'Bấm rồi hát to') + '</span>') + '</button>' +
          '<div class="hm-thanh" id="hmThanh"' + (H.rec ? '' : ' hidden') + '><i id="hmThanhI"></i></div>' +
          '<p class="hm-nghe-duoc" id="hmNgheDuoc">' + (H.loiMic ? '⚠️ ' + esc(H.loiMic) : '') + '</p></div>';
        if (kq && kq.diem != null) h += htmlKq(kq, ban);
        h += '<p class="hm-nho hm-giua"><button type="button" class="nt-link" id="hmTuCham">Không dùng micro được? Tự chấm</button></p>';
      } else {
        var ghi = !!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
        h += '<div class="hm-tu">' + (SR ? '' : '<p>🎙️ Trình duyệt này chưa nghe được giọng hát (thử Chrome hoặc Edge). Em <b>tự chấm</b> nhé' + (ban ? ' — quà ít hơn một chút (❄ ' + c.tuyetTu + ')' : '') + ':</p>') +
          '<ol class="hm-buoc"><li>Bấm <b>🔊 Nghe mẫu</b> (hoặc nhìn pinyin).</li><li>' + (ghi ? 'Bấm <b>⏺ Ghi âm</b>, hát to rồi nghe lại giọng em.' : 'Hát to theo 2–3 lần cho trôi chảy.') + '</li><li>Hát giống mẫu rồi thì bấm nút cuối.</li></ol>' +
          (ghi ? '<div class="hm-hang"><button type="button" class="nt-nut nt-nut-nho" id="hmGhi">' + (H.ghiAm ? '⏹ Dừng ghi' : '⏺ Ghi âm') + '</button>' +
            '<button type="button" class="nt-nut nt-nut-nho" id="hmNgheLai"' + (H.ghiUrl ? '' : ' disabled') + '>▶ Giọng em</button></div>' : '') +
          (ban ? '<button type="button" class="nt-nut nt-nut-vang nt-nut-to" id="hmTuXong"' + (H.gui || !H.daNghe ? ' disabled' : '') + '>🎶 Em đã hát xong — tặng ' + esc(tenNgan(ban.ten)) + '</button>' +
            (!H.daNghe ? '<small class="hm-nho">Nghe mẫu hoặc ghi âm trước đã nhé.</small>' : '')
            : '<p class="hm-nho">👍 Tập thêm vài lần rồi sang thăm bạn để hát tặng nhé!</p>') +
          (SR ? '<p class="hm-nho"><button type="button" class="nt-link" id="hmDungMic">← Dùng micro để máy chấm' + (ban ? ' (nhiều bông tuyết hơn)' : '') + '</button></p>' : '') + '</div>';
      }
    }
    if (ban && ban.ds && ban.ds.length) h += dsDaHat(ban.ds);
    than.innerHTML = h;
    ganHat(than, ban);
  }
  function dsDaHat(ds) {
    return '<h3 class="hm-h">🎶 Hôm nay đã hát ở đây</h3><ul class="hm-ls">' + ds.map(function (y) {
      return '<li><b>' + esc(y.em ? 'Em' : tenNgan(y.ten)) + '</b> <button type="button" class="hm-doc" data-hm-doc="' + y.c + '" lang="zh">' + esc(cau(y.c).zh) + ' 🔊</button></li>';
    }).join('') + '</ul>';
  }
  function htmlKq(kq, ban) {
    var c = cat(), dat = kq.diem >= c.dat;
    return '<div class="hm-kq' + (dat ? ' dat' : '') + '"><div class="hm-vong' + (dat ? '' : ' thap') + '" style="--d:' + kq.diem + '"><b>' + kq.diem + '%</b></div><div>' +
      '<p>' + (kq.diem >= 90 ? '🌟 Hay quá! Máy nghe rõ từng chữ.' : dat ? '👍 Tốt lắm! Máy nghe đúng gần hết.' : '💪 Gần được rồi — nghe mẫu rồi hát chậm, rõ từng chữ nhé (cần ' + c.dat + '%).') + '</p>' +
      (kq.nghe ? '<p class="hm-nho">Máy nghe được: <span lang="zh">' + esc(kq.nghe) + '</span></p>' : '') +
      (!dat ? '<p class="hm-nho">Chữ màu đỏ là chữ máy chưa nghe ra.</p>' : '') +
      (dat && !ban ? '<p class="hm-nho">Tập tốt rồi! Sang thăm bạn rồi bấm <b>🎶 Hát mừng</b> để tặng bạn nhé.</p>' : '') + '</div></div>';
  }
  function ganHat(than, ban) {
    $all('[data-hm-c]', than).forEach(function (bt) {
      bt.addEventListener('click', function () {
        var i = +bt.getAttribute('data-hm-c');
        if (i === H.c) return;
        dungMic();
        H.c = i; H.kq = null; H.loiMic = ''; H.daNghe = false; H.ghiUrl = ''; H.rid = '';
        N.veBang();
        var b2 = $('#hmBuoc2');
        if (b2 && b2.scrollIntoView) b2.scrollIntoView({ block: 'start', behavior: giam() ? 'auto' : 'smooth' });
      });
    });
    $all('[data-hm-doc]', than).forEach(function (bt) { bt.addEventListener('click', function () { N.doc(cau(+bt.getAttribute('data-hm-doc')).zh); }); });
    var nghe = $('#hmNghe', than);
    if (nghe) nghe.addEventListener('click', function () { ngheMau(); });
    var mic = $('#hmMic', than);
    if (mic) mic.addEventListener('click', function () {
      if (H.rec) { try { H.rec.stop(); } catch (e) { /* bo qua */ } return; }
      if (H.gui) return;
      batMic(ban);
    });
    var tc = $('#hmTuCham', than);
    if (tc) tc.addEventListener('click', function () { dungMic(); H.tu = true; H.kq = null; lai(); });
    var dm = $('#hmDungMic', than);
    if (dm) dm.addEventListener('click', function () { dungMic(); H.tu = false; lai(); });
    var ghi = $('#hmGhi', than);
    if (ghi) ghi.addEventListener('click', ghiAm);
    var nl = $('#hmNgheLai', than);
    if (nl) nl.addEventListener('click', function () { if (H.ghiUrl) { try { var a = new Audio(H.ghiUrl); var p = a.play(); if (p && p.catch) p.catch(function () {}); } catch (e) { /* bo qua */ } } });
    var tx = $('#hmTuXong', than);
    if (tx) tx.addEventListener('click', function () { if (ban) guiHat(ban, { tu: 1 }); });
  }
  function lai() { var tb = $('#ntBangThan'), y = tb ? tb.scrollTop : 0; N.veBang(); if (tb) tb.scrollTop = y; }
  function ngheMau() {
    var x = cau(H.c);
    if (!x.zh) return;
    var moi = !H.daNghe;
    H.daNghe = true;
    // may khong phat duoc giong Trung (nhieu dien thoai): bao nhe, em nhin pinyin van hat duoc
    N.doc(x.zh, function () { if (!H.khongDoc) { H.khongDoc = true; if (laBang()) lai(); } });
    if (moi && H.tu && laBang()) lai(); // mo nut "Em đã hát xong"
  }

  /* ---------------- micro: trinh duyet nghe (zh-CN) -> may chu cham ---------------- */
  function dungMic() {
    if (H.dem) { clearInterval(H.dem); H.dem = null; }
    if (H.rec) { var r = H.rec; H.rec = null; try { r.abort(); } catch (e) { /* bo qua */ } }
    if (H.ghiAm) { try { H.ghiAm.stop(); } catch (e) { /* bo qua */ } }
  }
  function batMic(ban) {
    var rec;
    try { rec = new SR(); } catch (e) { H.tu = true; lai(); return; }
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* bo qua */ }
    rec.lang = 'zh-CN'; rec.continuous = false; rec.interimResults = true; rec.maxAlternatives = 1;
    var fin = '', tam = '', xong = false, bd = Date.now();
    var giay = Math.min(15, Math.round(4 + cau(H.c).zh.length * 0.6));
    H.loiMic = '';
    rec.onresult = function (e) {
      tam = '';
      for (var k = e.resultIndex; k < e.results.length; k++) {
        if (e.results[k].isFinal) fin += e.results[k][0].transcript; else tam += e.results[k][0].transcript;
      }
      var nd = $('#hmNgheDuoc');
      if (nd) nd.innerHTML = '👂 <span lang="zh">' + esc(fin + tam) + '</span>';
    };
    rec.onerror = function (e) {
      var l = e && e.error;
      H.loiMic = l === 'not-allowed' || l === 'service-not-allowed' ? 'Chưa có quyền dùng micro — bấm 🔒 trên thanh địa chỉ, cho phép micro rồi thử lại (hoặc chọn Tự chấm).'
        : l === 'network' ? 'Không kết nối được dịch vụ nhận giọng — em thử lại, hoặc chọn Tự chấm.'
        : l === 'aborted' ? '' : 'Máy chưa nghe thấy em hát — bấm 🎤 rồi hát to, rõ hơn nhé.';
    };
    rec.onend = function () {
      if (xong) return;
      xong = true;
      if (H.dem) { clearInterval(H.dem); H.dem = null; }
      if (H.rec !== rec) return; // da huy (doi cau / dong bang)
      H.rec = null;
      var noi = (fin || tam).trim();
      if (!noi) { if (!H.loiMic) H.loiMic = 'Máy chưa nghe thấy em hát — bấm 🎤 thử lại nhé.'; if (laBang()) lai(); return; }
      H.nghe = noi;
      if (ban) guiHat(ban, { nghe: noi });
      else chamTap(noi);
    };
    try { rec.start(); } catch (e) { H.loiMic = 'Không bật được micro — em thử lại hoặc chọn Tự chấm.'; lai(); return; }
    H.rec = rec;
    lai();
    var ti = $('#hmThanhI'), nd = $('#hmNgheDuoc');
    if (nd) nd.innerHTML = '👂 Em hát đi…';
    H.dem = setInterval(function () {
      var con = Math.max(0, 1 - (Date.now() - bd) / (giay * 1000));
      if (ti) ti.style.width = (con * 100).toFixed(1) + '%';
      if (con <= 0) { clearInterval(H.dem); H.dem = null; try { rec.stop(); } catch (e) { /* bo qua */ } }
    }, 100);
  }
  function ghiAm() {
    if (H.ghiAm) { try { H.ghiAm.stop(); } catch (e) { /* bo qua */ } return; }
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* bo qua */ }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (luong) {
      var mr, phan = [];
      try { mr = new MediaRecorder(luong); } catch (e) { luong.getTracks().forEach(function (t) { t.stop(); }); bao('Máy này chưa ghi âm được — em hát theo mẫu rồi tự chấm nhé.'); return; }
      mr.ondataavailable = function (e) { if (e.data && e.data.size) phan.push(e.data); };
      mr.onstop = function () {
        luong.getTracks().forEach(function (t) { t.stop(); });
        H.ghiAm = null;
        if (phan.length) { if (H.ghiUrl) { try { URL.revokeObjectURL(H.ghiUrl); } catch (e) { /* bo qua */ } } H.ghiUrl = URL.createObjectURL(new Blob(phan, { type: mr.mimeType || 'audio/webm' })); H.daNghe = true; }
        if (laBang()) lai();
      };
      mr.start();
      H.ghiAm = mr;
      setTimeout(function () { if (H.ghiAm === mr) { try { mr.stop(); } catch (e) { /* bo qua */ } } }, 12000);
      lai();
    }, function () { bao('Chưa có quyền dùng micro — em hát theo mẫu rồi tự chấm nhé.', 'loi'); H.daNghe = true; if (laBang()) lai(); });
  }
  function chamTap(noi) {
    H.gui = true;
    goi('/api/farm/noel/hat/cham', { c: H.c, nghe: noi }).then(function (r) {
      H.gui = false; H.kq = r;
      N.tieng(r.dat ? 'len' : 'sai');
      if (laBang()) lai();
    }, function (e) { H.gui = false; bao(e.message, 'loi'); if (laBang()) lai(); });
  }
  function guiHat(ban, them) {
    if (H.gui) return;
    H.gui = true;
    if (!H.rid) H.rid = maMoi();
    var i = H.c, ten = tenNgan(ban.ten);
    goi('/api/farm/noel/hat/hat', { id: ban.id, c: i, rid: H.rid, nghe: them.nghe || '', tu: them.tu ? 1 : 0 }).then(function (r) {
      H.gui = false;
      if (!r.ok) { // may cham chua dat: hien diem + chu do, hat lai
        H.kq = r;
        N.tieng('sai');
        if (laBang()) lai();
        return;
      }
      H.rid = '';
      if (r.st) N.nhanTrangThai(r.st);
      H.kq = r.tu ? null : r;
      // ban hat xuat hien canh nha ban ngay
      if (S.tham && S.tham.id === ban.id && !r.lap) { THAM.id = ban.id; THAM.ds = [{ ten: 'Em', c: i, em: true }].concat(THAM.ds || []); veBanHatNha(); }
      D.luc = 0;
      mungHat(i, r, ten);
      var moc = (r.moc || []).map(function (m) { return m.n; });
      bao('🎶 Em đã hát mừng ' + ten + '! +' + (r.tuyet || 0) + ' ❄ bông tuyết, +' + (r.xp || 0) + ' kinh nghiệm' +
        (moc.length ? ' · 🎄 Dàn hợp xướng đạt mốc ' + moc.join(', ') + ' bài — em nhận quà!' : ''));
      H.c = -1; H.daNghe = false; H.ghiUrl = '';
      setTimeout(function () { taiDl(ban.id).then(function (d2) { if (d2.ban) { THAM.ds = d2.ban.ds || THAM.ds; veBanHatNha(); } if (laBang()) N.veBang(); }, function () {}); }, giam() ? 0 : 900);
    }, function (e) {
      H.gui = false;
      N.tieng('sai');
      bao(e.message, 'loi');
      if (laBang()) lai();
    });
  }
  // hieu ung hat thanh cong: lop phu not nhac bay + cau vua hat
  function mungHat(i, r, ten) {
    var x = cau(i), lop = document.createElement('div');
    lop.className = 'hm-mung' + (giam() ? ' cham' : '');
    lop.setAttribute('role', 'status');
    var nots = '';
    for (var k = 0; k < 9; k++) {
      nots += '<svg class="hm-bay" style="left:' + (8 + k * 10) + '%;animation-delay:' + (k % 4) * 0.18 + 's" viewBox="-10 -30 40 40" aria-hidden="true">' +
        svgNot(0, 0, 1, ['#ffd54f', '#ff80ab', '#40c4ff', '#69f0ae'][k % 4], k % 2) + '</svg>';
    }
    lop.innerHTML = nots + '<div class="hm-mung-the"><div class="hm-mung-hinh">' + svgBanHat(0) + '</div><p class="hm-mung-zh" lang="zh">' + esc(x.zh) + '</p>' +
      '<p class="hm-mung-chu">Em đã hát mừng <b>' + esc(ten) + '</b>! <span>❄ +' + (r.tuyet || 0) + (r.diem != null ? ' · 🎤 ' + r.diem + '%' : ' · tự chấm') + '</span></p></div>';
    document.body.appendChild(lop);
    N.tieng('mung');
    if (N.fx && !giam()) setTimeout(function () { var t = $('.hm-mung-the', lop); if (t) N.fx.mung(t); }, 250);
    var bo = function () { lop.classList.add('het'); setTimeout(function () { lop.remove(); }, 300); };
    lop.addEventListener('click', bo);
    setTimeout(bo, giam() ? 1800 : 2600);
  }

  /* ---------------- tab Dan hop xuong ---------------- */
  function veLop(than) {
    var c = cat(), r = D.d, dn = r.dan;
    var moc = dn.moc, toiDa = moc[moc.length - 1].n, pct = Math.min(100, Math.round(dn.n * 100 / toiDa));
    var choNhan = dn.emHat > 0 && moc.some(function (m) { return m.dat && !m.nhan; });
    var h = '<div class="hm-dan"><div class="hm-dan-hinh">' + N.img(c.kDan, 'hm-dan-dan') + svgBanHat(0) + '</div><div class="hm-dan-ben">' +
      '<h3><span lang="zh">' + esc(c.dan.zh) + '</span> ' + esc(c.dan.py) + ' · ' + esc(c.dan.vn) + '</h3>' +
      '<p class="hm-dan-so">🎶 <b>' + dn.n + '</b> bài đã hát</p><p class="hm-nho">' + esc(r.lop) + ' · mùa Noel ' + r.nam + ' · ' + dn.soBan + ' bạn đã hát' +
      (dn.emHat ? ' · em hát <b>' + dn.emHat + '</b> bài' : '') + '</p></div></div>' +
      '<div class="hm-tien"><i style="width:' + pct + '%"></i>' + moc.map(function (m) {
        return '<span class="hm-moc' + (m.dat ? ' dat' : '') + '" style="left:' + Math.round(m.n * 100 / toiDa) + '%">' + m.n + '</span>';
      }).join('') + '</div>' +
      '<ul class="hm-mocs">' + moc.map(function (m) {
        var qua = [];
        if (m.tuyet) qua.push('❄ ' + m.tuyet + ' bông tuyết');
        if (m.xu) qua.push(m.xu + ' xu');
        if (m.tt) { var t = (S.cat.TT && S.cat.TT[m.tt]) || {}; qua.push('<b>' + esc(t.vn || '') + '</b> <span lang="zh">' + esc(t.zh || '') + '</span>'); }
        return '<li class="' + (m.nhan ? 'nhan' : m.dat ? 'dat' : '') + '">' + (m.tt ? N.img(m.tt, 'hm-moc-h') : '<span class="hm-moc-ic" aria-hidden="true">🎁</span>') +
          '<div><b>' + m.n + ' bài</b><small>' + qua.join(' · ') + '</small></div><em>' + (m.nhan ? '✓ Đã nhận' : m.dat ? (dn.emHat ? 'Nhận được!' : 'Hát 1 bài để nhận') : 'Còn ' + (m.n - dn.n) + ' bài') + '</em></li>';
      }).join('') + '</ul>' +
      (choNhan ? '<div class="hm-giua"><button type="button" class="nt-nut nt-nut-vang nt-nut-to" id="hmNhanMoc">🎁 Nhận quà dàn hợp xướng</button></div>' : '') +
      '<p class="nt-meo">Mỗi bài các bạn trong lớp hát mừng nhau đều được tính. Đạt mốc thì <b>mọi bạn đã hát ít nhất 1 bài</b> đều nhận quà. Mốc ' + toiDa + ' bài: đồ trang trí độc quyền <b>' +
      esc(((S.cat.TT || {})[c.kDan] || {}).vn || '') + '</b>!</p>';
    if (dn.ai.length) h += '<h3 class="hm-h">🎤 Ca sĩ chăm chỉ</h3><ol class="hm-top">' + dn.ai.map(function (a) {
      return '<li' + (a.em ? ' class="em"' : '') + '><b>' + esc(a.em ? 'Em' : tenNgan(a.ten)) + '</b><span>' + a.n + ' bài</span></li>';
    }).join('') + '</ol>';
    else h += '<p class="nt-trong">Lớp chưa ai hát — em mở màn nhé! Sang thăm nông trại một bạn rồi bấm <b>🎶 Hát mừng</b>.</p>';
    than.innerHTML = h;
    var nut = $('#hmNhanMoc', than);
    if (nut) nut.addEventListener('click', function () {
      nut.disabled = true;
      goi('/api/farm/noel/hat/moc', {}).then(function (kq) {
        if (kq.st) N.nhanTrangThai(kq.st);
        N.tieng('mung');
        if (N.fx && !giam()) N.fx.mung(nut);
        bao('🎄 Dàn hợp xướng tặng em quà mốc ' + kq.moc.map(function (m) { return m.n; }).join(', ') + ' bài!');
        D.luc = 0;
        if (laBang()) N.veBang();
      }, function (e) { nut.disabled = false; bao(e.message, 'loi'); });
    });
  }

  /* ---------------- tab Ban hat tang em ---------------- */
  var daXem = 0;
  function veNghe(than) {
    var r = D.d, ds = r.nhan || [];
    if (!ds.length) { than.innerHTML = '<p class="nt-trong">📬 Chưa có bạn nào hát tặng em. Sang thăm nông trại bạn và hát mừng trước nhé — bạn sẽ sang hát lại cho em!</p>'; return; }
    than.innerHTML = '<p class="nt-meo">Chạm vào câu để nghe. Hôm nay có <b>' + (kt().hn || 0) + '</b> bài — các bạn hát mừng đứng cạnh nhà em đó! 🏡</p><ul class="hm-ls hm-nhan">' + ds.map(function (y) {
      return '<li class="' + (y.moi ? 'moi' : '') + '"><span class="hm-ls-hinh">' + svgBanHat(0) + '</span><div><b>' + esc(tenNgan(y.ten)) + '</b> <small>' + luc(y.t) + (y.tu ? ' · tự chấm' : ' · 🎤 máy chấm') + '</small><br>' +
        '<button type="button" class="hm-doc" data-hm-doc="' + y.c + '"><span lang="zh">' + esc(cau(y.c).zh) + '</span> 🔊</button><small class="hm-py-nho">' + esc(cau(y.c).py) + ' · ' + esc(cau(y.c).vn) + '</small></div></li>';
    }).join('') + '</ul>';
    $all('[data-hm-doc]', than).forEach(function (bt) { bt.addEventListener('click', function () { N.doc(cau(+bt.getAttribute('data-hm-doc')).zh); }); });
    if (kt().moi && Date.now() - daXem > 5000) {
      daXem = Date.now();
      goi('/api/farm/noel/hat/xem', {}).then(function (kq) { if (kq.st) N.nhanTrangThai(kq.st); }, function () {});
    }
  }

  /* ---------------- nhat ky ---------------- */
  N.htmlNk.hat = function (e, ai) {
    var x = cau(e.c);
    return { hinh: 'noel-danhat', chu: '🎶 ' + ai + ' đã hát mừng: <b lang="zh">' + esc(x.zh) + '</b> <small>' + esc(x.py) + '</small> <button type="button" class="nt-link" data-hm-nk="' + (+e.c || 0) + '">🔊 Nghe</button>' };
  };
  N.htmlNk.hatmoc = function (e) {
    return { hinh: 'noel-danhat', chu: '🎄 Dàn hợp xướng của lớp đạt mốc <b>' + esc((e.moc || []).join(', ')) + '</b> bài — em nhận quà vì đã cùng hát! <b lang="zh">合唱团</b>' };
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-hm-nk]');
    if (b) { e.preventDefault(); N.doc(cau(+b.getAttribute('data-hm-nk')).zh); }
  });

  /* ---------------- moc vao vong doi nong trai ---------------- */
  N.sauVe.push(function () { kiemTham(); veBanHatNha(); });
  N.sau.push(function () { veNutThem(); veNutTham(); });
  // dong bang / mo bang khac: tat micro (khong de micro chay ngam)
  N.sauBang.push(function () { if (!laBang()) { dungMic(); tabCu = ''; } });
  var lopBang = $('#ntLop');
  if (lopBang && window.MutationObserver) new MutationObserver(function () { if (lopBang.hidden) { dungMic(); tabCu = ''; } }).observe(lopBang, { attributes: true, attributeFilter: ['hidden'] });
  var hnCu = -1;
  N.sau.push(function () {
    var n = kt().hn || 0;
    if (hnCu >= 0 && n > hnCu && !S.tham) { bao('🎶 Có bạn vừa hát mừng em! Xem trong Nhật ký nhé.'); veBanHatNha(); }
    hnCu = n;
  });
  if (S.st) { veNutThem(); veNutTham(); }
})();
