/* "📰 Bảng tin lớp" (/bang-tin) — máy chủ: bang-tin.js.
   - Tin tự động từ việc học của các bạn cùng lớp (hoặc Cộng đồng Hi Hán nếu em tự học / chưa đăng nhập).
   - Chỉ thả cảm xúc: 👏 🔥 ❤️ 💪 + 3 lời cổ vũ tiếng Trung. Mỗi tin 1 cảm xúc (bấm lại = bỏ).
   - Ghi lần xem (localStorage hyv_bt_xem) để trang chủ đếm "N tin mới".
   Không phát âm thanh, không gửi thông báo. */
(function () {
  'use strict';
  var DS = document.getElementById('btDs');
  if (!DS) return;
  var THEM = document.getElementById('btThem');
  var HET = document.getElementById('btHet');
  var MOI = document.getElementById('btMoi');
  var EMO = ['vo', 'lua', 'tim', 'co'];
  var LOI = ['jy', 'tb', 'zb'];
  var IC = { chuoi: '🔥', bai: '📘', sao3: '🎮', hang: '🏅', thi: '🎓', bt: '📝', kh: '📚', nhom: '🤝' };
  var S = { tin: {}, thuTu: [], tiep: '', dang: false, cv: null, khach: true, loai: '', nhomNgay: '' };
  var ITEM_VE = 'hyv_bt_xem';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // **dam** -> <b> (sau khi da esc), chu Han -> lang zh
  function dep(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/([\u3400-\u9fff\uff01\uff1f\u3002]+)/g, '<span lang="zh-CN" class="zh">$1</span>');
  }
  function token() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a.token : ''; } catch (e) { return ''; } }
  function linkDangNhap() { return '/?ve=' + encodeURIComponent('/bang-tin') + '#dang-nhap'; }
  function goi(method, url, body) {
    var h = {};
    var t = token();
    if (t) h.Authorization = 'Bearer ' + t;
    if (body) h['Content-Type'] = 'application/json';
    return fetch(url, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined })
      .catch(function () { throw new Error('Mất kết nối mạng — em kiểm tra wifi/4G rồi thử lại nhé.'); })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (!r.ok) { var e = new Error(d.error || 'Có lỗi, em thử lại sau nhé.'); e.status = r.status; throw e; }
          return d;
        });
      });
  }

  /* ───────── thời gian ───────── */
  function ngayVn(ms) { return new Date(ms + 7 * 3600e3).toISOString().slice(0, 10); }
  function luc(ms) {
    var p = Math.max(0, Math.floor((Date.now() - ms) / 60000));
    if (p < 1) return 'vừa xong';
    if (p < 60) return p + ' phút trước';
    var g = Math.floor(p / 60);
    if (g < 24 && ngayVn(ms) === ngayVn(Date.now())) return g + ' giờ trước';
    var n = Math.round((Date.parse(ngayVn(Date.now())) - Date.parse(ngayVn(ms))) / 864e5);
    if (n <= 1) return 'hôm qua';
    return n + ' ngày trước';
  }
  function nhomNgay(ms) {
    var n = Math.round((Date.parse(ngayVn(Date.now())) - Date.parse(ngayVn(ms))) / 864e5);
    if (n <= 0) return 'Hôm nay';
    if (n === 1) return 'Hôm qua';
    if (n < 7) return 'Tuần này';
    return 'Tuần trước';
  }

  /* ───────── vẽ 1 tin ───────── */
  function htmlCv(t) {
    var cv = S.cv || {};
    var nut = EMO.map(function (k) {
      var n = t.cv[k] || 0, chon = t.cua === k;
      return '<button type="button" class="bt-cv' + (chon ? ' is-chon' : '') + '" data-k="' + k + '" aria-pressed="' + chon + '" aria-label="' + esc((cv[k] && cv[k].ten) || k) + (n ? ', ' + n + ' bạn' : '') + '">' +
        '<span class="bt-cv-ic" aria-hidden="true">' + esc(cv[k] ? cv[k].ic : '') + '</span>' + (n ? '<span class="bt-cv-so">' + n + '</span>' : '') + '</button>';
    }).join('');
    var daCoLoi = LOI.filter(function (k) { return t.cv[k]; });
    var tom = daCoLoi.map(function (k) {
      return '<span class="bt-loi-tom' + (t.cua === k ? ' is-chon' : '') + '"><span lang="zh-CN" class="zh">' + esc(cv[k].zh) + '</span> ' + t.cv[k] + '</span>';
    }).join('');
    var chonLoi = LOI.indexOf(t.cua) >= 0;
    var bang = '<div class="bt-loi" hidden>' + LOI.map(function (k) {
      var chon = t.cua === k;
      return '<button type="button" class="bt-loi-nut' + (chon ? ' is-chon' : '') + '" data-k="' + k + '" aria-pressed="' + chon + '">' +
        '<span lang="zh-CN" class="zh">' + esc(cv[k].zh) + '</span><small>' + esc(cv[k].vn) + '</small></button>';
    }).join('') + '</div>';
    return '<div class="bt-thanh" role="group" aria-label="Cổ vũ bạn">' + nut +
      '<button type="button" class="bt-mo-loi' + (chonLoi ? ' is-chon' : '') + '" aria-expanded="false"><span lang="zh-CN" class="zh">加油</span><span class="bt-mui" aria-hidden="true">▾</span></button>' +
      '</div>' + (tom ? '<div class="bt-tom">' + tom + '</div>' : '') + bang;
  }
  function htmlCuaEm(t) {
    var ban = t.tong || 0;
    if (!ban) return '<p class="bt-cua-em">Chưa có ai cổ vũ — các bạn sẽ thấy tin này của em đấy!</p>';
    var cv = S.cv || {};
    var ic = Object.keys(t.cv).filter(function (k) { return t.cv[k]; }).map(function (k) {
      return cv[k] && cv[k].ic ? esc(cv[k].ic) : '<span lang="zh-CN" class="zh">' + esc(cv[k] ? cv[k].zh : '') + '</span>';
    }).join(' ');
    return '<p class="bt-cua-em is-co"><span class="bt-cua-ic">' + ic + '</span> <b>' + ban + ' bạn</b> cổ vũ em</p>';
  }
  function htmlTin(t) {
    var link = t.link ? '<a class="bt-xem" href="' + esc(t.link) + '">' + (t.l === 'bt' || t.l === 'bai' ? 'Học bài này' : t.l === 'sao3' ? 'Chơi ngay' : 'Xem') + ' →</a>' : '';
    var chan = t.la && t.l !== 'nhom' ? htmlCuaEm(t) : t.thaDuoc ? htmlCv(t) : S.khach && t.tong ? '<p class="bt-khach-cv">' + t.tong + ' bạn đã cổ vũ · <a href="' + linkDangNhap() + '">đăng nhập</a> để cổ vũ cùng</p>' : '';
    if (t.l === 'nhom' && t.la) chan = htmlCuaEm(t);
    var chuAv = t.chu && t.chu.length === 1 && /[\u3400-\u9fff]/.test(t.chu) ? '<span lang="zh-CN" class="zh">' + esc(t.chu) + '</span>' : esc(t.chu || '•');
    return '<article class="bt-the loai-' + esc(t.l) + (t.la ? ' is-em' : '') + '" data-id="' + esc(t.id) + '">' +
      '<div class="bt-dau-tin">' +
        '<span class="bt-av" style="--mau:' + esc(t.mau) + '" aria-hidden="true">' + chuAv + '<span class="bt-loai-ic">' + (IC[t.l] || '✨') + '</span></span>' +
        '<div class="bt-noi">' +
          '<p class="bt-cau"><b class="bt-ten">' + esc(t.ten) + '</b> ' + dep(t.tieu) + '</p>' +
          '<p class="bt-luc"><time datetime="' + new Date(t.at).toISOString() + '">' + esc(luc(t.at)) + '</time>' + (t.la ? ' · <span class="bt-cua-em-nhan">tin của em</span>' : '') + '</p>' +
        '</div>' +
      '</div>' +
      (t.phu || link ? '<div class="bt-phu">' + (t.phu ? '<p>' + dep(t.phu) + '</p>' : '') + link + '</div>' : '') +
      chan +
    '</article>';
  }
  function veThem(ds) {
    var html = '';
    ds.forEach(function (t) {
      S.tin[t.id] = t;
      S.thuTu.push(t.id);
      var g = nhomNgay(t.at);
      if (g !== S.nhomNgay) { S.nhomNgay = g; html += '<h2 class="bt-ngay">' + esc(g) + '</h2>'; }
      html += htmlTin(t);
    });
    DS.insertAdjacentHTML('beforeend', html);
  }
  function veLai(id) {
    var el = DS.querySelector('.bt-the[data-id="' + id + '"]');
    if (!el || !S.tin[id]) return;
    var mo = el.querySelector('.bt-loi') && !el.querySelector('.bt-loi').hidden;
    var tmp = document.createElement('div');
    tmp.innerHTML = htmlTin(S.tin[id]);
    var moi = tmp.firstChild;
    el.parentNode.replaceChild(moi, el);
    if (mo) moLoi(moi, true);
    return moi;
  }
  function moLoi(the, mo) {
    var b = the.querySelector('.bt-loi'), n = the.querySelector('.bt-mo-loi');
    if (!b || !n) return;
    b.hidden = !mo;
    n.setAttribute('aria-expanded', mo ? 'true' : 'false');
    the.classList.toggle('is-mo-loi', mo);
  }

  /* ───────── đầu trang ───────── */
  function veDau(d) {
    var nhan = document.getElementById('btNhan'), h1 = document.getElementById('btTieuDe'), hn = document.getElementById('btHomNay');
    if (d.loai === 'lop') {
      nhan.textContent = d.lop && d.lop.ten ? d.lop.ten : 'Lớp của em';
      h1.innerHTML = 'Bảng tin lớp <span lang="zh-CN" class="zh">班级动态</span>';
      var h = d.homNay || {}, tong = Math.max(1, h.tong || 1), hoc = Math.min(h.hoc || 0, tong);
      var cham = '';
      if (tong <= 40) {
        for (var i = 0; i < tong; i++) cham += '<i class="' + (i < hoc ? 'is-hoc' : '') + '"></i>';
        cham = '<span class="bt-cham" aria-hidden="true">' + cham + '</span>';
      }
      hn.innerHTML = 'Hôm nay lớp em: <b>' + hoc + '/' + tong + ' bạn</b> đã học' + (hoc && hoc >= tong ? ' — cả lớp luôn! 🎉' : hoc ? ' 🔥' : '') + cham;
    } else {
      nhan.textContent = d.khach ? 'Xem thử' : 'Em đang tự học';
      h1.innerHTML = 'Cộng đồng Hi Hán <span lang="zh-CN" class="zh">学习圈</span>';
      var n = (d.homNay && d.homNay.hoc) || 0;
      hn.innerHTML = n ? 'Hôm nay <b>' + n + ' bạn</b> đã học trên Hi Hán 🔥' : 'Hôm nay em là người mở hàng nhé!';
      if (d.khach) {
        MOI.innerHTML = '👋 <a href="' + linkDangNhap() + '">Đăng nhập</a> để thả cảm xúc cổ vũ các bạn — và để tin học của em cũng hiện lên đây.';
        MOI.hidden = false;
      } else {
        MOI.innerHTML = 'Em chưa ở lớp nào nên đây là bảng tin cộng đồng (tên các bạn được ẩn bớt). Có mã lớp của cô? Nhập ở <a href="/#lop-cua-em">trang chủ</a> để xem bảng tin của lớp em.';
        MOI.hidden = false;
      }
    }
  }
  function veTrong(d) {
    DS.innerHTML = '<div class="bt-trong"><span class="bt-trong-ic" aria-hidden="true">🏮</span><p><b>' +
      (d.loai === 'lop' ? 'Lớp em chưa có tin mới.' : 'Chưa có tin nào gần đây.') + '</b></p><p>' +
      'Học xong 1 bài, giữ chuỗi 3 ngày hay đạt 3 ⭐ một màn chơi là em lên bảng tin ngay!</p><a class="bt-nut" href="/">Học bài hôm nay</a></div>';
  }

  /* ───────── tải ───────── */
  function baoLoi(msg) {
    var b = document.getElementById('btBao');
    if (!b) {
      b = document.createElement('p');
      b.id = 'btBao'; b.className = 'bt-bao'; b.setAttribute('role', 'status');
      document.body.appendChild(b);
    }
    b.textContent = msg;
    b.classList.add('is-hien');
    clearTimeout(baoLoi.h);
    baoLoi.h = setTimeout(function () { b.classList.remove('is-hien'); }, 3200);
  }
  function tai(dau) {
    if (S.dang) return;
    S.dang = true;
    THEM.disabled = true;
    THEM.textContent = 'Đang tải…';
    goi('GET', '/api/bang-tin' + (dau ? '' : '?truoc=' + encodeURIComponent(S.tiep)))
      .then(function (d) {
        S.cv = d.cv || S.cv;
        S.khach = !!d.khach;
        S.loai = d.loai;
        if (dau) {
          veDau(d);
          DS.innerHTML = '';
          try { localStorage.setItem(ITEM_VE, String(Date.now())); } catch (e) { /* bo qua */ }
          if (!d.tin.length) veTrong(d);
        }
        veThem(d.tin || []);
        S.tiep = d.tiep || '';
        THEM.hidden = !S.tiep;
        HET.hidden = !!S.tiep || !S.thuTu.length;
      })
      .catch(function (e) {
        if (dau) DS.innerHTML = '<div class="bt-trong"><p><b>Chưa tải được bảng tin.</b></p><p>' + esc(e.message) + '</p><button type="button" class="bt-nut" id="btThuLai">Thử lại</button></div>';
        else baoLoi(e.message);
      })
      .then(function () {
        S.dang = false;
        DS.setAttribute('aria-busy', 'false');
        THEM.disabled = false;
        THEM.textContent = 'Xem thêm tin cũ hơn';
      });
  }

  /* ───────── thả cảm xúc ───────── */
  function tha(id, k, nut) {
    var t = S.tin[id];
    if (!t) return;
    if (S.khach) { location.href = linkDangNhap(); return; }
    var cu = { cv: JSON.parse(JSON.stringify(t.cv)), cua: t.cua, tong: t.tong };
    // doi ngay tren man hinh, may chu tra ve thi sua cho dung
    if (t.cua) { t.cv[t.cua] = Math.max(0, (t.cv[t.cua] || 0) - 1); t.tong--; }
    if (t.cua === k) t.cua = null;
    else { t.cv[k] = (t.cv[k] || 0) + 1; t.tong++; t.cua = k; }
    var el = veLai(id);
    if (el && t.cua) {
      var moi = el.querySelector('[data-k="' + k + '"]');
      if (moi) { moi.classList.add('is-nay'); }
      if (LOI.indexOf(k) >= 0) moLoi(el, false);
    }
    goi('POST', '/api/bang-tin/cv', { id: id, k: k })
      .then(function (d) { t.cv = d.cv || {}; t.cua = d.cua; t.tong = d.tong; veLai(id); })
      .catch(function (e) {
        t.cv = cu.cv; t.cua = cu.cua; t.tong = cu.tong; veLai(id);
        if (e.status === 401) { location.href = linkDangNhap(); return; }
        baoLoi(e.message);
      });
  }
  DS.addEventListener('click', function (ev) {
    var el = ev.target;
    while (el && el !== DS && !(el.tagName === 'BUTTON')) el = el.parentNode;
    if (!el || el === DS) return;
    if (el.id === 'btThuLai') { tai(true); return; }
    var the = el.closest ? el.closest('.bt-the') : null;
    if (!the) return;
    var id = the.getAttribute('data-id');
    if (el.classList.contains('bt-mo-loi')) { moLoi(the, the.querySelector('.bt-loi').hidden); return; }
    var k = el.getAttribute('data-k');
    if (k) tha(id, k, el);
  });
  THEM.addEventListener('click', function () { tai(false); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && !THEM.hidden && !S.dang) tai(false); });
    }, { rootMargin: '300px 0px' }).observe(THEM);
  }
  // cap nhat "5 phut truoc" moi phut
  setInterval(function () {
    var ts = DS.querySelectorAll('time[datetime]');
    for (var i = 0; i < ts.length; i++) ts[i].textContent = luc(Date.parse(ts[i].getAttribute('datetime')));
  }, 60000);
  tai(true);
})();
