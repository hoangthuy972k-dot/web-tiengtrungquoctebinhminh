/* Bang am Han Viet cho TEN NGUOI VIET (/ten-han) — "âm: chữ pinyin nghĩa | chữ pinyin nghĩa".
   HO: dung cho chu dau tien (ho). TEN: ten dem + ten. Moi am co the co nhieu chu; chu dau la chu hay dung nhat.
   Nghia ngan gon, de hieu cho hoc sinh. Am khong co o day -> trang bao "chưa có", khong doan. */
(function () {
  'use strict';
  var HO = [
    'Nguyễn: 阮 Ruǎn', 'Trần: 陈 Chén', 'Lê: 黎 Lí', 'Phạm: 范 Fàn', 'Hoàng: 黄 Huáng', 'Huỳnh: 黄 Huáng', 'Phan: 潘 Pān', 'Vũ: 武 Wǔ', 'Võ: 武 Wǔ',
    'Đặng: 邓 Dèng', 'Bùi: 裴 Péi', 'Đỗ: 杜 Dù', 'Hồ: 胡 Hú', 'Ngô: 吴 Wú', 'Dương: 杨 Yáng', 'Lý: 李 Lǐ', 'Đinh: 丁 Dīng', 'Đào: 陶 Táo',
    'Trịnh: 郑 Zhèng', 'Mai: 梅 Méi', 'Lâm: 林 Lín', 'Lương: 梁 Liáng', 'Tạ: 谢 Xiè', 'Hà: 何 Hé', 'Cao: 高 Gāo', 'Vương: 王 Wáng',
    'Trương: 张 Zhāng', 'Tô: 苏 Sū', 'Châu: 周 Zhōu', 'Chu: 周 Zhōu', 'Đoàn: 段 Duàn', 'Lưu: 刘 Liú', 'Kiều: 乔 Qiáo', 'Thái: 蔡 Cài',
    'Tăng: 曾 Zēng', 'Từ: 徐 Xú', 'Quách: 郭 Guō', 'Triệu: 赵 Zhào', 'Tống: 宋 Sòng', 'Khúc: 曲 Qū', 'La: 罗 Luó', 'Mạc: 莫 Mò',
    'Diệp: 叶 Yè', 'Doãn: 尹 Yǐn', 'Phùng: 冯 Féng', 'Âu: 欧 Ōu', 'Thân: 申 Shēn', 'Lục: 陆 Lù', 'Hứa: 许 Xǔ', 'Giang: 江 Jiāng',
    'Tôn: 孙 Sūn', 'Nghiêm: 严 Yán', 'Ông: 翁 Wēng', 'Kim: 金 Jīn', 'Ninh: 宁 Níng', 'Trình: 程 Chéng', 'Lã: 吕 Lǚ', 'Lữ: 吕 Lǚ',
    'Mã: 马 Mǎ', 'Hồng: 洪 Hóng', 'Vi: 韦 Wéi', 'Chung: 钟 Zhōng', 'Lại: 赖 Lài', 'Tiêu: 萧 Xiāo', 'Phí: 费 Fèi', 'Hàn: 韩 Hán',
    'Hầu: 侯 Hóu', 'Tưởng: 蒋 Jiǎng', 'Thạch: 石 Shí', 'Nông: 农 Nóng', 'Bạch: 白 Bái', 'Đàm: 谭 Tán', 'Đồng: 童 Tóng', 'Viên: 袁 Yuán',
    'Uông: 汪 Wāng', 'Văn: 文 Wén', 'Lạc: 骆 Luò', 'Phương: 方 Fāng', 'Quan: 关 Guān', 'Khổng: 孔 Kǒng', 'Mạnh: 孟 Mèng', 'Tạ: 谢 Xiè'
  ];
  var TEN = [
    'Văn: 文 wén văn chương', 'Thị: 氏 shì tên đệm của con gái', 'Đức: 德 dé đạo đức', 'Minh: 明 míng sáng suốt',
    'Anh: 英 yīng anh tài, tinh hoa', 'Hùng: 雄 xióng hùng mạnh', 'Dũng: 勇 yǒng dũng cảm', 'Lan: 兰 lán hoa lan',
    'Hoa: 花 huā bông hoa | 华 huá tinh hoa', 'Hương: 香 xiāng hương thơm', 'Linh: 玲 líng tiếng ngọc kêu | 灵 líng linh hoạt, lanh lợi',
    'Ngọc: 玉 yù ngọc quý', 'Mai: 梅 méi hoa mai', 'Hà: 河 hé dòng sông | 霞 xiá ráng mây', 'Trang: 妆 zhuāng trang điểm, xinh đẹp | 庄 zhuāng trang nghiêm',
    'Thảo: 草 cǎo cỏ thơm', 'Phương: 芳 fāng hương thơm', 'Hạnh: 幸 xìng hạnh phúc', 'Huyền: 玄 xuán huyền diệu', 'Thu: 秋 qiū mùa thu',
    'Xuân: 春 chūn mùa xuân', 'Hạ: 夏 xià mùa hè', 'Đông: 东 dōng phương đông | 冬 dōng mùa đông', 'Hải: 海 hǎi biển', 'Sơn: 山 shān núi',
    'Long: 龙 lóng con rồng', 'Tuấn: 俊 jùn tuấn tú, đẹp trai', 'Nam: 南 nán phương nam', 'Quang: 光 guāng ánh sáng',
    'Thành: 成 chéng thành công | 诚 chéng chân thành | 城 chéng thành trì', 'Trung: 忠 zhōng trung thành | 中 zhōng ở giữa',
    'Hiếu: 孝 xiào hiếu thảo', 'Nghĩa: 义 yì nghĩa khí', 'Tâm: 心 xīn tấm lòng', 'Bảo: 宝 bǎo báu vật', 'Khánh: 庆 qìng niềm vui, chúc mừng',
    'Vy: 薇 wēi hoa tường vi | 微 wēi nhỏ nhắn', 'Nhi: 儿 ér con trẻ', 'Yến: 燕 yàn chim én', 'Nhung: 绒 róng nhung mềm', 'Quỳnh: 琼 qióng ngọc quỳnh',
    'Tú: 秀 xiù xinh đẹp, ưu tú', 'Hằng: 姮 héng chị Hằng | 恒 héng bền lâu', 'Nga: 娥 é người con gái đẹp', 'Thủy: 水 shuǐ nước',
    'Thúy: 翠 cuì xanh biếc', 'Duyên: 缘 yuán duyên phận', 'Giang: 江 jiāng dòng sông', 'Hiền: 贤 xián hiền tài, hiền lành',
    'Thanh: 清 qīng trong sáng | 青 qīng màu xanh', 'Thắng: 胜 shèng chiến thắng', 'Lợi: 利 lì có ích', 'Phúc: 福 fú phúc, may mắn',
    'Phước: 福 fú phúc, may mắn', 'Lộc: 禄 lù tài lộc', 'Thọ: 寿 shòu sống lâu', 'Kiên: 坚 jiān kiên cường', 'Cường: 强 qiáng mạnh mẽ',
    'Hoàng: 皇 huáng nhà vua | 煌 huáng rực rỡ', 'Huy: 辉 huī rực rỡ', 'Khoa: 科 kē khoa học', 'Kiệt: 杰 jié hào kiệt',
    'Phong: 峰 fēng đỉnh núi | 风 fēng ngọn gió', 'Vân: 云 yún mây', 'Tiến: 进 jìn tiến bộ', 'Đạt: 达 dá thành đạt', 'Toàn: 全 quán vẹn toàn',
    'Việt: 越 yuè nước Việt, vượt lên', 'Hưng: 兴 xīng hưng thịnh', 'Hòa: 和 hé hòa thuận', 'Bình: 平 píng bình yên', 'An: 安 ān bình an',
    'Lâm: 林 lín rừng cây', 'Châu: 珠 zhū ngọc trai', 'Diệp: 叶 yè chiếc lá', 'Uyên: 渊 yuān sâu sắc, uyên bác', 'My: 眉 méi lông mày (đẹp)',
    'Ánh: 映 yìng ánh sáng chiếu rọi', 'Nguyệt: 月 yuè mặt trăng', 'Tuyết: 雪 xuě tuyết trắng', 'Băng: 冰 bīng băng trong',
    'Hân: 欣 xīn vui mừng', 'Ngân: 银 yín bạc', 'Kim: 金 jīn vàng', 'Loan: 鸾 luán chim loan', 'Liên: 莲 lián hoa sen', 'Cúc: 菊 jú hoa cúc',
    'Đào: 桃 táo hoa đào', 'Trâm: 簪 zān cây trâm cài tóc', 'Như: 如 rú như ý', 'Ý: 意 yì ý tứ, như ý', 'Tường: 祥 xiáng cát tường',
    'Vinh: 荣 róng vinh quang', 'Quân: 君 jūn người quân tử | 军 jūn quân đội', 'Duy: 维 wéi giữ gìn', 'Khôi: 魁 kuí khôi ngô, đứng đầu',
    'Nhân: 仁 rén nhân ái', 'Thịnh: 盛 shèng thịnh vượng', 'Phát: 发 fā phát đạt', 'Tài: 才 cái tài năng', 'Trí: 智 zhì trí tuệ',
    'Thông: 聪 cōng thông minh', 'Định: 定 dìng kiên định', 'Tùng: 松 sōng cây tùng', 'Trúc: 竹 zhú cây trúc', 'Hiệp: 侠 xiá hiệp sĩ',
    'Hậu: 厚 hòu nhân hậu', 'Lực: 力 lì sức mạnh', 'Mạnh: 孟 mèng người đứng đầu', 'Ninh: 宁 níng yên ổn', 'Quý: 贵 guì quý giá',
    'Tín: 信 xìn chữ tín', 'Thiện: 善 shàn lương thiện', 'Thư: 书 shū sách vở | 舒 shū thư thái', 'Trinh: 贞 zhēn trong trắng, thủy chung',
    'Vĩ: 伟 wěi vĩ đại', 'Vũ: 宇 yǔ vũ trụ | 羽 yǔ lông vũ', 'Võ: 武 wǔ võ nghệ', 'Diễm: 艳 yàn diễm lệ', 'Thùy: 垂 chuí dịu dàng (rủ xuống)',
    'Hồng: 红 hóng màu hồng đỏ | 鸿 hóng chim hồng', 'Nhàn: 闲 xián thong thả', 'Oanh: 莺 yīng chim oanh', 'Phượng: 凤 fèng chim phượng',
    'Quế: 桂 guì cây quế', 'Sương: 霜 shuāng hạt sương', 'Thơ: 诗 shī thơ ca', 'Thi: 诗 shī thơ ca', 'Trân: 珍 zhēn quý báu', 'Tuyền: 泉 quán dòng suối',
    'Hiển: 显 xiǎn hiển vinh', 'Đăng: 登 dēng bước lên | 灯 dēng ngọn đèn', 'Khang: 康 kāng an khang, khỏe mạnh', 'Lam: 蓝 lán màu lam',
    'Nhật: 日 rì mặt trời', 'Quốc: 国 guó đất nước', 'Gia: 嘉 jiā tốt đẹp | 家 jiā gia đình', 'Thiên: 天 tiān bầu trời',
    'Hữu: 友 yǒu bạn bè | 有 yǒu có', 'Công: 功 gōng công lao', 'Chí: 志 zhì ý chí', 'Thế: 世 shì thế gian', 'Đình: 庭 tíng gia đình | 廷 tíng triều đình',
    'Hoài: 怀 huái hoài bão', 'Hào: 豪 háo hào kiệt', 'Huệ: 惠 huì ân huệ | 蕙 huì hoa huệ', 'Khải: 凯 kǎi khải hoàn, chiến thắng',
    'Liễu: 柳 liǔ cây liễu', 'Luân: 伦 lún luân lý', 'Nhã: 雅 yǎ thanh nhã', 'Nhất: 一 yī thứ nhất', 'Phú: 富 fù giàu có', 'Quyên: 娟 juān xinh đẹp',
    'Tân: 新 xīn mới mẻ', 'Thái: 泰 tài thái bình', 'Thuận: 顺 shùn thuận lợi', 'Tiên: 仙 xiān nàng tiên', 'Trọng: 重 zhòng coi trọng',
    'Tuệ: 慧 huì trí tuệ', 'Xương: 昌 chāng xương thịnh', 'Yên: 嫣 yān xinh đẹp | 安 ān yên ổn', 'Bích: 碧 bì xanh biếc', 'Cẩm: 锦 jǐn gấm hoa',
    'Chi: 芝 zhī cỏ linh chi', 'Dung: 蓉 róng hoa phù dung', 'Dương: 阳 yáng mặt trời | 洋 yáng đại dương', 'Kiều: 娇 jiāo kiều diễm',
    'Ly: 璃 lí lưu ly (ngọc)', 'Lệ: 丽 lì xinh đẹp', 'Nguyên: 元 yuán đầu tiên | 源 yuán nguồn', 'Nhiên: 然 rán tự nhiên', 'Thục: 淑 shū hiền thục',
    'Trường: 长 cháng lâu dài', 'Khiêm: 谦 qiān khiêm tốn', 'Hiên: 轩 xuān hiên ngang', 'Khuê: 闺 guī khuê các', 'Uyển: 婉 wǎn uyển chuyển',
    'Vượng: 旺 wàng thịnh vượng', 'Đạo: 道 dào đạo lý', 'Dân: 民 mín nhân dân', 'Sinh: 生 shēng sinh sôi', 'Trà: 茶 chá trà',
    'Hảo: 好 hǎo tốt đẹp', 'Tình: 情 qíng tình cảm', 'Kỳ: 琪 qí ngọc quý', 'Phi: 菲 fēi hương thơm', 'Quyết: 决 jué quyết tâm',
    'Triết: 哲 zhé sáng suốt', 'Tĩnh: 静 jìng yên tĩnh', 'Tịnh: 静 jìng yên tĩnh', 'Lân: 麟 lín kỳ lân', 'Lương: 良 liáng hiền lương',
    'Hạnh: 幸 xìng hạnh phúc', 'Thảo: 草 cǎo cỏ thơm', 'Ngọc: 玉 yù ngọc quý', 'Tâm: 心 xīn tấm lòng', 'Đức: 德 dé đạo đức',
    'Mẫn: 敏 mǐn nhanh nhẹn', 'Hiếu: 孝 xiào hiếu thảo', 'Vỹ: 伟 wěi vĩ đại', 'Tuân: 遵 zūn tuân theo', 'Hợp: 合 hé hòa hợp',
    'Học: 学 xué học tập', 'Lễ: 礼 lǐ lễ nghĩa', 'Trí: 智 zhì trí tuệ'
  ];
  var DAU = { '\u0300': 2, '\u0301': 3, '\u0309': 4, '\u0303': 5, '\u0323': 6 }; // huyen sac hoi nga nang
  // khoa chuan hoa: chu thuong, bo dau thanh (giu â ă ê ô ơ ư đ), + so thanh — "Thuỷ" va "Thủy" cung 1 khoa
  function khoa(s) {
    var t = 1, o = '';
    String(s || '').toLowerCase().normalize('NFD').split('').forEach(function (c) { if (DAU[c]) t = DAU[c]; else o += c; });
    return o.normalize('NFC') + t;
  }
  function doc(ds, laHo) {
    var m = {};
    ds.forEach(function (dong) {
      var i = dong.indexOf(':');
      var am = dong.slice(0, i).trim(), sau = dong.slice(i + 1).trim();
      if (!sau) return;
      var k = khoa(am);
      var cu = m[k] || (m[k] = { am: am, chu: [] });
      sau.split('|').forEach(function (p) {
        var a = p.trim().split(/\s+/);
        if (!a[0] || cu.chu.some(function (x) { return x.c === a[0]; })) return;
        cu.chu.push({ c: a[0], py: a[1] || '', vn: laHo ? 'họ ' + am : a.slice(2).join(' ') });
      });
    });
    return m;
  }
  window.TenHanData = { HO: doc(HO, true), TEN: doc(TEN, false), khoa: khoa };
})();
