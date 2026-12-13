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

  $('soTach').addEventListener('click', function () {
    var moi = ShLoi.tach($('soLoiThoai').value), nut = this, loi = ShLoi.kiem(moi);
    if (loi) { bao(loi, true); return; }
    var daKhop = ShLoi.ganMoc(moi, bai.moc);
    nut.disabled = true;
    goi('/api/admin/shadowing/phien', { cau: moi.map(function (c) { return c.zh; }) }).then(function (d) {
      var kq = ShLoi.dung(moi, d.cau, bai.cau, $('soLoiViet').value), khop = kq.khop, gio = kq.thieu === 0;
      bai.cau = kq.cau; dang = 0; sua = true; moMay(); veCau();
      bao('Đã tách ' + bai.cau.length + ' câu' + (khop ? ', ghép ' + khop + ' câu tiếng Việt' : '') + '. ' + (!(bai.vid || bai.mp4) ? 'Cô dán link YouTube ở mục 1 để lấy mốc giờ.' : gio ? (daKhop ? 'Đã tự gắn mốc giờ theo video. ' : 'Mốc giờ đã đủ. ') + 'Cô nghe thử vài câu ở mục 3 rồi bấm Lưu bài.' : daKhop ? 'Còn ' + kq.thieu + ' câu chưa có mốc giờ, cô lấy ở mục 3 nhé.' : 'Cô lấy mốc giờ ở mục 3 rồi bấm Lưu bài.'));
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
  window.__so = { tach: ShLoi.tach, ganMoc: ShLoi.ganMoc, tachViet: ShLoi.tachViet, datMay: function (m) { may = m; }, bai: function () { return bai; }, dang: function () { return dang; } }; // cho kiem thu
})();
