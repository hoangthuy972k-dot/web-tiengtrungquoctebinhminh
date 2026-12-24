/* DocCap — doc bai khoa / hoi thoai / truyen kieu "doc theo cap" (2026-12-24, muc 10 + 14 bao cao giu chan).
   ------------------------------------------------------------------
   · Karaoke: cau dang doc duoc to va cuon vao giua man hinh.
       - Giong may (DocZh / speechSynthesis): doc tung cau, to DUNG cau dang doc.
       - File mp3 ca doan (audio goc giao trinh): khong co moc thoi gian tung cau -> to cau UOC LUONG
         theo so chu (+ quang nghi moi cau). Cham 🔊 o cau nao thi may doc dung cau do.
   · Toc do 0.5× 0.75× 1× 1.25× 1.5× (localStorage 'hyv_doc_toc', dung chung moi trinh doc):
       giong may: DocZh.doc(..., { toc }) / rate; mp3: playbackRate.
   · Pinyin 3 kieu: Luon hien / Chi tu kho / An (PinyinCheDo.cheDoDoc — pinyin-che-do.js).
       "Tu kho" = tu chua thuoc trong On tap (hyv_srs hop < 2) hoac tu moi cua bai (khi tu chua vao lich on).
       Tu da thuoc (hop >= 2) va tu cua bai truoc khong co trong lich on thi coi la da biet.
       Pinyin tung tu lay tu pinyin cua CA CAU (tach am tiet roi gan vao tung chu Han); cau nao gan khong
       khop (so A-rap, chu Latin…) thi dung pinyin cua tu trong tu dien, che do "Luon hien" hien ca dong pinyin.
   · Cham 1 tu: o nho co pinyin, nghia, Han Viet (neu co), so lan gap; to MOI lan xuat hien tu do trong bai;
       nut "+ Sổ từ" dung SoTu.bat (so-tu.js).
   · The cuoi bai: "Em vừa gặp N từ mới · M từ đã biết" + nut on nhanh cac tu moi (lat the; "Chưa nhớ" -> luu Sổ từ).

   API:
     DocCap.amTiet(py)            -> [{ s, b, t, er }] | null   (tach am tiet pinyin; t = 0 (nhe) … 4)
     DocCap.ganPy(zh, py)         -> mang pinyin tung ky tu cua zh | null (khong khop)
     DocCap.tuDien(ds)            -> ham tra(z) tu danh sach {zh, py, vn, hv} (+ On tap, Sổ từ)
     DocCap.loai(z, ctx)          -> 'moi' | 'biet' | ''      ctx: { tuBai: {zh:1}, ten: {zh:1}, tra }
     DocCap.toc() / datToc(x)     -> toc do dang chon
     DocCap.noi(text, o)          -> doc 1 cau theo toc do dang chon (o.xong khi doc xong)
     DocCap.ke(hop, o)            -> ve trinh doc; tra ve { phat, dung, datChe, huy }
     DocCap.moTu(v, o)            -> mo o nghia cua 1 tu
     DocCap.theCuoi(ds, ctx, o)   -> html the cuoi bai; DocCap.ganCuoi(hop, ...) gan nut
     DocCap.onTu(ds, o)           -> mo bo the on nhanh
     DocCap.napCss()                                                                              */
(function () {
  'use strict';
  if (window.DocCap) return;

  var HAN = /[㐀-鿿豈-﫿]/;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function sach(s) { return String(s == null ? '' : s).replace(/<[^>]*>/g, '').trim(); }
  function moi(ds, fn) { Array.prototype.forEach.call(ds, fn); }
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* che do rieng tu */ } }

  /* ---------------- CSS (nap 1 lan) ---------------- */
  var cssXong = false;
  function napCss() {
    if (cssXong) return;
    cssXong = true;
    if (document.querySelector('link[href*="/css/doc-cap.css"]')) return;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = window.__assetUrl ? window.__assetUrl('/css/doc-cap.css') : '/css/doc-cap.css';
    document.head.appendChild(l);
  }

  /* ---------------- 1. Pinyin: tach am tiet + thanh ---------------- */
  var AM = {};
  ('a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng ' +
   'cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo ' +
   'da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo e ei en eng er ' +
   'fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ' +
   'ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ' +
   'ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lv lve ' +
   'ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nun nuo nv nve ' +
   'o ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ' +
   'ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ' +
   'ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ' +
   'ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo')
    .split(' ').forEach(function (x) { AM[x] = 1; });
  var DAU = {};
  [['a', 'āáǎà'], ['e', 'ēéěè'], ['i', 'īíǐì'], ['o', 'ōóǒò'], ['u', 'ūúǔù'], ['v', 'ǖǘǚǜ'], ['n', 'ńňǹ'], ['m', 'ḿ']].forEach(function (p) {
    for (var i = 0; i < p[1].length; i++) DAU[p[1].charAt(i)] = [p[0], p[0] === 'n' ? i + 2 : p[0] === 'm' ? 2 : i + 1];
  });
  DAU['ü'] = ['v', 0];
  function chiaKhuc(kh) {
    var b = '', tone = [];
    for (var i = 0; i < kh.length; i++) {
      var c = kh.charAt(i), d = DAU[c];
      if (d) { b += d[0]; tone.push(d[1]); } else if (/[a-z]/.test(c)) { b += c; tone.push(0); } else return null;
    }
    var n = b.length, nho = {};
    function di(i) {
      if (i === n) return [];
      if (nho[i] !== undefined) return nho[i];
      for (var L = Math.min(7, n - i); L >= 1; L--) {
        var sub = b.substr(i, L), er = false;
        if (!AM[sub]) {
          if (L > 1 && sub.charAt(L - 1) === 'r' && AM[sub.slice(0, -1)] && sub !== 'er') er = true; else continue;
        }
        var j = i + L;
        if (j < n && /[aeo]/.test(b.charAt(j))) continue; // am sau bat dau bang a/e/o phai co dau '
        var sau = di(j);
        if (sau) {
          var t = 0;
          for (var k = i; k < j; k++) if (tone[k]) { t = tone[k]; break; }
          var r = [{ s: kh.substr(i, L), b: er ? sub.slice(0, -1) : sub, t: t, er: er }].concat(sau);
          nho[i] = r;
          return r;
        }
      }
      nho[i] = null;
      return null;
    }
    return di(0);
  }
  // Tach ca chuoi pinyin (co dau cach, dau ', gach noi, dau cau) thanh am tiet
  function amTiet(py) {
    var s = String(py || '').normalize ? String(py || '').normalize('NFC') : String(py || '');
    var khuc = s.toLowerCase().split(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüńňǹḿ]+/), ra = [];
    for (var i = 0; i < khuc.length; i++) {
      if (!khuc[i]) continue;
      var x = chiaKhuc(khuc[i]);
      if (!x) return null;
      ra = ra.concat(x);
    }
    return ra;
  }
  // Pinyin tung ky tu cua zh (ky tu khong phai chu Han -> ''; 儿 hoa (huàr) gan ca am vao chu truoc)
  function ganPy(zh, py) {
    var am = amTiet(py);
    if (!am || !am.length) return null;
    var cs = Array.from(String(zh || '')), ra = [], j = 0, truoc = null;
    for (var i = 0; i < cs.length; i++) {
      var c = cs[i];
      if (!HAN.test(c)) { ra.push(''); continue; }
      if (c === '儿' && truoc && truoc.er) { ra.push(''); truoc = null; continue; }
      if (j >= am.length) return null;
      truoc = am[j++];
      ra.push(truoc.s);
    }
    return j === am.length ? ra : null;
  }

  /* ---------------- 2. Tu dien + tu moi / da biet ---------------- */
  function docSrs() { try { var x = JSON.parse(lsGet('hyv_srs') || '{}'); return x && typeof x === 'object' ? x : {}; } catch (e) { return {}; } }
  function tuDien(ds) {
    var m = {};
    function them(zh, v) {
      zh = sach(zh);
      if (!zh || zh.length > 8 || m[zh] || !/^[㐀-鿿豈-﫿]+$/.test(zh)) return;
      m[zh] = { zh: zh, py: sach(v.py), vn: sach(v.vn), hv: sach(v.hv) };
    }
    (ds || []).forEach(function (v) { if (v) them(v.zh, v); });
    var srs = docSrs();
    Object.keys(srs).forEach(function (zh) { var e = srs[zh]; if (e && e.vn) them(zh, e); });
    if (window.SoTu && window.SoTu.ds) { try { window.SoTu.ds().forEach(function (v) { them(v.zh, v); }); } catch (e) { /* bo qua */ } }
    var tra = function (z) { return m[z] || null; };
    tra.ds = m;
    return tra;
  }
  // 'moi' = tu kho (chua thuoc / tu moi cua bai) · 'biet' = da biet · '' = khong tinh (ten rieng, chu le ngoai tu dien)
  var srsNho = null, srsLuc = 0;
  function srs() { if (!srsNho || Date.now() - srsLuc > 3000) { srsNho = docSrs(); srsLuc = Date.now(); } return srsNho; }
  function loai(z, ctx) {
    ctx = ctx || {};
    if (!z || !HAN.test(z)) return '';
    if (ctx.ten && ctx.ten[z]) return '';
    var e = srs()[z];
    if (e) return (e.box || 0) >= 2 ? 'biet' : 'moi';
    if (ctx.tuBai && ctx.tuBai[z]) return 'moi';
    return ctx.tra && ctx.tra(z) ? 'biet' : '';
  }

  // Tach 1 cau thanh tu (khop dai nhat theo tu dien), gan pinyin tung tu
  function tachCau(zh, py, tra) {
    var cs = Array.from(String(zh || '')), gan = ganPy(zh, py), ra = [], i = 0;
    while (i < cs.length) {
      if (!HAN.test(cs[i])) {
        var z0 = '';
        while (i < cs.length && !HAN.test(cs[i])) z0 += cs[i++];
        ra.push({ z: z0, han: false });
        continue;
      }
      var L = 1;
      for (var k = Math.min(8, cs.length - i); k > 1; k--) {
        var thu = cs.slice(i, i + k).join('');
        if (/^[㐀-鿿豈-﫿]+$/.test(thu) && tra(thu)) { L = k; break; }
      }
      var z = cs.slice(i, i + L).join(''), d = tra(z);
      var p = gan ? gan.slice(i, i + L).join('') : (d ? d.py : '');
      ra.push({ z: z, han: true, py: p, d: d });
      i += L;
    }
    return { tu: ra, khop: !!gan };
  }

  /* ---------------- 3. Toc do + giong doc ---------------- */
  var TOC = [0.5, 0.75, 1, 1.25, 1.5];
  function toc() { var v = parseFloat(lsGet('hyv_doc_toc')); return TOC.indexOf(v) >= 0 ? v : 1; }
  function datToc(x) {
    if (TOC.indexOf(x) < 0) return;
    lsSet('hyv_doc_toc', String(x));
    try { window.dispatchEvent(new CustomEvent('hyv-doc-toc', { detail: { toc: x } })); } catch (e) { /* bo qua */ }
  }
  function tenToc(x) { return String(x).replace('.', ',') + '×'; }
  function noi(text, o) {
    o = o || {};
    text = String(text || '').trim();
    var x = toc(), xong = o.xong || null, da = false;
    function het() { if (da) return; da = true; clearTimeout(hen); if (xong) xong(); }
    // phong khi trinh duyet khong bao xong
    var hen = xong ? setTimeout(het, (1500 + text.length * 520) / x) : 0;
    if (!text) { het(); return; }
    if (window.DocZh) {
      window.DocZh.doc(text, { m: o.m || 'cau', cap: o.cap || '', toc: x, onend: het,
        onerror: function (e) { if (e && /interrupted|canceled/.test(e.error || '')) { da = true; clearTimeout(hen); return; } het(); } });
      return;
    }
    if (!window.speechSynthesis) { het(); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN'; u.rate = Math.max(0.3, Math.min(1.6, 0.9 * x));
      u.onend = het; u.onerror = function (e) { if (e && /interrupted|canceled/.test(e.error || '')) { da = true; clearTimeout(hen); return; } het(); };
      window.speechSynthesis.speak(u);
    } catch (e) { het(); }
  }
  function imLang() { try { if (window.DocZh) window.DocZh.dung(); else if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) { /* bo qua */ } }

  /* ---------------- 4. Thanh cong cu: toc do + pinyin ---------------- */
  function thanhHtml(o) {
    var x = toc(), py = o.py;
    return '<div class="dc-thanh">' +
      '<div class="dc-nhom" role="group" aria-label="Tốc độ đọc"><span class="dc-nhan">Tốc độ</span><span class="dc-ghep">' +
        TOC.map(function (v) { return '<button type="button" class="dc-chip" data-dc-toc="' + v + '" aria-pressed="' + (v === x) + '">' + tenToc(v) + '</button>'; }).join('') + '</span></div>' +
      (py ? '<div class="dc-nhom" role="group" aria-label="Pinyin"><span class="dc-nhan">Pinyin</span><span class="dc-ghep">' +
        ['hien', 'kho', 'an'].map(function (v) {
          return '<button type="button" class="dc-chip" data-dc-py="' + v + '" aria-pressed="' + (v === py) + '">' + ((window.PinyinCheDo && window.PinyinCheDo.NHAN_DOC) || { hien: 'Luôn hiện', kho: 'Chỉ từ khó', an: 'Ẩn' })[v] + '</button>';
        }).join('') + '</span></div>' : '') +
      (o.vn != null ? '<div class="dc-nhom" role="group" aria-label="Bản dịch"><button type="button" class="dc-chip" data-dc-vn aria-pressed="' + !!o.vn + '">Dịch</button></div>' : '') +
    '</div>';
  }

  /* ---------------- 5. O nghia cua tu ---------------- */
  var oTu = null, oDang = null;
  function taoOTu() {
    if (oTu) return oTu;
    oTu = document.createElement('div');
    oTu.className = 'dc-o-tu';
    oTu.id = 'dcOTu';
    oTu.setAttribute('role', 'dialog');
    oTu.setAttribute('aria-labelledby', 'dcOTuZh');
    oTu.hidden = true;
    oTu.innerHTML = '<div class="dc-o-chu"><div class="dc-o-zh hanzi" id="dcOTuZh" lang="zh"></div><div class="dc-o-py"></div>' +
      '<div class="dc-o-vn"></div><div class="dc-o-hv"></div><div class="dc-o-lan"></div></div>' +
      '<div class="dc-o-nut"><button type="button" class="dc-nut is-chinh" data-dc-o="nghe"><span aria-hidden="true">🔊</span> Nghe</button>' +
      '<button type="button" class="dc-nut" data-dc-o="so"></button>' +
      '<button type="button" class="dc-nut" data-dc-o="dong">Đóng</button></div>';
    document.body.appendChild(oTu);
    oTu.addEventListener('click', function (e) {
      var b = e.target.closest('[data-dc-o]');
      if (!b || !oDang) return;
      var k = b.getAttribute('data-dc-o');
      if (k === 'nghe') noi(oDang.v.zh, { m: 'tu' });
      else if (k === 'dong') dongTu(true);
      else if (k === 'so' && window.SoTu) {
        window.SoTu.bat(oDang.v, oDang.o.url || '');
        veNutSo();
      }
    });
    document.addEventListener('click', function (e) {
      if (!oDang || oTu.hidden) return;
      if (e.target.closest('#dcOTu') || (oDang.nut && oDang.nut.contains(e.target))) return;
      if (e.target.closest('.dc-tu')) return; // mo tu khac: ham mo tu lo
      dongTu(false);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && oDang) dongTu(true); });
    var rong = window.innerWidth;
    window.addEventListener('resize', function () { if (window.innerWidth !== rong) { rong = window.innerWidth; dongTu(false); } });
    window.addEventListener('scroll', function () { if (oDang && window.innerWidth >= 720) dongTu(false); }, { passive: true });
    return oTu;
  }
  function veNutSo() {
    var b = oTu.querySelector('[data-dc-o="so"]');
    if (!window.SoTu) { b.hidden = true; return; }
    var co = window.SoTu.co(oDang.v.zh);
    b.hidden = false;
    b.classList.toggle('is-on', co);
    b.setAttribute('aria-pressed', co);
    b.innerHTML = co ? '★ Trong Sổ từ' : '+ Sổ từ';
  }
  // v: { zh, py, vn, hv } · o: { nut (phan tu vua cham), cung (mang phan tu cung tu de to), url }
  function moTu(v, o) {
    o = o || {};
    napCss();
    taoOTu();
    if (oDang) boTo();
    oDang = { v: v, o: o, nut: o.nut };
    var cung = o.cung || [];
    moi(cung, function (el) { el.classList.add('is-cung'); });
    if (o.nut) o.nut.classList.add('is-mo');
    oTu.querySelector('.dc-o-zh').textContent = v.zh;
    oTu.querySelector('.dc-o-py').textContent = v.py || '';
    oTu.querySelector('.dc-o-vn').textContent = v.vn || 'Từ này chưa có nghĩa trong từ điển của bài.';
    oTu.querySelector('.dc-o-vn').classList.toggle('is-thieu', !v.vn);
    var hv = oTu.querySelector('.dc-o-hv');
    hv.hidden = !v.hv;
    hv.innerHTML = v.hv ? 'Hán Việt: <b>' + esc(v.hv) + '</b>' : '';
    var lan = oTu.querySelector('.dc-o-lan');
    lan.hidden = cung.length < 2;
    lan.textContent = cung.length > 1 ? 'Gặp ' + cung.length + ' lần trong bài (đã tô vàng)' : '';
    veNutSo();
    oTu.hidden = false;
    if (window.innerWidth >= 720 && o.nut) {
      var r = o.nut.getBoundingClientRect(), w = oTu.offsetWidth, h = oTu.offsetHeight;
      var x0 = Math.max(12, Math.min(window.innerWidth - w - 12, r.left + r.width / 2 - w / 2)), y = r.bottom + 10;
      if (y + h > window.innerHeight - 12) y = Math.max(12, r.top - h - 10);
      oTu.style.left = x0 + 'px'; oTu.style.top = y + 'px';
    } else { oTu.style.left = ''; oTu.style.top = ''; }
    try { oTu.querySelector('[data-dc-o="nghe"]').focus({ preventScroll: true }); } catch (e) { /* bo qua */ }
  }
  function boTo() {
    if (!oDang) return;
    moi(oDang.o.cung || [], function (el) { el.classList.remove('is-cung'); });
    if (oDang.nut) oDang.nut.classList.remove('is-mo');
  }
  function dongTu(traFocus) {
    if (!oDang) return;
    var nut = oDang.nut;
    boTo();
    oDang = null;
    if (oTu) oTu.hidden = true;
    if (traFocus && nut) try { nut.focus({ preventScroll: true }); } catch (e) { /* bo qua */ }
  }

  /* ---------------- 6. The cuoi bai + on nhanh ---------------- */
  // ds: [{ zh, py, vn, hv }] cac tu trong bai (khong trung) -> { moi: [...], biet: [...] }
  function demTu(ds, ctx) {
    var r = { moi: [], biet: [] }, thay = {};
    ds.forEach(function (v) {
      if (!v || !v.zh || thay[v.zh]) return;
      thay[v.zh] = 1;
      var l = loai(v.zh, ctx);
      if (l) r[l].push(v);
    });
    return r;
  }
  function theCuoi(dem) {
    var n = dem.moi.length, m = dem.biet.length;
    if (!n && !m) return '';
    return '<div class="dc-cuoi" role="status">' +
      '<p class="dc-cuoi-to">' + (n ? 'Em vừa gặp <b>' + n + '</b> từ mới · <b>' + m + '</b> từ đã biết' : 'Cả bài là từ em đã biết (<b>' + m + '</b> từ). Giỏi quá!') + '</p>' +
      (n ? '<div class="dc-cuoi-ds">' + dem.moi.slice(0, 24).map(function (v) {
        return '<button type="button" class="dc-cuoi-tu hanzi" lang="zh" data-dc-cuoi="' + esc(v.zh) + '">' + esc(v.zh) + '</button>';
      }).join('') + '</div>' +
      '<button type="button" class="dc-nut is-chinh" data-dc-on>Ôn ' + n + ' từ mới này</button>' : '') +
    '</div>';
  }
  function ganCuoi(hop, dem, o) {
    var on = hop.querySelector('[data-dc-on]');
    if (on) on.addEventListener('click', function () { onTu(dem.moi, o); });
    moi(hop.querySelectorAll('[data-dc-cuoi]'), function (b) {
      b.addEventListener('click', function () {
        var zh = b.getAttribute('data-dc-cuoi'), v = dem.moi.filter(function (x) { return x.zh === zh; })[0];
        if (v) moTu(v, { nut: b, url: o && o.url });
      });
    });
  }
  // Bo the on nhanh: lat the xem nghia; "Chua nho" -> luu Sổ từ (dua len dau lich On tap)
  function onTu(ds, o) {
    o = o || {};
    napCss();
    ds = ds.slice();
    if (!ds.length) return;
    var i = 0, nho = 0, luu = 0, lat = false;
    var nen = document.createElement('div');
    nen.className = 'dc-on';
    nen.setAttribute('role', 'dialog');
    nen.setAttribute('aria-modal', 'true');
    nen.setAttribute('aria-label', 'Ôn nhanh từ mới');
    document.body.appendChild(nen);
    var truoc = document.activeElement;
    function dong() { nen.remove(); document.removeEventListener('keydown', phim); if (truoc && truoc.focus) try { truoc.focus({ preventScroll: true }); } catch (e) { /* bo qua */ } }
    function phim(e) { if (e.key === 'Escape') dong(); }
    document.addEventListener('keydown', phim);
    nen.addEventListener('click', function (e) { if (e.target === nen) dong(); });
    function ve() {
      if (i >= ds.length) {
        nen.innerHTML = '<div class="dc-on-the"><p class="dc-on-dem">Xong!</p><p class="dc-on-to">Em nhớ <b>' + nho + '/' + ds.length + '</b> từ</p>' +
          (luu ? '<p class="dc-on-phu">' + luu + ' từ chưa nhớ đã vào <a href="/so-tu">Sổ từ</a> — ôn tập ngày mai sẽ hỏi lại trước.</p>' : '<p class="dc-on-phu">Lần sau gặp lại trong bài là em nhận ra ngay.</p>') +
          '<button type="button" class="dc-nut is-chinh" data-on="dong">Đóng</button></div>';
        nen.querySelector('[data-on="dong"]').addEventListener('click', dong);
        nen.querySelector('[data-on="dong"]').focus();
        return;
      }
      var v = ds[i];
      nen.innerHTML = '<div class="dc-on-the"><div class="dc-on-dau"><span class="dc-on-dem">' + (i + 1) + '/' + ds.length + '</span>' +
          '<button type="button" class="dc-x" data-on="dong" aria-label="Đóng">✕</button></div>' +
        '<div class="dc-on-zh hanzi" lang="zh">' + esc(v.zh) + '</div>' +
        '<button type="button" class="dc-nut" data-on="nghe"><span aria-hidden="true">🔊</span> Nghe</button>' +
        (lat ? '<div class="dc-on-nghia"><div class="dc-o-py">' + esc(v.py || '') + '</div><div class="dc-o-vn">' + esc(v.vn || '') + '</div>' +
            (v.hv ? '<div class="dc-o-hv">Hán Việt: <b>' + esc(v.hv) + '</b></div>' : '') + '</div>' +
            '<div class="dc-on-hang"><button type="button" class="dc-nut" data-on="chua">Chưa nhớ' + (window.SoTu ? ' · lưu Sổ từ' : '') + '</button>' +
            '<button type="button" class="dc-nut is-chinh" data-on="nho">Nhớ rồi</button></div>'
          : '<p class="dc-on-phu">Nhớ nghĩa từ này không? Nghĩ trong đầu rồi lật thẻ.</p><button type="button" class="dc-nut is-chinh" data-on="lat">Lật thẻ</button>') +
      '</div>';
      moi(nen.querySelectorAll('[data-on]'), function (b) {
        b.addEventListener('click', function () {
          var k = b.getAttribute('data-on');
          if (k === 'dong') { dong(); return; }
          if (k === 'nghe') { noi(v.zh, { m: 'tu' }); return; }
          if (k === 'lat') { lat = true; ve(); return; }
          if (k === 'nho') nho++;
          if (k === 'chua' && window.SoTu && !window.SoTu.co(v.zh)) { window.SoTu.bat(v, o.url || ''); luu++; }
          i++; lat = false; ve();
        });
      });
      var f = nen.querySelector('[data-on="lat"], [data-on="nho"]');
      if (f) f.focus({ preventScroll: true });
    }
    ve();
  }

  /* ---------------- 7. Trinh doc ----------------
     o: { dong: [{zh, py, vn, sp}], cap (cap / duong dan bai — PinyinCheDo + giong doc), tu: [{zh,py,vn,hv}],
          tuBai: [zh…] tu moi cua bai, ten: {zh:1} ten rieng, audio: <audio> ca doan (hoac null),
          che: 'doc' | 'du' | 'chu' | 'nghe', vn (true/false: che 'doc' co nut Dich), pyMacDinh,
          tenVai(sp), cuoi (true = ve the cuoi bai), url, onPhat(), onHet() }                       */
  function ke(hop, o) {
    napCss();
    if (hop._dc) hop._dc.huy();
    var che = o.che || 'doc', tra = tuDien(o.tu), tuBai = {};
    (o.tuBai || []).forEach(function (z) { z = sach(z); if (z) tuBai[z] = 1; });
    var ctx = { tuBai: tuBai, ten: o.ten || {}, tra: tra };
    var dongs = (o.dong || []).map(function (l) { return tachCau(l.zh, l.py, tra); });
    var vn = o.vn != null ? !!o.vn : lsGet('hyv_doc_vn') === '1';
    var dang = -1, chay = false, luot = 0, au = o.audio || null, conSong = true;
    var nhieuVai = o.tenVai && new Set((o.dong || []).map(function (l) { return l.sp || 0; })).size > 1;
    function cheDoPy() {
      if (che === 'chu' || che === 'nghe') return 'an';
      return window.PinyinCheDo && window.PinyinCheDo.cheDoDoc ? window.PinyinCheDo.cheDoDoc(o.cap, o.pyMacDinh) : (o.pyMacDinh || 'hien');
    }
    function tuHtml(t) {
      if (!t.han) return '<span class="dc-dau">' + esc(t.z) + '</span>';
      var kho = loai(t.z, ctx) === 'moi';
      return '<button type="button" class="dc-tu' + (kho ? ' is-kho' : '') + '" data-z="' + esc(t.z) + '">' +
        (t.py ? '<ruby>' + esc(t.z) + '<rt>' + esc(t.py) + '</rt></ruby>' : esc(t.z)) + '</button>';
    }
    // Dau cau dinh vao tu dung truoc (dau mo ngoac dinh vao tu sau) de dong moi khong bat dau bang dau phay
    function ghepDau(ds) {
      var nhom = [], cho = '';
      ds.forEach(function (t) {
        var h = tuHtml(t);
        if (!t.han && /^[“‘（(《〈「『【]+$/.test(t.z)) { cho += h; return; }
        if (!t.han && nhom.length && !cho) { nhom[nhom.length - 1].push(h); return; }
        nhom.push([cho + h]); cho = '';
      });
      if (cho) nhom.push([cho]);
      return nhom.map(function (g) { var s = g.join(''); return g.length > 1 || /^<span class="dc-dau">/.test(s) && s.indexOf('dc-tu') > 0 ? '<span class="dc-dinh">' + s + '</span>' : s; }).join('');
    }
    function ve() {
      var py = cheDoPy();
      hop.innerHTML = '<div class="dc dc-' + che + ' dc-py-' + py + (vn || che === 'du' ? ' dc-co-vn' : '') + '">' +
        (che === 'chu' || che === 'nghe' ? thanhHtml({}) : thanhHtml({ py: py, vn: che === 'doc' ? vn : null })) +
        '<div class="dc-ds">' + (o.dong || []).map(function (l, i) {
          var d = dongs[i], b = (l.sp || 0) % 2 === 1;
          return '<div class="dc-dong' + (b && nhieuVai ? ' is-b' : '') + (d.khop ? '' : ' is-lech') + '" data-i="' + i + '">' +
            (nhieuVai ? '<span class="dc-vai">' + esc(o.tenVai(l.sp || 0)) + '</span>' : '') +
            '<div class="dc-noi">' +
              '<p class="dc-zh hanzi" lang="zh">' + ghepDau(d.tu) + '</p>' +
              (l.py ? '<p class="dc-pyca" lang="zh-Latn">' + esc(l.py) + '</p>' : '') +
              (l.vn ? '<p class="dc-vn">' + esc(l.vn) + '</p>' : '') +
              (che === 'nghe' ? '<button type="button" class="dc-mo-cau" data-dc-mo>Câu ' + (i + 1) + ' · chạm để xem chữ</button>' : '') +
            '</div>' +
            '<button type="button" class="dc-loa" data-dc-loa="' + i + '" aria-label="Nghe câu ' + (i + 1) + '"><span aria-hidden="true">🔊</span></button>' +
          '</div>';
        }).join('') + '</div>' +
        (o.cuoi ? '<div class="dc-cuoi-hop"></div>' : '') +
      '</div>';
      if (o.cuoi) {
        var tu = [];
        dongs.forEach(function (d) { d.tu.forEach(function (t) { if (t.han) tu.push(t.d ? t.d : { zh: t.z, py: t.py }); }); });
        var dem = demTu(tu, ctx), ch = hop.querySelector('.dc-cuoi-hop');
        ch.innerHTML = theCuoi(dem);
        ganCuoi(ch, dem, o);
      }
      if (dang >= 0) to(dang, false);
    }
    function goc() { return hop.querySelector('.dc'); }
    function to(i, cuon) {
      var g = goc();
      if (!g) return;
      moi(g.querySelectorAll('.dc-dong.is-doc'), function (el) { el.classList.remove('is-doc'); });
      dang = i;
      if (i < 0) return;
      var el = g.querySelector('.dc-dong[data-i="' + i + '"]');
      if (!el) return;
      el.classList.add('is-doc');
      if (cuon !== false) {
        var r = el.getBoundingClientRect();
        if (r.top < 90 || r.bottom > window.innerHeight - 40) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    // --- doc bang giong may, tung cau ---
    function docTu(i, ma) {
      if (ma !== luot || !conSong) return;
      if (i >= dongs.length) { chay = false; to(-1); veNut(); if (o.onHet) o.onHet(); return; }
      to(i);
      noi((o.dong[i] || {}).zh, { m: 'cau', cap: o.capDoc || '', xong: function () {
        if (ma !== luot) return;
        setTimeout(function () { docTu(i + 1, ma); }, 380 / toc());
      } });
    }
    // --- file mp3 ca doan: uoc luong cau dang doc theo so chu ---
    var moc = null;
    function tinhMoc() {
      var w = (o.dong || []).map(function (l) { return (String(l.zh).match(/[㐀-鿿豈-﫿]/g) || []).length + 3; });
      var tong = w.reduce(function (a, b) { return a + b; }, 0), c = 0;
      moc = w.map(function (x) { c += x; return c / tong; });
    }
    function cauTheoGio() {
      if (!au || !au.duration || !isFinite(au.duration)) return -1;
      if (!moc) tinhMoc();
      var f = au.currentTime / au.duration;
      for (var i = 0; i < moc.length; i++) if (f < moc[i]) return i;
      return moc.length - 1;
    }
    var nghe = {
      timeupdate: function () { if (!song()) return; if (!au.paused) to(cauTheoGio()); },
      play: function () { if (!song()) return; luot++; imLang(); chay = true; veNut(); if (o.onPhat) o.onPhat(); },
      pause: function () { if (!song()) return; if (!au.ended) { chay = false; veNut(); } },
      ended: function () { if (!song()) return; chay = false; to(-1); veNut(); if (o.onHet) o.onHet(); }
    };
    function song() { if (!conSong) return false; if (!document.body.contains(hop)) { huy(); return false; } return true; }
    if (au) {
      Object.keys(nghe).forEach(function (k) { au.addEventListener(k, nghe[k]); });
      try { au.playbackRate = au.defaultPlaybackRate = toc(); } catch (e) { /* bo qua */ }
    }
    function phat() {
      if (au) {
        luot++;
        imLang();
        try { au.playbackRate = au.defaultPlaybackRate = toc(); au.currentTime = 0; } catch (e) { /* bo qua */ }
        var p = au.play();
        if (p && p.catch) p.catch(function () { docMay(); });
        return;
      }
      docMay();
    }
    function docMay() {
      chay = true;
      veNut();
      if (o.onPhat) o.onPhat();
      docTu(0, ++luot);
    }
    function dung() {
      luot++;
      chay = false;
      if (au && !au.paused) au.pause();
      imLang();
      to(-1);
      veNut();
    }

    function veNut() { if (o.onTrangThai) o.onTrangThai(chay); }
    function datChe(c) { che = c; ve(); }
    function huy() {
      conSong = false;
      luot++;
      if (au) Object.keys(nghe).forEach(function (k) { au.removeEventListener(k, nghe[k]); });
      window.removeEventListener('hyv-doc-toc', khiToc);
      window.removeEventListener('pinyinchedo', khiPy);
      if (hop._dc === api) hop._dc = null;
    }
    function khiToc() { if (!song()) return; if (au) try { au.playbackRate = au.defaultPlaybackRate = toc(); } catch (e) { /* bo qua */ } moi(hop.querySelectorAll('[data-dc-toc]'), function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-dc-toc') === toc()); }); }
    function khiPy() { if (song()) ve(); }
    window.addEventListener('hyv-doc-toc', khiToc);
    window.addEventListener('pinyinchedo', khiPy);
    hop.onclick = function (e) {
      var b = e.target.closest('button');
      if (!b || !hop.contains(b)) return;
      if (b.hasAttribute('data-dc-toc')) { datToc(+b.getAttribute('data-dc-toc')); return; }
      if (b.hasAttribute('data-dc-py')) { if (window.PinyinCheDo && window.PinyinCheDo.datCheDoDoc) window.PinyinCheDo.datCheDoDoc(b.getAttribute('data-dc-py')); else { o.pyMacDinh = b.getAttribute('data-dc-py'); ve(); } return; }
      if (b.hasAttribute('data-dc-vn')) { vn = !vn; lsSet('hyv_doc_vn', vn ? '1' : '0'); ve(); return; }
      if (b.hasAttribute('data-dc-mo')) { var dd = b.closest('.dc-dong'); dd.classList.add('is-lo'); return; }
      if (b.hasAttribute('data-dc-loa')) {
        var i = +b.getAttribute('data-dc-loa'), ma = ++luot;
        if (au && !au.paused) au.pause();
        chay = false; veNut();
        to(i, false);
        if (o.onPhat) o.onPhat();
        noi(o.dong[i].zh, { m: 'cau', cap: o.capDoc || '', xong: function () { if (ma === luot) to(-1); } });
        return;
      }
      if (b.classList.contains('dc-tu')) {
        var z = b.getAttribute('data-z'), dd2 = b.closest('.dc-dong');
        if (che === 'nghe' && dd2 && !dd2.classList.contains('is-lo')) return;
        var t = null;
        dongs[+dd2.getAttribute('data-i')].tu.some(function (x) { if (x.z === z) { t = x; return true; } return false; });
        var v = t && t.d ? { zh: z, py: t.py || t.d.py, vn: t.d.vn, hv: t.d.hv } : { zh: z, py: t ? t.py : '' };
        if (oDang && oDang.nut === b) { dongTu(true); return; }
        moTu(v, { nut: b, cung: hop.querySelectorAll('.dc-tu[data-z="' + z.replace(/"/g, '') + '"]'), url: o.url });
      }
    };
    var api = { phat: phat, dung: dung, datChe: datChe, huy: huy, dangChay: function () { return chay; } };
    hop._dc = api;
    ve();
    return api;
  }

  window.DocCap = {
    amTiet: amTiet, ganPy: ganPy, tuDien: tuDien, loai: loai, tachCau: tachCau,
    toc: toc, datToc: datToc, TOC: TOC, tenToc: tenToc, noi: noi, imLang: imLang,
    thanhHtml: thanhHtml, moTu: moTu, dongTu: dongTu,
    demTu: demTu, theCuoi: theCuoi, ganCuoi: ganCuoi, onTu: onTu,
    ke: ke, napCss: napCss, esc: esc
  };
})();
