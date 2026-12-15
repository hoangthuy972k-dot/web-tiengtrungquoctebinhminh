/* ══════════════════════════════════════════════════════════════════
   TRANG TRO CHOI TU HOC  (/game) — hoc sinh tu choi o nha
   ------------------------------------------------------------------
   Mot trang duy nhat phuc vu ca hai:
     · hoc sinh tu choi  — co dong ho, co diem
     · thay/co chieu lop — chu to, khong dem nguoc

   Danh sach bai lay tu APP_DATA (public/js/data.js) nen PHU DU
   moi cap do va moi bai dang co tren web — chon bai nao thi tro
   choi lay dung tu vung cua bai do.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var $ = function (s, g) { return (g || document).querySelector(s); };
  var $all = function (s, g) { return Array.prototype.slice.call((g || document).querySelectorAll(s)); };

  var state = {
    cheDo: 'hoc',
    level: 'hsk1',
    lessons: [],      // [{url, ten, so}]
    picked: {},       // url -> 1
    phien: null       // phien choi dang mo
  };

  /* ---------------- nho lua chon ---------------- */
  function luu() {
    try {
      localStorage.setItem('hyv_game', JSON.stringify({
        cheDo: state.cheDo, level: state.level, picked: Object.keys(state.picked)
      }));
    } catch (e) { /* bo qua */ }
  }
  var chuaTungChon = false; // lan dau vao San choi (chua luu lua chon nao) -> tu chon theo cap em dang hoc
  function doc() {
    try {
      var d = JSON.parse(localStorage.getItem('hyv_game') || '{}');
      if (d.level) state.level = d.level;
      if (Array.isArray(d.picked)) d.picked.forEach(function (u) { state.picked[u] = 1; });
      chuaTungChon = !d.level || !Array.isArray(d.picked) || !d.picked.length;
    } catch (e) { chuaTungChon = true; }
  }
  /* Ra soat bo cuc 2026-12-08: truoc day o cap do luon mac dinh "HSK 1" (giao trinh cu) va moi tro bi khoa cho toi
     khi em tu chon bai. Gio: chua tung chon thi lay CAP EM DANG HOC (giong trang chu: tai khoan -> may -> bai mo
     gan nhat) va chon san cac bai em da hoc (chua hoc bai nao thi Bai 1) -> vao la choi duoc. */
  function docJSON(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function capDangHoc() {
    var a = docJSON('hyv_auth'), c = '';
    if (a && a.user) c = a.user.capHoc || '';
    else c = (docJSON('hyv_cap_hoc') || {}).lv || '';
    if (!c) c = (docJSON('hyv_last_lesson') || {}).levelId || '';
    if (capDo().some(function (l) { return l.id === c; })) return c;
    // chua ghim cap, chua co bai mo gan nhat: lay cap em da hoc nhieu bai nhat
    var nhat = '', soNhat = 0;
    capDo().forEach(function (l) { var n = baiDaHoc(l.id).length; if (n > soNhat) { soNhat = n; nhat = l.id; } });
    return nhat;
  }
  function baiDaHoc(level) {
    var diem = docJSON('hyv_lesson_scores') || {}, mo = docJSON('hyv_visited_lessons') || {};
    return baiCua(level).filter(function (l) {
      return mo[l.url] || (diem[l.url] && Object.keys(diem[l.url]).length);
    });
  }
  function chonSanTheoCap(level) {
    state.picked = {};
    var ds = baiDaHoc(level);
    if (!ds.length) ds = baiCua(level).slice(0, 1);
    ds.forEach(function (l) { state.picked[l.url] = 1; });
  }
  function macDinhTheoCapHoc() {
    if (!chuaTungChon) return;
    // khach moi / chua hoc bai nao: HSK 1 giao trinh moi (cap trang chu goi y cho nguoi moi bat dau), Bai 1
    var c = capDangHoc() || (capDo().some(function (l) { return l.id === 'hsk1v3'; }) ? 'hsk1v3' : '');
    if (!c) return;
    state.level = c;
    chonSanTheoCap(c);
  }

  /* ---------------- danh sach cap do & bai ---------------- */
  // data.js khai bao `const APP_DATA` nen bien nam o pham vi script
  // chung chu KHONG gan len window — phai doc thang bang typeof.
  function duLieu() {
    return (typeof APP_DATA !== 'undefined') ? APP_DATA : {};
  }

  function capDo() {
    var D = duLieu();
    return (D.levels || []).filter(function (l) {
      return (D.lessons && D.lessons[l.id] || []).length;
    });
  }
  function baiCua(level) {
    var D = duLieu();
    var ds = (D.lessons && D.lessons[level]) || [];
    return ds.filter(function (b) { return b && b.fullPageUrl; }).map(function (b, i) {
      return {
        url: b.fullPageUrl,
        so: b.number || b.id || (i + 1),
        ten: b.title || b.name || ('Bài ' + (i + 1))
      };
    });
  }

  /* ---------------- nap tu vung cua mot bai ----------------
     File du lieu bai hoc la script gan bien toan cuc (vocabData...),
     nen nap trong iframe an de khong lam ban bien cua trang nay va
     de bai sau khong de len bai truoc.                              */
  var kho = {};
  function napBai(url) {
    if (kho[url]) return Promise.resolve(kho[url]);
    var src = url.replace('/lessons/', '/js/').replace('.html', '-data.js');
    return new Promise(function (resolve) {
      var ifr = document.createElement('iframe');
      ifr.style.display = 'none';
      document.body.appendChild(ifr);
      var xong = false;
      function tra(ds) {
        if (xong) return;
        xong = true;
        kho[url] = ds;
        try { document.body.removeChild(ifr); } catch (e) { /* bo qua */ }
        resolve(ds);
      }
      var d = ifr.contentDocument;
      var sc = d.createElement('script');
      sc.src = src;
      sc.onload = function () {
        var raw = (ifr.contentWindow && ifr.contentWindow.vocabData) || [];
        tra(raw.filter(function (v) { return v && v.zh && v.vn; }).map(function (v) {
          return {
            zh: v.zh, py: v.py || '', vn: v.vn, hv: v.hv || '',
            em: v.em || '', pos: v.pos || '',     // pos: tro xep tu theo tu loai can
            hanzi: Array.isArray(v.hanzi) ? v.hanzi : [],
            // cau vi du cua tu: On bai cu (on-bai-cu.js) dung cho dang 'dien tu vao cau'
            ex_zh: v.ex_zh || '', ex_py: v.ex_py || '', ex_vn: v.ex_vn || ''
          };
        }));
      };
      sc.onerror = function () { tra([]); };
      d.body.appendChild(sc);
      setTimeout(function () { tra([]); }, 8000);   // file hong thi khong treo mai
    });
  }
  /* ---------------- nap cau cua bai (cho tro dung cau) ----------------
     Cau sap xep (sorts) va trac nghiem (mcs) cua tung bai nam trong file du lieu
     Che do lop hoc /js/lop-<cap>.js (tools/build-lop.js) — gan window.LOP_DATA[cap]. */
  var napLopHua = {};
  function napLop(level) {
    if (!napLopHua[level]) {
      napLopHua[level] = new Promise(function (resolve) {
        var sc = document.createElement('script');
        sc.src = '/js/lop-' + level + '.js';
        sc.onload = function () { resolve((window.LOP_DATA && window.LOP_DATA[level]) || []); };
        sc.onerror = function () { delete napLopHua[level]; resolve([]); };
        document.head.appendChild(sc);
      });
    }
    return napLopHua[level];
  }
  // loai: 'sorts' | 'mcs' — gop cau cua cac bai dang chon (khop theo duong dan bai, khong thi theo so bai)
  function napCauDaChon(loai) {
    var ds = state.lessons.filter(function (l) { return state.picked[l.url]; });
    return napLop(state.level).then(function (list) {
      var out = [];
      ds.forEach(function (l) {
        var b = null;
        for (var i = 0; i < list.length && !b; i++) if (list[i].url === l.url) b = list[i];
        for (i = 0; i < list.length && !b; i++) if (String(list[i].n) === String(l.so)) b = list[i];
        if (b && Array.isArray(b[loai])) out = out.concat(b[loai]);
      });
      return out;
    });
  }

  function napDaChon() {
    var urls = state.lessons.filter(function (l) { return state.picked[l.url]; })
      .map(function (l) { return l.url; });
    return Promise.all(urls.map(napBai)).then(function (phan) {
      var ra = [], thay = {};
      phan.forEach(function (ds) {
        ds.forEach(function (v) {
          if (thay[v.zh]) return;
          thay[v.zh] = 1;
          ra.push(v);
        });
      });
      return ra;
    });
  }

  /* ---------------- ve man chuan bi ---------------- */
  function veCapDo() {
    var sel = $('#ghLevel');
    sel.innerHTML = capDo().map(function (l) {
      return '<option value="' + l.id + '">' + l.name + '</option>';
    }).join('');
    if (!capDo().some(function (l) { return l.id === state.level; })) {
      state.level = (capDo()[0] || {}).id || 'hsk1';
    }
    sel.value = state.level;
    sel.addEventListener('change', function () {
      state.level = sel.value;
      state.picked = {};
      // doi cap: chon san cac bai em da hoc o cap do (chua hoc bai nao thi de em tu chon)
      baiDaHoc(state.level).forEach(function (l) { state.picked[l.url] = 1; });
      veBai();
      luu();
    });
  }

  function veBai() {
    state.lessons = baiCua(state.level);
    var wrap = $('#ghLessons');
    if (!state.lessons.length) {
      wrap.innerHTML = '<span class="gh-trong">Cấp này chưa có bài nào.</span>';
      demBai();
      return;
    }
    wrap.innerHTML = state.lessons.map(function (l) {
      return '<button type="button" class="gh-bai-o' + (state.picked[l.url] ? ' on' : '') +
        '" data-url="' + l.url + '" title="' + String(l.ten).replace(/"/g, '&quot;') + '">Bài ' + l.so + '</button>';
    }).join('');
    $all('.gh-bai-o', wrap).forEach(function (b) {
      b.addEventListener('click', function () {
        var u = b.getAttribute('data-url');
        if (state.picked[u]) delete state.picked[u]; else state.picked[u] = 1;
        b.classList.toggle('on');
        demBai();
        luu();
      });
    });
    demBai();
  }

  function demBai() {
    var ds = state.lessons.filter(function (l) { return state.picked[l.url]; });
    var p = $('#ghCount');
    if (!ds.length) {
      p.innerHTML = 'Chưa chọn bài nào — bấm vào số bài ở trên.';
      p.classList.remove('on');
    } else {
      p.innerHTML = '✓ Đang chọn: <b>' + ds.map(function (l) { return 'Bài ' + l.so; }).join(' · ') + '</b>';
      p.classList.add('on');
    }
    veTro();
  }

  /* ---------------- danh sach tro choi ---------------- */
  // Tranh minh hoa ve rieng cho tung tro (public/images/tro-choi/<key>.svg); tro moi chua co tranh thi dung emoji
  var TRANH = { tocdo: 1, thelat: 1, keoco: 1, doantau: 1, manhghep: 1, zombie: 1, chemqua: 1, nghieng: 1, domin: 1, keotha: 1,
    vd_chem: 1, vd_theduc: 1, vd_ngoisao: 1, vd_dam: 1, noel: 1 };
  TRANH['noel-goi'] = 1; // 🎁 Xưởng gói quà (tro-nha-noel-goi.js)
  var TRANH_V = '2';
  TRANH['noel-cay'] = 1; // 🎄 Trang tri cay thong theo loi (tro-nha-noel-cay.js)
  TRANH['noel-truot'] = 1; // Trượt tuyết qua cổng chữ (tro-nha-noel-truot.js)
  // 🧧 Bo tro mua Tet (tro-nha-tet*.js)
  TRANH['tet-phao'] = 1; TRANH['tet-banh'] = 1; TRANH['tet-den'] = 1; TRANH['tet-loc'] = 1;
  function veTro() {
    var wrap = $('#ghGames');
    var soBai = state.lessons.filter(function (l) { return state.picked[l.url]; }).length;
    wrap.innerHTML = window.Arcade.danhSach().map(function (g) {
      var moTa = state.cheDo === 'lop' ? (g.moTaLop || g.moTa) : g.moTa;
      // Tro nao co tranh rieng thi dung tranh, khong thi dung emoji co lon.
      var coTranh = TRANH[g.key];
      var hinh = coTranh
        ? '<img class="gh-game-anh" src="/images/tro-choi/' + g.key + '.svg?v=' + TRANH_V + '" alt="" loading="lazy" decoding="async">'
        : g.anh
        ? '<span class="gh-game-hinh" style="background-image:url(\'' + g.anh + '\')"></span>'
        : '<span class="gh-game-emoji">' + g.emoji + '</span>';
      // Ky luc ca nhan cua tro nay (tro-nha.js luu khi ket thuc van)
      var kl = window.TroNha && window.TroNha.docKyLuc ? window.TroNha.docKyLuc(g.key) : 0;
      return '<button type="button" class="gh-game" data-game="' + g.key + '"' + (soBai ? '' : ' disabled') + '>' +
        '<span class="gh-game-tranh' + (coTranh ? ' co-tranh' : '') + '" style="--nen:' + (g.nen || '') + '">' +
          (coTranh ? '' : '<span class="gh-game-chu" aria-hidden="true">' + (g.chu || '') + '</span>') +
          hinh +
        '</span>' +
        '<span class="gh-game-duoi">' +
          '<span class="gh-game-ten">' + g.ten + '</span>' +
          '<span class="gh-game-mo">' + moTa + '</span>' +
          '<span class="gh-game-chan">' +
            '<span class="gh-game-kl' + (kl > 0 ? ' has-kl' : '') + '">' + (kl > 0 ? '🏆 Kỷ lục <b>' + kl + '</b>' : '✨ Chưa chơi') + '</span>' +
            '<span class="gh-game-choi" aria-hidden="true">Chơi ngay ▶</span>' +
          '</span>' +
        '</span>' +
      '</button>';
    }).join('');
    if (!soBai) {
      wrap.insertAdjacentHTML('afterbegin', '<p class="gh-nhac">Chọn ít nhất một bài ở trên rồi mới chơi được.</p>');
    }
    $all('.gh-game[data-game]', wrap).forEach(function (b) {
      b.addEventListener('click', function () { batDau(b.getAttribute('data-game')); });
    });
    // Tranh loi tai (mang yeu) thi ve lai emoji tren nen mau
    $all('.gh-game-anh', wrap).forEach(function (img) {
      img.addEventListener('error', function () {
        var g = window.Arcade.kho[img.closest('.gh-game').getAttribute('data-game')];
        var khung = img.parentNode;
        khung.classList.remove('co-tranh');
        khung.innerHTML = '<span class="gh-game-chu" aria-hidden="true">' + (g.chu || '') + '</span><span class="gh-game-emoji">' + g.emoji + '</span>';
      });
    });
  }

  /* ---------------- vao choi ---------------- */
  function batDau(key) {
    var g = window.Arcade.kho[key];
    var ds = state.lessons.filter(function (l) { return state.picked[l.url]; });
    $('#ghSetup').hidden = true;
    $('#ghPlay').hidden = false;
    $('#ghPlayTen').textContent = g.emoji + ' ' + g.ten;
    $('#ghPlayBai').textContent = ds.map(function (l) { return 'Bài ' + l.so; }).join(' · ');
    $('#ghStage').innerHTML = '<p class="gh-dangtai">' + (g.canCau ? 'Đang lấy câu của bài…' : 'Đang lấy từ vựng…') + '</p>';
    document.body.classList.toggle('gh-dang-lop', state.cheDo === 'lop');

    // Tro tu lo du lieu (On bai cu — on-bai-cu.js): can ca tu vung (con pinyin, tro tu bo), cau trac nghiem va cau sap xep
    if (g.tuLay) {
      $('#ghStage').innerHTML = '<p class="gh-dangtai">Đang lấy từ vựng và câu của bài…</p>';
      Promise.all([napDaChon(), napCauDaChon('mcs'), napCauDaChon('sorts')]).then(function (r) {
        if ($('#ghPlay').hidden) return; // da thoat trong luc tai
        if (state.phien) state.phien.dung();
        state.phien = g.mo($('#ghStage'), {
          vocab: r[0], mcs: r[1], sorts: r[2], level: state.level,
          nhan: ds.map(function (l) { return 'Bài ' + l.so; }).join(' · '),
          thoat: thoat
        });
      });
      return;
    }

    // Tro dung cau (tro-nha-cau.js): lay cau sap xep / trac nghiem thay cho tu vung
    if (g.canCau) {
      napCauDaChon(g.canCau).then(function (cau) {
        if ($('#ghPlay').hidden) return; // da thoat trong luc tai
        if (g.chuanCau) cau = g.chuanCau(cau);
        if (state.phien) state.phien.dung();
        state.phien = window.Arcade.mo($('#ghStage'), key, {
          cau: cau,
          nhan: ds.map(function (l) { return 'Bài ' + l.so; }).join(' · '),
          thoat: thoat
        });
      });
      return;
    }

    napDaChon().then(function (vocab) {
      if (!vocab.length) {
        $('#ghStage').innerHTML = '<p class="ar-thieu">Những bài vừa chọn chưa có dữ liệu từ vựng. Chọn bài khác giúp mình nhé.</p>';
        return;
      }
      if (state.phien) state.phien.dung();
      state.phien = window.Arcade.mo($('#ghStage'), key, {
        vocab: vocab,
        cheDo: state.cheDo
      });
    });
  }

  function thoat() {
    if (window.NhacNen) window.NhacNen.tat();
    if (state.phien) { state.phien.dung(); state.phien = null; }
    $('#ghStage').innerHTML = '';
    $('#ghPlay').hidden = true;
    $('#ghSetup').hidden = false;
    document.body.classList.remove('gh-dang-lop');
    veTro(); // ky luc vua lap hien ngay tren the tro choi
  }

  /* ---------------- khoi dong ---------------- */
  function chay() {
    doc();
    macDinhTheoCapHoc();

    $all('#ghMode button').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-mode') === state.cheDo);
      b.addEventListener('click', function () {
        state.cheDo = b.getAttribute('data-mode');
        $all('#ghMode button').forEach(function (x) {
          x.classList.toggle('active', x === b);
        });
        veTro();
        luu();
      });
    });

    $('#ghAll').addEventListener('click', function () {
      state.lessons.forEach(function (l) { state.picked[l.url] = 1; });
      veBai(); luu();
    });
    $('#ghNone').addEventListener('click', function () {
      state.picked = {};
      veBai(); luu();
    });
    $('#ghRand').addEventListener('click', function () {
      if (!state.lessons.length) return;
      state.picked = {};
      var l = state.lessons[Math.floor(Math.random() * state.lessons.length)];
      state.picked[l.url] = 1;
      veBai(); luu();
    });
    $('#ghBack').addEventListener('click', thoat);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('#ghPlay').hidden) thoat();
    });

    veCapDo();
    veBai();

    // /game?tro=<khoa>: mo thang mot tro (vd. lien ket 'On bai cu' tu trang chu). Chua chon bai thi cuon toi the tro do.
    var tro = '';
    try { tro = new URLSearchParams(location.search).get('tro') || ''; } catch (e) { /* bo qua */ }
    if (tro && window.Arcade.kho[tro]) {
      if (state.lessons.some(function (l) { return state.picked[l.url]; })) batDau(tro);
      else {
        var the = $('.gh-game[data-game="' + tro + '"]');
        if (the) { the.classList.add('gh-game-goi'); try { the.scrollIntoView({ block: 'center' }); } catch (e) { /* bo qua */ } }
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chay);
  else chay();
})();
