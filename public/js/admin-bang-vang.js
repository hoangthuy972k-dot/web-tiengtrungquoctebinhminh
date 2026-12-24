/* Trang quan tri — tab "🏅 Bảng vàng & Zalo" (data-tab="bvang", 2026-12-24):
   💬 Link Zalo cho nut noi "Hỏi cô qua Zalo" tren trang hoc (may chu: lien-he.js). De trong -> nut an.
   🏅 Bang vang HSK o trang /lop-hoc (may chu: bang-vang.js): dong tu dong (em dat de thi thu + da bat cho phep hien ten)
      co the an / hien lai; dong ghi tay (vd em bao da dau HSK that) them / sua / xoa.
   admin.js khong biet tab nay: theo doi class "active" cua nut tab de hien / an khung (giong admin-web.js). */
(function () {
  'use strict';
  var PW_KEY = 'hyv_admin_pw';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pw() { try { return sessionStorage.getItem(PW_KEY) || ''; } catch (e) { return ''; } }
  function goi(url, body) {
    return fetch(url, { method: body ? 'POST' : 'GET', headers: Object.assign({ 'X-Admin-Password': pw() }, body ? { 'Content-Type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined })
      .catch(function () { throw new Error('Không kết nối được máy chủ.'); })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || 'Lỗi máy chủ.'); return j; }); });
  }

  var S = { zalo: null, bv: null, tbZ: '', tbB: '' };
  function hop() { return $('#trBangVang'); }

  function veZalo() {
    var z = S.zalo || '';
    return '<section class="admin-section"><div class="admin-section-title">💬 Nút “Hỏi cô qua Zalo”</div>' +
      '<p class="tr-hint">Nút nhỏ nổi ở góc dưới bên phải trang học, bấm vào mở Zalo của cô. <b>Để trống thì nút không hiện.</b> Cô dán link dạng <code>https://zalo.me/...</code> hoặc gõ số điện thoại Zalo.</p>' +
      '<div class="aw-luoi"><label class="aw-o"><span>Link hoặc số Zalo</span><input id="bvZalo" type="text" inputmode="url" maxlength="200" value="' + esc(z) + '" placeholder="https://zalo.me/..."></label></div>' +
      '<div class="aw-cong-cu"><button type="button" class="btn btn-primary" data-bv="luu-zalo">Lưu</button>' +
      '<button type="button" class="btn btn-outline" data-bv="lay-chan">Dùng link Zalo ở chân trang web</button>' +
      (z ? '<button type="button" class="btn btn-outline" data-bv="xoa-zalo">Tắt nút (xóa link)</button><a class="btn btn-outline" href="' + esc(z) + '" target="_blank" rel="noopener">Thử mở</a>' : '') +
      '<span class="tr-muted" role="status" id="bvTbZ">' + esc(S.tbZ) + '</span></div>' +
      '<p class="tr-muted">Đang: ' + (z ? '<b>hiện nút</b>, mở ' + esc(z) : '<b>ẩn nút</b> (chưa có link)') + '</p></section>';
  }

  function oThang(v) {
    var ds = (S.bv && S.bv.thangs) || [];
    var co = ds.some(function (t) { return t.k === v; });
    return '<select data-o="thang">' + (co || !v ? '' : '<option value="' + esc(v) + '" selected>' + esc(v) + '</option>') +
      ds.map(function (t) { return '<option value="' + t.k + '"' + (t.k === v ? ' selected' : '') + '>' + esc(t.nhan) + '</option>'; }).join('') + '</select>';
  }
  function theTay(x, i) {
    var o = function (nhan, k, goi, max) { return '<label class="aw-o"><span>' + nhan + '</span><input data-o="' + k + '" type="text" maxlength="' + max + '" value="' + esc(x[k]) + '" placeholder="' + esc(goi) + '"></label>'; };
    return '<fieldset class="aw-the" data-tay data-id="' + esc(x.id || '') + '"><legend>Dòng ' + (i + 1) + '</legend><div class="aw-luoi">' +
      o('Tên hiện trên bảng', 'ten', 'VD: Nguyễn Thị Lan', 60) + o('Cấp', 'cap', 'VD: HSK 3', 40) +
      '<label class="aw-o"><span>Loại</span><select data-o="loai"><option value="that"' + (x.loai !== 'thu' ? ' selected' : '') + '>Thi HSK thật</option><option value="thu"' + (x.loai === 'thu' ? ' selected' : '') + '>Thi thử</option></select></label>' +
      o('Điểm', 'diem', 'VD: 256/300', 24) + '<label class="aw-o"><span>Tháng</span>' + oThang(x.thang) + '</label>' + o('Ghi chú (không bắt buộc)', 'ghi', 'VD: Lớp HSK 3 tối thứ 3', 80) +
      '</div><div class="aw-chan"><span class="tr-muted">Khách chưa đăng nhập chỉ thấy tên gọi + chữ cái đầu của họ.</span><button type="button" class="btn btn-outline" data-bv="bo-tay">Xóa</button></div></fieldset>';
  }
  function veBv() {
    var b = S.bv;
    var h = '<section class="admin-section"><div class="admin-section-title">🏅 Bảng vàng HSK</div>' +
      '<p class="tr-hint">Hiện ở trang <a href="/lop-hoc#bang-vang" target="_blank" rel="noopener">/lop-hoc</a>, 3 tháng gần nhất. Web tự thêm em <b>đạt đề thi thử</b> trên web — nhưng <b>chỉ em đã tự bật</b> “Cho phép hiện tên em trên Bảng vàng” trong Tài khoản của em (mặc định tắt). Mỗi em, mỗi cấp, mỗi tháng một dòng (điểm cao nhất).</p>';
    if (!b) return h + '<p class="admin-empty">' + (S.tbB ? '⚠️ ' + esc(S.tbB) : 'Đang tải…') + '</p></section>';
    h += '<h3 class="aw-h3">Em đạt đề thi thử (tự động)</h3>';
    h += b.tuDong.length ? '<div class="admin-table-wrap"><table class="admin-table bv-bang"><thead><tr><th>Em</th><th>Cấp</th><th>Điểm</th><th>Ngày</th><th>Trên bảng vàng</th><th></th></tr></thead><tbody>' +
      b.tuDong.map(function (x) {
        var tt = x.an ? '<span class="tr-chip">Cô đã ẩn</span>' : x.dongY ? '<span class="tr-chip is-fresh">✅ Đang hiện</span>' : '<span class="tr-muted">Em chưa bật cho phép hiện tên</span>';
        return '<tr><td>' + esc(x.ten) + '</td><td>' + esc(x.cap) + '</td><td>' + esc(x.diem) + '</td><td>' + esc(x.ngay) + '</td><td>' + tt + '</td>' +
          '<td><button type="button" class="btn btn-outline" data-bv="' + (x.an ? 'hien' : 'an') + '" data-k="' + esc(x.khoa) + '">' + (x.an ? 'Hiện lại' : 'Ẩn') + '</button></td></tr>';
      }).join('') + '</tbody></table></div>'
      : '<p class="tr-muted">3 tháng gần nhất chưa có em nào đạt đề thi thử trên web.</p>';
    h += '<h3 class="aw-h3">Cô ghi thêm</h3><p class="tr-hint">Ví dụ em báo đã đậu HSK thật. Chỉ ghi khi em (hoặc phụ huynh) đã đồng ý cho hiện tên.</p>' +
      (b.tay.map(theTay).join('') || '<p class="tr-muted">Chưa có dòng nào.</p>') +
      '<button type="button" class="btn btn-outline" data-bv="them-tay">＋ Thêm dòng</button>' +
      '<div class="aw-cong-cu aw-luu"><button type="button" class="btn btn-primary" data-bv="luu-tay">Lưu</button><span class="tr-muted" role="status" id="bvTbB">' + esc(S.tbB) + '</span></div></section>';
    return h;
  }
  function ve() { var h = hop(); if (h) h.innerHTML = veZalo() + veBv(); }

  function gomTay() {
    return $$('#trBangVang [data-tay]').map(function (f) {
      var x = { id: f.getAttribute('data-id') };
      $$('[data-o]', f).forEach(function (i) { x[i.getAttribute('data-o')] = i.value; });
      return x;
    });
  }
  function tai() {
    S.tbB = '';
    return Promise.all([
      goi('/api/admin/lien-he').then(function (d) { S.zalo = d.zalo || ''; }).catch(function (e) { S.tbZ = '⚠️ ' + e.message; }),
      goi('/api/admin/bang-vang').then(function (d) { S.bv = d; }).catch(function (e) { S.tbB = e.message; }),
    ]).then(ve);
  }

  // Gan tab: khung hien khi nut tab dang active
  var nut = $('.tr-tab[data-tab="bvang"]');
  if (nut && hop() && window.MutationObserver) {
    new MutationObserver(function () {
      var on = nut.classList.contains('active'), h = hop(), truoc = !h.hidden;
      h.hidden = !on;
      if (!on) return;
      ['#trClass', '#trDetail'].forEach(function (s) { var e = $(s); if (e) e.hidden = true; });
      if (!truoc) { h.innerHTML = '<p class="admin-empty">Đang tải…</p>'; tai(); }
    }).observe(nut, { attributes: true, attributeFilter: ['class'] });
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-bv]');
    if (!b || !hop() || !hop().contains(b)) return;
    var v = b.getAttribute('data-bv');
    if (v === 'luu-zalo' || v === 'xoa-zalo') {
      var z = v === 'xoa-zalo' ? '' : ($('#bvZalo').value || '').trim();
      if (v === 'xoa-zalo' && !confirm('Tắt nút “Hỏi cô qua Zalo” trên trang học?')) return;
      b.disabled = true;
      goi('/api/admin/lien-he', { zalo: z }).then(function (d) { S.zalo = d.zalo || ''; S.tbZ = d.zalo ? 'Đã lưu. Nút đang hiện trên trang học.' : 'Đã tắt nút.'; ve(); })
        .catch(function (er) { b.disabled = false; $('#bvTbZ').textContent = '⚠️ ' + er.message; });
    } else if (v === 'lay-chan') {
      // Lay link Zalo dang ghi o chan trang chu (khong chep so vao day)
      fetch('/', { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (t) {
        var m = /class="footer-zalo"\s+href="(https:\/\/zalo\.me\/[^"]+)"/.exec(t) || /href="(https:\/\/zalo\.me\/[^"]+)"/.exec(t);
        if (!m) throw new Error('Chân trang chưa có link Zalo.');
        $('#bvZalo').value = m[1];
        $('#bvTbZ').textContent = 'Đã điền link ở chân trang. Bấm Lưu để bật nút.';
      }).catch(function (er) { $('#bvTbZ').textContent = '⚠️ ' + (er.message || 'Không đọc được trang chủ.'); });
    } else if (v === 'an' || v === 'hien') {
      var k = b.getAttribute('data-k'), an = S.bv.tuDong.filter(function (x) { return x.an; }).map(function (x) { return x.khoa; });
      if (v === 'an') an.push(k); else an = an.filter(function (x) { return x !== k; });
      b.disabled = true;
      goi('/api/admin/bang-vang', { an: an }).then(function (d) { S.bv = d; S.tbB = v === 'an' ? 'Đã ẩn dòng đó.' : 'Đã hiện lại.'; ve(); })
        .catch(function (er) { b.disabled = false; S.tbB = '⚠️ ' + er.message; ve(); });
    } else if (v === 'them-tay' || v === 'bo-tay') {
      var tay = gomTay();
      if (v === 'them-tay') tay.push({ ten: '', cap: '', loai: 'that', diem: '', thang: (S.bv.thangs[0] || {}).k || '', ghi: '' });
      else tay.splice($$('#trBangVang [data-tay]').indexOf(b.closest('[data-tay]')), 1);
      S.bv.tay = tay;
      S.tbB = v === 'bo-tay' ? 'Đã bỏ khỏi danh sách. Bấm Lưu để cập nhật trên web.' : '';
      ve();
    } else if (v === 'luu-tay') {
      var ds = gomTay();
      if (ds.some(function (x) { return !x.ten.trim() || !x.cap.trim(); })) { $('#bvTbB').textContent = '⚠️ Mỗi dòng cần có tên và cấp. Cô điền thêm hoặc bấm Xóa dòng đó.'; return; }
      b.disabled = true;
      goi('/api/admin/bang-vang', { tay: ds }).then(function (d) { S.bv = d; S.tbB = 'Đã lưu ' + d.tay.length + ' dòng ghi tay.'; ve(); })
        .catch(function (er) { b.disabled = false; $('#bvTbB').textContent = '⚠️ ' + er.message; });
    }
  });
})();
