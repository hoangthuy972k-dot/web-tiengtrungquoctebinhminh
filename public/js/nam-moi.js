/* 🎆 ĐÓN NĂM MỚI (Tết Dương lịch 1/1) — server.js chen vao moi trang qua WIDGET_TAGS, tu tat ngoai dip.
   Gio Viet Nam (UTC+7), theo dong ho may:
   - 31/12 tu 12:00: o nho "🎆 Đón năm 2027 · còn hh:mm:ss" (bam = mo loi chuc; ✕ = thu gon thanh 🎆).
   - 23:59:50: dem nguoc 10…1 to giua man hinh, 0 gio: phao hoa + "Chúc mừng năm mới 2027 · 新年快乐".
   - Ca ngay 1/1: o "🎆 Chúc mừng năm mới 2027"; lan dau vao web trong ngay (hoac bam thong bao /?nam-moi=1) tu mo loi chuc.
   Loi chuc kem 4 cau tieng Trung ngan (bam de nghe). Thu: ?thu-nam-moi=dem | giao | ngay.
   Khong nhac nen; tieng phao chi khi trinh duyet cho phep (da cham vao trang). prefers-reduced-motion: phao hoa dung yen (khong chuyen dong). */
(function () {
  'use strict';
  if (window.__namMoi) return;
  window.__namMoi = 1;
  var VN = 7 * 3600e3;
  var q = location.search;
  var thu = (q.match(/[?&]thu-nam-moi=(dem|giao|ngay)/) || [])[1] || '';
  var lech = 0; // ms cong vao dong ho (che do thu)
  function bay() { return Date.now() + lech; }
  function vn(ms) { var d = new Date((ms == null ? bay() : ms) + VN); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), h: d.getUTCHours(), p: d.getUTCMinutes(), s: d.getUTCSeconds() }; }
  // 0 gio 1/1 nam sau (theo gio VN) tinh bang ms that
  function mocGiaoThua(y) { return Date.UTC(y + 1, 0, 1) - VN; }
  if (thu) {
    var t0 = vn(Date.now());
    var moc = mocGiaoThua(t0.m === 1 && t0.d === 1 ? t0.y - 1 : t0.y);
    if (moc < Date.now()) moc = mocGiaoThua(t0.y);
    lech = thu === 'dem' ? moc - 3 * 3600e3 - 12e3 - Date.now() : thu === 'giao' ? moc - 14e3 - Date.now() : moc + 9 * 3600e3 - Date.now();
  }
  function trongDip() { var t = vn(); return (t.m === 12 && t.d === 31 && t.h >= 12) || (t.m === 1 && t.d === 1); }
  if (!trongDip() && !thu) return;
  var reduce = !(thu && /[?&]dong=1/.test(q)) && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { /* bo qua */ } return null; }

  var CSS = '' +
    '.nm-o{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:9000;display:flex;align-items:center;gap:6px;' +
    'background:linear-gradient(135deg,#7a1414,#b3261e);color:#fff7e0;border-radius:999px;box-shadow:0 8px 24px rgba(90,10,10,.35);padding:6px 6px 6px 14px;font:600 14px/1.2 "Be Vietnam Pro",system-ui,sans-serif;max-width:calc(100vw - 24px)}' +
    '@media (min-width:900px){.nm-o{bottom:22px}}' +
    '.nm-o button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:4px 2px}' +
    '.nm-o .nm-mo{display:flex;align-items:center;gap:8px;white-space:nowrap}' +
    '.nm-o b{font-variant-numeric:tabular-nums;color:#ffd770;font-size:15px}' +
    '.nm-o .nm-x{width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.16);font-size:13px}' +
    '.nm-o.gon{padding:6px}.nm-o.gon .nm-chu,.nm-o.gon .nm-x{display:none}' +
    '.nm-man{position:fixed;inset:0;z-index:2147482000;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 30%,#2a0d3d 0%,#120a26 55%,#07051a 100%);color:#fff;overflow:hidden}' +
    '.nm-man canvas{position:absolute;inset:0;width:100%;height:100%}' +
    '.nm-dem{position:relative;font:800 min(42vw,300px)/1 "Be Vietnam Pro",system-ui,sans-serif;color:#ffd770;text-shadow:0 0 40px rgba(255,190,60,.6);font-variant-numeric:tabular-nums}' +
    '.nm-dem.nhay{animation:nmNhay .9s ease-out}@keyframes nmNhay{0%{transform:scale(1.5);opacity:0}30%{opacity:1}100%{transform:scale(1);opacity:.85}}' +
    '.nm-the{position:relative;max-width:520px;width:calc(100% - 28px);max-height:calc(100% - 28px);overflow:auto;text-align:center;padding:26px 20px 18px;border-radius:24px;background:rgba(18,8,30,.55);backdrop-filter:blur(4px);border:1px solid rgba(255,215,112,.35)}' +
    '.nm-the h2{margin:0;font:800 clamp(26px,7vw,40px)/1.15 "Be Vietnam Pro",system-ui,sans-serif;color:#ffd770}' +
    '.nm-the .nm-zh{font:700 clamp(34px,10vw,56px)/1.2 "Noto Serif SC",serif;margin:10px 0 2px;color:#fff}' +
    '.nm-the .nm-py{color:#ffe7b0;font-size:17px;margin-bottom:12px}' +
    '.nm-the p{margin:0 0 14px;color:#f3e9ff;font-size:15px;line-height:1.5}' +
    '.nm-cau{display:grid;gap:8px;text-align:left;margin:0 0 16px}' +
    '.nm-cau button{display:flex;align-items:center;gap:10px;width:100%;text-align:left;font:inherit;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:9px 12px;cursor:pointer}' +
    '.nm-cau button:hover,.nm-cau button:focus-visible{background:rgba(255,215,112,.16);outline:none}' +
    '.nm-cau .z{font:700 21px/1.2 "Noto Serif SC",serif;color:#ffd770;min-width:5.2em}' +
    '.nm-cau .v{font-size:13.5px;color:#eadcff;line-height:1.35}.nm-cau .v i{display:block;font-style:normal;color:#ffe7b0;font-size:13px}' +
    '.nm-dong{font:700 15px "Be Vietnam Pro",system-ui,sans-serif;background:#ffd770;color:#4a1206;border:0;border-radius:999px;padding:11px 26px;cursor:pointer}' +
    '.nm-lon{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;text-align:center;transition:opacity .6s}' +
    '.nm-lon b{font:800 min(30vw,220px)/1 "Be Vietnam Pro",system-ui,sans-serif;color:#ffd770;text-shadow:0 0 50px rgba(255,190,60,.7)}' +
    '.nm-lon span{font:700 min(11vw,64px)/1.3 "Noto Serif SC",serif;color:#fff;text-shadow:0 0 24px rgba(255,120,120,.6)}' +
    '.nm-man.cho .nm-the{opacity:0;transform:translateY(24px);pointer-events:none}.nm-the{transition:opacity .7s,transform .7s}.nm-man:not(.cho) .nm-lon{opacity:0}' +
    '.nm-goc{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:18px;cursor:pointer}';
  var st = document.createElement('style');
  st.textContent = CSS;
  document.head.appendChild(st);

  var CAU = [
    ['新年快乐！', 'Xīnnián kuàilè!', 'Chúc mừng năm mới!'],
    ['元旦快乐！', 'Yuándàn kuàilè!', 'Chúc mừng Tết Dương lịch!'],
    ['祝你身体健康！', 'Zhù nǐ shēntǐ jiànkāng!', 'Chúc em/bạn mạnh khỏe!'],
    ['', '', ''] // nam moi: dien luc ve
  ];
  var SO = '零一二三四五六七八九', PY = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ'];
  function cauNam(y) {
    var s = String(y);
    return [s.split('').map(function (c) { return SO[+c]; }).join('') + '年', s.split('').map(function (c) { return PY[+c]; }).join(' ') + ' nián', 'Năm ' + y + ' — đọc từng chữ số'];
  }
  function noi(zh) {
    try {
      if (window.DocZh && window.DocZh.doc) { window.DocZh.doc(zh); return; }
      if (window.speechSynthesis) { var u = new SpeechSynthesisUtterance(zh); u.lang = 'zh-CN'; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); }
    } catch (e) { /* bo qua */ }
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---- phao hoa (canvas) ---- */
  var ac = null;
  function bum(to) {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state !== 'running') return;
      var n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * 0.5, ac.sampleRate), d = b.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
      var g = ac.createGain(); g.gain.value = 0.12 * (to || 1);
      var f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900 + Math.random() * 900;
      n.buffer = b; n.connect(f); f.connect(g); g.connect(ac.destination); n.start();
    } catch (e) { /* bo qua */ }
  }
  function phaoHoa(cv, giay) {
    var x = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), W, H, ht = [], tia = [], het = performance.now() + giay * 1000, raf = 0, sau = 0, lan = 0;
    function co() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    co(); window.addEventListener('resize', co);
    var MAU = ['#ffd770', '#ff6b6b', '#7cf2c9', '#8fb8ff', '#ff9bd2', '#ffffff', '#ffb347'];
    function ban() { ht.push({ x: W * (0.15 + Math.random() * 0.7), y: H, vx: (Math.random() - 0.5) * 1.2, vy: -(H / 95 + Math.random() * 3), cao: H * (0.15 + Math.random() * 0.3), m: MAU[Math.random() * MAU.length | 0] }); }
    function no(p) {
      var n = 60 + (Math.random() * 40 | 0), m2 = MAU[Math.random() * MAU.length | 0];
      for (var i = 0; i < n; i++) { var g = Math.PI * 2 * i / n, v = 1.5 + Math.random() * 3.2; tia.push({ x: p.x, y: p.y, vx: Math.cos(g) * v, vy: Math.sin(g) * v, l: 1, m: i % 3 ? p.m : m2 }); }
      bum(0.8 + Math.random() * 0.4);
    }
    function ve(t) {
      raf = requestAnimationFrame(ve);
      var k = lan ? Math.min(4, Math.max(0.25, (t - lan) / 16.7)) : 1; lan = t; // theo thoi gian that: may cham van bay dung toc do
      x.globalCompositeOperation = 'source-over'; x.fillStyle = 'rgba(7,5,26,0.22)'; x.fillRect(0, 0, W, H);
      x.globalCompositeOperation = 'lighter';
      if (t < het && t > sau) { ban(); if (Math.random() < 0.35) ban(); sau = t + 260 + Math.random() * 420; }
      for (var i = ht.length - 1; i >= 0; i--) { var p = ht[i]; p.x += p.vx * k; p.y += p.vy * k; p.vy += 0.05 * k; x.fillStyle = p.m; x.fillRect(p.x, p.y, 2.5, 6); if (p.y <= p.cao || p.vy >= 0) { no(p); ht.splice(i, 1); } }
      for (var j = tia.length - 1; j >= 0; j--) { var r = tia[j], ma = Math.pow(0.985, k); r.x += r.vx * k; r.y += r.vy * k; r.vy += 0.035 * k; r.vx *= ma; r.vy *= ma; r.l -= 0.012 * k; if (r.l <= 0) { tia.splice(j, 1); continue; } x.globalAlpha = r.l; x.fillStyle = r.m; x.beginPath(); x.arc(r.x, r.y, 2.2, 0, 6.283); x.fill(); }
      x.globalAlpha = 1;
      if (t > het && !ht.length && !tia.length) { cancelAnimationFrame(raf); raf = 0; }
    }
    if (reduce) { // may tat hieu ung chuyen dong: ve san vai chum phao dung yen, khong chay
      for (var k = 0; k < 7; k++) { var px = W * (0.1 + 0.8 * Math.random()), py = H * (0.12 + 0.4 * Math.random()), pm = MAU[k % MAU.length];
        for (var a2 = 0; a2 < 48; a2++) { var g2 = Math.PI * 2 * a2 / 48, rr = 30 + Math.random() * 55; x.globalAlpha = 0.5 + Math.random() * 0.5; x.fillStyle = pm; x.beginPath(); x.arc(px + Math.cos(g2) * rr, py + Math.sin(g2) * rr, 2.2, 0, 6.283); x.fill(); } }
      x.globalAlpha = 1;
      return function () { window.removeEventListener('resize', co); };
    }
    raf = requestAnimationFrame(ve);
    return function () { if (raf) cancelAnimationFrame(raf); window.removeEventListener('resize', co); };
  }

  /* ---- man loi chuc ---- */
  var man = null, dungPhao = null;
  function dongMan() {
    if (!man) return;
    if (dungPhao) dungPhao();
    man.remove(); man = null;
    document.removeEventListener('keydown', phimMan);
  }
  function phimMan(e) { if (e.key === 'Escape') dongMan(); }
  function moMan(nam, giayPhao, treMs) {
    if (man) dongMan();
    CAU[3] = cauNam(nam);
    man = document.createElement('div');
    man.className = 'nm-man';
    man.setAttribute('role', 'dialog');
    man.setAttribute('aria-label', 'Chúc mừng năm mới ' + nam);
    man.innerHTML = '<canvas aria-hidden="true"></canvas><div class="nm-lon" aria-hidden="true"><b>' + nam + '</b><span lang="zh">新年快乐</span></div><button type="button" class="nm-goc" aria-label="Đóng">✕</button>' +
      '<div class="nm-the"><h2>Chúc mừng năm mới ' + nam + '!</h2><div class="nm-zh" lang="zh">新年快乐</div><div class="nm-py">Xīnnián kuàilè</div>' +
      '<p>Hi Hán chúc em năm mới thật vui, khỏe mạnh và mỗi ngày học thêm một chút tiếng Trung. Bấm từng câu để nghe và nói theo nhé:</p>' +
      '<div class="nm-cau">' + CAU.map(function (c, i) { return '<button type="button" data-i="' + i + '"><span class="z" lang="zh">' + esc(c[0]) + '</span><span class="v"><i>' + esc(c[1]) + '</i>' + esc(c[2]) + '</span></button>'; }).join('') + '</div>' +
      '<button type="button" class="nm-dong">Vào học thôi! 加油</button></div>';
    if (treMs) man.classList.add('cho');
    document.body.appendChild(man);
    if (treMs) { var mm = man; setTimeout(function () { mm.classList.remove('cho'); }, treMs); mm.addEventListener('click', function () { mm.classList.remove('cho'); }); }
    man.querySelector('.nm-goc').onclick = dongMan;
    man.querySelector('.nm-dong').onclick = dongMan;
    man.querySelector('.nm-cau').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) noi(CAU[+b.getAttribute('data-i')][0]); });
    document.addEventListener('keydown', phimMan);
    dungPhao = phaoHoa(man.querySelector('canvas'), giayPhao || 8);
    setTimeout(function () { var b = man && man.querySelector('.nm-dong'); if (b) b.focus(); }, 50);
  }

  /* ---- dem 10 giay cuoi ---- */
  var demMo = false;
  function demCuoi(moc, nam) {
    if (demMo) return;
    demMo = true;
    if (man) dongMan();
    var m = document.createElement('div');
    m.className = 'nm-man';
    m.innerHTML = '<div class="nm-dem" aria-live="assertive"></div><button type="button" class="nm-goc" aria-label="Đóng">✕</button>';
    document.body.appendChild(m);
    var so = m.querySelector('.nm-dem'), tat = false;
    m.querySelector('.nm-goc').onclick = function () { tat = true; m.remove(); };
    (function chay() {
      if (tat) return;
      var con = Math.ceil((moc - bay()) / 1000);
      if (con <= 0) { m.remove(); moMan(nam, 16, 5000); ls('hyv_nam_moi_' + nam, '1'); return; }
      if (so.textContent !== String(con)) { so.textContent = con; so.classList.remove('nhay'); void so.offsetWidth; so.classList.add('nhay'); }
      setTimeout(chay, 120);
    })();
  }

  /* ---- o nho ---- */
  var o = document.createElement('div');
  o.className = 'nm-o';
  o.innerHTML = '<button type="button" class="nm-mo"><span aria-hidden="true">🎆</span><span class="nm-chu"></span></button><button type="button" class="nm-x" aria-label="Thu gọn">✕</button>';
  var chu = o.querySelector('.nm-chu');
  function gan() { if (!o.parentNode && document.body) document.body.appendChild(o); }
  var KG = 'hyv_nam_moi_gon';
  function ngayKey() { var t = vn(); return t.y + '-' + t.m + '-' + t.d; }
  if (ls(KG) === ngayKey()) o.classList.add('gon');
  o.querySelector('.nm-x').onclick = function () { o.classList.add('gon'); ls(KG, ngayKey()); };
  o.querySelector('.nm-mo').onclick = function () {
    if (o.classList.contains('gon')) { o.classList.remove('gon'); ls(KG, ''); }
    var t = vn();
    moMan(t.m === 1 ? t.y : t.y + 1, 7, 1500);
  };
  function hai(n) { return (n < 10 ? '0' : '') + n; }

  function nhip() {
    var t = vn();
    if (t.m === 12 && t.d === 31 && t.h >= 12) {
      var moc = mocGiaoThua(t.y), con = moc - bay(), nam = t.y + 1;
      gan();
      var s = Math.max(0, Math.ceil(con / 1000));
      chu.innerHTML = 'Đón năm ' + nam + ' · còn <b>' + hai(Math.floor(s / 3600)) + ':' + hai(Math.floor(s % 3600 / 60)) + ':' + hai(s % 60) + '</b>';
      if (con <= 10500 && con > -2000) demCuoi(moc, nam);
    } else if (t.m === 1 && t.d === 1) {
      gan();
      chu.innerHTML = 'Chúc mừng năm mới <b>' + t.y + '</b> · 新年快乐';
      var k = 'hyv_nam_moi_' + t.y;
      if (!man && !demMo && (!ls(k) || /[?&]nam-moi=1/.test(q))) {
        ls(k, '1');
        q = q.replace(/nam-moi=1/, '');
        setTimeout(function () { moMan(t.y, 9, 2200); }, 900);
      }
    } else { if (o.parentNode) o.remove(); return; }
    setTimeout(nhip, 1000 - (bay() % 1000) + 5);
  }
  if (document.body) nhip(); else document.addEventListener('DOMContentLoaded', nhip);
})();
