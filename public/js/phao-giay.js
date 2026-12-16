/* Phao giay + phao hoa nho (diem danh QR: /dd khi em diem danh xong, /diem-danh nut "Ăn mừng" + vong quay).
   Khong dung thu vien ngoai: 1 canvas phu ca man hinh (khong chan bam), tu xoa khi xong.
   window.PhaoGiay.giay({ so, ms })   — giay mau bung ra tu giua roi roi xuong
   window.PhaoGiay.hoa({ lan, ms })    — phao hoa: phao bay len roi no thanh chum sao
   May de "giam chuyen dong" (prefers-reduced-motion) -> it hat, ngan hon. */
(function () {
  'use strict';
  var MAU = ['#e63946', '#f3722c', '#f9c74f', '#43aa8b', '#277da1', '#7b2cbf', '#e85d9e', '#ffd166', '#06d6a0', '#ff8fab'];
  var giam = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var dang = null; // { cv, ctx, hat: [], ten: [], het, raf }

  function rand(a, b) { return a + Math.random() * (b - a); }
  function chon(a) { return a[Math.floor(Math.random() * a.length)]; }

  function nen() {
    if (dang) return dang;
    var cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:2147483000';
    document.body.appendChild(cv);
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    function coGian() { cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr); }
    coGian();
    window.addEventListener('resize', coGian);
    dang = { cv: cv, ctx: cv.getContext('2d'), dpr: dpr, hat: [], ten: [], het: 0, raf: 0, coGian: coGian, truoc: 0 };
    dang.raf = requestAnimationFrame(ve);
    return dang;
  }
  function xong() {
    if (!dang) return;
    cancelAnimationFrame(dang.raf);
    window.removeEventListener('resize', dang.coGian);
    dang.cv.remove();
    dang = null;
  }

  function no(x, y, n, mau) {
    for (var i = 0; i < n; i++) {
      var g = rand(0, Math.PI * 2), v = rand(1.5, 6.5);
      dang.hat.push({ k: 'sao', x: x, y: y, vx: Math.cos(g) * v, vy: Math.sin(g) * v, song: rand(50, 85), t: 0, mau: mau || chon(MAU), r: rand(1.6, 3) });
    }
  }

  function ve(ms) {
    var d = dang;
    if (!d) return;
    var dt = d.truoc ? Math.min(2.5, (ms - d.truoc) / 16.7) : 1;
    d.truoc = ms;
    var ctx = d.ctx, W = d.cv.width / d.dpr, H = d.cv.height / d.dpr;
    ctx.setTransform(d.dpr, 0, 0, d.dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var now = Date.now();
    // phao dang bay len
    for (var i = d.ten.length - 1; i >= 0; i--) {
      var r = d.ten[i];
      if (now < r.luc) continue;
      if (r.y == null) { r.x = rand(W * 0.15, W * 0.85); r.y = H + 10; r.vy = -rand(9, 12.5) * Math.min(1.25, H / 700); }
      r.y += r.vy * dt; r.vy += 0.16 * dt;
      ctx.fillStyle = r.mau; ctx.beginPath(); ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2); ctx.fill();
      if (r.vy >= -1.2) { no(r.x, r.y, giam ? 24 : 70, r.mau); d.ten.splice(i, 1); }
    }
    for (var j = d.hat.length - 1; j >= 0; j--) {
      var p = d.hat[j];
      p.t += dt;
      if (p.k === 'giay') {
        p.vy += 0.12 * dt; p.vx *= Math.pow(0.99, dt); p.vy = Math.min(p.vy, 4.2);
        p.x += (p.vx + Math.sin(p.t * 0.08 + p.pha) * 0.6) * dt; p.y += p.vy * dt; p.goc += p.quay * dt;
        if (p.y > H + 30) { d.hat.splice(j, 1); continue; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.goc); ctx.scale(1, Math.abs(Math.cos(p.t * 0.12 + p.pha)) + 0.15);
        ctx.fillStyle = p.mau; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      } else {
        p.vx *= Math.pow(0.97, dt); p.vy = p.vy * Math.pow(0.97, dt) + 0.05 * dt;
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.t > p.song) { d.hat.splice(j, 1); continue; }
        ctx.globalAlpha = Math.max(0, 1 - p.t / p.song);
        ctx.fillStyle = p.mau; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
    if (!d.hat.length && !d.ten.length && now > d.het) { xong(); return; }
    d.raf = requestAnimationFrame(ve);
  }

  function giay(o) {
    o = o || {};
    var d = nen(), W = innerWidth, H = innerHeight;
    var n = Math.round((o.so || 150) * (giam ? 0.3 : 1));
    for (var i = 0; i < n; i++) {
      var g = rand(-Math.PI * 0.95, -Math.PI * 0.05), v = rand(4, 11);
      d.hat.push({ k: 'giay', x: W / 2 + rand(-40, 40), y: H * 0.42, vx: Math.cos(g) * v, vy: Math.sin(g) * v - 2, w: rand(6, 11), h: rand(8, 15),
        goc: rand(0, 6), quay: rand(-0.2, 0.2), pha: rand(0, 6), t: 0, mau: chon(MAU) });
    }
    d.het = Math.max(d.het, Date.now() + (o.ms || 3500));
  }
  function hoa(o) {
    o = o || {};
    var d = nen(), lan = Math.round((o.lan || 9) * (giam ? 0.4 : 1)), ms = o.ms || 4200, now = Date.now();
    for (var i = 0; i < lan; i++) d.ten.push({ luc: now + (i / Math.max(1, lan - 1)) * ms * 0.75 + rand(0, 200), mau: chon(MAU) });
    d.het = Math.max(d.het, now + ms);
  }
  window.PhaoGiay = { giay: giay, hoa: hoa, dung: xong };
})();
