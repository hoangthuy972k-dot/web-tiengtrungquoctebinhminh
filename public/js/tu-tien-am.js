/* Am thanh cua Tu tien Han ngu (/tu-tien) — tong hop bang Web Audio, khong dung file am thanh.
   Nhac cu: dan tranh (gay), chuong, cong, mo go, trong, sam set; thang ngu cung C D E G A.
   window.TTAm = { tieng(k, o), datBat(b), gioBat(), gioTat() }
   k: cham | the | goi | mo | dung (o.chuoi: so cau dung lien tiep) | sai | tang | vm | ket
      | kiepchao | kiepbd | set | chan | vo | tich | hetgio | dotpha | thua */
(function () {
  'use strict';
  var C = null, RA = null, BAT = true, ON = null, GIO = null;

  function ctx() {
    if (!BAT) return null;
    try {
      if (!C) {
        C = new (window.AudioContext || window.webkitAudioContext)();
        var nen = C.createDynamicsCompressor();
        nen.threshold.value = -16; nen.ratio.value = 6; nen.attack.value = 0.004; nen.release.value = 0.2;
        RA = C.createGain(); RA.gain.value = 0.85;
        RA.connect(nen); nen.connect(C.destination);
      }
      if (C.state === 'suspended') C.resume();
      return C;
    } catch (e) { return null; }
  }
  // on trang dung chung (2 giay)
  function onTrang() {
    if (ON) return ON;
    var n = C.sampleRate * 2, b = C.createBuffer(1, n, C.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    ON = b;
    return b;
  }
  var NC = [261.63, 293.66, 329.63, 392.0, 440.0];
  function bac(n) { var o = Math.floor(n / 5), i = ((n % 5) + 5) % 5; return NC[i] * Math.pow(2, o); }

  function duong(to, t, len, xuong, dich) { // bao bien do: len nhanh, tat dan
    var g = C.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(to, t + len);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len + xuong);
    g.connect(dich || RA);
    return g;
  }
  // day dan tranh: tam giac + boi am, hoi truot cao do, loc thong thap khep dan
  function gay(f, t0, to, dai) {
    var t = C.currentTime + (t0 || 0); dai = dai || 0.9; to = to || 0.16;
    var loc = C.createBiquadFilter(); loc.type = 'lowpass'; loc.Q.value = 1.2;
    loc.frequency.setValueAtTime(Math.min(9000, f * 7), t);
    loc.frequency.exponentialRampToValueAtTime(Math.max(500, f * 1.6), t + dai * 0.7);
    var g = duong(to, t, 0.006, dai); loc.connect(g);
    [[1, 'triangle', 1], [2, 'sine', 0.35], [3, 'sine', 0.12]].forEach(function (x) {
      var o = C.createOscillator(), gg = C.createGain();
      o.type = x[1]; gg.gain.value = x[2];
      o.frequency.setValueAtTime(f * x[0] * 1.014, t);
      o.frequency.exponentialRampToValueAtTime(f * x[0], t + 0.07);
      o.connect(gg); gg.connect(loc); o.start(t); o.stop(t + dai + 0.1);
    });
  }
  function chuong(f, t0, to, dai) {
    var t = C.currentTime + (t0 || 0); dai = dai || 1.2; to = to || 0.07;
    [[1, 1], [2.76, 0.42], [5.4, 0.2]].forEach(function (x) {
      var o = C.createOscillator(), g = duong(to * x[1], t, 0.004, dai / (0.6 + x[0] * 0.4));
      o.type = 'sine'; o.frequency.value = f * x[0];
      o.connect(g); o.start(t); o.stop(t + dai + 0.1);
    });
  }
  function cong(t0, to, dai) {
    var t = C.currentTime + (t0 || 0); to = to || 0.2; dai = dai || 3;
    [[98, 1], [147.4, 0.6], [196.6, 0.45], [262.3, 0.3], [331, 0.16]].forEach(function (x, i) {
      var o = C.createOscillator(), g = duong(to * x[1], t, 0.012, dai / (1 + i * 0.25));
      o.type = 'sine';
      o.frequency.setValueAtTime(x[0] * 1.02, t);
      o.frequency.exponentialRampToValueAtTime(x[0], t + 0.5);
      o.connect(g); o.start(t); o.stop(t + dai + 0.2);
    });
    on(t0, 0.5, 'bandpass', 900, 300, to * 0.5, 0.8);
  }
  function mo(f, t0, to) {
    var t = C.currentTime + (t0 || 0); to = to || 0.1;
    var o = C.createOscillator(), g = duong(to, t, 0.002, 0.07);
    o.type = 'sine';
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 0.62, t + 0.05);
    o.connect(g); o.start(t); o.stop(t + 0.12);
  }
  function trong(t0, to) {
    var t = C.currentTime + (t0 || 0); to = to || 0.5;
    var o = C.createOscillator(), g = duong(to, t, 0.004, 0.4);
    o.type = 'sine';
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.2);
    o.connect(g); o.start(t); o.stop(t + 0.5);
    on(t0, 0.09, 'lowpass', 900, 300, to * 0.5, 0.7);
  }
  // 1 loat on qua bo loc truot tan so
  function on(t0, dai, kieu, f0, f1, to, q) {
    var t = C.currentTime + (t0 || 0);
    var s = C.createBufferSource(), loc = C.createBiquadFilter(), g = duong(to || 0.2, t, 0.008, dai);
    s.buffer = onTrang(); s.loop = true;
    loc.type = kieu || 'lowpass'; loc.Q.value = q || 0.7;
    loc.frequency.setValueAtTime(f0, t);
    loc.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dai);
    s.connect(loc); loc.connect(g);
    s.start(t, Math.random() * 1.5); s.stop(t + dai + 0.1);
  }
  function sam(t0, to, xa) { // xa = sam tu xa: chi co tieng i am
    to = to || 0.5;
    if (!xa) { on(t0, 0.09, 'highpass', 2400, 900, to * 0.8, 0.5); on((t0 || 0) + 0.05, 0.22, 'bandpass', 1500, 300, to * 0.7, 0.8); }
    on((t0 || 0) + (xa ? 0 : 0.08), 1.5, 'lowpass', 380, 60, to, 0.6);
    on((t0 || 0) + 0.45, 1.3, 'lowpass', 220, 50, to * 0.6, 0.6);
  }
  function lapLanh(t0, n, to) {
    for (var i = 0; i < n; i++) chuong(bac(15 + Math.floor(Math.random() * 8)), (t0 || 0) + i * 0.07 + Math.random() * 0.04, to || 0.03, 0.7);
  }
  function luot(tu, den, t0, cach, to) { // vuot day dan tranh
    var buoc = den >= tu ? 1 : -1, i = 0;
    for (var b = tu; b !== den + buoc; b += buoc, i++) gay(bac(b), (t0 || 0) + i * (cach || 0.06), to || 0.11, 0.8);
  }

  function tieng(k, o) {
    if (!ctx()) return;
    o = o || {};
    try {
      if (k === 'cham') mo(820, 0, 0.07);
      else if (k === 'the') mo(1250, 0, 0.05);
      else if (k === 'goi') { chuong(bac(14), 0, 0.05, 0.7); chuong(bac(17), 0.09, 0.04, 0.7); }
      else if (k === 'mo') { luot(0, 7, 0, 0.055, 0.1); chuong(bac(12), 0.42, 0.05, 1.2); }
      else if (k === 'dung') {
        var c = Math.max(0, Math.min(8, (o.chuoi || 1) - 1)); // dung lien tiep thi len cao dan
        gay(bac(5 + c), 0, 0.17, 0.7); gay(bac(7 + c), 0.085, 0.17, 0.9); chuong(bac(12 + c), 0.1, 0.035, 0.8);
      }
      else if (k === 'sai') { gay(bac(-3), 0, 0.2, 0.5); gay(bac(-3) * 0.944, 0.02, 0.16, 0.5); mo(260, 0.02, 0.14); }
      else if (k === 'tang') { [5, 7, 9, 10].forEach(function (b, i) { gay(bac(b), i * 0.085, 0.16, 0.9); }); chuong(bac(15), 0.36, 0.07, 1.4); lapLanh(0.4, 4, 0.02); }
      else if (k === 'vm') { cong(0, 0.2, 2.8); luot(0, 12, 0.12, 0.05, 0.1); chuong(bac(15), 0.85, 0.07, 1.8); chuong(bac(17), 0.98, 0.06, 1.8); lapLanh(0.9, 9, 0.022); }
      else if (k === 'ket') { gay(bac(5), 0, 0.14, 0.9); gay(bac(7), 0.13, 0.14, 0.9); gay(bac(10), 0.26, 0.15, 1.3); }
      else if (k === 'kiepchao') { sam(0, 0.32, true); cong(0.25, 0.07, 2.4); }
      else if (k === 'kiepbd') { trong(0, 0.5); trong(0.26, 0.5); trong(0.46, 0.55); trong(0.6, 0.6); sam(0.7, 0.5); }
      else if (k === 'set') sam(0, 0.55);
      else if (k === 'chan') { chuong(bac(17), 0, 0.09, 1.1); chuong(bac(19), 0.05, 0.06, 1.1); lapLanh(0.06, 6, 0.022); on(0, 0.3, 'bandpass', 2600, 5200, 0.06, 2); }
      else if (k === 'vo') { on(0, 0.32, 'highpass', 3200, 1400, 0.26, 0.6); trong(0.02, 0.55); [8, 6, 4, 2].forEach(function (b, i) { chuong(bac(b + 5) * 1.03, 0.04 + i * 0.05, 0.035, 0.45); }); }
      else if (k === 'tich') mo(o.gap ? 1500 : 1050, 0, o.gap ? 0.1 : 0.07);
      else if (k === 'hetgio') { mo(300, 0, 0.16); mo(230, 0.14, 0.16); gay(bac(-5), 0.05, 0.16, 0.6); }
      else if (k === 'dotpha') {
        cong(0, 0.24, 3.6); trong(0, 0.5); trong(0.2, 0.4);
        luot(0, 14, 0.2, 0.05, 0.11);
        [10, 12, 14, 17].forEach(function (b, i) { chuong(bac(b), 1.05 + i * 0.09, 0.06, 2.4); });
        lapLanh(1.1, 14, 0.022);
        [10, 12, 15].forEach(function (b, i) { gay(bac(b), 1.9 + i * 0.16, 0.15, 1.6); });
      }
      else if (k === 'thua') { [7, 5, 4, 2, 0].forEach(function (b, i) { gay(bac(b - 5), i * 0.2, 0.15, 1); }); cong(0.9, 0.09, 2.2); }
    } catch (e) { /* may khong phat duoc am thanh */ }
  }

  /* tieng gio + sam xa trong luc do kiep */
  function gioBat() {
    if (GIO || !ctx()) return;
    try {
      var s = C.createBufferSource(), loc = C.createBiquadFilter(), g = C.createGain(), lfo = C.createOscillator(), lg = C.createGain();
      s.buffer = onTrang(); s.loop = true;
      loc.type = 'bandpass'; loc.frequency.value = 420; loc.Q.value = 0.5;
      lfo.frequency.value = 0.13; lg.gain.value = 190; lfo.connect(lg); lg.connect(loc.frequency);
      g.gain.setValueAtTime(0.0001, C.currentTime);
      g.gain.exponentialRampToValueAtTime(0.055, C.currentTime + 1.5);
      s.connect(loc); loc.connect(g); g.connect(RA);
      s.start(); lfo.start();
      GIO = { s: s, lfo: lfo, g: g, hen: null };
      (function samXa() {
        if (!GIO) return;
        GIO.hen = setTimeout(function () { if (GIO && BAT) { try { sam(0, 0.16, true); } catch (e) { /* bo qua */ } } samXa(); }, 6000 + Math.random() * 6000);
      })();
    } catch (e) { GIO = null; }
  }
  function gioTat() {
    var x = GIO;
    if (!x) return;
    GIO = null;
    clearTimeout(x.hen);
    try {
      x.g.gain.cancelScheduledValues(C.currentTime);
      x.g.gain.setValueAtTime(Math.max(0.0001, x.g.gain.value), C.currentTime);
      x.g.gain.exponentialRampToValueAtTime(0.0001, C.currentTime + 0.6);
      x.s.stop(C.currentTime + 0.7); x.lfo.stop(C.currentTime + 0.7);
    } catch (e) { /* bo qua */ }
  }
  function datBat(b) { BAT = !!b; if (!BAT) gioTat(); }

  window.TTAm = { tieng: tieng, datBat: datBat, gioBat: gioBat, gioTat: gioTat };
})();
