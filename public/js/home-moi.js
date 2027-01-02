/* Hàng ô "mới mỗi ngày" trên trang chủ (nav#homeMoi): Lướt · Bảng tin lớp · Hộp quà · Lửa với bạn.
   - #hmTinNho: "3 tin mới từ lớp em" (GET /api/bang-tin/nho?tu=<lần xem bảng tin trước>, máy chủ bang-tin.js).
   - #hmLua / #hmLuaNho: chuỗi nhóm của em (GET /api/chuoi-nhom, máy chủ chuoi-nhom.js): "🔥 5 ngày cùng bạn" / "Rủ bạn giữ lửa".
   - Ô #hopQua do hop-qua.js lo — file này không đụng vào.
   Cập nhật lại khi em quay lại tab (tối đa 1 lần / phút). */
(function () {
  'use strict';
  var NAV = document.getElementById('homeMoi');
  if (!NAV) return;
  var TIN = document.getElementById('hmTinNho');
  var LUA = document.getElementById('hmLua');
  var LUA_NHO = document.getElementById('hmLuaNho');
  var lanCuoi = 0;

  function token() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; } }
  function lay(url) {
    var h = {}, t = token();
    if (t) h.Authorization = 'Bearer ' + t;
    return fetch(url, { headers: h }).then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.json(); });
  }
  function chu(el, s) { if (el && el.textContent !== s) el.textContent = s; }

  function tinMoi() {
    if (!TIN) return;
    var tu = 0;
    try { tu = Number(localStorage.getItem('hyv_bt_xem')) || 0; } catch (e) { tu = 0; }
    lay('/api/bang-tin/nho' + (tu ? '?tu=' + tu : '')).then(function (d) {
      var o = TIN.parentNode;
      var lop = d.loai === 'lop';
      if (d.so > 0) chu(TIN, d.so + ' tin mới từ ' + (lop ? 'lớp em' : 'cộng đồng'));
      else if (d.cv > 0) chu(TIN, d.cv + ' lượt cổ vũ em 👏');
      else chu(TIN, lop ? 'Xem lớp em học gì' : 'Bạn bè đang học gì?');
      if (o && o.classList) o.classList.toggle('hm-co-moi', d.so > 0);
      var b = o && o.querySelector('.hm-so');
      if (d.so > 0) {
        if (!b) { b = document.createElement('span'); b.className = 'hm-so'; b.setAttribute('aria-hidden', 'true'); o.appendChild(b); }
        b.textContent = d.so > 9 ? '9+' : String(d.so);
      } else if (b) b.parentNode.removeChild(b);
    }).catch(function () { /* giu chu mac dinh */ });
  }

  function lua() {
    if (!LUA || !LUA_NHO) return;
    if (!token()) { chu(LUA_NHO, 'Giữ lửa cùng bạn'); LUA.classList.remove('is-chay'); return; }
    lay('/api/chuoi-nhom').then(function (d) {
      var n = d && d.nhom;
      var s = 'Rủ bạn giữ lửa', chay = false;
      if (n && n.du && n.chuoi > 0) {
        chay = true;
        s = '🔥 ' + n.chuoi + ' ngày cùng bạn' + (n.homNayDu ? '' : ' · học giữ lửa');
      } else if (n && n.du) s = n.gay ? 'Nhen lửa lại cùng bạn' : 'Bắt đầu lửa hôm nay';
      else if (n) s = 'Chờ bạn vào nhóm…';
      else if (d && d.cho) s = 'Đang tìm bạn ghép đôi…';
      chu(LUA_NHO, s);
      LUA.classList.toggle('is-chay', chay);
      LUA.classList.toggle('is-cho-em', !!(n && n.du && !n.homNayDu && (n.tv || []).some(function (t) { return t.la && !t.homNay; })));
    }).catch(function () { /* giu chu mac dinh */ });
  }

  // O Cay chuc Tet (cay-chuc.js): "2 lời chúc mới cho em"
  var CHUC = document.getElementById('hmChuc'), CHUC_NHO = document.getElementById('hmChucNho');
  function chuc() {
    if (!CHUC || !CHUC_NHO || !token()) return;
    lay('/api/cay-chuc/nho').then(function (d) {
      chu(CHUC_NHO, d.moi > 0 ? '🧧 ' + d.moi + ' lời chúc mới cho em!' : d.tong > 0 ? d.tong + ' lời chúc trên cây em' : 'Tặng bạn lời chúc tiếng Trung');
      CHUC.classList.toggle('hm-co-moi', d.moi > 0);
      var b = CHUC.querySelector('.hm-so');
      if (d.moi > 0) {
        if (!b) { b = document.createElement('span'); b.className = 'hm-so'; b.setAttribute('aria-hidden', 'true'); CHUC.appendChild(b); }
        b.textContent = d.moi > 9 ? '9+' : String(d.moi);
      } else if (b) b.parentNode.removeChild(b);
    }).catch(function () { /* giu chu mac dinh */ });
  }

  // O Nhat ky 1 cau (nhat-ky.js): "Hôm nay viết chưa?" / "🔥 4 ngày liền" / "Cô đã đọc câu của em"
  var NK = document.getElementById('hmNk'), NK_NHO = document.getElementById('hmNkNho');
  function nhatKy() {
    if (!NK || !NK_NHO) return;
    if (!token()) { chu(NK_NHO, 'Viết 1 câu tiếng Trung'); return; }
    lay('/api/nhat-ky/nho').then(function (d) {
      chu(NK_NHO, !d.viet ? (d.chuoi > 0 ? '🔥 ' + d.chuoi + ' ngày · viết hôm nay nhé' : 'Hôm nay viết chưa?') : d.coNhan ? 'Cô đã đọc câu của em ✓' : '✓ Đã viết · ' + d.chuoi + ' ngày liền');
      NK.classList.toggle('is-cho-em', !d.viet);
    }).catch(function () { /* giu chu mac dinh */ });
  }

  function capNhat() {
    if (Date.now() - lanCuoi < 60000) return;
    lanCuoi = Date.now();
    tinMoi();
    lua();
    chuc();
    nhatKy();
  }
  capNhat();
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') capNhat(); });
  // dang nhap / dang xuat o tab khac
  var tokTruoc = token();
  window.addEventListener('hyv:auth', function () { var t = token(); if (t !== tokTruoc) { tokTruoc = t; lanCuoi = 0; capNhat(); } });
  window.addEventListener('storage', function (e) { if (e.key === 'hyv_auth' || e.key === 'hyv_bt_xem') { lanCuoi = 0; capNhat(); } });
})();
