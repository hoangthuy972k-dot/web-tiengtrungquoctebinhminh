/* So tu cua em — nut ☆ tren the tu (Tu moi) + kho tu rieng.
   · Luu ngay tren may (hyv_so_tu), dang nhap thi dong bo len tai khoan (/api/so-tu, so-tu.js).
     Chua dang nhap van luu duoc; dang nhap sau thi tu tu day len.
   · Tu vua danh dau duoc dua len dau lich On tap ngat quang (HyvBai.uuTien — app.js).
   · Tu gan nut vao the tu cua phan Tu moi (#vpContent): danh sach .h4-word va the lat .ht-the.
   Dung: SoTu.co(zh), SoTu.bat(v, url), SoTu.ds(), SoTu.dongBo()                                   */
(function () {
  'use strict';
  var KHOA = 'hyv_so_tu';
  function doc() { try { var x = JSON.parse(localStorage.getItem(KHOA) || 'null'); if (x && x.tu) return x; } catch (e) { /* bo qua */ } return { tu: {}, cho: { them: {}, bo: {} } }; }
  function luu(x) { try { localStorage.setItem(KHOA, JSON.stringify(x)); } catch (e) { /* che do rieng tu */ } }
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sach(s) { return String(s == null ? '' : s).replace(/<[^>]*>/g, '').trim(); }

  var S = doc();
  if (!S.cho) S.cho = { them: {}, bo: {} };

  function co(zh) { return !!S.tu[sach(zh)]; }
  function ds() {
    return Object.keys(S.tu).map(function (zh) { return Object.assign({ zh: zh }, S.tu[zh]); })
      .sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
  }

  var dangGui = false;
  function day() {
    var a = auth();
    if (!a || dangGui) return Promise.resolve();
    var them = Object.keys(S.cho.them).map(function (zh) { return Object.assign({ zh: zh }, S.cho.them[zh]); });
    var bo = Object.keys(S.cho.bo);
    if (!them.length && !bo.length) return Promise.resolve();
    dangGui = true;
    return fetch('/api/so-tu', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token }, body: JSON.stringify({ them: them, bo: bo }) })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .then(function (d) {
        them.forEach(function (t) { delete S.cho.them[t.zh]; });
        bo.forEach(function (z) { delete S.cho.bo[z]; });
        S.tu = d.tu || {};
        // viec moi phat sinh trong luc gui
        Object.keys(S.cho.them).forEach(function (z) { S.tu[z] = S.cho.them[z]; });
        Object.keys(S.cho.bo).forEach(function (z) { delete S.tu[z]; });
        luu(S);
        bao();
      })
      .catch(function () { /* mat mang: lan sau gui lai */ })
      .then(function () { dangGui = false; if (Object.keys(S.cho.them).length || Object.keys(S.cho.bo).length) setTimeout(day, 4000); });
  }
  function dongBo() {
    var a = auth();
    if (!a) return Promise.resolve(ds());
    return fetch('/api/so-tu', { headers: { Authorization: 'Bearer ' + a.token } })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
      .then(function (d) {
        var tu = d.tu || {};
        Object.keys(S.cho.them).forEach(function (z) { tu[z] = S.cho.them[z]; });
        Object.keys(S.cho.bo).forEach(function (z) { delete tu[z]; });
        // tu luu luc chua dang nhap (chua tung gui): day len luon
        Object.keys(S.tu).forEach(function (z) { if (!tu[z] && !S.cho.bo[z] && !S.daDongBo) { tu[z] = S.tu[z]; S.cho.them[z] = S.tu[z]; } });
        S.tu = tu; S.daDongBo = 1;
        luu(S);
        bao();
        return day().then(ds);
      })
      .catch(function () { return ds(); });
  }

  var nghe = [];
  function bao() { nghe.forEach(function (f) { try { f(); } catch (e) { /* bo qua */ } }); capNhatNut(); }

  // v: { zh, py, vn, hv }; tra ve true neu vua them
  function bat(v, url) {
    var zh = sach(v && v.zh);
    if (!zh) return false;
    var them = !S.tu[zh];
    if (them) {
      var x = { py: sach(v.py), vn: sach(v.vn), hv: sach(v.hv), u: url || '', at: Date.now() };
      S.tu[zh] = x; S.cho.them[zh] = x; delete S.cho.bo[zh];
      if (window.HyvBai && window.HyvBai.uuTien) { try { window.HyvBai.uuTien(zh); } catch (e) { /* bo qua */ } }
    } else {
      delete S.tu[zh]; delete S.cho.them[zh]; S.cho.bo[zh] = 1;
    }
    luu(S);
    bao();
    day();
    return them;
  }

  /* ---------------- nut ☆ tren the tu ---------------- */
  function nutHtml(zh) {
    var on = co(zh);
    return '<button type="button" class="st-sao' + (on ? ' is-on' : '') + '" data-st-zh="' + esc(zh) + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Bỏ khỏi' : 'Lưu vào') + ' Sổ từ: ' + esc(zh) + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L3.4 9.5l6-.8z"/></svg>' +
      '<span>' + (on ? 'Trong sổ' : 'Lưu từ') + '</span></button>';
  }
  function capNhatNut() {
    Array.prototype.forEach.call(document.querySelectorAll('.st-sao[data-st-zh]'), function (b) {
      var zh = b.getAttribute('data-st-zh'), on = co(zh);
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', (on ? 'Bỏ khỏi' : 'Lưu vào') + ' Sổ từ: ' + zh);
      var s = b.querySelector('span'); if (s) s.textContent = on ? 'Trong sổ' : 'Lưu từ';
    });
  }
  var tbHen = null;
  function thongBao(html) {
    var t = document.getElementById('stTb');
    if (!t) { t = document.createElement('div'); t.id = 'stTb'; t.className = 'st-tb'; t.setAttribute('role', 'status'); t.setAttribute('aria-live', 'polite'); document.body.appendChild(t); }
    t.innerHTML = html; t.classList.add('is-hien');
    clearTimeout(tbHen); tbHen = setTimeout(function () { t.classList.remove('is-hien'); }, 3200);
  }
  // nut ngoai phan Tu moi (vd Tim nhanh) mang san du lieu tu: data-st-py / -vn / -hv / -u
  function tuData(el) {
    var zh = el.getAttribute('data-st-zh');
    if (!zh || !el.hasAttribute('data-st-vn')) return null;
    return { zh: zh, py: el.getAttribute('data-st-py') || '', vn: el.getAttribute('data-st-vn') || '', hv: el.getAttribute('data-st-hv') || '' };
  }
  function tuCua(el) {
    var B = window.HyvBai;
    if (!B) return tuData(el);
    var w = el.closest('.h4-word[data-i]');
    if (w) return B.tu(+w.getAttribute('data-i'));
    var zh = el.getAttribute('data-st-zh');
    return zh ? B.tuZh(zh) || tuData(el) || { zh: zh } : null;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.st-sao[data-st-zh]');
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var v = tuCua(b) || { zh: b.getAttribute('data-st-zh') };
    var bai = window.HyvBai && window.HyvBai.bai ? window.HyvBai.bai() : null;
    var them = bat(v, b.getAttribute('data-st-u') || (bai && bai.fullPageUrl));
    thongBao(them ? '★ Đã lưu <b lang="zh">' + esc(sach(v.zh)) + '</b> vào Sổ từ · <a href="/so-tu">Xem sổ</a>' +
      (auth() ? '' : '<br><small>Đăng nhập để sổ đi theo em trên mọi máy.</small>') : 'Đã bỏ <b lang="zh">' + esc(sach(v.zh)) + '</b> khỏi Sổ từ');
  }, true);

  // Gan nut vao the tu moi khi phan Tu moi ve lai
  function gan(goc) {
    Array.prototype.forEach.call(goc.querySelectorAll('.h4-word[data-i] .h4-card'), function (c) {
      if (c.querySelector('.st-sao')) return;
      var w = c.closest('.h4-word'), v = window.HyvBai && window.HyvBai.tu(+w.getAttribute('data-i'));
      if (!v || !v.zh) return;
      c.insertAdjacentHTML('beforeend', '<div class="st-sao-hang">' + nutHtml(sach(v.zh)) + '</div>');
    });
    Array.prototype.forEach.call(goc.querySelectorAll('.ht-the'), function (c) {
      if (c.querySelector('.st-sao')) return;
      var z = c.querySelector('.ht-zh, [lang="zh"]');
      var zh = z ? sach(z.textContent) : '';
      if (!zh || !(window.HyvBai && window.HyvBai.tuZh(zh))) return;
      c.insertAdjacentHTML('beforeend', '<div class="st-sao-hang">' + nutHtml(zh) + '</div>');
    });
  }
  function batDau() {
    var goc = document.getElementById('vpContent');
    if (goc && window.MutationObserver) {
      var hen = null;
      new MutationObserver(function () { clearTimeout(hen); hen = setTimeout(function () { gan(goc); }, 30); }).observe(goc, { childList: true, subtree: true });
      gan(goc);
    }
    if (auth()) dongBo();
    else if (Object.keys(S.tu).length) S.daDongBo = 0;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', batDau); else batDau();

  window.SoTu = { co: co, bat: bat, ds: ds, dongBo: dongBo, nghe: function (f) { nghe.push(f); }, nutHtml: nutHtml };
})();
