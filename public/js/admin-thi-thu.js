/* Trang quan tri — tab "📝 Thi thử" (2026-12-20): hoc sinh tu lam de HSK o nha ra sao (may chu: bai-thi-co.js).
   - Theo học sinh: diem tung lan, mo ra xem cau sai em da chon gi
   - Theo đề: cau nhieu em sai nhat (bai gan nhat cua moi em) de giang lai
   Bai lam chi co tu 20/12/2026; truoc do chi con diem. */
(function () {
  'use strict';
  var PW_KEY = 'hyv_admin_pw', R = '/api/admin/bai-thi';
  var S = { d: null, lop: '', xem: 'em', tim: '', mo: {}, bai: {}, de: {} };
  var nut = document.querySelector('.tr-tab[data-tab="thithu"]'), hop = document.getElementById('trThiThu');
  if (!nut || !hop) return;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var HAN = /([㐀-鿿豈-﫿][　-〿㐀-鿿豈-﫿＀-￯\s]*)/g;
  function zh(s) { return String(s == null ? '' : s).split(HAN).map(function (p, i) { return i % 2 ? '<span class="cs-zh" lang="zh">' + esc(p) + '</span>' : esc(p); }).join(''); }
  function goi(q) {
    var pw = ''; try { pw = sessionStorage.getItem(PW_KEY) || ''; } catch (e) { /* bo qua */ }
    return fetch(R + q, { headers: { 'X-Admin-Password': pw } }).catch(function () { throw new Error('Không kết nối được máy chủ.'); })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ.'); return j; }); });
  }
  function ngay(ms) { var t = new Date(ms); return ('0' + t.getDate()).slice(-2) + '/' + ('0' + (t.getMonth() + 1)).slice(-2) + ' ' + ('0' + t.getHours()).slice(-2) + ':' + ('0' + t.getMinutes()).slice(-2); }
  function diem(x) { return '<span class="tt-diem ' + (x.dat ? 'is-dat' : 'is-chua') + '"><b>' + esc(x.score) + '</b>/' + esc(x.max) + '</span>'; }

  // 1 cau: phu = phan rieng (em chon gi / bao nhieu ban sai)
  function cau(x, phu, them) {
    var k = Object.keys(x.chon || {}), an = them.an;
    return '<li class="tt-cau"><div class="tt-cau-dau"><span class="tt-so">Câu ' + esc(x.n) + '</span><span class="cs-tag">' + esc(x.phan) + '</span>' + phu + '</div>' +
      (x.doan ? '<p class="tt-doan">' + zh(x.doan) + '</p>' : '') +
      (x.hoi ? '<p class="tt-hoi">' + zh(x.hoi) + '</p>' : '<p class="tr-muted">' + (k.length ? '' : 'Câu này chỉ có tranh hoặc file nghe, cô mở đề để xem.') + '</p>') +
      (k.length ? '<p class="tt-chon">' + k.map(function (c) { return '<span class="' + (c === x.dap ? 'is-dung' : c === an ? 'is-sai' : '') + '">' + c + '. ' + zh(x.chon[c]) + (c === x.dap ? ' ✓' : '') + '</span>'; }).join('') + '</p>' : '') +
      '<p class="tt-dap">' + (x.dap ? '✓ ' + (x.mau ? 'Câu mẫu' : 'Đáp án') + ': <b>' + zh(x.dap) + '</b>' : '') + (them.sau || '') + '</p>' +
      (x.nghia ? '<p class="tt-nghia">' + zh(x.nghia) + '</p>' : '') + (them.cuoi || '') + '</li>';
  }
  function veBai(k) {
    var b = S.bai[k];
    if (!b) return '<p class="tr-muted">Đang tải…</p>';
    if (b.loi) return '<p class="tr-muted">⚠️ ' + esc(b.loi) + '</p>';
    if (!b.cau.length) return '<p class="tr-muted">Bài này đúng hết. 🎉</p>';
    return '<ol class="tt-ds-cau">' + b.cau.map(function (x) {
      return cau(x, '', { an: x.em, sau: '<span class="tt-em">✗ ' + (x.em ? (x.viet ? 'Em viết: ' : 'Em chọn: ') + '<b>' + zh(x.em) + '</b>' : 'Em bỏ trống') + '</span>' });
    }).join('') + '</ol>';
  }
  function veEm() {
    var t = S.tim.trim().toLowerCase(), ds = S.d.em.filter(function (e) { return !t || String(e.ten).toLowerCase().indexOf(t) >= 0; });
    if (!ds.length) return '<p class="admin-empty">' + (S.d.em.length ? 'Không có em nào tên như vậy.' : 'Chưa có em nào làm đề thi thử.') + '</p>';
    return '<div class="aw-ds">' + ds.map(function (e) {
      var moi = e.luot[0], mo = !!S.mo[e.uid];
      return '<article class="tt-em-the"><button type="button" class="tt-em-dau" data-tt="em" data-k="' + esc(e.uid) + '" aria-expanded="' + mo + '">' +
        '<span class="tt-ten"><b>' + esc(e.ten) + '</b><small>' + esc(e.lop || 'Chưa vào lớp') + ' · ' + e.so + ' lần thi</small></span>' +
        '<span class="tt-moi"><small>' + esc(moi.ten) + ' · ' + ngay(moi.at) + '</small>' + diem(moi) + '</span><span class="tt-mui" aria-hidden="true">' + (mo ? '▲' : '▼') + '</span></button>' +
        (mo ? '<ul class="tt-luot">' + e.luot.map(function (x) {
          var k = e.uid + '|' + x.id, sai = Math.max(0, x.total - x.correct), moB = x.id && S.mo[k];
          return '<li><div class="tt-luot-h">' + diem(x) + '<span><b>' + esc(x.ten) + '</b><small>' + ngay(x.at) + ' · đúng ' + x.correct + '/' + x.total + (x.giay >= 60 ? ' · ' + Math.round(x.giay / 60) + ' phút' : '') + '</small></span>' +
            (x.id ? (sai ? '<button type="button" class="btn btn-outline" data-tt="bai" data-u="' + esc(e.uid) + '" data-id="' + esc(x.id) + '" aria-expanded="' + !!moB + '">' + (moB ? 'Đóng' : 'Xem câu sai (' + sai + ')') + '</button>' : '<span class="tr-muted">Đúng hết 🎉</span>') : '<span class="tr-muted">chỉ còn điểm</span>') + '</div>' +
            (moB ? veBai(k) : '') + '</li>';
        }).join('') + (e.so > e.luot.length ? '<li class="tr-muted">Còn ' + (e.so - e.luot.length) + ' lần cũ hơn.</li>' : '') + '</ul>' : '') + '</article>';
    }).join('') + '</div>';
  }
  function veDe() {
    if (!S.d.de.length) return '<p class="admin-empty">Chưa có em nào làm đề thi thử.</p>';
    return '<div class="aw-ds">' + S.d.de.map(function (x) {
      var mo = !!S.mo['de|' + x.de], c = S.de[x.de];
      return '<article class="tt-em-the"><div class="tt-luot-h"><span><b>' + esc(x.ten) + '</b><small>' + x.em + ' em đã làm · ' + x.dat + ' em đạt · trung bình ' + x.tb + '% điểm (lần gần nhất)</small></span>' +
        (x.coBai ? '<button type="button" class="btn btn-outline" data-tt="de" data-k="' + esc(x.de) + '" aria-expanded="' + mo + '">' + (mo ? 'Đóng' : 'Câu hay sai') + '</button>' : '<span class="tr-muted">chỉ còn điểm</span>') + '</div>' +
        (!mo ? '' : !c ? '<p class="tr-muted">Đang tải…</p>' : c.loi ? '<p class="tr-muted">⚠️ ' + esc(c.loi) + '</p>' : !c.cau.length ? '<p class="tr-muted">Không có câu nào sai. 🎉</p>' :
          '<p class="tr-hint">Tính trên bài gần nhất của ' + c.soEm + ' em còn lưu bài làm.</p><ol class="tt-ds-cau">' + c.cau.map(function (q) {
            return cau(q, '<span class="tt-sai"><b>' + q.sai + '</b>/' + c.soEm + ' em sai' + (q.trong ? ' (' + q.trong + ' bỏ trống)' : '') + '</span>',
              { an: q.hay && q.hay.a, sau: q.hay ? '<span class="tt-em">✗ Hay chọn: <b>' + zh(q.hay.a) + '</b> (' + q.hay.n + ' em)</span>' : '',
                cuoi: '<details class="cs-ai"><summary>Ai sai? (' + q.ai.length + ')</summary><p>' + q.ai.map(esc).join(', ') + '</p></details>' });
          }).join('') + '</ol>' + (c.conLai ? '<p class="tr-muted">Còn ' + c.conLai + ' câu ít em sai hơn.</p>' : '')) + '</article>';
    }).join('') + '</div>';
  }
  function ve() {
    var d = S.d;
    hop.innerHTML = '<section class="admin-section"><div class="admin-section-title">📝 Thi thử</div>' +
      '<p class="tr-hint">Đề HSK học sinh tự làm ở nhà. Bài nộp từ 20/12/2026 xem được cả câu sai; bài cũ hơn chỉ còn điểm. Bài thi trên lớp cô xem ở <a href="/thi-lop">Thi trên lớp</a>.</p>' +
      '<div class="aw-cong-cu"><label class="cs-chon">Lớp <select data-tt-lop><option value="">Tất cả học sinh</option>' + d.lops.map(function (l) { return '<option value="' + esc(l.id) + '"' + (l.id === S.lop ? ' selected' : '') + '>' + esc(l.ten) + '</option>'; }).join('') +
      '<option value="-"' + (S.lop === '-' ? ' selected' : '') + '>Chưa vào lớp</option></select></label>' +
      '<div class="tt-che" role="group" aria-label="Cách xem"><button type="button" class="btn ' + (S.xem === 'em' ? 'btn-primary' : 'btn-outline') + '" data-tt="xem" data-k="em" aria-pressed="' + (S.xem === 'em') + '">Theo học sinh</button>' +
      '<button type="button" class="btn ' + (S.xem === 'de' ? 'btn-primary' : 'btn-outline') + '" data-tt="xem" data-k="de" aria-pressed="' + (S.xem === 'de') + '">Theo đề</button></div>' +
      (S.xem === 'em' ? '<input type="search" class="tt-tim" data-tt-tim placeholder="Tìm tên học sinh" aria-label="Tìm tên học sinh" value="' + esc(S.tim) + '">' : '') +
      '<button type="button" class="btn btn-outline" data-tt="moi">🔄 Làm mới</button></div><div id="ttDs"></div></section>';
    veDs();
  }
  function veDs() { var e = document.getElementById('ttDs'); if (e) e.innerHTML = S.xem === 'em' ? veEm() : veDe(); }
  function tai() {
    var lop = S.lop;
    if (!S.d) hop.innerHTML = '<p class="admin-empty">Đang tải…</p>';
    return goi('?lop=' + encodeURIComponent(lop)).then(function (d) { if (lop !== S.lop) return; S.d = d; S.mo = {}; S.bai = {}; S.de = {}; ve(); })
      .catch(function (e) { hop.innerHTML = '<p class="admin-empty">⚠️ ' + esc(e.message) + '</p>'; S.d = null; });
  }
  hop.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tt]');
    if (!b) return;
    var v = b.getAttribute('data-tt'), k = b.getAttribute('data-k');
    if (v === 'moi') return void tai();
    if (v === 'xem') { S.xem = k; return ve(); }
    if (v === 'em') S.mo[k] = !S.mo[k];
    else if (v === 'bai') {
      var u = b.getAttribute('data-u'), id = b.getAttribute('data-id');
      k = u + '|' + id; S.mo[k] = !S.mo[k];
      if (S.mo[k] && (!S.bai[k] || S.bai[k].loi)) { S.bai[k] = null; goi('/bai?uid=' + encodeURIComponent(u) + '&id=' + encodeURIComponent(id)).catch(function (er) { return { loi: er.message }; }).then(function (r) { S.bai[k] = r; veDs(); }); }
    } else if (v === 'de') {
      S.mo['de|' + k] = !S.mo['de|' + k];
      var lop = S.lop;
      if (S.mo['de|' + k] && (!S.de[k] || S.de[k].loi)) { S.de[k] = null; goi('/de?de=' + encodeURIComponent(k) + '&lop=' + encodeURIComponent(lop)).catch(function (er) { return { loi: er.message }; }).then(function (r) { if (lop !== S.lop) return; S.de[k] = r; veDs(); }); }
    }
    var chon = '[data-tt="' + v + '"]' + (v === 'bai' ? '[data-u="' + b.getAttribute('data-u') + '"][data-id="' + b.getAttribute('data-id') + '"]' : '[data-k="' + k + '"]');
    veDs();
    var lai = hop.querySelector(chon); if (lai) lai.focus({ preventScroll: true }); // ve lai khong mat cho dang bam
  });
  hop.addEventListener('change', function (e) { if (e.target.matches('[data-tt-lop]')) { S.lop = e.target.value; tai(); } });
  hop.addEventListener('input', function (e) { if (e.target.matches('[data-tt-tim]')) { S.tim = e.target.value; veDs(); } });
  new MutationObserver(function () {
    var on = nut.classList.contains('active'), truoc = !hop.hidden;
    hop.hidden = !on;
    if (!on) return;
    ['trClass', 'trDetail'].forEach(function (i) { var x = document.getElementById(i); if (x) x.hidden = true; });
    if (!truoc) tai();
  }).observe(nut, { attributes: true, attributeFilter: ['class'] });
})();
