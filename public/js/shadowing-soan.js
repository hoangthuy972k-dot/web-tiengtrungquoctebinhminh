/* Trang /shadowing-soan (cô giáo): dán link YouTube + lời thoại -> tự điền pinyin, Hán Việt -> bấm mốc giờ -> lưu. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var KHOA = 'hyv_admin_pw', HAN = /[㐀-鿿豈-﫿]/;
  var bai = null, may = null, dang = 0, dsBai = [], sua = false;
  var lam1 = function (x) { return Math.round(x * 10) / 10; };

  function goi(url, body) {
    var h = { 'Content-Type': 'application/json', 'X-Admin-Password': sessionStorage.getItem(KHOA) || '' };
    return fetch(url, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h })
      .catch(function () { throw new Error('Mất kết nối mạng. Cô kiểm tra mạng rồi bấm lại nhé.'); })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (r.status === 401) {
            sessionStorage.removeItem(KHOA);
            // dang soan do: giu nguyen man soan (khong mat bai), chi bao loi
            if (!sua) hien('soCua');
            throw new Error((d.error || 'Sai mật khẩu quản trị.') + (sua ? ' Cô mở trang này ở tab mới để đăng nhập lại, rồi quay về đây bấm Lưu.' : ''));
          }
          if (!r.ok) throw new Error(d.error || 'Lỗi máy chủ (' + r.status + ').');
          return d;
        });
      });
  }
  function hien(id) { ['soCua', 'soDs', 'soSua'].forEach(function (k) { $(k).hidden = k !== id; }); window.scrollTo(0, 0); }
  function bao(chu, loi) {
    var b = $('soBao'); b.hidden = !chu; b.textContent = chu || ''; b.classList.toggle('loi', !!loi);
    if (chu) b.scrollIntoView({ block: 'nearest' });
  }

  /* ---------- danh sách ---------- */
  function taiDs() {
    return goi('/api/admin/shadowing').then(function (d) {
      try { localStorage.setItem('hyv_shadowing_co', '1'); } catch (e) { /* rieng tu */ } // may cua co: trang hoc hien nut "Them loi"
      dsBai = d.bai; hien('soDs');
      $('soDsBai').innerHTML = dsBai.map(function (b, i) {
        var phu = [b.cap, b.cau.length ? b.cau.length + ' câu' : 'chưa có lời từng câu'];
        if (b.an) phu.push('đang ẩn');
        if (b.san) phu.push('bài có sẵn');
        return '<li><span class="so-ds-chu"><b lang="zh">' + esc(b.zh) + '</b> ' + esc(b.vi) + '<small>' + esc(phu.join(' · ')) + '</small></span>' +
          '<button type="button" class="sh-nut" data-sua="' + i + '">Sửa</button>' +
          (b.san ? '' : '<button type="button" class="sh-nut" data-xoa="' + i + '">' + (b.goc ? 'Về bản gốc' : 'Xoá') + '</button>') + '</li>';
      }).join('');
    });
  }
  $('soDsBai').addEventListener('click', function (e) {
    var s = e.target.closest('[data-sua]'), x = e.target.closest('[data-xoa]');
    if (s) mo(JSON.parse(JSON.stringify(dsBai[+s.getAttribute('data-sua')])));
    if (x) {
      var b = dsBai[+x.getAttribute('data-xoa')];
      if (!confirm(b.goc ? 'Bỏ phần cô đã sửa và dùng lại bản gốc của bài “' + b.zh + '”?' : 'Xoá hẳn bài “' + b.zh + '”? Không lấy lại được.')) return;
      goi('/api/admin/shadowing/xoa', { id: b.id }).then(taiDs).catch(function (er) { alert(er.message); });
    }
  });
  $('soMoi').addEventListener('click', function () { mo({ loai: 'truyen', cap: 'HSK 2', cau: [] }); });
  $('soVe').addEventListener('click', function () {
    if (sua && !confirm('Bài chưa lưu. Cô vẫn muốn rời trang này?')) return;
    sua = false; tatMay(); taiDs().catch(function () { /* da ve cua */ });
  });
  window.addEventListener('beforeunload', function (e) { if (sua) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- sửa bài ---------- */
  function tatMay() { if (may) may.huy(); may = null; }
  function mo(b) {
    bai = b; dang = 0; sua = false; bao('');
    $('soTen').textContent = b.zh || 'Bài mới';
    $('soLink').value = b.vid ? 'https://www.youtube.com/watch?v=' + b.vid : b.mp4 || '';
    $('soZh').value = b.zh || ''; $('soVi').value = b.vi || ''; $('soLoai').value = b.loai;
    $('soCap').value = b.cap || ''; $('soGhi').value = b.ghi || ''; $('soAn').checked = !!b.an;
    $('soLoiThoai').value = b.cau.map(function (c) { return c.zh + (c.vi ? ' | ' + c.vi : ''); }).join('\n');
    $('soLoiViet').value = '';
    hien('soSua'); moMay(); veCau();
  }
  // /shadowing-soan#sua=<ma>: mo thang bai do (nut "Them loi" o trang hoc)
  function moTheoDiaChi() {
    var m = location.hash.match(/^#sua=([\w-]+)$/), b = m && dsBai.find(function (x) { return x.id === m[1]; });
    if (!b) return;
    history.replaceState(null, '', location.pathname);
    mo(JSON.parse(JSON.stringify(b)));
    if (!b.cau.length) { bao('Cô dán lời vào mục 2, web tự tách câu, điền pinyin, Hán Việt' + (b.moc ? ' và gắn mốc giờ.' : '.')); $('soLoiThoai').scrollIntoView({ block: 'center' }); $('soLoiThoai').focus({ preventScroll: true }); }
  }
  function maVideo(s) {
    s = String(s).trim();
    var m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/) || s.match(/^([\w-]{11})$/);
    return m ? m[1] : '';
  }
  function moMay() {
    tatMay();
    var co = !!(bai.vid || bai.mp4) && bai.cau.length > 0;
    $('soBuoc3').hidden = !co;
    if (co) may = ShMay.tao($('soVideo'), bai, { loi: function (c) { bao(c, true); } });
  }
  $('soLink').addEventListener('change', function () {
    var go = this.value.trim(), v = maVideo(go); sua = true;
    if (!v) {
      if (/\.mp4$/i.test(go)) { delete bai.vid; bai.mp4 = go.replace(/^.*\/audio\//, ''); moMay(); return; }
      bao('Link YouTube chưa đúng. Cô chép lại link trên thanh địa chỉ nhé.', true); return;
    }
    if (v !== bai.vid) { bai.vid = v; delete bai.moc; delete bai.mp4; delete bai.phep; delete bai.tu; bai.kenh = ''; }
    moMay();
    goi('/api/admin/shadowing/yt/' + v).then(function (d) {
      if (!d.ok) { bao(d.loi, true); return; }
      bai.kenh = d.kenh; bao(d.ten ? 'Đã nhận video: ' + d.ten : 'Đã nhận link video.');
    }).catch(function (e) { bao(e.message, true); });
  });

  // Nhận 4 kiểu dán: mỗi câu một dòng · bản chép lời YouTube (dòng giờ "1:05" rồi dòng chữ) · file .srt · lời nhạc .lrc
  function docGio(s) { return s.replace(',', '.').split(':').map(Number).reduce(function (a, x) { return a * 60 + x; }, 0); }
  var GHI_TEN = /^(作?词|作?詞|作?曲|编曲|編曲|演唱|歌手|制作|词曲|原唱)[^，。]{0,8}[:：]/;
  // dong pinyin: dau thanh kieu ǎ ǐ ā, khong co chu rieng cua tieng Viet
  function laPinyin(d) { return /[āēīōūǖǎěǐǒǔǚǘǜ]/i.test(d) && !/[ăâđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệịỉọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(d); }
  /* Video co san moc gio (bai.moc = [[so chu Han, tu, den], ...], chi co con so): loi dan vao khong kem gio
     thi so so chu tung dong de gan. Quy hoach dong nen thieu / thua vai dong van khop phan con lai. */
  function soHan(z) { return Array.from(z).filter(function (x) { return HAN.test(x); }).length; }
  function ganMoc(ds, moc) {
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
  $('soTach').addEventListener('click', function () {
    var moi = tach($('soLoiThoai').value), nut = this;
    if (!moi.length) { bao('Chưa thấy câu tiếng Trung nào trong ô lời thoại.', true); return; }
    if (moi.length > 200) { bao('Bài dài quá 200 câu. Cô cắt bớt giúp nhé.', true); return; }
    var dai = moi.findIndex(function (c) { return Array.from(c.zh).length > 80; });
    if (dai >= 0) { bao('Câu ' + (dai + 1) + ' dài quá 80 chữ. Cô tách thành hai dòng giúp nhé.', true); return; }
    var daKhop = bai.moc && moi.every(function (c) { return c.s == null; }) ? ganMoc(moi, bai.moc) : 0;
    var cu = {}; bai.cau.forEach(function (c) { (cu[c.zh] || (cu[c.zh] = [])).push(c); });
    nut.disabled = true;
    goi('/api/admin/shadowing/phien', { cau: moi.map(function (c) { return c.zh; }) }).then(function (d) {
      bai.cau = moi.map(function (c, i) {
        var t = (cu[c.zh] || []).shift(), coGio = c.s != null; // cau cu: giu pinyin, moc gio co da sua
        return {
          zh: c.zh, vi: c.vi || (t && t.vi) || '', py: t ? t.py : d.cau[i].py, hv: t ? t.hv : d.cau[i].hv,
          s: coGio ? c.s : t ? t.s : 0, e: coGio ? c.e || 0 : t ? t.e : 0,
        };
      });
      bai.cau.forEach(function (c, i) { // ban chep loi YouTube chi co gio bat dau: het cau = dau cau sau
        var n = bai.cau[i + 1];
        if (c.e > c.s) return;
        if (n && n.s > c.s) c.e = lam1(Math.min(n.s, c.s + Math.max(5, Array.from(c.zh).length * 0.9))); else if (!n && c.s) c.e = c.s + 4; // nhac dao dai: khong keo cau toi tan cau sau
      });
      var viet = tachViet($('soLoiViet').value), khop = ghepViet(bai.cau, viet), gio = bai.cau.every(function (c) { return c.e > c.s; });
      dang = 0; sua = true; moMay(); veCau();
      bao('Đã tách ' + bai.cau.length + ' câu' + (khop ? ', ghép ' + khop + ' câu tiếng Việt' : '') + '. ' + (!(bai.vid || bai.mp4) ? 'Cô dán link YouTube ở mục 1 để lấy mốc giờ.' : gio ? (daKhop ? 'Đã tự gắn mốc giờ theo video. ' : 'Mốc giờ đã đủ. ') + 'Cô nghe thử vài câu ở mục 3 rồi bấm Lưu bài.' : daKhop ? 'Còn ' + bai.cau.filter(function (c) { return !(c.e > c.s); }).length + ' câu chưa có mốc giờ, cô lấy ở mục 3 nhé.' : 'Cô lấy mốc giờ ở mục 3 rồi bấm Lưu bài.'));
    }).catch(function (e) { bao(e.message, true); }).then(function () { nut.disabled = false; });
  });

  // dan xong la tu tach (bai chua co cau nao, hoac dan loi Viet cho bai da tach)
  $('soLoiThoai').addEventListener('paste', function () { if (!bai.cau.length) setTimeout(function () { $('soTach').click(); }, 60); });
  $('soLoiViet').addEventListener('paste', function () { if (bai.cau.length) setTimeout(function () { $('soTach').click(); }, 60); });

  function oChu(c, x, k) {
    function o(loai, ten) { return '<input data-k="' + loai + '" data-n="' + k + '" value="' + esc(c[loai][k]) + '" aria-label="' + ten + ' của ' + x + '"' + (c[loai][k] ? '' : ' class="trong"') + '>'; }
    return '<span><b lang="zh">' + x + '</b>' + o('py', 'Pinyin') + o('hv', 'Hán Việt') + '</span>';
  }
  function veCau() {
    $('soCauDs').innerHTML = bai.cau.map(function (c, i) {
      return '<li data-i="' + i + '"><div class="so-cau-dau"><b>' + (i + 1) + '</b>' +
        '<label class="so-gio">Từ <input type="number" step="0.1" min="0" data-k="s" value="' + lam1(c.s || 0) + '"></label>' +
        '<label class="so-gio">đến <input type="number" step="0.1" min="0" data-k="e" value="' + lam1(c.e || 0) + '"></label>' +
        '<button type="button" class="sh-nut" data-nghe>Nghe câu này</button><button type="button" class="sh-nut" data-tu>Lấy mốc từ câu này</button>' +
        '<button type="button" class="sh-nut so-xoa" data-bo>Bỏ câu</button></div>' +
        '<div class="so-chu">' + Array.from(c.zh).map(function (x, k) { return HAN.test(x) ? oChu(c, x, k) : ''; }).join('') + '</div>' +
        '<input data-k="vi" value="' + esc(c.vi) + '" placeholder="Nghĩa tiếng Việt" aria-label="Nghĩa tiếng Việt câu ' + (i + 1) + '"></li>';
    }).join('');
    veDang();
  }
  function veDang() {
    var c = bai.cau[dang];
    $('soDangSo').textContent = c ? (dang + 1) + '/' + bai.cau.length : 'đã hết câu';
    $('soDangZh').textContent = c ? c.zh : '';
    $('soBam').disabled = !c;
    [].forEach.call($('soCauDs').children, function (n, i) { n.classList.toggle('is-dang', i === dang); });
  }
  function datGio(i, k, v) {
    bai.cau[i][k] = lam1(v); sua = true;
    var o = $('soCauDs').children[i].querySelector('[data-k="' + k + '"]'); if (o) o.value = bai.cau[i][k];
  }
  function bam() {
    var c = bai.cau[dang], truoc = bai.cau[dang - 1];
    if (!may || !c) return;
    var t = Math.max(0, may.luc() - 0.15); // bu phan xa tay
    if (truoc && t <= truoc.s) { bao('Video đang ở trước câu ' + dang + '. Cô cho chạy tới đầu câu ' + (dang + 1) + ' rồi bấm.', true); return; }
    datGio(dang, 's', t);
    if (truoc) datGio(dang - 1, 'e', t - 0.1);
    if (c.e <= t) datGio(dang, 'e', t + 4);
    dang++; veDang();
  }
  $('soBam').addEventListener('click', bam);
  $('soBamHet').addEventListener('click', function () { var i = bai.cau.length - 1; if (may && i >= 0 && may.luc() > bai.cau[i].s) datGio(i, 'e', may.luc()); });
  $('soLui').addEventListener('click', function () {
    if (dang < 1) return;
    dang--; veDang();
    if (may) { may.den(Math.max(0, bai.cau[Math.max(0, dang - 1)].s - 0.5)); may.phat(); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== ' ' || $('soSua').hidden || !may || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test((e.target || {}).tagName)) return;
    e.preventDefault(); bam();
  });

  var henNghe = 0;
  $('soCauDs').addEventListener('click', function (e) {
    var li = e.target.closest('li'); if (!li) return;
    var i = +li.getAttribute('data-i'), c = bai.cau[i];
    if (e.target.closest('[data-nghe]') && may) {
      clearInterval(henNghe); may.den(c.s); may.phat();
      henNghe = setInterval(function () { if (!may || (may.dangPhat() && may.luc() >= c.e)) { clearInterval(henNghe); if (may) may.dung(); } }, 60);
    }
    if (e.target.closest('[data-tu]')) {
      clearInterval(henNghe); dang = i; veDang();
      if (may) { may.den(Math.max(0, (c.s || (i ? bai.cau[i - 1].s : 0)) - 1.5)); may.phat(); }
      $('soVideo').scrollIntoView({ block: 'center' });
    }
    if (e.target.closest('[data-bo]') && confirm('Bỏ câu ' + (i + 1) + '?')) { bai.cau.splice(i, 1); sua = true; if (dang > i) dang--; veCau(); }
  });
  $('soCauDs').addEventListener('input', function (e) {
    var o = e.target, k = o.getAttribute('data-k'); if (!k) return;
    var c = bai.cau[+o.closest('li').getAttribute('data-i')];
    if (k === 's' || k === 'e') c[k] = Number(o.value) || 0;
    else if (k === 'vi') c.vi = o.value;
    else { c[k][+o.getAttribute('data-n')] = o.value.trim(); o.classList.toggle('trong', !o.value.trim()); }
  });
  $('soSua').addEventListener('input', function () { sua = true; });

  $('soLuu').addEventListener('click', function () {
    var nut = this;
    bai.zh = $('soZh').value.trim(); bai.vi = $('soVi').value.trim(); bai.loai = $('soLoai').value;
    bai.cap = $('soCap').value.trim(); bai.ghi = $('soGhi').value.trim(); bai.an = $('soAn').checked ? 1 : 0;
    if (!bai.cau.length && $('soLoiThoai').value.trim() && !confirm('Cô chưa bấm “Tách câu”, nên bài sẽ lưu mà chưa có lời. Vẫn lưu?')) return;
    nut.disabled = true;
    goi('/api/admin/shadowing', { bai: bai }).then(function (d) {
      bai.id = d.id; sua = false; $('soTen').textContent = bai.zh;
      bao(bai.an ? 'Đã lưu. Bài đang ẩn với học sinh.' : 'Đã lưu. Học sinh xem được bài này ở trang Shadowing.');
    }).catch(function (e) { bao(e.message, true); }).then(function () { nut.disabled = false; });
  });

  $('soCua').addEventListener('submit', function (e) {
    e.preventDefault(); sessionStorage.setItem(KHOA, $('soMk').value); $('soMk').value = '';
    taiDs().then(moTheoDiaChi).catch(function (er) { var l = $('soCuaLoi'); l.hidden = false; l.textContent = er.message; });
  });
  if (sessionStorage.getItem(KHOA)) taiDs().then(moTheoDiaChi).catch(function () { /* da hien cua */ }); else hien('soCua');
  window.__so = { tach: tach, ganMoc: ganMoc, tachViet: tachViet, datMay: function (m) { may = m; }, bai: function () { return bai; }, dang: function () { return dang; } }; // cho kiem thu
})();
