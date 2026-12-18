// ============ AM THANH: hieu ung + NHAC NEN tu hoa am (dan tranh gay + sao truc), khong tai file nao ============
// Bai nhac: not viet theo so 1-7 (1=do), "'" len quang, "," xuong quang, "/" nua phach, "." cham doi, "-" keo them 1 phach, 0 nghi. "|" chi de de doc.
//  - banDo: dan ca 茉莉花 "Hoa nhai" (dan gian, khong ban quyen) · hoc, choi: hai bai tu soan theo thang ngu cung
const BAI = {
  banDo: { nhip: 88, goc: 293.66, dem: [1, 1, 1, 5, 1, 4, 5, 1, 5, 1, 5, 5, 5, 5], sao: 1, kieu: 'tha',
    not: "3 3/ 5/ 6/ 1'/ 1'/ 6/ | 5 5/ 6/ 5 - | 3 3/ 5/ 6/ 1'/ 1'/ 6/ | 5 5/ 6/ 5 - | 5 5 5 3/ 5/ | 6 6 5 - | 3 2/ 3/ 5 3/ 2/ | 1 1/ 2/ 1 - | 3/ 2/ 1/ 3/ 2. 3/ | 5 6/ 1'/ 5 - | 2 3/ 5/ 2/ 3/ 1/ 6,/ | 5, - 6, 1 | 2. 3/ 1/ 2/ 1/ 6,/ | 5, - - -" },
  hoc: { nhip: 66, goc: 261.63, dem: [1, 5, 4, 5, 1, 4, 5, 1], sao: 2, kieu: 'tha',
    not: "5, 1 2 3 | 5. 3/ 2 - | 3 5 6 5/ 3/ | 2 - - 0 | 1 2 3 5 | 6. 1'/ 5 - | 3 2 1 6, | 1 - - 0" },
  choi: { nhip: 112, goc: 293.66, dem: [1, 5, 4, 1, 1, 5, 5, 1], sao: 1, kieu: 'nhay',
    not: "5/ 6/ 1' 6/ 5/ 3 | 5/ 3/ 2/ 3/ 5 - | 6/ 1'/ 2' 1'/ 6/ 5 | 3/ 5/ 2/ 3/ 1 - | 3/ 5/ 6 5/ 6/ 1' | 2'/ 1'/ 6/ 1'/ 5 - | 6/ 6/ 5/ 3/ 2 3 | 5/ 3/ 2/ 3/ 1 -" }
};
const AM = (() => {
  let c = null, ra = null, vang = null, nho = null, cham = false;
  const CUNG = [0, 0, 2, 4, 5, 7, 9, 11];
  const ctx = () => {
    if (!c) {
      c = new (window.AudioContext || window.webkitAudioContext)();
      // nhac -> nho (tu nho lai khi co giong doc) -> loa; mot phan qua tieng vang
      nho = c.createGain(); nho.gain.value = 1; ra = c.createGain(); ra.gain.value = .85; ra.connect(nho); nho.connect(c.destination);
      const n = c.sampleRate * 1.7 | 0, b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
      const v = c.createConvolver(); v.buffer = b; vang = c.createGain(); vang.gain.value = .45; vang.connect(v).connect(nho);
    }
    if (c.state === 'suspended') c.resume(); return c;
  };
  // ---- hieu ung ngan ----
  const not = (f, t = 0, d = .15, kieu = 'sine', v = .16, f2) => {
    if (!TD.am || !cham) return;
    try { const x = ctx(), o = x.createOscillator(), g = x.createGain(), s = x.currentTime + t; o.type = kieu; o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d); g.gain.setValueAtTime(.0001, s); g.gain.linearRampToValueAtTime(v, s + .012); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(x.destination); o.start(s); o.stop(s + d + .03); } catch (e) { /* khong co am thanh */ }
  };
  // ---- dan tranh: day gay Karplus-Strong, tinh san 1 lan cho moi cao do ----
  const kho = {};
  function day(x, f) {
    const k = Math.round(f * 10); if (kho[k]) return kho[k];
    const sr = x.sampleRate, n = sr * 2.3 | 0, N = sr / f - .5, L = Math.ceil(N) + 2, buf = x.createBuffer(1, n, sr), d = buf.getChannelData(0), g = Math.pow(.001, 1 / (f * 2.6)); // tat dan sau ~2,6 giay
    let p = 0; for (let i = 0; i < L; i++) { p = p * .45 + (Math.random() * 2 - 1) * .55; d[i] = p; }
    for (let i = L; i < n; i++) { const j = i - N, a = j | 0, t = j - a; const y0 = d[a] + (d[a + 1] - d[a]) * t, y1 = a ? d[a - 1] + (d[a] - d[a - 1]) * t : y0; d[i] = g * (y0 + y1) * .5; }
    let dinh = 0; for (let i = 0; i < n; i++) dinh = Math.max(dinh, Math.abs(d[i])); const tat = sr * .25 | 0; for (let i = 0; i < n; i++) d[i] *= .9 / dinh * Math.min(1, (n - i) / tat) * Math.min(1, i / 40);
    return kho[k] = buf;
  }
  function gay(x, kenh, f, s, v) { const o = x.createBufferSource(), g = x.createGain(); o.buffer = day(x, f); g.gain.value = v; o.connect(g); g.connect(kenh); o.start(s); }
  function thoi(x, kenh, f, s, d, v) { // sao truc: tieng tron, hoi rung
    const o = x.createOscillator(), o2 = x.createOscillator(), g = x.createGain(), g2 = x.createGain(), r = x.createOscillator(), rg = x.createGain();
    o.type = 'sine'; o2.type = 'triangle'; o.frequency.value = f; o2.frequency.value = f * 2; g2.gain.value = .12; r.frequency.value = 5.2; rg.gain.setValueAtTime(0, s); rg.gain.linearRampToValueAtTime(f * .006, s + Math.min(.4, d)); r.connect(rg); rg.connect(o.frequency);
    g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .07); g.gain.setValueAtTime(v * .85, s + Math.max(.08, d - .08)); g.gain.linearRampToValueAtTime(0, s + d + .06);
    o.connect(g); o2.connect(g2).connect(g); g.connect(kenh); [o, o2, r].forEach(y => { y.start(s); y.stop(s + d + .1); });
  }
  const go = (x, kenh, s, v) => { const o = x.createOscillator(), g = x.createGain(); o.frequency.setValueAtTime(920, s); o.frequency.exponentialRampToValueAtTime(560, s + .05); g.gain.setValueAtTime(v, s); g.gain.exponentialRampToValueAtTime(.0001, s + .07); o.connect(g).connect(kenh); o.start(s); o.stop(s + .09); };
  // ---- doc bai -> [phach bat dau, so phach, nua cung] ----
  function docBai(b) {
    if (b.ds) return b; let t = 0; b.ds = [];
    b.not.split(/\s+/).forEach(w => {
      if (w === '|' || !w) return; if (w === '-') { b.ds[b.ds.length - 1][1]++; t++; return; }
      let d = 1; if (w.includes('/')) d = .5; if (w.includes('.')) d = 1.5; const so = +w[0]; if (so) b.ds.push([t, d, CUNG[so] + (w.match(/'/g) || []).length * 12 - (w.match(/,/g) || []).length * 12]); t += d;
    });
    b.dai = t; return b;
  }
  // ---- choi lap: cu 150ms xep truoc cac not trong 0,7 giay toi ----
  let dang = null, hen = 0, muon = 'banDo';
  function tat(ngay) { if (!dang) return; const x = c, k = dang.kenh; try { k.gain.cancelScheduledValues(x.currentTime); k.gain.setValueAtTime(k.gain.value, x.currentTime); k.gain.linearRampToValueAtTime(0, x.currentTime + (ngay ? .15 : 1.1)); setTimeout(() => { try { k.disconnect(); } catch (e) { /* da tat */ } }, ngay ? 300 : 1400); } catch (e) { /* bo qua */ } dang = null; }
  function xep() {
    if (!dang) return; const x = c, { b, kenh } = dang, p = 60 / b.nhip, den = x.currentTime + .7;
    if (x.currentTime - dang.t0 > 2 + (dang.vong + 1) * b.dai * p) { dang.t0 = x.currentTime + .1; dang.vong = 0; dang.i = 0; dang.o = 0; } // may ngu day: bat dau lai, khong don not
    for (;;) {
      const dau = dang.t0 + dang.vong * b.dai * p, f = h => b.goc * Math.pow(2, h / 12);
      const ds = b.ds, n = ds[dang.i], o = dang.o * .5; // o: nua phach dem
      if (n && (n[0] <= o || o >= b.dai)) {
        const s = dau + n[0] * p; if (s > den) return;
        const sao = (dang.vong % 2 === 1 && b.sao === 1) || b.sao === 2;
        if (sao) { thoi(x, kenh, f(n[2]), s, n[1] * p * .96, .13); if (b.sao === 2 && n[1] >= 1) gay(x, kenh, f(n[2]), s, .16); } else { gay(x, kenh, f(n[2]), s, .42); if (n[1] >= 2) gay(x, kenh, f(n[2] + 12), s + p * .5, .12); }
        dang.i++; continue;
      }
      if (o < b.dai) {
        const s = dau + o * p; if (s > den) return; const g = CUNG[b.dem[o / 8 | 0]] - 12, v = dang.o % 8;
        if (b.kieu === 'tha') { const H = [0, 7, 12, 16, 12, 7]; if (v < 6) gay(x, kenh, f(g + (H[v] === 16 && b.dem[o / 8 | 0] === 5 ? 14 : H[v])), s, v ? .13 : .26); }
        else { const H = [0, null, 7, 12, 0, null, 7, 12]; if (H[v] !== null) gay(x, kenh, f(g + H[v]), s, v % 4 ? .15 : .3); if (v % 2) go(x, kenh, s, .045); if (v === 0 || v === 4) go(x, kenh, s, .08); }
        dang.o++; continue;
      }
      dang.vong++; dang.i = 0; dang.o = 0;
    }
  }
  const A = {
    bam: () => not(520, 0, .07, 'triangle', .09), dung: (n = 0) => { const k = Math.pow(2, Math.min(n, 7) / 12 * 2); not(660 * k, 0, .12); not(990 * k, .09, .2); }, sai: () => not(220, 0, .22, 'square', .05, 150),
    gach: () => { not(170, 0, .1, 'square', .08, 90); not(700, .05, .1, 'triangle', .07); }, nuoc: () => not(380, 0, .16, 'sine', .16, 800), xu: () => { not(1200, 0, .07, 'triangle', .1); not(1600, .06, .12, 'triangle', .1); },
    bang: () => [1300, 1700, 2100].forEach((f, i) => not(f, i * .06, .2, 'sine', .08)), tau: () => { not(90, 0, 2.4, 'sawtooth', .03, 260); not(740, .1, .5, 'sine', .07); not(587, .1, .5, 'sine', .07); }, ga: () => [784, 659, 523, 659].forEach((f, i) => not(f, i * .22, .5, 'sine', .1)),
    dau: () => not(120, 0, .25, 'square', .2, 45), thang: () => [523, 659, 784, 1047].forEach((f, i) => not(f, i * .12, .3, 'triangle', .13)), qua: () => [880, 1109, 1319, 1760].forEach((f, i) => not(f, i * .08, .35, 'sine', .1)),
    // doi bai (bo trong = giu bai dang choi); chi choi khi bat nhac, tab dang mo
    nen(ten) {
      if (ten) muon = ten; clearInterval(hen);
      if (!cham) return; if (!TD.nhac || document.hidden) { tat(true); return; }
      try {
        const x = ctx(), b = docBai(BAI[muon]); if (!dang || dang.b !== b) { tat(); const kenh = x.createGain(); kenh.gain.setValueAtTime(0, x.currentTime); kenh.gain.linearRampToValueAtTime(1, x.currentTime + 1.2); kenh.connect(ra); kenh.connect(vang); dang = { b, kenh, t0: x.currentTime + .25, vong: 0, i: 0, o: 0 }; }
        hen = setInterval(() => { if (c.state === 'running') xep(); }, 150); xep();
      } catch (e) { /* khong co WebAudio */ }
    },
    // co giong doc: nhac nho lai chung d giay
    nhuong(d) { if (!nho) return; const t = c.currentTime, g = nho.gain; g.cancelScheduledValues(t); g.setTargetAtTime(.22, t, .08); g.setTargetAtTime(1, t + d, .5); },
    do: () => ({ c, dang, nho, BAI, docBai, day, xep })
  };
  document.addEventListener('visibilitychange', () => A.nen());
  ['click', 'touchend', 'keydown'].forEach(e => document.addEventListener(e, () => { if (!cham) { cham = true; A.nen(); } else if (c && c.state !== 'running' && !document.hidden) c.resume(); }, { capture: true, passive: true }));
  return A;
})();
