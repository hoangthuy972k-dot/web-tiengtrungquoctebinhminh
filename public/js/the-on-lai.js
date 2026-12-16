/* ══════════════════════════════════════════════════════════════════
   THẺ ÔN LẠI TẠI CHỖ — làm sai một câu luyện tập thì ngay dưới phần
   phản hồi hiện một thẻ nhỏ (thu gọn) cho TỪ hoặc ĐIỂM NGỮ PHÁP mà câu
   đó đang kiểm tra, lấy đúng dữ liệu của chính bài (không bịa nội dung).
   ------------------------------------------------------------------
   Vì sao: học sinh HSK 4–6 nhảy thẳng vào Luyện tập (bỏ Từ mới / Ngữ
   pháp) -> dạy lại đúng lúc em cần, không bắt quay lại.

   Dùng (trang bài học: lesson-engine.js · trong app: app.js · Bài tập SGK):
     var bo = TheOnLai.tao({ vocab: vocabData, grammar: diemNguPhap });
     bo.gan(oPhanHoi, { focus: 'từ đáp án', full: 'cả câu đúng', exp: 'giải thích', loai: 'tu'|'cau' });
     // hoặc bo.html(info) -> chuỗi HTML ('' nếu không tìm được gì)
     TheOnLai.noi = function (zh) { ... };          // nút 🔊 (bên chủ nhà gán)
     TheOnLai.moNguPhap = function (i) { ... };     // nút "Học phần ngữ pháp này" (không gán -> không hiện nút)
     TheOnLai.docNguPhap(oGrammar) -> [{ title, sub, ruleHtml, rows:[{zh,py,vn}] }] từ .grammar-card

   Quy tắc ghép (xem tim()):
     · focus = phần đang bị kiểm tra (từ cần điền, phương án đúng, chỗ khác nhau
       giữa câu sai và câu sửa); full = cả câu đúng; loai 'cau' = câu xếp / sửa câu
       (kiểm tra trật tự, cấu trúc) -> ưu tiên ngữ pháp; 'tu' -> ưu tiên từ vựng.
     · Từ vựng: từ của bài nằm trong focus (ưu tiên từ dài nhất), rồi trong cả câu.
       Từ 1 chữ chỉ khi focus đúng bằng chữ đó (câu hỏi đúng về từ ấy).
     · Ngữ pháp: từ khoá lấy từ tên điểm ngữ pháp (phần trong 「」 “” — vd 不仅……也/还/而且,
       越……越); không có ngoặc thì lấy chữ tô màu trong dòng Cấu trúc (bỏ thuật ngữ 动词/补语…).
       Mẫu nhiều đoạn phải xuất hiện đủ và đúng thứ tự. Mẫu một chữ (了, 最, 把) chỉ khi focus
       là chính chữ đó; riêng 把/将/被/比/连/让/叫/给 được nhận cả khi nằm trong câu đúng.
     · Không khớp gì -> không có thẻ.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.TheOnLai) return;

  var HAN_RE = /[㐀-鿿]/;
  function han(s) { return String(s == null ? '' : s).replace(/[^㐀-鿿]/g, ''); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // Thuật ngữ ngữ pháp (không phải từ khoá xuất hiện trong câu)
  var THUAT_NGU = /(动词|名词|形容词|副词|代词|数词|量词|介词|连词|助词|叹词|补语|宾语|主语|谓语|定语|状语|句子|小句|复句|格式|结构|短语|词组|语气|结果|趋向|可能|程度|时量|动量|疑问|陈述|祈使|感叹)/;
  // Mẫu một chữ vẫn đáng nhận khi nằm trong câu đúng (cấu trúc đặc trưng, ít gặp ngẫu nhiên)
  var MOT_CHU_CAU = '把将被比连让叫给';
  // Chữ quá phổ biến: mẫu 1 chữ này chỉ nhận khi focus ĐÚNG BẰNG chữ đó
  var CHU_PHO_BIEN = '不了的是很也都在有就和吗呢吧个一没过着得地我你他她们这那';

  /* Mẫu = [đoạn], đoạn = [cách viết thay thế]. "不仅……也/还/而且" -> [['不仅'],['也','还','而且']].
     Phần trong ngoặc ( ) là tuỳ chọn -> bỏ. */
  function mau(s) {
    s = String(s || '').replace(/[（(][^（）()]*[)）]/g, ' ').replace(/\s*[\/／]\s*/g, '/');
    return s.split(/[^㐀-鿿\/]+/).map(function (t) {
      return t.split('/').map(han).filter(Boolean);
    }).filter(function (a) { return a.length; });
  }
  function doDai(p) { return p.reduce(function (n, seg) { return n + seg[0].length; }, 0); }
  function laMauManh(p) { return p.length > 1 || p[0].some(function (a) { return a.length > 1; }); }
  // Cả mẫu có trong chuỗi, đúng thứ tự?
  function khop(p, s) {
    if (!s) return false;
    var pos = 0;
    for (var i = 0; i < p.length; i++) {
      var best = -1, len = 0;
      for (var j = 0; j < p[i].length; j++) {
        var k = s.indexOf(p[i][j], pos);
        if (k >= 0 && (best < 0 || k < best)) { best = k; len = p[i][j].length; }
      }
      if (best < 0) return false;
      pos = best + len;
    }
    return true;
  }

  // Từ khoá của 1 điểm ngữ pháp
  function mauNguPhap(g) {
    var title = String(g.title || '');
    var trich = [];
    title.replace(/[「“"『]([^」”"』]+)[」”"』]/g, function (_, x) { trich.push(x); return _; });
    var ds = [];
    trich.forEach(function (t) {
      var p = mau(t);
      if (p.length) ds.push(p);
      // 「(在)……上」: bỏ phần tuỳ chọn còn mỗi 上 (yếu) -> thêm bản giữ phần trong ngoặc (在……上)
      if (/[（(]/.test(t)) { var q = mau(t.replace(/[（()）]/g, ' ')); if (q.length && JSON.stringify(q) !== JSON.stringify(p)) ds.push(q); }
    });
    if (!ds.length) {
      // Không có ngoặc trong tên: lấy chữ tô màu trong dòng Cấu trúc
      var rule = String(g.ruleHtml || '');
      var re = /<strong[^>]*style="[^"]*color[^"]*"[^>]*>([\s\S]*?)<\/strong>/gi, m;
      while ((m = re.exec(rule))) {
        var p = mau(m[1].replace(/<[^>]+>/g, ' '));
        if (p.length && doDai(p) <= 4) ds.push(p);   // dài hơn = câu ví dụ, không phải từ khoá
      }
      // bỏ thuật ngữ (动词, 补语…); bỏ đoạn rỗng. Từ khoá "phụ" (không nêu trong tên) chỉ được
      // dùng khi trúng đúng phần đang hỏi — không bao giờ chỉ vì có mặt trong câu.
      ds = ds.map(function (p) {
        var q = p.map(function (seg) { return seg.filter(function (a) { return !THUAT_NGU.test(a); }); })
          .filter(function (seg) { return seg.length; });
        q.phu = true;
        return q;
      }).filter(function (p) { return p.length; });
    }
    return ds;
  }

  function viDuTu(v) {
    var ds = [];
    if (Array.isArray(v.exList)) v.exList.forEach(function (e) { if (e && e.zh) ds.push(e); });
    if (!ds.length && v.ex_zh) ds.push({ zh: v.ex_zh, py: v.ex_py || '', vn: v.ex_vn || '' });
    return ds;
  }

  var LOA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>';
  function nutLoa(zh, nhan) {
    return '<button type="button" class="ol-loa" data-ol-noi="' + esc(zh) + '" aria-label="' + esc(nhan || 'Nghe đọc') + '">' + LOA + '</button>';
  }
  function ruleText(html) {
    var s = String(html || '').replace(/<br\s*\/?>/gi, '\n');
    var t;
    try { t = new DOMParser().parseFromString(s, 'text/html').body.textContent; }
    catch (e) { t = s.replace(/<[^>]+>/g, ''); }
    return t.replace(/^\s*Cấu trúc\s*[：:]\s*/i, '').replace(/[ \t ]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
  }

  function tao(nguon) {
    nguon = nguon || {};
    var tuDs = [], seen = {};
    (nguon.vocab || []).forEach(function (v) {
      if (!v || !v.zh || !HAN_RE.test(v.zh)) return;
      var khoa = String(v.zh);
      if (seen[khoa]) return;
      seen[khoa] = 1;
      tuDs.push({ v: v, mau: mau(khoa) });
    });
    var npDs = (nguon.grammar || []).map(function (g, i) { return { g: g, i: i, mau: mauNguPhap(g) }; })
      .filter(function (x) { return x.mau.length; });

    /* info: { focus: chuỗi | [chuỗi], full, exp, loai: 'tu'|'cau' } -> { loai:'tu', v } | { loai:'np', g, i } | null */
    function tim(info) {
      info = info || {};
      var focusDs = (Array.isArray(info.focus) ? info.focus : [info.focus]).map(han).filter(Boolean);
      var full = han(info.full) || focusDs.join('');
      var exp = String(info.exp || '');
      var cau = info.loai === 'cau';
      // Câu sửa / xếp: chỗ khác nhau quá dài là cả đoạn bị đảo -> không coi là "từ đang hỏi"
      if (cau) focusDs = focusDs.filter(function (f) { return f.length <= 4; });
      var best = null;
      function xet(kq, diem) { if (diem > 0 && (!best || diem > best.diem)) { kq.diem = diem; best = kq; } }

      /* Điểm (cao nhất thắng, bằng nhau -> từ vựng):
                                   câu 'tu'     câu 'cau'
         từ trong focus            100+5/chữ    60+5/chữ
         từ chỉ trong cả câu        40+5/chữ    30+5/chữ
         NP mẫu mạnh + trúng focus  100          100
         NP mẫu mạnh, chỉ cả câu     50           90
         NP 1 chữ = đúng focus      100          140
         NP 1 chữ trong focus ngắn   60           80
         NP 把/被/比… trong cả câu    30           55
         giải thích (exp) có nhắc đến: +30 */
      tuDs.forEach(function (t) {
        var p = t.mau, d = 0;
        if (!p.length) return;
        var len = doDai(p);
        var trong = cau ? 60 : 100, ngoai = cau ? 30 : 40;
        if (p.length === 1) {
          p[0].forEach(function (a) {
            var x = 0;
            if (a.length === 1) { if (focusDs.indexOf(a) >= 0) x = trong + 5; }
            else if (focusDs.some(function (f) { return f.indexOf(a) >= 0; })) x = trong + a.length * 5;
            else if (full.indexOf(a) >= 0) x = ngoai + a.length * 5;
            if (x > d) d = x;
          });
        } else if (focusDs.some(function (f) { return khop(p, f); })) d = trong + len * 5;
        else if (khop(p, full)) d = ngoai + len * 5;
        if (d && exp.indexOf(String(t.v.zh)) >= 0) d += 30;
        xet({ loai: 'tu', v: t.v }, d);
      });

      npDs.forEach(function (x) {
        var d = 0;
        x.mau.forEach(function (p) {
          var y = 0, manh = laMauManh(p);
          var trungFocus = focusDs.some(function (f) {
            return p.some(function (seg) { return seg.some(function (a) { return f.indexOf(a) >= 0; }); });
          });
          if (manh) {
            if (khop(p, full) && (trungFocus || !p.phu)) y = trungFocus ? 100 : (cau ? 90 : 50);
          } else {
            var alts = p[0];
            if (focusDs.some(function (f) { return alts.indexOf(f) >= 0; })) y = cau ? 140 : 100;
            else if (p.phu) y = 0;
            else if (focusDs.some(function (f) {
              return f.length <= 3 && alts.some(function (a) { return CHU_PHO_BIEN.indexOf(a) < 0 && f.indexOf(a) >= 0; });
            })) y = cau ? 80 : 60;
            else if (alts.some(function (a) { return MOT_CHU_CAU.indexOf(a) >= 0 && full.indexOf(a) >= 0; })) y = cau ? 55 : 30;
          }
          if (y && p[0].some(function (a) { return a.length > 1 && exp.indexOf(a) >= 0; })) y += 30;
          if (y > d) d = y;
        });
        xet({ loai: 'np', g: x.g, i: x.i }, d);
      });
      return best;
    }

    function htmlTu(v, full) {
      var hv = v.hv ? String(v.hv) : '';
      var vd = viDuTu(v).filter(function (e) { return han(e.zh) !== full; })[0];
      return '<details class="ol-the ol-tu">' +
        '<summary><span class="ol-ico" aria-hidden="true">📘</span><span class="ol-nhan">Xem lại:</span>' +
          '<span class="ol-zh">' + esc(v.zh) + '</span>' +
          (v.py ? '<span class="ol-py">' + esc(v.py) + '</span>' : '') +
          (v.vn ? '<span class="ol-vn">— ' + esc(v.vn) + '</span>' : '') + '</summary>' +
        '<div class="ol-than">' +
          '<div class="ol-dau"><span class="ol-zh-lon">' + esc(v.zh) + '</span>' + nutLoa(v.zh, 'Nghe từ ' + v.zh) +
            (v.py ? '<span class="ol-py-lon">' + esc(v.py) + '</span>' : '') + '</div>' +
          (v.vn ? '<div class="ol-dong"><b>Nghĩa:</b> ' + esc(v.vn) + (v.pos ? ' <span class="ol-loai">(' + esc(v.pos) + ')</span>' : '') + '</div>' : '') +
          (hv ? '<div class="ol-dong"><b>Hán Việt:</b> ' + esc(hv) + '</div>' : '') +
          (vd ? '<div class="ol-vd"><div class="ol-vd-zh">' + esc(vd.zh) + nutLoa(vd.zh, 'Nghe câu ví dụ') + '</div>' +
            (vd.py ? '<div class="ol-vd-py">' + esc(vd.py) + '</div>' : '') +
            (vd.vn ? '<div class="ol-vd-vn">' + esc(vd.vn) + '</div>' : '') + '</div>' : '') +
        '</div></details>';
    }

    function htmlNp(g, i, full) {
      var ct = ruleText(g.ruleHtml);
      var vds = (g.rows || []).filter(function (r) { return r && r.zh && han(r.zh) !== full; }).slice(0, 2);
      var coLink = typeof TheOnLai.moNguPhap === 'function';
      return '<details class="ol-the ol-np">' +
        '<summary><span class="ol-ico" aria-hidden="true">📗</span><span class="ol-nhan">Ngữ pháp:</span>' +
          '<span class="ol-ten">' + esc(g.title) + '</span></summary>' +
        '<div class="ol-than">' +
          '<div class="ol-np-ten">' + esc(g.title) + '</div>' +
          (ct ? '<div class="ol-ct"><b>Cấu trúc:</b> ' + esc(ct).replace(/\n/g, '<br>') + '</div>' : '') +
          vds.map(function (r) {
            return '<div class="ol-vd"><div class="ol-vd-zh">' + esc(r.zh) + nutLoa(r.zh, 'Nghe câu ví dụ') + '</div>' +
              (r.py ? '<div class="ol-vd-py">' + esc(r.py) + '</div>' : '') +
              (r.vn ? '<div class="ol-vd-vn">' + esc(r.vn) + '</div>' : '') + '</div>';
          }).join('') +
          (coLink ? '<button type="button" class="ol-hoc" data-ol-np="' + i + '">Học phần ngữ pháp này →</button>' : '') +
        '</div></details>';
    }

    function html(info) {
      var kq = tim(info);
      if (!kq) return '';
      var full = han(info && info.full);
      return kq.loai === 'tu' ? htmlTu(kq.v, full) : htmlNp(kq.g, kq.i, full);
    }

    function gan(el, info) {
      if (!el) return null;
      var cu = el.querySelector(':scope > .ol-the');
      if (cu) cu.remove();
      var h = html(info);
      if (!h) return null;
      el.insertAdjacentHTML('beforeend', h);
      return el.lastElementChild;
    }

    return { tim: tim, html: html, gan: gan, soTu: tuDs.length, soNguPhap: npDs.length };
  }

  // Điểm ngữ pháp từ các .grammar-card của trang bài (giống app.js · loadLessonGrammar)
  function docNguPhap(root) {
    if (!root) return [];
    return Array.prototype.map.call(root.querySelectorAll('.grammar-card'), function (card) {
      var titleEl = card.querySelector('.g-title');
      var numEl = titleEl && titleEl.querySelector('.g-num');
      var title = titleEl ? titleEl.textContent.replace(numEl ? numEl.textContent : '', '').trim() : '';
      var sub = card.querySelector('.g-sub');
      var rule = card.querySelector('.g-rule');
      var rows = Array.prototype.map.call(card.querySelectorAll('.g-table tbody tr'), function (tr) {
        var td = tr.querySelectorAll('td');
        return { zh: td[0] ? td[0].textContent.trim() : '', py: td[1] ? td[1].textContent.trim() : '', vn: td[2] ? td[2].textContent.trim() : '' };
      });
      return { title: title, sub: sub ? sub.textContent.trim() : '', ruleHtml: rule ? rule.innerHTML.trim() : '', rows: rows };
    });
  }

  /* Từ 1 câu luyện tập -> info cho tim() (dùng chung: trang bài, app, tools/kiem-the-on-lai.js) */
  var O_TRONG = /＿+|_{2,}|（\s*）|\(\s*\)/;
  // Phần khác nhau của b so với a (bỏ đầu, đuôi giống nhau) — chỉ tính chữ Hán
  function khac(a, b) {
    a = han(a); b = han(b);
    var i = 0, n = Math.min(a.length, b.length);
    while (i < n && a[i] === b[i]) i++;
    var j = 0;
    while (j < n - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
    return b.slice(i, b.length - j);
  }
  function laTu(o) { o = String(o || ''); return han(o).length > 0 && han(o).length <= 4 && !/[，。！？,.!?；;]/.test(o); }
  function infoChon(de, opts, ans, exp) {
    var dung = (opts || [])[ans];
    if (dung == null) return null;
    var tu = laTu(dung), s = String(de || '');
    if (tu) return { focus: dung, full: O_TRONG.test(s) ? s.replace(O_TRONG, dung) : dung, exp: exp, loai: 'tu' };
    // Phương án là cả câu: chỗ khác với từng phương án sai là phần đang bị hỏi
    return {
      focus: opts.filter(function (_, i) { return i !== ans; }).map(function (o) { return khac(o, dung); }),
      full: dung, exp: exp, loai: 'cau'
    };
  }
  function giai(q) { return q ? String(q.exp || q.why || q.giai || q.explain || '') : ''; }
  var INFO = {
    fill: function (q) { return { focus: q.ans, full: (q.pre || '') + q.ans + (q.post || ''), exp: giai(q), loai: 'tu' }; },
    sort: function (s) { return { focus: '', full: s.ans, exp: giai(s), loai: 'cau' }; },
    mc: function (q) { return infoChon(q.q, q.opts, q.ans, giai(q)); },
    errfix: function (q, wordchoice) {
      if (wordchoice) return infoChon(q.wrong, q.opts, q.ans, giai(q));
      var dung = q.opts[q.ans];
      var f = [khac(q.wrong, dung)].concat(q.opts.filter(function (_, i) { return i !== q.ans; }).map(function (o) { return khac(o, dung); }));
      return { focus: f, full: dung, exp: giai(q), loai: 'cau' };
    },
    match: function (p) { return { focus: [p.left, p.right], full: String(p.left) + String(p.right), loai: 'tu' }; },
    // Bài tập SGK (bai-tap-sgk.js): chọn từ trong khung điền vào câu (c.s có ＿＿) · chọn A/B
    sgkKho: function (c, dap) {
      var k = 0, ds = c.dap || [dap];
      return { focus: dap, full: String(c.s || '').replace(/＿+/g, function () { return ds[k++] || ''; }), exp: giai(c), loai: 'tu' };
    },
    sgkAb: function (c) { return infoChon(String(c.s || '').replace(/[【】]/g, ''), c.opts, c.ans, giai(c)); }
  };

  var TheOnLai = window.TheOnLai = {
    tao: tao, docNguPhap: docNguPhap, mau: mau, mauNguPhap: mauNguPhap, info: INFO, infoChon: infoChon,
    noi: null, moNguPhap: null
  };

  // Nút 🔊 và "Học phần ngữ pháp này" (ủy quyền — thẻ được vẽ lại nhiều lần)
  if (typeof document !== 'undefined') {
    document.addEventListener('click', function (e) {
      var t = e.target && e.target.closest ? e.target.closest('[data-ol-noi],[data-ol-np]') : null;
      if (!t || !t.closest('.ol-the')) return;
      e.preventDefault();
      e.stopPropagation();
      if (t.hasAttribute('data-ol-noi')) { if (typeof TheOnLai.noi === 'function') TheOnLai.noi(t.getAttribute('data-ol-noi')); return; }
      if (typeof TheOnLai.moNguPhap === 'function') TheOnLai.moNguPhap(parseInt(t.getAttribute('data-ol-np'), 10) || 0);
    });
  }
})();
