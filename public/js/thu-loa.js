// Trang kiem tra loa doc tieng Trung (/thu-loa) — 2026-12-16
(function () {
  var $ = function (id) { return document.getElementById(id); };
  function bao(id, ok, chu) { var e = $(id); e.className = 'kq ' + (ok ? 'ok' : 'hong'); e.textContent = (ok ? '✔ ' : '✘ ') + chu; }
  function cyrb53(str) { var h1 = 0xdeadbeef, h2 = 0x41c6ce57, i, ch; for (i = 0; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); } h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507); h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507); h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909); return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36); }
  var ma = cyrb53('你好'), FILE = '/audio/tts/' + ma.slice(0, 2) + '/' + ma + '.mp3';
  var SS = window.speechSynthesis, PROTO = SS && Object.getPrototypeOf(SS);
  var ls = function (k) { try { return localStorage.getItem(k); } catch (e) { return '?'; } };

  function thongTin() {
    var vs = []; try { vs = SS ? SS.getVoices() : []; } catch (e) { /* bo qua */ }
    var zh = vs.filter(function (v) { return /^(zh|cmn)/i.test(v.lang || ''); });
    var D = window.DocZh || {};
    $('tt').textContent = [
      'Máy: ' + navigator.userAgent,
      'Số giọng đọc: ' + vs.length + ' — giọng Trung: ' + (zh.length ? zh.map(function (v) { return v.name + ' (' + v.lang + ')'; }).join(', ') : 'KHÔNG CÓ'),
      'Đọc bằng file: ' + (D.dungFile ? D.dungFile() : '?') + ' · nghe được: ' + (D.coTheNghe ? D.coTheNghe() : '?'),
      'Dấu không giọng: ' + (ls('hyv_khong_giong') ? new Date(+ls('hyv_khong_giong')).toLocaleString('vi-VN') : 'chưa') + ' · nông trại tắt nghe: ' + (ls('hyv_nt_khong_nghe') ? 'có' : 'không'),
      'File thử: ' + FILE
    ].join('\n');
  }
  thongTin();
  if (SS) try { SS.addEventListener('voiceschanged', thongTin); } catch (e) { /* bo qua */ }

  // 1. giong that cua may (goi thang ham goc tren prototype; doc-zh.js chi va ban cua doi tuong)
  $('b1').onclick = function () {
    if (!SS || !window.SpeechSynthesisUtterance) return bao('k1', false, 'Trình duyệt không có bộ đọc giọng nói.');
    var u = new SpeechSynthesisUtterance('你好'), bd = false;
    u.lang = 'zh-CN'; u.rate = 0.9;
    var vs = SS.getVoices().filter(function (v) { return /^(zh|cmn)/i.test(v.lang || ''); });
    if (vs[0]) u.voice = vs[0];
    u.onstart = function () { bd = true; bao('k1', true, 'Máy đang đọc bằng giọng ' + (vs[0] ? vs[0].name : 'mặc định') + '.'); };
    u.onerror = function (e) { bao('k1', false, 'Giọng điện thoại báo lỗi: ' + (e.error || '?')); };
    $('k1').className = 'kq'; $('k1').textContent = 'Đang thử…';
    try { (SS.speak === PROTO.speak ? SS.speak : PROTO.speak).call(SS, u); } catch (e) { bao('k1', false, 'Lỗi: ' + e.message); }
    setTimeout(function () { if (!bd && !/✘/.test($('k1').textContent)) bao('k1', false, 'Im lặng sau 4 giây — máy không có giọng tiếng Trung.'); }, 4000);
  };
  // 2. file am thanh tao san
  $('b2').onclick = function () {
    var a = new Audio(FILE), xong = false;
    $('k2').className = 'kq'; $('k2').textContent = 'Đang tải file…';
    a.onplaying = function () { xong = true; bao('k2', true, 'Phát file được.'); };
    a.onerror = function () { xong = true; bao('k2', false, 'Không tải được file âm thanh (mạng hoặc máy chủ).'); };
    var p = a.play();
    if (p && p.catch) p.catch(function (e) { xong = true; bao('k2', false, 'Máy chặn phát: ' + (e.name || e.message)); });
    setTimeout(function () { if (!xong) bao('k2', false, 'Sau 8 giây vẫn chưa phát được.'); }, 8000);
  };
  // 3. dung cach web dang doc trong bai (doc-zh.js chon giong may / file)
  $('b3').onclick = function () {
    if (!SS) return bao('k3', false, 'Trình duyệt không có bộ đọc giọng nói.');
    var u = new SpeechSynthesisUtterance('你好'), bd = false;
    u.lang = 'zh-CN';
    u.onstart = function () { bd = true; bao('k3', true, 'Web đọc được' + (window.DocZh && DocZh.dungFile && DocZh.dungFile() ? ' (bằng file).' : ' (bằng giọng máy).')); thongTin(); };
    u.onerror = function (e) { bao('k3', false, 'Web báo lỗi: ' + (e.error || '?')); thongTin(); };
    $('k3').className = 'kq'; $('k3').textContent = 'Đang thử…';
    SS.speak(u);
    setTimeout(function () { if (!bd && !/✘/.test($('k3').textContent)) bao('k3', false, 'Im lặng sau 5 giây.'); thongTin(); }, 5000);
  };
  // 4. ep doc bang file (dau "khong giong" giu 3 ngay, tu gia han khi may van im) + bo dau tat cau nghe cua nong trai
  $('b4').onclick = function () {
    try { localStorage.setItem('hyv_khong_giong', String(Date.now())); localStorage.removeItem('hyv_nt_khong_nghe'); } catch (e) { /* bo qua */ }
    bao('k4', true, 'Đã chuyển sang đọc bằng file. Mở lại bài học / nông trại để nghe.');
    thongTin();
  };
})();
