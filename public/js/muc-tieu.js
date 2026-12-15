/* The "Mục tiêu thi HSK" o trang chu (khu #homeToday). Em chon cap muon thi + ngay thi -> web tinh:
   con bao nhieu ngay, con bao nhieu bai chua luyen du, moi tuan can khoang may bai, tuan nay da xong may bai.
   Chi luu tren may (localStorage hyv_muc_tieu, kem ma tai khoan de may dung chung khong lan nhau).
   "Bai xong" = baiDaLuyenDu cua app.js; ngay xong ghi vao hyv_muc_tieu_nk lan dau thay bai do xong.
   app.js goi: MucTieu.ve({ uid, capHoc, caps: [{id, ten}], bai(cap) -> [{url, so, xong}], moCap(cap) }) */
(function () {
  'use strict';
  var KHOA = 'hyv_muc_tieu', KHOA_NK = 'hyv_muc_tieu_nk', NGAY = 864e5;
  var ctx = null, dangSua = false;

  function doc(k, mac) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? mac : v; } catch (e) { return mac; } }
  function ghi(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* het cho */ } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function khoaNgay(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function homNay() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function dauTuan() { var d = homNay(), t = (d.getDay() + 6) % 7; d.setDate(d.getDate() - t); return d; }
  function tenCap(id) { var c = (ctx.caps || []).filter(function (x) { return x.id === id; })[0]; return c ? c.ten : id; }

  function mucTieu() {
    var m = doc(KHOA, null);
    if (!m || !m.cap || !m.ngay || (m.uid || '') !== (ctx.uid || '')) return null;
    return m;
  }
  // Ghi ngay xong cua bai moi xong; lan dau dat muc tieu thi bai da xong tu truoc ghi la "truoc" (khong tinh vao tuan nay)
  function soNhatKy(ds, moiDat) {
    var nk = doc(KHOA_NK, {}), doi = false, hn = khoaNgay(new Date());
    if (nk.uid !== (ctx.uid || '')) { nk = { uid: ctx.uid || '', b: {} }; doi = true; }
    nk.b = nk.b || {};
    ds.forEach(function (b) {
      if (b.xong && !nk.b[b.url]) { nk.b[b.url] = moiDat ? 'truoc' : hn; doi = true; }
    });
    if (doi) ghi(KHOA_NK, nk);
    return nk.b;
  }

  function veForm(box, m) {
    var hn = khoaNgay(new Date());
    var chon = (m && m.cap) || ctx.capHoc || (ctx.caps[0] && ctx.caps[0].id);
    box.innerHTML =
      '<div class="mt-in">' +
        '<p class="mt-nhan">Mục tiêu thi HSK</p>' +
        '<h2 class="mt-ten">' + (m ? 'Sửa mục tiêu' : 'Em định thi HSK khi nào?') + '</h2>' +
        '<p class="mt-phu">Chọn cấp và ngày thi, web sẽ chia số bài còn lại ra từng tuần cho em.</p>' +
        '<form class="mt-form" novalidate>' +
          '<label class="mt-o"><span>Cấp muốn thi</span><select name="cap">' + ctx.caps.map(function (c) {
            return '<option value="' + esc(c.id) + '"' + (c.id === chon ? ' selected' : '') + '>' + esc(c.ten) + '</option>';
          }).join('') + '</select></label>' +
          '<label class="mt-o"><span>Ngày thi (dự kiến)</span><input type="date" name="ngay" min="' + hn + '" value="' + esc(m ? m.ngay : '') + '" required></label>' +
          '<p class="mt-loi" role="alert" hidden></p>' +
          '<div class="mt-nut-hang"><button type="submit" class="mt-nut">Lưu mục tiêu</button>' +
            (m ? '<button type="button" class="mt-phu-nut" data-mt="bo">Bỏ mục tiêu</button>' : '') +
            '<button type="button" class="mt-phu-nut" data-mt="huy">' + (m ? 'Thôi, giữ như cũ' : 'Để sau') + '</button></div>' +
        '</form>' +
      '</div>';
    var f = box.querySelector('form'), loi = box.querySelector('.mt-loi');
    f.ngay.addEventListener('input', function () { loi.hidden = true; });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ngay = f.ngay.value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(ngay)) { loi.textContent = 'Em chọn ngày thi trước nhé.'; loi.hidden = false; f.ngay.focus(); return; }
      if (ngay < hn) { loi.textContent = 'Ngày thi phải từ hôm nay trở đi.'; loi.hidden = false; f.ngay.focus(); return; }
      ghi(KHOA, { uid: ctx.uid || '', cap: f.cap.value, ngay: ngay, tao: hn });
      soNhatKy(ctx.bai(f.cap.value), true);
      dangSua = false;
      ve(ctx);
    });
    box.addEventListener('click', function (e) {
      var t = e.target.closest('[data-mt]');
      if (!t) return;
      if (t.getAttribute('data-mt') === 'bo') { try { localStorage.removeItem(KHOA); } catch (er) { /* bo qua */ } }
      if (t.getAttribute('data-mt') === 'huy' && !m) ghi(KHOA, { uid: ctx.uid || '', an: khoaNgay(new Date()) });
      dangSua = false;
      ve(ctx);
    });
    f.ngay.focus({ preventScroll: true });
  }

  function veThe(box, m) {
    var ds = ctx.bai(m.cap), nk = soNhatKy(ds, false);
    var con = ds.filter(function (b) { return !b.xong; }).length, tong = ds.length;
    var ngayThi = new Date(m.ngay + 'T00:00:00'), conNgay = Math.round((ngayThi - homNay()) / NGAY);
    var dt = khoaNgay(dauTuan());
    var tuanNay = Object.keys(nk).filter(function (u) { return nk[u] !== 'truoc' && nk[u] >= dt && ds.some(function (b) { return b.url === u; }); }).length;
    var tieuDe, dong, thanh = '';
    if (conNgay < 0) {
      tieuDe = 'Kỳ thi ' + esc(tenCap(m.cap)) + ' đã qua';
      dong = 'Em đặt mục tiêu mới để web chia bài tiếp cho em nhé.';
    } else if (!con) {
      tieuDe = (conNgay ? 'Còn ' + conNgay + ' ngày' : 'Hôm nay thi') + ' · ' + esc(tenCap(m.cap));
      dong = 'Em đã học xong cả ' + tong + ' bài. Giờ là lúc ôn lại và làm đề thi thử.';
    } else {
      var tuanCon = Math.max(1, Math.ceil((conNgay + 1) / 7));
      // Bai da xong trong tuan nay van tinh vao chi tieu tuan nay
      var moiTuan = Math.max(1, Math.ceil((con + tuanNay) / tuanCon));
      var pct = Math.min(100, Math.round(tuanNay / moiTuan * 100));
      tieuDe = (conNgay ? 'Còn ' + conNgay + ' ngày' : 'Hôm nay thi') + ' đến kỳ thi ' + esc(tenCap(m.cap));
      dong = 'Còn <b>' + con + '/' + tong + ' bài</b> chưa học xong · mỗi tuần cần khoảng <b>' + moiTuan + ' bài</b>.';
      thanh = '<div class="mt-tuan" aria-label="Tuần này đã xong ' + tuanNay + ' trên ' + moiTuan + ' bài">' +
        '<div class="mt-thanh"><span style="width:' + pct + '%"></span></div>' +
        '<span class="mt-dem">Tuần này: <b>' + tuanNay + '/' + moiTuan + ' bài</b>' + (tuanNay >= moiTuan ? ' · đủ chỉ tiêu tuần!' : '') + '</span></div>';
    }
    box.innerHTML =
      '<div class="mt-in">' +
        '<p class="mt-nhan">Mục tiêu thi HSK · ngày thi ' + ngayThi.getDate() + '/' + (ngayThi.getMonth() + 1) + '/' + ngayThi.getFullYear() + '</p>' +
        '<h2 class="mt-ten">' + tieuDe + '</h2>' +
        '<p class="mt-phu">' + dong + '</p>' + thanh +
        '<div class="mt-nut-hang">' +
          (conNgay >= 0 && con && ctx.moCap ? '<button type="button" class="mt-nut mt-nut-nho" data-mt="mo">Xem các bài ' + esc(tenCap(m.cap)) + '</button>' : '') +
          '<button type="button" class="mt-phu-nut" data-mt="sua">' + (conNgay < 0 ? 'Đặt mục tiêu mới' : 'Sửa mục tiêu') + '</button></div>' +
      '</div>';
    box.addEventListener('click', function (e) {
      var t = e.target.closest('[data-mt]');
      if (!t) return;
      if (t.getAttribute('data-mt') === 'sua') { dangSua = true; ve(ctx); }
      else if (t.getAttribute('data-mt') === 'mo') ctx.moCap(m.cap);
    });
  }

  function ve(c) {
    ctx = c;
    var khu = document.getElementById('homeToday');
    if (!khu || !ctx || !ctx.caps || !ctx.caps.length) return;
    var box = document.getElementById('mtCard');
    if (!box) {
      box = document.createElement('section');
      box.id = 'mtCard';
      box.className = 'mt-card';
      box.setAttribute('aria-label', 'Mục tiêu thi HSK');
      khu.appendChild(box);
    }
    // Thay the (khong de don su kien cu)
    var moi = box.cloneNode(false);
    box.parentNode.replaceChild(moi, box);
    box = moi;
    var m = mucTieu();
    var raw = doc(KHOA, null);
    var daAn = raw && !raw.cap && raw.an && (raw.uid || '') === (ctx.uid || '');
    if (dangSua) { box.hidden = false; veForm(box, m); return; }
    if (m) { box.hidden = false; box.classList.remove('is-goi'); veThe(box, m); return; }
    // Chua dat: 1 dong moi nho (bam "Để sau" thi an 14 ngay)
    if (daAn && (Date.now() - Date.parse(raw.an + 'T00:00:00')) < 14 * NGAY) { box.hidden = true; return; }
    box.hidden = false;
    box.classList.add('is-goi');
    box.innerHTML = '<button type="button" class="mt-goi" data-mt="dat"><span class="mt-goi-t"><b>Đặt mục tiêu thi HSK</b>' +
      '<small>Chọn ngày thi, web chia số bài còn lại ra từng tuần cho em.</small></span><span aria-hidden="true">›</span></button>';
    box.querySelector('[data-mt="dat"]').addEventListener('click', function () { dangSua = true; ve(ctx); });
  }

  window.MucTieu = { ve: ve };
})();
