/* Tach pinyin thanh tung am tiet -> thanh mau + van mau + thanh dieu. Dung chung:
     · trinh duyet: window.TachAm (tro "Nhìn tranh đọc chữ" — tro-nha-doctranh.js)
     · may chu    : require('./public/js/tach-am.js') (cham am — doc-am.js)
     tachTu('diànnǎo', '电脑') -> [{ py:'diàn', dau:'d', van:'iàn', goc:'ian', th:4, han:'电' }, …]  (null neu khong tach duoc)
     tachAm('yuán') -> { dau:'', van:'yuán', goc:'üan', th:2 }  — y/w khong phai thanh mau nen de nguyen ca am tiet. */
(function (root, f) { if (typeof module === 'object' && module.exports) module.exports = f(); else root.TachAm = f(); })(this, function () {
  'use strict';
  var DAU = { 'ā': 'a1', 'á': 'a2', 'ǎ': 'a3', 'à': 'a4', 'ō': 'o1', 'ó': 'o2', 'ǒ': 'o3', 'ò': 'o4', 'ē': 'e1', 'é': 'e2', 'ě': 'e3', 'è': 'e4',
    'ī': 'i1', 'í': 'i2', 'ǐ': 'i3', 'ì': 'i4', 'ū': 'u1', 'ú': 'u2', 'ǔ': 'u3', 'ù': 'u4', 'ǖ': 'ü1', 'ǘ': 'ü2', 'ǚ': 'ü3', 'ǜ': 'ü4' };
  // Van mau viet voi y / w (khong co thanh mau) -> van mau goc
  var YW = { yi: 'i', ya: 'ia', yo: 'io', ye: 'ie', yao: 'iao', you: 'iu', yan: 'ian', yin: 'in', yang: 'iang', ying: 'ing', yong: 'iong', yu: 'ü', yue: 'üe', yuan: 'üan', yun: 'ün',
    wu: 'u', wa: 'ua', wo: 'uo', wai: 'uai', wei: 'ui', wan: 'uan', wen: 'un', wang: 'uang', weng: 'ueng' };
  var MAU = '(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcs])';
  var VAN = '(?:iang|iong|uang|ueng|iao|ian|ing|uai|uan|üan|ang|eng|ong|ia|ie|iu|in|ua|uo|ue|ui|un|üe|ün|ai|ei|ao|ou|an|en|a|o|e|i|u|ü)';
  var AM = new RegExp('^(?:(' + MAU + ')(' + VAN + ')|(y(?:ang|ing|ong|uan|uen|ao|ou|an|in|ue|un|i|a|o|e|u)|w(?:ang|eng|ai|ei|an|en|u|a|o))|(ang|eng|ai|ei|ao|ou|an|en|er|a|o|e))$');

  // 'chuān' -> { t: 'chuan', th: 1 } ; hai dau thanh tro len -> null
  function boDau(s) {
    var t = '', th = 0;
    for (var i = 0; i < s.length; i++) {
      var d = DAU[s.charAt(i)];
      if (d) { if (th) return null; th = +d.charAt(1); t += d.charAt(0); } else t += s.charAt(i);
    }
    return { t: t.replace(/v/g, 'ü'), th: th };
  }
  function chuan(s) { return String(s || '').normalize('NFC').toLowerCase().replace(/ɡ/g, 'g').replace(/ɑ/g, 'a'); }

  function tachAm(py) {
    var s = chuan(py), b = boDau(s);
    if (!b) return null;
    var m = AM.exec(b.t);
    if (!m) {
      // 儿化: huār, wánr
      if (/r$/.test(b.t) && b.t.length > 2) { var k = tachAm(s.slice(0, -1)); if (k) { k.py = s; k.van += 'r'; k.nhi = 1; return k; } }
      return null;
    }
    var goc;
    if (m[3]) goc = YW[m[3]] || m[3];
    else if (m[4]) goc = m[4];
    else {
      goc = m[2];
      if (/^[jqx]$/.test(m[1])) goc = goc.replace(/^u/, 'ü');          // ju = jü
      else if (goc === 'ue') goc = 'üe';                                // nue / lue
      if (goc === 'i' && /^(zh|ch|sh|r|z|c|s)$/.test(m[1])) goc = '-i'; // zhi, si: khong phai i
    }
    var dau = m[1] || '';
    return { py: s, dau: dau, van: s.slice(dau.length), goc: goc, th: b.th };
  }

  // Cat 1 chuoi lien (khong dau cach) thanh dung n am tiet; uu tien am tiet sau bat dau bang phu am (dung luat viet pinyin)
  function cat(s, n) {
    var nho = {};
    function di(i, con) {
      if (i === s.length) return con === 0 ? { d: 0, a: [] } : null;
      if (con <= 0) return null;
      var k = i + '|' + con;
      if (k in nho) return nho[k];
      var tot = null;
      for (var L = Math.min(7, s.length - i); L >= 1; L--) {
        var am = tachAm(s.substr(i, L));
        if (!am) continue;
        var sau = di(i + L, con - 1);
        if (!sau) continue;
        var d = sau.d + (i > 0 && !am.dau && !/^[yw]/.test(am.van) ? 2 : 0) + (am.nhi ? 3 : 0) + (am.th ? 0 : 0.5);
        if (!tot || d < tot.d) tot = { d: d, a: [am].concat(sau.a) };
      }
      return (nho[k] = tot);
    }
    var r = di(0, n);
    return r;
  }

  function tachTu(py, zh) {
    var han = String(zh || '').match(/[㐀-鿿]/g) || [];
    var manh = chuan(py).split(/[\/(（;；,，]/)[0].replace(/[·•\-–.…!?！？。]/g, ' ').split(/[\s'’]+/).filter(Boolean);
    if (!manh.length || !han.length || han.length > 8) return null;
    // moi manh (giua cac dau cach) nhan mot so am tiet, tong = so chu Han (hoac it hon neu co 儿 cuoi am tiet)
    function chia(i, con) {
      if (i === manh.length) return con === 0 ? { d: 0, a: [] } : null;
      var tot = null;
      for (var n = 1; n <= con - (manh.length - i - 1); n++) {
        var r = cat(manh[i], n);
        if (!r) continue;
        var s = chia(i + 1, con - n);
        if (s && (!tot || r.d + s.d < tot.d)) tot = { d: r.d + s.d, a: r.a.concat(s.a) };
      }
      return tot;
    }
    var soNhi = han.filter(function (c, i) { return c === '儿' && i > 0; }).length;
    for (var b = 0; b <= soNhi; b++) {
      var kq = chia(0, han.length - b), j = 0, ok = !!kq;
      for (var i = 0; ok && i < kq.a.length; i++) {
        kq.a[i].han = han[j++];
        if (kq.a[i].nhi) { if (han[j] === '儿') kq.a[i].han += han[j++]; else ok = false; }
      }
      if (ok && j === han.length) return kq.a;
    }
    return null;
  }
  return { tachAm: tachAm, tachTu: tachTu };
});
