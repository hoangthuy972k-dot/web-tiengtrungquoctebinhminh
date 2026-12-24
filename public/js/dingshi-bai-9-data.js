// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 9: “塑战”能否速决？ (“Cuộc chiến với nhựa” liệu có thể đánh nhanh thắng nhanh?)
// 第3单元 环保篇 · 课文三 · Nguồn: 顶石中文 (tr. PDF 111–121) + 学以致用 đơn vị 3 (新闻报告, 从句段到篇章 · 问卷调查报告, 明察暗访, 研究报告, 建言献策（二）, 辩论三)
// 40 từ mới (* = từ mở rộng) · 20 điểm ngữ pháp (10 重点句型与词汇 + 10 成语/惯用语) · 4 phần 趁热打铁 + 1 phần 范文填空
// Ôn xoáy ốc: ví dụ và bài tập lồng ngữ pháp 顶石 Bài 1–8 (可谓, 按说, 未免, 并非, 无论如何, 越发, 不妨, 乃至, 一则……二则, 话又说回来, 何苦, 无非, 当务之急, 鉴于, 由此可见, 说白了, 说到底…)
// SINH bằng script từ bản soạn — sách không có đáp án: mọi đáp án là đáp án tự giải
// ══════════════════════════════════════════

var vocabData = [
 {
  "n": 1,
  "zh": "誉",
  "py": "yù",
  "pos": "Động từ",
  "vn": "khen ngợi, ca tụng (thường dùng trong 被誉为)",
  "hv": "dự",
  "em": "🏅",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 称赞 — khen ngợi, ca tụng. Chữ này gặp trong từ quen thuộc 荣誉 (vinh dự), 信誉 (uy tín), 名誉 (danh dự).",
   "Trong tiếng Trung hiện đại, 誉 hầu như không đứng một mình mà nằm trong khung VĂN VIẾT 被誉为 + danh hiệu = “được mệnh danh là, được ca ngợi là”. Hán Việt là “dự” (như “danh dự”), đừng nhầm với 预 (dự báo)."
  ],
  "usage": "Gần như luôn dùng trong khung 被誉为…… / 被誉为……之一 (được mệnh danh là …). Văn viết, báo chí, giới thiệu. Xem điểm ngữ pháp 被誉为.",
  "collo": [
   "被誉为",
   "被誉为……之父",
   "被誉为……之一",
   "享誉世界"
  ],
  "ex_zh": "塑料被誉为人类最伟大的发明之一。",
  "ex_py": "Sùliào bèi yù wéi rénlèi zuì wěidà de fāmíng zhīyī.",
  "ex_vn": "Nhựa được mệnh danh là một trong những phát minh vĩ đại nhất của loài người.",
  "exList": [
   {
    "zh": "塑料被誉为人类最伟大的发明之一。",
    "py": "Sùliào bèi yù wéi rénlèi zuì wěidà de fāmíng zhīyī.",
    "vn": "Nhựa được mệnh danh là một trong những phát minh vĩ đại nhất của loài người."
   },
   {
    "zh": "他被誉为计算机之父。",
    "py": "Tā bèi yù wéi jìsuànjī zhī fù.",
    "vn": "Ông được tôn vinh là cha đẻ của máy tính. (Ví dụ trong 生词表)"
   },
   {
    "zh": "这座小城因盛产丝绸，被誉为“丝绸之乡”。",
    "py": "Zhè zuò xiǎochéng yīn shèngchǎn sīchóu, bèi yù wéi “sīchóu zhī xiāng”.",
    "vn": "Thị trấn nhỏ này nhờ sản xuất nhiều tơ lụa nên được mệnh danh là “quê hương tơ lụa”."
   }
  ],
  "colloFull": [
   {
    "zh": "被誉为",
    "py": "bèi yù wéi",
    "vn": "được mệnh danh là"
   },
   {
    "zh": "被誉为……之父",
    "py": "bèi yù wéi…… zhī fù",
    "vn": "được tôn là cha đẻ của …"
   },
   {
    "zh": "被誉为……之一",
    "py": "bèi yù wéi…… zhīyī",
    "vn": "được ca ngợi là một trong những …"
   },
   {
    "zh": "享誉世界",
    "py": "xiǎngyù shìjiè",
    "vn": "nổi tiếng khắp thế giới"
   },
   {
    "zh": "誉满全球",
    "py": "yù mǎn quánqiú",
    "vn": "tiếng tăm vang khắp toàn cầu"
   }
  ],
  "patterns": [
   {
    "s": "A 被誉为 B",
    "m": "A được mệnh danh là B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hạ Long được mệnh danh là một trong những kỳ quan thiên nhiên đẹp nhất thế giới.",
    "answer": "下龙湾被誉为世界上最美的自然奇观之一。",
    "answerPy": "Xiàlóng Wān bèi yù wéi shìjiè shàng zuì měi de zìrán qíguān zhīyī.",
    "note": "被誉为……之一 — danh hiệu đặt sau 誉为, có 之一 khi là “một trong những”.",
    "pair": "被誉为……之一"
   },
   {
    "promptLang": "vi",
    "prompt": "Bà ấy được ca ngợi là “người mẹ của trẻ em vùng núi”, có thể nói là thực xứng với danh.",
    "answer": "她被誉为“山区孩子的母亲”，可谓名副其实。",
    "answerPy": "Tā bèi yù wéi “shānqū háizi de mǔqīn”, kěwèi míngfùqíshí.",
    "note": "Ôn 可谓 (顶石 Bài 3) — sau danh hiệu thêm lời đánh giá.",
    "pair": "被誉为……，可谓……"
   }
  ]
 },
 {
  "n": 2,
  "zh": "渗透",
  "py": "shèntòu",
  "pos": "Động từ",
  "vn": "thấm vào; (nghĩa bóng) len lỏi, thâm nhập dần",
  "hv": "thẩm thấu",
  "em": "💧",
  "lesson": 1,
  "explain": [
   "Nghĩa đen: chất lỏng thấm dần qua vật (污水渗透到地下水源 — nước thải ngấm xuống mạch nước ngầm). Hán Việt “thẩm thấu” trùng nghĩa với tiếng Việt.",
   "Sách giải nghĩa: 比喻某物逐渐进入并向其他方面扩展，多用于抽象事物 — (nghĩa bóng) một thứ dần dần đi vào rồi lan ra các mặt khác, thường nói về cái trừu tượng: tư tưởng, ý thức, văn hoá… Tiếng Việt dịch “len lỏi, thâm nhập, ngấm vào”."
  ],
  "usage": "Hay gặp: 渗透到……(的方方面面 / 各个方面), 思想渗透, 意识渗透, 汗水渗透了衣服. Nghĩa bóng dùng nhiều trong văn viết.",
  "collo": [
   "渗透到生活的方方面面",
   "思想渗透",
   "意识渗透",
   "汗水渗透了衣服"
  ],
  "ex_zh": "塑料已经渗透到我们衣食住行的方方面面。",
  "ex_py": "Sùliào yǐjīng shèntòu dào wǒmen yīshí zhùxíng de fāngfāng miànmiàn.",
  "ex_vn": "Nhựa đã len lỏi vào mọi mặt ăn, mặc, ở, đi lại của chúng ta.",
  "exList": [
   {
    "zh": "塑料已经渗透到我们衣食住行的方方面面。",
    "py": "Sùliào yǐjīng shèntòu dào wǒmen yīshí zhùxíng de fāngfāng miànmiàn.",
    "vn": "Nhựa đã len lỏi vào mọi mặt ăn, mặc, ở, đi lại của chúng ta."
   },
   {
    "zh": "短视频正在悄悄地渗透进老年人的日常生活。",
    "py": "Duǎn shìpín zhèngzài qiāoqiāo de shèntòu jìn lǎoniánrén de rìcháng shēnghuó.",
    "vn": "Video ngắn đang lặng lẽ len lỏi vào cuộc sống hằng ngày của người cao tuổi."
   },
   {
    "zh": "雨水顺着墙缝渗透进来，把墙皮泡坏了。",
    "py": "Yǔshuǐ shùnzhe qiángfèng shèntòu jìnlai, bǎ qiángpí pào huài le.",
    "vn": "Nước mưa theo khe tường thấm vào, làm lớp vữa tường bị ngấm hỏng."
   }
  ],
  "colloFull": [
   {
    "zh": "渗透到生活的方方面面",
    "py": "shèntòu dào shēnghuó de fāngfāng miànmiàn",
    "vn": "len lỏi vào mọi mặt của cuộc sống"
   },
   {
    "zh": "思想渗透",
    "py": "sīxiǎng shèntòu",
    "vn": "sự thâm nhập của tư tưởng"
   },
   {
    "zh": "意识渗透",
    "py": "yìshí shèntòu",
    "vn": "ý thức ngấm dần vào"
   },
   {
    "zh": "汗水渗透了衣服",
    "py": "hànshuǐ shèntòu le yīfu",
    "vn": "mồ hôi thấm ướt áo"
   },
   {
    "zh": "文化渗透",
    "py": "wénhuà shèntòu",
    "vn": "sự xâm nhập văn hoá"
   }
  ],
  "patterns": [
   {
    "s": "A 渗透到 B（的方方面面）",
    "m": "A len lỏi vào (mọi mặt của) B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tiếng lóng trên mạng đã len lỏi vào cách nói chuyện thường ngày của giới trẻ.",
    "answer": "网络流行语已经渗透到年轻人日常的说话方式中。",
    "answerPy": "Wǎngluò liúxíng yǔ yǐjīng shèntòu dào niánqīngrén rìcháng de shuōhuà fāngshì zhōng.",
    "note": "渗透到 + nơi chốn trừu tượng + 中.",
    "pair": "渗透到……中"
   },
   {
    "promptLang": "vi",
    "prompt": "Ý thức bảo vệ môi trường nên được lồng ghép vào từng tiết học, chứ không chỉ dạy trong một buổi.",
    "answer": "环保意识应该渗透到每一堂课中，而不只是在一次活动中讲讲。",
    "answerPy": "Huánbǎo yìshí yīnggāi shèntòu dào měi yì táng kè zhōng, ér bù zhǐshì zài yí cì huódòng zhōng jiǎngjiang.",
    "note": "Đối lập 而不只是 — gần với 不只是……，更是…… (顶石 Bài 1).",
    "pair": "渗透到……，而不只是……"
   }
  ]
 },
 {
  "n": 3,
  "zh": "进程",
  "py": "jìnchéng",
  "pos": "Danh từ",
  "vn": "tiến trình, quá trình phát triển",
  "hv": "tiến trình",
  "em": "⏩",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 事物变化或进行的过程 — quá trình sự vật biến đổi hoặc diễn ra. Hán Việt “tiến trình” trùng nghĩa.",
   "So với 过程 (quá trình, dùng cả việc nhỏ), 进程 thiên về quá trình LỚN, có hướng phát triển: 历史进程, 城市化进程, 和平进程, 会议进程. Văn viết."
  ],
  "usage": "Hay gặp: 在……的进程中, 推动……进程, 加快……进程, 历史进程, 文明进程, 会议进程, 比赛进程.",
  "collo": [
   "文明的进程",
   "推动……进程",
   "加快城市化进程",
   "会议进程"
  ],
  "ex_zh": "塑料在当今人类文明的进程中扮演着举足轻重的角色。",
  "ex_py": "Sùliào zài dāngjīn rénlèi wénmíng de jìnchéng zhōng bànyǎn zhe jǔzú qīngzhòng de juésè.",
  "ex_vn": "Trong tiến trình văn minh nhân loại ngày nay, nhựa đóng vai trò hết sức quan trọng.",
  "exList": [
   {
    "zh": "塑料在当今人类文明的进程中扮演着举足轻重的角色。",
    "py": "Sùliào zài dāngjīn rénlèi wénmíng de jìnchéng zhōng bànyǎn zhe jǔzú qīngzhòng de juésè.",
    "vn": "Trong tiến trình văn minh nhân loại ngày nay, nhựa đóng vai trò hết sức quan trọng."
   },
   {
    "zh": "一场突如其来的大雨打乱了比赛的进程。",
    "py": "Yì chǎng tūrú qílái de dàyǔ dǎluàn le bǐsài de jìnchéng.",
    "vn": "Một trận mưa lớn bất ngờ đã làm gián đoạn diễn biến trận đấu."
   },
   {
    "zh": "互联网大大加快了全球化的进程。",
    "py": "Hùliánwǎng dàdà jiākuài le quánqiúhuà de jìnchéng.",
    "vn": "Internet đã đẩy nhanh rất nhiều tiến trình toàn cầu hoá."
   }
  ],
  "colloFull": [
   {
    "zh": "文明的进程",
    "py": "wénmíng de jìnchéng",
    "vn": "tiến trình văn minh"
   },
   {
    "zh": "推动……进程",
    "py": "tuīdòng…… jìnchéng",
    "vn": "thúc đẩy tiến trình …"
   },
   {
    "zh": "加快城市化进程",
    "py": "jiākuài chéngshìhuà jìnchéng",
    "vn": "đẩy nhanh tiến trình đô thị hoá"
   },
   {
    "zh": "会议进程",
    "py": "huìyì jìnchéng",
    "vn": "diễn tiến cuộc họp"
   },
   {
    "zh": "比赛进程",
    "py": "bǐsài jìnchéng",
    "vn": "diễn biến trận đấu"
   }
  ],
  "patterns": [
   {
    "s": "在 + N 的进程中",
    "m": "trong tiến trình của N"
   },
   {
    "s": "推动 / 加快 + N + 进程",
    "m": "thúc đẩy / đẩy nhanh tiến trình N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trong tiến trình đô thị hoá, rất nhiều làng cổ đã biến mất.",
    "answer": "在城市化的进程中，许多古村落消失了。",
    "answerPy": "Zài chéngshìhuà de jìnchéng zhōng, xǔduō gǔ cūnluò xiāoshī le.",
    "note": "在……的进程中 làm trạng ngữ đầu câu.",
    "pair": "在……的进程中"
   },
   {
    "promptLang": "vi",
    "prompt": "Lẽ ra công nghệ mới phải đẩy nhanh tiến trình cải cách, ai ngờ lại làm chậm nó.",
    "answer": "按说新技术应该加快改革的进程，没想到反倒拖慢了它。",
    "answerPy": "Ànshuō xīn jìshù yīnggāi jiākuài gǎigé de jìnchéng, méi xiǎngdào fǎndào tuō màn le tā.",
    "note": "Ôn 按说 + 反倒 (顶石 Bài 1).",
    "pair": "加快……进程"
   }
  ]
 },
 {
  "n": 4,
  "zh": "瞬间",
  "py": "shùnjiān",
  "pos": "Danh từ",
  "vn": "trong nháy mắt, khoảnh khắc",
  "hv": "thuấn gian",
  "em": "⚡",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 转眼之间 — trong chớp mắt (瞬 = chớp mắt). Chỉ khoảng thời gian cực ngắn.",
   "Làm trạng ngữ (瞬间爆炸, 瞬间消失, 瞬间明白了) hoặc danh từ (那一瞬间, 精彩瞬间 = khoảnh khắc đẹp). Gần nghĩa 一下子 (khẩu ngữ), 刹那 (văn chương)."
  ],
  "usage": "Hay gặp: 瞬间 + V (瞬间爆炸 / 消失 / 改变), 那一瞬间, 在……的瞬间, 精彩瞬间, 难忘的瞬间.",
  "collo": [
   "瞬间爆炸",
   "那一瞬间",
   "精彩瞬间",
   "瞬间消失"
  ],
  "ex_zh": "近年来随着社会的快速发展，塑料垃圾产出量瞬间爆炸。",
  "ex_py": "Jìnnián lái suízhe shèhuì de kuàisù fāzhǎn, sùliào lājī chǎnchūliàng shùnjiān bàozhà.",
  "ex_vn": "Những năm gần đây cùng với sự phát triển nhanh của xã hội, lượng rác nhựa thải ra bùng nổ trong chớp mắt.",
  "exList": [
   {
    "zh": "近年来随着社会的快速发展，塑料垃圾产出量瞬间爆炸。",
    "py": "Jìnnián lái suízhe shèhuì de kuàisù fāzhǎn, sùliào lājī chǎnchūliàng shùnjiān bàozhà.",
    "vn": "Những năm gần đây cùng với sự phát triển nhanh của xã hội, lượng rác nhựa thải ra bùng nổ trong chớp mắt."
   },
   {
    "zh": "看到妈妈的那一瞬间，孩子委屈得哭了出来。",
    "py": "Kàndào māma de nà yíshùnjiān, háizi wěiqu de kū le chūlai.",
    "vn": "Khoảnh khắc nhìn thấy mẹ, đứa bé tủi thân oà khóc."
   },
   {
    "zh": "这张照片记录了冠军冲过终点的精彩瞬间。",
    "py": "Zhè zhāng zhàopiàn jìlù le guànjūn chōng guò zhōngdiǎn de jīngcǎi shùnjiān.",
    "vn": "Bức ảnh này ghi lại khoảnh khắc ấn tượng nhà vô địch lao qua vạch đích."
   }
  ],
  "colloFull": [
   {
    "zh": "瞬间爆炸",
    "py": "shùnjiān bàozhà",
    "vn": "bùng nổ trong chớp mắt"
   },
   {
    "zh": "那一瞬间",
    "py": "nà yíshùnjiān",
    "vn": "khoảnh khắc ấy"
   },
   {
    "zh": "精彩瞬间",
    "py": "jīngcǎi shùnjiān",
    "vn": "khoảnh khắc ấn tượng"
   },
   {
    "zh": "瞬间消失",
    "py": "shùnjiān xiāoshī",
    "vn": "biến mất trong nháy mắt"
   },
   {
    "zh": "在……的瞬间",
    "py": "zài…… de shùnjiān",
    "vn": "vào khoảnh khắc …"
   }
  ],
  "patterns": [
   {
    "s": "瞬间 + V",
    "m": "(làm gì) trong chớp mắt"
   },
   {
    "s": "在……的瞬间",
    "m": "vào khoảnh khắc …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tin này vừa đăng lên mạng, lượt xem đã bùng nổ trong chớp mắt.",
    "answer": "这条消息一发到网上，点击量瞬间爆炸。",
    "answerPy": "Zhè tiáo xiāoxi yì fādào wǎngshang, diǎnjīliàng shùnjiān bàozhà.",
    "note": "一……就 / 一……, 瞬间 + V; 点击量 = lượt xem.",
    "pair": "瞬间爆炸"
   },
   {
    "promptLang": "vi",
    "prompt": "Khoảnh khắc mở bức thư ra, tôi bỗng nhiên hiểu ra tất cả, chẳng trách mẹ cứ giấu tôi.",
    "answer": "在打开信的瞬间，我一下子全明白了，怪不得妈妈一直瞒着我。",
    "answerPy": "Zài dǎkāi xìn de shùnjiān, wǒ yíxiàzi quán míngbai le, guàibude māma yìzhí mán zhe wǒ.",
    "note": "在……的瞬间 + 怪不得 (lý do được làm rõ).",
    "pair": "在……的瞬间"
   }
  ]
 },
 {
  "n": 5,
  "zh": "双刃剑",
  "py": "shuāngrènjiàn",
  "pos": "Danh từ",
  "vn": "con dao hai lưỡi",
  "hv": "song nhận kiếm",
  "em": "🗡️",
  "lesson": 1,
  "explain": [
   "Nghĩa đen: thanh kiếm hai mặt đều có lưỡi (刃 = lưỡi dao).",
   "Sách giải nghĩa: 用来形容事情的双重影响性，既有利也有弊 — ví việc gì vừa có lợi vừa có hại. Tiếng Việt có đúng thành ngữ “con dao hai lưỡi”. Thường đi với lượng từ 把: 是一把双刃剑."
  ],
  "usage": "Khung cố định: A 是一把（“）双刃剑（”）, 既……也/又…… Hay nói về công nghệ, mạng xã hội, quyền lực, tiền bạc. (từ mở rộng *)",
  "collo": [
   "一把双刃剑",
   "权力是一把双刃剑",
   "科技是双刃剑",
   "双刃剑效应"
  ],
  "ex_zh": "科学技术是一把“双刃剑”。",
  "ex_py": "Kēxué jìshù shì yì bǎ “shuāngrènjiàn”.",
  "ex_vn": "Khoa học kỹ thuật là một “con dao hai lưỡi”.",
  "exList": [
   {
    "zh": "科学技术是一把“双刃剑”。",
    "py": "Kēxué jìshù shì yì bǎ “shuāngrènjiàn”.",
    "vn": "Khoa học kỹ thuật là một “con dao hai lưỡi”."
   },
   {
    "zh": "社交媒体是一把双刃剑，用得好能开阔眼界，用不好就会浪费时间。",
    "py": "Shèjiāo méitǐ shì yì bǎ shuāngrènjiàn, yòng de hǎo néng kāikuò yǎnjiè, yòng bù hǎo jiù huì làngfèi shíjiān.",
    "vn": "Mạng xã hội là con dao hai lưỡi: dùng tốt thì mở mang tầm mắt, dùng không khéo thì phí thời gian."
   },
   {
    "zh": "对年轻人来说，父母的高期望往往像一把双刃剑。",
    "py": "Duì niánqīngrén láishuō, fùmǔ de gāo qīwàng wǎngwǎng xiàng yì bǎ shuāngrènjiàn.",
    "vn": "Với người trẻ, kỳ vọng cao của cha mẹ thường giống một con dao hai lưỡi."
   }
  ],
  "colloFull": [
   {
    "zh": "一把双刃剑",
    "py": "yì bǎ shuāngrènjiàn",
    "vn": "một con dao hai lưỡi"
   },
   {
    "zh": "权力是一把双刃剑",
    "py": "quánlì shì yì bǎ shuāngrènjiàn",
    "vn": "quyền lực là con dao hai lưỡi"
   },
   {
    "zh": "科技是双刃剑",
    "py": "kējì shì shuāngrènjiàn",
    "vn": "khoa học kỹ thuật là con dao hai lưỡi"
   },
   {
    "zh": "双刃剑效应",
    "py": "shuāngrènjiàn xiàoyìng",
    "vn": "hiệu ứng con dao hai lưỡi"
   },
   {
    "zh": "像一把双刃剑",
    "py": "xiàng yì bǎ shuāngrènjiàn",
    "vn": "giống như con dao hai lưỡi"
   }
  ],
  "patterns": [
   {
    "s": "A 是一把双刃剑，既……也……",
    "m": "A là con dao hai lưỡi, vừa … vừa …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Quyền lực là con dao hai lưỡi.",
    "answer": "权力是一把双刃剑。",
    "answerPy": "Quánlì shì yì bǎ shuāngrènjiàn.",
    "note": "Ví dụ của 生词表; nhớ lượng từ 把.",
    "pair": "是一把双刃剑"
   },
   {
    "promptLang": "vi",
    "prompt": "Du lịch là con dao hai lưỡi: vừa đem lại thu nhập cho người dân, lại vừa có thể phá hoại môi trường.",
    "answer": "旅游业是一把双刃剑，既给当地人带来了收入，也可能破坏环境。",
    "answerPy": "Lǚyóuyè shì yì bǎ shuāngrènjiàn, jì gěi dāngdìrén dàilái le shōurù, yě kěnéng pòhuài huánjìng.",
    "note": "既……也…… giải thích hai mặt lợi – hại.",
    "pair": "双刃剑，既……也……"
   }
  ]
 },
 {
  "n": 6,
  "zh": "顽疾",
  "py": "wánjí",
  "pos": "Danh từ",
  "vn": "bệnh khó chữa, căn bệnh dai dẳng; (nghĩa bóng) vấn nạn khó dứt",
  "hv": "ngoan tật",
  "em": "🦠",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 难治的疾病 — căn bệnh khó chữa (顽 = cứng đầu, dai dẳng; 疾 = bệnh). BẪY Hán Việt: 顽 đọc “ngoan” nhưng nghĩa là “ngoan cố, dai dẳng”, không phải “ngoan ngoãn”.",
   "Trên báo chí hay dùng nghĩa bóng: vấn nạn xã hội tồn tại lâu, khó giải quyết: 白色污染的顽疾, 交通拥堵这一顽疾. Văn viết."
  ],
  "usage": "Hay gặp: 多年的顽疾, 治好顽疾, 根治顽疾, ……这一顽疾, 社会顽疾. (từ mở rộng *)",
  "collo": [
   "多年的顽疾",
   "治好顽疾",
   "根治顽疾",
   "社会顽疾"
  ],
  "ex_zh": "也给我们的地球带来了白色污染的顽疾。",
  "ex_py": "Yě gěi wǒmen de dìqiú dàilái le báisè wūrǎn de wánjí.",
  "ex_vn": "(Túi nhựa) cũng đem đến cho trái đất căn bệnh khó chữa là ô nhiễm trắng.",
  "exList": [
   {
    "zh": "也给我们的地球带来了白色污染的顽疾。",
    "py": "Yě gěi wǒmen de dìqiú dàilái le báisè wūrǎn de wánjí.",
    "vn": "(Túi nhựa) cũng đem đến cho trái đất căn bệnh khó chữa là ô nhiễm trắng."
   },
   {
    "zh": "大夫治好了我多年的顽疾。",
    "py": "Dàifu zhìhǎo le wǒ duō nián de wánjí.",
    "vn": "Bác sĩ đã chữa khỏi căn bệnh dai dẳng nhiều năm của tôi. (Ví dụ trong 生词表)"
   },
   {
    "zh": "上下班高峰期的交通拥堵，是很多大城市的顽疾。",
    "py": "Shàngxiàbān gāofēngqī de jiāotōng yōngdǔ, shì hěn duō dà chéngshì de wánjí.",
    "vn": "Tắc đường giờ cao điểm là vấn nạn dai dẳng của nhiều thành phố lớn."
   }
  ],
  "colloFull": [
   {
    "zh": "多年的顽疾",
    "py": "duō nián de wánjí",
    "vn": "căn bệnh dai dẳng nhiều năm"
   },
   {
    "zh": "治好顽疾",
    "py": "zhìhǎo wánjí",
    "vn": "chữa khỏi bệnh khó chữa"
   },
   {
    "zh": "根治顽疾",
    "py": "gēnzhì wánjí",
    "vn": "trị dứt điểm vấn nạn"
   },
   {
    "zh": "社会顽疾",
    "py": "shèhuì wánjí",
    "vn": "vấn nạn xã hội"
   },
   {
    "zh": "白色污染的顽疾",
    "py": "báisè wūrǎn de wánjí",
    "vn": "căn bệnh “ô nhiễm trắng”"
   }
  ],
  "patterns": [
   {
    "s": "……是……的顽疾",
    "m": "… là vấn nạn khó chữa của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Muốn trị dứt điểm vấn nạn này, chỉ dựa vào phạt tiền là chưa đủ.",
    "answer": "要根治这一顽疾，光靠罚款是不够的。",
    "answerPy": "Yào gēnzhì zhè yì wánjí, guāng kào fákuǎn shì bú gòu de.",
    "note": "根治 = trị tận gốc; 光靠 = chỉ dựa vào.",
    "pair": "根治顽疾"
   },
   {
    "promptLang": "vi",
    "prompt": "Xả rác bừa bãi là vấn nạn lâu năm của khu này, chặn đông chặn tây cũng chỉ chữa ngọn không chữa gốc.",
    "answer": "乱扔垃圾是这个小区多年的顽疾，围追堵截也只是治标不治本。",
    "answerPy": "Luàn rēng lājī shì zhège xiǎoqū duō nián de wánjí, wéizhuī dǔjié yě zhǐshì zhìbiāo bú zhìběn.",
    "note": "Ôn 围追堵截, 治标不治本 (顶石 Bài 3).",
    "pair": "……的顽疾"
   }
  ]
 },
 {
  "n": 7,
  "zh": "愈",
  "py": "yù",
  "pos": "Động từ",
  "vn": "(bệnh) khỏi, lành",
  "hv": "dũ",
  "em": "🩹",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: （病）好 — (bệnh) khỏi. Văn viết, thường nằm trong các cụm cố định: 病愈 (khỏi bệnh), 痊愈 (bình phục hoàn toàn), 不治而愈 (không chữa mà khỏi), 经久难愈 (lâu ngày khó khỏi).",
   "Chú ý: 愈 còn là phó từ trong 愈……愈…… (= 越……越……, càng … càng …) — nghĩa khác hẳn. Khẩu ngữ nói 病好了 thay cho 病愈."
  ],
  "usage": "Văn viết, dùng trong cụm: 病愈, 痊愈, 治愈, 不治而愈, 经久难愈, 久治不愈.",
  "collo": [
   "病愈",
   "不治而愈",
   "经久难愈",
   "治愈"
  ],
  "ex_zh": "白色污染的顽疾，经久难愈。",
  "ex_py": "Báisè wūrǎn de wánjí, jīngjiǔ nán yù.",
  "ex_vn": "Căn bệnh ô nhiễm trắng lâu ngày khó lành.",
  "exList": [
   {
    "zh": "白色污染的顽疾，经久难愈。",
    "py": "Báisè wūrǎn de wánjí, jīngjiǔ nán yù.",
    "vn": "Căn bệnh ô nhiễm trắng lâu ngày khó lành."
   },
   {
    "zh": "奶奶病愈出院那天，全家人都去医院接她。",
    "py": "Nǎinai bìng yù chūyuàn nàtiān, quánjiārén dōu qù yīyuàn jiē tā.",
    "vn": "Hôm bà khỏi bệnh ra viện, cả nhà đều đến bệnh viện đón bà."
   },
   {
    "zh": "这种皮肤病久治不愈，让他十分苦恼。",
    "py": "Zhè zhǒng pífūbìng jiǔ zhì bú yù, ràng tā shífēn kǔnǎo.",
    "vn": "Bệnh ngoài da này chữa mãi không khỏi khiến anh ấy rất khổ sở."
   }
  ],
  "colloFull": [
   {
    "zh": "病愈",
    "py": "bìng yù",
    "vn": "khỏi bệnh"
   },
   {
    "zh": "不治而愈",
    "py": "bú zhì ér yù",
    "vn": "không chữa mà tự khỏi"
   },
   {
    "zh": "经久难愈",
    "py": "jīngjiǔ nán yù",
    "vn": "lâu ngày khó lành"
   },
   {
    "zh": "治愈",
    "py": "zhìyù",
    "vn": "chữa khỏi"
   },
   {
    "zh": "久治不愈",
    "py": "jiǔ zhì bú yù",
    "vn": "chữa mãi không khỏi"
   }
  ],
  "patterns": [
   {
    "s": "病愈 / 痊愈 / 治愈",
    "m": "khỏi bệnh / bình phục / chữa khỏi"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có những vết thương trong lòng thì không chữa mà tự lành, thời gian chính là liều thuốc tốt nhất.",
    "answer": "有些心里的伤不治而愈，时间就是最好的药。",
    "answerPy": "Yǒuxiē xīnli de shāng bú zhì ér yù, shíjiān jiùshì zuìhǎo de yào.",
    "note": "不治而愈 — ví dụ trong 生词表.",
    "pair": "不治而愈"
   },
   {
    "promptLang": "vi",
    "prompt": "Sau khi cô ấy khỏi bệnh, cả nhà lại càng quý trọng những ngày bình thường.",
    "answer": "她病愈之后，全家人越发珍惜平平常常的日子。",
    "answerPy": "Tā bìng yù zhīhòu, quánjiārén yuèfā zhēnxī píngpíng-chángcháng de rìzi.",
    "note": "Ôn 越发 (顶石 Bài 2).",
    "pair": "病愈"
   }
  ]
 },
 {
  "n": 8,
  "zh": "痛恨",
  "py": "tònghèn",
  "pos": "Động từ",
  "vn": "căm ghét, căm hận tột độ",
  "hv": "thống hận",
  "em": "😠",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 极端憎恨 — căm ghét đến cực độ. 痛 ở đây là phó từ chỉ mức độ “hết sức, thấu xương” (như 痛哭, 痛骂).",
   "Mạnh hơn 讨厌 (ghét) và 恨 (hận); tân ngữ thường là hành vi, thói xấu, sự việc chứ ít khi là người thân: 痛恨虚假, 痛恨浪费. Văn viết."
  ],
  "usage": "Hay gặp: 痛恨 + hành vi xấu (虚假的新闻 / 浪费 / 腐败), 令人痛恨, 痛恨之余. (từ mở rộng *)",
  "collo": [
   "痛恨虚假的新闻",
   "痛恨浪费",
   "令人痛恨",
   "痛恨之余"
  ],
  "ex_zh": "一家英国媒体痛恨之余，甚至给其贴上“人类最糟糕的发明”的标签。",
  "ex_py": "Yì jiā Yīngguó méitǐ tònghèn zhīyú, shènzhì gěi qí tiēshàng “rénlèi zuì zāogāo de fāmíng” de biāoqiān.",
  "ex_vn": "Một tờ báo Anh căm ghét đến mức còn dán cho nó nhãn “phát minh tồi tệ nhất của loài người”.",
  "exList": [
   {
    "zh": "一家英国媒体痛恨之余，甚至给其贴上“人类最糟糕的发明”的标签。",
    "py": "Yì jiā Yīngguó méitǐ tònghèn zhīyú, shènzhì gěi qí tiēshàng “rénlèi zuì zāogāo de fāmíng” de biāoqiān.",
    "vn": "Một tờ báo Anh căm ghét đến mức còn dán cho nó nhãn “phát minh tồi tệ nhất của loài người”."
   },
   {
    "zh": "我痛恨那些虚假的新闻。",
    "py": "Wǒ tònghèn nàxiē xūjiǎ de xīnwén.",
    "vn": "Tôi căm ghét những tin tức giả dối ấy. (Ví dụ trong 生词表)"
   },
   {
    "zh": "老人一辈子勤俭节约，最痛恨浪费粮食。",
    "py": "Lǎorén yíbèizi qínjiǎn jiéyuē, zuì tònghèn làngfèi liángshi.",
    "vn": "Ông cụ cả đời cần kiệm, ghét nhất là lãng phí lương thực."
   }
  ],
  "colloFull": [
   {
    "zh": "痛恨虚假的新闻",
    "py": "tònghèn xūjiǎ de xīnwén",
    "vn": "căm ghét tin giả"
   },
   {
    "zh": "痛恨浪费",
    "py": "tònghèn làngfèi",
    "vn": "cực ghét lãng phí"
   },
   {
    "zh": "令人痛恨",
    "py": "lìng rén tònghèn",
    "vn": "khiến người ta căm ghét"
   },
   {
    "zh": "痛恨之余",
    "py": "tònghèn zhīyú",
    "vn": "căm ghét xong, ngoài căm ghét ra"
   },
   {
    "zh": "深深地痛恨",
    "py": "shēnshēn de tònghèn",
    "vn": "căm hận sâu sắc"
   }
  ],
  "patterns": [
   {
    "s": "痛恨 + hành vi / sự việc xấu",
    "m": "căm ghét …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Điều cô ấy căm ghét nhất là bị người khác lừa dối.",
    "answer": "她最痛恨的就是被别人欺骗。",
    "answerPy": "Tā zuì tònghèn de jiùshì bèi biérén qīpiàn.",
    "note": "Cấu trúc nhấn mạnh 最痛恨的就是…….",
    "pair": "最痛恨的就是……"
   },
   {
    "promptLang": "vi",
    "prompt": "Người dân căm ghét thứ hàng giả này, chẳng trách ai cũng ủng hộ việc trừng phạt nghiêm.",
    "answer": "老百姓痛恨这种假货，难怪大家都支持严厉打击。",
    "answerPy": "Lǎobǎixìng tònghèn zhè zhǒng jiǎhuò, nánguài dàjiā dōu zhīchí yánlì dǎjī.",
    "note": "Ôn 严厉打击 (顶石 Bài 3).",
    "pair": "痛恨"
   }
  ]
 },
 {
  "n": 9,
  "zh": "标签",
  "py": "biāoqiān",
  "pos": "Danh từ",
  "vn": "nhãn, tem nhãn; (nghĩa bóng) cái mác, cái nhãn gán cho ai",
  "hv": "tiêu thiêm",
  "em": "🏷️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 贴在或系在物品上，标明品名、用途、价格等的纸片 — mẩu giấy dán hoặc buộc trên hàng hoá, ghi tên hàng, công dụng, giá cả… (系 ở đây đọc jì = buộc).",
   "Nghĩa bóng rất hay gặp: cái “mác” người khác gán cho mình: 给……贴上……的标签 (gán cho ai cái mác …), 被贴上……的标签 (bị gắn mác …). Xem điểm ngữ pháp số 5."
  ],
  "usage": "Hay gặp: 贴标签, 价格标签, 撕掉标签, 给……贴上……的标签, 被贴上……的标签.",
  "collo": [
   "价格标签",
   "贴标签",
   "撕掉标签",
   "被贴上……的标签"
  ],
  "ex_zh": "甚至给其贴上“人类最糟糕的发明”的标签。",
  "ex_py": "Shènzhì gěi qí tiēshàng “rénlèi zuì zāogāo de fāmíng” de biāoqiān.",
  "ex_vn": "Thậm chí còn dán cho nó cái nhãn “phát minh tồi tệ nhất của loài người”.",
  "exList": [
   {
    "zh": "甚至给其贴上“人类最糟糕的发明”的标签。",
    "py": "Shènzhì gěi qí tiēshàng “rénlèi zuì zāogāo de fāmíng” de biāoqiān.",
    "vn": "Thậm chí còn dán cho nó cái nhãn “phát minh tồi tệ nhất của loài người”."
   },
   {
    "zh": "买衣服时，先看看标签上的面料和洗涤说明。",
    "py": "Mǎi yīfu shí, xiān kànkan biāoqiān shàng de miànliào hé xǐdí shuōmíng.",
    "vn": "Khi mua quần áo, hãy xem trước chất liệu và hướng dẫn giặt trên nhãn."
   },
   {
    "zh": "她努力了很多年，才撕掉了“花瓶”这个标签。",
    "py": "Tā nǔlì le hěn duō nián, cái sīdiào le “huāpíng” zhège biāoqiān.",
    "vn": "Cô ấy cố gắng nhiều năm mới rũ bỏ được cái mác “bình hoa di động”."
   }
  ],
  "colloFull": [
   {
    "zh": "价格标签",
    "py": "jiàgé biāoqiān",
    "vn": "nhãn giá"
   },
   {
    "zh": "贴标签",
    "py": "tiē biāoqiān",
    "vn": "dán nhãn; gán mác"
   },
   {
    "zh": "撕掉标签",
    "py": "sīdiào biāoqiān",
    "vn": "xé nhãn; rũ bỏ cái mác"
   },
   {
    "zh": "被贴上……的标签",
    "py": "bèi tiēshàng…… de biāoqiān",
    "vn": "bị gắn mác …"
   },
   {
    "zh": "商品标签",
    "py": "shāngpǐn biāoqiān",
    "vn": "nhãn hàng hoá"
   }
  ],
  "patterns": [
   {
    "s": "给 A 贴上 B 的标签",
    "m": "gán cho A cái mác B"
   },
   {
    "s": "A 被贴上 B 的标签",
    "m": "A bị gắn mác B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đừng tùy tiện gán mác cho trẻ, đặc biệt là cái mác “học dốt”.",
    "answer": "别随便给孩子贴标签，尤其是“学渣”的标签。",
    "answerPy": "Bié suíbiàn gěi háizi tiē biāoqiān, yóuqí shì “xuézhā” de biāoqiān.",
    "note": "Ôn từ 学渣 (顶石 Bài 3).",
    "pair": "给……贴标签"
   },
   {
    "promptLang": "vi",
    "prompt": "Giá trên nhãn và giá lúc thanh toán chênh nhau mấy chục tệ, thật khó hiểu.",
    "answer": "标签上的价格和结账时的价格相差几十块，真是莫名其妙。",
    "answerPy": "Biāoqiān shàng de jiàgé hé jiézhàng shí de jiàgé xiāngchà jǐshí kuài, zhēnshì mòmíngqímiào.",
    "note": "Ôn 莫名其妙 (顶石 Bài 1).",
    "pair": "标签上的价格"
   }
  ]
 },
 {
  "n": 10,
  "zh": "恐怖",
  "py": "kǒngbù",
  "pos": "Tính từ",
  "vn": "đáng sợ, kinh hoàng; (trong 恐怖主义…) khủng bố",
  "hv": "khủng bố",
  "em": "😱",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 由于生命受到威胁或残害而恐惧 — sợ hãi vì tính mạng bị đe doạ, sát hại. Làm tính từ: rất đáng sợ, kinh hoàng: 恐怖电影 (phim kinh dị), 后果很恐怖.",
   "BẪY Hán Việt: tiếng Việt “khủng bố” chỉ hành động bạo lực chính trị; tiếng Trung chỉ nghĩa đó khi đi trong cụm 恐怖主义 (chủ nghĩa khủng bố), 恐怖活动, 恐怖分子. Còn 白色污染的恐怖 = sự đáng sợ của ô nhiễm trắng, không phải “khủng bố”."
  ],
  "usage": "Hay gặp: 恐怖片 / 恐怖电影 (phim kinh dị), 恐怖主义, 恐怖活动, 恐怖分子, ……的恐怖 (sự đáng sợ của …), 太恐怖了 (khẩu ngữ: kinh khủng quá).",
  "collo": [
   "恐怖主义",
   "恐怖活动",
   "恐怖分子",
   "恐怖电影"
  ],
  "ex_zh": "我们深知白色污染的恐怖。",
  "ex_py": "Wǒmen shēnzhī báisè wūrǎn de kǒngbù.",
  "ex_vn": "Chúng ta hiểu rõ sự đáng sợ của ô nhiễm trắng.",
  "exList": [
   {
    "zh": "我们深知白色污染的恐怖。",
    "py": "Wǒmen shēnzhī báisè wūrǎn de kǒngbù.",
    "vn": "Chúng ta hiểu rõ sự đáng sợ của ô nhiễm trắng."
   },
   {
    "zh": "我胆子小，从来不敢一个人看恐怖电影。",
    "py": "Wǒ dǎnzi xiǎo, cónglái bù gǎn yí ge rén kàn kǒngbù diànyǐng.",
    "vn": "Tôi nhát gan, chưa bao giờ dám xem phim kinh dị một mình."
   },
   {
    "zh": "想想每天产生的塑料垃圾数量，真是太恐怖了。",
    "py": "Xiǎngxiang měitiān chǎnshēng de sùliào lājī shùliàng, zhēnshì tài kǒngbù le.",
    "vn": "Nghĩ tới lượng rác nhựa thải ra mỗi ngày, thật là kinh khủng."
   }
  ],
  "colloFull": [
   {
    "zh": "恐怖主义",
    "py": "kǒngbù zhǔyì",
    "vn": "chủ nghĩa khủng bố"
   },
   {
    "zh": "恐怖活动",
    "py": "kǒngbù huódòng",
    "vn": "hoạt động khủng bố"
   },
   {
    "zh": "恐怖分子",
    "py": "kǒngbù fènzǐ",
    "vn": "phần tử khủng bố"
   },
   {
    "zh": "恐怖电影",
    "py": "kǒngbù diànyǐng",
    "vn": "phim kinh dị"
   },
   {
    "zh": "……的恐怖",
    "py": "…… de kǒngbù",
    "vn": "sự đáng sợ của …"
   }
  ],
  "patterns": [
   {
    "s": "A 的恐怖",
    "m": "sự đáng sợ của A"
   },
   {
    "s": "恐怖 + 主义 / 活动 / 分子",
    "m": "khủng bố (nghĩa chính trị)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chỉ khi tận mắt chứng kiến lũ lụt, người ta mới hiểu được sự đáng sợ của thiên tai.",
    "answer": "只有亲眼看到洪水，人们才能明白自然灾害的恐怖。",
    "answerPy": "Zhǐyǒu qīnyǎn kàndào hóngshuǐ, rénmen cáinéng míngbai zìrán zāihài de kǒngbù.",
    "note": "……的恐怖 = sự đáng sợ của …; đừng dịch “khủng bố”.",
    "pair": "……的恐怖"
   },
   {
    "promptLang": "vi",
    "prompt": "Hôm qua xem một bộ phim kinh dị, đến giờ nghĩ lại vẫn còn thấy sợ.",
    "answer": "昨天看了一部恐怖电影，现在想起来还害怕。",
    "answerPy": "Zuótiān kàn le yí bù kǒngbù diànyǐng, xiànzài xiǎng qǐlai hái hàipà.",
    "note": "恐怖电影 = phim kinh dị.",
    "pair": "恐怖电影"
   }
  ]
 },
 {
  "n": 11,
  "zh": "棉签",
  "py": "miánqiān",
  "pos": "Danh từ",
  "vn": "tăm bông",
  "hv": "miên thiêm",
  "em": "🦯",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 一种医疗用品 — một loại đồ dùng y tế: que nhỏ quấn bông ở đầu (棉 = bông; 签 = que nhỏ). Tiếng Việt: tăm bông.",
   "Trong bài: 一次性塑料棉签 — tăm bông thân nhựa dùng một lần, một trong những sản phẩm bị cấm theo “lệnh cấm nhựa”. Lượng từ: 一根棉签, 一包棉签."
  ],
  "usage": "Hay gặp: 一根棉签, 医用棉签, 一次性棉签, 用棉签擦 / 蘸. (từ mở rộng *)",
  "collo": [
   "一根棉签",
   "一次性塑料棉签",
   "医用棉签",
   "用棉签擦"
  ],
  "ex_zh": "如：一次性塑料棉签、不可降解一次性塑料吸管、不可降解塑料袋等。",
  "ex_py": "Rú: yícìxìng sùliào miánqiān, bùkě jiàngjiě yícìxìng sùliào xīguǎn, bùkě jiàngjiě sùliàodài děng.",
  "ex_vn": "Ví dụ: tăm bông nhựa dùng một lần, ống hút nhựa dùng một lần không phân huỷ được, túi nhựa không phân huỷ được…",
  "exList": [
   {
    "zh": "如：一次性塑料棉签、不可降解一次性塑料吸管、不可降解塑料袋等。",
    "py": "Rú: yícìxìng sùliào miánqiān, bùkě jiàngjiě yícìxìng sùliào xīguǎn, bùkě jiàngjiě sùliàodài děng.",
    "vn": "Ví dụ: tăm bông nhựa dùng một lần, ống hút nhựa dùng một lần không phân huỷ được, túi nhựa không phân huỷ được…"
   },
   {
    "zh": "护士用棉签蘸了点儿药水，轻轻地给他擦伤口。",
    "py": "Hùshi yòng miánqiān zhàn le diǎnr yàoshuǐ, qīngqīng de gěi tā cā shāngkǒu.",
    "vn": "Y tá dùng tăm bông chấm một chút thuốc, nhẹ nhàng lau vết thương cho cậu ấy."
   },
   {
    "zh": "现在不少商店已经把塑料棉签换成了纸棒棉签。",
    "py": "Xiànzài bùshǎo shāngdiàn yǐjīng bǎ sùliào miánqiān huànchéng le zhǐ bàng miánqiān.",
    "vn": "Giờ nhiều cửa hàng đã đổi tăm bông thân nhựa sang tăm bông thân giấy."
   }
  ],
  "colloFull": [
   {
    "zh": "一根棉签",
    "py": "yì gēn miánqiān",
    "vn": "một que tăm bông"
   },
   {
    "zh": "一次性塑料棉签",
    "py": "yícìxìng sùliào miánqiān",
    "vn": "tăm bông nhựa dùng một lần"
   },
   {
    "zh": "医用棉签",
    "py": "yīyòng miánqiān",
    "vn": "tăm bông y tế"
   },
   {
    "zh": "用棉签擦",
    "py": "yòng miánqiān cā",
    "vn": "lau bằng tăm bông"
   },
   {
    "zh": "纸棒棉签",
    "py": "zhǐ bàng miánqiān",
    "vn": "tăm bông thân giấy"
   }
  ],
  "patterns": [
   {
    "s": "用棉签 + V（擦 / 蘸 / 涂）",
    "m": "dùng tăm bông để …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cho tôi xin một que tăm bông.",
    "answer": "请给我一根棉签。",
    "answerPy": "Qǐng gěi wǒ yì gēn miánqiān.",
    "note": "Lượng từ 根 cho vật thon dài.",
    "pair": "一根棉签"
   },
   {
    "promptLang": "vi",
    "prompt": "Tăm bông nhựa trông có vẻ nhỏ bé, nhưng xét về lâu dài lại là một nguồn rác nhựa.",
    "answer": "塑料棉签看起来不起眼，但从长远来看却是塑料垃圾的一个来源。",
    "answerPy": "Sùliào miánqiān kànqǐlai bù qǐyǎn, dàn cóng chángyuǎn lái kàn què shì sùliào lājī de yí ge láiyuán.",
    "note": "不起眼 = không đáng chú ý; 从长远来看 = về lâu dài.",
    "pair": "塑料棉签"
   }
  ]
 },
 {
  "n": 12,
  "zh": "降解",
  "py": "jiàngjiě",
  "pos": "Động từ",
  "vn": "phân huỷ (thuật ngữ hoá học)",
  "hv": "giáng giải",
  "em": "♻️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 化学术语，分解 — thuật ngữ hoá học: phân huỷ, phân giải (chất phức tạp tách thành chất đơn giản).",
   "Trong bài gặp nhiều nhất ở dạng 可降解 (phân huỷ được) / 不可降解 (không phân huỷ được): 不可降解塑料袋. 生物降解 = phân huỷ sinh học. Hán Việt “giáng giải” không dùng trong tiếng Việt, cứ dịch “phân huỷ”."
  ],
  "usage": "Hay gặp: 可降解 / 不可降解 + 塑料 / 材料, 生物降解, 自然降解, 难以降解, 全生物降解. (từ mở rộng *)",
  "collo": [
   "生物降解",
   "可降解塑料",
   "不可降解",
   "难以降解"
  ],
  "ex_zh": "关于“禁止使用不可降解塑料”这一点，大部分人首先想到的是塑料替代品。",
  "ex_py": "Guānyú “jìnzhǐ shǐyòng bùkě jiàngjiě sùliào” zhè yìdiǎn, dàbùfen rén shǒuxiān xiǎngdào de shì sùliào tìdàipǐn.",
  "ex_vn": "Về điểm “cấm dùng nhựa không phân huỷ được”, phần lớn mọi người nghĩ ngay tới đồ thay thế nhựa.",
  "exList": [
   {
    "zh": "关于“禁止使用不可降解塑料”这一点，大部分人首先想到的是塑料替代品。",
    "py": "Guānyú “jìnzhǐ shǐyòng bùkě jiàngjiě sùliào” zhè yìdiǎn, dàbùfen rén shǒuxiān xiǎngdào de shì sùliào tìdàipǐn.",
    "vn": "Về điểm “cấm dùng nhựa không phân huỷ được”, phần lớn mọi người nghĩ ngay tới đồ thay thế nhựa."
   },
   {
    "zh": "一个普通塑料袋在自然环境中可能要几百年才能完全降解。",
    "py": "Yí ge pǔtōng sùliàodài zài zìrán huánjìng zhōng kěnéng yào jǐ bǎi nián cáinéng wánquán jiàngjiě.",
    "vn": "Một chiếc túi nhựa thông thường trong môi trường tự nhiên có thể phải mấy trăm năm mới phân huỷ hoàn toàn."
   },
   {
    "zh": "这家工厂正在研发一种能被生物降解的包装材料。",
    "py": "Zhè jiā gōngchǎng zhèngzài yánfā yì zhǒng néng bèi shēngwù jiàngjiě de bāozhuāng cáiliào.",
    "vn": "Nhà máy này đang nghiên cứu một loại vật liệu bao bì có thể phân huỷ sinh học."
   }
  ],
  "colloFull": [
   {
    "zh": "生物降解",
    "py": "shēngwù jiàngjiě",
    "vn": "phân huỷ sinh học"
   },
   {
    "zh": "可降解塑料",
    "py": "kě jiàngjiě sùliào",
    "vn": "nhựa phân huỷ được"
   },
   {
    "zh": "不可降解",
    "py": "bùkě jiàngjiě",
    "vn": "không phân huỷ được"
   },
   {
    "zh": "难以降解",
    "py": "nányǐ jiàngjiě",
    "vn": "khó phân huỷ"
   },
   {
    "zh": "自然降解",
    "py": "zìrán jiàngjiě",
    "vn": "phân huỷ tự nhiên"
   }
  ],
  "patterns": [
   {
    "s": "可 / 不可降解 + N",
    "m": "N phân huỷ được / không phân huỷ được"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bao bì của tiệm này toàn bộ đều dùng vật liệu phân huỷ được.",
    "answer": "这家店的包装全部采用可降解材料。",
    "answerPy": "Zhè jiā diàn de bāozhuāng quánbù cǎiyòng kě jiàngjiě cáiliào.",
    "note": "采用 = sử dụng (văn viết); 可降解 + danh từ.",
    "pair": "可降解材料"
   },
   {
    "promptLang": "vi",
    "prompt": "Túi phân huỷ được tuy đắt hơn một chút, nhưng xét về môi trường thì đáng giá.",
    "answer": "可降解塑料袋虽然贵一点儿，但从环保的角度来看是值得的。",
    "answerPy": "Kě jiàngjiě sùliàodài suīrán guì yìdiǎnr, dàn cóng huánbǎo de jiǎodù lái kàn shì zhíde de.",
    "note": "Ôn 换一个角度（来看）(顶石 Bài 1) — 从……的角度来看.",
    "pair": "可降解"
   }
  ]
 },
 {
  "n": 13,
  "zh": "切入",
  "py": "qiērù",
  "pos": "Động từ",
  "vn": "đi sâu vào, thâm nhập vào; (vào thẳng) vấn đề",
  "hv": "thiết nhập",
  "em": "🔪",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: （从某个地方）深入进去 — từ một điểm nào đó đi sâu vào. Chú ý 切 đọc qiē (cắt), không đọc qiè.",
   "Hay dùng khi nói/viết: 切入正题 (vào thẳng vấn đề chính), 切入问题, 以……为切入点 (lấy … làm điểm xuất phát / góc tiếp cận). Trong bài: 禁塑令更直接地切入了人们的生活 = đi thẳng vào đời sống người dân."
  ],
  "usage": "Hay gặp: 切入正题 / 主题 / 问题, 切入点, 以……为切入点, 直接切入. (từ mở rộng *)",
  "collo": [
   "切入正题",
   "切入点",
   "切入主题",
   "直接切入"
  ],
  "ex_zh": "本次“禁塑令”更具体、更直接地切入了人们的生活。",
  "ex_py": "Běn cì “jìnsùlìng” gèng jùtǐ, gèng zhíjiē de qiērù le rénmen de shēnghuó.",
  "ex_vn": "Lần này “lệnh cấm nhựa” cụ thể hơn, đi thẳng vào đời sống mọi người hơn.",
  "exList": [
   {
    "zh": "本次“禁塑令”更具体、更直接地切入了人们的生活。",
    "py": "Běn cì “jìnsùlìng” gèng jùtǐ, gèng zhíjiē de qiērù le rénmen de shēnghuó.",
    "vn": "Lần này “lệnh cấm nhựa” cụ thể hơn, đi thẳng vào đời sống mọi người hơn."
   },
   {
    "zh": "时间有限，我就不绕弯子了，直接切入正题吧。",
    "py": "Shíjiān yǒuxiàn, wǒ jiù bú rào wānzi le, zhíjiē qiērù zhèngtí ba.",
    "vn": "Thời gian có hạn, tôi không vòng vo nữa, xin vào thẳng vấn đề chính."
   },
   {
    "zh": "写论文时，找到一个好的切入点比什么都重要。",
    "py": "Xiě lùnwén shí, zhǎodào yí ge hǎo de qiērùdiǎn bǐ shénme dōu zhòngyào.",
    "vn": "Khi viết luận văn, tìm được một góc tiếp cận hay quan trọng hơn bất cứ thứ gì."
   }
  ],
  "colloFull": [
   {
    "zh": "切入正题",
    "py": "qiērù zhèngtí",
    "vn": "vào thẳng vấn đề chính"
   },
   {
    "zh": "切入点",
    "py": "qiērùdiǎn",
    "vn": "điểm tiếp cận, góc vào đề"
   },
   {
    "zh": "切入主题",
    "py": "qiērù zhǔtí",
    "vn": "đi vào chủ đề"
   },
   {
    "zh": "直接切入",
    "py": "zhíjiē qiērù",
    "vn": "đi thẳng vào"
   },
   {
    "zh": "以……为切入点",
    "py": "yǐ…… wéi qiērùdiǎn",
    "vn": "lấy … làm điểm tiếp cận"
   }
  ],
  "patterns": [
   {
    "s": "直接切入 + 正题 / 主题",
    "m": "vào thẳng vấn đề"
   },
   {
    "s": "以 A 为切入点",
    "m": "lấy A làm điểm tiếp cận"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bài phát biểu của anh ấy vừa mở đầu đã đi thẳng vào chủ đề.",
    "answer": "他的演讲一开头就切入了主题。",
    "answerPy": "Tā de yǎnjiǎng yì kāitóu jiù qiērù le zhǔtí.",
    "note": "一……就…… + 切入主题.",
    "pair": "切入主题"
   },
   {
    "promptLang": "vi",
    "prompt": "Thay vì nói lý thuyết, chi bằng lấy một ví dụ đời thường làm điểm tiếp cận.",
    "answer": "与其讲理论，不如以一个生活中的例子为切入点。",
    "answerPy": "Yǔqí jiǎng lǐlùn, bùrú yǐ yí ge shēnghuó zhōng de lìzi wéi qiērùdiǎn.",
    "note": "Ôn 与其……不如…… (HSK 5) + 以……为切入点.",
    "pair": "以……为切入点"
   }
  ]
 },
 {
  "n": 14,
  "zh": "先行",
  "py": "xiānxíng",
  "pos": "Động từ",
  "vn": "đi trước, làm trước, đi đầu",
  "hv": "tiên hành",
  "em": "🚩",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 走在前面 — đi ở phía trước. Trong bài: 禁塑令在部分城市已先行执行 = đã được thực hiện trước (thí điểm) ở một số thành phố.",
   "Dùng trong cụm văn viết: 先行一步 (đi trước một bước), 先行者 (người đi tiên phong), 先行执行 / 先行试点 (thực hiện / thí điểm trước). 行 đọc xíng. Gần nghĩa 率先 (顶石 Bài 3) nhưng 率先 nhấn “dẫn đầu làm gương”, 先行 nhấn “làm trước, tạm thời trước”."
  ],
  "usage": "Hay gặp: 先行一步, 先行者, 先行执行 / 试点, 先行离开, 政策先行. (từ mở rộng *)",
  "collo": [
   "先行一步",
   "先行者",
   "先行离开",
   "先行试点"
  ],
  "ex_zh": "虽然“禁塑令”在部分城市已先行执行，但效果并不理想。",
  "ex_py": "Suīrán “jìnsùlìng” zài bùfen chéngshì yǐ xiānxíng zhíxíng, dàn xiàoguǒ bìng bù lǐxiǎng.",
  "ex_vn": "Tuy “lệnh cấm nhựa” đã được thực hiện trước ở một số thành phố, nhưng hiệu quả không như mong muốn.",
  "exList": [
   {
    "zh": "虽然“禁塑令”在部分城市已先行执行，但效果并不理想。",
    "py": "Suīrán “jìnsùlìng” zài bùfen chéngshì yǐ xiānxíng zhíxíng, dàn xiàoguǒ bìng bù lǐxiǎng.",
    "vn": "Tuy “lệnh cấm nhựa” đã được thực hiện trước ở một số thành phố, nhưng hiệu quả không như mong muốn."
   },
   {
    "zh": "家里有急事，我先行一步，大家慢慢吃。",
    "py": "Jiāli yǒu jíshì, wǒ xiānxíng yí bù, dàjiā mànmàn chī.",
    "vn": "Nhà có việc gấp, tôi xin phép về trước một bước, mọi người cứ ăn tự nhiên."
   },
   {
    "zh": "他是这个领域的先行者，很多做法后来都被同行效仿。",
    "py": "Tā shì zhège lǐngyù de xiānxíngzhě, hěn duō zuòfǎ hòulái dōu bèi tóngháng xiàofǎng.",
    "vn": "Ông là người tiên phong trong lĩnh vực này, nhiều cách làm sau đó được đồng nghiệp bắt chước."
   }
  ],
  "colloFull": [
   {
    "zh": "先行一步",
    "py": "xiānxíng yí bù",
    "vn": "đi trước một bước"
   },
   {
    "zh": "先行者",
    "py": "xiānxíngzhě",
    "vn": "người tiên phong"
   },
   {
    "zh": "先行离开",
    "py": "xiānxíng líkāi",
    "vn": "rời đi trước"
   },
   {
    "zh": "先行试点",
    "py": "xiānxíng shìdiǎn",
    "vn": "thí điểm trước"
   },
   {
    "zh": "政策先行",
    "py": "zhèngcè xiānxíng",
    "vn": "chính sách đi trước"
   }
  ],
  "patterns": [
   {
    "s": "先行 + V（执行 / 试点 / 离开）",
    "m": "làm … trước"
   },
   {
    "s": "A 是 B 的先行者",
    "m": "A là người tiên phong của B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chính sách mới sẽ được thí điểm trước ở ba thành phố, sau đó mới mở rộng ra cả nước.",
    "answer": "新政策将在三个城市先行试点，然后再推广到全国。",
    "answerPy": "Xīn zhèngcè jiāng zài sān ge chéngshì xiānxíng shìdiǎn, ránhòu zài tuīguǎng dào quánguó.",
    "note": "先行试点 → 然后再推广: trình tự “làm thử trước – mở rộng sau”.",
    "pair": "先行试点"
   },
   {
    "promptLang": "vi",
    "prompt": "Thành phố này đi trước một bước, các thành phố khác cũng lần lượt làm theo.",
    "answer": "这座城市先行一步，其他城市也纷纷效仿。",
    "answerPy": "Zhè zuò chéngshì xiānxíng yí bù, qítā chéngshì yě fēnfēn xiàofǎng.",
    "note": "Ôn 纷纷效仿 (顶石 Bài 3).",
    "pair": "先行一步"
   }
  ]
 },
 {
  "n": 15,
  "zh": "落地",
  "py": "luòdì",
  "pos": "Động từ",
  "vn": "(chính sách, kế hoạch) đi vào thực tế, được triển khai",
  "hv": "lạc địa",
  "em": "🛬",
  "lesson": 1,
  "explain": [
   "Nghĩa đen: rơi xuống đất, (máy bay) hạ cánh.",
   "Sách giải nghĩa (nghĩa trong bài): 指某项理念、战略、任务或项目，通过具体的扎实的工作，落到实处，产生实际效果 — một ý tưởng, chiến lược, nhiệm vụ hay dự án nhờ công việc cụ thể, vững chắc mà được thực hiện đến nơi, sinh ra hiệu quả thật. Tiếng Việt: “đi vào cuộc sống, được triển khai”. Đây là từ báo chí rất mới, rất hay gặp."
  ],
  "usage": "Hay gặp: 政策落地, 项目落地, 落地生根, 推动……落地, 真正落地. Nghĩa đen: 飞机落地, 落地窗 (cửa kính sát đất).",
  "collo": [
   "政策落地",
   "项目落地",
   "推动……落地",
   "真正落地"
  ],
  "ex_zh": "有媒体在政策已落地的广州市街头随机采访50位居民。",
  "ex_py": "Yǒu méitǐ zài zhèngcè yǐ luòdì de Guǎngzhōu shì jiētóu suíjī cǎifǎng 50 wèi jūmín.",
  "ex_vn": "Có cơ quan báo chí đã phỏng vấn ngẫu nhiên 50 người dân trên đường phố Quảng Châu — nơi chính sách đã đi vào thực tế.",
  "exList": [
   {
    "zh": "有媒体在政策已落地的广州市街头随机采访50位居民。",
    "py": "Yǒu méitǐ zài zhèngcè yǐ luòdì de Guǎngzhōu shì jiētóu suíjī cǎifǎng 50 wèi jūmín.",
    "vn": "Có cơ quan báo chí đã phỏng vấn ngẫu nhiên 50 người dân trên đường phố Quảng Châu — nơi chính sách đã đi vào thực tế."
   },
   {
    "zh": "好的想法如果不能落地，就只是一句口号。",
    "py": "Hǎo de xiǎngfǎ rúguǒ bù néng luòdì, jiù zhǐshì yí jù kǒuhào.",
    "vn": "Ý tưởng hay mà không triển khai được thì cũng chỉ là một câu khẩu hiệu."
   },
   {
    "zh": "飞机落地后，请大家在座位上稍等片刻。",
    "py": "Fēijī luòdì hòu, qǐng dàjiā zài zuòwèi shàng shāo děng piànkè.",
    "vn": "Sau khi máy bay hạ cánh, xin quý khách ngồi tại chỗ đợi giây lát."
   }
  ],
  "colloFull": [
   {
    "zh": "政策落地",
    "py": "zhèngcè luòdì",
    "vn": "chính sách đi vào thực tế"
   },
   {
    "zh": "项目落地",
    "py": "xiàngmù luòdì",
    "vn": "dự án được triển khai"
   },
   {
    "zh": "推动……落地",
    "py": "tuīdòng…… luòdì",
    "vn": "thúc đẩy … đi vào thực tế"
   },
   {
    "zh": "真正落地",
    "py": "zhēnzhèng luòdì",
    "vn": "thật sự được thực hiện"
   },
   {
    "zh": "飞机落地",
    "py": "fēijī luòdì",
    "vn": "máy bay hạ cánh"
   }
  ],
  "patterns": [
   {
    "s": "N（政策 / 项目 / 计划）+ 落地",
    "m": "N đi vào thực tế"
   },
   {
    "s": "推动 N 落地",
    "m": "thúc đẩy N được triển khai"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Dự án đã được bàn ba năm, cuối cùng năm nay cũng được triển khai.",
    "answer": "这个项目讨论了三年，今年终于落地了。",
    "answerPy": "Zhège xiàngmù tǎolùn le sān nián, jīnnián zhōngyú luòdì le.",
    "note": "Chủ ngữ là dự án → 落地 = được triển khai.",
    "pair": "项目落地"
   },
   {
    "promptLang": "vi",
    "prompt": "Chính sách đã ban hành rồi, việc cấp bách trước mắt là làm sao cho nó thật sự đi vào cuộc sống.",
    "answer": "政策已经出台了，眼下的当务之急是让它真正落地。",
    "answerPy": "Zhèngcè yǐjīng chūtái le, yǎnxià de dāngwùzhījí shì ràng tā zhēnzhèng luòdì.",
    "note": "Ôn 当务之急 (顶石 Bài 3).",
    "pair": "真正落地"
   }
  ]
 },
 {
  "n": 16,
  "zh": "随机",
  "py": "suíjī",
  "pos": "Phó từ",
  "vn": "ngẫu nhiên",
  "hv": "tùy cơ",
  "em": "🎲",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 不设任何条件，随意的 — không đặt bất kỳ điều kiện nào, tuỳ ý. Tiếng Việt: “ngẫu nhiên” (random).",
   "BẪY Hán Việt: “tùy cơ” tiếng Việt gợi “tùy cơ ứng biến” (linh hoạt theo tình hình) — 随机 hiện đại là NGẪU NHIÊN: 随机采访 (phỏng vấn ngẫu nhiên), 随机抽样 (lấy mẫu ngẫu nhiên). Thành ngữ “tùy cơ ứng biến” tiếng Trung là 随机应变."
  ],
  "usage": "Hay gặp: 随机 + V (采访 / 调查 / 选取 / 抽查), 随机抽样, 随机性, 随机应变 (thành ngữ, nghĩa khác).",
  "collo": [
   "随机采访",
   "随机调查",
   "随机抽样",
   "随机性"
  ],
  "ex_zh": "有媒体在广州市街头随机采访50位居民，居然有近6成完全不知道“禁塑令”。",
  "ex_py": "Yǒu méitǐ zài Guǎngzhōu shì jiētóu suíjī cǎifǎng 50 wèi jūmín, jūrán yǒu jìn 6 chéng wánquán bù zhīdao “jìnsùlìng”.",
  "ex_vn": "Có cơ quan báo chí phỏng vấn ngẫu nhiên 50 người dân trên phố Quảng Châu, vậy mà gần 6 phần 10 hoàn toàn không biết “lệnh cấm nhựa”.",
  "exList": [
   {
    "zh": "有媒体在广州市街头随机采访50位居民，居然有近6成完全不知道“禁塑令”。",
    "py": "Yǒu méitǐ zài Guǎngzhōu shì jiētóu suíjī cǎifǎng 50 wèi jūmín, jūrán yǒu jìn 6 chéng wánquán bù zhīdao “jìnsùlìng”.",
    "vn": "Có cơ quan báo chí phỏng vấn ngẫu nhiên 50 người dân trên phố Quảng Châu, vậy mà gần 6 phần 10 hoàn toàn không biết “lệnh cấm nhựa”."
   },
   {
    "zh": "考试时，电脑会从题库里随机选取五十道题。",
    "py": "Kǎoshì shí, diànnǎo huì cóng tíkù li suíjī xuǎnqǔ wǔshí dào tí.",
    "vn": "Khi thi, máy tính sẽ chọn ngẫu nhiên năm mươi câu từ ngân hàng đề."
   },
   {
    "zh": "老师随机点了几个同学回答问题，大家都很紧张。",
    "py": "Lǎoshī suíjī diǎn le jǐ ge tóngxué huídá wèntí, dàjiā dōu hěn jǐnzhāng.",
    "vn": "Cô giáo gọi ngẫu nhiên vài bạn trả lời câu hỏi, ai cũng căng thẳng."
   }
  ],
  "colloFull": [
   {
    "zh": "随机采访",
    "py": "suíjī cǎifǎng",
    "vn": "phỏng vấn ngẫu nhiên"
   },
   {
    "zh": "随机调查",
    "py": "suíjī diàochá",
    "vn": "điều tra ngẫu nhiên"
   },
   {
    "zh": "随机抽样",
    "py": "suíjī chōuyàng",
    "vn": "lấy mẫu ngẫu nhiên"
   },
   {
    "zh": "随机性",
    "py": "suíjīxìng",
    "vn": "tính ngẫu nhiên"
   },
   {
    "zh": "随机选取",
    "py": "suíjī xuǎnqǔ",
    "vn": "chọn ngẫu nhiên"
   }
  ],
  "patterns": [
   {
    "s": "随机 + V",
    "m": "làm … một cách ngẫu nhiên"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chúng tôi phỏng vấn ngẫu nhiên 100 sinh viên, quá nửa nói mỗi ngày đều gọi đồ ăn ngoài.",
    "answer": "我们随机采访了100名大学生，一半以上说每天都点外卖。",
    "answerPy": "Wǒmen suíjī cǎifǎng le 100 míng dàxuéshēng, yíbàn yǐshàng shuō měitiān dōu diǎn wàimài.",
    "note": "随机 đứng trước động từ như trạng ngữ.",
    "pair": "随机采访"
   },
   {
    "promptLang": "vi",
    "prompt": "Mẫu được chọn ngẫu nhiên thì kết quả điều tra mới tương đối khách quan.",
    "answer": "样本是随机选取的，调查结果才相对客观。",
    "answerPy": "Yàngběn shì suíjī xuǎnqǔ de, diàochá jiéguǒ cái xiāngduì kèguān.",
    "note": "Ôn 相对 (顶石 Bài 3).",
    "pair": "随机选取"
   }
  ]
 },
 {
  "n": 17,
  "zh": "政令",
  "py": "zhènglìng",
  "pos": "Danh từ",
  "vn": "chính lệnh, pháp lệnh / chỉ thị của chính quyền",
  "hv": "chính lệnh",
  "em": "📜",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 政府公布的法令 — pháp lệnh, quy định do chính phủ công bố.",
   "Văn viết hành chính, báo chí. Trong bài 此次政令再度升级 = lần này chính lệnh lại được nâng cấp (chỉ “lệnh cấm nhựa”). Hay đi với động từ 颁布 (ban bố), 发布, 执行, 落实."
  ],
  "usage": "Hay gặp: 颁布政令, 最新政令, 执行政令, 政令畅通 (chính lệnh thông suốt). Văn viết. (từ mở rộng *)",
  "collo": [
   "颁布政令",
   "最新政令",
   "执行政令",
   "政令畅通"
  ],
  "ex_zh": "此次政令再度升级，真的能减少塑料污染吗？",
  "ex_py": "Cǐ cì zhènglìng zàidù shēngjí, zhēn de néng jiǎnshǎo sùliào wūrǎn ma?",
  "ex_vn": "Lần này chính lệnh lại một lần nữa được nâng cấp, liệu có thật sự giảm được ô nhiễm nhựa?",
  "exList": [
   {
    "zh": "此次政令再度升级，真的能减少塑料污染吗？",
    "py": "Cǐ cì zhènglìng zàidù shēngjí, zhēn de néng jiǎnshǎo sùliào wūrǎn ma?",
    "vn": "Lần này chính lệnh lại một lần nữa được nâng cấp, liệu có thật sự giảm được ô nhiễm nhựa?"
   },
   {
    "zh": "最新政令颁布以后，各地纷纷出台了具体的实施办法。",
    "py": "Zuìxīn zhènglìng bānbù yǐhòu, gèdì fēnfēn chūtái le jùtǐ de shíshī bànfǎ.",
    "vn": "Sau khi chính lệnh mới nhất được ban hành, các nơi lần lượt đưa ra biện pháp thực hiện cụ thể."
   },
   {
    "zh": "一项政令能否落地，关键看基层怎么执行。",
    "py": "Yí xiàng zhènglìng néngfǒu luòdì, guānjiàn kàn jīcéng zěnme zhíxíng.",
    "vn": "Một chính lệnh có đi vào thực tế được hay không, mấu chốt ở chỗ cơ sở thi hành thế nào."
   }
  ],
  "colloFull": [
   {
    "zh": "颁布政令",
    "py": "bānbù zhènglìng",
    "vn": "ban hành chính lệnh"
   },
   {
    "zh": "最新政令",
    "py": "zuìxīn zhènglìng",
    "vn": "chính lệnh mới nhất"
   },
   {
    "zh": "执行政令",
    "py": "zhíxíng zhènglìng",
    "vn": "thi hành chính lệnh"
   },
   {
    "zh": "政令畅通",
    "py": "zhènglìng chàngtōng",
    "vn": "chính lệnh thông suốt"
   },
   {
    "zh": "政令升级",
    "py": "zhènglìng shēngjí",
    "vn": "chính lệnh được nâng cấp"
   }
  ],
  "patterns": [
   {
    "s": "颁布 / 执行 + 政令",
    "m": "ban hành / thi hành chính lệnh"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chính lệnh vừa ban hành, các siêu thị đã ngừng phát túi nhựa miễn phí.",
    "answer": "政令一颁布，各大超市就停止免费提供塑料袋了。",
    "answerPy": "Zhènglìng yì bānbù, gè dà chāoshì jiù tíngzhǐ miǎnfèi tígōng sùliàodài le.",
    "note": "一……就…… + 政令颁布.",
    "pair": "政令颁布"
   },
   {
    "promptLang": "vi",
    "prompt": "Chính lệnh có tốt đến mấy, không ai thi hành thì cũng chỉ là tờ giấy vô dụng.",
    "answer": "政令再好，没人执行也只是一纸空文。",
    "answerPy": "Zhènglìng zài hǎo, méi rén zhíxíng yě zhǐshì yì zhǐ kōngwén.",
    "note": "一纸空文 = tờ giấy suông; 再……也…….",
    "pair": "执行政令"
   }
  ]
 },
 {
  "n": 18,
  "zh": "再度",
  "py": "zàidù",
  "pos": "Phó từ",
  "vn": "lại một lần nữa, lần thứ hai",
  "hv": "tái độ",
  "em": "🔁",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 又一次，第二次 — lại một lần nữa, lần thứ hai.",
   "Là cách nói VĂN VIẾT của 又 / 再次: 再度合作, 再度发生, 再度升级, 再度当选. Khẩu ngữ nói 又……了. Đứng trước động từ."
  ],
  "usage": "Hay gặp: 再度 + V (合作 / 发生 / 升级 / 上涨 / 当选 / 出现). Văn viết, tin tức.",
  "collo": [
   "再度合作",
   "再度发生",
   "再度升级",
   "再度上涨"
  ],
  "ex_zh": "此次政令再度升级，真的能减少塑料污染吗？",
  "ex_py": "Cǐ cì zhènglìng zàidù shēngjí, zhēn de néng jiǎnshǎo sùliào wūrǎn ma?",
  "ex_vn": "Lần này chính lệnh lại được nâng cấp, liệu có thật sự giảm được ô nhiễm nhựa?",
  "exList": [
   {
    "zh": "此次政令再度升级，真的能减少塑料污染吗？",
    "py": "Cǐ cì zhènglìng zàidù shēngjí, zhēn de néng jiǎnshǎo sùliào wūrǎn ma?",
    "vn": "Lần này chính lệnh lại được nâng cấp, liệu có thật sự giảm được ô nhiễm nhựa?"
   },
   {
    "zh": "时隔十年，两位导演再度合作，影迷们都非常期待。",
    "py": "Shí gé shí nián, liǎng wèi dǎoyǎn zàidù hézuò, yǐngmímen dōu fēicháng qīdài.",
    "vn": "Cách nhau mười năm, hai đạo diễn lại hợp tác, người hâm mộ đều rất mong đợi."
   },
   {
    "zh": "为了防止类似事故再度发生，公司修改了安全规定。",
    "py": "Wèile fángzhǐ lèisì shìgù zàidù fāshēng, gōngsī xiūgǎi le ānquán guīdìng.",
    "vn": "Để ngăn những sự cố tương tự lại xảy ra, công ty đã sửa đổi quy định an toàn."
   }
  ],
  "colloFull": [
   {
    "zh": "再度合作",
    "py": "zàidù hézuò",
    "vn": "hợp tác lần nữa"
   },
   {
    "zh": "再度发生",
    "py": "zàidù fāshēng",
    "vn": "lại xảy ra"
   },
   {
    "zh": "再度升级",
    "py": "zàidù shēngjí",
    "vn": "lại được nâng cấp / leo thang"
   },
   {
    "zh": "再度上涨",
    "py": "zàidù shàngzhǎng",
    "vn": "lại tăng giá"
   },
   {
    "zh": "再度当选",
    "py": "zàidù dāngxuǎn",
    "vn": "tái đắc cử"
   }
  ],
  "patterns": [
   {
    "s": "再度 + V",
    "m": "lại … một lần nữa (văn viết)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Giá xăng tuần này lại một lần nữa tăng.",
    "answer": "本周汽油价格再度上涨。",
    "answerPy": "Běn zhōu qìyóu jiàgé zàidù shàngzhǎng.",
    "note": "Tin tức dùng 再度 thay cho 又.",
    "pair": "再度上涨"
   },
   {
    "promptLang": "vi",
    "prompt": "Ông ấy tái đắc cử chủ tịch hiệp hội, có thể nói là được lòng người.",
    "answer": "他再度当选为协会主席，可谓深得人心。",
    "answerPy": "Tā zàidù dāngxuǎn wéi xiéhuì zhǔxí, kěwèi shēndé rénxīn.",
    "note": "Ôn 可谓 (顶石 Bài 3).",
    "pair": "再度当选"
   }
  ]
 },
 {
  "n": 19,
  "zh": "漫漫",
  "py": "mànmàn",
  "pos": "Tính từ",
  "vn": "dằng dặc, đằng đẵng, xa tít",
  "hv": "mạn mạn",
  "em": "🛤️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 形容（时间、地方）没有尽头 — tả thời gian hoặc con đường dài như không có điểm cuối.",
   "Từ văn chương, thường đứng sau danh từ làm vị ngữ (路途漫漫, 前路漫漫) hoặc trước danh từ (漫漫长夜, 漫漫人生路). Tiêu đề trong bài 「“无塑化”前路漫漫」 = con đường phía trước còn dằng dặc."
  ],
  "usage": "Hay gặp: 漫漫长夜, 路途漫漫, 前路漫漫, 漫漫人生路, 漫漫求学路. Văn viết. (từ mở rộng *)",
  "collo": [
   "漫漫长夜",
   "路途漫漫",
   "前路漫漫",
   "漫漫人生路"
  ],
  "ex_zh": "“无塑化”前路漫漫",
  "ex_py": "“Wú sù huà” qiánlù mànmàn",
  "ex_vn": "Con đường “phi nhựa hoá” phía trước còn dằng dặc",
  "exList": [
   {
    "zh": "“无塑化”前路漫漫",
    "py": "“Wú sù huà” qiánlù mànmàn",
    "vn": "Con đường “phi nhựa hoá” phía trước còn dằng dặc"
   },
   {
    "zh": "在漫漫长夜里，只有窗外的一盏路灯陪着他。",
    "py": "Zài mànmàn chángyè li, zhǐyǒu chuāngwài de yì zhǎn lùdēng péi zhe tā.",
    "vn": "Trong đêm dài dằng dặc, chỉ có ngọn đèn đường ngoài cửa sổ bầu bạn với anh."
   },
   {
    "zh": "漫漫人生路，谁都会遇到几次挫折。",
    "py": "Mànmàn rénshēng lù, shuí dōu huì yùdào jǐ cì cuòzhé.",
    "vn": "Trên đường đời đằng đẵng, ai cũng sẽ gặp vài lần vấp ngã."
   }
  ],
  "colloFull": [
   {
    "zh": "漫漫长夜",
    "py": "mànmàn chángyè",
    "vn": "đêm dài dằng dặc"
   },
   {
    "zh": "路途漫漫",
    "py": "lùtú mànmàn",
    "vn": "đường xa dằng dặc"
   },
   {
    "zh": "前路漫漫",
    "py": "qiánlù mànmàn",
    "vn": "con đường phía trước còn dài"
   },
   {
    "zh": "漫漫人生路",
    "py": "mànmàn rénshēng lù",
    "vn": "đường đời đằng đẵng"
   },
   {
    "zh": "漫漫求学路",
    "py": "mànmàn qiúxué lù",
    "vn": "con đường học vấn dài lâu"
   }
  ],
  "patterns": [
   {
    "s": "前路 / 路途 + 漫漫",
    "m": "đường phía trước còn dài"
   },
   {
    "s": "漫漫 + N（长夜 / 人生路）",
    "m": "N dằng dặc"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Con đường nghiên cứu còn dài dằng dặc, chúng ta không thể nóng vội.",
    "answer": "研究之路漫漫，我们不能急于求成。",
    "answerPy": "Yánjiū zhī lù mànmàn, wǒmen bù néng jíyúqiúchéng.",
    "note": "Danh từ + 漫漫 làm vị ngữ; 急于求成 = nóng vội muốn thành công.",
    "pair": "……之路漫漫"
   },
   {
    "promptLang": "vi",
    "prompt": "Tuy con đường bảo vệ môi trường còn dài dằng dặc, nhưng chỉ cần mỗi người làm từ việc nhỏ, ắt sẽ có hy vọng.",
    "answer": "虽然环保之路漫漫，但只要每个人从小事做起，就一定有希望。",
    "answerPy": "Suīrán huánbǎo zhī lù mànmàn, dàn zhǐyào měi ge rén cóng xiǎoshì zuòqǐ, jiù yídìng yǒu xīwàng.",
    "note": "虽然……但…… + 只要……就…….",
    "pair": "前路漫漫"
   }
  ]
 },
 {
  "n": 20,
  "zh": "高昂",
  "py": "gāo'áng",
  "pos": "Tính từ",
  "vn": "(giá cả, chi phí) cao ngất, đắt đỏ; (tinh thần) dâng cao",
  "hv": "cao ngang",
  "em": "💸",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 价格非常高 — giá rất cao. Trong bài: 谈及高昂的成本 = nhắc tới chi phí cao ngất.",
   "Văn viết, hay đi với 代价 (cái giá), 成本 (chi phí), 费用, 价格. Nghĩa khác: (tinh thần, khí thế) dâng cao: 士气高昂, 情绪高昂. Chú ý pinyin có dấu cách âm: gāo'áng."
  ],
  "usage": "Hay gặp: 价格高昂, 高昂的成本 / 费用, 付出了高昂的代价, 士气高昂 (nghĩa khác: khí thế dâng cao).",
  "collo": [
   "价格高昂",
   "付出了高昂的代价",
   "高昂的成本",
   "费用高昂"
  ],
  "ex_zh": "但是谈及高昂的成本，人们望而却步。",
  "ex_py": "Dànshì tánjí gāo'áng de chéngběn, rénmen wàng'ér quèbù.",
  "ex_vn": "Nhưng hễ nhắc tới chi phí cao ngất, người ta liền chùn bước.",
  "exList": [
   {
    "zh": "但是谈及高昂的成本，人们望而却步。",
    "py": "Dànshì tánjí gāo'áng de chéngběn, rénmen wàng'ér quèbù.",
    "vn": "Nhưng hễ nhắc tới chi phí cao ngất, người ta liền chùn bước."
   },
   {
    "zh": "他为自己的一时冲动付出了高昂的代价。",
    "py": "Tā wèi zìjǐ de yìshí chōngdòng fùchū le gāo'áng de dàijià.",
    "vn": "Anh ấy đã phải trả một cái giá rất đắt cho phút bốc đồng của mình."
   },
   {
    "zh": "由于治疗费用高昂，很多家庭根本负担不起。",
    "py": "Yóuyú zhìliáo fèiyong gāo'áng, hěn duō jiātíng gēnběn fùdān bù qǐ.",
    "vn": "Vì chi phí điều trị quá đắt đỏ, nhiều gia đình hoàn toàn không gánh nổi."
   }
  ],
  "colloFull": [
   {
    "zh": "价格高昂",
    "py": "jiàgé gāo'áng",
    "vn": "giá cả đắt đỏ"
   },
   {
    "zh": "付出了高昂的代价",
    "py": "fùchū le gāo'áng de dàijià",
    "vn": "phải trả cái giá rất đắt"
   },
   {
    "zh": "高昂的成本",
    "py": "gāo'áng de chéngběn",
    "vn": "chi phí cao ngất"
   },
   {
    "zh": "费用高昂",
    "py": "fèiyong gāo'áng",
    "vn": "chi phí đắt đỏ"
   },
   {
    "zh": "士气高昂",
    "py": "shìqì gāo'áng",
    "vn": "sĩ khí dâng cao"
   }
  ],
  "patterns": [
   {
    "s": "付出（了）高昂的代价",
    "m": "trả cái giá đắt"
   },
   {
    "s": "N（价格 / 费用）+ 高昂",
    "m": "N đắt đỏ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhà ở trung tâm thành phố giá cao ngất, người trẻ khó mà mua nổi.",
    "answer": "市中心的房子价格高昂，年轻人很难买得起。",
    "answerPy": "Shì zhōngxīn de fángzi jiàgé gāo'áng, niánqīngrén hěn nán mǎi de qǐ.",
    "note": "N + 高昂 làm vị ngữ.",
    "pair": "价格高昂"
   },
   {
    "promptLang": "vi",
    "prompt": "Chi phí cao ngất khiến nhiều doanh nghiệp nhỏ chùn bước, đó chính là điều khó của việc thay thế nhựa.",
    "answer": "高昂的成本让不少小企业望而却步，这正是塑料替代的难处。",
    "answerPy": "Gāo'áng de chéngběn ràng bùshǎo xiǎo qǐyè wàng'ér quèbù, zhè zhèng shì sùliào tìdài de nánchu.",
    "note": "Kết hợp với thành ngữ 望而却步 của bài.",
    "pair": "高昂的成本"
   }
  ]
 },
 {
  "n": 21,
  "zh": "总计",
  "py": "zǒngjì",
  "pos": "Động từ",
  "vn": "tổng cộng, cộng lại",
  "hv": "tổng kế",
  "em": "🧮",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 合起来计算 — gộp lại mà tính, tổng cộng.",
   "Văn viết, hay gặp trong báo cáo, số liệu: 总计 + số lượng (总计五百人), hoặc làm định ngữ 总计……的. Khẩu ngữ nói 一共 / 总共. Đừng nhầm với 总结 (tổng kết, đúc kết kinh nghiệm)."
  ],
  "usage": "Hay gặp: 总计 + số lượng, 总计生产 / 投入 / 花费…, 共计 (đồng nghĩa văn viết). Báo cáo, thống kê.",
  "collo": [
   "总计五百人",
   "总计生产",
   "总计投入",
   "总计花费"
  ],
  "ex_zh": "全世界总计生产出的90亿吨塑料制品中，被循环利用的只有9%。",
  "ex_py": "Quán shìjiè zǒngjì shēngchǎn chū de 90 yì dūn sùliào zhìpǐn zhōng, bèi xúnhuán lìyòng de zhǐyǒu 9%.",
  "ex_vn": "Trong tổng cộng 9 tỉ tấn sản phẩm nhựa cả thế giới đã sản xuất ra, chỉ có 9% được tái chế.",
  "exList": [
   {
    "zh": "全世界总计生产出的90亿吨塑料制品中，被循环利用的只有9%。",
    "py": "Quán shìjiè zǒngjì shēngchǎn chū de 90 yì dūn sùliào zhìpǐn zhōng, bèi xúnhuán lìyòng de zhǐyǒu 9%.",
    "vn": "Trong tổng cộng 9 tỉ tấn sản phẩm nhựa cả thế giới đã sản xuất ra, chỉ có 9% được tái chế."
   },
   {
    "zh": "这次义卖活动总计筹集善款十二万元。",
    "py": "Zhè cì yìmài huódòng zǒngjì chóují shànkuǎn shí'èr wàn yuán.",
    "vn": "Đợt bán hàng gây quỹ lần này tổng cộng quyên được 120.000 tệ tiền từ thiện."
   },
   {
    "zh": "三天的展会总计接待了两万多名观众。",
    "py": "Sān tiān de zhǎnhuì zǒngjì jiēdài le liǎngwàn duō míng guānzhòng.",
    "vn": "Triển lãm ba ngày tổng cộng đã đón hơn hai vạn lượt khách tham quan."
   }
  ],
  "colloFull": [
   {
    "zh": "总计五百人",
    "py": "zǒngjì wǔbǎi rén",
    "vn": "tổng cộng năm trăm người"
   },
   {
    "zh": "总计生产",
    "py": "zǒngjì shēngchǎn",
    "vn": "tổng cộng sản xuất"
   },
   {
    "zh": "总计投入",
    "py": "zǒngjì tóurù",
    "vn": "tổng vốn đầu tư"
   },
   {
    "zh": "总计花费",
    "py": "zǒngjì huāfèi",
    "vn": "tổng chi phí"
   },
   {
    "zh": "共计",
    "py": "gòngjì",
    "vn": "tổng cộng (đồng nghĩa)"
   }
  ],
  "patterns": [
   {
    "s": "总计 + số lượng",
    "m": "tổng cộng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Học kỳ này cả lớp tổng cộng đã đọc hơn ba trăm cuốn sách.",
    "answer": "这学期全班总计读了三百多本书。",
    "answerPy": "Zhè xuéqī quán bān zǒngjì dú le sānbǎi duō běn shū.",
    "note": "总计 + động từ + số lượng (văn viết) = 一共.",
    "pair": "总计"
   },
   {
    "promptLang": "vi",
    "prompt": "Theo thống kê, năm ngoái thành phố tổng cộng thu gom được 20 vạn tấn rác tái chế.",
    "answer": "据统计，去年全市总计回收了二十万吨可回收垃圾。",
    "answerPy": "Jù tǒngjì, qùnián quánshì zǒngjì huíshōu le èrshí wàn dūn kě huíshōu lājī.",
    "note": "据统计 — mẫu câu báo cáo trong 学以致用 của đơn vị.",
    "pair": "据统计，……总计……"
   }
  ]
 },
 {
  "n": 22,
  "zh": "草草",
  "py": "cǎocǎo",
  "pos": "Phó từ",
  "vn": "qua loa, vội vàng, đại khái",
  "hv": "thảo thảo",
  "em": "🌾",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 不认真，草率；急急忙忙 — không nghiêm túc, cẩu thả; vội vội vàng vàng.",
   "BẪY Hán Việt: 草 ở đây không phải “cỏ” mà là “qua loa” (như 草率 = cẩu thả, 潦草 = chữ viết ngoáy). Làm trạng ngữ: 草草（地）+ V: 草草了事 (làm qua loa cho xong chuyện), 草草收场 (kết thúc vội vàng)."
  ],
  "usage": "Hay gặp: 草草了事, 草草收场, 草草地 + V (丢进 / 吃了几口 / 看了一眼). Mang ý chê. (từ mở rộng *)",
  "collo": [
   "草草了事",
   "草草收场",
   "草草地吃了几口",
   "草草地看了一眼"
  ],
  "ex_zh": "而这些垃圾最终被草草地丢进垃圾箱。",
  "ex_py": "Ér zhèxiē lājī zuìzhōng bèi cǎocǎo de diūjìn lājīxiāng.",
  "ex_vn": "Mà số rác này cuối cùng bị vứt qua loa vào thùng rác.",
  "exList": [
   {
    "zh": "而这些垃圾最终被草草地丢进垃圾箱。",
    "py": "Ér zhèxiē lājī zuìzhōng bèi cǎocǎo de diūjìn lājīxiāng.",
    "vn": "Mà số rác này cuối cùng bị vứt qua loa vào thùng rác."
   },
   {
    "zh": "他怕上班迟到，草草地吃了几口饭就出门了。",
    "py": "Tā pà shàngbān chídào, cǎocǎo de chī le jǐ kǒu fàn jiù chūmén le.",
    "vn": "Sợ đi làm muộn, anh ấy ăn vội vài miếng cơm rồi ra khỏi nhà."
   },
   {
    "zh": "由于观众太少，那场演出只好草草收场。",
    "py": "Yóuyú guānzhòng tài shǎo, nà chǎng yǎnchū zhǐhǎo cǎocǎo shōuchǎng.",
    "vn": "Vì khán giả quá ít, buổi biểu diễn đó đành kết thúc vội vàng."
   }
  ],
  "colloFull": [
   {
    "zh": "草草了事",
    "py": "cǎocǎo liǎoshì",
    "vn": "làm qua loa cho xong"
   },
   {
    "zh": "草草收场",
    "py": "cǎocǎo shōuchǎng",
    "vn": "kết thúc vội vàng"
   },
   {
    "zh": "草草地吃了几口",
    "py": "cǎocǎo de chī le jǐ kǒu",
    "vn": "ăn vội vài miếng"
   },
   {
    "zh": "草草地看了一眼",
    "py": "cǎocǎo de kàn le yì yǎn",
    "vn": "liếc qua loa một cái"
   },
   {
    "zh": "草草结束",
    "py": "cǎocǎo jiéshù",
    "vn": "kết thúc chóng vánh"
   }
  ],
  "patterns": [
   {
    "s": "草草（地）+ V",
    "m": "làm … qua loa, vội vàng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Việc này quan trọng như vậy, tuyệt đối không được làm qua loa cho xong.",
    "answer": "这件事这么重要，千万不能草草了事。",
    "answerPy": "Zhè jiàn shì zhème zhòngyào, qiānwàn bù néng cǎocǎo liǎoshì.",
    "note": "草草了事 — cụm cố định trong 生词表.",
    "pair": "草草了事"
   },
   {
    "promptLang": "vi",
    "prompt": "Cậu ấy liếc qua loa đề bài một cái đã bắt đầu viết, chẳng trách làm sai nhiều thế.",
    "answer": "他草草地看了一眼题目就开始写，怪不得错了那么多。",
    "answerPy": "Tā cǎocǎo de kàn le yì yǎn tímù jiù kāishǐ xiě, guàibude cuò le nàme duō.",
    "note": "草草地 + V + 一眼.",
    "pair": "草草地看了一眼"
   }
  ]
 },
 {
  "n": 23,
  "zh": "瘾",
  "py": "yǐn",
  "pos": "Danh từ",
  "vn": "cơn nghiện, thói nghiện; sự mê mẩn",
  "hv": "ẩn",
  "em": "🚬",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 习惯性或依赖性的不良嗜好 — thói quen xấu mang tính lệ thuộc, nghiện: 烟瘾 (nghiện thuốc lá), 网瘾 (nghiện mạng).",
   "Còn dùng nghĩa vui: thích mê một thứ gì: 过瘾 (đã, sướng), 过足了瘾 (thoả thích). Các động từ đi kèm theo 词语搭配 của sách: 戒瘾 (cai nghiện), 上瘾 (nghiện), 成瘾 (thành nghiện), 过瘾. Trong bài: 戒掉对塑料的“瘾” = cai “cơn nghiện” nhựa (dùng ngoặc kép vì là nghĩa bóng)."
  ],
  "usage": "Hay gặp: 上瘾, 成瘾, 戒瘾, 过瘾 / 过足了瘾, 烟瘾, 网瘾, 对……上瘾, 有……瘾.",
  "collo": [
   "戒瘾",
   "上瘾",
   "成瘾",
   "过足了瘾"
  ],
  "ex_zh": "又怎么可能在一朝一夕就戒掉对塑料的“瘾”？",
  "ex_py": "Yòu zěnme kěnéng zài yìzhāo yìxī jiù jièdiào duì sùliào de “yǐn”?",
  "ex_vn": "Thì làm sao có thể cai “cơn nghiện” nhựa chỉ trong một sớm một chiều?",
  "exList": [
   {
    "zh": "又怎么可能在一朝一夕就戒掉对塑料的“瘾”？",
    "py": "Yòu zěnme kěnéng zài yìzhāo yìxī jiù jièdiào duì sùliào de “yǐn”?",
    "vn": "Thì làm sao có thể cai “cơn nghiện” nhựa chỉ trong một sớm một chiều?"
   },
   {
    "zh": "这款游戏太容易上瘾了，我一玩就停不下来。",
    "py": "Zhè kuǎn yóuxì tài róngyì shàngyǐn le, wǒ yì wán jiù tíng bu xiàlai.",
    "vn": "Trò chơi này dễ nghiện quá, cứ chơi là không dừng được."
   },
   {
    "zh": "爷爷抽了四十年烟，烟瘾特别大，说戒就戒谈何容易。",
    "py": "Yéye chōu le sìshí nián yān, yānyǐn tèbié dà, shuō jiè jiù jiè tánhé róngyì.",
    "vn": "Ông nội hút thuốc bốn mươi năm, nghiện rất nặng, nói bỏ là bỏ đâu có dễ."
   }
  ],
  "colloFull": [
   {
    "zh": "戒瘾",
    "py": "jiè yǐn",
    "vn": "cai nghiện"
   },
   {
    "zh": "上瘾",
    "py": "shàngyǐn",
    "vn": "nghiện, bị nghiện"
   },
   {
    "zh": "成瘾",
    "py": "chéng yǐn",
    "vn": "thành nghiện"
   },
   {
    "zh": "过足了瘾",
    "py": "guòzú le yǐn",
    "vn": "thoả thích, đã đời"
   },
   {
    "zh": "烟瘾",
    "py": "yānyǐn",
    "vn": "cơn nghiện thuốc lá"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 上瘾",
    "m": "nghiện N"
   },
   {
    "s": "戒掉 + 对 N 的瘾",
    "m": "cai cơn nghiện N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhiều người đã nghiện điện thoại mà bản thân không hề hay biết.",
    "answer": "很多人对手机上瘾了，自己却一点儿也不知道。",
    "answerPy": "Hěn duō rén duì shǒujī shàngyǐn le, zìjǐ què yìdiǎnr yě bù zhīdao.",
    "note": "对……上瘾.",
    "pair": "对……上瘾"
   },
   {
    "promptLang": "vi",
    "prompt": "Lần du lịch ấy chúng tôi ăn đồ hải sản thoả thích, nhưng ví tiền thì xẹp hẳn.",
    "answer": "那次旅行我们吃海鲜吃得过足了瘾，钱包却瘪了。",
    "answerPy": "Nà cì lǚxíng wǒmen chī hǎixiān chī de guòzú le yǐn, qiánbāo què biě le.",
    "note": "过足了瘾 (nghĩa vui) — từ 词语搭配.",
    "pair": "过足了瘾"
   }
  ]
 },
 {
  "n": 24,
  "zh": "塑造",
  "py": "sùzào",
  "pos": "Động từ",
  "vn": "tạo dựng, nhào nặn, xây dựng (hình ảnh, nhân cách, đời sống…)",
  "hv": "tố tạo",
  "em": "🗿",
  "lesson": 1,
  "explain": [
   "Nghĩa gốc: nặn tượng (dùng đất, thạch cao… nặn thành hình). Nghĩa thường gặp: khắc hoạ nhân vật trong văn học (塑造人物形象).",
   "Sách giải nghĩa (nghĩa trong bài): 建设；打造 — xây dựng, tạo dựng: 塑造人文精神, 重新塑造被塑料渗透的生活 (tạo dựng lại cuộc sống đã bị nhựa len lỏi). Chú ý 塑 sù chính là chữ 塑 trong 塑料 (nhựa — chất “nặn được”)."
  ],
  "usage": "Hay gặp: 塑造形象 / 人物 / 性格 / 人文精神, 重新塑造, 成功地塑造了…… (từ mở rộng *)",
  "collo": [
   "塑造人文精神",
   "塑造形象",
   "塑造人物",
   "重新塑造"
  ],
  "ex_zh": "重新塑造被塑料慢慢渗透的生活，只有从生活细节中入手。",
  "ex_py": "Chóngxīn sùzào bèi sùliào mànmàn shèntòu de shēnghuó, zhǐyǒu cóng shēnghuó xìjié zhōng rùshǒu.",
  "ex_vn": "Muốn tạo dựng lại cuộc sống đã bị nhựa dần dần len lỏi, chỉ có cách bắt tay từ những chi tiết đời thường.",
  "exList": [
   {
    "zh": "重新塑造被塑料慢慢渗透的生活，只有从生活细节中入手。",
    "py": "Chóngxīn sùzào bèi sùliào mànmàn shèntòu de shēnghuó, zhǐyǒu cóng shēnghuó xìjié zhōng rùshǒu.",
    "vn": "Muốn tạo dựng lại cuộc sống đã bị nhựa dần dần len lỏi, chỉ có cách bắt tay từ những chi tiết đời thường."
   },
   {
    "zh": "这部小说成功地塑造了一位坚强的母亲形象。",
    "py": "Zhè bù xiǎoshuō chénggōng de sùzào le yí wèi jiānqiáng de mǔqīn xíngxiàng.",
    "vn": "Cuốn tiểu thuyết đã khắc hoạ thành công hình ảnh một người mẹ kiên cường."
   },
   {
    "zh": "家庭环境对孩子性格的塑造影响很大。",
    "py": "Jiātíng huánjìng duì háizi xìnggé de sùzào yǐngxiǎng hěn dà.",
    "vn": "Môi trường gia đình ảnh hưởng rất lớn tới việc hun đúc tính cách của trẻ."
   }
  ],
  "colloFull": [
   {
    "zh": "塑造人文精神",
    "py": "sùzào rénwén jīngshén",
    "vn": "xây dựng tinh thần nhân văn"
   },
   {
    "zh": "塑造形象",
    "py": "sùzào xíngxiàng",
    "vn": "tạo dựng hình ảnh"
   },
   {
    "zh": "塑造人物",
    "py": "sùzào rénwù",
    "vn": "khắc hoạ nhân vật"
   },
   {
    "zh": "重新塑造",
    "py": "chóngxīn sùzào",
    "vn": "tạo dựng lại"
   },
   {
    "zh": "塑造性格",
    "py": "sùzào xìnggé",
    "vn": "hun đúc tính cách"
   }
  ],
  "patterns": [
   {
    "s": "塑造 + 形象 / 人物 / 性格",
    "m": "tạo dựng / khắc hoạ / hun đúc …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Công ty bỏ ra không ít tiền để tạo dựng hình ảnh doanh nghiệp xanh.",
    "answer": "公司花了不少钱来塑造绿色企业的形象。",
    "answerPy": "Gōngsī huā le bùshǎo qián lái sùzào lǜsè qǐyè de xíngxiàng.",
    "note": "塑造 + 形象.",
    "pair": "塑造形象"
   },
   {
    "promptLang": "vi",
    "prompt": "Cái mà một ngôi trường hun đúc không chỉ là thành tích, mà còn là nhân cách của học sinh.",
    "answer": "一所学校塑造的不只是学生的成绩，更是学生的人格。",
    "answerPy": "Yì suǒ xuéxiào sùzào de bù zhǐshì xuésheng de chéngjì, gèng shì xuésheng de réngé.",
    "note": "Ôn 不只是……，更是…… (顶石 Bài 1).",
    "pair": "塑造……不只是……，更是……"
   }
  ]
 },
 {
  "n": 25,
  "zh": "入手",
  "py": "rùshǒu",
  "pos": "Động từ",
  "vn": "bắt tay vào, bắt đầu từ",
  "hv": "nhập thủ",
  "em": "✋",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 着手；开始做 — bắt tay vào làm. Ví dụ sách: 从调查研究入手 (bắt đầu từ điều tra nghiên cứu).",
   "Thường đi trong khung 从……入手 (bắt đầu / tìm cách giải quyết từ chỗ …) — xem điểm ngữ pháp số 8. 入手 thường đứng cuối câu/vế, không mang tân ngữ trực tiếp. Trên mạng còn có nghĩa lóng “mua được (món đồ)” — không dùng trong văn viết trang trọng."
  ],
  "usage": "Hay gặp: 从……入手, 从……方面入手, 不知从何入手 (không biết bắt đầu từ đâu), 入手点.",
  "collo": [
   "从调查研究入手",
   "从细节入手",
   "不知从何入手",
   "从小事入手"
  ],
  "ex_zh": "只有从生活细节中入手，才有可能将塑料从我们的生活中剥离。",
  "ex_py": "Zhǐyǒu cóng shēnghuó xìjié zhōng rùshǒu, cái yǒu kěnéng jiāng sùliào cóng wǒmen de shēnghuó zhōng bōlí.",
  "ex_vn": "Chỉ có bắt tay từ những chi tiết đời sống, mới có thể tách nhựa ra khỏi cuộc sống của chúng ta.",
  "exList": [
   {
    "zh": "只有从生活细节中入手，才有可能将塑料从我们的生活中剥离。",
    "py": "Zhǐyǒu cóng shēnghuó xìjié zhōng rùshǒu, cái yǒu kěnéng jiāng sùliào cóng wǒmen de shēnghuó zhōng bōlí.",
    "vn": "Chỉ có bắt tay từ những chi tiết đời sống, mới có thể tách nhựa ra khỏi cuộc sống của chúng ta."
   },
   {
    "zh": "题目太大，我一时不知从何入手。",
    "py": "Tímù tài dà, wǒ yìshí bù zhī cóng hé rùshǒu.",
    "vn": "Đề tài quá rộng, nhất thời tôi không biết bắt đầu từ đâu."
   },
   {
    "zh": "解决交通问题，可以先从完善公共交通入手。",
    "py": "Jiějué jiāotōng wèntí, kěyǐ xiān cóng wánshàn gōnggòng jiāotōng rùshǒu.",
    "vn": "Giải quyết vấn đề giao thông, có thể bắt đầu trước từ việc hoàn thiện giao thông công cộng."
   }
  ],
  "colloFull": [
   {
    "zh": "从调查研究入手",
    "py": "cóng diàochá yánjiū rùshǒu",
    "vn": "bắt tay từ điều tra nghiên cứu"
   },
   {
    "zh": "从细节入手",
    "py": "cóng xìjié rùshǒu",
    "vn": "bắt đầu từ chi tiết"
   },
   {
    "zh": "不知从何入手",
    "py": "bù zhī cóng hé rùshǒu",
    "vn": "không biết bắt đầu từ đâu"
   },
   {
    "zh": "从小事入手",
    "py": "cóng xiǎoshì rùshǒu",
    "vn": "bắt đầu từ việc nhỏ"
   },
   {
    "zh": "从源头入手",
    "py": "cóng yuántóu rùshǒu",
    "vn": "giải quyết từ gốc"
   }
  ],
  "patterns": [
   {
    "s": "从 A 入手",
    "m": "bắt đầu (giải quyết) từ A"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Muốn học tốt tiếng Trung, có thể bắt đầu từ việc nghe nhiều đọc nhiều.",
    "answer": "要学好汉语，不妨从多听多读入手。",
    "answerPy": "Yào xuéhǎo Hànyǔ, bùfáng cóng duō tīng duō dú rùshǒu.",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "从……入手"
   },
   {
    "promptLang": "vi",
    "prompt": "Việc nhiều quá, tôi chẳng biết nên bắt tay từ đâu.",
    "answer": "事情太多了，我都不知道该从何入手。",
    "answerPy": "Shìqing tài duō le, wǒ dōu bù zhīdao gāi cóng hé rùshǒu.",
    "note": "不知从何入手 — 何 = 哪里 (văn viết, ôn 何 顶石 Bài 2).",
    "pair": "不知从何入手"
   }
  ]
 },
 {
  "n": 26,
  "zh": "剥离",
  "py": "bōlí",
  "pos": "Động từ",
  "vn": "tách ra, bóc tách, tách rời",
  "hv": "bác ly",
  "em": "🧅",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 使脱落、分开 — làm cho bong ra, tách rời. Ví dụ sách: 他的写作从一开始就无法同故乡剥离开来 (văn của ông ngay từ đầu đã không thể tách rời quê hương).",
   "剥 có hai cách đọc: bō trong từ ghép văn viết (剥离, 剥削 bóc lột), bāo trong khẩu ngữ (剥香蕉 bóc chuối). Thường dùng khung 将 / 把 A 从 B 中剥离（出来 / 开来）, hoặc A 同 / 与 B 剥离开来."
  ],
  "usage": "Hay gặp: 将……从……中剥离, 与 / 同……剥离开来, 无法剥离, 剥离出来. Văn viết. (từ mở rộng *)",
  "collo": [
   "从生活中剥离",
   "剥离开来",
   "无法剥离",
   "剥离出来"
  ],
  "ex_zh": "才有可能将塑料从我们的生活中剥离。",
  "ex_py": "Cái yǒu kěnéng jiāng sùliào cóng wǒmen de shēnghuó zhōng bōlí.",
  "ex_vn": "Mới có thể tách nhựa ra khỏi cuộc sống của chúng ta.",
  "exList": [
   {
    "zh": "才有可能将塑料从我们的生活中剥离。",
    "py": "Cái yǒu kěnéng jiāng sùliào cóng wǒmen de shēnghuó zhōng bōlí.",
    "vn": "Mới có thể tách nhựa ra khỏi cuộc sống của chúng ta."
   },
   {
    "zh": "他的作品从一开始就无法同故乡剥离开来。",
    "py": "Tā de zuòpǐn cóng yì kāishǐ jiù wúfǎ tóng gùxiāng bōlí kāilái.",
    "vn": "Tác phẩm của ông ngay từ đầu đã không thể tách rời quê hương."
   },
   {
    "zh": "这家公司决定把亏损的业务剥离出去，集中精力发展主业。",
    "py": "Zhè jiā gōngsī juédìng bǎ kuīsǔn de yèwù bōlí chūqu, jízhōng jīnglì fāzhǎn zhǔyè.",
    "vn": "Công ty này quyết định tách bỏ mảng kinh doanh thua lỗ, tập trung sức lực phát triển ngành chính."
   }
  ],
  "colloFull": [
   {
    "zh": "从生活中剥离",
    "py": "cóng shēnghuó zhōng bōlí",
    "vn": "tách ra khỏi cuộc sống"
   },
   {
    "zh": "剥离开来",
    "py": "bōlí kāilái",
    "vn": "tách rời ra"
   },
   {
    "zh": "无法剥离",
    "py": "wúfǎ bōlí",
    "vn": "không thể tách rời"
   },
   {
    "zh": "剥离出来",
    "py": "bōlí chūlai",
    "vn": "bóc tách ra"
   },
   {
    "zh": "与……剥离",
    "py": "yǔ…… bōlí",
    "vn": "tách khỏi …"
   }
  ],
  "patterns": [
   {
    "s": "将 A 从 B 中剥离（出来）",
    "m": "tách A ra khỏi B"
   },
   {
    "s": "A 无法同 B 剥离开来",
    "m": "A không thể tách rời B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Điện thoại đã không thể tách rời khỏi cuộc sống của chúng ta.",
    "answer": "手机已经无法从我们的生活中剥离了。",
    "answerPy": "Shǒujī yǐjīng wúfǎ cóng wǒmen de shēnghuó zhōng bōlí le.",
    "note": "无法 + 从……中剥离.",
    "pair": "无法剥离"
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn hiểu một tác phẩm, không thể tách nó ra khỏi thời đại lúc bấy giờ.",
    "answer": "要理解一部作品，就不能把它从当时的时代中剥离出来。",
    "answerPy": "Yào lǐjiě yí bù zuòpǐn, jiù bù néng bǎ tā cóng dāngshí de shídài zhōng bōlí chūlai.",
    "note": "把 A 从 B 中剥离出来.",
    "pair": "把……从……中剥离出来"
   }
  ]
 },
 {
  "n": 27,
  "zh": "公益",
  "py": "gōngyì",
  "pos": "Danh từ",
  "vn": "công ích, việc công ích, thiện nguyện",
  "hv": "công ích",
  "em": "🤝",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 公共的利益（多指卫生、救济等群众福利事业）— lợi ích công cộng (thường chỉ các việc phúc lợi cho quần chúng như y tế, cứu trợ). Hán Việt “công ích” trùng nghĩa.",
   "Hay làm định ngữ: 公益活动 (hoạt động thiện nguyện / công ích), 公益广告 (quảng cáo công ích, quảng cáo tuyên truyền), 公益组织, 公益平台. 热心公益 = nhiệt tình với việc công ích."
  ],
  "usage": "Hay gặp: 公益活动, 公益组织, 公益平台, 公益广告, 热心公益, 做公益, 社会公益.",
  "collo": [
   "热心公益",
   "公益活动",
   "公益组织",
   "公益广告"
  ],
  "ex_zh": "公益，助力“无塑化”生活",
  "ex_py": "Gōngyì, zhùlì “wú sù huà” shēnghuó",
  "ex_vn": "Công ích — tiếp sức cho cuộc sống “phi nhựa hoá”",
  "exList": [
   {
    "zh": "公益，助力“无塑化”生活",
    "py": "Gōngyì, zhùlì “wú sù huà” shēnghuó",
    "vn": "Công ích — tiếp sức cho cuộc sống “phi nhựa hoá”"
   },
   {
    "zh": "她退休以后热心公益，每周都去社区图书馆帮忙。",
    "py": "Tā tuìxiū yǐhòu rèxīn gōngyì, měi zhōu dōu qù shèqū túshūguǎn bāngmáng.",
    "vn": "Sau khi nghỉ hưu bà nhiệt tình làm việc công ích, tuần nào cũng đến thư viện khu dân cư giúp đỡ."
   },
   {
    "zh": "电视上那条关于节约用水的公益广告，很多人都记得。",
    "py": "Diànshì shàng nà tiáo guānyú jiéyuē yòngshuǐ de gōngyì guǎnggào, hěn duō rén dōu jìde.",
    "vn": "Đoạn quảng cáo công ích về tiết kiệm nước trên tivi, nhiều người vẫn còn nhớ."
   }
  ],
  "colloFull": [
   {
    "zh": "热心公益",
    "py": "rèxīn gōngyì",
    "vn": "nhiệt tình làm việc công ích"
   },
   {
    "zh": "公益活动",
    "py": "gōngyì huódòng",
    "vn": "hoạt động công ích"
   },
   {
    "zh": "公益组织",
    "py": "gōngyì zǔzhī",
    "vn": "tổ chức thiện nguyện"
   },
   {
    "zh": "公益广告",
    "py": "gōngyì guǎnggào",
    "vn": "quảng cáo công ích"
   },
   {
    "zh": "做公益",
    "py": "zuò gōngyì",
    "vn": "làm thiện nguyện"
   }
  ],
  "patterns": [
   {
    "s": "公益 + 活动 / 组织 / 广告 / 平台",
    "m": "… công ích"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ngày càng nhiều sinh viên dùng thời gian rảnh để làm thiện nguyện.",
    "answer": "越来越多的大学生利用业余时间做公益。",
    "answerPy": "Yuèláiyuè duō de dàxuéshēng lìyòng yèyú shíjiān zuò gōngyì.",
    "note": "做公益 = làm thiện nguyện (khẩu ngữ).",
    "pair": "做公益"
   },
   {
    "promptLang": "vi",
    "prompt": "Hoạt động công ích này tuy quy mô nhỏ, nhưng có thể nói là một công đôi việc.",
    "answer": "这次公益活动规模虽小，却可谓一举两得。",
    "answerPy": "Zhè cì gōngyì huódòng guīmó suī xiǎo, què kěwèi yìjǔliǎngdé.",
    "note": "Ôn 可谓 (顶石 Bài 3).",
    "pair": "公益活动"
   }
  ]
 },
 {
  "n": 28,
  "zh": "助力",
  "py": "zhùlì",
  "pos": "Động từ",
  "vn": "tiếp sức, góp sức, hỗ trợ",
  "hv": "trợ lực",
  "em": "🚀",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 帮助 — giúp đỡ. Nhưng 助力 là từ báo chí, khẩu hiệu, mang sắc thái “tiếp thêm sức, thúc đẩy”: 助力绿色生活, 助力乡村振兴.",
   "Thường có tân ngữ là một sự nghiệp, mục tiêu lớn (không nói 助力朋友搬家). Hán Việt “trợ lực” gần với tiếng Việt “trợ lực, tiếp sức”."
  ],
  "usage": "Hay gặp: 助力 + mục tiêu (绿色生活 / 发展 / 乡村振兴 / 环保), 为……助力. Văn viết, khẩu hiệu, tiêu đề. (từ mở rộng *)",
  "collo": [
   "助力绿色生活",
   "助力发展",
   "为……助力",
   "助力环保"
  ],
  "ex_zh": "公益，助力“无塑化”生活",
  "ex_py": "Gōngyì, zhùlì “wú sù huà” shēnghuó",
  "ex_vn": "Công ích — tiếp sức cho cuộc sống “phi nhựa hoá”",
  "exList": [
   {
    "zh": "公益，助力“无塑化”生活",
    "py": "Gōngyì, zhùlì “wú sù huà” shēnghuó",
    "vn": "Công ích — tiếp sức cho cuộc sống “phi nhựa hoá”"
   },
   {
    "zh": "新建的高铁将助力沿线城市的旅游业发展。",
    "py": "Xīnjiàn de gāotiě jiāng zhùlì yánxiàn chéngshì de lǚyóuyè fāzhǎn.",
    "vn": "Tuyến đường sắt cao tốc mới xây sẽ thúc đẩy du lịch của các thành phố dọc tuyến."
   },
   {
    "zh": "志愿者们用自己的方式为这场马拉松比赛助力。",
    "py": "Zhìyuànzhěmen yòng zìjǐ de fāngshì wèi zhè chǎng mǎlāsōng bǐsài zhùlì.",
    "vn": "Các tình nguyện viên góp sức cho cuộc thi marathon theo cách riêng của mình."
   }
  ],
  "colloFull": [
   {
    "zh": "助力绿色生活",
    "py": "zhùlì lǜsè shēnghuó",
    "vn": "tiếp sức cho lối sống xanh"
   },
   {
    "zh": "助力发展",
    "py": "zhùlì fāzhǎn",
    "vn": "thúc đẩy phát triển"
   },
   {
    "zh": "为……助力",
    "py": "wèi…… zhùlì",
    "vn": "góp sức cho …"
   },
   {
    "zh": "助力环保",
    "py": "zhùlì huánbǎo",
    "vn": "chung tay bảo vệ môi trường"
   },
   {
    "zh": "助力乡村振兴",
    "py": "zhùlì xiāngcūn zhènxīng",
    "vn": "góp sức chấn hưng nông thôn"
   }
  ],
  "patterns": [
   {
    "s": "助力 + N（mục tiêu）",
    "m": "tiếp sức cho N"
   },
   {
    "s": "为 + N + 助力",
    "m": "góp sức cho N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nền tảng này dùng công nghệ để góp sức cho giáo dục vùng núi.",
    "answer": "这个平台用科技助力山区教育。",
    "answerPy": "Zhège píngtái yòng kējì zhùlì shānqū jiàoyù.",
    "note": "助力 + lĩnh vực / sự nghiệp.",
    "pair": "助力"
   },
   {
    "promptLang": "vi",
    "prompt": "Chính sách mới ban hành ắt sẽ tiếp sức cho các doanh nghiệp nhỏ, đó là điều hiển nhiên.",
    "answer": "新政策的出台必将助力小企业的发展，这是显而易见的。",
    "answerPy": "Xīn zhèngcè de chūtái bì jiāng zhùlì xiǎo qǐyè de fāzhǎn, zhè shì xiǎn'éryìjiàn de.",
    "note": "Ôn 显而易见 (顶石 Bài 3).",
    "pair": "助力……发展"
   }
  ]
 },
 {
  "n": 29,
  "zh": "借助",
  "py": "jièzhù",
  "pos": "Động từ",
  "vn": "nhờ vào, dựa vào sự giúp đỡ của",
  "hv": "tá trợ",
  "em": "🔭",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 靠别的人或事物的帮助 — dựa vào sự giúp đỡ của người hoặc vật khác. Ví dụ sách: 要看到极远的东西，就得借助望远镜 (muốn thấy vật rất xa thì phải nhờ kính viễn vọng).",
   "Tân ngữ thường là công cụ, phương tiện, sức mạnh bên ngoài: 借助工具 / 网络 / 外力. So với 凭借 (dựa vào ưu thế vốn có của mình), 借助 nhấn mạnh “mượn” sức từ bên ngoài. 借 = mượn, 助 = giúp."
  ],
  "usage": "Hay gặp: 借助 + công cụ / phương tiện (望远镜 / 网络 / 词典 / 外力) + V, 借助……的力量, 借助一系列……",
  "collo": [
   "借助望远镜",
   "借助网络",
   "借助外力",
   "借助词典"
  ],
  "ex_zh": "也在借助一系列公益活动着手改善现状。",
  "ex_py": "Yě zài jièzhù yíxìliè gōngyì huódòng zhuóshǒu gǎishàn xiànzhuàng.",
  "ex_vn": "Cũng đang nhờ vào một loạt hoạt động công ích để bắt tay cải thiện hiện trạng.",
  "exList": [
   {
    "zh": "也在借助一系列公益活动着手改善现状。",
    "py": "Yě zài jièzhù yíxìliè gōngyì huódòng zhuóshǒu gǎishàn xiànzhuàng.",
    "vn": "Cũng đang nhờ vào một loạt hoạt động công ích để bắt tay cải thiện hiện trạng."
   },
   {
    "zh": "要看到极远的东西，就得借助望远镜。",
    "py": "Yào kàndào jí yuǎn de dōngxi, jiù děi jièzhù wàngyuǎnjìng.",
    "vn": "Muốn nhìn thấy vật ở rất xa thì phải nhờ đến kính viễn vọng. (Ví dụ trong 生词表)"
   },
   {
    "zh": "这篇古文太难了，我借助词典才勉强读懂。",
    "py": "Zhè piān gǔwén tài nán le, wǒ jièzhù cídiǎn cái miǎnqiǎng dúdǒng.",
    "vn": "Bài cổ văn này khó quá, tôi phải nhờ từ điển mới đọc hiểu được loáng thoáng."
   }
  ],
  "colloFull": [
   {
    "zh": "借助望远镜",
    "py": "jièzhù wàngyuǎnjìng",
    "vn": "nhờ kính viễn vọng"
   },
   {
    "zh": "借助网络",
    "py": "jièzhù wǎngluò",
    "vn": "nhờ vào mạng internet"
   },
   {
    "zh": "借助外力",
    "py": "jièzhù wàilì",
    "vn": "nhờ sức bên ngoài"
   },
   {
    "zh": "借助词典",
    "py": "jièzhù cídiǎn",
    "vn": "nhờ từ điển"
   },
   {
    "zh": "借助……的力量",
    "py": "jièzhù…… de lìliang",
    "vn": "nhờ sức mạnh của …"
   }
  ],
  "patterns": [
   {
    "s": "借助 + N + V",
    "m": "nhờ N để làm …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhờ vào mạng internet, sản phẩm nông nghiệp của làng chúng tôi đã bán ra cả nước.",
    "answer": "借助互联网，我们村的农产品卖到了全国各地。",
    "answerPy": "Jièzhù hùliánwǎng, wǒmen cūn de nóngchǎnpǐn mài dào le quánguó gèdì.",
    "note": "借助 + phương tiện đứng đầu câu.",
    "pair": "借助互联网"
   },
   {
    "promptLang": "vi",
    "prompt": "Anh ấy không dựa vào sức người khác, hoàn toàn nhờ chính mình mà thành công. (dùng 借助 và 凭借)",
    "answer": "他没有借助别人的力量，完全凭借自己的努力获得了成功。",
    "answerPy": "Tā méiyǒu jièzhù biérén de lìliang, wánquán píngjiè zìjǐ de nǔlì huòdé le chénggōng.",
    "note": "Phân biệt: 借助 = nhờ sức bên ngoài; 凭借 = dựa vào cái mình có (顶石 Bài 3).",
    "pair": "借助 / 凭借"
   }
  ]
 },
 {
  "n": 30,
  "zh": "着手",
  "py": "zhuóshǒu",
  "pos": "Động từ",
  "vn": "bắt tay vào, bắt đầu tiến hành",
  "hv": "trước thủ",
  "em": "🛠️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 开始做；动手 — bắt đầu làm, bắt tay vào. Ví dụ sách: 着手实施计划 (bắt tay thực hiện kế hoạch).",
   "Chú ý cách đọc: 着 ở đây đọc zhuó (không phải zhe / zháo). Khác 入手: 着手 thường có động từ theo sau (着手 + V: 着手改善 / 调查 / 准备), còn 入手 hay đứng cuối trong 从……入手. Văn viết."
  ],
  "usage": "Hay gặp: 着手 + V (实施 / 改善 / 调查 / 准备 / 解决), 从……着手, 着手进行.",
  "collo": [
   "着手实施计划",
   "着手改善",
   "着手调查",
   "着手准备"
  ],
  "ex_zh": "也在借助一系列公益活动着手改善现状，增强环保意识。",
  "ex_py": "Yě zài jièzhù yíxìliè gōngyì huódòng zhuóshǒu gǎishàn xiànzhuàng, zēngqiáng huánbǎo yìshí.",
  "ex_vn": "Cũng đang nhờ một loạt hoạt động công ích để bắt tay cải thiện hiện trạng, nâng cao ý thức bảo vệ môi trường.",
  "exList": [
   {
    "zh": "也在借助一系列公益活动着手改善现状，增强环保意识。",
    "py": "Yě zài jièzhù yíxìliè gōngyì huódòng zhuóshǒu gǎishàn xiànzhuàng, zēngqiáng huánbǎo yìshí.",
    "vn": "Cũng đang nhờ một loạt hoạt động công ích để bắt tay cải thiện hiện trạng, nâng cao ý thức bảo vệ môi trường."
   },
   {
    "zh": "警方已经着手调查这起事故的原因。",
    "py": "Jǐngfāng yǐjīng zhuóshǒu diàochá zhè qǐ shìgù de yuányīn.",
    "vn": "Cảnh sát đã bắt tay điều tra nguyên nhân vụ tai nạn này."
   },
   {
    "zh": "离毕业还有一年，他就着手准备出国留学了。",
    "py": "Lí bìyè hái yǒu yì nián, tā jiù zhuóshǒu zhǔnbèi chūguó liúxué le.",
    "vn": "Còn một năm nữa mới tốt nghiệp, cậu ấy đã bắt tay chuẩn bị đi du học."
   }
  ],
  "colloFull": [
   {
    "zh": "着手实施计划",
    "py": "zhuóshǒu shíshī jìhuà",
    "vn": "bắt tay thực hiện kế hoạch"
   },
   {
    "zh": "着手改善",
    "py": "zhuóshǒu gǎishàn",
    "vn": "bắt tay cải thiện"
   },
   {
    "zh": "着手调查",
    "py": "zhuóshǒu diàochá",
    "vn": "bắt đầu điều tra"
   },
   {
    "zh": "着手准备",
    "py": "zhuóshǒu zhǔnbèi",
    "vn": "bắt tay chuẩn bị"
   },
   {
    "zh": "从……着手",
    "py": "cóng…… zhuóshǒu",
    "vn": "bắt đầu từ …"
   }
  ],
  "patterns": [
   {
    "s": "着手 + V",
    "m": "bắt tay vào làm …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhà trường đã bắt tay cải tạo căng-tin cũ.",
    "answer": "学校已经着手改造旧食堂了。",
    "answerPy": "Xuéxiào yǐjīng zhuóshǒu gǎizào jiù shítáng le.",
    "note": "着手 + động từ hai âm tiết.",
    "pair": "着手 + V"
   },
   {
    "promptLang": "vi",
    "prompt": "Kế hoạch đã bàn xong, việc cấp bách trước mắt là bắt tay thực hiện ngay.",
    "answer": "计划已经讨论好了，眼下的当务之急是马上着手实施。",
    "answerPy": "Jìhuà yǐjīng tǎolùn hǎo le, yǎnxià de dāngwùzhījí shì mǎshàng zhuóshǒu shíshī.",
    "note": "Ôn 当务之急 (顶石 Bài 3).",
    "pair": "着手实施"
   }
  ]
 },
 {
  "n": 31,
  "zh": "携手",
  "py": "xiéshǒu",
  "pos": "Động từ",
  "vn": "chung tay, bắt tay (hợp tác)",
  "hv": "huề thủ",
  "em": "🤜",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 手拉着手，比喻共同做某事 — nắm tay nhau, ví cùng nhau làm một việc. Tiếng Việt: “chung tay, bắt tay nhau”.",
   "Văn viết, tin tức: A 携手 B + V (菜鸟携手通达、百世启动“回箱计划”), 携手合作, 携手共进 (cùng nhau tiến bước), 携手同行."
  ],
  "usage": "Hay gặp: 携手合作, 携手共进, 携手 + đối tác + V, 与……携手, 携手应对.",
  "collo": [
   "携手合作",
   "携手共进",
   "与……携手",
   "携手应对"
  ],
  "ex_zh": "2019年8月，菜鸟携手通达、百世在浙江全面启动“回箱计划”。",
  "ex_py": "2019 nián 8 yuè, Càiniǎo xiéshǒu Tōngdá, Bǎishì zài Zhèjiāng quánmiàn qǐdòng “huí xiāng jìhuà”.",
  "ex_vn": "Tháng 8 năm 2019, Cainiao bắt tay với Tongda, Best khởi động toàn diện “Kế hoạch thu hồi thùng hàng” ở Chiết Giang.",
  "exList": [
   {
    "zh": "2019年8月，菜鸟携手通达、百世在浙江全面启动“回箱计划”。",
    "py": "2019 nián 8 yuè, Càiniǎo xiéshǒu Tōngdá, Bǎishì zài Zhèjiāng quánmiàn qǐdòng “huí xiāng jìhuà”.",
    "vn": "Tháng 8 năm 2019, Cainiao bắt tay với Tongda, Best khởi động toàn diện “Kế hoạch thu hồi thùng hàng” ở Chiết Giang."
   },
   {
    "zh": "面对全球气候变化，各国只有携手合作才能找到出路。",
    "py": "Miànduì quánqiú qìhòu biànhuà, gèguó zhǐyǒu xiéshǒu hézuò cáinéng zhǎodào chūlù.",
    "vn": "Trước biến đổi khí hậu toàn cầu, các nước chỉ có chung tay hợp tác mới tìm được lối ra."
   },
   {
    "zh": "两所大学携手开设了一个新的环境专业。",
    "py": "Liǎng suǒ dàxué xiéshǒu kāishè le yí ge xīn de huánjìng zhuānyè.",
    "vn": "Hai trường đại học bắt tay nhau mở một chuyên ngành môi trường mới."
   }
  ],
  "colloFull": [
   {
    "zh": "携手合作",
    "py": "xiéshǒu hézuò",
    "vn": "chung tay hợp tác"
   },
   {
    "zh": "携手共进",
    "py": "xiéshǒu gòngjìn",
    "vn": "cùng nhau tiến bước"
   },
   {
    "zh": "与……携手",
    "py": "yǔ…… xiéshǒu",
    "vn": "bắt tay với …"
   },
   {
    "zh": "携手应对",
    "py": "xiéshǒu yìngduì",
    "vn": "cùng nhau ứng phó"
   },
   {
    "zh": "携手同行",
    "py": "xiéshǒu tóngháng",
    "vn": "sát cánh đồng hành"
   }
  ],
  "patterns": [
   {
    "s": "A 携手 B + V",
    "m": "A bắt tay B làm …"
   },
   {
    "s": "携手 + 合作 / 共进 / 应对",
    "m": "chung tay …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhà trường bắt tay với doanh nghiệp tổ chức một ngày hội việc làm.",
    "answer": "学校携手企业举办了一场招聘会。",
    "answerPy": "Xuéxiào xiéshǒu qǐyè jǔbàn le yì chǎng zhāopìnhuì.",
    "note": "A 携手 B + V.",
    "pair": "携手"
   },
   {
    "promptLang": "vi",
    "prompt": "Chỉ có các ngành chung tay hợp tác, ô nhiễm trắng mới có hy vọng được giải quyết.",
    "answer": "只有各行业携手合作，白色污染才有望得到解决。",
    "answerPy": "Zhǐyǒu gè hángyè xiéshǒu hézuò, báisè wūrǎn cái yǒuwàng dédào jiějué.",
    "note": "Ôn 有望 (顶石 Bài 3).",
    "pair": "携手合作"
   }
  ]
 },
 {
  "n": 32,
  "zh": "缺失",
  "py": "quēshī",
  "pos": "Động từ",
  "vn": "thiếu, thiếu hụt, mất đi",
  "hv": "khuyết thất",
  "em": "🧩",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 缺少；失去 — thiếu, mất. Ví dụ sách: 体育比赛不能缺失公平公正的原则 (thi đấu thể thao không được thiếu nguyên tắc công bằng).",
   "Văn viết, thường dùng với cái trừu tượng: 意识的缺失 (sự thiếu hụt ý thức), 诚信缺失, 父爱缺失, 填补……的缺失 (lấp chỗ trống). Hay dùng như danh từ sau 的."
  ],
  "usage": "Hay gặp: ……的缺失, 填补……的缺失, 诚信缺失, 意识缺失, 不能缺失……",
  "collo": [
   "填补……的缺失",
   "意识的缺失",
   "诚信缺失",
   "不能缺失……原则"
  ],
  "ex_zh": "越来越多的企业和公益组织也在通过一系列的公益活动去填补人们塑料环保意识的缺失。",
  "ex_py": "Yuèláiyuè duō de qǐyè hé gōngyì zǔzhī yě zài tōngguò yíxìliè de gōngyì huódòng qù tiánbǔ rénmen sùliào huánbǎo yìshí de quēshī.",
  "ex_vn": "Ngày càng nhiều doanh nghiệp và tổ chức công ích cũng đang thông qua hàng loạt hoạt động công ích để lấp đầy sự thiếu hụt ý thức bảo vệ môi trường về nhựa của mọi người.",
  "exList": [
   {
    "zh": "越来越多的企业和公益组织也在通过一系列的公益活动去填补人们塑料环保意识的缺失。",
    "py": "Yuèláiyuè duō de qǐyè hé gōngyì zǔzhī yě zài tōngguò yíxìliè de gōngyì huódòng qù tiánbǔ rénmen sùliào huánbǎo yìshí de quēshī.",
    "vn": "Ngày càng nhiều doanh nghiệp và tổ chức công ích cũng đang thông qua hàng loạt hoạt động công ích để lấp đầy sự thiếu hụt ý thức bảo vệ môi trường về nhựa của mọi người."
   },
   {
    "zh": "体育比赛不能缺失公平公正的原则。",
    "py": "Tǐyù bǐsài bù néng quēshī gōngpíng gōngzhèng de yuánzé.",
    "vn": "Thi đấu thể thao không thể thiếu nguyên tắc công bằng, công chính. (Ví dụ trong 生词表)"
   },
   {
    "zh": "诚信的缺失，会让一个企业很快失去顾客。",
    "py": "Chéngxìn de quēshī, huì ràng yí ge qǐyè hěn kuài shīqù gùkè.",
    "vn": "Sự thiếu vắng chữ tín sẽ khiến một doanh nghiệp nhanh chóng mất khách hàng."
   }
  ],
  "colloFull": [
   {
    "zh": "填补……的缺失",
    "py": "tiánbǔ…… de quēshī",
    "vn": "lấp đầy sự thiếu hụt …"
   },
   {
    "zh": "意识的缺失",
    "py": "yìshí de quēshī",
    "vn": "sự thiếu hụt ý thức"
   },
   {
    "zh": "诚信缺失",
    "py": "chéngxìn quēshī",
    "vn": "thiếu chữ tín"
   },
   {
    "zh": "不能缺失……原则",
    "py": "bù néng quēshī…… yuánzé",
    "vn": "không được thiếu nguyên tắc …"
   },
   {
    "zh": "父爱缺失",
    "py": "fù ài quēshī",
    "vn": "thiếu vắng tình cha"
   }
  ],
  "patterns": [
   {
    "s": "填补 + N + 的缺失",
    "m": "bù lấp sự thiếu hụt N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bố mẹ đi làm xa quanh năm, tình thương thiếu vắng khiến đứa trẻ trở nên rất trầm lặng.",
    "answer": "父母常年在外打工，亲情的缺失让孩子变得很沉默。",
    "answerPy": "Fùmǔ chángnián zài wài dǎgōng, qīnqíng de quēshī ràng háizi biànde hěn chénmò.",
    "note": "……的缺失 làm chủ ngữ.",
    "pair": "……的缺失"
   },
   {
    "promptLang": "vi",
    "prompt": "Thư viện mới lấp đầy chỗ thiếu hụt tài nguyên văn hoá của làng.",
    "answer": "新建的图书馆填补了村里文化资源的缺失。",
    "answerPy": "Xīnjiàn de túshūguǎn tiánbǔ le cūnli wénhuà zīyuán de quēshī.",
    "note": "Ôn từ 资源 + 填补……的缺失.",
    "pair": "填补……的缺失"
   }
  ]
 },
 {
  "n": 33,
  "zh": "巨头",
  "py": "jùtóu",
  "pos": "Danh từ",
  "vn": "ông lớn, “cự đầu” (cá nhân / tập đoàn có thế lực lớn)",
  "hv": "cự đầu",
  "em": "🏢",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 政治、经济界等有较大势力、能左右局势的个人或企业集团 — cá nhân hoặc tập đoàn có thế lực lớn trong chính trị, kinh tế…, có thể chi phối tình hình. Ví dụ sách: 金融巨头 (ông trùm tài chính).",
   "Báo chí Việt Nam cũng dùng “các ông lớn”, “cự đầu công nghệ”. Hay đi sau một lĩnh vực: 互联网巨头, 科技巨头, 零售巨头, 汽车巨头."
  ],
  "usage": "Hay gặp: 互联网巨头, 科技巨头, 金融巨头, 行业巨头, ……界的巨头.",
  "collo": [
   "金融巨头",
   "互联网巨头",
   "科技巨头",
   "行业巨头"
  ],
  "ex_zh": "互联网巨头腾讯虽然不是塑料垃圾的制造者，但在推动无塑化环保进程中也不遗余力。",
  "ex_py": "Hùliánwǎng jùtóu Téngxùn suīrán bú shì sùliào lājī de zhìzàozhě, dàn zài tuīdòng wú sù huà huánbǎo jìnchéng zhōng yě bùyí yúlì.",
  "ex_vn": "Ông lớn internet Tencent tuy không phải là kẻ tạo ra rác nhựa, nhưng cũng dốc hết sức thúc đẩy tiến trình phi nhựa hoá.",
  "exList": [
   {
    "zh": "互联网巨头腾讯虽然不是塑料垃圾的制造者，但在推动无塑化环保进程中也不遗余力。",
    "py": "Hùliánwǎng jùtóu Téngxùn suīrán bú shì sùliào lājī de zhìzàozhě, dàn zài tuīdòng wú sù huà huánbǎo jìnchéng zhōng yě bùyí yúlì.",
    "vn": "Ông lớn internet Tencent tuy không phải là kẻ tạo ra rác nhựa, nhưng cũng dốc hết sức thúc đẩy tiến trình phi nhựa hoá."
   },
   {
    "zh": "几家科技巨头正在人工智能领域展开激烈竞争。",
    "py": "Jǐ jiā kējì jùtóu zhèngzài réngōng zhìnéng lǐngyù zhǎnkāi jīliè jìngzhēng.",
    "vn": "Mấy gã khổng lồ công nghệ đang cạnh tranh khốc liệt trong lĩnh vực trí tuệ nhân tạo."
   },
   {
    "zh": "这家小公司二十年后竟成了行业巨头。",
    "py": "Zhè jiā xiǎo gōngsī èrshí nián hòu jìng chéng le hángyè jùtóu.",
    "vn": "Công ty nhỏ này hai mươi năm sau lại trở thành ông lớn trong ngành."
   }
  ],
  "colloFull": [
   {
    "zh": "金融巨头",
    "py": "jīnróng jùtóu",
    "vn": "ông trùm tài chính"
   },
   {
    "zh": "互联网巨头",
    "py": "hùliánwǎng jùtóu",
    "vn": "ông lớn internet"
   },
   {
    "zh": "科技巨头",
    "py": "kējì jùtóu",
    "vn": "gã khổng lồ công nghệ"
   },
   {
    "zh": "行业巨头",
    "py": "hángyè jùtóu",
    "vn": "ông lớn trong ngành"
   },
   {
    "zh": "零售巨头",
    "py": "língshòu jùtóu",
    "vn": "đại gia bán lẻ"
   }
  ],
  "patterns": [
   {
    "s": "lĩnh vực + 巨头",
    "m": "ông lớn của lĩnh vực …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ngay cả ông lớn bán lẻ cũng bắt đầu cắt giảm bao bì nhựa.",
    "answer": "连零售巨头也开始减少塑料包装了。",
    "answerPy": "Lián língshòu jùtóu yě kāishǐ jiǎnshǎo sùliào bāozhuāng le.",
    "note": "连……也…… + 巨头.",
    "pair": "零售巨头"
   },
   {
    "promptLang": "vi",
    "prompt": "Các ông lớn chen chân vào thị trường này, doanh nghiệp nhỏ còn đường sống không?",
    "answer": "巨头们纷纷插一脚，小企业还有活路吗？",
    "answerPy": "Jùtóu men fēnfēn chā yì jiǎo, xiǎo qǐyè hái yǒu huólù ma?",
    "note": "Ôn 插一脚 (顶石 Bài 3).",
    "pair": "巨头"
   }
  ]
 },
 {
  "n": 34,
  "zh": "源头",
  "py": "yuántóu",
  "pos": "Danh từ",
  "vn": "đầu nguồn, nguồn gốc, gốc rễ",
  "hv": "nguyên đầu",
  "em": "🏞️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 水发源的地方，指事物的根源 — nơi bắt nguồn của dòng nước; chỉ cội nguồn của sự việc. Tiếng Việt: “đầu nguồn, gốc rễ”.",
   "Hay dùng trong giải pháp: 从源头上解决 / 治理 / 减少 (giải quyết từ gốc), 源头减量 (giảm lượng ngay từ đầu nguồn). Gần với 根源 (căn nguyên — thiên về nguyên nhân sâu xa)."
  ],
  "usage": "Hay gặp: 从源头上 + V (解决 / 治理 / 控制 / 堵住), 源头减量, 河流的源头, 追溯源头.",
  "collo": [
   "从源头上解决",
   "源头减量",
   "河流的源头",
   "追溯源头"
  ],
  "ex_zh": "我们看到既有乡村源头垃圾减量的“原生态智慧减塑”计划。",
  "ex_py": "Wǒmen kàndào jì yǒu xiāngcūn yuántóu lājī jiǎnliàng de “yuánshēngtài zhìhuì jiǎn sù” jìhuà.",
  "ex_vn": "Chúng ta thấy có kế hoạch “giảm nhựa thông minh nguyên sinh thái” nhằm giảm rác từ đầu nguồn ở nông thôn.",
  "exList": [
   {
    "zh": "我们看到既有乡村源头垃圾减量的“原生态智慧减塑”计划。",
    "py": "Wǒmen kàndào jì yǒu xiāngcūn yuántóu lājī jiǎnliàng de “yuánshēngtài zhìhuì jiǎn sù” jìhuà.",
    "vn": "Chúng ta thấy có kế hoạch “giảm nhựa thông minh nguyên sinh thái” nhằm giảm rác từ đầu nguồn ở nông thôn."
   },
   {
    "zh": "要治理河流污染，必须先找到污染的源头。",
    "py": "Yào zhìlǐ héliú wūrǎn, bìxū xiān zhǎodào wūrǎn de yuántóu.",
    "vn": "Muốn xử lý ô nhiễm sông, trước hết phải tìm ra nguồn gây ô nhiễm."
   },
   {
    "zh": "这条大江的源头，其实只是雪山下的一条小溪。",
    "py": "Zhè tiáo dà jiāng de yuántóu, qíshí zhǐshì xuěshān xià de yì tiáo xiǎoxī.",
    "vn": "Đầu nguồn của con sông lớn này thật ra chỉ là một con suối nhỏ dưới chân núi tuyết."
   }
  ],
  "colloFull": [
   {
    "zh": "从源头上解决",
    "py": "cóng yuántóu shàng jiějué",
    "vn": "giải quyết từ gốc"
   },
   {
    "zh": "源头减量",
    "py": "yuántóu jiǎnliàng",
    "vn": "giảm lượng từ đầu nguồn"
   },
   {
    "zh": "河流的源头",
    "py": "héliú de yuántóu",
    "vn": "đầu nguồn con sông"
   },
   {
    "zh": "追溯源头",
    "py": "zhuīsù yuántóu",
    "vn": "truy về nguồn gốc"
   },
   {
    "zh": "污染源头",
    "py": "wūrǎn yuántóu",
    "vn": "nguồn gây ô nhiễm"
   }
  ],
  "patterns": [
   {
    "s": "从源头上 + V",
    "m": "(làm gì) từ gốc"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Muốn giảm rác, phải giải quyết vấn đề ngay từ đầu nguồn.",
    "answer": "要减少垃圾，就必须从源头上解决问题。",
    "answerPy": "Yào jiǎnshǎo lājī, jiù bìxū cóng yuántóu shàng jiějué wèntí.",
    "note": "从源头上 + 解决.",
    "pair": "从源头上解决"
   },
   {
    "promptLang": "vi",
    "prompt": "Chỉ phạt người xả rác mà không kiểm soát đầu nguồn thì chỉ là chữa ngọn không chữa gốc.",
    "answer": "只罚乱扔垃圾的人而不控制源头，只是治标不治本。",
    "answerPy": "Zhǐ fá luàn rēng lājī de rén ér bú kòngzhì yuántóu, zhǐshì zhìbiāo bú zhìběn.",
    "note": "Ôn 治标不治本 (顶石 Bài 3).",
    "pair": "控制源头"
   }
  ]
 },
 {
  "n": 35,
  "zh": "原生态",
  "py": "yuánshēngtài",
  "pos": "Danh từ",
  "vn": "trạng thái sinh thái nguyên sơ, nguyên sinh",
  "hv": "nguyên sinh thái",
  "em": "🌿",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 这里指不破坏原来的生态环境，与自然和谐共处的状态 — ở đây chỉ trạng thái không phá hoại môi trường sinh thái vốn có, chung sống hài hoà với tự nhiên. Ví dụ sách: 破坏原生态 / 保护原生态.",
   "Còn làm định ngữ với nghĩa “nguyên bản, mộc, chưa qua chế tác”: 原生态歌曲 (dân ca nguyên bản), 原生态风景, 原生态食品. Tiếng Việt quen “rừng nguyên sinh”, “vẻ đẹp hoang sơ”."
  ],
  "usage": "Hay gặp: 保护原生态, 破坏原生态, 原生态 + N (风景 / 村落 / 歌曲 / 食品). (từ mở rộng *)",
  "collo": [
   "破坏原生态",
   "保护原生态",
   "原生态风景",
   "原生态村落"
  ],
  "ex_zh": "我们看到既有乡村源头垃圾减量的“原生态智慧减塑”计划。",
  "ex_py": "Wǒmen kàndào jì yǒu xiāngcūn yuántóu lājī jiǎnliàng de “yuánshēngtài zhìhuì jiǎn sù” jìhuà.",
  "ex_vn": "Chúng ta thấy có kế hoạch “giảm nhựa thông minh nguyên sinh thái” nhằm giảm rác từ đầu nguồn ở nông thôn.",
  "exList": [
   {
    "zh": "我们看到既有乡村源头垃圾减量的“原生态智慧减塑”计划。",
    "py": "Wǒmen kàndào jì yǒu xiāngcūn yuántóu lājī jiǎnliàng de “yuánshēngtài zhìhuì jiǎn sù” jìhuà.",
    "vn": "Chúng ta thấy có kế hoạch “giảm nhựa thông minh nguyên sinh thái” nhằm giảm rác từ đầu nguồn ở nông thôn."
   },
   {
    "zh": "开发旅游资源的同时，一定要注意保护原生态。",
    "py": "Kāifā lǚyóu zīyuán de tóngshí, yídìng yào zhùyì bǎohù yuánshēngtài.",
    "vn": "Khi khai thác tài nguyên du lịch, nhất định phải chú ý bảo vệ sinh thái nguyên sơ."
   },
   {
    "zh": "很多游客专门来这里欣赏原生态的风景。",
    "py": "Hěn duō yóukè zhuānmén lái zhèli xīnshǎng yuánshēngtài de fēngjǐng.",
    "vn": "Nhiều du khách đến đây chính là để ngắm phong cảnh hoang sơ."
   }
  ],
  "colloFull": [
   {
    "zh": "破坏原生态",
    "py": "pòhuài yuánshēngtài",
    "vn": "phá hoại sinh thái nguyên sơ"
   },
   {
    "zh": "保护原生态",
    "py": "bǎohù yuánshēngtài",
    "vn": "bảo vệ sinh thái nguyên sơ"
   },
   {
    "zh": "原生态风景",
    "py": "yuánshēngtài fēngjǐng",
    "vn": "phong cảnh hoang sơ"
   },
   {
    "zh": "原生态村落",
    "py": "yuánshēngtài cūnluò",
    "vn": "làng giữ nét nguyên sơ"
   },
   {
    "zh": "原生态歌曲",
    "py": "yuánshēngtài gēqǔ",
    "vn": "bài hát dân gian nguyên bản"
   }
  ],
  "patterns": [
   {
    "s": "保护 / 破坏 + 原生态",
    "m": "bảo vệ / phá hoại sinh thái nguyên sơ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hòn đảo nhỏ này vẫn giữ được vẻ hoang sơ nguyên sinh, chưa bị thương mại hoá.",
    "answer": "这个小岛还保持着原生态，没有被商业化。",
    "answerPy": "Zhège xiǎo dǎo hái bǎochí zhe yuánshēngtài, méiyǒu bèi shāngyèhuà.",
    "note": "保持着原生态.",
    "pair": "保持原生态"
   },
   {
    "promptLang": "vi",
    "prompt": "Lẽ ra phát triển du lịch phải có lợi cho làng, ai ngờ lại phá hoại sinh thái nguyên sơ.",
    "answer": "按说发展旅游对村子有好处，没想到反倒破坏了原生态。",
    "answerPy": "Ànshuō fāzhǎn lǚyóu duì cūnzi yǒu hǎochù, méi xiǎngdào fǎndào pòhuài le yuánshēngtài.",
    "note": "Ôn 按说 + 反倒 (顶石 Bài 1).",
    "pair": "破坏原生态"
   }
  ]
 },
 {
  "n": 36,
  "zh": "枚",
  "py": "méi",
  "pos": "Lượng từ",
  "vn": "chiếc, cái, tấm (vật nhỏ)",
  "hv": "mai",
  "em": "🪙",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 跟“个”相近，多用于形体小的东西 — gần nghĩa 个, thường dùng cho vật nhỏ: 一枚邮票 (một con tem), 一枚硬币 (một đồng xu), 一枚奖章 (một tấm huy chương), 一枚戒指 (một chiếc nhẫn).",
   "Sắc thái văn viết hơn 个. Trong bài: 减少一枚塑料袋 — dùng 枚 cho túi nhựa là cách nói tu từ, làm chiếc túi trở nên “nhỏ bé” để kêu gọi giảm từng chiếc một. Thông thường túi nhựa dùng 个 / 只."
  ],
  "usage": "Hay gặp: 一枚 + 邮票 / 硬币 / 奖章 / 金牌 / 戒指 / 鸡蛋 / 导弹.",
  "collo": [
   "一枚邮票",
   "一枚硬币",
   "一枚奖章",
   "一枚金牌"
  ],
  "ex_zh": "号召“减少一枚塑料袋，还给海洋生物一口深呼吸”。",
  "ex_py": "Hàozhào “jiǎnshǎo yì méi sùliàodài, huángěi hǎiyáng shēngwù yì kǒu shēnhūxī”.",
  "ex_vn": "Kêu gọi “bớt một chiếc túi nhựa, trả lại cho sinh vật biển một hơi thở sâu”.",
  "exList": [
   {
    "zh": "号召“减少一枚塑料袋，还给海洋生物一口深呼吸”。",
    "py": "Hàozhào “jiǎnshǎo yì méi sùliàodài, huángěi hǎiyáng shēngwù yì kǒu shēnhūxī”.",
    "vn": "Kêu gọi “bớt một chiếc túi nhựa, trả lại cho sinh vật biển một hơi thở sâu”."
   },
   {
    "zh": "这次运动会，我们学校一共拿到了五枚金牌。",
    "py": "Zhè cì yùndònghuì, wǒmen xuéxiào yígòng nádào le wǔ méi jīnpái.",
    "vn": "Đại hội thể thao lần này, trường chúng tôi tổng cộng giành được năm tấm huy chương vàng."
   },
   {
    "zh": "他在旧书里发现了一枚五十年前的邮票。",
    "py": "Tā zài jiù shū lǐ fāxiàn le yì méi wǔshí nián qián de yóupiào.",
    "vn": "Anh ấy phát hiện trong cuốn sách cũ một con tem từ năm mươi năm trước."
   }
  ],
  "colloFull": [
   {
    "zh": "一枚邮票",
    "py": "yì méi yóupiào",
    "vn": "một con tem"
   },
   {
    "zh": "一枚硬币",
    "py": "yì méi yìngbì",
    "vn": "một đồng xu"
   },
   {
    "zh": "一枚奖章",
    "py": "yì méi jiǎngzhāng",
    "vn": "một tấm huân chương"
   },
   {
    "zh": "一枚金牌",
    "py": "yì méi jīnpái",
    "vn": "một tấm huy chương vàng"
   },
   {
    "zh": "一枚戒指",
    "py": "yì méi jièzhi",
    "vn": "một chiếc nhẫn"
   }
  ],
  "patterns": [
   {
    "s": "一枚 + vật nhỏ",
    "m": "một chiếc / con / tấm …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Anh ấy lấy ra một chiếc nhẫn, cầu hôn bạn gái.",
    "answer": "他拿出一枚戒指，向女朋友求婚。",
    "answerPy": "Tā náchū yì méi jièzhi, xiàng nǚpéngyou qiúhūn.",
    "note": "枚 dùng cho nhẫn, xu, tem, huy chương.",
    "pair": "一枚戒指"
   },
   {
    "promptLang": "vi",
    "prompt": "Đừng coi thường một đồng xu nhỏ, góp gió thành bão mà.",
    "answer": "别小看一枚小小的硬币，积少成多嘛。",
    "answerPy": "Bié xiǎokàn yì méi xiǎoxiǎo de yìngbì, jī shǎo chéng duō ma.",
    "note": "积少成多 = góp gió thành bão.",
    "pair": "一枚硬币"
   }
  ]
 },
 {
  "n": 37,
  "zh": "联动",
  "py": "liándòng",
  "pos": "Động từ",
  "vn": "liên động, phối hợp đồng bộ",
  "hv": "liên động",
  "em": "🔗",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 若干个相关联的事物，一个运动或变化时，其他的也跟着运动或变化 — nhiều sự vật có liên quan, khi một cái chuyển động / thay đổi thì những cái khác cũng thay đổi theo. Ví dụ sách: 上下联动, 联动效应.",
   "Báo chí hay dùng: 线上线下联动 (phối hợp trực tuyến – trực tiếp), 多部门联动 (nhiều ban ngành phối hợp), 联动机制. Hán Việt “liên động”."
  ],
  "usage": "Hay gặp: 线上线下联动, 上下联动, 多部门联动, 联动效应, 联动机制. (từ mở rộng *)",
  "collo": [
   "上下联动",
   "联动效应",
   "线上线下联动",
   "多部门联动"
  ],
  "ex_zh": "在这些线上线下联动的公益活动中，更令人欣慰的是越来越多的孩子参与其中。",
  "ex_py": "Zài zhèxiē xiànshàng xiànxià liándòng de gōngyì huódòng zhōng, gèng lìng rén xīnwèi de shì yuèláiyuè duō de háizi cānyù qízhōng.",
  "ex_vn": "Trong những hoạt động công ích phối hợp trực tuyến – trực tiếp ấy, điều đáng mừng hơn là ngày càng nhiều trẻ em tham gia.",
  "exList": [
   {
    "zh": "在这些线上线下联动的公益活动中，更令人欣慰的是越来越多的孩子参与其中。",
    "py": "Zài zhèxiē xiànshàng xiànxià liándòng de gōngyì huódòng zhōng, gèng lìng rén xīnwèi de shì yuèláiyuè duō de háizi cānyù qízhōng.",
    "vn": "Trong những hoạt động công ích phối hợp trực tuyến – trực tiếp ấy, điều đáng mừng hơn là ngày càng nhiều trẻ em tham gia."
   },
   {
    "zh": "一家大工厂关门，往往会产生联动效应，周边的小店也跟着冷清了。",
    "py": "Yì jiā dà gōngchǎng guānmén, wǎngwǎng huì chǎnshēng liándòng xiàoyìng, zhōubiān de xiǎodiàn yě gēnzhe lěngqing le.",
    "vn": "Một nhà máy lớn đóng cửa thường kéo theo hiệu ứng dây chuyền, các quán nhỏ xung quanh cũng vắng theo."
   },
   {
    "zh": "这次救灾行动是多个部门联动的结果。",
    "py": "Zhè cì jiùzāi xíngdòng shì duō ge bùmén liándòng de jiéguǒ.",
    "vn": "Đợt cứu trợ thiên tai lần này là kết quả của sự phối hợp nhiều ban ngành."
   }
  ],
  "colloFull": [
   {
    "zh": "上下联动",
    "py": "shàngxià liándòng",
    "vn": "trên dưới phối hợp đồng bộ"
   },
   {
    "zh": "联动效应",
    "py": "liándòng xiàoyìng",
    "vn": "hiệu ứng dây chuyền"
   },
   {
    "zh": "线上线下联动",
    "py": "xiànshàng xiànxià liándòng",
    "vn": "phối hợp trực tuyến – trực tiếp"
   },
   {
    "zh": "多部门联动",
    "py": "duō bùmén liándòng",
    "vn": "nhiều ban ngành phối hợp"
   },
   {
    "zh": "联动机制",
    "py": "liándòng jīzhì",
    "vn": "cơ chế phối hợp"
   }
  ],
  "patterns": [
   {
    "s": "A、B 联动",
    "m": "A và B phối hợp đồng bộ"
   },
   {
    "s": "联动 + 效应 / 机制",
    "m": "hiệu ứng / cơ chế liên động"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lần khuyến mãi này cửa hàng trực tuyến và trực tiếp phối hợp, khách hàng đặc biệt đông.",
    "answer": "这次促销活动线上线下联动，顾客特别多。",
    "answerPy": "Zhè cì cùxiāo huódòng xiànshàng xiànxià liándòng, gùkè tèbié duō.",
    "note": "线上线下联动 — cụm của bài.",
    "pair": "线上线下联动"
   },
   {
    "promptLang": "vi",
    "prompt": "Chỉ có trên dưới phối hợp đồng bộ, chính sách mới có thể thật sự đi vào thực tế.",
    "answer": "只有上下联动，政策才能真正落地。",
    "answerPy": "Zhǐyǒu shàngxià liándòng, zhèngcè cáinéng zhēnzhèng luòdì.",
    "note": "联动 + 落地 (từ của bài).",
    "pair": "上下联动"
   }
  ]
 },
 {
  "n": 38,
  "zh": "欣慰",
  "py": "xīnwèi",
  "pos": "Tính từ",
  "vn": "mừng và yên lòng, vui mừng an lòng",
  "hv": "hân úy",
  "em": "😌",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 喜欢而心安 — vui mừng mà yên lòng. Thường là cảm giác của người lớn / người đi trước khi thấy người khác (con cái, học trò, sự việc) tiến bộ, thành công: 父母很欣慰, 令人欣慰.",
   "BẪY: 慰 Hán Việt “úy” như trong 安慰 (an ủi) nhưng 欣慰 KHÔNG phải “an ủi” — 安慰 là động từ (an ủi người khác), 欣慰 là tính từ (chính mình thấy mừng, yên lòng). Đi với 感到, 令人, 很, 的笑容."
  ],
  "usage": "Hay gặp: 感到欣慰, 令人欣慰的是……, 欣慰的笑容, 让……很欣慰.",
  "collo": [
   "欣慰的笑容",
   "感到欣慰",
   "令人欣慰",
   "令人欣慰的是"
  ],
  "ex_zh": "更令人欣慰的是越来越多的孩子参与其中。",
  "ex_py": "Gèng lìng rén xīnwèi de shì yuèláiyuè duō de háizi cānyù qízhōng.",
  "ex_vn": "Điều đáng mừng hơn là ngày càng nhiều trẻ em tham gia vào đó.",
  "exList": [
   {
    "zh": "更令人欣慰的是越来越多的孩子参与其中。",
    "py": "Gèng lìng rén xīnwèi de shì yuèláiyuè duō de háizi cānyù qízhōng.",
    "vn": "Điều đáng mừng hơn là ngày càng nhiều trẻ em tham gia vào đó."
   },
   {
    "zh": "看到学生们一个个找到了满意的工作，老师露出了欣慰的笑容。",
    "py": "Kàndào xuéshengmen yígègè zhǎodào le mǎnyì de gōngzuò, lǎoshī lùchū le xīnwèi de xiàoróng.",
    "vn": "Thấy học trò lần lượt tìm được việc làm ưng ý, cô giáo nở nụ cười mãn nguyện."
   },
   {
    "zh": "儿子终于懂事了，这让母亲感到十分欣慰。",
    "py": "Érzi zhōngyú dǒngshì le, zhè ràng mǔqīn gǎndào shífēn xīnwèi.",
    "vn": "Cậu con trai cuối cùng đã biết nghĩ, điều đó khiến người mẹ hết sức vui lòng."
   }
  ],
  "colloFull": [
   {
    "zh": "欣慰的笑容",
    "py": "xīnwèi de xiàoróng",
    "vn": "nụ cười mãn nguyện"
   },
   {
    "zh": "感到欣慰",
    "py": "gǎndào xīnwèi",
    "vn": "cảm thấy mừng, yên lòng"
   },
   {
    "zh": "令人欣慰",
    "py": "lìng rén xīnwèi",
    "vn": "đáng mừng"
   },
   {
    "zh": "令人欣慰的是",
    "py": "lìng rén xīnwèi de shì",
    "vn": "điều đáng mừng là"
   },
   {
    "zh": "十分欣慰",
    "py": "shífēn xīnwèi",
    "vn": "hết sức vui mừng"
   }
  ],
  "patterns": [
   {
    "s": "令人欣慰的是，……",
    "m": "điều đáng mừng là …"
   },
   {
    "s": "A 让 B 感到欣慰",
    "m": "A khiến B mừng, yên lòng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Điều đáng mừng là, sau trận lũ các em nhỏ trong làng đều đã được đi học trở lại.",
    "answer": "令人欣慰的是，洪水过后村里的孩子们都重新上学了。",
    "answerPy": "Lìng rén xīnwèi de shì, hóngshuǐ guòhòu cūnli de háizimen dōu chóngxīn shàngxué le.",
    "note": "令人欣慰的是 — gần với 可喜的是 (điểm ngữ pháp 9).",
    "pair": "令人欣慰的是"
   },
   {
    "promptLang": "vi",
    "prompt": "Thấy em gái ngày càng tự tin, tôi vừa ngạc nhiên vừa mừng.",
    "answer": "看到妹妹越来越自信，我既意外又欣慰。",
    "answerPy": "Kàndào mèimei yuèláiyuè zìxìn, wǒ jì yìwài yòu xīnwèi.",
    "note": "既……又…… + 欣慰.",
    "pair": "欣慰"
   }
  ]
 },
 {
  "n": 39,
  "zh": "植入",
  "py": "zhírù",
  "pos": "Động từ",
  "vn": "cấy vào, gắn vào; lồng ghép vào; khắc sâu vào",
  "hv": "thực nhập",
  "em": "🌱",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 插入 — cắm vào, cài vào. Ví dụ sách: 植入人体 (cấy vào cơ thể), 植入广告 (lồng ghép quảng cáo), 植入观念 (gieo một quan niệm).",
   "Ba cách dùng hay gặp: y học (植入芯片 / 人工耳蜗 — cấy chip, ốc tai điện tử); quảng cáo (植入广告 = quảng cáo lồng trong phim); nghĩa bóng (理念植入孩子的成长过程 / 植入脑海 — khắc sâu vào tâm trí). 植 = trồng (như 植物)."
  ],
  "usage": "Hay gặp: 植入广告, 植入人体, 植入观念 / 理念, 植入脑海 / 心底. (từ mở rộng *)",
  "collo": [
   "植入人体",
   "植入广告",
   "植入观念",
   "植入脑海"
  ],
  "ex_zh": "无塑化环保理念开始植入孩子的成长过程。",
  "ex_py": "Wú sù huà huánbǎo lǐniàn kāishǐ zhírù háizi de chéngzhǎng guòchéng.",
  "ex_vn": "Quan niệm bảo vệ môi trường phi nhựa bắt đầu được gieo vào quá trình lớn lên của trẻ.",
  "exList": [
   {
    "zh": "无塑化环保理念开始植入孩子的成长过程。",
    "py": "Wú sù huà huánbǎo lǐniàn kāishǐ zhírù háizi de chéngzhǎng guòchéng.",
    "vn": "Quan niệm bảo vệ môi trường phi nhựa bắt đầu được gieo vào quá trình lớn lên của trẻ."
   },
   {
    "zh": "这部电视剧植入的广告太多了，观众看得很不舒服。",
    "py": "Zhè bù diànshìjù zhírù de guǎnggào tài duō le, guānzhòng kàn de hěn bù shūfu.",
    "vn": "Bộ phim truyền hình này lồng quá nhiều quảng cáo, khán giả xem rất khó chịu."
   },
   {
    "zh": "医生在病人体内植入了一个心脏起搏器。",
    "py": "Yīshēng zài bìngrén tǐnèi zhírù le yí ge xīnzàng qǐbóqì.",
    "vn": "Bác sĩ đã cấy một máy tạo nhịp tim vào cơ thể bệnh nhân."
   }
  ],
  "colloFull": [
   {
    "zh": "植入人体",
    "py": "zhírù réntǐ",
    "vn": "cấy vào cơ thể"
   },
   {
    "zh": "植入广告",
    "py": "zhírù guǎnggào",
    "vn": "lồng ghép quảng cáo"
   },
   {
    "zh": "植入观念",
    "py": "zhírù guānniàn",
    "vn": "gieo quan niệm"
   },
   {
    "zh": "植入脑海",
    "py": "zhírù nǎohǎi",
    "vn": "khắc sâu vào tâm trí"
   },
   {
    "zh": "植入心底",
    "py": "zhírù xīndǐ",
    "vn": "in sâu trong lòng"
   }
  ],
  "patterns": [
   {
    "s": "把 A 植入 B",
    "m": "gieo / cấy A vào B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhà trường muốn khắc sâu ý thức an toàn vào tâm trí mỗi học sinh.",
    "answer": "学校希望把安全意识植入每个学生的脑海。",
    "answerPy": "Xuéxiào xīwàng bǎ ānquán yìshí zhírù měi ge xuésheng de nǎohǎi.",
    "note": "把 + quan niệm + 植入 + 脑海.",
    "pair": "植入脑海"
   },
   {
    "promptLang": "vi",
    "prompt": "Lồng ghép quảng cáo vào phim tuy kiếm được tiền, nhưng lồng quá lộ liễu thì khán giả lại ghét.",
    "answer": "在电影中植入广告虽然能赚钱，但植入得太明显，观众反倒反感。",
    "answerPy": "Zài diànyǐng zhōng zhírù guǎnggào suīrán néng zhuànqián, dàn zhírù de tài míngxiǎn, guānzhòng fǎndào fǎngǎn.",
    "note": "Ôn 反倒 (顶石 Bài 1).",
    "pair": "植入广告"
   }
  ]
 },
 {
  "n": 40,
  "zh": "赖以",
  "py": "làiyǐ",
  "pos": "Động từ",
  "vn": "dựa vào (để …), nương nhờ vào (để …)",
  "hv": "lại dĩ",
  "em": "🌍",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 依靠某事物或条件得以（达到某种目的）— dựa vào một sự vật / điều kiện nào đó để (đạt được mục đích nào đó). Ví dụ sách: 赖以生存 (dựa vào đó để sinh tồn), 赖以为生 (dựa vào đó để sống).",
   "Văn viết, cấu trúc cố định: 赖以 + động từ (生存 / 生活 / 发展 / 为生) đứng làm định ngữ trước danh từ: 我们赖以生存的地球 (trái đất mà chúng ta dựa vào để sống). 赖 = dựa (như 依赖 = ỷ lại); 以 = để."
  ],
  "usage": "Hay gặp: 赖以生存的 + N (地球 / 环境 / 土地), 赖以为生, 赖以发展的 + N. Văn viết. (từ mở rộng *)",
  "collo": [
   "赖以生存",
   "赖以为生",
   "赖以生存的地球",
   "赖以发展的基础"
  ],
  "ex_zh": "面对我们赖以生存的地球，尽可能地通过生活的点点滴滴，从自身做起。",
  "ex_py": "Miànduì wǒmen làiyǐ shēngcún de dìqiú, jǐn kěnéng de tōngguò shēnghuó de diǎndiǎn dīdī, cóng zìshēn zuòqǐ.",
  "ex_vn": "Trước trái đất mà chúng ta nương vào để sống, hãy cố hết sức thông qua từng việc nhỏ trong đời sống, bắt đầu từ chính mình.",
  "exList": [
   {
    "zh": "面对我们赖以生存的地球，尽可能地通过生活的点点滴滴，从自身做起。",
    "py": "Miànduì wǒmen làiyǐ shēngcún de dìqiú, jǐn kěnéng de tōngguò shēnghuó de diǎndiǎn dīdī, cóng zìshēn zuòqǐ.",
    "vn": "Trước trái đất mà chúng ta nương vào để sống, hãy cố hết sức thông qua từng việc nhỏ trong đời sống, bắt đầu từ chính mình."
   },
   {
    "zh": "这片海是渔民们赖以为生的地方。",
    "py": "Zhè piàn hǎi shì yúmínmen làiyǐ wéi shēng de dìfang.",
    "vn": "Vùng biển này là nơi ngư dân dựa vào để kiếm sống."
   },
   {
    "zh": "土地是农民赖以生存的根本，不能随便被占用。",
    "py": "Tǔdì shì nóngmín làiyǐ shēngcún de gēnběn, bù néng suíbiàn bèi zhànyòng.",
    "vn": "Đất đai là cái gốc để nông dân sinh tồn, không thể bị chiếm dụng tuỳ tiện."
   }
  ],
  "colloFull": [
   {
    "zh": "赖以生存",
    "py": "làiyǐ shēngcún",
    "vn": "dựa vào để sinh tồn"
   },
   {
    "zh": "赖以为生",
    "py": "làiyǐ wéi shēng",
    "vn": "dựa vào đó mà sống"
   },
   {
    "zh": "赖以生存的地球",
    "py": "làiyǐ shēngcún de dìqiú",
    "vn": "trái đất ta nương thân"
   },
   {
    "zh": "赖以发展的基础",
    "py": "làiyǐ fāzhǎn de jīchǔ",
    "vn": "nền tảng dựa vào để phát triển"
   },
   {
    "zh": "赖以生存的土地",
    "py": "làiyǐ shēngcún de tǔdì",
    "vn": "mảnh đất nuôi sống mình"
   }
  ],
  "patterns": [
   {
    "s": "A 赖以生存的 B",
    "m": "B mà A dựa vào để sống"
   },
   {
    "s": "赖以为生",
    "m": "dựa vào đó mà sống"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nước sạch là tài nguyên mà con người dựa vào để sinh tồn.",
    "answer": "干净的水是人类赖以生存的资源。",
    "answerPy": "Gānjìng de shuǐ shì rénlèi làiyǐ shēngcún de zīyuán.",
    "note": "赖以生存的 + danh từ.",
    "pair": "赖以生存的"
   },
   {
    "promptLang": "vi",
    "prompt": "Làng nghề truyền thống này từng là thứ cả làng dựa vào để sống, giờ lại đang dần biến mất.",
    "answer": "这门传统手艺曾经是全村人赖以为生的本事，如今却在慢慢消失。",
    "answerPy": "Zhè mén chuántǒng shǒuyì céngjīng shì quán cūn rén làiyǐ wéi shēng de běnshi, rújīn què zài mànmàn xiāoshī.",
    "note": "赖以为生 + 曾经……如今却…….",
    "pair": "赖以为生"
   }
  ]
 }
];

var dialogData = [
 {
  "scene": "课文3 · “塑战”能否速决？ · Nguồn: 网易新闻《最严限塑令倒计时，你离奶茶外卖涨价还有多远？》(bài được cải biên)",
  "preQuiz": [
   {
    "q": "为什么说塑料“被誉为人类最伟大的发明之一”？",
    "opts": [
     "因为它价格最便宜",
     "因为它性能独特，被广泛应用",
     "因为它最容易降解"
    ],
    "ans": 1
   },
   {
    "q": "根据课文，塑料垃圾的罪魁祸首是什么？",
    "opts": [
     "塑料袋",
     "塑料吸管",
     "快递箱"
    ],
    "ans": 0
   },
   {
    "q": "为什么作者说科学技术是一把“双刃剑”？",
    "opts": [
     "因为塑料袋只有坏处",
     "因为塑料袋既带来便利，也带来了白色污染",
     "因为科学家不喜欢塑料"
    ],
    "ans": 1
   },
   {
    "q": "一家英国媒体给塑料袋贴上了什么标签？",
    "opts": [
     "人类最伟大的发明",
     "人类最糟糕的发明",
     "最环保的发明"
    ],
    "ans": 1
   },
   {
    "q": "2020年的“禁塑令”和旧版“限塑令”相比，有什么不同？",
    "opts": [
     "更具体、更直接地切入人们的生活",
     "只在农村执行",
     "只限制塑料棉签"
    ],
    "ans": 0
   },
   {
    "q": "在广州的随机采访中，结果怎么样？",
    "opts": [
     "几乎所有人都支持“禁塑令”",
     "近6成居民完全不知道“禁塑令”",
     "大部分人已经不用塑料袋了"
    ],
    "ans": 1
   },
   {
    "q": "2008年的“限塑令”后来变成了什么样子？",
    "opts": [
     "彻底消灭了塑料袋",
     "成了“多加两毛买个袋子”的存在",
     "被大家完全忘记，不再执行"
    ],
    "ans": 1
   },
   {
    "q": "人们为什么对塑料替代品望而却步？",
    "opts": [
     "市面上没有替代品",
     "替代品的成本太高",
     "替代品不好看"
    ],
    "ans": 1
   },
   {
    "q": "根据联合国环境规划署的报告，全世界生产的塑料制品中有多少被循环利用？",
    "opts": [
     "90%",
     "只有9%",
     "大约一半"
    ],
    "ans": 1
   },
   {
    "q": "作者认为什么是“限塑令”的最大敌人？",
    "opts": [
     "超市和菜场",
     "互联网带来的便利生活",
     "政府的政策"
    ],
    "ans": 1
   },
   {
    "q": "菜鸟等快递企业的“回箱计划”主要做什么？",
    "opts": [
     "铺设绿色回收箱，推进快递包装回收再利用",
     "免费给大家送塑料袋",
     "提高快递的价格"
    ],
    "ans": 0
   },
   {
    "q": "在腾讯公益的活动中，作者觉得更令人欣慰的是什么？",
    "opts": [
     "腾讯赚了很多钱",
     "越来越多的孩子参与其中",
     "塑料袋完全消失了"
    ],
    "ans": 1
   },
   {
    "q": "作者认为正确的“无塑化”之路是什么？",
    "opts": [
     "完全依靠政府的禁令",
     "从自身做起，带动身边的人去改变",
     "只使用昂贵的替代品"
    ],
    "ans": 1
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "塑料被誉为人类最伟大的发明之一，因其独特的性能在人类生活中被广泛应用，已经渗透到我们衣食住行的方方面面，在当今人类文明的进程中扮演着举足轻重的角色。",
    "py": "Sùliào bèi yù wéi rénlèi zuì wěidà de fāmíng zhīyī, yīn qí dútè de xìngnéng zài rénlèi shēnghuó zhōng bèi guǎngfàn yìngyòng, yǐjīng shèntòu dào wǒmen yīshí zhùxíng de fāngfāng miànmiàn, zài dāngjīn rénlèi wénmíng de jìnchéng zhōng bànyǎn zhe jǔzú qīngzhòng de juésè.",
    "vn": "Nhựa được mệnh danh là một trong những phát minh vĩ đại nhất của loài người. Nhờ những tính năng độc đáo, nó được ứng dụng rộng rãi trong đời sống con người, đã len lỏi vào mọi mặt ăn, mặc, ở, đi lại của chúng ta, và đóng vai trò hết sức quan trọng trong tiến trình văn minh nhân loại ngày nay."
   },
   {
    "sp": 0,
    "zh": "然而，近年来随着社会的快速发展，塑料垃圾产出量瞬间爆炸，泛滥成灾，其中的罪魁祸首便是塑料袋。",
    "py": "Rán'ér, jìnnián lái suízhe shèhuì de kuàisù fāzhǎn, sùliào lājī chǎnchūliàng shùnjiān bàozhà, fànlàn chéngzāi, qízhōng de zuìkuí huòshǒu biàn shì sùliàodài.",
    "vn": "Thế nhưng, những năm gần đây cùng với sự phát triển nhanh chóng của xã hội, lượng rác nhựa thải ra bùng nổ trong chớp mắt, tràn lan thành thảm hoạ, mà thủ phạm chính trong đó chính là túi nhựa."
   },
   {
    "sp": 0,
    "zh": "科学技术是一把“双刃剑”，诞生于科学家实验室中的塑料袋在给人类生活带来极大便利的同时，也给我们的地球带来了白色污染的顽疾，经久难愈，一家英国媒体痛恨之余，甚至给其贴上“人类最糟糕的发明”的标签。",
    "py": "Kēxué jìshù shì yì bǎ “shuāngrènjiàn”, dànshēng yú kēxuéjiā shíyànshì zhōng de sùliàodài zài gěi rénlèi shēnghuó dàilái jí dà biànlì de tóngshí, yě gěi wǒmen de dìqiú dàilái le báisè wūrǎn de wánjí, jīngjiǔ nán yù, yì jiā Yīngguó méitǐ tònghèn zhīyú, shènzhì gěi qí tiēshàng “rénlèi zuì zāogāo de fāmíng” de biāoqiān.",
    "vn": "Khoa học kỹ thuật là một “con dao hai lưỡi”. Chiếc túi nhựa ra đời trong phòng thí nghiệm của các nhà khoa học, trong khi đem lại cho đời sống con người sự tiện lợi cực lớn, cũng đem đến cho trái đất của chúng ta căn bệnh “ô nhiễm trắng” dai dẳng, lâu ngày khó lành. Một tờ báo Anh căm ghét nó đến mức thậm chí dán cho nó cái nhãn “phát minh tồi tệ nhất của loài người”."
   },
   {
    "sp": 0,
    "zh": "我们深知白色污染的恐怖，但是“无塑化”生活又谈何容易？",
    "py": "Wǒmen shēnzhī báisè wūrǎn de kǒngbù, dànshì “wú sù huà” shēnghuó yòu tánhé róngyì?",
    "vn": "Chúng ta hiểu rõ sự đáng sợ của ô nhiễm trắng, nhưng sống một cuộc sống “không nhựa” đâu phải chuyện dễ?"
   },
   {
    "sp": 0,
    "zh": "“限塑”升级为“禁塑”",
    "py": "“Xiàn sù” shēngjí wéi “jìn sù”",
    "vn": "— “Hạn chế nhựa” nâng cấp thành “cấm nhựa” —"
   },
   {
    "sp": 0,
    "zh": "国家发展改革委、生态环境部2020年1月19日公布《关于进一步加强塑料污染治理的意见》，到2020年底，我国将率先在部分地区、部分领域禁止、限制部分塑料制品的生产、销售和使用，如：一次性塑料棉签、不可降解一次性塑料吸管、不可降解塑料袋等。",
    "py": "Guójiā Fāzhǎn Gǎigéwěi, Shēngtài Huánjìng Bù 2020 nián 1 yuè 19 rì gōngbù «guānyú jìnyíbù jiāqiáng sùliào wūrǎn zhìlǐ de yìjiàn», dào 2020 niándǐ, wǒguó jiāng shuàixiān zài bùfen dìqū, bùfen lǐngyù jìnzhǐ, xiànzhì bùfen sùliào zhìpǐn de shēngchǎn, xiāoshòu hé shǐyòng, rú: yícìxìng sùliào miánqiān, bùkě jiàngjiě yícìxìng sùliào xīguǎn, bùkě jiàngjiě sùliàodài děng.",
    "vn": "Ngày 19 tháng 1 năm 2020, Uỷ ban Phát triển và Cải cách Quốc gia cùng Bộ Sinh thái và Môi trường công bố 《Ý kiến về việc tăng cường hơn nữa công tác xử lý ô nhiễm nhựa》: đến cuối năm 2020, nước ta sẽ đi đầu cấm, hạn chế sản xuất, tiêu thụ và sử dụng một số sản phẩm nhựa ở một số địa phương, một số lĩnh vực, như: tăm bông nhựa dùng một lần, ống hút nhựa dùng một lần không phân huỷ được, túi nhựa không phân huỷ được…"
   },
   {
    "sp": 0,
    "zh": "相比旧版“限塑令”，本次“禁塑令”更具体、更直接地切入了人们的生活。",
    "py": "Xiāngbǐ jiùbǎn “xiànsùlìng”, běn cì “jìnsùlìng” gèng jùtǐ, gèng zhíjiē de qiērù le rénmen de shēnghuó.",
    "vn": "So với “lệnh hạn chế nhựa” bản cũ, “lệnh cấm nhựa” lần này cụ thể hơn và đi thẳng vào đời sống của người dân hơn."
   },
   {
    "sp": 0,
    "zh": "虽然“禁塑令”在部分城市已先行执行，但效果并不理想。有媒体在政策已落地的广州市街头随机采访50位居民，居然有近6成完全不知道“禁塑令”。",
    "py": "Suīrán “jìnsùlìng” zài bùfen chéngshì yǐ xiānxíng zhíxíng, dàn xiàoguǒ bìng bù lǐxiǎng. Yǒu méitǐ zài zhèngcè yǐ luòdì de Guǎngzhōu shì jiētóu suíjī cǎifǎng 50 wèi jūmín, jūrán yǒu jìn 6 chéng wánquán bù zhīdao “jìnsùlìng”.",
    "vn": "Tuy “lệnh cấm nhựa” đã được thực hiện trước ở một số thành phố, nhưng hiệu quả không hề như mong đợi. Có cơ quan báo chí đã phỏng vấn ngẫu nhiên 50 người dân trên đường phố Quảng Châu — nơi chính sách đã đi vào thực tế — vậy mà gần 6 phần 10 hoàn toàn không biết đến “lệnh cấm nhựa”."
   },
   {
    "sp": 0,
    "zh": "2008年的“限塑令”作为当年的社会热点曾广受关注，但在时间消磨下，此后竟成了“多加两毛买个袋子”的存在。此次政令再度升级，真的能减少塑料污染吗？",
    "py": "2008 nián de “xiànsùlìng” zuòwéi dāngnián de shèhuì rèdiǎn céng guǎngshòu guānzhù, dàn zài shíjiān xiāomó xià, cǐhòu jìng chéng le “duō jiā liǎng máo mǎi ge dàizi” de cúnzài. Cǐ cì zhènglìng zàidù shēngjí, zhēn de néng jiǎnshǎo sùliào wūrǎn ma?",
    "vn": "“Lệnh hạn chế nhựa” năm 2008, là điểm nóng xã hội năm đó, từng được quan tâm rộng rãi; nhưng bị thời gian bào mòn, về sau nó lại chỉ còn là chuyện “trả thêm hai hào để mua cái túi”. Lần này chính lệnh lại một lần nữa được nâng cấp, liệu có thật sự giảm được ô nhiễm nhựa?"
   },
   {
    "sp": 0,
    "zh": "“无塑化”前路漫漫",
    "py": "“Wú sù huà” qiánlù mànmàn",
    "vn": "— Con đường “phi nhựa hoá” phía trước còn dằng dặc —"
   },
   {
    "sp": 0,
    "zh": "新版“限塑令”一发布，关于“禁止使用不可降解塑料”这一点，大部分人首先想到的是塑料替代品。其实市面上并不缺乏塑料替代品，但是谈及高昂的成本，人们望而却步。",
    "py": "Xīnbǎn “xiànsùlìng” yì fābù, guānyú “jìnzhǐ shǐyòng bùkě jiàngjiě sùliào” zhè yìdiǎn, dàbùfen rén shǒuxiān xiǎngdào de shì sùliào tìdàipǐn. Qíshí shìmiàn shang bìng bù quēfá sùliào tìdàipǐn, dànshì tánjí gāo'áng de chéngběn, rénmen wàng'ér quèbù.",
    "vn": "“Lệnh hạn chế nhựa” bản mới vừa ban bố, về điểm “cấm dùng nhựa không phân huỷ được”, điều phần lớn mọi người nghĩ tới đầu tiên là đồ thay thế nhựa. Thật ra trên thị trường không hề thiếu đồ thay thế nhựa, nhưng hễ nhắc đến chi phí cao ngất thì người ta liền chùn bước."
   },
   {
    "sp": 0,
    "zh": "如果说替代品的核心在于减少污染，那么塑料回收，更应是我们关注的重点。联合国环境规划署（UNEP）2018年的一份报告称，全世界总计生产出的90亿吨塑料制品中，被循环利用的只有9%。",
    "py": "Rúguǒ shuō tìdàipǐn de héxīn zàiyú jiǎnshǎo wūrǎn, nàme sùliào huíshōu, gèng yīng shì wǒmen guānzhù de zhòngdiǎn. Liánhéguó Huánjìng Guīhuàshǔ (UNEP) 2018 nián de yí fèn bàogào chēng, quán shìjiè zǒngjì shēngchǎn chū de 90 yì dūn sùliào zhìpǐn zhōng, bèi xúnhuán lìyòng de zhǐyǒu 9%.",
    "vn": "Nếu nói cốt lõi của đồ thay thế là giảm ô nhiễm, thì việc thu hồi, tái chế nhựa càng phải là trọng tâm để chúng ta quan tâm. Một báo cáo năm 2018 của Chương trình Môi trường Liên Hợp Quốc (UNEP) cho biết: trong tổng cộng 9 tỉ tấn sản phẩm nhựa cả thế giới đã sản xuất ra, chỉ có 9% được tái chế."
   },
   {
    "sp": 0,
    "zh": "互联网带来的便利生活可以说是“限塑令”的最大敌人。别说超市购物、菜场买菜用几个塑料袋，就是每天中午一份外卖，回家网购些日常用品，随便拆拆快递，都是一堆塑料垃圾，而这些垃圾最终被草草地丢进垃圾箱，已成为我们生活的日常。",
    "py": "Hùliánwǎng dàilái de biànlì shēnghuó kěyǐ shuō shì “xiànsùlìng” de zuìdà dírén. Biéshuō chāoshì gòuwù, càichǎng mǎi cài yòng jǐ ge sùliàodài, jiùshì měitiān zhōngwǔ yí fèn wàimài, huíjiā wǎnggòu xiē rìcháng yòngpǐn, suíbiàn chāichai kuàidì, dōu shì yì duī sùliào lājī, ér zhèxiē lājī zuìzhōng bèi cǎocǎo de diūjìn lājīxiāng, yǐ chéngwéi wǒmen shēnghuó de rìcháng.",
    "vn": "Cuộc sống tiện lợi mà internet mang lại có thể nói là kẻ thù lớn nhất của “lệnh hạn chế nhựa”. Chưa nói đến chuyện đi siêu thị, ra chợ mua rau dùng vài cái túi nhựa, chỉ riêng mỗi trưa một suất đồ ăn ngoài, về nhà mua vài món đồ dùng hằng ngày trên mạng, tiện tay bóc vài gói hàng chuyển phát, cũng đã là cả đống rác nhựa; mà số rác này cuối cùng bị vứt qua loa vào thùng rác — chuyện đó đã trở thành thường ngày trong cuộc sống của chúng ta."
   },
   {
    "sp": 0,
    "zh": "人们早已习惯了有塑料的便利生活，又怎么可能在一朝一夕就戒掉对塑料的“瘾”？重新塑造被塑料慢慢渗透的生活，只有从生活细节中入手，才有可能将塑料从我们的生活中剥离。",
    "py": "Rénmen zǎoyǐ xíguàn le yǒu sùliào de biànlì shēnghuó, yòu zěnme kěnéng zài yìzhāo yìxī jiù jièdiào duì sùliào de “yǐn”? Chóngxīn sùzào bèi sùliào mànmàn shèntòu de shēnghuó, zhǐyǒu cóng shēnghuó xìjié zhōng rùshǒu, cái yǒu kěnéng jiāng sùliào cóng wǒmen de shēnghuó zhōng bōlí.",
    "vn": "Con người từ lâu đã quen với cuộc sống tiện lợi có nhựa, thì làm sao có thể cai “cơn nghiện” nhựa chỉ trong một sớm một chiều? Muốn tạo dựng lại cuộc sống đã bị nhựa dần dần len lỏi, chỉ có bắt tay từ những chi tiết đời thường, mới có thể tách nhựa ra khỏi cuộc sống của chúng ta."
   },
   {
    "sp": 0,
    "zh": "公益，助力“无塑化”生活",
    "py": "Gōngyì, zhùlì “wú sù huà” shēnghuó",
    "vn": "— Công ích tiếp sức cho cuộc sống “phi nhựa hoá” —"
   },
   {
    "sp": 0,
    "zh": "可喜的是，快递或者外卖行业的企业在“惯坏”我们的同时，也在借助一系列公益活动着手改善现状，增强环保意识。",
    "py": "Kěxǐ de shì, kuàidì huòzhě wàimài hángyè de qǐyè zài “guànhuài” wǒmen de tóngshí, yě zài jièzhù yíxìliè gōngyì huódòng zhuóshǒu gǎishàn xiànzhuàng, zēngqiáng huánbǎo yìshí.",
    "vn": "Đáng mừng là, các doanh nghiệp ngành chuyển phát và giao đồ ăn trong khi “chiều hư” chúng ta, cũng đang nhờ vào hàng loạt hoạt động công ích để bắt tay cải thiện hiện trạng, nâng cao ý thức bảo vệ môi trường."
   },
   {
    "sp": 0,
    "zh": "2019年8月，菜鸟携手通达、百世在浙江全面启动“回箱计划”，首批铺设1500个绿色回收箱，推进快递包装分类回收、二次利用，并宣布将在全国投放5万个绿色回收箱。",
    "py": "2019 nián 8 yuè, Càiniǎo xiéshǒu Tōngdá, Bǎishì zài Zhèjiāng quánmiàn qǐdòng “huí xiāng jìhuà”, shǒupī pūshè 1500 ge lǜsè huíshōuxiāng, tuījìn kuàidì bāozhuāng fēnlèi huíshōu, èr cì lìyòng, bìng xuānbù jiāng zài quánguó tóufàng 5 wàn ge lǜsè huíshōuxiāng.",
    "vn": "Tháng 8 năm 2019, Cainiao bắt tay với Tongda và Best khởi động toàn diện “Kế hoạch thu hồi thùng hàng” ở Chiết Giang: đợt đầu đặt 1.500 thùng thu gom xanh, thúc đẩy phân loại thu hồi và tái sử dụng bao bì chuyển phát, đồng thời tuyên bố sẽ đặt 5 vạn thùng thu gom xanh trên cả nước."
   },
   {
    "sp": 0,
    "zh": "参与环保公益活动并不只是外卖快递相关行业的责任，越来越多的企业和公益组织也在通过一系列的公益活动去填补人们塑料环保意识的缺失。",
    "py": "Cānyù huánbǎo gōngyì huódòng bìng bù zhǐshì wàimài kuàidì xiāngguān hángyè de zérèn, yuèláiyuè duō de qǐyè hé gōngyì zǔzhī yě zài tōngguò yíxìliè de gōngyì huódòng qù tiánbǔ rénmen sùliào huánbǎo yìshí de quēshī.",
    "vn": "Tham gia hoạt động công ích vì môi trường không chỉ là trách nhiệm của các ngành liên quan đến giao đồ ăn và chuyển phát; ngày càng nhiều doanh nghiệp và tổ chức công ích cũng đang thông qua hàng loạt hoạt động công ích để lấp đầy sự thiếu hụt ý thức bảo vệ môi trường về nhựa của mọi người."
   },
   {
    "sp": 0,
    "zh": "互联网巨头腾讯虽然不是塑料垃圾的制造者，但在推动无塑化环保进程中也不遗余力。",
    "py": "Hùliánwǎng jùtóu Téngxùn suīrán bú shì sùliào lājī de zhìzàozhě, dàn zài tuīdòng wú sù huà huánbǎo jìnchéng zhōng yě bùyí yúlì.",
    "vn": "Ông lớn internet Tencent tuy không phải là kẻ tạo ra rác nhựa, nhưng cũng dốc toàn lực thúc đẩy tiến trình bảo vệ môi trường phi nhựa hoá."
   },
   {
    "sp": 0,
    "zh": "在国内最大的互联网公益平台“腾讯公益”，我们看到既有乡村源头垃圾减量的“原生态智慧减塑”计划，也有号召“减少一枚塑料袋，还给海洋生物一口深呼吸”的“助力无塑化环保计划”。",
    "py": "Zài guónèi zuìdà de hùliánwǎng gōngyì píngtái “Téngxùn gōngyì”, wǒmen kàndào jì yǒu xiāngcūn yuántóu lājī jiǎnliàng de “yuánshēngtài zhìhuì jiǎn sù” jìhuà, yě yǒu hàozhào “jiǎnshǎo yì méi sùliàodài, huángěi hǎiyáng shēngwù yì kǒu shēnhūxī” de “zhùlì wú sù huà huánbǎo jìhuà”.",
    "vn": "Trên nền tảng công ích internet lớn nhất trong nước là “Tencent Công ích”, chúng ta thấy vừa có kế hoạch “giảm nhựa thông minh nguyên sinh thái” nhằm giảm rác ngay từ đầu nguồn ở nông thôn, vừa có “Kế hoạch tiếp sức bảo vệ môi trường phi nhựa hoá” kêu gọi “bớt một chiếc túi nhựa, trả lại cho sinh vật biển một hơi thở sâu”."
   },
   {
    "sp": 0,
    "zh": "在这些线上线下联动的公益活动中，更令人欣慰的是越来越多的孩子参与其中，无塑化环保理念开始植入孩子的成长过程，并成为孩子们生活的一部分。",
    "py": "Zài zhèxiē xiànshàng xiànxià liándòng de gōngyì huódòng zhōng, gèng lìng rén xīnwèi de shì yuèláiyuè duō de háizi cānyù qízhōng, wú sù huà huánbǎo lǐniàn kāishǐ zhírù háizi de chéngzhǎng guòchéng, bìng chéngwéi háizimen shēnghuó de yí bùfen.",
    "vn": "Trong những hoạt động công ích phối hợp trực tuyến – trực tiếp ấy, điều đáng mừng hơn cả là ngày càng nhiều trẻ em tham gia; quan niệm bảo vệ môi trường phi nhựa hoá bắt đầu được gieo vào quá trình trưởng thành của các em và trở thành một phần cuộc sống của các em."
   },
   {
    "sp": 0,
    "zh": "无论此次“限塑令”能否真正推动“无塑化”生活的实现，面对我们赖以生存的地球，尽可能地通过生活的点点滴滴，从自身做起并带动身边的人去改变，这才是正确的“无塑化”之路。",
    "py": "Wúlùn cǐ cì “xiànsùlìng” néngfǒu zhēnzhèng tuīdòng “wú sù huà” shēnghuó de shíxiàn, miànduì wǒmen làiyǐ shēngcún de dìqiú, jǐn kěnéng de tōngguò shēnghuó de diǎndiǎn dīdī, cóng zìshēn zuòqǐ bìng dàidòng shēnbiān de rén qù gǎibiàn, zhè cái shì zhèngquè de “wú sù huà” zhī lù.",
    "vn": "Bất kể “lệnh hạn chế nhựa” lần này có thật sự thúc đẩy được việc hiện thực hoá cuộc sống “phi nhựa” hay không, thì trước trái đất mà chúng ta nương vào để sinh tồn, cố gắng hết mức thông qua từng việc nhỏ trong đời sống, bắt đầu từ chính mình và kéo theo những người xung quanh cùng thay đổi — đó mới là con đường “phi nhựa hoá” đúng đắn."
   },
   {
    "sp": 0,
    "zh": "塑战，无法速决，但“环保从个人做起”的理念正在深入人心，只有这样才能将“塑战”进行到底。",
    "py": "Sù zhàn, wúfǎ sùjué, dàn “huánbǎo cóng gèrén zuòqǐ” de lǐniàn zhèngzài shēnrù rénxīn, zhǐyǒu zhèyàng cáinéng jiāng “sù zhàn” jìnxíng dàodǐ.",
    "vn": "Cuộc chiến với nhựa không thể đánh nhanh thắng nhanh, nhưng quan niệm “bảo vệ môi trường bắt đầu từ mỗi cá nhân” đang dần đi sâu vào lòng người; chỉ có như vậy mới có thể đưa “cuộc chiến nhựa” đến thắng lợi cuối cùng."
   }
  ]
 }
];

var synonymData = [
 {
  "pair": "入手 — 着手",
  "same": "Đều nghĩa là “bắt tay vào (làm)”, đều có thể đi với 从……: 从……入手 / 从……着手 = bắt đầu (giải quyết) từ …. Khi nói về PHƯƠNG PHÁP bắt đầu từ chỗ nào, hai từ thường thay nhau được.",
  "sameEx": {
   "zh": "解决交通拥堵问题，可以先从发展地铁入手／着手。",
   "vn": "Giải quyết tắc đường, có thể bắt đầu trước từ việc phát triển tàu điện ngầm."
  },
  "items": [
   {
    "word": "入手 rùshǒu",
    "points": [
     "Thường đứng CUỐI vế trong khung 从……入手, KHÔNG mang tân ngữ phía sau.",
     "Nhấn vào “điểm xuất phát, chỗ bắt đầu” của một cách làm.",
     "Khẩu ngữ mạng còn dùng 入手 = mua được, sắm được (刚入手了一部新手机) — nghĩa này 着手 không có."
    ],
    "ex": [
     {
      "zh": "只有从生活细节中入手，才有可能将塑料从我们的生活中剥离。",
      "vn": "Chỉ có bắt tay từ chi tiết đời sống mới có thể tách nhựa khỏi cuộc sống. (Câu bài khoá)"
     },
     {
      "zh": "学写汉字，最好从基本笔画入手。",
      "vn": "Học viết chữ Hán, tốt nhất bắt đầu từ các nét cơ bản."
     }
    ]
   },
   {
    "word": "着手 zhuóshǒu",
    "points": [
     "Thường mang TÂN NGỮ là động từ / danh từ phía sau: 着手改善 / 调查 / 准备 / 研究…….",
     "Nhấn vào “bắt đầu tiến hành” một việc cụ thể, văn viết, báo chí.",
     "Chú ý đọc zhuó, không đọc zháo / zhe."
    ],
    "ex": [
     {
      "zh": "企业也在借助一系列公益活动着手改善现状。",
      "vn": "Doanh nghiệp cũng đang nhờ hàng loạt hoạt động công ích để bắt tay cải thiện hiện trạng. (Theo bài khoá)"
     },
     {
      "zh": "警方已经着手调查这起交通事故。",
      "vn": "Cảnh sát đã bắt tay điều tra vụ tai nạn giao thông này."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "市政府已经＿＿制定新的垃圾分类办法。",
    "options": [
     "着手",
     "入手"
    ],
    "answer": 0,
    "why": "Phía sau có tân ngữ động từ (制定……) → 着手. 入手 không mang tân ngữ."
   },
   {
    "sentence": "写好一篇作文，要从列提纲＿＿。",
    "options": [
     "入手",
     "着手"
    ],
    "answer": 0,
    "both": true,
    "why": "从……入手 ở cuối câu là cách nói quen thuộc nhất; 从……着手 cũng được nhưng 入手 tự nhiên hơn."
   },
   {
    "sentence": "他昨天刚＿＿了一台新电脑，高兴得不得了。",
    "options": [
     "入手",
     "着手"
    ],
    "answer": 0,
    "why": "Nghĩa khẩu ngữ “mua được, sắm được” → chỉ 入手 có."
   },
   {
    "sentence": "两国专家正在＿＿研究这种新病毒。",
    "options": [
     "着手",
     "入手"
    ],
    "answer": 0,
    "why": "着手 + 研究 (động từ tân ngữ) — bắt đầu tiến hành nghiên cứu."
   }
  ]
 },
 {
  "pair": "欣慰 — 安慰",
  "same": "Đều có chữ 慰 (an lòng) và đều liên quan đến cảm giác được nhẹ lòng. Khi làm tính từ chỉ cảm giác của bản thân (感到欣慰 / 感到安慰), hai từ có lúc gần nhau.",
  "sameEx": {
   "zh": "听说孩子在国外一切都好，她心里感到一丝欣慰／安慰。",
   "vn": "Nghe nói con ở nước ngoài mọi việc đều ổn, lòng bà thấy nhẹ nhõm phần nào."
  },
  "items": [
   {
    "word": "欣慰 xīnwèi",
    "points": [
     "TÍNH TỪ: vui mừng và yên lòng vì thấy điều tốt đẹp xảy ra (欣 = vui).",
     "Hay dùng: 感到欣慰, 令人欣慰的是……, 欣慰地笑了; thường là người lớn / người trên thấy kết quả tốt của người dưới.",
     "KHÔNG mang tân ngữ người: không nói 欣慰他."
    ],
    "ex": [
     {
      "zh": "更令人欣慰的是越来越多的孩子参与其中。",
      "vn": "Điều đáng mừng hơn là ngày càng nhiều trẻ em tham gia. (Câu bài khoá)"
     },
     {
      "zh": "看到父亲身体一天天好起来，全家人都很欣慰。",
      "vn": "Thấy bố khoẻ lên từng ngày, cả nhà đều mừng và yên lòng."
     }
    ]
   },
   {
    "word": "安慰 ānwèi",
    "points": [
     "Chủ yếu là ĐỘNG TỪ: an ủi người khác khi họ buồn, thất bại: 安慰他, 安慰一下朋友.",
     "Làm danh từ / tính từ: 得到安慰, 一点儿安慰, 安慰奖 (giải khuyến khích).",
     "Bối cảnh là chuyện buồn; 欣慰 là chuyện vui."
    ],
    "ex": [
     {
      "zh": "她考试没考好，我们都去安慰她。",
      "vn": "Cô ấy thi không tốt, chúng tôi đều đến an ủi cô ấy."
     },
     {
      "zh": "比赛输了，教练拍拍队员的肩膀安慰了几句。",
      "vn": "Thua trận, huấn luyện viên vỗ vai các cầu thủ an ủi vài câu."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "朋友失恋了，你应该好好＿＿他。",
    "options": [
     "安慰",
     "欣慰"
    ],
    "answer": 0,
    "why": "Có tân ngữ người (他), bối cảnh buồn → 安慰 (động từ)."
   },
   {
    "sentence": "学生们都考上了理想的大学，老师感到非常＿＿。",
    "options": [
     "欣慰",
     "安慰"
    ],
    "answer": 0,
    "why": "Vui mừng vì kết quả tốt của học trò → 欣慰."
   },
   {
    "sentence": "＿＿的是，这次地震中没有人员伤亡。",
    "options": [
     "令人欣慰",
     "令人安慰"
    ],
    "answer": 0,
    "why": "Khung cố định 令人欣慰的是…… (điều đáng mừng là …)."
   },
   {
    "sentence": "他没拿到冠军，只得了一个＿＿奖。",
    "options": [
     "安慰",
     "欣慰"
    ],
    "answer": 0,
    "why": "安慰奖 = giải khuyến khích (giải an ủi) — từ cố định."
   }
  ]
 },
 {
  "pair": "随机 — 随意",
  "same": "Đều có chữ 随 (theo) và đều có thể đứng trước động từ, mang ý “không định trước”. Khi nói “chọn đại một cái”, hai từ có thể thay nhau.",
  "sameEx": {
   "zh": "老师从盒子里随机／随意抽了一张卡片。",
   "vn": "Cô giáo rút đại một tấm thẻ trong hộp ra."
  },
  "items": [
   {
    "word": "随机 suíjī",
    "points": [
     "Ngẫu nhiên — theo PHƯƠNG PHÁP khách quan, không có lựa chọn chủ quan: 随机采访, 随机抽样, 随机调查, 随机分配.",
     "Thường dùng trong khoa học, thống kê, báo chí; còn làm định ngữ: 随机性, 随机数.",
     "BẪY: không phải “tuỳ cơ ứng biến” (随机应变 mới là thành ngữ đó)."
    ],
    "ex": [
     {
      "zh": "有媒体在街头随机采访50位居民。",
      "vn": "Có tờ báo phỏng vấn ngẫu nhiên 50 người dân trên phố. (Theo bài khoá)"
     },
     {
      "zh": "考试座位由电脑随机安排。",
      "vn": "Chỗ ngồi thi do máy tính xếp ngẫu nhiên."
     }
    ]
   },
   {
    "word": "随意 suíyì",
    "points": [
     "Tuỳ ý, tuỳ thích — theo Ý MUỐN của mình, có khi mang nghĩa xấu “tuỳ tiện”: 随意丢弃, 随意乱扔.",
     "Dùng trong lời mời lịch sự: 请随意 (xin cứ tự nhiên).",
     "Làm tính từ: 穿得很随意 (ăn mặc thoải mái, xuề xoà)."
    ],
    "ex": [
     {
      "zh": "这些东西使用后常被人们随意丢弃。",
      "vn": "Những thứ này sau khi dùng thường bị người ta vứt bỏ tuỳ tiện."
     },
     {
      "zh": "大家别客气，请随意。",
      "vn": "Mọi người đừng khách sáo, xin cứ tự nhiên."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "不要＿＿乱扔垃圾。",
    "options": [
     "随意",
     "随机"
    ],
    "answer": 0,
    "why": "Vứt rác tuỳ tiện theo ý mình (nghĩa xấu) → 随意."
   },
   {
    "sentence": "研究人员采用＿＿抽样的方法，调查了1000名大学生。",
    "options": [
     "随机",
     "随意"
    ],
    "answer": 0,
    "why": "Phương pháp thống kê khách quan → 随机抽样."
   },
   {
    "sentence": "周末在家，他总是穿得很＿＿。",
    "options": [
     "随意",
     "随机"
    ],
    "answer": 0,
    "why": "Ăn mặc thoải mái, xuề xoà → 随意 (tính từ)."
   },
   {
    "sentence": "电脑会＿＿生成一组六位数的密码。",
    "options": [
     "随机",
     "随意"
    ],
    "answer": 0,
    "why": "Máy tạo ra một cách ngẫu nhiên, khách quan → 随机."
   }
  ]
 }
];

var hvBridgeData = {
 "easy": [
  {
   "zh": "渗透",
   "hv": "thẩm thấu",
   "vn": "thấm vào; len lỏi",
   "note": "Nghĩa đen giống hệt tiếng Việt (thẩm thấu qua màng); nghĩa bóng “len lỏi vào” — 渗透到衣食住行."
  },
  {
   "zh": "进程",
   "hv": "tiến trình",
   "vn": "tiến trình, quá trình phát triển",
   "note": "Trùng khít: 现代化进程 = tiến trình hiện đại hoá."
  },
  {
   "zh": "痛恨",
   "hv": "thống hận",
   "vn": "căm ghét, căm hận",
   "note": "“Thống hận” tiếng Việt cũng có, nhưng tiếng Trung dùng thường hơn nhiều: 痛恨说谎."
  },
  {
   "zh": "公益",
   "hv": "công ích",
   "vn": "công ích, vì lợi ích cộng đồng",
   "note": "Trùng khít: 公益活动 = hoạt động công ích."
  },
  {
   "zh": "原生态",
   "hv": "nguyên sinh thái",
   "vn": "nguyên sơ, giữ nguyên vẻ tự nhiên",
   "note": "Gần với “nguyên sinh” (rừng nguyên sinh); 原生态 còn dùng cho văn hoá, âm nhạc dân gian chưa qua chỉnh sửa."
  },
  {
   "zh": "联动",
   "hv": "liên động",
   "vn": "phối hợp cùng hành động",
   "note": "“Liên động” trong kỹ thuật (cơ cấu liên động); 线上线下联动 = phối hợp trực tuyến và trực tiếp."
  },
  {
   "zh": "再度",
   "hv": "tái độ",
   "vn": "lại một lần nữa",
   "note": "Chữ 再 = tái (tái diễn, tái bản); 再度 = 再次, văn viết."
  },
  {
   "zh": "源头",
   "hv": "nguyên đầu",
   "vn": "đầu nguồn, gốc rễ",
   "note": "源 = nguồn (nguồn gốc); 从源头上解决 = giải quyết từ gốc."
  }
 ],
 "idiom": [
  {
   "zh": "衣食住行",
   "hv": "y thực trú hành",
   "vn": "ăn, mặc, ở, đi lại",
   "note": "Tiếng Việt xếp thứ tự “ăn, mặc, ở, đi lại”; tiếng Trung là 衣 (mặc) trước 食 (ăn)."
  },
  {
   "zh": "举足轻重",
   "hv": "cử túc khinh trọng",
   "vn": "có vai trò hết sức quan trọng",
   "note": "Văn trang trọng tiếng Việt cũng dùng “có vị trí cử túc khinh trọng”."
  },
  {
   "zh": "一朝一夕",
   "hv": "nhất triêu nhất tịch",
   "vn": "một sớm một chiều",
   "note": "Hình ảnh trùng hoàn toàn với câu tiếng Việt “một sớm một chiều”."
  },
  {
   "zh": "深入人心",
   "hv": "thâm nhập nhân tâm",
   "vn": "đi sâu vào lòng người",
   "note": "Dịch sát “đi sâu vào lòng người” là tự nhiên."
  },
  {
   "zh": "罪魁祸首",
   "hv": "tội khôi hoạ thủ",
   "vn": "thủ phạm chính, kẻ đầu sỏ",
   "note": "“Đầu sỏ” ứng với 魁 / 首 (đứng đầu)."
  },
  {
   "zh": "不遗余力",
   "hv": "bất di dư lực",
   "vn": "dốc hết sức, không tiếc sức",
   "note": "遗 = để lại (di sản), 余力 = dư lực: không để lại chút sức thừa nào."
  },
  {
   "zh": "泛滥成灾",
   "hv": "phiếm lạm thành tai",
   "vn": "tràn lan thành nạn",
   "note": "“Lạm” trong “lạm phát, lạm dụng” cũng là 滥 — quá mức."
  },
  {
   "zh": "双刃剑",
   "hv": "song nhận kiếm",
   "vn": "con dao hai lưỡi",
   "note": "Tiếng Việt dùng hình ảnh dao, tiếng Trung dùng kiếm — nghĩa như nhau."
  }
 ],
 "trap": [
  {
   "zh": "恐怖",
   "hv": "khủng bố",
   "vn": "đáng sợ, kinh hoàng",
   "warn": "BẪY: “khủng bố” tiếng Việt thường là terror (tiếng Trung: 恐怖主义 / 恐怖袭击). 恐怖 một mình là tính từ “đáng sợ”: 恐怖电影 = phim kinh dị."
  },
  {
   "zh": "顽疾",
   "hv": "ngoan tật",
   "vn": "bệnh dai dẳng, căn bệnh khó chữa",
   "warn": "BẪY: 顽 ở đây = dai dẳng, cứng đầu (ngoan cố), không phải “ngoan ngoãn”."
  },
  {
   "zh": "随机",
   "hv": "tuỳ cơ",
   "vn": "ngẫu nhiên",
   "warn": "BẪY: không phải “tuỳ cơ ứng biến” (tiếng Trung: 随机应变). 随机采访 = phỏng vấn ngẫu nhiên."
  },
  {
   "zh": "草草",
   "hv": "thảo thảo",
   "vn": "qua loa, vội vàng",
   "warn": "BẪY: không liên quan đến cỏ; 草 ở đây = cẩu thả (như 潦草, “chữ thảo”). 草草了事 = làm qua quýt cho xong."
  },
  {
   "zh": "欣慰",
   "hv": "hân uý",
   "vn": "vui mừng, yên lòng",
   "warn": "BẪY: không phải “an uỷ / an ủi” (安慰). 欣 = vui (hân hoan)."
  },
  {
   "zh": "落地",
   "hv": "lạc địa",
   "vn": "(chính sách) đi vào thực tế",
   "warn": "BẪY: ngoài nghĩa “rơi xuống đất, máy bay hạ cánh”, báo chí dùng 政策落地 = chính sách được thực thi trong thực tế."
  },
  {
   "zh": "到底",
   "hv": "đáo để",
   "vn": "đến cùng; rốt cuộc",
   "warn": "BẪY: “đáo để” tiếng Việt là ghê gớm, quá quắt. 进行到底 = tiến hành đến cùng; 你到底去不去？ = rốt cuộc cậu có đi không?"
  }
 ]
};

var matchData = [
 {
  "left": "扮演",
  "right": "……的角色"
 },
 {
  "left": "贴上",
  "right": "……的标签"
 },
 {
  "left": "戒掉",
  "right": "网瘾"
 },
 {
  "left": "植入",
  "right": "广告"
 },
 {
  "left": "切入",
  "right": "正题"
 },
 {
  "left": "随机",
  "right": "抽样"
 },
 {
  "left": "不可",
  "right": "降解"
 },
 {
  "left": "热心",
  "right": "公益"
 },
 {
  "left": "付出高昂的",
  "right": "代价"
 },
 {
  "left": "填补",
  "right": "空白"
 },
 {
  "left": "草草",
  "right": "了事"
 },
 {
  "left": "线上线下",
  "right": "联动"
 }
];

var fillData = [
 {
  "pre": "这种新型包装材料在自然环境中半年就能完全",
  "blank": "降解",
  "post": "，不会留下污染。",
  "hint": "(phân huỷ)",
  "ans": "降解",
  "exp": "降解 = (chất) phân huỷ; 可降解 / 不可降解塑料."
 },
 {
  "pre": "新的养老政策正式",
  "blank": "落地",
  "post": "以后，老人们办手续方便多了。",
  "hint": "(đi vào thực tế)",
  "ans": "落地",
  "exp": "政策落地 = chính sách được thực thi trong thực tế."
 },
 {
  "pre": "时隔十年，这对老搭档",
  "blank": "再度",
  "post": "合作，拍了一部新电影。",
  "hint": "(lại một lần nữa)",
  "ans": "再度",
  "exp": "再度 = 再次, văn viết, đứng trước động từ."
 },
 {
  "pre": "为了一时的快乐，他付出了",
  "blank": "高昂",
  "post": "的代价，几乎失去了所有朋友。",
  "hint": "(rất cao, đắt)",
  "ans": "高昂",
  "exp": "付出高昂的代价 = trả một cái giá đắt."
 },
 {
  "pre": "这次募捐活动",
  "blank": "总计",
  "post": "收到善款三十多万元。",
  "hint": "(tổng cộng)",
  "ans": "总计",
  "exp": "总计 + số lượng = tổng cộng; văn viết, hay dùng trong báo cáo."
 },
 {
  "pre": "他把作业",
  "blank": "草草",
  "post": "写完，就跑出去踢球了。",
  "hint": "(qua loa, vội vàng)",
  "ans": "草草",
  "exp": "草草 + V = làm qua loa, vội vàng cho xong."
 },
 {
  "pre": "这家小企业",
  "blank": "借助",
  "post": "网络直播，把山里的土特产卖到了全国各地。",
  "hint": "(nhờ vào)",
  "ans": "借助",
  "exp": "借助 + công cụ / sức mạnh bên ngoài = nhờ vào."
 },
 {
  "pre": "接到市民投诉以后，有关部门已经",
  "blank": "着手",
  "post": "处理这件事。",
  "hint": "(bắt tay vào)",
  "ans": "着手",
  "exp": "着手 + V: bắt tay vào làm (đọc zhuóshǒu)."
 },
 {
  "pre": "两所大学",
  "blank": "携手",
  "post": "建立了一个海洋保护研究中心。",
  "hint": "(chung tay)",
  "ans": "携手",
  "exp": "携手 = nắm tay nhau, cùng hợp tác."
 },
 {
  "pre": "由于家庭教育的",
  "blank": "缺失",
  "post": "，这个孩子很早就离开了学校。",
  "hint": "(sự thiếu hụt)",
  "ans": "缺失",
  "exp": "……的缺失 = sự thiếu vắng / thiếu hụt của …."
 },
 {
  "pre": "要想彻底治理河流污染，必须从",
  "blank": "源头",
  "post": "抓起。",
  "hint": "(gốc, đầu nguồn)",
  "ans": "源头",
  "exp": "从源头抓起 / 从源头上解决 = xử lý từ gốc."
 },
 {
  "pre": "看到当年的学生都成了有用的人，老校长感到十分",
  "blank": "欣慰",
  "post": "。",
  "hint": "(vui mừng, yên lòng)",
  "ans": "欣慰",
  "exp": "感到欣慰 = thấy vui mừng yên lòng; không dùng 安慰 ở đây."
 },
 {
  "pre": "水和空气是一切生命",
  "blank": "赖以",
  "post": "生存的基础。",
  "hint": "(dựa vào đó để)",
  "ans": "赖以",
  "exp": "赖以 + V (生存 / 发展) = dựa vào đó mà …."
 },
 {
  "pre": "这部电影成功地",
  "blank": "塑造",
  "post": "了一位平凡而伟大的乡村医生。",
  "hint": "(khắc hoạ, tạo dựng)",
  "ans": "塑造",
  "exp": "塑造 + 形象 / 人物 = khắc hoạ hình tượng."
 }
];

var sortData = [
 {
  "words": [
   "环保",
   "要",
   "从",
   "身边的",
   "小事",
   "入手",
   "。"
  ],
  "ans": "环保要从身边的小事入手。",
  "audio": "环保要从身边的小事入手。"
 },
 {
  "words": [
   "这种",
   "塑料袋",
   "在自然环境中",
   "很难",
   "降解",
   "。"
  ],
  "ans": "这种塑料袋在自然环境中很难降解。",
  "audio": "这种塑料袋在自然环境中很难降解。"
 },
 {
  "words": [
   "新的",
   "垃圾分类政策",
   "已经",
   "在",
   "我们小区",
   "落地了",
   "。"
  ],
  "ans": "新的垃圾分类政策已经在我们小区落地了。",
  "audio": "新的垃圾分类政策已经在我们小区落地了。"
 },
 {
  "words": [
   "记者",
   "在街头",
   "随机",
   "采访了",
   "二十位",
   "市民",
   "。"
  ],
  "ans": "记者在街头随机采访了二十位市民。",
  "audio": "记者在街头随机采访了二十位市民。"
 },
 {
  "words": [
   "几家",
   "快递公司",
   "携手",
   "推出了",
   "绿色包装",
   "计划",
   "。"
  ],
  "ans": "几家快递公司携手推出了绿色包装计划。",
  "audio": "几家快递公司携手推出了绿色包装计划。"
 },
 {
  "words": [
   "高昂的",
   "价格",
   "让",
   "不少",
   "消费者",
   "望而却步",
   "。"
  ],
  "ans": "高昂的价格让不少消费者望而却步。",
  "audio": "高昂的价格让不少消费者望而却步。"
 },
 {
  "words": [
   "他",
   "被",
   "同事们",
   "贴上了",
   "“工作狂”",
   "的标签",
   "。"
  ],
  "ans": "他被同事们贴上了“工作狂”的标签。",
  "audio": "他被同事们贴上了“工作狂”的标签。"
 },
 {
  "words": [
   "环保理念",
   "已经",
   "植入",
   "孩子们的",
   "日常生活",
   "之中",
   "。"
  ],
  "ans": "环保理念已经植入孩子们的日常生活之中。",
  "audio": "环保理念已经植入孩子们的日常生活之中。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "汗水____了他的衬衫，他却一点儿也不觉得累。",
  "opts": [
   "渗透",
   "透露",
   "透明",
   "穿透"
  ],
  "ans": 0,
  "exp": "渗透 = thấm ướt, thấm qua. 透露 = tiết lộ (tin tức); 透明 = trong suốt; 穿透 = xuyên thủng (đạn, ánh sáng)."
 },
 {
  "wrong": "这个国家的城市化____正在不断加快。",
  "opts": [
   "进程",
   "过程",
   "进度",
   "程序"
  ],
  "ans": 0,
  "exp": "城市化进程 = tiến trình đô thị hoá (quá trình phát triển lớn của xã hội). 进度 = tiến độ công việc; 程序 = trình tự, chương trình."
 },
 {
  "wrong": "他这个人最____别人在背后说谎。",
  "opts": [
   "痛恨",
   "痛苦",
   "悔恨",
   "仇恨"
  ],
  "ans": 0,
  "exp": "痛恨 = căm ghét (một hành vi). 痛苦 = đau khổ; 悔恨 = hối hận; 仇恨 = thù hận (với kẻ thù), không đi với hành vi như 说谎."
 },
 {
  "wrong": "这部电影太____了，看完我晚上都不敢一个人睡觉。",
  "opts": [
   "恐怖",
   "恐惧",
   "惊恐",
   "恐慌"
  ],
  "ans": 0,
  "exp": "恐怖 tả sự vật đáng sợ (恐怖电影). 恐惧 / 惊恐 là cảm giác sợ của người; 恐慌 = hoảng loạn (đám đông, xã hội)."
 },
 {
  "wrong": "科学家正在研发一种能在海水中自然____的塑料。",
  "opts": [
   "降解",
   "下降",
   "降低",
   "解决"
  ],
  "ans": 0,
  "exp": "降解 = phân huỷ (vật liệu). 下降 / 降低 = giảm xuống; 解决 = giải quyết."
 },
 {
  "wrong": "他的发言开门见山，一下子就____了主题。",
  "opts": [
   "切入",
   "切断",
   "插入",
   "投入"
  ],
  "ans": 0,
  "exp": "切入主题 = đi thẳng vào chủ đề. 切断 = cắt đứt; 插入 = cắm vào, chèn vào; 投入 = dồn vào, nhập tâm."
 },
 {
  "wrong": "这项改革将在三个城市____试点，然后再推广到全国。",
  "opts": [
   "先行",
   "先进",
   "前进",
   "进行"
  ],
  "ans": 0,
  "exp": "先行试点 = thí điểm trước. 先进 = tiên tiến; 前进 = tiến lên; 进行 không đi với 试点 theo cách này."
 },
 {
  "wrong": "这种进口药价格____，普通家庭根本负担不起。",
  "opts": [
   "高昂",
   "高尚",
   "高档",
   "高超"
  ],
  "ans": 0,
  "exp": "价格高昂 = giá rất cao. 高尚 = cao thượng; 高档 = cao cấp (hàng hoá) — không làm vị ngữ cho 价格; 高超 = cao siêu (kỹ thuật)."
 },
 {
  "wrong": "这件事他只是____处理了一下，问题根本没有解决。",
  "opts": [
   "草草",
   "早早",
   "慢慢",
   "好好"
  ],
  "ans": 0,
  "exp": "草草 = qua loa (hợp với “vấn đề chưa được giải quyết”). 好好 / 慢慢 trái nghĩa với ngữ cảnh; 早早 = sớm."
 },
 {
  "wrong": "她花了半年时间，终于戒掉了熬夜刷手机的____。",
  "opts": [
   "瘾",
   "病",
   "梦",
   "念"
  ],
  "ans": 0,
  "exp": "戒掉……的瘾 = cai cơn nghiện …. 病 = bệnh (không “戒” bệnh); 梦 / 念 không hợp."
 },
 {
  "wrong": "张老板热心____事业，每年都给山区学校捐款。",
  "opts": [
   "公益",
   "公共",
   "利益",
   "公开"
  ],
  "ans": 0,
  "exp": "公益事业 = sự nghiệp công ích. 公共 = công cộng (公共场所); 利益 = lợi ích; 公开 = công khai."
 },
 {
  "wrong": "由于父爱的____，这个孩子的性格有些孤僻。",
  "opts": [
   "缺失",
   "缺点",
   "失去",
   "丢失"
  ],
  "ans": 0,
  "exp": "……的缺失 = sự thiếu vắng (tình cảm, giáo dục). 缺点 = khuyết điểm; 失去 / 丢失 là động từ “mất”, không đứng sau 的 làm danh từ trừu tượng."
 },
 {
  "wrong": "这家科技____去年的营业收入超过了一千亿元。",
  "opts": [
   "巨头",
   "巨人",
   "头目",
   "大头"
  ],
  "ans": 0,
  "exp": "科技巨头 = ông lớn công nghệ. 巨人 = người khổng lồ (vĩ nhân); 头目 = kẻ cầm đầu (nghĩa xấu); 大头 = phần lớn."
 },
 {
  "wrong": "爷爷从口袋里掏出一____硬币递给了孙子。",
  "opts": [
   "枚",
   "张",
   "条",
   "把"
  ],
  "ans": 0,
  "exp": "枚 là lượng từ cho vật nhỏ, tròn: 一枚硬币 / 奖牌 / 邮票. 张 dùng cho vật phẳng (纸币); 条, 把 không hợp."
 },
 {
  "wrong": "看到女儿一天天长大、懂事，妈妈心里很____。",
  "opts": [
   "欣慰",
   "安慰",
   "慰问",
   "欣赏"
  ],
  "ans": 0,
  "exp": "欣慰 = vui mừng, yên lòng. 安慰 = an ủi (người khác); 慰问 = thăm hỏi; 欣赏 = thưởng thức, đánh giá cao."
 },
 {
  "wrong": "通过线上线下____，这次公益跑吸引了上百万人参加。",
  "opts": [
   "联动",
   "联系",
   "运动",
   "联络"
  ],
  "ans": 0,
  "exp": "线上线下联动 = phối hợp trực tuyến và trực tiếp. 联系 / 联络 = liên lạc; 运动 = vận động, thể thao."
 }
];

var translateData = [
 {
  "vi": "Muốn giảm rác nhựa, chúng ta nên bắt đầu từ việc nói không với ống hút nhựa.",
  "zh": "要减少塑料垃圾，我们应该从拒绝使用塑料吸管入手。",
  "py": "Yào jiǎnshǎo sùliào lājī, wǒmen yīnggāi cóng jùjué shǐyòng sùliào xīguǎn rùshǒu.",
  "goiY": [
   "从……入手",
   "拒绝",
   "吸管"
  ],
  "giai": "“bắt đầu từ việc …” → 从 + cụm động từ + 入手; “nói không với” dịch 拒绝 cho gọn."
 },
 {
  "vi": "Đừng nói người già, ngay cả người trẻ cũng chưa chắc biết cách phân loại rác.",
  "zh": "别说老年人了，就是年轻人都不一定知道怎么给垃圾分类。",
  "py": "Biéshuō lǎoniánrén le, jiùshì niánqīngrén dōu bù yídìng zhīdao zěnme gěi lājī fēnlèi.",
  "goiY": [
   "别说……，就是……都……",
   "不一定",
   "给垃圾分类"
  ],
  "giai": "Khung 别说 A 了，就是 B 都…… ; “chưa chắc” = 不一定."
 },
 {
  "vi": "Đáng mừng là ngày càng nhiều quán cà phê đã dùng ống hút giấy thay cho ống hút nhựa.",
  "zh": "可喜的是，越来越多的咖啡店已经用纸吸管代替了塑料吸管。",
  "py": "Kěxǐ de shì, yuèláiyuè duō de kāfēidiàn yǐjīng yòng zhǐ xīguǎn dàitì le sùliào xīguǎn.",
  "goiY": [
   "可喜的是",
   "用 A 代替 B",
   "越来越多的"
  ],
  "giai": "“Đáng mừng là” đặt đầu câu = 可喜的是; “dùng A thay cho B” = 用 A 代替 B."
 },
 {
  "vi": "Ngày nay điện thoại đã len lỏi vào mọi mặt ăn, mặc, ở, đi lại; muốn sống một tuần không có điện thoại đâu phải chuyện dễ.",
  "zh": "如今手机已经渗透到衣食住行的方方面面，想一个星期不用手机，谈何容易。",
  "py": "Rújīn shǒujī yǐjīng shèntòu dào yīshí zhùxíng de fāngfāng miànmiàn, xiǎng yí ge xīngqī búyòng shǒujī, tánhé róngyì.",
  "goiY": [
   "渗透到……的方方面面",
   "衣食住行",
   "谈何容易"
  ],
  "giai": "Ba điểm của bài trong một câu: 渗透到……, 衣食住行, 谈何容易 (đứng cuối)."
 },
 {
  "vi": "Thành phố này đi đầu thực hiện phân loại rác, được mệnh danh là “thành phố xanh” của cả nước.",
  "zh": "这座城市率先实行垃圾分类，被誉为全国的“绿色城市”。",
  "py": "Zhè zuò chéngshì shuàixiān shíxíng lājī fēnlèi, bèi yù wéi quánguó de “lǜsè chéngshì”.",
  "goiY": [
   "率先 (顶石 Bài 3)",
   "实行",
   "被誉为"
  ],
  "giai": "“Đi đầu” = 率先 (ôn Bài 3); “được mệnh danh là” = 被誉为 + danh hiệu."
 },
 {
  "vi": "Cuộc chiến với rác nhựa không phải chuyện một sớm một chiều; chỉ khi mỗi người đều hành động thì mới tiến hành được nó đến cùng.",
  "zh": "对抗塑料垃圾的战斗并非一朝一夕之事，只有每个人都行动起来，才能将它进行到底。",
  "py": "Duìkàng sùliào lājī de zhàndòu bìngfēi yìzhāo yìxī zhī shì, zhǐyǒu měi ge rén dōu xíngdòng qǐlai, cáinéng jiāng tā jìnxíng dàodǐ.",
  "goiY": [
   "并非一朝一夕之事",
   "只有……才……",
   "将……进行到底"
  ],
  "giai": "“không phải chuyện một sớm một chiều” = 并非一朝一夕之事; khung 只有……才能将……进行到底."
 }
];

var translateDataRev = [
 {
  "vi": "Nền tảng giao đồ ăn này nhờ vào dữ liệu lớn để bắt tay giảm lãng phí bộ đồ ăn dùng một lần.",
  "zh": "这家外卖平台借助大数据，着手减少一次性餐具的浪费。",
  "py": "Zhè jiā wàimài píngtái jièzhù dà shùjù, zhuóshǒu jiǎnshǎo yícìxìng cānjù de làngfèi.",
  "goiY": [
   "借助 = nhờ vào",
   "着手 = bắt tay vào",
   "一次性餐具 = bộ đồ ăn dùng một lần"
  ],
  "giai": "借助 dịch “nhờ vào”; 着手减少 = bắt tay giảm. Đừng dịch 外卖平台 thành “bình đài bán ngoài” — đó là “nền tảng / ứng dụng giao đồ ăn”."
 },
 {
  "vi": "Nhìn bức ảnh con rùa biển bị túi nhựa quấn chặt, không ít cư dân mạng vừa đau lòng, vừa bắt đầu tự xem lại thói quen tiêu dùng của mình.",
  "zh": "看到海龟被塑料袋缠住的照片，不少网友痛心之余，开始反思自己的消费习惯。",
  "py": "Kàndào hǎiguī bèi sùliàodài chánzhù de zhàopiàn, bùshǎo wǎngyǒu tòngxīn zhīyú, kāishǐ fǎnsī zìjǐ de xiāofèi xíguàn.",
  "goiY": [
   "痛心之余 = vừa đau lòng, (lại) …",
   "反思 = tự xem lại, suy ngẫm lại",
   "网友 = cư dân mạng"
  ],
  "giai": "……之余 dịch “vừa …, vừa …” cho tự nhiên; 反思 không dịch “phản tư” mà là “tự xem lại”."
 },
 {
  "vi": "Một số nhà buôn dán cho sản phẩm cái nhãn “thân thiện với môi trường”, thực ra chẳng qua là để bán được giá cao.",
  "zh": "一些商家给产品贴上“环保”的标签，其实不过是为了卖个好价钱。",
  "py": "Yìxiē shāngjiā gěi chǎnpǐn tiēshàng “huánbǎo” de biāoqiān, qíshí búguò shì wèile mài ge hǎo jiàqián.",
  "goiY": [
   "给……贴上……的标签",
   "不过是 = chẳng qua là",
   "卖个好价钱 = bán được giá"
  ],
  "giai": "Ở đây 标签 vừa nghĩa đen vừa nghĩa bóng → dịch “dán nhãn” là khéo; 环保 trong ngữ cảnh sản phẩm = “thân thiện với môi trường”."
 },
 {
  "vi": "Loại ô nhiễm này một khi đã hình thành thì dai dẳng khó chữa, cái giá để khắc phục thường vô cùng đắt đỏ.",
  "zh": "这种污染一旦形成，便经久难愈，治理的代价往往十分高昂。",
  "py": "Zhè zhǒng wūrǎn yídàn xíngchéng, biàn jīngjiǔ nán yù, zhìlǐ de dàijià wǎngwǎng shífēn gāo'áng.",
  "goiY": [
   "一旦……便……",
   "经久难愈 = lâu ngày khó lành",
   "代价高昂 = cái giá đắt"
  ],
  "giai": "经久难愈 với “ô nhiễm” dịch “dai dẳng khó chữa”; 治理 trong môi trường = khắc phục, xử lý (không dịch “cai trị”)."
 },
 {
  "vi": "Trái đất là ngôi nhà mà loài người dựa vào để sinh tồn, bảo vệ nó là trách nhiệm không thể chối từ của mỗi người.",
  "zh": "地球是人类赖以生存的家园，保护它是每个人义不容辞的责任。",
  "py": "Dìqiú shì rénlèi làiyǐ shēngcún de jiāyuán, bǎohù tā shì měi ge rén yìbùróngcí de zérèn.",
  "goiY": [
   "赖以生存 = dựa vào để sinh tồn",
   "家园 = ngôi nhà, quê hương",
   "义不容辞 = không thể chối từ"
  ],
  "giai": "赖以生存的家园 → đảo trật tự: “ngôi nhà mà loài người dựa vào để sinh tồn”."
 }
];

var writingData = {
 "kieu": "sgk",
 "capDo": "顶石中文 · cao cấp",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "tieuDe": "撰写问卷调查报告 · 身边的人怎样看“禁塑令”？",
 "soChu": 600,
 "de": "请你设计一份问卷，调查你身边的人，让他们谈谈对“禁塑令”的看法。在下次课上，请汇报你的调查结果。问题参考：（1）您购物时，餐馆和路边的杂货店会向您提供免费的塑料袋吗？（2）您出门会自带环保袋等其他塑料袋替代品吗？（3）您了解塑料制品对环境和人体健康造成的危害吗？（4）请问您了解“禁塑令”的具体内容吗？（包括什么时候实施、在哪些地方、限制使用哪些种类的塑料袋）（5）您是否愿意从现在开始不再使用塑料制品以支持禁塑行动？",
 "prompt": "Hãy thiết kế một phiếu hỏi, điều tra những người xung quanh em, để họ nói về cách nhìn của mình đối với “lệnh cấm nhựa”. Ở buổi học sau, hãy báo cáo kết quả điều tra. Câu hỏi tham khảo: (1) Khi ông/bà mua sắm, quán ăn và tạp hoá ven đường có đưa túi nhựa miễn phí không? (2) Ông/bà ra ngoài có tự mang túi bảo vệ môi trường hay đồ thay thế túi nhựa khác không? (3) Ông/bà có biết tác hại của đồ nhựa với môi trường và sức khoẻ con người không? (4) Ông/bà có biết nội dung cụ thể của “lệnh cấm nhựa” không (thực thi khi nào, ở đâu, hạn chế loại túi nhựa nào)? (5) Ông/bà có sẵn lòng từ bây giờ không dùng đồ nhựa nữa để ủng hộ hành động cấm nhựa không? (Đề 问卷调查（二） phần 学以致用 · 从句段到篇章 của sách. Sách yêu cầu báo cáo miệng; ở đây em viết thành một bản 问卷调查报告 khoảng 600 chữ theo đúng cấu trúc 引言 — 问卷及结果 — 分析 — 总结与评价 mà sách dạy, rồi dùng bài viết đó để báo cáo trước lớp.)",
 "dan": [
  {
   "hoi": "Trước khi viết: thiết kế phiếu và thu số liệu",
   "goiY": "Dùng 5 câu hỏi tham khảo, mỗi câu cho 3–4 lựa chọn (会 / 有时会 / 不会…). Hỏi ít nhất 20–30 người, ghi lại số người và tính phần trăm. Ghi thêm 2–3 câu trả lời tiêu biểu (典型答复) để trích dẫn."
  },
  {
   "hoi": "引言：为什么做这次调查？怎么做的？",
   "goiY": "Lý do + ý nghĩa (鉴于……，了解……尤为重要) → thời gian, đối tượng, cách điều tra, số người (为此，本人于……就……问题进行了问卷调查；受访者共……人，其中……)."
  },
  {
   "hoi": "问卷及结果：每个问题的数据是多少？",
   "goiY": "Liệt kê theo thứ tự câu hỏi (1)…(5): 据数据统计 / ……的有……人，占……%; 持……意见的受访者达……%. Chỉ nêu số liệu, CHƯA bình luận."
  },
  {
   "hoi": "分析：这些数据说明了什么？",
   "goiY": "通过分析，我们大致可以得出以下几点结论：首先……其次……再次……; dùng 换言之, 就……而言, 有……的倾向, 调查结果显示…… để rút ra quy luật; so sánh “biết” và “làm”."
  },
  {
   "hoi": "总结与评价：结论、问题与建议",
   "goiY": "综合以上的分析，不难发现……; 由此可见 → kiến nghị; nêu hạn chế của cuộc điều tra (样本较少…); câu kết 总而言之 / 综上所述."
  }
 ],
 "tuNen": [
  "鉴于……",
  "为此",
  "就……进行了问卷调查",
  "受访者普遍认为",
  "倾向于",
  "占……%",
  "据数据统计",
  "通过分析",
  "整体而言",
  "换言之",
  "由此可见",
  "综上所述",
  "望而却步",
  "一朝一夕",
  "深入人心"
 ],
 "cauTruc": [
  {
   "ten": "鉴于……，了解……尤为重要",
   "nhan": "鉴于",
   "vd": "鉴于塑料污染日益严重，了解普通人对“禁塑令”的态度尤为重要。",
   "khi": "引言 — câu đầu tiên: nêu lý do và ý nghĩa của cuộc điều tra (ôn 鉴于 — 顶石 Bài 5)."
  },
  {
   "ten": "为此，本人于……就……问题进行了问卷调查",
   "nhan": "为此",
   "vd": "为此，本人于上个月就“禁塑令”问题进行了一次问卷调查。",
   "khi": "引言 — nêu thời gian, chủ đề; tiếp theo là đối tượng và số người (受访者共……人，其中……)."
  },
  {
   "ten": "调查显示，大多数受访者倾向于……，另一部分则认为……",
   "nhan": "倾向于",
   "vd": "调查显示，大多数受访者倾向于在方便的时候才自带购物袋，另一部分则认为塑料袋更卫生。",
   "khi": "问卷及结果 — tóm hai nhóm ý kiến chính."
  },
  {
   "ten": "……的有……人，占……%；持……意见的受访者达……%",
   "nhan": "占",
   "vd": "经常自带环保袋的有15人，占25%；持支持意见的受访者达80%。",
   "khi": "问卷及结果 — nêu số liệu cụ thể từng câu hỏi; dùng dấu ； giữa các mục."
  },
  {
   "ten": "通过分析，我们大致可以得出以下几点结论：首先……其次……",
   "nhan": "通过分析",
   "vd": "通过分析，我们大致可以得出以下几点结论：首先，环保意识已初步深入人心；其次，“知道”和“做到”之间还有距离。",
   "khi": "分析 — mở đoạn phân tích, liệt kê kết luận theo thứ tự."
  },
  {
   "ten": "就……而言 / 换言之，……",
   "nhan": "换言之",
   "vd": "就政策宣传而言，“禁塑令”的知晓率明显偏低，换言之，很多人还不知道它的具体内容。",
   "khi": "分析 — thu hẹp phạm vi bàn luận rồi diễn đạt lại cho rõ."
  },
  {
   "ten": "综合以上的分析，不难发现……；由此可见……",
   "nhan": "不难发现",
   "vd": "综合以上的分析，不难发现，人们并不反对“禁塑”，缺的是方便的替代品。由此可见，降低替代品的价格是关键。",
   "khi": "总结与评价 — tổng kết, rút ra kiến nghị (ôn 由此可见 — 顶石 Bài 5)."
  }
 ],
 "checklist": [
  "Bài có đủ 4 phần theo đúng cấu trúc sách dạy: 引言 — 问卷及结果 — 分析 — 总结与评价 (có thể đánh số 一、二、三、四) chưa?",
  "Phần 引言 đã nói rõ lý do, thời gian, đối tượng, cách điều tra và tổng số người được hỏi chưa?",
  "Phần kết quả có số liệu cụ thể cho cả 5 câu hỏi, phần trăm tính đúng (số người ÷ tổng số), và tổng các lựa chọn khớp với tổng số người chưa?",
  "Phần phân tích có rút ra ít nhất 2–3 kết luận (首先 / 其次 / 再次) chứ không chỉ chép lại số liệu?",
  "Phần cuối có kiến nghị VÀ nêu hạn chế của cuộc điều tra (样本少, đối tượng chưa đa dạng…) chưa?",
  "Đã dùng ít nhất 6 cấu trúc báo cáo (鉴于, 为此, 据数据统计, 通过分析, 换言之, 由此可见, 综上所述…) và 2–3 từ của bài khoá (落地, 高昂, 望而却步, 一朝一夕…); đủ khoảng 600 chữ?"
 ],
 "huongDan": {
  "tieuDe": "Cách viết một bản báo cáo điều tra bằng phiếu hỏi (问卷调查报告)",
  "gioiThieu": "Phần 从句段到篇章 của sách dạy: một cuộc điều tra xã hội gồm các bước 设计问卷 → 发放问卷 → 采集数据 → 分析数据 → 撰写调查报告. Bản báo cáo có 4 phần: 引言 (lý do, ý nghĩa, thời gian, địa điểm, đối tượng, cách điều tra), 问卷及结果 (câu hỏi, câu trả lời tiêu biểu, số liệu), 分析 (bàn luận kết quả, rút ra quy luật) và 总结与评价 (ý chính, vấn đề còn tồn tại, kiến nghị cho lần điều tra sau). Văn phong khách quan, dùng số liệu làm bằng chứng, câu ngắn gọn, nhiều từ văn viết. Số liệu trong bài mẫu dưới đây là GIẢ ĐỊNH để minh hoạ cách viết — em phải dùng số liệu thật em thu được.",
  "buoc": [
   "Bước 1 — Thiết kế phiếu: dựa vào 5 câu hỏi tham khảo, mỗi câu cho 3–4 lựa chọn rõ ràng (经常 / 有时 / 从不…). Có thể làm phiếu trên mạng (Google Forms…) hoặc hỏi trực tiếp; đặt câu hỏi lịch sự bằng 您.",
   "Bước 2 — Thu và xử lý số liệu: đếm số người cho từng lựa chọn, tính phần trăm (giữ 1 chữ số thập phân), kiểm tra tổng có khớp tổng số người không. Ghi lại vài câu trả lời đặc biệt để trích dẫn.",
   "Bước 3 — Viết 引言 (khoảng 100 chữ): 鉴于……，了解……尤为重要。为此，本人于……就……进行了问卷调查。Nêu cách điều tra và số người (受访者共……人，其中……).",
   "Bước 4 — Viết 问卷及结果 (khoảng 150 chữ): mở bằng 据数据统计：, liệt kê (1)…(5) theo thứ tự câu hỏi, mỗi mục một câu ……的有……人，占……%. Chưa bình luận ở phần này.",
   "Bước 5 — Viết 分析 (khoảng 180 chữ): 通过分析，我们大致可以得出以下几点结论：首先……其次……再次…… Tìm điểm đáng chú ý nhất (ví dụ: biết tác hại nhưng ít người làm; ít người biết nội dung lệnh) và giải thích nguyên nhân.",
   "Bước 6 — Viết 总结与评价 (khoảng 150 chữ): 综合以上的分析，不难发现…… → kiến nghị cụ thể (由此可见，要……) → hạn chế của cuộc điều tra → câu kết 总而言之. Soát lại số liệu, đủ 600 chữ."
  ]
 },
 "model": {
  "zh": "“禁塑令”离我们有多远？——关于身边人对“禁塑令”看法的调查报告\n一、引言\n鉴于塑料污染已成为当今社会的“顽疾”，新版“禁塑令”也已在部分地区先行落地，了解普通人对这一政策的认识和态度尤为重要。为此，本人于上个月就“禁塑令”问题进行了一次问卷调查。本次调查通过网上问卷和当面采访两种方式进行，受访者主要是我的同学、邻居和亲戚，共计60人，其中学生32人，上班族20人，退休老人8人。\n二、问卷及结果\n据数据统计：（1）有41人表示，购物时商店仍会提供免费塑料袋，占68.3%；（2）经常自带环保袋的只有15人，占25%，偶尔会带的有27人，占45%，从来不带的有18人，占30%；（3）表示了解塑料对环境和健康有危害的达55人，占91.7%；（4）然而，清楚“禁塑令”具体内容的仅有9人，占15%；（5）愿意从现在开始少用塑料制品的有48人，占80%。\n三、分析\n通过分析，我们大致可以得出以下几点结论：首先，受访者普遍认为塑料有害，环保意识已初步深入人心；其次，“知道”和“做到”之间还有不小的距离，大多数人倾向于在方便的时候才自带购物袋，换言之，习惯的力量依然很强；再次，就政策宣传而言，“禁塑令”的知晓率明显偏低，不少人连它什么时候实施都说不清。此外，有几位受访的小店老板坦言，可降解塑料袋的成本高昂，让他们望而却步。\n四、总结与评价\n综合以上的分析，不难发现，人们并不反对“禁塑”，缺的是具体的知识和方便的替代品。由此可见，要让“禁塑令”真正落地，一方面要加大宣传力度，另一方面要设法降低替代品的价格。当然，本次调查样本较少，受访者多为年轻人，结论只能作为参考，今后可以扩大调查范围。总而言之，改变几十年的用塑习惯并非一朝一夕之事，但只要人人从点点滴滴做起，“塑战”终会取得胜利。",
  "py": "“Jìnsùlìng” lí wǒmen yǒu duō yuǎn? — Guānyú shēnbiān rén duì “jìnsùlìng” kànfǎ de diàochá bàogào\nYī, yǐnyán\nJiànyú sùliào wūrǎn yǐ chéngwéi dāngjīn shèhuì de “wánjí”, xīnbǎn “jìnsùlìng” yě yǐ zài bùfen dìqū xiānxíng luòdì, liǎojiě pǔtōngrén duì zhè yí zhèngcè de rènshi hé tàidu yóuwéi zhòngyào. Wèicǐ, běnrén yú shàng ge yuè jiù “jìnsùlìng” wèntí jìnxíng le yí cì wènjuàn diàochá. Běn cì diàochá tōngguò wǎngshang wènjuàn hé dāngmiàn cǎifǎng liǎng zhǒng fāngshì jìnxíng, shòufǎngzhě zhǔyào shì wǒ de tóngxué, línjū hé qīnqi, gòngjì 60 rén, qízhōng xuésheng 32 rén, shàngbānzú 20 rén, tuìxiū lǎorén 8 rén.\nÈr, wènjuàn jí jiéguǒ\nJù shùjù tǒngjì: (1) yǒu 41 rén biǎoshì, gòuwù shí shāngdiàn réng huì tígōng miǎnfèi sùliàodài, zhàn 68.3%; (2) jīngcháng zì dài huánbǎodài de zhǐyǒu 15 rén, zhàn 25%, ǒu'ěr huì dài de yǒu 27 rén, zhàn 45%, cónglái bú dài de yǒu 18 rén, zhàn 30%; (3) biǎoshì liǎojiě sùliào duì huánjìng hé jiànkāng yǒu wēihài de dá 55 rén, zhàn 91.7%; (4) rán'ér, qīngchu “jìnsùlìng” jùtǐ nèiróng de jǐn yǒu 9 rén, zhàn 15%; (5) yuànyì cóng xiànzài kāishǐ shǎo yòng sùliào zhìpǐn de yǒu 48 rén, zhàn 80%.\nSān, fēnxī\nTōngguò fēnxī, wǒmen dàzhì kěyǐ déchū yǐxià jǐ diǎn jiélùn: shǒuxiān, shòufǎngzhě pǔbiàn rènwéi sùliào yǒuhài, huánbǎo yìshí yǐ chūbù shēnrù rénxīn; qícì, “zhīdao” hé “zuòdào” zhījiān hái yǒu bù xiǎo de jùlí, dàduōshù rén qīngxiàng yú zài fāngbiàn de shíhou cái zì dài gòuwùdài, huànyánzhī, xíguàn de lìliang yīrán hěn qiáng; zàicì, jiù zhèngcè xuānchuán ér yán, “jìnsùlìng” de zhīxiǎolǜ míngxiǎn piān dī, bùshǎo rén lián tā shénme shíhou shíshī dōu shuō bu qīng. Cǐwài, yǒu jǐ wèi shòufǎng de xiǎodiàn lǎobǎn tǎnyán, kě jiàngjiě sùliàodài de chéngběn gāo'áng, ràng tāmen wàng'ér quèbù.\nSì, zǒngjié yǔ píngjià\nZōnghé yǐshàng de fēnxī, bù nán fāxiàn, rénmen bìng bù fǎnduì “jìn sù”, quē de shì jùtǐ de zhīshi hé fāngbiàn de tìdàipǐn. Yóucǐ kějiàn, yào ràng “jìnsùlìng” zhēnzhèng luòdì, yìfāngmiàn yào jiādà xuānchuán lìdù, lìngyìfāngmiàn yào shèfǎ jiàngdī tìdàipǐn de jiàgé. Dāngrán, běn cì diàochá yàngběn jiào shǎo, shòufǎngzhě duō wéi niánqīngrén, jiélùn zhǐnéng zuòwéi cānkǎo, jīnhòu kěyǐ kuòdà diàochá fànwéi. Zǒng'éryánzhī, gǎibiàn jǐshí nián de yòng sù xíguàn bìngfēi yìzhāo yìxī zhī shì, dàn zhǐyào rénrén cóng diǎndiǎn dīdī zuòqǐ, “sù zhàn” zhōng huì qǔdé shènglì.",
  "vn": "“Lệnh cấm nhựa” còn cách chúng ta bao xa? — Báo cáo điều tra về cách nhìn của những người xung quanh đối với “lệnh cấm nhựa”\nI. Mở đầu\nXét thấy ô nhiễm nhựa đã trở thành “căn bệnh dai dẳng” của xã hội ngày nay, và “lệnh cấm nhựa” mới cũng đã được thực thi trước ở một số địa phương, việc tìm hiểu nhận thức và thái độ của người bình thường đối với chính sách này đặc biệt quan trọng. Vì vậy, tháng trước tôi đã tiến hành một cuộc điều tra bằng phiếu hỏi về vấn đề “lệnh cấm nhựa”. Cuộc điều tra được thực hiện bằng hai cách: phiếu hỏi trên mạng và phỏng vấn trực tiếp; người được hỏi chủ yếu là bạn học, hàng xóm và họ hàng của tôi, tổng cộng 60 người, trong đó 32 học sinh – sinh viên, 20 người đi làm và 8 cụ đã nghỉ hưu.\nII. Phiếu hỏi và kết quả\nTheo thống kê: (1) 41 người cho biết khi mua sắm cửa hàng vẫn đưa túi nhựa miễn phí, chiếm 68,3%; (2) chỉ 15 người thường xuyên tự mang túi môi trường, chiếm 25%, thỉnh thoảng mang có 27 người, chiếm 45%, chưa bao giờ mang có 18 người, chiếm 30%; (3) số người cho biết hiểu tác hại của nhựa với môi trường và sức khoẻ lên tới 55 người, chiếm 91,7%; (4) tuy nhiên, người nắm rõ nội dung cụ thể của “lệnh cấm nhựa” chỉ có 9 người, chiếm 15%; (5) sẵn lòng từ bây giờ dùng ít đồ nhựa hơn có 48 người, chiếm 80%.\nIII. Phân tích\nQua phân tích, chúng ta có thể rút ra mấy kết luận sau: Thứ nhất, người được hỏi đều cho rằng nhựa có hại, ý thức môi trường đã bước đầu đi vào lòng người; thứ hai, giữa “biết” và “làm” vẫn còn một khoảng cách không nhỏ, đa số chỉ tự mang túi khi tiện, nói cách khác, sức mạnh của thói quen vẫn rất lớn; thứ ba, xét về mặt tuyên truyền chính sách, tỉ lệ biết đến “lệnh cấm nhựa” thấp rõ rệt, nhiều người còn không nói rõ được bao giờ nó có hiệu lực. Ngoài ra, mấy chủ cửa hàng nhỏ được hỏi thẳng thắn cho biết chi phí túi nhựa phân huỷ sinh học quá cao khiến họ ngán ngại.\nIV. Tổng kết và đánh giá\nTổng hợp phân tích trên, không khó để nhận ra rằng mọi người không phản đối “cấm nhựa”, cái thiếu là kiến thức cụ thể và đồ thay thế tiện lợi. Từ đó có thể thấy, muốn “lệnh cấm nhựa” thật sự đi vào cuộc sống, một mặt phải tăng cường tuyên truyền, mặt khác phải tìm cách giảm giá đồ thay thế. Đương nhiên, mẫu điều tra lần này còn nhỏ, người được hỏi phần lớn là người trẻ, kết luận chỉ mang tính tham khảo; lần sau có thể mở rộng phạm vi điều tra. Tóm lại, thay đổi thói quen dùng nhựa mấy chục năm không phải chuyện một sớm một chiều, nhưng chỉ cần mỗi người bắt đầu từ những việc nhỏ, “cuộc chiến nhựa” rồi sẽ giành thắng lợi. (Số liệu trong bài là giả định để minh hoạ.)"
 }
};

var speakingData = {
 "intro": "Phần nói gồm các đề lấy từ sách: <b>课前思考</b> (3 câu suy nghĩ trước khi học bài khoá), <b>新闻报告</b> (tìm tin về “禁塑令” rồi giới thiệu cho bạn), <b>研究报告</b> (tác hại và cái khó của việc hạn chế nhựa), <b>建言献策（二）</b> (cách đánh thắng “cuộc chiến nhựa”), <b>辩论三</b> (ai trả tiền cho sản phẩm môi trường) và <b>明察暗访</b> (phỏng vấn về xử lý rác). Bấm loa nghe câu hỏi, nhìn gợi ý, nói 1–2 phút rồi mới mở bài mẫu. Bài mẫu chỉ là MỘT cách trả lời — số liệu về Việt Nam trong bài mẫu chỉ mang tính khái quát, khi nói thật em nên tự tra số liệu mới.",
 "questions": [
  {
   "q_zh": "（课前思考 1）塑料给人类生活带来了哪些便利？",
   "q_vn": "(Suy nghĩ trước bài 1) Nhựa mang lại những tiện lợi gì cho cuộc sống con người?",
   "hint": "轻、便宜、耐用、防水 · 渗透到衣食住行的方方面面 · 举几个例子",
   "sample": "塑料又轻又便宜，还防水、耐用，所以被誉为人类最伟大的发明之一。它已经渗透到我们衣食住行的方方面面：衣服里有塑料纤维，吃饭有塑料餐盒，家里有塑料家具，出门坐的汽车也有很多塑料零件。可以说，没有塑料，我们的生活会麻烦得多。",
   "sample_vn": "Nhựa vừa nhẹ vừa rẻ, lại chống nước, bền, nên được mệnh danh là một trong những phát minh vĩ đại nhất của loài người. Nó đã len lỏi vào mọi mặt ăn, mặc, ở, đi lại: quần áo có sợi nhựa, ăn uống có hộp nhựa, trong nhà có đồ nội thất nhựa, ô tô đi ra ngoài cũng có nhiều chi tiết bằng nhựa. Có thể nói không có nhựa, cuộc sống của chúng ta sẽ phiền phức hơn nhiều.",
   "note": "Nêu đặc điểm → 被誉为 → liệt kê theo 衣食住行 → câu kết 可以说……. Liệt kê theo một khung có sẵn giúp nói mạch lạc."
  },
  {
   "q_zh": "（课前思考 2）你清楚塑料对环境的危害吗？都有哪些？",
   "q_vn": "(Suy nghĩ trước bài 2) Em có rõ tác hại của nhựa với môi trường không? Gồm những gì?",
   "hint": "很难降解 · 白色污染 · 海洋生物误食 · 微塑料进入食物链 · 焚烧产生有害气体",
   "sample": "我大概了解一些。首先，大部分塑料很难降解，埋在土里几百年都不会消失，这就是所谓的“白色污染”。其次，很多塑料垃圾流进大海，海龟、海鸟误食以后会死亡。再次，塑料慢慢变成微塑料，进入食物链，最后又回到我们的餐桌上。另外，如果随意焚烧，还会产生有害气体。",
   "sample_vn": "Em hiểu sơ sơ. Thứ nhất, phần lớn nhựa rất khó phân huỷ, chôn dưới đất mấy trăm năm cũng không biến mất, đó chính là cái gọi là “ô nhiễm trắng”. Thứ hai, nhiều rác nhựa trôi ra biển, rùa biển, chim biển ăn phải sẽ chết. Thứ ba, nhựa dần biến thành vi nhựa, đi vào chuỗi thức ăn, rốt cuộc lại quay về bàn ăn của chúng ta. Ngoài ra, nếu đốt tuỳ tiện còn sinh ra khí độc.",
   "note": "Liệt kê tác hại bằng 首先 / 其次 / 再次 / 另外; dùng từ mới 降解. Câu “回到我们的餐桌上” giúp bài nói có hình ảnh."
  },
  {
   "q_zh": "（课前思考 3）如果在生活中限制一次性塑料制品的使用，你认为我们会遇到哪些挑战？",
   "q_vn": "(Suy nghĩ trước bài 3) Nếu hạn chế dùng đồ nhựa dùng một lần trong cuộc sống, em nghĩ chúng ta sẽ gặp những thách thức gì?",
   "hint": "习惯难改 · 替代品成本高昂，望而却步 · 外卖快递离不开塑料 · 谈何容易",
   "sample": "我觉得挑战至少有三个。第一是习惯，人们用了几十年塑料袋，又怎么可能一朝一夕就改掉？第二是成本，纸吸管、可降解袋子的价格比较高昂，很多小商贩望而却步。第三是现代生活方式，外卖和快递几乎都离不开塑料包装。所以说，完全不用一次性塑料制品，谈何容易。",
   "sample_vn": "Em nghĩ có ít nhất ba thách thức. Thứ nhất là thói quen: người ta dùng túi nhựa mấy chục năm, sao có thể bỏ trong một sớm một chiều? Thứ hai là chi phí: ống hút giấy, túi phân huỷ sinh học giá khá cao, nhiều tiểu thương ngán ngại. Thứ ba là lối sống hiện đại: giao đồ ăn và chuyển phát gần như không thể thiếu bao bì nhựa. Vì vậy, hoàn toàn không dùng đồ nhựa một lần nào có dễ.",
   "note": "Dùng ba thành ngữ của bài một cách tự nhiên: 一朝一夕 (câu hỏi vặn), 望而却步, 谈何容易 (câu kết)."
  },
  {
   "q_zh": "（新闻报告 1）“禁塑令”的实施背景是什么？",
   "q_vn": "(Báo cáo tin tức 1) Bối cảnh ra đời của “lệnh cấm nhựa” là gì?",
   "hint": "塑料垃圾泛滥成灾 · 2008年“限塑令”效果不理想 · 2020年1月《关于进一步加强塑料污染治理的意见》· 率先在部分地区、部分领域",
   "sample": "随着外卖、快递的快速发展，塑料垃圾越来越多，几乎泛滥成灾。2008年中国就出台过“限塑令”，但后来成了“多加两毛买个袋子”，效果并不理想。所以，2020年1月，国家发展改革委和生态环境部公布了《关于进一步加强塑料污染治理的意见》，决定率先在部分地区、部分领域禁止、限制部分塑料制品，“限塑”就这样升级为“禁塑”。",
   "sample_vn": "Cùng với sự phát triển nhanh của giao đồ ăn và chuyển phát, rác nhựa ngày càng nhiều, gần như tràn lan thành nạn. Năm 2008 Trung Quốc đã ban hành “lệnh hạn chế nhựa”, nhưng về sau thành ra “thêm hai hào mua cái túi”, hiệu quả không như mong muốn. Vì vậy, tháng 1/2020, Uỷ ban Cải cách và Phát triển Quốc gia cùng Bộ Sinh thái – Môi trường công bố “Ý kiến về tăng cường hơn nữa việc xử lý ô nhiễm nhựa”, quyết định đi đầu cấm, hạn chế một số sản phẩm nhựa ở một số địa phương, lĩnh vực; “hạn chế nhựa” vì thế nâng cấp thành “cấm nhựa”.",
   "note": "Báo cáo bối cảnh: hiện trạng → chính sách cũ và hạn chế → chính sách mới. Số liệu, tên văn bản lấy từ bài khoá."
  },
  {
   "q_zh": "（新闻报告 2）“禁塑令”如何改变人们的生活？",
   "q_vn": "(Báo cáo tin tức 2) “Lệnh cấm nhựa” thay đổi cuộc sống con người thế nào?",
   "hint": "超市不再提供免费塑料袋 · 纸吸管代替塑料吸管 · 外卖可选择“不需要餐具” · 自带环保袋",
   "sample": "“禁塑令”切入了生活的很多细节。比如，超市不再提供免费的不可降解塑料袋，很多人开始自带环保袋；奶茶店把塑料吸管换成了纸吸管；点外卖的时候，可以选择“不需要餐具”。刚开始大家都觉得不方便，可时间长了，不少人也慢慢习惯了。",
   "sample_vn": "“Lệnh cấm nhựa” đã đi thẳng vào nhiều chi tiết của đời sống. Ví dụ, siêu thị không còn đưa túi nhựa không phân huỷ miễn phí, nhiều người bắt đầu tự mang túi môi trường; quán trà sữa đổi ống hút nhựa sang ống hút giấy; khi đặt đồ ăn có thể chọn “không cần dụng cụ ăn”. Lúc đầu ai cũng thấy bất tiện, nhưng lâu dần không ít người cũng quen.",
   "note": "Dùng từ mới 切入 (切入了生活) + liệt kê ví dụ bằng 比如……；……；……. Kết bằng sự thay đổi thái độ."
  },
  {
   "q_zh": "（新闻报告 3、4）人们对于“禁塑令”的看法如何？你怎么看待“禁塑令”？",
   "q_vn": "(Báo cáo tin tức 3, 4) Mọi người nhìn nhận “lệnh cấm nhựa” thế nào? Em nhìn nhận nó ra sao?",
   "hint": "支持的人认为…… · 也有人担心…… · 在我看来 · 方向是对的，但…… · 落地",
   "sample": "人们的看法不太一样。支持的人认为，这是保护环境的必要措施，早就应该这么做了；也有人担心生活不方便，或者商品会因此涨价。在我看来，“禁塑令”的方向是对的，但光靠一纸政令还不够，关键在于能不能真正落地：一方面要加大宣传，另一方面要让替代品又便宜又好用。",
   "sample_vn": "Mọi người nhìn nhận không giống nhau. Người ủng hộ cho rằng đây là biện pháp cần thiết để bảo vệ môi trường, lẽ ra phải làm từ lâu; cũng có người lo cuộc sống bất tiện, hoặc hàng hoá vì thế mà tăng giá. Theo em, hướng đi của “lệnh cấm nhựa” là đúng, nhưng chỉ dựa vào một văn bản thì chưa đủ, mấu chốt là có thực sự đi vào cuộc sống hay không: một mặt phải tăng cường tuyên truyền, mặt khác phải làm cho đồ thay thế vừa rẻ vừa dễ dùng.",
   "note": "Nêu hai phía (支持的人认为……；也有人担心……) rồi mới nêu ý mình (在我看来). Từ mới: 政令, 落地."
  },
  {
   "q_zh": "（研究报告 二）塑料制品到底有哪些危害？（北极都下起了“塑料雪”）",
   "q_vn": "(Báo cáo nghiên cứu 2) Đồ nhựa rốt cuộc có những tác hại gì? (Bắc Cực cũng có “tuyết nhựa”)",
   "hint": "北极的雪中含有大量微塑料 · 每升雪超过10000颗 · 进入空气、水和食物 · 危害人体健康 · 危言耸听？",
   "sample": "有研究报告指出，北极的雪中含有大量微塑料，每一升雪中就有超过一万颗塑料微粒。连人迹罕至的北极都被污染了，可见塑料已经无处不在。微塑料会随着空气、雨水进入河流和海洋，再通过鱼虾进入我们的身体，长期下去会危害人体健康。所以说“蓝色星球变成白色星球”，绝不是危言耸听。",
   "sample_vn": "Có báo cáo nghiên cứu chỉ ra rằng tuyết ở Bắc Cực chứa rất nhiều vi nhựa, mỗi lít tuyết có hơn mười nghìn hạt nhựa li ti. Đến Bắc Cực ít dấu chân người cũng bị ô nhiễm, đủ thấy nhựa đã có mặt ở khắp nơi. Vi nhựa theo không khí, nước mưa vào sông biển, rồi qua tôm cá vào cơ thể chúng ta, lâu dài sẽ gây hại sức khoẻ. Vì vậy câu “hành tinh xanh biến thành hành tinh trắng” tuyệt không phải lời doạ dẫm.",
   "note": "Số liệu (每升雪超过10000颗) lấy từ đề sách. Dùng 连……都…… để nhấn mạnh, kết bằng 绝不是危言耸听 như trong đề."
  },
  {
   "q_zh": "（研究报告 三 · 限塑之难）既然人类深知塑料的危害，那么为什么白色污染迟迟未能解决呢？",
   "q_vn": "(Báo cáo nghiên cứu 3 · Cái khó của hạn chế nhựa) Đã biết rõ tác hại của nhựa, vậy sao ô nhiễm trắng mãi chưa giải quyết được?",
   "hint": "替代品成本高昂 · 回收率只有9% · 互联网带来的便利 · 执法难 · 习惯 · 治标不治本",
   "sample": "我认为原因有好几个。首先，替代品成本高昂，很多商家望而却步。其次，回收体系不完善，联合国的一份报告说，全世界生产的塑料只有9%被循环利用。再次，外卖、网购让我们更依赖塑料。最后，小摊小贩数量多，执法起来很难。光靠禁止，难免治标不治本，还得从源头上想办法。",
   "sample_vn": "Em cho rằng có nhiều nguyên nhân. Thứ nhất, đồ thay thế đắt đỏ, nhiều nhà buôn ngán ngại. Thứ hai, hệ thống tái chế chưa hoàn thiện; một báo cáo của Liên Hợp Quốc nói nhựa sản xuất ra trên toàn thế giới chỉ có 9% được tái chế. Thứ ba, giao đồ ăn, mua sắm online khiến chúng ta càng phụ thuộc vào nhựa. Cuối cùng, hàng rong, sạp nhỏ rất nhiều, thực thi pháp luật rất khó. Chỉ dựa vào cấm đoán thì khó tránh trị ngọn không trị gốc, còn phải nghĩ cách từ gốc.",
   "note": "Ôn 治标不治本 (顶石 Bài 3); dùng số liệu 9% của bài khoá. Bốn lý do xếp bằng 首先 / 其次 / 再次 / 最后."
  },
  {
   "q_zh": "（建言献策 二）你们国家也面临着塑料问题吗？介绍你们国家的限塑措施。如果没有，那么你自己能想到什么限塑方法？",
   "q_vn": "(Hiến kế 2) Nước em có gặp vấn đề nhựa không? Giới thiệu biện pháp hạn chế nhựa của nước em. Nếu chưa có, em nghĩ ra cách gì?",
   "hint": "越南也面临…… · 一些超市用……代替塑料袋 · 一些地方提出“对塑料说不”· 我的建议：……",
   "sample": "越南也面临着塑料垃圾的问题，特别是在城市和海边。据我了解，这几年越南也在逐步减少一次性塑料制品，比如有的超市开始用香蕉叶包蔬菜，不少咖啡店换上了纸吸管或者竹吸管，一些学校和景点也提出了“对塑料说不”的口号。我的建议是：从学校入手，让环保理念从小植入孩子们的心中，再由孩子带动家长。",
   "sample_vn": "Việt Nam cũng đang đối mặt với vấn đề rác nhựa, nhất là ở thành phố và vùng biển. Theo em biết, mấy năm nay Việt Nam cũng đang từng bước giảm đồ nhựa dùng một lần, ví dụ có siêu thị bắt đầu dùng lá chuối gói rau, không ít quán cà phê chuyển sang ống hút giấy hoặc ống hút tre, một số trường học và điểm du lịch cũng nêu khẩu hiệu “nói không với nhựa”. Đề xuất của em là: bắt đầu từ trường học, để quan niệm bảo vệ môi trường được gieo vào lòng trẻ từ nhỏ, rồi để trẻ kéo theo phụ huynh.",
   "note": "Thông tin về Việt Nam chỉ nêu khái quát (据我了解, 有的, 一些); khi báo cáo thật nên tra số liệu mới. Từ mới: 从……入手, 植入."
  },
  {
   "q_zh": "（辩论三）谁该为环保产品买单？消费者还是国家？",
   "q_vn": "(Tranh luận 3) Ai nên trả tiền cho sản phẩm môi trường? Người tiêu dùng hay nhà nước?",
   "hint": "可降解袋约1元/个，是普通袋的数倍 · 我方认为…… · 谁污染谁付费 · 补贴 · 一方面……另一方面……",
   "sample": "我方认为，消费者应该承担一部分费用。可降解塑料袋的价格是普通塑料袋的数倍，这笔钱如果全由国家买单，大家反而不会珍惜，用完就扔。让消费者付一点儿钱，能提醒大家自带购物袋，从源头上减少使用。当然，国家也不能袖手旁观，可以给生产环保产品的企业一些补贴，把价格降下来。",
   "sample_vn": "Phe chúng tôi cho rằng người tiêu dùng nên gánh một phần chi phí. Túi nhựa phân huỷ sinh học có giá gấp mấy lần túi thường; nếu khoản tiền này hoàn toàn do nhà nước chi trả, mọi người ngược lại sẽ không biết quý, dùng xong là vứt. Để người tiêu dùng trả một chút tiền sẽ nhắc mọi người tự mang túi, giảm dùng ngay từ gốc. Đương nhiên nhà nước cũng không thể khoanh tay đứng nhìn, có thể trợ giá cho doanh nghiệp sản xuất sản phẩm môi trường để kéo giá xuống.",
   "note": "Tranh luận: 我方认为 + lý lẽ + nhượng bộ (当然……也……). Số liệu “gấp mấy lần” lấy từ đề sách (武汉、广州 siêu thị)."
  },
  {
   "q_zh": "（明察暗访 1、2）请说出你所了解的几种垃圾分类方式。城市垃圾的不当处理存在何种危害？",
   "q_vn": "(Điều tra thực tế 1, 2) Hãy kể vài cách phân loại rác em biết. Xử lý rác đô thị không đúng cách có tác hại gì?",
   "hint": "可回收物、有害垃圾、厨余垃圾、其他垃圾 · 填埋 · 焚烧 · 污染土壤和地下水 · 有害气体",
   "sample": "我知道比较常见的是“四分法”：可回收物、有害垃圾、厨余垃圾和其他垃圾。也有地方只分“干垃圾”和“湿垃圾”。如果城市垃圾处理不当，危害很大：随便填埋会污染土壤和地下水；露天焚烧会产生有害气体；电池等有害垃圾混在一起，更是后患无穷。",
   "sample_vn": "Em biết cách phổ biến là “chia bốn”: rác tái chế, rác độc hại, rác nhà bếp và rác khác. Cũng có nơi chỉ chia “rác khô” và “rác ướt”. Nếu xử lý rác đô thị không đúng, tác hại rất lớn: chôn lấp bừa bãi sẽ ô nhiễm đất và nước ngầm; đốt lộ thiên sinh ra khí độc; rác độc hại như pin lẫn vào rác thường thì càng để lại hậu quả khôn lường.",
   "note": "Khi phỏng vấn người khác, em có thể dùng chính câu này làm câu trả lời mẫu để so sánh. Từ khoá: 填埋, 焚烧, 有害垃圾."
  },
  {
   "q_zh": "（明察暗访 3、4）你认为是否有必要对垃圾进行分类处理？为实现可持续发展，政府和市民群众应该怎么做？",
   "q_vn": "(Điều tra thực tế 3, 4) Em có cho rằng cần phân loại rác không? Để phát triển bền vững, chính quyền và người dân nên làm gì?",
   "hint": "非常有必要 · 垃圾是放错了位置的资源 · 政府：设施、宣传、奖惩 · 市民：从点点滴滴做起",
   "sample": "我认为非常有必要。垃圾分类以后，可回收的东西能变废为宝，需要填埋和焚烧的垃圾也少了，既节约资源，又减少污染。政府应该完善分类设施，加大宣传力度，必要时奖罚分明；市民则应该从点点滴滴做起，先把自家的垃圾分好。只有政府和群众携手，才能将垃圾分类进行到底。",
   "sample_vn": "Em cho rằng rất cần thiết. Phân loại rác xong, đồ tái chế được có thể biến phế thành bảo, rác phải chôn lấp và đốt cũng ít đi, vừa tiết kiệm tài nguyên vừa giảm ô nhiễm. Chính quyền nên hoàn thiện cơ sở vật chất phân loại, tăng cường tuyên truyền, khi cần thì thưởng phạt rõ ràng; còn người dân nên bắt đầu từ những việc nhỏ, trước hết phân loại tốt rác nhà mình. Chỉ khi chính quyền và người dân chung tay mới có thể đưa việc phân loại rác đi đến cùng.",
   "note": "Kết hợp 3 điểm của bài: 从点点滴滴做起, 携手, 将……进行到底. Đây cũng là dàn ý cho phần báo cáo kết quả phỏng vấn trước lớp."
  }
 ]
};

var listenExamData = {
 "intro": "Đề nghe dạng HSK 6 chỉ phát <b>một lượt</b>: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu. Sách không có file nghe nên đây là bài tự soạn theo chủ đề bài khoá, máy đọc.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề 顶石中文 Bài 9 (“塑战”能否速决？)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "你怎么又拿了这么多塑料袋？不是说好了买菜要自己带布袋吗？"
    },
    {
     "sp": "男",
     "zh": "出门太急，忘了。再说菜场的阿姨直接就给了，我也不好意思不要。"
    }
   ],
   "q": "男的为什么没有带布袋？",
   "qvn": "Vì sao người đàn ông không mang túi vải?",
   "opts": [
    "布袋坏了",
    "出门太着急忘了",
    "菜场不让带",
    "他觉得布袋不卫生"
   ],
   "ans": 1,
   "why": "出门太急，忘了 = ra khỏi nhà vội quá nên quên.",
   "words": [
    "塑料袋",
    "自带"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "听说咱们市也要实行“禁塑令”了，以后超市不再提供免费塑料袋。"
    },
    {
     "sp": "女",
     "zh": "政策是好政策，就怕又跟十几年前那次一样，最后只是多花两毛钱买个袋子。"
    }
   ],
   "q": "女的对“禁塑令”是什么态度？",
   "qvn": "Người phụ nữ có thái độ thế nào với “lệnh cấm nhựa”?",
   "opts": [
    "坚决反对",
    "完全不关心",
    "支持，但担心效果不好",
    "认为会让东西涨价"
   ],
   "ans": 2,
   "why": "政策是好政策 (ủng hộ) + 就怕……最后只是多花两毛钱 (lo hiệu quả kém như lần trước).",
   "words": [
    "政令",
    "再度",
    "落地"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "老板，你们店怎么还在用塑料吸管？"
    },
    {
     "sp": "男",
     "zh": "我也想换成纸吸管啊，可一根纸吸管的成本是塑料的好几倍，我们小本生意，实在负担不起。"
    }
   ],
   "q": "老板为什么还没换纸吸管？",
   "qvn": "Vì sao ông chủ chưa đổi sang ống hút giấy?",
   "opts": [
    "顾客不喜欢纸吸管",
    "纸吸管的成本太高",
    "买不到纸吸管",
    "政府没有要求"
   ],
   "ans": 1,
   "why": "成本是塑料的好几倍……负担不起 = chi phí gấp mấy lần, không gánh nổi → giá cao khiến ông chùn bước.",
   "words": [
    "高昂",
    "望而却步"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "这次调查你们是怎么选受访者的？"
    },
    {
     "sp": "女",
     "zh": "我们没有挑人，而是在三个小区门口随机拦住居民发问卷，一共收回了两百多份。"
    }
   ],
   "q": "他们是用什么方法选受访者的？",
   "qvn": "Họ chọn người được hỏi bằng cách nào?",
   "opts": [
    "只采访认识的人",
    "在网上发问卷",
    "在小区门口随机选人",
    "请居委会推荐"
   ],
   "ans": 2,
   "why": "在三个小区门口随机拦住居民 = chặn ngẫu nhiên cư dân ở cổng ba khu dân cư.",
   "words": [
    "随机",
    "受访者"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "我儿子自从参加了学校的“无塑周”活动，回家就监督我们不许用一次性筷子。"
    },
    {
     "sp": "男",
     "zh": "那挺好啊，孩子能带动大人，说明环保理念真的植入他们心里了。"
    }
   ],
   "q": "男的觉得这件事说明了什么？",
   "qvn": "Người đàn ông cho rằng chuyện này cho thấy điều gì?",
   "opts": [
    "孩子太爱管闲事",
    "学校活动太多",
    "环保理念已经植入孩子心中",
    "一次性筷子不卫生"
   ],
   "ans": 2,
   "why": "说明环保理念真的植入他们心里了 = cho thấy quan niệm môi trường đã thật sự gieo vào lòng các em.",
   "words": [
    "植入",
    "带动",
    "欣慰"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "你说这“塑战”什么时候才能打赢？"
    },
    {
     "sp": "女",
     "zh": "哪有那么快？几十年养成的习惯，不是一朝一夕能改的。不过只要每个人都从小事做起，总有一天能看到效果。"
    }
   ],
   "q": "女的主要是什么意思？",
   "qvn": "Ý chính của người phụ nữ là gì?",
   "opts": [
    "“塑战”很快就能打赢",
    "“塑战”永远不可能打赢",
    "改变习惯需要很长时间，要从小事做起",
    "应该让政府来解决"
   ],
   "ans": 2,
   "why": "不是一朝一夕能改的 + 只要每个人都从小事做起 → cần thời gian dài, bắt đầu từ việc nhỏ.",
   "words": [
    "一朝一夕",
    "点点滴滴",
    "进行到底"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ/cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói.",
 "items": [
  {
   "scene": "Đi siêu thị, bạn em định lấy thêm năm cái túi nhựa để đựng đồ.",
   "a": {
    "sp": "Bạn",
    "zh": "反正袋子才几毛钱，多拿几个也无所谓吧？",
    "vn": "Dù sao túi cũng có mấy hào, lấy thêm mấy cái cũng chẳng sao nhỉ?"
   },
   "need": [
    "Dùng 别说……，就是……都……",
    "Khuyên bạn dùng ít túi"
   ],
   "sample": "可别这么想。别说五个了，就是一个塑料袋，都要几百年才能降解。咱们把东西装进背包里不就行了？",
   "samplePy": "Kě bié zhème xiǎng. Biéshuō wǔ ge le, jiùshì yí ge sùliàodài, dōu yào jǐ bǎi nián cáinéng jiàngjiě. Zánmen bǎ dōngxi zhuāngjìn bēibāo li bú jiù xíng le?",
   "sampleVn": "Đừng nghĩ vậy. Đừng nói năm cái, đến một cái túi nhựa thôi cũng phải mấy trăm năm mới phân huỷ. Mình bỏ đồ vào ba lô không được sao?",
   "tip": "Phản bác nhẹ nhàng: 可别这么想 + lý lẽ (别说……就是……都……) + đề xuất (……不就行了？)."
  },
  {
   "scene": "Thầy giáo hỏi em nên bắt đầu chiến dịch “lớp học không nhựa” từ đâu.",
   "a": {
    "sp": "Thầy",
    "zh": "咱们班想搞一个“无塑教室”活动，你觉得从哪儿开始比较好？",
    "vn": "Lớp mình muốn làm hoạt động “lớp học không nhựa”, em thấy bắt đầu từ đâu thì tốt?"
   },
   "need": [
    "Dùng 从……入手",
    "Đưa ra 1–2 việc cụ thể"
   ],
   "sample": "我觉得可以从每个人的水杯入手，大家都自带水杯，不再买瓶装水；然后再从午饭的餐具入手，少用一次性筷子和饭盒。",
   "samplePy": "Wǒ juéde kěyǐ cóng měi ge rén de shuǐbēi rùshǒu, dàjiā dōu zì dài shuǐbēi, bú zài mǎi píngzhuāng shuǐ; ránhòu zài cóng wǔfàn de cānjù rùshǒu, shǎo yòng yícìxìng kuàizi hé fànhé.",
   "sampleVn": "Em nghĩ có thể bắt đầu từ chiếc cốc nước của mỗi người: ai cũng tự mang cốc, không mua nước đóng chai nữa; sau đó bắt đầu từ dụng cụ ăn trưa, dùng ít đũa và hộp cơm một lần.",
   "tip": "Đề xuất theo bước: 从 A 入手 → 然后再从 B 入手. Ví dụ cụ thể giúp ý kiến thuyết phục."
  },
  {
   "scene": "Mẹ em xem tin thấy một công ty công nghệ lớn làm hoạt động công ích giảm nhựa, hỏi em nghĩ gì.",
   "a": {
    "sp": "Mẹ",
    "zh": "这些大公司做公益，是不是就为了打广告啊？",
    "vn": "Mấy công ty lớn làm công ích, có phải chỉ để quảng cáo không con?"
   },
   "need": [
    "Dùng 可喜的是",
    "Nhìn vấn đề công bằng, hai mặt"
   ],
   "sample": "也许有宣传自己的目的，但可喜的是，他们确实带动了很多人参与，尤其是孩子。不管动机是什么，能让更多人少用塑料就是好事。",
   "samplePy": "Yěxǔ yǒu xuānchuán zìjǐ de mùdì, dàn kěxǐ de shì, tāmen quèshí dàidòng le hěn duō rén cānyù, yóuqí shì háizi. Bùguǎn dòngjī shì shénme, néng ràng gèng duō rén shǎo yòng sùliào jiùshì hǎoshì.",
   "sampleVn": "Có thể cũng có mục đích quảng bá, nhưng đáng mừng là họ thật sự kéo được nhiều người tham gia, nhất là trẻ em. Dù động cơ là gì, khiến được nhiều người dùng ít nhựa hơn là chuyện tốt.",
   "tip": "Nhượng bộ trước (也许……) rồi chuyển sang mặt tích cực bằng 可喜的是……. Giữ giọng trung lập, không phán xét doanh nghiệp."
  },
  {
   "scene": "Đồng nghiệp chê một người trẻ trong công ty chỉ vì cậu ấy hay gọi đồ ăn ngoài.",
   "a": {
    "sp": "Đồng nghiệp",
    "zh": "小王天天点外卖，一看就是又懒又不环保的人。",
    "vn": "Tiểu Vương ngày nào cũng gọi đồ ăn ngoài, nhìn là biết người vừa lười vừa không có ý thức môi trường."
   },
   "need": [
    "Dùng 给……贴上……的标签",
    "Bênh vực một cách lịch sự"
   ],
   "sample": "也不能因为点外卖就给他贴上“懒”的标签吧。他每天加班到很晚，根本没时间做饭。而且我看他每次都选“不需要餐具”，其实挺环保的。",
   "samplePy": "Yě bù néng yīnwèi diǎn wàimài jiù gěi tā tiēshàng “lǎn” de biāoqiān ba. Tā měitiān jiābān dào hěn wǎn, gēnběn méi shíjiān zuòfàn. Érqiě wǒ kàn tā měi cì dōu xuǎn “bù xūyào cānjù”, qíshí tǐng huánbǎo de.",
   "sampleVn": "Cũng không thể chỉ vì gọi đồ ăn ngoài mà gán cho cậu ấy cái mác “lười” chứ. Ngày nào cậu ấy cũng tăng ca rất muộn, làm gì có thời gian nấu cơm. Hơn nữa mình thấy lần nào cậu ấy cũng chọn “không cần dụng cụ ăn”, thật ra rất có ý thức đấy.",
   "tip": "Phản bác bằng 也不能……吧 (nhẹ nhàng) + hai lý lẽ cụ thể (而且……)."
  },
  {
   "scene": "Em gái em quyết tâm một tuần không dùng đồ nhựa dùng một lần, nhưng đến ngày thứ ba thì muốn bỏ cuộc.",
   "a": {
    "sp": "Em gái",
    "zh": "太难了，我坚持不下去了，要不就算了吧。",
    "vn": "Khó quá, em không kiên trì nổi nữa, hay là thôi vậy."
   },
   "need": [
    "Dùng 将／把……进行到底",
    "Động viên em"
   ],
   "sample": "都坚持三天了，现在放弃多可惜啊！遇到困难很正常，改变习惯本来就不是一朝一夕的事。姐姐陪你一起，咱们一定把这个挑战进行到底！",
   "samplePy": "Dōu jiānchí sān tiān le, xiànzài fàngqì duō kěxī a! Yùdào kùnnan hěn zhèngcháng, gǎibiàn xíguàn běnlái jiù bú shì yìzhāo yìxī de shì. Jiějie péi nǐ yìqǐ, zánmen yídìng bǎ zhège tiǎozhàn jìnxíng dàodǐ!",
   "sampleVn": "Đã kiên trì ba ngày rồi, bỏ bây giờ thì tiếc lắm! Gặp khó khăn là bình thường, thay đổi thói quen vốn đâu phải chuyện một sớm một chiều. Chị cùng em, mình nhất định theo thử thách này đến cùng!",
   "tip": "Động viên: ghi nhận cố gắng (都……了) + bình thường hoá khó khăn + cùng đồng hành + 把……进行到底."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b> — không có câu sai. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài khoá này là văn báo chí, nhiều từ văn viết (被誉为, 渗透, 泛滥成灾, 罪魁祸首, 谈及, 着手, 携手, 赖以); khi nói chuyện thường ngày thì dùng từ khẩu ngữ tương ứng.",
 "items": [
  {
   "scene": "Em viết phần 引言 của một bản báo cáo điều tra.",
   "a": "鉴于塑料污染日益严重，本人于上周就“禁塑令”问题进行了问卷调查。",
   "b": "因为塑料污染越来越厉害，所以上个礼拜我做了个关于“禁塑令”的调查。",
   "better": "a",
   "why": "Báo cáo điều tra dùng văn viết: 鉴于, 日益, 本人, 就……进行了问卷调查. Câu b (越来越厉害, 上个礼拜, 做了个) là khẩu ngữ."
  },
  {
   "scene": "Em nhắn tin cho bạn thân rủ đi siêu thị.",
   "a": "下午去超市吗？记得带个布袋，现在超市不给免费塑料袋了。",
   "b": "下午拟前往超市，请携带布袋，因现超市已不再提供免费塑料袋。",
   "better": "a",
   "why": "Tin nhắn bạn bè cần khẩu ngữ tự nhiên (去超市吗, 记得带个). Câu b (拟前往, 携带, 因现) giống thông báo hành chính."
  },
  {
   "scene": "Em viết bài bình luận đăng báo về rác nhựa.",
   "a": "塑料垃圾到处都是，最大的问题就是塑料袋。",
   "b": "塑料垃圾泛滥成灾，其中的罪魁祸首便是塑料袋。",
   "better": "b",
   "why": "Văn báo chí dùng thành ngữ, từ văn viết (泛滥成灾, 罪魁祸首, 其中, 便是). Câu a đúng nhưng quá khẩu ngữ cho bài báo."
  },
  {
   "scene": "Bà nội hỏi em vì sao siêu thị bắt mua túi.",
   "a": "奶奶，现在国家不让随便用塑料袋了，因为它很难烂掉，对环境不好。",
   "b": "奶奶，鉴于不可降解塑料袋对生态环境危害严重，国家已出台相关政令予以限制。",
   "better": "a",
   "why": "Nói với bà cần đơn giản, gần gũi (很难烂掉, 对环境不好). Câu b (鉴于, 不可降解, 政令, 予以限制) quá trang trọng, bà khó hiểu."
  },
  {
   "scene": "Phát biểu tại lễ khởi động chương trình “Trường học xanh”.",
   "a": "今天，我校携手三家环保企业，正式启动“绿色校园”计划。",
   "b": "今天，我们学校跟三家环保公司一块儿，开始搞“绿色校园”这个事儿了。",
   "better": "a",
   "why": "Phát biểu chính thức dùng văn viết: 携手, 正式启动, 我校. Câu b (一块儿, 搞……这个事儿) là khẩu ngữ suồng sã."
  },
  {
   "scene": "Em kể với bạn cùng phòng chuyện quán trà sữa đổi ống hút.",
   "a": "楼下那家奶茶店也换纸吸管了，就是喝着有点儿软，不太习惯。",
   "b": "楼下奶茶店已着手以纸质吸管替代塑料吸管，然其使用体验尚有待提升。",
   "better": "a",
   "why": "Chuyện phiếm với bạn cùng phòng dùng khẩu ngữ (也换……了, 就是……有点儿). Câu b (着手, 以……替代, 然其, 尚有待) là văn viết báo cáo."
  }
 ]
};

var retellData = {
 "intro": "Kể lại / tóm tắt bài khoá bằng lời của chính em, <b>KHÔNG đọc thuộc lòng</b>. Bài là văn nghị luận báo chí có ba tiêu đề nhỏ nên khi kể hãy đi đúng mạch: vị trí và tác hại của nhựa → “hạn chế” nâng thành “cấm” → con đường “phi nhựa” còn dài → công ích hỗ trợ → kết luận. Nhìn câu gợi ý và từ cần dùng, bấm ghi âm rồi nói liền một mạch.",
 "outline": [
  {
   "step": "塑料在我们生活中是什么地位？带来了什么问题？",
   "cue": "被誉为……之一 · 渗透到衣食住行的方方面面 · 扮演着举足轻重的角色 · 泛滥成灾，罪魁祸首是塑料袋",
   "words": [
    "誉",
    "渗透",
    "进程",
    "瞬间",
    "举足轻重",
    "罪魁祸首"
   ]
  },
  {
   "step": "为什么说塑料袋是一把“双刃剑”？",
   "cue": "给人类带来便利的同时，也带来白色污染的顽疾，经久难愈 · 英国媒体痛恨之余，给其贴上……的标签 · “无塑化”生活谈何容易",
   "words": [
    "双刃剑",
    "顽疾",
    "愈",
    "痛恨",
    "标签",
    "恐怖"
   ]
  },
  {
   "step": "2020年的“禁塑令”有什么新变化？效果怎么样？",
   "cue": "“限塑”升级为“禁塑” · 一次性塑料棉签、不可降解吸管和塑料袋 · 更具体、更直接地切入生活 · 广州随机采访：近6成不知道 · 2008年“限塑令”成了“多加两毛买个袋子”",
   "words": [
    "棉签",
    "降解",
    "切入",
    "先行",
    "落地",
    "随机"
   ]
  },
  {
   "step": "为什么说“无塑化”前路漫漫？",
   "cue": "替代品成本高昂，望而却步 · 回收：90亿吨中只有9%被循环利用 · 互联网的便利是最大敌人（别说……就是……）· 一朝一夕戒不掉“瘾” · 从生活细节中入手",
   "words": [
    "漫漫",
    "高昂",
    "总计",
    "草草",
    "瘾",
    "剥离"
   ]
  },
  {
   "step": "企业和公益组织做了哪些事？",
   "cue": "可喜的是……着手改善现状 · 菜鸟携手通达、百世启动“回箱计划”（1500个 → 5万个）· 腾讯不遗余力：“原生态智慧减塑”“减少一枚塑料袋……” · 孩子参与，令人欣慰",
   "words": [
    "公益",
    "借助",
    "携手",
    "巨头",
    "联动",
    "植入"
   ]
  },
  {
   "step": "作者的结论是什么？",
   "cue": "我们赖以生存的地球 · 通过生活的点点滴滴，从自身做起并带动身边的人 · 塑战无法速决，但理念正在深入人心 · 将“塑战”进行到底",
   "words": [
    "赖以",
    "点点滴滴",
    "深入人心",
    "进行到底"
   ]
  }
 ],
 "checklist": [
  "Kể đủ 6 phần theo đúng ba tiêu đề nhỏ của bài (vị trí – tác hại → 禁塑令 → 前路漫漫 → 公益 → kết luận) chưa?",
  "Có nêu được ít nhất hai số liệu của bài (近6成不知道, 9%, 1500个 / 5万个回收箱, 2008年限塑令…) không?",
  "Có dùng ít nhất 4 thành ngữ của bài (举足轻重, 泛滥成灾, 罪魁祸首, 谈何容易, 望而却步, 一朝一夕, 不遗余力, 深入人心…) không?",
  "Có dùng được 2–3 khung của bài (被誉为, 扮演……的角色, 别说……就是……, 从……入手, 可喜的是, 将……进行到底) không?",
  "Câu cuối có nêu được quan điểm của tác giả (从自身做起，带动身边的人) và kể bằng LỜI MÌNH chứ không đọc thuộc?"
 ]
};

var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "选词填空（趁热打铁 一）",
  "vn": "Chọn từ thích hợp điền vào chỗ trống (Bài tập củng cố 1). Sách không in đáp án — đáp án dưới đây do cô/thầy tự giải.",
  "tu": [
   "深入人心",
   "不遗余力",
   "一朝一夕",
   "泛滥成灾",
   "点点滴滴",
   "望而却步",
   "举足轻重",
   "谈何容易"
  ],
  "cau": [
   {
    "s": "幸福在我们每个人的身边，只要用心感受，身边的＿＿都是幸福！",
    "dap": [
     "点点滴滴"
    ],
    "giai": "身边的点点滴滴 = từng điều nhỏ nhặt quanh ta; làm danh từ sau 的."
   },
   {
    "s": "如今，“科学技术是第一生产力”这种思想早已＿＿。",
    "dap": [
     "深入人心"
    ],
    "giai": "Chủ ngữ là một tư tưởng (思想) + 早已 → 深入人心."
   },
   {
    "s": "陈教授是学术界德高望重的老教授，他的看法在学术界＿＿。",
    "dap": [
     "举足轻重"
    ],
    "giai": "Người có uy tín, ý kiến có sức nặng quyết định → 举足轻重."
   },
   {
    "s": "事业的成功，并非＿＿所能达成，而是长期努力的结果。",
    "dap": [
     "一朝一夕"
    ],
    "giai": "并非一朝一夕……，而是长期努力 — đối lập “một sớm một chiều” với “lâu dài”."
   },
   {
    "s": "这位老师一直对年轻人关爱有加，＿＿地帮助他们走向成功。",
    "dap": [
     "不遗余力"
    ],
    "giai": "Trạng ngữ + 地 + 帮助, nghĩa tốt “dốc hết sức” → 不遗余力地."
   },
   {
    "s": "20世纪80年代，该物种作为食物引入我国广东等地，没想到现已在广东、广西、浙江等地＿＿。",
    "dap": [
     "泛滥成灾"
    ],
    "giai": "Loài ngoại lai sinh sôi quá nhiều gây hại (没想到) → 泛滥成灾."
   },
   {
    "s": "别看师傅做起来很顺手，要练到这样的手艺＿＿。",
    "dap": [
     "谈何容易"
    ],
    "giai": "别看……很顺手 (trông thì dễ) ↔ luyện được thì không dễ → 谈何容易 đứng cuối câu."
   },
   {
    "s": "从前电脑是让普通百姓＿＿的贵重商品，如今很多家庭都配备了电脑，它改变了人们的生活。",
    "dap": [
     "望而却步"
    ],
    "giai": "让 + người + 望而却步; hàng đắt khiến dân thường chùn bước."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "单项选择（趁热打铁 二）",
  "vn": "Chọn đáp án đúng (Bài tập củng cố 2). Sách không in đáp án — đáp án dưới đây do cô/thầy tự giải.",
  "cau": [
   {
    "s": "第一道安检处设在园区内，这里安检员会（ ）对一些游客进行检查。",
    "opts": [
     "随意",
     "随便",
     "随机",
     "随处"
    ],
    "ans": 2,
    "giai": "Kiểm tra ngẫu nhiên một số du khách → 随机 (phương pháp khách quan). 随意 / 随便 = tuỳ tiện (không hợp với công việc an ninh); 随处 = khắp nơi."
   },
   {
    "s": "他没有放弃，一直坚持到最后，这一点让父亲很（ ）。",
    "opts": [
     "欣慰",
     "欣喜",
     "安慰",
     "抚慰"
    ],
    "ans": 0,
    "giai": "Người cha vui mừng, yên lòng vì con kiên trì → 欣慰. 欣喜 = vui sướng (niềm vui bất ngờ), ít đi với “这一点让……”; 安慰 / 抚慰 = an ủi, vỗ về (khi buồn)."
   },
   {
    "s": "这篇论文从乡村生态环境研究（ ），试图为乡村绿色发展提供一个新的视角与思路。",
    "opts": [
     "切入",
     "植入",
     "进入",
     "深入"
    ],
    "ans": 0,
    "giai": "从……切入 = lấy … làm điểm tiếp cận (góc độ nghiên cứu), hợp với 新的视角. 植入 = cấy vào; 进入 / 深入 không đi với 从……研究 ở cuối câu theo nghĩa này."
   },
   {
    "s": "西部地区发展不平衡不充分问题依然突出，西部大开发要转换（ ），才能打开新局面。",
    "opts": [
     "思路",
     "门路",
     "思想",
     "思考"
    ],
    "ans": 0,
    "giai": "转换思路 = đổi hướng suy nghĩ, đổi cách làm → mở ra cục diện mới. 门路 = đường đi nước bước, quan hệ (找门路); 思想 = tư tưởng (không “转换”); 思考 là động từ."
   }
  ]
 },
 {
  "kieu": "gx",
  "dapSgk": false,
  "de": "用所给的词语和句型回答问题（趁热打铁 三）",
  "vn": "Dùng từ và mẫu câu cho sẵn trả lời câu hỏi (Bài tập củng cố 3). Sách không in đáp án — dưới đây là câu trả lời mẫu theo bài khoá, em có thể diễn đạt khác.",
  "cau": [
   {
    "s": "塑料在我们生活中占据何等地位？（渗透、扮演……角色、举足轻重）",
    "tu": "渗透、扮演……角色、举足轻重",
    "dap": "塑料因其独特的性能被广泛应用，已经渗透到我们衣食住行的方方面面，在当今人类文明的进程中扮演着举足轻重的角色，所以被誉为人类最伟大的发明之一。",
    "giai": "Theo đoạn 1 bài khoá: 渗透到……的方方面面 + 扮演着举足轻重的角色; có thể thêm 被誉为 để trả lời trọn ý “địa vị”."
   },
   {
    "s": "怎样才能戒掉“塑料瘾”？（从……入手）",
    "tu": "从……入手",
    "dap": "人们早已习惯了有塑料的便利生活，不可能一朝一夕就戒掉对塑料的“瘾”。只有从生活细节中入手，比如购物时自带环保袋，点外卖时选择“不需要餐具”，少用一次性吸管和水杯，才有可能慢慢将塑料从我们的生活中剥离。",
    "giai": "Ý chính bài khoá: 只有从生活细节中入手，才有可能……剥离; thêm 2–3 ví dụ cụ thể cho câu trả lời sinh động."
   },
   {
    "s": "快递或外卖行业有什么环保举措？（可喜的是……）",
    "tu": "可喜的是……",
    "dap": "可喜的是，快递和外卖企业在“惯坏”我们的同时，也在借助一系列公益活动着手改善现状。比如2019年8月，菜鸟携手通达、百世在浙江全面启动了“回箱计划”，首批铺设了1500个绿色回收箱，推进快递包装分类回收、二次利用，并宣布将在全国投放5万个绿色回收箱。",
    "giai": "Theo phần 公益 của bài: 可喜的是 mở câu + ví dụ “回箱计划” với số liệu 1500 / 5万."
   },
   {
    "s": "如何打赢“塑战”？（将……进行到底）",
    "tu": "将……进行到底",
    "dap": "“塑战”无法速决。除了政府出台政策、企业研发替代品、开展公益活动以外，更重要的是每个人从自身做起，通过生活的点点滴滴减少使用塑料，并带动身边的人去改变。只有让“环保从个人做起”的理念深入人心，才能将“塑战”进行到底。",
    "giai": "Theo hai đoạn cuối bài khoá: 从自身做起 + 带动身边的人 + 理念深入人心 → 才能将“塑战”进行到底."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 四）",
  "vn": "Dùng các từ cho sẵn điền vào đoạn văn (Bài tập củng cố 4). Sách không in đáp án — đáp án dưới đây do cô/thầy tự giải.",
  "tu": [
   "植入",
   "先行",
   "举足轻重",
   "一朝一夕",
   "不遗余力",
   "入手",
   "泛滥成灾",
   "点点滴滴",
   "深入人心",
   "罪魁祸首"
  ],
  "cau": [
   {
    "s": "塑料虽然给我们提供了巨大的便利，具有＿＿的作用，但也在我们的生活中＿＿，是造成白色垃圾的＿＿。“禁塑”不是＿＿就能实现的。一般认为，“禁塑”可以从以下两个方面＿＿：一是政府＿＿地推出强制性的政策，“绿色环保，政策＿＿”；二是加大宣传力度，将环保意识＿＿国民头脑之中，使“禁塑”＿＿，人们便会自觉地从＿＿做起。然而，从源头上堵住“白色污染”，关键在于寻找相关替代品。以海南为例，海南在“禁塑”的同时，促进全生物降解替代产品的研发和推广，可以说是抓住了解决问题的根本。海南，有望成为中国真正意义上率先“禁塑”的省份。",
    "dap": [
     "举足轻重",
     "泛滥成灾",
     "罪魁祸首",
     "一朝一夕",
     "入手",
     "不遗余力",
     "先行",
     "植入",
     "深入人心",
     "点点滴滴"
    ],
    "giai": "① 具有举足轻重的作用 = có tác dụng hết sức quan trọng. ② 在生活中泛滥成灾 = tràn lan thành nạn trong đời sống. ③ 造成白色垃圾的罪魁祸首 = thủ phạm chính gây rác trắng. ④ 不是一朝一夕就能实现的. ⑤ 从以下两个方面入手 = bắt tay từ hai mặt. ⑥ 政府不遗余力地推出…… = dốc toàn lực đưa ra (trước 地). ⑦ 政策先行 = chính sách đi trước (khẩu hiệu bốn chữ). ⑧ 将环保意识植入国民头脑之中 = cấy ý thức vào đầu người dân. ⑨ 使“禁塑”深入人心. ⑩ 从点点滴滴做起 = bắt đầu từ từng việc nhỏ."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "阅读范文，并用所给的词语或结构填空（学以致用 三 · 从句段到篇章）",
  "vn": "Đọc bài mẫu (một bản báo cáo điều tra), dùng từ / cấu trúc cho sẵn điền vào chỗ trống. Bài này nằm ở phần 学以致用, giúp em làm quen cấu trúc báo cáo trước khi viết bài ở mục Viết. Sách không in đáp án — đáp án dưới đây do cô/thầy tự giải.",
  "tu": [
   "占",
   "通过分析",
   "为此",
   "此外",
   "就",
   "总而言之",
   "鉴于",
   "据数据统计"
  ],
  "cau": [
   {
    "s": "＿＿环保已成为当下的热门话题，了解公众的环保意识至关重要。＿＿，本人于上周末＿＿公众的环保习惯进行了调查。参加本次网上问卷调查的总人数为148人次，其中男性70人，女性80人，年龄在20到30岁的＿＿80%。",
    "dap": [
     "鉴于",
     "为此",
     "就",
     "占"
    ],
    "giai": "① 鉴于……，了解……至关重要 — nêu lý do (câu mở đầu báo cáo). ② 为此 = vì vậy (dẫn tới hành động điều tra). ③ 就……进行了调查 = tiến hành điều tra về …. ④ ……的占80% = chiếm 80%."
   },
   {
    "s": "＿＿：（1）在办公室或家里休息时，把空调温度调到26度或以上的有47人，占31.51%，调到20-25度的101人，占67.79%，把温度调到16-20度的有1人，占0.67%；（2）在公共场所洗手时，会主动半开水龙头的有48人，占32.0%，表示一般会的有99人，占66.0%，表示不会的有3人，占2.0%；（3）在关闭电脑主机后，表示会关闭显示器的有114人，占77.3%，有时会的有28人，占18.92%，表示很少的有2人，占1.35%，不会的有4人，占2.7%；（4）在外用餐后遇有剩下的食物，会经常打包带回家的有68人，占45.33%，表示有时候会的有76人，占50.67%，很少打包的有6人，占4.0%；（5）有34人表示经常参加环保活动，占22.67%，有110人表示有时候会参加，占73.33%，有6人表示很少参加，占4.0%；（6）知道“世界环境日”时间是每年6月5日的有146人，占98.65%。",
    "dap": [
     "据数据统计"
    ],
    "giai": "Đứng trước dấu hai chấm, mở phần liệt kê số liệu → 据数据统计 (theo thống kê số liệu)."
   },
   {
    "s": "＿＿，我们大致可以得出以下结论：经过多年宣传，公众在日常生活中培养了不少良好的环保习惯，环保意识得到提高。＿＿，数据也显示，有一部分人的环保意识还需进一步加强，这对我们的环保工作提出了新的要求：加大环境保护的宣传教育力度，推动全民参与环境保护。＿＿，环保工作并非一朝一夕之事，践行绿色环保的理念永远在路上。",
    "dap": [
     "通过分析",
     "此外",
     "总而言之"
    ],
    "giai": "① 通过分析，我们大致可以得出以下结论 — câu mở phần phân tích (đúng mẫu câu sách dạy). ② 此外 = ngoài ra, thêm một phát hiện (mặt còn hạn chế). ③ 总而言之 = tóm lại — câu kết báo cáo."
   }
  ]
 }
];

