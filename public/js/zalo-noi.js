/* Nut noi "Hỏi cô qua Zalo" (2026-12-24): gan vao cot nut noi cua widgets.js (.hw-fab-stack, goc duoi ben phai),
   nen khong bao gio che thanh lo trinh #pathBar (thanh do chua cho cot nay o ben phai).
   Link do co dien o /admin tab "🏅 Bảng vàng & Zalo" (GET /api/lien-he, lien-he.js). Chua co link -> khong hien gi.
   Nho link 10 phut trong sessionStorage de moi trang khong phai hoi lai may chu. */
(function () {
  'use strict';
  var KHOA = 'hyv_lien_he';
  // Dien thoai: tron nho chu "Zalo" (thang cot voi nut len dau trang / tro giup); may tinh: vien thuoc co chu day du
  var CSS =
    '.hw-zalo-fab{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:48px;height:48px;padding:0 6px;' +
      'border-radius:999px;background:#0068ff;color:#fff;text-decoration:none;font-family:"Be Vietnam Pro",sans-serif;font-weight:800;font-size:13px;line-height:1;' +
      'box-shadow:0 0 0 2px #fff,0 6px 16px rgba(0,54,140,.28);transition:transform .18s ease}' +
    '.hw-zalo-fab:hover{transform:translateY(-2px)}' +
    '.hw-zalo-fab:focus-visible{outline:3px solid #f2bf6b;outline-offset:2px}' +
    '.hw-zalo-dai{display:none}' +
    '@media (min-width:768px){.hw-zalo-fab{padding:0 16px 0 7px;margin-right:4px}' +
      '.hw-zalo-chu{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#fff;color:#0068ff;font-size:11px}' +
      '.hw-zalo-dai{display:inline;font-size:14px;font-weight:700}}' +
    '@media print{.hw-zalo-fab{display:none}}';
  function lay() {
    try {
      var c = JSON.parse(sessionStorage.getItem(KHOA) || 'null');
      if (c && Date.now() - c.t < 600000) return Promise.resolve(c.zalo || '');
    } catch (e) { /* bo qua */ }
    return fetch('/api/lien-he').then(function (r) { return r.ok ? r.json() : {}; }).then(function (d) {
      var z = d && typeof d.zalo === 'string' ? d.zalo : '';
      try { sessionStorage.setItem(KHOA, JSON.stringify({ t: Date.now(), zalo: z })); } catch (e) { /* bo qua */ }
      return z;
    });
  }
  function gan(z, lan) {
    if (!/^https:\/\/(zalo\.me|chat\.zalo\.me|oa\.zalo\.me)\//.test(z) || document.getElementById('hwZaloFab')) return;
    var stack = document.querySelector('.hw-fab-stack');
    if (!stack) { if ((lan || 0) < 20) setTimeout(function () { gan(z, (lan || 0) + 1); }, 250); return; }
    if (!document.getElementById('hwZaloCss')) { // CSS rieng o day: khong dung vao widgets.css (file dung chung cua trang bai, co ?v= dong san)
      var st = document.createElement('style');
      st.id = 'hwZaloCss';
      st.textContent = CSS;
      document.head.appendChild(st);
    }
    var a = document.createElement('a');
    a.id = 'hwZaloFab';
    a.className = 'hw-zalo-fab';
    a.href = z;
    a.target = '_blank';
    a.rel = 'noopener';
    a.title = 'Hỏi cô qua Zalo';
    a.setAttribute('aria-label', 'Hỏi cô qua Zalo');
    a.innerHTML = '<span class="hw-zalo-chu" aria-hidden="true">Zalo</span><span class="hw-zalo-dai">Hỏi cô qua Zalo</span>';
    stack.insertBefore(a, document.getElementById('hwTopFab') || document.getElementById('hwHelpFab') || null);
  }
  function chay() {
    // /lop-hoc da co nut lon "Nhắn Zalo cho cô" ngay dau trang -> khong them nut noi thu hai
    if (/^\/lop-hoc\/?$/.test(location.pathname)) return;
    lay().then(function (z) { if (z) gan(z, 0); }).catch(function () { /* khong co mang -> khong hien */ });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chay);
  else chay();
})();
