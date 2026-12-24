/* ⚡ QUA NHANH + 🧠 NHO LAI BAI CU (lo trinh bai hoc trong app — 2026-12-15).
   1) "Em biết rồi? Làm 6 câu để qua nhanh" o dau buoc Tu moi va Ngu phap:
      6 cau tron dang tu chinh du lieu bai (tu vung: nghia <-> chu, nghe -> chu, nhan dien chu thieu;
      ngu phap: dien / xep cau / dung-sai tu ngan hang NGU_PHAP_TAB cua bai). Dung >= 5/6 -> buoc tinh xong
      (diem ghi { correct, total: 6, done: true, qua: 1 } — lo trinh hien "✓ Qua nhanh"); duoi 5 -> hoc ky nhu thuong.
      Tu sai -> lich on (srs), cau ngu phap sai -> kho "Cau em tung sai" (cau-sai.js). Moi buoc 1 lan / ngay.
      Kiem tra cuoi bai KHONG qua nhanh duoc.
   2) "Nhớ lại bài cũ · 1 phút" o dau trang bai (tu Bai 3 tro di, em da hoc 1 trong 2 bai truoc):
      3 cau (2 tu vung + 1 ngu phap, ngu phap thieu thi 3 tu) tu 2 bai truoc. Bo qua duoc; 1 lan / bai / ngay.
      Dung -> +1 ⭐ qua hwStarAnswer (khoa theo cau — may chu chi thuong lan dau); sai -> lich on / kho cau sai.
   Dung ham cua app.js qua window.QN_APP (khong chep lai logic). Pinyin theo quy tac kiem tra cuoi bai:
   chi hien san o 5 bai dau HSK 1 / YCT, cac bai khac hien sau khi tra loi. */
(function () {
  'use strict';

  var CAN_DAT = 5, SO_CAU = 6, SO_CAU_CU = 3;
  var KHOA_QN = 'hyv_qua_nhanh';     // { "url|buoc": "YYYY-MM-DD" } — ngay da thu qua nhanh
  var KHOA_CU = 'hyv_nho_bai_cu';    // { url: "YYYY-MM-DD" } — ngay da lam / bo qua nho lai bai cu

  function A() { return window.QN_APP; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function docLs(k) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }
  function ghiLs(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* che do rieng tu */ } }
  function homNay() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function tron(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function bam(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36); }
  function boDau(s) { return String(s || '').replace(/[\s，。！？、,.!?；;：:“”"'（）()…—\-]/g, ''); }
  var LA_HAN = /[㐀-鿿]/;
  function coGiong() { return !!(window.speechSynthesis && typeof SpeechSynthesisUtterance === 'function'); }

  /* ================= ngan hang cau ================= */
  // Cau tu vung. v = tu (zh, py, vn); pool = tu cung bai de lay phuong an nhieu
  function cauTu(kieu, v, pool, py) {
    var khac = A().nhieuKhac(pool, v, 3, ['zh', 'vn']);
    if (khac.length < 3) return null;
    var lua = tron([v].concat(khac));
    var dung = lua.indexOf(v);
    var pyHtml = v.py ? '<div class="qn-py"' + (py ? '' : ' hidden data-qn-py') + '>' + esc(v.py) + '</div>' : '';
    if (kieu === 'nghia') {
      return { loai: 'tu', v: v, nhan: 'Từ này nghĩa là gì?', de: '<div class="qn-zh hanzi">' + esc(v.zh) + '</div>' + pyHtml,
        opts: lua.map(function (o) { return o.vn; }), oz: false, dung: dung, noi: v.zh };
    }
    if (kieu === 'tu') {
      return { loai: 'tu', v: v, nhan: 'Chọn chữ Hán đúng', de: '<div class="qn-hoi">Chữ Hán có nghĩa: <b>' + esc(v.vn) + '</b></div>',
        opts: lua.map(function (o) { return o.zh; }), oz: true, dung: dung, noi: v.zh, sauPy: v.py };
    }
    if (kieu === 'nghe') {
      return { loai: 'tu', v: v, nhan: 'Nghe rồi chọn từ đúng', nghe: v.zh,
        de: '<button type="button" class="qn-loa" data-qn-loa><span aria-hidden="true">🔊</span> Nghe lại</button>',
        opts: lua.map(function (o) { return o.zh; }), oz: true, dung: dung, sauVn: v.vn };
    }
    if (kieu === 'chu') {
      var chu = Array.from(v.zh).filter(function (c) { return LA_HAN.test(c); });
      if (chu.length < 2) return null;
      var bo = chu[Math.floor(Math.random() * chu.length)];
      var nhieu = [];
      tron(pool).forEach(function (w) {
        Array.from(w.zh || '').forEach(function (c) {
          if (LA_HAN.test(c) && c !== bo && v.zh.indexOf(c) < 0 && nhieu.indexOf(c) < 0 && nhieu.length < 3) nhieu.push(c);
        });
      });
      if (nhieu.length < 3) return null;
      var luaC = tron([bo].concat(nhieu));
      var de = v.zh.replace(bo, '＿');
      return { loai: 'tu', v: v, nhan: 'Chữ nào còn thiếu?', de: '<div class="qn-zh hanzi">' + esc(de) + '</div><div class="qn-hoi">Nghĩa: <b>' + esc(v.vn) + '</b></div>',
        opts: luaC, oz: true, dung: luaC.indexOf(bo), noi: v.zh, sauPy: v.zh + (v.py ? ' · ' + v.py : '') };
    }
    return null;
  }
  function boTu(vocab, so, py, kieuDs) {
    var pool = (vocab || []).filter(function (v) { return v && v.zh && v.vn; });
    if (pool.length < 4) return [];
    var ds = [], dung = {};
    var cac = tron(pool);
    var k = 0;
    for (var i = 0; i < cac.length && ds.length < so; i++) {
      var v = cac[i];
      if (dung[v.zh]) continue;
      var kieu = kieuDs[k % kieuDs.length];
      if (kieu === 'nghe' && !coGiong()) kieu = 'tu';
      var c = cauTu(kieu, v, pool, py) || cauTu('nghia', v, pool, py);
      if (!c) continue;
      dung[v.zh] = 1; k++;
      ds.push(c);
    }
    return ds;
  }

  // Cau ngu phap tu NGU_PHAP_TAB. Bo cau dich (phai go) va cau nhieu cho trong.
  function cauNp(q, diem) {
    if (!q) return null;
    var ten = diem && diem.ten ? diem.ten : '';
    if (q.kieu === 'dien') {
      if (!Array.isArray(q.phan) || q.phan.length !== 2 || !Array.isArray(q.dap) || q.dap.length !== 1 || !Array.isArray(q.chon) || q.chon.length < 2) return null;
      var dapDs = q.dap[0] || [];
      var dap = q.chon.filter(function (c) { return dapDs.indexOf(c) >= 0; })[0];
      if (!dap) return null;
      var lua = tron(q.chon.slice(0, 4));
      if (lua.indexOf(dap) < 0) return null;
      // Ca hai phan rong = cau "chon cau dung" (de nam trong goiY)
      if (!q.phan[0] && !q.phan[1]) {
        if (!q.goiY) return null;
        return { loai: 'np', kieu: 'dien', nhan: 'Chọn cách nói đúng', ten: ten,
          de: '<div class="qn-hoi">' + esc(q.goiY) + '</div>', opts: lua, oz: true, dung: lua.indexOf(dap), why: q.giai || '', zhCau: q.goiY, ma: 'c|' + q.chon.join('_') };
      }
      return { loai: 'np', kieu: 'dien', nhan: 'Chọn từ điền vào chỗ trống', ten: ten,
        de: '<div class="qn-cau hanzi">' + esc(q.phan[0]) + '<span class="qn-trong">＿＿</span>' + esc(q.phan[1]) + '</div>' + (q.goiY ? '<div class="qn-goiy">' + esc(q.goiY) + '</div>' : ''),
        opts: lua, oz: true, dung: lua.indexOf(dap), why: q.giai || '', zhCau: q.phan[0] + '＿＿' + q.phan[1], ma: 'd|' + q.phan.join('_') };
    }
    if (q.kieu === 'dungsai') {
      if (typeof q.cau !== 'string' || typeof q.dung !== 'boolean') return null;
      var why = (q.giai || '') + (!q.dung && q.sua ? ' Sửa: ' + q.sua : '');
      return { loai: 'np', kieu: 'dungsai', nhan: 'Câu này đúng hay sai?', ten: ten,
        de: '<div class="qn-cau hanzi">' + esc(q.cau) + '</div>', opts: ['Đúng', 'Sai'], oz: false, dung: q.dung ? 0 : 1, why: why, zhCau: q.cau, ma: 's|' + q.cau };
    }
    if (q.kieu === 'xep') {
      if (!Array.isArray(q.manh) || q.manh.length < 3 || q.manh.length > 9 || !Array.isArray(q.dap) || !q.dap.length) return null;
      return { loai: 'np', kieu: 'xep', nhan: 'Xếp thành câu đúng', ten: ten, manh: q.manh.slice(), dap: q.dap.slice(), goiY: q.goiY || '',
        why: q.giai || '', ma: 'x|' + q.dap[0] };
    }
    return null;
  }
  // Lay `so` cau ngu phap, xoay vong qua cac diem ngu phap, tron dang
  function boNp(diemDs, so) {
    var nhom = (diemDs || []).map(function (d) {
      var cau = [];
      (d.bt || []).forEach(function (b) { (b.cau || []).forEach(function (q) { var c = cauNp(q, d); if (c) cau.push(c); }); });
      // tron nhung dua cac dang khac nhau len truoc
      var theoKieu = {};
      tron(cau).forEach(function (c) { (theoKieu[c.kieu] = theoKieu[c.kieu] || []).push(c); });
      var xen = [], ks = tron(Object.keys(theoKieu));
      var con = true;
      while (con) { con = false; ks.forEach(function (k) { if (theoKieu[k].length) { xen.push(theoKieu[k].shift()); con = true; } }); }
      return xen;
    }).filter(function (n) { return n.length; });
    var ds = [], da = {}, demKieu = {};
    var vong = 0;
    while (ds.length < so && nhom.some(function (n) { return n.length; }) && vong < 200) {
      vong++;
      nhom.forEach(function (n) {
        if (ds.length >= so || !n.length) return;
        // tranh 1 dang chiem qua nua bo
        var i = 0;
        while (i < n.length && (demKieu[n[i].kieu] || 0) >= Math.ceil(so / 2) + 1) i++;
        var c = n.splice(i < n.length ? i : 0, 1)[0];
        if (!c || da[c.ma]) return;
        da[c.ma] = 1; demKieu[c.kieu] = (demKieu[c.kieu] || 0) + 1;
        ds.push(c);
      });
    }
    return tron(ds);
  }

  /* ================= trinh lam cau (dung chung) ================= */
  // o: { hop, ds, py, lesson, tieuDe, xong(soDung), saoKhoa(cau) -> khoa sao | null, nguonSai }
  function chay(o) {
    var st = { i: 0, dung: 0, xong: false };
    function cauHtml(c) {
      var dem = '<p class="vp-quiz-counter">' + esc(o.tieuDe) + ' · Câu ' + (st.i + 1) + '/' + o.ds.length + '</p>';
      if (c.kieu === 'xep') {
        return dem + '<div class="vp-quiz-card qn-card"><div class="vp-quiz-prompt"><p class="qn-nhan">' + esc(c.nhan) + '</p>' +
          (c.goiY ? '<div class="qn-goiy">' + esc(c.goiY) + '</div>' : '') +
          '<div class="qn-xep-dong hanzi" data-qn-dong aria-label="Câu em xếp"></div></div>' +
          '<div class="qn-xep-manh hanzi">' + tron(c.manh.map(function (m, i) { return i; })).map(function (i) {
            return '<button type="button" class="qn-manh" data-qn-manh="' + i + '">' + esc(c.manh[i]) + '</button>';
          }).join('') + '</div>' +
          '<div class="qn-hang"><button type="button" class="btn btn-ghost qn-nut" data-qn-xoa>Xếp lại</button>' +
          '<button type="button" class="btn btn-primary qn-nut" data-qn-kiem disabled>Kiểm tra</button></div>' +
          '<div class="qn-phanhoi" data-qn-ph role="status" aria-live="polite"></div></div>';
      }
      return dem + '<div class="vp-quiz-card qn-card"><div class="vp-quiz-prompt"><p class="qn-nhan">' + esc(c.nhan) + '</p>' + c.de + '</div>' +
        '<div class="vp-quiz-options' + (c.opts.length === 2 ? ' qn-hai' : '') + '">' + c.opts.map(function (t, i) {
          return '<button type="button" class="vp-option-btn' + (c.oz ? ' hanzi qn-oz' : '') + '" data-qn-chon="' + i + '">' + esc(t) + '</button>';
        }).join('') + '</div><div class="qn-phanhoi" data-qn-ph role="status" aria-live="polite"></div></div>';
    }
    function ve() {
      var c = o.ds[st.i];
      o.hop.innerHTML = cauHtml(c);
      if (c.nghe) { var loa = o.hop.querySelector('[data-qn-loa]'); loa.addEventListener('click', function () { A().noi(c.nghe); }); setTimeout(function () { A().noi(c.nghe); }, 250); }
      if (c.kieu === 'xep') veXep(c); else veChon(c);
      var dau = o.hop.querySelector('.vp-quiz-counter');
      if (dau && st.i > 0) { try { dau.focus({ preventScroll: true }); } catch (e) { /* bo qua */ } }
    }
    function veChon(c) {
      o.hop.querySelectorAll('[data-qn-chon]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (c._xong) return;
          var chon = +b.getAttribute('data-qn-chon');
          traLoi(c, chon === c.dung, c.opts[chon]);
          o.hop.querySelectorAll('[data-qn-chon]').forEach(function (x) {
            x.disabled = true;
            var i = +x.getAttribute('data-qn-chon');
            if (i === c.dung) x.classList.add('is-correct');
            else if (i === chon) x.classList.add('is-wrong');
          });
        });
      });
    }
    function veXep(c) {
      var da = [];
      var dong = o.hop.querySelector('[data-qn-dong]'), kiem = o.hop.querySelector('[data-qn-kiem]');
      function capNhat() {
        dong.innerHTML = da.length ? da.map(function (i, k) { return '<button type="button" class="qn-manh is-dat" data-qn-bo="' + k + '">' + esc(c.manh[i]) + '</button>'; }).join('')
          : '<span class="qn-trong-dong">Chạm các mảnh bên dưới theo thứ tự</span>';
        o.hop.querySelectorAll('[data-qn-manh]').forEach(function (b) { b.hidden = da.indexOf(+b.getAttribute('data-qn-manh')) >= 0; });
        kiem.disabled = da.length !== c.manh.length || !!c._xong;
        dong.querySelectorAll('[data-qn-bo]').forEach(function (b) {
          b.addEventListener('click', function () { if (c._xong) return; da.splice(+b.getAttribute('data-qn-bo'), 1); capNhat(); });
        });
      }
      o.hop.querySelectorAll('[data-qn-manh]').forEach(function (b) {
        b.addEventListener('click', function () { if (c._xong) return; da.push(+b.getAttribute('data-qn-manh')); capNhat(); });
      });
      o.hop.querySelector('[data-qn-xoa]').addEventListener('click', function () { if (c._xong) return; da = []; capNhat(); });
      kiem.addEventListener('click', function () {
        if (c._xong) return;
        var cau = da.map(function (i) { return c.manh[i]; }).join('');
        var ok = c.dap.some(function (d) { return boDau(d) === boDau(cau); });
        traLoi(c, ok, cau);
        dong.classList.add(ok ? 'is-dung' : 'is-sai');
        kiem.parentNode.hidden = true; // an "Xep lai / Kiem tra" — phan hoi + "Cau tiep" ngay ben duoi
        dong.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
      });
      capNhat();
    }
    function traLoi(c, ok, daChon) {
      c._xong = true;
      if (ok) st.dung++;
      try { A().sfx(ok ? 'correct' : 'wrong'); } catch (e) { /* bo qua */ }
      try { A().demCau(); } catch (e) { /* bo qua */ }
      o.hop.querySelectorAll('[data-qn-py]').forEach(function (e) { e.hidden = false; });
      // sao (chi nho lai bai cu): khoa theo cau, may chu chi thuong lan dau
      if (ok && o.saoKhoa && window.hwStarAnswer) { var k = o.saoKhoa(c); if (k) window.hwStarAnswer(k); }
      if (!ok) ghiSai(c, daChon);
      var ph = o.hop.querySelector('[data-qn-ph]');
      var them = '';
      if (c.kieu === 'xep') them = '<div class="qn-dap hanzi">' + esc(c.dap[0]) + '</div>';
      else if (c.sauPy) them = '<div class="qn-dap"><span class="hanzi">' + esc(c.sauPy) + '</span></div>';
      else if (c.sauVn) them = '<div class="qn-dap">' + esc(c.v.zh) + ' · ' + esc(c.v.py || '') + ' — ' + esc(c.sauVn) + '</div>';
      ph.innerHTML = '<p class="qn-kq ' + (ok ? 'is-dung' : 'is-sai') + '">' + (ok ? '✓ Đúng rồi!' : '✗ Chưa đúng') + '</p>' + them +
        (c.why ? '<div class="ex-why' + (ok ? ' is-ngan' : '') + '">💡 ' + esc(c.why) + '</div>' : '') +
        '<div class="qn-hang"><button type="button" class="btn btn-primary qn-nut" data-qn-tiep>' + (st.i + 1 < o.ds.length ? 'Câu tiếp →' : 'Xem kết quả') + '</button></div>';
      if (c.noi && ok) { try { A().noi(c.noi); } catch (e) { /* bo qua */ } }
      var tiep = ph.querySelector('[data-qn-tiep]');
      tiep.addEventListener('click', function () {
        st.i++;
        if (st.i < o.ds.length) ve();
        else { st.xong = true; o.xong(st.dung); }
      });
      try { tiep.focus({ preventScroll: true }); } catch (e) { /* bo qua */ }
    }
    function ghiSai(c, daChon) {
      var ap = A();
      try {
        if (c.loai === 'tu') { ap.tuSai(c.bai || o.lesson, c.v); return; }
        var bai = c.bai || o.lesson;
        if (c.kieu === 'xep') ap.ghiCauSai({ k: 'xep', lenh: 'Xếp các từ thành câu đúng', ctx: c.goiY, tu: c.manh, dap: c.dap[0], why: c.why, tl: daChon }, o.nguonSai, bai);
        else ap.ghiCauSai({ lenh: c.nhan, zh: c.zhCau, opts: c.opts, dung: c.dung, why: c.why, tl: daChon }, o.nguonSai, bai);
      } catch (e) { /* bo qua */ }
    }
    ve();
    return st;
  }

  /* ================= 1) qua nhanh o buoc Tu moi / Ngu phap ================= */
  var TEN_BUOC = { vocab: 'Từ mới', grammar: 'Ngữ pháp' };
  var SEC = { vocab: 'vocabPractice', grammar: 'grammarPractice' };
  function khoaBuoc(lesson, buoc) { return lesson.fullPageUrl + '|' + buoc; }

  function theBuoc(buoc, levelId, lesson) {
    var ap = A();
    var sec = document.getElementById(SEC[buoc]);
    if (!sec || !ap || !lesson) return;
    var cu = sec.querySelector('.qn-the');
    if (cu) cu.remove();
    if (!ap.coLoTrinh(lesson) || ap.buocXong(lesson, buoc)) return;
    if (docLs(KHOA_QN)[khoaBuoc(lesson, buoc)] === homNay()) return;
    var py = ap.coPy(levelId, lesson);
    var tao = buoc === 'vocab'
      ? ap.raw(lesson).then(function (d) { return boTu(d.vocabData, SO_CAU, py, ['nghia', 'tu', 'nghe', 'chu', 'tu', 'nghia']); })
      : ap.npt(levelId).then(function (T) { return boNp(T && T[lesson.fullPageUrl], SO_CAU); });
    tao.then(function (ds) {
      if (!ds || ds.length < SO_CAU) return;
      // trong luc tai, em da chuyen bai / buoc khac
      if (sec.hidden || ap.baiDang() !== lesson) return;
      if (sec.querySelector('.qn-the')) return;
      var the = document.createElement('div');
      the.className = 'qn-the';
      the.innerHTML =
        '<div class="qn-moi">' +
          '<span class="qn-ic" aria-hidden="true">⚡</span>' +
          '<div class="qn-moi-chu"><b><span class="qn-dai">Em đã biết phần này?</span><span class="qn-ngan">Đã biết?</span> Làm ' + SO_CAU + ' câu để qua nhanh</b>' +
          '<small>Đúng từ ' + CAN_DAT + '/' + SO_CAU + ' câu là bước “' + TEN_BUOC[buoc] + '” được tính xong. Mỗi ngày thử 1 lần.</small></div>' +
          '<button type="button" class="btn btn-ghost qn-nut" data-qn-bat>Thử ' + SO_CAU + ' câu</button>' +
        '</div><div class="qn-lam" data-qn-lam hidden></div>';
      // Nam duoi the 'Viec can lam' (app.js · veNhiemVu), gon 1 dong — viec chinh cua buoc van la hoc
      the.classList.add('qn-gon');
      var dau = sec.querySelector(':scope > .nv-buoc') || sec.querySelector('.vp-header');
      if (dau && dau.nextSibling) dau.parentNode.insertBefore(the, dau.nextSibling); else sec.appendChild(the);
      the.querySelector('[data-qn-bat]').addEventListener('click', function () {
        var l = docLs(KHOA_QN); l[khoaBuoc(lesson, buoc)] = homNay(); ghiLs(KHOA_QN, l);
        the.querySelector('.qn-moi').hidden = true;
        var hop = the.querySelector('[data-qn-lam]');
        hop.hidden = false;
        the.classList.add('is-lam');
        chay({ hop: hop, ds: ds, lesson: lesson, tieuDe: 'Qua nhanh', nguonSai: 'luyen',
          xong: function (soDung) { ketQua(the, buoc, levelId, lesson, soDung); } });
        the.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }
  function ketQua(the, buoc, levelId, lesson, soDung) {
    var ap = A();
    var dat = soDung >= CAN_DAT;
    the.classList.remove('is-lam');
    if (dat) {
      var cu = ap.diem(lesson)[buoc];
      // chi ghi khi buoc chua co diem xong that (khong ghi de ket qua hoc ky)
      if (!(cu && (cu.done || cu.total > 0) && !cu.qua)) ap.ghiDiem(lesson, buoc, { correct: soDung, total: SO_CAU, done: true, qua: 1 });
    }
    the.innerHTML = '<div class="qn-ket ' + (dat ? 'is-dat' : 'is-chua') + '" role="status">' +
      '<span class="qn-ic" aria-hidden="true">' + (dat ? '✓' : '📖') + '</span>' +
      '<div class="qn-moi-chu"><b>' + (dat ? 'Qua nhanh! Em đúng ' + soDung + '/' + SO_CAU + ' câu.' : 'Mình học kỹ phần này nhé — em đúng ' + soDung + '/' + SO_CAU + ' câu.') + '</b>' +
      '<small>' + (dat ? 'Bước “' + TEN_BUOC[buoc] + '” đã tính xong. Câu sai đã được lưu để em ôn lại. Em vẫn có thể học lại phần này bên dưới.'
        : 'Câu sai đã được lưu để em ôn lại. Học phần bên dưới rồi bước này sẽ được ✓.') + '</small></div>' +
      '<div class="qn-hang">' + (dat ? '<button type="button" class="btn btn-primary qn-nut" data-qn-tiep>Sang bước tiếp →</button>' : '') +
      '<button type="button" class="btn btn-ghost qn-nut" data-qn-dong>' + (dat ? 'Xem lại phần này' : 'Bắt đầu học') + '</button></div></div>';
    var t = the.querySelector('[data-qn-tiep]');
    if (t) t.addEventListener('click', function () { ap.tiep(levelId, lesson, buoc); });
    the.querySelector('[data-qn-dong]').addEventListener('click', function () {
      the.remove();
      var sec = document.getElementById(SEC[buoc]);
      if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    try { A().sfx(dat ? 'correct' : 'wrong'); } catch (e) { /* bo qua */ }
  }

  /* ================= 2) nho lai bai cu o dau trang bai ================= */
  var dangCu = null; // { url, the } — giu the dang lam khi lo trinh ve lai

  function theCu(levelId, lesson, list) {
    var ap = A();
    if (!ap || !list || !lesson) return;
    var url = lesson.fullPageUrl;
    // lo trinh ve lai (vd vua ghi diem) -> giu nguyen the dang co
    if (dangCu && dangCu.url === url && dangCu.the.isConnected) {
      if (dangCu.the.nextSibling !== list) list.parentNode.insertBefore(dangCu.the, list);
      return;
    }
    var cuEl = document.getElementById('qnNhoCu');
    if (cuEl) cuEl.remove();
    dangCu = null;
    if (Number(lesson.number) < 3 || ap.daXong(lesson)) return;
    if (docLs(KHOA_CU)[url] === homNay()) return;
    var truoc = ap.baiTruoc(levelId, lesson, 2).filter(function (l) { return ap.daHoc(l); });
    if (!truoc.length) return;
    var py = ap.coPy(levelId, lesson);
    Promise.all([
      Promise.all(truoc.map(function (l) { return ap.raw(l).then(function (d) { return { l: l, d: d }; }).catch(function () { return null; }); })),
      ap.npt(levelId).catch(function () { return null; })
    ]).then(function (r) {
      var nguon = r[0].filter(Boolean), T = r[1] || {};
      var npDs = [];
      nguon.forEach(function (x) {
        boNp(T[x.l.fullPageUrl], 2).forEach(function (c) { c.bai = x.l; npDs.push(c); });
      });
      var soNp = npDs.length ? 1 : 0;
      var tuDs = [];
      tron(nguon).forEach(function (x) {
        boTu(x.d.vocabData, SO_CAU_CU, py, tron(['nghia', 'tu', 'chu'])).forEach(function (c) { c.bai = x.l; tuDs.push(c); });
      });
      var ds = [], daTu = {};
      tron(tuDs).forEach(function (c) { if (ds.length < SO_CAU_CU - soNp && !daTu[c.v.zh]) { daTu[c.v.zh] = 1; ds.push(c); } });
      if (soNp) ds.push(tron(npDs)[0]);
      if (ds.length < SO_CAU_CU) return;
      ds = tron(ds);
      if (ap.baiDang() !== lesson || !list.isConnected || document.getElementById('qnNhoCu')) return;
      var tenBai = truoc.map(function (l) { return 'Bài ' + l.number; }).reverse().join(', ');
      var the = document.createElement('div');
      the.id = 'qnNhoCu';
      the.className = 'qn-the qn-the-cu';
      the.innerHTML =
        '<div class="qn-moi">' +
          '<span class="qn-ic" aria-hidden="true">🧠</span>' +
          '<div class="qn-moi-chu"><b>Nhớ lại bài cũ · 1 phút</b><small>3 câu nhanh từ ' + esc(tenBai) + ' trước khi học bài mới.' + (ap.coTaiKhoan() ? ' Đúng câu nào +1 ⭐ câu đó.' : '') + '</small></div>' +
          '<div class="qn-hang"><button type="button" class="btn btn-primary qn-nut" data-qn-bat>Bắt đầu</button>' +
          '<button type="button" class="btn btn-ghost qn-nut" data-qn-bo>Bỏ qua</button></div>' +
        '</div><div class="qn-lam" data-qn-lam hidden></div>';
      list.parentNode.insertBefore(the, list);
      dangCu = { url: url, the: the };
      function danhDau() { var l = docLs(KHOA_CU); l[url] = homNay(); ghiLs(KHOA_CU, l); }
      function dong() { danhDau(); the.remove(); dangCu = null; }
      the.querySelector('[data-qn-bo]').addEventListener('click', dong);
      the.querySelector('[data-qn-bat]').addEventListener('click', function () {
        danhDau();
        the.querySelector('.qn-moi').hidden = true;
        var hop = the.querySelector('[data-qn-lam]');
        hop.hidden = false;
        the.classList.add('is-lam');
        hop.insertAdjacentHTML('beforebegin', '<button type="button" class="qn-x" data-qn-x aria-label="Đóng phần nhớ lại bài cũ">✕</button>');
        the.querySelector('[data-qn-x]').addEventListener('click', dong);
        chay({ hop: hop, ds: ds, lesson: lesson, tieuDe: 'Nhớ lại bài cũ', nguonSai: 'luyen',
          saoKhoa: function (c) { return (c.bai || lesson).fullPageUrl + '|nho|' + bam(c.loai === 'tu' ? 't|' + c.v.zh + '|' + c.nhan : c.ma); },
          xong: function (soDung) {
            the.classList.remove('is-lam');
            var x = the.querySelector('[data-qn-x]'); if (x) x.remove();
            hop.innerHTML = '<div class="qn-ket ' + (soDung === ds.length ? 'is-dat' : 'is-chua') + '" role="status"><span class="qn-ic" aria-hidden="true">' + (soDung === ds.length ? '🌟' : '💪') + '</span>' +
              '<div class="qn-moi-chu"><b>Em nhớ ' + soDung + '/' + ds.length + ' câu' + (soDung === ds.length ? ' — giỏi lắm!' : '.') + '</b>' +
              '<small>' + (soDung === ds.length ? 'Bài cũ vẫn chắc. Học bài mới thôi!' : 'Câu quên đã được lưu để em ôn lại.') + '</small></div>' +
              '<div class="qn-hang"><button type="button" class="btn btn-primary qn-nut" data-qn-xong>Học bài mới →</button></div></div>';
            hop.querySelector('[data-qn-xong]').addEventListener('click', function () { the.remove(); dangCu = null; });
          } });
      });
    });
  }

  window.QuaNhanh = { buoc: theBuoc, hub: theCu, _thu: { boTu: boTu, boNp: boNp, cauNp: cauNp } };
})();
