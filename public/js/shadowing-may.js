/* Trình phát cho trang Shadowing: khung nhúng YouTube (điều khiển bằng postMessage, không nạp script ngoài) hoặc thẻ <video>.
   ShMay.tao(khung, { vid | mp4, tu }, { nhip(t, dangPhat), doi(dangPhat), loi(chu) })
     -> { phat, dung, den(t), tocDo(r), luc(), dangPhat(), huy() } */
(function () {
  'use strict';
  var YT = 'https://www.youtube.com';
  var KHO = '/audio/'; // may chu chuyen sang kho am thanh rieng
  var LOI = { 2: 'Link video chưa đúng.', 5: 'Trình duyệt này chưa phát được video.', 100: 'Video này đã bị gỡ khỏi YouTube.', 101: 'Chủ video không cho phát trên web khác.', 150: 'Chủ video không cho phát trên web khác.', 153: 'YouTube chưa cho phát ở đây. Em tải lại trang giúp nhé.' };

  function may(goi) { // phan chung: noi suy thoi gian + nhip
    var tt = { moc: 0, luc: 0, phat: false, rate: 1 }, hen = 0, m = {};
    m.luc = function () { return tt.phat ? tt.moc + (performance.now() - tt.luc) / 1000 * tt.rate : tt.moc; };
    m.dangPhat = function () { return tt.phat; };
    m._dat = function (t) { tt.moc = t; tt.luc = performance.now(); };
    m._phat = function (b) { if (b === tt.phat) return; tt.moc = m.luc(); tt.luc = performance.now(); tt.phat = b; if (goi.doi) goi.doi(b); };
    m._rate = function (r) { tt.moc = m.luc(); tt.luc = performance.now(); tt.rate = r; };
    hen = setInterval(function () { if (goi.nhip) goi.nhip(m.luc(), tt.phat); }, 70);
    m._het = function () { clearInterval(hen); };
    return m;
  }

  function taoYt(khung, b, goi) {
    var m = may(goi), f = document.createElement('iframe'), san = false, cho = [], bat = 0, dem = 0, tam = 0;
    f.title = 'Video YouTube'; f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.src = YT + '/embed/' + encodeURIComponent(b.vid) + '?enablejsapi=1&playsinline=1&rel=0&hl=vi&origin=' + encodeURIComponent(location.origin) + (b.tu ? '&start=' + Math.floor(b.tu) : '') + (b.cc && !(b.cau || []).length ? '&cc_load_policy=1&cc_lang_pref=' + encodeURIComponent(b.cc) : '');
    function gui(o) { try { f.contentWindow.postMessage(JSON.stringify(o), YT); } catch (e) { /* khung chua san */ } }
    function lenh(ten, ts) { var o = { event: 'command', func: ten, args: ts || [], id: 1, channel: 'widget' }; if (san) gui(o); else cho.push(o); }
    function mo() { if (san) return; san = true; clearInterval(bat); gui({ event: 'command', func: 'addEventListener', args: ['onError'], id: 1, channel: 'widget' }); gui({ event: 'command', func: 'addEventListener', args: ['onStateChange'], id: 1, channel: 'widget' }); cho.splice(0).forEach(gui); if (goi.san) goi.san(); }
    // trang minh da co phu de rieng: tat phu de YouTube tu bat (co kenh bat san tieng A Rap)
    var tatPd = (b.cau || []).length ? 3 : 0;
    var daChay = false, hoan = null; // chua chay lan nao: nhay thang toi giua lam YouTube ket (trinh duyet khong dang nhap) -> cho chay truoc, vao state 1 moi nhay toi 'hoan'
    function trang(s) { if (s === 1 && !daChay) { daChay = true; if (hoan != null) { var t0 = hoan; hoan = null; setTimeout(function () { m.den(t0); }, 60); m._dat(t0); tam = performance.now() + 1500; } } if (s === 1 && !m.dangPhat() && tatPd-- > 0) { lenh('setOption', ['captions', 'track', {}]); lenh('unloadModule', ['captions']); } if (s === 1) m._phat(true); else if (s === 2 || s === 0 || s === 5 || s === 3 || s === -1) m._phat(false); }
    function nghe(e) {
      if (e.source !== f.contentWindow || e.origin !== YT) return;
      var d; try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch (x) { return; }
      if (!d || !d.event) return;
      if (d.event === 'onReady' || d.event === 'initialDelivery' || d.event === 'infoDelivery') mo();
      if (d.event === 'onError') { if (goi.loi) goi.loi(LOI[d.info] || 'Video chưa phát được (mã ' + d.info + ').'); return; }
      if (d.event === 'onStateChange') trang(typeof d.info === 'number' ? d.info : d.info && d.info.playerState);
      var i = d.info; if (!i || typeof i !== 'object') return;
      // vua tua xong: bo qua vai goi tin con mang gio cu
      if (typeof i.currentTime === 'number' && hoan == null && !(performance.now() < tam && Math.abs(i.currentTime - m.luc()) > 1.2)) m._dat(i.currentTime);
      if (typeof i.playbackRate === 'number') m._rate(i.playbackRate);
      if (typeof i.playerState === 'number') trang(i.playerState);
      if (typeof i.duration === 'number' && i.duration) m.dai = i.duration;
    }
    window.addEventListener('message', nghe);
    f.addEventListener('load', function () { clearInterval(bat); dem = 0; bat = setInterval(function () { gui({ event: 'listening', id: 1, channel: 'widget' }); if (++dem > 60) { clearInterval(bat); if (!san && goi.loi) goi.loi('Chưa mở được YouTube. Em kiểm tra mạng rồi tải lại trang nhé.'); } }, 250); });
    khung.textContent = ''; khung.appendChild(f);
    m.phat = function () { lenh('playVideo'); };
    m.dung = function () { lenh('pauseVideo'); m._phat(false); };
    m.den = function (t) { tam = performance.now() + 900; m._dat(t); if (daChay) lenh('seekTo', [t, true]); else hoan = t; };
    m.tocDo = function (r) { lenh('setPlaybackRate', [r]); };
    m.huy = function () { m._het(); clearInterval(bat); window.removeEventListener('message', nghe); khung.textContent = ''; };
    return m;
  }

  function taoMp4(khung, b, goi) {
    var m = may(goi), v = document.createElement('video');
    v.controls = true; v.playsInline = true; v.preload = 'metadata'; v.src = KHO + b.mp4.split('/').map(encodeURIComponent).join('/') + (b.tu ? '#t=' + b.tu : '');
    v.addEventListener('play', function () { m._dat(v.currentTime); m._phat(true); });
    ['pause', 'ended', 'waiting'].forEach(function (k) { v.addEventListener(k, function () { m._dat(v.currentTime); m._phat(false); }); });
    v.addEventListener('playing', function () { m._dat(v.currentTime); m._phat(true); });
    ['timeupdate', 'seeked'].forEach(function (k) { v.addEventListener(k, function () { m._dat(v.currentTime); }); });
    v.addEventListener('ratechange', function () { m._rate(v.playbackRate); });
    v.addEventListener('loadedmetadata', function () { m.dai = v.duration; if (goi.san) goi.san(); });
    v.addEventListener('error', function () { if (goi.loi) goi.loi('Chưa mở được video này.'); });
    khung.textContent = ''; khung.appendChild(v);
    m.phat = function () { var p = v.play(); if (p && p.catch) p.catch(function () { /* can cham vao video */ }); };
    m.dung = function () { v.pause(); };
    m.den = function (t) { v.currentTime = t; m._dat(t); };
    m.tocDo = function (r) { v.playbackRate = r; };
    m.huy = function () { m._het(); v.pause(); v.removeAttribute('src'); v.load(); khung.textContent = ''; };
    return m;
  }

  window.ShMay = { tao: function (khung, b, goi) { return (b.vid ? taoYt : taoMp4)(khung, b, goi || {}); } };
})();
