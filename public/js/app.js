(function () {
  'use strict';

  // Ma phien ban cua lan deploy nay — may chu gan ?v=... vao the <script> cua
  // app.js. Cac file tai sau (ngu phap tung cap...) dung chung ma nay, khong thi
  // CDN Hostinger giu ban cu mai sau moi lan cap nhat du lieu.
  // Tu khi moi file co ?v= rieng (dau noi dung tung file), ma chung cua lan deploy nam o
  // /asset-map (window.__assetVersion + __assetMap) va data-av tren <html> (server.js).
  if (!window.__assetVersion) {
    try {
      var tuApp = (document.currentScript && document.currentScript.src) || '';
      window.__assetVersion = document.documentElement.getAttribute('data-av') ||
        (tuApp.match(/[?&]v=([^&#]+)/) || [])[1] || String(Date.now());
    } catch (e) { window.__assetVersion = String(Date.now()); }
  }
  // Xep cau: cach xep khac cung dung (我今年十岁 = 今年我十岁) — nap /js/xep-cau.js; chua nap xong thi so khop nguyen van
  function xepDung(placed, ans, words, alt) {
    return window.XepCau ? XepCau.dung(placed, ans, words, alt) : (placed === ans || (alt || []).indexOf(placed) >= 0);
  }
  setTimeout(function () {
    if (window.XepCau || document.querySelector('script[src*="/js/xep-cau.js"]')) return;
    var s = document.createElement('script'); s.src = window.__assetUrl ? window.__assetUrl('/js/xep-cau.js') : '/js/xep-cau.js';
    document.head.appendChild(s);
  }, 0);
  // URL kem ?v= cho file tu nap: dau rieng cua file (window.__assetMap tu /asset-map), thieu
  // thi ma chung — ma chung doi moi khi bat ky file nao doi nen khong bao gio dua ban cu.
  if (!window.__assetUrl) {
    window.__assetUrl = function (p) {
      var m = window.__assetMap, v = (m && m[p]) || window.__assetVersion || '1';
      return p + (p.indexOf('?') < 0 ? '?' : '&') + 'v=' + v;
    };
  }

  var STORAGE_KEYS = {
    visitedLessons: 'hyv_visited_lessons',
    studyDays: 'hyv_study_days',
    pinyinVisible: 'hyv_pinyin_visible',
    lessonScores: 'hyv_lesson_scores',
    auth: 'hyv_auth',
    visitorId: 'hyv_visitor_id',
    authPrompted: 'hyv_auth_prompted',
    reviewWrongWords: 'hyv_review_wrong_words',
    sfxOn: 'hyv_sfx_on',
    chuoiGiu: 'hyv_chuoi_giu' // the giu chuoi + ngay sua chuoi + so viec hoc hom nay (xem GIU_CHUOI)
  };

  // Diem that theo tung phan cua tung bai hoc, ghi lai khi hoc sinh hoan thanh
  // 1 luot quiz/game — dung cho man hinh "Ket qua cuoi bai".
  function recordLessonScore(lesson, section, data) {
    var xongTruoc = baiDaXong(lesson);
    var all = readJSON(STORAGE_KEYS.lessonScores, {});
    var ls = all[lesson.fullPageUrl] || {};
    ls[section] = data;
    all[lesson.fullPageUrl] = ls;
    writeJSON(STORAGE_KEYS.lessonScores, all);
    syncProgressToServer();
    // Ngay hoc (QUY_TAC_NGAY_HOC): xong 1 buoc lo trinh, hoac 1 luot bai tap tu 5 cau
    var laBuoc = pathEnabled(lesson) && pathStepsOf(lesson).some(function (s) { return s.key === section; });
    if (data && (data.done || data.total >= 5 || (laBuoc && data.total > 0))) markStudyDay();
    taskMark('learn'); // xong 1 phan bai hoc = viec (2) cua nhiem vu hom nay
    updatePathBar();
    if (!xongTruoc && baiDaXong(lesson)) chucMungXongBai(lesson);
    henKiemHuyHieu();
  }

  function recordGameScore(lesson, subtype, correct, total) {
    var xongTruoc = baiDaXong(lesson);
    var all = readJSON(STORAGE_KEYS.lessonScores, {});
    var ls = all[lesson.fullPageUrl] || {};
    var game = ls.game || {};
    // correct/total = lan lam gan nhat (bang xep hang cong theo 2 so nay, giu nguyen);
    // bc/bt = lan tot nhat — de buoc "Luyen tap" khong bi mat dau ✓ khi lam lai te hon
    var rec = { correct: correct, total: total };
    var prev = game[subtype];
    if (prev) {
      var pc = prev.bt > 0 ? Number(prev.bc) || 0 : Number(prev.correct) || 0;
      var pt = prev.bt > 0 ? prev.bt : prev.total;
      if (pt > 0 && (!(total > 0) || pc / pt > correct / total)) { rec.bc = pc; rec.bt = pt; }
    }
    game[subtype] = rec;
    ls.game = game;
    all[lesson.fullPageUrl] = ls;
    writeJSON(STORAGE_KEYS.lessonScores, all);
    syncProgressToServer();
    // Xong 1 tro luyen tap = xong buoc "Luyen tap" cua lo trinh -> tinh 1 ngay hoc
    if (total > 0) markStudyDay();
    taskMark('learn');
    updatePathBar();
    if (!xongTruoc && baiDaXong(lesson)) chucMungXongBai(lesson);
    henKiemHuyHieu();
  }

  function getLessonScores(lesson) {
    var all = readJSON(STORAGE_KEYS.lessonScores, {});
    return all[lesson.fullPageUrl] || {};
  }

  // Mot vai o trong Hub (vd "Luyen tap sach bai tap") ghi diem duoi 1 khoa
  // khac ten voi chinh tabId cua no — anh xa lai o day de biet tra cuu dau.
  var HUB_TAB_SCORE_KEY = { workbook: 'workbook-mocktest' };

  // Dung de hien dau "da lam" tren tung o trong Hub bai hoc, va tinh % tien
  // do tong the — doc lai dung du lieu diem da luu (hyv_lesson_scores), thay
  // vi 1 co "da hoc" nhi phan cho ca bai như truoc (khong bao gio cap nhat
  // khi hoc qua man hinh Hub, chi cap nhat khi mo trang bai hoc cu rieng).
  // So dang bai "Luyen tap" bai nay thuc su co noi dung (ghi lai khi mo man Luyen tap) —
  // bai chi co 1 dang thi chi can 1 dang
  function gameTypesAvail(url) {
    var m = readJSON('hyv_game_types', {});
    return (m && m[url]) || 0;
  }

  // Bai co "Bai tap SGK" khong: ghi lai khi tai du lieu bai (hyv_game_sgk); chua tai thi doan theo cap
  // (cap co dang 'sgk' trong LEVEL_GAME_TYPES). Co giao: phan Bai tap SGK la BAT BUOC o buoc Luyen tap.
  function coBaiTapSgk(lesson) {
    var url = (lesson && lesson.fullPageUrl) || '';
    var m = readJSON('hyv_game_sgk', {}) || {};
    if (url in m) return !!m[url];
    var cap = (url.match(/\/lessons\/([a-z0-9]+)-bai-\d+\.html$/) || [])[1] || 'hsk2';
    return (LEVEL_GAME_TYPES[cap] || []).indexOf('sgk') >= 0;
  }

  // Buoc "Luyen tap" xong khi: lam it nhat 2 dang bai, tong so cau dung (lan tot nhat
  // moi dang) tu 70% tro len. Truoc day chi can tra loi 1 cau la duoc danh dau ✓.
  function gameStepStatus(lesson) {
    var g = getLessonScores(lesson).game || {};
    var loai = 0, dung = 0, tong = 0;
    Object.keys(g).forEach(function (k) {
      var v = g[k];
      if (!v || !(v.total > 0)) return;
      var c = Math.max(0, Math.min(v.total, Number(v.correct) || 0)), t = v.total;
      if (v.bt > 0 && (Number(v.bc) || 0) / v.bt > c / t) { c = Math.max(0, Math.min(v.bt, Number(v.bc) || 0)); t = v.bt; }
      loai++; dung += c; tong += t;
    });
    var can = Math.min(2, gameTypesAvail(lesson.fullPageUrl) || 2);
    var pct = tong ? Math.round(dung / tong * 100) : 0;
    var datPct = tong > 0 && dung >= Math.ceil(tong * 0.7 - 1e-9);
    var lyDo = [];
    if (loai < can) lyDo.push('làm thêm ' + (can - loai) + ' dạng bài nữa');
    if (!datPct) lyDo.push('cần đúng từ 70% (hiện ' + pct + '%)');
    // Bai tap SGK bat buoc (neu bai co): phai lam xong phan nay
    var canSgk = coBaiTapSgk(lesson), daSgk = !!(g.sgk && g.sgk.total > 0);
    if (canSgk && !daSgk) lyDo.push('làm phần Bài tập SGK (bắt buộc)');
    return { tried: loai > 0, loai: loai, can: can, pct: pct, canSgk: canSgk, daSgk: daSgk,
      done: loai >= can && datPct && (!canSgk || daSgk), lyDo: lyDo.join(', ') };
  }

  function isHubTileDone(lesson, tabId) {
    var scores = getLessonScores(lesson);
    if (tabId === 'game') return gameStepStatus(lesson).done;
    // Sach bai tap co the ghi diem duoi 'workbook' (lam het cac cau) hoac
    // 'workbook-mocktest' (nop de thi thu) — co cai nao cung tinh la da lam.
    if (tabId === 'workbook') {
      return Object.keys(scores).some(function (k) {
        var v = scores[k];
        return k.indexOf('workbook') === 0 && v && (v.done || (typeof v.total === 'number' && v.total > 0));
      });
    }
    var key = HUB_TAB_SCORE_KEY[tabId] || tabId;
    var raw = scores[key];
    if (!raw) return false;
    if (raw.done) return true;
    if (typeof raw.total === 'number' && raw.total > 0) return true;
    return false;
  }

  function lessonHasAnyProgress(lesson) {
    return Object.keys(getLessonScores(lesson)).length > 0;
  }

  // "Da hoc" (2026-12-13): da LAM xong it nhat 1 phan cua bai. Chi mo trang ra xem, hoac moi ghep tranh
  // khoi dong, thi la "Dang hoc" — truoc day mo bai la tinh "Da hoc" nen co nhin vao tuong em hoc roi.
  function baiDaHoc(lesson) {
    return Object.keys(getLessonScores(lesson)).some(function (k) { return k !== 'warmup' && k !== 'page-warmup'; });
  }
  function baiDangMo(lesson) {
    if (readJSON(STORAGE_KEYS.visitedLessons, {})[lesson.fullPageUrl] || lessonHasAnyProgress(lesson)) return true;
    var last = getLastLesson();
    return !!last && last.lesson.fullPageUrl === lesson.fullPageUrl;
  }

  // Gui tong diem THAT (tinh tu du lieu that da luu) len server de xep
  // hang — chi khi hoc sinh da dang nhap that (co token). Khong lam gi
  // neu chua dang nhap (diem van luu local binh thuong).
  // Nhieu su kien co the goi ham nay gan nhu cung luc (vd 1 cu click vua
  // qua markStudyDay vua qua rvSaveWrongWords) — debounce 400ms de gop
  // lai thanh 1 request DUY NHAT, luon doc du lieu localStorage MOI NHAT
  // tai thoi diem no thuc su chay, tranh 2 request ghi de nhau (lost update).
  var syncProgressTimer = null;
  function syncProgressToServer() {
    clearTimeout(syncProgressTimer);
    syncProgressTimer = setTimeout(doSyncProgressToServer, 400);
  }
  function doSyncProgressToServer() {
    var auth = readJSON(STORAGE_KEYS.auth, null);
    if (!auth || !auth.token) return;

    var allScores = readJSON(STORAGE_KEYS.lessonScores, {});
    var totalCorrect = 0, totalQuestions = 0, lessonsDone = 0;
    Object.keys(allScores).forEach(function (lessonUrl) {
      var sections = allScores[lessonUrl];
      var hasAny = false;
      Object.keys(sections).forEach(function (key) {
        var val = sections[key];
        if (key === 'game') {
          Object.keys(val).forEach(function (sub) {
            totalCorrect += val[sub].correct;
            totalQuestions += val[sub].total;
            hasAny = true;
          });
        } else if (typeof val.total === 'number') {
          totalCorrect += val.correct;
          totalQuestions += val.total;
          hasAny = true;
        } else if (val.done) {
          hasAny = true;
        }
      });
      if (hasAny) lessonsDone++;
    });
    var studyDays = readJSON(STORAGE_KEYS.studyDays, []);
    var streak = computeStreak(studyDays);
    var reviewWrongWords = readJSON(STORAGE_KEYS.reviewWrongWords, {});
    var giu = docGiu();

    return fetch('/api/scores/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + auth.token },
      body: JSON.stringify({
        totalCorrect: totalCorrect, totalQuestions: totalQuestions, streak: streak, lessonsDone: lessonsDone,
        studyDays: studyDays, lessonScores: allScores, reviewWrongWords: reviewWrongWords,
        srs: srsForSync(),
        // ngay da dung the giu chuoi / da sua chuoi (may chu chi nhan khi em con the)
        chuoiGiu: { dung: giu.dung.slice(-20), sua: giu.sua.slice(-20) }
      })
    }).then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d && d.progress && d.progress.chuoiGiu) napGiuTuMay(d.progress.chuoiGiu); })
      .catch(function () {});
  }

  // Gop tien do tu server (chuoi ngay hoc + diem tung bai) vao du lieu
  // dang co tren thiet bi nay, de dang nhap cung 1 tai khoan tren may
  // tinh hay dien thoai deu thay CUNG mot chuoi ngay hoc / diem so —
  // khong bao gio ghi de mat du lieu, chi gop (union) hai ben.
  function mergeProgressFromServer(progress) {
    if (!progress) return;
    var localDays = readJSON(STORAGE_KEYS.studyDays, []);
    var mergedDays = localDays.slice();
    (progress.studyDays || []).forEach(function (d) {
      if (mergedDays.indexOf(d) === -1) mergedDays.push(d);
    });
    writeJSON(STORAGE_KEYS.studyDays, mergedDays);

    var localScores = readJSON(STORAGE_KEYS.lessonScores, {});
    var mergedScores = {};
    Object.keys(localScores).forEach(function (k) { mergedScores[k] = localScores[k]; });
    Object.keys(progress.lessonScores || {}).forEach(function (k) { mergedScores[k] = progress.lessonScores[k]; });
    writeJSON(STORAGE_KEYS.lessonScores, mergedScores);

    var localReviewWords = readJSON(STORAGE_KEYS.reviewWrongWords, {});
    var mergedReviewWords = {};
    Object.keys(localReviewWords).forEach(function (k) { mergedReviewWords[k] = localReviewWords[k]; });
    Object.keys(progress.reviewWrongWords || {}).forEach(function (k) { mergedReviewWords[k] = progress.reviewWrongWords[k]; });
    writeJSON(STORAGE_KEYS.reviewWrongWords, mergedReviewWords);

    rsMergeFromServer(progress.resumeState);
    srsMergeFromServer(progress.srs);
    soTayDongBo();
    if (progress.chuoiGiu) napGiuTuMay(progress.chuoiGiu, true);

    // Du lieu cu vua gop ve: huy hieu dat duoc tu lich su nay ghi lai im lang (khong chuc mung lai)
    tienDoDaGop = true;
    gieoHuyHieuLai = true;
    renderStreak();
    renderStatTiles();
    renderLevelCards();
  }

  // Khi mo trang va da co phien dang nhap san (tu lan truoc), keo tien
  // do moi nhat tu server ve ngay — de neu vua hoc tren thiet bi khac,
  // thiet bi nay cung thay chuoi ngay hoc/diem cap nhat ma khong can
  // hoc lai. Neu server bao phien het han (token cu), tu dong dang xuat.
  function refreshProgressFromServer() {
    var auth = readJSON(STORAGE_KEYS.auth, null);
    if (!auth || !auth.token) return;
    fetch('/api/auth/me', { headers: { 'Authorization': 'Bearer ' + auth.token } })
      .then(function (r) {
        if (r.status !== 200) daCoTienDoMay();
        if (r.status === 401) {
          // Server khong con phien nay (da dang xuat o thiet bi khac, hoac
          // tai khoan bi xoa) — bao ro cho hoc sinh thay vi lang le dang xuat.
          localStorage.removeItem(STORAGE_KEYS.auth); baoDoiDangNhap();
          renderUserChip();
          renderAuthBanner();
          showToast('Phiên đăng nhập trước đã hết hạn, vui lòng đăng nhập lại.');
          return null;
        }
        return r.json();
      })
      .then(function (data) {
        if (!data) return;
        if (data.user) {
          var a2 = readJSON(STORAGE_KEYS.auth, null);
          if (a2 && a2.user && (a2.user.capHoc || '') !== (data.user.capHoc || '')) { a2.user.capHoc = data.user.capHoc || ''; writeJSON(STORAGE_KEYS.auth, a2); renderLevelCards(); }
        }
        if (data.progress) mergeProgressFromServer(data.progress);
        else daCoTienDoMay();
        syncProgressToServer();
      })
      .catch(daCoTienDoMay);
  }

  // Tien do tren may nay da "chot" (da gop tu may chu, hoac khong lay duoc) — tu day moi
  // ghi huy hieu moi dat va moi xet the "Chao mung quay lai" (tranh bao nham khi du lieu
  // cua thiet bi khac chua ve toi).
  var tienDoDaGop = !(readJSON(STORAGE_KEYS.auth, null) || {}).token;
  var gieoHuyHieuLai = false;
  function daCoTienDoMay() {
    if (tienDoDaGop) return;
    tienDoDaGop = true;
    try { renderStreak(); renderBadges(); } catch (e) { /* bo qua */ }
  }

  /* ---------------- Analytics (luot truy cap + thoi gian hoc, gui ve server) ---------------- */

  function getVisitorId() {
    var id = localStorage.getItem(STORAGE_KEYS.visitorId);
    if (id) return id;
    id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() :
      'v-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
    try { localStorage.setItem(STORAGE_KEYS.visitorId, id); } catch (e) {}
    return id;
  }

  // Cac khoa luu tien do RIENG cua nguoi dang hoc — xoa khi dang xuat
  var KHOA_TIEN_DO = ['hyv_visited_lessons', 'hyv_study_days', 'hyv_lesson_scores', 'hyv_review_wrong_words', 'hyv_srs',
    'hyv_daily_tasks', 'hyv_day_sec', 'hyv_last_lesson', 'hyv_resume', 'hyv_quick_review', 'hyv_wb_answers', 'hyv_khoi_dong', 'hyv_level_pick',
    'hyv_srs_gram', 'hyv_badges', 'hyv_comeback', 'hyv_ohn', 'hyv_cau_sai', 'hyv_so_tu', 'hyv_muc_tieu', 'hyv_tn_man', 'hyv_chuoi_giu', 'hyv_chu_sai', 'hyv_ke_hoach_thi'];
  function xoaTienDoTrenMay() {
    KHOA_TIEN_DO.forEach(function (k) { try { localStorage.removeItem(k); } catch (e) { /* bo qua */ } });
    // Ky luc tung tro o San choi chu Han (/game): hyv_tn_kl_<tro>
    try {
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i);
        if (k && k.indexOf('hyv_tn_kl_') === 0) localStorage.removeItem(k);
      }
    } catch (e) { /* bo qua */ }
  }

  function currentUserId() {
    var auth = readJSON(STORAGE_KEYS.auth, null);
    return auth && auth.user ? auth.user.id : null;
  }

  function initAnalytics() {
    var visitorId = getVisitorId();
    fetch('/api/track/visit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitorId: visitorId })
    }).catch(function () {});

    var HEARTBEAT_MS = 60000;
    setInterval(function () {
      if (document.hidden) return;
      var hbAuth = readJSON(STORAGE_KEYS.auth, null), hbH = { 'Content-Type': 'application/json' };
      if (hbAuth && hbAuth.token) hbH.Authorization = 'Bearer ' + hbAuth.token; // may chu lay em la ai tu phien dang nhap
      fetch('/api/track/heartbeat', {
        method: 'POST',
        headers: hbH,
        body: JSON.stringify({ visitorId: visitorId, userId: currentUserId(), seconds: HEARTBEAT_MS / 1000 })
      }).catch(function () {});
    }, HEARTBEAT_MS);
  }

  /* ---------------- Utilities ---------------- */

  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }

  function $all(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  // Goi y an mac dinh: nhieu goi y tieng Viet chinh la nghia cua tu can dien
  // ("(có)", "(đừng)") hoac goi ten chuc nang ngu phap -> hien san thi lo dap an.
  // An sau nut "💡 Gợi ý", hoc sinh bam moi hien (bat su kien o muc document).
  function hintBtnHtml(hint) {
    if (!hint) return '';
    return '<span class="hint-wrap"><button type="button" class="hint-btn" aria-expanded="false">💡 Gợi ý</button>' +
      '<span class="hint-text" hidden>' + hint + '</span></span>';
  }
  // Cau trac nghiem dang "你家＿＿几口人？(có)": tach goi y trong ngoac o cuoi cau
  function tachGoiY(text) {
    var s = String(text || '');
    var m = s.match(/\s*[（(]([^（）()]*[A-Za-zÀ-ỹ][^（）()]*)[）)]\s*$/);
    if (!m || !/＿|_{2,}/.test(s.slice(0, m.index))) return { q: s, hint: '' };
    return { q: s.slice(0, m.index), hint: '(' + m[1] + ')' };
  }
  // Giai thich cua 1 cau bai tap: du lieu bai co the dat ten exp / why / giai
  function giaiThichCua(q) {
    if (!q) return '';
    var s = q.exp || q.why || q.giai || '';
    return typeof s === 'string' ? s.trim() : '';
  }
  // Ban ngan khi tra loi dung: cau dau tien cua loi giai (toi da ~110 ky tu)
  function giaiThichNgan(s) {
    s = String(s || '');
    var m = s.match(/^[\s\S]*?[.!?。！？](?=\s|$)/);
    var t = m && m[0].length >= 12 ? m[0] : s;
    if (t.length > 110) t = t.slice(0, 108).replace(/\s+\S*$/, '') + '…';
    return t;
  }
  // Dong "💡 giai thich" in duoi phan phan hoi: sai -> day du, dung -> ban ngan
  function giaiThichHtml(q, dung) {
    var s = giaiThichCua(q);
    if (!s) return '';
    return '<div class="ex-why' + (dung ? ' is-ngan' : '') + '">💡 ' + fqText(dung ? giaiThichNgan(s) : s) + '</div>';
  }
  // Cau em vua lam sai -> kho "Cau em tung sai" (cau-sai.js), de ke hoach "📅 Hom nay em on gi" cho lam lai
  function ghiCauSai(c, src, lesson) {
    if (rsRestoring) return; // dang dung lai bai lam do (bam lai cac cau cu) -> khong ghi lai lan sai cu
    try {
      var l = lesson || currentHubLesson;
      if (!window.CauSai || !l || !l.fullPageUrl) return;
      var info = lessonByUrl(l.fullPageUrl);
      window.CauSai.ghi(c, { url: l.fullPageUrl, lv: info ? info.levelId : '', src: src });
    } catch (e) { /* bo qua */ }
  }

  document.addEventListener('click', function (e) {
    var b = e.target && e.target.closest ? e.target.closest('.hint-btn') : null;
    if (!b) return;
    e.stopPropagation();
    var t = b.nextElementSibling;
    if (!t) return;
    var show = t.hidden;
    t.hidden = !show;
    b.setAttribute('aria-expanded', show ? 'true' : 'false');
    b.classList.toggle('open', show);
  });

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  // Bao cho cac o khac tren trang (tin-ngay.js, hop-qua.js, home-moi.js...) khi em dang nhap / dang xuat — thay cho hoi lai moi 3 giay
  function baoDoiDangNhap() {
    try { window.dispatchEvent(new CustomEvent('hyv:auth')); } catch (e) { /* trinh duyet cu */ }
  }
  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* localStorage unavailable (private mode, quota) - fail silently for demo mode */
    }
    if (key === STORAGE_KEYS.auth) baoDoiDangNhap();
  }

  /* ---------------- Ghi nho bai dang lam do: quay lai la lam tiep ----------------
     hyv_resume = { "<lessonUrl>": { "<phan>": { t: ms, v: trang thai } } }
     Moi phan nho trong bai (tu vung tung che do, ngu phap, hoi thoai, nghe, noi,
     game, dich, khoi dong, sach bai tap, on tap nhanh) tu luu trang thai cua minh
     sau moi cau tra loi. v = null nghia la "da xoa" (lam xong / bam lam lai) —
     van giu moc thoi gian de lan dong bo sau xoa luon ban cu tren thiet bi khac.
     Da dang nhap thi gui len may chu (/api/resume/sync) de doi may van lam tiep. */
  var RESUME_KEY = 'hyv_resume';
  var RESUME_TTL = 90 * 864e5;
  var RESUME_TOMBSTONE_TTL = 30 * 864e5;
  var rsDirty = {};
  var rsSyncTimer = null;
  var rsRestoring = 0;   // > 0: dang dung lai bai cu -> khong ghi de, khong phat am thanh
  var sfxMuted = 0;

  function rsStore() { return readJSON(RESUME_KEY, {}); }

  function rsUrl(lesson) {
    var l = lesson || currentHubLesson;
    return l && l.fullPageUrl ? l.fullPageUrl : null;
  }

  function rsGet(part, lesson) {
    var url = rsUrl(lesson);
    if (!url) return null;
    var entry = (rsStore()[url] || {})[part];
    if (!entry || entry.v == null || Date.now() - entry.t > RESUME_TTL) return null;
    return entry.v;
  }

  function rsWrite(part, value, lesson) {
    var url = rsUrl(lesson);
    if (!url || rsRestoring) return;
    var all = rsStore();
    var cur = all[url] && all[url][part];
    if (value == null && (!cur || cur.v == null)) return;
    all[url] = all[url] || {};
    all[url][part] = { t: Date.now(), v: value == null ? null : value };
    writeJSON(RESUME_KEY, all);
    rsDirty[url] = true;
    clearTimeout(rsSyncTimer);
    rsSyncTimer = setTimeout(function () { rsFlush(false); }, 1500);
  }
  function rsSet(part, value, lesson) { rsWrite(part, value, lesson); }
  function rsClear(part, lesson) { rsWrite(part, null, lesson); }

  // Bai nay con phan nao dang lam do bat dau bang 1 trong cac tien to?
  function rsHasPrefix(lesson, prefixes) {
    var url = rsUrl(lesson);
    var parts = (url && rsStore()[url]) || {};
    return Object.keys(parts).some(function (k) {
      var e = parts[k];
      if (!e || e.v == null || Date.now() - e.t > RESUME_TTL) return false;
      return prefixes.some(function (p) { return k === p || k.indexOf(p) === 0; });
    });
  }

  function rsPrune(all) {
    var now = Date.now();
    Object.keys(all).forEach(function (url) {
      var parts = all[url];
      if (!parts || typeof parts !== 'object') { delete all[url]; return; }
      Object.keys(parts).forEach(function (k) {
        var e = parts[k];
        if (!e || typeof e.t !== 'number' || now - e.t > RESUME_TTL || (e.v == null && now - e.t > RESUME_TOMBSTONE_TTL)) delete parts[k];
      });
      if (!Object.keys(parts).length) delete all[url];
    });
    return all;
  }

  function rsFlush(keepalive) {
    var urls = Object.keys(rsDirty);
    var auth = readJSON(STORAGE_KEYS.auth, null);
    if (!urls.length || !auth || !auth.token) return;
    var all = rsStore();
    var payload = {};
    urls.forEach(function (u) { if (all[u]) payload[u] = all[u]; });
    rsDirty = {};
    fetch('/api/resume/sync', {
      method: 'POST',
      keepalive: !!keepalive,
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + auth.token },
      body: JSON.stringify({ resumeState: payload })
    }).then(function (r) {
      if (!r.ok) urls.forEach(function (u) { rsDirty[u] = true; });
    }).catch(function () {
      urls.forEach(function (u) { rsDirty[u] = true; });
    });
  }

  // Gop ban tren may chu voi ban tren may nay: moi phan lay ban moi hon.
  // Phan nao may nay moi hon thi danh dau de gui nguoc len.
  function rsMergeFromServer(serverState) {
    if (!serverState || typeof serverState !== 'object') return;
    var local = rsStore();
    Object.keys(serverState).forEach(function (url) {
      var sParts = serverState[url] || {};
      local[url] = local[url] || {};
      Object.keys(sParts).forEach(function (k) {
        var s = sParts[k], l = local[url][k];
        if (s && typeof s.t === 'number' && (!l || s.t > l.t)) local[url][k] = s;
      });
    });
    Object.keys(local).forEach(function (url) {
      var sParts = serverState[url] || {};
      Object.keys(local[url] || {}).forEach(function (k) {
        var s = sParts[k], l = local[url][k];
        if (l && (!s || l.t > s.t)) rsDirty[url] = true;
      });
    });
    writeJSON(RESUME_KEY, rsPrune(local));
    if (Object.keys(rsDirty).length) {
      clearTimeout(rsSyncTimer);
      rsSyncTimer = setTimeout(function () { rsFlush(false); }, 1500);
    }
  }

  // Dung lai bai cu: khong luu de, khong keu tieng dung/sai
  function rsQuiet(fn) {
    rsRestoring++;
    sfxMuted++;
    try { fn(); } finally {
      rsRestoring--;
      setTimeout(function () { sfxMuted--; }, 80);
    }
  }

  function rsEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  // Dong thong bao "Da khoi phuc bai lam do" ngay tren noi dung phan dang hoc
  function rsNotice(contentSel, text, onRestart) {
    var content = $(contentSel);
    if (!content || !content.parentNode) return;
    rsHideNotice(contentSel);
    var el = document.createElement('div');
    el.className = 'rs-notice';
    el.id = 'rsNotice-' + content.id;
    el.setAttribute('role', 'status');
    el.innerHTML =
      '<span class="rs-notice-icon" aria-hidden="true">↺</span>' +
      '<span class="rs-notice-text">' + text + '</span>' +
      '<button type="button" class="rs-notice-restart">Làm lại từ đầu</button>' +
      '<button type="button" class="rs-notice-close" aria-label="Ẩn thông báo">×</button>';
    content.parentNode.insertBefore(el, content);
    $('.rs-notice-restart', el).addEventListener('click', function () {
      el.remove();
      onRestart();
    });
    $('.rs-notice-close', el).addEventListener('click', function () { el.remove(); });
  }

  function rsHideNotice(contentSel) {
    var content = $(contentSel);
    if (!content) return;
    var old = document.getElementById('rsNotice-' + content.id);
    if (old) old.remove();
  }

  // Chu go dang do (dien tu, dich cau...): luu sau khi ngung go 0,6 giay
  var rsTypeTimers = {};
  function rsDebounce(key, fn) {
    clearTimeout(rsTypeTimers[key]);
    rsTypeTimers[key] = setTimeout(fn, 600);
  }

  function pgbSnap(id) {
    var st = pgbState[id];
    return st ? st.results.slice() : [];
  }
  function pgbLoad(id, results, total) {
    if (Array.isArray(results) && results.length === total) pgbState[id] = { results: results.slice(), streak: 0 };
    else pgbInit(id, total);
  }

  var toastTimer;
  function showToast(message) {
    var toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function dateKey(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  // MOT quy tac "ngay hoc" cho ca trang (chuoi ngay hoc, so streak gui len may chu):
  // xong 1 luot on tap (srsFinish, rvQuizStep), HOAC 1 buoc lo trinh bai (recordLessonScore
  // / recordGameScore), HOAC lam tu 5 cau bai tap trong ngay (pgbRecord, tro choi /game,
  // bai tap tren trang bai hoc day du). Mo trang, bam lung tung hay doc thanh ngu KHONG tinh.
  var QUY_TAC_NGAY_HOC = 'Chỉ cần 1 việc nhỏ là hôm nay được tính 1 ngày học: xong 1 bước trong lộ trình bài học, 1 lượt ôn tập, hoặc trả lời từ 5 câu (ôn tập, bài tập hay trò chơi ở Sân chơi chữ Hán đều được). Chỉ mở trang ra xem thì chưa tính nhé.';
  var QUY_TAC_NGHI_PHEP = 'Ngày nghỉ phép: mỗi tuần (thứ Hai – Chủ nhật) em được nghỉ 1 ngày mà chuỗi vẫn giữ, nếu tuần đó hoặc tuần trước em học từ 5 ngày trở lên.';
  var QUY_TAC_THE_GIU = 'Thẻ giữ chuỗi 🧊: em giữ được tối đa 2 thẻ, mỗi thẻ đổi bằng 50 ⭐ (sao chăm chỉ dùng chung với nông trại). Hôm nào em lỡ nghỉ mà không còn ngày nghỉ phép, thẻ tự giữ chuỗi cho em — không cần bấm gì.';
  var QUY_TAC_SUA = 'Sửa chuỗi 🔧: nếu hôm qua em lỡ nghỉ mà không có thẻ, hôm nay em vẫn sửa được: học 1 việc như mọi ngày rồi làm thêm 1 việc nữa (1 bước bài học, 1 lượt ôn hoặc 5 câu) là chuỗi cũ được giữ lại. Ngày nghỉ phép, ngày dùng thẻ và ngày đã sửa giữ chuỗi nhưng không cộng thêm ngày.';

  function markStudyDay() {
    var days = readJSON(STORAGE_KEYS.studyDays, []);
    var key = dateKey(new Date());
    ghiViecHoc();
    if (days.indexOf(key) === -1) {
      days.push(key);
      writeJSON(STORAGE_KEYS.studyDays, days);
      syncProgressToServer();
      henKiemHuyHieu();
    }
    xetSuaChuoi(true);
  }

  // Dem cau tra loi trong ngay (moi bai tap dung pgbRecord, cau on tap): moi 5 cau = 1 viec hoc
  // (5 cau dau tien = 1 ngay hoc; 5 cau tiep theo = "lam them 1 viec" de sua chuoi)
  var SO_CAU_NGAY_HOC = 5;
  function demCauNgayHoc() {
    var t = taskLog();
    t.cau = (t.cau || 0) + 1;
    writeJSON(TASK_KEY, t);
    if (t.cau % SO_CAU_NGAY_HOC === 0) markStudyDay();
  }

  /* ---------------- Streak biet tha thu (2026-12-24): the giu chuoi + sua chuoi ----------------
     hyv_chuoi_giu = { the: so the dang giu (may chu quyet voi em da dang nhap), dung: [ngay da dung the],
     sua: [ngay da sua], hd: { d: ngay, n: so viec hoc hom nay, t: ms }, vuaDung: { ngay, so }, vuaSua: { ngay, chuoi } }.
     Ngay trong dung / sua giu chuoi nhung KHONG cong them vao so ngay (giong ngay nghi phep). May chu: chuoi-giu.js. */
  var GIU_CHUOI = { toiDa: 2, gia: 50 };
  var VIEC_GOP_MS = 30000; // 2 lan ghi cach nhau duoi 30 giay (vd cau thu 5 + xong buoc) = cung 1 viec
  function docGiu() {
    var g = readJSON(STORAGE_KEYS.chuoiGiu, null) || {};
    var ds = function (a) { return Array.isArray(a) ? a.filter(function (k) { return typeof k === 'string' && k.length === 10; }) : []; };
    return { the: Math.max(0, Math.min(GIU_CHUOI.toiDa, Number(g.the) || 0)), dung: ds(g.dung), sua: ds(g.sua),
      hd: g.hd && typeof g.hd === 'object' ? g.hd : null, vuaDung: g.vuaDung || null, vuaSua: g.vuaSua || null };
  }
  function ghiGiu(g) { writeJSON(STORAGE_KEYS.chuoiGiu, g); }
  function phuCua(g) {
    var m = {};
    g.dung.forEach(function (k) { m[k] = 'the'; });
    g.sua.forEach(function (k) { m[k] = 'sua'; });
    return m;
  }
  // So viec hoc hom nay (1 buoc bai, 1 luot on, moi 5 cau)
  function ghiViecHoc() {
    var g = docGiu(), hn = dateKey(new Date()), now = Date.now();
    if (!g.hd || g.hd.d !== hn) g.hd = { d: hn, n: 0, t: 0 };
    if (now - (Number(g.hd.t) || 0) > VIEC_GOP_MS) g.hd.n = (Number(g.hd.n) || 0) + 1;
    g.hd.t = now;
    ghiGiu(g);
  }
  function viecHomNay(g) { return g.hd && g.hd.d === dateKey(new Date()) ? Number(g.hd.n) || 0 : 0; }
  // Trang thai may chu (the con lai = may chu quyet). luonGop: true khi gop tien do luc dang nhap / mo trang
  function napGiuTuMay(x, luonGop) {
    if (!x || typeof x !== 'object') return;
    var g = docGiu(), truoc = JSON.stringify([g.the, g.dung, g.sua]);
    var mayDung = Array.isArray(x.dung) ? x.dung : [], maySua = Array.isArray(x.sua) ? x.sua : [];
    // ngay dung the tren may nay chua kip len may chu thi van tru vao so the
    var choGui = g.dung.filter(function (k) { return mayDung.indexOf(k) < 0; }).length;
    g.the = Math.max(0, Math.min(GIU_CHUOI.toiDa, (Number(x.the) || 0) - choGui));
    g.dung = g.dung.concat(mayDung.filter(function (k) { return typeof k === 'string' && g.dung.indexOf(k) < 0; })).sort();
    g.sua = g.sua.concat(maySua.filter(function (k) { return typeof k === 'string' && g.sua.indexOf(k) < 0; })).sort();
    if (x.gia) GIU_CHUOI.gia = Number(x.gia) || GIU_CHUOI.gia;
    ghiGiu(g);
    if (!luonGop && truoc !== JSON.stringify([g.the, g.dung, g.sua]) && $('#home') && !$('#home').hidden) renderStreak();
  }
  // Tu dung the cho (nhung) ngay vua lo neu chuoi se dut va ngay nghi phep khong giu duoc.
  // Chi chay khi tien do da gop tu may chu (tranh dung the vi du lieu thiet bi khac chua ve).
  function xetGiuChuoi() {
    if (!tienDoDaGop) return;
    var g = docGiu();
    if (!(g.the > 0)) return;
    var set = boNgayHoc(readJSON(STORAGE_KEYS.studyDays, [])), phu = phuCua(g);
    var homQua = ngayLui(new Date(), 1), cur = homQua, lo = [];
    while (lo.length < 4 && !set[dateKey(cur)] && !phu[dateKey(cur)]) { lo.push(dateKey(cur)); cur = ngayLui(cur, 1); }
    if (!lo.length || lo.length >= 4) return;                   // khong lo / nghi qua lau (2 the + 1 nghi phep la toi da)
    if (chuoiKetThucTai(set, homQua, phu).streak > 0) return;    // ngay nghi phep da giu
    if (!(chuoiKetThucTai(set, cur, phu).streak > 0)) return;    // truoc do khong co chuoi de giu
    for (var n = 1; n <= Math.min(g.the, lo.length); n++) {
      var thu = Object.assign({}, phu);
      lo.slice(0, n).forEach(function (k) { thu[k] = 'the'; });
      if (chuoiKetThucTai(set, homQua, thu).streak > 0) {
        g.the -= n;
        g.dung = g.dung.concat(lo.slice(0, n)).sort();
        g.vuaDung = { ngay: dateKey(new Date()), so: n };
        ghiGiu(g);
        syncProgressToServer();
        return;
      }
    }
  }
  // Hom qua lo va khong co gi giu: { ngay: hom qua, chuoi: so ngay se giu lai neu sua } — null neu khong can / khong sua duoc
  function coTheSuaChuoi(set, phu) {
    var homQua = ngayLui(new Date(), 1), k = dateKey(homQua);
    if (set[k] || phu[k]) return null;
    if (chuoiKetThucTai(set, homQua, phu).streak > 0) return null;
    var thu = Object.assign({}, phu);
    thu[k] = 'sua';
    var n = chuoiKetThucTai(set, homQua, thu).streak;
    return n >= 2 ? { ngay: k, chuoi: n } : null; // chuoi 1 ngay thi khoi sua, hom nay bat dau lai cung vay
  }
  // Du 2 viec hoc hom nay (1 viec cua hom nay + 1 viec them) -> giu lai ngay hom qua
  function xetSuaChuoi(baoNgay) {
    var g = docGiu();
    if (viecHomNay(g) < 2) return false;
    var sua = coTheSuaChuoi(boNgayHoc(readJSON(STORAGE_KEYS.studyDays, [])), phuCua(g));
    if (!sua) return false;
    g.sua = g.sua.concat([sua.ngay]).sort();
    g.vuaSua = { ngay: dateKey(new Date()), chuoi: sua.chuoi };
    ghiGiu(g);
    syncProgressToServer();
    if (baoNgay) showToast('🔧 Sửa chuỗi xong! Chuỗi ' + sua.chuoi + ' ngày của em được giữ lại.');
    if ($('#home') && !$('#home').hidden) renderStreak();
    return true;
  }
  // Doi sao lay 1 the giu chuoi (chi em da dang nhap — sao luu tren may chu)
  function muaTheGiu(btn) {
    var auth = readJSON(STORAGE_KEYS.auth, null);
    if (!auth || !auth.token) { showToast('Đăng nhập để tích sao và đổi thẻ giữ chuỗi nhé.'); return; }
    if (btn) btn.disabled = true;
    fetch('/api/chuoi-giu/mua', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + auth.token }, body: '{}' })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (x) {
        if (!x.ok) { showToast((x.d && x.d.error) || 'Chưa đổi được thẻ, em thử lại sau nhé.'); if (btn) btn.disabled = false; return; }
        napGiuTuMay(x.d, true);
        showToast('🧊 Đã đổi 1 thẻ giữ chuỗi (−' + (x.d.gia || GIU_CHUOI.gia) + ' ⭐). Em đang có ' + x.d.the + '/' + x.d.toiDa + ' thẻ.');
        renderStreak();
      })
      .catch(function () { showToast('Mạng đang chập chờn, em thử lại sau nhé.'); if (btn) btn.disabled = false; });
  }

  /* ---------------- Sidebar nav ---------------- */

  function initSidebar() {
    var sidebar = $('#appSidebar');
    var scrim = $('#appScrim');
    var toggle = $('#sidebarToggle');

    function openSidebar() {
      sidebar.classList.add('is-open');
      scrim.classList.add('is-visible');
      toggle.setAttribute('aria-expanded', 'true');
    }
    function closeSidebar() {
      sidebar.classList.remove('is-open');
      scrim.classList.remove('is-visible');
      toggle.setAttribute('aria-expanded', 'false');
    }
    toggle.addEventListener('click', function () {
      sidebar.classList.contains('is-open') ? closeSidebar() : openSidebar();
    });
    scrim.addEventListener('click', closeSidebar);
    // Mot listener chung: bam muc menu / cap do (ke ca cac nut cap do ve lai sau, muc them luc chay
    // nhu "Bật thông báo") thi dong ngan keo — tru nut mo/dong danh sach "Cấp độ"
    sidebar.addEventListener('click', function (e) {
      var item = e.target.closest && e.target.closest('.app-nav-item, .app-nav-subitem, .app-logo, .app-sidebar-user');
      // (khong kiem tra sidebar.contains: bam cap do thi danh sach cap do ve lai, nut vua bam da roi khoi trang)
      if (!item || item.classList.contains('app-nav-expand')) return;
      if (sidebar.classList.contains('is-open')) closeSidebar();
    });

    // Muc "Cap do" luon mo san, hien du cac cap (co Thuy 2026-12-15: "cho hien ra khong can an di")

    initCaiDatTren();
  }

  /* Dien thoai (<= 640px): thanh tren chi con ngoi sao + Pinyin (co chu) + nut Cai dat; nen toi / giong doc / am thanh
     nam trong hop Cai dat, moi nut co ten day du. May rong: cac nut ve lai thanh tren nhu cu. Nut giong doc do
     doc-zh.js gan sau nen xep lai moi lan mo hop. */
  function initCaiDatTren() {
    var nut = $('#topCaiDat'), hop = $('#topCaiDatHop'), thanh = $('.top-toggles');
    if (!nut || !hop || !thanh) return;
    var mq = window.matchMedia ? matchMedia('(max-width: 640px)') : null;
    var IDS = ['themeToggle', 'sfxToggle', 'tocDocToggle'];
    function xep() {
      var dt = !!(mq && mq.matches), pin = $('#pinyinToggle');
      IDS.forEach(function (id) {
        var b = document.getElementById(id);
        if (!b) return;
        if (dt && b.parentNode !== hop) hop.appendChild(b);
        else if (!dt && b.parentNode === hop) thanh.insertBefore(b, pin && pin.parentNode === thanh ? pin : nut);
      });
      if (!dt) dong();
    }
    function dong() { hop.hidden = true; nut.setAttribute('aria-expanded', 'false'); }
    nut.addEventListener('click', function (e) {
      e.stopPropagation();
      xep();
      hop.hidden = !hop.hidden;
      nut.setAttribute('aria-expanded', String(!hop.hidden));
    });
    document.addEventListener('click', function (e) { if (!hop.hidden && !hop.contains(e.target) && e.target !== nut) dong(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !hop.hidden) { dong(); nut.focus(); } });
    window.addEventListener('scroll', function () { if (!hop.hidden) dong(); }, { passive: true });
    if (mq) { if (mq.addEventListener) mq.addEventListener('change', xep); else if (mq.addListener) mq.addListener(xep); }
    xep();
    setTimeout(xep, 0);
    window.addEventListener('load', xep);
  }

  /* Menu trai chia nhom giong trang chu (NHOM_CAP): giao trinh moi dung truoc, nang cao va giao trinh cu gap lai
     — truoc day 11 cap mot cot, "HSK 1" cu nam tren "HSK 1 (3.0 Mới)" nen rat de bam nham. */
  function renderLevelSubmenu() {
    var wrap = $('#levelsSubmenu');
    wrap.innerHTML = '';
    NHOM_CAP.forEach(function (nh) {
      var ids = nh.ids.filter(function (id) { return DASHBOARD_LEVEL_IDS.indexOf(id) >= 0; });
      if (!ids.length) return;
      if (nh.menu) {
        var ten = document.createElement('span');
        ten.className = 'app-nav-nhom-ten';
        ten.textContent = nh.menu;
        wrap.appendChild(ten);
      }
      ids.forEach(function (id) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('data-cap', id);
        btn.className = 'app-nav-subitem' + (id === practiceLevel ? ' is-active' : '');
        btn.innerHTML = '<span class="app-nav-dot is-' + LEVEL_COLOR[id] + '"></span>' + (LEVEL_CARD_NAME[id] || id) + (nh.key === 'cu' ? ' · cũ' : '');
        btn.addEventListener('click', function () { selectLevel(id); });
        wrap.appendChild(btn);
      });
    });
  }

  /* ---------------- Level cards ---------------- */

  var DASHBOARD_LEVEL_IDS = ['hsk1', 'hsk1v3', 'hsk2v3', 'hsk3v3', 'hsk4v3', 'hsk2', 'hsk3', 'hsk4', 'hsk5', 'hsk6', 'dingshi', 'yct'];
  // Moi cap do cung mot mau nhan (do) — phan biet bang ten, khong bang mau
  var LEVEL_COLOR = { hsk1v3: 'red', hsk2v3: 'green', hsk3v3: 'gold', hsk4v3: 'teal', hsk1: 'purple', hsk2: 'blue', hsk3: 'teal', hsk4: 'orange', hsk5: 'red', hsk6: 'green', dingshi: 'purple', yct: 'blue' };
  // Chu Han lon in mo o goc the cap do
  var LEVEL_ZH = { hsk1: '一', hsk1v3: '一', hsk2v3: '二', hsk3v3: '三', hsk4v3: '四', hsk2: '二', hsk3: '三', hsk4: '四', hsk5: '五', hsk6: '六', dingshi: '顶', yct: '童' };
  // Nhan hien trong o vuong mau cua the cap do: [dong nho, so lon]
  var LEVEL_MARK = { hsk1: ['HSK', '1'], hsk1v3: ['HSK 3.0', '1'], hsk2v3: ['HSK 3.0', '2'], hsk3v3: ['HSK 3.0', '3'], hsk4v3: ['HSK 3.0', '4'], hsk2: ['HSK', '2'], hsk3: ['HSK', '3'], hsk4: ['HSK', '4'], hsk5: ['HSK', '5'], hsk6: ['HSK', '6'], dingshi: ['Cao cấp', '顶石'], yct: ['YCT', '1'] };
  var LEVEL_CARD_NAME = { hsk1: 'HSK 1', hsk1v3: 'HSK 1 · 3.0', hsk2v3: 'HSK 2 · 3.0', hsk3v3: 'HSK 3 · 3.0', hsk4v3: 'HSK 4 · 3.0', hsk2: 'HSK 2', hsk3: 'HSK 3', hsk4: 'HSK 4', hsk5: 'HSK 5', hsk6: 'HSK 6', dingshi: '顶石中文 · Cao cấp', yct: 'YCT Thiếu nhi' };
  var READY_LEVELS = { hsk1: true, hsk1v3: true, hsk2v3: true, hsk3v3: true, hsk4v3: true, hsk2: true, hsk3: true, hsk4: true, hsk5: true, hsk6: true, dingshi: true, yct: true };
  // Cap dang hoc: chua hoc bai nao thi de trong (khong mac dinh to dam cap nao, hoc sinh tu chon)
  var practiceLevel = null;

  // Dem so bai da hoc (da lam it nhat 1 phan — xem baiDaHoc) trong 1 cap do
  function levelProgress(id) {
    var lessons = (APP_DATA.lessons && APP_DATA.lessons[id]) || [];
    var done = lessons.filter(baiDaHoc).length;
    return { total: lessons.length, done: done };
  }

  // Moi cap danh cho ai — de nguoi moi chon dung ngay tu dau
  var LEVEL_AUDIENCE = {
    yct: 'Trẻ em 6–12 tuổi · học qua tranh và trò chơi',
    hsk1v3: 'Người mới bắt đầu · giáo trình HSK 3.0 (thi từ 07/2026)',
    hsk2v3: 'Đã xong HSK 1 · giáo trình HSK 3.0',
    hsk3v3: 'Đã xong HSK 2 · giáo trình HSK 3.0',
    hsk4v3: 'Đã xong HSK 3 · giáo trình HSK 3.0',
    hsk1: 'Người mới bắt đầu · giáo trình HSK cũ',
    hsk2: 'Đã xong HSK 1 · giáo trình HSK cũ',
    hsk3: 'Đã xong HSK 2 · giao tiếp hằng ngày',
    hsk4: 'Đã xong HSK 3 · giao tiếp khá, đọc hiểu',
    hsk5: 'Đã xong HSK 4 · trình độ cao cấp',
    hsk6: 'Đã xong HSK 5 · đọc hiểu, tóm tắt văn bản dài',
    dingshi: 'Đã xong HSK 6 · đọc bài báo, nghị luận, thảo luận xã hội'
  };
  /* Trang bai hoc co duoi .html nen CDN phuc vu thang, khong qua Node va
     KHONG co header cache — trinh duyet giu ban cu hang ngay troi. Gan them
     dau phien ban cua lan trien khai vao duong dan de moi lan deploy la hoc
     sinh nhan duoc trang moi. Chi gan vao LIEN KET, khong doi fullPageUrl
     goc vi no con dung lam khoa luu tien do.                              */
  var ASSET_V = (function () {
    // ma chung (doi khi bat ky file js/css/lessons nao doi) — ?v= cua app.js nay chi la dau rieng cua app.js
    var av = document.documentElement.getAttribute('data-av') || (window.__assetMap && window.__assetVersion);
    if (av) return av;
    var s = document.querySelector('script[src*="/js/app.js"]');
    var m = s && s.src && s.src.match(/[?&]v=([^&]+)/);
    return m ? m[1] : '';
  })();
  function lessonHref(url) {
    if (!url || !ASSET_V) return url;
    return url + (url.indexOf('?') < 0 ? '?' : '&') + 'v=' + ASSET_V;
  }

  var LEVEL_PICK_KEY = 'hyv_level_pick';
  // Trang chu chia cap do thanh nhom de khong chon nham giao trinh moi / cu
  var NHOM_CAP = [
    { key: 'v3', ten: 'HSK 3.0 — giáo trình mới', phu: 'Thi theo chuẩn mới từ 07/2026 · nên chọn nếu em mới bắt đầu', ids: ['hsk1v3', 'hsk2v3', 'hsk3v3', 'hsk4v3'], menu: 'Giáo trình mới' },
    { key: 'cao', ten: 'HSK 4 – 6 · nâng cao + 顶石中文', phu: 'Học tiếp sau HSK 3 · 顶石中文 dành cho người đã xong HSK 6', ids: ['hsk4', 'hsk5', 'hsk6', 'dingshi'], gon: true, menu: 'HSK 4 – 6 · 顶石' },
    { key: 'cu', ten: 'HSK 1 – 3 · giáo trình cũ (2.0)', phu: 'Dành cho lớp đang học giáo trình HSK cũ', ids: ['hsk1', 'hsk2', 'hsk3'], gon: true, menu: 'Giáo trình cũ' },
    { key: 'yct', ten: 'Thiếu nhi', phu: 'Trẻ em 6–12 tuổi', ids: ['yct'], menu: 'Thiếu nhi' }
  ];
  var NHOM_CU_KEY = 'hyv_cap_cu_mo';
  // nhom thu gon nao dang mo: { cu: true, cao: true } (ban ghi cu la true/false cho rieng nhom 'cu')
  function nhomMo() {
    var v = readJSON(NHOM_CU_KEY, null);
    if (v === true) return { cu: true };
    return v && typeof v === 'object' ? v : {};
  }
  /* Ra soat bo cuc 2026-12-08: em da co cap dang hoc thi trang chu chi hien TO cap do, cac cap khac gap vao
     nut "Xem các cấp khác" (chi nho trong phien, mo lai web la gon). Chua co cap -> hien cac nhom nhu cu. */
  var capKhacMo = false;
  function capDangHocTrangChu() {
    var c = capHoc();
    if (c) return c;
    var last = getLastLesson();
    if (last && READY_LEVELS[last.levelId]) return last.levelId;
    // chua ghim cap, may nay chua mo bai nao (vd. vua dang nhap may moi): lay cap em da hoc nhieu bai nhat
    var nhat = '', soNhat = 0;
    DASHBOARD_LEVEL_IDS.forEach(function (id) { var n = READY_LEVELS[id] ? levelProgress(id).done : 0; if (n > soNhat) { soNhat = n; nhat = id; } });
    return nhat;
  }

  function renderLevelCards() {
    var grid = $('#levelGrid');
    grid.innerHTML = '';
    var pick = readJSON(LEVEL_PICK_KEY, null);
    var pickId = pick && pick.id;
    var capDang = capDangHocTrangChu();
    var dauMuc = $('#levelsHead');
    if (dauMuc) {
      dauMuc.classList.toggle('is-dang-hoc', !!capDang);
      var h2 = dauMuc.querySelector('h2'), p = dauMuc.querySelector('p');
      if (h2) h2.textContent = capDang ? 'Cấp em đang học' : 'Chọn cấp độ';
      if (p) p.textContent = capDang ? 'Bấm vào thẻ để xem danh sách bài của em.' : 'Chọn giáo trình em đang học. Thanh tiến độ cho biết em đã học bao nhiêu bài.';
    }
    if (capDang) {
      veTheCap(capDang, true);
      var soKhac = DASHBOARD_LEVEL_IDS.filter(function (id) { return id !== capDang; }).length;
      var nut = document.createElement('button');
      nut.type = 'button';
      nut.className = 'level-khac-btn';
      nut.setAttribute('aria-expanded', capKhacMo ? 'true' : 'false');
      nut.innerHTML = '<span class="level-nhom-t"><b>' + (capKhacMo ? 'Ẩn các cấp khác' : 'Xem các cấp khác') + '</b>' +
        '<small>' + soKhac + ' cấp: HSK 3.0 mới, HSK 4 – 6, HSK cũ, Thiếu nhi</small></span>' +
        '<svg class="level-khac-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
      nut.addEventListener('click', function () { capKhacMo = !capKhacMo; renderLevelCards(); if (capKhacMo) { var n = $('.level-khac-btn'); if (n) n.focus(); } });
      grid.appendChild(nut);
      if (!capKhacMo) return;
    }
    var moNhom = nhomMo();
    NHOM_CAP.forEach(function (nh) {
      var ids = nh.ids.filter(function (id) { return DASHBOARD_LEVEL_IDS.indexOf(id) >= 0 && id !== capDang; });
      if (!ids.length) return;
      // nhom thu gon: mo san neu em dang hoc / da chon cap trong nhom
      var dangHoc = ids.some(function (id) { return levelProgress(id).done > 0 || id === pickId; });
      var mo = !nh.gon || dangHoc || !!moNhom[nh.key];
      var dau = document.createElement(nh.gon ? 'button' : 'div');
      dau.className = 'level-nhom' + (nh.gon ? ' level-nhom-gon' : '');
      if (nh.gon) { dau.type = 'button'; dau.setAttribute('aria-expanded', mo ? 'true' : 'false'); }
      dau.innerHTML = '<span class="level-nhom-t"><b>' + nh.ten + '</b><small>' + nh.phu + '</small></span>' +
        (nh.gon ? '<span class="level-nhom-mo">' + (mo ? 'Thu gọn' : 'Xem ' + ids.length + ' cấp') + '</span>' : '');
      if (nh.gon) dau.addEventListener('click', function () { var m = nhomMo(); m[nh.key] = !mo; writeJSON(NHOM_CU_KEY, m); renderLevelCards(); });
      grid.appendChild(dau);
      if (mo) ids.forEach(function (id) { veTheCap(id); });
    });
    function veTheCap(id, to) {
      var level = APP_DATA.levels.find(function (l) { return l.id === id; });
      if (!level) return;
      var isReady = !!READY_LEVELS[id];
      var prog = levelProgress(id);
      var pct = prog.total ? Math.round((prog.done / prog.total) * 100) : 0;
      var sub = !isReady ? 'Sắp ra mắt'
        : prog.done ? prog.done + '/' + prog.total + ' bài đã học'
        : prog.total + ' bài học';
      var mark = LEVEL_MARK[id] || [id.toUpperCase(), ''];
      // "Gio em da co the: ..." theo bai xong gan nhat cua cap nay
      var baiXong = isReady && prog.done ? baiXongGanNhat(id) : null;
      var canDo = baiXong ? candoCua(baiXong, id) : '';
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'level-card is-' + (LEVEL_COLOR[id] || 'red') + (isReady ? '' : ' is-disabled');
      card.setAttribute('data-level', id);
      card.setAttribute('aria-label', (LEVEL_CARD_NAME[id] || level.name) + ', ' + sub);
      if (id === pickId && !to) card.className += ' is-picked';
      if (to) card.className += ' is-dang-hoc';
      card.innerHTML =
        (to ? '<span class="level-tag level-tag-dang">Đang học</span>'
          : id === pickId ? '<span class="level-tag level-tag-pick">✓ Gợi ý cho em</span>'
          : (id === 'hsk1v3' || id === 'hsk2v3' || id === 'hsk3v3' || id === 'hsk4v3' || id === 'dingshi' ? '<span class="level-tag">Mới</span>' : '')) +
        '<span class="level-zh" aria-hidden="true">' + (LEVEL_ZH[id] || '') + '</span>' +
        '<span class="level-mark" aria-hidden="true"><span class="level-mark-top">' + mark[0] + '</span><span class="level-mark-num">' + mark[1] + '</span></span>' +
        '<span class="level-card-body">' +
          '<span class="level-card-title">' + (LEVEL_CARD_NAME[id] || level.name) + '</span>' +
          '<span class="level-sub">' + sub + '</span>' +
          (canDo ? '<span class="level-cando" title="Sau Bài ' + baiXong.number + '">✅ Giờ em đã có thể: ' + rsEsc(canDo) + '.</span>'
            : (LEVEL_AUDIENCE[id] ? '<span class="level-who">' + LEVEL_AUDIENCE[id] + '</span>' : '')) +
        '</span>' +
        (isReady ? '<span class="level-meter" aria-hidden="true"><span style="width:' + pct + '%"></span></span>' : '') +
        (to ? '<span class="level-vao">Danh sách bài <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' : '');
      card.addEventListener('click', function () {
        if (!isReady) {
          showToast(level.name + ' đang được xây dựng, quay lại sau nhé!');
          return;
        }
        selectLevel(id);
      });
      grid.appendChild(card);
    }
  }

  /* ---------------- "Minh nen hoc cap nao?" — 3 cau hoi → goi y cap do ---------------- */

  var LEVEL_QUIZ = [
    { key: 'age', q: 'Người học bao nhiêu tuổi?', opts: [
      { v: 'kid', label: '👧 Dưới 12 tuổi' },
      { v: 'adult', label: '🧑 Từ 12 tuổi trở lên' }] },
    { key: 'know', q: 'Em đã biết tiếng Trung đến đâu?', opts: [
      { v: 0, label: 'Chưa học bao giờ' },
      { v: 1, label: 'Chào hỏi, giới thiệu bản thân (đã xong HSK 1, ~150 từ)' },
      { v: 2, label: 'Giao tiếp đơn giản hằng ngày (đã xong HSK 2, ~300 từ)' },
      { v: 3, label: 'Giao tiếp khá, đọc được đoạn ngắn (đã xong HSK 3, ~600 từ)' }] },
    { key: 'goal', q: 'Em học để làm gì?', opts: [
      { v: 'new', label: '📝 Thi HSK theo đề mới (HSK 3.0, từ 07/2026)' },
      { v: 'old', label: '📄 Thi HSK theo đề cũ' },
      { v: 'talk', label: '💬 Giao tiếp, du lịch, công việc' }] }
  ];

  function levelQuizResult(a) {
    if (a.age === 'kid' && a.know === 0) return { id: 'yct', why: 'YCT dành riêng cho thiếu nhi: từ vựng gần gũi, nhiều trò chơi, bài ngắn vừa sức.' };
    if (a.know >= 3) return { id: 'hsk4', why: 'Em đã vững nền tảng — HSK 4 giúp giao tiếp tự nhiên và đọc hiểu văn bản dài hơn.' };
    if (a.know === 2) return { id: 'hsk3', why: 'Em đã giao tiếp được đơn giản — HSK 3 mở rộng lên khoảng 600 từ cho các chủ đề hằng ngày.' };
    var oldBook = a.goal === 'old';
    if (a.know === 1) return oldBook
      ? { id: 'hsk2', why: 'Em đã xong HSK 1 và ôn theo đề cũ — HSK 2 (giáo trình cũ) là bước tiếp theo.' }
      : { id: 'hsk2v3', why: 'Em đã xong HSK 1 — HSK 2 theo giáo trình 3.0 mới, đúng với kỳ thi từ 07/2026.' };
    return oldBook
      ? { id: 'hsk1', why: 'Em mới bắt đầu và ôn theo đề cũ — HSK 1 (giáo trình cũ) đi từ chào hỏi, đếm số.' }
      : { id: 'hsk1v3', why: 'Em mới bắt đầu — HSK 1 theo giáo trình 3.0 mới là lựa chọn tốt nhất, học từ phát âm và chào hỏi.' };
  }

  function openLevelQuiz() {
    var answers = {}, step = 0;
    var ov = document.createElement('div');
    ov.className = 'idiom-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', 'Mình nên học cấp nào?');
    document.body.appendChild(ov);
    document.body.classList.add('idiom-open');
    function close() { ov.remove(); document.body.classList.remove('idiom-open'); }
    function render() {
      var html = '<div class="idiom-dialog lq-dialog"><button type="button" class="idiom-close" data-lq-close aria-label="Đóng">✕</button>';
      if (step < LEVEL_QUIZ.length) {
        var q = LEVEL_QUIZ[step];
        html += '<p class="lq-step">Câu ' + (step + 1) + '/' + LEVEL_QUIZ.length + '</p>' +
          '<h2 class="lq-q">' + q.q + '</h2><div class="lq-opts">' +
          q.opts.map(function (o, i) { return '<button type="button" class="lq-opt" data-lq-i="' + i + '">' + o.label + '</button>'; }).join('') +
          '</div>' + (step ? '<button type="button" class="lq-back" data-lq-back>← Câu trước</button>' : '');
      } else {
        var r = levelQuizResult(answers);
        writeJSON(LEVEL_PICK_KEY, { id: r.id, at: Date.now() });
        var lessons = (APP_DATA.lessons && APP_DATA.lessons[r.id]) || [];
        var words = lessons.reduce(function (s, l) { return s + (l.vocabCount || 0); }, 0);
        html += '<p class="lq-step">Gợi ý cho em</p>' +
          '<h2 class="lq-result">' + (PRACTICE_LEVEL_LABEL[r.id] || r.id) + '</h2>' +
          '<p class="lq-why">' + r.why + '</p>' +
          '<p class="lq-meta">' + lessons.length + ' bài · ' + words + ' từ vựng · mỗi bài khoảng 30 phút theo lộ trình 6–7 bước</p>' +
          '<div class="lq-actions"><button type="button" class="btn btn-primary" data-lq-go>Học thử bài 1 ngay</button>' +
          '<button type="button" class="btn btn-ghost" data-lq-list>Xem danh sách bài</button></div>' +
          '<p class="lq-meta">Muốn chắc hơn? <a href="/xep-trinh-do">Làm bài kiểm tra trình độ 5 phút</a> — câu hỏi từ vựng thật của từng cấp.</p>' +
          '<button type="button" class="lq-back" data-lq-redo>↻ Trả lời lại</button>';
      }
      ov.innerHTML = html + '</div>';
      var f = ov.querySelector('.lq-opt, [data-lq-go]');
      if (f) f.focus();
    }
    ov.addEventListener('click', function (e) {
      var t = e.target;
      if (t === ov || t.closest('[data-lq-close]')) { close(); return; }
      var opt = t.closest('[data-lq-i]');
      if (opt) { var q = LEVEL_QUIZ[step]; answers[q.key] = q.opts[parseInt(opt.getAttribute('data-lq-i'), 10)].v; step++; render(); return; }
      if (t.closest('[data-lq-back]')) { step = Math.max(0, step - 1); render(); return; }
      if (t.closest('[data-lq-redo]')) { answers = {}; step = 0; render(); return; }
      var r = levelQuizResult(answers);
      if (t.closest('[data-lq-go]')) { close(); startFirstLesson(r.id); return; }
      if (t.closest('[data-lq-list]')) { close(); renderLevelCards(); selectLevel(r.id); }
    });
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape' && document.body.contains(ov)) { close(); document.removeEventListener('keydown', esc); }
    });
    render();
  }

  // Khoi gioi thieu: chi cho khach lan dau (chua dang nhap, chua hoc bai nao, chua an)
  var WELCOME_KEY = 'hyv_welcome_hidden';
  function renderWelcome() {
    var box = $('#welcome');
    if (!box) return;
    var auth = readJSON(STORAGE_KEYS.auth, null);
    var studied = Object.keys(readJSON(STORAGE_KEYS.lessonScores, {})).length > 0 || !!getLastLesson();
    box.hidden = !!(auth && auth.token) || studied || !!readJSON(WELCOME_KEY, false);
    var tryId = capBatDau();
    $('#welcomeTry').textContent = 'Học thử ' + (PRACTICE_LEVEL_LABEL[tryId] || tryId) + ' · bài 1';
    if (!box.hidden) moiVaoLop();
  }
  // Khach: co dang mo lop (admin "🎓 Lớp của cô") thi dong Zalo doi thanh loi moi xem lich lop /lop-hoc
  var daHoiLop = false;
  function moiVaoLop() {
    var a = $('#welcome .welcome-zalo');
    if (daHoiLop || !a) return;
    daHoiLop = true;
    fetch('/api/lop-hoc').then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      var l = d && d.lop && d.lop.filter(function (x) { return !x.daMo; })[0];
      if (!l) return;
      var p = l.khaiGiang ? l.khaiGiang.split('-') : null;
      a.href = '/lop-hoc'; a.removeAttribute('target');
      a.lastChild.textContent = ' Lớp cùng cô sắp mở: ' + l.ten + (p ? ', khai giảng ' + Number(p[2]) + '/' + Number(p[1]) : '') + '. Xem lịch lớp';
    }).catch(function () { /* giu dong Zalo */ });
  }
  function initWelcome() {
    if (!$('#welcome')) return;
    $('#welcomeClose').addEventListener('click', function () { writeJSON(WELCOME_KEY, true); renderWelcome(); });
    $('#welcomeTry').addEventListener('click', function () { startFirstLesson(capBatDau()); });
    if ($('#welcomeMoi')) $('#welcomeMoi').addEventListener('click', batDauPhatAm);
    $('#levelQuizBtn').addEventListener('click', openLevelQuiz);
    renderWelcome();
  }

  // Cua "Mới bắt đầu" cho khach lan dau (2026-12-24): mo thang buoc Khoi dong bai 1 HSK 1 (3.0) — 1 phut phat am
  // (nghe chon thanh dieu, phan biet am de nham, co giai thich) + ghep tranh: xong buoc la co loi moi tao tai khoan (Để sau).
  function batDauPhatAm() {
    var cap = READY_LEVELS.hsk1v3 ? 'hsk1v3' : capBatDau();
    var b1 = ((APP_DATA.lessons && APP_DATA.lessons[cap]) || []).slice().sort(function (a, b) { return a.number - b.number; })[0];
    if (!b1) { selectLevel(cap); return; }
    practiceLevel = cap;
    currentLevelId = cap;
    renderLevelSubmenu();
    showLessonHub(cap, b1);
    var i = -1;
    pathStepsOf(b1).forEach(function (st, j) { if (i < 0 && st.key === 'warmup') i = j; });
    if (i >= 0) openPathStep(cap, b1, i);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  // Mo thang lo trinh bai 1 cua cap do (hoc thu, khong can dang ky)
  // Em chua hoc bai nao thi bat dau o cap nao: cap em da ghim > cap bai kiem tra goi y > HSK 1 giao trinh moi
  function capBatDau() {
    var cap = capHoc(), xtd = readJSON('hyv_xep_trinh_do', null), pick = readJSON(LEVEL_PICK_KEY, null);
    return cap || (xtd && READY_LEVELS[xtd.cap] ? xtd.cap : '') || (pick && READY_LEVELS[pick.id] ? pick.id : 'hsk1v3');
  }
  function startFirstLesson(levelId) {
    var lessons = (APP_DATA.lessons && APP_DATA.lessons[levelId]) || [];
    var first = lessons.slice().sort(function (a, b) { return a.number - b.number; })[0];
    if (!first) { selectLevel(levelId); return; }
    practiceLevel = levelId;
    currentLevelId = levelId;
    renderLevelSubmenu();
    showLessonHub(levelId, first);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }


  /* ---------------- Bo icon net manh (thay emoji) ----------------
     Cung mot net ve (24x24, net 1.8, dau tron) de moi man nhin dong bo. */
  var UI_ICONS = {
    warmup: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    vocab: '<path d="M2 5h6a4 4 0 0 1 4 4v11a3 3 0 0 0-3-3H2zM22 5h-6a4 4 0 0 0-4 4v11a3 3 0 0 1 3-3h7z"/>',
    flash: '<path d="M12 3 2 8l10 5 10-5zM2 13l10 5 10-5"/>',
    grammar: '<path d="M8 4H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1"/>',
    dialog: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    match: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    listen: '<path d="M3 18v-5a9 9 0 0 1 18 0v5M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>',
    fill: '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
    sort: '<path d="M4 6h9M4 12h6M4 18h12M18 4v10M15 11l3 3 3-3"/>',
    errfix: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M8 11l2 2 4-4"/>',
    errfixWord: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5"/>',
    mc: '<path d="M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17M11 6h10M11 12h10M11 18h10"/>',
    game: '<rect x="2" y="6" width="20" height="12" rx="6"/><path d="M6 12h4M8 10v4M15 13h.01M18 11h.01"/>',
    speak: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    translate: '<path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/>',
    workbook: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18M12 8h4M12 12h4"/>',
    sgk: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18M12 8h4M12 12h4"/>',
    hanviet: '<path d="M7 7h13l-3-3M17 17H4l3 3"/>',
    synonym: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    writing: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    quick: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
    final: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9 17h6"/>',
    teacher: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
    review: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/>',
    onxoay: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5"/><path d="M12 8v4l3 2"/>',
    idiom: '<path d="M6 4h12v16H6zM6 4a2 2 0 0 0-2 2v1h2M18 20a2 2 0 0 0 2-2v-1h-2M9 9h6M9 13h6"/>',
    loa: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>'
  };
  function uiIcon(name, cls) {
    return '<svg class="ui-ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (UI_ICONS[name] || UI_ICONS.vocab) + '</svg>';
  }

  /* ---------------- Trang chu: loi chao + the "Tiep tuc hoc" ---------------- */

  var LAST_LESSON_KEY = 'hyv_last_lesson';
  var WEEKDAY_FULL = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

  /* "Cap em dang hoc" (2026-11-16, co giao: hoc sinh HSK1 to mo bam xem HSK4 roi may cu day bai HSK4 vao on tap).
     Em chon 1 lan (hoi ngay khi em mo bai cap khac, hoac nut "Đổi" o the Hom nay em on gi). Da chon thi mo bai cap
     khac = XEM THU: khong doi "Tiep tuc hoc", On hom nay va nong trai van theo cap em chon (may chu: baiOnCua).
     Dang nhap: luu theo tai khoan (users.cap_hoc); khach: localStorage hyv_cap_hoc. */
  var CAP_HOC_KEY = 'hyv_cap_hoc';
  function capHoc() {
    var a = readJSON(STORAGE_KEYS.auth, null), c;
    if (a && a.user) c = a.user.capHoc || '';
    else c = (readJSON(CAP_HOC_KEY, null) || {}).lv || '';
    return READY_LEVELS[c] ? c : '';
  }
  function datCapHoc(lv) {
    var a = readJSON(STORAGE_KEYS.auth, null);
    if (a && a.user) {
      a.user.capHoc = lv || '';
      writeJSON(STORAGE_KEYS.auth, a);
      if (a.token) {
        fetch('/api/auth/cap-hoc', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + a.token }, body: JSON.stringify({ cap: lv || '' }) })
          .catch(function () { /* lan sau */ });
      }
    } else writeJSON(CAP_HOC_KEY, { lv: lv || '' });
    try { if (window.HyvOnHomNay && HyvOnHomNay.lamMoi) HyvOnHomNay.lamMoi(); } catch (e) { /* bo qua */ }
    try { if ($('#levelGrid')) renderLevelCards(); } catch (e) { /* bo qua */ } // trang chu: the "Cấp em đang học" doi theo
  }
  // Bai co tien do xa nhat cua 1 cap (khi "bai mo gan nhat" la bai xem thu o cap khac)
  function baiGanNhatCuaCap(lv) {
    var b = null;
    ((APP_DATA.lessons && APP_DATA.lessons[lv]) || []).forEach(function (l) { if (lessonHasAnyProgress(l)) b = l; });
    return b ? { levelId: lv, lesson: b } : null;
  }

  // Bai hoc mo gan nhat (luu khi mo trang bai hoc) — null neu chua hoc bai nao
  function getLastLesson() {
    var saved = readJSON(LAST_LESSON_KEY, null), cap = capHoc();
    if (!saved || !saved.levelId || !READY_LEVELS[saved.levelId]) return cap ? baiGanNhatCuaCap(cap) : null;
    // "Bai dang hoc" gan voi tung tai khoan: may dung chung thi khong hien bai
    // cua ban khac (ban ghi cu chua co uid thi van dung nhu truoc)
    if (saved.uid !== undefined && (saved.uid || null) !== (currentUserId() || null)) return cap ? baiGanNhatCuaCap(cap) : null;
    // bai mo gan nhat la bai XEM THU cap khac -> bai xa nhat cua cap em dang hoc
    if (cap && saved.levelId !== cap) return baiGanNhatCuaCap(cap);
    var lessons = (APP_DATA.lessons && APP_DATA.lessons[saved.levelId]) || [];
    var lesson = lessons.find(function (l) { return l.fullPageUrl === saved.url; });
    return lesson ? { levelId: saved.levelId, lesson: lesson } : null;
  }

  function lessonProgressPct(levelId, lesson) {
    if (pathEnabled(lesson)) {
      var ps = pathStepsOf(lesson);
      var steps = ps.filter(function (s) { return pathStepDone(lesson, s); }).length;
      return Math.round(steps / ps.length * 100);
    }
    var tabIds = hubTabsOf(levelId, lesson);
    if (!tabIds.length) return 0;
    var done = tabIds.filter(function (t) { return isHubTileDone(lesson, t); }).length;
    return Math.round((done / tabIds.length) * 100);
  }

  function renderHomeHead() {
    var now = new Date();
    var dateEl = $('#homeDate');
    if (dateEl) dateEl.textContent = WEEKDAY_FULL[now.getDay()] + ', ' + String(now.getDate()).padStart(2, '0') + '/' + String(now.getMonth() + 1).padStart(2, '0');
    var auth = readJSON(STORAGE_KEYS.auth, null);
    var name = auth && auth.user && auth.user.name ? auth.user.name.trim().split(/\s+/).pop() : '';
    var hsChao = readJSON('hyv_ho_so', null); // biet danh tu dat (/tai-khoan)
    if (hsChao && hsChao.bietDanh && auth && auth.user && hsChao.uid === auth.user.id) name = hsChao.bietDanh;
    var h = now.getHours();
    var part = h < 11 ? 'Chào buổi sáng' : h < 14 ? 'Chào buổi trưa' : h < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';
    var greet = $('#homeGreeting');
    var coDt = veDauTrang();
    if (greet) greet.textContent = part + (name ? ', ' + name : '') + (coDt ? '!' : ' 👋');
  }

  // Dau trang chu cua em da hoc: canh pho + day den 7 ngay + "Đang chờ em" (dau-trang.js)
  function veDauTrang() {
    if (!window.DauTrang) return false;
    var auth = readJSON(STORAGE_KEYS.auth, null), dn = !!(auth && auth.token);
    var ngay = readJSON(STORAGE_KEYS.studyDays, []), info = thongTinChuoi(ngay);
    var homNay = dateKey(new Date()), ds = Object.keys(info.set).sort(), cuoi = ds[ds.length - 1];
    var sanSang = !dn || tienDoDaGop; // da gop tien do tu tai khoan ve may -> moi noi chuyen nghi lau / chua hoc bao gio
    var best = chuoiDaiNhat(ngay), moc = null, mai = 0;
    STREAK_MILESTONES.forEach(function (m) { if (moc === null && m > info.streak && m > best) moc = m; });
    if (moc === null) moc = STREAK_MILESTONES.filter(function (m) { return m > info.streak; })[0] || null;
    if (info.hocHomNay) {
      var all = srsAll(), m1 = srsDayAfter(1);
      mai = Object.keys(all).filter(function (k) { return all[k].due <= m1; }).length;
    }
    var coOn = srsStats().total >= 4 || !!getLastLesson(); // co gi de on nhanh khong
    var vang = cuoi && sanSang && !info.hocHomNay ? Math.round((ngayLui(new Date(), 0) - ngayTuKhoa(cuoi)) / 86400000) : 0;
    try {
      return window.DauTrang.ve({ coOn: coOn,
        hien: dn || !!cuoi, token: dn ? auth.token : '', uid: currentUserId() || '', gio: new Date().getHours(), homNay: homNay,
        streak: info.streak, hocHomNay: info.hocHomNay, coNgay: !!cuoi, tongNgay: ds.length, sanSang: sanSang, moc: moc, maiOn: Math.min(mai, 10),
        vang: vang, viec: viecDauTrang(sanSang, vang, coOn, dn),
        tuan: currentWeekDates().map(function (d) {
          var k = dateKey(d);
          return { tt: info.set[k] ? 'xong' : info.nghi[k] || info.giu[k] ? 'nghi' : k < homNay ? 'lo' : 'sau', nay: k === homNay };
        })
      });
    } catch (e) { return false; } // loi ve tranh thi van con loi chao
  }

  // Nut lon trong canh pho (2026-12-20, co giao duyet "dua viec hoc len truoc"): 1 viec chinh + 1 loi re phu.
  // Thu tu: nghi lau -> on nhanh 3 phut; con bai co giao -> lam bai co giao; con lai -> hoc tiep dung buoc dang do.
  function viecDauTrang(sanSang, vang, coOn, dn) {
    var t = nextLearnTarget(), hoc, chon = { chu: 'Chọn bài khác', dem: 'levels', chay: function () {
      if (t) { practiceLevel = t.levelId; selectLevel(t.levelId); }
    } };
    if (t) {
      var ps = pathStepsOf(t.lesson), xong = t.isNext ? 0 : ps.filter(function (s) { return pathStepDone(t.lesson, s); }).length;
      hoc = {
        nhan: (t.finished ? 'Ôn lại' : t.isNext ? 'Bài tiếp theo' : xong ? 'Học tiếp' : 'Bắt đầu học') + ' · ' + (PRACTICE_LEVEL_LABEL[t.levelId] || t.levelId.toUpperCase()),
        ten: 'Bài ' + t.lesson.number + ': ' + (t.lesson.title || ''), zh: t.lesson.titleHanzi || '',
        phu: t.finished ? 'Em đã học hết các bài của cấp này' : 'Bước ' + t.stepNo + ' trên ' + ps.length + ' · ' + t.step.title + ' · khoảng ' + t.step.min + ' phút',
        pct: t.finished ? 0 : Math.round(xong / ps.length * 100), dem: 'go', chay: function () { runTask('learn'); }
      };
    } else if (sanSang) {
      var cap = capBatDau(), b1 = ((APP_DATA.lessons && APP_DATA.lessons[cap]) || []).slice().sort(function (a, b) { return a.number - b.number; })[0];
      hoc = { nhan: 'Bài đầu tiên · ' + (PRACTICE_LEVEL_LABEL[cap] || cap), ten: b1 ? 'Bài ' + b1.number + ': ' + (b1.title || '') : 'Bài 1', zh: b1 && b1.titleHanzi || '',
        phu: 'Từng bước nhỏ, mỗi bước vài phút', pct: 0, dem: 'go', chay: function () { runTask('learn'); } };
      chon = { chu: 'Chưa rõ cấp? Kiểm tra 5 phút', href: '/xep-trinh-do' };
    } else hoc = { nhan: 'Học bài', ten: 'Vào học ngay', zh: '', phu: 'Đang lấy bài của em…', pct: 0, dem: 'go', chay: function () { runTask('learn'); } };
    var nganHoc = { chu: t ? 'Hoặc học tiếp bài ' + t.lesson.number : 'Hoặc học bài mới', dem: 'go', chay: function () { runTask('learn'); } };
    if (vang >= 3 && coOn) return [{ nhan: 'Khởi động lại nhẹ nhàng', ten: 'Ôn nhanh 3 phút', zh: '', phu: 'Nhớ lại từ của bài cũ', pct: 0, dem: 'on', chay: function () { runTask('review'); } }, nganHoc];
    var k = dn && window.HyvKhh && window.HyvKhh.baiCo ? window.HyvKhh.baiCo() : null, x = k && k.ds.length ? k.ds[0] : null;
    if (x) return [{ nhan: 'Bài cô giao' + (x.han ? ' · ' + x.han : ''), ten: x.ten, zh: '', phu: x.phan ? 'Tiếp theo: ' + x.phan : x.nut, pct: 0, dem: 'giao', href: x.link }, nganHoc];
    return [hoc, chon];
  }
  document.addEventListener('khh:data', function () { if ($('#home') && !$('#home').hidden) veDauTrang(); });

  /* ---------------- Nhiem vu hom nay (the do tren trang chu) ----------------
     3 viec nho moi ngay: (1) on 10 tu cu, (2) hoc tiep phan dang do, (3) doc thanh
     ngu hom nay. Xong ca 3: +10 sao (may chu, 1 lan/ngay). Chuoi ngay hoc KHONG can
     ca 3 viec — xem QUY_TAC_NGAY_HOC. Trang thai luu theo ngay (hyv_daily_tasks). */

  var TASK_KEY = 'hyv_daily_tasks';
  var lastStarDetail = null;

  function taskLog() {
    var t = readJSON(TASK_KEY, null);
    var today = dateKey(new Date());
    if (!t || t.day !== today) t = { day: today, review: false, learn: false, idiom: false, rewarded: false };
    return t;
  }

  function taskMark(key) {
    var t = taskLog();
    if (t[key]) return;
    t[key] = true;
    writeJSON(TASK_KEY, t);
    if (t.review && t.learn && t.idiom && !t.rewarded) {
      t.rewarded = true;
      writeJSON(TASK_KEY, t);
      var auth = readJSON(STORAGE_KEYS.auth, null);
      if (auth && auth.token && window.hwStarTasks) window.hwStarTasks();
      else showToast('🎉 Xong nhiệm vụ hôm nay! Đăng nhập để nhận +10 ⭐ mỗi ngày.');
    }
    renderTaskCard();
  }

  // Bai va phan nen hoc tiep: phan chua lam cua bai gan nhat; het thi sang bai sau
  // Bai da "luyen du" de len bai sau (co giao: "da luyen tap bai do nhieu lan thi tu day len bai tiep theo"):
  // qua bai kiem tra cuoi bai (>=70%), HOAC da xong moi buoc tru toi da 1 buoc va buoc Luyen tap da dat.
  function baiDaLuyenDu(lesson) {
    var ps = pathStepsOf(lesson), xong = ps.filter(function (s) { return pathStepDone(lesson, s); }).length;
    var fin = ps.filter(function (s) { return s.key === 'final'; })[0], game = ps.filter(function (s) { return s.key === 'game'; })[0];
    if (fin && pathStepDone(lesson, fin)) return true;
    return xong >= ps.length - 1 && (!game || pathStepDone(lesson, game));
  }
  function nextLearnTarget(goiY) {
    var last = getLastLesson() || goiY || null;
    if (!last) return null;
    // Theo thu tu lo trinh 7 buoc: buoc dau tien chua xong cua bai dang hoc; bai da luyen du -> bai tiep theo
    var i = pathCurrentIndex(last.lesson);
    if (i < pathStepsOf(last.lesson).length && !baiDaLuyenDu(last.lesson)) return { levelId: last.levelId, lesson: last.lesson, step: pathStepsOf(last.lesson)[i], stepNo: i + 1 };
    var lessons = (APP_DATA.lessons && APP_DATA.lessons[last.levelId]) || [];
    var after = lessons.filter(function (l) { return l.number > last.lesson.number; }).sort(function (a, b) { return a.number - b.number; })[0];
    if (after) return { levelId: last.levelId, lesson: after, step: pathStepsOf(after)[0], stepNo: 1, isNext: true };
    return { levelId: last.levelId, lesson: last.lesson, step: null, finished: true };
  }

  // The do lon dau trang chu: MOT viec quan trong nhat — hoc tiep dung cho dang do
  // The "Muc tieu thi HSK" (muc-tieu.js) trong khu hom nay
  function veMucTieu() {
    if (!window.MucTieu) return;
    var a = readJSON(STORAGE_KEYS.auth, null);
    var caps = [];
    NHOM_CAP.forEach(function (nh) {
      nh.ids.forEach(function (id) { if (READY_LEVELS[id]) caps.push({ id: id, ten: PRACTICE_LEVEL_LABEL[id] || id }); });
    });
    try {
      window.MucTieu.ve({
        uid: a && a.user && a.user.id ? String(a.user.id) : '', capHoc: capHoc(), caps: caps,
        bai: function (cap) {
          return ((APP_DATA.lessons && APP_DATA.lessons[cap]) || []).map(function (l) {
            return { url: l.fullPageUrl, so: l.number, xong: baiDaLuyenDu(l) };
          });
        },
        moCap: function (cap) { selectLevel(cap); }
      });
    } catch (e) { /* the muc tieu loi thi bo qua, khong lam hong trang chu */ }
  }

  function renderResumeCard() {
    var box = $('#homeResume');
    veMucTieu();
    if (!box) return;
    var target = nextLearnTarget();
    if (!target) {
      var tryId = capBatDau();
      box.innerHTML =
        '<div class="dash-cta-text">' +
          '<p class="dash-cta-eyebrow">Bắt đầu học</p>' +
          '<h2 id="resumeTitle">Học bài đầu tiên của em</h2>' +
          '<p class="dash-cta-sub">Mỗi bài là một lộ trình 6–7 bước, khoảng 30 phút. Chưa biết học cấp nào? Làm bài kiểm tra trình độ 5 phút, không cần đăng ký.</p>' +
          '<div class="resume-actions">' +
            '<button type="button" class="btn btn-white" data-resume="start">Học thử ' + (PRACTICE_LEVEL_LABEL[tryId] || tryId) + ' · bài 1</button>' +
            '<a class="btn btn-outline-white" href="/xep-trinh-do">Kiểm tra trình độ · 5 phút</a>' +
          '</div>' +
        '</div>';
      box.querySelector('[data-resume="start"]').addEventListener('click', function () { startFirstLesson(tryId); });
      return;
    }
    // Da co bai dang hoc: dua the len DAU trang chu (truoc nhiem vu, cap do) — viec quan trong nhat
    // (the "📅 Hom nay em on gi" — on-hom-nay.js — dung tren cung, the hoc tiep nam ngay duoi no)
    // (2026-11-29: vao khu "hom nay" #homeToday — luoi 2 cot o may tinh, home-today.css)
    var home = $('#home'), khuHomNay = $('#homeToday'), dauTrang = home && (home.querySelector('#ohnCard:not([hidden])') || home.querySelector('.home-head'));
    if (khuHomNay) { if (box.parentNode !== khuHomNay) khuHomNay.insertBefore(box, khuHomNay.firstChild); box.classList.add('resume-top'); }
    else if (dauTrang && dauTrang.nextElementSibling !== box) { dauTrang.insertAdjacentElement('afterend', box); box.classList.add('resume-top'); }
    var l = target.lesson;
    var levelName = PRACTICE_LEVEL_LABEL[target.levelId] || target.levelId.toUpperCase();
    var lps = pathStepsOf(l);
    var done = target.isNext ? 0 : lps.filter(function (st) { return pathStepDone(l, st); }).length;
    var pct = Math.round(done / lps.length * 100);
    var eyebrow = target.finished ? 'Đã học xong ' + levelName : (target.isNext ? 'Bài tiếp theo' : 'Tiếp tục học');
    var next = target.finished ? 'Em đã học hết các bài của cấp này — ôn lại hoặc chọn cấp tiếp theo.'
      : 'Tiếp theo: <b>Bước ' + target.stepNo + ' · ' + target.step.title + '</b> · khoảng ' + target.step.min + ' phút';
    box.innerHTML =
      '<div class="dash-cta-text">' +
        '<p class="dash-cta-eyebrow">' + eyebrow + ' · ' + levelName + '</p>' +
        '<h2 id="resumeTitle">Bài ' + l.number + ': ' + rsEsc(l.title || '') +
          (l.titleHanzi ? ' <span class="hanzi">' + rsEsc(l.titleHanzi) + '</span>' : '') + '</h2>' +
        '<div class="dash-cta-progress" aria-label="Đã xong ' + done + ' trên ' + lps.length + ' bước">' +
          '<div class="dash-cta-progress-bar"><span style="width:' + pct + '%"></span></div>' +
          '<span>' + done + '/' + lps.length + ' bước</span>' +
        '</div>' +
        '<p class="dash-cta-sub">' + next + '</p>' +
        '<div class="resume-sao" id="resumeSao" hidden></div>' +
        (window.MucTieuBaiUI ? window.MucTieuBaiUI.resumeHtml() : '') +
        '<div class="resume-actions">' +
          '<button type="button" class="btn btn-white" data-resume="go">' + (target.finished ? 'Ôn lại bài ' + l.number : 'Học tiếp') + uiIcon('arrow') + '</button>' +
          // (bo nut "On N tu hom nay": trung voi khoi "Tu den han on" cua the "Hom nay em on gi" ngay phia tren)
          '<button type="button" class="btn btn-outline-white" data-resume="levels">Chọn bài khác</button>' +
        '</div>' +
      '</div>';
    box.querySelector('[data-resume="go"]').addEventListener('click', function () { runTask('learn'); });
    var on = box.querySelector('[data-resume="review"]');
    if (on) on.addEventListener('click', function () { runTask('review'); });
    veResumeSao();
    if (window.MucTieuBaiUI) window.MucTieuBaiUI.ganResume(box);
    box.querySelector('[data-resume="levels"]').addEventListener('click', function () {
      practiceLevel = target.levelId;
      selectLevel(target.levelId);
    });
    veDauTrang(); // nut lon trong canh pho noi cung mot bai
  }

  // Muc tieu sao moi ngay tren the "Hoc tiep" (so sao lay tu su kien hw:stars cua widgets.js)
  var SAO_MUC_TIEU = 30, saoHomNay = null;
  window.addEventListener('hw:stars', function (e) {
    var d = e.detail || {};
    saoHomNay = d.loggedIn && d.ready ? (Number(d.today) || 0) : null;
    veResumeSao();
  });
  function veResumeSao() {
    var el = document.getElementById('resumeSao');
    if (!el) return;
    if (saoHomNay == null) { el.hidden = true; return; }
    var pct = Math.min(100, Math.round(saoHomNay / SAO_MUC_TIEU * 100));
    el.hidden = false;
    el.innerHTML = '<span class="resume-sao-t">' + uiIcon('final') + '<span>Sao hôm nay: <b>' + saoHomNay + '/' + SAO_MUC_TIEU + '</b>' +
      (saoHomNay >= SAO_MUC_TIEU ? ' · đạt mục tiêu!' : ' · còn ' + (SAO_MUC_TIEU - saoHomNay) + ' sao') + '</span></span>' +
      '<span class="resume-sao-bar"><span style="width:' + pct + '%"></span></span>';
  }

  // Nut nen sang / toi tren thanh tren. Mac dinh nen sang; bam de doi va luu lua
  // chon. theme.js ap dung luc tai trang.
  function themeHienTai() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t === 'dark' || t === 'light') return t;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  function veNutTheme() {
    var b = $('#themeToggle');
    if (!b) return;
    var toi = themeHienTai() === 'dark';
    b.setAttribute('aria-pressed', toi ? 'true' : 'false');
    b.setAttribute('aria-label', toi ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối');
    b.classList.toggle('is-dark', toi);
  }
  function initThemeToggle() {
    var b = $('#themeToggle');
    if (!b) return;
    b.addEventListener('click', function () {
      var moi = themeHienTai() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('hyv_theme', moi); } catch (e) { /* bo qua */ }
      document.documentElement.setAttribute('data-theme', moi);
      veNutTheme();
    });
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) mq.addEventListener('change', veNutTheme);
    }
    veNutTheme();
  }

  // Hai muc gap o cuoi trang chu (Thong ke / Bang vang): nho hoc sinh da mo hay dong
  function initHomeFolds() {
    var saved = readJSON('hyv_home_folds', {});
    ['statsFold', 'boardsFold', 'hskMapFold'].forEach(function (id) {
      var el = $('#' + id);
      if (!el) return;
      if (typeof saved[id] === 'boolean') el.open = saved[id];
      // dien thoai: Bang vang dai ~800px -> mac dinh thu gon (2026-12-27); em mo ra 1 lan thi lan sau van mo
      else if (id === 'boardsFold' && window.matchMedia && matchMedia('(max-width: 759px)').matches) el.open = false;
      el.addEventListener('toggle', function () {
        var cur = readJSON('hyv_home_folds', {});
        cur[id] = el.open;
        writeJSON('hyv_home_folds', cur);
      });
    });
    var link = $('#statsOpen');
    if (link) link.addEventListener('click', function () {
      var f = $('#statsFold');
      if (!f) return;
      f.open = true;
      f.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // The "Nhiem vu hom nay" (#continueCard) dang bi CSS an han (style.css "Toi gian trang chu"):
  // khong ve danh sach viec / thanh phut / thanh ngu cho no nua (nhung van ve the Hoc tiep + the On hom nay)
  function taskCardAn() {
    var c = document.getElementById('continueCard');
    if (!c) return true;
    try { return getComputedStyle(c).display === 'none'; } catch (e) { return false; }
  }

  function renderTaskCard() {
    var list = $('#taskList');
    if (!list) return;
    if (taskCardAn()) {
      if (window.OnHomNay) { try { window.OnHomNay.veThe(); } catch (e) { /* bo qua */ } }
      renderResumeCard();
      return;
    }
    var t = taskLog();
    var last = getLastLesson();
    var target = nextLearnTarget();
    var levelName = last ? (PRACTICE_LEVEL_LABEL[last.levelId] || last.levelId.toUpperCase()) : '';

    var srs = srsStats();
    var reviewItem = srs.total >= 4
      ? { key: 'review', ico: 'review', title: srs.due > SRS_NHANH ? 'Ôn nhanh 3–5 phút · ' + SRS_NHANH + ' từ gấp nhất' : srs.due ? 'Ôn ' + srs.due + ' từ đến hạn hôm nay' : 'Luyện tự do 10 từ', time: srs.due > SRS_NHANH ? '3–5 phút' : '3 phút',
          sub: srs.due > SRS_NHANH ? 'Hôm nay có ' + srs.due + ' từ đến hạn — không cần ôn hết một lần' : srs.due ? 'Ôn đúng lúc sắp quên để nhớ lâu · ' + srs.known + '/' + srs.total + ' từ đã thuộc' : 'Hôm nay không có từ đến hạn · ' + srs.known + '/' + srs.total + ' từ đã thuộc' }
      : { key: 'review', ico: 'review', title: 'Ôn 10 từ cũ', time: '2 phút',
          sub: last ? 'Từ vựng ' + levelName + ' em đã học' : 'Học bài đầu tiên trước, rồi ôn từ ở đây' };
    var items = [
      reviewItem,
      { key: 'learn', ico: 'vocab', title: target
          ? (target.finished ? 'Ôn lại bài ' + target.lesson.number : (target.isNext ? 'Học bài ' + target.lesson.number + ': ' + target.lesson.title : 'Học tiếp: Bước ' + target.stepNo + ' · ' + target.step.title))
          : 'Học bài đầu tiên', time: target && target.step ? target.step.min + ' phút' : '8 phút',
        sub: target ? 'Bài ' + target.lesson.number + ' · ' + levelName : 'Chọn cấp độ phù hợp với em' },
      { key: 'idiom', ico: 'idiom', title: 'Thành ngữ hôm nay' + (idiomOfToday() ? ': <span class="hanzi">' + rsEsc(idiomOfToday().zh) + '</span>' : ''), time: '1 phút', sub: 'Bấm để đọc nghĩa và câu chuyện' }
    ];
    list.innerHTML = items.map(function (it) {
      var done = !!t[it.key];
      return '<li class="task-item' + (done ? ' is-done' : '') + '">' +
        '<button type="button" class="task-btn" data-task="' + it.key + '"' + (done ? ' aria-pressed="true"' : '') + '>' +
          '<span class="task-check" aria-hidden="true">' + uiIcon(done ? 'check' : it.ico) + '</span>' +
          '<span class="task-body"><b>' + it.title + '</b><small>' + it.time + ' · ' + it.sub + '</small></span>' +
          '<span class="task-arrow" aria-hidden="true">' + (done ? 'Xong' : uiIcon('arrow')) + '</span>' +
        '</button></li>';
    }).join('');
    $all('[data-task]', list).forEach(function (btn) {
      btn.addEventListener('click', function () { runTask(btn.getAttribute('data-task')); });
    });

    var doneCount = ['review', 'learn', 'idiom'].filter(function (k) { return t[k]; }).length;
    var title = $('#taskTitle');
    if (doneCount === 3) title.textContent = 'Xong nhiệm vụ hôm nay!';
    else if (doneCount > 0) title.textContent = 'Còn ' + (3 - doneCount) + ' việc nữa thôi';
    else title.textContent = '3 việc nhỏ · khoảng 11 phút';
    var reward = $('#taskReward');
    if (reward) {
      var auth = readJSON(STORAGE_KEYS.auth, null);
      // Sao thuong can ca 3 viec; chuoi ngay hoc chi can 1 viec hoc that (QUY_TAC_NGAY_HOC)
      var hocHomNay = readJSON(STORAGE_KEYS.studyDays, []).indexOf(dateKey(new Date())) !== -1;
      reward.innerHTML = (doneCount === 3
        ? (auth && auth.token ? 'Đã nhận <b>+10 sao</b> · Mai gặp lại nhé!' : 'Xong cả 3 việc · <b>Đăng nhập</b> để nhận +10 sao mỗi ngày')
        : 'Làm xong cả 3 việc: <b>+10 sao</b>') +
        '<span class="task-streak-rule">' + (hocHomNay
          ? '🔥 Hôm nay đã tính 1 ngày học — chuỗi được giữ.'
          : '🔥 Giữ chuỗi chỉ cần 1 việc: xong 1 lượt ôn, 1 bước bài học hoặc làm từ 5 câu bài tập.') + '</span>';
    }
    renderTaskGoal();
    if (window.OnHomNay) { try { window.OnHomNay.veThe(); } catch (e) { /* bo qua */ } }
    renderResumeCard();
  }

  // "Hom nay: 12/15 phut" — so phut do widgets.js dem (hw:stars / hwDayMinutes)
  function renderTaskGoal() {
    var text = $('#taskGoalText');
    if (!text || taskCardAn()) return;
    var d = lastStarDetail;
    var min = d && typeof d.todayMin === 'number' ? d.todayMin : (window.hwDayMinutes ? window.hwDayMinutes().min : 0);
    var goal = d && d.goalMin ? d.goalMin : 15;
    var pct = Math.max(0, Math.min(100, Math.round(min / goal * 100)));
    text.textContent = 'Hôm nay: ' + min + '/' + goal + ' phút';
    $('#taskGoalFill').style.width = pct + '%';
    var hint = $('#taskGoalHint');
    if (hint) hint.textContent = min >= goal ? 'Đã đạt mục tiêu hôm nay!' : 'Mục tiêu ' + goal + ' phút mỗi ngày · tính khi em đang học';
    $('#taskGoal').classList.toggle('is-reached', min >= goal);
  }

  function runTask(key) {
    var last = getLastLesson();
    if (key === 'review') {
      if (srsStats().total >= 4) { showSrsPractice(); return; }
      if (!last) { var head = $('#levelsHead'); if (head) head.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      showDailyReview(last.levelId, last.lesson);
      return;
    }
    if (key === 'learn') {
      var target = nextLearnTarget();
      // Chua hoc bai nao: mo thang Bai 1 (dung bai ghi tren the "Học bài mới: Bài 1"), khong chi cuon xuong cho chon cap
      if (!target) { startFirstLesson(capBatDau()); return; }
      practiceLevel = target.levelId;
      currentLevelId = target.levelId;
      renderLevelSubmenu();
      // Vao thang lo trinh bai hoc (hoc sinh thay buoc tiep theo dang duoc to do)
      showLessonHub(target.levelId, target.lesson);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (key === 'idiom') {
      napIdioms().then(function () {
        var d = idiomOfToday();
        if (d) openIdiomDetail(d);
      });
    }
  }

  /* ---------------- On tap ngat quang (spaced repetition) ----------------
     Moi tu da hoc nam trong 1 "hop nho" 1-6. Dung -> len hop, lan on sau cach xa dan
     (1, 2, 4, 7, 15, 30 ngay); sai -> ve hop 1, on lai ngay mai. Tu vao lich on khi
     hoc sinh mo Tu vung / Flashcard cua bai. Luu localStorage hyv_srs, dong bo len
     tai khoan (may chu chi giu url/box/due/at; pinyin & nghia lay lai tu du lieu bai). */

  var SRS_KEY = 'hyv_srs';
  var SRS_INTERVALS = [1, 1, 2, 4, 7, 15, 30]; // theo hop 0..6 (ngay)
  var SRS_SESSION = 10;

  /* ---- Chong don on (2026-12-24, bao cao "Thiet ke giu chan" muc 2) ----
     · Tu MOI (hop 0, chua on lan nao) vao lich toi da SRS_MOI_NGAY tu / ngay: du thi xep hang sang ngay sau
       (ghi san ngay den han khi vao lich — srsXepNgayMoi; tu sai o bai / tro choi da o hop 1 nen khong tinh).
     · So tu cu den han > SRS_NGUONG_DUNG: tam dung tu moi (srsCanBang day tu moi den han sang cac ngay sau).
     · Phien mac dinh = "On nhanh 3–5 phut": SRS_NHANH tu gap nhat (qua han lau, hay sai, hop thap) chu khong bat on het.
     · e.sai = so lan sai (toi da 1 lan/ngay, e.sn = ngay sai cuoi, chi tren may); sai >= SRS_KHO va chua thuoc = "Tu kho".
     · e.n = so lan da on (dong bo) -> "chu da on" (Ban do HSK, chi tang). Tu cu chua co n: tam tinh = hop. */
  var SRS_MOI_NGAY = 8;
  var SRS_NGUONG_DUNG = 60;
  var SRS_NHANH = 15;
  var SRS_KHO = 5;
  var SRS_GIAY_TU = 15; // uoc luong giay cho 1 the tu (du bao "khoang M phut")
  var SRS_NHO = { hsk1: 1, hsk1v3: 1, yct: 1 }; // cap nho: hop 0-2 van chon dap an, hop 3+ moi go / nghe

  function srsAll() { return readJSON(SRS_KEY, {}); }
  function srsDayAfter(n) { return dateKey(new Date(Date.now() + n * 86400000)); }

  // So tu moi (hop 0) da xep vao tung ngay den han
  function srsDemMoiTheoNgay(all) {
    var m = {};
    Object.keys(all).forEach(function (k) { var e = all[k]; if (e && !(e.box || 0) && e.due) m[e.due] = (m[e.due] || 0) + 1; });
    return m;
  }
  // Ngay som nhat (tu `tu` ngay nua) con cho cho 1 tu moi
  function srsXepNgayMoi(dem, tu) {
    for (var i = tu; i < 400; i++) {
      var d = srsDayAfter(i);
      if ((dem[d] || 0) < SRS_MOI_NGAY) { dem[d] = (dem[d] || 0) + 1; return d; }
    }
    return srsDayAfter(tu);
  }
  function srsLaKho(e) { return !!e && (e.sai || 0) >= SRS_KHO && (e.box || 0) < 4; }
  function srsTuKho(all) {
    all = all || srsAll();
    return Object.keys(all).filter(function (k) { return srsLaKho(all[k]); })
      .sort(function (a, b) { return (all[b].sai || 0) - (all[a].sai || 0) || (all[a].box || 0) - (all[b].box || 0); });
  }
  // Ghi 1 lan tra loi vao the (khong ghi file): dem lan on, lan sai (1 lan/ngay)
  function srsDemLan(e, ok, today) {
    e.n = (e.n != null ? e.n : (e.box || 0)) + 1;
    if (!ok && e.sn !== today) { e.sai = (e.sai || 0) + 1; e.sn = today; }
  }

  // Can bang lich moi ngay (goi tu srsStats / truoc phien on): giu toi da SRS_MOI_NGAY tu moi den han hom nay
  // (0 tu neu dang qua tai), con lai day sang ngay sau. Doi ngay thi at + 1 ms de may chu nhan ban moi
  // ma van thua moi lan on that o may khac (at = luc on, lon hon nhieu).
  // Tra ve { dung: dang tam dung tu moi, cu: so tu cu den han, cho: so tu moi xep hang sau ngay mai }
  function srsCanBang() {
    var today = dateKey(new Date()), mai = srsDayAfter(1), all = srsAll(), keys = Object.keys(all);
    var cu = 0, moi = [], cho = 0;
    keys.forEach(function (k) {
      var e = all[k];
      if (!e || !e.due) return;
      if (e.due > today) { if (!(e.box || 0) && e.due > mai) cho++; return; }
      if (e.box || 0) cu++; else moi.push(k);
    });
    var dung = cu > SRS_NGUONG_DUNG, giu = dung ? 0 : SRS_MOI_NGAY;
    if (moi.length > giu) {
      var soTu = window.SoTu ? window.SoTu.co : function () { return false; };
      moi.sort(function (a, b) {
        return (soTu(b) ? 1 : 0) - (soTu(a) ? 1 : 0) || (all[a].due < all[b].due ? -1 : all[a].due > all[b].due ? 1 : (all[a].at || 0) - (all[b].at || 0));
      });
      var dem = srsDemMoiTheoNgay(all);
      moi.slice(giu).forEach(function (k) {
        var e = all[k];
        dem[e.due] = (dem[e.due] || 1) - 1;
        e.due = srsXepNgayMoi(dem, 1);
        e.at = (e.at || 0) + 1;
        if (e.due > mai) cho++;
      });
      writeJSON(SRS_KEY, all);
      syncProgressToServer();
    }
    return { dung: dung, cu: cu, cho: cho };
  }

  // Du bao: so tu den han (toi ngay +n) va so phut uoc luong
  function srsDuBao(n) {
    var all = srsAll(), d = srsDayAfter(n);
    var so = Object.keys(all).filter(function (k) { return all[k] && all[k].due <= d; }).length;
    return { tu: so, phut: so ? Math.max(1, Math.round(so * SRS_GIAY_TU / 60)) : 0 };
  }

  function srsEnroll(lesson, vocab) {
    if (!lesson || !vocab || !vocab.length) return;
    var all = srsAll(), changed = false, dem = null;
    vocab.forEach(function (v) {
      if (!v.zh || v.zh.length > 12) return;
      var e = all[v.zh];
      if (!e) {
        // tu moi xep hang: moi ngay toi da SRS_MOI_NGAY tu bat dau on
        if (!dem) dem = srsDemMoiTheoNgay(all);
        all[v.zh] = { url: lesson.fullPageUrl, box: 0, due: srsXepNgayMoi(dem, 1), at: Date.now(), py: v.py, vn: v.vn, hv: v.hv || '' };
        changed = true;
      }
      else if (!e.vn) { e.py = v.py; e.vn = v.vn; e.hv = v.hv || ''; changed = true; }
    });
    if (changed) { writeJSON(SRS_KEY, all); syncProgressToServer(); if (!$('#home').hidden) renderTaskCard(); }
  }

  // Tra loi trong phien on (va bai kiem tra cuoi goi srsAnswer(zh, false) cho tu sai).
  // e.up = ngay cuoi cung hop cua tu bi doi boi 1 cau tra loi (chi luu tren may,
  // khong gui len server) — dung de chan "len hop nhieu lan trong 1 ngay" o srsSignal.
  function srsAnswer(zh, ok) {
    var all = srsAll(), e = all[zh];
    if (!e) return;
    if (!ok && window.CauSai && window.CauSai.tuSai) window.CauSai.tuSai(zh); // bao cao giao vien "Câu lớp hay sai"
    srsDemLan(e, ok, dateKey(new Date()));
    e.box = ok ? Math.min(6, (e.box || 0) + 1) : 1;
    e.due = srsDayAfter(SRS_INTERVALS[e.box]);
    e.at = Date.now();
    e.up = dateKey(new Date());
    writeJSON(SRS_KEY, all);
    syncProgressToServer();
  }

  /* Tin hieu tu cac phan hoc khac (flashcard, quiz tu vung, on tap bai, game trong bai):
     - sai -> rot hop y nhu trong phien on (srsAnswer(zh, false));
     - dung -> moi tu chi duoc len 1 hop moi ngay, va chi len toi hop SRS_SIGNAL_MAX_BOX:
       muon vao "da thuoc" (hop 4+) phai qua phien on, noi tu hop 1 tro len la cau nho lai (cap nho: hop 3+)
       (go chu/pinyin hoac nghe chon nghia) chu khong phai nhan dien 4 lua chon.
     Bo qua khi dang dung lai bai lam do (rsQuiet) de khong cham diem 2 lan. */
  var SRS_SIGNAL_MAX_BOX = 3;
  function srsSignal(zh, ok) {
    if (rsRestoring || !zh) return;
    var key = String(zh).trim();
    var all = srsAll(), e = all[key];
    if (!e) return;
    var today = dateKey(new Date());
    if (!ok) {
      if (window.CauSai && window.CauSai.tuSai) window.CauSai.tuSai(key); // bao cao giao vien "Câu lớp hay sai"
      // Sai trong bai tap / tro choi (ngoai buoi on): chi lui 1 hop, hen on lai ngay mai.
      // Bam "Chua nho" o the lat va sai o bai kiem tra cuoi bai van ve hop dau (srsAnswer).
      srsDemLan(e, false, today);
      e.box = Math.max(1, (e.box || 0) - 1);
      e.due = srsDayAfter(SRS_INTERVALS[e.box]);
      e.at = Date.now();
      e.up = today;
      writeJSON(SRS_KEY, all);
      syncProgressToServer();
      return;
    }
    if (e.up === today || (e.box || 0) >= SRS_SIGNAL_MAX_BOX) return;
    srsDemLan(e, true, today);
    e.box = (e.box || 0) + 1;
    e.due = srsDayAfter(SRS_INTERVALS[e.box]);
    e.at = Date.now();
    e.up = today;
    writeJSON(SRS_KEY, all);
    syncProgressToServer();
  }

  // Tu (khoa SRS) ung voi 1 cap trong tro ghep: hai nua ghep lai thanh tu (女朋 + 友),
  // hoac 1 ve la tu con ve kia la nghia tieng Viet. Cap cum tu (买 + 手表) khong tinh.
  function srsWordForPair(left, right) {
    var all = srsAll(), cjk = /[㐀-鿿]/;
    var l = String(left == null ? '' : left).trim(), r = String(right == null ? '' : right).trim();
    if (l && r && all[l + r]) return l + r;
    if (all[l] && !cjk.test(r)) return l;
    if (all[r] && !cjk.test(l)) return r;
    return null;
  }

  function srsWordFor(text) {
    var k = String(text == null ? '' : text).trim();
    return k && srsAll()[k] ? k : null;
  }

  function srsStats() {
    var cb = srsCanBang(); // tu moi qua tran / dang qua tai -> xep sang ngay sau truoc khi dem
    var all = srsAll(), today = dateKey(new Date());
    var keys = Object.keys(all);
    var due = keys.filter(function (k) { return all[k].due <= today; });
    return { total: keys.length, due: due.length, known: keys.filter(function (k) { return all[k].box >= 4; }).length,
      kho: keys.filter(function (k) { return srsLaKho(all[k]); }).length, dung: cb.dung, cho: cb.cho };
  }

  function srsForSync() {
    var all = srsAll(), out = {};
    Object.keys(all).forEach(function (k) {
      var e = all[k], o = out[k] = { url: e.url, box: e.box, due: e.due, at: e.at };
      if (e.sai) o.sai = e.sai;
      if (e.n) o.n = e.n;
    });
    return out;
  }

  function srsMergeFromServer(remote) {
    if (!remote || typeof remote !== 'object') return;
    var all = srsAll(), changed = false;
    Object.keys(remote).forEach(function (k) {
      var r = remote[k], l = all[k];
      if (!l || (l.at || 0) < (r.at || 0)) {
        all[k] = { url: r.url, box: r.box, due: r.due, at: r.at, py: l && l.py, vn: l && l.vn, hv: l && l.hv, up: l && l.up, sn: l && l.sn };
        // so lan sai / so lan on: lay so lon nhat (khong bao gio giam)
        var sai = Math.max((l && l.sai) || 0, r.sai || 0), n = Math.max((l && l.n) || 0, r.n || 0);
        if (sai) all[k].sai = sai;
        if (n) all[k].n = n;
        changed = true;
      }
    });
    if (changed) writeJSON(SRS_KEY, all);
  }

  // Tu tu bai khac duoc dong bo ve (chua co pinyin/nghia tren may nay): tai lai tu du lieu bai
  function srsFillDetails(words) {
    var all = srsAll();
    var urls = {};
    words.forEach(function (w) { if (!all[w].vn && all[w].url) urls[all[w].url] = 1; });
    var lessons = [];
    Object.keys(READY_LEVELS).forEach(function (id) {
      ((APP_DATA.lessons && APP_DATA.lessons[id]) || []).forEach(function (l) { if (urls[l.fullPageUrl]) lessons.push(l); });
    });
    return Promise.all(lessons.map(function (l) {
      return loadLessonRawData(l).then(function (d) {
        var a = srsAll();
        (d.vocabData || []).forEach(function (v) { if (a[v.zh] && !a[v.zh].vn) { a[v.zh].py = v.py; a[v.zh].vn = v.vn; a[v.zh].hv = v.hv || ''; } });
        writeJSON(SRS_KEY, a);
      }).catch(function () { /* bo qua bai loi */ });
    }));
  }

  /* ---- Chon bai on (2026-11-16, co giao: "on tap ngat quang cho chon bai on tap") ----
     Mac dinh: cac bai cua "cap em dang hoc" (capHoc), chua chon cap thi tat ca. Em chon 1 / vai bai / ca cap;
     luu theo tai khoan tren may (hyv_srs_chon). Tu cu chua ghi bai (khong co url) chi on khi chon "Tat ca bai". */
  var SRS_CHON_KEY = 'hyv_srs_chon';
  var srsChonMo = false;
  function srsBaiCo(all) {
    var today = dateKey(new Date()), m = {};
    Object.keys(all).forEach(function (k) {
      var e = all[k];
      if (!e || !e.url) return;
      var x = m[e.url] || (m[e.url] = { tong: 0, han: 0 });
      x.tong++;
      if (e.due <= today) x.han++;
    });
    var thuTu = Object.keys(READY_LEVELS);
    return Object.keys(m).map(function (u) {
      var i = lessonByUrl(u);
      return i && READY_LEVELS[i.levelId] ? { url: u, levelId: i.levelId, lesson: i.lesson, tong: m[u].tong, han: m[u].han } : null;
    }).filter(Boolean).sort(function (a, b) {
      return (thuTu.indexOf(a.levelId) - thuTu.indexOf(b.levelId)) || (a.lesson.number - b.lesson.number);
    });
  }
  // { map: { url: 1 } | null (= tat ca bai), ten: mo ta ngan, tuChon: em da tu chon }
  function srsChonHieuLuc(bai) {
    var co = {};
    bai.forEach(function (b) { co[b.url] = 1; });
    var luu = readJSON(SRS_CHON_KEY, null), map = null, tuChon = false;
    if (luu && (luu.uid || null) === (currentUserId() || null)) {
      tuChon = true;
      if (luu.urls && luu.urls.length) {
        map = {};
        luu.urls.forEach(function (u) { if (co[u]) map[u] = 1; });
        if (!Object.keys(map).length) { map = null; tuChon = false; }
      }
    }
    if (!tuChon) {
      var cap = capHoc();
      var cuaCap = cap ? bai.filter(function (b) { return b.levelId === cap; }) : [];
      if (cuaCap.length && cuaCap.length < bai.length) { map = {}; cuaCap.forEach(function (b) { map[b.url] = 1; }); }
    }
    var ten = 'Tất cả bài đã học';
    if (map) {
      var ds = bai.filter(function (b) { return map[b.url]; });
      var lvs = {};
      ds.forEach(function (b) { lvs[b.levelId] = (lvs[b.levelId] || 0) + 1; });
      var lk = Object.keys(lvs);
      var caCap = lk.length === 1 && bai.filter(function (b) { return b.levelId === lk[0]; }).length === ds.length;
      ten = caCap ? 'Cả ' + (PRACTICE_LEVEL_LABEL[lk[0]] || lk[0])
        : ds.length <= 3 ? ds.map(function (b) { return (lk.length > 1 ? (PRACTICE_LEVEL_LABEL[b.levelId] || b.levelId) + ' ' : '') + 'Bài ' + b.lesson.number; }).join(', ')
        : ds.length + ' bài đã chọn';
    }
    return { map: map, ten: ten, tuChon: tuChon };
  }
  function srsVeChon(bai, chon) {
    var box = document.getElementById('srsChon');
    if (!box) {
      box = document.createElement('div');
      box.id = 'srsChon';
      var c = document.getElementById('srsContent');
      c.parentNode.insertBefore(box, c);
    }
    if (!bai.length) { box.hidden = true; return; }
    box.hidden = false;
    var dangChon = chon.map || {};
    var h = '<div class="srs-chon-dau"><span>📚 Ôn từ: <b>' + rsEsc(chon.ten) + '</b></span>' +
      '<button type="button" class="srs-chon-mo" aria-expanded="' + srsChonMo + '" data-srs-chon="mo">' + (srsChonMo ? 'Đóng' : 'Chọn bài ôn') + '</button></div>';
    if (srsChonMo) {
      var nhom = {};
      bai.forEach(function (b) { (nhom[b.levelId] = nhom[b.levelId] || []).push(b); });
      h += '<div class="srs-chon-than">';
      Object.keys(nhom).forEach(function (lv) {
        h += '<div class="srs-chon-cap"><div class="srs-chon-cap-dau"><b>' + rsEsc(PRACTICE_LEVEL_LABEL[lv] || lv) + '</b>' +
          '<button type="button" class="srs-chon-link" data-srs-cap="' + rsEsc(lv) + '">Chọn cả cấp</button></div><div class="srs-chon-ds">';
        nhom[lv].forEach(function (b) {
          var on = chon.map ? !!dangChon[b.url] : true;
          h += '<label class="srs-chon-bai"><input type="checkbox" value="' + rsEsc(b.url) + '" data-lv="' + rsEsc(lv) + '"' + (on ? ' checked' : '') + '>' +
            '<span><b>Bài ' + b.lesson.number + '</b><small>' + b.tong + ' từ' + (b.han ? ' · <em>' + b.han + ' đến hạn</em>' : '') + '</small></span></label>';
        });
        h += '</div></div>';
      });
      h += '<div class="srs-chon-nut"><button type="button" class="srs-chon-phu" data-srs-chon="tat">Tất cả bài</button>' +
        '<button type="button" class="srs-chon-chinh" data-srs-chon="on">Ôn các bài đã chọn</button></div><p class="srs-chon-loi" hidden></p></div>';
    }
    box.className = 'srs-chon' + (srsChonMo ? ' is-mo' : '');
    box.innerHTML = h;
    var hop = function () { return $all('.srs-chon-bai input', box); };
    box.onclick = function (e) {
      var t = e.target.closest('[data-srs-chon], [data-srs-cap]');
      if (!t) return;
      if (t.hasAttribute('data-srs-cap')) {
        var lv = t.getAttribute('data-srs-cap');
        hop().forEach(function (i) { i.checked = i.getAttribute('data-lv') === lv; });
        return;
      }
      var hd = t.getAttribute('data-srs-chon');
      if (hd === 'mo') { srsChonMo = !srsChonMo; srsVeChon(bai, chon); return; }
      if (hd === 'tat') {
        writeJSON(SRS_CHON_KEY, { uid: currentUserId(), urls: [] });
        srsChonMo = false;
        showSrsPractice();
        return;
      }
      if (hd === 'on') {
        var urls = hop().filter(function (i) { return i.checked; }).map(function (i) { return i.value; });
        if (!urls.length) { var l = box.querySelector('.srs-chon-loi'); l.textContent = 'Chọn ít nhất 1 bài nhé.'; l.hidden = false; return; }
        writeJSON(SRS_CHON_KEY, { uid: currentUserId(), urls: urls.length === bai.length ? [] : urls });
        srsChonMo = false;
        showSrsPractice();
      }
    };
  }

  var srsState = null;
  // Luyen tu do: tu em hay quen (hay sai, hop thap, den han), tranh tu vua on hom nay. Tu den han van cham bang srsAnswer.
  // Khong lay tu moi dang xep hang (hop 0) tru khi khong con tu nao khac — de tran tu moi / ngay van giu.
  function srsTuDo(keys, all, today, pick, n) {
    var co = {};
    pick.forEach(function (k) { co[k] = 1; });
    var ds = keys.filter(function (k) { return !co[k] && (all[k].box || 0) > 0; });
    if (!ds.length && !pick.length) ds = keys.filter(function (k) { return !co[k]; });
    ds.map(function (k) { var e = all[k]; return { k: k, d: (e.sai || 0) * 2 + (6 - (e.box || 0)) + (e.up === today ? -4 : 0) + (e.due <= today ? 2 : 0) + Math.random() * 3 }; })
      .sort(function (a, b) { return b.d - a.d; })
      .slice(0, Math.max(0, n - pick.length)).forEach(function (x) { pick.push(x.k); });
    return pick;
  }

  // Tu kho: cau vi du cua chinh bai hoc (vocabData.exList / ex_zh, thieu thi cau hoi thoai co tu do) -> { zh: { zh, vn } }
  function srsNapCau(keys) {
    var all = srsAll(), theoBai = {}, ra = {};
    keys.forEach(function (k) { var u = all[k] && all[k].url; if (u) (theoBai[u] = theoBai[u] || []).push(k); });
    return Promise.all(Object.keys(theoBai).map(function (u) {
      var info = lessonByUrl(u);
      if (!info) return null;
      return loadLessonRawData(info.lesson).then(function (d) {
        theoBai[u].forEach(function (zh) {
          var ds = [];
          (d.vocabData || []).forEach(function (v) {
            if (!v || String(v.zh || '').trim() !== zh) return;
            (v.exList || []).concat(v.ex_zh ? [{ zh: v.ex_zh, vn: v.ex_vn }] : []).forEach(function (x) {
              if (x && x.zh && x.zh.indexOf(zh) >= 0 && !ds.some(function (y) { return y.zh === x.zh; })) ds.push({ zh: String(x.zh), vn: String(x.vn || '') });
            });
          });
          if (!ds.length) {
            (d.dialogData || []).forEach(function (h) {
              ((h && h.lines) || []).forEach(function (l) { if (l && l.zh && l.zh.indexOf(zh) >= 0 && l.zh.length <= 40) ds.push({ zh: String(l.zh), vn: String(l.vn || '') }); });
            });
          }
          if (ds.length) ra[zh] = ds[Math.floor(Math.random() * ds.length)];
        });
      }).catch(function () { /* bo qua bai loi */ });
    })).then(function () { return ra; });
  }

  // Dong du bao + cac nut doi che do tren dau man On tap ngat quang
  function srsVeDuBao(che, x) {
    var box = document.getElementById('srsDuBao');
    if (!box) {
      box = document.createElement('div');
      box.id = 'srsDuBao';
      box.className = 'srs-db';
      var c = $('#srsContent');
      c.parentNode.insertBefore(box, c);
    }
    box.hidden = false;
    var mai = srsDuBao(1);
    var dau = che === 'kho'
      ? '🧱 <b>Luyện Từ khó</b> · ' + x.phien + ' từ em sai từ ' + SRS_KHO + ' lần trở lên — nghe câu rồi điền từ, nghe rồi viết lại'
      : che === 'tudo'
        ? (x.due ? '🔓 <b>Luyện tự do</b> · ' + x.phien + ' từ em hay quên' : '🎉 <b>Hôm nay em đã ôn hết từ đến hạn.</b> Luyện tự do ' + x.phien + ' từ em hay quên, lịch ôn vẫn giữ nguyên')
        : '⚡ <b>Ôn nhanh 3–5 phút</b> · ' + x.phien + ' từ gấp nhất' + (x.gram ? ' + ' + x.gram + ' câu ngữ pháp' : '') + (x.due > x.phien ? ' <span class="srs-db-phu">(hôm nay có ' + x.due + ' từ đến hạn — không cần ôn hết một lần)</span>' : '');
    var nut = '';
    if (che !== 'nhanh' && x.due) nut += '<button type="button" class="srs-db-nut is-chinh" data-srs-che="nhanh">⚡ Ôn nhanh 3–5 phút</button>';
    if (che !== 'kho' && x.kho) nut += '<button type="button" class="srs-db-nut is-kho" data-srs-che="kho">🧱 Từ khó (' + x.kho + ')</button>';
    if (che !== 'tudo') nut += '<button type="button" class="srs-db-nut" data-srs-che="tudo">🔓 Luyện tự do</button>';
    box.innerHTML = '<p class="srs-db-dau">' + dau + '</p>' +
      '<p class="srs-db-mai">📅 Ngày mai: ' + (mai.tu ? '<b>' + mai.tu + ' từ</b> · khoảng ' + mai.phut + ' phút' : 'chưa có từ đến hạn') + '</p>' +
      (x.cb.dung ? '<p class="srs-db-note is-dung">⏸ Có ' + x.cb.cu + ' từ cũ đến hạn nên tạm dừng thêm từ mới — mỗi ngày ôn một lượt ngắn là đủ, từ mới sẽ tự quay lại.</p>'
        : x.cb.cho ? '<p class="srs-db-note">📥 ' + x.cb.cho + ' từ mới đang xếp hàng — mỗi ngày chỉ thêm tối đa ' + SRS_MOI_NGAY + ' từ mới để lịch ôn không bị dồn.</p>' : '') +
      (nut ? '<div class="srs-db-nuts">' + nut + '</div>' : '');
    box.onclick = function (e) {
      var b = e.target.closest('[data-srs-che]');
      if (b) showSrsPractice(b.getAttribute('data-srs-che'));
    };
  }

  // che: 'nhanh' = On nhanh 3–5 phut (tu den han gap nhat, mac dinh khi co tu den han) · 'tudo' = luyen tu do
  // (khong con tu den han) · 'kho' = Tu kho. Tu DEN HAN cham bang srsAnswer (doi lich), tu khac bang srsSignal (nhe).
  function showSrsPractice(che) {
    if (typeof che !== 'string') che = '';
    $all('#main > .dash-section').forEach(function (s) { s.hidden = s.id !== 'srsPractice'; });
    var wrap = $('#srsContent');
    wrap.innerHTML = '<p style="color:var(--color-gray-500);">Đang chuẩn bị từ cần ôn…</p>';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    var cb = srsCanBang();
    var all = srsAll(), today = dateKey(new Date());
    var tatCaKeys = Object.keys(all);
    var baiCo = srsBaiCo(all), chon = srsChonHieuLuc(baiCo);
    srsVeChon(baiCo, chon);
    // chi lay tu cua cac bai da chon (tu cu khong ghi bai chi on khi chon tat ca)
    var keys = chon.map ? tatCaKeys.filter(function (k) { return all[k] && chon.map[all[k].url]; }) : tatCaKeys;
    var trong = {};
    keys.forEach(function (k) { trong[k] = 1; });
    // Do gap: qua han lau + hay sai + hop thap + tu em danh dau trong So tu; tu moi (hop 0) xep sau tu cu
    var soTu = window.SoTu ? window.SoTu.co : function () { return false; };
    var msNay = Date.parse(today);
    function doGap(k) {
      var e = all[k], tre = Math.max(0, (msNay - Date.parse(e.due)) / 864e5) || 0;
      return tre + (e.sai || 0) * 1.5 + (6 - (e.box || 0)) * 0.5 + (soTu(k) ? 3 : 0) - ((e.box || 0) ? 0 : 2);
    }
    var due = keys.filter(function (k) { return all[k].due <= today; }).sort(function (a, b) { return doGap(b) - doGap(a); });
    var kho = srsTuKho(all).filter(function (k) { return trong[k]; });
    if (che === 'kho' && !kho.length) che = '';
    if (che === 'nhanh' && !due.length) che = '';
    if (!che) che = due.length ? 'nhanh' : 'tudo';
    var pick;
    if (che === 'kho') pick = kho.slice(0, SRS_SESSION);
    else if (che === 'nhanh') {
      pick = due.slice(0, SRS_NHANH);
      if (pick.length < 6) srsTuDo(keys, all, today, pick, SRS_SESSION); // it tu den han: bu tu luyen tu do
    } else pick = srsTuDo(keys, all, today, [], SRS_SESSION);
    var denHan = {};
    pick.forEach(function (k) { if (all[k].due <= today) denHan[k] = 1; });
    srsVeDuBao(che, { phien: pick.length, due: due.length, kho: kho.length, cb: cb });
    Promise.all([
      srsFillDetails(tatCaKeys),
      che === 'nhanh' ? srgPickCards(chon.map).catch(function () { return []; }) : Promise.resolve([]),
      che === 'kho' ? srsNapCau(pick).catch(function () { return {}; }) : Promise.resolve({})
    ]).then(function (res) {
      var a = srsAll(), cau = res[2] || {};
      var items = shuffle(pick.filter(function (k) { return a[k] && a[k].vn; })).map(function (k) { return { zh: k, kho: che === 'kho', cau: cau[k] || null }; });
      // dap an nhieu: lay tu cung cap voi cac bai da chon (de du 4 lua chon ca khi chi chon 1 bai it tu);
      // khong du 4 tu cung cap thi lay ca kho tu
      var pool = tatCaKeys.filter(function (k) { return a[k] && a[k].vn; });
      if (chon.map) {
        var capChon = {};
        baiCo.forEach(function (b) { if (chon.map[b.url]) capChon[b.levelId] = 1; });
        var cungCap = pool.filter(function (k) { var i = a[k].url && lessonByUrl(a[k].url); return i && capChon[i.levelId]; });
        if (cungCap.length >= 4) pool = cungCap;
      }
      if (items.length < 1 || pool.length < 4) {
        wrap.innerHTML = chon.map && pool.length >= 4
          ? '<p>Các bài em chọn chưa có từ để ôn. Bấm <b>Chọn bài ôn</b> ở trên để chọn bài khác nhé.</p>'
          : '<p>Em cần học ít nhất 4 từ (mở phần Học từ của một bài) để bắt đầu ôn tập ngắt quãng.</p>';
        return;
      }
      // Xen the ngu phap (toi da SRG_PER_SESSION) rai deu giua cac tu, khong dat o cau dau
      var gcards = res[1] || [];
      var nWords = items.length;
      gcards.forEach(function (c, i) {
        items.splice(Math.floor((i + 1) * nWords / (gcards.length + 1)) + i + 1, 0, { g: c });
      });
      // Ve lai dong dau voi so that: tu bo qua vi chua co nghia + so the ngu phap xen vao (dem khop "Câu x/N")
      srsVeDuBao(che, { phien: nWords, gram: gcards.length, due: due.length, kho: kho.length, cb: cb });
      srsState = { items: items, baseLen: items.length, pool: pool, pos: 0, score: 0, dueCount: Math.min(due.length, SRS_NHANH), up: 0, retry: [], today: today,
        recallN: 0, gram: gcards.length, gramOk: 0, che: che, denHan: denHan };
      srsRender();
    });
  }

  /* ---- Cau hoi "nho lai" cho tu o hop 3+ (go chu Han / pinyin) ---- */

  // Tach pinyin thanh chu cai + day thanh dieu (dau thanh hoac so 1-4; 0/5 = thanh nhe, bo qua).
  // ü / u: / v deu quy ve "v"; ju/qu/xu/yu viet kieu "jv" cung quy ve "u".
  var SRS_TONE_MARK = { '\u0304': '1', '\u0301': '2', '\u030c': '3', '\u0300': '4' };
  function srsPyParse(s) {
    s = String(s == null ? '' : s).toLowerCase();
    if (s.normalize) s = s.normalize('NFD');
    s = s.replace(/u\u0308/g, 'v').replace(/\u00fc/g, 'v').replace(/u:/g, 'v');
    var letters = '', tones = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      if (SRS_TONE_MARK[c]) tones += SRS_TONE_MARK[c];
      else if (/[1-4]/.test(c)) tones += c;
      else if (/[a-z]/.test(c)) letters += c;
    }
    letters = letters.replace(/([jqxy])v/g, '$1u');
    return { l: letters, t: tones };
  }

  function srsZhNorm(s) {
    return String(s == null ? '' : s).replace(/[\s\u3000…·.,，。!?！？、:：;；'"“”‘’()（）\[\]【】\/／~～\-—_]/g, '');
  }

  // Dung neu go dung chu Han, hoac dung pinyin (khong dau, dau thanh, hay so thanh deu duoc;
  // da go thanh dieu thi thanh phai dung). Chap nhan ca tu khac co CUNG nghia trong lich on.
  // chiTuNay: chi nhan dung tu nay (nghe chep — tu khac cung nghia nhung khac am thi khong tinh)
  function srsRecallMatch(input, zh, chiTuNay) {
    var a = srsAll(), w = a[zh];
    var cands = [zh];
    if (w && w.vn && !chiTuNay) Object.keys(a).forEach(function (k) { if (k !== zh && a[k].vn === w.vn) cands.push(k); });
    var raw = String(input == null ? '' : input).trim();
    if (!raw) return false;
    if (/[\u3400-\u9fff]/.test(raw)) {
      var u = srsZhNorm(raw);
      return cands.some(function (k) {
        return u === srsZhNorm(k) || u === srsZhNorm(k.replace(/[（(][^）)]*[）)]/g, ''));
      });
    }
    var up = srsPyParse(raw);
    if (!up.l) return false;
    return cands.some(function (k) {
      var py = a[k] && a[k].py;
      if (!py) return false;
      return String(py).replace(/[（(][^）)]*[）)]/g, ' ').split(/[\/,;，；、]|\s+hoặc\s+|\s+or\s+/).some(function (alt) {
        var e = srsPyParse(alt);
        return e.l && e.l === up.l && (!up.t || up.t === e.t);
      });
    });
  }

  /* ---- The ngu phap "Cau nao dung?" (lich on rieng, khong tinh vao so tu) ----
     Lay tu loi sai hay gap (GRAMMAR_ERRORS trong /js/grammar-errors-<cap>.js; HSK5/6 lay
     muc "loi" cua ngu phap chia theo diem) cua nhung bai hoc sinh da hoc (co diem).
     Moi the: hop 0-6 + ngay den han giong tu vung, luu localStorage hyv_srs_gram. */
  var SRG_KEY = 'hyv_srs_gram';
  var SRG_PER_SESSION = 3;
  var SRG_ERR_FILES = {
    hsk1: '/js/grammar-errors-hsk1.js', hsk1v3: '/js/grammar-errors-hsk1v3.js',
    hsk2: '/js/grammar-errors-hsk2.js', hsk2v3: '/js/grammar-errors-hsk2v3.js',
    hsk3: '/js/grammar-errors-hsk3.js', hsk3v3: '/js/grammar-errors-hsk3v3.js', hsk4v3: '/js/grammar-errors-hsk4v3.js',
    hsk4: '/js/grammar-errors-hsk4.js', yct: '/js/grammar-errors-yct.js'
  };
  var srgFileState = {};

  function srgEnsureLevel(levelId) {
    if (srgFileState[levelId]) return srgFileState[levelId];
    var p = SRG_ERR_FILES[levelId] ? napScript(SRG_ERR_FILES[levelId])
      : NPT_FILES[levelId] ? ensureNptFiles(levelId) : Promise.resolve();
    srgFileState[levelId] = p;
    return p;
  }

  function srgHash(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  // Danh sach loi sai cua 1 bai: [{ point, wrong, right, why }]
  function srgLessonErrors(url) {
    var ge = window.GRAMMAR_ERRORS && window.GRAMMAR_ERRORS[url];
    if (ge && ge.length) return ge;
    var out = [];
    ((window.NGU_PHAP_TAB && window.NGU_PHAP_TAB[url]) || []).forEach(function (d) {
      (d.loi || []).forEach(function (l) { out.push({ point: d.ten || '', wrong: l.sai, right: l.dung, why: l.why }); });
    });
    return out;
  }

  function srgPickCards(chiUrls) {
    var studied = [];
    Object.keys(READY_LEVELS).forEach(function (id) {
      ((APP_DATA.lessons && APP_DATA.lessons[id]) || []).forEach(function (l) {
        // chiUrls: chi lay the ngu phap cua cac bai em chon o "On tap ngat quang"
        if (lessonHasAnyProgress(l) && (!chiUrls || chiUrls[l.fullPageUrl])) studied.push({ levelId: id, url: l.fullPageUrl });
      });
    });
    if (!studied.length) return Promise.resolve([]);
    var levels = {};
    studied.forEach(function (s) { levels[s.levelId] = 1; });
    return Promise.all(Object.keys(levels).map(srgEnsureLevel)).then(function () {
      var store = readJSON(SRG_KEY, {}), today = dateKey(new Date());
      var cards = [];
      studied.forEach(function (s) {
        srgLessonErrors(s.url).forEach(function (e) {
          if (!e || !e.wrong || !e.right) return;
          // dap an dung co the ghi nhieu cach "A／B": chi lay cach dau
          var right = String(e.right).split(/\s*[／]\s*/)[0].trim();
          var wrong = String(e.wrong).trim();
          if (!right || right === wrong) return;
          cards.push({ id: s.url + '|' + srgHash(wrong + '\u0001' + right), url: s.url, point: e.point || '', wrong: wrong, right: right, why: e.why || '' });
        });
      });
      var due = cards.filter(function (c) { return store[c.id] && store[c.id].due <= today; })
        .sort(function (x, y) { var a = store[x.id], b = store[y.id]; return a.due < b.due ? -1 : a.due > b.due ? 1 : a.box - b.box; });
      var fresh = shuffle(cards.filter(function (c) { return !store[c.id]; }));
      var pick = [], points = {};
      due.concat(fresh).forEach(function (c) {
        // moi phien khong lap lai cung 1 diem ngu phap neu con the khac
        if (pick.length >= SRG_PER_SESSION || points[c.url + '|' + c.point]) return;
        points[c.url + '|' + c.point] = 1;
        pick.push(c);
      });
      return pick;
    });
  }

  function srgBox(id) { var e = readJSON(SRG_KEY, {})[id]; return e ? e.box || 0 : 0; }

  function srgAnswer(card, ok) {
    var store = readJSON(SRG_KEY, {});
    var e = store[card.id] || { box: 0 };
    e.box = ok ? Math.min(6, (e.box || 0) + 1) : 1;
    e.due = srsDayAfter(SRS_INTERVALS[e.box]);
    e.at = Date.now();
    store[card.id] = e;
    writeJSON(SRG_KEY, store);
  }

  function srgStats() {
    var store = readJSON(SRG_KEY, {}), keys = Object.keys(store);
    return { total: keys.length, known: keys.filter(function (k) { return store[k].box >= 4; }).length };
  }

  // Phan dau moi the on: so cau + nhan ben phai + thanh tien do
  function srsHeadHtml(st, right) {
    var isRetry = st.pos >= st.baseLen;
    return '<div class="srs-top"><span>Câu ' + (st.pos + 1) + '/' + st.items.length + (isRetry ? ' · làm lại câu sai' : '') + '</span>' +
        '<span class="srs-box">' + right + '</span></div>' +
      '<div class="srs-bar"><i style="width:' + Math.round(st.pos / st.items.length * 100) + '%"></i></div>';
  }

  function srsInfoHtml(zh, w) {
    return '<b class="hanzi">' + zh + '</b> ' + (w.py || '') + (w.hv ? ' · Hán Việt: ' + w.hv : '') + ' — ' + w.vn;
  }

  // Ghi ket qua 1 tu trong phien on (luot lam lai cau sai khong doi hop)
  function srsRecordWord(zh, w, ok, isRetry) {
    var st = srsState;
    if (typeof sfxQueue === 'function') sfxQueue(ok ? 'correct' : 'wrong');
    if (isRetry) return;
    demCauNgayHoc(); // 5 cau on = 1 ngay hoc (QUY_TAC_NGAY_HOC), khong can on het phien
    var before = w.box || 0;
    // tu den han: doi lich that; luyen tu do / tu kho chua den han: tin hieu nhe (srsSignal)
    if (st.denHan && !st.denHan[zh]) srsSignal(zh, ok); else srsAnswer(zh, ok);
    if (ok) {
      st.score++;
      if (((srsAll()[zh] || {}).box || 0) > before) st.up++;
      // moi lan on dung 1 tu den han = +1 sao (khoa theo ngay den han)
      if (window.hwStarAnswer) window.hwStarAnswer('/srs|' + zh + '|' + st.today);
    } else if (st.retry.indexOf(zh) === -1) { st.retry.push(zh); st.items.push({ zh: zh }); }
  }

  function srsNext(delay) { setTimeout(function () { srsState.pos++; srsRender(); }, delay); }

  // Sau cau sai can doc lai dap an: hien nut "Tiep tuc" thay vi tu chuyen
  function srsContinueBtn() {
    var card = $('#srsContent .vp-quiz-card');
    if (!card) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-primary srs-next';
    btn.textContent = 'Tiếp tục →';
    btn.addEventListener('click', function () { btn.disabled = true; srsState.pos++; srsRender(); });
    card.appendChild(btn);
    try { btn.focus({ preventScroll: true }); } catch (e) { btn.focus(); }
  }

  // 3 tu gay nhieu: khac tu, khac nghia; o che do nghe con phai khac am doc (bo dong am)
  function srsDistractors(st, a, zh, noHomophone) {
    var w = a[zh], me = srsPyParse(w.py).l;
    var pool = st.pool.filter(function (k) {
      if (k === zh || !a[k] || !a[k].vn || a[k].vn === w.vn) return false;
      return !(noHomophone && me && srsPyParse(a[k].py).l === me);
    });
    return shuffle(pool).slice(0, 3);
  }

  function srsRender() {
    var st = srsState, wrap = $('#srsContent'), a = srsAll();
    if (st.pos >= st.items.length) { srsFinish(); return; }
    var it = st.items[st.pos], isRetry = st.pos >= st.baseLen;
    if (it.g) { srsRenderGram(it.g, isRetry); return; }
    var zh = it.zh, w = a[zh];
    if (!w || !w.vn) { st.pos++; srsRender(); return; }
    var box = w.box || 0;
    // Uu tien NHO LAI (2026-12-24, muc 11): lan dau gap (hop 0) va luot lam lai cau sai = chon 4 dap an;
    // tu hop 1 tro len = go chu Han/pinyin xen ke nghe (khong thay chu) roi chon nghia.
    // Cap nho (HSK 1, YCT): giu chon dap an toi hop 2 nhu cu. Tu kho: nghe cau dien tu / nghe chep.
    if (!it.kind) {
      var coNghe = !!window.speechSynthesis && !(window.DocZh && DocZh.coTheNghe && !DocZh.coTheNghe());
      var lvW = w.url ? (lessonByUrl(w.url) || {}).levelId : '';
      if (it.kho && !isRetry) it.kind = it.cau && coNghe ? 'cau' : coNghe ? 'chep' : 'type';
      else if (!isRetry && box >= (SRS_NHO[lvW] ? 3 : 1)) it.kind = (st.recallN++ % 2 === 0 || !coNghe) ? 'type' : 'audio';
      else it.kind = 'pick';
    }
    if (it.kind === 'type' || it.kind === 'cau' || it.kind === 'chep') { srsRenderType(zh, w, isRetry, it); return; }
    var audio = it.kind === 'audio';
    var reverse = !audio && st.pos % 2 === 1; // xen ke: Trung → Viet, Viet → Trung
    var opts = shuffle([zh].concat(srsDistractors(st, a, zh, audio)));
    var prompt;
    if (audio) {
      prompt = '<div class="srs-recall-tag">Nghe và chọn nghĩa</div>' +
        '<button type="button" class="vp-quiz-play-btn" data-speak="' + zh + '">' + uiIcon('loa') + 'Nghe lại</button>' +
        '<div class="fq-q">Từ em vừa nghe có nghĩa là gì?</div>';
    } else if (reverse) {
      prompt = '<div class="fq-q">Chữ Hán nào nghĩa là: <b>' + w.vn + '</b></div>';
    } else {
      prompt = '<div class="fq-zh hanzi">' + zh + '</div><div class="fq-py">' + (w.py || '') + '</div>' +
        '<button type="button" class="vp-speak-btn" data-speak="' + zh + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button>';
    }
    wrap.innerHTML = srsHeadHtml(st, 'Hộp nhớ ' + box + '/6') +
      '<div class="vp-quiz-card"><div class="vp-quiz-prompt">' + prompt +
      '</div><div class="vp-quiz-options">' + opts.map(function (k, i) {
        return '<button type="button" class="vp-option-btn' + (reverse ? ' hanzi' : '') + '" data-i="' + i + '">' + (reverse ? k : a[k].vn) + '</button>';
      }).join('') + '</div>' +
      '<div class="srs-fb" id="srsFb" aria-live="polite"></div></div>';
    $all('[data-speak]', wrap).forEach(function (b) { b.addEventListener('click', function () { vpSpeak(b.getAttribute('data-speak')); }); });
    if (audio) vpSpeak(zh);
    $all('.vp-option-btn', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ok = opts[parseInt(btn.getAttribute('data-i'), 10)] === zh;
        $all('.vp-option-btn', wrap).forEach(function (b, j) {
          b.disabled = true;
          if (opts[j] === zh) b.classList.add('is-correct');
          else if (b === btn) b.classList.add('is-wrong');
        });
        $('#srsFb').innerHTML = (audio && !ok ? '✗ Em vừa nghe: ' : '') + srsInfoHtml(zh, w);
        srsRecordWord(zh, w, ok, isRetry);
        srsNext(ok ? 900 : (audio ? 2600 : 1800));
      });
    });
  }

  // Cau go: 'type' = nghia -> go chu Han/pinyin; 'cau' (Tu kho) = nghe cau vi du cua bai, go tu con thieu;
  // 'chep' (Tu kho) = nghe tu roi go lai (khong thay nghia, bam "Xem nghĩa" neu can)
  function srsRenderType(zh, w, isRetry, it) {
    var st = srsState, wrap = $('#srsContent');
    var kieu = (it && it.kind) || 'type', cau = it && it.cau, nghe = kieu === 'type' ? '' : kieu === 'cau' ? cau.zh : zh;
    var prompt;
    if (kieu === 'cau') {
      var trong = rsEsc(cau.zh).split(rsEsc(zh)).join('<span class="srs-o-trong" aria-label="chỗ trống">＿＿</span>');
      prompt = '<div class="srs-recall-tag is-kho">Từ khó · Nghe câu, điền từ</div>' +
        '<button type="button" class="vp-quiz-play-btn" data-speak="' + rsEsc(cau.zh) + '">' + uiIcon('loa') + 'Nghe câu</button>' +
        '<div class="srs-cau hanzi" lang="zh">' + trong + '</div>' +
        (cau.vn ? '<div class="srs-cau-vn">' + rsEsc(cau.vn) + '</div>' : '') +
        '<div class="fq-q">Gõ từ còn thiếu</div>';
    } else if (kieu === 'chep') {
      prompt = '<div class="srs-recall-tag is-kho">Từ khó · Nghe và viết lại</div>' +
        '<button type="button" class="vp-quiz-play-btn" data-speak="' + rsEsc(zh) + '">' + uiIcon('loa') + 'Nghe lại</button>' +
        '<div class="fq-q">Gõ lại từ em vừa nghe</div>' +
        '<button type="button" class="srs-goi-y" id="srsGoiY">Xem nghĩa</button><div class="srs-goi-y-nd" id="srsGoiYNd" hidden>' + w.vn + '</div>';
    } else {
      prompt = '<div class="srs-recall-tag">Nhớ lại</div>' +
        '<div class="fq-q">Gõ chữ Hán hoặc pinyin của từ: <b>' + w.vn + '</b></div>';
    }
    wrap.innerHTML = srsHeadHtml(st, (it && it.kho ? 'Sai ' + (w.sai || 0) + ' lần · ' : '') + 'Hộp nhớ ' + (w.box || 0) + '/6') +
      '<div class="vp-quiz-card"><div class="vp-quiz-prompt">' + prompt +
        '<div class="srs-type-hint">Pinyin gõ không dấu, có dấu hay số thanh (vd: ma1) đều được</div>' +
      '</div>' +
      '<form class="srs-type" id="srsTypeForm" autocomplete="off">' +
        '<input type="text" class="srs-type-input" id="srsTypeInput" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Chữ Hán hoặc pinyin" aria-label="Chữ Hán hoặc pinyin">' +
        '<div class="srs-type-actions">' +
          '<button type="submit" class="btn btn-primary">Kiểm tra</button>' +
          '<button type="button" class="btn btn-outline" id="srsTypeSkip">Không nhớ</button>' +
        '</div>' +
      '</form>' +
      '<div class="srs-fb" id="srsFb" aria-live="polite"></div></div>';
    var form = $('#srsTypeForm'), input = $('#srsTypeInput'), done = false;
    function finish(val) {
      if (done) return;
      done = true;
      var ok = val !== null && srsRecallMatch(val, zh, kieu === 'chep');
      input.disabled = true;
      $all('button', form).forEach(function (b) { b.disabled = true; });
      input.classList.add(ok ? 'is-correct' : 'is-wrong');
      $('#srsFb').innerHTML = (ok ? '✓ Đúng rồi! ' :
        '✗ ' + (val ? 'Chưa đúng (em gõ: <span class="hanzi">' + rsEsc(val) + '</span>). ' : '') + 'Đáp án: ') + srsInfoHtml(zh, w) +
        (kieu === 'cau' ? '<div class="srs-cau-day hanzi" lang="zh">' + rsEsc(cau.zh) + '</div>' : '');
      srsRecordWord(zh, w, ok, isRetry);
      vpSpeak(kieu === 'cau' ? cau.zh : zh);
      if (ok) srsNext(kieu === 'cau' ? 2200 : 1200);
      else srsContinueBtn();
    }
    $all('[data-speak]', wrap).forEach(function (b) { b.addEventListener('click', function () { vpSpeak(b.getAttribute('data-speak')); }); });
    var goiY = $('#srsGoiY');
    if (goiY) goiY.addEventListener('click', function () { $('#srsGoiYNd').hidden = false; goiY.hidden = true; });
    if (nghe) setTimeout(function () { vpSpeak(nghe); }, 250);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) { input.focus(); return; }
      finish(v);
    });
    $('#srsTypeSkip').addEventListener('click', function () { finish(null); });
    try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); }
  }

  // The ngu phap: 2 cau (1 dung, 1 sai hay gap cua nguoi Viet), chon cau dung
  function srsRenderGram(card, isRetry) {
    var st = srsState, wrap = $('#srsContent');
    var opts = shuffle([true, false]);
    wrap.innerHTML = srsHeadHtml(st, 'Ngữ pháp · hộp ' + srgBox(card.id) + '/6') +
      '<div class="vp-quiz-card srs-gram"><div class="vp-quiz-prompt">' +
        '<div class="srs-recall-tag">Ngữ pháp</div>' +
        '<div class="fq-q">Câu nào đúng?</div>' +
        (card.point ? '<div class="srs-gram-point">' + rsEsc(card.point) + '</div>' : '') +
      '</div><div class="vp-quiz-options srs-gram-opts">' + opts.map(function (isRight, i) {
        return '<button type="button" class="vp-option-btn srs-gram-opt" data-i="' + i + '">' + rsEsc(isRight ? card.right : card.wrong) + '</button>';
      }).join('') + '</div>' +
      '<div class="srs-fb" id="srsFb" aria-live="polite"></div></div>';
    $all('.vp-option-btn', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var ok = opts[parseInt(btn.getAttribute('data-i'), 10)] === true;
        $all('.vp-option-btn', wrap).forEach(function (b, j) {
          b.disabled = true;
          if (opts[j] === true) b.classList.add('is-correct');
          else if (b === btn) b.classList.add('is-wrong');
        });
        $('#srsFb').innerHTML = (ok ? '✓ Đúng rồi! ' : '✗ Câu đúng là: <b class="hanzi">' + rsEsc(card.right) + '</b>') +
          (card.why ? '<div class="srs-gram-why">' + rsEsc(card.why) + '</div>' : '');
        if (typeof sfxQueue === 'function') sfxQueue(ok ? 'correct' : 'wrong');
        if (!isRetry) {
          demCauNgayHoc();
          srgAnswer(card, ok);
          if (ok) { st.score++; st.gramOk++; } else st.items.push({ g: card });
        }
        if (ok) srsNext(1600);
        else srsContinueBtn();
      });
    });
  }

  function srsFinish() {
    var st = srsState, wrap = $('#srsContent');
    markStudyDay(); // xong 1 luot on tap = 1 ngay hoc
    henKiemHuyHieu(); // co the vua du "Thuoc 50 tu"
    taskMark('review');
    var s = srsStats(), mai = srsDuBao(1), dueTomorrow = mai.tu;
    // On tiep / Tu kho: khong bat on het 1 lan, em chon lam them 1 luot ngan
    var tiep = (st.che === 'nhanh' && s.due ? '<button type="button" class="btn btn-outline" data-srs-tiep="nhanh">Ôn thêm 1 lượt ngắn (còn ' + s.due + ' từ đến hạn)</button>' : '') +
      (st.che !== 'kho' && s.kho ? '<button type="button" class="btn btn-outline" data-srs-tiep="kho">🧱 Luyện Từ khó (' + s.kho + ')</button>' : '') +
      (!s.due && st.che !== 'nhanh' ? '<button type="button" class="btn btn-outline" data-srs-tiep="tudo">Luyện tự do thêm 1 lượt</button>' : '');
    wrap.innerHTML =
      '<div class="fq-result">' +
        '<div class="fq-score">' + st.score + '<span>/' + st.baseLen + '</span></div>' +
        '<p class="fq-msg">' + (st.score === st.baseLen ? 'Tuyệt vời! Nhớ hết rồi 🎉' : 'Làm tốt lắm! Những từ sai sẽ quay lại vào ngày mai.') + '</p>' +
        '<p class="fq-stars">' + st.up + ' từ lên hộp nhớ mới · mỗi từ ôn đúng +1 ⭐</p>' +
        (st.gram ? '<p class="fq-stars">Ngữ pháp: đúng ' + st.gramOk + '/' + st.gram + ' câu “Câu nào đúng?”</p>' : '') +
      '</div>' +
      '<div class="srs-summary">' +
        '<div><b>' + s.total + '</b><span>từ trong lịch ôn</span></div>' +
        '<div><b>' + s.known + '</b><span>từ đã thuộc (hộp 4+)</span></div>' +
        '<div><b>' + dueTomorrow + '</b><span>từ cần ôn ngày mai' + (dueTomorrow ? ' · khoảng ' + mai.phut + ' phút' : '') + '</span></div>' +
      '</div>' +
      '<div class="fq-actions">' + tiep + '<button type="button" class="btn btn-primary" id="srsHome">Về trang chủ</button></div>';
    $('#srsHome').addEventListener('click', function () { showDashboard(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    $all('[data-srs-tiep]', wrap).forEach(function (b) { b.addEventListener('click', function () { showSrsPractice(b.getAttribute('data-srs-tiep')); }); });
    var db = document.getElementById('srsDuBao');
    if (db) db.hidden = true; // ket qua da co du bao ngay mai
  }

  // On 10 tu cu: lay tu cua bai gan nhat va 2 bai truoc no, uu tien tu da tra loi sai
  var rvDaily = false;
  var RV_DAILY_LIMIT = 10;
  function showDailyReview(levelId, lesson) {
    var nums = [];
    for (var n = Math.max(1, lesson.number - 2); n <= lesson.number; n++) nums.push(n);
    rvDaily = true;
    showReviewPractice(levelId, nums, '⚡ Ôn 10 từ cũ hôm nay', 'Bài ' + nums.join(', ') + ' · ' + (PRACTICE_LEVEL_LABEL[levelId] || levelId) + ' — ưu tiên những từ em từng làm sai.');
  }

  function renderContinueCard() { renderTaskCard(); }

  /* ---------------- Moi ngay 1 thanh ngu (the do tren trang chu) ---------------- */
  // Xoay vong theo ngay gio Viet Nam: moi hoc sinh cung thay 1 cau trong ngay,
  // het danh sach (IDIOMS trong /js/idioms.js) moi quay lai tu dau.

  function idiomEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function idiomOfToday() {
    if (typeof IDIOMS === 'undefined' || !IDIOMS.length) return null;
    var vnDay = Math.floor((Date.now() + 7 * 3600 * 1000) / 86400000);
    return IDIOMS[((vnDay % IDIOMS.length) + IDIOMS.length) % IDIOMS.length];
  }

  // Hinh minh hoa: cac bieu tuong cua cau chuyen dat tren nen tranh thuy mac,
  // chu thanh ngu mo phia sau nhu con dau.
  function idiomSceneHtml(d, big) {
    var icons = (d.scene || []).map(function (s, i) {
      return '<span class="idiom-scene-i idiom-scene-i' + i + '">' + s + '</span>';
    }).join('');
    return '<div class="idiom-scene' + (big ? ' is-big' : '') + '" aria-hidden="true">' +
      '<span class="idiom-scene-mount"></span><span class="idiom-scene-sun"></span>' +
      '<span class="idiom-scene-wm">' + idiomEsc(d.zh) + '</span>' + icons + '</div>';
  }

  // idioms.js (~90KB) khong con nap san trong index.html: chi tai khi the
  // "Thanh ngu hom nay" sap lot vao man hinh, hoac khi bam mo thanh ngu.
  var idiomsP = null;
  function napIdioms() {
    if (typeof IDIOMS !== 'undefined') return Promise.resolve(true);
    if (!idiomsP) {
      idiomsP = new Promise(function (resolve) {
        var el = document.createElement('script');
        el.src = window.__assetUrl('/js/idioms.js');
        el.onload = function () {
          // tai xong (du do cuon toi hay do bam) thi ve the thanh ngu va dong
          // "Thanh ngu hom nay: ..." trong danh sach nhiem vu
          try { renderIdiomOfDay(); renderTaskCard(); } catch (e) { /* bo qua */ }
          resolve(true);
        };
        el.onerror = function () { idiomsP = null; resolve(false); };
        document.head.appendChild(el);
      });
    }
    return idiomsP;
  }
  var idiomHenNap = false;
  function henNapIdioms(box) {
    if (idiomHenNap) return;
    idiomHenNap = true;
    function nap() {
      napIdioms().then(function () { idiomHenNap = false; });
    }
    // the thanh ngu dang an (hidden) nen theo doi ca khung "Nhiem vu hom nay" chua no
    var khung = box.closest('section') || box.parentNode;
    if (typeof IntersectionObserver === 'undefined' || !khung) { nap(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (!entries.some(function (en) { return en.isIntersecting; })) return;
      io.disconnect();
      nap();
    }, { rootMargin: '300px 0px' });
    io.observe(khung);
  }

  function renderIdiomOfDay() {
    var box = $('#idiomToday');
    if (!box || taskCardAn()) return;
    if (typeof IDIOMS === 'undefined') { henNapIdioms(box); return; }
    var d = idiomOfToday();
    if (!d) { box.hidden = true; return; }
    box.innerHTML =
      '<p class="idiom-eyebrow"><span class="idiom-seal">每日成语</span>Mỗi ngày học 1 thành ngữ</p>' +
      idiomSceneHtml(d, false) +
      '<div class="idiom-zh-row"><span class="idiom-zh">' + idiomEsc(d.zh) + '</span>' +
        '<button type="button" class="idiom-speak" data-idiom-speak="' + idiomEsc(d.zh) + '" aria-label="Nghe đọc ' + idiomEsc(d.zh) + '">' + uiIcon('loa') + '</button></div>' +
      '<p class="idiom-py">' + idiomEsc(d.py) + '</p>' +
      '<p class="idiom-vn">' + idiomEsc(d.tv || d.vn) + '</p>' +
      '<button type="button" class="idiom-more" id="idiomMore">Bấm vào xem giải thích chi tiết</button>';
    $('#idiomMore').addEventListener('click', function () { openIdiomDetail(d); });
  }

  var idiomLastFocus = null;
  function openIdiomDetail(d) {
    taskMark('idiom');
    var ov = $('#idiomModal');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'idiomModal';
      ov.className = 'idiom-overlay';
      ov.setAttribute('role', 'dialog');
      ov.setAttribute('aria-modal', 'true');
      ov.setAttribute('aria-labelledby', 'idiomModalTitle');
      document.body.appendChild(ov);
      ov.addEventListener('click', function (e) {
        if (e.target === ov || e.target.closest('[data-idiom-close]')) closeIdiomDetail();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !ov.hidden) closeIdiomDetail();
      });
    }
    var video = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(d.zh + ' 成语故事');
    var sp = function (zh) { return '<button type="button" class="idiom-speak sm" data-idiom-speak="' + idiomEsc(zh) + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button>'; };
    ov.innerHTML =
      '<div class="idiom-dialog">' +
        '<button type="button" class="idiom-close" data-idiom-close aria-label="Đóng">✕</button>' +
        idiomSceneHtml(d, true) +
        '<header class="idiom-d-head">' +
          '<p class="idiom-eyebrow dark"><span class="idiom-seal">每日成语</span>Thành ngữ hôm nay</p>' +
          '<h2 id="idiomModalTitle" class="idiom-d-zh">' + idiomEsc(d.zh) + sp(d.zh) + '</h2>' +
          '<p class="idiom-d-py">' + idiomEsc(d.py) + '</p>' +
          '<p class="idiom-d-hv">Hán Việt: <b>' + idiomEsc(d.hv) + '</b></p>' +
        '</header>' +
        '<section class="idiom-d-sec"><h3>Nghĩa</h3>' +
          '<p class="idiom-d-lead">' + idiomEsc(d.vn) + '</p>' +
          '<p>' + idiomEsc(d.mean) + '</p>' +
          (d.tv ? '<p class="idiom-d-tv">Tiếng Việt tương đương: <b>' + idiomEsc(d.tv) + '</b></p>' : '') +
        '</section>' +
        '<section class="idiom-d-sec"><h3>Cách dùng</h3><p>' + idiomEsc(d.use) + '</p></section>' +
        '<section class="idiom-d-sec"><h3>Ví dụ</h3><ol class="idiom-d-ex">' +
          d.ex.map(function (e) {
            return '<li><div class="idiom-d-ex-zh">' + idiomEsc(e.zh) + sp(e.zh) + '</div>' +
              '<div class="idiom-d-ex-py">' + idiomEsc(e.py) + '</div>' +
              '<div class="idiom-d-ex-vn">' + idiomEsc(e.vn) + '</div></li>';
          }).join('') +
        '</ol></section>' +
        '<section class="idiom-d-sec idiom-d-story"><h3>Nguồn gốc &amp; câu chuyện</h3>' +
          '<p class="idiom-d-src">Xuất xứ: ' + idiomEsc(d.src) + '</p>' +
          '<div class="idiom-d-storyzh"><span class="idiom-d-tag">故事</span>' + idiomEsc(d.storyZh) + sp(d.storyZh) + '</div>' +
          '<p>' + idiomEsc(d.story) + '</p>' +
        '</section>' +
        '<a class="idiom-video" href="' + video + '" target="_blank" rel="noopener">▶ Xem video kể chuyện “' + idiomEsc(d.zh) + '” trên YouTube</a>' +
        '<p class="idiom-d-note">Mở YouTube ở tab mới với các video kể chuyện thành ngữ này (tiếng Trung).</p>' +
      '</div>';
    idiomLastFocus = document.activeElement;
    ov.hidden = false;
    document.body.classList.add('idiom-open');
    var c = ov.querySelector('.idiom-close');
    if (c) c.focus();
  }

  function closeIdiomDetail() {
    var ov = $('#idiomModal');
    if (!ov) return;
    ov.hidden = true;
    document.body.classList.remove('idiom-open');
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    if (idiomLastFocus && idiomLastFocus.focus) idiomLastFocus.focus();
  }

  // Nut loa trong the va trong hop giai thich
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-idiom-speak]');
    if (!b) return;
    e.preventDefault();
    vpSpeak(b.getAttribute('data-idiom-speak'));
  });

  // Nut "Hoc tiep": mo lai bai gan nhat, chua co thi dua toi danh sach cap do
  function continueLearning() {
    var last = getLastLesson();
    if (last) {
      practiceLevel = last.levelId;
      currentLevelId = last.levelId;
      renderLevelSubmenu();
      showLessonHub(last.levelId, last.lesson);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    var head = $('#levelsHead');
    if (head) head.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Muc dang chon tren menu trai + thanh duoi: suy ra tu man hinh dang hien
  function syncNavState() {
    var visible = $all('#main > .dash-section').filter(function (s) { return !s.hidden; })[0];
    var key = !visible ? 'home' : visible.id === 'home' ? 'home' : visible.id === 'leaderboard' ? 'leaderboard' : 'learn';
    $all('.app-nav-item[data-nav], .bn-item[data-nav]').forEach(function (el) {
      var on = el.getAttribute('data-nav') === key;
      el.classList.toggle('is-active', on);
      if (el.tagName === 'A') {
        if (on) el.setAttribute('aria-current', 'page');
        else el.removeAttribute('aria-current');
      }
    });
  }

  function initShellNav() {
    var main = $('#main');
    new MutationObserver(syncNavState).observe(main, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    syncNavState();

    var topbar = $('.app-topbar');
    if (topbar) {
      var onScroll = function () { topbar.classList.toggle('is-scrolled', window.scrollY > 4); };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    var bnLearn = $('#bnLearn');
    if (bnLearn) bnLearn.addEventListener('click', function () {
      if (practiceLevel) { selectLevel(practiceLevel); return; }
      // Chua chon cap: ve trang chu, cuon toi danh sach cap do de hoc sinh tu chon
      showDashboard();
      var head = $('#levelsHead');
      if (head) setTimeout(function () { head.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 50);
    });
    var bnLeaderboard = $('#bnLeaderboard');
    if (bnLeaderboard) bnLeaderboard.addEventListener('click', function (e) { e.preventDefault(); showLeaderboard(); });
    var bnMenu = $('#bnMenu');
    if (bnMenu) bnMenu.addEventListener('click', function () { $('#sidebarToggle').click(); });
  }

  var PRACTICE_LEVEL_LABEL = { hsk1: 'HSK 1', hsk1v3: 'HSK 1 (3.0 Mới)', hsk2v3: 'HSK 2 (3.0 Mới)', hsk3v3: 'HSK 3 (3.0 Mới)', hsk4v3: 'HSK 4 (3.0 Mới)', hsk2: 'HSK 2', hsk3: 'HSK 3', hsk4: 'HSK 4', hsk5: 'HSK 5', hsk6: 'HSK 6', dingshi: '顶石中文', yct: 'YCT 1' };

  function selectLevel(id) {
    if (!fqChoRoi()) return;
    if (!READY_LEVELS[id]) {
      var level = APP_DATA.levels.find(function (l) { return l.id === id; });
      showToast((level ? level.name : id) + ' đang được xây dựng, quay lại sau nhé!');
      return;
    }
    practiceLevel = id;
    renderLevelSubmenu();
    showLevelDetail(id);
  }

  /* ---------------- View toggle: dashboard <-> level detail <-> lesson hub ---------------- */

  var currentLevelId = null;

  function showDashboard() {
    if (!fqChoRoi()) return;
    $('#home').hidden = false;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    renderStreak();
    renderHomeHead();
    renderContinueCard();
    renderLevelCards();
    renderStatTiles();
    renderStarLeaderboard(); // vua hoc xong quay ve: bang sao cap nhat ngay
    renderWelcome();
    loadAssignments();
    if (window.BanDoHsk) { try { var bdh = $('#hskMapFold'); if (bdh && bdh.open) window.BanDoHsk.veThe(); else window.BanDoHsk.veTom(); } catch (e) { /* bo qua */ } }
  }

  function showLevelDetail(id) {
    currentLevelId = id;
    $('#home').hidden = true;
    $('#levelDetail').hidden = false;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#levelDetailTitle').textContent = PRACTICE_LEVEL_LABEL[id] || id.toUpperCase();
    renderLessonList(id);
    veTabCap(id);
    $('#levelDetail').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------------- Trang cap do dang tab (thu cho HSK 1 3.0, 2026-12-26) ----------------
     Dau trang: ten cap to + dong phu, hang tab ben duoi (tab dang mo noi lien voi noi dung).
     Lo trinh = danh sach bai cu; Tu vung (/api/tu-cap/:cap), Ngu phap (doc .grammar-card cua
     trang bai khi mo tung bai), Video (/api/shadowing), De thi (kiem tra cuoi bai + /hsk30).
     Cap khong co trong CAP_TAB giu nguyen giao dien cu. */
  // n = muc HSK de chon video vua suc; thi = trang thi thu (null = cap chua co de)
  var CAP_TAB = {
    hsk1v3: { phu: 'Sơ cấp · HSK 3.0', n: 1, thi: '/hsk30', thiTen: 'Thi thử HSK 1 chuẩn 3.0', thiMo: '2 đề mô phỏng Nghe – Đọc · chấm điểm ngay, xem lại câu sai · cần đăng nhập' },
    hsk2v3: { phu: 'Sơ cấp · HSK 3.0', n: 2, thi: '/exam/?mo=h30-2', thiTen: 'Thi thử HSK 2 chuẩn 3.0', thiMo: '2 đề mô phỏng · chấm điểm ngay, xem lại câu sai · cần đăng nhập' },
    hsk3v3: { phu: 'Sơ cấp · HSK 3.0', n: 3, thi: '/exam/?mo=h30-3', thiTen: 'Thi thử HSK 3 chuẩn 3.0', thiMo: '1 đề mô phỏng · chấm điểm ngay, xem lại câu sai · cần đăng nhập' },
    hsk4v3: { phu: 'Trung cấp · HSK 3.0', n: 4, thi: '/exam/?mo=h30-4', thiTen: 'Thi thử HSK 4 chuẩn 3.0', thiMo: '2 đề mô phỏng · chấm điểm ngay, xem lại câu sai · cần đăng nhập' },
    hsk1: { phu: 'Nhập môn · Giáo trình chuẩn HSK', n: 1, thi: '/exam/?mo=hsk1', thiTen: 'Thi thử HSK 1', thiMo: '5 đề thi thử · chấm điểm ngay, xem lại câu sai' },
    hsk2: { phu: 'Sơ cấp · Giáo trình chuẩn HSK', n: 2, thi: '/exam/?mo=hsk2', thiTen: 'Thi thử HSK 2', thiMo: '9 đề thi thử · chấm điểm ngay, xem lại câu sai' },
    hsk3: { phu: 'Trung cấp 1 · Giáo trình chuẩn HSK', n: 3, thi: '/exam/?mo=hsk3', thiTen: 'Thi thử HSK 3', thiMo: '12 đề thi thử · chấm điểm ngay, xem lại câu sai' },
    hsk4: { phu: 'Trung cấp 2 · Giáo trình chuẩn HSK', n: 4, thi: '/exam/?mo=hsk4', thiTen: 'Thi thử HSK 4', thiMo: '6 đề thi thử · chấm điểm ngay, xem lại câu sai' },
    hsk5: { phu: 'Cao cấp 1 · Giáo trình chuẩn HSK', n: 5, thi: '/exam/?mo=hsk5', thiTen: 'Thi thử HSK 5', thiMo: '6 đề thi thử · chấm điểm ngay, xem lại câu sai' },
    hsk6: { phu: 'Cao cấp 2 · Giáo trình chuẩn HSK', n: 6, thi: '/exam/?mo=hsk6', thiTen: 'Thi thử HSK 6', thiMo: '5 đề thi thử · chấm điểm ngay, xem lại câu sai' },
    dingshi: { phu: 'Cao cấp · sau HSK 6', n: 6, thi: '/exam/?mo=hsk6', thiTen: 'Thi thử HSK 6', thiMo: '5 đề thi thử để giữ phong độ · chấm điểm ngay, xem lại câu sai' },
    yct: { phu: 'Thiếu nhi · YCT', n: 1, thi: null }
  };
  // Video co cap dang 'HSK 2–3', 'HSK 4+', 'HSK 1' -> co hop voi muc n khong
  function ctVuaSuc(cap, n) {
    var m = /HSK\s*(\d)(?:\s*[–-]\s*(\d))?(\+)?/.exec(cap || '');
    if (!m) return false;
    var lo = +m[1], hi = m[2] ? +m[2] : (m[3] ? 9 : lo);
    return n >= lo && n <= hi;
  }
  var CAP_TAB_DS = [
    { k: 'lotrinh', ten: 'Lộ trình' }, { k: 'tuvung', ten: 'Từ vựng' }, { k: 'nguphap', ten: 'Ngữ pháp' }, { k: 'chuhan', ten: 'Chữ Hán' },
    { k: 'video', ten: 'Video' }, { k: 'dethi', ten: 'Đề thi' }, { k: 'ontap', ten: '🎲 Ôn tập ngẫu nhiên' }
  ];
  var capTabMo = {};
  var capTuCache = {}, capVideoCache = null;
  function ctEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function ctBaiCua(id) { return (APP_DATA.lessons && APP_DATA.lessons[id]) || []; }
  function ctMoBai(id, so) {
    var b = ctBaiCua(id).filter(function (x) { return String(x.number) === String(so); })[0];
    if (b) showLessonHub(id, b);
  }
  function ctLoa() {
    return '<svg class="ct-loa" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  }
  // Hang tab dai hon man hinh (bai co 8 buoc, dien thoai): mo dan hai mep + nut ‹ › de em biet con tab
  function ganMuiTenTab(tabs) {
    if (!tabs) return;
    ['trai', 'phai'].forEach(function (h) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cap-mui cap-mui-' + h;
      b.tabIndex = -1;
      b.setAttribute('aria-hidden', 'true');
      b.innerHTML = h === 'trai' ? '‹' : '›';
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        tabs.scrollBy({ left: (h === 'trai' ? -1 : 1) * Math.max(160, tabs.clientWidth * 0.6), behavior: 'smooth' });
      });
      if (h === 'trai') tabs.insertBefore(b, tabs.firstChild); else tabs.appendChild(b);
    });
    function xet() {
      var max = tabs.scrollWidth - tabs.clientWidth;
      tabs.classList.toggle('con-trai', tabs.scrollLeft > 4);
      tabs.classList.toggle('con-phai', max - tabs.scrollLeft > 4);
    }
    if (!tabs._muiTen) {
      tabs._muiTen = true;
      tabs.addEventListener('scroll', xet, { passive: true });
      window.addEventListener('resize', xet);
    }
    requestAnimationFrame(xet);
    setTimeout(xet, 350);
  }
  // The "Hoc tiep" dau tab Lo trinh: bai dang hoc do (buoc chua xong dau tien), chua hoc thi bai dau tien chua xong
  function veHocTiepCap(id) {
    var lt = $('#capPanelLotrinh');
    if (!lt) return;
    var box = document.getElementById('ctHocTiep');
    if (!box) { box = document.createElement('div'); box.id = 'ctHocTiep'; box.className = 'ct-hoc-tiep'; lt.insertBefore(box, lt.firstChild); }
    var ds = ctBaiCua(id).slice().sort(function (a, b) { return a.number - b.number; });
    var conLai = ds.filter(function (l) { return pathEnabled(l) && !baiDaLuyenDu(l); });
    var dangDo = conLai.filter(function (l) {
      return pathStepsOf(l).some(function (st) { return !pathStepSkipped(l, st) && pathStepDone(l, st); });
    })[0];
    var bai = dangDo || conLai[0];
    if (!bai) { box.hidden = true; return; }
    var ps = pathStepsOf(bai), i = Math.min(pathCurrentIndex(bai), ps.length - 1), buoc = ps[i];
    var hien = ps.filter(function (st) { return !pathStepSkipped(bai, st); }), soBuoc = hien.indexOf(buoc) + 1;
    var xong = hien.filter(function (st) { return pathStepDone(bai, st); }).length;
    box.hidden = false;
    box.innerHTML =
      '<div class="ct-ht-chu">' +
        '<p class="ct-ht-nhan">' + (dangDo ? 'Em đang học dở' : 'Bài tiếp theo') + '</p>' +
        '<p class="ct-ht-ten"><b>Bài ' + bai.number + ':</b> ' + ctEsc(bai.title) + '</p>' +
        '<p class="ct-ht-buoc">' + (dangDo ? 'Đã xong ' + xong + '/' + hien.length + ' bước · tiếp theo: <b>' + ctEsc(buoc.key === 'final' ? 'Kiểm tra cuối bài' : buoc.title) + '</b>' : hien.length + ' bước · khoảng ' + hien.reduce(function (a, st) { return a + (st.min || 0); }, 0) + ' phút') + '</p>' +
        (dangDo ? '<span class="ct-ht-vach" aria-hidden="true"><i style="width:' + Math.round(xong / hien.length * 100) + '%"></i></span>' : '') +
      '</div>' +
      '<button type="button" class="ct-ht-nut">' + (dangDo ? 'Học tiếp bước ' + soBuoc : 'Bắt đầu bài ' + bai.number) + ' →</button>';
    box.querySelector('.ct-ht-nut').onclick = function () { openPathStep(id, bai, i); };
  }
  /* Kế hoạch theo ngày thi (2026-12-26, việc 5 danh sách ý tưởng). Thẻ #ctKeHoach dưới "Học tiếp" ở tab Lộ trình:
     em nhập ngày thi → chia các bài CHƯA xong (lúc lập) đều cho các tuần, để dành cuối kỳ cho đề thi thử chưa làm
     (khoảng 1/3 thời gian, ít nhất 1 tuần nếu đủ ngày) → mỗi lần mở: còn mấy ngày, tuần này phải làm gì, đúng tiến độ
     hay chậm mấy bài/đề. Lưu localStorage hyv_ke_hoach_thi[cap] = { ngay, bd, l0:[số bài], e0:[mã đề], nh: số ngày học bài }.
     Đề đã làm: hyv_exam_results (đề cũ /exam) và hyv_hsk30_ketqua (đề HSK 3.0 /hsk30) trên máy. */
  var KH_KEY = 'hyv_ke_hoach_thi';
  var KH_DE = {
    hsk1: ['hsk1-test-', 5], hsk2: ['hsk2-test-', 9], hsk3: ['hsk3-test-', 12], hsk4: ['hsk4-test-', 6], hsk5: ['hsk5-test-', 6],
    hsk6: ['hsk6-test-', 5], dingshi: ['hsk6-test-', 5],
    hsk1v3: [['hsk30-1-1', 'hsk30-1-2']], hsk2v3: [['hsk30-2-1', 'hsk30-2-2']], hsk3v3: [['hsk30-3-2']], hsk4v3: [['hsk30-4-1', 'hsk30-4-2']]
  };
  var KH_TEN_THI = { hsk1v3: 'HSK 1', hsk2v3: 'HSK 2', hsk3v3: 'HSK 3', hsk4v3: 'HSK 4', hsk1: 'HSK 1', hsk2: 'HSK 2', hsk3: 'HSK 3', hsk4: 'HSK 4', hsk5: 'HSK 5', hsk6: 'HSK 6', dingshi: 'HSK 6', yct: 'YCT' };
  function khDeCua(id) {
    var d = KH_DE[id];
    if (!d) return [];
    if (Array.isArray(d[0])) return d[0].slice();
    var ds = [];
    for (var i = 1; i <= d[1]; i++) ds.push(d[0] + i);
    return ds;
  }
  function khDeXong() {
    var a = readJSON('hyv_exam_results', {}) || {}, b = readJSON('hyv_hsk30_ketqua', {}) || {}, o = {};
    Object.keys(a).forEach(function (k) { o[k] = 1; }); Object.keys(b).forEach(function (k) { o[k] = 1; });
    return o;
  }
  function khNgay(sv) { var p = String(sv).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function khCach(a, b) { return Math.round((khNgay(b) - khNgay(a)) / 86400000); }
  function khCong(sv, n) { var d = khNgay(sv); d.setDate(d.getDate() + n); return dateKey(d); }
  function khVn(sv) { var d = khNgay(sv); return d.getDate() + '/' + (d.getMonth() + 1); }
  function khChia(ds, phan) { // chia đều ds thành phan nhóm liên tiếp
    var o = [], n = ds.length, i0 = 0;
    for (var k = 0; k < phan; k++) { var i1 = Math.round(n * (k + 1) / phan); o.push(ds.slice(i0, i1)); i0 = i1; }
    return o;
  }
  function khLap(id, ngay) {
    var today = dateKey(new Date()), con = khCach(today, ngay);
    var l0 = ctBaiCua(id).slice().sort(function (a, b) { return a.number - b.number; })
      .filter(function (l) { return pathEnabled(l) && !baiDaLuyenDu(l); }).map(function (l) { return l.number; });
    var xong = khDeXong(), e0 = khDeCua(id).filter(function (k) { return !xong[k]; });
    var ngayDe = e0.length ? (l0.length ? Math.min(Math.max(7, e0.length * 2), Math.floor(con / 3)) : con) : 0;
    if (e0.length && l0.length && con < 6) ngayDe = Math.max(1, Math.floor(con / 3));
    var all = readJSON(KH_KEY, {}) || {};
    all[id] = { ngay: ngay, bd: today, l0: l0, e0: e0, nh: Math.max(0, con - ngayDe), at: Date.now() };
    writeJSON(KH_KEY, all);
    soTayGui();
  }
  function khTuan(p) { // [{ tu, den, bai:[], de:[] }]
    var tong = khCach(p.bd, p.ngay), ds = [], soTuanHoc = p.l0.length ? Math.max(1, Math.ceil(p.nh / 7)) : 0;
    var ngayDe = tong - p.nh, soTuanDe = p.e0.length ? Math.max(1, Math.ceil(ngayDe / 7)) : 0;
    var nhomBai = soTuanHoc ? khChia(p.l0, soTuanHoc) : [], nhomDe = soTuanDe ? khChia(p.e0, soTuanDe) : [];
    nhomBai.forEach(function (g, k) {
      var tu = khCong(p.bd, k * 7), den = khCong(p.bd, Math.min(k * 7 + 6, p.nh - 1));
      if (den < tu) den = tu;
      ds.push({ tu: tu, den: den, bai: g, de: [] });
    });
    nhomDe.forEach(function (g, k) {
      var tu = khCong(p.bd, p.nh + k * 7), den = khCong(p.bd, Math.min(p.nh + k * 7 + 6, tong - 1));
      if (den < tu) den = tu;
      ds.push({ tu: tu, den: den, bai: [], de: g });
    });
    return ds;
  }
  function khTenDe(k) { var m = /(\d+)$/.exec(k); return 'Đề ' + (m ? m[1] : k); }
  function veKeHoachThi(id) {
    var lt = $('#capPanelLotrinh');
    if (!lt) return;
    var box = document.getElementById('ctKeHoach');
    if (!box) {
      box = document.createElement('section'); box.id = 'ctKeHoach'; box.className = 'ct-kh'; box.setAttribute('aria-label', 'Kế hoạch thi');
      var ht = document.getElementById('ctHocTiep');
      lt.insertBefore(box, ht ? ht.nextSibling : lt.firstChild);
    }
    var all = readJSON(KH_KEY, {}) || {}, p = all[id] && !all[id].xoa ? all[id] : null, today = dateKey(new Date()), ten = KH_TEN_THI[id] || 'HSK';
    var minN = khCong(today, 3), maxN = khCong(today, 730);
    function oNhap(gt) {
      return '<div class="ct-kh-nhap"><label for="ctKhNgay">Ngày thi ' + ten + '</label>' +
        '<input type="date" id="ctKhNgay" min="' + minN + '" max="' + maxN + '" value="' + (gt || '') + '">' +
        '<button type="button" class="ct-kh-nut" data-kh="lap">' + (gt ? 'Lập lại kế hoạch' : 'Lập kế hoạch') + '</button></div>' +
        '<p class="ct-kh-loi" id="ctKhLoi" role="alert"></p>';
    }
    if (!p || p.ngay < today) {
      box.innerHTML = '<div class="ct-kh-dau"><b>📅 Em sắp thi ' + ten + '?</b><small>' + (p ? 'Kỳ thi ' + khVn(p.ngay) + ' đã qua. Nhập ngày thi mới nhé.' : 'Nhập ngày thi, web chia bài và đề thi thử cho từng tuần, tuần nào chậm sẽ nhắc em.') + '</small></div>' + oNhap('');
    } else {
      var tuan = khTuan(p), xongDe = khDeXong(), theoSo = {};
      ctBaiCua(id).forEach(function (l) { theoSo[l.number] = l; });
      var laXongBai = function (n) { var l = theoSo[n]; return !l || baiDaLuyenDu(l); };
      var cur = -1;
      tuan.forEach(function (w, k) { if (today >= w.tu && today <= w.den) cur = k; });
      if (cur < 0) cur = today < (tuan[0] && tuan[0].tu) ? 0 : tuan.length - 1;
      var canBai = 0, canDe = 0, xBai = 0, xDe = 0;
      tuan.forEach(function (w, k) {
        if (k < cur) { canBai += w.bai.length; canDe += w.de.length; }
      });
      p.l0.forEach(function (n) { if (laXongBai(n)) xBai++; });
      p.e0.forEach(function (k) { if (xongDe[k]) xDe++; });
      var cham = Math.max(0, canBai - xBai) + Math.max(0, canDe - xDe), w = tuan[cur] || { bai: [], de: [], tu: today, den: today };
      var tuanXong = w.bai.every(laXongBai) && w.de.every(function (k) { return xongDe[k]; });
      var dayMax = tuan.reduce(function (m, wk) { return Math.max(m, wk.bai.length); }, 0);
      var con = khCach(today, p.ngay), tong = p.l0.length + p.e0.length, pct = tong ? Math.round((xBai + xDe) / tong * 100) : 100;
      var tt = cham ? '<span class="ct-kh-tt is-cham">Đang chậm ' + (Math.max(0, canBai - xBai) ? (canBai - xBai) + ' bài' : '') + (Math.max(0, canBai - xBai) && Math.max(0, canDe - xDe) ? ', ' : '') + (Math.max(0, canDe - xDe) ? (canDe - xDe) + ' đề' : '') + ' — tuần này cố gắng bù thêm nhé</span>'
        : tuanXong ? '<span class="ct-kh-tt is-xong">Xong việc tuần này rồi, giỏi quá!</span>' : '<span class="ct-kh-tt">Đúng tiến độ</span>';
      var viec = function (wk, nho) {
        return wk.bai.map(function (n) { return '<li class="' + (laXongBai(n) ? 'is-xong' : '') + '">' + (theoSo[n] ? '<button type="button" data-kh-bai="' + n + '">' : '<span>') + 'Bài ' + n + (nho || !theoSo[n] ? '' : ': ' + ctEsc(theoSo[n].title)) + (theoSo[n] ? '</button>' : '</span>') + '</li>'; }).join('') +
          wk.de.map(function (k) { return '<li class="is-de' + (xongDe[k] ? ' is-xong' : '') + '"><a href="' + (/^hsk30-/.test(k) ? '/hsk30?id=' : '/exam/test/?id=') + k + '">' + khTenDe(k) + ' thi thử</a></li>'; }).join('');
      };
      box.innerHTML =
        '<div class="ct-kh-dau"><b>📅 Thi ' + ten + ' ngày ' + khVn(p.ngay) + ' · còn ' + con + ' ngày</b>' + tt + '</div>' +
        (dayMax > 6 ? '<p class="ct-kh-luu">Kế hoạch khá dày (có tuần ' + dayMax + ' bài). Không kịp thì em ưu tiên ôn bài đã học và làm đề thi thử nhé.</p>' : '') +
        '<span class="ct-kh-vach" role="img" aria-label="Đã xong ' + pct + '% kế hoạch"><i style="width:' + pct + '%"></i></span>' +
        '<p class="ct-kh-tuan"><b>Tuần này</b> (' + khVn(w.tu) + ' – ' + khVn(w.den) + ')' + (w.de.length ? ' · luyện đề' : '') + '</p>' +
        (w.bai.length || w.de.length ? '<ul class="ct-kh-viec">' + viec(w) + '</ul>' : '<p class="ct-kh-tuan">Tuần này không có việc mới — ôn lại bài cũ nhé.</p>') +
        '<details class="ct-kh-ca"><summary>Xem cả kế hoạch (' + tuan.length + ' tuần)</summary><ol>' + tuan.map(function (wk, k) {
          return '<li class="' + (k === cur ? 'is-nay' : '') + '"><span>Tuần ' + (k + 1) + ' · ' + khVn(wk.tu) + '–' + khVn(wk.den) + '</span><ul class="ct-kh-viec is-nho">' + viec(wk, true) + '</ul></li>';
        }).join('') + '</ol>' +
        '<div class="ct-kh-sua">' + oNhap(p.ngay) + '<button type="button" class="ct-kh-xoa" data-kh="xoa">Xoá kế hoạch</button></div></details>';
    }
    box.onclick = function (e) {
      var kb = e.target.closest('[data-kh-bai]');
      if (kb) {
        var l = ctBaiCua(id).filter(function (x) { return String(x.number) === kb.getAttribute('data-kh-bai'); })[0];
        if (l) openPathStep(id, l, Math.min(pathCurrentIndex(l), pathStepsOf(l).length - 1));
        return;
      }
      var b = e.target.closest('[data-kh]');
      if (!b) return;
      if (b.getAttribute('data-kh') === 'xoa') {
        var a = readJSON(KH_KEY, {}) || {}; a[id] = { xoa: 1, at: Date.now() }; writeJSON(KH_KEY, a); soTayGui(); veKeHoachThi(id); return;
      }
      var v = ($('#ctKhNgay', box) || {}).value || '';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || v < minN || v > maxN) { $('#ctKhLoi', box).textContent = 'Em chọn ngày thi cách hôm nay ít nhất 3 ngày nhé.'; return; }
      khLap(id, v); veKeHoachThi(id);
      var moi = document.getElementById('ctKeHoach'); if (moi) moi.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
  }

  function veTabCap(id) {
    var sec = $('#levelDetail'), cfg = CAP_TAB[id];
    var tabs = $('#capTabs'), phu = $('#capPhu'), khac = $('#capPanelKhac'), lt = $('#capPanelLotrinh');
    if (!sec || !tabs) return;
    sec.classList.toggle('co-tab-cap', !!cfg);
    if (!cfg) {
      tabs.hidden = true; phu.hidden = true; khac.hidden = true; lt.hidden = false;
      var cu = document.getElementById('ctHocTiep'); if (cu) cu.remove();
      var kh = document.getElementById('ctKeHoach'); if (kh) kh.remove();
      return;
    }
    phu.textContent = cfg.phu; phu.hidden = false;
    var dang = capTabMo[id] || 'lotrinh', dsBai = ctBaiCua(id), ft = levelFinalStatus(id);
    var dem = {
      tuvung: dsBai.reduce(function (a, b) { return a + (Number(b.vocabCount) || 0); }, 0),
      nguphap: dsBai.reduce(function (a, b) { return a + (Number(b.grammarCount) || 0); }, 0),
      chuhan: capChuCache[id] ? capChuCache[id].tong : '',
      dethi: ft.total ? ft.done + '/' + ft.total : ''
    };
    tabs.innerHTML = CAP_TAB_DS.map(function (t) {
      var mo = t.k === dang;
      return '<button type="button" role="tab" class="cap-tab' + (mo ? ' is-mo' : '') + '" id="capTab-' + t.k + '" data-cap-tab="' + t.k + '"' +
        ' aria-selected="' + mo + '" aria-controls="' + (t.k === 'lotrinh' ? 'capPanelLotrinh' : 'capPanelKhac') + '" tabindex="' + (mo ? '0' : '-1') + '">' + t.ten + (dem[t.k] ? '<span class="cap-dem">' + dem[t.k] + '</span>' : '') + '</button>';
    }).join('');
    tabs.hidden = false;
    ganMuiTenTab(tabs);
    veHocTiepCap(id);
    veKeHoachThi(id);
    tabs.onclick = function (e) {
      var b = e.target.closest('[data-cap-tab]');
      if (!b) return;
      capTabMo[id] = b.getAttribute('data-cap-tab');
      veTabCap(id);
      var moi = $('#capTab-' + capTabMo[id]);
      if (moi) { moi.focus(); if (moi.scrollIntoView) moi.scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    };
    tabs.onkeydown = function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var i = CAP_TAB_DS.map(function (t) { return t.k; }).indexOf(dang);
      i = (i + (e.key === 'ArrowRight' ? 1 : -1) + CAP_TAB_DS.length) % CAP_TAB_DS.length;
      e.preventDefault();
      $('#capTab-' + CAP_TAB_DS[i].k).click();
    };
    lt.hidden = dang !== 'lotrinh';
    khac.hidden = dang === 'lotrinh';
    if (dang === 'lotrinh') return;
    khac.setAttribute('aria-labelledby', 'capTab-' + dang);
    khac.setAttribute('role', 'tabpanel');
    khac.onclick = null; khac.oninput = null;
    if (dang === 'tuvung') ctTuVung(id, khac);
    else if (dang === 'nguphap') ctNguPhap(id, khac);
    else if (dang === 'chuhan') ctChuHan(id, khac);
    else if (dang === 'video') ctVideo(id, cfg, khac);
    else if (dang === 'dethi') ctDeThi(id, cfg, khac);
    else if (dang === 'ontap') ctOnTap(id, khac);
  }

  /* Tab "Ôn tập ngẫu nhiên" (2026-12-27, co: "them phan on tap ngau nhien, ben trong cho hoc sinh chon bai muon on
     va game bat ki"): chon bai cua cap (cham xanh = bai da hoc) + chon tro (mac dinh 🎲 boc tham) ->
     ghi lua chon vao hyv_game (San choi doc) roi mo /game?tro=<khoa|ngaunhien>&on=1 (vao choi ngay voi bai da chon).
     Lua chon bai / tro nho theo tung cap: hyv_on_ngau. */
  var CT_ON_TRO = [
    { k: 'ngaunhien', ic: '🎲', ten: 'Bốc thăm ngẫu nhiên' },
    { k: 'noiam', ic: '🔗', ten: 'Nối chữ – âm' }, { k: 'pinyin', ic: '🔤', ten: 'Ghép pinyin' }, { k: 'gochu', ic: '⌨️', ten: 'Gõ tiếng Trung' },
    { k: 'chemqua', ic: '🍉', ten: 'Chém hoa quả' }, { k: 'zombie', ic: '🧟', ten: 'Chặn Zombie' },
    { k: 'chaydua', ic: '🏃', ten: 'Chạy đua chữ Hán' }, { k: 'thienthach', ic: '☄️', ten: 'Bảo vệ hành tinh' },
    { k: 'keoco', ic: '💪', ten: 'Kéo co' }, { k: 'doantau', ic: '🚂', ten: 'Đoàn tàu tri thức' },
    { k: 'tocdo', ic: '⏱️', ten: 'Thử thách tốc độ' }, { k: 'domin', ic: '💣', ten: 'Dò mìn' },
    { k: 'manhghep', ic: '🧩', ten: 'Lật mảnh ghép' }, { k: 'vuonchu', ic: '🌸', ten: 'Vườn ghép chữ' },
    { k: 'bothu', ic: '🧱', ten: 'Ghép bộ thủ' }, { k: 'keotha', ic: '🎯', ten: 'Kéo thả' }, { k: 'thelat', ic: '🃏', ten: 'Thẻ lật' }
  ];
  function ctDocJ(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function ctOnTap(id, box) {
    var bai = ctBaiCua(id).filter(function (b) { return b && b.fullPageUrl; });
    if (!bai.length) { box.innerHTML = '<p class="ct-cho">Cấp này chưa có bài để ôn.</p>'; return; }
    var diem = ctDocJ('hyv_lesson_scores') || {}, mo = ctDocJ('hyv_visited_lessons') || {};
    function daHoc(b) { var u = b.fullPageUrl; return !!(mo[u] || (diem[u] && Object.keys(diem[u]).length)); }
    var dsDaHoc = bai.filter(daHoc);
    var last = ctDocJ('hyv_last_lesson') || {}, pLast = String(last.url || '').replace(/\.html$/, '');
    var moiNhat = (!last.levelId || last.levelId === id) && pLast ? bai.filter(function (b) { return String(b.fullPageUrl).replace(/\.html$/, '') === pLast; })[0] : null;
    var nho = ctDocJ('hyv_on_ngau') || {}, cu = nho[id] || {};
    var sel = {};
    (Array.isArray(cu.bai) && cu.bai.length ? cu.bai : (dsDaHoc.length ? dsDaHoc : bai.slice(0, 1)).map(function (b) { return b.fullPageUrl; }))
      .forEach(function (u) { if (bai.some(function (b) { return b.fullPageUrl === u; })) sel[u] = 1; });
    var tro = CT_ON_TRO.some(function (t) { return t.k === cu.tro; }) ? cu.tro : 'ngaunhien';

    box.innerHTML =
      '<div class="ct-on">' +
        '<div class="ct-on-dau"><span class="ct-on-xx" aria-hidden="true">🎲</span><div><h3>Ôn tập ngẫu nhiên</h3>' +
        '<p>Chọn bài em muốn ôn, rồi để máy bốc thăm một trò chơi — mỗi lần một trò khác. Thích trò nào thì chọn trò đó cũng được.</p></div></div>' +
        '<section class="ct-on-phan" aria-labelledby="ctOnB1"><h4 id="ctOnB1"><span>1</span> Chọn bài ôn</h4>' +
          '<div class="ct-on-nhanh">' +
            (moiNhat ? '<button type="button" data-on-nhanh="moi">⭐ Bài mới học <small>Bài ' + ctEsc(moiNhat.number) + '</small></button>' : '') +
            (dsDaHoc.length > 1 ? '<button type="button" data-on-nhanh="dahoc">📚 Tất cả bài đã học <small>' + dsDaHoc.length + ' bài</small></button>' : '') +
            '<button type="button" data-on-nhanh="het">Chọn hết</button><button type="button" data-on-nhanh="bo">Bỏ chọn</button>' +
          '</div>' +
          '<div class="ct-on-luoi" role="group" aria-label="Các bài">' + bai.map(function (b) {
            return '<button type="button" class="ct-on-bai' + (daHoc(b) ? ' da-hoc' : '') + '" data-on-bai="' + ctEsc(b.fullPageUrl) + '" aria-pressed="' + !!sel[b.fullPageUrl] + '" title="' + ctEsc(b.title || '') + '">' +
              '<b>Bài ' + ctEsc(b.number) + '</b><small>' + ctEsc(b.title || '') + '</small></button>';
          }).join('') + '</div>' +
          '<p class="ct-on-ghi"><i class="ct-on-cham" aria-hidden="true"></i> Chấm xanh = bài em đã học</p>' +
        '</section>' +
        '<section class="ct-on-phan" aria-labelledby="ctOnB2"><h4 id="ctOnB2"><span>2</span> Chọn trò chơi</h4>' +
          '<div class="ct-on-tro" role="radiogroup" aria-label="Trò chơi">' + CT_ON_TRO.map(function (t) {
            return '<button type="button" role="radio" class="ct-on-t' + (t.k === 'ngaunhien' ? ' la-boc' : '') + '" data-on-tro="' + t.k + '" aria-checked="' + (t.k === tro) + '">' +
              '<span aria-hidden="true">' + t.ic + '</span>' + ctEsc(t.ten) + '</button>';
          }).join('') + '</div>' +
        '</section>' +
        '<div class="ct-on-chan"><span id="ctOnDem"></span><button type="button" class="ct-on-vao" id="ctOnVao"></button></div>' +
      '</div>';

    function ve() {
      var n = 0;
      $all('[data-on-bai]', box).forEach(function (x) { var c = !!sel[x.getAttribute('data-on-bai')]; x.setAttribute('aria-pressed', c); if (c) n++; });
      $all('[data-on-tro]', box).forEach(function (x) { x.setAttribute('aria-checked', x.getAttribute('data-on-tro') === tro); });
      var t = CT_ON_TRO.filter(function (x) { return x.k === tro; })[0];
      $('#ctOnDem').textContent = n ? 'Đã chọn ' + n + ' bài' : 'Em chưa chọn bài nào';
      var v = $('#ctOnVao');
      v.disabled = !n;
      v.innerHTML = tro === 'ngaunhien' ? '🎲 Bốc thăm &amp; chơi' : '▶ Chơi ' + ctEsc(t.ten);
    }
    box.onclick = function (e) {
      var b = e.target.closest('[data-on-bai]');
      if (b) { var u = b.getAttribute('data-on-bai'); if (sel[u]) delete sel[u]; else sel[u] = 1; ve(); return; }
      var t = e.target.closest('[data-on-tro]');
      if (t) { tro = t.getAttribute('data-on-tro'); ve(); return; }
      var q = e.target.closest('[data-on-nhanh]');
      if (q) {
        var k = q.getAttribute('data-on-nhanh');
        sel = {};
        if (k === 'moi' && moiNhat) sel[moiNhat.fullPageUrl] = 1;
        else if (k === 'dahoc') dsDaHoc.forEach(function (x) { sel[x.fullPageUrl] = 1; });
        else if (k === 'het') bai.forEach(function (x) { sel[x.fullPageUrl] = 1; });
        ve(); return;
      }
      if (e.target.closest('#ctOnVao')) {
        var ds = Object.keys(sel);
        if (!ds.length) return;
        nho[id] = { bai: ds, tro: tro };
        try {
          localStorage.setItem('hyv_on_ngau', JSON.stringify(nho));
          var g = ctDocJ('hyv_game') || {};
          localStorage.setItem('hyv_game', JSON.stringify({ cheDo: 'hoc', level: id, picked: ds, tro: g.tro || '' }));
        } catch (er) { /* bo qua */ }
        location.href = '/game?tro=' + encodeURIComponent(tro) + '&on=1';
      }
    };
    ve();
  }

  function ctTuVung(id, box) {
    box.innerHTML = '<p class="ct-cho">Đang tải từ vựng…</p>';
    var lay = capTuCache[id] ? Promise.resolve(capTuCache[id]) :
      fetch('/api/tu-cap/' + encodeURIComponent(id)).then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
        .then(function (d) { capTuCache[id] = d; return d; });
    lay.then(function (d) {
      if (capTabMo[id] !== 'tuvung') return;
      var bai = ctBaiCua(id), theoSo = {};
      bai.forEach(function (b) { theoSo[b.number] = b; });
      var ds = (d.bai || []).filter(function (x) { return x.tu && x.tu.length; });
      var tong = ds.reduce(function (n, x) { return n + x.tu.length; }, 0);
      box.innerHTML =
        '<div class="ct-cong-cu">' +
          '<label class="ct-tim"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
            '<span class="visually-hidden">Tìm từ</span><input type="search" id="ctTim" placeholder="Tìm chữ Hán, pinyin hoặc nghĩa" autocomplete="off"></label>' +
          '<span class="ct-dem" id="ctDem">' + tong + ' từ · ' + ds.length + ' bài</span>' +
        '</div>' +
        '<p class="ct-goi-y">Chạm vào một từ để nghe đọc.</p>' +
        '<nav class="ct-nhay" aria-label="Đi tới bài">' + ds.map(function (x) {
          return '<a href="#ctBai-' + x.so + '" data-ct-nhay="' + x.so + '">Bài ' + x.so + '</a>';
        }).join('') + '</nav>' +
        ds.map(function (x) {
          var b = theoSo[x.so] || {};
          return '<section class="ct-bai" id="ctBai-' + x.so + '" data-ct-bai>' +
            '<header class="ct-bai-dau">' +
              '<span class="ct-bai-so">Bài ' + x.so + '</span>' +
              '<div class="ct-bai-ten"><b>' + ctEsc(b.title || '') + '</b>' + (b.titleHanzi ? '<span lang="zh">' + ctEsc(b.titleHanzi) + '</span>' : '') + '</div>' +
              '<span class="ct-bai-dem">' + x.tu.length + ' từ</span>' +
              '<button type="button" class="ct-bai-mo" data-ct-mo="' + x.so + '">Học bài →</button>' +
            '</header>' +
            '<div class="ct-luoi">' + x.tu.map(function (t) {
              var tim = (t.zh + ' ' + t.py + ' ' + t.vn).toLowerCase();
              return '<button type="button" class="ct-tu" data-ct-noi="' + ctEsc(t.zh) + '" data-tim="' + ctEsc(tim) + '">' +
                '<span class="ct-tu-zh" lang="zh">' + ctEsc(t.zh) + '</span>' +
                '<span class="ct-tu-py">' + ctEsc(t.py) + '</span>' +
                '<span class="ct-tu-vn">' + ctEsc(t.vn) + '</span>' + ctLoa() +
              '</button>';
            }).join('') + '</div>' +
          '</section>';
        }).join('') +
        '<p class="ct-rong" id="ctRong" hidden>Không tìm thấy từ nào. Em thử gõ khác nhé.</p>';
      box.onclick = function (e) {
        var n = e.target.closest('[data-ct-noi]');
        if (n) { vpSpeak(n.getAttribute('data-ct-noi')); return; }
        var m = e.target.closest('[data-ct-mo]');
        if (m) { ctMoBai(id, m.getAttribute('data-ct-mo')); return; }
        var j = e.target.closest('[data-ct-nhay]');
        if (j) {
          e.preventDefault();
          var s = document.getElementById('ctBai-' + j.getAttribute('data-ct-nhay'));
          if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      box.oninput = function (e) {
        if (e.target.id !== 'ctTim') return;
        var q = e.target.value.trim().toLowerCase(), thay = 0;
        $all('[data-ct-bai]', box).forEach(function (s) {
          var co = 0;
          $all('.ct-tu', s).forEach(function (t) {
            var ok = !q || t.getAttribute('data-tim').indexOf(q) >= 0;
            t.hidden = !ok; if (ok) co++;
          });
          s.hidden = !co; thay += co;
        });
        $('#ctDem').textContent = q ? thay + ' từ khớp' : tong + ' từ · ' + ds.length + ' bài';
        $('#ctRong').hidden = thay > 0;
      };
    }).catch(function () {
      if (capTabMo[id] === 'tuvung') box.innerHTML = '<p class="ct-cho">Chưa tải được từ vựng. Em kiểm tra mạng rồi mở lại tab nhé.</p>';
    });
  }

  /* Tab "Chữ Hán" (2026-12-26): chữ MỚI của từng bài (chữ xuất hiện lần đầu trong cấp), chạm chữ → hộp xem viết
     từng nét (HanziWriter, nét lấy từ /api/net-chu/:chu), Tập viết (vẽ theo nét), Nghe, và các từ trong cấp có chữ đó. */
  var ctHvCache = null, capChuCache = {}, ctNetCache = {}, ctChuHop = null, ctChuW = null, ctChuDs = [], ctChuI = 0, ctChuTok = 0, ctChuCap = '';
  // cấp dưới cùng bộ giáo trình: chữ đã gặp ở đó không tính là chữ mới
  var CT_CAP_DUOI = { hsk1v3: [], hsk2v3: ['hsk1v3'], hsk3v3: ['hsk1v3', 'hsk2v3'], hsk4v3: ['hsk1v3', 'hsk2v3', 'hsk3v3'],
    hsk1: [], hsk2: ['hsk1'], hsk3: ['hsk1', 'hsk2'], hsk4: ['hsk1', 'hsk2', 'hsk3'], hsk5: ['hsk1', 'hsk2', 'hsk3', 'hsk4'],
    hsk6: ['hsk1', 'hsk2', 'hsk3', 'hsk4', 'hsk5'], dingshi: ['hsk1', 'hsk2', 'hsk3', 'hsk4', 'hsk5', 'hsk6'], yct: [] };
  var CT_TEN_CAP = { hsk1v3: 'HSK 1', hsk2v3: 'HSK 2', hsk3v3: 'HSK 3', hsk1: 'HSK 1', hsk2: 'HSK 2', hsk3: 'HSK 3', hsk4: 'HSK 4', hsk5: 'HSK 5', hsk6: 'HSK 6' };
  function ctLayTuCap(id) {
    return capTuCache[id] ? Promise.resolve(capTuCache[id]) :
      fetch('/api/tu-cap/' + encodeURIComponent(id)).then(function (r) { if (!r.ok) throw new Error(); return r.json(); })
        .then(function (d) { capTuCache[id] = d; return d; });
  }
  function ctLaHan(c) { return /[\u3400-\u9fff\uf900-\ufaff]/.test(c); }
  function ctChuCuaCap(id, d, duoi) {
    if (capChuCache[id]) return capChuCache[id];
    var thay = {}, daGap = {};
    (duoi || []).forEach(function (dd) { (dd.bai || []).forEach(function (x) { (x.tu || []).forEach(function (t) { Array.from(String(t.zh || '')).forEach(function (c) { daGap[c] = 1; }); }); }); });
    var theoBai = [], tuCua = {}, amCua = {};
    (d.bai || []).slice().sort(function (a, b) { return a.so - b.so; }).forEach(function (x) {
      var moi = [];
      (x.tu || []).forEach(function (t) {
        var zh = String(t.zh || '');
        Array.from(zh).forEach(function (c) {
          if (!ctLaHan(c)) return;
          var ds = tuCua[c] || (tuCua[c] = []);
          if (ds.length < 12 && !ds.some(function (w) { return w.zh === zh; })) ds.push(t);
          if (!thay[c] && !daGap[c]) { thay[c] = x.so; moi.push(c); }
        });
        if (Array.from(zh).length === 1 && ctLaHan(zh) && !amCua[zh]) amCua[zh] = t;
      });
      if (moi.length) theoBai.push({ so: x.so, chu: moi });
    });
    var tong = theoBai.reduce(function (n, b) { return n + b.chu.length; }, 0);
    capChuCache[id] = { theoBai: theoBai, tuCua: tuCua, amCua: amCua, tong: tong };
    return capChuCache[id];
  }
  /* Chữ cần viết lại (2026-12-26, việc 4 danh sách ý tưởng): Tập viết mà vẽ sai nét → chữ vào kho hyv_chu_sai
     (trên máy, theo tài khoản như các khoá tiến độ khác), hẹn viết lại ngày mai. Viết lại không sai nét → lên hộp,
     hẹn 3 rồi 7 ngày; đúng 3 lần (hộp 3) thì ra khỏi kho. Đến hạn: thẻ đầu tab Chữ Hán + ô "Viết lại chữ" ở trang chủ
     (dau-trang.js, link /#viet-lai). */
  var CHU_SAI_KEY = 'hyv_chu_sai', CHU_SAI_NGAY = [1, 3, 7], ctVietLaiPhien = false, ctVietLaiCho = '';
  function chuSaiAll() { return readJSON(CHU_SAI_KEY, {}) || {}; }
  function chuSaiGhi(c, cap, saiLan) {
    var all = chuSaiAll(), e = all[c], kq = '';
    if (e && e.xoa) e = null;
    if (saiLan > 0) { all[c] = { box: 0, due: srsDayAfter(1), sai: ((e && e.sai) || 0) + 1, cap: cap || (e && e.cap) || '', at: Date.now() }; kq = 'vao'; }
    else if (e) {
      var b = (e.box || 0) + 1;
      if (b >= CHU_SAI_NGAY.length) { all[c] = { xoa: 1, at: Date.now() }; kq = 'xong'; }
      else { e.box = b; e.due = srsDayAfter(CHU_SAI_NGAY[b]); e.at = Date.now(); kq = 'len'; }
    } else return '';
    writeJSON(CHU_SAI_KEY, all);
    soTayGui();
    return kq;
  }
  function chuSaiDenHan() {
    var all = chuSaiAll(), today = dateKey(new Date());
    return Object.keys(all).filter(function (c) { return all[c] && !all[c].xoa && all[c].due <= today; })
      .sort(function (a, b) { return (all[b].sai || 0) - (all[a].sai || 0) || (all[a].due < all[b].due ? -1 : 1); });
  }
  /* Dong bo so tay (chu can viet lai + ke hoach thi) theo tai khoan: so-tay.js /api/so-tay.
     Gui ca 2 kho len, may chu gop theo tung muc (muc nao sua sau thi thang, xoa = bia mo) roi tra ban da gop -> ghi lai tren may. */
  var soTayHen = null;
  function soTayGui() { clearTimeout(soTayHen); soTayHen = setTimeout(soTayDongBo, 800); }
  function soTayDongBo() {
    var auth = readJSON(STORAGE_KEYS.auth, null);
    if (!auth || !auth.token) return;
    fetch('/api/so-tay', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + auth.token },
      body: JSON.stringify({ chuSai: chuSaiAll(), keHoach: readJSON(KH_KEY, {}) || {} })
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !d.chuSai || !d.keHoach) return;
      var cu = JSON.stringify([chuSaiAll(), readJSON(KH_KEY, {}) || {}]);
      writeJSON(CHU_SAI_KEY, d.chuSai);
      writeJSON(KH_KEY, d.keHoach);
      if (cu === JSON.stringify([d.chuSai, d.keHoach])) return;
      if (document.getElementById('ctKeHoach') && currentLevelId) veKeHoachThi(currentLevelId);
      var the = document.getElementById('ctVietLai') || document.querySelector('#capPanelKhac .ct-vl-cho');
      if (the) { var moi = htmlVietLai(); if (moi) the.outerHTML = moi; else the.remove(); }
    }).catch(function () {});
  }

  function ctVietLaiMo(id) {
    var ds = chuSaiDenHan().slice(0, 5);
    if (!ds.length) return;
    ctChuDs = ds; ctVietLaiPhien = true;
    ctMoChu(id, 0);
  }
  function htmlVietLai() {
    var den = chuSaiDenHan(), all = chuSaiAll(), cho = Object.keys(all).filter(function (c) { return all[c] && !all[c].xoa; }).length - den.length;
    if (!den.length) return cho > 0 ? '<p class="ct-vl-cho">✍️ ' + cho + ' chữ em từng viết sai đang chờ đến ngày viết lại.</p>' : '';
    return '<div class="ct-vl" id="ctVietLai">' +
      '<div class="ct-vl-chu"><b>✍️ ' + den.length + ' chữ cần viết lại hôm nay</b>' +
        '<small>Chữ em từng vẽ sai nét. Viết đúng 3 lần, mỗi lần cách vài ngày, là nhớ hẳn.</small>' +
        '<span class="ct-vl-ds" lang="zh">' + den.slice(0, 8).map(ctEsc).join(' ') + (den.length > 8 ? ' …' : '') + '</span></div>' +
      '<button type="button" class="ct-vl-nut" data-ct-vietlai>Viết lại ' + Math.min(5, den.length) + ' chữ</button></div>';
  }
  function ctVietLaiTheoHash() {
    if (location.hash !== '#viet-lai') return;
    history.replaceState(null, '', location.pathname + location.search);
    var den = chuSaiDenHan();
    if (!den.length) return;
    var cap = chuSaiAll()[den[0]].cap;
    if (!cap || !CAP_TAB[cap]) return;
    ctVietLaiCho = cap;
    capTabMo[cap] = 'chuhan';
    showLevelDetail(cap);
  }
  window.addEventListener('hashchange', ctVietLaiTheoHash);

  function ctChuHan(id, box) {
    box.innerHTML = '<p class="ct-cho">Đang tải chữ Hán…</p>';
    var duoi = CT_CAP_DUOI[id] || [];
    var layHv = ctHvCache ? Promise.resolve(ctHvCache) : fetch('/api/han-viet').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }).then(function (o) { ctHvCache = o; return o; });
    Promise.all([ctLayTuCap(id), layHv].concat(duoi.map(function (c) { return ctLayTuCap(c).catch(function () { return {}; }); }))).then(function (ds) {
      if (capTabMo[id] !== 'chuhan') return;
      var hvM = ds[1] || {};
      ds.splice(1, 1);
      var d = ds[0], bai = ctBaiCua(id), theoSo = {}, k = ctChuCuaCap(id, d, ds.slice(1));
      var tenDuoi = duoi.length ? (duoi.length === 1 ? CT_TEN_CAP[duoi[0]] : CT_TEN_CAP[duoi[0]] + '–' + CT_TEN_CAP[duoi[duoi.length - 1]].replace('HSK ', '')) : '';
      bai.forEach(function (b) { theoSo[b.number] = b; });
      var dem = $('#capTab-chuhan');
      if (dem && !dem.querySelector('.cap-dem')) dem.insertAdjacentHTML('beforeend', '<span class="cap-dem">' + k.tong + '</span>');
      box.innerHTML =
        '<div class="ct-cong-cu">' +
          '<label class="ct-tim"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
            '<span class="visually-hidden">Tìm chữ</span><input type="search" id="ctTimChu" placeholder="Tìm chữ, pinyin, Hán Việt hoặc nghĩa" autocomplete="off"></label>' +
          '<span class="ct-dem" id="ctDemChu">' + k.tong + ' chữ · ' + k.theoBai.length + ' bài</span>' +
        '</div>' +
        htmlVietLai() +
        '<p class="ct-goi-y">Mỗi bài chỉ hiện <b>chữ mới</b> của bài đó' + (tenDuoi ? ' (chữ đã học ở ' + tenDuoi + ' không nhắc lại)' : '') + '. Chạm vào một chữ để xem viết từng nét và tập viết.</p>' +
        '<nav class="ct-nhay" aria-label="Đi tới bài">' + k.theoBai.map(function (x) {
          return '<a href="#ctChuBai-' + x.so + '" data-ct-nhay="' + x.so + '">Bài ' + x.so + '</a>';
        }).join('') + '</nav>' +
        k.theoBai.map(function (x) {
          var b = theoSo[x.so] || {};
          return '<section class="ct-bai" id="ctChuBai-' + x.so + '" data-ct-bai>' +
            '<header class="ct-bai-dau">' +
              '<span class="ct-bai-so">Bài ' + x.so + '</span>' +
              '<div class="ct-bai-ten"><b>' + ctEsc(b.title || '') + '</b>' + (b.titleHanzi ? '<span lang="zh">' + ctEsc(b.titleHanzi) + '</span>' : '') + '</div>' +
              '<span class="ct-bai-dem">' + x.chu.length + ' chữ mới</span>' +
            '</header>' +
            '<div class="ct-chu-luoi">' + x.chu.map(function (c) {
              var am = k.amCua[c], tu = k.tuCua[c] || [];
              var hv = hvM[c] || '';
              var tim = (c + ' ' + hv + ' ' + tu.map(function (t) { return t.zh + ' ' + t.py + ' ' + t.vn; }).join(' ')).toLowerCase();
              return '<button type="button" class="ct-chu" data-ct-chu="' + ctEsc(c) + '" data-tim="' + ctEsc(tim) + '"' +
                ' aria-label="Chữ ' + ctEsc(c) + (am ? ', ' + ctEsc(am.py) + ', ' + ctEsc(am.vn) : '') + '">' +
                '<span class="ct-chu-zh" lang="zh">' + ctEsc(c) + '</span>' +
                (am ? '<span class="ct-chu-py">' + ctEsc(am.py) + '</span>' : '') +
                (hv ? '<span class="ct-chu-hv">' + ctEsc(hv) + '</span>' : '') +
              '</button>';
            }).join('') + '</div>' +
          '</section>';
        }).join('') +
        '<p class="ct-rong" id="ctRongChu" hidden>Không tìm thấy chữ nào. Em thử gõ khác nhé.</p>';
      if (ctVietLaiCho === id) { ctVietLaiCho = ''; setTimeout(function () { ctVietLaiMo(id); }, 200); }
      box.onclick = function (e) {
        if (e.target.closest('[data-ct-vietlai]')) { ctVietLaiMo(id); return; }
        var c = e.target.closest('[data-ct-chu]');
        if (c) {
          var hien = $all('.ct-chu', box).filter(function (x) { return !x.hidden && !x.closest('[data-ct-bai]').hidden; });
          ctChuDs = hien.map(function (x) { return x.getAttribute('data-ct-chu'); });
          ctMoChu(id, ctChuDs.indexOf(c.getAttribute('data-ct-chu')), c);
          return;
        }
        var j = e.target.closest('[data-ct-nhay]');
        if (j) {
          e.preventDefault();
          var s = document.getElementById('ctChuBai-' + j.getAttribute('data-ct-nhay'));
          if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      box.oninput = function (e) {
        if (e.target.id !== 'ctTimChu') return;
        var q = e.target.value.trim().toLowerCase(), thay = 0;
        $all('[data-ct-bai]', box).forEach(function (s) {
          var co = 0;
          $all('.ct-chu', s).forEach(function (t) {
            var ok = !q || t.getAttribute('data-tim').indexOf(q) >= 0;
            t.hidden = !ok; if (ok) co++;
          });
          s.hidden = !co; thay += co;
        });
        $('#ctDemChu').textContent = q ? thay + ' chữ khớp' : k.tong + ' chữ · ' + k.theoBai.length + ' bài';
        $('#ctRongChu').hidden = thay > 0;
      };
    }).catch(function () {
      if (capTabMo[id] === 'chuhan') box.innerHTML = '<p class="ct-cho">Chưa tải được chữ Hán. Em kiểm tra mạng rồi mở lại tab nhé.</p>';
    });
  }
  function ctTaoHopChu() {
    if (ctChuHop) return ctChuHop;
    var h = document.createElement('dialog');
    h.id = 'ctChuHop'; h.className = 'ct-chu-hop'; h.setAttribute('aria-labelledby', 'cchTen');
    h.innerHTML =
      '<div class="cch-khung">' +
        '<div class="cch-dau">' +
          '<button type="button" class="cch-mui" data-cch="truoc" aria-label="Chữ trước">‹</button>' +
          '<h2 id="cchTen" class="cch-ten" lang="zh"></h2>' +
          '<button type="button" class="cch-mui" data-cch="sau" aria-label="Chữ sau">›</button>' +
          '<button type="button" class="cch-dong" data-cch="dong" aria-label="Đóng">×</button>' +
        '</div>' +
        '<p class="cch-am" id="cchAm"></p>' +
        '<div class="cch-o" id="cchO" aria-hidden="true"></div>' +
        '<p class="cch-bao" id="cchBao" aria-live="polite"></p>' +
        '<div class="cch-nut">' +
          '<button type="button" data-cch="xem">Xem lại nét</button>' +
          '<button type="button" class="is-chinh" data-cch="viet">Tập viết</button>' +
          '<button type="button" data-cch="nghe">' + ctLoa() + 'Nghe</button>' +
        '</div>' +
        '<div id="cchThem"></div>' +
        '<h3 class="cch-tieu">Từ có chữ này</h3>' +
        '<ul class="cch-tu" id="cchTu"></ul>' +
      '</div>';
    document.body.appendChild(h);
    h.addEventListener('click', function (e) {
      if (e.target === h) { h.close(); return; }
      var b = e.target.closest('[data-cch]');
      if (b) {
        var v = b.getAttribute('data-cch');
        if (v === 'dong') h.close();
        else if (v === 'truoc' || v === 'sau') ctMoChu(ctChuCap, ctChuI + (v === 'sau' ? 1 : -1));
        else if (v === 'xem') ctChuXem();
        else if (v === 'viet') ctChuViet();
        else if (v === 'nghe') vpSpeak(ctChuDs[ctChuI]);
        return;
      }
      var ch = e.target.closest('[data-cch-chu]');
      if (ch) { ctMoChuLe(ch.getAttribute('data-cch-chu')); return; }
      var n = e.target.closest('[data-cch-noi]');
      if (n) vpSpeak(n.getAttribute('data-cch-noi'));
    });
    h.addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('input')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); ctMoChu(ctChuCap, ctChuI + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); ctMoChu(ctChuCap, ctChuI - 1); }
    });
    h.addEventListener('close', function () {
      ctChuTok++;
      if (ctVietLaiPhien) {
        ctVietLaiPhien = false;
        var the = document.getElementById('ctVietLai') || document.querySelector('#capPanelKhac .ct-vl-cho');
        if (the) { var moi = htmlVietLai(); if (moi) the.outerHTML = moi; else the.remove(); }
      }
      if (ctChuW) { try { ctChuW.cancelQuiz(); ctChuW.pauseAnimation(); } catch (e) { /* bo qua */ } }
      ctChuW = null;
      $('#cchO').innerHTML = '';
      if (h._ve && h._ve.focus && document.body.contains(h._ve)) h._ve.focus();
    });
    ctChuHop = h;
    return h;
  }
  function ctMoChu(id, i, nguon) {
    if (!ctChuDs.length) return;
    i = (i + ctChuDs.length) % ctChuDs.length;
    var h = ctTaoHopChu(), k = capChuCache[id], c = ctChuDs[i], am = k && k.amCua[c], tu = (k && k.tuCua[c]) || [];
    ctChuCap = id; ctChuI = i;
    if (nguon) h._ve = nguon;
    var tok = ++ctChuTok;
    $('#cchTen').textContent = c;
    var tt = { am: am, info: null, net: 0 };
    function veAm() {
      var p = [], py = am ? am.py : tt.info && tt.info.py;
      if (py) p.push('<b>' + ctEsc(py) + '</b>');
      if (tt.info && tt.info.hv) p.push('Hán Việt <span class="cch-hv">' + ctEsc(tt.info.hv) + '</span>');
      if (am) p.push(ctEsc(am.vn));
      if (tt.net) p.push(tt.net + ' nét');
      $('#cchAm').innerHTML = p.join(' · ');
    }
    veAm();
    $('#cchThem').innerHTML = '';
    fetch('/api/thong-tin-chu/' + encodeURIComponent(c)).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (info) {
      if (tok !== ctChuTok || !info) return;
      tt.info = info; veAm();
      var chip = function (x) { return '<button type="button" class="cch-chip" data-cch-chu="' + ctEsc(x.c) + '"><span lang="zh">' + ctEsc(x.c) + '</span><small>' + ctEsc(x.hv || x.py || '') + '</small></button>'; };
      var h = '';
      if (info.deNham && info.deNham.length) h += '<h3 class="cch-tieu">Chữ dễ nhầm</h3><div class="cch-chip-hang">' + info.deNham.map(chip).join('') + '</div>';
      (info.thanhPhan || []).forEach(function (t) {
        h += '<h3 class="cch-tieu">Cùng có <span lang="zh">' + ctEsc(t.p) + '</span>' + (t.hv ? ' (' + ctEsc(t.hv) + ')' : '') + '</h3><div class="cch-chip-hang">' + t.chu.map(chip).join('') + '</div>';
      });
      $('#cchThem').innerHTML = h;
    });
    $('#cchBao').textContent = '';
    $('#cchTu').innerHTML = tu.map(function (t) {
      return '<li><button type="button" data-cch-noi="' + ctEsc(t.zh) + '">' +
        '<span class="cch-tu-zh" lang="zh">' + Array.from(t.zh).map(function (x) { return x === c ? '<mark>' + ctEsc(x) + '</mark>' : ctEsc(x); }).join('') + '</span>' +
        '<span class="cch-tu-py">' + ctEsc(t.py) + '</span><span class="cch-tu-vn">' + ctEsc(t.vn) + '</span>' + ctLoa() + '</button></li>';
    }).join('');
    $all('.cch-mui', h).forEach(function (b) { b.hidden = ctChuDs.length < 2; });
    if (ctChuW) { try { ctChuW.cancelQuiz(); ctChuW.pauseAnimation(); } catch (e) { /* bo qua */ } }
    ctChuW = null;
    var o = $('#cchO');
    o.innerHTML = '<span class="cch-cho" lang="zh">' + ctEsc(c) + '</span>';
    if (!h.open) { if (h.showModal) h.showModal(); else h.setAttribute('open', ''); }
    var net = ctNetCache[c] ? Promise.resolve(ctNetCache[c]) :
      fetch('/api/net-chu/' + encodeURIComponent(c)).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (d) ctNetCache[c] = d; return d; }).catch(function () { return null; });
    Promise.all([ensureHanziWriterLib(), net]).then(function (r) {
      if (tok !== ctChuTok) return;
      var d = r[1];
      if (!d || typeof HanziWriter === 'undefined') {
        $('#cchBao').textContent = d ? 'Chưa tải được bộ vẽ nét. Em kiểm tra mạng nhé.' : 'Chữ này chưa có dữ liệu nét viết.';
        $all('[data-cch="xem"],[data-cch="viet"]', h).forEach(function (b) { b.disabled = true; });
        return;
      }
      $all('[data-cch="xem"],[data-cch="viet"]', h).forEach(function (b) { b.disabled = false; });
      tt.net = d.strokes.length; veAm();
      o.innerHTML = '';
      var mau = getComputedStyle(o).color || '#1f1a17', kt = Math.round(o.clientWidth) || 220;
      ctChuW = HanziWriter.create(o, c, {
        width: kt, height: kt, padding: 12, showOutline: true,
        strokeAnimationSpeed: 1, delayBetweenStrokes: 300, showHintAfterMisses: 3,
        strokeColor: mau, radicalColor: '#c8372d', outlineColor: getComputedStyle(o).getPropertyValue('--cch-vien').trim() || '#e6e2da',
        drawingColor: mau, highlightColor: '#e9a23b',
        charDataLoader: function () { return d; }
      });
      if (ctVietLaiPhien) ctChuViet(); else ctChuXem();
    });
  }
  function ctMoChuLe(c) {
    var i = ctChuDs.indexOf(c);
    if (i < 0) { ctChuDs.splice(ctChuI + 1, 0, c); i = ctChuI + 1; }
    ctMoChu(ctChuCap, i);
  }
  function ctChuXem() {
    if (!ctChuW) return;
    try { ctChuW.cancelQuiz(); } catch (e) { /* bo qua */ }
    $('#cchBao').textContent = 'Xem thứ tự nét — nét đỏ là bộ thủ.';
    ctChuW.showCharacter();
    ctChuW.hideCharacter();
    ctChuW.animateCharacter();
  }
  function ctChuViet() {
    if (!ctChuW) return;
    var bao = $('#cchBao'), tok = ctChuTok;
    bao.textContent = 'Em dùng ngón tay (hoặc chuột) vẽ từng nét vào ô nhé.';
    ctChuW.quiz({
      onMistake: function () { if (tok === ctChuTok) bao.textContent = 'Chưa đúng nét, em thử lại nhé. Sai 3 lần sẽ có gợi ý.'; },
      onCorrectStroke: function (s) { if (tok === ctChuTok) bao.textContent = 'Đúng rồi! Còn ' + s.strokesRemaining + ' nét.'; },
      onComplete: function (s) {
        if (tok !== ctChuTok) return;
        var kq = chuSaiGhi(s.character, ctChuCap, s.totalMistakes), sau = ctVietLaiPhien && ctChuI + 1 < ctChuDs.length;
        bao.textContent = (s.totalMistakes ? 'Xong chữ ' + s.character + '! Em vẽ sai ' + s.totalMistakes + ' lần — mai em viết lại chữ này nhé.' : 'Giỏi quá! Em viết đúng hết các nét chữ ' + s.character + '.') +
          (kq === 'xong' ? ' Chữ này em đã nhớ hẳn rồi!' : kq === 'len' ? ' Lần viết lại sau: ' + CHU_SAI_NGAY[chuSaiAll()[s.character].box] + ' ngày nữa.' : '') +
          (sau ? ' Bấm › để sang chữ tiếp.' : ctVietLaiPhien ? ' Em viết xong hết chữ hôm nay rồi!' : '');
      }
    });
  }

  function ctNguPhap(id, box) {
    var bai = ctBaiCua(id);
    var co = bai.filter(function (b) { return b.grammarCount > 0; });
    var tong = co.reduce(function (n, b) { return n + b.grammarCount; }, 0);
    box.innerHTML =
      '<div class="ct-cong-cu"><span class="ct-dem">' + tong + ' điểm ngữ pháp · ' + co.length + ' bài</span></div>' +
      '<p class="ct-goi-y">Bấm vào một bài để xem công thức và câu ví dụ.' +
        (co.length < bai.length ? ' Bài ' + bai.filter(function (b) { return !(b.grammarCount > 0); }).map(function (b) { return b.number; }).join(', ') + ' chưa có ngữ pháp.' : '') + '</p>' +
      co.map(function (b) {
        return '<details class="ct-np" data-ct-np="' + b.number + '">' +
          '<summary class="ct-bai-dau">' +
            '<span class="ct-bai-so">Bài ' + b.number + '</span>' +
            '<div class="ct-bai-ten"><b>' + ctEsc(b.title) + '</b>' + (b.titleHanzi ? '<span lang="zh">' + ctEsc(b.titleHanzi) + '</span>' : '') + '</div>' +
            '<span class="ct-bai-dem">' + b.grammarCount + ' điểm</span>' +
            '<svg class="ct-mui" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>' +
          '</summary>' +
          '<div class="ct-np-nd"><p class="ct-cho">Đang tải…</p></div>' +
        '</details>';
      }).join('');
    $all('details.ct-np', box).forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (!d.open || d.getAttribute('data-nap')) return;
        d.setAttribute('data-nap', '1');
        var so = d.getAttribute('data-ct-np');
        var b = bai.filter(function (x) { return String(x.number) === so; })[0];
        var nd = d.querySelector('.ct-np-nd');
        loadLessonGrammar(b).then(function (cards) {
          nd.innerHTML = (cards.length ? cards.map(function (c, i) {
            return '<article class="ct-np-diem">' +
              '<h4><span class="ct-np-stt">' + (i + 1) + '</span>' + ctEsc(c.title) + '</h4>' +
              (c.sub ? '<p class="ct-np-phu">' + ctEsc(c.sub) + '</p>' : '') +
              (c.ruleHtml ? '<div class="ct-np-ct">' + c.ruleHtml + '</div>' : '') +
              (c.rows.length ? '<ul class="ct-np-vd">' + c.rows.slice(0, 3).map(function (r) {
                return '<li><button type="button" class="ct-np-loa" data-ct-noi="' + ctEsc(r.zh) + '" aria-label="Nghe câu ' + ctEsc(r.zh) + '">' + ctLoa() + '</button>' +
                  '<span><span class="ct-vd-zh" lang="zh">' + ctEsc(r.zh) + '</span><span class="ct-tu-py">' + ctEsc(r.py) + '</span><span class="ct-vd-vn">' + ctEsc(r.vn) + '</span></span></li>';
              }).join('') + '</ul>' : '') +
            '</article>';
          }).join('') : '<p class="ct-cho">Bài này chưa có phần ngữ pháp.</p>') +
          '<button type="button" class="ct-bai-mo is-to" data-ct-mo="' + so + '">Luyện ngữ pháp Bài ' + so + ' →</button>';
        }).catch(function () { d.removeAttribute('data-nap'); nd.innerHTML = '<p class="ct-cho">Chưa tải được. Em đóng rồi mở lại nhé.</p>'; });
      });
    });
    box.onclick = function (e) {
      var n = e.target.closest('[data-ct-noi]');
      if (n) { vpSpeak(n.getAttribute('data-ct-noi')); return; }
      var m = e.target.closest('[data-ct-mo]');
      if (m) ctMoBai(id, m.getAttribute('data-ct-mo'));
    };
  }

  function ctVideo(id, cfg, box) {
    box.innerHTML = '<p class="ct-cho">Đang tải video…</p>';
    var lay = capVideoCache ? Promise.resolve(capVideoCache) :
      fetch('/api/shadowing').then(function (r) { if (!r.ok) throw new Error(); return r.json(); }).then(function (d) { capVideoCache = d.bai || []; return capVideoCache; });
    lay.then(function (ds) {
      if (capTabMo[id] !== 'video') return;
      function phut(s) { s = Math.round(Number(s) || 0); return s ? Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2) : ''; }
      function the(v) {
        return '<a class="ct-vid" href="/shadowing#' + encodeURIComponent(v.id) + '">' +
          '<span class="ct-vid-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>' +
          '<span class="ct-vid-chu"><b lang="zh">' + ctEsc(v.zh) + '</b><span>' + ctEsc(v.vi) + '</span></span>' +
          '<span class="ct-vid-tg">' + phut(v.dai) + '</span></a>';
      }
      var phatAm = { ten: cfg.n <= 2 ? 'Phát âm' : 'Ôn phát âm', mo: cfg.n <= 2 ? 'Thanh điệu, thanh mẫu, vận mẫu — nên xem trước khi học Bài 1' : 'Sửa lại các âm dễ sai: thanh điệu, zh ch sh, n · l…', ds: ds.filter(function (v) { return v.loai === 'phat-am'; }) };
      var vuaSuc = { ten: 'Truyện, phim & bài hát vừa sức HSK ' + cfg.n, mo: 'Xem video, đọc theo từng câu có chấm điểm', ds: ds.filter(function (v) { return v.loai !== 'phat-am' && v.loai !== 'tho' && ctVuaSuc(v.cap, cfg.n); }) };
      var tho = { ten: 'Thơ Đường', mo: 'Ngâm thơ cổ, đọc theo từng câu', ds: cfg.n >= 4 ? ds.filter(function (v) { return v.loai === 'tho'; }) : [] };
      var nhom = (cfg.n <= 2 ? [phatAm, vuaSuc, tho] : [vuaSuc, tho, phatAm]).filter(function (g) { return g.ds.length; });
      box.innerHTML = '<p class="ct-goi-y">Bấm một video để mở trang Shadowing: nghe, xem phụ đề và đọc theo.</p>' +
        nhom.map(function (g) {
          return '<section class="ct-nhom"><header class="ct-nhom-dau"><h3>' + g.ten + ' <small>' + g.ds.length + ' video</small></h3><p>' + g.mo + '</p></header>' +
            '<div class="ct-vid-luoi">' + g.ds.map(the).join('') + '</div></section>';
        }).join('');
    }).catch(function () {
      if (capTabMo[id] === 'video') box.innerHTML = '<p class="ct-cho">Chưa tải được danh sách video. Em mở lại tab nhé.</p>';
    });
  }

  /* ---------------- Dau trang bai dang tab = cac buoc hoc (cap trong CAP_TAB) ----------------
     #baiDau nam tren cung #main (khong phai .dash-section nen openPathStep khong an no):
     Tong quan (#lessonHub) + tung buoc cua lo trinh. Hien ca o trang tong quan lan khi dang
     lam mot buoc; bam tab = mo buoc do (openPathStep), "Tong quan" = ve #lessonHub. */
  var baiDauHen = 0;
  function henVeBaiDau() {
    if (baiDauHen) return;
    baiDauHen = requestAnimationFrame(function () { baiDauHen = 0; veBaiDau(); });
  }
  function veBaiDau() {
    var box = $('#baiDau');
    if (!box) return;
    var hub = $('#lessonHub'), st = pathState, level, lesson, dang;
    if (st) {
      var step = pathStepsOf(st.lesson)[st.idx], sec = step && document.getElementById(step.section);
      if (sec && !sec.hidden) { level = st.levelId; lesson = st.lesson; dang = st.idx; }
    }
    // pathState cu con sot (em chuyen cap bang menu khi dang lam do mot buoc) -> van xet trang tong quan
    if (!lesson && hub && !hub.hidden && currentHubLesson) { level = currentHubLevelId; lesson = currentHubLesson; dang = 'tq'; }
    var bat = !!(lesson && CAP_TAB[level] && pathEnabled(lesson));
    box.hidden = !bat;
    document.body.classList.toggle('co-bai-tab', bat);
    if (!bat) return;
    var khoa = lesson.fullPageUrl + '|' + dang;
    $('#baiDauTen').textContent = 'Bài ' + lesson.number + (lesson.titleHanzi ? ': ' + lesson.titleHanzi : '');
    $('#baiDauPhu').textContent = lesson.title || '';
    var ps = pathStepsOf(lesson), goiY = pathCurrentIndex(lesson), stt = 0; // so thu tu chi dem buoc co noi dung (khop 'Bước 3/6' trong man buoc)
    var html = '<button type="button" role="tab" class="cap-tab' + (dang === 'tq' ? ' is-mo' : '') + '" data-bd="tq" aria-selected="' + (dang === 'tq') + '">Tổng quan</button>' +
      ps.map(function (s, i) {
        var mo = dang === i, bo = pathStepSkipped(lesson, s), xong = !bo && pathStepDone(lesson, s);
        return '<button type="button" role="tab" class="cap-tab' + (mo ? ' is-mo' : '') + (xong ? ' is-xong' : '') + (bo ? ' is-bo' : '') + (!xong && !bo && i === goiY ? ' is-goi-y' : '') + '"' +
          ' data-bd="' + i + '" aria-selected="' + mo + '"' + (bo ? ' aria-disabled="true" title="Bài này không có phần ' + ctEsc(s.title) + '"' : '') + '>' +
          (bo ? '' : (++stt, xong ? '<span class="bd-xong" aria-hidden="true">✓</span>' : '<span class="bd-so" aria-hidden="true">' + stt + '</span>')) +
          ctEsc(s.key === 'final' ? 'Kiểm tra' : s.title) + (xong ? '<span class="visually-hidden"> (đã xong)</span>' : '') + '</button>';
      }).join('');
    var tabs = $('#baiDauTabs');
    if (box.getAttribute('data-khoa') !== khoa || tabs._html !== html) {
      tabs.innerHTML = html;
      tabs._html = html;
      ganMuiTenTab(tabs);
      box.setAttribute('data-khoa', khoa);
      var mo = tabs.querySelector('.is-mo');
      if (mo && tabs.scrollTo) tabs.scrollTo({ left: Math.max(0, mo.offsetLeft - (tabs.clientWidth - mo.offsetWidth) / 2), behavior: 'auto' });
    }
    tabs.onclick = function (e) {
      var b = e.target.closest('[data-bd]');
      if (!b || b.getAttribute('aria-disabled') === 'true' || b.classList.contains('is-mo')) return;
      var k = b.getAttribute('data-bd');
      if (k === 'tq') {
        if (!fqChoRoi()) return;
        pathState = null; updatePathBar();
        showLessonHub(level, lesson);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else openPathStep(level, lesson, Number(k));
    };
    $('#baiDauVe').onclick = function () {
      if (!fqChoRoi()) return;
      pathState = null; updatePathBar();
      showLevelDetail(level);
    };
  }
  (function theoDoiBaiDau() {
    var main = document.getElementById('main');
    if (!main || !window.MutationObserver) return;
    new MutationObserver(henVeBaiDau).observe(main, { subtree: true, attributes: true, attributeFilter: ['hidden'] });
  })();

  function ctDeThi(id, cfg, box) {
    var bai = ctBaiCua(id), st = levelFinalStatus(id);
    box.innerHTML = (!cfg.thi ? '' :
      '<a class="ct-thi-lon" href="' + cfg.thi + '">' +
        '<span class="ct-thi-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 4h6v3H9zM7 6H5v15h14V6h-2"/><path d="m9 14 2 2 4-4"/></svg></span>' +
        '<span class="ct-thi-chu"><b>' + ctEsc(cfg.thiTen) + '</b><span>' + ctEsc(cfg.thiMo) + '</span></span>' +
        '<span class="ct-thi-di" aria-hidden="true">→</span></a>') +
      '<section class="ct-nhom"><header class="ct-nhom-dau"><h3>Kiểm tra cuối từng bài <small>' + st.done + '/' + st.total + ' bài đã qua</small></h3>' +
        '<p>Đúng từ 70% là qua bài. Qua hết ' + st.total + ' bài để nhận chứng nhận.</p></header>' +
        '<div class="ct-kt-luoi">' + bai.map(function (b) {
          var qua = lessonPassed(b);
          return '<button type="button" class="ct-kt' + (qua ? ' is-qua' : '') + '" data-ct-mo="' + b.number + '">' +
            '<span class="ct-kt-so">' + (qua ? '✓' : b.number) + '</span>' +
            '<span class="ct-kt-chu"><b>Bài ' + b.number + '</b><span>' + ctEsc(b.title) + '</span></span>' +
            '<span class="ct-kt-tt">' + (qua ? 'Đã qua' : 'Chưa qua') + '</span></button>';
        }).join('') + '</div></section>';
    box.onclick = function (e) {
      var m = e.target.closest('[data-ct-mo]');
      if (m) ctMoBai(id, m.getAttribute('data-ct-mo'));
    };
  }

  /* ---------------- Lesson list (opens the lesson hub instead of navigating away) ---------------- */

  // Cu 3 bai co 1 "the on tap tong hop" chen ngay sau bai thu 3 trong nhom
  // (vd sau Bai 3 -> on Bai 1-2-3; sau Bai 6 -> on Bai 4-5-6). Hien tai moi
  // co du lieu cho nhom dau tien (HSK3 Bai 1-3) de lam thu; cac nhom khac
  // se bo sung dan sau khi duyet giao dien nay.
  // Chia 1 cap do thanh cac nhom on tap moi 3 bai (nhom cuoi co the con 1-2
  // bai le neu tong so bai khong chia het cho 3) — dung chung cho moi cap do
  // thay vi liet ke tay tung nhom.
  function rvBuildGroups(totalLessons) {
    var groups = [];
    for (var start = 1; start <= totalLessons; start += 3) {
      var end = Math.min(start + 2, totalLessons);
      var lessons = [];
      for (var n = start; n <= end; n++) lessons.push(n);
      groups.push({ afterNumber: end, lessons: lessons });
    }
    return groups;
  }

  var REVIEW_GROUPS = {
    hsk3: rvBuildGroups(20),
    hsk1: rvBuildGroups(15),
    hsk2: rvBuildGroups(15),
    hsk1v3: rvBuildGroups(15),
    hsk2v3: rvBuildGroups(15),
    hsk3v3: rvBuildGroups(18),
    hsk4v3: rvBuildGroups(10)
  };

  /* ---------------- Chung nhan hoan thanh cap + huy hieu ---------------- */

  // Bai "da qua" = kiem tra cuoi bai dat tu 7/10
  function lessonPassed(lesson) {
    var f = getLessonScores(lesson).final;
    return !!(f && f.total > 0 && f.correct / f.total >= 0.7);
  }
  function levelFinalStatus(levelId) {
    var lessons = (APP_DATA.lessons && APP_DATA.lessons[levelId]) || [];
    return { done: lessons.filter(lessonPassed).length, total: lessons.length };
  }

  function renderLevelCert(levelId) {
    var box = $('#levelCert');
    if (!box) return;
    var st = levelFinalStatus(levelId);
    if (!st.total) { box.innerHTML = ''; return; }
    var name = PRACTICE_LEVEL_LABEL[levelId] || levelId;
    var pct = Math.round(st.done / st.total * 100);
    var full = st.done >= st.total;
    box.innerHTML =
      '<div class="lc-card' + (full ? ' is-full' : '') + '">' +
        '<span class="lc-icon" aria-hidden="true">' + (full ? '🏆' : '🎓') + '</span>' +
        '<div class="lc-body">' +
          '<b>' + (full ? 'Em đã hoàn thành ' + name + '!' : 'Chứng nhận hoàn thành ' + name) + '</b>' +
          '<span>' + st.done + '/' + st.total + ' bài đã qua kiểm tra cuối bài (đúng từ 70%)' + (full ? '' : ' · qua hết để nhận chứng nhận') + '</span>' +
          '<div class="lc-bar"><i style="width:' + pct + '%"></i></div>' +
        '</div>' +
        (full ? '<button type="button" class="btn btn-primary lc-btn" id="lcOpen">Nhận chứng nhận</button>' : '') +
      '</div>';
    if (full) $('#lcOpen').addEventListener('click', function () { openLevelCert(levelId); });
  }

  function openLevelCert(levelId) {
    var auth = readJSON(STORAGE_KEYS.auth, null);
    var who = auth && auth.user && auth.user.name ? auth.user.name : 'Học viên Hi Hán';
    var st = levelFinalStatus(levelId);
    var d = new Date();
    var dateTxt = String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
    var words = ((APP_DATA.lessons && APP_DATA.lessons[levelId]) || []).reduce(function (s, l) { return s + (l.vocabCount || 0); }, 0);
    var ov = document.createElement('div');
    ov.className = 'idiom-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', 'Chứng nhận hoàn thành cấp');
    ov.innerHTML =
      '<div class="idiom-dialog lc-dialog">' +
        '<button type="button" class="idiom-close" data-lc-close aria-label="Đóng">✕</button>' +
        '<div class="cert cert-level">' +
          '<div class="cert-seal">喜汉</div>' +
          '<p class="cert-eyebrow">Chứng nhận hoàn thành cấp độ</p>' +
          '<p class="cert-name">' + idiomEsc(who) + '</p>' +
          '<p class="cert-text">đã hoàn thành toàn bộ chương trình <b>' + idiomEsc(PRACTICE_LEVEL_LABEL[levelId] || levelId) + '</b><br>' +
            st.total + ' bài học · ' + words + ' từ vựng · qua tất cả bài kiểm tra cuối bài</p>' +
          '<div class="cert-foot"><span>Ngày ' + dateTxt + '</span><span>Cô Hoàng Thùy · Hi Hán 喜汉</span></div>' +
        '</div>' +
        '<div class="fq-actions">' + (window.ChiaSe ? '<button type="button" class="btn btn-primary" data-lc-share>Chia sẻ thành tích</button>' : '') +
        '<button type="button" class="btn btn-ghost" data-lc-print>🖨️ In / lưu chứng nhận</button>' +
        '<button type="button" class="btn btn-ghost" data-lc-close>Đóng</button></div>' +
      '</div>';
    document.body.appendChild(ov);
    document.body.classList.add('idiom-open');
    function close() { ov.remove(); document.body.classList.remove('idiom-open'); }
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.closest('[data-lc-close]')) close();
      var chia = e.target.closest('[data-lc-share]');
      if (chia) window.ChiaSe.thanhTich({
        nut: chia, ten: who, nhan: 'CHỨNG NHẬN HOÀN THÀNH CẤP ĐỘ',
        dong1: 'đã hoàn thành toàn bộ chương trình', dong2: PRACTICE_LEVEL_LABEL[levelId] || levelId,
        dong3: st.total + ' bài học · ' + words + ' từ vựng', ngay: dateTxt,
        loi: 'Mình vừa học xong toàn bộ ' + (PRACTICE_LEVEL_LABEL[levelId] || levelId) + ' trên Hi Hán 喜汉!'
      });
      if (e.target.closest('[data-lc-print]')) {
        document.body.classList.add('print-cert');
        window.print();
        setTimeout(function () { document.body.classList.remove('print-cert'); }, 500);
      }
    });
    ov.querySelector('.idiom-close').focus();
  }

  // Huy hieu: tinh tu du lieu that cua hoc sinh; DA DAT thi giu mai (luu hyv_badges kem ngay dat),
  // chuoi ngay hoc tinh theo KY LUC (chuoiDaiNhat) nen dut chuoi khong lam huy hieu xam lai.
  var BADGE_KEY = 'hyv_badges';
  function computeBadges() {
    var stats = computeProgressStats();
    var srs = srsStats();
    var best = chuoiDaiNhat(readJSON(STORAGE_KEYS.studyDays, []));
    var passed = 0, levelsDone = [];
    Object.keys(READY_LEVELS).forEach(function (id) {
      var st = levelFinalStatus(id);
      passed += st.done;
      if (st.total && st.done >= st.total) levelsDone.push(PRACTICE_LEVEL_LABEL[id] || id);
    });
    var stars = stats.stars || 0;
    var luu = readJSON(BADGE_KEY, null) || {};
    function ngayDat(k) {
      var p = String(k || '').split('-');
      return p.length === 3 ? 'Đạt ngày ' + p[2] + '/' + p[1] + '/' + p[0] : 'Đã đạt';
    }
    function b(id, icon, name, have, need, unit) {
      var daLuu = luu[id];
      var ok = have >= need || !!daLuu;
      return { id: id, icon: icon, name: (daLuu && daLuu.name) || name, ok: ok, moi: have >= need && !daLuu,
        hint: daLuu ? ngayDat(daLuu.at) : ok ? 'Đã đạt' : 'Còn ' + (need - have) + ' ' + unit };
    }
    var capXong = b('level-done', '🏆', levelsDone.length ? 'Hoàn thành ' + levelsDone[0] : 'Hoàn thành 1 cấp độ', levelsDone.length, 1, 'cấp');
    if (!capXong.ok) capXong.hint = 'Qua hết bài của 1 cấp';
    return [
      b('first-lesson', '🌱', 'Bài học đầu tiên', stats.lessons, 1, 'bài'),
      b('first-final', '🎓', 'Qua kiểm tra cuối bài', passed, 1, 'bài'),
      b('words-100', '📚', '100 từ đã học', stats.words, 100, 'từ'),
      b('words-500', '📖', '500 từ đã học', stats.words, 500, 'từ'),
      b('known-50', '🧠', 'Thuộc 50 từ', srs.known, 50, 'từ'),
      b('streak-7', '🔥', '7 ngày liên tiếp', best, 7, 'ngày'),
      b('streak-30', '💎', '30 ngày liên tiếp', best, 30, 'ngày'),
      b('stars-500', '⭐', '500 sao chăm chỉ', stars, 500, 'sao'),
      capXong
    ];
  }

  // Ghi huy hieu vua dat (kem ngay) va chuc mung. Lan dau tren may / ngay sau khi gop du lieu
  // tu may chu thi chi ghi im lang (do la huy hieu cu, khong phai vua dat).
  function kiemHuyHieu(list) {
    if (!tienDoDaGop) return;
    list = list || computeBadges();
    var luu = readJSON(BADGE_KEY, null);
    var imLang = luu === null || gieoHuyHieuLai;
    gieoHuyHieuLai = false;
    luu = luu || {};
    var moi = list.filter(function (x) { return x.moi; });
    if (!moi.length && readJSON(BADGE_KEY, null) !== null) return;
    var homNay = dateKey(new Date());
    moi.forEach(function (x) { luu[x.id] = { at: homNay, name: x.name }; });
    writeJSON(BADGE_KEY, luu);
    if (!imLang && moi.length) {
      chucMung({
        icon: moi.map(function (x) { return x.icon; }).join(''),
        nhan: moi.length > 1 ? moi.length + ' huy hiệu mới!' : 'Huy hiệu mới!',
        tieuDe: moi.map(function (x) { return x.name; }).join(' · '),
        phu: 'Huy hiệu đã đạt được giữ mãi, kể cả khi chuỗi ngày học bắt đầu lại.'
      });
    }
  }
  var henHuyHieuTimer = null;
  function henKiemHuyHieu() {
    clearTimeout(henHuyHieuTimer);
    henHuyHieuTimer = setTimeout(function () {
      try { kiemHuyHieu(); if (!$('#home').hidden) renderBadges(); } catch (e) { /* bo qua */ }
    }, 900);
  }

  function renderBadges() {
    var wrap = $('#badgeRow');
    var list = computeBadges();
    kiemHuyHieu(list);
    if (!wrap) return;
    var got = list.filter(function (x) { return x.ok; }).length;
    wrap.innerHTML = '<p class="badge-title">Huy hiệu <span>' + got + '/' + list.length + '</span></p><div class="badge-grid">' +
      list.map(function (x) {
        return '<div class="badge' + (x.ok ? ' is-on' : '') + '" title="' + x.name + ' — ' + x.hint + '">' +
          '<span class="badge-ic" aria-hidden="true">' + x.icon + '</span>' +
          '<span class="badge-name">' + x.name + '</span><span class="badge-hint">' + x.hint + '</span></div>';
      }).join('') + '</div>';
  }

  /* ---- The chuc mung noi (huy hieu moi, xong bai) + phao giay nhe ----
     Khong chan man hinh (hoc sinh dang lam bai van bam tiep duoc), tu an sau 7 giay.
     Phao giay rut gon tu lop.js; ai bat "giam chuyen dong" thi bo qua. */
  var chucMungTimer = null, chucMungCho = [];
  function chucMung(o) {
    // Dang hien 1 the (vd vua xong bai) -> the sau (huy hieu) cho toi luot
    var cu = document.getElementById('hhChucMung');
    if (cu && !cu.classList.contains('is-out')) { chucMungCho.push(o); return; }
    if (cu) cu.remove();
    clearTimeout(chucMungTimer);
    var box = document.createElement('div');
    box.id = 'hhChucMung';
    box.className = 'hh-cm';
    box.setAttribute('role', 'status');
    box.setAttribute('aria-live', 'polite');
    box.innerHTML =
      '<span class="hh-cm-ic" aria-hidden="true">' + o.icon + '</span>' +
      '<div class="hh-cm-body">' +
        '<p class="hh-cm-nhan">' + o.nhan + '</p>' +
        '<b class="hh-cm-tit">' + o.tieuDe + '</b>' +
        (o.phu ? '<span class="hh-cm-phu">' + o.phu + '</span>' : '') +
      '</div>' +
      '<button type="button" class="hh-cm-x" aria-label="Đóng">✕</button>';
    document.body.appendChild(box);
    var dong = function () {
      if (box.classList.contains('is-out')) return;
      clearTimeout(chucMungTimer);
      box.classList.add('is-out');
      setTimeout(function () {
        box.remove();
        if (chucMungCho.length) chucMung(chucMungCho.shift());
      }, 250);
    };
    box.querySelector('.hh-cm-x').addEventListener('click', dong);
    chucMungTimer = setTimeout(dong, o.lau || 7000);
    if (typeof sfxQueue === 'function') { try { sfxQueue('correct'); } catch (e) { /* bo qua */ } }
    phaoGiay();
  }
  function phaoGiay() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var cv = document.createElement('canvas');
    cv.className = 'hh-confetti';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) { cv.remove(); return; }
    var W = cv.width = window.innerWidth, H = cv.height = window.innerHeight;
    var mau = ['#c8372d', '#e9a23b', '#26a35b', '#4472ea', '#db2777', '#ffd166'];
    var bits = [];
    for (var i = 0; i < 70; i++) {
      bits.push({ x: W * (0.2 + Math.random() * 0.6), y: -Math.random() * H * 0.4, r: 4 + Math.random() * 5, c: mau[i % mau.length],
        v: 2.5 + Math.random() * 3, a: Math.random() * 6 });
    }
    var batDau = Date.now(), THOI_GIAN = 2600;
    (function tick() {
      var t = Date.now() - batDau;
      if (t > THOI_GIAN || !cv.parentNode) { cv.remove(); return; }
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = t > THOI_GIAN - 600 ? Math.max(0, (THOI_GIAN - t) / 600) : 1;
      bits.forEach(function (b) {
        b.y += b.v; b.x += Math.sin(b.a += 0.05) * 1.4;
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a); ctx.fillStyle = b.c; ctx.fillRect(-b.r / 2, -b.r / 4, b.r, b.r / 2); ctx.restore();
      });
      requestAnimationFrame(tick);
    })();
  }

  /* ---- "Gio em da co the: ..." — sinh tu chu de (topic) + ten bai trong data.js ----
     Bai so cap: chu de la danh sach viec/chu diem ("Chào hỏi & Xin lỗi cơ bản") ->
     "dùng tiếng Trung để chào hỏi và xin lỗi". HSK 4-6: bai doc dai ->
     "đọc hiểu bài “…” và trao đổi bằng tiếng Trung về …". */
  // Muc chu de la diem ngu phap / cum la -> viet lai cho tu nhien (khoa viet thuong)
  var CANDO_SUA = {
    'chỉ định gần/xa': ['lam', 'chỉ người, vật ở gần hay ở xa'],
    'hành động đang diễn ra': ['lam', 'nói hành động đang diễn ra'],
    'hành động đã hoàn thành': ['lam', 'kể việc đã làm xong'],
    'câu hỏi chính phản': ['lam', 'hỏi kiểu “có… không”'],
    'câu hỏi lựa chọn': ['lam', 'hỏi kiểu “… hay …”'],
    'trạng thái đang duy trì': ['lam', 'tả trạng thái đang duy trì'],
    'tồn tại': ['lam', 'tả ở đâu có cái gì'],
    'số lần làm việc gì': ['lam', 'kể đã làm việc gì mấy lần'],
    'miêu tả mức độ làm việc gì': ['lam', 'nói ai làm việc gì giỏi đến mức nào'],
    'so sánh mức độ chênh lệch lớn': ['lam', 'so sánh hơn kém nhiều hay ít'],
    'so sánh mức chênh lệch cụ thể': ['lam', 'so sánh hơn kém cụ thể bao nhiêu'],
    'so sánh “không bằng”': ['lam', 'so sánh kiểu “không bằng”'],
    'tự giới thiệu': ['lam', 'tự giới thiệu bản thân'],
    'tự giới thiệu tên': ['lam', 'giới thiệu tên mình'],
    'xin lỗi cơ bản': ['lam', 'xin lỗi'],
    'đếm số 1-10': ['lam', 'đếm số từ 1 đến 10'],
    'lý do': ['lam', 'nêu lý do'],
    'lời khuyên': ['lam', 'đưa ra lời khuyên'],
    'lời động viên': ['lam', 'động viên người khác'],
    'hỏi về người': ['lam', 'hỏi về một người'],
    'đi đâu': ['lam', 'hỏi ai đó đi đâu'],
    'mừng sinh nhật': ['lam', 'chúc mừng sinh nhật'],
    'khám bệnh': ['lam', 'đi khám bệnh'],
    'thất lạc hành lý': ['lam', 'báo thất lạc hành lý'],
    'đồ vật thất lạc': ['lam', 'tìm đồ vật bị thất lạc'],
    'đón tết cùng nhau': ['ve', 'ngày Tết'],
    'đi công tác': ['ve', 'chuyến đi công tác'],
    'đi học': ['ve', 'việc đi học'],
    'đi tàu cao tốc': ['ve', 'chuyến đi tàu cao tốc'],
    'học hỏi người khác': ['ve', 'việc học hỏi người khác'],
    'chọn hướng đi sau đại học': ['ve', 'việc chọn hướng đi sau đại học'],
    'mua sắm': ['lam', 'mua sắm']
  };
  // Muc bat dau bang cac dong tu nay la "viec lam duoc" (khong them "nói về")
  var CANDO_DONG_TU = /^(chào hỏi|cảm ơn|tạm biệt|xin |xin$|gọi |hỏi |đón |nhờ |làm quen|làm khách|mời |mượn |khen |tả |miêu tả|so sánh|giải quyết|lên kế hoạch|tìm |xem nhà|dọn nhà|chọn |đánh giá|phỏng vấn|đi khám)/;
  // Danh tu rieng dau muc: giu chu hoa
  var CANDO_RIENG = /^(Tết|Bắc Kinh|Nam Bắc|Đại học Bắc Kinh|Trung Quốc|Nam Kinh|Hoàng Hà|Thượng Hải|AI|Gia Cát|Lỗ Tấn)/;
  function candoThuong(s) {
    s = String(s || '').trim();
    return CANDO_RIENG.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1);
  }
  function candoNoi(ds) {
    return ds.length < 2 ? (ds[0] || '') : ds.slice(0, -1).join(', ') + ' và ' + ds[ds.length - 1];
  }
  function capCuaBai(lesson) {
    var ra = '';
    Object.keys((APP_DATA && APP_DATA.lessons) || {}).some(function (id) {
      if (APP_DATA.lessons[id].indexOf(lesson) !== -1) { ra = id; return true; }
      return false;
    });
    return ra;
  }
  function candoCua(lesson, levelId) {
    // Muc tieu giao tiep viet tay cho tung bai (muc-tieu-bai.js, nap tre) — chua co thi tu suy tu chu de nhu cu
    var mtDau = window.MucTieuBaiUI ? window.MucTieuBaiUI.canDo(lesson) : '';
    if (mtDau) return mtDau;
    if (!lesson || !lesson.topic) return '';
    var lv = levelId || capCuaBai(lesson);
    var topic = String(lesson.topic);
    if (/^hsk[456]$/.test(lv)) {
      var loi = topic.indexOf(' · ') >= 0 ? topic.slice(topic.indexOf(' · ') + 3) : topic;
      if (loi.indexOf(' — ') >= 0) {
        var sau = loi.slice(loi.indexOf(' — ') + 3), truoc = loi.slice(0, loi.indexOf(' — '));
        loi = sau.length <= 60 ? sau : truoc;
      }
      // Chu de qua dai (kieu "A: x, y va z") thi chi giu phan truoc dau hai cham
      if (loi.length > 64 && loi.indexOf(':') > 0) loi = loi.slice(0, loi.indexOf(':'));
      // HSK 4: chu de la danh sach muc viet hoa ("Tình yêu, Hôn nhân & ...")
      var ve4 = lv === 'hsk4' ? candoNoi(loi.split(/\s*,\s*|\s+&\s+/).map(candoThuong))
        : candoThuong(loi.replace(/\s+&\s+/g, ' và '));
      var ten = String(lesson.title || '').replace(/[.。]\s*$/, '');
      return 'đọc hiểu bài “' + ten + '” và trao đổi bằng tiếng Trung về ' + ve4;
    }
    var lam = [], ve = [], thay = {};
    topic.split(/\s*,\s*|\s+&\s+/).forEach(function (muc) {
      muc = muc.trim();
      if (!muc) return;
      var k = muc.toLowerCase();
      var sua = CANDO_SUA[k];
      var loai = sua ? sua[0] : (CANDO_DONG_TU.test(k) ? 'lam' : 've');
      var cum = sua ? sua[1] : candoThuong(muc);
      // "Gọi món" + "Gọi món ở nhà hàng": bo muc trung
      var goc = cum.split(' ').slice(0, 2).join(' ').toLowerCase();
      if (thay[goc]) return;
      thay[goc] = 1;
      (loai === 'lam' ? lam : ve).push(cum);
    });
    lam = lam.slice(0, 3);
    ve = ve.slice(0, Math.max(1, 3 - lam.length));
    var cau = lam.slice();
    if (ve.length) cau.push('nói về ' + (lam.length ? ve.join(', ') : candoNoi(ve)));
    return 'dùng tiếng Trung để ' + candoNoi(cau);
  }
  // Bai "xong" = di het lo trinh, hoac da qua kiem tra cuoi bai
  function baiDaXong(lesson) {
    if (!lesson) return false;
    if (lessonPassed(lesson)) return true;
    if (!pathEnabled(lesson) || !lessonHasAnyProgress(lesson)) return false;
    return pathCurrentIndex(lesson) >= pathStepsOf(lesson).length;
  }
  // Bai xong gan nhat (so bai lon nhat) cua 1 cap — cho dong "Gio em da co the" tren the cap do
  function baiXongGanNhat(levelId) {
    var diem = readJSON(STORAGE_KEYS.lessonScores, {});
    var ds = ((APP_DATA.lessons && APP_DATA.lessons[levelId]) || []).filter(function (l) { return diem[l.fullPageUrl]; });
    var ra = null;
    ds.forEach(function (l) { if ((!ra || l.number > ra.number) && baiDaXong(l)) ra = l; });
    return ra;
  }
  function chucMungXongBai(lesson) {
    var cd = candoCua(lesson);
    chucMung({
      icon: '🎉',
      nhan: 'Hoàn thành Bài ' + lesson.number + '!',
      tieuDe: cd ? 'Giờ em đã có thể: ' + rsEsc(cd) + '.' : 'Em đã đi hết lộ trình của bài này.',
      lau: 9000
    });
  }
  // Mot dong "Gio em da co the" (xong bai) / "Hoc xong bai nay em se co the" (chua xong)
  function candoDongHtml(lesson, levelId) {
    var cd = candoCua(lesson, levelId);
    if (!cd) return '';
    return baiDaXong(lesson)
      ? '<p class="cando-line is-done"><span aria-hidden="true">✅</span> <b>Giờ em đã có thể:</b> ' + rsEsc(cd) + '.</p>'
      : '<p class="cando-line"><span aria-hidden="true">🎯</span> <b>Học xong bài này, em sẽ có thể:</b> ' + rsEsc(cd) + '.</p>';
  }
  // "Sau bai nay em noi duoc…" (muc-tieu-bai-ui.js): doc mau, mo 1 buoc cua bai, ve lai khi du lieu muc tieu ve
  if (window.MucTieuBaiUI) window.MucTieuBaiUI.noiVoi({
    noi: function (zh) { vpSpeak(zh); },
    moBuoc: function (url, key) {
      var lv = '', bai = null;
      Object.keys((APP_DATA && APP_DATA.lessons) || {}).some(function (id) {
        bai = APP_DATA.lessons[id].filter(function (x) { return x.fullPageUrl === url; })[0] || null;
        if (bai) lv = id;
        return !!bai;
      });
      if (!bai) return;
      showLessonHub(lv, bai);
      var idx = pathStepsOf(bai).map(function (s) { return s.key; }).indexOf(key);
      if (idx >= 0) openPathStep(lv, bai, idx);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    daTai: function () {
      if ($('#home') && !$('#home').hidden) renderLevelCards();
      if ($('#lessonHub') && !$('#lessonHub').hidden && currentHubLesson) renderLessonPath(currentHubLevelId, currentHubLesson);
    }
  });

  function renderLessonList(id) {
    renderLevelCert(id);
    var wrap = $('#levelDetailList');
    if (!wrap) return;
    var lessons = (APP_DATA.lessons && APP_DATA.lessons[id]) || [];
    var reviewGroups = REVIEW_GROUPS[id] || [];
    wrap.innerHTML = '';

    lessons.forEach(function (lesson) {
      var isDone = baiDaHoc(lesson), dangMo = !isDone && baiDangMo(lesson);
      var card = document.createElement('a');
      card.className = 'lesson-card-link';
      card.href = lessonHref(lesson.fullPageUrl);

      card.innerHTML =
        '<span class="lesson-card-num">' + String(lesson.number).padStart(2, '0') + '</span>' +
        '<div class="lesson-card-body">' +
          '<h3>Bài ' + lesson.number + ': ' + lesson.title + '</h3>' +
          (lesson.titleHanzi ? '<span class="lesson-card-hanzi hanzi">' + lesson.titleHanzi + ' · ' + lesson.titlePinyin + '</span>' : '') +
          (lesson.topic ? '<p class="lesson-card-topic">' + lesson.topic + '</p>' : '') +
          '<div class="lesson-card-stats">' +
            (isDone ? '<span class="lesson-card-xong">✓ Đã học</span>' : dangMo ? '<span class="lesson-card-xong is-dang">Đang học</span>' : '') + // dien thoai: nhan nam trong hang nay (o nhan ben phai an di cho gon)
            (lesson.vocabCount ? '<span>📚 ' + lesson.vocabCount + ' từ mới</span>' : '') +
            (lesson.dialogueCount ? '<span>💬 ' + lesson.dialogueCount + ' hội thoại</span>' : '') +
            (lesson.grammarCount ? '<span>📐 ' + lesson.grammarCount + ' điểm ngữ pháp</span>' : '') +
            '<span class="bdh-o" data-bdh-url="' + rsEsc(lesson.fullPageUrl) + '"></span>' + // Ban do HSK: "Em biết 92% từ" (ban-do-hsk.js)
          '</div>' +
        '</div>' +
        '<span class="lesson-card-progress' + (isDone ? ' is-done' : dangMo ? ' is-dang' : '') + '">' + (isDone ? '✓ Đã học' : dangMo ? 'Đang học' : 'Chưa học') + '</span>' +
        '<svg class="icon lesson-card-arrow" viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';

      card.addEventListener('click', function (e) {
        e.preventDefault();
        showLessonHub(id, lesson);
      });

      wrap.appendChild(card);

      reviewGroups.forEach(function (group) {
        if (group.afterNumber !== lesson.number) return;
        var first = group.lessons[0], last = group.lessons[group.lessons.length - 1];
        var title = 'Ôn tập tổng hợp: Bài ' + first + ' – ' + last;
        var rcard = document.createElement('button');
        rcard.type = 'button';
        rcard.className = 'lesson-card-link rv-lesson-card';
        rcard.innerHTML =
          '<span class="lesson-card-num rv-lesson-num">🔄</span>' +
          '<div class="lesson-card-body">' +
            '<h3>' + title + '</h3>' +
            '<p class="lesson-card-topic">Trộn từ vựng ' + group.lessons.length + ' bài để kiểm tra lại toàn diện trước khi học tiếp.</p>' +
          '</div>' +
          '<span class="lesson-card-progress">Ôn tập</span>' +
          '<svg class="icon lesson-card-arrow" viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>';
        rcard.addEventListener('click', function () {
          showReviewPractice(id, group.lessons, title);
        });
        wrap.appendChild(rcard);
      });
    });
    if (window.BanDoHsk) { try { window.BanDoHsk.ganNhan(wrap); } catch (e) { /* bo qua */ } }
  }

  /* ---------------- Lesson hub (danh mục dạng bài bên trong 1 bài học) ---------------- */

  // Mỗi dạng bài tương ứng với đúng 1 tab CÓ THẬT trên trang bài học (mở qua #hash).
  // Chỉ những dạng có tab thật mới bấm được; các ô "Sắp ra mắt" chưa có nội dung.
  var HUB_TAB_DEFS = {
    warmup: { label: 'Khởi động', emoji: '🎯', color: 'pink' },
    vocab: { label: 'Từ vựng', emoji: '📚', color: 'red' },
    flash: { label: 'Thẻ nhớ', emoji: '🃏', color: 'gold' },
    grammar: { label: 'Ngữ pháp', emoji: '📐', color: 'blue' },
    dialog: { label: 'Hội thoại · Shadowing', emoji: '💬', color: 'green' },
    match: { label: 'Ghép từ / Nối câu', emoji: '🔗', color: 'purple' },
    listen: { label: 'Luyện nghe', emoji: '🎧', color: 'teal' },
    fill: { label: 'Điền từ', emoji: '✏️', color: 'orange' },
    sort: { label: 'Sắp xếp câu', emoji: '🧩', color: 'indigo' },
    errfix: { label: 'Sửa lỗi sai', emoji: '🛠️', color: 'pink' },
    mc: { label: 'Trắc nghiệm', emoji: '🎯', color: 'teal' },
    game: { label: 'Game ôn tập', emoji: '🎮', color: 'indigo' },
    speak: { label: 'Luyện nói', emoji: '🗣️', color: 'purple' },
    translate: { label: 'Luyện dịch', emoji: '🔄', color: 'pink' },
    workbook: { label: 'Luyện tập sách bài tập', emoji: '📓', color: 'green' },
    hanviet: { label: 'Bắc cầu Hán–Việt', emoji: '🌉', color: 'gold' },
    synonym: { label: 'Phân biệt từ gần nghĩa', emoji: '🔍', color: 'blue' },
    writing: { label: 'Luyện viết', emoji: '✍️', color: 'purple' }
  };

  // match/fill/sort/errfix/mc gop chung vao 1 o "Game on tap" tren giao dien chinh
  // (thay vi hien 4 o rieng le); ben trong o do la man hinh chon game.
  var LEVEL_GAME_TYPES = {
    hsk1: ['match', 'fill', 'sort', 'mc'],
    hsk1v3: ['match', 'fill', 'sort', 'mc'],
    hsk2v3: ['match', 'fill', 'sort', 'mc'],
    hsk3v3: ['match', 'fill', 'sort', 'mc'],
    hsk2: ['match', 'fill', 'sort', 'errfix'],
    hsk3: ['match', 'fill', 'sort', 'errfix'],
    hsk4: ['match', 'fill', 'sort', 'errfix'],
    hsk5: ['match', 'fill', 'sort', 'errfix', 'sgk'],
    hsk6: ['match', 'fill', 'sort', 'errfix', 'sgk'],
    dingshi: ['match', 'fill', 'sort', 'errfix', 'sgk'],
    hsk4v3: ['match', 'fill', 'sort', 'sgk'],
    yct: ['match', 'fill', 'sort', 'mc']
  };

  // Danh sách tab thật theo đúng thứ tự hiển thị trên từng loại trang bài học.
  // Bai chua co sach bai tap (HSK1 bai 1–2 toan luyen pinyin nen khong dua len) -> an o 'Sach bai tap'
  var KHONG_SBT = { hsk1: [1, 2] };
  function hubTabsOf(levelId, lesson) {
    var ds = LEVEL_HUB_TABS[levelId] || [];
    var bo = KHONG_SBT[levelId];
    if (!bo || !lesson || bo.indexOf(Number(lesson.number)) < 0) return ds;
    return ds.filter(function (k) { return k !== 'workbook'; });
  }
  var LEVEL_HUB_TABS = {
    hsk1: ['vocab', 'flash', 'grammar', 'dialog', 'listen', 'game', 'speak', 'translate', 'workbook', 'hanviet'],
    hsk1v3: ['warmup', 'vocab', 'flash', 'grammar', 'dialog', 'listen', 'game', 'speak', 'translate', 'workbook', 'hanviet'],
    hsk2v3: ['vocab', 'flash', 'grammar', 'dialog', 'listen', 'game', 'speak', 'translate', 'workbook', 'hanviet'],
    hsk3v3: ['vocab', 'flash', 'grammar', 'dialog', 'listen', 'game', 'speak', 'translate', 'workbook', 'hanviet'],
    hsk2: ['vocab', 'flash', 'grammar', 'dialog', 'game', 'listen', 'speak', 'translate', 'hanviet'],
    hsk3: ['vocab', 'flash', 'grammar', 'dialog', 'game', 'listen', 'speak', 'translate', 'hanviet'],
    hsk4: ['vocab', 'flash', 'grammar', 'dialog', 'game', 'listen', 'speak', 'translate', 'hanviet'],
    yct: ['vocab', 'flash', 'grammar', 'dialog', 'listen', 'game', 'speak', 'translate', 'hanviet'],
    hsk5: ['vocab', 'flash', 'grammar', 'dialog', 'game', 'speak', 'translate', 'hanviet', 'synonym', 'writing'],
    hsk6: ['vocab', 'flash', 'grammar', 'dialog', 'game', 'speak', 'translate', 'hanviet', 'synonym', 'writing'],
    dingshi: ['vocab', 'flash', 'grammar', 'dialog', 'game', 'speak', 'translate', 'hanviet', 'synonym', 'writing']
  };

  var currentHubLevelId = null;
  var currentHubLesson = null;

  // O dang bai -> nhung phan luu "dang lam do" thuoc ve o do
  var HUB_RESUME_PREFIX = {
    warmup: ['warmup'], vocab: ['vocab:q:'], flash: ['flash'], grammar: ['grammar:q:'], dialog: ['dialog'],
    listen: ['listen:q:', 'listen:dialog', 'listen:wb'], game: ['game:match', 'game:fill', 'game:sort', 'game:errfix', 'game:mc', 'game:onxoay'],
    speak: [], translate: ['translate:q:'], workbook: ['workbook']
  };

  // Mo bai o cap khac cap em dang hoc: da chon cap -> chi la xem thu; chua chon -> hoi 1 lan
  function xemThuCua(levelId) {
    var cap = capHoc();
    if (cap) return cap !== levelId ? { kieu: 'thu', cap: cap } : null;
    var cu = readJSON(LAST_LESSON_KEY, null);
    if (!cu || !cu.levelId || !READY_LEVELS[cu.levelId] || cu.levelId === levelId) return null;
    if (cu.uid !== undefined && (cu.uid || null) !== (currentUserId() || null)) return null;
    return { kieu: 'hoi', cap: cu.levelId };
  }
  function veXemThu(levelId, lesson, xt) {
    var box = document.getElementById('hubXemThu');
    if (!box) {
      box = document.createElement('div');
      box.id = 'hubXemThu';
      var q = document.getElementById('hubQuickWrap');
      q.parentNode.insertBefore(box, q);
    }
    if (!xt) { box.hidden = true; box.innerHTML = ''; return; }
    var moi = rsEsc(PRACTICE_LEVEL_LABEL[levelId] || levelId), cu = rsEsc(PRACTICE_LEVEL_LABEL[xt.cap] || xt.cap);
    box.hidden = false;
    box.className = 'xem-thu' + (xt.kieu === 'hoi' ? ' hoi' : '');
    box.innerHTML = xt.kieu === 'hoi'
      ? '<p class="xem-thu-chu"><b>Em chuyển hẳn sang học ' + moi + '?</b><span>Em đang học ' + cu + '. Nếu chỉ xem thử, ôn tập hằng ngày và nông trại vẫn theo ' + cu + '.</span></p>' +
        '<div class="xem-thu-nut"><button type="button" class="xem-thu-b" data-xt="thu">👀 Chỉ xem thử</button><button type="button" class="xem-thu-b is-chinh" data-xt="doi">Học ' + moi + '</button></div>'
      : '<p class="xem-thu-chu"><b>👀 Em đang xem thử ' + moi + '</b><span>Ôn tập hằng ngày, “Tiếp tục học” và nông trại vẫn theo ' + cu + ' — cấp em đang học.</span></p>' +
        '<div class="xem-thu-nut"><button type="button" class="xem-thu-b" data-xt="doi">Chuyển sang học ' + moi + '</button></div>';
    $all('[data-xt]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('data-xt') === 'doi') {
          datCapHoc(levelId);
          writeJSON(LAST_LESSON_KEY, { levelId: levelId, url: lesson.fullPageUrl, uid: currentUserId() });
          showToast('Đã chuyển sang học ' + (PRACTICE_LEVEL_LABEL[levelId] || levelId) + '. Ôn tập hằng ngày sẽ lấy bài cấp này.');
          veXemThu(levelId, lesson, null);
        } else {
          datCapHoc(xt.cap);
          showToast('Được rồi! Em cứ xem thử — ôn tập vẫn theo ' + (PRACTICE_LEVEL_LABEL[xt.cap] || xt.cap) + '.');
          veXemThu(levelId, lesson, { kieu: 'thu', cap: xt.cap });
        }
      });
    });
  }

  function showLessonHub(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    var xemThu = xemThuCua(levelId);
    if (!xemThu) writeJSON(LAST_LESSON_KEY, { levelId: levelId, url: lesson.fullPageUrl, uid: currentUserId() });
    veXemThu(levelId, lesson, xemThu);
    if (practiceLevel !== levelId) {
      practiceLevel = levelId;
      renderLevelSubmenu();
    }

    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = false;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#lessonHub').dataset.levelId = levelId;
    $('#lessonHubTitle').textContent = 'Bài ' + lesson.number + (lesson.titleHanzi ? ': ' + lesson.titleHanzi : '') + ' – ' + lesson.title;
    if ($('#hubTomTat')) $('#hubTomTat').hidden = !window.TomTatBai;
    if (!window.TomTatBai) napBoBai().then(function () { if (currentHubLesson === lesson && $('#hubTomTat')) $('#hubTomTat').hidden = !window.TomTatBai; });
    henVeBaiDau();
    // Hoi co (hoi-co.js): nut hoi + cau hoi cua em + hoi dap co ghim duoi bai
    if (window.HoiCo) window.HoiCo.hub({ bai: lesson.fullPageUrl, tenBai: (PRACTICE_LEVEL_LABEL[levelId] || levelId) + ' · Bài ' + lesson.number });

    var tabIds = hubTabsOf(levelId, lesson);
    var doneCount = tabIds.filter(function (t) { return isHubTileDone(lesson, t); }).length;
    var pct = tabIds.length ? Math.round((doneCount / tabIds.length) * 100) : 0;
    $('#hubProgressFill').style.width = pct + '%';
    $('#hubProgressPct').textContent = pct + '%';

    var quickWrap = $('#hubQuickWrap');
    quickWrap.innerHTML = qrEnabled(lesson) ? qrHubEntryHtml(lesson) : '';
    if (qrEnabled(lesson)) {
      $('#qrEntry').addEventListener('click', function () { showQuickReviewPractice(levelId, lesson); });
    }

    var grid = $('#hubTileGrid');
    grid.innerHTML = '';
    if (pathEnabled(lesson)) {
      grid.hidden = true;
      renderLessonPath(levelId, lesson);
      $('#lessonHub').scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    grid.hidden = false;
    $('#lessonPath').hidden = true;
    if (document.getElementById('lpCando')) document.getElementById('lpCando').innerHTML = '';
    $('.hub-progress-label').textContent = 'Tiến độ tổng';
    tabIds.forEach(function (tabId) {
      var def = HUB_TAB_DEFS[tabId];
      if (!def) return;
      var done = isHubTileDone(lesson, tabId);
      var tile = document.createElement('a');
      tile.className = 'hub-tile' + (done ? ' is-done' : '');
      tile.href = lessonHref(lesson.fullPageUrl) + '#' + tabId;
      tile.innerHTML =
        '<div class="hub-tile-icon">' + uiIcon(tabId) + '</div>' +
        '<span class="hub-tile-label">' + def.label + '</span>' +
        (rsHasPrefix(lesson, HUB_RESUME_PREFIX[tabId] || [tabId])
          ? '<span class="hub-tile-resume">⏳ Đang làm dở</span>'
          : (done ? '<span class="hub-tile-check">✓ Đã làm</span>' : '')) +
        '<svg class="icon hub-tile-arrow" viewBox="0 0 24 24" aria-hidden="true" width="18" height="18"><polyline points="9 18 15 12 9 6"/></svg>';
      if (tabId === 'warmup') {
        tile.addEventListener('click', function (e) {
          e.preventDefault();
          showWarmupPractice(levelId, lesson);
        });
      } else if (tabId === 'vocab') {
        tile.addEventListener('click', function (e) {
          e.preventDefault();
          showVocabPractice(levelId, lesson);
        });
      } else if (tabId === 'flash') {
        tile.addEventListener('click', function (e) {
          e.preventDefault();
          showFlashcardPractice(levelId, lesson);
        });
      } else if (tabId === 'grammar') {
        tile.addEventListener('click', function (e) {
          e.preventDefault();
          showGrammarPractice(levelId, lesson);
        });
      } else if (tabId === 'dialog') {
        tile.addEventListener('click', function (e) {
          e.preventDefault();
          showDialoguePractice(levelId, lesson);
        });
      } else if (tabId === 'listen') {
        tile.addEventListener('click', function (e) {
          e.preventDefault();
          showListenPractice(levelId, lesson);
        });
      } else if (tabId === 'speak') {
        tile.addEventListener('click', function (e) {
          e.preventDefault();
          showSpeakPractice(levelId, lesson);
        });
      } else if (tabId === 'game') {
        tile.addEventListener('click', function (e) {
          e.preventDefault();
          showGamePractice(levelId, lesson);
        });
      } else if (tabId === 'translate') {
        tile.addEventListener('click', function (e) {
          e.preventDefault();
          showTranslatePractice(levelId, lesson);
        });
      } else if (tabId === 'workbook') {
        tile.addEventListener('click', function (e) {
          e.preventDefault();
          showWorkbookPractice(levelId, lesson);
        });
      }
      grid.appendChild(tile);
    });

    if (!tabIds) {
      grid.innerHTML = '<p style="color:var(--color-gray-600);grid-column:1/-1;">Bài học này dùng giao diện riêng, bấm vào để mở đầy đủ.</p>';
    }

    var ctaWrap = $('#hubCtaWrap');
    ctaWrap.innerHTML = '';
    if (tabIds) {
      var cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'hub-cta';
      cta.innerHTML = uiIcon('trophy') + 'Xem kết quả cuối bài';
      cta.addEventListener('click', function () { showResultsPractice(levelId, lesson); });
      ctaWrap.appendChild(cta);
    } else if (!tabIds) {
      var openLink = document.createElement('a');
      openLink.className = 'hub-cta';
      openLink.href = lesson.fullPageUrl;
      openLink.textContent = 'Mở bài học';
      ctaWrap.appendChild(openLink);
    }

    $('#lessonHub').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------------- Lo trinh bai hoc 7 buoc (dang thu: HSK 2 (3.0) Bai 1) ----------------
     Moi bai la 1 con duong co thu tu (引 dan nhap → 懂 hieu → 会 luyen → 用 van dung →
     验 kiem tra) thay cho luoi o ngang hang. Buoc sau khong bi khoa, chi duoc goi y.
     Thanh "Tiep tuc →" (#pathBar) hien o duoi man hinh khi dang lam 1 buoc. */

  // Ap dung cho moi bai cua moi cap co trang bai hoc (HSK 1-4, HSK 3.0, YCT)
  function pathEnabled(lesson) { return !!(lesson && /\/lessons\/[\w-]*bai-\d+\.html$/.test(lesson.fullPageUrl || '')); }

  var PATH_STEPS = [
    { key: 'warmup', title: 'Khởi động', stage: '引', desc: 'Nhìn tranh, đoán nghĩa từ mới', min: 2, icon: '🎯', section: 'warmupPractice',
      open: function (l, s) { showWarmupPractice(l, s); } },
    // Ten buoc dung y nhu thanh lo trinh tren trang bai hoc (lesson-engine.js · ltLoTrinh)
    { key: 'vocab', title: 'Từ mới', stage: '懂', desc: 'Xem danh sách từ có âm thanh, rồi đố nhanh một kiểu', min: 5, icon: '📚', section: 'vocabPractice',
      open: function (l, s) { showVocabPractice(l, s); } },
    { key: 'dialog', title: 'Hội thoại', stage: '懂', desc: 'Nghe hiểu → đọc theo → đóng vai → áp dụng nói về em', min: 8, icon: '💬', section: 'dialoguePractice',
      open: function (l, s) { showDialoguePractice(l, s); } },
    { key: 'grammar', title: 'Ngữ pháp', stage: '会', desc: 'Xem ví dụ, rút ra công thức, luyện ngay', min: 5, icon: '📐', section: 'grammarPractice',
      open: function (l, s) { showGrammarPractice(l, s); } },
    { key: 'game', title: 'Luyện tập', stage: '会', desc: 'Nối câu, điền từ, sắp xếp câu — làm ít nhất 2 dạng, đúng từ 70%', min: 5, icon: '🧩', section: 'gamePractice',
      open: function (l, s) { showGamePractice(l, s); } },
    { key: 'speak', title: 'Luyện nói', stage: '用', desc: 'Trả lời câu hỏi thật về bản thân', min: 3, icon: '🗣️', section: 'speakPractice',
      open: function (l, s) { showSpeakPractice(l, s); } },
    { key: 'final', title: 'Kiểm tra cuối bài', stage: '验', desc: '20–30 câu trộn cả bài (bài ít từ thì đề ngắn hơn), đúng từ 70% là qua bài → sao và chứng nhận', min: 12, icon: '🎓', section: 'finalPractice',
      open: function (l, s) { showFinalPractice(l, s); } }
  ];
  // HSK 5: buoc 6 la Luyen viet (书写 — xep cau + viet doan 80 chu, cham diem va sua loi),
  // buoc 7 la Ke lai bai doc (复述 — bai tap cuoi cua giao trinh, ghi am + may cham);
  // phan Noi chuyen xuong "Luyen them"
  var PATH_STEPS_HSK5 = [];
  PATH_STEPS.forEach(function (s) {
    if (s.key === 'speak') {
      PATH_STEPS_HSK5.push({ key: 'writing', title: 'Luyện viết', stage: '用', desc: 'Xếp câu, viết đoạn 80 chữ → chấm điểm và sửa lỗi chi tiết', min: 15, icon: '✍️', section: 'writingPractice',
        open: function (l, s2) { showWritingPractice(l, s2); } });
      PATH_STEPS_HSK5.push({ key: 'retell', title: 'Kể lại bài đọc', stage: '用', desc: 'Nhìn dàn ý, ghi âm kể lại bằng lời của em → máy chấm đủ ý, từ mới', min: 5, icon: '🗣️', section: 'retellPractice',
        open: function (l, s2) { showRetellPractice(l, s2); } });
    } else if (s.key === 'dialog') {
      // Bai khoa HSK 5 la mot bai doc lien, khong phai hoi thoai
      PATH_STEPS_HSK5.push(Object.assign({}, s, { title: 'Bài khoá', desc: 'Nghe cả bài → đọc theo → trả lời câu hỏi' }));
    } else {
      PATH_STEPS_HSK5.push(s);
    }
  });
  // HSK 6 cung lo trinh voi HSK 5; buoc 6 la de 运用·写一写 cua sach, buoc 7 ke lai theo bang 练习5
  var PATH_STEPS_HSK6 = PATH_STEPS_HSK5.map(function (s) {
    if (s.key === 'writing') return Object.assign({}, s, { desc: 'Viết theo đề 写一写 của sách (tóm tắt bài ~300 chữ) → chấm điểm và sửa lỗi chi tiết', min: 25 });
    if (s.key === 'retell') return Object.assign({}, s, { desc: 'Nhìn gợi ý của sách (bài tập 5), ghi âm kể lại nội dung chính → máy chấm đủ ý' });
    return s;
  });
  // 顶石中文: cung lo trinh HSK 6 nhung de viet la 写作 / 学以致用 cua sach (nghi luan, thu, bao cao...), khong phai tom tat
  var PATH_STEPS_DINGSHI = PATH_STEPS_HSK6.map(function (s) {
    if (s.key === 'writing') return Object.assign({}, s, { desc: 'Viết theo đề 写作 của sách (nghị luận, thư, báo cáo…) → chấm điểm và sửa lỗi chi tiết' });
    if (s.key === 'retell') return Object.assign({}, s, { desc: 'Nhìn dàn ý, ghi âm kể lại nội dung chính bằng lời của em → máy chấm đủ ý' });
    return s;
  });
  // HSK 4 (3.0 moi): giu 7 buoc chung, them buoc Luyen viet (de 写作 cua sach, >= 120 chu) ngay sau buoc Noi
  var PATH_STEPS_HSK4V3 = [];
  PATH_STEPS.forEach(function (s) {
    PATH_STEPS_HSK4V3.push(s);
    if (s.key === 'speak') PATH_STEPS_HSK4V3.push({ key: 'writing', title: 'Luyện viết', stage: '用', desc: 'Viết theo đề 写作 của sách (ít nhất 120 chữ) → chấm điểm và sửa lỗi chi tiết', min: 15, icon: '✍️', section: 'writingPractice',
      open: function (l, s2) { showWritingPractice(l, s2); } });
  });
  function laLoTrinhCaoCap(ps) { return ps === PATH_STEPS_HSK5 || ps === PATH_STEPS_HSK6 || ps === PATH_STEPS_DINGSHI; }
  function pathStepsOfLevel(levelId) { return levelId === 'dingshi' ? PATH_STEPS_DINGSHI : levelId === 'hsk6' ? PATH_STEPS_HSK6 : levelId === 'hsk5' ? PATH_STEPS_HSK5 : levelId === 'hsk4v3' ? PATH_STEPS_HSK4V3 : PATH_STEPS; }
  // Bai khong co phan Khoi dong (wuData rong) thi bo han buoc do khoi lo trinh.
  // Ket qua kiem tra luu theo phien ban web (hyv_khoi_dong) de the "Tiep tuc hoc"
  // o trang chu dung ngay; web cap nhat (co the bai vua duoc them Khoi dong) thi kiem lai.
  var KD_KEY = 'hyv_khoi_dong';
  var kdBang = null;
  function kdMap() { // doc tre: ASSET_VERSION duoc gan o duoi file
    if (!kdBang) { var l = readJSON(KD_KEY, null); kdBang = (l && l.v === ASSET_VERSION && l.m) || {}; }
    return kdBang;
  }
  var buocBoKd = {};
  function pathStepsOf(lesson) {
    var url = (lesson && lesson.fullPageUrl) || '';
    var goc = /\/lessons\/dingshi-bai-\d+\.html$/.test(url) ? PATH_STEPS_DINGSHI : /\/lessons\/hsk6-bai-\d+\.html$/.test(url) ? PATH_STEPS_HSK6 : /\/lessons\/hsk5-bai-\d+\.html$/.test(url) ? PATH_STEPS_HSK5 :
      /\/lessons\/hsk4v3-bai-\d+\.html$/.test(url) ? PATH_STEPS_HSK4V3 : PATH_STEPS;
    if (kdMap()[url] !== false) return goc;
    var k = goc === PATH_STEPS_DINGSHI ? 'dingshi' : goc === PATH_STEPS_HSK6 ? 'hsk6' : goc === PATH_STEPS_HSK5 ? 'hsk5' : goc === PATH_STEPS_HSK4V3 ? 'hsk4v3' : 'chung';
    return buocBoKd[k] || (buocBoKd[k] = goc.filter(function (s) { return s.key !== 'warmup'; }));
  }
  function kiemKhoiDong(lesson) {
    var url = lesson.fullPageUrl;
    if (url in kdMap()) return Promise.resolve();
    return loadLessonRawData(lesson).then(function (d) {
      // Bai co 看图配对 (trucQuanData.khoiDong) van co buoc Khoi dong du khong co wuData
      var tqKd = d.trucQuanData && d.trucQuanData.khoiDong && d.trucQuanData.khoiDong.mon;
      kdMap()[url] = !!(d.wuData && d.wuData.length) || !!(tqKd && tqKd.length);
      writeJSON(KD_KEY, { v: ASSET_VERSION, m: kdMap() });
    }).catch(function () { kdMap()[url] = true; });
  }

  // Luyen them = cac o cua cap do khong nam trong 7 buoc (flash, nghe, dich, sach bai tap...)
  function pathExtras(levelId, lesson) {
    var inPath = pathStepsOfLevel(levelId).map(function (s) { return s.key; });
    return hubTabsOf(levelId, lesson).filter(function (k) { return inPath.indexOf(k) === -1 && HUB_TAB_DEFS[k]; });
  }

  // Buoc ma bai khong co noi dung (vd HSK 1 (3.0) bai 1 la bai mo dau, khong co ngu phap)
  var pathSkipped = {};
  function pathStepSkipped(lesson, step) { return !!pathSkipped[lesson.fullPageUrl + '|' + step.key]; }

  function pathStepDone(lesson, step) {
    if (pathStepSkipped(lesson, step)) return true;
    // Kiem tra cuoi bai: chi xong khi diem tot nhat dat tu 70% (truoc day lam 1 lan la xong)
    if (step.key === 'final') return fqDat(getLessonScores(lesson).final);
    return isHubTileDone(lesson, step.key);
  }
  // Buoc da lam nhung chua dat chuan moi -> ghi ro "Chua dat", khong lang le bo dau ✓
  // (bai hoc sinh da "xong" theo cach tinh cu khong bi coi nhu chua lam gi)
  function pathStepRetry(lesson, step) {
    if (step.key === 'final') {
      var f = getLessonScores(lesson).final;
      if (f && f.total > 0 && !fqDat(f)) return 'Chưa đạt (' + Math.round((Number(f.correct) || 0) / f.total * 100) + '%) — làm lại để qua bài';
    } else if (step.key === 'game') {
      var g = gameStepStatus(lesson);
      if (g.tried && !g.done) return 'Chưa đạt — ' + g.lyDo;
    }
    return '';
  }
  function pathCurrentIndex(lesson) {
    var ps = pathStepsOf(lesson);
    for (var i = 0; i < ps.length; i++) if (!pathStepDone(lesson, ps[i])) return i;
    return ps.length; // xong het
  }

  // Cac buoc cua bai (buoc bai khong co noi dung tinh la da xong, giong the "bo qua" o lo trinh)
  function denBuoc(lesson) {
    return pathStepsOf(lesson).map(function (s, i) {
      var xong = pathStepDone(lesson, s);
      return { i: i, key: s.key, title: s.title, min: s.min, xong: xong };
    });
  }
  // Buoc VUA xong ma chua khen: bam "Tiep tuc" (hoac xong Khoi dong / Tu moi thi tu hien) -> man khen (den-long.js)
  var denMoi = {}; // "url|buoc" -> true
  function hienThapDen(xemLai) {
    var st = pathState;
    if (!st) return;
    var step = pathStepsOf(st.lesson)[st.idx], khoa = st.lesson.fullPageUrl + '|' + step.key;
    delete denMoi[khoa];
    $('#pathBar').classList.remove('den-moi');
    var buoc = denBuoc(st.lesson), d = getLessonScores(st.lesson)[step.key] || {};
    var chua = buoc.filter(function (b) { return !b.xong; });
    var sau = chua.filter(function (b) { return b.i > st.idx; })[0] || chua[0] || null;
    var coDiem = ['warmup', 'vocab', 'grammar'].indexOf(step.key) >= 0 && d.total > 0;
    window.DenLong.thap({
      buoc: buoc, vua: step.key, sau: sau, xemLai: xemLai,
      dung: coDiem ? Number(d.correct) || 0 : 0, tong: coDiem ? d.total : 0,
      chuoi: computeStreak(readJSON(STORAGE_KEYS.studyDays, [])), sao: saoHomNay,
      tiep: function () {
        if (sau) openPathStep(st.levelId, st.lesson, sau.i);
        else { pathState = null; updatePathBar(); showResultsPractice(st.levelId, st.lesson); }
      },
      nghi: function () { pathState = null; updatePathBar(); showLessonHub(st.levelId, st.lesson); }
    });
    if (typeof sfxQueue === 'function') { try { sfxQueue('correct'); } catch (e) { /* bo qua */ } }
    phaoGiay();
  }
  function tuHienThapDen(khoa) {
    setTimeout(function () {
      var st = pathState;
      if (!st || !denMoi[khoa]) return;
      var step = pathStepsOf(st.lesson)[st.idx], sec = document.getElementById(step.section), dk = document.getElementById('authModal');
      if (st.lesson.fullPageUrl + '|' + step.key !== khoa || !sec || sec.hidden || (dk && dk.classList.contains('is-open'))) return;
      hienThapDen(true);
    }, 1800);
  }

  function renderLessonPath(levelId, lesson) {
    // Chua biet bai co phan Khoi dong khong -> kiem truoc roi moi ve (khoi nhay tu 8 buoc xuong 7)
    if (!(lesson.fullPageUrl in kdMap())) {
      var cho = $('#lessonPath');
      cho.hidden = false;
      cho.innerHTML = '<li class="lp-step"><p style="color:var(--color-gray-500);margin:8px 4px;">Đang tải lộ trình…</p></li>';
      if (document.getElementById('lpCando')) document.getElementById('lpCando').innerHTML = '';
      kiemKhoiDong(lesson).then(function () {
        if (!$('#lessonHub').hidden && currentHubLesson === lesson) renderLessonPath(levelId, lesson);
      });
      return;
    }
    var cur = pathCurrentIndex(lesson);
    var ps = pathStepsOf(lesson);
    var doneCount = ps.filter(function (s) { return pathStepDone(lesson, s); }).length;
    var pct = Math.round(doneCount / ps.length * 100);
    $('.hub-progress-label').textContent = cur >= ps.length ? 'Hoàn thành ' + ps.length + '/' + ps.length + ' bước 🎉' : 'Bước ' + (cur + 1) + '/' + ps.length;
    $('#hubProgressFill').style.width = pct + '%';
    $('#hubProgressPct').textContent = pct + '%';

    kiemBuocBoQua(levelId, lesson, function () {
      if (!$('#lessonHub').hidden && currentHubLesson === lesson) renderLessonPath(levelId, lesson);
    });

    var list = $('#lessonPath');
    list.hidden = false;
    // Dong "Hoc xong bai nay em se co the..." / "Gio em da co the..." ngay tren lo trinh
    var canDoEl = document.getElementById('lpCando');
    if (!canDoEl) {
      canDoEl = document.createElement('div');
      canDoEl.id = 'lpCando';
      list.parentNode.insertBefore(canDoEl, list);
    }
    if (window.MucTieuBaiUI) window.MucTieuBaiUI.veHub(canDoEl, lesson, { fallback: candoDongHtml(lesson, levelId), xong: baiDaXong(lesson) });
    else canDoEl.innerHTML = candoDongHtml(lesson, levelId);
    list.innerHTML = ps.map(function (s, i) {
      var done = pathStepDone(lesson, s);
      var skipped = pathStepSkipped(lesson, s);
      // + "On lai: <muc tieu>" khi em tu danh gia "Chua chac" muc tieu noi vao buoc nay (muc-tieu-bai-ui.js)
      var retry = (done ? '' : pathStepRetry(lesson, s)) || (!skipped && window.MucTieuBaiUI ? window.MucTieuBaiUI.onLaiBuoc(lesson, s.key) : '');
      var state = done ? 'is-done' + (skipped ? ' is-skipped' : '') + (retry ? ' is-retry' : '') : (i === cur ? 'is-current' : (i > cur ? 'is-later' : 'is-open')) + (retry ? ' is-retry' : '');
      var badge = skipped ? 'Bài này không có phần này — bỏ qua' : retry ? retry : done ? (buocQuaNhanh(lesson, s) ? '⚡ Qua nhanh' : '✓ Đã xong') : (i === cur ? 'Bắt đầu ở đây' : (i > cur ? 'Gợi ý: làm bước ' + (cur + 1) + ' trước' : ''));
      return '<li class="lp-step ' + state + '">' +
        '<button type="button" class="lp-btn" data-path-step="' + i + '">' +
          '<span class="lp-node" aria-hidden="true">' + (done ? '✓' : (i + 1)) + '</span>' +
          '<span class="lp-body">' +
            '<span class="lp-top"><b>' + s.title + '</b><span class="lp-min">' + s.min + "'</span></span>" +
            '<span class="lp-desc">' + s.desc + '</span>' +
            (badge ? '<span class="lp-badge">' + badge + '</span>' : '') +
          '</span>' +
          '<span class="lp-go" aria-hidden="true">' + (i === cur ? 'Học ngay →' : '→') + '</span>' +
        '</button></li>';
    }).join('');
    $all('[data-path-step]', list).forEach(function (btn) {
      btn.addEventListener('click', function () { openPathStep(levelId, lesson, parseInt(btn.getAttribute('data-path-step'), 10)); });
    });

    // Luyen them + che do giao vien + ket qua
    var extra = pathExtras(levelId, lesson).map(function (k) {
      var d = HUB_TAB_DEFS[k];
      return '<button type="button" class="lp-extra-btn" data-path-extra="' + k + '">' + uiIcon(k) + d.label + (isHubTileDone(lesson, k) ? ' ✓' : '') + '</button>';
    }).join('');
    var cta = $('#hubCtaWrap');
    cta.innerHTML =
      '<div class="lp-extra"><p class="lp-extra-title">Luyện thêm (không bắt buộc)</p><div class="lp-extra-row">' + extra + '</div></div>' +
      '<div class="lp-foot">' +
        '<button type="button" class="hub-cta" id="lpResults">' + uiIcon('trophy') + 'Xem kết quả cuối bài</button>' +
        '<a class="lp-teacher" href="' + lessonHref(lesson.fullPageUrl) + '" target="_blank" rel="noopener">' + uiIcon('teacher') + 'Chế độ giáo viên / trình chiếu (toàn bộ bài trên 1 trang)</a>' +
      '</div>';
    $('#lpResults').addEventListener('click', function () { showResultsPractice(levelId, lesson); });
    $all('[data-path-extra]', cta).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-path-extra');
        pathState = null;
        if (k === 'flash') showFlashcardPractice(levelId, lesson);
        else if (k === 'speak') showSpeakPractice(levelId, lesson);
        else if (k === 'writing') showWritingPractice(levelId, lesson);
        else if (k === 'retell') showRetellPractice(levelId, lesson);
        else if (k === 'synonym') showSynonymPractice(levelId, lesson);
        else if (k === 'listen') showListenPractice(levelId, lesson);
        else if (k === 'translate') showTranslatePractice(levelId, lesson);
        else if (k === 'workbook') showWorkbookPractice(levelId, lesson);
        // Ba phan nay nam o trang bai hoc day du — mo thang den dung the
        else if (HUB_TAB_DEFS[k]) window.location.href = lessonHref(lesson.fullPageUrl) + '#' + k;
      });
    });
    khiCo('QuaNhanh', function () { if (currentHubLesson === lesson) window.QuaNhanh.hub(levelId, lesson, list); }); // 🧠 Nho lai bai cu (qua-nhanh.js)
  }

  var pathState = null; // { levelId, lesson, idx }
  // Buoc Tu moi / Ngu phap xong nho "Qua nhanh" (6 cau, qua-nhanh.js) — chua hoc ky phan do
  function buocQuaNhanh(lesson, step) {
    var d = getLessonScores(lesson)[step.key];
    return !!(d && d.qua);
  }
  // Cau noi cho qua-nhanh.js: dung lai ham san co cua app (khong chep logic)
  window.QN_APP = {
    coLoTrinh: function (lesson) { return pathEnabled(lesson); },
    buocXong: function (lesson, key) {
      var s = pathStepsOf(lesson).filter(function (x) { return x.key === key; })[0];
      return s ? pathStepDone(lesson, s) : true;
    },
    raw: function (lesson) { return loadLessonRawData(lesson); },
    npt: function (levelId) { return ensureNptFiles(levelId).then(function () { return window.NGU_PHAP_TAB || {}; }); },
    diem: function (lesson) { return getLessonScores(lesson); },
    ghiDiem: function (lesson, key, d) { recordLessonScore(lesson, key, d); },
    ghiCauSai: function (c, src, lesson) { ghiCauSai(c, src, lesson); },
    tuSai: function (lesson, v) { try { srsEnroll(lesson, [v]); srsAnswer(v.zh, false); } catch (e) { /* bo qua */ } },
    noi: function (t) { vpSpeak(t); },
    sfx: function (k) { sfxQueue(k); },
    demCau: function () { demCauNgayHoc(); },
    nhieuKhac: function (pool, dung, n, khoa) { return nhieuKhac(pool, dung, n, khoa); },
    // Pinyin hien san: chi 5 bai dau HSK 1 / YCT (giong Kiem tra cuoi bai)
    coPy: function (levelId, lesson) { return /^(hsk1|hsk1v3|yct)$/.test(levelId || '') && Number(lesson.number) <= 5; },
    baiDang: function () { return currentHubLesson; },
    daXong: function (lesson) { return baiDaXong(lesson); },
    daHoc: function (lesson) { return baiDaHoc(lesson); },
    baiTruoc: function (levelId, lesson, n) {
      var so = Number(lesson.number);
      return ((APP_DATA.lessons && APP_DATA.lessons[levelId]) || []).filter(function (l) {
        var k = Number(l.number); return l !== lesson && k < so && k >= so - n && pathEnabled(l);
      }).sort(function (a, b) { return b.number - a.number; });
    },
    coTaiKhoan: function () { var a = readJSON(STORAGE_KEYS.auth, null); return !!(a && a.token); },
    tiep: function (levelId, lesson, key) {
      var st = pathState;
      if (st && st.lesson === lesson && pathStepsOf(lesson)[st.idx] && pathStepsOf(lesson)[st.idx].key === key && window.DenLong) hienThapDen(false);
      else { pathState = null; updatePathBar(); showLessonHub(levelId, lesson); }
    }
  };
  function openPathStep(levelId, lesson, idx) {
    if (!fqChoRoi()) return;
    pathState = { levelId: levelId, lesson: lesson, idx: idx };
    // Dong moi man khac truoc (vai man luyen tap khong tu dong man Khoi dong)
    $all('#main > .dash-section').forEach(function (s) { s.hidden = true; });
    pathStepsOf(lesson)[idx].open(levelId, lesson);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    updatePathBar();
  }

  // Moi khach tao tai khoan SAU KHI hoc xong 1 buoc (khong bat dang ky ngay khi vua vao web).
  // Toi da 1 lan / ngay; bam "Tao tai khoan" thi mo khung dang ky voi cap do dang hoc.
  var pbDoneLuc = {}; // "url|buoc" -> luc mo buoc ra da xong chua
  var NUDGE_KEY = 'hyv_signup_nudge'; // ngay (YYYY-MM-DD) lan cuoi da moi
  var dangKyTuBuoc = false; // dang ky tu loi moi nay -> giu nguyen bai dang hoc tren may
  function moiDangKySauBuoc(levelId, step) {
    var auth = readJSON(STORAGE_KEYS.auth, null);
    if (auth && auth.token) return;
    var hom = dateKey(new Date());
    if (readJSON(NUDGE_KEY, '') === hom) return;
    writeJSON(NUDGE_KEY, hom);
    var cu = $('#signupNudge');
    if (cu) cu.remove();
    var box = document.createElement('div');
    box.id = 'signupNudge';
    box.className = 'signup-nudge';
    box.setAttribute('role', 'status');
    box.innerHTML = '<button type="button" class="sn-close" data-sn-close aria-label="Đóng">✕</button>' +
      '<p class="sn-title">🎉 Xong bước “' + lbEsc(step.title) + '”!</p>' +
      '<p class="sn-text">Lưu bước vừa học và bắt đầu tích sao? Tạo tài khoản miễn phí để giữ tiến độ trên mọi thiết bị và có tên trên bảng xếp hạng.</p>' +
      '<div class="sn-actions"><button type="button" class="btn btn-primary" data-sn-go>Tạo tài khoản →</button>' +
      '<button type="button" class="btn btn-ghost" data-sn-later>Để sau</button></div>';
    document.body.appendChild(box);
    var tuDong = setTimeout(function () { box.remove(); }, 30000);
    box.addEventListener('click', function (e) {
      var t = e.target;
      if (t.closest('[data-sn-go]')) {
        clearTimeout(tuDong);
        box.remove();
        dangKyTuBuoc = true;
        openAuthModal('register', levelId);
      } else if (t.closest('[data-sn-close]') || t.closest('[data-sn-later]')) {
        clearTimeout(tuDong);
        box.remove();
      }
    });
  }

  // The "Viec can lam" o dau moi buoc (2026-12-24): em mo buoc ra la biet ngay can lam gi, lam den dau
  // thi xong, dang o buoc may — truoc day dieu kien xong chi nam o thanh duoi, tren dien thoai bi an.
  var NV_XONG_KHI = {
    warmup: 'làm hết các câu khởi động (sai không sao)',
    vocab: 'xem Danh sách từ, rồi làm xong một kiểu đố (Trung → Việt, Nghe → chọn từ…)',
    dialog: 'nghe ít nhất một nửa số đoạn và làm câu hỏi của 1 đoạn',
    grammar: 'xem ví dụ và làm phần luyện của các điểm ngữ pháp',
    speak: 'nói xong 3 câu (chạm 🎙️ rồi nói to)',
    writing: 'nộp 1 bài viết để được chấm và sửa lỗi',
    retell: 'ghi âm kể lại bài 1 lần',
    final: 'làm hết đề, đúng từ 70% là qua bài'
  };
  function nvXongKhi(lesson, step) {
    if (step.key === 'game') {
      var g = gameStepStatus(lesson);
      return 'làm ít nhất ' + g.can + ' dạng bài' + (g.canSgk ? ' (có Bài tập SGK)' : '') + ', tổng đúng từ 70%';
    }
    return NV_XONG_KHI[step.key] || 'làm hết phần này';
  }
  function boNhiemVu() { $all('.nv-buoc').forEach(function (x) { x.remove(); }); }
  function veNhiemVu(step, hien, done, sec) {
    if (!sec || !pathState) return;
    var the = sec.querySelector(':scope > .nv-buoc');
    $all('.nv-buoc').forEach(function (x) { if (x !== the) x.remove(); });
    if (!the) {
      the = document.createElement('div');
      the.className = 'nv-buoc';
      the.setAttribute('role', 'note');
      var dau = sec.querySelector(':scope > .vp-header');
      if (dau) dau.insertAdjacentElement('afterend', the); else sec.insertBefore(the, sec.firstChild);
    }
    var lesson = pathState.lesson, i = hien.indexOf(step), lai = pathStepRetry(lesson, step);
    the.classList.toggle('is-xong', !!done);
    the.innerHTML =
      '<div class="nv-dong1"><span class="nv-so">Bước ' + (i + 1) + '/' + hien.length + '</span>' +
        '<span class="nv-cham" aria-hidden="true">' + hien.map(function (s) {
          return '<i class="' + (pathStepDone(lesson, s) ? 'is-done' : '') + (s === step ? ' is-here' : '') + '"></i>';
        }).join('') + '</span>' +
        (step.min ? '<span class="nv-phut">~' + step.min + ' phút</span>' : '') + '</div>' +
      '<p class="nv-viec"><b>Việc cần làm:</b> ' + lbEsc(String(step.desc || '').replace(/\s*[—,]\s*(làm ít nhất|đúng từ).*$/, '')) + '</p>' +
      (done
        ? '<p class="nv-xong">✓ Em đã xong bước này — bấm <b>Tiếp tục</b> ở dưới để sang bước sau.</p>'
        : '<p class="nv-khi"><b>Xong bước khi:</b> ' + lbEsc(lai || nvXongKhi(lesson, step)) + '</p>');
  }

  // Danh dau buoc bai khong co noi dung (ngu phap / viet / ke lai) — goi ca tu lo trinh lan thanh buoc (mo thang bang link)
  function kiemBuocBoQua(levelId, lesson, xong) {
    // Bai khong co ngu phap: danh dau bo qua roi ve lai (chi kiem tra 1 lan / bai)
    var gKey = lesson.fullPageUrl + '|grammar';
    if (!(gKey in pathSkipped)) {
      pathSkipped[gKey] = false;
      ensureGrammarFile(levelId).then(function () { return loadLessonGrammar(lesson); }).then(function (points) {
        if (points && points.length) return;
        pathSkipped[gKey] = true;
        xong();
      }).catch(function () { /* ignore */ });
    }

    // HSK 5–6: bai chua co phan luyen viet / ke lai thi bo qua buoc do (chi kiem tra 1 lan / bai)
    if (laLoTrinhCaoCap(pathStepsOf(lesson))) {
      var vKey = lesson.fullPageUrl + '|writing', kKey = lesson.fullPageUrl + '|retell';
      if (!(kKey in pathSkipped)) {
        pathSkipped[vKey] = false;
        pathSkipped[kKey] = false;
        loadLessonRawData(lesson).then(function (data) {
          pathSkipped[vKey] = !data.writingData;
          pathSkipped[kKey] = !data.retellData;
          if (pathSkipped[vKey] || pathSkipped[kKey]) xong();
        }).catch(function () { /* ignore */ });
      }
    }
  }
  // Thanh duoi man hinh: "Buoc 3/7 · Hoi thoai" + nut "Tiep tuc →"
  function updatePathBar() {
    henVeBaiDau();
    boBuocCuoi();
    var bar = $('#pathBar');
    if (!bar) return;
    if (!pathState) { bar.hidden = true; document.body.classList.remove('has-path-bar'); boNhiemVu(); return; }
    var ps = pathStepsOf(pathState.lesson);
    var step = ps[pathState.idx];
    var sec = document.getElementById(step.section);
    if (!sec || sec.hidden) { bar.hidden = true; document.body.classList.remove('has-path-bar'); boNhiemVu(); return; }
    var done = pathStepDone(pathState.lesson, step);
    // Em VUA lam xong buoc nay (luc mo ra chua xong) -> khach thi moi tao tai khoan
    var khoaBuoc = pathState.lesson.fullPageUrl + '|' + step.key;
    if (!(khoaBuoc in pbDoneLuc)) pbDoneLuc[khoaBuoc] = done;
    else if (done && !pbDoneLuc[khoaBuoc]) {
      pbDoneLuc[khoaBuoc] = true;
      if (step.key !== 'final') { // kiem tra cuoi bai da co man ket qua + chung nhan rieng
        denMoi[khoaBuoc] = true;
        if (step.key === 'warmup' || step.key === 'vocab') tuHienThapDen(khoaBuoc);
      }
      moiDangKySauBuoc(pathState.levelId, step);
    }
    var pbLesson = pathState.lesson, pbLevel = pathState.levelId;
    kiemBuocBoQua(pathState.levelId, pbLesson, function () {
      if (pathState && pathState.lesson === pbLesson) updatePathBar();
      if (!$('#lessonHub').hidden && currentHubLesson === pbLesson) renderLessonPath(currentHubLevelId || pbLevel, pbLesson);
    });
    var last = pathState.idx === ps.length - 1;
    // Bo qua buoc bai khong co noi dung
    var hien = ps.filter(function (s) { return !pathStepSkipped(pathState.lesson, s); });
    var next = ps.filter(function (s, i) { return i > pathState.idx && hien.indexOf(s) >= 0; })[0] || null;
    bar.classList.toggle('den-moi', !!denMoi[khoaBuoc]);
    bar.classList.toggle('chua-xong', !done); // dang lam do: thanh thu nho, khong tranh cho voi nut cua bai
    bar.innerHTML =
      '<div class="pb-info">' +
        '<span class="pb-step"><span class="pb-dem">Bước ' + (hien.indexOf(step) + 1) + '/' + hien.length + ' · </span>' + step.title + (done ? ' <em>✓ đã xong</em>' : '') + '</span>' +
        '<span class="pb-track">' + hien.map(function (s) {
          return '<i class="' + (pathStepDone(pathState.lesson, s) ? 'is-done' : '') + (s === step ? ' is-here' : '') + '"></i>';
        }).join('') + '</span>' +
        (done ? '' : '<span class="pb-hint">' + (pathStepRetry(pathState.lesson, step) ||
          (step.key === 'final' ? 'Đúng từ 70% để qua bài' : step.key === 'game' ? 'Làm ít nhất 2 dạng' + (coBaiTapSgk(pathState.lesson) ? ' (bắt buộc có Bài tập SGK)' : '') + ', đúng từ 70% để được ✓' : last ? '' : 'Làm xong bước này để được đánh dấu ✓')) + '</span>') +
      '</div>' +
      '<div class="pb-actions">' +
        (window.HoiCo ? '<button type="button" class="pb-hoi" id="pbHoi" aria-label="Hỏi cô về bước này"><svg viewBox="0 0 24 24" aria-hidden="true" class="hc-ic"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.1-2.4 3.4"/><path d="M12 16.5h.01"/></svg><span class="pb-long">Hỏi cô</span></button>' : '') +
        '<button type="button" class="pb-map" id="pbMap">Lộ trình</button>' +
        '<button type="button" class="pb-next" id="pbNext">' + (next
          ? '<span class="pb-long">Tiếp tục: ' + next.title + ' →</span><span class="pb-short">' + (done ? 'Tiếp tục →' : 'Để sau ›') + '</span>'
          : 'Xem kết quả →') + '</button>' +
      '</div>';
    bar.hidden = false;
    document.body.classList.add('has-path-bar');
    veNhiemVu(step, hien, done, sec);
    $('#pbNext').addEventListener('click', function () {
      var st = pathState;
      if (!st) return;
      if (denMoi[st.lesson.fullPageUrl + '|' + pathStepsOf(st.lesson)[st.idx].key]) { hienThapDen(false); return; }
      if (next) openPathStep(st.levelId, st.lesson, pathStepsOf(st.lesson).indexOf(next));
      else { pathState = null; updatePathBar(); showResultsPractice(st.levelId, st.lesson); }
    });
    if ($('#pbHoi')) $('#pbHoi').addEventListener('click', function () {
      var st = pathState;
      if (st && window.HoiCo) window.HoiCo.mo({ bai: st.lesson.fullPageUrl, tenBai: (PRACTICE_LEVEL_LABEL[st.levelId] || st.levelId) + ' · Bài ' + st.lesson.number, buoc: pathStepsOf(st.lesson)[st.idx].title });
    });
    $('#pbMap').addEventListener('click', function () {
      var st = pathState;
      pathState = null;
      updatePathBar();
      if (st) showLessonHub(st.levelId, st.lesson);
    });
    if (CAP_TAB[pathState.levelId]) veBuocCuoi(bar, sec, done);
  }

  // Bai co hang tab buoc hoc (CAP_TAB): bo thanh den noi o day man hinh (che chu); thay bang khung sang
  // nam yen o cuoi noi dung buoc. Nut Tiep tuc bam ho nut cua thanh (an) nen giu nguyen moi xu ly cu.
  function boBuocCuoi() { var c = document.getElementById('buocCuoi'); if (c) c.remove(); }
  function veBuocCuoi(bar, sec, done) {
    bar.hidden = true;
    document.body.classList.remove('has-path-bar');
    var buoc = bar.querySelector('.pb-step'), goiY = bar.querySelector('.pb-hint'), tiep = bar.querySelector('#pbNext');
    var c = document.createElement('div');
    c.id = 'buocCuoi';
    c.className = 'buoc-cuoi' + (done ? ' is-xong' : '');
    c.innerHTML =
      '<div class="bc-chu">' +
        '<span class="bc-tt" aria-hidden="true">' + (done ? '✓' : ((/Bước (\d+)/.exec(buoc ? buoc.textContent : '') || [])[1] || '•')) + '</span>' +
        '<p><b>' + (done ? 'Em đã xong bước này' : 'Làm xong bước này để được đánh dấu ✓') + '</b>' +
        (goiY && goiY.textContent.trim() && !/^Làm xong/.test(goiY.textContent.trim()) && !done ? '<span>' + rsEsc(goiY.textContent.trim()) + '</span>' : '') + '</p>' +
      '</div>' +
      '<div class="bc-nut">' +
        '<button type="button" class="bc-tiep" data-bc="tiep">' + (tiep ? tiep.innerHTML : 'Tiếp tục →') + '</button>' +
      '</div>';
    c.addEventListener('click', function (e) {
      if (e.target.closest('[data-bc]') && tiep) tiep.click();
    });
    sec.appendChild(c);
  }
  // An/hien thanh khi hoc sinh chuyen man hinh (nut quay lai, menu...)
  (function watchPathBar() {
    var main = document.getElementById('main');
    if (!main || !window.MutationObserver) return;
    new MutationObserver(function () {
      // Man "Kiem tra cuoi bai" moi: cac ham show* cu khong biet de an no —
      // hoc sinh sang man khac (menu, trang chu...) thi tu an
      ['finalPractice', 'srsPractice', 'writingPractice', 'retellPractice', 'synonymPractice'].forEach(function (id) {
        var fq = document.getElementById(id);
        if (fq && !fq.hidden) {
          var others = $all('#main > .dash-section').filter(function (s) { return s !== fq && !s.hidden; });
          if (others.length) fq.hidden = true;
        }
      });
      // Roi man Luyen noi (Quay lai, sang buoc khac, menu...) -> tat micro dang nghe
      var sp = document.getElementById('speakPractice');
      if (lnApp && sp && sp.hidden) lnApp.stop();
      updatePathBar();
    }).observe(main, { attributes: true, attributeFilter: ['hidden'], subtree: true });
  })();

  /* ---------------- Kiem tra cuoi bai: ~30 cau tron → diem, sao, chung nhan ----------------
     Cau trac nghiem: dung thi tu sang cau sau; sai thi hien dap an + giai thich, cho hoc
     sinh bam "Tiep →" (hoac Enter). Cuoi de co 3-5 cau tu go: dien chu Han (fillData) va
     dich Viet → Trung (translateData, AI cham qua /api/ai/cham-cau; AI loi thi tu cham). */

  var fqState = null;
  // Dung tu 70% moi tinh la qua bai (buoc cuoi duoc danh dau xong). Ham nay con duoc
  // pathStepDone goi — de so 0.7 ngay trong ham (khong phu thuoc thu tu gan bien).
  function fqDat(f) {
    return !!(f && f.total > 0 && (Number(f.correct) || 0) >= Math.ceil(f.total * 0.7 - 1e-9));
  }

  /* Lam do bai kiem tra: luu sau moi cau (kho "bai dang lam do" rsSet/rsGet, phan 'final'),
     vao lai dung bai trong CUNG NGAY thi lam tiep; roi man khi dang lam thi hoi truoc. */
  var fqLan = 0;
  function fqDangLam() {
    var st = fqState, sec = document.getElementById('finalPractice');
    return !!(st && !st.daChoRoi && !st.laiSai && sec && !sec.hidden && st.items && st.log.length > 0 && st.log.length < st.items.length);
  }
  // true = duoc roi man kiem tra (khong dang lam, hoac em dong y thoat)
  function fqChoRoi() {
    if (!fqDangLam()) return true;
    var st = fqState;
    var ok = window.confirm('Em đang làm dở bài kiểm tra (xong ' + st.log.length + '/' + st.items.length + ' câu). ' +
      'Thoát bây giờ thì trong hôm nay vào lại em vẫn làm tiếp được từ câu đang dừng. Thoát?');
    if (ok) { fqLuu(); st.daChoRoi = true; }
    return ok;
  }
  function fqLuu() {
    var st = fqState;
    if (!st || !st.lesson || !st.items || st.laiSai) return; // lam lai cau sai: chi de luyen, khong luu thanh "bai dang lam do"
    if (st.log.length >= st.items.length) return; // xong de -> fqFinish xoa
    var items = st.items.map(function (it) {
      var o = {};
      Object.keys(it).forEach(function (k) { if (k !== 'lessonCu' && k !== '_xong' && k !== 'vocab' && k !== 't') o[k] = it[k]; });
      if (it.lessonCu && it.lessonCu.fullPageUrl) o.lessonCuUrl = it.lessonCu.fullPageUrl;
      if (it.vocab) o.vocab = { zh: it.vocab.zh, py: it.vocab.py, vn: it.vocab.vn, hv: it.vocab.hv || '' };
      if (it.t) o.t = { vi: it.t.vi, zh: it.t.zh, py: it.t.py || '', goiY: it.t.goiY || [], giai: it.t.giai || '' };
      return o;
    });
    rsSet('final', {
      d: dateKey(new Date()), score: st.score, items: items, pgb: pgbSnap('fq'), tuSai: st.tuSai || {},
      log: st.log.map(function (x) { return { n: x.n, i: st.items.indexOf(x.it), ok: x.ok, given: x.given }; })
    }, st.lesson);
  }
  // Bai luu hom nay con dung duoc -> dung lai fqState; khong thi null
  function fqKhoiPhuc(levelId, lesson) {
    var luu = rsGet('final', lesson);
    if (!luu) return null;
    if (luu.d !== dateKey(new Date()) || !Array.isArray(luu.items) || !luu.items.length || !Array.isArray(luu.log) ||
        !luu.log.length || luu.log.length >= luu.items.length) {
      rsClear('final', lesson);
      return null;
    }
    var items = luu.items.map(function (it) {
      var o = {};
      Object.keys(it).forEach(function (k) { o[k] = it[k]; });
      if (o.lessonCuUrl) { var inf = lessonByUrl(o.lessonCuUrl); if (inf) o.lessonCu = inf.lesson; delete o.lessonCuUrl; }
      return o;
    });
    var log = luu.log.map(function (x) { return { n: x.n, it: items[x.i], ok: !!x.ok, given: x.given || '' }; })
      .filter(function (x) { return x.it; });
    log.forEach(function (x) { x.it._xong = true; });
    return { lesson: lesson, levelId: levelId, items: items, pos: log.length, score: Number(luu.score) || 0, log: log,
      waiting: false, tuSai: luu.tuSai && typeof luu.tuSai === 'object' ? luu.tuSai : {}, pgb: luu.pgb };
  }

  function showFinalPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $all('#main > .dash-section').forEach(function (sec) { sec.hidden = sec.id !== 'finalPractice'; });
    var wrap = $('#fqContent');
    rsHideNotice('#fqContent');
    wrap.innerHTML = '<p style="color:var(--color-gray-500);">Đang chuẩn bị đề…</p>';
    fqState = null;
    var lan = ++fqLan;
    var cu0 = null;
    try { cu0 = fqKhoiPhuc(levelId, lesson); } catch (e) { cu0 = null; }
    if (cu0) {
      fqState = cu0;
      pgbLoad('fq', cu0.pgb, cu0.items.length);
      delete cu0.pgb;
      fqRender();
      rsNotice('#fqContent', 'Em đang làm dở bài kiểm tra này — làm tiếp từ câu <b>' + (cu0.pos + 1) + '/' + cu0.items.length + '</b>.', function () {
        rsClear('final', lesson);
        showFinalPractice(levelId, lesson);
      });
      return;
    }
    // On xoay oc: tu bai 3 tro di tron 3 cau cua cac bai truoc (tai loi -> bo qua, khong chan de)
    var cauCu = (Number(lesson.number) || 0) >= 3 ? oxTaiNhom(levelId, lesson) : Promise.resolve([]);
    Promise.all([loadLessonRawData(lesson), ensureGrammarFile(levelId), ensureNptFiles(levelId), cauCu]).then(function (res) {
      if (lan !== fqLan) return; // em da mo lai / roi man trong luc dang tai de
      var data = res[0];
      var cu = [];
      try { cu = oxChoKiemTra(res[3], 3); } catch (e) { cu = []; }
      fqState = { lesson: lesson, levelId: levelId, items: fqBuild(data, fqGrammarItems().concat(fqNptItems(lesson)), cu), pos: 0, score: 0, log: [], waiting: false, tuSai: {} };
      pgbInit('fq', fqState.items.length);
      fqRender();
    }).catch(function () {
      wrap.innerHTML = '<p style="color:var(--color-gray-500);">Không tải được nội dung bài học, thử lại sau.</p>';
    });
  }

  // Lay toi da 3 cau dien tu cua phan Ngu phap bai nay, tron lai thu tu phuong an
  function fqGrammarItems() {
    var flat;
    try { flat = grAllItems(); } catch (e) { return []; }
    return shuffle(flat.filter(function (q) {
      return (!q.type || q.type === 'mc') && Array.isArray(q.options) && typeof q.answer === 'number';
    })).slice(0, 3).map(function (q) {
      var order = shuffle(q.options.map(function (_, i) { return i; }));
      return {
        kind: 'Ngữ pháp',
        prompt: (q.context ? '<div class="gr-exercise-context">🗣️ ' + q.context + '</div>' : '') +
          '<div class="gr-exercise-sentence hanzi">' + (q.pre || '') + '<span class="blank">___</span>' + (q.post || '') + '</div>',
        opts: order.map(function (oi) { return q.options[oi]; }),
        ans: order.indexOf(q.answer),
        zhOpts: true,
        qText: (q.context ? q.context + ' — ' : '') + (q.pre || '') + '___' + (q.post || ''),
        exp: q.explanation || ''
      };
    });
  }

  // Cau ngu phap tu phan "Ngu phap chia theo diem" (NGU_PHAP_TAB): moi diem 2 cau chon
  // dien + 1 cau dung/sai — de bai kiem tra cham du tat ca diem ngu phap cua bai
  function fqNptItems(lesson) {
    var diem = window.NGU_PHAP_TAB && window.NGU_PHAP_TAB[lesson.fullPageUrl];
    if (!diem || !diem.length) return [];
    var out = [];
    diem.forEach(function (p) {
      var khoi = function (so) { return (p.bt || []).filter(function (b) { return String(b.so) === so; })[0]; };
      var b1 = khoi('1'), b2 = khoi('2');
      var dien = b1 ? b1.cau.filter(function (c) { return c.kieu === 'dien' && c.chon && c.chon.length > 1 && c.dap && c.dap.length === 1 && c.phan && c.phan.length === 2; }) : [];
      shuffle(dien).slice(0, 2).forEach(function (c) {
        var opts = shuffle(c.chon.slice());
        var ans = -1;
        opts.forEach(function (o, i) { if (ans < 0 && c.dap[0].indexOf(o) >= 0) ans = i; });
        if (ans < 0) return;
        out.push({ kind: 'Ngữ pháp',
          prompt: (c.goiY ? '<div class="gr-exercise-context">🗣️ ' + c.goiY + '</div>' : '') +
            '<div class="gr-exercise-sentence hanzi">' + c.phan[0] + '<span class="blank">___</span>' + c.phan[1] + '</div>',
          opts: opts, ans: ans, zhOpts: true,
          qText: (c.goiY ? c.goiY + ' — ' : '') + c.phan[0] + '___' + c.phan[1], exp: c.giai || '' });
      });
      var ds = b2 ? shuffle(b2.cau.filter(function (c) { return c.kieu === 'dungsai' && c.cau; }))[0] : null;
      if (ds) out.push({ kind: 'Ngữ pháp', prompt: '<div class="fq-q">Câu sau đúng hay sai?<br><span class="hanzi">' + ds.cau + '</span></div>',
        opts: ['Đúng', 'Sai'], ans: ds.dung ? 0 : 1, zhOpts: false,
        qText: 'Đúng hay sai: ' + ds.cau, exp: (ds.sua ? 'Sửa: ' + ds.sua + '. ' : '') + (ds.giai || '') });
    });
    return out;
  }

  // De kiem tra cuoi bai phu toan bai (khoang 30 cau):
  // tu vung 2 chieu · ngu phap · trac nghiem · chon tu / sua loi · dien tu · doc hieu bai khoa
  // + cuoi de 3-5 cau tu go (dien chu Han, dich Viet → Trung)
  var FQ_TOI_DA = 30;
  function fqBuild(data, gramItems, cuItems) {
    var cu = (cuItems || []).slice(0, 3); // cau "Ôn bài cũ" (ôn xoáy ốc) — luôn giữ trong đề
    var vocab = (data.vocabData || []).filter(function (v) { return v.zh && v.vn; });
    // Do dai de theo co bai (2026-12-24): bai 13 tu khong can 30 cau / 12 phut — bai nho 20 cau, vua 25, lon 30
    var toiDa = vocab.length <= 16 ? Math.min(FQ_TOI_DA, 20) : vocab.length <= 26 ? Math.min(FQ_TOI_DA, 25) : FQ_TOI_DA;
    var tuTheoZh = {};
    vocab.forEach(function (v) { if (!tuTheoZh[v.zh]) tuTheoZh[v.zh] = v; });
    var nhom = [];
    // Ngu phap: toi da 9 cau
    nhom.push(shuffle((gramItems || []).slice()).slice(0, 9));
    // Trac nghiem cua bai
    nhom.push(shuffle((data.mcData || []).slice()).slice(0, 5).map(function (q) {
      var gy = tachGoiY(q.q);
      return { kind: 'Trắc nghiệm', prompt: '<div class="fq-q hanzi">' + gy.q + '</div>' + (gy.hint ? '<div class="fq-py">' + hintBtnHtml(gy.hint) + '</div>' : ''), opts: q.opts.slice(), ans: q.ans, zhOpts: true,
        qText: gy.q, exp: giaiThichCua(q) };
    }));
    // Chon tu / sua loi sai
    var wordChoice = data.errorFixMode === 'wordchoice';
    nhom.push(shuffle((data.errorFixData || []).filter(function (q) { return q.opts && typeof q.ans === 'number'; })).slice(0, 5).map(function (q) {
      return {
        kind: wordChoice ? 'Chọn từ' : 'Sửa lỗi sai',
        prompt: wordChoice
          ? '<div class="fq-q hanzi">' + q.wrong + '</div>'
          : '<div class="fq-q">Câu sai: <span class="hanzi">' + q.wrong + '</span><br><small>Chọn câu đúng:</small></div>',
        opts: q.opts.slice(), ans: q.ans, zhOpts: true,
        qText: wordChoice ? q.wrong : 'Câu sai: ' + q.wrong, exp: giaiThichCua(q), vocab: wordChoice ? tuTheoZh[q.opts[q.ans]] : null
      };
    }));
    // Dien tu -> chon 1 trong 4 dap an cua cac cau dien khac
    var fills = (data.fillData || []).filter(function (f) { return f.ans; });
    var dsDien = fills.map(function (f) { return f.ans; }).filter(function (x, i, arr) { return arr.indexOf(x) === i; });
    var dienDaDung = [];
    nhom.push(dsDien.length >= 4 ? shuffle(fills.slice()).slice(0, 4).map(function (f) {
      dienDaDung.push(f);
      var opts = shuffle([f.ans].concat(shuffle(dsDien.filter(function (x) { return x !== f.ans; })).slice(0, 3)));
      return { kind: 'Điền từ', prompt: '<div class="fq-q hanzi">' + (f.pre || '') + '<span class="blank">___</span>' + (f.post || '') + '</div>' +
        (f.hint ? '<div class="fq-py">' + hintBtnHtml(f.hint) + '</div>' : ''), opts: opts, ans: opts.indexOf(f.ans), zhOpts: true,
        qText: (f.pre || '') + '___' + (f.post || ''), exp: giaiThichCua(f), vocab: tuTheoZh[f.ans] || null };
    }) : []);
    // Doc hieu bai khoa / hoi thoai
    var docHieu = [];
    (data.dialogData || []).forEach(function (sc) { (sc.preQuiz || []).forEach(function (q) { if (q.opts && typeof q.ans === 'number') docHieu.push(q); }); });
    nhom.push(shuffle(docHieu).slice(0, 4).map(function (q) {
      var soCap = /^(hsk1|hsk1v3|hsk2|hsk2v3|yct)$/.test(currentHubLevelId || '');
      return { kind: 'Đọc hiểu', prompt: '<div class="fq-q hanzi">' + q.q + '</div>' + (soCap && q.vn ? '<div class="fq-q-note">' + rsEsc(q.vn) + '</div>' : ''), opts: q.opts.slice(), ans: q.ans, zhOpts: true,
        qText: q.q, exp: giaiThichCua(q) };
    }));

    // Cau tu go o cuoi de: dich 1-2 cau (neu bai co translateData) + dien chu Han (uu tien
    // dap an ngan, khong trung cau dien da hoi o phan trac nghiem)
    var dichDs = (data.translateData || []).filter(function (t) { return t && t.vi && t.zh; })
      .slice().sort(function (a, b) { return a.zh.length - b.zh.length; });
    dichDs = dichDs.slice(0, Math.max(2, Math.ceil(dichDs.length * 0.6)));
    var soDich = Math.min(2, dichDs.length);
    var soGo = soDich ? 3 : 4;
    var conDien = fills.filter(function (f) { return dienDaDung.indexOf(f) < 0 && /[㐀-鿿]/.test(f.ans); });
    var ngan = conDien.filter(function (f) { return Array.from(f.ans).length <= 4; });
    var goDien = shuffle(ngan).concat(shuffle(conDien.filter(function (f) { return ngan.indexOf(f) < 0; }))).slice(0, soGo).map(function (f) {
      return { type: 'go', kind: 'Tự gõ chữ Hán',
        prompt: '<div class="fq-q-note">Gõ chữ Hán còn thiếu vào chỗ trống</div>' +
          '<div class="fq-q hanzi">' + (f.pre || '') + '<span class="blank">___</span>' + (f.post || '') + '</div>' +
          (f.hint ? '<div class="fq-py">' + f.hint + '</div>' : ''),
        dap: f.ans, ansText: f.ans, ansZh: true,
        qText: (f.pre || '') + '___' + (f.post || ''), exp: giaiThichCua(f), vocab: tuTheoZh[f.ans] || null };
    });
    var goDich = shuffle(dichDs).slice(0, soDich).map(function (t) {
      var goiY = Array.isArray(t.goiY) ? t.goiY.filter(Boolean) : [];
      return { type: 'dich', kind: 'Dịch câu',
        prompt: '<div class="fq-q-note">Dịch sang tiếng Trung (gõ chữ Hán)</div>' +
          '<div class="fq-q fq-vi">' + rsEsc(t.vi) + '</div>' +
          (goiY.length ? '<div class="fq-goiy">Gợi ý dùng: <span class="hanzi">' + goiY.map(rsEsc).join(' · ') + '</span></div>' : ''),
        t: t, ansText: t.zh, ansZh: true, qText: t.vi, exp: t.giai || '' };
    });
    var goTay = goDien.concat(goDich);

    var khac = nhom.reduce(function (n, g) { return n + g.length; }, 0) + cu.length;
    // Tu vung lap phan con lai (it nhat 6, toi da 16 tu), nua Trung -> Viet, nua Viet -> Trung
    var soTu = Math.min(vocab.length, 16, Math.max(6, toiDa - goTay.length - khac));
    // Pinyin giam dan: kiem tra cuoi bai chi cho xem pinyin o 5 bai dau HSK1/YCT — cac bai sau doc mat chu, tra loi xong moi hien
    var lv = currentHubLevelId, ls = currentHubLesson;
    var anPy = !(/^(hsk1|hsk1v3|yct)$/.test(lv || '') && ls && Number(ls.number) <= 5);
    var tv = shuffle(vocab).slice(0, soTu).map(function (v, i) {
      var opts = shuffle([v].concat(nhieuKhac(vocab, v, 3, ['zh', 'vn'])));
      return i % 2 === 0
        ? { kind: 'Từ vựng', prompt: '<div class="fq-zh hanzi">' + v.zh + '</div><div class="fq-py' + (anPy ? ' fq-py-an" hidden' : '"') + '>' + v.py + '</div>', speak: v.zh,
            opts: opts.map(function (o) { return o.vn; }), ans: opts.indexOf(v), zhOpts: false,
            qText: v.zh + (v.py ? ' (' + v.py + ')' : ''), vocab: v }
        : { kind: 'Từ vựng', prompt: '<div class="fq-q">Chọn chữ Hán có nghĩa: <b>' + v.vn + '</b></div>',
            opts: opts.map(function (o) { return o.zh; }), ans: opts.indexOf(v), zhOpts: true,
            qText: 'Chữ Hán có nghĩa: ' + v.vn, vocab: v };
    });
    var items = tv.concat.apply(tv, nhom);
    // Giu tong do dai nhu cu (~30 cau): phan trac nghiem nhuong cho cac cau tu go va cau on bai cu
    var chinh = shuffle(items).slice(0, Math.max(toiDa - goTay.length - cu.length, 10));
    cu.forEach(function (c) { chinh.splice(Math.floor(Math.random() * (chinh.length + 1)), 0, c); });
    return chinh.concat(goTay);
  }

  // Chu Han / dap an de so sanh: bo khoang trang, dau cau (Trung + Latin), doi so/chu full-width
  function fqNorm(s) {
    return String(s == null ? '' : s)
      .replace(/[！-～]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xFEE0); })
      .replace(/[\s　-〿.,!?;:'"()\[\]{}<>\-_~`…—–·•“”‘’「」『』《》〈〉【】]/g, '')
      .toLowerCase();
  }
  // Noi dung lay tu du lieu bai (co the co the HTML) -> chu thuong an toan de in lai
  function fqText(s) { return rsEsc(String(s == null ? '' : s).replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()); }

  function fqRender() {
    var st = fqState, wrap = $('#fqContent');
    if (!st) return;
    var total = st.items.length;
    if (st.pos >= total) { fqFinish(); return; }
    var it = st.items[st.pos];
    st.waiting = false;
    var body;
    if (it.type === 'go' || it.type === 'dich') {
      body = '<div class="fq-type">' +
        (it.type === 'dich'
          ? '<textarea class="fq-input hanzi" id="fqInput" rows="2" lang="zh" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ câu tiếng Trung…"></textarea>'
          : '<input type="text" class="fq-input hanzi" id="fqInput" lang="zh" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ chữ Hán…">') +
        '<p class="fq-type-msg" id="fqTypeMsg" hidden></p>' +
        '<div class="fq-type-actions" id="fqTypeActions">' +
          '<button type="button" class="btn btn-primary" id="fqCheck">' + (it.type === 'dich' ? 'Chấm câu' : 'Kiểm tra') + '</button>' +
          '<button type="button" class="btn btn-ghost" id="fqSkip">Không biết — xem đáp án</button>' +
        '</div></div>';
    } else {
      body = '<div class="vp-quiz-options">' + it.opts.map(function (o, i) {
        return '<button type="button" class="vp-option-btn' + (it.zhOpts ? ' hanzi' : '') + '" data-i="' + i + '">' + o + '</button>';
      }).join('') + '</div>';
    }
    wrap.innerHTML = pgbHtml('fq', total) +
      '<div class="vp-quiz-counter">' + (st.laiSai ? 'Làm lại câu sai · ' : '') + 'Câu ' + (st.pos + 1) + '/' + total + ' · ' + it.kind + '</div>' +
      '<div class="vp-quiz-card"><div class="vp-quiz-prompt">' + it.prompt +
        (it.speak ? '<button type="button" class="vp-speak-btn" data-speak="' + it.speak + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button>' : '') + '</div>' +
        body +
        '<div class="fq-fb" id="fqFb" aria-live="polite" hidden></div>' +
      '</div>';
    pgbPaint('fq');
    $all('[data-speak]', wrap).forEach(function (b) { b.addEventListener('click', function () { vpSpeak(b.getAttribute('data-speak')); }); });
    if (it.type === 'go' || it.type === 'dich') { fqBindTyped(st, it); return; }
    $all('.vp-option-btn', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (it._xong) return;
        var i = parseInt(btn.getAttribute('data-i'), 10);
        var ok = i === it.ans;
        $all('.vp-option-btn', wrap).forEach(function (b, j) {
          b.disabled = true;
          if (j === it.ans) b.classList.add('is-correct');
          else if (j === i) b.classList.add('is-wrong');
        });
        fqAnswer(it, ok, it.opts[i]);
      });
    });
  }

  function fqBindTyped(st, it) {
    var inp = $('#fqInput');
    var msg = $('#fqTypeMsg');
    function bao(t) { msg.textContent = t; msg.hidden = false; inp.focus(); }
    function khoa() {
      inp.disabled = true;
      var act = $('#fqTypeActions');
      if (act) act.hidden = true;
      msg.hidden = true;
    }
    function nop() {
      if (it._xong || inp.disabled) return;
      var v = inp.value.trim();
      if (!fqNorm(v)) { bao('Em gõ câu trả lời vào ô trước nhé.'); return; }
      if (!/[㐀-鿿]/.test(v)) { bao('Em hãy gõ bằng chữ Hán nhé (bật bộ gõ tiếng Trung).'); return; }
      if (it.type === 'go') { khoa(); fqAnswer(it, fqNorm(v) === fqNorm(it.dap), v); return; }
      khoa();
      if (fqNorm(v) === fqNorm(it.t.zh)) { fqAnswer(it, true, v, { html: '<p class="fq-fb-title">✓ Đúng như câu mẫu!</p>' }); return; }
      fqChamDich(st, it, v);
    }
    inp.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' || e.shiftKey || e.isComposing || e.keyCode === 229) return; // dang go bo go tieng Trung
      e.preventDefault();
      e.stopPropagation();
      nop();
    });
    $('#fqCheck').addEventListener('click', nop);
    $('#fqSkip').addEventListener('click', function () {
      if (it._xong) return;
      khoa();
      fqAnswer(it, false, inp.value.trim());
    });
    try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); }
  }

  // Cau dich: dung chung API cham cau cua phan Ngu phap (cung dang du lieu gui di)
  function fqChamDich(st, it, v) {
    var pos = st.pos, t = it.t;
    var fb = $('#fqFb');
    fb.className = 'fq-fb is-wait';
    fb.innerHTML = '<p class="fq-fb-title">AI đang chấm câu của em…</p>';
    fb.hidden = false;
    var h = { 'Content-Type': 'application/json' };
    var auth = readJSON(STORAGE_KEYS.auth, null);
    if (auth && auth.token) h.Authorization = 'Bearer ' + auth.token;
    fetch('/api/ai/cham-cau', {
      method: 'POST', headers: h,
      body: JSON.stringify({
        diem: 'Dịch câu tiếng Việt sang tiếng Trung (đúng ý câu gốc, dùng từ và ngữ pháp của bài)',
        cauTruc: Array.isArray(t.goiY) ? t.goiY : [],
        de: t.vi, goiY: 'Dịch đúng ý câu tiếng Việt: ' + t.vi, mau: t.zh, tuDo: false, tra: v
      })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) throw new Error(j.error || 'AI chấm bài đang bận.');
        return j;
      });
    }).then(function (j) {
      if (fqState !== st || st.pos !== pos || it._xong) return;
      var diem = Math.max(0, Math.min(10, Math.round(Number(j.diem) || 0)));
      var ok = diem >= 7;
      var loi = Array.isArray(j.loi) ? j.loi : [];
      fqAnswer(it, ok, v, { wait: true, html:
        '<p class="fq-fb-title">' + (ok ? '✓' : '✗') + ' AI chấm: <b>' + diem + '/10</b>' + (ok ? ' — đạt' : ' — chưa đạt (cần từ 7/10)') + '</p>' +
        (j.nhanXet ? '<p>' + rsEsc(j.nhanXet) + '</p>' : '') +
        (loi.length ? '<ul class="fq-ai-loi">' + loi.map(function (l) {
          return '<li><s class="hanzi">' + rsEsc(l.sai) + '</s> → <b class="hanzi">' + rsEsc(l.sua) + '</b>' + (l.giai ? ' — ' + rsEsc(l.giai) : '') + '</li>';
        }).join('') + '</ul>' : '') +
        (j.cauSua && fqNorm(j.cauSua) !== fqNorm(v) ? '<p>Câu của em sau khi sửa: <b class="hanzi">' + rsEsc(j.cauSua) + '</b></p>' : '') +
        fqMauHtml(t) });
    }).catch(function (e) {
      if (fqState !== st || st.pos !== pos || it._xong) return;
      var loiAi = (e && e.message) || 'AI chấm bài đang bận.';
      fb.className = 'fq-fb is-wait';
      fb.innerHTML = '<p class="fq-fb-title">Chưa chấm tự động được</p>' +
        '<p>' + rsEsc(loiAi) + '</p>' +
        '<p>Câu của em: <b class="hanzi">' + rsEsc(v) + '</b></p>' +
        fqMauHtml(t) +
        (it.exp ? '<p class="fq-fb-exp">💡 ' + fqText(it.exp) + '</p>' : '') +
        '<p>So với câu mẫu rồi tự chấm nhé:</p>' +
        '<div class="fq-self"><button type="button" class="btn btn-primary" id="fqSelfOk">✓ Em dịch đúng ý</button>' +
        '<button type="button" class="btn btn-ghost" id="fqSelfNo">✗ Em dịch chưa đúng</button></div>';
      $('#fqSelfOk').addEventListener('click', function () {
        fqAnswer(it, true, v, { wait: false, tuCham: true, html: '<p class="fq-fb-title">✓ Em tự chấm: đúng ý</p>' });
      });
      $('#fqSelfNo').addEventListener('click', function () {
        fqAnswer(it, false, v, { wait: false, html: '<p class="fq-fb-title">✗ Em tự chấm: chưa đúng — câu này nằm trong danh sách xem lại cuối bài</p>' });
      });
    });
  }

  function fqMauHtml(t) {
    return '<p class="fq-fb-ans">Câu mẫu: <b class="hanzi">' + rsEsc(t.zh) + '</b>' + (t.py ? '<br><small>' + rsEsc(t.py) + '</small>' : '') + '</p>';
  }

  // Tu vung lam sai -> ve hop 1 cua On tap ngat quang (on lai ngay mai)
  function fqTuSai(st, v, baiCu) {
    if (!v || !v.zh || st.tuSai[v.zh]) return;
    st.tuSai[v.zh] = 1;
    try {
      srsEnroll(baiCu || st.lesson, [v]); // tu chua co trong lich on thi them vao truoc (cau on bai cu -> ghi bai goc)
      srsAnswer(v.zh, false);
    } catch (e) { /* bo qua */ }
  }

  // Ghi ket qua 1 cau + hien phan hoi. opts.html thay noi dung mac dinh; opts.wait: cho bam "Tiep"
  // (mac dinh: sai thi cho, dung thi tu sang cau sau)
  function fqAnswer(it, ok, given, opts) {
    var st = fqState;
    if (!st || it._xong) return;
    it._xong = true;
    opts = opts || {};
    if (ok) st.score++;
    // Cau hoc sinh tu cham (khi AI loi) khong duoc cong sao — tranh tu cham "dung" lay sao
    var giuSao = window.hwStarAnswer;
    // Lam lai cau sai: khong cong sao (sao chi cho lan dau), cung khong tru sao nao
    var khongSao = opts.tuCham || st.laiSai;
    if (khongSao) window.hwStarAnswer = null;
    pgbRecord('fq', st.pos, ok);
    if (khongSao) window.hwStarAnswer = giuSao;
    st.log.push({ n: st.pos + 1, it: it, ok: ok, given: given == null ? '' : String(given) });
    try { fqLuu(); } catch (e) { /* bo qua */ }
    $all('#fqContent .fq-py-an').forEach(function (e) { e.hidden = false; });
    if (!ok && it.vocab && !st.laiSai) fqTuSai(st, it.vocab, it.lessonCu); // lan dau sai da dua vao lich on roi
    // Cau sai (khong phai cau tu vung — tu da vao lich on o tren; khong lay cau dich AI cham) -> "Cau em tung sai"
    if (!ok && !it.vocab && it.type !== 'dich' && !st.laiSai) {
      if (it.type === 'go') ghiCauSai({ k: 'go', html: it.prompt, dap: it.dap, why: it.exp, tl: given }, 'kt', it.lessonCu || st.lesson);
      else if (it.opts) ghiCauSai({ lenh: it.kind, html: it.prompt, opts: it.opts, dung: it.ans, why: it.exp, oz: it.zhOpts, speak: it.speak, tl: given }, 'kt', it.lessonCu || st.lesson);
    }
    // Cau on bai cu dung -> tin hieu "nho" cho tu do (sai da xu ly o fqTuSai)
    if (ok && it.lessonCu && it.vocab) srsSignal(it.vocab.zh, true);
    var wait = typeof opts.wait === 'boolean' ? opts.wait : !ok;
    var ansText = it.ansText != null ? it.ansText : it.opts[it.ans];
    var ansZh = it.ansZh != null ? it.ansZh : it.zhOpts;
    var html = opts.html != null ? opts.html : ok
      ? '<p class="fq-fb-title">✓ Đúng rồi!</p>'
      : '<p class="fq-fb-title">✗ Chưa đúng</p>' +
        (it.type ? '<p>Em viết: <span class="fq-fb-given hanzi">' + (given ? rsEsc(given) : '(bỏ trống)') + '</span></p>' : '') +
        '<p class="fq-fb-ans">Đáp án đúng: <b' + (ansZh ? ' class="hanzi"' : '') + '>' + fqText(ansText) + '</b></p>';
    if (wait && it.exp) html += '<p class="fq-fb-exp">💡 ' + fqText(it.exp) + '</p>';
    if (wait) html += '<div class="fq-fb-next"><button type="button" class="btn btn-primary" id="fqNext">Tiếp →</button><span class="fq-fb-key">hoặc nhấn Enter</span></div>';
    var fb = $('#fqFb');
    fb.className = 'fq-fb ' + (ok ? 'is-ok' : 'is-bad');
    fb.innerHTML = html;
    fb.hidden = false;
    if (wait) {
      st.waiting = true;
      st.waitAt = Date.now();
      var nut = $('#fqNext');
      nut.addEventListener('click', function () { fqNext(st); });
      // Doi phim Enter vua bam (o o go chu) xong han roi moi dua con tro vao nut
      setTimeout(function () { if (document.body.contains(nut)) nut.focus(); }, 0);
    } else {
      var pos = st.pos;
      setTimeout(function () {
        if (fqState === st && st.pos === pos && !st.waiting) { st.pos++; fqRender(); }
      }, ok ? 800 : 1400);
    }
  }

  function fqNext(st) {
    if (!st || fqState !== st || !st.waiting) return;
    if (Date.now() - (st.waitAt || 0) < 250) return; // chong bam dup / giu phim Enter
    st.waiting = false;
    st.pos++;
    fqRender();
    var wrap = $('#fqContent');
    if (wrap && wrap.getBoundingClientRect().top < 0) wrap.scrollIntoView({ block: 'start' });
  }

  // Enter = "Tiep →" khi dang cho sau cau sai (nut va o go tu xu ly Enter cua chung)
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' || e.repeat || e.isComposing || e.keyCode === 229) return;
    var st = fqState;
    if (!st || !st.waiting) return;
    var sec = document.getElementById('finalPractice');
    if (!sec || sec.hidden) return;
    var tag = e.target && e.target.tagName;
    if (tag === 'BUTTON' || tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'A' || tag === 'SELECT') return;
    e.preventDefault();
    fqNext(st);
  });

  // Bai tiep theo cung cap do (theo so bai)
  function fqBaiSau(levelId, lesson) {
    var lessons = (APP_DATA.lessons && APP_DATA.lessons[levelId]) || [];
    return lessons.filter(function (l) { return l.number > lesson.number; }).sort(function (a, b) { return a.number - b.number; })[0] || null;
  }

  // Ket qua bai kiem tra cuoi bai theo ky nang + nut luyen them phan yeu nhat
  var FQ_KY_NANG = [
    { id: 'tu', ten: 'Từ vựng', kinds: ['Từ vựng'], mo: showFlashcardPractice, nut: 'Ôn thẻ từ vựng' },
    { id: 'np', ten: 'Ngữ pháp', kinds: ['Ngữ pháp', 'Trắc nghiệm', 'Điền từ'], mo: showGrammarPractice, nut: 'Luyện lại ngữ pháp' },
    { id: 'doc', ten: 'Đọc hiểu', kinds: ['Đọc hiểu'], mo: showDialoguePractice, nut: 'Đọc lại hội thoại' },
    { id: 'chu', ten: 'Viết chữ Hán', kinds: ['Tự gõ chữ Hán'], mo: showVocabPractice, nut: 'Luyện lại từ mới' },
    { id: 'dich', ten: 'Dịch câu', kinds: ['Dịch câu'], mo: showTranslatePractice, nut: 'Luyện dịch câu' },
    { id: 'cu', ten: 'Bài cũ', kinds: ['Ôn bài cũ'], mo: null, nut: 'Ôn từ đến hạn' }
  ];
  function fqKyNang(st) {
    var kq = FQ_KY_NANG.map(function (k) {
      var cau = st.log.filter(function (x) { return k.kinds.indexOf(x.it.kind) >= 0; });
      return { k: k, dung: cau.filter(function (x) { return x.ok; }).length, tong: cau.length };
    }).filter(function (r) { return r.tong > 0; });
    var yeu = kq.filter(function (r) { return r.tong >= 2 && r.dung / r.tong < 0.7; })
      .sort(function (a, b) { return a.dung / a.tong - b.dung / b.tong; })[0] || null;
    return { kq: kq, yeu: yeu };
  }
  function fqKyNangHtml(kn, khongNut) { // khongNut: duoi 60% da co khung "Ôn lại" phia tren
    if (kn.kq.length < 2) return '';
    return '<div class="fq-kn"><h3>Kết quả theo kỹ năng</h3><ul class="fq-kn-list">' + kn.kq.map(function (r) {
      var p = Math.round(r.dung / r.tong * 100), muc = p >= 85 ? 'is-tot' : p >= 70 ? 'is-on' : 'is-yeu';
      return '<li class="fq-kn-row ' + muc + '"><span class="fq-kn-ten">' + r.k.ten + '</span>' +
        '<span class="fq-kn-bar" role="img" aria-label="' + r.k.ten + ' đúng ' + r.dung + ' trên ' + r.tong + ' câu"><span style="width:' + p + '%"></span></span>' +
        '<span class="fq-kn-so">' + r.dung + '/' + r.tong + '</span></li>';
    }).join('') + '</ul>' +
    (kn.yeu
      ? '<p class="fq-kn-goi">Phần cần ôn nhất: <b>' + kn.yeu.k.ten + '</b>.</p>' + (khongNut ? '' : '<button type="button" class="btn btn-primary fq-kn-nut" id="fqLuyenYeu">Luyện thêm phần yếu 5 phút: ' + kn.yeu.k.nut + '</button>')
      : '<p class="fq-kn-goi">Kỹ năng nào cũng đạt từ 70% trở lên. Giỏi lắm!</p>') +
    '</div>';
  }

  // Danh sach cau sai (dung cho ket qua kiem tra va ket qua "Lam lai cau sai")
  function fqSaiDs(sai) {
    return '<ol class="fq-wrong-list">' + sai.map(function (x) {
      var it = x.it;
      var ansText = it.ansText != null ? it.ansText : it.opts[it.ans];
      var ansZh = it.ansZh != null ? it.ansZh : it.zhOpts;
      return '<li class="fq-wrong-item">' +
        '<div class="fq-wrong-head"><span class="fq-wrong-kind">' + rsEsc(it.kind) + '</span><span>Câu ' + x.n + '</span></div>' +
        '<div class="fq-wrong-q">' + fqText(it.qText || it.prompt) + '</div>' +
        '<div class="fq-wrong-row"><span>Em trả lời</span><b class="fq-wrong-bad' + (it.type || ansZh ? ' hanzi' : '') + '">' + (x.given ? fqText(x.given) : '(bỏ trống)') + '</b></div>' +
        '<div class="fq-wrong-row"><span>Đáp án</span><b class="fq-wrong-good' + (ansZh ? ' hanzi' : '') + '">' + fqText(ansText) + '</b></div>' +
        (it.exp ? '<div class="fq-wrong-exp">💡 ' + fqText(it.exp) + '</div>' : '') +
      '</li>';
    }).join('') + '</ol>';
  }

  // Duoi 60% (2026-12-24): dua thang toi buoc can on, chon theo loai cau em sai (cau on bai cu khong tinh — thuoc bai khac)
  // Moi loai cau -> cac buoc co the on (lay buoc dau tien bai co; vd bai mo dau khong co Ngu phap thi on o Luyen tap)
  var FQ_ON_BUOC = { 'Từ vựng': ['vocab'], 'Tự gõ chữ Hán': ['vocab'], 'Ngữ pháp': ['grammar', 'game'], 'Trắc nghiệm': ['grammar', 'game'], 'Điền từ': ['grammar', 'game'],
    'Chọn từ': ['grammar', 'game'], 'Sửa lỗi sai': ['grammar', 'game'], 'Dịch câu': ['grammar', 'game'], 'Đọc hiểu': ['dialog'] };
  function fqBuocCanOn(st, sai) {
    var dem = {}, ps = pathStepsOf(st.lesson);
    var co = function (k) { return ps.some(function (s) { return s.key === k && !pathStepSkipped(st.lesson, s); }); };
    sai.forEach(function (x) {
      var k = !x.it.lessonCu && (FQ_ON_BUOC[x.it.kind] || []).filter(co)[0];
      if (k) dem[k] = (dem[k] || 0) + 1;
    });
    var ds = [];
    ps.forEach(function (s, i) { if (dem[s.key] && !pathStepSkipped(st.lesson, s)) ds.push({ i: i, step: s, n: dem[s.key] }); });
    return ds.sort(function (a, b) { return b.n - a.n || a.i - b.i; });
  }

  // Lam lai dung cac cau vua sai, ngay tai cho: khong ghi diem bai kiem tra, khong cong / tru sao, khong khoa gi
  function fqLamLaiSai(st) {
    var sai = st.log.filter(function (x) { return !x.ok; });
    if (!sai.length) return;
    fqLan++;
    var items = shuffle(sai.map(function (x) {
      var o = {};
      Object.keys(x.it).forEach(function (k) { if (k !== '_xong') o[k] = x.it[k]; });
      return o;
    }));
    fqState = { lesson: st.lesson, levelId: st.levelId, items: items, pos: 0, score: 0, log: [], waiting: false, tuSai: {}, laiSai: true };
    rsHideNotice('#fqContent');
    pgbInit('fq', items.length);
    fqRender();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function fqXongLaiSai(st) {
    var wrap = $('#fqContent'), total = st.items.length;
    var con = st.log.filter(function (x) { return !x.ok; });
    var canOn = con.length ? fqBuocCanOn(st, con) : [];
    wrap.innerHTML =
      '<div class="fq-result">' +
        '<p class="fq-eyebrow">Làm lại câu sai</p>' +
        '<div class="fq-score">' + st.score + '<span>/' + total + '</span></div>' +
        '<p class="fq-msg">' + (!con.length ? 'Em đã sửa đúng hết các câu sai 🎉' : 'Đã sửa được ' + st.score + ' câu, còn ' + con.length + ' câu cần xem lại.') + '</p>' +
        '<p class="fq-record">Phần này để luyện: điểm bài kiểm tra vẫn giữ kết quả tốt nhất của em, không trừ sao.' +
          (con.length ? '' : ' Giờ làm lại cả bài để qua bài nhé!') + '</p>' +
      '</div>' +
      (canOn.length
        ? '<div class="fq-on-lai"><h3>Xem lại bài rồi thử tiếp</h3><p>Những câu còn sai nằm ở các bước này:</p><div class="fq-on-lai-nut">' + canOn.map(function (x, j) {
            return '<button type="button" class="btn ' + (j ? 'btn-outline' : 'btn-primary') + '" data-fq-on="' + x.i + '">' + uiIcon(x.step.key) + 'Ôn ' + rsEsc(x.step.title) + ' <small>· ' + x.n + ' câu sai</small></button>';
          }).join('') + '</div></div>'
        : '') +
      '<div class="fq-actions">' +
        (con.length ? '<button type="button" class="btn ' + (canOn.length ? 'btn-outline' : 'btn-primary') + '" data-fq-lai-sai>↻ Làm lại ' + con.length + ' câu còn sai</button>' : '') +
        '<button type="button" class="btn ' + (con.length ? 'btn-ghost' : 'btn-primary') + '" id="fqRetry">↻ Làm lại cả bài kiểm tra</button>' +
        '<button type="button" class="btn btn-ghost" id="fqDone">Xem kết quả cả bài</button>' +
      '</div>' +
      (con.length ? '<div class="fq-wrong"><h3>Câu còn sai (' + con.length + ')</h3>' + fqSaiDs(con) + '</div>' : '');
    var lai = wrap.querySelector('[data-fq-lai-sai]');
    if (lai) lai.addEventListener('click', function () { fqLamLaiSai(st); });
    $all('[data-fq-on]', wrap).forEach(function (b) {
      b.addEventListener('click', function () { openPathStep(st.levelId, st.lesson, Number(b.getAttribute('data-fq-on'))); });
    });
    $('#fqRetry').addEventListener('click', function () { showFinalPractice(st.levelId, st.lesson); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    $('#fqDone').addEventListener('click', function () { pathState = null; updatePathBar(); showResultsPractice(st.levelId, st.lesson); });
  }

  function fqFinish() {
    var st = fqState, wrap = $('#fqContent');
    if (st.laiSai) { fqXongLaiSai(st); return; }
    var total = st.items.length;
    rsClear('final', st.lesson);
    rsHideNotice('#fqContent');
    var pct = total ? Math.round(st.score / total * 100) : 0;
    // Giu ket qua tot nhat (lam lai te hon khong lam mat bai da qua) — so theo ti le vi so cau co the doi
    var prevFinal = getLessonScores(st.lesson).final;
    var coCu = !!(prevFinal && prevFinal.total > 0);
    var prevPct = coCu ? Math.round((Number(prevFinal.correct) || 0) / prevFinal.total * 100) : null;
    var kyLucMoi = !coCu || st.score / total > (Number(prevFinal.correct) || 0) / prevFinal.total;
    if (!coCu || st.score / total >= (Number(prevFinal.correct) || 0) / prevFinal.total) recordLessonScore(st.lesson, 'final', { correct: st.score, total: total });
    var pass = fqDat({ correct: st.score, total: total });
    var datTruoc = fqDat(prevFinal);
    var auth = readJSON(STORAGE_KEYS.auth, null);
    var name = auth && auth.user && auth.user.name ? auth.user.name : 'Học viên Hi Hán';
    var d = new Date();
    var dateTxt = String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear();
    var lvl = PRACTICE_LEVEL_LABEL[st.levelId] || st.levelId;
    var next = fqBaiSau(st.levelId, st.lesson);

    var kyLuc = !coCu
      ? 'Lần đầu làm: <b>' + pct + '%</b> — đây là kỷ lục đầu tiên của em'
      : kyLucMoi
        ? 'Kỷ lục cũ ' + prevPct + '% → mới <b>' + pct + '%</b> 🎉'
        : 'Kỷ lục cũ ' + prevPct + '% → lần này <b>' + pct + '%</b>';
    // Bang tin (/bang-tin?chia=qua:<bai>): khoe qua bai — may chu tu kiem diem that (part_done 'final' >= 70%)
    var chiaBt = auth && auth.token && st.lesson && st.lesson.fullPageUrl ? '<p class="fq-chia"><a class="btn btn-outline" href="/bang-tin?chia=' + encodeURIComponent('qua:' + String(st.lesson.fullPageUrl).replace(/^\/lessons\/|\.html$/g, '')) + '">📣 Chia sẻ lên Bảng tin</a></p>' : '';
    var trangThai = pass ? '<p class="fq-pass is-ok">✓ Đạt từ 70% — đã qua bài này</p>' + chiaBt
      : datTruoc ? '<p class="fq-pass is-ok">✓ Bài này em đã qua từ trước (kỷ lục ' + prevPct + '%)</p>' + chiaBt
      : '<p class="fq-pass is-bad">Chưa đạt 70% — làm lại để qua bài</p>';

    var sai = st.log.filter(function (x) { return !x.ok; });
    var kyNang = fqKyNang(st);
    var soTuOn = Object.keys(st.tuSai).length;
    var saiHtml = sai.length
      ? '<div class="fq-wrong"><h3>Các câu làm sai (' + sai.length + ')</h3>' + fqSaiDs(sai) +
        (soTuOn ? '<p class="fq-wrong-srs">' + soTuOn + ' từ vựng làm sai đã được đưa vào <b>Ôn tập</b> ngày mai.</p>' : '') +
        '<div class="fq-actions fq-lai-sai-cuoi"><button type="button" class="btn btn-outline" data-fq-lai-sai>↻ Làm lại ' + sai.length + ' câu sai ngay</button></div>' +
      '</div>'
      : '<div class="fq-wrong is-clean"><p>Không sai câu nào — tuyệt vời! 🎉</p></div>';
    // Duoi 60%: on dung buoc em sai nhieu, roi lam lai cau sai (khong tru sao, khong khoa bai)
    var duoi60 = pct < 60 && sai.length > 0, canOn = duoi60 ? fqBuocCanOn(st, sai) : [];
    var onLaiHtml = duoi60
      ? '<div class="fq-on-lai"><h3>Ôn lại phần em sai nhiều rồi làm tiếp</h3>' +
        '<p>Em đúng ' + pct + '% — chưa tới 60%. Không sao cả: xem lại ' + (canOn.length ? 'các bước dưới đây' : 'các câu sai bên dưới') + ', rồi làm lại đúng những câu vừa sai. Không bị trừ sao, bài không bị khóa.</p>' +
        '<div class="fq-on-lai-nut">' + canOn.map(function (x, j) {
          return '<button type="button" class="btn ' + (j ? 'btn-outline' : 'btn-primary') + '" data-fq-on="' + x.i + '">' + uiIcon(x.step.key) + 'Ôn ' + rsEsc(x.step.title) + ' <small>· ' + x.n + ' câu sai</small></button>';
        }).join('') +
        '<button type="button" class="btn ' + (canOn.length ? 'btn-ghost' : 'btn-primary') + '" data-fq-lai-sai>↻ Làm lại ' + sai.length + ' câu sai</button></div></div>'
      : '';

    var nutBaiSau = next ? '<button type="button" class="btn ' + (pass || datTruoc ? 'btn-primary' : 'btn-ghost') + '" id="fqNextLesson">Học bài ' + next.number + ' →</button>' : '';
    wrap.innerHTML =
      '<div class="fq-result">' +
        '<div class="fq-score">' + st.score + '<span>/' + total + '</span></div>' +
        '<p class="fq-msg">' + (st.score === total ? 'Xuất sắc! Đúng tất cả 🎉' : pass ? 'Rất tốt! Em đã nắm được bài này.' : 'Cần ôn thêm một chút — làm lại để nhận chứng nhận nhé!') + '</p>' +
        '<p class="fq-record">' + kyLuc + '</p>' +
        trangThai +
        '<p class="fq-stars">Mỗi câu đúng lần đầu được +1 ⭐</p>' +
      '</div>' +
      onLaiHtml +
      fqKyNangHtml(kyNang, duoi60) +
      '<div class="fq-actions">' +
        (pass || datTruoc ? nutBaiSau : '') +
        '<button type="button" class="btn ' + (pass || datTruoc || duoi60 ? 'btn-ghost' : 'btn-primary') + '" id="fqRetry">↻ Làm lại cả bài</button>' +
        (pass || datTruoc ? '' : nutBaiSau) +
        '<button type="button" class="btn btn-ghost" id="fqToList">Về danh sách bài</button>' +
      '</div>' +
      saiHtml +
      (pass
        ? '<div class="cert" id="fqCert">' +
            '<div class="cert-seal">喜汉</div>' +
            '<p class="cert-eyebrow">Chứng nhận hoàn thành</p>' +
            '<p class="cert-name">' + idiomEsc(name) + '</p>' +
            '<p class="cert-text">đã hoàn thành <b>Bài ' + st.lesson.number + ': ' + idiomEsc(st.lesson.titleHanzi || '') + '</b><br>' + idiomEsc(lvl) + ' · đạt <b>' + st.score + '/' + total + '</b> điểm</p>' +
            '<div class="cert-foot"><span>Ngày ' + dateTxt + '</span><span>Cô Hoàng Thùy · Hi Hán 喜汉</span></div>' +
          '</div>'
        : '') +
      '<div class="fq-actions">' +
        (pass && window.ChiaSe ? '<button type="button" class="btn btn-primary" id="fqShare">Chia sẻ thành tích</button>' : '') +
        (pass ? '<button type="button" class="btn btn-ghost" id="fqPrint">🖨️ In / lưu chứng nhận</button>' : '') +
        '<button type="button" class="btn btn-ghost" id="fqDone">Xem kết quả cả bài</button>' +
      '</div>';
    $('#fqRetry').addEventListener('click', function () { showFinalPractice(st.levelId, st.lesson); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    $all('[data-fq-lai-sai]', wrap).forEach(function (b) { b.addEventListener('click', function () { fqLamLaiSai(st); }); });
    $all('[data-fq-on]', wrap).forEach(function (b) {
      b.addEventListener('click', function () { openPathStep(st.levelId, st.lesson, Number(b.getAttribute('data-fq-on'))); });
    });
    if (kyNang.yeu && $('#fqLuyenYeu')) $('#fqLuyenYeu').addEventListener('click', function () {
      var k = kyNang.yeu.k;
      if (k.mo) k.mo(st.levelId, st.lesson); else showSrsPractice();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    if (next) $('#fqNextLesson').addEventListener('click', function () {
      pathState = null;
      updatePathBar();
      showLessonHub(st.levelId, next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    $('#fqToList').addEventListener('click', function () {
      pathState = null;
      updatePathBar();
      selectLevel(st.levelId);
    });
    if (pass && window.ChiaSe) $('#fqShare').addEventListener('click', function () {
      window.ChiaSe.thanhTich({
        nut: this, ten: name, nhan: 'CHỨNG NHẬN HOÀN THÀNH BÀI HỌC',
        dong1: 'đã hoàn thành ' + lvl + ' · Bài ' + st.lesson.number, dong2: st.lesson.titleHanzi || '',
        dong3: 'Đạt ' + st.score + '/' + total + ' điểm', ngay: dateTxt,
        loi: 'Mình vừa qua Bài ' + st.lesson.number + ' ' + lvl + ' (' + st.score + '/' + total + ' điểm) trên Hi Hán 喜汉!'
      });
    });
    if (pass) $('#fqPrint').addEventListener('click', function () {
      document.body.classList.add('print-cert');
      window.print();
      setTimeout(function () { document.body.classList.remove('print-cert'); }, 500);
    });
    $('#fqDone').addEventListener('click', function () { pathState = null; updatePathBar(); showResultsPractice(st.levelId, st.lesson); });
    // Qua bai: "Em tu danh gia" tung muc tieu giao tiep (khung rieng #mtTuDanhGia, muc-tieu-bai-ui.js)
    if ((pass || datTruoc) && window.MucTieuBaiUI) window.MucTieuBaiUI.tuDanhGia(wrap, st.lesson);
  }

  /* ---------------- Warmup (khoi dong: noi hinh anh voi chu Han) ---------------- */

  var wpItems = [];
  var wpSel = null;
  var wpDone = null;

  function showWarmupPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = false;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#wpContent').innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';
    kdpMo(lesson); // 1 phut phat am tu tu vung cua bai, truoc phan ghep tranh

    rsHideNotice('#wpContent');
    // Bai co trucQuanData: 看图配对 (anh mon an + the ten mon + the vi) thay khoi ghep tranh cu.
    // Diem ghi y nhu cu: recordLessonScore(..., 'warmup', {correct, total}).
    loadLessonRawData(lesson).then(function (d) {
      var tq = d && d.trucQuanData;
      if (!(tq && tq.khoiDong && tq.khoiDong.mon && tq.khoiDong.mon.length)) return false;
      return napTrucQuan().then(function (ok) {
        if (!ok || currentHubLesson !== lesson) return ok;
        $('#wpSubtitle').textContent = window.TrucQuan.moTa ? window.TrucQuan.moTa(tq, true) : '看图配对 · ' + tq.khoiDong.mon.length + ' món — ghép tên món và vị';
        window.TrucQuan.khoiDong($('#wpContent'), tq, {
          doc: vpSpeak,
          nguon: true,
          ghi: function (dung, tong) { recordLessonScore(lesson, 'warmup', { correct: dung, total: tong }); }
        });
        return true;
      });
    }).catch(function () { return false; }).then(function (daVe) {
      if (daVe || currentHubLesson !== lesson) return;
      khoiDongCu(levelId, lesson);
    });

    $('#warmupPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Nap truc-quan.css + truc-quan.js (?v= rieng tung file qua window.__assetUrl)
  var tqAppNapP = null;
  function napTrucQuan() {
    var coCss = !!document.querySelector('link[href*="/css/truc-quan.css"]');
    if (window.TrucQuan && coCss) return Promise.resolve(true);
    if (!tqAppNapP) {
      tqAppNapP = Promise.all([
        coCss ? null : new Promise(function (xong) {
          var l = document.createElement('link');
          l.rel = 'stylesheet';
          l.href = window.__assetUrl('/css/truc-quan.css');
          l.onload = xong;
          l.onerror = function () { l.remove(); xong(); };
          document.head.appendChild(l);
        }),
        window.TrucQuan ? null : napScript('/js/truc-quan.js')
      ]).then(function () { tqAppNapP = null; return !!window.TrucQuan; });
    }
    return tqAppNapP;
  }

  function khoiDongCu(levelId, lesson) {
    loadLessonWarmup(lesson).then(function (data) {
      wpItems = data || [];
      wpSel = null;
      wpDone = new Set();
      $('#wpSubtitle').textContent = wpItems.length
        ? wpItems.length + ' cặp hình ảnh - chữ Hán để ghép'
        : 'Bài học này chưa có phần khởi động';
      if (wpItems.length) pgbInit('wpq', wpItems.length);
      var saved = wpItems.length ? rsGet('warmup') : null;
      var letters = wpItems.map(function (w) { return w.letter; }).sort().join('|');
      if (saved && saved.cards && saved.cards.slice().sort().join('|') === letters &&
          saved.opts && saved.opts.slice().sort().join('|') === letters && saved.done && saved.done.length) {
        renderWarmupPractice(saved);
        rsNotice('#wpContent', 'Đã khôi phục bài làm dở: ghép đúng <b>' + saved.done.length + '/' + wpItems.length + '</b> cặp.', function () {
          rsClear('warmup');
          showWarmupPractice(levelId, lesson);
        });
      } else {
        renderWarmupPractice();
      }
    }).catch(function () {
      $('#wpContent').innerHTML = '<p style="color:var(--color-gray-500);">Không tải được nội dung khởi động của bài này.</p>';
    });
  }

  var wpOrder = { cards: [], opts: [] };

  function wpByLetters(letters) {
    return letters.map(function (l) { return wpItems.filter(function (w) { return w.letter === l; })[0]; });
  }

  function wpSave() {
    var done = wpItems.filter(function (w) { return wpDone.has(w.letter); }).map(function (w) { return w.letter; });
    if (!done.length || done.length === wpItems.length) { rsClear('warmup'); return; }
    rsSet('warmup', { cards: wpOrder.cards, opts: wpOrder.opts, done: done });
  }

  // Tranh 3D (bo Fluent Emoji cua Microsoft, MIT — public/images/wu, ten file = ma Unicode bo FE0F)
  // thay cho emoji cua he dieu hanh (tren Windows trong cung, "nhu robot"). Thieu tranh -> giu emoji.
  function wuMaEmoji(e) {
    return Array.from(e).map(function (c) { return c.codePointAt(0).toString(16); }).filter(function (h) { return h !== 'fe0f'; }).join('-');
  }
  function wuTachEmoji(str) {
    str = String(str || '').trim();
    if (window.Intl && Intl.Segmenter) {
      return Array.from(new Intl.Segmenter('vi', { granularity: 'grapheme' }).segment(str)).map(function (x) { return x.segment; }).filter(function (x) { return x.trim(); });
    }
    return [str];
  }
  function wuTranh(str) {
    // Giao trinh HSK 3.0 moi (HSK 4): anh lay tu sach — img la duong dan /images/...
    if (/^\//.test(String(str || ''))) return '<img class="wu-tranh wu-anh-sach" src="' + str + '" alt="" loading="lazy" draggable="false">';
    return wuTachEmoji(str).map(function (e) {
      return '<img class="wu-tranh" src="/images/wu/' + wuMaEmoji(e) + '.png" alt="" loading="lazy" draggable="false" data-emoji="' + e + '">';
    }).join('');
  }
  // Bai khoa co anh nhan vat (scene.nguoi[sp] = { ten, anh }, anh cat tu sach) -> mat nhan vat thay chu A/B/C/D
  function nvCua(scene, sp) { var n = scene && scene.nguoi; return n && n[sp] ? n[sp] : null; }
  function nvAvatar(scene, sp) {
    var n = nvCua(scene, sp);
    return n && n.anh ? '<img class="nv-anh" src="' + n.anh + '" alt="' + spEsc(n.ten || '') + '" draggable="false">'
      : n && n.ten ? ('ABCD'.charAt(sp) || 'A')
      : '<img class="nv-anh nv-thu" src="/images/game/lop-team-' + NV_THU[sp % 4][0] + '.svg" alt="' + NV_THU[sp % 4][1] + '" draggable="false">';
  }
  var NV_THU = [['gau-truc', 'Gấu Trúc'], ['cao', 'Cáo'], ['ho', 'Hổ'], ['ca-heo', 'Cá Heo']];
  function vaiTen(scene, sp) { var n = nvCua(scene, sp); return n && n.ten ? n.ten : NV_THU[sp % 4][1]; }
  function wuGanLoiTranh(box) {
    $all('img.wu-tranh', box).forEach(function (im) {
      im.addEventListener('error', function () {
        var sp = document.createElement('span');
        sp.textContent = im.getAttribute('data-emoji') || '';
        im.replaceWith(sp);
      }, { once: true });
    });
  }

  function renderWarmupPractice(saved) {
    var wrap = $('#wpContent');
    if (!wpItems.length) {
      wrap.innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có phần khởi động.</p>';
      return;
    }
    var shuffledCards = saved ? wpByLetters(saved.cards) : shuffle(wpItems.slice());
    var shuffledOpts = saved ? wpByLetters(saved.opts) : shuffle(wpItems.slice());
    wpOrder = {
      cards: shuffledCards.map(function (w) { return w.letter; }),
      opts: shuffledOpts.map(function (w) { return w.letter; })
    };
    wrap.innerHTML =
      pgbHtml('wpq', wpItems.length) +
      '<div class="wu-grid" id="wpGrid">' +
        shuffledCards.map(function (w) {
          var media = /^\//.test(w.img)
            ? '<div class="wu-photo"><img src="' + w.img + '" alt="" loading="lazy"></div>'
            : '<div class="wu-emoji">' + wuTranh(w.img) + '</div>';
          return '<div class="wu-card" id="wpc_' + w.letter + '" data-letter="' + w.letter + '">' +
            media + '<div class="wu-label">（ ？ ）</div></div>';
        }).join('') +
      '</div>' +
      '<div style="margin:var(--space-4) 0 var(--space-2);font-weight:600;color:var(--color-gray-600);font-size:0.9rem;">Các từ để nối:</div>' +
      '<div class="wu-options" id="wpOpts">' +
        shuffledOpts.map(function (w) {
          return '<button type="button" class="wu-opt" id="wpopt_' + w.letter + '" data-letter="' + w.letter + '">' + w.letter + '. ' + w.label + '</button>';
        }).join('') +
      '</div>' +
      '<div style="min-height:24px;font-size:0.9rem;margin-top:var(--space-3);" id="wpFb"></div>';
    pgbPaint('wpq');
    wuGanLoiTranh(wrap);

    $all('.wu-card', wrap).forEach(function (card) {
      card.addEventListener('click', function () { wpSelectCard(card.dataset.letter, card); });
    });
    $all('.wu-opt', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () { wpSelectOpt(btn.dataset.letter); });
    });

    if (saved) {
      rsQuiet(function () {
        saved.done.forEach(function (letter) {
          var card = document.getElementById('wpc_' + letter);
          if (!card || wpDone.has(letter)) return;
          wpSelectCard(letter, card);
          wpSelectOpt(letter);
        });
      });
      $('#wpFb').innerHTML = '';
    }
  }

  function wpSelectCard(letter, el) {
    if (wpDone.has(letter)) return;
    $all('.wu-card', $('#wpContent')).forEach(function (c) {
      if (!c.classList.contains('matched')) c.classList.remove('is-sel');
    });
    wpSel = letter;
    el.classList.add('is-sel');
    $('#wpFb').innerHTML = '<span style="color:var(--color-blue-600);">← Bây giờ chọn đáp án chữ!</span>';
  }

  function wpSelectOpt(letter) {
    var fb = $('#wpFb');
    if (!wpSel) { fb.innerHTML = '<span style="color:var(--color-gold-500);">Hãy chọn hình ảnh trước!</span>'; return; }
    if (wpDone.has('O' + letter)) return;
    var correct = wpSel === letter;
    var idx = wpItems.findIndex(function (w) { return w.letter === wpSel; });
    var cardEl = document.getElementById('wpc_' + wpSel);
    var optEl = document.getElementById('wpopt_' + letter);
    var w = wpItems[idx];
    if (correct) {
      cardEl.classList.add('matched');
      cardEl.classList.remove('is-sel');
      cardEl.querySelector('.wu-label').innerHTML = '<strong>' + w.label + '</strong><br><span class="wu-py">' + w.py + '</span>';
      optEl.classList.add('is-correct');
      optEl.disabled = true;
      wpDone.add(wpSel); wpDone.add('O' + letter);
      pgbRecord('wpq', idx, true);
      wpSel = null;
      fb.innerHTML = '<span style="color:var(--color-green-600);">✓ Đúng rồi!</span>';
      if (wpDone.size === wpItems.length * 2) {
        fb.innerHTML = '<span style="color:var(--color-red-600);font-weight:700;">🎉 Hoàn thành! Em đã ghép đúng tất cả!</span>';
        recordLessonScore(currentHubLesson, 'warmup', { correct: wpItems.length, total: wpItems.length });
      }
      wpSave();
    } else {
      optEl.classList.add('is-wrong');
      fb.innerHTML = '<span style="color:var(--color-red-600);">✗ Chưa đúng, thử lại!</span>';
      setTimeout(function () { optEl.classList.remove('is-wrong'); }, 600);
    }
  }

  /* ---------------- Khoi dong phat am 1 phut (truoc phan ghep tranh) ----------------
     Sinh ~5 cau tu chinh tu vung cua bai:
       · nghe chon thanh dieu cua mot am tiet,
       · phan biet cap am hoc sinh Viet hay nham (zh/z, ch/c, sh/s, r/l, an/ang,
         en/eng, in/ing, ü/u): may doc tu THAT cua bai, hoc sinh chon pinyin dung
         giua pinyin that va pinyin "gan giong" (dap an nhieu khong bao gio duoc doc),
       · bien dieu (3+3, 不, 一) neu bai co tu kieu 你好 / 不是 / 一起.
     Doc bang giong may (vpSpeak, giong phan tu vung). Khong luu gi len may chu —
     chi nho tren trinh duyet la bai nay da luyen, lan sau thu gon lai cho nhanh. */
  var KDP_KEY = 'hyv_kd_phatam';
  var KDP_SO_CAU = 5;
  var kdp = null; // { lesson, items, pos, ok, daTL }

  var KDP_THANH = [
    null,
    { ky: 'ā', ta: 'cao và giữ đều, không lên không xuống (cao hơn thanh ngang tiếng Việt)' },
    { ky: 'á', ta: 'đi lên từ giữa lên cao, gần dấu sắc' },
    { ky: 'ǎ', ta: 'xuống thấp rồi mới lên, gần dấu hỏi (đứng trước thanh khác thì chỉ xuống thấp)' },
    { ky: 'à', ta: 'rơi mạnh từ cao xuống thấp, dứt khoát — đừng kéo dài như dấu huyền' }
  ];
  // Cap am hoc sinh Viet hay nham: k = 'dau' (thanh mau) / 'cuoi' (van mau)
  var KDP_CAP = [
    { k: 'dau', x: 'zh', y: 'z', ten: 'zh hay z?', meo: '<b>zh</b>: cong đầu lưỡi lên chạm vòm miệng (gần “tr” tiếng Việt, không bật hơi). <b>z</b>: đầu lưỡi phẳng chạm sau răng cửa trên, đọc như “ts”.' },
    { k: 'dau', x: 'ch', y: 'c', ten: 'ch hay c?', meo: '<b>ch</b>: cong lưỡi như zh nhưng bật hơi mạnh. <b>c</b>: lưỡi phẳng như z nhưng bật hơi mạnh (“ts” + luồng hơi) — đừng đọc thành “c/k” tiếng Việt.' },
    { k: 'dau', x: 'sh', y: 's', ten: 'sh hay s?', meo: '<b>sh</b>: cong đầu lưỡi lên (như “s” uốn lưỡi). <b>s</b>: lưỡi phẳng, giống “x” tiếng Việt.' },
    { k: 'dau', x: 'r', y: 'l', ten: 'r hay l?', meo: '<b>r</b>: cong lưỡi như sh nhưng dây thanh rung, đầu lưỡi không chạm vòm. <b>l</b>: đầu lưỡi chạm lợi trên, giống “l” tiếng Việt.' },
    { k: 'cuoi', x: 'ang', y: 'an', ten: 'an hay ang?', meo: '<b>-an</b> kết thúc ở đầu lưỡi chạm lợi trên (như “an” tiếng Việt). <b>-ang</b> kết thúc ở cuống lưỡi, miệng vẫn mở (như “ang”).' },
    { k: 'cuoi', x: 'eng', y: 'en', ten: 'en hay eng?', meo: '<b>en</b> gần “ân” tiếng Việt; <b>eng</b> gần “âng” — cuối âm nâng cuống lưỡi lên.' },
    { k: 'cuoi', x: 'ing', y: 'in', ten: 'in hay ing?', meo: '<b>in</b> gần “in” tiếng Việt; <b>ing</b> gần “inh”.' },
    { k: 'cuoi', x: 'ü', y: 'u', ten: 'ü hay u?', meo: '<b>ü</b>: để lưỡi như đọc “i” rồi tròn môi (gần “uy” đọc liền một hơi). <b>u</b>: như “u” tiếng Việt.' }
  ];

  function kdpCoTheDung() {
    var P = window.PhatAmDe;
    return !!(window.speechSynthesis && P && P.laAmTiet && P.layThanh && P.datThanh && P.tach && P.boThanh);
  }

  // Cat pinyin cua mot tu thanh dung n am tiet (n = so chu Han). Dau cach / dau ' / gach noi
  // la ranh gioi bat buoc; am tiet bat dau bang a/o/e ma khong co dau ' thi khong cat
  // (quy tac viet pinyin). Khong cat duoc (vd am nhi hoa 一点儿 yìdiǎnr) -> null, bo tu do.
  function kdpTachAm(py, n) {
    var P = window.PhatAmDe;
    var raw = String(py || '').toLowerCase(), s = '', bien = {};
    for (var i = 0; i < raw.length; i++) {
      var c = raw.charAt(i);
      if (/[a-züāáǎàōóǒòēéěèīíǐìūúǔùǖǘǚǜ]/.test(c)) s += c;
      else if (s.length) bien[s.length] = true;
    }
    var memo = {};
    function cat(pos, con) {
      if (pos === s.length) return con === 0 ? [] : null;
      if (con === 0) return null;
      var key = pos + '|' + con;
      if (memo.hasOwnProperty(key)) return memo[key];
      var kq = null;
      for (var len = Math.min(6, s.length - pos); len >= 1 && !kq; len--) {
        var end = pos + len, ok = true;
        for (var k = pos + 1; k < end; k++) if (bien[k]) { ok = false; break; }
        if (!ok) continue;
        if (end < s.length && !bien[end] && /[aoe]/.test(P.boThanh(s.charAt(end)))) continue;
        var am = s.slice(pos, end);
        if (!P.laAmTiet(am)) continue;
        var sau = cat(end, con - 1);
        if (sau) kq = [am].concat(sau);
      }
      memo[key] = kq;
      return kq;
    }
    return s ? cat(0, n) : null;
  }

  // Ghep lai pinyin ca tu (them dau ' truoc am tiet bat dau bang a/o/e)
  function kdpGhep(am) {
    var P = window.PhatAmDe;
    return am.map(function (x, i) { return (i && /^[aoe]/.test(P.boThanh(x))) ? '\'' + x : x; }).join('');
  }
  function kdpToChu(w, i) {
    return w.chu.map(function (c, k) { return k === i ? '<mark class="kdp-mark">' + c + '</mark>' : c; }).join('');
  }
  function kdpToAm(am, i) {
    return am.map(function (x, k) { return k === i ? '<b>' + x + '</b>' : x; }).join(' ');
  }

  function kdpDoiAm(am) {
    var P = window.PhatAmDe;
    var t = P.layThanh(am), p = P.tach(am), ra = [];
    function thu(g, cap) { if (P.laAmTiet(g)) ra.push({ moi: P.datThanh(g, t), cap: cap }); }
    KDP_CAP.forEach(function (cap) {
      if (cap.k === 'dau') {
        if (p.dau === cap.x) thu(cap.y + p.cuoi, cap);
        else if (p.dau === cap.y) thu(cap.x + p.cuoi, cap);
      } else if (cap.x === 'ü') {
        if (p.cuoi === 'ü') thu(p.dau + 'u', cap);
        else if (p.cuoi === 'u' && (p.dau === 'n' || p.dau === 'l')) thu(p.dau + 'ü', cap);
      } else {
        var cx = p.cuoi.slice(-cap.x.length), cy = p.cuoi.slice(-cap.y.length);
        if (cx === cap.x) thu(p.dau + p.cuoi.slice(0, -cap.x.length) + cap.y, cap);
        else if (cy === cap.y) thu(p.dau + p.cuoi.slice(0, -cap.y.length) + cap.x, cap);
      }
    });
    return ra;
  }

  // Chu da am: giong may doc mot chu dung rieng theo am mac dinh, co the khac am
  // cua bai (长 zhǎng / cháng, 行 háng / xíng) -> bo cac tu MOT chu nay ra
  var KDP_DA_AM = '了长行得地的着还都只重为乐觉教数差相种干空少中正朝调背处传当发假角降量难切曲省似应和要弹分称冲倒恶供横结卡落扇舍兴血载涨转作参系便几好看会';

  function kdpTu(zh, py, vn) {
    var P = window.PhatAmDe;
    zh = String(zh || '').trim();
    if (!/^[一-鿿]{1,4}$/.test(zh)) return null;
    if (zh.length === 1 && KDP_DA_AM.indexOf(zh) >= 0) return null;
    var chu = zh.split('');
    var am = kdpTachAm(py, chu.length);
    if (!am) return null;
    return { zh: zh, chu: chu, am: am, thanh: am.map(function (x) { return P.layThanh(x); }), vn: String(vn || '') };
  }

  function kdpTaoCau(data) {
    var P = window.PhatAmDe;
    var tu = [], daCo = {};
    ((data && data.vocabData) || []).forEach(function (v) {
      var w = v && !daCo[v.zh] ? kdpTu(v.zh, v.py, v.vn) : null;
      if (!w) return;
      daCo[w.zh] = 1;
      tu.push(w);
    });
    if (!tu.length) return [];

    // Cum ngan 2-4 chu trong cau vi du / hoi thoai cua bai (你好！, 不客气) — chi dung
    // cho cau bien dieu, vi 你好 thuong khong nam rieng trong bang tu moi
    var cum = [];
    function themCum(zh, py, vn) {
      var z = String(zh || '').replace(/[，。！？、：；“”‘’"'（）()…—\s,.!?~～]/g, '');
      if (daCo[z]) return;
      var w = kdpTu(z, py, vn);
      if (w && w.chu.length > 1) { daCo[z] = 1; cum.push(w); }
    }
    ((data && data.vocabData) || []).forEach(function (v) { if (v) themCum(v.ex_zh, v.ex_py, v.ex_vn); });
    ((data && data.dialogData) || []).forEach(function (sc) {
      if (!sc) return;
      Object.keys(sc).forEach(function (k) {
        if (Array.isArray(sc[k])) sc[k].forEach(function (l) { if (l && l.zh && l.py) themCum(l.zh, l.py, l.vn); });
      });
    });

    // (c) Bien dieu — tin cach ghi cua giao trinh: 一 da ghi yí/yì la co bien dieu,
    // con yī (一月, 第一, 统一) thi giu nguyen nen khong hoi.
    var bd = [];
    tu.concat(cum).forEach(function (w) {
      w.thanh.forEach(function (t, i) {
        var c = w.chu[i], sau = w.thanh[i + 1];
        if (c === '不') {
          if (t === 2 || (t === 4 && sau === 4)) bd.push({ w: w, i: i, loai: 'bu', goc: 'bù', doc: 'bú', opts: ['bù', 'bú'] });
        } else if (c === '一') {
          if (t === 2 || t === 4) bd.push({ w: w, i: i, loai: 'yi', goc: 'yī', doc: P.datThanh('yi', t), opts: ['yī', 'yí', 'yì'] });
        } else if (t === 3 && sau === 3 && w.thanh[i + 2] !== 3 && w.thanh[i - 1] !== 3 &&
                   w.chu[i + 1] !== '一' && w.chu[i + 1] !== '不') {
          bd.push({ w: w, i: i, loai: '33', goc: w.am[i], doc: P.datThanh(w.am[i], 2), opts: shuffle([w.am[i], P.datThanh(w.am[i], 2)]) });
        }
      });
    });

    // (b) Phan biet am: moi cap am toi da 1 cau, moi tu toi da 1 cau
    var capUng = [];
    tu.forEach(function (w) {
      w.am.forEach(function (x, i) {
        kdpDoiAm(x).forEach(function (d) { capUng.push({ w: w, i: i, moi: d.moi, cap: d.cap }); });
      });
    });

    // (a) Thanh dieu: bo am tiet thanh nhe, 一/不, va thanh 3 dung truoc thanh 3 (doc thanh thanh 2)
    var thanhUng = [];
    tu.forEach(function (w) {
      w.thanh.forEach(function (t, i) {
        if (!t || w.chu[i] === '一' || w.chu[i] === '不') return;
        if (t === 3 && w.thanh[i + 1] === 3) return;
        thanhUng.push({ w: w, i: i, t: t });
      });
    });

    var dungTu = {}, cau = [], capDung = {};
    var bdCau = null;
    if (bd.length) {
      var b = shuffle(bd)[0];
      dungTu[b.w.zh] = 1;
      bdCau = kdpCauBienDieu(b);
    }
    var capCau = [];
    shuffle(capUng).forEach(function (x) {
      if (capCau.length >= 2 || capDung[x.cap.ten] || dungTu[x.w.zh]) return;
      var amMoi = x.w.am.slice(); amMoi[x.i] = x.moi;
      var dung = kdpGhep(x.w.am), sai = kdpGhep(amMoi);
      if (dung === sai) return;
      capDung[x.cap.ten] = 1; dungTu[x.w.zh] = 1;
      var opts = shuffle([dung, sai]);
      capCau.push({
        ten: 'Phân biệt âm · ' + x.cap.ten, noi: x.w.zh, zhHtml: x.w.zh, vn: x.w.vn,
        hoi: 'Em nghe thấy pinyin nào?', opts: opts, dung: opts.indexOf(dung), pyOpts: true,
        giai: 'Từ này đọc là <b>' + dung + '</b>. ' + x.cap.meo
      });
    });
    var conLai = KDP_SO_CAU - capCau.length - (bdCau ? 1 : 0);
    var thanhCau = [], thanhDung = {};
    // uu tien cac thanh khac nhau de du ca 4 thanh
    var tron = shuffle(thanhUng);
    [true, false].forEach(function (khacThanh) {
      tron.forEach(function (x) {
        if (thanhCau.length >= conLai || dungTu[x.w.zh] || (khacThanh && thanhDung[x.t])) return;
        dungTu[x.w.zh] = 1; thanhDung[x.t] = 1;
        var c = x.w.chu[x.i];
        thanhCau.push({
          ten: 'Nghe chọn thanh điệu', noi: x.w.zh, zhHtml: kdpToChu(x.w, x.i), vn: x.w.vn,
          hoi: x.w.chu.length > 1 ? 'Chữ <b class="hanzi">' + c + '</b> trong từ này mang thanh mấy?' : 'Chữ này mang thanh mấy?',
          opts: [1, 2, 3, 4].map(function (k) { return '<span class="kdp-ky">' + KDP_THANH[k].ky + '</span> Thanh ' + k; }),
          dung: x.t - 1,
          giai: '<b class="hanzi">' + c + '</b> đọc <b>' + x.w.am[x.i] + '</b> — thanh ' + x.t + ': ' + KDP_THANH[x.t].ta + '.' +
            (x.w.chu.length > 1 ? ' Cả từ: ' + kdpToAm(x.w.am, x.i) + '.' : '')
        });
      });
    });
    cau = thanhCau.concat(capCau);
    if (bdCau) cau.push(bdCau);
    return cau.length >= 3 ? cau : [];
  }

  function kdpCauBienDieu(b) {
    var w = b.w, c = w.chu[b.i];
    var amThat = w.am.slice(); amThat[b.i] = b.doc;
    var giai;
    if (b.loai === 'bu') {
      giai = '不 đứng trước một âm tiết thanh 4 thì đọc thành <b>bú</b> (thanh 2): 不是 bú shì, 不去 bú qù. Trước thanh 1, 2, 3 vẫn đọc bù.';
    } else if (b.loai === 'yi') {
      giai = b.doc === 'yí'
        ? '一 đứng trước thanh 4 (kể cả 个 gè) đọc thành <b>yí</b>: 一个 yí ge, 一下 yíxià.'
        : '一 đứng trước thanh 1, 2, 3 đọc thành <b>yì</b>: 一起 yìqǐ, 一天 yì tiān.';
      giai += ' Khi đếm số, số thứ tự (第一) hoặc đứng cuối từ thì giữ yī.';
    } else {
      giai = 'Hai thanh 3 đi liền nhau: thanh 3 đứng trước đọc thành thanh 2 → <b>' + amThat.join(' ') + '</b>. Khi viết pinyin vẫn giữ <b>' + w.am.join(' ') + '</b>.';
    }
    var opts = b.opts;
    return {
      ten: 'Biến điệu', noi: w.zh, zhHtml: kdpToChu(w, b.i), vn: w.vn,
      hoi: 'Khi đọc liền cả cụm, chữ <b class="hanzi">' + c + '</b> thực tế phát âm thành?', opts: opts, dung: opts.indexOf(b.doc), pyOpts: true,
      giai: giai
    };
  }

  function kdpDaLam(url) { var m = readJSON(KDP_KEY, {}); return !!(m && m[url]); }
  function kdpGhiDaLam(url) {
    var m = readJSON(KDP_KEY, {}) || {};
    m[url] = 1;
    writeJSON(KDP_KEY, m);
  }

  // Goi tu showWarmupPractice: nap tu vung, tao cau; bai/thiet bi khong dung duoc thi an han
  function kdpMo(lesson) {
    var box = $('#wpPron'), sec = $('#warmupPractice');
    if (!box) return;
    box.innerHTML = '';
    sec.classList.remove('kdp-dang-lam');
    kdp = null;
    if (!kdpCoTheDung()) return;
    loadLessonRawData(lesson).then(function (data) {
      if (currentHubLesson !== lesson || $('#warmupPractice').hidden) return;
      var items = kdpTaoCau(data);
      if (!items.length) return;
      kdp = { lesson: lesson, items: items, pos: 0, ok: 0, daTL: false };
      if (kdpDaLam(lesson.fullPageUrl)) kdpThuGon(null);
      else { sec.classList.add('kdp-dang-lam'); kdpRender(); }
    }).catch(function () { /* khong co tu vung -> chi con phan ghep tranh */ });
  }

  function kdpRender() {
    var st = kdp, box = $('#wpPron');
    if (!st || !box) return;
    if (st.pos >= st.items.length) { kdpThuGon(st.ok); return; }
    var q = st.items[st.pos], last = st.pos === st.items.length - 1;
    st.daTL = false;
    box.innerHTML =
      '<div class="kdp-card">' +
        '<div class="kdp-head">' +
          '<span class="kdp-title">' + uiIcon('loa') + 'Khởi động phát âm · 1 phút</span>' +
          '<button type="button" class="kdp-skip" id="kdpSkip">Bỏ qua →</button>' +
        '</div>' +
        '<div class="kdp-dots" aria-label="Câu ' + (st.pos + 1) + '/' + st.items.length + '">' + st.items.map(function (_, i) {
          return '<i class="' + (i < st.pos ? 'is-done' : i === st.pos ? 'is-here' : '') + '"></i>';
        }).join('') + '</div>' +
        '<div class="kdp-kind">' + q.ten + '</div>' +
        '<div class="kdp-word">' +
          '<button type="button" class="kdp-play" id="kdpPlay" aria-label="Nghe lại">' + uiIcon('loa') + '</button>' +
          '<span class="kdp-zh hanzi">' + q.zhHtml + '</span>' +
        '</div>' +
        (q.vn ? '<div class="kdp-vn">' + q.vn + '</div>' : '') +
        '<p class="kdp-q">' + q.hoi + '</p>' +
        '<div class="kdp-opts' + (q.opts.length === 4 ? ' is-4' : '') + '">' + q.opts.map(function (o, i) {
          return '<button type="button" class="kdp-opt' + (q.pyOpts ? ' is-py' : '') + '" data-i="' + i + '">' + o + '</button>';
        }).join('') + '</div>' +
        '<div class="kdp-fb" id="kdpFb" aria-live="polite"></div>' +
        '<div class="kdp-actions"><button type="button" class="btn btn-primary" id="kdpNext" hidden>' +
          (last ? 'Xong — sang ghép tranh →' : 'Câu tiếp →') + '</button></div>' +
      '</div>';
    $('#kdpPlay').addEventListener('click', function () { vpSpeak(q.noi); });
    $('#kdpSkip').addEventListener('click', function () { kdpThuGon(null); });
    $('#kdpNext').addEventListener('click', function () { st.pos++; kdpRender(); });
    $all('.kdp-opt', box).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (st.daTL) return;
        st.daTL = true;
        var i = parseInt(btn.getAttribute('data-i'), 10), dung = i === q.dung;
        if (dung) st.ok++;
        $all('.kdp-opt', box).forEach(function (b, k) {
          b.disabled = true;
          if (k === q.dung) b.classList.add('is-right');
          else if (k === i) b.classList.add('is-wrong');
        });
        $('#kdpFb').innerHTML = '<span class="kdp-fb-tag ' + (dung ? 'is-ok' : 'is-no') + '">' + (dung ? '✓ Đúng rồi!' : '✗ Chưa đúng') + '</span> ' + q.giai;
        $('#kdpNext').hidden = false;
        $('#kdpNext').focus();
        vpSpeak(q.noi);
      });
    });
    setTimeout(function () { if (kdp === st && st.items[st.pos] === q && !$('#warmupPractice').hidden) vpSpeak(q.noi); }, 250);
  }

  // Xong / bo qua: thu gon thanh mot dong, hien phan ghep tranh ben duoi
  function kdpThuGon(diem) {
    var st = kdp, box = $('#wpPron');
    if (!st || !box) return;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    kdpGhiDaLam(st.lesson.fullPageUrl); // lam xong hay bo qua deu thu gon o lan sau
    $('#warmupPractice').classList.remove('kdp-dang-lam');
    box.innerHTML =
      '<div class="kdp-bar">' +
        '<span>' + uiIcon('loa') + (diem === null
          ? 'Khởi động phát âm 1 phút: ' + st.items.length + ' câu nghe thanh điệu, phân biệt âm'
          : 'Khởi động phát âm: đúng <b>' + diem + '/' + st.items.length + '</b>' + (diem === st.items.length ? ' 🎉' : '')) + '</span>' +
        '<button type="button" class="kdp-redo" id="kdpRedo">' + (diem === null ? 'Luyện ngay' : 'Luyện lại') + '</button>' +
      '</div>';
    $('#kdpRedo').addEventListener('click', function () {
      var moi = kdpTaoCau(lessonDataCache[st.lesson.fullPageUrl]);
      if (moi.length) st.items = moi;
      st.pos = 0; st.ok = 0;
      $('#warmupPractice').classList.add('kdp-dang-lam');
      kdpRender();
    });
    if (diem !== null) {
      var c = $('#wpContent');
      if (c && c.scrollIntoView) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ---------------- Workbook practice (Luyen tap sach bai tap) ---------------- */

  var wbSections = [];
  var wbActiveIdx = 0;

  function showWorkbookPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    // Ten sach bai tap theo cap (truoc day co dinh 'New HSK Course 1' cho moi cap)
    var WB_TEN = { hsk1: 'Giáo trình chuẩn HSK 1 – Sách bài tập', hsk1v3: 'New HSK Course 1 Workbook', hsk2v3: 'New HSK Course 2 Workbook', hsk3v3: 'New HSK Course 3 Workbook' };
    if ($('#wbSubtitle')) $('#wbSubtitle').textContent = 'Nội dung từ ' + (WB_TEN[levelId] || 'sách bài tập');
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#workbookPractice').hidden = false;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#wbContent').innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';
    $('#wbTabs').innerHTML = '';

    rsHideNotice('#wbContent');
    wbBindResume();
    wbGiaiTai(lesson);
    loadLessonWorkbook(lesson).then(function (data) {
      wbSections = (data && data.sections) || [];
      wbActiveIdx = 0;
      if (!wbSections.length) {
        $('#wbTabs').innerHTML = '';
        $('#wbContent').innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có nội dung sách bài tập.</p>';
        return;
      }
      wbLoadAnswers();
      wbBuildQuestions();
      wbSaved = rsGet('workbook') || { tab: 0, secs: {} };
      if (!wbSaved.secs || typeof wbSaved.secs !== 'object') wbSaved.secs = {};
      if (wbSaved.tab > 0 && wbSaved.tab < wbSections.length) wbActiveIdx = wbSaved.tab;
      renderWbTabs();
      renderWbContent();
      wbRenderProgress();
      var hasWork = Object.keys(wbSaved.secs).some(function (k) { return wbSnapHasWork(wbSaved.secs[k]); });
      if (hasWork) {
        rsNotice('#wbContent', 'Đã khôi phục bài làm dở trong sách bài tập (' + wbSections[wbActiveIdx].title + ').', function () {
          rsClear('workbook');
          showWorkbookPractice(levelId, lesson);
        });
      }
    }).catch(function () {
      $('#wbContent').innerHTML = '<p style="color:var(--color-gray-500);">Không tải được nội dung sách bài tập của bài này.</p>';
    });

    $('#workbookPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------------- Tien do sach bai tap ----------------
     Dem tung cau cua CA bai (moi phan / moi tab): dien tu, chon dap an, noi
     pinyin, de thi thu. Lam dung 1 cau = +1 sao (moi cau 1 lan). Lam het cac
     cau thi tu dong tinh la "da lam xong" phan Sach bai tap. */
  var WB_ANSWER_KEY = 'hyv_wb_answers';   // { "<url>": { "<qid>": 0|1 } }
  var wbAnswers = {};                     // cau da lam cua bai dang mo
  var wbQuestionList = [];                // [{ qid, sec }] moi cau cham diem duoc

  function wbUrl() { return currentHubLesson ? currentHubLesson.fullPageUrl : ''; }
  function wbLoadAnswers() {
    wbAnswers = (readJSON(WB_ANSWER_KEY, {}) || {})[wbUrl()] || {};
  }
  function wbStoreAnswers() {
    var all = readJSON(WB_ANSWER_KEY, {}) || {};
    all[wbUrl()] = wbAnswers;
    writeJSON(WB_ANSWER_KEY, all);
  }
  // Danh sach cau cham diem duoc cua ca bai (qid on dinh theo vi tri trong du lieu)
  function wbBuildQuestions() {
    wbQuestionList = [];
    wbSections.forEach(function (sec, si) {
      (sec.blocks || []).forEach(function (block, bi) {
        var n = 0;
        if (block.type === 'blankdrill' || block.type === 'tonemc' || block.type === 'pymatch') n = (block.items || []).length;
        else if (block.type === 'mocktest') n = mtAll(block).filter(function (q) { return q.answer; }).length;
        for (var i = 0; i < n; i++) wbQuestionList.push({ qid: 's' + si + 'b' + bi + 'i' + i, sec: si });
      });
    });
  }
  function wbQid(si, bi, i) { return 's' + si + 'b' + bi + 'i' + i; }

  // Ghi 1 cau vua lam: correct = dung hay sai. Cham sao + cap nhat thanh tien do.
  function wbAnswer(qid, correct) {
    if (!qid || wbAnswers[qid] !== undefined) { wbRenderProgress(); return; }
    wbAnswers[qid] = correct ? 1 : 0;
    wbStoreAnswers();
    if (correct && window.hwStarAnswer && wbUrl()) window.hwStarAnswer(wbUrl() + '|wb|' + qid);
    wbRenderProgress();
    wbCheckFinished();
  }
  function wbStats() {
    var done = 0, correct = 0;
    wbQuestionList.forEach(function (q) {
      if (wbAnswers[q.qid] === undefined) return;
      done++;
      if (wbAnswers[q.qid]) correct++;
    });
    return { done: done, correct: correct, total: wbQuestionList.length };
  }
  // Lam het cac cau -> ghi diem phan "Sach bai tap" (thay cho viec phai nop bai)
  function wbCheckFinished() {
    var st = wbStats();
    if (!st.total || st.done < st.total || !currentHubLesson) return;
    var prev = (getLessonScores(currentHubLesson) || {}).workbook;
    if (prev && prev.total === st.total && prev.correct >= st.correct) return;
    recordLessonScore(currentHubLesson, 'workbook', { correct: st.correct, total: st.total });
    if (!prev) showToast('🎉 Xong sách bài tập! Đúng ' + st.correct + '/' + st.total + ' câu.');
  }

  // O dien tu: go xong (roi khoi o hoac dung 1 giay) la tu cham dung/sai
  function wbBindDrillCheck(wrap) {
    $all('.wb-drill-input', wrap).forEach(function (inp) {
      if (inp.__wbBound) return;
      inp.__wbBound = true;
      var check = function () {
        var qid = inp.getAttribute('data-wbq');
        var v = wbNorm(inp.value);
        if (!v) { inp.classList.remove('is-ok', 'is-no'); return; }
        // it.accept (data-wbacc): dap an khac cung dung nghia
        var ok = [inp.getAttribute('data-wbans')].concat((inp.getAttribute('data-wbacc') || '').split('|')).some(function (d) { return d && v === wbNorm(d); });
        inp.classList.toggle('is-ok', ok);
        inp.classList.toggle('is-no', !ok);
        wbAnswer(qid, ok);
      };
      inp.addEventListener('blur', check);
      inp.addEventListener('input', function () {
        clearTimeout(inp.__wbT);
        inp.__wbT = setTimeout(check, 900);
      });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
    });
  }

  // Mo lai bai: hien lai mau dung/sai cua cac cau da lam lan truoc
  function wbMarkAnswered(wrap) {
    $all('[data-wbq]', wrap).forEach(function (el) {
      var v = wbAnswers[el.getAttribute('data-wbq')];
      if (v === undefined) return;
      if (el.classList.contains('wb-drill-input')) el.classList.add(v ? 'is-ok' : 'is-no');
      else el.classList.add('wb-answered');
    });
  }

  function wbRenderProgress() {
    var bar = $('#wbProgress');
    if (!bar) return;
    var st = wbStats();
    if (!st.total) { bar.hidden = true; return; }
    bar.hidden = false;
    var left = st.total - st.done;
    var pct = Math.round(100 * st.done / st.total);
    bar.innerHTML =
      '<div class="wb-prog-top"><b>Đã làm ' + st.done + '/' + st.total + ' câu</b>' +
        (st.done ? '<span class="wb-prog-correct">✓ đúng ' + st.correct + '</span>' : '') +
        (left ? '<button type="button" class="wb-prog-next" id="wbNext">Còn ' + left + ' câu chưa làm →</button>'
              : '<span class="wb-prog-done">🎉 Đã làm xong cả phần này</span>') + '</div>' +
      '<div class="wb-prog-bar"><i style="width:' + pct + '%"></i></div>';
    var next = $('#wbNext', bar);
    if (next) next.addEventListener('click', wbGoNextUnanswered);
    wbRenderCuoi(st);
  }
  // Cuoi trang sach bai tap: tong ket + nut "Nop bai" ngay duoi (2026-12-02, co giao: lam xong khong phai cuon len tren)
  function wbRenderCuoi(st) {
    var o = $('#wbCuoi');
    if (!o) return;
    if (!st.total) { o.hidden = true; return; }
    o.hidden = false;
    var left = st.total - st.done;
    var daNop = !!(currentHubLesson && (getLessonScores(currentHubLesson) || {}).workbook);
    o.innerHTML =
      '<div class="wb-cuoi-tk"><span class="wb-cuoi-dong"><b>Đã làm ' + st.done + '/' + st.total + ' câu</b>' + (st.done ? '<span class="wb-prog-correct">✓ đúng ' + st.correct + '</span>' : '') + '</span>' +
        (left ? '<small>Còn ' + left + ' câu chưa làm' + ' — <button type="button" class="wb-cuoi-link" id="wbCuoiCon">làm tiếp câu chưa làm ↑</button></small>' : '<small>🎉 Em đã làm hết các câu</small>') + '</div>' +
      '<div class="wb-cuoi-nut"><button type="button" class="btn btn-primary wb-cuoi-nop" id="wbCuoiNop">✅ ' + (daNop ? 'Nộp lại bài' : 'Nộp bài') + '</button><small>Nộp xong sẽ hiện đáp án và lời giải từng câu</small></div>';
    $('#wbCuoiCon', o) && $('#wbCuoiCon', o).addEventListener('click', wbGoNextUnanswered);
    $('#wbCuoiNop', o).addEventListener('click', wbNopBai);
  }
  function wbNopBai() {
    var st = wbStats();
    if (!st.total || !currentHubLesson) return;
    var left = st.total - st.done;
    // nop giay trang thi bai tap ve nha (Khoa hoc) se hien 'da lam' -> phai lam it nhat mot nua
    if (st.done < Math.ceil(st.total / 2)) { alert('Em mới làm ' + st.done + '/' + st.total + ' câu — làm ít nhất một nửa số câu rồi nộp nhé!'); wbGoNextUnanswered(); return; }
    if (left && !confirm('Em còn ' + left + ' câu chưa làm — câu chưa làm tính là sai. Vẫn nộp bài?')) return;
    wbDaNopPhien = true;
    wbMoDapAn(true);
    st = wbStats();
    var prev = (getLessonScores(currentHubLesson) || {}).workbook;
    // giu ket qua tot nhat (nop lai ma it dung hon thi khong ghi de)
    if (!prev || prev.total !== st.total || st.correct > prev.correct) recordLessonScore(currentHubLesson, 'workbook', { correct: st.correct, total: st.total });
    var pt = Math.round(100 * st.correct / st.total);
    showToast('📨 Đã nộp sách bài tập: đúng ' + st.correct + '/' + st.total + ' câu (' + pt + '%)' + (pt >= 80 ? ' — giỏi lắm! 🎉' : ''));
    wbRenderProgress();
  }

  // Sau khi nop ca sach: phan dang xem hien dap an + loi giai (bang dien mo san, de thi cham luon)
  function wbMoDapAn(cuon) {
    var wrap = $('#wbContent');
    if (!wrap) return;
    $all('.wb-drill-block', wrap).forEach(function (b) {
      if (b.classList.contains('is-revealed')) return;
      b.classList.add('is-revealed');
      var nut = $('.wb-reveal-btn[data-reveal-target="' + b.id + '"]', wrap);
      if (nut) nut.textContent = '🙈 Ẩn đáp án';
    });
    var nop = $('#mtSubmitBtn', wrap);
    if (nop && !mtSubmitted) nop.click();
    wbGiaiDien();
    var dau = cuon && ($('#mtResultBar:not([hidden])', wrap) || $('.wb-drill-block', wrap));
    if (dau) setTimeout(function () { dau.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
  }

  // Nhay toi cau chua lam dau tien (doi tab neu cau do o phan khac)
  function wbGoNextUnanswered() {
    var q = wbQuestionList.filter(function (x) { return wbAnswers[x.qid] === undefined; })[0];
    if (!q) return;
    function focusIt() {
      var el = $('[data-wbq="' + q.qid + '"]', $('#wbContent'));
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('wb-hl');
      setTimeout(function () { el.classList.remove('wb-hl'); }, 2000);
      if (el.tagName === 'INPUT') setTimeout(function () { el.focus(); }, 400);
    }
    if (q.sec !== wbActiveIdx) {
      wbSaveCurrent();
      wbActiveIdx = q.sec;
      wbSaved.tab = wbActiveIdx;
      wbPersist();
      renderWbTabs();
      renderWbContent();
      setTimeout(focusIt, 120);
    } else focusIt();
  }

  // So sanh dap an dien tay: bo dau cach, khong phan biet hoa thuong
  function wbNorm(s) { return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ''); }

  function renderWbTabs() {
    var wrap = $('#wbTabs');
    wrap.innerHTML = wbSections.map(function (s, i) {
      return '<button type="button" class="vp-tab' + (i === wbActiveIdx ? ' active' : '') + '" data-wb-idx="' + i + '">' + s.title + '</button>';
    }).join('');
    $all('.vp-tab', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        wbSaveCurrent();
        rsHideNotice('#wbContent');
        wbActiveIdx = parseInt(btn.getAttribute('data-wb-idx'), 10);
        wbSaved.tab = wbActiveIdx;
        wbPersist();
        renderWbTabs();
        renderWbContent();
        if (wbDaNopPhien) wbMoDapAn(false);
      });
    });
  }

  // ---- Ghi nho bai lam trong sach bai tap: chup lai trang thai trang dang mo ----
  var wbSaved = { tab: 0, secs: {} };
  var wbRestoreOrders = null;
  var wbResumeBound = false;

  function wbSnapshot() {
    var wrap = $('#wbContent');
    return {
      inputs: $all('.wb-drill-input', wrap).map(function (inp) { return inp.value; }),
      revealed: $all('.wb-block[id^="wbdrill-"]', wrap).map(function (b, i) { return b.classList.contains('is-revealed') ? i : -1; }).filter(function (i) { return i >= 0; }),
      tone: $all('.wb-tonemc-item', wrap).map(function (item) { return item.hasAttribute('data-picked') ? parseInt(item.getAttribute('data-picked'), 10) : -1; }),
      match: $all('.wb-pymatch-wrap', wrap).map(function (w) {
        var done = wbMatchDoneMap[w.getAttribute('data-wb-match-id')];
        return {
          order: $all('.mg-item[data-wpy-ri]', w).map(function (el) { return parseInt(el.getAttribute('data-wpy-ri'), 10); }),
          done: done ? Array.from(done) : []
        };
      }),
      mt: $('#mtSubmitBtn', wrap) ? { answers: mtAnswers, submitted: mtSubmitted } : null
    };
  }

  function wbSnapHasWork(snap) {
    if (!snap) return false;
    return (snap.inputs || []).some(function (v) { return v; }) || (snap.revealed || []).length ||
      (snap.tone || []).some(function (v) { return v >= 0; }) ||
      (snap.match || []).some(function (m) { return m.done && m.done.length; }) ||
      !!(snap.mt && Object.keys(snap.mt.answers || {}).length);
  }

  function wbPersist() {
    var any = Object.keys(wbSaved.secs).some(function (k) { return wbSnapHasWork(wbSaved.secs[k]); });
    if (!any && !wbSaved.tab) rsClear('workbook');
    else rsSet('workbook', wbSaved);
  }

  function wbSaveCurrent() {
    if (rsRestoring || !wbSections.length || !$('#wbContent .wb-block, #wbContent .wb-audio-box')) return;
    var snap = wbSnapshot();
    if (wbSnapHasWork(snap)) wbSaved.secs[wbActiveIdx] = snap;
    else delete wbSaved.secs[wbActiveIdx];
    wbPersist();
  }

  function wbBindResume() {
    if (wbResumeBound) return;
    wbResumeBound = true;
    var wrap = $('#wbContent');
    wrap.addEventListener('click', function () { setTimeout(wbSaveCurrent, 0); });
    wrap.addEventListener('input', function (e) {
      if (e.target.classList.contains('wb-drill-input')) rsDebounce('workbook', wbSaveCurrent);
    });
  }

  function wbApplySnapshot(snap) {
    var wrap = $('#wbContent');
    rsQuiet(function () {
      var inputs = $all('.wb-drill-input', wrap);
      (snap.inputs || []).forEach(function (v, i) { if (inputs[i]) inputs[i].value = v || ''; });
      var drills = $all('.wb-block[id^="wbdrill-"]', wrap);
      (snap.revealed || []).forEach(function (i) {
        var btn = drills[i] && $('.wb-reveal-btn', drills[i]);
        if (btn) btn.click();
      });
      var items = $all('.wb-tonemc-item', wrap);
      (snap.tone || []).forEach(function (oi, i) {
        var btn = oi >= 0 && items[i] && $all('.wb-tonemc-opt', items[i])[oi];
        if (btn) btn.click();
      });
      $all('.wb-pymatch-wrap', wrap).forEach(function (w, k) {
        var m = (snap.match || [])[k];
        if (!m) return;
        (m.done || []).forEach(function (li) {
          var left = $('.mg-item[data-wpy-li="' + li + '"]', w);
          var right = $('.mg-item[data-wpy-ri="' + li + '"]', w);
          if (left && right) { left.click(); right.click(); }
        });
      });
      if (snap.mt) {
        Object.keys(snap.mt.answers || {}).forEach(function (qKey) {
          var btn = $('.mt-opt[data-mt-q="' + qKey + '"][data-mt-key="' + snap.mt.answers[qKey] + '"]', wrap);
          if (btn) btn.click();
        });
        Object.keys(snap.mt.answers || {}).forEach(function (qKey) {
          var inp = $('.mt-input[data-mt-q="' + qKey + '"]', wrap);
          if (inp) { inp.value = snap.mt.answers[qKey]; inp.dispatchEvent(new Event('input')); }
        });
        if (snap.mt.submitted && $('#mtSubmitBtn')) $('#mtSubmitBtn').click();
      }
    });
  }

  // O bang: chi co chu Han ngan -> chu to (wb-td-han); cau dai -> canh trai (wb-td-dai)
  function wbTdLop(cell) {
    var t = String(cell == null ? '' : cell).replace(/<[^>]*>/g, '').trim();
    if (t && t.length <= 4 && /^[\u3400-\u9fff\u2e80-\u2fdf\u31c0-\u31ef·、 ]+$/.test(t)) return ' class="wb-td-han"';
    if (t.length > 14) return ' class="wb-td-dai"';
    return '';
  }

  function wbRenderTable(block) {
    // cot nao co o dai thi ca cot canh trai cho thang hang
    var cotDai = {};
    block.rows.forEach(function (row) { row.forEach(function (cell, ci) { if (wbTdLop(cell) === ' class="wb-td-dai"') cotDai[ci] = 1; }); });
    var theadHtml = block.headers
      ? '<thead><tr>' + block.headers.map(function (h, hi) { return '<th' + (cotDai[hi] ? ' class="wb-td-dai"' : '') + '>' + h + '</th>'; }).join('') + '</tr></thead>'
      : '';
    var rowsHtml = block.rows.map(function (row) {
      return '<tr>' + row.map(function (cell, ci) { var lop = wbTdLop(cell); if (cotDai[ci] && lop !== ' class="wb-td-han"') lop = ' class="wb-td-dai"'; return '<td' + lop + '>' + (cell === '' ? '—' : cell) + '</td>'; }).join('') + '</tr>';
    }).join('');
    return '<div class="wb-block">' +
      (block.caption ? '<div class="wb-block-caption">' + block.caption + '</div>' : '') +
      '<div class="wb-table-wrap"><table class="wb-table">' + theadHtml + '<tbody>' + rowsHtml + '</tbody></table></div>' +
      (block.note ? '<p class="wb-note">' + block.note + '</p>' : '') +
      '</div>';
  }

  function wbRenderPhotos(block) {
    return '<div class="wb-block">' +
      (block.caption ? '<div class="wb-block-caption">' + block.caption + '</div>' : '') +
      '<div class="wb-photo-grid">' +
      block.items.map(function (it) {
        return '<div class="wb-photo-card">' +
          '<div class="wb-photo-img"><img src="' + it.img + '" alt="" loading="lazy"></div>' +
          '<div class="wb-photo-py">' + it.py + '</div>' +
          '<div class="wb-photo-hz hanzi">' + it.hz + '</div>' +
          '</div>';
      }).join('') +
      '</div></div>';
  }

  function wbRenderTones() {
    var tones = [
      { label: '1 (ā)', cls: 'tone-1' },
      { label: '2 (á)', cls: 'tone-2' },
      { label: '3 (ǎ)', cls: 'tone-3' },
      { label: '4 (à)', cls: 'tone-4' }
    ];
    return '<div class="wb-block">' +
      '<div class="wb-block-caption">Bốn thanh điệu cơ bản</div>' +
      '<div class="wb-tone-chart">' +
      tones.map(function (t) {
        return '<div class="wb-tone-col"><div class="wb-tone-line ' + t.cls + '"></div><div class="wb-tone-label">' + t.label + '</div></div>';
      }).join('') +
      '</div></div>';
  }

  var wbBlockSeq = 0;

  // ---- Loi giai sach bai tap: public/js/sbt-giai/<bai>.json { 'L1': { why, dich }, 'D0.2': { why } }
  // (soan bang tools/sbt-giai; khoa giong mtKey / thu tu bang dien trong bai). Tai rieng de khong lam nang file bai.
  var wbGiai = null;
  var wbGiaiBai = '';
  var wbDaNopPhien = false;
  function wbGiaiTai(lesson) {
    var bai = String((lesson && lesson.fullPageUrl) || '').split('/').pop().replace(/\.html.*$/, '');
    wbGiai = null; wbGiaiBai = bai; wbDaNopPhien = false;
    if (!bai || !window.fetch) return;
    fetch('/js/sbt-giai/' + bai + '.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (g) { if (g && wbGiaiBai === bai) { wbGiai = g; wbGiaiDien(); } })
      .catch(function () {});
  }
  // chi cho phep <b> va <br> trong loi giai
  function wbGiaiChu(t) {
    return String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/&lt;(\/?)b&gt;/g, '<$1b>').replace(/&lt;br\s*\/?&gt;/g, '<br>').replace(/\n/g, '<br>');
  }
  function wbGiaiLay(k) { return wbGiai && wbGiai[k] ? wbGiai[k] : null; }
  // dien loi giai vao cac cho da ve san (khi file loi giai ve sau khi da nop / da xem dap an)
  function wbGiaiDien() {
    var wrap = $('#wbContent');
    if (!wrap) return;
    $all('[data-giai-key]', wrap).forEach(function (el) {
      var g = wbGiaiLay(el.getAttribute('data-giai-key'));
      if (!g) return;
      if (g.why && !el.getAttribute('data-co')) {
        el.setAttribute('data-co', '1');
        el.innerHTML = '<span class="mt-giai-tieu">💡 Vì sao?</span><div class="mt-giai-noi">' + wbGiaiChu(g.why) + '</div>';
        el.hidden = false;
      }
    });
    $all('[data-giai-dich]', wrap).forEach(function (el) {
      var g = wbGiaiLay(el.getAttribute('data-giai-dich'));
      if (!g || !g.dich || el.getAttribute('data-co')) return;
      el.setAttribute('data-co', '1');
      el.innerHTML = '<span class="mt-giai-tieu">Dịch</span><div class="mt-giai-noi">' + wbGiaiChu(g.dich) + '</div>';
      el.hidden = false;
    });
  }
  // thu tu bang dien (blankdrill) tinh tren ca bai — khop khoa 'D<k>.<o>' cua file loi giai
  function wbDrillThuTu(si, bi) {
    var k = 0;
    for (var i = 0; i < wbSections.length; i++) {
      var bl = wbSections[i].blocks || [];
      for (var j = 0; j < bl.length; j++) {
        if (i === si && j === bi) return k;
        if (bl[j].type === 'blankdrill') k++;
      }
    }
    return k;
  }
  function wbRenderBlankdrill(block, si, bi) {
    var blockId = 'wbdrill-' + (wbBlockSeq++);
    var dk = wbDrillThuTu(si, bi);
    // cau dai (dien tu vao cau) -> the rong, chu canh trai; am tiet ngan -> the nho nhu cu
    var dai = block.items.some(function (it) { return (String(it.before || '') + String(it.after || '')).replace(/<[^>]*>/g, '').length > 6; });
    return '<div class="wb-block wb-drill-block' + (dai ? ' wb-drill-cau' : '') + '" id="' + blockId + '">' +
      (block.caption ? '<div class="wb-block-caption">' + block.caption + '</div>' : '') +
      '<p class="wb-note">' + (block.hint || 'Nghe audio phía trên, điền trực tiếp vào ô trống rồi bấm "Xem đáp án" để đối chiếu.') + '</p>' +
      '<div class="wb-drill-chips">' +
      block.items.map(function (it, ii) {
        return '<span class="wb-drill-chip">' +
          '<span class="wb-drill-no">' + (ii + 1) + '</span>' +
          it.before +
          '<input type="text" class="wb-drill-input" maxlength="' + (block.maxlength || 6) + '" autocomplete="off" spellcheck="false" data-wbq="' + wbQid(si, bi, ii) + '" data-wbans="' + String(it.answer).replace(/"/g, '&quot;') + '"' + (it.accept && it.accept.length ? ' data-wbacc="' + it.accept.join('|').replace(/"/g, '&quot;') + '"' : '') + '>' +
          it.after +
          '<span class="wb-drill-answer">→ ' + it.answer + (it.accept && it.accept.length ? ' <small>(hoặc ' + it.accept.join(', ') + ')</small>' : '') + '</span>' +
          '<span class="wb-drill-giai mt-giai-dong mt-giai-vi" data-giai-key="D' + dk + '.' + ii + '" hidden></span></span>';
      }).join('') +
      '</div>' +
      '<button type="button" class="wb-reveal-btn" data-reveal-target="' + blockId + '">👁️ Xem đáp án & lời giải</button>' +
      '</div>';
  }

  function wbRenderTonemc(block, si, bi) {
    return '<div class="wb-block">' +
      (block.caption ? '<div class="wb-block-caption">' + block.caption + '</div>' : '') +
      '<p class="wb-note">Nghe audio phía trên, bấm chọn đáp án đúng.</p>' +
      '<div class="wb-tonemc-list">' +
      block.items.map(function (it, i) {
        var blankHtml = block.noBlank ? '' : '<span class="wb-tonemc-blank">？</span>';
        return '<div class="wb-tonemc-item" data-wbq="' + wbQid(si, bi, i) + '">' +
          '<span class="wb-tonemc-no">' + (i + 1) + '</span>' +
          '<span class="wb-tonemc-prompt' + (block.noBlank ? ' hanzi' : '') + '">' + it.before + blankHtml + it.after + '</span>' +
          '<div class="wb-tonemc-opts">' +
          it.options.map(function (opt) {
            return '<button type="button" class="wb-tonemc-opt"' + (opt === it.answer ? ' data-correct="1"' : '') + '>' + opt + '</button>';
          }).join('') +
          '</div></div>';
      }).join('') +
      '</div>' +
      (block.note ? '<p class="wb-note">' + block.note + '</p>' : '') +
      '</div>';
  }

  function wbRenderWordlist(block) {
    var isPairs = Array.isArray(block.items[0]);
    return '<div class="wb-block">' +
      (block.caption ? '<div class="wb-block-caption">' + block.caption + '</div>' : '') +
      '<p class="wb-note">Nghe audio phía trên rồi đọc theo.</p>' +
      '<div class="wb-wordlist">' +
      block.items.map(function (it, i) {
        var text = isPairs ? it.join(' / ') : it;
        return '<span class="wb-word-chip"><span class="wb-word-num">' + (i + 1) + '</span>' + text + '</span>';
      }).join('') +
      '</div></div>';
  }

  var wbMatchSelMap = {};
  var wbMatchDoneMap = {};

  function wbRenderPyMatch(block, si, bi) {
    var blockId = 'wbmatch-' + (wbBlockSeq++);
    var order = shuffle(block.items.map(function (_, i) { return i; }));
    // Dung lai dung thu tu cot phai cua lan lam truoc (neu con khop so cap)
    var savedOrder = wbRestoreOrders && wbRestoreOrders.shift();
    if (savedOrder && savedOrder.length === block.items.length &&
        savedOrder.slice().sort(function (a, b) { return a - b; }).every(function (v, i) { return v === i; })) {
      order = savedOrder.slice();
    }
    return '<div class="wb-block" id="' + blockId + '" data-wbq-base="' + wbQid(si, bi, '') + '">' +
      (block.caption ? '<div class="wb-block-caption">' + block.caption + '</div>' : '') +
      '<p class="wb-note">Nghe audio phía trên, bấm 1 pinyin bên trái rồi bấm hán tự tương ứng bên phải.</p>' +
      '<div class="mg-wrap wb-pymatch-wrap" data-wb-match-id="' + blockId + '">' +
        '<div class="mg-col"><div class="mg-col-label">Pinyin</div><div class="wb-pymatch-left">' +
          block.items.map(function (it, i) {
            return '<button type="button" class="mg-item" data-wpy-li="' + i + '" data-wbq="' + wbQid(si, bi, i) + '">' + it.py + '</button>';
          }).join('') +
        '</div></div>' +
        '<div class="mg-col"><div class="mg-col-label">Hán tự</div><div class="wb-pymatch-right">' +
          order.map(function (ri) {
            return '<button type="button" class="mg-item hanzi" data-wpy-ri="' + ri + '">' + block.items[ri].hz + '</button>';
          }).join('') +
        '</div></div>' +
      '</div>' +
      '<div class="mg-fb" data-wpy-fb="' + blockId + '"></div>' +
      '</div>';
  }

  function wbMatchClickLeft(i, blockEl, blockId) {
    wbMatchSelMap[blockId] = i;
    $all('.mg-item[data-wpy-li]', blockEl).forEach(function (el) { el.classList.remove('is-sel'); });
    blockEl.querySelector('.mg-item[data-wpy-li="' + i + '"]').classList.add('is-sel');
    var fb = blockEl.querySelector('[data-wpy-fb]');
    if (fb) fb.textContent = '';
  }

  function wbMatchClickRight(ri, block, blockEl, blockId) {
    var fb = blockEl.querySelector('[data-wpy-fb]');
    var sel = wbMatchSelMap[blockId];
    if (sel === undefined || sel === null) {
      fb.innerHTML = '<span style="color:var(--color-gold-500);">← Chọn pinyin trước</span>';
      return;
    }
    var rightEl = blockEl.querySelector('.mg-item[data-wpy-ri="' + ri + '"]');
    if (rightEl.classList.contains('is-correct')) return;
    var leftEl = blockEl.querySelector('.mg-item[data-wpy-li="' + sel + '"]');
    var isCorrect = sel === ri;
    if (isCorrect) {
      leftEl.classList.remove('is-sel');
      leftEl.classList.add('is-correct');
      rightEl.classList.add('is-correct');
      wbMatchDoneMap[blockId].add(sel);
      wbAnswer(blockEl.getAttribute('data-wbq-base') ? blockEl.getAttribute('data-wbq-base') + sel : null, true);
      fb.innerHTML = '<span style="color:var(--color-green-600);">✓ Đúng rồi!</span>';
      if (wbMatchDoneMap[blockId].size === block.items.length) {
        fb.innerHTML = '<span style="color:var(--color-red-600);font-weight:700;">🎉 Hoàn thành! Ghép đúng tất cả!</span>';
      }
    } else {
      leftEl.classList.remove('is-sel');
      rightEl.classList.add('mg-shake');
      fb.innerHTML = '<span style="color:var(--color-red-600);">✗ Chưa đúng, thử lại!</span>';
      setTimeout(function () { rightEl.classList.remove('mg-shake'); }, 350);
    }
    wbMatchSelMap[blockId] = null;
  }

  var mtAnswers = {};
  var mtSubmitted = false;

  function mtOptHtml(qKey, opt) {
    if (opt.img) {
      return '<button type="button" class="mt-opt mt-opt-pic" data-mt-q="' + qKey + '" data-mt-key="' + opt.key + '">' +
        '<img src="' + opt.img + '" alt="" loading="lazy"><span class="mt-opt-key">' + opt.key + '</span></button>';
    }
    return '<button type="button" class="mt-opt mt-opt-text" data-mt-q="' + qKey + '" data-mt-key="' + opt.key + '">' +
      '<span class="mt-opt-key">' + opt.key + '</span>' +
      '<span class="mt-opt-body"><span class="hanzi">' + opt.text + '</span>' + (opt.py ? '<span class="mt-opt-py">' + opt.py + '</span>' : '') + '</span>' +
      '</button>';
  }

  // Moi cau cua de mo phong (Nghe / Doc / Viet) theo thu tu, khoa 'L' / 'R' / 'W' + so cau
  function mtAll(block) { return block.listening.concat(block.reading, block.writing || []); }
  function mtKey(block, q) { return (block.listening.indexOf(q) > -1 ? 'L' : block.reading.indexOf(q) > -1 ? 'R' : 'W') + q.n; }
  function mtRange(list) { return list.length ? list[0].n + '–' + list[list.length - 1].n : ''; }
  // Tieu de mot phan nho (vd "Phan 2 · Nghe hoi thoai, chon tranh") + ngan tranh / tu / cau dung chung cho ca nhom cau
  function mtPartHtml(q) {
    if (!q.part && !q.bank) return '';
    var bank = q.bank || [];
    var pics = bank.filter(function (b) { return b.img; });
    var bankHtml = !bank.length ? ''
      : pics.length === bank.length
        ? '<div class="mt-bank mt-bank-pic">' + bank.map(function (b) { return '<div class="mt-bank-pic-item"><img src="' + b.img + '" alt="" loading="lazy"><span class="mt-opt-key">' + b.key + '</span></div>'; }).join('') + '</div>'
        : '<div class="mt-bank' + (bank.some(function (b) { return String(b.text || '').length > 6; }) ? ' mt-bank-cau' : '') + '">' + bank.map(function (b) {
            return '<div class="mt-bank-item"><b>' + b.key + '</b><span>' + (b.py ? '<span class="mt-opt-py">' + b.py + '</span>' : '') + '<span class="hanzi">' + b.text + '</span></span></div>';
          }).join('') + '</div>';
    // 'Phan 1 · Nghe ...' -> nhan 'Phan 1' rieng + loi dan, de mat tim nhanh tung phan
    var tieu = '';
    if (q.part) {
      var m = /^(Phần\s*\d+)\s*·\s*([\s\S]*)$/.exec(q.part);
      tieu = '<div class="mt-part-sub-title">' + (m ? '<span class="mt-part-so">' + m[1] + '</span><span>' + m[2] + '</span>' : '<span>' + q.part + '</span>') + '</div>';
    }
    return '<div class="mt-part-sub">' + tieu + bankHtml + '</div>';
  }

  function mtQuestionHtml(q, qKey) {
    // q.img: tranh rieng cua cau (vd HSK1 doc: nhin tranh, doan tu dung hay sai)
    var imgHtml = q.img ? '<img class="mt-q-img" src="' + q.img + '" alt="" loading="lazy">' : '';
    var promptHtml = q.prompt
      ? '<div class="mt-q-prompt">' + (q.promptPy ? '<div class="mt-q-py">' + q.promptPy.replace(/\n/g, '<br>') + '</div>' : '') + '<div class="hanzi">' + q.prompt.replace(/\n/g, '<br>') + '</div></div>'
      : '';
    var pendingTag = !q.answer && !q.free ? '<span class="mt-q-pending">Đang chờ đáp án</span>' : '';
    // q.input: go chu Han (HSK 2 cau 28–30) · q.letters: chi nut chu cai (tranh / tu / cau o ngan dung chung phia tren)
    // q.free: tu viet ca cau (HSK 3 "nhin tranh, dung tu dat cau") — khong cham, nop bai thi hien cau tham khao (q.script)
    var optsHtml = q.free
      ? '<textarea class="mt-input mt-input-free hanzi" data-mt-q="' + qKey + '" rows="2" maxlength="' + (q.maxlength || 60) + '" autocomplete="off" spellcheck="false" lang="zh" placeholder="' + (q.placeholder || 'Viết câu bằng chữ Hán…') + '"></textarea>'
      : q.input
      ? '<input type="text" class="mt-input hanzi" data-mt-q="' + qKey + '" maxlength="' + (q.maxlength || 4) + '" autocomplete="off" spellcheck="false" lang="zh" placeholder="Gõ chữ Hán…">'
      : '<div class="mt-q-opts' + (q.letters ? ' mt-q-letters' : (q.options || []).every(function (o) { return !o.img; }) ? ' mt-q-opts-chu' : '') + '">' + (q.letters ? q.letters.map(function (k) { return { key: k, text: '' }; }) : q.options).map(function (o) {
          return q.letters
            ? '<button type="button" class="mt-opt mt-opt-letter" data-mt-q="' + qKey + '" data-mt-key="' + o.key + '">' + o.key + '</button>'
            : mtOptHtml(qKey, o);
        }).join('') + '</div>';
    var explainHtml = '<div class="mt-giai" hidden></div>';
    // cau chi co nut A B C (tranh/tu o ngan chung phia tren): the gon, 3 cau mot hang
    var gon = q.letters && !q.prompt && !q.img;
    return mtPartHtml(q) + '<div class="mt-q' + (gon ? ' mt-q-gon' : '') + '" data-mt-qkey="' + qKey + '">' +
      '<div class="mt-q-num">' + q.n + '</div>' +
      '<div class="mt-q-body">' + imgHtml + promptHtml + optsHtml +
      pendingTag + explainHtml +
      '</div></div>';
  }

  function wbRenderMockTest(block, si, bi) {
    var listeningHtml = block.listening.map(function (q) { return mtQuestionHtml(q, 'L' + q.n); }).join('');
    var readingHtml = block.reading.map(function (q) { return mtQuestionHtml(q, 'R' + q.n); }).join('');
    var writing = block.writing || [];
    var writingHtml = writing.map(function (q) { return mtQuestionHtml(q, 'W' + q.n); }).join('');
    var hasPending = mtAll(block).some(function (q) { return !q.answer && !q.free; });
    return '<div class="wb-block mt-wrap" data-wbq-base="' + wbQid(si, bi, '') + '">' +
      '<div id="mtResultBar" class="mt-result-bar" hidden></div>' +
      (block.listening.length ? '<div class="mt-part-title">🎧 Nghe (câu ' + mtRange(block.listening) + ')</div>' : '') +
      (hasPending ? '<p class="wb-note">Phần này chưa có đáp án chính thức từ sách, tạm thời chưa chấm điểm — vẫn có thể chọn để luyện tập.</p>' : '') +
      (block.note ? '<p class="wb-note">' + block.note + '</p>' : '') +
      (block.listening.length ? '<div class="mt-q-list">' + listeningHtml + '</div>' : '') +
      '<div class="mt-part-title">📖 Đọc (câu ' + mtRange(block.reading) + ')</div>' +
      '<div class="mt-q-list">' + readingHtml + '</div>' +
      (writing.length ? '<div class="mt-part-title">✍️ Viết (câu ' + mtRange(writing) + ')</div><div class="mt-q-list">' + writingHtml + '</div>' : '') +
      '<button type="button" id="mtSubmitBtn" class="wb-reveal-btn mt-nop">✅ Nộp bài</button>' +
      '</div>';
  }

  function mtRight(q, picked) {
    if (!q.input) return picked === q.answer;
    var v = wbNorm(picked);
    return !!v && [q.answer].concat(q.accept || []).some(function (a) { return wbNorm(a) === v; });
  }

  // Hien mot phuong an trong the loi giai: chu cai + chu Han + pinyin, hoac tranh nho
  function mtPaHtml(q, key) {
    var o = (q.options || []).filter(function (x) { return x.key === key; })[0] ||
      (q.bank || mtBankCua(q) || []).filter(function (x) { return x.key === key; })[0];
    if (!o) return '<b class="mt-giai-chu">' + key + '</b>';
    if (o.img) return '<b class="mt-giai-chu">' + key + '</b><img class="mt-giai-anh" src="' + o.img + '" alt="">';
    return '<b class="mt-giai-chu">' + key + '</b><span class="hanzi">' + (o.text || '') + '</span>' + (o.py ? '<span class="mt-giai-py">' + o.py + '</span>' : '');
  }
  // ngan dung chung cua nhom cau (q.bank nam o cau dau nhom)
  var mtBankHienTai = null;
  function mtBankCua(q) { return q.bank || (q.letters ? mtBankHienTai : null); }
  function mtGiaiHtml(q, qKey, picked, tt) {
    var dau;
    if (tt === 'tu') {
      var used = q.must ? String(picked || '').indexOf(q.must) > -1 : !!picked;
      dau = '<span class="mt-giai-nhan ' + (used ? 'is-dung' : 'is-trong') + '">' + (used ? '✓ Đã viết' : '✎ Tự viết') + '</span>' +
        (q.must ? '<span class="mt-giai-ghi">' + (used ? 'Câu của em có dùng từ ' : picked ? 'Câu của em chưa dùng từ ' : 'Em chưa viết câu với từ ') + '<span class="hanzi">' + q.must + '</span> · tự đối chiếu với câu tham khảo</span>' : '<span class="mt-giai-ghi">Tự đối chiếu với câu tham khảo</span>');
    } else if (tt === 'cho') {
      dau = '<span class="mt-giai-nhan is-trong">Chưa có đáp án</span>';
    } else {
      var daHtml = q.input ? '<b class="mt-giai-chu hanzi">' + q.answer + '</b>' : mtPaHtml(q, q.answer);
      dau = '<span class="mt-giai-nhan ' + (tt === 'dung' ? 'is-dung">✓ Đúng' : tt === 'sai' ? 'is-sai">✗ Chưa đúng' : 'is-trong">○ Chưa làm') + '</span>' +
        (tt === 'sai' ? '<span class="mt-giai-em">Em chọn ' + (q.input ? '<b class="hanzi">' + picked + '</b>' : mtPaHtml(q, picked)) + '</span>' : '') +
        '<span class="mt-giai-da">Đáp án ' + daHtml + '</span>';
    }
    var g = wbGiaiLay(qKey);
    var dich = q.vn || (g && g.dich);
    return '<div class="mt-giai-dau">' + dau + '</div>' +
      (q.script ? '<div class="mt-giai-dong"><span class="mt-giai-tieu">' + (q.free ? 'Câu tham khảo' : q.prompt ? 'Câu mẫu' : '🎧 Lời nghe') + '</span><div class="mt-giai-noi hanzi">' + q.script.replace(/\n/g, '<br>') + '</div></div>' : '') +
      (dich ? '<div class="mt-giai-dong" data-co="1"><span class="mt-giai-tieu">Dịch</span><div class="mt-giai-noi">' + (q.vn ? q.vn.replace(/\n/g, '<br>') : wbGiaiChu(dich)) + '</div></div>'
        : '<div class="mt-giai-dong" data-giai-dich="' + qKey + '" hidden></div>') +
      (g && g.why ? '<div class="mt-giai-dong mt-giai-vi" data-co="1" data-giai-key="' + qKey + '"><span class="mt-giai-tieu">💡 Vì sao?</span><div class="mt-giai-noi">' + wbGiaiChu(g.why) + '</div></div>'
        : '<div class="mt-giai-dong mt-giai-vi" data-giai-key="' + qKey + '" hidden></div>');
  }

  function mtGrade(block) {
    var all = mtAll(block);
    var correctCount = 0;
    var gradableCount = 0;
    var oSo = [];
    mtBankHienTai = null;
    all.forEach(function (q) {
      var qKey = mtKey(block, q);
      var picked = mtAnswers[qKey];
      var qEl = document.querySelector('.mt-q[data-mt-qkey="' + qKey + '"]');
      if (q.bank) mtBankHienTai = q.bank;
      else if (q.part) mtBankHienTai = null;
      var tt = !q.answer ? (q.free ? 'tu' : 'cho') : mtRight(q, picked) ? 'dung' : (picked == null || picked === '') ? 'trong' : 'sai';
      var giaiEl = qEl && $('.mt-giai', qEl);
      if (giaiEl) {
        giaiEl.className = 'mt-giai is-' + tt;
        giaiEl.innerHTML = mtGiaiHtml(q, qKey, picked, tt);
        giaiEl.hidden = false;
      }
      if (qEl) { qEl.classList.remove('is-dung', 'is-sai', 'is-trong'); if (tt === 'dung' || tt === 'sai' || tt === 'trong') qEl.classList.add('is-' + tt); }
      if (q.answer) oSo.push({ n: q.n, k: qKey, tt: tt });
      if (!q.answer) {
        if (qEl) $all('.mt-opt, .mt-input', qEl).forEach(function (btn) { btn.disabled = true; });
        return;
      }
      gradableCount++;
      var isCorrect = tt === 'dung';
      if (isCorrect) correctCount++;
      if (!qEl) return;
      var inp = $('.mt-input', qEl);
      if (inp) {
        inp.disabled = true;
        inp.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
        if (!isCorrect) inp.insertAdjacentHTML('afterend', '<span class="mt-input-ans">→ <span class="hanzi">' + q.answer + '</span></span>');
        return;
      }
      $all('.mt-opt', qEl).forEach(function (btn) {
        btn.disabled = true;
        var key = btn.getAttribute('data-mt-key');
        if (key === q.answer) btn.classList.add('is-correct');
        else if (key === picked) btn.classList.add('is-wrong');
      });
    });
    return { correct: correctCount, total: gradableCount, o: oSo };
  }

  // Bang ket qua sau khi nop: diem to + o so cau (xanh dung / do sai / xam chua lam) bam de nhay toi cau, loc chi cau sai
  function mtKetQuaHtml(result) {
    var sai = result.o.filter(function (x) { return x.tt === 'sai'; }).length;
    var trong = result.o.filter(function (x) { return x.tt === 'trong'; }).length;
    var pt = result.total ? Math.round(100 * result.correct / result.total) : 0;
    var loi = pt >= 90 ? 'Xuất sắc! 🎉' : pt >= 70 ? 'Làm tốt lắm! 👏' : pt >= 50 ? 'Khá rồi — xem lời giải các câu sai nhé.' : 'Đọc kỹ lời giải từng câu rồi làm lại nhé, em sẽ tiến bộ!';
    return '<div class="mt-kq-dau">' +
        '<div class="mt-kq-diem" style="--pt:' + pt + '"><b>' + result.correct + '</b><span>/' + result.total + '</span></div>' +
        '<div class="mt-kq-chu"><b>' + loi + '</b>' +
          '<span class="mt-kq-dem"><i class="is-dung"></i>' + result.correct + ' đúng <i class="is-sai"></i>' + sai + ' sai' + (trong ? ' <i class="is-trong"></i>' + trong + ' chưa làm' : '') + '</span>' +
          '<small>Đáp án và lời giải hiện ngay dưới từng câu. Bấm số câu để nhảy tới.</small></div>' +
      '</div>' +
      '<div class="mt-kq-o">' + result.o.map(function (x) {
        return '<button type="button" class="mt-kq-so is-' + x.tt + '" data-mt-toi="' + x.k + '" aria-label="Câu ' + x.n + (x.tt === 'dung' ? ' đúng' : x.tt === 'sai' ? ' sai' : ' chưa làm') + '">' + x.n + '</button>';
      }).join('') + '</div>' +
      (sai + trong ? '<label class="mt-kq-loc"><input type="checkbox" id="mtChiSai"> Chỉ xem câu sai / chưa làm</label>' : '');
  }

  function wbRenderDialoguePics(block) {
    return '<div class="wb-block">' +
      (block.caption ? '<div class="wb-block-caption">' + block.caption + '</div>' : '') +
      '<div class="wb-dlgpic-grid">' +
      block.items.map(function (it, i) {
        return '<div class="wb-dlgpic-card">' +
          '<div class="wb-dlgpic-num">' + (i + 1) + '</div>' +
          '<div class="wb-dlgpic-img"><img src="' + it.img + '" alt="" loading="lazy"></div>' +
          '<div class="wb-dlgpic-lines">' + it.lines.map(function (l) {
            var m = /^\s*([A-ZＡ-Ｚ])\s*[:：]\s*([\s\S]*)$/.exec(l);
            return m ? '<div class="wb-dlg-dong"><b class="wb-dlg-ai">' + m[1] + '</b><span>' + m[2] + '</span></div>' : '<div class="wb-dlg-dong"><span>' + l + '</span></div>';
          }).join('') + '</div>' +
          '</div>';
      }).join('') +
      '</div></div>';
  }

  function renderWbContent() {
    var section = wbSections[wbActiveIdx];
    var wrap = $('#wbContent');
    if (!section) { wrap.innerHTML = ''; return; }
    var snap = wbSaved.secs && wbSaved.secs[wbActiveIdx];
    wbRestoreOrders = snap && snap.match ? snap.match.map(function (m) { return m.order; }) : null;
    var audioHtml = section.audio
      ? '<div class="wb-audio-box"><div class="wb-audio-label">🎧 Audio gốc sách bài tập</div><audio controls preload="none" src="' + section.audio + '"></audio></div>'
      : '';
    var blocksHtml = (section.blocks || []).map(function (block, bi) {
      if (block.type === 'table') return wbRenderTable(block);
      if (block.type === 'photos') return wbRenderPhotos(block);
      if (block.type === 'tones') return wbRenderTones();
      if (block.type === 'blankdrill') return wbRenderBlankdrill(block, wbActiveIdx, bi);
      if (block.type === 'tonemc') return wbRenderTonemc(block, wbActiveIdx, bi);
      if (block.type === 'dialoguepics') return wbRenderDialoguePics(block);
      if (block.type === 'wordlist') return wbRenderWordlist(block);
      if (block.type === 'pymatch') return wbRenderPyMatch(block, wbActiveIdx, bi);
      if (block.type === 'mocktest') return wbRenderMockTest(block, wbActiveIdx, bi);
      return '';
    }).join('');
    wrap.innerHTML = audioHtml + blocksHtml;
    $all('.wb-pymatch-wrap', wrap).forEach(function (wrapEl) {
      var blockId = wrapEl.getAttribute('data-wb-match-id');
      var blockEl = document.getElementById(blockId);
      var pyList = $all('.wb-pymatch-left .mg-item', wrapEl).map(function (el) { return el.textContent; });
      var hzByRi = {};
      $all('.wb-pymatch-right .mg-item', wrapEl).forEach(function (el) { hzByRi[el.getAttribute('data-wpy-ri')] = el.textContent; });
      var block = { items: pyList.map(function (py) { return { py: py }; }) };
      wbMatchSelMap[blockId] = null;
      wbMatchDoneMap[blockId] = new Set();
      $all('.mg-item[data-wpy-li]', wrapEl).forEach(function (btn) {
        btn.addEventListener('click', function () { wbMatchClickLeft(parseInt(btn.getAttribute('data-wpy-li'), 10), blockEl, blockId); });
      });
      $all('.mg-item[data-wpy-ri]', wrapEl).forEach(function (btn) {
        btn.addEventListener('click', function () { wbMatchClickRight(parseInt(btn.getAttribute('data-wpy-ri'), 10), block, blockEl, blockId); });
      });
    });
    var mockTestBlock = (section.blocks || []).filter(function (b) { return b.type === 'mocktest'; })[0];
    if (mockTestBlock) {
      mtAnswers = {};
      mtSubmitted = false;
      $all('.mt-opt', wrap).forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (mtSubmitted) return;
          var qKey = btn.getAttribute('data-mt-q');
          var qEl = btn.closest('.mt-q');
          $all('.mt-opt', qEl).forEach(function (b) { b.classList.remove('is-selected'); });
          btn.classList.add('is-selected');
          mtAnswers[qKey] = btn.getAttribute('data-mt-key');
        });
      });
      $all('.mt-input', wrap).forEach(function (inp) {
        inp.addEventListener('input', function () {
          if (mtSubmitted) return;
          var qKey = inp.getAttribute('data-mt-q');
          if (inp.value.trim()) mtAnswers[qKey] = inp.value.trim(); else delete mtAnswers[qKey];
          rsDebounce('workbook', wbSaveCurrent);
        });
      });
      var submitBtn = $('#mtSubmitBtn');
      if (submitBtn) {
        submitBtn.addEventListener('click', function (ev) {
          if (mtSubmitted) {
            // "Lam lai" de kiem tra: bo phan bai kiem tra da luu, giu cac phan khac
            if (wbSaved.secs[wbActiveIdx]) wbSaved.secs[wbActiveIdx].mt = null;
            mtAnswers = {};
            mtSubmitted = false;
            renderWbContent();
            wbSaveCurrent();
            return;
          }
          mtSubmitted = true;
          var result = mtGrade(mockTestBlock);
          var bar = $('#mtResultBar');
          bar.hidden = false;
          bar.innerHTML = mtKetQuaHtml(result);
          $('.mt-wrap', wrap).classList.add('da-nop');
          $all('[data-mt-toi]', bar).forEach(function (b) {
            b.addEventListener('click', function () {
              var el = $('.mt-q[data-mt-qkey="' + b.getAttribute('data-mt-toi') + '"]', wrap);
              if (!el) return;
              el.hidden = false;
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              el.classList.add('wb-hl');
              setTimeout(function () { el.classList.remove('wb-hl'); }, 1800);
            });
          });
          var loc = $('#mtChiSai', bar);
          if (loc) loc.addEventListener('change', function () { $('.mt-wrap', wrap).classList.toggle('chi-sai', loc.checked); });
          if (ev && ev.isTrusted) setTimeout(function () { bar.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
          recordLessonScore(currentHubLesson, 'workbook-mocktest', { correct: result.correct, total: result.total });
          // ghi tung cau vao tien do chung cua sach bai tap (+ sao cho cau dung)
          var mtBase = $('.mt-wrap', wrap) ? $('.mt-wrap', wrap).getAttribute('data-wbq-base') : null;
          if (mtBase) {
            mtAll(mockTestBlock).filter(function (q) { return q.answer; })
              .forEach(function (q, qi) {
                wbAnswer(mtBase + qi, mtRight(q, mtAnswers[mtKey(mockTestBlock, q)]));
              });
          }
          submitBtn.textContent = '🔄 Làm lại';
        });
      }
    }
    $all('.wb-tonemc-opt', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.wb-tonemc-item');
        if (item.classList.contains('is-done')) return;
        var correct = btn.hasAttribute('data-correct');
        item.setAttribute('data-picked', $all('.wb-tonemc-opt', item).indexOf(btn));
        $all('.wb-tonemc-opt', item).forEach(function (b) {
          b.disabled = true;
          if (b.hasAttribute('data-correct')) b.classList.add('is-correct');
        });
        if (!correct) btn.classList.add('is-wrong');
        item.classList.add('is-done');
        wbAnswer(item.getAttribute('data-wbq'), correct);
      });
    });
    $all('.wb-reveal-btn', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.getAttribute('data-reveal-target'));
        if (!target) return;
        var revealed = target.classList.toggle('is-revealed');
        btn.textContent = revealed ? '🙈 Ẩn đáp án' : '👁️ Xem đáp án & lời giải';
        if (revealed) wbGiaiDien();
      });
    });
    // gan qid cho tung cau de thi thu (theo thu tu cac cau co dap an)
    if (mockTestBlock) {
      var mtWrap = $('.mt-wrap', wrap);
      var base = mtWrap && mtWrap.getAttribute('data-wbq-base');
      var gi = 0;
      mtAll(mockTestBlock).forEach(function (q) {
        if (!q.answer) return;
        var key = mtKey(mockTestBlock, q);
        var qEl = $('.mt-q[data-mt-qkey="' + key + '"]', wrap);
        if (qEl && base) qEl.setAttribute('data-wbq', base + (gi));
        gi++;
      });
    }
    wbBindDrillCheck(wrap);
    wbMarkAnswered(wrap);
    wbRenderProgress();
    wbRestoreOrders = null;
    if (snap) wbApplySnapshot(snap);
  }

  /* ---------------- Vocab practice (danh sach tu + 4 che do quiz) ---------------- */

  var vpZhVoice = null;

  // Chon giong doc tot nhat trong so giong may hoc sinh dang co.
  // - Bo han giong Quang Dong (zh-HK / yue): doc chu Han bang am Quang Dong
  //   se day sai phat am, tha khong doc con hon.
  // - Uu tien quan thoai dai luc (zh-CN), roi den giong Google / giong
  //   "Natural" cua Microsoft vi nghe ro va tu nhien hon giong may cu.
  function vpPickZhVoice() {
    if (!window.speechSynthesis) return null;
    var all = window.speechSynthesis.getVoices() || [];
    var quanThoai = all.filter(function (v) {
      var lang = (v.lang || '').toLowerCase().replace('_', '-');
      if (/^(yue|zh-hk)/.test(lang)) return false;
      return /^zh/.test(lang);
    });
    if (!quanThoai.length) return null;
    function diem(v) {
      var lang = (v.lang || '').toLowerCase().replace('_', '-');
      var ten = (v.name || '').toLowerCase();
      var d = 0;
      if (/^zh-cn|^zh-hans/.test(lang)) d += 100;
      if (/google/.test(ten)) d += 40;
      if (/natural|online|neural/.test(ten)) d += 30;
      if (v.localService === false) d += 10;
      return d;
    }
    return quanThoai.slice().sort(function (a, b) { return diem(b) - diem(a); })[0];
  }

  // Danh sach giong nap khong dong bo, nen chon lai khi trinh duyet bao co them.
  if (window.speechSynthesis) {
    window.speechSynthesis.addEventListener('voiceschanged', function () {
      vpZhVoice = vpPickZhVoice();
    });
  }

  function vpSpeak(text) {
    if (!window.speechSynthesis) { if (window.DocZh) DocZh.doc(text, { m: 'tu' }); return; } // trinh duyet trong Zalo / Facebook… khong co giong doc: DocZh phat file tao san
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    u.rate = 0.9;
    if (!vpZhVoice) vpZhVoice = vpPickZhVoice();
    if (vpZhVoice) u.voice = vpZhVoice;
    window.speechSynthesis.speak(u);
  }

  // Bai hoc data.js khai bao "var vocabData = [...]", "var dialogData = [...]"
  // o top-level; cac bai khac nhau deu dung lai cung ten bien nen khong the
  // <script src> thang vao trang chinh (se bi loi/de lan nhau). Nap qua 1
  // iframe rieng (dung <script src> binh thuong, khong eval, khong script
  // inline - hop le voi CSP); vi la "var" nen no gan thang vao window cua
  // iframe, doc xong la huy iframe.
  var lessonDataCache = {};
  // Ma phien ban tai san do server gan vao the <script src="/js/app.js?v=..."> —
  // dung lai cho cac file du lieu bai hoc tai dong, de CDN/trinh duyet
  // khong dua ban cu sau khi deploy (xem ASSET_VERSION trong server.js).
  // (nay la ma CHUNG cua ca bo file; ?v= rieng cua tung file lay qua window.__assetUrl)
  var ASSET_VERSION = ASSET_V || (function () {
    var s = document.querySelector('script[src*="/js/app.js"]');
    var m = s && s.getAttribute('src').match(/[?&]v=([^&]+)/);
    return m ? m[1] : '';
  })();

  // Nguoi soan hay de dap an dung o cung mot vi tri (vd luon la phuong an 1) -> hoc sinh
  // chon mo cung dung. Dao thu tu phuong an cua cau chon tu va cau hoi doc truoc bai
  // khoa theo mot hoan vi CO DINH cho tung cau (bam theo noi dung cau) — tai lai trang
  // van cung thu tu nen tien do da luu khong bi lech.
  function tronPhuongAn(data) {
    function bam(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
    function dao(q, opts, ans, khoa) {
      if (!Array.isArray(q[opts]) || q[opts].length < 2 || typeof q[ans] !== 'number') return;
      var h = bam(khoa + '|' + q[opts].join('|'));
      var thuTu = q[opts].map(function (_, i) { return i; });
      for (var i = thuTu.length - 1; i > 0; i--) {
        h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
        var j = h % (i + 1), t = thuTu[i]; thuTu[i] = thuTu[j]; thuTu[j] = t;
      }
      // mang song song (pinyin / nghia cua tung phuong an) xao cung thu tu
      [opts, opts + 'Py', opts + 'Vn'].forEach(function (ten) {
        if (!Array.isArray(q[ten]) || q[ten].length !== thuTu.length) return;
        var cu = q[ten].slice();
        q[ten] = thuTu.map(function (k) { return cu[k]; });
      });
      q[ans] = thuTu.indexOf(q[ans]);
    }
    (data.errorFixData || []).forEach(function (q) { dao(q, 'opts', 'ans', q.wrong || ''); });
    // Trac nghiem: du lieu goc luon de dap an dung o vi tri dau (A) — phai xao,
    // khong hoc sinh cu bam A la dung (ap dung cho bai tap, tro choi, kiem tra cuoi bai)
    (data.mcData || []).forEach(function (q) { dao(q, 'opts', 'ans', q.q || ''); });
    (data.dialogData || []).forEach(function (sc) {
      (sc.preQuiz || []).forEach(function (q) { dao(q, 'opts', 'ans', q.q || ''); });
    });
  }

  function loadLessonRawData(lesson) {
    if (lessonDataCache[lesson.fullPageUrl]) return Promise.resolve(lessonDataCache[lesson.fullPageUrl]);
    var dataUrl = window.__assetUrl(lesson.fullPageUrl.replace('/lessons/', '/js/').replace('.html', '-data.js'));
    return new Promise(function (resolve, reject) {
      var iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      document.body.appendChild(iframe);
      var doc = iframe.contentDocument;
      doc.open();
      doc.write('<!doctype html><html><body></body></html>');
      doc.close();
      var script = doc.createElement('script');
      script.src = dataUrl;
      script.onload = function () {
        var data;
        try {
          data = JSON.parse(JSON.stringify({
            wuData: iframe.contentWindow.wuData || [],
            wbData: iframe.contentWindow.wbData || null,
            vocabData: iframe.contentWindow.vocabData || [],
            dialogData: iframe.contentWindow.dialogData || [],
            listenData: iframe.contentWindow.listenData || [],
            speakingData: iframe.contentWindow.speakingData || null,
            matchData: iframe.contentWindow.matchData || [],
            fillData: iframe.contentWindow.fillData || [],
            sortData: iframe.contentWindow.sortData || [],
            errorFixData: iframe.contentWindow.errorFixData || [],
            errorFixMode: iframe.contentWindow.errorFixMode || null,
            mcData: iframe.contentWindow.mcData || [],
            translateData: iframe.contentWindow.translateData || [],
            translateDataRev: iframe.contentWindow.translateDataRev || [],
            writingData: iframe.contentWindow.writingData || null,
            retellData: iframe.contentWindow.retellData || null,
            synonymData: iframe.contentWindow.synonymData || null,
            sgkData: iframe.contentWindow.sgkData || null,
            // Hoc truc quan (truc-quan.js) — chi bai co tools/hsk4v3/bai-N/truc-quan.json
            trucQuanData: iframe.contentWindow.trucQuanData || null
          }));
        } catch (e) {
          document.body.removeChild(iframe);
          reject(e);
          return;
        }
        document.body.removeChild(iframe);
        tronPhuongAn(data);
        tqGanHoiThoai(data);
        lessonDataCache[lesson.fullPageUrl] = data;
        resolve(data);
      };
      script.onerror = function () {
        document.body.removeChild(iframe);
        reject(new Error('Không tải được ' + dataUrl));
      };
      doc.body.appendChild(script);
    });
  }

  // Hoc truc quan cac khoa khac HSK4 (3.0) (tools/truc-quan/gan.js): trucQuanData.hoiThoai.nguoi[i] (mat nhan vat
  // theo sp) va .anh[i] (anh boi canh) -> gan vao dialogData[i] khi bai khoa chua co — giong lesson-engine.js
  function tqGanHoiThoai(data) {
    var H = data && data.trucQuanData && data.trucQuanData.hoiThoai;
    if (!H || !data.dialogData) return;
    data.dialogData.forEach(function (d, i) {
      if (!d) return;
      if (!d.nguoi && H.nguoi && H.nguoi[i] && H.nguoi[i].length) d.nguoi = H.nguoi[i];
      if (!d.anh && H.anh && H.anh[i] && H.anh[i].src) d.anh = H.anh[i].src;
    });
  }

  function loadLessonVocab(lesson) {
    return loadLessonRawData(lesson).then(function (data) {
      srsEnroll(lesson, data.vocabData); // hoc sinh vua mo tu vung bai nay -> dua vao lich on
      return data.vocabData;
    });
  }

  function loadLessonWarmup(lesson) {
    return loadLessonRawData(lesson).then(function (data) { return data.wuData; });
  }

  function loadLessonWorkbook(lesson) {
    return loadLessonRawData(lesson).then(function (data) { return data.wbData; });
  }

  function loadLessonDialog(lesson) {
    // Bai khoa HSK 5–6 co 12–13 cau nghe truoc khi xem bai: hoi 6 cau trai deu tu dau den cuoi bai la du
    return loadLessonRawData(lesson).then(function (data) {
      return (data.dialogData || []).map(function (sc) {
        return sc.preQuiz && sc.preQuiz.length > 8 ? Object.assign({}, sc, { preQuiz: raiDeu(sc.preQuiz, 6) }) : sc;
      });
    });
  }

  // Lay n muc trai deu tu dau den cuoi (giu thu tu) — cho phan nao qua dai
  function raiDeu(ds, n) {
    if (!ds || ds.length <= n) return ds;
    return Array.from({ length: n }, function (_, i) { return ds[Math.round(i * (ds.length - 1) / (n - 1))]; });
  }
  function loadLessonListenData(lesson) {
    return loadLessonRawData(lesson).then(function (data) { return data.listenData; });
  }

  function loadLessonSpeaking(lesson) {
    return loadLessonRawData(lesson).then(function (data) { return data.speakingData; });
  }

  function loadLessonGameData(lesson) {
    return loadLessonRawData(lesson).then(function (data) {
      return {
        match: data.matchData,
        // Moi dang toi da 10 cau cho do ngan; cau du ra van co trong bai kiem tra cuoi bai
        fill: raiDeu(data.fillData, 10),
        sort: data.sortData,
        errfix: raiDeu(data.errorFixData, 10),
        mc: raiDeu(data.mcData, 10),
        sgk: data.sgkData || [],
        errorFixMode: data.errorFixMode
      };
    });
  }

  function loadLessonTranslate(lesson) {
    return loadLessonRawData(lesson).then(function (data) {
      return { vi2zh: data.translateData, zh2vi: data.translateDataRev };
    });
  }

  // Thang toi ten mien am thanh (dung URL ma /audio/* cua may chu chuyen huong toi), bot 1 vong qua Node
  var AUDIO_HOST = 'https://amthanh.hihanchinese.online/audio/audio';
  function audioBaseFor(lesson) {
    var m = lesson.fullPageUrl.match(/\/lessons\/(hsk1-|hsk1v3-|hsk2v3-|hsk3v3-|hsk4v3-|hsk2-|hsk3-|hsk4-|hsk5-|hsk6-|dingshi-)?bai-(\d+)\.html/);
    if (!m) return null;
    return AUDIO_HOST + (m[1] ? '/' + m[1] + 'bai-' + m[2] : '/bai-' + m[2]);
  }

  var VP_TABS = [
    { id: 'list', label: 'Danh sách từ' },
    { id: 'zh-vn', label: 'Trung → Việt' },
    { id: 'vn-zh', label: 'Việt → Trung' },
    { id: 'py-zh', label: 'Pinyin → Hán tự' },
    { id: 'listen-zh', label: 'Nghe → chọn từ' }
  ];
  var vpMode = 'list';
  // 'Thẻ trực quan' va 'Học từng chặng' da bo theo y co (2026-12-26): buoc Tu moi = Danh sach tu + 4 kieu do, hien du 5 nut
  function vpTabs() { return VP_TABS; }
  var vpVocab = [];
  // Cau noi cho So tu (so-tu.js): tu cua the dang xem, bai dang hoc, va dua tu vua danh dau len dau lich on
  window.HyvBai = {
    tu: function (i) { return vpVocab[i] || null; },
    tuZh: function (zh) { for (var i = 0; i < vpVocab.length; i++) if (vpVocab[i] && String(vpVocab[i].zh).replace(/<[^>]*>/g, '').trim() === zh) return vpVocab[i]; return null; },
    bai: function () { return currentHubLesson; },
    uuTien: function (zh) {
      var all = srsAll(), e = all[zh], mai = srsDayAfter(1);
      if (!e) {
        var v = window.HyvBai.tuZh(zh) || {};
        if (!v.vn) return;
        all[zh] = { url: currentHubLesson ? currentHubLesson.fullPageUrl : '', box: 0, due: mai, at: Date.now(), py: v.py, vn: v.vn, hv: v.hv || '' };
      } else if (e.due > mai) e.due = mai;
      else return;
      writeJSON(SRS_KEY, all);
      syncProgressToServer();
    }
  };
  var vpQuiz = null; // {order:[idx...], pos:0, score:0}

  // ---- Hán tự: nét chữ thật (HanziWriter) + luyện viết, gắn ngay trong thẻ từ vựng ----
  var vpHzWriters = {};   // key "vi_hi" -> { w: HanziWriter, el: o chu }
  var vpHzQuizTok = {};   // key -> so hieu luot luyen viet dang dien ra (0 = khong luyen)
  var strokeDataCache = {};
  var hanziWriterLibPromise = null;

  function ensureHanziWriterLib() {
    if (typeof HanziWriter !== 'undefined') return Promise.resolve();
    if (hanziWriterLibPromise) return hanziWriterLibPromise;
    hanziWriterLibPromise = new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = window.__assetUrl('/js/vendor/hanzi-writer.min.js');
      s.onload = function () { resolve(); };
      s.onerror = function () { resolve(); };
      document.head.appendChild(s);
    });
    return hanziWriterLibPromise;
  }

  function strokesUrlFor(lesson) {
    // HSK1: hsk1-bai-N, HSK1 3.0: hsk1v3-bai-N, HSK2: bai-N (khong tien to)
    var m = lesson.fullPageUrl.match(/\/lessons\/(hsk1-|hsk1v3-|hsk2v3-|hsk3v3-)?bai-(\d+)\.html/);
    if (!m) return null;
    return '/js/' + (m[1] || '') + 'bai-' + m[2] + '-strokes.js';
  }

  function loadStrokeData(lesson) {
    var key = lesson.fullPageUrl;
    if (Object.prototype.hasOwnProperty.call(strokeDataCache, key)) return Promise.resolve(strokeDataCache[key]);
    var url = strokesUrlFor(lesson);
    if (!url) { strokeDataCache[key] = null; return Promise.resolve(null); }
    return fetch(window.__assetUrl(url)).then(function (r) {
      if (!r.ok) throw new Error('no strokes');
      return r.text();
    }).then(function (text) {
      var m = text.match(/const STROKE_DATA\s*=\s*(\{[\s\S]*\});?\s*$/);
      var data = m ? JSON.parse(m[1]) : null;
      strokeDataCache[key] = data;
      return data;
    }).catch(function () {
      strokeDataCache[key] = null;
      return null;
    });
  }

  var vpHzObserver = null;

  // Dung het net chu dang chay (khi danh sach tu duoc ve lai, o chu cu da bi go khoi trang)
  function vpResetHzWriters() {
    if (vpHzObserver) { vpHzObserver.disconnect(); vpHzObserver = null; }
    Object.keys(vpHzWriters).forEach(function (k) {
      try { vpHzWriters[k].w.pauseAnimation(); } catch (e) {}
    });
    vpHzWriters = {};
    vpHzQuizTok = {};
  }

  // Net chu tu chay khi o chu lot vao man hinh va tam dung khi cuon qua,
  // de bai nhieu chu khong phai ve cung luc hang chuc hinh dong.
  function vpObserveHzBoxes(root) {
    var boxes = $all('.hz-writer-box', root);
    if (!boxes.length) return;
    Promise.all([ensureHanziWriterLib(), loadStrokeData(currentHubLesson)]).then(function (res) {
      var strokeData = res[1];
      if (!strokeData || typeof HanziWriter === 'undefined') return;
      if (!root.isConnected) return; // danh sach da duoc ve lai trong luc cho tai du lieu
      if (typeof IntersectionObserver === 'undefined') {
        boxes.forEach(function (el) { vpHzShow(el, strokeData); });
        return;
      }
      vpHzObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) vpHzShow(en.target, strokeData);
          else vpHzHide(en.target);
        });
      }, { rootMargin: '120px 0px' });
      boxes.forEach(function (el) { vpHzObserver.observe(el); });
    });
  }

  function vpHzShow(el, strokeData) {
    var key = el.id.replace('vphzw', '');
    var rec = vpHzWriters[key];
    if (rec) {
      if (!vpHzQuizTok[key]) rec.w.resumeAnimation();
      return;
    }
    var parts = key.split('_');
    var v = vpVocab[parseInt(parts[0], 10)];
    var h = v && v.hanzi && v.hanzi[parseInt(parts[1], 10)];
    var charData = h && strokeData[h.c];
    if (!charData) return;
    el.innerHTML = '';
    var w = HanziWriter.create(el, h.c, {
      width: 130, height: 130, padding: 6,
      showOutline: true, strokeAnimationSpeed: 1, delayBetweenStrokes: 280, delayBetweenLoops: 1600,
      strokeColor: '#1f1a17', radicalColor: '#c8372d', outlineColor: '#e6e2da',
      charDataLoader: function () { return charData; }
    });
    vpHzWriters[key] = { w: w, el: el };
    w.loopCharacterAnimation();
  }

  function vpHzHide(el) {
    var key = el.id.replace('vphzw', '');
    var rec = vpHzWriters[key];
    if (rec && !vpHzQuizTok[key]) rec.w.pauseAnimation();
  }

  function vpHzQuiz(vi, hi) {
    var key = vi + '_' + hi;
    var rec = vpHzWriters[key];
    var fb = $('#vphzfb' + key);
    if (!rec) { if (fb) fb.textContent = 'Đang tải dữ liệu nét chữ, thử lại sau giây lát...'; return; }
    var w = rec.w;
    var tok = (vpHzQuizTok[key] || 0) + 1;
    vpHzQuizTok[key] = tok;
    if (fb) fb.textContent = '✏️ Hãy vẽ từng nét vào ô trên nhé!';
    w.quiz({
      onMistake: function () { if (fb) fb.textContent = '❌ Chưa đúng nét, thử lại nhé!'; },
      onCorrectStroke: function () { if (fb) fb.textContent = '✅ Đúng rồi! Vẽ tiếp nét sau...'; },
      onComplete: function (summary) {
        if (fb) fb.textContent = '🎉 Viết xong! (Sai ' + summary.totalMistakes + ' lần)';
        // viet xong thi net chu tu chay lai sau 2 giay
        setTimeout(function () {
          if (vpHzQuizTok[key] !== tok || vpHzWriters[key] !== rec) return;
          vpHzQuizTok[key] = 0;
          w.loopCharacterAnimation();
        }, 2000);
      }
    });
  }

  function vpHzItemHtml(h, vi, hi) {
    return '<div class="hz-item"><div class="hz-writer-wrap">' +
      '<div class="hz-writer-box" id="vphzw' + vi + '_' + hi + '"><span class="hz-fallback">' + h.c + '</span></div>' +
      '<div class="hz-writer-under"><span class="hzw-py">' + h.p + '</span>' +
      '<button type="button" class="hz-quiz-btn" data-hz-quiz="' + vi + '_' + hi + '">✏️ Luyện viết</button>' +
      '</div><div class="hz-quiz-fb" id="vphzfb' + vi + '_' + hi + '"></div></div>' +
      '<div class="hz-info">' +
      '<div class="hz-row"><span class="hz-k">Loại:</span> ' + h.type + ' <span class="hz-strokes">' + h.st + ' nét</span></div>' +
      '<div class="hz-row"><span class="hz-k">Bộ thủ:</span> <span class="hz-rad-dot"></span> <span class="hz-rad">' + h.rad + '</span></div>' +
      '<div class="hz-row"><span class="hz-k">Nghĩa:</span> ' + h.mean + '</div>' +
      '<div class="hz-row"><span class="hz-k">Bút thuận:</span> ' + h.ord + '</div>' +
      '<div class="hz-row"><span class="hz-k">Dễ nhầm:</span> ' + h.cf + '</div>' +
      '</div><div class="hz-tip"><b>💡 Mẹo nhớ:</b> ' + h.tip + '</div>' +
      '<div class="hz-words"><span class="hz-wl">Từ đại diện:</span> ' + h.w + '</div></div>';
  }

  function showVocabPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#vocabPractice').hidden = false;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#vpContent').innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';
    $('#vpSubtitle').textContent = 'Đang tải...';

    rsHideNotice('#vpContent');
    loadLessonVocab(lesson).then(function (vocabData) {
      vpVocab = vocabData;
      var savedMode = rsGet('vocab:mode');
      vpMode = vpTabs().some(function (t) { return t.id === savedMode; }) ? savedMode : 'list';
      vpQuiz = null;
      $('#vpSubtitle').textContent = vocabData.length + ' từ trong bài học này';
      renderVpTabs();
      renderVpContent();
    }).catch(function () {
      $('#vpContent').innerHTML = '<p style="color:var(--color-gray-500);">Không tải được dữ liệu từ vựng của bài này.</p>';
    });

    $('#vocabPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
    khiCo('QuaNhanh', function () { if (currentHubLesson === lesson && !$('#vocabPractice').hidden) window.QuaNhanh.buoc('vocab', levelId, lesson); }); // ⚡ Qua nhanh (qua-nhanh.js)
  }

  function renderVpTabs() {
    var wrap = $('#vpTabs');
    wrap.innerHTML = '';
    vpTabs().forEach(function (t) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vp-tab' + (t.id === vpMode ? ' active' : '');
      btn.textContent = t.label;
      btn.addEventListener('click', function () {
        vpMode = t.id;
        vpQuiz = null;
        rsHideNotice('#vpContent');
        rsSet('vocab:mode', t.id === 'list' ? null : t.id);
        renderVpTabs();
        renderVpContent();
      });
      wrap.appendChild(btn);
    });
  }

  function renderVpContent() {
    if (vpMode === 'list') {
      renderVpList();
    } else {
      renderVpQuiz(vpMode);
    }
  }

  // Khoi giai nghia/cach dung/collocation chi hien khi tu vung co field
  // "explain" — dung cho tu vung kieu moi (hien tai la HSK3), khong anh
  // huong den cac bai HSK1/HSK2/HSK1(3.0) van dung du lieu cu.
  function vpWordRichHtml(v) {
    if (!v.explain) return '';
    var explainHtml = v.explain.length > 1
      ? '<ol class="vp-explain-list">' + v.explain.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ol>'
      : '<div class="vp-explain-text">' + v.explain[0] + '</div>';
    var usageHtml = v.usage ? '<div class="vp-word-usage"><span class="vp-usage-label">Cách dùng:</span> ' + v.usage + '</div>' : '';
    var colloHtml = (v.collo && v.collo.length)
      ? '<div class="vp-word-collo"><div class="vp-collo-label">Ví dụ cụm từ:</div><div class="vp-collo-chips">' +
          v.collo.map(function (c) { return '<span class="vp-collo-chip hanzi">' + c + '</span>'; }).join('') +
        '</div></div>'
      : '';
    return '<div class="vp-word-explain"><div class="vp-explain-label">Nghĩa:</div>' + explainHtml + '</div>' + usageHtml + colloHtml;
  }

  // Voi tu vung kieu moi, hien ca 3 cau vi du (danh so) thay vi chi 1 cau
  // nhu truoc — khop voi bang cach trinh bay tu vung moi.
  // opts.alwaysPy: pinyin luon hien (bo qua nut tat pinyin toan trang).
  // opts.hideVn:   nghia tieng Viet cua vi du an sau nut "Xem nghia".
  // Phan pinyin + nghia cua MOT cau vi du. Voi HSK4 (opts.hideVn) ca hai deu
  // an sau nut "Xem pinyin & nghia" de hoc sinh tu doc/tu dich truoc.
  function vpExampleDetailHtml(ex, opts) {
    var pyCls = 'vp-word-py' + (opts && opts.alwaysPy ? ' py-always' : '');
    var pyHtml = '<div class="' + pyCls + '">' + ex.py + '</div>';
    if (!opts || !opts.hideVn) return pyHtml + '<div class="vp-word-vn">' + ex.vn + '</div>';
    return '<button type="button" class="vp-ex-vn-btn" data-ex-vn-toggle>👁 Xem pinyin &amp; nghĩa</button>' +
      '<div class="vp-ex-detail" hidden>' + pyHtml + '<div class="vp-word-vn vp-ex-vn">' + ex.vn + '</div></div>';
  }

  function vpWordAllExamplesHtml(v, opts) {
    var list = v.exList || [];
    if (!list.length) return '';
    var items = list.map(function (ex) {
      return '<li><div class="vp-word-row"><span class="vp-word-zh hanzi" style="font-size:1.15rem;">' + ex.zh + '</span>' +
        '<button type="button" class="vp-speak-btn" data-speak="' + ex.zh.replace(/"/g, '&quot;') + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button></div>' +
        vpExampleDetailHtml(ex, opts) + '</li>';
    }).join('');
    return '<div class="vp-word-example vp-word-examples-all"><div class="vp-examples-label">Ví dụ:</div><ol class="vp-examples-list">' + items + '</ol></div>';
  }

  // ══════════════════════════════════════════════════════════
  // TỪ MỚI HSK 4 — một từ một ô (bố cục theo slide giảng của cô)
  // ----------------------------------------------------------
  // Dung CHUNG lop CSS .h4-* voi trang bai hoc /lessons/hsk4-bai-N.html,
  // nhung o day la ban cho HOC SINH TU HOC: phan luyen dich giu nguyen o
  // go bai cua minh roi moi mo dap an, thay vi chi bam xem nhu tren lop.
  // Khong hien chiet tu Han tu — len HSK 4 hoc sinh da thuoc mat chu.
  // ══════════════════════════════════════════════════════════
  function vpIsHsk4() {
    return !!(currentHubLesson && /\/(?:hsk(?:[1345]|[1234]v3)-)?bai-\d+\.html/.test(currentHubLesson.fullPageUrl || ''));
  }

  function vpH4Say(t) {
    return '<button type="button" class="h4-spk" data-speak="' + String(t).replace(/"/g, '&quot;') + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button>';
  }

  function vpH4Collo(v) {
    var list = (v.colloFull && v.colloFull.length)
      ? v.colloFull
      : (v.collo || []).map(function (c) { return { zh: c, py: '', vn: '' }; });
    if (!list.length) return '';
    var coDayDu = list.some(function (c) { return c.py || c.vn; });
    if (!coDayDu) {
      // Bai chua soan pinyin/nghia cho phan ket hop tu: hien dang the cho gon,
      // khong dung bang rong 3 cot.
      return '<div class="h4-chips">' + list.map(function (c) {
        return '<span class="h4-chip">' + c.zh + '</span>';
      }).join('') + '</div>';
    }
    return '<table class="h4-tb"><thead><tr><th>Tiếng Trung</th><th>Pinyin</th><th>Nghĩa tiếng Việt</th></tr></thead><tbody>' +
      list.map(function (c) {
        return '<tr><td class="h4-tb-zh">' + c.zh + '</td><td class="h4-tb-py">' + (c.py || '') + '</td><td class="h4-tb-vn">' + (c.vn || '') + '</td></tr>';
      }).join('') + '</tbody></table>';
  }

  function vpH4Patterns(v) {
    if (!v.patterns || !v.patterns.length) return '';
    return '<div class="h4-sec-h"><span class="h4-sec-zh">句型</span> Cấu trúc câu</div>' +
      '<div class="h4-pats">' + v.patterns.map(function (p) {
        // Co dong 句型 chi co mot ve (vi du mot luu y ✗/✓) — khong in mui ten rong
        return '<div class="h4-pat"><div class="h4-pat-s">' + p.s + '</div>' +
          (p.m ? '<div class="h4-pat-m">→ ' + p.m + '</div>' : '') + '</div>';
      }).join('') + '</div>';
  }

  function vpH4Examples(v) {
    var list = v.exList || [];
    if (!list.length) return '';
    return '<div class="h4-block"><div class="h4-sec-h"><span class="h4-sec-zh">例句</span> Ví dụ</div>' +
      list.map(function (e, i) {
        return '<div class="h4-ex">' +
          '<span class="h4-ex-no">' + (i + 1) + '</span>' +
          '<div class="h4-ex-body">' +
            '<div class="h4-ex-zh">' + e.zh + ' ' + vpH4Say(e.zh) + '</div>' +
            '<div class="h4-ex-py">' + (e.py || '') + '</div>' +
            '<button type="button" class="h4-peek" data-h4-peek>Xem nghĩa ▾</button>' +
            '<div class="h4-ex-vn" hidden>' + (e.vn || '') + '</div>' +
          '</div></div>';
      }).join('') + '</div>';
  }

  function renderVpListHsk4() {
    // Chi HSK 3 giu chiet tu Han tu; HSK 4 tro len da bo
    // HSK 1 va HSK 3 con dang hoc mat chu, nen giu khoi chiet tu Han tu
    var giuHanTu = !!(currentHubLesson && /\/(?:hsk(?:[13]|[1234]v3)-)?bai-\d+\.html/.test(currentHubLesson.fullPageUrl || ''));
    var wrap = $('#vpContent');
    wrap.innerHTML =
      '<div class="h4-list">' +
        '<div class="h4-tools">' +
          '<button type="button" class="h4-tool" data-h4-all="1">Mở tất cả</button>' +
          '<button type="button" class="h4-tool" data-h4-all="0">Thu gọn</button>' +
          '<span class="h4-tools-hint">Bấm vào từ để mở phần chi tiết</span>' +
        '</div>' +
        vpVocab.map(function (v, vi) {
          var img = v.img
            ? '<img class="h4-card-img" src="' + v.img + '" alt="' + String(v.vn || '').replace(/"/g, '&quot;') + '" loading="lazy" decoding="async" onerror="this.remove()">'
            : '';
          var ghiChu = v.note || (v.explain && v.explain[0]) || '';
          return '<article class="h4-word" data-i="' + vi + '">' +
            '<button type="button" class="h4-bar" aria-expanded="false">' +
              '<span class="h4-no">' + (v.n != null ? v.n : vi + 1) + '</span>' +
              '<span class="h4-zh">' + v.zh + '</span>' +
              '<span class="h4-py">' + v.py + '</span>' +
              (v.pos ? '<span class="h4-pos" data-pos="' + v.pos + '">' + v.pos + '</span>' : '<span class="h4-pos"></span>') +
              '<span class="h4-vn">' + v.vn + '</span>' +
              '<span class="h4-caret">▾</span>' +
            '</button>' +
            '<div class="h4-panel" hidden>' +
              '<div class="h4-top">' +
                '<div class="h4-card">' + img +
                  '<div class="h4-card-py">' + v.py + '</div>' +
                  '<div class="h4-card-zh">' + v.zh + ' ' + vpH4Say(v.zh) + '</div>' +
                  (v.pos ? '<div class="h4-card-pos">' + v.pos + '</div>' : '') +
                  '<div class="h4-card-vn">' + v.vn + '</div>' +
                  (v.hv ? '<div class="h4-card-hv">Hán–Việt: <b>' + v.hv + '</b></div>' : '') +
                  (ghiChu ? '<div class="h4-card-note">' + ghiChu + '</div>' : '') +
                '</div>' +
                '<div class="h4-right">' +
                  // HSK 1 bai dau von tu qua it, co tu chua ghep duoc cum nao —
                  // khong in tieu de 搭配 de khoi de lai mot muc trong
                  ((v.colloFull && v.colloFull.length) || (v.collo && v.collo.length)
                    ? '<div class="h4-sec-h"><span class="h4-sec-zh">搭配</span> Kết hợp từ</div>' : '') +
                  vpH4Collo(v) +
                  vpH4Patterns(v) +
                  (v.usage && !(v.patterns && v.patterns.length) ? '<div class="h4-usage"><b>Cách dùng:</b> ' + v.usage + '</div>' : '') +
                '</div>' +
              '</div>' +
              vpH4Examples(v) +
              // HSK 3 giu khoi chiet tu Han tu, dat cuoi cung: doc nghia va
              // cach dung truoc, xong moi soi tung chu
              (giuHanTu && v.hanzi && v.hanzi.length
                ? '<div class="h4-block"><div class="h4-sec-h"><span class="h4-sec-zh">汉字</span> Chiết tự Hán tự (' + v.hanzi.length + ' chữ)</div>' +
                  '<div class="hz-panel open" id="vphzp' + vi + '">' +
                  v.hanzi.map(function (h, hi) { return vpHzItemHtml(h, vi, hi); }).join('') + '</div></div>'
                : '') +
              // Luyen dich: giu o go bai cua hoc sinh (khac trang may chieu tren lop)
              (v.checkList
                ? '<div class="h4-block"><div class="h4-sec-h"><span class="h4-sec-zh">翻译练习</span> Luyện dịch Việt → Trung</div>' +
                    v.checkList.map(function (c, ci) { return renderVpCheckHtml(c, vi + '_' + ci); }).join('') +
                  '</div>'
                : (v.check ? renderVpCheckHtml(v.check, vi) : '')) +
            '</div>' +
          '</article>';
        }).join('') +
      '</div>';

    var list = wrap.firstChild;
    list.addEventListener('click', function (e) {
      var peek = e.target.closest('[data-h4-peek]');
      if (peek) {
        var box = peek.nextElementSibling;
        box.hidden = !box.hidden;
        peek.textContent = box.hidden ? peek.textContent.replace('▴', '▾') : peek.textContent.replace('▾', '▴');
        return;
      }
      var bar = e.target.closest('.h4-bar');
      if (!bar) return;
      var art = bar.closest('.h4-word');
      var mo = art.classList.toggle('is-open');
      art.querySelector('.h4-panel').hidden = !mo;
      bar.setAttribute('aria-expanded', mo ? 'true' : 'false');
    });
    $all('[data-h4-all]', list).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mo = btn.getAttribute('data-h4-all') === '1';
        $all('.h4-word', list).forEach(function (a) {
          a.classList.toggle('is-open', mo);
          a.querySelector('.h4-panel').hidden = !mo;
          a.querySelector('.h4-bar').setAttribute('aria-expanded', mo ? 'true' : 'false');
        });
      });
    });
    $all('[data-speak]', list).forEach(function (btn) {
      btn.addEventListener('click', function (e) { e.stopPropagation(); vpSpeak(btn.getAttribute('data-speak')); });
    });
    $all('[data-hz-quiz]', list).forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var parts = btn.getAttribute('data-hz-quiz').split('_');
        vpHzQuiz(parseInt(parts[0], 10), parseInt(parts[1], 10));
      });
    });
    if (giuHanTu) vpObserveHzBoxes(list);
    wireVpCheckWidgets(list);
  }

  function renderVpList() {
    vpResetHzWriters();
    if (vpIsHsk4()) return renderVpListHsk4();
    var wrap = $('#vpContent');
    wrap.innerHTML = '<div class="vp-list-grid"></div>';
    var grid = wrap.firstChild;
    // Tu HSK 4 tro len da re sang renderVpListHsk4() o tren, nen nhanh nay
    // chi con phuc vu HSK 1-3 / YCT: pinyin theo nut tat-bat chung cua trang,
    // nghia tieng Viet cua vi du hien luon.
    var opts = {};
    var pyCls = 'vp-word-py';
    vpVocab.forEach(function (v, vi) {
      var ex = v.exList && v.exList[0];
      var card = document.createElement('div');
      card.className = 'vp-word-card';
      var hzs = (v.hanzi || []).map(function (h, hi) { return vpHzItemHtml(h, vi, hi); }).join('');
      // Anh minh hoa (neu bai hoc co) hien ben canh chu Han, giong the tu dien.
      var imgHtml = v.img
        ? '<img class="vp-word-img" src="' + v.img + '" alt="' + String(v.vn || '').replace(/"/g, '&quot;') + '" loading="lazy" decoding="async" onerror="this.remove()">'
        : '';
      card.innerHTML =
        imgHtml +
        '<div class="vp-word-row"><span class="vp-word-zh hanzi">' + v.zh + '</span><button type="button" class="vp-speak-btn" data-speak="' + v.zh.replace(/"/g, '&quot;') + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button></div>' +
        '<div class="' + pyCls + '">' + v.py + '</div>' +
        (v.hv ? '<div class="vp-word-hv">Hán Việt: <b>' + v.hv + '</b></div>' : '') +
        '<div class="vp-word-vn">' + v.vn + '</div>' +
        (v.pos ? '<span class="vp-word-pos">' + v.pos + '</span>' : '') +
        vpWordRichHtml(v) +
        (v.explain ? vpWordAllExamplesHtml(v, opts) : (ex ? '<div class="vp-word-example"><div class="vp-word-row"><span class="vp-word-zh hanzi" style="font-size:1.3rem;">' + ex.zh + '</span><button type="button" class="vp-speak-btn" data-speak="' + ex.zh.replace(/"/g, '&quot;') + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button></div>' + vpExampleDetailHtml(ex, opts) + '</div>' : '')) +
        (hzs ? '<div class="vc-hz"><div class="vp-examples-label">🀄 Hán tự (' + v.hanzi.length + ' chữ)</div><div class="hz-panel open" id="vphzp' + vi + '">' + hzs + '</div></div>' : '') +
        (v.checkList ? v.checkList.map(function (c, ci) { return renderVpCheckHtml(c, vi + '_' + ci); }).join('') : (v.check ? renderVpCheckHtml(v.check, vi) : ''));
      grid.appendChild(card);
    });
    $all('[data-speak]', grid).forEach(function (btn) {
      btn.addEventListener('click', function () { vpSpeak(btn.getAttribute('data-speak')); });
    });
    $all('[data-ex-vn-toggle]', grid).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var panel = btn.nextElementSibling;
        if (!panel) return;
        var show = panel.hidden;
        panel.hidden = !show;
        btn.textContent = show ? '🙈 Ẩn pinyin & nghĩa' : '👁 Xem pinyin & nghĩa';
        btn.classList.toggle('open', show);
      });
    });
    $all('[data-hz-quiz]', grid).forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var parts = btn.getAttribute('data-hz-quiz').split('_');
        vpHzQuiz(parseInt(parts[0], 10), parseInt(parts[1], 10));
      });
    });
    vpObserveHzBoxes(grid);
    wireVpCheckWidgets(grid);
  }

  // Khung luyện dịch nho nhỏ gắn ngay dưới mỗi thẻ từ vựng: học sinh tự gõ
  // bản dịch, bấm "Xem đáp án mẫu" để đối chiếu ngay (khong tu dong cham diem).
  function renderVpCheckHtml(check, vi) {
    var isZh = check.promptLang === 'zh';
    return '<div class="vp-check-box">' +
      '<div class="vp-check-label">✏️ Luyện dịch câu này</div>' +
      '<div class="vp-check-q' + (isZh ? ' hanzi' : '') + '">' + check.prompt + '</div>' +
      // Goi y cap lien tu (VD 不仅……也……) — giong cach cac slide giang nhac bai
      (check.pair ? '<span class="h4-pair">' + check.pair + '</span>' : '') +
      '<textarea class="vp-check-input" data-check-input="' + vi + '" rows="2" placeholder="Nhập bản dịch của em..."></textarea>' +
      '<button type="button" class="vp-check-btn" data-check-reveal="' + vi + '">Xem đáp án mẫu</button>' +
      '<div class="vp-check-answer" data-check-answer="' + vi + '" hidden>' +
        '<strong>Đáp án mẫu:</strong> <span class="hanzi">' + check.answer + '</span>' +
        (check.answerPy ? '<div class="vp-check-py">' + check.answerPy + '</div>' : '') +
        (check.note ? '<div class="vp-check-note">💡 ' + check.note + '</div>' : '') +
      '</div>' +
    '</div>';
  }

  function wireVpCheckWidgets(grid) {
    $all('[data-check-reveal]', grid).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = btn.getAttribute('data-check-reveal');
        var panel = grid.querySelector('[data-check-answer="' + idx + '"]');
        if (panel) panel.hidden = false;
        btn.disabled = true;
      });
    });
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  // ══════════════════════════════════════════
  // THANH TIẾN ĐỘ DÙNG CHUNG (progress bar) — gắn vào MỌI màn luyện tập có
  // chấm đúng/sai: từ vựng, hội thoại, nghe, dịch, game, ngữ pháp. Mỗi câu
  // là 1 ô vuông nhỏ: xanh = đúng, đỏ = sai, xám = chưa làm. Làm đúng liên
  // tiếp ≥3 câu thì hiện lời cổ vũ ngẫu nhiên.
  // ══════════════════════════════════════════
  var PGB_PRAISE = ['Làm tốt lắm! 🎉', 'Xuất sắc, phát huy nhé! 🌟', 'Chuẩn không cần chỉnh! 👏', 'Quá đỉnh! 🔥', 'Giỏi quá đi! 💪', 'Đúng liên tục rồi đó! ✨'];
  var pgbState = {}; // id -> { results:[true/false/null...], streak:0 }

  function pgbInit(id, total) {
    pgbState[id] = { results: new Array(total).fill(null), streak: 0 };
  }

  function pgbHtml(id, total) {
    if (!pgbState[id]) pgbInit(id, total);
    return '<div class="pgb-wrap">' +
      '<div class="pgb-head"><span class="pgb-score" id="' + id + '-score">0/' + total + ' đúng</span><span class="pgb-praise" id="' + id + '-praise"></span></div>' +
      '<div class="pgb-track" id="' + id + '-track"></div>' +
      '</div>';
  }

  function pgbPaint(id) {
    var st = pgbState[id];
    if (!st) return;
    var scoreEl = $('#' + id + '-score');
    var trackEl = $('#' + id + '-track');
    var correct = st.results.filter(function (r) { return r === true; }).length;
    if (scoreEl) scoreEl.textContent = correct + '/' + st.results.length + ' đúng';
    if (trackEl) {
      trackEl.innerHTML = st.results.map(function (r) {
        var cls = r === true ? 'pgb-seg-correct' : r === false ? 'pgb-seg-wrong' : 'pgb-seg-empty';
        return '<span class="pgb-seg ' + cls + '"></span>';
      }).join('');
    }
  }

  function pgbRecord(id, index, isCorrect, praiseThreshold) {
    var st = pgbState[id];
    if (!st) return;
    demCauNgayHoc();
    sfxQueue(isCorrect ? 'correct' : 'wrong');
    // +1 sao ngay khi dung (moi o cau cua moi bai chi duoc thuong lan dau)
    if (isCorrect && window.hwStarAnswer) {
      window.hwStarAnswer((currentHubLesson ? currentHubLesson.fullPageUrl : location.pathname) + '|' + id + '|' + index);
    }
    st.results[index] = isCorrect;
    if (isCorrect) st.streak++; else st.streak = 0;
    pgbPaint(id);
    var praiseEl = $('#' + id + '-praise');
    if (praiseEl) {
      if (st.streak >= (praiseThreshold || 3)) {
        praiseEl.textContent = PGB_PRAISE[Math.floor(Math.random() * PGB_PRAISE.length)];
        praiseEl.classList.add('show');
        setTimeout(function () { praiseEl.classList.remove('show'); }, 2200);
      } else {
        praiseEl.classList.remove('show');
      }
    }
  }

  function renderVpQuiz(mode) {
    var rsKey = 'vocab:q:' + mode;
    if (!vpQuiz) {
      var saved = rsGet(rsKey);
      if (saved && Array.isArray(saved.order) && saved.order.length === vpVocab.length && saved.pos > 0 && saved.pos < saved.order.length) {
        vpQuiz = { order: saved.order.slice(), pos: saved.pos, score: saved.score || 0 };
        pgbLoad('vpq', saved.results, vpQuiz.order.length);
        rsNotice('#vpContent', 'Tiếp tục từ câu <b>' + (saved.pos + 1) + '/' + saved.order.length + '</b> · đúng ' + (saved.score || 0) + ' câu.', function () {
          rsClear(rsKey);
          vpQuiz = null;
          renderVpQuiz(mode);
        });
      } else {
        vpQuiz = { order: shuffle(vpVocab.map(function (_, i) { return i; })), pos: 0, score: 0 };
        pgbInit('vpq', vpQuiz.order.length);
      }
    }
    var wrap = $('#vpContent');
    if (vpQuiz.pos >= vpQuiz.order.length) {
      rsClear(rsKey);
      rsHideNotice('#vpContent');
      recordLessonScore(currentHubLesson, 'vocab', { correct: vpQuiz.score, total: vpQuiz.order.length });
      wrap.innerHTML =
        '<div class="vp-quiz-done"><strong>' + vpQuiz.score + '/' + vpQuiz.order.length + '</strong>' +
        '<p style="color:var(--color-gray-600);margin-bottom:var(--space-5);">Em đã hoàn thành lượt luyện tập này.</p>' +
        '<button type="button" class="btn btn-primary" id="vpRestart">Luyện lại</button></div>';
      $('#vpRestart').addEventListener('click', function () { rsClear(rsKey); vpQuiz = null; renderVpQuiz(mode); });
      return;
    }

    var total = vpQuiz.order.length;
    var idx = vpQuiz.order[vpQuiz.pos];
    var word = vpVocab[idx];
    var distractors = nhieuKhac(vpVocab, word, 3, mode === 'zh-vn' ? ['vn', 'zh'] : mode === 'py-zh' ? ['zh', 'py'] : ['zh', 'vn']);
    var options = shuffle([word].concat(distractors));

    var promptHtml;
    if (mode === 'zh-vn') {
      promptHtml = '<div class="vp-quiz-prompt-zh hanzi">' + word.zh + '<button type="button" class="vp-speak-btn" data-speak="' + word.zh.replace(/"/g, '&quot;') + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button></div><div class="vp-quiz-prompt-py">' + word.py + '</div>';
    } else if (mode === 'vn-zh') {
      promptHtml = '<div class="vp-quiz-prompt-vn">' + word.vn + '</div>';
    } else if (mode === 'py-zh') {
      promptHtml = '<div class="vp-quiz-prompt-vn">' + word.py + '</div>';
    } else {
      promptHtml = '<button type="button" class="vp-quiz-play-btn" data-speak="' + word.zh.replace(/"/g, '&quot;') + '">' + uiIcon('loa') + 'Nghe</button>';
    }

    // Dap an la chu Han thi danh dau "hanzi" de CSS phong to va dung font serif —
    // nhung o che do Trung → Viet thi dap an la tieng Viet, khong danh dau.
    var optionIsZh = mode !== 'zh-vn';
    var optionsHtml = options.map(function (opt, i) {
      var label;
      if (mode === 'zh-vn') label = opt.vn;
      else if (mode === 'vn-zh') label = opt.zh;
      else if (mode === 'py-zh') label = opt.zh;
      else label = opt.zh + ' <span class="py-inline">(' + opt.py + ')</span>';
      return '<button type="button" class="vp-option-btn' + (optionIsZh ? ' hanzi' : '') + '" data-idx="' + i + '">' + label + '</button>';
    }).join('');

    wrap.innerHTML =
      pgbHtml('vpq', total) +
      '<div class="vp-quiz-counter">Câu ' + (vpQuiz.pos + 1) + '/' + total + '</div>' +
      '<div class="vp-quiz-card">' +
        '<div class="vp-quiz-prompt">' + promptHtml + '</div>' +
        '<div class="vp-quiz-options">' + optionsHtml + '</div>' +
      '</div>';
    pgbPaint('vpq');

    $all('[data-speak]', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () { vpSpeak(btn.getAttribute('data-speak')); });
    });
    if (mode === 'listen-zh') vpSpeak(word.zh);

    $all('.vp-option-btn', wrap).forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        var isCorrect = options[i] === word;
        $all('.vp-option-btn', wrap).forEach(function (b, j) {
          b.disabled = true;
          if (options[j] === word) b.classList.add('is-correct');
          else if (j === i) b.classList.add('is-wrong');
        });
        if (isCorrect) vpQuiz.score++;
        srsSignal(word.zh, isCorrect);
        pgbRecord('vpq', vpQuiz.pos, isCorrect);
        rsSet(rsKey, { order: vpQuiz.order, pos: vpQuiz.pos + 1, score: vpQuiz.score, results: pgbSnap('vpq') });
        setTimeout(function () {
          vpQuiz.pos++;
          renderVpQuiz(mode);
        }, 700);
      });
    });
  }

  /* ---------------- On tap tong hop (tron tu vung nhieu bai, moi 3 bai 1 luot on) ---------------- */

  var RV_ROUNDS = [
    { id: 1, label: 'Ôn từ vựng', desc: 'Xem lại toàn bộ từ vựng của các bài trước khi vào kiểm tra.' },
    { id: 2, label: 'Chọn đúng nghĩa', desc: 'Nhìn chữ Hán, chọn nghĩa tiếng Việt phù hợp.' },
    { id: 3, label: 'Nhớ Pinyin', desc: 'Không nhìn đáp án, nhận diện âm đọc có thanh điệu.' },
    { id: 4, label: 'Điền từ theo câu', desc: 'Dùng ngữ cảnh để chọn đúng từ còn thiếu.' },
    { id: 5, label: 'Kiểm tra tổng hợp', desc: 'Trộn nghĩa, Pinyin và câu ví dụ trong một lượt.' },
    { id: 6, label: 'Từ cần ôn lại', desc: 'Ôn lại các từ em đã trả lời sai hoặc chưa nắm chắc.' }
  ];

  var rvVocab = [];
  var rvQuiz = {};
  var rvRound = 2;
  // Tu da tra loi sai o bat ky vong nao — luu theo chu Han (w.zh) de con
  // ghi duoc vao localStorage, va nho lau dai giua cac lan hoc (khong mat
  // khi tat trinh duyet). rvGroupKey xac dinh "on tap nay la cua nhom bai nao".
  var rvWrongWords = new Set();
  var rvGroupKey = '';

  function rvMakeGroupKey(levelId, lessonNumbers) {
    return levelId + ':' + lessonNumbers.slice().sort(function (a, b) { return a - b; }).join(',');
  }

  function rvLoadWrongWords(groupKey) {
    var all = readJSON(STORAGE_KEYS.reviewWrongWords, {});
    return new Set(all[groupKey] || []);
  }

  function rvSaveWrongWords() {
    var all = readJSON(STORAGE_KEYS.reviewWrongWords, {});
    all[rvGroupKey] = Array.from(rvWrongWords);
    writeJSON(STORAGE_KEYS.reviewWrongWords, all);
    syncProgressToServer();
  }

  function loadReviewVocab(levelId, lessonNumbers) {
    var lessons = (APP_DATA.lessons && APP_DATA.lessons[levelId]) || [];
    var targets = lessonNumbers.map(function (n) {
      var found = null;
      lessons.forEach(function (l) { if (l.number === n) found = l; });
      return found;
    }).filter(Boolean);
    return Promise.all(targets.map(function (lesson) {
      return loadLessonVocab(lesson).then(function (vocab) {
        return vocab.map(function (w) {
          var copy = Object.assign({}, w);
          copy.__lessonNumber = lesson.number;
          return copy;
        });
      });
    })).then(function (arrays) {
      var all = [];
      arrays.forEach(function (arr) { all = all.concat(arr); });
      return shuffle(all);
    });
  }

  // 2026-12-11: chon tu gay nhieu KHONG trung voi dap an dung theo cac 'khoa' (nhan hien tren nut / de bai):
  // vd hoi pinyin 'tā' thi khong lay 他 lan 她 cung luc; 2 dap an khong bao gio hien giong nhau.
  function nhieuKhac(pool, dung, n, khoa) {
    function k(w, f) { return String(w[f] || '').normalize('NFC').replace(/\s+/g, '').toLowerCase(); }
    var da = {};
    khoa.forEach(function (f) { da[f + '|' + k(dung, f)] = 1; });
    return shuffle(pool.filter(function (w) { return w !== dung; })).filter(function (w) {
      for (var i = 0; i < khoa.length; i++) { var v = k(w, khoa[i]); if (!v || da[khoa[i] + '|' + v]) return false; }
      khoa.forEach(function (f) { da[f + '|' + k(w, f)] = 1; });
      return true;
    }).slice(0, n);
  }

  function rvPickDistractors(pool, exclude, count) {
    return shuffle(pool.filter(function (w) { return w !== exclude; })).slice(0, count);
  }

  // Tim 1 cau vi du that (exList) co chua nguyen van tu can hoi, roi cat
  // thanh pre/post de tao cau dien-tu-vao-cho-trong — khong bia cau moi.
  function rvClozeFor(word) {
    var list = word.exList || [];
    for (var i = 0; i < list.length; i++) {
      var ex = list[i];
      if (ex && ex.zh && ex.zh.indexOf(word.zh) !== -1) {
        var idx = ex.zh.indexOf(word.zh);
        return { pre: ex.zh.slice(0, idx), post: ex.zh.slice(idx + word.zh.length), vn: ex.vn };
      }
    }
    return null;
  }

  // Dong co dung chung cho ca 4 vong kiem tra (nghia / pinyin / dien-cau / tron):
  // moi vong chi khac nhau o cach lay "tu dung" tu 1 item va cach hien thi de bai.
  function rvQuizStep(pgbId, state, wordOf, promptHtmlOf, optionLabelOf, isZhOptionOf, onDone) {
    var wrap = $('#rvContent');
    var total = state.items.length;
    if (state.pos >= total) {
      // Xong 1 luot on tap = 1 ngay hoc; luot "On 10 tu cu" con la viec (1) cua nhiem vu hom nay
      if (total > 0) markStudyDay();
      if (rvDaily && pgbId === 'rvqmeaning' && total > 0) taskMark('review');
      wrap.innerHTML = '<div class="vp-quiz-done"><strong>' + state.score + '/' + total + '</strong>' +
        '<p style="color:var(--color-gray-600);margin-bottom:var(--space-5);">Em đã hoàn thành lượt ôn tập này.</p>' +
        '<button type="button" class="btn btn-primary" id="rvRetryBtn">Luyện lại</button></div>';
      $('#rvRetryBtn').addEventListener('click', onDone);
      return;
    }
    var item = state.items[state.pos];
    var word = wordOf(item);
    // Khong de 2 dap an hien GIONG NHAU (vd 他/她/它 deu 'tā', 的/得 'de'): bo tu nhieu co nhan trung nhan dap an dung / nhan khac
    var nhanCo = {}, nhan = function (w) { return String(optionLabelOf(item, w) || '').normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase(); };
    nhanCo[nhan(word)] = 1;
    var distractors = shuffle(rvVocab.filter(function (w) { return w !== word; })).filter(function (w) {
      var k = nhan(w); if (!k || nhanCo[k]) return false; nhanCo[k] = 1; return true;
    }).slice(0, 3);
    var options = shuffle([word].concat(distractors));
    var isZh = isZhOptionOf(item);
    var optionsHtml = options.map(function (opt, i) {
      return '<button type="button" class="vp-option-btn' + (isZh ? ' hanzi' : '') + '" data-idx="' + i + '">' + optionLabelOf(item, opt) + '</button>';
    }).join('');
    wrap.innerHTML = pgbHtml(pgbId, total) +
      '<div class="vp-quiz-counter">Câu ' + (state.pos + 1) + '/' + total + '</div>' +
      '<div class="vp-quiz-card">' + promptHtmlOf(item) + '<div class="vp-quiz-options">' + optionsHtml + '</div></div>';
    pgbPaint(pgbId);
    $all('[data-speak]', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () { vpSpeak(btn.getAttribute('data-speak')); });
    });
    $all('.vp-option-btn', wrap).forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        var isCorrect = options[i] === word;
        $all('.vp-option-btn', wrap).forEach(function (b, j) {
          b.disabled = true;
          if (options[j] === word) b.classList.add('is-correct');
          else if (j === i) b.classList.add('is-wrong');
        });
        if (isCorrect) { state.score++; rvWrongWords.delete(word.zh); } else { rvWrongWords.add(word.zh); }
        srsSignal(word.zh, isCorrect);
        rvSaveWrongWords();
        pgbRecord(pgbId, state.pos, isCorrect, 5);
        setTimeout(function () {
          state.pos++;
          rvQuizStep(pgbId, state, wordOf, promptHtmlOf, optionLabelOf, isZhOptionOf, onDone);
        }, 900);
      });
    });
  }

  function rvWordPromptHtml(zh, py) {
    return '<div class="vp-quiz-prompt"><div class="vp-quiz-prompt-zh hanzi">' + zh +
      '<button type="button" class="vp-speak-btn" data-speak="' + zh.replace(/"/g, '&quot;') + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button></div>' +
      (py ? '<div class="vp-quiz-prompt-py">' + py + '</div>' : '') + '</div>';
  }

  function rvClozePromptHtml(cloze) {
    return '<div class="rv-cloze-prompt"><div class="rv-cloze-sentence hanzi">' + cloze.pre +
      '<span class="rv-cloze-blank">____</span>' + cloze.post + '</div>' +
      '<div class="rv-cloze-hint">' + cloze.vn + '</div></div>';
  }

  function rvRenderWordList() {
    var wrap = $('#rvContent');
    wrap.innerHTML = '<div class="vp-list-grid">' + rvVocab.map(function (w) {
      return '<div class="vp-word-card"><div class="vp-word-row">' +
        '<span class="vp-word-zh hanzi">' + w.zh + '</span>' +
        '<button type="button" class="vp-speak-btn" data-speak="' + w.zh.replace(/"/g, '&quot;') + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button></div>' +
        '<div class="vp-quiz-prompt-py" style="margin-top:4px;">' + w.py + '</div>' +
        '<div style="margin-top:4px;">' + w.vn + '</div>' +
        '<span class="rv-word-badge">Bài ' + w.__lessonNumber + '</span>' +
        '</div>';
    }).join('') + '</div>';
    $all('[data-speak]', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () { vpSpeak(btn.getAttribute('data-speak')); });
    });
  }

  // On hang ngay: chi 10 tu, tu tung sai xep truoc
  function rvDailyItems() {
    var wrong = shuffle(rvVocab.filter(function (w) { return rvWrongWords.has(w.zh); }));
    var rest = shuffle(rvVocab.filter(function (w) { return !rvWrongWords.has(w.zh); }));
    return wrong.concat(rest).slice(0, RV_DAILY_LIMIT);
  }

  function rvRenderMeaningQuiz() {
    if (!rvQuiz.meaning) { rvQuiz.meaning = { items: rvDaily ? rvDailyItems() : shuffle(rvVocab), pos: 0, score: 0 }; pgbInit('rvqmeaning', rvQuiz.meaning.items.length); }
    rvQuizStep('rvqmeaning', rvQuiz.meaning,
      function (item) { return item; },
      function (item) { return rvWordPromptHtml(item.zh, item.py); },
      function (item, opt) { return opt.vn; },
      function () { return false; },
      function () { rvQuiz.meaning = null; rvRenderMeaningQuiz(); });
  }

  function rvRenderPinyinQuiz() {
    if (!rvQuiz.pinyin) { rvQuiz.pinyin = { items: shuffle(rvVocab), pos: 0, score: 0 }; pgbInit('rvqpinyin', rvQuiz.pinyin.items.length); }
    rvQuizStep('rvqpinyin', rvQuiz.pinyin,
      function (item) { return item; },
      function (item) { return rvWordPromptHtml(item.zh, null); },
      function (item, opt) { return opt.py; },
      function () { return false; },
      function () { rvQuiz.pinyin = null; rvRenderPinyinQuiz(); });
  }

  function rvRenderClozeQuiz() {
    if (!rvQuiz.cloze) {
      var items = rvVocab.map(function (w) { return { w: w, cloze: rvClozeFor(w) }; }).filter(function (x) { return x.cloze; });
      rvQuiz.cloze = { items: shuffle(items), pos: 0, score: 0 };
      pgbInit('rvqcloze', rvQuiz.cloze.items.length);
    }
    rvQuizStep('rvqcloze', rvQuiz.cloze,
      function (item) { return item.w; },
      function (item) { return rvClozePromptHtml(item.cloze); },
      function (item, opt) { return opt.zh; },
      function () { return true; },
      function () { rvQuiz.cloze = null; rvRenderClozeQuiz(); });
  }

  // Xay danh sach cau hoi "tron loai" (nghia / pinyin / dien-cau) tu 1 danh
  // sach tu bat ky — dung chung cho vong 5 (toan bo tu) va vong 6 (chi tu sai).
  function rvBuildTypedItems(words) {
    var types = ['meaning', 'pinyin', 'cloze'];
    return shuffle(words).map(function (w) {
      var cloze = rvClozeFor(w);
      var avail = cloze ? types : ['meaning', 'pinyin'];
      var type = avail[Math.floor(Math.random() * avail.length)];
      return { w: w, type: type, cloze: cloze };
    });
  }

  function rvTypedPromptHtml(item) {
    if (item.type === 'meaning') return rvWordPromptHtml(item.w.zh, item.w.py);
    if (item.type === 'pinyin') return rvWordPromptHtml(item.w.zh, null);
    return rvClozePromptHtml(item.cloze);
  }

  function rvTypedOptionLabel(item, opt) {
    if (item.type === 'meaning') return opt.vn;
    if (item.type === 'pinyin') return opt.py;
    return opt.zh;
  }

  function rvRenderMixedQuiz() {
    if (!rvQuiz.mix) {
      rvQuiz.mix = { items: rvBuildTypedItems(rvVocab), pos: 0, score: 0 };
      pgbInit('rvqmix', rvQuiz.mix.items.length);
    }
    rvQuizStep('rvqmix', rvQuiz.mix,
      function (item) { return item.w; },
      rvTypedPromptHtml,
      rvTypedOptionLabel,
      function (item) { return item.type === 'cloze'; },
      function () { rvQuiz.mix = null; rvRenderMixedQuiz(); });
  }

  // Vong "Tu can on lai": chi lay nhung tu da tra loi sai o bat ky vong nao
  // (kho song, cap nhat lien tuc — dung sai roi lai dung thi tu se tu bien
  // mat khoi danh sach nay). Xay lai tu dau moi khi vao vong, de luon phan
  // anh dung trang thai hien tai.
  function rvRenderWeakQuiz() {
    var wrap = $('#rvContent');
    var words = rvVocab.filter(function (w) { return rvWrongWords.has(w.zh); });
    if (!words.length) {
      wrap.innerHTML = '<div class="vp-quiz-done">' +
        '<p style="color:var(--color-gray-600);">🎉 Hiện chưa có từ nào cần ôn lại. Hãy làm các vòng khác — từ nào em trả lời sai sẽ tự động xuất hiện ở đây để ôn lại.</p></div>';
      return;
    }
    rvQuiz.weak = { items: rvBuildTypedItems(words), pos: 0, score: 0 };
    pgbInit('rvqweak', rvQuiz.weak.items.length);
    rvQuizStep('rvqweak', rvQuiz.weak,
      function (item) { return item.w; },
      rvTypedPromptHtml,
      rvTypedOptionLabel,
      function (item) { return item.type === 'cloze'; },
      function () { rvRenderWeakQuiz(); });
  }

  function renderRvRoundTabs() {
    var wrap = $('#rvRoundGrid');
    wrap.innerHTML = RV_ROUNDS.map(function (r) {
      var desc = r.id === 6 ? r.desc + ' (' + rvWrongWords.size + ' từ)' : r.desc;
      return '<button type="button" class="rv-round-card' + (rvRound === r.id ? ' active' : '') + '" data-round="' + r.id + '">' +
        '<span class="rv-round-tag">VÒNG ' + r.id + '</span>' +
        '<span class="rv-round-title">' + r.label + '</span>' +
        '<span class="rv-round-desc">' + desc + '</span>' +
        '</button>';
    }).join('');
    $all('.rv-round-card', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () { rvRenderRound(parseInt(btn.getAttribute('data-round'), 10)); });
    });
  }

  function rvRenderRound(id) {
    rvRound = id;
    renderRvRoundTabs();
    if (id === 1) rvRenderWordList();
    else if (id === 2) rvRenderMeaningQuiz();
    else if (id === 3) rvRenderPinyinQuiz();
    else if (id === 4) rvRenderClozeQuiz();
    else if (id === 5) rvRenderMixedQuiz();
    else rvRenderWeakQuiz();
  }

  function showReviewPractice(levelId, lessonNumbers, title, subtitle) {
    // Mo tu danh sach bai (khong phai tu "Nhiem vu hom nay") thi on du bo tu
    if (!(title && title.indexOf('Ôn 10 từ cũ') !== -1)) rvDaily = false;
    currentHubLevelId = levelId;
    currentHubLesson = null;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = false;
    $('#rvTitle').textContent = title;
    $('#rvSubtitle').textContent = subtitle || 'Trộn từ vựng nhiều bài để kiểm tra lại toàn diện.';
    $('#rvRoundGrid').innerHTML = '';
    $('#rvContent').innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';
    rvQuiz = {};
    rvRound = 2;
    rvGroupKey = rvMakeGroupKey(levelId, lessonNumbers);
    rvWrongWords = rvLoadWrongWords(rvGroupKey);
    loadReviewVocab(levelId, lessonNumbers).then(function (vocab) {
      rvVocab = vocab;
      rvRenderRound(2);
    }).catch(function () {
      $('#rvContent').innerHTML = '<p style="color:var(--color-gray-500);">Không tải được dữ liệu ôn tập.</p>';
    });
  }

  /* ---------------- Flashcard practice (lat the tung tu, tu danh gia nho/chua nho) ---------------- */

  var fcVocab = [];
  var fcIndex = 0;
  var fcTally = { yes: 0, no: 0 };

  function showFlashcardPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = false;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#fcContent').innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';
    $('#fcSubtitle').textContent = 'Đang tải...';

    rsHideNotice('#fcContent');
    loadLessonVocab(lesson).then(function (vocabData) {
      fcVocab = vocabData;
      fcIndex = 0;
      fcTally = { yes: 0, no: 0 };
      var saved = rsGet('flash');
      if (saved && saved.total === vocabData.length && saved.index > 0 && saved.index < vocabData.length) {
        fcIndex = saved.index;
        fcTally = { yes: saved.yes || 0, no: saved.no || 0 };
        rsNotice('#fcContent', 'Tiếp tục từ thẻ <b>' + (fcIndex + 1) + '/' + vocabData.length + '</b> · đã nhớ ' + fcTally.yes + ' từ.', function () {
          rsClear('flash');
          fcIndex = 0;
          fcTally = { yes: 0, no: 0 };
          renderFlashcard();
        });
      }
      renderFlashcard();
    }).catch(function () {
      $('#fcContent').innerHTML = '<p style="color:var(--color-gray-500);">Không tải được dữ liệu từ vựng của bài này.</p>';
    });

    $('#flashcardPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderFlashcard() {
    var total = fcVocab.length;
    if (fcIndex >= total) {
      rsClear('flash');
      rsHideNotice('#fcContent');
      recordLessonScore(currentHubLesson, 'flash', { correct: fcTally.yes, total: total });
      $('#fcSubtitle').textContent = 'Hoàn thành';
      $('#fcContent').innerHTML =
        '<div class="vp-quiz-done"><strong>🟢 ' + fcTally.yes + ' · 🔴 ' + fcTally.no + '</strong>' +
        '<p style="color:var(--color-gray-600);margin-bottom:var(--space-5);">Em đã ôn hết ' + total + ' thẻ từ vựng.</p>' +
        '<button type="button" class="btn btn-primary" id="fcRestart">Ôn lại</button></div>';
      $('#fcRestart').addEventListener('click', function () {
        rsClear('flash');
        fcIndex = 0;
        fcTally = { yes: 0, no: 0 };
        renderFlashcard();
      });
      return;
    }

    var word = fcVocab[fcIndex];
    var ex = word.exList && word.exList[0];
    $('#fcSubtitle').textContent = 'Thẻ ' + (fcIndex + 1) + '/' + total;

    var segs = '';
    for (var i = 0; i < total; i++) segs += '<div class="vp-quiz-seg' + (i < fcIndex ? ' is-done' : '') + '"></div>';

    $('#fcContent').innerHTML =
      '<div class="vp-quiz-progress">' + segs + '</div>' +
      '<div class="fc-card-wrap"><div class="fc-card" id="fcCard">' +
        '<div class="fc-face fc-front">' +
          '<span class="fc-zh hanzi">' + word.zh + '</span>' +
          '<button type="button" class="vp-speak-btn" id="fcSpeakBtn" aria-label="Nghe đọc">' + uiIcon('loa') + '</button>' +
          '<span class="fc-hint">❓ Chạm để lật thẻ</span>' +
        '</div>' +
        '<div class="fc-face fc-back">' +
          '<span class="fc-py">' + word.py + '</span>' +
          (word.hv ? '<span class="fc-hv">Hán Việt: <b>' + word.hv + '</b></span>' : '') +
          '<span class="fc-vn">' + word.vn + '</span>' +
          (ex ? '<span class="fc-example">' + ex.zh + ' · ' + ex.vn + '</span>' : '') +
        '</div>' +
      '</div></div>' +
      '<div class="fc-actions">' +
        '<button type="button" class="fc-btn fc-btn-no" id="fcNo">🔴 Chưa nhớ</button>' +
        '<button type="button" class="fc-btn fc-btn-yes" id="fcYes">🟢 Đã nhớ</button>' +
      '</div>';

    var card = $('#fcCard');
    card.addEventListener('click', function () {
      card.classList.toggle('is-flipped');
    });
    $('#fcSpeakBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      vpSpeak(word.zh);
    });
    function fcSave() { rsSet('flash', { index: fcIndex, yes: fcTally.yes, no: fcTally.no, total: total }); }
    $('#fcNo').addEventListener('click', function () {
      srsSignal(word.zh, false); // tu danh gia "chua nho" -> tu rot hop, on lai som
      fcTally.no++;
      fcIndex++;
      fcSave();
      renderFlashcard();
    });
    $('#fcYes').addEventListener('click', function () {
      srsSignal(word.zh, true);
      fcTally.yes++;
      fcIndex++;
      fcSave();
      renderFlashcard();
    });
  }

  /* ---------------- Grammar practice (Bai hoc + Bai tap) ---------------- */

  // Bai tap ngu phap tu soan (bo cu cua HSK1/2/3/4 truoc nam ngay day, ~480 KB) nay o
  // public/js/grammar-ex-<cap>.js (window.GRAMMAR_EX) — ensureGrammarFile nap cung file
  // grammar-<cap>.js khi hoc sinh mo phan Ngu phap. Sua/kiem: tools/tach-grammar-ex.js.

  // "Bai hoc" doc lai dung noi dung ngu phap DA CO SAN trong .grammar-card cua
  // chinh trang bai hoc (khong bia lai), qua fetch + DOMParser (khong eval,
  // khong script - hop le CSP). "Bai tap" dung du lieu tu soan rieng ben duoi,
  // ap dung skill ngu-phap-tieng-trung (chi dung tu da hoc, giai thich ro).
  var grammarCache = {};
  function loadLessonGrammar(lesson) {
    if (grammarCache[lesson.fullPageUrl]) return Promise.resolve(grammarCache[lesson.fullPageUrl]);
    return fetch(lesson.fullPageUrl)
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var section = doc.getElementById('grammar');
        var cards = section ? $all('.grammar-card', section).map(function (card) {
          var titleEl = card.querySelector('.g-title');
          var numEl = titleEl ? titleEl.querySelector('.g-num') : null;
          var title = titleEl ? titleEl.textContent.replace(numEl ? numEl.textContent : '', '').trim() : '';
          var sub = card.querySelector('.g-sub') ? card.querySelector('.g-sub').textContent.trim() : '';
          var ruleHtml = card.querySelector('.g-rule') ? card.querySelector('.g-rule').innerHTML.trim() : '';
          var rows = $all('.g-table tbody tr', card).map(function (tr) {
            var tds = $all('td', tr);
            return {
              zh: tds[0] ? tds[0].textContent.trim() : '',
              py: tds[1] ? tds[1].textContent.trim() : '',
              vn: tds[2] ? tds[2].textContent.trim() : ''
            };
          });
          // Loi hoc sinh Viet hay mac (tai lieu ngu phap cua giao vien)
          var errors = $all('.g-err', card).map(function (er) {
            var q = function (sel) { var el = er.querySelector(sel); return el ? el.textContent.trim().replace(/^[✗✓]s*/, '') : ''; };
            return { wrong: q('.g-err-wrong'), why: q('.g-err-why'), right: q('.g-err-right') };
          });
          return { title: title, sub: sub, ruleHtml: ruleHtml, rows: rows, errors: errors };
        }) : [];
        grammarCache[lesson.fullPageUrl] = cards;
        return cards;
      });
  }

  // Bai tap ngu phap soan rieng cho tung cap — chi tai khi hoc sinh mo phan Ngu phap
  var GRAMMAR_FILES = {
    hsk1: '/js/grammar-hsk1.js', hsk1v3: '/js/grammar-hsk1v3.js', hsk2: '/js/hsk2-grammar-exercises.js',
    hsk2v3: '/js/grammar-hsk2v3.js', hsk3v3: '/js/grammar-hsk3v3.js', hsk4v3: '/js/grammar-hsk4v3.js', hsk3: '/js/grammar-hsk3.js',
    hsk4: '/js/grammar-hsk4.js', yct: '/js/grammar-yct.js'
  };
  // Bo bai tap cu cua web (truoc nam ngay trong app.js) -> window.GRAMMAR_EX
  var GRAMMAR_EX_FILES = {
    hsk1: '/js/grammar-ex-hsk1.js', hsk2: '/js/grammar-ex-hsk2.js', hsk3: '/js/grammar-ex-hsk3.js', hsk4: '/js/grammar-ex-hsk4.js'
  };
  var grammarFileState = {};
  function napGrammarScript(src) {
    return new Promise(function (resolve) {
      var el = document.createElement('script');
      el.src = window.__assetUrl(src);
      el.onload = function () { resolve(true); };
      el.onerror = function () { resolve(false); };   // chua co file cho cap nay thi bo qua
      document.head.appendChild(el);
    });
  }
  function ensureGrammarFile(levelId) {
    var ds = [GRAMMAR_FILES[levelId], GRAMMAR_EX_FILES[levelId]].filter(Boolean);
    if (!ds.length) return Promise.resolve();
    if (grammarFileState[levelId]) return grammarFileState[levelId];
    var p = grammarFileState[levelId] = Promise.all(ds.map(napGrammarScript)).then(function (kq) {
      // tai hong (mat mang): lan mo sau thu lai; file da co thi chay lai cung vo hai (Object.assign)
      if (kq.indexOf(false) >= 0 && grammarFileState[levelId] === p) delete grammarFileState[levelId];
    });
    return p;
  }

  var grMode = 'lesson';
  var grPoints = [];
  var grQuiz = null;

  function showGrammarPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = false;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#grSubtitle').textContent = 'Đang tải...';
    $('#grContent').innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';

    grMode = 'lesson';
    grQuiz = null;
    rsHideNotice('#grContent');

    // Bai nao da co ngu phap CHIA THEO DIEM (moi tab mot diem, bai tap di kem
    // ngay ben duoi) thi dung giao dien moi; bai khac giu nguyen nhu cu.
    ensureNptFiles(levelId).then(function () {
      var diem = window.NGU_PHAP_TAB && window.NGU_PHAP_TAB[lesson.fullPageUrl];
      if (diem && diem.length && window.NguPhapTab) {
        $('#grSubtitle').textContent = diem.length + ' điểm ngữ pháp · mỗi điểm kèm bài tập ngay bên dưới';
        window.NguPhapTab.render($('#grTabs'), $('#grContent'), diem, {
          key: lesson.fullPageUrl,
          tab: olTabNguPhap(diem, lesson.fullPageUrl), // mo tu the on lai tai cho (Luyen tap) -> dung diem ngu phap do
          speak: vpSpeak,
          tieng: function (dung) { sfxQueue(dung ? 'correct' : 'wrong'); demCauNgayHoc(); },
          onScore: function (d) { recordLessonScore(currentHubLesson, 'grammar', d); }
        });
        return;
      }
      // bo bai tap cu (grammar-ex-<cap>.js) + bo soan rieng (grammar-<cap>.js) phai co truoc khi ve tab
      return ensureGrammarFile(levelId).then(function () { showGrammarPracticeCu(lesson); });
    });
    $('#grammarPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
    khiCo('QuaNhanh', function () { if (currentHubLesson === lesson && !$('#grammarPractice').hidden) window.QuaNhanh.buoc('grammar', levelId, lesson); }); // ⚡ Qua nhanh (qua-nhanh.js)
  }

  // Ngu phap chia theo diem — trinh ve dung chung + du lieu tung cap
  var NPT_FILES = {
    hsk1: '/js/ngu-phap-tab-hsk1.js', hsk1v3: '/js/ngu-phap-tab-hsk1v3.js',
    hsk2: '/js/ngu-phap-tab-hsk2.js', hsk2v3: '/js/ngu-phap-tab-hsk2v3.js', hsk3v3: '/js/ngu-phap-tab-hsk3v3.js', hsk4v3: '/js/ngu-phap-tab-hsk4v3.js',
    hsk3: '/js/ngu-phap-tab-hsk3.js', hsk4: '/js/ngu-phap-tab-hsk4.js', hsk5: '/js/ngu-phap-tab-hsk5.js', hsk6: '/js/ngu-phap-tab-hsk6.js', dingshi: '/js/ngu-phap-tab-dingshi.js'
  };
  var nptState = {};
  // 🔍 Tim nhanh (tim-nhanh.js, nap luc can): o tim tren trang chu + thanh ben, phim "/" hoac Ctrl+K
  function moTimNhanh(q) {
    if (window.TimNhanh) { window.TimNhanh.mo(q); return; }
    napScript('/js/tim-nhanh.js').then(function () { if (window.TimNhanh) window.TimNhanh.mo(q); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-tim-mo]');
    if (!b) return;
    e.preventDefault();
    var sb = document.getElementById('appSidebar');
    if (sb && sb.contains(b) && sb.classList.contains('is-open')) { var t = document.getElementById('sidebarToggle'); if (t) t.click(); }
    moTimNhanh();
  });
  // Boi den (hoac giu tay) chu Han o bat ky dau -> hien nut "🔍 Tra 学习" o day man hinh, bam la mo Tim nhanh voi chu do
  (function () {
    var nut = null, hen = null, chu = '';
    function an() { if (nut) nut.hidden = true; chu = ''; }
    function hien(t) {
      if (!nut) {
        nut = document.createElement('button');
        nut.type = 'button'; nut.className = 'tra-chon'; nut.hidden = true;
        // giu vung vung boi den khi bam (khong de mat lua chon truoc khi click)
        nut.addEventListener('pointerdown', function (e) { e.preventDefault(); });
        nut.addEventListener('mousedown', function (e) { e.preventDefault(); });
        nut.addEventListener('click', function () { var t = chu; an(); if (t) moTimNhanh(t); });
        document.body.appendChild(nut);
      }
      chu = t;
      nut.innerHTML = '<span aria-hidden="true">🔍</span> Tra <b lang="zh-CN">' + t.replace(/[<>&]/g, '') + '</b>';
      nut.setAttribute('aria-label', 'Tra từ ' + t);
      nut.hidden = false;
    }
    document.addEventListener('selectionchange', function () {
      clearTimeout(hen);
      hen = setTimeout(function () {
        var sel = window.getSelection ? window.getSelection() : null;
        var t = sel && !sel.isCollapsed ? String(sel.toString()) : '';
        var goc = sel && sel.anchorNode ? (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement) : null;
        if (!t || (goc && goc.closest && goc.closest('input, textarea, [contenteditable], .tn2'))) { an(); return; }
        var han = t.replace(/[^\u3400-\u9fff]/g, '');
        if (!han || han.length > 12) { an(); return; }
        hien(han);
      }, 300);
    });
  })();
  document.addEventListener('keydown', function (e) {
    var el = e.target, go = el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
    if ((e.key === '/' && !go && !e.ctrlKey && !e.metaKey && !e.altKey) || ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K'))) {
      if ([].some.call(document.querySelectorAll('[role="dialog"]:not(.tn2)'), function (d) { return !d.hidden && d.getClientRects().length; })) return; // dang mo hop thoai khac
      e.preventDefault();
      moTimNhanh();
    }
  });
  function napScript(src) {
    return new Promise(function (resolve) {
      var el = document.createElement('script');
      el.src = window.__assetUrl(src);
      el.onload = resolve;
      el.onerror = function () { resolve(); };
      document.head.appendChild(el);
    });
  }
  // Cac phan CHI dung khi dang hoc bai (luyen viet, ke lai, phan biet tu, nghe dien, bai tap sach, tom tat bai, qua nhanh):
  // khong nap luc mo trang chu nua (trang chu mo nhanh hon tren dien thoai yeu) — nap khi may ranh sau khi trang tai xong,
  // hoac ngay luc em mo bai / mo phan do (napBoBai, khiCo). Nap 1 lan, file loi thi bo qua (phan do tu an).
  var BO_BAI_JS = ['/js/luyen-viet.js', '/js/ke-lai.js', '/js/phan-biet.js', '/js/nghe-dien.js', '/js/bai-tap-sgk.js', '/js/tom-tat-bai.js', '/js/qua-nhanh.js'];
  var BO_BAI_CSS = ['/css/luyen-viet.css', '/css/qua-nhanh.css']; // tom-tat-bai.css van nap san: co ca the ket qua theo ky nang (.fq-kn) cua bai kiem tra cuoi
  var boBaiHua = null;
  function napBoBai() {
    if (boBaiHua) return boBaiHua;
    var css = BO_BAI_CSS.map(function (h) {
      if (document.querySelector('link[href^="' + h + '"]')) return Promise.resolve();
      return new Promise(function (xong) {
        var l = document.createElement('link');
        l.rel = 'stylesheet';
        l.href = window.__assetUrl(h);
        l.onload = l.onerror = function () { xong(); };
        document.head.appendChild(l);
      });
    });
    var js = BO_BAI_JS.map(function (src) {
      return document.querySelector('script[src^="' + src + '"]') ? Promise.resolve() : napScript(src);
    });
    boBaiHua = Promise.all(css.concat(js));
    return boBaiHua;
  }
  // co san thi chay ngay; chua co thi nap bo bai roi chay
  function khiCo(ten, fn) {
    if (window[ten]) { fn(); return; }
    napBoBai().then(function () { if (window[ten]) fn(); });
  }
  function ensureNptFiles(levelId) {
    var src = NPT_FILES[levelId];
    if (!src) return Promise.resolve();
    if (!nptState[levelId]) {
      nptState[levelId] = (window.NguPhapTab ? Promise.resolve() : (nptState._ve || (nptState._ve = napScript('/js/ngu-phap-tab.js'))))
        .then(function () { return napScript(src); });
    }
    return nptState[levelId];
  }

  function showGrammarPracticeCu(lesson) {
    $('#grTabs').classList.remove('npt-tabs');
    var savedGrMode = rsGet('grammar:mode');
    if (savedGrMode && /^ex_\w+$/.test(savedGrMode)) {
      var savedType = savedGrMode.slice(3);
      if (grTypeGroups().some(function (g) { return g.type === savedType; })) grMode = savedGrMode;
    }
    renderGrTabs();

    loadLessonGrammar(lesson).then(function (points) {
      grPoints = points;
      grQuiz = null;
      $('#grSubtitle').textContent = points.length + ' cấu trúc trong bài học này';
      renderGrammarContent();
    }).catch(function () {
      $('#grContent').innerHTML = '<p style="color:var(--color-gray-500);">Không tải được nội dung ngữ pháp của bài này.</p>';
    });
  }

  // Du lieu bai tap ngu phap co 2 dang: mang PHANG (cu — 1 tab "Bai tap" duy
  // nhat, dung cho da so bai hoc), hoac mang NHOM theo tung diem ngu phap
  // (moi phan tu co {point, items}) — dung khi 1 bai hoc muon tach rieng tab
  // cho tung diem (hien tai la HSK3). Phat hien dang bang cach xem phan tu
  // dau tien co field "items" (mang) hay khong.
  function grIsGrouped(raw) {
    return raw.length > 0 && raw[0] && Array.isArray(raw[0].items);
  }

  // Khoa nhan dang 1 cau bai tap — de bo cac cau trung nhau giua bo soan moi va bo cu
  function grItemKey(q) {
    var t = q.type || 'mc';
    if (t === 'sort') return 'sort|' + (q.answer || '');
    if (t === 'judge') return 'judge|' + (q.sentence || '');
    if (t === 'translate') return 'translate|' + (q.prompt || '') + '|' + (q.answer || '');
    return 'mc|' + (q.pre || '') + '|' + (q.blank || '') + '|' + (q.post || '');
  }

  // Tat ca cau bai tap ngu phap cua bai, da go trung va gan ten diem ngu phap (_point)
  function grAllItems() {
    var url = currentHubLesson.fullPageUrl;
    var own = (window.GRAMMAR_EX && window.GRAMMAR_EX[url]) || [];
    var doc = (window.GRAMMAR_EXTRA && window.GRAMMAR_EXTRA[url]) ||
      (window.HSK2_GRAMMAR_EXERCISES && window.HSK2_GRAMMAR_EXERCISES[url]) || null;
    var out = [], seen = {};
    function push(list, point) {
      (list || []).forEach(function (q) {
        var key = grItemKey(q);
        if (seen[key]) return;
        seen[key] = 1;
        var copy = {};
        for (var k in q) if (Object.prototype.hasOwnProperty.call(q, k)) copy[k] = q[k];
        copy._point = point || '';
        out.push(copy);
      });
    }
    function eat(src) {
      if (!src || !src.length) return;
      if (grIsGrouped(src)) src.forEach(function (g) { push(g.items, g.point); });
      else push(src, 'Tổng hợp cả bài');   // bo cu khong chia theo diem
    }
    eat(doc);   // bo soan theo giao trinh — uu tien, giu ten diem ngu phap
    eat(own);   // bo cu cua web — chi giu nhung cau chua co
    return out;
  }

  // Gom bai tap theo DANG (dien tu / sap xep / dung sai / dich) thay vi theo tung diem
  var GR_TYPE_ORDER = ['mc', 'sort', 'judge', 'translate'];
  function grTypeGroups() {
    var all = grAllItems();
    var by = {};
    all.forEach(function (q) {
      var t = q.type || 'mc';
      if (GR_TYPE_ORDER.indexOf(t) < 0) t = 'mc';
      (by[t] = by[t] || []).push(q);
    });
    return GR_TYPE_ORDER.filter(function (t) { return by[t] && by[t].length; })
      .map(function (t) { return { type: t, label: GR_TYPE_LABEL[t], items: by[t] }; });
  }
  function grCurrentGroup() {
    var groups = grTypeGroups();
    if (!groups.length) return null;
    var t = (typeof grMode === 'string' && grMode.indexOf('ex_') === 0) ? grMode.slice(3) : null;
    for (var i = 0; i < groups.length; i++) if (groups[i].type === t) return groups[i];
    return groups[0];
  }
  function grCurrentItems() {
    var g = grCurrentGroup();
    return g ? g.items : [];
  }

  function renderGrTabs() {
    var wrap = $('#grTabs');
    if (!wrap) return;
    wrap.innerHTML = '';
    var lessonBtn = document.createElement('button');
    lessonBtn.type = 'button';
    lessonBtn.className = 'vp-tab' + (grMode === 'lesson' ? ' active' : '');
    lessonBtn.textContent = 'Bài học';
    lessonBtn.addEventListener('click', function () { grMode = 'lesson'; grQuiz = null; rsHideNotice('#grContent'); rsSet('grammar:mode', null); renderGrTabs(); renderGrammarContent(); });
    wrap.appendChild(lessonBtn);

    grTypeGroups().forEach(function (g) {
      var modeId = 'ex_' + g.type;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vp-tab' + (grMode === modeId ? ' active' : '');
      btn.textContent = g.label + ' (' + g.items.length + ')';
      btn.addEventListener('click', function () { grMode = modeId; grQuiz = null; rsHideNotice('#grContent'); rsSet('grammar:mode', modeId); renderGrTabs(); renderGrammarContent(); });
      wrap.appendChild(btn);
    });
  }

  function renderGrammarContent() {
    if (grMode === 'lesson') renderGrammarLesson();
    else renderGrammarExercise();
  }

  function renderGrammarLesson() {
    var wrap = $('#grContent');
    if (!grPoints.length) {
      wrap.innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có nội dung ngữ pháp.</p>';
      return;
    }
    // Vi du truoc — quy tac sau (renderer dung chung trong widgets.js)
    if (window.hwGrammarDiscover) {
      window.hwGrammarDiscover.render(wrap, grPoints, {
        key: currentHubLesson ? currentHubLesson.fullPageUrl : location.pathname,
        speak: vpSpeak
      });
      return;
    }
    wrap.innerHTML = grPoints.map(function (p, i) {
      var examplesHtml = p.rows.map(function (row) {
        return '<div class="gr-example-item"><div class="gr-example-zh hanzi">' + row.zh +
          ' <button type="button" class="vp-speak-btn" data-speak="' + row.zh.replace(/"/g, '&quot;') + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button></div>' +
          '<div class="gr-example-py">' + row.py + '</div>' +
          '<div class="gr-example-vn">' + row.vn + '</div></div>';
      }).join('');
      return '<div class="gr-card">' +
        '<div class="gr-step"><span class="gr-num is-red">' + (i * 2 + 1) + '</span><div class="gr-step-text"><b>Cấu trúc:</b> ' + p.title + (p.ruleHtml ? '<br>' + p.ruleHtml : '') + '</div></div>' +
        (p.sub ? '<div class="gr-step"><span class="gr-num is-red">' + (i * 2 + 2) + '</span><div class="gr-step-text"><b>Cách dùng:</b> ' + p.sub + '</div></div>' : '') +
        (examplesHtml ? '<div class="gr-example-box"><div class="gr-step" style="margin-bottom:8px;"><span class="gr-num is-gold">' + '★' + '</span><div class="gr-step-text"><b>Ví dụ:</b></div></div>' + examplesHtml + '</div>' : '') +
        '</div>';
    }).join('');
    $all('[data-speak]', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () { vpSpeak(btn.getAttribute('data-speak')); });
    });
  }

  var GR_TYPE_LABEL = {
    mc: '✏️ Điền từ', sort: '🧩 Sắp xếp câu', judge: '⚖️ Đúng hay sai?', translate: '🔄 Dịch câu'
  };

  function renderGrammarExercise() {
    var wrap = $('#grContent');
    var group = grCurrentGroup();
    var items = group ? group.items : [];
    var groupTitleHtml = group
      ? '<div class="gr-group-title">' + group.label + ' · ' + items.length + ' câu</div>'
      : '';
    if (!items.length) {
      wrap.innerHTML = groupTitleHtml + '<p style="color:var(--color-gray-500);">Bài học này chưa có bài tập ngữ pháp.</p>';
      return;
    }
    var grKey = 'grammar:q:' + grMode;
    if (!grQuiz) {
      var grSaved = rsGet(grKey);
      if (grSaved && grSaved.total === items.length && grSaved.pos > 0 && grSaved.pos < items.length) {
        grQuiz = { pos: grSaved.pos, score: grSaved.score || 0 };
        pgbLoad('grq', grSaved.results, items.length);
        rsNotice('#grContent', 'Tiếp tục bài tập ngữ pháp từ câu <b>' + (grSaved.pos + 1) + '/' + items.length + '</b> · đúng ' + (grSaved.score || 0) + ' câu.', function () {
          rsClear(grKey);
          grQuiz = null;
          renderGrammarExercise();
        });
      } else {
        grQuiz = { pos: 0, score: 0 };
        pgbInit('grq', items.length);
      }
    }

    if (grQuiz.pos >= items.length) {
      rsClear(grKey);
      rsHideNotice('#grContent');
      recordLessonScore(currentHubLesson, 'grammar', { correct: grQuiz.score, total: items.length });
      wrap.innerHTML =
        groupTitleHtml +
        '<div class="vp-quiz-done"><strong>' + grQuiz.score + '/' + items.length + '</strong>' +
        '<p style="color:var(--color-gray-600);margin-bottom:var(--space-5);">Em đã hoàn thành bài tập ngữ pháp.</p>' +
        '<button type="button" class="btn btn-primary" id="grRestart">Làm lại</button></div>';
      $('#grRestart').addEventListener('click', function () { rsClear(grKey); grQuiz = null; renderGrammarExercise(); });
      return;
    }

    var total = items.length;
    var q = items[grQuiz.pos];
    var type = q.type || 'mc';

    wrap.innerHTML =
      groupTitleHtml +
      pgbHtml('grq', total) +
      '<div class="vp-quiz-counter">Câu ' + (grQuiz.pos + 1) + '/' + total + ' <span class="gr-type-badge">' + GR_TYPE_LABEL[type] + '</span></div>' +
      '<div class="vp-quiz-card" id="grCard">' +
        (q._point ? '<div class="gr-point-tag">📐 Ôn ngữ pháp: <b>' + q._point + '</b></div>' : '') +
        (q.context ? '<div class="gr-exercise-context">🗣️ ' + q.context + '</div>' : '') +
        '<div id="grBody"></div>' +
        '<div id="grExplain" style="margin-top:var(--space-4);font-size:0.9rem;color:var(--color-gray-600);"></div>' +
        '<div id="grNextWrap"></div>' +
      '</div>';
    pgbPaint('grq');

    if (type === 'sort') renderGrSort(q);
    else if (type === 'judge') renderGrJudge(q);
    else if (type === 'translate') renderGrTranslate(q);
    else renderGrMC(q);
  }

  function grFinishQuestion(isCorrect, explanation) {
    if (isCorrect) grQuiz.score++;
    pgbRecord('grq', grQuiz.pos, isCorrect);
    rsSet('grammar:q:' + grMode, { pos: grQuiz.pos + 1, score: grQuiz.score, total: grCurrentItems().length, results: pgbSnap('grq') });
    $('#grExplain').textContent = '💡 ' + explanation;
    var total = grCurrentItems().length;
    var nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-primary';
    nextBtn.style.marginTop = 'var(--space-4)';
    nextBtn.textContent = (grQuiz.pos + 1 < total) ? 'Câu tiếp theo →' : 'Xem kết quả';
    nextBtn.addEventListener('click', function () {
      grQuiz.pos++;
      renderGrammarExercise();
    });
    $('#grNextWrap').appendChild(nextBtn);
  }

  function renderGrMC(q) {
    var body = $('#grBody');
    // Trong du lieu soan san, dap an dung gan nhu luon nam o vi tri dau tien.
    // Phai tron lai moi lan hien thi, neu khong hoc sinh chi can bam nut dau la dung.
    var order = shuffle(q.options.map(function (_, i) { return i; }));
    var answerPos = order.indexOf(q.answer);
    var optionsHtml = order.map(function (oi, i) {
      return '<button type="button" class="vp-option-btn" data-idx="' + i + '">' + q.options[oi] + '</button>';
    }).join('');
    body.innerHTML =
      '<div class="gr-exercise-sentence hanzi">' + q.pre + '<span class="blank">___</span>' + q.post + '</div>' +
      '<div class="vp-quiz-options">' + optionsHtml + '</div>';

    $all('.vp-option-btn', body).forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        var isCorrect = i === answerPos;
        $all('.vp-option-btn', body).forEach(function (b, j) {
          b.disabled = true;
          if (j === answerPos) b.classList.add('is-correct');
          else if (j === i) b.classList.add('is-wrong');
        });
        grFinishQuestion(isCorrect, q.explanation);
      });
    });
  }

  function renderGrSort(q) {
    var body = $('#grBody');
    var shuffled = shuffle(q.words.slice());
    var placed = [];

    body.innerHTML =
      '<p style="color:var(--color-gray-600);font-size:0.88rem;margin-bottom:var(--space-3);">Sắp xếp các từ dưới đây thành câu đúng:</p>' +
      '<div class="sg-bank" id="grBank"></div>' +
      '<div class="sg-answer" id="grAnswer"></div>' +
      '<button type="button" class="btn btn-primary" id="grCheckSort" style="margin-top:var(--space-4);">Kiểm tra</button>';

    function renderBank() {
      var bankEl = $('#grBank');
      bankEl.innerHTML = shuffled.map(function (w, wi) {
        var isPunc = /^[。！？，、；：]$/.test(w);
        var used = placed.some(function (p) { return p.wi === wi; });
        return '<span class="sg-chip' + (isPunc ? ' is-punc' : '') + (used ? ' is-used' : '') + '" data-wi="' + wi + '">' + w + '</span>';
      }).join('');
      $all('.sg-chip', bankEl).forEach(function (chip) {
        chip.addEventListener('click', function () {
          if (chip.classList.contains('is-used')) return;
          var wi = parseInt(chip.getAttribute('data-wi'), 10);
          placed.push({ wi: wi, word: shuffled[wi] });
          renderBank();
          renderAnswer();
        });
      });
    }
    function renderAnswer() {
      var answerEl = $('#grAnswer');
      answerEl.innerHTML = placed.map(function (p) {
        var isPunc = /^[。！？，、；：]$/.test(p.word);
        return '<span class="sg-placed' + (isPunc ? ' is-punc' : '') + '" data-wi="' + p.wi + '">' + p.word + '</span>';
      }).join('');
      $all('.sg-placed', answerEl).forEach(function (chip) {
        chip.addEventListener('click', function () {
          var wi = parseInt(chip.getAttribute('data-wi'), 10);
          placed = placed.filter(function (p) { return p.wi !== wi; });
          renderBank();
          renderAnswer();
        });
      });
    }
    renderBank();
    renderAnswer();

    $('#grCheckSort').addEventListener('click', function () {
      var joined = placed.map(function (p) { return p.word; }).join('');
      var isCorrect = xepDung(joined, q.answer, q.words, q.alt);
      $('#grCard').classList.add(isCorrect ? 'is-correct' : 'is-wrong');
      this.disabled = true;
      grFinishQuestion(isCorrect, isCorrect ? q.explanation : 'Đáp án đúng: "' + q.answer + '". ' + q.explanation);
    });
  }

  function renderGrJudge(q) {
    var body = $('#grBody');
    body.innerHTML =
      '<div class="gr-exercise-sentence hanzi">' + q.sentence + '</div>' +
      '<div class="gr-judge-btns">' +
        '<button type="button" class="btn btn-outline" data-judge="true">✓ Đúng</button>' +
        '<button type="button" class="btn btn-outline" data-judge="false">✗ Sai</button>' +
      '</div>';

    $all('[data-judge]', body).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var picked = btn.getAttribute('data-judge') === 'true';
        var isCorrect = picked === q.isCorrect;
        $all('[data-judge]', body).forEach(function (b) { b.disabled = true; });
        btn.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
        var exp = q.explanation;
        if (!q.isCorrect && q.correctVersion) exp = 'Câu đúng: "' + q.correctVersion + '". ' + exp;
        grFinishQuestion(isCorrect, exp);
      });
    });
  }

  // Bai tap dich cau ap dung ngu phap: hoc sinh tu go dap an, bam nut de xem
  // dap an mau + giai thich (khong the tu dong cham diem cau tu do nen tinh
  // la "hoan thanh" ngay khi xem dap an, giong cach lam cua man Luyen dich).
  function renderGrTranslate(q) {
    var body = $('#grBody');
    var isZh = q.promptLang === 'zh';
    body.innerHTML =
      '<div class="gr-translate-prompt' + (isZh ? ' hanzi' : '') + '">' + q.prompt + '</div>' +
      '<textarea class="gr-translate-input" id="grTransInput" rows="2" placeholder="Nhập câu dịch của em..."></textarea>' +
      '<button type="button" class="btn btn-primary" id="grShowAnswer">Xem đáp án mẫu</button>' +
      '<div class="gr-translate-answer" id="grTransAnswer" hidden>' +
        '<strong>Đáp án mẫu:</strong> <span class="hanzi">' + q.answer + '</span>' +
        (q.answerPy ? '<div class="gr-translate-py">' + q.answerPy + '</div>' : '') +
      '</div>';

    $('#grShowAnswer').addEventListener('click', function () {
      $('#grTransAnswer').hidden = false;
      this.disabled = true;
      grFinishQuestion(true, q.explanation);
    });
  }

  /* ---------------- Dialogue practice (Hoi thoai: 4 doan + audio goc that) ---------------- */

  var dpScenes = [];
  var dpIndex = 0;
  var dpViewed = null;
  var dpQuizState = {};
  var dpFlatOffsets = [];
  var dpTotalQuiz = 0;
  // HSK4: phan dich tieng Viet trong "Noi dung bai khoa" an mac dinh, hoc
  // sinh bam nut de hien/an toan bo, hoac bam vao tung bong bong de xem
  // rieng cau do. Cac cap khac giu nguyen (luon hien).
  var dpHideVn = false;
  var dpLineShown = {};
  // Hoan thanh buoc Hoi thoai (2026-12-16): dpMo = doan da mo, dpLam = doan em da LAM (nghe audio /
  // bam nghe 1 cau / doc theo / tra loi nghe hieu / doc toi cau cuoi). Xem dpKiemXong.
  var dpMo = null;
  var dpLam = null;
  var dpGhiXong = false;

  function showDialoguePractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = false;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#dpSubtitle').textContent = 'Đang tải...';
    $('#dpTabs').innerHTML = '';
    $('#dpContent').innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';
    rsHideNotice('#dpContent');

    loadLessonDialog(lesson).then(function (dialogData) {
      dpScenes = dialogData;
      dpIndex = 0;
      dpViewed = new Set();
      dpMo = new Set();
      dpLam = new Set();
      dpGhiXong = false;
      dpQuizState = {};
      // Hoi thoai: an san pinyin + nghia tu HSK 3 tro len (co giao yeu cau), bam tung cau / nut de hien
      dpHideVn = /\/(?:hsk[3456]|hsk[34]v3)-bai-\d+\.html/.test(lesson.fullPageUrl || '');
      dpLineShown = {};
      dpFlatOffsets = [];
      dpTotalQuiz = 0;
      dialogData.forEach(function (scene) {
        dpFlatOffsets.push(dpTotalQuiz);
        dpTotalQuiz += (scene.preQuiz && scene.preQuiz.length) || 0;
      });
      if (dpTotalQuiz > 0) pgbInit('dpq', dpTotalQuiz);
      var dpSaved = rsGet('dialog');
      if (dpSaved && dpSaved.scenes === dialogData.length && dpSaved.quizTotal === dpTotalQuiz) {
        dpIndex = Math.min(Math.max(0, dpSaved.index || 0), dialogData.length - 1);
        dpQuizState = dpSaved.quiz || {};
        (dpSaved.viewed || []).forEach(function (i) { dpViewed.add(i); });
        (dpSaved.mo || []).forEach(function (i) { dpMo.add(i); });
        (dpSaved.lam || []).forEach(function (i) { dpLam.add(i); });
        if (dpTotalQuiz > 0) pgbLoad('dpq', dpSaved.results, dpTotalQuiz);
        rsNotice('#dpContent', 'Tiếp tục ở <b>đoạn hội thoại ' + (dpIndex + 1) + '/' + dialogData.length + '</b> như lần trước.', function () {
          rsClear('dialog');
          showDialoguePractice(levelId, lesson);
        });
      }
      // HSK 5: bai khoa la MOT bai doc lien (file nghe doc lien ca bai) — khong goi la "hoi thoai",
      // khong hien hang nut chia doan
      var laBaiKhoa = /\/hsk[56]-bai-\d+\.html/.test(lesson.fullPageUrl || '');
      $('#dpTitle').textContent = laBaiKhoa ? 'Bài khoá' : 'Hội thoại';
      $('#dpSubtitle').textContent = laBaiKhoa ? (dialogData[0] && dialogData[0].scene || '课文') + ' · đọc liền cả bài' : dialogData.length + ' đoạn hội thoại';
      renderDialogueTabs();
      $('#dpTabs').hidden = dialogData.length < 2;
      renderDialogueScene();
    }).catch(function () {
      $('#dpContent').innerHTML = '<p style="color:var(--color-gray-500);">Không tải được nội dung hội thoại của bài này.</p>';
    });

    $('#dialoguePractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderDialogueTabs() {
    var wrap = $('#dpTabs');
    wrap.innerHTML = '';
    dpScenes.forEach(function (scene, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vp-tab' + (i === dpIndex ? ' active' : '');
      var parts = (scene.scene || '').split('·');
      var xongDoan = dpQuizState[i] && dpQuizState[i].xong;
      btn.textContent = 'Đoạn ' + (i + 1) + (xongDoan ? ' ✓' : '');
      btn.title = (parts[1] || parts[0] || '').trim();
      btn.addEventListener('click', function () {
        rpStopRec();
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        dpIndex = i;
        renderDialogueTabs();
        renderDialogueScene();
        dpSave();
      });
      wrap.appendChild(btn);
    });
  }

  // Luu doan dang xem + dap an nghe hieu; xem het cac doan va tra loi het thi coi nhu xong
  function dpSave() {
    var allQuizDone = dpScenes.every(function (sc, i) {
      var st = dpQuizState[i];
      return !(sc.preQuiz && sc.preQuiz.length) || (st && st.revealed);
    });
    if (dpViewed && dpViewed.size === dpScenes.length && allQuizDone) { rsClear('dialog'); return; }
    var hasWork = dpIndex > 0 || (dpViewed && dpViewed.size > 1) || (dpLam && dpLam.size > 0) || Object.keys(dpQuizState).some(function (k) {
      return (dpQuizState[k] && dpQuizState[k].hien > 1) || Object.keys((dpQuizState[k] && dpQuizState[k].answers) || {}).length;
    });
    if (!hasWork) return;
    rsSet('dialog', {
      index: dpIndex, scenes: dpScenes.length, quizTotal: dpTotalQuiz, quiz: dpQuizState,
      viewed: dpViewed ? Array.from(dpViewed) : [], results: dpTotalQuiz > 0 ? pgbSnap('dpq') : [],
      mo: dpMo ? Array.from(dpMo) : [], lam: dpLam ? Array.from(dpLam) : []
    });
  }

  function renderDialogueScene() {
    var wrap = $('#dpContent');
    var scene = dpScenes[dpIndex];
    if (!scene) {
      wrap.innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có hội thoại.</p>';
      return;
    }
    if (dpMo) { dpMo.add(dpIndex); dpKiemXong(); }
    dpGanLam(wrap);
    var audioBase = audioBaseFor(currentHubLesson);
    var audioSrc = audioBase ? audioBase + '/dlg-' + (dpIndex + 1) + '.mp3' : null;
    var laBaiKhoaDp = /\/hsk[56]-bai-\d+\.html/.test((currentHubLesson && currentHubLesson.fullPageUrl) || '');

    var audioHtml = audioSrc
      ? '<div class="dp-audio-box"><div class="dp-audio-label">🎙️ Audio gốc giáo trình</div><audio controls preload="none" src="' + audioSrc + '"></audio></div>'
      : '<div class="dp-audio-box"><span class="dp-audio-missing">⚠️ Chưa có audio gốc cho đoạn này.</span></div>';

    var hasQuiz = scene.preQuiz && scene.preQuiz.length;
    if (!dpQuizState[dpIndex]) dpQuizState[dpIndex] = { answers: {}, revealed: !hasQuiz };
    var state = dpQuizState[dpIndex];
    // Hoi thoai (khong phai bai doc lien HSK 5–6): 4 nhiem vu ro rang, moi luc lam mot buoc
    var dungBuoc = !laBaiKhoaDp;
    var buoc = dungBuoc ? (dpBuoc[dpIndex] || 1) : 0;
    if (buoc >= 2) state.revealed = true;

    var quizHtml = '';
    if (hasQuiz) {
      quizHtml = state.revealed
        ? '<p class="ht-phu">Nghe hiểu: đúng <b>' + scene.preQuiz.filter(function (q, i) { return state.answers[i] === q.ans; }).length + '/' + scene.preQuiz.length + '</b> câu.</p>'
        : '<div id="dpHoi"></div>';
    }

    var linesHtml = '';
    if (state.revealed) {
      var shownSet = dpLineShown[dpIndex] || {};
      linesHtml = scene.lines.map(function (line, li) {
        // Cac doan hoi thoai co the co toi 4 nguoi noi: nguoi le (B, D) dung ben phai.
        var spIdx = typeof line.sp === 'number' ? line.sp : 0;
        var isB = spIdx % 2 === 1;
        var lineShown = dpHideVn && shownSet[li];
        return '<div class="dp-line' + (isB ? ' is-b' : '') + ' dp-sp' + spIdx + (lineShown ? ' show-vn' : '') + '" data-li="' + li + '">' +
          (nvCua(scene, spIdx) ? '<div class="dp-avatar co-anh">' + nvAvatar(scene, spIdx) + '<span class="nv-ten">' + spEsc(nvCua(scene, spIdx).ten || '') + '</span></div>'
            : '<div class="dp-avatar">' + nvAvatar(scene, spIdx) + '</div>') +
          '<div class="dp-bubble">' + (dungBuoc ? '<button type="button" class="vp-speak-btn dp-say" data-speak="' + spEsc(line.zh) + '" aria-label="Nghe câu này">🔊</button>' : '') +
            '<div class="dp-zh hanzi">' + line.zh + '</div><div class="dp-py">' + line.py + '</div><div class="dp-vn">' + line.vn + '</div></div>' +
          '</div>';
      }).join('');
      var toggleHtml =
        '<button type="button" class="dp-vn-toggle' + (dpHideVn ? '' : ' open') + '" id="dpVnToggle">' + (dpHideVn ? '👁 Hiện pinyin & dịch' : '🙈 Ẩn pinyin & dịch') + '</button>';
      var hintHtml = dpHideVn ? '<div class="dp-vn-hint">Bấm vào từng câu để xem pinyin và nghĩa của riêng câu đó.</div>' : '';
      linesHtml = '<div class="dp-content-head"><div class="dp-content-label">📖 Nội dung bài khóa</div>' + toggleHtml + '</div>' + hintHtml +
        '<div class="dp-lines' + (dpHideVn ? ' vn-hidden' : '') + (laBaiKhoaDp || scene.doan ? ' dp-passage' : '') + '">' + linesHtml + '</div>';
      // HSK 5: sau phan nghe chon dap an la phan NGHE VA DIEN TU (nghe-dien.js);
      // toan van bai khoa gap lai de khong lo dap an
      if (laBaiKhoaDp) {
        linesHtml = '<div id="dpNgheDien"></div>' +
          '<details class="dp-fulltext"><summary>📖 Xem toàn văn bài khoá <small>(nên làm xong phần nghe điền từ trước)</small></summary>' + linesHtml + '</details>';
      }
      if (!dungBuoc || buoc > 2) dpDaXem();
    }

    // Chia làm 3 khối: đầu (thanh tiến độ + tên cảnh), audio, thân (quiz + bài khóa).
    // Khối audio chỉ được dựng lại khi đổi đoạn hội thoại (src khác); khi học sinh
    // chọn đáp án / bấm ẩn-hiện dịch thì chỉ khối thân được vẽ lại, nên audio đang
    // phát vẫn chạy tiếp, không bị quay về đầu.
    var top = $('#dpTop', wrap), host = $('#dpAudioHost', wrap), body = $('#dpBody', wrap);
    if (!top || !host || !body) {
      wrap.innerHTML = '<div id="dpTop"></div><div id="dpAudioHost"></div><div id="dpBody"></div>';
      top = $('#dpTop', wrap); host = $('#dpAudioHost', wrap); body = $('#dpBody', wrap);
    }
    wrap.classList.toggle('hth', dungBuoc);
    if (dungBuoc) {
      var coNgheDien = host.querySelector('.dp-audio-box');
      if (coNgheDien) host.innerHTML = '';
      dpVeCuon(top, host, body, scene, state, audioSrc, linesHtml);
      dpGanNghia(wrap);
      return;
    }
    if (host.querySelector('.hth-may')) { host.innerHTML = ''; host.removeAttribute('data-src'); }
    host.hidden = false;
    top.innerHTML =
      '<div class="dp-scene-label">🎭 ' + scene.scene + '</div>' +
      (scene.anh ? '<img class="dp-scene-anh" src="' + scene.anh + '" alt="" loading="lazy" draggable="false">' : '');
    // Khung tu cua phan nghe-dien (.nd-kho) cung ghim o tren: dat ngay DUOI thanh audio
    // dang ghim (neu khong se bi thanh audio che). Theo doi chieu cao thanh audio.
    if (!host._ndTop) {
      host._ndTop = function () {
        var top = parseFloat(getComputedStyle(host).top) || 0;
        wrap.style.setProperty('--nd-top', Math.round(top + host.offsetHeight + 8) + 'px');
      };
      if (window.ResizeObserver) new ResizeObserver(host._ndTop).observe(host);
      window.addEventListener('resize', host._ndTop);
    }
    if (host.getAttribute('data-src') !== (audioSrc || '')) {
      host.setAttribute('data-src', audioSrc || '');
      host.innerHTML = audioHtml;
      var audioEl = $('.dp-audio-box audio', host);
      if (audioEl) {
        audioEl.addEventListener('error', function () {
          var box = audioEl.closest('.dp-audio-box');
          if (box) box.innerHTML = '<span class="dp-audio-missing">⚠️ Chưa có audio gốc cho đoạn này.</span>';
        });
      }
    }
    body.innerHTML = quizHtml + linesHtml;
    if (state.revealed) rpMount(body, scene, dpIndex);
    if (laBaiKhoaDp && state.revealed) dpDocCapBaiKhoa(body, scene, host);
    var ndHop = $('#dpNgheDien', body);
    if (ndHop) khiCo('NgheDien', function () {
      if (!document.body.contains(ndHop)) return; // em da chuyen canh truoc khi nap xong
      var ndData = lessonDataCache[currentHubLesson.fullPageUrl] || {};
      var ndBai = currentHubLesson;
      window.NgheDien.mount(ndHop, {
        lines: scene.lines,
        words: (ndData.vocabData || []).map(function (v) { return v.zh; }),
        key: ((ndBai.fullPageUrl.match(/([\w-]+)\.html$/) || [])[1] || ndBai.fullPageUrl) + ':' + dpIndex,
        say: vpSpeak,
        onDone: function (r) { recordLessonScore(ndBai, 'listenfill', { done: true, correct: r.correct, total: r.total }); }
      });
    });
    dpGanNghia(wrap);
    var hopHoi = $('#dpHoi', body);
    if (hopHoi) dpHoi(hopHoi, scene, state, function () { state.revealed = true; renderDialogueScene(); dpSave(); }, 'Xem bài khoá', 'Bỏ qua, xem luôn bài khoá');
  }

  // Doan nay em da di toi cuoi (het cac cau / sang Dong vai, Ap dung) — vua "xem het" vua "co lam"
  function dpDaXem() {
    if (!dpViewed) return;
    dpViewed.add(dpIndex);
    dpGhiLam();
  }
  function dpGhiLam() {
    if (!dpLam || !dpScenes[dpIndex]) return;
    dpLam.add(dpIndex);
    dpMo.add(dpIndex);
    dpKiemXong();
  }
  // Xong buoc Hoi thoai ('dialog' = {done:true}) khi: da LAM it nhat 1 doan VA da mo it nhat nua so
  // doan (lam tron len; 1–2 doan thi ca bai) — hoac cach cu: di het moi doan (dpViewed).
  function dpCanMo(n) { return n <= 2 ? n : Math.ceil(n / 2); }
  function dpKiemXong() {
    if (dpGhiXong || !dpViewed || !currentHubLesson) return;
    var n = dpScenes.length;
    if (!n) return;
    if ((dpLam.size >= 1 && dpMo.size >= dpCanMo(n)) || dpViewed.size === n) {
      dpGhiXong = true;
      recordLessonScore(currentHubLesson, 'dialog', { done: true });
      dpSave();
    }
  }
  // Dau hieu "co lam" o man Hoi thoai: phat audio (goc / may doc), bam loa 1 cau, bam 🎙️ Doc theo,
  // tra loi cau nghe hieu / bat tu. Gan 1 lan vao #dpContent (cac khoi ben trong ve lai thoai mai).
  function dpGanLam(wrap) {
    if (!wrap || wrap._dpLam) return;
    wrap._dpLam = true;
    wrap.addEventListener('play', function () { dpGhiLam(); }, true);
    wrap.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-speak], .hth-phat, .dt-mic, .ht-chon, .rp-btn')) dpGhiLam();
    });
  }
  function dpHoi(hop, scene, state, tiep, nutTiep, nutBo, sau) {
    var idx = dpIndex;
    window.HoiThoai.hoi(hop, {
      quiz: scene.preQuiz, tra: state.answers, tiep: tiep, bo: tiep, nutTiep: nutTiep, nutBo: nutBo, sau: sau,
      ghi: function (qi, oi, dung) { state.answers[qi] = oi; pgbRecord('dpq', dpFlatOffsets[idx] + qi, dung); dpSave(); }
    });
  }
  // Nut hien / an pinyin + nghia, va cham tung cau de xem rieng cau do
  function dpGanNghia(wrap) {
    var vnToggle = $('#dpVnToggle', wrap);
    if (vnToggle) {
      vnToggle.addEventListener('click', function () {
        dpHideVn = !dpHideVn;
        renderDialogueScene();
      });
    }
    if (dpHideVn) {
      $all('.dp-lines.vn-hidden .dp-bubble', wrap).forEach(function (bubble) {
        bubble.addEventListener('click', function (e) {
          if (e.target.closest('button')) return;
          var lineEl = bubble.closest('.dp-line');
          var li = lineEl.getAttribute('data-li');
          if (!dpLineShown[dpIndex]) dpLineShown[dpIndex] = {};
          dpLineShown[dpIndex][li] = !dpLineShown[dpIndex][li];
          lineEl.classList.toggle('show-vn', !!dpLineShown[dpIndex][li]);
        });
      });
    }
  }

  /* ---------------- Hoi thoai: 4 nhiem vu (Nghe hieu · Doc theo · Dong vai · Ap dung) ----------------
     Moi doan hoi thoai lam lan luot 4 buoc, thanh buoc o tren cho hoc sinh biet minh dang lam gi.
     Buoc Ap dung: tra loi cac cau hoi trong bai khoa bang thong tin THAT cua em (noi hoac go),
     AI cham theo y + ngu phap (/api/ai/cham-noi) — van dung bai khoa vao ban than. */
  var dpBuoc = {};   // doan -> buoc dang lam
  var DP_BUOC = ['Nghe', 'Đọc theo', 'Đóng vai', 'Áp dụng'];
  function dpCap(scene) { return htpCapHoiDap([scene]).filter(function (p) { return /[？?]/.test(p[0].zh); }).slice(0, 3); } // chi cau hoi that (htpCapHoiDap lay ca cau co chu 几 nhu 十几家)
  // Bai doc 1 nguoi ke thi khong co Dong vai; doan khong co cau hoi nao thi khong co Ap dung
  function dpCacBuoc(scene) {
    return [1, 2].concat(rpEnabled() && rpSpeakers(scene).length > 1 ? [3] : [], dpCap(scene).length ? [4] : [])
      .map(function (n) { return { n: n, ten: DP_BUOC[n - 1] }; });
  }
  function dpVeCuon(top, host, body, scene, state, src, linesHtml) {
    var cac = dpCacBuoc(scene), idx = dpIndex, buoc = dpBuoc[idx] || 1;
    if (!cac.some(function (b) { return b.n === buoc; })) buoc = dpBuoc[idx] = cac[cac.length - 1].n;
    top.innerHTML = window.HoiThoai.dau({ scene: scene, buocs: cac, buoc: buoc });
    window.HoiThoai.may(host, { src: src, scene: scene, vai: rpSpeakers(scene), doc: window.speechSynthesis ? rpSay : null, avatar: function (sp) { return nvAvatar(scene, sp); } });
    host.hidden = buoc > 2 || (buoc === 2 && host.hasAttribute('data-may-doc')); // buoc 2 moi cau da co loa
    host.toggleAttribute('data-gon', buoc === 2);
    if (buoc > 2) window.HoiThoai.dungMay(host);
    var sang2 = function () { window.HoiThoai.dungMay(host); dpDoiBuoc(2); };
    // YCT: buoc 2 mac dinh la "Tung cau" (tung-cau.js); xem ca bai thi co nut nho de quay lai
    var tcBat = buoc === 2 && dpLaYct() && !dpTcHong && dpTcCheDo();
    var tcDoi = buoc === 2 && dpLaYct() && !tcBat && !dpTcHong ? '<button type="button" class="dlg-che-do dp-tc-doi">👆 Từng câu</button>' : '';
    body.innerHTML = '<div class="dpb-than" id="dpbThan">' + (tcBat ? '<div class="dp-tc"></div>' : tcDoi + (buoc === 2 ? linesHtml : buoc === 4 ? dpApDungHtml(scene) : '')) + '</div><div class="hth-nav" id="dpbNav"></div>';
    var than = $('#dpbThan', body);
    if (tcDoi) {
      napTungCau();
      $('.dp-tc-doi', than).addEventListener('click', function () { dpTcDatCheDo(true); renderDialogueScene(); });
    }
    if (tcBat) {
      dpTcGan(than, body, scene, state, cac);
    } else if (buoc === 1) {
      // Xong phan nghe hieu / bat tu: nghe 3 luot giam ho tro ngay ben duoi (hoi-thoai.js baLuot + doc-cap.js)
      var baLuot = function (hop) { dpBaLuot(hop, scene, state, sang2, host); };
      if (scene.preQuiz && scene.preQuiz.length) dpHoi(than, scene, state, sang2, 'Xem các bạn ấy nói gì', undefined, baLuot);
      else window.HoiThoai.batTu(than, {
        scene: scene, tu: (lessonDataCache[currentHubLesson.fullPageUrl] || {}).vocabData || [], tiep: sang2, nutTiep: 'Xem các bạn ấy nói gì', sau: baLuot,
        tieng: function (dung) { sfxQueue(dung ? 'correct' : 'wrong'); }
      });
    } else if (buoc === 2) {
      dtGan(than, scene);
      var khac = [];
      dpScenes.forEach(function (s, i) { if (i !== idx) s.lines.forEach(function (l) { khac.push(l.zh); }); });
      window.HoiThoai.moDan(than, {
        scene: scene, tt: state, khac: khac, ten: function (sp) { return vaiTen(scene, sp); }, luu: dpSave,
        loa: function (zh) { window.HoiThoai.dungMay(host); vpSpeak(zh); },
        tieng: function (dung) { sfxQueue(dung ? 'correct' : 'wrong'); },
        ghi: function (li) {
          sfxQueue('correct');
          if (window.hwStarAnswer) window.hwStarAnswer(currentHubLesson.fullPageUrl + '|dpn|' + idx + '|' + li);
        },
        het: function () { dpDaXem(); dpVeNav(body, scene, state, buoc, cac); dpSave(); }
      });
    } else {
      if (buoc === 3) rpMount(than, scene, idx);
      else dpApDungGan(body, scene);
      dpVeNav(body, scene, state, buoc, cac);
    }
    $all('[data-speak]', body).forEach(function (b) { b.addEventListener('click', function () { window.HoiThoai.dungMay(host); vpSpeak(b.getAttribute('data-speak')); }); });
    $all('[data-dpb]', top).forEach(function (b) { b.addEventListener('click', function () { dpDoiBuoc(+b.getAttribute('data-dpb')); }); });
  }
  // Cuoi moi buoc: 1 nut di tiep. Cuoi doan: hen truoc doan sau noi gi; cuoi bai: thap den
  function dpVeNav(body, scene, state, buoc, cac) {
    var nav = $('#dpbNav', body);
    if (!nav) return;
    var sau = cac.filter(function (b) { return b.n > buoc; })[0];
    var mui = ' <span aria-hidden="true">▶</span>';
    // Dong vai chua xong: chi 1 nut nhe de bo qua, chua khen
    var dongDo = buoc === 3 && !(rpStates[dpIndex] && rpStates[dpIndex].phase === 'done');
    if (dongDo && !sau) {
      nav.innerHTML = '<button type="button" class="ht-nut la-bo">Để sau, đi tiếp' + mui + '</button>';
      $('button', nav).addEventListener('click', function () { rpStates[dpIndex] = null; rpStopRec(); $('#dpbThan', body).innerHTML = ''; dpVeNav(body, scene, state, 4, cac); });
      return;
    }
    if (sau) {
      nav.innerHTML = '<button type="button" class="ht-nut' + (dongDo ? ' la-bo' : '') + '">' +
        (sau.n === 3 ? 'Giờ em đóng vai' : buoc === 3 ? 'Sang phần trả lời về em' : 'Trả lời về chính em') + mui + '</button>';
      $('button', nav).addEventListener('click', function () { dpDoiBuoc(sau.n); });
      return;
    }
    if (!state.xong) { state.xong = true; renderDialogueTabs(); }
    var ke = dpScenes[dpIndex + 1];
    if (ke) {
      nav.innerHTML = '<div class="hth-sau"><b>Xong đoạn ' + (dpIndex + 1) + '/' + dpScenes.length + '!</b><p>Đoạn sau: ' + spEsc(String(ke.scene || '').split('·').pop().replace(/\s*[（(].*$/, '').trim()) + '</p><button type="button" class="ht-nut">Nghe đoạn ' + (dpIndex + 2) + mui + '</button></div>';
      $('button', nav).addEventListener('click', function () {
        rpStopRec();
        dpIndex++;
        renderDialogueTabs();
        renderDialogueScene();
        dpSave();
        $('#dialoguePractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      return;
    }
    var pb = $('#pbNext'), du = dpViewed && dpViewed.size === dpScenes.length;
    nav.innerHTML = '<div class="hth-sau"><b>' + (du ? 'Em đã đi hết ' + dpScenes.length + ' đoạn hội thoại!' : 'Xong đoạn ' + (dpIndex + 1) + '!') + '</b>' +
      (du ? '' : '<p>Còn đoạn em chưa xem, bấm ở hàng trên cùng nhé.</p>') + (du && pb ? '<button type="button" class="ht-nut">Sang bước tiếp' + mui + '</button>' : '') + '</div>';
    if (du && pb) $('button', nav).addEventListener('click', function () { rpStopRec(); var p = $('#pbNext'); if (p) p.click(); });
  }
  // YCT (thieu nhi): buoc 2 hien TUNG CAU trong bong bong to (public/js/tung-cau.js + css/tung-cau.css).
  // Lua chon "Xem ca bai" nho o hyv_tung_cau (dung chung voi trang bai hoc); mac dinh la Tung cau.
  var tcNap = null, dpTcHong = false;
  function dpLaYct() { return /\/yct-bai-\d+\.html$/.test((currentHubLesson && currentHubLesson.fullPageUrl) || ''); }
  function dpTcCheDo() { try { return localStorage.getItem('hyv_tung_cau') !== '0'; } catch (e) { return true; } }
  function dpTcDatCheDo(b) { try { localStorage.setItem('hyv_tung_cau', b ? '1' : '0'); } catch (e) { /* bo qua */ } }
  function napTungCau() {
    if (!tcNap) tcNap = window.TungCau ? Promise.resolve() : new Promise(function (xong) {
      var el = document.createElement('script');
      el.src = window.__assetUrl('/js/tung-cau.js');
      el.onload = xong;
      el.onerror = function () { tcNap = null; xong(); };
      document.head.appendChild(el);
    });
    return tcNap;
  }
  function dpTcGan(than, body, scene, state, cac) {
    var idx = dpIndex, hop = $('.dp-tc', than), host = $('#dpAudioHost');
    var sau = cac.filter(function (b) { return b.n > 2; })[0], ke = dpScenes[idx + 1];
    napTungCau().then(function () {
      if (!hop || !document.body.contains(hop) || dpIndex !== idx) return;
      if (!window.TungCau) { dpTcHong = true; renderDialogueScene(); return; }
      var ua = navigator.userActivation;
      window.TungCau.mount(hop, {
        lines: scene.lines, li: state.tcLi || 0, tuDoc: !ua || ua.isActive,
        nutCuoi: sau ? 'Xong' : ke ? 'Đoạn sau' : 'Xong bài',
        ten: function (sp) { return vaiTen(scene, sp); },
        avatar: function (sp) { return nvAvatar(scene, sp); },
        say: function (zh) { window.HoiThoai.dungMay(host); vpSpeak(zh); },
        onLine: function (li, n) { state.tcLi = li; if (li === n - 1) dpGhiLam(); dpSave(); },
        onNghe: function () { dpGhiLam(); },
        onCa: function () { dpTcDatCheDo(false); renderDialogueScene(); },
        onEnd: function () {
          state.tcLi = 0;
          dpDaXem();
          if (!sau && ke) { // khong con Dong vai / Ap dung: sang luon doan sau
            rpStopRec();
            state.xong = true;
            dpIndex = idx + 1;
            renderDialogueTabs();
            renderDialogueScene();
            dpSave();
            $('#dialoguePractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
          dpVeNav(body, scene, state, 2, cac);
          dpSave();
        }
      });
    });
  }
  /* ---------------- Doc theo cap (doc-cap.js) + Luyen cap thanh (cap-thanh.js) — 2026-12-24 ----------------
     · Hoi thoai buoc Nghe: xong cau hoi nghe -> "Nghe 3 lượt" (chu + pinyin + nghia → chi chu Han → chi nghe),
       moi luot to cau dang doc, toc do 0,5–1,5×, cham tu xem nghia / + Sổ từ, the "gặp N từ mới".
     · Bai khoa HSK 5–6 (doc lien): "Xem toàn văn bài khoá" mo trinh doc cung kieu.
     · Luyen tap: the them "Luyện cặp thanh" (khong tinh vao dieu kien qua buoc). */
  var dcNap = null, ctNap = null;
  function napJs(duong) {
    return new Promise(function (xong) {
      var el = document.createElement('script');
      el.src = window.__assetUrl(duong);
      el.onload = function () { xong(true); };
      el.onerror = function () { xong(false); };
      document.head.appendChild(el);
    });
  }
  function napDocCap() {
    if (!dcNap) dcNap = window.DocCap ? Promise.resolve() : napJs('/js/doc-cap.js').then(function (ok) { if (!ok) dcNap = null; });
    return dcNap;
  }
  function napCapThanh() {
    if (!ctNap) ctNap = napDocCap().then(function () { return window.CapThanh ? true : napJs('/js/cap-thanh.js'); }).then(function (ok) { if (ok === false) ctNap = null; });
    return ctNap;
  }
  // Tu dien cho trinh doc: tu vung bai dang hoc + cac bai da nap trong phien (On tap / Sổ từ do doc-cap.js tu them)
  function dcTuDien(data) {
    var ds = ((data && data.vocabData) || []).slice();
    Object.keys(lessonDataCache).forEach(function (k) {
      var d = lessonDataCache[k];
      if (d && d !== data && d.vocabData) ds = ds.concat(d.vocabData);
    });
    return ds;
  }
  function dpBaLuot(hop, scene, state, tiep, host) {
    var bai = currentHubLesson, idx = dpIndex;
    var hopL = document.createElement('div');
    hopL.className = 'hth-3l-hop';
    hopL.innerHTML = '<p class="ht-phu">Đang mở phần nghe 3 lượt…</p>';
    hop.appendChild(hopL);
    napDocCap().then(function () {
      if (!document.body.contains(hopL) || dpIndex !== idx) return;
      if (!window.DocCap || !window.HoiThoai.baLuot) {
        hopL.innerHTML = '<p class="hth-3l-di"><button type="button" class="ht-nut">Xem các bạn ấy nói gì <span aria-hidden="true">▶</span></button></p>';
        $('button', hopL).addEventListener('click', tiep);
        return;
      }
      var data = lessonDataCache[bai.fullPageUrl] || {};
      window.HoiThoai.baLuot(hopL, {
        tt: state, luu: dpSave, dong: scene.lines, cap: bai.fullPageUrl, url: bai.fullPageUrl,
        tu: dcTuDien(data), tuBai: (data.vocabData || []).map(function (v) { return v.zh; }),
        audio: function () { return host && !host.hasAttribute('data-may-doc') ? host.querySelector('.hth-may audio') : null; },
        tenVai: function (sp) { return vaiTen(scene, sp); },
        tiep: tiep, onLam: dpGhiLam
      });
    });
  }
  // Bai khoa HSK 5–6: mo "Xem toàn văn bài khoá" thi thay danh sach cau bang trinh doc (giu ban cu neu khong nap duoc)
  function dpDocCapBaiKhoa(body, scene, host) {
    var det = $('.dp-fulltext', body), bai = currentHubLesson;
    if (!det || !bai) return;
    function mo() {
      if (det._dc) return;
      det._dc = true;
      napDocCap().then(function () {
        if (!window.DocCap || !document.body.contains(det)) { det._dc = false; return; }
        var data = lessonDataCache[bai.fullPageUrl] || {}, hopR = document.createElement('div');
        hopR.className = 'dp-doc-cap';
        det.appendChild(hopR);
        $all('.dp-content-head, .dp-vn-hint, .dp-lines', det).forEach(function (el) { el.hidden = true; });
        window.DocCap.ke(hopR, {
          dong: scene.lines, cap: bai.fullPageUrl, url: bai.fullPageUrl, che: 'doc', cuoi: true,
          tu: dcTuDien(data), tuBai: (data.vocabData || []).map(function (v) { return v.zh; }),
          audio: host ? $('.dp-audio-box audio', host) : null,
          onPhat: dpGhiLam
        });
      });
    }
    det.addEventListener('toggle', function () { if (det.open) mo(); });
    if (det.open) mo();
  }

  // Buoc Doc theo: luyen doc to co cham tung cau (public/js/doc-to.js, chi nap khi mo buoc nay)
  var dtNap = null;
  // Nap doc-to.js mot lan (dung chung: buoc Doc theo + Luyen noi cham tung chu)
  function napDocTo() {
    if (!dtNap) dtNap = window.DocTo ? Promise.resolve() : new Promise(function (xong) {
      var el = document.createElement('script');
      el.src = window.__assetUrl('/js/doc-to.js');
      el.onload = xong;
      el.onerror = function () { dtNap = null; xong(); };
      document.head.appendChild(el);
    });
    return dtNap;
  }
  function dtGan(than, scene) {
    if (!than || !currentHubLesson) return;
    var bai = currentHubLesson, idx = dpIndex;
    napDocTo().then(function () {
      if (!window.DocTo || !document.body.contains(than)) return;
      window.DocTo.mount(than, {
        key: bai.fullPageUrl + '#' + idx, scene: scene, say: vpSpeak,
        onPass: function (li) { if (window.hwStarAnswer) window.hwStarAnswer(bai.fullPageUrl + '|dt|' + idx + '|' + li); }
      });
    });
  }
  function dpDoiBuoc(n) {
    rpStopRec();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    dpBuoc[dpIndex] = n;
    if (n >= 2 && dpQuizState[dpIndex]) dpQuizState[dpIndex].revealed = true;
    window.HoiThoai.dungMay($('#dpAudioHost'));
    renderDialogueScene();
    dpSave();
    var c = $('#dpContent');
    if (c) c.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function dpApDungHtml(scene) {
    var cap = dpCap(scene);
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    return '<p class="dpb-meo">Giờ hỏi em đây! Trả lời <b>thật về em</b>, không cần giống bài.' + (SR ? ' Nói hoặc gõ chữ Hán đều được.' : ' Gõ bằng chữ Hán nhé.') + '</p>' +
      cap.map(function (p, i) {
        return '<div class="dpa-the" data-dpa="' + i + '">' +
          '<div class="dpa-hoi"><button type="button" class="vp-speak-btn" data-speak="' + spEsc(p[0].zh) + '" aria-label="Nghe câu hỏi">🔊</button>' +
            '<span class="hanzi">' + p[0].zh + '</span></div>' +
          (p[0].vn ? '<div class="dpa-vn">' + spEsc(p[0].vn) + '</div>' : '') +
          '<div class="dpa-nhap"><input type="text" class="dpa-in hanzi" lang="zh" autocomplete="off" placeholder="Câu trả lời của em…" aria-label="Câu trả lời của em">' +
            (SR ? '<button type="button" class="rp-btn dpa-mic">🎙️ Nói</button>' : '') +
            '<button type="button" class="rp-btn is-main dpa-cham">Chấm</button></div>' +
          '<details class="dpa-mau"><summary>Xem câu trả lời trong bài</summary><span class="hanzi">' + p[1].zh + '</span>' + (p[1].vn ? ' · ' + spEsc(p[1].vn) : '') + '</details>' +
          '<div class="dpa-kq" aria-live="polite"></div></div>';
      }).join('');
  }
  function dpApDungGan(body, scene) {
    var cap = dpCap(scene);
    $all('.dpa-the', body).forEach(function (the) {
      var i = +the.getAttribute('data-dpa'), p = cap[i];
      var inp = $('.dpa-in', the), kq = $('.dpa-kq', the), mic = $('.dpa-mic', the), cham = $('.dpa-cham', the);
      function chamNgay() {
        var tra = inp.value.trim();
        if (!/[㐀-鿿]/.test(tra)) { kq.innerHTML = '<div class="htp-ai is-du"><p>Em nói hoặc gõ câu trả lời bằng chữ Hán nhé.</p></div>'; return; }
        cham.disabled = true;
        kq.innerHTML = '<div class="htp-diem is-cho">🤖 AI đang chấm câu của em…</div>';
        htpChamAi(p[0].zh, { vn: 'Trả lời câu hỏi bằng thông tin thật của học sinh', zh: p[1].zh }, tra).then(function (a) {
          var d = a.diem * 10;
          kq.innerHTML = '<div class="htp-diem ' + (d >= RP_PASS ? 'is-ok' : 'is-low') + '"><b>' + d + '%</b> ' +
              (d >= 90 ? 'Xuất sắc — đúng ý, đúng ngữ pháp!' : d >= RP_PASS ? 'Tốt — trả lời đúng ý.' : a.dungCauTruc ? 'Đúng ý nhưng còn lỗi ngữ pháp.' : 'Chưa trả lời đúng câu hỏi.') + '</div>' +
            '<div class="htp-ai">' + (a.nhanXet ? '<p>💬 ' + spEsc(a.nhanXet) + '</p>' : '') +
              (a.loi && a.loi.length ? '<ul>' + a.loi.map(function (x) {
                return '<li><s class="hanzi">' + spEsc(x.sai) + '</s> → <b class="hanzi">' + spEsc(x.sua) + '</b>' + (x.giai ? ' — ' + spEsc(x.giai) : '') + '</li>';
              }).join('') + '</ul>' : '') +
              (a.cauSua && rpClean(a.cauSua) !== rpClean(tra) ? '<p>✏️ Nói đúng: <b class="hanzi">' + spEsc(a.cauSua) + '</b></p>' : '') + '</div>';
          if (d >= RP_PASS && window.hwStarAnswer && currentHubLesson) window.hwStarAnswer(currentHubLesson.fullPageUrl + '|dpa|' + dpIndex + '|' + i);
        }, function (e) {
          kq.innerHTML = '<div class="htp-ai is-du"><p>ℹ️ ' + spEsc((e && e.message) || 'AI đang bận.') + ' Em so với câu trả lời trong bài nhé.</p></div>';
          var mau = $('.dpa-mau', the);
          if (mau) mau.open = true;
        }).then(function () { cham.disabled = false; });
      }
      cham.addEventListener('click', chamNgay);
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); chamNgay(); } });
      if (mic) mic.addEventListener('click', function () {
        if (rpRec) { try { rpRec.stop(); } catch (e) { /* */ } return; }
        var SRc = window.SpeechRecognition || window.webkitSpeechRecognition, rec;
        try { rec = new SRc(); } catch (e) { return; }
        rec.lang = 'zh-CN'; rec.continuous = false; rec.interimResults = true; rec.maxAlternatives = 1;
        var finalText = '', interim = '';
        rec.onresult = function (e) {
          interim = '';
          for (var k = e.resultIndex; k < e.results.length; k++) {
            if (e.results[k].isFinal) finalText += e.results[k][0].transcript; else interim += e.results[k][0].transcript;
          }
          inp.value = finalText + interim;
        };
        rec.onerror = function (e) {
          if (e && (e.error === 'not-allowed' || e.error === 'service-not-allowed')) kq.innerHTML = '<div class="htp-ai is-du"><p>Chưa có quyền dùng micro — cho phép micro cho trang này, hoặc gõ câu trả lời.</p></div>';
        };
        rec.onend = function () {
          rpRec = null;
          mic.textContent = '🎙️ Nói';
          mic.classList.remove('is-rec');
          if ((finalText || interim).trim()) { inp.value = (finalText || interim).trim(); chamNgay(); }
        };
        try { rec.start(); } catch (e) { return; }
        rpRec = rec;
        mic.textContent = '⏹ Nói xong';
        mic.classList.add('is-rec');
      });
    });
  }

  /* ---------------- Nhap vai hoi thoai (moi bai HSK 1-4 va YCT) ----------------
     Hoc sinh chon 1 vai trong doan hoi thoai. May doc loi vai con lai (giong doc
     tieng Trung cua trinh duyet); den luot minh thi hoc sinh noi vao micro, trinh
     duyet nhan dien giong noi (zh-CN) roi so tung chu voi cau goc -> diem %.
     Cau dat >= 70% duoc +1 sao (moi cau 1 lan). */
  var RP_LESSONS = /\/lessons\/(hsk1-|hsk1v3-|hsk2v3-|hsk3v3-|hsk4v3-|hsk3-|hsk4-|yct-)?bai-\d+\.html$/;
  var RP_PASS = 70;
  var rpStates = {};   // dpIndex -> { phase, role, hint, step, results, heard, showHint }
  var rpRec = null;

  function rpEnabled() {
    return !!(currentHubLesson && RP_LESSONS.test(currentHubLesson.fullPageUrl || ''));
  }
  function rpClean(s) { return String(s || '').replace(/[^㐀-鿿A-Za-z0-9]/g, ''); }
  // So chu theo day con chung dai nhat: tra ve diem % va danh dau chu nao da noi dung
  function rpCompare(target, heard) {
    var a = rpClean(target), b = rpClean(heard);
    var n = a.length, m = b.length, i, j;
    if (!n) return { score: 0, hit: [] };
    var dp = [];
    for (i = 0; i <= n; i++) { dp.push(new Array(m + 1).fill(0)); }
    for (i = n - 1; i >= 0; i--) for (j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
    var hit = new Array(n).fill(false);
    i = 0; j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) { hit[i] = true; i++; j++; }
      else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
      else j++;
    }
    var extra = Math.max(0, m - dp[0][0]);
    var score = Math.round(100 * dp[0][0] / (n + extra * 0.5));
    return { score: Math.max(0, Math.min(100, score)), hit: hit, chars: a };
  }
  function rpSay(text, onEnd) {
    if (!window.speechSynthesis) { if (onEnd) onEnd(); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN';
    u.rate = 0.9;
    if (!vpZhVoice) vpZhVoice = vpPickZhVoice();
    if (vpZhVoice) u.voice = vpZhVoice;
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    // phong khi trinh duyet khong bao onend
    setTimeout(fin, 1200 + text.length * 420);
    window.speechSynthesis.speak(u);
  }
  function rpStopRec() {
    if (rpRec) { try { rpRec.abort(); } catch (e) { /* bo qua */ } rpRec = null; }
    if (window.DocTo) window.DocTo.stop();   // luot doc to (buoc Doc theo) dang nghe
  }
  function rpSpeakers(scene) {
    var seen = {}, out = [];
    scene.lines.forEach(function (l) {
      var sp = typeof l.sp === 'number' ? l.sp : 0;
      if (!seen[sp]) { seen[sp] = 1; out.push(sp); }
    });
    return out;
  }

  // Luu ket qua nhap vai vao diem bai hoc (giao vien xem trong bao cao):
  // giu lan tot nhat cua tung doan + vai, tong hop thanh so cau noi dat / tong cau.
  function rpRecord(scene, idx, st) {
    if (!currentHubLesson) return;
    var mine = scene.lines.filter(function (l) { return (l.sp || 0) === st.role; }).length;
    var passed = 0, sum = 0;
    scene.lines.forEach(function (l, li) {
      if ((l.sp || 0) !== st.role) return;
      var sc = st.results[li] || 0;
      sum += sc;
      if (sc >= RP_PASS) passed++;
    });
    var prev = (getLessonScores(currentHubLesson) || {}).roleplay || {};
    var parts = Object.assign({}, prev.parts || {});
    var key = idx + '-' + st.role;
    if (!parts[key] || passed > parts[key].c || (passed === parts[key].c && sum / mine > parts[key].avg)) {
      parts[key] = { c: passed, t: mine, avg: Math.round(sum / Math.max(1, mine)) };
    }
    var correct = 0, total = 0;
    Object.keys(parts).forEach(function (k) { correct += parts[k].c; total += parts[k].t; });
    recordLessonScore(currentHubLesson, 'roleplay', { correct: correct, total: total, parts: parts });
  }

  function rpMount(body, scene, idx) {
    if (!rpEnabled()) return;
    var speakers = rpSpeakers(scene);
    if (speakers.length < 2) return;
    var host = document.createElement('div');
    host.className = 'rp-box';
    host.id = 'rpBox';
    body.appendChild(host);
    if (!rpStates[idx]) rpStates[idx] = { phase: 'pick', role: speakers[0], hint: 'full', step: 0, results: {} };
    rpRender(host, scene, idx);
  }

  function rpRender(host, scene, idx) {
    var st = rpStates[idx];
    var letter = function (sp) { return spEsc(vaiTen(scene, sp)); };
    var html = '';

    if (st.phase === 'pick') {
      host.innerHTML = '<p class="rp-chon-h">Em muốn làm ai?</p><div class="rp-vai-ds">' +
        rpSpeakers(scene).map(function (sp) {
          var mine = scene.lines.filter(function (l) { return (l.sp || 0) === sp; });
          return '<button type="button" class="rp-vai" data-role="' + sp + '"><span class="rp-av dp-sp' + sp + '">' + nvAvatar(scene, sp) + '</span>' +
            '<b>' + spEsc(vaiTen(scene, sp)) + '</b><span>nói ' + mine.length + ' câu</span></button>';
        }).join('') + '</div>' +
        '<div class="rp-muc" role="group" aria-label="Mức gợi ý"><button type="button" data-hint="full" aria-pressed="' + (st.hint === 'full') + '">Dễ: có chữ Hán</button>' +
          '<button type="button" data-hint="vn" aria-pressed="' + (st.hint === 'vn') + '">Khó: chỉ nghĩa</button></div>';
      $all('[data-hint]', host).forEach(function (b) {
        b.addEventListener('click', function () { st.hint = b.getAttribute('data-hint'); rpRender(host, scene, idx); });
      });
      $all('.rp-vai', host).forEach(function (b) {
        b.addEventListener('click', function () {
          st.role = parseInt(b.getAttribute('data-role'), 10);
          st.phase = 'play'; st.step = 0; st.results = {}; st.heard = null; st.showHint = false;
          rpRender(host, scene, idx);
          host.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      });
      return;
    }

    if (st.phase === 'done') {
      var mineIdx = [];
      scene.lines.forEach(function (l, li) { if ((l.sp || 0) === st.role) mineIdx.push(li); });
      var scored = mineIdx.filter(function (li) { return typeof st.results[li] === 'number'; });
      // cau bo qua tinh 0 diem; khong cham duoc cau nao (trinh duyet khong nhan giong) thi chi bao hoan thanh
      var avg = scored.length ? Math.round(mineIdx.reduce(function (s, li) { return s + (st.results[li] || 0); }, 0) / mineIdx.length) : null;
      var passed = scored.filter(function (li) { return st.results[li] >= RP_PASS; }).length;
      html += '<div class="rp-done">' +
        '<div class="rp-done-big">' + (avg == null ? '👏' : avg + '%') + '</div>' +
        '<div class="rp-done-txt">' + (avg == null
          ? 'Em đã xong vai ' + letter(st.role) + '.'
          : 'Em đã đóng vai ' + letter(st.role) + ': nói đạt ' + passed + '/' + mineIdx.length + ' câu.' + (avg >= 85 ? ' Tuyệt vời!' : avg >= RP_PASS ? ' Tốt lắm!' : ' Luyện thêm một lượt nữa nhé!')) + '</div>' +
        '<div class="rp-done-list">' + mineIdx.map(function (li) {
          var sc = st.results[li];
          return '<div class="rp-done-row"><span class="hanzi">' + scene.lines[li].zh + '</span><span class="rp-score ' + (typeof sc !== 'number' ? 'is-skip' : sc >= RP_PASS ? 'is-ok' : 'is-low') + '">' + (typeof sc === 'number' ? sc + '%' : 'bỏ qua') + '</span></div>';
        }).join('') + '</div>' +
        '<div class="rp-actions"><button type="button" class="rp-btn" id="rpAgain">↻ Làm lại vai này</button>' +
        '<button type="button" class="rp-btn is-main" id="rpSwap">⇄ Đổi vai</button></div>' +
      '</div>';
      host.innerHTML = html;
      $('#rpAgain', host).addEventListener('click', function () { st.phase = 'play'; st.step = 0; st.results = {}; st.heard = null; st.showHint = false; rpRender(host, scene, idx); });
      $('#rpSwap', host).addEventListener('click', function () {
        var sps = rpSpeakers(scene);
        st.role = sps[(sps.indexOf(st.role) + 1) % sps.length];
        st.phase = 'pick';
        rpRender(host, scene, idx);
      });
      return;
    }

    // phase === 'play'
    var lines = scene.lines;
    var cur = lines[st.step];
    var isMine = (cur.sp || 0) === st.role;
    var conv = lines.slice(0, st.step).map(function (l, li) {
      var sp = l.sp || 0, mine = sp === st.role;
      var sc = st.results[li];
      return '<div class="rp-line' + (sp % 2 ? ' is-b' : '') + (mine ? ' is-me' : '') + '">' +
        '<span class="rp-av dp-sp' + sp + '">' + nvAvatar(scene, sp) + '</span>' +
        '<div class="rp-bub"><div class="hanzi rp-zh">' + l.zh + '</div><div class="rp-py">' + l.py + '</div>' +
        (mine && typeof sc === 'number' ? '<span class="rp-score ' + (sc >= RP_PASS ? 'is-ok' : 'is-low') + '">' + sc + '%</span>' : '') +
        '</div></div>';
    }).join('');
    html += '<div class="rp-progress">Câu ' + (st.step + 1) + '/' + lines.length + ' · Em là <b>' + letter(st.role) + '</b></div>' +
      '<div class="rp-conv">' + conv + '</div>';

    if (!isMine) {
      html += '<div class="rp-line' + ((cur.sp || 0) % 2 ? ' is-b' : '') + ' is-now">' +
        '<span class="rp-av dp-sp' + (cur.sp || 0) + '">' + nvAvatar(scene, cur.sp || 0) + '</span>' +
        '<div class="rp-bub"><div class="rp-speaking">' + uiIcon('loa') + letter(cur.sp || 0) + ' đang nói…</div>' +
        '<div class="hanzi rp-zh">' + cur.zh + '</div><div class="rp-py">' + cur.py + '</div><div class="rp-vn">' + cur.vn + '</div></div></div>' +
        '<div class="rp-actions"><button type="button" class="rp-btn" id="rpReplay">' + uiIcon('loa') + 'Nghe lại</button>' +
        '<button type="button" class="rp-btn is-main" id="rpNext">Tiếp →</button></div>';
    } else {
      var res = st.heard;
      var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      var showZh = st.hint === 'full' || st.showHint || res;
      var targetHtml = cur.zh;
      if (res && res.cmp) {
        // to mau tung chu: xanh = da noi dung, do = thieu/sai
        var k = 0;
        targetHtml = cur.zh.split('').map(function (ch) {
          if (!/[㐀-鿿A-Za-z0-9]/.test(ch)) return ch;
          var ok = res.cmp.hit[k++];
          return '<span class="' + (ok ? 'rp-ch-ok' : 'rp-ch-miss') + '">' + ch + '</span>';
        }).join('');
      }
      html += '<div class="rp-turn">' +
        '<div class="rp-turn-h">🎤 Đến lượt em (' + letter(st.role) + ')</div>' +
        '<div class="rp-vn-big">' + cur.vn + '</div>' +
        (showZh
          ? '<div class="hanzi rp-zh-big">' + targetHtml + '</div><div class="rp-py">' + cur.py + '</div>'
          : '<button type="button" class="rp-link" id="rpShowHint">💡 Quên rồi? Xem gợi ý chữ Hán</button>') +
        (res ? (res.cmp
            ? '<div class="rp-heard">Máy nghe được: <span class="hanzi">「' + (res.text || '…') + '」</span></div>' +
              '<div class="rp-result ' + (res.cmp.score >= RP_PASS ? 'is-ok' : 'is-low') + '"><b>' + res.cmp.score + '%</b> · ' +
                (res.cmp.score >= 90 ? 'Xuất sắc! Nói rất chuẩn.' : res.cmp.score >= RP_PASS ? 'Tốt! Chữ màu đỏ là chỗ máy chưa nghe rõ.' : 'Chưa rõ lắm. Nghe mẫu rồi nói lại nhé — chữ màu đỏ là chỗ còn thiếu.') + '</div>'
            : '<div class="rp-result is-skip">' + res.text + '</div>')
          : '') +
        '<div class="rp-status" id="rpStatus"></div>' +
        '<div class="rp-actions">' +
          (SR ? '<button type="button" class="rp-btn is-mic" id="rpMic">🎙️ ' + (res ? 'Nói lại' : 'Bấm để nói') + '</button>' : '') +
          '<button type="button" class="rp-btn" id="rpModel">' + uiIcon('loa') + 'Nghe mẫu</button>' +
          (res || !SR ? '<button type="button" class="rp-btn is-main" id="rpNext">' + (SR ? 'Tiếp →' : 'Mình đã nói xong →') + '</button>'
                      : '<button type="button" class="rp-btn is-ghost" id="rpSkip">Bỏ qua</button>') +
        '</div>' +
        (!SR ? '<div class="rp-note">Trình duyệt này chưa hỗ trợ nhận giọng nói — em hãy đọc to câu trên, rồi bấm "Mình đã nói xong". (Dùng Chrome hoặc Edge để được chấm điểm.)</div>' : '') +
      '</div>';
    }
    host.innerHTML = html;

    function next() {
      rpStopRec();
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      st.step++; st.heard = null; st.showHint = false;
      if (st.step >= lines.length) { st.phase = 'done'; rpRecord(scene, idx, st); }
      rpRender(host, scene, idx);
      // Xong vai -> ve lai nut di tiep (khen + hen doan sau)
      if (st.phase === 'done' && $('#dpbNav') && idx === dpIndex) dpVeNav($('#dpBody'), scene, dpQuizState[idx], 3, dpCacBuoc(scene));
    }
    var nextBtn = $('#rpNext', host);
    if (nextBtn) nextBtn.addEventListener('click', next);
    var skipB = $('#rpSkip', host);
    if (skipB) skipB.addEventListener('click', next);
    var hintB = $('#rpShowHint', host);
    if (hintB) hintB.addEventListener('click', function () { st.showHint = true; rpRender(host, scene, idx); });
    var modelB = $('#rpModel', host);
    if (modelB) modelB.addEventListener('click', function () { rpSay(cur.zh); });
    var replayB = $('#rpReplay', host);
    if (replayB) replayB.addEventListener('click', function () { rpSay(cur.zh); });

    if (!isMine) {
      // May tu doc loi vai kia, doc xong thi tu chuyen sang cau tiep theo
      var myStep = st.step;
      rpSay(cur.zh, function () {
        setTimeout(function () {
          if (rpStates[idx] === st && st.phase === 'play' && st.step === myStep && document.body.contains(host)) next();
        }, 700);
      });
      return;
    }

    var micB = $('#rpMic', host);
    if (micB) micB.addEventListener('click', function () {
      if (rpRec) { try { rpRec.stop(); } catch (e) { /* bo qua */ } return; }
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      var SRc = window.SpeechRecognition || window.webkitSpeechRecognition;
      var rec;
      try { rec = new SRc(); } catch (e) { return; }
      rec.lang = 'zh-CN';
      rec.continuous = false;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      var finalText = '', interim = '';
      var statusEl = $('#rpStatus', host);
      rec.onresult = function (e) {
        interim = '';
        for (var k = e.resultIndex; k < e.results.length; k++) {
          if (e.results[k].isFinal) finalText += e.results[k][0].transcript;
          else interim += e.results[k][0].transcript;
        }
        if (statusEl) statusEl.innerHTML = '👂 <span class="hanzi">' + (finalText + interim) + '</span>';
      };
      rec.onerror = function (e) {
        if (e && (e.error === 'not-allowed' || e.error === 'service-not-allowed')) {
          st.heard = { text: 'Chưa có quyền dùng micro — hãy cho phép micro cho trang này rồi thử lại.' };
        }
      };
      rec.onend = function () {
        rpRec = null;
        if (rpStates[idx] !== st || !document.body.contains(host)) return;
        var said = finalText || interim;
        if (said) {
          var cmp = rpCompare(cur.zh, said);
          st.heard = { text: said, cmp: cmp };
          var best = st.results[st.step];
          if (typeof best !== 'number' || cmp.score > best) st.results[st.step] = cmp.score;
          if (cmp.score >= RP_PASS && window.hwStarAnswer) {
            window.hwStarAnswer(currentHubLesson.fullPageUrl + '|rp|' + idx + '|' + st.step);
          }
        } else if (!st.heard || st.heard.cmp) {
          st.heard = { text: 'Máy chưa nghe thấy gì. Em bấm micro rồi nói to, rõ hơn nhé.' };
        }
        rpRender(host, scene, idx);
      };
      try { rec.start(); } catch (e) { return; }
      rpRec = rec;
      micB.textContent = '⏹ Nói xong';
      micB.classList.add('is-rec');
      if (statusEl) statusEl.innerHTML = '<span class="rp-rec-dot"></span> Đang nghe… em hãy nói câu của mình';
    });
  }


  /* ---------------- Noi · Hoi thoai phan xa (HSK 1) ----------------
     May doc loi nhan vat kia, doc xong TU BAT micro cho hoc sinh noi cau tiep theo (co dong ho
     phan xa); noi xong (hoac het gio) may cham ngay cau do bang cach so tung chu voi cau goc
     (rpCompare), to mau chu dung / thieu, roi tu chuyen cau — cuoc hoi thoai chay lien mach.
     Muc goi y: De (thay chu Han) · Vua (chi thay nghia tieng Viet) · Kho (khong goi y, chi nghe). */
  var HTP_LEVELS = { hsk1: 1, hsk1v3: 1 };
  var htp = null;       // trang thai luot dang choi
  var htpMoDoi = false;
  var htpCfg = { scene: -2, role: 1, hint: 'vn' };   // -2 = ca bai + on bai truoc, -1 = noi lien cac doan
  var spOn = [];        // [{ n, cap: [[cau hoi, cau dap], ...] }] cua toi da 3 bai truoc (on xoan oc)

  // Cac cap "hoi – dap" trong bai khoa cua mot bai (cau hoi cua nguoi nay + cau dap cua nguoi kia)
  function htpCapHoiDap(dialog) {
    var out = [];
    (dialog || []).forEach(function (d) {
      var ls = (d && d.lines) || [];
      for (var i = 0; i + 1 < ls.length; i++) {
        if (!ls[i].zh || !ls[i + 1].zh || (ls[i].sp || 0) === (ls[i + 1].sp || 0)) continue;
        if (/[？?]\s*$/.test(ls[i].zh) || /(吗|呢|什么|谁|哪|几|多少|怎么)/.test(ls[i].zh)) out.push([ls[i], ls[i + 1]]);
      }
    });
    return out;
  }
  // Nap bai khoa cua toi da 3 bai truoc trong cung cap
  function htpNapOn(levelId, lesson) {
    var ds = ((APP_DATA.lessons && APP_DATA.lessons[levelId]) || []).filter(function (l) { return l.number < lesson.number; })
      .sort(function (a, b) { return b.number - a.number; }).slice(0, 3);
    return Promise.all(ds.map(function (l) {
      return loadLessonRawData(l).then(function (d) { return { n: l.number, cap: htpCapHoiDap(d.dialogData) }; }).catch(function () { return { n: l.number, cap: [] }; });
    })).then(function (ds2) { return ds2.filter(function (x) { return x.cap.length; }); });
  }
  // Ghep: cac doan cua bai nay noi lien, sau moi doan chen 1–2 cap hoi–dap cua bai truoc.
  // Cap on luon theo thu tu "nguoi hoi = vai A, nguoi dap = vai B" de vai B la vai phan xa.
  function htpGhepOn(scenes) {
    var pool = [];
    spOn.forEach(function (b) {
      var c = b.cap.slice().sort(function () { return Math.random() - 0.5; }).slice(0, 2);
      c.forEach(function (p) { pool.push({ n: b.n, p: p }); });
    });
    pool = pool.slice(0, Math.max(scenes.length, 4));
    var out = [], k = 0;
    function themCap(x) {
      out.push({ sp: 0, zh: x.p[0].zh, py: x.p[0].py || '', vn: x.p[0].vn || '', on: x.n });
      out.push({ sp: 1, zh: x.p[1].zh, py: x.p[1].py || '', vn: x.p[1].vn || '', on: x.n });
    }
    scenes.forEach(function (d) {
      d.lines.forEach(function (l) { out.push(l); });
      if (pool[k]) themCap(pool[k++]);
    });
    while (k < pool.length) themCap(pool[k++]);
    return out;
  }
  var spDialog = null;  // dialogData cua bai (nap cung luc voi speakingData)

  function htpCo() { return !!(HTP_LEVELS[currentHubLevelId] && spDialog && spDialog.some(function (d) { return d && d.lines && d.lines.length >= 2; })); }
  function htpScenes() { return (spDialog || []).filter(function (d) { return d && d.lines && d.lines.length >= 2; }); }
  function htpHuy() {
    if (!htp) return;
    htp.hen.forEach(clearTimeout); htp.hen = [];
    if (htp.dem) { clearInterval(htp.dem); htp.dem = null; }
    rpStopRec();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  }
  function htpSau(ms, fn) { var t = setTimeout(fn, ms); htp.hen.push(t); }
  // Thoi gian phan xa theo do dai cau: 4 giay + 0,6 giay moi chu, toi da 15 giay
  function htpGiay(zh) { return Math.min(15, Math.round(4 + rpClean(zh).length * 0.6)); }

  function renderSpeakHtp(wrap) {
    var scenes = htpScenes();
    if (!htp || htp.phase === 'pick') { htpVeChon(wrap, scenes); return; }
    htpVe(wrap);
  }
  function htpVeChon(wrap, scenes) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    // Lua chon thuc te (khong ghi de htpCfg: bai truoc nap xong sau thi "Ca bai + on" van la mac dinh)
    var chonSc = htpCfg.scene;
    if (chonSc === -2 && !spOn.length) chonSc = -1;
    if (chonSc >= scenes.length || (chonSc === -1 && scenes.length < 2)) chonSc = scenes.length > 1 ? -1 : 0;
    // -2: ca bai + chen cap hoi–dap bai truoc · -1: cac doan noi lien · >= 0: mot doan
    var sc = chonSc === -2 ? { scene: '', lines: htpGhepOn(scenes) }
      : chonSc === -1 ? { scene: '', lines: scenes.reduce(function (a, d) { return a.concat(d.lines); }, []) }
      : scenes[chonSc] || scenes[0];
    var soOn = sc.lines.filter(function (l) { return l.on; }).length / 2;
    var sps = rpSpeakers(sc);
    if (sps.indexOf(htpCfg.role) < 0) htpCfg.role = sps[sps.length > 1 ? 1 : 0];
    var letter = function (sp) { return 'ABCD'.charAt(sp) || 'A'; };
    wrap.innerHTML =
      '<div class="htp">' +
        '<div class="htp-ngay"><img src="/images/game/luot-gautruc.svg" alt="" width="96" height="96"><div class="htp-ngay-chu">' +
          '<h2>Nói chuyện với gấu trúc</h2>' +
          '<p>Gấu nói một câu, em đáp một câu. Em đóng <b>' + spEsc(vaiTen(sc, htpCfg.role)) + '</b>, ' + sc.lines.filter(function (l) { return (l.sp || 0) === htpCfg.role; }).length + ' câu. Máy chấm từng câu cho em.</p>' +
          '<button type="button" class="ht-nut" id="htpStart">Bắt đầu nói <span aria-hidden="true">▶</span></button></div></div>' +
        (SR ? '' : '<div class="htp-canh">⚠️ Trình duyệt này chưa nhận được giọng nói. Hãy mở bằng <b>Chrome</b> hoặc <b>Edge</b> (máy tính hoặc Android) để máy chấm điểm.</div>') +
        '<details class="htp-doi"' + (htpMoDoi ? ' open' : '') + '><summary>Đổi đoạn, đổi vai hoặc độ khó</summary>' +
        '<div class="rp-label">1. Chọn đoạn hội thoại</div><div class="htp-chon">' +
          (spOn.length ? '<button type="button" class="htp-o' + (chonSc === -2 ? ' active' : '') + '" data-htp-scene="-2">⭐ Cả bài + ôn bài trước<small>' +
            (chonSc === -2 ? sc.lines.length + ' câu · ' + soOn + ' cặp hỏi–đáp của bài ' + spOn.map(function (b) { return b.n; }).sort(function (a, b) { return a - b; }).join(', ') : 'chen câu của bài ' + spOn.map(function (b) { return b.n; }).sort(function (a, b) { return a - b; }).join(', ')) + '</small></button>' : '') +
          (scenes.length > 1 ? '<button type="button" class="htp-o' + (chonSc === -1 ? ' active' : '') + '" data-htp-scene="-1">Cả ' + scenes.length + ' đoạn liền nhau<small>' + scenes.reduce(function (a, d) { return a + d.lines.length; }, 0) + ' câu · chỉ bài này</small></button>' : '') +
          scenes.map(function (s, i) {
          return '<button type="button" class="htp-o' + (i === chonSc ? ' active' : '') + '" data-htp-scene="' + i + '">Bài khoá ' + (i + 1) +
            '<small>' + spEsc(String(s.scene || '').split('·')[0].trim() || (s.lines.length + ' câu')) + '</small></button>';
        }).join('') + '</div>' +
        '<div class="rp-label">2. Em đóng vai</div><div class="rp-roles">' + sps.map(function (sp) {
          var mine = sc.lines.filter(function (l) { return (l.sp || 0) === sp; });
          return '<button type="button" class="rp-role' + (htpCfg.role === sp ? ' active' : '') + '" data-htp-role="' + sp + '">' +
            '<span class="rp-av dp-sp' + sp + '">' + nvAvatar(sc, sp) + '</span>' +
            '<span class="rp-role-txt"><b>' + spEsc(vaiTen(sc, sp)) + '</b> · ' + mine.length + ' câu' + (sp === (sc.lines[0].sp || 0) ? ' · nói trước' : ' · máy hỏi trước') + '</span></button>';
        }).join('') + '</div>' +
        '<div class="rp-label">3. Gợi ý khi đến lượt em</div><div class="rp-hints">' +
          '<button type="button" class="rp-hint' + (htpCfg.hint === 'zh' ? ' active' : '') + '" data-htp-hint="zh"><b>Dễ</b> · thấy chữ Hán</button>' +
          '<button type="button" class="rp-hint' + (htpCfg.hint === 'vn' ? ' active' : '') + '" data-htp-hint="vn"><b>Vừa</b> · chỉ thấy nghĩa tiếng Việt</button>' +
          '<button type="button" class="rp-hint' + (htpCfg.hint === 'none' ? ' active' : '') + '" data-htp-hint="none"><b>Khó</b> · không gợi ý, tự phản xạ</button>' +
        '</div>' +
        '</details>' +
      '</div>';
    $('.htp-doi', wrap).addEventListener('toggle', function (e) { htpMoDoi = e.target.open; });
    $all('[data-htp-scene]', wrap).forEach(function (b) { b.addEventListener('click', function () { htpCfg.scene = +b.getAttribute('data-htp-scene'); htpVeChon(wrap, scenes); }); });
    $all('[data-htp-role]', wrap).forEach(function (b) { b.addEventListener('click', function () { htpCfg.role = +b.getAttribute('data-htp-role'); htpVeChon(wrap, scenes); }); });
    $all('[data-htp-hint]', wrap).forEach(function (b) { b.addEventListener('click', function () { htpCfg.hint = b.getAttribute('data-htp-hint'); htpVeChon(wrap, scenes); }); });
    $('#htpStart', wrap).addEventListener('click', function () {
      htpHuy();
      htp = { phase: 'play', scene: sc, sceneIdx: chonSc, role: htpCfg.role, hint: htpCfg.hint, step: 0, results: {}, heard: {}, hen: [], dem: null, dang: '', tam: false };
      htpVe(wrap);
      htpChay(wrap);
    });
  }

  function htpVe(wrap) {
    var st = htp, lines = st.scene.lines, letter = function (sp) { return 'ABCD'.charAt(sp) || 'A'; };
    if (st.phase === 'done') { htpVeXong(wrap); return; }
    var conv = lines.slice(0, st.step + 1).map(function (l, li) {
      var sp = l.sp || 0, mine = sp === st.role, now = li === st.step;
      var sc = st.results[li], h = st.heard[li];
      var zh = l.zh;
      var coAi = mine && h && h.ai && !h.ai.dang && !h.ai.hong;
      if (mine && h && h.cmp && !coAi) {
        var k = 0;
        zh = l.zh.split('').map(function (ch) {
          if (!/[㐀-鿿A-Za-z0-9]/.test(ch)) return ch;
          return '<span class="' + (h.cmp.hit[k++] ? 'rp-ch-ok' : 'rp-ch-miss') + '">' + ch + '</span>';
        }).join('');
      }
      var noiDung;
      if (mine && now && !h) {
        // den luot em: hien goi y theo muc da chon
        noiDung = '<div class="htp-luot">🎤 Đến lượt em</div>' +
          (st.hint === 'zh' ? '<div class="hanzi rp-zh">' + l.zh + '</div>' : '') +
          (st.hint !== 'none' ? '<div class="rp-vn">' + l.vn + '</div>' : '<div class="rp-vn">Nghe câu vừa rồi và đáp lại…</div>') +
          '<div class="htp-tg"><i id="htpTg"></i></div><div class="htp-nghe" id="htpNghe"></div>';
      } else if (!mine && now && st.dang === 'doc') {
        noiDung = '<div class="rp-speaking">' + uiIcon('loa') + spEsc(vaiTen(st.scene, sp)) + ' đang nói…</div>' +
          (st.hint === 'none' ? '' : '<div class="hanzi rp-zh">' + l.zh + '</div><div class="rp-vn">' + l.vn + '</div>');
      } else if (coAi) {
        // AI cham theo y: hien cau em noi la chinh, cau bai khoa chi de tham khao
        noiDung = '<div class="htp-em-noi">Em nói:</div><div class="hanzi rp-zh">' + spEsc(h.text) + '</div>' +
          '<div class="htp-mau">Câu trong bài: <span class="hanzi">' + l.zh + '</span> · ' + l.vn + '</div>';
      } else {
        noiDung = '<div class="hanzi rp-zh">' + zh + '</div>' +
          (mine && h && h.text && h.cmp ? '<div class="htp-nghe-duoc">Máy nghe: <span class="hanzi">「' + spEsc(h.text) + '」</span></div>' : '') +
          (mine && h && !h.cmp ? '<div class="htp-nghe-duoc">' + spEsc(h.text) + '</div>' : '') +
          '<div class="rp-vn">' + l.vn + '</div>';
      }
      return '<div class="rp-line' + (sp % 2 ? ' is-b' : '') + (mine ? ' is-me' : '') + (now ? ' is-now' : '') + '">' +
        '<span class="rp-av dp-sp' + sp + '">' + nvAvatar(st.scene, sp) + '</span>' +
        '<div class="rp-bub">' + (l.on ? '<span class="htp-on">🔁 Ôn bài ' + l.on + '</span>' : '') + noiDung +
          (mine && typeof sc === 'number' ? '<span class="rp-score ' + (sc >= RP_PASS ? 'is-ok' : 'is-low') + '">' + sc + '%</span>' : '') +
        '</div></div>';
    }).join('');
    var cur = lines[st.step], mineNow = (cur.sp || 0) === st.role, h = st.heard[st.step];
    var ketQua = '';
    if (mineNow && h && h.ai && h.ai.dang) {
      ketQua = '<div class="htp-diem is-cho">🤖 AI đang chấm câu của em…</div>';
    } else if (mineNow && h && h.ai && !h.ai.hong) {
      var a = h.ai, d = a.diem * 10;
      ketQua = '<div class="htp-diem ' + (d >= RP_PASS ? 'is-ok' : 'is-low') + '"><b>' + d + '%</b> ' +
          (d >= 90 ? 'Xuất sắc — đúng ý, đúng ngữ pháp!' : d >= RP_PASS ? 'Tốt — đúng ý cuộc hội thoại.' : a.dungCauTruc ? 'Đúng ý nhưng còn lỗi ngữ pháp.' : 'Chưa trả lời đúng ý câu vừa nghe.') + '</div>' +
        '<div class="htp-ai">' + (a.nhanXet ? '<p>💬 ' + spEsc(a.nhanXet) + '</p>' : '') +
          (a.loi && a.loi.length ? '<ul>' + a.loi.map(function (x) {
            return '<li><s class="hanzi">' + spEsc(x.sai) + '</s> → <b class="hanzi">' + spEsc(x.sua) + '</b>' + (x.giai ? ' — ' + spEsc(x.giai) : '') + '</li>';
          }).join('') + '</ul>' : '') +
          (a.cauSua && rpClean(a.cauSua) !== rpClean(h.text) ? '<p>✏️ Nói đúng: <b class="hanzi">' + spEsc(a.cauSua) + '</b></p>' : '') + '</div>';
    } else if (mineNow && h && h.cmp) {
      ketQua = '<div class="htp-diem ' + (h.cmp.score >= RP_PASS ? 'is-ok' : 'is-low') + '"><b>' + h.cmp.score + '%</b> ' +
          (h.cmp.score >= 90 ? 'Xuất sắc!' : h.cmp.score >= RP_PASS ? 'Tốt lắm!' : 'Chưa rõ — chữ đỏ là chỗ còn thiếu') + '</div>' +
        (h.ai && h.ai.hong ? '<div class="htp-ai is-du"><p>ℹ️ ' + spEsc(h.ai.hong) + '</p></div>' : '');
    }
    var nut = '<div class="rp-actions">' +
      (mineNow && h ? '<button type="button" class="rp-btn" id="htpLai">🔁 Nói lại câu này</button>' : '') +
      (mineNow && !h && st.dang === 'nghe' ? '<button type="button" class="rp-btn is-main" id="htpXong">⏹ Em nói xong</button>' : '') +
      '<button type="button" class="rp-btn" id="htpMau">' + uiIcon('loa') + 'Nghe mẫu</button>' +
      '<button type="button" class="rp-btn is-ghost" id="htpDung">' + (st.tam ? '▶ Chạy tiếp' : '⏸ Tạm dừng') + '</button>' +
      (mineNow && h ? '<button type="button" class="rp-btn is-main" id="htpTiep">Tiếp →</button>' : '') +
      '</div>';
    wrap.innerHTML = '<div class="htp">' +
      '<div class="rp-progress">' + (st.sceneIdx === -2 ? 'Cả bài + ôn bài trước' : st.sceneIdx < 0 ? 'Cả các đoạn' : 'Bài khoá ' + (st.sceneIdx + 1)) + ' · Câu ' + (st.step + 1) + '/' + lines.length + ' · Em là <b>' + spEsc(vaiTen(st.scene, st.role)) + '</b>' +
        ' · <button type="button" class="rp-link" id="htpVeChon">Đổi đoạn / vai</button></div>' +
      '<div class="rp-conv htp-conv">' + conv + '</div>' + ketQua + nut + '</div>';
    var c = $('.htp-conv', wrap);
    if (c) c.scrollTop = c.scrollHeight;
    var b;
    if ((b = $('#htpVeChon', wrap))) b.addEventListener('click', function () { htpHuy(); htp.phase = 'pick'; renderSpeakHtp(wrap); });
    if ((b = $('#htpMau', wrap))) b.addEventListener('click', function () { rpStopRec(); rpSay(cur.zh); });
    if ((b = $('#htpXong', wrap))) b.addEventListener('click', function () { if (rpRec) { try { rpRec.stop(); } catch (e) { /* */ } } });
    if ((b = $('#htpLai', wrap))) b.addEventListener('click', function () { htpHuy(); delete st.heard[st.step]; st.tam = false; htpVe(wrap); htpNghe(wrap); });
    if ((b = $('#htpTiep', wrap))) b.addEventListener('click', function () { htpHuy(); htpTiep(wrap); });
    if ((b = $('#htpDung', wrap))) b.addEventListener('click', function () {
      st.tam = !st.tam;
      if (st.tam) { htpHuy(); st.dang = ''; htpVe(wrap); }
      else { htpVe(wrap); htpChay(wrap); }
    });
  }

  // Chay buoc hien tai: cau cua may -> doc roi sang cau sau; cau cua em -> bat micro
  function htpChay(wrap) {
    var st = htp;
    if (!st || st.phase !== 'play' || st.tam) return;
    var cur = st.scene.lines[st.step];
    if ((cur.sp || 0) !== st.role) {
      st.dang = 'doc';
      htpVe(wrap);
      var buoc = st.step;
      rpSay(cur.zh, function () {
        if (htp !== st || st.step !== buoc || st.tam) return;
        htpSau(350, function () { htpTiep(wrap); });
      });
    } else if (!st.heard[st.step]) {
      htpNghe(wrap);
    }
  }
  function htpTiep(wrap) {
    var st = htp;
    st.step++;
    st.dang = '';
    if (st.step >= st.scene.lines.length) { htpKetThuc(wrap); return; }
    htpVe(wrap);
    htpChay(wrap);
  }

  // Bat micro + dong ho phan xa; ket thuc (noi xong / het gio) thi cham ngay
  function htpNghe(wrap) {
    var st = htp, cur = st.scene.lines[st.step], buoc = st.step;
    var SRc = window.SpeechRecognition || window.webkitSpeechRecognition;
    st.dang = 'nghe';
    htpVe(wrap);
    if (!SRc) {
      st.heard[buoc] = { text: 'Trình duyệt chưa chấm được giọng nói — em đọc to câu này rồi bấm Tiếp.' };
      htpVe(wrap);
      return;
    }
    var rec;
    try { rec = new SRc(); } catch (e) { return; }
    rec.lang = 'zh-CN'; rec.continuous = false; rec.interimResults = true; rec.maxAlternatives = 1;
    var finalText = '', interim = '', xong = false;
    var giay = htpGiay(cur.zh), bd = Date.now();
    rec.onresult = function (e) {
      interim = '';
      for (var k = e.resultIndex; k < e.results.length; k++) {
        if (e.results[k].isFinal) finalText += e.results[k][0].transcript;
        else interim += e.results[k][0].transcript;
      }
      var n = $('#htpNghe', wrap);
      if (n) n.innerHTML = '👂 <span class="hanzi">' + spEsc(finalText + interim) + '</span>';
    };
    rec.onerror = function (e) {
      if (e && (e.error === 'not-allowed' || e.error === 'service-not-allowed')) {
        st.heard[buoc] = { text: 'Chưa có quyền dùng micro — bấm biểu tượng 🔒 trên thanh địa chỉ, cho phép micro rồi bấm "Nói lại câu này".' };
      }
    };
    rec.onend = function () {
      if (xong) return;
      xong = true;
      rpRec = null;
      if (st.dem) { clearInterval(st.dem); st.dem = null; }
      if (htp !== st || st.step !== buoc || st.phase !== 'play') return;
      var said = finalText || interim;
      if (said) {
        var cmp = rpCompare(cur.zh, said);
        var hh = { text: said, cmp: cmp, ai: { dang: true } };
        st.heard[buoc] = hh;
        st.dang = '';
        htpVe(wrap);
        // AI cham theo y + ngu phap (moi em mot cau tra loi); AI loi thi cham theo cau bai khoa
        var truoc = buoc > 0 ? st.scene.lines[buoc - 1] : null;
        htpChamAi(truoc && (truoc.sp || 0) !== st.role ? truoc.zh : '', cur, said).then(function (kq) {
          hh.ai = kq;
          return kq.diem * 10;
        }, function (e) {
          hh.ai = { hong: (e && e.message) || 'AI đang bận — máy chấm theo câu trong bài.' };
          return cmp.score;
        }).then(function (diem) {
          if (htp !== st || st.heard[buoc] !== hh) return;
          if (typeof st.results[buoc] !== 'number' || diem > st.results[buoc]) st.results[buoc] = diem;
          if (diem >= RP_PASS && window.hwStarAnswer && currentHubLesson) {
            window.hwStarAnswer(currentHubLesson.fullPageUrl + '|htp|' + st.sceneIdx + '|' + buoc);
          }
          htpVe(wrap);
          if (!st.tam && st.step === buoc) htpSau(diem >= RP_PASS ? 2200 : 4500, function () { if (htp === st && st.step === buoc && !st.tam) htpTiep(wrap); });
        });
        return;
      } else if (!st.heard[buoc]) {
        st.heard[buoc] = { text: '⏰ Hết giờ — máy chưa nghe thấy em nói. Bấm "Nói lại câu này" để thử lại, hoặc Tiếp.' };
        if (typeof st.results[buoc] !== 'number') st.results[buoc] = 0;
      }
      st.dang = '';
      htpVe(wrap);
      // Dat thi tu sang cau tiep sau 1,8 giay; chua dat thi cho 3,5 giay de em kip bam "Noi lai"
      var h = st.heard[buoc];
      if (!st.tam && h && h.cmp) htpSau(h.cmp.score >= RP_PASS ? 1800 : 3500, function () { if (htp === st && st.step === buoc && !st.tam) htpTiep(wrap); });
    };
    try { rec.start(); } catch (e) { return; }
    rpRec = rec;
    // thanh thoi gian phan xa
    st.dem = setInterval(function () {
      var con = Math.max(0, 1 - (Date.now() - bd) / (giay * 1000));
      var tg = $('#htpTg', wrap);
      if (tg) { tg.style.width = (con * 100).toFixed(1) + '%'; tg.classList.toggle('is-gap', con < 0.3); }
      if (con <= 0) { clearInterval(st.dem); st.dem = null; try { rec.stop(); } catch (e) { /* */ } }
    }, 100);
  }

  // Goi AI cham cau noi: hoi = cau nguoi kia vua noi, cur = dong cua em trong bai khoa (tham khao)
  function htpChamAi(hoi, cur, said) {
    var h = { 'Content-Type': 'application/json' };
    var au = readJSON(STORAGE_KEYS.auth, null);
    if (au && au.token) h.Authorization = 'Bearer ' + au.token;
    return fetch('/api/ai/cham-noi', { method: 'POST', headers: h, body: JSON.stringify({ hoi: hoi, vn: cur.vn, mau: cur.zh, tra: said }) })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok || typeof j.diem !== 'number') throw new Error(j.error || 'AI đang bận — máy chấm theo câu trong bài.');
          return j;
        });
      });
  }

  function htpKetThuc(wrap) {
    var st = htp;
    htpHuy();
    st.phase = 'done';
    var mine = [];
    st.scene.lines.forEach(function (l, li) { if ((l.sp || 0) === st.role) mine.push(li); });
    var passed = mine.filter(function (li) { return (st.results[li] || 0) >= RP_PASS; }).length;
    var sum = mine.reduce(function (s, li) { return s + (st.results[li] || 0); }, 0);
    st.tong = { mine: mine, passed: passed, avg: Math.round(sum / Math.max(1, mine.length)) };
    // ghi diem buoc Noi (giu lan tot nhat) de lo trinh tinh la da lam
    if (currentHubLesson) {
      var prev = (getLessonScores(currentHubLesson) || {}).speak;
      if (!prev || !prev.total || passed / mine.length >= (prev.correct || 0) / prev.total) {
        recordLessonScore(currentHubLesson, 'speak', { correct: passed, total: mine.length, done: true });
      }
    }
    htpVeXong(wrap);
  }
  function htpVeXong(wrap) {
    var st = htp, t = st.tong, lines = st.scene.lines;
    wrap.innerHTML = '<div class="htp"><div class="rp-done">' +
      '<div class="rp-done-big">' + t.avg + '%</div>' +
      '<div class="rp-done-txt">Em nói đạt <b>' + t.passed + '/' + t.mine.length + '</b> câu.' +
        (t.avg >= 85 ? ' Tuyệt vời, phản xạ rất tốt!' : t.avg >= RP_PASS ? ' Tốt lắm!' : ' Luyện thêm một lượt nữa nhé!') + '</div>' +
      '<div class="rp-done-list">' + t.mine.map(function (li) {
        var sc = st.results[li];
        var nghe = st.heard[li] && st.heard[li].text;
        return '<div class="rp-done-row"><span class="hanzi">' + (nghe ? spEsc(nghe) : lines[li].zh) + (lines[li].on ? ' <small class="htp-on">ôn bài ' + lines[li].on + '</small>' : '') + '</span><span class="rp-score ' + (sc >= RP_PASS ? 'is-ok' : 'is-low') + '">' + (sc || 0) + '%</span></div>';
      }).join('') + '</div>' +
      '<div class="rp-actions"><button type="button" class="rp-btn" id="htpLaiHet">↻ Nói lại đoạn này</button>' +
        '<button type="button" class="rp-btn" id="htpDoiVai">⇄ Đổi vai</button>' +
        '<button type="button" class="rp-btn is-main" id="htpDoanKhac">Đoạn khác →</button></div>' +
      '</div></div>';
    $('#htpLaiHet', wrap).addEventListener('click', function () { htpCfg.scene = st.sceneIdx; htpCfg.role = st.role; htp.phase = 'pick'; renderSpeakHtp(wrap); $('#htpStart', wrap).click(); });
    $('#htpDoiVai', wrap).addEventListener('click', function () {
      var sps = rpSpeakers(st.scene);
      htpCfg.scene = st.sceneIdx; htpCfg.role = sps[(sps.indexOf(st.role) + 1) % sps.length];
      htp.phase = 'pick'; renderSpeakHtp(wrap);
    });
    $('#htpDoanKhac', wrap).addEventListener('click', function () {
      htpCfg.scene = st.sceneIdx < 0 ? 0 : (st.sceneIdx + 1) % Math.max(1, htpScenes().length);
      htp.phase = 'pick'; renderSpeakHtp(wrap);
    });
  }

  /* ---------------- Listen practice (Luyen nghe: chon nghia / chon chu Han / hoi thoai) ---------------- */

  var lpMode = 'meaning';
  var lpVocab = [];
  var lpListenData = [];
  var lpQuiz = null;

  function showListenPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = false;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#lpContent').innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';

    var savedLpMode = rsGet('listen:mode');
    lpMode = ['meaning', 'hanzi', 'dialog'].indexOf(savedLpMode) >= 0 ? savedLpMode : 'meaning';
    $all('#lpTabs .vp-tab').forEach(function (t) { t.classList.toggle('active', t.getAttribute('data-lp-tab') === lpMode); });
    rsHideNotice('#lpContent');
    lpBindResume();

    Promise.all([loadLessonVocab(lesson), loadLessonListenData(lesson)]).then(function (res) {
      lpVocab = res[0];
      lpListenData = res[1];
      lpQuiz = null;
      lpWorkbookScore = null;
      var isWorkbook = lpListenData && lpListenData.type === 'workbook';
      $('#lpTabs').hidden = isWorkbook;
      renderListenContent();
    }).catch(function () {
      $('#lpContent').innerHTML = '<p style="color:var(--color-gray-500);">Không tải được dữ liệu luyện nghe của bài này.</p>';
    });

    $('#listenPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---- Ghi nho bai nghe lam do (de nghe sach bai tap + nghe hoi thoai) ----
  var lpResumeBound = false;
  function lpBindResume() {
    if (lpResumeBound) return;
    lpResumeBound = true;
    var wrap = $('#lpContent');
    wrap.addEventListener('click', function (e) {
      if (e.target.closest('.lp-dict-reveal, .lp-judge-btn, .lp-mcdict-reveal, .lp-mc-opt, .lp-opt-btn')) setTimeout(lpSaveCurrent, 0);
    });
    wrap.addEventListener('input', function (e) {
      if (e.target.classList.contains('lp-dict-input')) rsDebounce('listen', lpSaveCurrent);
    });
  }

  function lpPickedIndex(btns) {
    var wrong = -1, right = -1;
    btns.forEach(function (b, i) {
      if (b.classList.contains('is-wrong')) wrong = i;
      if (b.classList.contains('is-correct')) right = i;
    });
    return wrong >= 0 ? wrong : right;
  }

  function lpSaveCurrent() {
    if (rsRestoring || !currentHubLesson) return;
    var wrap = $('#lpContent');
    if (lpListenData && lpListenData.type === 'workbook') {
      if (!lpWorkbookScore) return;
      var inputs = {};
      $all('.lp-dict-input', wrap).forEach(function (inp) { if (inp.value) inputs[inp.id] = inp.value; });
      var judge = {};
      $all('.lp-judge.done', wrap).forEach(function (box) {
        var chosen = $('.lp-judge-btn.chosen', box);
        if (chosen) judge[box.getAttribute('data-judge-num')] = chosen.getAttribute('data-judge-val');
      });
      var mcdict = $all('.lp-mcdict-reveal', wrap).filter(function (b) { return b.disabled; }).map(function (b) { return b.getAttribute('data-mcdict-reveal'); });
      var mc = {};
      Object.keys(lpWorkbookScore.mcCorrect).forEach(function (num) {
        mc[num] = lpPickedIndex($all('.lp-mc-opt[data-mc-num="' + num + '"]', wrap));
      });
      var dict = Object.keys(lpWorkbookScore.dictCorrect);
      var total = lpWbTotal();
      if (dict.length + Object.keys(mc).length >= total) { rsClear('listen:wb'); return; }
      if (!dict.length && !Object.keys(mc).length && !Object.keys(inputs).length && !Object.keys(judge).length) { rsClear('listen:wb'); return; }
      rsSet('listen:wb', { total: total, inputs: inputs, dict: dict, judge: judge, mcdict: mcdict, mc: mc, results: pgbSnap('lpwq') });
    } else if (lpMode === 'dialog') {
      var answers = {};
      var totalQ = 0;
      $all('.lp-question-opts', wrap).forEach(function (group) {
        totalQ++;
        var btns = $all('.lp-opt-btn', group);
        if (!btns.length || !btns[0].disabled) return;
        answers[btns[0].getAttribute('data-gi') + '_' + btns[0].getAttribute('data-qi')] = lpPickedIndex(btns);
      });
      var n = Object.keys(answers).length;
      if (!n || n >= totalQ) rsClear('listen:dialog');
      else rsSet('listen:dialog', { total: totalQ, answers: answers });
    }
  }

  function renderListenContent() {
    if (lpListenData && lpListenData.type === 'workbook') renderListenWorkbook();
    else if (lpMode === 'dialog') renderListenDialogPassages();
    else renderListenMCQuiz();
  }

  // Đề nghe thật lấy từ sách bài tập (workbook): audio thật (không phải TTS),
  // câu 1-10 dạng điền khuyết (nghe rồi gõ từ còn thiếu, bấm xem đáp án mẫu —
  // chấm đúng/sai ngay lúc bấm bằng cách so khớp với đáp án), câu 11-15 dạng
  // trắc nghiệm nghe hội thoại chọn đáp án đúng. Tổng 15 câu được chấm điểm
  // và lưu vào recordLessonScore để hiện trong màn "Kết quả cuối bài".
  var lpWorkbookScore = null;
  // Tong so cau = dictation.length + mc.length, tinh dong theo tung bai (khac
  // nhau giua cac level: HSK2 la 10+5=15, HSK3 co the la 10+10=20...).
  function lpWbTotal() {
    var d = lpListenData;
    return ((d.dictation && d.dictation.length) || 0) + ((d.mc && d.mc.length) || 0);
  }

  function lpWorkbookUpdateScore() {
    var correct = 0;
    Object.keys(lpWorkbookScore.dictCorrect).forEach(function (k) { if (lpWorkbookScore.dictCorrect[k]) correct++; });
    Object.keys(lpWorkbookScore.mcCorrect).forEach(function (k) { if (lpWorkbookScore.mcCorrect[k]) correct++; });
    recordLessonScore(currentHubLesson, 'listen', { correct: correct, total: lpWbTotal() });
  }

  function renderListenWorkbook() {
    var wrap = $('#lpContent');
    var data = lpListenData;
    if (!lpWorkbookScore) { lpWorkbookScore = { dictCorrect: {}, mcCorrect: {} }; pgbInit('lpwq', lpWbTotal()); }

    var dictItemsHtml = data.dictation.map(function (item) {
      var linesHtml = item.lines.map(function (line, li) {
        var inputId = 'lpDictInput-' + item.num + '-' + li;
        return '<div class="lp-dict-line">' +
          (line.speaker ? '<span class="lp-dict-speaker">' + line.speaker + '：</span>' : '') +
          '<span class="lp-dict-pre hanzi">' + line.pre + '</span>' +
          '<input type="text" class="lp-dict-input" id="' + inputId + '" data-num="' + item.num + '" data-li="' + li + '" placeholder="…">' +
          '<span class="lp-dict-post hanzi">' + line.post + '</span>' +
        '</div>';
      }).join('');
      var answerHtml = item.lines.map(function (line) {
        return '<div class="lp-dict-answer-line">' +
          '<span class="hanzi">' + (line.speaker ? line.speaker + '：' : '') + line.pre + line.blank + line.post + '</span>' +
          '<div class="lp-dict-answer-py">' + line.py + '</div>' +
          '<div class="lp-dict-answer-vn">' + line.vn + '</div>' +
        '</div>';
      }).join('');
      // Đề gốc sách bài tập (HSK4): câu 1-5 là "判断对错" — nghe rồi phán đoán
      // câu ★ đúng hay sai. Bước tự kiểm tra, không tính vào điểm điền từ.
      var judgeHtml = item.stmt
        ? '<div class="lp-judge" data-judge-num="' + item.num + '">' +
            '<span class="lp-judge-stmt hanzi">★ ' + item.stmt + '</span>' +
            '<span class="lp-judge-btns">' +
              '<button type="button" class="lp-judge-btn" data-judge-val="1">✓ Đúng</button>' +
              '<button type="button" class="lp-judge-btn" data-judge-val="0">✗ Sai</button>' +
            '</span>' +
            '<span class="lp-judge-result"></span>' +
          '</div>'
        : '';
      return '<div class="lp-dict-item">' +
        '<div class="lp-dict-num">Câu ' + item.num + ' <span class="lp-dict-result" data-result-num="' + item.num + '"></span></div>' +
        judgeHtml +
        linesHtml +
        '<button type="button" class="lp-dict-reveal" data-reveal-num="' + item.num + '">Xem đáp án</button>' +
        '<div class="lp-dict-answer" data-answer-num="' + item.num + '" hidden>' + answerHtml + '</div>' +
      '</div>';
    });

    var mcItemsHtml = data.mc.map(function (item) {
      // Cau 11-20 (neu co field "lines") cung nghe-dien-chinh-ta truoc, nhung
      // blank chi 1 cum tu ngan (khong dai nhu cau 1-10); day la buoc tu
      // kiem tra rieng, KHONG tinh vao diem — diem chinh van tinh theo dap
      // an trac nghiem ben duoi (dung dinh dang de thi goc).
      var mcDictHtml = '';
      if (item.lines && item.lines.length) {
        var mcLinesHtml = item.lines.map(function (line, li) {
          var inputId = 'lpMcDictInput-' + item.num + '-' + li;
          return '<div class="lp-dict-line">' +
            (line.speaker ? '<span class="lp-dict-speaker">' + line.speaker + '：</span>' : '') +
            '<span class="lp-dict-pre hanzi">' + line.pre + '</span>' +
            '<input type="text" class="lp-dict-input" id="' + inputId + '" data-mcdict-num="' + item.num + '" data-li="' + li + '" placeholder="…">' +
            '<span class="lp-dict-post hanzi">' + line.post + '</span>' +
          '</div>';
        }).join('');
        var mcAnswerHtml = item.lines.map(function (line) {
          return '<div class="lp-dict-answer-line">' +
            '<span class="hanzi">' + (line.speaker ? line.speaker + '：' : '') + line.pre + line.blank + line.post + '</span>' +
            '<div class="lp-dict-answer-py">' + line.py + '</div>' +
            '<div class="lp-dict-answer-vn">' + line.vn + '</div>' +
          '</div>';
        }).join('');
        mcDictHtml =
          '<div class="lp-mc-dict">' +
            mcLinesHtml +
            '<button type="button" class="lp-mcdict-reveal" data-mcdict-reveal="' + item.num + '">Xem đáp án chính tả</button>' +
            '<div class="lp-dict-answer" data-mcdict-answer="' + item.num + '" hidden>' + mcAnswerHtml + '</div>' +
          '</div>';
      }
      var optsHtml = item.options.map(function (opt, oi) {
        return '<button type="button" class="lp-mc-opt" data-mc-num="' + item.num + '" data-oi="' + oi + '">' + String.fromCharCode(65 + oi) + '. ' + opt + '</button>';
      }).join('');
      return '<div class="lp-mc-item">' +
        '<div class="lp-dict-num">Câu ' + item.num + '</div>' +
        (item.q ? '<div class="lp-mc-q hanzi">问：' + item.q + '</div>' : '') +
        mcDictHtml +
        '<div class="lp-mc-opts">' + optsHtml + '</div>' +
        '<div class="lp-mc-explain" data-explain-num="' + item.num + '" hidden></div>' +
      '</div>';
    });

    var dictCount = data.dictation.length;
    var mcCount = data.mc.length;
    var total = dictCount + mcCount;

    // Audio chia phần theo số câu của sách bài tập (HSK4: listen-1 = câu 1-5,
    // listen-2 = câu 6-12, listen-3 = câu 13-22). Bài chỉ có 1 file audio thì
    // coi như 1 phần cho toàn đề. Mỗi phần = audio ghim + các câu thuộc phần.
    var parts = (data.audioParts && data.audioParts.length)
      ? data.audioParts
      : (data.audio ? [{ src: data.audio, from: 1, to: Math.max(total, 1) }] : []);
    var usedD = {}, usedM = {};
    function rangeLabel(items) {
      return 'Câu ' + items[0].num + (items.length > 1 ? '-' + items[items.length - 1].num : '');
    }
    function renderGroup(part, pi) {
      function inRange(it) { return !part || (it.num >= part.from && it.num <= part.to); }
      var dIdx = [], mIdx = [];
      data.dictation.forEach(function (it, i) { if (!usedD[i] && inRange(it)) { dIdx.push(i); usedD[i] = 1; } });
      data.mc.forEach(function (it, i) { if (!usedM[i] && inRange(it)) { mIdx.push(i); usedM[i] = 1; } });
      if (!dIdx.length && !mIdx.length) return '';
      var html = '<div class="lp-wb-group">';
      if (part) {
        html += '<div class="lp-wb-audio-pin">' +
          '<div class="lp-wb-audio-pin-label">🎧 Audio ' + (parts.length > 1 ? 'phần ' + (pi + 1) + ' · ' : 'đề nghe · ') + 'Câu ' + part.from + '-' + part.to + '</div>' +
          '<audio class="lp-wb-audio" controls preload="none" src="' + part.src + '"></audio>' +
        '</div>';
      }
      if (dIdx.length) {
        html += '<div class="lp-wb-part">' +
          '<div class="lp-wb-part-title">' + rangeLabel(dIdx.map(function (i) { return data.dictation[i]; })) + ' — Nghe và điền vào chỗ trống</div>' +
          dIdx.map(function (i) { return dictItemsHtml[i]; }).join('') +
        '</div>';
      }
      if (mIdx.length) {
        html += '<div class="lp-wb-part">' +
          '<div class="lp-wb-part-title">' + rangeLabel(mIdx.map(function (i) { return data.mc[i]; })) + ' — Nghe hội thoại, chọn đáp án đúng</div>' +
          mIdx.map(function (i) { return mcItemsHtml[i]; }).join('') +
        '</div>';
      }
      return html + '</div>';
    }

    wrap.innerHTML = pgbHtml('lpwq', total) + parts.map(renderGroup).join('') + renderGroup(null, -1);

    $all('.lp-dict-reveal', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var num = btn.getAttribute('data-reveal-num');
        if (lpWorkbookScore.dictCorrect[num] !== undefined) return;
        var item = data.dictation.find(function (d) { return String(d.num) === num; });
        var allCorrect = true;
        item.lines.forEach(function (line, li) {
          var input = $('#lpDictInput-' + num + '-' + li, wrap);
          var val = (input.value || '').trim();
          var isLineCorrect = val === line.blank;
          if (!isLineCorrect) allCorrect = false;
          input.disabled = true;
          input.classList.add(isLineCorrect ? 'is-correct' : 'is-wrong');
        });
        lpWorkbookScore.dictCorrect[num] = allCorrect;
        $('[data-result-num="' + num + '"]', wrap).textContent = allCorrect ? '✓ Đúng' : '✗ Sai';
        $('[data-result-num="' + num + '"]', wrap).classList.add(allCorrect ? 'is-correct' : 'is-wrong');
        $('[data-answer-num="' + num + '"]', wrap).hidden = false;
        btn.disabled = true;
        pgbRecord('lpwq', parseInt(num, 10) - 1, allCorrect);
        lpWorkbookUpdateScore();
      });
    });

    $all('.lp-judge-btn', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var box = btn.closest('.lp-judge');
        if (box.classList.contains('done')) return;
        var item = data.dictation.find(function (d) { return String(d.num) === box.getAttribute('data-judge-num'); });
        var chosen = btn.getAttribute('data-judge-val') === '1';
        var ok = chosen === !!item.judge;
        box.classList.add('done', ok ? 'is-correct' : 'is-wrong');
        btn.classList.add('chosen');
        $('.lp-judge-result', box).textContent = ok ? '✓ Đúng' : ('✗ Sai — đáp án: ' + (item.judge ? '√ Đúng' : '× Sai'));
      });
    });

    $all('.lp-mcdict-reveal', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var num = btn.getAttribute('data-mcdict-reveal');
        var item = data.mc.find(function (m) { return String(m.num) === num; });
        item.lines.forEach(function (line, li) {
          var input = $('#lpMcDictInput-' + num + '-' + li, wrap);
          var val = (input.value || '').trim();
          input.disabled = true;
          input.classList.add(val === line.blank ? 'is-correct' : 'is-wrong');
        });
        $('[data-mcdict-answer="' + num + '"]', wrap).hidden = false;
        btn.disabled = true;
      });
    });

    $all('.lp-mc-opt', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var num = btn.getAttribute('data-mc-num');
        if (lpWorkbookScore.mcCorrect[num] !== undefined) return;
        var item = data.mc.find(function (m) { return String(m.num) === num; });
        var oi = parseInt(btn.getAttribute('data-oi'), 10);
        lpWorkbookScore.mcCorrect[num] = (oi === item.ans);
        $all('.lp-mc-opt[data-mc-num="' + num + '"]', wrap).forEach(function (b, i) {
          b.disabled = true;
          if (i === item.ans) b.classList.add('is-correct');
          else if (i === oi) b.classList.add('is-wrong');
        });
        var explainEl = $('[data-explain-num="' + num + '"]', wrap);
        explainEl.hidden = false;
        explainEl.textContent = '💡 ' + item.explain;
        pgbRecord('lpwq', parseInt(num, 10) - 1, oi === item.ans);
        lpWorkbookUpdateScore();
      });
    });

    var wbSavedListen = rsGet('listen:wb');
    if (wbSavedListen && wbSavedListen.total === total && !Object.keys(lpWorkbookScore.dictCorrect).length && !Object.keys(lpWorkbookScore.mcCorrect).length) {
      rsQuiet(function () {
        Object.keys(wbSavedListen.inputs || {}).forEach(function (id) {
          var inp = document.getElementById(id);
          if (inp && wrap.contains(inp)) inp.value = wbSavedListen.inputs[id];
        });
        (wbSavedListen.dict || []).forEach(function (num) {
          var b = $('.lp-dict-reveal[data-reveal-num="' + num + '"]', wrap);
          if (b) b.click();
        });
        Object.keys(wbSavedListen.judge || {}).forEach(function (num) {
          var b = $('.lp-judge[data-judge-num="' + num + '"] .lp-judge-btn[data-judge-val="' + wbSavedListen.judge[num] + '"]', wrap);
          if (b) b.click();
        });
        (wbSavedListen.mcdict || []).forEach(function (num) {
          var b = $('.lp-mcdict-reveal[data-mcdict-reveal="' + num + '"]', wrap);
          if (b) b.click();
        });
        Object.keys(wbSavedListen.mc || {}).forEach(function (num) {
          var b = $all('.lp-mc-opt[data-mc-num="' + num + '"]', wrap)[wbSavedListen.mc[num]];
          if (b) b.click();
        });
      });
      var doneCount = (wbSavedListen.dict || []).length + Object.keys(wbSavedListen.mc || {}).length;
      if (doneCount || Object.keys(wbSavedListen.inputs || {}).length) {
        rsNotice('#lpContent', 'Đã khôi phục đề nghe làm dở: xong <b>' + doneCount + '/' + total + '</b> câu.', function () {
          rsClear('listen:wb');
          lpWorkbookScore = null;
          renderListenWorkbook();
        });
      }
    }
  }

  function renderListenMCQuiz() {
    var wrap = $('#lpContent');
    if (!lpVocab.length) {
      wrap.innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có từ vựng để luyện nghe.</p>';
      return;
    }
    var lpKey = 'listen:q:' + lpMode;
    if (!lpQuiz) {
      var lpSaved = rsGet(lpKey);
      if (lpSaved && Array.isArray(lpSaved.order) && lpSaved.order.length === lpVocab.length && lpSaved.pos > 0 && lpSaved.pos < lpSaved.order.length) {
        lpQuiz = { order: lpSaved.order.slice(), pos: lpSaved.pos, score: lpSaved.score || 0 };
        rsNotice('#lpContent', 'Tiếp tục luyện nghe từ câu <b>' + (lpSaved.pos + 1) + '/' + lpSaved.order.length + '</b> · đúng ' + (lpSaved.score || 0) + ' câu.', function () {
          rsClear(lpKey);
          lpQuiz = null;
          renderListenMCQuiz();
        });
      } else {
        lpQuiz = { order: shuffle(lpVocab.map(function (_, i) { return i; })), pos: 0, score: 0 };
      }
    }

    var total = lpQuiz.order.length;
    if (lpQuiz.pos >= total) {
      rsClear(lpKey);
      rsHideNotice('#lpContent');
      wrap.innerHTML =
        '<div class="vp-quiz-done"><strong>' + lpQuiz.score + '/' + total + '</strong>' +
        '<p style="color:var(--color-gray-600);margin-bottom:var(--space-5);">Em đã hoàn thành lượt luyện nghe này.</p>' +
        '<button type="button" class="btn btn-primary" id="lpRestart">Luyện lại</button></div>';
      $('#lpRestart').addEventListener('click', function () { rsClear(lpKey); lpQuiz = null; renderListenMCQuiz(); });
      return;
    }

    var idx = lpQuiz.order[lpQuiz.pos];
    var word = lpVocab[idx];
    var distractors = nhieuKhac(lpVocab, word, 3, ['zh', 'vn']);
    var options = shuffle([word].concat(distractors));

    var segs = '';
    for (var i = 0; i < total; i++) segs += '<div class="vp-quiz-seg' + (i < lpQuiz.pos ? ' is-done' : '') + '"></div>';

    var optionsHtml = options.map(function (opt, i) {
      var label = lpMode === 'hanzi' ? (opt.zh + ' <span class="py-inline">(' + opt.py + ')</span>') : opt.vn;
      return '<button type="button" class="vp-option-btn" data-idx="' + i + '">' + label + '</button>';
    }).join('');

    wrap.innerHTML =
      '<div class="vp-quiz-progress">' + segs + '</div>' +
      '<div class="vp-quiz-counter">Câu ' + (lpQuiz.pos + 1) + '/' + total + '</div>' +
      '<div class="vp-quiz-card">' +
        '<div class="vp-quiz-prompt"><button type="button" class="vp-quiz-play-btn" id="lpPlayBtn">' + uiIcon('loa') + 'Nghe</button></div>' +
        '<div class="vp-quiz-options">' + optionsHtml + '</div>' +
      '</div>';

    $('#lpPlayBtn').addEventListener('click', function () { vpSpeak(word.zh); });
    vpSpeak(word.zh);

    $all('.vp-option-btn', wrap).forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        var isCorrect = options[i] === word;
        $all('.vp-option-btn', wrap).forEach(function (b, j) {
          b.disabled = true;
          if (options[j] === word) b.classList.add('is-correct');
          else if (j === i) b.classList.add('is-wrong');
        });
        if (isCorrect) lpQuiz.score++;
        rsSet(lpKey, { order: lpQuiz.order, pos: lpQuiz.pos + 1, score: lpQuiz.score });
        setTimeout(function () {
          lpQuiz.pos++;
          renderListenMCQuiz();
        }, 900);
      });
    });
  }

  function renderListenDialogPassages() {
    var wrap = $('#lpContent');
    if (!lpListenData.length) {
      wrap.innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có bài luyện nghe hội thoại.</p>';
      return;
    }
    wrap.innerHTML = lpListenData.map(function (group, gi) {
      var questionsHtml = group.questions.map(function (q, qi) {
        var optsHtml = q.opts.map(function (opt, oi) {
          return '<button type="button" class="lp-opt-btn" data-gi="' + gi + '" data-qi="' + qi + '" data-oi="' + oi + '">' + opt + '</button>';
        }).join('');
        return '<div class="lp-question"><div class="lp-question-text">' + (qi + 1) + '. ' + q.q + '</div><div class="lp-question-opts">' + optsHtml + '</div></div>';
      }).join('');
      return '<div class="lp-passage">' +
        '<button type="button" class="vp-quiz-play-btn" data-audio="' + group.audio.replace(/"/g, '&quot;') + '">' + uiIcon('loa') + 'Nghe đoạn ' + (gi + 1) + '</button>' +
        questionsHtml +
        '</div>';
    }).join('');

    $all('[data-audio]', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () { vpSpeak(btn.getAttribute('data-audio')); });
    });
    $all('.lp-opt-btn', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var gi = parseInt(btn.getAttribute('data-gi'), 10);
        var qi = parseInt(btn.getAttribute('data-qi'), 10);
        var oi = parseInt(btn.getAttribute('data-oi'), 10);
        var q = lpListenData[gi].questions[qi];
        var siblingBtns = btn.parentElement.querySelectorAll('.lp-opt-btn');
        siblingBtns.forEach(function (b, i) {
          b.disabled = true;
          if (i === q.ans) b.classList.add('is-correct');
          else if (i === oi && oi !== q.ans) b.classList.add('is-wrong');
        });
      });
    });

    var dlgSaved = rsGet('listen:dialog');
    var dlgTotal = $all('.lp-question-opts', wrap).length;
    if (dlgSaved && dlgSaved.total === dlgTotal && Object.keys(dlgSaved.answers || {}).length) {
      rsQuiet(function () {
        Object.keys(dlgSaved.answers).forEach(function (k) {
          var parts = k.split('_');
          var b = $('.lp-opt-btn[data-gi="' + parts[0] + '"][data-qi="' + parts[1] + '"][data-oi="' + dlgSaved.answers[k] + '"]', wrap);
          if (b) b.click();
        });
      });
      rsNotice('#lpContent', 'Đã khôi phục bài nghe hội thoại: trả lời <b>' + Object.keys(dlgSaved.answers).length + '/' + dlgTotal + '</b> câu.', function () {
        rsClear('listen:dialog');
        renderListenDialogPassages();
      });
    }
  }

  /* ---------------- Luyen noi (speakingData cua bai) ----------------
     Dung chung module voi trang bai hoc: public/js/luyen-noi.js (LuyenNoi.mount) + doc-to.js (cham
     tung chu) + css/luyen-noi.css, nap khi mo man nay. Ca ba dang du lieu (ai-speak · questions ·
     bai cu t1/t2/t3) deu thanh "tung cau mot": may nghe (Web Speech zh-CN, mien phi) to xanh/do,
     1–3 sao; khong co nhan dien thi ghi am nghe lai / tu danh dau — khong nut chet, khong AI tra phi.
     Xong tu 3 cau (bai it hon thi tat ca) = xong buoc 'speak' cua lo trinh.
     HSK 1: them the "Hoi thoai phan xa" (htp*, giu nguyen). */

  var spData = null;
  var spTab = 'ln';     // 'ln' = Luyen noi (LuyenNoi) · 'htp' = Hoi thoai phan xa (HSK 1)

  /* ---------------- Luyen viet (HSK 5 · buoc 6): public/js/luyen-viet.js ---------------- */
  function showWritingPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $all('#main > .dash-section').forEach(function (s) { s.hidden = s.id !== 'writingPractice'; });
    var hop = $('#wrContent');
    hop.className = '';
    hop.innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';
    napBoBai().then(function () { return loadLessonRawData(lesson); }).then(function (data) {
      if (!data.writingData || !window.LuyenViet) {
        hop.innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có phần luyện viết.</p>';
        return;
      }
      var ten = (lesson.fullPageUrl.match(/([\w-]+)\.html$/) || [])[1] || lesson.fullPageUrl;
      var sub = $('#wrSub');
      if (sub) sub.textContent = data.writingData.tieuDe ? data.writingData.tieuDe + ' → chấm điểm và sửa lỗi chi tiết' : data.writingData.kieu === 'sgk'
        ? '运用 · 写一写 — viết theo đề của sách (khoảng ' + (data.writingData.soChu || 300) + ' chữ) → chấm điểm và sửa lỗi chi tiết'
        : '书写 · Xếp câu, viết đoạn 80 chữ — nộp bài để được chấm và sửa lỗi chi tiết';
      window.LuyenViet.mount(hop, data.writingData, {
        key: ten,
        // De SGK HSK 6 thuong la 缩写 bai khoa -> gui kem nguyen van de AI doi chieu du y
        goc: (data.dialogData || []).map(function (sc) { return (sc.lines || []).map(function (l) { return l.zh; }).join(''); }).join('\n'),
        onDone: function (r) {
          if (!r.coBai) return;
          // correct/total cong vao bang xep hang -> chi tinh cac cau xep cau; diem bai viet luu rieng
          recordLessonScore(lesson, 'writing', { done: true, correct: r.sxDung, total: r.sxTong, diem: r.diem });
        }
      });
    }).catch(function () {
      hop.innerHTML = '<p style="color:var(--color-gray-500);">Không tải được phần luyện viết của bài này.</p>';
    });
    $('#writingPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------------- Phan biet tu gan nghia (HSK 5 · Luyen them): public/js/phan-biet.js ---------------- */
  function showSynonymPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $all('#main > .dash-section').forEach(function (s) { s.hidden = s.id !== 'synonymPractice'; });
    var hop = $('#pbContent');
    hop.className = '';
    hop.innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';
    napBoBai().then(function () { return loadLessonRawData(lesson); }).then(function (data) {
      if (!data.synonymData || !data.synonymData.length || !window.PhanBiet) {
        hop.innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có phần phân biệt từ gần nghĩa.</p>';
        return;
      }
      var ten = (lesson.fullPageUrl.match(/([\w-]+)\.html$/) || [])[1] || lesson.fullPageUrl;
      window.PhanBiet.mount(hop, data.synonymData, {
        key: ten, say: vpSpeak,
        onDone: function (r) { recordLessonScore(lesson, 'synonym', { done: true, correct: r.correct, total: r.total }); }
      });
    }).catch(function () {
      hop.innerHTML = '<p style="color:var(--color-gray-500);">Không tải được phần phân biệt từ của bài này.</p>';
    });
    $('#synonymPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------------- Ke lai bai doc (HSK 5 · buoc 7): public/js/ke-lai.js ---------------- */
  function showRetellPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $all('#main > .dash-section').forEach(function (s) { s.hidden = s.id !== 'retellPractice'; });
    var hop = $('#rtContent');
    hop.className = '';
    hop.innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';
    napBoBai().then(function () { return loadLessonRawData(lesson); }).then(function (data) {
      if (!data.retellData || !window.KeLai) {
        hop.innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có phần kể lại bài đọc.</p>';
        return;
      }
      // Nguyen van bai doc — de nhan ra khi hoc sinh doc thuoc long
      var goc = (data.dialogData || []).map(function (dd) {
        return (dd.lines || []).map(function (ln) { return ln.zh || ''; }).join('');
      }).join('');
      var ten = (lesson.fullPageUrl.match(/([\w-]+)\.html$/) || [])[1] || lesson.fullPageUrl;
      window.KeLai.mount(hop, data.retellData, {
        key: ten, goc: goc, say: vpSpeak,
        onDone: function (r) { recordLessonScore(lesson, 'retell', { done: true, diem: r.diem, tuCham: r.tuCham }); }
      });
    }).catch(function () {
      hop.innerHTML = '<p style="color:var(--color-gray-500);">Không tải được phần kể lại của bài này.</p>';
    });
    $('#retellPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function showSpeakPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = false;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#spTabs').innerHTML = '';
    lnAppDung();
    $('#spContent').innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';

    rsHideNotice('#spContent');
    htpHuy(); htp = null; spDialog = null;
    Promise.all([loadLessonSpeaking(lesson), loadLessonRawData(lesson).catch(function () { return {}; })]).then(function (res) {
      if (currentHubLesson !== lesson) return;
      spData = res[0] || null;
      spDialog = (res[1] && res[1].dialogData) || null;
      spOn = [];
      if (HTP_LEVELS[levelId]) htpNapOn(levelId, lesson).then(function (on) {
        if (currentHubLesson !== lesson) return;
        spOn = on;
        // dang o man chon doan thi ve lai de hien lua chon "Ca bai + on bai truoc"
        if (spTab === 'htp' && (!htp || htp.phase === 'pick')) renderSpeakContent();
      });
      // Mac dinh la Luyen noi; HSK 1 em da chon the Hoi thoai phan xa thi giu
      spTab = htpCo() && rsGet('speak:tab') === 'htp' ? 'htp' : 'ln';
      renderSpeakTabs();
      renderSpeakContent();
    }).catch(function () {
      $('#spContent').innerHTML = '<p style="color:var(--color-gray-500);">Không tải được nội dung luyện nói của bài này.</p>';
    });

    $('#speakPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // HSK 1 (co bai khoa): hai the — Luyen noi · Hoi thoai phan xa. Bai khac: khong co thanh the.
  function renderSpeakTabs() {
    var wrap = $('#spTabs');
    if (!htpCo()) { wrap.innerHTML = ''; return; }
    var tabs = [['ln', '🎙️ Luyện nói'], ['htp', '🔁 Hội thoại phản xạ']];
    wrap.innerHTML = tabs.map(function (t) {
      return '<button type="button" class="vp-tab' + (t[0] === spTab ? ' active' : '') + '" data-sp-tab="' + t[0] + '">' + t[1] + '</button>';
    }).join('');
    $all('[data-sp-tab]', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        spTab = btn.getAttribute('data-sp-tab') === 'htp' ? 'htp' : 'ln';
        htpHuy();
        rsHideNotice('#spContent');
        rsSet('speak:tab', spTab === 'htp' ? 'htp' : null);
        $all('[data-sp-tab]', wrap).forEach(function (b) { b.classList.toggle('active', b === btn); });
        renderSpeakContent();
      });
    });
  }

  var SP_LOI_DAN = 'Nghe cô hỏi 🔊 → chạm 🎙️ và nói to → máy nghe, tô màu từng chữ, chấm sao. Từng câu một — xong 3 câu là xong bước này.';
  function renderSpeakContent() {
    var wrap = $('#spContent');
    var sub = $('#spSubtitle');
    if (spTab === 'htp' && htpCo()) {
      lnAppDung();
      if (sub) sub.textContent = 'Máy đọc lời bạn kia — em nói câu của mình ngay sau đó, máy nghe và chấm từng câu.';
      renderSpeakHtp(wrap);
      return;
    }
    htpHuy();
    if (sub) sub.textContent = SP_LOI_DAN;
    if (!spData) {
      lnAppDung();
      wrap.innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có bài luyện nói.</p>';
      return;
    }
    spGanLuyenNoi(wrap, currentHubLesson);
  }

  var lnApp = null;     // khung LuyenNoi dang gan (moi luc chi mot)
  var lnAppNapP = null;
  function lnAppDung() { if (lnApp) { lnApp.go(); lnApp = null; } }
  // Nap luyen-noi.css + doc-to.js + luyen-noi.js (?v= rieng tung file qua window.__assetUrl)
  function napLuyenNoiApp() {
    var coCss = !!document.querySelector('link[href*="/css/luyen-noi.css"]');
    if (window.LuyenNoi && window.DocTo && coCss) return Promise.resolve();
    if (!lnAppNapP) {
      lnAppNapP = Promise.all([
        coCss ? null : new Promise(function (xong) {
          var l = document.createElement('link');
          l.rel = 'stylesheet';
          l.href = window.__assetUrl('/css/luyen-noi.css');
          l.onload = xong;
          l.onerror = function () { l.remove(); xong(); };
          document.head.appendChild(l);
        }),
        napDocTo(),   // thieu doc-to: van ghi am / tu danh dau duoc
        window.LuyenNoi ? null : napScript('/js/luyen-noi.js')
      ]).then(function () { lnAppNapP = null; });
    }
    return lnAppNapP;
  }
  // Dang o buoc 'speak' cua lo trinh (mo tu lo trinh, thanh "Tiep tuc" dang hien)?
  function spTrongLoTrinh(lesson) {
    var st = pathState;
    if (!st || st.lesson !== lesson) return false;
    var s = pathStepsOf(st.lesson)[st.idx];
    return !!(s && s.key === 'speak');
  }
  // Nut "Sang buoc tiep →" cua LuyenNoi: nhu nut "Tiep tuc" cua thanh lo trinh (xong buoc thi hien
  // man khen roi sang buoc sau); ngoai lo trinh (Luyen them, bai duoc giao) thi ve trang bai hoc
  function spSangBuocSau() {
    var pb = $('#pbNext'), bar = $('#pathBar');
    if (currentHubLesson && spTrongLoTrinh(currentHubLesson) && pb && bar && !bar.hidden) { pb.click(); return; }
    if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
  }
  // Ghi diem buoc Noi khi da xong tu 3 cau: correct = so cau dat ★★ tro len (hoac tu danh dau),
  // giu lan tot nhat (nhu htpKetThuc). Mo lai ma may da co tien do xong (vd lam o trang bai hoc)
  // nhung chua co diem 'speak' -> ghi luon de lo trinh danh dau ✓.
  function spLuuNoi(lesson, r, doi) {
    if (!r || !r.done || !lesson) return;
    var prev = getLessonScores(lesson).speak;
    var coRoi = !!(prev && (prev.done || prev.total > 0));
    if (coRoi && !doi) return;
    if (coRoi && prev.total > 0 && (Number(prev.correct) || 0) / prev.total >= r.dat / r.total) return;
    recordLessonScore(lesson, 'speak', { correct: r.dat, total: r.total, done: true });
  }
  function spGanLuyenNoi(wrap, lesson) {
    lnAppDung();
    wrap.innerHTML = '<div class="ln-trong-app"><div class="ln-cho">Đang mở phần luyện nói…</div></div>';
    var hop = wrap.firstChild, data = spData;
    napLuyenNoiApp().then(function () {
      if (!document.body.contains(hop) || currentHubLesson !== lesson) return;
      if (!window.LuyenNoi) {
        hop.innerHTML = '<div class="ln-cho">Chưa tải được phần luyện nói (mạng yếu?). <button type="button" data-sp-thu-lai>Thử lại</button></div>';
        $('[data-sp-thu-lai]', hop).addEventListener('click', function () { spGanLuyenNoi(wrap, lesson); });
        return;
      }
      lnApp = window.LuyenNoi.mount(hop, data, {
        key: lesson.fullPageUrl,   // = duong dan trang bai hoc -> tien do dung chung voi buoc Luyen noi o do
        say: vpSpeak,
        nhanTiep: spTrongLoTrinh(lesson) ? '' : 'Về bài học →',
        onSave: function (r, doi) { spLuuNoi(lesson, r, doi); },
        // cung khoa sao voi trang bai hoc (starAnswer('speak|i')) -> moi cau chi duoc thuong 1 lan
        onPass: function (i) { if (window.hwStarAnswer) window.hwStarAnswer(lesson.fullPageUrl + '|page-speak|' + i); },
        onNext: spSangBuocSau
      });
    });
  }

  function spEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ---------------- Game on tap (gop chung match/fill/sort/errfix/mc vao 1 man hinh) ---------------- */
  /* Giu nguyen du lieu va logic kiem tra tu lesson-engine.js (buildMatch/buildFill/buildSort/
     buildErrorFix/buildMC), chi doi giao dien sang theme do/trang cua trang chinh. */

  var GAME_TYPE_DEFS = {
    match: { label: 'Ghép từ / Nối câu', emoji: '🔗', color: 'purple', desc: 'Ghép các từ/cụm từ thành cặp đúng nghĩa' },
    fill: { label: 'Điền từ', emoji: '✏️', color: 'orange', desc: 'Điền từ còn thiếu vào chỗ trống' },
    sort: { label: 'Sắp xếp câu', emoji: '🧩', color: 'indigo', desc: 'Sắp xếp các từ thành câu đúng' },
    errfix: { label: 'Sửa lỗi sai', emoji: '🛠️', color: 'pink', desc: 'Tìm câu đúng để sửa lỗi sai thường gặp' },
    errfixWord: { label: 'Chọn từ phù hợp với nghĩa', emoji: '📝', color: 'pink', desc: 'Đọc câu, chọn từ phù hợp với nghĩa để điền vào chỗ trống (bài gốc trong SGK)' },
    mc: { label: 'Trắc nghiệm', emoji: '🎯', color: 'teal', desc: 'Chọn đáp án đúng cho mỗi câu hỏi' },
    sgk: { label: 'Bài tập SGK · 练习', emoji: '📘', color: 'red', desc: 'Đúng các bài tập trong sách: chọn từ điền trống, chọn đáp án, chọn vị trí của từ' },
    onxoay: { label: '🔁 Ôn bài cũ', emoji: '🔁', color: 'gold', desc: 'Vài câu của các bài gần đây' }
  };

  /* ---------------- On xoay oc: cau cua cac bai truoc (N-1 ... N-4) ----------------
     Khong soan noi dung moi: lay ngau nhien tu mcData / fillData (doi thanh chon 1 trong 4) /
     errorFixData dang chon tu cua cac bai truoc cung cap do. Dung o buoc Luyen tap (bo
     "Ôn bài cũ") va tron 3 cau vao bai kiem tra cuoi bai. Bai nao tai loi thi bo qua. */
  var OX_SO_CAU = 7;
  var OX_SO_BAI = 4;

  function oxBaiTruoc(levelId, lesson) {
    var n = Number(lesson && lesson.number) || 0;
    if (n < 2) return [];
    return ((APP_DATA.lessons && APP_DATA.lessons[levelId]) || []).filter(function (l) {
      var k = Number(l && l.number) || 0;
      return l !== lesson && l.fullPageUrl && l.fullPageUrl !== lesson.fullPageUrl && k < n && k >= n - OX_SO_BAI;
    }).sort(function (a, b) { return b.number - a.number; });
  }

  // Cau on tu 1 bai cu, dang chung { q (HTML), hint, opts, ans, exp, src, vocab, lesson }
  function oxCauTuBai(l, data) {
    var out = [];
    var src = 'Bài ' + l.number;
    var tuTheoZh = {};
    (data.vocabData || []).forEach(function (v) { if (v && v.zh && !tuTheoZh[v.zh]) tuTheoZh[v.zh] = v; });
    var vocabZh = Object.keys(tuTheoZh);
    function them(q, hint, opts, ans, goc) {
      if (!Array.isArray(opts) || opts.length < 2 || typeof ans !== 'number' || ans < 0 || opts[ans] == null) return;
      out.push({ q: q, hint: hint || '', opts: opts, ans: ans, exp: giaiThichCua(goc), src: src,
        vocab: tuTheoZh[String(opts[ans]).trim()] || null, lesson: l });
    }
    (data.mcData || []).forEach(function (q) {
      if (!q || !Array.isArray(q.opts)) return;
      var gy = tachGoiY(q.q);
      them(gy.q, gy.hint, q.opts.slice(), q.ans, q);
    });
    var fills = (data.fillData || []).filter(function (f) { return f && f.ans; });
    var dsDien = fills.map(function (f) { return f.ans; }).filter(function (x, i, arr) { return arr.indexOf(x) === i; });
    fills.forEach(function (f) {
      // phuong an nhieu: dap an cac cau dien khac cua bai, thieu thi lay them tu vung cua bai
      var nhieu = dsDien.filter(function (x) { return x !== f.ans; });
      if (nhieu.length < 3) nhieu = nhieu.concat(shuffle(vocabZh.filter(function (x) { return x !== f.ans && nhieu.indexOf(x) < 0; })).slice(0, 3 - nhieu.length));
      if (nhieu.length < 2) return;
      var opts = shuffle([f.ans].concat(shuffle(nhieu).slice(0, 3)));
      them((f.pre || '') + '<span class="blank">___</span>' + (f.post || ''), f.hint, opts, opts.indexOf(f.ans), f);
    });
    if (data.errorFixMode === 'wordchoice') {
      (data.errorFixData || []).forEach(function (q) {
        if (q && q.wrong && Array.isArray(q.opts)) them(q.wrong, '', q.opts.slice(), q.ans, q);
      });
    }
    return out;
  }

  // Tai cau on cua cac bai truoc -> mang theo tung bai (bai loi / chua co du lieu -> mang rong).
  // Toi da 6 giay: mang cham thi bo qua phan on, khong chan man hinh chinh.
  function oxTaiNhom(levelId, lesson) {
    var ds = oxBaiTruoc(levelId, lesson);
    if (!ds.length) return Promise.resolve([]);
    var tai = Promise.all(ds.map(function (l) {
      return loadLessonRawData(l).then(function (d) { return oxCauTuBai(l, d); }).catch(function () { return []; });
    }));
    var cho = new Promise(function (resolve) { setTimeout(function () { resolve([]); }, 6000); });
    return Promise.race([tai, cho]).catch(function () { return []; });
  }

  function oxTongCau(nhom) {
    return (nhom || []).reduce(function (s, g) { return s + (g ? g.length : 0); }, 0);
  }

  // Chon so cau, xoay vong qua tung bai de cau trai deu cac bai truoc
  function oxChon(nhom, soCau) {
    var hang = (nhom || []).map(function (g) { return shuffle(g || []); }).filter(function (g) { return g.length; });
    var out = [];
    while (out.length < soCau && hang.some(function (g) { return g.length; })) {
      hang.forEach(function (g) { if (out.length < soCau && g.length) out.push(g.shift()); });
    }
    return shuffle(out);
  }

  // Bo cau dang lam (giu lai khi tai lai trang giua chung), hoac bo moi
  function oxBoCau(moi) {
    var nhom = gpGameData && gpGameData.onxoay;
    var luu = moi ? null : rsGet('oxset');
    var dangLam = rsGet('game:onxoay');
    if (luu && Array.isArray(luu.items) && luu.items.length && dangLam && dangLam.n === luu.items.length) return luu.items;
    var bo = oxChon(nhom, OX_SO_CAU).map(function (c) {
      return { q: c.q, hint: c.hint, opts: c.opts, ans: c.ans, exp: c.exp, src: c.src };
    });
    rsClear('game:onxoay');
    rsSet('oxset', { items: bo });
    return bo;
  }

  function renderGameOnXoay(moi) {
    var bo = oxBoCau(moi);
    var area = $('#gpGameArea');
    var cacBai = [];
    bo.forEach(function (c) { if (cacBai.indexOf(c.src) < 0) cacBai.push(c.src); });
    cacBai.sort(function (a, b) { return (parseFloat(a.replace(/^\D+/, '')) || 0) - (parseFloat(b.replace(/^\D+/, '')) || 0); });
    area.innerHTML = '<p class="ox-intro">Ôn lại từ các bài trước' + (cacBai.length ? ' (' + cacBai.join(', ') + ')' : '') +
      ' — câu sai sẽ được nhắc lại trong lịch ôn tập.</p><div id="oxList"></div>' +
      '<button type="button" class="btn btn-outline ox-redo" id="oxRedo">🔁 Làm bộ câu khác</button>';
    renderGameMcList(bo, { wrongPrefix: false, gameKey: 'onxoay', wrap: $('#oxList') });
    $('#oxRedo').addEventListener('click', function () {
      rsClear('game:onxoay');
      rsHideNotice('#gpContent');
      renderGameOnXoay(true);
      var top = $('#gpContent');
      if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ block: 'start' });
    });
  }

  // Cau on bai cu cho bai kiem tra cuoi bai (dang cau cua fqBuild)
  function oxChoKiemTra(nhom, soCau) {
    return oxChon(nhom, soCau).map(function (c) {
      return {
        kind: 'Ôn bài cũ',
        prompt: '<div class="fq-q-note">🔁 Ôn bài cũ · ' + c.src + '</div><div class="fq-q hanzi">' + c.q + '</div>' +
          (c.hint ? '<div class="fq-py">' + hintBtnHtml(c.hint) + '</div>' : ''),
        opts: c.opts.slice(), ans: c.ans, zhOpts: /[㐀-鿿]/.test(c.opts.join('')),
        qText: String(c.q).replace(/<span class="blank">___<\/span>/g, '___'), exp: c.exp,
        vocab: c.vocab, lessonCu: c.lesson
      };
    });
  }

  // errorFixData được tái sử dụng theo 2 kiểu: mặc định là "sửa lỗi sai" (chọn
  // câu đúng), một số bài (vd. HSK4 dùng nguyên bài SGK) là "chọn từ thích hợp"
  // điền vào chỗ trống — data file đánh dấu bằng errorFixMode:'wordchoice'.
  function errfixDef() {
    var isWordChoice = gpGameData && gpGameData.errorFixMode === 'wordchoice';
    // HSK 5 da co tro "Bai tap SGK" rieng — cau chon tu o day la bai soan them, khong phai bai goc
    if (isWordChoice && (currentHubLevelId === 'hsk5' || currentHubLevelId === 'hsk6' || currentHubLevelId === 'dingshi')) return { label: 'Chọn từ phù hợp', desc: 'Đọc câu, chọn từ đúng nghĩa và đúng cách dùng để điền vào chỗ trống' };
    return isWordChoice ? GAME_TYPE_DEFS.errfixWord : GAME_TYPE_DEFS.errfix;
  }

  var gpGameData = null;
  var gpMode = null;

  /* ---- The on lai tai cho (public/js/the-on-lai.js + css/the-on-lai.css) ----
     Lam SAI 1 cau Luyen tap -> duoi phan phan hoi hien the thu gon cho tu / diem ngu phap
     cau do dang hoi, lay tu vocabData + the ngu phap (.grammar-card) cua chinh bai.
     Khong doi diem, sao hay luong bai. Nap song song khi mo Luyen tap (khong chan ve man). */
  var olApp = { url: null, bo: null, p: null };
  var olNapP = null;
  var olMoDiem = null; // { i, ten } — "Hoc phan ngu phap nay" -> mo dung diem o buoc Ngu phap
  function napTheOnLai() {
    if (window.TheOnLai && document.querySelector('link[href*="/css/the-on-lai.css"]')) return Promise.resolve();
    if (!olNapP) {
      olNapP = Promise.all([
        document.querySelector('link[href*="/css/the-on-lai.css"]') ? null : new Promise(function (xong) {
          var l = document.createElement('link');
          l.rel = 'stylesheet';
          l.href = window.__assetUrl('/css/the-on-lai.css');
          l.onload = xong;
          l.onerror = function () { l.remove(); xong(); };
          document.head.appendChild(l);
        }),
        window.TheOnLai ? null : napScript('/js/the-on-lai.js')
      ]).then(function () { olNapP = null; });
    }
    return olNapP;
  }
  function olChuanBi(levelId, lesson) {
    var url = lesson.fullPageUrl;
    if (olApp.url === url && (olApp.bo || olApp.p)) return;
    olApp = { url: url, bo: null, p: null };
    var p = olApp.p = Promise.all([
      napTheOnLai(),
      loadLessonRawData(lesson),
      loadLessonGrammar(lesson).catch(function () { return []; })
    ]).then(function (r) {
      if (olApp.p !== p || !window.TheOnLai) return;
      olApp.bo = window.TheOnLai.tao({ vocab: r[1].vocabData || [], grammar: r[2] || [] });
      olApp.p = null;
      window.TheOnLai.noi = function (t) { vpSpeak(t); };
      window.TheOnLai.moNguPhap = function (i) {
        var bai = currentHubLesson;
        if (!bai || bai.fullPageUrl !== olApp.url) return;
        var g = (grammarCache[bai.fullPageUrl] || [])[i];
        olMoDiem = { i: i, ten: g ? g.title : '', url: bai.fullPageUrl };
        var st = pathState, buoc = -1;
        if (st && st.lesson === bai) pathStepsOf(bai).forEach(function (x, k) { if (x.key === 'grammar') buoc = k; });
        if (buoc >= 0) openPathStep(st.levelId, bai, buoc);
        else showGrammarPractice(currentHubLevelId, bai);
      };
    }).catch(function () { if (olApp.p === p) olApp = { url: null, bo: null, p: null }; });
  }
  // kieu: fill | sort | mc | errfix | match | sgkKho | sgkAb (TheOnLai.info) -> chuoi HTML ('' neu khong co)
  function olHtml(kieu, q, them) {
    if (!olApp.bo || !window.TheOnLai || !currentHubLesson || currentHubLesson.fullPageUrl !== olApp.url) return '';
    var f = window.TheOnLai.info[kieu];
    var info = f ? f(q, them) : null;
    return info ? olApp.bo.html(info) : '';
  }
  function olThem(fb, kieu, q, them) {
    if (!fb) return;
    var h = olHtml(kieu, q, them);
    if (h) fb.insertAdjacentHTML('beforeend', h);
  }
  // Tab can mo khi vao buoc Ngu phap tu nut "Hoc phan ngu phap nay" (roi xoa)
  function olTabNguPhap(diem, url) {
    var m = olMoDiem;
    olMoDiem = null;
    if (!m || m.url !== url || !diem || !diem.length) return undefined;
    var ten = String(m.ten || '').replace(/\s+/g, '');
    for (var k = 0; k < diem.length; k++) if (ten && String(diem[k].ten || '').replace(/\s+/g, '') === ten) return k;
    return m.i < diem.length ? m.i : undefined;
  }

  function showGamePractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = false;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#gpContent').innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';

    gpMode = null;
    rsHideNotice('#gpContent');
    olChuanBi(levelId, lesson); // the on lai tai cho khi lam sai (khong chan ve man)
    Promise.all([loadLessonGameData(lesson), oxTaiNhom(levelId, lesson)]).then(function (res) {
      var data = res[0];
      // Bo "Ôn bài cũ": chi hien khi cac bai truoc co du cau (bai 1 -> khong co)
      data.onxoay = oxTongCau(res[1]) >= 4 ? res[1] : [];
      if (!currentHubLesson || currentHubLesson.fullPageUrl !== lesson.fullPageUrl) return; // da chuyen sang bai khac trong luc tai
      gpGameData = data;
      // Nho so dang bai co noi dung (bai chi co 1 dang thi buoc Luyen tap chi can 1 dang)
      var nLoai = (LEVEL_GAME_TYPES[levelId] || []).filter(function (t) { return (data[t] || []).length; }).length;
      var mLoai = readJSON('hyv_game_types', {}) || {};
      if (nLoai && mLoai[lesson.fullPageUrl] !== nLoai) { mLoai[lesson.fullPageUrl] = nLoai; writeJSON('hyv_game_types', mLoai); }
      var mSgk = readJSON('hyv_game_sgk', {}) || {}, coSgk = (LEVEL_GAME_TYPES[levelId] || []).indexOf('sgk') >= 0 && (data.sgk || []).length > 0;
      if (mSgk[lesson.fullPageUrl] !== coSgk) { mSgk[lesson.fullPageUrl] = coSgk; writeJSON('hyv_game_sgk', mSgk); }
      var savedGame = rsGet('game:mode');
      if (savedGame && gpCacDang().indexOf(savedGame) >= 0 && (data[savedGame] || []).length) gpMode = savedGame;
      renderGameScreen();
    }).catch(function () {
      $('#gpContent').innerHTML = '<p style="color:var(--color-gray-500);">Không tải được nội dung game của bài này.</p>';
    });

    $('#gamePractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderGameScreen() {
    if (gpMode === null) renderGamePicker();
    else if (gpMode === 'capthanh') renderCapThanh();
    else renderGameByType(gpMode);
  }

  // Luyen cap thanh (cap-thanh.js): bai them, khong ghi diem Luyen tap (khong tinh vao dieu kien qua buoc)
  function renderCapThanh() {
    var wrap = $('#gpContent'), bai = currentHubLesson;
    wrap.innerHTML =
      '<button type="button" class="level-detail-back" id="gpBackToPicker">' +
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" width="16" height="16"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>' +
        'Chọn trò chơi khác' +
      '</button>' +
      '<div class="game-type-header"><span class="game-type-icon">' + CT_ICON + '</span><h2>Luyện cặp thanh</h2></div>' +
      '<div id="gpGameArea"><p style="color:var(--color-gray-500);">Đang tải...</p></div>';
    var ve = function () { gpMode = null; if (window.speechSynthesis) window.speechSynthesis.cancel(); renderGameScreen(); };
    $('#gpBackToPicker').addEventListener('click', ve);
    napCapThanh().then(function () {
      var area = $('#gpGameArea');
      if (!area || gpMode !== 'capthanh' || currentHubLesson !== bai) return;
      if (!window.CapThanh) { area.innerHTML = '<p style="color:var(--color-gray-500);">Chưa mở được bài luyện, em tải lại trang thử nhé.</p>'; return; }
      var srs = srsAll();
      window.CapThanh.mount(area, {
        tu: ((lessonDataCache[bai.fullPageUrl] || {}).vocabData) || [],
        them: Object.keys(srs).map(function (zh) { return { zh: zh, py: srs[zh].py, vn: srs[zh].vn }; }),
        url: bai.fullPageUrl, thoat: ve, nutThoat: 'Quay lại Luyện tập',
        tieng: function (ok) { sfxQueue(ok ? 'correct' : 'wrong'); }
      });
    });
  }
  function ctTheHtml() {
    var bai = currentHubLesson, luu = readJSON('hyv_cap_thanh', {}) || {}, best = bai && luu.best ? luu.best[bai.fullPageUrl] : null;
    return '<p class="gp-hoac">Thêm (không bắt buộc, không tính vào bước này):</p>' +
      '<div class="game-picker-grid"><button type="button" class="game-picker-card" data-cap-thanh>' +
        '<div class="game-picker-icon">' + CT_ICON + '</div>' +
        '<div class="game-picker-body"><div class="game-picker-title">Luyện cặp thanh</div>' +
          '<div class="game-picker-desc">Nghe từ hai âm tiết của bài, chọn cặp thanh điệu (như 3-4, 2-1)</div>' +
          '<div class="game-picker-tags"><span class="game-picker-so">Mức ' + (Math.min(2, luu.muc || 0) + 1) + '/3</span>' +
            (best != null ? '<span class="game-picker-best' + (best >= 80 ? ' is-ok' : '') + '">Tốt nhất ' + best + '%</span>' : '<span class="game-picker-moi">Chưa làm</span>') +
          '</div></div>' +
        '<span class="game-picker-go" aria-hidden="true">›</span></button></div>';
  }
  var CT_ICON = '<svg class="ui-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M3 8c2-3 4-3 5 0s3 3 5 0"/><path d="M13 17l3-6 3 2 2-4"/><path d="M3 16h6"/></svg>';

  // Cac dang trong man Luyen tap: dang cua cap do + "Ôn bài cũ" khi bai co cau on tu bai truoc
  function gpCacDang() {
    var types = (LEVEL_GAME_TYPES[currentHubLevelId] || []).slice();
    if (gpGameData && (gpGameData.onxoay || []).length) types.push('onxoay');
    return types;
  }

  function renderGamePicker() {
    var wrap = $('#gpContent');
    var types = gpCacDang();
    // Dieu kien qua buoc Luyen tap + ket qua tot nhat tung dang
    var gs = currentHubLesson ? gameStepStatus(currentHubLesson) : null;
    var gRaw = currentHubLesson ? (getLessonScores(currentHubLesson).game || {}) : {};
    // Chua lam dang nao: dieu kien da nam o the 'Viec can lam' dau buoc — khong nhac lai
    var rule = !gs || (!gs.done && !gs.tried && pathState) ? '' : gs.done
      ? '<p class="gp-rule is-done">✓ Đã qua bước Luyện tập (' + gs.loai + ' dạng bài · đúng ' + gs.pct + '%).</p>'
      : '<p class="gp-rule">Chỉ cần làm <b>' + gs.can + ' dạng bài</b>' +
          (gs.canSgk ? ', trong đó <b>bắt buộc có Bài tập SGK</b>' + (gs.daSgk ? ' (✓ đã làm)' : '') : '') + ', đúng từ <b>70%</b> là xong bước này.' +
          (gs.tried ? ' Hiện tại: ' + gs.loai + ' dạng · đúng ' + gs.pct + '%.' : '') + '</p>';
    // Goi y lam tiep (2026-12-24): khong bat em tu chon trong 5–6 dang — dan lan luot, Bai tap SGK truoc
    var diemDang = function (t) { var r = gRaw[t]; if (!r || !(r.total > 0)) return null; var b = (Number(r.correct) || 0) / r.total; if (r.bt > 0) b = Math.max(b, (Number(r.bc) || 0) / r.bt); return b; };
    var coNd = types.filter(function (t) { return t === 'onxoay' ? oxTongCau(gpGameData.onxoay) > 0 : (gpGameData && gpGameData[t] || []).length; });
    var thuTu = coNd.filter(function (t) { return t === 'sgk'; }).concat(coNd.filter(function (t) { return t !== 'sgk' && t !== 'onxoay'; }));
    var goiY = thuTu.filter(function (t) { return diemDang(t) === null; })[0] || thuTu.filter(function (t) { return diemDang(t) < 0.7; })[0] || null;
    var daLam = thuTu.filter(function (t) { return diemDang(t) !== null; }).length;
    var gyDef = goiY ? (goiY === 'errfix' ? errfixDef() : GAME_TYPE_DEFS[goiY]) : null;
    var nutGoiY = gyDef && !(gs && gs.done) ? '<button type="button" class="gp-goiy" data-game-type="' + goiY + '">' +
        '<span class="gp-goiy-ic">' + uiIcon(goiY) + '</span>' +
        '<span class="gp-goiy-chu"><small>' + (daLam ? 'Làm tiếp — dạng ' + (daLam + 1) : 'Bắt đầu từ đây') + '</small><b>' + gyDef.label + '</b></span>' +
        '<span class="gp-goiy-go" aria-hidden="true">▶</span></button>' +
        '<p class="gp-hoac">Hoặc tự chọn dạng khác:</p>' : '';
    wrap.innerHTML = rule + nutGoiY + '<div class="game-picker-grid">' + types.map(function (type) {
      var def = type === 'errfix' ? errfixDef() : GAME_TYPE_DEFS[type];
      var count = (gpGameData && gpGameData[type] || []).length;
      if (type === 'onxoay') count = Math.min(OX_SO_CAU, oxTongCau(gpGameData.onxoay));
      var r = gRaw[type];
      var best = null;
      if (r && r.total > 0) {
        best = (Number(r.correct) || 0) / r.total;
        if (r.bt > 0) best = Math.max(best, (Number(r.bc) || 0) / r.bt);
      }
      // The ngang: bieu tuong trai, ten + mo ta + nhan (so cau, ket qua tot nhat) ben phai
      return '<button type="button" class="game-picker-card' + (best !== null ? (best >= 0.7 ? ' is-dat' : ' is-chua') : '') + '"' + (count ? ' data-game-type="' + type + '"' : ' disabled') + '>' +
        '<div class="game-picker-icon">' + uiIcon(type) + '</div>' +
        '<div class="game-picker-body">' +
          '<div class="game-picker-title">' + def.label + '</div>' +
          '<div class="game-picker-desc">' + (count ? def.desc : 'Chưa có nội dung') + '</div>' +
          '<div class="game-picker-tags">' +
            (type === 'sgk' && count ? '<span class="game-picker-bb">Bắt buộc</span>' : '') +
            (count ? '<span class="game-picker-so">' + count + ' câu</span>' : '') +
            (best !== null ? '<span class="game-picker-best' + (best >= 0.7 ? ' is-ok' : '') + '">' + (best >= 0.7 ? '✓ ' : '') + 'Tốt nhất ' + Math.round(best * 100) + '%</span>'
              : count ? '<span class="game-picker-moi">Chưa làm</span>' : '') +
          '</div>' +
        '</div>' +
        '<span class="game-picker-go" aria-hidden="true">›</span>' +
      '</button>';
    }).join('') + '</div>' + ctTheHtml();

    $all('.game-picker-card[data-game-type], .gp-goiy[data-game-type]', wrap).forEach(function (card) {
      card.addEventListener('click', function () {
        gpMode = card.getAttribute('data-game-type');
        rsSet('game:mode', gpMode);
        renderGameScreen();
      });
    });
    var ctThe = $('[data-cap-thanh]', wrap);
    if (ctThe) ctThe.addEventListener('click', function () { gpMode = 'capthanh'; renderGameScreen(); });
  }

  function renderGameByType(type) {
    var wrap = $('#gpContent');
    var def = type === 'errfix' ? errfixDef() : GAME_TYPE_DEFS[type];
    var data = (gpGameData && gpGameData[type]) || [];
    wrap.innerHTML =
      '<button type="button" class="level-detail-back" id="gpBackToPicker">' +
        '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" width="16" height="16"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>' +
        'Chọn trò chơi khác' +
      '</button>' +
      '<div class="game-type-header"><span class="game-type-icon">' + uiIcon(type) + '</span><h2>' + def.label + '</h2></div>' +
      '<div id="gpGameArea"></div>';
    $('#gpBackToPicker').addEventListener('click', function () { gpMode = null; rsHideNotice('#gpContent'); rsSet('game:mode', null); renderGameScreen(); });

    if (!data.length) {
      $('#gpGameArea').innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có nội dung.</p>';
      return;
    }

    if (type === 'onxoay') renderGameOnXoay(false);
    else if (type === 'match') renderGameMatch(data);
    else if (type === 'fill') renderGameFill(data);
    else if (type === 'sort') renderGameSort(data);
    else if (type === 'errfix') renderGameMcList(data, { wrongPrefix: gpGameData.errorFixMode !== 'wordchoice', blankMode: gpGameData.errorFixMode === 'wordchoice', gameKey: 'errfix' });
    else if (type === 'mc') renderGameMcList(data, { wrongPrefix: false, gameKey: 'mc' });
    else if (type === 'sgk') khiCo('BaiTapSgk', function () {
      var skBai = currentHubLesson;
      window.BaiTapSgk.mount($('#gpGameArea'), data, {
        key: (skBai.fullPageUrl.match(/([\w-]+)\.html$/) || [])[1] || skBai.fullPageUrl,
        onDone: function (r) { recordGameScore(skBai, 'sgk', r.correct, r.total); },
        onLai: function (x) { return x.kho ? olHtml('sgkKho', x.kho, x.dap) : olHtml('sgkAb', x.ab); }
      });
    });
  }

  var gmSel = null;
  var gmDone = null;
  var gmOrder = [];
  var gmMissed = {}; // tu (khoa SRS) da ghep sai it nhat 1 lan trong luot nay

  // Co chu theo do dai: o ngan (tu vung) chu rat to, o dai (nua cau, giai thich) vua phai
  // Mot co chu cho CA van (ca hai cot): truoc day moi o tu co theo do dai cua
  // no nen cau ngan chu to, cau dai chu nho, nhin lech nhau. Nay chi khi moi o
  // deu la tu ngan (<= 4 ky tu) moi dung co cap tu, con lai tat ca co cap cau.
  function gmSizeClass(data) {
    var ngan = data.every(function (p) {
      return Array.from(String(p.left)).length <= 4 && Array.from(String(p.right)).length <= 4;
    });
    return ngan ? ' mg-sz-tu' : '';
  }

  function renderGameMatch(data, fresh) {
    gmSel = null;
    gmDone = new Set();
    gmMissed = {};
    gmOrder = shuffle(data.map(function (_, i) { return i; }));
    var mSaved = fresh ? null : rsGet('game:match');
    if (mSaved && mSaved.n === data.length && Array.isArray(mSaved.order) && mSaved.order.length === data.length && (mSaved.done || []).length) {
      gmOrder = mSaved.order.slice();
    } else {
      mSaved = null;
    }

    pgbInit('gmMatch', data.length);
    var wrap = $('#gpGameArea');
    wrap.innerHTML =
      pgbHtml('gmMatch', data.length) +
      '<p style="color:var(--color-gray-600);font-size:0.88rem;margin-bottom:var(--space-4);">Bấm 1 ô <b>bên trái</b> → bấm ô <b>bên phải</b> để ghép thành cặp đúng.</p>' +
      '<div class="mg-wrap mg-game">' +
        '<div class="mg-col"><div class="mg-col-label">TỪ 1</div><div id="mgLeft"></div></div>' +
        '<div class="mg-col"><div class="mg-col-label">TỪ 2</div><div id="mgRight"></div></div>' +
      '</div>' +
      '<div class="mg-fb" id="mgFb"></div>' +
      '<button type="button" class="btn btn-outline" id="mgReset" style="margin-top:var(--space-4);">Làm lại</button>';
    pgbPaint('gmMatch');

    var leftWrap = $('#mgLeft');
    var rightWrap = $('#mgRight');
    var coChu = gmSizeClass(data);
    data.forEach(function (pair, i) {
      var item = document.createElement('button');
      item.type = 'button';
      item.className = 'mg-item' + coChu;
      item.textContent = pair.left;
      item.setAttribute('data-li', i);
      item.addEventListener('click', function () { gmClickLeft(parseInt(item.getAttribute('data-li'), 10)); });
      leftWrap.appendChild(item);
    });
    gmOrder.forEach(function (ri) {
      var item = document.createElement('button');
      item.type = 'button';
      item.className = 'mg-item' + coChu;
      item.textContent = data[ri].right;
      item.setAttribute('data-ri', ri);
      item.addEventListener('click', function () { gmClickRight(ri, data); });
      rightWrap.appendChild(item);
    });

    $('#mgReset').addEventListener('click', function () { rsClear('game:match'); rsHideNotice('#gpContent'); renderGameMatch(data, true); });

    if (mSaved) {
      rsQuiet(function () {
        mSaved.done.forEach(function (li) {
          if (!data[li] || gmDone.has('L' + li)) return;
          gmClickLeft(li);
          gmClickRight(li, data);
        });
      });
      $('#mgFb').textContent = '';
      rsNotice('#gpContent', 'Tiếp tục trò ghép từ: đã ghép đúng <b>' + mSaved.done.length + '/' + data.length + '</b> cặp.', function () {
        rsClear('game:match');
        renderGameMatch(data, true);
      });
    }
  }

  function gmClickLeft(i) {
    if (gmDone.has('L' + i)) return;
    $all('.mg-item[data-li]').forEach(function (el) { el.classList.remove('is-sel'); });
    gmSel = i;
    $('.mg-item[data-li="' + i + '"]').classList.add('is-sel');
    $('#mgFb').textContent = '';
  }

  function gmClickRight(ri, data) {
    var fb = $('#mgFb');
    if (gmSel === null) {
      fb.innerHTML = '<span style="color:var(--color-gold-500);">← Chọn vế trái trước</span>';
      return;
    }
    if (gmDone.has('R' + ri)) return;
    var isCorrect = gmSel === ri;
    // Cap trung chu (vd 下雨 / 下雪 co 2 o "下"): ghep dung noi dung thi van tinh dung —
    // doi vai 2 o trai de cap con lai van khop.
    if (!isCorrect && !gmDone.has('L' + ri) && (data[gmSel].left === data[ri].left || data[gmSel].right === data[ri].right)) {
      var selEl = $('.mg-item[data-li="' + gmSel + '"]');
      var otherEl = $('.mg-item[data-li="' + ri + '"]');
      selEl.setAttribute('data-li', ri);
      otherEl.setAttribute('data-li', gmSel);
      gmSel = ri;
      isCorrect = true;
    }
    var leftEl = $('.mg-item[data-li="' + gmSel + '"]');
    var rightEl = $('.mg-item[data-ri="' + ri + '"]');
    // On tap ngat quang: cap ung voi 1 tu -> sai lan dau thi rot hop; ghep dung ma
    // chua sai lan nao trong luot nay moi tinh la "dung"
    var gmWord = srsWordForPair(data[gmSel].left, data[gmSel].right);
    if (gmWord) {
      if (!isCorrect && !gmMissed[gmWord]) { gmMissed[gmWord] = 1; srsSignal(gmWord, false); }
      else if (isCorrect && !gmMissed[gmWord]) srsSignal(gmWord, true);
    }
    if (isCorrect) {
      leftEl.classList.remove('is-sel');
      leftEl.classList.add('is-correct');
      rightEl.classList.add('is-correct');
      gmDone.add('L' + gmSel);
      gmDone.add('R' + ri);
      pgbRecord('gmMatch', gmSel, true);
      var doneLeft = Object.keys(data).map(Number).filter(function (li) { return gmDone.has('L' + li); });
      if (doneLeft.length >= data.length) rsClear('game:match');
      else rsSet('game:match', { n: data.length, order: gmOrder, done: doneLeft });
      fb.innerHTML = '<span style="color:var(--color-green-600);">✓ Đúng rồi!</span>';
      if (gmDone.size === data.length * 2) {
        recordGameScore(currentHubLesson, 'match', data.length, data.length);
        setTimeout(function () { fb.innerHTML = '<span style="color:var(--color-red-600);font-weight:700;">🎉 Hoàn thành! Xuất sắc!</span>'; }, 300);
      }
    } else {
      leftEl.classList.remove('is-sel');
      rightEl.classList.add('mg-shake');
      fb.innerHTML = '<span style="color:var(--color-red-600);">✗ Chưa đúng, thử lại!</span>';
      olThem(fb, 'match', data[gmSel]);
      setTimeout(function () { rightEl.classList.remove('mg-shake'); }, 350);
    }
    gmSel = null;
  }

  function renderGameFill(data) {
    pgbInit('gmFill', data.length);
    var wrap = $('#gpGameArea');
    wrap.innerHTML =
      pgbHtml('gmFill', data.length) +
      data.map(function (q, i) {
      return '<div class="sp-card fg-card" id="fgCard' + i + '">' +
        '<div class="fg-text hanzi"><span class="fg-num">' + (i + 1) + '</span>' + q.pre + '<input type="text" class="fg-input" id="fgInput' + i + '" placeholder="___">' + q.post + '</div>' +
        (q.hint ? '<div class="fg-hint">' + hintBtnHtml(q.hint) + '</div>' : '') +
        '<div class="fg-fb" id="fgFb' + i + '"></div>' +
      '</div>';
    }).join('') +
      '<div class="fg-actions">' +
        '<button type="button" class="btn btn-primary" id="fgCheck">Kiểm tra đáp án</button>' +
        '<button type="button" class="btn btn-outline" id="fgReset">Làm lại</button>' +
      '</div>' +
      '<div class="fg-score" id="fgScore" hidden></div>';
    pgbPaint('gmFill');

    var fSaved = rsGet('game:fill');
    if (fSaved && fSaved.n === data.length && (fSaved.vals || []).some(function (v) { return v; })) {
      fSaved.vals.forEach(function (v, i) { var inp = $('#fgInput' + i); if (inp) inp.value = v || ''; });
      rsNotice('#gpContent', 'Đã khôi phục các từ bạn điền dở — kiểm tra lại rồi bấm <b>Kiểm tra đáp án</b>.', function () {
        rsClear('game:fill');
        renderGameFill(data);
      });
    }
    $all('.fg-input', wrap).forEach(function (inp) {
      inp.addEventListener('input', function () {
        rsDebounce('game:fill', function () {
          var vals = data.map(function (_, i) { var el = $('#fgInput' + i); return el ? el.value : ''; });
          if (vals.some(function (v) { return v; })) rsSet('game:fill', { n: data.length, vals: vals });
          else rsClear('game:fill');
        });
      });
    });

    $('#fgCheck').addEventListener('click', function () {
      clearTimeout(rsTypeTimers['game:fill']);
      rsClear('game:fill');
      rsHideNotice('#gpContent');
      var ok = 0;
      data.forEach(function (q, i) {
        var input = $('#fgInput' + i);
        var card = $('#fgCard' + i);
        var fb = $('#fgFb' + i);
        var v = input.value.trim().replace(/\s+/g, '');
        var a = q.ans.replace(/\s+/g, '');
        var correct = v === a;
        card.classList.remove('is-correct', 'is-wrong');
        card.classList.add(correct ? 'is-correct' : 'is-wrong');
        input.classList.remove('is-correct', 'is-wrong');
        input.classList.add(correct ? 'is-correct' : 'is-wrong');
        fb.textContent = correct ? '✓ Đúng rồi!' : '✗ Đáp án: "' + q.ans + '"';
        fb.insertAdjacentHTML('beforeend', giaiThichHtml(q, correct));
        if (!correct) olThem(fb, 'fill', q);
        fb.className = 'fg-fb ' + (correct ? 'is-correct' : 'is-wrong');
        pgbRecord('gmFill', i, correct);
        if (v) srsSignal(srsWordFor(q.ans), correct); // o bo trong khong tinh la tra loi
        if (v && !correct) ghiCauSai({ k: 'go', pre: q.pre, post: q.post, dap: q.ans, why: giaiThichCua(q), hint: q.hint, tl: v }, 'luyen');
        if (correct) ok++;
      });
      recordGameScore(currentHubLesson, 'fill', ok, data.length);
      var scoreEl = $('#fgScore');
      scoreEl.hidden = false;
      var pct = Math.round(ok / data.length * 100);
      scoreEl.textContent = ok + '/' + data.length + ' — ' + (pct === 100 ? '🎉 Hoàn hảo!' : pct >= 70 ? '👍 Làm tốt!' : '💪 Thử lại nhé!');
    });

    $('#fgReset').addEventListener('click', function () { clearTimeout(rsTypeTimers['game:fill']); rsClear('game:fill'); rsHideNotice('#gpContent'); renderGameFill(data); });
  }

  var gsState = [];

  function gsSave(total) {
    if (rsRestoring) return;
    var anyPlaced = gsState.some(function (st) { return st.placed.length; });
    if (!anyPlaced) { rsClear('game:sort'); return; }
    rsSet('game:sort', {
      n: total,
      words: gsState.map(function (st) { return st.words; }),
      placed: gsState.map(function (st) { return st.placed.map(function (p) { return p.wi; }); })
    });
  }

  function renderGameSort(data, fresh) {
    gsState = data.map(function (s) {
      return { placed: [], words: shuffle(s.words.slice()) };
    });
    var sSaved = fresh ? null : rsGet('game:sort');
    var sameWords = function (a, b) { return a.slice().sort().join('\u0001') === b.slice().sort().join('\u0001'); };
    if (sSaved && sSaved.n === data.length && Array.isArray(sSaved.words) &&
        data.every(function (s, i) { return Array.isArray(sSaved.words[i]) && sameWords(sSaved.words[i], s.words); })) {
      gsState = data.map(function (s, i) {
        var words = sSaved.words[i].slice();
        var placed = (sSaved.placed[i] || []).filter(function (wi) { return words[wi] != null; })
          .map(function (wi) { return { wi: wi, word: words[wi] }; });
        return { placed: placed, words: words };
      });
    } else {
      sSaved = null;
    }

    pgbInit('gmSort', data.length);
    var wrap = $('#gpGameArea');
    wrap.innerHTML =
      pgbHtml('gmSort', data.length) +
      data.map(function (s, i) {
      return '<div class="sp-card sg-card" id="sgCard' + i + '">' +
        '<button type="button" class="vp-quiz-play-btn" data-speak="' + (s.audio || s.ans).replace(/"/g, '&quot;') + '">' + uiIcon('loa') + 'Nghe câu cần sắp xếp</button>' +
        '<div class="sg-bank" id="sgBank' + i + '"></div>' +
        '<div class="sg-answer" id="sgAnswer' + i + '"></div>' +
        '<div class="sg-fb" id="sgFb' + i + '"></div>' +
      '</div>';
    }).join('') +
      '<div class="fg-actions">' +
        '<button type="button" class="btn btn-primary" id="sgCheck">Kiểm tra đáp án</button>' +
        '<button type="button" class="btn btn-outline" id="sgReset">Làm lại</button>' +
      '</div>' +
      '<div class="fg-score" id="sgScore" hidden></div>';
    pgbPaint('gmSort');

    $all('[data-speak]', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () { vpSpeak(btn.getAttribute('data-speak')); });
    });

    data.forEach(function (s, i) {
      renderSortBank(i);
      renderSortAnswer(i);
    });

    if (sSaved) {
      var placedCount = gsState.filter(function (st) { return st.placed.length; }).length;
      rsNotice('#gpContent', 'Đã khôi phục bài sắp xếp câu làm dở (' + placedCount + '/' + data.length + ' câu đang xếp).', function () {
        rsClear('game:sort');
        renderGameSort(data, true);
      });
    }

    $('#sgCheck').addEventListener('click', function () {
      rsClear('game:sort');
      rsHideNotice('#gpContent');
      var ok = 0;
      data.forEach(function (s, i) {
        var placed = gsState[i].placed.map(function (p) { return p.word; }).join('');
        var correct = xepDung(placed, s.ans, s.words, s.alt); // alt + cach xep khac cung dung
        var card = $('#sgCard' + i);
        var fb = $('#sgFb' + i);
        card.classList.remove('is-correct', 'is-wrong');
        card.classList.add(correct ? 'is-correct' : 'is-wrong');
        fb.textContent = correct ? '✓ Đúng!' : '✗ Đáp án: "' + s.ans + '"';
        fb.className = 'sg-fb ' + (correct ? 'is-correct' : 'is-wrong');
        if (!correct) olThem(fb, 'sort', s);
        pgbRecord('gmSort', i, correct);
        if (!correct && placed) ghiCauSai({ k: 'xep', lenh: 'Nghe rồi xếp các từ thành câu đúng', tu: s.words, dap: s.ans, speak: s.audio || s.ans, why: giaiThichCua(s), tl: placed }, 'luyen');
        if (correct) ok++;
      });
      recordGameScore(currentHubLesson, 'sort', ok, data.length);
      var scoreEl = $('#sgScore');
      scoreEl.hidden = false;
      var pct = Math.round(ok / data.length * 100);
      scoreEl.textContent = ok + '/' + data.length + ' — ' + (pct === 100 ? '🎉 Xuất sắc!' : pct >= 60 ? '👍 Làm tốt!' : '💪 Xem lại và thử lại!');
    });

    $('#sgReset').addEventListener('click', function () { rsClear('game:sort'); rsHideNotice('#gpContent'); renderGameSort(data, true); });
  }

  function renderSortBank(i) {
    var bankEl = $('#sgBank' + i);
    var st = gsState[i];
    bankEl.innerHTML = st.words.map(function (w, wi) {
      var isPunc = /^[。！？，、；：]$/.test(w);
      var used = st.placed.some(function (p) { return p.wi === wi; });
      return '<span class="sg-chip' + (isPunc ? ' is-punc' : '') + (used ? ' is-used' : '') + '" data-wi="' + wi + '">' + w + '</span>';
    }).join('');
    $all('.sg-chip', bankEl).forEach(function (chip) {
      chip.addEventListener('click', function () {
        if (chip.classList.contains('is-used')) return;
        var wi = parseInt(chip.getAttribute('data-wi'), 10);
        st.placed.push({ wi: wi, word: st.words[wi] });
        renderSortBank(i);
        renderSortAnswer(i);
        gsSave(gsState.length);
      });
    });
  }

  function renderSortAnswer(i) {
    var answerEl = $('#sgAnswer' + i);
    var st = gsState[i];
    answerEl.innerHTML = st.placed.map(function (p) {
      var isPunc = /^[。！？，、；：]$/.test(p.word);
      return '<span class="sg-placed' + (isPunc ? ' is-punc' : '') + '" data-wi="' + p.wi + '">' + p.word + '</span>';
    }).join('');
    $all('.sg-placed', answerEl).forEach(function (chip) {
      chip.addEventListener('click', function () {
        var wi = parseInt(chip.getAttribute('data-wi'), 10);
        st.placed = st.placed.filter(function (p) { return p.wi !== wi; });
        renderSortBank(i);
        renderSortAnswer(i);
        gsSave(gsState.length);
      });
    });
    $('#sgFb' + i).className = 'sg-fb';
    $('#sgFb' + i).textContent = '';
    $('#sgCard' + i).classList.remove('is-correct', 'is-wrong');
  }

  function renderGameMcList(data, opts) {
    var pgbId = 'gm-' + (opts.gameKey || 'mc');
    var mcKey = 'game:' + (opts.gameKey || 'mc');
    pgbInit(pgbId, data.length);
    var wrap = opts.wrap || $('#gpGameArea'); // bo "Ôn bài cũ" ve vao khung rieng
    wrap.innerHTML =
      pgbHtml(pgbId, data.length) +
      data.map(function (q, i) {
      var gy = tachGoiY(q.q);
      var goiY = gy.hint || q.hint || '';
      var promptHtml = opts.blankMode
        ? '📝 ' + q.wrong + '<div class="mc-sub">👆 Chọn từ phù hợp với nghĩa của câu để điền vào chỗ trống:</div>'
        : opts.wrongPrefix
        ? '❌ ' + q.wrong + '<div class="mc-sub">👆 Câu này sai — chọn câu SỬA ĐÚNG bên dưới:</div>'
        : (q.src ? '<span class="ox-src">' + q.src + '</span>' : '') + gy.q + (goiY ? '<div class="mc-sub">' + hintBtnHtml(goiY) + '</div>' : '');
      var optsHtml = q.opts.map(function (o, j) {
        return '<button type="button" class="vp-option-btn" data-qi="' + i + '" data-oi="' + j + '">' + o + '</button>';
      }).join('');
      return '<div class="sp-card mc-card" id="mcCard' + i + '">' +
        '<div class="mc-prompt hanzi"><span class="fg-num">' + (i + 1) + '</span>' + promptHtml + '</div>' +
        '<div class="vp-quiz-options mc-opts">' + optsHtml + '</div>' +
        '<div class="mc-fb" id="mcFb' + i + '"></div>' +
      '</div>';
    }).join('') + '<div class="fg-score" id="mcScore" hidden></div>';
    pgbPaint(pgbId);

    var answered = {};

    function updateScore() {
      var done = Object.keys(answered).length;
      if (!done) return;
      var ok = 0;
      Object.keys(answered).forEach(function (k) { if (answered[k]) ok++; });
      var scoreEl = $('#mcScore');
      scoreEl.hidden = false;
      scoreEl.textContent = 'Đã trả lời ' + done + '/' + data.length + ' câu — Đúng ' + ok + '/' + done;
      recordGameScore(currentHubLesson, opts.gameKey || 'mc', ok, data.length);
    }

    $all('.vp-option-btn', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var qi = parseInt(btn.getAttribute('data-qi'), 10);
        var oi = parseInt(btn.getAttribute('data-oi'), 10);
        if (answered.hasOwnProperty(qi)) return;
        var q = data[qi];
        var correct = oi === q.ans;
        answered[qi] = correct;
        pgbRecord(pgbId, qi, correct);
        srsSignal(srsWordFor(q.opts[q.ans]), correct); // dap an dung la 1 tu trong lich on
        if (!correct) ghiCauSai({
          lenh: opts.blankMode ? 'Chọn từ phù hợp để điền vào chỗ trống' : opts.wrongPrefix ? 'Câu này sai — chọn câu sửa đúng' : 'Chọn đáp án đúng',
          zh: opts.blankMode || opts.wrongPrefix ? q.wrong : tachGoiY(q.q).q, opts: q.opts, dung: q.ans, why: giaiThichCua(q), tl: q.opts[oi]
        }, 'luyen');
        $all('.vp-option-btn[data-qi="' + qi + '"]', wrap).forEach(function (b, j) {
          b.disabled = true;
          if (j === q.ans) b.classList.add('is-correct');
          else if (j === oi && !correct) b.classList.add('is-wrong');
        });
        var fb = $('#mcFb' + qi);
        fb.className = 'mc-fb ' + (correct ? 'is-correct' : 'is-wrong');
        fb.textContent = correct ? '✓ Đúng rồi!' : '✗ Đáp án: "' + q.opts[q.ans] + '"';
        // Sua loi sai: giai thich la phan chinh -> luon hien day du
        fb.insertAdjacentHTML('beforeend', giaiThichHtml(q, correct && opts.gameKey !== 'errfix'));
        // On bai cu (onxoay): cau cua bai khac -> khong co the cua bai nay
        if (!correct && opts.gameKey === 'errfix') olThem(fb, 'errfix', q, !!opts.blankMode);
        else if (!correct && opts.gameKey === 'mc') olThem(fb, 'mc', q);
        updateScore();
        if (!rsRestoring) {
          if (Object.keys(answered).length >= data.length) { rsClear(mcKey); rsHideNotice('#gpContent'); }
          else {
            var picks = {};
            Object.keys(answered).forEach(function (k) {
              picks[k] = lpPickedIndex($all('.vp-option-btn[data-qi="' + k + '"]', wrap));
            });
            rsSet(mcKey, { n: data.length, answers: picks });
          }
        }
      });
    });

    var mcSaved = rsGet(mcKey);
    if (mcSaved && mcSaved.n === data.length && Object.keys(mcSaved.answers || {}).length) {
      rsQuiet(function () {
        Object.keys(mcSaved.answers).forEach(function (qi) {
          var b = $('.vp-option-btn[data-qi="' + qi + '"][data-oi="' + mcSaved.answers[qi] + '"]', wrap);
          if (b) b.click();
        });
      });
      rsNotice('#gpContent', 'Tiếp tục bài làm dở: đã trả lời <b>' + Object.keys(mcSaved.answers).length + '/' + data.length + '</b> câu.', function () {
        rsClear(mcKey);
        renderGameMcList(data, opts);
      });
    }
  }

  /* ---------------- Translate practice (Luyen dich: Viet<->Trung, tu kiem tra) ---------------- */

  var tpDirection = 'vi2zh';
  var tpDataSets = { vi2zh: [], zh2vi: [] };
  var tpQuiz = null;

  function tpActiveData() { return tpDataSets[tpDirection] || []; }

  function showTranslatePractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = false;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;
    $('#tpContent').innerHTML = '<p style="color:var(--color-gray-500);">Đang tải...</p>';

    tpDirection = rsGet('translate:dir') === 'zh2vi' ? 'zh2vi' : 'vi2zh';
    $all('.tp-dir-btn').forEach(function (btn) { btn.classList.toggle('active', btn.getAttribute('data-tp-dir') === tpDirection); });
    rsHideNotice('#tpContent');

    loadLessonTranslate(lesson).then(function (data) {
      tpDataSets = data;
      tpQuiz = null;
      renderTranslateContent();
    }).catch(function () {
      $('#tpContent').innerHTML = '<p style="color:var(--color-gray-500);">Không tải được nội dung luyện dịch của bài này.</p>';
    });

    $('#translatePractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderTranslateContent() {
    var wrap = $('#tpContent');
    var tpData = tpActiveData();
    if (!tpData.length) {
      wrap.innerHTML = '<p style="color:var(--color-gray-500);">Bài học này chưa có bài luyện dịch cho chiều này.</p>';
      return;
    }
    var tpKey = 'translate:q:' + tpDirection;
    var tpSaved = rsGet(tpKey);
    if (!tpQuiz) {
      if (tpSaved && tpSaved.total === tpData.length && tpSaved.pos < tpData.length && (tpSaved.pos > 0 || tpSaved.draft)) {
        tpQuiz = { pos: tpSaved.pos, score: tpSaved.score || 0 };
        pgbLoad('tpq', tpSaved.results, tpData.length);
        rsNotice('#tpContent', 'Tiếp tục luyện dịch từ câu <b>' + (tpSaved.pos + 1) + '/' + tpData.length + '</b>.', function () {
          rsClear(tpKey);
          tpQuiz = null;
          renderTranslateContent();
        });
      } else {
        tpQuiz = { pos: 0, score: 0 };
        pgbInit('tpq', tpData.length);
      }
    }

    if (tpQuiz.pos >= tpData.length) {
      rsClear(tpKey);
      rsHideNotice('#tpContent');
      recordLessonScore(currentHubLesson, 'translate', { correct: tpQuiz.score, total: tpData.length });
      wrap.innerHTML =
        '<div class="vp-quiz-done"><strong>' + tpData.length + '/' + tpData.length + '</strong>' +
        '<p style="color:var(--color-gray-600);margin-bottom:var(--space-5);">Em đã hoàn thành lượt luyện dịch này.</p>' +
        '<button type="button" class="btn btn-primary" id="tpRestart">Luyện lại</button></div>';
      $('#tpRestart').addEventListener('click', function () { rsClear(tpKey); tpQuiz = null; renderTranslateContent(); });
      return;
    }

    var total = tpData.length;
    var item = tpData[tpQuiz.pos];

    var promptHtml = tpDirection === 'vi2zh'
      ? '<div class="tp-prompt-vi">“' + item.vi + '”</div>'
      : '<div class="tp-prompt-zh"><span class="hanzi">' + item.zh + '</span><button type="button" class="vp-speak-btn" data-speak="' + item.zh.replace(/"/g, '&quot;') + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button></div>' +
        '<div class="tp-prompt-py">' + item.py + '</div>';

    // goiY (tuy chon): tu / cau truc nen dung — an sau nut, hoc sinh tu nghi truoc
    var hintHtml = (item.goiY && item.goiY.length)
      ? '<button type="button" class="tp-hint-btn" id="tpHintBtn">💡 Gợi ý từ &amp; cấu trúc</button>' +
        '<div class="tp-hint" id="tpHint" hidden>' + item.goiY.map(function (g) { return '<span class="tp-hint-chip">' + g + '</span>'; }).join('') + '</div>'
      : '';

    wrap.innerHTML =
      pgbHtml('tpq', total) +
      '<div class="vp-quiz-counter">Câu ' + (tpQuiz.pos + 1) + '/' + total + '</div>' +
      '<div class="vp-quiz-card tp-card">' +
        promptHtml + hintHtml +
        '<textarea class="tp-input" id="tpInput" placeholder="' + (tpDirection === 'vi2zh' ? 'Nhập bản dịch tiếng Trung...' : 'Nhập bản dịch tiếng Việt...') + '"></textarea>' +
        '<button type="button" class="tp-reveal-btn" id="tpReveal">Xem đáp án tham khảo</button>' +
        '<div class="tp-answer" id="tpAnswer" hidden></div>' +
      '</div>';
    pgbPaint('tpq');

    $all('[data-speak]', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () { vpSpeak(btn.getAttribute('data-speak')); });
    });
    if ($('#tpHintBtn')) $('#tpHintBtn').addEventListener('click', function () {
      $('#tpHint').hidden = false;
      this.remove();
    });
    if (tpDirection === 'zh2vi') vpSpeak(item.zh);

    // Ban dich dang go do cua dung cau nay
    var tpInput = $('#tpInput');
    if (tpSaved && tpSaved.draftPos === tpQuiz.pos && tpSaved.draft) tpInput.value = tpSaved.draft;
    tpInput.addEventListener('input', function () {
      rsDebounce(tpKey, function () {
        rsSet(tpKey, { total: total, pos: tpQuiz.pos, score: tpQuiz.score, results: pgbSnap('tpq'), draft: tpInput.value, draftPos: tpQuiz.pos });
      });
    });
    function tpSaveAnswered() {
      clearTimeout(rsTypeTimers[tpKey]);
      rsSet(tpKey, { total: total, pos: tpQuiz.pos + 1, score: tpQuiz.score, results: pgbSnap('tpq') });
    }

    $('#tpReveal').addEventListener('click', function () {
      var answerEl = $('#tpAnswer');
      answerEl.hidden = false;
      if (tpDirection === 'vi2zh') {
        answerEl.innerHTML =
          '<div class="tp-answer-zh hanzi">' + item.zh + ' <button type="button" class="vp-speak-btn" data-speak="' + item.zh.replace(/"/g, '&quot;') + '" aria-label="Nghe đọc">' + uiIcon('loa') + '</button></div>' +
          '<div class="tp-answer-py">' + item.py + '</div>';
        vpSpeak(item.zh);
      } else {
        answerEl.innerHTML = '<div class="tp-answer-vi">' + item.vi + '</div>';
      }
      // giai (tuy chon): phan tich cau ghep / tu kho, hien sau khi xem dap an
      if (item.giai) answerEl.insertAdjacentHTML('beforeend', '<div class="tp-answer-note">📝 ' + item.giai + '</div>');
      $all('[data-speak]', answerEl).forEach(function (btn) {
        btn.addEventListener('click', function () { vpSpeak(btn.getAttribute('data-speak')); });
      });
      $('#tpReveal').style.display = 'none';

      var selfCheck = document.createElement('div');
      selfCheck.className = 'tp-self-check';
      selfCheck.innerHTML =
        '<div class="tp-self-check-label">Bạn dịch đúng không?</div>' +
        '<button type="button" class="tp-self-btn tp-self-yes">✅ Mình dịch đúng</button>' +
        '<button type="button" class="tp-self-btn tp-self-no">❌ Mình dịch chưa đúng</button>';
      answerEl.appendChild(selfCheck);

      function goNext() {
        var nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'btn btn-primary tp-next-btn';
        nextBtn.textContent = (tpQuiz.pos + 1 < total) ? 'Câu tiếp theo →' : 'Hoàn thành';
        nextBtn.addEventListener('click', function () {
          tpQuiz.pos++;
          renderTranslateContent();
        });
        answerEl.appendChild(nextBtn);
      }

      $('.tp-self-yes', selfCheck).addEventListener('click', function () {
        tpQuiz.score++;
        pgbRecord('tpq', tpQuiz.pos, true);
        tpSaveAnswered();
        selfCheck.remove();
        goNext();
      });
      $('.tp-self-no', selfCheck).addEventListener('click', function () {
        pgbRecord('tpq', tpQuiz.pos, false);
        tpSaveAnswered();
        selfCheck.remove();
        goNext();
      });
    });
  }

  /* ---------------- Results (Ket qua cuoi bai) — tong hop diem THAT tu cac phan da lam ---------------- */

  // Moi phan hoc sinh co the lam, trong app LAN tren trang bai hoc day du.
  // sources: cac khoa diem trong hyv_lesson_scores cung la mot phan
  // ('game.x' = tro choi con trong Game on tap; 'page-x' = trang bai hoc day du).
  // Lam o nhieu noi thi lay ket qua tot nhat.
  var RESULT_SECTION_DEFS = [
    { key: 'warmup', label: 'Khởi động', emoji: '🎯', color: 'orange', sources: ['warmup', 'page-warmup'] },
    { key: 'vocab', label: 'Từ vựng', emoji: '📖', color: 'red', sources: ['vocab'] },
    { key: 'flash', label: 'Thẻ nhớ', emoji: '🃏', color: 'gold', sources: ['flash'] },
    { key: 'grammar', label: 'Ngữ pháp', emoji: '🎓', color: 'blue', sources: ['grammar'] },
    { key: 'dialog', label: 'Hội thoại · Shadowing', emoji: '🗣️', color: 'green', sources: ['dialog', 'page-dialog'] },
    { key: 'listen', label: 'Luyện nghe', emoji: '🎧', color: 'purple', sources: ['listen', 'page-listen'] },
    { key: 'match', label: 'Nối câu', emoji: '🔗', color: 'teal', sources: ['game.match', 'page-match'] },
    { key: 'fill', label: 'Điền từ', emoji: '✏️', color: 'indigo', sources: ['game.fill', 'page-fill'] },
    { key: 'sort', label: 'Sắp xếp câu', emoji: '🧩', color: 'orange', sources: ['game.sort', 'page-sort'] },
    { key: 'mc', label: 'Trắc nghiệm', emoji: '✅', color: 'blue', sources: ['game.mc', 'page-mc'] },
    { key: 'errfix', label: 'Sửa lỗi sai', emoji: '🔍', color: 'pink', sources: ['game.errfix', 'page-errorfix'] },
    { key: 'onxoay', label: 'Ôn bài cũ', emoji: '🔁', color: 'gold', sources: ['game.onxoay'] },
    { key: 'speak', label: 'Luyện nói', emoji: '🎤', color: 'green', sources: ['speak', 'page-speak'] },
    { key: 'translate', label: 'Luyện dịch', emoji: '🔄', color: 'teal', sources: ['translate'] },
    { key: 'workbook', label: 'Sách bài tập', emoji: '📘', color: 'indigo', sources: ['workbook', 'workbook-mocktest'] },
    { key: 'quick', label: 'Ôn nhanh', emoji: '⚡', color: 'gold', sources: ['quick'] },
    { key: 'final', label: 'Kiểm tra cuối bài', emoji: '🎓', color: 'red', sources: ['final'] }
  ];

  // Ket qua cua 1 phan tu cac nguon diem da luu: {scored, correct, total, pct} hoac {done} hoac null
  function resultForSection(scores, def) {
    var best = null;
    def.sources.forEach(function (src) {
      var raw = src.indexOf('game.') === 0 ? (scores.game || {})[src.slice(5)] : scores[src];
      if (!raw) return;
      var r = null;
      if (typeof raw.total === 'number' && raw.total > 0) {
        var correct = Math.max(0, Math.min(raw.total, Number(raw.correct) || 0));
        r = { def: def, scored: true, correct: correct, total: raw.total, pct: Math.round(correct / raw.total * 100) };
      } else if (raw.done) {
        r = { def: def, scored: false, done: true };
      }
      if (!r) return;
      // uu tien ket qua co diem, roi diem cao hon
      if (!best || (r.scored && (!best.scored || r.pct > best.pct))) best = r;
    });
    return best;
  }

  function showResultsPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = false;
    $('#leaderboard').hidden = true;
    $('#quickReviewPractice').hidden = true;
    $('#reviewPractice').hidden = true;

    renderResultsContent(lesson);
    if (lessonHasAnyProgress(lesson)) $('#rpContent').insertAdjacentHTML('afterbegin', candoDongHtml(lesson, levelId));
    $('#resultsPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function renderResultsContent(lesson) {
    var scores = getLessonScores(lesson);
    var wrap = $('#rpContent');

    var sectionResults = RESULT_SECTION_DEFS.map(function (def) {
      return resultForSection(scores, def);
    }).filter(Boolean);

    if (!sectionResults.length) {
      wrap.innerHTML = '<p style="color:var(--color-gray-500);">Em chưa làm phần nào của bài học này. Làm bất kỳ phần nào (Từ vựng, Hội thoại, Nối câu, Điền từ, Trắc nghiệm…) rồi quay lại đây xem kết quả nhé!</p>';
      return;
    }

    var overallSum = 0;
    sectionResults.forEach(function (s) { overallSum += s.scored ? s.pct : 100; });
    var overallPct = Math.round(overallSum / sectionResults.length);

    var message = overallPct >= 90 ? 'Xuất sắc! Em đã nắm chắc bài học này.' :
      overallPct >= 70 ? 'Khá tốt! Ôn thêm một chút nữa nhé.' :
      'Cần luyện tập thêm để nắm chắc bài học này.';
    var ringColor = overallPct >= 90 ? 'var(--color-green-600)' : overallPct >= 70 ? 'var(--color-gold-500)' : 'var(--color-red-600)';

    var circumference = 2 * Math.PI * 52;
    var offset = circumference * (1 - overallPct / 100);

    var rowsHtml = sectionResults.map(function (s) {
      if (s.scored) {
        return '<div class="rp-row">' +
          '<span class="rp-row-icon">' + uiIcon(s.def.key) + '</span>' +
          '<span class="rp-row-label">' + s.def.label + '</span>' +
          '<div class="rp-row-bar"><div class="rp-row-bar-fill is-' + s.def.color + '" style="width:' + s.pct + '%"></div></div>' +
          '<span class="rp-row-pct">' + s.pct + '%</span>' +
        '</div>';
      }
      return '<div class="rp-row">' +
        '<span class="rp-row-icon">' + uiIcon(s.def.key) + '</span>' +
        '<span class="rp-row-label">' + s.def.label + '</span>' +
        '<span class="rp-row-done">✓ Đã hoàn thành</span>' +
      '</div>';
    }).join('');

    var vocabResult = sectionResults.filter(function (s) { return s.def.key === 'vocab' && s.scored; })[0];
    var grammarResult = sectionResults.filter(function (s) { return s.def.key === 'grammar' && s.scored; })[0];
    var wordsToReview = vocabResult ? (vocabResult.total - vocabResult.correct) : null;
    var sentencesToReview = grammarResult ? (grammarResult.total - grammarResult.correct) : null;

    var statsHtml = '';
    if (wordsToReview !== null || sentencesToReview !== null) {
      statsHtml = '<div class="rp-stats">' +
        (wordsToReview !== null ? '<div class="rp-stat"><strong>' + wordsToReview + '</strong><span>Từ cần ôn lại</span></div>' : '') +
        (sentencesToReview !== null ? '<div class="rp-stat"><strong>' + sentencesToReview + '</strong><span>Câu cần ôn lại</span></div>' : '') +
      '</div>';
    }

    wrap.innerHTML =
      '<div class="rp-ring-card">' +
        '<svg viewBox="0 0 120 120" class="rp-ring">' +
          '<circle cx="60" cy="60" r="52" class="rp-ring-track"></circle>' +
          '<circle cx="60" cy="60" r="52" class="rp-ring-fill" style="stroke:' + ringColor + ';stroke-dasharray:' + circumference + ';stroke-dashoffset:' + offset + '"></circle>' +
        '</svg>' +
        '<div class="rp-ring-label">' + overallPct + '%</div>' +
        '<p class="rp-ring-msg">' + message + '</p>' +
      '</div>' +
      '<div class="rp-breakdown">' +
        '<h3>Chi tiết theo từng phần</h3>' +
        rowsHtml +
      '</div>' +
      statsHtml +
      '<button type="button" class="btn btn-primary rp-cta" id="rpGoReview">↻ Đi tới Ôn tập</button>';

    // Truoc day nut nay chi ve trang chu — nay mo thang phien On tap ngat quang;
    // chua du tu trong lich on thi on 10 tu cua bai nay va 2 bai truoc
    $('#rpGoReview').addEventListener('click', function () {
      if (srsStats().total >= 4) showSrsPractice();
      else showDailyReview(currentHubLevelId, lesson);
    });
  }

  /* ---------------- Leaderboard (real ranking across registered students) ---------------- */

  function showLeaderboard() {
    if (!fqChoRoi()) return;
    $('#home').hidden = true;
    $('#levelDetail').hidden = true;
    $('#lessonHub').hidden = true;
    $('#warmupPractice').hidden = true;
    $('#workbookPractice').hidden = true;
    $('#vocabPractice').hidden = true;
    $('#flashcardPractice').hidden = true;
    $('#grammarPractice').hidden = true;
    $('#dialoguePractice').hidden = true;
    $('#listenPractice').hidden = true;
    $('#speakPractice').hidden = true;
    $('#gamePractice').hidden = true;
    $('#translatePractice').hidden = true;
    $('#resultsPractice').hidden = true;
    $('#leaderboard').hidden = false;
    $('#quickReviewPractice').hidden = true;
    bindLeaderboardTabs();
    renderLeaderboardTab();
    $('#leaderboard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Hai bang: "Hoc tap" (tong cau dung khi hoc bai) va "Thi thu HSK"
  // (diem xep hang do may chu cham tu diem thi + thoi gian lam bai).
  var lbTab = 'study';
  var lbTabsBound = false;

  function bindLeaderboardTabs() {
    if (lbTabsBound) return;
    lbTabsBound = true;
    $all('[data-lb-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lbTab = btn.getAttribute('data-lb-tab');
        renderLeaderboardTab();
      });
    });
    $('#lbExamSelect').addEventListener('change', loadExamLeaderboard);
  }

  function renderLeaderboardTab() {
    $all('[data-lb-tab]').forEach(function (btn) {
      var on = btn.getAttribute('data-lb-tab') === lbTab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $('#lbExamBar').hidden = lbTab !== 'exam';
    if (lbTab === 'exam') {
      $('#lbTrail').textContent = 'Xếp hạng lượt thi đầu tiên của mỗi đề, theo điểm bài thi và thời gian làm bài.';
      loadExamLeaderboard();
      return;
    }
    if (lbTab === 'stars') {
      $('#lbTrail').textContent = 'Người chăm chỉ nhất: +1 sao mỗi câu trả lời đúng, +5 sao cho mỗi 5 phút học, +5 sao mỗi ngày mở web. Sao được cộng khi em đã đăng nhập.';
      loadStarLeaderboard();
      return;
    }
    $('#lbTrail').textContent = 'Xếp hạng thật giữa các học sinh đã đăng ký, theo tổng số câu trả lời đúng.';
    var content = $('#leaderboardContent');
    content.innerHTML = '<p style="color:var(--color-gray-500);">Đang tải bảng xếp hạng...</p>';
    fetch('/api/leaderboard')
      .then(function (r) { return r.json(); })
      .then(function (data) { if (lbTab === 'study') renderLeaderboard(data.leaderboard || []); })
      .catch(function () {
        content.innerHTML = '<p style="color:var(--color-gray-500);">Không tải được bảng xếp hạng, thử lại sau.</p>';
      });
  }

  function lbEsc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function lbFmtTime(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    var p = function (x) { return (x < 10 ? '0' : '') + x; };
    return (h ? h + ':' + p(m) : m) + ':' + p(s);
  }

  function loadExamLeaderboard() {
    var content = $('#leaderboardContent');
    var select = $('#lbExamSelect');
    var v = select.value;
    var url = '/api/exam/leaderboard?' + (v.indexOf('level:') === 0 ? 'level=' + encodeURIComponent(v.slice(6)) : 'exam=' + encodeURIComponent(v));
    var auth = readJSON(STORAGE_KEYS.auth, null);
    var headers = auth && auth.token ? { 'Authorization': 'Bearer ' + auth.token } : {};
    content.innerHTML = '<p style="color:var(--color-gray-500);">Đang tải bảng xếp hạng...</p>';
    fetch(url, { headers: headers })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        if (lbTab !== 'exam' || select.value !== v) return;
        // Bang tong hop HSK 2 tra ve danh sach de HSK 2: chen ngay sau dong "Tong hop HSK 2"
        if (!select.dataset.filled && v === 'level:hsk2' && data.exams) {
          select.dataset.filled = '1';
          data.exams.forEach(function (ex, i) {
            if (select.querySelector('option[value="' + ex.id + '"]')) return;
            var o = document.createElement('option');
            o.value = ex.id;
            o.textContent = ex.title;
            select.insertBefore(o, select.options[1 + i] || null);
          });
        }
        renderExamLeaderboard(data, !!(auth && auth.token));
      })
      .catch(function () {
        content.innerHTML = '<p style="color:var(--color-gray-500);">Không tải được bảng xếp hạng, thử lại sau.</p>';
      });
  }

  function examLbRowHtml(row, mode) {
    var info = mode === 'exam'
      ? '<span class="lb-level">' + row.score + '/' + row.maxScore + (row.pass ? ' · Đạt' : '') + '</span><span class="lb-streak lb-time">⏱ ' + lbFmtTime(row.usedSec) + '</span>'
      : '<span class="lb-level">' + row.exams + ' đề</span><span class="lb-streak lb-time">⏱ ' + lbFmtTime(row.usedSec) + '</span>';
    return '<div class="lb-row' + (row.isMe ? ' is-me' : '') + '">' +
      '<span class="lb-rank">' + medalFor(row.rank) + '</span>' +
      '<span class="lb-name">' + lbEsc(row.name) + (row.isMe ? ' <em>(em)</em>' : '') + '</span>' +
      info +
      '<span class="lb-score">' + row.rankPoints + ' điểm</span>' +
    '</div>';
  }

  function renderExamLeaderboard(data, loggedIn) {
    var content = $('#leaderboardContent');
    if (!data.rows.length) {
      content.innerHTML =
        '<div class="lb-empty">' +
          '<p>Chưa có ai trên bảng xếp hạng' + (data.mode === 'exam' ? ' của đề này' : ' thi thử') + '.</p>' +
          '<p style="color:var(--color-gray-500);font-size:0.9rem;">Đăng nhập rồi vào <a href="/exam/">Thi thử HSK</a> để trở thành người đầu tiên!</p>' +
        '</div>';
      return;
    }
    var html = '<div class="lb-list">' + data.rows.map(function (r) { return examLbRowHtml(r, data.mode); }).join('') + '</div>';
    if (data.me && !data.rows.some(function (r) { return r.isMe; })) {
      html += '<p class="lb-me-label">Vị trí của em</p><div class="lb-list">' + examLbRowHtml(data.me, data.mode) + '</div>';
    } else if (!data.me) {
      html += '<p class="lb-me-label">' + (loggedIn ? 'Em chưa có lượt thi nào được xếp hạng.' : 'Đăng nhập trước khi thi để có tên trên bảng xếp hạng.') + '</p>';
    }
    content.innerHTML = html;
  }

  function renderLeaderboard(rows) {
    var content = $('#leaderboardContent');
    var auth = readJSON(STORAGE_KEYS.auth, null);
    var myEmail = auth && auth.user ? auth.user.email : null;

    if (!rows.length) {
      content.innerHTML =
        '<div class="lb-empty">' +
          '<p>Chưa có ai trên bảng xếp hạng.</p>' +
          '<p style="color:var(--color-gray-500);font-size:0.9rem;">Đăng ký tài khoản và hoàn thành bài tập để trở thành người đầu tiên!</p>' +
        '</div>';
      return;
    }

    content.innerHTML =
      '<div class="lb-list">' +
      rows.map(function (row) {
        var isMe = myEmail && row.name && auth.user.name === row.name && auth.user.level === row.level;
        var pct = row.totalQuestions ? Math.round(row.totalCorrect / row.totalQuestions * 100) : 0;
        return '<div class="lb-row' + (isMe ? ' is-me' : '') + '">' +
          '<span class="lb-rank">' + medalFor(row.rank) + '</span>' +
          '<span class="lb-name">' + lbEsc(row.name) + (isMe ? ' <em>(em)</em>' : '') + '</span>' +
          '<span class="lb-level">' + (row.level || '').toUpperCase() + '</span>' +
          '<span class="lb-streak">🔥 ' + row.streak + '</span>' +
          '<span class="lb-score">' + row.totalCorrect + '/' + row.totalQuestions + ' (' + pct + '%)</span>' +
        '</div>';
      }).join('') +
      '</div>';
  }

  /* ---------------- Bang xep hang "Cham chi" (ngoi sao) ---------------- */

  // Dong "Tien bo nhat tuan" co them gain / thisWeek / lastWeek
  function starGainText(row) {
    return 'tuần này ' + Number(row.thisWeek || 0).toLocaleString('vi-VN') + ' · cùng kỳ tuần trước ' + Number(row.lastWeek || 0).toLocaleString('vi-VN');
  }

  function starLbRowHtml(row) {
    var gain = row.gain != null;
    return '<div class="lb-row' + (row.isMe ? ' is-me' : '') + '">' +
      '<span class="lb-rank">' + medalFor(row.rank) + '</span>' +
      '<span class="lb-name">' + lbEsc(row.name) + (row.isMe ? ' <em>(em)</em>' : '') + '</span>' +
      (row.rank === 1 ? '<span class="lb-level lb-crown">' + (gain ? '📈 Tiến bộ nhất' : '👑 Chăm chỉ nhất') + '</span>' : '<span class="lb-level">' + (row.level || '').toUpperCase() + '</span>') +
      '<span class="lb-today">' + (gain ? starGainText(row) : (row.today > 0 ? 'hôm nay +' + row.today : '')) + '</span>' +
      '<span class="lb-score lb-stars">⭐ ' + (gain ? '+' : '') + Number(row.total).toLocaleString('vi-VN') + '</span>' +
    '</div>';
  }

  // Pham vi bang xep hang: '' = de may chu tu chon (em da vao lop -> "Lop em"),
  // 'class' / 'school' = em da bam chon. Chi hien nut khi em co lop.
  var lbScope = '';
  try { lbScope = sessionStorage.getItem('hyv_lb_scope') || ''; } catch (e) { /* ignore */ }
  if (lbScope !== 'class' && lbScope !== 'school') lbScope = '';
  function lbScopeQuery() { return lbScope ? 'scope=' + lbScope : ''; }
  function lbScopeHtml(data) {
    if (!data || !data.myClass) return '';
    var sc = data.scope === 'class' ? 'class' : 'school';
    return '<div class="lb-scope" role="group" aria-label="Phạm vi xếp hạng">' +
      '<button type="button" class="lb-scope-btn' + (sc === 'class' ? ' is-on' : '') + '" data-lb-scope="class" aria-pressed="' + (sc === 'class') + '">🏫 Lớp em <small>' + lbEsc(data.myClass.name) + '</small></button>' +
      '<button type="button" class="lb-scope-btn' + (sc === 'school' ? ' is-on' : '') + '" data-lb-scope="school" aria-pressed="' + (sc === 'school') + '">🌏 Toàn trường</button>' +
    '</div>';
  }
  // Doi pham vi: ve lai ca 2 bang o trang chu (va bang sao dang mo, neu co)
  function bindLbScope(wrap) {
    $all('[data-lb-scope]', wrap).forEach(function (b) {
      b.addEventListener('click', function () {
        lbScope = b.getAttribute('data-lb-scope');
        try { sessionStorage.setItem('hyv_lb_scope', lbScope); } catch (e) { /* ignore */ }
        renderTodayLeaderboard();
        renderStarLeaderboard();
        if (lbTab === 'stars' && $('#leaderboard') && !$('#leaderboard').hidden) loadStarLeaderboard();
      });
    });
  }

  // Bang sao: "Tuan nay" (mac dinh — ai cung co co hoi moi tuan), "Tien bo nhat tuan"
  // hoac "Tu truoc toi nay"
  var starPeriod = 'week';
  try { starPeriod = sessionStorage.getItem('hyv_star_period') || 'week'; } catch (e) { /* ignore */ }
  if (['week', 'improve', 'all'].indexOf(starPeriod) === -1) starPeriod = 'week';
  function starPeriodHtml(data) {
    var reset = '';
    if (starPeriod !== 'all' && data && data.resetInSec != null) {
      var d = Math.floor(data.resetInSec / 86400), h = Math.floor(data.resetInSec % 86400 / 3600);
      reset = '<span class="sp-reset">Làm mới sau ' + (d ? d + ' ngày ' : '') + h + ' giờ</span>';
    }
    function b(v, label) {
      return '<button type="button" class="sp-btn' + (starPeriod === v ? ' is-on' : '') + '" data-star-period="' + v + '" aria-pressed="' + (starPeriod === v) + '">' + label + '</button>';
    }
    return lbScopeHtml(data) + '<div class="star-period" role="group" aria-label="Khoảng thời gian">' +
      b('week', '📅 Tuần này') + b('improve', '📈 Tiến bộ nhất tuần') + b('all', '🏆 Từ trước tới nay') +
      reset + '</div>' +
      (starPeriod === 'improve' ? '<p class="sp-note">Xếp theo số sao <b>tăng thêm</b> so với cùng thời điểm tuần trước. Cần ít nhất ' +
        ((data && data.minStars) || 30) + ' sao trong tuần này để vào bảng.</p>' : '');
  }
  function bindStarPeriod(wrap, rerender) {
    $all('[data-star-period]', wrap).forEach(function (b) {
      b.addEventListener('click', function () {
        starPeriod = b.getAttribute('data-star-period');
        try { sessionStorage.setItem('hyv_star_period', starPeriod); } catch (e) { /* ignore */ }
        rerender();
      });
    });
    bindLbScope(wrap);
  }
  function starLbUrl() { return '/api/leaderboard/stars?period=' + starPeriod + (lbScope ? '&' + lbScopeQuery() : ''); }
  function starEmptyText(data) {
    if (starPeriod === 'improve') return 'Tuần này chưa ai đủ điều kiện vào bảng tiến bộ (ít nhất ' + ((data && data.minStars) || 30) + ' sao và nhiều hơn cùng kỳ tuần trước).';
    var lop = data && data.scope === 'class' ? ' trong lớp' : '';
    return starPeriod === 'week' ? 'Tuần này chưa ai' + lop + ' tích được sao.' : 'Chưa có ai' + lop + ' tích được ngôi sao nào.';
  }
  function starNoMeText(data, loggedIn) {
    if (!loggedIn) return '';
    if (starPeriod === 'improve') return 'Em chưa có tên trên bảng tiến bộ — tích đủ ' + ((data && data.minStars) || 30) + ' sao tuần này và vượt cùng kỳ tuần trước nhé!';
    return 'Em chưa có ngôi sao nào' + (starPeriod === 'week' ? ' tuần này' : '') + ' — học 5 phút là có ngay!';
  }

  function loadStarLeaderboard() {
    var content = $('#leaderboardContent');
    var auth = readJSON(STORAGE_KEYS.auth, null);
    var headers = auth && auth.token ? { 'Authorization': 'Bearer ' + auth.token } : {};
    content.innerHTML = '<p style="color:var(--color-gray-500);">Đang tải bảng xếp hạng...</p>';
    fetch(starLbUrl(), { headers: headers })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        if (lbTab !== 'stars') return;
        if (!data.rows.length) {
          content.innerHTML = starPeriodHtml(data) +
            '<div class="lb-empty">' +
              '<p>' + starEmptyText(data) + '</p>' +
              '<p style="color:var(--color-gray-500);font-size:0.9rem;">' + (auth && auth.token ? 'Học 5 phút là có ngay 5 sao!' : 'Đăng nhập rồi học 5 phút để trở thành người chăm chỉ đầu tiên!') + '</p>' +
            '</div>';
          bindStarPeriod(content, loadStarLeaderboard);
          return;
        }
        var html = starPeriodHtml(data) + '<div class="lb-list">' + data.rows.map(starLbRowHtml).join('') + '</div>';
        if (data.me && !data.rows.some(function (r) { return r.isMe; })) {
          html += '<p class="lb-me-label">Vị trí của em</p><div class="lb-list">' + starLbRowHtml(data.me) + '</div>';
        } else if (!data.me) {
          html += '<p class="lb-me-label">' + (auth && auth.token ? starNoMeText(data, true) : 'Đăng nhập để bắt đầu tích sao và có tên trên bảng.') + '</p>';
        }
        content.innerHTML = html;
        bindStarPeriod(content, loadStarLeaderboard);
      })
      .catch(function () {
        content.innerHTML = '<p style="color:var(--color-gray-500);">Không tải được bảng xếp hạng, thử lại sau.</p>';
      });
  }

  // Dong "sao cham chi" trong the chuoi ngay hoc: so sao do widgets.js (chay
  // tren moi trang) phat qua su kien hw:stars; o day chi hien thi.
  function initStarRow() {
    var row = $('#starRow');
    if (!row) return;
    var totalEl = $('#starTotal'), hintEl = $('#starHint');
    var loggedIn = false;
    window.addEventListener('hw:stars', function (e) {
      var d = e.detail || {};
      loggedIn = !!d.loggedIn;
      if (!loggedIn) {
        totalEl.textContent = 'Tích sao chăm chỉ';
        hintEl.textContent = 'Đăng nhập để bắt đầu tích sao';
        return;
      }
      if (!d.ready) { totalEl.textContent = '…'; hintEl.textContent = 'Đang tải số sao'; return; }
      totalEl.textContent = Number(d.total).toLocaleString('vi-VN') + ' sao';
      var m = Math.floor(d.secToNext / 60), s = d.secToNext % 60;
      hintEl.textContent = d.capped ? 'Hôm nay đã đạt mức tối đa, mai học tiếp nhé!'
        : 'Còn ' + m + ':' + (s < 10 ? '0' : '') + s + ' học nữa là +' + d.perBlock + ' sao';
    });
    row.addEventListener('click', function () {
      if (!loggedIn) { location.hash = '#dang-nhap'; return; }
      lbTab = 'stars';
      showLeaderboard();
    });
    // Link ⭐ o goc man hinh cac trang bai hoc dan ve day
    function openStarsFromHash() {
      if (location.hash !== '#xep-hang-sao') return;
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
      lbTab = 'stars';
      showLeaderboard();
    }
    openStarsFromHash();
    window.addEventListener('hashchange', openStarsFromHash);
    initSaoModal();
  }

  // Hop "Sao de lam gi?": giai thich cach nhan sao va sao dung vao dau (mo tu dong sao, hoac /#sao)
  function initSaoModal() {
    var hop = $('#saoModal'), nut = $('#saoHoi');
    if (!hop) return;
    var truoc = null;
    function mo() {
      truoc = document.activeElement;
      hop.classList.add('is-open');
      setTimeout(function () { $('#saoModalClose').focus(); }, 30);
    }
    function dong() {
      hop.classList.remove('is-open');
      if (truoc && truoc.focus) truoc.focus();
    }
    if (nut) nut.addEventListener('click', mo);
    $('#saoModalClose').addEventListener('click', dong);
    hop.addEventListener('click', function (e) { if (e.target === hop) dong(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hop.classList.contains('is-open')) dong(); });
    $('#saoXemBxh').addEventListener('click', function () { dong(); lbTab = 'stars'; showLeaderboard(); });
    function tuHash() {
      if (location.hash !== '#sao') return;
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
      mo();
    }
    tuHash();
    window.addEventListener('hashchange', tuHash);
  }

  /* ---------------- Bang xep hang "hom nay" tren trang chu ---------------- */

  function medalFor(rank) {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '#' + rank;
  }

  // ---------------- Bang vang hom nay (trang chu) ----------------
  // Vinh danh top 5 hoc sinh tra loi dung nhieu cau nhat trong ngay (gio VN).
  // Diem do may chu cong: cau dung khi hoc bai + cau dung o luot thi thu dau.
  var hbTimer = null;

  var HB_ICONS = {
    crown: '<svg class="hb-crown" viewBox="0 0 48 32" aria-hidden="true"><path d="M4 26 1 7l12 9L24 2l11 14 12-9-3 19z" fill="currentColor"/><rect x="4" y="27" width="40" height="4" rx="2" fill="currentColor"/><circle cx="24" cy="17" r="3" fill="#7d2616"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 5c3-1.2 6.5-1.2 10 1 3.5-2.2 7-2.2 10-1v14c-3-1.2-6.5-1.2-10 1-3.5-2.2-7-2.2-10-1zM12 6v14" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-1 2-2 3-4 4 0-2 0-4-1-6-3 3-5 7-5 12 0 4 3 7 7 7z" fill="currentColor"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21l1.4-7L2 9.3l7-.8z" fill="currentColor"/></svg>'
  };

  function hbInitial(name) {
    var parts = String(name || '').trim().split(/\s+/);
    var w = parts[parts.length - 1] || '?';
    return w.charAt(0).toUpperCase();
  }

  function hbMetaHtml(row) {
    if (row.gain != null) {
      return '<span title="Điểm cùng kỳ tuần trước → tuần này">' + row.lastWeek + ' → ' + row.thisWeek + '</span>';
    }
    return '<span title="Câu đúng khi học bài">' + HB_ICONS.book + row.lessonCorrect + '</span>' +
      '<span title="Câu đúng khi thi thử">' + HB_ICONS.pen + row.examCorrect + '</span>' +
      (row.streak > 0 ? '<span title="Chuỗi ngày học">' + HB_ICONS.flame + row.streak + '</span>' : '');
  }

  function hbPodiumItem(row, rank) {
    var delay = rank === 1 ? '0.25s' : (rank === 2 ? '0.1s' : '0.4s');
    if (!row) {
      return '<li class="hb-seat hb-p' + rank + ' is-empty" style="--d:' + delay + '">' +
        '<div class="hb-person"><div class="hb-avatar"><span>?</span></div>' +
        '<div class="hb-name">Còn trống</div><div class="hb-points"><b>–</b></div></div>' +
        '<div class="hb-step"><span>' + rank + '</span></div></li>';
    }
    return '<li class="hb-seat hb-p' + rank + (row.isMe ? ' is-me' : '') + '" style="--d:' + delay + '">' +
      '<div class="hb-person">' +
        (rank === 1 ? HB_ICONS.crown : '') +
        '<div class="hb-avatar"><span>' + lbEsc(hbInitial(row.name)) + '</span></div>' +
        '<div class="hb-name" title="' + lbEsc(row.name) + '">' + lbEsc(row.name) + '</div>' +
        (row.isMe ? '<span class="hb-me">Em</span>' : '') +
        '<div class="hb-points"><b>' + (row.gain != null ? '+' : '') + row.points + '</b><span>điểm</span></div>' +
        '<div class="hb-meta">' + hbMetaHtml(row) + '</div>' +
      '</div>' +
      '<div class="hb-step" aria-hidden="true"><span>' + rank + '</span></div>' +
    '</li>';
  }

  function hbFootHtml(data, loggedIn) {
    var per = data.period || 'day';
    var improve = per === 'improve';
    var khi = per === 'day' ? 'hôm nay' : 'tuần này';
    var rule = '<p class="hb-rule">' + (improve
      ? 'Xếp theo số điểm <b>tăng thêm</b> so với cùng số ngày của tuần trước. Cần ít nhất ' + (data.minPoints || 20) + ' điểm trong tuần này để vào bảng. Bảng làm mới mỗi thứ Hai.'
      : per === 'week'
        ? 'Điểm = số câu đúng khi học bài + khi thi thử (lượt đầu) từ thứ Hai tới nay. Bảng làm mới mỗi thứ Hai.'
        : 'Điểm = số câu đúng khi học bài + khi thi thử (lượt đầu) trong ngày. Bảng làm mới lúc 0:00.') + '</p>';
    var msg, btn;
    if (data.me && data.me.rank <= 5) {
      msg = HB_ICONS.star + '<span>Tuyệt vời! Em đang đứng <b>hạng ' + data.me.rank + '</b> trên ' +
        (improve ? 'bảng tiến bộ tuần này' : 'bảng vàng ' + khi) + '.</span>';
      btn = '<button type="button" class="hb-cta" data-hb-study>Giữ vững phong độ</button>';
    } else if (data.me) {
      msg = '<span>Em đang <b>hạng ' + data.me.rank + '</b> với ' + (improve ? '+' : '') + data.me.points + ' điểm' +
        (data.toTop5 ? ' · còn <b>' + data.toTop5 + ' câu đúng</b> nữa để vào Top 5' : '') + '.</span>';
      btn = '<button type="button" class="hb-cta" data-hb-study>Học tiếp</button>';
    } else if (loggedIn) {
      msg = improve
        ? '<span>Em chưa có tên trên bảng tiến bộ. Đạt ít nhất ' + (data.minPoints || 20) + ' điểm tuần này và vượt cùng kỳ tuần trước nhé!</span>'
        : '<span>' + (per === 'day' ? 'Hôm nay' : 'Tuần này') + ' em chưa có điểm. Làm bài tập hoặc thi thử để ghi danh lên bảng vàng.</span>';
      btn = '<button type="button" class="hb-cta" data-hb-study>Học ngay</button>';
    } else {
      msg = '<span>Đăng nhập để tên em được ghi lên bảng vàng mỗi ngày.</span>';
      btn = '<button type="button" class="hb-cta" data-hb-login>Đăng nhập</button>';
    }
    return '<div class="hb-foot"><div class="hb-foot-msg">' + msg + '</div>' + btn + '</div>' + rule;
  }

  function hbStartCountdown(seconds) {
    var el = $('#hbCountdown');
    if (!el) return;
    clearInterval(hbTimer);
    var end = Date.now() + seconds * 1000;
    var pad = function (x) { return (x < 10 ? '0' : '') + x; };
    var tick = function () {
      var left = Math.max(0, Math.round((end - Date.now()) / 1000));
      var ngay = Math.floor(left / 86400); // bang tuan: con vai ngay moi lam moi
      el.textContent = (ngay ? ngay + ' ngày ' : '') + pad(Math.floor(left % 86400 / 3600)) + ':' + pad(Math.floor(left % 3600 / 60)) + ':' + pad(left % 60);
      if (left === 0) { clearInterval(hbTimer); setTimeout(renderTodayLeaderboard, 1500); }
    };
    tick();
    hbTimer = setInterval(tick, 1000);
  }

  // Bang vang: 'day' (hom nay) | 'week' (tuan nay) | 'improve' (tien bo nhat tuan).
  // '' = de may chu tu chon: em da vao lop -> "Lop em" + tuan nay, chua co lop -> hom nay.
  var hbPeriod = '';
  try { hbPeriod = sessionStorage.getItem('hyv_hb_period') || ''; } catch (e) { /* ignore */ }
  if (['day', 'week', 'improve'].indexOf(hbPeriod) === -1) hbPeriod = '';

  function hbPeriodHtml(data) {
    var per = data.period || 'day';
    function b(v, label) {
      return '<button type="button" class="sp-btn' + (per === v ? ' is-on' : '') + '" data-hb-period="' + v + '" aria-pressed="' + (per === v) + '">' + label + '</button>';
    }
    return lbScopeHtml(data) + '<div class="star-period hb-period" role="group" aria-label="Khoảng thời gian">' +
      b('day', '☀️ Hôm nay') + b('week', '📅 Tuần này') + b('improve', '📈 Tiến bộ nhất tuần') + '</div>';
  }

  function dmy(key) {
    var parts = String(key || '').split('-');
    return parts.length === 3 ? parts[2] + '/' + parts[1] : '';
  }

  function renderTodayLeaderboard() {
    var content = $('#todayLbContent');
    if (!content) return;
    var auth = readJSON(STORAGE_KEYS.auth, null);
    var loggedIn = !!(auth && auth.token);
    var q = [];
    if (hbPeriod) q.push('period=' + hbPeriod);
    if (lbScope) q.push(lbScopeQuery());
    fetch('/api/leaderboard/today' + (q.length ? '?' + q.join('&') : ''), { headers: loggedIn ? { 'Authorization': 'Bearer ' + auth.token } : {} })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        var top = data.top || [];
        var per = data.period || 'day';
        var lop = data.scope === 'class' && data.myClass ? ' trong lớp ' + data.myClass.name : '';
        var title = $('#hbTitle');
        if (title) title.textContent = per === 'improve' ? 'Tiến bộ nhất tuần' : per === 'week' ? 'Bảng vàng tuần này' : 'Bảng vàng hôm nay';
        var sub = $('#hbSub');
        if (sub) {
          if (per === 'day') {
            var dateTxt = dmy(data.date);
            sub.textContent = (dateTxt ? 'Ngày ' + dateTxt + ' · ' : '') +
              (top.length ? data.count + ' học sinh' + lop + ' đã ghi điểm hôm nay' : 'Chưa ai' + lop + ' ghi điểm hôm nay, vị trí số 1 đang chờ em');
          } else if (per === 'week') {
            sub.textContent = 'Tuần từ thứ Hai ' + dmy(data.week) + ' · ' +
              (top.length ? data.count + ' học sinh' + lop + ' đã ghi điểm tuần này' : 'Chưa ai' + lop + ' ghi điểm tuần này, vị trí số 1 đang chờ em');
          } else {
            sub.textContent = 'So với cùng kỳ tuần trước · ' +
              (top.length ? data.count + ' học sinh' + lop + ' đang tiến bộ' : 'Chưa ai' + lop + ' đủ điều kiện — học đều để giành vị trí đầu tiên');
          }
        }
        // bang trong: khong ve buc 3 hang rong (chiem gan 1 man hinh dien thoai) — dong phu de + loi moi o chan bang da du
        var podium = top.length
          ? '<ol class="hb-podium" aria-label="Top 3">' + hbPodiumItem(top[0], 1) + hbPodiumItem(top[1], 2) + hbPodiumItem(top[2], 3) + '</ol>'
          : '';
        var rest = top.length > 3
          ? '<ol class="hb-rest" start="4" aria-label="Hạng 4 và 5">' + top.slice(3).map(function (row) {
              return '<li class="hb-row' + (row.isMe ? ' is-me' : '') + '">' +
                '<span class="hb-row-rank">' + row.rank + '</span>' +
                '<span class="hb-avatar sm"><span>' + lbEsc(hbInitial(row.name)) + '</span></span>' +
                '<span class="hb-row-name">' + lbEsc(row.name) + (row.isMe ? ' <span class="hb-me">Em</span>' : '') + '</span>' +
                '<span class="hb-meta">' + hbMetaHtml(row) + '</span>' +
                '<span class="hb-row-pts"><b>' + (row.gain != null ? '+' : '') + row.points + '</b> điểm</span>' +
              '</li>';
            }).join('') + '</ol>'
          : '';
        content.innerHTML = hbPeriodHtml(data) + podium + rest + hbFootHtml(data, loggedIn);
        $all('[data-hb-period]', content).forEach(function (b) {
          b.addEventListener('click', function () {
            hbPeriod = b.getAttribute('data-hb-period');
            try { sessionStorage.setItem('hyv_hb_period', hbPeriod); } catch (e) { /* ignore */ }
            renderTodayLeaderboard();
          });
        });
        bindLbScope(content);
        var studyBtn = content.querySelector('[data-hb-study]');
        if (studyBtn) studyBtn.addEventListener('click', function () { var b = $('#ctaStreak'); if (b) b.click(); });
        var loginBtn = content.querySelector('[data-hb-login]');
        if (loginBtn) loginBtn.addEventListener('click', function () { var b = $('#authBannerLogin') || $('#sidebarUserBtn'); if (b) b.click(); });
        hbStartCountdown(data.resetInSec || 0);
      })
      .catch(function () {
        content.innerHTML = '<p class="hb-loading">Không tải được bảng vàng. <button type="button" class="hb-retry" id="hbRetry">Thử lại</button></p>';
        var b = $('#hbRetry');
        if (b) b.addEventListener('click', renderTodayLeaderboard);
      });
  }

  /* ---------------- Bang sao cham chi (trang chu) ---------------- */
  // Top 10 hoc sinh nhieu sao nhat (tong tu truoc toi nay). Tai lai khi minh
  // vua duoc cong sao (widgets.js phat hw:stars) de thay thu hang doi ngay.

  var sbLastTotal = null;
  var sbTimer = null;

  function sbRowHtml(row) {
    var gain = row.gain != null;
    return '<li class="sb-row' + (row.isMe ? ' is-me' : '') + (row.rank <= 3 ? ' is-top' + row.rank : '') + '">' +
      '<span class="sb-rank">' + (row.rank <= 3 ? ['🥇', '🥈', '🥉'][row.rank - 1] : row.rank) + '</span>' +
      '<span class="sb-avatar" aria-hidden="true">' + lbEsc(hbInitial(row.name)) + '</span>' +
      '<span class="sb-name">' + lbEsc(row.name) + (row.isMe ? ' <span class="sb-me">Em</span>' : '') +
        (row.rank === 1 ? '<span class="sb-crown">' + (gain ? '📈 Tiến bộ nhất' : '👑 Chăm chỉ nhất') + '</span>' : '') + '</span>' +
      '<span class="sb-today">' + (gain ? starGainText(row) : (row.today > 0 ? 'hôm nay +' + row.today : '')) + '</span>' +
      '<span class="sb-total"><b>' + (gain ? '+' : '') + Number(row.total).toLocaleString('vi-VN') + '</b> ⭐</span>' +
    '</li>';
  }

  function renderStarLeaderboard() {
    var content = $('#starLbContent');
    if (!content) return;
    var auth = readJSON(STORAGE_KEYS.auth, null);
    var loggedIn = !!(auth && auth.token);
    fetch(starLbUrl(), { headers: loggedIn ? { 'Authorization': 'Bearer ' + auth.token } : {} })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        var rows = (data.rows || []).slice(0, 10);
        if (!rows.length) {
          content.innerHTML = starPeriodHtml(data) + '<div class="sb-empty"><p>' + starEmptyText(data) + '</p><p>' +
            (loggedIn ? 'Học 5 phút là em có ngay 5 sao và đứng đầu bảng!' : 'Đăng nhập rồi học 5 phút để trở thành người chăm chỉ đầu tiên!') + '</p></div>';
          bindStarPeriod(content, renderStarLeaderboard);
          return;
        }
        var html = starPeriodHtml(data) + '<ol class="sb-list">' + rows.map(sbRowHtml).join('') + '</ol>';
        if (data.me && data.me.rank > 10) {
          html += '<p class="sb-me-label">Vị trí của em</p><ol class="sb-list">' + sbRowHtml(data.me) + '</ol>';
        } else if (!data.me) {
          html += '<p class="sb-foot">' + (loggedIn ? starNoMeText(data, true) : '<button type="button" class="sb-login" data-sb-login>Đăng nhập</button> để tích sao và có tên trên bảng.') + '</p>';
        }
        content.innerHTML = html;
        bindStarPeriod(content, renderStarLeaderboard);
        var loginBtn = content.querySelector('[data-sb-login]');
        if (loginBtn) loginBtn.addEventListener('click', function () { var b = $('#authBannerLogin') || $('#sidebarUserBtn'); if (b) b.click(); });
      })
      .catch(function () {
        content.innerHTML = '<p class="sb-loading">Không tải được bảng sao. <button type="button" class="sb-login" id="sbRetry">Thử lại</button></p>';
        var b = $('#sbRetry');
        if (b) b.addEventListener('click', renderStarLeaderboard);
      });
  }

  function initStarLeaderboard() {
    if (!$('#starLbCard')) return;
    renderStarLeaderboard();
    $('#sbAll').addEventListener('click', function () { lbTab = 'stars'; showLeaderboard(); });
    window.addEventListener('hw:stars', function (e) {
      var d = e.detail || {};
      if (!d.ready) return;
      if (sbLastTotal !== null && d.total !== sbLastTotal && !$('#home').hidden) renderStarLeaderboard();
      sbLastTotal = d.total;
    });
    // Nguoi khac cung dang tich sao: lam moi moi 2 phut khi dang xem trang chu
    sbTimer = setInterval(function () {
      if (!document.hidden && !$('#home').hidden) renderStarLeaderboard();
    }, 120000);
  }

  /* ---------------- Streak (based on real lesson visits recorded in localStorage) ---------------- */

  var WEEKDAY_LABELS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

  function currentWeekDates() {
    var today = new Date();
    var day = today.getDay(); // 0 = Sunday
    var mondayOffset = day === 0 ? -6 : 1 - day;
    var monday = new Date(today);
    monday.setDate(today.getDate() + mondayOffset);
    var out = [];
    for (var i = 0; i < 7; i++) {
      var d = new Date(monday);
      d.setDate(monday.getDate() + i);
      out.push(d);
    }
    return out;
  }

  /* Chuoi ngay hoc co "ngay nghi phep" (QUY_TAC_NGHI_PHEP): moi tuan thu Hai - Chu nhat
     duoc bo 1 ngay ma chuoi van giu, neu tuan do HOAC tuan truoc co tu 5 ngay hoc. Hai ngay
     nghi lien nhau thi chuoi ve 0. Ngay nghi phep giu chuoi nhung KHONG cong them vao so ngay.
     Dung chung cho the chuoi, o thong ke, huy hieu va so "streak" gui len may chu. */
  var NGHI_PHEP_CAN = 5;
  function ngayLui(d, n) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - n);
    return x;
  }
  function ngayTuKhoa(k) {
    var p = String(k).split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function thuHaiCua(d) { var w = d.getDay(); return ngayLui(d, w === 0 ? 6 : w - 1); }
  function soNgayHocTuan(set, thuHai) {
    var n = 0;
    for (var i = 0; i < 7; i++) if (set[dateKey(ngayLui(thuHai, -i))]) n++;
    return n;
  }
  function duocNghiPhep(set, d) {
    var t2 = thuHaiCua(d);
    return soNgayHocTuan(set, t2) >= NGHI_PHEP_CAN || soNgayHocTuan(set, ngayLui(t2, 7)) >= NGHI_PHEP_CAN;
  }
  // Di lui tu ngay "den": dem ngay hoc, ngay nghi le (1 ngay, truoc no la ngay hoc) thi
  // dung ngay nghi phep cua tuan do neu con va du dieu kien; khong thi dung.
  // phu = ngay da dung the giu chuoi / da sua chuoi (GIU_CHUOI): giu chuoi, khong cong ngay.
  function chuoiKetThucTai(set, den, phu) {
    var streak = 0, nghi = {}, giu = {}, tuanDaDung = {};
    phu = phu || {};
    var cur = ngayLui(den, 0);
    for (var gioiHan = 0; gioiHan < 4000; gioiHan++) {
      var k = dateKey(cur);
      if (set[k]) { streak++; cur = ngayLui(cur, 1); continue; }
      if (phu[k]) { giu[k] = phu[k]; cur = ngayLui(cur, 1); continue; }
      var truoc = ngayLui(cur, 1), tuan = dateKey(thuHaiCua(cur));
      if (!set[dateKey(truoc)] || tuanDaDung[tuan] || !duocNghiPhep(set, cur)) break;
      tuanDaDung[tuan] = true;
      nghi[k] = true;
      cur = truoc;
    }
    return { streak: streak, nghi: nghi, giu: streak > 0 ? giu : {} };
  }
  function boNgayHoc(studyDays) {
    var set = {};
    (studyDays || []).forEach(function (d) { if (typeof d === 'string' && d.length === 10) set[d] = true; });
    return set;
  }
  // Chuoi hien tai: hom nay chua hoc thi chua tinh la nghi (con ca ngay de hoc), tinh tu hom qua
  function thongTinChuoi(studyDays) {
    var set = boNgayHoc(studyDays), phu = phuCua(docGiu());
    var homNay = new Date();
    var hocHomNay = !!set[dateKey(homNay)];
    var r = chuoiKetThucTai(set, hocHomNay ? homNay : ngayLui(homNay, 1), phu);
    r.set = set;
    r.phu = phu;
    r.hocHomNay = hocHomNay;
    return r;
  }
  function computeStreak(studyDays) { return thongTinChuoi(studyDays).streak; }

  // Ky luc chuoi tu truoc toi nay (cung quy tac): xet moi "cuoi doan" ngay hoc lien nhau
  var kyLucChuoiNho = { khoa: '', gt: 0 };
  function chuoiDaiNhat(studyDays) {
    var set = boNgayHoc(studyDays), phu = phuCua(docGiu());
    var ds = Object.keys(set).sort();
    var khoa = ds.length + '|' + (ds[ds.length - 1] || '') + '|' + dateKey(new Date()) + '|' + Object.keys(phu).length;
    if (kyLucChuoiNho.khoa === khoa) return kyLucChuoiNho.gt;
    var best = 0;
    ds.forEach(function (k) {
      var d = ngayTuKhoa(k), sau = dateKey(ngayLui(d, -1));
      if (set[sau]) return; // chua phai ngay cuoi cua doan (qua ngay giu chuoi thi tinh lai tu doan sau, lay so lon nhat)
      var n = chuoiKetThucTai(set, d, phu).streak;
      if (n > best) best = n;
    });
    best = Math.max(best, thongTinChuoi(studyDays).streak);
    kyLucChuoiNho = { khoa: khoa, gt: best };
    return best;
  }

  function gioVietNam() { return new Date(Date.now() + 7 * 3600000).getUTCHours(); }

  var STREAK_MILESTONES = [3, 7, 14, 30, 60, 100, 200, 365];

  // Hop phu duoi cac cham tuan (tao 1 lan, khong sua index.html)
  function hopChuoi(id, cls) {
    var el = document.getElementById(id);
    if (el) return el;
    var badge = $('#streakBadge');
    if (!badge) return null;
    el = document.createElement('div');
    el.id = id;
    el.className = cls;
    var sau = id === 'streakNote' ? badge : (document.getElementById('streakNote') || badge);
    sau.parentNode.insertBefore(el, sau.nextSibling);
    return el;
  }

  function renderStreak() {
    xetGiuChuoi();          // the giu chuoi tu giu ngay vua lo (neu can)
    xetSuaChuoi(false);     // du 2 viec hom nay (vd lam o trang bai hoc rieng) -> giu lai hom qua
    var studyDays = readJSON(STORAGE_KEYS.studyDays, []);
    var info = thongTinChuoi(studyDays);
    var streak = info.streak;
    var giuSt = docGiu();
    $('#streakCount').textContent = streak + ' ngày';

    var todayKey = dateKey(new Date());
    var days = currentWeekDates();
    var wrap = $('#streakDays');
    wrap.innerHTML = '';
    wrap.title = QUY_TAC_NGHI_PHEP;
    var nghiTuanNay = null;
    days.forEach(function (d, i) {
      var key = dateKey(d);
      var isDone = !!info.set[key];
      var isToday = key === todayKey;
      var isNghi = !!info.nghi[key];
      if (isNghi) nghiTuanNay = WEEKDAY_LABELS[i];
      // ngay dung the giu chuoi / da sua chuoi: cung cham bang (chuoi van giu), loi chu rieng
      var giuLa = !isDone && !isNghi ? info.giu[key] : '';
      var nhanGiu = isNghi ? 'ngày nghỉ phép' : giuLa === 'the' ? 'thẻ giữ chuỗi đã giữ ngày này' : giuLa === 'sua' ? 'đã sửa chuỗi' : '';
      var el = document.createElement('div');
      el.className = 'dash-streak-day';
      el.innerHTML =
        '<span>' + WEEKDAY_LABELS[i] + '</span>' +
        '<span class="dash-streak-dot' + (isDone ? ' is-done' : '') + (nhanGiu ? ' is-frozen' : '') + (giuLa === 'sua' ? ' is-repaired' : '') + (isToday ? ' is-today' : '') + '"' +
          (nhanGiu ? ' title="' + nhanGiu.charAt(0).toUpperCase() + nhanGiu.slice(1) + ' — chuỗi vẫn được giữ" role="img" aria-label="' + WEEKDAY_LABELS[i] + ': ' + nhanGiu + ', chuỗi vẫn được giữ"' : '') +
        '></span>';
      wrap.appendChild(el);
    });

    // Moc chuoi: tinh theo KY LUC (da dat thi giu, chuoi dut van con)
    var best = chuoiDaiNhat(studyDays);
    var reached = null;
    var next = null;
    STREAK_MILESTONES.forEach(function (m) {
      if (best >= m) reached = m;
      if (next === null && best < m) next = m;
    });
    var badgeEl = $('#streakBadge');
    var conLai = next ? next - streak : 0;
    var html = '';
    if (reached) html += '<span class="streak-badge-pill">🏅 Đã đạt mốc ' + reached + ' ngày</span>';
    if (best > streak && best >= 2) html += '<span class="streak-badge-next">🏆 Kỷ lục của em: ' + best + ' ngày liên tiếp' + (streak === 0 && !info.hocHomNay ? ' — hôm nay học 1 bước là bắt đầu chuỗi mới' : '') + '</span>';
    if (next && streak > 0) html += '<span class="streak-badge-next">Còn ' + conLai + ' ngày nữa để đạt mốc ' + next + ' ngày</span>';
    else if (next && !reached) html += '<span class="streak-badge-next">Học ' + next + ' ngày liên tiếp để đạt mốc đầu tiên!</span>';
    badgeEl.innerHTML = html;

    // Ngay nghi phep tuan nay + the giu chuoi + cach tinh chuoi
    var note = hopChuoi('streakNote', 'streak-note');
    var sua = !info.hocHomNay || viecHomNay(giuSt) < 2 ? coTheSuaChuoi(info.set, info.phu) : null;
    if (note) {
      var trongTuan = soNgayHocTuan(info.set, thuHaiCua(new Date()));
      var dongNghi = nghiTuanNay
        ? '❄️ Tuần này đã dùng ngày nghỉ phép (' + nghiTuanNay + ') — chuỗi vẫn được giữ.'
        : duocNghiPhep(info.set, new Date())
          ? '🛡️ Tuần này em có 1 ngày nghỉ phép: lỡ nghỉ 1 ngày, chuỗi vẫn giữ.'
          : '🛡️ Học đủ 5 ngày trong tuần để có 1 ngày nghỉ phép (tuần này: ' + Math.min(trongTuan, 5) + '/5).';
      var hn = dateKey(new Date());
      var dongVua = giuSt.vuaDung && giuSt.vuaDung.ngay === hn
        ? '<p class="streak-freeze streak-giu-vua">🧊 Em lỡ nghỉ ' + (giuSt.vuaDung.so > 1 ? giuSt.vuaDung.so + ' ngày' : 'hôm qua') + ' — thẻ giữ chuỗi đã giữ chuỗi cho em rồi. Học tiếp nhé!</p>'
        : giuSt.vuaSua && giuSt.vuaSua.ngay === hn
          ? '<p class="streak-freeze streak-giu-vua">🔧 Đã sửa chuỗi — chuỗi ' + giuSt.vuaSua.chuoi + ' ngày của em được giữ lại.</p>' : '';
      var auth = readJSON(STORAGE_KEYS.auth, null), dn = !!(auth && auth.token);
      var dongThe = '<div class="streak-the"><p class="streak-freeze">🧊 Thẻ giữ chuỗi: <b>' + giuSt.the + '/' + GIU_CHUOI.toiDa + '</b>' +
          (dn ? '' : ' · đăng nhập để đổi sao lấy thẻ') + '</p>' +
        (dn && giuSt.the < GIU_CHUOI.toiDa ? '<button type="button" class="btn btn-outline streak-the-mua" id="streakTheMua">Đổi ' + GIU_CHUOI.gia + ' ⭐ lấy 1 thẻ</button>' : '') +
        '</div>';
      note.innerHTML = dongVua + '<p class="streak-freeze" title="' + QUY_TAC_NGHI_PHEP + '">' + dongNghi + '</p>' + dongThe +
        '<details class="streak-rule"><summary>Cách tính chuỗi ngày học</summary>' +
          '<p>' + QUY_TAC_NGAY_HOC + '</p><p>' + QUY_TAC_NGHI_PHEP + '</p><p>' + QUY_TAC_THE_GIU + '</p><p>' + QUY_TAC_SUA + '</p>' +
          '<p>Lỡ chuỗi cũng không sao: kỷ lục của em vẫn được giữ, và hôm nay học 1 bước là bắt đầu lại ngay.</p></details>';
      var nutMua = document.getElementById('streakTheMua');
      if (nutMua) nutMua.addEventListener('click', function () { muaTheGiu(nutMua); });
    }

    veSuaChuoi(sua, giuSt);
    veNhacGiuChuoi(info, !!sua);
    veChaoMungQuayLai(info, !!sua);
    veDauTrang();
  }

  // "Sua chuoi": hom qua lo, khong co the -> hom nay lam 2 viec hoc (1 viec hom nay + 1 viec them) la giu lai chuoi cu
  function veSuaChuoi(sua, giuSt) {
    var box = hopChuoi('streakRepair', 'streak-nudge streak-repair');
    if (!box) return;
    if (!sua) { box.hidden = true; box.innerHTML = ''; return; }
    var n = Math.min(2, viecHomNay(giuSt)), coOnSua = srsStats().total >= 4 || !!getLastLesson();
    box.hidden = false;
    box.innerHTML = '<p><b>🔧 Sửa chuỗi:</b> ' + (n >= 1
        ? 'làm thêm 1 bước để giữ lại chuỗi ' + sua.chuoi + ' ngày.'
        : 'hôm nay học 1 bước, rồi làm thêm 1 bước nữa để giữ lại chuỗi ' + sua.chuoi + ' ngày.') +
      ' <span class="streak-repair-dem">(' + n + '/2 việc · hết hạn cuối ngày hôm nay)</span></p>' +
      '<button type="button" class="btn btn-primary" id="streakRepairGo">' + (coOnSua ? 'Ôn nhanh 3 phút' : 'Học 1 bước') + '</button>';
    $('#streakRepairGo').addEventListener('click', function () { runTask(coOnSua ? 'review' : 'learn'); });
  }

  // Sau 18:00 (gio VN) ma hom nay chua co ngay hoc: nhac nhe 1 bai on ngan de giu chuoi
  function veNhacGiuChuoi(info, dangSua) {
    var box = hopChuoi('streakNudge', 'streak-nudge');
    if (!box) return;
    if (dangSua || info.hocHomNay || info.streak < 1 || gioVietNam() < 18) { box.hidden = true; box.innerHTML = ''; return; }
    box.hidden = false;
    // Ke hoach "📅 Hom nay em on gi" (on-hom-nay.js) chua xong -> nut dua vao ke hoach do
    var ohn = window.OnHomNay && window.OnHomNay.trangThai ? window.OnHomNay.trangThai() : null;
    var veKeHoach = !!(ohn && !ohn.xong);
    box.innerHTML = '<p><b>Hôm nay chưa học</b> — ' + (veKeHoach ? 'làm kế hoạch ôn hôm nay (khoảng ' + (ohn.phut || 12) + ' phút)' : 'học 1 bài ôn') + ' để giữ chuỗi ' + info.streak + ' ngày</p>' +
      '<button type="button" class="btn btn-primary" id="streakNudgeGo">' + (veKeHoach ? '📅 Hôm nay em ôn gì' : 'Ôn nhanh 3 phút') + '</button>';
    $('#streakNudgeGo').addEventListener('click', function () {
      if (veKeHoach && window.OnHomNay) window.OnHomNay.moThe(true);
      else runTask('review');
    });
  }

  /* "Chao mung quay lai": chuoi da dut (khong con the / nghi phep / sua duoc) va em vang tu 2 ngay,
     hien 1 lan cho moi lan vang (luu ngay hoc cuoi da chao trong hyv_comeback). KHONG noi "mat X ngay",
     khong trach moc: chao that am + buoc tiep theo cu the + ky luc van giu. */
  var COMEBACK_KEY = 'hyv_comeback';
  var comebackDangHien = null;
  function veChaoMungQuayLai(info, dangSua) {
    var home = $('#home');
    var box = $('#comebackCard');
    var an = function () { if (box) { box.hidden = true; box.innerHTML = ''; } };
    if (!home || !tienDoDaGop || info.hocHomNay || dangSua || info.streak > 0) { an(); return; }
    var ds = Object.keys(info.set).sort();
    var cuoi = ds[ds.length - 1];
    if (!cuoi) { an(); return; }
    var vang = Math.round((ngayLui(new Date(), 0) - ngayTuKhoa(cuoi)) / 86400000);
    if (vang < 2) { an(); return; }
    if (comebackDangHien !== cuoi) {
      if (readJSON(COMEBACK_KEY, null) === cuoi) { an(); return; }
      comebackDangHien = cuoi;
      writeJSON(COMEBACK_KEY, cuoi);
    }
    if (!box) {
      box = document.createElement('section');
      box.id = 'comebackCard';
      box.className = 'comeback-card';
      box.setAttribute('aria-labelledby', 'comebackTitle');
      // ngay sau khu "hom nay" (#homeToday chua the lop #assignCard)
      var khu = home.querySelector('#homeToday');
      home.insertBefore(box, khu ? khu.nextSibling : home.firstChild);
    }
    var auth = readJSON(STORAGE_KEYS.auth, null);
    var ten = auth && auth.user && auth.user.name ? auth.user.name.trim().split(/\s+/).pop() : '';
    // Buoc tiep theo cu the: buoc dang do cua bai dang hoc (lo trinh), khong co thi on nhanh
    var t = nextLearnTarget();
    var coOn = srsStats().total >= 4 || !!getLastLesson();
    var buoc = t && t.step && !t.finished
      ? 'Bài ' + t.lesson.number + ' · ' + t.step.title + (t.step.min ? ' (khoảng ' + t.step.min + ' phút)' : '')
      : coOn ? 'ôn nhanh 3 phút những từ em đã học' : 'học 1 bước nhỏ của bài tiếp theo';
    var best = chuoiDaiNhat(readJSON(STORAGE_KEYS.studyDays, []));
    var hocTruoc = !!(t && t.step && !t.finished);
    box.hidden = false;
    box.innerHTML =
      '<span class="comeback-ic" aria-hidden="true">👋</span>' +
      '<div class="comeback-body">' +
        '<h2 id="comebackTitle">Chào em quay lại' + (ten ? ', ' + rsEsc(ten) : '') + '!</h2>' +
        '<p>Vui quá khi gặp lại em. <b>Bước tiếp theo:</b> ' + rsEsc(buoc) + '. Chỉ 1 bước là hôm nay đã thành 1 ngày học rồi.' +
          (best >= 2 ? '<br><span class="comeback-ky-luc">🏆 Kỷ lục của em vẫn ở đây: ' + best + ' ngày liên tiếp.</span>' : '') + '</p>' +
        '<div class="comeback-nut">' +
          '<button type="button" class="btn btn-primary" id="comebackGo">' + (hocTruoc ? 'Học tiếp' : coOn ? 'Ôn nhanh 3 phút' : 'Học bước đầu tiên') + '</button>' +
          (hocTruoc && coOn ? '<button type="button" class="btn btn-outline" id="comebackOn">Ôn nhanh 3 phút</button>' : '') +
        '</div>' +
      '</div>' +
      '<button type="button" class="comeback-close" id="comebackClose" aria-label="Ẩn lời chào">✕</button>';
    $('#comebackGo').addEventListener('click', function () { comebackDangHien = ''; an(); runTask(hocTruoc || !coOn ? 'learn' : 'review'); });
    var nutOn = document.getElementById('comebackOn');
    if (nutOn) nutOn.addEventListener('click', function () { comebackDangHien = ''; an(); runTask('review'); });
    $('#comebackClose').addEventListener('click', function () { comebackDangHien = ''; an(); });
  }

  /* ---------------- "Ban da hoc duoc": so lieu cua chinh hoc sinh ---------------- */

  var STAT_TILE_DEFS = [
    { key: 'known', label: 'từ đã thuộc', title: 'Số từ ở hộp nhớ 4 trở lên trong ôn tập ngắt quãng (đã ôn đúng nhiều lần, cách nhau nhiều ngày)', icon: 'is-red', svg: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>' },
    { key: 'lessons', label: 'bài đã học', icon: 'is-gold', svg: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>' },
    { key: 'streak', label: 'ngày liên tiếp', icon: 'is-green', svg: '<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 1-3s1 2 2 2c0-4 1-7 2-10z"/>' },
    { key: 'stars', label: 'sao chăm chỉ', icon: 'is-blue', svg: '<path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8z"/>' }
  ];

  // words = tong tu moi cua nhung bai hoc sinh da lam it nhat 1 phan (huy hieu van dung);
  // known = tu da thuoc that su theo on tap ngat quang (hop 4+) — so hien tren o thong ke
  function computeProgressStats() {
    var words = 0, lessonsDone = 0;
    Object.keys(READY_LEVELS).forEach(function (id) {
      ((APP_DATA.lessons && APP_DATA.lessons[id]) || []).forEach(function (l) {
        if (!lessonHasAnyProgress(l)) return;
        lessonsDone++;
        words += l.vocabCount || 0;
      });
    });
    var d = lastStarDetail;
    return {
      words: words,
      known: srsStats().known,
      lessons: lessonsDone,
      streak: computeStreak(readJSON(STORAGE_KEYS.studyDays, [])),
      stars: d && d.loggedIn && d.ready ? d.total : null,
    };
  }

  /* ---------------- Global pinyin toggle (persists across every screen) ---------------- */

  function initPinyinToggle() {
    var btn = $('#pinyinToggle');
    var stored = readJSON(STORAGE_KEYS.pinyinVisible, true);
    var visible = stored !== false;

    function apply() {
      document.body.classList.toggle('pinyin-hidden', !visible);
      btn.setAttribute('aria-pressed', String(visible));
    }
    apply();

    btn.addEventListener('click', function () {
      visible = !visible;
      writeJSON(STORAGE_KEYS.pinyinVisible, visible);
      apply();
    });
  }

  /* ---------------- On tap nhanh 10 phut: "Vuot Van Ly Truong Thanh" ----------------
     Moi bai co 1 thu thach on tap tong hop: 20 chuong ngai vat chia 4 ai (Tu vung,
     Ngu phap, Hoi thoai & Nghe, Dich cau), 5 mang, 10 phut dem nguoc, combo cong diem.
     Cau hoi tu sinh tu chinh du lieu bai hoc (vocabData, fillData, errorFixData,
     sortData, dialogData, listenData, translateData...), chon ngau nhien theo NGAY nen
     moi ngay mot bo de moi; lam lai trong ngay thi giu nguyen bo de. */
  // Moi bai HSK1, HSK2 (khong tien to), HSK3, HSK4 — khong ap dung cho HSK1 3.0 (hsk1v3-)
  var QR_LESSON_RE = /\/lessons\/(hsk1-|hsk3-|hsk4-)?bai-\d+\.html$/;
  var QR_STORE_KEY = 'hyv_quick_review';
  var QR_DURATION = 600;
  var QR_HEARTS = 5;
  var QR_STEP = 132;
  var qrState = null;
  var qrTimer = null;

  var QR_ZONES = [
    { key: 'vocab', name: 'Ải Từ vựng', short: 'Từ vựng', icon: '📚' },
    { key: 'grammar', name: 'Ải Ngữ pháp', short: 'Ngữ pháp', icon: '🧩' },
    { key: 'dialog', name: 'Ải Hội thoại & Nghe', short: 'Hội thoại & Nghe', icon: '🎧' },
    { key: 'translate', name: 'Ải Dịch câu', short: 'Dịch câu', icon: '🔄' }
  ];

  function qrEnabled(lesson) {
    return !!(lesson && QR_LESSON_RE.test(lesson.fullPageUrl || ''));
  }

  function qrEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Bo so ngau nhien co "hat giong" -> cung ngay, cung bai thi cung bo de
  function qrRng(seedText) {
    var h = 2166136261;
    for (var i = 0; i < seedText.length; i++) { h ^= seedText.charCodeAt(i); h = Math.imul(h, 16777619); }
    var a = h >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function qrShuffle(arr, rnd) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function qrUniq(arr) {
    var seen = {};
    return arr.filter(function (x) { if (!x || seen[x]) return false; seen[x] = true; return true; });
  }
  // 1 dap an dung + toi da 3 dap an nhieu (khong trung), tron thu tu
  function qrOptions(correct, pool, rnd) {
    var others = qrShuffle(qrUniq(pool).filter(function (x) { return x !== correct; }), rnd).slice(0, 3);
    var opts = qrShuffle([correct].concat(others), rnd);
    return { opts: opts, ans: opts.indexOf(correct) };
  }
  function qrSentence(line) {
    return (line.pre || '') + (line.blank || '') + (line.post || '');
  }

  function qrBuildQuestions(data, rnd) {
    var zones = [[], [], [], []];
    var vocab = (data.vocabData || []).filter(function (v) { return v.zh && v.vn; });
    var vocabZh = vocab.map(function (v) { return v.zh; });
    var vocabVn = vocab.map(function (v) { return v.vn; });

    // Ai 1 — Tu vung: 3 Han -> nghia, 2 nghia -> Han, 1 nghe -> chon tu
    var words = qrShuffle(vocab, rnd);
    words.slice(0, 3).forEach(function (v) {
      var o = qrOptions(v.vn, vocabVn, rnd);
      zones[0].push({ type: 'mc', kind: 'Chữ Hán → Nghĩa', prompt: 'Từ này nghĩa là gì?', big: v.zh, bigPy: v.py, opts: o.opts, ans: o.ans, optZh: false, explain: v.zh + ' (' + v.py + '): ' + v.vn });
    });
    words.slice(3, 5).forEach(function (v) {
      var o = qrOptions(v.zh, vocabZh, rnd);
      zones[0].push({ type: 'mc', kind: 'Nghĩa → Chữ Hán', prompt: 'Chọn chữ Hán đúng với nghĩa:', bigVn: v.vn, opts: o.opts, ans: o.ans, optZh: true, explain: v.zh + ' (' + v.py + '): ' + v.vn });
    });
    if (words[5]) {
      var lw = words[5];
      var lo = qrOptions(lw.zh, vocabZh, rnd);
      zones[0].push({ type: 'mc', kind: 'Nghe → Chọn từ', prompt: 'Nghe và chọn từ em nghe được:', speak: lw.zh, speakPy: lw.py, opts: lo.opts, ans: lo.ans, optZh: true, explain: lw.zh + ' (' + lw.py + '): ' + lw.vn });
    }

    // Ai 2 — Ngu phap: 2 dien tu, 2 sua cau sai, 1 sap xep cau
    var fills = qrShuffle(data.fillData || [], rnd);
    var fillPool = (data.fillData || []).map(function (f) { return f.ans; }).concat(vocabZh);
    fills.slice(0, 2).forEach(function (f) {
      var o = qrOptions(f.ans, fillPool, rnd);
      zones[1].push({ type: 'mc', kind: 'Điền từ', prompt: 'Chọn từ điền vào chỗ trống:', hint: f.hint || '', sentence: { pre: f.pre, post: f.post }, opts: o.opts, ans: o.ans, optZh: true, explain: giaiThichCua(f) });
    });
    qrShuffle(data.errorFixData || [], rnd).slice(0, 2).forEach(function (e) {
      var correctText = e.opts[e.ans];
      var o = qrOptions(correctText, e.opts, rnd);
      zones[1].push({ type: 'mc', kind: 'Sửa câu sai', prompt: 'Câu dưới đây bị sai. Chọn cách viết đúng:', wrong: e.wrong, opts: o.opts, ans: o.ans, optZh: true, explain: giaiThichCua(e) });
    });
    // Bai khong co "sua cau sai" (vd. HSK1): bu bang cau trac nghiem cua bai
    var mcs = qrShuffle((data.mcData || []).filter(function (m) {
      return m && m.q && Array.isArray(m.opts) && m.opts.length > 1 && m.opts[m.ans] != null;
    }), rnd);
    function qrMcQuestion(m) {
      var o = qrOptions(m.opts[m.ans], m.opts, rnd);
      var gy = tachGoiY(m.q);
      return { type: 'mc', kind: 'Trắc nghiệm', prompt: qrEsc(gy.q), hint: gy.hint, opts: o.opts, ans: o.ans, optZh: /[一-鿿]/.test(m.opts.join('')), explain: giaiThichCua(m) };
    }
    while (zones[1].length < 4 && mcs.length) zones[1].push(qrMcQuestion(mcs.shift()));
    var sorts = qrShuffle(data.sortData || [], rnd);
    if (sorts[0]) zones[1].push({ type: 'sort', kind: 'Sắp xếp câu', prompt: 'Chạm vào các từ theo đúng thứ tự để tạo thành câu:', words: sorts[0].words, answer: sorts[0].ans });

    // Ai 3 — Hoi thoai & Nghe: 2 chon cau dap, 1 doc hieu, 2 nghe cau
    var scenes = (data.dialogData || []).filter(function (s) { return s.lines && s.lines.length > 1; });
    var allLines = [];
    scenes.forEach(function (s) { s.lines.forEach(function (l) { if (l.zh) allLines.push(l.zh); }); });
    var turnPairs = [];
    scenes.forEach(function (s) {
      for (var i = 1; i < s.lines.length; i++) {
        if (s.lines[i].sp !== s.lines[i - 1].sp && s.lines[i].zh && s.lines[i - 1].zh) turnPairs.push({ scene: s, prev: s.lines[i - 1], next: s.lines[i] });
      }
    });
    qrShuffle(turnPairs, rnd).slice(0, 2).forEach(function (p) {
      // Dap an nhieu chi lay tu doan hoi thoai KHAC va bo cau qua ngan hoac long nhau
      // (vd. "好啊。" voi "好啊，什么时候去买？"), tranh co hai cau deu hop ly.
      var pool = [];
      scenes.forEach(function (s) {
        if (s === p.scene) return;
        s.lines.forEach(function (l) {
          var z = l.zh || '';
          if (z.replace(/[，。？！、,.?!\s]/g, '').length < 4) return;
          if (z.indexOf(p.next.zh.slice(0, 2)) === 0 || p.next.zh.indexOf(z) !== -1 || z.indexOf(p.next.zh) !== -1) return;
          pool.push(z);
        });
      });
      var o = qrOptions(p.next.zh, pool, rnd);
      zones[2].push({ type: 'mc', kind: 'Chọn câu đáp', prompt: 'Trong tình huống <b>' + qrEsc(p.scene.scene) + '</b>, người kia nói:', quote: p.prev, promptAfter: 'Câu đáp nào hợp lý nhất?', opts: o.opts, ans: o.ans, optZh: true, explain: p.next.zh + ' — ' + (p.next.vn || '') });
    });
    var quizScenes = qrShuffle(scenes.filter(function (s) { return s.preQuiz && s.preQuiz.length; }), rnd);
    if (quizScenes[0]) {
      var sc = quizScenes[0];
      var pq = sc.preQuiz[Math.floor(rnd() * sc.preQuiz.length)];
      var pqCorrect = pq.opts[pq.ans];
      var po = qrOptions(pqCorrect, pq.opts, rnd);
      zones[2].push({ type: 'mc', kind: 'Đọc hiểu hội thoại', prompt: 'Đọc đoạn hội thoại rồi trả lời:', transcript: sc.lines.slice(0, 6), question: pq.q, opts: po.opts, ans: po.ans, optZh: true, explain: '' });
    }
    var dict = (data.listenData && data.listenData.dictation) || [];
    var dictSentences = [];
    dict.forEach(function (d) { (d.lines || []).forEach(function (l) { dictSentences.push({ zh: qrSentence(l), vn: l.vn, py: l.py }); }); });
    if (!dictSentences.length) {
      // Bai khong co phan nghe chep (vd. HSK1): nghe cau lay tu hoi thoai va bai dich
      var seen = {};
      scenes.forEach(function (s) { s.lines.forEach(function (l) { dictSentences.push({ zh: l.zh, vn: l.vn, py: l.py }); }); });
      (data.translateData || []).concat(data.translateDataRev || []).forEach(function (t) { dictSentences.push({ zh: t.zh, vn: t.vi, py: t.py }); });
      dictSentences = dictSentences.filter(function (d) {
        var key = (d.zh || '').replace(/[，。？！、,.?!\s]/g, '');
        if (key.length < 2 || seen[key]) return false;
        seen[key] = true;
        return true;
      });
    }
    var dictPool = dictSentences.map(function (d) { return d.zh; });
    var listenCount = Math.max(2, 5 - zones[2].length);
    qrShuffle(dictSentences, rnd).slice(0, listenCount).forEach(function (d) {
      // Bo cau long nhau (vd. "今天几号？" voi "请问，今天几号？") de nghe khong bi nham
      var core = function (z) { return (z || '').replace(/[，。？！、,.?!—\s]/g, ''); };
      var dc = core(d.zh);
      var o = qrOptions(d.zh, dictPool.filter(function (z) {
        var zc = core(z);
        return zc === dc || (zc.indexOf(dc) === -1 && dc.indexOf(zc) === -1);
      }), rnd);
      zones[2].push({ type: 'mc', kind: 'Nghe câu', prompt: 'Nghe và chọn câu em nghe được:', speak: d.zh, speakPy: d.py, opts: o.opts, ans: o.ans, optZh: true, explain: d.zh + ' — ' + (d.vn || '') });
    });

    // Ai 4 — Dich cau: 2 Viet -> Trung, 1 Trung -> Viet, 1 sap xep cau (cua ai)
    var tr = (data.translateData || []).concat(data.translateDataRev || []);
    var trZh = tr.map(function (t) { return t.zh; });
    var trVn = tr.map(function (t) { return t.vi; });
    var trPick = qrShuffle(tr, rnd);
    trPick.slice(0, 2).forEach(function (t) {
      var o = qrOptions(t.zh, trZh, rnd);
      zones[3].push({ type: 'mc', kind: 'Dịch Việt → Trung', prompt: 'Câu tiếng Trung nào có nghĩa là:', bigVn: t.vi, opts: o.opts, ans: o.ans, optZh: true, explain: t.zh + (t.py ? ' (' + t.py + ')' : '') });
    });
    if (trPick[2]) {
      var tv = trPick[2];
      var vo = qrOptions(tv.vi, trVn, rnd);
      zones[3].push({ type: 'mc', kind: 'Dịch Trung → Việt', prompt: 'Câu này nghĩa là gì?', big: tv.zh, bigPy: tv.py, opts: vo.opts, ans: vo.ans, optZh: false, explain: tv.zh + ' — ' + tv.vi });
    }
    if (sorts[1] || sorts[0]) {
      var boss = sorts[1] || sorts[0];
      zones[3].push({ type: 'sort', kind: 'Thử thách cuối', prompt: 'Chạm vào các từ theo đúng thứ tự để tạo thành câu:', words: boss.words, answer: boss.ans });
    }

    var list = [];
    zones.forEach(function (qs, zi) {
      qs.forEach(function (q) {
        if (q.type === 'mc' && (!q.opts || q.opts.length < 2)) return;
        q.zone = zi;
        list.push(q);
      });
    });
    return list;
  }

  function qrStore() { return readJSON(QR_STORE_KEY, {}); }
  function qrLessonStats(lesson) {
    var st = qrStore()[lesson.fullPageUrl] || { days: [], best: 0 };
    var today = dateKey(new Date());
    var set = {};
    (st.days || []).forEach(function (d) { set[d] = true; });
    var streak = 0;
    var cur = new Date();
    if (!set[today]) cur.setDate(cur.getDate() - 1);
    while (set[dateKey(cur)]) { streak++; cur.setDate(cur.getDate() - 1); }
    return { doneToday: !!set[today], streak: streak, best: st.best || 0 };
  }
  function qrSaveResult(lesson, res) {
    var all = qrStore();
    var st = all[lesson.fullPageUrl] || { days: [], best: 0 };
    var today = dateKey(new Date());
    // Chi tinh "hom nay da on" (giu chuoi ngay) khi ve dich hoac tra loi duoc it nhat nua so cau
    var counts = res.reason === 'done' || res.answered * 2 >= res.total;
    if (counts && (st.days || []).indexOf(today) === -1) st.days = (st.days || []).concat([today]).slice(-60);
    var isRecord = res.score > (st.best || 0);
    st.best = Math.max(st.best || 0, res.score);
    all[lesson.fullPageUrl] = st;
    writeJSON(QR_STORE_KEY, all);
    // Giu ket qua tot nhat cho man "Ket qua cuoi bai" (lan choi te hon khong ghi de)
    var prev = getLessonScores(lesson).quick;
    if (!prev || res.correct >= (prev.correct || 0)) {
      recordLessonScore(lesson, 'quick', { correct: res.correct, total: res.total, score: res.score, stars: res.stars, day: today });
    }
    return isRecord;
  }

  var QR_MASCOT = '<svg viewBox="0 0 64 70" aria-hidden="true">' +
    '<rect x="27" y="3" width="10" height="6" rx="2" fill="#b7791f"/>' +
    '<ellipse cx="32" cy="33" rx="22" ry="21" fill="#d9533a"/>' +
    '<ellipse cx="25" cy="22" rx="9" ry="6" fill="#ef7a5f" opacity=".55"/>' +
    '<path d="M32 13v40M21 15c-5 10-5 26 0 36M43 15c5 10 5 26 0 36" stroke="#f6c979" stroke-opacity=".5" stroke-width="1.4" fill="none"/>' +
    '<rect x="17" y="10" width="30" height="5" rx="2.5" fill="#f2bf6b"/><rect x="17" y="51" width="30" height="5" rx="2.5" fill="#f2bf6b"/>' +
    '<ellipse cx="24.5" cy="32" rx="3.2" ry="3.8" fill="#1f1a17"/><circle cx="25.6" cy="30.6" r="1.1" fill="#fff"/>' +
    '<ellipse cx="39.5" cy="32" rx="3.2" ry="3.8" fill="#1f1a17"/><circle cx="40.6" cy="30.6" r="1.1" fill="#fff"/>' +
    '<ellipse cx="19.5" cy="38.5" rx="3.2" ry="2" fill="#f7a08b"/><ellipse cx="44.5" cy="38.5" rx="3.2" ry="2" fill="#f7a08b"/>' +
    '<path d="M28 38.5q4 4 8 0" stroke="#1f1a17" stroke-width="2" stroke-linecap="round" fill="none"/>' +
    '<g class="qr-legs"><path class="qr-leg-a" d="M26 56l-3 11" stroke="#7d2616" stroke-width="3" stroke-linecap="round"/><path class="qr-leg-b" d="M38 56l3 11" stroke="#7d2616" stroke-width="3" stroke-linecap="round"/></g>' +
    '</svg>';

  var QR_OBSTACLES = [
    // hang rao go
    '<svg viewBox="0 0 64 48" aria-hidden="true"><rect x="9" y="8" width="7" height="38" rx="2" fill="#8a5a12"/><rect x="48" y="8" width="7" height="38" rx="2" fill="#8a5a12"/><rect x="4" y="14" width="56" height="8" rx="3" fill="#c98a2b"/><rect x="4" y="28" width="56" height="8" rx="3" fill="#c98a2b"/></svg>',
    // tang da
    '<svg viewBox="0 0 64 48" aria-hidden="true"><ellipse cx="32" cy="34" rx="27" ry="14" fill="#8d8378"/><ellipse cx="25" cy="28" rx="12" ry="6" fill="#a59c91"/><path d="M40 24l6 4" stroke="#6f665c" stroke-width="2" stroke-linecap="round"/></svg>',
    // trong do
    '<svg viewBox="0 0 64 48" aria-hidden="true"><rect x="14" y="10" width="36" height="36" rx="9" fill="#a82d24"/><rect x="14" y="16" width="36" height="4" fill="#f2bf6b"/><rect x="14" y="36" width="36" height="4" fill="#f2bf6b"/><circle cx="32" cy="28" r="5" fill="#f2bf6b"/></svg>',
    // lo lua
    '<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M14 30h36l-6 16H20z" fill="#5b4a3a"/><path d="M32 4c6 8 12 12 10 22H22c-2-8 4-12 6-16 1 4 3 5 4 6 0-4-1-8 0-12z" fill="#f08a24"/><path d="M32 14c3 5 6 7 5 12h-10c-1-4 2-7 5-12z" fill="#ffd166"/></svg>'
  ];
  var QR_TOWER = '<svg viewBox="0 0 80 96" aria-hidden="true"><rect x="10" y="30" width="60" height="66" fill="#c89a6d"/>' +
    '<rect x="6" y="20" width="12" height="14" fill="#b8875a"/><rect x="26" y="20" width="12" height="14" fill="#b8875a"/><rect x="46" y="20" width="12" height="14" fill="#b8875a"/><rect x="62" y="20" width="12" height="14" fill="#b8875a"/>' +
    '<rect x="6" y="30" width="68" height="6" fill="#a8774d"/><path d="M30 96V70a10 10 0 0 1 20 0v26z" fill="#5b3b24"/><rect x="18" y="46" width="10" height="12" rx="2" fill="#5b3b24"/><rect x="52" y="46" width="10" height="12" rx="2" fill="#5b3b24"/>' +
    '<path d="M40 20V4" stroke="#7d2616" stroke-width="2"/><path d="M40 4h14l-4 5 4 5H40z" fill="#c8372d"/></svg>';

  function showQuickReviewPractice(levelId, lesson) {
    currentHubLevelId = levelId;
    currentHubLesson = lesson;
    $all('#main > .dash-section').forEach(function (sec) { sec.hidden = sec.id !== 'quickReviewPractice'; });
    qrStop();
    var wrap = $('#qrContent');
    wrap.innerHTML = '<p style="color:var(--color-gray-500);">Đang chuẩn bị đường đua…</p>';
    loadLessonRawData(lesson).then(function (data) {
      var today = dateKey(new Date());
      var qs = qrBuildQuestions(data, qrRng(today + '|' + lesson.fullPageUrl));
      qrRenderIntro(lesson, qs);
    }).catch(function () {
      wrap.innerHTML = '<p style="color:var(--color-gray-500);">Không tải được nội dung bài học, thử lại sau.</p>';
    });
    $('#quickReviewPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function qrSceneHtml(qs, pos) {
    var width = (qs.length + 3) * QR_STEP;
    var html = '<div class="qr-scene" aria-hidden="true">' +
      '<div class="qr-sun"></div>' +
      '<svg class="qr-mountains" viewBox="0 0 800 120" preserveAspectRatio="none"><path d="M0 120L0 70 70 30 140 62 220 18 300 58 380 26 470 66 540 34 620 60 700 22 800 56V120z" fill="#e9b98e" opacity=".55"/><path d="M0 120L0 90 90 60 170 84 260 52 350 86 430 58 520 88 610 62 700 86 800 70V120z" fill="#d9a077" opacity=".7"/></svg>' +
      '<div class="qr-track" style="width:' + width + 'px">' +
      '<div class="qr-wall"></div>';
    var lastZone = -1;
    qs.forEach(function (q, i) {
      var x = (i + 1) * QR_STEP;
      if (q.zone !== lastZone) {
        html += '<div class="qr-tower" style="left:' + (x - 58) + 'px">' + QR_TOWER + '<span>' + QR_ZONES[q.zone].icon + '</span></div>';
        lastZone = q.zone;
      }
      html += '<div class="qr-obstacle z' + q.zone + '" data-obs="' + i + '" style="left:' + (x + 18) + 'px">' + QR_OBSTACLES[q.zone] + '</div>';
    });
    html += '<div class="qr-finish" style="left:' + ((qs.length + 1) * QR_STEP + 20) + 'px">🏁</div>' +
      '</div>' +
      '<div class="qr-runner" id="qrRunner">' + QR_MASCOT + '</div>' +
      '</div>';
    return html;
  }

  function qrPlaceTrack(pos, animate) {
    var track = $('#quickReviewPractice .qr-track');
    if (!track) return;
    track.style.transition = animate ? '' : 'none';
    track.style.transform = 'translateX(' + (-(pos * QR_STEP)) + 'px)';
  }

  // Chang dang do cua hom nay (cung bo cau hoi) — null neu khong con dung duoc
  function qrGetResume(lesson, qs) {
    var r = rsGet('quick', lesson);
    if (!r || r.day !== dateKey(new Date()) || r.n !== qs.length) return null;
    if (!(r.i > 0 && r.i < qs.length && r.hearts > 0 && r.leftMs > 1000)) return null;
    return r;
  }

  function qrSaveProgress() {
    var s = qrState;
    if (!s || s.finished) return;
    var nextI = s.locked ? s.i + 1 : s.i;
    var leftMs = Math.max(0, s.endAt - Date.now());
    if (s.hearts <= 0 || nextI >= s.qs.length || leftMs <= 1000 || nextI === 0) { if (nextI === 0) return; rsClear('quick', s.lesson); return; }
    rsSet('quick', {
      day: dateKey(new Date()), n: s.qs.length, i: nextI, hearts: s.hearts, score: s.score, combo: s.combo,
      bestCombo: s.bestCombo, correct: s.correct, answered: s.answered, leftMs: leftMs,
      wrongs: s.wrongs.map(function (q) { return s.qs.indexOf(q); })
    }, s.lesson);
  }

  function qrRenderIntro(lesson, qs) {
    var stats = qrLessonStats(lesson);
    var qrResume = qrGetResume(lesson, qs);
    var counts = [0, 0, 0, 0];
    qs.forEach(function (q) { counts[q.zone]++; });
    var wrap = $('#qrContent');
    wrap.innerHTML =
      '<div class="qr-intro">' +
        qrSceneHtml(qs, 0) +
        '<div class="qr-intro-body">' +
          '<p class="qr-eyebrow">Ôn tập nhanh 10 phút · Bài ' + qrEsc(lesson.number) + '</p>' +
          '<h2 class="qr-title">Vượt Vạn Lý Trường Thành</h2>' +
          '<p class="qr-lead">Cùng Tiểu Hán vượt ' + qs.length + ' chướng ngại vật. Mỗi chướng ngại là một câu hỏi ôn lại toàn bộ bài: từ vựng, ngữ pháp, hội thoại, nghe và dịch câu.</p>' +
          '<ol class="qr-zones">' + QR_ZONES.map(function (z, zi) {
            return counts[zi] ? '<li><span class="qr-zone-icon">' + z.icon + '</span><span class="qr-zone-name">' + z.name + '</span><span class="qr-zone-count">' + counts[zi] + ' câu</span></li>' : '';
          }).join('') + '</ol>' +
          '<ul class="qr-rules">' +
            '<li><b>⏱ 10 phút</b> cho cả chặng</li>' +
            '<li><b>❤️ ' + QR_HEARTS + ' mạng</b>, sai một câu mất một mạng</li>' +
            '<li><b>🔥 Combo</b>: đúng liên tiếp được cộng điểm</li>' +
          '</ul>' +
          '<div class="qr-status">' +
            (stats.doneToday ? '<span class="qr-pill is-done">✓ Hôm nay đã ôn</span>' : '<span class="qr-pill">Hôm nay chưa ôn</span>') +
            (stats.streak ? '<span class="qr-pill is-fire">🔥 ' + stats.streak + ' ngày liên tiếp</span>' : '') +
            (stats.best ? '<span class="qr-pill">🏆 Kỷ lục ' + stats.best.toLocaleString('vi-VN') + ' điểm</span>' : '') +
          '</div>' +
          (qrResume
            ? '<div class="qr-resume">' +
                '<p class="qr-resume-text">⏳ Chặng đang dở: đã vượt <b>' + qrResume.i + '/' + qs.length + '</b> chướng ngại · còn <b>' + Math.floor(qrResume.leftMs / 60000) + ':' + ('0' + Math.floor(qrResume.leftMs / 1000) % 60).slice(-2) + '</b> · ❤ ' + qrResume.hearts + '</p>' +
                '<button type="button" class="qr-start" id="qrContinue">Chạy tiếp chặng đang dở</button>' +
                '<button type="button" class="qr-restart-link" id="qrStart">Chơi lại từ đầu</button>' +
              '</div>'
            : '<button type="button" class="qr-start" id="qrStart">' + (stats.doneToday ? 'Chơi lại thử thách hôm nay' : 'Bắt đầu vượt ải') + '</button>') +
          '<p class="qr-note">Bộ câu hỏi đổi mới mỗi ngày.</p>' +
        '</div>' +
      '</div>';
    qrPlaceTrack(0, false);
    $('#qrStart').addEventListener('click', function () { rsClear('quick', lesson); qrStartGame(lesson, qs); });
    if (qrResume) $('#qrContinue').addEventListener('click', function () { qrStartGame(lesson, qs, qrResume); });
  }

  function qrStop() {
    if (qrTimer) { clearInterval(qrTimer); qrTimer = null; }
    if (window.speechSynthesis) { try { window.speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
  }

  function qrStartGame(lesson, qs, resume) {
    qrStop();
    qrState = {
      lesson: lesson, qs: qs, i: 0, hearts: QR_HEARTS, score: 0, combo: 0, bestCombo: 0,
      correct: 0, answered: 0, wrongs: [], endAt: Date.now() + QR_DURATION * 1000, locked: false, finished: false
    };
    if (resume) {
      qrState.i = resume.i;
      qrState.hearts = resume.hearts;
      qrState.score = resume.score || 0;
      qrState.combo = resume.combo || 0;
      qrState.bestCombo = resume.bestCombo || 0;
      qrState.correct = resume.correct || 0;
      qrState.answered = resume.answered || resume.i;
      qrState.wrongs = (resume.wrongs || []).map(function (wi) { return qs[wi]; }).filter(Boolean);
      qrState.endAt = Date.now() + resume.leftMs;
    }
    var wrap = $('#qrContent');
    wrap.innerHTML =
      '<div class="qr-play">' +
        '<div class="qr-hud">' +
          '<span class="qr-hearts" id="qrHearts" aria-label="Số mạng"></span>' +
          '<span class="qr-zone-now" id="qrZoneNow"></span>' +
          '<span class="qr-timer" id="qrTimer">10:00</span>' +
          '<span class="qr-score" id="qrScore">0</span>' +
        '</div>' +
        qrSceneHtml(qs, 0) +
        '<div class="qr-progress"><i id="qrProgress"></i></div>' +
        '<div class="qr-card" id="qrCard"></div>' +
      '</div>';
    qrPlaceTrack(qrState.i, false);
    qrRenderHud();
    qrRenderQuestion();
    qrTimer = setInterval(qrTick, 1000);
    qrTick();
  }

  function qrTick() {
    if (!qrState || qrState.finished) return;
    if ($('#quickReviewPractice').hidden) { qrSaveProgress(); qrStop(); return; }
    var left = Math.max(0, Math.round((qrState.endAt - Date.now()) / 1000));
    if (left % 5 === 0) qrSaveProgress();
    var el = $('#qrTimer');
    if (el) {
      el.textContent = Math.floor(left / 60) + ':' + ('0' + (left % 60)).slice(-2);
      el.classList.toggle('is-low', left <= 60);
    }
    if (left <= 0) qrFinish('time');
  }

  function qrRenderHud() {
    var s = qrState;
    var hearts = '';
    for (var h = 0; h < QR_HEARTS; h++) hearts += '<span class="' + (h < s.hearts ? 'is-on' : 'is-off') + '">❤</span>';
    $('#qrHearts').innerHTML = hearts;
    $('#qrHearts').setAttribute('aria-label', 'Còn ' + s.hearts + ' mạng');
    $('#qrScore').innerHTML = '⭐ ' + s.score.toLocaleString('vi-VN') + (s.combo >= 2 ? ' <em>🔥x' + s.combo + '</em>' : '');
    var q = s.qs[Math.min(s.i, s.qs.length - 1)];
    $('#qrZoneNow').textContent = QR_ZONES[q.zone].icon + ' ' + QR_ZONES[q.zone].short + ' · ' + Math.min(s.i + 1, s.qs.length) + '/' + s.qs.length;
    $('#qrProgress').style.width = Math.round((s.i / s.qs.length) * 100) + '%';
  }

  function qrRenderQuestion() {
    var s = qrState;
    var q = s.qs[s.i];
    s.locked = false;
    var card = $('#qrCard');
    var body = '<div class="qr-kind">' + QR_ZONES[q.zone].icon + ' ' + qrEsc(q.kind) + '</div>' +
      '<p class="qr-prompt">' + q.prompt + '</p>';
    if (q.big) body += '<div class="qr-big hanzi">' + qrEsc(q.big) + '</div>' + (q.bigPy ? '<div class="qr-big-py py-inline">' + qrEsc(q.bigPy) + '</div>' : '');
    if (q.bigVn) body += '<div class="qr-big-vn">' + qrEsc(q.bigVn) + '</div>';
    if (q.sentence) body += '<div class="qr-sentence hanzi">' + qrEsc(q.sentence.pre) + '<span class="qr-blank">___</span>' + qrEsc(q.sentence.post) + '</div>';
    if (q.wrong) body += '<div class="qr-wrong-sentence hanzi">' + qrEsc(q.wrong) + '</div>';
    if (q.hint) body += '<div class="qr-hint">' + hintBtnHtml(qrEsc(q.hint)) + '</div>';
    if (q.quote) body += '<div class="qr-quote hanzi">“' + qrEsc(q.quote.zh) + '”' + (q.quote.py ? '<span class="py-inline">' + qrEsc(q.quote.py) + '</span>' : '') + '</div>' + (q.promptAfter ? '<p class="qr-prompt">' + qrEsc(q.promptAfter) + '</p>' : '');
    if (q.transcript) {
      body += '<div class="qr-transcript">' + q.transcript.map(function (l) {
        return '<div><b>' + (l.sp === 0 ? 'A' : 'B') + ':</b> <span class="hanzi">' + qrEsc(l.zh) + '</span></div>';
      }).join('') + '</div><p class="qr-question hanzi">' + qrEsc(q.question) + '</p>';
    }
    if (q.speak) body += '<button type="button" class="qr-listen" id="qrListen">' + uiIcon('loa') + 'Nghe lại</button>' +
      (q.speakPy ? '<div class="qr-khong-nghe" id="qrKhongNghe"><button type="button">Không nghe được? Xem pinyin</button></div>' : '');

    if (q.type === 'mc') {
      body += '<div class="qr-opts' + (q.optZh ? ' is-zh' : '') + '">' + q.opts.map(function (o, oi) {
        return '<button type="button" class="qr-opt" data-oi="' + oi + '"><span class="qr-opt-key">' + 'ABCD'.charAt(oi) + '</span><span class="qr-opt-text' + (q.optZh ? ' hanzi' : '') + '">' + qrEsc(o) + '</span></button>';
      }).join('') + '</div>';
    } else {
      q.placed = [];
      q.bank = qrShuffle(q.words.map(function (w, wi) { return { w: w, id: wi }; }), Math.random);
      body += '<div class="qr-sort-answer hanzi" id="qrSortAnswer"></div><div class="qr-sort-bank" id="qrSortBank"></div>' +
        '<button type="button" class="qr-check" id="qrSortCheck" disabled>Kiểm tra</button>';
    }
    body += '<div class="qr-feedback" id="qrFeedback" role="status" aria-live="polite" hidden></div>';
    card.innerHTML = body;
    card.classList.remove('is-correct-card', 'is-wrong-card');

    if (q.speak) {
      $('#qrListen').addEventListener('click', function () { vpSpeak(q.speak); });
      // May khong co giong Trung (2026-12-15): hien pinyin de van lam duoc, kem nut huong dan cai giong
      var kn = $('#qrKhongNghe');
      var hienPy = function () {
        if (!kn || kn.classList.contains('is-mo')) return;
        kn.classList.add('is-mo');
        kn.innerHTML = '<span class="py-inline">' + qrEsc(q.speakPy) + '</span>' + (window.DocZh && DocZh.huongDan ? '<button type="button" class="qr-kn-hd">Cách bật giọng đọc</button>' : '');
        var hd = kn.querySelector('.qr-kn-hd'); if (hd) hd.addEventListener('click', function () { DocZh.huongDan(); });
      };
      if (kn) {
        kn.querySelector('button').addEventListener('click', hienPy);
        if (window.DocZh && DocZh.coTheNghe && !DocZh.coTheNghe()) hienPy();
      }
      setTimeout(function () { if (qrState && qrState.qs[qrState.i] === q) vpSpeak(q.speak); }, 350);
    }
    if (q.type === 'mc') {
      $all('#qrCard .qr-opt').forEach(function (btn) {
        btn.addEventListener('click', function () { qrAnswer(parseInt(btn.getAttribute('data-oi'), 10)); });
      });
    } else {
      qrRenderSort(q);
      $('#qrSortCheck').addEventListener('click', function () {
        qrAnswer(q.placed.map(function (p) { return p.w; }).join(''));
      });
    }
  }

  function qrRenderSort(q) {
    var ans = $('#qrSortAnswer');
    var bank = $('#qrSortBank');
    ans.innerHTML = q.placed.length ? q.placed.map(function (p, pi) {
      return '<button type="button" class="qr-token is-placed" data-pi="' + pi + '">' + qrEsc(p.w) + '</button>';
    }).join('') : '<span class="qr-sort-empty">Chạm từ bên dưới để xếp câu</span>';
    bank.innerHTML = q.bank.map(function (b, bi) {
      var used = q.placed.some(function (p) { return p.id === b.id; });
      return '<button type="button" class="qr-token" data-bi="' + bi + '"' + (used ? ' disabled' : '') + '>' + qrEsc(b.w) + '</button>';
    }).join('');
    $all('#qrSortAnswer .qr-token').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (qrState.locked) return;
        q.placed.splice(parseInt(btn.getAttribute('data-pi'), 10), 1);
        qrRenderSort(q);
      });
    });
    $all('#qrSortBank .qr-token').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (qrState.locked) return;
        q.placed.push(q.bank[parseInt(btn.getAttribute('data-bi'), 10)]);
        qrRenderSort(q);
      });
    });
    $('#qrSortCheck').disabled = q.placed.length !== q.words.length;
  }

  function qrAnswer(value) {
    var s = qrState;
    if (!s || s.locked || s.finished) return;
    s.locked = true;
    var q = s.qs[s.i];
    var ok = q.type === 'mc' ? value === q.ans : q.type === 'sort' ? xepDung(value, q.answer, q.words, q.alt) : value === q.answer;
    s.answered++;
    var gained = 0;
    if (ok) {
      s.correct++;
      s.combo++;
      s.bestCombo = Math.max(s.bestCombo, s.combo);
      gained = 100 + Math.min(s.combo - 1, 5) * 20;
      s.score += gained;
    } else {
      s.combo = 0;
      s.hearts--;
      s.wrongs.push(q);
    }
    sfxQueue(ok ? 'correct' : 'wrong');
    qrSaveProgress();

    if (q.type === 'mc') {
      $all('#qrCard .qr-opt').forEach(function (btn) {
        var oi = parseInt(btn.getAttribute('data-oi'), 10);
        btn.disabled = true;
        if (oi === q.ans) btn.classList.add('is-right');
        else if (oi === value) btn.classList.add('is-bad');
      });
    } else {
      $all('#qrCard .qr-token').forEach(function (b) { b.disabled = true; });
      $('#qrSortCheck').disabled = true;
      $('#qrSortAnswer').classList.add(ok ? 'is-right' : 'is-bad');
    }
    $('#qrCard').classList.add(ok ? 'is-correct-card' : 'is-wrong-card');

    var rightText = q.type === 'mc' ? q.opts[q.ans] : q.answer;
    var fb = $('#qrFeedback');
    fb.innerHTML =
      '<div class="qr-fb-head">' + (ok ? '✅ Chính xác! <b>+' + gained + '</b>' + (s.combo >= 2 ? ' · 🔥 Combo x' + s.combo : '') : '❌ Chưa đúng, mất 1 mạng') + '</div>' +
      (!ok ? '<div class="qr-fb-answer">Đáp án: <span class="hanzi">' + qrEsc(rightText) + '</span></div>' : '') +
      (q.explain ? '<div class="qr-fb-explain">' + qrEsc(q.explain) + '</div>' : '') +
      '<button type="button" class="qr-next" id="qrNext">' + (s.hearts <= 0 ? 'Xem kết quả' : (s.i + 1 >= s.qs.length ? 'Về đích 🏁' : 'Tiếp tục ➜')) + '</button>';
    fb.hidden = false;
    qrRenderHud();

    // Tieu Han nhay qua chuong ngai (dung) hoac vap nga (sai) roi tien toi
    var runner = $('#qrRunner');
    var obs = $('#quickReviewPractice .qr-obstacle[data-obs="' + s.i + '"]');
    if (runner) {
      runner.classList.remove('is-jump', 'is-trip');
      void runner.offsetWidth;
      runner.classList.add(ok ? 'is-jump' : 'is-trip');
    }
    if (obs) obs.classList.add(ok ? 'is-cleared' : 'is-hit');
    qrPlaceTrack(s.i + 1, true);

    var nextBtn = $('#qrNext');
    nextBtn.focus({ preventScroll: true });
    nextBtn.addEventListener('click', qrNext);
    if (ok && s.hearts > 0) {
      var at = s.i;
      setTimeout(function () { if (qrState === s && s.i === at && s.locked && !s.finished) qrNext(); }, 1600);
    }
  }

  function qrNext() {
    var s = qrState;
    if (!s || s.finished) return;
    if (s.hearts <= 0) { qrFinish('fall'); return; }
    s.i++;
    if (s.i >= s.qs.length) { qrFinish('done'); return; }
    var prevZone = s.qs[s.i - 1].zone;
    var q = s.qs[s.i];
    qrRenderHud();
    if (q.zone !== prevZone) {
      var card = $('#qrCard');
      card.innerHTML = '<div class="qr-zone-banner"><span>' + QR_ZONES[q.zone].icon + '</span><b>Qua ' + QR_ZONES[prevZone].name + '!</b><em>Tiếp theo: ' + QR_ZONES[q.zone].name + '</em></div>';
      setTimeout(function () { if (qrState === s && !s.finished) qrRenderQuestion(); }, 1300);
    } else {
      qrRenderQuestion();
    }
  }

  function qrFinish(reason) {
    var s = qrState;
    if (!s || s.finished) return;
    s.finished = true;
    rsClear('quick', s.lesson);
    qrStop();
    var total = s.qs.length;
    var leftSec = Math.max(0, Math.round((s.endAt - Date.now()) / 1000));
    var timeBonus = reason === 'done' ? leftSec * 2 : 0;
    var heartBonus = reason === 'done' ? s.hearts * 50 : 0;
    s.score += timeBonus + heartBonus;
    var acc = total ? s.correct / total : 0;
    var stars = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : acc >= 0.5 ? 1 : 0;
    var isRecord = qrSaveResult(s.lesson, { correct: s.correct, total: total, score: s.score, stars: stars, reason: reason, answered: s.answered });
    var usedSec = QR_DURATION - leftSec;
    var title = reason === 'done' ? (stars === 3 ? 'Chinh phục Trường Thành!' : 'Về đích rồi!') : reason === 'time' ? 'Hết giờ!' : 'Tiểu Hán bị ngã…';
    var sub = reason === 'done' ? 'Em đã vượt qua tất cả ' + total + ' chướng ngại vật.' :
      reason === 'time' ? 'Em đã vượt ' + s.answered + '/' + total + ' chướng ngại vật trong 10 phút.' :
      'Hết mạng ở chướng ngại vật thứ ' + s.answered + '. Ôn lại các câu sai rồi thử lại nhé!';
    var starHtml = '';
    for (var k = 1; k <= 3; k++) starHtml += '<span class="' + (k <= stars ? 'is-on' : '') + '">★</span>';
    var wrongHtml = s.wrongs.length ? '<div class="qr-review"><h3>Ôn lại câu sai</h3><ol>' + s.wrongs.map(function (q) {
      var right = q.type === 'mc' ? q.opts[q.ans] : q.answer;
      var ask = q.big || q.bigVn || q.wrong || (q.sentence ? q.sentence.pre + '___' + q.sentence.post : '') || (q.quote ? q.quote.zh : '') || q.question || q.speak || q.prompt;
      return '<li><span class="qr-review-kind">' + qrEsc(q.kind) + '</span><span class="hanzi">' + qrEsc(String(ask).replace(/<[^>]+>/g, '')) + '</span><span class="qr-review-ans">→ <b class="hanzi">' + qrEsc(right) + '</b></span>' + (q.explain ? '<small>' + qrEsc(q.explain) + '</small>' : '') + '</li>';
    }).join('') + '</ol></div>' : '<p class="qr-perfect">Không sai câu nào. Tuyệt vời!</p>';

    $('#qrContent').innerHTML =
      '<div class="qr-result">' +
        '<div class="qr-result-hero">' +
          '<div class="qr-result-mascot">' + QR_MASCOT + '</div>' +
          '<div class="qr-stars" aria-label="' + stars + ' trên 3 sao">' + starHtml + '</div>' +
          '<h2>' + title + '</h2><p>' + sub + '</p>' +
          (isRecord ? '<span class="qr-pill is-fire">🏆 Kỷ lục mới!</span>' : '') +
        '</div>' +
        '<div class="qr-stats">' +
          '<div><small>Điểm</small><b>' + s.score.toLocaleString('vi-VN') + '</b></div>' +
          '<div><small>Đúng</small><b>' + s.correct + '/' + total + '</b></div>' +
          '<div><small>Combo dài nhất</small><b>' + s.bestCombo + '</b></div>' +
          '<div><small>Thời gian</small><b>' + Math.floor(usedSec / 60) + ':' + ('0' + (usedSec % 60)).slice(-2) + '</b></div>' +
        '</div>' +
        (timeBonus || heartBonus ? '<p class="qr-bonus">Thưởng về đích: +' + heartBonus + ' (mạng còn lại) · +' + timeBonus + ' (thời gian còn lại)</p>' : '') +
        wrongHtml +
        '<div class="qr-result-actions">' +
          '<button type="button" class="qr-start" id="qrRetry">Chơi lại</button>' +
          '<button type="button" class="qr-ghost" id="qrToLesson">Về bài học</button>' +
        '</div>' +
      '</div>';
    if (stars >= 2) sfxQueue('correct');
    $('#qrRetry').addEventListener('click', function () { qrStartGame(s.lesson, s.qs); });
    $('#qrToLesson').addEventListener('click', function () { showLessonHub(currentHubLevelId, s.lesson); });
    $('#quickReviewPractice').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // O noi bat tren trang bai hoc de vao On tap nhanh
  function qrResumeInfo(lesson) {
    var r = rsGet('quick', lesson);
    if (!r || r.day !== dateKey(new Date()) || !(r.i > 0 && r.i < r.n && r.hearts > 0 && r.leftMs > 1000)) return '';
    return '⏳ Đang dở ' + r.i + '/' + r.n;
  }

  // Bang ron minh hoa: hoang hon tren Van Ly Truong Thanh (nui xa, tuong thanh, thap canh)
  var QR_CANH = '<svg class="qr-entry-canh" viewBox="0 0 640 160" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">' +
    '<defs><linearGradient id="qrTroi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98a"/><stop offset=".6" stop-color="#f3a35f"/><stop offset="1" stop-color="#e0764a"/></linearGradient></defs>' +
    '<rect width="640" height="160" fill="url(#qrTroi)"/>' +
    '<circle cx="470" cy="62" r="30" fill="#fff3cf" opacity=".9"/><circle cx="470" cy="62" r="44" fill="#fff3cf" opacity=".25"/>' +
    '<g fill="#fff8ea" opacity=".75"><ellipse cx="330" cy="34" rx="34" ry="8"/><ellipse cx="352" cy="28" rx="20" ry="9"/><ellipse cx="580" cy="46" rx="30" ry="7"/><ellipse cx="598" cy="40" rx="16" ry="8"/></g>' +
    '<path d="M180 160L260 70L320 118L400 52L470 112L540 64L640 120V160Z" fill="#c9653f" opacity=".55"/>' +
    '<path d="M200 160L290 98L360 132L440 88L520 128L600 96L640 112V160Z" fill="#a8442c" opacity=".8"/>' +
    // tuong thanh uon theo song nui + rang cua
    '<path d="M210 160C260 132 300 118 350 124S440 104 490 112S590 98 640 104V160Z" fill="#7d2616"/>' +
    '<path d="M210 146C260 120 300 108 350 114S440 94 490 102S590 88 640 94" fill="none" stroke="#f2c98c" stroke-width="9"/>' +
    '<path d="M210 146C260 120 300 108 350 114S440 94 490 102S590 88 640 94" fill="none" stroke="#5a1a0e" stroke-width="2.5" stroke-dasharray="7 6" transform="translate(0 -6)"/>' +
    // thap canh vuong co rang cua (kieu Truong Thanh) + linh vat den long dang di tren mat tuong
    qrThap(336, 118, 30, 30) + qrThap(566, 98, 30, 34) +
    '<g class="qr-canh-di"><svg x="500" y="58" width="32" height="38" viewBox="0 0 64 70">' + QR_MASCOT.replace(/^<svg[^>]*>/, '') + '</g>' +
    '</svg>';

  function qrThap(x, day, w, h) {
    var y = day - h, rang = '';
    for (var i = 0; i < 4; i++) rang += '<rect x="' + (x - 2 + i * (w + 4) / 4) + '" y="' + (y - 7) + '" width="' + ((w + 4) / 4 - 2.5) + '" height="7"/>';
    return '<g fill="#f2c98c" stroke="#5a1a0e" stroke-width="2.5" stroke-linejoin="round"><rect x="' + (x - 2) + '" y="' + y + '" width="' + (w + 4) + '" height="' + h + '"/>' + rang + '</g>' +
      '<rect x="' + (x + w / 2 - 3) + '" y="' + (y + 8) + '" width="6" height="11" rx="3" fill="#5a1a0e"/>';
  }

  function qrHubEntryHtml(lesson) {
    var st = qrLessonStats(lesson);
    var dang = qrResumeInfo(lesson);
    var chips = '<span class="qr-chip' + (st.doneToday ? ' is-ok' : '') + '">' + (dang || (st.doneToday ? '✓ Hôm nay đã ôn' : '○ Hôm nay chưa ôn')) + '</span>' +
      (st.streak ? '<span class="qr-chip is-lua">🔥 ' + st.streak + ' ngày liền</span>' : '') +
      (st.best ? '<span class="qr-chip">🏆 Kỷ lục ' + st.best + ' điểm</span>' : '');
    return '<button type="button" class="qr-entry" id="qrEntry">' + QR_CANH +
      '<span class="qr-entry-text">' +
        '<span class="qr-entry-nhan">⚡ 10 phút · <span lang="zh">复习</span> fùxí</span>' +
        '<b>Ôn tập nhanh</b>' +
        '<span class="qr-entry-phu">Vượt Vạn Lý Trường Thành <span lang="zh">长城</span> — ôn toàn bộ bài trong một lượt chơi</span>' +
        '<span class="qr-entry-chips">' + chips + '</span>' +
        '<span class="qr-entry-go">' + (dang ? 'Chơi tiếp' : st.doneToday ? 'Ôn lại' : 'Bắt đầu') + ' <span aria-hidden="true">▶</span></span>' +
      '</span>' +
      '</button>';
  }

  /* ---------------- Am thanh khi lam dung / sai (moi bai hoc, moi cap do) ----------------
     Hai nguon tin hieu, gop lai thanh mot tieng cho moi cau:
     - pgbRecord(): moi dang bai deu ghi dung/sai len thanh tien do qua ham nay (ke ca
       hoi thoai ve lai ca khung khi tra loi);
     - MutationObserver nghe class 'is-correct' / 'is-wrong' / 'mg-shake' cho nhung lan
       chon sai khong duoc ghi (vd. ghep sai trong tro choi ghep tu, khoi dong).
     Am thanh tao bang Web Audio, khong can file. Hoc sinh tat/bat bang nut "Am thanh"
     canh nut Pinyin (luu tren may). */
  var SFX_SCREENS = ['lessonHub', 'warmupPractice', 'workbookPractice', 'vocabPractice', 'flashcardPractice',
    'grammarPractice', 'dialoguePractice', 'listenPractice', 'speakPractice', 'gamePractice',
    'translatePractice', 'resultsPractice', 'quickReviewPractice'];
  var sfxOn = true;
  var sfxCtx = null;
  var sfxPending = null;
  var sfxTimer = null;

  // Mot lan tra loi co the vua goi pgbRecord vua to mau o dap an: gop lai trong 25ms
  // de chi phat mot tieng; co tin hieu "sai" thi uu tien am "sai".
  function sfxQueue(kind) {
    if (sfxMuted) return;
    if (kind === 'wrong') sfxPending = 'wrong';
    else if (sfxPending !== 'wrong') sfxPending = 'correct';
    if (sfxTimer) return;
    sfxTimer = setTimeout(function () {
      var k = sfxPending;
      sfxPending = null;
      sfxTimer = null;
      if (k && !sfxMuted && sfxActive()) sfxPlay(k);
    }, 25);
  }

  function sfxActive() {
    if (!currentHubLesson) return false;
    return SFX_SCREENS.some(function (id) {
      var el = document.getElementById(id);
      return el && !el.hidden;
    });
  }

  function sfxTone(freq, start, dur, type, vol, endFreq) {
    var osc = sfxCtx.createOscillator();
    var gain = sfxCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, start + dur);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(vol, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(gain);
    gain.connect(sfxCtx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.03);
  }

  function sfxPlay(kind) {
    if (!sfxOn) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!sfxCtx) sfxCtx = new AC();
      if (sfxCtx.state === 'suspended') sfxCtx.resume();
      var t = sfxCtx.currentTime + 0.01;
      if (kind === 'correct') {
        // "ting ting" sang, vui tai: La5 roi Mi6, them hoa am nhe cho tron tieng
        sfxTone(880, t, 0.14, 'sine', 0.2);
        sfxTone(1760, t, 0.1, 'sine', 0.05);
        sfxTone(1318.5, t + 0.11, 0.26, 'sine', 0.22);
        sfxTone(2637, t + 0.11, 0.18, 'sine', 0.04);
      } else {
        // "bup" tram, ngan, khong gay giat minh
        sfxTone(220, t, 0.24, 'triangle', 0.24, 140);
      }
    } catch (e) { /* trinh duyet chan am thanh: bo qua */ }
  }

  function initAnswerSounds() {
    var btn = $('#sfxToggle');
    if (!btn) return;
    sfxOn = readJSON(STORAGE_KEYS.sfxOn, true) !== false;

    function applyBtn() {
      btn.setAttribute('aria-pressed', String(sfxOn));
      btn.setAttribute('aria-label', sfxOn ? 'Tắt âm thanh đúng/sai' : 'Bật âm thanh đúng/sai');
    }
    function syncVisibility() {
      // Chi doi khi khac gia tri: nut nam trong #main, gan lai "hidden" giong cu
      // van tao ban ghi thay doi -> observer ben duoi se chay lai mai khong dung.
      var shouldHide = !sfxActive();
      if (btn.hidden !== shouldHide) btn.hidden = shouldHide;
    }
    applyBtn();
    syncVisibility();

    btn.addEventListener('click', function () {
      sfxOn = !sfxOn;
      writeJSON(STORAGE_KEYS.sfxOn, sfxOn);
      applyBtn();
      if (sfxOn) sfxPlay('correct');
    });

    var main = document.getElementById('main') || document.body;
    new MutationObserver(function (records) {
      var screenChanged = false;
      records.forEach(function (r) {
        if (r.attributeName === 'hidden') { screenChanged = true; return; }
        var el = r.target;
        if (!el.classList) return;
        var old = ' ' + (r.oldValue || '') + ' ';
        var newWrong = (el.classList.contains('is-wrong') && old.indexOf(' is-wrong ') === -1) ||
          (el.classList.contains('mg-shake') && old.indexOf(' mg-shake ') === -1);
        var newCorrect = el.classList.contains('is-correct') && old.indexOf(' is-correct ') === -1;
        // Tra loi sai thuong to do o da chon VA to xanh o dung cung luc -> uu tien am "sai"
        if (newWrong) sfxQueue('wrong');
        else if (newCorrect) sfxQueue('correct');
      });
      if (screenChanged) syncVisibility();
    }).observe(main, { subtree: true, attributes: true, attributeFilter: ['class', 'hidden'], attributeOldValue: true });
  }

  function renderStatTiles() {
    var stats = computeProgressStats();
    var wrap = $('#statTiles');
    wrap.innerHTML = '';
    STAT_TILE_DEFS.forEach(function (def) {
      var tile = document.createElement('div');
      tile.className = 'stat-tile';
      if (def.title) tile.title = def.title;
      var v = stats[def.key];
      var label = def.label;
      if (def.key === 'stars' && v === null) { v = '—'; label = 'đăng nhập để tích sao'; }
      tile.innerHTML =
        '<div class="stat-tile-icon ' + def.icon + '"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" width="20" height="20">' + def.svg + '</svg></div>' +
        '<div><strong>' + (typeof v === 'number' ? v.toLocaleString('vi-VN') : v) + '</strong><span>' + label + '</span></div>';
      wrap.appendChild(tile);
    });
    renderBadges();
  }

  /* ---------------- Auth (tai khoan that, phien luu trong localStorage) ---------------- */

  // Nhac dang ky/dang nhap ngay tren trang chu: hoc sinh chua tung dang
  // nhap tren thiet bi nay (hoac phien da het han) se thay banner moi
  // ho dang ky/dang nhap; da dang nhap hop le thi banner tu an, khong
  // lam phien.
  function renderAuthBanner() {
    var banner = $('#authBanner');
    if (!banner) return;
    var auth = readJSON(STORAGE_KEYS.auth, null);
    banner.hidden = !!auth;
  }

  function renderUserChip() {
    var auth = readJSON(STORAGE_KEYS.auth, null);
    var name = auth && auth.user ? (auth.user.name || auth.user.email) : 'Khách';
    $('#userName').textContent = name;
    $('#userAvatar').textContent = name.trim().charAt(0).toUpperCase();
    veHinhDaiDien(auth);
    renderHomeHead();
  }

  // Hinh dai dien tu ghep (/tai-khoan, hinh-dai-dien.js nap luoi): nut tron tren thanh tren + o ten o menu ben.
  // Chua ghep -> hinh may tu chon theo ma tai khoan (bam vao de ghep). Moi phien dong bo 1 lan tu may chu (doi may van thay).
  function veHinhDaiDien(auth) {
    var uid = auth && auth.user && auth.user.id, nut = $('#topHdd');
    if (!nut) return;
    if (!uid || !auth.token) { nut.hidden = true; return; }
    function ve() {
      var hs = readJSON('hyv_ho_so', null);
      if (hs && hs.uid !== uid) hs = null;
      var H = window.HinhDaiDien, cfg = hs && hs.avatar ? hs.avatar : H.macDinh(uid.slice(0, 8));
      nut.innerHTML = H.ve(cfg, { co: 34 });
      nut.hidden = false;
      var av = $('#userAvatar');
      if (av) { av.innerHTML = H.ve(cfg, { co: 36 }); av.classList.add('co-hdd'); }
      if (hs && hs.bietDanh) $('#userName').textContent = hs.bietDanh;
    }
    (window.HinhDaiDien ? Promise.resolve() : napScript('/js/hinh-dai-dien.js')).then(function () { if (window.HinhDaiDien) ve(); });
    var daDong = '';
    try { daDong = sessionStorage.getItem('hyv_ho_so_dong') || ''; } catch (e) { /* bo qua */ }
    if (daDong === uid) return;
    try { sessionStorage.setItem('hyv_ho_so_dong', uid); } catch (e) { /* bo qua */ }
    fetch('/api/ho-so', { headers: { 'Authorization': 'Bearer ' + auth.token } }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d) return;
      writeJSON('hyv_ho_so', { uid: uid, bietDanh: d.bietDanh || '', avatar: d.avatar || null, ms: Date.now() });
      if (window.HinhDaiDien) ve();
    }).catch(function () { /* bo qua */ });
  }

  // O chon "Cap do dang hoc" khi dang ky: du moi cap trong APP_DATA.levels (ca HSK 3.0
  // va HSK 4–6). Chon san: cap cua bai em vua hoc > ket qua "Minh nen hoc cap nao?" > bai gan nhat.
  function fillRegisterLevel(preferId) {
    var sel = $('#registerLevel');
    if (!sel) return;
    var levels = (typeof APP_DATA !== 'undefined' && APP_DATA.levels) || [];
    if (levels.length && sel.getAttribute('data-filled') !== '1') {
      sel.innerHTML = levels.map(function (l) {
        return '<option value="' + lbEsc(l.id) + '">' + lbEsc(PRACTICE_LEVEL_LABEL[l.id] || l.name) + '</option>';
      }).join('');
      sel.setAttribute('data-filled', '1');
    }
    var pick = readJSON(LEVEL_PICK_KEY, null);
    var last = getLastLesson();
    var cands = [preferId, pick && pick.id, last && last.levelId];
    for (var i = 0; i < cands.length; i++) {
      if (cands[i] && sel.querySelector('option[value="' + cands[i] + '"]')) { sel.value = cands[i]; return; }
    }
  }

  var openAuthModal = function () {}; // gan trong initAuth

  function initAuth() {
    var overlay = $('#authModal');
    var closeBtn = $('#authModalClose');
    var sidebarUserBtn = $('#sidebarUserBtn');
    var authBannerRegisterBtn = $('#authBannerRegister');
    var authBannerLoginBtn = $('#authBannerLogin');

    function openModal(tab, levelId) {
      overlay.classList.add('is-open');
      if (tab === 'register') fillRegisterLevel(levelId);
      setAuthTab(tab || 'login');
      var firstInput = $('#' + tab + 'Panel') ? $('#' + tab + 'Panel input') : $('#loginPanel input');
      if (firstInput) setTimeout(function () { firstInput.focus(); }, 50);
    }
    function closeModal() {
      overlay.classList.remove('is-open');
    }
    openAuthModal = openModal;

    if (authBannerRegisterBtn) authBannerRegisterBtn.addEventListener('click', function () { openModal('register'); });
    if (authBannerLoginBtn) authBannerLoginBtn.addEventListener('click', function () { openModal('login'); });

    // Trang khac gui toi dang nhap kem ?ve=<duong dan> (vd /?ve=%2Fkhoa-hoc#dang-nhap): dang nhap / dang ky
    // xong thi dua em ve lai dung trang do. Chi nhan duong dan cung trang web (bat dau "/", khong "//").
    var veTrang = (function () {
      var v = '';
      try { v = new URLSearchParams(location.search).get('ve') || ''; } catch (e) { return ''; }
      if (!v) return '';
      try {
        var conLai = new URLSearchParams(location.search);
        conLai.delete('ve');
        var qs = conLai.toString();
        history.replaceState(history.state, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
      } catch (e) { /* ignore */ }
      if (v.charAt(0) !== '/' || v.charAt(1) === '/' || /[\\\s]/.test(v)) return '';
      try {
        var u = new URL(v, location.origin);
        if (u.origin !== location.origin) return '';
        var dich = u.pathname + u.search + u.hash;
        return dich === '/' ? '' : dich;
      } catch (e) { return ''; }
    })();
    function veLaiTrangTruoc() {
      if (!veTrang) return;
      var dich = veTrang;
      veTrang = '';
      // de dong bo tien do vua gop xong roi moi roi trang
      setTimeout(function () { rsFlush(true); location.href = dich; }, 1500);
    }

    // Nut 'Dang nhap' trong khung Tin nhan / Tro ly AI o cac trang khac dan ve /#dang-nhap
    function openLoginFromHash() {
      // Link trong email dat lai mat khau: mo thang khung "Quen mat khau"
      if (location.hash === '#quen-mat-khau') {
        openModal('forgot');
        try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
        return;
      }
      if (location.hash !== '#dang-nhap') return;
      // da chu dong bam Dang nhap: khong tu mo them khung Dang ky ben duoi nua
      try { sessionStorage.setItem(STORAGE_KEYS.authPrompted, '1'); } catch (e) { /* ignore */ }
      openModal('login');
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
    }
    openLoginFromHash();
    window.addEventListener('hashchange', openLoginFromHash);

    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
    });

    function setAuthTab(tab) {
      // Doi tab / mo lai: cuon khung ve dau (khung dai cuon trong lop phu)
      overlay.scrollTop = 0;
      $all('.auth-tab').forEach(function (t) {
        t.classList.toggle('is-active', t.getAttribute('data-auth') === tab);
      });
      $all('.auth-panel').forEach(function (p) {
        p.classList.toggle('is-active', p.getAttribute('data-auth-panel') === tab);
      });
      // Quen mat khau / tai khoan: an hang tab Dang nhap – Dang ky
      var tabs = $('.auth-tabs');
      if (tabs) tabs.hidden = tab === 'forgot' || tab === 'account';
      if (tab === 'forgot') {
        $('#authModalTitle').textContent = 'Quên mật khẩu';
        $('#authModalSub').textContent = 'Không sao cả! Làm theo 3 bước dưới đây để đặt mật khẩu mới.';
        var em = ($('#loginEmail').value || '').trim();
        if (em && !$('#forgotNhap').value) $('#forgotNhap').value = em;
        if (em && !$('#resetEmail').value) $('#resetEmail').value = em;
      } else if (tab === 'account') {
        var au = readJSON(STORAGE_KEYS.auth, null);
        $('#authModalTitle').textContent = 'Tài khoản của em';
        $('#authModalSub').textContent = 'Đổi mật khẩu hoặc đăng xuất.';
        $('#accountInfo').innerHTML = au && au.user ? '👤 <b>' + lbEsc(au.user.name || '') + '</b><br><span>' + lbEsc(au.user.email || '') + '</span>' : '';
        $('#changePwOk').hidden = true;
        bvTaiKhoan();
      } else if (tab === 'lop') {
        $('#authModalTitle').textContent = 'Đăng nhập bằng mã lớp';
        $('#authModalSub').textContent = 'Không cần nhớ email: nhập mã lớp, bấm tên em, rồi nhập mật khẩu.';
      } else if (tab === 'register') {
        $('#authModalTitle').textContent = 'Tạo tài khoản học sinh';
        $('#authModalSub').textContent = 'Đăng ký để lưu tiến độ học và chuỗi ngày học của em.';
      } else {
        $('#authModalTitle').textContent = 'Chào mừng trở lại';
        $('#authModalSub').textContent = 'Đăng nhập để tiếp tục hành trình học tiếng Trung của em.';
      }
    }

    $all('.auth-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var t = tab.getAttribute('data-auth');
        if (t === 'register') fillRegisterLevel();
        setAuthTab(t);
      });
    });
    $all('[data-auth-switch]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var t = link.getAttribute('data-auth-switch');
        if (t === 'register') fillRegisterLevel();
        setAuthTab(t);
      });
    });

    function setSession(token, user, progress) {
      writeJSON(STORAGE_KEYS.auth, { token: token, user: user });
      var baiDo = readJSON(LAST_LESSON_KEY, null);
      if (baiDo && !baiDo.uid && user && user.id) { baiDo.uid = user.id; writeJSON(LAST_LESSON_KEY, baiDo); }
      renderUserChip();
      renderAuthBanner();
      if (progress) mergeProgressFromServer(progress);
      syncProgressToServer();
      loadAssignments();
      // ve lai the "Hoc tiep" theo tai khoan vua vao
      try { renderTaskCard(); } catch (e) { /* bo qua */ }
    }

    function setFormError(form, message) {
      var errEl = form.querySelector('.form-error');
      if (!errEl) {
        errEl = document.createElement('p');
        errEl.className = 'form-error';
        form.insertBefore(errEl, form.querySelector('button[type="submit"]'));
      }
      errEl.textContent = message || '';
      errEl.hidden = !message;
    }

    $('#loginPanel').addEventListener('submit', function (e) {
      e.preventDefault();
      var form = e.target;
      var email = $('#loginEmail').value.trim();
      var password = $('#loginPassword').value;
      setFormError(form, '');
      fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, password: password })
      }).then(function (r) { return r.json().then(function (data) { return { ok: r.ok, data: data }; }); })
        .then(function (res) {
          if (!res.ok) { setFormError(form, res.data.error || 'Đăng nhập thất bại.'); return; }
          setSession(res.data.token, res.data.user, res.data.progress);
          closeModal();
          showToast('Đăng nhập thành công! Chào mừng trở lại, ' + res.data.user.name + '.');
          veLaiTrangTruoc();
        })
        .catch(function () { setFormError(form, 'Không kết nối được máy chủ, thử lại sau.'); });
    });

    $('#registerPanel').addEventListener('submit', function (e) {
      e.preventDefault();
      var form = e.target;
      var name = $('#registerName').value.trim();
      var email = $('#registerEmail').value.trim();
      var password = $('#registerPassword').value;
      var level = $('#registerLevel').value;
      setFormError(form, '');
      fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, email: email, password: password, level: level })
      }).then(function (r) { return r.json().then(function (data) { return { ok: r.ok, data: data }; }); })
        .then(function (res) {
          if (!res.ok) { setFormError(form, res.data.error || 'Đăng ký thất bại.'); return; }
          // Tai khoan moi: xoa "bai dang hoc do" con sot tren may de trang chu hien
          // "Bat dau hoc" cho em tu chon cap do, khong tu nhay vao bai cua nguoi khac.
          // Rieng khi em vua hoc xong 1 buoc roi bam "Tao tai khoan" thi giu bai em dang hoc.
          if (!dangKyTuBuoc) {
            try { localStorage.removeItem(LAST_LESSON_KEY); localStorage.removeItem(RESUME_KEY); } catch (e2) { /* bo qua */ }
          }
          dangKyTuBuoc = false;
          setSession(res.data.token, res.data.user, res.data.progress);
          closeModal();
          showToast('Tạo tài khoản thành công! Chào mừng ' + res.data.user.name + '.');
          veLaiTrangTruoc();
        })
        .catch(function () { setFormError(form, 'Không kết nối được máy chủ, thử lại sau.'); });
    });

    // ---- Dang nhap bang ma lop: ma lop -> chon ten -> mat khau ----
    // bo dau de tim ten khong can go dau
    function foldVnAuth(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }
    var lopDn = { code: '', roster: [], rid: '' };
    function lopLoi(id, msg) { var e = $(id); e.textContent = msg || ''; e.hidden = !msg; }
    function veLopDs() {
      var q = foldVnAuth($('#lopTim').value || '');
      $('#lopDs').innerHTML = lopDn.roster.filter(function (r) {
        return !q || foldVnAuth(r.name).indexOf(q) !== -1 || String(r.stt) === q.trim();
      }).map(function (r) {
        // r.stt: so thu tu trong so cua co — 2 ban trung ten nhin so de chon dung
        return '<li><button type="button" class="auth-lop-ten' + (r.coTk ? '' : ' is-chua') + '" data-lop-rid="' + lbEsc(r.id) + '">' + (r.stt ? '<b class="ten-stt">' + r.stt + '.</b> ' : '') + lbEsc(r.name) +
          (r.coTk ? '' : ' <small>· chưa có tài khoản</small>') + '</button></li>';
      }).join('') || '<li class="auth-lop-trong">Không thấy tên em? Báo thầy cô nhé.</li>';
    }
    $('#lopMaForm').addEventListener('submit', function (e) {
      e.preventDefault();
      lopLoi('#lopMaErr', '');
      var code = $('#lopMa').value.trim();
      fetch('/api/auth/lop-ds', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code: code }) })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (!res.ok) { lopLoi('#lopMaErr', res.d.error || 'Không tìm được lớp.'); return; }
          lopDn.code = code; lopDn.roster = res.d.roster || [];
          $('#lopTen').innerHTML = '👋 Lớp <b>' + lbEsc(res.d.class.name) + '</b> — bấm vào <b>tên của em</b>:';
          $('#lopTim').value = '';
          veLopDs();
          $('#lopChon').hidden = false;
          $('#lopMkForm').hidden = true;
        })
        .catch(function () { lopLoi('#lopMaErr', 'Không kết nối được máy chủ, thử lại sau.'); });
    });
    $('#lopTim').addEventListener('input', veLopDs);
    $('#lopDs').addEventListener('click', function (e) {
      var b = e.target.closest('[data-lop-rid]');
      if (!b) return;
      var r = lopDn.roster.filter(function (x) { return x.id === b.getAttribute('data-lop-rid'); })[0];
      if (!r) return;
      if (!r.coTk) { lopLoi('#lopMaErr', 'Tên "' + r.name + '" chưa gắn tài khoản. Lần đầu em đăng nhập (hoặc đăng ký) bằng email, nhập mã lớp và chọn tên mình — từ lần sau đăng nhập bằng mã lớp được.'); return; }
      lopLoi('#lopMaErr', '');
      lopDn.rid = r.id;
      $('#lopTenEm').textContent = r.name;
      $('#lopChon').hidden = true;
      $('#lopMkForm').hidden = false;
      lopLoi('#lopMkErr', '');
      $('#lopMk').value = '';
      setTimeout(function () { $('#lopMk').focus(); }, 50);
    });
    $('#lopDoiTen').addEventListener('click', function (e) {
      e.preventDefault();
      $('#lopMkForm').hidden = true;
      $('#lopChon').hidden = false;
    });
    $('#lopMkForm').addEventListener('submit', function (e) {
      e.preventDefault();
      lopLoi('#lopMkErr', '');
      fetch('/api/auth/login-lop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: lopDn.code, rosterId: lopDn.rid, password: $('#lopMk').value })
      }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (!res.ok) { lopLoi('#lopMkErr', res.d.error || 'Đăng nhập thất bại.'); return; }
          setSession(res.d.token, res.d.user, res.d.progress);
          closeModal();
          showToast('Đăng nhập thành công! Chào mừng trở lại, ' + res.d.user.name + '.');
          veLaiTrangTruoc();
        })
        .catch(function () { lopLoi('#lopMkErr', 'Không kết nối được máy chủ, thử lại sau.'); });
    });

    // ---- Quen mat khau: gui yeu cau cho co ----
    $('#forgotReqForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var form = e.target, nhap = $('#forgotNhap').value.trim(), ok = $('#forgotReqOk');
      setFormError(form, '');
      ok.hidden = true;
      fetch('/api/auth/forgot', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nhap: nhap }) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (x) {
          if (!x.ok) { setFormError(form, x.d.error || 'Chưa gửi được, thử lại nhé.'); return; }
          ok.hidden = false;
          ok.innerHTML = x.d.kenh === 'email'
            ? '📧 Nếu email này đã đăng ký, <b>mã 6 số</b> vừa được gửi vào hộp thư của em (xem cả mục <b>Thư rác / Spam</b>). Mã dùng được 1 giờ. Không thấy email thì báo cô nhé.'
            : '✅ Đã gửi yêu cầu cho cô. Khi nhận được <b>mã 6 số</b>, em nhập vào ô bên dưới nhé (mã dùng được 48 giờ).';
          if (nhap.indexOf('@') > 0 && !$('#resetEmail').value) $('#resetEmail').value = nhap;
        })
        .catch(function () { setFormError(form, 'Không kết nối được máy chủ, thử lại sau.'); });
    });
    // ---- Quen mat khau: nhap ma + mat khau moi ----
    $('#forgotResetForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var form = e.target, pw = $('#resetPw').value;
      setFormError(form, '');
      if (pw !== $('#resetPw2').value) { setFormError(form, 'Hai lần nhập mật khẩu mới chưa giống nhau.'); return; }
      fetch('/api/auth/reset', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: $('#resetEmail').value.trim(), ma: $('#resetMa').value, password: pw })
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (x) {
          if (!x.ok) { setFormError(form, x.d.error || 'Chưa đổi được, thử lại nhé.'); return; }
          setSession(x.d.token, x.d.user, x.d.progress);
          form.reset();
          closeModal();
          showToast('Đã đặt mật khẩu mới! Chào mừng trở lại, ' + x.d.user.name + '. Em nhớ ghi lại mật khẩu nhé.');
          veLaiTrangTruoc();
        })
        .catch(function () { setFormError(form, 'Không kết nối được máy chủ, thử lại sau.'); });
    });
    // ---- Tai khoan: doi mat khau ----
    $('#changePwForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var form = e.target, moi = $('#changePwNew').value, ok = $('#changePwOk');
      var au = readJSON(STORAGE_KEYS.auth, null);
      setFormError(form, '');
      ok.hidden = true;
      if (!au) return;
      if (moi !== $('#changePwNew2').value) { setFormError(form, 'Hai lần nhập mật khẩu mới chưa giống nhau.'); return; }
      fetch('/api/auth/change-password', {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + au.token },
        body: JSON.stringify({ cu: $('#changePwOld').value, moi: moi })
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (x) {
          if (!x.ok) { setFormError(form, x.d.error || 'Chưa đổi được, thử lại nhé.'); return; }
          // phien cu bi huy de may khac phai dang nhap lai; giu dang nhap tren may nay bang phien moi
          au.token = x.d.token;
          writeJSON(STORAGE_KEYS.auth, au);
          form.reset();
          ok.hidden = false;
          ok.textContent = '✅ Đã đổi mật khẩu. Các máy khác sẽ cần đăng nhập lại bằng mật khẩu mới.';
        })
        .catch(function () { setFormError(form, 'Không kết nối được máy chủ, thử lại sau.'); });
    });
    // ---- Tai khoan: cho phep hien ten tren Bang vang HSK (bang-vang.js) — mac dinh tat, doc lai tu may chu moi lan mo ----
    var bvO = $('#accountBangVang'), bvTb = $('#accountBangVangTb');
    function bvGoi(body) {
      var au = readJSON(STORAGE_KEYS.auth, null);
      if (!au || !au.token) return Promise.reject(new Error('Em cần đăng nhập.'));
      return fetch('/api/bang-vang/toi', {
        method: body ? 'POST' : 'GET',
        headers: Object.assign({ 'Authorization': 'Bearer ' + au.token }, body ? { 'Content-Type': 'application/json' } : {}),
        body: body ? JSON.stringify(body) : undefined
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { if (!r.ok) throw new Error(d.error || 'Chưa lưu được, thử lại nhé.'); return d; }); });
    }
    function bvTaiKhoan() {
      if (!bvO) return;
      bvO.checked = false; bvO.disabled = true; bvTb.textContent = '';
      bvGoi().then(function (d) { bvO.checked = !!d.dongY; }).catch(function () { bvTb.textContent = 'Chưa tải được, mở lại sau nhé.'; })
        .then(function () { bvO.disabled = false; });
    }
    if (bvO) bvO.addEventListener('change', function () {
      var on = bvO.checked;
      bvO.disabled = true; bvTb.textContent = 'Đang lưu…';
      bvGoi({ dongY: on }).then(function (d) {
        bvO.checked = !!d.dongY;
        bvTb.textContent = d.dongY ? '✅ Đã bật. Lần tới em đạt đề thi thử, tên em sẽ lên Bảng vàng.' : 'Đã tắt. Tên em không hiện trên Bảng vàng nữa.';
      }).catch(function (er) { bvO.checked = !on; bvTb.textContent = '⚠️ ' + er.message; })
        .then(function () { bvO.disabled = false; });
    });
    $('#accountLogout').addEventListener('click', function () {
      if (!window.confirm('Đăng xuất khỏi tài khoản?')) return;
      closeModal();
      dangXuat();
    });

    sidebarUserBtn.addEventListener('click', function () {
      if (readJSON(STORAGE_KEYS.auth, null)) openModal('account');
      else openModal('login');
    });

    function dangXuat() {
      var auth = readJSON(STORAGE_KEYS.auth, null);
      if (auth) {
        // Tien do thuoc ve tai khoan nay: gui not len may chu (khi phien con hieu luc),
        // huy phien, roi XOA khoi may — may dung chung (lop hoc, dien thoai gia dinh)
        // thi ban dang nhap sau khong bi gop nham chuoi ngay hoc / diem cua ban truoc.
        var tokenCu = auth.token;
        clearTimeout(syncProgressTimer);
        rsFlush(true);
        var guiNot = Promise.resolve(doSyncProgressToServer()).catch(function () {});
        xoaTienDoTrenMay();
        localStorage.removeItem(STORAGE_KEYS.auth); baoDoiDangNhap();
        renderUserChip();
        renderAuthBanner();
        assignState = null;
        assignPick = null;
        renderAssignCard();
        showToast('Đã đăng xuất.');
        var taiLai = function () { location.reload(); };
        guiNot.then(function () {
          if (!tokenCu) return;
          return fetch('/api/auth/logout', { method: 'POST', headers: { 'Authorization': 'Bearer ' + tokenCu } }).catch(function () {});
        }).then(function () { setTimeout(taiLai, 500); });
        setTimeout(taiLai, 4000); // mang cham: van tai lai de man hinh sach du lieu cu
      }
    }

    renderUserChip();
    syncProgressToServer();
    // Khong tu mo khung dang ky khi khach vua vao (trang chu hua "hoc thu khong can dang ky"):
    // loi moi tao tai khoan hien sau khi em hoc xong 1 buoc (moiDangKySauBuoc).
  }

  /* ---------------- Lop hoc & bai tap duoc giao ----------------
     Hoc sinh nhap ma lop 1 lan; trang chu hien cac bai giao vien giao kem han nop
     va trang thai. "Da lam" = da lam Kiem tra cuoi cua bai (may chu ghi thoi diem
     khi dong bo diem; trong luc cho dong bo thi doc diem tren may de hien ngay). */
  var assignState = null;     // { class, assignments } tu /api/class/me
  var assignJoinOpen = false; // dang mo o nhap ma lop (khi da co lop va muon doi lop)
  var assignShowDone = false;

  function assignEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function lessonByUrl(url) {
    var all = (APP_DATA && APP_DATA.lessons) || {};
    for (var lv in all) {
      var hit = (all[lv] || []).filter(function (l) { return l.fullPageUrl === url; })[0];
      if (hit) return { levelId: lv, lesson: hit };
    }
    return null;
  }
  function levelLabel(id) {
    var l = (APP_DATA.levels || []).filter(function (x) { return x.id === id; })[0];
    return l ? l.name : id;
  }
  // /#bang-lop (nut Cach tinh o trang Khoa hoc): mo the lop o tab Bang lop khi tai xong lop
  var muonBangLop = location.hash === '#bang-lop';
  function cuonBangLop() {
    if (!muonBangLopCuon) return; muonBangLopCuon = false;
    setTimeout(function () { var c = document.getElementById('assignCard'), k = c && (c.querySelector('.ab-tk') || c); if (k) try { k.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { k.scrollIntoView(); } }, 300);
  }
  var muonBangLopCuon = muonBangLop;
  function loadAssignments() {
    var auth = readJSON(STORAGE_KEYS.auth, null);
    if (!auth || !auth.token) { assignState = null; assignPick = null; assignJoinOpen = false; renderAssignCard(); return; }
    fetch('/api/class/me', { headers: { 'Authorization': 'Bearer ' + auth.token } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { if (d) { assignState = d; if (assignPick && assignPick.mode === 'claim') assignPick = null; if (muonBangLop && d.class) { muonBangLop = false; assignView = 'board'; } renderAssignCard(); if (assignView === 'board') cuonBangLop(); } })
      .catch(function () {});
  }
  // Trang thai hien thi: neu may nay da co diem Kiem tra cuoi ma may chu chua kip ghi thi coi nhu da lam
  // Ten cac phan cua bai (giong khoa diem trong lessonScores)
  var ASSIGN_PART_LABEL = {
    warmup: 'Khởi động', vocab: 'Từ vựng', flash: 'Thẻ nhớ', grammar: 'Ngữ pháp', dialog: 'Hội thoại',
    roleplay: 'Nhập vai', listen: 'Nghe', game: 'Luyện tập', speak: 'Nói', translate: 'Dịch',
    workbook: 'Sách bài tập', page: 'Trang bài', final: 'Kiểm tra cuối'
  };
  function assignParts(a) { return a.parts && a.parts.length ? a.parts : ['final']; }
  // Bam vao bai duoc giao -> mo thang phan do (khong phai vao muc luc bai roi tu tim)
  var ASSIGN_PART_OPEN = {
    warmup: function (l, s) { showWarmupPractice(l, s); },
    vocab: function (l, s) { showVocabPractice(l, s); },
    flash: function (l, s) { showFlashcardPractice(l, s); },
    grammar: function (l, s) { showGrammarPractice(l, s); },
    dialog: function (l, s) { showDialoguePractice(l, s); },
    roleplay: function (l, s) { showDialoguePractice(l, s); },
    listen: function (l, s) { showListenPractice(l, s); },
    game: function (l, s) { showGamePractice(l, s); },
    speak: function (l, s) { showSpeakPractice(l, s); },
    translate: function (l, s) { showTranslatePractice(l, s); },
    workbook: function (l, s) { showWorkbookPractice(l, s); },
    final: function (l, s) { showFinalPractice(l, s); }
  };
  // Mo phan chua lam dau tien cua bai duoc giao; het roi thi ve muc luc bai
  function openAssignment(a) {
    var info = lessonByUrl(a.lessonUrl);
    if (!info) return;
    var scores = getLessonScores({ fullPageUrl: a.lessonUrl }) || {};
    var need = assignParts(a).filter(function (p) { return ASSIGN_PART_OPEN[p]; });
    var next = need.filter(function (p) { return !partDoneLocal(scores, p); })[0] || need[0];
    if (next && (need.length > 1 || next !== 'final' || a.parts && a.parts.length)) {
      pathState = null;
      currentHubLevelId = info.levelId;
      currentHubLesson = info.lesson;
      writeJSON(LAST_LESSON_KEY, { levelId: info.levelId, url: info.lesson.fullPageUrl, uid: currentUserId() });
      ASSIGN_PART_OPEN[next](info.levelId, info.lesson);
      return;
    }
    showLessonHub(info.levelId, info.lesson);
  }
  // Phan nay da lam chua — doc diem luu tren may (may chu cap nhat sau khi dong bo)
  function partDoneLocal(scores, part) {
    var v = null;
    if (part === 'workbook') {
      Object.keys(scores).forEach(function (k) { if (k.indexOf('workbook') === 0) v = v || scores[k]; });
    } else if (part === 'page') {
      Object.keys(scores).forEach(function (k) { if (k.indexOf('page-') === 0) v = v || scores[k]; });
    } else {
      v = scores[part];
    }
    if (!v) return false;
    if (v.done) return true;
    if (typeof v.total === 'number') return v.total > 0;
    return Object.keys(v).length > 0; // vd game: { match: {...} }
  }
  function assignStatus(a) {
    if (a.status === 'done' || a.status === 'late') return a;
    var scores = getLessonScores({ fullPageUrl: a.lessonUrl }) || {};
    var need = assignParts(a);
    var have = need.filter(function (p) { return partDoneLocal(scores, p); });
    if (have.length < need.length) return Object.assign({}, a, { doneParts: Math.max(a.doneParts || 0, have.length), need: need.length });
    return Object.assign({}, a, { status: Date.now() <= a.dueMs ? 'done' : 'late', doneParts: need.length, need: need.length });
  }
  function dueText(a) {
    var d = new Date(a.dueMs).toLocaleDateString('vi-VN', { weekday: 'short', day: '2-digit', month: '2-digit', timeZone: 'Asia/Ho_Chi_Minh' });
    if (a.status === 'done' || a.status === 'late') return 'Hạn ' + d;
    // so ngay lich (gio VN) giua hom nay va ngay het han
    var vnDay = function (ms) { return Math.floor((ms + 7 * 3600000) / 86400000); };
    var days = vnDay(a.dueMs) - vnDay(Date.now());
    if (a.dueMs < Date.now()) return 'Hạn ' + d + ' · quá hạn ' + Math.max(1, -days) + ' ngày';
    if (days === 0) return 'Hạn hôm nay · còn ' + Math.max(1, Math.floor((a.dueMs - Date.now()) / 3600000)) + ' giờ';
    if (days === 1) return 'Hạn ngày mai (' + d + ')';
    return 'Hạn ' + d + ' · còn ' + days + ' ngày';
  }
  // "Cần làm: Từ vựng · Luyện tập" — phan nao xong thi co dau tich
  function partsHtml(a, isDone) {
    var scores = getLessonScores({ fullPageUrl: a.lessonUrl }) || {};
    var need = assignParts(a);
    if (need.length === 1 && need[0] === 'final') {
      return isDone ? '' : '<div class="assign-parts">Cần làm: <b>cả bài</b> — xong khi làm <b>Bước 7 · Kiểm tra cuối bài</b></div>';
    }
    var done = need.filter(function (p) { return partDoneLocal(scores, p); }).length;
    return '<div class="assign-parts"><span class="assign-parts-label">Cần làm <b>' + done + '/' + need.length + ' phần</b>:</span>' +
      need.map(function (p) {
        var ok = partDoneLocal(scores, p);
        return '<button type="button" class="assign-part' + (ok ? ' is-ok' : '') + '" data-part="' + assignEsc(p) + '" data-part-url="' + assignEsc(a.lessonUrl) + '">' + (ok ? '✓ ' : '') + assignEsc(ASSIGN_PART_LABEL[p] || p) + '</button>';
      }).join('') + '</div>';
  }

  var ASSIGN_CHIP = {
    todo: ['is-todo', '⏳ Chưa làm'],
    overdue: ['is-overdue', '⚠️ Quá hạn'],
    done: ['is-done', '✅ Đã làm'],
    late: ['is-late', '🕘 Nộp muộn']
  };

  function joinFormHtml(hasClass) {
    return '<form class="assign-join' + (hasClass ? ' lop-doi-o' : '') + '" id="assignJoinForm">' +
      '<label for="assignCode">' + (hasClass ? 'Nhập mã lớp khác để vào lớp đó' : 'Mã lớp') + '</label>' +
      '<div class="assign-join-row"><input id="assignCode" autocomplete="off" autocapitalize="characters" maxlength="12" placeholder="VD: K7M2QX" required>' +
      '<button type="submit" class="btn btn-primary">Vào lớp</button>' +
      (hasClass ? '<button type="button" class="btn btn-ghost" id="assignJoinCancel">Huỷ</button>' : '') + '</div>' +
      '<p class="assign-join-err" id="assignJoinErr" hidden></p>' +
      (!hasClass ? '' : '<div class="lop-roi" id="lopRoi">' + (!lopRoiHoi
        ? '<span>Chưa có mã lớp mới?</span><button type="button" class="lop-roi-nut" id="lopRoiMo">Rời lớp này</button>'
        : '<p><b>Rời lớp ' + assignEsc(assignState.class.name) + '?</b> Em sẽ không thấy bài tập và bảng điểm của lớp nữa. Bài em đã học và số sao vẫn còn. Muốn quay lại thì nhập mã lớp này.</p>' +
          '<div class="lop-roi-act"><button type="button" class="btn btn-primary" id="lopRoiOk">Rời lớp</button><button type="button" class="btn btn-ghost" id="lopRoiThoi">Ở lại</button></div>') + '</div>') +
      '</form>';
  }
  var lopRoiHoi = false; // dang hoi lai "Roi lop ...?"
  // Vua doi / roi lop: bo het du lieu lop cu tren trang roi tai lai
  function lopDaDoi() {
    assignPick = null; assignPickFilter = ''; assignJoinOpen = false; lopRoiHoi = false; assignView = 'mine'; assignShowDone = false;
    loadAssignments();
    if (window.HyvKhh && window.HyvKhh.taiLai) window.HyvKhh.taiLai();
  }
  function bindRoi(box) {
    var mo = $('#lopRoiMo', box), thoi = $('#lopRoiThoi', box), ok = $('#lopRoiOk', box);
    function ve(hoi) { var ma = $('#assignCode', box).value; lopRoiHoi = hoi; renderAssignCard(); $('#assignCode', box).value = ma; var n = $(hoi ? '#lopRoiThoi' : '#lopRoiMo', box); if (n) n.focus(); }
    if (mo) mo.addEventListener('click', function () { ve(true); });
    if (thoi) thoi.addEventListener('click', function () { ve(false); });
    if (ok) ok.addEventListener('click', function () {
      var err = $('#assignJoinErr', box);
      ok.disabled = true;
      assignPost('/api/class/leave', {}).then(function (res) {
        if (!res.ok) { ok.disabled = false; err.textContent = res.d.error || 'Chưa rời được lớp, thử lại nhé.'; err.hidden = false; return; }
        showToast('Em đã rời lớp. Có mã lớp mới thì nhập ở đây nhé.');
        lopDaDoi();
      }).catch(function () { ok.disabled = false; err.textContent = 'Không kết nối được máy chủ, thử lại sau.'; err.hidden = false; });
    });
  }

  var assignView = 'mine';  // 'mine' = bai cua em, 'board' = bang lop
  var assignPick = null;    // { mode: 'join'|'claim', code, cls, roster } khi dang chon ten trong danh sach lop
  var assignPickFilter = '';

  function assignAuth() {
    var auth = readJSON(STORAGE_KEYS.auth, null);
    return auth && auth.token ? auth : null;
  }
  function assignPost(url, body) {
    var auth = assignAuth();
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (auth ? auth.token : '') },
      body: JSON.stringify(body)
    }).then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); });
  }
  // Bo dau de tim ten khong can go dau
  function foldVn(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); }

  function pickHtml() {
    var p = assignPick;
    var q = foldVn(assignPickFilter);
    var list = p.roster.filter(function (r) { return !q || foldVn(r.name).indexOf(q) !== -1 || String(r.stt) === q.trim(); });
    return '<div class="assign-head"><div><h2>👋 Em là ai trong lớp ' + assignEsc(p.cls.name) + '?</h2>' +
        '<p>Chọn đúng <b>tên của em</b> trong danh sách lớp. Thầy cô sẽ biết em đã vào lớp.</p>' + pickAccHtml() + '</div>' +
        (p.mode === 'join' ? '<button type="button" class="assign-switch" id="assignPickCancel">Huỷ</button>'
          : '<button type="button" class="lop-doi-nut" id="assignSwitch" aria-expanded="' + assignJoinOpen + '">Không phải lớp này? Đổi lớp</button>') + '</div>' +
      (p.mode !== 'join' && assignJoinOpen ? joinFormHtml(true) : '') +
      '<input type="search" class="assign-pick-search" id="assignPickSearch" placeholder="Gõ tên để tìm nhanh…" value="' + assignEsc(assignPickFilter) + '" aria-label="Tìm tên">' +
      '<ul class="assign-pick">' + list.map(function (r) {
        // Ten da co tai khoan khac chon: van bam duoc de xem email cua tai khoan do
        return '<li><button type="button" class="assign-pick-btn' + (r.taken ? ' is-taken' : '') + '" data-rid="' + assignEsc(r.id) + '">' +
          (r.stt ? '<b class="ten-stt">' + r.stt + '.</b> ' : '') + assignEsc(r.name) + (r.taken ? ' <small>· đã có bạn chọn</small>' : '') + '</button></li>';
      }).join('') + (list.length ? '' : '<li class="assign-pick-empty">Không thấy tên em? Báo thầy cô thêm vào danh sách nhé.</li>') + '</ul>' +
      (p.roster.some(function (r) { return r.taken; }) ? '<p class="assign-pick-note">Tên em ghi <b>«đã có bạn chọn»</b>? Có thể em đã chọn tên bằng <b>một tài khoản khác</b> (ví dụ trên điện thoại). <b>Bấm vào tên em</b> để xem đó là email nào, rồi đăng nhập bằng email ấy là vào thẳng lớp — không cần chọn lại.</p>' : '') +
      '<div class="assign-pick-taken" id="assignPickTaken" hidden></div>' +
      '<p class="assign-join-err" id="assignJoinErr" hidden></p>';
  }

  // Hoc sinh thay minh dang dang nhap tai khoan nao: tranh chon ten bang tai khoan thu hai
  // (vd dang ky email khac tren may tinh) roi bao ten minh 'da co ban chon'
  function pickAccHtml() {
    var auth = assignAuth();
    var u = auth && auth.user;
    if (!u) return '';
    return '<p class="assign-pick-acc">Em đang đăng nhập: <b>' + assignEsc(u.name || '') + '</b>' + (u.email ? ' · ' + assignEsc(u.email) : '') + '</p>';
  }

  // Bam vao ten da co tai khoan khac chon: chi email (che bot) cua tai khoan do + nut dang nhap.
  // Dang nhap dung tai khoan la vao thang lop voi ten minh, tren may nao cung vay.
  function moTenDaChon(box, r) {
    var o = $('#assignPickTaken', box);
    o.innerHTML = '<p>Tên <b>' + assignEsc(r.name) + '</b> đã được chọn bằng tài khoản ' +
        (r.goiY ? '<b class="assign-pick-mail">' + assignEsc(r.goiY) + '</b>' : 'khác') + '.</p>' +
      '<p>Nếu đó là <b>tài khoản của em</b> (ví dụ em đã chọn tên trên điện thoại), đăng nhập bằng email đó là vào thẳng lớp, mọi máy đều giống nhau.</p>' +
      '<div class="assign-pick-taken-act"><button type="button" class="btn btn-primary" id="assignPickLogin">Đăng nhập tài khoản đó</button></div>' +
      '<p class="assign-pick-small">Không phải tài khoản của em? Báo thầy cô gỡ tên giúp.</p>';
    o.hidden = false;
    $('#assignPickLogin', o).addEventListener('click', function () { openAuthModal('login'); });
    o.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function bindDoiLop(box) {
    var nut = $('#assignSwitch', box);
    if (nut) nut.addEventListener('click', function () {
      assignJoinOpen = !assignJoinOpen; lopRoiHoi = false; renderAssignCard();
      var o = $(assignJoinOpen ? '#assignCode' : '#assignSwitch', box); if (o) o.focus();
    });
    if (assignJoinOpen) bindJoin(box);
  }
  function bindPick(box) {
    var cancel = $('#assignPickCancel', box);
    if (cancel) cancel.addEventListener('click', function () { assignPick = null; renderAssignCard(); });
    bindDoiLop(box);
    var search = $('#assignPickSearch', box);
    search.addEventListener('input', function () {
      assignPickFilter = search.value;
      var pos = search.selectionStart;
      renderAssignCard();
      var s2 = $('#assignPickSearch', box);
      s2.focus();
      try { s2.setSelectionRange(pos, pos); } catch (e) { /* bo qua */ }
    });
    $all('.assign-pick-btn', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var p = assignPick;
        var rid = b.getAttribute('data-rid');
        var r = p.roster.filter(function (x) { return x.id === rid; })[0] || {};
        var name = r.name || b.textContent;
        if (r.taken) { moTenDaChon(box, r); return; }
        if (!window.confirm('Em là "' + (r.stt ? r.stt + '. ' : '') + name + '" đúng không?')) return;
        b.disabled = true;
        var req = p.mode === 'join'
          ? assignPost('/api/class/join', { code: p.code, rosterId: b.getAttribute('data-rid') })
          : assignPost('/api/class/claim', { rosterId: b.getAttribute('data-rid') });
        req.then(function (res) {
          if (!res.ok) {
            var err = $('#assignJoinErr', box);
            err.textContent = res.d.error || 'Không chọn được tên này.';
            err.hidden = false;
            b.disabled = false;
            return;
          }
          showToast('🎉 Chào ' + name + '! Em đã vào lớp ' + p.cls.name + '.');
          lopDaDoi();
        }).catch(function () { b.disabled = false; });
      });
    });
  }

  var BOARD_MARK = {
    done: ['is-done', '✓', 'Đã làm'],
    late: ['is-late', '✓', 'Nộp muộn'],
    overdue: ['is-miss', '', 'Chưa làm (quá hạn)'],
    todo: ['is-todo', '', 'Chưa làm']
  };

  /* Nam cot tong ket cuoi bang lop.
     Chuyen can tu dong theo so bai da lam; Xay dung do thay/co cong tay o
     che do lop hoc; Mieng la diem goi len bang dau gio (trung binh cac lan);
     Cuoi ki do thay/co nhap o trang bao cao (so le duoc, vd 9,75); bo cot Giua ki tu 2026-12-10. */
  // O sao: tong sao + sao tuan nay; 3 ban nhieu sao nhat lop co huy chuong
  var BOARD_HUY = ['🥇', '🥈', '🥉'];
  function boardStarCell(r, hang) {
    var s = r.sao || { total: 0, week: 0 };
    if (!r.joined) return '<td class="ab-s ab-sao is-out">—</td>';
    return '<td class="ab-s ab-sao' + (s.total > 0 ? ' is-star' : '') + '" title="' + s.total + ' sao tích luỹ · tuần này +' + s.week + '">' +
      (hang >= 0 && hang < 3 && s.total > 0 ? '<span class="ab-huy" aria-label="Hạng ' + (hang + 1) + ' về sao trong lớp">' + BOARD_HUY[hang] + '</span>' : '') +
      '⭐ ' + s.total + (s.week > 0 ? '<i>+' + s.week + ' tuần này</i>' : '') + '</td>';
  }
  // 6.88 -> "6,88"
  function so(x) { return String(Math.round(Number(x) * 100) / 100).replace('.', ','); }
  var TK_TEN = { ck: 'Cuối kì', mieng: 'Miệng', cc: 'Chuyên cần' };
  // Phep tinh tong ket cua em (dong cua em tren Bang lop), vd "(Cuối kì 6 × 60% + Miệng 9 × 25%) ÷ 85% = 6,88 → 6,9"
  function tkCachTinh(t) {
    var w = t.ct.reduce(function (s, p) { return s + p.tl; }, 0), pt = function (x) { return Math.round(x * 100) + '%'; };
    var cong = t.ct.map(function (p) { return TK_TEN[p.k] + ' <b>' + so(p.d) + '</b> × ' + pt(p.tl); }).join(' + ');
    var s = (Math.abs(w - 1) > 0.001 ? '(' + cong + ') ÷ ' + pt(w) : cong) + ' = ' + so(t.tb);
    if (t.cong > 0) s += ' + thưởng xây dựng <b>' + so(t.cong) + '</b>';
    return s + ' → <b class="ab-tk-so">' + so(t.v) + '</b>' + (t.tam ? ' <i>(tạm tính — chưa có điểm cuối kì)</i>' : '');
  }
  // Dai "📊 Điểm của em" ngay tren the lop (khong can mo tab Bang lop) — 2026-12-11
  function diemEmHtml() {
    var b = assignState && assignState.board, me = b && (b.rows || []).filter(function (r) { return r.me; })[0];
    var d = me && me.diem;
    if (!d || d.rieng) return '';
    var t = d.tkCt || null, xd = d.build || 0;
    if (!t && !xd && d.mieng == null && d.final == null) return '';
    function m(ten, gt, cls) { return '<span class="de-o' + (cls ? ' ' + cls : '') + '">' + ten + ' <b>' + gt + '</b></span>'; }
    return '<div class="diem-em"><span class="de-ten">📊 Điểm của em</span>' +
      m('Xây dựng', xd > 0 ? '+' + xd : '—') + m('Miệng', d.mieng == null ? '—' : so(d.mieng)) +
      m('Cuối kì', d.final == null ? '—' : so(d.final)) +
      m('Tổng kết', t ? so(t.v) + (t.tam ? ' <i>tạm tính</i>' : '') : '—', 'is-tk') +
      '<button type="button" class="de-xem" id="diemEmXem">Cách tính →</button></div>';
  }
  function boardScoreCells(r, soBuoi, oSao) {
    var d = r.diem || {};
    var t = d.tkCt || null;
    var cc = d.chuyenCan || 0;
    var xd = d.build || 0;
    function o(noiDung, cls, title) {
      return '<td class="ab-s' + (cls ? ' ' + cls : '') + '"' + (title ? ' title="' + title + '"' : '') + '>' + noiDung + '</td>';
    }
    var chuyenCan = o(soBuoi ? cc + '<i>/' + soBuoi + '</i>' : '—', cc > 0 ? 'is-ok' : '', 'Đã hoàn thành ' + cc + '/' + soBuoi + ' bài được giao');
    // Ban khac: may chu khong gui diem, chi co tien do lam bai
    chuyenCan += oSao || '';
    if (d.rieng) return chuyenCan + '<td class="ab-s is-private" colspan="4" title="Điểm của mỗi bạn chỉ bạn ấy xem được">🔒 riêng</td>';
    return chuyenCan +
      o(xd > 0 ? '+' + xd : '—', xd > 0 ? 'is-plus' : '', xd > 0 ? 'Được cộng ' + xd + ' điểm xây dựng bài' : 'Chưa có điểm xây dựng bài') +
      o(d.mieng == null ? '—' : so(d.mieng), d.mieng != null ? 'is-oral' : '',
        d.mieng == null ? 'Chưa được gọi lên bảng lần nào' : d.miengTay ? 'Điểm miệng thầy/cô chấm'
          : 'Trung bình ' + d.mieng + ' điểm sau ' + d.miengSo + ' lần gọi lên bảng' +
            (d.miengLan != null ? ' · lần gần nhất ' + d.miengLan : '')) +
      o(d.final == null ? '—' : String(d.final).replace('.', ','), d.final != null ? 'is-exam' : '', 'Điểm kiểm tra cuối kì') +
      o(!t ? '—' : so(t.v) + (t.tam ? '<i>tạm tính</i>' : ''), t ? 'is-exam is-tk' : '',
        !t ? 'Chưa có điểm nào để tính' : (t.tam ? 'Tạm tính (chưa có điểm cuối kì) · ' : '') + 'Tổng kết = Cuối kì 60% + Miệng 25% + Chuyên cần 15%, cộng thưởng xây dựng (+0,1 mỗi điểm, tối đa +1)');
  }

  function boardHtml() {
    var b = assignState.board || { sessions: [], rows: [] };
    if (!b.rows.length) return '<p class="assign-empty">Lớp chưa có danh sách.</p>';
    var ses = b.sessions;
    var counts = ses.map(function (_, i) {
      return b.rows.filter(function (r) {
        var c = r.marks ? r.marks[i] : null;
        var st = c && typeof c === 'object' ? c.s : c;
        return st === 'done' || st === 'late';
      }).length;
    });
    var joined = b.rows.filter(function (r) { return r.joined; }).length;
    // Xep hang sao trong lop (bang nhau cung hang)
    var saoDs = b.rows.map(function (r) { return r.joined && r.sao ? r.sao.total : 0; }).sort(function (x, y) { return y - x; });
    function hangSao(r) { return r.joined && r.sao ? saoDs.indexOf(r.sao.total) : -1; }
    var head = '<tr><th class="ab-name">Học sinh <small>(' + joined + '/' + b.rows.length + ' đã vào lớp)</small></th>' +
      ses.map(function (s, i) {
        var info = lessonByUrl(s.lessonUrl);
        return '<th title="' + assignEsc(info ? 'Bài ' + info.lesson.number + ': ' + info.lesson.title : '') + '">Buổi ' + s.session +
          '<small>' + counts[i] + '/' + b.rows.length + '</small></th>';
      }).join('') +
      '<th class="ab-sep" title="Mỗi bài tập làm xong được +1">Chuyên cần<small>/' + ses.length + '</small></th>' +
      '<th title="Sao tích luỹ khi học và chơi trên web — cả lớp đều xem được">⭐ Sao<small>tích luỹ</small></th>' +
      '<th title="Thầy/cô cộng khi em giơ tay xây dựng bài">Xây dựng<small>điểm</small></th>' +
      '<th title="Điểm những lần được gọi lên bảng kiểm tra đầu giờ — lấy trung bình">Miệng<small>/10</small></th>' +
      '<th>Cuối kì<small>/10</small></th>' +
      '<th title="Cuối kì 60% + Miệng 25% + Chuyên cần 15%, cộng thưởng xây dựng">Tổng kết<small>cách tính ↓</small></th>' +
      '</tr>';
    var body = b.rows.map(function (r, ri) {
      return '<tr class="' + (r.me ? 'is-me' : '') + (r.joined ? '' : ' is-out') + '">' +
        '<td class="ab-name"><span class="ab-no">' + (ri + 1) + '</span>' + assignEsc(r.name) + (r.me ? ' <b class="ab-me">(em)</b>' : '') +
          (!r.joined ? ' <small class="ab-out">chưa vào lớp</small>' : '') + '</td>' +
        ses.map(function (_, i) {
          var cell = r.marks ? r.marks[i] : null;
          // May chu tra ve {s, c, t}; ban cu chi tra ve chuoi trang thai
          var st = cell && typeof cell === 'object' ? cell.s : cell;
          var m = BOARD_MARK[st];
          if (!m) return '<td class="ab-c is-out"></td>';
          var diem = cell && typeof cell === 'object' && cell.t > 0 ? cell.c + '/' + cell.t : '';
          var nhan = diem || m[1];
          var chuThich = m[2] + (diem ? ' · đúng ' + diem + ' câu' : '');
          return '<td class="ab-c ' + m[0] + (diem ? ' has-score' : '') + '" title="' + chuThich + '">' + nhan + '</td>';
        }).join('') + boardScoreCells(r, ses.length, boardStarCell(r, hangSao(r))) + '</tr>';
    }).join('');
    return (ses.length ? '' : '<p class="assign-empty">Thầy cô chưa giao bài nào. Khi có bài, cột Buổi 1, Buổi 2… sẽ hiện ở đây.</p>') +
      '<div class="ab-wrap"><table class="ab-table"><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>' +
      '<p class="ab-hint">↔ Kéo ngang bảng để xem các buổi khác.</p>' +
      '<p class="ab-legend"><span class="ab-c is-done">✓</span> Đã làm <span class="ab-c is-late">✓</span> Nộp muộn · Ô trống: chưa làm · ' +
        'Số trong ô là <b>số câu đúng / tổng số câu</b></p>' +
      (function () {
        var me = b.rows.filter(function (r) { return r.me; })[0], t = me && me.diem && me.diem.tkCt;
        return '<div class="ab-tk"><p><b>📊 Cách tính điểm tổng kết:</b> Cuối kì <b>60%</b> + Miệng <b>25%</b> + Chuyên cần <b>15%</b> ' +
          '(chuyên cần = số bài tập đã làm ÷ số bài được giao, đổi ra thang 10), cộng thưởng <b>+0,1</b> mỗi điểm xây dựng (tối đa +1), không quá 10. ' +
          'Phần nào chưa có điểm thì chia lại cho phần đang có — chưa có điểm cuối kì là điểm <i>tạm tính</i>.</p>' +
          (t ? '<p class="ab-tk-em">Điểm của em: ' + tkCachTinh(t) + '</p>' : me ? '<p class="ab-tk-em">Em chưa có điểm nào để tính — làm bài tập và lên bảng là có điểm nhé!</p>' : '') + '</div>';
      })() +
      '<p class="ab-legend">📋 Điểm của cả lớp do thầy/cô nhập, cập nhật mỗi khi thầy/cô chấm. Dòng tô màu là của em.</p>';
  }

  function renderAssignCard() {
    var box = $('#assignCard');
    if (!box) return;
    // is-lop = the "Lop cua em" (khoa-hoc-home.js khi do khong ve the rieng); co-viec = con bai can lam (dien thoai: dua the len tren)
    box.classList.remove('is-lop', 'co-viec');
    if (!assignAuth() || !assignState) { box.hidden = true; return; }
    box.hidden = false;
    // Lop co danh sach ma em chua chon ten minh
    if (!assignPick && assignState.class && assignState.needPick) {
      assignPick = { mode: 'claim', cls: assignState.class, roster: assignState.roster || [] };
    }
    if (assignPick) {
      box.classList.add('co-viec');
      box.innerHTML = pickHtml();
      bindPick(box);
      return;
    }
    if (!assignState.class) {
      box.innerHTML = '<div class="assign-head"><div><h2>' + uiIcon('teacher') + 'Em học lớp của thầy cô?</h2>' +
        '<p>Nhập mã lớp thầy cô đưa để nhận bài tập được giao và hạn nộp.</p></div></div>' + joinFormHtml(false);
      bindJoin(box);
      return;
    }
    var list = assignState.assignments.map(assignStatus);
    var openList = list;
    var open = list.filter(function (a) { return a.status === 'todo' || a.status === 'overdue'; })
      .sort(function (a, b) { return a.dueMs - b.dueMs; });
    var finished = list.filter(function (a) { return a.status === 'done' || a.status === 'late'; })
      .sort(function (a, b) { return b.dueMs - a.dueMs; });
    function item(a) {
      var info = lessonByUrl(a.lessonUrl);
      var chip = ASSIGN_CHIP[a.status] || ASSIGN_CHIP.todo;
      var isDone = a.status === 'done' || a.status === 'late';
      return '<li class="assign-item ' + chip[0] + '">' +
        '<div class="assign-item-main">' +
          '<div class="assign-item-top"><span class="assign-session">Buổi ' + a.session + '</span><span class="assign-chip ' + chip[0] + '">' + chip[1] + '</span>' +
            '<span class="assign-due">' + dueText(a) + '</span></div>' +
          '<div class="assign-title">' + (info ? assignEsc(levelLabel(info.levelId)) + ' · <b>Bài ' + info.lesson.number + ':</b> ' + assignEsc(info.lesson.title) : assignEsc(a.lessonUrl)) + '</div>' +
          (a.note ? '<div class="assign-note">📝 ' + assignEsc(a.note) + '</div>' : '') +
          partsHtml(a, isDone) +
          (isDone && a.total ? '<div class="assign-score">Kết quả: <b>' + a.correct + '/' + a.total + '</b> câu đúng</div>' : '') +
        '</div>' +
        (info ? '<button type="button" class="btn ' + (isDone ? 'btn-ghost' : 'btn-primary') + ' assign-go" data-url="' + assignEsc(a.lessonUrl) + '">' + (isDone ? 'Xem lại' : 'Làm bài →') + '</button>' : '') +
      '</li>';
    }
    // Gop bai tap buoi hoc gan nhat cua "📚 Khoa hoc cua toi" (khoa-hoc-home.js -> window.HyvKhh) vao cung danh sach:
    // qua han truoc, roi theo han nop; bai da xong vao muc "Da lam"
    var khh = window.HyvKhh && window.HyvKhh.items ? window.HyvKhh.items() : null;
    var rows = open.map(function (a) { return { qua: a.status === 'overdue', han: a.dueMs, html: item(a) }; })
      .concat(khh ? khh.open : [])
      .sort(function (x, y) { return (y.qua - x.qua) || (x.han - y.han); });
    var doneRows = finished.map(item).concat(khh ? khh.done : []);
    if (rows.length) box.classList.add('co-viec');
    box.classList.add('is-lop');
    var mine = (rows.length ? '<ol class="assign-list">' + rows.map(function (r) { return r.html; }).join('') + '</ol>' : '') +
      (khh && khh.cuChua ? '<p class="khh-cu">⚠ Còn ' + khh.cuChua + ' bài của các buổi học trước chưa xong — xem trong Khóa học của tôi.</p>' : '') +
      '<div class="lop-foot">' +
        (rows.length ? '' : '<span class="lop-xong">' + (doneRows.length ? 'Em đã làm hết bài tập 🎉' : 'Thầy cô chưa giao bài nào.') + '</span>') +
        (doneRows.length ? '<button type="button" class="assign-more" id="assignMore" aria-expanded="' + assignShowDone + '">' +
          (assignShowDone ? '▾' : '▸') + ' Đã làm (' + doneRows.length + ')</button>' : '') +
        '<a class="lop-khh" href="/ban-lop">👥 Bạn cùng lớp →</a>' + // ban-lop.js: the nho cua tung ban cung lop
      '</div>' +
      (assignShowDone && doneRows.length ? '<ol class="assign-list is-done">' + doneRows.join('') + '</ol>' : '');
    box.innerHTML =
      '<div class="assign-head"><div><p class="lop-eyebrow">Lớp của em</p><div class="lop-ten"><h2>Lớp ' + assignEsc(assignState.class.name) + '</h2>' +
        '<button type="button" class="lop-doi-nut" id="assignSwitch" aria-expanded="' + assignJoinOpen + '">Đổi lớp</button></div></div>' +
        (khh ? '<a class="btn btn-primary lop-khh-nut" href="/khoa-hoc">📚 Khóa học của tôi →</a>' : '') + '</div>' +
      (assignJoinOpen ? joinFormHtml(true) : '') +
      (assignView !== 'board' && window.HyvKhh && window.HyvKhh.ltHtml ? window.HyvKhh.ltHtml() : '') + // lo trinh: buoi k/N, buoi toi, bai can bu
      (assignView === 'board' ? '' : diemEmHtml()) +
      '<div class="assign-tabs" role="tablist">' +
        '<button type="button" role="tab" class="assign-tab' + (assignView === 'mine' ? ' active' : '') + '" data-view="mine" aria-selected="' + (assignView === 'mine') + '">Bài tập' +
          (rows.length ? ' <span class="lop-dem">' + rows.length + '</span>' : '') + '</button>' +
        '<button type="button" role="tab" class="assign-tab' + (assignView === 'board' ? ' active' : '') + '" data-view="board" aria-selected="' + (assignView === 'board') + '">Bảng lớp</button>' +
      '</div>' +
      (assignView === 'board' ? boardHtml() : mine);
    $all('.assign-tab', box).forEach(function (b) {
      b.addEventListener('click', function () { assignView = b.getAttribute('data-view'); renderAssignCard(); });
    });
    var deXem = document.getElementById('diemEmXem');
    if (deXem) deXem.addEventListener('click', function () {
      assignView = 'board'; renderAssignCard();
      var k = box.querySelector('.ab-tk'); if (k && k.scrollIntoView) k.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
    // bam vao ten 1 phan -> mo thang phan do
    $all('.assign-part', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var info = lessonByUrl(b.getAttribute('data-part-url'));
        var part = b.getAttribute('data-part');
        if (!info || !ASSIGN_PART_OPEN[part]) return;
        pathState = null;
        currentHubLevelId = info.levelId;
        currentHubLesson = info.lesson;
        writeJSON(LAST_LESSON_KEY, { levelId: info.levelId, url: info.lesson.fullPageUrl, uid: currentUserId() });
        ASSIGN_PART_OPEN[part](info.levelId, info.lesson);
      });
    });
    $all('.assign-go', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var a = openList.filter(function (x) { return x.lessonUrl === b.getAttribute('data-url'); })[0];
        if (a) openAssignment(a);
      });
    });
    var more = $('#assignMore', box);
    if (more) more.addEventListener('click', function () { assignShowDone = !assignShowDone; renderAssignCard(); });
    bindDoiLop(box);
  }
  // khoa-hoc-home.js vua tai xong / doi bai tap Khoa hoc -> ve lai the lop (tru khi em dang go ma lop / chon ten)
  document.addEventListener('khh:data', function () {
    if (assignState && assignState.class && !assignPick && !assignJoinOpen) renderAssignCard();
  });

  function bindJoin(box) {
    var form = $('#assignJoinForm', box);
    if (!form) return;
    var cancel = $('#assignJoinCancel', box);
    if (cancel) cancel.addEventListener('click', function () { assignJoinOpen = false; lopRoiHoi = false; renderAssignCard(); });
    bindRoi(box);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!assignAuth()) return;
      var err = $('#assignJoinErr', box);
      var btn = form.querySelector('button[type="submit"]');
      var code = $('#assignCode', box).value;
      btn.disabled = true;
      assignPost('/api/class/join', { code: code }).then(function (res) {
        btn.disabled = false;
        if (!res.ok) { err.textContent = res.d.error || 'Không vào được lớp.'; err.hidden = false; return; }
        assignJoinOpen = false;
        if (res.d.needPick) {
          assignPick = { mode: 'join', code: code, cls: res.d.class, roster: res.d.roster || [] };
          assignPickFilter = '';
          renderAssignCard();
          return;
        }
        showToast('🎉 Đã vào lớp ' + res.d.class.name + '!');
        lopDaDoi();
      }).catch(function () { btn.disabled = false; err.textContent = 'Không kết nối được máy chủ, thử lại sau.'; err.hidden = false; });
    });
  }

  /* ---------------- Init ---------------- */

  function init() {
    $('#footerYear').textContent = new Date().getFullYear();

    initSidebar();
    var last = getLastLesson();
    if (last) practiceLevel = last.levelId;
    renderHomeHead();
    renderContinueCard();
    loadAssignments();
    renderIdiomOfDay();
    initWelcome();
    renderLevelCards();
    renderLevelSubmenu();
    renderStreak();
    renderStatTiles();
    renderTodayLeaderboard();
    initAuth();
    renderAuthBanner();
    refreshProgressFromServer();
    initAnalytics();
    initStarRow();
    initStarLeaderboard();
    initPinyinToggle();
    initAnswerSounds();
    initShellNav();
    // nap truoc cac phan bai hoc khi may ranh (trang chu ve xong roi) — em bam vao bai la co ngay
    window.addEventListener('load', function () {
      setTimeout(function () { (window.requestIdleCallback || function (f) { f(); })(function () { napBoBai(); }); }, 1500);
    });
    writeJSON(RESUME_KEY, rsPrune(rsStore()));
    // Dong tab / chuyen ung dung: gui ngay phan con dang cho dong bo
    document.addEventListener('visibilitychange', function () { if (document.hidden) rsFlush(true); });
    window.addEventListener('pagehide', function () { rsFlush(true); });

    // Ngay hoc KHONG con tinh theo cu bam bat ky trong man luyen tap — xem QUY_TAC_NGAY_HOC.
    // The chuoi: nhac luc 18:00 (gio VN) / qua nua dem tu doi ngay -> ve lai moi 5 phut khi dang o trang chu
    setInterval(function () {
      if (!document.hidden && !$('#home').hidden) renderStreak();
    }, 300000);

    $('#levelDetailBack').addEventListener('click', showDashboard);
    $('#qrBack').addEventListener('click', function () {
      qrSaveProgress();
      qrStop();
      if (currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
    });
    $('#lessonHubBack').addEventListener('click', function () {
      if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    // Tom tat bai (tom-tat-bai.js): tu moi + ngu phap + mau cau tren 1 man, tai anh / in
    if ($('#hubTomTat')) $('#hubTomTat').addEventListener('click', function () {
      var nut = this, ls = currentHubLesson, lv = currentHubLevelId;
      if (!ls || !window.TomTatBai) return;
      nut.disabled = true;
      Promise.all([loadLessonRawData(ls), ensureNptFiles(lv).then(function () {
        var diem = window.NGU_PHAP_TAB && window.NGU_PHAP_TAB[ls.fullPageUrl];
        if (diem && diem.length) return diem;
        // bai chua chia diem ngu phap: lay the ngu phap trong trang bai
        return loadLessonGrammar(ls).then(function (cards) {
          return (cards || []).map(function (c) {
            var r = String(c.ruleHtml || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
            return { ten: c.title, cauTruc: r.slice(0, 2), viDu: (c.rows || []).slice(0, 1) };
          });
        }).catch(function () { return []; });
      })]).then(function (res) {
        window.TomTatBai.mo({ lesson: ls, cap: PRACTICE_LEVEL_LABEL[lv] || lv, data: res[0], diem: res[1], noi: vpSpeak });
      }).catch(function () {
        showToast('Không tải được nội dung bài, em thử lại nhé.');
      }).then(function () { nut.disabled = false; });
    });
    $('#wbBack').addEventListener('click', function () {
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#wpBack').addEventListener('click', function () {
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#vocabBack').addEventListener('click', function () {
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#srsBack').addEventListener('click', function () { showDashboard(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
    $('#fqBack').addEventListener('click', function () {
      if (!fqChoRoi()) return;
      pathState = null;
      updatePathBar();
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else showDashboard();
    });
    $('#rvBack').addEventListener('click', function () {
      if (rvDaily) { rvDaily = false; showDashboard(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      if (currentHubLevelId) showLevelDetail(currentHubLevelId);
      else showDashboard();
    });
    $('#fcBack').addEventListener('click', function () {
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#grBack').addEventListener('click', function () {
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#dpBack').addEventListener('click', function () {
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#lpBack').addEventListener('click', function () {
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $all('#lpTabs .vp-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        lpMode = tab.getAttribute('data-lp-tab');
        lpQuiz = null;
        rsHideNotice('#lpContent');
        rsSet('listen:mode', lpMode === 'meaning' ? null : lpMode);
        $all('#lpTabs .vp-tab').forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        renderListenContent();
      });
    });
    $('#pbBack').addEventListener('click', function () {
      pathState = null;
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#rtBack').addEventListener('click', function () {
      pathState = null;
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#wrBack').addEventListener('click', function () {
      pathState = null;
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#spBack').addEventListener('click', function () {
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#gpBack').addEventListener('click', function () {
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#tpBack').addEventListener('click', function () {
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $('#rpBack').addEventListener('click', function () {
      if (currentHubLevelId && currentHubLesson) showLessonHub(currentHubLevelId, currentHubLesson);
      else if (currentLevelId) showLevelDetail(currentLevelId);
      else showDashboard();
    });
    $all('.tp-dir-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tpDirection = btn.getAttribute('data-tp-dir');
        tpQuiz = null;
        rsHideNotice('#tpContent');
        rsSet('translate:dir', tpDirection === 'zh2vi' ? 'zh2vi' : null);
        $all('.tp-dir-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        renderTranslateContent();
      });
    });
    // Logo / "Trang chủ": tu ve trang chu, khong de trinh duyet them muc "#home" vao lich su
    // (nut Back cua dien thoai do initHistoryNav lo)
    $all('a[href="#home"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var dangO = !$('#home').hidden;
        showDashboard();
        if (!$('#home').hidden) window.scrollTo({ top: 0, behavior: dangO ? 'smooth' : 'auto' });
      });
    });
    $('#navLeaderboard').addEventListener('click', function (e) {
      e.preventDefault();
      showLeaderboard();
    });
    $('#ctaStreak').addEventListener('click', continueLearning);
    initHomeFolds();
    initThemeToggle();
    // Bang vang hom nay / Sao cham chi: mot khoi, hai tab
    $all('[data-board]').forEach(function (btn) {
      btn.addEventListener('click', function () { showBoard(btn.getAttribute('data-board')); });
    });
    showBoard(sessionStorage.getItem('hyv_board') || 'today');
    var statSig = '';
    window.addEventListener('hw:stars', function (e) {
      lastStarDetail = e.detail || null;
      renderTaskGoal();
      // chi ve lai o "sao" khi so sao / trang thai dang nhap doi (su kien nay ban moi giay)
      var d = lastStarDetail || {};
      var sig = [d.loggedIn, d.ready, d.total].join('|');
      if (sig !== statSig) { statSig = sig; renderStatTiles(); }
    });
    initHistoryNav();
    setTimeout(ctVietLaiTheoHash, 400); // /#viet-lai (o "Viết lại chữ" trang chu) -> mo tab Chu Han + phien viet lai
    openLessonFromQuery();
    moOnTuQuery();
    moVaoLopTuHash();
    window.addEventListener('hashchange', moVaoLopTuHash);
  }

  // /?on=kho (trang So tu: nut "Luyện Từ khó"), /?on=nhanh, /?on=tudo -> mo thang On tap ngat quang o che do do
  function moOnTuQuery() {
    var m = /[?&]on=(kho|nhanh|tudo)(?:&|$)/.exec(location.search || '');
    if (!m) return;
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { /* bo qua */ }
    if (srsStats().total < 4) return;
    setTimeout(function () { showSrsPractice(m[1]); }, 0);
  }

  // /#vao-lop (trang Khóa học / Thử thách cả lớp khi em chưa vào lớp): ve trang chu, cuon toi o
  // "Mã lớp" (#assignCode) va dat con tro vao do. The lop chi hien sau khi tai /api/class/me nen doi them.
  function moVaoLopTuHash() {
    if (location.hash === '#bang-lop') {
      try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) { /* ignore */ }
      if (assignState && assignState.class) { assignView = 'board'; muonBangLopCuon = true; renderAssignCard(); cuonBangLop(); } else muonBangLop = muonBangLopCuon = true;
      return;
    }
    if (location.hash !== '#vao-lop') return;
    try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) { /* ignore */ }
    if (!currentUserId()) { openAuthModal('login'); return; }
    if ($('#home').hidden) showDashboard();
    var lan = 0;
    (function cho() {
      var inp = document.getElementById('assignCode');
      var the = document.getElementById('assignCard');
      if (inp && inp.offsetParent !== null) {
        try { inp.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { inp.scrollIntoView(); }
        setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) { inp.focus(); } }, 400);
        return;
      }
      // da co lop (khong co o nhap ma): cuon toi the lop cua em
      if (assignState && the && !the.hidden && lan >= 3) {
        try { the.scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) { the.scrollIntoView(); }
        return;
      }
      if (++lan < 50) setTimeout(cho, 200);
    })();
  }

  /* ---------------- Nut Back cua dien thoai (lich su trinh duyet) ----------------
     Man hinh nao cung chi la an/hien <section> trong index.html. Khi em roi trang chu vao 1 man
     (cap do, bai, luyen tap, kiem tra, xep hang) them DUNG 1 muc lich su "man" ({hyv:'man'},
     dia chi #cap-hsk1 / #bai / #luyen / #kiem-tra / #on-tap / #ket-qua / #xep-hang) len tren muc
     trang chu. Bam Back -> trinh duyet lui ve muc trang chu -> popstate -> bam nut "Quay lại" cua
     man dang hien (dung handler co san, ke ca hoi truoc khi bo bai kiem tra). Van con o man con thi
     dat lai muc "man" de lan Back sau van dung; ve toi trang chu thi thoi -> Back tiep la roi web.
     Ve trang chu bang nut trong trang thi tu lui bo muc "man" (khong de lai muc thua).
     Lop phu "Hôm nay em ôn gì" (on-hom-nay.js) dung HyvNav.moLop/dongLop: muc rieng {hyv:'lop'},
     Back = dong lop phu. */
  var NAV_BACK = {
    levelDetail: 'levelDetailBack', lessonHub: 'lessonHubBack', srsPractice: 'srsBack', finalPractice: 'fqBack',
    warmupPractice: 'wpBack', workbookPractice: 'wbBack', vocabPractice: 'vocabBack', flashcardPractice: 'fcBack',
    grammarPractice: 'grBack', dialoguePractice: 'dpBack', listenPractice: 'lpBack', speakPractice: 'spBack',
    writingPractice: 'wrBack', synonymPractice: 'pbBack', retellPractice: 'rtBack', gamePractice: 'gpBack',
    translatePractice: 'tpBack', reviewPractice: 'rvBack', quickReviewPractice: 'qrBack', resultsPractice: 'rpBack'
  };
  var NAV_HASH_RE = /^#(cap-[\w-]+|bai|luyen|kiem-tra|on-tap|ket-qua|xep-hang)$/;
  var navBoQuaPop = 0;     // so lan popstate do chinh trang goi history.back() (bo qua)
  var navBoQuaHen = null;
  var navChoSync = false;  // co thay doi man trong luc dang cho lui -> dong bo sau
  var navHenTimer = null;
  var navLop = null;       // ham dong lop phu dang mo (co muc lich su rieng)

  function navManHinh() {
    var hien = $all('#main > .dash-section').filter(function (s) { return !s.hidden; });
    if (!hien.length) return 'home';
    var khac = hien.filter(function (s) { return s.id !== 'home'; });
    return (khac[0] || hien[0]).id;
  }
  function navHash(id) {
    if (id === 'levelDetail') return '#cap-' + String(currentLevelId || 'hoc').replace(/[^\w-]/g, '');
    if (id === 'lessonHub') return '#bai';
    if (id === 'finalPractice') return '#kiem-tra';
    if (id === 'srsPractice' || id === 'reviewPractice' || id === 'quickReviewPractice') return '#on-tap';
    if (id === 'resultsPractice') return '#ket-qua';
    if (id === 'leaderboard') return '#xep-hang';
    return '#luyen';
  }
  function navUrl(hash) { return location.pathname + location.search + (hash || ''); }
  function navLaMan(st) { return !!(st && st.hyv === 'man'); }
  function navLui() {
    navBoQuaPop++;
    clearTimeout(navBoQuaHen);
    // trinh duyet khong ban popstate (hiem) -> dung ket mai
    navBoQuaHen = setTimeout(function () { navBoQuaPop = 0; if (navChoSync) { navChoSync = false; navHen(); } }, 1500);
    history.back();
  }
  function navHen() {
    if (navHenTimer) return;
    navHenTimer = setTimeout(function () { navHenTimer = null; navSync(); }, 0);
  }
  function navSync() {
    if (navBoQuaPop > 0) { navChoSync = true; return; }
    if (navLop) return; // lop phu dang mo: muc cua no dang nam tren cung
    var man = navManHinh(), st = history.state;
    try {
      if (man !== 'home') {
        var h = navHash(man);
        if (navLaMan(st)) { if (location.hash !== h) history.replaceState(st, '', navUrl(h)); }
        else history.pushState({ hyv: 'man' }, '', navUrl(h));
      } else if (navLaMan(st)) {
        navLui();
      }
    } catch (e) { /* bo qua */ }
  }

  function initHistoryNav() {
    if (!window.history || !history.pushState) return;
    // Tai lai trang khi dang o 1 man (dia chi con #bai…): trang mo lai o trang chu -> bo dau cu
    try {
      if (navLaMan(history.state) || NAV_HASH_RE.test(location.hash)) {
        history.replaceState(null, '', location.pathname + location.search + (NAV_HASH_RE.test(location.hash) ? '' : location.hash));
      }
    } catch (e) { /* bo qua */ }
    new MutationObserver(navHen).observe($('#main'), { subtree: true, attributes: true, attributeFilter: ['hidden'] });
    window.addEventListener('popstate', function (e) {
      if (navBoQuaPop > 0) {
        navBoQuaPop--;
        if (!navBoQuaPop) { clearTimeout(navBoQuaHen); if (navChoSync) { navChoSync = false; navHen(); } }
        return;
      }
      if (navLop) {
        var dong = navLop;
        navLop = null;
        try { dong(); } catch (x) { /* bo qua */ }
        navHen();
        return;
      }
      // toi muc "man" (bam Tien, hoac vua dong lop phu): chi can dong bo lai
      if (navLaMan(e.state)) { navHen(); return; }
      var man = navManHinh();
      if (man === 'home') return;
      var nut = NAV_BACK[man] && document.getElementById(NAV_BACK[man]);
      try { if (nut) nut.click(); else showDashboard(); } catch (x) { /* bo qua */ }
      navHen();
    });
    navHen();
  }

  // Cho lop phu toan man hinh (on-hom-nay.js): Back cua dien thoai dong lop phu thay vi roi trang
  window.HyvNav = {
    moLop: function (dong) {
      if (!window.history || !history.pushState || typeof dong !== 'function') return;
      if (navLop) { navLop = dong; return; }
      navLop = dong;
      try { history.pushState({ hyv: 'lop' }, '', location.href); } catch (e) { navLop = null; }
    },
    // dong bang nut trong trang: bo muc lich su cua lop phu
    dongLop: function () {
      if (!navLop) return;
      navLop = null;
      if (history.state && history.state.hyv === 'lop') navLui();
      else navHen();
    }
  };

  // Link thay/co gui qua Zalo (trang quan tri "Can nhac hoc"): /?hoc=bai-3 -> mo thang lo trinh bai do.
  // Them &buoc=final (khoa buoc: warmup, vocab, dialog, grammar, game, speak, writing, retell, final)
  // hoac &buoc=7 (so buoc) -> mo luon buoc do — trang bai hoc dung link nay cho "Kiem tra cuoi bai".
  function openLessonFromQuery() {
    var m = /[?&]hoc=([\w-]{1,60})(?:&|$)/.exec(location.search || '');
    if (!m) return;
    var buoc = (/[?&]buoc=([\w-]{1,20})(?:&|$)/.exec(location.search || '') || [])[1] || '';
    var goi = (/[?&]goi=([\w-]{1,60})(?:&|$)/.exec(location.search || '') || [])[1] || ''; // doc truoc khi xoa ?… khoi dia chi
    var mo = (/[?&]mo=([\w-]{1,20})(?:&|$)/.exec(location.search || '') || [])[1] || ''; // &mo=workbook… (trang /khoa-hoc)
    var dang = (/[?&]dang=([\w-]{1,20})(?:&|$)/.exec(location.search || '') || [])[1] || ''; // &buoc=game&dang=sgk: mo thang 1 dang luyen tap
    try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) { /* ignore */ }
    // /?hoc=tiep (nut "Học kiếm sao" o nong trai): may tu chon bai — bai dang hoc chua xong thi hoc tiep bai do,
    // bai da luyen du thi len bai sau. &goi=<bai> = bai gan nhat may chu biet (may moi chua co lich su hoc).
    if (m[1] === 'tiep') {
      var gi =goi ? lessonByUrl('/lessons/' + goi + '.html') : null;
      var t = nextLearnTarget(gi && READY_LEVELS[gi.levelId] ? { levelId: gi.levelId, lesson: gi.lesson } : null);
      if (!t) return; // chua hoc bai nao: o lai trang chu (the "Bắt đầu học")
      writeJSON(LAST_LESSON_KEY, { levelId: t.levelId, url: t.lesson.fullPageUrl, uid: currentUserId() });
      showLessonHub(t.levelId, t.lesson);
      return;
    }
    var info = lessonByUrl('/lessons/' + m[1] + '.html');
    if (!info || !READY_LEVELS[info.levelId]) return;
    // /?hoc=<bai>&mo=<phan> (bai tap ve nha o /khoa-hoc): mo thang phan do, vd mo=workbook -> Luyen tap sach bai tap
    if (mo && typeof ASSIGN_PART_OPEN !== 'undefined' && ASSIGN_PART_OPEN[mo]) {
      pathState = null;
      currentHubLevelId = info.levelId;
      currentHubLesson = info.lesson;
      writeJSON(LAST_LESSON_KEY, { levelId: info.levelId, url: info.lesson.fullPageUrl, uid: currentUserId() });
      ASSIGN_PART_OPEN[mo](info.levelId, info.lesson);
      if (!currentUserId()) setTimeout(function () { showToast('Nhớ đăng nhập để bài làm được lưu và cô thấy điểm nhé!'); }, 900);
      return;
    }
    // showLessonHub tu ghi "bai dang hoc" (tru khi la bai xem thu o cap khac cap em dang hoc)
    showLessonHub(info.levelId, info.lesson);
    if (buoc && pathEnabled(info.lesson)) {
      // Doi biet bai co Khoi dong khong (so buoc co the 6 hoac 7) roi moi tim buoc
      kiemKhoiDong(info.lesson).then(function () {
        var ps = pathStepsOf(info.lesson), idx = -1;
        ps.forEach(function (s, i) { if (s.key === buoc) idx = i; });
        if (idx < 0 && /^\d+$/.test(buoc)) idx = Number(buoc) - 1;
        if (idx >= 0 && idx < ps.length) {
          if (dang && ps[idx].key === 'game') rsSet('game:mode', dang); // showGamePractice mo luon dang nay neu bai co
          openPathStep(info.levelId, info.lesson, idx);
        }
      });
    }
    if (!currentUserId()) setTimeout(function () { showToast('Nhớ đăng nhập để bài học được lưu vào tài khoản của em nhé!'); }, 900);
  }

  function showBoard(which) {
    $('#todayLbCard').hidden = which !== 'today';
    $('#starLbCard').hidden = which !== 'stars';
    $all('[data-board]').forEach(function (b) {
      var on = b.getAttribute('data-board') === which;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    try { sessionStorage.setItem('hyv_board', which); } catch (e) { /* ignore */ }
  }

  // Cho "📅 Hom nay em on gi" (public/js/on-hom-nay.js): dung lai DUNG cac ham cua trang (lich on SRS,
  // the ngu phap, du lieu bai, ngay hoc, nhiem vu) — khong chep lai logic.
  window.HyvDangNhap = function () { openAuthModal('login'); }; // hoi-co.js: khach bam "Hoi co"
  window.HyvHomNay = {
    srsAll: srsAll, srsAnswer: srsAnswer, srsFillDetails: srsFillDetails, srsRecallMatch: srsRecallMatch,
    srsPyParse: srsPyParse, srsStats: srsStats, srsCanBang: srsCanBang, srsDuBao: srsDuBao, srsTuKho: srsTuKho, moOnTap: showSrsPractice,
    SRS_NHANH: SRS_NHANH, SRS_MOI_NGAY: SRS_MOI_NGAY,
    srgPickCards: srgPickCards, srgAnswer: srgAnswer, srgBox: srgBox, SRG_KEY: SRG_KEY,
    loadLessonRawData: loadLessonRawData, lessonByUrl: lessonByUrl, lessonHasAnyProgress: lessonHasAnyProgress,
    getLastLesson: getLastLesson, nextLearnTarget: nextLearnTarget, capBatDau: capBatDau, baiDaHoc: baiDaHoc, getLessonScores: getLessonScores,
    markStudyDay: markStudyDay, demCau: demCauNgayHoc, taskMark: taskMark, syncProgressToServer: syncProgressToServer,
    dateKey: dateKey, readJSON: readJSON, writeJSON: writeJSON, rsGet: rsGet, rsSet: rsSet, esc: rsEsc,
    runTask: runTask, showDashboard: showDashboard, showToast: showToast, renderStreak: renderStreak,
    sfx: function (k) { try { sfxPlay(k); } catch (e) { /* bo qua */ } },
    uid: currentUserId, levelLabel: function (id) { return PRACTICE_LEVEL_LABEL[id] || id; }, capHoc: capHoc, datCapHoc: datCapHoc,
    readyLevels: READY_LEVELS, visitedKey: STORAGE_KEYS.visitedLessons, wrongWordsKey: STORAGE_KEYS.reviewWrongWords
  };

  document.addEventListener('DOMContentLoaded', init);
})();
