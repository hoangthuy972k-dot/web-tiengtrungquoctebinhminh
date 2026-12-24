// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 23: 高通：打官司打出的“江山” (Qualcomm: “giang sơn” giành được nhờ kiện tụng)
// 第8单元 法律篇 · 课文二 · Nguồn: 顶石中文 (tr. PDF 337–351) + 学以致用 đơn vị 8 (tr. 363–367: 众说纷纭 话题二 山寨产品, 对簿公堂（二）孰是孰非, 针锋相对（二）仿制药); đề viết tự soạn (đơn vị chỉ có một đề 妙笔生花, dành cho bài 24)
// 50 từ mới (* = từ mở rộng) · 27 điểm ngữ pháp (6 重点句型与词汇 + 21 成语/惯用语) · 4 phần 趁热打铁
// Ôn xoáy ốc: ví dụ và bài tập lồng ngữ pháp 顶石 Bài 1–21 (何苦, 无非, 说到底, 索性, 殊不知, 仗着, 难怪, 一时间, 日趋, 进而, 宁愿……也, 忍气吞声, 一度, 被誉为, 看似……实则, 随着……的普及, 长此以往, 毋庸置疑…)
// SINH bằng script từ bản soạn — sách không có đáp án: mọi đáp án là đáp án tự giải
// ══════════════════════════════════════════

var vocabData = [
 {
  "n": 1,
  "zh": "江山",
  "py": "jiāngshān",
  "pos": "Danh từ",
  "vn": "giang sơn; (trong bài) cơ nghiệp, thị trường đã giành được",
  "hv": "giang sơn",
  "em": "🏔️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 本来比喻国家政权，本文指商业市场 — vốn ví với chính quyền một nước (sông núi = đất nước), trong bài chỉ THỊ TRƯỜNG thương mại. Nhan đề 打官司打出的“江山” chơi chữ từ thành ngữ 打江山 (đánh chiếm giang sơn, gây dựng cơ đồ): Qualcomm “đánh” ra cơ nghiệp của mình bằng… kiện tụng. Dấu ngoặc kép báo hiệu nghĩa bóng.",
   "Hán Việt “giang sơn” — tiếng Việt cũng dùng (giang sơn gấm vóc) nên dễ nhớ. Nhưng nghĩa “cơ nghiệp, thị phần của một công ty” là cách nói bóng của báo chí kinh tế Trung Quốc: 打江山 (gây dựng cơ nghiệp), 守江山 (giữ cơ nghiệp), 半壁江山 (một nửa giang sơn = một nửa thị phần, xem thành ngữ 17). Câu quen thuộc: 打江山容易，守江山难."
  ],
  "usage": "Hay gặp: 打江山, 守江山, 半壁江山, 商业江山, 一手打下的江山. (từ mở rộng *)",
  "collo": [
   "打江山",
   "守江山",
   "商业江山",
   "半壁江山"
  ],
  "ex_zh": "高通：打官司打出的“江山”。",
  "ex_py": "Gāotōng: dǎguānsī dǎ chū de “jiāngshān”.",
  "ex_vn": "Qualcomm: “giang sơn” gây dựng bằng kiện tụng.",
  "exList": [
   {
    "zh": "高通：打官司打出的“江山”。",
    "py": "Gāotōng: dǎguānsī dǎ chū de “jiāngshān”.",
    "vn": "Qualcomm: “giang sơn” gây dựng bằng kiện tụng."
   },
   {
    "zh": "这家小作坊用了整整三十年，才打下了今天的商业江山。",
    "py": "Zhè jiā xiǎo zuōfang yòng le zhěngzhěng sānshí nián, cái dǎxià le jīntiān de shāngyè jiāngshān.",
    "vn": "Xưởng nhỏ này mất tròn ba mươi năm mới gây dựng được cơ nghiệp kinh doanh như hôm nay."
   },
   {
    "zh": "老厂长常说，打江山不容易，守住江山更难。",
    "py": "Lǎo chǎngzhǎng cháng shuō, dǎ jiāngshān bù róngyì, shǒuzhù jiāngshān gèng nán.",
    "vn": "Ông giám đốc nhà máy cũ hay nói: gây dựng cơ nghiệp đã chẳng dễ, giữ được cơ nghiệp còn khó hơn."
   }
  ],
  "colloFull": [
   {
    "zh": "打江山",
    "py": "dǎ jiāngshān",
    "vn": "gây dựng cơ nghiệp (đánh chiếm giang sơn)"
   },
   {
    "zh": "守江山",
    "py": "shǒu jiāngshān",
    "vn": "giữ cơ nghiệp"
   },
   {
    "zh": "商业江山",
    "py": "shāngyè jiāngshān",
    "vn": "cơ nghiệp kinh doanh"
   },
   {
    "zh": "半壁江山",
    "py": "bànbì-jiāngshān",
    "vn": "một nửa giang sơn / thị phần"
   },
   {
    "zh": "一手打下的江山",
    "py": "yìshǒu dǎxià de jiāngshān",
    "vn": "cơ đồ tự tay gây dựng"
   }
  ],
  "patterns": [
   {
    "s": "打 / 守 + 江山",
    "m": "gây dựng / giữ cơ nghiệp"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cơ nghiệp mà bố tự tay gây dựng, con trai chỉ ba năm đã phá sạch, thật đáng tiếc.",
    "answer": "父亲一手打下的江山，儿子三年就败光了，实在可惜。",
    "answerPy": "Fùqīn yìshǒu dǎxià de jiāngshān, érzi sān nián jiù bàiguāng le, shízai kěxī.",
    "note": "Cụm 一手 + V + 的 (tự tay làm nên) — trình độ HSK 6.",
    "pair": "一手打下的江山"
   },
   {
    "promptLang": "vi",
    "prompt": "Công ty này có thể gây dựng được cơ nghiệp ngày nay, nói cho cùng là nhờ công nghệ.",
    "answer": "这家公司能打下今天的江山，说到底靠的是技术。",
    "answerPy": "Zhè jiā gōngsī néng dǎxià jīntiān de jiāngshān, shuōdàodǐ kào de shì jìshù.",
    "note": "Ôn 说到底 (顶石 Bài 6, Bài 16).",
    "pair": "说到底"
   }
  ]
 },
 {
  "n": 2,
  "zh": "口水战",
  "py": "kǒushuǐzhàn",
  "pos": "Danh từ",
  "vn": "cuộc khẩu chiến, đấu khẩu",
  "hv": "khẩu thuỷ chiến",
  "em": "🗯️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 用言语进行的相互攻击；激烈的争论 — tấn công nhau bằng lời nói; tranh cãi gay gắt. 口水 = nước bọt → “cuộc chiến nước bọt”, hình ảnh hai bên cãi đến văng nước bọt. Trong bài: 库克和高通的口水战 — hai bên đáp trả nhau qua truyền thông, phát ngôn.",
   "Tiếng Việt nói “khẩu chiến”, “đấu khẩu”, “màn đấu võ mồm”. Động từ đi kèm: 打口水战 / 陷入口水战 / 引发口水战 / 一场口水战. Sắc thái hơi khẩu ngữ, báo chí, thường hàm ý cãi nhau ồn ào mà không giải quyết được gì."
  ],
  "usage": "Hay gặp: 打口水战, 一场口水战, 陷入口水战, 引发口水战. (từ mở rộng *)",
  "collo": [
   "打口水战",
   "一场口水战",
   "陷入口水战",
   "引发口水战"
  ],
  "ex_zh": "库克和高通的口水战持续刷屏，不断有新料爆出。",
  "ex_py": "Kùkè hé Gāotōng de kǒushuǐzhàn chíxù shuāpíng, búduàn yǒu xīnliào bàochū.",
  "ex_vn": "Cuộc khẩu chiến giữa Tim Cook và Qualcomm liên tục phủ sóng mạng, chuyện mới cứ lần lượt bị khui ra.",
  "exList": [
   {
    "zh": "库克和高通的口水战持续刷屏，不断有新料爆出。",
    "py": "Kùkè hé Gāotōng de kǒushuǐzhàn chíxù shuāpíng, búduàn yǒu xīnliào bàochū.",
    "vn": "Cuộc khẩu chiến giữa Tim Cook và Qualcomm liên tục phủ sóng mạng, chuyện mới cứ lần lượt bị khui ra."
   },
   {
    "zh": "两家外卖平台为了抢用户，在网上打起了口水战。",
    "py": "Liǎng jiā wàimài píngtái wèile qiǎng yònghù, zài wǎngshang dǎqǐ le kǒushuǐzhàn.",
    "vn": "Hai nền tảng giao đồ ăn vì giành người dùng mà đấu khẩu nhau trên mạng."
   },
   {
    "zh": "与其陷入没完没了的口水战，不如坐下来认真谈一谈。",
    "py": "Yǔqí xiànrù méiwán-méiliǎo de kǒushuǐzhàn, bùrú zuò xiàlai rènzhēn tán yi tán.",
    "vn": "Thay vì sa vào cuộc khẩu chiến không hồi kết, chi bằng ngồi xuống nói chuyện nghiêm túc."
   }
  ],
  "colloFull": [
   {
    "zh": "打口水战",
    "py": "dǎ kǒushuǐzhàn",
    "vn": "đấu khẩu với nhau"
   },
   {
    "zh": "一场口水战",
    "py": "yì chǎng kǒushuǐzhàn",
    "vn": "một màn khẩu chiến"
   },
   {
    "zh": "陷入口水战",
    "py": "xiànrù kǒushuǐzhàn",
    "vn": "sa vào khẩu chiến"
   },
   {
    "zh": "引发口水战",
    "py": "yǐnfā kǒushuǐzhàn",
    "vn": "gây ra khẩu chiến"
   },
   {
    "zh": "口水战升级",
    "py": "kǒushuǐzhàn shēngjí",
    "vn": "khẩu chiến leo thang"
   }
  ],
  "patterns": [
   {
    "s": "A和B打（起了）口水战",
    "m": "A và B đấu khẩu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Màn khẩu chiến giữa hai ngôi sao càng lúc càng gay gắt, cư dân mạng hóng chuyện càng hăng.",
    "answer": "两位明星的口水战越来越激烈，网友们越发看得起劲。",
    "answerPy": "Liǎng wèi míngxīng de kǒushuǐzhàn yuèláiyuè jīliè, wǎngyǒumen yuèfā kàn de qǐjìn.",
    "note": "Ôn 越发 (顶石 Bài 2).",
    "pair": "越发"
   },
   {
    "promptLang": "vi",
    "prompt": "Cãi nhau trên mạng chẳng giải quyết được gì, hà tất phải đấu khẩu với họ?",
    "answer": "在网上吵架解决不了任何问题，何必跟他们打口水战呢？",
    "answerPy": "Zài wǎngshang chǎojià jiějué bù le rènhé wèntí, hébì gēn tāmen dǎ kǒushuǐzhàn ne?",
    "note": "Ôn 何必 (顶石 Bài 8).",
    "pair": "何必"
   }
  ]
 },
 {
  "n": 3,
  "zh": "刷屏",
  "py": "shuā//píng",
  "pos": "Động từ",
  "vn": "phủ sóng mạng, tràn ngập màn hình (tin xuất hiện liên tục)",
  "hv": "loát bình",
  "em": "📱",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 网络用语，互联网上某信息重复出现的现象 — từ mạng: một thông tin xuất hiện lặp đi lặp lại khắp Internet. 刷 = quét, lướt; 屏 = màn hình → kéo màn hình đến đâu cũng thấy tin ấy. Trong bài: 口水战持续刷屏 — chuyện cãi nhau của Apple và Qualcomm “phủ kín” các trang mạng.",
   "Tiếng Việt: “phủ sóng mạng xã hội”, “gây bão mạng”, “tràn ngập newsfeed”. Là động từ ly hợp (shuā//píng): có thể chen 了: 刷了屏; nhưng thường dùng liền: 被……刷屏了 (bị … tràn màn hình), 朋友圈被……刷屏. Từ khẩu ngữ – báo mạng, không dùng trong văn bản trang trọng."
  ],
  "usage": "Hay gặp: 持续刷屏, 朋友圈被……刷屏, 刷屏了, 刷屏的新闻. (từ mở rộng *)",
  "collo": [
   "持续刷屏",
   "朋友圈被刷屏",
   "刷屏的视频",
   "一夜刷屏"
  ],
  "ex_zh": "库克和高通的口水战持续刷屏，不断有新料爆出，一场巨头互撕的大戏，吃瓜群众也看得不亦乐乎。",
  "ex_py": "Kùkè hé Gāotōng de kǒushuǐzhàn chíxù shuāpíng, búduàn yǒu xīnliào bàochū, yì chǎng jùtóu hùsī de dàxì, chīguā qúnzhòng yě kàn de búyìlèhū.",
  "ex_vn": "Cuộc khẩu chiến giữa Tim Cook và Qualcomm liên tục phủ sóng mạng, chuyện mới cứ lần lượt bị khui ra; màn kịch lớn các ông lớn cấu xé nhau, đám đông hóng chuyện xem say sưa không biết chán.",
  "exList": [
   {
    "zh": "库克和高通的口水战持续刷屏，不断有新料爆出，一场巨头互撕的大戏，吃瓜群众也看得不亦乐乎。",
    "py": "Kùkè hé Gāotōng de kǒushuǐzhàn chíxù shuāpíng, búduàn yǒu xīnliào bàochū, yì chǎng jùtóu hùsī de dàxì, chīguā qúnzhòng yě kàn de búyìlèhū.",
    "vn": "Cuộc khẩu chiến giữa Tim Cook và Qualcomm liên tục phủ sóng mạng, chuyện mới cứ lần lượt bị khui ra; màn kịch lớn các ông lớn cấu xé nhau, đám đông hóng chuyện xem say sưa không biết chán."
   },
   {
    "zh": "高考成绩一公布，我的朋友圈就被各种喜报刷屏了。",
    "py": "Gāokǎo chéngjì yì gōngbù, wǒ de péngyouquān jiù bèi gèzhǒng xǐbào shuāpíng le.",
    "vn": "Điểm thi đại học vừa công bố, vòng bạn bè của tôi đã bị đủ loại tin vui phủ kín."
   },
   {
    "zh": "这段小猫救主人的视频一夜之间刷屏，播放量超过了一千万。",
    "py": "Zhè duàn xiǎomāo jiù zhǔrén de shìpín yí yè zhījiān shuāpíng, bōfàngliàng chāoguò le yì qiānwàn.",
    "vn": "Đoạn video chú mèo cứu chủ chỉ sau một đêm đã gây bão mạng, lượt xem vượt mười triệu."
   }
  ],
  "colloFull": [
   {
    "zh": "持续刷屏",
    "py": "chíxù shuāpíng",
    "vn": "liên tục phủ sóng mạng"
   },
   {
    "zh": "朋友圈被刷屏",
    "py": "péngyouquān bèi shuāpíng",
    "vn": "vòng bạn bè bị tràn ngập"
   },
   {
    "zh": "刷屏的视频",
    "py": "shuāpíng de shìpín",
    "vn": "video gây bão mạng"
   },
   {
    "zh": "一夜刷屏",
    "py": "yí yè shuāpíng",
    "vn": "chỉ một đêm phủ sóng mạng"
   },
   {
    "zh": "刷了屏",
    "py": "shuā le píng",
    "vn": "đã phủ kín màn hình"
   }
  ],
  "patterns": [
   {
    "s": "N + 被 + ……刷屏了",
    "m": "N bị … tràn ngập"
   },
   {
    "s": "……持续刷屏",
    "m": "… liên tục phủ sóng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Vòng bạn bè bị ảnh tuyết rơi phủ kín, thì ra miền Nam năm nay hiếm hoi có tuyết.",
    "answer": "朋友圈被下雪的照片刷屏了，原来南方今年难得下了雪。",
    "answerPy": "Péngyouquān bèi xià xuě de zhàopiàn shuāpíng le, yuánlái nánfāng jīnnián nándé xià le xuě.",
    "note": "Ôn 原来 + 难得 (HSK 5–6).",
    "pair": "刷屏"
   },
   {
    "promptLang": "vi",
    "prompt": "Một đoạn video bình thường như vậy mà lại gây bão mạng, khiến người ta khó hiểu.",
    "answer": "这么普通的一段视频居然刷屏了，令人不解。",
    "answerPy": "Zhème pǔtōng de yí duàn shìpín jūrán shuāpíng le, lìng rén bùjiě.",
    "note": "Ôn 令……不解 (顶石 Bài 22).",
    "pair": "令人不解"
   }
  ]
 },
 {
  "n": 4,
  "zh": "互撕",
  "py": "hùsī",
  "pos": "Động từ",
  "vn": "cấu xé nhau, đấu đá công kích nhau (khẩu ngữ mạng)",
  "hv": "hỗ tê",
  "em": "🤼",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 网络用语，指互相攻击、揭短的行为 — từ mạng: tấn công nhau, bới móc khuyết điểm của nhau. 撕 = xé (撕纸); 互撕 = “xé nhau” → hình ảnh hai bên lao vào cào cấu. Trong bài: 一场巨头互撕的大戏 — màn kịch lớn các ông lớn đấu đá nhau.",
   "Tiếng Việt mạng có cách nói rất gần: “xé nhau”, “cấu xé”, “bóc phốt nhau”. Thường làm định ngữ (互撕的大戏) hoặc vị ngữ (两家公司在网上互撕). Khẩu ngữ, mang chút giễu cợt; viết trang trọng thì dùng 相互攻击, 公开指责."
  ],
  "usage": "Hay gặp: 巨头互撕, 公开互撕, 在网上互撕, 互撕大战. (từ mở rộng *)",
  "collo": [
   "巨头互撕",
   "公开互撕",
   "在网上互撕",
   "互撕大戏"
  ],
  "ex_zh": "一场巨头互撕的大戏，吃瓜群众也看得不亦乐乎。",
  "ex_py": "Yì chǎng jùtóu hùsī de dàxì, chīguā qúnzhòng yě kàn de búyìlèhū.",
  "ex_vn": "Một màn kịch lớn các ông lớn cấu xé nhau, đám đông hóng chuyện cũng xem say sưa không biết chán.",
  "exList": [
   {
    "zh": "一场巨头互撕的大戏，吃瓜群众也看得不亦乐乎。",
    "py": "Yì chǎng jùtóu hùsī de dàxì, chīguā qúnzhòng yě kàn de búyìlèhū.",
    "vn": "Một màn kịch lớn các ông lớn cấu xé nhau, đám đông hóng chuyện cũng xem say sưa không biết chán."
   },
   {
    "zh": "两位前合伙人在网上公开互撕，把公司的老底全都抖了出来。",
    "py": "Liǎng wèi qián héhuǒrén zài wǎngshang gōngkāi hùsī, bǎ gōngsī de lǎodǐ quándōu dǒu le chūlai.",
    "vn": "Hai người từng là đối tác công khai bóc phốt nhau trên mạng, khui hết cả chuyện nội bộ công ty ra."
   },
   {
    "zh": "粉丝们为了维护各自的偶像而互撕，实在没有必要。",
    "py": "Fěnsī men wèile wéihù gèzì de ǒuxiàng ér hùsī, shízai méiyǒu bìyào.",
    "vn": "Người hâm mộ cấu xé nhau để bênh thần tượng của mình, thật chẳng cần thiết."
   }
  ],
  "colloFull": [
   {
    "zh": "巨头互撕",
    "py": "jùtóu hùsī",
    "vn": "các ông lớn cấu xé nhau"
   },
   {
    "zh": "公开互撕",
    "py": "gōngkāi hùsī",
    "vn": "công khai đấu đá"
   },
   {
    "zh": "在网上互撕",
    "py": "zài wǎngshang hùsī",
    "vn": "xé nhau trên mạng"
   },
   {
    "zh": "互撕大戏",
    "py": "hùsī dàxì",
    "vn": "màn kịch cấu xé"
   },
   {
    "zh": "互撕大战",
    "py": "hùsī dàzhàn",
    "vn": "đại chiến bóc phốt"
   }
  ],
  "patterns": [
   {
    "s": "A和B（在网上）互撕",
    "m": "A và B cấu xé nhau"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hai thương hiệu cấu xé nhau, nói trắng ra chỉ là để tạo độ hot mà thôi.",
    "answer": "两个品牌互撕，说白了不过是为了制造热度而已。",
    "answerPy": "Liǎng ge pǐnpái hùsī, shuōbái le búguò shì wèile zhìzào rèdù éryǐ.",
    "note": "Ôn 说白了 (顶石 Bài 6) + 不过……而已 (Bài 16).",
    "pair": "说白了"
   },
   {
    "promptLang": "vi",
    "prompt": "Hai công ty cứ đấu đá nhau, cuối cùng người chịu thiệt vẫn là người tiêu dùng.",
    "answer": "两家公司互撕来互撕去，最后吃亏的终究还是消费者。",
    "answerPy": "Liǎng jiā gōngsī hùsī lái hùsī qù, zuìhòu chīkuī de zhōngjiū háishi xiāofèizhě.",
    "note": "Ôn 终究 (顶石 Bài 8); V来V去 nói việc lặp đi lặp lại.",
    "pair": "终究"
   }
  ]
 },
 {
  "n": 5,
  "zh": "贴切",
  "py": "tiēqiè",
  "pos": "Tính từ",
  "vn": "(dùng từ) sát, đúng, xác đáng",
  "hv": "thiếp thiết",
  "em": "🎯",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: （措辞）恰当，确切 — (cách dùng từ) thoả đáng, chính xác; ví dụ sách: 比喻要用得贴切. 贴 = dán sát; 切 (qiè) = khớp, đúng (切合, 确切). Chỉ nói về LỜI LẼ, cách diễn đạt: từ ngữ, ví von, nhan đề… sát với thực tế, “trúng” ý.",
   "Tiếng Việt: “sát nghĩa, đắt, xác đáng, đúng”. Lưu ý đọc qiè (thanh 4), không phải qiē (切菜). Không dùng cho người hay hành động: không nói ×他的做法很贴切 (dùng 恰当). Hay đứng sau 更 trong câu so sánh: 与其说A，不如说B更贴切 — đúng như bài khoá (điểm 1). Từ điển sách (词语搭配): 用词贴切, 表达贴切, 形容贴切, 描述贴切."
  ],
  "usage": "Hay gặp: 用词贴切, 表达贴切, 形容得很贴切, 比喻贴切, ……更贴切.",
  "collo": [
   "用词贴切",
   "表达贴切",
   "形容贴切",
   "描述贴切"
  ],
  "ex_zh": "网友对这件事的心态，与其说“幸灾乐祸”，不如说“鹬蚌相争，渔翁得利”更贴切。",
  "ex_py": "Wǎngyǒu duì zhè jiàn shì de xīntài, yǔqí shuō “xìngzāi-lèhuò”, bùrú shuō “yùbàng-xiāngzhēng, yúwēng-délì” gèng tiēqiè.",
  "ex_vn": "Tâm lý cư dân mạng về chuyện này, nói là “hả hê trên nỗi đau người khác” thì chưa bằng nói “trai cò đánh nhau, ngư ông đắc lợi” mới đúng hơn.",
  "exList": [
   {
    "zh": "网友对这件事的心态，与其说“幸灾乐祸”，不如说“鹬蚌相争，渔翁得利”更贴切。",
    "py": "Wǎngyǒu duì zhè jiàn shì de xīntài, yǔqí shuō “xìngzāi-lèhuò”, bùrú shuō “yùbàng-xiāngzhēng, yúwēng-délì” gèng tiēqiè.",
    "vn": "Tâm lý cư dân mạng về chuyện này, nói là “hả hê trên nỗi đau người khác” thì chưa bằng nói “trai cò đánh nhau, ngư ông đắc lợi” mới đúng hơn."
   },
   {
    "zh": "他的文章用词贴切，能准确地表达自己的观点。",
    "py": "Tā de wénzhāng yòngcí tiēqiè, néng zhǔnquè de biǎodá zìjǐ de guāndiǎn.",
    "vn": "Bài viết của anh ấy dùng từ xác đáng, diễn đạt chính xác quan điểm của mình."
   },
   {
    "zh": "这个比喻很贴切，同学们一听就明白了。",
    "py": "Zhège bǐyù hěn tiēqiè, tóngxuémen yì tīng jiù míngbai le.",
    "vn": "Phép ví von này rất đắt, các bạn nghe một lần là hiểu ngay."
   }
  ],
  "colloFull": [
   {
    "zh": "用词贴切",
    "py": "yòngcí tiēqiè",
    "vn": "dùng từ đắt"
   },
   {
    "zh": "表达贴切",
    "py": "biǎodá tiēqiè",
    "vn": "diễn đạt xác đáng"
   },
   {
    "zh": "形容贴切",
    "py": "xíngróng tiēqiè",
    "vn": "miêu tả sát"
   },
   {
    "zh": "描述贴切",
    "py": "miáoshù tiēqiè",
    "vn": "mô tả đúng"
   },
   {
    "zh": "比喻很贴切",
    "py": "bǐyù hěn tiēqiè",
    "vn": "ví von rất đắt"
   }
  ],
  "patterns": [
   {
    "s": "用词 / 比喻 / 形容 + 贴切",
    "m": "dùng từ / ví von / miêu tả sát"
   },
   {
    "s": "与其说A，不如说B更贴切",
    "m": "nói A chi bằng nói B thì đúng hơn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Dùng “kẻ khổng lồ” để gọi công ty này, không thể không nói là rất đắt.",
    "answer": "用“巨擘”来称呼这家公司，不能不说是十分贴切的。",
    "answerPy": "Yòng “jùbò” lái chēnghu zhè jiā gōngsī, bù néng bù shuō shì shífēn tiēqiè de.",
    "note": "Ôn cấu trúc phủ định kép 不能不 (HSK 6).",
    "pair": "贴切"
   },
   {
    "promptLang": "vi",
    "prompt": "Nhan đề này nhìn qua thì bình thường, thật ra lại rất sát với nội dung bài.",
    "answer": "这个标题乍一看很普通，其实跟文章内容非常贴切。",
    "answerPy": "Zhège biāotí zhà yí kàn hěn pǔtōng, qíshí gēn wénzhāng nèiróng fēicháng tiēqiè.",
    "note": "Ôn 乍一看 (顶石 Bài 15).",
    "pair": "乍一看"
   }
  ]
 },
 {
  "n": 6,
  "zh": "打压",
  "py": "dǎyā",
  "pos": "Động từ",
  "vn": "chèn ép, đàn áp, dằn mặt",
  "hv": "đả áp",
  "em": "🔨",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 打击压制 — đánh và đè nén; ví dụ sách: 在对方无情的打压下，他毫不动摇 (trước sự chèn ép không thương tiếc của đối phương, anh ấy không hề lay chuyển). Trong bài: 苹果打压一把高通 — Apple “dằn mặt” Qualcomm một phen; 一把 là lượng từ động tác, khẩu ngữ = “một phen, một vố”.",
   "Hán Việt “đả áp” không dùng; tiếng Việt: “chèn ép, đè bẹp, trấn áp, o ép”. Chủ thể thường là bên mạnh (nhà nước, công ty lớn, đối thủ); tân ngữ là đối thủ, giá cả, ý kiến: 打压竞争对手, 打压房价, 打压不同意见. Danh từ hoá: 在……的打压下. Mang sắc thái tiêu cực (dùng sức mạnh để chèn)."
  ],
  "usage": "Hay gặp: 打压对手, 打压房价, 遭到打压, 在……的打压下, 打压一把. (từ mở rộng *)",
  "collo": [
   "打压竞争对手",
   "遭到打压",
   "在……的打压下",
   "打压房价"
  ],
  "ex_zh": "有人希望高通啃苹果一口，也有人希望苹果打压一把高通。",
  "ex_py": "Yǒurén xīwàng Gāotōng kěn Píngguǒ yì kǒu, yě yǒurén xīwàng Píngguǒ dǎyā yì bǎ Gāotōng.",
  "ex_vn": "Có người mong Qualcomm cắn Apple một miếng, cũng có người mong Apple dằn mặt Qualcomm một phen.",
  "exList": [
   {
    "zh": "有人希望高通啃苹果一口，也有人希望苹果打压一把高通。",
    "py": "Yǒurén xīwàng Gāotōng kěn Píngguǒ yì kǒu, yě yǒurén xīwàng Píngguǒ dǎyā yì bǎ Gāotōng.",
    "vn": "Có người mong Qualcomm cắn Apple một miếng, cũng có người mong Apple dằn mặt Qualcomm một phen."
   },
   {
    "zh": "这家大公司用降价的办法打压新进入市场的小品牌。",
    "py": "Zhè jiā dà gōngsī yòng jiàngjià de bànfǎ dǎyā xīn jìnrù shìchǎng de xiǎo pǐnpái.",
    "vn": "Công ty lớn này dùng cách hạ giá để chèn ép các thương hiệu nhỏ mới vào thị trường."
   },
   {
    "zh": "在竞争对手的打压下，他们的市场份额反而越来越大。",
    "py": "Zài jìngzhēng duìshǒu de dǎyā xià, tāmen de shìchǎng fèn'é fǎn'ér yuèláiyuè dà.",
    "vn": "Dưới sự chèn ép của đối thủ, thị phần của họ ngược lại càng ngày càng lớn."
   }
  ],
  "colloFull": [
   {
    "zh": "打压竞争对手",
    "py": "dǎyā jìngzhēng duìshǒu",
    "vn": "chèn ép đối thủ"
   },
   {
    "zh": "遭到打压",
    "py": "zāodào dǎyā",
    "vn": "bị chèn ép"
   },
   {
    "zh": "在……的打压下",
    "py": "zài…… de dǎyā xià",
    "vn": "dưới sự chèn ép của …"
   },
   {
    "zh": "打压房价",
    "py": "dǎyā fángjià",
    "vn": "kìm giá nhà"
   },
   {
    "zh": "打压一把",
    "py": "dǎyā yì bǎ",
    "vn": "dằn mặt một phen"
   }
  ],
  "patterns": [
   {
    "s": "打压 + 对手 / 价格 / 意见",
    "m": "chèn ép …"
   },
   {
    "s": "在……的打压下",
    "m": "dưới sự chèn ép của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bên mạnh chèn ép bên yếu như vậy, nói thẳng ra là bắt nạt người ta.",
    "answer": "强者这样打压弱者，说白了就是欺负人。",
    "answerPy": "Qiángzhě zhèyàng dǎyā ruòzhě, shuōbái le jiùshì qīfu rén.",
    "note": "Ôn 说白了 (顶石 Bài 6).",
    "pair": "打压"
   },
   {
    "promptLang": "vi",
    "prompt": "Dù bị chèn ép thế nào, công ty nhỏ ấy cũng không bỏ cuộc.",
    "answer": "无论遭到怎样的打压，那家小公司都没有放弃。",
    "answerPy": "Wúlùn zāodào zěnyàng de dǎyā, nà jiā xiǎo gōngsī dōu méiyǒu fàngqì.",
    "note": "Ôn 无论如何……都 (顶石 Bài 1).",
    "pair": "无论……都"
   }
  ]
 },
 {
  "n": 7,
  "zh": "微妙",
  "py": "wēimiào",
  "pos": "Tính từ",
  "vn": "tế nhị, vi diệu, khó nắm bắt",
  "hv": "vi diệu",
  "em": "🎭",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 深奥玄妙，难以捉摸 — sâu xa huyền diệu, khó nắm bắt. Dùng cho TÂM LÝ, QUAN HỆ, TÌNH CẢM, THÁI ĐỘ có nhiều lớp, khó nói rõ, thay đổi tinh vi. Trong bài: 与苹果打官司的心态很微妙 — vừa kiện Apple vừa không muốn đổ vỡ hợp tác chip.",
   "Hán Việt “vi diệu” — nhưng tiếng Việt “vi diệu” thường là khen điều kỳ diệu, linh thiêng; còn 微妙 hay nói quan hệ “tế nhị, nhạy cảm, khó xử”. Dịch tuỳ văn cảnh: 关系微妙 = quan hệ tế nhị; 微妙的变化 = thay đổi tinh tế. Từ điển sách (词语搭配): 微妙心理, 关系微妙, 感情微妙, 情绪微妙. Phân biệt với 巧妙 (khéo léo – nói cách làm) và 细微 (nhỏ bé, li ti – nói chi tiết, sự khác biệt)."
  ],
  "usage": "Hay gặp: 微妙的心理, 关系微妙, 微妙的变化, 十分微妙, 变得微妙起来.",
  "collo": [
   "微妙心理",
   "关系微妙",
   "感情微妙",
   "情绪微妙"
  ],
  "ex_zh": "其实对高通来说，与苹果打官司的心态很微妙。",
  "ex_py": "Qíshí duì Gāotōng láishuō, yǔ Píngguǒ dǎguānsī de xīntài hěn wēimiào.",
  "ex_vn": "Thật ra với Qualcomm, tâm thế khi kiện tụng với Apple khá tế nhị.",
  "exList": [
   {
    "zh": "其实对高通来说，与苹果打官司的心态很微妙。",
    "py": "Qíshí duì Gāotōng láishuō, yǔ Píngguǒ dǎguānsī de xīntài hěn wēimiào.",
    "vn": "Thật ra với Qualcomm, tâm thế khi kiện tụng với Apple khá tế nhị."
   },
   {
    "zh": "心理治疗师擅长在理解对方微妙心理的基础上，加以因势利导。",
    "py": "Xīnlǐ zhìliáoshī shàncháng zài lǐjiě duìfāng wēimiào xīnlǐ de jīchǔ shàng, jiāyǐ yīnshì-lìdǎo.",
    "vn": "Nhà trị liệu tâm lý giỏi hiểu những tâm lý tinh tế của đối phương, rồi dựa vào đó mà khéo léo dẫn dắt."
   },
   {
    "zh": "作为第三方，官方在这件事情上的表态十分微妙。",
    "py": "Zuòwéi dì sān fāng, guānfāng zài zhè jiàn shìqing shàng de biǎotài shífēn wēimiào.",
    "vn": "Là bên thứ ba, thái độ chính thức của nhà chức trách trong chuyện này hết sức tế nhị."
   }
  ],
  "colloFull": [
   {
    "zh": "微妙心理",
    "py": "wēimiào xīnlǐ",
    "vn": "tâm lý tế nhị"
   },
   {
    "zh": "关系微妙",
    "py": "guānxi wēimiào",
    "vn": "quan hệ tế nhị"
   },
   {
    "zh": "感情微妙",
    "py": "gǎnqíng wēimiào",
    "vn": "tình cảm khó tả"
   },
   {
    "zh": "情绪微妙",
    "py": "qíngxù wēimiào",
    "vn": "cảm xúc phức tạp"
   },
   {
    "zh": "微妙的变化",
    "py": "wēimiào de biànhuà",
    "vn": "sự thay đổi tinh tế"
   }
  ],
  "patterns": [
   {
    "s": "关系 / 心理 / 情绪 + 微妙",
    "m": "quan hệ / tâm lý / cảm xúc tế nhị"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Từ sau khi hai người cùng tranh một vị trí, quan hệ của họ trở nên tế nhị hẳn lên.",
    "answer": "自从两个人争同一个职位以后，他们之间的关系就变得微妙起来。",
    "answerPy": "Zìcóng liǎng ge rén zhēng tóng yí ge zhíwèi yǐhòu, tāmen zhījiān de guānxi jiù biànde wēimiào qǐlai.",
    "note": "Cấu trúc 变得 + Adj + 起来 (HSK 5).",
    "pair": "微妙"
   },
   {
    "promptLang": "vi",
    "prompt": "Mối quan hệ giữa mẹ chồng và nàng dâu vốn đã tế nhị, huống hồ còn sống chung một nhà.",
    "answer": "婆媳关系本来就很微妙，何况还住在一起。",
    "answerPy": "Póxí guānxi běnlái jiù hěn wēimiào, hékuàng hái zhù zài yìqǐ.",
    "note": "Ôn 何况 (顶石 Bài 12).",
    "pair": "何况"
   }
  ]
 },
 {
  "n": 8,
  "zh": "初衷",
  "py": "chūzhōng",
  "pos": "Danh từ",
  "vn": "ý định ban đầu, tâm nguyện ban đầu",
  "hv": "sơ trung",
  "em": "🌱",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 最初的心愿 — tâm nguyện lúc đầu; ví dụ sách: 有负初衷 (phụ ý nguyện ban đầu), 不改初衷 (không đổi ý nguyện ban đầu). 初 = ban đầu; 衷 = tấm lòng (由衷, 苦衷). Trong bài: 高通的初衷可不是想把苹果告黄 — ý định ban đầu của Qualcomm đâu phải kiện cho Apple sập.",
   "Hán Việt “sơ trung” tiếng Việt không dùng; dịch “ý định ban đầu, mong muốn ban đầu, tâm nguyện ban đầu” (gần với “sơ tâm” — 初心). Lưu ý chữ 衷 (zhōng) dễ viết nhầm thành 哀/衰. Hay đi: 违背初衷, 不忘初衷, ……的初衷是……, 初衷是好的 (ý tốt ban đầu nhưng kết quả chưa chắc tốt)."
  ],
  "usage": "Hay gặp: 不改初衷, 有负初衷, 违背初衷, 初衷是好的, ……的初衷是…….",
  "collo": [
   "不改初衷",
   "有负初衷",
   "违背初衷",
   "初衷是好的"
  ],
  "ex_zh": "但毋庸置疑，高通的初衷可不是想把苹果告黄。",
  "ex_py": "Dàn wúyōng-zhìyí, Gāotōng de chūzhōng kěbúshi xiǎng bǎ Píngguǒ gàohuáng.",
  "ex_vn": "Nhưng chẳng có gì phải nghi ngờ, ý định ban đầu của Qualcomm đâu phải là kiện cho Apple sập tiệm.",
  "exList": [
   {
    "zh": "但毋庸置疑，高通的初衷可不是想把苹果告黄。",
    "py": "Dàn wúyōng-zhìyí, Gāotōng de chūzhōng kěbúshi xiǎng bǎ Píngguǒ gàohuáng.",
    "vn": "Nhưng chẳng có gì phải nghi ngờ, ý định ban đầu của Qualcomm đâu phải là kiện cho Apple sập tiệm."
   },
   {
    "zh": "这项政策的初衷是好的，可执行起来却走了样。",
    "py": "Zhè xiàng zhèngcè de chūzhōng shì hǎo de, kě zhíxíng qǐlai què zǒu le yàng.",
    "vn": "Ý định ban đầu của chính sách này là tốt, nhưng khi thực hiện lại bị méo mó."
   },
   {
    "zh": "十年过去了，她依然不改初衷，坚持在山区教书。",
    "py": "Shí nián guòqu le, tā yīrán bù gǎi chūzhōng, jiānchí zài shānqū jiāoshū.",
    "vn": "Mười năm trôi qua, cô ấy vẫn giữ nguyên tâm nguyện ban đầu, kiên trì dạy học ở vùng núi."
   }
  ],
  "colloFull": [
   {
    "zh": "不改初衷",
    "py": "bù gǎi chūzhōng",
    "vn": "không đổi ý nguyện ban đầu"
   },
   {
    "zh": "有负初衷",
    "py": "yǒu fù chūzhōng",
    "vn": "phụ ý định ban đầu"
   },
   {
    "zh": "违背初衷",
    "py": "wéibèi chūzhōng",
    "vn": "đi ngược ý định ban đầu"
   },
   {
    "zh": "初衷是好的",
    "py": "chūzhōng shì hǎo de",
    "vn": "ý định ban đầu là tốt"
   },
   {
    "zh": "回到初衷",
    "py": "huídào chūzhōng",
    "vn": "trở về ý định ban đầu"
   }
  ],
  "patterns": [
   {
    "s": "……的初衷是 + V／N",
    "m": "ý định ban đầu của … là …"
   },
   {
    "s": "不改 / 违背 / 有负 + 初衷",
    "m": "không đổi / đi ngược / phụ ý định ban đầu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ý định ban đầu của việc lập quỹ này là giúp trẻ em nghèo, chứ không phải để kiếm tiền.",
    "answer": "设立这个基金的初衷是帮助贫困儿童，并非为了赚钱。",
    "answerPy": "Shèlì zhège jījīn de chūzhōng shì bāngzhù pínkùn értóng, bìngfēi wèile zhuànqián.",
    "note": "Ôn 并非 (顶石 Bài 1, Bài 8).",
    "pair": "并非"
   },
   {
    "promptLang": "vi",
    "prompt": "Làm sản phẩm mà quên mất ý định ban đầu, thì dù kiếm được nhiều tiền đến đâu cũng uổng công.",
    "answer": "做产品要是忘了初衷，赚再多的钱也是白白辛苦。",
    "answerPy": "Zuò chǎnpǐn yàoshi wàng le chūzhōng, zhuàn zài duō de qián yě shì báibái xīnkǔ.",
    "note": "Ôn 白白 (顶石 Bài 6).",
    "pair": "白白"
   }
  ]
 },
 {
  "n": 9,
  "zh": "发难",
  "py": "fānàn",
  "pos": "Động từ",
  "vn": "chất vấn, làm khó, bắt bẻ; khơi mào tấn công",
  "hv": "phát nạn",
  "em": "❓",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 问难；发起质问 — vặn hỏi chỗ khó; mở màn chất vấn; ví dụ sách: 这篇论文争议颇大，发表会上频频遭人发难 (luận văn này gây tranh cãi lớn, ở buổi công bố liên tục bị người ta vặn vẹo). Trong bài: 尽管发难苹果，让其左右为难 — tuy làm khó Apple, khiến Apple tiến thoái lưỡng nan.",
   "Chú ý đọc 难 là nàn (thanh 4, nghĩa “vặn hỏi, gây khó”), KHÔNG đọc nán. Hán Việt “phát nạn” không dùng; dịch “làm khó, chất vấn, bắt bẻ, gây sự”. Cách dùng: 发难 + đối tượng (bài khoá: 发难苹果), 对……发难, 遭人发难. Văn viết, sắc thái gay gắt."
  ],
  "usage": "Hay gặp: 向／对……发难, 遭人发难, 频频发难, 突然发难. (từ mở rộng *)",
  "collo": [
   "对……发难",
   "遭人发难",
   "频频发难",
   "突然发难"
  ],
  "ex_zh": "尽管发难苹果，让其左右为难，但高通并不希望在专利许可领域的争端影响双方芯片领域的正常合作。",
  "ex_py": "Jǐnguǎn fānàn Píngguǒ, ràng qí zuǒyòu-wéinán, dàn Gāotōng bìng bù xīwàng zài zhuānlì xǔkě lǐngyù de zhēngduān yǐngxiǎng shuāngfāng xīnpiàn lǐngyù de zhèngcháng hézuò.",
  "ex_vn": "Dù làm khó Apple, khiến Apple tiến thoái lưỡng nan, Qualcomm không hề mong tranh chấp về cấp phép bằng sáng chế ảnh hưởng đến hợp tác chip bình thường giữa hai bên.",
  "exList": [
   {
    "zh": "尽管发难苹果，让其左右为难，但高通并不希望在专利许可领域的争端影响双方芯片领域的正常合作。",
    "py": "Jǐnguǎn fānàn Píngguǒ, ràng qí zuǒyòu-wéinán, dàn Gāotōng bìng bù xīwàng zài zhuānlì xǔkě lǐngyù de zhēngduān yǐngxiǎng shuāngfāng xīnpiàn lǐngyù de zhèngcháng hézuò.",
    "vn": "Dù làm khó Apple, khiến Apple tiến thoái lưỡng nan, Qualcomm không hề mong tranh chấp về cấp phép bằng sáng chế ảnh hưởng đến hợp tác chip bình thường giữa hai bên."
   },
   {
    "zh": "会上，几位股东突然对总经理发难，要求他解释亏损的原因。",
    "py": "Huì shàng, jǐ wèi gǔdōng tūrán duì zǒngjīnglǐ fānàn, yāoqiú tā jiěshì kuīsǔn de yuányīn.",
    "vn": "Trong cuộc họp, mấy cổ đông bất ngờ chất vấn tổng giám đốc, yêu cầu ông giải thích nguyên nhân thua lỗ."
   },
   {
    "zh": "他的新观点刚一提出，就频频遭到同行的发难。",
    "py": "Tā de xīn guāndiǎn gāng yì tíchū, jiù pínpín zāodào tóngháng de fānàn.",
    "vn": "Quan điểm mới của anh ấy vừa đưa ra đã liên tục bị đồng nghiệp trong ngành bắt bẻ."
   }
  ],
  "colloFull": [
   {
    "zh": "对……发难",
    "py": "duì…… fānàn",
    "vn": "làm khó …"
   },
   {
    "zh": "遭人发难",
    "py": "zāo rén fānàn",
    "vn": "bị người ta chất vấn"
   },
   {
    "zh": "频频发难",
    "py": "pínpín fānàn",
    "vn": "liên tục bắt bẻ"
   },
   {
    "zh": "突然发难",
    "py": "tūrán fānàn",
    "vn": "bất ngờ gây khó"
   },
   {
    "zh": "当众发难",
    "py": "dāngzhòng fānàn",
    "vn": "chất vấn trước mặt mọi người"
   }
  ],
  "patterns": [
   {
    "s": "对 / 向 + N + 发难",
    "m": "làm khó / chất vấn N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Anh ta liên tục làm khó tôi trong cuộc họp, rốt cuộc là có ý gì?",
    "answer": "他在会上频频对我发难，到底是什么意思？",
    "answerPy": "Tā zài huì shàng pínpín duì wǒ fānàn, dàodǐ shì shénme yìsi?",
    "note": "Ôn 频频 (顶石 Bài 14).",
    "pair": "频频"
   },
   {
    "promptLang": "vi",
    "prompt": "Đối thủ đột nhiên gây khó, khiến chúng tôi trở tay không kịp.",
    "answer": "对手突然发难，让我们措手不及。",
    "answerPy": "Duìshǒu tūrán fānàn, ràng wǒmen cuòshǒu-bùjí.",
    "note": "Ôn 措手不及 (顶石 Bài 22).",
    "pair": "措手不及"
   }
  ]
 },
 {
  "n": 10,
  "zh": "争端",
  "py": "zhēngduān",
  "pos": "Danh từ",
  "vn": "tranh chấp, xung đột",
  "hv": "tranh đoan",
  "em": "⚖️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 引起争执的事由 — sự việc, nguyên do gây ra tranh chấp; ví dụ sách: 我们应当用和平方法解决国际争端. 端 = đầu mối (事端, 开端). Thường là tranh chấp GIỮA CÁC BÊN (nước, công ty, tổ chức) về lợi ích, lãnh thổ, thương mại; tính chất nghiêm trọng, cần “giải quyết”.",
   "Hán Việt “tranh đoan” không dùng; dịch “tranh chấp, xung đột”. Từ điển sách (词语搭配): 产生争端, 解决争端, 消除争端, 国际争端; thêm 贸易争端, 领土争端, 专利争端. Phân biệt: 争议 = ý kiến bất đồng, còn bàn cãi (有争议的问题 — vấn đề gây tranh cãi), nhẹ hơn và nghiêng về quan điểm; 争端 nghiêng về MÂU THUẪN LỢI ÍCH thực tế giữa các bên. Xem bài phân biệt 争端 — 争议."
  ],
  "usage": "Hay gặp: 产生争端, 解决争端, 消除争端, 国际争端, 贸易争端.",
  "collo": [
   "产生争端",
   "解决争端",
   "消除争端",
   "国际争端"
  ],
  "ex_zh": "但高通并不希望在专利许可领域的争端影响双方芯片领域的正常合作。",
  "ex_py": "Dàn Gāotōng bìng bù xīwàng zài zhuānlì xǔkě lǐngyù de zhēngduān yǐngxiǎng shuāngfāng xīnpiàn lǐngyù de zhèngcháng hézuò.",
  "ex_vn": "Nhưng Qualcomm hoàn toàn không mong tranh chấp trong lĩnh vực cấp phép bằng sáng chế ảnh hưởng đến hợp tác bình thường giữa hai bên trong lĩnh vực chip.",
  "exList": [
   {
    "zh": "但高通并不希望在专利许可领域的争端影响双方芯片领域的正常合作。",
    "py": "Dàn Gāotōng bìng bù xīwàng zài zhuānlì xǔkě lǐngyù de zhēngduān yǐngxiǎng shuāngfāng xīnpiàn lǐngyù de zhèngcháng hézuò.",
    "vn": "Nhưng Qualcomm hoàn toàn không mong tranh chấp trong lĩnh vực cấp phép bằng sáng chế ảnh hưởng đến hợp tác bình thường giữa hai bên trong lĩnh vực chip."
   },
   {
    "zh": "在国际贸易中，双方因利益关系产生争端是难以避免的。",
    "py": "Zài guójì màoyì zhōng, shuāngfāng yīn lìyì guānxi chǎnshēng zhēngduān shì nányǐ bìmiǎn de.",
    "vn": "Trong thương mại quốc tế, việc hai bên nảy sinh tranh chấp vì quan hệ lợi ích là khó tránh khỏi."
   },
   {
    "zh": "通过和平的手段解决国际争端是最理想的方式。",
    "py": "Tōngguò hépíng de shǒuduàn jiějué guójì zhēngduān shì zuì lǐxiǎng de fāngshì.",
    "vn": "Giải quyết tranh chấp quốc tế bằng biện pháp hoà bình là cách lý tưởng nhất."
   }
  ],
  "colloFull": [
   {
    "zh": "产生争端",
    "py": "chǎnshēng zhēngduān",
    "vn": "nảy sinh tranh chấp"
   },
   {
    "zh": "解决争端",
    "py": "jiějué zhēngduān",
    "vn": "giải quyết tranh chấp"
   },
   {
    "zh": "消除争端",
    "py": "xiāochú zhēngduān",
    "vn": "xoá bỏ xung đột"
   },
   {
    "zh": "国际争端",
    "py": "guójì zhēngduān",
    "vn": "tranh chấp quốc tế"
   },
   {
    "zh": "贸易争端",
    "py": "màoyì zhēngduān",
    "vn": "tranh chấp thương mại"
   }
  ],
  "patterns": [
   {
    "s": "产生 / 解决 / 消除 + 争端",
    "m": "nảy sinh / giải quyết / xoá bỏ tranh chấp"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Vì một con đường mà hai làng đã tranh chấp mấy chục năm, đến nay vẫn chưa giải quyết.",
    "answer": "为了一条路，两个村子的争端持续了几十年，至今尚未解决。",
    "answerPy": "Wèile yì tiáo lù, liǎng ge cūnzi de zhēngduān chíxù le jǐshí nián, zhìjīn shàngwèi jiějué.",
    "note": "尚未 = vẫn chưa (văn viết) — cùng họ với 尚属 (顶石 Bài 19).",
    "pair": "尚未"
   },
   {
    "promptLang": "vi",
    "prompt": "Một khi tranh chấp nảy sinh, chi bằng ngồi xuống thương lượng, chứ đừng vội kiện ra toà.",
    "answer": "一旦产生争端，与其急着打官司，不如先坐下来协商。",
    "answerPy": "Yídàn chǎnshēng zhēngduān, yǔqí jízhe dǎguānsī, bùrú xiān zuò xiàlai xiéshāng.",
    "note": "Áp dụng 与其……不如…… (điểm 1 bài này).",
    "pair": "与其……不如"
   }
  ]
 },
 {
  "n": 11,
  "zh": "芯片",
  "py": "xīnpiàn",
  "pos": "Danh từ",
  "vn": "chip (vi mạch)",
  "hv": "tâm phiến",
  "em": "💾",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 包含有许多条门电路的集成电路 — mạch tích hợp chứa rất nhiều mạch cổng logic. 芯 = lõi (灯芯), 片 = miếng mỏng → “miếng lõi”, tức con chip. Trong bài: Qualcomm bán chip và cấp phép bằng sáng chế cho các hãng điện thoại.",
   "Tiếng Việt dùng thẳng từ mượn “chip”. Lượng từ: 一块 / 一颗 / 一枚芯片. Hay gặp: 手机芯片, 芯片产业, 芯片销售, 芯片制造, 研发芯片. Đừng đọc nhầm 芯 thành xìn (chỉ đọc xìn trong 芯子 — cái lõi, cái ngòi); 芯片 đọc xīnpiàn."
  ],
  "usage": "Hay gặp: 手机芯片, 芯片产业, 芯片销售, 研发芯片, 一颗芯片.",
  "collo": [
   "手机芯片",
   "芯片产业",
   "芯片销售",
   "研发芯片"
  ],
  "ex_zh": "向厂商有偿提供芯片和组合专利的一站式服务。",
  "ex_py": "Xiàng chǎngshāng yǒucháng tígōng xīnpiàn hé zǔhé zhuānlì de yízhànshì fúwù.",
  "ex_vn": "Cung cấp có thu phí cho các nhà sản xuất dịch vụ trọn gói gồm chip và gói bằng sáng chế.",
  "exList": [
   {
    "zh": "向厂商有偿提供芯片和组合专利的一站式服务。",
    "py": "Xiàng chǎngshāng yǒucháng tígōng xīnpiàn hé zǔhé zhuānlì de yízhànshì fúwù.",
    "vn": "Cung cấp có thu phí cho các nhà sản xuất dịch vụ trọn gói gồm chip và gói bằng sáng chế."
   },
   {
    "zh": "一颗小小的芯片上，集成了上百亿个晶体管。",
    "py": "Yì kē xiǎoxiǎo de xīnpiàn shàng, jíchéng le shàng bǎi yì ge jīngtǐguǎn.",
    "vn": "Trên một con chip nhỏ xíu tích hợp hàng chục tỷ bóng bán dẫn."
   },
   {
    "zh": "由于芯片短缺，不少汽车工厂不得不暂时停产。",
    "py": "Yóuyú xīnpiàn duǎnquē, bùshǎo qìchē gōngchǎng bùdébù zànshí tíngchǎn.",
    "vn": "Do thiếu hụt chip, không ít nhà máy ô tô buộc phải tạm ngừng sản xuất."
   }
  ],
  "colloFull": [
   {
    "zh": "手机芯片",
    "py": "shǒujī xīnpiàn",
    "vn": "chip điện thoại"
   },
   {
    "zh": "芯片产业",
    "py": "xīnpiàn chǎnyè",
    "vn": "ngành chip"
   },
   {
    "zh": "芯片销售",
    "py": "xīnpiàn xiāoshòu",
    "vn": "bán chip"
   },
   {
    "zh": "研发芯片",
    "py": "yánfā xīnpiàn",
    "vn": "nghiên cứu phát triển chip"
   },
   {
    "zh": "芯片短缺",
    "py": "xīnpiàn duǎnquē",
    "vn": "thiếu hụt chip"
   }
  ],
  "patterns": [
   {
    "s": "一颗 / 一块 + 芯片",
    "m": "một con chip"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chip tuy nhỏ, nhưng giữ vai trò cực kỳ quan trọng trong điện thoại.",
    "answer": "芯片虽小，却在手机中扮演着举足轻重的角色。",
    "answerPy": "Xīnpiàn suī xiǎo, què zài shǒujī zhōng bànyǎn zhe jǔzú-qīngzhòng de juésè.",
    "note": "Ôn 扮演……的角色 + 举足轻重 (顶石 Bài 9).",
    "pair": "扮演……的角色"
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn tự làm ra chip của mình, nói thì dễ, làm mới khó!",
    "answer": "想自己造出芯片，谈何容易！",
    "answerPy": "Xiǎng zìjǐ zào chū xīnpiàn, tánhé róngyì!",
    "note": "Ôn 谈何容易 (顶石 Bài 9).",
    "pair": "谈何容易"
   }
  ]
 },
 {
  "n": 12,
  "zh": "无线",
  "py": "wúxiàn",
  "pos": "Danh từ",
  "vn": "không dây; vô tuyến",
  "hv": "vô tuyến",
  "em": "📶",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: wireless，一般指的是无线电或无线电波 — không dây, thường chỉ sóng vô tuyến điện. Trong bài: 无线通信行业 (ngành truyền thông không dây), 无线标准必要专利 (bằng sáng chế thiết yếu theo tiêu chuẩn không dây). Sách xếp là danh từ, nhưng thường đứng trước danh từ khác làm định ngữ: 无线网络, 无线耳机.",
   "Hán Việt “vô tuyến” — tiếng Việt có “vô tuyến điện, truyền hình vô tuyến”, nhưng đời thường nói “không dây”: 无线网 = wifi / mạng không dây, 无线鼠标 = chuột không dây. Trái nghĩa: 有线 (có dây). Đừng nhầm với 无限 (wúxiàn — vô hạn): đồng âm khác chữ!"
  ],
  "usage": "Hay gặp: 无线通信, 无线网络, 无线耳机, 无线充电, 无线电.",
  "collo": [
   "无线通信",
   "无线网络",
   "无线耳机",
   "无线充电"
  ],
  "ex_zh": "手握大量高价值专利的无线通信行业巨擘——高通公司近年来没少因专利问题打官司。",
  "ex_py": "Shǒuwò dàliàng gāo jiàzhí zhuānlì de wúxiàn tōngxìn hángyè jùbò — Gāotōng gōngsī jìnnián lái méi shǎo yīn zhuānlì wèntí dǎguānsī.",
  "ex_vn": "Gã khổng lồ ngành truyền thông không dây nắm trong tay vô số bằng sáng chế giá trị cao — Qualcomm — mấy năm gần đây đã không ít lần ra toà vì chuyện bằng sáng chế.",
  "exList": [
   {
    "zh": "手握大量高价值专利的无线通信行业巨擘——高通公司近年来没少因专利问题打官司。",
    "py": "Shǒuwò dàliàng gāo jiàzhí zhuānlì de wúxiàn tōngxìn hángyè jùbò — Gāotōng gōngsī jìnnián lái méi shǎo yīn zhuānlì wèntí dǎguānsī.",
    "vn": "Gã khổng lồ ngành truyền thông không dây nắm trong tay vô số bằng sáng chế giá trị cao — Qualcomm — mấy năm gần đây đã không ít lần ra toà vì chuyện bằng sáng chế."
   },
   {
    "zh": "这家咖啡馆提供免费的无线网络，很多学生来这儿写作业。",
    "py": "Zhè jiā kāfēiguǎn tígōng miǎnfèi de wúxiàn wǎngluò, hěn duō xuésheng lái zhèr xiě zuòyè.",
    "vn": "Quán cà phê này có mạng không dây miễn phí, nhiều sinh viên đến đây làm bài tập."
   },
   {
    "zh": "无线充电虽然方便，但是充电速度还比不上有线充电。",
    "py": "Wúxiàn chōngdiàn suīrán fāngbiàn, dànshì chōngdiàn sùdù hái bǐ bu shàng yǒuxiàn chōngdiàn.",
    "vn": "Sạc không dây tuy tiện, nhưng tốc độ sạc vẫn chưa bằng sạc có dây."
   }
  ],
  "colloFull": [
   {
    "zh": "无线通信",
    "py": "wúxiàn tōngxìn",
    "vn": "truyền thông không dây"
   },
   {
    "zh": "无线网络",
    "py": "wúxiàn wǎngluò",
    "vn": "mạng không dây"
   },
   {
    "zh": "无线耳机",
    "py": "wúxiàn ěrjī",
    "vn": "tai nghe không dây"
   },
   {
    "zh": "无线充电",
    "py": "wúxiàn chōngdiàn",
    "vn": "sạc không dây"
   },
   {
    "zh": "无线电波",
    "py": "wúxiàndiànbō",
    "vn": "sóng vô tuyến"
   }
  ],
  "patterns": [
   {
    "s": "无线 + N（通信 / 网络 / 耳机）",
    "m": "N không dây"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bây giờ khách sạn không có mạng không dây thì đúng là chẳng còn khách nào.",
    "answer": "现在的酒店要是没有无线网络，恐怕连一个客人都留不住。",
    "answerPy": "Xiànzài de jiǔdiàn yàoshi méiyǒu wúxiàn wǎngluò, kǒngpà lián yí ge kèrén dōu liú bu zhù.",
    "note": "Ôn cấu trúc 连……都 (HSK 5).",
    "pair": "无线网络"
   },
   {
    "promptLang": "vi",
    "prompt": "Tai nghe không dây ngày càng phổ biến, tai nghe có dây xem chừng sắp thành đồ cổ rồi.",
    "answer": "无线耳机日趋普及，有线耳机看似快成古董了。",
    "answerPy": "Wúxiàn ěrjī rìqū pǔjí, yǒuxiàn ěrjī kànsì kuài chéng gǔdǒng le.",
    "note": "Ôn 日趋 + 看似 (顶石 Bài 12).",
    "pair": "日趋"
   }
  ]
 },
 {
  "n": 13,
  "zh": "巨擘",
  "py": "jùbò",
  "pos": "Danh từ",
  "vn": "người / tổ chức đứng đầu, “ông lớn”, cự phách",
  "hv": "cự phách",
  "em": "👍",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 大拇指，比喻在某一方面杰出的人或事物 — ngón tay cái; ví với người hay sự vật kiệt xuất trong một lĩnh vực; ví dụ sách: 金融巨擘, 文学巨擘. 擘 (bò) = ngón cái: giơ ngón cái là khen “số một”. Trong bài: 无线通信行业巨擘——高通公司.",
   "Hán Việt “cự phách” — tiếng Việt có dùng (một cây bút cự phách, tay cự phách) nên rất dễ nhớ! Chú ý đọc bò (thanh 4), chữ 擘 = 辟 + 手, đừng nhầm với 壁 (bì, bức tường — trong 半壁江山). Văn viết trang trọng; khẩu ngữ – báo mạng hay nói 巨头 (ông lớn) như trong 巨头互撕. Thường đi sau phạm vi: 行业巨擘, 科技巨擘, 金融巨擘."
  ],
  "usage": "Hay gặp: 行业巨擘, 金融巨擘, 文学巨擘, 科技巨擘. (từ mở rộng *)",
  "collo": [
   "行业巨擘",
   "金融巨擘",
   "文学巨擘",
   "科技巨擘"
  ],
  "ex_zh": "手握大量高价值专利的无线通信行业巨擘——高通公司近年来没少因专利问题打官司。",
  "ex_py": "Shǒuwò dàliàng gāo jiàzhí zhuānlì de wúxiàn tōngxìn hángyè jùbò — Gāotōng gōngsī jìnnián lái méi shǎo yīn zhuānlì wèntí dǎguānsī.",
  "ex_vn": "Gã khổng lồ ngành truyền thông không dây nắm vô số bằng sáng chế giá trị cao — Qualcomm — mấy năm gần đây không ít lần ra toà vì bằng sáng chế.",
  "exList": [
   {
    "zh": "手握大量高价值专利的无线通信行业巨擘——高通公司近年来没少因专利问题打官司。",
    "py": "Shǒuwò dàliàng gāo jiàzhí zhuānlì de wúxiàn tōngxìn hángyè jùbò — Gāotōng gōngsī jìnnián lái méi shǎo yīn zhuānlì wèntí dǎguānsī.",
    "vn": "Gã khổng lồ ngành truyền thông không dây nắm vô số bằng sáng chế giá trị cao — Qualcomm — mấy năm gần đây không ít lần ra toà vì bằng sáng chế."
   },
   {
    "zh": "鲁迅被公认为中国现代文学的巨擘。",
    "py": "Lǔ Xùn bèi gōngrèn wéi Zhōngguó xiàndài wénxué de jùbò.",
    "vn": "Lỗ Tấn được công nhận là bậc cự phách của văn học hiện đại Trung Quốc."
   },
   {
    "zh": "这家小作坊经过几十年的发展，终于成长为家电行业的巨擘。",
    "py": "Zhè jiā xiǎo zuōfang jīngguò jǐshí nián de fāzhǎn, zhōngyú chéngzhǎng wéi jiādiàn hángyè de jùbò.",
    "vn": "Xưởng nhỏ này qua mấy chục năm phát triển, cuối cùng đã thành ông lớn ngành đồ điện gia dụng."
   }
  ],
  "colloFull": [
   {
    "zh": "行业巨擘",
    "py": "hángyè jùbò",
    "vn": "ông lớn trong ngành"
   },
   {
    "zh": "金融巨擘",
    "py": "jīnróng jùbò",
    "vn": "cự phách tài chính"
   },
   {
    "zh": "文学巨擘",
    "py": "wénxué jùbò",
    "vn": "cây bút cự phách"
   },
   {
    "zh": "科技巨擘",
    "py": "kējì jùbò",
    "vn": "gã khổng lồ công nghệ"
   },
   {
    "zh": "一代巨擘",
    "py": "yí dài jùbò",
    "vn": "bậc cự phách một thời"
   }
  ],
  "patterns": [
   {
    "s": "phạm vi + 巨擘",
    "m": "ông lớn / cự phách của lĩnh vực …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Dù là ông lớn trong ngành, nếu không đổi mới cũng sẽ bị thị trường đào thải.",
    "answer": "纵然是行业巨擘，如果不创新，也会被市场淘汰。",
    "answerPy": "Zòngrán shì hángyè jùbò, rúguǒ bú chuàngxīn, yě huì bèi shìchǎng táotài.",
    "note": "Ôn 纵然……也…… (顶石 Bài 4).",
    "pair": "纵然……也"
   },
   {
    "promptLang": "vi",
    "prompt": "Ông ấy được coi là cự phách của giới tài chính, mỗi câu nói đều có thể làm thị trường chao đảo.",
    "answer": "他被视为金融界的巨擘，一句话就能让市场动荡。",
    "answerPy": "Tā bèi shìwéi jīnróngjiè de jùbò, yí jù huà jiù néng ràng shìchǎng dòngdàng.",
    "note": "Ôn 把……视为…… / 被视为 (顶石 Bài 7).",
    "pair": "被视为"
   }
  ]
 },
 {
  "n": 14,
  "zh": "究",
  "py": "jiū",
  "pos": "Phó từ",
  "vn": "truy cứu, tra xét đến cùng",
  "hv": "cứu",
  "em": "🔍",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 仔细推求，追查 — suy xét tỉ mỉ, truy tra; ví dụ sách: 讲究, 追究, 深究, 究其原因. Sách xếp là phó từ (副), nhưng trong các tổ hợp này 究 mang nghĩa động từ văn ngôn “truy xét”. Trong bài: 究其原因 = 仔细研究它的原因 (xem điểm ngữ pháp 2).",
   "Hán Việt “cứu” (nghiên cứu, cứu cánh). Hầu như không đứng một mình trong khẩu ngữ hiện đại, chủ yếu gặp trong từ ghép: 研究 (nghiên cứu), 追究 (truy cứu — 追究责任), 深究 (truy xét sâu), 讲究 (cầu kỳ, coi trọng), 终究 (rốt cuộc — 顶石 Bài 8), 究竟 (rốt cuộc). Cụm văn viết cần nhớ: 究其原因 / 究其根源 / 究其本质."
  ],
  "usage": "Hay gặp: 究其原因, 究其根源, 追究责任, 不再深究, 讲究. (từ mở rộng *)",
  "collo": [
   "究其原因",
   "究其根源",
   "追究责任",
   "不再深究"
  ],
  "ex_zh": "究其原因，有恃无恐的高通，凭借着技术的垄断地位，开始了一场又一场不平等的市场交易。",
  "ex_py": "Jiū qí yuányīn, yǒushì-wúkǒng de Gāotōng, píngjiè zhe jìshù de lǒngduàn dìwèi, kāishǐ le yì chǎng yòu yì chǎng bù píngděng de shìchǎng jiāoyì.",
  "ex_vn": "Truy đến tận gốc nguyên nhân: Qualcomm có chỗ dựa nên chẳng sợ gì, dựa vào vị thế độc quyền công nghệ mà mở ra hết vụ giao dịch bất bình đẳng này đến vụ khác.",
  "exList": [
   {
    "zh": "究其原因，有恃无恐的高通，凭借着技术的垄断地位，开始了一场又一场不平等的市场交易。",
    "py": "Jiū qí yuányīn, yǒushì-wúkǒng de Gāotōng, píngjiè zhe jìshù de lǒngduàn dìwèi, kāishǐ le yì chǎng yòu yì chǎng bù píngděng de shìchǎng jiāoyì.",
    "vn": "Truy đến tận gốc nguyên nhân: Qualcomm có chỗ dựa nên chẳng sợ gì, dựa vào vị thế độc quyền công nghệ mà mở ra hết vụ giao dịch bất bình đẳng này đến vụ khác."
   },
   {
    "zh": "这次事故造成了重大损失，有关部门一定会追究相关人员的责任。",
    "py": "Zhè cì shìgù zàochéng le zhòngdà sǔnshī, yǒuguān bùmén yídìng huì zhuījiū xiāngguān rényuán de zérèn.",
    "vn": "Sự cố lần này gây thiệt hại nặng nề, cơ quan hữu quan chắc chắn sẽ truy cứu trách nhiệm của những người liên quan."
   },
   {
    "zh": "事情已经过去了，他既然道了歉，我们就不再深究了。",
    "py": "Shìqing yǐjīng guòqu le, tā jìrán dào le qiàn, wǒmen jiù bú zài shēnjiū le.",
    "vn": "Chuyện đã qua rồi, anh ấy đã xin lỗi thì chúng ta không truy xét thêm nữa."
   }
  ],
  "colloFull": [
   {
    "zh": "究其原因",
    "py": "jiū qí yuányīn",
    "vn": "truy xét nguyên nhân"
   },
   {
    "zh": "究其根源",
    "py": "jiū qí gēnyuán",
    "vn": "truy đến tận gốc"
   },
   {
    "zh": "追究责任",
    "py": "zhuījiū zérèn",
    "vn": "truy cứu trách nhiệm"
   },
   {
    "zh": "不再深究",
    "py": "bú zài shēnjiū",
    "vn": "không truy xét thêm"
   },
   {
    "zh": "讲究质量",
    "py": "jiǎngjiu zhìliàng",
    "vn": "coi trọng chất lượng"
   }
  ],
  "patterns": [
   {
    "s": "究其 + 原因 / 根源 / 本质",
    "m": "truy xét nguyên nhân / gốc rễ / bản chất của nó"
   },
   {
    "s": "追究 + 责任",
    "m": "truy cứu trách nhiệm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nếu truy đến tận gốc rễ của vấn đề, thì không chỉ là chuyện tiền.",
    "answer": "如果究其根源，这个问题不仅仅是钱的问题。",
    "answerPy": "Rúguǒ jiū qí gēnyuán, zhège wèntí bù jǐnjǐn shì qián de wèntí.",
    "note": "Cụm văn viết 究其根源 — cùng khung với 究其原因 (điểm 2).",
    "pair": "究其根源"
   },
   {
    "promptLang": "vi",
    "prompt": "Sai sót nhỏ như vậy, hà tất phải truy cứu trách nhiệm của người mới?",
    "answer": "这么小的失误，何苦追究新人的责任呢？",
    "answerPy": "Zhème xiǎo de shīwù, hékǔ zhuījiū xīnrén de zérèn ne?",
    "note": "Ôn 何苦 (顶石 Bài 3).",
    "pair": "何苦"
   }
  ]
 },
 {
  "n": 15,
  "zh": "垄断",
  "py": "lǒngduàn",
  "pos": "Động từ",
  "vn": "lũng đoạn, độc quyền",
  "hv": "lũng đoạn",
  "em": "🏰",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 泛指把持和独占市场 — nói chung là nắm giữ và chiếm riêng thị trường; ví dụ sách: 市场竞争并不等于市场垄断. Trong bài: 技术的垄断地位 (vị thế độc quyền công nghệ), 反垄断 (chống độc quyền), 失去行业垄断地位.",
   "Hán Việt “lũng đoạn” — tiếng Việt có “lũng đoạn thị trường” nhưng ngày nay báo chí kinh tế hay dịch là “độc quyền”: 反垄断法 = luật chống độc quyền, 垄断企业 = doanh nghiệp độc quyền. Vừa là động từ (垄断市场) vừa làm định ngữ (垄断地位, 垄断集团). Từ điển sách (词语搭配): 垄断市场, 打破垄断, 垄断财富, 垄断集团, 垄断地位."
  ],
  "usage": "Hay gặp: 垄断市场, 打破垄断, 垄断地位, 垄断集团, 反垄断.",
  "collo": [
   "垄断市场",
   "打破垄断",
   "垄断财富",
   "垄断集团"
  ],
  "ex_zh": "失去行业垄断地位的高通，在5G时代或将面临更多的挑战。",
  "ex_py": "Shīqù hángyè lǒngduàn dìwèi de Gāotōng, zài 5G shídài huò jiāng miànlín gèng duō de tiǎozhàn.",
  "ex_vn": "Qualcomm, khi đã mất vị thế độc quyền trong ngành, có lẽ sẽ đối mặt với nhiều thách thức hơn trong thời đại 5G.",
  "exList": [
   {
    "zh": "失去行业垄断地位的高通，在5G时代或将面临更多的挑战。",
    "py": "Shīqù hángyè lǒngduàn dìwèi de Gāotōng, zài 5G shídài huò jiāng miànlín gèng duō de tiǎozhàn.",
    "vn": "Qualcomm, khi đã mất vị thế độc quyền trong ngành, có lẽ sẽ đối mặt với nhiều thách thức hơn trong thời đại 5G."
   },
   {
    "zh": "这款商品价格如此高昂，到底是因为供不应求还是因为供货商垄断市场？",
    "py": "Zhè kuǎn shāngpǐn jiàgé rúcǐ gāo'áng, dàodǐ shì yīnwèi gōngbúyìngqiú háishi yīnwèi gōnghuòshāng lǒngduàn shìchǎng?",
    "vn": "Mặt hàng này giá cao như vậy, rốt cuộc là vì cung không đủ cầu hay vì nhà cung cấp độc quyền thị trường?"
   },
   {
    "zh": "既要保护知识产权，又要打破恶意的专利垄断，是市场监管部门的职责所在。",
    "py": "Jì yào bǎohù zhīshi chǎnquán, yòu yào dǎpò èyì de zhuānlì lǒngduàn, shì shìchǎng jiānguǎn bùmén de zhízé suǒzài.",
    "vn": "Vừa phải bảo hộ quyền sở hữu trí tuệ, vừa phải phá vỡ thế độc quyền sáng chế ác ý — đó là trách nhiệm của cơ quan quản lý thị trường."
   }
  ],
  "colloFull": [
   {
    "zh": "垄断市场",
    "py": "lǒngduàn shìchǎng",
    "vn": "độc quyền thị trường"
   },
   {
    "zh": "打破垄断",
    "py": "dǎpò lǒngduàn",
    "vn": "phá thế độc quyền"
   },
   {
    "zh": "垄断财富",
    "py": "lǒngduàn cáifù",
    "vn": "thâu tóm của cải"
   },
   {
    "zh": "垄断集团",
    "py": "lǒngduàn jítuán",
    "vn": "tập đoàn độc quyền"
   },
   {
    "zh": "垄断地位",
    "py": "lǒngduàn dìwèi",
    "vn": "vị thế độc quyền"
   }
  ],
  "patterns": [
   {
    "s": "垄断 + 市场 / 财富",
    "m": "độc quyền thị trường / thâu tóm của cải"
   },
   {
    "s": "打破 + 垄断",
    "m": "phá thế độc quyền"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Một khi doanh nghiệp độc quyền thị trường, người chịu thiệt cuối cùng vẫn là người tiêu dùng.",
    "answer": "企业一旦垄断了市场，吃亏的终究是消费者。",
    "answerPy": "Qǐyè yídàn lǒngduàn le shìchǎng, chīkuī de zhōngjiū shì xiāofèizhě.",
    "note": "Ôn 终究 (顶石 Bài 8).",
    "pair": "终究"
   },
   {
    "promptLang": "vi",
    "prompt": "Những năm gần đây các nước siết chống độc quyền ngày càng mạnh, các ông lớn không thể làm càn như trước nữa.",
    "answer": "近年来各国反垄断力度日趋加强，巨头们再也不能像以前那样肆无忌惮了。",
    "answerPy": "Jìnnián lái gèguó fǎn lǒngduàn lìdù rìqū jiāqiáng, jùtóumen zài yě bù néng xiàng yǐqián nàyàng sìwújìdàn le.",
    "note": "Ôn 日趋 (顶石 Bài 12) + 肆无忌惮 (Bài 16).",
    "pair": "日趋"
   }
  ]
 },
 {
  "n": 16,
  "zh": "霸王条款",
  "py": "bàwáng tiáokuǎn",
  "pos": "Danh từ",
  "vn": "điều khoản bá vương (điều khoản áp đặt, bất công)",
  "hv": "bá vương điều khoản",
  "em": "📜",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 指经营者单方面制定的限制或侵害消费者权益的不平等的条款、行业规定等 — điều khoản, quy định ngành bất bình đẳng do bên kinh doanh đơn phương đặt ra, hạn chế hoặc xâm hại quyền lợi người tiêu dùng. 霸王 = bá vương (Hạng Vũ — Tây Sở Bá Vương) → kẻ ngang ngược, áp đặt.",
   "Tiếng Việt báo chí cũng dùng “điều khoản bá vương” hoặc “điều khoản bất công, điều khoản áp đặt”. Ví dụ đời thường: 本店商品一经售出概不退换 (hàng đã bán miễn đổi trả), 最终解释权归本店所有 (quyền giải thích cuối cùng thuộc cửa hàng). Hay đi: 设置霸王条款, 取消霸王条款, 一系列霸王条款, 被迫接受霸王条款."
  ],
  "usage": "Hay gặp: 设置霸王条款, 取消霸王条款, 一系列霸王条款, 接受霸王条款. (từ mở rộng *)",
  "collo": [
   "一系列霸王条款",
   "设置霸王条款",
   "取消霸王条款",
   "被迫接受霸王条款"
  ],
  "ex_zh": "一系列霸王条款让下游企业苦不堪言。",
  "ex_py": "Yíxìliè bàwáng tiáokuǎn ràng xiàyóu qǐyè kǔbùkānyán.",
  "ex_vn": "Hàng loạt điều khoản bá vương khiến doanh nghiệp hạ nguồn khổ không kể xiết.",
  "exList": [
   {
    "zh": "一系列霸王条款让下游企业苦不堪言。",
    "py": "Yíxìliè bàwáng tiáokuǎn ràng xiàyóu qǐyè kǔbùkānyán.",
    "vn": "Hàng loạt điều khoản bá vương khiến doanh nghiệp hạ nguồn khổ không kể xiết."
   },
   {
    "zh": "“商品一经售出，概不退换”这样的规定，其实就是一种霸王条款。",
    "py": "“Shāngpǐn yìjīng shòuchū, gài bú tuìhuàn” zhèyàng de guīdìng, qíshí jiùshì yì zhǒng bàwáng tiáokuǎn.",
    "vn": "Những quy định kiểu “hàng đã bán ra, miễn đổi trả” thật ra chính là một loại điều khoản bá vương."
   },
   {
    "zh": "消费者协会要求健身房取消合同中的霸王条款。",
    "py": "Xiāofèizhě xiéhuì yāoqiú jiànshēnfáng qǔxiāo hétong zhōng de bàwáng tiáokuǎn.",
    "vn": "Hội bảo vệ người tiêu dùng yêu cầu phòng tập gym bãi bỏ các điều khoản bá vương trong hợp đồng."
   }
  ],
  "colloFull": [
   {
    "zh": "一系列霸王条款",
    "py": "yíxìliè bàwáng tiáokuǎn",
    "vn": "hàng loạt điều khoản bá vương"
   },
   {
    "zh": "设置霸王条款",
    "py": "shèzhì bàwáng tiáokuǎn",
    "vn": "đặt ra điều khoản bá vương"
   },
   {
    "zh": "取消霸王条款",
    "py": "qǔxiāo bàwáng tiáokuǎn",
    "vn": "bãi bỏ điều khoản bá vương"
   },
   {
    "zh": "被迫接受霸王条款",
    "py": "bèipò jiēshòu bàwáng tiáokuǎn",
    "vn": "buộc phải chấp nhận điều khoản bất công"
   },
   {
    "zh": "清理霸王条款",
    "py": "qīnglǐ bàwáng tiáokuǎn",
    "vn": "rà soát điều khoản bá vương"
   }
  ],
  "patterns": [
   {
    "s": "设置 / 取消 / 接受 + 霸王条款",
    "m": "đặt ra / bãi bỏ / chấp nhận điều khoản bá vương"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hợp đồng nghìn chữ mà toàn là điều khoản bá vương, đến người sáng suốt cũng bị lừa.",
    "answer": "几千字的合同里全是霸王条款，就连明白人也难免上当。",
    "answerPy": "Jǐqiān zì de hétong lǐ quán shì bàwáng tiáokuǎn, jiù lián míngbai rén yě nánmiǎn shàngdàng.",
    "note": "Cấu trúc 就连……也 + 难免 (HSK 6).",
    "pair": "霸王条款"
   },
   {
    "promptLang": "vi",
    "prompt": "Cửa hàng ngang nhiên viết điều khoản bá vương lên tường, thật khiến người ta không hiểu nổi.",
    "answer": "商家明目张胆地把霸王条款写在墙上，真令人不解。",
    "answerPy": "Shāngjiā míngmù-zhāngdǎn de bǎ bàwáng tiáokuǎn xiě zài qiáng shàng, zhēn lìng rén bùjiě.",
    "note": "Ôn 明目张胆 + 令……不解 (顶石 Bài 22).",
    "pair": "明目张胆"
   }
  ]
 },
 {
  "n": 17,
  "zh": "下游",
  "py": "xiàyóu",
  "pos": "Danh từ",
  "vn": "hạ nguồn (cuối chuỗi sản xuất), hạ lưu",
  "hv": "hạ du",
  "em": "⬇️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 产业链的下端 — đầu cuối của chuỗi ngành. Nghĩa gốc là hạ lưu sông (长江下游); nghĩa kinh tế: những khâu phía sau trong chuỗi sản xuất, dùng sản phẩm của khâu trước. Trong bài: Qualcomm bán chip và cấp phép (thượng nguồn), các hãng điện thoại là 下游企业 (doanh nghiệp hạ nguồn).",
   "Hán Việt “hạ du” không dùng; tiếng Việt nói “hạ nguồn / hạ lưu”, trái nghĩa 上游 (thượng nguồn). Chuỗi: 上游 (nguyên liệu, linh kiện) → 中游 (sản xuất) → 下游 (lắp ráp, bán hàng). Hay gặp: 下游企业, 下游产业, 产业链下游; nghĩa gốc: 河流下游."
  ],
  "usage": "Hay gặp: 下游企业, 产业链下游, 上下游, 长江下游.",
  "collo": [
   "下游企业",
   "产业链下游",
   "上下游",
   "长江下游"
  ],
  "ex_zh": "一系列霸王条款让下游企业苦不堪言。",
  "ex_py": "Yíxìliè bàwáng tiáokuǎn ràng xiàyóu qǐyè kǔbùkānyán.",
  "ex_vn": "Hàng loạt điều khoản bá vương khiến doanh nghiệp hạ nguồn khổ không kể xiết.",
  "exList": [
   {
    "zh": "一系列霸王条款让下游企业苦不堪言。",
    "py": "Yíxìliè bàwáng tiáokuǎn ràng xiàyóu qǐyè kǔbùkānyán.",
    "vn": "Hàng loạt điều khoản bá vương khiến doanh nghiệp hạ nguồn khổ không kể xiết."
   },
   {
    "zh": "原材料一涨价，整条产业链下游的工厂都跟着叫苦。",
    "py": "Yuáncáiliào yì zhǎngjià, zhěng tiáo chǎnyèliàn xiàyóu de gōngchǎng dōu gēnzhe jiàokǔ.",
    "vn": "Nguyên liệu vừa tăng giá, các nhà máy ở hạ nguồn của cả chuỗi đều kêu khổ theo."
   },
   {
    "zh": "上游河水被污染，下游几十万居民的饮水都成了问题。",
    "py": "Shàngyóu héshuǐ bèi wūrǎn, xiàyóu jǐshí wàn jūmín de yǐnshuǐ dōu chéng le wèntí.",
    "vn": "Nước sông thượng nguồn bị ô nhiễm, nước uống của mấy chục vạn dân hạ lưu đều thành vấn đề."
   }
  ],
  "colloFull": [
   {
    "zh": "下游企业",
    "py": "xiàyóu qǐyè",
    "vn": "doanh nghiệp hạ nguồn"
   },
   {
    "zh": "产业链下游",
    "py": "chǎnyèliàn xiàyóu",
    "vn": "hạ nguồn chuỗi ngành"
   },
   {
    "zh": "上下游",
    "py": "shàng xiàyóu",
    "vn": "thượng và hạ nguồn"
   },
   {
    "zh": "长江下游",
    "py": "cháng Jiāng xiàyóu",
    "vn": "hạ lưu Trường Giang"
   },
   {
    "zh": "下游市场",
    "py": "xiàyóu shìchǎng",
    "vn": "thị trường hạ nguồn"
   }
  ],
  "patterns": [
   {
    "s": "产业链 + 上游 / 下游",
    "m": "thượng / hạ nguồn của chuỗi ngành"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thượng nguồn và hạ nguồn phối hợp tốt thì cả ngành mới phát triển được.",
    "answer": "上下游配合好了，整个行业才能发展起来。",
    "answerPy": "Shàng xiàyóu pèihé hǎo le, zhěnggè hángyè cáinéng fāzhǎn qǐlai.",
    "note": "Đối 上游 — 下游 (từ trái nghĩa).",
    "pair": "上下游"
   },
   {
    "promptLang": "vi",
    "prompt": "Doanh nghiệp hạ nguồn vốn đã lãi ít, lại thêm phí cấp phép cao, đúng là họa vô đơn chí.",
    "answer": "下游企业本来利润就薄，再加上高额许可费，真是雪上加霜。",
    "answerPy": "Xiàyóu qǐyè běnlái lìrùn jiù báo, zài jiāshang gāo'é xǔkěfèi, zhēnshì xuěshàng-jiāshuāng.",
    "note": "Ôn 雪上加霜 (顶石 Bài 18).",
    "pair": "雪上加霜"
   }
  ]
 },
 {
  "n": 18,
  "zh": "高额",
  "py": "gāo'é",
  "pos": "Tính từ",
  "vn": "(số tiền) lớn, cao, kếch xù",
  "hv": "cao ngạch",
  "em": "💰",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 数额大 — con số lớn. 额 = mức, số định (金额, 数额, 额度). Là tính từ thuộc tính, chỉ đứng trước danh từ chỉ tiền: 高额专利许可费, 高额利润, 高额奖金, 高额罚款. Lưu ý dấu cách âm: gāo'é.",
   "Hán Việt “cao ngạch” không dùng; dịch “cao, lớn, kếch xù”. Không làm vị ngữ: không nói ×费用很高额 (phải nói 费用很高). Trái nghĩa: 低额 (ít dùng), 小额 (小额贷款 — khoản vay nhỏ)."
  ],
  "usage": "Hay gặp: 高额利润, 高额费用, 高额奖金, 高额罚款, 高额回报.",
  "collo": [
   "高额利润",
   "高额费用",
   "高额奖金",
   "高额罚款"
  ],
  "ex_zh": "高通收取高额专利许可费的同时，另外再按厂商整机售价的5%，收取专利使用费。",
  "ex_py": "Gāotōng shōuqǔ gāo'é zhuānlì xǔkěfèi de tóngshí, lìngwài zài àn chǎngshāng zhěngjī shòujià de 5%, shōuqǔ zhuānlì shǐyòngfèi.",
  "ex_vn": "Cùng lúc thu phí cấp phép bằng sáng chế rất cao, Qualcomm còn thu thêm phí sử dụng bằng sáng chế bằng 5% giá bán nguyên chiếc máy.",
  "exList": [
   {
    "zh": "高通收取高额专利许可费的同时，另外再按厂商整机售价的5%，收取专利使用费。",
    "py": "Gāotōng shōuqǔ gāo'é zhuānlì xǔkěfèi de tóngshí, lìngwài zài àn chǎngshāng zhěngjī shòujià de 5%, shōuqǔ zhuānlì shǐyòngfèi.",
    "vn": "Cùng lúc thu phí cấp phép bằng sáng chế rất cao, Qualcomm còn thu thêm phí sử dụng bằng sáng chế bằng 5% giá bán nguyên chiếc máy."
   },
   {
    "zh": "凡是承诺“零风险、高额回报”的投资，十有八九是骗局。",
    "py": "Fánshì chéngnuò “líng fēngxiǎn, gāo'é huíbào” de tóuzī, shí yǒu bā jiǔ shì piànjú.",
    "vn": "Hễ là khoản đầu tư hứa hẹn “không rủi ro, lợi nhuận cao” thì mười phần có đến tám chín là lừa đảo."
   },
   {
    "zh": "为了支付高额的手术费，他们卖掉了老家的房子。",
    "py": "Wèile zhīfù gāo'é de shǒushùfèi, tāmen màidiào le lǎojiā de fángzi.",
    "vn": "Để trả khoản phí phẫu thuật cao ngất, họ đã bán căn nhà ở quê."
   }
  ],
  "colloFull": [
   {
    "zh": "高额利润",
    "py": "gāo'é lìrùn",
    "vn": "lợi nhuận kếch xù"
   },
   {
    "zh": "高额费用",
    "py": "gāo'é fèiyong",
    "vn": "chi phí cao"
   },
   {
    "zh": "高额奖金",
    "py": "gāo'é jiǎngjīn",
    "vn": "tiền thưởng lớn"
   },
   {
    "zh": "高额罚款",
    "py": "gāo'é fákuǎn",
    "vn": "khoản phạt lớn"
   },
   {
    "zh": "高额回报",
    "py": "gāo'é huíbào",
    "vn": "lợi nhuận cao (lời hứa hẹn)"
   }
  ],
  "patterns": [
   {
    "s": "高额 + N tiền（利润 / 费用 / 罚款）",
    "m": "khoản … lớn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Vì một khoản lợi nhuận kếch xù mà mạo hiểm phạm pháp, có đáng không?",
    "answer": "为了高额利润而冒险违法，值得吗？",
    "answerPy": "Wèile gāo'é lìrùn ér màoxiǎn wéifǎ, zhíde ma?",
    "note": "Câu hỏi tu từ; 为了……而…… (văn viết).",
    "pair": "高额利润"
   },
   {
    "promptLang": "vi",
    "prompt": "Khoản phạt lớn tuy khiến công ty đau, nhưng chưa đủ để thay đổi cách làm của nó.",
    "answer": "高额罚款固然让公司肉疼，但还不足以改变它的做法。",
    "answerPy": "Gāo'é fákuǎn gùrán ràng gōngsī ròuténg, dàn hái bùzúyǐ gǎibiàn tā de zuòfǎ.",
    "note": "Ôn ……固然……，但…… (顶石 Bài 4, Bài 16).",
    "pair": "固然"
   }
  ]
 },
 {
  "n": 19,
  "zh": "业内",
  "py": "yènèi",
  "pos": "Danh từ",
  "vn": "trong ngành, giới chuyên môn",
  "hv": "nghiệp nội",
  "em": "🏢",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 某行业或业务范围以内 — trong phạm vi một ngành hay một mảng nghiệp vụ. Cụm cố định: 业内人士 (người trong ngành, giới thạo tin). Trong bài: 有业内人士戏称…….",
   "Hán Việt “nghiệp nội” không dùng; dịch “trong ngành, giới trong nghề”. Thường làm định ngữ: 业内人士, 业内专家, 业内公认; hoặc 在业内 + V (在业内很有名). Trái nghĩa: 业外 (ngoài ngành, ít dùng) / 外行 (người ngoại đạo). Văn báo chí rất hay gặp."
  ],
  "usage": "Hay gặp: 业内人士, 业内专家, 在业内, 业内公认, 业内领先. (từ mở rộng *)",
  "collo": [
   "业内人士",
   "业内专家",
   "业内公认",
   "在业内很有名"
  ],
  "ex_zh": "有业内人士戏称购了“鸡腿”却要为“整鸡”买单。",
  "ex_py": "Yǒu yènèi rénshì xìchēng gòu le “jītuǐ” què yào wèi “zhěng jī” mǎidān.",
  "ex_vn": "Có người trong ngành gọi đùa là mua “cái đùi gà” mà phải trả tiền cho “cả con gà”.",
  "exList": [
   {
    "zh": "有业内人士戏称购了“鸡腿”却要为“整鸡”买单。",
    "py": "Yǒu yènèi rénshì xìchēng gòu le “jītuǐ” què yào wèi “zhěng jī” mǎidān.",
    "vn": "Có người trong ngành gọi đùa là mua “cái đùi gà” mà phải trả tiền cho “cả con gà”."
   },
   {
    "zh": "据业内人士透露，这款新手机下个月就会上市。",
    "py": "Jù yènèi rénshì tòulù, zhè kuǎn xīn shǒujī xià ge yuè jiù huì shàngshì.",
    "vn": "Theo người trong ngành tiết lộ, mẫu điện thoại mới này tháng sau sẽ ra mắt."
   },
   {
    "zh": "他做的手工皮鞋在业内是公认的好。",
    "py": "Tā zuò de shǒugōng píxié zài yènèi shì gōngrèn de hǎo.",
    "vn": "Giày da thủ công anh ấy làm được giới trong nghề công nhận là tốt."
   }
  ],
  "colloFull": [
   {
    "zh": "业内人士",
    "py": "yènèi rénshì",
    "vn": "người trong ngành"
   },
   {
    "zh": "业内专家",
    "py": "yènèi zhuānjiā",
    "vn": "chuyên gia trong ngành"
   },
   {
    "zh": "业内公认",
    "py": "yènèi gōngrèn",
    "vn": "được giới chuyên môn công nhận"
   },
   {
    "zh": "在业内很有名",
    "py": "zài yènèi hěn yǒumíng",
    "vn": "rất nổi tiếng trong ngành"
   },
   {
    "zh": "业内领先",
    "py": "yènèi lǐngxiān",
    "vn": "dẫn đầu trong ngành"
   }
  ],
  "patterns": [
   {
    "s": "据业内人士 + 透露 / 分析",
    "m": "theo người trong ngành tiết lộ / phân tích"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người trong ngành đều biết, chiêu này của công ty ấy chẳng qua là đánh động cho đối thủ sợ.",
    "answer": "业内人士都知道，那家公司这一招无非是敲山震虎。",
    "answerPy": "Yènèi rénshì dōu zhīdao, nà jiā gōngsī zhè yì zhāo wúfēi shì qiāoshān-zhènhǔ.",
    "note": "Ôn 无非 (顶石 Bài 3); dùng thêm 敲山震虎 (thành ngữ 19 bài này).",
    "pair": "业内人士"
   },
   {
    "promptLang": "vi",
    "prompt": "Theo phân tích của người trong ngành, giá chip năm nay sẽ còn tiếp tục giảm.",
    "answer": "据业内人士分析，今年芯片价格还将继续下降。",
    "answerPy": "Jù yènèi rénshì fēnxī, jīnnián xīnpiàn jiàgé hái jiāng jìxù xiàjiàng.",
    "note": "Văn báo chí: 据……分析 + 将 (sẽ).",
    "pair": "据业内人士分析"
   }
  ]
 },
 {
  "n": 20,
  "zh": "戏称",
  "py": "xìchēng",
  "pos": "Động từ",
  "vn": "gọi đùa, gọi vui",
  "hv": "hí xưng",
  "em": "😜",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 开玩笑地称呼 — gọi một cách đùa cợt. 戏 = đùa (游戏, 戏弄); 称 (chēng) = gọi, xưng. Thường đặt cho người / việc một cái tên hài hước, châm biếm nhẹ. Trong bài: 有业内人士戏称购了“鸡腿”却要为“整鸡”买单 (xem điểm ngữ pháp 3).",
   "Chú ý đọc 称 là chēng (gọi), không phải chèn (相称 — xứng). Hán Việt “hí xưng” không dùng; dịch “gọi đùa là, gọi vui là, được dân tình đặt cho biệt danh”. Hai khung: 戏称 + nội dung (戏称……) và 把 / 将 A 戏称为 B, 被戏称为 B. Tên gọi đùa thường đặt trong ngoặc kép “”."
  ],
  "usage": "Hay gặp: 戏称为……, 被戏称为……, 网友戏称…….. (từ mở rộng *)",
  "collo": [
   "被戏称为",
   "网友戏称",
   "把……戏称为……",
   "戏称自己是……"
  ],
  "ex_zh": "有业内人士戏称购了“鸡腿”却要为“整鸡”买单。",
  "ex_py": "Yǒu yènèi rénshì xìchēng gòu le “jītuǐ” què yào wèi “zhěng jī” mǎidān.",
  "ex_vn": "Có người trong ngành gọi đùa là mua “cái đùi gà” mà phải trả tiền cho “cả con gà”.",
  "exList": [
   {
    "zh": "有业内人士戏称购了“鸡腿”却要为“整鸡”买单。",
    "py": "Yǒu yènèi rénshì xìchēng gòu le “jītuǐ” què yào wèi “zhěng jī” mǎidān.",
    "vn": "Có người trong ngành gọi đùa là mua “cái đùi gà” mà phải trả tiền cho “cả con gà”."
   },
   {
    "zh": "这座造型奇特的大楼被市民戏称为“大裤衩”。",
    "py": "Zhè zuò zàoxíng qítè de dàlóu bèi shìmín xìchēng wéi “dà kùchǎ”.",
    "vn": "Toà nhà có hình dáng kỳ lạ này bị người dân gọi đùa là “cái quần đùi khổng lồ”."
   },
   {
    "zh": "他每天加班到深夜，同事们都戏称他是公司的“守夜人”。",
    "py": "Tā měitiān jiābān dào shēnyè, tóngshìmen dōu xìchēng tā shì gōngsī de “shǒuyèrén”.",
    "vn": "Ngày nào anh ấy cũng tăng ca đến khuya, đồng nghiệp gọi đùa anh là “người gác đêm” của công ty."
   }
  ],
  "colloFull": [
   {
    "zh": "被戏称为",
    "py": "bèi xìchēng wéi",
    "vn": "bị gọi đùa là"
   },
   {
    "zh": "网友戏称",
    "py": "wǎngyǒu xìchēng",
    "vn": "cư dân mạng gọi đùa"
   },
   {
    "zh": "把……戏称为……",
    "py": "bǎ…… xìchēng wéi……",
    "vn": "gọi đùa … là …"
   },
   {
    "zh": "戏称自己是……",
    "py": "xìchēng zìjǐ shì……",
    "vn": "tự gọi đùa mình là …"
   },
   {
    "zh": "人们戏称",
    "py": "rénmen xìchēng",
    "vn": "người ta gọi vui"
   }
  ],
  "patterns": [
   {
    "s": "把 A 戏称为“B”",
    "m": "gọi đùa A là “B”"
   },
   {
    "s": "A 被戏称为“B”",
    "m": "A bị gọi đùa là “B”"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những người ngày nào cũng đặt đồ ăn ngoài bị bạn bè gọi đùa là “tộc ăn ngoài”.",
    "answer": "每天都点外卖的人被朋友们戏称为“外卖族”。",
    "answerPy": "Měitiān dōu diǎn wàimài de rén bèi péngyoumen xìchēng wéi “wàimàizú”.",
    "note": "Khung bị động 被戏称为 (điểm 3).",
    "pair": "被戏称为"
   },
   {
    "promptLang": "vi",
    "prompt": "Anh ta tự gọi đùa mình là “cẩu độc thân”, nhưng thật ra rất muốn yêu.",
    "answer": "他戏称自己是“单身狗”，其实很想谈恋爱。",
    "answerPy": "Tā xìchēng zìjǐ shì “dānshēngǒu”, qíshí hěn xiǎng tán liàn'ài.",
    "note": "戏称 + 自己是…….",
    "pair": "戏称自己是"
   }
  ]
 },
 {
  "n": 21,
  "zh": "渔利",
  "py": "yúlì",
  "pos": "Danh từ",
  "vn": "món lợi kiếm được nhờ thời cơ (thường không chính đáng)",
  "hv": "ngư lợi",
  "em": "🎣",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 趁机会谋取不正当的利益 — nhân cơ hội mưu lấy lợi ích không chính đáng. Gốc từ ngụ ngôn 鹬蚌相争，渔翁得利 (trai cò đánh nhau, ngư ông đắc lợi — thành ngữ 3): ông chài chẳng tốn sức mà được lợi. Trong bài: 高通却坐收5%的渔利 — ngồi không hưởng 5% (thành ngữ 9: 坐收渔利).",
   "Hán Việt “ngư lợi” — tiếng Việt có “ngư ông đắc lợi” nên dễ hiểu. Sách xếp là danh từ (坐收……的渔利); cũng có cách dùng động từ văn viết: 从中渔利 (thừa cơ kiếm lợi từ đó). Sắc thái chê: lợi kiếm được do người khác mâu thuẫn hay yếu thế, mình chẳng bỏ công."
  ],
  "usage": "Hay gặp: 坐收渔利, 从中渔利, 坐收……的渔利. (từ mở rộng *)",
  "collo": [
   "坐收渔利",
   "从中渔利",
   "坐收5%的渔利",
   "趁乱渔利"
  ],
  "ex_zh": "而高通却坐收5%的渔利，赚得盆满钵满。",
  "ex_py": "Ér Gāotōng què zuòshōu 5% de yúlì, zhuàn de pénmǎn-bōmǎn.",
  "ex_vn": "Vậy mà Qualcomm lại ngồi không hưởng lợi 5%, kiếm bộn tiền.",
  "exList": [
   {
    "zh": "而高通却坐收5%的渔利，赚得盆满钵满。",
    "py": "Ér Gāotōng què zuòshōu 5% de yúlì, zhuàn de pénmǎn-bōmǎn.",
    "vn": "Vậy mà Qualcomm lại ngồi không hưởng lợi 5%, kiếm bộn tiền."
   },
   {
    "zh": "有些中介两头骗，利用买卖双方的矛盾从中渔利。",
    "py": "Yǒuxiē zhōngjiè liǎngtóu piàn, lìyòng mǎimai shuāngfāng de máodùn cóngzhōng yúlì.",
    "vn": "Có những tay môi giới lừa cả hai đầu, thừa cơ kiếm lợi từ mâu thuẫn giữa bên mua và bên bán."
   },
   {
    "zh": "有人趁着口罩短缺囤货涨价，企图从中渔利。",
    "py": "Yǒurén chènzhe kǒuzhào duǎnquē túnhuò zhǎngjià, qǐtú cóngzhōng yúlì.",
    "vn": "Có kẻ nhân lúc khẩu trang khan hiếm thì tích trữ đẩy giá, toan thừa cơ kiếm lợi."
   }
  ],
  "colloFull": [
   {
    "zh": "坐收渔利",
    "py": "zuòshōu-yúlì",
    "vn": "ngồi không hưởng lợi"
   },
   {
    "zh": "从中渔利",
    "py": "cóngzhōng yúlì",
    "vn": "thừa cơ kiếm lợi từ đó"
   },
   {
    "zh": "坐收5%的渔利",
    "py": "zuòshōu 5% de yúlì",
    "vn": "ngồi không hưởng 5%"
   },
   {
    "zh": "趁乱渔利",
    "py": "chèn luàn yúlì",
    "vn": "nhân lúc loạn kiếm lợi"
   },
   {
    "zh": "谋取渔利",
    "py": "móuqǔ yúlì",
    "vn": "mưu lợi"
   }
  ],
  "patterns": [
   {
    "s": "从中渔利",
    "m": "thừa cơ kiếm lợi từ đó"
   },
   {
    "s": "坐收 + ……的渔利",
    "m": "ngồi không hưởng món lợi …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những kẻ nhân lúc thiên tai đẩy giá kiếm lợi nhất định phải bị xử phạt nghiêm.",
    "answer": "那些趁着灾情抬价、从中渔利的人，必须受到严惩。",
    "answerPy": "Nàxiē chènzhe zāiqíng táijià, cóngzhōng yúlì de rén, bìxū shòudào yánchéng.",
    "note": "趁着 + thời cơ (HSK 6); 从中渔利 văn viết.",
    "pair": "从中渔利"
   },
   {
    "promptLang": "vi",
    "prompt": "Hai bên tranh nhau đến sứt đầu mẻ trán, kết quả lại để kẻ thứ ba hưởng lợi, thật không đáng.",
    "answer": "两家争得头破血流，结果反倒让第三家坐收渔利，实在不值得。",
    "answerPy": "Liǎng jiā zhēng de tóupò-xuèliú, jiéguǒ fǎndào ràng dì sān jiā zuòshōu-yúlì, shízai bù zhíde.",
    "note": "Ôn 反倒 (顶石 Bài 1).",
    "pair": "反倒"
   }
  ]
 },
 {
  "n": 22,
  "zh": "一站式",
  "py": "yízhànshì",
  "pos": "Tính từ",
  "vn": "trọn gói, một cửa",
  "hv": "nhất trạm thức",
  "em": "🛎️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 把相关部门集中在一处，一次就可办妥所有手续的 — gom các bộ phận liên quan vào một chỗ, một lần là làm xong mọi thủ tục; ví dụ sách: 一站式办公. 站 = trạm, điểm dừng → “chỉ một trạm là xong”. Trong bài: 芯片和组合专利的一站式服务 — chip + gói bằng sáng chế, mua một lần là đủ (nhưng phải trả tiền cho cả gói).",
   "Tiếng Việt: “trọn gói”, “một cửa” (cơ chế một cửa ở cơ quan hành chính chính là 一站式办公 / 一站式服务). Lưu ý biến điệu: 一 trước 站 (thanh 4) đọc yí. Là tính từ thuộc tính, đứng trước danh từ: 一站式服务, 一站式购物, 一站式解决方案."
  ],
  "usage": "Hay gặp: 一站式服务, 一站式购物, 一站式办公, 一站式解决方案. (từ mở rộng *)",
  "collo": [
   "一站式服务",
   "一站式办公",
   "一站式购物",
   "一站式解决方案"
  ],
  "ex_zh": "向厂商有偿提供芯片和组合专利的一站式服务。",
  "ex_py": "Xiàng chǎngshāng yǒucháng tígōng xīnpiàn hé zǔhé zhuānlì de yízhànshì fúwù.",
  "ex_vn": "Cung cấp có thu phí cho các nhà sản xuất dịch vụ trọn gói gồm chip và gói bằng sáng chế.",
  "exList": [
   {
    "zh": "向厂商有偿提供芯片和组合专利的一站式服务。",
    "py": "Xiàng chǎngshāng yǒucháng tígōng xīnpiàn hé zǔhé zhuānlì de yízhànshì fúwù.",
    "vn": "Cung cấp có thu phí cho các nhà sản xuất dịch vụ trọn gói gồm chip và gói bằng sáng chế."
   },
   {
    "zh": "新开的政务大厅实行一站式办公，办营业执照只要跑一次。",
    "py": "Xīn kāi de zhèngwù dàtīng shíxíng yízhànshì bàngōng, bàn yíngyè zhízhào zhǐyào pǎo yí cì.",
    "vn": "Sảnh hành chính mới mở áp dụng cơ chế một cửa, làm giấy phép kinh doanh chỉ cần đi một lần."
   },
   {
    "zh": "这家婚庆公司提供从拍照到酒席的一站式服务。",
    "py": "Zhè jiā hūnqìng gōngsī tígōng cóng pāizhào dào jiǔxí de yízhànshì fúwù.",
    "vn": "Công ty cưới hỏi này cung cấp dịch vụ trọn gói từ chụp ảnh đến tiệc cưới."
   }
  ],
  "colloFull": [
   {
    "zh": "一站式服务",
    "py": "yízhànshì fúwù",
    "vn": "dịch vụ trọn gói"
   },
   {
    "zh": "一站式办公",
    "py": "yízhànshì bàngōng",
    "vn": "làm thủ tục một cửa"
   },
   {
    "zh": "一站式购物",
    "py": "yízhànshì gòuwù",
    "vn": "mua sắm trọn gói tại một nơi"
   },
   {
    "zh": "一站式解决方案",
    "py": "yízhànshì jiějué fāng'àn",
    "vn": "giải pháp trọn gói"
   },
   {
    "zh": "一站式平台",
    "py": "yízhànshì píngtái",
    "vn": "nền tảng một cửa"
   }
  ],
  "patterns": [
   {
    "s": "一站式 + 服务 / 办公 / 购物",
    "m": "… trọn gói / một cửa"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Dịch vụ trọn gói nhìn thì tiện, thật ra nhiều khi khiến người ta mua cả những thứ không cần.",
    "answer": "一站式服务看似方便，实则常常让人买了不需要的东西。",
    "answerPy": "Yízhànshì fúwù kànsì fāngbiàn, shízé chángcháng ràng rén mǎi le bù xūyào de dōngxi.",
    "note": "Ôn 看似……，实则…… (顶石 Bài 15).",
    "pair": "看似……实则"
   },
   {
    "promptLang": "vi",
    "prompt": "Nhờ có trung tâm một cửa, người dân làm thủ tục khỏi phải chạy tới chạy lui.",
    "answer": "有了一站式服务中心，老百姓办手续再也不用跑来跑去了。",
    "answerPy": "Yǒu le yízhànshì fúwù zhōngxīn, lǎobǎixìng bàn shǒuxù zài yě búyòng pǎo lái pǎo qù le.",
    "note": "V来V去 (chạy đi chạy lại); 再也不用 = không còn phải.",
    "pair": "一站式"
   }
  ]
 },
 {
  "n": 23,
  "zh": "要命",
  "py": "yào//mìng",
  "pos": "Tính từ",
  "vn": "tai hại, nguy to; (… chết đi được)",
  "hv": "yếu mệnh",
  "em": "😱",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 指造成严重后果 — gây hậu quả nghiêm trọng; ví dụ sách: 这下可要命了，火车开走了 (lần này thì nguy to rồi, tàu chạy mất rồi). Trong bài: 更要命的是…… = tai hại hơn nữa là…, nguy hơn nữa là… — khung dẫn ra điều tệ nhất.",
   "要命 có 2 cách dùng lớn: ① tính từ = tai hại, nguy (真要命, 最要命的是, 更要命的是); ② làm bổ ngữ chỉ mức độ, khẩu ngữ: Adj + 得要命 = … chết đi được (累得要命, 疼得要命). Nghĩa đen “đòi mạng” (要了他的命) ít gặp. Hán Việt “yếu mệnh” không dùng. Khẩu ngữ, nhưng 更要命的是 cũng hay xuất hiện trên báo mạng."
  ],
  "usage": "Hay gặp: 更要命的是, 最要命的是, 真要命, Adj + 得要命.",
  "collo": [
   "更要命的是",
   "最要命的是",
   "真要命",
   "累得要命"
  ],
  "ex_zh": "更要命的是和它交易的厂商还要接受它的“专利反向授权协议”。",
  "ex_py": "Gèng yàomìng de shì hé tā jiāoyì de chǎngshāng hái yào jiēshòu tā de “zhuānlì fǎnxiàng shòuquán xiéyì”.",
  "ex_vn": "Tai hại hơn nữa là các nhà sản xuất giao dịch với hãng còn phải chấp nhận “thoả thuận cấp phép ngược bằng sáng chế”.",
  "exList": [
   {
    "zh": "更要命的是和它交易的厂商还要接受它的“专利反向授权协议”。",
    "py": "Gèng yàomìng de shì hé tā jiāoyì de chǎngshāng hái yào jiēshòu tā de “zhuānlì fǎnxiàng shòuquán xiéyì”.",
    "vn": "Tai hại hơn nữa là các nhà sản xuất giao dịch với hãng còn phải chấp nhận “thoả thuận cấp phép ngược bằng sáng chế”."
   },
   {
    "zh": "钱包丢了也就算了，最要命的是护照也在里面。",
    "py": "Qiánbāo diū le yě jiù suànle, zuì yàomìng de shì hùzhào yě zài lǐmian.",
    "vn": "Mất ví thì thôi đành, nguy nhất là hộ chiếu cũng ở trong đó."
   },
   {
    "zh": "连着爬了五个小时的山，我的腿疼得要命。",
    "py": "Liánzhe pá le wǔ ge xiǎoshí de shān, wǒ de tuǐ téng de yàomìng.",
    "vn": "Leo núi liền năm tiếng đồng hồ, chân tôi đau muốn chết."
   }
  ],
  "colloFull": [
   {
    "zh": "更要命的是",
    "py": "gèng yàomìng de shì",
    "vn": "tai hại hơn nữa là"
   },
   {
    "zh": "最要命的是",
    "py": "zuì yàomìng de shì",
    "vn": "nguy nhất là"
   },
   {
    "zh": "真要命",
    "py": "zhēn yàomìng",
    "vn": "nguy to thật"
   },
   {
    "zh": "累得要命",
    "py": "lèi de yàomìng",
    "vn": "mệt chết đi được"
   },
   {
    "zh": "疼得要命",
    "py": "téng de yàomìng",
    "vn": "đau muốn chết"
   }
  ],
  "patterns": [
   {
    "s": "更 / 最 + 要命的是 + câu",
    "m": "tai hại hơn / nhất là …"
   },
   {
    "s": "Adj + 得要命",
    "m": "… chết đi được"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sắp thi rồi mà máy tính hỏng, tai hại hơn nữa là bài luận chưa sao lưu.",
    "answer": "马上要考试了电脑却坏了，更要命的是论文还没有备份。",
    "answerPy": "Mǎshàng yào kǎoshì le diànnǎo què huài le, gèng yàomìng de shì lùnwén hái méiyǒu bèifèn.",
    "note": "更要命的是 dẫn điều tệ hơn.",
    "pair": "更要命的是"
   },
   {
    "promptLang": "vi",
    "prompt": "Hôm nay nóng chết đi được, thế mà điều hoà lại hỏng ngay lúc này.",
    "answer": "今天热得要命，偏偏空调这个时候坏了。",
    "answerPy": "Jīntiān rè de yàomìng, piānpiān kōngtiáo zhège shíhou huài le.",
    "note": "Ôn 偏偏 (顶石 Bài 1).",
    "pair": "偏偏"
   }
  ]
 },
 {
  "n": 24,
  "zh": "反向",
  "py": "fǎnxiàng",
  "pos": "Động từ",
  "vn": "ngược chiều, đảo ngược",
  "hv": "phản hướng",
  "em": "🔄",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 逆向 — ngược hướng; ví dụ sách: 反向行驶 (đi ngược chiều), 反向思维 (tư duy ngược). Trong bài: 专利反向授权协议 / 专利反向许可 — các hãng mua giấy phép của Qualcomm lại phải cấp phép NGƯỢC bằng sáng chế của chính mình cho Qualcomm.",
   "Hán Việt “phản hướng” không dùng; dịch “ngược, ngược chiều, đảo chiều”. Sách xếp là động từ, nhưng phần lớn dùng làm trạng ngữ / định ngữ đứng trước động từ, danh từ: 反向行驶, 反向思维, 反向许可, 反向操作. Gần nghĩa: 逆向 (văn viết hơn). Trái: 正向."
  ],
  "usage": "Hay gặp: 反向行驶, 反向思维, 反向许可, 反向操作, 反向授权. (từ mở rộng *)",
  "collo": [
   "反向行驶",
   "反向思维",
   "反向许可",
   "反向操作"
  ],
  "ex_zh": "通过要求其他企业专利反向许可，高通公司一方面能够更进一步稳固自己的市场支配地位。",
  "ex_py": "Tōngguò yāoqiú qítā qǐyè zhuānlì fǎnxiàng xǔkě, Gāotōng gōngsī yìfāngmiàn nénggòu gèng jìnyíbù wěngù zìjǐ de shìchǎng zhīpèi dìwèi.",
  "ex_vn": "Bằng cách yêu cầu doanh nghiệp khác cấp phép ngược bằng sáng chế, một mặt Qualcomm củng cố thêm một bước vị thế chi phối thị trường.",
  "exList": [
   {
    "zh": "通过要求其他企业专利反向许可，高通公司一方面能够更进一步稳固自己的市场支配地位。",
    "py": "Tōngguò yāoqiú qítā qǐyè zhuānlì fǎnxiàng xǔkě, Gāotōng gōngsī yìfāngmiàn nénggòu gèng jìnyíbù wěngù zìjǐ de shìchǎng zhīpèi dìwèi.",
    "vn": "Bằng cách yêu cầu doanh nghiệp khác cấp phép ngược bằng sáng chế, một mặt Qualcomm củng cố thêm một bước vị thế chi phối thị trường."
   },
   {
    "zh": "这辆车在高速公路上反向行驶，差点儿酿成大祸。",
    "py": "Zhè liàng chē zài gāosùgōnglù shang fǎnxiàng xíngshǐ, chàdiǎnr niàngchéng dàhuò.",
    "vn": "Chiếc xe này đi ngược chiều trên đường cao tốc, suýt nữa gây ra tai nạn lớn."
   },
   {
    "zh": "遇到难题时，不妨用反向思维想一想。",
    "py": "Yùdào nántí shí, bùfáng yòng fǎnxiàng sīwéi xiǎng yi xiǎng.",
    "vn": "Khi gặp bài toán khó, chi bằng thử dùng tư duy ngược để nghĩ xem."
   }
  ],
  "colloFull": [
   {
    "zh": "反向行驶",
    "py": "fǎnxiàng xíngshǐ",
    "vn": "đi ngược chiều"
   },
   {
    "zh": "反向思维",
    "py": "fǎnxiàng sīwéi",
    "vn": "tư duy ngược"
   },
   {
    "zh": "反向许可",
    "py": "fǎnxiàng xǔkě",
    "vn": "cấp phép ngược"
   },
   {
    "zh": "反向操作",
    "py": "fǎnxiàng cāozuò",
    "vn": "làm ngược lại"
   },
   {
    "zh": "反向授权协议",
    "py": "fǎnxiàng shòuquán xiéyì",
    "vn": "thoả thuận cấp phép ngược"
   }
  ],
  "patterns": [
   {
    "s": "反向 + V（行驶 / 许可 / 操作）",
    "m": "… ngược chiều"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người khác đều hạ giá, anh ta lại làm ngược — tăng giá, kết quả bán chạy hơn.",
    "answer": "别人都降价，他却反向操作，提高了价格，结果卖得更好了。",
    "answerPy": "Biérén dōu jiàngjià, tā què fǎnxiàng cāozuò, tígāo le jiàgé, jiéguǒ mài de gèng hǎo le.",
    "note": "反向操作 = làm ngược lại số đông.",
    "pair": "反向操作"
   },
   {
    "promptLang": "vi",
    "prompt": "Khi gặp vấn đề, chi bằng thử tư duy ngược, có khi lại tìm ra lối thoát.",
    "answer": "遇到问题不妨试试反向思维，说不定能找到出路。",
    "answerPy": "Yùdào wèntí bùfáng shìshi fǎnxiàng sīwéi, shuōbudìng néng zhǎodào chūlù.",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨"
   }
  ]
 },
 {
  "n": 25,
  "zh": "稳固",
  "py": "wěngù",
  "pos": "Động từ",
  "vn": "củng cố, làm cho vững chắc",
  "hv": "ổn cố",
  "em": "🧱",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 使稳固 — làm cho vững chắc; ví dụ sách: 稳固政权 (củng cố chính quyền). 稳 = vững, 固 = chắc. Trong bài: 稳固自己的市场支配地位 — củng cố vị thế chi phối thị trường của mình. Ngoài ra 稳固 còn là tính từ: 地位稳固 (vị thế vững chắc), 基础稳固.",
   "Hán Việt “ổn cố” không dùng; dịch “củng cố, giữ vững; vững chắc”. Gần nghĩa: 巩固 (gǒnggù — củng cố, rất thông dụng: 巩固知识). 稳固 nhấn sự VỮNG, không lung lay, hay đi với 地位, 政权, 基础, 关系; 巩固 đi được với cả 知识, 成果."
  ],
  "usage": "Hay gặp: 稳固地位, 稳固政权, 基础稳固, 稳固的关系.",
  "collo": [
   "稳固地位",
   "稳固政权",
   "基础稳固",
   "稳固的关系"
  ],
  "ex_zh": "高通公司一方面能够更进一步稳固自己的市场支配地位。",
  "ex_py": "Gāotōng gōngsī yìfāngmiàn nénggòu gèng jìnyíbù wěngù zìjǐ de shìchǎng zhīpèi dìwèi.",
  "ex_vn": "Một mặt Qualcomm có thể củng cố thêm một bước vị thế chi phối thị trường của mình.",
  "exList": [
   {
    "zh": "高通公司一方面能够更进一步稳固自己的市场支配地位。",
    "py": "Gāotōng gōngsī yìfāngmiàn nénggòu gèng jìnyíbù wěngù zìjǐ de shìchǎng zhīpèi dìwèi.",
    "vn": "Một mặt Qualcomm có thể củng cố thêm một bước vị thế chi phối thị trường của mình."
   },
   {
    "zh": "这座古桥经历了几百年风雨，桥身依然十分稳固。",
    "py": "Zhè zuò gǔqiáo jīnglì le jǐ bǎi nián fēngyǔ, qiáoshēn yīrán shífēn wěngù.",
    "vn": "Cây cầu cổ này trải qua mấy trăm năm mưa gió, thân cầu vẫn rất vững chắc."
   },
   {
    "zh": "他通过收购竞争对手，进一步稳固了自己在行业中的地位。",
    "py": "Tā tōngguò shōugòu jìngzhēng duìshǒu, jìnyíbù wěngù le zìjǐ zài hángyè zhōng de dìwèi.",
    "vn": "Bằng việc thâu tóm đối thủ, ông ta củng cố thêm vị thế của mình trong ngành."
   }
  ],
  "colloFull": [
   {
    "zh": "稳固地位",
    "py": "wěngù dìwèi",
    "vn": "củng cố vị thế"
   },
   {
    "zh": "稳固政权",
    "py": "wěngù zhèngquán",
    "vn": "củng cố chính quyền"
   },
   {
    "zh": "基础稳固",
    "py": "jīchǔ wěngù",
    "vn": "nền móng vững chắc"
   },
   {
    "zh": "稳固的关系",
    "py": "wěngù de guānxi",
    "vn": "quan hệ bền vững"
   },
   {
    "zh": "进一步稳固",
    "py": "jìnyíbù wěngù",
    "vn": "củng cố thêm một bước"
   }
  ],
  "patterns": [
   {
    "s": "稳固 + 地位 / 政权",
    "m": "củng cố vị thế / chính quyền"
   },
   {
    "s": "N + 稳固",
    "m": "N vững chắc"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Muốn giữ vững vị thế dẫn đầu, then chốt nằm ở chỗ không ngừng đổi mới.",
    "answer": "要稳固领先地位，关键在于不断创新。",
    "answerPy": "Yào wěngù lǐngxiān dìwèi, guānjiàn zàiyú búduàn chuàngxīn.",
    "note": "关键在于 — cùng họ với ……的优势在于 (顶石 Bài 20).",
    "pair": "稳固"
   },
   {
    "promptLang": "vi",
    "prompt": "Nền móng không vững, nhà xây cao đến đâu cũng chỉ là lâu đài trên cát.",
    "answer": "基础不稳固，房子盖得再高也不过是空中楼阁。",
    "answerPy": "Jīchǔ bù wěngù, fángzi gài de zài gāo yě búguò shì kōngzhōng-lóugé.",
    "note": "Adj + 得再…… + 也 (nhượng bộ).",
    "pair": "基础稳固"
   }
  ]
 },
 {
  "n": 26,
  "zh": "无形",
  "py": "wúxíng",
  "pos": "Tính từ",
  "vn": "vô hình, không thấy được",
  "hv": "vô hình",
  "em": "👻",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 无形中 — (dùng như) “vô hình trung”; ví dụ sách: 孩子总会无形中受家庭的影响 (trẻ con lúc nào cũng vô hình trung chịu ảnh hưởng của gia đình). Hai cách dùng: ① tính từ thuộc tính: 无形资产 (tài sản vô hình), 无形的压力 (áp lực vô hình); ② trạng ngữ (在)无形中 / (在)无形之中 + V: một cách không hay biết, tự lúc nào không rõ (xem điểm ngữ pháp 4).",
   "Hán Việt “vô hình” — tiếng Việt có “vô hình trung” = 无形中, rất khớp! Trái nghĩa: 有形 (hữu hình). Lưu ý trật tự: 无形之中 đứng TRƯỚC động từ (无形之中削弱了……), không đặt cuối câu như tiếng Việt “… một cách vô hình”."
  ],
  "usage": "Hay gặp: 无形中, 无形之中, 无形资产, 无形的压力, 无形的手.",
  "collo": [
   "无形资产",
   "无形的压力",
   "无形中",
   "无形的手"
  ],
  "ex_zh": "另一方面也无形之中削弱了其他企业的研发能力和研发动力。",
  "ex_py": "Lìngyìfāngmiàn yě wúxíng zhīzhōng xuēruò le qítā qǐyè de yánfā nénglì hé yánfā dònglì.",
  "ex_vn": "Mặt khác cũng vô hình trung làm suy yếu năng lực và động lực nghiên cứu phát triển của các doanh nghiệp khác.",
  "exList": [
   {
    "zh": "另一方面也无形之中削弱了其他企业的研发能力和研发动力。",
    "py": "Lìngyìfāngmiàn yě wúxíng zhīzhōng xuēruò le qítā qǐyè de yánfā nénglì hé yánfā dònglì.",
    "vn": "Mặt khác cũng vô hình trung làm suy yếu năng lực và động lực nghiên cứu phát triển của các doanh nghiệp khác."
   },
   {
    "zh": "品牌和信誉是企业最重要的无形资产。",
    "py": "Pǐnpái hé xìnyù shì qǐyè zuì zhòngyào de wúxíng zīchǎn.",
    "vn": "Thương hiệu và uy tín là tài sản vô hình quan trọng nhất của doanh nghiệp."
   },
   {
    "zh": "父母总拿他和哥哥比较，给了他一种无形的压力。",
    "py": "Fùmǔ zǒng ná tā hé gēge bǐjiào, gěi le tā yì zhǒng wúxíng de yālì.",
    "vn": "Bố mẹ cứ đem cậu ra so với anh trai, tạo cho cậu một áp lực vô hình."
   }
  ],
  "colloFull": [
   {
    "zh": "无形资产",
    "py": "wúxíng zīchǎn",
    "vn": "tài sản vô hình"
   },
   {
    "zh": "无形的压力",
    "py": "wúxíng de yālì",
    "vn": "áp lực vô hình"
   },
   {
    "zh": "无形中",
    "py": "wúxíng zhōng",
    "vn": "vô hình trung"
   },
   {
    "zh": "无形的手",
    "py": "wúxíng de shǒu",
    "vn": "bàn tay vô hình"
   },
   {
    "zh": "有形和无形",
    "py": "yǒuxíng hé wúxíng",
    "vn": "hữu hình và vô hình"
   }
  ],
  "patterns": [
   {
    "s": "无形 + 的 + N（压力 / 资产）",
    "m": "… vô hình"
   },
   {
    "s": "（在）无形中 + V",
    "m": "vô hình trung …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Danh tiếng tốt là một loại tài sản vô hình, có tiền cũng chưa chắc mua được.",
    "answer": "好名声是一种无形资产，有钱也未必买得到。",
    "answerPy": "Hǎo míngshēng shì yì zhǒng wúxíng zīchǎn, yǒu qián yě wèibì mǎi de dào.",
    "note": "未必 = chưa chắc (HSK 5).",
    "pair": "无形资产"
   },
   {
    "promptLang": "vi",
    "prompt": "Bầu không khí cả lớp đều chăm học tạo thành một áp lực vô hình, khiến cậu ấy cũng không dám lười.",
    "answer": "全班都努力学习的气氛形成了一种无形的压力，让他也不敢偷懒了。",
    "answerPy": "Quán bān dōu nǔlì xuéxí de qìfēn xíngchéng le yì zhǒng wúxíng de yālì, ràng tā yě bù gǎn tōulǎn le.",
    "note": "无形的压力 làm tân ngữ của 形成.",
    "pair": "无形的压力"
   }
  ]
 },
 {
  "n": 27,
  "zh": "削弱",
  "py": "xuēruò",
  "pos": "Động từ",
  "vn": "làm suy yếu, làm giảm sức",
  "hv": "tước nhược",
  "em": "📉",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 使变弱 — làm cho yếu đi; ví dụ sách: 削弱敌人的力量. Chú ý đọc 削 là xuē trong từ ghép (削弱, 削减, 剥削), còn đứng một mình (gọt) thì đọc xiāo (削苹果). Từ điển sách (词语搭配): 削弱实力, 削弱权力, 削弱力量, 削弱势力.",
   "Hán Việt “tước nhược” không dùng; dịch “làm suy yếu, làm giảm (sức mạnh, quyền lực, ảnh hưởng)”. Phân biệt: 削弱 là ngoại động từ, có tân ngữ, chủ ngữ là tác nhân (A 削弱了 B); 减弱 thường nội động — tự yếu đi (风力减弱了); 削减 = cắt giảm CON SỐ (削减经费, 削减人员). Xem bài phân biệt 削弱 — 减弱 — 削减 và câu 单项选择 2."
  ],
  "usage": "Hay gặp: 削弱实力, 削弱权力, 削弱力量, 削弱影响, 大大削弱.",
  "collo": [
   "削弱实力",
   "削弱权力",
   "削弱力量",
   "削弱势力"
  ],
  "ex_zh": "通过要求其他企业专利反向许可，高通公司一方面能够更进一步稳固自己的市场支配地位，另一方面也无形之中削弱了其他企业的研发能力和研发动力。",
  "ex_py": "Tōngguò yāoqiú qítā qǐyè zhuānlì fǎnxiàng xǔkě, Gāotōng gōngsī yìfāngmiàn nénggòu gèng jìnyíbù wěngù zìjǐ de shìchǎng zhīpèi dìwèi, lìngyìfāngmiàn yě wúxíng zhīzhōng xuēruò le qítā qǐyè de yánfā nénglì hé yánfā dònglì.",
  "ex_vn": "Bằng cách yêu cầu doanh nghiệp khác cấp phép ngược, một mặt Qualcomm củng cố thêm vị thế chi phối thị trường, mặt khác cũng vô hình trung làm suy yếu năng lực và động lực nghiên cứu phát triển của doanh nghiệp khác.",
  "exList": [
   {
    "zh": "通过要求其他企业专利反向许可，高通公司一方面能够更进一步稳固自己的市场支配地位，另一方面也无形之中削弱了其他企业的研发能力和研发动力。",
    "py": "Tōngguò yāoqiú qítā qǐyè zhuānlì fǎnxiàng xǔkě, Gāotōng gōngsī yìfāngmiàn nénggòu gèng jìnyíbù wěngù zìjǐ de shìchǎng zhīpèi dìwèi, lìngyìfāngmiàn yě wúxíng zhīzhōng xuēruò le qítā qǐyè de yánfā nénglì hé yánfā dònglì.",
    "vn": "Bằng cách yêu cầu doanh nghiệp khác cấp phép ngược, một mặt Qualcomm củng cố thêm vị thế chi phối thị trường, mặt khác cũng vô hình trung làm suy yếu năng lực và động lực nghiên cứu phát triển của doanh nghiệp khác."
   },
   {
    "zh": "几名主力队员离队后，大大地削弱了球队的实力。",
    "py": "Jǐ míng zhǔlì duìyuán lí duì hòu, dàdà de xuēruò le qiúduì de shílì.",
    "vn": "Mấy cầu thủ chủ lực rời đội đã làm thực lực của đội bóng suy yếu hẳn."
   },
   {
    "zh": "董事会试图通过增设副职的方式，削弱总经理的个人权力。",
    "py": "Dǒngshìhuì shìtú tōngguò zēngshè fùzhí de fāngshì, xuēruò zǒngjīnglǐ de gèrén quánlì.",
    "vn": "Hội đồng quản trị tìm cách đặt thêm chức phó để làm giảm quyền lực cá nhân của tổng giám đốc."
   }
  ],
  "colloFull": [
   {
    "zh": "削弱实力",
    "py": "xuēruò shílì",
    "vn": "làm suy yếu thực lực"
   },
   {
    "zh": "削弱权力",
    "py": "xuēruò quánlì",
    "vn": "làm giảm quyền lực"
   },
   {
    "zh": "削弱力量",
    "py": "xuēruò lìliang",
    "vn": "làm yếu sức mạnh"
   },
   {
    "zh": "削弱势力",
    "py": "xuēruò shìli",
    "vn": "làm suy thế lực"
   },
   {
    "zh": "削弱影响",
    "py": "xuēruò yǐngxiǎng",
    "vn": "làm giảm ảnh hưởng"
   }
  ],
  "patterns": [
   {
    "s": "A + 削弱（了）+ B 的 + 实力 / 权力 / 影响",
    "m": "A làm suy yếu … của B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lời đồn tuy chẳng có căn cứ gì, nhưng vô hình trung đã làm giảm uy tín của công ty.",
    "answer": "谣言虽然毫无根据，却在无形之中削弱了公司的信誉。",
    "answerPy": "Yáoyán suīrán háowú gēnjù, què zài wúxíng zhīzhōng xuēruò le gōngsī de xìnyù.",
    "note": "Kết hợp 无形之中 (điểm 4) + ôn 毫无 (顶石 Bài 10).",
    "pair": "削弱"
   },
   {
    "promptLang": "vi",
    "prompt": "Chính sách mới vừa ra, ảnh hưởng của các doanh nghiệp lớn trên thị trường lập tức bị suy giảm.",
    "answer": "新政策一出台，大企业在市场上的影响力随之被削弱了。",
    "answerPy": "Xīn zhèngcè yì chūtái, dà qǐyè zài shìchǎng shàng de yǐngxiǎnglì suízhī bèi xuēruò le.",
    "note": "随之 = theo đó (Bài 21 văn bản); bị động 被削弱.",
    "pair": "被削弱"
   }
  ]
 },
 {
  "n": 28,
  "zh": "搭售",
  "py": "dāshòu",
  "pos": "Động từ",
  "vn": "bán kèm (bắt mua kèm)",
  "hv": "đáp thụ",
  "em": "🛍️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 硬性搭配着出售 — gán ghép bắt buộc mà bán; ví dụ sách: 商店不得强行搭售滞销物品 (cửa hàng không được ép bán kèm hàng ế). 搭 = gắn kèm, 售 = bán. Trong bài: 在无线标准必要专利许可中，搭售非无线标准必要专利许可 — muốn có bằng sáng chế CẦN THIẾT thì phải mua kèm cả bằng sáng chế KHÔNG CẦN THIẾT.",
   "Tiếng Việt: “bán kèm, bán bù hàng, bắt mua kèm” — một hành vi bị pháp luật cạnh tranh nhiều nước coi là lạm dụng vị thế. Hay đi: 强行搭售, 搭售商品, 捆绑搭售, 不得搭售. Phân biệt: 搭配出售 trung tính (bán theo combo, khách được chọn); 搭售 nhấn sự ÉP BUỘC, nghĩa xấu."
  ],
  "usage": "Hay gặp: 强行搭售, 捆绑搭售, 不得搭售, 搭售商品. (từ mở rộng *)",
  "collo": [
   "强行搭售",
   "捆绑搭售",
   "不得搭售",
   "搭售保险"
  ],
  "ex_zh": "高通公司在无线标准必要专利许可中，搭售非无线标准必要专利许可。",
  "ex_py": "Gāotōng gōngsī zài wúxiàn biāozhǔn bìyào zhuānlì xǔkě zhōng, dāshòu fēi wúxiàn biāozhǔn bìyào zhuānlì xǔkě.",
  "ex_vn": "Khi cấp phép bằng sáng chế thiết yếu theo tiêu chuẩn không dây, Qualcomm bán kèm cả giấy phép bằng sáng chế không thiết yếu.",
  "exList": [
   {
    "zh": "高通公司在无线标准必要专利许可中，搭售非无线标准必要专利许可。",
    "py": "Gāotōng gōngsī zài wúxiàn biāozhǔn bìyào zhuānlì xǔkě zhōng, dāshòu fēi wúxiàn biāozhǔn bìyào zhuānlì xǔkě.",
    "vn": "Khi cấp phép bằng sáng chế thiết yếu theo tiêu chuẩn không dây, Qualcomm bán kèm cả giấy phép bằng sáng chế không thiết yếu."
   },
   {
    "zh": "有些旅行社在机票里偷偷搭售保险，顾客往往到付钱时才发现。",
    "py": "Yǒuxiē lǚxíngshè zài jīpiào lǐ tōutōu dāshòu bǎoxiǎn, gùkè wǎngwǎng dào fùqián shí cái fāxiàn.",
    "vn": "Có công ty du lịch lén bán kèm bảo hiểm vào vé máy bay, khách thường đến lúc trả tiền mới phát hiện."
   },
   {
    "zh": "电影院规定买票必须同时买爆米花，这属于强行搭售。",
    "py": "Diànyǐngyuàn guīdìng mǎipiào bìxū tóngshí mǎi bàomǐhuā, zhè shǔyú qiángxíng dāshòu.",
    "vn": "Rạp chiếu phim quy định mua vé phải mua kèm bỏng ngô, đây là ép bán kèm."
   }
  ],
  "colloFull": [
   {
    "zh": "强行搭售",
    "py": "qiángxíng dāshòu",
    "vn": "ép bán kèm"
   },
   {
    "zh": "捆绑搭售",
    "py": "kǔnbǎng dāshòu",
    "vn": "bán kèm theo gói"
   },
   {
    "zh": "不得搭售",
    "py": "bùdé dāshòu",
    "vn": "không được bán kèm"
   },
   {
    "zh": "搭售保险",
    "py": "dāshòu bǎoxiǎn",
    "vn": "bán kèm bảo hiểm"
   },
   {
    "zh": "搭售滞销物品",
    "py": "dāshòu zhìxiāo wùpǐn",
    "vn": "bán kèm hàng ế"
   }
  ],
  "patterns": [
   {
    "s": "（强行）搭售 + N",
    "m": "ép bán kèm N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mua điện thoại mà bị ép mua kèm thẻ nhớ, đúng là chuyện không đâu vào đâu.",
    "answer": "买手机还被强行搭售存储卡，真是岂有此理。",
    "answerPy": "Mǎi shǒujī hái bèi qiángxíng dāshòu cúnchǔkǎ, zhēnshì qǐyǒucǐlǐ.",
    "note": "岂有此理 = vô lý hết sức (HSK 6).",
    "pair": "强行搭售"
   },
   {
    "promptLang": "vi",
    "prompt": "Tôi thà không mua, chứ không chấp nhận kiểu bán kèm này.",
    "answer": "我宁愿不买，也不接受这种搭售。",
    "answerPy": "Wǒ nìngyuàn bù mǎi, yě bù jiēshòu zhè zhǒng dāshòu.",
    "note": "Ôn 宁愿……也…… (顶石 Bài 13).",
    "pair": "宁愿……也"
   }
  ]
 },
 {
  "n": 29,
  "zh": "捆绑",
  "py": "kǔnbǎng",
  "pos": "Động từ",
  "vn": "trói buộc, gộp chung (theo gói)",
  "hv": "khổn bảng",
  "em": "🪢",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 将两者做紧密的连接 — nối hai thứ lại thật chặt. Nghĩa gốc: trói, buộc (bằng dây). Nghĩa kinh tế: gộp hai sản phẩm / dịch vụ thành một gói, không cho tách ra (捆绑销售). Trong bài: 将专利许可与销售芯片进行捆绑，实行整体收费 — “trói” cấp phép với bán chip để thu phí gộp.",
   "Hán Việt “khổn bảng” không dùng; dịch “trói, buộc; gộp, kèm theo gói”. Khung hay gặp: 把 / 将 A 与 B 捆绑（在一起）, A 和 B 捆绑销售, 捆绑式. Cũng dùng bóng cho quan hệ: 利益捆绑 (ràng buộc lợi ích). Gần với 搭售 nhưng 捆绑 nhấn cách GỘP, 搭售 nhấn việc ÉP MUA."
  ],
  "usage": "Hay gặp: 捆绑销售, 把A与B捆绑在一起, 利益捆绑, 捆绑式. (từ mở rộng *)",
  "collo": [
   "捆绑销售",
   "把A与B捆绑在一起",
   "利益捆绑",
   "捆绑收费"
  ],
  "ex_zh": "还将专利许可与销售芯片进行捆绑，实行整体收费。",
  "ex_py": "Hái jiāng zhuānlì xǔkě yǔ xiāoshòu xīnpiàn jìnxíng kǔnbǎng, shíxíng zhěngtǐ shōufèi.",
  "ex_vn": "Còn “trói” việc cấp phép bằng sáng chế với việc bán chip để thu phí gộp.",
  "exList": [
   {
    "zh": "还将专利许可与销售芯片进行捆绑，实行整体收费。",
    "py": "Hái jiāng zhuānlì xǔkě yǔ xiāoshòu xīnpiàn jìnxíng kǔnbǎng, shíxíng zhěngtǐ shōufèi.",
    "vn": "Còn “trói” việc cấp phép bằng sáng chế với việc bán chip để thu phí gộp."
   },
   {
    "zh": "运营商把宽带和手机套餐捆绑销售，单独办宽带反而更贵。",
    "py": "Yùnyíngshāng bǎ kuāndài hé shǒujī tàocān kǔnbǎng xiāoshòu, dāndú bàn kuāndài fǎn'ér gèng guì.",
    "vn": "Nhà mạng bán gộp internet với gói cước di động, làm riêng internet ngược lại còn đắt hơn."
   },
   {
    "zh": "绑匪把人质捆绑在椅子上，然后打电话勒索赎金。",
    "py": "Bǎngfěi bǎ rénzhì kǔnbǎng zài yǐzi shàng, ránhòu dǎdiànhuà lèsuǒ shújīn.",
    "vn": "Bọn bắt cóc trói con tin vào ghế rồi gọi điện tống tiền chuộc."
   }
  ],
  "colloFull": [
   {
    "zh": "捆绑销售",
    "py": "kǔnbǎng xiāoshòu",
    "vn": "bán theo gói ghép"
   },
   {
    "zh": "把A与B捆绑在一起",
    "py": "bǎ A yǔ B kǔnbǎng zài yìqǐ",
    "vn": "trói A với B lại với nhau"
   },
   {
    "zh": "利益捆绑",
    "py": "lìyì kǔnbǎng",
    "vn": "ràng buộc lợi ích"
   },
   {
    "zh": "捆绑收费",
    "py": "kǔnbǎng shōufèi",
    "vn": "thu phí gộp"
   },
   {
    "zh": "进行捆绑",
    "py": "jìnxíng kǔnbǎng",
    "vn": "tiến hành gộp"
   }
  ],
  "patterns": [
   {
    "s": "把 / 将 A 与 B 捆绑（在一起）",
    "m": "gộp / trói A với B"
   },
   {
    "s": "A + 捆绑销售",
    "m": "bán gộp A"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Phần mềm này bị gói chung với hệ điều hành, muốn gỡ cũng không gỡ được.",
    "answer": "这个软件跟操作系统捆绑在一起，想卸载都卸载不了。",
    "answerPy": "Zhège ruǎnjiàn gēn cāozuò xìtǒng kǔnbǎng zài yìqǐ, xiǎng xièzài dōu xièzài bù liǎo.",
    "note": "V都V不了 (muốn … cũng không được).",
    "pair": "捆绑在一起"
   },
   {
    "promptLang": "vi",
    "prompt": "Một khi lợi ích của hai công ty bị ràng buộc chặt, một bên có chuyện thì bên kia cũng khó tránh khỏi liên luỵ.",
    "answer": "两家公司的利益一旦捆绑在一起，一方出事，另一方也难免受到牵连。",
    "answerPy": "Liǎng jiā gōngsī de lìyì yídàn kǔnbǎng zài yìqǐ, yì fāng chūshì, lìng yì fāng yě nánmiǎn shòudào qiānlián.",
    "note": "难免 (HSK 6) + 利益捆绑.",
    "pair": "利益捆绑"
   }
  ]
 },
 {
  "n": 30,
  "zh": "附加",
  "py": "fùjiā",
  "pos": "Động từ",
  "vn": "gắn thêm, kèm thêm, phụ thêm",
  "hv": "phụ gia",
  "em": "➕",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 附带加上；额外加上 — kèm theo thêm vào; cộng thêm ngoài phần chính; ví dụ sách: 条文后面附加两项说明. Trong bài: 在专利许可和芯片销售中附加不合理的交易条件 — gài thêm điều kiện giao dịch bất hợp lý. Ngoài động từ, còn làm định ngữ: 附加题 (câu hỏi phụ / câu điểm cộng), 附加费 (phụ phí).",
   "Hán Việt “phụ gia” — tiếng Việt “phụ gia” thường chỉ chất phụ gia thực phẩm (食品添加剂), dễ hiểu nhầm! 附加 dịch là “kèm thêm, bổ sung, phụ”. Từ điển sách (词语搭配): 附加意义 (ý nghĩa phụ), 附加题, 附加费用, 附加赛 (trận đấu phụ / play-off). Ôn: 附（上）+ N là điểm ngữ pháp ở 顶石 Bài 13 (附上明细)."
  ],
  "usage": "Hay gặp: 附加条件, 附加费用, 附加题, 附加赛, 附加意义.",
  "collo": [
   "附加条件",
   "附加费用",
   "附加题",
   "附加赛"
  ],
  "ex_zh": "此外，高通公司也对过期专利继续收费，拒绝对有竞争关系的芯片生产企业进行专利许可，还在专利许可和芯片销售中附加不合理的交易条件。",
  "ex_py": "Cǐwài, Gāotōng gōngsī yě duì guòqī zhuānlì jìxù shōufèi, jùjué duì yǒu jìngzhēng guānxi de xīnpiàn shēngchǎn qǐyè jìnxíng zhuānlì xǔkě, hái zài zhuānlì xǔkě hé xīnpiàn xiāoshòu zhōng fùjiā bù hélǐ de jiāoyì tiáojiàn.",
  "ex_vn": "Ngoài ra, Qualcomm vẫn thu phí với bằng sáng chế hết hạn, từ chối cấp phép cho doanh nghiệp chip cạnh tranh, lại còn gài thêm điều kiện giao dịch bất hợp lý vào việc cấp phép và bán chip.",
  "exList": [
   {
    "zh": "此外，高通公司也对过期专利继续收费，拒绝对有竞争关系的芯片生产企业进行专利许可，还在专利许可和芯片销售中附加不合理的交易条件。",
    "py": "Cǐwài, Gāotōng gōngsī yě duì guòqī zhuānlì jìxù shōufèi, jùjué duì yǒu jìngzhēng guānxi de xīnpiàn shēngchǎn qǐyè jìnxíng zhuānlì xǔkě, hái zài zhuānlì xǔkě hé xīnpiàn xiāoshòu zhōng fùjiā bù hélǐ de jiāoyì tiáojiàn.",
    "vn": "Ngoài ra, Qualcomm vẫn thu phí với bằng sáng chế hết hạn, từ chối cấp phép cho doanh nghiệp chip cạnh tranh, lại còn gài thêm điều kiện giao dịch bất hợp lý vào việc cấp phép và bán chip."
   },
   {
    "zh": "许多大学为了助力学生的职业发展，增设了一些提升学生就业竞争力的附加课程，比如职业训练。",
    "py": "Xǔduō dàxué wèile zhùlì xuésheng de zhíyè fāzhǎn, zēngshè le yìxiē tíshēng xuésheng jiùyè jìngzhēnglì de fùjiā kèchéng, bǐrú zhíyè xùnliàn.",
    "vn": "Nhiều trường đại học, để hỗ trợ sinh viên phát triển nghề nghiệp, đã mở thêm một số khoá học bổ trợ nâng cao năng lực cạnh tranh việc làm, ví dụ đào tạo nghề."
   },
   {
    "zh": "这道附加题实在太难了，网上竟然出现了五花八门的答案。",
    "py": "Zhè dào fùjiātí shízai tài nán le, wǎngshang jìngrán chūxiàn le wǔhuā-bāmén de dá'àn.",
    "vn": "Câu hỏi phụ này khó quá, trên mạng vậy mà xuất hiện đủ thứ đáp án muôn hình muôn vẻ."
   }
  ],
  "colloFull": [
   {
    "zh": "附加条件",
    "py": "fùjiā tiáojiàn",
    "vn": "điều kiện kèm theo"
   },
   {
    "zh": "附加费用",
    "py": "fùjiā fèiyong",
    "vn": "phụ phí"
   },
   {
    "zh": "附加题",
    "py": "fùjiātí",
    "vn": "câu hỏi phụ (điểm cộng)"
   },
   {
    "zh": "附加赛",
    "py": "fùjiāsài",
    "vn": "trận đấu phụ, play-off"
   },
   {
    "zh": "附加意义",
    "py": "fùjiā yìyì",
    "vn": "ý nghĩa phụ thêm"
   }
  ],
  "patterns": [
   {
    "s": "在 + N + 中附加 + 条件",
    "m": "gài thêm điều kiện vào …"
   },
   {
    "s": "附加 + 题 / 费 / 赛",
    "m": "câu hỏi / phí / trận … phụ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hãng hàng không thu phụ phí nhiên liệu, khiến vé rẻ cũng chẳng còn rẻ nữa.",
    "answer": "航空公司收取燃油附加费，让便宜的机票也不再便宜了。",
    "answerPy": "Hángkōng gōngsī shōuqǔ rányóu fùjiāfèi, ràng piányi de jīpiào yě bú zài piányi le.",
    "note": "不再 — ôn ……不复…… (顶石 Bài 4).",
    "pair": "附加费"
   },
   {
    "promptLang": "vi",
    "prompt": "Ông chủ đồng ý tăng lương, nhưng kèm thêm điều kiện là phải ký hợp đồng 5 năm.",
    "answer": "老板同意加薪，但附加了一个条件：必须签五年的合同。",
    "answerPy": "Lǎobǎn tóngyì jiāxīn, dàn fùjiā le yí ge tiáojiàn: bìxū qiān wǔ nián de hétong.",
    "note": "附加 + 条件; dấu hai chấm giải thích.",
    "pair": "附加条件"
   }
  ]
 },
 {
  "n": 31,
  "zh": "立案",
  "py": "lì//àn",
  "pos": "Động từ",
  "vn": "lập hồ sơ (vụ án), thụ lý",
  "hv": "lập án",
  "em": "📂",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 设立专案 — lập một hồ sơ chuyên án; ví dụ sách: 立案审查 (lập hồ sơ thẩm tra). Thuật ngữ pháp lý: cơ quan điều tra, toà án, cơ quan quản lý chính thức ghi nhận và bắt đầu xử lý một vụ việc. Trong bài: 对高通公司采取“反垄断”立案调查 — lập hồ sơ điều tra chống độc quyền với Qualcomm.",
   "Hán Việt “lập án” — tiếng Việt pháp lý nói “khởi tố vụ án” (cơ quan điều tra), “thụ lý” (toà án), “lập hồ sơ điều tra” (cơ quan hành chính). Động từ ly hợp lì//àn: 立了案. Khung: 对 + đối tượng + 立案调查 / 立案审查, 予以立案, 不予立案, 立案侦查 (lập án điều tra hình sự). Ôn: 报案 (trình báo — 顶石 Bài 13)."
  ],
  "usage": "Hay gặp: 立案调查, 立案审查, 立案侦查, 予以立案, 不予立案. (từ mở rộng *)",
  "collo": [
   "立案调查",
   "立案审查",
   "立案侦查",
   "予以立案"
  ],
  "ex_zh": "2013年11月，中国国家发改委对高通公司采取“反垄断”立案调查。",
  "ex_py": "2013 nián 11 yuè, Zhōngguó guójiā Fāgǎiwěi duì Gāotōng gōngsī cǎiqǔ “fǎn lǒngduàn” lì'àn diàochá.",
  "ex_vn": "Tháng 11 năm 2013, Uỷ ban Phát triển và Cải cách Quốc gia Trung Quốc đã lập hồ sơ điều tra “chống độc quyền” đối với Qualcomm.",
  "exList": [
   {
    "zh": "2013年11月，中国国家发改委对高通公司采取“反垄断”立案调查。",
    "py": "2013 nián 11 yuè, Zhōngguó guójiā Fāgǎiwěi duì Gāotōng gōngsī cǎiqǔ “fǎn lǒngduàn” lì'àn diàochá.",
    "vn": "Tháng 11 năm 2013, Uỷ ban Phát triển và Cải cách Quốc gia Trung Quốc đã lập hồ sơ điều tra “chống độc quyền” đối với Qualcomm."
   },
   {
    "zh": "接到报案后，警方迅速立案，三天就抓到了嫌疑人。",
    "py": "Jiēdào bào'àn hòu, jǐngfāng xùnsù lì'àn, sān tiān jiù zhuādào le xiányírén.",
    "vn": "Nhận được trình báo, cảnh sát nhanh chóng lập án, ba ngày đã bắt được nghi phạm."
   },
   {
    "zh": "由于证据不足，法院对这起起诉不予立案。",
    "py": "Yóuyú zhèngjù bùzú, fǎyuàn duì zhè qǐ qǐsù bùyǔ lì'àn.",
    "vn": "Do không đủ chứng cứ, toà án không thụ lý đơn kiện này."
   }
  ],
  "colloFull": [
   {
    "zh": "立案调查",
    "py": "lì'àn diàochá",
    "vn": "lập hồ sơ điều tra"
   },
   {
    "zh": "立案审查",
    "py": "lì'àn shěnchá",
    "vn": "lập hồ sơ thẩm tra"
   },
   {
    "zh": "立案侦查",
    "py": "lì'àn zhēnchá",
    "vn": "khởi tố điều tra"
   },
   {
    "zh": "予以立案",
    "py": "yǔyǐ lì'àn",
    "vn": "chấp nhận thụ lý"
   },
   {
    "zh": "不予立案",
    "py": "bùyǔ lì'àn",
    "vn": "không thụ lý"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 立案调查",
    "m": "lập hồ sơ điều tra N"
   },
   {
    "s": "予以 / 不予 + 立案",
    "m": "thụ lý / không thụ lý"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Vụ việc này đã được lập hồ sơ điều tra, sự thật thế nào chẳng bao lâu nữa sẽ rõ.",
    "answer": "这件事已经立案调查了，真相如何，用不了多久就会水落石出。",
    "answerPy": "Zhè jiàn shì yǐjīng lì'àn diàochá le, zhēnxiàng rúhé, yòng bu le duōjiǔ jiù huì shuǐluò-shíchū.",
    "note": "水落石出 (HSK 6) = cháy nhà ra mặt chuột, sự thật phơi bày.",
    "pair": "立案调查"
   },
   {
    "promptLang": "vi",
    "prompt": "Một khi đã lập hồ sơ thì phải điều tra cho đến cùng, không thể bỏ dở giữa chừng.",
    "answer": "一旦立了案，就要一查到底，不能一查了之。",
    "answerPy": "Yídàn lì le àn, jiù yào yì chá dàodǐ, bù néng yì chá liǎo zhī.",
    "note": "Ôn 一 + V + 了之 (顶石 Bài 8); 立了案 — tách ly hợp.",
    "pair": "立了案"
   }
  ]
 },
 {
  "n": 32,
  "zh": "路数",
  "py": "lùshù",
  "pos": "Danh từ",
  "vn": "đường đi nước bước, lối chơi, cách làm",
  "hv": "lộ số",
  "em": "♟️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 方法、手段 — phương pháp, thủ đoạn; ví dụ sách: 在实际工作中，科学家们并不总是遵循课本上的路数 (trong công việc thực tế, các nhà khoa học không phải lúc nào cũng làm theo cách trong sách giáo khoa). Trong bài: 高通公司从来玩的都是控制专利权与出卖行业技术标准的路数 — lối chơi của Qualcomm xưa nay là kiểm soát bằng sáng chế và “bán” tiêu chuẩn ngành.",
   "Hán Việt “lộ số” không dùng; dịch “lối chơi, đường đi nước bước, chiêu, bài”. Khẩu ngữ, thường đi với 玩……的路数, 摸清……的路数 (nắm rõ đường đi nước bước của …), 不按常理出牌的路数. Chú ý 数 đọc shù (thanh 4); trong khẩu ngữ đôi khi đọc nhẹ lùshu."
  ],
  "usage": "Hay gặp: 玩……的路数, 摸清路数, 老路数, 不按路数出牌. (từ mở rộng *)",
  "collo": [
   "摸清路数",
   "老路数",
   "玩……的路数",
   "不按路数出牌"
  ],
  "ex_zh": "高通公司从来玩的都是控制专利权与出卖行业技术标准的路数。",
  "ex_py": "Gāotōng gōngsī cónglái wán de dōu shì kòngzhì zhuānlìquán yǔ chūmài hángyè jìshù biāozhǔn de lùshù.",
  "ex_vn": "Lối chơi của Qualcomm xưa nay luôn là kiểm soát quyền sáng chế và “bán” tiêu chuẩn kỹ thuật của ngành.",
  "exList": [
   {
    "zh": "高通公司从来玩的都是控制专利权与出卖行业技术标准的路数。",
    "py": "Gāotōng gōngsī cónglái wán de dōu shì kòngzhì zhuānlìquán yǔ chūmài hángyè jìshù biāozhǔn de lùshù.",
    "vn": "Lối chơi của Qualcomm xưa nay luôn là kiểm soát quyền sáng chế và “bán” tiêu chuẩn kỹ thuật của ngành."
   },
   {
    "zh": "跟他打过几次交道以后，我总算摸清了他的路数。",
    "py": "Gēn tā dǎguo jǐ cì jiāodào yǐhòu, wǒ zǒngsuàn mōqīng le tā de lùshù.",
    "vn": "Giao thiệp với anh ta mấy lần, cuối cùng tôi cũng nắm được đường đi nước bước của anh ta."
   },
   {
    "zh": "还是降价促销那一套老路数，顾客早就不买账了。",
    "py": "Háishi jiàngjià cùxiāo nà yí tào lǎo lùshù, gùkè zǎojiù bù mǎizhàng le.",
    "vn": "Vẫn là cái bài cũ giảm giá khuyến mãi, khách hàng từ lâu đã chẳng mặn mà nữa."
   }
  ],
  "colloFull": [
   {
    "zh": "摸清路数",
    "py": "mōqīng lùshù",
    "vn": "nắm rõ đường đi nước bước"
   },
   {
    "zh": "老路数",
    "py": "lǎo lùshù",
    "vn": "bài cũ, chiêu cũ"
   },
   {
    "zh": "玩……的路数",
    "py": "wán…… de lùshù",
    "vn": "chơi theo lối …"
   },
   {
    "zh": "不按路数出牌",
    "py": "bú àn lùshù chūpái",
    "vn": "không đánh theo bài bản"
   },
   {
    "zh": "换个路数",
    "py": "huàn ge lùshù",
    "vn": "đổi chiêu"
   }
  ],
  "patterns": [
   {
    "s": "玩……的路数",
    "m": "chơi theo lối …"
   },
   {
    "s": "摸清 + 某人的路数",
    "m": "nắm rõ chiêu của ai"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chiêu cũ đã không còn tác dụng, chi bằng đổi cách làm.",
    "answer": "老路数已经不管用了，不如换个思路。",
    "answerPy": "Lǎo lùshù yǐjīng bù guǎnyòng le, bùrú huàn ge sīlù.",
    "note": "Ôn 与其……不如 (điểm 1) ở dạng rút gọn 不如.",
    "pair": "老路数"
   },
   {
    "promptLang": "vi",
    "prompt": "Đối thủ không đánh theo bài bản, chúng ta phải cẩn thận gấp bội.",
    "answer": "对手不按常理出牌，路数难以捉摸，我们要格外小心。",
    "answerPy": "Duìshǒu bú àn chánglǐ chūpái, lùshù nányǐ zhuōmō, wǒmen yào géwài xiǎoxīn.",
    "note": "难以捉摸 — cùng lời giải nghĩa của 微妙 (từ 7).",
    "pair": "路数"
   }
  ]
 },
 {
  "n": 33,
  "zh": "玩转",
  "py": "wánzhuǎn",
  "pos": "Động từ",
  "vn": "chơi thạo, làm chủ, “chơi” hết",
  "hv": "ngoạn chuyển",
  "em": "🎡",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 玩得好 — chơi giỏi, làm thạo; ví dụ sách: 金秋十月，让我们一起玩转南京 (tháng mười mùa thu vàng, cùng nhau “quẩy” hết Nam Kinh). Hai nghĩa: ① nắm vững, vận dụng thành thạo (玩转模式, 玩转手机); ② đi chơi cho trọn, khám phá hết (玩转南京). Trong bài: 要玩转这个模式，必须具备两点本领.",
   "Tiếng Việt: “chơi thạo, làm chủ, xoay chuyển như ý, khám phá trọn”. Từ mới, khẩu ngữ – quảng cáo, rất hay xuất hiện trên tiêu đề: 三分钟教你玩转……. Lưu ý 转 đọc zhuǎn (xoay), không phải zhuàn. Tân ngữ là kỹ năng, công cụ, mô hình, địa điểm."
  ],
  "usage": "Hay gặp: 玩转 + 模式 / 手机 / 城市, 教你玩转……, 玩得转. (từ mở rộng *)",
  "collo": [
   "玩转模式",
   "玩转手机",
   "玩转南京",
   "教你玩转……"
  ],
  "ex_zh": "要玩转这个模式，必须具备两点本领。",
  "ex_py": "Yào wánzhuǎn zhège móshì, bìxū jùbèi liǎng diǎn běnlǐng.",
  "ex_vn": "Muốn chơi thạo mô hình này phải có đủ hai bản lĩnh.",
  "exList": [
   {
    "zh": "要玩转这个模式，必须具备两点本领。",
    "py": "Yào wánzhuǎn zhège móshì, bìxū jùbèi liǎng diǎn běnlǐng.",
    "vn": "Muốn chơi thạo mô hình này phải có đủ hai bản lĩnh."
   },
   {
    "zh": "奶奶七十岁才学用智能手机，现在已经能玩转各种App了。",
    "py": "Nǎinai qīshí suì cái xué yòng zhìnéng shǒujī, xiànzài yǐjīng néng wánzhuǎn gèzhǒng App le.",
    "vn": "Bà nội bảy mươi tuổi mới học dùng điện thoại thông minh, giờ đã dùng thạo đủ loại ứng dụng."
   },
   {
    "zh": "这本旅游攻略教你三天玩转西安。",
    "py": "Zhè běn lǚyóu gōnglüè jiào nǐ sān tiān wánzhuǎn Xī'ān.",
    "vn": "Cuốn cẩm nang du lịch này chỉ bạn cách khám phá trọn Tây An trong ba ngày."
   }
  ],
  "colloFull": [
   {
    "zh": "玩转模式",
    "py": "wánzhuǎn móshì",
    "vn": "vận hành thành thạo mô hình"
   },
   {
    "zh": "玩转手机",
    "py": "wánzhuǎn shǒujī",
    "vn": "dùng thạo điện thoại"
   },
   {
    "zh": "玩转南京",
    "py": "wánzhuǎn Nánjīng",
    "vn": "khám phá trọn Nam Kinh"
   },
   {
    "zh": "教你玩转……",
    "py": "jiào nǐ wánzhuǎn……",
    "vn": "dạy bạn làm chủ …"
   },
   {
    "zh": "玩不转",
    "py": "wán bu zhuǎn",
    "vn": "không xoay xở nổi"
   }
  ],
  "patterns": [
   {
    "s": "玩转 + N（模式 / 工具 / 城市）",
    "m": "làm chủ / khám phá trọn N"
   },
   {
    "s": "玩得转 / 玩不转",
    "m": "xoay xở được / không nổi"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Không có vốn và nhân lực, mô hình này anh hoàn toàn không xoay xở nổi.",
    "answer": "没有资金和人手，这个模式你根本玩不转。",
    "answerPy": "Méiyǒu zījīn hé rénshǒu, zhège móshì nǐ gēnběn wán bu zhuǎn.",
    "note": "Dạng phủ định 玩不转.",
    "pair": "玩不转"
   },
   {
    "promptLang": "vi",
    "prompt": "Đừng nói người già, đến người trẻ cũng chưa chắc đã dùng thạo phần mềm này.",
    "answer": "别说老人，就是年轻人也未必玩得转这个软件。",
    "answerPy": "Biéshuō lǎorén, jiùshì niánqīngrén yě wèibì wán de zhuǎn zhège ruǎnjiàn.",
    "note": "Ôn 别说……，……就（是）…… (顶石 Bài 9).",
    "pair": "别说……就是"
   }
  ]
 },
 {
  "n": 34,
  "zh": "扯皮",
  "py": "chě//pí",
  "pos": "Động từ",
  "vn": "cãi cọ dây dưa, đùn đẩy",
  "hv": "xả bì",
  "em": "🧶",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 无原则地争论；争吵 — tranh cãi không theo nguyên tắc; cãi vã. Hình ảnh: hai bên “kéo da” (扯 = kéo, 皮 = da) qua lại, không ai chịu ai. Hai nghĩa thường gặp: ① cãi cọ dây dưa vô bổ; ② (công sở) đùn đẩy trách nhiệm (互相扯皮, 推诿扯皮). Trong bài: 打官司“扯皮”的能力 — tài kiện tụng, cãi lý kéo dài.",
   "Tiếng Việt: “cãi qua cãi lại, dây dưa, đùn đẩy, đá bóng trách nhiệm”. Động từ ly hợp: 扯了半天皮 (cãi nhau cả buổi). Khẩu ngữ, sắc thái chê. Trong bài để trong ngoặc kép vì dùng mỉa: năng lực “cãi” của Qualcomm."
  ],
  "usage": "Hay gặp: 互相扯皮, 推诿扯皮, 扯了半天皮, 扯皮的事. (từ mở rộng *)",
  "collo": [
   "互相扯皮",
   "推诿扯皮",
   "扯了半天皮",
   "扯皮的事"
  ],
  "ex_zh": "除了要有了不起的技术创新的本事，还要有无与伦比的打官司“扯皮”的能力。",
  "ex_py": "Chúle yào yǒu liǎobuqǐ de jìshù chuàngxīn de běnshi, hái yào yǒu wúyǔlúnbǐ de dǎguānsī “chěpí” de nénglì.",
  "ex_vn": "Ngoài tài đổi mới công nghệ phi thường, còn phải có khả năng kiện tụng, “cãi vã dây dưa” không ai bì kịp.",
  "exList": [
   {
    "zh": "除了要有了不起的技术创新的本事，还要有无与伦比的打官司“扯皮”的能力。",
    "py": "Chúle yào yǒu liǎobuqǐ de jìshù chuàngxīn de běnshi, hái yào yǒu wúyǔlúnbǐ de dǎguānsī “chěpí” de nénglì.",
    "vn": "Ngoài tài đổi mới công nghệ phi thường, còn phải có khả năng kiện tụng, “cãi vã dây dưa” không ai bì kịp."
   },
   {
    "zh": "几个部门互相扯皮，一件小事拖了三个月都没办成。",
    "py": "Jǐ ge bùmén hùxiāng chěpí, yí jiàn xiǎoshì tuō le sān ge yuè dōu méi bànchéng.",
    "vn": "Mấy phòng ban đùn đẩy nhau, một việc nhỏ kéo ba tháng vẫn chưa xong."
   },
   {
    "zh": "我没时间跟你扯皮，你就说到底赔不赔吧。",
    "py": "Wǒ méi shíjiān gēn nǐ chěpí, nǐ jiù shuōdàodǐ péi bu péi ba.",
    "vn": "Tôi không có thời gian cãi lý với anh, anh cứ nói rốt cuộc có đền hay không."
   }
  ],
  "colloFull": [
   {
    "zh": "互相扯皮",
    "py": "hùxiāng chěpí",
    "vn": "đùn đẩy nhau"
   },
   {
    "zh": "推诿扯皮",
    "py": "tuīwěi chěpí",
    "vn": "đùn đẩy dây dưa"
   },
   {
    "zh": "扯了半天皮",
    "py": "chě le bàntiān pí",
    "vn": "cãi qua cãi lại cả buổi"
   },
   {
    "zh": "扯皮的事",
    "py": "chěpí de shì",
    "vn": "chuyện cãi cọ dây dưa"
   },
   {
    "zh": "跟……扯皮",
    "py": "gēn…… chěpí",
    "vn": "cãi lý với …"
   }
  ],
  "patterns": [
   {
    "s": "A和B互相扯皮",
    "m": "A và B đùn đẩy nhau"
   },
   {
    "s": "跟 + 人 + 扯皮",
    "m": "cãi lý dây dưa với ai"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hai bên cãi qua cãi lại cả buổi, nói cho cùng chỉ vì mấy trăm đồng.",
    "answer": "双方扯了半天皮，说到底不过是为了几百块钱。",
    "answerPy": "Shuāngfāng chě le bàntiān pí, shuōdàodǐ búguò shì wèile jǐ bǎi kuài qián.",
    "note": "Ôn 说到底 (顶石 Bài 6) + 不过……而已.",
    "pair": "扯了半天皮"
   },
   {
    "promptLang": "vi",
    "prompt": "Gặp sự cố mà các phòng ban đều đùn đẩy nhau, người dân chỉ có thể kêu khổ.",
    "answer": "出了问题各部门互相扯皮，老百姓只能叫苦连天。",
    "answerPy": "Chū le wèntí gè bùmén hùxiāng chěpí, lǎobǎixìng zhǐnéng jiàokǔ-liántiān.",
    "note": "叫苦连天 (HSK 6).",
    "pair": "互相扯皮"
   }
  ]
 },
 {
  "n": 35,
  "zh": "营收",
  "py": "yíngshōu",
  "pos": "Danh từ",
  "vn": "doanh thu",
  "hv": "doanh thu",
  "em": "📊",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 营业收入 — thu nhập từ kinh doanh, viết tắt thành 营收. Trong bài: 中国市场占据高通营收及利润的半壁江山 — thị trường Trung Quốc chiếm một nửa doanh thu và lợi nhuận của Qualcomm. Thuật ngữ báo cáo tài chính.",
   "Hán Việt “doanh thu” — khớp hoàn toàn với tiếng Việt (营 = doanh, 收 = thu)! Phân biệt: 营收 (doanh thu, tổng tiền thu về) ≠ 利润 (lợi nhuận, sau khi trừ chi phí) ≠ 净利润 (lợi nhuận ròng — bài khoá: 净利润不足0.5%). Hay gặp: 营收增长, 营收下滑, 年营收, 营收突破……亿."
  ],
  "usage": "Hay gặp: 营收增长, 营收下滑, 年营收, 营收及利润, 营收突破……. (từ mở rộng *)",
  "collo": [
   "营收增长",
   "营收下滑",
   "年营收",
   "营收及利润"
  ],
  "ex_zh": "但要知道，中国市场占据高通营收及利润的半壁江山。",
  "ex_py": "Dàn yào zhīdao, Zhōngguó shìchǎng zhànjù Gāotōng yíngshōu jí lìrùn de bànbì-jiāngshān.",
  "ex_vn": "Nhưng phải biết rằng thị trường Trung Quốc chiếm tới một nửa doanh thu và lợi nhuận của Qualcomm.",
  "exList": [
   {
    "zh": "但要知道，中国市场占据高通营收及利润的半壁江山。",
    "py": "Dàn yào zhīdao, Zhōngguó shìchǎng zhànjù Gāotōng yíngshōu jí lìrùn de bànbì-jiāngshān.",
    "vn": "Nhưng phải biết rằng thị trường Trung Quốc chiếm tới một nửa doanh thu và lợi nhuận của Qualcomm."
   },
   {
    "zh": "这家公司去年营收增长了30%，利润却几乎没有变化。",
    "py": "Zhè jiā gōngsī qùnián yíngshōu zēngzhǎng le 30%, lìrùn què jīhū méiyǒu biànhuà.",
    "vn": "Năm ngoái doanh thu công ty này tăng 30%, lợi nhuận lại gần như không đổi."
   },
   {
    "zh": "受疫情影响，许多餐厅的营收比往年少了一半。",
    "py": "Shòu yìqíng yǐngxiǎng, xǔduō cāntīng de yíngshōu bǐ wǎngnián shǎo le yíbàn.",
    "vn": "Chịu ảnh hưởng của dịch bệnh, doanh thu nhiều nhà hàng giảm một nửa so với mọi năm."
   }
  ],
  "colloFull": [
   {
    "zh": "营收增长",
    "py": "yíngshōu zēngzhǎng",
    "vn": "doanh thu tăng"
   },
   {
    "zh": "营收下滑",
    "py": "yíngshōu xiàhuá",
    "vn": "doanh thu sụt giảm"
   },
   {
    "zh": "年营收",
    "py": "nián yíngshōu",
    "vn": "doanh thu năm"
   },
   {
    "zh": "营收及利润",
    "py": "yíngshōu jí lìrùn",
    "vn": "doanh thu và lợi nhuận"
   },
   {
    "zh": "营收突破百亿",
    "py": "yíngshōu tūpò bǎi yì",
    "vn": "doanh thu vượt mười tỷ"
   }
  ],
  "patterns": [
   {
    "s": "营收 + 增长 / 下滑 / 突破……",
    "m": "doanh thu tăng / giảm / vượt …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Doanh thu tăng chưa chắc đã có nghĩa là lợi nhuận cũng tăng.",
    "answer": "营收增长并不意味着利润也一定增长。",
    "answerPy": "Yíngshōu zēngzhǎng bìng bú yìwèizhe lìrùn yě yídìng zēngzhǎng.",
    "note": "Ôn 意味着 (顶石 Bài 3).",
    "pair": "意味着"
   },
   {
    "promptLang": "vi",
    "prompt": "Doanh thu năm của công ty lần đầu vượt một trăm tỷ, đây là lần đầu tiên trong lịch sử công ty.",
    "answer": "公司年营收首次突破百亿，这在公司历史上尚属首次。",
    "answerPy": "Gōngsī nián yíngshōu shǒucì tūpò bǎi yì, zhè zài gōngsī lìshǐ shàng shàngshǔ shǒucì.",
    "note": "Ôn 尚属首次 (顶石 Bài 19).",
    "pair": "尚属首次"
   }
  ]
 },
 {
  "n": 36,
  "zh": "监管",
  "py": "jiānguǎn",
  "pos": "Động từ",
  "vn": "giám sát quản lý, quản lý (nhà nước)",
  "hv": "giám quản",
  "em": "🛡️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 监视管理；监督管理 — theo dõi và quản lý; giám sát và quản lý. Thường là cơ quan nhà nước quản lý một lĩnh vực: 市场监管 (quản lý thị trường), 金融监管, 食品安全监管. Trong bài: 遭遇更严厉的监管壁垒 — vấp phải hàng rào quản lý nghiêm hơn.",
   "Hán Việt “giám quản” tiếng Việt ít dùng; nói “giám sát, quản lý, kiểm soát”. Vừa là động từ (监管市场), vừa làm danh từ / định ngữ: 加强监管, 监管部门 (cơ quan quản lý), 监管力度, 监管漏洞 (lỗ hổng quản lý — ôn 漏洞, 顶石 Bài 10)."
  ],
  "usage": "Hay gặp: 加强监管, 市场监管, 监管部门, 监管力度, 严格监管.",
  "collo": [
   "加强监管",
   "市场监管",
   "监管部门",
   "监管漏洞"
  ],
  "ex_zh": "高通最担心的问题是遭遇更严厉的监管壁垒。",
  "ex_py": "Gāotōng zuì dānxīn de wèntí shì zāoyù gèng yánlì de jiānguǎn bìlěi.",
  "ex_vn": "Điều Qualcomm lo nhất là vấp phải những hàng rào quản lý nghiêm ngặt hơn.",
  "exList": [
   {
    "zh": "高通最担心的问题是遭遇更严厉的监管壁垒。",
    "py": "Gāotōng zuì dānxīn de wèntí shì zāoyù gèng yánlì de jiānguǎn bìlěi.",
    "vn": "Điều Qualcomm lo nhất là vấp phải những hàng rào quản lý nghiêm ngặt hơn."
   },
   {
    "zh": "网络直播发展太快，监管跟不上，各种乱象层出不穷。",
    "py": "Wǎngluò zhíbō fāzhǎn tài kuài, jiānguǎn gēn bu shàng, gèzhǒng luànxiàng céngchū-bùqióng.",
    "vn": "Livestream phát triển quá nhanh, quản lý theo không kịp, đủ loại hỗn loạn xuất hiện liên tiếp."
   },
   {
    "zh": "食品安全关系到每个人的健康，必须严格监管。",
    "py": "Shípǐn ānquán guānxi dào měi ge rén de jiànkāng, bìxū yángé jiānguǎn.",
    "vn": "An toàn thực phẩm liên quan đến sức khoẻ mỗi người, phải giám sát chặt chẽ."
   }
  ],
  "colloFull": [
   {
    "zh": "加强监管",
    "py": "jiāqiáng jiānguǎn",
    "vn": "tăng cường quản lý"
   },
   {
    "zh": "市场监管",
    "py": "shìchǎng jiānguǎn",
    "vn": "quản lý thị trường"
   },
   {
    "zh": "监管部门",
    "py": "jiānguǎn bùmén",
    "vn": "cơ quan quản lý"
   },
   {
    "zh": "监管漏洞",
    "py": "jiānguǎn lòudòng",
    "vn": "lỗ hổng quản lý"
   },
   {
    "zh": "严格监管",
    "py": "yángé jiānguǎn",
    "vn": "giám sát chặt chẽ"
   }
  ],
  "patterns": [
   {
    "s": "加强 / 严格 + 监管",
    "m": "tăng cường / giám sát chặt"
   },
   {
    "s": "监管 + 部门 / 力度 / 漏洞",
    "m": "cơ quan / mức độ / lỗ hổng quản lý"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nếu quản lý không đến nơi đến chốn, luật có tốt đến đâu cũng chỉ là trên giấy.",
    "answer": "如果监管不到位，法律再好也只是一纸空文。",
    "answerPy": "Rúguǒ jiānguǎn bú dàowèi, fǎlǜ zài hǎo yě zhǐshì yì zhǐ kōngwén.",
    "note": "一纸空文 = văn bản suông (HSK 6).",
    "pair": "监管"
   },
   {
    "promptLang": "vi",
    "prompt": "Chính vì có lỗ hổng quản lý, một số doanh nghiệp mới dám làm càn không kiêng nể gì.",
    "answer": "正是因为存在监管漏洞，一些企业才敢肆无忌惮。",
    "answerPy": "Zhèng shì yīnwèi cúnzài jiānguǎn lòudòng, yìxiē qǐyè cái gǎn sìwújìdàn.",
    "note": "Ôn 肆无忌惮 (顶石 Bài 16).",
    "pair": "监管漏洞"
   }
  ]
 },
 {
  "n": 37,
  "zh": "乖乖",
  "py": "guāiguāi",
  "pos": "Tính từ",
  "vn": "ngoan ngoãn, răm rắp",
  "hv": "quai quai",
  "em": "🐱",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 顺从；听话；老老实实 — thuận theo, nghe lời, thật thà; ví dụ sách: 孩子们都乖乖地坐着听阿姨讲故事. Trong bài: 高通这才转变了应对策略，乖乖认罚 — Qualcomm lúc ấy mới ngoan ngoãn chịu phạt (giọng hơi châm biếm: kẻ mạnh cũng phải cúi đầu).",
   "Hay làm trạng ngữ: 乖乖（地）+ V = ngoan ngoãn làm (thường là bị ép, không còn cách nào khác): 乖乖认错, 乖乖交出, 乖乖听话. Khẩu ngữ. Dùng với người lớn / tổ chức thì mang ý mỉa nhẹ “ngoan ngoãn răm rắp”. Còn là tiếng gọi yêu trẻ con: 乖乖，别哭了 (cục cưng ơi, đừng khóc)."
  ],
  "usage": "Hay gặp: 乖乖地坐着, 乖乖认罚, 乖乖听话, 乖乖交出. (từ mở rộng *)",
  "collo": [
   "乖乖认罚",
   "乖乖听话",
   "乖乖地坐着",
   "乖乖交出"
  ],
  "ex_zh": "两害相权取其轻，高通这才转变了应对策略，乖乖认罚。",
  "ex_py": "Liǎng hài xiāng quán qǔ qí qīng, Gāotōng zhè cái zhuǎnbiàn le yìngduì cèlüè, guāiguāi rènfá.",
  "ex_vn": "Hai cái hại thì chọn cái nhẹ hơn, lúc ấy Qualcomm mới chuyển hướng chiến lược ứng phó, ngoan ngoãn chịu phạt.",
  "exList": [
   {
    "zh": "两害相权取其轻，高通这才转变了应对策略，乖乖认罚。",
    "py": "Liǎng hài xiāng quán qǔ qí qīng, Gāotōng zhè cái zhuǎnbiàn le yìngduì cèlüè, guāiguāi rènfá.",
    "vn": "Hai cái hại thì chọn cái nhẹ hơn, lúc ấy Qualcomm mới chuyển hướng chiến lược ứng phó, ngoan ngoãn chịu phạt."
   },
   {
    "zh": "警察一亮出证据，他只好乖乖承认了。",
    "py": "Jǐngchá yí liàngchū zhèngjù, tā zhǐhǎo guāiguāi chéngrèn le.",
    "vn": "Cảnh sát vừa đưa bằng chứng ra, hắn đành ngoan ngoãn thừa nhận."
   },
   {
    "zh": "一听说要去游乐园，儿子立刻乖乖地把作业写完了。",
    "py": "Yì tīngshuō yào qù yóulèyuán, érzi lìkè guāiguāi de bǎ zuòyè xiěwán le.",
    "vn": "Vừa nghe nói được đi khu vui chơi, con trai lập tức ngoan ngoãn làm xong bài tập."
   }
  ],
  "colloFull": [
   {
    "zh": "乖乖认罚",
    "py": "guāiguāi rènfá",
    "vn": "ngoan ngoãn chịu phạt"
   },
   {
    "zh": "乖乖听话",
    "py": "guāiguāi tīnghuà",
    "vn": "ngoan ngoãn nghe lời"
   },
   {
    "zh": "乖乖地坐着",
    "py": "guāiguāi de zuòzhe",
    "vn": "ngồi ngoan"
   },
   {
    "zh": "乖乖交出",
    "py": "guāiguāi jiāochū",
    "vn": "ngoan ngoãn giao nộp"
   },
   {
    "zh": "乖乖认错",
    "py": "guāiguāi rèncuò",
    "vn": "ngoan ngoãn nhận lỗi"
   }
  ],
  "patterns": [
   {
    "s": "乖乖（地）+ V",
    "m": "ngoan ngoãn làm …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bằng chứng rành rành, hắn không thể không ngoan ngoãn nhận tội.",
    "answer": "证据摆在眼前，他不得不乖乖认罪。",
    "answerPy": "Zhèngjù bǎi zài yǎnqián, tā bùdébù guāiguāi rènzuì.",
    "note": "明摆着 (顶石 Bài 22) nghĩa gần 证据摆在眼前.",
    "pair": "乖乖认罪"
   },
   {
    "promptLang": "vi",
    "prompt": "Đừng tưởng ông lớn là không sợ gì, cơ quan quản lý vừa ra tay, họ cũng phải ngoan ngoãn chấn chỉnh.",
    "answer": "别以为巨头就天不怕地不怕，监管部门一出手，他们也只能乖乖整改。",
    "answerPy": "Bié yǐwéi jùtóu jiù tiān bú pà dì bú pà, jiānguǎn bùmén yì chūshǒu, tāmen yě zhǐnéng guāiguāi zhěnggǎi.",
    "note": "Kết hợp từ 36 监管 và từ 42 整改.",
    "pair": "乖乖整改"
   }
  ]
 },
 {
  "n": 38,
  "zh": "认罚",
  "py": "rèn//fá",
  "pos": "Động từ",
  "vn": "chịu phạt, chấp nhận bị phạt",
  "hv": "nhận phạt",
  "em": "🙇",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 同意受罚 — đồng ý chịu phạt; ví dụ sách: 情愿认罚 (cam tâm chịu phạt). Trong bài: 乖乖认罚 — chấp nhận nộp phạt 6,088 tỷ tệ.",
   "Tiếng Việt: “chịu phạt, nhận phạt”. Động từ ly hợp rèn//fá: 认了罚. Cặp hay gặp: 认罪认罚 (nhận tội và chấp nhận hình phạt — thuật ngữ tố tụng hình sự Trung Quốc), 认错认罚. Gần nghĩa: 受罚 (bị phạt — bị động), còn 认罚 nhấn THÁI ĐỘ chấp nhận."
  ],
  "usage": "Hay gặp: 乖乖认罚, 情愿认罚, 认罪认罚, 认错认罚. (từ mở rộng *)",
  "collo": [
   "乖乖认罚",
   "情愿认罚",
   "认罪认罚",
   "认错认罚"
  ],
  "ex_zh": "高通这才转变了应对策略，乖乖认罚。",
  "ex_py": "Gāotōng zhè cái zhuǎnbiàn le yìngduì cèlüè, guāiguāi rènfá.",
  "ex_vn": "Lúc ấy Qualcomm mới chuyển hướng chiến lược ứng phó, ngoan ngoãn chịu phạt.",
  "exList": [
   {
    "zh": "高通这才转变了应对策略，乖乖认罚。",
    "py": "Gāotōng zhè cái zhuǎnbiàn le yìngduì cèlüè, guāiguāi rènfá.",
    "vn": "Lúc ấy Qualcomm mới chuyển hướng chiến lược ứng phó, ngoan ngoãn chịu phạt."
   },
   {
    "zh": "是我违反了规定，我情愿认罚。",
    "py": "Shì wǒ wéifǎn le guīdìng, wǒ qíngyuàn rènfá.",
    "vn": "Là tôi vi phạm quy định, tôi cam tâm chịu phạt."
   },
   {
    "zh": "他闯了红灯，被交警拦下后，只好认了罚。",
    "py": "Tā chuǎng le hóngdēng, bèi jiāojǐng lánxià hòu, zhǐhǎo rèn le fá.",
    "vn": "Anh ta vượt đèn đỏ, bị cảnh sát giao thông chặn lại thì đành chịu phạt."
   }
  ],
  "colloFull": [
   {
    "zh": "乖乖认罚",
    "py": "guāiguāi rènfá",
    "vn": "ngoan ngoãn chịu phạt"
   },
   {
    "zh": "情愿认罚",
    "py": "qíngyuàn rènfá",
    "vn": "cam tâm chịu phạt"
   },
   {
    "zh": "认罪认罚",
    "py": "rènzuì rènfá",
    "vn": "nhận tội và chịu phạt"
   },
   {
    "zh": "认错认罚",
    "py": "rèncuò rènfá",
    "vn": "nhận lỗi chịu phạt"
   },
   {
    "zh": "认了罚",
    "py": "rèn le fá",
    "vn": "đã chịu phạt"
   }
  ],
  "patterns": [
   {
    "s": "（情愿 / 乖乖）认罚",
    "m": "chịu phạt"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sai thì phải nhận, bị phạt thì phải chịu — đó là lẽ đương nhiên.",
    "answer": "错了就要认，该罚就要认罚，这是理所当然的。",
    "answerPy": "Cuò le jiù yào rèn, gāi fá jiù yào rènfá, zhè shì lǐsuǒdāngrán de.",
    "note": "Ôn 理所当然 (顶石 Bài 14).",
    "pair": "认罚"
   },
   {
    "promptLang": "vi",
    "prompt": "Thay vì cãi lý với cảnh sát giao thông, chi bằng nhận phạt luôn rồi về sớm.",
    "answer": "与其跟交警扯皮，不如痛快地认罚，早点儿回家。",
    "answerPy": "Yǔqí gēn jiāojǐng chěpí, bùrú tòngkuài de rènfá, zǎodiǎnr huíjiā.",
    "note": "与其……不如 (điểm 1) + 扯皮 (từ 34).",
    "pair": "认罚"
   }
  ]
 },
 {
  "n": 39,
  "zh": "有余",
  "py": "yǒuyú",
  "pos": "Động từ",
  "vn": "có dư, hơn (… có lẻ)",
  "hv": "hữu dư",
  "em": "➕",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 有剩余；超过足够的程度 — còn thừa; vượt quá mức đủ. Hai cách dùng: ① sau số lượng thời gian / số đếm = “hơn, có lẻ”: 一年有余 (hơn một năm), 三十有余 (ngoài ba mươi tuổi); ② vị ngữ = dư dả: 绰绰有余 (thừa sức, dư dả), 年年有余 (năm nào cũng dư — câu chúc Tết). Trong bài: 历时一年有余 = kéo dài hơn một năm.",
   "Hán Việt “hữu dư” — tiếng Việt có “dư”, “có dư”, “hơn”. Văn viết; khẩu ngữ nói 一年多. Lưu ý trật tự: 一年有余 (số + 有余), không nói ×有余一年. Câu chúc Tết 年年有余 chơi chữ 余 – 鱼 (yú), vì thế Tết hay treo tranh cá."
  ],
  "usage": "Hay gặp: 一年有余, 十年有余, 绰绰有余, 年年有余, 游刃有余. (từ mở rộng *)",
  "collo": [
   "一年有余",
   "绰绰有余",
   "年年有余",
   "游刃有余"
  ],
  "ex_zh": "历时一年有余的高通反垄断案，中国发改委对其开出了中国反垄断历史上金额最大的罚单60.88亿元。",
  "ex_py": "Lìshí yì nián yǒuyú de Gāotōng fǎn lǒngduàn àn, Zhōngguó Fāgǎiwěi duì qí kāichū le Zhōngguó fǎn lǒngduàn lìshǐ shàng jīn'é zuìdà de fádān 60.88 yì yuán.",
  "ex_vn": "Vụ án chống độc quyền Qualcomm kéo dài hơn một năm, NDRC đã ra phiếu phạt 6,088 tỷ tệ — lớn nhất trong lịch sử chống độc quyền Trung Quốc.",
  "exList": [
   {
    "zh": "历时一年有余的高通反垄断案，中国发改委对其开出了中国反垄断历史上金额最大的罚单60.88亿元。",
    "py": "Lìshí yì nián yǒuyú de Gāotōng fǎn lǒngduàn àn, Zhōngguó Fāgǎiwěi duì qí kāichū le Zhōngguó fǎn lǒngduàn lìshǐ shàng jīn'é zuìdà de fádān 60.88 yì yuán.",
    "vn": "Vụ án chống độc quyền Qualcomm kéo dài hơn một năm, NDRC đã ra phiếu phạt 6,088 tỷ tệ — lớn nhất trong lịch sử chống độc quyền Trung Quốc."
   },
   {
    "zh": "这点儿小事交给他办，绰绰有余。",
    "py": "Zhè diǎnr xiǎoshì jiāogěi tā bàn, chuòchuò-yǒuyú.",
    "vn": "Việc nhỏ cỏn con này giao cho anh ấy làm thì dư sức."
   },
   {
    "zh": "他在这家公司工作了十年有余，对每个部门都了如指掌。",
    "py": "Tā zài zhè jiā gōngsī gōngzuò le shí nián yǒuyú, duì měi ge bùmén dōu liǎorú-zhǐzhǎng.",
    "vn": "Anh ấy làm ở công ty này hơn mười năm, rõ từng phòng ban như lòng bàn tay."
   }
  ],
  "colloFull": [
   {
    "zh": "一年有余",
    "py": "yì nián yǒuyú",
    "vn": "hơn một năm"
   },
   {
    "zh": "绰绰有余",
    "py": "chuòchuò-yǒuyú",
    "vn": "dư sức, thừa đủ"
   },
   {
    "zh": "年年有余",
    "py": "niánnián yǒuyú",
    "vn": "năm năm dư dả"
   },
   {
    "zh": "游刃有余",
    "py": "yóurèn-yǒuyú",
    "vn": "làm việc thành thạo, dư sức"
   },
   {
    "zh": "三十有余",
    "py": "sānshí yǒuyú",
    "vn": "ngoài ba mươi"
   }
  ],
  "patterns": [
   {
    "s": "thời gian / số lượng + 有余",
    "m": "hơn …, … có lẻ"
   },
   {
    "s": "绰绰有余 / 游刃有余",
    "m": "dư sức"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cuộc đàm phán kéo dài hơn nửa năm, cuối cùng hai bên cũng đạt được thoả thuận.",
    "answer": "这场谈判历时半年有余，双方终于达成了协议。",
    "answerPy": "Zhè chǎng tánpàn lìshí bàn nián yǒuyú, shuāngfāng zhōngyú dáchéng le xiéyì.",
    "note": "历时 + thời gian + 有余 — cùng khung với bài khoá.",
    "pair": "历时半年有余"
   },
   {
    "promptLang": "vi",
    "prompt": "Với năng lực của cô ấy, làm trưởng phòng là dư sức.",
    "answer": "以她的能力，当个部门经理绰绰有余。",
    "answerPy": "Yǐ tā de nénglì, dāng ge bùmén jīnglǐ chuòchuò-yǒuyú.",
    "note": "以……的能力 (dựa vào năng lực).",
    "pair": "绰绰有余"
   }
  ]
 },
 {
  "n": 40,
  "zh": "罚单",
  "py": "fádān",
  "pos": "Danh từ",
  "vn": "giấy phạt, biên lai phạt, quyết định xử phạt",
  "hv": "phạt đơn",
  "em": "🧾",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 罚款的通知单 — giấy báo nộp tiền phạt; ví dụ sách: 交通违规罚单 (giấy phạt vi phạm giao thông). Trong bài: 开出了……金额最大的罚单60.88亿元 — ra quyết định phạt lớn nhất.",
   "Tiếng Việt: “giấy phạt, biên bản phạt, quyết định xử phạt”. Động từ đi kèm: 开罚单 (ra giấy phạt — chủ thể là cơ quan, cảnh sát), 收到罚单 (nhận giấy phạt), 吃罚单 (khẩu ngữ: bị phạt), 一张罚单. Báo chí kinh tế: 开出天价罚单 (ra án phạt khủng)."
  ],
  "usage": "Hay gặp: 开罚单, 收到罚单, 一张罚单, 开出……罚单, 天价罚单. (từ mở rộng *)",
  "collo": [
   "开罚单",
   "收到罚单",
   "一张罚单",
   "天价罚单"
  ],
  "ex_zh": "中国发改委对其开出了中国反垄断历史上金额最大的罚单60.88亿元，并责令其全面整改。",
  "ex_py": "Zhōngguó Fāgǎiwěi duì qí kāichū le Zhōngguó fǎn lǒngduàn lìshǐ shàng jīn'é zuìdà de fádān 60.88 yì yuán, bìng zélìng qí quánmiàn zhěnggǎi.",
  "ex_vn": "NDRC đã ra cho hãng tấm phiếu phạt 6,088 tỷ tệ — lớn nhất lịch sử chống độc quyền Trung Quốc — đồng thời buộc hãng chấn chỉnh toàn diện.",
  "exList": [
   {
    "zh": "中国发改委对其开出了中国反垄断历史上金额最大的罚单60.88亿元，并责令其全面整改。",
    "py": "Zhōngguó Fāgǎiwěi duì qí kāichū le Zhōngguó fǎn lǒngduàn lìshǐ shàng jīn'é zuìdà de fádān 60.88 yì yuán, bìng zélìng qí quánmiàn zhěnggǎi.",
    "vn": "NDRC đã ra cho hãng tấm phiếu phạt 6,088 tỷ tệ — lớn nhất lịch sử chống độc quyền Trung Quốc — đồng thời buộc hãng chấn chỉnh toàn diện."
   },
   {
    "zh": "他乱停车，回来一看，车窗上贴着一张罚单。",
    "py": "Tā luàn tíngchē, huílai yí kàn, chēchuāng shàng tiēzhe yì zhāng fádān.",
    "vn": "Anh ta đỗ xe bừa bãi, quay lại thì thấy trên kính xe dán một tờ giấy phạt."
   },
   {
    "zh": "这家网购平台因为“二选一”被监管部门开出了天价罚单。",
    "py": "Zhè jiā wǎnggòu píngtái yīnwèi “èr xuǎn yī” bèi jiānguǎn bùmén kāichū le tiānjià fádān.",
    "vn": "Nền tảng mua sắm trực tuyến này vì ép “chọn một trong hai” mà bị cơ quan quản lý ra án phạt khủng."
   }
  ],
  "colloFull": [
   {
    "zh": "开罚单",
    "py": "kāi fádān",
    "vn": "ra giấy phạt"
   },
   {
    "zh": "收到罚单",
    "py": "shōudào fádān",
    "vn": "nhận giấy phạt"
   },
   {
    "zh": "一张罚单",
    "py": "yì zhāng fádān",
    "vn": "một tờ giấy phạt"
   },
   {
    "zh": "天价罚单",
    "py": "tiānjià fádān",
    "vn": "án phạt khủng"
   },
   {
    "zh": "交通违规罚单",
    "py": "jiāotōng wéiguī fádān",
    "vn": "giấy phạt vi phạm giao thông"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 开（出）罚单",
    "m": "ra giấy phạt cho N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Giấy phạt chỉ là cảnh cáo, quan trọng là có thật sự sửa đổi hay không.",
    "answer": "罚单只是警告，关键在于能否真正整改。",
    "answerPy": "Fádān zhǐshì jǐnggào, guānjiàn zàiyú néngfǒu zhēnzhèng zhěnggǎi.",
    "note": "在于 (HSK 6); 能否 = có … hay không.",
    "pair": "罚单"
   },
   {
    "promptLang": "vi",
    "prompt": "Khoản phạt mấy trăm đồng đối với công ty lớn như vậy chẳng thấm vào đâu.",
    "answer": "区区几百块的罚单，对这么大的公司来说根本不算什么。",
    "answerPy": "Qūqū jǐ bǎi kuài de fádān, duì zhème dà de gōngsī láishuō gēnběn bú suàn shénme.",
    "note": "Ôn 区区 (顶石 Bài 8).",
    "pair": "区区"
   }
  ]
 },
 {
  "n": 41,
  "zh": "责令",
  "py": "zélìng",
  "pos": "Động từ",
  "vn": "ra lệnh buộc (phải làm), yêu cầu buộc",
  "hv": "trách lệnh",
  "em": "📣",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 命令（某人或某机构）负责做成某事 — ra lệnh cho (ai, cơ quan nào) chịu trách nhiệm làm xong việc gì. 责 = trách nhiệm, đòi hỏi; 令 = lệnh. Ngôn ngữ hành chính – pháp luật: chủ thể là CƠ QUAN có thẩm quyền (chính phủ, toà án, cơ quan quản lý). Trong bài: 并责令其全面整改.",
   "Tiếng Việt: “buộc, yêu cầu buộc phải, ra lệnh cho … phải”. Khung: 责令 + đối tượng + V: 责令停业整顿 (buộc đình chỉ kinh doanh để chấn chỉnh), 责令改正, 责令赔偿. Không dùng cho thầy cô, cha mẹ — xem câu 单项选择 6: thầy giáo “đôn đốc” học sinh ôn bài phải dùng 督促, không dùng 责令."
  ],
  "usage": "Hay gặp: 责令整改, 责令停业, 责令改正, 责令赔偿, 责令其……. (từ mở rộng *)",
  "collo": [
   "责令整改",
   "责令停业",
   "责令改正",
   "责令赔偿"
  ],
  "ex_zh": "中国发改委对其开出了中国反垄断历史上金额最大的罚单60.88亿元，并责令其全面整改。",
  "ex_py": "Zhōngguó Fāgǎiwěi duì qí kāichū le Zhōngguó fǎn lǒngduàn lìshǐ shàng jīn'é zuìdà de fádān 60.88 yì yuán, bìng zélìng qí quánmiàn zhěnggǎi.",
  "ex_vn": "NDRC đã ra phiếu phạt 6,088 tỷ tệ — lớn nhất lịch sử chống độc quyền Trung Quốc — và buộc hãng chấn chỉnh toàn diện.",
  "exList": [
   {
    "zh": "中国发改委对其开出了中国反垄断历史上金额最大的罚单60.88亿元，并责令其全面整改。",
    "py": "Zhōngguó Fāgǎiwěi duì qí kāichū le Zhōngguó fǎn lǒngduàn lìshǐ shàng jīn'é zuìdà de fádān 60.88 yì yuán, bìng zélìng qí quánmiàn zhěnggǎi.",
    "vn": "NDRC đã ra phiếu phạt 6,088 tỷ tệ — lớn nhất lịch sử chống độc quyền Trung Quốc — và buộc hãng chấn chỉnh toàn diện."
   },
   {
    "zh": "这家餐馆卫生不合格，被有关部门责令停业整顿。",
    "py": "Zhè jiā cānguǎn wèishēng bù hégé, bèi yǒuguān bùmén zélìng tíngyè zhěngdùn.",
    "vn": "Quán ăn này vệ sinh không đạt, bị cơ quan hữu quan buộc ngừng kinh doanh để chấn chỉnh."
   },
   {
    "zh": "法院判决被告赔礼道歉，并责令其删除侵权内容。",
    "py": "Fǎyuàn pànjué bèigào péilǐ dàoqiàn, bìng zélìng qí shānchú qīnquán nèiróng.",
    "vn": "Toà án tuyên bị đơn phải xin lỗi, đồng thời buộc xoá nội dung xâm phạm quyền."
   }
  ],
  "colloFull": [
   {
    "zh": "责令整改",
    "py": "zélìng zhěnggǎi",
    "vn": "buộc chấn chỉnh"
   },
   {
    "zh": "责令停业",
    "py": "zélìng tíngyè",
    "vn": "buộc tạm ngừng kinh doanh"
   },
   {
    "zh": "责令改正",
    "py": "zélìng gǎizhèng",
    "vn": "buộc sửa sai"
   },
   {
    "zh": "责令赔偿",
    "py": "zélìng péicháng",
    "vn": "buộc bồi thường"
   },
   {
    "zh": "责令其限期整改",
    "py": "zélìng qí xiànqī zhěnggǎi",
    "vn": "buộc chấn chỉnh trong thời hạn"
   }
  ],
  "patterns": [
   {
    "s": "（cơ quan）+ 责令 + N + V",
    "m": "buộc N phải …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhà máy xả nước thải trái phép, đã bị buộc ngừng sản xuất để chấn chỉnh trong thời hạn.",
    "answer": "工厂违法排放污水，已被责令限期停产整改。",
    "answerPy": "Gōngchǎng wéifǎ páifàng wūshuǐ, yǐ bèi zélìng xiànqī tíngchǎn zhěnggǎi.",
    "note": "被责令 + V (bị buộc phải …).",
    "pair": "被责令"
   },
   {
    "promptLang": "vi",
    "prompt": "Cơ quan quản lý buộc nền tảng bãi bỏ ngay những điều khoản bá vương kia.",
    "answer": "监管部门责令平台立即取消那些霸王条款。",
    "answerPy": "Jiānguǎn bùmén zélìng píngtái lìjí qǔxiāo nàxiē bàwáng tiáokuǎn.",
    "note": "Kết hợp từ 16 霸王条款 và từ 36 监管.",
    "pair": "责令"
   }
  ]
 },
 {
  "n": 42,
  "zh": "整改",
  "py": "zhěnggǎi",
  "pos": "Động từ",
  "vn": "chấn chỉnh, chỉnh đốn và sửa đổi",
  "hv": "chỉnh cải",
  "em": "🔧",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 整顿并改进；整顿并改革 — chỉnh đốn và cải tiến / cải cách; ví dụ sách: 整改措施. Thường là sửa sai theo yêu cầu của cấp trên / cơ quan quản lý sau khi bị phát hiện vi phạm. Trong bài: 责令其全面整改, 即使整改之后…….",
   "Hán Việt “chỉnh cải” không dùng; tiếng Việt hành chính: “chấn chỉnh, khắc phục, chỉnh đốn”. Hay gặp: 限期整改 (chấn chỉnh trong thời hạn), 整改措施, 整改到位, 停业整改, 全面整改. Văn hành chính – báo chí."
  ],
  "usage": "Hay gặp: 全面整改, 限期整改, 整改措施, 整改到位, 停业整改. (từ mở rộng *)",
  "collo": [
   "全面整改",
   "限期整改",
   "整改措施",
   "整改到位"
  ],
  "ex_zh": "即使整改之后，小企业仍摆脱不了“被欺负”的命运。",
  "ex_py": "Jíshǐ zhěnggǎi zhīhòu, xiǎo qǐyè réng bǎituō bù liǎo “bèi qīfu” de mìngyùn.",
  "ex_vn": "Ngay cả sau khi chấn chỉnh, doanh nghiệp nhỏ vẫn không thoát khỏi số phận “bị bắt nạt”.",
  "exList": [
   {
    "zh": "即使整改之后，小企业仍摆脱不了“被欺负”的命运。",
    "py": "Jíshǐ zhěnggǎi zhīhòu, xiǎo qǐyè réng bǎituō bù liǎo “bèi qīfu” de mìngyùn.",
    "vn": "Ngay cả sau khi chấn chỉnh, doanh nghiệp nhỏ vẫn không thoát khỏi số phận “bị bắt nạt”."
   },
   {
    "zh": "检查组发现了十几处安全隐患，要求工厂一个月内整改到位。",
    "py": "Jiǎncházǔ fāxiàn le shíjǐ chù ānquán yǐnhuàn, yāoqiú gōngchǎng yí ge yuè nèi zhěnggǎi dàowèi.",
    "vn": "Đoàn kiểm tra phát hiện hơn chục chỗ có nguy cơ mất an toàn, yêu cầu nhà máy chấn chỉnh triệt để trong vòng một tháng."
   },
   {
    "zh": "学校针对家长反映的问题，制定了一系列整改措施。",
    "py": "Xuéxiào zhēnduì jiāzhǎng fǎnyìng de wèntí, zhìdìng le yíxìliè zhěnggǎi cuòshī.",
    "vn": "Trước những vấn đề phụ huynh phản ánh, nhà trường đã đề ra một loạt biện pháp khắc phục."
   }
  ],
  "colloFull": [
   {
    "zh": "全面整改",
    "py": "quánmiàn zhěnggǎi",
    "vn": "chấn chỉnh toàn diện"
   },
   {
    "zh": "限期整改",
    "py": "xiànqī zhěnggǎi",
    "vn": "chấn chỉnh trong thời hạn"
   },
   {
    "zh": "整改措施",
    "py": "zhěnggǎi cuòshī",
    "vn": "biện pháp khắc phục"
   },
   {
    "zh": "整改到位",
    "py": "zhěnggǎi dàowèi",
    "vn": "chấn chỉnh triệt để"
   },
   {
    "zh": "停业整改",
    "py": "tíngyè zhěnggǎi",
    "vn": "ngừng kinh doanh để chấn chỉnh"
   }
  ],
  "patterns": [
   {
    "s": "限期 / 全面 + 整改",
    "m": "chấn chỉnh trong thời hạn / toàn diện"
   },
   {
    "s": "整改 + 到位",
    "m": "chấn chỉnh triệt để"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chấn chỉnh không thể chỉ làm cho có, phải đưa biện pháp thực sự vào cuộc sống.",
    "answer": "整改不能只是走过场，要把措施落到实处。",
    "answerPy": "Zhěnggǎi bù néng zhǐshì zǒu guòchǎng, yào bǎ cuòshī luòdào shíchù.",
    "note": "Ôn 将（把）……落到实处 (顶石 Bài 22).",
    "pair": "落到实处"
   },
   {
    "promptLang": "vi",
    "prompt": "Bị phạt rồi lại chẳng chấn chỉnh gì cả, thế thì khoản phạt còn có ý nghĩa gì nữa?",
    "answer": "罚了款却不整改，那罚单还有什么意义呢？",
    "answerPy": "Fá le kuǎn què bù zhěnggǎi, nà fádān hái yǒu shénme yìyì ne?",
    "note": "Câu hỏi tu từ; kết hợp từ 40 罚单.",
    "pair": "整改"
   }
  ]
 },
 {
  "n": 43,
  "zh": "顶多",
  "py": "dǐngduō",
  "pos": "Phó từ",
  "vn": "cùng lắm, nhiều nhất là",
  "hv": "đỉnh đa",
  "em": "🔝",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 表示最大的限度。多用于口语 — chỉ mức giới hạn lớn nhất; dùng nhiều trong khẩu ngữ. 顶 = đỉnh, chạm trần → “nhiều đến đỉnh cũng chỉ …”. Trong bài: 顶多就是敲山震虎 — cùng lắm chỉ là đánh động (xem điểm ngữ pháp 5).",
   "Hán Việt “đỉnh đa” không dùng; tiếng Việt: “cùng lắm, nhiều lắm thì, tối đa”. Đứng trước động từ / số lượng: 顶多 + V / số lượng / 是…… / 就是……. Hàm ý người nói đánh giá THẤP (không nhiều, không nghiêm trọng như tưởng). Đồng nghĩa: 最多, 至多 (văn viết). Trái nghĩa: 至少 / 起码 (ít nhất)."
  ],
  "usage": "Hay gặp: 顶多 + số lượng, 顶多就是……, 顶多……而已.",
  "collo": [
   "顶多十分钟",
   "顶多就是……",
   "顶多……而已",
   "顶多算……"
  ],
  "ex_zh": "然而反垄断案并没有给高通带来什么实质性的影响，顶多就是敲山震虎。",
  "ex_py": "Rán'ér fǎn lǒngduàn àn bìng méiyǒu gěi Gāotōng dàilái shénme shízhìxìng de yǐngxiǎng, dǐngduō jiùshì qiāoshān-zhènhǔ.",
  "ex_vn": "Thế nhưng vụ án chống độc quyền không gây ra ảnh hưởng thực chất nào cho Qualcomm, cùng lắm chỉ là “gõ núi cho hổ sợ”.",
  "exList": [
   {
    "zh": "然而反垄断案并没有给高通带来什么实质性的影响，顶多就是敲山震虎。",
    "py": "Rán'ér fǎn lǒngduàn àn bìng méiyǒu gěi Gāotōng dàilái shénme shízhìxìng de yǐngxiǎng, dǐngduō jiùshì qiāoshān-zhènhǔ.",
    "vn": "Thế nhưng vụ án chống độc quyền không gây ra ảnh hưởng thực chất nào cho Qualcomm, cùng lắm chỉ là “gõ núi cho hổ sợ”."
   },
   {
    "zh": "从这儿到机场不远，打车顶多二十分钟。",
    "py": "Cóng zhèr dào jīchǎng bù yuǎn, dǎchē dǐngduō èrshí fēnzhōng.",
    "vn": "Từ đây ra sân bay không xa, đi taxi cùng lắm hai mươi phút."
   },
   {
    "zh": "别担心，你只是迟到一次，老师顶多批评你几句。",
    "py": "Bié dānxīn, nǐ zhǐshì chídào yí cì, lǎoshī dǐngduō pīpíng nǐ jǐ jù.",
    "vn": "Đừng lo, cậu mới muộn có một lần, thầy cùng lắm chỉ phê bình vài câu thôi."
   }
  ],
  "colloFull": [
   {
    "zh": "顶多十分钟",
    "py": "dǐngduō shí fēnzhōng",
    "vn": "cùng lắm mười phút"
   },
   {
    "zh": "顶多就是……",
    "py": "dǐngduō jiùshì……",
    "vn": "cùng lắm chỉ là …"
   },
   {
    "zh": "顶多……而已",
    "py": "dǐngduō…… éryǐ",
    "vn": "nhiều lắm cũng chỉ … thôi"
   },
   {
    "zh": "顶多算……",
    "py": "dǐngduō suàn……",
    "vn": "cùng lắm chỉ tính là …"
   },
   {
    "zh": "顶多批评几句",
    "py": "dǐngduō pīpíng jǐ jù",
    "vn": "cùng lắm mắng vài câu"
   }
  ],
  "patterns": [
   {
    "s": "顶多 + số lượng / V",
    "m": "cùng lắm …"
   },
   {
    "s": "顶多（就）是……",
    "m": "cùng lắm chỉ là …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chiếc túi này cùng lắm đáng ba trăm, bán một nghìn thì quá đắt.",
    "answer": "这个包顶多值三百块，卖一千也未免太贵了。",
    "answerPy": "Zhège bāo dǐngduō zhí sānbǎi kuài, mài yìqiān yě wèimiǎn tài guì le.",
    "note": "Ôn 未免 (顶石 Bài 1).",
    "pair": "未免"
   },
   {
    "promptLang": "vi",
    "prompt": "Cậu ấy chỉ biết vài câu chào hỏi, cùng lắm chỉ tính là mới nhập môn mà thôi.",
    "answer": "他只会几句问候语，顶多算是刚入门而已。",
    "answerPy": "Tā zhǐ huì jǐ jù wènhòuyǔ, dǐngduō suàn shì gāng rùmén éryǐ.",
    "note": "顶多算是……而已 — ôn 而已 (顶石 Bài 16).",
    "pair": "顶多算是"
   }
  ]
 },
 {
  "n": 44,
  "zh": "聘用",
  "py": "pìnyòng",
  "pos": "Động từ",
  "vn": "tuyển dụng, thuê (người làm)",
  "hv": "sính dụng",
  "em": "🤝",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 聘请任用；聘任 — mời và bổ nhiệm; thuê làm. Ví dụ sách: 聘用人才. 聘 = mời (có thư mời, hợp đồng), 用 = dùng. Trong bài: 聘用能看懂合同还能谈判的律师 — thuê luật sư vừa hiểu hợp đồng vừa biết đàm phán.",
   "Hán Việt “sính dụng” không dùng; dịch “tuyển dụng, thuê, ký hợp đồng lao động”. Sắc thái trang trọng hơn 雇 / 雇用 (thuê mướn): 聘用 hay dùng cho người có chuyên môn (luật sư, chuyên gia, giáo viên), có hợp đồng. Hay gặp: 聘用合同, 聘用人才, 被……聘用为……, 聘用制."
  ],
  "usage": "Hay gặp: 聘用律师, 聘用人才, 聘用合同, 被聘用为…….",
  "collo": [
   "聘用律师",
   "聘用人才",
   "聘用合同",
   "被聘用为……"
  ],
  "ex_zh": "聘用能看懂合同还能谈判的律师费用可能根本无法覆盖省下来的费用。",
  "ex_py": "Pìnyòng néng kàndǒng hétong hái néng tánpàn de lǜshī fèiyong kěnéng gēnběn wúfǎ fùgài shěng xiàlai de fèiyong.",
  "ex_vn": "Tiền thuê luật sư vừa hiểu hợp đồng vừa biết đàm phán có khi còn chẳng bù nổi khoản tiết kiệm được.",
  "exList": [
   {
    "zh": "聘用能看懂合同还能谈判的律师费用可能根本无法覆盖省下来的费用。",
    "py": "Pìnyòng néng kàndǒng hétong hái néng tánpàn de lǜshī fèiyong kěnéng gēnběn wúfǎ fùgài shěng xiàlai de fèiyong.",
    "vn": "Tiền thuê luật sư vừa hiểu hợp đồng vừa biết đàm phán có khi còn chẳng bù nổi khoản tiết kiệm được."
   },
   {
    "zh": "实习期一结束，她就被这家律师事务所正式聘用了。",
    "py": "Shíxíqī yì jiéshù, tā jiù bèi zhè jiā lǜshī shìwùsuǒ zhèngshì pìnyòng le.",
    "vn": "Kỳ thực tập vừa kết thúc, cô ấy đã được văn phòng luật này chính thức tuyển dụng."
   },
   {
    "zh": "学校聘用了两位外籍教师来教口语课。",
    "py": "Xuéxiào pìnyòng le liǎng wèi wàijí jiàoshī lái jiào kǒuyǔkè.",
    "vn": "Trường đã tuyển hai giáo viên nước ngoài dạy môn khẩu ngữ."
   }
  ],
  "colloFull": [
   {
    "zh": "聘用律师",
    "py": "pìnyòng lǜshī",
    "vn": "thuê luật sư"
   },
   {
    "zh": "聘用人才",
    "py": "pìnyòng réncái",
    "vn": "tuyển dụng nhân tài"
   },
   {
    "zh": "聘用合同",
    "py": "pìnyòng hétong",
    "vn": "hợp đồng tuyển dụng"
   },
   {
    "zh": "被聘用为……",
    "py": "bèi pìnyòng wéi……",
    "vn": "được tuyển làm …"
   },
   {
    "zh": "正式聘用",
    "py": "zhèngshì pìnyòng",
    "vn": "chính thức tuyển dụng"
   }
  ],
  "patterns": [
   {
    "s": "聘用 + 人（律师 / 教师 / 人才）",
    "m": "tuyển / thuê …"
   },
   {
    "s": "被 + 单位 + 聘用（为……）",
    "m": "được … tuyển (làm …)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Công ty nhỏ không phải không muốn thuê luật sư, mà là thuê không nổi.",
    "answer": "小公司并非不想聘用律师，而是请不起。",
    "answerPy": "Xiǎo gōngsī bìngfēi bù xiǎng pìnyòng lǜshī, érshì qǐng bu qǐ.",
    "note": "Ôn 并非……，而是…… (顶石 Bài 8).",
    "pair": "并非……而是"
   },
   {
    "promptLang": "vi",
    "prompt": "Khi tuyển dụng nhân tài, điều then chốt không phải bằng cấp, mà là năng lực thực tế.",
    "answer": "聘用人才的时候，关键不在于学历，而在于实际能力。",
    "answerPy": "Pìnyòng réncái de shíhou, guānjiàn bú zàiyú xuélì, ér zàiyú shíjì nénglì.",
    "note": "不在于……而在于…… (HSK 6).",
    "pair": "聘用人才"
   }
  ]
 },
 {
  "n": 45,
  "zh": "覆盖",
  "py": "fùgài",
  "pos": "Động từ",
  "vn": "che phủ, bao phủ; (trong bài) bù đắp được (chi phí)",
  "hv": "phúc cái",
  "em": "🌨️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 遮盖。文中指盈利高于成本或付出 — che phủ; trong bài chỉ khoản lời cao hơn chi phí bỏ ra, tức “bù đắp được”. Trong bài: 律师费用可能根本无法覆盖省下来的费用 — phí luật sư có khi còn nhiều hơn khoản tiết kiệm được (thuê luật sư không đáng).",
   "Hán Việt “phúc cái” không dùng; dịch theo văn cảnh: ① che phủ (积雪覆盖大地); ② phủ sóng, bao trùm phạm vi (信号覆盖, 覆盖全国); ③ bù đắp chi phí (收入覆盖成本). Từ điển sách (词语搭配): 覆盖范围, 覆盖成本, 冰雪覆盖. Chú ý: “覆盖成本” trong kinh tế = doanh thu đủ trang trải chi phí."
  ],
  "usage": "Hay gặp: 覆盖范围, 覆盖成本, 冰雪覆盖, 覆盖全国, 网络覆盖.",
  "collo": [
   "覆盖范围",
   "覆盖成本",
   "冰雪覆盖",
   "覆盖全国"
  ],
  "ex_zh": "聘用能看懂合同还能谈判的律师费用可能根本无法覆盖省下来的费用。",
  "ex_py": "Pìnyòng néng kàndǒng hétong hái néng tánpàn de lǜshī fèiyong kěnéng gēnběn wúfǎ fùgài shěng xiàlai de fèiyong.",
  "ex_vn": "Tiền thuê luật sư vừa hiểu hợp đồng vừa biết đàm phán có khi còn chẳng bù nổi khoản tiết kiệm được.",
  "exList": [
   {
    "zh": "聘用能看懂合同还能谈判的律师费用可能根本无法覆盖省下来的费用。",
    "py": "Pìnyòng néng kàndǒng hétong hái néng tánpàn de lǜshī fèiyong kěnéng gēnběn wúfǎ fùgài shěng xiàlai de fèiyong.",
    "vn": "Tiền thuê luật sư vừa hiểu hợp đồng vừa biết đàm phán có khi còn chẳng bù nổi khoản tiết kiệm được."
   },
   {
    "zh": "这项惠民工程将覆盖中国农村的大部分地区。",
    "py": "Zhè xiàng huìmín gōngchéng jiāng fùgài Zhōngguó nóngcūn de dàbùfen dìqū.",
    "vn": "Công trình vì dân này sẽ phủ khắp phần lớn vùng nông thôn Trung Quốc."
   },
   {
    "zh": "厚厚的积雪覆盖着大地，我们的眼前呈现出一片银装素裹的世界。",
    "py": "Hòuhòu de jīxuě fùgài zhe dàdì, wǒmen de yǎnqián chéngxiàn chū yí piàn yínzhuāng-sùguǒ de shìjiè.",
    "vn": "Lớp tuyết dày phủ kín mặt đất, trước mắt chúng tôi hiện ra một thế giới khoác áo bạc trắng ngần."
   }
  ],
  "colloFull": [
   {
    "zh": "覆盖范围",
    "py": "fùgài fànwéi",
    "vn": "phạm vi bao phủ"
   },
   {
    "zh": "覆盖成本",
    "py": "fùgài chéngběn",
    "vn": "bù đắp chi phí"
   },
   {
    "zh": "冰雪覆盖",
    "py": "bīngxuě fùgài",
    "vn": "băng tuyết phủ kín"
   },
   {
    "zh": "覆盖全国",
    "py": "fùgài quánguó",
    "vn": "phủ khắp cả nước"
   },
   {
    "zh": "网络覆盖",
    "py": "wǎngluò fùgài",
    "vn": "phủ sóng mạng"
   }
  ],
  "patterns": [
   {
    "s": "N + 覆盖 + 范围 / 地区",
    "m": "N phủ khắp …"
   },
   {
    "s": "收入 + 覆盖 + 成本",
    "m": "thu nhập bù được chi phí"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Doanh thu cửa hàng còn chẳng đủ bù tiền thuê nhà, đóng cửa chỉ là chuyện sớm muộn.",
    "answer": "店里的营收连房租都覆盖不了，关门是迟早的事。",
    "answerPy": "Diàn lǐ de yíngshōu lián fángzū dōu fùgài bù liǎo, guānmén shì chízǎo de shì.",
    "note": "Kết hợp từ 35 营收; V不了.",
    "pair": "覆盖不了"
   },
   {
    "promptLang": "vi",
    "prompt": "Mạng 5G đã phủ sóng thành phố, nhưng ở nông thôn vẫn còn nhiều điểm trắng.",
    "answer": "5G网络已经覆盖了城市，但农村还有不少盲区。",
    "answerPy": "5G wǎngluò yǐjīng fùgài le chéngshì, dàn nóngcūn hái yǒu bùshǎo mángqū.",
    "note": "盲区 = vùng mù, điểm trắng sóng.",
    "pair": "覆盖"
   }
  ]
 },
 {
  "n": 46,
  "zh": "条款",
  "py": "tiáokuǎn",
  "pos": "Danh từ",
  "vn": "điều khoản",
  "hv": "điều khoản",
  "em": "📑",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 文件或契约上的条目 — các mục trong văn bản hay khế ước; ví dụ sách: 法律条款. Lượng từ: 一项条款 / 一条条款. Trong bài: 接受不平等的条款继续签约; và từ 16 霸王条款.",
   "Hán Việt “điều khoản” — trùng khít với tiếng Việt, rất dễ nhớ. Hay gặp: 合同条款, 法律条款, 不平等条款, 附加条款, 免责条款 (điều khoản miễn trừ trách nhiệm), 违反条款. Phân biệt: 条件 (điều kiện) là yêu cầu cần đáp ứng; 条款 là từng mục được VIẾT ra trong văn bản."
  ],
  "usage": "Hay gặp: 合同条款, 法律条款, 不平等条款, 免责条款, 修改条款.",
  "collo": [
   "合同条款",
   "法律条款",
   "不平等条款",
   "免责条款"
  ],
  "ex_zh": "所以很多企业选择忍气吞声接受不平等的条款继续签约。",
  "ex_py": "Suǒyǐ hěn duō qǐyè xuǎnzé rěnqì-tūnshēng jiēshòu bù píngděng de tiáokuǎn jìxù qiānyuē.",
  "ex_vn": "Vì vậy nhiều doanh nghiệp đành nuốt giận, chấp nhận điều khoản bất bình đẳng mà tiếp tục ký hợp đồng.",
  "exList": [
   {
    "zh": "所以很多企业选择忍气吞声接受不平等的条款继续签约。",
    "py": "Suǒyǐ hěn duō qǐyè xuǎnzé rěnqì-tūnshēng jiēshòu bù píngděng de tiáokuǎn jìxù qiānyuē.",
    "vn": "Vì vậy nhiều doanh nghiệp đành nuốt giận, chấp nhận điều khoản bất bình đẳng mà tiếp tục ký hợp đồng."
   },
   {
    "zh": "签合同之前，一定要逐条看清楚每一项条款。",
    "py": "Qiān hétong zhīqián, yídìng yào zhútiáo kàn qīngchu měi yí xiàng tiáokuǎn.",
    "vn": "Trước khi ký hợp đồng, nhất định phải đọc kỹ từng điều khoản một."
   },
   {
    "zh": "这项条款写得含糊不清，日后很容易引起争端。",
    "py": "Zhè xiàng tiáokuǎn xiě de hánhu bù qīng, rìhòu hěn róngyì yǐnqǐ zhēngduān.",
    "vn": "Điều khoản này viết mập mờ, sau này rất dễ gây ra tranh chấp."
   }
  ],
  "colloFull": [
   {
    "zh": "合同条款",
    "py": "hétong tiáokuǎn",
    "vn": "điều khoản hợp đồng"
   },
   {
    "zh": "法律条款",
    "py": "fǎlǜ tiáokuǎn",
    "vn": "điều khoản pháp luật"
   },
   {
    "zh": "不平等条款",
    "py": "bù píngděng tiáokuǎn",
    "vn": "điều khoản bất bình đẳng"
   },
   {
    "zh": "免责条款",
    "py": "miǎnzé tiáokuǎn",
    "vn": "điều khoản miễn trách"
   },
   {
    "zh": "修改条款",
    "py": "xiūgǎi tiáokuǎn",
    "vn": "sửa đổi điều khoản"
   }
  ],
  "patterns": [
   {
    "s": "合同 / 法律 + 条款",
    "m": "điều khoản hợp đồng / pháp luật"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có những điều khoản nhìn qua thì hợp lý, thật ra lại giấu cạm bẫy.",
    "answer": "有的条款乍一看很合理，其实暗藏陷阱。",
    "answerPy": "Yǒude tiáokuǎn zhà yí kàn hěn hélǐ, qíshí àncáng xiànjǐng.",
    "note": "Ôn 乍一看 (顶石 Bài 15) + 陷阱 (Bài 10).",
    "pair": "乍一看"
   },
   {
    "promptLang": "vi",
    "prompt": "Điều khoản viết mập mờ như vậy, thảo nào hai bên cứ tranh cãi mãi.",
    "answer": "条款写得这么含糊，难怪双方一直争论不休。",
    "answerPy": "Tiáokuǎn xiě de zhème hánhu, nánguài shuāngfāng yìzhí zhēnglùn bù xiū.",
    "note": "Ôn 难怪 (顶石 Bài 20) + 含糊 (Bài 10).",
    "pair": "难怪"
   }
  ]
 },
 {
  "n": 47,
  "zh": "窄",
  "py": "zhǎi",
  "pos": "Tính từ",
  "vn": "hẹp",
  "hv": "trách",
  "em": "↔️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 横的距离小。文中比喻途径少 — khoảng cách theo chiều ngang nhỏ; trong bài ví với đường đi, kênh (tiêu thụ) ít. Trong bài: 芯片销售渠道越来越窄 — kênh bán chip ngày càng hẹp.",
   "Tiếng Việt: “hẹp”. Trái nghĩa: 宽 (rộng). Nghĩa bóng hay gặp: 心眼儿窄 / 心胸狭窄 (hẹp hòi), 路越走越窄 (đường càng đi càng hẹp — tương lai bế tắc), 知识面窄 (vốn hiểu biết hẹp), 渠道窄. Từ ghép văn viết: 狭窄 (xiázhǎi)."
  ],
  "usage": "Hay gặp: 越来越窄, 路很窄, 心眼儿窄, 知识面窄, 狭窄.",
  "collo": [
   "渠道越来越窄",
   "窄窄的小巷",
   "心眼儿窄",
   "知识面窄"
  ],
  "ex_zh": "芯片销售渠道越来越窄，销售价格越来越低。",
  "ex_py": "Xīnpiàn xiāoshòu qúdào yuèláiyuè zhǎi, xiāoshòu jiàgé yuèláiyuè dī.",
  "ex_vn": "Kênh tiêu thụ chip ngày càng hẹp, giá bán ngày càng thấp.",
  "exList": [
   {
    "zh": "芯片销售渠道越来越窄，销售价格越来越低。",
    "py": "Xīnpiàn xiāoshòu qúdào yuèláiyuè zhǎi, xiāoshòu jiàgé yuèláiyuè dī.",
    "vn": "Kênh tiêu thụ chip ngày càng hẹp, giá bán ngày càng thấp."
   },
   {
    "zh": "老城区的小巷很窄，只能容一个人通过。",
    "py": "Lǎo chéngqū de xiǎoxiàng hěn zhǎi, zhǐnéng róng yí ge rén tōngguò.",
    "vn": "Ngõ nhỏ ở khu phố cổ rất hẹp, chỉ lọt vừa một người đi qua."
   },
   {
    "zh": "只会一种技能的人，就业的路会越走越窄。",
    "py": "Zhǐ huì yì zhǒng jìnéng de rén, jiùyè de lù huì yuè zǒu yuè zhǎi.",
    "vn": "Người chỉ biết một kỹ năng thì con đường việc làm sẽ càng đi càng hẹp."
   }
  ],
  "colloFull": [
   {
    "zh": "渠道越来越窄",
    "py": "qúdào yuèláiyuè zhǎi",
    "vn": "kênh ngày càng hẹp"
   },
   {
    "zh": "窄窄的小巷",
    "py": "zhǎizhǎi de xiǎoxiàng",
    "vn": "con ngõ hẹp"
   },
   {
    "zh": "心眼儿窄",
    "py": "xīnyǎnr zhǎi",
    "vn": "hẹp hòi"
   },
   {
    "zh": "知识面窄",
    "py": "zhīshimiàn zhǎi",
    "vn": "vốn hiểu biết hẹp"
   },
   {
    "zh": "路越走越窄",
    "py": "lù yuè zǒu yuè zhǎi",
    "vn": "đường càng đi càng hẹp"
   }
  ],
  "patterns": [
   {
    "s": "N + 越来越窄",
    "m": "N ngày càng hẹp"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Anh ta hẹp hòi lắm, câu đùa nhỏ thôi cũng giận cả nửa ngày.",
    "answer": "他心眼儿太窄了，一句玩笑话都能生半天气。",
    "answerPy": "Tā xīnyǎnr tài zhǎi le, yí jù wánxiàohuà dōu néng shēng bàntiān qì.",
    "note": "Nghĩa bóng 心眼儿窄; 生气 tách ly hợp.",
    "pair": "心眼儿窄"
   },
   {
    "promptLang": "vi",
    "prompt": "Nếu chỉ dựa vào một khách hàng lớn, đường làm ăn của công ty sẽ càng đi càng hẹp.",
    "answer": "如果只依靠一个大客户，公司的路只会越走越窄。",
    "answerPy": "Rúguǒ zhǐ yīkào yí ge dà kèhù, gōngsī de lù zhǐ huì yuè zǒu yuè zhǎi.",
    "note": "越V越Adj.",
    "pair": "越走越窄"
   }
  ]
 },
 {
  "n": 48,
  "zh": "加之",
  "py": "jiāzhī",
  "pos": "Liên từ",
  "vn": "thêm vào đó, cộng thêm, huống chi lại",
  "hv": "gia chi",
  "em": "➕",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 加上，多用于书面语 — cộng thêm, dùng nhiều trong văn viết; ví dụ sách: 天气闷热，加之窗外车声不断，简直无法休息 (trời oi bức, thêm vào đó ngoài cửa sổ xe cộ ồn ào không dứt, quả thật không sao nghỉ được). Nối vế nêu thêm một NGUYÊN NHÂN / điều kiện nữa, thường dẫn đến kết quả ở vế sau (xem điểm ngữ pháp 6).",
   "Hán Việt “gia chi” không dùng; dịch “thêm vào đó, cộng thêm, lại thêm”. 之 là chữ văn ngôn → văn viết; khẩu ngữ nói 再加上. Ôn: 由于……，且……，加上…… (顶石 Bài 3). Không đặt ở đầu cả đoạn văn khi trước đó chưa có nguyên nhân nào."
  ],
  "usage": "Hay gặp: ……，加之……，（所以）…….",
  "collo": [
   "加之天气炎热",
   "加之经验不足",
   "加之力度加强",
   "加之资金短缺"
  ],
  "ex_zh": "加之各国反垄断力度加强，高通不得不下调收费。",
  "ex_py": "Jiāzhī gèguó fǎn lǒngduàn lìdù jiāqiáng, Gāotōng bùdébù xiàtiáo shōufèi.",
  "ex_vn": "Thêm vào đó, các nước đều siết mạnh chống độc quyền, Qualcomm buộc phải hạ phí.",
  "exList": [
   {
    "zh": "加之各国反垄断力度加强，高通不得不下调收费。",
    "py": "Jiāzhī gèguó fǎn lǒngduàn lìdù jiāqiáng, Gāotōng bùdébù xiàtiáo shōufèi.",
    "vn": "Thêm vào đó, các nước đều siết mạnh chống độc quyền, Qualcomm buộc phải hạ phí."
   },
   {
    "zh": "他本来就体弱，加之连日劳累，终于病倒了。",
    "py": "Tā běnlái jiù tǐruò, jiāzhī liánrì láolèi, zhōngyú bìngdǎo le.",
    "vn": "Anh ấy vốn đã yếu, lại thêm mấy ngày liền vất vả, cuối cùng ngã bệnh."
   },
   {
    "zh": "这家店位置偏僻，加之宣传不够，开业半年都没什么客人。",
    "py": "Zhè jiā diàn wèizhì piānpì, jiāzhī xuānchuán bú gòu, kāiyè bàn nián dōu méi shénme kèrén.",
    "vn": "Quán này ở chỗ hẻo lánh, cộng thêm quảng bá không đủ, khai trương nửa năm mà chẳng có mấy khách."
   }
  ],
  "colloFull": [
   {
    "zh": "加之天气炎热",
    "py": "jiāzhī tiānqì yánrè",
    "vn": "thêm vào đó trời nóng"
   },
   {
    "zh": "加之经验不足",
    "py": "jiāzhī jīngyàn bùzú",
    "vn": "lại thêm thiếu kinh nghiệm"
   },
   {
    "zh": "加之力度加强",
    "py": "jiāzhī lìdù jiāqiáng",
    "vn": "cộng thêm việc siết mạnh"
   },
   {
    "zh": "加之资金短缺",
    "py": "jiāzhī zījīn duǎnquē",
    "vn": "lại thêm thiếu vốn"
   },
   {
    "zh": "加之年纪大了",
    "py": "jiāzhī niánjì dà le",
    "vn": "huống hồ tuổi đã cao"
   }
  ],
  "patterns": [
   {
    "s": "nguyên nhân 1，加之 + nguyên nhân 2，kết quả",
    "m": "…, thêm vào đó …, nên …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cậu ấy vốn đã không thích môn này, lại thêm thầy giảng quá nhanh, nên điểm ngày càng kém.",
    "answer": "他本来就不喜欢这门课，加之老师讲得太快，成绩越来越差。",
    "answerPy": "Tā běnlái jiù bù xǐhuan zhè mén kè, jiāzhī lǎoshī jiǎng de tài kuài, chéngjì yuèláiyuè chà.",
    "note": "Đối chiếu 加之 (văn viết) với 再加上 (khẩu ngữ).",
    "pair": "加之"
   },
   {
    "promptLang": "vi",
    "prompt": "Năm nay mưa ít, cộng thêm sâu bệnh, sản lượng lúa giảm mạnh.",
    "answer": "今年雨水少，加之病虫害严重，粮食产量大幅下滑。",
    "answerPy": "Jīnnián yǔshuǐ shǎo, jiāzhī bìngchónghài yánzhòng, liángshi chǎnliàng dàfú xiàhuá.",
    "note": "Kết hợp từ 49 下滑.",
    "pair": "加之"
   }
  ]
 },
 {
  "n": 49,
  "zh": "下滑",
  "py": "xiàhuá",
  "pos": "Động từ",
  "vn": "tụt dốc, sụt giảm",
  "hv": "hạ hoạt",
  "em": "📉",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 下降（多指成绩、质量等）— giảm xuống (phần nhiều chỉ thành tích, chất lượng…). 滑 = trượt → hình ảnh “trượt xuống dốc”, giảm liên tục, đáng lo. Trong bài: 专利授权费用利润率大幅下滑. Từ điển sách (词语搭配): 成绩下滑, 经济下滑, 业绩下滑, 质量下滑, 直线下滑.",
   "Hán Việt “hạ hoạt” không dùng; dịch “tụt dốc, sụt giảm, đi xuống”. Phân biệt: 下降 trung tính (温度下降); 下滑 mang sắc thái tiêu cực, thường nói thành tích, kinh tế, doanh số, chất lượng. Trạng ngữ hay đi kèm: 大幅下滑, 持续下滑, 直线下滑 (rớt thẳng đứng), 有所下滑 (giảm phần nào)."
  ],
  "usage": "Hay gặp: 大幅下滑, 持续下滑, 直线下滑, 有所下滑, 成绩下滑. (từ mở rộng *)",
  "collo": [
   "成绩下滑",
   "经济下滑",
   "业绩下滑",
   "质量下滑"
  ],
  "ex_zh": "加之各国反垄断力度加强，高通不得不下调收费，使得专利授权费用利润率大幅下滑。",
  "ex_py": "Jiāzhī gèguó fǎn lǒngduàn lìdù jiāqiáng, Gāotōng bùdébù xiàtiáo shōufèi, shǐde zhuānlì shòuquán fèiyong lìrùnlǜ dàfú xiàhuá.",
  "ex_vn": "Thêm vào đó các nước siết mạnh chống độc quyền, Qualcomm buộc phải hạ phí, khiến tỷ suất lợi nhuận từ phí cấp phép tụt mạnh.",
  "exList": [
   {
    "zh": "加之各国反垄断力度加强，高通不得不下调收费，使得专利授权费用利润率大幅下滑。",
    "py": "Jiāzhī gèguó fǎn lǒngduàn lìdù jiāqiáng, Gāotōng bùdébù xiàtiáo shōufèi, shǐde zhuānlì shòuquán fèiyong lìrùnlǜ dàfú xiàhuá.",
    "vn": "Thêm vào đó các nước siết mạnh chống độc quyền, Qualcomm buộc phải hạ phí, khiến tỷ suất lợi nhuận từ phí cấp phép tụt mạnh."
   },
   {
    "zh": "不断下滑的成绩令他失去了代表学校参加比赛的资格。",
    "py": "Búduàn xiàhuá de chéngjì lìng tā shīqù le dàibiǎo xuéxiào cānjiā bǐsài de zīgé.",
    "vn": "Thành tích liên tục tụt dốc khiến cậu mất tư cách đại diện trường đi thi đấu."
   },
   {
    "zh": "在疫情的冲击下，各国经济增长率均有所下滑。",
    "py": "Zài yìqíng de chōngjī xià, gèguó jīngjì zēngzhǎnglǜ jūn yǒusuǒ xiàhuá.",
    "vn": "Dưới tác động của dịch bệnh, tốc độ tăng trưởng kinh tế các nước đều giảm phần nào."
   }
  ],
  "colloFull": [
   {
    "zh": "成绩下滑",
    "py": "chéngjì xiàhuá",
    "vn": "thành tích tụt dốc"
   },
   {
    "zh": "经济下滑",
    "py": "jīngjì xiàhuá",
    "vn": "kinh tế đi xuống"
   },
   {
    "zh": "业绩下滑",
    "py": "yèjì xiàhuá",
    "vn": "doanh số sụt giảm"
   },
   {
    "zh": "质量下滑",
    "py": "zhìliàng xiàhuá",
    "vn": "chất lượng đi xuống"
   },
   {
    "zh": "直线下滑",
    "py": "zhíxiàn xiàhuá",
    "vn": "rớt thẳng đứng"
   }
  ],
  "patterns": [
   {
    "s": "N + 大幅 / 持续 / 直线 + 下滑",
    "m": "N giảm mạnh / liên tục / thẳng đứng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Từ khi mê chơi game, điểm của nó rớt thẳng đứng, bố mẹ lo đến mất ngủ.",
    "answer": "自从迷上游戏，他的成绩直线下滑，父母急得睡不着觉。",
    "answerPy": "Zìcóng míshang yóuxì, tā de chéngjì zhíxiàn xiàhuá, fùmǔ jí de shuì bu zháo jiào.",
    "note": "Adj得 + kết quả.",
    "pair": "直线下滑"
   },
   {
    "promptLang": "vi",
    "prompt": "Doanh số sụt giảm liên tục, công ty buộc phải tìm lối đi khác.",
    "answer": "业绩持续下滑，公司不得不另辟蹊径。",
    "answerPy": "Yèjì chíxù xiàhuá, gōngsī bùdébù lìngpì-xījìng.",
    "note": "另辟蹊径 (HSK 6) — có trong ví dụ của 时过境迁.",
    "pair": "持续下滑"
   }
  ]
 },
 {
  "n": 50,
  "zh": "格局",
  "py": "géjú",
  "pos": "Danh từ",
  "vn": "cục diện, bố cục, cơ cấu",
  "hv": "cách cục",
  "em": "🗺️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 结构和格式 — cấu trúc và kiểu thức; ví dụ sách: 经济迅速发展，不断打破旧格局，形成新格局 (kinh tế phát triển nhanh, không ngừng phá vỡ cục diện cũ, hình thành cục diện mới). Trong bài: 多方不利的格局下 — trong cục diện bất lợi nhiều mặt.",
   "Hán Việt “cách cục” không dùng; dịch “cục diện, cơ cấu, thế trận”, nói nhà cửa thì là “bố cục, cách bố trí” (房子的格局). Hay gặp: 市场格局, 国际格局, 打破旧格局, 形成新格局, 在……的格局下. Mạng xã hội còn dùng 格局大 / 格局小 = tầm nhìn, khí độ rộng / hẹp (他格局太小了)."
  ],
  "usage": "Hay gặp: 市场格局, 打破格局, 形成新格局, 在……的格局下, 格局大.",
  "collo": [
   "市场格局",
   "打破旧格局",
   "形成新格局",
   "国际格局"
  ],
  "ex_zh": "多方不利的格局下，失去行业垄断地位的高通，在5G时代或将面临更多的挑战。",
  "ex_py": "Duō fāng búlì de géjú xià, shīqù hángyè lǒngduàn dìwèi de Gāotōng, zài 5G shídài huò jiāng miànlín gèng duō de tiǎozhàn.",
  "ex_vn": "Trong cục diện bất lợi về nhiều mặt, Qualcomm khi đã mất vị thế độc quyền có lẽ sẽ đối mặt với nhiều thách thức hơn trong thời đại 5G.",
  "exList": [
   {
    "zh": "多方不利的格局下，失去行业垄断地位的高通，在5G时代或将面临更多的挑战。",
    "py": "Duō fāng búlì de géjú xià, shīqù hángyè lǒngduàn dìwèi de Gāotōng, zài 5G shídài huò jiāng miànlín gèng duō de tiǎozhàn.",
    "vn": "Trong cục diện bất lợi về nhiều mặt, Qualcomm khi đã mất vị thế độc quyền có lẽ sẽ đối mặt với nhiều thách thức hơn trong thời đại 5G."
   },
   {
    "zh": "新能源汽车的崛起，彻底改变了汽车市场的格局。",
    "py": "Xīnnéngyuán qìchē de juéqǐ, chèdǐ gǎibiàn le qìchē shìchǎng de géjú.",
    "vn": "Sự trỗi dậy của ô tô năng lượng mới đã thay đổi hoàn toàn cục diện thị trường ô tô."
   },
   {
    "zh": "这套房子面积不大，但格局很好，客厅和卧室都朝南。",
    "py": "Zhè tào fángzi miànjī bú dà, dàn géjú hěn hǎo, kètīng hé wòshì dōu cháo nán.",
    "vn": "Căn hộ này diện tích không lớn, nhưng bố cục rất đẹp, phòng khách và phòng ngủ đều hướng nam."
   }
  ],
  "colloFull": [
   {
    "zh": "市场格局",
    "py": "shìchǎng géjú",
    "vn": "cục diện thị trường"
   },
   {
    "zh": "打破旧格局",
    "py": "dǎpò jiù géjú",
    "vn": "phá vỡ cục diện cũ"
   },
   {
    "zh": "形成新格局",
    "py": "xíngchéng xīn géjú",
    "vn": "hình thành cục diện mới"
   },
   {
    "zh": "国际格局",
    "py": "guójì géjú",
    "vn": "cục diện quốc tế"
   },
   {
    "zh": "房子的格局",
    "py": "fángzi de géjú",
    "vn": "bố cục căn nhà"
   }
  ],
  "patterns": [
   {
    "s": "打破 / 形成 / 改变 + 格局",
    "m": "phá vỡ / hình thành / thay đổi cục diện"
   },
   {
    "s": "在……的格局下",
    "m": "trong cục diện …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cục diện “một nhà thống lĩnh” đã bị phá vỡ, thị trường cuối cùng cũng có cạnh tranh.",
    "answer": "“一家独大”的格局被打破了，市场终于有了竞争。",
    "answerPy": "“Yì jiā dú dà” de géjú bèi dǎpò le, shìchǎng zhōngyú yǒu le jìngzhēng.",
    "note": "Kết hợp thành ngữ 21 一家独大.",
    "pair": "打破格局"
   },
   {
    "promptLang": "vi",
    "prompt": "Làm kinh doanh phải có tầm nhìn rộng, đừng chỉ chăm chăm vào cái lợi trước mắt.",
    "answer": "做生意格局要大，不要只盯着眼前的利益。",
    "answerPy": "Zuò shēngyi géjú yào dà, búyào zhǐ dīngzhe yǎnqián de lìyì.",
    "note": "Nghĩa mạng 格局大 = tầm nhìn rộng.",
    "pair": "格局要大"
   }
  ]
 }
];

var dialogData = [
 {
  "scene": "课文2 · 高通：打官司打出的“江山” · Nguồn: 金梅, 《砺石商业评论》公众号文章《高通：打官司打出的“江山”》(sách có cải biên)",
  "preQuiz": [
   {
    "q": "库克和高通的“口水战”在网上引起了什么反应？",
    "opts": [
     "没有人关心",
     "持续刷屏，吃瓜群众看得不亦乐乎",
     "网友都站在苹果一边"
    ],
    "ans": 1
   },
   {
    "q": "作者认为网友对这件事的心态用哪句话形容更贴切？",
    "opts": [
     "鹬蚌相争，渔翁得利",
     "幸灾乐祸",
     "两害相权取其轻"
    ],
    "ans": 0
   },
   {
    "q": "高通和苹果打官司的初衷是什么？",
    "opts": [
     "把苹果告黄",
     "逼死苹果",
     "并不想影响双方在芯片领域的正常合作"
    ],
    "ans": 2
   },
   {
    "q": "全球通过高通技术许可生产的设备有多少？",
    "opts": [
     "超过100亿台",
     "不足10亿台",
     "刚好30亿台"
    ],
    "ans": 0
   },
   {
    "q": "除了专利许可费，高通还按什么收取专利使用费？",
    "opts": [
     "芯片价格的0.5%",
     "厂商整机售价的5%",
     "厂商净利润的一半"
    ],
    "ans": 1
   },
   {
    "q": "业内人士说购了“鸡腿”却要为“整鸡”买单，意思是什么？",
    "opts": [
     "高通卖的是食品",
     "只用了一部分专利，却要按整部手机付费",
     "厂商买得太多了"
    ],
    "ans": 1
   },
   {
    "q": "“专利反向授权协议”给其他企业带来了什么影响？",
    "opts": [
     "提高了它们的研发动力",
     "帮它们稳固了市场地位",
     "无形之中削弱了它们的研发能力和研发动力"
    ],
    "ans": 2
   },
   {
    "q": "文中说高通“看人下菜碟”，指的是什么？",
    "opts": [
     "对诺基亚和三星收的许可费比中国手机厂商低",
     "高通请客户吃饭",
     "高通对所有厂商一视同仁"
    ],
    "ans": 0
   },
   {
    "q": "2013年11月发生了什么事？",
    "opts": [
     "高通起诉了苹果",
     "中国国家发改委对高通立案进行反垄断调查",
     "高通退出了中国市场"
    ],
    "ans": 1
   },
   {
    "q": "高通为什么最后“乖乖认罚”？",
    "opts": [
     "中国市场占据它营收及利润的半壁江山，它怕遭遇更严厉的监管壁垒",
     "它的技术已经落后了",
     "它的律师打官司能力不行"
    ],
    "ans": 0
   },
   {
    "q": "发改委对高通开出的罚单是多少？",
    "opts": [
     "6.088亿元",
     "60.88亿元",
     "608.8亿元"
    ],
    "ans": 1
   },
   {
    "q": "为什么整改之后，很多中小企业仍然忍气吞声地签约？",
    "opts": [
     "它们很喜欢高通的产品",
     "新合同看不懂，请律师的费用可能比省下来的钱还多",
     "法律不允许它们拒绝"
    ],
    "ans": 1
   },
   {
    "q": "作者认为在5G时代，高通会怎么样？",
    "opts": [
     "继续一家独大",
     "失去垄断地位，或将面临更多的挑战",
     "完全退出芯片行业"
    ],
    "ans": 1
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "库克和高通的口水战持续刷屏，不断有新料爆出，一场巨头互撕的大戏，吃瓜群众也看得不亦乐乎。",
    "py": "Kùkè hé Gāotōng de kǒushuǐzhàn chíxù shuāpíng, búduàn yǒu xīnliào bàochū, yì chǎng jùtóu hùsī de dàxì, chīguā qúnzhòng yě kàn de búyìlèhū.",
    "vn": "Cuộc khẩu chiến giữa Tim Cook và Qualcomm liên tục phủ sóng mạng xã hội, chuyện mới cứ lần lượt bị khui ra; một màn kịch lớn các ông lớn “cấu xé” nhau, đám đông hóng chuyện cũng xem say sưa không biết chán."
   },
   {
    "sp": 0,
    "zh": "网友对这件事的心态，与其说“幸灾乐祸”，不如说“鹬蚌相争，渔翁得利”更贴切。有人希望高通啃苹果一口，也有人希望苹果打压一把高通。",
    "py": "Wǎngyǒu duì zhè jiàn shì de xīntài, yǔqí shuō “xìngzāi-lèhuò”, bùrú shuō “yùbàng-xiāngzhēng, yúwēng-délì” gèng tiēqiè. Yǒurén xīwàng Gāotōng kěn Píngguǒ yì kǒu, yě yǒurén xīwàng Píngguǒ dǎyā yì bǎ Gāotōng.",
    "vn": "Tâm lý của cư dân mạng về chuyện này, nói là “hả hê trên nỗi đau người khác” thì chưa bằng nói là “trai cò đánh nhau, ngư ông đắc lợi” mới đúng hơn. Có người mong Qualcomm cắn Apple một miếng, cũng có người mong Apple dằn mặt Qualcomm một phen."
   },
   {
    "sp": 0,
    "zh": "其实对高通来说，与苹果打官司的心态很微妙。有评论说高通是要逼死苹果，的确在苹果股价跌得一发不可收拾的时候，高通仿佛是要落井下石。",
    "py": "Qíshí duì Gāotōng láishuō, yǔ Píngguǒ dǎguānsī de xīntài hěn wēimiào. Yǒu pínglùn shuō Gāotōng shì yào bī sǐ Píngguǒ, díquè zài Píngguǒ gǔjià diē de yì fā bù kě shōushi de shíhou, Gāotōng fǎngfú shì yào luòjǐng-xiàshí.",
    "vn": "Thật ra với Qualcomm, tâm thế khi kiện tụng với Apple khá tế nhị. Có bình luận cho rằng Qualcomm muốn dồn Apple vào đường cùng; quả thật, đúng lúc cổ phiếu Apple rớt không phanh, Qualcomm trông như đang “ném đá xuống giếng”."
   },
   {
    "sp": 0,
    "zh": "但毋庸置疑，高通的初衷可不是想把苹果告黄。尽管发难苹果，让其左右为难，但高通并不希望在专利许可领域的争端影响双方芯片领域的正常合作。",
    "py": "Dàn wúyōng-zhìyí, Gāotōng de chūzhōng kěbúshi xiǎng bǎ Píngguǒ gàohuáng. Jǐnguǎn fānàn Píngguǒ, ràng qí zuǒyòu-wéinán, dàn Gāotōng bìng bù xīwàng zài zhuānlì xǔkě lǐngyù de zhēngduān yǐngxiǎng shuāngfāng xīnpiàn lǐngyù de zhèngcháng hézuò.",
    "vn": "Nhưng chẳng có gì phải nghi ngờ, ý định ban đầu của Qualcomm đâu phải là kiện cho Apple sập tiệm. Dù làm khó Apple, khiến Apple tiến thoái lưỡng nan, Qualcomm hoàn toàn không mong tranh chấp trong lĩnh vực cấp phép bằng sáng chế ảnh hưởng đến hợp tác bình thường giữa hai bên trong lĩnh vực chip."
   },
   {
    "sp": 0,
    "zh": "至今，全球通过高通技术许可生产的设备已超过100亿台，连起来可以绕地球三十圈。手握大量高价值专利的无线通信行业巨擘——高通公司近年来没少因专利问题打官司。",
    "py": "Zhìjīn, quánqiú tōngguò Gāotōng jìshù xǔkě shēngchǎn de shèbèi yǐ chāoguò 100 yì tái, lián qǐlai kěyǐ rào dìqiú sānshí quān. Shǒuwò dàliàng gāo jiàzhí zhuānlì de wúxiàn tōngxìn hángyè jùbò — Gāotōng gōngsī jìnnián lái méi shǎo yīn zhuānlì wèntí dǎguānsī.",
    "vn": "Tính đến nay, số thiết bị trên toàn cầu được sản xuất nhờ cấp phép công nghệ của Qualcomm đã vượt 10 tỷ chiếc, xếp nối nhau có thể quấn quanh Trái Đất ba mươi vòng. Gã khổng lồ ngành truyền thông không dây nắm trong tay vô số bằng sáng chế giá trị cao ấy — Qualcomm — mấy năm gần đây đã không ít lần ra toà vì chuyện bằng sáng chế."
   },
   {
    "sp": 0,
    "zh": "究其原因，有恃无恐的高通，凭借着技术的垄断地位，开始了一场又一场不平等的市场交易，一系列霸王条款让下游企业苦不堪言。",
    "py": "Jiū qí yuányīn, yǒushì-wúkǒng de Gāotōng, píngjiè zhe jìshù de lǒngduàn dìwèi, kāishǐ le yì chǎng yòu yì chǎng bù píngděng de shìchǎng jiāoyì, yíxìliè bàwáng tiáokuǎn ràng xiàyóu qǐyè kǔbùkānyán.",
    "vn": "Truy đến tận gốc nguyên nhân: Qualcomm có chỗ dựa nên chẳng sợ gì, dựa vào vị thế độc quyền công nghệ mà mở ra hết vụ giao dịch bất bình đẳng này đến vụ khác; hàng loạt “điều khoản bá vương” khiến doanh nghiệp hạ nguồn khổ không kể xiết."
   },
   {
    "sp": 0,
    "zh": "向厂商有偿提供芯片和组合专利的一站式服务，高通收取高额专利许可费的同时，另外再按厂商整机售价的5%，收取专利使用费。有业内人士戏称购了“鸡腿”却要为“整鸡”买单。",
    "py": "Xiàng chǎngshāng yǒucháng tígōng xīnpiàn hé zǔhé zhuānlì de yízhànshì fúwù, Gāotōng shōuqǔ gāo'é zhuānlì xǔkěfèi de tóngshí, lìngwài zài àn chǎngshāng zhěngjī shòujià de 5%, shōuqǔ zhuānlì shǐyòngfèi. Yǒu yènèi rénshì xìchēng gòu le “jītuǐ” què yào wèi “zhěng jī” mǎidān.",
    "vn": "Qualcomm cung cấp có thu phí cho các nhà sản xuất dịch vụ trọn gói gồm chip và gói bằng sáng chế; cùng lúc thu phí cấp phép bằng sáng chế rất cao, hãng còn thu thêm phí sử dụng bằng sáng chế bằng 5% giá bán nguyên chiếc máy. Có người trong ngành gọi đùa là mua “cái đùi gà” mà phải trả tiền cho “cả con gà”."
   },
   {
    "sp": 0,
    "zh": "要知道，2013年中国手机厂商的净利润不足0.5%，而高通却坐收5%的渔利，赚得盆满钵满。",
    "py": "Yào zhīdao, 2013 nián Zhōngguó shǒujī chǎngshāng de jìnglìrùn bùzú 0.5%, ér Gāotōng què zuòshōu 5% de yúlì, zhuàn de pénmǎn-bōmǎn.",
    "vn": "Phải biết rằng năm 2013 lợi nhuận ròng của các hãng điện thoại Trung Quốc chưa đến 0,5%, vậy mà Qualcomm lại ngồi không hưởng lợi 5%, kiếm bộn tiền."
   },
   {
    "sp": 0,
    "zh": "更要命的是和它交易的厂商还要接受它的“专利反向授权协议”。通过要求其他企业专利反向许可，高通公司一方面能够更进一步稳固自己的市场支配地位，另一方面也无形之中削弱了其他企业的研发能力和研发动力。",
    "py": "Gèng yàomìng de shì hé tā jiāoyì de chǎngshāng hái yào jiēshòu tā de “zhuānlì fǎnxiàng shòuquán xiéyì”. Tōngguò yāoqiú qítā qǐyè zhuānlì fǎnxiàng xǔkě, Gāotōng gōngsī yìfāngmiàn nénggòu gèng jìnyíbù wěngù zìjǐ de shìchǎng zhīpèi dìwèi, lìngyìfāngmiàn yě wúxíng zhīzhōng xuēruò le qítā qǐyè de yánfā nénglì hé yánfā dònglì.",
    "vn": "Tai hại hơn nữa là các nhà sản xuất giao dịch với hãng còn phải chấp nhận “thoả thuận cấp phép ngược bằng sáng chế”. Bằng cách yêu cầu doanh nghiệp khác cấp phép ngược bằng sáng chế cho mình, một mặt Qualcomm củng cố thêm một bước vị thế chi phối thị trường, mặt khác cũng vô hình trung làm suy yếu năng lực và động lực nghiên cứu phát triển của các doanh nghiệp khác."
   },
   {
    "sp": 0,
    "zh": "高通公司在无线标准必要专利许可中，搭售非无线标准必要专利许可，还将专利许可与销售芯片进行捆绑，实行整体收费。",
    "py": "Gāotōng gōngsī zài wúxiàn biāozhǔn bìyào zhuānlì xǔkě zhōng, dāshòu fēi wúxiàn biāozhǔn bìyào zhuānlì xǔkě, hái jiāng zhuānlì xǔkě yǔ xiāoshòu xīnpiàn jìnxíng kǔnbǎng, shíxíng zhěngtǐ shōufèi.",
    "vn": "Khi cấp phép các bằng sáng chế thiết yếu theo tiêu chuẩn không dây, Qualcomm bán kèm cả giấy phép những bằng sáng chế không thiết yếu, lại còn “trói” việc cấp phép bằng sáng chế với việc bán chip để thu phí gộp."
   },
   {
    "sp": 0,
    "zh": "此外，高通公司也对过期专利继续收费，拒绝对有竞争关系的芯片生产企业进行专利许可，还在专利许可和芯片销售中附加不合理的交易条件。",
    "py": "Cǐwài, Gāotōng gōngsī yě duì guòqī zhuānlì jìxù shōufèi, jùjué duì yǒu jìngzhēng guānxi de xīnpiàn shēngchǎn qǐyè jìnxíng zhuānlì xǔkě, hái zài zhuānlì xǔkě hé xīnpiàn xiāoshòu zhōng fùjiā bù hélǐ de jiāoyì tiáojiàn.",
    "vn": "Ngoài ra, Qualcomm vẫn tiếp tục thu phí đối với bằng sáng chế đã hết hạn, từ chối cấp phép cho các doanh nghiệp sản xuất chip có quan hệ cạnh tranh, lại còn gài thêm những điều kiện giao dịch bất hợp lý vào việc cấp phép và bán chip."
   },
   {
    "sp": 0,
    "zh": "不仅如此，看人下菜碟的高通对诺基亚和三星的许可费用低于中国手机厂商，歧视性许可让人义愤填膺、忍无可忍。",
    "py": "Bùjǐn rúcǐ, kàn rén xià càidié de Gāotōng duì Nuòjīyà hé Sānxīng de xǔkě fèiyong dīyú Zhōngguó shǒujī chǎngshāng, qíshìxìng xǔkě ràng rén yìfèn-tiányīng, rěnwúkěrěn.",
    "vn": "Chưa hết, Qualcomm còn “trông mặt mà bắt hình dong”: phí cấp phép thu của Nokia và Samsung thấp hơn của các hãng điện thoại Trung Quốc — kiểu cấp phép phân biệt đối xử này khiến người ta phẫn nộ sục sôi, không thể nhịn thêm được nữa."
   },
   {
    "sp": 0,
    "zh": "被压榨且不堪重负的手机厂商决定拿起法律的武器反戈一击，2013年11月，中国国家发改委对高通公司采取“反垄断”立案调查。",
    "py": "Bèi yāzhà qiě bùkān zhòngfù de shǒujī chǎngshāng juédìng náqǐ fǎlǜ de wǔqì fǎngē-yìjī, 2013 nián 11 yuè, Zhōngguó guójiā Fāgǎiwěi duì Gāotōng gōngsī cǎiqǔ “fǎn lǒngduàn” lì'àn diàochá.",
    "vn": "Bị chèn ép đến mức không gánh nổi, các hãng điện thoại quyết định cầm lấy vũ khí pháp luật để quay lại phản đòn. Tháng 11 năm 2013, Uỷ ban Phát triển và Cải cách Quốc gia Trung Quốc (NDRC) đã lập hồ sơ điều tra “chống độc quyền” đối với Qualcomm."
   },
   {
    "sp": 0,
    "zh": "高通公司从来玩的都是控制专利权与出卖行业技术标准的路数，要玩转这个模式，必须具备两点本领：除了要有了不起的技术创新的本事，还要有无与伦比的打官司“扯皮”的能力。",
    "py": "Gāotōng gōngsī cónglái wán de dōu shì kòngzhì zhuānlìquán yǔ chūmài hángyè jìshù biāozhǔn de lùshù, yào wánzhuǎn zhège móshì, bìxū jùbèi liǎng diǎn běnlǐng: chúle yào yǒu liǎobuqǐ de jìshù chuàngxīn de běnshi, hái yào yǒu wúyǔlúnbǐ de dǎguānsī “chěpí” de nénglì.",
    "vn": "Lối chơi của Qualcomm xưa nay luôn là kiểm soát quyền sáng chế và “bán” tiêu chuẩn kỹ thuật của ngành. Muốn chơi thạo mô hình này phải có đủ hai bản lĩnh: ngoài tài đổi mới công nghệ phi thường, còn phải có khả năng kiện tụng, “cãi vã dây dưa” không ai bì kịp."
   },
   {
    "sp": 0,
    "zh": "早已身经百战的高通，其技术水平与官司本领绝对不容小觑。",
    "py": "Zǎoyǐ shēnjīng-bǎizhàn de Gāotōng, qí jìshù shuǐpíng yǔ guānsi běnlǐng juéduì bùróng-xiǎoqù.",
    "vn": "Qualcomm vốn đã trải qua trăm trận, trình độ công nghệ lẫn bản lĩnh kiện tụng của hãng tuyệt đối không thể xem thường."
   },
   {
    "sp": 0,
    "zh": "但要知道，中国市场占据高通营收及利润的半壁江山。而在当前中国高度强调“科技自主创新”的市场环境下，高通最担心的问题是遭遇更严厉的监管壁垒。两害相权取其轻，高通这才转变了应对策略，乖乖认罚。",
    "py": "Dàn yào zhīdao, Zhōngguó shìchǎng zhànjù Gāotōng yíngshōu jí lìrùn de bànbì-jiāngshān. Ér zài dāngqián Zhōngguó gāodù qiángdiào “kējì zìzhǔ chuàngxīn” de shìchǎng huánjìng xià, Gāotōng zuì dānxīn de wèntí shì zāoyù gèng yánlì de jiānguǎn bìlěi. Liǎng hài xiāng quán qǔ qí qīng, Gāotōng zhè cái zhuǎnbiàn le yìngduì cèlüè, guāiguāi rènfá.",
    "vn": "Nhưng phải biết rằng thị trường Trung Quốc chiếm tới một nửa doanh thu và lợi nhuận của Qualcomm. Trong môi trường hiện nay, khi Trung Quốc hết sức nhấn mạnh “tự chủ đổi mới khoa học công nghệ”, điều Qualcomm lo nhất là vấp phải những hàng rào quản lý nghiêm ngặt hơn. Hai cái hại thì chọn cái nhẹ hơn — lúc ấy Qualcomm mới chuyển hướng chiến lược ứng phó, ngoan ngoãn chịu phạt."
   },
   {
    "sp": 0,
    "zh": "历时一年有余的高通反垄断案，中国发改委对其开出了中国反垄断历史上金额最大的罚单60.88亿元，并责令其全面整改。",
    "py": "Lìshí yì nián yǒuyú de Gāotōng fǎn lǒngduàn àn, Zhōngguó Fāgǎiwěi duì qí kāichū le Zhōngguó fǎn lǒngduàn lìshǐ shàng jīn'é zuìdà de fádān 60.88 yì yuán, bìng zélìng qí quánmiàn zhěnggǎi.",
    "vn": "Vụ án chống độc quyền Qualcomm kéo dài hơn một năm; NDRC đã ra cho hãng tấm phiếu phạt 6,088 tỷ nhân dân tệ — mức phạt lớn nhất trong lịch sử chống độc quyền của Trung Quốc — đồng thời buộc hãng chấn chỉnh toàn diện."
   },
   {
    "sp": 0,
    "zh": "然而反垄断案并没有给高通带来什么实质性的影响，顶多就是敲山震虎，高通还是用合理的价格实现了其利益的合法化。",
    "py": "Rán'ér fǎn lǒngduàn àn bìng méiyǒu gěi Gāotōng dàilái shénme shízhìxìng de yǐngxiǎng, dǐngduō jiùshì qiāoshān-zhènhǔ, Gāotōng háishi yòng hélǐ de jiàgé shíxiàn le qí lìyì de héfǎhuà.",
    "vn": "Thế nhưng vụ án chống độc quyền không gây ra ảnh hưởng thực chất nào cho Qualcomm, cùng lắm chỉ là “gõ núi cho hổ sợ”; Qualcomm vẫn dùng mức giá hợp lý để hợp pháp hoá lợi ích của mình."
   },
   {
    "sp": 0,
    "zh": "即使整改之后，小企业仍摆脱不了“被欺负”的命运。因为中小企业能力有限，新合同根本看不懂，聘用能看懂合同还能谈判的律师费用可能根本无法覆盖省下来的费用，所以很多企业选择忍气吞声接受不平等的条款继续签约。",
    "py": "Jíshǐ zhěnggǎi zhīhòu, xiǎo qǐyè réng bǎituō bù liǎo “bèi qīfu” de mìngyùn. Yīnwèi zhōng-xiǎo qǐyè nénglì yǒuxiàn, xīn hétong gēnběn kàn bu dǒng, pìnyòng néng kàndǒng hétong hái néng tánpàn de lǜshī fèiyong kěnéng gēnběn wúfǎ fùgài shěng xiàlai de fèiyong, suǒyǐ hěn duō qǐyè xuǎnzé rěnqì-tūnshēng jiēshòu bù píngděng de tiáokuǎn jìxù qiānyuē.",
    "vn": "Ngay cả sau khi chấn chỉnh, doanh nghiệp nhỏ vẫn không thoát khỏi số phận “bị bắt nạt”. Vì doanh nghiệp vừa và nhỏ năng lực có hạn, hợp đồng mới đọc không hiểu nổi, mà tiền thuê luật sư vừa hiểu hợp đồng vừa biết đàm phán có khi còn chẳng bù nổi khoản tiết kiệm được; vì vậy nhiều doanh nghiệp đành nuốt giận, chấp nhận điều khoản bất bình đẳng mà tiếp tục ký hợp đồng."
   },
   {
    "sp": 0,
    "zh": "时过境迁，眼下手机芯片产业已经从高通一家独大向“百家争鸣”发展，苹果、三星、华为等厂商纷纷崛起，使得芯片销售利润率迅速下降。",
    "py": "Shíguò-jìngqiān, yǎnxià shǒujī xīnpiàn chǎnyè yǐjīng cóng Gāotōng yì jiā dú dà xiàng “bǎijiā-zhēngmíng” fāzhǎn, Píngguǒ, Sānxīng, Huáwéi děng chǎngshāng fēnfēn juéqǐ, shǐde xīnpiàn xiāoshòu lìrùnlǜ xùnsù xiàjiàng.",
    "vn": "Thời thế đổi thay, hiện nay ngành chip điện thoại đã chuyển từ cảnh một mình Qualcomm thống lĩnh sang thế “trăm nhà đua tiếng”: Apple, Samsung, Huawei… lần lượt vươn lên, khiến tỷ suất lợi nhuận từ bán chip giảm nhanh."
   },
   {
    "sp": 0,
    "zh": "作为不生产手机设备的高通公司来说，芯片销售渠道越来越窄，销售价格越来越低，来自资本市场的压力越来越大。加之各国反垄断力度加强，高通不得不下调收费，使得专利授权费用利润率大幅下滑。",
    "py": "Zuòwéi bù shēngchǎn shǒujī shèbèi de Gāotōng gōngsī láishuō, xīnpiàn xiāoshòu qúdào yuèláiyuè zhǎi, xiāoshòu jiàgé yuèláiyuè dī, láizì zīběn shìchǎng de yālì yuèláiyuè dà. Jiāzhī gèguó fǎn lǒngduàn lìdù jiāqiáng, Gāotōng bùdébù xiàtiáo shōufèi, shǐde zhuānlì shòuquán fèiyong lìrùnlǜ dàfú xiàhuá.",
    "vn": "Với Qualcomm — một công ty không tự sản xuất điện thoại — kênh tiêu thụ chip ngày càng hẹp, giá bán ngày càng thấp, áp lực từ thị trường vốn ngày càng lớn. Thêm vào đó, các nước đều siết mạnh chống độc quyền, Qualcomm buộc phải hạ phí, khiến tỷ suất lợi nhuận từ phí cấp phép bằng sáng chế tụt mạnh."
   },
   {
    "sp": 0,
    "zh": "多方不利的格局下，失去行业垄断地位的高通，在5G时代或将面临更多的挑战。",
    "py": "Duō fāng búlì de géjú xià, shīqù hángyè lǒngduàn dìwèi de Gāotōng, zài 5G shídài huò jiāng miànlín gèng duō de tiǎozhàn.",
    "vn": "Trong cục diện bất lợi về nhiều mặt như vậy, Qualcomm — khi đã mất vị thế độc quyền trong ngành — có lẽ sẽ phải đối mặt với nhiều thách thức hơn trong thời đại 5G."
   }
  ]
 }
];

var synonymData = [
 {
  "pair": "削弱 — 减弱",
  "same": "Đều có nghĩa “yếu đi”, đều có chữ 弱; khi nói sức mạnh, ảnh hưởng giảm đi thì nhiều lúc dùng được cả hai: 竞争力有所削弱 ≈ 竞争力有所减弱.",
  "sameEx": {
   "zh": "近几年，这家公司的竞争力有所削弱／减弱。",
   "vn": "Mấy năm gần đây, sức cạnh tranh của công ty này có phần yếu đi."
  },
  "items": [
   {
    "word": "削弱 xuēruò",
    "points": [
     "Chủ yếu là NGOẠI ĐỘNG TỪ: tác động làm cho cái khác yếu đi (sách: 使变弱) — 削弱敌人的力量, 削弱对手的实力.",
     "Thường có chủ thể cố ý hoặc nguyên nhân rõ ràng; hay gặp dạng bị động 被削弱.",
     "Tân ngữ trừu tượng: 实力, 权力, 力量, 势力, 能力, 影响 (đúng 词语搭配 của sách)."
    ],
    "ex": [
     {
      "zh": "增设副职的做法，实际上是为了削弱总经理的权力。",
      "vn": "Việc đặt thêm chức phó thực ra là để làm suy yếu quyền lực của tổng giám đốc."
     },
     {
      "zh": "一连几次失误，严重削弱了球迷对这支球队的信心。",
      "vn": "Mấy lần sai sót liên tiếp làm lòng tin của người hâm mộ vào đội bóng này giảm sút nghiêm trọng. (Ôn 一连 — 顶石 Bài 19)"
     }
    ]
   },
   {
    "word": "减弱 jiǎnruò",
    "points": [
     "Chủ yếu là NỘI ĐỘNG TỪ: tự nó yếu dần đi, không cần tác nhân — 风力减弱, 雨势减弱, 兴趣减弱.",
     "Hay nói về hiện tượng tự nhiên, cảm giác, sức khoẻ: 台风逐渐减弱, 视力减弱.",
     "Ít mang tân ngữ; muốn nói “làm cho yếu đi” thì dùng 削弱 / 使……减弱."
    ],
    "ex": [
     {
      "zh": "台风登陆以后，风力逐渐减弱。",
      "vn": "Sau khi bão đổ bộ, sức gió yếu dần."
     },
     {
      "zh": "年纪大了，他的视力明显减弱了。",
      "vn": "Tuổi cao, thị lực của ông ấy giảm hẳn."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "对手故意散布谣言，想＿＿我们公司的影响力。",
    "options": [
     "削弱",
     "减弱"
    ],
    "answer": 0,
    "why": "Có chủ thể cố ý tác động + tân ngữ 影响力 → 削弱."
   },
   {
    "sentence": "到了傍晚，雨势渐渐＿＿了。",
    "options": [
     "削弱",
     "减弱"
    ],
    "answer": 1,
    "why": "Hiện tượng tự nhiên tự yếu đi, không có tân ngữ → 减弱."
   },
   {
    "sentence": "过于严格的专利限制，可能会＿＿中小企业的研发动力。",
    "options": [
     "削弱",
     "减弱"
    ],
    "answer": 0,
    "why": "Nguyên nhân (专利限制) tác động lên tân ngữ 研发动力 → 削弱."
   },
   {
    "sentence": "孩子上了中学以后，对动画片的兴趣慢慢＿＿了。",
    "options": [
     "削弱",
     "减弱"
    ],
    "answer": 1,
    "why": "Hứng thú tự phai nhạt dần, không có tân ngữ → 减弱."
   }
  ]
 },
 {
  "pair": "争端 — 争议",
  "same": "Đều liên quan đến bất đồng giữa các bên; đều là danh từ, đi được với 产生 / 引起 / 解决: 双方因合同条款产生了争端 ≈ 产生了争议.",
  "sameEx": {
   "zh": "双方因合同条款产生了争端／争议，只好请律师出面。",
   "vn": "Hai bên nảy sinh tranh chấp về điều khoản hợp đồng, đành phải nhờ luật sư đứng ra."
  },
  "items": [
   {
    "word": "争端 zhēngduān",
    "points": [
     "Sách: 引起争执的事由 — mối tranh chấp, xung đột thật sự giữa các BÊN (quốc gia, công ty, tổ chức), mức độ nặng.",
     "Hay đi với: 国际争端, 贸易争端, 领土争端, 专利争端; 解决 / 消除 / 挑起 / 引发 + 争端.",
     "Không dùng 有争端的 + N để nói một vấn đề gây tranh cãi."
    ],
    "ex": [
     {
      "zh": "两国最终通过谈判和平解决了边界争端。",
      "vn": "Hai nước cuối cùng giải quyết hoà bình tranh chấp biên giới bằng đàm phán."
     },
     {
      "zh": "一项专利引发的争端，让两家公司打了五年官司。",
      "vn": "Một vụ tranh chấp do bằng sáng chế gây ra đã khiến hai công ty kiện nhau suốt năm năm."
     }
    ]
   },
   {
    "word": "争议 zhēngyì",
    "points": [
     "Nhấn Ý KIẾN bất đồng, sự tranh cãi xung quanh một vấn đề, một người, một tác phẩm — mức độ nhẹ hơn.",
     "Hay đi với: 有争议, 存在争议, 引起争议, 争议很大, 颇有争议; 有争议的 + 问题 / 话题 / 人物.",
     "Có thể dùng không cần hai “phe” rõ ràng: 这部电影上映后争议不断."
    ],
    "ex": [
     {
      "zh": "这部电影上映后争议很大，有人说好，有人说差。",
      "vn": "Bộ phim này sau khi ra rạp gây tranh cãi lớn, người khen kẻ chê."
     },
     {
      "zh": "安乐死至今仍是一个颇有争议的话题。",
      "vn": "An tử đến nay vẫn là một đề tài gây nhiều tranh cãi."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "这位作家的新书观点大胆，在读者中引起了不小的＿＿。",
    "options": [
     "争端",
     "争议"
    ],
    "answer": 1,
    "why": "Ý kiến khen chê khác nhau xung quanh một cuốn sách → 争议."
   },
   {
    "sentence": "两国之间的贸易＿＿持续升级，影响了全球市场。",
    "options": [
     "争端",
     "争议"
    ],
    "answer": 0,
    "why": "Xung đột thực sự giữa hai quốc gia → 贸易争端 (cụm cố định)."
   },
   {
    "sentence": "“打官司是不是值得”，这是一个很有＿＿的问题。",
    "options": [
     "争端",
     "争议"
    ],
    "answer": 1,
    "why": "有争议的问题 = vấn đề gây tranh cãi; không nói 有争端的问题."
   },
   {
    "sentence": "联合国的主要任务之一，就是用和平方法解决国际＿＿。",
    "options": [
     "争端",
     "争议"
    ],
    "answer": 0,
    "why": "Cụm cố định 解决国际争端 (đúng ví dụ giải nghĩa của sách)."
   }
  ]
 },
 {
  "pair": "督促 — 责令",
  "same": "Đều là bảo người khác phải làm một việc; đều mang tân ngữ kiêm ngữ: 督促 / 责令 + 人 + V. Khi cơ quan yêu cầu doanh nghiệp sửa sai, đôi khi dùng được cả hai.",
  "sameEx": {
   "zh": "有关部门督促／责令这家工厂尽快整改。",
   "vn": "Cơ quan hữu quan đôn đốc / ra lệnh cho nhà máy này nhanh chóng chấn chỉnh."
  },
  "items": [
   {
    "word": "督促 dūcù",
    "points": [
     "Đôn đốc, nhắc nhở, thúc giục — giọng mềm, mang tính quan tâm, khuyến khích.",
     "Chủ thể rộng: thầy cô, cha mẹ, bạn bè, cấp trên: 老师督促学生复习; 互相督促.",
     "Không mang tính cưỡng chế pháp lý."
    ],
    "ex": [
     {
      "zh": "室友每天早上督促我去跑步，我才坚持了下来。",
      "vn": "Bạn cùng phòng sáng nào cũng giục tôi đi chạy, nhờ vậy tôi mới duy trì được."
     },
     {
      "zh": "学习小组的成员互相督促，进步都很快。",
      "vn": "Thành viên nhóm học tập đôn đốc lẫn nhau nên ai cũng tiến bộ nhanh."
     }
    ]
   },
   {
    "word": "责令 zélìng",
    "points": [
     "Sách: 命令（某人或某机构）负责做成某事 — RA LỆNH bắt buộc phải làm; mang tính cưỡng chế.",
     "Chủ thể thường là cơ quan có thẩm quyền: 法院, 监管部门, 政府; văn bản hành chính – pháp lý.",
     "Hay đi với: 责令整改, 责令停业, 责令赔偿, 责令限期改正."
    ],
    "ex": [
     {
      "zh": "法院责令被告在十日内赔偿原告的全部损失。",
      "vn": "Toà án buộc bị đơn trong mười ngày phải bồi thường toàn bộ thiệt hại cho nguyên đơn."
     },
     {
      "zh": "这家餐厅因卫生不合格，被责令停业整顿。",
      "vn": "Nhà hàng này vì vệ sinh không đạt nên bị buộc tạm ngừng kinh doanh để chấn chỉnh."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "妈妈每天晚上都＿＿弟弟早点儿睡觉。",
    "options": [
     "督促",
     "责令"
    ],
    "answer": 0,
    "why": "Mẹ nhắc nhở con — giọng mềm, quan tâm → 督促."
   },
   {
    "sentence": "环保部门＿＿该企业立即停止排放污水。",
    "options": [
     "督促",
     "责令"
    ],
    "answer": 1,
    "why": "Cơ quan có thẩm quyền, mệnh lệnh cưỡng chế → 责令."
   },
   {
    "sentence": "考试前，同学们互相＿＿，谁也不敢偷懒。",
    "options": [
     "督促",
     "责令"
    ],
    "answer": 0,
    "why": "互相督促 — bạn bè nhắc nhau; 责令 không dùng với 互相."
   },
   {
    "sentence": "法院＿＿被告公开道歉，并赔偿经济损失。",
    "options": [
     "督促",
     "责令"
    ],
    "answer": 1,
    "why": "Phán quyết của toà án → 责令."
   }
  ]
 }
];

var hvBridgeData = {
 "easy": [
  {
   "zh": "江山",
   "hv": "giang sơn",
   "vn": "giang sơn; (bài khoá) thị trường",
   "note": "Trùng khít với tiếng Việt; bài khoá dùng nghĩa bóng “cơ đồ kinh doanh”."
  },
  {
   "zh": "垄断",
   "hv": "lũng đoạn",
   "vn": "lũng đoạn, độc quyền",
   "note": "Tiếng Việt có “lũng đoạn thị trường”; 反垄断 = chống độc quyền."
  },
  {
   "zh": "条款",
   "hv": "điều khoản",
   "vn": "điều khoản",
   "note": "Trùng khít: 合同条款 = điều khoản hợp đồng."
  },
  {
   "zh": "无形",
   "hv": "vô hình",
   "vn": "vô hình",
   "note": "无形之中 = một cách vô hình, lúc nào không hay."
  },
  {
   "zh": "营收",
   "hv": "doanh thu",
   "vn": "doanh thu",
   "note": "营 = doanh, 收 = thu — chính là chữ Hán của “doanh thu”."
  },
  {
   "zh": "巨擘",
   "hv": "cự phách",
   "vn": "cự phách, người đứng đầu",
   "note": "Tiếng Việt có “tay cự phách”; 擘 = ngón tay cái, đọc bò."
  },
  {
   "zh": "立案",
   "hv": "lập án",
   "vn": "lập hồ sơ vụ việc, thụ lý",
   "note": "立案调查 = lập hồ sơ điều tra."
  },
  {
   "zh": "监管",
   "hv": "giám quản",
   "vn": "giám sát, quản lý",
   "note": "监管部门 = cơ quan quản lý, giám sát."
  },
  {
   "zh": "整改",
   "hv": "chỉnh cải",
   "vn": "chấn chỉnh, khắc phục",
   "note": "责令整改 = buộc chấn chỉnh."
  },
  {
   "zh": "稳固",
   "hv": "ổn cố",
   "vn": "vững chắc; giữ vững",
   "note": "Gần nghĩa “củng cố” (巩固); 稳固地位 = giữ vững vị thế."
  },
  {
   "zh": "格局",
   "hv": "cách cục",
   "vn": "cục diện, thế cục",
   "note": "市场格局 = cục diện thị trường."
  },
  {
   "zh": "聘用",
   "hv": "sính dụng",
   "vn": "tuyển dụng, thuê (làm việc)",
   "note": "聘 = mời (sính lễ cũng chữ 聘); 聘用律师 = thuê luật sư."
  }
 ],
 "idiom": [
  {
   "zh": "幸灾乐祸",
   "hv": "hạnh tai lạc hoạ",
   "vn": "hả hê trước tai hoạ của người khác",
   "note": "Tiếng Việt dùng nguyên âm Hán Việt “hạnh tai lạc hoạ”."
  },
  {
   "zh": "鹬蚌相争，渔翁得利",
   "hv": "duật bạng tương tranh, ngư ông đắc lợi",
   "vn": "trai cò đánh nhau, ngư ông đắc lợi",
   "note": "Câu tiếng Việt gần như khít, chỉ đổi “duật” (chim dẽ) thành “cò”."
  },
  {
   "zh": "落井下石",
   "hv": "lạc tỉnh hạ thạch",
   "vn": "ném đá xuống giếng",
   "note": "Cùng hình ảnh với thành ngữ Việt “ném đá xuống giếng”."
  },
  {
   "zh": "有恃无恐",
   "hv": "hữu thị vô khủng",
   "vn": "cậy thế không sợ, được thể làm càn",
   "note": "恃 = cậy dựa; 恐 = sợ."
  },
  {
   "zh": "义愤填膺",
   "hv": "nghĩa phẫn điền ưng",
   "vn": "căm phẫn sục sôi",
   "note": "膺 = ngực (như “ưng” trong 服膺)."
  },
  {
   "zh": "身经百战",
   "hv": "thân kinh bách chiến",
   "vn": "dày dạn trận mạc",
   "note": "Không phải “bách chiến bách thắng” (百战百胜)."
  },
  {
   "zh": "无与伦比",
   "hv": "vô dữ luân tỉ",
   "vn": "không gì sánh bằng",
   "note": "伦比 = sánh ngang."
  },
  {
   "zh": "半壁江山",
   "hv": "bán bích giang sơn",
   "vn": "nửa giang sơn",
   "note": "Nghĩa bóng: một nửa thị trường, doanh thu."
  },
  {
   "zh": "敲山震虎",
   "hv": "xao sơn chấn hổ",
   "vn": "rung cây nhát khỉ",
   "note": "Thành ngữ Việt “rung cây nhát khỉ” sát nghĩa nhất."
  },
  {
   "zh": "时过境迁",
   "hv": "thời quá cảnh thiên",
   "vn": "vật đổi sao dời",
   "note": "迁 = dời (thiên đô = dời đô)."
  }
 ],
 "trap": [
  {
   "zh": "微妙",
   "hv": "vi diệu",
   "vn": "tế nhị, khó nắm bắt",
   "warn": "BẪY: “vi diệu” tiếng Việt = huyền diệu, kỳ diệu (Phật pháp vi diệu). 微妙 là TẾ NHỊ, khó nói rõ: 关系很微妙 = quan hệ khá tế nhị."
  },
  {
   "zh": "附加",
   "hv": "phụ gia",
   "vn": "kèm thêm, phụ thêm",
   "warn": "BẪY: “phụ gia” tiếng Việt là chất phụ gia (= 添加剂). 附加 là KÈM THÊM: 附加条件, 附加费, 附加题."
  },
  {
   "zh": "初衷",
   "hv": "sơ trung",
   "vn": "ý định ban đầu, tâm nguyện ban đầu",
   "warn": "BẪY: đọc Hán Việt trùng với “sơ trung” (初中 = trung học cơ sở). 衷 = tấm lòng (衷心 = thật lòng): 不改初衷 = không đổi ý nguyện ban đầu."
  },
  {
   "zh": "打压",
   "hv": "đả áp",
   "vn": "chèn ép, dằn mặt",
   "warn": "Không phải “đàn áp” (镇压, dùng vũ lực). 打压 là chèn ép, gây sức ép, thường trong cạnh tranh: 打压对手, 打压价格."
  },
  {
   "zh": "发难",
   "hv": "phát nạn",
   "vn": "chất vấn, làm khó; khởi sự",
   "warn": "Không phải “gặp nạn”. 发难 = phát động công kích, chất vấn làm khó (发难苹果 = làm khó Apple)."
  },
  {
   "zh": "要命",
   "hv": "yếu mệnh",
   "vn": "gay go, chết người; …kinh khủng",
   "warn": "Không phải “cần mạng sống”. 更要命的是 = gay go hơn nữa là; 热得要命 = nóng kinh khủng."
  },
  {
   "zh": "路数",
   "hv": "lộ số",
   "vn": "đường lối, chiêu thức",
   "warn": "Không liên quan đến “số đường”. 路数 = cách làm, chiêu trò: 玩的都是……的路数."
  },
  {
   "zh": "乖乖",
   "hv": "quai quai",
   "vn": "ngoan ngoãn",
   "warn": "乖 Hán Việt “quai” trong 乖戾 nghĩa là ngang trái; nhưng 乖 / 乖乖 khẩu ngữ là NGOAN: 乖乖认罚 = ngoan ngoãn chịu phạt."
  },
  {
   "zh": "扯皮",
   "hv": "xả bì",
   "vn": "đùn đẩy, cãi cọ vô nguyên tắc",
   "warn": "Không phải “xé da”. 扯皮 = cãi cọ lằng nhằng, đùn đẩy trách nhiệm: 部门之间互相扯皮."
  }
 ]
};

var matchData = [
 {
  "left": "打破",
  "right": "垄断"
 },
 {
  "left": "解决",
  "right": "争端"
 },
 {
  "left": "附加",
  "right": "条件"
 },
 {
  "left": "摆脱",
  "right": "困境"
 },
 {
  "left": "稳固",
  "right": "地位"
 },
 {
  "left": "聘用",
  "right": "律师"
 },
 {
  "left": "开出",
  "right": "罚单"
 },
 {
  "left": "责令",
  "right": "整改"
 },
 {
  "left": "覆盖",
  "right": "成本"
 },
 {
  "left": "加强",
  "right": "监管"
 }
];

var fillData = [
 {
  "pre": "这款新手机用的是国产",
  "blank": "芯片",
  "post": "，性能一点儿也不比进口的差。",
  "hint": "(chip)",
  "ans": "芯片",
  "exp": "国产芯片 = chip sản xuất trong nước."
 },
 {
  "pre": "这家医院推出了“",
  "blank": "一站式",
  "post": "”服务，挂号、缴费、取药都在一个窗口完成。",
  "hint": "(trọn gói, một cửa)",
  "ans": "一站式",
  "exp": "一站式 + 服务: mọi thủ tục làm xong một chỗ."
 },
 {
  "pre": "两个部门互相",
  "blank": "扯皮",
  "post": "，一件小事拖了三个月都没解决。",
  "hint": "(đùn đẩy, cãi cọ)",
  "ans": "扯皮",
  "exp": "互相扯皮 — đùn đẩy trách nhiệm cho nhau."
 },
 {
  "pre": "新出台的规定进一步加强了对网络平台的",
  "blank": "监管",
  "post": "。",
  "hint": "(giám sát quản lý)",
  "ans": "监管",
  "exp": "加强 + 对……的监管."
 },
 {
  "pre": "这家公司去年的",
  "blank": "营收",
  "post": "突破了一百亿元，比前年增长了三成。",
  "hint": "(doanh thu)",
  "ans": "营收",
  "exp": "营收 = 营业收入; 突破 + con số."
 },
 {
  "pre": "做错了事被老师发现，他只好",
  "blank": "乖乖",
  "post": "地写了检讨。",
  "hint": "(ngoan ngoãn)",
  "ans": "乖乖",
  "exp": "乖乖 + 地 + V: ngoan ngoãn làm theo."
 },
 {
  "pre": "酒后驾车被交警拦下，他不但被开了",
  "blank": "罚单",
  "post": "，还被暂扣了驾驶证。",
  "hint": "(giấy phạt)",
  "ans": "罚单",
  "exp": "开罚单 = lập biên bản phạt."
 },
 {
  "pre": "我在这座城市生活了二十年",
  "blank": "有余",
  "post": "，早就把这里当成了第二故乡。",
  "hint": "(hơn, có lẻ)",
  "ans": "有余",
  "exp": "Số lượng + 有余 = hơn …: 二十年有余 = hơn hai mươi năm."
 },
 {
  "pre": "老城区的胡同又",
  "blank": "窄",
  "post": "又弯，汽车根本开不进去。",
  "hint": "(hẹp)",
  "ans": "窄",
  "exp": "又窄又弯 — vừa hẹp vừa ngoằn ngoèo."
 },
 {
  "pre": "商场把卖不出去的洗衣粉和热销的电饭锅",
  "blank": "捆绑",
  "post": "在一起销售，引起了顾客的不满。",
  "hint": "(bó lại, gộp)",
  "ans": "捆绑",
  "exp": "捆绑销售 = bán kèm, bán gộp (giống 搭售)."
 },
 {
  "pre": "那段吵架的视频在朋友圈里持续",
  "blank": "刷屏",
  "post": "，评论很快就超过了十万条。",
  "hint": "(phủ sóng mạng)",
  "ans": "刷屏",
  "exp": "刷屏 = xuất hiện dày đặc trên mạng xã hội."
 },
 {
  "pre": "读研究生的路很辛苦，但她始终不改",
  "blank": "初衷",
  "post": "，坚持做自己喜欢的研究。",
  "hint": "(ý định ban đầu)",
  "ans": "初衷",
  "exp": "不改初衷 = không đổi ý nguyện ban đầu (ví dụ giải nghĩa của sách)."
 },
 {
  "pre": "明天上午就要交报告，电脑却突然坏了，真",
  "blank": "要命",
  "post": "！",
  "hint": "(gay go, chết người)",
  "ans": "要命",
  "exp": "真要命 — than khi gặp chuyện gay go."
 },
 {
  "pre": "这几年，电动车的兴起彻底改变了汽车市场的",
  "blank": "格局",
  "post": "。",
  "hint": "(cục diện)",
  "ans": "格局",
  "exp": "改变 + 市场格局."
 },
 {
  "pre": "这位律师在知识产权",
  "blank": "业内",
  "post": "很有名气，很多大公司都请他打官司。",
  "hint": "(trong ngành)",
  "ans": "业内",
  "exp": "在……业内 = trong giới …"
 }
];

var sortData = [
 {
  "words": [
   "这家公司",
   "凭借",
   "技术优势",
   "在本地市场上",
   "一家独大",
   "。"
  ],
  "ans": "这家公司凭借技术优势在本地市场上一家独大。",
  "audio": "这家公司凭借技术优势在本地市场上一家独大。"
 },
 {
  "words": [
   "过高的",
   "许可费",
   "让",
   "不少小厂商",
   "苦不堪言",
   "。"
  ],
  "ans": "过高的许可费让不少小厂商苦不堪言。",
  "audio": "过高的许可费让不少小厂商苦不堪言。"
 },
 {
  "words": [
   "双方",
   "最终",
   "通过",
   "谈判",
   "解决了",
   "争端",
   "。"
  ],
  "ans": "双方最终通过谈判解决了争端。",
  "audio": "双方最终通过谈判解决了争端。"
 },
 {
  "words": [
   "他",
   "顶多",
   "迟到了",
   "五分钟",
   "，",
   "别生气了",
   "。"
  ],
  "ans": "他顶多迟到了五分钟，别生气了。",
  "audio": "他顶多迟到了五分钟，别生气了。"
 },
 {
  "words": [
   "监管部门",
   "责令",
   "这家企业",
   "限期",
   "整改",
   "。"
  ],
  "ans": "监管部门责令这家企业限期整改。",
  "audio": "监管部门责令这家企业限期整改。"
 },
 {
  "words": [
   "这种做法",
   "无形之中",
   "削弱了",
   "员工的",
   "积极性",
   "。"
  ],
  "ans": "这种做法无形之中削弱了员工的积极性。",
  "audio": "这种做法无形之中削弱了员工的积极性。"
 },
 {
  "words": [
   "与其",
   "抱怨",
   "，",
   "不如",
   "想办法",
   "解决问题",
   "。"
  ],
  "ans": "与其抱怨，不如想办法解决问题。",
  "audio": "与其抱怨，不如想办法解决问题。"
 },
 {
  "words": [
   "律师费",
   "根本",
   "无法",
   "覆盖",
   "省下来的",
   "钱",
   "。"
  ],
  "ans": "律师费根本无法覆盖省下来的钱。",
  "audio": "律师费根本无法覆盖省下来的钱。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "这句话用在这里不太＿＿＿，换个说法吧。",
  "opts": [
   "贴切",
   "亲切",
   "迫切",
   "密切"
  ],
  "ans": 0,
  "exp": "Nói về cách dùng từ có “đắt”, có sát hay không → 贴切. 亲切 = thân thiết; 迫切 = cấp bách; 密切 = mật thiết."
 },
 {
  "wrong": "两国之间的边界＿＿＿已经持续了几十年。",
  "opts": [
   "争端",
   "争吵",
   "争取",
   "竞争"
  ],
  "ans": 0,
  "exp": "Tranh chấp giữa hai quốc gia → 边界争端. 争吵 = cãi nhau (giữa người với người); 争取 = tranh thủ; 竞争 = cạnh tranh."
 },
 {
  "wrong": "这家企业利用自己的＿＿＿地位，强迫客户接受不合理的条件。",
  "opts": [
   "垄断",
   "判断",
   "中断",
   "果断"
  ],
  "ans": 0,
  "exp": "垄断地位 = vị thế độc quyền. Ba từ kia cùng chữ 断 nhưng nghĩa khác: 判断 = phán đoán; 中断 = gián đoạn; 果断 = quả quyết."
 },
 {
  "wrong": "长期熬夜会＿＿＿人体的免疫力。",
  "opts": [
   "削弱",
   "削减",
   "剥削",
   "减少"
  ],
  "ans": 0,
  "exp": "Làm cho sức đề kháng yếu đi → 削弱免疫力. 削减 = cắt giảm (kinh phí, nhân sự); 剥削 = bóc lột; 减少 đi với số lượng (减少次数)."
 },
 {
  "wrong": "购买这个套餐，需要另外支付一笔＿＿＿费用。",
  "opts": [
   "附加",
   "附近",
   "增加",
   "添加"
  ],
  "ans": 0,
  "exp": "附加费用 = phụ phí. 附近 = gần đó; 增加 / 添加 là động từ “thêm vào”, không làm định ngữ cho 费用 như vậy."
 },
 {
  "wrong": "住院半年以后，她终于＿＿＿了病痛的折磨。",
  "opts": [
   "摆脱",
   "摆设",
   "脱落",
   "推脱"
  ],
  "ans": 0,
  "exp": "摆脱 + 折磨 / 困境 / 命运 = thoát khỏi (ôn 摆脱 — 顶石 Bài 13). 摆设 = bày biện; 脱落 = rơi rụng; 推脱 = thoái thác."
 },
 {
  "wrong": "这个包＿＿＿值两百块，你被宰了！",
  "opts": [
   "顶多",
   "至少",
   "起码",
   "何况"
  ],
  "ans": 0,
  "exp": "Ước lượng mức TỐI ĐA, khẩu ngữ → 顶多. 至少 / 起码 = ít nhất (trái logic “bị chém giá”); 何况 = huống hồ."
 },
 {
  "wrong": "屋里闷热，＿＿＿窗外车声不断，我一夜都没睡好。",
  "opts": [
   "加之",
   "总之",
   "反之",
   "以致"
  ],
  "ans": 0,
  "exp": "Thêm một nguyên nhân nữa (văn viết) → 加之. 总之 = tóm lại; 反之 = ngược lại; 以致 = dẫn đến (đứng trước kết quả)."
 },
 {
  "wrong": "公司决定＿＿＿一批有经验的工程师来负责新项目。",
  "opts": [
   "聘用",
   "使用",
   "应用",
   "运用"
  ],
  "ans": 0,
  "exp": "Thuê người làm việc → 聘用人才 / 工程师. 使用 / 应用 / 运用 dùng cho đồ vật, phương pháp, kiến thức."
 },
 {
  "wrong": "交警给违章停车的司机开了一张＿＿＿。",
  "opts": [
   "罚单",
   "账单",
   "菜单",
   "名单"
  ],
  "ans": 0,
  "exp": "开罚单 = lập phiếu phạt. 账单 = hoá đơn; 菜单 = thực đơn; 名单 = danh sách."
 },
 {
  "wrong": "卫生部门＿＿＿这家餐厅停业整顿。",
  "opts": [
   "责令",
   "责怪",
   "责备",
   "负责"
  ],
  "ans": 0,
  "exp": "Cơ quan có thẩm quyền ra lệnh buộc làm → 责令. 责怪 / 责备 = trách móc; 负责 = phụ trách."
 },
 {
  "wrong": "受原材料涨价的影响，公司今年的利润大幅＿＿＿。",
  "opts": [
   "下滑",
   "下游",
   "下放",
   "下达"
  ],
  "ans": 0,
  "exp": "利润 + 大幅下滑 = tụt mạnh. 下游 = hạ nguồn (danh từ); 下放 = phân cấp xuống; 下达 = ban xuống (mệnh lệnh)."
 },
 {
  "wrong": "新的5G网络已经＿＿＿了全市所有地区。",
  "opts": [
   "覆盖",
   "掩盖",
   "遮盖",
   "盖住"
  ],
  "ans": 0,
  "exp": "Mạng lưới phủ sóng khu vực → 覆盖. 掩盖 = che giấu (sự thật); 遮盖 / 盖住 = che phủ bằng vật."
 },
 {
  "wrong": "他们俩的关系有点儿＿＿＿，大家都心照不宣。",
  "opts": [
   "微妙",
   "美妙",
   "奇妙",
   "巧妙"
  ],
  "ans": 0,
  "exp": "Quan hệ tế nhị khó nói → 微妙 (ôn 心照不宣 — 顶石 Bài 6). 美妙 = tuyệt đẹp; 奇妙 = kỳ diệu; 巧妙 = khéo léo."
 }
];

var translateData = [
 {
  "vi": "Thay vì ngồi chờ người khác giúp, chi bằng tự mình học lấy chút kiến thức pháp luật.",
  "zh": "与其坐等别人帮忙，不如自己学点儿法律知识。",
  "py": "Yǔqí zuòděng biérén bāngmáng, bùrú zìjǐ xué diǎnr fǎlǜ zhīshi.",
  "goiY": [
   "与其……不如……",
   "坐等",
   "法律知识"
  ],
  "giai": "Vế bị loại (坐等别人帮忙) đặt sau 与其, vế được chọn đặt sau 不如; “ngồi chờ” = 坐等."
 },
 {
  "vi": "Không ít doanh nghiệp vừa và nhỏ thua kiện; truy cho cùng nguyên nhân, chủ yếu là vì thiếu chứng cứ.",
  "zh": "不少中小企业打输了官司，究其原因，主要是缺少证据。",
  "py": "Bùshǎo zhōng-xiǎo qǐyè dǎshū le guānsi, jiū qí yuányīn, zhǔyào shì quēshǎo zhèngjù.",
  "goiY": [
   "究其原因",
   "打输官司",
   "缺少证据"
  ],
  "giai": "Nêu hiện tượng trước, rồi 究其原因 + 主要是 + nguyên nhân."
 },
 {
  "vi": "Các hãng điện thoại vừa phải mua chip, vừa phải trả khoản phí bằng sáng chế cao ngất, khổ không kể xiết.",
  "zh": "手机厂商既要买芯片，又要支付高额的专利费，苦不堪言。",
  "py": "Shǒujī chǎngshāng jì yào mǎi xīnpiàn, yòu yào zhīfù gāo'é de zhuānlìfèi, kǔbùkānyán.",
  "goiY": [
   "既……又……",
   "高额",
   "苦不堪言"
  ],
  "giai": "“cao ngất” = 高额 (định ngữ cho 专利费); kết bằng thành ngữ 苦不堪言 làm vị ngữ."
 },
 {
  "vi": "Án phạt lần này cùng lắm chỉ có tác dụng răn đe, khó mà thay đổi được cục diện của cả ngành.",
  "zh": "这次处罚顶多起到敲山震虎的作用，很难改变整个行业的格局。",
  "py": "Zhè cì chǔfá dǐngduō qǐdào qiāoshān-zhènhǔ de zuòyòng, hěn nán gǎibiàn zhěnggè hángyè de géjú.",
  "goiY": [
   "顶多",
   "敲山震虎",
   "格局"
  ],
  "giai": "顶多 + 起到……的作用; “cục diện” = 格局."
 },
 {
  "vi": "Có khi tiền thuê luật sư còn không bù nổi số tiền tiết kiệm được.",
  "zh": "有时候，聘请律师的费用连省下来的钱都覆盖不了。",
  "py": "Yǒushíhou, pìnqǐng lǜshī de fèiyong lián shěng xiàlai de qián dōu fùgài bù liǎo.",
  "goiY": [
   "覆盖",
   "连……都……",
   "聘请律师"
  ],
  "giai": "覆盖 ở đây theo nghĩa của bài khoá: thu bù được chi phí; 连……都 + 覆盖不了 nhấn mức độ."
 },
 {
  "vi": "Thời thế đổi thay, công ty từng một mình một chợ nay cũng phải đối mặt với cạnh tranh gay gắt.",
  "zh": "时过境迁，曾经一家独大的公司如今也不得不面对激烈的竞争。",
  "py": "Shíguò-jìngqiān, céngjīng yì jiā dú dà de gōngsī rújīn yě bùdébù miànduì jīliè de jìngzhēng.",
  "goiY": [
   "时过境迁",
   "一家独大",
   "不得不"
  ],
  "giai": "时过境迁 đứng đầu câu; 曾经一家独大的 làm định ngữ cho 公司; “phải” = 不得不 (bắt buộc)."
 }
];

var translateDataRev = [
 {
  "vi": "Kiện tụng không chỉ tốn tiền mà còn tốn thời gian, nên nhiều người thà nuốt giận làm thinh.",
  "zh": "打官司不仅费钱，还费时间，所以很多人宁愿忍气吞声。",
  "py": "Dǎguānsī bùjǐn fèi qián, hái fèi shíjiān, suǒyǐ hěn duō rén nìngyuàn rěnqì-tūnshēng.",
  "goiY": [
   "费钱 / 费时间 = tốn tiền / tốn thời gian",
   "忍气吞声 = nuốt giận làm thinh"
  ],
  "giai": "宁愿 dịch “thà”; giữ cặp “tốn tiền – tốn thời gian” cho câu Việt cân đối."
 },
 {
  "vi": "Mục đích ban đầu của chế độ bằng sáng chế là bảo vệ đổi mới sáng tạo, chứ không phải để vài doanh nghiệp ngồi không hưởng lợi.",
  "zh": "专利制度的初衷是保护创新，而不是让少数企业坐收渔利。",
  "py": "Zhuānlì zhìdù de chūzhōng shì bǎohù chuàngxīn, ér bú shì ràng shǎoshù qǐyè zuòshōu-yúlì.",
  "goiY": [
   "初衷 = mục đích ban đầu",
   "坐收渔利 = ngồi không hưởng lợi"
  ],
  "giai": "是……而不是…… → “là … chứ không phải …” tự nhiên hơn “mà không phải”."
 },
 {
  "vi": "Kiểu định giá nhìn mặt mà bán ấy, sớm muộn gì cũng làm mất lòng tin của khách hàng.",
  "zh": "看人下菜碟的定价方式，迟早会失去顾客的信任。",
  "py": "Kàn rén xià càidié de dìngjià fāngshì, chízǎo huì shīqù gùkè de xìnrèn.",
  "goiY": [
   "看人下菜碟 = nhìn mặt mà đối xử",
   "迟早 = sớm muộn gì"
  ],
  "giai": "Dịch thoát thành ngữ: “nhìn mặt mà bán” hợp ngữ cảnh định giá hơn dịch nguyên hình ảnh “dọn đĩa”."
 },
 {
  "vi": "Quản lý ngày càng chặt, thêm vào đó ý thức tự bảo vệ quyền lợi của người tiêu dùng không ngừng nâng cao, loại điều khoản bá quyền này đã hết đất sống.",
  "zh": "监管越来越严，加之消费者的维权意识不断提高，这种霸王条款已经行不通了。",
  "py": "Jiānguǎn yuèláiyuè yán, jiāzhī xiāofèizhě de wéiquán yìshí búduàn tígāo, zhè zhǒng bàwáng tiáokuǎn yǐjīng xíng bu tōng le.",
  "goiY": [
   "加之 = thêm vào đó",
   "维权意识 = ý thức bảo vệ quyền lợi",
   "行不通 = không còn đất sống, không áp dụng được"
  ],
  "giai": "霸王条款 dịch “điều khoản bá quyền / điều khoản bất công”; 行不通了 dịch thoát “hết đất sống”."
 },
 {
  "vi": "Vụ kiện kéo dài ba năm, hai bên đều tổn thương nặng nề, kẻ thắng thật sự hoá ra lại là đối thủ cạnh tranh.",
  "zh": "这场官司打了三年，双方都元气大伤，真正的赢家反倒是竞争对手。",
  "py": "Zhè chǎng guānsi dǎ le sān nián, shuāngfāng dōu yuánqì dà shāng, zhēnzhèng de yíngjiā fǎndào shì jìngzhēng duìshǒu.",
  "goiY": [
   "元气大伤 = tổn thương nặng nề",
   "反倒 = hoá ra lại (ôn 顶石 Bài 1)"
  ],
  "giai": "Câu này chính là cục diện “鹬蚌相争，渔翁得利”; 反倒 dịch “hoá ra lại” để giữ ý bất ngờ."
 }
];

var writingData = {
 "kieu": "sgk",
 "soChu": 500,
 "capDo": "顶石中文 · cao cấp",
 "tieuDe": "专利保护不应成为垄断的工具",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "huongDan": {
  "tieuDe": "Đề tự soạn theo chủ đề bài · Viết nghị luận theo lối nhượng bộ – phản bác (让步论证)",
  "gioiThieu": "ĐỀ TỰ SOẠN: phần 学以致用 của đơn vị 8 (法律篇) chỉ có MỘT đề viết của sách (妙笔生花《我的死亡谁做主》) — đề đó gắn với bài khoá 三 nên đã đưa vào bài 24. Bài 23 vì vậy dùng đề tự soạn theo đúng chủ đề bài khoá 二: bằng sáng chế và độc quyền. Đây là đề nghị luận khoảng 400–600 chữ. Kỹ năng luyện trong bài này là lối lập luận NHƯỢNG BỘ RỒI PHẢN BÁC (让步论证): trước hết thừa nhận phần hợp lý của ý kiến đối lập (诚然 / 固然 / 不可否认……), sau đó chuyển ý bằng 但是 / 然而 để nêu quan điểm của mình mạnh hơn. Cách viết này làm bài luận công bằng, chặt chẽ và rất hợp với đề tài pháp luật, nơi luôn có hai mặt lợi – hại. Tận dụng các cấu trúc của bài: 与其……不如……, 究其原因, 无形之中, 顶多, 加之, cùng các thành ngữ 一家独大, 坐收渔利, 苦不堪言, 两害相权取其轻, 时过境迁.",
  "buoc": [
   "Đọc đề, xác định luận điểm: bằng sáng chế phải được bảo hộ (để khuyến khích sáng tạo), nhưng không được biến thành công cụ độc quyền. Đặt đầu đề nêu thẳng luận điểm, ví dụ: 专利保护不应成为垄断的工具 / 保护创新，也要防止垄断.",
   "Mở bài (khoảng 80–100 chữ): nêu mục đích ban đầu (初衷) của chế độ bằng sáng chế, dùng 毋庸置疑 khẳng định vai trò của nó; rồi chuyển bằng 然而 để đặt vấn đề: bằng sáng chế bị lạm dụng sẽ ra sao.",
   "Thân bài 1 — dẫn chứng (khoảng 130–160 chữ): kể ngắn gọn trường hợp trong bài khoá (điều khoản bá quyền, phí theo giá máy, cấp phép ngược), dùng 究其原因 phân tích nguyên nhân, 无形之中 nêu hậu quả cho cả ngành. Chỉ dùng thông tin có trong bài khoá, không thêm số liệu không chắc chắn.",
   "Thân bài 2 — nhượng bộ rồi phản bác (khoảng 130–160 chữ): 诚然 / 固然 + thừa nhận ý kiến đối lập (hạn chế quá mức sẽ làm giảm động lực đổi mới); 但是 + quan điểm của em (quyền nào cũng có giới hạn); đưa giải pháp bằng 与其……不如…… (quản lý hợp lý, minh bạch hoá phí cấp phép).",
   "Kết bài (khoảng 60–80 chữ): dùng 时过境迁 hoặc 由此可见 (顶石 Bài 5) khép lại, quay về luận điểm: cân bằng giữa bảo hộ và cạnh tranh. Tự soát: đủ 400–600 chữ, có ít nhất một đoạn nhượng bộ – phản bác, dùng ít nhất 5 cấu trúc và 8 từ mới của bài."
  ]
 },
 "de": "（自拟题，非教材原题）请结合课文《高通：打官司打出的“江山”》，以“专利保护与市场垄断”为话题，写一篇议论文：专利制度应该如何既保护创新，又防止垄断？题目自拟。（400～600字）",
 "prompt": "(Đề tự soạn theo chủ đề bài, không phải đề của sách.) Dựa vào bài khoá “Qualcomm: “giang sơn” đánh được bằng kiện tụng”, lấy chủ đề “bảo hộ bằng sáng chế và độc quyền thị trường”, viết một bài nghị luận: chế độ bằng sáng chế nên làm thế nào để vừa bảo vệ đổi mới sáng tạo, vừa ngăn chặn độc quyền? Tự đặt đầu đề. (400–600 chữ)",
 "dan": [
  {
   "hoi": "专利制度的初衷是什么？为什么需要保护专利？",
   "goiY": "初衷是……；毋庸置疑，没有专利保护，……；谁还愿意……呢？"
  },
  {
   "hoi": "课文中的高通是怎样利用专利获取利益的？",
   "goiY": "凭借垄断地位……；一系列霸王条款……；坐收……的渔利；下游企业苦不堪言"
  },
  {
   "hoi": "专利被滥用会带来什么后果？",
   "goiY": "究其原因，……；无形之中削弱了……；一家独大，缺乏竞争，……"
  },
  {
   "hoi": "反对者会怎么说？你怎么回应？",
   "goiY": "诚然／固然，……；但是，权利是有边界的；与其……，不如……"
  },
  {
   "hoi": "你的结论和建议是什么？",
   "goiY": "罚单顶多只能敲山震虎；真正长久的办法是……；时过境迁，……；只有……才……"
  }
 ],
 "tuNen": [
  "初衷",
  "垄断",
  "霸王条款",
  "下游",
  "削弱",
  "监管",
  "争端",
  "格局",
  "覆盖",
  "条款",
  "无形之中",
  "究其原因",
  "与其……不如……",
  "顶多",
  "加之",
  "一家独大",
  "坐收渔利",
  "苦不堪言",
  "两害相权取其轻",
  "时过境迁",
  "不容小觑",
  "毋庸置疑"
 ],
 "cauTruc": [
  {
   "ten": "诚然／固然……，但是……",
   "nhan": "诚然",
   "vd": "诚然，专利保护能激励企业投入研发，但是保护一旦过度，就会变成少数企业限制竞争的武器。",
   "khi": "Đoạn nhượng bộ – phản bác: thừa nhận ý đối lập rồi chuyển sang quan điểm của mình."
  },
  {
   "ten": "毋庸置疑，……",
   "nhan": "毋庸置疑",
   "vd": "毋庸置疑，一项新技术从实验室走向市场，背后是多年的心血和巨大的投入。",
   "khi": "Mở bài: khẳng định một điều không ai phản đối trước khi nêu vấn đề (ôn 顶石 Bài 18)."
  },
  {
   "ten": "究其原因，（主要是）……",
   "nhan": "究其原因",
   "vd": "不少行业创新乏力，究其原因，往往是核心技术被少数企业牢牢握在手里。",
   "khi": "Phân tích nguyên nhân của hiện tượng nêu ở dẫn chứng."
  },
  {
   "ten": "……，（在）无形之中 + V",
   "nhan": "无形之中",
   "vd": "过高的许可费层层转嫁，无形之中抬高了消费者买手机的价格。",
   "khi": "Chỉ ra hậu quả âm thầm, gián tiếp."
  },
  {
   "ten": "与其……，不如……",
   "nhan": "与其",
   "vd": "与其等问题闹上法庭再去解决，不如事先制定透明、公平的许可规则。",
   "khi": "Đưa ra giải pháp tốt hơn ở đoạn kiến nghị."
  },
  {
   "ten": "……，加之……，（所以）……",
   "nhan": "加之",
   "vd": "研发投入越来越大，加之技术更新越来越快，企业更需要专利制度的保护。",
   "khi": "Bổ sung thêm một lý do theo lối văn viết."
  },
  {
   "ten": "由此可见，……",
   "nhan": "由此可见",
   "vd": "由此可见，专利制度用得好是创新的动力，用不好就成了竞争的障碍。",
   "khi": "Kết bài: rút ra kết luận từ dẫn chứng (ôn 顶石 Bài 5)."
  }
 ],
 "checklist": [
  "Bài viết đủ 400–600 chữ và có đầu đề tự đặt nêu rõ luận điểm chưa?",
  "Mở bài đã nêu mục đích ban đầu của bằng sáng chế rồi chuyển ý bằng 然而 để đặt vấn đề chưa?",
  "Có dẫn chứng từ bài khoá (điều khoản bá quyền, phí theo giá máy, cấp phép ngược…) và chỉ dùng thông tin chắc chắn chưa?",
  "Có ít nhất một đoạn nhượng bộ – phản bác (诚然／固然……，但是……) chưa?",
  "Đã dùng ít nhất 5 cấu trúc của bài (与其……不如……, 究其原因, 无形之中, 顶多, 加之…) và 8 từ mới chưa?",
  "Kết bài có quay về luận điểm, nêu ý cân bằng giữa bảo hộ và cạnh tranh chưa?"
 ],
 "model": {
  "zh": "专利保护不应成为垄断的工具\n专利制度的初衷是保护发明人的权益，鼓励技术创新。毋庸置疑，如果没有专利保护，企业辛辛苦苦研发出来的成果很容易被别人模仿，谁还愿意花大价钱搞研发呢？然而，专利一旦被滥用，就可能从保护创新的“盾牌”，变成限制竞争的“高墙”。\n课文中的高通就是一个典型的例子。手握大量核心专利的高通，凭借自己的垄断地位，推出了一系列霸王条款：不但收取高额的专利许可费，还要按手机整机的售价收费，甚至要求厂商反向授权，让下游企业苦不堪言。厂商明明只用了其中的一部分专利，却要按整部手机付费，难怪业内人士戏称这是购了“鸡腿”却要为“整鸡”买单。究其原因，是专利权缺乏必要的约束。这种做法表面上保护了一家企业的利益，实际上却在无形之中削弱了整个行业的创新能力。更何况，专利许可的规则十分复杂，加之中小企业往往看不懂合同，它们在谈判中几乎没有发言权，只能忍气吞声。\n诚然，专利权是企业的合法权利，限制过多也会挫伤企业研发的积极性。但是，任何权利都有边界。与其让少数巨头一家独大、坐收渔利，不如通过合理的监管，让更多企业参与公平竞争。监管部门的罚单顶多只能敲山震虎，真正长久的办法，是不断完善法律，让专利许可变得更加透明、公平。\n时过境迁，如今的手机芯片市场已经从一家独大走向了百家争鸣。由此可见，只有在保护创新和防止垄断之间找到平衡，专利制度才能真正成为推动社会进步的力量。",
  "py": "Zhuānlì bǎohù bù yīng chéngwéi lǒngduàn de gōngjù\nZhuānlì zhìdù de chūzhōng shì bǎohù fāmíngrén de quányì, gǔlì jìshù chuàngxīn. Wúyōng-zhìyí, rúguǒ méiyǒu zhuānlì bǎohù, qǐyè xīnxīnkǔkǔ yánfā chūlai de chéngguǒ hěn róngyì bèi biérén mófǎng, shuí hái yuànyì huā dà jiàqián gǎo yánfā ne? Rán'ér, zhuānlì yídàn bèi lànyòng, jiù kěnéng cóng bǎohù chuàngxīn de “dùnpái”, biànchéng xiànzhì jìngzhēng de “gāoqiáng”.\nKèwén zhōng de Gāotōng jiùshì yí ge diǎnxíng de lìzi. Shǒuwò dàliàng héxīn zhuānlì de Gāotōng, píngjiè zìjǐ de lǒngduàn dìwèi, tuīchū le yíxìliè bàwáng tiáokuǎn: búdàn shōuqǔ gāo'é de zhuānlì xǔkěfèi, hái yào àn shǒujī zhěngjī de shòujià shōufèi, shènzhì yāoqiú chǎngshāng fǎnxiàng shòuquán, ràng xiàyóu qǐyè kǔbùkānyán. Chǎngshāng míngmíng zhǐ yòng le qízhōng de yí bùfen zhuānlì, què yào àn zhěng bù shǒujī fùfèi, nánguài yènèi rénshì xìchēng zhè shì gòu le “jītuǐ” què yào wèi “zhěng jī” mǎidān. Jiū qí yuányīn, shì zhuānlìquán quēfá bìyào de yuēshù. Zhè zhǒng zuòfǎ biǎomiàn shàng bǎohù le yì jiā qǐyè de lìyì, shíjìshang què zài wúxíng zhīzhōng xuēruò le zhěnggè hángyè de chuàngxīn nénglì. Gèng hékuàng, zhuānlì xǔkě de guīzé shífēn fùzá, jiāzhī zhōng-xiǎo qǐyè wǎngwǎng kàn bu dǒng hétong, tāmen zài tánpàn zhōng jīhū méiyǒu fāyánquán, zhǐnéng rěnqì-tūnshēng.\nChéngrán, zhuānlìquán shì qǐyè de héfǎ quánlì, xiànzhì guòduō yě huì cuòshāng qǐyè yánfā de jījíxìng. Dànshì, rènhé quánlì dōu yǒu biānjiè. Yǔqí ràng shǎoshù jùtóu yì jiā dú dà, zuòshōu-yúlì, bùrú tōngguò hélǐ de jiānguǎn, ràng gèng duō qǐyè cānyù gōngpíng jìngzhēng. Jiānguǎn bùmén de fádān dǐngduō zhǐnéng qiāoshān-zhènhǔ, zhēnzhèng chángjiǔ de bànfǎ, shì búduàn wánshàn fǎlǜ, ràng zhuānlì xǔkě biànde gèngjiā tòumíng, gōngpíng.\nShíguò-jìngqiān, rújīn de shǒujī xīnpiàn shìchǎng yǐjīng cóng yì jiā dú dà zǒuxiàng le bǎijiā-zhēngmíng. Yóucǐ kějiàn, zhǐyǒu zài bǎohù chuàngxīn hé fángzhǐ lǒngduàn zhījiān zhǎodào pínghéng, zhuānlì zhìdù cáinéng zhēnzhèng chéngwéi tuīdòng shèhuì jìnbù de lìliang.",
  "vn": "Bảo hộ bằng sáng chế không nên trở thành công cụ độc quyền\nMục đích ban đầu của chế độ bằng sáng chế là bảo vệ quyền lợi của nhà phát minh, khuyến khích đổi mới công nghệ. Không còn nghi ngờ gì, nếu không có bảo hộ bằng sáng chế, thành quả mà doanh nghiệp vất vả nghiên cứu ra rất dễ bị người khác bắt chước, vậy ai còn muốn bỏ ra bộn tiền để làm nghiên cứu nữa? Thế nhưng, một khi bằng sáng chế bị lạm dụng, nó có thể từ “tấm khiên” bảo vệ sáng tạo biến thành “bức tường cao” ngăn cản cạnh tranh.\nQualcomm trong bài khoá là một ví dụ điển hình. Nắm trong tay lượng lớn bằng sáng chế cốt lõi, Qualcomm dựa vào vị thế độc quyền của mình tung ra hàng loạt điều khoản bá quyền: không chỉ thu phí cấp phép bằng sáng chế cao ngất, mà còn tính phí theo giá bán nguyên chiếc điện thoại, thậm chí bắt các hãng cấp phép ngược lại, khiến doanh nghiệp hạ nguồn khổ không kể xiết. Các hãng rõ ràng chỉ dùng một phần bằng sáng chế mà lại phải trả tiền theo cả chiếc điện thoại, thảo nào người trong ngành đùa rằng mua “cái đùi gà” mà phải trả tiền cho “cả con gà”. Truy cho cùng, nguyên nhân là quyền sáng chế thiếu sự ràng buộc cần thiết. Cách làm này bề ngoài bảo vệ lợi ích của một doanh nghiệp, nhưng thực tế lại âm thầm làm suy yếu năng lực đổi mới của cả ngành. Huống hồ quy tắc cấp phép bằng sáng chế vô cùng phức tạp, thêm vào đó doanh nghiệp vừa và nhỏ thường không hiểu nổi hợp đồng, trên bàn đàm phán họ gần như không có tiếng nói, chỉ đành nuốt giận làm thinh.\nĐành rằng quyền sáng chế là quyền hợp pháp của doanh nghiệp, hạn chế quá nhiều cũng sẽ làm nhụt nhuệ khí nghiên cứu của doanh nghiệp. Nhưng quyền nào cũng có giới hạn. Thay vì để vài ông lớn một mình một chợ, ngồi không hưởng lợi, chi bằng thông qua quản lý hợp lý để nhiều doanh nghiệp hơn được tham gia cạnh tranh công bằng. Những tấm phiếu phạt của cơ quan quản lý cùng lắm chỉ có tác dụng răn đe; cách làm lâu dài thật sự là không ngừng hoàn thiện pháp luật, để việc cấp phép bằng sáng chế trở nên minh bạch, công bằng hơn.\nThời thế đổi thay, thị trường chip điện thoại ngày nay đã đi từ cảnh một mình một chợ đến thế trăm nhà đua tiếng. Từ đó có thể thấy, chỉ khi tìm được sự cân bằng giữa bảo vệ đổi mới và ngăn chặn độc quyền, chế độ bằng sáng chế mới thật sự trở thành sức mạnh thúc đẩy xã hội tiến bộ."
 }
};

var speakingData = {
 "intro": "Phần nói gồm <b>3 câu 课前思考</b> (suy nghĩ trước bài, tr. 337) và các đề hợp với chủ đề bài khoá 二 (bằng sáng chế, quyền sở hữu trí tuệ) trong mục 学以致用 đơn vị 8: <b>对簿公堂（一）先声夺人</b> (vụ tranh chấp bằng sáng chế giải pháp hữu ích, 3 câu hỏi ngắn, tr. 364–365), <b>对簿公堂（二）孰是孰非</b> (vụ kiện bản quyền phim 《哪吒之魔童降世》, tr. 365), <b>针锋相对（一）</b> (tranh luận: vắc-xin có nên từ bỏ bằng sáng chế?) và <b>针锋相对（二）</b> (tranh luận về thuốc generic, tr. 367). Video tham khảo của sách không có trên web — nếu cô chiếu trên lớp thì xem trước rồi mới nói. Bấm loa nghe câu hỏi, đọc gợi ý, rồi <b>tự ghi âm câu trả lời của mình trước</b>, nói 1–2 phút — đừng đọc theo câu mẫu. Cố gắng dùng: 与其……不如……, 究其原因, 无形之中, 顶多, 加之, 苦不堪言, 忍无可忍, 两害相权取其轻, 不容小觑. Đề tài pháp luật: nói chừng mực, nêu ý kiến của mình nhưng tôn trọng cả hai phía.",
 "questions": [
  {
   "q_zh": "你周围的人是否有过为了保护个人权益而打官司的经历？",
   "q_vn": "Những người xung quanh em đã từng kiện tụng để bảo vệ quyền lợi cá nhân chưa?",
   "hint": "有 / 没有；什么事？怎么解决的？结果如何？　用：忍无可忍、忍气吞声、与其……不如……",
   "sample": "我身边真正打过官司的人不多，我表姐算一个。她在网上买了一台冰箱，送到家第二天就坏了，商家却一直推脱，不肯退换。她先是向平台投诉，没有结果，最后忍无可忍，去法院起诉了商家。官司不大，前后用了三个多月，商家最后赔了钱。她跟我说，遇到这种事，与其忍气吞声，不如拿起法律的武器保护自己。",
   "sample_vn": "Người xung quanh tôi thật sự từng ra toà không nhiều, chị họ tôi là một. Chị mua một chiếc tủ lạnh trên mạng, giao đến hôm sau đã hỏng, người bán lại cứ thoái thác, không chịu đổi trả. Chị khiếu nại lên sàn trước, không có kết quả, cuối cùng hết chịu nổi, kiện người bán ra toà. Vụ kiện không lớn, mất hơn ba tháng, cuối cùng người bán bồi thường. Chị bảo tôi, gặp chuyện như vậy, thay vì nuốt giận làm thinh, chi bằng cầm vũ khí pháp luật bảo vệ mình.",
   "note": "Ôn 忍无可忍, 忍气吞声 (顶石 Bài 13), 与其……不如……."
  },
  {
   "q_zh": "你们国家有没有特别著名的侵权案？最后怎么判决的？",
   "q_vn": "Ở nước em có vụ xâm phạm quyền nào đặc biệt nổi tiếng không? Cuối cùng phán quyết thế nào?",
   "hint": "Nói chung, không cần số liệu; chưa chắc thì dùng 我听说 / 据我了解 / 具体结果我记不太清了.　用：争端、不容小觑、究其原因",
   "sample": "据我了解，越南有一些比较有名的商标纠纷。我听说早年有的越南咖啡品牌在国外被别人抢先注册了商标，企业花了不少时间和精力，通过法律途径才把商标要回来。具体的判决过程我记不太清楚了，但这类争端让很多越南企业意识到，知识产权的价值不容小觑，进入国外市场之前一定要先注册商标。",
   "sample_vn": "Theo tôi biết, Việt Nam có một số tranh chấp nhãn hiệu khá nổi tiếng. Tôi nghe nói trước đây có thương hiệu cà phê Việt bị người khác đăng ký trước nhãn hiệu ở nước ngoài, doanh nghiệp tốn không ít thời gian, công sức, đi đường pháp lý mới đòi lại được. Chi tiết phán quyết tôi không nhớ rõ lắm, nhưng những tranh chấp như vậy khiến nhiều doanh nghiệp Việt nhận ra giá trị của sở hữu trí tuệ không thể xem thường, trước khi vào thị trường nước ngoài nhất định phải đăng ký nhãn hiệu trước.",
   "note": "Câu mẫu chỉ nói chung chung, có rào đón (据我了解, 我听说); khi nói trên lớp, em nên tự tìm hiểu một vụ việc cụ thể và nêu nguồn."
  },
  {
   "q_zh": "你觉得打官司是不是成本很高的事情？",
   "q_vn": "Em có thấy kiện tụng là việc rất tốn kém không?",
   "hint": "Chi phí tiền bạc, thời gian, tinh thần, quan hệ…　用：覆盖、顶多、两害相权取其轻、与其……不如……",
   "sample": "我觉得是。打官司的成本不只是律师费和诉讼费，还有时间和精力，有时候甚至会伤了多年的关系。就像课文里说的，请律师的费用可能根本无法覆盖省下来的钱。所以很多人两害相权取其轻，选择私下调解。不过，如果对方实在太过分，该打的官司还是要打，因为它维护的不只是自己的利益，还有公平。",
   "sample_vn": "Tôi thấy là có. Cái giá của kiện tụng không chỉ là phí luật sư, án phí, mà còn là thời gian, công sức, có khi còn làm sứt mẻ mối quan hệ nhiều năm. Như bài khoá nói, tiền thuê luật sư có khi chẳng bù nổi số tiền tiết kiệm được. Vì vậy nhiều người chọn cái hại nhẹ hơn, hoà giải riêng. Tuy vậy, nếu bên kia quá quắt, vụ kiện nào cần kiện thì vẫn phải kiện, vì nó bảo vệ không chỉ quyền lợi của mình mà còn cả sự công bằng.",
   "note": "Ôn 覆盖 (nghĩa trong bài: thu bù được chi phí), 两害相权取其轻."
  },
  {
   "q_zh": "对簿公堂（一）先声夺人：以下是xx年x月xx公司发生的……详情请见视频。填写表格并回答问题。（表格）案由：（　　）使用新型专利权纠纷案；涉案专利：（　　）。原告：源德胜塑胶电子公司，第（　　）次起诉，要求：1. 停止（　　）并（　　）库存；2. 赔偿损失（　　）元；3. 承担诉讼费及（　　）。被告：中山品创公司，不服，上诉。二审判决：最高人民法院，侵犯涉案专利权，（　　）侵权，驳回上诉，（　　）原判。不同意见：个体（　　），赔款过高。简答1：原告为什么提起诉讼？",
   "q_vn": "Đối chất trước toà (1) — Ra đòn phủ đầu: Dưới đây là chuyện xảy ra ở công ty xx vào tháng x năm xx… chi tiết xem video. Điền bảng và trả lời câu hỏi. (Bảng) Vụ việc: tranh chấp quyền bằng sáng chế “（　）使用新型” (gần như chắc chắn là 实用新型 — giải pháp hữu ích); bằng sáng chế liên quan: (　). Nguyên đơn: Công ty điện tử nhựa 源德胜, khởi kiện lần thứ (　), yêu cầu: 1. ngừng (　) và (　) hàng tồn kho; 2. bồi thường thiệt hại (　) tệ; 3. chịu án phí và (　). Bị đơn: Công ty 中山品创, không phục, kháng cáo. Phán quyết phúc thẩm: Toà án Nhân dân Tối cao — xâm phạm quyền bằng sáng chế liên quan, (　) xâm phạm, bác kháng cáo, (　) bản án sơ thẩm. Ý kiến khác: cá thể (　), tiền bồi thường quá cao. Câu hỏi ngắn 1: Vì sao nguyên đơn khởi kiện?",
   "hint": "Dựa vào bảng: ai kiện ai, kiện về cái gì, yêu cầu những gì.　用：侵犯、维权、与其……不如……、忍无可忍",
   "sample": "从表格来看，原告源德胜塑胶电子公司认为，中山品创公司的产品用了自己的专利技术，侵犯了它的专利权，所以把对方告上了法庭。它的要求有三条：停止侵权、处理相关的库存、赔偿损失，并且由被告承担诉讼费等费用。表格里还写着这是第几次起诉，说明原告大概不是第一次为这件事维权了，所以才忍无可忍，决定对簿公堂。",
   "sample_vn": "Nhìn vào bảng, nguyên đơn là công ty điện tử nhựa 源德胜 cho rằng sản phẩm của công ty 中山品创 đã dùng công nghệ được cấp bằng của mình, xâm phạm quyền sáng chế của mình, nên kiện bên kia ra toà. Họ có ba yêu cầu: ngừng xâm phạm, xử lý hàng tồn kho liên quan, bồi thường thiệt hại, và bị đơn phải chịu án phí cùng các chi phí khác. Bảng còn ghi đây là lần khởi kiện thứ mấy, cho thấy có lẽ nguyên đơn không phải lần đầu đòi quyền lợi vì chuyện này, nên mới hết chịu nổi mà quyết định đưa nhau ra toà.",
   "note": "先声夺人 = ra tay trước để áp đảo khí thế đối phương. 实用新型专利 = bằng độc quyền giải pháp hữu ích (loại bằng sáng chế cho cải tiến về hình dạng, cấu tạo sản phẩm). Các ô trống trong bảng phải điền theo video của sách (video không có trên web — nếu cô chiếu trên lớp thì điền rồi mới nói). Câu mẫu chỉ dựa vào những gì sách đã in trong bảng, không đoán số tiền hay chi tiết vụ án."
  },
  {
   "q_zh": "对簿公堂（一）简答2：为什么中山品创公司表示不服？",
   "q_vn": "Đối chất trước toà (1) — Câu hỏi ngắn 2: Vì sao công ty 中山品创 tỏ ra không phục?",
   "hint": "Bảng ghi bị đơn 不服，上诉. Nêu các lý do thường gặp khi bị đơn kháng cáo, rồi liên hệ cột 不同意见.　用：究其原因、顶多、无非",
   "sample": "表格里只写了被告“不服，上诉”。一般来说，被告不服无非有几种可能：一是认为自己的产品跟涉案专利并不一样，根本谈不上侵权；二是认为原告的这项专利本身就不该受到保护；三是觉得一审判的赔偿太高，自己顶多该赔一部分。从“不同意见”一栏写的“赔款过高”来看，赔偿金额显然是双方争论的焦点之一。中山品创具体是怎么说的，还要看视频才能确定。",
   "sample_vn": "Bảng chỉ ghi bị đơn “không phục, kháng cáo”. Nói chung, bị đơn không phục chẳng qua có mấy khả năng: một là cho rằng sản phẩm của mình khác với bằng sáng chế liên quan, hoàn toàn không phải xâm phạm; hai là cho rằng bản thân bằng sáng chế của nguyên đơn không đáng được bảo hộ; ba là thấy tiền bồi thường sơ thẩm xử quá cao, mình cùng lắm chỉ nên bồi thường một phần. Nhìn cột “ý kiến khác” ghi “tiền bồi thường quá cao” thì rõ ràng số tiền bồi thường là một trong những điểm tranh cãi chính của hai bên. Công ty 中山品创 cụ thể nói thế nào thì phải xem video mới chắc được.",
   "note": "Ôn 无非 (顶石 Bài 2), 顶多 (điểm 5). Câu mẫu cố ý nói “có mấy khả năng” vì sách không in lý do — đừng khẳng định điều không có trong tài liệu."
  },
  {
   "q_zh": "对簿公堂（一）简答3：法官如何回应不同意见？你怎么看？",
   "q_vn": "Đối chất trước toà (1) — Câu hỏi ngắn 3: Thẩm phán phản hồi ý kiến khác thế nào? Em nghĩ sao?",
   "hint": "Bảng ghi kết quả phúc thẩm: 驳回上诉，（　）原判 → toà không chấp nhận kháng cáo. Phần “em nghĩ sao” là ý kiến riêng: bồi thường cao có hợp lý không?　用：有恃无恐、敲山震虎、诚然……但是……",
   "sample": "法官具体说了什么，要看视频才知道；不过从结果来看，最高人民法院驳回了上诉，维持了原判，说明法院并没有采纳“赔款过高”的意见。我个人比较赞同这个判决。诚然，赔偿金额太高会让被告很难接受，但是，如果侵权的代价太小，侵权者就会有恃无恐，觉得仿冒比研发划算得多。判得重一点儿，不但能弥补原告的损失，还能对其他想走捷径的企业起到警示作用。",
   "sample_vn": "Thẩm phán cụ thể nói gì thì phải xem video mới biết; nhưng nhìn kết quả, Toà án Nhân dân Tối cao đã bác kháng cáo, giữ nguyên bản án sơ thẩm, cho thấy toà không chấp nhận ý kiến “tiền bồi thường quá cao”. Riêng tôi khá tán thành phán quyết này. Đành rằng tiền bồi thường quá cao khiến bị đơn khó chấp nhận, nhưng nếu cái giá của việc xâm phạm quá nhỏ, kẻ xâm phạm sẽ được thể làm càn, thấy làm nhái lời hơn nghiên cứu nhiều. Xử nặng một chút không chỉ bù đắp thiệt hại cho nguyên đơn mà còn có tác dụng răn đe những doanh nghiệp khác muốn đi đường tắt.",
   "note": "驳回上诉，维持原判 = bác kháng cáo, giữ nguyên bản án sơ thẩm — công thức cố định trong văn bản toà án (ô trống trước 原判 gần như chắc chắn là 维持). Ôn 有恃无恐 (điểm 13), lối 诚然……但是……."
  },
  {
   "q_zh": "对簿公堂（二）孰是孰非：2019年下半年，改编自中国传统神话故事的动漫电影《哪吒之魔童降世》掀起观影狂潮，其创造的50亿元票房成绩更是让它成为了中国动画电影票房一哥，创造了中国动画界的奇迹。然而，这部电影尚在上映期间，制作团队及出品方就被舞台剧《五维记忆》的著作权人告上法庭，并遭索赔5000万元。理由是其侵犯复制权、改编权和发行权。近日，这起案件在北京知识产权法院公开开庭审理，原被告双方在庭审中进行了针锋相对的辩论。请观看庭审纪实，并发表自己的看法。",
   "q_vn": "Ai đúng ai sai: Nửa cuối năm 2019, phim hoạt hình 《哪吒之魔童降世》 (Na Tra: Ma đồng giáng thế), chuyển thể từ truyện thần thoại truyền thống Trung Quốc, tạo nên cơn sốt phòng vé; doanh thu 5 tỷ nhân dân tệ đưa nó lên vị trí số một của phim hoạt hình Trung Quốc, tạo nên kỳ tích. Tuy nhiên, khi phim còn đang chiếu, ê-kíp sản xuất và đơn vị phát hành đã bị chủ sở hữu quyền tác giả vở kịch sân khấu 《五维记忆》 kiện ra toà, đòi bồi thường 50 triệu nhân dân tệ, với lý do xâm phạm quyền sao chép, quyền cải biên và quyền phát hành. Gần đây, vụ án được Toà án Sở hữu trí tuệ Bắc Kinh xét xử công khai; nguyên đơn và bị đơn tranh luận gay gắt tại phiên toà. Hãy xem phim tư liệu về phiên toà và nêu ý kiến của em.",
   "hint": "Không cần biết kết quả vụ án. Nêu tiêu chí đánh giá: hai tác phẩm giống nhau ở đâu — ý tưởng chung hay cách thể hiện cụ thể?　用：究其原因、无形之中、不容小觑",
   "sample": "我没有看过那部舞台剧，所以没法判断谁对谁错。不过我觉得，判断是否侵权，关键要看两部作品相似的是什么。哪吒的故事是中国传统神话，谁都可以改编；如果只是题材、思路相近，恐怕很难算侵权；但如果具体的情节、人物设计、台词都高度相似，那就另当别论了。这起官司也说明，在今天，著作权的分量不容小觑，创作者无论名气大小，都应该尊重别人的劳动成果。",
   "sample_vn": "Tôi chưa xem vở kịch đó nên không thể phán đoán ai đúng ai sai. Nhưng tôi nghĩ, xét có xâm phạm hay không, mấu chốt là hai tác phẩm giống nhau ở điểm gì. Chuyện Na Tra là thần thoại truyền thống Trung Quốc, ai cũng có thể chuyển thể; nếu chỉ giống về đề tài, hướng triển khai thì e là khó tính là xâm phạm; còn nếu tình tiết cụ thể, thiết kế nhân vật, lời thoại đều giống nhau rất nhiều thì lại là chuyện khác. Vụ kiện này cũng cho thấy, ngày nay sức nặng của quyền tác giả không thể xem thường; người sáng tác dù nổi tiếng hay không đều nên tôn trọng thành quả lao động của người khác.",
   "note": "Sách in “成成为了” — lỗi in thừa chữ, đã sửa thành 成为了. Câu mẫu giữ thái độ trung lập, không nêu kết quả vụ án."
  },
  {
   "q_zh": "针锋相对（一）：2020年新冠疫情爆发以来，注射疫苗成为抗击新冠病毒的主要手段。疫情之下，越来越多国家面临疫苗短缺的难题。一些国家领导人提出将支持豁免新冠肺炎疫苗的知识产权的WTO提案。他们认为此举是为了尽快普及安全有效的疫苗，结束新冠肺炎疫情。也有一些国家持反对意见，认为限制疫苗生产的因素不是专利，而是生产质量和生产能力，豁免专利可能对现有的疫苗生产带来严重影响。辩论题：你认为疫苗应该放弃专利吗？",
   "q_vn": "Tranh luận (1): Từ khi dịch COVID-19 bùng phát năm 2020, tiêm vắc-xin trở thành biện pháp chủ yếu để chống lại virus corona chủng mới. Trong đại dịch, ngày càng nhiều nước gặp phải tình trạng thiếu vắc-xin. Lãnh đạo một số nước tuyên bố sẽ ủng hộ đề xuất tại WTO về miễn trừ quyền sở hữu trí tuệ đối với vắc-xin COVID-19, cho rằng làm vậy là để nhanh chóng phổ cập vắc-xin an toàn, hiệu quả, chấm dứt đại dịch. Cũng có một số nước phản đối, cho rằng yếu tố hạn chế sản xuất vắc-xin không phải là bằng sáng chế mà là chất lượng và năng lực sản xuất, miễn trừ bằng sáng chế có thể ảnh hưởng nghiêm trọng đến việc sản xuất vắc-xin hiện có. Đề tranh luận: Em có cho rằng vắc-xin nên từ bỏ bằng sáng chế không?",
   "hint": "Chọn một phe (nên / không nên / chỉ tạm miễn trừ); thừa nhận lý lẽ của phe kia rồi phản bác.　用：诚然……但是……、究其原因、苦不堪言、与其……不如……",
   "sample": "我的看法是，疫苗的专利不应该完全放弃，但在疫情这样的特殊时期，可以暂时豁免。诚然，研发一种疫苗要冒很大的风险，投入的资金和时间都十分惊人，如果专利说放弃就放弃，以后哪家药企还肯带头研发呢？但是，疫情面前，疫苗短缺的国家苦不堪言，每拖一天都可能有更多人失去生命。与其让各国眼睁睁地等着少数药厂慢慢供货，不如在疫情期间放开专利，再由各国政府出钱补偿研发企业。当然，反方的意见也有道理：光有专利没有生产能力，照样造不出合格的疫苗，所以技术和设备上的支持同样少不了。",
   "sample_vn": "Quan điểm của tôi là bằng sáng chế vắc-xin không nên từ bỏ hoàn toàn, nhưng trong thời kỳ đặc biệt như đại dịch thì có thể tạm thời miễn trừ. Đành rằng nghiên cứu một loại vắc-xin phải chịu rủi ro rất lớn, tiền bạc và thời gian bỏ vào đều đáng kinh ngạc; nếu bằng sáng chế nói bỏ là bỏ, sau này hãng dược nào còn chịu đi đầu nghiên cứu? Nhưng trước đại dịch, các nước thiếu vắc-xin khổ không kể xiết, mỗi ngày chậm trễ có thể thêm nhiều người mất mạng. Thay vì để các nước trơ mắt chờ vài hãng dược cung cấp nhỏ giọt, chi bằng mở bằng sáng chế trong thời gian dịch, rồi chính phủ các nước bỏ tiền bù đắp cho doanh nghiệp nghiên cứu. Tất nhiên, ý kiến phe phản đối cũng có lý: chỉ có bằng sáng chế mà không có năng lực sản xuất thì vẫn không làm ra được vắc-xin đạt chuẩn, nên hỗ trợ về công nghệ và thiết bị cũng không thể thiếu.",
   "note": "豁免 huòmiǎn = miễn trừ; 提案 = đề xuất, kiến nghị; 此举 = việc làm này (văn viết). Câu mẫu chọn lập trường trung gian (tạm miễn trừ + bù đắp); em có thể chọn hẳn một phe. Ôn 诚然……但是……, 苦不堪言 (điểm 14), 与其……不如…… (điểm 1)."
  },
  {
   "q_zh": "针锋相对（二）：仿制药是指仿制原研药生产出来的药。1970年，有些国家颁布专利法允许制药公司仿制药品，使买不起正版药的人买到和正版药效果相差无几的仿制药，让贫困患者绝处逢生。2018年，中国上映的一部影片《我不是药神》，讲的就是与仿制药有关的故事。辩论题：你认为仿制药的存在有合理性吗？你认为专利法应该允许仿制药吗？",
   "q_vn": "Tranh luận (2): Thuốc generic là thuốc được sản xuất mô phỏng theo thuốc gốc. Năm 1970, một số nước ban hành luật sáng chế cho phép công ty dược sản xuất thuốc mô phỏng, giúp người không mua nổi thuốc chính hãng mua được thuốc generic có hiệu quả gần như tương đương, cho bệnh nhân nghèo tìm được đường sống. Năm 2018, bộ phim 《我不是药神》 (Tôi không phải thần dược) chiếu ở Trung Quốc kể chính câu chuyện liên quan đến thuốc generic. Đề tranh luận: Em cho rằng sự tồn tại của thuốc generic có hợp lý không? Luật sáng chế có nên cho phép thuốc generic không?",
   "hint": "Chọn một phe; thừa nhận ý của phe kia rồi phản bác.　用：两害相权取其轻、苦不堪言、与其……不如……、诚然……但是……",
   "sample": "我认为仿制药有它的合理性，专利法应该在一定条件下允许仿制药。诚然，研发一种新药要花很多年、投入大量资金，如果随便仿制，药厂就没有研发动力了。但是，药品和手机不一样，它关系到人的生命。很多病人被天价药折磨得苦不堪言，两害相权取其轻，与其让病人因为买不起药而失去生命，不如在专利到期后，或者在特殊情况下允许生产仿制药，同时给原研药企业合理的补偿。",
   "sample_vn": "Tôi cho rằng thuốc generic có lý do tồn tại hợp lý, luật sáng chế nên cho phép thuốc generic trong những điều kiện nhất định. Đành rằng nghiên cứu một loại thuốc mới mất nhiều năm, đổ vào rất nhiều vốn; nếu ai cũng tuỳ tiện sao chép thì hãng dược chẳng còn động lực nghiên cứu. Nhưng thuốc khác điện thoại, nó liên quan đến sinh mạng con người. Nhiều bệnh nhân bị thuốc giá trên trời hành cho khổ không kể xiết; trong hai cái hại chọn cái nhẹ, thay vì để người bệnh mất mạng vì không mua nổi thuốc, chi bằng cho phép sản xuất thuốc generic khi bằng sáng chế hết hạn hoặc trong trường hợp đặc biệt, đồng thời bù đắp hợp lý cho doanh nghiệp làm ra thuốc gốc.",
   "note": "Ôn 相差无几 (顶石 Bài 2 — có ngay trong đề), 两害相权取其轻, 苦不堪言, lối nhượng bộ – phản bác 诚然……但是……."
  }
 ]
};

var listenExamData = {
 "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Ở đây cũng vậy: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu. Sách không có file nghe — máy sẽ đọc.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 23 (kiện tụng, bằng sáng chế, độc quyền, quyền lợi người tiêu dùng)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "听说你们公司跟供应商的官司打赢了？恭喜啊！"
    },
    {
     "sp": "男",
     "zh": "赢是赢了，可是前前后后打了两年，律师费花了几十万，算下来顶多算打了个平手。"
    }
   ],
   "q": "男的认为这场官司怎么样？",
   "qvn": "Người đàn ông cho rằng vụ kiện này thế nào?",
   "opts": [
    "赢得很轻松",
    "虽然赢了，但代价很大",
    "输了很多钱",
    "到现在还没有结果"
   ],
   "ans": 1,
   "why": "赢是赢了 + 打了两年、律师费几十万 + 顶多算打了个平手 → thắng nhưng cái giá quá lớn.",
   "words": [
    "顶多",
    "官司"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "奇怪，我是这家店的老会员，怎么买的价格反而比新顾客还贵？"
    },
    {
     "sp": "女",
     "zh": "这就叫看人下菜碟儿，它以为老顾客不会货比三家。换了我，以后就不在这儿买了。"
    }
   ],
   "q": "女的认为这家店有什么问题？",
   "qvn": "Người phụ nữ cho rằng cửa hàng này có vấn đề gì?",
   "opts": [
    "东西质量不好",
    "店员态度很差",
    "离家太远了",
    "对不同的顾客区别对待"
   ],
   "ans": 3,
   "why": "看人下菜碟儿 = đối xử khác nhau tuỳ người: khách quen bị tính giá cao hơn.",
   "words": [
    "看人下菜碟儿"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "你签合同之前仔细看了吗？"
    },
    {
     "sp": "男",
     "zh": "说实话，几十页的条款，好多专业术语，我根本看不懂，只好硬着头皮签了。"
    },
    {
     "sp": "女",
     "zh": "那可不行，下次还是请个懂行的朋友帮你把把关吧。"
    }
   ],
   "q": "男的签合同时遇到了什么问题？",
   "qvn": "Khi ký hợp đồng người đàn ông gặp vấn đề gì?",
   "opts": [
    "看不懂合同条款",
    "合同的页数太少",
    "对方不让他看合同",
    "他忘了带身份证"
   ],
   "ans": 0,
   "why": "几十页的条款，好多专业术语，我根本看不懂 → không hiểu điều khoản. (Giống tình cảnh doanh nghiệp nhỏ trong bài khoá: 新合同根本看不懂.)",
   "words": [
    "条款"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "最近手机市场怎么这么热闹？"
    },
    {
     "sp": "女",
     "zh": "以前是一两个品牌一家独大，现在国产品牌纷纷崛起，竞争一激烈，价格自然就降下来了，最大的赢家是消费者。"
    }
   ],
   "q": "根据对话，现在的手机市场怎么样？",
   "qvn": "Theo đoạn hội thoại, thị trường điện thoại hiện nay thế nào?",
   "opts": [
    "仍然被一个品牌垄断",
    "消费者的选择越来越少",
    "竞争激烈，价格下降",
    "价格越来越高"
   ],
   "ans": 2,
   "why": "国产品牌纷纷崛起，竞争激烈，价格降下来了 → cạnh tranh gay gắt, giá giảm; 一家独大 là chuyện “trước đây”.",
   "words": [
    "一家独大",
    "崛起"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "河边那家造纸厂又被罚了？"
    },
    {
     "sp": "男",
     "zh": "是啊，环保部门不但开了罚单，还责令它停产整改。这回它总该乖乖听话了吧。"
    }
   ],
   "q": "关于那家造纸厂，下列哪项正确？",
   "qvn": "Về nhà máy giấy đó, câu nào dưới đây đúng?",
   "opts": [
    "被要求停产整改",
    "获得了环保奖",
    "已经搬走了",
    "没有受到处罚"
   ],
   "ans": 0,
   "why": "开了罚单 + 责令它停产整改 → bị phạt và bị buộc ngừng sản xuất để chấn chỉnh.",
   "words": [
    "罚单",
    "责令",
    "整改",
    "乖乖"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "你觉得专利保护是不是越严越好？"
    },
    {
     "sp": "女",
     "zh": "也不能这么说。保护太弱，没人愿意花钱搞研发；保护过度，又容易形成垄断，无形之中削弱了竞争。关键是要找到一个平衡点。"
    }
   ],
   "q": "女的认为专利保护应该怎么样？",
   "qvn": "Người phụ nữ cho rằng bảo hộ bằng sáng chế nên thế nào?",
   "opts": [
    "越严越好",
    "越弱越好",
    "在保护和竞争之间找到平衡",
    "完全取消"
   ],
   "ans": 2,
   "why": "关键是要找到一个平衡点 — cân bằng giữa khuyến khích nghiên cứu và chống độc quyền.",
   "words": [
    "垄断",
    "无形之中",
    "削弱"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói, em nói khác mà đúng yêu cầu vẫn được.",
 "items": [
  {
   "scene": "Bạn mua hàng online không đúng mô tả nhưng định bỏ qua vì ngại phiền.",
   "a": {
    "sp": "Bạn",
    "zh": "算了，几十块钱的东西，退货太麻烦了，就当买个教训吧。",
    "vn": "Thôi, đồ mấy chục tệ thôi, trả hàng phiền lắm, coi như mua một bài học vậy."
   },
   "need": [
    "Dùng 与其……不如……",
    "Khuyên bạn bảo vệ quyền lợi"
   ],
   "sample": "与其自认倒霉，不如联系平台客服申请退款。东西虽然便宜，可这是我们消费者应有的权益，你不维权，商家只会越来越有恃无恐。",
   "samplePy": "Yǔqí zì rèn dǎoméi, bùrú liánxì píngtái kèfú shēnqǐng tuìkuǎn. Dōngxi suīrán piányi, kě zhè shì wǒmen xiāofèizhě yīngyǒu de quányì, nǐ bù wéiquán, shāngjiā zhǐ huì yuèláiyuè yǒushì-wúkǒng.",
   "sampleVn": "Thay vì tự nhận xui xẻo, chi bằng liên hệ chăm sóc khách hàng của sàn xin hoàn tiền. Đồ tuy rẻ, nhưng đó là quyền lợi chính đáng của người tiêu dùng chúng ta; cậu không đòi, người bán chỉ càng được thể làm càn.",
   "tip": "与其 + phương án bị loại, 不如 + phương án tốt hơn; thêm 有恃无恐 (điểm 13) cho lời khuyên có sức nặng."
  },
  {
   "scene": "Đồng nghiệp hỏi vì sao doanh số quý này của nhóm giảm mạnh.",
   "a": {
    "sp": "Đồng nghiệp",
    "zh": "这个季度的销售额怎么下滑得这么厉害？",
    "vn": "Sao doanh số quý này tụt ghê vậy?"
   },
   "need": [
    "Dùng 究其原因",
    "Dùng 加之"
   ],
   "sample": "究其原因，主要是原材料涨价，成本上升了；加之竞争对手推出了更便宜的新品，我们的市场份额被抢走了不少。",
   "samplePy": "Jiū qí yuányīn, zhǔyào shì yuáncáiliào zhǎngjià, chéngběn shàngshēng le; jiāzhī jìngzhēng duìshǒu tuīchū le gèng piányi de xīnpǐn, wǒmen de shìchǎng fèn'é bèi qiǎngzǒu le bùshǎo.",
   "sampleVn": "Truy cho cùng, chủ yếu là nguyên liệu tăng giá, chi phí đội lên; thêm vào đó đối thủ tung ra sản phẩm mới rẻ hơn, thị phần của chúng ta bị giành mất khá nhiều.",
   "tip": "究其原因 mở phần giải thích; 加之 bổ sung nguyên nhân thứ hai — đúng phong cách báo cáo công việc."
  },
  {
   "scene": "Một người bạn bị công ty cũ nợ lương hai tháng, hỏi em có nên kiện không.",
   "a": {
    "sp": "Bạn",
    "zh": "公司欠了我两个月的工资，一直拖着不给，你说我要不要去告它？",
    "vn": "Công ty nợ tớ hai tháng lương, cứ dây dưa không trả, cậu bảo tớ có nên kiện không?"
   },
   "need": [
    "Dùng 两害相权取其轻 hoặc 忍无可忍",
    "Nêu các bước xử lý"
   ],
   "sample": "先别急着打官司，成本太高。你可以先拿着劳动合同和工资条跟公司好好谈谈；谈不拢的话，再去劳动部门投诉。两害相权取其轻，但如果它一直不给，到了忍无可忍的时候，就别再忍气吞声了。",
   "samplePy": "Xiān bié jízhe dǎguānsī, chéngběn tài gāo. Nǐ kěyǐ xiān ná zhe láodòng hétong hé gōngzītiáo gēn gōngsī hǎohǎo tántan; tán bu lǒng dehuà, zài qù láodòng bùmén tóusù. Liǎng hài xiāng quán qǔ qí qīng, dàn rúguǒ tā yìzhí bù gěi, dào le rěnwúkěrěn de shíhou, jiù bié zài rěnqì-tūnshēng le.",
   "sampleVn": "Đừng vội kiện, tốn kém lắm. Cậu có thể cầm hợp đồng lao động và phiếu lương đến nói chuyện đàng hoàng với công ty trước; không thoả thuận được thì khiếu nại lên cơ quan lao động. Hai cái hại chọn cái nhẹ, nhưng nếu họ cứ không trả, đến lúc hết chịu nổi thì đừng nuốt giận làm thinh nữa.",
   "tip": "Lời khuyên nên chừng mực, theo thứ tự từ nhẹ đến nặng; quy trình cụ thể mỗi nước khác nhau nên chỉ nói chung."
  },
  {
   "scene": "Thầy giáo hỏi em hiểu thế nào về chữ “江山” trong tên bài.",
   "a": {
    "sp": "Thầy giáo",
    "zh": "你怎么理解课文标题里的“江山”？",
    "vn": "Em hiểu thế nào về chữ “giang sơn” trong tên bài?"
   },
   "need": [
    "Dùng 一家独大 hoặc 半壁江山",
    "Giải thích nghĩa bóng"
   ],
   "sample": "这里的“江山”不是指国家政权，而是指商业市场。高通靠专利和官司打下了自己的“江山”，曾经在手机芯片行业一家独大；文中还说中国市场占据了它营收及利润的半壁江山。",
   "samplePy": "Zhèli de “jiāngshān” bú shì zhǐ guójiā zhèngquán, érshì zhǐ shāngyè shìchǎng. Gāotōng kào zhuānlì hé guānsi dǎxià le zìjǐ de “jiāngshān”, céngjīng zài shǒujī xīnpiàn hángyè yì jiā dú dà; wén zhōng hái shuō Zhōngguó shìchǎng zhànjù le tā yíngshōu jí lìrùn de bànbì-jiāngshān.",
   "sampleVn": "“Giang sơn” ở đây không chỉ chính quyền một nước mà chỉ thị trường kinh doanh. Qualcomm dựa vào bằng sáng chế và kiện tụng mà gây dựng “giang sơn” của mình, từng một mình một chợ trong ngành chip điện thoại; bài còn nói thị trường Trung Quốc chiếm nửa giang sơn doanh thu và lợi nhuận của nó.",
   "tip": "不是指……而是指…… — khung giải nghĩa rất hữu ích khi trả lời câu hỏi về từ ngữ."
  },
  {
   "scene": "Bạn đọc tin một tập đoàn lớn bị phạt mấy tỷ, hỏi em liệu có tác dụng gì không.",
   "a": {
    "sp": "Bạn",
    "zh": "罚了几十亿，你觉得真能改变什么吗？",
    "vn": "Phạt mấy chục tỷ, cậu thấy có thật sự thay đổi được gì không?"
   },
   "need": [
    "Dùng 顶多 hoặc 敲山震虎",
    "Dùng 不容小觑"
   ],
   "sample": "对那么大的企业来说，罚款顶多是敲山震虎，未必能伤筋动骨。不过，这种处罚的示范作用不容小觑，其他企业以后做事会更小心。",
   "samplePy": "Duì nàme dà de qǐyè láishuō, fákuǎn dǐngduō shì qiāoshān-zhènhǔ, wèibì néng shāngjīn-dònggǔ. Búguò, zhè zhǒng chǔfá de shìfàn zuòyòng bùróng-xiǎoqù, qítā qǐyè yǐhòu zuòshì huì gèng xiǎoxīn.",
   "sampleVn": "Với doanh nghiệp lớn như vậy, tiền phạt cùng lắm chỉ là rung cây nhát khỉ, chưa chắc đã làm họ tổn thương gân cốt. Nhưng tác dụng làm gương của án phạt này không thể xem thường, sau này các doanh nghiệp khác sẽ thận trọng hơn.",
   "tip": "Ý kiến hai mặt: 顶多…… (hạn chế) + 不过……不容小觑 (mặt tích cực)."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài 23 là bài bình luận kinh doanh trên mạng nên trộn nhiều tầng ngôn ngữ: thuật ngữ pháp lý – kinh tế (立案调查, 责令整改, 市场支配地位, 营收), văn viết (加之, 究其原因, 其), tiếng lóng mạng (刷屏, 互撕, 吃瓜群众) và khẩu ngữ (顶多, 乖乖, 要命, 扯皮, 看人下菜碟儿). Biết chọn đúng tầng ngôn ngữ cho đúng hoàn cảnh mới viết và nói tự nhiên.",
 "items": [
  {
   "scene": "Em viết bản tin kinh tế cho đài phát thanh của trường.",
   "a": "该公司因涉嫌垄断，已被监管部门立案调查。",
   "b": "那家公司好像搞垄断，被管事的部门盯上了。",
   "better": "a",
   "why": "Bản tin cần thuật ngữ chính xác, trang trọng: 该公司, 涉嫌, 立案调查. Câu b là khẩu ngữ (搞, 盯上了) và mơ hồ (好像)."
  },
  {
   "scene": "Em nhắn tin cho bạn thân về màn “khẩu chiến” giữa hai ông lớn công nghệ.",
   "a": "两家巨头互撕，我吃瓜吃得不亦乐乎！",
   "b": "两家大型企业之间的纠纷引起了本人的高度关注。",
   "better": "a",
   "why": "Nhắn tin bạn thân: tiếng lóng 互撕, 吃瓜 vui, gần gũi. Câu b như thông cáo chính thức, nhắn bạn nghe rất buồn cười."
  },
  {
   "scene": "Em viết đoạn kết cho bài luận về bằng sáng chế.",
   "a": "综上所述，专利保护与反垄断应当兼顾，二者不可偏废。",
   "b": "反正专利要保护，垄断也要管，两头都得顾着。",
   "better": "a",
   "why": "Bài luận: 综上所述, 应当兼顾, 不可偏废 súc tích, chặt chẽ. Câu b đúng ý nhưng quá khẩu ngữ (反正, 两头都得顾着)."
  },
  {
   "scene": "Em giải thích cho bà vì sao các hãng điện thoại kiện Qualcomm.",
   "a": "奶奶，就是那家公司仗着自己有技术欺负别人，大家不服，就去告它了。",
   "b": "奶奶，相关厂商就其滥用市场支配地位的行为提起了诉讼。",
   "better": "a",
   "why": "Nói với bà phải đơn giản, có hình ảnh (仗着……欺负别人, 不服, 告它). Câu b toàn thuật ngữ pháp lý, bà sẽ không hiểu."
  },
  {
   "scene": "Em soạn một điều khoản trong hợp đồng thuê nhà.",
   "a": "如乙方未按期支付租金，甲方有权解除本合同。",
   "b": "要是租房的人不按时给钱，房东就可以不租了。",
   "better": "a",
   "why": "Văn bản hợp đồng phải dùng ngôn ngữ pháp lý: 如……, 乙方 / 甲方, 有权解除本合同. Câu b là khẩu ngữ, thiếu chính xác, không có giá trị như một điều khoản."
  },
  {
   "scene": "Bạn khoe vừa mua một cái ví giá 500 tệ ở chợ, em thấy bị “chém”.",
   "a": "这个钱包顶多值一百块，你被宰了！",
   "b": "该钱包的价值至多不超过人民币一百元整。",
   "better": "a",
   "why": "Sách ghi rõ 顶多 多用于口语 — đúng chỗ dùng trong lời nói hằng ngày; 被宰了 là khẩu ngữ “bị chém giá”. Câu b (该, 至多, 人民币……元整) là giọng văn bản định giá."
  }
 ]
};

var retellData = {
 "intro": "Kể lại nội dung bài khoá bằng lời của chính em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý từng bước, bấm ghi âm rồi kể liền một mạch khoảng 2–3 phút, như thể em là bình luận viên kinh tế đang kể cho khán giả nghe câu chuyện “giang sơn” của Qualcomm.",
 "outline": [
  {
   "step": "高通和苹果的“口水战”引起了怎样的反应？网友是什么心态？",
   "cue": "口水战持续刷屏……巨头互撕……吃瓜群众看得不亦乐乎；与其说幸灾乐祸，不如说鹬蚌相争，渔翁得利更贴切；有人希望……也有人希望……打压",
   "words": [
    "口水战",
    "刷屏",
    "互撕",
    "不亦乐乎",
    "与其……不如……",
    "幸灾乐祸",
    "鹬蚌相争，渔翁得利",
    "贴切",
    "打压"
   ]
  },
  {
   "step": "高通与苹果打官司的心态为什么很微妙？",
   "cue": "有评论说……逼死苹果；苹果股价跌得一发不可收拾……仿佛落井下石；但毋庸置疑，初衷可不是……；发难苹果，让其左右为难，但不希望争端影响芯片领域的合作",
   "words": [
    "微妙",
    "一发不可收拾",
    "落井下石",
    "初衷",
    "发难",
    "左右为难",
    "争端",
    "芯片"
   ]
  },
  {
   "step": "高通是靠什么赚钱的？它的霸王条款有哪些？",
   "cue": "100亿台设备……无线通信行业巨擘；究其原因，有恃无恐……凭借垄断地位；一站式服务……高额专利许可费……整机售价的5%……戏称“鸡腿”“整鸡”；坐收5%的渔利",
   "words": [
    "巨擘",
    "究其原因",
    "有恃无恐",
    "垄断",
    "霸王条款",
    "下游",
    "一站式",
    "高额",
    "戏称",
    "坐收渔利"
   ]
  },
  {
   "step": "除了收费，高通还有哪些不合理的做法？结果怎么样？",
   "cue": "更要命的是……专利反向授权……稳固支配地位，无形之中削弱……；搭售、捆绑、对过期专利收费、附加不合理条件；看人下菜碟……义愤填膺、忍无可忍……反戈一击；2013年11月发改委立案调查",
   "words": [
    "要命",
    "反向",
    "稳固",
    "无形之中",
    "削弱",
    "搭售",
    "捆绑",
    "附加",
    "看人下菜碟儿",
    "义愤填膺",
    "忍无可忍",
    "反戈一击",
    "立案"
   ]
  },
  {
   "step": "高通为什么乖乖认罚？反垄断案带来了什么影响？",
   "cue": "玩转……路数……扯皮的能力无与伦比；身经百战，不容小觑；中国市场占据营收及利润的半壁江山……监管壁垒；两害相权取其轻……乖乖认罚；一年有余……60.88亿元罚单……责令整改；顶多是敲山震虎；中小企业……看不懂合同……律师费无法覆盖……摆脱不了“被欺负”的命运",
   "words": [
    "路数",
    "玩转",
    "扯皮",
    "无与伦比",
    "身经百战",
    "不容小觑",
    "半壁江山",
    "营收",
    "监管",
    "两害相权取其轻",
    "乖乖",
    "认罚",
    "罚单",
    "责令",
    "整改",
    "顶多",
    "敲山震虎",
    "聘用",
    "覆盖",
    "条款"
   ]
  },
  {
   "step": "如今高通面临怎样的局面？未来会怎样？",
   "cue": "时过境迁……从一家独大向百家争鸣发展；苹果、三星、华为纷纷崛起；销售渠道越来越窄……加之各国反垄断力度加强……利润率大幅下滑；多方不利的格局下……5G时代或将面临更多挑战",
   "words": [
    "时过境迁",
    "一家独大",
    "百家争鸣",
    "窄",
    "加之",
    "下滑",
    "格局"
   ]
  }
 ],
 "checklist": [
  "Có kể đủ 6 ý: khẩu chiến – tâm lý Qualcomm – cách kiếm tiền – các điều khoản bất hợp lý và vụ điều tra – chịu phạt và ảnh hưởng – thách thức tương lai?",
  "Có dùng ít nhất 4 cấu trúc của bài (与其……不如……, 究其原因, 无形之中, 顶多, 加之, 戏称)?",
  "Có dùng ít nhất 6 thành ngữ (鹬蚌相争，渔翁得利, 有恃无恐, 苦不堪言, 两害相权取其轻, 时过境迁, 一家独大…)?",
  "Có kể bằng lời của mình, giọng khách quan như bài khoá, không đọc thuộc từng câu?"
 ]
};

var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "选词填空（趁热打铁 一）",
  "vn": "Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "tu": [
   "百家争鸣",
   "毋庸置疑",
   "义愤填膺",
   "反戈一击",
   "无与伦比",
   "一家独大",
   "有恃无恐",
   "不容小觑"
  ],
  "cau": [
   {
    "s": "为了促进学术进步，评论界必须＿＿，不能强求统一。",
    "dap": [
     "百家争鸣"
    ],
    "giai": "Học thuật cần nhiều trường phái cùng tranh luận, đối lập với 强求统一 (ép phải thống nhất) → 百家争鸣 (nghĩa gốc: thời Xuân Thu – Chiến Quốc các nhà tư tưởng đua tiếng, chú thích 7)."
   },
   {
    "s": "敦煌壁画的美可谓＿＿，让人流连忘返。",
    "dap": [
     "无与伦比"
    ],
    "giai": "可谓 + thành ngữ khen ở mức cực điểm → 无与伦比 (điểm 20; sách cũng có 可谓无与伦比)."
   },
   {
    "s": "因为长期＿＿，缺乏竞争，创新能力急剧下降，因此产品迭代速度也大幅降低。",
    "dap": [
     "一家独大"
    ],
    "giai": "长期 + trạng thái không có đối thủ, đi liền với 缺乏竞争 → 一家独大 (điểm 27)."
   },
   {
    "s": "侵略者的暴行，令民众＿＿。",
    "dap": [
     "义愤填膺"
    ],
    "giai": "令 + 人 + phẫn nộ vì chính nghĩa trước tội ác → 义愤填膺 (điểm 17)."
   },
   {
    "s": "天赋影响到个人所能达到的高度，这点＿＿，但它并不能完全左右一个人的命运。",
    "dap": [
     "毋庸置疑"
    ],
    "giai": "这点 + 毋庸置疑 = điều này không còn nghi ngờ gì (nhượng bộ), vế sau 但 chuyển ý. 毋庸置疑 đã học ở 顶石 Bài 18 và có trong bài khoá: 但毋庸置疑，高通的初衷……"
   },
   {
    "s": "现代社会，广告在树立品牌形象和推销品牌方面的作用＿＿。",
    "dap": [
     "不容小觑"
    ],
    "giai": "作用 + 不容小觑 = tác dụng không thể xem thường (điểm 22)."
   },
   {
    "s": "较低的赔偿额度助长了这种不正当竞争行为，让商家变得越发＿＿。",
    "dap": [
     "有恃无恐"
    ],
    "giai": "Mức bồi thường thấp → kẻ vi phạm có chỗ dựa, chẳng sợ gì → 越发有恃无恐 (điểm 13; ôn 越发 — 顶石 Bài 2)."
   },
   {
    "s": "他一看情况不好，马上见风使舵，＿＿。",
    "dap": [
     "反戈一击"
    ],
    "giai": "见风使舵 = gió chiều nào che chiều ấy; thấy tình hình bất lợi liền quay sang chống phe cũ → 反戈一击 (điểm 19)."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "单项选择（趁热打铁 二）",
  "vn": "Chọn đáp án đúng. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "cau": [
   {
    "s": "当两个好朋友同时爱上一个人的时候，三个人之间的关系顿时变得（　）起来。",
    "opts": [
     "巧妙",
     "绝妙",
     "微妙",
     "细微"
    ],
    "ans": 2,
    "giai": "Quan hệ trở nên tế nhị, khó nói → 微妙 (关系微妙 — 词语搭配 của sách). 巧妙 = khéo léo; 绝妙 = tuyệt diệu; 细微 = nhỏ nhặt (细微的变化)."
   },
   {
    "s": "面对不景气的市场，企业大幅（　）了研发经费。",
    "opts": [
     "削减",
     "剥削",
     "削弱",
     "减弱"
    ],
    "ans": 0,
    "giai": "Cắt giảm một khoản tiền → 削减经费. 削弱 = làm yếu (sức mạnh, quyền lực); 减弱 = tự yếu đi; 剥削 = bóc lột. (Xem cặp 削弱 — 减弱 ở mục Từ gần nghĩa.)"
   },
   {
    "s": "解决（　）最好的方式就是双方先放下成见，加强沟通，求同存异。",
    "opts": [
     "事端",
     "争斗",
     "争议",
     "争端"
    ],
    "ans": 3,
    "giai": "“Hai bên” gác thành kiến, cầu đồng tồn dị → giải quyết mối tranh chấp giữa các bên → 解决争端 (từ mới 10; sách: 我们应当用和平方法解决国际争端). 事端 = chuyện rắc rối (thường 挑起事端 / 制造事端); 争斗 = đánh nhau; 争议 nhấn ý kiến bất đồng (thường 有争议 / 存在争议), không mạnh bằng. (Xem cặp 争端 — 争议.)"
   },
   {
    "s": "（　）粉不同于一般的粉丝，他们关注某个明星不是因为喜欢，而是为了挑刺儿。",
    "opts": [
     "黄",
     "红",
     "绿",
     "黑"
    ],
    "ans": 3,
    "giai": "黑粉 = anti-fan: theo dõi ngôi sao chỉ để bới móc (挑刺儿). 黄 / 红 / 绿 không ghép thành từ này. (Tiếng lóng mạng, cùng lớp với 刷屏, 互撕, 吃瓜群众 trong bài khoá.)"
   },
   {
    "s": "大热天三天两头的停电，大家（　）。",
    "opts": [
     "半壁江山",
     "苦不堪言",
     "有恃无恐",
     "左右为难"
    ],
    "ans": 1,
    "giai": "Trời nóng mà cứ dăm bữa nửa tháng lại mất điện → khổ không kể xiết → 苦不堪言 (điểm 14). 左右为难 cần hai lựa chọn khó; 有恃无恐 = cậy thế không sợ; 半壁江山 = nửa giang sơn."
   },
   {
    "s": "老师（　）我们认真复习，争取在期末考试中取得好成绩。",
    "opts": [
     "责令",
     "督促",
     "命令",
     "责怪"
    ],
    "ans": 1,
    "giai": "Thầy cô nhắc nhở, đôn đốc học sinh — giọng quan tâm → 督促. 责令 là cơ quan có thẩm quyền ra lệnh cưỡng chế (责令整改); 命令 quá nặng; 责怪 = trách móc. (Xem cặp 督促 — 责令.)"
   }
  ]
 },
 {
  "kieu": "gx",
  "de": "用所给的词语和句型回答问题（趁热打铁 三）",
  "vn": "Dùng từ ngữ và mẫu câu cho sẵn trả lời câu hỏi (dựa vào nội dung bài khoá). Sách không in đáp án — dưới đây là câu trả lời mẫu, em diễn đạt khác vẫn được nếu dùng đúng cấu trúc và đúng nội dung.",
  "cau": [
   {
    "s": "网友如何看待高通和苹果的“口水战”？",
    "tu": "与其……，不如……",
    "dap": "很多网友抱着看热闹的心态，吃瓜看得不亦乐乎。他们的心态与其说是“幸灾乐祸”，不如说是“鹬蚌相争，渔翁得利”更贴切：有人希望高通啃苹果一口，也有人希望苹果打压一把高通，两家斗得越厉害，旁观者越可能从中得到好处。",
    "giai": "Đoạn 1–2 bài khoá. Khung 与其说A，不如说B更贴切 — chọn cách nói chính xác hơn; bổ sung ý “hai bên đấu nhau, người ngoài được lợi”."
   },
   {
    "s": "高通的霸王条款对下游企业有何影响？",
    "tu": "坐收渔利，无形之中……",
    "dap": "高通在收取高额专利许可费的同时，还按厂商整机售价的5%收取专利使用费。2013年中国手机厂商的净利润不足0.5%，高通却坐收5%的渔利。它还要求厂商接受“专利反向授权协议”，这在无形之中削弱了其他企业的研发能力和研发动力，让下游企业苦不堪言。",
    "giai": "Đoạn 4–5 bài khoá: phí theo giá máy (坐收5%的渔利) + cấp phép ngược (无形之中削弱……) → doanh nghiệp hạ nguồn 苦不堪言."
   },
   {
    "s": "反垄断案对高通有何影响？",
    "tu": "乖乖……，顶多……，摆脱……命运",
    "dap": "由于中国市场占据高通营收及利润的半壁江山，高通两害相权取其轻，乖乖认罚，接受了60.88亿元的罚单，并全面整改。不过，这个案子并没有给高通带来什么实质性的影响，顶多就是敲山震虎，高通还是用合理的价格实现了其利益的合法化；而中小企业即使在整改之后，仍然摆脱不了“被欺负”的命运。",
    "giai": "Đoạn 8–9 bài khoá. Ba cấu trúc theo đúng thứ tự: 乖乖认罚 → 顶多就是敲山震虎 → 摆脱不了“被欺负”的命运 (chủ ngữ của vế cuối là doanh nghiệp vừa và nhỏ)."
   },
   {
    "s": "未来高通将面临何种挑战？",
    "tu": "一家独大，百家争鸣，加之……",
    "dap": "如今手机芯片产业已经从高通一家独大向百家争鸣发展，苹果、三星、华为等厂商纷纷崛起，芯片销售利润率迅速下降；高通自己不生产手机，芯片销售渠道越来越窄，价格越来越低，资本市场的压力越来越大。加之各国反垄断力度加强，高通不得不下调收费，专利授权费用利润率大幅下滑。失去垄断地位的高通，在5G时代或将面临更多的挑战。",
    "giai": "Đoạn cuối bài khoá. 从一家独大向百家争鸣发展 nêu sự đổi thay cục diện; 加之 bổ sung nguyên nhân thứ hai (chống độc quyền được siết chặt)."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 四）",
  "vn": "Dùng các từ cho sẵn điền vào đoạn văn. Khung có 9 từ nhưng chỉ có 8 chỗ trống — một từ không dùng đến. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "tu": [
   "毋庸置疑",
   "百家争鸣",
   "苦不堪言",
   "垄断",
   "义愤填膺",
   "不亦乐乎",
   "两害相权取其轻",
   "争端",
   "防不胜防"
  ],
  "cau": [
   {
    "s": "直到19世纪，科技才进入了首个＿＿的时代。专利制度的出现＿＿是其中极为重要的一个动因。当然，专利权并非不存在争议。有网友＿＿地指出：授予发明人以专利权这种排他性的独占权就是名正言顺的＿＿，高昂的专利费让一些下游企业＿＿。但也有人认为，与漫天山寨产品相比，＿＿，不应该因噎废食，而且虽然围绕专利保护一直＿＿不断，但这从另一方面也提高了人们的法律意识，＿＿？",
    "dap": [
     "百家争鸣",
     "毋庸置疑",
     "义愤填膺",
     "垄断",
     "苦不堪言",
     "两害相权取其轻",
     "争端",
     "不亦乐乎"
    ],
    "giai": "① 首个百家争鸣的时代 — thời đại đầu tiên khoa học kỹ thuật “trăm nhà đua tiếng”. ② 毋庸置疑 làm trạng ngữ: sự ra đời của chế độ bằng sáng chế không nghi ngờ gì là một động lực cực kỳ quan trọng. ③ 义愤填膺地指出 — bức xúc vạch ra. ④ 名正言顺的垄断 — sự độc quyền danh chính ngôn thuận (排他性的独占权 chính là độc quyền). ⑤ 让……苦不堪言. ⑥ So với hàng nhái tràn lan thì bằng sáng chế là cái hại nhẹ hơn → 两害相权取其轻 (đứng độc lập như một nhận định), rồi 不应该因噎废食 (không nên vì nghẹn mà bỏ ăn). ⑦ 争端不断 = tranh chấp không ngớt. ⑧ Câu kết có dấu hỏi: dùng 不亦乐乎 theo NGHĨA GỐC trong 《论语》 — “chẳng phải cũng đáng mừng sao?” (sách giải thích ở 成语 1). Từ thừa: 防不胜防 (phòng không xuể — 顶石 Bài 10), không hợp chỗ nào."
   }
  ]
 }
];

