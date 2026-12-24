// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 17: 谁能站在新职业风口？ (Ai sẽ đón đầu “làn gió” nghề mới?)
// 第6单元 职场篇 · 课文二 · Bài báo gốc: 张岩, 中国报道网 2018年12月19日《新职业兴起，你准备好了吗？》 · Nguồn: 顶石中文 高级汉语综合教程 (tr. PDF 241–252; 学以致用 tr. 267–274: 众说纷纭（二）, 从句段到篇章（二）, 针锋相对 辩题（二）)
// 49 từ mới (* = từ mở rộng) · 10 điểm 重点句型与词汇 + 7 成语 · 4 phần 趁热打铁
// Ôn xoáy ốc: ví dụ và bài tập lồng ngữ pháp 顶石 Bài 1–16 (乍一看, 说白了, 终究, 与此同时, 意味着, 一鼓作气, 殊不知, 相比之下, 致力于, 显而易见, 不在少数, 被誉为, 逢年过节, 未免, 一度, 反倒, 看似……实则…)
// SINH bằng script từ bản soạn — sách không có đáp án: mọi đáp án là đáp án tự giải
// ══════════════════════════════════════════

var vocabData = [
 {
  "zh": "风口",
  "py": "fēngkǒu",
  "pos": "Danh từ",
  "vn": "đầu ngọn gió; (nghĩa bóng) nơi “nóng” nhất, ngành đang lên, thời cơ vàng",
  "hv": "phong khẩu",
  "em": "🌬️",
  "explain": [
   "Sách giải thích: nghĩa gốc là chỗ gió thổi mạnh (原指风大的地方); nay thường ví nơi cạnh tranh hoặc xung đột gay gắt nhất (现多比喻竞争或冲突最激烈的地方).",
   "Trong giới kinh doanh, khởi nghiệp Trung Quốc, 风口 gần như là từ “thời thượng”: chỉ ngành đang nổi, nhiều tiền đổ vào, nhiều cơ hội — từ câu nói vui “站在风口上，猪都能飞起来” (đứng đúng đầu gió thì con lợn cũng bay lên được). Tiêu đề bài 谁能站在新职业风口？ = Ai sẽ đón được “làn gió” của nghề mới? Đừng nhầm với thành ngữ 风口浪尖 (đầu sóng ngọn gió — tâm điểm tranh cãi, 顶石 Bài 15)."
  ],
  "usage": "站在 / 抓住 + (N 的) + 风口; 下一个风口; 行业风口; 处在风口浪尖 (bị dư luận soi). (từ mở rộng *)",
  "collo": [
   "站在风口",
   "抓住风口",
   "行业风口",
   "风口浪尖"
  ],
  "exList": [
   {
    "zh": "谁能站在新职业风口？",
    "vn": "Ai sẽ đứng đúng “đầu ngọn gió” của các nghề mới?",
    "py": "Shuí néng zhàn zài xīn zhíyè fēngkǒu?"
   },
   {
    "zh": "短视频行业曾经是创业者眼中的风口，如今竞争已经十分激烈。",
    "vn": "Ngành video ngắn từng là “mỏ vàng” trong mắt dân khởi nghiệp, nay cạnh tranh đã vô cùng khốc liệt.",
    "py": "Duǎnshìpín hángyè céngjīng shì chuàngyèzhě yǎnzhōng de fēngkǒu, rújīn jìngzhēng yǐjīng shífēn jīliè."
   },
   {
    "zh": "风口来得快去得也快，盲目跟风的公司往往最先倒下。",
    "vn": "Thời cơ đến nhanh thì đi cũng nhanh; công ty chạy theo trào lưu một cách mù quáng thường là kẻ gục ngã đầu tiên.",
    "py": "Fēngkǒu lái de kuài qù de yě kuài, mángmù gēnfēng de gōngsī wǎngwǎng zuì xiān dǎoxià."
   }
  ],
  "colloFull": [
   {
    "zh": "站在风口上",
    "vn": "đứng đúng đầu gió (đón đúng thời cơ)",
    "py": "Zhàn zài fēngkǒu shàng"
   },
   {
    "zh": "抓住风口",
    "vn": "nắm lấy thời cơ",
    "py": "Zhuāzhù fēngkǒu"
   },
   {
    "zh": "下一个风口",
    "vn": "“mỏ vàng” tiếp theo",
    "py": "Xià yí ge fēngkǒu"
   },
   {
    "zh": "处在风口浪尖",
    "vn": "ở đầu sóng ngọn gió",
    "py": "Chǔzài fēngkǒu làng jiān"
   }
  ],
  "patterns": [
   {
    "s": "站在 / 抓住 + 风口",
    "m": "Đón đúng / nắm lấy thời cơ của một ngành"
   },
   {
    "s": "N + 成为 + 新的风口",
    "m": "Cái gì trở thành lĩnh vực “nóng” mới"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ai cũng muốn đón đầu xu thế, nhưng không phải ai cũng nắm được thời cơ.",
    "answer": "人人都想站在风口上，但不是每个人都能抓住机会。",
    "note": "站在风口上 = đón đầu xu thế.",
    "pair": "站在风口",
    "answerPy": "Rénrén dōu xiǎng zhàn zài fēngkǒu shàng, dàn bú shì měi ge rén dōu néng zhuāzhù jīhuì."
   },
   {
    "promptLang": "vi",
    "prompt": "Thoạt nhìn thì livestream bán hàng là “mỏ vàng”, nhưng thực ra cạnh tranh rất khốc liệt.",
    "answer": "乍一看直播带货是个风口，实则竞争十分激烈。",
    "note": "Ôn 乍一看 và 看似……实则 (顶石 Bài 15).",
    "pair": "乍一看 · 风口",
    "answerPy": "Zhà yí kàn zhíbō dàihuò shì gè fēngkǒu, shí zé jìngzhēng shífēn jīliè."
   }
  ],
  "n": 1,
  "lesson": 1,
  "ex_zh": "谁能站在新职业风口？",
  "ex_py": "Shuí néng zhàn zài xīn zhíyè fēngkǒu?",
  "ex_vn": "Ai sẽ đứng đúng “đầu ngọn gió” của các nghề mới?"
 },
 {
  "zh": "战队",
  "py": "zhànduì",
  "pos": "Danh từ",
  "vn": "đội, đội tuyển (nhất là đội thể thao điện tử)",
  "hv": "chiến đội",
  "em": "🎮",
  "explain": [
   "Sách giải thích: đội ngũ cùng chiến đấu, nay thường chỉ đội thi đấu thể thao điện tử (一起战斗的队伍，现多指从事电子竞技的团队).",
   "IG战队 là đội Invictus Gaming của Trung Quốc, vô địch giải Liên Minh Huyền Thoại (英雄联盟) thế giới năm 2018. Lượng từ của 战队 là 支 (一支战队). Với bóng đá, bóng rổ ta vẫn nói 球队; 战队 mang sắc thái “chiến đấu”, trẻ trung, gắn với game và các chương trình thi đấu."
  ],
  "usage": "一支 + 战队; 电竞 / 职业 + 战队; 组建战队; 两支战队对决. (từ mở rộng *)",
  "collo": [
   "电竞战队",
   "职业战队",
   "组建战队",
   "一支战队"
  ],
  "exList": [
   {
    "zh": "11月3日，来自中国的IG战队站在舞台中央，共同举起2018英雄联盟全球总决赛的世界冠军奖杯。",
    "vn": "Ngày 3 tháng 11, đội IG đến từ Trung Quốc đứng giữa sân khấu, cùng nhau giơ cao chiếc cúp vô địch thế giới của Chung kết toàn cầu Liên Minh Huyền Thoại 2018.",
    "py": "11 yuè 3 rì, láizì Zhōngguó de IG zhànduì zhàn zài wǔtái zhōngyāng, gòngtóng jǔqǐ 2018 Yīngxióng Liánméng quánqiú zǒngjuésài de shìjiè guànjūn jiǎngbēi."
   },
   {
    "zh": "这支电竞战队的平均年龄只有二十岁，却已经拿过三次全国冠军。",
    "vn": "Đội tuyển thể thao điện tử này tuổi trung bình chỉ hai mươi mà đã ba lần vô địch toàn quốc.",
    "py": "Zhè zhī diànjìng zhànduì de píngjūn niánlíng zhǐyǒu èrshí suì, què yǐjīng ná guò sān cì quánguó guànjūn."
   },
   {
    "zh": "比赛结束后，两支战队的队员互相握手，向对方表示敬意。",
    "vn": "Trận đấu kết thúc, thành viên hai đội bắt tay nhau, bày tỏ sự tôn trọng với đối thủ.",
    "py": "Bǐsài jiéshù hòu, liǎng zhī zhànduì de duìyuán hùxiāng wòshǒu, xiàng duìfāng biǎoshì jìngyì."
   }
  ],
  "colloFull": [
   {
    "zh": "电竞战队",
    "vn": "đội tuyển eSports",
    "py": "Diànjìng zhànduì"
   },
   {
    "zh": "职业战队",
    "vn": "đội chuyên nghiệp",
    "py": "Zhíyè zhànduì"
   },
   {
    "zh": "组建战队",
    "vn": "thành lập đội",
    "py": "Zǔ jiàn zhànduì"
   },
   {
    "zh": "战队成员",
    "vn": "thành viên của đội",
    "py": "Zhànduì chéngyuán"
   }
  ],
  "patterns": [
   {
    "s": "一支 + (电竞 / 职业) + 战队",
    "m": "Lượng từ 支 cho đội, nhóm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đội tuyển thể thao điện tử của trường chúng tôi được thành lập năm ngoái.",
    "answer": "我们学校的电竞战队是去年组建的。",
    "note": "是……的 nhấn mạnh thời gian; 组建 = thành lập (đội, nhóm).",
    "pair": "组建战队",
    "answerPy": "Wǒmen xuéxiào de diànjìng zhànduì shì qùnián zǔ jiàn de."
   },
   {
    "promptLang": "vi",
    "prompt": "Đội này toàn người mới mà vẫn vào được chung kết, có thể nói là một kỳ tích.",
    "answer": "这支战队全是新人，却打进了总决赛，可谓是一个奇迹。",
    "note": "Ôn 可谓是 (顶石 Bài 3).",
    "pair": "可谓是 · 战队",
    "answerPy": "Zhè zhī zhànduì quán shì xīnrén, què dǎjìn le zǒngjuésài, kěwèi shì yí ge qíjì."
   }
  ],
  "n": 2,
  "lesson": 1,
  "ex_zh": "11月3日，来自中国的IG战队站在舞台中央，共同举起2018英雄联盟全球总决赛的世界冠军奖杯。",
  "ex_py": "11 yuè 3 rì, láizì Zhōngguó de IG zhànduì zhàn zài wǔtái zhōngyāng, gòngtóng jǔqǐ 2018 Yīngxióng Liánméng quánqiú zǒngjuésài de shìjiè guànjūn jiǎngbēi.",
  "ex_vn": "Ngày 3 tháng 11, đội IG đến từ Trung Quốc đứng giữa sân khấu, cùng nhau giơ cao chiếc cúp vô địch thế giới của Chung kết toàn cầu Liên Minh Huyền Thoại 2018."
 },
 {
  "zh": "电竞",
  "py": "diànjìng",
  "pos": "Danh từ",
  "vn": "thể thao điện tử, eSports",
  "hv": "điện cạnh",
  "em": "🕹️",
  "explain": [
   "Sách giải thích: dạng nói gọn của 电子竞技 (thi đấu điện tử). Kiểu rút gọn hai chữ đầu này rất hay gặp: 电子商务 → 电商, 私营企业 → 私企, 国有企业 → 国企 (đều có trong bài).",
   "Ở Trung Quốc và nhiều nước, 电竞 đã thành một ngành có giải đấu, câu lạc bộ, lương thưởng, thậm chí có cả chuyên ngành đại học; từ Đại hội Thể thao châu Á Hàng Châu, eSports là nội dung tranh huy chương chính thức. Nhưng trong mắt nhiều phụ huynh nó vẫn là “chơi game” — chính là ý câu cảm thán của bài: 打游戏原来也是职业！"
  ],
  "usage": "电竞 + 选手 / 比赛 / 行业 / 专业 / 俱乐部; 从事电竞. (từ mở rộng *)",
  "collo": [
   "电竞选手",
   "电竞比赛",
   "电竞行业",
   "电竞专业"
  ],
  "exList": [
   {
    "zh": "一时间，电竞职业选手也成为了媒体争相报道的热点。",
    "vn": "Trong một thời gian ngắn, tuyển thủ eSports chuyên nghiệp cũng trở thành tâm điểm mà báo chí đua nhau đưa tin.",
    "py": "Yìshíjiān, diànjìng zhíyè xuǎnshǒu yě chéngwéi le méitǐ zhēngxiāng bàodào de rèdiǎn."
   },
   {
    "zh": "不少大学开设了电竞专业，专门培养比赛选手和赛事解说员。",
    "vn": "Không ít trường đại học đã mở chuyên ngành thể thao điện tử, chuyên đào tạo tuyển thủ và bình luận viên giải đấu.",
    "py": "Bùshǎo dàxué kāishè le diànjìng zhuānyè, zhuānmén péiyǎng bǐsài xuǎnshǒu hé sàishì jiě shuō yuán."
   },
   {
    "zh": "在很多父母眼里，电竞就是“打游戏”，很难把它看成一份正经工作。",
    "vn": "Trong mắt nhiều bố mẹ, eSports chỉ là “chơi game”, khó mà coi nó là một công việc đàng hoàng.",
    "py": "Zài hěn duō fùmǔ yǎn lǐ, diànjìng jiùshì “dǎ yóuxì”, hěn nán bǎ tā kànchéng yí fèn zhèngjing gōngzuò."
   }
  ],
  "colloFull": [
   {
    "zh": "电竞选手",
    "vn": "tuyển thủ eSports",
    "py": "Diànjìng xuǎnshǒu"
   },
   {
    "zh": "电竞比赛",
    "vn": "giải đấu thể thao điện tử",
    "py": "Diànjìng bǐsài"
   },
   {
    "zh": "电竞行业",
    "vn": "ngành thể thao điện tử",
    "py": "Diànjìng hángyè"
   },
   {
    "zh": "电竞俱乐部",
    "vn": "câu lạc bộ eSports",
    "py": "Diànjìng jùlèbù"
   }
  ],
  "patterns": [
   {
    "s": "电竞 + N (选手 / 比赛 / 行业)",
    "m": "Làm định ngữ trực tiếp, không cần 的"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thể thao điện tử đã trở thành nội dung thi đấu chính thức của Đại hội Thể thao châu Á.",
    "answer": "电竞已经成为亚运会的正式比赛项目。",
    "note": "亚运会 = Đại hội Thể thao châu Á (ASIAD).",
    "pair": "电竞 · 比赛项目",
    "answerPy": "Diànjìng yǐjīng chéngwéi Yàyùnhuì de zhèngshì bǐsài xiàngmù."
   },
   {
    "promptLang": "vi",
    "prompt": "Đừng xem thể thao điện tử là “chơi game” suông; nói trắng ra, đó là một ngành cạnh tranh rất khốc liệt.",
    "answer": "别把电竞看成单纯的打游戏，说白了，它是一个竞争非常激烈的行业。",
    "note": "Ôn 说白了 (顶石 Bài 6).",
    "pair": "说白了 · 电竞",
    "answerPy": "Bié bǎ diànjìng kànchéng dānchún de dǎ yóuxì, Shuōbái le, tā shì yí ge jìngzhēng fēicháng jīliè de hángyè."
   }
  ],
  "n": 3,
  "lesson": 1,
  "ex_zh": "一时间，电竞职业选手也成为了媒体争相报道的热点。",
  "ex_py": "Yìshíjiān, diànjìng zhíyè xuǎnshǒu yě chéngwéi le méitǐ zhēngxiāng bàodào de rèdiǎn.",
  "ex_vn": "Trong một thời gian ngắn, tuyển thủ eSports chuyên nghiệp cũng trở thành tâm điểm mà báo chí đua nhau đưa tin."
 },
 {
  "zh": "争相",
  "py": "zhēngxiāng",
  "pos": "Phó từ",
  "vn": "tranh nhau (làm gì), đua nhau",
  "hv": "tranh tương",
  "em": "🏃",
  "explain": [
   "Sách giải thích: tranh nhau (làm) (相互争着（做）). 相 ở đây là “lẫn nhau” (đọc xiāng), giống 互相. Sách nêu khung 争相 + V: 争相报道 (đua nhau đưa tin), 争相开放 (hoa đua nở), 争相观看 (chen nhau xem).",
   "Ba lưu ý: (1) chủ ngữ phải là SỐ NHIỀU (媒体, 各平台, 数万人) vì phải có nhiều bên mới “tranh”; (2) theo sau là động từ hai âm tiết, thường không có tân ngữ dài; (3) sắc thái văn viết, báo chí. So với 纷纷 (lần lượt, tới tấp — chỉ nhiều người cùng làm), 争相 nhấn mạnh “sợ chậm chân, tranh làm trước” — xem phần Phân biệt từ."
  ],
  "usage": "Chủ ngữ số nhiều + 争相 + V hai âm tiết (报道 / 开放 / 观看 / 购买 / 模仿). Ví dụ của sách: 双十一期间，各电商平台争相降价促销。 (từ mở rộng *)",
  "collo": [
   "争相报道",
   "争相开放",
   "争相观看",
   "争相购买"
  ],
  "exList": [
   {
    "zh": "一时间，电竞职业选手也成为了媒体争相报道的热点——打游戏原来也是职业！",
    "vn": "Trong chốc lát, tuyển thủ eSports chuyên nghiệp cũng thành tâm điểm báo chí đua nhau đưa tin — hoá ra chơi game cũng là một nghề!",
    "py": "Yìshíjiān, diànjìng zhíyè xuǎnshǒu yě chéngwéi le méitǐ zhēngxiāng bàodào de rèdiǎn — dǎ yóuxì yuánlái yě shì zhíyè!"
   },
   {
    "zh": "双十一期间，各电商平台争相降价促销。",
    "vn": "Dịp “Ngày độc thân 11/11”, các sàn thương mại điện tử đua nhau giảm giá khuyến mãi.",
    "py": "Shuāng Shíyī qījiān, gè diànshāng píng tái zhēngxiāng jiàngjià cùxiāo."
   },
   {
    "zh": "农历八月中旬，数万人纷纷赶往浙江，争相观看钱塘江大潮。",
    "vn": "Giữa tháng Tám âm lịch, hàng vạn người lũ lượt kéo tới Chiết Giang, chen nhau ngắm sóng triều sông Tiền Đường.",
    "py": "Nónglì bāyuè zhōngxún, shù wàn rén fēnfēn gǎnwǎng Zhèjiāng, zhēngxiāng guānkàn Qiántáng Jiāng dà cháo."
   }
  ],
  "colloFull": [
   {
    "zh": "争相报道",
    "vn": "đua nhau đưa tin",
    "py": "Zhēngxiāng bàodào"
   },
   {
    "zh": "争相开放",
    "vn": "(hoa) đua nhau nở",
    "py": "Zhēngxiāng kāifàng"
   },
   {
    "zh": "争相观看",
    "vn": "chen nhau xem",
    "py": "Zhēngxiāng guānkàn"
   },
   {
    "zh": "争相模仿",
    "vn": "đua nhau bắt chước",
    "py": "Zhēngxiāng mófǎng"
   }
  ],
  "patterns": [
   {
    "s": "Chủ ngữ số nhiều + 争相 + V",
    "m": "Nhiều bên tranh nhau làm cùng một việc"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Vừa vào xuân, hoa trong công viên đua nhau nở rộ.",
    "answer": "春天一到，公园里的花争相开放。",
    "note": "争相开放 — khung của sách.",
    "pair": "争相开放",
    "answerPy": "Chūntiān yí dào, gōngyuán lǐ de huā zhēngxiāng kāifàng."
   },
   {
    "promptLang": "vi",
    "prompt": "Sau khi nổi tiếng, anh ấy liên tục xuất hiện trên truyền hình, các hãng quảng cáo tranh nhau mời làm đại diện.",
    "answer": "走红以后，他频频在电视上露面，广告商争相请他代言。",
    "note": "Ôn 频频 (顶石 Bài 14); 走红 (khung 走～ của bài này).",
    "pair": "频频 · 争相",
    "answerPy": "Zǒuhóng yǐhòu, tā pínpin zài diànshì shàng lòu miàn, guǎnggào shāng zhēngxiāng qǐng tā dàiyán."
   }
  ],
  "n": 4,
  "lesson": 1,
  "ex_zh": "一时间，电竞职业选手也成为了媒体争相报道的热点——打游戏原来也是职业！",
  "ex_py": "Yìshíjiān, diànjìng zhíyè xuǎnshǒu yě chéngwéi le méitǐ zhēngxiāng bàodào de rèdiǎn — dǎ yóuxì yuánlái yě shì zhíyè!",
  "ex_vn": "Trong chốc lát, tuyển thủ eSports chuyên nghiệp cũng thành tâm điểm báo chí đua nhau đưa tin — hoá ra chơi game cũng là một nghề!"
 },
 {
  "zh": "伴随",
  "py": "bànsuí",
  "pos": "Động từ",
  "vn": "đi cùng, đi kèm, song hành; cùng với",
  "hv": "bạn tùy",
  "em": "🤝",
  "explain": [
   "Sách giải thích: đi cùng, đi theo (随同；跟随). Trong văn viết rất hay dùng dạng 伴随着 + N, đứng đầu câu làm trạng ngữ: 伴随着改革开放的浪潮 = cùng với làn sóng cải cách mở cửa.",
   "伴随着…… gần nghĩa 随着…… nhưng 伴随 có hình ảnh “đi song song, đồng hành”; còn có thể làm vị ngữ có tân ngữ chỉ người: 这首歌伴随了我的童年 (bài hát gắn bó với tuổi thơ tôi). Cụm 伴随而来 = kéo theo, theo đó mà đến."
  ],
  "usage": "伴随着 + N (的发展 / 浪潮 / 进程)，……; N + 伴随 + người + 一生 / 成长; ……也伴随而来.",
  "collo": [
   "伴随着",
   "伴随一生",
   "伴随成长",
   "伴随而来"
  ],
  "exList": [
   {
    "zh": "事实上，伴随着改革开放的浪潮，各种全新的职业种类应运而生。",
    "vn": "Thực ra, cùng với làn sóng cải cách mở cửa, đủ loại nghề nghiệp hoàn toàn mới đã ra đời đúng thời.",
    "py": "Shìshí shàng, bàn suízhe gǎigé kāifàng de làngcháo, gèzhǒng quánxīn de zhíyè zhǒnglèi yìngyùn'érshēng."
   },
   {
    "zh": "伴随着城市化进程的加快，越来越多的年轻人离开农村到大城市打拼。",
    "vn": "Cùng với tốc độ đô thị hoá ngày càng nhanh, ngày càng nhiều thanh niên rời nông thôn lên thành phố lớn lập nghiệp.",
    "py": "Bàn suízhe chéngshì huà jìnchéng de jiākuài, yuèláiyuè duō de niánqīngrén líkāi nóngcūn dào dà chéngshì dǎpīn."
   },
   {
    "zh": "这首老歌伴随了我们这一代人的整个青春。",
    "vn": "Bài hát cũ này đã gắn bó với trọn tuổi thanh xuân của cả thế hệ chúng tôi.",
    "py": "Zhè shǒu lǎo gē bànsuí le wǒmen zhè yí dài rén de zhěnggè qīngchūn."
   }
  ],
  "colloFull": [
   {
    "zh": "伴随着……的发展",
    "vn": "cùng với sự phát triển của …",
    "py": "Bàn suízhe…… de fāzhǎn"
   },
   {
    "zh": "伴随一生",
    "vn": "theo suốt cuộc đời",
    "py": "Bànsuí yìshēng"
   },
   {
    "zh": "伴随孩子成长",
    "vn": "đồng hành cùng con lớn lên",
    "py": "Bànsuí háizi chéngzhǎng"
   },
   {
    "zh": "问题也伴随而来",
    "vn": "vấn đề cũng kéo theo",
    "py": "Wèntí yě bànsuí ér lái"
   }
  ],
  "patterns": [
   {
    "s": "伴随着 + N，……",
    "m": "Trạng ngữ đầu câu: cùng với …"
   },
   {
    "s": "N + 伴随 + 人 + 一生",
    "m": "Cái gì gắn bó với ai"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cùng với sự phát triển kinh tế, nhu cầu du lịch của người dân ngày càng tăng.",
    "answer": "伴随着经济的发展，人们的旅游需求日益增长。",
    "note": "伴随着 + N 的发展 đứng đầu câu.",
    "pair": "伴随着",
    "answerPy": "Bàn suízhe jīngjì de fāzhǎn, rénmen de lǚyóu xūqiú rìyì zēngzhǎng."
   },
   {
    "promptLang": "vi",
    "prompt": "Cùng với sự phổ biến của mua sắm trực tuyến, thói quen tiêu dùng thay đổi, rồi tiến thêm một bước ảnh hưởng tới sự tồn tại của cửa hàng truyền thống.",
    "answer": "伴随着网购的普及，人们的消费习惯改变了，进而影响到了传统商店的生存。",
    "note": "Ôn 进而 (顶石 Bài 13).",
    "pair": "进而 · 伴随",
    "answerPy": "Bàn suízhe wǎnggòu de pǔjí, rénmen de xiāofèi xíguàn gǎibiàn le, jìn'ér yǐngxiǎng dào le chuántǒng shāngdiàn de shēngcún."
   }
  ],
  "n": 5,
  "lesson": 1,
  "ex_zh": "事实上，伴随着改革开放的浪潮，各种全新的职业种类应运而生。",
  "ex_py": "Shìshí shàng, bàn suízhe gǎigé kāifàng de làngcháo, gèzhǒng quánxīn de zhíyè zhǒnglèi yìngyùn'érshēng.",
  "ex_vn": "Thực ra, cùng với làn sóng cải cách mở cửa, đủ loại nghề nghiệp hoàn toàn mới đã ra đời đúng thời."
 },
 {
  "zh": "浪潮",
  "py": "làngcháo",
  "pos": "Danh từ",
  "vn": "làn sóng, trào lưu lớn (nghĩa bóng)",
  "hv": "lãng triều",
  "em": "🌊",
  "explain": [
   "Sách giải thích: ví trào lưu xã hội nổi lên với quy mô lớn (比喻大规模兴起的社会潮流). Nghĩa gốc là sóng triều cuồn cuộn.",
   "Tiếng Việt cũng dùng “làn sóng” theo nghĩa bóng y hệt nên rất dễ nhớ. Động từ hay đi kèm: 掀起 (dấy lên) 浪潮, 席卷 (càn quét) 全国, 卷入 (bị cuốn vào) 浪潮. Định ngữ thường gặp: 改革开放的浪潮, 数字化浪潮, 创业浪潮, 下海经商的浪潮."
  ],
  "usage": "(掀起 / 卷入 / 赶上) + 浪潮; N 的 + 浪潮 (改革开放 / 数字化 / 创业); 一股 + 浪潮. (từ mở rộng *)",
  "collo": [
   "改革浪潮",
   "数字化浪潮",
   "创业浪潮",
   "掀起浪潮"
  ],
  "exList": [
   {
    "zh": "伴随着改革开放的浪潮，各种全新的职业种类应运而生。",
    "vn": "Cùng với làn sóng cải cách mở cửa, đủ loại nghề mới hoàn toàn đã ra đời đúng lúc.",
    "py": "Bàn suízhe gǎigé kāifàng de làngcháo, gèzhǒng quánxīn de zhíyè zhǒnglèi yìngyùn'érshēng."
   },
   {
    "zh": "在数字化浪潮中，不愿意学习新技术的企业很可能被淘汰。",
    "vn": "Trong làn sóng số hoá, doanh nghiệp không chịu học công nghệ mới rất có thể bị đào thải.",
    "py": "Zài shùzì huà làngcháo zhōng, bú yuànyì xuéxí xīn jìshù de qǐyè hěn kěnéng bèi táotài."
   },
   {
    "zh": "上世纪九十年代，一股“下海”经商的浪潮席卷全国。",
    "vn": "Những năm 90 thế kỷ trước, một làn sóng “nhảy ra biển” làm kinh doanh đã càn quét khắp cả nước.",
    "py": "Shàng shìjì jiǔshí niándài, yì gǔ “xià hǎi” jīngshāng de làngcháo xíjuǎn quánguó."
   }
  ],
  "colloFull": [
   {
    "zh": "改革开放的浪潮",
    "vn": "làn sóng cải cách mở cửa",
    "py": "Gǎigé kāifàng de làngcháo"
   },
   {
    "zh": "数字化浪潮",
    "vn": "làn sóng số hoá",
    "py": "Shùzì huà làngcháo"
   },
   {
    "zh": "掀起一股浪潮",
    "vn": "dấy lên một làn sóng",
    "py": "Xiānqǐ yì gǔ làngcháo"
   },
   {
    "zh": "卷入浪潮",
    "vn": "bị cuốn vào làn sóng",
    "py": "Juàn rù làngcháo"
   }
  ],
  "patterns": [
   {
    "s": "掀起 / 席卷 + 一股 + ……的浪潮",
    "m": "Dấy lên / càn quét một làn sóng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Làn sóng khởi nghiệp đã cuốn hàng triệu bạn trẻ vào cuộc.",
    "answer": "创业浪潮把数以百万计的年轻人卷了进来。",
    "note": "把 + O + 卷进来; 数以百万计 = tính bằng triệu.",
    "pair": "创业浪潮",
    "answerPy": "Chuàngyè làngcháo bǎ shù yǐ bǎi wàn jì de niánqīngrén juàn le jìnlai."
   },
   {
    "promptLang": "vi",
    "prompt": "Trước làn sóng trí tuệ nhân tạo, lo lắng cũng vô ích, chi bằng học thêm vài kỹ năng mới.",
    "answer": "面对人工智能浪潮，担心也没用，不妨多学几项新技能。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨 · 浪潮",
    "answerPy": "Miànduì réngōng zhìnéng làngcháo, dānxīn yě méiyòng, bùfáng duō xué jǐ xiàng xīn jìnéng."
   }
  ],
  "n": 6,
  "lesson": 1,
  "ex_zh": "伴随着改革开放的浪潮，各种全新的职业种类应运而生。",
  "ex_py": "Bàn suízhe gǎigé kāifàng de làngcháo, gèzhǒng quánxīn de zhíyè zhǒnglèi yìngyùn'érshēng.",
  "ex_vn": "Cùng với làn sóng cải cách mở cửa, đủ loại nghề mới hoàn toàn đã ra đời đúng lúc."
 },
 {
  "zh": "飞速",
  "py": "fēisù",
  "pos": "Phó từ",
  "vn": "cực nhanh, như bay, vùn vụt",
  "hv": "phi tốc",
  "em": "🚀",
  "explain": [
   "Sách giải thích: một cách hết sức nhanh chóng (非常迅速地). Thường đứng trước động từ chỉ sự thay đổi: 飞速发展, 飞速增长, 飞速变化.",
   "Trong 得益于全球互联网的飞速发展, 飞速 làm định ngữ cho danh từ hoá 发展 (= sự phát triển vùn vụt). Từ cùng họ: 迅速 (nhanh chóng, trung tính), 高速 (tốc độ cao), 神速 (nhanh như thần). Tiếng Việt: “như vũ bão”, “chóng mặt”, “vùn vụt”."
  ],
  "usage": "飞速 + 发展 / 增长 / 变化 / 前进; N 的 + 飞速发展.",
  "collo": [
   "飞速发展",
   "飞速增长",
   "飞速变化",
   "飞速流逝"
  ],
  "exList": [
   {
    "zh": "特别是近年来，得益于全球互联网的飞速发展，都市人消费需求日益多元化。",
    "vn": "Đặc biệt mấy năm gần đây, nhờ Internet toàn cầu phát triển như vũ bão, nhu cầu tiêu dùng của người thành thị ngày càng đa dạng.",
    "py": "Tèbié shì Jìnnián lái, déyì yú quánqiú hùliánwǎng de fēisù fāzhǎn, dūshìrén xiāofèi xūqiú rìyì duōyuánhuà."
   },
   {
    "zh": "这几年中国的高铁建设飞速发展，坐火车出行变得非常方便。",
    "vn": "Mấy năm nay việc xây dựng đường sắt cao tốc ở Trung Quốc phát triển vùn vụt, đi lại bằng tàu trở nên rất tiện.",
    "py": "Zhè jǐ nián Zhōngguó de gāotiě jiànshè fēisù fāzhǎn, zuò huǒchē chūxíng biànde fēicháng fāngbiàn."
   },
   {
    "zh": "一年飞速过去了，他的中文水平也有了明显提高。",
    "vn": "Một năm trôi qua vùn vụt, trình độ tiếng Trung của anh ấy cũng tiến bộ rõ rệt.",
    "py": "Yì nián fēisù guòqu le, tā de Zhōngwén shuǐpíng yě yǒu le míngxiǎn tígāo."
   }
  ],
  "colloFull": [
   {
    "zh": "飞速发展",
    "vn": "phát triển như vũ bão",
    "py": "Fēisù fāzhǎn"
   },
   {
    "zh": "飞速增长",
    "vn": "tăng trưởng chóng mặt",
    "py": "Fēisù zēngzhǎng"
   },
   {
    "zh": "飞速变化",
    "vn": "thay đổi chóng mặt",
    "py": "Fēisù biànhuà"
   },
   {
    "zh": "时间飞速流逝",
    "vn": "thời gian trôi vùn vụt",
    "py": "Shíjiān fēisù liúshì"
   }
  ],
  "patterns": [
   {
    "s": "飞速 + V (发展 / 增长)",
    "m": "Trạng ngữ, không cần 地"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thương mại điện tử phát triển như vũ bão, nhiều cửa hàng truyền thống buộc phải chuyển đổi.",
    "answer": "电子商务飞速发展，许多传统商店不得不转型。",
    "note": "飞速发展; 转型 = chuyển đổi mô hình.",
    "pair": "飞速发展",
    "answerPy": "Diànzǐ shāngwù fēisù fāzhǎn, xǔduō chuántǒng shāngdiàn bùdébù zhuǎnxíng."
   },
   {
    "promptLang": "vi",
    "prompt": "Công nghệ thay đổi chóng mặt, đến mức kiến thức học hôm nay vài năm sau có thể đã lỗi thời.",
    "answer": "科技飞速发展，以致今天学的知识几年后可能就过时了。",
    "note": "Ôn 以致 (顶石 Bài 5) — kết quả thường không mong muốn.",
    "pair": "以致 · 飞速",
    "answerPy": "Kējì fēisù fāzhǎn, yǐzhì jīntiān xué de zhīshi jǐ nián hòu kěnéng jiù guòshí le."
   }
  ],
  "n": 7,
  "lesson": 1,
  "ex_zh": "特别是近年来，得益于全球互联网的飞速发展，都市人消费需求日益多元化。",
  "ex_py": "Tèbié shì Jìnnián lái, déyì yú quánqiú hùliánwǎng de fēisù fāzhǎn, dūshìrén xiāofèi xūqiú rìyì duōyuánhuà.",
  "ex_vn": "Đặc biệt mấy năm gần đây, nhờ Internet toàn cầu phát triển như vũ bão, nhu cầu tiêu dùng của người thành thị ngày càng đa dạng."
 },
 {
  "zh": "催生",
  "py": "cuīshēng",
  "pos": "Động từ",
  "vn": "thúc đẩy (cái mới) ra đời, làm nảy sinh",
  "hv": "thôi sinh",
  "em": "🌱",
  "explain": [
   "Sách giải thích: thúc đẩy sự vật ra đời và phát triển (促进事物产生发展). Nghĩa gốc trong y học là “thúc đẻ” (催生剂 = thuốc thúc đẻ).",
   "Chủ ngữ thường là một hiện tượng, nhu cầu, công nghệ; tân ngữ là cái mới: 催生了一大批新职业. Sắc thái trung tính đến tích cực. Đừng nhầm với 滋生 (nảy sinh, sinh sôi — thường là cái XẤU: 滋生腐败, 滋生细菌); đây chính là bẫy trong 趁热打铁 二 câu 4."
  ],
  "usage": "Hiện tượng / nhu cầu + 催生 (了 / 出) + cái mới (职业 / 需求 / 产业 / 业态). (từ mở rộng *)",
  "collo": [
   "催生新职业",
   "催生需求",
   "催生出",
   "催生新业态"
  ],
  "exList": [
   {
    "zh": "对于服务的专业化需求也不断增多，催生了一大批新职业群体。",
    "vn": "Nhu cầu dịch vụ chuyên nghiệp cũng không ngừng tăng, làm nảy sinh cả một lớp người làm nghề mới.",
    "py": "Duìyú fúwù de zhuānyèhuà xūqiú yě búduàn zēngduō, cuīshēng le yí dà pī xīn zhíyè qúntǐ."
   },
   {
    "zh": "网购的普及催生了快递员、外卖骑手等大量新岗位。",
    "vn": "Sự phổ biến của mua sắm trực tuyến đã sinh ra rất nhiều vị trí việc làm mới như nhân viên chuyển phát, shipper giao đồ ăn.",
    "py": "Wǎnggòu de pǔjí cuīshēng le kuàidìyuán, wàimài qíshǒu děng dàliàng xīn gǎngwèi."
   },
   {
    "zh": "人口老龄化催生了巨大的养老服务需求。",
    "vn": "Già hoá dân số đã làm nảy sinh nhu cầu dịch vụ dưỡng lão khổng lồ.",
    "py": "Rénkǒu lǎo líng huà cuīshēng le jùdà de yǎnglǎo fúwù xūqiú."
   }
  ],
  "colloFull": [
   {
    "zh": "催生新职业",
    "vn": "làm nảy sinh nghề mới",
    "py": "Cuīshēng xīn zhíyè"
   },
   {
    "zh": "催生需求",
    "vn": "tạo ra nhu cầu",
    "py": "Cuīshēng xūqiú"
   },
   {
    "zh": "催生出新产业",
    "vn": "sinh ra ngành mới",
    "py": "Cuīshēng chū xīn chǎnyè"
   },
   {
    "zh": "催生新业态",
    "vn": "sinh ra mô hình kinh doanh mới",
    "py": "Cuīshēng xīn yè tài"
   }
  ],
  "patterns": [
   {
    "s": "A + 催生(了) + B",
    "m": "A thúc đẩy B ra đời"
   },
   {
    "s": "成为催生……的土壤",
    "m": "trở thành mảnh đất sinh ra …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lối sống bận rộn của người thành thị đã làm nảy sinh nghề dắt chó đi dạo thuê.",
    "answer": "城市人忙碌的生活方式催生了“遛狗师”这一职业。",
    "note": "A 催生了 B; 这一职业 = nghề này.",
    "pair": "催生",
    "answerPy": "Chéngshì rén mánglù de shēnghuó fāngshì cuīshēng le “liù gǒu shī” zhè yì zhíyè."
   },
   {
    "promptLang": "vi",
    "prompt": "Không phải mọi nhu cầu đều tạo ra được nghề mới; có những nhu cầu chỉ là trào lưu nhất thời.",
    "answer": "并非所有需求都能催生新职业，有的需求只是一时的潮流。",
    "note": "Ôn 并非 (顶石 Bài 1).",
    "pair": "并非 · 催生",
    "answerPy": "Bìngfēi suǒyǒu xūqiú dōu néng cuīshēng xīn zhíyè, yǒude xūqiú zhǐshì yìshí de cháoliú."
   }
  ],
  "n": 8,
  "lesson": 1,
  "ex_zh": "对于服务的专业化需求也不断增多，催生了一大批新职业群体。",
  "ex_py": "Duìyú fúwù de zhuānyèhuà xūqiú yě búduàn zēngduō, cuīshēng le yí dà pī xīn zhíyè qúntǐ.",
  "ex_vn": "Nhu cầu dịch vụ chuyên nghiệp cũng không ngừng tăng, làm nảy sinh cả một lớp người làm nghề mới."
 },
 {
  "zh": "顶级",
  "py": "dǐngjí",
  "pos": "Tính từ (thuộc tính từ)",
  "vn": "cao cấp nhất, hàng đầu, đẳng cấp nhất",
  "hv": "đỉnh cấp",
  "em": "🏆",
  "explain": [
   "Sách giải thích: thuộc tính từ (属性词); cấp bậc cao nhất, trình độ cao nhất (最高级别的，水平最高的). “Thuộc tính từ” nghĩa là chủ yếu làm định ngữ đứng trước danh từ: 顶级专家, 顶级品牌, 顶级流量主播.",
   "Vì là thuộc tính từ nên không nói *很顶级; muốn làm vị ngữ phải dùng 是……的: 他的厨艺是顶级的. (Trên mạng người trẻ có nói “太顶级了”, nhưng đó là khẩu ngữ mạng, bài viết không dùng.) Phân biệt với 顶尖 ở phần Phân biệt từ."
  ],
  "usage": "顶级 + N (专家 / 品牌 / 酒店 / 水平 / 流量); 是……顶级的.",
  "collo": [
   "顶级专家",
   "顶级品牌",
   "顶级水平",
   "顶级流量"
  ],
  "exList": [
   {
    "zh": "直播界两大顶级流量主播李佳琦、薇娅轮番登上热搜。",
    "vn": "Hai streamer có lượng người xem hàng đầu giới livestream là Lý Giai Kỳ và Vi Á thay phiên nhau lên top tìm kiếm.",
    "py": "Zhíbō jiè liǎng dà dǐngjí liúliàng zhǔbō Lǐ Jiāqí, Wēiyà lúnfān dēngshàng rèsōu."
   },
   {
    "zh": "这家酒店请来了国内顶级厨师，菜价自然不便宜。",
    "vn": "Khách sạn này mời đầu bếp hàng đầu trong nước về, giá món ăn đương nhiên không rẻ.",
    "py": "Zhè jiā jiǔdiàn qǐnglái le guónèi dǐngjí chúshī, càijià zìrán bú piányi."
   },
   {
    "zh": "想成为顶级运动员，天赋和汗水缺一不可。",
    "vn": "Muốn trở thành vận động viên đỉnh cao, thiên phú và mồ hôi thiếu một thứ cũng không được.",
    "py": "Xiǎng chéngwéi dǐngjí yùndòngyuán, tiānfù hé hànshuǐ quē yí bù kě."
   }
  ],
  "colloFull": [
   {
    "zh": "顶级专家",
    "vn": "chuyên gia hàng đầu",
    "py": "Dǐngjí zhuānjiā"
   },
   {
    "zh": "顶级品牌",
    "vn": "thương hiệu cao cấp nhất",
    "py": "Dǐngjí pǐnpái"
   },
   {
    "zh": "顶级水平",
    "vn": "trình độ đỉnh cao",
    "py": "Dǐngjí shuǐpíng"
   },
   {
    "zh": "顶级流量主播",
    "vn": "streamer “top” lượng xem",
    "py": "Dǐngjí liúliàng zhǔbō"
   }
  ],
  "patterns": [
   {
    "s": "顶级 + N",
    "m": "Chỉ làm định ngữ (thuộc tính từ)"
   },
   {
    "s": "N + 是 + 顶级的",
    "m": "Muốn làm vị ngữ phải dùng 是……的"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hội nghị lần này quy tụ các nhà khoa học hàng đầu thế giới.",
    "answer": "这次会议汇聚了世界顶级科学家。",
    "note": "汇聚 = quy tụ; 顶级 làm định ngữ.",
    "pair": "顶级科学家",
    "answerPy": "Zhè cì huìyì huì jù le shìjiè dǐngjí kēxuéjiā."
   },
   {
    "promptLang": "vi",
    "prompt": "Chuyên gia hàng đầu thì có đầy, nhưng người sẵn sàng về vùng núi thì không nhiều.",
    "answer": "顶级专家有的是，愿意到山区去的却不多。",
    "note": "Ôn ……有的是 (顶石 Bài 7).",
    "pair": "有的是 · 顶级",
    "answerPy": "Dǐngjí zhuānjiā yǒudeshì, yuànyì dào shānqū qù de què bù duō."
   }
  ],
  "n": 9,
  "lesson": 1,
  "ex_zh": "直播界两大顶级流量主播李佳琦、薇娅轮番登上热搜。",
  "ex_py": "Zhíbō jiè liǎng dà dǐngjí liúliàng zhǔbō Lǐ Jiāqí, Wēiyà lúnfān dēngshàng rèsōu.",
  "ex_vn": "Hai streamer có lượng người xem hàng đầu giới livestream là Lý Giai Kỳ và Vi Á thay phiên nhau lên top tìm kiếm."
 },
 {
  "zh": "流量",
  "py": "liúliàng",
  "pos": "Danh từ",
  "vn": "dung lượng mạng (data); lượng truy cập, lượt xem",
  "hv": "lưu lượng",
  "em": "📶",
  "explain": [
   "Sách giải thích: chỉ lưu lượng mạng, tức lượng dữ liệu truyền trên mạng trong một đơn vị thời gian (指网络流量，在单位时间内网络上传输的数据量). Đời thường: 手机流量 = data 3G/4G của điện thoại.",
   "Trong giới mạng xã hội, 流量 còn mang nghĩa “lượt xem, sức hút đám đông”: 流量明星 (ngôi sao nhiều fan), 顶级流量主播, 博取流量 (câu view), 流量变现 (biến lượt xem thành tiền). Tiếng Việt cũng có “lưu lượng” (xe cộ, nước) nhưng với mạng ta nói “data”, “lượt xem”, “traffic”."
  ],
  "usage": "手机流量; 流量 + 明星 / 主播; 博取 / 带来 + 流量; 流量变现.",
  "collo": [
   "手机流量",
   "流量明星",
   "博取流量",
   "流量变现"
  ],
  "exList": [
   {
    "zh": "直播界两大顶级流量主播李佳琦、薇娅轮番登上热搜，“吸金”能力超强引人瞩目。",
    "vn": "Hai streamer “top” lượt xem là Lý Giai Kỳ và Vi Á thay nhau lên top tìm kiếm, khả năng “hút tiền” cực mạnh của họ khiến ai cũng chú ý.",
    "py": "Zhíbō jiè liǎng dà dǐngjí liúliàng zhǔbō Lǐ Jiāqí, Wēiyà lúnfān dēngshàng rèsōu, “xījīn” nénglì chāo qiáng yǐnrén-zhǔmù."
   },
   {
    "zh": "这个月我的手机流量快用完了，只能等连上无线网再看视频。",
    "vn": "Tháng này data điện thoại của tôi sắp hết, chỉ đành đợi bắt được wifi rồi mới xem video.",
    "py": "Zhège yuè wǒ de shǒujī liúliàng kuài yòngwán le, zhǐnéng děng liánshang wúxiàn wǎng zài kàn shìpín."
   },
   {
    "zh": "有些网红为了博取流量，故意制造争议话题。",
    "vn": "Một số người nổi tiếng trên mạng cố ý tạo ra chủ đề gây tranh cãi để câu view.",
    "py": "Yǒuxiē wǎnghóng wèile bó qǔ liúliàng, gùyì zhìzào zhēngyì huàtí."
   }
  ],
  "colloFull": [
   {
    "zh": "手机流量",
    "vn": "data điện thoại",
    "py": "Shǒujī liúliàng"
   },
   {
    "zh": "流量明星",
    "vn": "ngôi sao nhiều fan",
    "py": "Liúliàng míngxīng"
   },
   {
    "zh": "博取流量",
    "vn": "câu view",
    "py": "Bó qǔ liúliàng"
   },
   {
    "zh": "流量变现",
    "vn": "biến lượt xem thành tiền",
    "py": "Liúliàng biàn xiàn"
   }
  ],
  "patterns": [
   {
    "s": "流量 + N (明星 / 主播)",
    "m": "Người có lượng fan, lượt xem lớn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ở thời đại này, có lượt xem là có thu nhập.",
    "answer": "在这个时代，有流量就有收入。",
    "note": "有 A 就有 B.",
    "pair": "流量",
    "answerPy": "Zài zhège shídài, yǒu liúliàng jiù yǒu shōurù."
   },
   {
    "promptLang": "vi",
    "prompt": "Vì chút lượt xem mà bịa chuyện, cần gì phải khổ thế?",
    "answer": "为了一点流量就编造故事，何苦呢？",
    "note": "Ôn 何苦 (顶石 Bài 3).",
    "pair": "何苦 · 流量",
    "answerPy": "Wèile yìdiǎn liúliàng jiù biānzào gùshi, hékǔ ne?"
   }
  ],
  "n": 10,
  "lesson": 1,
  "ex_zh": "直播界两大顶级流量主播李佳琦、薇娅轮番登上热搜，“吸金”能力超强引人瞩目。",
  "ex_py": "Zhíbō jiè liǎng dà dǐngjí liúliàng zhǔbō Lǐ Jiāqí, Wēiyà lúnfān dēngshàng rèsōu, “xījīn” nénglì chāo qiáng yǐnrén-zhǔmù.",
  "ex_vn": "Hai streamer “top” lượt xem là Lý Giai Kỳ và Vi Á thay nhau lên top tìm kiếm, khả năng “hút tiền” cực mạnh của họ khiến ai cũng chú ý."
 },
 {
  "zh": "主播",
  "py": "zhǔbō",
  "pos": "Danh từ",
  "vn": "người dẫn chính (bản tin); streamer, host livestream",
  "hv": "chủ bá",
  "em": "🎙️",
  "explain": [
   "Sách giải thích: người đảm nhận nhiệm vụ phát thanh chính (担任主要播音任务的人) — nghĩa cũ là phát thanh viên, người dẫn bản tin.",
   "Ngày nay 主播 chủ yếu chỉ người livestream: 游戏主播, 美食主播, 带货主播 (host livestream bán hàng). Tiếng Việt: “streamer”, “host”, “MC livestream”. Động từ đi kèm: 当主播, 做主播."
  ],
  "usage": "新闻 / 游戏 / 美食 / 带货 + 主播; 当 / 做 + 主播. (từ mở rộng *)",
  "collo": [
   "新闻主播",
   "带货主播",
   "游戏主播",
   "当主播"
  ],
  "exList": [
   {
    "zh": "直播界两大顶级流量主播李佳琦、薇娅轮番登上热搜。",
    "vn": "Hai streamer “top” của giới livestream là Lý Giai Kỳ và Vi Á thay phiên nhau lên top tìm kiếm.",
    "py": "Zhíbō jiè liǎng dà dǐngjí liúliàng zhǔbō Lǐ Jiāqí, Wēiyà lúnfān dēngshàng rèsōu."
   },
   {
    "zh": "她大学毕业后没有去公司上班，而是当起了美食主播。",
    "vn": "Tốt nghiệp đại học, cô ấy không đi làm công ty mà làm streamer ẩm thực.",
    "py": "Tā dàxué bìyè hòu méiyǒu qù gōngsī shàngbān, érshì dāng qǐ le měishí zhǔbō."
   },
   {
    "zh": "这位新闻主播的普通话标准，声音也很有感染力。",
    "vn": "Người dẫn bản tin này nói tiếng phổ thông chuẩn, giọng cũng rất truyền cảm.",
    "py": "Zhè wèi xīnwén zhǔbō de pǔtōnghuà biāozhǔn, shēngyīn yě hěn yǒu gǎnrǎnlì."
   }
  ],
  "colloFull": [
   {
    "zh": "带货主播",
    "vn": "host livestream bán hàng",
    "py": "Dàihuò zhǔbō"
   },
   {
    "zh": "游戏主播",
    "vn": "streamer game",
    "py": "Yóuxì zhǔbō"
   },
   {
    "zh": "新闻主播",
    "vn": "người dẫn bản tin",
    "py": "Xīnwén zhǔbō"
   },
   {
    "zh": "当起了主播",
    "vn": "bắt đầu làm streamer",
    "py": "Dāng qǐ le zhǔbō"
   }
  ],
  "patterns": [
   {
    "s": "当 / 做 + 主播",
    "m": "Làm nghề streamer"
   },
   {
    "s": "V起了 + nghề",
    "m": "Bắt đầu làm (sắc thái bất ngờ)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cô ấy là host livestream bán mỹ phẩm nổi tiếng nhất công ty.",
    "answer": "她是公司里最有名的化妆品带货主播。",
    "note": "带货主播 = host livestream bán hàng.",
    "pair": "带货主播",
    "answerPy": "Tā shì gōngsī lǐ zuì yǒumíng de huàzhuāngpǐn dàihuò zhǔbō."
   },
   {
    "promptLang": "vi",
    "prompt": "Làm streamer nghe có vẻ nhàn, thật ra mỗi ngày phải lên sóng liền mấy tiếng.",
    "answer": "当主播看似轻松，实则每天要连续直播好几个小时。",
    "note": "Ôn 看似……实则 (顶石 Bài 15).",
    "pair": "看似……实则 · 主播",
    "answerPy": "Dāng zhǔbō kànsì qīngsōng, shí zé měitiān yào liánxù zhíbō hǎojǐ gè xiǎoshí."
   }
  ],
  "n": 11,
  "lesson": 1,
  "ex_zh": "直播界两大顶级流量主播李佳琦、薇娅轮番登上热搜。",
  "ex_py": "Zhíbō jiè liǎng dà dǐngjí liúliàng zhǔbō Lǐ Jiāqí, Wēiyà lúnfān dēngshàng rèsōu.",
  "ex_vn": "Hai streamer “top” của giới livestream là Lý Giai Kỳ và Vi Á thay phiên nhau lên top tìm kiếm."
 },
 {
  "zh": "轮番",
  "py": "lúnfān",
  "pos": "Phó từ",
  "vn": "thay phiên nhau, lần lượt dồn dập",
  "hv": "luân phiên",
  "em": "🔁",
  "explain": [
   "Sách giải thích: lần lượt thay nhau (làm việc gì) (轮流（做某件事）). Sách nêu khung 轮番 + V: 轮番出动, 轮番上场, 轮番上阵, 轮番上涨; ví dụ: 中场过后，我们队的几员大将轮番上阵，比分很快反超。",
   "轮番 hay dùng khi nhiều chủ thể (hoặc nhiều đợt) liên tiếp làm một việc, tạo cảm giác dồn dập, liên tục: 轮番登上热搜, 轮番下跌, 雨雪轮番登场. Khác 轮流 (chia lượt có trật tự, đời thường) — xem phần Phân biệt từ. Chữ 番 = lượt, phen (như 一番 = một phen)."
  ],
  "usage": "Chủ ngữ số nhiều + 轮番 + V (上阵 / 上场 / 出动 / 上涨 / 登场 / 轰炸). (từ mở rộng *)",
  "collo": [
   "轮番上阵",
   "轮番出动",
   "轮番上场",
   "轮番上涨"
  ],
  "exList": [
   {
    "zh": "直播界两大顶级流量主播李佳琦、薇娅轮番登上热搜。",
    "vn": "Hai streamer hàng đầu Lý Giai Kỳ và Vi Á thay phiên nhau leo lên top tìm kiếm.",
    "py": "Zhíbō jiè liǎng dà dǐngjí liúliàng zhǔbō Lǐ Jiāqí, Wēiyà lúnfān dēngshàng rèsōu."
   },
   {
    "zh": "11月下旬，该国汇市、股市轮番下跌，第三波金融危机的威力远超之前。",
    "vn": "Cuối tháng 11, thị trường ngoại hối và chứng khoán nước đó lần lượt lao dốc, sức tàn phá của đợt khủng hoảng tài chính thứ ba vượt xa trước đó.",
    "py": "11 yuè xiàxún, gāi guó huìshì, gǔshì lúnfān xiàdiē, dì sān bō jīnróng wēijī de wēi lì yuǎn chāo zhīqián."
   },
   {
    "zh": "中场过后，我们队的几员大将轮番上阵，比分很快反超。",
    "vn": "Sau giờ nghỉ giữa trận, mấy trụ cột của đội ta thay nhau vào sân, tỉ số nhanh chóng bị lật ngược.",
    "py": "Zhōngchǎng guòhòu, wǒmen duì de jǐ yuán dàjiàng lúnfān shàngzhèn, bǐfēn hěn kuài fǎnchāo."
   }
  ],
  "colloFull": [
   {
    "zh": "轮番上阵",
    "vn": "thay nhau ra trận",
    "py": "Lúnfān shàngzhèn"
   },
   {
    "zh": "轮番出动",
    "vn": "lần lượt xuất kích",
    "py": "Lúnfān chūdòng"
   },
   {
    "zh": "轮番上场",
    "vn": "thay nhau vào sân",
    "py": "Lúnfān shàngchǎng"
   },
   {
    "zh": "物价轮番上涨",
    "vn": "giá cả thay nhau tăng",
    "py": "Wùjià lúnfān shàngzhǎng"
   }
  ],
  "patterns": [
   {
    "s": "A、B + 轮番 + V",
    "m": "A, B thay nhau làm, dồn dập"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mấy ngày Tết, họ hàng thay phiên nhau đến nhà chúc Tết.",
    "answer": "春节那几天，亲戚们轮番上门拜年。",
    "note": "轮番上门 = lần lượt đến nhà.",
    "pair": "轮番",
    "answerPy": "Chūnjié nà jǐ tiān, qīnqi men lúnfān shàngmén bàinián."
   },
   {
    "promptLang": "vi",
    "prompt": "Bão và mưa lớn thay nhau ập đến khiến người dân ven biển phòng không xuể.",
    "answer": "台风和暴雨轮番来袭，让沿海居民防不胜防。",
    "note": "Ôn 防不胜防 (顶石 Bài 10).",
    "pair": "防不胜防 · 轮番",
    "answerPy": "Táifēng hé bàoyǔ lúnfān lái xí, ràng yánhǎi jūmín fáng bú shèng fáng."
   }
  ],
  "n": 12,
  "lesson": 1,
  "ex_zh": "直播界两大顶级流量主播李佳琦、薇娅轮番登上热搜。",
  "ex_py": "Zhíbō jiè liǎng dà dǐngjí liúliàng zhǔbō Lǐ Jiāqí, Wēiyà lúnfān dēngshàng rèsōu.",
  "ex_vn": "Hai streamer hàng đầu Lý Giai Kỳ và Vi Á thay phiên nhau leo lên top tìm kiếm."
 },
 {
  "zh": "吸金",
  "py": "xījīn",
  "pos": "Động từ",
  "vn": "hút tiền, hốt bạc, kiếm tiền rất nhanh",
  "hv": "hấp kim",
  "em": "💰",
  "explain": [
   "Sách giải thích: kiếm tiền nhanh (快速挣钱). 吸 = hút, 金 = tiền → “hút tiền”. Từ khẩu ngữ báo chí, trong bài được đặt trong ngoặc kép “吸金”.",
   "Có thể mang tân ngữ chỉ số tiền: 吸金五亿 (hốt năm trăm triệu tệ); hay gặp cụm 吸金能力 (khả năng hút tiền), 吸金大户 (“con gà đẻ trứng vàng”). Tiếng Việt: “hốt bạc”, “hút tiền”, “cỗ máy in tiền”. Đôi khi mang chút sắc thái phê phán (hút tiền của người tiêu dùng)."
  ],
  "usage": "吸金能力; 吸金 + số tiền; 疯狂吸金; 靠……吸金. (từ mở rộng *)",
  "collo": [
   "吸金能力",
   "疯狂吸金",
   "吸金大户",
   "靠……吸金"
  ],
  "exList": [
   {
    "zh": "李佳琦、薇娅轮番登上热搜，“吸金”能力超强引人瞩目。",
    "vn": "Lý Giai Kỳ, Vi Á thay nhau lên top tìm kiếm; khả năng “hốt bạc” siêu mạnh của họ khiến mọi người chú ý.",
    "py": "Lǐ Jiāqí, Wēiyà lúnfān dēngshàng rèsōu, “xījīn” nénglì chāo qiáng yǐnrén-zhǔmù."
   },
   {
    "zh": "这部电影上映第一周就吸金五亿元，成了今年的票房冠军。",
    "vn": "Bộ phim này tuần đầu công chiếu đã hốt năm trăm triệu tệ, trở thành quán quân phòng vé năm nay.",
    "py": "Zhè bù diànyǐng shàngyìng dì yì zhōu jiù xījīn wǔ yì yuán, chéng le jīnnián de piào fáng guànjūn."
   },
   {
    "zh": "一些景区靠门票和停车费“吸金”，游客意见很大。",
    "vn": "Một số khu du lịch “hút tiền” bằng vé vào cửa và phí gửi xe, du khách rất bất bình.",
    "py": "Yìxiē jǐngqū kào ménpiào hé tíng chēfèi “xījīn”, yóukè yìjiàn hěn dà."
   }
  ],
  "colloFull": [
   {
    "zh": "吸金能力",
    "vn": "khả năng hốt bạc",
    "py": "Xījīn nénglì"
   },
   {
    "zh": "吸金五亿",
    "vn": "hốt năm trăm triệu",
    "py": "Xījīn wǔ yì"
   },
   {
    "zh": "疯狂吸金",
    "vn": "hút tiền điên cuồng",
    "py": "Fēngkuáng xījīn"
   },
   {
    "zh": "吸金大户",
    "vn": "“cỗ máy in tiền”",
    "py": "Xījīn dà hù"
   }
  ],
  "patterns": [
   {
    "s": "靠 + N + 吸金",
    "m": "Dựa vào cái gì để hốt tiền"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Các trò chơi điện thoại miễn phí thực ra hốt bạc nhờ bán vật phẩm trong game.",
    "answer": "免费手游其实靠卖游戏道具“吸金”。",
    "note": "靠 + V + 吸金.",
    "pair": "吸金",
    "answerPy": "Miǎnfèi shǒu yóu qíshí kào mài yóuxì dàojù “xījīn”."
   },
   {
    "promptLang": "vi",
    "prompt": "Khả năng hốt bạc của các streamer hàng đầu khiến người ta trố mắt líu lưỡi.",
    "answer": "顶级主播的吸金能力令人瞠目结舌。",
    "note": "Ôn 瞠目结舌 (顶石 Bài 10).",
    "pair": "瞠目结舌 · 吸金",
    "answerPy": "Dǐngjí zhǔbō de xījīn nénglì lìng rén chēng mù jié shé."
   }
  ],
  "n": 13,
  "lesson": 1,
  "ex_zh": "李佳琦、薇娅轮番登上热搜，“吸金”能力超强引人瞩目。",
  "ex_py": "Lǐ Jiāqí, Wēiyà lúnfān dēngshàng rèsōu, “xījīn” nénglì chāo qiáng yǐnrén-zhǔmù.",
  "ex_vn": "Lý Giai Kỳ, Vi Á thay nhau lên top tìm kiếm; khả năng “hốt bạc” siêu mạnh của họ khiến mọi người chú ý."
 },
 {
  "zh": "经纪人",
  "py": "jīngjìrén",
  "pos": "Danh từ",
  "vn": "người quản lý, người đại diện (nghệ sĩ, VĐV); người môi giới",
  "hv": "kinh kỷ nhân",
  "em": "💼",
  "explain": [
   "Sách giải thích: người lo việc ký hợp đồng, sắp xếp biểu diễn, phát ngôn thay… cho ngôi sao, vận động viên chuyên nghiệp (为明星、职业运动员处理签约、安排演出、代替发言等事宜的人).",
   "Ngoài giới giải trí, thể thao còn có 房产经纪人 (môi giới bất động sản), 保险经纪人 (môi giới bảo hiểm). Tiếng Việt tuỳ ngữ cảnh: “quản lý”, “người đại diện”, “môi giới” — không dịch là “kinh kỷ nhân”. Trong bài, 经纪人 là một trong các nghề “sau ánh đèn” của một buổi livestream."
  ],
  "usage": "明星 / 体育 / 房产 + 经纪人; 由经纪人 + 安排 / 谈判 / 代为回应. (từ mở rộng *)",
  "collo": [
   "明星经纪人",
   "体育经纪人",
   "房产经纪人",
   "担任经纪人"
  ],
  "exList": [
   {
    "zh": "这些带货网红的一场直播背后，有来自五湖四海的专业人士——直播间的灯光师、试吃官、经纪人、客服、海外买手……",
    "vn": "Đằng sau một buổi livestream của những người nổi tiếng bán hàng ấy là những người làm chuyên nghiệp đến từ khắp nơi — kỹ thuật viên ánh sáng, người nếm thử, quản lý, chăm sóc khách hàng, buyer ở nước ngoài…",
    "py": "Zhèxiē dàihuò wǎnghóng de yì chǎng zhíbō bèihòu, yǒu láizì wǔhú-sìhǎi de zhuānyè rénshì — zhíbōjiān de dēngguāngshī, shìchīguān, jīngjìrén, kèfú, hǎiwài mǎishǒu……"
   },
   {
    "zh": "这位歌手的经纪人拒绝回答记者关于她私人生活的问题。",
    "vn": "Quản lý của nữ ca sĩ từ chối trả lời câu hỏi của phóng viên về đời tư của cô.",
    "py": "Zhè wèi gēshǒu de jīngjìrén jùjué huídá jìzhě guānyú tā sīrén shēnghuó de wèntí."
   },
   {
    "zh": "球员转会的合同细节，一般由经纪人代为谈判。",
    "vn": "Các chi tiết hợp đồng chuyển nhượng cầu thủ thường do người đại diện đàm phán thay.",
    "py": "Qiúyuán zhuǎn huì de hétong xìjié, yìbān yóu jīngjìrén dàiwéi tánpàn."
   }
  ],
  "colloFull": [
   {
    "zh": "明星经纪人",
    "vn": "quản lý ngôi sao",
    "py": "Míngxīng jīngjìrén"
   },
   {
    "zh": "体育经纪人",
    "vn": "người đại diện thể thao",
    "py": "Tǐyù jīngjìrén"
   },
   {
    "zh": "房产经纪人",
    "vn": "môi giới nhà đất",
    "py": "Fángchǎn jīngjìrén"
   },
   {
    "zh": "由经纪人安排",
    "vn": "do quản lý sắp xếp",
    "py": "Yóu jīngjìrén ānpái"
   }
  ],
  "patterns": [
   {
    "s": "由 + 经纪人 + V",
    "m": "Do người quản lý làm thay"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mọi lịch trình của cô ấy đều do người quản lý sắp xếp.",
    "answer": "她的所有行程都由经纪人安排。",
    "note": "由 + người + V.",
    "pair": "经纪人",
    "answerPy": "Tā de suǒyǒu xíng chéng dōu yóu jīngjìrén ānpái."
   },
   {
    "promptLang": "vi",
    "prompt": "Trước khi ký hợp đồng với người đại diện, tuyệt đối đừng ký khi chưa đọc kỹ điều khoản.",
    "answer": "和经纪人签约之前，切勿在没看清条款的情况下签字。",
    "note": "Ôn 切勿 (顶石 Bài 10).",
    "pair": "切勿 · 经纪人",
    "answerPy": "Hé jīngjìrén qiān yuē zhīqián, qièwù zài méi kànqīng tiáo kuǎn de qíngkuàng xià qiānzì."
   }
  ],
  "n": 14,
  "lesson": 1,
  "ex_zh": "这些带货网红的一场直播背后，有来自五湖四海的专业人士——直播间的灯光师、试吃官、经纪人、客服、海外买手……",
  "ex_py": "Zhèxiē dàihuò wǎnghóng de yì chǎng zhíbō bèihòu, yǒu láizì wǔhú-sìhǎi de zhuānyè rénshì — zhíbōjiān de dēngguāngshī, shìchīguān, jīngjìrén, kèfú, hǎiwài mǎishǒu……",
  "ex_vn": "Đằng sau một buổi livestream của những người nổi tiếng bán hàng ấy là những người làm chuyên nghiệp đến từ khắp nơi — kỹ thuật viên ánh sáng, người nếm thử, quản lý, chăm sóc khách hàng, buyer ở nước ngoài…"
 },
 {
  "zh": "买手",
  "py": "mǎishǒu",
  "pos": "Danh từ",
  "vn": "buyer — người chọn mua hàng cho cửa hàng, thương hiệu",
  "hv": "mãi thủ",
  "em": "🛍️",
  "explain": [
   "Sách giải thích: người mua theo dõi thông tin thời thượng mới nhất, căn cứ nhu cầu thị trường để kết nối bên cung và bên cầu (关注最新流行信息，根据市场需求，联系供求双方的买家). Sách nêu cụm 品牌买手, 职业买手.",
   "Đây là nghề, khác 买家 (người mua nói chung, đối lập 卖家). 海外买手 = người ở nước ngoài chọn mua hàng gửi về (gần với “order hộ”, “xách tay” ở Việt Nam). Chữ 手 chỉ người làm nghề, như 歌手, 选手, 高手."
  ],
  "usage": "品牌 / 职业 / 时装 / 海外 + 买手; 当买手. (từ mở rộng *)",
  "collo": [
   "品牌买手",
   "职业买手",
   "海外买手",
   "时装买手"
  ],
  "exList": [
   {
    "zh": "有来自五湖四海的专业人士——直播间的灯光师、试吃官、经纪人、客服、海外买手……",
    "vn": "Có những người làm chuyên nghiệp đến từ khắp nơi — kỹ thuật viên ánh sáng, người nếm thử, quản lý, chăm sóc khách hàng, buyer ở nước ngoài…",
    "py": "Yǒu láizì wǔhú-sìhǎi de zhuānyè rénshì — zhíbōjiān de dēngguāngshī, shìchīguān, jīngjìrén, kèfú, hǎiwài mǎishǒu……"
   },
   {
    "zh": "作为一名时装买手，她每年都要去巴黎和米兰看好几场时装秀。",
    "vn": "Là một buyer thời trang, năm nào cô ấy cũng phải sang Paris và Milan xem mấy buổi trình diễn.",
    "py": "Zuòwéi yì míng shí zhuāng mǎishǒu, tā měinián dōu yào qù Bālí hé Mǐlán kàn hǎojǐ chǎng shí zhuāng xiù."
   },
   {
    "zh": "这家商场的买手团队眼光很准，引进的新品牌都很受欢迎。",
    "vn": "Đội buyer của trung tâm thương mại này rất tinh mắt, thương hiệu mới nào họ đưa về cũng được ưa chuộng.",
    "py": "Zhè jiā shāngchǎng de mǎishǒu tuánduì yǎnguāng hěn zhǔn, yǐnjìn de xīn pǐnpái dōu hěn shòu huānyíng."
   }
  ],
  "colloFull": [
   {
    "zh": "品牌买手",
    "vn": "buyer cho thương hiệu",
    "py": "Pǐnpái mǎishǒu"
   },
   {
    "zh": "职业买手",
    "vn": "buyer chuyên nghiệp",
    "py": "Zhíyè mǎishǒu"
   },
   {
    "zh": "海外买手",
    "vn": "buyer ở nước ngoài",
    "py": "Hǎiwài mǎishǒu"
   },
   {
    "zh": "买手团队",
    "vn": "đội buyer",
    "py": "Mǎishǒu tuánduì"
   }
  ],
  "patterns": [
   {
    "s": "作为一名 + 买手",
    "m": "Với tư cách là một buyer"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Anh ấy làm buyer cho một thương hiệu thời trang, mùa nào cũng sang Hàn Quốc chọn hàng.",
    "answer": "他是一个服装品牌的买手，每季都要去韩国选货。",
    "note": "品牌买手; 选货 = chọn hàng.",
    "pair": "品牌买手",
    "answerPy": "Tā shì yí ge fúzhuāng pǐnpái de mǎishǒu, měi jì dōu yào qù Hánguó xuǎn huò."
   },
   {
    "promptLang": "vi",
    "prompt": "Buyer nói cho cùng là người chọn hàng trước giúp khách.",
    "answer": "买手说到底就是替顾客提前挑选商品的人。",
    "note": "Ôn 说到底 (顶石 Bài 6).",
    "pair": "说到底 · 买手",
    "answerPy": "Mǎishǒu shuō dàodǐ jiùshì tì gùkè tíqián tiāoxuǎn shāngpǐn de rén."
   }
  ],
  "n": 15,
  "lesson": 1,
  "ex_zh": "有来自五湖四海的专业人士——直播间的灯光师、试吃官、经纪人、客服、海外买手……",
  "ex_py": "Yǒu láizì wǔhú-sìhǎi de zhuānyè rénshì — zhíbōjiān de dēngguāngshī, shìchīguān, jīngjìrén, kèfú, hǎiwài mǎishǒu……",
  "ex_vn": "Có những người làm chuyên nghiệp đến từ khắp nơi — kỹ thuật viên ánh sáng, người nếm thử, quản lý, chăm sóc khách hàng, buyer ở nước ngoài…"
 },
 {
  "zh": "分众",
  "py": "fēnzhòng",
  "pos": "Động từ",
  "vn": "chia nhóm người dùng theo nhu cầu, phân khúc",
  "hv": "phân chúng",
  "em": "👥",
  "explain": [
   "Sách giải thích: căn cứ vào sự khác biệt nhu cầu… của người dùng để phân chia nhóm người (根据用户需求差异等情况划分人群). 分 = chia, 众 = đám đông.",
   "Thuật ngữ marketing, truyền thông; hay gặp dạng 分众化 (phân khúc hoá): 需求高度分众化 = nhu cầu bị chia nhỏ cao độ theo từng nhóm người. Tiếng Việt: “phân khúc khách hàng”, “chia nhóm công chúng”. Thường đi cùng 个性化 (cá nhân hoá) như trong bài."
  ],
  "usage": "分众化; 分众 + 传播 / 市场 / 营销; 高度分众化. (từ mở rộng *)",
  "collo": [
   "分众化",
   "分众传播",
   "分众市场",
   "高度分众"
  ],
  "exList": [
   {
    "zh": "所谓的“新”职业，也只是在这个需求高度分众化、个性化的时代，将人们的各种诉求细分出来的结果而已。",
    "vn": "Cái gọi là nghề “mới” cũng chỉ là kết quả của việc chia nhỏ đủ loại mong muốn của con người trong thời đại nhu cầu được phân khúc và cá nhân hoá cao độ mà thôi.",
    "py": "Suǒwèi de “xīn” zhíyè, yě zhǐshì zài zhège xūqiú gāodù fēnzhònghuà, gèxìnghuà de shídài, jiāng rénmen de gèzhǒng sùqiú xìfēn chūlai de jiéguǒ éryǐ."
   },
   {
    "zh": "分众传播的意思是针对不同人群投放不同的内容。",
    "vn": "Truyền thông phân khúc nghĩa là đưa những nội dung khác nhau tới những nhóm người khác nhau.",
    "py": "Fēnzhòng chuánbō de yìsi shì zhēnduì bùtóng rénqún tóufàng bùtóng de nèiróng."
   },
   {
    "zh": "电视台把观众分众以后，节目也做得越来越有针对性。",
    "vn": "Sau khi đài truyền hình chia khán giả thành từng nhóm, chương trình làm ra cũng ngày càng đúng đối tượng.",
    "py": "Diànshìtái bǎ guānzhòng fēnzhòng yǐhòu, jiémù yě zuò de yuèláiyuè yǒu zhēnduìxìng."
   }
  ],
  "colloFull": [
   {
    "zh": "分众化",
    "vn": "phân khúc hoá",
    "py": "Fēnzhònghuà"
   },
   {
    "zh": "分众传播",
    "vn": "truyền thông theo nhóm",
    "py": "Fēnzhòng chuánbō"
   },
   {
    "zh": "分众市场",
    "vn": "thị trường phân khúc",
    "py": "Fēnzhòng shìchǎng"
   },
   {
    "zh": "高度分众化",
    "vn": "phân khúc cao độ",
    "py": "Gāodù fēnzhònghuà"
   }
  ],
  "patterns": [
   {
    "s": "N + 高度分众化",
    "m": "Cái gì được chia nhóm rất nhỏ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thị trường ngày càng phân khúc, một sản phẩm khó làm vừa lòng tất cả mọi người.",
    "answer": "市场越来越分众化，一种产品很难让所有人都满意。",
    "note": "越来越 + 分众化.",
    "pair": "分众化",
    "answerPy": "Shìchǎng yuèláiyuè fēnzhònghuà, yì zhǒng chǎnpǐn hěn nán ràng suǒyǒu rén dōu mǎnyì."
   },
   {
    "promptLang": "vi",
    "prompt": "Đến quảng cáo trên mạng xã hội còn chia theo nhóm người xem, huống hồ là tạp chí chuyên ngành.",
    "answer": "连社交媒体上的广告都按人群分众投放，更不用说专业杂志了。",
    "note": "Ôn 连……也 / 都……，更不用说…… (顶石 Bài 5).",
    "pair": "连……更不用说 · 分众",
    "answerPy": "Lián shèjiāo méitǐ shàng de guǎnggào dōu àn rénqún fēnzhòng tóufàng, gèng búyòng shuō zhuānyè zázhì le."
   }
  ],
  "n": 16,
  "lesson": 1,
  "ex_zh": "所谓的“新”职业，也只是在这个需求高度分众化、个性化的时代，将人们的各种诉求细分出来的结果而已。",
  "ex_py": "Suǒwèi de “xīn” zhíyè, yě zhǐshì zài zhège xūqiú gāodù fēnzhònghuà, gèxìnghuà de shídài, jiāng rénmen de gèzhǒng sùqiú xìfēn chūlai de jiéguǒ éryǐ.",
  "ex_vn": "Cái gọi là nghề “mới” cũng chỉ là kết quả của việc chia nhỏ đủ loại mong muốn của con người trong thời đại nhu cầu được phân khúc và cá nhân hoá cao độ mà thôi."
 },
 {
  "zh": "细分",
  "py": "xìfēn",
  "pos": "Động từ",
  "vn": "chia nhỏ, phân chia chi tiết",
  "hv": "tế phân",
  "em": "🔍",
  "explain": [
   "Sách giải thích: phân chia tỉ mỉ (细致划分). 细 = nhỏ, tỉ mỉ.",
   "Trong kinh tế, 细分 thường làm định ngữ: 细分市场 (thị trường ngách), 细分领域 (lĩnh vực ngách), 细分人群. Cấu trúc động từ: 把 A 细分为 B, hoặc 细分出(来) (tách nhỏ ra được) như trong bài: 将人们的各种诉求细分出来."
  ],
  "usage": "把 + N + 细分为……; 细分出来; 细分 + 市场 / 领域 / 人群. (từ mở rộng *)",
  "collo": [
   "细分市场",
   "细分领域",
   "细分人群",
   "细分出来"
  ],
  "exList": [
   {
    "zh": "将人们的各种诉求细分出来的结果而已。",
    "vn": "Chẳng qua là kết quả của việc chia nhỏ ra đủ loại mong muốn của con người.",
    "py": "Jiāng rénmen de gèzhǒng sùqiú xìfēn chūlai de jiéguǒ éryǐ."
   },
   {
    "zh": "这家公司把客户细分为学生、白领和退休老人三类，分别设计产品。",
    "vn": "Công ty này chia nhỏ khách hàng thành ba nhóm: học sinh, nhân viên văn phòng và người về hưu, rồi thiết kế sản phẩm riêng cho từng nhóm.",
    "py": "Zhè jiā gōngsī bǎ kèhù xìfēn wéi xuésheng, báilǐng hé tuìxiū lǎorén sān lèi, fēnbié shèjì chǎnpǐn."
   },
   {
    "zh": "随着分工越来越细，许多传统行业又细分出了新的岗位。",
    "vn": "Phân công lao động ngày càng chi tiết, nhiều ngành truyền thống lại tách ra những vị trí mới.",
    "py": "Suízhe fēngōng yuèláiyuè xì, xǔduō chuántǒng hángyè yòu xìfēn chū le xīn de gǎngwèi."
   }
  ],
  "colloFull": [
   {
    "zh": "细分市场",
    "vn": "thị trường ngách",
    "py": "Xìfēn shìchǎng"
   },
   {
    "zh": "细分领域",
    "vn": "lĩnh vực ngách",
    "py": "Xìfēn lǐngyù"
   },
   {
    "zh": "细分人群",
    "vn": "nhóm người cụ thể",
    "py": "Xìfēn rénqún"
   },
   {
    "zh": "把……细分为……",
    "vn": "chia nhỏ … thành …",
    "py": "Bǎ…… xìfēn wéi……"
   }
  ],
  "patterns": [
   {
    "s": "把 A 细分为 B",
    "m": "Chia nhỏ A thành B"
   },
   {
    "s": "A + 细分出 + B",
    "m": "Từ A tách ra được B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cô ấy chọn một lĩnh vực ngách: chỉ làm đồ ăn cho người ăn chay.",
    "answer": "她选择了一个细分领域：只做素食者的餐饮。",
    "note": "细分领域 = lĩnh vực ngách.",
    "pair": "细分领域",
    "answerPy": "Tā xuǎnzé le yí ge xìfēn lǐngyù: zhǐ zuò sùshízhě de cān yǐn."
   },
   {
    "promptLang": "vi",
    "prompt": "Thị trường chia càng rõ, cơ hội của doanh nghiệp nhỏ càng nhiều; ngược lại, họ chỉ còn cách đối đầu trực diện với doanh nghiệp lớn.",
    "answer": "市场细分得越清楚，小企业的机会就越多；反之，就只能和大企业正面竞争。",
    "note": "Ôn 反之 (顶石 Bài 12).",
    "pair": "反之 · 细分",
    "answerPy": "Shìchǎng xìfēn de yuè qīngchu, xiǎo qǐyè de jīhuì jiù yuè duō; fǎnzhī, jiù zhǐnéng hé dà qǐyè zhèng miàn jìngzhēng."
   }
  ],
  "n": 17,
  "lesson": 1,
  "ex_zh": "将人们的各种诉求细分出来的结果而已。",
  "ex_py": "Jiāng rénmen de gèzhǒng sùqiú xìfēn chūlai de jiéguǒ éryǐ.",
  "ex_vn": "Chẳng qua là kết quả của việc chia nhỏ ra đủ loại mong muốn của con người."
 },
 {
  "zh": "顺着",
  "py": "shùnzhe",
  "pos": "Giới từ",
  "vn": "dọc theo, men theo; theo (hướng, ý của …)",
  "hv": "thuận (trước)",
  "em": "➡️",
  "explain": [
   "Sách giải thích: dọc theo (沿着). Đây cũng là điểm ngữ pháp 3 của bài: 顺着 chỉ tuyến đường hoặc hướng đi (顺着这条路走), và nghĩa bóng “theo, dựa theo” (顺着这个思路 = theo hướng suy nghĩ này).",
   "Khi tân ngữ là người hoặc ý muốn (顺着孩子, 顺着他的意思), 顺着 mang nghĩa “chiều theo” — gần nghĩa động từ 顺 (thuận, chiều). So với 沿着 (chỉ đường đi cụ thể, văn viết), 顺着 dùng được cả nghĩa đen lẫn nghĩa bóng và khẩu ngữ hơn."
  ],
  "usage": "顺着 + 路 / 河 / 方向 + V; 顺着 + 思路 / 线索; 顺着 + người / 意思 (chiều theo).",
  "collo": [
   "顺着路",
   "顺着思路",
   "顺着线索",
   "顺着他的意思"
  ],
  "exList": [
   {
    "zh": "顺着这个思路，作为一名“旅行发烧友”，四川姑娘韩小清选择在网络上向游客出售旅游攻略。",
    "vn": "Theo hướng suy nghĩ đó, là một “tín đồ du lịch”, cô gái Tứ Xuyên Hàn Tiểu Thanh chọn bán cẩm nang du lịch cho du khách trên mạng.",
    "py": "Shùnzhe zhège sīlù, zuòwéi yì míng “lǚxíng fāshāoyǒu”, Sìchuān gūniang Hán Xiǎoqīng xuǎnzé zài wǎngluò shàng xiàng yóukè chūshòu lǚyóu gōnglüè."
   },
   {
    "zh": "顺着河边一直往前走，大约十分钟就能看到那座古桥。",
    "vn": "Cứ men theo bờ sông đi thẳng, chừng mười phút là thấy cây cầu cổ.",
    "py": "Shùnzhe hébiān yìzhí wǎng qián zǒu, dàyuē shí fēnzhōng jiù néng kàndào nà zuò gǔ qiáo."
   },
   {
    "zh": "你别总顺着孩子，该说“不”的时候就要说“不”。",
    "vn": "Đừng lúc nào cũng chiều theo con, khi cần nói “không” thì phải nói “không”.",
    "py": "Nǐ bié zǒng shùnzhe háizi, gāi shuō “bù” de shíhou jiù yào shuō “bù”."
   }
  ],
  "colloFull": [
   {
    "zh": "顺着这条路",
    "vn": "dọc theo con đường này",
    "py": "Shùnzhe zhè tiáo lù"
   },
   {
    "zh": "顺着这个思路",
    "vn": "theo hướng suy nghĩ này",
    "py": "Shùnzhe zhège sīlù"
   },
   {
    "zh": "顺着线索",
    "vn": "lần theo manh mối",
    "py": "Shùnzhe xiànsuǒ"
   },
   {
    "zh": "顺着他的意思",
    "vn": "chiều theo ý anh ấy",
    "py": "Shùnzhe tā de yìsi"
   }
  ],
  "patterns": [
   {
    "s": "顺着 + nơi chốn / hướng + V",
    "m": "Đi dọc theo …"
   },
   {
    "s": "顺着 + 思路 / 意思",
    "m": "Theo / chiều theo (nghĩa bóng)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cứ đi dọc theo con đường này là tới trạm xe buýt.",
    "answer": "顺着这条路走就到公交车站了。",
    "note": "顺着 + 路 + 走.",
    "pair": "顺着",
    "answerPy": "Shùnzhe zhè tiáo lù zǒu jiù dào gōngjiāo chēzhàn le."
   },
   {
    "promptLang": "vi",
    "prompt": "Cứ chiều theo ý con mãi thì chẳng khác nào hại nó.",
    "answer": "一味顺着孩子的意思，无异于害了他。",
    "note": "Ôn 无异于 (顶石 Bài 10).",
    "pair": "无异于 · 顺着",
    "answerPy": "Yíwèi shùnzhe háizi de yìsi, wúyìyú hài le tā."
   }
  ],
  "n": 18,
  "lesson": 1,
  "ex_zh": "顺着这个思路，作为一名“旅行发烧友”，四川姑娘韩小清选择在网络上向游客出售旅游攻略。",
  "ex_py": "Shùnzhe zhège sīlù, zuòwéi yì míng “lǚxíng fāshāoyǒu”, Sìchuān gūniang Hán Xiǎoqīng xuǎnzé zài wǎngluò shàng xiàng yóukè chūshòu lǚyóu gōnglüè.",
  "ex_vn": "Theo hướng suy nghĩ đó, là một “tín đồ du lịch”, cô gái Tứ Xuyên Hàn Tiểu Thanh chọn bán cẩm nang du lịch cho du khách trên mạng."
 },
 {
  "zh": "攻略",
  "py": "gōnglüè",
  "pos": "Danh từ",
  "vn": "cẩm nang, bí kíp, kinh nghiệm (du lịch, chơi game…)",
  "hv": "công lược",
  "em": "🗺️",
  "explain": [
   "Sách giải thích: các bước hoặc mẹo chi tiết cho đời sống hay du lịch (生活或旅行的详细步骤或技巧). Sách nêu cụm 旅行攻略, 游戏攻略.",
   "Nghĩa gốc 攻略 là “đánh chiếm” (quân sự); giới trẻ dùng nghĩa mới: bài hướng dẫn kinh nghiệm. Tiếng Việt: “cẩm nang”, “bí kíp”, “kinh nghiệm đi …”, “review”. Động từ kèm theo: 做攻略 (lên kế hoạch, tìm hiểu trước), 写 / 看 / 查攻略."
  ],
  "usage": "旅游 / 游戏 / 购物 + 攻略; 做 / 看 / 写 / 出售 + 攻略. (từ mở rộng *)",
  "collo": [
   "旅游攻略",
   "游戏攻略",
   "做攻略",
   "出售攻略"
  ],
  "exList": [
   {
    "zh": "四川姑娘韩小清选择在网络上向游客出售旅游攻略，从路线规划到酒店预订全部囊括，应有尽有。",
    "vn": "Cô gái Tứ Xuyên Hàn Tiểu Thanh chọn bán cẩm nang du lịch cho du khách trên mạng, từ lên lộ trình đến đặt khách sạn đều bao trọn, có đủ mọi thứ.",
    "py": "Sìchuān gūniang Hán Xiǎoqīng xuǎnzé zài wǎngluò shàng xiàng yóukè chūshòu lǚyóu gōnglüè, cóng lùxiàn guīhuà dào jiǔdiàn yùdìng quánbù nángkuò, yīngyǒu-jìnyǒu."
   },
   {
    "zh": "出发前我在网上看了好几篇攻略，结果到了那儿发现很多信息都过时了。",
    "vn": "Trước khi đi tôi đọc mấy bài kinh nghiệm trên mạng, đến nơi mới thấy nhiều thông tin đã lỗi thời.",
    "py": "Chūfā qián wǒ zài wǎngshang kàn le hǎojǐ piān gōnglüè, jiéguǒ dào le nàr fāxiàn hěn duō xìnxī dōu guòshí le."
   },
   {
    "zh": "这款游戏太难了，不看攻略根本过不了第三关。",
    "vn": "Trò chơi này khó quá, không xem bí kíp thì không qua nổi màn ba.",
    "py": "Zhè kuǎn yóuxì tài nán le, bú kàn gōnglüè gēnběn guò bu liǎo dì sān guān."
   }
  ],
  "colloFull": [
   {
    "zh": "旅游攻略",
    "vn": "cẩm nang du lịch",
    "py": "Lǚyóu gōnglüè"
   },
   {
    "zh": "游戏攻略",
    "vn": "bí kíp chơi game",
    "py": "Yóuxì gōnglüè"
   },
   {
    "zh": "做攻略",
    "vn": "tìm hiểu, lên kế hoạch trước",
    "py": "Zuò gōnglüè"
   },
   {
    "zh": "购物攻略",
    "vn": "kinh nghiệm mua sắm",
    "py": "Gòuwù gōnglüè"
   }
  ],
  "patterns": [
   {
    "s": "做 + 攻略",
    "m": "Tìm hiểu kỹ, lên kế hoạch trước"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trước khi đi Đà Lạt, tôi đã đọc rất nhiều bài kinh nghiệm du lịch.",
    "answer": "去大叻之前，我看了很多旅游攻略。",
    "note": "旅游攻略; 大叻 = Đà Lạt.",
    "pair": "旅游攻略",
    "answerPy": "Qù Dàlè zhīqián, wǒ kàn le hěn duō lǚyóu gōnglüè."
   },
   {
    "promptLang": "vi",
    "prompt": "Cẩm nang trên mạng nhiều vô kể nhưng thật giả lẫn lộn, phải biết chọn lọc.",
    "answer": "网上的攻略多得数不清，但泥沙俱下，要学会辨别。",
    "note": "Ôn 泥沙俱下 (顶石 Bài 10).",
    "pair": "泥沙俱下 · 攻略",
    "answerPy": "Wǎngshang de gōnglüè duō de shǔ bu qīng, dàn níshā jù xià, yào xuéhuì biànbié."
   }
  ],
  "n": 19,
  "lesson": 1,
  "ex_zh": "四川姑娘韩小清选择在网络上向游客出售旅游攻略，从路线规划到酒店预订全部囊括，应有尽有。",
  "ex_py": "Sìchuān gūniang Hán Xiǎoqīng xuǎnzé zài wǎngluò shàng xiàng yóukè chūshòu lǚyóu gōnglüè, cóng lùxiàn guīhuà dào jiǔdiàn yùdìng quánbù nángkuò, yīngyǒu-jìnyǒu.",
  "ex_vn": "Cô gái Tứ Xuyên Hàn Tiểu Thanh chọn bán cẩm nang du lịch cho du khách trên mạng, từ lên lộ trình đến đặt khách sạn đều bao trọn, có đủ mọi thứ."
 },
 {
  "zh": "囊括",
  "py": "nángkuò",
  "pos": "Động từ",
  "vn": "bao gồm tất cả, gom trọn, thâu tóm",
  "hv": "nang quát",
  "em": "🎒",
  "explain": [
   "Sách giải thích: nói chung là bao gồm hết mọi sự vật (泛指包含了一切事物). 囊 = cái túi, 括 = bao, gói → “bỏ gọn vào túi”.",
   "Văn viết; nhấn mạnh “trọn, hết”. Rất hay dùng trong thể thao: 囊括全部金牌 (giành trọn mọi huy chương vàng). So với 包括 (liệt kê thành phần, trung tính: 包括A和B), 囊括 mạnh hơn, mang nghĩa “không sót thứ gì”; thường đi với 全部 / 所有 / 一切."
  ],
  "usage": "囊括 + 全部 / 所有 / 金牌 / 冠军; 从 A 到 B + 全部囊括. (từ mở rộng *)",
  "collo": [
   "囊括所有",
   "囊括金牌",
   "全部囊括",
   "囊括其中"
  ],
  "exList": [
   {
    "zh": "从路线规划到酒店预订全部囊括，应有尽有。",
    "vn": "Từ lên lộ trình đến đặt khách sạn đều bao trọn, cần gì có nấy.",
    "py": "Cóng lùxiàn guīhuà dào jiǔdiàn yùdìng quánbù nángkuò, yīngyǒu-jìnyǒu."
   },
   {
    "zh": "中国队囊括了本届比赛的全部金牌。",
    "vn": "Đội Trung Quốc giành trọn toàn bộ huy chương vàng của giải năm nay.",
    "py": "Zhōngguó duì nángkuò le běn jiè bǐsài de quánbù jīnpái."
   },
   {
    "zh": "这套丛书囊括了古今中外的经典童话。",
    "vn": "Bộ sách này gom đủ các truyện cổ tích kinh điển xưa nay, trong và ngoài nước.",
    "py": "Zhè tào cóng shū nángkuò le gǔ jīn zhōng wài de jīngdiǎn tónghuà."
   }
  ],
  "colloFull": [
   {
    "zh": "全部囊括",
    "vn": "bao trọn tất cả",
    "py": "Quánbù nángkuò"
   },
   {
    "zh": "囊括金牌",
    "vn": "giành trọn huy chương vàng",
    "py": "Nángkuò jīnpái"
   },
   {
    "zh": "囊括所有类型",
    "vn": "gồm đủ mọi thể loại",
    "py": "Nángkuò suǒyǒu lèixíng"
   },
   {
    "zh": "囊括其中",
    "vn": "đều nằm trong đó",
    "py": "Nángkuò qízhōng"
   }
  ],
  "patterns": [
   {
    "s": "从 A 到 B + 全部囊括",
    "m": "Từ A đến B đều có đủ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đội tuyển nữ giành trọn ba huy chương ở nội dung này.",
    "answer": "女队囊括了这个项目的三枚奖牌。",
    "note": "囊括 + số lượng huy chương.",
    "pair": "囊括",
    "answerPy": "Nǚ duì nángkuò le zhège xiàngmù dì sān méi jiǎngpái."
   },
   {
    "promptLang": "vi",
    "prompt": "Cuốn từ điển này gom đủ từ mới của khoa học, kinh tế, pháp luật…; từ đó đủ thấy người biên soạn tâm huyết thế nào.",
    "answer": "这本词典囊括了科技、经济、法律等各个领域的新词，由此可见编者的用心。",
    "note": "Ôn 由此可见 (顶石 Bài 5).",
    "pair": "由此可见 · 囊括",
    "answerPy": "Zhè běn cídiǎn nángkuò le kējì, jīngjì, fǎlǜ děng gège lǐngyù de xīn cí, yóucǐ kějiàn biān zhě de yòngxīn."
   }
  ],
  "n": 20,
  "lesson": 1,
  "ex_zh": "从路线规划到酒店预订全部囊括，应有尽有。",
  "ex_py": "Cóng lùxiàn guīhuà dào jiǔdiàn yùdìng quánbù nángkuò, yīngyǒu-jìnyǒu.",
  "ex_vn": "Từ lên lộ trình đến đặt khách sạn đều bao trọn, cần gì có nấy."
 },
 {
  "zh": "定制",
  "py": "dìngzhì",
  "pos": "Động từ",
  "vn": "đặt làm riêng, may đo, thiết kế riêng theo yêu cầu",
  "hv": "định chế",
  "em": "✂️",
  "explain": [
   "Sách giải thích: cung cấp dịch vụ cá nhân hoá cho từng khách hàng (为个别客户提供个性化服务). Sách nêu cụm 定制西装 (com-lê may đo), 私人定制 (thiết kế riêng cho từng người).",
   "Cụm hay gặp: 量身定制 (đo ni đóng giày, may đo theo số đo), 定制旅游 (tour thiết kế riêng), 定制服务. Tiếng Việt: “đặt riêng”, “may đo”, “thiết kế theo yêu cầu”, “custom”. Lưu ý chữ 制 (chế tạo), không viết 定置."
  ],
  "usage": "定制 + 西装 / 礼服 / 服务 / 旅游; 私人定制; 量身定制; 为 + người + 定制. (từ mở rộng *)",
  "collo": [
   "私人定制",
   "定制西装",
   "量身定制",
   "定制服务"
  ],
  "exList": [
   {
    "zh": "这样的私人定制服务近来渐成风气，韩小清对自己从事这份工作的未来收入也很有信心。",
    "vn": "Dịch vụ thiết kế riêng kiểu này gần đây dần thành trào lưu, Hàn Tiểu Thanh cũng rất tự tin về thu nhập tương lai của công việc mình làm.",
    "py": "Zhèyàng de sīrén dìngzhì fúwù jìnlái jiàn chéng fēngqì, Hán Xiǎoqīng duì zìjǐ cóngshì zhè fèn gōngzuò de wèilái shōurù yě hěn yǒu xìnxīn."
   },
   {
    "zh": "这家店可以按客户的身材定制西装，一般两周就能取货。",
    "vn": "Tiệm này may com-lê theo số đo của khách, thường hai tuần là lấy được.",
    "py": "Zhè jiā diàn kěyǐ àn kèhù de shēncái dìngzhì xīzhuāng, yìbān liǎng zhōu jiù néng qǔ huò."
   },
   {
    "zh": "越来越多的公司为员工定制培训计划，而不是“一刀切”。",
    "vn": "Ngày càng nhiều công ty thiết kế kế hoạch đào tạo riêng cho nhân viên chứ không “cào bằng”.",
    "py": "Yuèláiyuè duō de gōngsī wèi yuángōng dìngzhì péixùn jìhuà, ér bú shì “yìdāoqiè”."
   }
  ],
  "colloFull": [
   {
    "zh": "私人定制",
    "vn": "thiết kế riêng cho từng người",
    "py": "Sīrén dìngzhì"
   },
   {
    "zh": "定制西装",
    "vn": "com-lê may đo",
    "py": "Dìngzhì xīzhuāng"
   },
   {
    "zh": "量身定制",
    "vn": "đo ni đóng giày",
    "py": "Liàngshēn dìngzhì"
   },
   {
    "zh": "定制旅游",
    "vn": "tour thiết kế riêng",
    "py": "Dìngzhì lǚyóu"
   }
  ],
  "patterns": [
   {
    "s": "为 + người + 定制 + N",
    "m": "Làm riêng cái gì cho ai"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cô ấy may đo chiếc áo dài cưới ở một tiệm lâu năm tại Huế.",
    "answer": "她在顺化一家老店定制了结婚穿的奥黛。",
    "note": "定制 + đồ may; 奥黛 = áo dài.",
    "pair": "定制",
    "answerPy": "Tā zài Shùnhuà yì jiā lǎodiàn dìngzhì le jiéhūn chuān de àodài."
   },
   {
    "promptLang": "vi",
    "prompt": "Dịch vụ thiết kế riêng tuy chu đáo thật, nhưng giá cả cũng khiến không ít người chùn bước.",
    "answer": "私人定制固然贴心，可是价格也让不少人望而却步。",
    "note": "Ôn 固然……可是 (顶石 Bài 4), 望而却步 (顶石 Bài 9).",
    "pair": "固然……可是 · 定制",
    "answerPy": "Sīrén dìngzhì gùrán tiē xīn, kěshì jiàgé yě ràng bùshǎo rén wàng'érquèbù."
   }
  ],
  "n": 21,
  "lesson": 1,
  "ex_zh": "这样的私人定制服务近来渐成风气，韩小清对自己从事这份工作的未来收入也很有信心。",
  "ex_py": "Zhèyàng de sīrén dìngzhì fúwù jìnlái jiàn chéng fēngqì, Hán Xiǎoqīng duì zìjǐ cóngshì zhè fèn gōngzuò de wèilái shōurù yě hěn yǒu xìnxīn.",
  "ex_vn": "Dịch vụ thiết kế riêng kiểu này gần đây dần thành trào lưu, Hàn Tiểu Thanh cũng rất tự tin về thu nhập tương lai của công việc mình làm."
 },
 {
  "zh": "风气",
  "py": "fēngqì",
  "pos": "Danh từ",
  "vn": "nếp, thói, bầu không khí chung; trào lưu xã hội",
  "hv": "phong khí",
  "em": "🍃",
  "explain": [
   "Sách giải thích: sở thích hoặc thói quen thịnh hành trong xã hội hay trong một tập thể (社会上或某个集体中流行的爱好或习惯).",
   "Có thể tốt hoặc xấu tuỳ định ngữ: 学习风气 (không khí học tập), 社会风气 (phong khí xã hội), 不良风气 / 攀比风气 (thói chạy đua so bì). Đi với 形成 / 养成 / 改变 / 扭转 (xoay chuyển). Điểm ngữ pháp 4 của bài: ……渐成风气 = dần thành trào lưu. Tiếng Việt hay nói “nếp”, “thói”, “trào lưu”, “bầu không khí”, ít khi nói “phong khí”."
  ],
  "usage": "社会 / 学习 / 不良 + 风气; 形成 / 改变 + 风气; ……渐成风气.",
  "collo": [
   "社会风气",
   "学习风气",
   "不良风气",
   "渐成风气"
  ],
  "exList": [
   {
    "zh": "这样的私人定制服务近来渐成风气。",
    "vn": "Dịch vụ thiết kế riêng như vậy gần đây dần trở thành trào lưu.",
    "py": "Zhèyàng de sīrén dìngzhì fúwù jìnlái jiàn chéng fēngqì."
   },
   {
    "zh": "这所学校学习风气很好，学生们下课后也常常在图书馆讨论问题。",
    "vn": "Trường này có không khí học tập rất tốt, tan học học sinh vẫn hay ở thư viện thảo luận bài.",
    "py": "Zhè suǒ xuéxiào xuéxí fēngqì hěn hǎo, xuéshengmen xià kèhòu yě chángcháng zài túshūguǎn tǎolùn wèntí."
   },
   {
    "zh": "铺张浪费的风气必须改一改了。",
    "vn": "Thói phô trương lãng phí phải sửa thôi.",
    "py": "Pū zhāng làngfèi de fēngqì bìxū gǎi yi gǎi le."
   }
  ],
  "colloFull": [
   {
    "zh": "社会风气",
    "vn": "phong khí xã hội",
    "py": "Shèhuì fēngqì"
   },
   {
    "zh": "学习风气",
    "vn": "không khí học tập",
    "py": "Xuéxí fēngqì"
   },
   {
    "zh": "不良风气",
    "vn": "thói xấu",
    "py": "Bù liáng fēngqì"
   },
   {
    "zh": "形成风气",
    "vn": "thành nếp, thành trào lưu",
    "py": "Xíngchéng fēngqì"
   }
  ],
  "patterns": [
   {
    "s": "N 的 + 风气 + 很好 / 很差",
    "m": "Nếp, không khí của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ở công ty này, nếp giúp đỡ lẫn nhau rất tốt.",
    "answer": "这家公司互相帮助的风气很好。",
    "note": "V 的 + 风气.",
    "pair": "风气",
    "answerPy": "Zhè jiā gōngsī hùxiāng bāngzhù de fēngqì hěn hǎo."
   },
   {
    "promptLang": "vi",
    "prompt": "Thói so bì khoe khoang trên mạng đã nghiêm trọng đến mức khiến người ta phản cảm.",
    "answer": "网上的攀比风气已经严重到让人反感的地步。",
    "note": "Ôn V到……地步 (顶石 Bài 10).",
    "pair": "V到……地步 · 风气",
    "answerPy": "Wǎngshang de pān bǐ fēngqì yǐjīng yánzhòng dào ràng rén fǎngǎn de dìbù."
   }
  ],
  "n": 22,
  "lesson": 1,
  "ex_zh": "这样的私人定制服务近来渐成风气。",
  "ex_py": "Zhèyàng de sīrén dìngzhì fúwù jìnlái jiàn chéng fēngqì.",
  "ex_vn": "Dịch vụ thiết kế riêng như vậy gần đây dần trở thành trào lưu."
 },
 {
  "zh": "适龄",
  "py": "shìlíng",
  "pos": "Tính từ",
  "vn": "trong độ tuổi phù hợp (đi học, lao động…)",
  "hv": "thích linh",
  "em": "🎂",
  "explain": [
   "Sách giải thích: độ tuổi phù hợp với một yêu cầu nào đó (年龄适合某种要求的). Sách nêu cụm 适龄儿童 (trẻ trong độ tuổi đi học).",
   "Từ văn bản hành chính, thống kê; chỉ làm định ngữ: 适龄劳动力 (lao động trong độ tuổi), 适龄青年, 适龄人口. Cùng khuôn: 适婚 (đến tuổi kết hôn — 顶石 Bài 12, 15 có từ này), 适用 (phù hợp để dùng)."
  ],
  "usage": "适龄 + 儿童 / 劳动力 / 青年 / 人口 / 女性. (từ mở rộng *)",
  "collo": [
   "适龄儿童",
   "适龄劳动力",
   "适龄青年",
   "适龄人口"
  ],
  "exList": [
   {
    "zh": "随着我国大量适龄劳动力从制造业向生活服务业转移，新职业人群的收入也在水涨船高。",
    "vn": "Cùng với việc một lượng lớn lao động trong độ tuổi ở nước ta chuyển từ ngành chế tạo sang ngành dịch vụ đời sống, thu nhập của người làm nghề mới cũng nước lên thuyền lên.",
    "py": "Suízhe wǒ guó dàliàng shìlíng láodònglì cóng zhìzàoyè xiàng shēnghuó fúwùyè zhuǎnyí, xīn zhíyè rénqún de shōurù yě zài shuǐzhǎng-chuángāo."
   },
   {
    "zh": "今年全市适龄儿童的入学率达到了百分之百。",
    "vn": "Năm nay tỉ lệ nhập học của trẻ trong độ tuổi đi học toàn thành phố đạt một trăm phần trăm.",
    "py": "Jīnnián quánshì shìlíng értóng de rùxué lǜ dádào le bǎifēnzhī bǎi."
   },
   {
    "zh": "医生建议适龄女性按时接种宫颈癌疫苗。",
    "vn": "Bác sĩ khuyên phụ nữ trong độ tuổi khuyến cáo tiêm vắc-xin ung thư cổ tử cung đúng lịch.",
    "py": "Yīshēng jiànyì shìlíng nǚxìng ànshí jiē zhòng gōng jǐng ái yì miáo."
   }
  ],
  "colloFull": [
   {
    "zh": "适龄儿童",
    "vn": "trẻ trong độ tuổi đi học",
    "py": "Shìlíng értóng"
   },
   {
    "zh": "适龄劳动力",
    "vn": "lao động trong độ tuổi",
    "py": "Shìlíng láodònglì"
   },
   {
    "zh": "适龄青年",
    "vn": "thanh niên đủ tuổi",
    "py": "Shìlíng qīngnián"
   },
   {
    "zh": "适龄人口",
    "vn": "dân số trong độ tuổi",
    "py": "Shìlíng rénkǒu"
   }
  ],
  "patterns": [
   {
    "s": "适龄 + N (người)",
    "m": "Chỉ làm định ngữ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tất cả trẻ em trong độ tuổi đi học đều phải được đến trường.",
    "answer": "所有适龄儿童都应该入学接受教育。",
    "note": "适龄儿童 + 入学.",
    "pair": "适龄儿童",
    "answerPy": "Suǒyǒu shìlíng értóng dōu yīnggāi rùxué jiēshòu jiàoyù."
   },
   {
    "promptLang": "vi",
    "prompt": "Dân số trong độ tuổi lao động giảm dần qua từng năm; so ra thì người cao tuổi lại ngày càng đông.",
    "answer": "适龄劳动人口逐年减少，相比之下，老年人口却越来越多。",
    "note": "Ôn 相比之下 (顶石 Bài 13); 逐年 (từ mới bài này).",
    "pair": "相比之下 · 适龄",
    "answerPy": "Shìlíng láodòng rénkǒu zhúnián jiǎnshǎo, xiāngbǐ zhī xià, lǎonián rénkǒu què yuèláiyuè duō."
   }
  ],
  "n": 23,
  "lesson": 1,
  "ex_zh": "随着我国大量适龄劳动力从制造业向生活服务业转移，新职业人群的收入也在水涨船高。",
  "ex_py": "Suízhe wǒ guó dàliàng shìlíng láodònglì cóng zhìzàoyè xiàng shēnghuó fúwùyè zhuǎnyí, xīn zhíyè rénqún de shōurù yě zài shuǐzhǎng-chuángāo.",
  "ex_vn": "Cùng với việc một lượng lớn lao động trong độ tuổi ở nước ta chuyển từ ngành chế tạo sang ngành dịch vụ đời sống, thu nhập của người làm nghề mới cũng nước lên thuyền lên."
 },
 {
  "zh": "日趋",
  "py": "rìqū",
  "pos": "Phó từ",
  "vn": "ngày càng, mỗi ngày một (hướng tới …)",
  "hv": "nhật xu",
  "em": "📈",
  "explain": [
   "Sách giải thích: ngày một ngày hai, càng ngày càng (一天比一天，越来越). 日趋 cũng là điểm ngữ pháp 1 của 顶石 Bài 12 (日趋严重, 日趋成熟) — bài này gặp lại trong câu 需求日趋个性化、多样化.",
   "趋 = hướng tới; 日趋 + tính từ / động từ hai âm tiết (thường là kết quả của một quá trình): 日趋成熟, 日趋激烈, 日趋完善, 日趋多样化. Văn viết; gần với 日益 (bài cũng dùng: 日益多元化). Không dùng với tính từ một âm tiết (*日趋好)."
  ],
  "usage": "日趋 + tính từ hai âm tiết (成熟 / 严重 / 激烈 / 完善 / 多样化).",
  "collo": [
   "日趋成熟",
   "日趋激烈",
   "日趋完善",
   "日趋多样化"
  ],
  "exList": [
   {
    "zh": "在消费升级背景下消费者的需求日趋个性化、多样化。",
    "vn": "Trong bối cảnh nâng cấp tiêu dùng, nhu cầu của người tiêu dùng ngày càng cá nhân hoá, đa dạng hoá.",
    "py": "Zài xiāofèi shēngjí bèijǐng xià xiāofèizhě de xūqiú rìqū gèxìnghuà, duōyànghuà."
   },
   {
    "zh": "两国之间的经贸往来日趋密切。",
    "vn": "Quan hệ kinh tế thương mại giữa hai nước ngày càng mật thiết.",
    "py": "Liǎng guó zhījiān de jīng mào wǎnglái rìqū mìqiè."
   },
   {
    "zh": "随着年龄增长，他的性格日趋稳重。",
    "vn": "Tuổi càng lớn, tính cách anh ấy càng điềm đạm.",
    "py": "Suízhe niánlíng zēngzhǎng, tā de xìnggé rìqū wěnzhòng."
   }
  ],
  "colloFull": [
   {
    "zh": "日趋成熟",
    "vn": "ngày càng chín chắn",
    "py": "Rìqū chéngshú"
   },
   {
    "zh": "日趋激烈",
    "vn": "ngày càng gay gắt",
    "py": "Rìqū jīliè"
   },
   {
    "zh": "日趋完善",
    "vn": "ngày càng hoàn thiện",
    "py": "Rìqū wánshàn"
   },
   {
    "zh": "日趋多样化",
    "vn": "ngày càng đa dạng",
    "py": "Rìqū duōyànghuà"
   }
  ],
  "patterns": [
   {
    "s": "N + 日趋 + Adj (2 âm tiết)",
    "m": "Ngày một … (văn viết)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cạnh tranh trên thị trường việc làm ngày một gay gắt.",
    "answer": "就业市场的竞争日趋激烈。",
    "note": "日趋激烈.",
    "pair": "日趋激烈",
    "answerPy": "Jiùyè shìchǎng de jìngzhēng rìqū jīliè."
   },
   {
    "promptLang": "vi",
    "prompt": "Dù là đi tàu điện ngầm hay xe buýt, giờ cao điểm cũng ngày càng chật chội.",
    "answer": "无论是坐地铁抑或是坐公交车，高峰期都日趋拥挤。",
    "note": "Ôn 无论是……抑或是…… (顶石 Bài 16) và 日趋 (顶石 Bài 12).",
    "pair": "抑或 · 日趋",
    "answerPy": "Wúlùn shì zuò dìtiě yìhuò shì zuò gōngjiāochē, gāofēngqī dōu rìqū yōngjǐ."
   }
  ],
  "n": 24,
  "lesson": 1,
  "ex_zh": "在消费升级背景下消费者的需求日趋个性化、多样化。",
  "ex_py": "Zài xiāofèi shēngjí bèijǐng xià xiāofèizhě de xūqiú rìqū gèxìnghuà, duōyànghuà.",
  "ex_vn": "Trong bối cảnh nâng cấp tiêu dùng, nhu cầu của người tiêu dùng ngày càng cá nhân hoá, đa dạng hoá."
 },
 {
  "zh": "呈现",
  "py": "chéngxiàn",
  "pos": "Động từ",
  "vn": "hiện ra, thể hiện, cho thấy",
  "hv": "trình hiện",
  "em": "🖼️",
  "explain": [
   "Sách giải thích: hiện ra, bày ra cho thấy (显现，展示出). Điểm ngữ pháp 5: 呈现……态势 (cho thấy xu thế …).",
   "Hai cách dùng: (1) chủ ngữ là sự vật, tân ngữ là trạng thái / xu thế: 收入呈现出稳步上涨的态势, 呈现出一片繁荣景象; (2) người / tác phẩm “trình bày, tái hiện” điều gì: 这部电影呈现了……. Hay đi với 出: 呈现出. Văn viết; khẩu ngữ thường nói 显出 / 看起来."
  ],
  "usage": "呈现(出) + 态势 / 趋势 / 景象 / 特点; 把……呈现在 + người + 面前.",
  "collo": [
   "呈现态势",
   "呈现出",
   "呈现在眼前",
   "真实呈现"
  ],
  "exList": [
   {
    "zh": "《报告》显示，新职业人群目前已是市场需求量较大的群体，收入呈现出稳步上涨的态势。",
    "vn": "“Báo cáo” cho thấy người làm nghề mới hiện đã là nhóm có nhu cầu thị trường khá lớn, thu nhập thể hiện xu thế tăng đều đặn.",
    "py": "«Bàogào» xiǎnshì, xīn zhíyè rénqún mùqián yǐ shì shìchǎng xūqiúliàng jiào dà de qúntǐ, shōurù chéngxiàn chū wěnbù shàngzhǎng de tàishì."
   },
   {
    "zh": "秋天的香山呈现出一片红色，吸引了大量游客。",
    "vn": "Mùa thu, núi Hương Sơn (Bắc Kinh) phủ một màu đỏ rực, thu hút rất nhiều du khách.",
    "py": "Qiūtiān de Xiāngshān chéngxiàn chū yí piàn hóngsè, xīyǐn le dàliàng yóukè."
   },
   {
    "zh": "这部纪录片真实地呈现了山区教师的日常生活。",
    "vn": "Bộ phim tài liệu này tái hiện chân thực cuộc sống thường ngày của giáo viên vùng núi.",
    "py": "Zhè bù jìlùpiàn zhēn shídì chéngxiàn le shānqū jiàoshī de rìcháng shēnghuó."
   }
  ],
  "colloFull": [
   {
    "zh": "呈现……的态势",
    "vn": "thể hiện xu thế …",
    "py": "Chéngxiàn…… de tàishì"
   },
   {
    "zh": "呈现出繁荣景象",
    "vn": "hiện ra cảnh phồn vinh",
    "py": "Chéngxiàn chū fánróng jǐngxiàng"
   },
   {
    "zh": "真实呈现",
    "vn": "tái hiện chân thực",
    "py": "Zhēnshí chéngxiàn"
   },
   {
    "zh": "呈现在眼前",
    "vn": "hiện ra trước mắt",
    "py": "Chéngxiàn zài yǎnqián"
   }
  ],
  "patterns": [
   {
    "s": "N + 呈现(出) + ……的态势 / 趋势",
    "m": "Cái gì thể hiện xu thế …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bức tranh vẽ ra một làng quê Việt Nam yên bình.",
    "answer": "这幅画呈现了一个宁静的越南乡村。",
    "note": "呈现 = tái hiện, bày ra.",
    "pair": "呈现",
    "answerPy": "Zhè fú huà chéngxiàn le yí ge níngjìng de Yuènán xiāngcūn."
   },
   {
    "promptLang": "vi",
    "prompt": "Giá nhà ở đây có xu hướng giảm, nhưng không có nghĩa là mua nhà đã dễ.",
    "answer": "这里的房价呈现下降趋势，但这并不意味着买房已经很容易了。",
    "note": "Ôn 意味着 (顶石 Bài 3).",
    "pair": "意味着 · 呈现",
    "answerPy": "Zhèli de fángjià chéngxiàn xiàjiàng qūshì, dàn zhè bìng bú yìwèizhe mǎi fáng yǐjīng hěn róngyì le."
   }
  ],
  "n": 25,
  "lesson": 1,
  "ex_zh": "《报告》显示，新职业人群目前已是市场需求量较大的群体，收入呈现出稳步上涨的态势。",
  "ex_py": "«Bàogào» xiǎnshì, xīn zhíyè rénqún mùqián yǐ shì shìchǎng xūqiúliàng jiào dà de qúntǐ, shōurù chéngxiàn chū wěnbù shàngzhǎng de tàishì.",
  "ex_vn": "“Báo cáo” cho thấy người làm nghề mới hiện đã là nhóm có nhu cầu thị trường khá lớn, thu nhập thể hiện xu thế tăng đều đặn."
 },
 {
  "zh": "稳步",
  "py": "wěnbù",
  "pos": "Tính từ",
  "vn": "vững bước, đều đặn, từng bước chắc chắn",
  "hv": "ổn bộ",
  "em": "👣",
  "explain": [
   "Sách giải thích: bước đi vững vàng; ví việc tiến hành theo từng bước một cách chắc chắn (步履平稳地行走。比喻有把握地按一定步骤进行). Sách xếp vào tính từ.",
   "Trên thực tế 稳步 gần như chỉ làm trạng ngữ, đứng ngay trước động từ hai âm tiết và KHÔNG cần 地: 稳步上涨, 稳步增长, 稳步推进, 稳步提高. Không nói *很稳步. Tiếng Việt: “đều đặn”, “vững chắc”, “từng bước”."
  ],
  "usage": "稳步 + 上涨 / 增长 / 提高 / 推进 / 发展. (từ mở rộng *)",
  "collo": [
   "稳步上涨",
   "稳步增长",
   "稳步推进",
   "稳步提高"
  ],
  "exList": [
   {
    "zh": "收入呈现出稳步上涨的态势，已经赶超普通白领收入水平。",
    "vn": "Thu nhập thể hiện xu thế tăng đều đặn, đã đuổi kịp và vượt mức thu nhập của nhân viên văn phòng thông thường.",
    "py": "Shōurù chéngxiàn chū wěnbù shàngzhǎng de tàishì, yǐjīng gǎnchāo pǔtōng báilǐng shōurù shuǐpíng."
   },
   {
    "zh": "公司今年的销售额稳步增长，员工的奖金也提高了。",
    "vn": "Doanh số năm nay của công ty tăng trưởng đều, tiền thưởng của nhân viên cũng được nâng lên.",
    "py": "Gōngsī jīnnián de xiāoshòu é wěnbù zēngzhǎng, yuángōng de jiǎngjīn yě tígāo le."
   },
   {
    "zh": "改革要稳步推进，不能急于求成。",
    "vn": "Cải cách phải từng bước vững chắc, không thể nóng vội.",
    "py": "Gǎigé yào wěnbù tuī jìn, bù néng jíyú-qiúchéng."
   }
  ],
  "colloFull": [
   {
    "zh": "稳步上涨",
    "vn": "tăng đều đặn",
    "py": "Wěnbù shàngzhǎng"
   },
   {
    "zh": "稳步增长",
    "vn": "tăng trưởng vững chắc",
    "py": "Wěnbù zēngzhǎng"
   },
   {
    "zh": "稳步推进",
    "vn": "từng bước thúc đẩy",
    "py": "Wěnbù tuī jìn"
   },
   {
    "zh": "稳步提高",
    "vn": "nâng lên đều đặn",
    "py": "Wěnbù tígāo"
   }
  ],
  "patterns": [
   {
    "s": "稳步 + V (2 âm tiết)",
    "m": "Trạng ngữ, không thêm 地"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thành tích học tập của em ấy đang tiến bộ đều đặn.",
    "answer": "他的学习成绩在稳步提高。",
    "note": "在 + 稳步 + V: đang … đều đặn.",
    "pair": "稳步提高",
    "answerPy": "Tā de xuéxí chéngjì zài wěnbù tígāo."
   },
   {
    "promptLang": "vi",
    "prompt": "Học ngoại ngữ phải vững bước từng chút, không thể một bước là xong.",
    "answer": "学外语要稳步前进，不可能一蹴而就。",
    "note": "Ôn 一蹴而就 (顶石 Bài 8).",
    "pair": "一蹴而就 · 稳步",
    "answerPy": "Xué wàiyǔ yào wěnbù qiánjìn, bù kěnéng yí cù ér jiù."
   }
  ],
  "n": 26,
  "lesson": 1,
  "ex_zh": "收入呈现出稳步上涨的态势，已经赶超普通白领收入水平。",
  "ex_py": "Shōurù chéngxiàn chū wěnbù shàngzhǎng de tàishì, yǐjīng gǎnchāo pǔtōng báilǐng shōurù shuǐpíng.",
  "ex_vn": "Thu nhập thể hiện xu thế tăng đều đặn, đã đuổi kịp và vượt mức thu nhập của nhân viên văn phòng thông thường."
 },
 {
  "zh": "态势",
  "py": "tàishì",
  "pos": "Danh từ",
  "vn": "tình thế, cục diện, xu thế",
  "hv": "thái thế",
  "em": "📊",
  "explain": [
   "Sách giải thích: tình hình và trạng thái phát triển của sự vật (指事物发展的形势及状态). Điểm ngữ pháp 5: 呈现……态势.",
   "Văn báo chí, kinh tế, quân sự, thể thao. Định ngữ hay gặp: 发展态势, 上升 / 下降态势, 良好态势, 竞争态势; cụm 从目前的态势看 (xét theo tình hình hiện nay). Gần nghĩa 趋势 (xu hướng — nhấn hướng đi) và 形势 (tình hình chung); 态势 nhấn “thế” và “trạng thái” của cục diện."
  ],
  "usage": "呈现 / 保持 / 形成 + ……的态势; 发展 / 上升 / 良好 + 态势; 从……的态势看. (từ mở rộng *)",
  "collo": [
   "发展态势",
   "良好态势",
   "上升态势",
   "竞争态势"
  ],
  "exList": [
   {
    "zh": "收入呈现出稳步上涨的态势。",
    "vn": "Thu nhập cho thấy xu thế tăng đều đặn.",
    "py": "Shōurù chéngxiàn chū wěnbù shàngzhǎng de tàishì."
   },
   {
    "zh": "从目前的态势看，今年的粮食产量有望再创新高。",
    "vn": "Xét tình hình hiện nay, sản lượng lương thực năm nay có triển vọng lập kỷ lục mới.",
    "py": "Cóng mùqián de tàishì kàn, jīnnián de liángshi chǎnliàng yǒuwàng zài chuàngxīn gāo."
   },
   {
    "zh": "两支球队开场后都很谨慎，形成了相持的态势。",
    "vn": "Mở màn hai đội đều rất thận trọng, tạo nên thế giằng co.",
    "py": "Liǎng zhī qiúduì kāi chǎng hòu dōu hěn jǐnshèn, xíngchéng le xiāng chí de tàishì."
   }
  ],
  "colloFull": [
   {
    "zh": "发展态势",
    "vn": "xu thế phát triển",
    "py": "Fāzhǎn tàishì"
   },
   {
    "zh": "良好态势",
    "vn": "cục diện tốt",
    "py": "Liánghǎo tàishì"
   },
   {
    "zh": "上升态势",
    "vn": "đà đi lên",
    "py": "Shàngshēng tàishì"
   },
   {
    "zh": "相持的态势",
    "vn": "thế giằng co",
    "py": "Xiāng chí de tàishì"
   }
  ],
  "patterns": [
   {
    "s": "从 + 目前的态势 + 看",
    "m": "Xét theo tình hình hiện nay"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Theo tình hình hiện nay, giá vàng có thể còn tăng tiếp.",
    "answer": "从目前的态势来看，金价可能还会继续上涨。",
    "note": "从……来看 + dự đoán.",
    "pair": "态势",
    "answerPy": "Cóng mùqián de tàishì lái kàn, jīn jià kěnéng hái huì jìxù shàngzhǎng."
   },
   {
    "promptLang": "vi",
    "prompt": "Thị trường nhà đất tuy có dấu hiệu ấm lên, nhưng muốn hồi phục hoàn toàn nói thì dễ, làm mới khó.",
    "answer": "房地产市场虽然出现回暖态势，但要完全恢复谈何容易。",
    "note": "Ôn 谈何容易 (顶石 Bài 9).",
    "pair": "谈何容易 · 态势",
    "answerPy": "Fángdìchǎn shìchǎng suīrán chūxiàn huínuǎn tàishì, dàn yào wánquán huīfù tán hé róngyì."
   }
  ],
  "n": 27,
  "lesson": 1,
  "ex_zh": "收入呈现出稳步上涨的态势。",
  "ex_py": "Shōurù chéngxiàn chū wěnbù shàngzhǎng de tàishì.",
  "ex_vn": "Thu nhập cho thấy xu thế tăng đều đặn."
 },
 {
  "zh": "赶超",
  "py": "gǎnchāo",
  "pos": "Động từ",
  "vn": "đuổi kịp và vượt qua",
  "hv": "cản siêu",
  "em": "🏁",
  "explain": [
   "Sách giải thích: đuổi theo, vượt qua (追赶，超过). 赶 = đuổi, 超 = vượt.",
   "Tân ngữ là đối thủ hoặc một mức chuẩn: 赶超对手, 赶超普通白领收入水平, 赶超世界先进水平. Sắc thái tích cực, có tinh thần “phấn đấu vượt lên”. Phân biệt: 超过 chỉ kết quả vượt; 赶超 gồm cả quá trình đuổi theo rồi vượt."
  ],
  "usage": "赶超 + 对手 / 水平 / 同行; 奋起赶超; 赶超 + 世界一流. (từ mở rộng *)",
  "collo": [
   "赶超对手",
   "赶超水平",
   "奋起赶超",
   "赶超世界一流"
  ],
  "exList": [
   {
    "zh": "新职业人群的收入已经赶超普通白领收入水平。",
    "vn": "Thu nhập của người làm nghề mới đã đuổi kịp và vượt mức thu nhập của nhân viên văn phòng thông thường.",
    "py": "Xīn zhíyè rénqún de shōurù yǐjīng gǎnchāo pǔtōng báilǐng shōurù shuǐpíng."
   },
   {
    "zh": "经过十年的努力，这家小公司的技术已经赶超了国外同行。",
    "vn": "Sau mười năm nỗ lực, công nghệ của công ty nhỏ này đã đuổi kịp và vượt các đối thủ nước ngoài.",
    "py": "Jīngguò shí nián de nǔlì, zhè jiā xiǎo gōngsī de jìshù yǐjīng gǎnchāo le guówài tóngháng."
   },
   {
    "zh": "只要坚持下去，我相信你一定能赶超班上的尖子生。",
    "vn": "Chỉ cần kiên trì, tôi tin em nhất định sẽ vượt được những bạn giỏi nhất lớp.",
    "py": "Zhǐyào jiānchí xiàqu, wǒ xiāngxìn nǐ yídìng néng gǎnchāo bān shàng de jiān zǐ shēng."
   }
  ],
  "colloFull": [
   {
    "zh": "赶超对手",
    "vn": "vượt đối thủ",
    "py": "Gǎnchāo duìshǒu"
   },
   {
    "zh": "赶超先进水平",
    "vn": "đuổi kịp trình độ tiên tiến",
    "py": "Gǎnchāo xiānjìn shuǐpíng"
   },
   {
    "zh": "奋起赶超",
    "vn": "vươn lên đuổi kịp",
    "py": "Fènqǐ gǎnchāo"
   },
   {
    "zh": "赶超世界一流",
    "vn": "vượt lên tầm thế giới",
    "py": "Gǎnchāo shìjiè yīliú"
   }
  ],
  "patterns": [
   {
    "s": "A + 赶超 + B",
    "m": "A đuổi kịp rồi vượt B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sau ba năm, doanh số của hãng này đã đuổi kịp và vượt đối thủ cạnh tranh.",
    "answer": "三年后，这个品牌的销量已经赶超了竞争对手。",
    "note": "赶超 + 对手.",
    "pair": "赶超",
    "answerPy": "Sān nián hòu, zhège pǐnpái de xiāoliàng yǐjīng gǎnchāo le jìngzhēng duìshǒu."
   },
   {
    "promptLang": "vi",
    "prompt": "Đuổi kịp các nước phát triển cần nỗ lực của mấy thế hệ, không thể xong trong một trận.",
    "answer": "赶超发达国家需要几代人的努力，不可能毕其功于一役。",
    "note": "Ôn 毕其功于一役 (顶石 Bài 8).",
    "pair": "毕其功于一役 · 赶超",
    "answerPy": "Gǎnchāo fādá guójiā xūyào jǐ dài rén de nǔlì, bù kěnéng bì qí gōng yú yí yì."
   }
  ],
  "n": 28,
  "lesson": 1,
  "ex_zh": "新职业人群的收入已经赶超普通白领收入水平。",
  "ex_py": "Xīn zhíyè rénqún de shōurù yǐjīng gǎnchāo pǔtōng báilǐng shōurù shuǐpíng.",
  "ex_vn": "Thu nhập của người làm nghề mới đã đuổi kịp và vượt mức thu nhập của nhân viên văn phòng thông thường."
 },
 {
  "zh": "抉择",
  "py": "juézé",
  "pos": "Danh từ",
  "vn": "sự lựa chọn (quan trọng, khó khăn); lựa chọn, quyết định",
  "hv": "quyết trạch",
  "em": "⚖️",
  "explain": [
   "Sách giải thích: lựa chọn; chọn lựa (挑选；选择). Sách ghi là danh từ — thường gặp trong 做出抉择, 艰难的抉择, 人生抉择. Tiêu đề đoạn 在传统和新兴之间抉择 lại dùng 抉择 như động từ (chọn lựa giữa A và B); cả hai cách đều gặp.",
   "抉择 trang trọng và “nặng” hơn 选择: chỉ những lựa chọn hệ trọng, phải cân nhắc, đánh đổi (nghề nghiệp, cuộc đời, sinh tử). Chuyện nhỏ như chọn món ăn thì dùng 选择. Chữ 抉 (jué) dễ viết nhầm thành 决 — bộ 扌 (tay: “nhặt ra”)."
  ],
  "usage": "做出 + 抉择; 艰难的 / 重大的 + 抉择; 面临抉择; 在 A 和 B 之间抉择. (từ mở rộng *)",
  "collo": [
   "做出抉择",
   "艰难的抉择",
   "面临抉择",
   "人生抉择"
  ],
  "exList": [
   {
    "zh": "在传统和新兴之间抉择",
    "vn": "Lựa chọn giữa nghề truyền thống và nghề mới nổi",
    "py": "Zài chuántǒng hé xīnxīng zhījiān juézé"
   },
   {
    "zh": "毕业后是留在大城市还是回家乡工作，这是一个艰难的抉择。",
    "vn": "Tốt nghiệp xong ở lại thành phố lớn hay về quê làm việc, đó là một lựa chọn khó khăn.",
    "py": "Bìyè hòu shì liú zài dà chéngshì háishi huí jiāxiāng gōngzuò, zhè shì yí ge jiānnán de juézé."
   },
   {
    "zh": "在家庭和事业之间，她最终做出了自己的抉择。",
    "vn": "Giữa gia đình và sự nghiệp, cuối cùng cô ấy đã đưa ra lựa chọn của mình.",
    "py": "Zài jiātíng hé shìyè zhījiān, tā zuìzhōng zuòchū le zìjǐ de juézé."
   }
  ],
  "colloFull": [
   {
    "zh": "做出抉择",
    "vn": "đưa ra lựa chọn",
    "py": "Zuòchū juézé"
   },
   {
    "zh": "艰难的抉择",
    "vn": "lựa chọn khó khăn",
    "py": "Jiānnán de juézé"
   },
   {
    "zh": "面临抉择",
    "vn": "đứng trước lựa chọn",
    "py": "Miànlín juézé"
   },
   {
    "zh": "人生抉择",
    "vn": "lựa chọn của đời người",
    "py": "Rénshēng juézé"
   }
  ],
  "patterns": [
   {
    "s": "在 A 和 B 之间 + 抉择",
    "m": "Chọn giữa A và B"
   },
   {
    "s": "做出 + (艰难的) + 抉择",
    "m": "Đưa ra lựa chọn (khó khăn)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đứng trước lựa chọn lớn của đời người, đừng vội vàng.",
    "answer": "面对人生的重大抉择，千万不要着急。",
    "note": "重大抉择 — không dùng 选择 cho sắc thái “hệ trọng”.",
    "pair": "重大抉择",
    "answerPy": "Miànduì rénshēng de zhòngdà juézé, qiānwàn búyào zháojí."
   },
   {
    "promptLang": "vi",
    "prompt": "Chọn ngành học là một lựa chọn hệ trọng, không thể quyết trong một sớm một chiều.",
    "answer": "选专业是一个重大的抉择，不是一朝一夕就能决定的。",
    "note": "Ôn 一朝一夕 (顶石 Bài 9).",
    "pair": "一朝一夕 · 抉择",
    "answerPy": "Xuǎn zhuānyè shì yí ge zhòngdà de juézé, bú shì yìzhāo-yìxī jiù néng juédìng de."
   }
  ],
  "n": 29,
  "lesson": 1,
  "ex_zh": "在传统和新兴之间抉择",
  "ex_py": "Zài chuántǒng hé xīnxīng zhījiān juézé",
  "ex_vn": "Lựa chọn giữa nghề truyền thống và nghề mới nổi"
 },
 {
  "zh": "当下",
  "py": "dāngxià",
  "pos": "Danh từ",
  "vn": "hiện tại, bây giờ; ngay lúc ấy",
  "hv": "đương hạ",
  "em": "⏳",
  "explain": [
   "Sách giải thích: hiện nay, ngay lúc đó (目前，就在那个时刻).",
   "Hai cách dùng: (1) “hiện tại, thời nay” — làm định ngữ hoặc trạng ngữ: 当下年轻人, 当下最流行的…, 活在当下 (sống cho hiện tại); (2) “ngay lúc ấy” trong văn kể chuyện: 他当下就答应了 (anh ấy nhận lời ngay tại chỗ). Gần nghĩa 目前 / 现在 nhưng văn vẻ hơn."
  ],
  "usage": "当下 + 年轻人 / 社会 / 流行的; 活在当下; 珍惜当下.",
  "collo": [
   "当下社会",
   "活在当下",
   "当下流行",
   "珍惜当下"
  ],
  "exList": [
   {
    "zh": "尽管对于当下年轻人来说，薪水、稳定性早已不是求职中最主要的考量点。",
    "vn": "Dù với giới trẻ hiện nay, lương và sự ổn định từ lâu đã không còn là điều cân nhắc chủ yếu khi tìm việc.",
    "py": "Jǐnguǎn duìyú dāngxià niánqīngrén láishuō, xīnshui, wěndìngxìng zǎoyǐ bú shì qiúzhí zhōng zuì zhǔyào de kǎoliáng diǎn."
   },
   {
    "zh": "与其整天担心未来，不如过好当下的每一天。",
    "vn": "Thay vì suốt ngày lo cho tương lai, chi bằng sống tốt từng ngày hiện tại.",
    "py": "Yǔqí zhěngtiān dānxīn wèilái, bùrú guò hǎo dāngxià de měi yì tiān."
   },
   {
    "zh": "当下的年轻人更愿意为体验买单，而不是为物品。",
    "vn": "Người trẻ thời nay sẵn sàng chi tiền cho trải nghiệm hơn là cho đồ vật.",
    "py": "Dāngxià de niánqīngrén gèng yuànyì wèi tǐyàn mǎi dān, ér bú shì wèi wùpǐn."
   }
  ],
  "colloFull": [
   {
    "zh": "当下社会",
    "vn": "xã hội hiện nay",
    "py": "Dāngxià shèhuì"
   },
   {
    "zh": "活在当下",
    "vn": "sống cho hiện tại",
    "py": "Huó zài dāngxià"
   },
   {
    "zh": "当下最流行的",
    "vn": "thịnh hành nhất hiện nay",
    "py": "Dāngxià zuì liúxíng de"
   },
   {
    "zh": "珍惜当下",
    "vn": "trân trọng hiện tại",
    "py": "Zhēnxī dāngxià"
   }
  ],
  "patterns": [
   {
    "s": "当下 + N",
    "m": "… hiện nay (định ngữ)"
   },
   {
    "s": "活在当下",
    "m": "Sống trọn hiện tại"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những nghề giới trẻ hiện nay săn đón, mười năm trước có khi còn chưa tồn tại.",
    "answer": "当下年轻人追捧的职业，十年前可能还不存在。",
    "note": "当下 + 年轻人.",
    "pair": "当下",
    "answerPy": "Dāngxià niánqīngrén zhuī pěng de zhíyè, shí nián qián kěnéng hái bù cúnzài."
   },
   {
    "promptLang": "vi",
    "prompt": "Sống cho hiện tại không có nghĩa là không cần kế hoạch.",
    "answer": "活在当下并不意味着不需要计划。",
    "note": "Ôn 意味着 (顶石 Bài 3).",
    "pair": "意味着 · 活在当下",
    "answerPy": "Huó zài dāngxià bìng bú yìwèizhe bù xūyào jìhuà."
   }
  ],
  "n": 30,
  "lesson": 1,
  "ex_zh": "尽管对于当下年轻人来说，薪水、稳定性早已不是求职中最主要的考量点。",
  "ex_py": "Jǐnguǎn duìyú dāngxià niánqīngrén láishuō, xīnshui, wěndìngxìng zǎoyǐ bú shì qiúzhí zhōng zuì zhǔyào de kǎoliáng diǎn.",
  "ex_vn": "Dù với giới trẻ hiện nay, lương và sự ổn định từ lâu đã không còn là điều cân nhắc chủ yếu khi tìm việc."
 },
 {
  "zh": "考量",
  "py": "kǎoliáng",
  "pos": "Động từ",
  "vn": "cân nhắc, xem xét; (danh từ hoá) điều cân nhắc",
  "hv": "khảo lượng",
  "em": "🤔",
  "explain": [
   "Sách giải thích: suy nghĩ và cân đo (思考衡量).",
   "Trang trọng hơn 考虑; rất hay dùng như danh từ: 考量点 (điểm cân nhắc), 首要考量 (điều cân nhắc hàng đầu), 出于……的考量 (xuất phát từ sự cân nhắc về …), 综合考量 (cân nhắc tổng thể)."
  ],
  "usage": "综合 / 多方面 + 考量; 首要 / 主要 + 考量(点); 出于……的考量; 经过考量.",
  "collo": [
   "综合考量",
   "首要考量",
   "出于……的考量",
   "考量因素"
  ],
  "exList": [
   {
    "zh": "薪水、稳定性早已不是求职中最主要的考量点。",
    "vn": "Lương và sự ổn định từ lâu đã không còn là điểm cân nhắc chủ yếu khi tìm việc.",
    "py": "Xīnshui, wěndìngxìng zǎoyǐ bú shì qiúzhí zhōng zuì zhǔyào de kǎoliáng diǎn."
   },
   {
    "zh": "公司在选择合作伙伴时，信誉是首要考量。",
    "vn": "Khi chọn đối tác, uy tín là điều công ty cân nhắc hàng đầu.",
    "py": "Gōngsī zài xuǎnzé hézuò huǒbàn shí, xìnyù shì shǒuyào kǎoliáng."
   },
   {
    "zh": "这个决定是经过多方面考量之后做出的。",
    "vn": "Quyết định này được đưa ra sau khi cân nhắc nhiều mặt.",
    "py": "Zhège juédìng shì jīng guòduō fāngmiàn kǎoliáng zhīhòu zuòchū de."
   }
  ],
  "colloFull": [
   {
    "zh": "综合考量",
    "vn": "cân nhắc tổng thể",
    "py": "Zōnghé kǎoliáng"
   },
   {
    "zh": "首要考量",
    "vn": "điều cân nhắc hàng đầu",
    "py": "Shǒuyào kǎoliáng"
   },
   {
    "zh": "出于安全的考量",
    "vn": "vì lý do an toàn",
    "py": "Chūyú ānquán de kǎoliáng"
   },
   {
    "zh": "考量因素",
    "vn": "yếu tố cần cân nhắc",
    "py": "Kǎoliáng yīnsù"
   }
  ],
  "patterns": [
   {
    "s": "出于 + ……的考量",
    "m": "Xuất phát từ cân nhắc về …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Khi chọn trường đại học, học phí cũng là một yếu tố cần cân nhắc.",
    "answer": "选择大学时，学费也是一个需要考量的因素。",
    "note": "需要考量的因素.",
    "pair": "考量",
    "answerPy": "Xuǎnzé dàxué shí, xuéfèi yě shì yí ge xūyào kǎoliáng de yīnsù."
   },
   {
    "promptLang": "vi",
    "prompt": "Anh ấy đổi việc không phải vì thu nhập, mà vì muốn ở gần nhà hơn.",
    "answer": "他换工作并非出于收入的考量，而是想离家近一些。",
    "note": "Ôn 并非……而是…… (顶石 Bài 8).",
    "pair": "并非……而是 · 考量",
    "answerPy": "Tā huàn gōngzuò bìngfēi chūyú shōurù de kǎoliáng, érshì xiǎng lí jiā jìn yìxiē."
   }
  ],
  "n": 31,
  "lesson": 1,
  "ex_zh": "薪水、稳定性早已不是求职中最主要的考量点。",
  "ex_py": "Xīnshui, wěndìngxìng zǎoyǐ bú shì qiúzhí zhōng zuì zhǔyào de kǎoliáng diǎn.",
  "ex_vn": "Lương và sự ổn định từ lâu đã không còn là điểm cân nhắc chủ yếu khi tìm việc."
 },
 {
  "zh": "难关",
  "py": "nánguān",
  "pos": "Danh từ",
  "vn": "cửa ải khó, khó khăn lớn",
  "hv": "nan quan",
  "em": "🚧",
  "explain": [
   "Sách giải thích: cửa ải khó vượt qua; ví khó khăn không dễ khắc phục (难通过的关口，比喻不易克服的困难). Điểm ngữ pháp 6: 过一道难关 / 渡过难关.",
   "Động từ đi kèm: 过 / 渡过 / 度过 / 闯过 / 攻克 (công phá — dùng cho khó khăn kỹ thuật, khoa học). Lượng từ 道 (一道难关) hoặc 个. Tiếng Việt: “vượt khó”, “qua cơn hoạn nạn”, “cửa ải”."
  ],
  "usage": "过 / 渡过 / 闯过 / 攻克 + 难关; 一道难关; 共渡难关.",
  "collo": [
   "渡过难关",
   "攻克难关",
   "闯过难关",
   "共渡难关"
  ],
  "exList": [
   {
    "zh": "选择从事新职业，能得到父母理解是很多人必须要过的一道难关。",
    "vn": "Chọn làm nghề mới, được bố mẹ thấu hiểu là cửa ải mà nhiều người buộc phải vượt qua.",
    "py": "Xuǎnzé cóngshì xīn zhíyè, néng dédào fùmǔ lǐjiě shì hěn duō rén bìxū yào guò de yí dào nánguān."
   },
   {
    "zh": "只要大家齐心协力，再大的难关也能闯过去。",
    "vn": "Chỉ cần mọi người đồng lòng, khó khăn lớn mấy cũng vượt qua được.",
    "py": "Zhǐyào dàjiā qíxīn-xiélì, zài dà de nánguān yě néng chuǎngguò qù."
   },
   {
    "zh": "疫情期间，这家餐厅靠外卖业务度过了难关。",
    "vn": "Trong thời gian dịch bệnh, nhà hàng này nhờ mảng giao đồ ăn mà vượt qua khó khăn.",
    "py": "Yìqíng qījiān, zhè jiā cāntīng kào wàimài yèwù dùguò le nánguān."
   }
  ],
  "colloFull": [
   {
    "zh": "渡过难关",
    "vn": "vượt qua khó khăn",
    "py": "Dùguò nánguān"
   },
   {
    "zh": "攻克技术难关",
    "vn": "công phá cửa ải kỹ thuật",
    "py": "Gōngkè jìshù nánguān"
   },
   {
    "zh": "闯过一道道难关",
    "vn": "vượt hết ải này đến ải khác",
    "py": "Chuǎngguò yí dào dào nánguān"
   },
   {
    "zh": "共渡难关",
    "vn": "cùng nhau vượt khó",
    "py": "Gòng dù nánguān"
   }
  ],
  "patterns": [
   {
    "s": "过 / 渡过 / 闯过 + 一道 + 难关",
    "m": "Vượt qua một cửa ải"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Khi công ty gặp khó khăn, mọi người cùng giảm lương để vượt qua giai đoạn này.",
    "answer": "公司遇到困难时，大家一起降薪，共渡难关。",
    "note": "共渡难关 = cùng nhau vượt khó.",
    "pair": "共渡难关",
    "answerPy": "Gōngsī yùdào kùnnan shí, dàjiā yìqǐ jiàng xīn, gòng dù nánguān."
   },
   {
    "promptLang": "vi",
    "prompt": "Dù thế nào, chúng ta cũng phải công phá được cửa ải kỹ thuật này.",
    "answer": "无论如何，我们都要攻克这道技术难关。",
    "note": "Ôn 无论如何……都 (顶石 Bài 1).",
    "pair": "无论如何 · 难关",
    "answerPy": "Wúlùn rúhé, wǒmen dōu yào gōngkè zhè dào jìshù nánguān."
   }
  ],
  "n": 32,
  "lesson": 1,
  "ex_zh": "选择从事新职业，能得到父母理解是很多人必须要过的一道难关。",
  "ex_py": "Xuǎnzé cóngshì xīn zhíyè, néng dédào fùmǔ lǐjiě shì hěn duō rén bìxū yào guò de yí dào nánguān.",
  "ex_vn": "Chọn làm nghề mới, được bố mẹ thấu hiểu là cửa ải mà nhiều người buộc phải vượt qua."
 },
 {
  "zh": "私企",
  "py": "sīqǐ",
  "pos": "Danh từ",
  "vn": "doanh nghiệp tư nhân",
  "hv": "tư xí",
  "em": "🏢",
  "explain": [
   "Sách giải thích: cách gọi tắt của 私营企业 (doanh nghiệp tư doanh).",
   "Bộ ba hay gặp khi bàn về việc làm ở Trung Quốc: 国企 (doanh nghiệp nhà nước), 私企 (tư nhân), 外企 (vốn nước ngoài); ngoài ra còn 事业单位 (đơn vị sự nghiệp công: trường học, bệnh viện công…) và 公务员 (công chức). Trong quan niệm truyền thống, 私企 bị coi là kém ổn định — đúng nỗi lo của gia đình Lưu Hiên trong bài."
  ],
  "usage": "在 / 去 + 私企 + 工作; 私企 + 老板 / 员工; 国企和私企. (từ mở rộng *)",
  "collo": [
   "私企员工",
   "去私企",
   "私企老板",
   "国企和私企"
  ],
  "exList": [
   {
    "zh": "“我家里不同意我去弄短视频，说私企没几天就会失业，非让我考公务员和事业单位。”",
    "vn": "“Nhà tôi không đồng ý cho tôi làm video ngắn, bảo làm tư nhân được mấy hôm là thất nghiệp, nhất định bắt tôi thi công chức và vào đơn vị sự nghiệp.”",
    "py": "“Wǒ jiāli bù tóngyì wǒ qù nòng duǎnshìpín, shuō sīqǐ méi jǐ tiān jiù huì shīyè, fēi ràng wǒ kǎo gōngwùyuán hé shìyè dānwèi.”"
   },
   {
    "zh": "他在一家私企做了五年销售，收入比在国企时高不少。",
    "vn": "Anh ấy làm kinh doanh ở một doanh nghiệp tư nhân năm năm, thu nhập cao hơn hẳn hồi ở doanh nghiệp nhà nước.",
    "py": "Tā zài yì jiā sīqǐ zuò le wǔ nián xiāoshòu, shōurù bǐ zài guóqǐ shí gāo bùshǎo."
   },
   {
    "zh": "近年来，私企在吸纳就业方面发挥着越来越重要的作用。",
    "vn": "Những năm gần đây, doanh nghiệp tư nhân ngày càng đóng vai trò quan trọng trong việc tạo việc làm.",
    "py": "Jìnnián lái, sīqǐ zài xī nà jiùyè fāngmiàn fāhuī zhe yuèláiyuè zhòngyào de zuòyòng."
   }
  ],
  "colloFull": [
   {
    "zh": "私企员工",
    "vn": "nhân viên doanh nghiệp tư nhân",
    "py": "Sīqǐ yuángōng"
   },
   {
    "zh": "去私企工作",
    "vn": "đi làm cho tư nhân",
    "py": "Qù sīqǐ gōngzuò"
   },
   {
    "zh": "私企老板",
    "vn": "ông chủ doanh nghiệp tư",
    "py": "Sīqǐ lǎobǎn"
   },
   {
    "zh": "国企和私企",
    "vn": "doanh nghiệp nhà nước và tư nhân",
    "py": "Guóqǐ hé sīqǐ"
   }
  ],
  "patterns": [
   {
    "s": "在 + 私企 / 国企 / 外企 + 工作",
    "m": "Làm ở loại doanh nghiệp nào"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Làm ở doanh nghiệp tư nhân tuy áp lực lớn nhưng thăng tiến nhanh.",
    "answer": "在私企工作虽然压力大，但是升职快。",
    "note": "虽然……但是…….",
    "pair": "私企",
    "answerPy": "Zài sīqǐ gōngzuò suīrán yālì dà, dànshì shēngzhí kuài."
   },
   {
    "promptLang": "vi",
    "prompt": "Có người cho rằng doanh nghiệp tư nhân không ổn định, thực ra không hẳn vậy.",
    "answer": "有人认为私企不稳定，其实不尽然。",
    "note": "Ôn 不尽然 (顶石 Bài 2).",
    "pair": "不尽然 · 私企",
    "answerPy": "Yǒurén rènwéi sīqǐ bù wěndìng, qíshí bújìnrán."
   }
  ],
  "n": 33,
  "lesson": 1,
  "ex_zh": "“我家里不同意我去弄短视频，说私企没几天就会失业，非让我考公务员和事业单位。”",
  "ex_py": "“Wǒ jiāli bù tóngyì wǒ qù nòng duǎnshìpín, shuō sīqǐ méi jǐ tiān jiù huì shīyè, fēi ràng wǒ kǎo gōngwùyuán hé shìyè dānwèi.”",
  "ex_vn": "“Nhà tôi không đồng ý cho tôi làm video ngắn, bảo làm tư nhân được mấy hôm là thất nghiệp, nhất định bắt tôi thi công chức và vào đơn vị sự nghiệp.”"
 },
 {
  "zh": "从业",
  "py": "cóngyè",
  "pos": "Động từ",
  "vn": "làm nghề, hành nghề, làm việc trong ngành",
  "hv": "tòng nghiệp",
  "em": "👷",
  "explain": [
   "Sách giải thích: làm một nghề hoặc một ngành nào đó (从事某种职业或行业).",
   "Thường gặp ở dạng danh từ ghép: 从业者 / 从业人员 (người làm nghề), 从业资格 (chứng chỉ hành nghề), 从业经验 (kinh nghiệm làm nghề), 从业二十年. Phân biệt với 从事 (động từ cần tân ngữ: 从事教育工作); 从业 bản thân đã chứa “nghề” nên thường không mang tân ngữ."
  ],
  "usage": "新媒体 / 行业 + 从业者; 从业 + 人员 / 资格 / 经验; 从业 + số năm. (từ mở rộng *)",
  "collo": [
   "从业者",
   "从业人员",
   "从业资格",
   "从业经验"
  ],
  "exList": [
   {
    "zh": "新媒体从业者刘轩，实习期间就轻松月入过万，但还是遭到了家人的强烈反对。",
    "vn": "Lưu Hiên, người làm truyền thông mới, ngay thời gian thực tập đã dễ dàng kiếm hơn một vạn tệ mỗi tháng, nhưng vẫn bị gia đình phản đối gay gắt.",
    "py": "Xīnméitǐ cóngyèzhě Liú Xuān, shíxí qījiān jiù qīngsōng yuè rù guò wàn, dàn háishi zāodào le jiārén de qiángliè fǎnduì."
   },
   {
    "zh": "他在新闻行业从业二十年，见证了报纸从辉煌走向衰落。",
    "vn": "Ông ấy làm nghề báo hai mươi năm, chứng kiến báo giấy đi từ thời huy hoàng đến lúc suy tàn.",
    "py": "Tā zài xīnwén hángyè cóngyè èrshí nián, jiàn zhèng le bàozhǐ cóng huīhuáng zǒuxiàng shuāi luò."
   },
   {
    "zh": "从事这个行业必须取得从业资格证。",
    "vn": "Làm trong ngành này bắt buộc phải có chứng chỉ hành nghề.",
    "py": "Cóngshì zhège hángyè bìxū qǔdé cóngyè zīgé zhèng."
   }
  ],
  "colloFull": [
   {
    "zh": "新媒体从业者",
    "vn": "người làm truyền thông mới",
    "py": "Xīnméitǐ cóngyèzhě"
   },
   {
    "zh": "从业人员",
    "vn": "nhân sự trong ngành",
    "py": "Cóngyè rényuán"
   },
   {
    "zh": "从业资格证",
    "vn": "chứng chỉ hành nghề",
    "py": "Cóngyè zīgé zhèng"
   },
   {
    "zh": "从业经验",
    "vn": "kinh nghiệm làm nghề",
    "py": "Cóngyè jīngyàn"
   }
  ],
  "patterns": [
   {
    "s": "N(ngành) + 从业者",
    "m": "Người làm trong ngành …"
   },
   {
    "s": "在……行业从业 + số năm",
    "m": "Làm trong ngành … bao lâu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những người làm trong ngành này phần lớn rất trẻ.",
    "answer": "这个行业的从业者大多很年轻。",
    "note": "从业者 = người làm nghề.",
    "pair": "从业者",
    "answerPy": "Zhège hángyè de cóngyèzhě dàduō hěn niánqīng."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhiều người làm truyền thông mới, ngoài giờ làm vẫn làm thêm những dự án mình thích.",
    "answer": "很多新媒体从业者在工作之余，还会做一些自己感兴趣的项目。",
    "note": "Ôn (在)……之余 (顶石 Bài 9).",
    "pair": "之余 · 从业者",
    "answerPy": "Hěn duō xīnméitǐ cóngyèzhě zài gōngzuò zhī yú, hái huì zuò yìxiē zìjǐ gǎnxìngqù de xiàngmù."
   }
  ],
  "n": 34,
  "lesson": 1,
  "ex_zh": "新媒体从业者刘轩，实习期间就轻松月入过万，但还是遭到了家人的强烈反对。",
  "ex_py": "Xīnméitǐ cóngyèzhě Liú Xuān, shíxí qījiān jiù qīngsōng yuè rù guò wàn, dàn háishi zāodào le jiārén de qiángliè fǎnduì.",
  "ex_vn": "Lưu Hiên, người làm truyền thông mới, ngay thời gian thực tập đã dễ dàng kiếm hơn một vạn tệ mỗi tháng, nhưng vẫn bị gia đình phản đối gay gắt."
 },
 {
  "zh": "折射",
  "py": "zhéshè",
  "pos": "Động từ",
  "vn": "khúc xạ; (nghĩa bóng) phản chiếu, phản ánh",
  "hv": "chiết xạ",
  "em": "🔦",
  "explain": [
   "Sách giải thích: ví việc thể hiện ra bề ngoài hoặc bản chất của sự vật (比喻把事物的表象或实质表现出来). Nghĩa gốc vật lý: khúc xạ (ánh sáng đổi hướng khi đi qua môi trường khác).",
   "Nghĩa bóng rất hay dùng trong văn bình luận: 一件小事折射出一个大问题 (chuyện nhỏ phản chiếu vấn đề lớn). Thường có 出: 折射出. Gần nghĩa 反映 nhưng 折射 mang hình ảnh “nhìn qua một lăng kính”, gián tiếp, văn vẻ hơn."
  ],
  "usage": "A + 折射出 + B (心态 / 问题 / 现实 / 变化); 光的折射.",
  "collo": [
   "折射出",
   "折射心态",
   "折射现实",
   "光的折射"
  ],
  "exList": [
   {
    "zh": "“95后”作为职场新力量，其就业观的变化，折射出全新的时代心态。",
    "vn": "“Thế hệ 9X đời cuối” là lực lượng mới của chốn công sở; sự thay đổi trong quan niệm việc làm của họ phản chiếu một tâm thế thời đại hoàn toàn mới.",
    "py": "“95 hòu” zuòwéi zhíchǎng xīn lìliang, qí jiùyèguān de biànhuà, zhéshè chū quánxīn de shídài xīntài."
   },
   {
    "zh": "光线从空气进入水中时会发生折射。",
    "vn": "Ánh sáng đi từ không khí vào nước sẽ bị khúc xạ.",
    "py": "Guāngxiàn cóng kōngqì jìnrù shuǐ zhōng shí huì fāshēng zhéshè."
   },
   {
    "zh": "一个小小的排队现象，折射出城市公共服务的不足。",
    "vn": "Một chuyện xếp hàng nho nhỏ đã phản chiếu sự thiếu hụt của dịch vụ công trong thành phố.",
    "py": "Yí ge xiǎoxiǎo de páiduì xiànxiàng, zhéshè chū chéngshì gōnggòng fúwù de bùzú."
   }
  ],
  "colloFull": [
   {
    "zh": "折射出……心态",
    "vn": "phản chiếu tâm thế …",
    "py": "Zhéshè chū…… xīntài"
   },
   {
    "zh": "折射出问题",
    "vn": "phản ánh vấn đề",
    "py": "Zhéshè chū wèntí"
   },
   {
    "zh": "折射现实",
    "vn": "phản chiếu hiện thực",
    "py": "Zhéshè xiànshí"
   },
   {
    "zh": "光的折射",
    "vn": "sự khúc xạ ánh sáng",
    "py": "Guāng de zhéshè"
   }
  ],
  "patterns": [
   {
    "s": "A + 折射出 + B",
    "m": "Từ A nhìn thấy B (gián tiếp)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lựa chọn nghề nghiệp của giới trẻ phản ánh sự thay đổi của xã hội.",
    "answer": "年轻人的职业选择折射出社会的变化。",
    "note": "折射出 + 变化.",
    "pair": "折射出",
    "answerPy": "Niánqīngrén de zhíyè xuǎnzé zhéshè chū shèhuì de biànhuà."
   },
   {
    "promptLang": "vi",
    "prompt": "Điện thoại khiến liên lạc tiện hơn; đồng thời cũng phản chiếu thực tế là người ta ngày càng ít nói chuyện trực tiếp.",
    "answer": "手机让沟通更方便了，与此同时，也折射出人们面对面交流越来越少的现实。",
    "note": "Ôn 与此同时 (顶石 Bài 11).",
    "pair": "与此同时 · 折射",
    "answerPy": "Shǒujī ràng gōutōng gèng fāngbiàn le, yǔ cǐ tóngshí, yě zhéshè chū rénmen miàn duìmiàn jiāoliú yuèláiyuè shǎo de xiànshí."
   }
  ],
  "n": 35,
  "lesson": 1,
  "ex_zh": "“95后”作为职场新力量，其就业观的变化，折射出全新的时代心态。",
  "ex_py": "“95 hòu” zuòwéi zhíchǎng xīn lìliang, qí jiùyèguān de biànhuà, zhéshè chū quánxīn de shídài xīntài.",
  "ex_vn": "“Thế hệ 9X đời cuối” là lực lượng mới của chốn công sở; sự thay đổi trong quan niệm việc làm của họ phản chiếu một tâm thế thời đại hoàn toàn mới."
 },
 {
  "zh": "测评",
  "py": "cèpíng",
  "pos": "Động từ",
  "vn": "kiểm định và đánh giá; review",
  "hv": "trắc bình",
  "em": "📝",
  "explain": [
   "Sách giải thích: đo kiểm theo chỉ tiêu rồi đánh giá (按照指标测定并评价). 测 = đo, 评 = đánh giá.",
   "Có thể làm danh từ: 产品测评 (bài review sản phẩm), 测评结果. 游戏测评师 = người chuyên chơi thử và đánh giá game — một trong những nghề mơ ước của “95后” trong bài. Tiếng Việt: “đánh giá”, “review”, “kiểm định”."
  ],
  "usage": "对 + N + 进行测评; 产品 / 手机 / 游戏 + 测评; 测评 + 师 / 结果 / 报告. (từ mở rộng *)",
  "collo": [
   "产品测评",
   "游戏测评师",
   "进行测评",
   "测评结果"
  ],
  "exList": [
   {
    "zh": "有调查显示，“95后”最向往的职业排名是：网红、配音员、化妆师、游戏测评师和游戏角色扮演玩家。",
    "vn": "Có khảo sát cho thấy, xếp hạng nghề mà “thế hệ 9X đời cuối” mơ ước nhất là: người nổi tiếng trên mạng, diễn viên lồng tiếng, chuyên viên trang điểm, người review game và người chơi nhập vai (cosplay) game.",
    "py": "Yǒu diàochá xiǎnshì, “95 hòu” zuì xiàngwǎng de zhíyè páimíng shì: wǎnghóng, pèiyīnyuán, huàzhuāngshī, yóuxì cèpíng shī hé yóuxì juésè bànyǎn wánjiā."
   },
   {
    "zh": "这家网站专门测评各种手机，评价比较客观。",
    "vn": "Trang web này chuyên review các loại điện thoại, đánh giá khá khách quan.",
    "py": "Zhè jiā wǎngzhàn zhuānmén cèpíng gèzhǒng shǒujī, píngjià bǐjiào kèguān."
   },
   {
    "zh": "学校每学期都会对教师的教学质量进行测评。",
    "vn": "Mỗi học kỳ nhà trường đều đánh giá chất lượng giảng dạy của giáo viên.",
    "py": "Xuéxiào měi xuéqī dōu huì duì jiàoshī de jiàoxué zhìliàng jìnxíng cèpíng."
   }
  ],
  "colloFull": [
   {
    "zh": "产品测评",
    "vn": "review sản phẩm",
    "py": "Chǎnpǐn cèpíng"
   },
   {
    "zh": "游戏测评师",
    "vn": "người review game",
    "py": "Yóuxì cèpíng shī"
   },
   {
    "zh": "进行测评",
    "vn": "tiến hành đánh giá",
    "py": "Jìnxíng cèpíng"
   },
   {
    "zh": "测评结果",
    "vn": "kết quả đánh giá",
    "py": "Cèpíng jiéguǒ"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 进行测评",
    "m": "Tiến hành đánh giá cái gì"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trước khi mua máy tính, tôi đã xem rất nhiều video review.",
    "answer": "买电脑之前，我看了很多测评视频。",
    "note": "测评视频 = video review.",
    "pair": "测评",
    "answerPy": "Mǎi diànnǎo zhīqián, wǒ kàn le hěn duō cèpíng shìpín."
   },
   {
    "promptLang": "vi",
    "prompt": "Có những bài review khoác lớp áo “khách quan công tâm”, thật ra là quảng cáo đã nhận tiền.",
    "answer": "有些测评披着“客观公正”的外衣，其实是收了钱的广告。",
    "note": "Ôn 披着……的外衣 (顶石 Bài 16).",
    "pair": "披着……的外衣 · 测评",
    "answerPy": "Yǒuxiē cèpíng pī zhe “kèguān gōngzhèng” de wài yī, qíshí shì shōu le qián de guǎnggào."
   }
  ],
  "n": 36,
  "lesson": 1,
  "ex_zh": "有调查显示，“95后”最向往的职业排名是：网红、配音员、化妆师、游戏测评师和游戏角色扮演玩家。",
  "ex_py": "Yǒu diàochá xiǎnshì, “95 hòu” zuì xiàngwǎng de zhíyè páimíng shì: wǎnghóng, pèiyīnyuán, huàzhuāngshī, yóuxì cèpíng shī hé yóuxì juésè bànyǎn wánjiā.",
  "ex_vn": "Có khảo sát cho thấy, xếp hạng nghề mà “thế hệ 9X đời cuối” mơ ước nhất là: người nổi tiếng trên mạng, diễn viên lồng tiếng, chuyên viên trang điểm, người review game và người chơi nhập vai (cosplay) game."
 },
 {
  "zh": "玩家",
  "py": "wánjiā",
  "pos": "Danh từ",
  "vn": "người chơi; “dân chơi” (sưu tầm, game…) sành sỏi",
  "hv": "ngoạn gia",
  "em": "🎲",
  "explain": [
   "Sách giải thích: người yêu thích, tinh thông và đặc biệt say mê một số hoạt động (như sưu tầm, trò chơi…) (对某些活动（如收藏、游戏等）爱好、精通并且特别迷恋的人).",
   "Hai nghĩa: (1) người chơi game nói chung: 游戏玩家, 玩家数量; (2) “dân chơi” sành sỏi một thú: 古董玩家, 相机玩家, 资深玩家, 骨灰级玩家 (chơi lâu năm, “lão làng”). 角色扮演玩家 = người chơi nhập vai, cosplayer."
  ],
  "usage": "游戏 / 收藏 / 资深 + 玩家; 玩家 + 数量 / 社区. (từ mở rộng *)",
  "collo": [
   "游戏玩家",
   "资深玩家",
   "收藏玩家",
   "骨灰级玩家"
  ],
  "exList": [
   {
    "zh": "“95后”最向往的职业排名是：网红、配音员、化妆师、游戏测评师和游戏角色扮演玩家。",
    "vn": "Nghề “thế hệ 9X đời cuối” mơ ước nhất là: người nổi tiếng trên mạng, lồng tiếng, trang điểm, review game và người chơi nhập vai game.",
    "py": "“95 hòu” zuì xiàngwǎng de zhíyè páimíng shì: wǎnghóng, pèiyīnyuán, huàzhuāngshī, yóuxì cèpíng shī hé yóuxì juésè bànyǎn wánjiā."
   },
   {
    "zh": "他是一位资深的古董玩家，家里收藏了上百件瓷器。",
    "vn": "Ông ấy là dân chơi đồ cổ lâu năm, trong nhà sưu tầm cả trăm món đồ sứ.",
    "py": "Tā shì yí wèi zīshēn de gǔdǒng wánjiā, jiāli shōucáng le shàng bǎi jiàn cíqì."
   },
   {
    "zh": "这款游戏上线一个月，玩家数量就突破了一千万。",
    "vn": "Trò chơi này ra mắt một tháng, số người chơi đã vượt mười triệu.",
    "py": "Zhè kuǎn yóuxì shàngxiàn yí ge yuè, wánjiā shùliàng jiù tūpò le yì qiānwàn."
   }
  ],
  "colloFull": [
   {
    "zh": "游戏玩家",
    "vn": "game thủ",
    "py": "Yóuxì wánjiā"
   },
   {
    "zh": "资深玩家",
    "vn": "người chơi lâu năm",
    "py": "Zīshēn wánjiā"
   },
   {
    "zh": "古董玩家",
    "vn": "dân chơi đồ cổ",
    "py": "Gǔdǒng wánjiā"
   },
   {
    "zh": "玩家数量",
    "vn": "số người chơi",
    "py": "Wánjiā shùliàng"
   }
  ],
  "patterns": [
   {
    "s": "N(thú chơi) + 玩家",
    "m": "“Dân chơi” …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Anh ấy là dân chơi máy ảnh lâu năm, nói về ống kính thì đâu ra đấy.",
    "answer": "他是一位资深的相机玩家，说起镜头来头头是道。",
    "note": "资深玩家; 头头是道 = nói đâu ra đấy.",
    "pair": "资深玩家",
    "answerPy": "Tā shì yí wèi zīshēn de xiàngjī wánjiā, shuōqǐ jìngtóu lái toutou shì dào."
   },
   {
    "promptLang": "vi",
    "prompt": "Có người chơi mê game đến bỏ bê mọi thứ, phí hoài cả tuổi xuân.",
    "answer": "有些玩家沉迷游戏，白白浪费了大好的青春。",
    "note": "Ôn 白白 + VP (顶石 Bài 6).",
    "pair": "白白 · 玩家",
    "answerPy": "Yǒuxiē wánjiā chénmí yóuxì, báibái làngfèi le dà hǎo de qīngchūn."
   }
  ],
  "n": 37,
  "lesson": 1,
  "ex_zh": "“95后”最向往的职业排名是：网红、配音员、化妆师、游戏测评师和游戏角色扮演玩家。",
  "ex_py": "“95 hòu” zuì xiàngwǎng de zhíyè páimíng shì: wǎnghóng, pèiyīnyuán, huàzhuāngshī, yóuxì cèpíng shī hé yóuxì juésè bànyǎn wánjiā.",
  "ex_vn": "Nghề “thế hệ 9X đời cuối” mơ ước nhất là: người nổi tiếng trên mạng, lồng tiếng, trang điểm, review game và người chơi nhập vai game."
 },
 {
  "zh": "国企",
  "py": "guóqǐ",
  "pos": "Danh từ",
  "vn": "doanh nghiệp nhà nước",
  "hv": "quốc xí",
  "em": "🏛️",
  "explain": [
   "Sách giải thích: cách gọi tắt của 国有企业 (doanh nghiệp quốc hữu).",
   "Trong quan niệm của nhiều phụ huynh Trung Quốc, 国企职员 cùng 公务员, 教师 là những “công việc tốt”, “bát cơm sắt” (铁饭碗: ổn định suốt đời). Đối lập: 私企, 外企. Lưu ý chữ 企 (xí nghiệp), không viết 起."
  ],
  "usage": "国企 + 职员 / 员工 / 改革; 进 / 在 + 国企; 大型国企. (từ mở rộng *)",
  "collo": [
   "国企职员",
   "进国企",
   "国企改革",
   "大型国企"
  ],
  "exList": [
   {
    "zh": "已经和父母传统观念中的公务员、教师、国企职员等“好工作”相去甚远。",
    "vn": "đã khác xa những “công việc tốt” như công chức, giáo viên, nhân viên doanh nghiệp nhà nước trong quan niệm truyền thống của bố mẹ.",
    "py": "Yǐjīng hé fùmǔ chuántǒng guānniàn zhōng de gōngwùyuán, jiàoshī, guóqǐ zhíyuán děng “hǎo gōngzuò” xiāngqù shènyuǎn."
   },
   {
    "zh": "在国企工作福利好，但工资涨得比较慢。",
    "vn": "Làm ở doanh nghiệp nhà nước phúc lợi tốt, nhưng lương tăng khá chậm.",
    "py": "Zài guóqǐ gōngzuò fú lì hǎo, dàn gōngzī zhǎng de bǐjiào màn."
   },
   {
    "zh": "这家国企去年进行了改革，引进了不少年轻的管理人才。",
    "vn": "Doanh nghiệp nhà nước này năm ngoái đã cải cách, thu hút khá nhiều nhân tài quản lý trẻ.",
    "py": "Zhè jiā guóqǐ qùnián jìnxíng le gǎigé, yǐnjìn le bùshǎo niánqīng de guǎnlǐ réncái."
   }
  ],
  "colloFull": [
   {
    "zh": "国企职员",
    "vn": "nhân viên doanh nghiệp nhà nước",
    "py": "Guóqǐ zhíyuán"
   },
   {
    "zh": "进国企",
    "vn": "vào làm doanh nghiệp nhà nước",
    "py": "Jìn guóqǐ"
   },
   {
    "zh": "国企改革",
    "vn": "cải cách doanh nghiệp nhà nước",
    "py": "Guóqǐ gǎigé"
   },
   {
    "zh": "大型国企",
    "vn": "doanh nghiệp nhà nước lớn",
    "py": "Dàxíng guóqǐ"
   }
  ],
  "patterns": [
   {
    "s": "进 + 国企",
    "m": "Vào làm ở doanh nghiệp nhà nước"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bố mẹ tôi luôn mong tôi vào làm doanh nghiệp nhà nước.",
    "answer": "我父母一直希望我进国企工作。",
    "note": "进国企工作.",
    "pair": "进国企",
    "answerPy": "Wǒ fùmǔ yìzhí xīwàng wǒ jìn guóqǐ gōngzuò."
   },
   {
    "promptLang": "vi",
    "prompt": "So với doanh nghiệp nhà nước, cơ chế của doanh nghiệp tư nhân linh hoạt hơn.",
    "answer": "比起国企，私企的机制更灵活。",
    "note": "Ôn 比起……，……更…… (顶石 Bài 6).",
    "pair": "比起……更 · 国企",
    "answerPy": "Bǐqǐ guóqǐ, sīqǐ de jīzhì gèng línghuó."
   }
  ],
  "n": 38,
  "lesson": 1,
  "ex_zh": "已经和父母传统观念中的公务员、教师、国企职员等“好工作”相去甚远。",
  "ex_py": "Yǐjīng hé fùmǔ chuántǒng guānniàn zhōng de gōngwùyuán, jiàoshī, guóqǐ zhíyuán děng “hǎo gōngzuò” xiāngqù shènyuǎn.",
  "ex_vn": "đã khác xa những “công việc tốt” như công chức, giáo viên, nhân viên doanh nghiệp nhà nước trong quan niệm truyền thống của bố mẹ."
 },
 {
  "zh": "淘",
  "py": "táo",
  "pos": "Động từ",
  "vn": "lùng mua, săn hàng; (gốc) đãi, vo",
  "hv": "đào",
  "em": "🔎",
  "explain": [
   "Sách giải thích: đi khắp nơi tìm mua (到处寻觅购买). Nghĩa gốc là đãi, vo (dùng nước lọc bỏ tạp chất): 淘米 (vo gạo), 淘金 (đãi vàng) — từ đó có nghĩa “lọc tìm thứ quý”.",
   "Ngày nay rất gần với mua sắm online: 淘宝 (tên sàn thương mại điện tử Taobao), 海淘 (mua hàng nước ngoài qua mạng — chữ 淘 trong bài nằm ở đây), 淘到宝贝 (săn được đồ ngon). Kết cấu: 淘 + 到 / 了 + đồ. Tiếng Việt: “săn đồ”, “lùng hàng”."
  ],
  "usage": "淘 + 书 / 衣服 / 老物件; 淘到 + đồ; 海淘; 在网上淘.",
  "collo": [
   "淘宝贝",
   "海淘",
   "淘书",
   "淘到"
  ],
  "exList": [
   {
    "zh": "“95后”选择创业的人群中，46%的人会选择海淘、自媒体、直播带货等新兴互联网创业项目。",
    "vn": "Trong số “9X đời cuối” chọn khởi nghiệp, 46% chọn các dự án khởi nghiệp Internet mới nổi như mua hàng nước ngoài qua mạng, truyền thông cá nhân, livestream bán hàng.",
    "py": "“95 hòu” xuǎnzé chuàngyè de rénqún zhōng, 46% de rén huì xuǎnzé hǎitáo, zìméitǐ, zhíbō dàihuò děng xīnxīng hùliánwǎng chuàngyè xiàngmù."
   },
   {
    "zh": "我周末喜欢去旧书市场淘书，常常能淘到很便宜的好书。",
    "vn": "Cuối tuần tôi thích ra chợ sách cũ săn sách, hay săn được sách hay mà rất rẻ.",
    "py": "Wǒ zhōumò xǐhuan qù jiù shū shìchǎng táo shū, chángcháng néng táo dào hěn piányi de hǎo shū."
   },
   {
    "zh": "她在网上淘了一件复古连衣裙，才花了五十块钱。",
    "vn": "Cô ấy săn được trên mạng một chiếc váy liền phong cách cổ điển, chỉ tốn năm mươi tệ.",
    "py": "Tā zài wǎngshang táo le yí jiàn fù gǔ lián yī qún, cái huā le wǔshí kuài qián."
   }
  ],
  "colloFull": [
   {
    "zh": "淘到宝贝",
    "vn": "săn được đồ ngon",
    "py": "Táo dào bǎobèi"
   },
   {
    "zh": "海淘",
    "vn": "mua hàng nước ngoài qua mạng",
    "py": "Hǎitáo"
   },
   {
    "zh": "淘旧书",
    "vn": "săn sách cũ",
    "py": "Táo jiù shū"
   },
   {
    "zh": "在网上淘",
    "vn": "săn hàng trên mạng",
    "py": "Zài wǎngshang táo"
   }
  ],
  "patterns": [
   {
    "s": "淘 + 到 + đồ",
    "m": "Săn được thứ gì"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cuối tuần cô ấy hay ra chợ đồ cũ săn đồ xưa.",
    "answer": "周末她常去旧货市场淘老物件。",
    "note": "淘 + 老物件.",
    "pair": "淘",
    "answerPy": "Zhōumò tā cháng qù jiùhuò shìchǎng táo lǎo wù jiàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Chỉ vài chục tệ mà săn được chiếc áo khoác hàng hiệu, tôi cứ thấy có gì đó không ổn.",
    "answer": "区区几十块钱就淘到了一件名牌外套，我总觉得有点不对劲。",
    "note": "Ôn 区区 + NP (顶石 Bài 8).",
    "pair": "区区 · 淘到",
    "answerPy": "Qūqu jǐshí kuài qián jiù táo dào le yí jiàn míngpái wàitào, wǒ zǒng juéde yǒudiǎn bú duì jìn."
   }
  ],
  "n": 39,
  "lesson": 1,
  "ex_zh": "“95后”选择创业的人群中，46%的人会选择海淘、自媒体、直播带货等新兴互联网创业项目。",
  "ex_py": "“95 hòu” xuǎnzé chuàngyè de rénqún zhōng, 46% de rén huì xuǎnzé hǎitáo, zìméitǐ, zhíbō dàihuò děng xīnxīng hùliánwǎng chuàngyè xiàngmù.",
  "ex_vn": "Trong số “9X đời cuối” chọn khởi nghiệp, 46% chọn các dự án khởi nghiệp Internet mới nổi như mua hàng nước ngoài qua mạng, truyền thông cá nhân, livestream bán hàng."
 },
 {
  "zh": "清晰",
  "py": "qīngxī",
  "pos": "Tính từ",
  "vn": "rõ ràng, rõ nét, mạch lạc",
  "hv": "thanh tích",
  "em": "🔆",
  "explain": [
   "Sách giải thích: rõ ràng (清楚).",
   "So với 清楚 (khẩu ngữ, dùng rộng, có thể làm bổ ngữ: 看清楚), 清晰 văn viết hơn và hay dùng cho hình ảnh, âm thanh, tư duy, kế hoạch: 画面清晰, 声音清晰, 思路清晰, 清晰的规划. Không làm bổ ngữ kết quả kiểu *看清晰 trong khẩu ngữ thông thường. Lưu ý chữ 晰 (xī), không phải 析."
  ],
  "usage": "思路 / 画面 / 声音 / 目标 + 清晰; 清晰的 + 规划 / 认识; 清晰可见.",
  "collo": [
   "思路清晰",
   "画面清晰",
   "清晰的规划",
   "清晰可见"
  ],
  "exList": [
   {
    "zh": "基于对自身所在行业和职业的强烈认同感，新职业人群对未来职业发展有着清晰的规划。",
    "vn": "Dựa trên cảm giác gắn bó mạnh mẽ với ngành nghề của mình, người làm nghề mới có kế hoạch rõ ràng cho sự phát triển nghề nghiệp tương lai.",
    "py": "Jīyú duì zìshēn suǒzài hángyè hé zhíyè de qiángliè rèntónggǎn, xīn zhíyè rénqún duì wèilái zhíyè fāzhǎn yǒu zhe qīngxī de guīhuà."
   },
   {
    "zh": "这张照片拍得很清晰，连远处的招牌都看得清清楚楚。",
    "vn": "Bức ảnh chụp rất nét, đến tấm biển hiệu ở xa cũng nhìn rõ mồn một.",
    "py": "Zhè zhāng zhàopiàn pāi de hěn qīngxī, lián yuǎnchù de zhāo pái dōu kàn de qīngqīng-chǔchǔ."
   },
   {
    "zh": "他的演讲逻辑清晰，观点明确。",
    "vn": "Bài diễn thuyết của anh ấy lập luận mạch lạc, quan điểm rõ ràng.",
    "py": "Tā de yǎnjiǎng luójí qīngxī, guāndiǎn míngquè."
   }
  ],
  "colloFull": [
   {
    "zh": "思路清晰",
    "vn": "mạch suy nghĩ rõ ràng",
    "py": "Sīlù qīngxī"
   },
   {
    "zh": "画面清晰",
    "vn": "hình ảnh rõ nét",
    "py": "Huàmiàn qīngxī"
   },
   {
    "zh": "清晰的规划",
    "vn": "kế hoạch rõ ràng",
    "py": "Qīngxī de guīhuà"
   },
   {
    "zh": "清晰可见",
    "vn": "thấy rõ mồn một",
    "py": "Qīngxī kějiàn"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 有着清晰的 + 规划 / 认识",
    "m": "Có kế hoạch / nhận thức rõ ràng về …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mục tiêu càng rõ ràng thì động lực càng lớn.",
    "answer": "目标越清晰，动力就越大。",
    "note": "越……越……",
    "pair": "清晰",
    "answerPy": "Mùbiāo yuè qīngxī, dònglì jiù yuè dà."
   },
   {
    "promptLang": "vi",
    "prompt": "Lời giảng của thầy giúp tôi hiểu vấn đề này rõ hơn, cũng muốn nghiên cứu sâu thêm một bước.",
    "answer": "老师的讲解让我对这个问题有了更清晰的认识，也想进一步研究下去。",
    "note": "Ôn 进一步 (顶石 Bài 7).",
    "pair": "进一步 · 清晰",
    "answerPy": "Lǎoshī de jiǎngjiě ràng wǒ duì zhège wèntí yǒu le gèng qīngxī de rènshi, yě xiǎng jìnyíbù yánjiū xiàqu."
   }
  ],
  "n": 40,
  "lesson": 1,
  "ex_zh": "基于对自身所在行业和职业的强烈认同感，新职业人群对未来职业发展有着清晰的规划。",
  "ex_py": "Jīyú duì zìshēn suǒzài hángyè hé zhíyè de qiángliè rèntónggǎn, xīn zhíyè rénqún duì wèilái zhíyè fāzhǎn yǒu zhe qīngxī de guīhuà.",
  "ex_vn": "Dựa trên cảm giác gắn bó mạnh mẽ với ngành nghề của mình, người làm nghề mới có kế hoạch rõ ràng cho sự phát triển nghề nghiệp tương lai."
 },
 {
  "zh": "顶尖",
  "py": "dǐngjiān",
  "pos": "Tính từ",
  "vn": "xuất sắc nhất, hàng đầu, “top”",
  "hv": "đỉnh tiêm",
  "em": "⛰️",
  "explain": [
   "Sách giải thích: tốt nhất, ưu tú nhất (最好的、最优秀的). Nghĩa gốc: chóp, đỉnh nhọn.",
   "Thường làm định ngữ: 顶尖人才, 顶尖高手, 顶尖水平, 顶尖大学; trong bài còn dùng như danh từ: 成为行业顶尖 (trở thành người đứng đầu ngành). Gần nghĩa 顶级 — xem phần Phân biệt từ."
  ],
  "usage": "顶尖 + 人才 / 高手 / 水平 / 大学; 成为(行业)顶尖; 世界顶尖.",
  "collo": [
   "顶尖人才",
   "顶尖水平",
   "顶尖高手",
   "行业顶尖"
  ],
  "exList": [
   {
    "zh": "65.70%的新职业人群希望“成为行业顶尖，继续在这一行做成资深”。",
    "vn": "65,70% người làm nghề mới mong “trở thành người giỏi nhất ngành, tiếp tục làm nghề này đến mức thâm niên”.",
    "py": "65.70% De xīn zhíyè rénqún xīwàng “chéngwéi hángyè dǐngjiān, jìxù zài zhè yì háng zuòchéng zīshēn”."
   },
   {
    "zh": "他是国内顶尖的心脏外科医生。",
    "vn": "Ông ấy là bác sĩ phẫu thuật tim hàng đầu trong nước.",
    "py": "Tā shì guónèi dǐngjiān de xīnzàng wài kē yīshēng."
   },
   {
    "zh": "这所大学的人工智能研究处于世界顶尖水平。",
    "vn": "Nghiên cứu trí tuệ nhân tạo của trường đại học này ở trình độ hàng đầu thế giới.",
    "py": "Zhè suǒ dàxué de réngōng zhìnéng yánjiū chǔyú shìjiè dǐngjiān shuǐpíng."
   }
  ],
  "colloFull": [
   {
    "zh": "顶尖人才",
    "vn": "nhân tài hàng đầu",
    "py": "Dǐngjiān réncái"
   },
   {
    "zh": "世界顶尖水平",
    "vn": "trình độ hàng đầu thế giới",
    "py": "Shìjiè dǐngjiān shuǐpíng"
   },
   {
    "zh": "顶尖高手",
    "vn": "cao thủ hàng đầu",
    "py": "Dǐngjiān gāoshǒu"
   },
   {
    "zh": "成为行业顶尖",
    "vn": "thành người giỏi nhất ngành",
    "py": "Chéngwéi hángyè dǐngjiān"
   }
  ],
  "patterns": [
   {
    "s": "成为 + (行业) + 顶尖",
    "m": "Trở thành người đứng đầu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Muốn trở thành người giỏi nhất ngành thì phải chịu được cô đơn.",
    "answer": "想成为行业顶尖，就得耐得住寂寞。",
    "note": "耐得住寂寞 = chịu được cô đơn.",
    "pair": "行业顶尖",
    "answerPy": "Xiǎng chéngwéi hángyè dǐngjiān, jiù děi nài de zhù jìmò."
   },
   {
    "promptLang": "vi",
    "prompt": "Động tác này đừng nói người mới, ngay cả tuyển thủ hàng đầu cũng khó làm được.",
    "answer": "这个动作别说新手了，就是顶尖选手也很难完成。",
    "note": "Ôn 别说……，就是…… (顶石 Bài 9).",
    "pair": "别说……就是 · 顶尖",
    "answerPy": "Zhège dòngzuò biéshuō xīnshǒu le, jiùshì dǐngjiān xuǎnshǒu yě hěn nán wánchéng."
   }
  ],
  "n": 41,
  "lesson": 1,
  "ex_zh": "65.70%的新职业人群希望“成为行业顶尖，继续在这一行做成资深”。",
  "ex_py": "65.70% De xīn zhíyè rénqún xīwàng “chéngwéi hángyè dǐngjiān, jìxù zài zhè yì háng zuòchéng zīshēn”.",
  "ex_vn": "65,70% người làm nghề mới mong “trở thành người giỏi nhất ngành, tiếp tục làm nghề này đến mức thâm niên”."
 },
 {
  "zh": "转行",
  "py": "zhuǎnháng",
  "pos": "Động từ",
  "vn": "chuyển ngành, đổi nghề",
  "hv": "chuyển hàng",
  "em": "🔄",
  "explain": [
   "Sách giải thích: đổi ngành nghề (改换行业). Chú ý 行 đọc háng (ngành), như 行业, 银行, 同行, 这一行 — không đọc xíng.",
   "Là động từ ly hợp nhẹ: 转了行, 转过两次行; mẫu thường gặp: 转行 + 做 / 当 + nghề mới (转行做设计). Tiếng Việt: “chuyển ngành”, “đổi nghề”, “bẻ lái sự nghiệp”."
  ],
  "usage": "转行 + 做 / 当 + nghề; 中途转行; 考虑转行; 从 A 转行到 B. (từ mở rộng *)",
  "collo": [
   "转行做",
   "中途转行",
   "考虑转行",
   "转行成功"
  ],
  "exList": [
   {
    "zh": "相比传统就业市场的人群，面对未来发展，打算转行的仅占比1.13%。",
    "vn": "So với nhóm người trên thị trường việc làm truyền thống, khi nghĩ đến tương lai, số người định chuyển ngành chỉ chiếm 1,13%.",
    "py": "Xiāngbǐ chuántǒng jiùyè shìchǎng de rénqún, miànduì wèilái fāzhǎn, dǎsuàn zhuǎnháng de jǐn zhànbǐ 1.13%."
   },
   {
    "zh": "他当了十年老师，去年转行做了程序员。",
    "vn": "Anh ấy làm giáo viên mười năm, năm ngoái chuyển sang làm lập trình viên.",
    "py": "Tā dāng le shí nián lǎoshī, qùnián zhuǎnháng zuò le chéngxù yuán."
   },
   {
    "zh": "三十岁转行晚不晚？关键看你有没有决心。",
    "vn": "Ba mươi tuổi đổi nghề có muộn không? Mấu chốt là bạn có quyết tâm hay không.",
    "py": "Sānshí suì zhuǎnháng wǎn bu wǎn? Guānjiàn kàn nǐ yǒu méiyǒu juéxīn."
   }
  ],
  "colloFull": [
   {
    "zh": "转行做设计",
    "vn": "chuyển sang làm thiết kế",
    "py": "Zhuǎnháng zuò shèjì"
   },
   {
    "zh": "中途转行",
    "vn": "chuyển ngành giữa chừng",
    "py": "Zhōngtú zhuǎnháng"
   },
   {
    "zh": "考虑转行",
    "vn": "tính chuyện đổi nghề",
    "py": "Kǎolǜ zhuǎnháng"
   },
   {
    "zh": "转行成功",
    "vn": "đổi nghề thành công",
    "py": "Zhuǎnháng chénggōng"
   }
  ],
  "patterns": [
   {
    "s": "从 A + 转行 + 做 B",
    "m": "Từ ngành A chuyển sang làm B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cô ấy rời ngành ngân hàng, chuyển sang làm thiết kế.",
    "answer": "她从银行业转行做了设计。",
    "note": "从……转行做…….",
    "pair": "转行",
    "answerPy": "Tā cóng yín hángyè zhuǎnháng zuò le shèjì."
   },
   {
    "promptLang": "vi",
    "prompt": "Đổi nghề giữa chừng không đáng sợ, đáng sợ là cứ do dự mãi.",
    "answer": "中途转行并不可怕，可怕的是一直犹豫不决。",
    "note": "Ôn 可 + Adj + 的是 (顶石 Bài 9).",
    "pair": "可怕的是 · 转行",
    "answerPy": "Zhōngtú zhuǎnháng bìng bù kěpà, kěpà de shì yìzhí yóuyù bù jué."
   }
  ],
  "n": 42,
  "lesson": 1,
  "ex_zh": "相比传统就业市场的人群，面对未来发展，打算转行的仅占比1.13%。",
  "ex_py": "Xiāngbǐ chuántǒng jiùyè shìchǎng de rénqún, miànduì wèilái fāzhǎn, dǎsuàn zhuǎnháng de jǐn zhànbǐ 1.13%.",
  "ex_vn": "So với nhóm người trên thị trường việc làm truyền thống, khi nghĩ đến tương lai, số người định chuyển ngành chỉ chiếm 1,13%."
 },
 {
  "zh": "导向",
  "py": "dǎoxiàng",
  "pos": "Danh từ",
  "vn": "định hướng, phương hướng dẫn dắt",
  "hv": "đạo hướng",
  "em": "🧭",
  "explain": [
   "Sách giải thích: phương hướng dẫn dắt (引导的方向); sách nêu khung 以……为导向. Điểm ngữ pháp 9: 以……为导向 / 目标 / 基础 / 中心.",
   "以兴趣为导向 = lấy sở thích làm kim chỉ nam. Cụm cố định: 市场导向 (định hướng thị trường), 舆论导向 (định hướng dư luận), 价值导向. Tiếng Việt: “định hướng”, “lấy … làm kim chỉ nam”."
  ],
  "usage": "以 + N + 为导向; 市场 / 舆论 / 价值 + 导向; 起 / 发挥 + 导向作用.",
  "collo": [
   "以……为导向",
   "市场导向",
   "舆论导向",
   "导向作用"
  ],
  "exList": [
   {
    "zh": "越来越多的年轻人以兴趣为导向，坚持自我。",
    "vn": "Ngày càng nhiều bạn trẻ lấy sở thích làm định hướng, kiên định là chính mình.",
    "py": "Yuèláiyuè duō de niánqīngrén yǐ xìngqù wéi dǎoxiàng, jiānchí zìwǒ."
   },
   {
    "zh": "这家企业坚持以市场需求为导向开发新产品。",
    "vn": "Doanh nghiệp này luôn lấy nhu cầu thị trường làm định hướng để phát triển sản phẩm mới.",
    "py": "Zhè jiā qǐyè jiānchí yǐ shìchǎng xūqiú wéi dǎoxiàng kāifā xīn chǎnpǐn."
   },
   {
    "zh": "媒体应该发挥正确的舆论导向作用。",
    "vn": "Truyền thông nên phát huy vai trò định hướng dư luận đúng đắn.",
    "py": "Méitǐ yīnggāi fāhuī zhèngquè de yúlùn dǎoxiàng zuòyòng."
   }
  ],
  "colloFull": [
   {
    "zh": "以兴趣为导向",
    "vn": "lấy sở thích làm định hướng",
    "py": "Yǐ xìngqù wéi dǎoxiàng"
   },
   {
    "zh": "市场导向",
    "vn": "định hướng thị trường",
    "py": "Shìchǎng dǎoxiàng"
   },
   {
    "zh": "舆论导向",
    "vn": "định hướng dư luận",
    "py": "Yúlùn dǎoxiàng"
   },
   {
    "zh": "发挥导向作用",
    "vn": "phát huy vai trò định hướng",
    "py": "Fāhuī dǎoxiàng zuòyòng"
   }
  ],
  "patterns": [
   {
    "s": "以 + N + 为导向",
    "m": "Lấy N làm định hướng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Giáo dục không nên chỉ lấy điểm thi làm định hướng.",
    "answer": "教育不应该只以考试成绩为导向。",
    "note": "以……为导向.",
    "pair": "以……为导向",
    "answerPy": "Jiàoyù bú yīnggāi zhǐ yǐ kǎoshì chéngjì wéi dǎoxiàng."
   },
   {
    "promptLang": "vi",
    "prompt": "Doanh nghiệp chỉ lấy lợi nhuận làm định hướng, rốt cuộc sẽ mất lòng tin của khách hàng.",
    "answer": "只以利润为导向的企业，终究会失去顾客的信任。",
    "note": "Ôn 终究 (顶石 Bài 8).",
    "pair": "终究 · 导向",
    "answerPy": "Zhǐ yǐ lìrùn wéi dǎoxiàng de qǐyè, zhōngjiū huì shīqù gùkè de xìnrèn."
   }
  ],
  "n": 43,
  "lesson": 1,
  "ex_zh": "越来越多的年轻人以兴趣为导向，坚持自我。",
  "ex_py": "Yuèláiyuè duō de niánqīngrén yǐ xìngqù wéi dǎoxiàng, jiānchí zìwǒ.",
  "ex_vn": "Ngày càng nhiều bạn trẻ lấy sở thích làm định hướng, kiên định là chính mình."
 },
 {
  "zh": "颠覆",
  "py": "diānfù",
  "pos": "Động từ",
  "vn": "lật đổ, đảo lộn; phá vỡ (cái truyền thống)",
  "hv": "điên phúc",
  "em": "🙃",
  "explain": [
   "Sách giải thích: vật bị lật ngược, đổ nhào; khác với truyền thống (物体颠倒，倒翻。和传统不同).",
   "Nghĩa bóng phổ biến hiện nay: phá vỡ, làm đảo lộn cách nghĩ / mô hình cũ: 颠覆传统, 颠覆认知 (đảo lộn nhận thức), 颠覆性创新 (đổi mới mang tính đột phá). Trong văn chính trị 颠覆 còn nghĩa “lật đổ” (chính quyền) — sắc thái rất nặng, cần chú ý ngữ cảnh. Đây là đáp án câu 3 của 趁热打铁 二."
  ],
  "usage": "颠覆 + 传统 / 认知 / 模式 / 印象; 彻底颠覆; 颠覆性 + N.",
  "collo": [
   "颠覆传统",
   "颠覆认知",
   "彻底颠覆",
   "颠覆性创新"
  ],
  "exList": [
   {
    "zh": "越来越多的年轻人以兴趣为导向，坚持自我，“初生牛犊不怕虎”，甚至颠覆职业性别传统，成为新兴职业的主力。",
    "vn": "Ngày càng nhiều bạn trẻ lấy sở thích làm định hướng, kiên định là mình, “nghé con không sợ hổ”, thậm chí phá vỡ quan niệm truyền thống về giới tính trong nghề nghiệp, trở thành lực lượng chính của các nghề mới.",
    "py": "Yuèláiyuè duō de niánqīngrén yǐ xìngqù wéi dǎoxiàng, jiānchí zìwǒ, “chūshēng niúdú bú pà hǔ”, shènzhì diānfù zhíyè xìngbié chuántǒng, chéngwéi xīnxīng zhíyè de zhǔlì."
   },
   {
    "zh": "智能手机的出现颠覆了人们的生活方式。",
    "vn": "Sự ra đời của điện thoại thông minh đã đảo lộn cách sống của con người.",
    "py": "Zhìnéng shǒujī de chūxiàn diānfù le rénmen de shēnghuó fāngshì."
   },
   {
    "zh": "这部电影颠覆了观众对超级英雄的传统印象。",
    "vn": "Bộ phim này phá vỡ ấn tượng truyền thống của khán giả về siêu anh hùng.",
    "py": "Zhè bù diànyǐng diānfù le guānzhòng duì chāojí yīngxióng de chuántǒng yìnxiàng."
   }
  ],
  "colloFull": [
   {
    "zh": "颠覆传统",
    "vn": "phá vỡ truyền thống",
    "py": "Diānfù chuántǒng"
   },
   {
    "zh": "颠覆认知",
    "vn": "đảo lộn nhận thức",
    "py": "Diānfù rènzhī"
   },
   {
    "zh": "彻底颠覆",
    "vn": "lật ngược hoàn toàn",
    "py": "Chèdǐ diānfù"
   },
   {
    "zh": "颠覆性创新",
    "vn": "đổi mới mang tính đột phá",
    "py": "Diānfù xìng chuàngxīn"
   }
  ],
  "patterns": [
   {
    "s": "A + 颠覆了 + B",
    "m": "A làm đảo lộn / phá vỡ B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thương mại điện tử đã làm đảo lộn hoàn toàn mô hình bán lẻ truyền thống.",
    "answer": "电子商务彻底颠覆了传统的零售模式。",
    "note": "彻底颠覆.",
    "pair": "颠覆",
    "answerPy": "Diànzǐ shāngwù chèdǐ diānfù le chuántǒng de líng shòu móshì."
   },
   {
    "promptLang": "vi",
    "prompt": "Nam điều dưỡng đã phá vỡ quan niệm cũ, nhưng vẫn có người dán cho họ cái nhãn “không giống đàn ông”.",
    "answer": "男护士颠覆了传统观念，但仍有人给他们贴上“不像男人”的标签。",
    "note": "Ôn 给……贴上……的标签 (顶石 Bài 9).",
    "pair": "贴标签 · 颠覆",
    "answerPy": "Nán hùshi diānfù le chuántǒng guānniàn, dàn réng yǒurén gěi tāmen tiēshàng “bú xiàng nánrén” de biāoqiān."
   }
  ],
  "n": 44,
  "lesson": 1,
  "ex_zh": "越来越多的年轻人以兴趣为导向，坚持自我，“初生牛犊不怕虎”，甚至颠覆职业性别传统，成为新兴职业的主力。",
  "ex_py": "Yuèláiyuè duō de niánqīngrén yǐ xìngqù wéi dǎoxiàng, jiānchí zìwǒ, “chūshēng niúdú bú pà hǔ”, shènzhì diānfù zhíyè xìngbié chuántǒng, chéngwéi xīnxīng zhíyè de zhǔlì.",
  "ex_vn": "Ngày càng nhiều bạn trẻ lấy sở thích làm định hướng, kiên định là mình, “nghé con không sợ hổ”, thậm chí phá vỡ quan niệm truyền thống về giới tính trong nghề nghiệp, trở thành lực lượng chính của các nghề mới."
 },
 {
  "zh": "主力",
  "py": "zhǔlì",
  "pos": "Danh từ",
  "vn": "lực lượng chính, chủ lực, trụ cột",
  "hv": "chủ lực",
  "em": "💪",
  "explain": [
   "Sách giải thích: lực lượng chủ yếu (主要力量).",
   "Dùng cho người hoặc nhóm: 消费主力 (lực lượng tiêu dùng chính), 主力队员 (cầu thủ trụ cột), 主力军 (đạo quân chủ lực, nghĩa bóng: lực lượng nòng cốt). Đây là đáp án câu 5 của 趁热打铁 二 — khác 主角 (nhân vật chính trong phim, truyện), 主张 (chủ trương), 主导 (chủ đạo)."
  ],
  "usage": "成为 + ……的主力; 主力 + 队员 / 军; 消费 / 市场 + 主力.",
  "collo": [
   "主力军",
   "主力队员",
   "消费主力",
   "成为主力"
  ],
  "exList": [
   {
    "zh": "成为新兴职业的主力。",
    "vn": "trở thành lực lượng chính của các nghề mới nổi.",
    "py": "Chéngwéi xīnxīng zhíyè de zhǔlì."
   },
   {
    "zh": "年轻人已经成为网购消费的主力。",
    "vn": "Người trẻ đã trở thành lực lượng chính trong tiêu dùng trực tuyến.",
    "py": "Niánqīngrén yǐjīng chéngwéi wǎnggòu xiāofèi de zhǔlì."
   },
   {
    "zh": "这场比赛我们队的两名主力都受伤了，只能派替补上场。",
    "vn": "Trận này hai trụ cột của đội ta đều bị thương, đành phải cho dự bị vào sân.",
    "py": "Zhè chǎng bǐsài wǒmen duì de liǎng míng zhǔlì dōu shòushāng le, zhǐnéng pài tì bǔ shàngchǎng."
   }
  ],
  "colloFull": [
   {
    "zh": "主力军",
    "vn": "lực lượng nòng cốt",
    "py": "Zhǔlìjūn"
   },
   {
    "zh": "主力队员",
    "vn": "cầu thủ trụ cột",
    "py": "Zhǔlì duìyuán"
   },
   {
    "zh": "消费主力",
    "vn": "lực lượng tiêu dùng chính",
    "py": "Xiāofèi zhǔlì"
   },
   {
    "zh": "成为主力",
    "vn": "trở thành chủ lực",
    "py": "Chéngwéi zhǔlì"
   }
  ],
  "patterns": [
   {
    "s": "成为 + N + 的主力",
    "m": "Trở thành lực lượng chính của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Phụ nữ đang trở thành lực lượng chính của thị trường tiêu dùng.",
    "answer": "女性正在成为消费市场的主力。",
    "note": "成为……的主力.",
    "pair": "主力",
    "answerPy": "Nǚxìng zhèngzài chéngwéi xiāofèi shìchǎng de zhǔlì."
   },
   {
    "promptLang": "vi",
    "prompt": "Đội ta sở dĩ thua là vì mấy trụ cột đều bị chấn thương.",
    "answer": "我们队之所以输了，是因为几名主力都受了伤。",
    "note": "Ôn 之所以……，是因为…… (顶石 Bài 14).",
    "pair": "之所以 · 主力",
    "answerPy": "Wǒmen duì zhīsuǒyǐ shū le, shì yīnwèi jǐ míng zhǔlì dōu shòu le shāng."
   }
  ],
  "n": 45,
  "lesson": 1,
  "ex_zh": "成为新兴职业的主力。",
  "ex_py": "Chéngwéi xīnxīng zhíyè de zhǔlì.",
  "ex_vn": "trở thành lực lượng chính của các nghề mới nổi."
 },
 {
  "zh": "产业链",
  "py": "chǎnyèliàn",
  "pos": "Danh từ",
  "vn": "chuỗi sản xuất, chuỗi giá trị ngành",
  "hv": "sản nghiệp liên",
  "em": "⛓️",
  "explain": [
   "Sách giải thích: chuỗi hoàn chỉnh gồm các bộ phận tham gia sản xuất (从事生产的各部门的完整链条). 产业 = ngành công nghiệp, 链 = chuỗi, xích.",
   "Cụm hay gặp: 产业链上下游 (thượng nguồn – hạ nguồn của chuỗi), 完整的产业链, 延长产业链 (kéo dài chuỗi giá trị), 供应链 (chuỗi cung ứng — gần nghĩa). Trong bài: 数字经济产业链 = chuỗi giá trị của kinh tế số."
  ],
  "usage": "完整的 / 全球 + 产业链; 产业链 + 上下游 / 结构; 延长 / 打造 + 产业链. (từ mở rộng *)",
  "collo": [
   "产业链上下游",
   "完整的产业链",
   "延长产业链",
   "产业链结构"
  ],
  "exList": [
   {
    "zh": "随着数字经济产业链结构的深刻变化，经济规模逐年走高。",
    "vn": "Cùng với sự thay đổi sâu sắc trong cơ cấu chuỗi giá trị của kinh tế số, quy mô kinh tế tăng lên qua từng năm.",
    "py": "Suízhe shùzì jīngjì chǎnyèliàn jiégòu de shēnkè biànhuà, jīngjì guīmó zhúnián zǒugāo."
   },
   {
    "zh": "一部手机的生产涉及很长的产业链，从芯片到屏幕往往来自不同国家。",
    "vn": "Sản xuất một chiếc điện thoại liên quan tới một chuỗi rất dài, từ chip đến màn hình thường đến từ nhiều nước khác nhau.",
    "py": "Yí bù shǒujī de shēngchǎn shèjí hěn cháng de chǎnyèliàn, cóng xīnpiàn dào píngmù wǎngwǎng láizì bùtóng guójiā."
   },
   {
    "zh": "当地政府希望把茶叶种植、加工和旅游连成一条完整的产业链。",
    "vn": "Chính quyền địa phương mong nối trồng chè, chế biến và du lịch thành một chuỗi giá trị hoàn chỉnh.",
    "py": "Dāngdì zhèngfǔ xīwàng bǎ cháyè zhòngzhí, jiāgōng hé lǚyóu lián chéng yì tiáo wánzhěng de chǎnyèliàn."
   }
  ],
  "colloFull": [
   {
    "zh": "产业链上下游",
    "vn": "thượng – hạ nguồn của chuỗi",
    "py": "Chǎnyèliàn shàng-xiàyóu"
   },
   {
    "zh": "完整的产业链",
    "vn": "chuỗi sản xuất hoàn chỉnh",
    "py": "Wánzhěng de chǎnyèliàn"
   },
   {
    "zh": "延长产业链",
    "vn": "kéo dài chuỗi giá trị",
    "py": "Yáncháng chǎnyèliàn"
   },
   {
    "zh": "全球产业链",
    "vn": "chuỗi sản xuất toàn cầu",
    "py": "Quánqiú chǎnyèliàn"
   }
  ],
  "patterns": [
   {
    "s": "把 A、B、C + 连成 + 一条产业链",
    "m": "Nối các khâu thành một chuỗi"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Không ít nước Đông Nam Á, trong đó có Việt Nam, đang tham gia sâu hơn vào chuỗi sản xuất điện tử toàn cầu.",
    "answer": "包括越南在内的不少东南亚国家，正在更深地融入全球电子产业链。",
    "note": "包括……在内; 融入 = hoà nhập vào.",
    "pair": "全球产业链",
    "answerPy": "Bāokuò Yuènán zài nèi de bùshǎo Dōngnányà guójiā, zhèngzài gèng shēn de róngrù quánqiú diànzǐ chǎnyèliàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Các khâu trong chuỗi sản xuất móc nối chặt chẽ với nhau, một khâu trục trặc là các khâu khác đều bị ảnh hưởng.",
    "answer": "产业链上的各个环节一环扣一环，一个出了问题，其他都会受影响。",
    "note": "Ôn 一环扣一环 (顶石 Bài 8).",
    "pair": "一环扣一环 · 产业链",
    "answerPy": "Chǎnyèliàn shàng de gège huánjié yì huán kòu yì huán, yí ge chū le wèntí, qítā dōu huì shòu yǐngxiǎng."
   }
  ],
  "n": 46,
  "lesson": 1,
  "ex_zh": "随着数字经济产业链结构的深刻变化，经济规模逐年走高。",
  "ex_py": "Suízhe shùzì jīngjì chǎnyèliàn jiégòu de shēnkè biànhuà, jīngjì guīmó zhúnián zǒugāo.",
  "ex_vn": "Cùng với sự thay đổi sâu sắc trong cơ cấu chuỗi giá trị của kinh tế số, quy mô kinh tế tăng lên qua từng năm."
 },
 {
  "zh": "逐年",
  "py": "zhúnián",
  "pos": "Phó từ",
  "vn": "qua từng năm, năm này qua năm khác",
  "hv": "trục niên",
  "em": "📅",
  "explain": [
   "Sách giải thích: từng năm một (一年一年地). 逐 = lần lượt từng cái.",
   "Đứng trước động từ chỉ biến đổi: 逐年增加 / 减少 / 提高 / 下降 / 走高. Cùng khuôn: 逐步 (từng bước), 逐渐 (dần dần), 逐一 (từng cái một), 逐日 / 逐月. Văn viết, hay gặp trong báo cáo số liệu."
  ],
  "usage": "逐年 + 增加 / 减少 / 上升 / 下降 / 提高 / 走高.",
  "collo": [
   "逐年增加",
   "逐年下降",
   "逐年提高",
   "逐年走高"
  ],
  "exList": [
   {
    "zh": "随着数字经济产业链结构的深刻变化，经济规模逐年走高，质量更好，组织更优，增长动力更为多元。",
    "vn": "Cùng với sự thay đổi sâu sắc của cơ cấu chuỗi giá trị kinh tế số, quy mô kinh tế tăng qua từng năm, chất lượng tốt hơn, tổ chức ưu việt hơn, động lực tăng trưởng đa dạng hơn.",
    "py": "Suízhe shùzì jīngjì chǎnyèliàn jiégòu de shēnkè biànhuà, jīngjì guīmó zhúnián zǒugāo, zhìliàng gèng hǎo, zǔzhī gèng yōu, zēngzhǎng dònglì gèngwéi duōyuán."
   },
   {
    "zh": "这座城市的空气质量逐年改善。",
    "vn": "Chất lượng không khí của thành phố này được cải thiện qua từng năm.",
    "py": "Zhè zuò chéngshì de kōngqì zhìliàng zhúnián gǎishàn."
   },
   {
    "zh": "报考公务员的人数逐年增加。",
    "vn": "Số người đăng ký thi công chức tăng lên mỗi năm.",
    "py": "Bàokǎo gōngwùyuán de rénshù zhúnián zēngjiā."
   }
  ],
  "colloFull": [
   {
    "zh": "逐年增加",
    "vn": "tăng qua từng năm",
    "py": "Zhúnián zēngjiā"
   },
   {
    "zh": "逐年下降",
    "vn": "giảm qua từng năm",
    "py": "Zhúnián xiàjiàng"
   },
   {
    "zh": "逐年提高",
    "vn": "nâng lên mỗi năm",
    "py": "Zhúnián tígāo"
   },
   {
    "zh": "逐年走高",
    "vn": "đi lên năm này qua năm khác",
    "py": "Zhúnián zǒugāo"
   }
  ],
  "patterns": [
   {
    "s": "N + 逐年 + V(biến đổi)",
    "m": "Thay đổi theo từng năm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Số người cao tuổi sống một mình tăng lên qua từng năm.",
    "answer": "独居老人的数量逐年增加。",
    "note": "逐年增加.",
    "pair": "逐年",
    "answerPy": "Dújū lǎorén de shùliàng zhúnián zēngjiā."
   },
   {
    "promptLang": "vi",
    "prompt": "Vì tỉ lệ sinh giảm qua từng năm, chính phủ đã ban hành nhiều chính sách khuyến khích sinh con.",
    "answer": "鉴于出生率逐年下降，政府出台了多项鼓励生育的政策。",
    "note": "Ôn 鉴于 (顶石 Bài 5).",
    "pair": "鉴于 · 逐年",
    "answerPy": "Jiànyú chūshēng lǜ zhúnián xiàjiàng, zhèngfǔ chūtái le duō xiàng gǔlì shēng yù de zhèngcè."
   }
  ],
  "n": 47,
  "lesson": 1,
  "ex_zh": "随着数字经济产业链结构的深刻变化，经济规模逐年走高，质量更好，组织更优，增长动力更为多元。",
  "ex_py": "Suízhe shùzì jīngjì chǎnyèliàn jiégòu de shēnkè biànhuà, jīngjì guīmó zhúnián zǒugāo, zhìliàng gèng hǎo, zǔzhī gèng yōu, zēngzhǎng dònglì gèngwéi duōyuán.",
  "ex_vn": "Cùng với sự thay đổi sâu sắc của cơ cấu chuỗi giá trị kinh tế số, quy mô kinh tế tăng qua từng năm, chất lượng tốt hơn, tổ chức ưu việt hơn, động lực tăng trưởng đa dạng hơn."
 },
 {
  "zh": "走高",
  "py": "zǒugāo",
  "pos": "Động từ",
  "vn": "(giá cả, chỉ số…) đi lên, tăng lên",
  "hv": "tẩu cao",
  "em": "📈",
  "explain": [
   "Sách giải thích: (giá cả…) đi lên ((价格等)往上升). Sách nêu khuôn 走～: 走高 (đi lên), 走低 (đi xuống), 走红 (nổi tiếng). Ví dụ của sách: 三季度……国内物价涨幅持续走低 (quý ba … mức tăng giá trong nước liên tục chững xuống); 张学友……在香港歌坛一夜走红 (Trương Học Hữu … nổi tiếng chỉ sau một đêm trong làng nhạc Hồng Kông).",
   "走 ở đây là “diễn biến theo hướng” — giống tiếng Việt “giá đang đi lên / đi xuống”. Phó từ hay đi kèm: 持续 (liên tục), 一路 (một mạch), 逐年. Văn báo chí kinh tế, chứng khoán. 走红 dùng cho người, tác phẩm: 一夜走红 = nổi như cồn sau một đêm."
  ],
  "usage": "持续 / 一路 / 逐年 + 走高 / 走低; (一夜) + 走红. (từ mở rộng *)",
  "collo": [
   "持续走高",
   "一路走高",
   "走低",
   "走红"
  ],
  "exList": [
   {
    "zh": "经济规模逐年走高。",
    "vn": "Quy mô kinh tế đi lên qua từng năm.",
    "py": "Jīngjì guīmó zhúnián zǒugāo."
   },
   {
    "zh": "受原油价格影响，近期国内油价持续走高。",
    "vn": "Do ảnh hưởng của giá dầu thô, gần đây giá xăng dầu trong nước liên tục đi lên.",
    "py": "Shòu yuán yóu jiàgé yǐngxiǎng, jìnqī guónèi yóujià chíxù zǒugāo."
   },
   {
    "zh": "年底消费需求旺盛，猪肉价格一路走高。",
    "vn": "Cuối năm nhu cầu tiêu dùng lớn, giá thịt lợn tăng một mạch.",
    "py": "Niándǐ xiāofèi xūqiú wàngshèng, zhūròu jiàgé yílù zǒugāo."
   }
  ],
  "colloFull": [
   {
    "zh": "价格走高",
    "vn": "giá đi lên",
    "py": "Jiàgé zǒugāo"
   },
   {
    "zh": "持续走低",
    "vn": "liên tục đi xuống",
    "py": "Chíxù zǒudī"
   },
   {
    "zh": "一夜走红",
    "vn": "nổi như cồn sau một đêm",
    "py": "Yí yè zǒuhóng"
   },
   {
    "zh": "一路走高",
    "vn": "tăng một mạch",
    "py": "Yílù zǒugāo"
   }
  ],
  "patterns": [
   {
    "s": "N + 持续 / 一路 + 走高 / 走低",
    "m": "Chỉ số tăng / giảm liên tục"
   },
   {
    "s": "人 / 作品 + 走红",
    "m": "Người, tác phẩm nổi tiếng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sau khi công ty công bố kết quả kinh doanh, giá cổ phiếu tăng một mạch.",
    "answer": "公司公布业绩之后，股价一路走高。",
    "note": "一路走高.",
    "pair": "一路走高",
    "answerPy": "Gōngsī gōngbù yèjì zhīhòu, gǔ jià yílù zǒugāo."
   },
   {
    "promptLang": "vi",
    "prompt": "Cô ca sĩ này nổi như cồn chỉ sau một đêm nhờ một đoạn video ngắn.",
    "answer": "这位歌手凭一段短视频一夜走红。",
    "note": "Cùng khuôn 走～ của sách: 走红.",
    "pair": "一夜走红",
    "answerPy": "Zhè wèi gēshǒu píng yí duàn duǎnshìpín yí yè zǒuhóng."
   }
  ],
  "n": 48,
  "lesson": 1,
  "ex_zh": "经济规模逐年走高。",
  "ex_py": "Jīngjì guīmó zhúnián zǒugāo.",
  "ex_vn": "Quy mô kinh tế đi lên qua từng năm."
 },
 {
  "zh": "土壤",
  "py": "tǔrǎng",
  "pos": "Danh từ",
  "vn": "đất (trồng trọt); mảnh đất, môi trường (nghĩa bóng)",
  "hv": "thổ nhưỡng",
  "em": "🌍",
  "explain": [
   "Sách giải thích: ví môi trường thích hợp cho sự vật sinh tồn, phát triển (比喻适于事物生存发展的环境). Nghĩa gốc: đất trồng.",
   "Nghĩa bóng có thể tích cực (创新的土壤 — mảnh đất cho sáng tạo) hoặc tiêu cực (腐败滋生的土壤 — mảnh đất nảy sinh tham nhũng). Trong bài: 互联网领域必将成为催生新职业的土壤. Tiếng Việt cũng nói “mảnh đất màu mỡ”, “mảnh đất cho … nảy mầm”."
  ],
  "usage": "肥沃的 + 土壤; ……的土壤 (成长 / 创新 / 滋生); 成为 + ……的土壤.",
  "collo": [
   "肥沃的土壤",
   "成长的土壤",
   "创新的土壤",
   "铲除……的土壤"
  ],
  "exList": [
   {
    "zh": "互联网领域必将成为催生新职业的土壤。",
    "vn": "Lĩnh vực Internet chắc chắn sẽ trở thành mảnh đất sinh ra những nghề mới.",
    "py": "Hùliánwǎng lǐngyù bìjiāng chéngwéi cuīshēng xīn zhíyè de tǔrǎng."
   },
   {
    "zh": "这片土壤含盐量太高，种什么都长不好。",
    "vn": "Đất ở đây độ mặn quá cao, trồng gì cũng không lên nổi.",
    "py": "Zhè piàn tǔrǎng hányánliàng tài gāo, zhòng shénme dōu zhǎng bu hǎo."
   },
   {
    "zh": "铲除腐败滋生的土壤，需要完善制度。",
    "vn": "Muốn diệt tận gốc mảnh đất nảy sinh tham nhũng thì cần hoàn thiện thể chế.",
    "py": "Chǎnchú fǔbài zīshēng de tǔrǎng, xūyào wánshàn zhìdù."
   }
  ],
  "colloFull": [
   {
    "zh": "肥沃的土壤",
    "vn": "đất màu mỡ",
    "py": "Féiwò de tǔrǎng"
   },
   {
    "zh": "成长的土壤",
    "vn": "mảnh đất để lớn lên",
    "py": "Chéngzhǎng de tǔrǎng"
   },
   {
    "zh": "创新的土壤",
    "vn": "mảnh đất cho sáng tạo",
    "py": "Chuàngxīn de tǔrǎng"
   },
   {
    "zh": "滋生……的土壤",
    "vn": "mảnh đất nảy sinh …",
    "py": "Zīshēng…… de tǔrǎng"
   }
  ],
  "patterns": [
   {
    "s": "成为 + 催生 / 孕育 + ……的土壤",
    "m": "Trở thành mảnh đất sinh ra …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Môi trường cởi mở, bao dung là mảnh đất tốt nhất cho sáng tạo.",
    "answer": "开放包容的环境是创新最好的土壤。",
    "note": "……是……的土壤.",
    "pair": "创新的土壤",
    "answerPy": "Kāifàng bāoróng de huánjìng shì chuàngxīn zuìhǎo de tǔrǎng."
   },
   {
    "promptLang": "vi",
    "prompt": "Nghề mới cần mảnh đất thích hợp mới lớn mạnh được; nói cách khác, môi trường chính sách rất quan trọng.",
    "answer": "新职业需要合适的土壤才能发展壮大，也就是说，政策环境非常重要。",
    "note": "Ôn 也就是说 (顶石 Bài 7, 11).",
    "pair": "也就是说 · 土壤",
    "answerPy": "Xīn zhíyè xūyào héshì de tǔrǎng cáinéng fāzhǎn zhuàngdà, yě jiùshì shuō, zhèngcè huánjìng fēicháng zhòngyào."
   }
  ],
  "n": 49,
  "lesson": 1,
  "ex_zh": "互联网领域必将成为催生新职业的土壤。",
  "ex_py": "Hùliánwǎng lǐngyù bìjiāng chéngwéi cuīshēng xīn zhíyè de tǔrǎng.",
  "ex_vn": "Lĩnh vực Internet chắc chắn sẽ trở thành mảnh đất sinh ra những nghề mới."
 }
];

// ══════════════════════════════════════════
// BÀI KHOÁ — bài báo (tin – phân tích), mỗi đoạn / câu một dòng sp:0; hai tiêu đề đoạn là dòng riêng. Sách in thừa một dấu “ trước 这样的私人定制服务 — đã bỏ
// ══════════════════════════════════════════
var dialogData = [
 {
  "scene": "课文2 · 谁能站在新职业风口？ · Nguồn: 张岩, 中国报道网 (2018年12月19日《新职业兴起，你准备好了吗？》)",
  "preQuiz": [
   {
    "q": "2018年11月3日，IG战队取得了什么成绩？",
    "opts": [
     "获得英雄联盟全球总决赛世界冠军",
     "第一次参加世界比赛",
     "在国内比赛中得了第二名"
    ],
    "ans": 0
   },
   {
    "q": "IG夺冠以后，媒体争相报道的热点是什么？",
    "opts": [
     "直播带货",
     "旅游攻略",
     "电竞职业选手"
    ],
    "ans": 2
   },
   {
    "q": "文章认为，近年来新职业大量出现的主要原因是什么？",
    "opts": [
     "因为政府要求年轻人创业",
     "得益于互联网飞速发展，消费需求日益多元化、专业化",
     "因为传统工作的工资太低"
    ],
    "ans": 1
   },
   {
    "q": "一场带货直播背后有哪些专业人士？",
    "opts": [
     "灯光师、试吃官、经纪人、客服、海外买手",
     "医生、律师、教师",
     "司机、厨师、保安"
    ],
    "ans": 0
   },
   {
    "q": "作者怎么看所谓的“新”职业？",
    "opts": [
     "是完全凭空出现的",
     "只是一时的流行，很快会消失",
     "只是把人们的各种诉求细分出来的结果"
    ],
    "ans": 2
   },
   {
    "q": "韩小清在网上卖什么？",
    "opts": [
     "二手衣服",
     "从路线规划到酒店预订的旅游攻略",
     "四川特产"
    ],
    "ans": 1
   },
   {
    "q": "用老眼光来看，新职业有什么问题？",
    "opts": [
     "不是“铁饭碗”，收入中低，随时可能失业",
     "工作时间太长",
     "需要很高的学历"
    ],
    "ans": 0
   },
   {
    "q": "根据《报告》，新职业人群的收入现在怎么样？",
    "opts": [
     "比普通白领低很多",
     "和以前一样，没有变化",
     "稳步上涨，已经赶超普通白领"
    ],
    "ans": 2
   },
   {
    "q": "对很多选择新职业的年轻人来说，哪一道难关必须要过？",
    "opts": [
     "通过国家考试",
     "得到父母的理解",
     "找到投资人"
    ],
    "ans": 1
   },
   {
    "q": "刘轩的家人希望他做什么？",
    "opts": [
     "考公务员和事业单位",
     "继续做短视频",
     "去私企当经理"
    ],
    "ans": 0
   },
   {
    "q": "“95后”选择创业的人群中，多少人会选择新兴互联网创业项目？",
    "opts": [
     "65.70%",
     "1.13%",
     "46%"
    ],
    "ans": 2
   },
   {
    "q": "《报告》显示，打算转行的新职业人群占比多少？",
    "opts": [
     "大约一半",
     "仅1.13%",
     "46%"
    ],
    "ans": 1
   },
   {
    "q": "作者认为未来哪个领域必将成为催生新职业的土壤？",
    "opts": [
     "互联网领域",
     "制造业",
     "农业"
    ],
    "ans": 0
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "11月3日，来自中国的IG战队站在舞台中央，共同举起2018英雄联盟全球总决赛的世界冠军奖杯。",
    "vn": "Ngày 3 tháng 11, đội IG đến từ Trung Quốc đứng giữa sân khấu, cùng nhau giơ cao chiếc cúp vô địch thế giới của Chung kết toàn cầu Liên Minh Huyền Thoại 2018.",
    "py": "11 yuè 3 rì, láizì Zhōngguó de IG zhànduì zhàn zài wǔtái zhōngyāng, gòngtóng jǔqǐ 2018 Yīngxióng Liánméng quánqiú zǒngjuésài de shìjiè guànjūn jiǎngbēi."
   },
   {
    "sp": 0,
    "zh": "一时间，电竞职业选手也成为了媒体争相报道的热点——打游戏原来也是职业！",
    "vn": "Chỉ trong chốc lát, tuyển thủ thể thao điện tử chuyên nghiệp cũng trở thành tâm điểm mà báo chí đua nhau đưa tin — hoá ra chơi game cũng là một nghề!",
    "py": "Yìshíjiān, diànjìng zhíyè xuǎnshǒu yě chéngwéi le méitǐ zhēngxiāng bàodào de rèdiǎn — dǎ yóuxì yuánlái yě shì zhíyè!"
   },
   {
    "sp": 0,
    "zh": "事实上，伴随着改革开放的浪潮，各种全新的职业种类应运而生。",
    "vn": "Thực ra, cùng với làn sóng cải cách mở cửa, đủ loại nghề nghiệp hoàn toàn mới đã lần lượt ra đời đúng thời.",
    "py": "Shìshí shàng, bàn suízhe gǎigé kāifàng de làngcháo, gèzhǒng quánxīn de zhíyè zhǒnglèi yìngyùn'érshēng."
   },
   {
    "sp": 0,
    "zh": "特别是近年来，得益于全球互联网的飞速发展，都市人消费需求日益多元化，对于服务的专业化需求也不断增多，催生了一大批新职业群体。",
    "vn": "Nhất là mấy năm gần đây, nhờ Internet toàn cầu phát triển như vũ bão, nhu cầu tiêu dùng của người thành thị ngày càng đa dạng, nhu cầu về dịch vụ chuyên nghiệp cũng không ngừng tăng, làm nảy sinh cả một lớp đông đảo những người làm nghề mới.",
    "py": "Tèbié shì Jìnnián lái, déyì yú quánqiú hùliánwǎng de fēisù fāzhǎn, dūshìrén xiāofèi xūqiú rìyì duōyuánhuà, duìyú fúwù de zhuānyèhuà xūqiú yě búduàn zēngduō, cuīshēng le yí dà pī xīn zhíyè qúntǐ."
   },
   {
    "sp": 0,
    "zh": "没有找不到，只有想不到",
    "vn": "Không có gì không tìm được, chỉ có điều chưa nghĩ tới",
    "py": "Méiyǒu zhǎobudào, zhǐyǒu Xiǎngbudào"
   },
   {
    "sp": 0,
    "zh": "直播界两大顶级流量主播李佳琦、薇娅轮番登上热搜，“吸金”能力超强引人瞩目，而这些带货网红的一场直播背后，有来自五湖四海的专业人士——直播间的灯光师、试吃官、经纪人、客服、海外买手……",
    "vn": "Hai streamer có lượng người xem hàng đầu giới livestream là Lý Giai Kỳ và Vi Á thay nhau leo lên top tìm kiếm, khả năng “hốt bạc” cực mạnh của họ khiến ai cũng chú ý; mà đằng sau một buổi livestream của những người nổi tiếng bán hàng ấy là những người làm chuyên nghiệp đến từ khắp mọi miền — kỹ thuật viên ánh sáng phòng live, người nếm thử, quản lý, nhân viên chăm sóc khách hàng, buyer ở nước ngoài…",
    "py": "Zhíbō jiè liǎng dà dǐngjí liúliàng zhǔbō Lǐ Jiāqí, Wēiyà lúnfān dēngshàng rèsōu, “xījīn” nénglì chāo qiáng yǐnrén-zhǔmù, ér zhèxiē dàihuò wǎnghóng de yì chǎng zhíbō bèihòu, yǒu láizì wǔhú-sìhǎi de zhuānyè rénshì — zhíbōjiān de dēngguāngshī, shìchīguān, jīngjìrén, kèfú, hǎiwài mǎishǒu……"
   },
   {
    "sp": 0,
    "zh": "五花八门的职业名称很多都是最近两三年才开始进入人们的生活的，而所谓的“新”职业，也只是在这个需求高度分众化、个性化的时代，将人们的各种诉求细分出来的结果而已。",
    "vn": "Những tên nghề muôn hình muôn vẻ ấy, nhiều cái chỉ mới đi vào đời sống con người hai ba năm gần đây; còn cái gọi là nghề “mới” thật ra cũng chỉ là kết quả của việc chia nhỏ đủ loại mong muốn của con người, trong thời đại nhu cầu được phân khúc và cá nhân hoá cao độ này mà thôi.",
    "py": "Wǔhuā-bāmén de zhíyè míngchēng hěn duō dōu shì zuìjìn liǎng sān nián cái kāishǐ jìnrù rénmen de shēnghuó de, ér suǒwèi de “xīn” zhíyè, yě zhǐshì zài zhège xūqiú gāodù fēnzhònghuà, gèxìnghuà de shídài, jiāng rénmen de gèzhǒng sùqiú xìfēn chūlai de jiéguǒ éryǐ."
   },
   {
    "sp": 0,
    "zh": "顺着这个思路，作为一名“旅行发烧友”，四川姑娘韩小清选择在网络上向游客出售旅游攻略，从路线规划到酒店预订全部囊括，应有尽有。",
    "vn": "Theo hướng suy nghĩ đó, là một “tín đồ du lịch”, cô gái Tứ Xuyên Hàn Tiểu Thanh chọn bán cẩm nang du lịch cho du khách trên mạng, từ lên lộ trình đến đặt khách sạn đều bao trọn, cần gì có nấy.",
    "py": "Shùnzhe zhège sīlù, zuòwéi yì míng “lǚxíng fāshāoyǒu”, Sìchuān gūniang Hán Xiǎoqīng xuǎnzé zài wǎngluò shàng xiàng yóukè chūshòu lǚyóu gōnglüè, cóng lùxiàn guīhuà dào jiǔdiàn yùdìng quánbù nángkuò, yīngyǒu-jìnyǒu."
   },
   {
    "sp": 0,
    "zh": "这样的私人定制服务近来渐成风气，韩小清对自己从事这份工作的未来收入也很有信心。",
    "vn": "Dịch vụ thiết kế riêng kiểu này gần đây dần thành trào lưu, Hàn Tiểu Thanh cũng rất tự tin về thu nhập tương lai của công việc mình đang làm.",
    "py": "Zhèyàng de sīrén dìngzhì fúwù jìnlái jiàn chéng fēngqì, Hán Xiǎoqīng duì zìjǐ cóngshì zhè fèn gōngzuò de wèilái shōurù yě hěn yǒu xìnxīn."
   },
   {
    "sp": 0,
    "zh": "用老眼光来看，新职业不是“铁饭碗”，而且收入普遍处于中低水平，“朝不保夕”随时可能失业。",
    "vn": "Nhìn bằng con mắt cũ, nghề mới không phải “bát cơm sắt”, thu nhập lại phổ biến ở mức trung bình thấp, “sáng không lo nổi tối”, có thể thất nghiệp bất cứ lúc nào.",
    "py": "Yòng lǎo yǎnguāng lái kàn, xīn zhíyè bú shì “tiěfànwǎn”, érqiě shōurù pǔbiàn chǔyú zhōngdī shuǐpíng, “zhāobùbǎoxī” suíshí kěnéng shīyè."
   },
   {
    "sp": 0,
    "zh": "然而随着我国大量适龄劳动力从制造业向生活服务业转移，以及在消费升级背景下消费者的需求日趋个性化、多样化，新职业人群的收入也在水涨船高。",
    "vn": "Thế nhưng, cùng với việc một lượng lớn lao động trong độ tuổi ở nước ta chuyển từ ngành chế tạo sang ngành dịch vụ đời sống, và trong bối cảnh nâng cấp tiêu dùng, nhu cầu của người tiêu dùng ngày càng cá nhân hoá, đa dạng hoá, thu nhập của nhóm người làm nghề mới cũng “nước lên thuyền lên”.",
    "py": "Rán'ér suízhe wǒ guó dàliàng shìlíng láodònglì cóng zhìzàoyè xiàng shēnghuó fúwùyè zhuǎnyí, yǐjí zài xiāofèi shēngjí bèijǐng xià xiāofèizhě de xūqiú rìqū gèxìnghuà, duōyànghuà, xīn zhíyè rénqún de shōurù yě zài shuǐzhǎng-chuángāo."
   },
   {
    "sp": 0,
    "zh": "《2018年新职业人群工作生活现状调研报告》（以下简称为《报告》）显示，新职业人群目前已是市场需求量较大的群体，收入呈现出稳步上涨的态势，已经赶超普通白领收入水平。",
    "vn": "“Báo cáo khảo sát thực trạng công việc và cuộc sống của nhóm người làm nghề mới năm 2018” (dưới đây gọi tắt là “Báo cáo”) cho thấy người làm nghề mới hiện đã là nhóm có nhu cầu thị trường khá lớn, thu nhập thể hiện xu thế tăng đều đặn, đã đuổi kịp và vượt mức thu nhập của nhân viên văn phòng thông thường.",
    "py": "«2018 nián xīn zhíyè rénqún gōngzuò shēnghuó xiànzhuàng diàoyán bàogào» (yǐxià jiǎnchēng wéi «bàogào») xiǎnshì, xīn zhíyè rénqún mùqián yǐ shì shìchǎng xūqiúliàng jiào dà de qúntǐ, shōurù chéngxiàn chū wěnbù shàngzhǎng de tàishì, yǐjīng gǎnchāo pǔtōng báilǐng shōurù shuǐpíng."
   },
   {
    "sp": 0,
    "zh": "在传统和新兴之间抉择",
    "vn": "Lựa chọn giữa nghề truyền thống và nghề mới nổi",
    "py": "Zài chuántǒng hé xīnxīng zhījiān juézé"
   },
   {
    "sp": 0,
    "zh": "尽管对于当下年轻人来说，薪水、稳定性早已不是求职中最主要的考量点，但是传统的就业观仍然会对他们产生影响。",
    "vn": "Dù với giới trẻ hiện nay, lương bổng và sự ổn định từ lâu đã không còn là điều cân nhắc chủ yếu nhất khi tìm việc, nhưng quan niệm việc làm truyền thống vẫn ảnh hưởng tới họ.",
    "py": "Jǐnguǎn duìyú dāngxià niánqīngrén láishuō, xīnshui, wěndìngxìng zǎoyǐ bú shì qiúzhí zhōng zuì zhǔyào de kǎoliáng diǎn, dànshì chuántǒng de jiùyèguān réngrán huì duì tāmen chǎnshēng yǐngxiǎng."
   },
   {
    "sp": 0,
    "zh": "选择从事新职业，能得到父母理解是很多人必须要过的一道难关。",
    "vn": "Chọn làm nghề mới, được bố mẹ thấu hiểu là cửa ải mà rất nhiều người buộc phải vượt qua.",
    "py": "Xuǎnzé cóngshì xīn zhíyè, néng dédào fùmǔ lǐjiě shì hěn duō rén bìxū yào guò de yí dào nánguān."
   },
   {
    "sp": 0,
    "zh": "“我家里不同意我去弄短视频，说私企没几天就会失业，非让我考公务员和事业单位。”",
    "vn": "“Nhà tôi không đồng ý cho tôi làm video ngắn, bảo làm tư nhân chẳng được mấy hôm là thất nghiệp, nhất định bắt tôi thi công chức và vào đơn vị sự nghiệp.”",
    "py": "“Wǒ jiāli bù tóngyì wǒ qù nòng duǎnshìpín, shuō sīqǐ méi jǐ tiān jiù huì shīyè, fēi ràng wǒ kǎo gōngwùyuán hé shìyè dānwèi.”"
   },
   {
    "sp": 0,
    "zh": "新媒体从业者刘轩，实习期间就轻松月入过万，但还是遭到了家人的强烈反对。",
    "vn": "Lưu Hiên — người làm truyền thông mới — ngay trong thời gian thực tập đã dễ dàng kiếm hơn một vạn tệ mỗi tháng, vậy mà vẫn bị gia đình phản đối kịch liệt.",
    "py": "Xīnméitǐ cóngyèzhě Liú Xuān, shíxí qījiān jiù qīngsōng yuè rù guò wàn, dàn háishi zāodào le jiārén de qiángliè fǎnduì."
   },
   {
    "sp": 0,
    "zh": "如今，“95后”作为职场新力量，其就业观的变化，折射出全新的时代心态。",
    "vn": "Ngày nay, “thế hệ sinh sau 1995” là lực lượng mới của chốn công sở; sự thay đổi trong quan niệm việc làm của họ phản chiếu một tâm thế thời đại hoàn toàn mới.",
    "py": "Rújīn, “95 hòu” zuòwéi zhíchǎng xīn lìliang, qí jiùyèguān de biànhuà, zhéshè chū quánxīn de shídài xīntài."
   },
   {
    "sp": 0,
    "zh": "有调查显示，“95后”最向往的职业排名是：网红、配音员、化妆师、游戏测评师和游戏角色扮演玩家，已经和父母传统观念中的公务员、教师、国企职员等“好工作”相去甚远。",
    "vn": "Có khảo sát cho thấy, xếp hạng những nghề “thế hệ sau 1995” mơ ước nhất là: người nổi tiếng trên mạng, diễn viên lồng tiếng, chuyên viên trang điểm, người review game và người chơi nhập vai game — đã khác xa những “công việc tốt” như công chức, giáo viên, nhân viên doanh nghiệp nhà nước trong quan niệm truyền thống của bố mẹ.",
    "py": "Yǒu diàochá xiǎnshì, “95 hòu” zuì xiàngwǎng de zhíyè páimíng shì: wǎnghóng, pèiyīnyuán, huàzhuāngshī, yóuxì cèpíng shī hé yóuxì juésè bànyǎn wánjiā, yǐjīng hé fùmǔ chuántǒng guānniàn zhōng de gōngwùyuán, jiàoshī, guóqǐ zhíyuán děng “hǎo gōngzuò” xiāngqù shènyuǎn."
   },
   {
    "sp": 0,
    "zh": "“95后”选择创业的人群中，46%的人会选择海淘、自媒体、直播带货等新兴互联网创业项目，尤以北、深、广三地的毕业生为最。",
    "vn": "Trong số “thế hệ sau 1995” chọn khởi nghiệp, 46% chọn các dự án khởi nghiệp Internet mới nổi như mua hàng nước ngoài qua mạng, truyền thông cá nhân, livestream bán hàng; nhiều nhất là sinh viên tốt nghiệp ở ba nơi Bắc Kinh, Thâm Quyến, Quảng Châu.",
    "py": "“95 hòu” xuǎnzé chuàngyè de rénqún zhōng, 46% de rén huì xuǎnzé hǎitáo, zìméitǐ, zhíbō dàihuò děng xīnxīng hùliánwǎng chuàngyè xiàngmù, yóu yǐ běi, shēn, guǎng sān dì de bìyèshēng wéi zuì."
   },
   {
    "sp": 0,
    "zh": "基于对自身所在行业和职业的强烈认同感，新职业人群对未来职业发展有着清晰的规划。",
    "vn": "Dựa trên cảm giác gắn bó mạnh mẽ với ngành nghề của chính mình, người làm nghề mới có kế hoạch rõ ràng cho con đường phát triển nghề nghiệp sau này.",
    "py": "Jīyú duì zìshēn suǒzài hángyè hé zhíyè de qiángliè rèntónggǎn, xīn zhíyè rénqún duì wèilái zhíyè fāzhǎn yǒu zhe qīngxī de guīhuà."
   },
   {
    "sp": 0,
    "zh": "《报告》也显示，相比传统就业市场的人群，面对未来发展，65.70%的新职业人群希望“成为行业顶尖，继续在这一行做成资深”，打算转行的仅占比1.13%。",
    "vn": "“Báo cáo” cũng cho thấy, so với nhóm người trên thị trường việc làm truyền thống, khi nghĩ đến tương lai, 65,70% người làm nghề mới mong “trở thành người giỏi nhất ngành, tiếp tục làm nghề này đến mức lão luyện”, số người định chuyển ngành chỉ chiếm 1,13%.",
    "py": "«Bàogào» yě xiǎnshì, xiāngbǐ chuántǒng jiùyè shìchǎng de rénqún, miànduì wèilái fāzhǎn,65.70% de xīn zhíyè rénqún xīwàng “chéngwéi hángyè dǐngjiān, jìxù zài zhè yì háng zuòchéng zīshēn”, dǎsuàn zhuǎnháng de jǐn zhànbǐ 1.13%."
   },
   {
    "sp": 0,
    "zh": "“热爱”“有趣”“自由”成为他们选择新职业的标签。",
    "vn": "“Đam mê”, “thú vị”, “tự do” trở thành những nhãn dán cho lựa chọn nghề mới của họ.",
    "py": "“Rè'ài” “yǒuqù” “zìyóu” chéngwéi tāmen xuǎnzé xīn zhíyè de biāoqiān."
   },
   {
    "sp": 0,
    "zh": "随着社会观念的发展进步和就业群体的年轻化，越来越多的年轻人以兴趣为导向，坚持自我，“初生牛犊不怕虎”，甚至颠覆职业性别传统，成为新兴职业的主力。",
    "vn": "Cùng với sự tiến bộ của quan niệm xã hội và việc lực lượng lao động ngày càng trẻ hoá, ngày càng nhiều bạn trẻ lấy sở thích làm định hướng, kiên định là chính mình, như “nghé con không sợ hổ”, thậm chí phá vỡ quan niệm truyền thống về giới tính trong nghề nghiệp, trở thành lực lượng chính của các nghề mới nổi.",
    "py": "Suízhe shèhuì guānniàn de fāzhǎn jìnbù hé jiùyè qúntǐ de niánqīnghuà, yuèláiyuè duō de niánqīngrén yǐ xìngqù wéi dǎoxiàng, jiānchí zìwǒ, “chūshēng niúdú bú pà hǔ”, shènzhì diānfù zhíyè xìngbié chuántǒng, chéngwéi xīnxīng zhíyè de zhǔlì."
   },
   {
    "sp": 0,
    "zh": "随着数字经济产业链结构的深刻变化，经济规模逐年走高，质量更好，组织更优，增长动力更为多元，互联网领域必将成为催生新职业的土壤。",
    "vn": "Cùng với sự thay đổi sâu sắc trong cơ cấu chuỗi giá trị của kinh tế số, quy mô kinh tế đi lên qua từng năm, chất lượng tốt hơn, tổ chức ưu việt hơn, động lực tăng trưởng đa dạng hơn, lĩnh vực Internet ắt sẽ trở thành mảnh đất sinh ra những nghề mới.",
    "py": "Suízhe shùzì jīngjì chǎnyèliàn jiégòu de shēnkè biànhuà, jīngjì guīmó zhúnián zǒugāo, zhìliàng gèng hǎo, zǔzhī gèng yōu, zēngzhǎng dònglì gèngwéi duōyuán, hùliánwǎng lǐngyù bìjiāng chéngwéi cuīshēng xīn zhíyè de tǔrǎng."
   }
  ]
 }
];

// ══════════════════════════════════════════
// PHÂN BIỆT TỪ GẦN NGHĨA — sách không có 词语辨析: 3 cặp rút từ bài khoá, 词语搭配 và phương án nhiễu của 趁热打铁 二 (争相 — 纷纷, 轮番 — 轮流, 顶级 — 顶尖)
// ══════════════════════════════════════════
var synonymData = [
 {
  "pair": "争相 — 纷纷",
  "same": "Đều là phó từ, chủ ngữ là SỐ NHIỀU, chỉ nhiều người / vật cùng làm một việc: 争相报道 / 纷纷报道.",
  "sameEx": {
   "zh": "这条消息一出，各大媒体争相 / 纷纷报道。",
   "vn": "Tin vừa ra, các báo lớn đua nhau / lần lượt đưa tin."
  },
  "items": [
   {
    "word": "争相",
    "points": [
     "Nhấn “TRANH nhau, sợ chậm chân”: có yếu tố cạnh tranh, ai cũng muốn làm trước (相互争着做).",
     "Theo sau là động từ hai âm tiết, thường mang nghĩa tích cực, chủ động: 争相报道 / 购买 / 观看 / 邀请 / 开放.",
     "Văn viết, báo chí; không dùng cho việc không ai muốn làm (*争相感冒)."
    ],
    "ex": [
     {
      "zh": "新款手机一上市，年轻人就争相购买。",
      "vn": "Mẫu điện thoại mới vừa ra, giới trẻ đã đua nhau mua."
     },
     {
      "zh": "几家电视台争相邀请这位冠军参加节目。",
      "vn": "Mấy đài truyền hình tranh nhau mời nhà vô địch này tham gia chương trình."
     }
    ]
   },
   {
    "word": "纷纷",
    "points": [
     "Nhấn “LẦN LƯỢT, tới tấp, nhiều mà rời rạc”, không có ý tranh giành.",
     "Dùng được cả cho việc tiêu cực, bất đắc dĩ: 纷纷离开, 纷纷表示反对, 纷纷感冒.",
     "Còn làm vị ngữ / bổ ngữ: 议论纷纷 (bàn tán xôn xao), 落叶纷纷; tả vật rơi: 雪花纷纷落下."
    ],
    "ex": [
     {
      "zh": "听说要下大雨，游客们纷纷离开了公园。",
      "vn": "Nghe nói sắp mưa to, du khách lần lượt rời khỏi công viên."
     },
     {
      "zh": "秋风一吹，树叶纷纷落下。",
      "vn": "Gió thu vừa thổi, lá cây rơi lả tả."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "消息传出后，网友们议论＿＿。",
    "options": [
     "争相",
     "纷纷"
    ],
    "answer": 1,
    "why": "议论纷纷 là cụm cố định (bàn tán xôn xao); 争相 không đứng sau động từ."
   },
   {
    "sentence": "演唱会门票一开售，歌迷们＿＿抢购，生怕买不到。",
    "options": [
     "争相",
     "纷纷"
    ],
    "answer": 0,
    "both": true,
    "why": "抢购 + 生怕买不到 → có yếu tố tranh giành, 争相 sát nghĩa nhất (纷纷抢购 vẫn chấp nhận được)."
   },
   {
    "sentence": "天气突然变冷，班上很多同学＿＿感冒了。",
    "options": [
     "争相",
     "纷纷"
    ],
    "answer": 1,
    "why": "Không ai “tranh nhau” bị cảm — việc bất đắc dĩ, nhiều người lần lượt gặp → 纷纷."
   },
   {
    "sentence": "几家大公司＿＿开出高薪，想把这位工程师挖过去。",
    "options": [
     "争相",
     "纷纷"
    ],
    "answer": 0,
    "why": "Các công ty cạnh tranh giành người → 争相."
   }
  ]
 },
 {
  "pair": "轮番 — 轮流",
  "same": "Đều có nghĩa “thay phiên, người này rồi đến người kia”: 轮番上场 / 轮流上场.",
  "sameEx": {
   "zh": "比赛中，几名替补队员轮番 / 轮流上场。",
   "vn": "Trong trận đấu, mấy cầu thủ dự bị thay phiên nhau vào sân."
  },
  "items": [
   {
    "word": "轮番",
    "points": [
     "Phó từ; nhấn sự DỒN DẬP, liên tục, đợt này nối đợt kia, tạo sức ép.",
     "Chủ thể có thể là vật, hiện tượng: 股市汇市轮番下跌, 雨雪轮番登场, 广告轮番轰炸.",
     "Văn viết, báo chí; hay đi với 上阵, 出动, 轰炸, 登场, 上涨."
    ],
    "ex": [
     {
      "zh": "几个推销员轮番给他打电话，他烦得把手机关了。",
      "vn": "Mấy nhân viên bán hàng thay nhau gọi điện cho anh ấy, anh bực quá tắt luôn điện thoại."
     },
     {
      "zh": "春节期间，各种促销活动轮番上演。",
      "vn": "Dịp Tết, đủ loại chương trình khuyến mãi thay nhau diễn ra."
     }
    ]
   },
   {
    "word": "轮流",
    "points": [
     "Động từ / phó từ; nhấn sự CHIA LƯỢT có trật tự, công bằng, mỗi người một lần.",
     "Đời thường, khẩu ngữ; làm vị ngữ được: 我们轮流吧, 大家轮流来.",
     "Cụm hay gặp: 轮流值日 (trực nhật luân phiên), 轮流做饭, 轮流照顾."
    ],
    "ex": [
     {
      "zh": "我们宿舍四个人轮流打扫卫生。",
      "vn": "Bốn người phòng ký túc chúng tôi thay phiên nhau dọn vệ sinh."
     },
     {
      "zh": "兄弟俩轮流照顾生病的父亲。",
      "vn": "Hai anh em thay phiên nhau chăm bố ốm."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "我们三个人＿＿开车，每人开两个小时。",
    "options": [
     "轮番",
     "轮流"
    ],
    "answer": 1,
    "why": "Chia lượt đều, có trật tự (mỗi người hai tiếng) → 轮流."
   },
   {
    "sentence": "这几天，台风、暴雨＿＿来袭，交通受到了严重影响。",
    "options": [
     "轮番",
     "轮流"
    ],
    "answer": 0,
    "why": "Hiện tượng thời tiết dồn dập nối tiếp → 轮番."
   },
   {
    "sentence": "别急，大家＿＿来，一个一个说。",
    "options": [
     "轮番",
     "轮流"
    ],
    "answer": 1,
    "why": "Làm vị ngữ, khẩu ngữ, chia lượt → 轮流来."
   },
   {
    "sentence": "为了说服他，亲戚朋友＿＿上阵，可他就是不同意。",
    "options": [
     "轮番",
     "轮流"
    ],
    "answer": 0,
    "why": "轮番上阵 — khung của sách, nhấn sự dồn dập gây sức ép."
   }
  ]
 },
 {
  "pair": "顶级 — 顶尖",
  "same": "Đều chỉ “hàng đầu, cao nhất, giỏi nhất”, đều làm định ngữ: 顶级专家 / 顶尖专家, 顶级水平 / 顶尖水平.",
  "sameEx": {
   "zh": "他是国内顶级 / 顶尖的外科医生。",
   "vn": "Ông ấy là bác sĩ ngoại khoa hàng đầu trong nước."
  },
  "items": [
   {
    "word": "顶级",
    "points": [
     "Nhấn CẤP BẬC, đẳng cấp cao nhất (级 = cấp).",
     "Thuộc tính từ, chủ yếu làm định ngữ; hay dùng cho sản phẩm, dịch vụ, thương hiệu, hàng xa xỉ: 顶级酒店, 顶级跑车, 顶级食材, 顶级流量.",
     "Không làm danh từ (*成为行业顶级 — thường nói 顶尖)."
    ],
    "ex": [
     {
      "zh": "这块手表是瑞士的顶级品牌，价格贵得吓人。",
      "vn": "Chiếc đồng hồ này là thương hiệu đẳng cấp nhất của Thuỵ Sĩ, giá đắt khủng khiếp."
     },
     {
      "zh": "这家餐厅用的都是顶级食材。",
      "vn": "Nhà hàng này dùng toàn nguyên liệu thượng hạng."
     }
    ]
   },
   {
    "word": "顶尖",
    "points": [
     "Nhấn TRÌNH ĐỘ, năng lực giỏi nhất (尖 = mũi nhọn, chóp đỉnh).",
     "Hay dùng cho người, đội, trường, trình độ: 顶尖人才, 顶尖高手, 顶尖大学.",
     "Dùng được như danh từ: 成为行业顶尖 (bài khoá)."
    ],
    "ex": [
     {
      "zh": "这所大学吸引了很多世界顶尖的学者。",
      "vn": "Trường đại học này thu hút nhiều học giả hàng đầu thế giới."
     },
     {
      "zh": "她给自己定的目标是成为行业顶尖。",
      "vn": "Mục tiêu cô ấy tự đặt ra là trở thành người giỏi nhất ngành."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "这辆跑车用的是＿＿配置，售价超过五百万。",
    "options": [
     "顶级",
     "顶尖"
    ],
    "answer": 0,
    "why": "Cấu hình sản phẩm, đẳng cấp hàng hoá → 顶级."
   },
   {
    "sentence": "只要坚持努力，你也能成为行业＿＿。",
    "options": [
     "顶级",
     "顶尖"
    ],
    "answer": 1,
    "why": "Làm danh từ sau 成为行业 → 顶尖 (bài khoá: 成为行业顶尖)."
   },
   {
    "sentence": "这家五星级酒店提供＿＿服务，一晚要一万多块。",
    "options": [
     "顶级",
     "顶尖"
    ],
    "answer": 0,
    "why": "Dịch vụ cao cấp nhất → 顶级."
   },
   {
    "sentence": "这个实验室聚集了一批世界＿＿的科学家。",
    "options": [
     "顶级",
     "顶尖"
    ],
    "answer": 1,
    "both": true,
    "why": "Nói về năng lực của người → 顶尖 tự nhiên nhất (顶级科学家 cũng có người dùng)."
   }
  ]
 }
];

// ══════════════════════════════════════════
// BẮC CẦU HÁN–VIỆT
// ══════════════════════════════════════════
var hvBridgeData = {
 "easy": [
  {
   "zh": "主力",
   "hv": "chủ lực",
   "vn": "chủ lực, lực lượng chính",
   "note": "Trùng khít: 主力队员 = cầu thủ chủ lực; 主力军 = đạo quân chủ lực."
  },
  {
   "zh": "土壤",
   "hv": "thổ nhưỡng",
   "vn": "đất; mảnh đất (nghĩa bóng)",
   "note": "Trùng khít nghĩa đen (thổ nhưỡng = đất); tiếng Trung còn dùng nghĩa bóng: 创新的土壤 = mảnh đất cho sáng tạo."
  },
  {
   "zh": "从业",
   "hv": "tòng nghiệp",
   "vn": "làm nghề, hành nghề",
   "note": "“Tòng” như trong “tòng quân” (đi theo, làm). 从业者 = người làm nghề."
  },
  {
   "zh": "国企",
   "hv": "quốc xí",
   "vn": "doanh nghiệp nhà nước",
   "note": "Viết tắt của 国有企业; “xí” như trong “xí nghiệp”. Tương tự 私企 (tư xí) = doanh nghiệp tư nhân."
  },
  {
   "zh": "私企",
   "hv": "tư xí",
   "vn": "doanh nghiệp tư nhân",
   "note": "“Tư” như “tư nhân”, “xí” như “xí nghiệp”."
  },
  {
   "zh": "风气",
   "hv": "phong khí",
   "vn": "nếp, thói, bầu không khí chung",
   "note": "Tiếng Việt có “phong khí” nhưng ít dùng; thường nói “nếp”, “trào lưu”, “bầu không khí (học tập)”."
  },
  {
   "zh": "难关",
   "hv": "nan quan",
   "vn": "cửa ải khó, khó khăn lớn",
   "note": "“Nan” như “nan giải”, “quan” như “quan ải” → cửa ải khó qua."
  },
  {
   "zh": "飞速",
   "hv": "phi tốc",
   "vn": "cực nhanh, vùn vụt",
   "note": "“Phi” = bay, “tốc” = tốc độ → nhanh như bay."
  },
  {
   "zh": "稳步",
   "hv": "ổn bộ",
   "vn": "vững bước, đều đặn",
   "note": "“Ổn” như “ổn định”, “bộ” như “bộ hành” (bước đi) → bước đi vững."
  },
  {
   "zh": "适龄",
   "hv": "thích linh",
   "vn": "trong độ tuổi phù hợp",
   "note": "“Thích” như “thích hợp”, “linh” như “niên linh” (tuổi)."
  }
 ],
 "idiom": [
  {
   "zh": "五湖四海",
   "hv": "ngũ hồ tứ hải",
   "vn": "khắp năm châu bốn biển, khắp mọi miền",
   "note": "Tiếng Việt có cách nói rất gần: “năm châu bốn biển”, “bốn bể”."
  },
  {
   "zh": "应有尽有",
   "hv": "ứng hữu tận hữu",
   "vn": "cần gì có nấy, có đủ mọi thứ",
   "note": "“Ứng” ở đây = nên (yīng); cái nên có đều có cả."
  },
  {
   "zh": "五花八门",
   "hv": "ngũ hoa bát môn",
   "vn": "muôn hình muôn vẻ, đủ kiểu đủ loại",
   "note": "Gốc là tên hai thế trận xưa (ngũ hoa trận, bát môn trận) biến hoá khôn lường."
  },
  {
   "zh": "朝不保夕",
   "hv": "triêu bất bảo tịch",
   "vn": "sáng không lo nổi tối, bấp bênh",
   "note": "“Triêu” = buổi sáng (như “triêu dương”), “tịch” = buổi tối (như “tịch dương”)."
  },
  {
   "zh": "应运而生",
   "hv": "ứng vận nhi sinh",
   "vn": "ra đời đúng thời",
   "note": "“Ứng” = đáp ứng (yìng), “vận” = thời vận → đáp ứng thời cơ mà ra đời."
  },
  {
   "zh": "引人瞩目",
   "hv": "dẫn nhân chúc mục",
   "vn": "thu hút sự chú ý, nổi bật",
   "note": "“Chúc mục” = chăm chú nhìn (瞩 bộ 目, không phải 嘱 bộ 口)."
  },
  {
   "zh": "初生牛犊不怕虎",
   "hv": "sơ sinh ngưu độc bất phạ hổ",
   "vn": "nghé con mới đẻ không sợ hổ",
   "note": "Tiếng Việt: “nghé non không sợ cọp”; “điếc không sợ súng” gần nghĩa nhưng thiên về chê."
  }
 ],
 "trap": [
  {
   "zh": "定制",
   "hv": "định chế",
   "vn": "đặt làm riêng, may đo",
   "warn": "BẪY: “định chế” tiếng Việt = thể chế, tổ chức (định chế tài chính). 定制 = đặt làm theo yêu cầu: 私人定制, 定制西装."
  },
  {
   "zh": "攻略",
   "hv": "công lược",
   "vn": "cẩm nang, bí kíp, kinh nghiệm",
   "warn": "BẪY: “công lược” là từ cũ = đánh chiếm. Nghĩa mới của 攻略 là bài hướng dẫn kinh nghiệm: 旅游攻略, 游戏攻略."
  },
  {
   "zh": "风口",
   "hv": "phong khẩu",
   "vn": "thời cơ, ngành đang “nóng”",
   "warn": "Không dịch “cửa gió”. Trong kinh doanh 风口 = lĩnh vực đang lên, nhiều cơ hội."
  },
  {
   "zh": "玩家",
   "hv": "ngoạn gia",
   "vn": "người chơi (game); “dân chơi” sành một thú",
   "warn": "Không phải “kẻ ăn chơi”. 游戏玩家 = game thủ; 古董玩家 = người sưu tầm đồ cổ lâu năm."
  },
  {
   "zh": "吸金",
   "hv": "hấp kim",
   "vn": "hốt bạc, hút tiền",
   "warn": "Không phải “hút kim loại”. 金 ở đây là tiền: 吸金能力 = khả năng hốt bạc."
  },
  {
   "zh": "流量",
   "hv": "lưu lượng",
   "vn": "data mạng; lượt xem",
   "warn": "“Lưu lượng” tiếng Việt chỉ nước, xe cộ. Với mạng: 手机流量 = data; 流量明星 = ngôi sao nhiều fan."
  },
  {
   "zh": "当下",
   "hv": "đương hạ",
   "vn": "hiện tại, bây giờ",
   "warn": "Không liên quan “hạ xuống”. 当下年轻人 = giới trẻ hiện nay; 活在当下 = sống cho hiện tại."
  },
  {
   "zh": "考量",
   "hv": "khảo lượng",
   "vn": "cân nhắc",
   "warn": "Không phải “khảo sát số lượng”. 考量 = suy nghĩ, cân đo: 主要的考量点."
  },
  {
   "zh": "折射",
   "hv": "chiết xạ",
   "vn": "khúc xạ; phản chiếu (nghĩa bóng)",
   "warn": "Tiếng Việt vật lý nói “khúc xạ”, không nói “chiết xạ”. Nghĩa bóng: 折射出时代心态 = phản chiếu tâm thế thời đại."
  },
  {
   "zh": "囊括",
   "hv": "nang quát",
   "vn": "bao trọn, gom hết",
   "warn": "Đừng nhầm với “bao quát” (nhìn tổng thể = 概括 / 全面). 囊括 = gom trọn vào túi: 囊括全部金牌."
  },
  {
   "zh": "导向",
   "hv": "đạo hướng",
   "vn": "định hướng",
   "warn": "Tiếng Việt nói “định hướng”, còn “hướng đạo” là hướng đạo sinh (scout). 以兴趣为导向 = lấy sở thích làm định hướng."
  },
  {
   "zh": "颠覆",
   "hv": "điên phúc",
   "vn": "lật đổ; phá vỡ, đảo lộn (cái cũ)",
   "warn": "Nghĩa bóng hằng ngày là “phá vỡ, đảo lộn”: 颠覆传统. Nghĩa “lật đổ chính quyền” rất nặng — chú ý ngữ cảnh."
  }
 ]
};

// ══════════════════════════════════════════
// GHÉP TỪ — cụm trong bài khoá + 词语搭配 của sách (争相+V, 轮番+V, 走～)
// ══════════════════════════════════════════
var matchData = [
 {
  "left": "争相",
  "right": "报道"
 },
 {
  "left": "轮番",
  "right": "上阵"
 },
 {
  "left": "呈现",
  "right": "态势"
 },
 {
  "left": "渡过",
  "right": "难关"
 },
 {
  "left": "稳步",
  "right": "上涨"
 },
 {
  "left": "赶超",
  "right": "对手"
 },
 {
  "left": "颠覆",
  "right": "传统"
 },
 {
  "left": "私人",
  "right": "定制"
 },
 {
  "left": "旅游",
  "right": "攻略"
 },
 {
  "left": "顶级",
  "right": "流量"
 },
 {
  "left": "逐年",
  "right": "走高"
 },
 {
  "left": "清晰的",
  "right": "规划"
 }
];

// ══════════════════════════════════════════
// ĐIỀN TỪ — câu mới, ôn xoáy ốc ngữ pháp 顶石 Bài 1–16
// ══════════════════════════════════════════
var fillData = [
 {
  "pre": "这家奶茶店开业第一天，附近的学生们",
  "blank": "争相",
  "post": "排队购买，队伍一直排到了街角。",
  "hint": "(tranh nhau)",
  "ans": "争相",
  "exp": "Chủ ngữ số nhiều + 争相 + V (排队购买)."
 },
 {
  "pre": "为了说服客户，销售部的几位经理",
  "blank": "轮番",
  "post": "上阵，可对方还是没有签合同。",
  "hint": "(thay nhau, dồn dập)",
  "ans": "轮番",
  "exp": "轮番上阵 — khung 轮番 + V của sách."
 },
 {
  "pre": "看似简单的一场直播，实则需要灯光师、客服、",
  "blank": "经纪人",
  "post": "等多个岗位配合。",
  "hint": "(người quản lý)",
  "ans": "经纪人",
  "exp": "Ôn 看似……实则 (顶石 Bài 15)."
 },
 {
  "pre": "他从记者",
  "blank": "转行",
  "post": "做了自媒体，收入反倒比以前高。",
  "hint": "(chuyển ngành)",
  "ans": "转行",
  "exp": "从 A 转行做 B; ôn 反倒 (顶石 Bài 1)."
 },
 {
  "pre": "鉴于市场需求日益",
  "blank": "细分",
  "post": "，公司决定只做中老年人的旅游产品。",
  "hint": "(chia nhỏ)",
  "ans": "细分",
  "exp": "日益 + 细分; ôn 鉴于 (顶石 Bài 5)."
 },
 {
  "pre": "这几年，网购的退货量",
  "blank": "逐年",
  "post": "增加，以致快递公司不得不招聘更多员工。",
  "hint": "(qua từng năm)",
  "ans": "逐年",
  "exp": "逐年 + V; ôn 以致 (顶石 Bài 5)."
 },
 {
  "pre": "学好语法固然重要，可是能不能用中文",
  "blank": "清晰",
  "post": "地表达自己的想法更重要。",
  "hint": "(rõ ràng, mạch lạc)",
  "ans": "清晰",
  "exp": "清晰地 + 表达; ôn 固然……可是 (顶石 Bài 4)."
 },
 {
  "pre": "不少大学毕业生宁愿去私企拼一拼，也不愿意进",
  "blank": "国企",
  "post": "过安稳日子。",
  "hint": "(doanh nghiệp nhà nước)",
  "ans": "国企",
  "exp": "Đối lập 私企 — 国企; ôn 宁愿……也…… (顶石 Bài 13)."
 },
 {
  "pre": "面对考研还是工作的",
  "blank": "抉择",
  "post": "，他犹豫了整整一个月。",
  "hint": "(lựa chọn hệ trọng)",
  "ans": "抉择",
  "exp": "面对……的抉择 — lựa chọn quan trọng, khó khăn."
 },
 {
  "pre": "与其羡慕别人",
  "blank": "吸金",
  "post": "能力强，不如踏踏实实提高自己的本领。",
  "hint": "(hốt bạc)",
  "ans": "吸金",
  "exp": "吸金能力 = khả năng hốt bạc."
 },
 {
  "pre": "这款游戏上线才一个月，",
  "blank": "玩家",
  "post": "就超过了五百万，可谓是今年最火的游戏。",
  "hint": "(người chơi)",
  "ans": "玩家",
  "exp": "玩家 = người chơi game; ôn 可谓是 (顶石 Bài 3)."
 },
 {
  "pre": "在服装行业",
  "blank": "从业",
  "post": "十年以后，她决定自己开一家设计工作室。",
  "hint": "(làm nghề)",
  "ans": "从业",
  "exp": "在……行业从业 + thời gian."
 },
 {
  "pre": "从目前的发展",
  "blank": "态势",
  "post": "来看，电动车的销量还会继续上涨。",
  "hint": "(xu thế)",
  "ans": "态势",
  "exp": "从……的态势来看 = xét theo tình hình."
 },
 {
  "pre": "这次比赛的冠军花落谁家，主要取决于两队",
  "blank": "主力",
  "post": "队员的状态。",
  "hint": "(trụ cột)",
  "ans": "主力",
  "exp": "主力队员; ôn ……取决于…… (顶石 Bài 7)."
 },
 {
  "pre": "有了政府的扶持，这家小企业终于渡过了资金短缺的",
  "blank": "难关",
  "post": "。",
  "hint": "(cửa ải khó)",
  "ans": "难关",
  "exp": "渡过 + 难关; 扶持 (từ của 顶石 Bài 14)."
 }
];

var sortData = [
 {
  "words": [
   "年轻人",
   "以",
   "兴趣",
   "为",
   "导向",
   "选择",
   "职业",
   "。"
  ],
  "ans": "年轻人以兴趣为导向选择职业。"
 },
 {
  "words": [
   "这家",
   "公司的",
   "收入",
   "呈现出",
   "稳步",
   "上涨的",
   "态势",
   "。"
  ],
  "ans": "这家公司的收入呈现出稳步上涨的态势。"
 },
 {
  "words": [
   "所谓的",
   "“网红”",
   "不过是",
   "运气",
   "好",
   "而已",
   "。"
  ],
  "ans": "所谓的“网红”不过是运气好而已。"
 },
 {
  "words": [
   "他们",
   "顺着",
   "山路",
   "走",
   "了",
   "两个",
   "小时",
   "。"
  ],
  "ans": "他们顺着山路走了两个小时。"
 },
 {
  "words": [
   "自己",
   "带饭",
   "上班",
   "在",
   "白领",
   "中",
   "渐成风气",
   "。"
  ],
  "ans": "自己带饭上班在白领中渐成风气。"
 },
 {
  "words": [
   "网上的",
   "评价",
   "和",
   "实际",
   "情况",
   "相去甚远",
   "。"
  ],
  "ans": "网上的评价和实际情况相去甚远。"
 },
 {
  "words": [
   "这个",
   "领域",
   "必将",
   "成为",
   "新的",
   "风口",
   "。"
  ],
  "ans": "这个领域必将成为新的风口。"
 },
 {
  "words": [
   "父母",
   "看不懂",
   "五花八门的",
   "新职业",
   "名称",
   "。"
  ],
  "ans": "父母看不懂五花八门的新职业名称。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "这家公司的员工来自＿＿＿，有中国人，也有越南人和泰国人。",
  "opts": [
   "五湖四海",
   "五花八门",
   "应有尽有",
   "朝不保夕"
  ],
  "ans": 0,
  "exp": "来自 + 五湖四海 (khắp nơi — nơi chốn). 五花八门 = nhiều kiểu (chủng loại); 应有尽有 = có đủ; 朝不保夕 = bấp bênh."
 },
 {
  "wrong": "父母觉得我的工作收入不稳定，＿＿＿，总劝我换个“铁饭碗”。",
  "opts": [
   "朝不保夕",
   "应运而生",
   "引人瞩目",
   "初生牛犊不怕虎"
  ],
  "ans": 0,
  "exp": "Đối lập với “铁饭碗”, đi với 收入不稳定 → 朝不保夕."
 },
 {
  "wrong": "随着人们越来越重视养生，各种健康食品＿＿＿。",
  "opts": [
   "应运而生",
   "渐成风气",
   "朝不保夕",
   "五湖四海"
  ],
  "ans": 0,
  "exp": "Chủ ngữ là cái mới ra đời (健康食品) → 应运而生. 渐成风气 cần chủ ngữ là một hành vi, lối sống (如：吃健康食品渐成风气)."
 },
 {
  "wrong": "雨水＿＿＿窗户流了下来。",
  "opts": [
   "顺着",
   "随着",
   "跟着",
   "按着"
  ],
  "ans": 0,
  "exp": "Đường đi của vật → 顺着 (men theo). 随着 = cùng với sự thay đổi; 跟着 = đi theo (người); 按着 = ấn / theo (quy định)."
 },
 {
  "wrong": "她在三亚＿＿＿了一个愉快的寒假。",
  "opts": [
   "度过",
   "渡过",
   "经过",
   "通过"
  ],
  "ans": 0,
  "exp": "Trải qua một quãng thời gian → 度过; 渡过 dùng cho khó khăn (渡过难关)."
 },
 {
  "wrong": "这几年，城市的房租＿＿＿上涨，年轻人的压力越来越大。",
  "opts": [
   "逐年",
   "逐一",
   "逐个",
   "逐字"
  ],
  "ans": 0,
  "exp": "逐年 = qua từng năm (hợp với 这几年). 逐一 / 逐个 = từng cái một; 逐字 = từng chữ."
 },
 {
  "wrong": "他的汉语发音很＿＿＿，每个字都听得清清楚楚。",
  "opts": [
   "清晰",
   "清洁",
   "清醒",
   "清静"
  ],
  "ans": 0,
  "exp": "Âm thanh rõ ràng → 清晰. 清洁 = sạch sẽ; 清醒 = tỉnh táo; 清静 = yên tĩnh."
 },
 {
  "wrong": "智能手机的出现＿＿＿了人们的购物习惯。",
  "opts": [
   "颠覆",
   "颠倒",
   "翻译",
   "推翻"
  ],
  "ans": 0,
  "exp": "颠覆 + 习惯 / 传统 = đảo lộn, phá vỡ cái cũ. 颠倒 = đảo ngược (thứ tự); 推翻 = lật đổ (chế độ, kết luận)."
 },
 {
  "wrong": "他是我们队的＿＿＿，这场比赛他不上场，我们很难赢。",
  "opts": [
   "主力",
   "主角",
   "主张",
   "主导"
  ],
  "ans": 0,
  "exp": "Trụ cột của đội → 主力. 主角 = nhân vật chính (phim, truyện); 主张 = chủ trương; 主导 = chủ đạo."
 },
 {
  "wrong": "直播带货的兴起，＿＿＿了主播助理、选品师等新职业。",
  "opts": [
   "催生",
   "滋生",
   "发生",
   "出生"
  ],
  "ans": 0,
  "exp": "Thúc đẩy cái mới ra đời → 催生. 滋生 thường dùng cho điều xấu; 发生 dùng cho sự việc; 出生 = chào đời (người)."
 },
 {
  "wrong": "这次去北京，我在网上找了一份很详细的旅游＿＿＿。",
  "opts": [
   "攻略",
   "战略",
   "策略",
   "攻击"
  ],
  "ans": 0,
  "exp": "旅游攻略 = cẩm nang du lịch. 战略 = chiến lược (quy mô lớn); 策略 = sách lược; 攻击 = tấn công."
 },
 {
  "wrong": "公司决定先在三个城市试点，再＿＿＿推广到全国。",
  "opts": [
   "稳步",
   "稳定",
   "安稳",
   "平安"
  ],
  "ans": 0,
  "exp": "Trạng ngữ trước động từ hai âm tiết, nghĩa “từng bước vững chắc” → 稳步推广. 稳定 / 安稳 / 平安 là tính từ chỉ trạng thái."
 },
 {
  "wrong": "面对出国留学还是留在国内工作的＿＿＿，她始终拿不定主意。",
  "opts": [
   "抉择",
   "选举",
   "选手",
   "选修"
  ],
  "ans": 0,
  "exp": "面对……的抉择 = đứng trước lựa chọn hệ trọng. 选举 = bầu cử; 选手 = tuyển thủ; 选修 = học tự chọn."
 },
 {
  "wrong": "这次调查的结果与我们的预测＿＿＿，说明我们之前的判断基本正确。",
  "opts": [
   "相去不远",
   "相去甚远",
   "天壤之别",
   "相提并论"
  ],
  "ans": 0,
  "exp": "“Phán đoán về cơ bản đúng” → kết quả gần với dự đoán → 相去不远. 相去甚远 / 天壤之别 = khác xa; 相提并论 = đánh đồng."
 }
];

var translateData = [
 {
  "vi": "Thoạt nhìn thì livestream bán hàng chỉ là nói chuyện trước điện thoại, thực ra đằng sau mỗi buổi live là cả một đội ngũ chuyên nghiệp.",
  "zh": "直播带货乍一看只是对着手机聊天，实则每场直播背后都有一个专业团队。",
  "goiY": [
   "乍一看……实则……",
   "直播带货",
   "背后"
  ],
  "giai": "Ôn 乍一看 / 实则 (顶石 Bài 15); 每场直播背后 = đằng sau mỗi buổi live.",
  "py": "Zhíbō dàihuò zhà yí kàn zhǐshì duìzhe shǒujī liáotiān, shí zé měi chǎng zhíbō bèihòu dōu yǒu yí ge zhuānyè tuánduì."
 },
 {
  "vi": "Cái gọi là “nghề tự do” chẳng qua là tự mình sắp xếp thời gian mà thôi, áp lực không hề nhỏ hơn đi làm.",
  "zh": "所谓的“自由职业”，只是自己安排时间而已，压力一点儿也不比上班小。",
  "goiY": [
   "所谓的……只是……而已",
   "自由职业",
   "一点儿也不比……小"
  ],
  "giai": "Khung 所谓的……只是……而已 (điểm 2); so sánh phủ định: 一点儿也不比 + B + adj.",
  "py": "Suǒwèi de “zìyóu zhíyè”, zhǐshì zìjǐ ānpái shíjiān éryǐ, yālì yìdiǎnr yě bù bǐ shàngbān xiǎo."
 },
 {
  "vi": "Cùng với sự phát triển của kinh tế số, ngày càng nhiều bạn trẻ lấy sở thích làm định hướng khi chọn nghề.",
  "zh": "随着数字经济的发展，越来越多的年轻人选择职业时以兴趣为导向。",
  "goiY": [
   "随着……的发展",
   "以……为导向",
   "数字经济"
  ],
  "giai": "以兴趣为导向 (điểm 9); trạng ngữ 选择职业时 đặt trước 以……为导向.",
  "py": "Suízhe shùzì jīngjì de fāzhǎn, yuèláiyuè duō de niánqīngrén xuǎnzé zhíyè shí yǐ xìngqù wéi dǎoxiàng."
 },
 {
  "vi": "Số liệu cho thấy số người học tiếng Trung ở thành phố chúng tôi có xu thế tăng đều qua từng năm.",
  "zh": "数据显示，我们市学习中文的人数呈现出逐年稳步增长的态势。",
  "goiY": [
   "数据显示",
   "呈现出……的态势",
   "逐年",
   "稳步"
  ],
  "giai": "呈现出 + mô tả xu hướng + 的态势 (điểm 5); 逐年 + 稳步 + 增长.",
  "py": "Shùjù xiǎnshì, wǒmen shì xuéxí Zhōngwén de rénshù chéngxiàn chū zhúnián wěnbù zēngzhǎng de tàishì."
 },
 {
  "vi": "Mấy năm gần đây, đi du lịch một mình dần thành trào lưu trong giới trẻ, nhiều nhất là sinh viên.",
  "zh": "近几年，一个人去旅行在年轻人中渐成风气，尤以大学生为最。",
  "goiY": [
   "渐成风气",
   "在……中",
   "尤以……为最"
  ],
  "giai": "Hành vi + 在 + nhóm người + 中 + 渐成风气 (điểm 4); 尤以……为最 (điểm 8).",
  "py": "Jìn jǐ nián, yí ge rén qù lǚxíng zài niánqīngrén zhōng jiàn chéng fēngqì, yóu yǐ dàxuéshēng wéi zuì."
 },
 {
  "vi": "Được bố mẹ ủng hộ là cửa ải đầu tiên mà người khởi nghiệp trẻ phải vượt qua.",
  "zh": "得到父母的支持，是年轻创业者必须要过的第一道难关。",
  "goiY": [
   "得到……的支持",
   "必须要过的",
   "一道难关"
  ],
  "giai": "Chủ ngữ là cụm động từ (得到父母的支持) + 是 + ……必须要过的第一道难关 (điểm 6).",
  "py": "Dédào fùmǔ de zhīchí, shì niánqīng chuàngyèzhě bìxū yào guò de dì yí dào nánguān."
 }
];

var translateDataRev = [
 {
  "vi": "Cửa hàng online này từ chọn hàng đến chăm sóc khách hàng đều do một mình anh ấy lo, có thể nói “một mình anh ấy bằng cả một đội”.",
  "zh": "这家网店从选品到客服全部由他一个人负责，可谓是“一个人就是一支战队”。",
  "goiY": [
   "选品 = chọn hàng (để bán)",
   "客服 = chăm sóc khách hàng",
   "可谓是 = có thể nói là",
   "战队 = đội (thi đấu)"
  ],
  "giai": "Dịch thoát 一个人就是一支战队 thành “một mình bằng cả một đội”; không dịch “chiến đội”.",
  "py": "Zhè jiā wǎngdiàn cóng xuǎnpǐn dào kèfú quánbù yóu tā yí ge rén fùzé, kěwèi shì “yí ge rén jiùshì yì zhī zhànduì”."
 },
 {
  "vi": "Cô ấy đúng là nghé con không sợ hổ, vừa tốt nghiệp đã bỏ việc ở doanh nghiệp nhà nước để làm blogger du lịch.",
  "zh": "她初生牛犊不怕虎，刚毕业就辞掉了国企的工作，当起了旅行博主。",
  "goiY": [
   "初生牛犊不怕虎 = nghé con không sợ hổ / tuổi trẻ dám nghĩ dám làm",
   "国企 = doanh nghiệp nhà nước",
   "当起了 = (bắt đầu) làm",
   "博主 = blogger"
  ],
  "giai": "Có thể giữ hình ảnh “nghé con không sợ hổ” hoặc dịch nghĩa “tuổi trẻ dám làm”.",
  "py": "Tā chūshēng niúdú bú pà hǔ, gāng bìyè jiù cí diào le guóqǐ de gōngzuò, dāng qǐ le lǚxíng bózhǔ."
 },
 {
  "vi": "“Bát cơm sắt” trong mắt bố mẹ khác xa “công việc tốt” trong lòng người trẻ.",
  "zh": "父母眼中的“铁饭碗”，和年轻人心里的“好工作”相去甚远。",
  "goiY": [
   "铁饭碗 = bát cơm sắt (việc ổn định suốt đời)",
   "相去甚远 = khác xa"
  ],
  "giai": "Giữ ngoặc kép cho hai khái niệm; 相去甚远 → “khác xa”, “một trời một vực”.",
  "py": "Fùmǔ yǎnzhōng de “tiěfànwǎn”, hé niánqīngrén xīnli de “hǎo gōngzuò” xiāngqù shènyuǎn."
 },
 {
  "vi": "Chỉ trong chốc lát, các nền tảng lớn đều tung ra dịch vụ “đi khám bệnh cùng”, giá cả thì đủ kiểu đủ loại.",
  "zh": "一时间，各大平台都推出了“陪诊”服务，价格五花八门。",
  "goiY": [
   "一时间 = chỉ trong chốc lát",
   "陪诊 = đi khám bệnh cùng (nghề mới)",
   "推出 = tung ra",
   "五花八门 = đủ kiểu"
  ],
  "giai": "陪诊 là nghề mới: người đưa người già / người bận đi khám bệnh.",
  "py": "Yìshíjiān, gè dà píng tái dōu tuīchū le “péizhěn” fúwù, jiàgé wǔhuā-bāmén."
 },
 {
  "vi": "Chỉ cần tìm đúng hướng đi của mình và kiên trì, bạn ắt sẽ đứng vững trong nghề này.",
  "zh": "只要找准自己的方向，坚持下去，你必将在这一行站稳脚跟。",
  "goiY": [
   "找准 = tìm đúng",
   "必将 = ắt sẽ",
   "这一行 = nghề này (行 đọc háng)",
   "站稳脚跟 = đứng vững"
  ],
  "giai": "只要……，必将…… — giọng khẳng định, khích lệ.",
  "py": "Zhǐyào zhǎozhǔn zìjǐ de fāngxiàng, jiānchí xiàqu, nǐ bìjiāng zài zhè yì háng zhànwěn jiǎogēn."
 }
];

// ══════════════════════════════════════════
// LUYỆN VIẾT — 学以致用 · 从句段到篇章（二）「如何撰写调查报告」+ 练习: điều tra nghề mới ở nước em rồi viết 调研报告 (tr. PDF 269–271)
// ══════════════════════════════════════════
var writingData = {
 "kieu": "sgk",
 "capDo": "顶石中文 · cao cấp",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "tieuDe": "撰写调研报告 · 我们身边的新兴职业",
 "soChu": 600,
 "de": "近年来，新体验、新消费需求不断被挖掘，一些新业态、新职业涌现出来，互联网经济对于新技术、新职业的产生也起到巨大的促进作用。从消费端看，消费者需求逐渐细化，消费趋势朝品质化、体验化和个性化方向发展，越来越多的细分需求被挖掘，与生活服务业新体验、新消费相关的新业态如雨后春笋般生长起来。在你们国家新兴职业发展的情况如何，请你设计一份针对你们国家的新职业的调研问卷，进行调查后撰写调研报告。可以参考：《2018年新职业人群工作生活现状调研报告》。",
 "prompt": "Mấy năm gần đây, những trải nghiệm mới, nhu cầu tiêu dùng mới liên tục được khai thác, nhiều mô hình kinh doanh mới, nghề mới xuất hiện; kinh tế Internet thúc đẩy mạnh mẽ sự ra đời của công nghệ mới, nghề mới. Nhu cầu của người tiêu dùng ngày càng chi tiết, xu hướng tiêu dùng hướng tới chất lượng, trải nghiệm và cá nhân hoá; các mô hình mới gắn với dịch vụ đời sống mọc lên như nấm sau mưa. Tình hình phát triển nghề mới ở nước em ra sao? Hãy thiết kế một phiếu khảo sát về các nghề mới ở nước em, đi khảo sát rồi viết một bản báo cáo khảo sát (调研报告). Có thể tham khảo “Báo cáo khảo sát thực trạng công việc và cuộc sống của nhóm người làm nghề mới năm 2018”. (Đề 从句段到篇章（二）如何撰写调查报告 của phần 学以致用, tr. PDF 269–271. Sách cho sẵn bảng “cấu trúc cơ bản — mẫu câu thường dùng” cho 4 phần của báo cáo; ở đây em viết khoảng 600 chữ theo đúng 4 phần đó. Đường link nguồn tham khảo trong sách đã được lược bỏ.)",
 "dan": [
  {
   "hoi": "Trước khi viết: thiết kế phiếu và thu số liệu",
   "goiY": "5–6 câu hỏi, mỗi câu 3–4 lựa chọn: (1) Bạn có đang làm nghề mới không (streamer, review, thiết kế tour riêng, eSports…)? (2) Thu nhập tháng khoảng bao nhiêu? (3) Vì sao chọn nghề này (sở thích / tự do / thu nhập / khác)? (4) Gia đình có ủng hộ không? (5) Có định chuyển nghề không? Hỏi ít nhất 30–50 bạn trẻ, tính phần trăm, ghi lại 2–3 câu trả lời tiêu biểu."
  },
  {
   "hoi": "一、引言：为什么调研？怎么调研？",
   "goiY": "Lý do (由于……，就……问题进行调研) → thời gian, địa điểm, đối tượng (主要针对……), cách điều tra, số phiếu hợp lệ (共收回有效问卷……份) → các mặt sẽ phân tích (从……等维度进行了分析)."
  },
  {
   "hoi": "二、问卷内容及调研结果：数据是多少？",
   "goiY": "Liệt kê theo thứ tự câu hỏi: 调研数据显示，……的已达到（三成 / 过半数），达到……%；而……以下的仅占……%; 关于入职原因，……是最普遍的入职原因，……占比仅有……%. Chỉ nêu số liệu, CHƯA bình luận."
  },
  {
   "hoi": "三、分析：数据背后的原因是什么？",
   "goiY": "Giải thích nguyên nhân, rút ra quy luật: 一方面……；另一方面……愈演愈烈，加之……，……成为必然; 越来越多的年轻人以……为导向，其就业观与传统……相去甚远 / 不远. Có thể dùng 呈现……态势, 应运而生, 日趋."
  },
  {
   "hoi": "四、总结与评价：结论、问题、启示",
   "goiY": "综上所述 / 一言以蔽之 / 总而言之，调查反映出……；在……方面还存在一定问题 (bảo hiểm, đào tạo…)；给我们……启示. Nêu thêm hạn chế của cuộc khảo sát (样本较少…) và quan điểm của em."
  }
 ],
 "tuNen": [
  "由于……，就……问题进行调研",
  "此次调研覆盖了",
  "主要针对",
  "共收回有效问卷",
  "从……等维度",
  "调研数据显示",
  "已过半数",
  "占比仅有",
  "一方面……另一方面",
  "愈演愈烈",
  "加之",
  "以……为导向",
  "相去甚远",
  "呈现……态势",
  "渐成风气",
  "应运而生",
  "日趋",
  "综上所述",
  "必将"
 ],
 "cauTruc": [
  {
   "ten": "由于……，就……问题进行调研",
   "nhan": "就",
   "vd": "由于新职业对年轻人择业观的影响越来越大，我们就“年轻人如何看待新职业”这一问题进行了调研。",
   "khi": "一、引言 — câu mở: lý do + chủ đề khảo sát (mẫu câu 1 của sách)."
  },
  {
   "ten": "此次调研覆盖了……城市、……余种新职业；主要针对……从业人员",
   "nhan": "覆盖",
   "vd": "此次调研覆盖了河内、岘港、胡志明市三个城市、二十余种新职业，主要针对三十岁以下的从业人员。",
   "khi": "一、引言 — phạm vi và đối tượng (mẫu câu 2, 3 của sách). Số liệu trong ví dụ là giả định."
  },
  {
   "ten": "共收回有效问卷……份，从……等维度进行了多角度的分析",
   "nhan": "维度",
   "vd": "共收回有效问卷120份，从收入、入职原因、家庭态度和未来规划等维度进行了多角度的分析。",
   "khi": "一、引言 — số phiếu hợp lệ và các mặt phân tích (mẫu câu 4, 5)."
  },
  {
   "ten": "调研数据显示，……已达到（三成 / 过半数），达到……%；而……仅占……%",
   "nhan": "仅占",
   "vd": "调研数据显示，月收入高于一千万越南盾的已过半数，达到56%；而月收入在五百万越南盾以下的仅占9%。",
   "khi": "二、问卷内容及调研结果 — so sánh hai đầu của số liệu."
  },
  {
   "ten": "关于入职原因，“……”是……最普遍的入职原因；……占比仅有……%",
   "nhan": "占比",
   "vd": "关于入职原因，“喜欢、有兴趣”是受访者最普遍的入职原因；因为“收入高”而选择这份工作的，占比仅有12%。",
   "khi": "二、问卷内容及调研结果 — lý do chọn nghề."
  },
  {
   "ten": "一方面……；另一方面……愈演愈烈，加之……，……成为必然",
   "nhan": "另一方面",
   "vd": "一方面，网络让人们的需求日趋个性化；另一方面，传统行业的竞争愈演愈烈，加之年轻人更看重自由，相当一部分大学毕业生转向新职业成为必然。",
   "khi": "三、分析 — hai nguyên nhân song song. (Sách in “一方面……一方面……”, vế sau thiếu chữ 另 — đúng là 另一方面.)"
  },
  {
   "ten": "越来越多的年轻人以……为导向，其就业观与传统……相去甚远 / 不远",
   "nhan": "相去甚远",
   "vd": "越来越多的年轻人以兴趣为导向，坚持自我，其就业观与父母一代“铁饭碗”的观念相去甚远。",
   "khi": "三、分析 — khái quát quy luật (điểm ngữ pháp 7, 9 của bài)."
  },
  {
   "ten": "综上所述，调查反映出……；在……方面还存在一定问题，给我们……启示",
   "nhan": "综上所述",
   "vd": "综上所述，调查反映出新职业在年轻人中渐成风气；但在社会保险方面还存在一定问题，这给我们的启示是……",
   "khi": "四、总结与评价 — có thể thay 综上所述 bằng 一言以蔽之 / 总而言之 / 简而言之."
  }
 ],
 "checklist": [
  "Báo cáo có đủ 4 phần (一、引言 — 二、问卷内容及调研结果 — 三、分析 — 四、总结与评价), có tiêu đề rõ ràng chưa?",
  "Phần 引言 đã nêu lý do, thời gian, địa điểm, đối tượng, cách khảo sát và số phiếu hợp lệ chưa?",
  "Phần kết quả có số liệu cụ thể, phần trăm tính đúng, các lựa chọn cộng lại khớp tổng số chưa? Đã ghi rõ số liệu là thật (em tự thu) chứ không bịa chưa?",
  "Phần phân tích có giải thích nguyên nhân (一方面……另一方面……) và rút ra quy luật, chứ không chỉ chép lại số liệu?",
  "Phần cuối có nêu vấn đề còn tồn tại, hạn chế của khảo sát và quan điểm / kiến nghị của em (đúng 3 nội dung khung trong sách: nguồn gốc – ảnh hưởng, cách nhìn của công chúng, quan điểm cá nhân)?",
  "Đã dùng ít nhất 6 mẫu câu báo cáo của sách và 3–4 từ / cấu trúc của bài (呈现……态势, 应运而生, 渐成风气, 以……为导向, 相去甚远, 必将…); đủ khoảng 600 chữ?"
 ],
 "huongDan": {
  "tieuDe": "Cách viết một bản báo cáo khảo sát (调研报告) về nghề mới",
  "gioiThieu": "Phần 从句段到篇章（二） dạy viết 调查报告 / 调研报告 — loại văn bản khách quan, lấy số liệu làm bằng chứng. Sách chia báo cáo thành 4 phần: (1) 引言 — giới thiệu ý nghĩa, thời gian, địa điểm, đối tượng, cách khảo sát, nội dung chính của phiếu; (2) 问卷内容及调研结果 — liệt kê câu hỏi, tổng hợp số liệu; (3) 分析数据背后的原因 — bàn sâu kết quả, khái quát kinh nghiệm hoặc quy luật; (4) 总结与评价. Khung cuối trang sách nhắc: báo cáo nên gồm nguồn gốc và ảnh hưởng của sự việc, cách nhìn của công chúng, và quan điểm của chính em. Bài mẫu dưới đây dùng số liệu GIẢ ĐỊNH để minh hoạ cách viết; khi làm bài em phải dùng số liệu thật em thu được, và khi nói về tình hình chung của Việt Nam thì dùng cách nói thận trọng (据我了解, 在一些城市, 不少年轻人…).",
  "buoc": [
   "Bước 1 — Thiết kế phiếu: 5–6 câu hỏi về nghề mới (đang làm nghề gì, thu nhập, lý do chọn nghề, thái độ gia đình, dự định tương lai). Mỗi câu 3–4 lựa chọn rõ ràng; có thể làm phiếu trên mạng. Hỏi lịch sự bằng 您.",
   "Bước 2 — Thu và xử lý số liệu: đếm số người theo từng lựa chọn, tính phần trăm (số người ÷ tổng số phiếu hợp lệ), kiểm tra tổng. Chọn 2–3 con số “đáng nói” nhất để đưa vào báo cáo.",
   "Bước 3 — Viết 引言 (khoảng 120 chữ): 由于……，就……问题进行调研 → 此次调研于……在……进行，主要针对…… → 共收回有效问卷……份，从……等维度进行了分析.",
   "Bước 4 — Viết 问卷内容及调研结果 (khoảng 170 chữ): mở bằng 调研数据显示, đánh số (1)(2)(3)… theo câu hỏi; mỗi mục một câu có số liệu (……的有……人，占……% / 已过半数 / 仅占 / 占比仅有). Chưa bình luận.",
   "Bước 5 — Viết 分析 (khoảng 180 chữ): giải thích vì sao có kết quả đó: 一方面……；另一方面……，加之……; so sánh với quan niệm của thế hệ trước: ……与……相去甚远; khái quát xu hướng: 呈现……态势 / 渐成风气.",
   "Bước 6 — Viết 总结与评价 (khoảng 130 chữ): 综上所述，调查反映出…… → vấn đề còn tồn tại (在……方面还存在一定问题) → hạn chế của khảo sát → quan điểm, kiến nghị, câu kết dùng 必将. Đọc lại, đếm chữ, soát số liệu."
  ]
 },
 "model": {
  "zh": "越南年轻人新兴职业现状调研报告\n\n一、引言\n近年来，随着互联网经济的飞速发展，越南也出现了不少新兴职业，如短视频博主、直播带货主播、电竞选手、私人旅游定制师等。由于这些职业对年轻人择业观的影响越来越大，我们就“年轻人如何看待和选择新职业”这一问题进行了调研。此次调研于今年三月在河内进行，主要针对十八至三十岁的大学生和在职青年，采用网上问卷的方式，共收回有效问卷一百份，从收入、入职原因、家庭态度和未来规划等维度进行了分析。\n\n二、问卷内容及调研结果\n问卷共设五个问题。调研数据显示：（1）受访者中，目前从事新职业的有三十二人，占百分之三十二；（2）在这三十二人中，月收入高于一千万越南盾的已过半数，达到百分之五十六，而月收入在五百万越南盾以下的仅占百分之九；（3）关于入职原因，“喜欢、有兴趣”是最普遍的答案，占百分之六十三，其次是“时间自由”，占百分之二十五，因为“收入高”而选择这份工作的，占比仅有百分之十二；（4）有百分之七十一的人表示，家人一开始并不支持他们从事新职业；（5）面对未来，打算转行的只有百分之六。\n\n三、分析\n从以上数据可以看出，新职业已经不再是少数人的选择。一方面，互联网让人们的需求日趋个性化、多样化，各种新职业应运而生；另一方面，传统行业的竞争愈演愈烈，加之年轻人更看重兴趣和自由，相当一部分大学毕业生转向新职业成为必然。值得注意的是，很多人仍然要过“家人理解”这一道难关，可见两代人的就业观相去甚远：父母看重的是稳定的“铁饭碗”，而越来越多的年轻人则以兴趣为导向，坚持自我。\n\n四、总结与评价\n综上所述，调查反映出新职业在越南年轻人中渐成风气，从业者的收入也呈现出稳步上涨的态势。不过，新职业在社会保险、职业培训等方面还存在一定问题，需要社会和政府给予更多关注。此次调研样本较少，结论还有待进一步验证。但它给我们的启示是：只要找准方向、不断学习，新职业必将为年轻人提供更广阔的舞台。",
  "vn": "BÁO CÁO KHẢO SÁT THỰC TRẠNG NGHỀ MỚI CỦA GIỚI TRẺ VIỆT NAM\n\nI. Mở đầu\nMấy năm gần đây, cùng với sự phát triển vũ bão của kinh tế Internet, ở Việt Nam cũng xuất hiện không ít nghề mới như blogger video ngắn, host livestream bán hàng, tuyển thủ eSports, người thiết kế tour du lịch riêng… Do những nghề này ngày càng ảnh hưởng lớn tới quan niệm chọn nghề của giới trẻ, chúng tôi đã khảo sát vấn đề “giới trẻ nhìn nhận và lựa chọn nghề mới như thế nào”. Cuộc khảo sát tiến hành vào tháng Ba năm nay tại Hà Nội, đối tượng chủ yếu là sinh viên và thanh niên đang đi làm từ 18 đến 30 tuổi, hình thức phiếu hỏi trực tuyến, thu về 100 phiếu hợp lệ, phân tích theo các mặt: thu nhập, lý do vào nghề, thái độ gia đình và kế hoạch tương lai.\n\nII. Nội dung phiếu và kết quả khảo sát\nPhiếu có năm câu hỏi. Số liệu cho thấy: (1) Trong số người được hỏi, 32 người đang làm nghề mới, chiếm 32%; (2) Trong 32 người này, số người có thu nhập tháng trên 10 triệu đồng đã quá nửa, đạt 56%, còn dưới 5 triệu đồng chỉ chiếm 9%; (3) Về lý do vào nghề, “thích, có hứng thú” là câu trả lời phổ biến nhất, chiếm 63%, tiếp theo là “thời gian tự do”, chiếm 25%; chọn nghề vì “thu nhập cao” chỉ chiếm 12%; (4) 71% cho biết ban đầu gia đình không ủng hộ họ làm nghề mới; (5) Về tương lai, chỉ 6% định chuyển ngành.\n\nIII. Phân tích\nTừ số liệu trên có thể thấy nghề mới không còn là lựa chọn của số ít. Một mặt, Internet khiến nhu cầu của con người ngày càng cá nhân hoá, đa dạng hoá, đủ loại nghề mới ra đời đúng thời; mặt khác, cạnh tranh ở các ngành truyền thống ngày càng gay gắt, cộng thêm việc giới trẻ coi trọng sở thích và sự tự do hơn, nên việc một bộ phận khá lớn sinh viên tốt nghiệp chuyển sang nghề mới là điều tất yếu. Đáng chú ý là nhiều người vẫn phải vượt qua “cửa ải” mang tên sự thấu hiểu của gia đình, cho thấy quan niệm việc làm của hai thế hệ khác xa nhau: bố mẹ coi trọng “bát cơm sắt” ổn định, còn ngày càng nhiều bạn trẻ lấy sở thích làm định hướng và kiên định là chính mình.\n\nIV. Tổng kết và đánh giá\nTóm lại, khảo sát phản ánh rằng nghề mới đang dần thành trào lưu trong giới trẻ Việt Nam, thu nhập của người làm nghề cũng có xu thế tăng đều. Tuy nhiên, nghề mới vẫn còn một số vấn đề về bảo hiểm xã hội, đào tạo nghề…, cần xã hội và nhà nước quan tâm hơn. Mẫu khảo sát lần này còn ít, kết luận cần được kiểm chứng thêm. Nhưng nó cho chúng ta một gợi ý: chỉ cần tìm đúng hướng và không ngừng học hỏi, nghề mới ắt sẽ mở ra một sân khấu rộng lớn hơn cho người trẻ. (Mọi số liệu trong bài mẫu đều là giả định để minh hoạ cách viết.)",
  "py": "Yuènán niánqīngrén xīnxīng zhíyè xiànzhuàng diàoyán bàogào\n\nYī, yǐnyán\nJìnnián lái, suízhe hùliánwǎng jīngjì de fēisù fāzhǎn, Yuènán yě chūxiàn le bùshǎo xīnxīng zhíyè, rú duǎnshìpín bózhǔ, zhíbō dàihuò zhǔbō, diànjìng xuǎnshǒu, sīrén lǚyóu dìngzhì shī děng. Yóuyú zhèxiē zhíyè duì niánqīngrén zéyèguān de yǐngxiǎng yuèláiyuè dà, wǒmen jiù “niánqīngrén rúhé kàndài hé xuǎnzé xīn zhíyè” zhè yí wèntí jìnxíng le diàoyán. Cǐ cì diàoyán yú jīnnián sān yuè zài Hénèi jìnxíng, zhǔyào zhēnduì shíbā zhì sānshí suì de dàxuéshēng hé zàizhí qīngnián, cǎiyòng wǎngshang wènjuàn de fāngshì, gòng shōuhuí yǒuxiào wènjuàn yìbǎi fèn, cóng shōurù, rùzhí yuányīn, jiātíng tàidu hé wèilái guīhuà děng wéidù jìnxíng le fēnxī.\n\nÈr, wènjuàn nèiróng jí diàoyán jiéguǒ\nWènjuàn gòng shè wǔ ge wèntí. Diàoyán shùjù xiǎnshì: (1) shòufǎngzhě zhōng, mùqián cóngshì xīn zhíyè de yǒu sānshí'èr rén, zhàn bǎifēnzhī sānshí'èr; (2) zài zhè sānshí'èr rén zhōng, yuè shōurù gāo yú yì qiānwàn Yuènándùn de yǐ guò bànshù, dádào bǎifēnzhī wǔshíliù, ér yuè shōurù zài wǔbǎi wàn Yuènándùn yǐxià de jǐn zhàn bǎifēnzhī jiǔ; (3) guānyú rùzhí yuányīn, “xǐhuan, yǒu xìngqù” shì zuì pǔbiàn de dá'àn, zhàn bǎifēnzhī liùshísān, qícì shì “shíjiān zìyóu”, zhàn bǎifēnzhī èrshíwǔ, yīnwèi “shōurù gāo” ér xuǎnzé zhè fèn gōngzuò de, zhànbǐ jǐn yǒu bǎifēnzhī shí'èr; (4) yǒu bǎifēnzhī qīshíyī de rén biǎoshì, jiārén yì kāishǐ bìng bù zhīchí tāmen cóngshì xīn zhíyè; (5) miànduì wèilái, dǎsuàn zhuǎnháng de zhǐyǒu bǎifēnzhī liù.\n\nSān, fēnxī\nCóng yǐshàng shùjù kěyǐ kànchū, xīn zhíyè yǐjīng bú zài shì shǎoshù rén de xuǎnzé. Yìfāngmiàn, hùliánwǎng ràng rénmen de xūqiú rìqū gèxìnghuà, duōyànghuà, gèzhǒng xīn zhíyè yìngyùn'érshēng; lìngyìfāngmiàn, chuántǒng hángyè de jìngzhēng yùyǎn-yùliè, jiāzhī niánqīngrén gèng kànzhòng xìngqù hé zìyóu, xiāngdāng yí bùfen dàxué bìyèshēng zhuǎn xiàng xīn zhíyè chéngwéi bìrán. Zhíde zhùyì de shì, hěn duō rén réngrán yào guò “jiārén lǐjiě” zhè yí dào nánguān, kějiàn liǎng dài rén de jiùyèguān xiāngqù shènyuǎn: fùmǔ kànzhòng de shì wěndìng de “tiěfànwǎn”, ér yuèláiyuè duō de niánqīngrén zé yǐ xìngqù wéi dǎoxiàng, jiānchí zìwǒ.\n\nSì, zǒngjié yǔ píngjià\nZōngshàng suǒshù, diàochá fǎnyìng chū xīn zhíyè zài Yuènán niánqīngrén zhōng jiàn chéng fēngqì, cóngyèzhě de shōurù yě chéngxiàn chū wěnbù shàngzhǎng de tàishì. Búguò, xīn zhíyè zài shèhuì bǎoxiǎn, zhíyè péixùn děng fāngmiàn hái cúnzài yídìng wèntí, xūyào shèhuì hé zhèngfǔ jǐyǔ gèng duō guānzhù. Cǐ cì diàoyán yàngběn jiào shǎo, jiélùn hái yǒudài jìnyíbù yànzhèng. Dàn tā gěi wǒmen de qǐshì shì: zhǐyào zhǎozhǔn fāngxiàng, búduàn xuéxí, xīn zhíyè bìjiāng wèi niánqīngrén tígōng gèng guǎngkuò de wǔtái."
 }
};

// ══════════════════════════════════════════
// LUYỆN NÓI — 3 câu 课前思考 (tr. 241) + 众说纷纭（二）「“家庭煮夫”和“超级奶爸”之我见」(tr. 267) + 针锋相对 · 辩题（二）「下班后收到工作消息，该不该回？」(tr. 273–274)
// ══════════════════════════════════════════
var speakingData = {
 "intro": "Phần nói gồm <b>3 câu 课前思考</b> (suy nghĩ trước bài, tr. 241), <b>众说纷纭（二）“家庭煮夫”和“超级奶爸”之我见</b> của mục 学以致用 (tr. 267) và <b>针锋相对 · 辩题（二）下班后收到工作消息，该不该回？</b> (tr. 273–274). Bấm loa nghe câu hỏi, đọc gợi ý, rồi <b>tự ghi âm câu trả lời của mình trước</b>, nói 1–2 phút — đừng đọc theo câu mẫu. Khi nói về Việt Nam, hãy dùng cách nói thận trọng (据我了解, 在一些城市, 不少年轻人…), đừng đưa số liệu mình không chắc. Cố gắng dùng: 一时间 · 所谓的……只是……而已 · 顺着 · 渐成风气 · 呈现……态势 · 过一道难关 · 相去甚远 · 尤以……为最 · 以……为导向 · 必将 · 应运而生 · 五花八门 · 朝不保夕 · 初生牛犊不怕虎.",
 "questions": [
  {
   "q_zh": "你们国家最近出现了哪些新兴职业？",
   "q_vn": "(课前思考 1) Ở nước em gần đây xuất hiện những nghề mới nào?",
   "hint": "Kể 3–4 nghề em biết chắc (streamer bán hàng, người làm video ngắn / TikToker, shipper công nghệ, người review đồ ăn, hướng dẫn viên tour riêng, giáo viên dạy online…) → vì sao chúng xuất hiện (Internet, điện thoại thông minh, nhu cầu cá nhân hoá) → nhận xét của em.",
   "sample": "据我了解，这几年越南也出现了五花八门的新职业，比如直播带货主播、短视频博主、外卖骑手、美食测评博主、私人旅游定制师等等。这些职业之所以应运而生，主要是因为智能手机和网购越来越普及，人们的需求也日趋个性化。我觉得，所谓的“新职业”，很多只是把原来的工作搬到了网上而已。",
   "sample_vn": "Theo em biết, mấy năm nay ở Việt Nam cũng xuất hiện đủ loại nghề mới, ví dụ host livestream bán hàng, người làm video ngắn, shipper giao đồ ăn, người review ẩm thực, người thiết kế tour riêng… Những nghề này ra đời chủ yếu vì điện thoại thông minh và mua sắm online ngày càng phổ biến, nhu cầu của mọi người cũng ngày càng cá nhân hoá. Em thấy nhiều cái gọi là “nghề mới” thật ra chỉ là đưa công việc cũ lên mạng mà thôi.",
   "note": "Dùng 五花八门, 应运而生, 日趋 và khung 所谓的……只是……而已 (điểm 2). Mở bằng 据我了解 để nói thận trọng."
  },
  {
   "q_zh": "你们国家大学生找工作时，哪些是优先考虑的因素？",
   "q_vn": "(课前思考 2) Sinh viên nước em khi tìm việc thường ưu tiên cân nhắc những yếu tố nào?",
   "hint": "Liệt kê vài yếu tố (lương, sự ổn định, cơ hội thăng tiến, địa điểm gần nhà, đúng chuyên ngành, sở thích) → chọn ra yếu tố được coi trọng nhất bằng 尤以……为最 → so sánh với thế hệ bố mẹ.",
   "sample": "在我身边，大学生找工作时会考虑很多因素，比如收入、公司的发展空间、工作地点，还有是不是自己感兴趣的，其中尤以收入和发展空间为最。不过，我发现越来越多的同学开始以兴趣为导向，宁愿工资低一点，也想做自己喜欢的事。这和我们父母那一代人的考量相去甚远，他们更看重工作稳不稳定。",
   "sample_vn": "Ở xung quanh em, sinh viên khi tìm việc cân nhắc nhiều yếu tố như thu nhập, cơ hội phát triển của công ty, nơi làm việc, và có phải việc mình thích không; trong đó được coi trọng nhất là thu nhập và cơ hội phát triển. Nhưng em thấy ngày càng nhiều bạn lấy sở thích làm định hướng, thà lương thấp một chút cũng muốn làm việc mình thích. Điều này khác xa sự cân nhắc của thế hệ bố mẹ — họ coi trọng việc làm có ổn định hay không hơn.",
   "note": "Dùng 尤以……为最 (điểm 8), 以……为导向 (điểm 9), 相去甚远 (điểm 7); ôn 宁愿……也…… (顶石 Bài 13). Nói “ở xung quanh em” để không khái quát quá mức."
  },
  {
   "q_zh": "你们国家哪一些行业属于所谓的“铁饭碗”？",
   "q_vn": "(课前思考 3) Ở nước em, những ngành nào được coi là “bát cơm sắt” (việc ổn định suốt đời)?",
   "hint": "Giải thích 铁饭碗 → kể những công việc nhiều người coi là ổn định (công chức, giáo viên, bác sĩ bệnh viện công, nhân viên ngân hàng / doanh nghiệp nhà nước…) → nhận xét: ngày nay “bát cơm sắt” có còn “sắt” không?",
   "sample": "在越南，很多父母心中的“铁饭碗”是公务员、公立学校的老师、公立医院的医生，还有银行和国企的职员。这些工作收入不一定很高，但是稳定，不容易失业。不过，现在这种看法也在慢慢改变。有的年轻人觉得，所谓的“铁饭碗”只是让人安心而已，真正的“铁饭碗”是自己的本事。",
   "sample_vn": "Ở Việt Nam, “bát cơm sắt” trong lòng nhiều bố mẹ là công chức, giáo viên trường công, bác sĩ bệnh viện công, và nhân viên ngân hàng, doanh nghiệp nhà nước. Những việc này thu nhập không hẳn cao nhưng ổn định, khó mất việc. Có điều cách nghĩ này cũng đang dần thay đổi. Có bạn trẻ cho rằng cái gọi là “bát cơm sắt” chỉ giúp người ta yên tâm mà thôi, “bát cơm sắt” thật sự là năng lực của bản thân.",
   "note": "Dùng 国企, 所谓的……只是……而已. Nói “nhiều bố mẹ” chứ không nói “mọi người” — tránh khái quát."
  },
  {
   "q_zh": "随着现代社会的发展，很多女性能够在事业上有一番作为，而很多男性也能很好地回归家庭，做起了“家庭煮夫”，承担起照顾家人日常起居的重任，甚至有的男性全职带起了孩子，晋升为“超级奶爸”，请说说你是如何看待“家庭煮夫”和“超级奶爸”的？",
   "q_vn": "(众说纷纭（二）) Cùng với sự phát triển của xã hội hiện đại, nhiều phụ nữ có thể làm nên sự nghiệp, còn nhiều nam giới lại quay về chăm lo gia đình, làm “ông bố nội trợ”, gánh vác việc chăm sóc sinh hoạt hằng ngày của cả nhà; thậm chí có người ở nhà chăm con toàn thời gian, “thăng cấp” thành “siêu bố bỉm sữa”. Em nhìn nhận thế nào về “ông bố nội trợ” và “siêu bố bỉm sữa”?",
   "hint": "Nêu thái độ (ủng hộ / thông cảm / còn băn khoăn) → lý do: phân công trong nhà nên dựa vào hoàn cảnh, sở trường, thu nhập của hai vợ chồng, không phải giới tính → khó khăn: áp lực từ quan niệm “nam chủ ngoại, nữ chủ nội”, lời ra tiếng vào → kết luận. Giữ giọng tôn trọng mọi lựa chọn.",
   "sample": "我觉得“家庭煮夫”和“超级奶爸”没什么奇怪的。夫妻俩谁出去工作、谁照顾家，应该以家庭的实际情况为导向，而不是由性别决定。比如妻子收入高、事业正在上升期，丈夫又擅长做饭、带孩子，那么丈夫回归家庭也是合情合理的。当然，在传统观念里，“男主外、女主内”的看法还很普遍，这样的男性往往要过“别人怎么看”这一道难关。不过我相信，随着观念的进步，这种分工方式会渐成风气，越来越多的人会理解和尊重他们的选择。",
   "sample_vn": "Em thấy “ông bố nội trợ” và “siêu bố bỉm sữa” chẳng có gì lạ. Vợ chồng ai đi làm, ai lo việc nhà nên dựa vào hoàn cảnh thực tế của gia đình, chứ không phải do giới tính quyết định. Chẳng hạn vợ thu nhập cao, sự nghiệp đang lên, chồng lại giỏi nấu nướng, chăm con, thì chồng ở nhà lo gia đình cũng hợp tình hợp lý. Tất nhiên trong quan niệm truyền thống, cách nghĩ “đàn ông lo việc ngoài, đàn bà lo việc trong” vẫn còn phổ biến, những người đàn ông như vậy thường phải vượt qua “cửa ải” mang tên “người khác nghĩ gì”. Nhưng em tin rằng cùng với sự tiến bộ của quan niệm, cách phân công này sẽ dần thành nếp, ngày càng nhiều người hiểu và tôn trọng lựa chọn của họ.",
   "note": "Dùng 以……为导向 (điểm 9), 过一道难关 (điểm 6), 渐成风气 (điểm 4); 合情合理 = hợp tình hợp lý. Đề tài liên quan đến giới — giữ giọng trung lập, tôn trọng các lựa chọn khác nhau."
  },
  {
   "q_zh": "辩论题：下班后收到工作消息，该不该回？",
   "q_vn": "(针锋相对 · 辩题（二）) Sách dẫn: với người đã đi làm, nhận tin nhắn công việc sau giờ làm là chuyện rất thường gặp; vậy ngoài giờ làm chúng ta có nên trả lời không? Đề tranh biện: Nhận tin nhắn công việc sau giờ làm — có nên trả lời không?",
   "hint": "Chọn một phía. Phía “nên trả lời”: việc gấp, khách hàng, trách nhiệm, trả lời một câu mất ít thời gian, tránh ảnh hưởng tiến độ → Phía “không nên”: giờ nghỉ là quyền lợi, làm thêm không lương, ảnh hưởng sức khoẻ và gia đình, dễ thành “thói quen ngầm” của công ty → có thể đề xuất ranh giới: việc khẩn cấp thật sự thì trả lời, việc thường để sáng mai.",
   "sample": "我方认为，下班后收到工作消息，原则上可以不回。下班时间是员工的休息时间，如果随时都要回消息，看似只是动动手指，实则等于二十四小时都在加班，久而久之，身体和家庭都会受到影响。更重要的是，一旦大家都秒回，这种做法就会在公司里渐成风气，最后谁也不敢不回。当然，我们并不是说一概不理：如果真有紧急情况，比如系统出了故障、客户遇到了大问题，那就应该马上处理。也就是说，紧急的事要回，普通的事明天再说。",
   "sample_vn": "Phía chúng tôi cho rằng nhận tin nhắn công việc sau giờ làm, về nguyên tắc có thể không trả lời. Sau giờ làm là thời gian nghỉ của nhân viên; nếu lúc nào cũng phải trả lời thì nhìn tưởng chỉ động ngón tay, thực ra chẳng khác nào làm thêm 24 giờ, lâu dần sức khoẻ và gia đình đều bị ảnh hưởng. Quan trọng hơn, một khi ai cũng trả lời ngay tắp lự, cách làm đó sẽ dần thành nếp trong công ty, cuối cùng chẳng ai dám không trả lời. Tất nhiên chúng tôi không nói là bỏ mặc hết: nếu thật sự có việc khẩn cấp, như hệ thống bị sự cố, khách hàng gặp vấn đề lớn, thì phải xử lý ngay. Nói cách khác, việc gấp thì trả lời, việc thường để mai tính.",
   "note": "Mở đầu tranh biện bằng 我方认为; dùng 看似……实则 (顶石 Bài 15), 渐成风气 (điểm 4), 也就是说 (顶石 Bài 7, 11) để chốt ranh giới. Có thể đổi sang phía “nên trả lời” để tập phản biện."
  }
 ]
};

var listenExamData = {
 "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Sách 顶石 không có file nghe nên máy đọc thay: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 17 (新职业、择业观、直播与私人定制)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "听说你表哥辞职了？"
    },
    {
     "sp": "男",
     "zh": "是啊，他在银行干了五年，觉得没意思，转行做了旅游定制师，现在忙得不得了。"
    }
   ],
   "q": "关于男的的表哥，可以知道什么？",
   "qvn": "Về anh họ của người đàn ông, có thể biết điều gì?",
   "opts": [
    "换了工作",
    "在银行升职了",
    "开了一家银行",
    "正在找工作"
   ],
   "ans": 0,
   "why": "转行做了旅游定制师 → đã đổi nghề.",
   "words": [
    "转行",
    "定制"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "你们公司新招的那个主播怎么样？"
    },
    {
     "sp": "女",
     "zh": "别提了，看着挺能说的，一上直播就紧张，三个小时只卖出去两件衣服。"
    }
   ],
   "q": "女的觉得那个主播怎么样？",
   "qvn": "Người phụ nữ thấy người streamer đó thế nào?",
   "opts": [
    "很会说话",
    "卖得很多",
    "表现不好",
    "非常专业"
   ],
   "ans": 2,
   "why": "别提了 + 一上直播就紧张 + 只卖出去两件 → làm không tốt.",
   "words": [
    "主播"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "小王，听说你爸妈不让你去打电竞？"
    },
    {
     "sp": "男",
     "zh": "一开始是这样，后来看我拿了全国比赛的奖，他们也就慢慢理解了。"
    }
   ],
   "q": "男的的父母现在是什么态度？",
   "qvn": "Bố mẹ người đàn ông bây giờ có thái độ thế nào?",
   "opts": [
    "坚决反对",
    "慢慢理解了",
    "让他考公务员",
    "还不知道这件事"
   ],
   "ans": 1,
   "why": "后来……他们也就慢慢理解了.",
   "words": [
    "电竞"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "这次的调查结果出来了吗？"
    },
    {
     "sp": "女",
     "zh": "出来了，愿意从事新职业的年轻人占了六成以上，尤以在校大学生为最。"
    }
   ],
   "q": "根据调查，哪类人最愿意从事新职业？",
   "qvn": "Theo khảo sát, nhóm nào muốn làm nghề mới nhất?",
   "opts": [
    "中年人",
    "退休老人",
    "公务员",
    "大学生"
   ],
   "ans": 3,
   "why": "尤以在校大学生为最 → sinh viên đại học.",
   "words": [
    "尤以……为最"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "你觉得做自由职业怎么样？"
    },
    {
     "sp": "男",
     "zh": "时间是自由，但收入朝不保夕，这个月多，下个月可能就没有了，社保还得自己交。"
    }
   ],
   "q": "男的认为自由职业有什么缺点？",
   "qvn": "Người đàn ông cho rằng nghề tự do có nhược điểm gì?",
   "opts": [
    "时间不自由",
    "收入不稳定",
    "工作太累",
    "需要坐班"
   ],
   "ans": 1,
   "why": "收入朝不保夕 → thu nhập bấp bênh.",
   "words": [
    "朝不保夕"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "你们这个旅游网站上都有什么？"
    },
    {
     "sp": "女",
     "zh": "机票、酒店、门票、当地向导，应有尽有，还能按你的要求私人定制路线。"
    }
   ],
   "q": "关于这个网站，下面哪项正确？",
   "qvn": "Về trang web này, phương án nào đúng?",
   "opts": [
    "只能订机票",
    "不能定制路线",
    "服务很齐全",
    "价格最便宜"
   ],
   "ans": 2,
   "why": "应有尽有 → dịch vụ đầy đủ; còn 能私人定制路线 nên phương án “không thể đặt riêng” sai.",
   "words": [
    "应有尽有",
    "定制"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói.",
 "items": [
  {
   "scene": "Mẹ muốn em thi công chức, còn em muốn làm thiết kế đồ hoạ tự do.",
   "a": {
    "sp": "Mẹ",
    "zh": "做自由职业朝不保夕的，还是考公务员稳当。",
    "vn": "Làm nghề tự do bấp bênh lắm, thi công chức vẫn chắc ăn hơn."
   },
   "need": [
    "Dùng 所谓的……只是……而已",
    "Thuyết phục mẹ bằng lý do cụ thể"
   ],
   "sample": "妈，您说的也不尽然。所谓的“不稳定”，只是每个月的收入不一样而已。我已经有好几个固定客户了，您就让我试一年吧。",
   "sampleVn": "Mẹ ơi, mẹ nói cũng không hẳn đâu. Cái gọi là “không ổn định” chẳng qua là thu nhập mỗi tháng không giống nhau thôi. Con đã có mấy khách hàng quen rồi, mẹ cho con thử một năm nhé.",
   "tip": "Nói với mẹ: mềm mỏng, đưa lý do cụ thể, xin “thử một năm”; ôn 不尽然 (顶石 Bài 2).",
   "samplePy": "Mā, nín shuō de yě bújìnrán. Suǒwèi de “bù wěndìng”, zhǐshì měi ge yuè de shōurù bù yíyàng éryǐ. Wǒ yǐjīng yǒu hǎojǐ gè gùdìng kèhù le, nín jiù ràng wǒ shì yì nián ba."
  },
  {
   "scene": "Bạn hỏi em kinh nghiệm chuẩn bị cho chuyến du lịch Trung Quốc tự túc đầu tiên.",
   "a": {
    "sp": "Bạn",
    "zh": "我第一次自己去中国旅游，你说我该怎么准备？",
    "vn": "Lần đầu mình tự đi du lịch Trung Quốc, cậu bảo mình nên chuẩn bị thế nào?"
   },
   "need": [
    "Dùng 攻略",
    "Dùng 顺着 hoặc 应有尽有"
   ],
   "sample": "你可以先在网上找几篇靠谱的旅游攻略，好的攻略从交通到住宿应有尽有。到了以后，顺着地铁线路玩，又方便又省钱。",
   "sampleVn": "Cậu có thể tìm trước vài bài kinh nghiệm du lịch đáng tin trên mạng, bài tốt thì từ đi lại đến chỗ ở có đủ cả. Đến nơi rồi thì cứ đi theo các tuyến tàu điện ngầm mà chơi, vừa tiện vừa tiết kiệm.",
   "tip": "Khuyên bạn bè: 你可以先……; 靠谱 = đáng tin (khẩu ngữ).",
   "samplePy": "Nǐ kěyǐ xiān zài wǎngshang zhǎo jǐ piān kàopǔ de lǚyóu gōnglüè, hǎo de gōnglüè cóng jiāotōng dào zhùsù yīngyǒu-jìnyǒu. Dào le yǐhòu, shùnzhe dìtiě xiànlù wán, yòu fāngbiàn yòu shěng qián."
  },
  {
   "scene": "Trong cuộc họp, trưởng phòng hỏi em tình hình doanh số quý này.",
   "a": {
    "sp": "Trưởng phòng",
    "zh": "这个季度的销售情况怎么样？",
    "vn": "Tình hình doanh số quý này thế nào?"
   },
   "need": [
    "Dùng 呈现……态势",
    "Dùng 尤以……为最"
   ],
   "sample": "总体来看，本季度销售额呈现稳步上升的态势，各条产品线都有增长，尤以线上渠道为最。",
   "sampleVn": "Nhìn chung, doanh số quý này có xu thế tăng đều, dòng sản phẩm nào cũng tăng, trong đó kênh online tăng nhiều nhất.",
   "tip": "Báo cáo trong cuộc họp: văn trang trọng, có 总体来看, 本季度.",
   "samplePy": "Zǒngtǐ lái kàn, běn jìdù xiāoshòu é chéngxiàn wěnbù shàngshēng de tàishì, gè tiáo chǎnpǐn xiàn dōu yǒu zēngzhǎng, yóu yǐ xiàn shàng qúdào wéi zuì."
  },
  {
   "scene": "Chú hàng xóm chê nghề streamer của em là “không ra gì”.",
   "a": {
    "sp": "Chú hàng xóm",
    "zh": "整天对着手机说话，这也算工作？",
    "vn": "Suốt ngày nói chuyện với cái điện thoại, thế mà cũng gọi là công việc à?"
   },
   "need": [
    "Dùng 看似……实则 hoặc 并非",
    "Giải thích lịch sự"
   ],
   "sample": "叔叔，当主播看似轻松，实则每场直播前都要选品、写脚本、试用产品，下了播还要复盘，并非只是聊聊天那么简单。",
   "sampleVn": "Chú ơi, làm streamer nhìn thì nhàn, thật ra trước mỗi buổi live phải chọn hàng, viết kịch bản, dùng thử sản phẩm, xong buổi còn phải rút kinh nghiệm, đâu chỉ là ngồi tán gẫu đơn giản vậy.",
   "tip": "Với người lớn tuổi: gọi 叔叔, giọng nhẹ nhàng; ôn 看似……实则 (Bài 15), 并非 (Bài 1).",
   "samplePy": "Shūshu, dāng zhǔbō kànsì qīngsōng, shí zé měi chǎng zhíbō qián dōu yào xuǎnpǐn, xiě jiǎo běn, shì yòng chǎnpǐn, xià le bō hái yào fùpán, bìngfēi zhǐshì liáo liáotiān nàme jiǎndān."
  },
  {
   "scene": "Em họ vừa tốt nghiệp, báo tin quyết định khởi nghiệp cùng bạn.",
   "a": {
    "sp": "Em họ",
    "zh": "我决定不找工作了，直接和同学一起创业！",
    "vn": "Em quyết không đi xin việc nữa, khởi nghiệp luôn với bạn!"
   },
   "need": [
    "Dùng 初生牛犊不怕虎",
    "Dùng 必将 hoặc 难关"
   ],
   "sample": "你们真是初生牛犊不怕虎！创业肯定会遇到一道又一道难关，但只要你们坚持下去，必将有所收获。",
   "sampleVn": "Các em đúng là nghé con không sợ hổ! Khởi nghiệp chắc chắn sẽ gặp hết ải này đến ải khác, nhưng chỉ cần các em kiên trì, ắt sẽ có thu hoạch.",
   "tip": "Vừa khen vừa nhắc khó khăn: thành ngữ khen + 一道又一道难关 + 必将.",
   "samplePy": "Nǐmen zhēnshì chūshēng niúdú bú pà hǔ! Chuàngyè kěndìng huì yùdào yí dào yòu yí dào nánguān, dàn zhǐyào nǐmen jiānchí xiàqu, bìjiāng yǒusuǒ shōuhuò."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài khoá là bài báo nên dùng nhiều từ văn viết (呈现……态势, 尤以……为最, 以……为导向, 必将, 渐成风气), xen vài câu khẩu ngữ sinh động (打游戏原来也是职业！, 弄短视频). Học cách chọn từ theo hoàn cảnh nhé.",
 "items": [
  {
   "scene": "Em viết phần kết quả của một bản báo cáo khảo sát.",
   "a": "调查显示，新职业从业者的收入呈现稳步上涨的态势。",
   "b": "我们问了一圈，干新工作的人钱越挣越多了。",
   "better": "a",
   "why": "Báo cáo cần văn viết, khách quan: 调查显示, 从业者, 呈现……态势. Câu b là khẩu ngữ (问了一圈, 钱越挣越多)."
  },
  {
   "scene": "Em nhắn tin khoe với bạn thân về chị họ.",
   "a": "本人表姐已转行从事直播行业，单场销售额达数万元。",
   "b": "我表姐转行当主播了，一晚上卖了好几万，太牛了！",
   "better": "b",
   "why": "Nhắn tin bạn thân → khẩu ngữ sinh động (当主播, 太牛了). Câu a giống thông cáo báo chí."
  },
  {
   "scene": "Em xin bố mẹ cho mình theo nghề mình thích.",
   "a": "爸，妈，我知道你们担心，可我真的很喜欢这一行，让我试试吧。",
   "b": "鉴于本人对该行业具有强烈的认同感，特申请从事此项工作。",
   "better": "a",
   "why": "Nói với bố mẹ cần tình cảm, tự nhiên. Câu b như đơn xin việc (鉴于本人, 特申请) — rất lạ khi nói trong nhà."
  },
  {
   "scene": "Em viết câu kết cho bài luận về nghề nghiệp tương lai.",
   "a": "综上所述，互联网领域必将成为催生新职业的土壤。",
   "b": "反正以后上网的工作会越来越多吧。",
   "better": "a",
   "why": "Bài luận dùng 综上所述, 必将, 催生, 土壤 trang trọng. Câu b quá khẩu ngữ, thiếu chắc chắn (反正……吧)."
  },
  {
   "scene": "Em viết dòng quảng cáo trên mạng xã hội cho dịch vụ thiết kế tour riêng.",
   "a": "本服务所含项目囊括机票、酒店等，现予以公告。",
   "b": "从机票到酒店，应有尽有！私人定制，说走就走！",
   "better": "b",
   "why": "Quảng cáo cần ngắn, có nhịp, hấp dẫn (应有尽有！说走就走！). Câu a giống văn bản hành chính (予以公告)."
  },
  {
   "scene": "Phỏng vấn xin việc, nhà tuyển dụng hỏi vì sao em chọn ngành này.",
   "a": "我选这一行主要是以兴趣为导向，希望将来能成为行业顶尖。",
   "b": "就是觉得好玩呗，别的也没想那么多。",
   "better": "a",
   "why": "Phỏng vấn cần nghiêm túc, có định hướng: 以兴趣为导向, 成为行业顶尖. Câu b tuỳ tiện (呗, 没想那么多)."
  }
 ]
};

var retellData = {
 "intro": "Kể lại nội dung bài khoá bằng lời của em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý, bấm ghi âm rồi nói liền một mạch khoảng 2–3 phút, dùng các từ gợi ý.",
 "outline": [
  {
   "step": "IG夺冠以后发生了什么？新职业为什么会大量出现？",
   "cue": "IG战队 · 2018英雄联盟全球总决赛冠军 · 一时间 · 媒体争相报道 · 打游戏也是职业 · 改革开放的浪潮 · 应运而生 · 得益于互联网飞速发展 · 需求多元化、专业化 · 催生新职业群体",
   "words": [
    "战队",
    "电竞",
    "争相",
    "伴随",
    "浪潮",
    "飞速",
    "催生"
   ]
  },
  {
   "step": "一场带货直播背后有哪些职业？作者怎么看“新”职业？",
   "cue": "李佳琦、薇娅 · 顶级流量主播 · 轮番登上热搜 · 吸金能力引人瞩目 · 五湖四海的专业人士 · 灯光师、试吃官、经纪人、客服、海外买手 · 五花八门 · 所谓的“新”职业只是……细分出来的结果而已",
   "words": [
    "顶级",
    "流量",
    "主播",
    "轮番",
    "吸金",
    "经纪人",
    "买手",
    "分众",
    "细分"
   ]
  },
  {
   "step": "韩小清做什么工作？新职业的收入怎么样？",
   "cue": "旅行发烧友 · 顺着这个思路 · 出售旅游攻略 · 全部囊括、应有尽有 · 私人定制渐成风气 · 老眼光：不是铁饭碗、朝不保夕 · 适龄劳动力转移 · 需求日趋个性化 · 水涨船高 · 《报告》：呈现稳步上涨的态势、赶超白领",
   "words": [
    "顺着",
    "攻略",
    "囊括",
    "定制",
    "风气",
    "适龄",
    "日趋",
    "呈现",
    "稳步",
    "态势",
    "赶超"
   ]
  },
  {
   "step": "选择新职业的年轻人要过哪一道难关？",
   "cue": "当下年轻人 · 薪水、稳定性不是最主要的考量点 · 传统就业观 · 得到父母理解是一道难关 · 刘轩：新媒体从业者、月入过万、家人反对、私企、公务员和事业单位",
   "words": [
    "抉择",
    "当下",
    "考量",
    "难关",
    "私企",
    "从业"
   ]
  },
  {
   "step": "“95后”的就业观有什么变化？",
   "cue": "职场新力量 · 折射出全新的时代心态 · 最向往的职业：网红、配音员、化妆师、游戏测评师、角色扮演玩家 · 和公务员、教师、国企职员相去甚远 · 46%选择海淘、自媒体、直播带货 · 尤以北、深、广为最",
   "words": [
    "折射",
    "测评",
    "玩家",
    "国企",
    "淘",
    "相去甚远"
   ]
  },
  {
   "step": "新职业人群对未来有什么打算？作者对未来有什么判断？",
   "cue": "强烈的认同感 · 清晰的规划 · 65.70%希望成为行业顶尖 · 转行仅1.13% · 热爱、有趣、自由 · 以兴趣为导向 · 初生牛犊不怕虎 · 颠覆职业性别传统 · 成为主力 · 数字经济产业链 · 逐年走高 · 必将成为催生新职业的土壤",
   "words": [
    "清晰",
    "顶尖",
    "转行",
    "导向",
    "颠覆",
    "主力",
    "产业链",
    "逐年",
    "走高",
    "土壤"
   ]
  }
 ],
 "checklist": [
  "Kể đủ 6 phần theo đúng trình tự bài báo chưa (IG vô địch → nghề sau buổi livestream → Hàn Tiểu Thanh và thu nhập nghề mới → cửa ải gia đình → quan niệm của “95后” → kế hoạch tương lai và nhận định của tác giả)?",
  "Có dùng đúng các con số then chốt (11月3日 / 2018, 46%, 65.70%, 1.13%, 月入过万) không?",
  "Đã dùng ít nhất 4 điểm ngữ pháp (一时间, 所谓的……只是……而已, 顺着, 渐成风气, 呈现……态势, 过一道难关, 相去甚远, 尤以……为最, 以……为导向, 必将) chưa?",
  "Có dùng ít nhất 3 thành ngữ (应运而生, 引人瞩目, 五湖四海, 五花八门, 应有尽有, 朝不保夕, 初生牛犊不怕虎) không?",
  "Có nêu được nhận định ở câu cuối (互联网领域必将成为催生新职业的土壤) không?",
  "Có kể bằng LỜI MÌNH, nói liền mạch, không đọc thuộc lòng không?"
 ]
};

// ══════════════════════════════════════════
// SGK · 趁热打铁 (tr. PDF 250–252) — sách KHÔNG có đáp án: đáp án tự giải, cô giáo duyệt
// ══════════════════════════════════════════
var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "选词填空（趁热打铁 一）",
  "vn": "Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "tu": [
   "催生",
   "规划",
   "稳步",
   "抉择",
   "测评",
   "认同",
   "顶级"
  ],
  "cau": [
   {
    "s": "面对危机，总经理果断的＿＿，给企业带来了发展的新契机。",
    "dap": [
     "抉择"
    ],
    "giai": "果断的 + danh từ → 果断的抉择 (lựa chọn quả quyết). Sách xếp 抉择 là danh từ; “đứng trước khủng hoảng” là lúc phải đưa ra lựa chọn hệ trọng — đúng sắc thái của 抉择."
   },
   {
    "s": "跨境电商发展迅速，这＿＿了企业对高端电子商务人才的需求。",
    "dap": [
     "催生"
    ],
    "giai": "Chủ ngữ là một hiện tượng (跨境电商发展迅速) + 催生了 + nhu cầu mới — đúng khung của bài khoá (催生了一大批新职业群体)."
   },
   {
    "s": "工厂引进新技术和新的管理方法之后，近几个月产品产量＿＿提升。",
    "dap": [
     "稳步"
    ],
    "giai": "稳步 + động từ hai âm tiết (提升) làm trạng ngữ, không cần 地: sản lượng tăng đều đặn, vững chắc."
   },
   {
    "s": "小米品牌赢得了国内外客户的广泛＿＿，在市场上拥有了相当高的知名度。",
    "dap": [
     "认同"
    ],
    "giai": "赢得了 + ……的广泛认同 = nhận được sự đồng tình / công nhận rộng rãi. 认同 ở đây làm danh từ (bài khoá: 强烈的认同感)."
   },
   {
    "s": "在这次鉴定中，多国＿＿专家辛苦工作了一周的时间才下定论，从中我们可以看出专家们的慎重态度。",
    "dap": [
     "顶级"
    ],
    "giai": "顶级 là thuộc tính từ, đứng trước danh từ: 顶级专家 = chuyên gia hàng đầu."
   },
   {
    "s": "尽管苹果iPhone新机10月23日才正式开售，但许多媒体已经抢先拿到样机，并对它们进行了＿＿。",
    "dap": [
     "测评"
    ],
    "giai": "对 + N + 进行了测评 = tiến hành đánh giá (review) sản phẩm — truyền thông nhận máy mẫu trước để review."
   },
   {
    "s": "我们不要把精力全放在微不足道的小事上，而要从大局出发，大处着眼，要有长远＿＿。",
    "dap": [
     "规划"
    ],
    "giai": "长远规划 = kế hoạch lâu dài; đối với 微不足道的小事 (chuyện vặt) và 从大局出发 (xuất phát từ đại cục). 规划 là từ của bài khoá (清晰的规划, 路线规划)."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "选择最合适的词语填空（趁热打铁 二）",
  "vn": "Chọn từ thích hợp nhất điền vào chỗ trống. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "cau": [
   {
    "s": "根据客户的“信誉”不同，银行可提供不同额度的信用卡，从千余元的普通卡到数万元的“金卡”，（　）、品种繁多。",
    "opts": [
     "A. 应有尽有",
     "B. 朝不保夕",
     "C. 五湖四海",
     "D. 五花八门"
    ],
    "ans": 0,
    "giai": "Khung 从 A 到 B + 应有尽有 (từ thẻ thường hơn nghìn tệ đến “thẻ vàng” mấy vạn tệ, loại nào cũng có). Phía sau đã có 品种繁多 (chủng loại phong phú) nên vế trống nhấn sự ĐẦY ĐỦ → 应有尽有. 五花八门 trùng nghĩa với 品种繁多 và hơi mang ý lộn xộn, không hợp văn giới thiệu dịch vụ ngân hàng; 朝不保夕 = bấp bênh; 五湖四海 = khắp nơi (nơi chốn)."
   },
   {
    "s": "未来一周，大雾、雨雪天气将在我国东部（　）登场，给公路、民航、铁路等运输行业带来巨大的压力。",
    "opts": [
     "A. 轮番",
     "B. 争相",
     "C. 争先",
     "D. 顶尖"
    ],
    "ans": 0,
    "giai": "Nhiều loại thời tiết (大雾、雨雪) nối tiếp nhau xuất hiện dồn dập → 轮番登场 (khung 轮番 + V của sách). 争相 / 争先 = tranh nhau, giành trước — dùng cho chủ thể “có ý muốn” (người, tổ chức), không hợp thời tiết xấu; 顶尖 là tính từ (giỏi nhất), không làm trạng ngữ."
   },
   {
    "s": "此种创新疗法，可说是完全（　）了传统的药物治疗，其优势不言而喻。",
    "opts": [
     "A. 囊括",
     "B. 规划",
     "C. 海淘",
     "D. 颠覆"
    ],
    "ans": 3,
    "giai": "完全颠覆了传统的…… = đảo lộn hoàn toàn cách điều trị truyền thống (颠覆 = khác hẳn truyền thống, như 颠覆职业性别传统 trong bài). 囊括 = bao trọn; 规划 = lập kế hoạch; 海淘 = mua hàng nước ngoài qua mạng."
   },
   {
    "s": "热情是强大的动力，能（　）我们乐观的斗志和顽强的毅力。",
    "opts": [
     "A. 滋生",
     "B. 催生",
     "C. 日趋",
     "D. 细分"
    ],
    "ans": 1,
    "giai": "催生 = thúc đẩy cái mới (thường tích cực) ra đời: nhiệt huyết “sinh ra” ý chí lạc quan và nghị lực bền bỉ. 滋生 = nảy sinh, sinh sôi — thường đi với điều XẤU (滋生细菌, 滋生腐败), không hợp với 乐观的斗志; 日趋 là phó từ; 细分 = chia nhỏ."
   },
   {
    "s": "他知识丰富，能言善辩，是我们班这次辩论比赛的（　）。",
    "opts": [
     "A. 主角",
     "B. 主力",
     "C. 主张",
     "D. 主导"
    ],
    "ans": 1,
    "giai": "Trong một đội thi (我们班), người kiến thức rộng, ăn nói giỏi là lực lượng nòng cốt → 主力 (như 主力队员). 主角 = nhân vật chính của phim, truyện, sự kiện — nói về vai trò trên “sân khấu” chứ không về sức mạnh của đội; 主张 = chủ trương (quan điểm); 主导 = chủ đạo (động từ / tính từ: 起主导作用)."
   }
  ]
 },
 {
  "kieu": "gx",
  "de": "用所给的词语和句型回答问题（趁热打铁 三）",
  "vn": "Dùng từ ngữ và mẫu câu cho sẵn trả lời câu hỏi. Đây là câu hỏi mở — sách không in đáp án; dưới đây là câu trả lời mẫu, em diễn đạt khác vẫn được nếu dùng đúng cấu trúc.",
  "cau": [
   {
    "s": "在你看来，数字经济发展给大学生就业创造了哪些机会？",
    "tu": "一时间……",
    "dap": "在我看来，数字经济给大学生创造了很多新的就业机会，比如短视频剪辑、直播运营、数据分析、网店客服等。前几年，直播带货突然火了起来，一时间，各大平台都在招聘主播和运营人员，不少刚毕业的大学生就是这样找到了第一份工作。",
    "giai": "Kể ra vài cơ hội cụ thể, rồi dùng 一时间 SAU một sự kiện (直播带货突然火了起来) để nói hệ quả lan rất nhanh (各大平台都在招聘…) — điểm ngữ pháp 1."
   },
   {
    "s": "收入是不是左右新职业从业者职业选择的主要因素？",
    "tu": "以……为",
    "dap": "我觉得收入并不是左右他们选择的最主要因素。就像课文里说的，很多新职业从业者以兴趣为导向，以“热爱”“有趣”“自由”为标准来选择工作。当然，收入也很重要，但对他们来说，能不能做自己喜欢的事才是第一位的。",
    "giai": "以……为导向 / 以……为标准 (điểm 9); dẫn số liệu, ý của bài khoá làm bằng chứng. 左右 ở đề bài là động từ: chi phối."
   },
   {
    "s": "你觉得，你们国家的年轻人和上一辈人的就业观一样吗？",
    "tu": "和……相去甚远 / 相去不远",
    "dap": "我觉得不太一样。在越南，很多父母那一辈人认为，在国家机关或者国企工作才是“铁饭碗”，最重要的是稳定；可是现在不少年轻人更愿意去外企、自己创业，或者做自由职业，他们的就业观和上一辈人相去甚远。不过，在“希望工作有前途、收入有保障”这一点上，两代人的想法其实相去不远。",
    "giai": "Dùng cả hai vế: khác xa ở quan niệm “bát cơm sắt”, nhưng gần nhau ở mong muốn có tương lai, thu nhập (điểm 7). Nói về Việt Nam bằng 很多 / 不少 để tránh khái quát."
   },
   {
    "s": "现在大学生选择职业可能会考虑哪些因素？",
    "tu": "尤以……为最",
    "dap": "现在大学生选择职业时会考虑很多因素，比如收入、工作地点、发展空间、工作和生活能不能平衡，还有自己是不是感兴趣等等，其中尤以发展空间为最。很多人觉得，刚毕业时工资低一点没关系，只要能学到东西、有晋升的机会就值得。",
    "giai": "Liệt kê các yếu tố trước, rồi mới dùng 其中尤以……为最 chọn ra yếu tố nổi bật nhất (điểm 8)."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语或成语填空（趁热打铁 四）",
  "vn": "Dùng từ ngữ hoặc thành ngữ cho sẵn điền vào đoạn văn (tóm tắt lại bài khoá). Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "tu": [
   "应运而生",
   "飞速",
   "朝不保夕",
   "颠覆",
   "初生牛犊不怕虎",
   "导向"
  ],
  "cau": [
   {
    "s": "近年来，得益于互联网的＿＿发展，都市人消费需求日益多元化，五花八门的新职业＿＿。",
    "dap": [
     "飞速",
     "应运而生"
    ],
    "giai": "① 飞速 + 发展 (bài khoá: 得益于全球互联网的飞速发展). ② Chủ ngữ là cái mới ra đời (新职业) + 应运而生 — thành ngữ không mang tân ngữ, đứng cuối câu."
   },
   {
    "s": "用老眼光来看，新职业不是“铁饭碗”，而且收入普遍处于中低水平，此类职业＿＿，随时可能失业。",
    "dap": [
     "朝不保夕"
    ],
    "giai": "Đối lập với “铁饭碗” và đi trước 随时可能失业 → 朝不保夕 (bấp bênh, sáng không lo nổi tối)."
   },
   {
    "s": "然而，随着我国大量适龄劳动力从制造业向服务业转移，以及在消费升级背景下消费者的需求日趋多样化，新职业人群的收入也在水涨船高。越来越多的年轻人以兴趣为＿＿，坚持自我，甚至＿＿了职业性别传统，成为新兴职业的主力，可谓是“＿＿”。",
    "dap": [
     "导向",
     "颠覆",
     "初生牛犊不怕虎"
    ],
    "giai": "③ 以……为导向 (điểm 9). ④ 颠覆了 + 传统 = phá vỡ truyền thống. ⑤ Sau 可谓是 và trong ngoặc kép là một thành ngữ nhận xét người trẻ dám làm → 初生牛犊不怕虎."
   }
  ]
 }
];

