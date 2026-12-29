/* 🏮 Tên em bằng chữ Hán (/ten-han) — gõ tên tiếng Việt -> tên chữ Hán theo âm Hán Việt (bảng: ten-han-data.js).
   Chạy hoàn toàn trên máy: tên KHÔNG gửi lên máy chủ. Lưu tên đã chọn trên máy (hyv_ten_han).
   Có: chọn chữ khác cho âm nhiều chữ · con dấu tên · câu tự giới thiệu 我姓…，叫…。 · xem viết + tập viết (HanziWriter, /api/net-chu) · tải thẻ tên (canvas PNG). */
(function () {
  'use strict';
  var D = window.TenHanData;
  var KHOA = 'hyv_ten_han';
  var $ = function (id) { return document.getElementById(id); };
  var S = { ds: [], viet: [], tok: 0 };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hoaDau(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function thuong(s) { return String(s || '').toLowerCase(); }

  // tach ten -> tung am; tim chu cho tung am (am dau tien: uu tien bang ho)
  function dich(ten) {
    var am = String(ten || '').normalize('NFC').replace(/[^\p{L}\s]/gu, ' ').trim().split(/\s+/).filter(Boolean).slice(0, 6);
    return am.map(function (a, i) {
      var k = D.khoa(a), x = null;
      if (i === 0 && am.length > 1) x = D.HO[k];
      if (!x) x = D.TEN[k];
      if (!x && /[yi]\d$/.test(k)) x = D.TEN[k.replace(/y(\d)$/, 'i$1')] || D.TEN[k.replace(/i(\d)$/, 'y$1')];
      if (!x) x = D.HO[k];
      return { am: hoaDau(thuong(a)), la: i === 0 && am.length > 1 && !!D.HO[k], ds: x ? x.chu : [], chon: 0 };
    });
  }
  function chuCua(o) { return o.ds[o.chon] || null; }
  function duChu() { return S.ds.length && S.ds.every(chuCua); }
  function tenZh() { return S.ds.map(function (o) { var c = chuCua(o); return c ? c.c : '？'; }).join(''); }
  // pinyin ten: Ho Tenlienkhong (them ' truoc am bat dau bang a o e)
  function tenPy() {
    var py = S.ds.map(function (o) { var c = chuCua(o); return c ? c.py : '?'; });
    if (py.length < 2) return hoaDau(thuong(py[0] || ''));
    var ten = py.slice(1).map(function (p, i) { p = thuong(p); return i > 0 && /^[aāáǎàoōóǒòeēéěè]/.test(p) ? "'" + p : p; }).join('');
    return hoaDau(thuong(py[0])) + ' ' + hoaDau(ten);
  }
  function tenVn() { return S.ds.map(function (o) { return o.am; }).join(' '); }

  function conDau(zh) { // con dau vuong do: doc cot phai tu tren xuong, roi cot trai (3 chu -> them 印, 2 chu -> 之印)
    var a = Array.from(zh);
    if (a.length === 3) a.push('印'); else if (a.length === 2) a = a.concat(['之', '印']); else if (a.length === 1) a = a.concat(['之', '印', '信']);
    if (a.length !== 4) return '<div class="th-ton th-ton-dai" aria-hidden="true">' + a.map(function (c) { return '<span>' + esc(c) + '</span>'; }).join('') + '</div>';
    var o = [a[2], a[0], a[3], a[1]]; // luoi 2x2 theo hang: tren-trai, tren-phai, duoi-trai, duoi-phai
    return '<div class="th-ton" aria-hidden="true">' + o.map(function (c) { return '<span lang="zh-CN">' + esc(c) + '</span>'; }).join('') + '</div>';
  }

  function ve() {
    var el = $('thKq');
    if (!S.ds.length) { el.hidden = true; return; }
    var zh = tenZh(), du = duChu(), ho = S.ds[0] && S.ds[0].la && chuCua(S.ds[0]);
    var h = '<div class="th-bien"><div class="th-bien-ten" lang="zh-CN">' + S.ds.map(function (o) {
      var c = chuCua(o);
      return '<span class="th-chu' + (c ? '' : ' is-thieu') + '"><b>' + (c ? esc(c.c) : '？') + '</b><small>' + (c ? esc(thuong(c.py)) : '') + '</small></span>';
    }).join('') + '</div>' +
      '<p class="th-bien-vn">' + esc(tenVn()) + (du ? ' · <span>' + esc(tenPy()) + '</span>' : '') + '</p>' +
      (du ? conDau(zh) : '') + '</div>';
    if (!du) h += '<p class="th-bao">Có âm em chưa tìm được chữ Hán (ô ？). Em kiểm tra lại cách viết dấu, hoặc hỏi cô chữ đúng của tên em nhé.</p>';
    h += '<ul class="th-ds">' + S.ds.map(function (o, i) {
      var c = chuCua(o);
      if (!c) return '<li class="th-o is-thieu"><span class="th-o-zh">？</span><div><b>' + esc(o.am) + '</b><small>Chưa có trong bảng tên của web.</small></div></li>';
      return '<li class="th-o"><span class="th-o-zh" lang="zh-CN">' + esc(c.c) + '</span><div><b>' + esc(o.am) + ' · ' + esc(thuong(c.py)) + '</b><small>' + esc(o.la && i === 0 ? 'Họ ' + o.am : c.vn) + '</small>' +
        (o.ds.length > 1 ? '<div class="th-khac" role="group" aria-label="Chọn chữ cho âm ' + esc(o.am) + '">' + o.ds.map(function (x, j) {
          return '<button type="button" data-o="' + i + '" data-j="' + j + '" aria-pressed="' + (j === o.chon) + '"><span lang="zh-CN">' + esc(x.c) + '</span> ' + esc(x.vn) + '</button>';
        }).join('') + '</div>' : '') + '</div></li>';
    }).join('') + '</ul>';
    if (du) {
      var ten = S.ds.length > 1 ? S.ds.slice(1).map(function (o) { return chuCua(o).c; }).join('') : zh;
      var cau = ho ? '我姓' + ho.c + '，叫' + zh + '。' : '我叫' + zh + '。';
      var cauPy = ho ? 'Wǒ xìng ' + hoaDau(thuong(ho.py)) + ', jiào ' + tenPy() + '.' : 'Wǒ jiào ' + tenPy() + '.';
      var cauVn = ho ? 'Tôi họ ' + S.ds[0].am + ', tên là ' + tenVn() + '.' : 'Tôi tên là ' + tenVn() + '.';
      h += '<div class="th-gioi"><small>Tự giới thiệu bằng tiếng Trung</small><p class="th-cau" lang="zh-CN">' + esc(cau) + '</p><b>' + esc(cauPy) + '</b><em>' + esc(cauVn) + '</em>' +
        '<div class="th-nut-hang"><button type="button" class="th-nut" data-nghe="' + esc(zh) + '">🔊 Nghe tên</button><button type="button" class="th-nut" data-nghe="' + esc(cau) + '">🔊 Nghe câu</button></div>' +
        (ten !== zh ? '<p class="th-nho">Bạn bè thường gọi em bằng tên (không có họ): <span lang="zh-CN">' + esc(ten) + '</span>.</p>' : '') + '</div>';
      h += '<div class="th-viet"><h2>✍️ Viết tên em</h2><div class="th-o-viet" id="thViet">' + Array.from(zh).map(function (c, i) {
        return '<button type="button" class="th-vo" data-v="' + i + '" aria-label="Xem viết chữ ' + esc(c) + '"><span lang="zh-CN">' + esc(c) + '</span></button>';
      }).join('') + '</div><p class="th-nho" id="thVietBao">Chạm “Xem viết” để xem từng nét, rồi “Tập viết” để tự viết bằng ngón tay.</p>' +
        '<div class="th-nut-hang"><button type="button" class="th-nut" id="thXem">▶ Xem viết</button><button type="button" class="th-nut th-nut-chinh" id="thTap">✍️ Tập viết</button></div></div>';
      h += '<div class="th-nut-hang th-cuoi"><button type="button" class="th-nut th-nut-chinh" id="thTai">🖼️ Tải thẻ tên</button><button type="button" class="th-nut" id="thLuu">⭐ Lưu làm tên tiếng Trung của em</button></div>';
    }
    el.innerHTML = h;
    el.hidden = false;
    if (du) napViet();
  }

  /* ── viet chu (HanziWriter) ── */
  var hwHua = null, net = {};
  function napHW() {
    if (typeof HanziWriter !== 'undefined') return Promise.resolve();
    if (hwHua) return hwHua;
    hwHua = new Promise(function (ok) { var s = document.createElement('script'); s.src = '/js/vendor/hanzi-writer.min.js'; s.onload = ok; s.onerror = ok; document.head.appendChild(s); });
    return hwHua;
  }
  function layNet(c) {
    if (net[c]) return Promise.resolve(net[c]);
    return fetch('/api/net-chu/' + encodeURIComponent(c)).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) { if (d) net[c] = d; return d; }).catch(function () { return null; });
  }
  function napViet() {
    var chu = Array.from(tenZh()), tok = ++S.tok;
    S.viet = [];
    Promise.all([napHW()].concat(chu.map(layNet))).then(function (r) {
      if (tok !== S.tok || typeof HanziWriter === 'undefined') return;
      chu.forEach(function (c, i) {
        var dl = r[i + 1], o = document.querySelector('[data-v="' + i + '"]');
        if (!dl || !o) return;
        o.innerHTML = '';
        var kt = Math.round(o.clientWidth) || 80;
        S.viet[i] = HanziWriter.create(o, c, { width: kt, height: kt, padding: 6, showOutline: true, strokeAnimationSpeed: 1.1, delayBetweenStrokes: 200, showHintAfterMisses: 2,
          strokeColor: '#2b1d14', radicalColor: '#b8322a', outlineColor: '#ecdcc0', highlightColor: '#e9a23b', drawingColor: '#2b1d14', charDataLoader: function () { return dl; } });
        o.setAttribute('aria-label', 'Chữ ' + c + ' — ' + dl.strokes.length + ' nét');
      });
    });
  }
  function xemViet(tu) {
    var i = tu || 0;
    (function tiep() {
      if (i >= S.viet.length) return;
      var w = S.viet[i++];
      if (!w) { tiep(); return; }
      w.animateCharacter({ onComplete: tiep });
    })();
  }
  function tapViet() {
    var i = 0, bao = $('thVietBao');
    (function tiep() {
      if (i >= S.viet.length) { if (bao) bao.textContent = '🎉 Em viết xong tên mình rồi! Viết thêm vài lần cho nhớ nhé.'; return; }
      var w = S.viet[i], so = i + 1;
      i++;
      if (!w) { tiep(); return; }
      if (bao) bao.textContent = 'Em viết chữ thứ ' + so + ' vào ô (theo đúng thứ tự nét). Sai 2 lần sẽ có gợi ý.';
      w.quiz({ onComplete: function () { setTimeout(tiep, 400); } });
    })();
  }

  /* ── the ten (canvas) ── */
  function taiThe() {
    var zh = tenZh(), W = 1080, H = 1350;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    var g = cv.getContext('2d');
    var fZh = "'Noto Serif SC', 'Songti SC', serif", fVn = "'Be Vietnam Pro', system-ui, sans-serif";
    var cho = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('900 200px "Noto Serif SC"', zh + '印之'), document.fonts.load('700 40px "Be Vietnam Pro"')]) : Promise.resolve();
    cho.catch(function () { /* bo qua */ }).then(function () {
      g.fillStyle = '#f8efdc'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#b8322a'; g.lineWidth = 6; g.strokeRect(48, 48, W - 96, H - 96);
      g.lineWidth = 2; g.strokeRect(64, 64, W - 128, H - 128);
      g.textAlign = 'center'; g.fillStyle = '#8a6d55'; g.font = '700 34px ' + fVn;
      g.fillText('TÊN CHỮ HÁN CỦA EM', W / 2, 170);
      var a = Array.from(zh), n = a.length, co = Math.min(240, Math.floor(820 / n));
      g.fillStyle = '#2b1d14'; g.font = '900 ' + co + 'px ' + fZh;
      a.forEach(function (c, i) { g.fillText(c, W / 2 + (i - (n - 1) / 2) * co * 1.05, 470); });
      g.fillStyle = '#b8322a'; g.font = '700 54px ' + fVn; g.fillText(tenPy(), W / 2, 580);
      g.fillStyle = '#2b1d14'; g.font = '600 44px ' + fVn; g.fillText(tenVn(), W / 2, 650);
      // con dau
      var s = 260, x = W / 2 - s / 2, y = 740;
      var d = a.slice();
      if (d.length === 3) d.push('印'); else if (d.length === 2) d = d.concat(['之', '印']); else if (d.length === 1) d = d.concat(['之', '印', '信']);
      g.fillStyle = '#b8322a'; g.fillRect(x, y, s, s);
      g.fillStyle = '#f8efdc';
      if (d.length === 4) {
        g.font = '900 104px ' + fZh;
        [[d[2], 0, 0], [d[0], 1, 0], [d[3], 0, 1], [d[1], 1, 1]].forEach(function (p) { g.fillText(p[0], x + 70 + p[1] * 120, y + 112 + p[2] * 122); });
      } else { g.font = '900 ' + Math.floor(230 / d.length) + 'px ' + fZh; g.fillText(d.join(''), W / 2, y + s / 2 + 30); }
      g.fillStyle = '#5c4636'; g.font = '500 34px ' + fVn;
      var ho = S.ds[0] && S.ds[0].la && chuCua(S.ds[0]);
      g.font = '700 46px ' + fZh; g.fillStyle = '#2b1d14';
      g.fillText(ho ? '我姓' + ho.c + '，叫' + zh + '。' : '我叫' + zh + '。', W / 2, 1120);
      g.fillStyle = '#8a6d55'; g.font = '600 30px ' + fVn; g.fillText('Hi Hán 喜汉 · hihanchinese.online/ten-han', W / 2, 1220);
      var ten = 'ten-chu-han-' + zh + '.png';
      cv.toBlob(function (b) {
        if (!b) return;
        var f = window.File ? new File([b], ten, { type: 'image/png' }) : null;
        if (f && navigator.canShare && navigator.canShare({ files: [f] }) && /iPhone|iPad|Android/i.test(navigator.userAgent)) {
          navigator.share({ files: [f], title: 'Tên chữ Hán của em' }).catch(function () { /* bo qua */ });
          return;
        }
        var u = URL.createObjectURL(b), l = document.createElement('a');
        l.href = u; l.download = ten; document.body.appendChild(l); l.click(); l.remove();
        setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
      }, 'image/png');
    });
  }

  function luu() {
    try { localStorage.setItem(KHOA, JSON.stringify({ vn: tenVn(), chon: S.ds.map(function (o) { return o.chon; }), zh: tenZh(), py: tenPy() })); } catch (e) { /* bo qua */ }
    var b = $('thLuu'); if (b) b.textContent = '✓ Đã lưu trên máy này';
    veDaLuu();
  }
  function veDaLuu() {
    var el = $('thDaLuu'), x = null;
    try { x = JSON.parse(localStorage.getItem(KHOA) || 'null'); } catch (e) { x = null; }
    if (!x || !x.zh) { el.hidden = true; return; }
    el.innerHTML = 'Tên tiếng Trung của em: <b lang="zh-CN">' + esc(x.zh) + '</b> <span>' + esc(x.py) + '</span>';
    el.hidden = false;
  }

  function chay(ten, chon) {
    S.ds = dich(ten);
    if (chon) chon.forEach(function (j, i) { if (S.ds[i] && S.ds[i].ds[j]) S.ds[i].chon = j; });
    ve();
  }

  $('thForm').addEventListener('submit', function (e) {
    e.preventDefault();
    chay($('thNhap').value);
    var k = $('thKq'); if (k && !k.hidden && k.scrollIntoView) k.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  document.addEventListener('click', function (e) {
    var t = e.target;
    var vd = t.closest('[data-vd]');
    if (vd) { $('thNhap').value = vd.getAttribute('data-vd'); chay($('thNhap').value); return; }
    var b = t.closest('[data-o]');
    if (b) { S.ds[Number(b.getAttribute('data-o'))].chon = Number(b.getAttribute('data-j')); ve(); return; }
    var n = t.closest('[data-nghe]');
    if (n) { if (window.DocZh) window.DocZh.doc(n.getAttribute('data-nghe'), { m: 'tu' }); return; }
    var v = t.closest('[data-v]');
    if (v) { var w = S.viet[Number(v.getAttribute('data-v'))]; if (w) w.animateCharacter(); return; }
    if (t.closest('#thXem')) { xemViet(0); return; }
    if (t.closest('#thTap')) { tapViet(); return; }
    if (t.closest('#thTai')) { taiThe(); return; }
    if (t.closest('#thLuu')) luu();
  });

  veDaLuu();
  try {
    var x = JSON.parse(localStorage.getItem(KHOA) || 'null');
    if (x && x.vn) { $('thNhap').value = x.vn; chay(x.vn, x.chon); }
  } catch (e) { /* bo qua */ }
})();
