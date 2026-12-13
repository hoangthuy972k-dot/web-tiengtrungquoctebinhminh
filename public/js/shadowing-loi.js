/* Đọc lời cô dán vào (dùng chung: /shadowing-soan và ô dán ngay trên trang bài hát): tách câu, tự gắn mốc giờ, ghép nghĩa Việt. */
window.ShLoi = (function () {
  'use strict';
  var HAN = /[㐀-鿿豈-﫿]/;
  function lam1(x) { return Math.round(x * 10) / 10; }

  // Nhận 4 kiểu dán: mỗi câu một dòng · bản chép lời YouTube (dòng giờ "1:05" rồi dòng chữ) · file .srt · lời nhạc .lrc
  function docGio(s) { return s.replace(',', '.').split(':').map(Number).reduce(function (a, x) { return a * 60 + x; }, 0); }
  var GHI_TEN = /^(作?词|作?詞|作?曲|编曲|編曲|演唱|歌手|制作|词曲|原唱)[^，。]{0,8}[:：]/;
  // dong pinyin: dau thanh kieu ǎ ǐ ā, khong co chu rieng cua tieng Viet
  function laPinyin(d) { return /[āēīōūǖǎěǐǒǔǚǘǜ]/i.test(d) && !/[ăâđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệịỉọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(d); }
  /* Video co san moc gio (bai.moc = [[so chu Han, tu, den], ...], chi co con so): loi dan vao khong kem gio
     thi so so chu tung dong de gan. Quy hoach dong nen thieu / thua vai dong van khop phan con lai. */
  function soHan(z) { return Array.from(z).filter(function (x) { return HAN.test(x); }).length; }
  function ganMoc(ds, moc) {
    if (!moc || !ds.length || ds.some(function (c) { return c.s != null; })) return 0;
    var n = ds.length, k = moc.length, bo = 6, f = [], i, j;
    for (i = 0; i <= n; i++) { f.push([]); for (j = 0; j <= k; j++) f[i].push(i ? j ? 0 : i * bo : j * bo); }
    function lech(a, b) { var x = Math.abs(soHan(ds[a].zh) - moc[b][0]); return x ? x * 2 + 1 : 0; }
    for (i = 1; i <= n; i++) for (j = 1; j <= k; j++) f[i][j] = Math.min(f[i - 1][j - 1] + lech(i - 1, j - 1), f[i - 1][j] + bo, f[i][j - 1] + bo);
    var cap = [], dung = 0;
    for (i = n, j = k; i && j;) {
      if (f[i][j] === f[i - 1][j - 1] + lech(i - 1, j - 1)) { cap.push([i - 1, j - 1]); if (!lech(i - 1, j - 1)) dung++; i--; j--; }
      else if (f[i][j] === f[i - 1][j] + bo) i--; else j--;
    }
    if (dung < n * 0.7) return 0; // loi khac ban nay: khong doan
    cap.forEach(function (c) { ds[c[0]].s = moc[c[1]][1]; ds[c[0]].e = moc[c[1]][2]; });
    return cap.length;
  }
  function tachLrc(txt) {
    var moc = [];
    txt.split('\n').forEach(function (d) {
      var g = [], m, re = /^\s*\[(\d{1,3}:\d{2}(?:[.:]\d{1,3})?)\]/;
      while ((m = d.match(re))) { g.push(docGio(m[1].replace(/^(\d+:\d+):/, '$1.'))); d = d.slice(m[0].length); }
      d = d.replace(/<\d+:\d+(\.\d+)?>/g, '').trim();
      g.forEach(function (s) { moc.push({ s: s, d: d }); });
    });
    moc.sort(function (a, b) { return a.s - b.s; });
    var ra = [];
    moc.forEach(function (x, i) {
      var truoc = ra[ra.length - 1], n = moc[i + 1];
      if (!HAN.test(x.d)) { if (truoc && Math.abs(truoc.s - x.s) < 0.05 && x.d) truoc.vi = x.d; else if (truoc && truoc._i === i - 1) truoc.e = x.s; return; }
      if (GHI_TEN.test(x.d)) return; // dong ghi ten nguoi sang tac
      while (n && n.s - x.s < 0.05) n = moc[moc.indexOf(n) + 1];
      var k = x.d.indexOf('|');
      ra.push({ zh: (k < 0 ? x.d : x.d.slice(0, k)).trim(), vi: k < 0 ? '' : x.d.slice(k + 1).trim(), s: x.s, e: Math.min(n ? n.s : x.s + 5, x.s + 12), _i: i });
    });
    ra.forEach(function (c) { delete c._i; });
    return ra;
  }
  function tach(txt) {
    if (/^\s*\[\d{1,3}:\d{2}([.:]\d{1,3})?\]/m.test(txt)) return tachLrc(txt.replace(/\r/g, ''));
    var ra = [], cho = null, pinyin = false;
    txt.replace(/\r/g, '').split('\n').forEach(function (d) {
      d = d.replace(/<[^>]+>/g, '').trim(); if (!d) return;
      if (/^[^\p{L}\d]*(lyrics?|lời bài hát|歌词)[^\p{L}\d]*$/iu.test(d)) { ra = []; cho = null; return; } // phan truoc chu "Lyrics" la loi gioi thieu
      if (/^[^\p{L}\d]*pinyin[^\p{L}\d]*$/iu.test(d)) { pinyin = true; return; }
      if (/https?:\/\//i.test(d) || GHI_TEN.test(d)) return;
      var m = d.match(/^((?:\d+:)?\d{1,2}:\d{2}[,.]\d{1,3})\s*-->\s*((?:\d+:)?\d{1,2}:\d{2}[,.]\d{1,3})/);
      if (m) { cho = { s: docGio(m[1]), e: docGio(m[2]) }; return; }
      m = d.match(/^\(?((?:\d+:)?\d{1,2}:\d{2})\)?(?!\d)\s*(.*)$/);
      if (m) {
        cho = { s: docGio(m[1]) };
        d = m[2].replace(/^(\d+\s*(phút|giây|minutes?|seconds?)[\s,]*)+/i, '').trim();
        if (!d) return;
      }
      if (/^\d+$/.test(d)) return; // so thu tu cua .srt
      if (!HAN.test(d)) {          // dong khong co chu Han: coi la ban dich cua cau ngay truoc
        var cuoi = ra[ra.length - 1];
        if (pinyin || laPinyin(d)) return;
        if (cuoi && !cuoi.vi && /[a-zà-ỹ]/i.test(d) && !/^\d+\s*(phút|giây|minutes?|seconds?)/i.test(d)) cuoi.vi = d;
        return;
      }
      var i = d.indexOf('|'), c = { zh: (i < 0 ? d : d.slice(0, i)).trim(), vi: i < 0 ? '' : d.slice(i + 1).trim() };
      if (cho) { c.s = cho.s; c.e = cho.e; cho = null; }
      ra.push(c);
    });
    return ra;
  }
  function tachViet(txt) {
    var ra = [], cho = null;
    txt.replace(/\r/g, '').split('\n').forEach(function (d) {
      d = d.replace(/<[^>]+>/g, '').trim(); if (!d) return;
      var m = d.match(/^((?:\d+:)?\d{1,2}:\d{2}[,.]\d{1,3})\s*-->/) || d.match(/^[[(]?((?:\d+:)?\d{1,3}:\d{2}(?:[.,]\d{1,3})?)[\])]?(?!\d)\s*(.*)$/);
      if (m) { cho = docGio(m[1]); d = (m[2] || '').trim(); }
      d = d.replace(/^(\d+\s*(phút|giây|minutes?|seconds?)[\s,]*)+/i, '').trim();
      if (!d || /^\d+$/.test(d)) return;
      if (cho == null && ra.length && ra[ra.length - 1].s != null) { ra[ra.length - 1].t += ' ' + d; return; } // cau xuong dong
      ra.push({ s: cho, t: d }); cho = null;
    });
    return ra;
  }
  function ghepViet(cau, viet) { // -> so cau ghep duoc
    var n = 0;
    if (!viet.length) return 0;
    if (viet.every(function (v) { return v.s != null; }) && cau.some(function (c) { return c.s > 0; })) {
      var gom = {};
      viet.forEach(function (v) { // cau co dau gan nhat, lech toi da 2 giay; khong thi cau dang chua moc do
        var tot = -1, xa = 99;
        cau.forEach(function (c, i) { var x = Math.abs(c.s - v.s); if (x < xa) { xa = x; tot = i; } });
        if (xa > 2) { tot = -1; cau.forEach(function (c, i) { if (c.s <= v.s && v.s < c.e) tot = i; }); }
        if (tot >= 0) (gom[tot] || (gom[tot] = [])).push(v.t);
      });
      Object.keys(gom).forEach(function (i) { cau[i].vi = gom[i].join(' '); n++; });
    } else cau.forEach(function (c, i) { if (viet[i]) { c.vi = viet[i].t; n++; } });
    return n;
  }
  function kiem(ds) { // -> cau bao loi, '' la dung duoc
    if (!ds.length) return 'Chưa thấy câu tiếng Trung nào trong ô lời.';
    if (ds.length > 200) return 'Bài dài quá 200 câu. Cô cắt bớt giúp nhé.';
    var dai = ds.findIndex(function (c) { return Array.from(c.zh).length > 80; });
    return dai >= 0 ? 'Câu ' + (dai + 1) + ' dài quá 80 chữ. Cô tách thành hai dòng giúp nhé.' : '';
  }
  // moi: cau vua tach · phien: pinyin + Han Viet may chu tra ve · cauCu: cau dang co (giu phan co da sua) · viet: chu trong o loi Viet
  function dung(moi, phien, cauCu, viet) {
    var cu = {}; cauCu.forEach(function (c) { (cu[c.zh] || (cu[c.zh] = [])).push(c); });
    var cau = moi.map(function (c, i) {
      var t = (cu[c.zh] || []).shift(), coGio = c.s != null;
      return {
        zh: c.zh, vi: c.vi || (t && t.vi) || '', py: t ? t.py : phien[i].py, hv: t ? t.hv : phien[i].hv,
        s: coGio ? c.s : t ? t.s : 0, e: coGio ? c.e || 0 : t ? t.e : 0,
      };
    });
    cau.forEach(function (c, i) { // ban chep loi YouTube chi co gio bat dau: het cau = dau cau sau
      var n = cau[i + 1];
      if (c.e > c.s) return;
      if (n && n.s > c.s) c.e = lam1(Math.min(n.s, c.s + Math.max(5, Array.from(c.zh).length * 0.9))); else if (!n && c.s) c.e = c.s + 4; // nhac dao dai: khong keo cau toi tan cau sau
    });
    return { khop: ghepViet(cau, tachViet(viet)), cau: cau, thieu: cau.filter(function (c) { return !(c.e > c.s); }).length };
  }
  return { tach: tach, tachViet: tachViet, ganMoc: ganMoc, kiem: kiem, dung: dung };
})();
