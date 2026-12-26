/* Tiếng Trung ngày Tết (/bai-tet, 2026-12-26 — việc 2 trong danh sách ý tưởng cô duyệt "làm hết").
   5 bài ngắn tự soạn (không chép sách): văn hoá 2–3 câu · từ vựng (chạm để nghe) · hội thoại (ẩn/hiện pinyin, nghĩa) ·
   đố nhanh 5 câu (câu hỏi không có pinyin; mỗi câu một từ khác nhau, không lặp) → xong bài: ✓ (localStorage hyv_bai_tet)
   + sao lần đầu (đã đăng nhập, /api/stars/game) + nút làm thiệp với câu chúc của bài (/thiep-tet?cau=…).
   #bai-3 mở thẳng bài 3. */
(function () {
  'use strict';

  var BAI = [
    {
      ten: 'Lời chúc Tết', zh: '过年好', thiep: '新年快乐',
      vh: 'Người Trung Quốc gặp nhau dịp Tết hay nói <b lang="zh">过年好</b> (Tết vui nhé) hoặc <b lang="zh">新年快乐</b>. Khi chúc người lớn tuổi, thêm <b lang="zh">您</b> cho lễ phép: <span lang="zh">祝您身体健康</span>.',
      tu: [
        ['过年', 'guònián', 'ăn Tết, đón Tết'], ['新年', 'xīnnián', 'năm mới'], ['快乐', 'kuàilè', 'vui vẻ'],
        ['祝', 'zhù', 'chúc'], ['身体', 'shēntǐ', 'cơ thể, sức khoẻ'], ['健康', 'jiànkāng', 'khoẻ mạnh'],
        ['万事如意', 'wànshì rúyì', 'vạn sự như ý'], ['恭喜', 'gōngxǐ', 'chúc mừng']
      ],
      hoi: [
        ['A', '新年快乐！', 'xīnnián kuàilè!', 'Chúc mừng năm mới!'],
        ['B', '新年快乐！祝你身体健康！', 'xīnnián kuàilè! zhù nǐ shēntǐ jiànkāng!', 'Chúc mừng năm mới! Chúc bạn mạnh khoẻ!'],
        ['A', '谢谢！也祝你万事如意！', 'xièxie! yě zhù nǐ wànshì rúyì!', 'Cảm ơn! Cũng chúc bạn vạn sự như ý!'],
        ['B', '谢谢，过年好！', 'xièxie, guònián hǎo!', 'Cảm ơn, Tết vui nhé!']
      ],
      them: [{ h: 'Chúc ông bà lớn tuổi, câu nào lễ phép nhất?', d: ['祝您身体健康！', '你好吗？', '恭喜你！'], dung: 0, giai: 'Dùng 您 (ngài, ông/bà) và chúc sức khoẻ là hợp nhất với người lớn tuổi.' }]
    },
    {
      ten: 'Lì xì', zh: '红包', thiep: '学习进步',
      vh: 'Trung Quốc cũng có lì xì: người lớn cho trẻ em <b lang="zh">红包</b> (bao đỏ) đựng <b lang="zh">压岁钱</b> — tiền "trấn tuổi", mong các em lớn thêm một tuổi bình an. Nhận bằng hai tay và nói lời chúc lại nhé.',
      tu: [
        ['红包', 'hóngbāo', 'bao lì xì'], ['压岁钱', 'yāsuìqián', 'tiền mừng tuổi'], ['给', 'gěi', 'cho, đưa'],
        ['收', 'shōu', 'nhận'], ['爷爷', 'yéye', 'ông nội'], ['孩子', 'háizi', 'đứa trẻ, con'],
        ['学习', 'xuéxí', 'học tập'], ['进步', 'jìnbù', 'tiến bộ']
      ],
      hoi: [
        ['Bé', '爷爷，新年快乐！', 'yéye, xīnnián kuàilè!', 'Ông ơi, chúc mừng năm mới!'],
        ['Ông', '好孩子，这是给你的红包。', 'hǎo háizi, zhè shì gěi nǐ de hóngbāo.', 'Cháu ngoan, đây là lì xì cho cháu.'],
        ['Bé', '谢谢爷爷！祝您身体健康！', 'xièxie yéye! zhù nín shēntǐ jiànkāng!', 'Cháu cảm ơn ông! Chúc ông mạnh khoẻ!'],
        ['Ông', '祝你学习进步！', 'zhù nǐ xuéxí jìnbù!', 'Chúc cháu học hành tiến bộ!']
      ],
      them: [{ h: 'Nhận lì xì từ người lớn, em nên làm gì?', d: ['Nhận bằng hai tay, cảm ơn và chúc lại', 'Mở ra đếm tiền ngay', 'Cất đi, không nói gì'], dung: 0, giai: 'Nhận bằng hai tay rồi nói 谢谢 và chúc lại là lễ phép.' }]
    },
    {
      ten: 'Cơm tất niên', zh: '年夜饭', thiep: '年年有余',
      vh: 'Đêm giao thừa cả nhà quây quần ăn <b lang="zh">年夜饭</b>. Miền Bắc Trung Quốc hay gói <b lang="zh">饺子</b> (sủi cảo); mâm nào cũng có <b lang="zh">鱼</b> vì "cá" đọc giống <b lang="zh">余</b> (dư) — chúc năm nào cũng dư dả.',
      tu: [
        ['年夜饭', 'niányèfàn', 'cơm tất niên'], ['饺子', 'jiǎozi', 'sủi cảo'], ['鱼', 'yú', 'cá'],
        ['粽子', 'zòngzi', 'bánh gói lá (như bánh chưng)'], ['一起', 'yìqǐ', 'cùng nhau'], ['好吃', 'hǎochī', 'ngon'],
        ['除夕', 'chúxī', 'đêm giao thừa'], ['为什么', 'wèishénme', 'tại sao']
      ],
      hoi: [
        ['Mẹ', '今天是除夕，我们一起吃年夜饭吧！', 'jīntiān shì chúxī, wǒmen yìqǐ chī niányèfàn ba!', 'Hôm nay là giao thừa, cả nhà cùng ăn cơm tất niên nhé!'],
        ['Minh', '太好了！有饺子吗？', 'tài hǎo le! yǒu jiǎozi ma?', 'Tuyệt quá! Có sủi cảo không mẹ?'],
        ['Mẹ', '有饺子，也有鱼。', 'yǒu jiǎozi, yě yǒu yú.', 'Có sủi cảo, có cả cá nữa.'],
        ['Minh', '为什么要吃鱼？', 'wèishénme yào chī yú?', 'Sao phải ăn cá hả mẹ?'],
        ['Mẹ', '"鱼"和"余"一样，年年有余！', '"yú" hé "yú" yíyàng, niánnián yǒu yú!', '"Cá" đọc giống "dư" — năm nào cũng dư dả!']
      ],
      them: [{ h: 'Vì sao mâm cơm Tết của người Trung Quốc hay có cá?', d: ['Vì 鱼 đọc giống 余 (dư dả)', 'Vì cá rẻ nhất', 'Vì Tết phải ăn chay'], dung: 0, giai: '鱼 yú và 余 yú đồng âm, nên có cá là mong 年年有余.' }]
    },
    {
      ten: 'Phong tục ngày Tết', zh: '春节', thiep: '大吉大利',
      vh: 'Trước Tết người ta dán <b lang="zh">春联</b> (câu đối đỏ) hai bên cửa và chữ <b lang="zh">福</b>. Chữ 福 hay được dán <b>ngược</b>, vì "<span lang="zh">福倒了</span>" (phúc ngược) đọc giống "<span lang="zh">福到了</span>" (phúc đến rồi).',
      tu: [
        ['春节', 'Chūnjié', 'Tết Nguyên đán'], ['春联', 'chūnlián', 'câu đối Tết'], ['福', 'fú', 'phúc'],
        ['贴', 'tiē', 'dán'], ['倒', 'dào', 'ngược, lộn ngược'], ['到', 'dào', 'đến'],
        ['放鞭炮', 'fàng biānpào', 'đốt pháo'], ['门', 'mén', 'cửa']
      ],
      hoi: [
        ['A', '你看，门上的福字倒了！', 'nǐ kàn, mén shang de fú zì dào le!', 'Bạn xem, chữ Phúc trên cửa bị ngược rồi!'],
        ['B', '不是"倒了"，是"福到了"！', 'bú shì "dào le", shì "fú dào le"!', 'Không phải "ngược", mà là "phúc đến rồi"!'],
        ['A', '哈哈，原来是这样！', 'hāha, yuánlái shì zhèyàng!', 'Ha ha, hoá ra là vậy!'],
        ['B', '我们也去贴春联吧。', 'wǒmen yě qù tiē chūnlián ba.', 'Mình cũng đi dán câu đối nhé.']
      ],
      them: [{ h: 'Dán chữ 福 lộn ngược có ý gì?', d: ['"Phúc đến rồi" — 倒 đọc giống 到', 'Dán nhầm, phải sửa lại', 'Để xua đuổi ma quỷ'], dung: 0, giai: '倒 dào (ngược) đồng âm với 到 dào (đến): 福倒了 = 福到了.' }]
    },
    {
      ten: 'Đi chúc Tết', zh: '拜年', thiep: '万事如意',
      vh: 'Những ngày đầu năm mọi người đến nhà họ hàng, bạn bè <b lang="zh">拜年</b> (chúc Tết). Khách nói lời chúc, chủ nhà mời <b lang="zh">请进</b>, <b lang="zh">请坐</b>, mời uống trà, ăn hoa quả.',
      tu: [
        ['拜年', 'bàinián', 'đi chúc Tết'], ['欢迎', 'huānyíng', 'hoan nghênh, chào mừng'], ['请进', 'qǐng jìn', 'mời vào'],
        ['请坐', 'qǐng zuò', 'mời ngồi'], ['喝茶', 'hē chá', 'uống trà'], ['水果', 'shuǐguǒ', 'hoa quả'],
        ['叔叔', 'shūshu', 'chú'], ['阿姨', 'āyí', 'cô, dì']
      ],
      hoi: [
        ['Vương', '叔叔、阿姨，过年好！我来给你们拜年了。', 'shūshu, āyí, guònián hǎo! wǒ lái gěi nǐmen bàinián le.', 'Chú, cô, Tết vui ạ! Cháu đến chúc Tết cô chú.'],
        ['Cô', '欢迎欢迎！快请进！', 'huānyíng huānyíng! kuài qǐng jìn!', 'Chào cháu! Vào nhà đi cháu!'],
        ['Chú', '请坐，喝茶吧，也吃点儿水果。', 'qǐng zuò, hē chá ba, yě chī diǎnr shuǐguǒ.', 'Ngồi đi cháu, uống trà, ăn chút hoa quả nhé.'],
        ['Vương', '谢谢！祝你们新年快乐，万事如意！', 'xièxie! zhù nǐmen xīnnián kuàilè, wànshì rúyì!', 'Cháu cảm ơn! Chúc cô chú năm mới vui vẻ, vạn sự như ý!']
      ],
      them: [{ h: 'Khách vừa đến cửa, chủ nhà nên nói gì?', d: ['欢迎！请进！', '再见！', '对不起！'], dung: 0, giai: '欢迎 (chào mừng) + 请进 (mời vào) là lời đón khách.' }]
    }
  ];
  var KHOA = 'hyv_bai_tet';

  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  function noi(t) {
    if (!t) return;
    if (window.DocZh) { window.DocZh.doc(t, { m: 'cau' }); return; }
    try { var u = new SpeechSynthesisUtterance(t); u.lang = 'zh-CN'; u.rate = 0.8; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { /* may khong doc */ }
  }
  function xong() { try { return JSON.parse(localStorage.getItem(KHOA) || '{}') || {}; } catch (e) { return {}; } }
  function tron(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var LOA = '<svg class="bt-loa" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>';
  var main = $('#btMain');

  /* ---------------- danh sách bài ---------------- */
  function veDs() {
    var x = xong(), so = BAI.filter(function (b, i) { return x[i + 1]; }).length;
    $('#btVe').href = '/'; $('#btVeChu').textContent = 'Trang chủ';
    document.title = 'Tiếng Trung ngày Tết · Hi Hán 喜汉';
    main.innerHTML =
      '<section class="tt-dau"><p class="tt-nhan">Mùa Tết trên Hi Hán</p><h1>Tiếng Trung ngày Tết</h1>' +
        '<p class="tt-loi">5 bài ngắn, mỗi bài khoảng 5 phút: đọc chuyện Tết, học từ, nghe hội thoại rồi đố nhanh. Đã xong <b>' + so + '/5</b> bài.</p></section>' +
      '<ol class="bt-ds">' + BAI.map(function (b, i) {
        var d = x[i + 1];
        return '<li><a class="bt-the' + (d ? ' is-xong' : '') + '" href="#bai-' + (i + 1) + '">' +
          '<span class="bt-the-zh" lang="zh">' + esc(b.zh) + '</span>' +
          '<span class="bt-the-chu"><small>Bài ' + (i + 1) + '</small><b>' + esc(b.ten) + '</b><small>' + b.tu.length + ' từ · hội thoại · 5 câu đố</small></span>' +
          '<span class="bt-the-tt" aria-label="' + (d ? 'Đã xong' : 'Chưa học') + '">' + (d ? '✓' : '›') + '</span></a></li>';
      }).join('') + '</ol>' +
      '<a class="bt-thiep-moi" href="/thiep-tet"><span lang="zh" aria-hidden="true">福</span><span><b>Làm thiệp chúc Tết chữ Hán</b><small>Chọn câu chúc, tập viết, ghi tên rồi gửi bạn bè</small></span></a>';
    window.scrollTo(0, 0);
  }

  /* ---------------- một bài ---------------- */
  var cau = [], cauI = 0, dung = 0, baiI = 0;
  function taoDo(b) { // 5 câu: 4 từ khác nhau x 3 kiểu + 1 câu văn hoá
    var tu = tron(b.tu).slice(0, 4), kieu = ['nghia', 'chu', 'nghe', 'nghia'], ds = [];
    tu.forEach(function (t, i) {
      var k = kieu[i];
      // câu nghe: bỏ từ đồng âm (倒/到 đều dào) để không có hai đáp án nghe giống nhau
      var nhieu = tron(b.tu.filter(function (x) { return x[0] !== t[0] && (k !== 'nghe' || x[1] !== t[1]); })).slice(0, 3);
      var dap = tron([t].concat(nhieu));
      ds.push({
        k: k, t: t,
        h: k === 'nghia' ? 'Từ này nghĩa là gì?' : k === 'chu' ? 'Chọn chữ Hán đúng:' : 'Nghe rồi chọn từ đúng:',
        de: k === 'nghia' ? '<span lang="zh">' + esc(t[0]) + '</span>' : k === 'chu' ? esc(t[2]) : '',
        d: dap.map(function (x) { return k === 'nghia' ? esc(x[2]) : '<span lang="zh">' + esc(x[0]) + '</span>'; }),
        dung: dap.indexOf(t),
        giai: t[0] + ' (' + t[1] + ') — ' + t[2]
      });
    });
    var v = b.them[0], th = tron(v.d.map(function (x, i) { return { x: x, i: i }; }));
    ds.splice(2, 0, { k: 'vh', h: v.h, de: '', d: th.map(function (o) { return /[\u4e00-\u9fff]/.test(o.x) ? '<span lang="zh">' + esc(o.x) + '</span>' : esc(o.x); }), dung: th.map(function (o) { return o.i; }).indexOf(v.dung), giai: v.giai });
    return ds;
  }
  function veBai(i) {
    var b = BAI[i];
    baiI = i;
    $('#btVe').href = '#'; $('#btVeChu').textContent = 'Các bài Tết';
    document.title = 'Bài ' + (i + 1) + ': ' + b.ten + ' · Tiếng Trung ngày Tết';
    main.innerHTML =
      '<section class="tt-dau"><p class="tt-nhan">Bài ' + (i + 1) + '/5 · Tiếng Trung ngày Tết</p>' +
        '<h1>' + esc(b.ten) + ' <span lang="zh" class="bt-h1-zh">' + esc(b.zh) + '</span></h1></section>' +
      '<section class="tt-buoc bt-vh" aria-label="Chuyện Tết"><h2><span class="tt-so" aria-hidden="true">1</span>Chuyện Tết</h2><p>' + b.vh + '</p></section>' +
      '<section class="tt-buoc" aria-labelledby="btTuT"><h2 id="btTuT"><span class="tt-so" aria-hidden="true">2</span>Từ mới <small class="bt-goi">chạm để nghe</small></h2>' +
        '<div class="bt-tu-luoi">' + b.tu.map(function (t) {
          return '<button type="button" class="bt-tu" data-noi="' + esc(t[0]) + '"><span class="bt-tu-zh" lang="zh">' + esc(t[0]) + '</span><span class="bt-tu-py">' + esc(t[1]) + '</span><span class="bt-tu-vn">' + esc(t[2]) + '</span>' + LOA + '</button>';
        }).join('') + '</div></section>' +
      '<section class="tt-buoc" aria-labelledby="btHoiT"><h2 id="btHoiT"><span class="tt-so" aria-hidden="true">3</span>Hội thoại</h2>' +
        '<div class="bt-hoi-cong"><label><input type="checkbox" id="btPy" checked> Pinyin</label><label><input type="checkbox" id="btVn" checked> Nghĩa</label>' +
          '<button type="button" class="bt-nghe-het" id="btNgheHet">' + LOA + 'Nghe cả bài</button></div>' +
        '<ul class="bt-hoi" id="btHoi">' + b.hoi.map(function (h, j) {
          return '<li class="bt-cau' + (j % 2 ? ' is-phai' : '') + '"><span class="bt-ai">' + esc(h[0]) + '</span>' +
            '<button type="button" class="bt-bong" data-noi="' + esc(h[1]) + '"><span class="bt-c-zh" lang="zh">' + esc(h[1]) + '</span><span class="bt-c-py">' + esc(h[2]) + '</span><span class="bt-c-vn">' + esc(h[3]) + '</span></button></li>';
        }).join('') + '</ul></section>' +
      '<section class="tt-buoc" aria-labelledby="btDoT" id="btDo"><h2 id="btDoT"><span class="tt-so" aria-hidden="true">4</span>Đố nhanh</h2><div id="btDoNd"></div></section>';
    cau = taoDo(b); cauI = 0; dung = 0;
    veCau();
    main.onclick = function (e) {
      var n = e.target.closest('[data-noi]');
      if (n) { noi(n.getAttribute('data-noi')); return; }
      if (e.target.closest('#btNgheHet')) { ngheHet(b); return; }
      var d = e.target.closest('[data-dap]');
      if (d && !d.disabled) { chonDap(+d.getAttribute('data-dap')); return; }
      if (e.target.closest('[data-do-nghe]')) { noi(cau[cauI].t[0]); return; }
      if (e.target.closest('#btTiep')) { cauI++; veCau(); return; }
      if (e.target.closest('#btLai')) { cau = taoDo(b); cauI = 0; dung = 0; veCau(); }
    };
    main.onchange = function (e) {
      if (e.target.id === 'btPy') $('#btHoi').classList.toggle('an-py', !e.target.checked);
      if (e.target.id === 'btVn') $('#btHoi').classList.toggle('an-vn', !e.target.checked);
    };
    window.scrollTo(0, 0);
  }
  function ngheHet(b) {
    var i = 0, ds = $all('.bt-bong');
    (function tiep() {
      if (i >= b.hoi.length || baiI !== BAI.indexOf(b)) { ds.forEach(function (x) { x.classList.remove('dang-doc'); }); return; }
      ds.forEach(function (x, j) { x.classList.toggle('dang-doc', j === i); });
      noi(b.hoi[i][1]);
      var dai = Math.max(1600, Array.from(b.hoi[i][1]).length * 380);
      i++;
      setTimeout(tiep, dai);
    })();
  }
  function veCau() {
    var nd = $('#btDoNd');
    if (cauI >= cau.length) { ketQua(nd); return; }
    var c = cau[cauI];
    nd.innerHTML =
      '<p class="bt-do-tien">Câu ' + (cauI + 1) + '/' + cau.length + '</p>' +
      '<p class="bt-do-h">' + esc(c.h) + '</p>' +
      (c.k === 'nghe' ? '<button type="button" class="bt-do-nghe" data-do-nghe>' + LOA + 'Nghe lại</button>' : c.de ? '<p class="bt-do-de">' + c.de + '</p>' : '') +
      '<div class="bt-dap' + (c.k === 'vh' ? ' is-dai' : '') + '">' + c.d.map(function (x, i) { return '<button type="button" class="bt-dap-o" data-dap="' + i + '">' + x + '</button>'; }).join('') + '</div>' +
      '<p class="bt-giai" id="btGiai" aria-live="polite"></p>';
    if (c.k === 'nghe') setTimeout(function () { noi(c.t[0]); }, 250);
  }
  function chonDap(i) {
    var c = cau[cauI], ok = i === c.dung;
    if (ok) dung++;
    $all('[data-dap]').forEach(function (b, j) {
      b.disabled = true;
      if (j === c.dung) b.classList.add('is-dung');
      else if (j === i) b.classList.add('is-sai');
    });
    $('#btGiai').innerHTML = (ok ? '<b class="ok">Đúng rồi!</b> ' : '<b class="sai">Chưa đúng.</b> ') + esc(c.giai) +
      ' <button type="button" class="bt-tiep" id="btTiep">' + (cauI + 1 < cau.length ? 'Câu tiếp →' : 'Xem kết quả →') + '</button>';
    if (c.t) noi(c.t[0]);
    var t = $('#btTiep'); if (t) t.focus();
  }
  function ketQua(nd) {
    var b = BAI[baiI], dat = dung >= 4, x = xong(), lanDau = dat && !x[baiI + 1];
    if (dat) { x[baiI + 1] = 1; try { localStorage.setItem(KHOA, JSON.stringify(x)); } catch (e) { /* bo qua */ } }
    nd.innerHTML =
      '<div class="bt-kq' + (dat ? ' is-dat' : '') + '">' +
        '<p class="bt-kq-so"><b>' + dung + '/' + cau.length + '</b> câu đúng</p>' +
        '<p>' + (dat ? 'Giỏi quá! Em đã xong bài <b>' + esc(b.ten) + '</b>.' : 'Gần được rồi! Đúng từ 4 câu là xong bài — em làm lại nhé.') + '</p>' +
        '<p class="bt-kq-sao" id="btSao"></p>' +
        '<div class="bt-kq-nut">' +
          (dat ? '<a class="tt-nut-chinh bt-a" href="/thiep-tet?cau=' + encodeURIComponent(b.thiep) + '">Làm thiệp “' + esc(b.thiep) + '” →</a>' : '') +
          (dat && baiI + 1 < BAI.length ? '<a class="tt-nut-phu bt-a" href="#bai-' + (baiI + 2) + '">Bài tiếp: ' + esc(BAI[baiI + 1].ten) + '</a>' : '') +
          '<button type="button" class="tt-nut-phu" id="btLai">Làm lại đố nhanh</button>' +
          '<a class="tt-nut-phu bt-a" href="#">Về danh sách bài</a>' +
        '</div></div>';
    var a = auth();
    if (lanDau && a) {
      fetch('/api/stars/game', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token }, body: JSON.stringify({ n: 5, tro: 'bai-tet' }) })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { if (j && j.gameAwarded) $('#btSao').textContent = '+' + j.gameAwarded + ' sao ⭐'; })
        .catch(function () { /* bo qua */ });
    } else if (lanDau) $('#btSao').textContent = 'Đăng nhập để được cộng sao cho bài sau nhé.';
  }

  function theoHash() {
    var m = /^#bai-(\d)$/.exec(location.hash), i = m ? +m[1] - 1 : -1;
    if (i >= 0 && i < BAI.length) veBai(i); else veDs();
  }
  window.addEventListener('hashchange', theoHash);
  theoHash();
})();
