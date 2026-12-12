/* Tiệm nhỏ bến sông 河边小店 (/tiem) — hàng hoá, bậc tiệm, đồ trang trí, câu nói của khách, đọc số tiền.
   Dùng chung cho trình duyệt (window.TiemHang) và máy chủ (tiem-ben-song.js require để lọc dữ liệu lưu). */
(function (goc, tao) {
  var X = tao();
  if (typeof module !== 'undefined' && module.exports) module.exports = X; else goc.TiemHang = X;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  // ma, zh, py, vn, luong tu, pinyin luong tu, gia nhap, gia ban, dot hang (= bac tiem mo mon), loai
  // loai: an · uong · qua (trai cay) · mac · hoc · nha
  var H = [
    ['pingguo', '苹果', 'píngguǒ', 'quả táo', '个', 'gè', 2, 3, 0, 'qua'],
    ['shui', '水', 'shuǐ', 'nước', '瓶', 'píng', 1, 2, 0, 'uong'],
    ['mianbao', '面包', 'miànbāo', 'bánh mì', '个', 'gè', 3, 5, 0, 'an'],
    ['jidan', '鸡蛋', 'jīdàn', 'trứng gà', '个', 'gè', 1, 2, 0, 'an'],
    ['niunai', '牛奶', 'niúnǎi', 'sữa bò', '盒', 'hé', 4, 6, 0, 'uong'],
    ['shu', '书', 'shū', 'sách', '本', 'běn', 12, 18, 0, 'hoc'],
    ['beizi', '杯子', 'bēizi', 'cái cốc', '个', 'gè', 7, 10, 0, 'nha'],
    ['cha', '茶', 'chá', 'trà', '杯', 'bēi', 3, 5, 0, 'uong'],
    ['baozi', '包子', 'bāozi', 'bánh bao', '个', 'gè', 2, 4, 0, 'an'],
    ['mifan', '米饭', 'mǐfàn', 'cơm', '碗', 'wǎn', 2, 3, 0, 'an'],

    ['benzi', '本子', 'běnzi', 'quyển vở', '本', 'běn', 3, 5, 1, 'hoc'],
    ['jiaozi', '饺子', 'jiǎozi', 'sủi cảo', '盘', 'pán', 9, 14, 1, 'an'],
    ['kafei', '咖啡', 'kāfēi', 'cà phê', '杯', 'bēi', 8, 12, 1, 'uong'],
    ['naicha', '奶茶', 'nǎichá', 'trà sữa', '杯', 'bēi', 9, 13, 1, 'uong'],
    ['xigua', '西瓜', 'xīguā', 'dưa hấu', '个', 'gè', 10, 15, 1, 'qua'],
    ['yu', '鱼', 'yú', 'con cá', '条', 'tiáo', 14, 20, 1, 'an'],
    ['bi', '笔', 'bǐ', 'cái bút', '支', 'zhī', 2, 4, 1, 'hoc'],
    ['dangao', '蛋糕', 'dàngāo', 'bánh kem', '块', 'kuài', 10, 16, 1, 'an'],
    ['kuzi', '裤子', 'kùzi', 'cái quần', '条', 'tiáo', 30, 42, 1, 'mac'],
    ['yifu', '衣服', 'yīfu', 'quần áo', '件', 'jiàn', 32, 45, 1, 'mac'],

    ['xiangjiao', '香蕉', 'xiāngjiāo', 'quả chuối', '根', 'gēn', 2, 3, 2, 'qua'],
    ['yusan', '雨伞', 'yǔsǎn', 'cái ô, dù', '把', 'bǎ', 16, 24, 2, 'nha'],
    ['hua', '花', 'huā', 'bông hoa', '朵', 'duǒ', 3, 5, 2, 'nha'],
    ['lanqiu', '篮球', 'lánqiú', 'bóng rổ', '个', 'gè', 28, 40, 2, 'nha'],
    ['kuaizi', '筷子', 'kuàizi', 'đôi đũa', '双', 'shuāng', 3, 5, 2, 'nha'],
    ['qunzi', '裙子', 'qúnzi', 'cái váy', '条', 'tiáo', 34, 48, 2, 'mac'],
    ['maozi', '帽子', 'màozi', 'cái mũ', '顶', 'dǐng', 14, 21, 2, 'mac'],
    ['xie', '鞋', 'xié', 'đôi giày', '双', 'shuāng', 38, 55, 2, 'mac'],
    ['yizi', '椅子', 'yǐzi', 'cái ghế', '把', 'bǎ', 25, 36, 2, 'nha'],
    ['ditu', '地图', 'dìtú', 'bản đồ', '张', 'zhāng', 6, 9, 2, 'hoc'],

    ['putao', '葡萄', 'pútao', 'chùm nho', '串', 'chuàn', 7, 11, 3, 'qua'],
    ['guozhi', '果汁', 'guǒzhī', 'nước ép trái cây', '杯', 'bēi', 7, 11, 3, 'uong'],
    ['tang', '糖', 'táng', 'kẹo', '颗', 'kē', 1, 2, 3, 'an'],
    ['xihongshi', '西红柿', 'xīhóngshì', 'cà chua', '个', 'gè', 2, 3, 3, 'an'],
    ['binggan', '饼干', 'bǐnggān', 'bánh quy', '盒', 'hé', 9, 14, 3, 'an'],
    ['qiaokeli', '巧克力', 'qiǎokèlì', 'sô-cô-la', '块', 'kuài', 8, 12, 3, 'an'],
    ['tang2', '汤', 'tāng', 'canh, súp', '碗', 'wǎn', 6, 9, 3, 'an'],
    ['cidian', '词典', 'cídiǎn', 'từ điển', '本', 'běn', 40, 56, 3, 'hoc'],
    ['baozhi', '报纸', 'bàozhǐ', 'tờ báo', '份', 'fèn', 1, 2, 3, 'hoc'],

    ['yanjing', '眼镜', 'yǎnjìng', 'kính mắt', '副', 'fù', 42, 60, 4, 'mac'],
    ['shoubiao', '手表', 'shǒubiǎo', 'đồng hồ đeo tay', '块', 'kuài', 45, 65, 4, 'mac'],
    ['yagao', '牙膏', 'yágāo', 'kem đánh răng', '支', 'zhī', 6, 9, 4, 'nha'],
    ['maojin', '毛巾', 'máojīn', 'khăn mặt', '条', 'tiáo', 8, 12, 4, 'nha'],
    ['wazi', '袜子', 'wàzi', 'đôi tất, vớ', '双', 'shuāng', 5, 8, 4, 'mac'],
    ['jingzi', '镜子', 'jìngzi', 'cái gương', '面', 'miàn', 15, 22, 4, 'nha'],
    ['yuebing', '月饼', 'yuèbing', 'bánh Trung thu', '个', 'gè', 10, 15, 4, 'an'],
    ['deng', '灯', 'dēng', 'cái đèn', '盏', 'zhǎn', 26, 38, 4, 'nha']
  ].map(function (a) { return { ma: a[0], zh: a[1], py: a[2], vn: a[3], lt: a[4], ltpy: a[5], v: a[6], b: a[7], d: a[8], l: a[9] }; });
  var THEO = {};
  H.forEach(function (h) { THEO[h.ma] = h; });

  // Bac tiem: o = so loai hang tren ke · khach = khach moi ngay · gia + tu = dieu kien len bac nay (tu = so tu da THUOC)
  var BAC = [
    { zh: '小摊', vn: 'Sạp nhỏ', o: 6, khach: 6, gia: 0, tu: 0 },
    { zh: '小店', vn: 'Tiệm nhỏ', o: 8, khach: 7, gia: 100, tu: 6 },
    { zh: '杂货店', vn: 'Tiệm tạp hoá', o: 8, khach: 8, gia: 240, tu: 14 },
    { zh: '超市', vn: 'Siêu thị', o: 12, khach: 9, gia: 480, tu: 23 },
    { zh: '百货商店', vn: 'Cửa hàng bách hoá', o: 12, khach: 10, gia: 850, tu: 33 }
  ];
  var DO = [
    { ma: 'denglong', zh: '灯笼', py: 'dēnglong', vn: 'Đèn lồng', gia: 60, td: 'Thêm 1 khách mỗi ngày' },
    { ma: 'fengling', zh: '风铃', py: 'fēnglíng', vn: 'Chuông gió', gia: 90, td: 'Khách vui vẻ chờ lâu hơn' },
    { ma: 'zhaocaimao', zh: '招财猫', py: 'zhāocáimāo', vn: 'Mèo thần tài', gia: 160, td: 'Thưởng gấp đôi khi khách rất hài lòng' },
    { ma: 'huapen', zh: '花盆', py: 'huāpén', vn: 'Chậu hoa', gia: 220, td: 'Trước tiệm có hoa thật đẹp' },
    { ma: 'yugang', zh: '鱼缸', py: 'yúgāng', vn: 'Bể cá vàng', gia: 320, td: 'Thêm 1 khách mỗi ngày' },
    { ma: 'duilian', zh: '对联', py: 'duìlián', vn: 'Câu đối đỏ', gia: 450, td: 'Nhập hàng rẻ hơn 10%' }
  ];

  // Khach noi tinh huong, em tu chon mon hop — nhan MOI mon trong danh sach m
  function loc(ls, them, bo) { return H.filter(function (h) { return (ls.indexOf(h.l) >= 0 || (them || []).indexOf(h.ma) >= 0) && (bo || []).indexOf(h.ma) < 0; }).map(function (h) { return h.ma; }); }
  var TINH = [
    { zh: '我渴了，想喝东西。', py: 'Wǒ kě le, xiǎng hē dōngxi.', vn: 'Tôi khát rồi, muốn uống gì đó.', m: loc(['uong'], ['tang2']) },
    { zh: '我饿了，想吃东西。', py: 'Wǒ è le, xiǎng chī dōngxi.', vn: 'Tôi đói rồi, muốn ăn gì đó.', m: loc(['an', 'qua']) },
    { zh: '我想吃水果。', py: 'Wǒ xiǎng chī shuǐguǒ.', vn: 'Tôi muốn ăn hoa quả.', m: loc(['qua'], ['xihongshi']) },
    { zh: '天气太冷了，我想喝热的。', py: 'Tiānqì tài lěng le, wǒ xiǎng hē rè de.', vn: 'Trời lạnh quá, tôi muốn uống đồ nóng.', m: ['cha', 'kafei', 'tang2', 'naicha', 'niunai', 'shui'] },
    { zh: '今天是我妈妈的生日。', py: 'Jīntiān shì wǒ māma de shēngrì.', vn: 'Hôm nay là sinh nhật mẹ tôi (tìm món quà sinh nhật).', m: ['dangao', 'hua', 'qunzi', 'yifu', 'shoubiao', 'qiaokeli', 'maozi'] },
    { zh: '下雨了！我怎么回家？', py: 'Xià yǔ le! Wǒ zěnme huí jiā?', vn: 'Mưa rồi! Tôi về nhà thế nào đây?', m: ['yusan'] },
    { zh: '我想写汉字。', py: 'Wǒ xiǎng xiě Hànzì.', vn: 'Tôi muốn viết chữ Hán.', m: ['benzi', 'bi'] },
    { zh: '我想打球。', py: 'Wǒ xiǎng dǎ qiú.', vn: 'Tôi muốn chơi bóng.', m: ['lanqiu'] },
    { zh: '我要去旅游，可是不认识路。', py: 'Wǒ yào qù lǚyóu, kěshì bú rènshi lù.', vn: 'Tôi sắp đi du lịch mà không biết đường.', m: ['ditu'] },
    { zh: '我太累了，想坐一会儿。', py: 'Wǒ tài lèi le, xiǎng zuò yíhuìr.', vn: 'Tôi mệt quá, muốn ngồi một lát.', m: ['yizi'] },
    { zh: '这个字我不认识，怎么办？', py: 'Zhège zì wǒ bú rènshi, zěnme bàn?', vn: 'Chữ này tôi không biết, làm thế nào bây giờ?', m: ['cidian'] },
    { zh: '现在几点？我总是不知道。', py: 'Xiànzài jǐ diǎn? Wǒ zǒngshì bù zhīdào.', vn: 'Bây giờ mấy giờ? Tôi lúc nào cũng không biết.', m: ['shoubiao'] },
    { zh: '黑板上的字，我看不清楚。', py: 'Hēibǎn shang de zì, wǒ kàn bu qīngchu.', vn: 'Chữ trên bảng tôi nhìn không rõ.', m: ['yanjing'] },
    { zh: '房间里太黑了。', py: 'Fángjiān li tài hēi le.', vn: 'Trong phòng tối quá.', m: ['deng'] },
    { zh: '我想刷牙。', py: 'Wǒ xiǎng shuā yá.', vn: 'Tôi muốn đánh răng.', m: ['yagao'] },
    { zh: '我想看今天的新闻。', py: 'Wǒ xiǎng kàn jīntiān de xīnwén.', vn: 'Tôi muốn xem tin tức hôm nay.', m: ['baozhi'] },
    { zh: '中秋节快到了！', py: 'Zhōngqiū Jié kuài dào le!', vn: 'Sắp đến Tết Trung thu rồi!', m: ['yuebing'] }
  ];

  /* ---------- so -> chu Han (0–999); truoc luong tu / 块 thi 2 doc la 两 ---------- */
  var CS = '零一二三四五六七八九'.split('');
  function so(n) {
    if (n < 10) return CS[n];
    if (n < 20) return '十' + (n % 10 ? CS[n % 10] : '');
    if (n < 100) return CS[Math.floor(n / 10)] + '十' + (n % 10 ? CS[n % 10] : '');
    var t = Math.floor(n / 100), r = n % 100;
    return (t === 2 ? '两' : CS[t]) + '百' + (!r ? '' : r < 10 ? '零' + CS[r] : r < 20 ? '一十' + (r % 10 ? CS[r % 10] : '') : so(r));
  }
  function soLt(n) { return n === 2 ? '两' : so(n); }
  function tien(n) { return soLt(n) + '块'; }

  return { H: H, THEO: THEO, BAC: BAC, DO: DO, TINH: TINH, THUOC: 3, KMAX: 5, so: so, soLt: soLt, tien: tien };
});
