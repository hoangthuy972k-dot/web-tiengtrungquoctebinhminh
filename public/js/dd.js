/* ============================================================
   Điểm danh — màn học sinh (/dd?t=<mã QR>). Máy chủ: diem-danh.js
   1) Mở trang khi mã QR còn hạn → máy chủ cấp "vé" (giữ trong sessionStorage của máy em, không nằm trên đường dẫn)
      → em có 10 phút để đăng nhập (nếu chưa) và bấm "Xác nhận có mặt".
   2) Chưa đăng nhập → /?ve=/dd?t=...#dang-nhap; đăng nhập xong trang chủ đưa em về lại đây, vé vẫn còn.
   3) Xong → màn chúc mừng: lời chúc tiếng Trung ngẫu nhiên (chữ Hán + pinyin + nghĩa) + pháo giấy.
   Em chỉ thấy kết quả của chính mình.
   ============================================================ */
(function () {
  'use strict';
  var VE_KEY = 'hyv_dd_ve';
  // Loi chuc ngan (tu soan) — khong lap lai
  var CHUC = [
    ['今天也加油！', 'jīntiān yě jiāyóu!', 'Hôm nay cũng cố lên nhé!'],
    ['学习进步！', 'xuéxí jìnbù!', 'Chúc em học hành tiến bộ!'],
    ['天天开心！', 'tiāntiān kāixīn!', 'Ngày nào cũng vui vẻ nhé!'],
    ['你真棒！', 'nǐ zhēn bàng!', 'Em giỏi lắm!'],
    ['欢迎来上课！', 'huānyíng lái shàngkè!', 'Chào mừng em đến lớp!'],
    ['今天会是美好的一天。', 'jīntiān huì shì měihǎo de yì tiān.', 'Hôm nay sẽ là một ngày tuyệt vời.'],
    ['一起努力吧！', 'yìqǐ nǔlì ba!', 'Cùng nhau cố gắng nào!'],
    ['万事如意！', 'wànshì rúyì!', 'Chúc em vạn sự như ý!'],
    ['心想事成！', 'xīn xiǎng shì chéng!', 'Chúc em muốn gì được nấy!'],
    ['越来越好！', 'yuè lái yuè hǎo!', 'Ngày càng tốt hơn!'],
    ['每天进步一点点。', 'měitiān jìnbù yìdiǎndiǎn.', 'Mỗi ngày tiến bộ một chút.'],
    ['你今天看起来很精神！', 'nǐ jīntiān kàn qǐlai hěn jīngshen!', 'Hôm nay trông em rất có tinh thần!'],
    ['好好学习，天天向上！', 'hǎohǎo xuéxí, tiāntiān xiàng shàng!', 'Chăm chỉ học tập, mỗi ngày tiến lên!'],
    ['相信自己！', 'xiāngxìn zìjǐ!', 'Hãy tin vào bản thân!'],
    ['坚持就是胜利！', 'jiānchí jiù shì shènglì!', 'Kiên trì là chiến thắng!'],
    ['笑一笑，十年少！', 'xiào yi xiào, shí nián shào!', 'Cười một cái, trẻ ra mười tuổi!'],
    ['今天也要开开心心的！', 'jīntiān yě yào kāikāixīnxīn de!', 'Hôm nay cũng phải thật vui nhé!'],
    ['见到你真高兴！', 'jiàndào nǐ zhēn gāoxìng!', 'Gặp em vui quá!'],
    ['中文越说越好！', 'Zhōngwén yuè shuō yuè hǎo!', 'Tiếng Trung càng nói càng giỏi!'],
    ['加油，你可以的！', 'jiāyóu, nǐ kěyǐ de!', 'Cố lên, em làm được mà!'],
    ['学而不厌。', 'xué ér bú yàn.', 'Học mãi không biết chán.'],
    ['一分耕耘，一分收获。', 'yì fēn gēngyún, yì fēn shōuhuò.', 'Có công cày cấy, có ngày gặt hái.'],
    ['千里之行，始于足下。', 'qiān lǐ zhī xíng, shǐ yú zú xià.', 'Đường nghìn dặm bắt đầu từ một bước chân.'],
    ['今天的你也很可爱！', 'jīntiān de nǐ yě hěn kě’ài!', 'Hôm nay em cũng rất đáng yêu!'],
    ['祝你好运！', 'zhù nǐ hǎoyùn!', 'Chúc em may mắn!'],
    ['认真听课哦！', 'rènzhēn tīngkè o!', 'Nhớ nghe giảng chăm chú nhé!'],
    ['你是最棒的！', 'nǐ shì zuì bàng de!', 'Em là giỏi nhất!'],
    ['新的一天，新的开始！', 'xīn de yì tiān, xīn de kāishǐ!', 'Ngày mới, khởi đầu mới!'],
    ['多说多练，进步最快！', 'duō shuō duō liàn, jìnbù zuì kuài!', 'Nói nhiều luyện nhiều, tiến bộ nhanh nhất!'],
    ['有你在，课堂更热闹！', 'yǒu nǐ zài, kètáng gèng rènao!', 'Có em, lớp học càng vui!'],
    ['今天也是元气满满的一天！', 'jīntiān yě shì yuánqì mǎnmǎn de yì tiān!', 'Hôm nay lại là một ngày tràn đầy năng lượng!'],
    ['学习快乐！', 'xuéxí kuàilè!', 'Chúc em học vui!']
  ];

  var the = document.getElementById('hsThe');
  var t = '';
  try { t = new URLSearchParams(location.search).get('t') || ''; } catch (e) { /* bo qua */ }
  t = /^[A-Za-z0-9_-]{6,20}$/.test(t) ? t : '';

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function auth() { try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; } }
  function docVe() { try { return JSON.parse(sessionStorage.getItem(VE_KEY) || 'null'); } catch (e) { return null; } }
  function ghiVe(v) { try { if (v) sessionStorage.setItem(VE_KEY, JSON.stringify(v)); else sessionStorage.removeItem(VE_KEY); } catch (e) { /* bo qua */ } }
  function gio(ms) { var d = new Date(ms); return (d.getHours() < 10 ? '0' : '') + d.getHours() + ':' + (d.getMinutes() < 10 ? '0' : '') + d.getMinutes(); }
  function linkDangNhap() { return '/?ve=' + encodeURIComponent('/dd?t=' + t) + '#dang-nhap'; }
  function goi(path, body, coAuth) {
    var h = { 'Content-Type': 'application/json' }, a = auth();
    if (coAuth && a) h.Authorization = 'Bearer ' + a.token;
    return fetch(path, { method: 'POST', headers: h, body: JSON.stringify(body) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || 'Có lỗi, em thử lại nhé.'); e.status = r.status; e.ma = d.ma; e.lop = d.lop; throw e; }
        return d;
      });
    }, function () { var e = new Error('Mất kết nối mạng — em kiểm tra wifi/4G rồi thử lại nhé.'); e.mang = true; throw e; });
  }
  function lopChip(ten) { return ten ? '<span class="dd-hs-lop">🏫 ' + esc(ten) + '</span>' : ''; }

  function manLoi(ic, tieuDe, chu, nut) {
    the.innerHTML = '<div class="dd-hs-ic" aria-hidden="true">' + ic + '</div><h1>' + esc(tieuDe) + '</h1><p>' + esc(chu) + '</p>' +
      '<div class="dd-hs-nut">' + (nut || '') + '<a class="dd-nut" href="/">Về trang chủ</a></div>';
  }
  function loiTuMayChu(e) {
    if (e.ma === 'het') { ghiVe(null); manLoi('⏱️', 'Mã QR đã đổi', 'Mã trên bảng đổi sau mỗi 15 giây. Em quét lại mã đang chiếu trên bảng nhé.'); return; }
    if (e.ma === 'dong') { ghiVe(null); manLoi('🔒', 'Điểm danh đã đóng', 'Cô đã đóng điểm danh. Nếu em có mặt mà chưa kịp quét, báo cô để cô điểm danh giúp nhé.'); return; }
    if (e.ma === 'chua-ten') { manLoi('📝', 'Em chưa chọn tên trong lớp', e.message, '<a class="dd-nut dd-nut-chinh" href="/">Chọn tên ở Trang chủ</a>'); return; }
    if (e.ma === 'khac-lop') { manLoi('🙈', 'Không đúng lớp', e.message, '<a class="dd-nut dd-nut-chinh" href="' + esc(linkDangNhap()) + '">Đăng nhập tài khoản khác</a>'); return; }
    manLoi('😕', 'Chưa điểm danh được', e.message, '<button type="button" class="dd-nut dd-nut-chinh" id="hsThu">Thử lại</button>');
    var b = document.getElementById('hsThu'); if (b) b.addEventListener('click', batDau);
  }

  function batDau() {
    if (!t) { manLoi('📷', 'Quét mã QR trên bảng', 'Mở camera điện thoại, quét mã QR cô đang chiếu trên bảng để điểm danh.'); return; }
    the.innerHTML = '<div class="dd-hs-xoay" aria-hidden="true"></div><p>Đang kiểm tra mã QR…</p>';
    var v = docVe();
    var conHan = v && v.t === t && v.ve && Date.now() - v.ms < (v.hetMs || 600000) - 5000;
    (conHan ? Promise.resolve(v) : goi('/api/diem-danh/ve', { t: t }).then(function (d) {
      var x = { t: t, ve: d.ve, lop: d.lop, ms: Date.now(), hetMs: d.hetMs };
      ghiVe(x);
      return x;
    })).then(function (x) {
      var a = auth();
      if (!a) { manDangNhap(x); return; }
      manXacNhan(x, a);
    }).catch(loiTuMayChu);
  }
  function manDangNhap(x) {
    the.innerHTML = lopChip(x.lop) + '<div class="dd-hs-ic" aria-hidden="true">👋</div><h1>Đăng nhập để điểm danh</h1>' +
      '<p>Em đăng nhập <b>tài khoản của chính em</b> (tài khoản đã chọn tên trong lớp). Đăng nhập xong web tự đưa em về đây.</p>' +
      '<p class="dd-hs-nho">Em có 10 phút kể từ lúc quét mã.</p>' +
      '<div class="dd-hs-nut"><a class="dd-nut dd-nut-chinh dd-hs-to" href="' + esc(linkDangNhap()) + '">Đăng nhập</a></div>';
  }
  function manXacNhan(x, a) {
    var ten = a.user && a.user.name ? a.user.name : '';
    the.innerHTML = lopChip(x.lop) + '<div class="dd-hs-ic" aria-hidden="true">🙋</div><h1>Em có mặt ở lớp chứ?</h1>' +
      (ten ? '<p class="dd-hs-chao">Xin chào ' + esc(ten) + '!</p>' : '') +
      '<div class="dd-hs-nut"><button type="button" class="dd-nut dd-nut-chinh dd-hs-to" id="hsXacNhan">✋ Xác nhận có mặt</button></div>' +
      '<p class="dd-hs-nho" style="margin-top:14px">Không phải em? <a href="' + esc(linkDangNhap()) + '">Đăng nhập tài khoản khác</a></p>';
    var b = document.getElementById('hsXacNhan');
    b.focus();
    b.addEventListener('click', function () {
      b.disabled = true; b.textContent = 'Đang gửi…';
      goi('/api/diem-danh/quet', { ve: x.ve, t: t }, true).then(function (d) {
        ghiVe(null);
        manXong(d);
      }).catch(function (e) {
        if (e.status === 401) { manDangNhap(x); return; }
        loiTuMayChu(e);
      });
    });
  }
  function manXong(d) {
    var c = CHUC[Math.floor(Math.random() * CHUC.length)];
    var muon = d.st === 'muon';
    var tieuDe = d.lai ? 'Em đã điểm danh rồi!' : muon ? 'Đã điểm danh — em đến muộn' : 'Điểm danh thành công!';
    var phu = d.lai ? 'Hôm nay em đã điểm danh lúc ' + gio(d.ms) + '.' : muon ? (d.phutMuon ? 'Muộn ' + d.phutMuon + ' phút — ' : '') + 'lần sau em đến sớm hơn chút nhé!' : 'Cô đã nhận được rồi. Chúc em buổi học vui!';
    the.innerHTML = lopChip(d.lop) + '<div class="dd-hs-tick' + (muon ? ' muon' : '') + '" aria-hidden="true">' + (muon ? '⏰' : '<svg viewBox="0 0 24 24" width="60" height="60" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="5 12.5 10 17.5 19 7"/></svg>') + '</div>' +
      '<h1>' + esc(tieuDe) + '</h1>' +
      '<p class="dd-hs-gio">' + esc(d.ten || '') + ' · ' + gio(d.ms) + '</p><p>' + esc(phu) + '</p>' +
      '<div class="dd-loi-chuc"><span class="zh" lang="zh">' + esc(c[0]) + '</span><span class="py">' + esc(c[1]) + '</span><span class="vi">' + esc(c[2]) + '</span></div>' +
      '<div class="dd-hs-nut"><a class="dd-nut" href="/">Về trang chủ</a></div>';
    if (window.PhaoGiay && !d.lai) setTimeout(function () { window.PhaoGiay.giay({ so: 170 }); }, 150);
    try { history.replaceState(null, '', '/dd'); } catch (e) { /* bo qua */ }
  }

  batDau();
})();
