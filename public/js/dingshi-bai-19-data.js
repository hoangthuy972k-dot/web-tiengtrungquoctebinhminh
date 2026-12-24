// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 19: 闲置经济是真正的共享经济 (Kinh tế đồ để không mới là kinh tế chia sẻ thật sự)
// 第7单元 经济篇 · 课文一 · Nguồn: 顶石中文 (tr. PDF 277–286) + 学以致用 đơn vị 7 (tr. 312–322: 众说纷纭 讨论一 男性消费和女性消费, 对簿公堂（一）闲鱼小法庭, 针锋相对（一）知识付费, 妙笔生花 写作（一）脱贫致富)
// 47 từ mới (* = từ mở rộng) · 13 điểm ngữ pháp (6 重点句型与词汇 + 1 词语搭配 超乎 + 6 成语/惯用语) · 4 phần 趁热打铁
// Ôn xoáy ốc: ví dụ và bài tập lồng ngữ pháp 顶石 Bài 1–18 (可谓, 起初, 经过……的磨合, 切勿, 毫无, 区区, 一时间, 说到底, 宁愿……也, 相比之下, 何必, 何苦, 无所适从, 日趋, 反之, 况且)
// SINH bằng script từ bản soạn — sách không có đáp án: mọi đáp án là đáp án tự giải
// ══════════════════════════════════════════

var vocabData = [
 {
  "n": 1,
  "zh": "闲置",
  "py": "xiánzhì",
  "pos": "Tính từ",
  "vn": "bỏ không, để không, không dùng tới",
  "hv": "nhàn trí",
  "em": "📦",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 搁置在一边不用 — gác sang một bên, không dùng tới. 闲 = rảnh, không có việc; 置 = đặt, để. 闲置物品 / 闲置物 = đồ để không (còn dùng được nhưng chủ không dùng nữa); 闲置经济 = kinh tế đồ để không, tức mua bán lại đồ cũ, đồ thừa.",
   "Hán Việt “nhàn trí” không dùng trong tiếng Việt; dịch tự nhiên: “bỏ không, để không, không dùng đến, nằm im”. Hay đứng sau chủ ngữ làm vị ngữ (很多设备闲置着), làm định ngữ (闲置资金 — vốn nhàn rỗi, 闲置房屋 — nhà bỏ trống), hoặc trong khung 闲置在 + nơi chốn (闲置在抽屉里). Trong bài còn dùng như danh từ: 创造闲置 / 消化闲置 (tạo ra / tiêu hoá đồ để không)."
  ],
  "usage": "Hay gặp: 闲置物品, 闲置资金, 闲置房屋, 闲置在……里, 长期闲置, 闲置交易. (từ mở rộng *)",
  "collo": [
   "闲置物品",
   "闲置资金",
   "长期闲置",
   "闲置交易"
  ],
  "ex_zh": "大量的旧手机闲置在人们的抽屉里。",
  "ex_py": "Dàliàng de jiù shǒujī xiánzhì zài rénmen de chōuti lǐ.",
  "ex_vn": "Rất nhiều điện thoại cũ đang nằm im trong ngăn kéo của mọi người.",
  "exList": [
   {
    "zh": "大量的旧手机闲置在人们的抽屉里。",
    "py": "Dàliàng de jiù shǒujī xiánzhì zài rénmen de chōuti lǐ.",
    "vn": "Rất nhiều điện thoại cũ đang nằm im trong ngăn kéo của mọi người."
   },
   {
    "zh": "这台跑步机买回来以后只用了两次，就一直闲置在阳台上。",
    "py": "Zhè tái pǎobùjī mǎi huílai yǐhòu zhǐ yòng le liǎng cì, jiù yìzhí xiánzhì zài yángtái shàng.",
    "vn": "Chiếc máy chạy bộ này mua về mới dùng hai lần rồi cứ để không ngoài ban công."
   },
   {
    "zh": "学校把几间闲置的教室改成了阅览室。",
    "py": "Xuéxiào bǎ jǐ jiān xiánzhì de jiàoshì gǎichéng le yuèlǎnshì.",
    "vn": "Nhà trường sửa mấy phòng học bỏ trống thành phòng đọc."
   }
  ],
  "colloFull": [
   {
    "zh": "闲置物品",
    "py": "xiánzhì wùpǐn",
    "vn": "đồ dùng để không"
   },
   {
    "zh": "闲置资金",
    "py": "xiánzhì zījīn",
    "vn": "vốn nhàn rỗi"
   },
   {
    "zh": "长期闲置",
    "py": "chángqī xiánzhì",
    "vn": "để không lâu ngày"
   },
   {
    "zh": "闲置交易",
    "py": "xiánzhì jiāoyì",
    "vn": "giao dịch đồ để không"
   },
   {
    "zh": "闲置在抽屉里",
    "py": "xiánzhì zài chōuti lǐ",
    "vn": "nằm im trong ngăn kéo"
   }
  ],
  "patterns": [
   {
    "s": "N + 闲置在 + nơi chốn",
    "m": "cái gì nằm im / bỏ không ở đâu"
   },
   {
    "s": "闲置 + 物品 / 资金 / 房屋",
    "m": "đồ / vốn / nhà để không"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhà ai cũng có không ít đồ để không, ném đi thì phí, mà giữ lại thì chiếm chỗ.",
    "answer": "谁家都有不少闲置物品，扔了可惜，留着又占地方。",
    "answerPy": "Shuí jiā dōu yǒu bùshǎo xiánzhì wùpǐn, rēng le kěxī, liú zhe yòu zhàn dìfang.",
    "note": "Ôn 可惜 + cấu trúc đối 又…… (trình độ HSK 5).",
    "pair": "闲置物品"
   },
   {
    "promptLang": "vi",
    "prompt": "Căn nhà cũ đó đã bỏ không mấy năm, chẳng qua là chủ nhà không có thời gian sửa sang.",
    "answer": "那套老房子已经闲置好几年了，无非是房主没时间装修。",
    "answerPy": "Nà tào lǎo fángzi yǐjīng xiánzhì hǎojǐ nián le, wúfēi shì fángzhǔ méi shíjiān zhuāngxiū.",
    "note": "Ôn 无非 = chẳng qua là (顶石 Bài 3).",
    "pair": "无非"
   }
  ]
 },
 {
  "n": 2,
  "zh": "零部件",
  "py": "língbùjiàn",
  "pos": "Danh từ",
  "vn": "linh kiện, phụ tùng",
  "hv": "linh bộ kiện",
  "em": "🔩",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 零件和部件的合称 — tên gọi chung của 零件 (chi tiết nhỏ nhất, như con ốc) và 部件 (bộ phận lắp từ nhiều chi tiết, như màn hình, pin). Tiếng Việt: “linh kiện, phụ tùng”.",
   "Hán Việt “linh bộ kiện” — tiếng Việt chỉ giữ “linh kiện”. Động từ hay đi kèm: 拆下 (tháo ra), 更换 (thay), 生产 (sản xuất), 组装 (lắp ráp). Lượng từ: 一个零件, 一批零部件. Danh từ trang trọng, hay gặp trong văn bản kỹ thuật, kinh tế: 汽车零部件 (phụ tùng ô tô)."
  ],
  "usage": "Hay gặp: 汽车零部件, 手机零部件, 拆下零部件, 更换零部件, 零部件厂. (từ mở rộng *)",
  "collo": [
   "汽车零部件",
   "拆下零部件",
   "更换零部件",
   "零部件厂"
  ],
  "ex_zh": "将旧手机零部件拆下，装裱好后再出售，成为许多年轻人的风尚。",
  "ex_py": "Jiāng jiù shǒujī língbùjiàn chāixià, zhuāngbiǎo hǎo hòu zài chūshòu, chéngwéi xǔduō niánqīngrén de fēngshàng.",
  "ex_vn": "Tháo linh kiện của điện thoại cũ ra, đóng khung xong rồi đem bán — việc này đã thành mốt của nhiều người trẻ.",
  "exList": [
   {
    "zh": "将旧手机零部件拆下，装裱好后再出售，成为许多年轻人的风尚。",
    "py": "Jiāng jiù shǒujī língbùjiàn chāixià, zhuāngbiǎo hǎo hòu zài chūshòu, chéngwéi xǔduō niánqīngrén de fēngshàng.",
    "vn": "Tháo linh kiện của điện thoại cũ ra, đóng khung xong rồi đem bán — việc này đã thành mốt của nhiều người trẻ."
   },
   {
    "zh": "这家工厂专门为汽车企业生产零部件。",
    "py": "Zhè jiā gōngchǎng zhuānmén wèi qìchē qǐyè shēngchǎn língbùjiàn.",
    "vn": "Nhà máy này chuyên sản xuất linh kiện cho các hãng ô tô."
   },
   {
    "zh": "电脑坏了不一定要换新的，换个零部件也许就能修好。",
    "py": "Diànnǎo huài le bù yídìng yào huàn xīn de, huàn ge língbùjiàn yěxǔ jiù néng xiūhǎo.",
    "vn": "Máy tính hỏng chưa chắc đã phải mua cái mới, thay một linh kiện có khi là sửa được."
   }
  ],
  "colloFull": [
   {
    "zh": "汽车零部件",
    "py": "qìchē língbùjiàn",
    "vn": "phụ tùng ô tô"
   },
   {
    "zh": "拆下零部件",
    "py": "chāixià língbùjiàn",
    "vn": "tháo linh kiện ra"
   },
   {
    "zh": "更换零部件",
    "py": "gēnghuàn língbùjiàn",
    "vn": "thay linh kiện"
   },
   {
    "zh": "零部件厂",
    "py": "língbùjiàn chǎng",
    "vn": "nhà máy linh kiện"
   },
   {
    "zh": "进口零部件",
    "py": "jìnkǒu língbùjiàn",
    "vn": "linh kiện nhập khẩu"
   }
  ],
  "patterns": [
   {
    "s": "拆下 / 更换 / 生产 + 零部件",
    "m": "tháo / thay / sản xuất linh kiện"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhiều linh kiện điện thoại ở Việt Nam được sản xuất tại các khu công nghiệp ở miền Bắc.",
    "answer": "越南很多手机零部件是在北部的工业区生产的。",
    "answerPy": "Yuènán hěn duō shǒujī língbùjiàn shì zài běibù de gōngyèqū shēngchǎn de.",
    "note": "Câu nói chung về Việt Nam — có chừng mực, không đưa số liệu.",
    "pair": "零部件"
   },
   {
    "promptLang": "vi",
    "prompt": "Thay linh kiện thì rẻ hơn mua máy mới nhiều, việc gì phải vứt?",
    "answer": "换零部件比买新机器便宜多了，何必扔掉呢？",
    "answerPy": "Huàn língbùjiàn bǐ mǎi xīn jīqì piányi duō le, hébì rēngdiào ne?",
    "note": "Ôn 何必……呢 (顶石 Bài 8).",
    "pair": "何必"
   }
  ]
 },
 {
  "n": 3,
  "zh": "装裱",
  "py": "zhuāngbiǎo",
  "pos": "Động từ",
  "vn": "bồi, đóng khung (tranh); đóng khung trang trí",
  "hv": "trang biểu",
  "em": "🖼️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 本义指用纸附托在书画等的背面，主要为了美化和保存 — nghĩa gốc là dùng giấy bồi vào mặt sau tranh, chữ để làm đẹp và bảo quản (nghề “bồi tranh” truyền thống). 文中指拆解旧手机零部件进行艺术性保存，以制成装置艺术品 — trong bài: tháo linh kiện điện thoại cũ, sắp xếp rồi đóng khung để thành một tác phẩm sắp đặt (xem chú thích 1).",
   "Tiếng Việt: “bồi tranh, đóng khung, lồng khung”. 装 = lắp; 裱 (biǎo) = bồi giấy, dán khung. Trong bài còn dùng 裱 đứng một mình: 一只裱好的iPhone5 (chiếc iPhone 5 đã đóng khung). Từ hơi chuyên ngành; đối tượng thường là 字画 (thư hoạ), 书法作品, 照片."
  ],
  "usage": "Hay gặp: 装裱字画, 装裱书法作品, 装裱好, 装裱店, 拿去装裱. (từ mở rộng *)",
  "collo": [
   "装裱字画",
   "装裱好",
   "装裱店",
   "拿去装裱"
  ],
  "ex_zh": "将旧手机零部件拆下，装裱好后再出售，成为许多年轻人的风尚。",
  "ex_py": "Jiāng jiù shǒujī língbùjiàn chāixià, zhuāngbiǎo hǎo hòu zài chūshòu, chéngwéi xǔduō niánqīngrén de fēngshàng.",
  "ex_vn": "Tháo linh kiện của điện thoại cũ ra, đóng khung trang trí xong rồi đem bán — việc này đã thành mốt của nhiều người trẻ.",
  "exList": [
   {
    "zh": "将旧手机零部件拆下，装裱好后再出售，成为许多年轻人的风尚。",
    "py": "Jiāng jiù shǒujī língbùjiàn chāixià, zhuāngbiǎo hǎo hòu zài chūshòu, chéngwéi xǔduō niánqīngrén de fēngshàng.",
    "vn": "Tháo linh kiện của điện thoại cũ ra, đóng khung trang trí xong rồi đem bán — việc này đã thành mốt của nhiều người trẻ."
   },
   {
    "zh": "爷爷把老朋友送的书法作品拿去装裱，挂在了客厅里。",
    "py": "Yéye bǎ lǎo péngyou sòng de shūfǎ zuòpǐn náqù zhuāngbiǎo, guà zài le kètīng lǐ.",
    "vn": "Ông đem bức thư pháp người bạn già tặng đi bồi khung rồi treo ở phòng khách."
   },
   {
    "zh": "这幅画装裱得很精致，看起来比原来贵重多了。",
    "py": "Zhè fú huà zhuāngbiǎo de hěn jīngzhì, kànqǐlai bǐ yuánlái guìzhòng duō le.",
    "vn": "Bức tranh này được bồi khung rất tinh xảo, trông quý giá hơn hẳn lúc đầu."
   }
  ],
  "colloFull": [
   {
    "zh": "装裱字画",
    "py": "zhuāngbiǎo zìhuà",
    "vn": "bồi tranh chữ"
   },
   {
    "zh": "装裱好",
    "py": "zhuāngbiǎo hǎo",
    "vn": "đóng khung xong"
   },
   {
    "zh": "装裱店",
    "py": "zhuāngbiǎodiàn",
    "vn": "tiệm đóng khung tranh"
   },
   {
    "zh": "拿去装裱",
    "py": "náqù zhuāngbiǎo",
    "vn": "đem đi bồi / đóng khung"
   },
   {
    "zh": "精心装裱",
    "py": "jīngxīn zhuāngbiǎo",
    "vn": "đóng khung tỉ mỉ"
   }
  ],
  "patterns": [
   {
    "s": "把 + 字画 / 作品 + 拿去装裱",
    "m": "đem tranh / tác phẩm đi đóng khung"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cô ấy đóng khung tấm ảnh tốt nghiệp đầu tiên của mình, coi đó là một kỷ niệm quý.",
    "answer": "她把自己的第一张毕业照装裱起来，把它视为珍贵的纪念。",
    "answerPy": "Tā bǎ zìjǐ de dì yì zhāng bìyèzhào zhuāngbiǎo qǐlai, bǎ tā shìwéi zhēnguì de jìniàn.",
    "note": "Ôn 把……视为…… (顶石 Bài 7).",
    "pair": "把……视为"
   },
   {
    "promptLang": "vi",
    "prompt": "Đóng khung linh kiện điện thoại cũ nghe có vẻ đơn giản, nhưng làm cho đẹp thì đâu có dễ.",
    "answer": "装裱旧手机零部件看似简单，可要做得好看，谈何容易。",
    "answerPy": "Zhuāngbiǎo jiù shǒujī língbùjiàn kànsì jiǎndān, kě yào zuò de hǎokàn, tánhé róngyì.",
    "note": "Ôn 看似 (顶石 Bài 12) + 谈何容易 (顶石 Bài 9).",
    "pair": "看似"
   }
  ]
 },
 {
  "n": 4,
  "zh": "风尚",
  "py": "fēngshàng",
  "pos": "Danh từ",
  "vn": "mốt, phong trào, nếp sống thịnh hành",
  "hv": "phong thượng",
  "em": "✨",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 在一定时期中社会上流行的风气和习惯 — nếp sống, thói quen thịnh hành trong xã hội ở một thời kỳ nhất định. Tiếng Việt: “phong trào, mốt, trào lưu, nếp sống”.",
   "Hán Việt “phong thượng” không dùng. 风尚 trang trọng và thường mang nghĩa TỐT (社会新风尚 — nếp sống mới của xã hội, 文明风尚); 时尚 thiên về thời trang, cái mốt; 风气 trung tính, có thể xấu (不良风气 — thói xấu). Mẫu câu: ……成为（一种）风尚 / 新风尚."
  ],
  "usage": "Hay gặp: 成为风尚, 社会风尚, 新风尚, 时代风尚, 引领风尚. Văn viết, báo chí.",
  "collo": [
   "成为风尚",
   "社会新风尚",
   "引领风尚",
   "时代风尚"
  ],
  "ex_zh": "将旧手机零部件拆下，装裱好后再出售，成为许多年轻人的风尚。",
  "ex_py": "Jiāng jiù shǒujī língbùjiàn chāixià, zhuāngbiǎo hǎo hòu zài chūshòu, chéngwéi xǔduō niánqīngrén de fēngshàng.",
  "ex_vn": "Tháo linh kiện điện thoại cũ, đóng khung xong rồi đem bán đã thành một trào lưu của nhiều người trẻ.",
  "exList": [
   {
    "zh": "将旧手机零部件拆下，装裱好后再出售，成为许多年轻人的风尚。",
    "py": "Jiāng jiù shǒujī língbùjiàn chāixià, zhuāngbiǎo hǎo hòu zài chūshòu, chéngwéi xǔduō niánqīngrén de fēngshàng.",
    "vn": "Tháo linh kiện điện thoại cũ, đóng khung xong rồi đem bán đã thành một trào lưu của nhiều người trẻ."
   },
   {
    "zh": "骑自行车上下班，正在成为这座城市的新风尚。",
    "py": "Qí zìxíngchē shàngxiàbān, zhèngzài chéngwéi zhè zuò chéngshì de xīn fēngshàng.",
    "vn": "Đạp xe đi làm đang trở thành nếp sống mới của thành phố này."
   },
   {
    "zh": "节约粮食、反对浪费应该成为全社会的风尚。",
    "py": "Jiéyuē liángshi, fǎnduì làngfèi yīnggāi chéngwéi quán shèhuì de fēngshàng.",
    "vn": "Tiết kiệm lương thực, chống lãng phí nên trở thành nếp sống của toàn xã hội."
   }
  ],
  "colloFull": [
   {
    "zh": "成为风尚",
    "py": "chéngwéi fēngshàng",
    "vn": "trở thành trào lưu"
   },
   {
    "zh": "社会新风尚",
    "py": "shèhuì xīn fēngshàng",
    "vn": "nếp sống mới của xã hội"
   },
   {
    "zh": "引领风尚",
    "py": "yǐnlǐng fēngshàng",
    "vn": "dẫn dắt trào lưu"
   },
   {
    "zh": "时代风尚",
    "py": "shídài fēngshàng",
    "vn": "phong khí thời đại"
   },
   {
    "zh": "文明风尚",
    "py": "wénmíng fēngshàng",
    "vn": "nếp sống văn minh"
   }
  ],
  "patterns": [
   {
    "s": "……成为（一种）风尚 / 新风尚",
    "m": "… trở thành một trào lưu / nếp sống mới"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ở Việt Nam, mua bán đồ cũ qua mạng xã hội cũng đang dần thành trào lưu của người trẻ.",
    "answer": "在越南，通过社交网络买卖二手物品也逐渐成为年轻人的一种风尚。",
    "answerPy": "Zài Yuènán, tōngguò shèjiāo wǎngluò mǎimai èrshǒu wùpǐn yě zhújiàn chéngwéi niánqīngrén de yì zhǒng fēngshàng.",
    "note": "Nói chung về Việt Nam, dùng 逐渐 cho chừng mực.",
    "pair": "风尚"
   },
   {
    "promptLang": "vi",
    "prompt": "Nếp sống tiết kiệm này một khi đã ăn sâu vào lòng người thì sẽ không dễ thay đổi.",
    "answer": "这种节约的风尚一旦深入人心，就不会轻易改变。",
    "answerPy": "Zhè zhǒng jiéyuē de fēngshàng yídàn shēnrù rénxīn, jiù bú huì qīngyì gǎibiàn.",
    "note": "Ôn 深入人心 (顶石 Bài 9).",
    "pair": "深入人心"
   }
  ]
 },
 {
  "n": 5,
  "zh": "抽屉",
  "py": "chōuti",
  "pos": "Danh từ",
  "vn": "ngăn kéo",
  "hv": "trừu thế",
  "em": "🗄️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 附于桌子、柜子等家具上可抽动的匣子状的构件。供盛放东西用 — bộ phận hình hộp gắn ở bàn, tủ…, kéo ra kéo vào được, để đựng đồ. Tiếng Việt: “ngăn kéo”. 抽 = kéo ra; 屉 = cái ngăn.",
   "Chú ý thanh nhẹ: chōuti (sách ghi chōu·ti). Lượng từ: 一个抽屉, 一格抽屉. Động từ: 拉开 / 打开抽屉 (kéo ngăn kéo ra), 关上抽屉, 锁抽屉. 躺在抽屉里 / 闲置在抽屉里 = nằm im trong ngăn kéo, bị bỏ quên — hình ảnh rất hay dùng khi nói về đồ không dùng tới."
  ],
  "usage": "Hay gặp: 拉开抽屉, 锁上抽屉, 放在抽屉里, 抽屉深处, 一抽屉的…….",
  "collo": [
   "拉开抽屉",
   "锁上抽屉",
   "放进抽屉",
   "抽屉深处"
  ],
  "ex_zh": "大量的旧手机闲置在人们的抽屉里。",
  "ex_py": "Dàliàng de jiù shǒujī xiánzhì zài rénmen de chōuti lǐ.",
  "ex_vn": "Rất nhiều điện thoại cũ đang nằm im trong ngăn kéo của mọi người.",
  "exList": [
   {
    "zh": "大量的旧手机闲置在人们的抽屉里。",
    "py": "Dàliàng de jiù shǒujī xiánzhì zài rénmen de chōuti lǐ.",
    "vn": "Rất nhiều điện thoại cũ đang nằm im trong ngăn kéo của mọi người."
   },
   {
    "zh": "他拉开抽屉，翻出了一沓十年前的旧信。",
    "py": "Tā lākāi chōuti, fān chū le yí tà shí nián qián de jiù xìn.",
    "vn": "Anh ấy kéo ngăn kéo ra, lục được một xấp thư cũ từ mười năm trước."
   },
   {
    "zh": "重要的文件最好锁在抽屉里，别随手放在桌上。",
    "py": "Zhòngyào de wénjiàn zuìhǎo suǒ zài chōuti lǐ, bié suíshǒu fàngzài zhuō shàng.",
    "vn": "Giấy tờ quan trọng tốt nhất nên khoá trong ngăn kéo, đừng tiện tay để trên bàn."
   }
  ],
  "colloFull": [
   {
    "zh": "拉开抽屉",
    "py": "lākāi chōuti",
    "vn": "kéo ngăn kéo ra"
   },
   {
    "zh": "锁上抽屉",
    "py": "suǒshàng chōuti",
    "vn": "khoá ngăn kéo"
   },
   {
    "zh": "放进抽屉",
    "py": "fàngjìn chōuti",
    "vn": "cất vào ngăn kéo"
   },
   {
    "zh": "抽屉深处",
    "py": "chōuti shēnchù",
    "vn": "sâu trong ngăn kéo"
   },
   {
    "zh": "一抽屉的旧照片",
    "py": "yì chōuti de jiù zhàopiàn",
    "vn": "cả một ngăn kéo ảnh cũ"
   }
  ],
  "patterns": [
   {
    "s": "拉开 / 关上 / 锁上 + 抽屉",
    "m": "kéo ra / đóng / khoá ngăn kéo"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đừng để chiếc điện thoại cũ cứ nằm im trong ngăn kéo, chi bằng đem bán lại.",
    "answer": "别让旧手机一直躺在抽屉里，不妨拿去卖掉。",
    "answerPy": "Bié ràng jiù shǒujī yìzhí tǎng zài chōuti lǐ, bùfáng náqù màidiào.",
    "note": "Ôn 不妨 = chi bằng, cứ thử (顶石 Bài 2).",
    "pair": "不妨"
   },
   {
    "promptLang": "vi",
    "prompt": "Mẹ dọn ngăn kéo mới phát hiện, sạc điện thoại cũ trong nhà có cả đống.",
    "answer": "妈妈收拾抽屉时才发现，家里的旧充电器有的是。",
    "answerPy": "Māma shōushi chōuti shí cái fāxiàn, jiāli de jiù chōngdiànqì yǒudeshì.",
    "note": "Ôn ……有的是 = có cả đống (顶石 Bài 7).",
    "pair": "有的是"
   }
  ]
 },
 {
  "n": 6,
  "zh": "放眼",
  "py": "fàngyǎn",
  "pos": "Động từ",
  "vn": "phóng tầm mắt, đưa mắt nhìn (rộng ra)",
  "hv": "phóng nhãn",
  "em": "🔭",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 放开眼界（观看）— mở rộng tầm mắt mà nhìn: 放眼未来 (hướng tầm nhìn tới tương lai). 词语搭配 của sách: 放眼未来 / 放眼世界 / 放眼四周. Tiếng Việt: “phóng tầm mắt, đưa mắt nhìn, nhìn rộng ra”.",
   "Trong bài, 放眼 + 邻国日本 dùng để CHUYỂN TẦM NHÌN sang một nơi khác để so sánh — kiểu mở đoạn báo chí rất hay gặp: 放眼全球 / 放眼世界, …… (nhìn ra thế giới, …). Văn viết, sắc thái rộng mở, tầm xa. Khác 看 (nhìn) thường: 放眼 luôn có ý “nhìn xa, nhìn rộng”."
  ],
  "usage": "Hay gặp: 放眼未来, 放眼世界, 放眼全球, 放眼四周, 放眼望去. (từ mở rộng *)",
  "collo": [
   "放眼未来",
   "放眼世界",
   "放眼四周",
   "放眼全球"
  ],
  "ex_zh": "放眼邻国日本，闲置手机也有新故事。",
  "ex_py": "Fàngyǎn línguó Rìběn, xiánzhì shǒujī yě yǒu xīn gùshi.",
  "ex_vn": "Đưa mắt nhìn sang nước láng giềng Nhật Bản, điện thoại bỏ không cũng có câu chuyện mới.",
  "exList": [
   {
    "zh": "放眼邻国日本，闲置手机也有新故事。",
    "py": "Fàngyǎn línguó Rìběn, xiánzhì shǒujī yě yǒu xīn gùshi.",
    "vn": "Đưa mắt nhìn sang nước láng giềng Nhật Bản, điện thoại bỏ không cũng có câu chuyện mới."
   },
   {
    "zh": "放眼未来，华语电影一定会在世界电影领域占领一席之地。",
    "py": "Fàngyǎn wèilái, Huáyǔ diànyǐng yídìng huì zài shìjiè diànyǐng lǐngyù zhànlǐng yìxí zhī dì.",
    "vn": "Hướng tới tương lai, điện ảnh Hoa ngữ nhất định sẽ chiếm một chỗ đứng trong nền điện ảnh thế giới."
   },
   {
    "zh": "现代人就是要放眼世界，不能闭关自守，坐井观天。",
    "py": "Xiàndàirén jiùshì yào fàngyǎn shìjiè, bù néng bìguān-zìshǒu, zuòjǐng-guāntiān.",
    "vn": "Người hiện đại phải nhìn ra thế giới, không thể đóng cửa tự cô lập, ếch ngồi đáy giếng."
   }
  ],
  "colloFull": [
   {
    "zh": "放眼未来",
    "py": "fàngyǎn wèilái",
    "vn": "hướng tầm nhìn tới tương lai"
   },
   {
    "zh": "放眼世界",
    "py": "fàngyǎn shìjiè",
    "vn": "nhìn ra thế giới"
   },
   {
    "zh": "放眼四周",
    "py": "fàngyǎn sìzhōu",
    "vn": "đưa mắt nhìn quanh"
   },
   {
    "zh": "放眼全球",
    "py": "fàngyǎn quánqiú",
    "vn": "nhìn ra toàn cầu"
   },
   {
    "zh": "放眼望去",
    "py": "fàngyǎn wàngqù",
    "vn": "phóng tầm mắt nhìn ra xa"
   }
  ],
  "patterns": [
   {
    "s": "放眼 + 未来 / 世界 / 全球 / 四周",
    "m": "nhìn về tương lai / ra thế giới / toàn cầu / quanh mình"
   },
   {
    "s": "放眼 + 地方，……也……",
    "m": "nhìn sang nơi khác, … cũng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhìn ra toàn cầu, kinh tế đồ cũ đã không còn là chuyện mới mẻ.",
    "answer": "放眼全球，二手经济早已不是什么新鲜事了。",
    "answerPy": "Fàngyǎn quánqiú, èrshǒu jīngjì zǎoyǐ bú shì shénme xīnxiān shì le.",
    "note": "Mở đoạn kiểu báo chí giống bài khoá.",
    "pair": "放眼全球"
   },
   {
    "promptLang": "vi",
    "prompt": "Đứng trên đỉnh núi phóng tầm mắt nhìn ra xa, cả thành phố thu vào tầm mắt, quả là một cảnh hiếm có.",
    "answer": "站在山顶放眼望去，整座城市尽收眼底，可谓难得的美景。",
    "answerPy": "Zhàn zài shāndǐng fàngyǎn wàngqù, zhěng zuò chéngshì jìnshōu-yǎndǐ, kěwèi nándé de měijǐng.",
    "note": "Ôn 可谓 (顶石 Bài 3).",
    "pair": "可谓"
   }
  ]
 },
 {
  "n": 7,
  "zh": "邻国",
  "py": "línguó",
  "pos": "Danh từ",
  "vn": "nước láng giềng",
  "hv": "lân quốc",
  "em": "🗺️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 领土相邻的国家 — nước có lãnh thổ liền kề. Tiếng Việt: “nước láng giềng, nước lân cận”. 邻 = láng giềng (邻居 — hàng xóm).",
   "Hán Việt “lân quốc” — tiếng Việt có “lân bang” (văn cũ) nhưng ngày nay nói “nước láng giềng”. Hay gặp: 周边邻国 (các nước láng giềng xung quanh), 友好邻国, 与邻国接壤 (giáp với nước láng giềng). Trong bài, Nhật Bản được gọi là 邻国 của Trung Quốc (cách nhau qua biển, theo nghĩa rộng)."
  ],
  "usage": "Hay gặp: 邻国日本, 周边邻国, 友好邻国, 与邻国的关系, 与邻国接壤.",
  "collo": [
   "周边邻国",
   "友好邻国",
   "与邻国接壤",
   "邻国之间"
  ],
  "ex_zh": "放眼邻国日本，闲置手机也有新故事。",
  "ex_py": "Fàngyǎn línguó Rìběn, xiánzhì shǒujī yě yǒu xīn gùshi.",
  "ex_vn": "Đưa mắt nhìn sang nước láng giềng Nhật Bản, điện thoại bỏ không cũng có câu chuyện mới.",
  "exList": [
   {
    "zh": "放眼邻国日本，闲置手机也有新故事。",
    "py": "Fàngyǎn línguó Rìběn, xiánzhì shǒujī yě yǒu xīn gùshi.",
    "vn": "Đưa mắt nhìn sang nước láng giềng Nhật Bản, điện thoại bỏ không cũng có câu chuyện mới."
   },
   {
    "zh": "老挝和柬埔寨都是越南的邻国。",
    "py": "Lǎowō hé Jiǎnpǔzhài dōu shì Yuènán de línguó.",
    "vn": "Lào và Campuchia đều là nước láng giềng của Việt Nam."
   },
   {
    "zh": "邻国之间应该多交流，共同发展。",
    "py": "Línguó zhījiān yīnggāi duō jiāoliú, gòngtóng fāzhǎn.",
    "vn": "Các nước láng giềng nên giao lưu nhiều hơn, cùng nhau phát triển."
   }
  ],
  "colloFull": [
   {
    "zh": "周边邻国",
    "py": "zhōubiān línguó",
    "vn": "các nước láng giềng xung quanh"
   },
   {
    "zh": "友好邻国",
    "py": "yǒuhǎo línguó",
    "vn": "nước láng giềng hữu nghị"
   },
   {
    "zh": "与邻国接壤",
    "py": "yǔ línguó jiērǎng",
    "vn": "giáp ranh với nước láng giềng"
   },
   {
    "zh": "邻国之间",
    "py": "línguó zhījiān",
    "vn": "giữa các nước láng giềng"
   },
   {
    "zh": "与邻国的贸易",
    "py": "yǔ línguó de màoyì",
    "vn": "thương mại với nước láng giềng"
   }
  ],
  "patterns": [
   {
    "s": "A 是 B 的邻国",
    "m": "A là nước láng giềng của B"
   },
   {
    "s": "与邻国 + 接壤 / 合作",
    "m": "giáp / hợp tác với nước láng giềng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Việt Nam và Trung Quốc là nước láng giềng, qua lại buôn bán giữa hai nước xưa nay rất thường xuyên.",
    "answer": "越南和中国是邻国，两国之间的贸易往来向来十分频繁。",
    "answerPy": "Yuènán hé Zhōngguó shì línguó, liǎng guó zhījiān de màoyì wǎnglái xiànglái shífēn pínfán.",
    "note": "Ôn 频繁 (顶石 Bài 14) + 向来 (bài này).",
    "pair": "向来"
   },
   {
    "promptLang": "vi",
    "prompt": "Ngoài Trung Quốc, các nước láng giềng của Việt Nam còn có Lào và Campuchia.",
    "answer": "除了中国以外，越南的邻国还有老挝和柬埔寨。",
    "answerPy": "Chúle Zhōngguó yǐwài, Yuènán de línguó hái yǒu Lǎowō hé Jiǎnpǔzhài.",
    "note": "Kiến thức địa lý chắc chắn, có thể dùng khi giới thiệu đất nước.",
    "pair": "邻国"
   }
  ]
 },
 {
  "n": 8,
  "zh": "电信",
  "py": "diànxìn",
  "pos": "Danh từ",
  "vn": "viễn thông",
  "hv": "điện tín",
  "em": "📡",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 利用电话、电报或无线电等设备传递信息的通讯方式 — phương thức liên lạc truyền tin bằng điện thoại, điện báo, vô tuyến… Tiếng Việt: “viễn thông”.",
   "BẪY Hán Việt: “điện tín” trong tiếng Việt chỉ bức điện báo (telegram) ngày xưa; 电信 tiếng Trung là cả ngành VIỄN THÔNG (电信运营商 — nhà mạng viễn thông, 电信诈骗 — lừa đảo qua điện thoại / mạng). 中国电信 là tên một nhà mạng lớn của Trung Quốc."
  ],
  "usage": "Hay gặp: 电信运营商, 电信公司, 电信行业, 电信诈骗, 电信网络.",
  "collo": [
   "电信运营商",
   "电信行业",
   "电信诈骗",
   "电信网络"
  ],
  "ex_zh": "为了迎接东京奥运会，日本最大的电信运营商都科摩公司（NTT Docomo）回收了621万部手机。",
  "ex_py": "Wèile yíngjiē Dōngjīng Àoyùnhuì, Rìběn zuìdà de diànxìn yùnyíngshāng Dūkēmó gōngsī (NTT Docomo) huíshōu le 621 wàn bù shǒujī.",
  "ex_vn": "Để đón Thế vận hội Tokyo, nhà mạng viễn thông lớn nhất Nhật Bản là NTT Docomo đã thu hồi 6,21 triệu chiếc điện thoại.",
  "exList": [
   {
    "zh": "为了迎接东京奥运会，日本最大的电信运营商都科摩公司（NTT Docomo）回收了621万部手机。",
    "py": "Wèile yíngjiē Dōngjīng Àoyùnhuì, Rìběn zuìdà de diànxìn yùnyíngshāng Dūkēmó gōngsī (NTT Docomo) huíshōu le 621 wàn bù shǒujī.",
    "vn": "Để đón Thế vận hội Tokyo, nhà mạng viễn thông lớn nhất Nhật Bản là NTT Docomo đã thu hồi 6,21 triệu chiếc điện thoại."
   },
   {
    "zh": "警方提醒老年人，接到陌生电话要提高警惕，防止电信诈骗。",
    "py": "Jǐngfāng tíxǐng lǎoniánrén, jiēdào mòshēng diànhuà yào tígāo jǐngtì, fángzhǐ diànxìn zhàpiàn.",
    "vn": "Cảnh sát nhắc người cao tuổi khi nhận cuộc gọi lạ phải cảnh giác, đề phòng lừa đảo qua điện thoại."
   },
   {
    "zh": "他大学学的是通信工程，毕业后进了一家电信公司。",
    "py": "Tā dàxué xué de shì tōngxìn gōngchéng, bìyè hòu jìn le yì jiā diànxìn gōngsī.",
    "vn": "Đại học anh ấy học kỹ thuật truyền thông, ra trường vào làm ở một công ty viễn thông."
   }
  ],
  "colloFull": [
   {
    "zh": "电信运营商",
    "py": "diànxìn yùnyíngshāng",
    "vn": "nhà mạng viễn thông"
   },
   {
    "zh": "电信行业",
    "py": "diànxìn hángyè",
    "vn": "ngành viễn thông"
   },
   {
    "zh": "电信诈骗",
    "py": "diànxìn zhàpiàn",
    "vn": "lừa đảo viễn thông"
   },
   {
    "zh": "电信网络",
    "py": "diànxìn wǎngluò",
    "vn": "mạng viễn thông"
   },
   {
    "zh": "电信服务",
    "py": "diànxìn fúwù",
    "vn": "dịch vụ viễn thông"
   }
  ],
  "patterns": [
   {
    "s": "电信 + 运营商 / 公司 / 诈骗",
    "m": "nhà mạng / công ty viễn thông / lừa đảo viễn thông"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lừa đảo viễn thông thủ đoạn ngày càng tinh vi, khiến người ta phòng không xuể.",
    "answer": "电信诈骗的手段越来越高明，让人防不胜防。",
    "answerPy": "Diànxìn zhàpiàn de shǒuduàn yuèláiyuè gāomíng, ràng rén fángbúshèngfáng.",
    "note": "Ôn 防不胜防 (顶石 Bài 10).",
    "pair": "防不胜防"
   },
   {
    "promptLang": "vi",
    "prompt": "Có tin nhắn lạ bảo bạn chuyển tiền thì tuyệt đối đừng tin.",
    "answer": "收到陌生短信让你转账，切勿相信。",
    "answerPy": "Shōudào mòshēng duǎnxìn ràng nǐ zhuǎnzhàng, qièwù xiāngxìn.",
    "note": "Ôn 切勿 = tuyệt đối đừng (顶石 Bài 10); bối cảnh 电信诈骗.",
    "pair": "切勿"
   }
  ]
 },
 {
  "n": 9,
  "zh": "运营商",
  "py": "yùnyíngshāng",
  "pos": "Danh từ",
  "vn": "nhà mạng, nhà vận hành (dịch vụ)",
  "hv": "vận doanh thương",
  "em": "📶",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 运营商是指提供网络服务的供应商，如中国移动、中国联通、中国电信、中国广电 — đơn vị cung cấp dịch vụ mạng, ví dụ bốn nhà mạng lớn của Trung Quốc. Tiếng Việt: “nhà mạng”, rộng hơn là “nhà vận hành”.",
   "运营 = vận hành kinh doanh; 商 = nhà, bên kinh doanh (服务商 — nhà cung cấp dịch vụ, 供应商 — nhà cung cấp, 开发商 — chủ đầu tư dự án). Nghĩa rộng: 游戏运营商 (đơn vị phát hành – vận hành game), 地铁运营商. Hay đi với 电信 / 移动 / 网络."
  ],
  "usage": "Hay gặp: 电信运营商, 网络运营商, 移动运营商, 三大运营商, 更换运营商. (từ mở rộng *)",
  "collo": [
   "电信运营商",
   "网络运营商",
   "三大运营商",
   "更换运营商"
  ],
  "ex_zh": "为了迎接东京奥运会，日本最大的电信运营商都科摩公司（NTT Docomo）回收了621万部手机。",
  "ex_py": "Wèile yíngjiē Dōngjīng Àoyùnhuì, Rìběn zuìdà de diànxìn yùnyíngshāng Dūkēmó gōngsī (NTT Docomo) huíshōu le 621 wàn bù shǒujī.",
  "ex_vn": "Để đón Thế vận hội Tokyo, nhà mạng lớn nhất Nhật Bản là NTT Docomo đã thu hồi 6,21 triệu chiếc điện thoại.",
  "exList": [
   {
    "zh": "为了迎接东京奥运会，日本最大的电信运营商都科摩公司（NTT Docomo）回收了621万部手机。",
    "py": "Wèile yíngjiē Dōngjīng Àoyùnhuì, Rìběn zuìdà de diànxìn yùnyíngshāng Dūkēmó gōngsī (NTT Docomo) huíshōu le 621 wàn bù shǒujī.",
    "vn": "Để đón Thế vận hội Tokyo, nhà mạng lớn nhất Nhật Bản là NTT Docomo đã thu hồi 6,21 triệu chiếc điện thoại."
   },
   {
    "zh": "现在换运营商不用换号码，手续也简单多了。",
    "py": "Xiànzài huàn yùnyíngshāng búyòng huàn hàomǎ, shǒuxù yě jiǎndān duō le.",
    "vn": "Bây giờ đổi nhà mạng không cần đổi số, thủ tục cũng đơn giản hơn nhiều."
   },
   {
    "zh": "几家运营商为了抢用户，纷纷推出了便宜的流量套餐。",
    "py": "Jǐ jiā yùnyíngshāng wèile qiǎng yònghù, fēnfēn tuīchū le piányi de liúliàng tàocān.",
    "vn": "Mấy nhà mạng vì tranh khách đã lần lượt tung ra gói dữ liệu giá rẻ."
   }
  ],
  "colloFull": [
   {
    "zh": "电信运营商",
    "py": "diànxìn yùnyíngshāng",
    "vn": "nhà mạng viễn thông"
   },
   {
    "zh": "网络运营商",
    "py": "wǎngluò yùnyíngshāng",
    "vn": "nhà cung cấp mạng"
   },
   {
    "zh": "三大运营商",
    "py": "sān dà yùnyíngshāng",
    "vn": "ba nhà mạng lớn"
   },
   {
    "zh": "更换运营商",
    "py": "gēnghuàn yùnyíngshāng",
    "vn": "đổi nhà mạng"
   },
   {
    "zh": "游戏运营商",
    "py": "yóuxì yùnyíngshāng",
    "vn": "đơn vị vận hành game"
   }
  ],
  "patterns": [
   {
    "s": "电信 / 网络 / 移动 + 运营商",
    "m": "nhà mạng viễn thông / mạng / di động"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Các nhà mạng ra gói cước mới liên tục, khách hàng nhìn đến hoa cả mắt.",
    "answer": "运营商频频推出新套餐，用户看得眼花缭乱。",
    "answerPy": "Yùnyíngshāng pínpín tuīchū xīn tàocān, yònghù kàn de yǎnhuā-liáoluàn.",
    "note": "Ôn 频频 (顶石 Bài 14).",
    "pair": "频频"
   },
   {
    "promptLang": "vi",
    "prompt": "Ở Việt Nam, số người đổi nhà mạng mà vẫn giữ số cũ không phải là ít.",
    "answer": "在越南，更换运营商但保留原号码的人不在少数。",
    "answerPy": "Zài Yuènán, gēnghuàn yùnyíngshāng dàn bǎoliú yuán hàomǎ de rén bú zài shǎoshù.",
    "note": "Ôn ……不在少数 = không phải ít (顶石 Bài 6).",
    "pair": "不在少数"
   }
  ]
 },
 {
  "n": 10,
  "zh": "奖牌",
  "py": "jiǎngpái",
  "pos": "Danh từ",
  "vn": "huy chương",
  "hv": "tưởng bài",
  "em": "🏅",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 竞赛中奖给优胜者的特制的金属牌，通常分金牌、银牌、铜牌3种 — tấm kim loại chế tác riêng để thưởng người thắng trong thi đấu, thường có ba loại vàng, bạc, đồng. Tiếng Việt: “huy chương”.",
   "Hán Việt “tưởng bài” (奖 = thưởng, khuyến khích) — tiếng Việt không dùng. Động từ: 获得 / 赢得 / 夺得奖牌 (giành huy chương); 奖牌榜 = bảng tổng sắp huy chương. Phân biệt: 奖牌 = huy chương (đeo cổ), 奖杯 = cúp, 奖状 = giấy khen, 奖金 = tiền thưởng."
  ],
  "usage": "Hay gặp: 获得奖牌, 夺得奖牌, 奖牌榜, 金牌 / 银牌 / 铜牌, 奖牌数.",
  "collo": [
   "夺得奖牌",
   "奖牌榜",
   "奖牌总数",
   "颁发奖牌"
  ],
  "ex_zh": "从旧手机里提炼真金做奖牌，这在奥运史上尚属首次。",
  "ex_py": "Cóng jiù shǒujī lǐ tíliàn zhēnjīn zuò jiǎngpái, zhè zài Àoyùn shǐ shàng shàngshǔ shǒucì.",
  "ex_vn": "Lấy vàng thật luyện từ điện thoại cũ làm huy chương — trong lịch sử Thế vận hội đây vẫn còn là lần đầu.",
  "exList": [
   {
    "zh": "从旧手机里提炼真金做奖牌，这在奥运史上尚属首次。",
    "py": "Cóng jiù shǒujī lǐ tíliàn zhēnjīn zuò jiǎngpái, zhè zài Àoyùn shǐ shàng shàngshǔ shǒucì.",
    "vn": "Lấy vàng thật luyện từ điện thoại cũ làm huy chương — trong lịch sử Thế vận hội đây vẫn còn là lần đầu."
   },
   {
    "zh": "这次运动会上，我们学校一共夺得了十二枚奖牌。",
    "py": "Zhè cì yùndònghuì shàng, wǒmen xuéxiào yígòng duódé le shí'èr méi jiǎngpái.",
    "vn": "Ở đại hội thể thao lần này, trường chúng tôi giành được tổng cộng mười hai tấm huy chương."
   },
   {
    "zh": "比起奖牌，教练更看重队员们在比赛中的成长。",
    "py": "Bǐqǐ jiǎngpái, jiàoliàn gèng kànzhòng duìyuánmen zài bǐsài zhōng de chéngzhǎng.",
    "vn": "So với huy chương, huấn luyện viên coi trọng sự trưởng thành của các vận động viên trong thi đấu hơn."
   }
  ],
  "colloFull": [
   {
    "zh": "夺得奖牌",
    "py": "duódé jiǎngpái",
    "vn": "giành huy chương"
   },
   {
    "zh": "奖牌榜",
    "py": "jiǎngpái bǎng",
    "vn": "bảng tổng sắp huy chương"
   },
   {
    "zh": "奖牌总数",
    "py": "jiǎngpái zǒngshù",
    "vn": "tổng số huy chương"
   },
   {
    "zh": "颁发奖牌",
    "py": "bānfā jiǎngpái",
    "vn": "trao huy chương"
   },
   {
    "zh": "奖牌制作",
    "py": "jiǎngpái zhìzuò",
    "vn": "chế tác huy chương"
   }
  ],
  "patterns": [
   {
    "s": "获得 / 夺得 / 赢得 + 奖牌",
    "m": "giành huy chương"
   },
   {
    "s": "一枚奖牌",
    "m": "một tấm huy chương (lượng từ 枚)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tấm huy chương này tuy nhỏ, nhưng đối với cô ấy thì ý nghĩa không thể xem thường.",
    "answer": "这枚奖牌虽小，对她来说意义却举足轻重。",
    "answerPy": "Zhè méi jiǎngpái suī xiǎo, duì tā láishuō yìyì què jǔzú qīngzhòng.",
    "note": "Ôn 举足轻重 (顶石 Bài 9).",
    "pair": "举足轻重"
   },
   {
    "promptLang": "vi",
    "prompt": "Huy chương không phải điều quan trọng nhất; nói cho cùng, thể thao là để khoẻ mạnh.",
    "answer": "奖牌并不是最重要的，说到底，运动是为了健康。",
    "answerPy": "Jiǎngpái bìng bú shì zuì zhòngyào de, shuō dàodǐ, yùndòng shì wèile jiànkāng.",
    "note": "Ôn 说到底 (顶石 Bài 6).",
    "pair": "说到底"
   }
  ]
 },
 {
  "n": 11,
  "zh": "提纯",
  "py": "tíchún",
  "pos": "Động từ",
  "vn": "tinh chế, làm tinh khiết",
  "hv": "đề thuần",
  "em": "⚗️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 除去物质中的杂质，使变成纯净 — loại bỏ tạp chất trong vật chất để nó trở nên tinh khiết. Tiếng Việt: “tinh chế, tinh lọc, làm sạch tạp chất”. 提 = rút ra; 纯 = thuần, nguyên chất.",
   "Thuật ngữ hoá học – công nghiệp; đối tượng là chất liệu cụ thể: 提纯黄金, 提纯盐, 提纯药物. Phân biệt với 提炼 (từ 12): 提纯 nhấn kết quả “cho thật NGUYÊN CHẤT” và chỉ dùng nghĩa đen; 提炼 nhấn “rút LẤY cái cần ra” và còn có nghĩa bóng (提炼观点 — đúc rút quan điểm). Trong bài: 从中提纯了32公斤黄金."
  ],
  "usage": "Hay gặp: 提纯黄金, 从……中提纯……, 提纯技术, 经过提纯. (từ mở rộng *)",
  "collo": [
   "提纯黄金",
   "从中提纯",
   "提纯技术",
   "经过提纯"
  ],
  "ex_zh": "日本奖牌制作团队从中提纯了32公斤黄金，3.5吨银和2.2吨铜。",
  "ex_py": "Rìběn jiǎngpái zhìzuò tuánduì cóngzhōng tíchún le 32 gōngjīn huángjīn, 3.5 dūn yín hé 2.2 dūn tóng.",
  "ex_vn": "Đội chế tác huy chương của Nhật đã tinh chế từ đó ra 32 kg vàng, 3,5 tấn bạc và 2,2 tấn đồng.",
  "exList": [
   {
    "zh": "日本奖牌制作团队从中提纯了32公斤黄金，3.5吨银和2.2吨铜。",
    "py": "Rìběn jiǎngpái zhìzuò tuánduì cóngzhōng tíchún le 32 gōngjīn huángjīn, 3.5 dūn yín hé 2.2 dūn tóng.",
    "vn": "Đội chế tác huy chương của Nhật đã tinh chế từ đó ra 32 kg vàng, 3,5 tấn bạc và 2,2 tấn đồng."
   },
   {
    "zh": "这种药的原料必须经过多次提纯，才能达到标准。",
    "py": "Zhè zhǒng yào de yuánliào bìxū jīngguò duō cì tíchún, cáinéng dádào biāozhǔn.",
    "vn": "Nguyên liệu của loại thuốc này phải tinh chế nhiều lần mới đạt tiêu chuẩn."
   },
   {
    "zh": "海水中的盐经过提纯以后，才能做成我们吃的食盐。",
    "py": "Hǎishuǐ zhōng de yán jīngguò tíchún yǐhòu, cáinéng zuòchéng wǒmen chī de shíyán.",
    "vn": "Muối trong nước biển phải qua tinh chế rồi mới làm thành muối ăn của chúng ta."
   }
  ],
  "colloFull": [
   {
    "zh": "提纯黄金",
    "py": "tíchún huángjīn",
    "vn": "tinh chế vàng"
   },
   {
    "zh": "从中提纯",
    "py": "cóngzhōng tíchún",
    "vn": "tinh chế từ trong đó"
   },
   {
    "zh": "提纯技术",
    "py": "tíchún jìshù",
    "vn": "kỹ thuật tinh chế"
   },
   {
    "zh": "经过提纯",
    "py": "jīngguò tíchún",
    "vn": "qua tinh chế"
   },
   {
    "zh": "反复提纯",
    "py": "fǎnfù tíchún",
    "vn": "tinh chế nhiều lần"
   }
  ],
  "patterns": [
   {
    "s": "从 + A + 中提纯 + B",
    "m": "tinh chế B từ A"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tinh chế kim loại quý từ rác điện tử, nhìn qua thì có vẻ chẳng có lời gì, thực ra giá trị không nhỏ.",
    "answer": "从电子垃圾中提纯贵金属，乍一看好像没什么利润，其实价值不小。",
    "answerPy": "Cóng diànzǐ lājī zhōng tíchún guìjīnshǔ, zhà yí kàn hǎoxiàng méi shénme lìrùn, qíshí jiàzhí bù xiǎo.",
    "note": "Ôn 乍一看 (顶石 Bài 15).",
    "pair": "乍一看"
   },
   {
    "promptLang": "vi",
    "prompt": "Chỉ khi nắm được công nghệ tinh chế, rác điện tử mới biến thành của quý được.",
    "answer": "只有掌握了提纯技术，电子垃圾才能变成宝贝。",
    "answerPy": "Zhǐyǒu zhǎngwò le tíchún jìshù, diànzǐ lājī cáinéng biànchéng bǎobèi.",
    "note": "Ôn 只有……才…… (HSK 5) — điều kiện cần.",
    "pair": "提纯"
   }
  ]
 },
 {
  "n": 12,
  "zh": "提炼",
  "py": "tíliàn",
  "pos": "Động từ",
  "vn": "luyện, chiết xuất; (nghĩa bóng) đúc kết",
  "hv": "đề luyện",
  "em": "🔥",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 用化学或物理方法提取所需的东西。引申为概括 — dùng phương pháp hoá học hay vật lý chiết lấy thứ cần; nghĩa mở rộng là KHÁI QUÁT, đúc rút. Tiếng Việt: “luyện, chiết xuất / đúc kết, rút ra”.",
   "Nghĩa đen: 从石油中提炼汽油 (luyện xăng từ dầu mỏ), 提炼真金. Nghĩa bóng (rất hay gặp trong học tập!): 提炼中心思想 (rút ra ý chính), 提炼观点, 艺术来源于生活又高于生活，需要提炼. So với 提纯: 提纯 = làm cho nguyên chất; 提炼 = lấy cái cần ra (+ nghĩa bóng). Bài khoá dùng cả hai: 提纯了32公斤黄金 / 提炼真金做奖牌."
  ],
  "usage": "Hay gặp: 从……中提炼……, 提炼石油, 提炼出精华, 提炼观点, 提炼主题.",
  "collo": [
   "从……中提炼",
   "提炼石油",
   "提炼精华",
   "提炼观点"
  ],
  "ex_zh": "从旧手机里提炼真金做奖牌，这在奥运史上尚属首次。",
  "ex_py": "Cóng jiù shǒujī lǐ tíliàn zhēnjīn zuò jiǎngpái, zhè zài Àoyùn shǐ shàng shàngshǔ shǒucì.",
  "ex_vn": "Lấy vàng thật luyện từ điện thoại cũ làm huy chương — trong lịch sử Thế vận hội đây vẫn là lần đầu.",
  "exList": [
   {
    "zh": "从旧手机里提炼真金做奖牌，这在奥运史上尚属首次。",
    "py": "Cóng jiù shǒujī lǐ tíliàn zhēnjīn zuò jiǎngpái, zhè zài Àoyùn shǐ shàng shàngshǔ shǒucì.",
    "vn": "Lấy vàng thật luyện từ điện thoại cũ làm huy chương — trong lịch sử Thế vận hội đây vẫn là lần đầu."
   },
   {
    "zh": "写读后感之前，先要从文章中提炼出作者的主要观点。",
    "py": "Xiě dúhòugǎn zhīqián, xiān yào cóng wénzhāng zhōng tíliàn chū zuòzhě de zhǔyào guāndiǎn.",
    "vn": "Trước khi viết cảm nghĩ, phải rút ra được quan điểm chính của tác giả từ bài văn đã."
   },
   {
    "zh": "这种香料是从一种热带植物中提炼出来的。",
    "py": "Zhè zhǒng xiāngliào shì cóng yì zhǒng rèdài zhíwù zhōng tíliàn chūlai de.",
    "vn": "Loại hương liệu này được chiết xuất từ một loài cây nhiệt đới."
   }
  ],
  "colloFull": [
   {
    "zh": "从……中提炼",
    "py": "cóng…… zhōng tíliàn",
    "vn": "chiết xuất / luyện từ …"
   },
   {
    "zh": "提炼石油",
    "py": "tíliàn shíyóu",
    "vn": "lọc dầu"
   },
   {
    "zh": "提炼精华",
    "py": "tíliàn jīnghuá",
    "vn": "rút ra tinh hoa"
   },
   {
    "zh": "提炼观点",
    "py": "tíliàn guāndiǎn",
    "vn": "đúc rút quan điểm"
   },
   {
    "zh": "提炼主题",
    "py": "tíliàn zhǔtí",
    "vn": "khái quát chủ đề"
   }
  ],
  "patterns": [
   {
    "s": "从 + A + 中 / 里 + 提炼（出）+ B",
    "m": "chiết xuất / đúc rút B từ A"
   },
   {
    "s": "提炼 + 观点 / 主题 / 经验",
    "m": "đúc rút quan điểm / chủ đề / kinh nghiệm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Muốn viết tóm tắt tốt, trước hết phải biết rút ra thông tin then chốt từ bài khoá.",
    "answer": "要写好缩写，首先要学会从课文中提炼关键信息。",
    "answerPy": "Yào xiěhǎo suōxiě, shǒuxiān yào xuéhuì cóng kèwén zhōng tíliàn guānjiàn xìnxī.",
    "note": "Dùng nghĩa bóng “đúc rút” — kỹ năng học tập.",
    "pair": "提炼"
   },
   {
    "promptLang": "vi",
    "prompt": "Kinh nghiệm thất bại cũng rất quý, quan trọng là có biết đúc rút bài học từ đó hay không.",
    "answer": "失败的经验也很宝贵，关键在于能不能从中提炼出教训。",
    "answerPy": "Shībài de jīngyàn yě hěn bǎoguì, guānjiàn zàiyú néng bu néng cóngzhōng tíliàn chū jiàoxùn.",
    "note": "Ôn 关键在于 (gần với 区别在于 — 顶石 Bài 2).",
    "pair": "关键在于"
   }
  ]
 },
 {
  "n": 13,
  "zh": "尚属",
  "py": "shàngshǔ",
  "pos": "Động từ",
  "vn": "vẫn còn thuộc về, vẫn còn là",
  "hv": "thượng thuộc",
  "em": "🥇",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 还属于 — vẫn còn thuộc về, vẫn còn là. 尚 = 还 (vẫn còn — văn viết, cổ); 属 = thuộc. Rất hay gặp trong cụm 尚属首次 (vẫn còn là lần đầu tiên) của văn báo chí. Đây cũng là điểm ngữ pháp 1 của bài.",
   "Hán Việt “thượng thuộc” không dùng; 尚 ở đây KHÔNG phải “cao thượng”, mà là “còn” (như 尚未 — còn chưa, 尚可 — còn tạm được). Sau 尚属 thường là danh từ / cụm danh từ nói về phạm trù, cấp độ: 尚属首次, 尚属少数, 尚属发展中国家, 尚属正常范围."
  ],
  "usage": "Hay gặp: 尚属首次, 尚属少见, 尚属正常, 尚属起步阶段. Văn viết trang trọng. (từ mở rộng *)",
  "collo": [
   "尚属首次",
   "尚属少见",
   "尚属正常",
   "尚属起步阶段"
  ],
  "ex_zh": "从旧手机里提炼真金做奖牌，这在奥运史上尚属首次。",
  "ex_py": "Cóng jiù shǒujī lǐ tíliàn zhēnjīn zuò jiǎngpái, zhè zài Àoyùn shǐ shàng shàngshǔ shǒucì.",
  "ex_vn": "Lấy vàng thật luyện từ điện thoại cũ làm huy chương — trong lịch sử Thế vận hội đây vẫn còn là lần đầu.",
  "exList": [
   {
    "zh": "从旧手机里提炼真金做奖牌，这在奥运史上尚属首次。",
    "py": "Cóng jiù shǒujī lǐ tíliàn zhēnjīn zuò jiǎngpái, zhè zài Àoyùn shǐ shàng shàngshǔ shǒucì.",
    "vn": "Lấy vàng thật luyện từ điện thoại cũ làm huy chương — trong lịch sử Thế vận hội đây vẫn còn là lần đầu."
   },
   {
    "zh": "病人的血压虽然有点儿高，但尚属正常范围，不必太担心。",
    "py": "Bìngrén de xuèyā suīrán yǒudiǎnr gāo, dàn shàngshǔ zhèngcháng fànwéi, búbì tài dānxīn.",
    "vn": "Huyết áp bệnh nhân tuy hơi cao nhưng vẫn còn trong mức bình thường, không cần quá lo."
   },
   {
    "zh": "这类研究在国内尚属空白，很值得做。",
    "py": "Zhè lèi yánjiū zài guónèi shàngshǔ kòngbái, hěn zhíde zuò.",
    "vn": "Loại nghiên cứu này trong nước vẫn còn bỏ trống, rất đáng làm."
   }
  ],
  "colloFull": [
   {
    "zh": "尚属首次",
    "py": "shàngshǔ shǒucì",
    "vn": "vẫn còn là lần đầu"
   },
   {
    "zh": "尚属少见",
    "py": "shàngshǔ shǎojiàn",
    "vn": "vẫn còn hiếm"
   },
   {
    "zh": "尚属正常",
    "py": "shàngshǔ zhèngcháng",
    "vn": "vẫn còn bình thường"
   },
   {
    "zh": "尚属起步阶段",
    "py": "shàngshǔ qǐbù jiēduàn",
    "vn": "vẫn còn ở giai đoạn khởi đầu"
   },
   {
    "zh": "尚属空白",
    "py": "shàngshǔ kòngbái",
    "vn": "vẫn còn bỏ trống (chưa ai làm)"
   }
  ],
  "patterns": [
   {
    "s": "这在 + phạm vi + 尚属首次",
    "m": "trong … đây vẫn còn là lần đầu"
   },
   {
    "s": "尚属 + 少见 / 正常 / 起步阶段",
    "m": "vẫn còn hiếm / bình thường / ở giai đoạn đầu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Một trường học dùng phương thức này để thu gom đồ cũ — ở thành phố chúng tôi vẫn còn là lần đầu.",
    "answer": "一所学校用这种方式回收旧物，在我们市尚属首次。",
    "answerPy": "Yì suǒ xuéxiào yòng zhè zhǒng fāngshì huíshōu jiù wù, zài wǒmen shì shàngshǔ shǒucì.",
    "note": "Khung 在……尚属首次.",
    "pair": "尚属首次"
   },
   {
    "promptLang": "vi",
    "prompt": "Thị trường đồ cũ ở đây vẫn còn ở giai đoạn khởi đầu, nhưng tiềm năng thì có thể nói là rất lớn.",
    "answer": "这里的二手市场尚属起步阶段，但潜力可谓巨大。",
    "answerPy": "Zhèli de èrshǒu shìchǎng shàngshǔ qǐbù jiēduàn, dàn qiánlì kěwèi jùdà.",
    "note": "Ôn 可谓 (顶石 Bài 3).",
    "pair": "可谓"
   }
  ]
 },
 {
  "n": 14,
  "zh": "视角",
  "py": "shìjiǎo",
  "pos": "Danh từ",
  "vn": "góc nhìn, góc độ",
  "hv": "thị giác",
  "em": "👁️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 观察事物看待问题的角度 — góc độ quan sát sự vật, nhìn nhận vấn đề. Tiếng Việt: “góc nhìn, góc độ, cách nhìn”.",
   "BẪY Hán Việt: “thị giác” trong tiếng Việt là giác quan nhìn (= 视觉 shìjué)! 视角 (jiǎo = góc) là “góc nhìn”. Mẫu hay gặp: 从……视角（来）看 (nhìn từ góc độ …), 换个视角, 独特的视角, 提供了……个视角. Gần nghĩa 角度 (khẩu ngữ hơn); 视角 văn viết, hay dùng trong phân tích, nghệ thuật, báo chí."
  ],
  "usage": "Hay gặp: 从……视角看, 换个视角, 独特的视角, 全新的视角, 提供视角.",
  "collo": [
   "从……视角看",
   "换个视角",
   "独特的视角",
   "全新的视角"
  ],
  "ex_zh": "旧手机的去向提供了两个视角：向左看，还有巨量的闲置物品没有进入流通；向右看，闲置物品的价值尚有很大的挖掘空间。",
  "ex_py": "Jiù shǒujī de qùxiàng tígōng le liǎng ge shìjiǎo: xiàng zuǒ kàn, hái yǒu jùliàng de xiánzhì wùpǐn méiyǒu jìnrù liútōng; xiàng yòu kàn, xiánzhì wùpǐn de jiàzhí shàng yǒu hěn dà de wājué kōngjiān.",
  "ex_vn": "Đường đi của điện thoại cũ mở ra hai góc nhìn: nhìn trái, còn lượng lớn đồ để không chưa vào lưu thông; nhìn phải, giá trị của đồ để không còn nhiều dư địa khai thác.",
  "exList": [
   {
    "zh": "旧手机的去向提供了两个视角：向左看，还有巨量的闲置物品没有进入流通；向右看，闲置物品的价值尚有很大的挖掘空间。",
    "py": "Jiù shǒujī de qùxiàng tígōng le liǎng ge shìjiǎo: xiàng zuǒ kàn, hái yǒu jùliàng de xiánzhì wùpǐn méiyǒu jìnrù liútōng; xiàng yòu kàn, xiánzhì wùpǐn de jiàzhí shàng yǒu hěn dà de wājué kōngjiān.",
    "vn": "Đường đi của điện thoại cũ mở ra hai góc nhìn: nhìn trái, còn lượng lớn đồ để không chưa vào lưu thông; nhìn phải, giá trị của đồ để không còn nhiều dư địa khai thác."
   },
   {
    "zh": "这部电影是从一个孩子的视角来讲述战争的。",
    "py": "Zhè bù diànyǐng shì cóng yí ge háizi de shìjiǎo lái jiǎngshù zhànzhēng de.",
    "vn": "Bộ phim này kể về chiến tranh qua góc nhìn của một đứa trẻ."
   },
   {
    "zh": "他的文章总能用独特的视角发现别人看不到的问题。",
    "py": "Tā de wénzhāng zǒng néng yòng dútè de shìjiǎo fāxiàn biérén kàn bu dào de wèntí.",
    "vn": "Bài viết của anh ấy luôn dùng góc nhìn độc đáo để phát hiện những vấn đề người khác không thấy."
   }
  ],
  "colloFull": [
   {
    "zh": "从……视角看",
    "py": "cóng…… shìjiǎo kàn",
    "vn": "nhìn từ góc độ …"
   },
   {
    "zh": "换个视角",
    "py": "huàn ge shìjiǎo",
    "vn": "đổi góc nhìn"
   },
   {
    "zh": "独特的视角",
    "py": "dútè de shìjiǎo",
    "vn": "góc nhìn độc đáo"
   },
   {
    "zh": "全新的视角",
    "py": "quánxīn de shìjiǎo",
    "vn": "góc nhìn hoàn toàn mới"
   },
   {
    "zh": "孩子的视角",
    "py": "háizi de shìjiǎo",
    "vn": "góc nhìn của trẻ em"
   }
  ],
  "patterns": [
   {
    "s": "从 + N + 的视角（来）看",
    "m": "nhìn từ góc độ của N"
   },
   {
    "s": "换一个视角",
    "m": "đổi một góc nhìn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đổi một góc nhìn, đồ cũ không phải rác mà là tài nguyên.",
    "answer": "换一个视角来看，旧物不是垃圾，而是资源。",
    "answerPy": "Huàn yí ge shìjiǎo lái kàn, jiù wù bú shì lājī, érshì zīyuán.",
    "note": "Ôn 换一个角度（来看）(顶石 Bài 1) + 并非……而是 dạng 不是……而是.",
    "pair": "换一个视角"
   },
   {
    "promptLang": "vi",
    "prompt": "Nhìn từ góc độ người bán, giá đồ cũ tất nhiên càng cao càng tốt.",
    "answer": "从卖家的视角来看，二手物品的价格当然越高越好。",
    "answerPy": "Cóng màijiā de shìjiǎo lái kàn, èrshǒu wùpǐn de jiàgé dāngrán yuè gāo yuè hǎo.",
    "note": "越……越…… (HSK 4) trong khung 从……视角看.",
    "pair": "从……视角来看"
   }
  ]
 },
 {
  "n": 15,
  "zh": "挖掘",
  "py": "wājué",
  "pos": "Động từ",
  "vn": "đào bới; khai thác, khơi dậy (nghĩa bóng)",
  "hv": "oạt quật",
  "em": "⛏️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 向下挖以发掘，引申为去发现更深层的方面 — đào sâu xuống để tìm ra; nghĩa mở rộng là khám phá những tầng sâu hơn. Tiếng Việt: “đào bới / khai thác, khơi dậy, đào sâu”.",
   "Nghĩa bóng phổ biến hơn nghĩa đen: 挖掘潜力 (khai thác tiềm năng), 挖掘人才 (phát hiện nhân tài), 挖掘价值, 挖掘内涵 (đào sâu ý nghĩa), 深入挖掘 (đào sâu). Trong bài: 尚有很大的挖掘空间 — còn nhiều dư địa để khai thác. Hán Việt “oạt quật” không dùng; chữ 掘 cũng trong 发掘 (khai quật)."
  ],
  "usage": "Hay gặp: 挖掘潜力, 挖掘价值, 挖掘人才, 深入挖掘, 挖掘空间, 挖掘机 (máy xúc).",
  "collo": [
   "挖掘潜力",
   "挖掘价值",
   "深入挖掘",
   "挖掘空间"
  ],
  "ex_zh": "向右看，闲置物品的价值尚有很大的挖掘空间。",
  "ex_py": "Xiàng yòu kàn, xiánzhì wùpǐn de jiàzhí shàng yǒu hěn dà de wājué kōngjiān.",
  "ex_vn": "Nhìn sang phải, giá trị của đồ để không vẫn còn rất nhiều dư địa để khai thác.",
  "exList": [
   {
    "zh": "向右看，闲置物品的价值尚有很大的挖掘空间。",
    "py": "Xiàng yòu kàn, xiánzhì wùpǐn de jiàzhí shàng yǒu hěn dà de wājué kōngjiān.",
    "vn": "Nhìn sang phải, giá trị của đồ để không vẫn còn rất nhiều dư địa để khai thác."
   },
   {
    "zh": "好老师善于挖掘每个学生身上的潜力。",
    "py": "Hǎo lǎoshī shànyú wājué měi ge xuésheng shēnshang de qiánlì.",
    "vn": "Thầy giỏi là người biết khơi dậy tiềm năng ở mỗi học sinh."
   },
   {
    "zh": "这部小说值得深入挖掘，每读一遍都有新的收获。",
    "py": "Zhè bù xiǎoshuō zhíde shēnrù wājué, měi dú yí biàn dōu yǒu xīn de shōuhuò.",
    "vn": "Cuốn tiểu thuyết này đáng để đào sâu, mỗi lần đọc lại có thu hoạch mới."
   }
  ],
  "colloFull": [
   {
    "zh": "挖掘潜力",
    "py": "wājué qiánlì",
    "vn": "khai thác tiềm năng"
   },
   {
    "zh": "挖掘价值",
    "py": "wājué jiàzhí",
    "vn": "khai thác giá trị"
   },
   {
    "zh": "深入挖掘",
    "py": "shēnrù wājué",
    "vn": "đào sâu"
   },
   {
    "zh": "挖掘空间",
    "py": "wājué kōngjiān",
    "vn": "dư địa khai thác"
   },
   {
    "zh": "挖掘人才",
    "py": "wājué réncái",
    "vn": "phát hiện nhân tài"
   }
  ],
  "patterns": [
   {
    "s": "挖掘 + 潜力 / 价值 / 人才",
    "m": "khai thác tiềm năng / giá trị / phát hiện nhân tài"
   },
   {
    "s": "……尚有很大的挖掘空间",
    "m": "… còn nhiều dư địa khai thác"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thị trường đồ cũ ở nông thôn vẫn còn dư địa khai thác rất lớn, đáng để các doanh nghiệp đi sâu nghiên cứu.",
    "answer": "农村的二手市场尚有很大的挖掘空间，值得企业深入研究。",
    "answerPy": "Nóngcūn de èrshǒu shìchǎng shàng yǒu hěn dà de wājué kōngjiān, zhíde qǐyè shēnrù yánjiū.",
    "note": "Kết hợp 尚 (bài này) + 值得.",
    "pair": "挖掘空间"
   },
   {
    "promptLang": "vi",
    "prompt": "Một người dù năng lực có hạn đến đâu, chỉ cần chịu khai thác bản thân thì đều có điểm mạnh.",
    "answer": "一个人哪怕能力有限，只要肯挖掘自己，也都有长处。",
    "answerPy": "Yí ge rén nǎpà nénglì yǒuxiàn, zhǐyào kěn wājué zìjǐ, yě dōu yǒu chángchu.",
    "note": "Ôn 哪怕……也…… (顶石 Bài 18).",
    "pair": "哪怕……也"
   }
  ]
 },
 {
  "n": 16,
  "zh": "转卖",
  "py": "zhuǎnmài",
  "pos": "Động từ",
  "vn": "bán lại",
  "hv": "chuyển mại",
  "em": "🔁",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 把买进的东西再卖出去 — đem thứ đã mua vào bán ra lại. Tiếng Việt: “bán lại”. 转 = chuyển tiếp, sang tay.",
   "Hán Việt “chuyển mại” không dùng. Cùng họ: 转让 (chuyển nhượng — thường là quyền, cửa hàng, nhà), 转手 (sang tay), 倒卖 (buôn đi bán lại kiếm lời — sắc thái xấu, thường trái phép: 倒卖车票). 转卖 trung tính: 转卖二手物品, 转卖给别人. Trong bài: 转卖用过的宜家产品, 转卖囤多了的纸尿裤."
  ],
  "usage": "Hay gặp: 转卖给……, 转卖二手物品, 低价转卖, 高价转卖, 禁止转卖.",
  "collo": [
   "转卖给别人",
   "低价转卖",
   "转卖二手物品",
   "禁止转卖"
  ],
  "ex_zh": "十年前，宜家在瑞典推出共享模式的网络平台，允许客户在平台转卖用过的宜家产品。",
  "ex_py": "Shí nián qián, Yíjiā zài Ruìdiǎn tuīchū gòngxiǎng móshì de wǎngluò píngtái, yǔnxǔ kèhù zài píngtái zhuǎnmài yòng guò de Yíjiā chǎnpǐn.",
  "ex_vn": "Mười năm trước, IKEA ra mắt ở Thuỵ Điển một nền tảng theo mô hình chia sẻ, cho phép khách bán lại trên đó các sản phẩm IKEA đã dùng.",
  "exList": [
   {
    "zh": "十年前，宜家在瑞典推出共享模式的网络平台，允许客户在平台转卖用过的宜家产品。",
    "py": "Shí nián qián, Yíjiā zài Ruìdiǎn tuīchū gòngxiǎng móshì de wǎngluò píngtái, yǔnxǔ kèhù zài píngtái zhuǎnmài yòng guò de Yíjiā chǎnpǐn.",
    "vn": "Mười năm trước, IKEA ra mắt ở Thuỵ Điển một nền tảng theo mô hình chia sẻ, cho phép khách bán lại trên đó các sản phẩm IKEA đã dùng."
   },
   {
    "zh": "他搬家前把用不上的家具都低价转卖了。",
    "py": "Tā bānjiā qián bǎ yòng bu shàng de jiājù dōu dījià zhuǎnmài le.",
    "vn": "Trước khi chuyển nhà, anh ấy bán lại giá rẻ hết đồ đạc không dùng đến."
   },
   {
    "zh": "这次演出的门票实名购买，禁止转卖。",
    "py": "Zhè cì yǎnchū de ménpiào shímíng gòumǎi, jìnzhǐ zhuǎnmài.",
    "vn": "Vé buổi biểu diễn lần này mua theo tên thật, cấm bán lại."
   }
  ],
  "colloFull": [
   {
    "zh": "转卖给别人",
    "py": "zhuǎnmài gěi biérén",
    "vn": "bán lại cho người khác"
   },
   {
    "zh": "低价转卖",
    "py": "dījià zhuǎnmài",
    "vn": "bán lại giá rẻ"
   },
   {
    "zh": "转卖二手物品",
    "py": "zhuǎnmài èrshǒu wùpǐn",
    "vn": "bán lại đồ cũ"
   },
   {
    "zh": "禁止转卖",
    "py": "jìnzhǐ zhuǎnmài",
    "vn": "cấm bán lại"
   },
   {
    "zh": "转卖门票",
    "py": "zhuǎnmài ménpiào",
    "vn": "bán lại vé"
   }
  ],
  "patterns": [
   {
    "s": "把 + N + 转卖给 + 人",
    "m": "bán lại cái gì cho ai"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Quần áo trẻ con mặc được mấy lần đã chật, chi bằng bán lại cho bố mẹ khác.",
    "answer": "孩子的衣服穿不了几次就小了，不如转卖给别的父母。",
    "answerPy": "Háizi de yīfu chuān bu le jǐ cì jiù xiǎo le, bùrú zhuǎnmài gěi biéde fùmǔ.",
    "note": "不如 = chi bằng (HSK 4–5).",
    "pair": "转卖"
   },
   {
    "promptLang": "vi",
    "prompt": "Mua vé rồi bán lại với giá cao — hành vi này ở nhiều nơi đều bị cấm.",
    "answer": "买了票再高价转卖，这种行为在很多地方都是被禁止的。",
    "answerPy": "Mǎi le piào zài gāojià zhuǎnmài, zhè zhǒng xíngwéi zài hěn duō dìfang dōu shì bèi jìnzhǐ de.",
    "note": "被 + 禁止 (HSK 4).",
    "pair": "高价转卖"
   }
  ]
 },
 {
  "n": 17,
  "zh": "变迁",
  "py": "biànqiān",
  "pos": "Động từ",
  "vn": "biến đổi, đổi thay (theo thời gian)",
  "hv": "biến thiên",
  "em": "⏳",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 事物的变化转移 — sự biến hoá, chuyển dời của sự vật. Sách ghi là động từ, nhưng thực tế hay làm danh từ: ……的变迁 (sự đổi thay của …). Tiếng Việt: “đổi thay, biến đổi, thăng trầm”.",
   "Hán Việt “biến thiên” — tiếng Việt “biến thiên” là thuật ngữ toán – lý (hàm số biến thiên), còn trong văn chương “bao cuộc biến thiên” thì gần nghĩa. 变迁 nhấn sự thay đổi LỚN, qua một QUÃNG THỜI GIAN DÀI: 社会变迁, 时代变迁, 岁月变迁, 历史变迁. Khác 变化 (thay đổi nói chung, lớn nhỏ đều được) và 变动 (thay đổi về vị trí, nhân sự, con số). Lưu ý: 迁 còn nghĩa “dời đi” (迁移 — di dời), nhưng 变迁 KHÔNG dùng cho việc dân chuyển chỗ ở."
  ],
  "usage": "Hay gặp: 社会变迁, 时代变迁, 岁月变迁, ……的变迁, 历经变迁. Văn viết.",
  "collo": [
   "社会变迁",
   "时代变迁",
   "岁月变迁",
   "消费理念的变迁"
  ],
  "ex_zh": "改革开放四十多年来，从当初物质的极度匮乏到如今商品的极大丰富，公众消费理念的变迁显而易见。",
  "ex_py": "Gǎigé kāifàng sìshí duō nián lái, cóng dāngchū wùzhì de jídù kuìfá dào rújīn shāngpǐn de jídà fēngfù, gōngzhòng xiāofèi lǐniàn de biànqiān xiǎn'éryìjiàn.",
  "ex_vn": "Hơn bốn mươi năm cải cách mở cửa, từ vật chất thiếu thốn cùng cực đến hàng hoá dồi dào hôm nay, sự đổi thay trong quan niệm tiêu dùng là điều ai cũng thấy.",
  "exList": [
   {
    "zh": "改革开放四十多年来，从当初物质的极度匮乏到如今商品的极大丰富，公众消费理念的变迁显而易见。",
    "py": "Gǎigé kāifàng sìshí duō nián lái, cóng dāngchū wùzhì de jídù kuìfá dào rújīn shāngpǐn de jídà fēngfù, gōngzhòng xiāofèi lǐniàn de biànqiān xiǎn'éryìjiàn.",
    "vn": "Hơn bốn mươi năm cải cách mở cửa, từ vật chất thiếu thốn cùng cực đến hàng hoá dồi dào hôm nay, sự đổi thay trong quan niệm tiêu dùng là điều ai cũng thấy."
   },
   {
    "zh": "从这几张老照片里，可以看到这条街几十年来的变迁。",
    "py": "Cóng zhè jǐ zhāng lǎo zhàopiàn lǐ, kěyǐ kàndào zhè tiáo jiē jǐshí nián lái de biànqiān.",
    "vn": "Qua mấy tấm ảnh cũ này, có thể thấy những đổi thay của con phố suốt mấy chục năm."
   },
   {
    "zh": "时代在变迁，人们的价值观也在悄悄改变。",
    "py": "Shídài zài biànqiān, rénmen de jiàzhíguān yě zài qiāoqiāo gǎibiàn.",
    "vn": "Thời thế đổi thay, giá trị quan của con người cũng âm thầm thay đổi."
   }
  ],
  "colloFull": [
   {
    "zh": "社会变迁",
    "py": "shèhuì biànqiān",
    "vn": "đổi thay xã hội"
   },
   {
    "zh": "时代变迁",
    "py": "shídài biànqiān",
    "vn": "thời thế đổi thay"
   },
   {
    "zh": "岁月变迁",
    "py": "suìyuè biànqiān",
    "vn": "năm tháng đổi dời"
   },
   {
    "zh": "消费理念的变迁",
    "py": "xiāofèi lǐniàn de biànqiān",
    "vn": "sự đổi thay quan niệm tiêu dùng"
   },
   {
    "zh": "历经变迁",
    "py": "lìjīng biànqiān",
    "vn": "trải qua bao đổi thay"
   }
  ],
  "patterns": [
   {
    "s": "N + 的变迁",
    "m": "sự đổi thay của N"
   },
   {
    "s": "随着时代的变迁，……",
    "m": "cùng với thời thế đổi thay, …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cùng với sự đổi thay của thời đại, cách người ta đối xử với đồ cũ cũng ngày càng khác.",
    "answer": "随着时代的变迁，人们对待旧物的方式也越发不同了。",
    "answerPy": "Suízhe shídài de biànqiān, rénmen duìdài jiù wù de fāngshì yě yuèfā bùtóng le.",
    "note": "Ôn 越发 (顶石 Bài 2).",
    "pair": "越发"
   },
   {
    "promptLang": "vi",
    "prompt": "Ba thế hệ trong nhà, cách mua sắm mỗi người một khác — đó chính là sự đổi thay của xã hội.",
    "answer": "一家三代人，购物方式各不相同，这正是社会变迁的体现。",
    "answerPy": "Yì jiā sān dài rén, gòuwù fāngshì gè bù xiāngtóng, zhè zhèng shì shèhuì biànqiān de tǐxiàn.",
    "note": "社会变迁 + 体现 (biểu hiện).",
    "pair": "社会变迁"
   }
  ]
 },
 {
  "n": 18,
  "zh": "世代",
  "py": "shìdài",
  "pos": "Danh từ",
  "vn": "đời đời, nhiều đời; thế hệ",
  "hv": "thế đại",
  "em": "👨‍👩‍👧",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: （很多）年代；好几辈子 — (rất nhiều) thời đại; nhiều đời người. Nghĩa này hay gặp trong 世世代代 (đời đời kiếp kiếp) và 世代 + V (世代务农 — nhiều đời làm ruộng, 世代相传 — truyền từ đời này sang đời khác).",
   "Trong bài, 世代 xuất hiện ở “Z世代” = thế hệ Z (người sinh khoảng cuối thập niên 1990 – đầu 2010), một cách dùng mới dịch từ “Generation Z”: 世代 = THẾ HỆ. Tiếng Việt “thế hệ” (世代 / 一代人). Lưu ý trật tự: Z世代, 千禧世代 (thế hệ thiên niên kỷ) — chữ cái / tên đứng TRƯỚC 世代, ngược với tiếng Việt “thế hệ Z”."
  ],
  "usage": "Hay gặp: 世代相传, 世代务农, 世世代代, Z世代, 千禧世代.",
  "collo": [
   "世代相传",
   "世代务农",
   "世世代代",
   "Z世代"
  ],
  "ex_zh": "Z世代买二手球鞋、盲盒，旧物成了宝贝。",
  "ex_py": "Z shìdài mǎi èrshǒu qiúxié, mánghé, jiù wù chéng le bǎobèi.",
  "ex_vn": "Thế hệ Z mua giày thể thao cũ, hộp mù — đồ cũ thành của quý.",
  "exList": [
   {
    "zh": "Z世代买二手球鞋、盲盒，旧物成了宝贝。",
    "py": "Z shìdài mǎi èrshǒu qiúxié, mánghé, jiù wù chéng le bǎobèi.",
    "vn": "Thế hệ Z mua giày thể thao cũ, hộp mù — đồ cũ thành của quý."
   },
   {
    "zh": "他们家世代务农，到了他这一代才有人上了大学。",
    "py": "Tāmen jiā shìdài wùnóng, dào le tā zhè yí dài cái yǒurén shàng le dàxué.",
    "vn": "Nhà họ bao đời làm ruộng, đến đời anh ấy mới có người vào đại học."
   },
   {
    "zh": "这门手艺在村里世代相传，已经有三百多年的历史了。",
    "py": "Zhè mén shǒuyì zài cūnli shìdài xiāngchuán, yǐjīng yǒu sānbǎi duō nián de lìshǐ le.",
    "vn": "Nghề thủ công này được truyền đời trong làng, đã có hơn ba trăm năm lịch sử."
   }
  ],
  "colloFull": [
   {
    "zh": "世代相传",
    "py": "shìdài xiāngchuán",
    "vn": "truyền đời này sang đời khác"
   },
   {
    "zh": "世代务农",
    "py": "shìdài wùnóng",
    "vn": "nhiều đời làm ruộng"
   },
   {
    "zh": "世世代代",
    "py": "shìshì-dàidài",
    "vn": "đời đời kiếp kiếp"
   },
   {
    "zh": "Z世代",
    "py": "z shìdài",
    "vn": "thế hệ Z"
   },
   {
    "zh": "千禧世代",
    "py": "qiānxǐ shìdài",
    "vn": "thế hệ thiên niên kỷ"
   }
  ],
  "patterns": [
   {
    "s": "世代 + V（相传 / 务农 / 居住）",
    "m": "nhiều đời …"
   },
   {
    "s": "Z / 千禧 + 世代",
    "m": "thế hệ Z / thiên niên kỷ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người trẻ thế hệ Z không coi việc dùng đồ cũ là mất mặt.",
    "answer": "Z世代的年轻人并不把用二手货当成丢面子的事。",
    "answerPy": "Z shìdài de niánqīngrén bìng bù bǎ yòng èrshǒuhuò dàngchéng diū miànzi de shì.",
    "note": "Ôn 把……当成 / 视为 (顶石 Bài 7) + 并非 → 并不.",
    "pair": "Z世代"
   },
   {
    "promptLang": "vi",
    "prompt": "Ngôi làng này mấy trăm năm nay đời đời làm nghề gốm, cho đến tận ngày nay.",
    "answer": "这个村子几百年来世代做陶器，一直延续到今天。",
    "answerPy": "Zhège cūnzi jǐ bǎi nián lái shìdài zuò táoqì, yìzhí yánxù dào jīntiān.",
    "note": "Ôn 延续 (từ đã gặp ở 顶石 Bài 14).",
    "pair": "世代"
   }
  ]
 },
 {
  "n": 19,
  "zh": "盲盒",
  "py": "mánghé",
  "pos": "Danh từ",
  "vn": "hộp mù (blind box)",
  "hv": "manh hạp",
  "em": "🎁",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 盒子上没有标注，只有打开才会知道自己抽到了什么 — trên hộp không ghi gì, chỉ khi mở ra mới biết mình bốc được thứ gì. Tiếng Việt: “hộp mù, hộp bí ẩn” (blind box) — món đồ chơi, mô hình rất được giới trẻ săn.",
   "盲 = mù (không nhìn thấy trước). Động từ đi kèm: 抽盲盒 / 拆盲盒 (bốc, bóc hộp mù), 买盲盒; 盲盒经济 (kinh tế hộp mù). Nghĩa mở rộng trên mạng: thứ gì mở ra mới biết (盲盒式旅行 — du lịch kiểu hộp mù, không biết trước điểm đến)."
  ],
  "usage": "Hay gặp: 抽盲盒, 拆盲盒, 盲盒经济, 盲盒玩家, 隐藏款 (mẫu ẩn). (từ mở rộng *)",
  "collo": [
   "抽盲盒",
   "拆盲盒",
   "盲盒经济",
   "盲盒玩家"
  ],
  "ex_zh": "Z世代买二手球鞋、盲盒，旧物成了宝贝。",
  "ex_py": "Z shìdài mǎi èrshǒu qiúxié, mánghé, jiù wù chéng le bǎobèi.",
  "ex_vn": "Thế hệ Z mua giày thể thao cũ, hộp mù — đồ cũ thành của quý.",
  "exList": [
   {
    "zh": "Z世代买二手球鞋、盲盒，旧物成了宝贝。",
    "py": "Z shìdài mǎi èrshǒu qiúxié, mánghé, jiù wù chéng le bǎobèi.",
    "vn": "Thế hệ Z mua giày thể thao cũ, hộp mù — đồ cũ thành của quý."
   },
   {
    "zh": "她连着拆了十几个盲盒，还是没抽到想要的那一款。",
    "py": "Tā liánzhe chāi le shíjǐ ge mánghé, háishi méi chōu dào xiǎngyào de nà yì kuǎn.",
    "vn": "Cô ấy bóc liền mười mấy hộp mù mà vẫn chưa bốc được mẫu mình muốn."
   },
   {
    "zh": "盲盒之所以吸引人，是因为打开之前谁也不知道里面是什么。",
    "py": "Mánghé zhīsuǒyǐ xīyǐn rén, shì yīnwèi dǎkāi zhīqián shuí yě bù zhīdao lǐmian shì shénme.",
    "vn": "Hộp mù sở dĩ hấp dẫn là vì trước khi mở chẳng ai biết bên trong là gì."
   }
  ],
  "colloFull": [
   {
    "zh": "抽盲盒",
    "py": "chōu mánghé",
    "vn": "bốc hộp mù"
   },
   {
    "zh": "拆盲盒",
    "py": "chāi mánghé",
    "vn": "bóc hộp mù"
   },
   {
    "zh": "盲盒经济",
    "py": "mánghé jīngjì",
    "vn": "kinh tế hộp mù"
   },
   {
    "zh": "盲盒玩家",
    "py": "mánghé wánjiā",
    "vn": "người chơi hộp mù"
   },
   {
    "zh": "盲盒式旅行",
    "py": "mánghé shì lǚxíng",
    "vn": "du lịch kiểu hộp mù"
   }
  ],
  "patterns": [
   {
    "s": "抽 / 拆 / 买 + 盲盒",
    "m": "bốc / bóc / mua hộp mù"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người vì bốc hộp mù mà tiêu hết tiền sinh hoạt cả tháng, nghĩ lại mới thấy thật vô lý.",
    "answer": "有人为了抽盲盒花光了一个月的生活费，回头想想实在匪夷所思。",
    "answerPy": "Yǒurén wèile chōu mánghé huāguāng le yí ge yuè de shēnghuófèi, huítóu xiǎngxiang shízai fěiyí-suǒsī.",
    "note": "Ôn 匪夷所思 (顶石 Bài 16).",
    "pair": "匪夷所思"
   },
   {
    "promptLang": "vi",
    "prompt": "Hộp mù trông có vẻ rẻ, nhưng mua mãi thì cũng là một khoản tiền không nhỏ.",
    "answer": "盲盒看似便宜，可是一直买下去，也是一笔不小的开支。",
    "answerPy": "Mánghé kànsì piányi, kěshì yìzhí mǎi xiàqu, yě shì yì bǐ bù xiǎo de kāizhī.",
    "note": "Ôn 看似 (顶石 Bài 12).",
    "pair": "看似"
   }
  ]
 },
 {
  "n": 20,
  "zh": "廉价",
  "py": "liánjià",
  "pos": "Tính từ",
  "vn": "rẻ, giá rẻ; (bóng) rẻ mạt",
  "hv": "liêm giá",
  "em": "🏷️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 价钱便宜的 — giá tiền rẻ. Tiếng Việt: “giá rẻ, rẻ tiền”. Trang trọng hơn 便宜; hay làm ĐỊNH NGỮ trước danh từ: 廉价商品, 廉价劳动力 (lao động giá rẻ), 廉价机票 (vé máy bay giá rẻ).",
   "BẪY Hán Việt: 廉 trong “liêm khiết” (清廉) là “trong sạch”, còn ở 廉价 nghĩa là RẺ. Sắc thái: 廉价 có khi hơi chê “rẻ tiền, kém giá trị” (廉价的同情 — sự thương hại rẻ tiền, 廉价的赞美). Thường không làm vị ngữ với 很 như 便宜: nói 这件衣服很便宜, ít nói 很廉价 (nếu nói thì mang ý chê)."
  ],
  "usage": "Hay gặp: 廉价商品, 廉价劳动力, 廉价机票, 廉价出售, 物美价廉 (hàng tốt giá rẻ).",
  "collo": [
   "廉价商品",
   "廉价劳动力",
   "廉价机票",
   "廉价出售"
  ],
  "ex_zh": "白领阶层买廉价婴儿床，转卖囤多了的纸尿裤。",
  "ex_py": "Báilǐng jiēcéng mǎi liánjià yīng'érchuáng, zhuǎnmài tún duō le de zhǐniàokù.",
  "ex_vn": "Dân văn phòng mua cũi em bé giá rẻ, bán lại chỗ bỉm tích trữ quá tay.",
  "exList": [
   {
    "zh": "白领阶层买廉价婴儿床，转卖囤多了的纸尿裤。",
    "py": "Báilǐng jiēcéng mǎi liánjià yīng'érchuáng, zhuǎnmài tún duō le de zhǐniàokù.",
    "vn": "Dân văn phòng mua cũi em bé giá rẻ, bán lại chỗ bỉm tích trữ quá tay."
   },
   {
    "zh": "这家航空公司主要经营廉价航线。",
    "py": "Zhè jiā hángkōng gōngsī zhǔyào jīngyíng liánjià hángxiàn.",
    "vn": "Hãng hàng không này chủ yếu khai thác các đường bay giá rẻ."
   },
   {
    "zh": "靠廉价劳动力发展经济的时代，终究会过去。",
    "py": "Kào liánjià láodònglì fāzhǎn jīngjì de shídài, zhōngjiū huì guòqu.",
    "vn": "Thời kỳ dựa vào lao động giá rẻ để phát triển kinh tế rồi sẽ qua."
   }
  ],
  "colloFull": [
   {
    "zh": "廉价商品",
    "py": "liánjià shāngpǐn",
    "vn": "hàng giá rẻ"
   },
   {
    "zh": "廉价劳动力",
    "py": "liánjià láodònglì",
    "vn": "lao động giá rẻ"
   },
   {
    "zh": "廉价机票",
    "py": "liánjià jīpiào",
    "vn": "vé máy bay giá rẻ"
   },
   {
    "zh": "廉价出售",
    "py": "liánjià chūshòu",
    "vn": "bán giá rẻ"
   },
   {
    "zh": "物美价廉",
    "py": "wùměijiàlián",
    "vn": "hàng tốt giá rẻ"
   }
  ],
  "patterns": [
   {
    "s": "廉价 + 商品 / 劳动力 / 机票",
    "m": "hàng / lao động / vé giá rẻ"
   },
   {
    "s": "以廉价 + 出售",
    "m": "bán ra với giá rẻ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hàng giá rẻ chưa chắc đã có lời; lỡ chất lượng không tốt thì tiền bỏ ra coi như mất không.",
    "answer": "廉价商品不一定划算，万一质量不好，钱就白白花了。",
    "answerPy": "Liánjià shāngpǐn bù yídìng huásuàn, wànyī zhìliàng bù hǎo, qián jiù báibái huā le.",
    "note": "Ôn 白白 + VP (顶石 Bài 6).",
    "pair": "白白"
   },
   {
    "promptLang": "vi",
    "prompt": "Thứ tôi cần không phải sự thương hại rẻ tiền, mà là được tôn trọng thật sự.",
    "answer": "我需要的并非廉价的同情，而是真正的尊重。",
    "answerPy": "Wǒ xūyào de bìngfēi liánjià de tóngqíng, érshì zhēnzhèng de zūnzhòng.",
    "note": "Ôn 并非……而是…… (顶石 Bài 8); nghĩa bóng của 廉价.",
    "pair": "并非……而是"
   }
  ]
 },
 {
  "n": 21,
  "zh": "囤",
  "py": "tún",
  "pos": "Động từ",
  "vn": "tích trữ, trữ (hàng)",
  "hv": "độn",
  "em": "🛒",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 储存 — cất giữ, tích trữ. Tiếng Việt: “tích trữ, trữ, gom (hàng)”. Chữ 囤 vẽ hình cái bồ đựng thóc (囗 bao quanh 屯 — tụ lại).",
   "Khẩu ngữ, rất hay gặp khi nói chuyện mua sắm: 囤货 (trữ hàng), 囤年货 (trữ đồ Tết), 囤了一堆…… (trữ cả đống …), 囤多了 (trữ quá nhiều). Từ mạng: 囤货狂人 / 囤积癖 (người nghiện tích trữ). Văn viết trang trọng hơn: 储存, 储备; 囤积 (tích trữ, có khi mang nghĩa đầu cơ: 囤积居奇)."
  ],
  "usage": "Hay gặp: 囤货, 囤年货, 囤多了, 囤了一堆, 大量囤积. Khẩu ngữ. (từ mở rộng *)",
  "collo": [
   "囤货",
   "囤年货",
   "囤多了",
   "囤了一堆"
  ],
  "ex_zh": "白领阶层买廉价婴儿床，转卖囤多了的纸尿裤。",
  "ex_py": "Báilǐng jiēcéng mǎi liánjià yīng'érchuáng, zhuǎnmài tún duō le de zhǐniàokù.",
  "ex_vn": "Dân văn phòng mua cũi em bé giá rẻ, bán lại số bỉm đã trữ quá tay.",
  "exList": [
   {
    "zh": "白领阶层买廉价婴儿床，转卖囤多了的纸尿裤。",
    "py": "Báilǐng jiēcéng mǎi liánjià yīng'érchuáng, zhuǎnmài tún duō le de zhǐniàokù.",
    "vn": "Dân văn phòng mua cũi em bé giá rẻ, bán lại số bỉm đã trữ quá tay."
   },
   {
    "zh": "打折的时候她一下子囤了二十瓶洗发水，一年都用不完。",
    "py": "Dǎzhé de shíhou tā yíxiàzi tún le èrshí píng xǐfàshuǐ, yì nián dōu yòng bu wán.",
    "vn": "Lúc giảm giá cô ấy trữ một lèo hai mươi chai dầu gội, cả năm dùng không hết."
   },
   {
    "zh": "快过年了，超市里到处都是来囤年货的人。",
    "py": "Kuài guònián le, chāoshì lǐ dàochù dōu shì lái tún niánhuò de rén.",
    "vn": "Sắp Tết rồi, trong siêu thị đâu đâu cũng là người đi trữ đồ Tết."
   }
  ],
  "colloFull": [
   {
    "zh": "囤货",
    "py": "túnhuò",
    "vn": "trữ hàng"
   },
   {
    "zh": "囤年货",
    "py": "tún niánhuò",
    "vn": "trữ đồ Tết"
   },
   {
    "zh": "囤多了",
    "py": "tún duō le",
    "vn": "trữ quá nhiều"
   },
   {
    "zh": "囤了一堆",
    "py": "tún le yì duī",
    "vn": "trữ cả đống"
   },
   {
    "zh": "囤积居奇",
    "py": "túnjī-jūqí",
    "vn": "tích trữ đầu cơ"
   }
  ],
  "patterns": [
   {
    "s": "囤 + 货 / 年货 / 吃的",
    "m": "trữ hàng / đồ Tết / đồ ăn"
   },
   {
    "s": "囤多了的 + N",
    "m": "… trữ quá nhiều"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người thấy giảm giá là trữ hàng, kết quả đồ mua về hết hạn, đành vứt đi cho xong.",
    "answer": "有人一看到打折就囤货，结果东西过期了，只好一扔了之。",
    "answerPy": "Yǒurén yí kàndào dǎzhé jiù túnhuò, jiéguǒ dōngxi guòqī le, zhǐhǎo yì rēng liǎozhī.",
    "note": "Ôn 一V了之 (顶石 Bài 8).",
    "pair": "一V了之"
   },
   {
    "promptLang": "vi",
    "prompt": "Trữ hàng thì nhất thời thấy thích, nhưng chưa chắc đã tiết kiệm được tiền.",
    "answer": "囤货归囤货，可不一定真能省钱。",
    "answerPy": "Túnhuò guī túnhuò, kě bù yídìng zhēn néng shěng qián.",
    "note": "Ôn A归A，（但）…… (顶石 Bài 8).",
    "pair": "A归A"
   }
  ]
 },
 {
  "n": 22,
  "zh": "财报",
  "py": "cáibào",
  "pos": "Danh từ",
  "vn": "báo cáo tài chính",
  "hv": "tài báo",
  "em": "📊",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 财务报表 — báo cáo tài chính (viết tắt). Tiếng Việt: “báo cáo tài chính, báo cáo kết quả kinh doanh”. Kiểu rút gọn hai chữ rất phổ biến trong văn báo chí kinh tế Trung Quốc (财务 + 报表 → 财报).",
   "Hay gặp: 公布 / 发布财报 (công bố báo cáo tài chính), 年度财报 (báo cáo năm), 季度财报 (báo cáo quý), 财报显示…… (báo cáo tài chính cho thấy …). Từ chuyên ngành kinh tế – tài chính."
  ],
  "usage": "Hay gặp: 公布财报, 年度财报, 季度财报, 财报显示, 财报数据. (từ mở rộng *)",
  "collo": [
   "公布财报",
   "年度财报",
   "季度财报",
   "财报显示"
  ],
  "ex_zh": "今年5月，阿里巴巴公布的2020年财报中，闲鱼年成交额已突破2000亿元。",
  "ex_py": "Jīnnián 5 yuè, Ālǐbābā gōngbù de 2020 nián cáibào zhōng, Xiányú nián chéngjiāo'é yǐ tūpò 2000 yì yuán.",
  "ex_vn": "Tháng 5 năm nay, trong báo cáo tài chính năm 2020 do Alibaba công bố, giá trị giao dịch cả năm của Xianyu đã vượt 200 tỷ tệ.",
  "exList": [
   {
    "zh": "今年5月，阿里巴巴公布的2020年财报中，闲鱼年成交额已突破2000亿元。",
    "py": "Jīnnián 5 yuè, Ālǐbābā gōngbù de 2020 nián cáibào zhōng, Xiányú nián chéngjiāo'é yǐ tūpò 2000 yì yuán.",
    "vn": "Tháng 5 năm nay, trong báo cáo tài chính năm 2020 do Alibaba công bố, giá trị giao dịch cả năm của Xianyu đã vượt 200 tỷ tệ."
   },
   {
    "zh": "财报显示，这家公司去年的利润比前年增长了三成。",
    "py": "Cáibào xiǎnshì, zhè jiā gōngsī qùnián de lìrùn bǐ qiánnián zēngzhǎng le sān chéng.",
    "vn": "Báo cáo tài chính cho thấy lợi nhuận năm ngoái của công ty này tăng ba mươi phần trăm so với năm trước nữa."
   },
   {
    "zh": "投资者都在等着看这家公司的季度财报。",
    "py": "Tóuzīzhě dōu zài děng zhe kàn zhè jiā gōngsī de jìdù cáibào.",
    "vn": "Các nhà đầu tư đều đang chờ xem báo cáo tài chính quý của công ty này."
   }
  ],
  "colloFull": [
   {
    "zh": "公布财报",
    "py": "gōngbù cáibào",
    "vn": "công bố báo cáo tài chính"
   },
   {
    "zh": "年度财报",
    "py": "niándù cáibào",
    "vn": "báo cáo tài chính năm"
   },
   {
    "zh": "季度财报",
    "py": "jìdù cáibào",
    "vn": "báo cáo tài chính quý"
   },
   {
    "zh": "财报显示",
    "py": "cáibào xiǎnshì",
    "vn": "báo cáo tài chính cho thấy"
   },
   {
    "zh": "财报数据",
    "py": "cáibào shùjù",
    "vn": "số liệu báo cáo tài chính"
   }
  ],
  "patterns": [
   {
    "s": "公布 / 发布 + 财报",
    "m": "công bố báo cáo tài chính"
   },
   {
    "s": "财报显示，……",
    "m": "báo cáo tài chính cho thấy …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Báo cáo tài chính vừa công bố, giá cổ phiếu công ty lập tức tăng vọt.",
    "answer": "财报一公布，公司的股价随即大涨。",
    "answerPy": "Cáibào yì gōngbù, gōngsī de gǔ jià suíjí dà zhǎng.",
    "note": "随即 = lập tức (từ nối trong 学以致用 — 描述事情的发展过程).",
    "pair": "随即"
   },
   {
    "promptLang": "vi",
    "prompt": "Đọc hiểu báo cáo tài chính không hề dễ, chẳng trách nhiều người chỉ nhìn mỗi con số lợi nhuận.",
    "answer": "看懂财报并不容易，难怪很多人只看利润一个数字。",
    "answerPy": "Kàndǒng cáibào bìng bù róngyì, nánguài hěn duō rén zhǐ kàn lìrùn yí ge shùzì.",
    "note": "Ôn 难怪 (HSK 5) + 并不.",
    "pair": "财报"
   }
  ]
 },
 {
  "n": 23,
  "zh": "吃土",
  "py": "chītǔ",
  "pos": "Động từ",
  "vn": "(tiếng lóng) cháy túi, hết sạch tiền",
  "hv": "ngật thổ",
  "em": "🪙",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 穷到没钱吃饭 — nghèo đến mức không có tiền ăn cơm. Nghĩa đen “ăn đất”, là tiếng lóng mạng của giới trẻ Trung Quốc, nói vui, phóng đại: tiêu hết tiền (thường do mua sắm) đến nỗi chỉ còn “ăn đất”. Tiếng Việt: “cháy túi, viêm màng túi, ăn mì tôm cả tháng”.",
   "Trong bài: 吃土少年 — “thiếu niên ăn đất”, người trẻ cháy túi trước dịp mua sắm lớn “双11” (vì để dành / đã tiêu trước). Hay gặp: 下个月要吃土了 (tháng sau cháy túi rồi), 剁手之后只能吃土. Chỉ dùng trong khẩu ngữ, mạng xã hội, giọng đùa; không dùng trong văn trang trọng."
  ],
  "usage": "Hay gặp: 吃土少年, 要吃土了, 只能吃土, 剁手吃土. Tiếng lóng mạng, khẩu ngữ. (từ mở rộng *)",
  "collo": [
   "吃土少年",
   "要吃土了",
   "只能吃土",
   "吃土一个月"
  ],
  "ex_zh": "“双11”之前，他们自称“吃土少年”。",
  "ex_py": "“Shuāng 11” zhīqián, tāmen zìchēng “chītǔ shàonián”.",
  "ex_vn": "Trước “11/11”, họ tự gọi mình là “thiếu niên ăn đất”.",
  "exList": [
   {
    "zh": "“双11”之前，他们自称“吃土少年”。",
    "py": "“Shuāng 11” zhīqián, tāmen zìchēng “chītǔ shàonián”.",
    "vn": "Trước “11/11”, họ tự gọi mình là “thiếu niên ăn đất”."
   },
   {
    "zh": "这个月买了新手机，下个月我只能吃土了。",
    "py": "Zhège yuè mǎi le xīn shǒujī, xià ge yuè wǒ zhǐnéng chītǔ le.",
    "vn": "Tháng này mua điện thoại mới, tháng sau tớ chỉ còn nước ăn mì tôm."
   },
   {
    "zh": "刚发工资就花光了，他在朋友圈自嘲又要吃土了。",
    "py": "Gāng fā gōngzī jiù huāguāng le, tā zài péngyouquān zìcháo yòu yào chītǔ le.",
    "vn": "Vừa lĩnh lương đã tiêu sạch, anh ấy lên mạng tự giễu lại sắp cháy túi rồi."
   }
  ],
  "colloFull": [
   {
    "zh": "吃土少年",
    "py": "chītǔ shàonián",
    "vn": "thiếu niên cháy túi"
   },
   {
    "zh": "要吃土了",
    "py": "yào chītǔ le",
    "vn": "sắp cháy túi rồi"
   },
   {
    "zh": "只能吃土",
    "py": "zhǐnéng chītǔ",
    "vn": "chỉ còn nước ăn mì tôm"
   },
   {
    "zh": "吃土一个月",
    "py": "chītǔ yí ge yuè",
    "vn": "cháy túi cả tháng"
   },
   {
    "zh": "剁手吃土",
    "py": "duòshǒu chītǔ",
    "vn": "chặt tay rồi cháy túi"
   }
  ],
  "patterns": [
   {
    "s": "（下个月）要 / 只能 + 吃土了",
    "m": "(tháng sau) sắp / chỉ còn nước cháy túi"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cậu cứ mua sắm như thế này, sớm muộn gì cũng cháy túi thôi.",
    "answer": "你这样买下去，迟早要吃土的。",
    "answerPy": "Nǐ zhèyàng mǎi xiàqu, chízǎo yào chītǔ de.",
    "note": "迟早 = sớm muộn (HSK 5); giọng đùa với bạn.",
    "pair": "吃土"
   },
   {
    "promptLang": "vi",
    "prompt": "Cháy túi thì cháy túi, nhưng đồ cần mua vẫn phải mua.",
    "answer": "吃土归吃土，该买的东西还是得买。",
    "answerPy": "Chītǔ guī chītǔ, gāi mǎi de dōngxi háishi děi mǎi.",
    "note": "Ôn A归A，（但）…… (顶石 Bài 8) — giọng đùa.",
    "pair": "A归A"
   }
  ]
 },
 {
  "n": 24,
  "zh": "回血",
  "py": "huíxuè",
  "pos": "Động từ",
  "vn": "(tiếng lóng) hồi máu, gỡ lại (tiền / sức)",
  "hv": "hồi huyết",
  "em": "❤️‍🩹",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 恢复状态 — khôi phục lại trạng thái. Gốc từ trò chơi điện tử: nhân vật “hồi máu” (lượng máu tăng lại). Tiếng lóng mạng: lấy lại tiền đã tiêu (bán đồ cũ để “hồi máu” ví tiền), hoặc lấy lại sức sau khi mệt.",
   "Trong bài: 出掉闲置物成为“回血青年” — bán bớt đồ để không, thành “thanh niên hồi máu” (gỡ lại chút tiền sau khi mua sắm). Hay gặp: 卖二手回回血 (bán đồ cũ gỡ lại chút tiền), 睡一觉回回血 (ngủ một giấc lấy lại sức). Khẩu ngữ – mạng; tiếng Việt giới trẻ cũng nói “hồi máu”."
  ],
  "usage": "Hay gặp: 回血青年, 回回血, 快速回血, 卖闲置回血. Tiếng lóng mạng. (từ mở rộng *)",
  "collo": [
   "回血青年",
   "回回血",
   "卖闲置回血",
   "快速回血"
  ],
  "ex_zh": "“双11”之后，则出掉闲置物成为“回血青年”。",
  "ex_py": "“Shuāng 11” zhīhòu, zé chūdiào xiánzhì wù chéngwéi “huíxuè qīngnián”.",
  "ex_vn": "Sau “11/11”, họ bán bớt đồ để không, thành “thanh niên hồi máu”.",
  "exList": [
   {
    "zh": "“双11”之后，则出掉闲置物成为“回血青年”。",
    "py": "“Shuāng 11” zhīhòu, zé chūdiào xiánzhì wù chéngwéi “huíxuè qīngnián”.",
    "vn": "Sau “11/11”, họ bán bớt đồ để không, thành “thanh niên hồi máu”."
   },
   {
    "zh": "上个月花得太多了，我准备把旧相机卖了回回血。",
    "py": "Shàng ge yuè huā de tài duō le, wǒ zhǔnbèi bǎ jiù xiàngjī mài le huíhui xuè.",
    "vn": "Tháng trước tiêu nhiều quá, tớ định bán cái máy ảnh cũ để gỡ lại chút tiền."
   },
   {
    "zh": "加了一个星期的班，周末得好好睡一觉回回血。",
    "py": "Jiā le yí ge xīngqī de bān, zhōumò děi hǎohǎo shuì yì jiào huíhui xuè.",
    "vn": "Tăng ca cả tuần, cuối tuần phải ngủ một giấc thật đã để hồi sức."
   }
  ],
  "colloFull": [
   {
    "zh": "回血青年",
    "py": "huíxuè qīngnián",
    "vn": "thanh niên hồi máu"
   },
   {
    "zh": "回回血",
    "py": "huíhui xuè",
    "vn": "hồi chút máu"
   },
   {
    "zh": "卖闲置回血",
    "py": "mài xiánzhì huíxuè",
    "vn": "bán đồ để không gỡ lại tiền"
   },
   {
    "zh": "快速回血",
    "py": "kuàisù huíxuè",
    "vn": "hồi máu nhanh"
   },
   {
    "zh": "睡一觉回血",
    "py": "shuì yì jiào huíxuè",
    "vn": "ngủ một giấc lấy lại sức"
   }
  ],
  "patterns": [
   {
    "s": "卖 + N + 回（回）血",
    "m": "bán … để gỡ lại tiền"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thay vì để đồ cũ nằm mãi trong nhà, chi bằng bán đi gỡ lại chút tiền.",
    "answer": "与其让旧东西一直躺在家里，不如卖了回回血。",
    "answerPy": "Yǔqí ràng jiù dōngxi yìzhí tǎng zài jiāli, bùrú mài le huíhui xuè.",
    "note": "与其……不如…… (HSK 5–6).",
    "pair": "回血"
   },
   {
    "promptLang": "vi",
    "prompt": "Mua sắm chặt tay thì dễ, muốn hồi máu thì nói dễ hơn làm.",
    "answer": "剁手容易，想回血可就谈何容易了。",
    "answerPy": "Duòshǒu róngyì, xiǎng huíxuè kě jiù tánhé róngyì le.",
    "note": "Ôn 谈何容易 (顶石 Bài 9).",
    "pair": "谈何容易"
   }
  ]
 },
 {
  "n": 25,
  "zh": "剁手",
  "py": "duòshǒu",
  "pos": "Động từ",
  "vn": "(tiếng lóng) “chặt tay” — mua sắm online không kìm được",
  "hv": "đoá thủ",
  "em": "✂️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 现指沉溺于网络购物，花钱如流水 — nay chỉ việc nghiện mua sắm trên mạng, tiêu tiền như nước. Nghĩa đen 剁 = chặt (剁肉 — băm thịt): “muốn chặt cái tay đã bấm mua” — lời tự trách vui của người mua quá đà. Tiếng Việt mạng cũng nói “chặt tay”.",
   "Hay gặp: 剁手党 (hội “chặt tay”, người nghiện mua online), 又剁手了 (lại mua quá tay rồi), 剁手时……. Trong bài: 剁手时“说买就买” — lúc chặt tay thì “nói mua là mua”. Khẩu ngữ – mạng, giọng tự giễu."
  ],
  "usage": "Hay gặp: 剁手党, 又剁手了, 剁手节 (dịp săn sale), 忍不住剁手. Tiếng lóng mạng. (từ mở rộng *)",
  "collo": [
   "剁手党",
   "又剁手了",
   "忍不住剁手",
   "剁手时"
  ],
  "ex_zh": "剁手时“说买就买”，闲置不用时出手依然迅速。",
  "ex_py": "Duòshǒu shí “shuō mǎi jiù mǎi”, xiánzhì búyòng shí chūshǒu yīrán xùnsù.",
  "ex_vn": "Lúc chặt tay mua sắm thì “nói mua là mua”, khi đồ để không chẳng dùng tới thì bán đi cũng nhanh.",
  "exList": [
   {
    "zh": "剁手时“说买就买”，闲置不用时出手依然迅速。",
    "py": "Duòshǒu shí “shuō mǎi jiù mǎi”, xiánzhì búyòng shí chūshǒu yīrán xùnsù.",
    "vn": "Lúc chặt tay mua sắm thì “nói mua là mua”, khi đồ để không chẳng dùng tới thì bán đi cũng nhanh."
   },
   {
    "zh": "我说好这个月不买衣服的，结果看到打折又忍不住剁手了。",
    "py": "Wǒ shuō hǎo zhège yuè bù mǎi yīfu de, jiéguǒ kàndào dǎzhé yòu rěnbuzhù duòshǒu le.",
    "vn": "Tớ đã hứa tháng này không mua quần áo, thế mà thấy giảm giá lại không nhịn được chặt tay."
   },
   {
    "zh": "她是个典型的剁手党，快递几乎每天都有。",
    "py": "Tā shì ge diǎnxíng de duòshǒudǎng, kuàidì jīhū měitiān dōu yǒu.",
    "vn": "Cô ấy là “hội chặt tay” điển hình, gần như ngày nào cũng có hàng giao tới."
   }
  ],
  "colloFull": [
   {
    "zh": "剁手党",
    "py": "duòshǒudǎng",
    "vn": "hội chặt tay (nghiện mua online)"
   },
   {
    "zh": "又剁手了",
    "py": "yòu duòshǒu le",
    "vn": "lại chặt tay rồi"
   },
   {
    "zh": "忍不住剁手",
    "py": "rěnbuzhù duòshǒu",
    "vn": "không nhịn được mà chặt tay"
   },
   {
    "zh": "剁手时",
    "py": "duòshǒu shí",
    "vn": "lúc mua sắm điên cuồng"
   },
   {
    "zh": "剁手节",
    "py": "duòshǒu jié",
    "vn": "ngày hội săn sale"
   }
  ],
  "patterns": [
   {
    "s": "又 / 忍不住 + 剁手了",
    "m": "lại / không nhịn được mà mua quá tay"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cứ mỗi lần “chặt tay” xong thì không khỏi hối hận, nhưng lần sau vẫn chứng nào tật nấy.",
    "answer": "每次剁手之后都不免后悔，可下次还是照样买。",
    "answerPy": "Měi cì duòshǒu zhīhòu dōu bùmiǎn hòuhuǐ, kě xià cì háishi zhàoyàng mǎi.",
    "note": "Ôn 不免 (顶石 Bài 14).",
    "pair": "不免"
   },
   {
    "promptLang": "vi",
    "prompt": "Mua online tiện thì tiện thật, nhưng tiêu tiền như nước thế này thì cuối tháng chắc chắn cháy túi.",
    "answer": "网购方便是方便，可是这样剁手，月底肯定吃土。",
    "answerPy": "Wǎnggòu fāngbiàn shì fāngbiàn, kěshì zhèyàng duòshǒu, yuèdǐ kěndìng chītǔ.",
    "note": "A是A，可是…… (gần 归 — 顶石 Bài 8) + 吃土 (từ 23).",
    "pair": "剁手"
   }
  ]
 },
 {
  "n": 26,
  "zh": "寿命",
  "py": "shòumìng",
  "pos": "Danh từ",
  "vn": "tuổi thọ",
  "hv": "thọ mệnh",
  "em": "⌛",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 生存的年限 — số năm sống được. Tiếng Việt: “tuổi thọ”. Dùng cho người, động vật và cả đồ vật, máy móc: 平均寿命 (tuổi thọ bình quân), 使用寿命 (tuổi thọ sử dụng), 设计寿命 (tuổi thọ thiết kế), 电池寿命 (tuổi thọ pin).",
   "Hán Việt “thọ mệnh” — tiếng Việt “thọ mệnh” mang màu văn cổ, số mệnh; nói thường là “tuổi thọ”. Động từ đi kèm: 延长寿命 (kéo dài tuổi thọ), 缩短寿命 (rút ngắn), 寿命长 / 短. Trong bài: 消费品的平均使用寿命远远低于其设计寿命 — đồ còn dùng tốt đã bị thay vì người ta “có mới nới cũ”."
  ],
  "usage": "Hay gặp: 平均寿命, 使用寿命, 设计寿命, 延长寿命, 寿命长 / 短.",
  "collo": [
   "平均寿命",
   "使用寿命",
   "延长寿命",
   "设计寿命"
  ],
  "ex_zh": "今天消费品的平均使用寿命远远低于其设计寿命。",
  "ex_py": "Jīntiān xiāofèipǐn de píngjūn shǐyòng shòumìng yuǎnyuǎn dīyú qí shèjì shòumìng.",
  "ex_vn": "Ngày nay tuổi thọ sử dụng trung bình của hàng tiêu dùng thấp hơn rất nhiều so với tuổi thọ thiết kế của chúng.",
  "exList": [
   {
    "zh": "今天消费品的平均使用寿命远远低于其设计寿命。",
    "py": "Jīntiān xiāofèipǐn de píngjūn shǐyòng shòumìng yuǎnyuǎn dīyú qí shèjì shòumìng.",
    "vn": "Ngày nay tuổi thọ sử dụng trung bình của hàng tiêu dùng thấp hơn rất nhiều so với tuổi thọ thiết kế của chúng."
   },
   {
    "zh": "随着医疗条件的改善，人们的平均寿命越来越长。",
    "py": "Suízhe yīliáo tiáojiàn de gǎishàn, rénmen de píngjūn shòumìng yuèláiyuè cháng.",
    "vn": "Cùng với điều kiện y tế được cải thiện, tuổi thọ bình quân của con người ngày càng cao."
   },
   {
    "zh": "手机充电的时候尽量别玩游戏，否则会缩短电池寿命。",
    "py": "Shǒujī chōngdiàn de shíhou jǐnliàng bié wán yóuxì, fǒuzé huì suōduǎn diànchí shòumìng.",
    "vn": "Lúc sạc điện thoại cố gắng đừng chơi game, nếu không sẽ rút ngắn tuổi thọ pin."
   }
  ],
  "colloFull": [
   {
    "zh": "平均寿命",
    "py": "píngjūn shòumìng",
    "vn": "tuổi thọ bình quân"
   },
   {
    "zh": "使用寿命",
    "py": "shǐyòng shòumìng",
    "vn": "tuổi thọ sử dụng"
   },
   {
    "zh": "延长寿命",
    "py": "yáncháng shòumìng",
    "vn": "kéo dài tuổi thọ"
   },
   {
    "zh": "设计寿命",
    "py": "shèjì shòumìng",
    "vn": "tuổi thọ thiết kế"
   },
   {
    "zh": "电池寿命",
    "py": "diànchí shòumìng",
    "vn": "tuổi thọ pin"
   }
  ],
  "patterns": [
   {
    "s": "延长 / 缩短 + 寿命",
    "m": "kéo dài / rút ngắn tuổi thọ"
   },
   {
    "s": "N 的使用寿命",
    "m": "tuổi thọ sử dụng của N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bảo dưỡng định kỳ có thể kéo dài tuổi thọ của xe, từ đó có thể thấy thói quen tốt tiết kiệm được không ít tiền.",
    "answer": "定期保养可以延长汽车的寿命，由此可见，好习惯能省下不少钱。",
    "answerPy": "Dìngqī bǎoyǎng kěyǐ yáncháng qìchē de shòumìng, yóucǐ kějiàn, hǎo xíguàn néng shěngxià bùshǎo qián.",
    "note": "Ôn 由此可见 (顶石 Bài 5).",
    "pair": "由此可见"
   },
   {
    "promptLang": "vi",
    "prompt": "Một chiếc điện thoại tuổi thọ thiết kế ít nhất năm năm, thế mà nhiều người hai năm đã thay.",
    "answer": "一部手机的设计寿命至少五年，可是很多人两年就换了。",
    "answerPy": "Yí bù shǒujī de shèjì shòumìng zhìshǎo wǔ nián, kěshì hěn duō rén liǎng nián jiù huàn le.",
    "note": "可是 nêu ngược kỳ vọng.",
    "pair": "设计寿命"
   }
  ]
 },
 {
  "n": 27,
  "zh": "趋于",
  "py": "qūyú",
  "pos": "Động từ",
  "vn": "có xu hướng, dần dần trở nên",
  "hv": "xu ư",
  "em": "📈",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 趋向 — hướng về, nghiêng về. 趋于 + tính từ / danh từ chỉ TRẠNG THÁI = dần dần đi tới trạng thái đó: 趋于理性 (dần trở nên lý trí), 趋于稳定, 趋于平静, 趋于成熟. Tiếng Việt: “dần trở nên, có xu hướng …, đi vào …”. Đây là điểm ngữ pháp 2 của bài.",
   "Văn viết. 于 đã có nghĩa “hướng tới” nên KHÔNG thêm 向 / 到: không nói 趋于向稳定. Phân biệt: 趋于 + trạng thái (稳定) — dần đạt tới; 日趋 + tính từ (日趋严重 — ngày càng nghiêm trọng, 顶石 Bài 12) — nhấn mức độ tăng dần theo ngày; 趋势 là danh từ “xu thế”."
  ],
  "usage": "Hay gặp: 趋于理性, 趋于稳定, 趋于平静, 趋于成熟, 趋于一致, 逐渐趋于…….",
  "collo": [
   "趋于理性",
   "趋于稳定",
   "趋于平静",
   "趋于成熟"
  ],
  "ex_zh": "在国内共享经济从涨潮、退潮再到趋于理性的过程中，全社会也在形成一种共识。",
  "ex_py": "Zài guónèi gòngxiǎng jīngjì cóng zhǎngcháo, tuìcháo zài dào qūyú lǐxìng de guòchéng zhōng, quán shèhuì yě zài xíngchéng yì zhǒng gòngshí.",
  "ex_vn": "Trong quá trình kinh tế chia sẻ trong nước đi từ sốt nóng, hạ nhiệt đến chỗ dần trở nên lý trí, toàn xã hội cũng đang hình thành một nhận thức chung.",
  "exList": [
   {
    "zh": "在国内共享经济从涨潮、退潮再到趋于理性的过程中，全社会也在形成一种共识。",
    "py": "Zài guónèi gòngxiǎng jīngjì cóng zhǎngcháo, tuìcháo zài dào qūyú lǐxìng de guòchéng zhōng, quán shèhuì yě zài xíngchéng yì zhǒng gòngshí.",
    "vn": "Trong quá trình kinh tế chia sẻ trong nước đi từ sốt nóng, hạ nhiệt đến chỗ dần trở nên lý trí, toàn xã hội cũng đang hình thành một nhận thức chung."
   },
   {
    "zh": "经过两天的治疗，病人的情况逐渐趋于稳定。",
    "py": "Jīngguò liǎng tiān de zhìliáo, bìngrén de qíngkuàng zhújiàn qūyú wěndìng.",
    "vn": "Sau hai ngày điều trị, tình trạng bệnh nhân dần ổn định."
   },
   {
    "zh": "讨论了一个上午，大家的意见终于趋于一致。",
    "py": "Tǎolùn le yí ge shàngwǔ, dàjiā de yìjiàn zhōngyú qūyú yízhì.",
    "vn": "Thảo luận cả buổi sáng, ý kiến mọi người cuối cùng cũng dần thống nhất."
   }
  ],
  "colloFull": [
   {
    "zh": "趋于理性",
    "py": "qūyú lǐxìng",
    "vn": "dần trở nên lý trí"
   },
   {
    "zh": "趋于稳定",
    "py": "qūyú wěndìng",
    "vn": "dần ổn định"
   },
   {
    "zh": "趋于平静",
    "py": "qūyú píngjìng",
    "vn": "dần lắng xuống"
   },
   {
    "zh": "趋于成熟",
    "py": "qūyú chéngshú",
    "vn": "dần chín muồi"
   },
   {
    "zh": "趋于一致",
    "py": "qūyú yízhì",
    "vn": "dần thống nhất"
   }
  ],
  "patterns": [
   {
    "s": "（逐渐）趋于 + 稳定 / 理性 / 成熟",
    "m": "(dần dần) đi tới ổn định / lý trí / chín muồi"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sau cơn sốt hộp mù, thị trường đã dần trở nên lý trí hơn.",
    "answer": "盲盒热过后，市场已经逐渐趋于理性了。",
    "answerPy": "Mánghé rè guòhòu, shìchǎng yǐjīng zhújiàn qūyú lǐxìng le.",
    "note": "趋于理性 — đúng cụm của bài khoá.",
    "pair": "趋于理性"
   },
   {
    "promptLang": "vi",
    "prompt": "Giá nhà trong thành phố một độ tăng rất nhanh, giờ đã dần ổn định.",
    "answer": "城里的房价一度涨得很快，现在已经趋于稳定。",
    "answerPy": "Chéng lǐ de fángjià yídù zhǎng de hěn kuài, xiànzài yǐjīng qūyú wěndìng.",
    "note": "Ôn 一度 (顶石 Bài 5).",
    "pair": "一度"
   }
  ]
 },
 {
  "n": 28,
  "zh": "刻意",
  "py": "kèyì",
  "pos": "Tính từ",
  "vn": "cố ý, cố tình, chủ tâm",
  "hv": "khắc ý",
  "em": "🎯",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 故意、特意，用上全部心思 — cố ý, đặc biệt dồn hết tâm tư vào. Tiếng Việt: “cố tình, chủ tâm, gò ép, cố công”. Hay làm TRẠNG NGỮ: 刻意 + V (刻意创造, 刻意追求, 刻意模仿, 刻意回避). Đã gặp trong 词语搭配 của 顶石 Bài 12 (刻意安排).",
   "Sắc thái: 刻意 nhấn việc làm có tính toán, dùng sức quá mức nên thường kém tự nhiên — hay đi với ý phê phán nhẹ (刻意讨好 — cố lấy lòng, 太刻意了 — gượng quá). So sánh: 故意 = cố ý (thường làm điều xấu: 故意打人); 特意 = đặc biệt vì ai / việc gì (特意来看你, sắc thái tốt); 专门 = chuyên để, riêng cho. Trong bài: 不是刻意创造闲置 — không phải cố tình tạo ra đồ để không."
  ],
  "usage": "Hay gặp: 刻意追求, 刻意模仿, 刻意回避, 刻意安排, 不必刻意, 太刻意了.",
  "collo": [
   "刻意追求",
   "刻意回避",
   "刻意模仿",
   "不必刻意"
  ],
  "ex_zh": "共享的本质，不是刻意创造闲置，而是合理消化闲置。",
  "ex_py": "Gòngxiǎng de běnzhì, bú shì kèyì chuàngzào xiánzhì, érshì hélǐ xiāohuà xiánzhì.",
  "ex_vn": "Bản chất của chia sẻ không phải là cố tình tạo ra đồ để không, mà là tiêu hoá đồ để không một cách hợp lý.",
  "exList": [
   {
    "zh": "共享的本质，不是刻意创造闲置，而是合理消化闲置。",
    "py": "Gòngxiǎng de běnzhì, bú shì kèyì chuàngzào xiánzhì, érshì hélǐ xiāohuà xiánzhì.",
    "vn": "Bản chất của chia sẻ không phải là cố tình tạo ra đồ để không, mà là tiêu hoá đồ để không một cách hợp lý."
   },
   {
    "zh": "他在会上刻意回避了这个问题，大家都看出来了。",
    "py": "Tā zài huì shàng kèyì huíbì le zhège wèntí, dàjiā dōu kàn chūlai le.",
    "vn": "Trong cuộc họp anh ấy cố tình né câu hỏi này, mọi người đều nhận ra."
   },
   {
    "zh": "拍照的时候自然一点儿，太刻意反而不好看。",
    "py": "Pāizhào de shíhou zìrán yìdiǎnr, tài kèyì fǎn'ér bù hǎokàn.",
    "vn": "Lúc chụp ảnh cứ tự nhiên một chút, gượng quá trái lại không đẹp."
   }
  ],
  "colloFull": [
   {
    "zh": "刻意追求",
    "py": "kèyì zhuīqiú",
    "vn": "cố công theo đuổi"
   },
   {
    "zh": "刻意回避",
    "py": "kèyì huíbì",
    "vn": "cố tình né tránh"
   },
   {
    "zh": "刻意模仿",
    "py": "kèyì mófǎng",
    "vn": "cố bắt chước"
   },
   {
    "zh": "不必刻意",
    "py": "búbì kèyì",
    "vn": "không cần gò ép"
   },
   {
    "zh": "太刻意了",
    "py": "tài kèyì le",
    "vn": "gượng gạo quá"
   }
  ],
  "patterns": [
   {
    "s": "刻意 + 追求 / 回避 / 模仿 / 讨好",
    "m": "cố công theo đuổi / cố tình né / cố bắt chước / cố lấy lòng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hạnh phúc không cần cố công theo đuổi, trái lại thường đến lúc ta không để ý.",
    "answer": "幸福不必刻意追求，反倒常常在不经意间到来。",
    "answerPy": "Xìngfú búbì kèyì zhuīqiú, fǎndào chángcháng zài bùjīngyì jiān dàolái.",
    "note": "Ôn 反倒 (顶石 Bài 1).",
    "pair": "反倒"
   },
   {
    "promptLang": "vi",
    "prompt": "Có shop cố tình tạo cảm giác khan hàng để người mua vội đặt hàng.",
    "answer": "有的商家刻意制造紧张气氛，好让买家赶紧下单。",
    "answerPy": "Yǒude shāngjiā kèyì zhìzào jǐnzhāng qìfēn, hǎo ràng mǎijiā gǎnjǐn xiàdān.",
    "note": "刻意制造 — cụm của 顶石 Bài 12 (词语搭配 刻意).",
    "pair": "刻意制造"
   }
  ]
 },
 {
  "n": 29,
  "zh": "向来",
  "py": "xiànglái",
  "pos": "Phó từ",
  "vn": "xưa nay, từ trước đến nay vẫn",
  "hv": "hướng lai",
  "em": "🕰️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 从来，一直是 — từ trước tới nay luôn là. Tiếng Việt: “xưa nay, trước giờ vẫn, vốn dĩ luôn”. Đây là điểm ngữ pháp 3 của bài (sách giải thích: 从来，一向).",
   "Vị trí: sau chủ ngữ, trước động từ / tính từ: 他向来守时. Dùng được cả câu KHẲNG ĐỊNH (向来是…… / 向来很……) lẫn PHỦ ĐỊNH (向来不……). Khác 从来: 从来 chủ yếu dùng phủ định (从来不 / 从来没), còn 向来 khẳng định rất tự nhiên. Gần nghĩa: 一向 (khẩu ngữ hơn), 历来 (từ xưa tới nay — phạm vi lịch sử dài, 顶石 Bài 1)."
  ],
  "usage": "Hay gặp: 向来如此, 向来是……, 向来很……, 向来不……, 向来重视…….",
  "collo": [
   "向来如此",
   "向来认真",
   "向来不……",
   "向来重视"
  ],
  "ex_zh": "当然，闲置交易并非没有门槛，信任，向来是闲置交易的命门。",
  "ex_py": "Dāngrán, xiánzhì jiāoyì bìngfēi méiyǒu ménkǎn, xìnrèn, xiànglái shì xiánzhì jiāoyì de mìngmén.",
  "ex_vn": "Tất nhiên, giao dịch đồ để không chẳng phải không có rào cản; niềm tin xưa nay vẫn là tử huyệt của nó.",
  "exList": [
   {
    "zh": "当然，闲置交易并非没有门槛，信任，向来是闲置交易的命门。",
    "py": "Dāngrán, xiánzhì jiāoyì bìngfēi méiyǒu ménkǎn, xìnrèn, xiànglái shì xiánzhì jiāoyì de mìngmén.",
    "vn": "Tất nhiên, giao dịch đồ để không chẳng phải không có rào cản; niềm tin xưa nay vẫn là tử huyệt của nó."
   },
   {
    "zh": "我妈向来节省，一个塑料袋都要洗干净了再用。",
    "py": "Wǒ mā xiànglái jiéshěng, yí ge sùliàodài dōu yào xǐ gānjìng le zài yòng.",
    "vn": "Mẹ tôi xưa nay vẫn tằn tiện, đến cái túi ni-lông cũng rửa sạch để dùng lại."
   },
   {
    "zh": "这家店向来不讲价，价格写多少就是多少。",
    "py": "Zhè jiā diàn xiànglái bù jiǎngjià, jiàgé xiě duōshao jiùshì duōshao.",
    "vn": "Cửa hàng này trước giờ không mặc cả, giá ghi bao nhiêu là bấy nhiêu."
   }
  ],
  "colloFull": [
   {
    "zh": "向来如此",
    "py": "xiànglái rúcǐ",
    "vn": "xưa nay vẫn vậy"
   },
   {
    "zh": "向来认真",
    "py": "xiànglái rènzhēn",
    "vn": "xưa nay vẫn nghiêm túc"
   },
   {
    "zh": "向来不……",
    "py": "xiànglái bù……",
    "vn": "trước giờ không …"
   },
   {
    "zh": "向来重视",
    "py": "xiànglái zhòngshì",
    "vn": "xưa nay coi trọng"
   },
   {
    "zh": "向来是……的命门",
    "py": "xiànglái shì…… de mìngmén",
    "vn": "xưa nay là tử huyệt của …"
   }
  ],
  "patterns": [
   {
    "s": "S + 向来 + 是 / 很 / 不 + …",
    "m": "S xưa nay vẫn …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người Việt xưa nay coi trọng tình làng nghĩa xóm, đồ thừa thường đem tặng hàng xóm.",
    "answer": "越南人向来重视邻里感情，多余的东西常常送给邻居。",
    "answerPy": "Yuènánrén xiànglái zhòngshì línlǐ gǎnqíng, duōyú de dōngxi chángcháng sònggěi línjū.",
    "note": "Nói chung, nhẹ nhàng về Việt Nam.",
    "pair": "向来"
   },
   {
    "promptLang": "vi",
    "prompt": "Anh ấy xưa nay nói được làm được, chuyện này giao cho anh ấy cứ yên tâm tuyệt đối.",
    "answer": "他向来说到做到，这件事交给他，大可高枕无忧。",
    "answerPy": "Tā xiànglái shuōdào zuòdào, zhè jiàn shì jiāogěi tā, dà kě gāozhěn-wúyōu.",
    "note": "Ôn 高枕无忧 (顶石 Bài 3).",
    "pair": "高枕无忧"
   }
  ]
 },
 {
  "n": 30,
  "zh": "命门",
  "py": "mìngmén",
  "pos": "Danh từ",
  "vn": "tử huyệt, điểm sống còn",
  "hv": "mệnh môn",
  "em": "🎯",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 最要害的部位或最致命的地方 — bộ phận hệ trọng nhất hoặc chỗ dễ gây chết người nhất. Tiếng Việt: “tử huyệt, điểm sống còn, chỗ hiểm, gót chân Achilles”.",
   "Hán Việt “mệnh môn” — trong Đông y Việt Nam là tên một huyệt ở lưng (huyệt Mệnh môn); nghĩa bóng của tiếng Trung giống “tử huyệt” của ta. Hay gặp: 抓住……的命门 (nắm được tử huyệt của …), ……是……的命门 (… là điểm sống còn của …), 卡住命门. Văn báo chí, bình luận."
  ],
  "usage": "Hay gặp: ……是……的命门, 抓住命门, 掐住命门, 经济命门. (từ mở rộng *)",
  "collo": [
   "……的命门",
   "抓住命门",
   "掐住命门",
   "经济命门"
  ],
  "ex_zh": "信任，向来是闲置交易的命门。",
  "ex_py": "Xìnrèn, xiànglái shì xiánzhì jiāoyì de mìngmén.",
  "ex_vn": "Niềm tin xưa nay vẫn là tử huyệt của giao dịch đồ để không.",
  "exList": [
   {
    "zh": "信任，向来是闲置交易的命门。",
    "py": "Xìnrèn, xiànglái shì xiánzhì jiāoyì de mìngmén.",
    "vn": "Niềm tin xưa nay vẫn là tử huyệt của giao dịch đồ để không."
   },
   {
    "zh": "对一家餐厅来说，食品安全就是它的命门。",
    "py": "Duì yì jiā cāntīng láishuō, shípǐn ānquán jiùshì tā de mìngmén.",
    "vn": "Với một nhà hàng, an toàn thực phẩm chính là điểm sống còn."
   },
   {
    "zh": "这次谈判，对方一下子就抓住了我们的命门。",
    "py": "Zhè cì tánpàn, duìfāng yíxiàzi jiù zhuāzhù le wǒmen de mìngmén.",
    "vn": "Lần đàm phán này, đối phương lập tức nắm trúng tử huyệt của chúng tôi."
   }
  ],
  "colloFull": [
   {
    "zh": "……的命门",
    "py": "…… de mìngmén",
    "vn": "tử huyệt của …"
   },
   {
    "zh": "抓住命门",
    "py": "zhuāzhù mìngmén",
    "vn": "nắm trúng tử huyệt"
   },
   {
    "zh": "掐住命门",
    "py": "qiāzhù mìngmén",
    "vn": "bóp đúng chỗ hiểm"
   },
   {
    "zh": "经济命门",
    "py": "jīngjì mìngmén",
    "vn": "huyết mạch kinh tế"
   },
   {
    "zh": "致命的命门",
    "py": "zhìmìng de mìngmén",
    "vn": "điểm yếu chết người"
   }
  ],
  "patterns": [
   {
    "s": "A 是 B 的命门",
    "m": "A là tử huyệt / điểm sống còn của B"
   },
   {
    "s": "抓住 + N + 的命门",
    "m": "nắm trúng tử huyệt của N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đối với sàn thương mại điện tử, uy tín là điểm sống còn; mất uy tín thì mọi thứ đều chẳng còn gì đáng nói.",
    "answer": "对电商平台来说，信誉是命门，失去了信誉，一切都毫无价值可言。",
    "answerPy": "Duì diànshāng píngtái láishuō, xìnyù shì mìngmén, shīqù le xìnyù, yíqiè dōu háowú jiàzhí kěyán.",
    "note": "Ôn 毫无……可言 (顶石 Bài 10).",
    "pair": "毫无……可言"
   },
   {
    "promptLang": "vi",
    "prompt": "Tử huyệt của công ty này không phải công nghệ, mà là nhân tài.",
    "answer": "这家公司的命门并非技术，而是人才。",
    "answerPy": "Zhè jiā gōngsī de mìngmén bìngfēi jìshù, érshì réncái.",
    "note": "Ôn 并非……而是…… (顶石 Bài 8).",
    "pair": "并非……而是"
   }
  ]
 },
 {
  "n": 31,
  "zh": "换言之",
  "py": "huànyánzhī",
  "pos": "Cụm từ nối",
  "vn": "nói cách khác",
  "hv": "hoán ngôn chi",
  "em": "🔄",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 换句话说 — nói cách khác. Sách không ghi từ loại; đây là cụm nối mang màu văn ngôn (言 = lời, 之 = nó): “đổi lời mà nói”. Tiếng Việt: “nói cách khác, tức là, nói một cách khác”. Đây là điểm ngữ pháp 5 của bài.",
   "Đứng ĐẦU vế / câu sau, có dấu phẩy: A。换言之，B。 — B diễn đạt lại / rút ra bản chất của A. Văn viết, trang trọng hơn 换句话说, 也就是说 (顶石 Bài 7, 11). Hán Việt “hoán ngôn chi” không dùng."
  ],
  "usage": "Dùng: ……。换言之，……. Văn viết, bài luận, báo chí.",
  "collo": [
   "换言之，……",
   "……，换言之……",
   "换句话说",
   "也就是说"
  ],
  "ex_zh": "换言之，用户既要一个自由的市场，更要一个规范的市场，不仅要平台来撮合交易，更要平台来担保交易。",
  "ex_py": "Huànyánzhī, yònghù jì yào yí ge zìyóu de shìchǎng, gèng yào yí ge guīfàn de shìchǎng, bùjǐn yào píngtái lái cuōhe jiāoyì, gèng yào píngtái lái dānbǎo jiāoyì.",
  "ex_vn": "Nói cách khác, người dùng cần một thị trường tự do, nhưng càng cần một thị trường có quy củ; không chỉ cần nền tảng làm mối, mà càng cần nền tảng bảo đảm giao dịch.",
  "exList": [
   {
    "zh": "换言之，用户既要一个自由的市场，更要一个规范的市场，不仅要平台来撮合交易，更要平台来担保交易。",
    "py": "Huànyánzhī, yònghù jì yào yí ge zìyóu de shìchǎng, gèng yào yí ge guīfàn de shìchǎng, bùjǐn yào píngtái lái cuōhe jiāoyì, gèng yào píngtái lái dānbǎo jiāoyì.",
    "vn": "Nói cách khác, người dùng cần một thị trường tự do, nhưng càng cần một thị trường có quy củ; không chỉ cần nền tảng làm mối, mà càng cần nền tảng bảo đảm giao dịch."
   },
   {
    "zh": "这次考试不及格的人可以补考一次，换言之，还有最后一次机会。",
    "py": "Zhè cì kǎoshì bù jígé de rén kěyǐ bǔkǎo yí cì, huànyánzhī, hái yǒu zuìhòu yí cì jīhuì.",
    "vn": "Ai trượt kỳ thi này được thi lại một lần, nói cách khác là vẫn còn một cơ hội cuối."
   },
   {
    "zh": "他三天没回消息了，换言之，他根本不想再谈这件事。",
    "py": "Tā sān tiān méi huí xiāoxi le, huànyánzhī, tā gēnběn bù xiǎng zài tán zhè jiàn shì.",
    "vn": "Ba ngày rồi anh ấy không trả lời tin nhắn — nói cách khác, anh ấy chẳng muốn bàn chuyện này nữa."
   }
  ],
  "colloFull": [
   {
    "zh": "换言之，……",
    "py": "huànyánzhī,……",
    "vn": "nói cách khác, …"
   },
   {
    "zh": "……，换言之……",
    "py": "……, huànyánzhī……",
    "vn": "…, tức là …"
   },
   {
    "zh": "换句话说",
    "py": "huàn jù huà shuō",
    "vn": "nói cách khác (khẩu ngữ hơn)"
   },
   {
    "zh": "也就是说",
    "py": "yě jiùshì shuō",
    "vn": "tức là"
   },
   {
    "zh": "简而言之",
    "py": "jiǎn'éryánzhī",
    "vn": "nói ngắn gọn"
   }
  ],
  "patterns": [
   {
    "s": "A。换言之，B。",
    "m": "A. Nói cách khác, B."
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hàng cũ không được đổi trả; nói cách khác, mua rồi thì phải tự chịu rủi ro.",
    "answer": "二手物品不退不换，换言之，买了就得自己承担风险。",
    "answerPy": "Èrshǒu wùpǐn bú tuì bú huàn, huànyánzhī, mǎi le jiù děi zìjǐ chéngdān fēngxiǎn.",
    "note": "换言之 rút ra hệ quả.",
    "pair": "换言之"
   },
   {
    "promptLang": "vi",
    "prompt": "Thiết bị này ba năm không ai dùng, nói cách khác, tiền mua nó coi như phí hoài.",
    "answer": "这台设备三年没人用，换言之，买它的钱白白浪费了。",
    "answerPy": "Zhè tái shèbèi sān nián méi rén yòng, huànyánzhī, mǎi tā de qián báibái làngfèi le.",
    "note": "Ôn 白白 + VP (顶石 Bài 6).",
    "pair": "白白"
   }
  ]
 },
 {
  "n": 32,
  "zh": "撮合",
  "py": "cuōhe",
  "pos": "Động từ",
  "vn": "làm mối, môi giới, gán ghép (cho hai bên)",
  "hv": "toát hợp",
  "em": "🤝",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 促成，将双方拉拢到一起，多指婚姻、交易 — thúc cho thành, kéo hai bên lại với nhau, thường nói về hôn nhân, giao dịch. Tiếng Việt: “làm mối, se duyên, môi giới, gán ghép”.",
   "Chú ý thanh nhẹ: cuōhe. Hai trường hợp: (1) hôn nhân: 撮合他们俩 (gán ghép hai người); (2) kinh doanh: 撮合交易 (môi giới giao dịch) — trong bài: 不仅要平台来撮合交易，更要平台来担保交易 (nền tảng làm “bà mối” cho người mua – người bán). Hán Việt “toát hợp” không dùng."
  ],
  "usage": "Hay gặp: 撮合交易, 撮合双方, 撮合他们俩, 从中撮合, 撮合成功. (từ mở rộng *)",
  "collo": [
   "撮合交易",
   "撮合双方",
   "从中撮合",
   "撮合成功"
  ],
  "ex_zh": "不仅要平台来撮合交易，更要平台来担保交易。",
  "ex_py": "Bùjǐn yào píngtái lái cuōhe jiāoyì, gèng yào píngtái lái dānbǎo jiāoyì.",
  "ex_vn": "Không chỉ cần nền tảng đứng ra làm mối cho giao dịch, mà càng cần nền tảng bảo đảm cho giao dịch.",
  "exList": [
   {
    "zh": "不仅要平台来撮合交易，更要平台来担保交易。",
    "py": "Bùjǐn yào píngtái lái cuōhe jiāoyì, gèng yào píngtái lái dānbǎo jiāoyì.",
    "vn": "Không chỉ cần nền tảng đứng ra làm mối cho giao dịch, mà càng cần nền tảng bảo đảm cho giao dịch."
   },
   {
    "zh": "大家都觉得他俩很般配，一直想撮合他们。",
    "py": "Dàjiā dōu juéde tā liǎ hěn bānpèi, yìzhí xiǎng cuōhe tāmen.",
    "vn": "Ai cũng thấy hai người họ rất xứng đôi, cứ muốn gán ghép họ."
   },
   {
    "zh": "这笔生意是老张从中撮合的，所以双方都很信任他。",
    "py": "Zhè bǐ shēngyi shì Lǎo Zhāng cóngzhōng cuōhe de, suǒyǐ shuāngfāng dōu hěn xìnrèn tā.",
    "vn": "Thương vụ này do ông Trương đứng giữa làm môi giới, nên hai bên đều rất tin ông ấy."
   }
  ],
  "colloFull": [
   {
    "zh": "撮合交易",
    "py": "cuōhe jiāoyì",
    "vn": "môi giới giao dịch"
   },
   {
    "zh": "撮合双方",
    "py": "cuōhe shuāngfāng",
    "vn": "kéo hai bên lại với nhau"
   },
   {
    "zh": "从中撮合",
    "py": "cóngzhōng cuōhe",
    "vn": "đứng giữa làm mối"
   },
   {
    "zh": "撮合成功",
    "py": "cuōhe chénggōng",
    "vn": "se duyên thành công"
   },
   {
    "zh": "想撮合他们",
    "py": "xiǎng cuōhe tāmen",
    "vn": "muốn gán ghép họ"
   }
  ],
  "patterns": [
   {
    "s": "撮合 + 交易 / 双方 / 人A和人B",
    "m": "làm mối giao dịch / hai bên / A với B"
   },
   {
    "s": "从中撮合",
    "m": "đứng giữa làm mối"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nền tảng chỉ làm mối mà không bảo đảm, xảy ra tranh chấp thì người mua đành tự chịu.",
    "answer": "平台只撮合交易而不担保交易，一旦出现纠纷，买家只能自认倒霉。",
    "answerPy": "Píngtái zhǐ cuōhe jiāoyì ér bù dānbǎo jiāoyì, yídàn chūxiàn jiūfēn, mǎijiā zhǐnéng zìrèn dǎoméi.",
    "note": "Bám sát ý bài khoá.",
    "pair": "撮合交易"
   },
   {
    "promptLang": "vi",
    "prompt": "Bố mẹ hai nhà một lòng muốn gán ghép hai đứa, nào ngờ chúng nó lại chẳng hợp nhau chút nào.",
    "answer": "两家父母一心想撮合他们俩，殊不知两个人根本合不来。",
    "answerPy": "Liǎng jiā fùmǔ yìxīn xiǎng cuōhe tāmen liǎ, shūbùzhī liǎng ge rén gēnběn hé bu lái.",
    "note": "Ôn 殊不知 (顶石 Bài 10).",
    "pair": "殊不知"
   }
  ]
 },
 {
  "n": 33,
  "zh": "拓展",
  "py": "tuòzhǎn",
  "pos": "Động từ",
  "vn": "mở rộng, phát triển (thêm)",
  "hv": "thác triển",
  "em": "🌐",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 开拓，发展 — khai phá, phát triển thêm. Tiếng Việt: “mở rộng, phát triển, khai phá”. 拓 đọc tuò (không đọc tà như trong 拓片). Hay đi với: 拓展业务 (mở rộng nghiệp vụ), 拓展市场, 拓展空间, 拓展视野, 拓展思路, 拓展训练 (huấn luyện kỹ năng mềm / team building).",
   "So sánh: 扩大 = làm cho TO / NHIỀU hơn về quy mô (扩大规模, 扩大范围); 拓展 = mở MỚI ra hướng khác, lĩnh vực khác (拓展新业务, 拓展“新线下”); 开拓 = khai phá (开拓市场, 开拓者); 展开 = triển khai (hoạt động) / mở ra. Văn viết, kinh tế – giáo dục."
  ],
  "usage": "Hay gặp: 拓展业务, 拓展市场, 拓展视野, 拓展空间, 拓展思路, 拓展训练.",
  "collo": [
   "拓展业务",
   "拓展市场",
   "拓展视野",
   "拓展思路"
  ],
  "ex_zh": "与此同时，闲鱼还将拓展“新线下”。",
  "ex_py": "Yǔ cǐ tóngshí, Xiányú hái jiāng tuòzhǎn “xīn xiànxià”.",
  "ex_vn": "Cùng lúc đó, Xianyu còn sẽ mở rộng mảng “ngoại tuyến kiểu mới”.",
  "exList": [
   {
    "zh": "与此同时，闲鱼还将拓展“新线下”。",
    "py": "Yǔ cǐ tóngshí, Xiányú hái jiāng tuòzhǎn “xīn xiànxià”.",
    "vn": "Cùng lúc đó, Xianyu còn sẽ mở rộng mảng “ngoại tuyến kiểu mới”."
   },
   {
    "zh": "公司今年计划把业务拓展到东南亚市场。",
    "py": "Gōngsī jīnnián jìhuà bǎ yèwù tuòzhǎn dào Dōngnányà shìchǎng.",
    "vn": "Năm nay công ty định mở rộng hoạt động sang thị trường Đông Nam Á."
   },
   {
    "zh": "多读不同领域的书，可以帮我们拓展思路。",
    "py": "Duō dú bùtóng lǐngyù de shū, kěyǐ bāng wǒmen tuòzhǎn sīlù.",
    "vn": "Đọc nhiều sách thuộc các lĩnh vực khác nhau có thể giúp ta mở rộng hướng suy nghĩ."
   }
  ],
  "colloFull": [
   {
    "zh": "拓展业务",
    "py": "tuòzhǎn yèwù",
    "vn": "mở rộng nghiệp vụ"
   },
   {
    "zh": "拓展市场",
    "py": "tuòzhǎn shìchǎng",
    "vn": "mở rộng thị trường"
   },
   {
    "zh": "拓展视野",
    "py": "tuòzhǎn shìyě",
    "vn": "mở rộng tầm nhìn"
   },
   {
    "zh": "拓展思路",
    "py": "tuòzhǎn sīlù",
    "vn": "mở rộng hướng suy nghĩ"
   },
   {
    "zh": "拓展训练",
    "py": "tuòzhǎn xùnliàn",
    "vn": "huấn luyện kỹ năng (team building)"
   }
  ],
  "patterns": [
   {
    "s": "把 + 业务 / 市场 + 拓展到 + nơi",
    "m": "mở rộng nghiệp vụ / thị trường tới …"
   },
   {
    "s": "拓展 + 视野 / 思路 / 空间",
    "m": "mở rộng tầm nhìn / suy nghĩ / không gian"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Công ty này đang dốc sức mở rộng thị trường nông thôn, hy vọng đem đồ cũ chất lượng tốt tới tay nhiều gia đình hơn.",
    "answer": "这家公司正致力于拓展农村市场，希望把优质的二手物品送到更多家庭。",
    "answerPy": "Zhè jiā gōngsī zhèng zhìlì yú tuòzhǎn nóngcūn shìchǎng, xīwàng bǎ yōuzhì de èrshǒu wùpǐn sòngdào gèng duō jiātíng.",
    "note": "Ôn 致力于 (顶石 Bài 5).",
    "pair": "致力于"
   },
   {
    "promptLang": "vi",
    "prompt": "Sau khi làm xong nghiệp vụ trực tuyến, công ty lại mở rộng sang cửa hàng ngoại tuyến.",
    "answer": "做好线上业务之后，公司又把业务拓展到了线下门店。",
    "answerPy": "Zuòhǎo xiànshàng yèwù zhīhòu, gōngsī yòu bǎ yèwù tuòzhǎn dào le xiànxià mén diàn.",
    "note": "把……拓展到…….",
    "pair": "拓展"
   }
  ]
 },
 {
  "n": 34,
  "zh": "触",
  "py": "chù",
  "pos": "Động từ",
  "vn": "chạm, sờ; tiếp xúc",
  "hv": "xúc",
  "em": "👆",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 接触；轻轻地碰 — tiếp xúc; chạm nhẹ. Tiếng Việt: “chạm, sờ, đụng”. Hán Việt “xúc” (xúc giác 触觉, tiếp xúc 接触, cảm xúc 感触).",
   "Đứng một mình là văn viết; khẩu ngữ hay dùng 碰 / 摸. Trong bài: 可感可触 — sờ được, cảm được (đối với giao dịch trực tiếp). Cụm thường gặp: 触手可及 (trong tầm tay), 一触即发 (chạm là nổ — căng thẳng), 触屏 (màn hình cảm ứng), 触动 (chạm đến lòng, lay động), 触犯法律 (phạm luật)."
  ],
  "usage": "Hay gặp: 可感可触, 触手可及, 触屏, 一触即发, 触动, 触犯. Đơn âm tiết — văn viết. (từ mở rộng *)",
  "collo": [
   "可感可触",
   "触手可及",
   "触屏手机",
   "一触即发"
  ],
  "ex_zh": "比起线上交易，线下交易最大的特征是可感可触、就近直接。",
  "ex_py": "Bǐqǐ xiànshàng jiāoyì, xiànxià jiāoyì zuìdà de tèzhēng shì kěgǎn-kěchù, jiùjìn zhíjiē.",
  "ex_vn": "So với giao dịch trực tuyến, đặc điểm lớn nhất của giao dịch trực tiếp là sờ tận tay, thấy tận mắt, gần gũi và trực tiếp.",
  "exList": [
   {
    "zh": "比起线上交易，线下交易最大的特征是可感可触、就近直接。",
    "py": "Bǐqǐ xiànshàng jiāoyì, xiànxià jiāoyì zuìdà de tèzhēng shì kěgǎn-kěchù, jiùjìn zhíjiē.",
    "vn": "So với giao dịch trực tuyến, đặc điểm lớn nhất của giao dịch trực tiếp là sờ tận tay, thấy tận mắt, gần gũi và trực tiếp."
   },
   {
    "zh": "这种植物很敏感，手指轻轻一触，叶子就合上了。",
    "py": "Zhè zhǒng zhíwù hěn mǐngǎn, shǒuzhǐ qīngqīng yí chù, yèzi jiù hé shàng le.",
    "vn": "Loài cây này rất nhạy, ngón tay chạm nhẹ một cái là lá khép lại."
   },
   {
    "zh": "有了网络，世界各地的信息似乎都触手可及。",
    "py": "Yǒu le wǎngluò, shìjiè gèdì de xìnxī sìhū dōu chùshǒu-kějí.",
    "vn": "Có mạng internet, thông tin khắp thế giới dường như đều nằm trong tầm tay."
   }
  ],
  "colloFull": [
   {
    "zh": "可感可触",
    "py": "kěgǎn-kěchù",
    "vn": "cảm được, chạm được"
   },
   {
    "zh": "触手可及",
    "py": "chùshǒu-kějí",
    "vn": "trong tầm tay"
   },
   {
    "zh": "触屏手机",
    "py": "chùpíng shǒujī",
    "vn": "điện thoại cảm ứng"
   },
   {
    "zh": "一触即发",
    "py": "yíchù-jífā",
    "vn": "chạm là bùng nổ"
   },
   {
    "zh": "轻轻一触",
    "py": "qīngqīng yí chù",
    "vn": "chạm nhẹ một cái"
   }
  ],
  "patterns": [
   {
    "s": "轻轻一触，……就……",
    "m": "chạm nhẹ một cái là …"
   },
   {
    "s": "触手可及",
    "m": "trong tầm tay"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mua đồ cũ, thứ người ta lo nhất là không sờ được hàng thật, vì vậy giao dịch trực tiếp càng đáng tin.",
    "answer": "买二手货，人们最担心的是摸不到实物，所以可感可触的线下交易更让人放心。",
    "answerPy": "Mǎi èrshǒuhuò, rénmen zuì dānxīn de shì mō bu dào shíwù, suǒyǐ kěgǎn-kěchù de xiànxià jiāoyì gèng ràng rén fàngxīn.",
    "note": "可感可触 — cụm của bài khoá.",
    "pair": "可感可触"
   },
   {
    "promptLang": "vi",
    "prompt": "Màn hình cảm ứng chạm nhẹ là phản hồi, người già dùng cũng chẳng khó gì.",
    "answer": "触屏手机轻轻一触就有反应，老人用起来也不难。",
    "answerPy": "Chùpíng shǒujī qīngqīng yí chù jiù yǒu fǎnyìng, lǎorén yòng qǐlai yě bù nán.",
    "note": "Ôn 一……就…… (từ nối trong 学以致用 đơn vị 7).",
    "pair": "触"
   }
  ]
 },
 {
  "n": 35,
  "zh": "履约",
  "py": "lǚyuē",
  "pos": "Động từ",
  "vn": "thực hiện hợp đồng / cam kết",
  "hv": "lý ước",
  "em": "📝",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 实践约定的事；践约 — làm đúng điều đã hẹn, đã cam kết. Tiếng Việt: “thực hiện (hợp đồng), giữ đúng cam kết”. 履 = thực hiện (履行); 约 = điều ước, hợp đồng.",
   "Thuật ngữ pháp lý – kinh tế: 按时履约 (thực hiện đúng hạn), 履约能力 (năng lực thực hiện hợp đồng), 履约保证金 (tiền bảo đảm thực hiện hợp đồng), 拒不履约 (từ chối thực hiện). Trái nghĩa: 违约 (vi phạm hợp đồng). Trong bài: 促进交易顺利履约 — giúp giao dịch được thực hiện suôn sẻ đúng như thoả thuận. Hán Việt “lý ước” không dùng."
  ],
  "usage": "Hay gặp: 顺利履约, 按时履约, 履约能力, 履约保证金, 拒不履约 (↔ 违约). (từ mở rộng *)",
  "collo": [
   "顺利履约",
   "按时履约",
   "履约能力",
   "拒不履约"
  ],
  "ex_zh": "做好线下这个信任场，可以促进交易顺利履约。",
  "ex_py": "Zuòhǎo xiànxià zhège xìnrènchǎng, kěyǐ cùjìn jiāoyì shùnlì lǚyuē.",
  "ex_vn": "Làm tốt “sân chơi niềm tin” trực tiếp này có thể giúp giao dịch được thực hiện suôn sẻ đúng cam kết.",
  "exList": [
   {
    "zh": "做好线下这个信任场，可以促进交易顺利履约。",
    "py": "Zuòhǎo xiànxià zhège xìnrènchǎng, kěyǐ cùjìn jiāoyì shùnlì lǚyuē.",
    "vn": "Làm tốt “sân chơi niềm tin” trực tiếp này có thể giúp giao dịch được thực hiện suôn sẻ đúng cam kết."
   },
   {
    "zh": "对方迟迟不履约，公司只好把他们告上了法庭。",
    "py": "Duìfāng chíchí bù lǚyuē, gōngsī zhǐhǎo bǎ tāmen gàoshàng le fǎtíng.",
    "vn": "Đối tác mãi không thực hiện hợp đồng, công ty đành kiện họ ra toà."
   },
   {
    "zh": "选择合作伙伴时，首先要看对方有没有履约能力。",
    "py": "Xuǎnzé hézuò huǒbàn shí, shǒuxiān yào kàn duìfāng yǒu méiyǒu lǚyuē nénglì.",
    "vn": "Khi chọn đối tác, trước hết phải xem họ có năng lực thực hiện hợp đồng hay không."
   }
  ],
  "colloFull": [
   {
    "zh": "顺利履约",
    "py": "shùnlì lǚyuē",
    "vn": "thực hiện suôn sẻ"
   },
   {
    "zh": "按时履约",
    "py": "ànshí lǚyuē",
    "vn": "thực hiện đúng hạn"
   },
   {
    "zh": "履约能力",
    "py": "lǚyuē nénglì",
    "vn": "năng lực thực hiện hợp đồng"
   },
   {
    "zh": "拒不履约",
    "py": "jùbù lǚyuē",
    "vn": "không chịu thực hiện"
   },
   {
    "zh": "履约保证金",
    "py": "lǚyuē bǎozhèngjīn",
    "vn": "tiền bảo đảm thực hiện hợp đồng"
   }
  ],
  "patterns": [
   {
    "s": "按时 / 顺利 + 履约",
    "m": "thực hiện đúng hạn / suôn sẻ"
   },
   {
    "s": "拒不履约 ↔ 违约",
    "m": "không chịu thực hiện ↔ vi phạm hợp đồng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người bán nếu không thực hiện đúng cam kết thì sàn sẽ trả tiền lại cho người mua.",
    "answer": "卖家如果不按约定履约，平台就会把钱退给买家。",
    "answerPy": "Màijiā rúguǒ bú àn yuēdìng lǚyuē, píngtái jiù huì bǎ qián tuì gěi mǎijiā.",
    "note": "按约定 + 履约.",
    "pair": "履约"
   },
   {
    "promptLang": "vi",
    "prompt": "Doanh nghiệp đã kiếm được tiền mà vẫn cố tình không thực hiện hợp đồng, đúng là không thể tưởng tượng nổi.",
    "answer": "企业赚了钱还故意不履约，实在令人匪夷所思。",
    "answerPy": "Qǐyè zhuàn le qián hái gùyì bù lǚyuē, shízai lìng rén fěiyí-suǒsī.",
    "note": "Ôn 匪夷所思 (顶石 Bài 16).",
    "pair": "匪夷所思"
   }
  ]
 },
 {
  "n": 36,
  "zh": "缔造",
  "py": "dìzào",
  "pos": "Động từ",
  "vn": "sáng lập, kiến tạo, gây dựng",
  "hv": "đế tạo",
  "em": "🏗️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 创建 — sáng lập, xây dựng nên. 词语搭配 của sách: 缔造者 (người sáng lập, người khai sinh), 缔造传奇 (làm nên huyền thoại), 缔造国家, 缔造伟业 (gây dựng sự nghiệp lớn). Tiếng Việt: “kiến tạo, sáng lập, gây dựng, làm nên”.",
   "Văn viết, trang trọng, đối tượng thường LỚN LAO (国家, 伟业, 传奇, 和平, 历史) hoặc trừu tượng (缔造信任空间 — kiến tạo không gian của niềm tin, trong bài). Khác 创造 (sáng tạo, làm ra cái mới — dùng rộng: 创造机会), 建造 (xây công trình cụ thể), 制造 (chế tạo / gây ra). Hán Việt “đế tạo” không dùng."
  ],
  "usage": "Hay gặp: 缔造者, 缔造传奇, 缔造伟业, 缔造和平, 缔造信任. Văn viết trang trọng. (từ mở rộng *)",
  "collo": [
   "缔造者",
   "缔造传奇",
   "缔造伟业",
   "缔造国家"
  ],
  "ex_zh": "缔造信任空间是多方面的。除了物品真实性、物品质量、安全风险，还涉及个人隐私等问题。",
  "ex_py": "Dìzào xìnrèn kōngjiān shì duō fāngmiàn de. Chúle wùpǐn zhēnshíxìng, wùpǐn zhìliàng, ānquán fēngxiǎn, hái shèjí gèrén yǐnsī děng wèntí.",
  "ex_vn": "Kiến tạo một không gian của niềm tin là việc có nhiều mặt. Ngoài tính xác thực, chất lượng món đồ, rủi ro an toàn, còn liên quan đến những vấn đề như quyền riêng tư cá nhân.",
  "exList": [
   {
    "zh": "缔造信任空间是多方面的。除了物品真实性、物品质量、安全风险，还涉及个人隐私等问题。",
    "py": "Dìzào xìnrèn kōngjiān shì duō fāngmiàn de. Chúle wùpǐn zhēnshíxìng, wùpǐn zhìliàng, ānquán fēngxiǎn, hái shèjí gèrén yǐnsī děng wèntí.",
    "vn": "Kiến tạo một không gian của niềm tin là việc có nhiều mặt. Ngoài tính xác thực, chất lượng món đồ, rủi ro an toàn, còn liên quan đến những vấn đề như quyền riêng tư cá nhân."
   },
   {
    "zh": "经过不懈的努力，中国乒乓球队缔造了一个又一个的传奇。",
    "py": "Jīngguò búxiè de nǔlì, Zhōngguó pīngpāngqiú duì dìzào le yí ge yòu yí ge de chuánqí.",
    "vn": "Qua nỗ lực không ngừng, đội bóng bàn Trung Quốc đã làm nên hết huyền thoại này đến huyền thoại khác."
   },
   {
    "zh": "历史是人民缔造的。",
    "py": "Lìshǐ shì rénmín dìzào de.",
    "vn": "Lịch sử là do nhân dân làm nên."
   }
  ],
  "colloFull": [
   {
    "zh": "缔造者",
    "py": "dìzàozhě",
    "vn": "người sáng lập, người khai sinh"
   },
   {
    "zh": "缔造传奇",
    "py": "dìzào chuánqí",
    "vn": "làm nên huyền thoại"
   },
   {
    "zh": "缔造伟业",
    "py": "dìzào wěiyè",
    "vn": "gây dựng sự nghiệp lớn"
   },
   {
    "zh": "缔造国家",
    "py": "dìzào guójiā",
    "vn": "sáng lập quốc gia"
   },
   {
    "zh": "缔造信任空间",
    "py": "dìzào xìnrèn kōngjiān",
    "vn": "kiến tạo không gian niềm tin"
   }
  ],
  "patterns": [
   {
    "s": "缔造 + 传奇 / 伟业 / 和平",
    "m": "làm nên huyền thoại / sự nghiệp lớn / hoà bình"
   },
   {
    "s": "N + 的缔造者",
    "m": "người sáng lập / khai sinh ra N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Một nền tảng muốn kiến tạo không gian niềm tin thì phải bắt đầu từ việc bảo vệ quyền riêng tư của người dùng.",
    "answer": "一个平台要缔造信任空间，就要从保护用户隐私入手。",
    "answerPy": "Yí ge píngtái yào dìzào xìnrèn kōngjiān, jiù yào cóng bǎohù yònghù yǐnsī rùshǒu.",
    "note": "Ôn 从……入手 (顶石 Bài 9).",
    "pair": "从……入手"
   },
   {
    "promptLang": "vi",
    "prompt": "Người khai sinh ra thương hiệu này tuổi còn rất trẻ, nhưng đã làm nên một huyền thoại kinh doanh.",
    "answer": "这个品牌的缔造者年纪很轻，却缔造了一个商业传奇。",
    "answerPy": "Zhège pǐnpái de dìzàozhě niánjì hěn qīng, què dìzào le yí ge shāngyè chuánqí.",
    "note": "缔造者 + 缔造传奇 (hai cụm 词语搭配 của sách).",
    "pair": "缔造者"
   }
  ]
 },
 {
  "n": 37,
  "zh": "专项",
  "py": "zhuānxiàng",
  "pos": "Danh từ",
  "vn": "chuyên đề, chuyên mục, chuyên biệt",
  "hv": "chuyên hạng",
  "em": "📌",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 特定的某个项目 — một hạng mục cụ thể, riêng biệt. Tiếng Việt: “chuyên đề, chuyên biệt, (khoản) riêng”. Thường làm ĐỊNH NGỮ trước danh từ: 专项治理行动 (chiến dịch chấn chỉnh chuyên đề), 专项资金 (quỹ chuyên dụng), 专项检查, 专项训练, 专项整治.",
   "Từ của văn bản hành chính – báo chí Trung Quốc. Tiếng Việt hành chính có cách nói tương ứng: “kiểm tra chuyên đề”, “quỹ chuyên dụng”, “đợt cao điểm xử lý …”. Hán Việt “chuyên hạng” không dùng."
  ],
  "usage": "Hay gặp: 专项治理, 专项行动, 专项资金, 专项检查, 专项训练. (từ mở rộng *)",
  "collo": [
   "专项治理行动",
   "专项资金",
   "专项检查",
   "专项训练"
  ],
  "ex_zh": "今年，闲鱼展开了专项治理行动，看来是铁了心要治理平台问题。",
  "ex_py": "Jīnnián, Xiányú zhǎnkāi le zhuānxiàng zhìlǐ xíngdòng, kànlái shì tiěle xīn yào zhìlǐ píngtái wèntí.",
  "ex_vn": "Năm nay, Xianyu triển khai chiến dịch chấn chỉnh chuyên đề, xem ra đã quyết tâm sắt đá xử lý vấn đề của nền tảng.",
  "exList": [
   {
    "zh": "今年，闲鱼展开了专项治理行动，看来是铁了心要治理平台问题。",
    "py": "Jīnnián, Xiányú zhǎnkāi le zhuānxiàng zhìlǐ xíngdòng, kànlái shì tiěle xīn yào zhìlǐ píngtái wèntí.",
    "vn": "Năm nay, Xianyu triển khai chiến dịch chấn chỉnh chuyên đề, xem ra đã quyết tâm sắt đá xử lý vấn đề của nền tảng."
   },
   {
    "zh": "政府拿出一笔专项资金，用来修缮农村的老房子。",
    "py": "Zhèngfǔ náchū yì bǐ zhuānxiàng zījīn, yònglái xiūshàn nóngcūn de lǎo fángzi.",
    "vn": "Chính quyền bỏ ra một khoản quỹ chuyên dụng để tu sửa nhà cổ ở nông thôn."
   },
   {
    "zh": "考试前，老师给我们安排了一周的听力专项训练。",
    "py": "Kǎoshì qián, lǎoshī gěi wǒmen ānpái le yì zhōu de tīnglì zhuānxiàng xùnliàn.",
    "vn": "Trước kỳ thi, thầy sắp xếp cho chúng tôi một tuần luyện nghe chuyên biệt."
   }
  ],
  "colloFull": [
   {
    "zh": "专项治理行动",
    "py": "zhuānxiàng zhìlǐ xíngdòng",
    "vn": "chiến dịch chấn chỉnh chuyên đề"
   },
   {
    "zh": "专项资金",
    "py": "zhuānxiàng zījīn",
    "vn": "quỹ chuyên dụng"
   },
   {
    "zh": "专项检查",
    "py": "zhuānxiàng jiǎnchá",
    "vn": "kiểm tra chuyên đề"
   },
   {
    "zh": "专项训练",
    "py": "zhuānxiàng xùnliàn",
    "vn": "huấn luyện chuyên biệt"
   },
   {
    "zh": "专项整治",
    "py": "zhuānxiàng zhěngzhì",
    "vn": "đợt chấn chỉnh chuyên đề"
   }
  ],
  "patterns": [
   {
    "s": "专项 + 治理 / 资金 / 检查 / 训练",
    "m": "chấn chỉnh / quỹ / kiểm tra / huấn luyện chuyên đề"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mỗi khi có đợt kiểm tra chuyên đề, mấy cửa hàng này lại đóng cửa mấy hôm, đúng là chữa ngọn không chữa gốc.",
    "answer": "每次专项检查，这几家店就关门几天，真是治标不治本。",
    "answerPy": "Měi cì zhuānxiàng jiǎnchá, zhè jǐ jiā diàn jiù guānmén jǐ tiān, zhēnshì zhìbiāo bú zhìběn.",
    "note": "Ôn 治标不治本 (顶石 Bài 3).",
    "pair": "治标不治本"
   },
   {
    "promptLang": "vi",
    "prompt": "Khoản quỹ chuyên dụng này chỉ được dùng để thu hồi rác điện tử, tuyệt đối không được dùng vào việc khác.",
    "answer": "这笔专项资金只能用于回收电子垃圾，切勿挪作他用。",
    "answerPy": "Zhè bǐ zhuānxiàng zījīn zhǐnéng yòngyú huíshōu diànzǐ lājī, qièwù nuó zuò tā yòng.",
    "note": "Ôn 切勿 (顶石 Bài 10).",
    "pair": "切勿"
   }
  ]
 },
 {
  "n": 38,
  "zh": "坍塌",
  "py": "tāntā",
  "pos": "Động từ",
  "vn": "sụp đổ, đổ sập",
  "hv": "than tháp",
  "em": "🏚️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 崩坏倒塌 — vỡ nát đổ sập. Tiếng Việt: “sập, đổ sập, sụp đổ”. Nghĩa đen: 房屋坍塌, 桥梁坍塌, 隧道坍塌. Cả hai chữ đều thanh 1: tāntā.",
   "Nghĩa bóng (trong bài): 信任坍塌 — niềm tin sụp đổ; còn 信仰坍塌, 形象坍塌 (hình ảnh sụp đổ). Gần nghĩa: 倒塌 (đổ — thiên về công trình), 崩塌 (lở, sạt: 山体崩塌), 垮 (khẩu ngữ). Văn viết; tin tức tai nạn hay dùng."
  ],
  "usage": "Hay gặp: 房屋坍塌, 桥梁坍塌, 发生坍塌, 信任坍塌, 形象坍塌. (từ mở rộng *)",
  "collo": [
   "房屋坍塌",
   "发生坍塌",
   "信任坍塌",
   "桥梁坍塌"
  ],
  "ex_zh": "说白了也是要防止交易中的信任坍塌。",
  "ex_py": "Shuōbái le yě shì yào fángzhǐ jiāoyì zhōng de xìnrèn tāntā.",
  "ex_vn": "Nói trắng ra cũng là để ngăn niềm tin trong giao dịch sụp đổ.",
  "exList": [
   {
    "zh": "说白了也是要防止交易中的信任坍塌。",
    "py": "Shuōbái le yě shì yào fángzhǐ jiāoyì zhōng de xìnrèn tāntā.",
    "vn": "Nói trắng ra cũng là để ngăn niềm tin trong giao dịch sụp đổ."
   },
   {
    "zh": "连续下了几天大雨，村里有几间老房子坍塌了。",
    "py": "Liánxù xià le jǐ tiān dàyǔ, cūnli yǒu jǐ jiān lǎo fángzi tāntā le.",
    "vn": "Mưa lớn mấy ngày liền, trong làng có mấy căn nhà cũ bị đổ sập."
   },
   {
    "zh": "一次造假被曝光，这个品牌多年建立的形象就坍塌了。",
    "py": "Yí cì zàojiǎ bèi bàoguāng, zhège pǐnpái duō nián jiànlì de xíngxiàng jiù tāntā le.",
    "vn": "Một lần làm giả bị phanh phui, hình ảnh thương hiệu này gây dựng bao năm đã sụp đổ."
   }
  ],
  "colloFull": [
   {
    "zh": "房屋坍塌",
    "py": "fángwū tāntā",
    "vn": "nhà đổ sập"
   },
   {
    "zh": "发生坍塌",
    "py": "fāshēng tāntā",
    "vn": "xảy ra sập đổ"
   },
   {
    "zh": "信任坍塌",
    "py": "xìnrèn tāntā",
    "vn": "niềm tin sụp đổ"
   },
   {
    "zh": "桥梁坍塌",
    "py": "qiáoliáng tāntā",
    "vn": "cầu sập"
   },
   {
    "zh": "形象坍塌",
    "py": "xíngxiàng tāntā",
    "vn": "hình ảnh sụp đổ"
   }
  ],
  "patterns": [
   {
    "s": "N（房屋 / 桥梁）+ 坍塌",
    "m": "nhà / cầu đổ sập"
   },
   {
    "s": "信任 / 形象 + 坍塌",
    "m": "niềm tin / hình ảnh sụp đổ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Niềm tin một khi sụp đổ thì muốn gây dựng lại nói dễ hơn làm.",
    "answer": "信任一旦坍塌，想要重新建立谈何容易。",
    "answerPy": "Xìnrèn yídàn tāntā, xiǎngyào chóngxīn jiànlì tánhé róngyì.",
    "note": "Ôn 谈何容易 (顶石 Bài 9).",
    "pair": "谈何容易"
   },
   {
    "promptLang": "vi",
    "prompt": "Hiện trường nơi cầu sập có hàng trăm người tham gia cứu hộ, cảnh tượng không khỏi khiến người ta xót xa.",
    "answer": "桥梁坍塌的现场有数百人参与救援，场面不免令人心痛。",
    "answerPy": "Qiáoliáng tāntā de xiànchǎng yǒu shù bǎi rén cānyù jiùyuán, chǎngmiàn bùmiǎn lìng rén xīntòng.",
    "note": "Ôn 不免令人 (顶石 Bài 14).",
    "pair": "不免令人"
   }
  ]
 },
 {
  "n": 39,
  "zh": "追溯",
  "py": "zhuīsù",
  "pos": "Động từ",
  "vn": "truy nguyên, truy xuất nguồn gốc, ngược về",
  "hv": "truy tố",
  "em": "🔍",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 探索事物的由来 — tìm hiểu nguồn gốc của sự vật. Tiếng Việt: “truy nguyên, truy xuất (nguồn gốc), ngược dòng về”. 溯 = ngược dòng (溯源 — tìm nguồn).",
   "BẪY Hán Việt: “truy tố” trong tiếng Việt là đưa ra toà xét xử (= 起诉)! 追溯 KHÔNG liên quan pháp đình. Mẫu: 追溯到 + thời điểm (可以追溯到唐朝 — có thể ngược về đời Đường), 追溯源头 / 追溯原因. Trong bài: 物品可追溯性 = khả năng truy xuất nguồn gốc của món đồ (traceability) — thuật ngữ quản lý chất lượng, thực phẩm: 食品可追溯系统."
  ],
  "usage": "Hay gặp: 追溯到……, 追溯源头, 追溯历史, 可追溯性, 追溯系统.",
  "collo": [
   "追溯到唐朝",
   "追溯源头",
   "可追溯性",
   "追溯系统"
  ],
  "ex_zh": "随着大数据、人工智能等技术手段的落地，物品可追溯性将大大提升，做到有案可稽。",
  "ex_py": "Suízhe dàshùjù, réngōng zhìnéng děng jìshù shǒuduàn de luòdì, wùpǐn kězhuīsùxìng jiāng dàdà tíshēng, zuòdào yǒu'àn-kějī.",
  "ex_vn": "Cùng với việc dữ liệu lớn, trí tuệ nhân tạo được ứng dụng, khả năng truy xuất nguồn gốc món đồ sẽ tăng lên rất nhiều, mọi thứ đều có hồ sơ để tra.",
  "exList": [
   {
    "zh": "随着大数据、人工智能等技术手段的落地，物品可追溯性将大大提升，做到有案可稽。",
    "py": "Suízhe dàshùjù, réngōng zhìnéng děng jìshù shǒuduàn de luòdì, wùpǐn kězhuīsùxìng jiāng dàdà tíshēng, zuòdào yǒu'àn-kějī.",
    "vn": "Cùng với việc dữ liệu lớn, trí tuệ nhân tạo được ứng dụng, khả năng truy xuất nguồn gốc món đồ sẽ tăng lên rất nhiều, mọi thứ đều có hồ sơ để tra."
   },
   {
    "zh": "这个节日的历史可以追溯到两千多年前。",
    "py": "Zhège jiérì de lìshǐ kěyǐ zhuīsù dào liǎngqiān duō nián qián.",
    "vn": "Lịch sử của ngày lễ này có thể ngược về hơn hai nghìn năm trước."
   },
   {
    "zh": "扫一下包装上的二维码，就能追溯这块肉的来源。",
    "py": "Sǎo yíxià bāozhuāng shàng de èrwéimǎ, jiù néng zhuīsù zhè kuài ròu de láiyuán.",
    "vn": "Quét mã QR trên bao bì là truy xuất được nguồn gốc miếng thịt này."
   }
  ],
  "colloFull": [
   {
    "zh": "追溯到唐朝",
    "py": "zhuīsù dào Tángcháo",
    "vn": "ngược về thời Đường"
   },
   {
    "zh": "追溯源头",
    "py": "zhuīsù yuántóu",
    "vn": "truy tận gốc"
   },
   {
    "zh": "可追溯性",
    "py": "kězhuīsùxìng",
    "vn": "khả năng truy xuất nguồn gốc"
   },
   {
    "zh": "追溯系统",
    "py": "zhuīsù xìtǒng",
    "vn": "hệ thống truy xuất"
   },
   {
    "zh": "追溯原因",
    "py": "zhuīsù yuányīn",
    "vn": "truy nguyên nguyên nhân"
   }
  ],
  "patterns": [
   {
    "s": "（可以）追溯到 + thời điểm",
    "m": "có thể ngược về …"
   },
   {
    "s": "追溯 + 源头 / 来源 / 原因",
    "m": "truy xuất nguồn gốc / nguyên nhân"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nếu mỗi món đồ cũ đều truy xuất được nguồn gốc, người mua sẽ yên tâm hơn nhiều.",
    "answer": "如果每件二手物品都能追溯来源，买家就会放心得多。",
    "answerPy": "Rúguǒ měi jiàn èrshǒu wùpǐn dōu néng zhuīsù láiyuán, mǎijiā jiù huì fàngxīn de duō.",
    "note": "追溯来源 = truy xuất nguồn gốc.",
    "pair": "追溯"
   },
   {
    "promptLang": "vi",
    "prompt": "Truy tận gốc, sở dĩ có chuyện hàng giả là vì người bán không phải chịu chút trách nhiệm nào.",
    "answer": "追溯源头，假货之所以出现，是因为卖家不用承担任何责任。",
    "answerPy": "Zhuīsù yuántóu, jiǎhuò zhīsuǒyǐ chūxiàn, shì yīnwèi màijiā búyòng chéngdān rènhé zérèn.",
    "note": "Ôn 之所以……，是因为…… (顶石 Bài 14).",
    "pair": "之所以……是因为"
   }
  ]
 },
 {
  "n": 40,
  "zh": "一连",
  "py": "yīlián",
  "pos": "Phó từ",
  "vn": "liền, liên tiếp, một mạch",
  "hv": "nhất liên",
  "em": "🔗",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 表示动作连续不断或情况连续发生，强调数量多或时间长 — chỉ động tác liên tục không ngừng hoặc tình huống xảy ra liên tiếp, nhấn mạnh SỐ LƯỢNG nhiều hoặc THỜI GIAN dài. Tiếng Việt: “liền, liên tiếp, một mạch, liền một lèo”. Đây là điểm ngữ pháp 6 của bài.",
   "Mẫu: 一连 + V + 了 + số lượng (一连出台了多项政策, 一连下了十几天的雨), hoặc 一连 + số lượng + 都 / V (一连三天都失眠). Đọc biến điệu: 一 đứng trước thanh 2 (lián) → yì: yìlián (sách ghi dạng gốc yīlián)."
  ],
  "usage": "Mẫu: 一连 + V了 + số lượng / 一连 + số lượng + (都) + V. Phải có SỐ LƯỢNG đi kèm.",
  "collo": [
   "一连几天",
   "一连三次",
   "一连下了十天雨",
   "一连出台"
  ],
  "ex_zh": "这几年来，国内循环经济发展，一连出台了多项政策措施。",
  "ex_py": "Zhè jǐ nián lái, guónèi xúnhuán jīngjì fāzhǎn, yìlián chūtái le duō xiàng zhèngcè cuòshī.",
  "ex_vn": "Mấy năm nay, để phát triển kinh tế tuần hoàn, trong nước đã liên tiếp ban hành nhiều chính sách, biện pháp.",
  "exList": [
   {
    "zh": "这几年来，国内循环经济发展，一连出台了多项政策措施。",
    "py": "Zhè jǐ nián lái, guónèi xúnhuán jīngjì fāzhǎn, yìlián chūtái le duō xiàng zhèngcè cuòshī.",
    "vn": "Mấy năm nay, để phát triển kinh tế tuần hoàn, trong nước đã liên tiếp ban hành nhiều chính sách, biện pháp."
   },
   {
    "zh": "为了赶这个项目，他一连加了两个星期的班。",
    "py": "Wèile gǎn zhège xiàngmù, tā yìlián jiā le liǎng ge xīngqī de bān.",
    "vn": "Để kịp dự án này, anh ấy tăng ca liền hai tuần."
   },
   {
    "zh": "那位作家一连写了三部小说，都很受读者欢迎。",
    "py": "Nà wèi zuòjiā yìlián xiě le sān bù xiǎoshuō, dōu hěn shòu dúzhě huānyíng.",
    "vn": "Nhà văn đó viết liền ba cuốn tiểu thuyết, cuốn nào cũng được độc giả đón nhận."
   }
  ],
  "colloFull": [
   {
    "zh": "一连几天",
    "py": "yìlián jǐ tiān",
    "vn": "liền mấy ngày"
   },
   {
    "zh": "一连三次",
    "py": "yìlián sān cì",
    "vn": "liên tiếp ba lần"
   },
   {
    "zh": "一连下了十天雨",
    "py": "yìlián xià le shí tiān yǔ",
    "vn": "mưa liền mười ngày"
   },
   {
    "zh": "一连出台",
    "py": "yìlián chūtái",
    "vn": "liên tiếp ban hành"
   },
   {
    "zh": "一连问了好几个问题",
    "py": "yìlián wèn le hǎojǐ ge wèntí",
    "vn": "hỏi một mạch mấy câu"
   }
  ],
  "patterns": [
   {
    "s": "一连 + V + 了 + số lượng",
    "m": "V liền / liên tiếp bao nhiêu"
   },
   {
    "s": "一连 + số lượng + 都 + V",
    "m": "liền bao nhiêu … đều …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cô ấy liên tiếp đăng mấy món đồ cũ lên mạng, chỉ trong một ngày đã bán sạch.",
    "answer": "她一连在网上挂了几件闲置物品，短短一天就都卖出去了。",
    "answerPy": "Tā yìlián zài wǎngshang guà le jǐ jiàn xiánzhì wùpǐn, duǎnduǎn yì tiān jiù dōu mài chuqu le.",
    "note": "Ôn 短短 (顶石 Bài 11).",
    "pair": "短短"
   },
   {
    "promptLang": "vi",
    "prompt": "Thành phố liên tiếp xảy ra mấy vụ tai nạn giao thông, việc cấp bách là phải tăng cường quản lý.",
    "answer": "市里一连发生了几起交通事故，当务之急是加强管理。",
    "answerPy": "Shì lǐ yìlián fāshēng le jǐ qǐ jiāotōng shìgù, dāngwùzhījí shì jiāqiáng guǎnlǐ.",
    "note": "Ôn 当务之急 (顶石 Bài 3) + lượng từ 起 (顶石 Bài 13).",
    "pair": "当务之急"
   }
  ]
 },
 {
  "n": 41,
  "zh": "普罗大众",
  "py": "pǔluódàzhòng",
  "pos": "Danh từ",
  "vn": "đông đảo người dân bình thường, quần chúng",
  "hv": "phổ la đại chúng",
  "em": "👥",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 普通民众 — dân chúng bình thường. Tiếng Việt: “người dân bình thường, đông đảo quần chúng, dân thường”.",
   "普罗 là phiên âm rút gọn của 普罗列塔利亚 (proletariat — giai cấp vô sản), nay mất màu chính trị, chỉ còn nghĩa “người bình dân”. Văn viết, báo chí, hơi trang trọng – bóng bẩy: 服务普罗大众, 聚焦普罗大众 (hướng tới đông đảo dân thường), 普罗大众的生活. Đồng nghĩa giản dị hơn: 普通老百姓, 平民百姓. Hán Việt “phổ la đại chúng” không dùng. (từ mở rộng *)"
  ],
  "usage": "Hay gặp: 普罗大众, 服务普罗大众, 聚焦普罗大众, 普罗大众的生活. (từ mở rộng *)",
  "collo": [
   "聚焦普罗大众",
   "服务普罗大众",
   "普罗大众的生活",
   "贴近普罗大众"
  ],
  "ex_zh": "它们的一个共同特点，是围绕衣食住行，聚焦普罗大众。",
  "ex_py": "Tāmen de yí ge gòngtóng tèdiǎn, shì wéirào yī-shí-zhù-xíng, jùjiāo pǔluó dàzhòng.",
  "ex_vn": "Điểm chung của chúng là xoay quanh chuyện ăn, mặc, ở, đi lại, hướng vào đông đảo người dân bình thường.",
  "exList": [
   {
    "zh": "它们的一个共同特点，是围绕衣食住行，聚焦普罗大众。",
    "py": "Tāmen de yí ge gòngtóng tèdiǎn, shì wéirào yī-shí-zhù-xíng, jùjiāo pǔluó dàzhòng.",
    "vn": "Điểm chung của chúng là xoay quanh chuyện ăn, mặc, ở, đi lại, hướng vào đông đảo người dân bình thường."
   },
   {
    "zh": "好的设计不该只为少数人服务，更要让普罗大众用得起。",
    "py": "Hǎo de shèjì bù gāi zhǐ wèi shǎoshù rén fúwù, gèng yào ràng pǔluó dàzhòng yòng de qǐ.",
    "vn": "Thiết kế tốt không nên chỉ phục vụ số ít, mà càng phải để người dân bình thường dùng được."
   },
   {
    "zh": "这部电视剧讲的都是普罗大众的日常生活，所以很受欢迎。",
    "py": "Zhè bù diànshìjù jiǎng de dōu shì pǔluó dàzhòng de rìcháng shēnghuó, suǒyǐ hěn shòu huānyíng.",
    "vn": "Bộ phim truyền hình này kể toàn chuyện đời thường của người dân bình thường, nên rất được ưa chuộng."
   }
  ],
  "colloFull": [
   {
    "zh": "聚焦普罗大众",
    "py": "jùjiāo pǔluó dàzhòng",
    "vn": "hướng vào người dân bình thường"
   },
   {
    "zh": "服务普罗大众",
    "py": "fúwù pǔluó dàzhòng",
    "vn": "phục vụ đông đảo dân chúng"
   },
   {
    "zh": "普罗大众的生活",
    "py": "pǔluó dàzhòng de shēnghuó",
    "vn": "cuộc sống dân thường"
   },
   {
    "zh": "贴近普罗大众",
    "py": "tiējìn pǔluó dàzhòng",
    "vn": "gần gũi với quần chúng"
   },
   {
    "zh": "普罗大众的声音",
    "py": "pǔluó dàzhòng de shēngyīn",
    "vn": "tiếng nói của dân thường"
   }
  ],
  "patterns": [
   {
    "s": "服务 / 聚焦 / 贴近 + 普罗大众",
    "m": "phục vụ / hướng vào / gần gũi với dân thường"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đồ cũ giá rẻ chất lượng tốt có thể giúp người dân bình thường có được cuộc sống tốt hơn.",
    "answer": "物美价廉的二手物品能让普罗大众过上更好的生活。",
    "answerPy": "Wùměijiàlián de èrshǒu wùpǐn néng ràng pǔluó dàzhòng guòshang gèng hǎo de shēnghuó.",
    "note": "物美价廉 (xem từ 廉价).",
    "pair": "普罗大众"
   },
   {
    "promptLang": "vi",
    "prompt": "Chính sách tốt hay không, nói trắng ra phải xem dân thường có được lợi hay không.",
    "answer": "政策好不好，说白了要看普罗大众能不能得到实惠。",
    "answerPy": "Zhèngcè hǎo bu hǎo, shuōbái le yào kàn pǔluó dàzhòng néng bu néng dédào shíhuì.",
    "note": "Ôn 说白了 (顶石 Bài 6).",
    "pair": "说白了"
   }
  ]
 },
 {
  "n": 42,
  "zh": "换算",
  "py": "huànsuàn",
  "pos": "Động từ",
  "vn": "quy đổi, đổi (đơn vị)",
  "hv": "hoán toán",
  "em": "🧮",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 把一种单位的数量折合成另一种单位的数量 — đổi số lượng của đơn vị này ra số lượng của đơn vị khác. Tiếng Việt: “quy đổi, đổi ra”.",
   "Mẫu: 把 A 换算成 B / A 换算成 B，……. Đối tượng: đơn vị đo lường, tiền tệ (按汇率换算成越南盾 — quy theo tỷ giá ra đồng Việt Nam), điểm số. Trong bài: 换算成蚂蚁森林能量，大约能解决16736亩荒漠化土地 — quy ra “năng lượng Rừng Kiến” (chú thích 3). Hán Việt “hoán toán” không dùng."
  ],
  "usage": "Hay gặp: 换算成……, 把……换算成……, 按……换算, 换算公式, 换算单位. (từ mở rộng *)",
  "collo": [
   "换算成人民币",
   "按汇率换算",
   "换算公式",
   "单位换算"
  ],
  "ex_zh": "换算成蚂蚁森林能量，大约能解决16736亩荒漠化土地。",
  "ex_py": "Huànsuàn chéng Mǎyǐ Sēnlín néngliàng, dàyuē néng jiějué 16736 mǔ huāngmòhuà tǔdì.",
  "ex_vn": "Quy ra năng lượng Rừng Kiến, có thể cải tạo khoảng 16.736 mẫu đất sa mạc hoá.",
  "exList": [
   {
    "zh": "换算成蚂蚁森林能量，大约能解决16736亩荒漠化土地。",
    "py": "Huànsuàn chéng Mǎyǐ Sēnlín néngliàng, dàyuē néng jiějué 16736 mǔ huāngmòhuà tǔdì.",
    "vn": "Quy ra năng lượng Rừng Kiến, có thể cải tạo khoảng 16.736 mẫu đất sa mạc hoá."
   },
   {
    "zh": "一百万越南盾按今天的汇率换算成人民币是多少？",
    "py": "Yìbǎi wàn Yuènán dùn àn jīntiān de huìlǜ huànsuàn chéng rénmínbì shì duōshao?",
    "vn": "Một triệu đồng theo tỷ giá hôm nay quy ra nhân dân tệ là bao nhiêu?"
   },
   {
    "zh": "一公里换算成米，就是一千米。",
    "py": "Yì gōnglǐ huànsuàn chéng mǐ, jiùshì yìqiān mǐ.",
    "vn": "Một ki-lô-mét đổi ra mét là một nghìn mét."
   }
  ],
  "colloFull": [
   {
    "zh": "换算成人民币",
    "py": "huànsuàn chéng rénmínbì",
    "vn": "quy ra nhân dân tệ"
   },
   {
    "zh": "按汇率换算",
    "py": "àn huìlǜ huànsuàn",
    "vn": "quy đổi theo tỷ giá"
   },
   {
    "zh": "换算公式",
    "py": "huànsuàn gōngshì",
    "vn": "công thức quy đổi"
   },
   {
    "zh": "单位换算",
    "py": "dānwèi huànsuàn",
    "vn": "quy đổi đơn vị"
   },
   {
    "zh": "换算下来",
    "py": "huànsuàn xiàlai",
    "vn": "quy ra thì …"
   }
  ],
  "patterns": [
   {
    "s": "把 A 换算成 B",
    "m": "đổi / quy A ra B"
   },
   {
    "s": "按 + 汇率 / 标准 + 换算",
    "m": "quy đổi theo tỷ giá / tiêu chuẩn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lương một tháng của anh ấy quy ra đồng Việt Nam thì không ít, có điều chi phí sinh hoạt ở đó cũng cao.",
    "answer": "他一个月的工资换算成越南盾可不少，话又说回来，那里的生活成本也高。",
    "answerPy": "Tā yí ge yuè de gōngzī huànsuàn chéng Yuènán dùn kě bùshǎo, huà yòu shuō huílai, nàli de shēnghuó chéngběn yě gāo.",
    "note": "Ôn 话又说回来 (顶石 Bài 2).",
    "pair": "话又说回来"
   },
   {
    "promptLang": "vi",
    "prompt": "Quy ra thì mỗi ngày chỉ tốn chưa đến mười tệ, chẳng đáng là bao.",
    "answer": "换算下来，每天才花不到十块钱，区区小钱而已。",
    "answerPy": "Huànsuàn xiàlai, měitiān cái huā bu dào shí kuài qián, qūqū xiǎoqián éryǐ.",
    "note": "Ôn 区区 (顶石 Bài 8) + 而已 (顶石 Bài 16).",
    "pair": "区区"
   }
  ]
 },
 {
  "n": 43,
  "zh": "亩",
  "py": "mǔ",
  "pos": "Lượng từ",
  "vn": "mẫu (đơn vị đo ruộng đất của Trung Quốc, ≈ 666,7 m²)",
  "hv": "mẫu",
  "em": "🌾",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 地积单位，10分等于1亩，100亩等于1顷 — đơn vị đo diện tích ruộng đất: 10 phân = 1 mẫu (亩), 100 mẫu = 1 khoảnh (顷). Theo chuẩn hiện nay, 1 亩 ≈ 666,7 m² (15 亩 = 1 héc-ta).",
   "BẪY Hán Việt: cùng là “mẫu” nhưng 亩 Trung Quốc ≈ 667 m², NHỎ hơn nhiều so với mẫu ruộng của Việt Nam (mẫu Bắc Bộ khoảng 3.600 m²). Dịch số liệu nên giữ “亩 (mu)” hoặc quy ra héc-ta / m² để khỏi hiểu lầm. Lượng từ đứng sau số: 一亩地, 三亩田, 16736亩荒漠化土地."
  ],
  "usage": "Hay gặp: 一亩地, 几亩田, 万亩良田, 亩产 (sản lượng mỗi mẫu).",
  "collo": [
   "一亩地",
   "几亩田",
   "万亩良田",
   "亩产"
  ],
  "ex_zh": "换算成蚂蚁森林能量，大约能解决16736亩荒漠化土地。",
  "ex_py": "Huànsuàn chéng Mǎyǐ Sēnlín néngliàng, dàyuē néng jiějué 16736 mǔ huāngmòhuà tǔdì.",
  "ex_vn": "Quy ra năng lượng Rừng Kiến, có thể cải tạo khoảng 16.736 mẫu đất sa mạc hoá.",
  "exList": [
   {
    "zh": "换算成蚂蚁森林能量，大约能解决16736亩荒漠化土地。",
    "py": "Huànsuàn chéng Mǎyǐ Sēnlín néngliàng, dàyuē néng jiějué 16736 mǔ huāngmòhuà tǔdì.",
    "vn": "Quy ra năng lượng Rừng Kiến, có thể cải tạo khoảng 16.736 mẫu đất sa mạc hoá."
   },
   {
    "zh": "爷爷家有五亩地，以前种水稻，现在种水果。",
    "py": "Yéye jiā yǒu wǔ mǔ dì, yǐqián zhǒng shuǐdào, xiànzài zhǒng shuǐguǒ.",
    "vn": "Nhà ông nội có năm mẫu đất, trước trồng lúa, nay trồng cây ăn quả."
   },
   {
    "zh": "用了新品种以后，这里的水稻亩产提高了不少。",
    "py": "Yòng le xīn pǐnzhǒng yǐhòu, zhèli de shuǐdào mǔchǎn tígāo le bùshǎo.",
    "vn": "Dùng giống mới xong, sản lượng lúa mỗi mẫu ở đây tăng lên đáng kể."
   }
  ],
  "colloFull": [
   {
    "zh": "一亩地",
    "py": "yì mǔ dì",
    "vn": "một mẫu đất"
   },
   {
    "zh": "几亩田",
    "py": "jǐ mǔ tián",
    "vn": "mấy mẫu ruộng"
   },
   {
    "zh": "万亩良田",
    "py": "wàn mǔ liángtián",
    "vn": "vạn mẫu ruộng tốt"
   },
   {
    "zh": "亩产",
    "py": "mǔchǎn",
    "vn": "sản lượng mỗi mẫu"
   },
   {
    "zh": "16736亩土地",
    "py": "16736 mǔ tǔdì",
    "vn": "16.736 mẫu đất"
   }
  ],
  "patterns": [
   {
    "s": "số + 亩 + 地 / 田",
    "m": "bao nhiêu mẫu đất / ruộng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mười lăm mẫu Trung Quốc mới bằng một héc-ta, đừng nhầm với mẫu ruộng của Việt Nam.",
    "answer": "十五亩才等于一公顷，切勿和越南的“亩”混为一谈。",
    "answerPy": "Shíwǔ mǔ cái děngyú yì gōngqǐng, qièwù hé Yuènán de “mǔ” hùnwéi-yìtán.",
    "note": "Ôn 切勿 (顶石 Bài 10); 混为一谈 = đánh đồng.",
    "pair": "切勿"
   },
   {
    "promptLang": "vi",
    "prompt": "Mấy chục mẫu đất hoang này, cải tạo xong trông có vẻ chẳng là bao, thực ra ý nghĩa rất lớn.",
    "answer": "这几十亩荒地改造好以后，看似不多，其实意义很大。",
    "answerPy": "Zhè jǐshí mǔ huāngdì gǎizào hǎo yǐhòu, kànsì bù duō, qíshí yìyì hěn dà.",
    "note": "Ôn 看似 (顶石 Bài 12).",
    "pair": "看似"
   }
  ]
 },
 {
  "n": 44,
  "zh": "荒漠",
  "py": "huāngmò",
  "pos": "Danh từ",
  "vn": "hoang mạc, vùng đất hoang vu",
  "hv": "hoang mạc",
  "em": "🏜️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 荒凉而无边无际 — hoang vắng và mênh mông không bờ bến (vùng đất như thế). Tiếng Việt: “hoang mạc, sa mạc, vùng đất hoang”. Hán Việt “hoang mạc” trùng nghĩa với tiếng Việt.",
   "Hay gặp: 荒漠化 (sa mạc hoá — đất bị thoái hoá thành hoang mạc), 治理荒漠 (cải tạo hoang mạc), 荒漠化土地. Phân biệt: 沙漠 = sa mạc cát; 荒漠 rộng hơn (cả sa mạc đá, đất hoang khô cằn). Nghĩa bóng: 文化荒漠 (vùng “sa mạc văn hoá”)."
  ],
  "usage": "Hay gặp: 荒漠化, 荒漠化土地, 治理荒漠, 文化荒漠, 变荒漠为绿洲. (từ mở rộng *)",
  "collo": [
   "荒漠化",
   "荒漠化土地",
   "治理荒漠",
   "文化荒漠"
  ],
  "ex_zh": "换算成蚂蚁森林能量，大约能解决16736亩荒漠化土地。",
  "ex_py": "Huànsuàn chéng Mǎyǐ Sēnlín néngliàng, dàyuē néng jiějué 16736 mǔ huāngmòhuà tǔdì.",
  "ex_vn": "Quy ra năng lượng Rừng Kiến, có thể cải tạo khoảng 16.736 mẫu đất bị sa mạc hoá.",
  "exList": [
   {
    "zh": "换算成蚂蚁森林能量，大约能解决16736亩荒漠化土地。",
    "py": "Huànsuàn chéng Mǎyǐ Sēnlín néngliàng, dàyuē néng jiějué 16736 mǔ huāngmòhuà tǔdì.",
    "vn": "Quy ra năng lượng Rừng Kiến, có thể cải tạo khoảng 16.736 mẫu đất bị sa mạc hoá."
   },
   {
    "zh": "经过几十年植树造林，这片荒漠终于有了绿色。",
    "py": "Jīngguò jǐshí nián zhíshù zàolín, zhè piàn huāngmò zhōngyú yǒu le lǜsè.",
    "vn": "Qua mấy chục năm trồng rừng, vùng hoang mạc này cuối cùng đã có màu xanh."
   },
   {
    "zh": "土地荒漠化是许多国家共同面临的环境问题。",
    "py": "Tǔdì huāngmòhuà shì xǔduō guójiā gòngtóng miànlín de huánjìng wèntí.",
    "vn": "Sa mạc hoá đất đai là vấn đề môi trường mà nhiều nước cùng phải đối mặt."
   }
  ],
  "colloFull": [
   {
    "zh": "荒漠化",
    "py": "huāngmòhuà",
    "vn": "sa mạc hoá"
   },
   {
    "zh": "荒漠化土地",
    "py": "huāngmòhuà tǔdì",
    "vn": "đất bị sa mạc hoá"
   },
   {
    "zh": "治理荒漠",
    "py": "zhìlǐ huāngmò",
    "vn": "cải tạo hoang mạc"
   },
   {
    "zh": "文化荒漠",
    "py": "wénhuà huāngmò",
    "vn": "sa mạc văn hoá"
   },
   {
    "zh": "荒漠变绿洲",
    "py": "huāngmò biàn lǜzhōu",
    "vn": "hoang mạc thành ốc đảo xanh"
   }
  ],
  "patterns": [
   {
    "s": "治理 / 防止 + 荒漠化",
    "m": "cải tạo / ngăn chặn sa mạc hoá"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chống sa mạc hoá không thể làm xong trong một sớm một chiều, phải kiên trì mấy chục năm.",
    "answer": "防治荒漠化不是一朝一夕的事，需要坚持几十年。",
    "answerPy": "Fángzhì huāngmòhuà bú shì yìzhāo-yìxī de shì, xūyào jiānchí jǐshí nián.",
    "note": "Ôn 一朝一夕 (顶石 Bài 9).",
    "pair": "一朝一夕"
   },
   {
    "promptLang": "vi",
    "prompt": "Trồng một cái cây trên điện thoại mà có thể góp phần cải tạo hoang mạc — trước kia chuyện này không ai tưởng tượng nổi.",
    "answer": "在手机上种一棵树就能为治理荒漠出一份力，这在以前是谁也想不到的。",
    "answerPy": "Zài shǒujī shàng zhǒng yì kē shù jiù néng wèi zhìlǐ huāngmò chū yí fèn lì, zhè zài yǐqián shì shuí yě xiǎngbudào de.",
    "note": "Liên hệ chú thích 3 (蚂蚁森林).",
    "pair": "荒漠"
   }
  ]
 },
 {
  "n": 45,
  "zh": "庆幸",
  "py": "qìngxìng",
  "pos": "Động từ",
  "vn": "mừng (vì may mắn), may mà",
  "hv": "khánh hạnh",
  "em": "😮‍💨",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 为事情意外地获得了好的结局而感到高兴 — vui mừng vì sự việc bất ngờ có kết cục tốt. Tiếng Việt: “mừng thầm, thấy may, may mà, đáng mừng là”. 庆 = mừng; 幸 = may.",
   "Mẫu hay gặp: 值得庆幸的是，…… (điều đáng mừng là …) — mở câu kết cục tốt, rất hay dùng trong văn viết, như cuối bài khoá; 暗自庆幸 (thầm thấy may); 庆幸 + 自己 + 小句 (庆幸自己没上当 — mừng vì mình không bị lừa). Khác 高兴 (vui nói chung): 庆幸 luôn có ý “may mà tránh được điều xấu”. Hán Việt “khánh hạnh” không dùng."
  ],
  "usage": "Hay gặp: 值得庆幸的是, 暗自庆幸, 庆幸自己……, 感到庆幸.",
  "collo": [
   "值得庆幸的是",
   "暗自庆幸",
   "庆幸自己",
   "感到庆幸"
  ],
  "ex_zh": "值得庆幸的是，随着绿色发展理念深入人心，“物品的可贵不在沉睡而在流通；物品的使用比占有更具价值”的消费观正在闲置交易中得以践行。",
  "ex_py": "Zhíde qìngxìng de shì, suízhe lǜsè fāzhǎn lǐniàn shēnrù rénxīn, “wùpǐn de kěguì bú zài chénshuì ér zài liútōng; wùpǐn de shǐyòng bǐ zhànyǒu gèng jù jiàzhí” de xiāofèiguān zhèngzài xiánzhì jiāoyì zhōng déyǐ jiànxíng.",
  "ex_vn": "Điều đáng mừng là, khi quan niệm phát triển xanh thấm sâu vào lòng người, quan niệm tiêu dùng “cái quý của đồ vật không ở chỗ ngủ yên mà ở chỗ lưu thông; dùng có giá trị hơn sở hữu” đang được đưa vào thực tế qua giao dịch đồ để không.",
  "exList": [
   {
    "zh": "值得庆幸的是，随着绿色发展理念深入人心，“物品的可贵不在沉睡而在流通；物品的使用比占有更具价值”的消费观正在闲置交易中得以践行。",
    "py": "Zhíde qìngxìng de shì, suízhe lǜsè fāzhǎn lǐniàn shēnrù rénxīn, “wùpǐn de kěguì bú zài chénshuì ér zài liútōng; wùpǐn de shǐyòng bǐ zhànyǒu gèng jù jiàzhí” de xiāofèiguān zhèngzài xiánzhì jiāoyì zhōng déyǐ jiànxíng.",
    "vn": "Điều đáng mừng là, khi quan niệm phát triển xanh thấm sâu vào lòng người, quan niệm tiêu dùng “cái quý của đồ vật không ở chỗ ngủ yên mà ở chỗ lưu thông; dùng có giá trị hơn sở hữu” đang được đưa vào thực tế qua giao dịch đồ để không."
   },
   {
    "zh": "他暗自庆幸自己早走了一步，没有赶上那场大雨。",
    "py": "Tā ànzì qìngxìng zìjǐ zǎo zǒu le yí bù, méiyǒu gǎnshang nà chǎng dàyǔ.",
    "vn": "Anh ấy thầm thấy may vì mình đi sớm một bước, không bị dính trận mưa lớn đó."
   },
   {
    "zh": "车撞得很厉害，值得庆幸的是没有人受伤。",
    "py": "Chē zhuàng de hěn lìhai, zhíde qìngxìng de shì méiyǒu rén shòushāng.",
    "vn": "Xe đâm rất mạnh, đáng mừng là không ai bị thương."
   }
  ],
  "colloFull": [
   {
    "zh": "值得庆幸的是",
    "py": "zhíde qìngxìng de shì",
    "vn": "điều đáng mừng là"
   },
   {
    "zh": "暗自庆幸",
    "py": "ànzì qìngxìng",
    "vn": "thầm thấy may"
   },
   {
    "zh": "庆幸自己",
    "py": "qìngxìng zìjǐ",
    "vn": "mừng vì mình …"
   },
   {
    "zh": "感到庆幸",
    "py": "gǎndào qìngxìng",
    "vn": "thấy may mắn"
   },
   {
    "zh": "幸亏",
    "py": "xìngkuī",
    "vn": "may mà (phó từ)"
   }
  ],
  "patterns": [
   {
    "s": "值得庆幸的是，……",
    "m": "điều đáng mừng là …"
   },
   {
    "s": "庆幸 + 自己 + 小句",
    "m": "mừng vì mình …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mua phải hàng giả trên mạng, may mà nền tảng đứng ra bảo đảm nên đã lấy lại được tiền.",
    "answer": "在网上买到了假货，值得庆幸的是平台出面担保，钱退回来了。",
    "answerPy": "Zài wǎngshang mǎidào le jiǎhuò, zhíde qìngxìng de shì píngtái chūmiàn dānbǎo, qián tuì huílai le.",
    "note": "值得庆幸的是 — khung của bài khoá.",
    "pair": "值得庆幸的是"
   },
   {
    "promptLang": "vi",
    "prompt": "Cô ấy thầm thấy may vì hồi đó đã không bốc đồng mua chiếc xe đắt tiền kia.",
    "answer": "她暗自庆幸当初没有一时兴起买下那辆昂贵的车。",
    "answerPy": "Tā ànzì qìngxìng dāngchū méiyǒu yìshí xīngqǐ mǎixià nà liàng ángguì de chē.",
    "note": "Ôn 一时兴起 (顶石 Bài 8).",
    "pair": "一时兴起"
   }
  ]
 },
 {
  "n": 46,
  "zh": "沉睡",
  "py": "chénshuì",
  "pos": "Động từ",
  "vn": "ngủ say; (bóng) nằm yên, bị lãng quên",
  "hv": "trầm thuỵ",
  "em": "😴",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 睡得很熟 — ngủ rất say. Tiếng Việt: “ngủ say, say ngủ”. 沉 = chìm, sâu.",
   "Nghĩa bóng rất hay gặp trong văn viết: đồ vật, tài nguyên, ký ức “nằm yên, chưa được đánh thức”: 沉睡的资源 (tài nguyên đang ngủ yên), 沉睡多年的文物 (cổ vật ngủ yên nhiều năm), 唤醒沉睡的记忆 (đánh thức ký ức). Trong bài: 物品的可贵不在沉睡而在流通 — cái quý của đồ vật không phải ở chỗ “ngủ yên” trong nhà mà ở chỗ được lưu thông. Hán Việt “trầm thuỵ” không dùng."
  ],
  "usage": "Hay gặp: 沉睡的……, 沉睡多年, 唤醒沉睡的……, 从沉睡中醒来. (từ mở rộng *)",
  "collo": [
   "沉睡的资源",
   "沉睡多年",
   "唤醒沉睡的记忆",
   "从沉睡中醒来"
  ],
  "ex_zh": "“物品的可贵不在沉睡而在流通；物品的使用比占有更具价值”的消费观正在闲置交易中得以践行。",
  "ex_py": "“Wùpǐn de kěguì bú zài chénshuì ér zài liútōng; wùpǐn de shǐyòng bǐ zhànyǒu gèng jù jiàzhí” de xiāofèiguān zhèngzài xiánzhì jiāoyì zhōng déyǐ jiànxíng.",
  "ex_vn": "Quan niệm tiêu dùng “cái quý của đồ vật không ở chỗ ngủ yên mà ở chỗ lưu thông; dùng có giá trị hơn sở hữu” đang được đưa vào thực tế qua giao dịch đồ để không.",
  "exList": [
   {
    "zh": "“物品的可贵不在沉睡而在流通；物品的使用比占有更具价值”的消费观正在闲置交易中得以践行。",
    "py": "“Wùpǐn de kěguì bú zài chénshuì ér zài liútōng; wùpǐn de shǐyòng bǐ zhànyǒu gèng jù jiàzhí” de xiāofèiguān zhèngzài xiánzhì jiāoyì zhōng déyǐ jiànxíng.",
    "vn": "Quan niệm tiêu dùng “cái quý của đồ vật không ở chỗ ngủ yên mà ở chỗ lưu thông; dùng có giá trị hơn sở hữu” đang được đưa vào thực tế qua giao dịch đồ để không."
   },
   {
    "zh": "凌晨四点，整座城市还在沉睡，环卫工人已经开始工作了。",
    "py": "Língchén sì diǎn, zhěng zuò chéngshì hái zài chénshuì, huánwèi gōngrén yǐjīng kāishǐ gōngzuò le.",
    "vn": "Bốn giờ sáng, cả thành phố còn đang say ngủ, công nhân vệ sinh môi trường đã bắt đầu làm việc."
   },
   {
    "zh": "一张老照片，唤醒了奶奶沉睡多年的记忆。",
    "py": "Yì zhāng lǎo zhàopiàn, huànxǐng le nǎinai chénshuì duō nián de jìyì.",
    "vn": "Một tấm ảnh cũ đã đánh thức ký ức ngủ quên nhiều năm của bà."
   }
  ],
  "colloFull": [
   {
    "zh": "沉睡的资源",
    "py": "chénshuì de zīyuán",
    "vn": "tài nguyên đang ngủ yên"
   },
   {
    "zh": "沉睡多年",
    "py": "chénshuì duō nián",
    "vn": "ngủ yên nhiều năm"
   },
   {
    "zh": "唤醒沉睡的记忆",
    "py": "huànxǐng chénshuì de jìyì",
    "vn": "đánh thức ký ức ngủ quên"
   },
   {
    "zh": "从沉睡中醒来",
    "py": "cóng chénshuì zhōng xǐnglái",
    "vn": "tỉnh dậy từ giấc ngủ say"
   },
   {
    "zh": "沉睡的城市",
    "py": "chénshuì de chéngshì",
    "vn": "thành phố đang say ngủ"
   }
  ],
  "patterns": [
   {
    "s": "沉睡的 + 资源 / 记忆 / 文物",
    "m": "tài nguyên / ký ức / cổ vật đang ngủ yên"
   },
   {
    "s": "唤醒 + 沉睡的 + N",
    "m": "đánh thức N đang ngủ yên"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trong nhà mỗi người đều có không ít “tài nguyên đang ngủ yên”; đem chúng đi lưu thông là việc tốt.",
    "answer": "每个人家里都有不少“沉睡的资源”，让它们流通起来是好事。",
    "answerPy": "Měi ge rén jiāli dōu yǒu bùshǎo “chénshuì de zīyuán”, ràng tāmen liútōng qǐlai shì hǎoshì.",
    "note": "沉睡 dùng nghĩa bóng như bài khoá.",
    "pair": "沉睡"
   },
   {
    "promptLang": "vi",
    "prompt": "Thay vì để sách cũ ngủ yên trên giá, chi bằng tặng cho thư viện của trường vùng núi.",
    "answer": "与其让旧书在书架上沉睡，不如捐给山区学校的图书馆。",
    "answerPy": "Yǔqí ràng jiù shū zài shūjià shàng chénshuì, bùrú juān gěi shānqū xuéxiào de túshūguǎn.",
    "note": "与其……不如…… (HSK 5–6).",
    "pair": "沉睡"
   }
  ]
 },
 {
  "n": 47,
  "zh": "可贵",
  "py": "kěguì",
  "pos": "Tính từ",
  "vn": "đáng quý, quý giá",
  "hv": "khả quý",
  "em": "💎",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 值得珍视或重视 — đáng trân trọng hoặc coi trọng. Tiếng Việt: “đáng quý, quý báu”. Hán Việt “khả quý” — tiếng Việt có “khả kính, khả ái” nhưng “khả quý” chỉ dùng trong văn cổ.",
   "Thường nói về PHẨM CHẤT, tinh thần, sự vật trừu tượng: 可贵的精神, 难能可贵 (khó mà có được, thật đáng quý), 可贵之处 (chỗ đáng quý). Mẫu: ……的可贵在于 / 不在……而在…… (cái quý của … nằm ở …), như cuối bài khoá. Khác 宝贵 (quý báu — hay dùng với vật / thời gian: 宝贵的时间) và 昂贵 (đắt tiền); 可贵 nhấn giá trị TINH THẦN."
  ],
  "usage": "Hay gặp: 可贵的精神, 难能可贵, 可贵之处, ……的可贵在于…….",
  "collo": [
   "可贵的精神",
   "难能可贵",
   "可贵之处",
   "……的可贵在于"
  ],
  "ex_zh": "“物品的可贵不在沉睡而在流通；物品的使用比占有更具价值”的消费观正在闲置交易中得以践行。",
  "ex_py": "“Wùpǐn de kěguì bú zài chénshuì ér zài liútōng; wùpǐn de shǐyòng bǐ zhànyǒu gèng jù jiàzhí” de xiāofèiguān zhèngzài xiánzhì jiāoyì zhōng déyǐ jiànxíng.",
  "ex_vn": "Quan niệm “cái quý của đồ vật không ở chỗ ngủ yên mà ở chỗ lưu thông; dùng có giá trị hơn sở hữu” đang được thực hành qua giao dịch đồ để không.",
  "exList": [
   {
    "zh": "“物品的可贵不在沉睡而在流通；物品的使用比占有更具价值”的消费观正在闲置交易中得以践行。",
    "py": "“Wùpǐn de kěguì bú zài chénshuì ér zài liútōng; wùpǐn de shǐyòng bǐ zhànyǒu gèng jù jiàzhí” de xiāofèiguān zhèngzài xiánzhì jiāoyì zhōng déyǐ jiànxíng.",
    "vn": "Quan niệm “cái quý của đồ vật không ở chỗ ngủ yên mà ở chỗ lưu thông; dùng có giá trị hơn sở hữu” đang được thực hành qua giao dịch đồ để không."
   },
   {
    "zh": "她一个人照顾生病的父母，还坚持读完了大学，真是难能可贵。",
    "py": "Tā yí ge rén zhàogu shēngbìng de fùmǔ, hái jiānchí dúwán le dàxué, zhēnshì nánnéngkěguì.",
    "vn": "Cô ấy một mình chăm bố mẹ ốm mà vẫn kiên trì học xong đại học, thật đáng quý."
   },
   {
    "zh": "这篇作文最可贵的地方，是写出了自己的真实感受。",
    "py": "Zhè piān zuòwén zuì kěguì de dìfang, shì xiěchū le zìjǐ de zhēnshí gǎnshòu.",
    "vn": "Chỗ đáng quý nhất của bài văn này là đã viết ra được cảm nhận thật của mình."
   }
  ],
  "colloFull": [
   {
    "zh": "可贵的精神",
    "py": "kěguì de jīngshén",
    "vn": "tinh thần đáng quý"
   },
   {
    "zh": "难能可贵",
    "py": "nánnéngkěguì",
    "vn": "thật đáng quý (vì khó có)"
   },
   {
    "zh": "可贵之处",
    "py": "kěguì zhī chù",
    "vn": "chỗ đáng quý"
   },
   {
    "zh": "……的可贵在于",
    "py": "…… de kěguì zàiyú",
    "vn": "cái quý của … nằm ở"
   },
   {
    "zh": "十分可贵",
    "py": "shífēn kěguì",
    "vn": "vô cùng đáng quý"
   }
  ],
  "patterns": [
   {
    "s": "A 的可贵在于 / 不在……而在……",
    "m": "cái quý của A nằm ở / không ở … mà ở …"
   },
   {
    "s": "难能可贵",
    "m": "thật đáng quý"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cái quý của tình bạn không ở chỗ gặp nhau thường xuyên, mà ở chỗ lúc khó khăn vẫn còn bên nhau.",
    "answer": "友谊的可贵不在经常见面，而在困难时依然在一起。",
    "answerPy": "Yǒuyì de kěguì bú zài jīngcháng jiànmiàn, ér zài kùnnan shí yīrán zài yìqǐ.",
    "note": "Mô phỏng khung 不在……而在…… của bài khoá.",
    "pair": "可贵"
   },
   {
    "promptLang": "vi",
    "prompt": "Một đứa trẻ mười tuổi mà biết đem đồ chơi cũ tặng các bạn vùng khó khăn, thật là đáng quý.",
    "answer": "一个十岁的孩子懂得把旧玩具送给困难地区的小朋友，实在难能可贵。",
    "answerPy": "Yí ge shí suì de háizi dǒngde bǎ jiù wánjù sònggěi kùnnan dìqū de xiǎopéngyǒu, shízai nánnéngkěguì.",
    "note": "难能可贵 — thành ngữ hay đi với 可贵.",
    "pair": "难能可贵"
   }
  ]
 }
];

var dialogData = [
 {
  "scene": "课文1 · 闲置经济是真正的共享经济 · Nguồn: 周蕊, 《新华每日电讯》2020年12月2日《市场规模达1万亿元，闲置经济是真正的共享经济》(sách có cải biên)",
  "preQuiz": [
   {
    "q": "小林在闲鱼上卖的是什么？",
    "opts": [
     "一部全新的iPhone5",
     "一只装裱好的旧iPhone5",
     "一些旧手机的零部件"
    ],
    "ans": 1
   },
   {
    "q": "根据课文，2015年至2019年中国总共生产了多少部手机？",
    "opts": [
     "94亿部",
     "621万部",
     "9.4亿部"
    ],
    "ans": 0
   },
   {
    "q": "日本奖牌制作团队从回收的旧手机里提纯了什么？",
    "opts": [
     "只有黄金",
     "黄金、银和铜",
     "铜和铁"
    ],
    "ans": 1
   },
   {
    "q": "“旧手机的去向提供了两个视角”，“向右看”看到的是什么？",
    "opts": [
     "很多闲置物品还没有进入流通",
     "闲置物品的价值还有很大的挖掘空间",
     "旧手机的价格越来越低"
    ],
    "ans": 1
   },
   {
    "q": "宜家的共享平台给什么样的人提供了新的选择？",
    "opts": [
     "喜欢宜家但钱不多的人",
     "宜家的员工",
     "不喜欢宜家的人"
    ],
    "ans": 0
   },
   {
    "q": "课文中“吃土少年”指的是什么样的年轻人？",
    "opts": [
     "喜欢种地的年轻人",
     "“双11”之前没钱的年轻人",
     "卖掉闲置物品的年轻人"
    ],
    "ans": 1
   },
   {
    "q": "据报告预计，2020年中国闲置市场规模可达到多少？",
    "opts": [
     "2000亿元",
     "1000亿元",
     "1万亿元"
    ],
    "ans": 2
   },
   {
    "q": "根据课文，共享的本质是什么？",
    "opts": [
     "刻意创造闲置",
     "合理消化闲置，将有限资源服务于更多群体",
     "让每个人都买新东西"
    ],
    "ans": 1
   },
   {
    "q": "课文认为，闲置交易的“命门”是什么？",
    "opts": [
     "价格",
     "信任",
     "速度"
    ],
    "ans": 1
   },
   {
    "q": "“无忧购”中，平台负责做什么？",
    "opts": [
     "严把质量关、客服关",
     "生产新产品",
     "只负责送货"
    ],
    "ans": 0
   },
   {
    "q": "比起线上交易，线下交易最大的特征是什么？",
    "opts": [
     "价格更低",
     "可感可触、就近直接",
     "商品种类更多"
    ],
    "ans": 1
   },
   {
    "q": "国内几个很醒目的政策有一个什么共同特点？",
    "opts": [
     "只针对大企业",
     "围绕衣食住行，聚焦普罗大众",
     "都和手机有关"
    ],
    "ans": 1
   },
   {
    "q": "课文最后提到的消费观是什么？",
    "opts": [
     "物品越新越有价值",
     "物品的使用比占有更具价值",
     "物品应该一直保存在家里"
    ],
    "ans": 1
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "95后小林将一只裱好的iPhone5挂上闲鱼，定价120元。",
    "py": "95 hòu Xiǎo Lín jiāng yì zhī biǎohǎo de iPhone 5 guàshàng Xiányú, dìngjià 120 yuán.",
    "vn": "Tiểu Lâm, một bạn trẻ sinh sau năm 1995, đăng lên Xianyu một chiếc iPhone 5 đã được đóng khung, đề giá 120 tệ."
   },
   {
    "sp": 0,
    "zh": "将旧手机零部件拆下，装裱好后再出售，成为许多年轻人的风尚。",
    "py": "Jiāng jiù shǒujī língbùjiàn chāixià, zhuāngbiǎo hǎo hòu zài chūshòu, chéngwéi xǔduō niánqīngrén de fēngshàng.",
    "vn": "Tháo linh kiện của điện thoại cũ ra, đóng khung trang trí xong rồi đem bán — việc này đã thành một mốt thịnh hành của nhiều người trẻ."
   },
   {
    "sp": 0,
    "zh": "旧手机何去何从，是一个问题。有数据显示，2015年至2019年，中国总共生产了94亿部手机。大量的旧手机闲置在人们的抽屉里。",
    "py": "Jiù shǒujī héqù-hécóng, shì yí ge wèntí. Yǒu shùjù xiǎnshì, 2015 nián zhì 2019 nián, Zhōngguó zǒnggòng shēngchǎn le 94 yì bù shǒujī. Dàliàng de jiù shǒujī xiánzhì zài rénmen de chōuti lǐ.",
    "vn": "Điện thoại cũ rồi sẽ đi về đâu — đó là cả một vấn đề. Số liệu cho thấy, từ năm 2015 đến năm 2019, Trung Quốc đã sản xuất tổng cộng 9,4 tỷ chiếc điện thoại. Rất nhiều điện thoại cũ đang nằm im trong ngăn kéo của mọi người."
   },
   {
    "sp": 0,
    "zh": "放眼邻国日本，闲置手机也有新故事。",
    "py": "Fàngyǎn línguó Rìběn, xiánzhì shǒujī yě yǒu xīn gùshi.",
    "vn": "Đưa mắt nhìn sang nước láng giềng Nhật Bản, điện thoại bỏ không cũng có câu chuyện mới."
   },
   {
    "sp": 0,
    "zh": "为了迎接东京奥运会，日本最大的电信运营商都科摩公司（NTT Docomo）回收了621万部手机，日本奖牌制作团队从中提纯了32公斤黄金，3.5吨银和2.2吨铜。",
    "py": "Wèile yíngjiē Dōngjīng Àoyùnhuì, Rìběn zuìdà de diànxìn yùnyíngshāng Dūkēmó gōngsī (NTT Docomo) huíshōu le 621 wàn bù shǒujī, Rìběn jiǎngpái zhìzuò tuánduì cóngzhōng tíchún le 32 gōngjīn huángjīn, 3.5 dūn yín hé 2.2 dūn tóng.",
    "vn": "Để đón Thế vận hội Tokyo, nhà mạng viễn thông lớn nhất Nhật Bản là công ty NTT Docomo đã thu hồi 6,21 triệu chiếc điện thoại; đội chế tác huy chương của Nhật Bản đã tinh luyện từ đó ra 32 kg vàng, 3,5 tấn bạc và 2,2 tấn đồng."
   },
   {
    "sp": 0,
    "zh": "从旧手机里提炼真金做奖牌，这在奥运史上尚属首次。",
    "py": "Cóng jiù shǒujī lǐ tíliàn zhēnjīn zuò jiǎngpái, zhè zài Àoyùn shǐ shàng shàngshǔ shǒucì.",
    "vn": "Lấy vàng thật luyện ra từ điện thoại cũ để làm huy chương — trong lịch sử Thế vận hội, đây vẫn còn là lần đầu tiên."
   },
   {
    "sp": 0,
    "zh": "旧手机的去向提供了两个视角：向左看，还有巨量的闲置物品没有进入流通；向右看，闲置物品的价值尚有很大的挖掘空间。",
    "py": "Jiù shǒujī de qùxiàng tígōng le liǎng ge shìjiǎo: xiàng zuǒ kàn, hái yǒu jùliàng de xiánzhì wùpǐn méiyǒu jìnrù liútōng; xiàng yòu kàn, xiánzhì wùpǐn de jiàzhí shàng yǒu hěn dà de wājué kōngjiān.",
    "vn": "Đường đi của chiếc điện thoại cũ mở ra hai góc nhìn: nhìn sang trái, vẫn còn một lượng khổng lồ đồ dùng bỏ không chưa đi vào lưu thông; nhìn sang phải, giá trị của đồ bỏ không vẫn còn rất nhiều dư địa để khai thác."
   },
   {
    "sp": 0,
    "zh": "闲置经济是真正的共享经济",
    "py": "Xiánzhì jīngjì shì zhēnzhèng de gòngxiǎng jīngjì",
    "vn": "Kinh tế đồ bỏ không mới là kinh tế chia sẻ thật sự"
   },
   {
    "sp": 0,
    "zh": "十年前，宜家在瑞典推出共享模式的网络平台，允许客户在平台转卖用过的宜家产品，这给那些爱宜家但囊中羞涩的人一种新的选择。",
    "py": "Shí nián qián, Yíjiā zài Ruìdiǎn tuīchū gòngxiǎng móshì de wǎngluò píngtái, yǔnxǔ kèhù zài píngtái zhuǎnmài yòng guò de Yíjiā chǎnpǐn, zhè gěi nàxiē ài Yíjiā dàn nángzhōng-xiūsè de rén yì zhǒng xīn de xuǎnzé.",
    "vn": "Mười năm trước, IKEA ra mắt ở Thuỵ Điển một nền tảng trực tuyến theo mô hình chia sẻ, cho phép khách hàng bán lại trên đó các sản phẩm IKEA đã dùng — điều này mang lại một lựa chọn mới cho những người mê IKEA nhưng lại hẻo túi."
   },
   {
    "sp": 0,
    "zh": "改革开放四十多年来，从当初物质的极度匮乏到如今商品的极大丰富，公众消费理念的变迁显而易见。",
    "py": "Gǎigé kāifàng sìshí duō nián lái, cóng dāngchū wùzhì de jídù kuìfá dào rújīn shāngpǐn de jídà fēngfù, gōngzhòng xiāofèi lǐniàn de biànqiān xiǎn'éryìjiàn.",
    "vn": "Hơn bốn mươi năm cải cách mở cửa, từ chỗ vật chất thiếu thốn cùng cực thuở ban đầu đến hàng hoá dồi dào vô cùng như hôm nay, sự thay đổi trong quan niệm tiêu dùng của công chúng là điều ai cũng thấy rõ."
   },
   {
    "sp": 0,
    "zh": "同样的东西，你视为垃圾，别人可能视为宝贝。",
    "py": "Tóngyàng de dōngxi, nǐ shìwéi lājī, biérén kěnéng shìwéi bǎobèi.",
    "vn": "Cùng một món đồ, bạn coi là rác, người khác có khi lại coi là báu vật."
   },
   {
    "sp": 0,
    "zh": "Z世代买二手球鞋、盲盒，旧物成了宝贝；白领阶层买廉价婴儿床，转卖囤多了的纸尿裤；二手母婴产品、二手车、二手手机都是千亿元以上的市场。",
    "py": "Z shìdài mǎi èrshǒu qiúxié, mánghé, jiù wù chéng le bǎobèi; báilǐng jiēcéng mǎi liánjià yīng'érchuáng, zhuǎnmài tún duō le de zhǐniàokù; èrshǒu mǔyīng chǎnpǐn, èrshǒuchē, èrshǒu shǒujī dōu shì qiān yì yuán yǐshàng de shìchǎng.",
    "vn": "Thế hệ Z mua giày thể thao cũ, hộp mù — đồ cũ thành của quý; dân văn phòng mua cũi em bé giá rẻ, bán lại số bỉm tích trữ quá tay; đồ mẹ và bé cũ, xe cũ, điện thoại cũ đều là những thị trường trên trăm tỷ tệ."
   },
   {
    "sp": 0,
    "zh": "今年5月，阿里巴巴公布的2020年财报中，闲鱼年成交额已突破2000亿元。",
    "py": "Jīnnián 5 yuè, Ālǐbābā gōngbù de 2020 nián cáibào zhōng, Xiányú nián chéngjiāo'é yǐ tūpò 2000 yì yuán.",
    "vn": "Tháng 5 năm nay, trong báo cáo tài chính năm 2020 mà Alibaba công bố, giá trị giao dịch cả năm của Xianyu đã vượt mốc 200 tỷ tệ."
   },
   {
    "sp": 0,
    "zh": "从阿里内部视角看，新与旧，也没有天然鸿沟。在平台上，天猫、淘宝、闲鱼互相打通。越来越多年轻人拥抱新品也不拒绝二手。",
    "py": "Cóng Ālǐ nèibù shìjiǎo kàn, xīn yǔ jiù, yě méiyǒu tiānrán hónggōu. Zài píngtái shàng, Tiānmāo, Táobǎo, Xiányú hùxiāng dǎtōng. Yuèláiyuè duō niánqīngrén yōngbào xīnpǐn yě bú jùjué èrshǒu.",
    "vn": "Nhìn từ góc độ nội bộ Alibaba, giữa mới và cũ cũng chẳng có hố sâu ngăn cách tự nhiên nào. Trên nền tảng, Tmall, Taobao và Xianyu được kết nối thông suốt với nhau. Ngày càng nhiều người trẻ vừa đón nhận hàng mới vừa không từ chối đồ cũ."
   },
   {
    "sp": 0,
    "zh": "“双11”之前，他们自称“吃土少年”；“双11”之后，则出掉闲置物成为“回血青年”。剁手时“说买就买”，闲置不用时出手依然迅速。",
    "py": "“Shuāng 11” zhīqián, tāmen zìchēng “chītǔ shàonián”; “Shuāng 11” zhīhòu, zé chūdiào xiánzhì wù chéngwéi “huíxuè qīngnián”. Duòshǒu shí “shuō mǎi jiù mǎi”, xiánzhì búyòng shí chūshǒu yīrán xùnsù.",
    "vn": "Trước “Ngày độc thân 11/11”, họ tự gọi mình là “thiếu niên ăn đất” (cháy túi); sau “11/11”, họ bán bớt đồ bỏ không để thành “thanh niên hồi máu”. Lúc “chặt tay” mua sắm thì “nói mua là mua”, khi đồ để không chẳng dùng tới thì bán đi cũng nhanh như thế."
   },
   {
    "sp": 0,
    "zh": "有报告显示，预计2020年中国闲置市场规模可达到1万亿元。",
    "py": "Yǒu bàogào xiǎnshì, yùjì 2020 nián Zhōngguó xiánzhì shìchǎng guīmó kě dádào 1 wàn yì yuán.",
    "vn": "Có báo cáo cho thấy, dự kiến năm 2020 quy mô thị trường đồ bỏ không của Trung Quốc có thể đạt 1 nghìn tỷ tệ."
   },
   {
    "sp": 0,
    "zh": "今天消费品的平均使用寿命远远低于其设计寿命，而“喜新厌旧”造就了闲置物品的庞大市场，其本质是形成不同消费层次对物品各个生命阶段的共享。",
    "py": "Jīntiān xiāofèipǐn de píngjūn shǐyòng shòumìng yuǎnyuǎn dīyú qí shèjì shòumìng, ér “xǐxīn-yànjiù” zàojiù le xiánzhì wùpǐn de pángdà shìchǎng, qí běnzhì shì xíngchéng bùtóng xiāofèi céngcì duì wùpǐn gègè shēngmìng jiēduàn de gòngxiǎng.",
    "vn": "Ngày nay, tuổi thọ sử dụng trung bình của hàng tiêu dùng thấp hơn rất nhiều so với tuổi thọ thiết kế của chúng, và chính thói “có mới nới cũ” đã tạo nên thị trường đồ bỏ không khổng lồ; bản chất của nó là hình thành sự chia sẻ giữa các tầng lớp tiêu dùng khác nhau đối với từng giai đoạn trong vòng đời của một món đồ."
   },
   {
    "sp": 0,
    "zh": "在国内共享经济从涨潮、退潮再到趋于理性的过程中，全社会也在形成一种共识：共享的本质，不是刻意创造闲置，而是合理消化闲置，是将有限资源服务于更多群体。",
    "py": "Zài guónèi gòngxiǎng jīngjì cóng zhǎngcháo, tuìcháo zài dào qūyú lǐxìng de guòchéng zhōng, quán shèhuì yě zài xíngchéng yì zhǒng gòngshí: gòngxiǎng de běnzhì, bú shì kèyì chuàngzào xiánzhì, érshì hélǐ xiāohuà xiánzhì, shì jiāng yǒuxiàn zīyuán fúwù yú gèng duō qúntǐ.",
    "vn": "Trong quá trình kinh tế chia sẻ trong nước đi từ lúc lên cơn sốt, rồi hạ nhiệt, đến chỗ dần trở nên lý trí, toàn xã hội cũng đang hình thành một nhận thức chung: bản chất của chia sẻ không phải là cố tình tạo ra đồ bỏ không, mà là tiêu hoá đồ bỏ không một cách hợp lý, là đem nguồn lực có hạn phục vụ cho nhiều nhóm người hơn."
   },
   {
    "sp": 0,
    "zh": "“信任”是打开闲置交易的钥匙",
    "py": "“Xìnrèn” shì dǎkāi xiánzhì jiāoyì de yàoshi",
    "vn": "“Niềm tin” là chìa khoá mở cửa giao dịch đồ bỏ không"
   },
   {
    "sp": 0,
    "zh": "当然，闲置交易并非没有门槛，信任，向来是闲置交易的命门。",
    "py": "Dāngrán, xiánzhì jiāoyì bìngfēi méiyǒu ménkǎn, xìnrèn, xiànglái shì xiánzhì jiāoyì de mìngmén.",
    "vn": "Tất nhiên, giao dịch đồ bỏ không chẳng phải là không có rào cản; niềm tin xưa nay vẫn luôn là tử huyệt của giao dịch đồ bỏ không."
   },
   {
    "sp": 0,
    "zh": "闲鱼在交易领域推出“无忧购”，具体来说，“无忧购”是一套由服务商提供回收、鉴定服务，平台严把质量关、客服关的全方位服务体系。",
    "py": "Xiányú zài jiāoyì lǐngyù tuīchū “Wúyōugòu”, jùtǐ láishuō, “Wúyōugòu” shì yí tào yóu fúwùshāng tígōng huíshōu, jiàndìng fúwù, píngtái yán bǎ zhìliàng guān, kèfú guān de quánfāngwèi fúwù tǐxì.",
    "vn": "Xianyu ra mắt dịch vụ “Mua không lo” trong lĩnh vực giao dịch; cụ thể mà nói, “Mua không lo” là một hệ thống dịch vụ toàn diện, trong đó nhà cung cấp dịch vụ đảm nhận thu hồi, giám định, còn nền tảng thì kiểm soát chặt khâu chất lượng và khâu chăm sóc khách hàng."
   },
   {
    "sp": 0,
    "zh": "换言之，用户既要一个自由的市场，更要一个规范的市场，不仅要平台来撮合交易，更要平台来担保交易。",
    "py": "Huànyánzhī, yònghù jì yào yí ge zìyóu de shìchǎng, gèng yào yí ge guīfàn de shìchǎng, bùjǐn yào píngtái lái cuōhe jiāoyì, gèng yào píngtái lái dānbǎo jiāoyì.",
    "vn": "Nói cách khác, người dùng cần một thị trường tự do, nhưng càng cần một thị trường có quy củ; không chỉ cần nền tảng đứng ra làm mối cho giao dịch, mà càng cần nền tảng đứng ra bảo đảm cho giao dịch."
   },
   {
    "sp": 0,
    "zh": "与此同时，闲鱼还将拓展“新线下”。比起线上交易，线下交易最大的特征是可感可触、就近直接。做好线下这个信任场，可以促进交易顺利履约。",
    "py": "Yǔ cǐ tóngshí, Xiányú hái jiāng tuòzhǎn “xīn xiànxià”. Bǐqǐ xiànshàng jiāoyì, xiànxià jiāoyì zuìdà de tèzhēng shì kěgǎn-kěchù, jiùjìn zhíjiē. Zuòhǎo xiànxià zhège xìnrènchǎng, kěyǐ cùjìn jiāoyì shùnlì lǚyuē.",
    "vn": "Cùng lúc đó, Xianyu còn sẽ mở rộng mảng “ngoại tuyến kiểu mới”. So với giao dịch trực tuyến, đặc điểm lớn nhất của giao dịch trực tiếp là sờ tận tay, thấy tận mắt, gần gũi và trực tiếp. Làm tốt “sân chơi niềm tin” ngoại tuyến này có thể giúp giao dịch được thực hiện suôn sẻ đúng cam kết."
   },
   {
    "sp": 0,
    "zh": "缔造信任空间是多方面的。除了物品真实性、物品质量、安全风险，还涉及个人隐私等问题。",
    "py": "Dìzào xìnrèn kōngjiān shì duō fāngmiàn de. Chúle wùpǐn zhēnshíxìng, wùpǐn zhìliàng, ānquán fēngxiǎn, hái shèjí gèrén yǐnsī děng wèntí.",
    "vn": "Xây dựng một không gian của niềm tin là việc có nhiều mặt. Ngoài tính xác thực của món đồ, chất lượng món đồ và rủi ro an toàn, còn liên quan đến những vấn đề như quyền riêng tư cá nhân."
   },
   {
    "sp": 0,
    "zh": "今年，闲鱼展开了专项治理行动，看来是铁了心要治理平台问题，说白了也是要防止交易中的信任坍塌。",
    "py": "Jīnnián, Xiányú zhǎnkāi le zhuānxiàng zhìlǐ xíngdòng, kànlái shì tiěle xīn yào zhìlǐ píngtái wèntí, shuōbái le yě shì yào fángzhǐ jiāoyì zhōng de xìnrèn tāntā.",
    "vn": "Năm nay, Xianyu đã triển khai chiến dịch chấn chỉnh chuyên đề; xem ra là đã quyết tâm sắt đá phải xử lý các vấn đề của nền tảng — nói trắng ra, cũng là để ngăn niềm tin trong giao dịch sụp đổ."
   },
   {
    "sp": 0,
    "zh": "从长远来看，信任提升依赖技术提升。随着大数据、人工智能等技术手段的落地，物品可追溯性将大大提升，做到有案可稽。",
    "py": "Cóng chángyuǎn lái kàn, xìnrèn tíshēng yīlài jìshù tíshēng. Suízhe dàshùjù, réngōng zhìnéng děng jìshù shǒuduàn de luòdì, wùpǐn kězhuīsùxìng jiāng dàdà tíshēng, zuòdào yǒu'àn-kějī.",
    "vn": "Về lâu dài, nâng cao niềm tin phải dựa vào nâng cao công nghệ. Cùng với việc các công cụ kỹ thuật như dữ liệu lớn, trí tuệ nhân tạo được đưa vào ứng dụng, khả năng truy xuất nguồn gốc của món đồ sẽ được nâng lên rất nhiều, làm được đến mức mọi thứ đều có hồ sơ để tra cứu."
   },
   {
    "sp": 0,
    "zh": "深挖“浪费变消费”的社会价值",
    "py": "Shēnwā “làngfèi biàn xiāofèi” de shèhuì jiàzhí",
    "vn": "Khai thác sâu giá trị xã hội của việc “biến lãng phí thành tiêu dùng”"
   },
   {
    "sp": 0,
    "zh": "这几年来，国内循环经济发展，一连出台了多项政策措施。",
    "py": "Zhè jǐ nián lái, guónèi xúnhuán jīngjì fāzhǎn, yìlián chūtái le duō xiàng zhèngcè cuòshī.",
    "vn": "Mấy năm nay, để phát triển kinh tế tuần hoàn, trong nước đã liên tiếp ban hành nhiều chính sách, biện pháp."
   },
   {
    "sp": 0,
    "zh": "有几个很醒目的政策：支持共享经济，提倡垃圾分类，倡导光盘行动。它们的一个共同特点，是围绕衣食住行，聚焦普罗大众。",
    "py": "Yǒu jǐ ge hěn xǐngmù de zhèngcè: zhīchí gòngxiǎng jīngjì, tíchàng lājī fēnlèi, chàngdǎo guāngpán xíngdòng. Tāmen de yí ge gòngtóng tèdiǎn, shì wéirào yī-shí-zhù-xíng, jùjiāo pǔluó dàzhòng.",
    "vn": "Có mấy chính sách rất nổi bật: ủng hộ kinh tế chia sẻ, khuyến khích phân loại rác, phát động phong trào “ăn sạch đĩa”. Điểm chung của chúng là xoay quanh chuyện ăn, mặc, ở, đi lại và hướng vào đông đảo người dân bình thường."
   },
   {
    "sp": 0,
    "zh": "闲鱼团队自认为闲置交易“离钱比较近，离赚钱比较远”。",
    "py": "Xiányú tuánduì zì rènwéi xiánzhì jiāoyì “lí qián bǐjiào jìn, lí zhuànqián bǐjiào yuǎn”.",
    "vn": "Đội ngũ Xianyu tự nhận rằng giao dịch đồ bỏ không thì “gần tiền nhưng xa chuyện kiếm tiền”."
   },
   {
    "sp": 0,
    "zh": "从2018年起，除了闲置交易，团队促进了超过325万用户回收家中的闲置旧衣，超过70万用户回收了图书，大约150万部手机和60万件大家电也得到了环保回收。",
    "py": "Cóng 2018 nián qǐ, chúle xiánzhì jiāoyì, tuánduì cùjìn le chāoguò 325 wàn yònghù huíshōu jiā zhōng de xiánzhì jiù yī, chāoguò 70 wàn yònghù huíshōu le túshū, dàyuē 150 wàn bù shǒujī hé 60 wàn jiàn dà jiādiàn yě dédào le huánbǎo huíshōu.",
    "vn": "Từ năm 2018, ngoài giao dịch đồ bỏ không, đội ngũ này còn thúc đẩy hơn 3,25 triệu người dùng thu gom quần áo cũ để không trong nhà, hơn 700 nghìn người dùng thu gom sách, khoảng 1,5 triệu chiếc điện thoại và 600 nghìn món đồ điện gia dụng lớn cũng được thu hồi theo cách thân thiện với môi trường."
   },
   {
    "sp": 0,
    "zh": "换算成蚂蚁森林能量，大约能解决16736亩荒漠化土地。",
    "py": "Huànsuàn chéng Mǎyǐ Sēnlín néngliàng, dàyuē néng jiějué 16736 mǔ huāngmòhuà tǔdì.",
    "vn": "Quy đổi ra “năng lượng Rừng Kiến”, con số này đủ để cải tạo khoảng 16.736 mẫu (mu) đất bị sa mạc hoá."
   },
   {
    "sp": 0,
    "zh": "经历了几十年经济的高增长，伴随物质财富的迅速积累，人们习惯了在消费上“追新”，造成国内闲置产品规模巨大，由此带来的浪费超乎想象。",
    "py": "Jīnglì le jǐshí nián jīngjì de gāo zēngzhǎng, bànsuí wùzhì cáifù de xùnsù jīlěi, rénmen xíguàn le zài xiāofèi shàng “zhuīxīn”, zàochéng guónèi xiánzhì chǎnpǐn guīmó jùdà, yóucǐ dàilái de làngfèi chāohū xiǎngxiàng.",
    "vn": "Trải qua mấy chục năm kinh tế tăng trưởng cao, cùng với của cải vật chất tích luỹ nhanh chóng, người ta đã quen “chạy theo cái mới” trong tiêu dùng, khiến khối lượng đồ bỏ không trong nước lớn khủng khiếp, và sự lãng phí do đó gây ra vượt xa sức tưởng tượng."
   },
   {
    "sp": 0,
    "zh": "值得庆幸的是，随着绿色发展理念深入人心，“物品的可贵不在沉睡而在流通；物品的使用比占有更具价值”的消费观正在闲置交易中得以践行。",
    "py": "Zhíde qìngxìng de shì, suízhe lǜsè fāzhǎn lǐniàn shēnrù rénxīn, “wùpǐn de kěguì bú zài chénshuì ér zài liútōng; wùpǐn de shǐyòng bǐ zhànyǒu gèng jù jiàzhí” de xiāofèiguān zhèngzài xiánzhì jiāoyì zhōng déyǐ jiànxíng.",
    "vn": "Điều đáng mừng là, khi quan niệm phát triển xanh ngày càng thấm sâu vào lòng người, quan niệm tiêu dùng “cái quý của đồ vật không nằm ở chỗ ngủ yên mà ở chỗ được lưu thông; dùng một món đồ có giá trị hơn là sở hữu nó” đang được đưa vào thực tế qua các giao dịch đồ bỏ không."
   }
  ]
 }
];

var synonymData = [
 {
  "pair": "刻意 — 故意",
  "same": "Đều chỉ việc làm CÓ CHỦ Ý, không phải vô tình; đều hay làm trạng ngữ trước động từ: 刻意回避 ≈ 故意回避 (cố tình né tránh).",
  "sameEx": {
   "zh": "他刻意／故意不看我，好像不认识我一样。",
   "vn": "Anh ta cố tình không nhìn tôi, như thể không quen biết."
  },
  "items": [
   {
    "word": "刻意 kèyì",
    "points": [
     "Nhấn sự DỒN TÂM SỨC, tính toán kỹ, cố công (sách: 用上全部心思) — kết quả thường thành gượng gạo, thiếu tự nhiên.",
     "Hay đi với: 刻意追求, 刻意模仿, 刻意安排, 刻意营造, 刻意强求; sắc thái văn viết.",
     "Đối tượng có thể là việc tốt hoặc trung tính (刻意练习 — luyện tập có chủ đích); 太刻意了 = gượng quá."
    ],
    "ex": [
     {
      "zh": "写作文不必刻意追求华丽的词语，把意思说清楚最重要。",
      "vn": "Viết văn không cần cố công chạy theo từ ngữ hoa mỹ, nói rõ ý mới là quan trọng nhất."
     },
     {
      "zh": "这场“偶遇”其实是朋友们刻意安排的。",
      "vn": "Cuộc “tình cờ gặp” này thật ra là do bạn bè cố tình sắp đặt."
     }
    ]
   },
   {
    "word": "故意 gùyì",
    "points": [
     "Nhấn việc BIẾT RÕ mà vẫn làm — thường là việc KHÔNG NÊN làm, gây hại, trêu chọc (故意伤人, 故意捣乱).",
     "Khẩu ngữ – văn viết đều dùng; đối lập với 不是故意的 (không cố ý) — câu xin lỗi rất thường gặp.",
     "Không mang nghĩa “dồn tâm sức, cố công”; không nói 故意追求完美."
    ],
    "ex": [
     {
      "zh": "对不起，我不是故意弄坏你的耳机的。",
      "vn": "Xin lỗi, tớ không cố ý làm hỏng tai nghe của cậu."
     },
     {
      "zh": "有的卖家故意把旧货说成新货，欺骗买家。",
      "vn": "Có người bán cố tình nói hàng cũ là hàng mới để lừa người mua."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "他＿＿把球踢到我身上，还假装没看见。",
    "options": [
     "刻意",
     "故意"
    ],
    "answer": 1,
    "why": "Việc xấu, trêu chọc, biết mà vẫn làm → 故意."
   },
   {
    "sentence": "真正的优雅不是＿＿模仿出来的。",
    "options": [
     "刻意",
     "故意"
    ],
    "answer": 0,
    "why": "Dồn sức bắt chước, kết quả gượng gạo → 刻意模仿 (cụm cố định)."
   },
   {
    "sentence": "妈妈，我真的不是＿＿打碎杯子的。",
    "options": [
     "刻意",
     "故意"
    ],
    "answer": 1,
    "why": "Câu thanh minh 不是故意的 — chỉ dùng 故意."
   },
   {
    "sentence": "这家店的装修看起来很自然，没有＿＿营造复古的感觉。",
    "options": [
     "刻意",
     "故意"
    ],
    "answer": 0,
    "why": "营造 không khí bằng tâm sức, tính toán → 刻意营造; không phải việc xấu nên không dùng 故意."
   }
  ]
 },
 {
  "pair": "提纯 — 提炼",
  "same": "Đều có chữ 提 (rút ra), đều là quá trình xử lý vật chất bằng phương pháp hoá – lý; bài khoá dùng cả hai cho cùng một việc: 从中提纯了32公斤黄金 / 从旧手机里提炼真金.",
  "sameEx": {
   "zh": "工厂从回收的旧电池中提纯／提炼出了不少金属。",
   "vn": "Nhà máy đã tinh chế / chiết xuất được không ít kim loại từ pin cũ thu hồi."
  },
  "items": [
   {
    "word": "提纯 tíchún",
    "points": [
     "Nhấn KẾT QUẢ: làm cho chất trở nên NGUYÊN CHẤT, loại bỏ tạp chất (sách: 除去杂质，使变成纯净).",
     "Chỉ dùng nghĩa đen, phạm vi hoá học – công nghiệp: 提纯黄金, 提纯药物, 提纯盐.",
     "Tân ngữ thường là chính chất cần làm sạch."
    ],
    "ex": [
     {
      "zh": "这种金属要经过三次提纯才能用来做芯片。",
      "vn": "Loại kim loại này phải tinh chế ba lần mới dùng làm chip được."
     },
     {
      "zh": "提纯以后，药物的效果明显好多了。",
      "vn": "Sau khi tinh chế, hiệu quả của thuốc rõ ràng tốt hơn nhiều."
     }
    ]
   },
   {
    "word": "提炼 tíliàn",
    "points": [
     "Nhấn QUÁ TRÌNH: rút LẤY thứ cần thiết ra từ nguyên liệu (从石油中提炼汽油).",
     "Có nghĩa BÓNG rất hay dùng: khái quát, đúc rút (提炼观点, 提炼主题, 提炼经验) — 提纯 không có nghĩa này.",
     "Hay gặp khung 从 A 中提炼（出）B."
    ],
    "ex": [
     {
      "zh": "读完这篇文章，请提炼出三个关键词。",
      "vn": "Đọc xong bài này, hãy rút ra ba từ khoá."
     },
     {
      "zh": "人们很早就学会了从海水中提炼食盐。",
      "vn": "Con người từ rất sớm đã biết chiết xuất muối ăn từ nước biển."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "这位作家善于从日常生活中＿＿创作素材。",
    "options": [
     "提纯",
     "提炼"
    ],
    "answer": 1,
    "why": "Nghĩa bóng “đúc rút, khai thác chất liệu” → chỉ 提炼."
   },
   {
    "sentence": "实验室的任务是把这种蛋白质＿＿到99%以上。",
    "options": [
     "提纯",
     "提炼"
    ],
    "answer": 0,
    "why": "Làm cho đạt độ nguyên chất 99% → nhấn kết quả “thuần” → 提纯."
   },
   {
    "sentence": "开会以后，请把大家的意见＿＿成几条建议。",
    "options": [
     "提纯",
     "提炼"
    ],
    "answer": 1,
    "why": "Khái quát ý kiến thành kiến nghị → nghĩa bóng của 提炼."
   },
   {
    "sentence": "从原油中＿＿出来的汽油，还要经过很多道工序才能出售。",
    "options": [
     "提纯",
     "提炼"
    ],
    "answer": 1,
    "why": "Rút xăng (thứ cần) ra từ dầu thô → 从……中提炼出来."
   }
  ]
 },
 {
  "pair": "拓展 — 扩大",
  "same": "Đều có nghĩa làm cho rộng ra, lớn ra; đều là động từ mang tân ngữ; 拓展视野 ≈ 扩大视野 (mở rộng tầm nhìn) — bài 趁热打铁 二 câu 2 có cả hai phương án.",
  "sameEx": {
   "zh": "多读书、多旅行，能拓展／扩大我们的视野。",
   "vn": "Đọc nhiều, đi nhiều có thể mở rộng tầm nhìn của chúng ta."
  },
  "items": [
   {
    "word": "拓展 tuòzhǎn",
    "points": [
     "Nhấn MỞ RA cái MỚI, khai phá hướng mới, lĩnh vực mới (sách: 开拓，发展).",
     "Hay đi với: 拓展业务, 拓展市场, 拓展思路, 拓展空间, 拓展“新线下”; sắc thái văn viết, tích cực.",
     "Không dùng cho những thứ tiêu cực tăng lên (không nói 拓展影响 theo nghĩa xấu, 拓展差距)."
    ],
    "ex": [
     {
      "zh": "这家书店在卖书之外，还拓展了咖啡和文创业务。",
      "vn": "Hiệu sách này ngoài bán sách còn mở rộng thêm mảng cà phê và sản phẩm sáng tạo văn hoá."
     },
     {
      "zh": "参加讨论能帮我们拓展思路。",
      "vn": "Tham gia thảo luận giúp chúng ta mở rộng hướng suy nghĩ."
     }
    ]
   },
   {
    "word": "扩大 kuòdà",
    "points": [
     "Nhấn QUY MÔ, PHẠM VI, số lượng tăng lên (to hơn, nhiều hơn cái đang có).",
     "Hay đi với: 扩大规模, 扩大范围, 扩大生产, 扩大影响, 扩大差距.",
     "Dùng được cả cho điều tiêu cực: 差距扩大了 (khoảng cách nới rộng), 扩大损失."
    ],
    "ex": [
     {
      "zh": "工厂决定明年扩大生产规模。",
      "vn": "Nhà máy quyết định năm sau mở rộng quy mô sản xuất."
     },
     {
      "zh": "城乡收入差距如果继续扩大，会带来很多社会问题。",
      "vn": "Nếu chênh lệch thu nhập thành thị – nông thôn tiếp tục nới rộng, sẽ kéo theo nhiều vấn đề xã hội."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "为了减少损失，公司决定不再＿＿生产规模。",
    "options": [
     "拓展",
     "扩大"
    ],
    "answer": 1,
    "why": "Quy mô sản xuất to thêm → 扩大规模."
   },
   {
    "sentence": "他们在网上卖了几年货以后，又开始＿＿线下业务。",
    "options": [
     "拓展",
     "扩大"
    ],
    "answer": 0,
    "why": "Mở ra mảng MỚI (ngoại tuyến) → 拓展业务."
   },
   {
    "sentence": "贫富差距不断＿＿，引起了社会的关注。",
    "options": [
     "拓展",
     "扩大"
    ],
    "answer": 1,
    "why": "Điều tiêu cực tăng lên → chỉ dùng 扩大."
   },
   {
    "sentence": "这门课的目的是＿＿学生的思维空间，培养创新能力。",
    "options": [
     "拓展",
     "扩大"
    ],
    "answer": 0,
    "why": "Khai mở không gian tư duy, hướng mới → 拓展（思维）空间; 拓展 tích cực, “khai phá”."
   }
  ]
 }
];

var hvBridgeData = {
 "easy": [
  {
   "zh": "荒漠",
   "hv": "hoang mạc",
   "vn": "hoang mạc",
   "note": "Trùng khít: 荒漠化 = sa mạc hoá."
  },
  {
   "zh": "零部件",
   "hv": "linh bộ kiện",
   "vn": "linh kiện",
   "note": "Tiếng Việt rút gọn thành “linh kiện”."
  },
  {
   "zh": "寿命",
   "hv": "thọ mệnh",
   "vn": "tuổi thọ",
   "note": "Nói “tuổi thọ”: 使用寿命 = tuổi thọ sử dụng."
  },
  {
   "zh": "变迁",
   "hv": "biến thiên",
   "vn": "đổi thay, biến đổi",
   "note": "Như “bao cuộc biến thiên” trong văn chương; 社会变迁 = đổi thay xã hội."
  },
  {
   "zh": "邻国",
   "hv": "lân quốc",
   "vn": "nước láng giềng",
   "note": "Văn cũ có “lân bang”; nay nói “nước láng giềng”."
  },
  {
   "zh": "提炼",
   "hv": "đề luyện",
   "vn": "tinh luyện, chiết xuất",
   "note": "Gần “tinh luyện”; nghĩa bóng: đúc kết."
  },
  {
   "zh": "专项",
   "hv": "chuyên hạng",
   "vn": "chuyên đề",
   "note": "专项检查 = kiểm tra chuyên đề."
  },
  {
   "zh": "可贵",
   "hv": "khả quý",
   "vn": "đáng quý",
   "note": "难能可贵 = thật đáng quý."
  },
  {
   "zh": "触",
   "hv": "xúc",
   "vn": "chạm, tiếp xúc",
   "note": "Như tiếp xúc (接触), xúc giác (触觉)."
  },
  {
   "zh": "世代",
   "hv": "thế đại",
   "vn": "thế hệ; đời đời",
   "note": "Z世代 = thế hệ Z (chữ cái đứng trước)."
  },
  {
   "zh": "运营商",
   "hv": "vận doanh thương",
   "vn": "nhà mạng, nhà vận hành",
   "note": "运营 ≈ vận hành – kinh doanh."
  },
  {
   "zh": "挖掘",
   "hv": "oạt quật",
   "vn": "đào bới, khai thác",
   "note": "Âm Hán Việt không dùng; 掘 cũng trong 发掘 (khai quật)."
  }
 ],
 "idiom": [
  {
   "zh": "何去何从",
   "hv": "hà khứ hà tòng",
   "vn": "đi đâu về đâu",
   "note": "何 = gì, nào; 去 = bỏ; 从 = theo."
  },
  {
   "zh": "囊中羞涩",
   "hv": "nang trung tu sáp",
   "vn": "túi tiền eo hẹp, hẻo túi",
   "note": "Cái túi cũng “ngượng” vì rỗng — nói tránh chuyện thiếu tiền."
  },
  {
   "zh": "显而易见",
   "hv": "hiển nhi dị kiến",
   "vn": "rõ như ban ngày",
   "note": "Đã học ở 顶石 Bài 3."
  },
  {
   "zh": "喜新厌旧",
   "hv": "hỉ tân yếm cựu",
   "vn": "có mới nới cũ",
   "note": "Tiếng Việt có thành ngữ tương ứng gần như khít."
  },
  {
   "zh": "有案可稽",
   "hv": "hữu án khả kê",
   "vn": "có hồ sơ để tra",
   "note": "稽 = tra xét, đọc jī."
  },
  {
   "zh": "一视同仁",
   "hv": "nhất thị đồng nhân",
   "vn": "đối xử như nhau",
   "note": "Tiếng Việt dùng nguyên âm Hán Việt “nhất thị đồng nhân”."
  },
  {
   "zh": "坐井观天",
   "hv": "toạ tỉnh quan thiên",
   "vn": "ếch ngồi đáy giếng",
   "note": "Cùng hình ảnh cái giếng."
  },
  {
   "zh": "宁缺毋滥",
   "hv": "ninh khuyết vô lạm",
   "vn": "thà thiếu chứ không lấy bừa",
   "note": "Hay đi với 严把质量关."
  }
 ],
 "trap": [
  {
   "zh": "视角",
   "hv": "thị giác",
   "vn": "góc nhìn",
   "warn": "BẪY: “thị giác” của tiếng Việt là giác quan nhìn (= 视觉 shìjué). 视角 (角 = góc) là GÓC NHÌN: 换个视角."
  },
  {
   "zh": "电信",
   "hv": "điện tín",
   "vn": "viễn thông",
   "warn": "BẪY: “điện tín” tiếng Việt = bức điện báo. 电信 là cả ngành viễn thông: 电信运营商, 电信诈骗."
  },
  {
   "zh": "追溯",
   "hv": "truy tố",
   "vn": "truy nguyên, truy xuất nguồn gốc",
   "warn": "BẪY: “truy tố” tiếng Việt = đưa ra xét xử (起诉). 追溯 chỉ là ngược về nguồn gốc: 可以追溯到唐朝."
  },
  {
   "zh": "亩",
   "hv": "mẫu",
   "vn": "mẫu (≈ 666,7 m²)",
   "warn": "BẪY: 亩 Trung Quốc chỉ ≈ 667 m², nhỏ hơn nhiều so với mẫu ruộng Việt Nam (mẫu Bắc Bộ khoảng 3.600 m²). Dịch số liệu nên giữ “mu” hoặc quy ra héc-ta."
  },
  {
   "zh": "廉价",
   "hv": "liêm giá",
   "vn": "giá rẻ",
   "warn": "廉 ở đây là RẺ, không phải “liêm khiết”. Có khi mang ý chê “rẻ tiền”: 廉价的同情."
  },
  {
   "zh": "命门",
   "hv": "mệnh môn",
   "vn": "tử huyệt",
   "warn": "Đông y Việt Nam có huyệt Mệnh môn; nghĩa bóng tiếng Trung = tử huyệt, điểm sống còn: 信任是闲置交易的命门."
  },
  {
   "zh": "风尚",
   "hv": "phong thượng",
   "vn": "trào lưu, nếp sống",
   "warn": "Không phải “cao thượng”. 风尚 = nếp sống / trào lưu thịnh hành (thường nghĩa tốt): 社会新风尚."
  },
  {
   "zh": "庆幸",
   "hv": "khánh hạnh",
   "vn": "mừng vì may mắn",
   "warn": "Không phải “chúc mừng” (庆祝). 庆幸 = thấy may vì thoát điều xấu: 值得庆幸的是……."
  },
  {
   "zh": "刻意",
   "hv": "khắc ý",
   "vn": "cố tình, cố công",
   "warn": "刻 ở đây không phải “khắc chạm”; 刻意 = dồn hết tâm tư, thường thành gượng ép: 太刻意了."
  }
 ]
};

var matchData = [
 {
  "left": "挖掘",
  "right": "潜在价值"
 },
 {
  "left": "拓展",
  "right": "海外市场"
 },
 {
  "left": "严把",
  "right": "质量关"
 },
 {
  "left": "延长",
  "right": "使用寿命"
 },
 {
  "left": "缔造",
  "right": "商业传奇"
 },
 {
  "left": "提炼",
  "right": "中心思想"
 },
 {
  "left": "撮合",
  "right": "买卖双方"
 },
 {
  "left": "追溯",
  "right": "产品来源"
 },
 {
  "left": "转卖",
  "right": "闲置物品"
 },
 {
  "left": "换算成",
  "right": "人民币"
 },
 {
  "left": "治理",
  "right": "荒漠化土地"
 },
 {
  "left": "展开",
  "right": "专项行动"
 }
];

var fillData = [
 {
  "pre": "如今，自带水杯、少用一次性餐具，已经成为不少年轻人的",
  "blank": "风尚",
  "post": "。",
  "hint": "(trào lưu, nếp sống)",
  "ans": "风尚",
  "exp": "成为 + 年轻人的风尚 — nếp sống tốt đang thịnh hành."
 },
 {
  "pre": "搬家的时候，我在",
  "blank": "抽屉",
  "post": "最里面找到了三部早就不用的旧手机。",
  "hint": "(ngăn kéo)",
  "ans": "抽屉",
  "exp": "在抽屉最里面 — ở tận cùng ngăn kéo; hình ảnh đồ để không bị bỏ quên."
 },
 {
  "pre": "越南的",
  "blank": "邻国",
  "post": "柬埔寨也有很多年轻人喜欢在网上买二手衣服。",
  "hint": "(nước láng giềng)",
  "ans": "邻国",
  "exp": "越南的邻国 + 柬埔寨 (đồng vị ngữ)."
 },
 {
  "pre": "这次比赛，他一个人就拿了三枚",
  "blank": "奖牌",
  "post": "，其中两枚是金牌。",
  "hint": "(huy chương)",
  "ans": "奖牌",
  "exp": "Lượng từ 枚 + 奖牌; 金牌 là một loại 奖牌."
 },
 {
  "pre": "同一件事，换个",
  "blank": "视角",
  "post": "看，也许就没那么让人生气了。",
  "hint": "(góc nhìn)",
  "ans": "视角",
  "exp": "换个视角 = đổi góc nhìn (không phải “thị giác”)."
 },
 {
  "pre": "这家网店主要卖",
  "blank": "廉价",
  "post": "的生活用品，很受学生欢迎。",
  "hint": "(giá rẻ)",
  "ans": "廉价",
  "exp": "廉价 + 的 + 生活用品 — làm định ngữ."
 },
 {
  "pre": "经常给电池充得太满，会缩短手机电池的",
  "blank": "寿命",
  "post": "。",
  "hint": "(tuổi thọ)",
  "ans": "寿命",
  "exp": "缩短 + 电池的寿命."
 },
 {
  "pre": "如果卖家收了钱却迟迟不发货，就属于不",
  "blank": "履约",
  "post": "。",
  "hint": "(thực hiện cam kết)",
  "ans": "履约",
  "exp": "不履约 = không thực hiện cam kết / hợp đồng (≈ 违约)."
 },
 {
  "pre": "一次严重的数据泄露，就可能让用户对平台的信任彻底",
  "blank": "坍塌",
  "post": "。",
  "hint": "(sụp đổ)",
  "ans": "坍塌",
  "exp": "信任 + 坍塌 — nghĩa bóng như bài khoá."
 },
 {
  "pre": "",
  "blank": "庆幸",
  "post": "的是，那次车祸中没有人受重伤。",
  "hint": "(mừng vì may)",
  "ans": "庆幸",
  "exp": "Khung 值得庆幸的是 có thể rút gọn: 庆幸的是…… = may mà …."
 },
 {
  "pre": "在困难面前不放弃，这种精神十分",
  "blank": "可贵",
  "post": "。",
  "hint": "(đáng quý)",
  "ans": "可贵",
  "exp": "精神 + 十分可贵 — 可贵 hay đi với phẩm chất."
 },
 {
  "pre": "出国旅行前，最好先把越南盾",
  "blank": "换算",
  "post": "成当地货币，心里有个数。",
  "hint": "(quy đổi)",
  "ans": "换算",
  "exp": "把 A 换算成 B."
 },
 {
  "pre": "这家公司在国内站稳以后，开始向海外",
  "blank": "拓展",
  "post": "业务。",
  "hint": "(mở rộng)",
  "ans": "拓展",
  "exp": "向海外拓展业务 — mở hướng mới."
 },
 {
  "pre": "这些老照片记录了一个小渔村几十年来的",
  "blank": "变迁",
  "post": "。",
  "hint": "(đổi thay)",
  "ans": "变迁",
  "exp": "几十年来的变迁 — thay đổi lớn qua thời gian dài."
 }
];

var sortData = [
 {
  "words": [
   "我们",
   "应该",
   "让",
   "闲置物品",
   "流通",
   "起来",
   "。"
  ],
  "ans": "我们应该让闲置物品流通起来。",
  "audio": "我们应该让闲置物品流通起来。"
 },
 {
  "words": [
   "这个",
   "平台",
   "向来",
   "重视",
   "用户的",
   "隐私",
   "。"
  ],
  "ans": "这个平台向来重视用户的隐私。",
  "audio": "这个平台向来重视用户的隐私。"
 },
 {
  "words": [
   "他",
   "铁了心",
   "要",
   "把",
   "旧家具",
   "都",
   "卖掉",
   "。"
  ],
  "ans": "他铁了心要把旧家具都卖掉。",
  "audio": "他铁了心要把旧家具都卖掉。"
 },
 {
  "words": [
   "二手市场",
   "的",
   "发展",
   "逐渐",
   "趋于",
   "成熟",
   "。"
  ],
  "ans": "二手市场的发展逐渐趋于成熟。",
  "audio": "二手市场的发展逐渐趋于成熟。"
 },
 {
  "words": [
   "她",
   "一连",
   "退了",
   "三次",
   "货",
   "。"
  ],
  "ans": "她一连退了三次货。",
  "audio": "她一连退了三次货。"
 },
 {
  "words": [
   "这种",
   "做法",
   "在",
   "我们",
   "学校",
   "尚属",
   "首次",
   "。"
  ],
  "ans": "这种做法在我们学校尚属首次。",
  "audio": "这种做法在我们学校尚属首次。"
 },
 {
  "words": [
   "很多",
   "大学生",
   "囊中羞涩",
   "，",
   "只能",
   "买",
   "二手书",
   "。"
  ],
  "ans": "很多大学生囊中羞涩，只能买二手书。",
  "audio": "很多大学生囊中羞涩，只能买二手书。"
 },
 {
  "words": [
   "商家",
   "利用了",
   "消费者",
   "喜新厌旧",
   "的",
   "心理",
   "。"
  ],
  "ans": "商家利用了消费者喜新厌旧的心理。",
  "audio": "商家利用了消费者喜新厌旧的心理。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "这家二手书店决定把业务＿＿＿到网上，开一家网店。",
  "opts": [
   "扩大",
   "拓展",
   "展开",
   "开展"
  ],
  "ans": 1,
  "exp": "Mở ra mảng mới (lên mạng) → 拓展业务 + 到. 扩大 nhấn quy mô to thêm; 展开 / 开展 = triển khai hoạt động, không đi với 到网上."
 },
 {
  "wrong": "他小时候常常＿＿＿把妹妹的玩具藏起来，让她着急。",
  "opts": [
   "故意",
   "刻意",
   "特意",
   "专门"
  ],
  "ans": 0,
  "exp": "Trêu chọc, việc không nên làm → 故意. 刻意 = dồn sức cố công; 特意 = đặc biệt vì ai (nghĩa tốt); 专门 = chuyên để."
 },
 {
  "wrong": "这篇文章的观点是从大量调查数据中＿＿＿出来的。",
  "opts": [
   "提纯",
   "提炼",
   "提高",
   "提起"
  ],
  "ans": 1,
  "exp": "Đúc rút quan điểm (nghĩa bóng) → 提炼. 提纯 chỉ nghĩa đen (làm nguyên chất)."
 },
 {
  "wrong": "随着城市化的发展，这个小镇发生了巨大的＿＿＿。",
  "opts": [
   "变动",
   "迁移",
   "变迁",
   "搬迁"
  ],
  "ans": 2,
  "exp": "Thay đổi lớn qua thời gian của một nơi → 变迁. 迁移 / 搬迁 = dời chỗ ở; 变动 = biến động (nhân sự, con số)."
 },
 {
  "wrong": "为了建水电站，这几个村子的居民都＿＿＿到了新的地方。",
  "opts": [
   "变迁",
   "搬迁",
   "变化",
   "迁就"
  ],
  "ans": 1,
  "exp": "Người dân dời đi nơi khác → 搬迁 (hoặc 迁移). 变迁 không dùng cho việc dân chuyển chỗ ở; 迁就 = nhân nhượng."
 },
 {
  "wrong": "考古学家发现，这座古城的历史可以＿＿＿到三千年前。",
  "opts": [
   "追求",
   "追溯",
   "追问",
   "追究"
  ],
  "ans": 1,
  "exp": "Ngược về thời điểm trong quá khứ → 追溯到. 追究 = truy cứu (trách nhiệm); 追问 = gặng hỏi; 追求 = theo đuổi."
 },
 {
  "wrong": "老师对待学生＿＿＿公平，从不因为成绩好坏区别对待。",
  "opts": [
   "将来",
   "向来",
   "往来",
   "后来"
  ],
  "ans": 1,
  "exp": "Thói quen từ xưa tới nay → 向来. 往来 = qua lại; 后来 = về sau (kể chuyện quá khứ); 将来 = tương lai."
 },
 {
  "wrong": "今天的气温＿＿＿了历史同期的最高纪录。",
  "opts": [
   "超乎",
   "超过",
   "超越",
   "超出了想象"
  ],
  "ans": 1,
  "exp": "So với một con số / kỷ lục cụ thể → 超过. 超乎 chỉ đi với 想象 / 寻常 / 预期 / 意料."
 },
 {
  "wrong": "信息安全是网络支付的＿＿＿，一旦出问题，后果不堪设想。",
  "opts": [
   "命运",
   "命门",
   "生命",
   "使命"
  ],
  "ans": 1,
  "exp": "Chỗ hệ trọng nhất, dễ chết người → 命门 (tử huyệt). 使命 = sứ mệnh; 命运 = số phận."
 },
 {
  "wrong": "警方展开了打击电信诈骗的＿＿＿行动。",
  "opts": [
   "专门",
   "专项",
   "专业",
   "专心"
  ],
  "ans": 1,
  "exp": "Định ngữ chỉ chiến dịch chuyên đề → 专项行动. 专门 thường là phó từ (专门来看你); 专业 = chuyên ngành."
 },
 {
  "wrong": "媒人从中＿＿＿，两个年轻人终于走到了一起。",
  "opts": [
   "撮合",
   "组合",
   "配合",
   "结合"
  ],
  "ans": 0,
  "exp": "Làm mối, kéo hai người lại → 撮合. 配合 = phối hợp; 结合 = kết hợp / kết duyên (chủ ngữ là đôi trai gái); 组合 = tổ hợp."
 },
 {
  "wrong": "大雨过后，山区有一段公路发生了＿＿＿，交通暂时中断。",
  "opts": [
   "坍塌",
   "倒闭",
   "失败",
   "崩溃"
  ],
  "ans": 0,
  "exp": "Công trình đổ sập → 坍塌. 倒闭 = (công ty) phá sản; 崩溃 = suy sụp (tinh thần, hệ thống)."
 },
 {
  "wrong": "他一个人在外地打拼，每个月还给父母寄钱，这份孝心非常＿＿＿。",
  "opts": [
   "宝贵",
   "可贵",
   "贵重",
   "昂贵"
  ],
  "ans": 1,
  "exp": "Phẩm chất, tấm lòng đáng quý → 可贵. 宝贵 hay đi với thời gian, kinh nghiệm; 贵重 = (đồ vật) quý giá; 昂贵 = đắt."
 },
 {
  "wrong": "这块地有两＿＿＿，种的都是蔬菜。",
  "opts": [
   "米",
   "亩",
   "平方",
   "公里"
  ],
  "ans": 1,
  "exp": "Lượng từ đo ruộng đất → 亩 (≈ 667 m²). 米 = mét (dài); 平方 phải nói 平方米; 公里 = cây số."
 }
];

var translateData = [
 {
  "vi": "Cùng một món đồ, bạn coi là rác thì người khác có thể coi là báu vật; nói cách khác, đồ cũ cũng có giá trị của nó.",
  "zh": "同样的东西，你视为垃圾，别人可能视为宝贝；换言之，旧物也有它的价值。",
  "py": "Tóngyàng de dōngxi, nǐ shìwéi lājī, biérén kěnéng shìwéi bǎobèi; huànyánzhī, jiù wù yě yǒu tā de jiàzhí.",
  "goiY": [
   "视为",
   "换言之",
   "宝贝"
  ],
  "giai": "把……视为 (顶石 Bài 7) rút gọn thành 视为; 换言之 dẫn câu rút ra bản chất."
 },
 {
  "vi": "Ở thành phố chúng tôi, mở chợ đồ cũ ngay trong khuôn viên trường đại học vẫn còn là lần đầu.",
  "zh": "在大学校园里开二手市集，这在我们市尚属首次。",
  "py": "Zài dàxué xiàoyuán lǐ kāi èrshǒu shìjí, zhè zài wǒmen shì shàngshǔ shǒucì.",
  "goiY": [
   "尚属首次",
   "二手市集"
  ],
  "giai": "Khung 这在……尚属首次; “chợ đồ cũ” = 二手市集 / 跳蚤市场."
 },
 {
  "vi": "Mấy năm nay, cơn sốt hộp mù dần lắng xuống, người tiêu dùng cũng dần trở nên lý trí.",
  "zh": "这几年，盲盒热渐渐降温，消费者也逐渐趋于理性。",
  "py": "Zhè jǐ nián, mánghé rè jiànjiàn jiàngwēn, xiāofèizhě yě zhújiàn qūyú lǐxìng.",
  "goiY": [
   "盲盒",
   "趋于理性",
   "降温"
  ],
  "giai": "“cơn sốt … lắng xuống” = ……热降温; “dần trở nên lý trí” = 逐渐趋于理性."
 },
 {
  "vi": "Niềm tin xưa nay vẫn là tử huyệt của mua bán đồ cũ, vì vậy nền tảng phải siết chặt khâu chất lượng.",
  "zh": "信任向来是二手交易的命门，所以平台必须严把质量关。",
  "py": "Xìnrèn xiànglái shì èrshǒu jiāoyì de mìngmén, suǒyǐ píngtái bìxū yán bǎ zhìliàng guān.",
  "goiY": [
   "向来",
   "命门",
   "严把……关"
  ],
  "giai": "Ba trọng điểm của bài trong một câu; “tử huyệt” = 命门."
 },
 {
  "vi": "Lúc mua thì “nói mua là mua”, đến khi không dùng nữa lại không biết nên xử lý ra sao — đồ để không trong nhà ngày càng nhiều.",
  "zh": "买的时候“说买就买”，不用的时候又不知道该何去何从，家里的闲置物品越来越多。",
  "py": "Mǎi de shíhou “shuō mǎi jiù mǎi”, búyòng de shíhou yòu bù zhīdao gāi héqù-hécóng, jiāli de xiánzhì wùpǐn yuèláiyuè duō.",
  "goiY": [
   "说买就买",
   "何去何从",
   "闲置物品"
  ],
  "giai": "“không biết nên xử lý ra sao” dùng 不知该何去何从 (đồ vật đi về đâu) — cách nói văn vẻ của bài khoá."
 },
 {
  "vi": "Mấy năm mới đi làm túi tiền eo hẹp, cô ấy liên tiếp mua mấy món đồ nội thất cũ trên mạng, vừa tiết kiệm vừa thân thiện với môi trường.",
  "zh": "刚工作那几年囊中羞涩，她一连在网上买了几件二手家具，既省钱又环保。",
  "py": "Gāng gōngzuò nà jǐ nián nángzhōng-xiūsè, tā yìlián zài wǎngshang mǎi le jǐ jiàn èrshǒu jiājù, jì shěng qián yòu huánbǎo.",
  "goiY": [
   "囊中羞涩",
   "一连",
   "既……又……"
  ],
  "giai": "一连 + V了 + số lượng; 既……又…… nối hai lợi ích."
 }
];

var translateDataRev = [
 {
  "vi": "Mua đồ cũ cũng là một cách sống: nó dạy ta rằng dùng quan trọng hơn sở hữu.",
  "zh": "买二手货也是一种生活方式：它让我们明白，使用比占有更重要。",
  "py": "Mǎi èrshǒuhuò yě shì yì zhǒng shēnghuó fāngshì: tā ràng wǒmen míngbai, shǐyòng bǐ zhànyǒu gèng zhòngyào.",
  "goiY": [
   "生活方式 = cách sống",
   "占有 = sở hữu, chiếm hữu"
  ],
  "giai": "Dịch 让我们明白 là “dạy ta rằng / giúp ta hiểu rằng” tự nhiên hơn “khiến chúng ta hiểu”."
 },
 {
  "vi": "Đừng để đồ còn dùng được nằm ngủ yên trong ngăn kéo mãi.",
  "zh": "别让还能用的东西一直在抽屉里沉睡。",
  "py": "Bié ràng hái néng yòng de dōngxi yìzhí zài chōuti lǐ chénshuì.",
  "goiY": [
   "沉睡 = ngủ yên",
   "一直 = mãi"
  ],
  "giai": "沉睡 nghĩa bóng → “nằm ngủ yên”, giữ được hình ảnh của bài khoá."
 },
 {
  "vi": "Lợi ích của kinh tế đồ cũ ai cũng thấy, nhưng vấn đề niềm tin cũng không thể xem nhẹ.",
  "zh": "闲置经济的好处显而易见，但信任问题也不容忽视。",
  "py": "Xiánzhì jīngjì de hǎochù xiǎn'éryìjiàn, dàn xìnrèn wèntí yě bùróng hūshì.",
  "goiY": [
   "显而易见 = ai cũng thấy",
   "不容忽视 = không thể xem nhẹ"
  ],
  "giai": "显而易见 dịch “ai cũng thấy / rõ ràng” thay vì “hiển nhiên dễ thấy” (Hán Việt cứng)."
 },
 {
  "vi": "Từ khi có ứng dụng này, tôi đã bán liền hơn chục món đồ không dùng tới.",
  "zh": "自从有了这个应用，我一连卖掉了十几件用不上的东西。",
  "py": "Zìcóng yǒu le zhège yìngyòng, wǒ yìlián màidiào le shíjǐ jiàn yòng bu shàng de dōngxi.",
  "goiY": [
   "一连 = liền",
   "用不上 = không dùng tới"
  ],
  "giai": "十几件 = hơn chục món; 一连 dịch “liền”."
 },
 {
  "vi": "Doanh số của sàn đồ cũ năm nay vượt xa dự kiến.",
  "zh": "今年二手平台的销售额远远超乎预期。",
  "py": "Jīnnián èrshǒu píngtái de xiāoshòu'é yuǎnyuǎn chāohū yùqī.",
  "goiY": [
   "超乎预期 = vượt dự kiến",
   "销售额 = doanh số"
  ],
  "giai": "远远 = “xa”, ghép thành “vượt xa”."
 }
];

var writingData = {
 "kieu": "sgk",
 "soChu": 800,
 "capDo": "顶石中文 · cao cấp",
 "tieuDe": "扶贫先扶志，致富靠双手",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "huongDan": {
  "tieuDe": "Viết nghị luận có dẫn chứng kể diễn biến (描述事情的发展过程) — 妙笔生花 写作（一）",
  "gioiThieu": "Đề 写作（一） của phần 学以致用 đơn vị 7 (经济篇) yêu cầu em TỰ ĐẶT ĐẦU ĐỀ, bàn về việc làm sao khơi dậy tính chủ động của người dân để họ thoát nghèo, làm giàu bằng đôi tay cần cù (không dưới 800 chữ). Kỹ năng viết mà đơn vị này dạy (mục 从句段到篇章) là 描述事情的发展过程 — kể lại diễn biến một sự việc bằng các từ chỉ thời gian và trình tự: (1) từ chỉ thời gian: 一年前, 2020年年底, 几天之后, 过了几个月, 有一天, 这个时候, 此时, 当时, 若干年前; (2) bắt đầu sự việc: 刚开始的时候, 一开始, 最初, 起先, 起初; (3) trình tự trước sau: 以后, 自此以后, 从那以后, 此后, 随后, 后来, 于是, 接着, 最后, 终于, 最终; (4) việc sau xảy ra ngay sau việc trước: 一……就……, 不一会儿, 不久, 马上, 突然, 随即. Sách cho ví dụ kể quá trình cải cách thể chế kinh tế 1978–1992 bằng chuỗi 最初……；之后……；不久……；……进一步……；最终……，自此以后……. Kinh nghiệm của cô: bài nghị luận về thoát nghèo rất dễ thành khẩu hiệu sáo rỗng. Muốn thuyết phục, hãy kể MỘT câu chuyện cụ thể (một ngôi làng, một hộ gia đình) theo đúng trình tự thời gian bằng các từ nối trên, rồi từ câu chuyện rút ra luận điểm. Chủ đề này liên quan chính sách của Trung Quốc — viết khách quan, nói về Việt Nam thì chừng mực (据我了解, 在一些地方).",
  "buoc": [
   "Hiểu đề và đặt đầu đề: đề nói “外力” (hỗ trợ từ bên ngoài: vốn, cán bộ, chính sách) là chưa đủ; trọng tâm là 主观能动性 — tính chủ động, ý chí tự vươn lên của người dân. Đầu đề nên ngắn, nêu luận điểm: 扶贫先扶志，致富靠双手 / 授人以鱼，不如授人以渔 / 让“要我脱贫”变成“我要脱贫”.",
   "Mở bài (khoảng 120 chữ): dẫn từ tư liệu của đề (2020 là năm khép lại kế hoạch giảm nghèo, nhiều vùng đã thoát nghèo nhờ hỗ trợ), rồi chuyển ý bằng 然而 và nêu luận điểm: thoát nghèo bền vững phải dựa vào chính người dân. Có thể dùng 显而易见, 换言之 để nêu bản chất vấn đề.",
   "Thân bài 1 — câu chuyện làm dẫn chứng (khoảng 250 chữ): kể diễn biến một ngôi làng / một người bằng chuỗi từ nối của sách: 起初 / 最初 (tình trạng nghèo, tư tưởng ỷ lại) → 后来 / 于是 (một sự kiện thay đổi: được đào tạo, có người dẫn đầu) → 不久 / 随即 (kết quả bước đầu) → 最终 / 自此以后 (thay đổi lâu dài). Kết hợp ngữ pháp bài: 一连, 铁了心, 尚属首次, 超乎想象, 严把质量关, 拓展.",
   "Thân bài 2 — phân tích cách khơi dậy tính chủ động (khoảng 300 chữ, 2–3 ý, mỗi ý một đoạn có câu chủ đề): (a) 扶志: thay đổi tư tưởng, để người dân thấy hy vọng; (b) 扶智: giáo dục, đào tạo nghề, kỹ năng thương mại điện tử; (c) cơ chế: để người dân cùng góp sức, cùng hưởng lợi, có quyền tự quyết. Mỗi ý nên có một câu dẫn chứng ngắn. Dùng 之所以……是因为……, 一方面……另一方面…….",
   "Liên hệ và kết bài (khoảng 130 chữ): liên hệ nhẹ nhàng với Việt Nam hoặc nơi em biết (据我了解, 在一些地方…), không đưa số liệu không chắc chắn; kết bằng việc quay lại đầu đề, nâng ý: hỗ trợ bên ngoài là “mồi lửa”, đôi tay người dân mới là “ngọn lửa”. Tự soát: ≥ 800 chữ, có đầu đề, có đoạn kể diễn biến với ít nhất 5 từ nối thời gian, dùng ít nhất 5 cấu trúc và 8 từ mới của bài."
  ]
 },
 "de": "2020年是“十三五”规划和脱贫攻坚的收官之年，我国要实现全面建成小康社会的目标，各地区通过对口支援、干部驻村蹲点、精准扶贫等方式，使不少老少边穷地区实现了脱贫致富。然而，解决好中国的农业农村农民问题，单凭“外力”作用远远不够，要实现可持续发展，就必须调动起农民的积极性，让他们用自己的聪明智慧和勤劳双手创造美好的幸福生活。请自拟题目，谈谈如何充分激发群众的主观能动性，通过勤劳的双手脱贫致富？（不少于800字）",
 "prompt": "Năm 2020 là năm khép lại Kế hoạch 5 năm lần thứ 13 và chiến dịch xoá đói giảm nghèo; Trung Quốc đặt mục tiêu hoàn thành xây dựng toàn diện xã hội khá giả. Các địa phương bằng những cách như hỗ trợ theo cặp đối ứng, cán bộ về ở bám trụ tại thôn, giảm nghèo có mục tiêu chính xác…, đã giúp không ít vùng “cách mạng cũ, dân tộc thiểu số, biên giới, nghèo khó” thoát nghèo, làm giàu. Tuy nhiên, muốn giải quyết tốt vấn đề nông nghiệp – nông thôn – nông dân, chỉ dựa vào tác động của “ngoại lực” là còn xa mới đủ; muốn phát triển bền vững thì phải khơi dậy tính tích cực của nông dân, để họ dùng trí tuệ và đôi tay cần cù của chính mình tạo ra cuộc sống hạnh phúc tốt đẹp. Hãy tự đặt đầu đề, bàn về việc làm thế nào để khơi dậy đầy đủ tính chủ động của quần chúng, giúp họ thoát nghèo làm giàu bằng đôi tay cần cù. (Không dưới 800 chữ.)",
 "dan": [
  {
   "hoi": "“外力”和“内力”分别指什么？为什么单凭外力远远不够？",
   "goiY": "外力：资金、政策、对口支援……；内力：群众的志气、能力和积极性；换言之，……；显而易见，……"
  },
  {
   "hoi": "你知道哪个村子（或哪个人）靠自己的努力脱贫的故事？请按时间顺序讲一讲。",
   "goiY": "起初……；后来……；于是……；不久……；最终……，自此以后……　用：一连、铁了心、尚属首次、超乎想象"
  },
  {
   "hoi": "怎样才能改变“等、靠、要”的想法，让群众有脱贫的志气？",
   "goiY": "扶贫先扶志；让大家看到身边的榜样；之所以……，是因为……"
  },
  {
   "hoi": "教育、培训和新技术（比如电商、直播）在脱贫中起什么作用？",
   "goiY": "扶贫先扶智；授人以鱼不如授人以渔；拓展销路、挖掘特色、严把质量关"
  },
  {
   "hoi": "在你的国家或你了解的地方，有没有类似的做法？你的结论是什么？",
   "goiY": "据我了解，在越南的一些地方……；总而言之，外力是……，双手才是……"
  }
 ],
 "tuNen": [
  "拓展",
  "挖掘",
  "变迁",
  "趋于",
  "向来",
  "一连",
  "尚属",
  "换言之",
  "显而易见",
  "铁了心",
  "何去何从",
  "超乎想象",
  "严把……关",
  "可贵",
  "庆幸",
  "视角",
  "普罗大众",
  "寿命"
 ],
 "cauTruc": [
  {
   "ten": "最初……；之后……；不久……；最终……，自此以后……",
   "nhan": "最初",
   "vd": "最初，村里人只会种玉米；之后，大学生村官带来了新品种；不久，第一批果子就卖了好价钱；最终，全村人都种上了果树，自此以后，再也没有人外出讨生活了。",
   "khi": "Khung kể diễn biến của sách (从句段到篇章) — dùng ở đoạn dẫn chứng."
  },
  {
   "ten": "起初……，后来……，于是……",
   "nhan": "起初",
   "vd": "起初，大家对网上卖货将信将疑；后来，看到邻居一个月赚了上万元，于是纷纷学起了直播。",
   "khi": "Kể sự thay đổi thái độ của người dân."
  },
  {
   "ten": "……，换言之，……",
   "nhan": "换言之",
   "vd": "外力只能帮一时，换言之，真正的脱贫必须靠群众自己。",
   "khi": "Rút ra bản chất của vấn đề — mở bài hoặc chuyển đoạn."
  },
  {
   "ten": "显而易见，……",
   "nhan": "显而易见",
   "vd": "显而易见，只有让农民成为发展的主人，脱贫成果才能持久。",
   "khi": "Nêu luận điểm / kết luận dứt khoát."
  },
  {
   "ten": "S + 铁了心 + 要 + V",
   "nhan": "铁了心",
   "vd": "看到别的村子富了起来，老李铁了心要带着乡亲们干出个样子来。",
   "khi": "Tả ý chí của nhân vật trong câu chuyện."
  },
  {
   "ten": "这在……尚属首次",
   "nhan": "尚属首次",
   "vd": "村民们自己办起了网店，这在当地尚属首次。",
   "khi": "Nhấn tính mới mẻ, đột phá của sự việc."
  },
  {
   "ten": "一连 + V了 + số lượng",
   "nhan": "一连",
   "vd": "为了学会种植技术，他一连在农业学校学了三个月。",
   "khi": "Nhấn sự kiên trì, nỗ lực kéo dài."
  }
 ],
 "checklist": [
  "Bài viết đủ 800 chữ trở lên và có đầu đề tự đặt nêu rõ luận điểm chưa?",
  "Mở bài đã dẫn từ tư liệu của đề và nêu luận điểm (thoát nghèo phải dựa vào chính người dân) chưa?",
  "Có một đoạn kể câu chuyện cụ thể theo đúng trình tự thời gian, dùng ít nhất 5 từ nối của sách (最初 / 后来 / 于是 / 不久 / 最终 / 自此以后…) chưa?",
  "Phần phân tích có ít nhất 2 cách khơi dậy tính chủ động (扶志, 扶智, cơ chế…), mỗi đoạn có câu chủ đề chưa?",
  "Đã dùng ít nhất 5 cấu trúc của bài (显而易见, 换言之, 一连, 铁了心, 尚属首次, 趋于, 向来, 超乎想象…) và 8 từ mới chưa?",
  "Phần liên hệ Việt Nam / nơi em biết có nói chừng mực (据我了解, 在一些地方…), không đưa số liệu không chắc chắn chưa?"
 ],
 "model": {
  "zh": "扶贫先扶志，致富靠双手\n2020年，中国的脱贫攻坚战进入了收官之年，许多贫困地区通过对口支援、干部驻村等方式摘掉了“穷帽子”。然而，脱贫之后的路该何去何从？显而易见，单凭外力，只能帮人一时，帮不了一世。换言之，要想实现可持续发展，关键在于激发群众的主观能动性，让他们用自己的双手创造幸福生活。\n我曾经在一篇报道中读到过这样一个小山村的故事。最初，村里的土地种的都是玉米，村民们一年忙到头，也挣不了几个钱，不少年轻人外出打工，留下老人和孩子守着空荡荡的村子。当时，村里也得到过不少扶贫资金，可钱一花完，日子又回到了老样子。后来，一位在城里做过生意的年轻人回到了村里。他发现村里的野生蜂蜜品质很好，就铁了心要带着乡亲们一起卖蜂蜜。起初，大家都不相信，觉得“山里的东西谁会要”。于是，他先拿自己家的蜂蜜试着在网上直播，一连播了一个多月，没想到订单超乎想象地多。不久，十几户村民主动找上门来，要跟他一起干。为了保证口碑，他们成立了合作社，严把质量关，每一瓶蜂蜜都可以追溯到是哪一户生产的。村民们自己办起了网店，这在当地尚属首次。最终，蜂蜜成了村里的“金字招牌”，人均收入翻了好几倍，自此以后，外出打工的年轻人也陆续回来了。\n这个故事说明，脱贫的力量向来藏在群众自己身上，关键在于如何把它挖掘出来。首先，扶贫要先扶志。贫困地区之所以长期落后，一个重要的原因是一些人习惯了“等、靠、要”，觉得穷是命中注定的。只有让他们看到身边的榜样，看到努力就有回报，他们才会从“要我脱贫”变成“我要脱贫”。\n其次，扶贫还要扶智。俗话说，“授人以鱼，不如授人以渔”。政府和社会可以帮助农民学习种植技术、电商知识和管理方法，拓展他们的视野和销路。一方面，有了知识，农民才能发现家乡被忽视的资源；另一方面，有了技能，他们才能在市场中站稳脚跟。\n再次，要建立让群众真正参与、真正受益的机制。像合作社这样的形式，让每一户人家既出力，又分红，大家自然会把村里的事当成自己的事。\n在我的国家越南，据我了解，一些山区的乡村也在尝试类似的做法：有的地方培训农民在网上销售茶叶、水果和手工艺品，有的地方发展乡村旅游，让村民当导游、开民宿。这些做法虽然规模不大，但方向是对的。\n总而言之，外力好比一根火柴，可以点燃希望；而群众的勤劳双手才是那团真正的火。只有把“外力”变成“内力”，脱贫的成果才能趋于稳定，乡村的变迁才会长久。",
  "py": "Fúpín xiān fú zhì, zhìfù kào shuāngshǒu\n2020 nián, Zhōngguó de tuōpín gōngjiānzhàn jìnrù le shōuguān zhī nián, xǔduō pínkùn dìqū tōngguò duìkǒu zhīyuán, gànbù zhùcūn děng fāngshì zhāidiào le “qióng màozi”. Rán'ér, tuōpín zhīhòu de lù gāi héqù-hécóng? Xiǎn'éryìjiàn, dānpíng wàilì, zhǐnéng bāng rén yìshí, bāng bu le yíshì. Huànyánzhī, yào xiǎng shíxiàn kěchíxù fāzhǎn, guānjiàn zàiyú jīfā qúnzhòng de zhǔguān néngdòngxìng, ràng tāmen yòng zìjǐ de shuāngshǒu chuàngzào xìngfú shēnghuó.\nWǒ céngjīng zài yì piān bàodào zhōng dúdào guò zhèyàng yí ge xiǎo shāncūn de gùshi. Zuìchū, cūnli de tǔdì zhǒng de dōu shì yùmǐ, cūnmínmen yì nián máng dào tóu, yě zhèng bu liǎo jǐ ge qián, bùshǎo niánqīngrén wàichū dǎgōng, liúxià lǎorén hé háizi shǒu zhe kōngdàngdàng de cūnzi. Dāngshí, cūnli yě dédào guò bùshǎo fúpín zījīn, kě qián yì huāwán, rìzi yòu huídào le lǎo yàngzi. Hòulái, yí wèi zài chéng lǐ zuò guò shēngyi de niánqīngrén huídào le cūnli. Tā fāxiàn cūnli de yěshēng fēngmì pǐnzhì hěn hǎo, jiù tiěle xīn yào dài zhe xiāngqīnmen yìqǐ mài fēngmì. Qǐchū, dàjiā dōu bù xiāngxìn, juéde “shān lǐ de dōngxi shuí huì yào”. Yúshì, tā xiān ná zìjǐ jiā de fēngmì shìzhe zài wǎngshang zhíbō, yìlián bō le yí ge duō yuè, méi xiǎngdào dìngdān chāohū xiǎngxiàng de duō. Bùjiǔ, shíjǐ hù cūnmín zhǔdòng zhǎo shàngmén lái, yào gēn tā yìqǐ gān. Wèile bǎozhèng kǒubēi, tāmen chénglì le hézuòshè, yán bǎ zhìliàng guān, měi yì píng fēngmì dōu kěyǐ zhuīsù dào shì nǎ yí hù shēngchǎn de. Cūnmínmen zìjǐ bànqǐ le wǎngdiàn, zhè zài dāngdì shàngshǔ shǒucì. Zuìzhōng, fēngmì chéng le cūnli de “jīnzì zhāopai”, rénjūn shōurù fān le hǎojǐ bèi, zìcǐ yǐhòu, wàichū dǎgōng de niánqīngrén yě lùxù huílai le.\nZhège gùshi shuōmíng, tuōpín de lìliang xiànglái cáng zài qúnzhòng zìjǐ shēnshang, guānjiàn zàiyú rúhé bǎ tā wājué chūlai. Shǒuxiān, fúpín yào xiān fú zhì. Pínkùn dìqū zhīsuǒyǐ chángqī luòhòu, yí ge zhòngyào de yuányīn shì yìxiē rén xíguàn le “děng, kào, yào”, juéde qióng shì mìngzhōng zhùdìng de. Zhǐyǒu ràng tāmen kàndào shēnbiān de bǎngyàng, kàndào nǔlì jiù yǒu huíbào, tāmen cái huì cóng “yào wǒ tuōpín” biànchéng “wǒ yào tuōpín”.\nQícì, fúpín hái yào fú zhì. Súhuà shuō, “shòu rén yǐ yú, bùrú shòu rén yǐ yú”. Zhèngfǔ hé shèhuì kěyǐ bāngzhù nóngmín xuéxí zhòngzhí jìshù, diànshāng zhīshi hé guǎnlǐ fāngfǎ, tuòzhǎn tāmen de shìyě hé xiāolù. Yìfāngmiàn, yǒu le zhīshi, nóngmín cáinéng fāxiàn jiāxiāng bèi hūshì de zīyuán; lìngyìfāngmiàn, yǒu le jìnéng, tāmen cáinéng zài shìchǎng zhōng zhànwěn jiǎogēn.\nZàicì, yào jiànlì ràng qúnzhòng zhēnzhèng cānyù, zhēnzhèng shòuyì de jīzhì. Xiàng hézuòshè zhèyàng de xíngshì, ràng měi yí hù rénjiā jì chūlì, yòu fēnhóng, dàjiā zìrán huì bǎ cūnli de shì dàngchéng zìjǐ de shì.\nZài wǒ de guójiā Yuènán, jù wǒ liǎojiě, yìxiē shānqū de xiāngcūn yě zài chángshì lèisì de zuòfǎ: yǒude dìfang péixùn nóngmín zài wǎngshang xiāoshòu cháyè, shuǐguǒ hé shǒugōngyìpǐn, yǒude dìfang fāzhǎn xiāngcūn lǚyóu, ràng cūnmín dāng dǎoyóu, kāi mínsù. Zhèxiē zuòfǎ suīrán guīmó bú dà, dàn fāngxiàng shì duì de.\nZǒng'éryánzhī, wàilì hǎobǐ yì gēn huǒchái, kěyǐ diǎnrán xīwàng; ér qúnzhòng de qínláo shuāngshǒu cái shì nà tuán zhēnzhèng de huǒ. Zhǐyǒu bǎ “wàilì” biànchéng “nèilì”, tuōpín de chéngguǒ cáinéng qūyú wěndìng, xiāngcūn de biànqiān cái huì chángjiǔ.",
  "vn": "Giảm nghèo trước hết phải tiếp ý chí, làm giàu phải dựa vào đôi tay\nNăm 2020, cuộc chiến xoá đói giảm nghèo của Trung Quốc bước vào năm cuối cùng, nhiều vùng nghèo đã thoát cái “mũ nghèo” nhờ hỗ trợ theo cặp, cán bộ về bám trụ ở thôn… Tuy nhiên, sau khi thoát nghèo thì con đường phía trước sẽ đi về đâu? Rõ ràng, chỉ dựa vào ngoại lực thì giúp được người ta một lúc, chứ không giúp được cả đời. Nói cách khác, muốn phát triển bền vững, mấu chốt nằm ở chỗ khơi dậy tính chủ động của quần chúng, để họ dùng đôi tay mình tạo ra cuộc sống hạnh phúc.\nTôi từng đọc trong một bài báo câu chuyện về một bản làng nhỏ trên núi như thế này. Ban đầu, đất trong làng chỉ trồng ngô, dân làng quần quật quanh năm cũng chẳng kiếm được mấy đồng, không ít thanh niên đi làm ăn xa, để lại người già và trẻ nhỏ giữ ngôi làng vắng tanh. Khi ấy, làng cũng từng nhận không ít tiền hỗ trợ giảm nghèo, nhưng tiền tiêu hết thì cuộc sống lại trở về như cũ. Về sau, một chàng trai từng buôn bán ở thành phố quay về làng. Anh phát hiện mật ong rừng của làng chất lượng rất tốt, liền quyết tâm sắt đá dẫn bà con cùng bán mật ong. Lúc đầu, chẳng ai tin, cho rằng “đồ trên núi ai thèm mua”. Thế là anh đem mật ong nhà mình thử livestream bán trên mạng, phát liền hơn một tháng, không ngờ đơn hàng nhiều ngoài sức tưởng tượng. Không lâu sau, mười mấy hộ dân chủ động tìm đến, xin cùng làm với anh. Để giữ uy tín, họ lập hợp tác xã, siết chặt khâu chất lượng, mỗi lọ mật ong đều truy xuất được do hộ nào sản xuất. Dân làng tự mở cửa hàng trực tuyến — ở địa phương đây vẫn còn là lần đầu. Cuối cùng, mật ong trở thành “thương hiệu vàng” của làng, thu nhập bình quân đầu người tăng gấp mấy lần; từ đó trở đi, những người trẻ đi làm xa cũng lần lượt trở về.\nCâu chuyện này cho thấy, sức mạnh để thoát nghèo xưa nay vẫn nằm trong chính người dân, mấu chốt là làm sao khơi nó ra. Trước hết, giảm nghèo phải giúp người dân có ý chí trước. Vùng nghèo sở dĩ lạc hậu lâu dài, một nguyên nhân quan trọng là một số người đã quen “chờ, dựa, xin”, cho rằng nghèo là số phận. Chỉ khi để họ thấy tấm gương ngay bên cạnh, thấy cố gắng thì có đền đáp, họ mới chuyển từ “bị bắt thoát nghèo” sang “tôi muốn thoát nghèo”.\nTiếp đó, giảm nghèo còn phải nâng tri thức. Tục ngữ nói: “Cho người con cá không bằng dạy người cách câu cá”. Nhà nước và xã hội có thể giúp nông dân học kỹ thuật trồng trọt, kiến thức thương mại điện tử và cách quản lý, mở rộng tầm nhìn và đầu ra cho họ. Một mặt, có kiến thức, nông dân mới phát hiện được những tài nguyên bị bỏ quên ở quê mình; mặt khác, có kỹ năng, họ mới đứng vững được trên thị trường.\nThêm nữa, phải xây dựng cơ chế để quần chúng thật sự tham gia, thật sự hưởng lợi. Những hình thức như hợp tác xã giúp mỗi hộ vừa góp sức vừa được chia lãi, mọi người tự nhiên sẽ coi việc của làng là việc của mình.\nỞ đất nước tôi, Việt Nam, theo tôi được biết, một số làng vùng núi cũng đang thử những cách làm tương tự: có nơi đào tạo nông dân bán chè, trái cây và hàng thủ công trên mạng, có nơi phát triển du lịch cộng đồng, để dân làng làm hướng dẫn viên, mở homestay. Những cách làm này quy mô tuy chưa lớn, nhưng hướng đi là đúng.\nTóm lại, ngoại lực giống như một que diêm, có thể nhóm lên hy vọng; còn đôi tay cần cù của quần chúng mới là ngọn lửa thật sự. Chỉ khi biến “ngoại lực” thành “nội lực”, thành quả giảm nghèo mới dần bền vững, và những đổi thay của làng quê mới lâu dài."
 }
};

var speakingData = {
 "intro": "Phần nói gồm <b>3 câu 课前思考</b> (suy nghĩ trước bài, tr. 277) và ba đề đầu tiên của mục 学以致用 đơn vị 7: <b>对簿公堂（一）</b> (tòa án nhỏ của Xianyu, tr. 313–314), <b>众说纷纭 · 讨论一 男性消费和女性消费</b> (tr. 314–315) và <b>针锋相对（一）</b> (tranh luận về “trả phí để học kiến thức”, tr. 320). Bấm loa nghe câu hỏi, đọc gợi ý, rồi <b>tự ghi âm câu trả lời của mình trước</b>, nói 1–2 phút — đừng đọc theo câu mẫu. Cố gắng dùng: 尚属 · 趋于 · 向来 · 严把……关 · 换言之 · 一连 · 超乎想象 · 何去何从 · 囊中羞涩 · 显而易见 · 喜新厌旧 · 铁了心 · 有案可稽.",
 "questions": [
  {
   "q_zh": "你购买过二手物品吗？如果有，购买过哪类的二手物品呢？",
   "q_vn": "Em đã từng mua đồ cũ chưa? Nếu có, em đã mua loại đồ cũ nào?",
   "hint": "买过 / 没买过；什么东西？在哪儿买的？感觉怎么样？　用：囊中羞涩、廉价、显而易见",
   "sample": "买过。上大学的时候我囊中羞涩，所以课本几乎都是从师兄师姐那里买的二手书，价格只有新书的三分之一。后来我还在网上买过一台二手相机，虽然有一点儿使用痕迹，但功能完全没问题。二手物品的好处显而易见：便宜，而且不浪费。",
   "sample_vn": "Có. Hồi học đại học tôi túi tiền eo hẹp, nên sách giáo khoa gần như đều mua lại của các anh chị khoá trên, giá chỉ bằng một phần ba sách mới. Sau đó tôi còn mua trên mạng một chiếc máy ảnh cũ, tuy có chút dấu vết sử dụng nhưng chức năng hoàn toàn không vấn đề gì. Lợi ích của đồ cũ thì ai cũng thấy: rẻ, mà lại không lãng phí.",
   "note": "Trả lời có / chưa ngay câu đầu, kể 1–2 món cụ thể, rồi nêu cảm nghĩ bằng 显而易见."
  },
  {
   "q_zh": "你的闲置物品一般会怎么处理？",
   "q_vn": "Đồ để không của em thường được em xử lý thế nào?",
   "hint": "卖掉 / 送人 / 捐出去 / 一直放着；为什么？　用：闲置、转卖、沉睡、回血、换言之",
   "sample": "以前我的闲置物品大多在抽屉里“沉睡”，一放就是好几年。现在我会先分类：还新的就在网上转卖，回回血；旧一点儿但还能用的，送给朋友或者捐给慈善机构；真的坏了的，就交给回收站。换言之，我尽量不让东西白白浪费。",
   "sample_vn": "Trước đây đồ để không của tôi phần lớn “ngủ yên” trong ngăn kéo, để một lèo mấy năm. Bây giờ tôi phân loại trước: đồ còn mới thì bán lại trên mạng để gỡ chút tiền; đồ cũ hơn nhưng vẫn dùng được thì tặng bạn bè hoặc quyên cho tổ chức từ thiện; đồ hỏng thật thì đem tới điểm thu gom. Nói cách khác, tôi cố gắng không để đồ đạc bị phí hoài.",
   "note": "Dùng trình tự phân loại (先……；……就……；……就……) cho bài nói mạch lạc; kết bằng 换言之."
  },
  {
   "q_zh": "你们国家有哪些受欢迎的闲置物品交易平台？",
   "q_vn": "Ở nước em có những nền tảng mua bán đồ để không nào được ưa chuộng?",
   "hint": "Nói chung, không cần số liệu: 社交网络上的二手群、电商平台、线下的二手市场……　用：向来、拓展、严把……关",
   "sample": "在越南，很多人习惯在社交网络上的二手群里买卖东西，也有一些专门的分类信息网站和电商平台。除此之外，大城市里还有一些线下的二手市场和跳蚤市场。不过我觉得，信任向来是最大的问题，如果平台能严把质量关，相信会有更多人愿意买二手货。",
   "sample_vn": "Ở Việt Nam, nhiều người quen mua bán trong các nhóm đồ cũ trên mạng xã hội, cũng có một số trang rao vặt chuyên biệt và sàn thương mại điện tử. Ngoài ra, ở thành phố lớn còn có chợ đồ cũ, chợ trời trực tiếp. Nhưng tôi thấy niềm tin xưa nay vẫn là vấn đề lớn nhất; nếu nền tảng siết chặt khâu chất lượng, tôi tin sẽ có nhiều người sẵn lòng mua đồ cũ hơn.",
   "note": "Nói về Việt Nam một cách chung chung, có chừng mực; không cần nêu tên thương hiệu hay số liệu."
  },
  {
   "q_zh": "对簿公堂（一）：互联网“小法庭”，每天处理数千起买卖纠纷；担任裁判者的，不是法官而是17名普通网民。当用户在二手商品交易app“闲鱼”上买卖二手货时，如果和另一方发生了纠纷，除了可以找客服进行咨询，还可以找网上小法庭来评理。当“闲鱼”app上的买卖纠纷被提交到小法庭时，系统会随机抽取17名符合条件的用户来担任“小法官”。之后，买卖双方可以提交图片、交易证据到系统上，再由“小法官”根据证据投票，最先获得9票的一方获得胜利，基本上不到24小时，处理结果就能出来。（《北京晚报》徐慧瑶）以“二手货售后服务”为主题，谈谈闲鱼小法庭存在的合理性。",
   "q_vn": "Đối chất trước toà (1): “Toà án nhỏ” trên mạng mỗi ngày xử lý hàng nghìn vụ tranh chấp mua bán; người làm trọng tài không phải thẩm phán mà là 17 cư dân mạng bình thường. Khi người dùng mua bán đồ cũ trên ứng dụng Xianyu mà xảy ra tranh chấp với bên kia, ngoài việc hỏi chăm sóc khách hàng, còn có thể nhờ “toà án nhỏ” phân xử. Khi tranh chấp được gửi lên, hệ thống chọn ngẫu nhiên 17 người dùng đủ điều kiện làm “thẩm phán nhỏ”. Sau đó hai bên gửi ảnh, bằng chứng giao dịch lên hệ thống, “thẩm phán nhỏ” bỏ phiếu theo bằng chứng, bên nào được 9 phiếu trước thì thắng, thường chưa đến 24 giờ đã có kết quả. Hãy lấy chủ đề “dịch vụ hậu mãi cho đồ cũ”, bàn về tính hợp lý của việc tồn tại toà án nhỏ của Xianyu. (Sách in “闲鱼小法庭的存在的合理性”, thừa một chữ 的 — đã sửa.)",
   "hint": "Hợp lý ở đâu: đồ cũ khó có hậu mãi chính thức → cần cơ chế phân xử nhanh, rẻ; người dùng xét người dùng; bằng chứng có案可稽. Hạn chế: 小法官 không chuyên, có thể bỏ phiếu vội. 用：换言之、有案可稽、向来、显而易见、不过",
   "sample": "我认为闲鱼小法庭的存在是有道理的。二手货向来很难享受正规的售后服务，买家和卖家又往往是普通人，一旦出了问题，打官司成本太高，找客服又常常说不清。小法庭让双方提交证据，做到有案可稽，再由普通用户投票，不到24小时就能出结果。换言之，它用很低的成本给二手交易补上了“售后服务”这一环。当然，小法官不是专业法官，判断可能会出错，所以平台应该对小法官进行培训，并且允许不服的一方申诉。",
   "sample_vn": "Tôi cho rằng toà án nhỏ của Xianyu tồn tại là có lý. Đồ cũ xưa nay rất khó được hưởng dịch vụ hậu mãi chính thức, người mua người bán lại thường là người bình thường; một khi có chuyện, kiện tụng thì tốn kém quá, hỏi chăm sóc khách hàng thì nhiều khi nói không rõ. Toà án nhỏ cho hai bên nộp bằng chứng, mọi thứ có hồ sơ để tra, rồi để người dùng bình thường bỏ phiếu, chưa đến 24 giờ đã có kết quả. Nói cách khác, nó dùng chi phí rất thấp để bù vào mắt xích “hậu mãi” của giao dịch đồ cũ. Tất nhiên, thẩm phán nhỏ không phải thẩm phán chuyên nghiệp, phán đoán có thể sai, vì vậy nền tảng nên đào tạo họ và cho phép bên không phục được khiếu nại.",
   "note": "Bố cục: lập trường → lý do (vấn đề hậu mãi của đồ cũ) → cách toà án nhỏ giải quyết (换言之) → hạn chế + đề xuất. Lập luận hai mặt thuyết phục hơn."
  },
  {
   "q_zh": "众说纷纭 · 讨论一 男性消费和女性消费：在二手电商中，“闲鱼”和“转转”最为大众所熟悉。个推大数据显示，“闲鱼”和“转转”用户中男性用户均多于女性用户，而“转转”的男性用户占比高于“闲鱼”，达到63.9%。（图表：闲鱼 男58.3%、女41.7%；转转 男63.9%、女36.1%。数据来源：个推大数据，2019.8）可以看出，男性用户在消费上更加理性，对二手闲置交易平台有着更高的接受度。（知乎：个推大数据）讨论：结合你对男性消费和女性消费的认识，在闲置经济中，为什么男性占比大于女性？",
   "q_vn": "Mỗi người một ý · Thảo luận 1 — Tiêu dùng của nam và của nữ: Trong thương mại điện tử đồ cũ, “Xianyu” và “Zhuanzhuan” là hai cái tên quen thuộc nhất. Dữ liệu lớn của Getui cho thấy, người dùng nam của cả hai nền tảng đều nhiều hơn người dùng nữ, và tỷ lệ nam của Zhuanzhuan cao hơn Xianyu, đạt 63,9% (biểu đồ: Xianyu nam 58,3% – nữ 41,7%; Zhuanzhuan nam 63,9% – nữ 36,1%; nguồn: Getui, 8/2019). Có thể thấy người dùng nam tiêu dùng lý trí hơn, mức chấp nhận các nền tảng đồ cũ cao hơn. Thảo luận: dựa trên hiểu biết của em về tiêu dùng của nam và nữ, vì sao trong kinh tế đồ để không, tỷ lệ nam lại cao hơn nữ?",
   "hint": "Gợi ý lý do (chỉ là giả thuyết, nói có chừng mực): nam hay mua đồ điện tử, máy ảnh, đồ thể thao — loại hàng giữ giá, dễ kiểm tra; nam ít ngại “mất mặt” khi dùng đồ cũ?; nữ quan tâm vệ sinh, cảm giác “mới” hơn?; cũng có thể do cách thống kê. 用：之所以……是因为……、一方面……另一方面……、显而易见、不过",
   "sample": "我觉得男性占比更大，一方面是因为男性常买的东西，比如手机、相机、游戏机、运动装备，本身就比较保值，质量也容易检查，所以在二手平台上交易起来比较放心；另一方面，男性买东西往往更看重功能和价格，对是不是全新的没那么在意。相比之下，女性常买的衣服、化妆品更新换代快，而且很多人会考虑卫生问题。不过，这只是我的推测，也有可能和数据统计的方式有关，不能简单地说男性就一定更理性。",
   "sample_vn": "Tôi nghĩ tỷ lệ nam cao hơn, một mặt là vì những thứ nam giới hay mua như điện thoại, máy ảnh, máy chơi game, đồ thể thao vốn giữ giá, chất lượng lại dễ kiểm tra, nên mua bán trên sàn đồ cũ yên tâm hơn; mặt khác, nam giới mua đồ thường coi trọng công năng và giá cả, không quá để ý có mới tinh hay không. Ngược lại, quần áo, mỹ phẩm mà nữ giới hay mua thay mẫu rất nhanh, nhiều người còn lo vấn đề vệ sinh. Tuy nhiên, đây chỉ là suy đoán của tôi, cũng có thể liên quan đến cách thống kê số liệu, không thể nói đơn giản rằng nam giới nhất định lý trí hơn.",
   "note": "Đưa 2 lý do bằng 一方面……另一方面……, so sánh bằng 相比之下 (顶石 Bài 13), và kết bằng một câu dè dặt — tránh khái quát hoá về giới."
  },
  {
   "q_zh": "针锋相对（一）：2016年被称为知识付费元年，付费经济异军突起，2017年知识收费平台更是遍地开花，姹紫嫣红，如知乎live、得到、十点课堂等等。不管是从业人员还是普通用户，对于知识付费的讨论一直很热烈。不少人认为，知识付费就是个大坑，在他们看来，知识付费就是走捷径，其提供的都是碎片化的信息和知识，每天打卡、刷在线时间，然而一段时间过后感觉什么也没学会。但同时也有人表示在知识付费中挖到了金子。这些认为付费的形式在一定程度上可以筛选有质量的知识和内容，有的可能是集结别人一生所研究的成果，而自己可以利用上下班途中、做家务间歇等零碎时间来学习，既有效利用了时间也充实了自己。辩论题：知识付费是个大坑还是能挖出金子的宝藏？",
   "q_vn": "Đối đầu tranh luận (1): Năm 2016 được gọi là “năm đầu tiên của trả phí cho tri thức”, kinh tế trả phí bỗng nổi lên; năm 2017 các nền tảng thu phí kiến thức càng mọc lên khắp nơi, muôn màu muôn vẻ, như Zhihu Live, Dedao, Shidian Ketang… Dù là người trong ngành hay người dùng bình thường, cuộc tranh luận về trả phí cho tri thức vẫn luôn sôi nổi. Không ít người cho rằng trả phí cho tri thức là một cái hố lớn: theo họ đó là đi đường tắt, thứ được cung cấp toàn là thông tin, kiến thức vụn vặt; ngày nào cũng điểm danh, cày thời gian trực tuyến, nhưng một thời gian sau thấy chẳng học được gì. Nhưng cũng có người nói đã đào được vàng từ đó: hình thức trả phí ở mức độ nhất định giúp sàng lọc kiến thức, nội dung có chất lượng, có khi là thành quả nghiên cứu cả đời của người khác, còn mình thì tận dụng thời gian vụn vặt như trên đường đi làm, lúc nghỉ tay việc nhà để học — vừa tận dụng thời gian hiệu quả, vừa làm giàu bản thân. Đề tranh luận: Trả phí cho tri thức là một cái hố lớn hay một kho báu đào ra được vàng?",
   "hint": "Chọn một phe. Phe “大坑”: 碎片化, 打卡 cho có, quảng cáo超乎实际, 浪费钱; phe “宝藏”: 筛选优质内容, 利用零碎时间, 专家多年成果. Hoặc lập trường có điều kiện. 用：显而易见、换言之、向来、刻意、何去何从、铁了心",
   "sample": "我的观点是：知识付费本身不是大坑，也不一定是宝藏，关键要看你怎么用。显而易见，付费平台确实能帮我们筛选出一些有质量的内容，有的课程集中了专家多年的研究成果，用上下班的零碎时间听一听，很划算。可是，学习向来没有捷径。如果只是刻意每天打卡，听完就忘，不做笔记、不去思考，那么花再多钱也学不到东西。换言之，坑不在知识付费，而在于我们自己。所以我建议，买课之前先想清楚自己的目标，买了以后就铁了心认真学完，并且把学到的东西用到实践中去。",
   "sample_vn": "Quan điểm của tôi là: bản thân việc trả phí cho tri thức không phải hố lớn, cũng chưa chắc là kho báu, mấu chốt là bạn dùng thế nào. Rõ ràng, nền tảng trả phí đúng là giúp ta sàng lọc được một số nội dung chất lượng; có khoá học tập trung thành quả nghiên cứu nhiều năm của chuyên gia, tận dụng thời gian vụn trên đường đi làm nghe một chút thì rất đáng. Nhưng học hành xưa nay không có đường tắt. Nếu chỉ cố tình ngày nào cũng điểm danh, nghe xong là quên, không ghi chép, không suy nghĩ, thì tốn bao nhiêu tiền cũng chẳng học được gì. Nói cách khác, cái hố không nằm ở việc trả phí cho tri thức, mà nằm ở chính chúng ta. Vì vậy tôi đề nghị: trước khi mua khoá học, hãy nghĩ rõ mục tiêu của mình; mua rồi thì quyết tâm học cho hết một cách nghiêm túc, và đem điều học được áp dụng vào thực tế.",
   "note": "Tranh luận: nêu lập trường ngay câu đầu (ở đây là lập trường có điều kiện), thừa nhận mặt tốt (显而易见), chỉ ra mặt xấu (可是……向来……), chốt bằng 换言之 và đưa giải pháp cụ thể."
  }
 ]
};

var listenExamData = {
 "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Ở đây cũng vậy: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu. Sách không có file nghe — máy sẽ đọc.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 19 (kinh tế đồ để không, mua bán đồ cũ, niềm tin trong giao dịch)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "你那台旧笔记本电脑怎么不见了？"
    },
    {
     "sp": "男",
     "zh": "放在柜子里好几年没用，上周我挂到二手平台上，没想到两天就有人买走了，还卖了八百块。"
    }
   ],
   "q": "关于那台旧电脑，可以知道什么？",
   "qvn": "Về chiếc máy tính cũ đó, có thể biết điều gì?",
   "opts": [
    "被男的送人了",
    "在二手平台上卖掉了",
    "坏了，修不好",
    "男的还在用"
   ],
   "ans": 1,
   "why": "挂到二手平台上……两天就有人买走了 → đã bán trên sàn đồ cũ.",
   "words": [
    "闲置",
    "转卖"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "这个月你怎么天天吃泡面？"
    },
    {
     "sp": "女",
     "zh": "别提了，上个月打折的时候剁手买了一堆衣服，现在只能吃土了。等我把用不上的东西卖掉回回血再说吧。"
    }
   ],
   "q": "女的为什么天天吃泡面？",
   "qvn": "Vì sao người phụ nữ ngày nào cũng ăn mì tôm?",
   "opts": [
    "她在减肥",
    "她喜欢吃泡面",
    "上个月花钱太多，没钱了",
    "她的工资还没发"
   ],
   "ans": 2,
   "why": "剁手买了一堆衣服 + 只能吃土了 → tháng trước tiêu quá nhiều nên cháy túi.",
   "words": [
    "剁手",
    "吃土",
    "回血"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "在网上买二手手机，你就不担心买到假货吗？"
    },
    {
     "sp": "男",
     "zh": "我一般只在有鉴定服务的平台上买。平台严把质量关，出了问题还能退，比自己找个人交易放心多了。"
    }
   ],
   "q": "男的为什么敢在网上买二手手机？",
   "qvn": "Vì sao người đàn ông dám mua điện thoại cũ trên mạng?",
   "opts": [
    "手机价格特别低",
    "平台有鉴定服务，能保证质量",
    "卖家是他的朋友",
    "他自己会修手机"
   ],
   "ans": 1,
   "why": "有鉴定服务的平台 + 严把质量关 + 还能退 → nền tảng bảo đảm chất lượng.",
   "words": [
    "严把……关"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "听说你们公司今年一连推出了好几款新产品？"
    },
    {
     "sp": "女",
     "zh": "是啊，可是销量远远不如预期。说到底，现在的消费者越来越趋于理性，不是有新东西就会买了。"
    }
   ],
   "q": "女的认为新产品卖得不好的原因是什么？",
   "qvn": "Người phụ nữ cho rằng nguyên nhân sản phẩm mới bán không chạy là gì?",
   "opts": [
    "产品质量不好",
    "价格太高",
    "消费者越来越理性",
    "广告做得太少"
   ],
   "ans": 2,
   "why": "消费者越来越趋于理性，不是有新东西就会买了 → người tiêu dùng ngày càng lý trí.",
   "words": [
    "一连",
    "趋于"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "这件旗袍真漂亮，看上去有些年头了。"
    },
    {
     "sp": "男",
     "zh": "这是我奶奶年轻时穿的，传到我妈妈，现在又传给了我女儿。我们家的人向来不喜新厌旧，好东西就要一代一代用下去。"
    }
   ],
   "q": "关于这件旗袍，下列哪项正确？",
   "qvn": "Về chiếc sườn xám này, câu nào dưới đây đúng?",
   "opts": [
    "是男的刚买的",
    "已经传了三代人",
    "是从二手店买来的",
    "颜色已经很旧了"
   ],
   "ans": 1,
   "why": "奶奶 → 妈妈 → 女儿: truyền qua ba thế hệ. 向来不喜新厌旧 = xưa nay không có mới nới cũ.",
   "words": [
    "向来",
    "喜新厌旧"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "有人说，共享经济就是让大家多买东西再拿出来共享，你同意吗？"
    },
    {
     "sp": "女",
     "zh": "我不同意。共享的本质不是刻意创造闲置，而是把已经闲置的东西利用起来。换言之，是让有限的资源为更多的人服务，而不是鼓励浪费。"
    }
   ],
   "q": "女的认为共享的本质是什么？",
   "qvn": "Người phụ nữ cho rằng bản chất của chia sẻ là gì?",
   "opts": [
    "鼓励大家多买东西",
    "刻意创造闲置",
    "让有限的资源为更多人服务",
    "让商家赚更多的钱"
   ],
   "ans": 2,
   "why": "换言之，是让有限的资源为更多的人服务 — đúng ý bài khoá.",
   "words": [
    "刻意",
    "换言之",
    "闲置"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói, em nói khác mà đúng yêu cầu vẫn được.",
 "items": [
  {
   "scene": "Mẹ thấy em định mua thêm một đôi giày mới dù tủ đã có mấy đôi chưa đi.",
   "a": {
    "sp": "Mẹ",
    "zh": "你柜子里那几双鞋还没穿几次呢，怎么又要买新的？",
    "vn": "Mấy đôi giày trong tủ con còn chưa đi được mấy lần, sao lại mua đôi mới nữa?"
   },
   "need": [
    "Dùng 喜新厌旧",
    "Nhận lỗi và nói cách xử lý giày cũ"
   ],
   "sample": "妈，您说得对，我确实有点儿喜新厌旧。这样吧，我先把那几双不常穿的挂到二手平台上卖掉，卖完了再考虑买不买新的。",
   "samplePy": "Mā, nín shuō de duì, wǒ quèshí yǒudiǎnr xǐxīn-yànjiù. Zhèyàng ba, wǒ xiān bǎ nà jǐ shuāng bù cháng chuān de guà dào èrshǒu píngtái shàng màidiào, màiwán le zài kǎolǜ mǎi bu mǎi xīn de.",
   "sampleVn": "Mẹ ơi, mẹ nói đúng, con đúng là hơi có mới nới cũ. Thế này nhé, con đem mấy đôi ít đi lên sàn đồ cũ bán trước, bán xong rồi mới tính có mua đôi mới không.",
   "tip": "Nhận lỗi trước (您说得对) rồi đưa giải pháp cụ thể — vừa lễ phép vừa thuyết phục."
  },
  {
   "scene": "Bạn cùng phòng không biết nên làm gì với cả chồng sách giáo khoa cũ sau khi tốt nghiệp.",
   "a": {
    "sp": "Bạn cùng phòng",
    "zh": "马上就毕业了，这么多旧课本怎么办啊？扔了又觉得可惜。",
    "vn": "Sắp tốt nghiệp rồi, nhiều sách giáo khoa cũ thế này tính sao đây? Vứt đi thì lại thấy tiếc."
   },
   "need": [
    "Dùng 何去何从",
    "Đưa ra ít nhất hai cách xử lý"
   ],
   "sample": "这些课本何去何从，确实得好好想想。我看可以分两步：还比较新的，转卖给学弟学妹；太旧的，就捐给学校的旧书回收站。",
   "samplePy": "Zhèxiē kèběn héqù-hécóng, quèshí děi hǎohǎo xiǎngxiang. Wǒ kàn kěyǐ fēn liǎng bù: hái bǐjiào xīn de, zhuǎnmài gěi xuédì xuémèi; tài jiù de, jiù juān gěi xuéxiào de jiùshū huíshōuzhàn.",
   "sampleVn": "Mấy cuốn sách này đi đâu về đâu đúng là phải nghĩ cho kỹ. Tớ thấy có thể làm hai bước: cuốn nào còn khá mới thì bán lại cho các em khoá dưới; cuốn quá cũ thì quyên cho điểm thu gom sách cũ của trường.",
   "tip": "何去何从 dùng hơi “trang trọng hoá” chuyện đời thường để tạo chút hài hước — giống cách bài khoá nói về điện thoại cũ."
  },
  {
   "scene": "Đồng nghiệp lo ngại khi lần đầu mua điện thoại cũ qua mạng.",
   "a": {
    "sp": "Đồng nghiệp",
    "zh": "我想在网上买一部二手手机，可是怕被骗，你觉得靠谱吗？",
    "vn": "Tôi muốn mua một chiếc điện thoại cũ trên mạng, nhưng sợ bị lừa, anh thấy có đáng tin không?"
   },
   "need": [
    "Dùng 严把……关",
    "Dùng 向来"
   ],
   "sample": "信任向来是二手交易最大的问题。我建议你选那些有鉴定服务、能严把质量关的平台，出了问题还可以退货，这样就放心多了。",
   "samplePy": "Xìnrèn xiànglái shì èrshǒu jiāoyì zuìdà de wèntí. Wǒ jiànyì nǐ xuǎn nàxiē yǒu jiàndìng fúwù, néng yán bǎ zhìliàng guān de píngtái, chū le wèntí hái kěyǐ tuìhuò, zhèyàng jiù fàngxīn duō le.",
   "sampleVn": "Niềm tin xưa nay vẫn là vấn đề lớn nhất của mua bán đồ cũ. Tôi khuyên anh chọn những nền tảng có dịch vụ giám định, siết chặt khâu chất lượng, có vấn đề còn trả được hàng, như vậy yên tâm hơn nhiều.",
   "tip": "Thừa nhận nỗi lo của người kia trước (向来是……问题), rồi mới khuyên — giọng đồng cảm."
  },
  {
   "scene": "Trong giờ thảo luận, thầy hỏi em hiểu thế nào về câu “cái quý của đồ vật không ở chỗ ngủ yên mà ở chỗ lưu thông”.",
   "a": {
    "sp": "Thầy giáo",
    "zh": "“物品的可贵不在沉睡而在流通”，你怎么理解这句话？",
    "vn": "“Cái quý của đồ vật không ở chỗ ngủ yên mà ở chỗ lưu thông” — em hiểu câu này thế nào?"
   },
   "need": [
    "Dùng 换言之",
    "Dùng 可贵 hoặc 沉睡"
   ],
   "sample": "我的理解是，一件东西如果一直在抽屉里沉睡，它的价值就白白浪费了；只有让它流通起来，被需要的人使用，它才真正可贵。换言之，物品的价值在于使用，而不是占有。",
   "samplePy": "Wǒ de lǐjiě shì, yí jiàn dōngxi rúguǒ yìzhí zài chōuti lǐ chénshuì, tā de jiàzhí jiù báibái làngfèi le; zhǐyǒu ràng tā liútōng qǐlai, bèi xūyào de rén shǐyòng, tā cái zhēnzhèng kěguì. Huànyánzhī, wùpǐn de jiàzhí zàiyú shǐyòng, ér bú shì zhànyǒu.",
   "sampleVn": "Em hiểu là: một món đồ nếu cứ ngủ yên trong ngăn kéo thì giá trị của nó bị phí hoài; chỉ khi cho nó lưu thông, được người cần dùng đến, nó mới thật sự đáng quý. Nói cách khác, giá trị của đồ vật nằm ở việc sử dụng chứ không ở việc sở hữu.",
   "tip": "Giải thích câu trích dẫn: diễn giải bằng ví dụ cụ thể trước, rồi tổng kết bằng 换言之 — cấu trúc trả lời rất “ăn điểm”."
  },
  {
   "scene": "Một người bạn kể rằng cậu ấy đã quyết định không mua đồ mới trong một năm.",
   "a": {
    "sp": "Bạn",
    "zh": "我决定了，从下个月开始，一年之内不买任何新衣服！",
    "vn": "Tớ quyết rồi, từ tháng sau, trong một năm không mua bất kỳ bộ quần áo mới nào!"
   },
   "need": [
    "Dùng 铁了心",
    "Dùng 显而易见 hoặc 超乎想象"
   ],
   "sample": "看来你是铁了心了！这样做的好处显而易见，既省钱又环保。不过一年可不短，要是真坚持下来，你会发现能省下的钱超乎想象。",
   "samplePy": "Kànlái nǐ shì tiěle xīn le! Zhèyàng zuò de hǎochù xiǎn'éryìjiàn, jì shěng qián yòu huánbǎo. Búguò yì nián kě bù duǎn, yàoshi zhēn jiānchí xiàlai, nǐ huì fāxiàn néng shěngxià de qián chāohū xiǎngxiàng.",
   "sampleVn": "Xem ra cậu quyết tâm sắt đá rồi! Làm vậy thì lợi ích ai cũng thấy: vừa tiết kiệm vừa bảo vệ môi trường. Nhưng một năm đâu có ngắn, nếu thật sự kiên trì được, cậu sẽ thấy số tiền tiết kiệm được nhiều ngoài sức tưởng tượng.",
   "tip": "Ủng hộ bạn (看来你是铁了心了) rồi nhắc khéo khó khăn (不过……) — phản hồi tự nhiên, không sáo rỗng."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài 19 là một bài báo kinh tế của 《新华每日电讯》 nên vừa có từ văn viết (尚属首次, 趋于理性, 换言之, 普罗大众, 有案可稽), vừa trích cả tiếng lóng mạng của giới trẻ (吃土, 回血, 剁手). Nói chuyện hằng ngày người ta dùng 第一次, 越来越理性, 也就是说, 老百姓, 有记录可查…, còn tiếng lóng chỉ hợp khi nói với bạn bè.",
 "items": [
  {
   "scene": "Em viết bản tin cho website của trường về phiên chợ đồ cũ.",
   "a": "我校首次举办二手物品交易会，这在本市高校中尚属首次。",
   "b": "我们学校第一次搞二手市场，别的大学好像都没搞过。",
   "better": "a",
   "why": "Bản tin cần văn viết: 举办, 尚属首次, 本市高校 trang trọng, chính xác. Câu b là khẩu ngữ (搞, 好像) và mơ hồ."
  },
  {
   "scene": "Em nhắn tin than với bạn thân sau đợt sale 11/11.",
   "a": "“双11”消费过度，本月本人经济状况较为紧张。",
   "b": "双11剁手太狠了，这个月我要吃土了！",
   "better": "b",
   "why": "Nhắn tin bạn thân: 剁手, 吃土 vui, gần gũi. Câu a như văn bản báo cáo, nghe rất buồn cười khi nhắn bạn."
  },
  {
   "scene": "Em viết phần kết luận cho bài luận về kinh tế chia sẻ.",
   "a": "换言之，共享的本质是将有限资源服务于更多群体。",
   "b": "说白了，共享就是东西大家一起用。",
   "better": "a",
   "why": "Bài luận: 换言之 + diễn đạt chính xác (有限资源, 服务于更多群体). Câu b đúng ý nhưng quá khẩu ngữ, thiếu chiều sâu."
  },
  {
   "scene": "Em giải thích cho bà về việc bán đồ cũ trên mạng.",
   "a": "奶奶，就是把家里用不上的东西拍个照放到网上，有人想要就买走了。",
   "b": "奶奶，闲置交易即通过网络平台实现闲置物品的流通与再利用。",
   "better": "a",
   "why": "Nói với bà phải đơn giản, cụ thể (拍个照放到网上, 有人想要就买走). Câu b toàn thuật ngữ, bà sẽ không hiểu."
  },
  {
   "scene": "Bản tin truyền hình đưa tin về chính sách mới.",
   "a": "政府推出的这些政策，主要是为了老百姓过上好日子。",
   "b": "这些政策围绕衣食住行，聚焦普罗大众。",
   "better": "b",
   "why": "Bản tin, văn báo chí: 围绕衣食住行, 聚焦普罗大众 súc tích, trang trọng — đúng câu bài khoá. Câu a là khẩu ngữ, phù hợp khi nói chuyện thường ngày."
  },
  {
   "scene": "Em kể với bạn cùng lớp về cuốn từ điển cũ của mình.",
   "a": "这本词典是我舅舅传给我的，他读书的时候就用它。",
   "b": "此词典系本人舅父所传，其求学期间即已使用，有案可稽。",
   "better": "a",
   "why": "Kể chuyện với bạn: câu a tự nhiên. Câu b dùng 此, 系, 其, 有案可稽 — văn hành chính, cứng nhắc, không hợp chuyện đời thường."
  }
 ]
};

var retellData = {
 "intro": "Kể lại nội dung bài khoá bằng lời của chính em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý từng bước, bấm ghi âm rồi kể liền một mạch khoảng 2–3 phút, như thể em là phóng viên kinh tế đang giới thiệu “kinh tế đồ để không” trên một chương trình thời sự.",
 "outline": [
  {
   "step": "小林和日本的旧手机分别有什么故事？旧手机的去向提供了哪两个视角？",
   "cue": "95后小林……挂上闲鱼……成为……风尚；旧手机何去何从……94亿部……闲置在抽屉里；放眼邻国日本……回收……提纯……尚属首次；向左看……向右看……",
   "words": [
    "零部件",
    "装裱",
    "风尚",
    "何去何从",
    "抽屉",
    "放眼",
    "提纯",
    "提炼",
    "尚属",
    "视角",
    "挖掘"
   ]
  },
  {
   "step": "为什么说公众消费理念发生了变迁？年轻人怎样对待新与旧？",
   "cue": "宜家……转卖……囊中羞涩；改革开放四十多年来……变迁显而易见；Z世代……盲盒；白领阶层……廉价……囤；财报……2000亿元；吃土少年、回血青年、剁手",
   "words": [
    "转卖",
    "囊中羞涩",
    "变迁",
    "显而易见",
    "世代",
    "盲盒",
    "廉价",
    "囤",
    "财报",
    "吃土",
    "回血",
    "剁手"
   ]
  },
  {
   "step": "闲置市场为什么这么大？全社会形成了什么共识？",
   "cue": "预计……1万亿元；使用寿命远远低于设计寿命；喜新厌旧造就了……；从涨潮、退潮再到趋于理性；不是刻意创造闲置，而是……",
   "words": [
    "寿命",
    "喜新厌旧",
    "趋于",
    "刻意"
   ]
  },
  {
   "step": "闲置交易的门槛是什么？闲鱼做了哪些事来建立信任？",
   "cue": "信任向来是……命门；无忧购……严把质量关、客服关；换言之……撮合……担保；拓展新线下……可感可触……履约",
   "words": [
    "向来",
    "命门",
    "严把……关",
    "换言之",
    "撮合",
    "拓展",
    "触",
    "履约"
   ]
  },
  {
   "step": "缔造信任空间涉及哪些方面？技术能起什么作用？",
   "cue": "缔造信任空间是多方面的……隐私；专项治理行动……铁了心……信任坍塌；大数据、人工智能……可追溯性……有案可稽",
   "words": [
    "缔造",
    "专项",
    "铁了心",
    "坍塌",
    "追溯",
    "有案可稽"
   ]
  },
  {
   "step": "闲置交易有什么社会价值？作者最后提倡什么样的消费观？",
   "cue": "一连出台……光盘行动……普罗大众；回收旧衣、图书、手机……换算成蚂蚁森林能量……亩荒漠化土地；追新……浪费超乎想象；值得庆幸的是……可贵不在沉睡而在流通",
   "words": [
    "一连",
    "普罗大众",
    "换算",
    "亩",
    "荒漠",
    "超乎",
    "庆幸",
    "沉睡",
    "可贵"
   ]
  }
 ]
};

var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "选词填空（趁热打铁 一）",
  "vn": "Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "tu": [
   "变迁",
   "放眼",
   "何去何从",
   "显而易见",
   "换言之"
  ],
  "cau": [
   {
    "s": "亚洲国家对双边协定的热情是＿＿的，他们有理由支持亚洲内部的贸易。",
    "dap": [
     "显而易见"
    ],
    "giai": "是……的 kẹp một vị ngữ đánh giá: sự nhiệt tình “rõ như ban ngày” → 显而易见. Vế sau giải thích lý do."
   },
   {
    "s": "哲学的乐趣并不在于知识，而在于思索，＿＿，哲学就是让人们习惯于思考。",
    "dap": [
     "换言之"
    ],
    "giai": "Vế sau diễn đạt lại ý vế trước (niềm vui ở suy tư → triết học là tập cho người ta quen suy nghĩ) → 换言之."
   },
   {
    "s": "不管岁月如何＿＿，这块巨石依然坚强地矗立在那里。",
    "dap": [
     "变迁"
    ],
    "giai": "岁月 + 变迁 = năm tháng đổi dời (thay đổi lớn qua thời gian dài); 不管……如何 + V."
   },
   {
    "s": "没有梦想的人，就像是飘散在天空中的蒲公英，不知＿＿。",
    "dap": [
     "何去何从"
    ],
    "giai": "Hoa bồ công anh bay tản mát → không biết đi đâu về đâu: 不知何去何从."
   },
   {
    "s": "各高等院校应＿＿未来，在现代教育技术方面加大投入。",
    "dap": [
     "放眼"
    ],
    "giai": "Cụm 词语搭配 của sách: 放眼未来 (hướng tầm nhìn tới tương lai)."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "单项选择（趁热打铁 二）",
  "vn": "Chọn đáp án đúng. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "cau": [
   {
    "s": "如果你（　）强求一些东西，往往不能达到预期的目的。",
    "opts": [
     "刻意",
     "故意",
     "专门",
     "特意"
    ],
    "ans": 0,
    "giai": "刻意 = dồn hết tâm sức, cố công (sách: 用上全部心思) — 刻意强求 = cố cưỡng cầu, thường phản tác dụng; khớp vế sau 往往不能达到预期的目的. 故意 = cố ý làm điều không nên (故意伤人); 特意 = đặc biệt vì ai / việc gì (nghĩa tốt: 特意来看你); 专门 = chuyên để. (Xem thêm cặp 刻意 — 故意 ở mục Từ gần nghĩa.)"
   },
   {
    "s": "人的一生应该多出去走一走，看一看，感受不同的文化风情，（　）自己的视野。",
    "opts": [
     "展开",
     "广阔",
     "扩大",
     "拓展"
    ],
    "ans": 3,
    "giai": "拓展视野 = mở rộng tầm nhìn, khai mở hướng mới — hợp với “cảm nhận phong tục văn hoá khác nhau”, và là từ mới của bài. 广阔 là tính từ (广阔的视野), không mang tân ngữ; 展开 = triển khai / mở ra (展开讨论). 扩大视野 thực tế cũng có người nói, nhưng 扩大 nhấn quy mô to thêm; đáp án sách nhắm tới D 拓展."
   },
   {
    "s": "他感冒了，（　）几天没来上课。",
    "opts": [
     "一连",
     "一直",
     "不停",
     "不断"
    ],
    "ans": 0,
    "giai": "Có từ chỉ số lượng 几天 đứng ngay sau → 一连 + số lượng + V (一连几天没来上课). 一直 không đứng trước số lượng như vậy (phải nói 一直没来上课); 不停 / 不断 nhấn liên tục không ngừng, không đi với 几天没……."
   },
   {
    "s": "为了长江水利工程的建设，三峡库区的居民进行了史无前例的大（　）。",
    "opts": [
     "变化",
     "变迁",
     "迁移",
     "变动"
    ],
    "ans": 2,
    "giai": "Dân cư vùng lòng hồ Tam Hiệp dời đi nơi khác → 大迁移 (cuộc di dân lớn). 变迁 là sự đổi thay qua thời gian (社会变迁), không dùng cho việc người dân chuyển chỗ ở; 变化 / 变动 = thay đổi nói chung, không hợp với 居民进行了."
   }
  ]
 },
 {
  "kieu": "gx",
  "de": "用所给的词语和句型回答问题（趁热打铁 三）",
  "vn": "Dùng từ ngữ và mẫu câu cho sẵn trả lời câu hỏi (dựa vào nội dung bài khoá). Sách không in đáp án — dưới đây là câu trả lời mẫu, em diễn đạt khác vẫn được nếu dùng đúng cấu trúc và đúng nội dung.",
  "cau": [
   {
    "s": "什么是“无忧购”？",
    "tu": "换言之",
    "dap": "“无忧购”是闲鱼在交易领域推出的一套全方位服务体系：由服务商提供回收、鉴定服务，平台严把质量关、客服关。换言之，平台不仅要撮合交易，更要担保交易，让用户在一个规范的市场里买得放心。",
    "giai": "Ý đoạn “信任”是打开闲置交易的钥匙 (đoạn 1); 换言之 dẫn câu nói lại bản chất: người dùng cần thị trường có quy củ, nền tảng phải bảo đảm."
   },
   {
    "s": "中国的共享经济在怎样的过程中形成了什么样的共识？",
    "tu": "趋于",
    "dap": "在国内共享经济从涨潮、退潮再到趋于理性的过程中，全社会形成了一种共识：共享的本质，不是刻意创造闲置，而是合理消化闲置，是将有限资源服务于更多群体。",
    "giai": "Câu của bài khoá (đoạn cuối phần 闲置经济是真正的共享经济); 趋于 + 理性."
   },
   {
    "s": "闲置交易的门槛是什么？",
    "tu": "向来",
    "dap": "闲置交易的门槛是信任。信任向来是闲置交易的命门：买家要担心物品是不是真的、质量好不好、有没有安全风险，还涉及个人隐私等问题。",
    "giai": "Kết hợp câu 信任，向来是闲置交易的命门 với ý đoạn 缔造信任空间 (真实性、质量、安全风险、个人隐私)."
   },
   {
    "s": "从旧手机里提炼真金做奖牌是什么样的举措？",
    "tu": "尚属",
    "dap": "这是一项既环保又有创意的举措：为了迎接东京奥运会，日本回收了621万部旧手机，从中提纯了32公斤黄金、3.5吨银和2.2吨铜，用来制作奖牌。从旧手机里提炼真金做奖牌，这在奥运史上尚属首次。",
    "giai": "Ý đoạn 3 bài khoá; khung 这在……尚属首次."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 四）",
  "vn": "Dùng các từ cho sẵn điền vào đoạn văn. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "tu": [
   "匮乏",
   "盲盒",
   "显而易见",
   "囤",
   "廉价",
   "换言之"
  ],
  "cau": [
   {
    "s": "改革开放四十多年来，从当初物质的极度＿＿到如今商品的极大丰富，公众消费理念的变迁＿＿。“汝之闲置，彼之珍藏”，＿＿，同样的东西，你视为垃圾，别人可能视为宝贝。Z世代买二手球鞋、＿＿，旧物成了宝贝；白领阶层买＿＿婴儿床，转卖＿＿多了的纸尿裤；二手母婴产品、二手车、二手手机都是千亿元以上的市场。",
    "dap": [
     "匮乏",
     "显而易见",
     "换言之",
     "盲盒",
     "廉价",
     "囤"
    ],
    "giai": "① 极度匮乏 — đối lập với 极大丰富 (匮乏 = thiếu thốn). ② 变迁 + 显而易见 (vị ngữ). ③ “Đồ để không của anh là của quý của người khác” — 换言之 dẫn câu diễn đạt lại bằng lời thường. ④ 二手球鞋、盲盒 — hai món giới trẻ Z săn. ⑤ 廉价 + 婴儿床 (định ngữ). ⑥ 囤多了的纸尿裤 = bỉm trữ quá tay. Đoạn văn chính là đoạn 2 phần 闲置经济是真正的共享经济 của bài khoá, thêm câu 汝之闲置，彼之珍藏 (văn ngôn: 汝 = anh, 彼 = người kia)."
   }
  ]
 }
];

