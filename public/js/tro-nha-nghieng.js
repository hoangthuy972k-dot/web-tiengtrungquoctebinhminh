/* Quiz nghieng dau tren trang /game: lam bo cau 2 dap an tu tu vung cac bai da
   chon roi mo trang /nghieng (can camera, nhan dien khuon mat tai tu CDN nen o
   trang rieng). Ky luc luu cung khoa 'hyv_tn_kl_nghieng' nen the tro choi o /game
   van hien.                                                                    */
(function () {
  'use strict';
  var T = window.TroNha;
  if (!T) return;

  function tron(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  // Du cho nho-tu.js o trang camera ghi tu sai vao lich on
  function tuGon(v) { return { zh: v.zh, vn: v.vn, py: v.pyGoc || '', hv: v.hv || '', url: v.url || '', on: v.on || 0 }; }

  // Xen ke hai kieu: nhin chu Han chon nghia / nhin nghia chon chu Han
  function boCau(vocab) {
    return T.xepTu(vocab).slice(0, 15).map(function (v, i) {
      var khac = T.nhieu(vocab, v, 1)[0];
      if (!khac) return null;
      var dung = Math.random() < 0.5 ? 0 : 1;
      if (i % 2 === 0) {
        return { tu: tuGon(v), hoi: v.zh, hoiZh: true, trai: dung === 0 ? v.vn : khac.vn, phai: dung === 0 ? khac.vn : v.vn,
          dung: dung, docTruoc: v.zh, why: v.zh + ' = ' + v.vn };
      }
      return { tu: tuGon(v), hoi: v.vn, trai: dung === 0 ? v.zh : khac.zh, phai: dung === 0 ? khac.zh : v.zh, zhOpt: true,
        dung: dung, docSau: v.zh, why: v.vn + ' = ' + v.zh + '' };
    }).filter(Boolean);
  }

  T.dangKy({
    key: 'nghieng',
    ten: 'Quiz nghiêng đầu',
    emoji: '🙆',
    chu: '头',
    nen: 'linear-gradient(160deg,#ff9a6b 0%,#c2412d 100%)',
    moTa: 'Bật camera, nghiêng đầu trái / phải (hoặc cười / há miệng) để chọn đáp án — vừa học vừa vận động.',
    canToiThieu: 4,
    mo: function (hop, o) {
      var cau = boCau(o.vocab || []);
      try { localStorage.setItem('hyv_nghieng', JSON.stringify({ nguon: 'nha', nhan: '', cau: cau, luc: Date.now() })); } catch (e) { /* bo qua */ }
      hop.innerHTML =
        '<div class="tn-nghieng-mo">' +
          '<div class="tn-nghieng-ic" aria-hidden="true">🙆</div>' +
          '<p><b>' + cau.length + ' câu</b> đã sẵn sàng. Trò chơi cần <b>camera</b> và mở ở trang riêng.</p>' +
          '<a class="tn-nghieng-go" href="/nghieng">▶ Mở Quiz nghiêng đầu</a>' +
        '</div>';
      return { dung: function () { /* khong co gi phai dung */ } };
    }
  });

  /* Bon tro van dong truoc camera (trang /van-dong): cau 4 dap an tu tu vung,
     xen ke nhin chu Han chon nghia / nhin nghia chon chu Han. Ky luc: hyv_tn_kl_vd_<tro>. */
  function boCau4(vocab) {
    return T.xepTu(vocab).slice(0, 15).map(function (v, i) {
      var khac = tron(T.nhieu(vocab, v, 3));
      if (khac.length < 1) return null;
      var ds = tron([v].concat(khac));
      if (i % 2 === 0) {
        return { tu: tuGon(v), hoi: v.zh, hoiZh: true, opts: ds.map(function (x) { return x.vn; }), dung: ds.indexOf(v),
          docTruoc: v.zh, why: v.zh + ' = ' + v.vn };
      }
      return { tu: tuGon(v), hoi: v.vn, opts: ds.map(function (x) { return x.zh; }), dung: ds.indexOf(v), zhOpt: true,
        docSau: v.zh, why: v.vn + ' = ' + v.zh + '' };
    }).filter(Boolean);
  }
  [
    { tro: 'chem', ten: 'Chém hoa quả', emoji: '🍉', chu: '切', nen: 'linear-gradient(160deg,#7ed957 0%,#2f8a57 100%)',
      moTa: 'Bật camera, vung ngón tay để chém quả (hoặc chọc bóng) mang đáp án đúng.' },
    { tro: 'theduc', ten: 'Thể dục ABC', emoji: '🤸', chu: '动', nen: 'linear-gradient(160deg,#6bc5ff 0%,#2b6fb8 100%)',
      moTa: 'Mỗi đáp án là một động tác — giơ tay, dang tay… làm đúng động tác để trả lời.' },
    { tro: 'ngoisao', ten: 'Cuộc đua ngôi sao', emoji: '⭐', chu: '星', nen: 'linear-gradient(160deg,#ffd166 0%,#e08a1e 100%)',
      moTa: 'Chơi hai người trước camera: giơ 1–4 ngón tay để chọn A–D, ai đúng trước lấy sao.' },
    { tro: 'dam', ten: 'Võ sĩ chữ Hán', emoji: '🥊', chu: '拳', nen: 'linear-gradient(160deg,#b693ff 0%,#6a3fc4 100%)',
      moTa: 'Bật camera, nắm tay làm găng và đấm trúng thẻ mang đáp án đúng để hạ Bao Cát Ú — đúng liên tiếp có combo.' }
  ].forEach(function (g) {
    T.dangKy({
      key: 'vd_' + g.tro, ten: g.ten, emoji: g.emoji, chu: g.chu, nen: g.nen, moTa: g.moTa, canToiThieu: 4,
      mo: function (hop, o) {
        var cau = boCau4(o.vocab || []);
        try { localStorage.setItem('hyv_vandong', JSON.stringify({ nguon: 'nha', nhan: '', tro: g.tro, cau: cau, luc: Date.now() })); } catch (e) { /* bo qua */ }
        hop.innerHTML =
          '<div class="tn-nghieng-mo">' +
            '<div class="tn-nghieng-ic" aria-hidden="true">' + g.emoji + '</div>' +
            '<p><b>' + cau.length + ' câu</b> đã sẵn sàng. Trò chơi cần <b>camera</b> và mở ở trang riêng.</p>' +
            '<a class="tn-nghieng-go" href="/van-dong?tro=' + g.tro + '">▶ Mở ' + g.ten + '</a>' +
          '</div>';
        return { dung: function () { /* khong co gi phai dung */ } };
      }
    });
  });
})();
