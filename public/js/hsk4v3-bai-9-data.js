// HSK 4 (3.0) · Bai 9 — sinh boi tools/hsk4v3/gan.js tu tools/hsk4v3/bai-9/ (dung sua tay).
var vocabData = [
 {
  "n": 1,
  "zh": "祝",
  "py": "zhù",
  "pos": "Động từ",
  "vn": "chúc",
  "hv": "chúc",
  "em": "🎂",
  "lesson": 1,
  "explain": [
   "Nói lời mong điều tốt đẹp sẽ đến với người khác: 祝你生日快乐, 祝你成功."
  ],
  "usage": "祝 + người + điều tốt đẹp · 祝你生日快乐 · 祝大家新年快乐 · 祝他们越来越幸福.",
  "collo": [
   "祝你生日快乐",
   "祝你成功",
   "祝他们幸福",
   "祝你一路平安"
  ],
  "colloFull": [
   {
    "zh": "祝你生日快乐",
    "py": "Zhù nǐ shēngrì kuàilè",
    "vn": "chúc bạn sinh nhật vui vẻ"
   },
   {
    "zh": "祝你成功",
    "py": "Zhù nǐ chénggōng",
    "vn": "chúc bạn thành công"
   },
   {
    "zh": "祝他们幸福",
    "py": "Zhù tāmen xìngfú",
    "vn": "chúc họ hạnh phúc"
   },
   {
    "zh": "祝你一路平安",
    "py": "Zhù nǐ yílù píng'ān",
    "vn": "chúc bạn thượng lộ bình an"
   }
  ],
  "patterns": [
   {
    "s": "祝 + (người) + Adj / V-O",
    "m": "Lời chúc: 祝你考试顺利"
   },
   {
    "s": "祝 ≠ 祝贺",
    "m": "祝 = chúc điều sắp tới; 祝贺 = chúc mừng việc đã đạt được (祝贺你考上大学)"
   }
  ],
  "ex_zh": "家月，给你的，祝你生日快乐！",
  "ex_py": "Jiāyuè, gěi nǐ de, zhù nǐ shēngrì kuàilè!",
  "ex_vn": "Gia Nguyệt, tặng em này, chúc em sinh nhật vui vẻ!",
  "exList": [
   {
    "zh": "家月，给你的，祝你生日快乐！",
    "py": "Jiāyuè, gěi nǐ de, zhù nǐ shēngrì kuàilè!",
    "vn": "Gia Nguyệt, tặng em này, chúc em sinh nhật vui vẻ!"
   },
   {
    "zh": "祝你在新的一年里身体健康，工作顺利！",
    "py": "Zhù nǐ zài xīn de yì nián lǐ shēntǐ jiànkāng, gōngzuò shùnlì!",
    "vn": "Chúc bạn năm mới sức khỏe dồi dào, công việc thuận lợi!"
   }
  ],
  "hanzi": [
   {
    "c": "祝",
    "p": "zhù",
    "type": "会意字 · Chữ hội ý",
    "st": 9,
    "ord": "礻 → 兄",
    "rad": "礻 (kỳ – thần, cúng tế)",
    "mean": "chúc, cầu chúc",
    "tip": "Bàn thờ (礻) + người anh cả (兄) quỳ trước bàn thờ khấn vái → cầu mong điều tốt → chúc — 祝你生日快乐.",
    "cf": "兄 xiōng (anh trai) — không có 礻; 况 kuàng (tình hình) — bên trái là 冫",
    "w": "祝你 / 祝贺 / 祝福"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bất kể bận đến đâu, đến sinh nhật mẹ tôi đều gọi điện chúc mẹ sinh nhật vui vẻ.",
    "answer": "不管多忙，妈妈生日的时候我都会打电话祝她生日快乐。",
    "answerPy": "Bùguǎn duō máng, māma shēngrì de shíhou wǒ dōu huì dǎdiànhuà zhù tā shēngrì kuàilè.",
    "note": "Ôn 不管……都…… (Bài 8 · điểm 1).",
    "pair": "不管……都……"
   },
   {
    "promptLang": "vi",
    "prompt": "Nếu bạn thi đỗ, tôi sẽ mời bạn ăn cơm. Chúc bạn thi tốt!",
    "answer": "要是你考上了，我就请你吃饭。祝你考试顺利！",
    "answerPy": "Yàoshi nǐ kǎoshàng le, wǒ jiù qǐng nǐ chīfàn. Zhù nǐ kǎoshì shùnlì!",
    "note": "Ôn 要是……就…… (Bài 1 · điểm 2).",
    "pair": "要是……就……"
   }
  ]
 },
 {
  "n": 2,
  "zh": "巧克力",
  "py": "qiǎokèlì",
  "pos": "Danh từ",
  "vn": "sô-cô-la",
  "hv": "xảo khắc lực",
  "em": "🍫",
  "lesson": 1,
  "explain": [
   "Đồ ăn ngọt làm từ ca cao. Là từ phiên âm (chocolate) nên âm Hán Việt không mang nghĩa — chỉ cần nhớ âm qiǎokèlì."
  ],
  "usage": "一块巧克力 · 一盒巧克力 · 吃巧克力 · 巧克力蛋糕 · 送巧克力.",
  "collo": [
   "一块巧克力",
   "一盒巧克力",
   "巧克力蛋糕",
   "送巧克力"
  ],
  "colloFull": [
   {
    "zh": "一块巧克力",
    "py": "Yí kuài qiǎokèlì",
    "vn": "một miếng sô-cô-la"
   },
   {
    "zh": "一盒巧克力",
    "py": "Yì hé qiǎokèlì",
    "vn": "một hộp sô-cô-la"
   },
   {
    "zh": "巧克力蛋糕",
    "py": "Qiǎokèlì dàngāo",
    "vn": "bánh kem sô-cô-la"
   },
   {
    "zh": "送巧克力",
    "py": "Sòng qiǎokèlì",
    "vn": "tặng sô-cô-la"
   }
  ],
  "patterns": [
   {
    "s": "一块 / 一盒 + 巧克力",
    "m": "Lượng từ: 块 (miếng, thanh), 盒 (hộp)"
   },
   {
    "s": "花和巧克力",
    "m": "Món quà quen thuộc ngày sinh nhật, lễ tình nhân"
   }
  ],
  "ex_zh": "啊，好漂亮的花！还有巧克力！",
  "ex_py": "A, hǎo piàoliang de huā! Hái yǒu qiǎokèlì!",
  "ex_vn": "A, hoa đẹp quá! Còn có cả sô-cô-la nữa!",
  "exList": [
   {
    "zh": "啊，好漂亮的花！还有巧克力！",
    "py": "A, hǎo piàoliang de huā! Hái yǒu qiǎokèlì!",
    "vn": "A, hoa đẹp quá! Còn có cả sô-cô-la nữa!"
   },
   {
    "zh": "情人节那天，他送了女朋友一盒巧克力。",
    "py": "Qíng rén jié nàtiān, tā sòng le nǚpéngyou yì hé qiǎokèlì.",
    "vn": "Hôm lễ tình nhân, anh ấy tặng bạn gái một hộp sô-cô-la."
   }
  ],
  "hanzi": [
   {
    "c": "巧",
    "p": "qiǎo",
    "type": "左右结构 · Trái-phải",
    "st": 5,
    "ord": "工 (công) trái → 丂 phải",
    "rad": "工 (công – việc)",
    "mean": "khéo léo",
    "tip": "巧克力 là từ phiên âm mượn từ tiếng Anh \"chocolate\" — ba chữ 巧/克/力 chỉ dùng để ghi âm, không mang nghĩa gốc riêng.",
    "cf": "15万 dễ nhầm 15元 khi đọc nhanh — không liên quan đến từ này",
    "w": "巧克力 / 碰巧 / 技巧"
   },
   {
    "c": "克",
    "p": "kè",
    "type": "象形字 · Chữ tượng hình",
    "st": 7,
    "ord": "十 → 口 → 儿",
    "rad": "十 (thập – mười)",
    "mean": "khắc phục, chiến thắng; gam (g); dùng phiên âm (巧克力)",
    "tip": "Hình người đội chiếc mũ trụ nặng mà vẫn đứng vững → chịu được, thắng được → khắc phục; còn là đơn vị gam (克) và chữ phiên âm trong 巧克力.",
    "cf": "免 miǎn (miễn) — trên là 𠂊; 兑 duì — trên là 丷",
    "w": "巧克力 / 克服 / 公克"
   },
   {
    "c": "力",
    "p": "lì",
    "type": "独体字 · Chữ đơn",
    "st": 2,
    "ord": "𠃌 → 丿",
    "rad": "力 (lực)",
    "mean": "sức",
    "tip": "Chữ tượng hình cánh tay gồng SỨC → SỨC LỰC, kết hợp 气 thành 力气 = HƠI SỨC.",
    "cf": "刀 (dāo – \"dao\", tự dạng gần giống)",
    "w": "力气 / 努力 / 能力"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sô-cô-la ngon thì ngon thật, có điều ăn nhiều dễ béo.",
    "answer": "巧克力好吃是好吃，不过吃多了容易胖。",
    "answerPy": "Qiǎokèlì hǎochī shì hǎochī, búguò chī duō le róngyì pàng.",
    "note": "Ôn ×是×，不过…… (Bài 3 · điểm 1).",
    "pair": "×是×，不过……"
   },
   {
    "promptLang": "vi",
    "prompt": "Sô-cô-la ở cửa hàng này có loại đắng có loại ngọt, bạn thích loại nào?",
    "answer": "这家店的巧克力有苦的有甜的，你喜欢哪种？",
    "answerPy": "Zhè jiā diàn de qiǎokèlì yǒu kǔ de yǒu tián de, nǐ xǐhuan nǎ zhǒng?",
    "note": "Ôn 有A有B (Bài 8 · điểm 4).",
    "pair": "有A有B"
   }
  ]
 },
 {
  "n": 3,
  "zh": "感动",
  "py": "gǎndòng",
  "pos": "Tính từ / Động từ",
  "vn": "cảm động; làm cảm động",
  "hv": "cảm động",
  "em": "😢",
  "lesson": 1,
  "explain": [
   "Trong lòng xúc động vì tình cảm, việc tốt của người khác. Vừa là tính từ (很感动, 好感动 = cảm động quá) vừa là động từ (感动了我 = làm tôi cảm động)."
  ],
  "usage": "好感动 · 很感动 · 感动得哭了 · ……感动了大家 · 让人感动.",
  "collo": [
   "好感动",
   "感动得哭了",
   "感动了大家",
   "让人感动"
  ],
  "colloFull": [
   {
    "zh": "好感动",
    "py": "Hǎo gǎndòng",
    "vn": "cảm động quá"
   },
   {
    "zh": "感动得哭了",
    "py": "Gǎndòng de kū le",
    "vn": "cảm động đến phát khóc"
   },
   {
    "zh": "感动了大家",
    "py": "Gǎndòng le dàjiā",
    "vn": "làm mọi người cảm động"
   },
   {
    "zh": "让人感动",
    "py": "Ràng rén gǎndòng",
    "vn": "khiến người ta cảm động"
   }
  ],
  "patterns": [
   {
    "s": "(Sub) + 很 / 好 + 感动",
    "m": "Tính từ: tôi rất cảm động"
   },
   {
    "s": "A + 感动了 + B / A + 让 + B + 很感动",
    "m": "Động từ: A làm B cảm động"
   }
  ],
  "ex_zh": "好感动！我不说你也懂我在想什么。",
  "ex_py": "Hǎo gǎndòng! Wǒ bù shuō nǐ yě dǒng wǒ zài xiǎng shénme.",
  "ex_vn": "Cảm động quá! Em không nói anh cũng hiểu em đang nghĩ gì.",
  "exList": [
   {
    "zh": "好感动！我不说你也懂我在想什么。",
    "py": "Hǎo gǎndòng! Wǒ bù shuō nǐ yě dǒng wǒ zài xiǎng shénme.",
    "vn": "Cảm động quá! Em không nói anh cũng hiểu em đang nghĩ gì."
   },
   {
    "zh": "这个电影让很多人感动得哭了。",
    "py": "Zhège diànyǐng ràng hěn duō rén gǎndòng de kū le.",
    "vn": "Bộ phim này khiến rất nhiều người cảm động đến phát khóc."
   }
  ],
  "hanzi": [
   {
    "c": "感",
    "p": "gǎn",
    "type": "形声字 · Chữ hình thanh",
    "st": 13,
    "ord": "咸 → 心",
    "rad": "心 (tâm – tim)",
    "mean": "cảm thấy, cảm",
    "tip": "咸 (chỉ âm) + 心 (lòng): trong lòng có cảm giác → cảm. Đã gặp trong 感兴趣 (HSK3 Bài 5).",
    "cf": "咸 xián (mặn) — không có 心",
    "w": "感冒 / 感兴趣"
   },
   {
    "c": "动",
    "p": "dòng",
    "type": "左右结构 · Trái-phải (giản thể)",
    "st": 6,
    "ord": "云 trái → 力 phải",
    "rad": "力 (lực – sức mạnh)",
    "mean": "động, xúc động",
    "tip": "Bộ lực 力 (sức mạnh, tác động) → chịu tác động mà THAY ĐỔI trạng thái, mở rộng thành CẢM ĐỘNG (cảm xúc bị lay động).",
    "cf": "动 dễ nhầm với 云 (yún – \"mây\", chỉ khác bộ 力\")",
    "w": "感动 / 运动 / 动作"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhận được món quà của bạn, tôi cảm động đến mức không nói nên lời.",
    "answer": "收到你的礼物，我感动得说不出话来。",
    "answerPy": "Shōudào nǐ de lǐwù, wǒ gǎndòng de shuō bu chū huà lái.",
    "note": "Ôn bổ ngữ trạng thái Adj + 得 + … (HSK 3).",
    "pair": "感动得……"
   },
   {
    "promptLang": "vi",
    "prompt": "Câu chuyện của cô ấy đã làm mọi người cảm động, khiến chúng tôi hiểu tình bạn hơn.",
    "answer": "她的故事感动了大家，使我们更理解友情。",
    "answerPy": "Tā de gùshi gǎndòng le dàjiā, shǐ wǒmen gèng lǐjiě yǒuqíng.",
    "note": "Ôn 使 (Bài 7 · điểm 4).",
    "pair": "使 + người + V / Adj"
   }
  ]
 },
 {
  "n": 4,
  "zh": "浪漫",
  "py": "làngmàn",
  "pos": "Tính từ",
  "vn": "lãng mạn",
  "hv": "lãng mạn",
  "em": "🌹",
  "lesson": 1,
  "explain": [
   "Có không khí, cách làm đầy chất thơ và tình cảm, khiến người khác thấy ngọt ngào (thường nói về tình yêu, hẹn hò)."
  ],
  "usage": "很浪漫 · 浪漫的人 · 细心又浪漫 · 浪漫的晚餐.",
  "collo": [
   "很浪漫",
   "浪漫的晚餐",
   "浪漫的爱情",
   "细心又浪漫"
  ],
  "colloFull": [
   {
    "zh": "很浪漫",
    "py": "Hěn làngmàn",
    "vn": "rất lãng mạn"
   },
   {
    "zh": "浪漫的晚餐",
    "py": "Làngmàn de wǎncān",
    "vn": "bữa tối lãng mạn"
   },
   {
    "zh": "浪漫的爱情",
    "py": "Làngmàn de àiqíng",
    "vn": "tình yêu lãng mạn"
   },
   {
    "zh": "细心又浪漫",
    "py": "Xìxīn yòu làngmàn",
    "vn": "chu đáo lại lãng mạn"
   }
  ],
  "patterns": [
   {
    "s": "(既 / 又) + Adj + 又 + 浪漫",
    "m": "Hai tính chất cùng lúc: 细心又浪漫"
   },
   {
    "s": "浪漫 + 的 + N",
    "m": "Làm định ngữ: 浪漫的晚上"
   }
  ],
  "ex_zh": "你真是细心又浪漫。",
  "ex_py": "Nǐ zhēnshì xìxīn yòu làngmàn.",
  "ex_vn": "Anh đúng là vừa chu đáo vừa lãng mạn.",
  "exList": [
   {
    "zh": "你真是细心又浪漫。",
    "py": "Nǐ zhēnshì xìxīn yòu làngmàn.",
    "vn": "Anh đúng là vừa chu đáo vừa lãng mạn."
   },
   {
    "zh": "在海边看日落，既浪漫又舒服。",
    "py": "Zài hǎibiān kàn rì luò, jì làngmàn yòu shūfu.",
    "vn": "Ngắm hoàng hôn bên bờ biển vừa lãng mạn vừa dễ chịu."
   }
  ],
  "hanzi": [
   {
    "c": "浪",
    "p": "làng",
    "type": "左右结构 · Trái-phải",
    "st": 10,
    "ord": "氵 (thủy) trái → 良 (lương) phải",
    "rad": "氵 (thủy – nước)",
    "mean": "sóng nước, buông thả",
    "tip": "Bộ nước 氵 (sóng nước tràn lan, không kiểm soát) + 良(biểu âm) → mở rộng thành BUÔNG THẢ, KHÔNG TIẾT KIỆM, kết hợp 费(tiêu tốn) thành 浪费 = LÃNG PHÍ.",
    "cf": "狼 (láng – \"chó sói\", bộ 犭\")",
    "w": "浪费 / 浪漫 / 波浪"
   },
   {
    "c": "漫",
    "p": "màn",
    "type": "左右结构 · Trái-phải",
    "st": 14,
    "ord": "氵 (thủy) trái → 曼 (mạn) phải",
    "rad": "氵 (thủy – nước)",
    "mean": "tràn lan, mênh mông",
    "tip": "Bộ nước 氵 (lan tràn khắp nơi) + 曼 (kéo dài) → nước TRÀN LAN không giới hạn, mở rộng thành cảm xúc BAY BỔNG, LÃNG MẠN.",
    "cf": "慢 (màn – \"chậm\", bộ 忄 khác)",
    "w": "浪漫 / 漫画 / 弥漫"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Anh ấy vừa hài hước vừa lãng mạn, các bạn nữ đều rất thích anh ấy.",
    "answer": "他既幽默又浪漫，女同学都很喜欢他。",
    "answerPy": "Tā jì yōumò yòu làngmàn, nǚ tóngxué dōu hěn xǐhuan tā.",
    "note": "Ôn 既……又…… (Bài 4 · điểm 3).",
    "pair": "既……又……"
   },
   {
    "promptLang": "vi",
    "prompt": "Nếu muốn lãng mạn một chút thì chúng ta ra biển ngắm hoàng hôn đi.",
    "answer": "要是想浪漫一点儿，我们就去海边看日落吧。",
    "answerPy": "Yàoshi xiǎng làngmàn yìdiǎnr, wǒmen jiù qù hǎibiān kàn rì luò ba.",
    "note": "Ôn 要是……就…… (Bài 1 · điểm 2).",
    "pair": "要是……就……"
   }
  ]
 },
 {
  "n": 5,
  "zh": "幽默",
  "py": "yōumò",
  "pos": "Tính từ",
  "vn": "hài hước, dí dỏm",
  "hv": "u mặc",
  "em": "😄",
  "lesson": 1,
  "explain": [
   "Nói năng, cư xử vui, có duyên, khiến người khác bật cười. Là từ phiên âm (humour). Danh từ hay gặp: 幽默感 = khiếu hài hước."
  ],
  "usage": "很幽默 · 幽默的人 · 你的幽默 · 有幽默感.",
  "collo": [
   "很幽默",
   "幽默的话",
   "有幽默感",
   "特别幽默"
  ],
  "colloFull": [
   {
    "zh": "很幽默",
    "py": "Hěn yōumò",
    "vn": "rất hài hước"
   },
   {
    "zh": "幽默的话",
    "py": "Yōumò de huà",
    "vn": "câu nói dí dỏm"
   },
   {
    "zh": "有幽默感",
    "py": "Yǒu yōumògǎn",
    "vn": "có khiếu hài hước"
   },
   {
    "zh": "特别幽默",
    "py": "Tèbié yōumò",
    "vn": "đặc biệt hài hước"
   }
  ],
  "patterns": [
   {
    "s": "Sub + 很 / 特别 + 幽默",
    "m": "Nhận xét tính cách"
   },
   {
    "s": "幽默 ≠ 好笑",
    "m": "幽默 = khen người có duyên; 好笑 = buồn cười (đôi khi là chê)"
   }
  ],
  "ex_zh": "其实刚认识不久，你的幽默与耐心就很吸引我。",
  "ex_py": "Qíshí gāng rènshi bùjiǔ, nǐ de yōumò yǔ nàixīn jiù hěn xīyǐn wǒ.",
  "ex_vn": "Thật ra mới quen không lâu, sự hài hước và kiên nhẫn của anh đã rất thu hút em.",
  "exList": [
   {
    "zh": "其实刚认识不久，你的幽默与耐心就很吸引我。",
    "py": "Qíshí gāng rènshi bùjiǔ, nǐ de yōumò yǔ nàixīn jiù hěn xīyǐn wǒ.",
    "vn": "Thật ra mới quen không lâu, sự hài hước và kiên nhẫn của anh đã rất thu hút em."
   },
   {
    "zh": "我们的中文老师特别幽默，上课时大家总是笑个不停。",
    "py": "Wǒmen de Zhōngwén lǎoshī tèbié yōumò, shàngkè shí dàjiā zǒngshì xiào gè bù tíng.",
    "vn": "Thầy dạy tiếng Trung của chúng tôi đặc biệt hài hước, trong giờ học mọi người cười không ngớt."
   }
  ],
  "hanzi": [
   {
    "c": "幽",
    "p": "yōu",
    "type": "半包围结构 · Bán bao vây",
    "st": 9,
    "ord": "山 bao ngoài → 幺+幺 trong",
    "rad": "山 (sơn – núi)",
    "mean": "sâu kín, u tịch",
    "tip": "Bộ núi 山 bao quanh hai sợi tơ nhỏ 幺幺 (mờ nhạt) → nơi SÂU KÍN trong núi, mượn âm để phiên âm từ \"humor\" thành 幽默.",
    "cf": "幽 dễ nhầm với 幼 (yòu – \"trẻ nhỏ\", bộ 力 khác)",
    "w": "幽默 / 幽静 / 幽会"
   },
   {
    "c": "默",
    "p": "mò",
    "type": "形声字 · Chữ hình thanh",
    "st": 16,
    "ord": "黑 → 犬",
    "rad": "黑 (hắc – đen)",
    "mean": "im lặng, lặng lẽ; (viết) thuộc lòng",
    "tip": "Con chó (犬) trong bóng tối (黑, cũng chỉ âm mò) nằm im không sủa → im lặng — 沉默, 默默; trong 幽默 là phiên âm humour.",
    "cf": "墨 mò (mực) — dưới là 土; 黑 hēi (đen) — không có 犬",
    "w": "幽默 / 默默 / 沉默"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Anh ấy nói chuyện rất hài hước, ở bên anh ấy mọi người đều rất vui.",
    "answer": "他说话很幽默，跟他在一起，大家都很开心。",
    "answerPy": "Tā shuōhuà hěn yōumò, gēn tā zài yìqǐ, dàjiā dōu hěn kāixīn.",
    "note": "Mẫu 跟……在一起 (HSK 3).",
    "pair": "Sub + 很幽默"
   },
   {
    "promptLang": "vi",
    "prompt": "Lấy tính cách mà nói, anh ấy vừa hài hước vừa có kiên nhẫn.",
    "answer": "拿性格来说，他既幽默又有耐心。",
    "answerPy": "Ná xìnggé láishuō, tā jì yōumò yòu yǒu nàixīn.",
    "note": "Ôn 拿……来说 (Bài 7 · điểm 3) + 既……又…… (Bài 4 · điểm 3).",
    "pair": "拿……来说"
   }
  ]
 },
 {
  "n": 6,
  "zh": "耐心",
  "py": "nàixīn",
  "pos": "Tính từ / Danh từ",
  "vn": "kiên nhẫn; sự kiên nhẫn",
  "hv": "nại tâm",
  "em": "🧩",
  "lesson": 1,
  "explain": [
   "Không vội, không bực, bình tĩnh làm hoặc chờ đến cùng. Tính từ: 很耐心; danh từ: 有耐心 / 没有耐心."
  ],
  "usage": "很耐心 · 有耐心 / 没有耐心 · 耐心地 + V (耐心地解释).",
  "collo": [
   "有耐心",
   "没有耐心",
   "耐心地解释",
   "耐心等"
  ],
  "colloFull": [
   {
    "zh": "有耐心",
    "py": "Yǒu nàixīn",
    "vn": "có kiên nhẫn"
   },
   {
    "zh": "没有耐心",
    "py": "Méiyǒu nàixīn",
    "vn": "không có kiên nhẫn"
   },
   {
    "zh": "耐心地解释",
    "py": "Nàixīn de jiěshì",
    "vn": "kiên nhẫn giải thích"
   },
   {
    "zh": "耐心等",
    "py": "Nàixīn děng",
    "vn": "kiên nhẫn chờ"
   }
  ],
  "patterns": [
   {
    "s": "很 + 耐心 / 有 + 耐心",
    "m": "Tính từ / danh từ"
   },
   {
    "s": "耐心 + 地 + V",
    "m": "Làm trạng ngữ: kiên nhẫn làm gì"
   }
  ],
  "ex_zh": "你的幽默与耐心就很吸引我。",
  "ex_py": "Nǐ de yōumò yǔ nàixīn jiù hěn xīyǐn wǒ.",
  "ex_vn": "Sự hài hước và kiên nhẫn của anh đã rất thu hút em.",
  "exList": [
   {
    "zh": "你的幽默与耐心就很吸引我。",
    "py": "Nǐ de yōumò yǔ nàixīn jiù hěn xīyǐn wǒ.",
    "vn": "Sự hài hước và kiên nhẫn của anh đã rất thu hút em."
   },
   {
    "zh": "玩拼图需要很多耐心，我玩了一会儿就玩不下去了。",
    "py": "Wán pīn tú xūyào hěn duō nàixīn, wǒ wán le yíhuìr jiù wán bu xiàqu le.",
    "vn": "Chơi xếp hình cần rất nhiều kiên nhẫn, tôi chơi một lúc là không chơi nổi nữa."
   }
  ],
  "hanzi": [
   {
    "c": "耐",
    "p": "nài",
    "type": "左右结构 · Trái-phải",
    "st": 9,
    "ord": "而 (nhi) trái → 寸 (thốn) phải",
    "rad": "而 (nhi)",
    "mean": "chịu đựng",
    "tip": "Bộ 而 + 寸(biểu âm) → CHỊU ĐỰNG được lâu dài, kết hợp 心(lòng) thành 耐心 = KIÊN NHẪN (lòng chịu đựng bền bỉ).",
    "cf": "耐 dễ nhầm với 而 đơn lẻ (liên từ \"mà\")",
    "w": "耐心 / 忍耐 / 耐用"
   },
   {
    "c": "心",
    "p": "xīn",
    "type": "独体字 · Chữ đơn",
    "st": 4,
    "ord": "丶 → 乚 → 丶 → 丶",
    "rad": "心 (tâm)",
    "mean": "tim, lòng",
    "tip": "Chữ tượng hình quả TIM → LÒNG, kết hợp 开(mở) thành 开心 = MỞ LÒNG → VUI VẺ.",
    "cf": "必 (bì – \"ắt\", thêm một nét)",
    "w": "开心 / 心情 / 用心"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Dạy trẻ con nhất định phải có kiên nhẫn, nếu không trẻ sẽ không muốn học.",
    "answer": "教孩子一定要有耐心，否则孩子会不想学。",
    "answerPy": "Jiào háizi yídìng yào yǒu nàixīn, fǒuzé háizi huì bù xiǎng xué.",
    "note": "Ôn 否则 (Bài 8 · điểm 2).",
    "pair": "……，否则……"
   },
   {
    "promptLang": "vi",
    "prompt": "Bất kể học sinh hỏi bao nhiêu lần, cô giáo đều kiên nhẫn giải thích.",
    "answer": "不管学生问多少次，老师都耐心地解释。",
    "answerPy": "Bùguǎn xuésheng wèn duōshao cì, lǎoshī dōu nàixīn de jiěshì.",
    "note": "Ôn 不管……都…… (Bài 8 · điểm 1).",
    "pair": "不管……都……"
   }
  ]
 },
 {
  "n": 7,
  "zh": "吸引",
  "py": "xīyǐn",
  "pos": "Động từ",
  "vn": "thu hút, lôi cuốn",
  "hv": "hấp dẫn",
  "em": "🧲",
  "lesson": 1,
  "explain": [
   "Làm cho người khác chú ý, thích và muốn đến gần. Lưu ý: 吸引 là ĐỘNG TỪ (A 吸引 B). Muốn nói “rất hấp dẫn” (tính từ) thì dùng 很吸引人 / 有吸引力."
  ],
  "usage": "A + 吸引 + B · 很吸引我 · 吸引了很多人 · 被……吸引住.",
  "collo": [
   "吸引人",
   "吸引顾客",
   "被……吸引住",
   "吸引注意"
  ],
  "colloFull": [
   {
    "zh": "吸引人",
    "py": "Xīyǐn rén",
    "vn": "thu hút người ta"
   },
   {
    "zh": "吸引顾客",
    "py": "Xīyǐn gùkè",
    "vn": "thu hút khách hàng"
   },
   {
    "zh": "被……吸引住",
    "py": "Bèi…… xīyǐn zhù",
    "vn": "bị … thu hút"
   },
   {
    "zh": "吸引注意",
    "py": "Xīyǐn zhùyì",
    "vn": "thu hút sự chú ý"
   }
  ],
  "patterns": [
   {
    "s": "A + 吸引 + B",
    "m": "A thu hút B"
   },
   {
    "s": "B + 被 + A + 吸引住了",
    "m": "Câu bị động: B bị A thu hút"
   }
  ],
  "ex_zh": "其实刚认识不久，你的幽默与耐心就很吸引我。",
  "ex_py": "Qíshí gāng rènshi bùjiǔ, nǐ de yōumò yǔ nàixīn jiù hěn xīyǐn wǒ.",
  "ex_vn": "Thật ra mới quen không lâu, sự hài hước và kiên nhẫn của anh đã rất thu hút em.",
  "exList": [
   {
    "zh": "其实刚认识不久，你的幽默与耐心就很吸引我。",
    "py": "Qíshí gāng rènshi bùjiǔ, nǐ de yōumò yǔ nàixīn jiù hěn xīyǐn wǒ.",
    "vn": "Thật ra mới quen không lâu, sự hài hước và kiên nhẫn của anh đã rất thu hút em."
   },
   {
    "zh": "这家小店的咖啡又香又便宜，吸引了不少年轻人。",
    "py": "Zhè jiā xiǎodiàn de kāfēi yòu xiāng yòu piányi, xīyǐn le bùshǎo niánqīngrén.",
    "vn": "Cà phê của tiệm nhỏ này vừa thơm vừa rẻ, thu hút không ít người trẻ."
   }
  ],
  "hanzi": [
   {
    "c": "吸",
    "p": "xī",
    "type": "左右结构 · Trái-phải",
    "st": 6,
    "ord": "口 (khẩu) trái → 及 (cập) phải",
    "rad": "口 (khẩu – miệng)",
    "mean": "hút vào",
    "tip": "Bộ miệng 口 (hít thở) + 及 (đạt tới, kéo tới) → dùng MIỆNG kéo không khí vào = HÍT, mở rộng thành THU HÚT.",
    "cf": "吸 dễ nhầm với 极 (jí – \"cực kỳ\", bộ khác)",
    "w": "吸引 / 呼吸 / 吸烟"
   },
   {
    "c": "引",
    "p": "yǐn",
    "type": "左右结构 · Trái-phải",
    "st": 4,
    "ord": "弓 (cung) trái → 丨 phải",
    "rad": "弓 (cung)",
    "mean": "kéo, dẫn",
    "tip": "Chữ hội ý KÉO dây cung 弓 → KÉO, DẪN, kết hợp 起 thành 引起 = DẪN ĐẾN, GÂY RA.",
    "cf": "弘 (hóng – \"rộng lớn\", cũng bộ 弓)",
    "w": "引起 / 吸引 / 引导"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tôi đã bị sự hài hước của anh ấy thu hút.",
    "answer": "我被他的幽默吸引住了。",
    "answerPy": "Wǒ bèi tā de yōumò xīyǐn zhù le.",
    "note": "Câu bị động chữ 被 (HSK 3).",
    "pair": "被……吸引住"
   },
   {
    "promptLang": "vi",
    "prompt": "Thành phố này có núi có sông, thu hút rất nhiều du khách.",
    "answer": "这个城市有山有水，吸引了很多游客。",
    "answerPy": "Zhège chéngshì yǒu shān yǒu shuǐ, xīyǐn le hěn duō yóukè.",
    "note": "Ôn 有A有B (Bài 8 · điểm 4).",
    "pair": "有A有B"
   }
  ]
 },
 {
  "n": 8,
  "zh": "当时",
  "py": "dāngshí",
  "pos": "Danh từ",
  "vn": "lúc đó, khi ấy",
  "hv": "đương thời",
  "em": "⏳",
  "lesson": 1,
  "explain": [
   "Chỉ thời điểm trong quá khứ vừa được nhắc tới: “lúc đó, khi ấy”. Bẫy Hán Việt: “đương thời” trong tiếng Việt là “thời bấy giờ”, còn 当时 dùng được cả cho một khoảnh khắc cụ thể."
  ],
  "usage": "当时 + (Sub) + V · Sub + 当时 + V · 当时的情况.",
  "collo": [
   "当时的情况",
   "我当时",
   "当时还不知道",
   "在当时"
  ],
  "colloFull": [
   {
    "zh": "当时的情况",
    "py": "Dāngshí de qíngkuàng",
    "vn": "tình hình lúc đó"
   },
   {
    "zh": "我当时",
    "py": "Wǒ dāngshí",
    "vn": "tôi lúc đó"
   },
   {
    "zh": "当时还不知道",
    "py": "Dāngshí hái bù zhīdao",
    "vn": "lúc đó còn chưa biết"
   },
   {
    "zh": "在当时",
    "py": "Zài dāngshí",
    "vn": "vào thời điểm ấy"
   }
  ],
  "patterns": [
   {
    "s": "当时 + Sub + V / Sub + 当时 + V",
    "m": "当时 đứng trước hoặc sau chủ ngữ"
   },
   {
    "s": "当时……，现在……",
    "m": "So sánh lúc đó – bây giờ"
   }
  ],
  "ex_zh": "不过我当时也只把你当普通朋友。",
  "ex_py": "Búguò wǒ dāngshí yě zhǐ bǎ nǐ dāng pǔtōng péngyou.",
  "ex_vn": "Có điều lúc đó em cũng chỉ coi anh là bạn bình thường.",
  "exList": [
   {
    "zh": "不过我当时也只把你当普通朋友。",
    "py": "Búguò wǒ dāngshí yě zhǐ bǎ nǐ dāng pǔtōng péngyou.",
    "vn": "Có điều lúc đó em cũng chỉ coi anh là bạn bình thường."
   },
   {
    "zh": "我当时太紧张了，一句话也说不出来。",
    "py": "Wǒ dāngshí tài jǐnzhāng le, yí jù huà yě shuō bu chūlai.",
    "vn": "Lúc đó tôi căng thẳng quá, một câu cũng không nói ra được."
   }
  ],
  "hanzi": [
   {
    "c": "当",
    "p": "dāng",
    "type": "独体字 · Chữ đơn (giản thể)",
    "st": 6,
    "ord": "nét liền",
    "rad": "彐 (kệ, biến thể)",
    "mean": "khi, đảm nhận",
    "tip": "Chữ giản thể mang nghĩa ĐẢM ĐƯƠNG, ĐÚNG LÚC; 当……的时候 = ĐÚNG LÚC diễn ra việc gì đó = KHI.",
    "cf": "当 khi đọc \"dàng\" nghĩa là \"coi như, cho rằng\" (当作)",
    "w": "当……时候 / 当然 / 应当"
   },
   {
    "c": "时",
    "p": "shí",
    "type": "形声字 · Chữ hình thanh",
    "st": 7,
    "ord": "日 → 寸",
    "rad": "日 (nhật – mặt trời)",
    "mean": "thời, lúc",
    "tip": "……时 là cách nói gọn của ……的时候.",
    "cf": "的时候 (de shíhou)",
    "w": "时 / 时间 / 小时"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lúc đó tôi không kịp nói cảm ơn anh ấy.",
    "answer": "我当时没来得及跟他说谢谢。",
    "answerPy": "Wǒ dāngshí méi láidejí gēn tā shuō xièxie.",
    "note": "Ôn 来得及 / 来不及 (Bài 4 · điểm 4).",
    "pair": "当时没来得及……"
   },
   {
    "promptLang": "vi",
    "prompt": "Lúc đó tôi chỉ coi cô ấy là bạn bình thường, có điều bây giờ cô ấy là bạn gái tôi rồi.",
    "answer": "我当时只把她当普通朋友，不过现在她是我的女朋友了。",
    "answerPy": "Wǒ dāngshí zhǐ bǎ tā dāng pǔtōng péngyou, búguò xiànzài tā shì wǒ de nǚpéngyou le.",
    "note": "Ôn 不过 (Bài 2 · điểm 2); 把……当…… = coi … là ….",
    "pair": "把……当……"
   }
  ]
 },
 {
  "n": 9,
  "zh": "错过",
  "py": "cuòguò",
  "pos": "Động từ",
  "vn": "bỏ lỡ, lỡ",
  "hv": "thác quá",
  "em": "🚆",
  "lesson": 1,
  "explain": [
   "Để mất cơ hội, thời gian, chuyến xe… vì không kịp hoặc không nắm lấy. Bẫy: 错过 không phải “làm sai” (做错)."
  ],
  "usage": "错过机会 · 错过飞机 / 火车 · 错过了 · 哪能错过呢.",
  "collo": [
   "错过机会",
   "错过飞机",
   "错过时间",
   "错过了你"
  ],
  "colloFull": [
   {
    "zh": "错过机会",
    "py": "Cuòguò jīhuì",
    "vn": "bỏ lỡ cơ hội"
   },
   {
    "zh": "错过飞机",
    "py": "Cuòguò fēijī",
    "vn": "lỡ chuyến bay"
   },
   {
    "zh": "错过时间",
    "py": "Cuòguò shíjiān",
    "vn": "lỡ giờ"
   },
   {
    "zh": "错过了你",
    "py": "Cuòguò le nǐ",
    "vn": "bỏ lỡ bạn"
   }
  ],
  "patterns": [
   {
    "s": "错过 + N (机会 / 车 / 比赛)",
    "m": "Bỏ lỡ cái gì"
   },
   {
    "s": "哪能错过呢？",
    "m": "Câu hỏi tu từ: sao mà bỏ lỡ được (= nhất định không bỏ lỡ)"
   }
  ],
  "ex_zh": "如果你没有一直找我聊天儿，我们可能就错过了。",
  "ex_py": "Rúguǒ nǐ méiyǒu yìzhí zhǎo wǒ liáotiānr, wǒmen kěnéng jiù cuòguò le.",
  "ex_vn": "Nếu anh không luôn tìm em trò chuyện, có lẽ chúng mình đã lỡ nhau rồi.",
  "exList": [
   {
    "zh": "如果你没有一直找我聊天儿，我们可能就错过了。",
    "py": "Rúguǒ nǐ méiyǒu yìzhí zhǎo wǒ liáotiānr, wǒmen kěnéng jiù cuòguò le.",
    "vn": "Nếu anh không luôn tìm em trò chuyện, có lẽ chúng mình đã lỡ nhau rồi."
   },
   {
    "zh": "快走吧，再不走就来不及了，我们会错过火车的。",
    "py": "Kuài zǒu ba, zài bù zǒu jiù láibují le, wǒmen huì cuòguò huǒchē de.",
    "vn": "Đi nhanh thôi, không đi ngay thì không kịp, chúng ta sẽ lỡ tàu mất."
   }
  ],
  "hanzi": [
   {
    "c": "错",
    "p": "cuò",
    "type": "左右结构 · Trái-phải (giản thể)",
    "st": 13,
    "ord": "钅(kim) trái → 昔 phải",
    "rad": "钅 (kim)",
    "mean": "sai, lẫn",
    "tip": "Bộ kim 钅 + 昔 → nghĩa gốc là mạ vàng đan xen, mượn nghĩa LẪN LỘN → SAI, kết hợp 误 thành 错误 = SAI LẦM (ôn lại 误会 Bài 12).",
    "cf": "借 (jiè – \"mượn\", bộ 亻 + 昔)",
    "w": "错误 / 错 / 误会"
   },
   {
    "c": "过",
    "p": "guò",
    "type": "半包围结构 · Bán bao vây (giản thể)",
    "st": 6,
    "ord": "讠(biến thể) trái → 寸 phải",
    "rad": "辶 (sước – đi)",
    "mean": "qua, vượt quá",
    "tip": "Bộ đi 辶 + 寸(biểu âm) → hành động ĐI QUA, VƯỢT QUA, kết hợp 不(không) thành 不过 = KHÔNG QUA, mở rộng thành NHƯNG (chuyển ý) hoặc CHỈ (không vượt quá mức).",
    "cf": "讨 (tǎo – \"thảo luận\", bộ 讠\")",
    "w": "不过 / 经过 / 通过"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mau dậy đi, nếu không sẽ lỡ máy bay đấy.",
    "answer": "快起床吧，否则会错过飞机的。",
    "answerPy": "Kuài qǐchuáng ba, fǒuzé huì cuòguò fēijī de.",
    "note": "Ôn 否则 (Bài 8 · điểm 2).",
    "pair": "……，否则……"
   },
   {
    "promptLang": "vi",
    "prompt": "Cơ hội tốt như vậy có gì mà phải nghĩ, đừng bỏ lỡ.",
    "answer": "这么好的机会，有什么好想的，别错过了。",
    "answerPy": "Zhème hǎo de jīhuì, yǒu shénme hǎo xiǎng de, bié cuòguò le.",
    "note": "Ôn (没)有什么(好)×的 (Bài 6 · điểm 2).",
    "pair": "有什么好×的"
   }
  ]
 },
 {
  "n": 10,
  "zh": "幸运",
  "py": "xìngyùn",
  "pos": "Tính từ / Danh từ",
  "vn": "may mắn; sự may mắn",
  "hv": "hạnh vận",
  "em": "🍀",
  "lesson": 1,
  "explain": [
   "Gặp được điều tốt mà không phải ai cũng có: “may mắn”. Phân biệt với 幸福 (hạnh phúc) — từ số 11."
  ],
  "usage": "很幸运 · 觉得很幸运 · 幸运的是…… · 幸运的人.",
  "collo": [
   "很幸运",
   "幸运的是",
   "幸运的人",
   "双份幸运"
  ],
  "colloFull": [
   {
    "zh": "很幸运",
    "py": "Hěn xìngyùn",
    "vn": "rất may mắn"
   },
   {
    "zh": "幸运的是",
    "py": "Xìngyùn de shì",
    "vn": "điều may mắn là"
   },
   {
    "zh": "幸运的人",
    "py": "Xìngyùn de rén",
    "vn": "người may mắn"
   },
   {
    "zh": "双份幸运",
    "py": "Shuāng fèn xìngyùn",
    "vn": "may mắn nhân đôi"
   }
  ],
  "patterns": [
   {
    "s": "Sub + (觉得) + 很幸运",
    "m": "Thấy mình may mắn"
   },
   {
    "s": "幸运的是，……",
    "m": "Mở câu: điều may là …"
   }
  ],
  "ex_zh": "遇见你，我也觉得很幸运。",
  "ex_py": "Yùjiàn nǐ, wǒ yě juéde hěn xìngyùn.",
  "ex_vn": "Gặp được anh, em cũng thấy mình rất may mắn.",
  "exList": [
   {
    "zh": "遇见你，我也觉得很幸运。",
    "py": "Yùjiàn nǐ, wǒ yě juéde hěn xìngyùn.",
    "vn": "Gặp được anh, em cũng thấy mình rất may mắn."
   },
   {
    "zh": "我很幸运，刚到中国就认识了几个热情的中国朋友。",
    "py": "Wǒ hěn xìngyùn, gāng dào Zhōngguó jiù rènshi le jǐ gè rèqíng de Zhōngguó péngyou.",
    "vn": "Tôi rất may mắn, vừa đến Trung Quốc đã quen được mấy người bạn Trung Quốc nhiệt tình."
   }
  ],
  "hanzi": [
   {
    "c": "幸",
    "p": "xìng",
    "type": "会意字 · Chữ hội ý",
    "st": 8,
    "ord": "土 → 丷 → 干",
    "rad": "干 (can)",
    "mean": "may mắn, hạnh phúc",
    "tip": "Hình cái gông cùm — thoát được gông cùm là điều may → may mắn — 幸运, 幸福, 幸好.",
    "cf": "辛 xīn (cay, vất vả) — trên là 立; 李 lǐ — trên là 木, dưới là 子",
    "w": "幸运 / 幸福 / 幸好"
   },
   {
    "c": "运",
    "p": "yùn",
    "type": "形声字 · Chữ hình thanh",
    "st": 7,
    "ord": "云 → 辶",
    "rad": "辶 (sước – bước đi)",
    "mean": "chuyển động, vận chuyển",
    "tip": "辶 (bước đi) + 云 (mây, chỉ âm): mây trôi đi khắp nơi → chuyển động. 运动 (HSK2 Bài 7) = vận động, thể thao.",
    "cf": "远 yuǎn (xa – HSK2 Bài 2) — bên trong là 元",
    "w": "运动会 / 运动 / 运动员"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "May mắn là thời gian vẫn còn kịp, chúng tôi không lỡ chuyến bay.",
    "answer": "幸运的是，时间还来得及，我们没错过飞机。",
    "answerPy": "Xìngyùn de shì, shíjiān hái láidejí, wǒmen méi cuòguò fēijī.",
    "note": "Ôn 来得及 (Bài 4 · điểm 4).",
    "pair": "幸运的是……"
   },
   {
    "promptLang": "vi",
    "prompt": "Bạn không chỉ may mắn mà còn rất nỗ lực.",
    "answer": "你不仅很幸运，而且非常努力。",
    "answerPy": "Nǐ bùjǐn hěn xìngyùn, érqiě fēicháng nǔlì.",
    "note": "Ôn 不仅……而且…… (Bài 3 · điểm 2).",
    "pair": "不仅……而且……"
   }
  ]
 },
 {
  "n": 11,
  "zh": "幸福",
  "py": "xìngfú",
  "pos": "Tính từ / Danh từ",
  "vn": "hạnh phúc",
  "hv": "hạnh phúc",
  "em": "🏡",
  "lesson": 2,
  "explain": [
   "Cuộc sống, tình cảm đầy đủ, vui vẻ lâu dài. Phân biệt: 幸福 = trạng thái sống lâu dài; 快乐 / 开心 = vui trong lúc đó; 幸运 = gặp may."
  ],
  "usage": "很幸福 · 幸福的家庭 · 越来越幸福 · 生活幸福.",
  "collo": [
   "很幸福",
   "幸福的家庭",
   "幸福的生活",
   "越来越幸福"
  ],
  "colloFull": [
   {
    "zh": "很幸福",
    "py": "Hěn xìngfú",
    "vn": "rất hạnh phúc"
   },
   {
    "zh": "幸福的家庭",
    "py": "Xìngfú de jiātíng",
    "vn": "gia đình hạnh phúc"
   },
   {
    "zh": "幸福的生活",
    "py": "Xìngfú de shēnghuó",
    "vn": "cuộc sống hạnh phúc"
   },
   {
    "zh": "越来越幸福",
    "py": "Yuèláiyuè xìngfú",
    "vn": "ngày càng hạnh phúc"
   }
  ],
  "patterns": [
   {
    "s": "祝 + 你们 + 越来越幸福",
    "m": "Lời chúc đám cưới"
   },
   {
    "s": "幸福 ≠ 幸运",
    "m": "Hạnh phúc (trạng thái lâu dài) ≠ may mắn (gặp điều tốt)"
   }
  ],
  "ex_zh": "看到一飞和同乐结婚后这么幸福，我这个介绍人也特别开心。",
  "ex_py": "Kàndào Yīfēi hé Tónglè jiéhūn hòu zhème xìngfú, wǒ zhège jièshào rén yě tèbié kāixīn.",
  "ex_vn": "Thấy Nhất Phi và Đồng Lạc cưới nhau xong hạnh phúc như vậy, người làm mai như em cũng đặc biệt vui.",
  "exList": [
   {
    "zh": "看到一飞和同乐结婚后这么幸福，我这个介绍人也特别开心。",
    "py": "Kàndào Yīfēi hé Tónglè jiéhūn hòu zhème xìngfú, wǒ zhège jièshào rén yě tèbié kāixīn.",
    "vn": "Thấy Nhất Phi và Đồng Lạc cưới nhau xong hạnh phúc như vậy, người làm mai như em cũng đặc biệt vui."
   },
   {
    "zh": "随着生活越来越好，老人们也越来越幸福。",
    "py": "Suízhe shēnghuó yuèláiyuè hǎo, lǎorénmen yě yuèláiyuè xìngfú.",
    "vn": "Cùng với cuộc sống ngày càng tốt lên, người già cũng ngày càng hạnh phúc."
   }
  ],
  "hanzi": [
   {
    "c": "幸",
    "p": "xìng",
    "type": "会意字 · Chữ hội ý",
    "st": 8,
    "ord": "土 → 丷 → 干",
    "rad": "干 (can)",
    "mean": "may mắn, hạnh phúc",
    "tip": "Hình cái gông cùm — thoát được gông cùm là điều may → may mắn — 幸运, 幸福, 幸好.",
    "cf": "辛 xīn (cay, vất vả) — trên là 立; 李 lǐ — trên là 木, dưới là 子",
    "w": "幸运 / 幸福 / 幸好"
   },
   {
    "c": "福",
    "p": "fú",
    "type": "左右结构 · Trái-phải",
    "st": 13,
    "ord": "礻 (kỳ) trái → 畐 phải",
    "rad": "礻 (kỳ – thần linh, cúng tế)",
    "mean": "phúc, may mắn",
    "tip": "Bộ 礻 (thần linh phù hộ) + 畐 (đầy đủ, sung túc) → được THẦN PHÙ HỘ cho ĐẦY ĐỦ, sung túc = PHÚC, HẠNH PHÚC.",
    "cf": "副 (fù – \"phó, phụ\", cũng có 畐\" nhưng bộ khác)",
    "w": "幸福 / 福气 / 祝福"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chúc hai bạn ngày càng hạnh phúc!",
    "answer": "祝你们越来越幸福！",
    "answerPy": "Zhù nǐmen yuèláiyuè xìngfú!",
    "note": "Lời chúc ở cuối bài khoá 2.",
    "pair": "祝……越来越……"
   },
   {
    "promptLang": "vi",
    "prompt": "Bất kể cuộc sống thế nào, cả nhà ở bên nhau là rất hạnh phúc rồi.",
    "answer": "不管生活怎么样，一家人在一起都很幸福。",
    "answerPy": "Bùguǎn shēnghuó zěnmeyàng, yì jiārén zài yìqǐ dōu hěn xìngfú.",
    "note": "Ôn 不管……都…… (Bài 8 · điểm 1).",
    "pair": "不管……都……"
   }
  ]
 },
 {
  "n": 12,
  "zh": "尽管",
  "py": "jǐnguǎn",
  "pos": "Liên từ",
  "vn": "mặc dù, tuy",
  "hv": "tận quản",
  "em": "🔀",
  "lesson": 2,
  "explain": [
   "Liên từ nhượng bộ, nghĩa như 虽然: vế trước thừa nhận một sự thật, vế sau dùng 但是 / 可是 (+ 还是) nói kết quả trái lại. Âm Hán Việt “tận quản” không giúp đoán nghĩa — nhớ: 尽管 = mặc dù."
  ],
  "usage": "尽管……，但是 / 可是……(还是)…… · Sub + 尽管…… / 尽管 + Sub…….",
  "collo": [
   "尽管如此",
   "尽管很累",
   "尽管……，但是……",
   "尽管……，还是……"
  ],
  "colloFull": [
   {
    "zh": "尽管如此",
    "py": "Jǐnguǎn rúcǐ",
    "vn": "mặc dù vậy"
   },
   {
    "zh": "尽管很累",
    "py": "Jǐnguǎn hěn lèi",
    "vn": "mặc dù rất mệt"
   },
   {
    "zh": "尽管……，但是……",
    "py": "Jǐnguǎn……, dànshì……",
    "vn": "tuy … nhưng …"
   },
   {
    "zh": "尽管……，还是……",
    "py": "Jǐnguǎn……, háishi……",
    "vn": "dù … vẫn …"
   }
  ],
  "patterns": [
   {
    "s": "尽管 + A，但是 / 可是 + B",
    "m": "A là sự thật, B là kết quả trái chiều"
   },
   {
    "s": "尽管 ≈ 虽然",
    "m": "尽管 trang trọng hơn một chút"
   }
  ],
  "ex_zh": "他们尽管性格不同，但是有很多共同爱好。",
  "ex_py": "Tāmen jǐnguǎn xìnggé bùtóng, dànshì yǒu hěn duō gòngtóng àihào.",
  "ex_vn": "Họ tuy tính cách khác nhau nhưng có rất nhiều sở thích chung.",
  "exList": [
   {
    "zh": "他们尽管性格不同，但是有很多共同爱好。",
    "py": "Tāmen jǐnguǎn xìnggé bùtóng, dànshì yǒu hěn duō gòngtóng àihào.",
    "vn": "Họ tuy tính cách khác nhau nhưng có rất nhiều sở thích chung."
   },
   {
    "zh": "尽管外边下着大雨，可是来看比赛的人还是很多。",
    "py": "Jǐnguǎn wàibian xià zhe dàyǔ, kěshì lái kàn bǐsài de rén háishi hěn duō.",
    "vn": "Mặc dù bên ngoài đang mưa to nhưng người đến xem trận đấu vẫn rất đông."
   }
  ],
  "hanzi": [
   {
    "c": "尽",
    "p": "jǐn",
    "type": "独体字 · Chữ đơn (giản thể)",
    "st": 6,
    "ord": "nét liền",
    "rad": "尸 (thi, biến thể)",
    "mean": "hết, tận",
    "tip": "Chữ giản thể mang nghĩa ĐẾN TẬN CÙNG, HẾT MỨC; 尽管 mang nghĩa CHO DÙ (đến mức độ nào đó vẫn không đổi kết quả).",
    "cf": "尽 khi đọc \"jìn\" nghĩa là \"hết sức\" (尽力); đọc \"jǐn\" nghĩa là \"cho dù\" (尽管)",
    "w": "尽管 / 尽量 / 尽力"
   },
   {
    "c": "管",
    "p": "guǎn",
    "type": "上下结构 · Trên-dưới",
    "st": 14,
    "ord": "⺮ trên → 官 dưới",
    "rad": "⺮ (trúc)",
    "mean": "ống; quản",
    "tip": "Trúc ⺮ + 官(quan) → ống trúc; quan cầm ống → QUẢN LÝ. 不管 (Bài 3) = bất kể.",
    "cf": "官 (guān – quan)",
    "w": "管理 / 不管 / 管"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mặc dù đã muộn, nhưng chúng tôi vẫn kịp bắt chuyến xe cuối cùng.",
    "answer": "尽管已经很晚了，但是我们还来得及坐最后一班车。",
    "answerPy": "Jǐnguǎn yǐjīng hěn wǎn le, dànshì wǒmen hái láidejí zuò zuìhòu yì bān chē.",
    "note": "Ôn 来得及 (Bài 4 · điểm 4).",
    "pair": "尽管……，但是……"
   },
   {
    "promptLang": "vi",
    "prompt": "Mặc dù công việc rất bận, nhưng mỗi tuần anh ấy gọi điện cho bố mẹ ít nhất hai lần.",
    "answer": "尽管工作很忙，但是他每个星期至少给父母打两次电话。",
    "answerPy": "Jǐnguǎn gōngzuò hěn máng, dànshì tā měi gè xīngqī zhìshǎo gěi fùmǔ dǎ liǎng cì diànhuà.",
    "note": "Ôn 至少 (Bài 5 · điểm 1).",
    "pair": "尽管……，但是……"
   }
  ]
 },
 {
  "n": 13,
  "zh": "性格",
  "py": "xìnggé",
  "pos": "Danh từ",
  "vn": "tính cách",
  "hv": "tính cách",
  "em": "🎭",
  "lesson": 2,
  "explain": [
   "Đặc điểm tâm lý, cách đối xử với người và việc của một người: “tính cách”."
  ],
  "usage": "性格好 · 性格不同 · 性格阳光 · 性格很像.",
  "collo": [
   "性格好",
   "性格不同",
   "性格阳光",
   "性格特点"
  ],
  "colloFull": [
   {
    "zh": "性格好",
    "py": "Xìnggé hǎo",
    "vn": "tính cách tốt"
   },
   {
    "zh": "性格不同",
    "py": "Xìnggé bùtóng",
    "vn": "tính cách khác nhau"
   },
   {
    "zh": "性格阳光",
    "py": "Xìnggé yángguāng",
    "vn": "tính cách vui tươi"
   },
   {
    "zh": "性格特点",
    "py": "Xìnggé tèdiǎn",
    "vn": "đặc điểm tính cách"
   }
  ],
  "patterns": [
   {
    "s": "Ai đó + 性格 + Adj",
    "m": "Ai đó tính cách thế nào: 她性格很好"
   },
   {
    "s": "人好，性格也好",
    "m": "Khen một người toàn diện"
   }
  ],
  "ex_zh": "特别是同乐人好，性格也好，很有责任感。",
  "ex_py": "Tèbié shì Tónglè rén hǎo, xìnggé yě hǎo, hěn yǒu zérèngǎn.",
  "ex_vn": "Đặc biệt là Đồng Lạc người tốt, tính cách cũng tốt, rất có tinh thần trách nhiệm.",
  "exList": [
   {
    "zh": "特别是同乐人好，性格也好，很有责任感。",
    "py": "Tèbié shì Tónglè rén hǎo, xìnggé yě hǎo, hěn yǒu zérèngǎn.",
    "vn": "Đặc biệt là Đồng Lạc người tốt, tính cách cũng tốt, rất có tinh thần trách nhiệm."
   },
   {
    "zh": "我和姐姐性格不一样，她喜欢安静，我喜欢热闹。",
    "py": "Wǒ hé jiějie xìnggé bù yíyàng, tā xǐhuan ānjìng, wǒ xǐhuan rènao.",
    "vn": "Tôi và chị gái tính cách không giống nhau, chị ấy thích yên tĩnh, tôi thích náo nhiệt."
   }
  ],
  "hanzi": [
   {
    "c": "性",
    "p": "xìng",
    "type": "左右结构 · Trái-phải",
    "st": 8,
    "ord": "忄 trái → 生 phải",
    "rad": "忄 (tâm)",
    "mean": "tính",
    "tip": "Tâm 忄 + 生(sinh) → bản tính sinh ra → TÍNH. 性别 = giới tính; 性格 (Bài 8); 积极性 (Bài 15).",
    "cf": "姓 (xìng – họ, bộ 女)",
    "w": "性别 / 性格 / 积极性"
   },
   {
    "c": "格",
    "p": "gé",
    "type": "左右结构 · Trái-phải",
    "st": 10,
    "ord": "木 (mộc) trái → 各 (các) phải",
    "rad": "木 (mộc – cây, gỗ)",
    "mean": "tiêu chuẩn, khuôn phép",
    "tip": "Bộ gỗ 木 (khung, cây thước) + 各 (mỗi, riêng biệt) → mỗi thứ có KHUÔN KHỔ riêng, mở rộng thành TÍNH CÁCH (khuôn mẫu riêng của mỗi người).",
    "cf": "恪 (kè – \"cẩn thận\", có bộ 忄 khác)",
    "w": "性格 / 格式 / 合格"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hai người họ tính cách khác nhau, mỗi người có sở thích riêng.",
    "answer": "他们俩性格不同，各有各的爱好。",
    "answerPy": "Tāmen liǎ xìnggé bùtóng, gè yǒu gè de àihào.",
    "note": "Ôn 各×各的 (Bài 5 · điểm 3).",
    "pair": "各有各的……"
   },
   {
    "promptLang": "vi",
    "prompt": "So với anh trai, tính cách em trai sôi nổi hơn.",
    "answer": "跟哥哥相比，弟弟的性格更活泼。",
    "answerPy": "Gēn gēge xiāngbǐ, dìdi de xìnggé gèng huópō.",
    "note": "Ôn 跟……相比 (Bài 8 · điểm 3).",
    "pair": "跟……相比"
   }
  ]
 },
 {
  "n": 14,
  "zh": "共同",
  "py": "gòngtóng",
  "pos": "Tính từ",
  "vn": "chung; cùng (nhau)",
  "hv": "cộng đồng",
  "em": "🤝",
  "lesson": 2,
  "explain": [
   "Thuộc về nhiều người, hoặc cùng nhau làm: “chung, cùng”. Bẫy Hán Việt lớn: 共同 KHÔNG phải “cộng đồng” (cộng đồng = 社区 / 群体). Làm định ngữ: 共同爱好; làm trạng ngữ: 共同努力, 共同经营."
  ],
  "usage": "共同爱好 · 共同的朋友 · 共同 + V (共同努力 / 共同经营).",
  "collo": [
   "共同爱好",
   "共同的朋友",
   "共同努力",
   "共同经营"
  ],
  "colloFull": [
   {
    "zh": "共同爱好",
    "py": "Gòngtóng àihào",
    "vn": "sở thích chung"
   },
   {
    "zh": "共同的朋友",
    "py": "Gòngtóng de péngyou",
    "vn": "bạn chung"
   },
   {
    "zh": "共同努力",
    "py": "Gòngtóng nǔlì",
    "vn": "cùng nhau nỗ lực"
   },
   {
    "zh": "共同经营",
    "py": "Gòngtóng jīngyíng",
    "vn": "cùng nhau vun đắp"
   }
  ],
  "patterns": [
   {
    "s": "共同(的) + N",
    "m": "Định ngữ: 共同爱好, 共同的目标"
   },
   {
    "s": "共同 + V",
    "m": "Trạng ngữ: cùng nhau làm"
   }
  ],
  "ex_zh": "他们尽管性格不同，但是有很多共同爱好。",
  "ex_py": "Tāmen jǐnguǎn xìnggé bùtóng, dànshì yǒu hěn duō gòngtóng àihào.",
  "ex_vn": "Họ tuy tính cách khác nhau nhưng có rất nhiều sở thích chung.",
  "exList": [
   {
    "zh": "他们尽管性格不同，但是有很多共同爱好。",
    "py": "Tāmen jǐnguǎn xìnggé bùtóng, dànshì yǒu hěn duō gòngtóng àihào.",
    "vn": "Họ tuy tính cách khác nhau nhưng có rất nhiều sở thích chung."
   },
   {
    "zh": "我们班同学来自不同国家，不过学中文是我们共同的目标。",
    "py": "Wǒmen bān tóngxué láizì bùtóng guójiā, búguò xué Zhōngwén shì wǒmen gòngtóng de mùbiāo.",
    "vn": "Bạn lớp tôi đến từ nhiều nước khác nhau, có điều học tiếng Trung là mục tiêu chung của chúng tôi."
   }
  ],
  "hanzi": [
   {
    "c": "共",
    "p": "gòng",
    "type": "独体字 · Chữ đơn",
    "st": 6,
    "ord": "廿 trên → 八 dưới",
    "rad": "八 (bát – chia)",
    "mean": "cùng, chung",
    "tip": "Hình tượng nhiều tay CÙNG NÂNG một vật → CÙNG NHAU, CHUNG.",
    "cf": "共 dễ nhầm với 兵 (bīng – \"binh lính\")",
    "w": "共同 / 一共 / 公共"
   },
   {
    "c": "同",
    "p": "tóng",
    "type": "半包围结构 · Bán bao vây",
    "st": 6,
    "ord": "冂 bao ngoài → 一+口 trong",
    "rad": "口 (khẩu)",
    "mean": "cùng, giống",
    "tip": "Chữ hội ý nhiều miệng 口 nói CÙNG một ý dưới một mái 冂 → CÙNG, GIỐNG, kết hợp 时(thời gian) thành 同时 = CÙNG LÚC.",
    "cf": "向 (xiàng – \"hướng về\", tự dạng gần giống)",
    "w": "同时 / 同意 / 相同 / 共同"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chúng tôi có nhiều sở thích chung, lấy thể thao mà nói, cả hai đều thích đá bóng.",
    "answer": "我们有很多共同爱好，拿运动来说，我们都喜欢踢足球。",
    "answerPy": "Wǒmen yǒu hěn duō gòngtóng àihào, ná yùndòng láishuō, wǒmen dōu xǐhuan tī zúqiú.",
    "note": "Ôn 拿……来说 (Bài 7 · điểm 3).",
    "pair": "拿……来说"
   },
   {
    "promptLang": "vi",
    "prompt": "Chỉ cần mọi người cùng nhau cố gắng, ít nhất có thể giành giải ba.",
    "answer": "只要大家共同努力，至少能拿第三名。",
    "answerPy": "Zhǐyào dàjiā gòngtóng nǔlì, zhìshǎo néng ná dì sān míng.",
    "note": "Ôn 至少 (Bài 5 · điểm 1).",
    "pair": "共同 + V"
   }
  ]
 },
 {
  "n": 15,
  "zh": "责任",
  "py": "zérèn",
  "pos": "Danh từ",
  "vn": "trách nhiệm",
  "hv": "trách nhiệm",
  "em": "🛡️",
  "lesson": 2,
  "explain": [
   "Việc mình phải làm, phải gánh vác. 责任感 = tinh thần trách nhiệm (感 – hậu tố đã học ở Bài 2). Lưu ý: 责任 là danh từ, không nói ✗ 他很责任."
  ],
  "usage": "有责任 · 很有责任感 · 是……的责任 · 负责任.",
  "collo": [
   "责任感",
   "有责任",
   "负责任",
   "共同的责任"
  ],
  "colloFull": [
   {
    "zh": "责任感",
    "py": "Zérèngǎn",
    "vn": "tinh thần trách nhiệm"
   },
   {
    "zh": "有责任",
    "py": "Yǒu zérèn",
    "vn": "có trách nhiệm"
   },
   {
    "zh": "负责任",
    "py": "Fù zérèn",
    "vn": "chịu trách nhiệm"
   },
   {
    "zh": "共同的责任",
    "py": "Gòngtóng de zérèn",
    "vn": "trách nhiệm chung"
   }
  ],
  "patterns": [
   {
    "s": "很有 + 责任感",
    "m": "Khen người có trách nhiệm"
   },
   {
    "s": "责任 (danh từ) ≠ 负责 (tính từ / động từ)",
    "m": "✗ 他很责任 → ✓ 他很负责 / 他很有责任感"
   }
  ],
  "ex_zh": "特别是同乐人好，性格也好，很有责任感。",
  "ex_py": "Tèbié shì Tónglè rén hǎo, xìnggé yě hǎo, hěn yǒu zérèngǎn.",
  "ex_vn": "Đặc biệt là Đồng Lạc người tốt, tính cách cũng tốt, rất có tinh thần trách nhiệm.",
  "exList": [
   {
    "zh": "特别是同乐人好，性格也好，很有责任感。",
    "py": "Tèbié shì Tónglè rén hǎo, xìnggé yě hǎo, hěn yǒu zérèngǎn.",
    "vn": "Đặc biệt là Đồng Lạc người tốt, tính cách cũng tốt, rất có tinh thần trách nhiệm."
   },
   {
    "zh": "照顾好孩子是父母的责任。",
    "py": "Zhàogu hǎo háizi shì fùmǔ de zérèn.",
    "vn": "Chăm sóc tốt con cái là trách nhiệm của cha mẹ."
   }
  ],
  "hanzi": [
   {
    "c": "责",
    "p": "zé",
    "type": "上下结构 · Trên-dưới",
    "st": 8,
    "ord": "龶 trên → 贝 (bối) dưới",
    "rad": "贝 (bối – tiền, vật quý)",
    "mean": "trách nhiệm",
    "tip": "Bộ 贝 (của cải, nghĩa vụ) → nghĩa vụ phải HOÀN TRẢ/ĐẢM NHIỆM, mở rộng thành TRÁCH NHIỆM.",
    "cf": "责 dễ nhầm với 素 (sù – \"tố chất\")",
    "w": "负责 / 责任 / 负责人"
   },
   {
    "c": "任",
    "p": "rèn",
    "type": "左右结构 · Trái-phải",
    "st": 6,
    "ord": "亻 (nhân) trái → 壬 phải",
    "rad": "亻 (nhân)",
    "mean": "gánh vác",
    "tip": "Bộ người 亻 + 壬(gánh) → người GÁNH VÁC, kết hợp 务(việc) thành 任务 = NHIỆM VỤ.",
    "cf": "仁 (rén – \"nhân ái\")",
    "w": "任务 / 任何 / 责任"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bảo vệ môi trường là trách nhiệm chung của mọi người.",
    "answer": "保护环境是大家共同的责任。",
    "answerPy": "Bǎohù huánjìng shì dàjiā gòngtóng de zérèn.",
    "note": "Dùng từ mới 共同 + 责任.",
    "pair": "是……的责任"
   },
   {
    "promptLang": "vi",
    "prompt": "Anh ấy làm việc rất có trách nhiệm, hơn nữa người cũng nhiệt tình, nên mọi người đều thích làm việc cùng anh ấy.",
    "answer": "他工作很有责任感，再说人也热情，所以大家都喜欢跟他一起工作。",
    "answerPy": "Tā gōngzuò hěn yǒu zérèngǎn, Zàishuō rén yě rèqíng, suǒyǐ dàjiā dōu xǐhuan gēn tā yìqǐ gōngzuò.",
    "note": "Ôn 再说 (Bài 4 · điểm 2).",
    "pair": "……，再说……"
   }
  ]
 },
 {
  "n": 16,
  "zh": "相互",
  "py": "xiānghù",
  "pos": "Phó từ",
  "vn": "lẫn nhau, với nhau",
  "hv": "tương hỗ",
  "em": "🔁",
  "lesson": 2,
  "explain": [
   "Hai bên cùng làm điều đó cho nhau: “lẫn nhau” — nghĩa như 互相 nhưng trang trọng hơn. Đặt TRƯỚC động từ (thường là động từ hai âm tiết): 相互理解, 相互支持."
  ],
  "usage": "相互 + V (理解 / 支持 / 帮助 / 尊重 / 学习).",
  "collo": [
   "相互理解",
   "相互支持",
   "相互帮助",
   "相互尊重"
  ],
  "colloFull": [
   {
    "zh": "相互理解",
    "py": "Xiānghù lǐjiě",
    "vn": "thấu hiểu lẫn nhau"
   },
   {
    "zh": "相互支持",
    "py": "Xiānghù zhīchí",
    "vn": "ủng hộ lẫn nhau"
   },
   {
    "zh": "相互帮助",
    "py": "Xiānghù bāngzhù",
    "vn": "giúp đỡ nhau"
   },
   {
    "zh": "相互尊重",
    "py": "Xiānghù zūnzhòng",
    "vn": "tôn trọng nhau"
   }
  ],
  "patterns": [
   {
    "s": "相互 + V (hai âm tiết)",
    "m": "相互理解 / 相互支持 / 相互帮助"
   },
   {
    "s": "相互 ≈ 互相",
    "m": "互相 khẩu ngữ hơn"
   }
  ],
  "ex_zh": "希望他们能一直相互理解、相互支持。",
  "ex_py": "Xīwàng tāmen néng yìzhí xiānghù lǐjiě, xiānghù zhīchí.",
  "ex_vn": "Mong họ có thể luôn thấu hiểu nhau, ủng hộ nhau.",
  "exList": [
   {
    "zh": "希望他们能一直相互理解、相互支持。",
    "py": "Xīwàng tāmen néng yìzhí xiānghù lǐjiě, xiānghù zhīchí.",
    "vn": "Mong họ có thể luôn thấu hiểu nhau, ủng hộ nhau."
   },
   {
    "zh": "同学之间应该相互帮助，相互学习。",
    "py": "Tóngxué zhījiān yīnggāi xiānghù bāngzhù, xiānghù xuéxí.",
    "vn": "Giữa bạn học với nhau nên giúp đỡ nhau, học hỏi lẫn nhau."
   }
  ],
  "hanzi": [
   {
    "c": "相",
    "p": "xiāng",
    "type": "左右结构 · Trái-phải",
    "st": 9,
    "ord": "木 (mộc) trái → 目 (mục) phải",
    "rad": "目 (mục – mắt)",
    "mean": "lẫn nhau",
    "tip": "Chữ hội ý mắt 目 nhìn cây 木 → QUAN SÁT, mở rộng thành LẪN NHAU, kết hợp 同(giống) thành 相同 = GIỐNG NHAU.",
    "cf": "想 (xiǎng – \"nghĩ\", thêm bộ 心)",
    "w": "相同 / 相信 / 互相"
   },
   {
    "c": "互",
    "p": "hù",
    "type": "独体字 · Chữ đơn",
    "st": 4,
    "ord": "nét liền, hình sợi dây tết chéo",
    "rad": "一 (nhất)",
    "mean": "lẫn nhau, qua lại",
    "tip": "Hình tượng cổ mô phỏng một dụng cụ đan XEN KẼ qua lại → mở rộng nghĩa thành LẪN NHAU.",
    "cf": "瓦 (wǎ – \"ngói\", hình gần giống nhưng không liên quan nghĩa)",
    "w": "互相 / 相互 / 互联网"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Vợ chồng nên thấu hiểu lẫn nhau, nếu không sẽ hay cãi nhau.",
    "answer": "夫妻之间应该相互理解，否则会经常吵架。",
    "answerPy": "Fūqī zhījiān yīnggāi xiānghù lǐjiě, fǒuzé huì jīngcháng chǎojià.",
    "note": "Ôn 否则 (Bài 8 · điểm 2).",
    "pair": "相互 + V，否则……"
   },
   {
    "promptLang": "vi",
    "prompt": "Đã là bạn tốt thì nên giúp đỡ lẫn nhau.",
    "answer": "既然是好朋友，就应该相互帮助。",
    "answerPy": "Jìrán shì hǎo péngyou, jiù yīnggāi xiānghù bāngzhù.",
    "note": "Ôn 既然……就…… (Bài 7 · điểm 2).",
    "pair": "既然……就……"
   }
  ]
 },
 {
  "n": 17,
  "zh": "理解",
  "py": "lǐjiě",
  "pos": "Động từ",
  "vn": "hiểu, thấu hiểu, thông cảm",
  "hv": "lý giải",
  "em": "💡",
  "lesson": 2,
  "explain": [
   "Hiểu rõ ý nghĩa, lý do hoặc nỗi lòng của người khác. Bẫy Hán Việt: “lý giải” trong tiếng Việt là giải thích; còn 理解 là HIỂU, thông cảm (giải thích = 解释)."
  ],
  "usage": "理解 + người / ý · 相互理解 · 我理解你 · 理解……的意思.",
  "collo": [
   "相互理解",
   "理解别人",
   "理解意思",
   "能理解"
  ],
  "colloFull": [
   {
    "zh": "相互理解",
    "py": "Xiānghù lǐjiě",
    "vn": "thấu hiểu nhau"
   },
   {
    "zh": "理解别人",
    "py": "Lǐjiě biérén",
    "vn": "thông cảm cho người khác"
   },
   {
    "zh": "理解意思",
    "py": "Lǐjiě yìsi",
    "vn": "hiểu ý"
   },
   {
    "zh": "能理解",
    "py": "Néng lǐjiě",
    "vn": "có thể hiểu"
   }
  ],
  "patterns": [
   {
    "s": "理解 vs 了解",
    "m": "理解 = hiểu thấu, thông cảm (lý do, nỗi lòng); 了解 = biết rõ, nắm thông tin (tình hình, con người)"
   },
   {
    "s": "理解 ≠ 解释",
    "m": "理解 = hiểu; 解释 = giải thích"
   }
  ],
  "ex_zh": "希望他们能一直相互理解、相互支持。",
  "ex_py": "Xīwàng tāmen néng yìzhí xiānghù lǐjiě, xiānghù zhīchí.",
  "ex_vn": "Mong họ có thể luôn thấu hiểu nhau, ủng hộ nhau.",
  "exList": [
   {
    "zh": "希望他们能一直相互理解、相互支持。",
    "py": "Xīwàng tāmen néng yìzhí xiānghù lǐjiě, xiānghù zhīchí.",
    "vn": "Mong họ có thể luôn thấu hiểu nhau, ủng hộ nhau."
   },
   {
    "zh": "你的心情我很理解，不过别太难过了。",
    "py": "Nǐ de xīnqíng wǒ hěn lǐjiě, búguò bié tài nánguò le.",
    "vn": "Tâm trạng của bạn tôi rất hiểu, có điều đừng buồn quá."
   }
  ],
  "hanzi": [
   {
    "c": "理",
    "p": "lǐ",
    "type": "左右结构 · Trái-phải",
    "st": 11,
    "ord": "王 trái → 里 phải",
    "rad": "王 (ngọc)",
    "mean": "sửa, lý",
    "tip": "Ngọc 王 + 里 → mài ngọc theo vân → SỬA SANG, LÝ. 理发 = sửa tóc; 整理 (Bài 15); 管理 (Bài 15); 理解 (Bài 8).",
    "cf": "里 (lǐ – trong)",
    "w": "理发 / 整理 / 管理 / 理解"
   },
   {
    "c": "解",
    "p": "jiě",
    "type": "左右结构 · Trái-phải",
    "st": 13,
    "ord": "角 trái → 刀+牛 phải",
    "rad": "角 (giác – sừng)",
    "mean": "giải, hiểu",
    "tip": "Hình tượng dùng dao 刀 mổ xẻ con trâu 牛 để tách riêng từng phần (角=sừng) → PHÂN TÁCH RÕ RÀNG, mở rộng thành HIỂU, GIẢI THÍCH.",
    "cf": "解 khi đọc \"jiè\" nghĩa là \"áp giải\" (ít dùng)",
    "w": "理解 / 解决 / 了解"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bố mẹ không hiểu mình thì có gì mà phải buồn, nói chuyện nhiều với họ là được.",
    "answer": "父母不理解我，有什么好难过的，多跟他们聊聊就是了。",
    "answerPy": "Fùmǔ bù lǐjiě wǒ, yǒu shénme hǎo nánguò de, duō gēn tāmen liáoliao jiùshì le.",
    "note": "Ôn 有什么好×的 (Bài 6 · điểm 2) + 就是了 (Bài 2 · điểm 1).",
    "pair": "有什么好×的"
   },
   {
    "promptLang": "vi",
    "prompt": "Câu này tôi đọc mấy lần mà vẫn không hiểu nổi.",
    "answer": "这句话我看了好几遍，还是理解不了。",
    "answerPy": "Zhè jù huà wǒ kàn le hǎojǐ biàn, háishi lǐjiě bù liǎo.",
    "note": "Ôn V不了 (Bài 4 · điểm 1).",
    "pair": "V不了"
   }
  ]
 },
 {
  "n": 18,
  "zh": "支持",
  "py": "zhīchí",
  "pos": "Động từ",
  "vn": "ủng hộ, hỗ trợ",
  "hv": "chi trì",
  "em": "💪",
  "lesson": 2,
  "explain": [
   "Đứng về phía ai, giúp đỡ và cổ vũ người đó: “ủng hộ”. Âm Hán Việt “chi trì” không dùng trong tiếng Việt — nhớ: 支持 = ủng hộ."
  ],
  "usage": "支持 + người / việc · 相互支持 · 得到……的支持 · 我支持你.",
  "collo": [
   "支持你",
   "相互支持",
   "家人的支持",
   "得到支持"
  ],
  "colloFull": [
   {
    "zh": "支持你",
    "py": "Zhīchí nǐ",
    "vn": "ủng hộ bạn"
   },
   {
    "zh": "相互支持",
    "py": "Xiānghù zhīchí",
    "vn": "ủng hộ lẫn nhau"
   },
   {
    "zh": "家人的支持",
    "py": "Jiārén de zhīchí",
    "vn": "sự ủng hộ của gia đình"
   },
   {
    "zh": "得到支持",
    "py": "Dédào zhīchí",
    "vn": "nhận được sự ủng hộ"
   }
  ],
  "patterns": [
   {
    "s": "A + 支持 + B",
    "m": "A ủng hộ B"
   },
   {
    "s": "得到 + ai đó + 的支持",
    "m": "Nhận được sự ủng hộ (dùng như danh từ)"
   }
  ],
  "ex_zh": "希望他们能一直相互理解、相互支持。",
  "ex_py": "Xīwàng tāmen néng yìzhí xiānghù lǐjiě, xiānghù zhīchí.",
  "ex_vn": "Mong họ có thể luôn thấu hiểu nhau, ủng hộ nhau.",
  "exList": [
   {
    "zh": "希望他们能一直相互理解、相互支持。",
    "py": "Xīwàng tāmen néng yìzhí xiānghù lǐjiě, xiānghù zhīchí.",
    "vn": "Mong họ có thể luôn thấu hiểu nhau, ủng hộ nhau."
   },
   {
    "zh": "不管你做什么决定，我们都支持你。",
    "py": "Bùguǎn nǐ zuò shénme juédìng, wǒmen dōu zhīchí nǐ.",
    "vn": "Bất kể bạn quyết định gì, chúng tôi đều ủng hộ bạn."
   }
  ],
  "hanzi": [
   {
    "c": "支",
    "p": "zhī",
    "type": "会意字 · Chữ hội ý",
    "st": 4,
    "ord": "十 → 又",
    "rad": "支 (chi – cành)",
    "mean": "chi (tiền); chống đỡ; lượng từ của bút",
    "tip": "Tay 又 cầm một cành tre 十: cành nhánh tách ra — chi tiền ra = 支付.",
    "cf": "技 jì (kỹ) — thêm 扌; 枝 zhī (cành) — thêm 木",
    "w": "支付 / 支付宝 / 一支笔"
   },
   {
    "c": "持",
    "p": "chí",
    "type": "左右结构 · Trái-phải",
    "st": 9,
    "ord": "扌 (thủ) trái → 寺 (tự) phải",
    "rad": "扌 (thủ – tay)",
    "mean": "giữ, nắm",
    "tip": "Bộ tay 扌 + 寺(biểu âm) → dùng TAY GIỮ VỮNG, mở rộng thành ỦNG HỘ (giữ vững lập trường ủng hộ), kết hợp 支(chống đỡ) thành 支持 = ỦNG HỘ.",
    "cf": "持 dễ nhầm với 待 (dài – \"chờ đợi\", bộ 彳\")",
    "w": "支持 / 坚持 / 支持者"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhờ có sự ủng hộ của gia đình, tôi mới có thể sang Trung Quốc du học.",
    "answer": "由于家人的支持，我才能来中国留学。",
    "answerPy": "Yóuyú jiārén de zhīchí, wǒ cáinéng lái Zhōngguó liúxué.",
    "note": "Ôn 由于 (Bài 2 · điểm 4).",
    "pair": "由于……"
   },
   {
    "promptLang": "vi",
    "prompt": "Bố mẹ không chỉ ủng hộ tôi, thậm chí còn giúp tôi tìm trường.",
    "answer": "父母不仅支持我，甚至还帮我找学校。",
    "answerPy": "Fùmǔ bùjǐn zhīchí wǒ, shènzhì hái bāng wǒ zhǎo xuéxiào.",
    "note": "Ôn 不仅 (Bài 3 · điểm 2) + 甚至 (Bài 3 · điểm 3).",
    "pair": "不仅……甚至……"
   }
  ]
 },
 {
  "n": 19,
  "zh": "印象",
  "py": "yìnxiàng",
  "pos": "Danh từ",
  "vn": "ấn tượng",
  "hv": "ấn tượng",
  "em": "👀",
  "lesson": 3,
  "explain": [
   "Hình ảnh, cảm nhận còn lại trong đầu sau khi gặp một người, một việc. Mẫu quan trọng: 对 + ai/gì + 印象很好 / 很深 (không nói ✗ 印象他很好)."
  ],
  "usage": "对……印象很好 · 给……留下很深的印象 · 第一印象 · 印象很深.",
  "collo": [
   "印象很好",
   "第一印象",
   "留下印象",
   "印象很深"
  ],
  "colloFull": [
   {
    "zh": "印象很好",
    "py": "Yìnxiàng hěn hǎo",
    "vn": "ấn tượng rất tốt"
   },
   {
    "zh": "第一印象",
    "py": "Dì yí yìnxiàng",
    "vn": "ấn tượng đầu tiên"
   },
   {
    "zh": "留下印象",
    "py": "Liúxià yìnxiàng",
    "vn": "để lại ấn tượng"
   },
   {
    "zh": "印象很深",
    "py": "Yìnxiàng hěn shēn",
    "vn": "ấn tượng sâu sắc"
   }
  ],
  "patterns": [
   {
    "s": "A + 对 + B + 印象 + Adj",
    "m": "A có ấn tượng về B thế nào"
   },
   {
    "s": "B + 给 + A + 留下了……的印象",
    "m": "B để lại cho A ấn tượng …"
   }
  ],
  "ex_zh": "杨同乐刚来不久，王一雪对他印象就非常好。",
  "ex_py": "Yáng Tónglè gāng lái bùjiǔ, Wáng Yīxuě duì tā yìnxiàng jiù fēicháng hǎo.",
  "ex_vn": "Dương Đồng Lạc mới đến không lâu, Vương Nhất Tuyết đã có ấn tượng rất tốt về anh ấy.",
  "exList": [
   {
    "zh": "杨同乐刚来不久，王一雪对他印象就非常好。",
    "py": "Yáng Tónglè gāng lái bùjiǔ, Wáng Yīxuě duì tā yìnxiàng jiù fēicháng hǎo.",
    "vn": "Dương Đồng Lạc mới đến không lâu, Vương Nhất Tuyết đã có ấn tượng rất tốt về anh ấy."
   },
   {
    "zh": "这次旅行给我留下了很深的印象。",
    "py": "Zhè cì lǚxíng gěi wǒ liúxià le hěn shēn de yìnxiàng.",
    "vn": "Chuyến du lịch lần này để lại cho tôi ấn tượng rất sâu."
   }
  ],
  "hanzi": [
   {
    "c": "印",
    "p": "yìn",
    "type": "左右结构 · Trái-phải",
    "st": 5,
    "ord": "爫 trên trái → 卩 dưới phải",
    "rad": "卩 (tiết – dấu triện, đầu gối quỳ)",
    "mean": "in, dấu ấn",
    "tip": "Hình tượng bàn tay 爫 ấn con dấu 卩 xuống → để lại DẤU VẾT, mở rộng thành ẤN TƯỢNG (dấu vết trong tâm trí).",
    "cf": "却 (què – cũng có bộ 卩 bên phải)",
    "w": "印象 / 打印 / 印章"
   },
   {
    "c": "象",
    "p": "xiàng",
    "type": "象形字 · Chữ tượng hình",
    "st": 11,
    "ord": "⺈ → 口 → 豕 (phần thân)",
    "rad": "⺈ (đao)",
    "mean": "con voi; hình dạng, hình ảnh",
    "tip": "Vẽ con voi dựng đứng: đầu, vòi dài, thân và bốn chân → con voi (大象); mượn chỉ hình ảnh — 印象 (ấn tượng), 现象.",
    "cf": "像 xiàng (giống) — thêm 亻 bên trái; 豫 yù — bên trái là 予",
    "w": "印象 / 大象 / 现象"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trong những thành phố tôi từng đến, tôi có ấn tượng với Hàng Châu sâu nhất.",
    "answer": "在我去过的城市中，我对杭州的印象最深。",
    "answerPy": "Zài wǒ qù guò de chéngshì zhōng, wǒ duì Hángzhōu de yìnxiàng zuì shēn.",
    "note": "Mẫu 对……印象最深 (dùng từ 深 – từ số 34).",
    "pair": "对……印象……"
   },
   {
    "promptLang": "vi",
    "prompt": "So với lần đầu gặp mặt, bây giờ ấn tượng của tôi về anh ấy tốt hơn nhiều.",
    "answer": "跟第一次见面相比，现在我对他的印象好多了。",
    "answerPy": "Gēn dì yí cì jiànmiàn xiāngbǐ, xiànzài wǒ duì tā de yìnxiàng hǎoduō le.",
    "note": "Ôn 跟……相比 (Bài 8 · điểm 3).",
    "pair": "跟……相比"
   }
  ]
 },
 {
  "n": 20,
  "zh": "实在",
  "py": "shízài",
  "pos": "Tính từ / Phó từ",
  "vn": "thật thà, chân thật; thật sự, quả thật",
  "hv": "thực tại",
  "em": "🙂",
  "lesson": 3,
  "explain": [
   "Tính từ (nghĩa trong bài): người thật thà, chân thành, đáng tin (人很实在). Phó từ: “thật sự, quả thật” (实在太累了). Bẫy Hán Việt: “thực tại” (hiện thực) không phải nghĩa ở đây."
  ],
  "usage": "人很实在 · 实在 + 太 + Adj + 了 · 实在 + 不 / 没 + V.",
  "collo": [
   "人很实在",
   "实在太好了",
   "实在没办法",
   "实在的人"
  ],
  "colloFull": [
   {
    "zh": "人很实在",
    "py": "Rén hěn shízài",
    "vn": "người rất thật thà"
   },
   {
    "zh": "实在太好了",
    "py": "Shízài tài hǎo le",
    "vn": "thật sự quá tốt"
   },
   {
    "zh": "实在没办法",
    "py": "Shízài méi bànfǎ",
    "vn": "thật sự hết cách"
   },
   {
    "zh": "实在的人",
    "py": "Shízài de rén",
    "vn": "người chân thật"
   }
  ],
  "patterns": [
   {
    "s": "Sub + (很) + 实在",
    "m": "Tính từ: thật thà, chân thật"
   },
   {
    "s": "实在 + 太……了 / 不……",
    "m": "Phó từ: thật sự, quả thật"
   }
  ],
  "ex_zh": "人很实在，性格阳光，工作负责，表现积极……",
  "ex_py": "Rén hěn shízài, xìnggé yángguāng, gōngzuò fùzé, biǎoxiàn jījí……",
  "ex_vn": "Con người rất thật thà, tính cách vui tươi, làm việc có trách nhiệm, biểu hiện tích cực…",
  "exList": [
   {
    "zh": "人很实在，性格阳光，工作负责，表现积极……",
    "py": "Rén hěn shízài, xìnggé yángguāng, gōngzuò fùzé, biǎoxiàn jījí……",
    "vn": "Con người rất thật thà, tính cách vui tươi, làm việc có trách nhiệm, biểu hiện tích cực…"
   },
   {
    "zh": "这件事我实在不知道怎么办，你帮我想想办法吧。",
    "py": "Zhè jiàn shì wǒ shízài bù zhīdao zěnmebàn, nǐ bāng wǒ xiǎngxiang bànfǎ ba.",
    "vn": "Chuyện này tôi thật sự không biết làm thế nào, bạn nghĩ cách giúp tôi với."
   }
  ],
  "hanzi": [
   {
    "c": "实",
    "p": "shí",
    "type": "上下结构 · Trên-dưới (giản thể)",
    "st": 8,
    "ord": "宀 (miên) trên → 头 (đầu) dưới",
    "rad": "宀 (miên – mái nhà)",
    "mean": "thực tế, chân thật",
    "tip": "Bộ mái nhà 宀 (nơi cất giữ của cải THỰC) → mở rộng thành THỰC TẾ, CHÂN THẬT, kết hợp 在(tồn tại) thành 实在 = KỲ THỰC, QUẢ THỰC.",
    "cf": "实 dễ nhầm với 买 (mǎi – \"mua\")",
    "w": "实在 / 现实 / 事实"
   },
   {
    "c": "在",
    "p": "zài",
    "type": "半包围结构 · Bán bao vây",
    "st": 6,
    "ord": "ナ(biến thể) bao ngoài → 土(thổ) trong",
    "rad": "土 (thổ – đất)",
    "mean": "ở, tại, đang (phó từ)",
    "tip": "Mái che nghiêng (ナ) phủ trên chữ 土(đất) → nơi có ĐẤT có mái che là nơi con người sinh sống, tồn tại = Ở, TẠI, ĐANG.",
    "cf": "左 (zuǒ – \"bên trái\", phần trên viết gần giống nhưng dưới là 工)",
    "w": "正在 / 在家 / 你在哪里"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Anh ấy là người rất thật thà, có gì nói nấy, mọi người đều tin anh ấy.",
    "answer": "他这个人很实在，有什么说什么，大家都相信他。",
    "answerPy": "Tā zhège rén hěn shízài, yǒu shénme shuō shénme, dàjiā dōu xiāngxìn tā.",
    "note": "Mẫu 有什么说什么 (nghĩ gì nói nấy).",
    "pair": "人很实在"
   },
   {
    "promptLang": "vi",
    "prompt": "Món này thật sự cay quá, tôi ăn không nổi.",
    "answer": "这个菜实在太辣了，我吃不了。",
    "answerPy": "Zhège cài shízài tài là le, wǒ chī bu liǎo.",
    "note": "Ôn V不了 (Bài 4 · điểm 1).",
    "pair": "实在太……了"
   }
  ]
 },
 {
  "n": 21,
  "zh": "阳光",
  "py": "yángguāng",
  "pos": "Tính từ / Danh từ",
  "vn": "tươi sáng, lạc quan, năng động; ánh nắng",
  "hv": "dương quang",
  "em": "☀️",
  "lesson": 3,
  "explain": [
   "Danh từ: ánh nắng mặt trời. Tính từ (nghĩa trong bài): người vui vẻ, lạc quan, năng động như ánh nắng — 性格阳光, 阳光男孩."
  ],
  "usage": "性格阳光 · 很阳光 · 阳光男孩 · 阳光很好 (danh từ).",
  "collo": [
   "性格阳光",
   "阳光男孩",
   "阳光很好",
   "阳光的笑容"
  ],
  "colloFull": [
   {
    "zh": "性格阳光",
    "py": "Xìnggé yángguāng",
    "vn": "tính cách tươi sáng"
   },
   {
    "zh": "阳光男孩",
    "py": "Yángguāng nánhái",
    "vn": "chàng trai năng động"
   },
   {
    "zh": "阳光很好",
    "py": "Yángguāng hěn hǎo",
    "vn": "nắng đẹp"
   },
   {
    "zh": "阳光的笑容",
    "py": "Yángguāng de xiàoróng",
    "vn": "nụ cười rạng rỡ"
   }
  ],
  "patterns": [
   {
    "s": "(性格) + 很 + 阳光",
    "m": "Tính từ: lạc quan, vui tươi"
   },
   {
    "s": "阳光 + 很好",
    "m": "Danh từ: ánh nắng đẹp"
   }
  ],
  "ex_zh": "人很实在，性格阳光，工作负责，表现积极……",
  "ex_py": "Rén hěn shízài, xìnggé yángguāng, gōngzuò fùzé, biǎoxiàn jījí……",
  "ex_vn": "Con người rất thật thà, tính cách vui tươi, làm việc có trách nhiệm, biểu hiện tích cực…",
  "exList": [
   {
    "zh": "人很实在，性格阳光，工作负责，表现积极……",
    "py": "Rén hěn shízài, xìnggé yángguāng, gōngzuò fùzé, biǎoxiàn jījí……",
    "vn": "Con người rất thật thà, tính cách vui tươi, làm việc có trách nhiệm, biểu hiện tích cực…"
   },
   {
    "zh": "今天阳光很好，我们去公园走走吧。",
    "py": "Jīntiān yángguāng hěn hǎo, wǒmen qù gōngyuán zǒuzou ba.",
    "vn": "Hôm nay nắng đẹp, chúng ta ra công viên đi dạo đi."
   }
  ],
  "hanzi": [
   {
    "c": "阳",
    "p": "yáng",
    "type": "左右结构 · Trái-phải (giản thể)",
    "st": 6,
    "ord": "阝(phụ) trái → 日+一(biến thể) phải",
    "rad": "阝 (phụ – gò đất)",
    "mean": "ánh nắng, dương",
    "tip": "Bộ 阝(gò đất hướng ra ánh sáng) + 日(mặt trời) → phía có ÁNH NẮNG chiếu vào, kết hợp 光(ánh sáng) thành 阳光 = ÁNH NẮNG, mở rộng thành TÍNH CÁCH TƯƠI SÁNG.",
    "cf": "阴 (yīn – \"âm u\", trái nghĩa)",
    "w": "阳光 / 太阳 / 阳台"
   },
   {
    "c": "光",
    "p": "guāng",
    "type": "上下结构 · Trên-dưới",
    "st": 6,
    "ord": "⺌ trên → 儿 dưới",
    "rad": "儿 (nhân, biến thể)",
    "mean": "ánh sáng; chỉ, riêng",
    "tip": "Chữ tượng hình ÁNH SÁNG tỏa ra từ một điểm → mở rộng nghĩa CHỈ MỘT ĐIỂM DUY NHẤT, mượn làm phó từ CHỈ, RIÊNG.",
    "cf": "光 dễ nhầm với 先 (xiān – \"trước\")",
    "w": "光……就…… / 阳光 / 光是"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cô ấy tính cách rất vui tươi, đi đến đâu cũng mang lại niềm vui cho mọi người.",
    "answer": "她性格很阳光，走到哪儿都给大家带来快乐。",
    "answerPy": "Tā xìnggé hěn yángguāng, zǒudào nǎr dōu gěi dàjiā dàilái kuàilè.",
    "note": "带来 (giống bài khoá 3).",
    "pair": "性格阳光"
   },
   {
    "promptLang": "vi",
    "prompt": "Anh ấy tính cách vui tươi, chỉ thỉnh thoảng mới không vui.",
    "answer": "他性格很阳光，只是偶尔不太开心。",
    "answerPy": "Tā xìnggé hěn yángguāng, zhǐshì ǒu'ěr bú tài kāixīn.",
    "note": "Ôn 偶尔 (Bài 6 · điểm 3).",
    "pair": "偶尔"
   }
  ]
 },
 {
  "n": 22,
  "zh": "负责",
  "py": "fùzé",
  "pos": "Tính từ / Động từ",
  "vn": "có trách nhiệm; phụ trách, chịu trách nhiệm",
  "hv": "phụ trách",
  "em": "📋",
  "lesson": 3,
  "explain": [
   "Tính từ: làm việc chu đáo, có trách nhiệm (工作很负责). Động từ: phụ trách việc gì (负责这个项目), chịu trách nhiệm về (对……负责)."
  ],
  "usage": "工作负责 · 很负责 · 负责 + việc · 对 + ai/việc + 负责.",
  "collo": [
   "工作负责",
   "负责这个项目",
   "对……负责",
   "负责人"
  ],
  "colloFull": [
   {
    "zh": "工作负责",
    "py": "Gōngzuò fùzé",
    "vn": "làm việc có trách nhiệm"
   },
   {
    "zh": "负责这个项目",
    "py": "Fùzé zhège xiàngmù",
    "vn": "phụ trách dự án này"
   },
   {
    "zh": "对……负责",
    "py": "Duì…… fùzé",
    "vn": "chịu trách nhiệm về …"
   },
   {
    "zh": "负责人",
    "py": "Fùzérén",
    "vn": "người phụ trách"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 负责",
    "m": "Chịu trách nhiệm về …"
   },
   {
    "s": "负责 + công việc",
    "m": "Phụ trách việc gì"
   }
  ],
  "ex_zh": "人很实在，性格阳光，工作负责，表现积极……",
  "ex_py": "Rén hěn shízài, xìnggé yángguāng, gōngzuò fùzé, biǎoxiàn jījí……",
  "ex_vn": "Con người rất thật thà, tính cách vui tươi, làm việc có trách nhiệm, biểu hiện tích cực…",
  "exList": [
   {
    "zh": "人很实在，性格阳光，工作负责，表现积极……",
    "py": "Rén hěn shízài, xìnggé yángguāng, gōngzuò fùzé, biǎoxiàn jījí……",
    "vn": "Con người rất thật thà, tính cách vui tươi, làm việc có trách nhiệm, biểu hiện tích cực…"
   },
   {
    "zh": "这次活动由小王负责，有问题可以找他。",
    "py": "Zhè cì huódòng yóu Xiǎo Wáng fùzé, yǒu wèntí kěyǐ zhǎo tā.",
    "vn": "Hoạt động lần này do Tiểu Vương phụ trách, có vấn đề có thể tìm anh ấy."
   }
  ],
  "hanzi": [
   {
    "c": "负",
    "p": "fù",
    "type": "会意字 · Chữ hội ý",
    "st": 6,
    "ord": "⺈ → 贝",
    "rad": "贝 (bối – vỏ sò, tiền)",
    "mean": "gánh vác, chịu; thua; âm (số âm)",
    "tip": "Người (⺈ ở trên) cõng tiền của (贝) trên lưng → gánh, mang, chịu → 负责 (chịu trách nhiệm); cũng có nghĩa thua (胜负).",
    "cf": "员 yuán (nhân viên) — trên là 口; 页 yè (trang) — trên là 一丿",
    "w": "负责 / 胜负 / 负担"
   },
   {
    "c": "责",
    "p": "zé",
    "type": "上下结构 · Trên-dưới",
    "st": 8,
    "ord": "龶 trên → 贝 (bối) dưới",
    "rad": "贝 (bối – tiền, vật quý)",
    "mean": "trách nhiệm",
    "tip": "Bộ 贝 (của cải, nghĩa vụ) → nghĩa vụ phải HOÀN TRẢ/ĐẢM NHIỆM, mở rộng thành TRÁCH NHIỆM.",
    "cf": "责 dễ nhầm với 素 (sù – \"tố chất\")",
    "w": "负责 / 责任 / 负责人"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Phải chịu trách nhiệm với việc mình làm, nếu không người khác sẽ không tin bạn.",
    "answer": "要对自己做的事负责，否则别人不会相信你。",
    "answerPy": "Yào duì zìjǐ zuò de shì fùzé, fǒuzé biérén bú huì xiāngxìn nǐ.",
    "note": "Ôn 否则 (Bài 8 · điểm 2).",
    "pair": "对……负责"
   },
   {
    "promptLang": "vi",
    "prompt": "Bất kể công việc mệt đến đâu, anh ấy đều làm rất có trách nhiệm.",
    "answer": "不管工作多累，他都做得很负责。",
    "answerPy": "Bùguǎn gōngzuò duō lèi, tā dōu zuò de hěn fùzé.",
    "note": "Ôn 不管……都…… (Bài 8 · điểm 1).",
    "pair": "不管……都……"
   }
  ]
 },
 {
  "n": 23,
  "zh": "积极",
  "py": "jījí",
  "pos": "Tính từ",
  "vn": "tích cực, hăng hái",
  "hv": "tích cực",
  "em": "🙋",
  "lesson": 3,
  "explain": [
   "Chủ động, hăng hái làm việc, tham gia (表现积极, 积极参加); cũng có nghĩa lạc quan, hướng tốt (积极的态度)."
  ],
  "usage": "表现积极 · 积极参加 · 积极 + V · 很积极.",
  "collo": [
   "表现积极",
   "积极参加",
   "积极回答",
   "积极的态度"
  ],
  "colloFull": [
   {
    "zh": "表现积极",
    "py": "Biǎoxiàn jījí",
    "vn": "biểu hiện tích cực"
   },
   {
    "zh": "积极参加",
    "py": "Jījí cānjiā",
    "vn": "hăng hái tham gia"
   },
   {
    "zh": "积极回答",
    "py": "Jījí huídá",
    "vn": "hăng hái trả lời"
   },
   {
    "zh": "积极的态度",
    "py": "Jījí de tàidu",
    "vn": "thái độ tích cực"
   }
  ],
  "patterns": [
   {
    "s": "积极 + V",
    "m": "Làm trạng ngữ: hăng hái làm gì"
   },
   {
    "s": "积极 ↔ 消极",
    "m": "Trái nghĩa: tiêu cực"
   }
  ],
  "ex_zh": "工作负责，表现积极……",
  "ex_py": "Gōngzuò fùzé, biǎoxiàn jījí……",
  "ex_vn": "Làm việc có trách nhiệm, biểu hiện tích cực…",
  "exList": [
   {
    "zh": "工作负责，表现积极……",
    "py": "Gōngzuò fùzé, biǎoxiàn jījí……",
    "vn": "Làm việc có trách nhiệm, biểu hiện tích cực…"
   },
   {
    "zh": "随着比赛越来越近，大家练习得越来越积极。",
    "py": "Suízhe bǐsài yuèláiyuè jìn, dàjiā liànxí de yuèláiyuè jījí.",
    "vn": "Cùng với trận đấu ngày càng đến gần, mọi người luyện tập ngày càng hăng hái."
   }
  ],
  "hanzi": [
   {
    "c": "积",
    "p": "jī",
    "type": "左右结构 · Trái-phải (giản thể)",
    "st": 10,
    "ord": "禾 (hòa) trái → 只 phải",
    "rad": "禾 (hòa – lúa)",
    "mean": "chất chứa, tích góp",
    "tip": "Bộ lúa 禾 (thu hoạch dần) + 只 (biểu âm) → CHẤT lúa thành đống dần dần, mở rộng thành TÍCH LŨY, kết hợp 累(chồng chất) thành 积累.",
    "cf": "积 dễ nhầm với 只 riêng lẻ (không có bộ 禾)",
    "w": "积累 / 面积 / 积极"
   },
   {
    "c": "极",
    "p": "jí",
    "type": "形声字 · Chữ hình thanh",
    "st": 7,
    "ord": "木 → 及",
    "rad": "木 (mộc – cây)",
    "mean": "đỉnh, cực điểm; cực kỳ",
    "tip": "木 (gỗ) + 及 (jí – chỉ âm): vốn là cây xà cao nhất của nóc nhà → điểm cao nhất → cực kỳ.",
    "cf": "级 jí (cấp) — bên trái là 纟",
    "w": "极了 / 好极了"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lớp tiếng Trung có bất kỳ hoạt động nào, cô ấy cũng hăng hái tham gia.",
    "answer": "中文课有任何活动，她都积极参加。",
    "answerPy": "Zhōngwén kè yǒu rènhé huódòng, tā dōu jījí cānjiā.",
    "note": "Ôn 任何……都…… (Bài 1 · điểm 1).",
    "pair": "任何……都……"
   },
   {
    "promptLang": "vi",
    "prompt": "Trong giờ học anh ấy hăng hái trả lời câu hỏi, thậm chí còn chủ động giúp các bạn.",
    "answer": "上课时他积极回答问题，甚至还主动帮助同学。",
    "answerPy": "Shàngkè shí tā jījí huídá wèntí, shènzhì hái zhǔdòng bāngzhù tóngxué.",
    "note": "Ôn 甚至 (Bài 3 · điểm 3).",
    "pair": "甚至"
   }
  ]
 },
 {
  "n": 24,
  "zh": "此",
  "py": "cǐ",
  "pos": "Đại từ",
  "vn": "này, đây (văn viết, trang trọng)",
  "hv": "thử",
  "em": "👉",
  "lesson": 3,
  "explain": [
   "Đại từ chỉ thị, nghĩa như 这 / 这个 nhưng dùng trong văn viết hoặc lúc trang trọng: 此次 (lần này), 此人 (người này), 此时 (lúc này), 对此 (về việc này)."
  ],
  "usage": "此 + lượng từ / N (此次, 此人, 此项) · 对此 · 从此 · 因此.",
  "collo": [
   "此次",
   "此人",
   "此时",
   "对此"
  ],
  "colloFull": [
   {
    "zh": "此次",
    "py": "Cǐ cì",
    "vn": "lần này"
   },
   {
    "zh": "此人",
    "py": "Cǐ rén",
    "vn": "người này"
   },
   {
    "zh": "此时",
    "py": "Cǐshí",
    "vn": "lúc này"
   },
   {
    "zh": "对此",
    "py": "Duì cǐ",
    "vn": "về việc này"
   }
  ],
  "patterns": [
   {
    "s": "此 + (lượng từ) + N",
    "m": "此次活动 / 此项工作 (= 这次 / 这项)"
   },
   {
    "s": "对此 + V",
    "m": "对此负责 / 对此很满意 (về việc này)"
   }
  ],
  "ex_zh": "此次出差，让两人熟悉了起来，从此成了好朋友。",
  "ex_py": "Cǐ cì chūchāi, ràng liǎng rén shúxi le qǐlai, cóngcǐ chéng le hǎo péngyou.",
  "ex_vn": "Chuyến công tác lần này khiến hai người trở nên thân quen, từ đó thành bạn tốt.",
  "exList": [
   {
    "zh": "此次出差，让两人熟悉了起来，从此成了好朋友。",
    "py": "Cǐ cì chūchāi, ràng liǎng rén shúxi le qǐlai, cóngcǐ chéng le hǎo péngyou.",
    "vn": "Chuyến công tác lần này khiến hai người trở nên thân quen, từ đó thành bạn tốt."
   },
   {
    "zh": "此时此刻，我想对大家说一声谢谢。",
    "py": "Cǐshí cǐ kè, wǒ xiǎng duì dàjiā shuō yì shēng xièxie.",
    "vn": "Ngay lúc này đây, tôi muốn nói với mọi người một lời cảm ơn."
   }
  ],
  "hanzi": [
   {
    "c": "此",
    "p": "cǐ",
    "type": "左右结构 · Trái-phải",
    "st": 6,
    "ord": "止 (chỉ) trái → 匕 phải",
    "rad": "止 (chỉ – dừng)",
    "mean": "đây, này",
    "tip": "此 mang nghĩa NÀY, ĐÂY, kết hợp 因(nguyên nhân) thành 因此 = VÌ ĐIỀU NÀY (do đó, vì vậy).",
    "cf": "些 (xiē – \"một ít\", bộ 二\")",
    "w": "因此 / 因为 / 由此"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chuyến công tác lần này tôi ít nhất phải ở Thượng Hải một tuần.",
    "answer": "此次出差，我至少要在上海待一个星期。",
    "answerPy": "Cǐ cì chūchāi, wǒ zhìshǎo yào zài Shànghǎi dāi yí gè xīngqī.",
    "note": "Ôn 至少 (Bài 5 · điểm 1).",
    "pair": "此次 + N"
   },
   {
    "promptLang": "vi",
    "prompt": "Người này vừa có năng lực vừa có trách nhiệm, việc này giao cho anh ấy là được.",
    "answer": "此人既有能力又负责，这件事交给他就是了。",
    "answerPy": "Cǐ rén jì yǒu nénglì yòu fùzé, zhè jiàn shì jiāogěi tā jiùshì le.",
    "note": "Ôn 既……又…… (Bài 4 · điểm 3) + 就是了 (Bài 2 · điểm 1).",
    "pair": "此人……"
   }
  ]
 },
 {
  "n": 25,
  "zh": "从此",
  "py": "cóngcǐ",
  "pos": "Phó từ",
  "vn": "từ đó, từ nay về sau",
  "hv": "tòng thử",
  "em": "➡️",
  "lesson": 3,
  "explain": [
   "Từ thời điểm / sự việc vừa nói trở về sau: “từ đó, từ đây”. Thường đứng đầu vế sau, sau một sự việc làm mốc."
  ],
  "usage": "Sự việc mốc，从此 + (Sub) + V · 从此以后.",
  "collo": [
   "从此以后",
   "从此成了朋友",
   "从此喜欢上",
   "从此不再"
  ],
  "colloFull": [
   {
    "zh": "从此以后",
    "py": "Cóngcǐ yǐhòu",
    "vn": "từ đó về sau"
   },
   {
    "zh": "从此成了朋友",
    "py": "Cóngcǐ chéng le péngyou",
    "vn": "từ đó thành bạn"
   },
   {
    "zh": "从此喜欢上",
    "py": "Cóngcǐ xǐhuan shàng",
    "vn": "từ đó thích …"
   },
   {
    "zh": "从此不再",
    "py": "Cóngcǐ bú zài",
    "vn": "từ đó không còn …"
   }
  ],
  "patterns": [
   {
    "s": "Sự việc mốc，从此 + kết quả lâu dài",
    "m": "从此 nối hai vế"
   },
   {
    "s": "从此 vs 从来",
    "m": "从此 = từ mốc đó trở đi; 从来 = từ trước đến nay (điểm 4)"
   }
  ],
  "ex_zh": "此次出差，让两人熟悉了起来，从此成了好朋友。",
  "ex_py": "Cǐ cì chūchāi, ràng liǎng rén shúxi le qǐlai, cóngcǐ chéng le hǎo péngyou.",
  "ex_vn": "Chuyến công tác lần này khiến hai người trở nên thân quen, từ đó thành bạn tốt.",
  "exList": [
   {
    "zh": "此次出差，让两人熟悉了起来，从此成了好朋友。",
    "py": "Cǐ cì chūchāi, ràng liǎng rén shúxi le qǐlai, cóngcǐ chéng le hǎo péngyou.",
    "vn": "Chuyến công tác lần này khiến hai người trở nên thân quen, từ đó thành bạn tốt."
   },
   {
    "zh": "他大学毕业后去了上海，从此我们就很少见面了。",
    "py": "Tā dàxué bìyè hòu qù le Shànghǎi, cóngcǐ wǒmen jiù hěn shǎo jiànmiàn le.",
    "vn": "Tốt nghiệp đại học xong anh ấy đi Thượng Hải, từ đó chúng tôi rất ít gặp nhau."
   }
  ],
  "hanzi": [
   {
    "c": "从",
    "p": "cóng",
    "type": "左右结构 · Trái-phải (giản thể)",
    "st": 4,
    "ord": "人 trái → 人 phải",
    "rad": "人 (nhân – người)",
    "mean": "từ, theo",
    "tip": "Hai chữ 人 nối tiếp nhau → người này ĐI THEO người kia, mở rộng thành TỪ (một mốc thời gian/nơi chốn) đến nay.",
    "cf": "丛 (cóng – \"bụi cây\", hình gần giống nhưng bộ khác\")",
    "w": "从来 / 从……到…… / 自从"
   },
   {
    "c": "此",
    "p": "cǐ",
    "type": "左右结构 · Trái-phải",
    "st": 6,
    "ord": "止 (chỉ) trái → 匕 phải",
    "rad": "止 (chỉ – dừng)",
    "mean": "đây, này",
    "tip": "此 mang nghĩa NÀY, ĐÂY, kết hợp 因(nguyên nhân) thành 因此 = VÌ ĐIỀU NÀY (do đó, vì vậy).",
    "cf": "些 (xiē – \"một ít\", bộ 二\")",
    "w": "因此 / 因为 / 由此"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chúng tôi phát hiện có rất nhiều sở thích chung, thế là càng nói chuyện càng nhiều, từ đó thành bạn tốt.",
    "answer": "我们发现有很多共同爱好，于是越聊越多，从此成了好朋友。",
    "answerPy": "Wǒmen fāxiàn yǒu hěn duō gòngtóng àihào, yúshì yuè liáo yuè duō, cóngcǐ chéng le hǎo péngyou.",
    "note": "Ôn 于是 (Bài 3 · điểm 4).",
    "pair": "于是……，从此……"
   },
   {
    "promptLang": "vi",
    "prompt": "Từ đó về sau, bất kể gặp khó khăn gì, hai người đều giúp đỡ lẫn nhau.",
    "answer": "从此以后，不管遇到什么困难，两个人都相互帮助。",
    "answerPy": "Cóngcǐ yǐhòu, bùguǎn yùdào shénme kùnnan, liǎng gè rén dōu xiānghù bāngzhù.",
    "note": "Ôn 不管……都…… (Bài 8 · điểm 1).",
    "pair": "从此以后"
   }
  ]
 },
 {
  "n": 26,
  "zh": "产生",
  "py": "chǎnshēng",
  "pos": "Động từ",
  "vn": "nảy sinh, sinh ra",
  "hv": "sản sinh",
  "em": "🌱",
  "lesson": 3,
  "explain": [
   "Từ chỗ không có mà sinh ra, xuất hiện — thường đi với danh từ trừu tượng: 产生爱情, 产生兴趣, 产生问题, 产生影响."
  ],
  "usage": "产生 + 爱情 / 感情 / 兴趣 / 问题 / 影响 · ……之间产生了…….",
  "collo": [
   "产生爱情",
   "产生兴趣",
   "产生问题",
   "产生影响"
  ],
  "colloFull": [
   {
    "zh": "产生爱情",
    "py": "Chǎnshēng àiqíng",
    "vn": "nảy sinh tình yêu"
   },
   {
    "zh": "产生兴趣",
    "py": "Chǎnshēng xìngqù",
    "vn": "nảy sinh hứng thú"
   },
   {
    "zh": "产生问题",
    "py": "Chǎnshēng wèntí",
    "vn": "phát sinh vấn đề"
   },
   {
    "zh": "产生影响",
    "py": "Chǎnshēng yǐngxiǎng",
    "vn": "gây ảnh hưởng"
   }
  ],
  "patterns": [
   {
    "s": "A + 对 + B + 产生 + 兴趣",
    "m": "Nảy sinh hứng thú với …"
   },
   {
    "s": "A和B之间 + 产生了 + N",
    "m": "Giữa A và B nảy sinh …"
   }
  ],
  "ex_zh": "杨同乐和王一飞认识后，很聊得来，两人之间慢慢产生了爱情。",
  "ex_py": "Yáng Tónglè hé Wáng Yīfēi rènshi hòu, hěn liáo délái, liǎng rén zhījiān mànmàn chǎnshēng le àiqíng.",
  "ex_vn": "Dương Đồng Lạc và Vương Nhất Phi quen nhau rồi rất hợp chuyện, giữa hai người dần dần nảy sinh tình yêu.",
  "exList": [
   {
    "zh": "杨同乐和王一飞认识后，很聊得来，两人之间慢慢产生了爱情。",
    "py": "Yáng Tónglè hé Wáng Yīfēi rènshi hòu, hěn liáo délái, liǎng rén zhījiān mànmàn chǎnshēng le àiqíng.",
    "vn": "Dương Đồng Lạc và Vương Nhất Phi quen nhau rồi rất hợp chuyện, giữa hai người dần dần nảy sinh tình yêu."
   },
   {
    "zh": "看了这个电影以后，我对中国历史产生了很大的兴趣。",
    "py": "Kàn le zhège diànyǐng yǐhòu, wǒ duì Zhōngguó lìshǐ chǎnshēng le hěn dà de xìngqù.",
    "vn": "Xem bộ phim này xong, tôi nảy sinh hứng thú lớn với lịch sử Trung Quốc."
   }
  ],
  "hanzi": [
   {
    "c": "产",
    "p": "chǎn",
    "type": "会意字 · Chữ hội ý",
    "st": 6,
    "ord": "亠 → 丷 → 厂",
    "rad": "亠 (đầu – nắp)",
    "mean": "sinh ra, sản xuất; sản phẩm",
    "tip": "Trên là 亠 + 丷 (như cây non nhú lên), dưới là 厂 (xưởng): nhà xưởng làm ra đồ → sản xuất — 产品, 生产.",
    "cf": "严 yán (nghiêm) — trên là 一 + 业; 户 hù — trên chỉ có một chấm",
    "w": "产品 / 生产 / 产生"
   },
   {
    "c": "生",
    "p": "shēng",
    "type": "独体字 · Chữ đơn thể",
    "st": 5,
    "ord": "丿 → 一 → 一 → 丨 → 一",
    "rad": "生 (sinh)",
    "mean": "sinh",
    "tip": "Hình cây mọc từ đất → SINH RA. 出生, 生日, 学生, 生活, 生命.",
    "cf": "牛 (niú – trâu bò)",
    "w": "出生 / 生日 / 生活 / 生命"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cùng với việc hiểu nhau ngày càng nhiều, giữa hai người dần dần nảy sinh tình cảm.",
    "answer": "随着相互了解越来越多，两人之间慢慢产生了感情。",
    "answerPy": "Suízhe xiānghù liǎojiě yuèláiyuè duō, liǎng rén zhījiān mànmàn chǎnshēng le gǎnqíng.",
    "note": "Ôn 随着 (Bài 1 · điểm 3).",
    "pair": "随着……"
   },
   {
    "promptLang": "vi",
    "prompt": "Mỗi ngày phải ngủ đủ, nếu không sẽ ảnh hưởng đến sức khỏe.",
    "answer": "每天要睡够，否则会对身体产生影响。",
    "answerPy": "Měitiān yào shuìgòu, fǒuzé huì duì shēntǐ chǎnshēng yǐngxiǎng.",
    "note": "Ôn 够 (Bài 5 · điểm 2) + 否则 (Bài 8 · điểm 2).",
    "pair": "对……产生影响"
   }
  ]
 },
 {
  "n": 27,
  "zh": "爱情",
  "py": "àiqíng",
  "pos": "Danh từ",
  "vn": "tình yêu (đôi lứa)",
  "hv": "ái tình",
  "em": "❤️",
  "lesson": 3,
  "explain": [
   "Tình yêu giữa hai người yêu nhau, vợ chồng. Phân biệt: 爱情 (tình yêu đôi lứa) – 友情 (tình bạn) – 感情 (tình cảm nói chung) – 亲情 (tình thân)."
  ],
  "usage": "美好的爱情 · 产生爱情 · 爱情故事 · 爱情观.",
  "collo": [
   "美好的爱情",
   "爱情故事",
   "产生爱情",
   "爱情观"
  ],
  "colloFull": [
   {
    "zh": "美好的爱情",
    "py": "Měihǎo de àiqíng",
    "vn": "tình yêu đẹp"
   },
   {
    "zh": "爱情故事",
    "py": "Àiqíng gùshi",
    "vn": "chuyện tình yêu"
   },
   {
    "zh": "产生爱情",
    "py": "Chǎnshēng àiqíng",
    "vn": "nảy sinh tình yêu"
   },
   {
    "zh": "爱情观",
    "py": "Àiqíng guān",
    "vn": "quan niệm về tình yêu"
   }
  ],
  "patterns": [
   {
    "s": "爱情 / 友情 / 亲情",
    "m": "Tình yêu – tình bạn – tình thân"
   },
   {
    "s": "爱 (động từ) ≠ 爱情 (danh từ)",
    "m": "✗ 我爱情你 → ✓ 我爱你"
   }
  ],
  "ex_zh": "两人之间慢慢产生了爱情，最后成了夫妻。",
  "ex_py": "Liǎng rén zhījiān mànmàn chǎnshēng le àiqíng, zuìhòu chéng le fūqī.",
  "ex_vn": "Giữa hai người dần dần nảy sinh tình yêu, cuối cùng thành vợ chồng.",
  "exList": [
   {
    "zh": "两人之间慢慢产生了爱情，最后成了夫妻。",
    "py": "Liǎng rén zhījiān mànmàn chǎnshēng le àiqíng, zuìhòu chéng le fūqī.",
    "vn": "Giữa hai người dần dần nảy sinh tình yêu, cuối cùng thành vợ chồng."
   },
   {
    "zh": "这是一个关于爱情的电影，很多人看完都感动得哭了。",
    "py": "Zhè shì yí gè guānyú àiqíng de diànyǐng, hěn duō rén kànwán dōu gǎndòng de kū le.",
    "vn": "Đây là bộ phim về tình yêu, nhiều người xem xong cảm động đến phát khóc."
   }
  ],
  "hanzi": [
   {
    "c": "爱",
    "p": "ài",
    "type": "会意字 · Chữ hội ý",
    "st": 10,
    "ord": "爫 (phẩy, chấm, chấm, phẩy) → 冖 → 友 (ngang, phẩy, ngang phẩy, mác)",
    "rad": "爫 (trảo – bàn tay úp xuống)",
    "mean": "yêu, thích",
    "tip": "Chữ phồn thể 愛 có 心 (trái tim) ở giữa; chữ giản thể thay bằng 友 (bạn): bàn tay 爫 che chở, thương yêu bạn bè → yêu. 可爱 = đáng (可) được yêu → dễ thương. Ôn: 爱 (HSK1 Bài 15), 爱好 (HSK2 Bài 7).",
    "cf": "受 shòu (受到 – HSK3 Bài 9) — dưới là 又, không phải 友",
    "w": "可爱 / 爱好 / 喜爱"
   },
   {
    "c": "情",
    "p": "qíng",
    "type": "左右结构 · Trái-phải",
    "st": 11,
    "ord": "忄 (tâm) trái → 青 (thanh) phải",
    "rad": "忄 (tâm – trái tim, đứng)",
    "mean": "tình cảm",
    "tip": "Bộ tâm 忄 (cảm xúc trong lòng) + 青 (trong trẻo, biểu âm) → cảm xúc TRONG SÁNG, CHÂN THẬT trong lòng = TÌNH CẢM.",
    "cf": "请 (qǐng – \"mời\", cũng có 青\" nhưng bộ 讠 khác)",
    "w": "爱情 / 感情 / 心情"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lấy tôi mà nói, tôi cho rằng trong tình yêu, thấu hiểu là quan trọng nhất.",
    "answer": "拿我来说，我觉得在爱情中，理解是最重要的。",
    "answerPy": "Ná wǒ láishuō, wǒ juéde zài àiqíng zhōng, lǐjiě shì zuì zhòngyào de.",
    "note": "Ôn 拿……来说 (Bài 7 · điểm 3).",
    "pair": "拿……来说"
   },
   {
    "promptLang": "vi",
    "prompt": "Tình yêu có ngọt có đắng, như thế mới là cuộc sống.",
    "answer": "爱情有甜有苦，这才是生活。",
    "answerPy": "Àiqíng yǒu tián yǒu kǔ, zhè cái shì shēnghuó.",
    "note": "Ôn 有A有B (Bài 8 · điểm 4).",
    "pair": "有A有B"
   }
  ]
 },
 {
  "n": 28,
  "zh": "间",
  "py": "jiān",
  "pos": "Danh từ",
  "vn": "giữa (khoảng giữa, quan hệ giữa)",
  "hv": "gian",
  "em": "↔️",
  "lesson": 3,
  "explain": [
   "Khoảng giữa, quan hệ giữa hai hay nhiều người / vật; hay dùng trong 之间, hoặc N + 间 (同事间, 朋友间, 夫妻间). Lưu ý: 间 còn là lượng từ của phòng (一间房) — nghĩa khác."
  ],
  "usage": "A和B之间 · 同事间 / 朋友间 / 夫妻间 (+ 的 + N).",
  "collo": [
   "同事间",
   "朋友间",
   "两人之间",
   "夫妻间"
  ],
  "colloFull": [
   {
    "zh": "同事间",
    "py": "Tóngshì jiān",
    "vn": "giữa đồng nghiệp"
   },
   {
    "zh": "朋友间",
    "py": "Péngyou jiān",
    "vn": "giữa bạn bè"
   },
   {
    "zh": "两人之间",
    "py": "Liǎng rén zhījiān",
    "vn": "giữa hai người"
   },
   {
    "zh": "夫妻间",
    "py": "Fūqī jiān",
    "vn": "giữa vợ chồng"
   }
  ],
  "patterns": [
   {
    "s": "N (người) + 间 + 的 + N",
    "m": "同事间的友情 = tình bạn giữa đồng nghiệp"
   },
   {
    "s": "A和B + 之间",
    "m": "Giữa A và B"
   }
  ],
  "ex_zh": "杨同乐说自己很幸运，和王一雪这份同事间的友情，给他带来了美好的爱情。",
  "ex_py": "Yáng Tónglè shuō zìjǐ hěn xìngyùn, hé Wáng Yīxuě zhè fèn tóngshì jiān de yǒuqíng, gěi tā dàilái le měihǎo de àiqíng.",
  "ex_vn": "Dương Đồng Lạc nói mình rất may mắn, tình bạn đồng nghiệp với Vương Nhất Tuyết đã mang đến cho anh một tình yêu đẹp.",
  "exList": [
   {
    "zh": "杨同乐说自己很幸运，和王一雪这份同事间的友情，给他带来了美好的爱情。",
    "py": "Yáng Tónglè shuō zìjǐ hěn xìngyùn, hé Wáng Yīxuě zhè fèn tóngshì jiān de yǒuqíng, gěi tā dàilái le měihǎo de àiqíng.",
    "vn": "Dương Đồng Lạc nói mình rất may mắn, tình bạn đồng nghiệp với Vương Nhất Tuyết đã mang đến cho anh một tình yêu đẹp."
   },
   {
    "zh": "朋友间应该相互帮助。",
    "py": "Péngyou jiān yīnggāi xiānghù bāngzhù.",
    "vn": "Giữa bạn bè với nhau nên giúp đỡ lẫn nhau."
   }
  ],
  "hanzi": [
   {
    "c": "间",
    "p": "jiān",
    "type": "会意字 · Chữ hội ý",
    "st": 7,
    "ord": "门 → 日",
    "rad": "门 (môn – cửa)",
    "mean": "khoảng giữa, gian",
    "tip": "Ánh mặt trời 日 lọt qua khe cửa 门 → khoảng giữa. Đã gặp trong 时间, 房间.",
    "cf": "问 wèn (hỏi) — trong 门 là 口",
    "w": "中间 / 时间 / 房间"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "So với tình bạn giữa bạn học, tình bạn giữa đồng nghiệp càng không dễ có.",
    "answer": "跟同学间的友情相比，同事间的友情更不容易。",
    "answerPy": "Gēn tóngxué jiān de yǒuqíng xiāngbǐ, tóngshì jiān de yǒuqíng gèng bù róngyì.",
    "note": "Ôn 跟……相比 (Bài 8 · điểm 3).",
    "pair": "跟……相比"
   },
   {
    "promptLang": "vi",
    "prompt": "Giữa hai người họ có rất nhiều sở thích chung.",
    "answer": "他们两人之间有很多共同爱好。",
    "answerPy": "Tāmen liǎng rén zhījiān yǒu hěn duō gòngtóng àihào.",
    "note": "Mẫu ……之间 + từ mới 共同.",
    "pair": "……之间"
   }
  ]
 },
 {
  "n": 29,
  "zh": "友情",
  "py": "yǒuqíng",
  "pos": "Danh từ",
  "vn": "tình bạn",
  "hv": "hữu tình",
  "em": "🤗",
  "lesson": 3,
  "explain": [
   "Tình cảm giữa bạn bè: “tình bạn” (gần nghĩa 友谊). Bẫy Hán Việt: tiếng Việt “hữu tình” là “nên thơ, có tình” (phong cảnh hữu tình) — còn 友情 là TÌNH BẠN."
  ],
  "usage": "美好的友情 · 同事间的友情 · 很深的友情 · 一份友情.",
  "collo": [
   "美好的友情",
   "很深的友情",
   "一份友情",
   "友情和爱情"
  ],
  "colloFull": [
   {
    "zh": "美好的友情",
    "py": "Měihǎo de yǒuqíng",
    "vn": "tình bạn đẹp"
   },
   {
    "zh": "很深的友情",
    "py": "Hěn shēn de yǒuqíng",
    "vn": "tình bạn sâu đậm"
   },
   {
    "zh": "一份友情",
    "py": "Yí fèn yǒuqíng",
    "vn": "một tình bạn"
   },
   {
    "zh": "友情和爱情",
    "py": "Yǒuqíng hé àiqíng",
    "vn": "tình bạn và tình yêu"
   }
  ],
  "patterns": [
   {
    "s": "一份 + 友情 / 爱情 / 感情",
    "m": "Lượng từ 份 cho tình cảm"
   },
   {
    "s": "有 + 很深的 + 友情",
    "m": "Có tình bạn sâu đậm"
   }
  ],
  "ex_zh": "和王一雪这份同事间的友情，给他带来了美好的爱情。",
  "ex_py": "Hé Wáng Yīxuě zhè fèn tóngshì jiān de yǒuqíng, gěi tā dàilái le měihǎo de àiqíng.",
  "ex_vn": "Tình bạn đồng nghiệp với Vương Nhất Tuyết đã mang đến cho anh một tình yêu đẹp.",
  "exList": [
   {
    "zh": "和王一雪这份同事间的友情，给他带来了美好的爱情。",
    "py": "Hé Wáng Yīxuě zhè fèn tóngshì jiān de yǒuqíng, gěi tā dàilái le měihǎo de àiqíng.",
    "vn": "Tình bạn đồng nghiệp với Vương Nhất Tuyết đã mang đến cho anh một tình yêu đẹp."
   },
   {
    "zh": "我们从小一起长大，这份友情对我来说特别重要。",
    "py": "Wǒmen cóng xiǎo yìqǐ zhǎngdà, zhè fèn yǒuqíng duì wǒ láishuō tèbié zhòngyào.",
    "vn": "Chúng tôi lớn lên cùng nhau từ nhỏ, tình bạn này đối với tôi đặc biệt quan trọng."
   }
  ],
  "hanzi": [
   {
    "c": "友",
    "p": "yǒu",
    "type": "半包围结构 · Bán bao vây",
    "st": 4,
    "ord": "𠂇 → 又",
    "rad": "又 (hựu – tay)",
    "mean": "bạn",
    "tip": "Chữ hội ý hai bàn tay 又 nắm nhau → BẠN BÈ, kết hợp 好 thành 友好 = THÂN THIỆN.",
    "cf": "反 (fǎn – \"ngược\", tự dạng gần giống)",
    "w": "友好 / 朋友 / 友谊"
   },
   {
    "c": "情",
    "p": "qíng",
    "type": "左右结构 · Trái-phải",
    "st": 11,
    "ord": "忄 (tâm) trái → 青 (thanh) phải",
    "rad": "忄 (tâm – trái tim, đứng)",
    "mean": "tình cảm",
    "tip": "Bộ tâm 忄 (cảm xúc trong lòng) + 青 (trong trẻo, biểu âm) → cảm xúc TRONG SÁNG, CHÂN THẬT trong lòng = TÌNH CẢM.",
    "cf": "请 (qǐng – \"mời\", cũng có 青\" nhưng bộ 讠 khác)",
    "w": "爱情 / 感情 / 心情"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ba người họ có tình bạn rất sâu đậm.",
    "answer": "她们三个有很深的友情。",
    "answerPy": "Tāmen sān gè yǒu hěn shēn de yǒuqíng.",
    "note": "Câu mẫu 看图 của sách.",
    "pair": "有很深的友情"
   },
   {
    "promptLang": "vi",
    "prompt": "Bất kể đi đến đâu, tình bạn này tôi đều sẽ luôn nhớ.",
    "answer": "不管去哪儿，这份友情我都会一直记得。",
    "answerPy": "Bùguǎn qù nǎr, zhè fèn yǒuqíng wǒ dōu huì yìzhí jìde.",
    "note": "Ôn 不管……都…… (Bài 8 · điểm 1).",
    "pair": "不管……都……"
   }
  ]
 },
 {
  "n": 30,
  "zh": "美好",
  "py": "měihǎo",
  "pos": "Tính từ",
  "vn": "tốt đẹp, đẹp đẽ",
  "hv": "mỹ hảo",
  "em": "🌈",
  "lesson": 3,
  "explain": [
   "Tốt đẹp, khiến người ta vui và mong muốn — thường dùng cho điều trừu tượng: cuộc sống, tình cảm, tương lai, kỷ niệm. Người, đồ vật cụ thể đẹp thì dùng 漂亮 / 好看."
  ],
  "usage": "美好的生活 / 爱情 / 未来 / 回忆 · 美好的遇见 · 越来越美好.",
  "collo": [
   "美好的生活",
   "美好的爱情",
   "美好的未来",
   "美好的回忆"
  ],
  "colloFull": [
   {
    "zh": "美好的生活",
    "py": "Měihǎo de shēnghuó",
    "vn": "cuộc sống tốt đẹp"
   },
   {
    "zh": "美好的爱情",
    "py": "Měihǎo de àiqíng",
    "vn": "tình yêu đẹp"
   },
   {
    "zh": "美好的未来",
    "py": "Měihǎo de wèilái",
    "vn": "tương lai tươi sáng"
   },
   {
    "zh": "美好的回忆",
    "py": "Měihǎo de huíyì",
    "vn": "kỷ niệm đẹp"
   }
  ],
  "patterns": [
   {
    "s": "美好 + 的 + N (trừu tượng)",
    "m": "生活 / 未来 / 爱情 / 回忆"
   },
   {
    "s": "美好 vs 漂亮",
    "m": "美好: điều trừu tượng; 漂亮: người, đồ vật cụ thể"
   }
  ],
  "ex_zh": "和王一雪这份同事间的友情，给他带来了美好的爱情。",
  "ex_py": "Hé Wáng Yīxuě zhè fèn tóngshì jiān de yǒuqíng, gěi tā dàilái le měihǎo de àiqíng.",
  "ex_vn": "Tình bạn đồng nghiệp với Vương Nhất Tuyết đã mang đến cho anh một tình yêu đẹp.",
  "exList": [
   {
    "zh": "和王一雪这份同事间的友情，给他带来了美好的爱情。",
    "py": "Hé Wáng Yīxuě zhè fèn tóngshì jiān de yǒuqíng, gěi tā dàilái le měihǎo de àiqíng.",
    "vn": "Tình bạn đồng nghiệp với Vương Nhất Tuyết đã mang đến cho anh một tình yêu đẹp."
   },
   {
    "zh": "大学四年是我人生中最美好的日子。",
    "py": "Dàxué sì nián shì wǒ rénshēng zhōng zuì měihǎo de rìzi.",
    "vn": "Bốn năm đại học là những ngày tháng đẹp nhất trong đời tôi."
   }
  ],
  "hanzi": [
   {
    "c": "美",
    "p": "měi",
    "type": "上下结构 · Trên-dưới",
    "st": 9,
    "ord": "羊 trên → 大 dưới",
    "rad": "羊 (dương – dê)",
    "mean": "đẹp",
    "tip": "羊(dê, con vật quý thời cổ) lớn 大 → biểu trưng cho sự to đẹp, mở rộng nghĩa ĐẸP.",
    "cf": "羊 (yáng – \"dê\", không có 大\")",
    "w": "小美 / 漂亮 / 美丽"
   },
   {
    "c": "好",
    "p": "hǎo",
    "type": "左右结构 · Trái-phải",
    "st": 6,
    "ord": "女 (nữ) trái → 子 (tử) phải",
    "rad": "女 (nữ – phụ nữ)",
    "mean": "tốt, vừa",
    "tip": "Bộ 女(mẹ) + 子(con) → hình ảnh MẸ CON quây quần, biểu trưng cho điều TỐT ĐẸP; kết hợp 正 (ngay, đúng) thành 正好 = ĐÚNG VỪA VẶN.",
    "cf": "子 đứng một mình nghĩa là \"con\", kết hợp 女 mới thành 好",
    "w": "正好 / 好像 / 只好"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chỉ cần chúng ta cùng nhau cố gắng, cuộc sống sẽ ngày càng tốt đẹp.",
    "answer": "只要我们共同努力，生活就会越来越美好。",
    "answerPy": "Zhǐyào wǒmen gòngtóng nǔlì, shēnghuó jiù huì yuèláiyuè měihǎo.",
    "note": "Mẫu 只要……就…… (HSK 3) + từ mới 共同.",
    "pair": "越来越美好"
   },
   {
    "promptLang": "vi",
    "prompt": "Tôi thỉnh thoảng nhớ lại những ngày tháng đẹp đẽ thời đại học.",
    "answer": "我偶尔会想起大学时那些美好的日子。",
    "answerPy": "Wǒ ǒu'ěr huì xiǎngqǐ dàxué shí nàxiē měihǎo de rìzi.",
    "note": "Ôn 偶尔 (Bài 6 · điểm 3).",
    "pair": "偶尔"
   }
  ]
 },
 {
  "n": 31,
  "zh": "人生",
  "py": "rénshēng",
  "pos": "Danh từ",
  "vn": "đời người, cuộc đời",
  "hv": "nhân sinh",
  "em": "🛤️",
  "lesson": 4,
  "explain": [
   "Cả cuộc đời của một con người. Phân biệt: 人生 = cả đời người (nghĩa rộng, sâu); 生活 = cuộc sống, sinh hoạt hằng ngày."
  ],
  "usage": "人生变得更精彩 · 人生中 · 人生路 · 人生目标.",
  "collo": [
   "精彩的人生",
   "人生目标",
   "人生中",
   "人生的路"
  ],
  "colloFull": [
   {
    "zh": "精彩的人生",
    "py": "Jīngcǎi de rénshēng",
    "vn": "cuộc đời rực rỡ"
   },
   {
    "zh": "人生目标",
    "py": "Rénshēng mùbiāo",
    "vn": "mục tiêu cuộc đời"
   },
   {
    "zh": "人生中",
    "py": "Rénshēng zhōng",
    "vn": "trong cuộc đời"
   },
   {
    "zh": "人生的路",
    "py": "Rénshēng de lù",
    "vn": "đường đời"
   }
  ],
  "patterns": [
   {
    "s": "人生 vs 生活",
    "m": "人生 = cả đời người; 生活 = cuộc sống hằng ngày"
   },
   {
    "s": "(在) + 人生中",
    "m": "Trong cuộc đời …"
   }
  ],
  "ex_zh": "李文在校园里遇见白家月，从此，他们的人生变得更加精彩。",
  "ex_py": "Lǐ Wén zài xiàoyuán lǐ yùjiàn Bái Jiāyuè, cóngcǐ, tāmen de rénshēng biànde gèngjiā jīngcǎi.",
  "ex_vn": "Lý Văn gặp Bạch Gia Nguyệt trong khuôn viên trường, từ đó cuộc đời họ trở nên rực rỡ hơn.",
  "exList": [
   {
    "zh": "李文在校园里遇见白家月，从此，他们的人生变得更加精彩。",
    "py": "Lǐ Wén zài xiàoyuán lǐ yùjiàn Bái Jiāyuè, cóngcǐ, tāmen de rénshēng biànde gèngjiā jīngcǎi.",
    "vn": "Lý Văn gặp Bạch Gia Nguyệt trong khuôn viên trường, từ đó cuộc đời họ trở nên rực rỡ hơn."
   },
   {
    "zh": "上大学是我人生中的一件大事。",
    "py": "Shàng dàxué shì wǒ rénshēng zhōng de yí jiàn dàshì.",
    "vn": "Vào đại học là một việc lớn trong đời tôi."
   }
  ],
  "hanzi": [
   {
    "c": "人",
    "p": "rén",
    "type": "独体字 · Chữ đơn",
    "st": 2,
    "ord": "丿→㇏",
    "rad": "人 (nhân – tự thành bộ, người)",
    "mean": "người",
    "tip": "Hình dáng một NGƯỜI đang đứng nghiêng, dang hai chân → NGƯỜI.",
    "cf": "入 (rù – \"vào\", hình gần giống nhưng nét đầu ngắn và giao nhau khác vị trí\")",
    "w": "家人 / 中国人 / 大人"
   },
   {
    "c": "生",
    "p": "shēng",
    "type": "独体字 · Chữ đơn thể",
    "st": 5,
    "ord": "丿 → 一 → 一 → 丨 → 一",
    "rad": "生 (sinh)",
    "mean": "sinh",
    "tip": "Hình cây mọc từ đất → SINH RA. 出生, 生日, 学生, 生活, 生命.",
    "cf": "牛 (niú – trâu bò)",
    "w": "出生 / 生日 / 生活 / 生命"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đời người có đắng có ngọt, quan trọng là có người cùng bạn đi tiếp.",
    "answer": "人生有苦有甜，重要的是有人陪你一起走下去。",
    "answerPy": "Rénshēng yǒu kǔ yǒu tián, zhòngyào de shì yǒurén péi nǐ yìqǐ zǒu xiàqu.",
    "note": "Ôn 有A有B (Bài 8 · điểm 4).",
    "pair": "有A有B"
   },
   {
    "promptLang": "vi",
    "prompt": "Đã là cuộc đời của mình thì nên tự mình quyết định.",
    "answer": "既然是自己的人生，就应该自己做决定。",
    "answerPy": "Jìrán shì zìjǐ de rénshēng, jiù yīnggāi zìjǐ zuò juédìng.",
    "note": "Ôn 既然……就…… (Bài 7 · điểm 2).",
    "pair": "既然……就……"
   }
  ]
 },
 {
  "n": 32,
  "zh": "精彩",
  "py": "jīngcǎi",
  "pos": "Tính từ",
  "vn": "đặc sắc, hấp dẫn, tuyệt vời",
  "hv": "tinh thái",
  "em": "🎉",
  "lesson": 4,
  "explain": [
   "Rất hay, hấp dẫn, đáng xem (trận đấu, biểu diễn, bài nói…); nói về cuộc sống: phong phú, rực rỡ."
  ],
  "usage": "比赛 / 表演 + 很精彩 · 精彩的人生 · V得很精彩.",
  "collo": [
   "精彩的比赛",
   "精彩的表演",
   "精彩的人生",
   "踢得很精彩"
  ],
  "colloFull": [
   {
    "zh": "精彩的比赛",
    "py": "Jīngcǎi de bǐsài",
    "vn": "trận đấu hấp dẫn"
   },
   {
    "zh": "精彩的表演",
    "py": "Jīngcǎi de biǎoyǎn",
    "vn": "màn biểu diễn đặc sắc"
   },
   {
    "zh": "精彩的人生",
    "py": "Jīngcǎi de rénshēng",
    "vn": "cuộc đời rực rỡ"
   },
   {
    "zh": "踢得很精彩",
    "py": "Tī de hěn jīngcǎi",
    "vn": "đá rất hay"
   }
  ],
  "patterns": [
   {
    "s": "N + 很 / 非常 + 精彩",
    "m": "Khen hoạt động, sự kiện"
   },
   {
    "s": "V + 得 + 很精彩",
    "m": "Bổ ngữ trạng thái: 踢得很精彩"
   }
  ],
  "ex_zh": "从此，他们的人生变得更加精彩。",
  "ex_py": "Cóngcǐ, tāmen de rénshēng biànde gèngjiā jīngcǎi.",
  "ex_vn": "Từ đó, cuộc đời họ trở nên rực rỡ hơn.",
  "exList": [
   {
    "zh": "从此，他们的人生变得更加精彩。",
    "py": "Cóngcǐ, tāmen de rénshēng biànde gèngjiā jīngcǎi.",
    "vn": "Từ đó, cuộc đời họ trở nên rực rỡ hơn."
   },
   {
    "zh": "这场演出太精彩了，可惜你没来，你错过了！",
    "py": "Zhè chǎng yǎnchū tài jīngcǎi le, kěxī nǐ méi lái, nǐ cuòguò le!",
    "vn": "Buổi biểu diễn này đặc sắc quá, tiếc là bạn không đến, bạn bỏ lỡ rồi!"
   }
  ],
  "hanzi": [
   {
    "c": "精",
    "p": "jīng",
    "type": "形声字 · Chữ hình thanh",
    "st": 14,
    "ord": "米 → 青",
    "rad": "米 (mễ – gạo)",
    "mean": "tinh túy, tinh xảo; tinh thần",
    "tip": "Gạo (米) đã giã sạch, chọn hạt ngon nhất + 青 qīng (chỉ âm) → phần tinh túy nhất → 精彩 (đặc sắc), 精神 (tinh thần).",
    "cf": "请 qǐng — bên trái là 讠; 情 qíng — bên trái là 忄; 晴 qíng — bên trái là 日",
    "w": "精彩 / 精神 / 精心"
   },
   {
    "c": "彩",
    "p": "cǎi",
    "type": "左右结构 · Trái-phải",
    "st": 11,
    "ord": "采 trái → 彡 (sam) phải",
    "rad": "彡 (sam – vệt màu, lông)",
    "mean": "màu sắc rực rỡ",
    "tip": "Bộ 彡 (vệt màu, hoa văn) + 采(biểu âm) → MÀU SẮC RỰC RỠ, kết hợp 精(tinh, tốt) thành 精彩 = ĐẶC SẮC, TUYỆT VỜI.",
    "cf": "采 (cǎi – \"hái\", phần bên trái)",
    "w": "精彩 / 彩色 / 光彩"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trận bóng rổ của họ vô cùng hấp dẫn.",
    "answer": "她们的篮球比赛非常精彩。",
    "answerPy": "Tāmen de lánqiú bǐsài fēicháng jīngcǎi.",
    "note": "Câu mẫu 看图 của sách.",
    "pair": "非常精彩"
   },
   {
    "promptLang": "vi",
    "prompt": "Trận đấu này hay thì hay thật, có điều kết thúc muộn quá.",
    "answer": "这场比赛精彩是精彩，不过结束得太晚了。",
    "answerPy": "Zhè chǎng bǐsài jīngcǎi shì jīngcǎi, búguò jiéshù de tài wǎn le.",
    "note": "Ôn ×是×，不过…… (Bài 3 · điểm 1).",
    "pair": "×是×，不过……"
   }
  ]
 },
 {
  "n": 33,
  "zh": "感情",
  "py": "gǎnqíng",
  "pos": "Danh từ",
  "vn": "tình cảm",
  "hv": "cảm tình",
  "em": "💞",
  "lesson": 4,
  "explain": [
   "Tình cảm giữa người với người (vợ chồng, người yêu, bạn bè, gia đình). Bẫy Hán Việt: tiếng Việt “cảm tình” = thiện cảm; 感情 = TÌNH CẢM. 一段感情 = một mối tình, một mối quan hệ."
  ],
  "usage": "感情很好 / 很深 · 感情越来越深 · 一段感情 · 夫妻感情.",
  "collo": [
   "感情很好",
   "感情很深",
   "一段感情",
   "夫妻感情"
  ],
  "colloFull": [
   {
    "zh": "感情很好",
    "py": "Gǎnqíng hěn hǎo",
    "vn": "tình cảm rất tốt"
   },
   {
    "zh": "感情很深",
    "py": "Gǎnqíng hěn shēn",
    "vn": "tình cảm sâu đậm"
   },
   {
    "zh": "一段感情",
    "py": "Yí duàn gǎnqíng",
    "vn": "một mối tình"
   },
   {
    "zh": "夫妻感情",
    "py": "Fūqī gǎnqíng",
    "vn": "tình cảm vợ chồng"
   }
  ],
  "patterns": [
   {
    "s": "A和B + 感情 + Adj",
    "m": "Tình cảm giữa A và B thế nào"
   },
   {
    "s": "在一段感情中",
    "m": "Trong một mối quan hệ tình cảm"
   }
  ],
  "ex_zh": "王一飞和杨同乐通过王一雪介绍认识后，感情越来越深。",
  "ex_py": "Wáng Yīfēi hé Yáng Tónglè tōngguò Wáng Yīxuě jièshào rènshi hòu, gǎnqíng yuèláiyuè shēn.",
  "ex_vn": "Vương Nhất Phi và Dương Đồng Lạc quen nhau qua sự giới thiệu của Vương Nhất Tuyết, tình cảm ngày càng sâu đậm.",
  "exList": [
   {
    "zh": "王一飞和杨同乐通过王一雪介绍认识后，感情越来越深。",
    "py": "Wáng Yīfēi hé Yáng Tónglè tōngguò Wáng Yīxuě jièshào rènshi hòu, gǎnqíng yuèláiyuè shēn.",
    "vn": "Vương Nhất Phi và Dương Đồng Lạc quen nhau qua sự giới thiệu của Vương Nhất Tuyết, tình cảm ngày càng sâu đậm."
   },
   {
    "zh": "我们是十年的老朋友了，感情一直很好。",
    "py": "Wǒmen shì shí nián de lǎo péngyou le, gǎnqíng yìzhí hěn hǎo.",
    "vn": "Chúng tôi là bạn cũ mười năm rồi, tình cảm luôn rất tốt."
   }
  ],
  "hanzi": [
   {
    "c": "感",
    "p": "gǎn",
    "type": "形声字 · Chữ hình thanh",
    "st": 13,
    "ord": "咸 → 心",
    "rad": "心 (tâm – tim)",
    "mean": "cảm thấy, cảm",
    "tip": "咸 (chỉ âm) + 心 (lòng): trong lòng có cảm giác → cảm. Đã gặp trong 感兴趣 (HSK3 Bài 5).",
    "cf": "咸 xián (mặn) — không có 心",
    "w": "感冒 / 感兴趣"
   },
   {
    "c": "情",
    "p": "qíng",
    "type": "左右结构 · Trái-phải",
    "st": 11,
    "ord": "忄 (tâm) trái → 青 (thanh) phải",
    "rad": "忄 (tâm – trái tim, đứng)",
    "mean": "tình cảm",
    "tip": "Bộ tâm 忄 (cảm xúc trong lòng) + 青 (trong trẻo, biểu âm) → cảm xúc TRONG SÁNG, CHÂN THẬT trong lòng = TÌNH CẢM.",
    "cf": "请 (qǐng – \"mời\", cũng có 青\" nhưng bộ 讠 khác)",
    "w": "爱情 / 感情 / 心情"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tình cảm của họ ngày càng sâu đậm, thế là năm ngoái đã kết hôn.",
    "answer": "他们的感情越来越深，于是去年结婚了。",
    "answerPy": "Tāmen de gǎnqíng yuèláiyuè shēn, yúshì qùnián jiéhūn le.",
    "note": "Ôn 于是 (Bài 3 · điểm 4).",
    "pair": "于是"
   },
   {
    "promptLang": "vi",
    "prompt": "Hai vợ chồng mỗi người bận việc riêng, có điều tình cảm luôn rất tốt.",
    "answer": "夫妻俩各忙各的工作，不过感情一直很好。",
    "answerPy": "Fūqī liǎ gè máng gè de gōngzuò, búguò gǎnqíng yìzhí hěn hǎo.",
    "note": "Ôn 各×各的 (Bài 5 · điểm 3) + 不过 (Bài 2 · điểm 2).",
    "pair": "各V各的"
   }
  ]
 },
 {
  "n": 34,
  "zh": "深",
  "py": "shēn",
  "pos": "Tính từ",
  "vn": "sâu; sâu đậm, sâu sắc",
  "hv": "thâm",
  "em": "🌊",
  "lesson": 4,
  "explain": [
   "Nghĩa gốc: sâu (nước sâu). Nghĩa trong bài: tình cảm, ấn tượng, hiểu biết sâu đậm — 感情很深, 印象很深."
  ],
  "usage": "感情越来越深 · 印象很深 · 很深的友情 · 水很深.",
  "collo": [
   "感情很深",
   "印象很深",
   "很深的友情",
   "水很深"
  ],
  "colloFull": [
   {
    "zh": "感情很深",
    "py": "Gǎnqíng hěn shēn",
    "vn": "tình cảm sâu đậm"
   },
   {
    "zh": "印象很深",
    "py": "Yìnxiàng hěn shēn",
    "vn": "ấn tượng sâu sắc"
   },
   {
    "zh": "很深的友情",
    "py": "Hěn shēn de yǒuqíng",
    "vn": "tình bạn sâu đậm"
   },
   {
    "zh": "水很深",
    "py": "Shuǐ hěn shēn",
    "vn": "nước rất sâu"
   }
  ],
  "patterns": [
   {
    "s": "感情 / 印象 / 友情 + 很深",
    "m": "Nghĩa bóng: sâu đậm"
   },
   {
    "s": "深 ↔ 浅 (qiǎn)",
    "m": "Trái nghĩa: nông, nhạt"
   }
  ],
  "ex_zh": "感情越来越深，最后两人幸福地走到了一起。",
  "ex_py": "Gǎnqíng yuèláiyuè shēn, zuìhòu liǎng rén xìngfú de zǒudào le yìqǐ.",
  "ex_vn": "Tình cảm ngày càng sâu đậm, cuối cùng hai người hạnh phúc về chung một nhà.",
  "exList": [
   {
    "zh": "感情越来越深，最后两人幸福地走到了一起。",
    "py": "Gǎnqíng yuèláiyuè shēn, zuìhòu liǎng rén xìngfú de zǒudào le yìqǐ.",
    "vn": "Tình cảm ngày càng sâu đậm, cuối cùng hai người hạnh phúc về chung một nhà."
   },
   {
    "zh": "这条河很深，小孩子不能在这儿游泳。",
    "py": "Zhè tiáo hé hěn shēn, xiǎoháizi bù néng zài zhèr yóuyǒng.",
    "vn": "Con sông này rất sâu, trẻ con không được bơi ở đây."
   }
  ],
  "hanzi": [
   {
    "c": "深",
    "p": "shēn",
    "type": "左右结构 · Trái-phải",
    "st": 11,
    "ord": "氵 (thủy) trái → 罙 phải",
    "rad": "氵 (thủy – nước)",
    "mean": "sâu",
    "tip": "Bộ nước 氵 + phần biểu âm 罙 → chỉ mực NƯỚC SÂU, mở rộng nghĩa thành SÂU SẮC (tình cảm, ấn tượng).",
    "cf": "探 (tàn – \"thăm dò\", cũng có phần bên phải gần giống)",
    "w": "很深 / 深夜 / 加深"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cùng với thời gian trôi qua, tình bạn của họ ngày càng sâu đậm.",
    "answer": "随着时间的过去，他们的友情越来越深。",
    "answerPy": "Suízhe shíjiān de guòqu, tāmen de yǒuqíng yuèláiyuè shēn.",
    "note": "Ôn 随着 (Bài 1 · điểm 3).",
    "pair": "随着……"
   },
   {
    "promptLang": "vi",
    "prompt": "Chúng tôi một mặt là đồng nghiệp, mặt khác cũng là bạn tốt, tình cảm rất sâu.",
    "answer": "我们一方面是同事，另一方面也是好朋友，感情很深。",
    "answerPy": "Wǒmen yìfāngmiàn shì tóngshì, lìngyìfāngmiàn yě shì hǎo péngyou, gǎnqíng hěn shēn.",
    "note": "Ôn 一方面……另一方面…… (Bài 1 · điểm 4).",
    "pair": "一方面……另一方面……"
   }
  ]
 },
 {
  "n": 35,
  "zh": "经营",
  "py": "jīngyíng",
  "pos": "Động từ",
  "vn": "vun đắp, gây dựng; kinh doanh, quản lý",
  "hv": "kinh doanh",
  "em": "🏡",
  "lesson": 4,
  "explain": [
   "Nghĩa gốc: kinh doanh, điều hành (经营一家饭馆) — Hán Việt của 经营 chính là “kinh doanh”. Nghĩa trong bài (nghĩa bóng): bỏ công sức vun đắp, gìn giữ — 经营感情, 经营家庭."
  ],
  "usage": "经营 + 感情 / 家庭 / 爱情 · 经营好 · 经营一家店.",
  "collo": [
   "经营感情",
   "经营家庭",
   "经营饭馆",
   "共同经营"
  ],
  "colloFull": [
   {
    "zh": "经营感情",
    "py": "Jīngyíng gǎnqíng",
    "vn": "vun đắp tình cảm"
   },
   {
    "zh": "经营家庭",
    "py": "Jīngyíng jiātíng",
    "vn": "vun vén gia đình"
   },
   {
    "zh": "经营饭馆",
    "py": "Jīngyíng fànguǎn",
    "vn": "kinh doanh quán ăn"
   },
   {
    "zh": "共同经营",
    "py": "Gòngtóng jīngyíng",
    "vn": "cùng nhau vun đắp"
   }
  ],
  "patterns": [
   {
    "s": "经营 + 感情 / 家庭",
    "m": "Nghĩa bóng: vun đắp"
   },
   {
    "s": "经营 + 公司 / 饭馆",
    "m": "Nghĩa gốc: kinh doanh, điều hành"
   }
  ],
  "ex_zh": "不过美好的遇见只是爱的开始，爱更需要经营。",
  "ex_py": "Búguò měihǎo de yùjiàn zhǐshì ài de kāishǐ, ài gèng xūyào jīngyíng.",
  "ex_vn": "Có điều cuộc gặp gỡ đẹp đẽ chỉ là khởi đầu của tình yêu, tình yêu càng cần được vun đắp.",
  "exList": [
   {
    "zh": "不过美好的遇见只是爱的开始，爱更需要经营。",
    "py": "Búguò měihǎo de yùjiàn zhǐshì ài de kāishǐ, ài gèng xūyào jīngyíng.",
    "vn": "Có điều cuộc gặp gỡ đẹp đẽ chỉ là khởi đầu của tình yêu, tình yêu càng cần được vun đắp."
   },
   {
    "zh": "他爸爸在学校附近经营一家小饭馆。",
    "py": "Tā bàba zài xuéxiào fùjìn jīngyíng yì jiā xiǎo fànguǎn.",
    "vn": "Bố anh ấy kinh doanh một quán ăn nhỏ gần trường."
   }
  ],
  "hanzi": [
   {
    "c": "经",
    "p": "jīng",
    "type": "形声字 · Chữ hình thanh",
    "st": 8,
    "ord": "纟 → 又 → 工",
    "rad": "纟 (mịch – sợi tơ)",
    "mean": "sợi dọc; trải qua; quản lý",
    "tip": "纟 (sợi tơ) + phần chỉ âm: vốn là sợi dọc trên khung cửi → sắp xếp, trông coi. Ôn: 已经 (HSK2 Bài 1), 经常 (HSK2 Bài 11).",
    "cf": "轻 qīng — bên trái là 车",
    "w": "经理 / 已经 / 经常"
   },
   {
    "c": "营",
    "p": "yíng",
    "type": "形声字 · Chữ hình thanh",
    "st": 11,
    "ord": "艹 → 冖 → 吕",
    "rad": "艹 (thảo – cỏ)",
    "mean": "doanh trại; kinh doanh, quản lý",
    "tip": "Phía trên như mái che (艹 冖), phía dưới hai gian nhà nối nhau (吕) → khu doanh trại, nơi sắp đặt quản lý → 经营 (kinh doanh, vun đắp), 营业.",
    "cf": "宫 gōng (cung) — trên là 宀; 管 guǎn — trên là ⺮",
    "w": "经营 / 营业 / 夏令营"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Kết hôn rồi, hai người phải cùng nhau vun vén tốt gia đình.",
    "answer": "结婚以后，两个人要共同经营好家庭。",
    "answerPy": "Jiéhūn yǐhòu, liǎng gè rén yào gòngtóng jīngyíng hǎo jiātíng.",
    "note": "Theo câu trong bài khoá 4.",
    "pair": "共同经营"
   },
   {
    "promptLang": "vi",
    "prompt": "Tình cảm cần được vun đắp bằng cả tấm lòng, nếu không sẽ ngày càng nhạt.",
    "answer": "感情需要用心经营，否则会越来越淡。",
    "answerPy": "Gǎnqíng xūyào yòngxīn jīngyíng, fǒuzé huì yuèláiyuè dàn.",
    "note": "Ôn 否则 (Bài 8 · điểm 2).",
    "pair": "……，否则……"
   }
  ]
 },
 {
  "n": 36,
  "zh": "对方",
  "py": "duìfāng",
  "pos": "Danh từ",
  "vn": "đối phương, người kia, bên kia",
  "hv": "đối phương",
  "em": "🔄",
  "lesson": 4,
  "explain": [
   "Người / bên còn lại trong quan hệ hai bên (người yêu, bạn bè, đối tác, người nghe điện thoại…). Lưu ý: tiếng Việt “đối phương” hay mang nghĩa đối thủ; 对方 trung tính, chỉ “người kia”."
  ],
  "usage": "关注对方 · 对方的感受 · 理解对方 · 尊重对方.",
  "collo": [
   "关注对方",
   "理解对方",
   "对方的感受",
   "尊重对方"
  ],
  "colloFull": [
   {
    "zh": "关注对方",
    "py": "Guānzhù duìfāng",
    "vn": "quan tâm người kia"
   },
   {
    "zh": "理解对方",
    "py": "Lǐjiě duìfāng",
    "vn": "thấu hiểu đối phương"
   },
   {
    "zh": "对方的感受",
    "py": "Duìfāng de gǎnshòu",
    "vn": "cảm nhận của người kia"
   },
   {
    "zh": "尊重对方",
    "py": "Zūnzhòng duìfāng",
    "vn": "tôn trọng người kia"
   }
  ],
  "patterns": [
   {
    "s": "关注 / 理解 / 尊重 + 对方",
    "m": "Cách đối xử với người kia"
   },
   {
    "s": "对方 + 的 + N",
    "m": "对方的感受 / 想法"
   }
  ],
  "ex_zh": "在一段感情中，两个人要多关注对方的感受。",
  "ex_py": "Zài yí duàn gǎnqíng zhōng, liǎng gè rén yào duō guānzhù duìfāng de gǎnshòu.",
  "ex_vn": "Trong một mối quan hệ tình cảm, hai người phải quan tâm nhiều hơn đến cảm nhận của đối phương.",
  "exList": [
   {
    "zh": "在一段感情中，两个人要多关注对方的感受。",
    "py": "Zài yí duàn gǎnqíng zhōng, liǎng gè rén yào duō guānzhù duìfāng de gǎnshòu.",
    "vn": "Trong một mối quan hệ tình cảm, hai người phải quan tâm nhiều hơn đến cảm nhận của đối phương."
   },
   {
    "zh": "我给她打了好几次电话，可是对方一直没接。",
    "py": "Wǒ gěi tā dǎ le hǎojǐ cì diànhuà, kěshì duìfāng yìzhí méi jiē.",
    "vn": "Tôi gọi cho cô ấy mấy lần liền, nhưng bên kia mãi không nghe máy."
   }
  ],
  "hanzi": [
   {
    "c": "对",
    "p": "duì",
    "type": "左右结构 · Trái-phải",
    "st": 5,
    "ord": "又(biến thể) trái → 寸(thốn) phải",
    "rad": "寸 (thốn – tấc, quy tắc)",
    "mean": "đúng; đối với, với",
    "tip": "Bên trái là hai bên đối diện nhau, bên phải 寸(quy tắc, chuẩn mực) → hai bên khớp ĐÚNG theo chuẩn mực = ĐÚNG, ĐỐI VỚI.",
    "cf": "讨 (tǎo – \"bàn luận, đòi\", bộ 讠thay vì 又)",
    "w": "对不起 / 他对我说 / 不对"
   },
   {
    "c": "方",
    "p": "fāng",
    "type": "象形字 · Chữ tượng hình",
    "st": 4,
    "ord": "chấm → ngang → ngang gập móc → phẩy",
    "rad": "方 (phương)",
    "mean": "phương, hướng; vuông; nơi",
    "tip": "Hình cái cày có hai mũi (có thuyết cho là hai mũi thuyền ghép lại) → về sau chỉ phương hướng, nơi chốn. 方 trong 地方 đọc nhẹ \"fang\". Ôn: 方便 (HSK3 Bài 2), 方法 (HSK3 Bài 8).",
    "cf": "万 wàn (HSK2 Bài 2) — không có nét chấm trên đầu",
    "w": "地方 / 方便 / 方法"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Một câu nói ấm áp có thể khiến người kia cảm thấy rất hạnh phúc.",
    "answer": "一句温暖的话能使对方感到很幸福。",
    "answerPy": "Yí jù wēnnuǎn de huà néng shǐ duìfāng gǎndào hěn xìngfú.",
    "note": "Ôn 使 (Bài 7 · điểm 4).",
    "pair": "使 + 对方 + ……"
   },
   {
    "promptLang": "vi",
    "prompt": "Đã ở bên nhau rồi thì phải tôn trọng người kia.",
    "answer": "既然在一起了，就要尊重对方。",
    "answerPy": "Jìrán zài yìqǐ le, jiù yào zūnzhòng duìfāng.",
    "note": "Ôn 既然……就…… (Bài 7 · điểm 2).",
    "pair": "既然……就……"
   }
  ]
 },
 {
  "n": 37,
  "zh": "感受",
  "py": "gǎnshòu",
  "pos": "Danh từ / Động từ",
  "vn": "cảm nhận, cảm giác; cảm nhận được",
  "hv": "cảm thụ",
  "em": "💭",
  "lesson": 4,
  "explain": [
   "Danh từ: điều mình cảm thấy sau khi trải qua (你有什么感受？). Động từ: cảm nhận được (感受到温暖). Âm Hán Việt “cảm thụ” (cảm thụ văn học) chỉ là một phần nghĩa."
  ],
  "usage": "对方的感受 · 有什么感受 · 感受到 + N · 谈谈感受.",
  "collo": [
   "对方的感受",
   "有什么感受",
   "感受到温暖",
   "谈谈感受"
  ],
  "colloFull": [
   {
    "zh": "对方的感受",
    "py": "Duìfāng de gǎnshòu",
    "vn": "cảm nhận của người kia"
   },
   {
    "zh": "有什么感受",
    "py": "Yǒu shénme gǎnshòu",
    "vn": "có cảm nhận gì"
   },
   {
    "zh": "感受到温暖",
    "py": "Gǎnshòu dào wēnnuǎn",
    "vn": "cảm nhận được sự ấm áp"
   },
   {
    "zh": "谈谈感受",
    "py": "Tántan gǎnshòu",
    "vn": "nói cảm nhận"
   }
  ],
  "patterns": [
   {
    "s": "Danh từ: 有 / 说说 + 感受",
    "m": "Hỏi cảm nhận: 你有什么感受？"
   },
   {
    "s": "Động từ: 感受 + 到 + N",
    "m": "Cảm nhận được …"
   }
  ],
  "ex_zh": "两个人要多关注对方的感受。",
  "ex_py": "Liǎng gè rén yào duō guānzhù duìfāng de gǎnshòu.",
  "ex_vn": "Hai người phải quan tâm nhiều hơn đến cảm nhận của đối phương.",
  "exList": [
   {
    "zh": "两个人要多关注对方的感受。",
    "py": "Liǎng gè rén yào duō guānzhù duìfāng de gǎnshòu.",
    "vn": "Hai người phải quan tâm nhiều hơn đến cảm nhận của đối phương."
   },
   {
    "zh": "来中国以后，我感受到了中国人的热情。",
    "py": "Lái Zhōngguó yǐhòu, wǒ gǎnshòu dào le Zhōngguórén de rèqíng.",
    "vn": "Đến Trung Quốc rồi, tôi cảm nhận được sự nhiệt tình của người Trung Quốc."
   }
  ],
  "hanzi": [
   {
    "c": "感",
    "p": "gǎn",
    "type": "形声字 · Chữ hình thanh",
    "st": 13,
    "ord": "咸 → 心",
    "rad": "心 (tâm – tim)",
    "mean": "cảm thấy, cảm",
    "tip": "咸 (chỉ âm) + 心 (lòng): trong lòng có cảm giác → cảm. Đã gặp trong 感兴趣 (HSK3 Bài 5).",
    "cf": "咸 xián (mặn) — không có 心",
    "w": "感冒 / 感兴趣"
   },
   {
    "c": "受",
    "p": "shòu",
    "type": "独体字 · Chữ đơn",
    "st": 8,
    "ord": "爫 trên → 又 dưới",
    "rad": "又 (hựu – lại, tay)",
    "mean": "nhận, chịu",
    "tip": "Hình tượng hai tay 爫/又 trao và nhận một vật ở giữa → hành động TRAO NHẬN, mở rộng thành CHẤP NHẬN, CHỊU ĐỰNG.",
    "cf": "爱 (ài – \"yêu\", phần trên cũng có nét tương tự)",
    "w": "接受 / 感受 / 受到"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Học ở Trung Quốc một năm, tôi cảm nhận được tiếng Trung của mình tiến bộ, thậm chí đã nghe hiểu phim Trung Quốc.",
    "answer": "在中国学习了一年，我感受到自己的中文进步了，甚至能听懂中国电影了。",
    "answerPy": "Zài Zhōngguó xuéxí le yì nián, wǒ gǎnshòu dào zìjǐ de Zhōngwén jìnbù le, shènzhì néng tīngdǒng Zhōngguó diànyǐng le.",
    "note": "Ôn 甚至 (Bài 3 · điểm 3).",
    "pair": "感受到……"
   },
   {
    "promptLang": "vi",
    "prompt": "Bất kể làm gì, đều phải quan tâm đến cảm nhận của người khác.",
    "answer": "不管做什么，都要关注别人的感受。",
    "answerPy": "Bùguǎn zuò shénme, dōu yào guānzhù biérén de gǎnshòu.",
    "note": "Ôn 不管……都…… (Bài 8 · điểm 1).",
    "pair": "不管……都……"
   }
  ]
 },
 {
  "n": 38,
  "zh": "尤其",
  "py": "yóuqí",
  "pos": "Phó từ",
  "vn": "đặc biệt là, nhất là",
  "hv": "vưu kỳ",
  "em": "⭐",
  "lesson": 4,
  "explain": [
   "Nhấn mạnh một phần nổi bật hơn cả trong những điều đã nói: “đặc biệt là, nhất là”. Thường đứng ở vế sau: 尤其是 + N, hoặc 尤其 + V / Adj."
  ],
  "usage": "……，尤其是 + N · ……，尤其 + V / Adj.",
  "collo": [
   "尤其是",
   "尤其喜欢",
   "尤其重要",
   "尤其是晚上"
  ],
  "colloFull": [
   {
    "zh": "尤其是",
    "py": "Yóuqí shì",
    "vn": "đặc biệt là"
   },
   {
    "zh": "尤其喜欢",
    "py": "Yóuqí xǐhuan",
    "vn": "đặc biệt thích"
   },
   {
    "zh": "尤其重要",
    "py": "Yóuqí zhòngyào",
    "vn": "đặc biệt quan trọng"
   },
   {
    "zh": "尤其是晚上",
    "py": "Yóuqí shì wǎnshang",
    "vn": "nhất là buổi tối"
   }
  ],
  "patterns": [
   {
    "s": "Cả nhóm……，尤其是 + một phần",
    "m": "Nhấn mạnh phần nổi bật"
   },
   {
    "s": "尤其 + V / Adj",
    "m": "尤其喜欢 / 尤其重要"
   }
  ],
  "ex_zh": "在一段感情中，两个人要多关注对方的感受，尤其是结婚后，更要共同经营好家庭。",
  "ex_py": "Zài yí duàn gǎnqíng zhōng, liǎng gè rén yào duō guānzhù duìfāng de gǎnshòu, yóuqí shì jiéhūn hòu, gèng yào gòngtóng jīngyíng hǎo jiātíng.",
  "ex_vn": "Trong một mối quan hệ tình cảm, hai người phải quan tâm nhiều hơn đến cảm nhận của nhau, nhất là sau khi kết hôn, càng phải cùng nhau vun vén gia đình.",
  "exList": [
   {
    "zh": "在一段感情中，两个人要多关注对方的感受，尤其是结婚后，更要共同经营好家庭。",
    "py": "Zài yí duàn gǎnqíng zhōng, liǎng gè rén yào duō guānzhù duìfāng de gǎnshòu, yóuqí shì jiéhūn hòu, gèng yào gòngtóng jīngyíng hǎo jiātíng.",
    "vn": "Trong một mối quan hệ tình cảm, hai người phải quan tâm nhiều hơn đến cảm nhận của nhau, nhất là sau khi kết hôn, càng phải cùng nhau vun vén gia đình."
   },
   {
    "zh": "我喜欢吃中国菜，尤其喜欢吃饺子。",
    "py": "Wǒ xǐhuan chī Zhōngguó cài, yóuqí xǐhuan chī jiǎozi.",
    "vn": "Tôi thích ăn món Trung Quốc, nhất là thích ăn sủi cảo."
   }
  ],
  "hanzi": [
   {
    "c": "尤",
    "p": "yóu",
    "type": "半包围结构 · Bán bao vây",
    "st": 4,
    "ord": "尢 bao ngoài → 丶 trong",
    "rad": "尢 (uông)",
    "mean": "đặc biệt, nổi trội",
    "tip": "Chữ mang nghĩa NỔI TRỘI, KHÁC BIỆT so với thông thường, kết hợp 其(cái đó) thành 尤其 = ĐẶC BIỆT LÀ (nhấn mạnh cái nổi bật nhất).",
    "cf": "龙 (lóng – \"rồng\", không liên quan)",
    "w": "尤其 / 尤为 / 尤其是"
   },
   {
    "c": "其",
    "p": "qí",
    "type": "独体字 · Chữ đơn",
    "st": 8,
    "ord": "nét liền",
    "rad": "八 (bát, biến thể)",
    "mean": "cái đó, của nó",
    "tip": "其 là đại từ chỉ định (cái đó, của nó), kết hợp 中(giữa, trong) thành 其中 = TRONG ĐÓ, TRONG SỐ ĐÓ.",
    "cf": "期 (qī – \"kỳ hạn\", bộ 月\")",
    "w": "其中 / 其他 / 其次"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Về mặt học tập, cô ấy rất chăm chỉ, nhất là môn khẩu ngữ.",
    "answer": "在学习方面，她很努力，尤其是口语。",
    "answerPy": "Zài xuéxí fāngmiàn, tā hěn nǔlì, yóuqí shì kǒuyǔ.",
    "note": "Ôn 在……方面 (Bài 7 · điểm 1).",
    "pair": "在……方面"
   },
   {
    "promptLang": "vi",
    "prompt": "So với các môn khác, tôi đặc biệt thích môn tiếng Trung.",
    "answer": "跟别的课相比，我尤其喜欢中文课。",
    "answerPy": "Gēn biéde kè xiāngbǐ, wǒ yóuqí xǐhuan Zhōngwén kè.",
    "note": "Ôn 跟……相比 (Bài 8 · điểm 3).",
    "pair": "跟……相比"
   }
  ]
 },
 {
  "n": 39,
  "zh": "日子",
  "py": "rìzi",
  "pos": "Danh từ",
  "vn": "ngày; cuộc sống, ngày tháng",
  "hv": "nhật tử",
  "em": "📅",
  "lesson": 4,
  "explain": [
   "(1) Ngày (cụ thể, có ý nghĩa): 结婚的日子 (ngày cưới). (2) Cuộc sống, ngày tháng: 过日子 (sống), 日子越过越好 (cuộc sống ngày càng tốt)."
  ],
  "usage": "过日子 · 日子越过越好 · 好日子 · 结婚的日子.",
  "collo": [
   "过日子",
   "好日子",
   "结婚的日子",
   "日子越过越好"
  ],
  "colloFull": [
   {
    "zh": "过日子",
    "py": "Guò rìzi",
    "vn": "sống, sinh sống"
   },
   {
    "zh": "好日子",
    "py": "Hǎo rìzi",
    "vn": "cuộc sống tốt; ngày đẹp"
   },
   {
    "zh": "结婚的日子",
    "py": "Jiéhūn de rìzi",
    "vn": "ngày cưới"
   },
   {
    "zh": "日子越过越好",
    "py": "Rìzi yuè guò yuè hǎo",
    "vn": "cuộc sống ngày càng tốt"
   }
  ],
  "patterns": [
   {
    "s": "日子 + 过得 + Adj",
    "m": "Cuộc sống thế nào: 日子过得很幸福"
   },
   {
    "s": "越 + V + 越 + Adj",
    "m": "日子越过越好 (càng sống càng tốt)"
   }
  ],
  "ex_zh": "尤其是结婚后，更要共同经营好家庭，日子才能越过越好。",
  "ex_py": "Yóuqí shì jiéhūn hòu, gèng yào gòngtóng jīngyíng hǎo jiātíng, rìzi cáinéng yuè guò yuè hǎo.",
  "ex_vn": "Nhất là sau khi kết hôn, càng phải cùng nhau vun vén gia đình, cuộc sống mới ngày càng tốt đẹp.",
  "exList": [
   {
    "zh": "尤其是结婚后，更要共同经营好家庭，日子才能越过越好。",
    "py": "Yóuqí shì jiéhūn hòu, gèng yào gòngtóng jīngyíng hǎo jiātíng, rìzi cáinéng yuè guò yuè hǎo.",
    "vn": "Nhất là sau khi kết hôn, càng phải cùng nhau vun vén gia đình, cuộc sống mới ngày càng tốt đẹp."
   },
   {
    "zh": "退休以后，爷爷奶奶每天种种花、散散步，日子过得很舒服。",
    "py": "Tuìxiū yǐhòu, yéye nǎinai měitiān zhǒngzhǒng huā, sàn sànbù, rìzi guò de hěn shūfu.",
    "vn": "Sau khi nghỉ hưu, ông bà mỗi ngày trồng hoa, đi dạo, sống rất thoải mái."
   }
  ],
  "hanzi": [
   {
    "c": "日",
    "p": "rì",
    "type": "象形字 · Chữ tượng hình",
    "st": 4,
    "ord": "sổ → ngang gập → ngang → ngang",
    "rad": "日 (nhật – mặt trời)",
    "mean": "mặt trời; ngày",
    "tip": "Hình mặt trời có chấm ở giữa → mặt trời, ngày. Ôn: 日 (HSK1 Bài 5), 生日 (HSK2 Bài 6). 工作日 = ngày đi làm.",
    "cf": "目 mù (mắt) — có 2 nét ngang ở giữa",
    "w": "工作日 / 生日 / 星期日"
   },
   {
    "c": "子",
    "p": "zi",
    "type": "象形字 · Chữ tượng hình",
    "st": 3,
    "ord": "ngang gập → sổ móc → ngang (hất)",
    "rad": "子 (tử – con)",
    "mean": "con; hậu tố danh từ",
    "tip": "Hình đứa bé quấn tã. Trong 句子、本子、箱子 là hậu tố, đọc nhẹ \"zi\".",
    "cf": "字 zì (chữ) — thêm 宀 ở trên",
    "w": "句子 / 本子 / 箱子"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những ngày sống ở nước ngoài, tôi thỉnh thoảng lại nhớ nhà.",
    "answer": "在国外的日子里，我偶尔会想家。",
    "answerPy": "Zài guówài de rìzi lǐ, wǒ ǒu'ěr huì xiǎngjiā.",
    "note": "Ôn 偶尔 (Bài 6 · điểm 3).",
    "pair": "在……的日子里"
   },
   {
    "promptLang": "vi",
    "prompt": "Nếu hai người có thể thấu hiểu lẫn nhau, cuộc sống sẽ ngày càng tốt.",
    "answer": "要是两个人能相互理解，日子就会越过越好。",
    "answerPy": "Yàoshi liǎng gè rén néng xiānghù lǐjiě, rìzi jiù huì yuè guò yuè hǎo.",
    "note": "Ôn 要是……就…… (Bài 1 · điểm 2).",
    "pair": "要是……就……"
   }
  ]
 },
 {
  "n": 40,
  "zh": "从来",
  "py": "cónglái",
  "pos": "Phó từ",
  "vn": "từ trước đến nay (luôn / chưa từng)",
  "hv": "tòng lai",
  "em": "🔒",
  "lesson": 4,
  "explain": [
   "Từ quá khứ đến hiện tại luôn như vậy. Hay dùng trong câu phủ định: 从来不 + V (thói quen, nguyên tắc), 从来没(有) + V + 过 (chưa từng). Câu khẳng định thường có 都: 从来都是……"
  ],
  "usage": "从来不 + V · 从来没(有) + V + 过 · 从来都 + 是…….",
  "collo": [
   "从来不",
   "从来没……过",
   "从来都是",
   "从来没见过"
  ],
  "colloFull": [
   {
    "zh": "从来不",
    "py": "Cónglái bù",
    "vn": "trước giờ không bao giờ"
   },
   {
    "zh": "从来没……过",
    "py": "Cónglái méi…… guò",
    "vn": "chưa từng"
   },
   {
    "zh": "从来都是",
    "py": "Cónglái dōu shì",
    "vn": "từ trước đến nay luôn là"
   },
   {
    "zh": "从来没见过",
    "py": "Cónglái méi jiàn guò",
    "vn": "chưa từng thấy"
   }
  ],
  "patterns": [
   {
    "s": "从来 + 不 + V",
    "m": "Thói quen / nguyên tắc: 从来不喝酒"
   },
   {
    "s": "从来 + 没(有) + V + 过",
    "m": "Kinh nghiệm: chưa từng"
   }
  ],
  "ex_zh": "爱，从来都是相互尊重、理解与支持，不是吗？",
  "ex_py": "Ài, cónglái dōu shì xiānghù zūnzhòng, lǐjiě yǔ zhīchí, bú shì ma?",
  "ex_vn": "Tình yêu, từ trước đến nay luôn là tôn trọng, thấu hiểu và ủng hộ lẫn nhau, không phải sao?",
  "exList": [
   {
    "zh": "爱，从来都是相互尊重、理解与支持，不是吗？",
    "py": "Ài, cónglái dōu shì xiānghù zūnzhòng, lǐjiě yǔ zhīchí, bú shì ma?",
    "vn": "Tình yêu, từ trước đến nay luôn là tôn trọng, thấu hiểu và ủng hộ lẫn nhau, không phải sao?"
   },
   {
    "zh": "他从来不迟到，今天怎么还没来？",
    "py": "Tā cónglái bù chídào, jīntiān zěnme hái méi lái?",
    "vn": "Anh ấy trước giờ chưa bao giờ đến muộn, sao hôm nay vẫn chưa đến?"
   }
  ],
  "hanzi": [
   {
    "c": "从",
    "p": "cóng",
    "type": "左右结构 · Trái-phải (giản thể)",
    "st": 4,
    "ord": "人 trái → 人 phải",
    "rad": "人 (nhân – người)",
    "mean": "từ, theo",
    "tip": "Hai chữ 人 nối tiếp nhau → người này ĐI THEO người kia, mở rộng thành TỪ (một mốc thời gian/nơi chốn) đến nay.",
    "cf": "丛 (cóng – \"bụi cây\", hình gần giống nhưng bộ khác\")",
    "w": "从来 / 从……到…… / 自从"
   },
   {
    "c": "来",
    "p": "lái",
    "type": "独体字 · Tượng hình",
    "st": 7,
    "ord": "一→丨→㇏→丿→丶→一",
    "rad": "木 (mộc, biến thể)",
    "mean": "đến, tới",
    "tip": "Hình bông lúa mạch từ xa mang ĐẾN → ĐẾN, TỚI.",
    "cf": "米 (mǐ – \"gạo\")",
    "w": "过来 / 来公司 / 回来"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bất kể bận đến đâu, anh ấy chưa bao giờ quên sinh nhật vợ.",
    "answer": "不管多忙，他从来没忘过妻子的生日。",
    "answerPy": "Bùguǎn duō máng, tā cónglái méi wàng guò qīzi de shēngrì.",
    "note": "Ôn 不管 (Bài 8 · điểm 1).",
    "pair": "从来没 + V + 过"
   },
   {
    "promptLang": "vi",
    "prompt": "Anh ấy trước nay không ăn cay, việc này có gì mà lạ.",
    "answer": "他从来不吃辣的，这有什么好奇怪的？",
    "answerPy": "Tā cónglái bù chī là de, zhè yǒu shénme hǎo qíguài de?",
    "note": "Ôn (没)有什么(好)×的 (Bài 6 · điểm 2).",
    "pair": "从来不 + V"
   }
  ]
 }
];
var wuData = [
 {
  "img": "/images/hsk4v3/bai-9/wu-A.webp",
  "label": "浪漫",
  "py": "làngmàn",
  "letter": "A"
 },
 {
  "img": "/images/hsk4v3/bai-9/wu-B.webp",
  "label": "人生",
  "py": "rénshēng",
  "letter": "B"
 },
 {
  "img": "/images/hsk4v3/bai-9/wu-C.webp",
  "label": "巧克力",
  "py": "qiǎokèlì",
  "letter": "C"
 },
 {
  "img": "/images/hsk4v3/bai-9/wu-D.webp",
  "label": "支持",
  "py": "zhīchí",
  "letter": "D"
 },
 {
  "img": "/images/hsk4v3/bai-9/wu-E.webp",
  "label": "耐心",
  "py": "nàixīn",
  "letter": "E"
 },
 {
  "img": "/images/hsk4v3/bai-9/wu-F.webp",
  "label": "祝",
  "py": "zhù",
  "letter": "F"
 }
];
var dialogData = [
 {
  "scene": "在餐馆里 · Trong nhà hàng (Lý Văn tổ chức sinh nhật cho Bạch Gia Nguyệt)",
  "anh": "/images/hsk4v3/bai-9/kv-1.webp",
  "nguoi": [
   {
    "ten": "李文",
    "anh": "/images/nhan-vat/liwen.svg"
   },
   {
    "ten": "白家月",
    "anh": "/images/nhan-vat/bai.svg"
   }
  ],
  "preQuiz": [
   {
    "q": "白家月过生日时，李文送了什么生日礼物？",
    "opts": [
     "水果",
     "生日蛋糕",
     "花和巧克力",
     "什么都没送"
    ],
    "ans": 2
   },
   {
    "q": "白家月认为李文是个什么样的人？",
    "opts": [
     "非常负责",
     "没有耐心",
     "喜欢运动",
     "特别幽默"
    ],
    "ans": 3
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "家月，给你的，祝你生日快乐！",
    "py": "Jiāyuè, gěi nǐ de, zhù nǐ shēngrì kuàilè!",
    "vn": "Gia Nguyệt, tặng em này, chúc em sinh nhật vui vẻ!"
   },
   {
    "sp": 1,
    "zh": "啊，好漂亮的花！还有巧克力！你怎么知道我喜欢这个巧克力？",
    "py": "A, hǎo piàoliang de huā! Hái yǒu qiǎokèlì! Nǐ zěnme zhīdao wǒ xǐhuan zhège qiǎokèlì?",
    "vn": "A, hoa đẹp quá! Còn có cả sô-cô-la nữa! Sao anh biết em thích loại sô-cô-la này?"
   },
   {
    "sp": 0,
    "zh": "上次咱们去超市，看你拿起来看了看又放下了，我就记住了。",
    "py": "Shàng cì zánmen qù chāoshì, kàn nǐ náqǐ lái kàn le kàn yòu fàngxià le, wǒ jiù jìzhù le.",
    "vn": "Lần trước chúng mình đi siêu thị, anh thấy em cầm lên xem xem rồi lại đặt xuống, thế là anh nhớ luôn."
   },
   {
    "sp": 1,
    "zh": "好感动！我不说你也懂我在想什么，你真是细心又浪漫。其实刚认识不久，你的幽默与耐心就很吸引我，不过我当时也只把你当普通朋友。如果你没有一直找我聊天儿，我们可能就错过了。",
    "py": "Hǎo gǎndòng! Wǒ bù shuō nǐ yě dǒng wǒ zài xiǎng shénme, nǐ zhēnshì xìxīn yòu làngmàn. Qíshí gāng rènshi bùjiǔ, nǐ de yōumò yǔ nàixīn jiù hěn xīyǐn wǒ, búguò wǒ dāngshí yě zhǐ bǎ nǐ dāng pǔtōng péngyou. Rúguǒ nǐ méiyǒu yìzhí zhǎo wǒ liáotiānr, wǒmen kěnéng jiù cuòguò le.",
    "vn": "Cảm động quá! Em không nói anh cũng hiểu em đang nghĩ gì, anh đúng là vừa chu đáo vừa lãng mạn. Thật ra mới quen không lâu, sự hài hước và kiên nhẫn của anh đã rất thu hút em, có điều lúc đó em cũng chỉ coi anh là bạn bình thường. Nếu anh không luôn tìm em trò chuyện, có lẽ chúng mình đã lỡ nhau rồi."
   },
   {
    "sp": 0,
    "zh": "我终于遇见了对的人，哪能错过呢？",
    "py": "Wǒ zhōngyú yùjiàn le duì de rén, nǎ néng cuòguò ne?",
    "vn": "Cuối cùng anh đã gặp được đúng người, sao có thể bỏ lỡ được chứ?"
   },
   {
    "sp": 1,
    "zh": "遇见你，我也觉得很幸运。",
    "py": "Yùjiàn nǐ, wǒ yě juéde hěn xìngyùn.",
    "vn": "Gặp được anh, em cũng thấy mình rất may mắn."
   }
  ]
 },
 {
  "scene": "在家里 · Ở nhà (Vương Nhất Tuyết và Lưu Minh nói chuyện về cuộc hôn nhân của Vương Nhất Phi và Dương Đồng Lạc)",
  "anh": "/images/hsk4v3/bai-9/kv-2.webp",
  "nguoi": [
   {
    "ten": "王一雪",
    "anh": "/images/nhan-vat/yixue.svg"
   },
   {
    "ten": "刘明",
    "anh": "/images/nhan-vat/liuming.svg"
   }
  ],
  "preQuiz": [
   {
    "q": "王一飞和杨同乐结婚后怎么样？",
    "opts": [
     "比较高兴",
     "不太适应",
     "非常幸福",
     "不太开心"
    ],
    "ans": 2
   },
   {
    "q": "刘明对王一飞和杨同乐有什么希望？",
    "opts": [
     "互相学习",
     "相互理解与支持",
     "有更多共同爱好",
     "把爱情放在第一位"
    ],
    "ans": 1
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "看到一飞和同乐结婚后这么幸福，我这个介绍人也特别开心。",
    "py": "Kàndào Yīfēi hé Tónglè jiéhūn hòu zhème xìngfú, wǒ zhège jièshào rén yě tèbié kāixīn.",
    "vn": "Thấy Nhất Phi và Đồng Lạc cưới nhau xong hạnh phúc như vậy, người làm mai như em cũng đặc biệt vui."
   },
   {
    "sp": 1,
    "zh": "是啊，同乐是你的好朋友，一飞是你妹妹，你都很了解。",
    "py": "Shì a, Tónglè shì nǐ de hǎo péngyou, Yīfēi shì nǐ mèimei, nǐ dōu hěn liǎojiě.",
    "vn": "Đúng thế, Đồng Lạc là bạn tốt của em, Nhất Phi là em gái em, cả hai em đều rất hiểu."
   },
   {
    "sp": 0,
    "zh": "嗯，他们尽管性格不同，但是有很多共同爱好。特别是同乐人好，性格也好，很有责任感。",
    "py": "Ǹg, tāmen jǐnguǎn xìnggé bùtóng, dànshì yǒu hěn duō gòngtóng àihào. Tèbié shì Tónglè rén hǎo, xìnggé yě hǎo, hěn yǒu zérèngǎn.",
    "vn": "Vâng, họ tuy tính cách khác nhau nhưng có rất nhiều sở thích chung. Đặc biệt là Đồng Lạc người tốt, tính cách cũng tốt, rất có tinh thần trách nhiệm."
   },
   {
    "sp": 1,
    "zh": "是的，一飞也算在对的时间遇到了对的人。后边的路还很长，希望他们能一直相互理解、相互支持。",
    "py": "Shì de, Yīfēi yě suàn zài duì de shíjiān yùdào le duì de rén. Hòubian de lù hái hěn cháng, xīwàng tāmen néng yìzhí xiānghù lǐjiě, xiānghù zhīchí.",
    "vn": "Đúng vậy, Nhất Phi cũng coi như gặp đúng người vào đúng thời điểm. Con đường phía trước còn rất dài, mong họ có thể luôn thấu hiểu nhau, ủng hộ nhau."
   },
   {
    "sp": 0,
    "zh": "我了解同乐，更了解一飞，相信他们会一直走下去的。",
    "py": "Wǒ liǎojiě Tónglè, gèng liǎojiě Yīfēi, xiāngxìn tāmen huì yìzhí zǒu xiàqu de.",
    "vn": "Em hiểu Đồng Lạc, càng hiểu Nhất Phi hơn, em tin họ sẽ luôn cùng nhau đi tiếp."
   },
   {
    "sp": 1,
    "zh": "祝他们越来越幸福。",
    "py": "Zhù tāmen yuèláiyuè xìngfú.",
    "vn": "Chúc họ ngày càng hạnh phúc."
   }
  ]
 },
 {
  "scene": "杨同乐的双份幸运 · May mắn nhân đôi của Dương Đồng Lạc",
  "anh": "/images/hsk4v3/bai-9/kv-3.webp",
  "nguoi": [
   {
    "ten": "小语",
    "anh": "/images/nhan-vat/xiaoyu.svg"
   }
  ],
  "preQuiz": [
   {
    "q": "杨同乐是什么时候认识王一雪的？",
    "opts": [
     "打篮球时",
     "看电影时",
     "来公司后",
     "来公司前"
    ],
    "ans": 2
   },
   {
    "q": "王一雪和杨同乐是怎么熟悉起来的？",
    "opts": [
     "一起开会",
     "一起出差",
     "一起做项目",
     "一起吃午饭"
    ],
    "ans": 1
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "王一雪比杨同乐更早进入公司。",
    "py": "Wáng Yīxuě bǐ Yáng Tónglè gèng zǎo jìnrù gōngsī.",
    "vn": "Vương Nhất Tuyết vào công ty sớm hơn Dương Đồng Lạc."
   },
   {
    "sp": 0,
    "zh": "杨同乐刚来不久，王一雪对他印象就非常好：人很实在，性格阳光，工作负责，表现积极……",
    "py": "Yáng Tónglè gāng lái bùjiǔ, Wáng Yīxuě duì tā yìnxiàng jiù fēicháng hǎo: rén hěn shízài, xìnggé yángguāng, gōngzuò fùzé, biǎoxiàn jījí……",
    "vn": "Dương Đồng Lạc mới đến không lâu, Vương Nhất Tuyết đã có ấn tượng rất tốt về anh ấy: con người thật thà, tính cách vui tươi, làm việc có trách nhiệm, biểu hiện tích cực…"
   },
   {
    "sp": 0,
    "zh": "后来他们一起出了次差，此次出差，让两人熟悉了起来，从此成了好朋友。",
    "py": "Hòulái tāmen yìqǐ chū le cì chà, cǐ cì chūchāi, ràng liǎng rén shúxi le qǐlai, cóngcǐ chéng le hǎo péngyou.",
    "vn": "Sau đó họ cùng đi công tác một chuyến, chuyến công tác này khiến hai người trở nên thân quen, từ đó thành bạn tốt."
   },
   {
    "sp": 0,
    "zh": "一次聊天儿时，王一雪了解到杨同乐还没女朋友，正好自己的妹妹王一飞也没有男朋友，于是王一雪就把王一飞介绍给了他。",
    "py": "Yí cì liáotiān érshí, Wáng Yīxuě liǎojiě dào Yáng Tónglè hái méi nǚpéngyou, zhènghǎo zìjǐ de mèimei Wáng Yīfēi yě méiyǒu nánpéngyou, yúshì Wáng Yīxuě jiù bǎ Wáng Yīfēi jièshào gěi le tā.",
    "vn": "Một lần trò chuyện, Vương Nhất Tuyết biết được Dương Đồng Lạc chưa có bạn gái, vừa hay em gái mình là Vương Nhất Phi cũng chưa có bạn trai, thế là Vương Nhất Tuyết giới thiệu Vương Nhất Phi cho anh ấy."
   },
   {
    "sp": 0,
    "zh": "杨同乐和王一飞认识后，很聊得来，两人之间慢慢产生了爱情，最后成了夫妻。",
    "py": "Yáng Tónglè hé Wáng Yīfēi rènshi hòu, hěn liáo délái, liǎng rén zhījiān mànmàn chǎnshēng le àiqíng, zuìhòu chéng le fūqī.",
    "vn": "Dương Đồng Lạc và Vương Nhất Phi quen nhau rồi rất hợp chuyện, giữa hai người dần dần nảy sinh tình yêu, cuối cùng thành vợ chồng."
   },
   {
    "sp": 0,
    "zh": "杨同乐说自己很幸运，和王一雪这份同事间的友情，给他带来了美好的爱情。",
    "py": "Yáng Tónglè shuō zìjǐ hěn xìngyùn, hé Wáng Yīxuě zhè fèn tóngshì jiān de yǒuqíng, gěi tā dàilái le měihǎo de àiqíng.",
    "vn": "Dương Đồng Lạc nói mình rất may mắn: tình bạn đồng nghiệp với Vương Nhất Tuyết đã mang đến cho anh một tình yêu đẹp."
   }
  ],
  "doan": true
 },
 {
  "scene": "爱更需要经营 · Tình yêu càng cần được vun đắp",
  "anh": "/images/hsk4v3/bai-9/kv-4.webp",
  "nguoi": [
   {
    "ten": "小语",
    "anh": "/images/nhan-vat/xiaoyu.svg"
   }
  ],
  "preQuiz": [
   {
    "q": "李文是在哪儿遇见白家月的？",
    "opts": [
     "饭馆里",
     "超市里",
     "校园里",
     "书店外"
    ],
    "ans": 2
   },
   {
    "q": "“遇见你，刚刚好”是什么意思？",
    "opts": [
     "刚刚才认识你",
     "遇到你时天气刚刚好",
     "在合适的地点遇见你",
     "在合适的时间遇到合适的人"
    ],
    "ans": 3
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "李文在校园里遇见白家月，从此，他们的人生变得更加精彩；王一飞和杨同乐通过王一雪介绍认识后，感情越来越深，最后两人幸福地走到了一起。",
    "py": "Lǐ Wén zài xiàoyuán lǐ yùjiàn Bái Jiāyuè, cóngcǐ, tāmen de rénshēng biànde gèngjiā jīngcǎi; Wáng Yīfēi hé Yáng Tónglè tōngguò Wáng Yīxuě jièshào rènshi hòu, gǎnqíng yuèláiyuè shēn, zuìhòu liǎng rén xìngfú de zǒudào le yìqǐ.",
    "vn": "Lý Văn gặp Bạch Gia Nguyệt trong khuôn viên trường, từ đó cuộc đời họ trở nên rực rỡ hơn; Vương Nhất Phi và Dương Đồng Lạc quen nhau qua sự giới thiệu của Vương Nhất Tuyết, tình cảm ngày càng sâu đậm, cuối cùng hai người hạnh phúc về chung một nhà."
   },
   {
    "sp": 0,
    "zh": "在我看来，遇见爱情的方式并不重要，重要的是在合适的时间遇到了合适的人。",
    "py": "Zài wǒ kànlái, yùjiàn àiqíng de fāngshì bìng bú zhòngyào, zhòngyào de shì zài héshì de shíjiān yùdào le héshì de rén.",
    "vn": "Theo tôi, gặp được tình yêu bằng cách nào không quan trọng, quan trọng là gặp đúng người vào đúng thời điểm."
   },
   {
    "sp": 0,
    "zh": "遇见你，刚刚好。",
    "py": "Yùjiàn nǐ, gānggāng hǎo.",
    "vn": "Gặp được bạn, thật vừa đúng lúc."
   },
   {
    "sp": 0,
    "zh": "不过美好的遇见只是爱的开始，爱更需要经营。",
    "py": "Búguò měihǎo de yùjiàn zhǐshì ài de kāishǐ, ài gèng xūyào jīngyíng.",
    "vn": "Có điều cuộc gặp gỡ đẹp đẽ chỉ là khởi đầu của tình yêu, tình yêu càng cần được vun đắp."
   },
   {
    "sp": 0,
    "zh": "在一段感情中，两个人要多关注对方的感受，尤其是结婚后，更要共同经营好家庭，日子才能越过越好。",
    "py": "Zài yí duàn gǎnqíng zhōng, liǎng gè rén yào duō guānzhù duìfāng de gǎnshòu, yóuqí shì jiéhūn hòu, gèng yào gòngtóng jīngyíng hǎo jiātíng, rìzi cáinéng yuè guò yuè hǎo.",
    "vn": "Trong một mối quan hệ tình cảm, hai người phải quan tâm nhiều hơn đến cảm nhận của đối phương, nhất là sau khi kết hôn, càng phải cùng nhau vun vén gia đình, cuộc sống mới ngày càng tốt đẹp."
   },
   {
    "sp": 0,
    "zh": "爱，从来都是相互尊重、理解与支持，不是吗？",
    "py": "Ài, cónglái dōu shì xiānghù zūnzhòng, lǐjiě yǔ zhīchí, bú shì ma?",
    "vn": "Tình yêu, từ trước đến nay luôn là tôn trọng, thấu hiểu và ủng hộ lẫn nhau, không phải sao?"
   }
  ],
  "doan": true
 }
];
var listenData = [
 {
  "audio": "今天是我和丈夫结婚十年的日子，他送了我一块很漂亮的手表。",
  "questions": [
   {
    "q": "Hôm nay là ngày gì?",
    "opts": [
     "Sinh nhật người chồng",
     "Kỷ niệm mười năm ngày cưới",
     "Sinh nhật người nói"
    ],
    "ans": 1,
    "exp": "结婚十年的日子 = ngày tròn mười năm kết hôn; 日子 = ngày (có ý nghĩa)."
   },
   {
    "q": "Người chồng tặng gì?",
    "opts": [
     "Sô-cô-la",
     "Hoa",
     "Một chiếc đồng hồ"
    ],
    "ans": 2,
    "exp": "送了我一块很漂亮的手表 = tặng tôi một chiếc đồng hồ rất đẹp; 块 là lượng từ của đồng hồ."
   }
  ]
 },
 {
  "audio": "尽管外面下着大雨，可是来看比赛的人还是很多。",
  "questions": [
   {
    "q": "Người đến xem trận đấu thế nào?",
    "opts": [
     "Vẫn rất đông",
     "Ít vì trời mưa",
     "Trận đấu bị hoãn"
    ],
    "ans": 0,
    "exp": "尽管……，可是……还是很多 = mặc dù mưa to nhưng người đến xem vẫn rất đông."
   }
  ]
 },
 {
  "audio": "我爷爷从来不喝咖啡，他说喝了以后晚上睡不着。",
  "questions": [
   {
    "q": "Ông có uống cà phê không?",
    "opts": [
     "Thỉnh thoảng uống",
     "Chưa bao giờ uống",
     "Ngày nào cũng uống"
    ],
    "ans": 1,
    "exp": "从来不喝 = từ trước đến nay không uống."
   },
   {
    "q": "Vì sao?",
    "opts": [
     "Không thích vị cà phê",
     "Bác sĩ không cho",
     "Uống vào thì tối không ngủ được"
    ],
    "ans": 2,
    "exp": "喝了以后晚上睡不着 = uống rồi tối không ngủ được."
   }
  ]
 },
 {
  "audio": "我在这个城市住了二十年，不用手机也能找到每个地方。",
  "questions": [
   {
    "q": "Vì sao người nói không cần điện thoại chỉ đường?",
    "opts": [
     "Đã sống ở đây hai mươi năm",
     "Có người dẫn đường",
     "Thành phố rất nhỏ"
    ],
    "ans": 0,
    "exp": "住了二十年 → 不用手机也能找到 = không cần điện thoại cũng tìm được (不……也……)."
   }
  ]
 },
 {
  "audio": "我们经理对新来的小李印象很好，说他做事积极，也很负责。",
  "questions": [
   {
    "q": "Giám đốc nhận xét Tiểu Lý thế nào?",
    "opts": [
     "Hài hước, lãng mạn",
     "Tích cực và có trách nhiệm",
     "Kiên nhẫn nhưng hơi chậm"
    ],
    "ans": 1,
    "exp": "做事积极，也很负责 = làm việc tích cực, cũng rất có trách nhiệm; 印象很好 = ấn tượng tốt."
   }
  ]
 },
 {
  "audio": "我们是在一次旅游中认识的，从此就成为了好朋友，到现在已经十年了。",
  "questions": [
   {
    "q": "Họ quen nhau ở đâu?",
    "opts": [
     "Ở trường",
     "Trong một chuyến du lịch",
     "Ở công ty"
    ],
    "ans": 1,
    "exp": "在一次旅游中认识的 = quen nhau trong một chuyến du lịch; 是……的 nhấn mạnh nơi chốn."
   },
   {
    "q": "Họ là bạn bao lâu rồi?",
    "opts": [
     "Mười năm",
     "Một năm",
     "Năm năm"
    ],
    "ans": 0,
    "exp": "从此……到现在已经十年了 = từ đó đến nay đã mười năm."
   }
  ]
 },
 {
  "audio": "此次活动吸引了三百多位留学生参加，大家都觉得十分精彩。",
  "questions": [
   {
    "q": "Có bao nhiêu du học sinh tham gia?",
    "opts": [
     "Ba mươi",
     "Hơn một trăm",
     "Hơn ba trăm"
    ],
    "ans": 2,
    "exp": "三百多位留学生 = hơn ba trăm du học sinh; 此次活动 = hoạt động lần này."
   },
   {
    "q": "Mọi người thấy hoạt động thế nào?",
    "opts": [
     "Rất đặc sắc",
     "Hơi nhàm chán",
     "Quá đông"
    ],
    "ans": 0,
    "exp": "十分精彩 = vô cùng đặc sắc, hấp dẫn."
   }
  ]
 }
];
var matchData = [
 {
  "left": "吸引",
  "right": "游客"
 },
 {
  "left": "错过",
  "right": "机会"
 },
 {
  "left": "产生",
  "right": "兴趣"
 },
 {
  "left": "经营",
  "right": "家庭"
 },
 {
  "left": "祝你",
  "right": "生日快乐"
 },
 {
  "left": "相互",
  "right": "理解"
 },
 {
  "left": "印象",
  "right": "很深"
 },
 {
  "left": "性格",
  "right": "很阳光"
 }
];
var fillData = [
 {
  "pre": "这些汉字我已经很熟悉了，不看书",
  "blank": "也",
  "post": "能写出来。",
  "hint": "(cũng)",
  "ans": "也",
  "exp": "不……也…… = dù không … vẫn …: không nhìn sách vẫn viết được."
 },
 {
  "pre": "",
  "blank": "尽管",
  "post": "我们住得很远，但是每个月都会打几次电话。",
  "hint": "(mặc dù)",
  "ans": "尽管",
  "exp": "尽管……，但是…… = mặc dù …, nhưng …: ở xa nhưng tháng nào cũng gọi điện vài lần."
 },
 {
  "pre": "",
  "blank": "此",
  "post": "次比赛一共有二十个国家的学生参加。",
  "hint": "(này)",
  "ans": "此",
  "exp": "此次 = 这次 (văn viết, trang trọng): 此 + lượng từ + danh từ."
 },
 {
  "pre": "他做事很认真，上班",
  "blank": "从来",
  "post": "没迟到过。",
  "hint": "(từ trước đến nay)",
  "ans": "从来",
  "exp": "从来 + 没 + V + 过 = chưa từng …: 从来没迟到过 = chưa bao giờ đi muộn."
 },
 {
  "pre": "那年他去中国旅游，",
  "blank": "从此",
  "post": "喜欢上了中国文化。",
  "hint": "(từ đó)",
  "ans": "从此",
  "exp": "从此 = từ đó trở đi, sau một sự kiện (chuyến du lịch năm ấy)."
 },
 {
  "pre": "我妈妈很有",
  "blank": "耐心",
  "post": "，每次都慢慢地教我做菜。",
  "hint": "(kiên nhẫn)",
  "ans": "耐心",
  "exp": "很有耐心 = rất kiên nhẫn; 耐心 ở đây là danh từ sau 有."
 },
 {
  "pre": "我们的中文老师很",
  "blank": "幽默",
  "post": "，上课的时候大家常常笑。",
  "hint": "(hài hước)",
  "ans": "幽默",
  "exp": "幽默 = hài hước, dí dỏm → cả lớp hay cười."
 },
 {
  "pre": "看到孩子给自己做的巧克力蛋糕，妈妈",
  "blank": "感动",
  "post": "得说不出话来。",
  "hint": "(cảm động)",
  "ans": "感动",
  "exp": "感动得 + kết quả = cảm động đến mức …: 说不出话来 = không nói nên lời."
 },
 {
  "pre": "快点儿走吧，",
  "blank": "错过",
  "post": "了这班车，就要再等一个小时。",
  "hint": "(lỡ)",
  "ans": "错过",
  "exp": "错过 + 车 / 机会 / 时间 = lỡ mất …; vế sau là hậu quả."
 },
 {
  "pre": "不管你做什么决定，爸爸妈妈都会",
  "blank": "支持",
  "post": "你。",
  "hint": "(ủng hộ)",
  "ans": "支持",
  "exp": "支持 + người = ủng hộ ai; ôn 不管……都…… (bài 8)."
 },
 {
  "pre": "他什么运动都喜欢，",
  "blank": "尤其",
  "post": "喜欢游泳。",
  "hint": "(nhất là)",
  "ans": "尤其",
  "exp": "尤其 = đặc biệt là, nhất là — nêu cái nổi bật nhất trong nhóm (运动 → 游泳)."
 },
 {
  "pre": "我对这座城市的",
  "blank": "印象",
  "post": "非常好，人很热情，东西也好吃。",
  "hint": "(ấn tượng)",
  "ans": "印象",
  "exp": "对……的印象 = ấn tượng về …; ôn 座 (lượng từ thành phố, bài 1)."
 },
 {
  "pre": "买票的人那么多，我最后拿到了一张，真",
  "blank": "幸运",
  "post": "！",
  "hint": "(may mắn)",
  "ans": "幸运",
  "exp": "幸运 = may mắn (gặp chuyện tốt bất ngờ); khác 幸福 = hạnh phúc."
 }
];
var sortData = [
 {
  "words": [
   "尽管",
   "已经",
   "很晚",
   "了",
   "，",
   "他",
   "还是",
   "在",
   "办公室",
   "工作",
   "。"
  ],
  "ans": "尽管已经很晚了，他还是在办公室工作。",
  "audio": "尽管已经很晚了，他还是在办公室工作。"
 },
 {
  "words": [
   "我",
   "从来",
   "没",
   "见过",
   "这么",
   "浪漫",
   "的",
   "人",
   "。"
  ],
  "ans": "我从来没见过这么浪漫的人。",
  "audio": "我从来没见过这么浪漫的人。"
 },
 {
  "words": [
   "此次",
   "会议",
   "的",
   "时间",
   "改到",
   "了",
   "下周一",
   "。"
  ],
  "ans": "此次会议的时间改到了下周一。",
  "audio": "此次会议的时间改到了下周一。"
 },
 {
  "words": [
   "他们",
   "两个人",
   "之间",
   "慢慢",
   "产生",
   "了",
   "感情",
   "。"
  ],
  "ans": "他们两个人之间慢慢产生了感情。",
  "audio": "他们两个人之间慢慢产生了感情。"
 },
 {
  "words": [
   "祝",
   "你",
   "在",
   "新的",
   "一年",
   "里",
   "身体",
   "健康",
   "！"
  ],
  "ans": "祝你在新的一年里身体健康！",
  "audio": "祝你在新的一年里身体健康！"
 },
 {
  "words": [
   "这",
   "是",
   "我",
   "人生",
   "中",
   "最",
   "精彩",
   "的",
   "一天",
   "。"
  ],
  "ans": "这是我人生中最精彩的一天。",
  "audio": "这是我人生中最精彩的一天。"
 },
 {
  "words": [
   "这么",
   "简单",
   "的",
   "问题",
   "，",
   "不",
   "用",
   "想",
   "也",
   "知道",
   "。"
  ],
  "ans": "这么简单的问题，不用想也知道。",
  "audio": "这么简单的问题，不用想也知道。"
 },
 {
  "words": [
   "父母",
   "对",
   "孩子",
   "有",
   "很大",
   "的",
   "责任",
   "。"
  ],
  "ans": "父母对孩子有很大的责任。",
  "audio": "父母对孩子有很大的责任。"
 }
];
var mcData = [
 {
  "q": "Bạn muốn nói: “Dù trời rất lạnh nhưng anh ấy vẫn đi bơi.”",
  "opts": [
   "尽管天气很冷，但是他还是去游泳了。",
   "尽管天气很冷，所以他还是去游泳了。",
   "尽管天气很冷，他但是还是去游泳了。",
   "尽管天气很冷，但是还是他去游泳了。"
  ],
  "ans": 0,
  "exp": "尽管 đi với 但是 / 可是 (không dùng 所以); 但是 đứng đầu vế sau, 还是 đứng sau chủ ngữ 他."
 },
 {
  "q": "Câu nào SAI?",
  "opts": [
   "我昨天从来没吃早饭。",
   "我从来没去过那个地方。",
   "他从来不喝酒。",
   "她对孩子从来都很耐心。"
  ],
  "ans": 0,
  "exp": "从来 = từ trước đến nay, không dùng với một thời điểm cụ thể như 昨天: 我昨天没吃早饭."
 },
 {
  "q": "A: “我们要不要告诉他明天开会？” B: “不用，他每个星期一都开会，不告诉他＿＿会来。”",
  "opts": [
   "也",
   "才",
   "就",
   "再"
  ],
  "ans": 0,
  "exp": "不……也…… = dù không … thì vẫn …: không báo anh ấy vẫn đến."
 },
 {
  "q": "“大学的时候他参加了一次中文比赛，＿＿爱上了中文。”",
  "opts": [
   "从此",
   "从来",
   "当时",
   "尤其"
  ],
  "ans": 0,
  "exp": "从此 = từ đó trở đi (sau một sự kiện); 从来 = từ trước đến nay, thường đi với 不 / 没."
 },
 {
  "q": "Bạn muốn nói (văn viết): “Chuyến đi Thượng Hải lần này, tôi quen được rất nhiều khách hàng.”",
  "opts": [
   "此次去上海，我认识了很多客户。",
   "此去上海，我认识了很多客户。",
   "次此去上海，我认识了很多客户。",
   "此次去上海，我认识很多了客户。"
  ],
  "ans": 0,
  "exp": "此 + lượng từ: 此次 = 这次; không nói 次此; 了 đứng ngay sau động từ 认识. Ôn 客户 (bài 7)."
 },
 {
  "q": "“他们结婚二十年了，日子一直过得很＿＿。”",
  "opts": [
   "幸福",
   "幸运",
   "积极",
   "耐心"
  ],
  "ans": 0,
  "exp": "幸福 = hạnh phúc (cuộc sống, gia đình); 幸运 = may mắn (gặp chuyện tốt bất ngờ)."
 },
 {
  "q": "A: “你觉得新来的同事怎么样？” — B đáp:",
  "opts": [
   "他很阳光，工作也很积极。",
   "他很阳光，工作也是很积极。",
   "他是很阳光，工作也很积极。",
   "他很阳光，也工作很积极。"
  ],
  "ans": 0,
  "exp": "Tính từ làm vị ngữ không cần 是 (他很阳光); 也 đứng sau chủ ngữ 工作, trước vị ngữ."
 },
 {
  "q": "“他刚来公司，对这里的情况还不太＿＿。”",
  "opts": [
   "了解",
   "理解",
   "感受",
   "支持"
  ],
  "ans": 0,
  "exp": "了解 = nắm được thông tin, tình hình; 理解 = thấu hiểu suy nghĩ, cảm xúc của ai."
 },
 {
  "q": "Câu nào SAI?",
  "opts": [
   "我对这本书的印象很大。",
   "他们两个人的友情很深。",
   "这条河的水很深。",
   "这次比赛给我的感受很深。"
  ],
  "ans": 0,
  "exp": "印象 đi với 深 / 好: 印象很深; không nói 印象很大 như “ấn tượng lớn”."
 },
 {
  "q": "“小李在公司里＿＿管理客户的信息。”",
  "opts": [
   "负责",
   "责任",
   "支持",
   "经营"
  ],
  "ans": 0,
  "exp": "负责 + việc = phụ trách việc gì (động từ); 责任 là danh từ “trách nhiệm”."
 },
 {
  "q": "A: “这个菜你怎么不吃了？” B: “＿＿吃不下了，我已经很饱了。”",
  "opts": [
   "实在",
   "从来",
   "共同",
   "相互"
  ],
  "ans": 0,
  "exp": "实在 + phủ định / tính từ = thật sự (không thể …): 实在吃不下了."
 },
 {
  "q": "“我和我丈夫有很多＿＿的爱好，周末常常一起去爬山。”",
  "opts": [
   "共同",
   "相互",
   "对方",
   "当时"
  ],
  "ans": 0,
  "exp": "共同 + 的 + danh từ = chung: 共同的爱好; 相互 là phó từ, đứng trước động từ (相互帮助)."
 }
];
var speakingData = {
 "intro": "Nhấn nút loa nghe câu hỏi (câu hỏi phần Khởi động, câu hỏi đọc hiểu của 4 bài khoá, kể lại bài khoá và thảo luận nhóm), rồi tự ghi âm câu trả lời — cố dùng từ mới và 4 điểm ngữ pháp của bài.",
 "questions": [
  {
   "q_zh": "生日这天你一般都怎么过？",
   "q_vn": "Ngày sinh nhật bạn thường đón thế nào?",
   "hint": "生日那天，我一般……。尽管……，但是……。最难忘的一次是……",
   "sample": "生日那天，我一般和家人一起吃饭，晚上再跟几个好朋友去唱歌。尽管我从来不让大家送礼物，但是朋友们每年都会给我准备一个小礼物。最难忘的一次是去年，男朋友给我买了花和巧克力，我什么都没说，他就知道我喜欢什么，我特别感动。",
   "sample_vn": "Ngày sinh nhật, tôi thường ăn cơm cùng gia đình, buổi tối đi hát với mấy người bạn thân. Mặc dù tôi chưa bao giờ bắt mọi người tặng quà, nhưng năm nào bạn bè cũng chuẩn bị cho tôi một món quà nhỏ. Lần khó quên nhất là năm ngoái, bạn trai mua cho tôi hoa và sô-cô-la, tôi chưa nói gì anh ấy đã biết tôi thích gì, tôi rất cảm động.",
   "note": "Câu hỏi phần Khởi động của sách; dùng 尽管……但是…… và 从来."
  },
  {
   "q_zh": "你和好朋友是怎么认识的？你们经常见面吗？",
   "q_vn": "Bạn và bạn thân quen nhau thế nào? Các bạn có hay gặp nhau không?",
   "hint": "我和……是在……认识的。刚认识不久，……，从此……。现在……",
   "sample": "我和我的好朋友是在高中认识的。刚认识不久，我们发现有很多共同的爱好，都喜欢看书和打篮球，从此两个人就常常一起玩。现在我们在不同的城市上大学，不能经常见面，不过我们每个星期都在网上聊天儿，放假的时候一定会见面。",
   "sample_vn": "Tôi và bạn thân quen nhau hồi cấp ba. Mới quen không lâu, chúng tôi phát hiện có nhiều sở thích chung, đều thích đọc sách và chơi bóng rổ, từ đó hai người hay chơi cùng nhau. Bây giờ chúng tôi học đại học ở hai thành phố khác nhau, không thể gặp thường xuyên, có điều tuần nào cũng trò chuyện trên mạng, nghỉ lễ nhất định gặp nhau.",
   "note": "Câu hỏi phần Khởi động của sách; dùng 从此, 共同, 不过 (bài 2)."
  },
  {
   "q_zh": "李文是怎么知道白家月喜欢那个巧克力的？白家月是怎么被李文吸引住的？",
   "q_vn": "Lý Văn làm sao biết Bạch Gia Nguyệt thích loại sô-cô-la đó? Bạch Gia Nguyệt bị Lý Văn thu hút như thế nào?",
   "hint": "上次他们去超市，……，他就记住了。刚认识不久，李文的……就很吸引她……",
   "sample": "有一次在超市，李文看见白家月拿起那种巧克力，看了一会儿又放回去了，就把这件事记在了心里。白家月说，她刚认识李文的时候，就喜欢他幽默、有耐心，只是那时候还没想到会爱上他。",
   "sample_vn": "Có lần ở siêu thị, Lý Văn thấy Bạch Gia Nguyệt cầm loại sô-cô-la đó lên, xem một lúc rồi đặt lại, anh liền ghi nhớ trong lòng. Bạch Gia Nguyệt nói khi mới quen Lý Văn cô đã thích sự hài hước, kiên nhẫn của anh, chỉ là lúc đó chưa nghĩ sẽ yêu anh.",
   "note": "Câu hỏi bài khoá 1."
  },
  {
   "q_zh": "白家月过生日那天，李文送了她什么？两个人说了些什么？",
   "q_vn": "Dựa vào gợi ý, kể lại bài khoá 1.",
   "hint": "白家月……时，李文给她买了……。李文告诉她，上次……，他就记住了。白家月特别……，觉得自己不说李文也……。白家月告诉李文，……",
   "sample": "白家月过生日的时候，李文送给她花和巧克力。李文说上次一起去超市，看到她很想买这种巧克力，所以就记住了。白家月非常感动，觉得自己不说李文也懂她在想什么，他真是又细心又浪漫。她还说，当时她只把李文当普通朋友，要是李文没有一直来找她聊天儿，他们可能就错过了。李文说，遇见了对的人，怎么能错过呢？白家月也觉得自己很幸运。",
   "sample_vn": "Sinh nhật Bạch Gia Nguyệt, Lý Văn tặng cô hoa và sô-cô-la. Lý Văn nói lần trước cùng đi siêu thị, thấy cô rất muốn mua loại sô-cô-la này nên nhớ luôn. Bạch Gia Nguyệt rất cảm động, thấy mình không nói Lý Văn cũng hiểu lòng mình, anh thật vừa tinh tế vừa lãng mạn. Cô còn nói lúc đó cô chỉ coi Lý Văn là bạn bình thường, nếu anh không luôn tìm cô trò chuyện thì có lẽ họ đã lỡ nhau. Lý Văn nói gặp đúng người rồi sao có thể bỏ lỡ? Bạch Gia Nguyệt cũng thấy mình rất may mắn.",
   "note": "Bài tập kể lại bài khoá của sách (trang 97)."
  },
  {
   "q_zh": "杨同乐和王一飞为什么能成为夫妻？王一雪为什么相信他们“会一直走下去的”？",
   "q_vn": "Vì sao Dương Đồng Lạc và Vương Nhất Phi có thể thành vợ chồng? Vì sao Vương Nhất Tuyết tin họ “sẽ luôn cùng nhau đi tiếp”?",
   "hint": "他们尽管……，但是……。特别是杨同乐……。王一雪了解……，更了解……",
   "sample": "尽管两个人的性格不一样，可是他们喜欢做的事情差不多。杨同乐是个好人，做事很负责，王一飞遇到他，时间和人都刚刚好。王一雪很了解他们两个人，一个是她的好朋友，一个是她的妹妹，所以她相信他们能一直幸福下去。",
   "sample_vn": "Mặc dù tính cách hai người không giống nhau, nhưng những việc họ thích làm thì gần giống nhau. Dương Đồng Lạc là người tốt, làm việc rất có trách nhiệm, Vương Nhất Phi gặp anh đúng lúc đúng người. Vương Nhất Tuyết rất hiểu hai người, một là bạn thân, một là em gái, nên cô tin họ sẽ mãi hạnh phúc.",
   "note": "Câu hỏi bài khoá 2; dùng 尽管……但是 / 可是…… (điểm 2)."
  },
  {
   "q_zh": "杨同乐进入公司后，王一雪对他的印象怎么样？杨同乐为什么感觉自己很幸运？",
   "q_vn": "Sau khi Dương Đồng Lạc vào công ty, Vương Nhất Tuyết có ấn tượng về anh thế nào? Vì sao Dương Đồng Lạc thấy mình rất may mắn?",
   "hint": "王一雪对他印象……：人……，性格……。杨同乐觉得……，因为和王一雪这份……",
   "sample": "王一雪觉得杨同乐很不错：为人实在，性格阳光，表现也很好。杨同乐觉得自己很幸运，因为他既有了王一雪这个好朋友，又通过她认识了自己的妻子。",
   "sample_vn": "Vương Nhất Tuyết thấy Dương Đồng Lạc rất được: con người thật thà, tính cách vui tươi, biểu hiện cũng rất tốt. Đồng Lạc thấy mình may mắn vì vừa có người bạn tốt là Nhất Tuyết, vừa qua cô quen được vợ mình.",
   "note": "Câu hỏi bài khoá 3; ôn 既……又…… (bài 4)."
  },
  {
   "q_zh": "杨同乐为什么说自己有“双份幸运”？请你把他和王一雪、王一飞的故事讲一讲。",
   "q_vn": "Dựa vào gợi ý, kể lại bài khoá 3.",
   "hint": "王一雪比杨同乐……。杨同乐刚来不久，王一雪对他……。后来他们一起……，此次出差，让两人……，从此……。一次聊天儿时，……，于是……",
   "sample": "王一雪进公司比杨同乐早。杨同乐来了没多久，王一雪就很喜欢这个同事。后来他们一起去出差，两个人熟悉了，从此成为了好朋友。有一次聊天儿，王一雪知道杨同乐还没有女朋友，她的妹妹王一飞也正好没有男朋友，于是就介绍他们认识。两个人很聊得来，慢慢地有了感情，最后成为了夫妻。杨同乐觉得同事之间的友情给他带来了爱情，所以他有“双份幸运”。",
   "sample_vn": "Vương Nhất Tuyết vào công ty sớm hơn Dương Đồng Lạc. Đồng Lạc đến chưa lâu, Nhất Tuyết đã rất quý anh đồng nghiệp này. Sau đó họ cùng đi công tác, hai người thân nhau, từ đó hai người hay chơi cùng nhau. Một lần trò chuyện, Nhất Tuyết biết Đồng Lạc chưa có bạn gái, em gái cô là Nhất Phi cũng vừa hay chưa có bạn trai, thế là cô giới thiệu hai người quen nhau. Hai người rất hợp chuyện, dần dần nảy sinh tình cảm, cuối cùng kết hôn. Đồng Lạc nói tình bạn đồng nghiệp đã mang đến cho anh tình yêu, nên anh có “may mắn nhân đôi”.",
   "note": "Bài tập kể lại bài khoá của sách (trang 101); dùng 从此 (điểm 3)."
  },
  {
   "q_zh": "遇见爱情的方式并不重要，重要的是什么？爱需要怎样经营？",
   "q_vn": "Gặp tình yêu bằng cách nào không quan trọng, vậy điều quan trọng là gì? Tình yêu cần vun đắp như thế nào?",
   "hint": "重要的是……。在一段感情中，两个人要……，尤其是……。爱，从来都是……",
   "sample": "重要的是在合适的时间遇到了合适的人。不过，遇见只是开始，以后还要好好经营。两个人在一起，要多为对方想一想，尤其是结婚以后，要一起把家庭经营好，生活才会越来越好。真正的爱从来都离不开尊重、理解和支持。",
   "sample_vn": "Quan trọng là gặp đúng người vào đúng thời điểm. Có điều gặp gỡ chỉ là khởi đầu, sau đó còn phải vun đắp cho tốt. Hai người ở bên nhau phải nghĩ cho đối phương nhiều hơn, nhất là sau khi cưới phải cùng nhau vun vén gia đình, cuộc sống mới ngày càng tốt. Tình yêu thật sự từ trước đến nay không thể thiếu tôn trọng, thấu hiểu và ủng hộ.",
   "note": "Câu hỏi bài khoá 4; dùng 尤其, 从来 (điểm 4)."
  },
  {
   "q_zh": "请两个人一起说一说：在你们国家和在中国，人们对爱情和友情的看法有哪些相同的地方，有哪些不同的地方？",
   "q_vn": "Thảo luận nhóm: hai người một nhóm, so sánh quan niệm về tình yêu hoặc tình bạn của người nước mình và người Trung Quốc có những điểm giống và khác nhau nào, rồi cử một bạn giới thiệu với cả lớp.",
   "hint": "相同的地方是：不管在中国还是在我们国家，大家都觉得……。不同的地方是：在中国，……；在我们国家，……。拿……来说，……。尽管……，但是……",
   "sample": "大家好！我们来说说中国人和我们国家的人对爱情和友情的看法。相同的地方是：不管在哪个国家，大家都觉得爱情需要相互理解，结婚以后要一起经营家庭；好朋友之间也要相互帮助，真正的友情不会因为离得远就没有了。不同的地方也有。拿结婚来说，在中国，很多年轻人觉得结婚以前最好先买房子；在我们那儿，不少年轻人结婚以后先和父母住在一起。还有，在中国，通过朋友或者家人介绍认识的人比较多；我们国家尽管也有，但是在学校或者公司里自己认识的更多。尽管习惯有些不同，但是大家对美好爱情和友情的希望是一样的。",
   "sample_vn": "Chào cả lớp! Chúng mình nói về quan niệm tình yêu và tình bạn của người Trung Quốc và người nước mình. Điểm giống: ở nước nào mọi người cũng cho rằng tình yêu cần thấu hiểu nhau, cưới rồi phải cùng vun vén gia đình; bạn thân cũng phải giúp đỡ nhau, tình bạn thật sự không vì ở xa mà mất đi. Điểm khác cũng có. Lấy chuyện kết hôn mà nói, ở Trung Quốc nhiều bạn trẻ cho rằng trước khi cưới tốt nhất nên mua nhà; ở nước mình, không ít bạn trẻ cưới xong ở cùng bố mẹ trước. Còn nữa, ở Trung Quốc khá nhiều người quen nhau qua bạn bè, gia đình giới thiệu; nước mình tuy cũng có, nhưng tự quen nhau ở trường hay công ty thì nhiều hơn. Tuy thói quen có khác, nhưng mong ước về tình yêu và tình bạn đẹp thì giống nhau.",
   "note": "Hoạt động thảo luận nhóm của sách (trang 105) — dùng 尽管……但是……, 不管 (bài 8), 拿……来说 (bài 7)."
  }
 ]
};
var translateData = [
 {
  "vi": "Mặc dù tôi đã sống ở Bắc Kinh ba năm, nhưng chưa từng đến Cố Cung.",
  "zh": "尽管我在北京住了三年，但是从来没去过故宫。",
  "py": "Jǐnguǎn wǒ zài Běijīng zhù le sān nián, dànshì cónglái méi qù guò Gùgōng."
 },
 {
  "vi": "Món này tôi đã làm rất nhiều lần, không cần hỏi mẹ cũng làm được.",
  "zh": "这个菜我做过很多次了，不用问妈妈也会做。",
  "py": "Zhège cài wǒ zuò guò hěn duō cì le, búyòng wèn māma yě huì zuò."
 },
 {
  "vi": "Từ đó, cuộc sống của họ ngày càng hạnh phúc.",
  "zh": "从此，他们的日子越过越幸福。",
  "py": "Cóngcǐ, tāmen de rìzi yuè guò yuè xìngfú."
 },
 {
  "vi": "Trong tình bạn, quan trọng nhất là thấu hiểu và ủng hộ lẫn nhau.",
  "zh": "在友情中，最重要的是相互理解和支持。",
  "py": "Zài yǒuqíng zhōng, zuì zhòngyào de shì xiānghù lǐjiě hé zhīchí."
 },
 {
  "vi": "Lúc đó tôi không biết dự án này là do anh ấy phụ trách.",
  "zh": "当时我不知道这个项目是他负责的。",
  "py": "Dāngshí wǒ bù zhīdao zhège xiàngmù shì tā fùzé de."
 },
 {
  "vi": "Bạn ấy tặng tôi sô-cô-la, tôi rất cảm động.",
  "zh": "他送了我一些巧克力，我很感动。",
  "py": "Tā sòng le wǒ yìxiē qiǎokèlì, wǒ hěn gǎndòng."
 }
];
var translateDataRev = [
 {
  "vi": "Hai người họ tính cách khác nhau, nhưng lại rất hợp chuyện.",
  "zh": "他们两个人性格不同，可是很聊得来。",
  "py": "Tāmen liǎng gè rén xìnggé bùtóng, kěshì hěn liáo délái."
 },
 {
  "vi": "Đừng bỏ lỡ cơ hội tốt như vậy.",
  "zh": "别错过这么好的机会。",
  "py": "Bié cuòguò zhème hǎo de jīhuì."
 },
 {
  "vi": "Khi nói chuyện, phải chú ý đến cảm nhận của người kia.",
  "zh": "说话的时候，要注意对方的感受。",
  "py": "Shuōhuà de shíhou, yào zhùyì duìfāng de gǎnshòu."
 },
 {
  "vi": "Tình bạn giữa chúng tôi đã kéo dài hai mươi năm rồi.",
  "zh": "我们之间的友情已经有二十年了。",
  "py": "Wǒmen zhījiān de yǒuqíng yǐjīng yǒu èrshí nián le."
 },
 {
  "vi": "Tôi tin tương lai của bạn nhất định sẽ rất tốt đẹp.",
  "zh": "我相信你的将来一定会很美好。",
  "py": "Wǒ xiāngxìn nǐ de jiānglái yídìng huì hěn měihǎo."
 }
];
var sgkData = [
 {
  "kieu": "kho",
  "de": "选词填空（一）· 综合练习",
  "vn": "Chọn từ thích hợp điền vào chỗ trống (Bài tập tổng hợp, sách trang 103).",
  "dapSgk": true,
  "tu": [
   "祝",
   "尤其",
   "性格",
   "吸引",
   "负责"
  ],
  "cau": [
   {
    "s": "这次比赛＿＿了很多同学参加，大家都表现得非常积极。",
    "dap": [
     "吸引"
    ]
   },
   {
    "s": "我特别喜欢吃水果，＿＿喜欢吃香蕉。",
    "dap": [
     "尤其"
    ]
   },
   {
    "s": "今天是妈妈的生日，我和爸爸给她买了生日蛋糕，一起给她唱生日歌，＿＿她永远（yǒngyuǎn, forever）年轻、美丽。",
    "dap": [
     "祝"
    ]
   },
   {
    "s": "人要对自己说过的话＿＿，说到就一定要做到。",
    "dap": [
     "负责"
    ]
   },
   {
    "s": "这位新同事做事积极，＿＿也很好，大家都很喜欢她。",
    "dap": [
     "性格"
    ]
   }
  ]
 },
 {
  "kieu": "kho",
  "de": "选词填空（二）· 综合练习",
  "vn": "Chọn từ thích hợp điền vào chỗ trống (hội thoại, sách trang 104).",
  "dapSgk": true,
  "tu": [
   "日子",
   "感受",
   "感情",
   "深",
   "爱情"
  ],
  "cau": [
   {
    "s": "A：他们夫妻两人的＿＿一直特别好。　B：是的，他们家真是一个幸福的家庭。",
    "dap": [
     "感情"
    ]
   },
   {
    "s": "A：你结婚的＿＿定（dìng, set）了吗？　B：嗯，定在了下周六，到时候你一定要来啊！",
    "dap": [
     "日子"
    ]
   },
   {
    "s": "A：我希望自己遇见的＿＿简单、美好，你呢？　B：我的想法和你一样，我也希望遇到简单的人，结婚后过简单的日子。",
    "dap": [
     "爱情"
    ]
   },
   {
    "s": "A：我记得第一次看这个电影时，我都感动得哭了。　B：嗯，我对它的印象也很＿＿。",
    "dap": [
     "深"
    ]
   },
   {
    "s": "A：看完刚才的足球比赛，你有什么＿＿？　B：我觉得球员们踢得很精彩，尤其是8号，表现特别好。",
    "dap": [
     "感受"
    ]
   }
  ]
 },
 {
  "kieu": "kho",
  "de": "选择合适的内容完成短文",
  "vn": "Chọn nội dung thích hợp (A–D) hoàn thành đoạn văn (sách trang 104).",
  "dapSgk": true,
  "tu": [
   "于是她们相互加了微信",
   "后来去了不同城市上大学",
   "尽管这么多年过去了",
   "她看了好一会儿"
  ],
  "cau": [
   {
    "s": "去年，我刷短视频（shìpín, video clip）时看到有个人发了很多老照片，照片里有个女孩儿特别像我妈妈。我给妈妈看了这个视频，＿＿，说那就是她。原来那些照片是她和她以前的好朋友小江一起拍的。她们从小一起长大，＿＿，从此就慢慢失去了联系。我跟发视频的人联系了一下，对方马上向我要了妈妈的微信号，＿＿。从此，她们常在网上聊天儿，好像回到了年轻时。妈妈说，＿＿，但是她们还能联系上，而且美好的友情还在，她觉得很幸运。",
    "dap": [
     "她看了好一会儿",
     "后来去了不同城市上大学",
     "于是她们相互加了微信",
     "尽管这么多年过去了"
    ]
   }
  ]
 },
 {
  "kieu": "gx",
  "de": "看图，用词语造句",
  "vn": "Nhìn tranh, đặt câu với từ cho sẵn (câu của sách chỉ là gợi ý — câu của em đúng ngữ pháp, hợp tranh là đạt).",
  "cau": [
   {
    "anh": "/images/hsk4v3/bai-9/bt-1.webp",
    "s": "",
    "tu": "精彩",
    "dap": "她们的篮球比赛非常精彩。",
    "giai": "N + 非常 / 很 + 精彩: khen trận đấu, buổi biểu diễn hấp dẫn."
   },
   {
    "anh": "/images/hsk4v3/bai-9/bt-2.webp",
    "s": "",
    "tu": "友情",
    "dap": "她们三个有很深的友情。",
    "giai": "有 + 很深的 + 友情; có thể nói thêm: 她们之间的友情很深。"
   },
   {
    "anh": "/images/hsk4v3/bai-9/bt-3.webp",
    "s": "",
    "tu": "错过",
    "dap": "他由于起晚了，错过了飞机。",
    "giai": "错过 + 飞机 / 火车 / 机会; câu mẫu còn ôn 由于 (Bài 2 · điểm 4)."
   }
  ]
 }
];
var writingData = {
 "kieu": "sgk",
 "soChu": 120,
 "tieuDe": "写作 — viết theo đề của sách (ít nhất 120 chữ)",
 "nhanDe": "写作",
 "huongDan": {
  "tieuDe": "Viết đoạn văn: quan điểm của em về tình yêu hoặc tình bạn (写作)",
  "gioiThieu": "Đề 写作 của sách HSK 4 (3.0) yêu cầu viết một đoạn văn ngắn (ít nhất 120 chữ) dựa trên nội dung bài khoá — lần này là nói CÁCH NHÌN của em về tình yêu hoặc tình bạn, giống phần 书写 của đề thi HSK 4 mới. Cách dễ nhất: nêu quan điểm → kể một câu chuyện thật của mình làm ví dụ → rút ra điều em tin.",
  "buoc": [
   "Chọn MỘT chủ đề: tình yêu (爱情) hoặc tình bạn (友情) — đừng viết cả hai cho lan man.",
   "Câu mở nêu quan điểm: 在我看来，友情 / 爱情是…… (bắt chước câu 在我看来 của bài khoá 4).",
   "Thân bài kể một ví dụ thật: quen nhau thế nào (刚认识不久……，从此……), một việc khiến em cảm động (尽管……，但是……; 不……也……).",
   "Rút ra điều quan trọng nhất của tình bạn / tình yêu: 相互理解、相互支持、关注对方的感受, 尤其是……; dùng 从来 để khẳng định.",
   "Câu kết: cảm nghĩ, lời chúc (遇见……，我觉得很幸运 / 祝……); tự soát số chữ (≥ 120) và lỗi chữ Hán trước khi nộp."
  ]
 },
 "de": "请根据课文内容写一篇短文，说说你对爱情或友情的看法，不少于120字。",
 "prompt": "Dựa vào nội dung bài khoá, hãy viết một đoạn văn ngắn nói về cách nhìn của em đối với tình yêu hoặc tình bạn, không ít hơn 120 chữ.",
 "dan": [
  {
   "hoi": "你想写爱情还是友情？在你看来，它是什么？",
   "goiY": "在我看来，友情是人生中最美好的东西之一……"
  },
  {
   "hoi": "你和他 / 她是怎么认识的？对他 / 她的第一印象怎么样？",
   "goiY": "我们是在……认识的。刚认识不久，我对他 / 她印象就……，从此……"
  },
  {
   "hoi": "你们之间发生过什么让你感动的事？",
   "goiY": "有一次……，我不说他 / 她也知道……；尽管……，但是他 / 她还是……"
  },
  {
   "hoi": "你觉得好的爱情 / 友情需要什么？",
   "goiY": "……需要相互理解、相互支持，要多关注对方的感受，尤其是……"
  },
  {
   "hoi": "最后，你想说什么？",
   "goiY": "遇见他 / 她，我觉得很幸运。希望我们的友情 / 感情越来越深。"
  }
 ],
 "tuNen": [
  "友情",
  "爱情",
  "感情",
  "幸运",
  "幸福",
  "印象",
  "性格",
  "共同",
  "相互",
  "理解",
  "支持",
  "感动",
  "美好",
  "日子",
  "尤其",
  "从此",
  "对方",
  "感受"
 ],
 "cauTruc": [
  {
   "ten": "不……也……",
   "nhan": "不……也",
   "vd": "我们认识了十年，我不说她也知道我在想什么。",
   "khi": "Kể sự thấu hiểu giữa hai người."
  },
  {
   "ten": "尽管……，但是 / 可是……",
   "nhan": "尽管",
   "vd": "尽管我们住在不同的城市，但是我们的友情从来没有变过。",
   "khi": "Nói khó khăn — nhưng tình cảm vẫn tốt."
  },
  {
   "ten": "此次 / 从此",
   "nhan": "此",
   "vd": "那次旅行让我们熟悉了起来，从此成了最好的朋友。",
   "khi": "Kể sự việc làm mốc và kết quả về sau."
  },
  {
   "ten": "从来不 / 从来没……过 / 从来都是……",
   "nhan": "从来",
   "vd": "真正的友情从来都是相互理解、相互支持的。",
   "khi": "Khẳng định một điều luôn đúng — hợp làm câu kết luận."
  },
  {
   "ten": "在我看来，……",
   "nhan": "在我看来",
   "vd": "在我看来，遇见爱情的方式并不重要，重要的是遇到对的人。",
   "khi": "Câu MỞ: nêu quan điểm (như bài khoá 4)."
  }
 ],
 "checklist": [
  "Đủ ít nhất 120 chữ Hán chưa?",
  "Đã nêu rõ quan điểm của em (在我看来……) và có một ví dụ thật để chứng minh chưa?",
  "Đã dùng ít nhất 3 trong 4 điểm ngữ pháp của bài (不……也……、尽管……但是……、此、从来) chưa?",
  "Đã dùng ít nhất 6 từ mới của bài (友情、爱情、印象、相互、理解、支持、幸运…) chưa?",
  "Có câu mở (quan điểm) và câu kết (cảm nghĩ / lời chúc) chưa? Đã soát lỗi chữ Hán chưa?"
 ],
 "model": {
  "zh": "在我看来，友情是人生中最美好的东西之一。我和小美是在大学里认识的。刚认识不久，我对她印象就非常好：人很实在，性格阳光，做事也很负责。尽管我们性格不同，她喜欢热闹，我喜欢安静，但是我们有很多共同爱好，都喜欢看书和旅游。有一次我生病了，我不说她也知道我不舒服，每天给我送饭，还帮我复习，我特别感动。从此，我们成了最好的朋友。毕业后，我们去了不同的城市工作，见面的机会少了，不过我们从来没有失去联系，常常在网上聊天儿。我觉得好的友情需要相互理解、相互支持，要多关注对方的感受，尤其是在对方遇到困难的时候。遇见她，我觉得很幸运。",
  "py": "Zài wǒ kànlái, yǒuqíng shì rénshēng zhōng zuì měihǎo de dōngxi zhīyī. Wǒ hé Xiǎoměi shì zài dàxué lǐ rènshi de. Gāng rènshi bùjiǔ, wǒ duì tā yìnxiàng jiù fēicháng hǎo: rén hěn shízài, xìnggé yángguāng, zuòshì yě hěn fùzé. Jǐnguǎn wǒmen xìnggé bùtóng, tā xǐhuan rènao, wǒ xǐhuan ānjìng, dànshì wǒmen yǒu hěn duō gòngtóng àihào, dōu xǐhuan kànshū hé lǚyóu. Yǒu yí cì wǒ shēngbìng le, wǒ bù shuō tā yě zhīdao wǒ bù shūfu, měitiān gěi wǒ sòng fàn, hái bāng wǒ fùxí, wǒ tèbié gǎndòng. Cóngcǐ, wǒmen chéng le zuìhǎo de péngyou. Bìyè hòu, wǒmen qù le bùtóng de chéngshì gōngzuò, jiànmiàn de jīhuì shǎo le, búguò wǒmen cónglái méiyǒu shīqù liánxì, chángcháng zài wǎngshang liáotiānr. Wǒ juéde hǎo de yǒuqíng xūyào xiānghù lǐjiě, xiānghù zhīchí, yào duō guānzhù duìfāng de gǎnshòu, yóuqí shì zài duìfāng yùdào kùnnan de shíhou. Yùjiàn tā, wǒ juéde hěn xìngyùn."
 }
};
var trucQuanData = {
 "anhMo": {
  "src": "/images/hsk4v3/bai-9/anh/socola.webp",
  "w": 720,
  "h": 540,
  "chu": "Bài 9: Sinh nhật Gia Nguyệt, Lý Văn tặng hoa và 巧克力 — “细心又浪漫”. Dương Đồng Lạc nhờ tình bạn đồng nghiệp mà gặp được 爱情 của đời mình. Với em, điều gì làm nên một tình bạn đẹp?",
  "zh": "浪漫",
  "py": "làngmàn",
  "vn": "lãng mạn"
 },
 "khoiDong": {
  "de": "Nhìn 4 ảnh, ghép mỗi ảnh với TỪ MỚI đúng và phần GHÉP THÀNH CỤM với nó (vd 一盒 + 巧克力 = một hộp sô-cô-la). Chạm một thẻ bên dưới rồi chạm vào ảnh (hoặc chạm ảnh trước).",
  "vi": [
   {
    "zh": "一盒",
    "py": "yì hé",
    "vn": "một hộp"
   },
   {
    "zh": "你生日快乐",
    "py": "nǐ shēngrì kuàilè",
    "vn": "bạn sinh nhật vui vẻ"
   },
   {
    "zh": "的爱情",
    "py": "de àiqíng",
    "vn": "tình yêu …"
   },
   {
    "zh": "很好",
    "py": "hěn hǎo",
    "vn": "rất đẹp"
   }
  ],
  "nhanTen": "Từ mới",
  "nhanVi": "Ghép thành cụm",
  "khen": "🎉 Đúng hết! Em thật là “细心又浪漫”.",
  "mon": [
   {
    "src": "/images/hsk4v3/bai-9/anh/socola.webp",
    "w": 720,
    "h": 540,
    "chu": "",
    "ten": "巧克力",
    "py": "qiǎokèlì",
    "vn": "sô-cô-la",
    "vi": [
     "一盒"
    ],
    "giai": "Hộp sô-cô-la — món quà quen thuộc ngày lễ tình nhân: 送女朋友一盒巧克力."
   },
   {
    "src": "/images/hsk4v3/bai-9/anh/banh-sinh-nhat.webp",
    "w": 720,
    "h": 540,
    "chu": "",
    "ten": "祝",
    "py": "zhù",
    "vn": "chúc",
    "vi": [
     "你生日快乐"
    ],
    "giai": "Bánh sinh nhật thắp nến — câu chúc: 祝你生日快乐！(Lý Văn nói câu này khi tặng quà Gia Nguyệt)."
   },
   {
    "src": "/images/hsk4v3/bai-9/anh/nhan-cuoi.webp",
    "w": 720,
    "h": 540,
    "chu": "",
    "ten": "浪漫",
    "py": "làngmàn",
    "vn": "lãng mạn",
    "vi": [
     "的爱情"
    ],
    "giai": "Nhẫn cưới bên hoa hồng — biểu tượng của tình yêu lãng mạn: 浪漫的爱情."
   },
   {
    "src": "/images/hsk4v3/bai-9/anh/nang.webp",
    "w": 640,
    "h": 480,
    "chu": "",
    "ten": "阳光",
    "py": "yángguāng",
    "vn": "tươi sáng, lạc quan, năng động; ánh nắng",
    "vi": [
     "很好"
    ],
    "giai": "Nắng xuyên qua tán cây: 阳光很好. 阳光 còn tả người “tươi sáng”: 性格阳光."
   }
  ]
 },
 "capTu": [
  {
   "anh": [
    {
     "src": "/images/hsk4v3/bai-9/anh/socola.webp",
     "w": 720,
     "h": 540,
     "chu": "一盒巧克力 · một hộp sô-cô-la"
    }
   ],
   "tu": [
    {
     "i": 1,
     "zh": "巧克力",
     "py": "qiǎokèlì",
     "pos": "Danh từ",
     "vn": "sô-cô-la",
     "hv": "xảo khắc lực",
     "cum": [
      {
       "zh": "一盒巧克力",
       "py": "yì hé qiǎokèlì",
       "vn": "một hộp sô-cô-la"
      },
      {
       "zh": "巧克力蛋糕",
       "py": "qiǎokèlì dàngāo",
       "vn": "bánh kem sô-cô-la"
      }
     ],
     "vd": [
      {
       "zh": "情人节那天，他送了女朋友一盒巧克力。",
       "py": "Qíng rén jié nàtiān, tā sòng le nǚpéngyou yì hé qiǎokèlì.",
       "vn": "Hôm lễ tình nhân, anh ấy tặng bạn gái một hộp sô-cô-la."
      },
      {
       "zh": "我妹妹最爱吃巧克力蛋糕。",
       "py": "Wǒ mèimei zuì ài chī qiǎokèlì dàngāo.",
       "vn": "Em gái tôi thích ăn bánh kem sô-cô-la nhất."
      }
     ]
    },
    {
     "i": 3,
     "zh": "浪漫",
     "py": "làngmàn",
     "pos": "Tính từ",
     "vn": "lãng mạn",
     "hv": "lãng mạn",
     "cum": [
      {
       "zh": "很浪漫",
       "py": "hěn làngmàn",
       "vn": "rất lãng mạn"
      },
      {
       "zh": "浪漫的爱情",
       "py": "làngmàn de àiqíng",
       "vn": "tình yêu lãng mạn"
      }
     ],
     "vd": [
      {
       "zh": "在海边看日落，既浪漫又舒服。",
       "py": "Zài hǎibiān kàn rì luò, jì làngmàn yòu shūfu.",
       "vn": "Ngắm hoàng hôn bên bờ biển vừa lãng mạn vừa dễ chịu."
      },
      {
       "zh": "结婚十年了，他还常常给妻子准备浪漫的晚餐。",
       "py": "Jiéhūn shí nián le, tā hái chángcháng gěi qīzi zhǔnbèi làngmàn de wǎncān.",
       "vn": "Cưới nhau mười năm rồi, anh ấy vẫn thường chuẩn bị bữa tối lãng mạn cho vợ."
      }
     ]
    }
   ]
  },
  {
   "anh": [
    {
     "src": "/images/hsk4v3/bai-9/anh/banh-sinh-nhat.webp",
     "w": 720,
     "h": 540,
     "chu": "祝你生日快乐 · chúc mừng sinh nhật"
    }
   ],
   "tu": [
    {
     "i": 0,
     "zh": "祝",
     "py": "zhù",
     "pos": "Động từ",
     "vn": "chúc",
     "hv": "chúc",
     "cum": [
      {
       "zh": "祝你成功",
       "py": "zhù nǐ chénggōng",
       "vn": "chúc bạn thành công"
      },
      {
       "zh": "祝他们幸福",
       "py": "zhù tāmen xìngfú",
       "vn": "chúc họ hạnh phúc"
      }
     ],
     "vd": [
      {
       "zh": "祝你在新的一年里身体健康，工作顺利！",
       "py": "Zhù nǐ zài xīn de yì nián lǐ shēntǐ jiànkāng, gōngzuò shùnlì!",
       "vn": "Chúc bạn năm mới sức khỏe dồi dào, công việc thuận lợi!"
      },
      {
       "zh": "明天你就要考试了，祝你成功！",
       "py": "Míngtiān nǐ jiù yào kǎoshì le, zhù nǐ chénggōng!",
       "vn": "Mai bạn thi rồi, chúc bạn thành công!"
      }
     ]
    },
    {
     "i": 2,
     "zh": "感动",
     "py": "gǎndòng",
     "pos": "Tính từ / Động từ",
     "vn": "cảm động; làm cảm động",
     "hv": "cảm động",
     "cum": [
      {
       "zh": "好感动",
       "py": "hǎo gǎndòng",
       "vn": "cảm động quá"
      },
      {
       "zh": "感动了大家",
       "py": "gǎndòng le dàjiā",
       "vn": "làm mọi người cảm động"
      }
     ],
     "vd": [
      {
       "zh": "这个电影让很多人感动得哭了。",
       "py": "Zhège diànyǐng ràng hěn duō rén gǎndòng de kū le.",
       "vn": "Bộ phim này khiến rất nhiều người cảm động đến phát khóc."
      },
      {
       "zh": "同学们给老师准备了生日礼物，老师很感动。",
       "py": "Tóngxuémen gěi lǎoshī zhǔnbèi le shēngrì lǐwù, lǎoshī hěn gǎndòng.",
       "vn": "Các bạn chuẩn bị quà sinh nhật cho cô giáo, cô rất cảm động."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 4,
     "zh": "幽默",
     "py": "yōumò",
     "pos": "Tính từ",
     "vn": "hài hước, dí dỏm",
     "hv": "u mặc",
     "cum": [
      {
       "zh": "很幽默",
       "py": "hěn yōumò",
       "vn": "rất hài hước"
      },
      {
       "zh": "幽默的话",
       "py": "yōumò de huà",
       "vn": "câu nói dí dỏm"
      }
     ],
     "vd": [
      {
       "zh": "我们的中文老师特别幽默，上课时大家总是笑个不停。",
       "py": "Wǒmen de Zhōngwén lǎoshī tèbié yōumò, shàngkè shí dàjiā zǒngshì xiào gè bù tíng.",
       "vn": "Thầy dạy tiếng Trung của chúng tôi đặc biệt hài hước, trong giờ học mọi người cười không ngớt."
      },
      {
       "zh": "他说话很幽默，跟他在一起总是很开心。",
       "py": "Tā shuōhuà hěn yōumò, gēn tā zài yìqǐ zǒngshì hěn kāixīn.",
       "vn": "Anh ấy nói chuyện rất hài hước, ở cạnh anh ấy lúc nào cũng vui."
      }
     ]
    },
    {
     "i": 12,
     "zh": "性格",
     "py": "xìnggé",
     "pos": "Danh từ",
     "vn": "tính cách",
     "hv": "tính cách",
     "cum": [
      {
       "zh": "性格好",
       "py": "xìnggé hǎo",
       "vn": "tính cách tốt"
      },
      {
       "zh": "性格不同",
       "py": "xìnggé bùtóng",
       "vn": "tính cách khác nhau"
      }
     ],
     "vd": [
      {
       "zh": "我和姐姐性格不一样，她喜欢安静，我喜欢热闹。",
       "py": "Wǒ hé jiějie xìnggé bù yíyàng, tā xǐhuan ānjìng, wǒ xǐhuan rènao.",
       "vn": "Tôi và chị gái tính cách không giống nhau, chị ấy thích yên tĩnh, tôi thích náo nhiệt."
      },
      {
       "zh": "她性格好，班里的同学都愿意跟她做朋友。",
       "py": "Tā xìnggé hǎo, bān lǐ de tóngxué dōu yuànyì gēn tā zuò péngyou.",
       "vn": "Cô ấy tính tình tốt, các bạn trong lớp đều muốn làm bạn với cô ấy."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 5,
     "zh": "耐心",
     "py": "nàixīn",
     "pos": "Tính từ / Danh từ",
     "vn": "kiên nhẫn; sự kiên nhẫn",
     "hv": "nại tâm",
     "cum": [
      {
       "zh": "有耐心",
       "py": "yǒu nàixīn",
       "vn": "có kiên nhẫn"
      },
      {
       "zh": "耐心地解释",
       "py": "nàixīn de jiěshì",
       "vn": "kiên nhẫn giải thích"
      }
     ],
     "vd": [
      {
       "zh": "玩拼图需要很多耐心，我玩了一会儿就玩不下去了。",
       "py": "Wán pīn tú xūyào hěn duō nàixīn, wǒ wán le yíhuìr jiù wán bu xiàqu le.",
       "vn": "Chơi xếp hình cần rất nhiều kiên nhẫn, tôi chơi một lúc là không chơi nổi nữa."
      },
      {
       "zh": "我问了好几遍，老师还是耐心地给我解释。",
       "py": "Wǒ wèn le hǎojǐ biàn, lǎoshī háishi nàixīn de gěi wǒ jiěshì.",
       "vn": "Tôi hỏi mấy lần liền, thầy vẫn kiên nhẫn giải thích cho tôi."
      }
     ]
    },
    {
     "i": 22,
     "zh": "积极",
     "py": "jījí",
     "pos": "Tính từ",
     "vn": "tích cực, hăng hái",
     "hv": "tích cực",
     "cum": [
      {
       "zh": "积极参加",
       "py": "jījí cānjiā",
       "vn": "hăng hái tham gia"
      },
      {
       "zh": "积极回答",
       "py": "jījí huídá",
       "vn": "hăng hái trả lời"
      }
     ],
     "vd": [
      {
       "zh": "随着比赛越来越近，大家练习得越来越积极。",
       "py": "Suízhe bǐsài yuèláiyuè jìn, dàjiā liànxí de yuèláiyuè jījí.",
       "vn": "Cùng với trận đấu ngày càng đến gần, mọi người luyện tập ngày càng hăng hái."
      },
      {
       "zh": "上课的时候，他总是积极回答问题。",
       "py": "Shàngkè de shíhou, tā zǒngshì jījí huídá wèntí.",
       "vn": "Trong giờ học, cậu ấy luôn hăng hái trả lời câu hỏi."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 6,
     "zh": "吸引",
     "py": "xīyǐn",
     "pos": "Động từ",
     "vn": "thu hút, lôi cuốn",
     "hv": "hấp dẫn",
     "cum": [
      {
       "zh": "吸引人",
       "py": "xīyǐn rén",
       "vn": "thu hút người ta"
      },
      {
       "zh": "吸引顾客",
       "py": "xīyǐn gùkè",
       "vn": "thu hút khách hàng"
      }
     ],
     "vd": [
      {
       "zh": "这家小店的咖啡又香又便宜，吸引了不少年轻人。",
       "py": "Zhè jiā xiǎodiàn de kāfēi yòu xiāng yòu piányi, xīyǐn le bùshǎo niánqīngrén.",
       "vn": "Cà phê của tiệm nhỏ này vừa thơm vừa rẻ, thu hút không ít người trẻ."
      },
      {
       "zh": "这本书的故事很吸引人，我一天就看完了。",
       "py": "Zhè běn shū de gùshi hěn xīyǐn rén, wǒ yì tiān jiù kànwán le.",
       "vn": "Câu chuyện trong cuốn sách này rất cuốn hút, tôi đọc hết trong một ngày."
      }
     ]
    },
    {
     "i": 18,
     "zh": "印象",
     "py": "yìnxiàng",
     "pos": "Danh từ",
     "vn": "ấn tượng",
     "hv": "ấn tượng",
     "cum": [
      {
       "zh": "第一印象",
       "py": "dì yí yìnxiàng",
       "vn": "ấn tượng đầu tiên"
      },
      {
       "zh": "印象很深",
       "py": "yìnxiàng hěn shēn",
       "vn": "ấn tượng sâu sắc"
      }
     ],
     "vd": [
      {
       "zh": "这次旅行给我留下了很深的印象。",
       "py": "Zhè cì lǚxíng gěi wǒ liúxià le hěn shēn de yìnxiàng.",
       "vn": "Chuyến du lịch lần này để lại cho tôi ấn tượng rất sâu."
      },
      {
       "zh": "你对新同事的第一印象怎么样？",
       "py": "Nǐ duì xīn tóngshì de dì yí yìnxiàng zěnmeyàng?",
       "vn": "Ấn tượng đầu tiên của bạn về đồng nghiệp mới thế nào?"
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 7,
     "zh": "当时",
     "py": "dāngshí",
     "pos": "Danh từ",
     "vn": "lúc đó, khi ấy",
     "hv": "đương thời",
     "cum": [
      {
       "zh": "当时的情况",
       "py": "dāngshí de qíngkuàng",
       "vn": "tình hình lúc đó"
      },
      {
       "zh": "当时还不知道",
       "py": "dāngshí hái bù zhīdao",
       "vn": "lúc đó còn chưa biết"
      }
     ],
     "vd": [
      {
       "zh": "我当时太紧张了，一句话也说不出来。",
       "py": "Wǒ dāngshí tài jǐnzhāng le, yí jù huà yě shuō bu chūlai.",
       "vn": "Lúc đó tôi căng thẳng quá, một câu cũng không nói ra được."
      },
      {
       "zh": "我们第一次见面的时候，当时还不知道会成为好朋友。",
       "py": "Wǒmen dì yí cì jiànmiàn de shíhou, dāngshí hái bù zhīdao huì chéngwéi hǎo péngyou.",
       "vn": "Lần đầu gặp nhau, lúc đó chúng tôi còn chưa biết sẽ trở thành bạn thân."
      }
     ]
    },
    {
     "i": 8,
     "zh": "错过",
     "py": "cuòguò",
     "pos": "Động từ",
     "vn": "bỏ lỡ, lỡ",
     "hv": "thác quá",
     "cum": [
      {
       "zh": "错过机会",
       "py": "cuòguò jīhuì",
       "vn": "bỏ lỡ cơ hội"
      },
      {
       "zh": "错过时间",
       "py": "cuòguò shíjiān",
       "vn": "lỡ giờ"
      }
     ],
     "vd": [
      {
       "zh": "快走吧，再不走就来不及了，我们会错过火车的。",
       "py": "Kuài zǒu ba, zài bù zǒu jiù láibují le, wǒmen huì cuòguò huǒchē de.",
       "vn": "Đi nhanh thôi, không đi ngay thì không kịp, chúng ta sẽ lỡ tàu mất."
      },
      {
       "zh": "这么好的机会，千万别错过。",
       "py": "Zhème hǎo de jīhuì, qiānwàn bié cuòguò.",
       "vn": "Cơ hội tốt như vậy, nhất định đừng bỏ lỡ."
      }
     ]
    }
   ]
  },
  {
   "anh": [
    {
     "src": "/images/hsk4v3/bai-9/anh/nhan-cuoi.webp",
     "w": 720,
     "h": 540,
     "chu": "幸福 · hạnh phúc lứa đôi"
    }
   ],
   "tu": [
    {
     "i": 9,
     "zh": "幸运",
     "py": "xìngyùn",
     "pos": "Tính từ / Danh từ",
     "vn": "may mắn; sự may mắn",
     "hv": "hạnh vận",
     "cum": [
      {
       "zh": "很幸运",
       "py": "hěn xìngyùn",
       "vn": "rất may mắn"
      },
      {
       "zh": "幸运的是",
       "py": "xìngyùn de shì",
       "vn": "điều may mắn là"
      }
     ],
     "vd": [
      {
       "zh": "我很幸运，刚到中国就认识了几个热情的中国朋友。",
       "py": "Wǒ hěn xìngyùn, gāng dào Zhōngguó jiù rènshi le jǐ gè rèqíng de Zhōngguó péngyou.",
       "vn": "Tôi rất may mắn, vừa đến Trung Quốc đã quen được mấy người bạn Trung Quốc nhiệt tình."
      },
      {
       "zh": "我的手机丢了，幸运的是，第二天就找到了。",
       "py": "Wǒ de shǒujī diū le, xìngyùn de shì, dì èr tiān jiù zhǎodào le.",
       "vn": "Điện thoại tôi bị mất, may mắn là hôm sau đã tìm thấy."
      }
     ]
    },
    {
     "i": 10,
     "zh": "幸福",
     "py": "xìngfú",
     "pos": "Tính từ / Danh từ",
     "vn": "hạnh phúc",
     "hv": "hạnh phúc",
     "cum": [
      {
       "zh": "幸福的生活",
       "py": "xìngfú de shēnghuó",
       "vn": "cuộc sống hạnh phúc"
      },
      {
       "zh": "越来越幸福",
       "py": "yuèláiyuè xìngfú",
       "vn": "ngày càng hạnh phúc"
      }
     ],
     "vd": [
      {
       "zh": "随着生活越来越好，老人们也越来越幸福。",
       "py": "Suízhe shēnghuó yuèláiyuè hǎo, lǎorénmen yě yuèláiyuè xìngfú.",
       "vn": "Cùng với cuộc sống ngày càng tốt lên, người già cũng ngày càng hạnh phúc."
      },
      {
       "zh": "他们结婚三十年了，一直过着幸福的生活。",
       "py": "Tāmen jiéhūn sānshí nián le, yìzhí guò zhe xìngfú de shēnghuó.",
       "vn": "Họ cưới nhau ba mươi năm rồi, luôn sống một cuộc sống hạnh phúc."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 11,
     "zh": "尽管",
     "py": "jǐnguǎn",
     "pos": "Liên từ",
     "vn": "mặc dù, tuy",
     "hv": "tận quản",
     "cum": [
      {
       "zh": "尽管如此",
       "py": "jǐnguǎn rúcǐ",
       "vn": "mặc dù vậy"
      },
      {
       "zh": "尽管很累",
       "py": "jǐnguǎn hěn lèi",
       "vn": "mặc dù rất mệt"
      }
     ],
     "vd": [
      {
       "zh": "尽管外边下着大雨，可是来看比赛的人还是很多。",
       "py": "Jǐnguǎn wàibian xià zhe dàyǔ, kěshì lái kàn bǐsài de rén háishi hěn duō.",
       "vn": "Mặc dù bên ngoài đang mưa to nhưng người đến xem trận đấu vẫn rất đông."
      },
      {
       "zh": "尽管很累，她还是把作业写完了才睡觉。",
       "py": "Jǐnguǎn hěn lèi, tā háishi bǎ zuòyè xiěwán le cái shuìjiào.",
       "vn": "Mặc dù rất mệt, cô ấy vẫn làm xong bài tập rồi mới đi ngủ."
      }
     ]
    },
    {
     "i": 19,
     "zh": "实在",
     "py": "shízài",
     "pos": "Tính từ / Phó từ",
     "vn": "thật thà, chân thật; thật sự, quả thật",
     "hv": "thực tại",
     "cum": [
      {
       "zh": "人很实在",
       "py": "rén hěn shízài",
       "vn": "người rất thật thà"
      },
      {
       "zh": "实在没办法",
       "py": "shízài méi bànfǎ",
       "vn": "thật sự hết cách"
      }
     ],
     "vd": [
      {
       "zh": "这件事我实在不知道怎么办，你帮我想想办法吧。",
       "py": "Zhè jiàn shì wǒ shízài bù zhīdao zěnmebàn, nǐ bāng wǒ xiǎngxiang bànfǎ ba.",
       "vn": "Chuyện này tôi thật sự không biết làm thế nào, bạn nghĩ cách giúp tôi với."
      },
      {
       "zh": "他这个人很实在，说过的话一定会做到。",
       "py": "Tā zhège rén hěn shízài, shuō guò de huà yídìng huì zuòdào.",
       "vn": "Anh ấy là người rất thật thà, đã nói là nhất định làm."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 13,
     "zh": "共同",
     "py": "gòngtóng",
     "pos": "Tính từ",
     "vn": "chung; cùng (nhau)",
     "hv": "cộng đồng",
     "cum": [
      {
       "zh": "共同爱好",
       "py": "gòngtóng àihào",
       "vn": "sở thích chung"
      },
      {
       "zh": "共同的朋友",
       "py": "gòngtóng de péngyou",
       "vn": "bạn chung"
      }
     ],
     "vd": [
      {
       "zh": "我们班同学来自不同国家，不过学中文是我们共同的目标。",
       "py": "Wǒmen bān tóngxué láizì bùtóng guójiā, búguò xué Zhōngwén shì wǒmen gòngtóng de mùbiāo.",
       "vn": "Bạn lớp tôi đến từ nhiều nước khác nhau, có điều học tiếng Trung là mục tiêu chung của chúng tôi."
      },
      {
       "zh": "我和他是通过一个共同的朋友认识的。",
       "py": "Wǒ hé tā shì tōngguò yí gè gòngtóng de péngyou rènshi de.",
       "vn": "Tôi và anh ấy quen nhau qua một người bạn chung."
      }
     ]
    },
    {
     "i": 15,
     "zh": "相互",
     "py": "xiānghù",
     "pos": "Phó từ",
     "vn": "lẫn nhau, với nhau",
     "hv": "tương hỗ",
     "cum": [
      {
       "zh": "相互帮助",
       "py": "xiānghù bāngzhù",
       "vn": "giúp đỡ nhau"
      },
      {
       "zh": "相互理解",
       "py": "xiānghù lǐjiě",
       "vn": "thấu hiểu lẫn nhau"
      }
     ],
     "vd": [
      {
       "zh": "同学之间应该相互帮助，相互学习。",
       "py": "Tóngxué zhījiān yīnggāi xiānghù bāngzhù, xiānghù xuéxí.",
       "vn": "Giữa bạn học với nhau nên giúp đỡ nhau, học hỏi lẫn nhau."
      },
      {
       "zh": "邻居之间相互照顾，生活会方便很多。",
       "py": "Línjū zhījiān xiānghù zhàogu, shēnghuó huì fāngbiàn hěn duō.",
       "vn": "Hàng xóm chăm lo cho nhau thì cuộc sống sẽ tiện hơn nhiều."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 16,
     "zh": "理解",
     "py": "lǐjiě",
     "pos": "Động từ",
     "vn": "hiểu, thấu hiểu, thông cảm",
     "hv": "lý giải",
     "cum": [
      {
       "zh": "理解别人",
       "py": "lǐjiě biérén",
       "vn": "thông cảm cho người khác"
      },
      {
       "zh": "能理解",
       "py": "néng lǐjiě",
       "vn": "có thể hiểu"
      }
     ],
     "vd": [
      {
       "zh": "你的心情我很理解，不过别太难过了。",
       "py": "Nǐ de xīnqíng wǒ hěn lǐjiě, búguò bié tài nánguò le.",
       "vn": "Tâm trạng của bạn tôi rất hiểu, có điều đừng buồn quá."
      },
      {
       "zh": "这句话的意思我不太理解，您能再讲一下吗？",
       "py": "Zhè jù huà de yìsi wǒ bú tài lǐjiě, nín néng zài jiǎng yíxià ma?",
       "vn": "Ý của câu này em chưa hiểu lắm, thầy có thể giảng lại một chút không ạ?"
      }
     ]
    },
    {
     "i": 17,
     "zh": "支持",
     "py": "zhīchí",
     "pos": "Động từ",
     "vn": "ủng hộ, hỗ trợ",
     "hv": "chi trì",
     "cum": [
      {
       "zh": "支持你",
       "py": "zhīchí nǐ",
       "vn": "ủng hộ bạn"
      },
      {
       "zh": "家人的支持",
       "py": "jiārén de zhīchí",
       "vn": "sự ủng hộ của gia đình"
      }
     ],
     "vd": [
      {
       "zh": "不管你做什么决定，我们都支持你。",
       "py": "Bùguǎn nǐ zuò shénme juédìng, wǒmen dōu zhīchí nǐ.",
       "vn": "Bất kể bạn quyết định gì, chúng tôi đều ủng hộ bạn."
      },
      {
       "zh": "没有家人的支持，我不可能来中国留学。",
       "py": "Méiyǒu jiārén de zhīchí, wǒ bù kěnéng lái Zhōngguó liúxué.",
       "vn": "Không có sự ủng hộ của gia đình, tôi không thể sang Trung Quốc du học."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 14,
     "zh": "责任",
     "py": "zérèn",
     "pos": "Danh từ",
     "vn": "trách nhiệm",
     "hv": "trách nhiệm",
     "cum": [
      {
       "zh": "责任感",
       "py": "zérèngǎn",
       "vn": "tinh thần trách nhiệm"
      },
      {
       "zh": "有责任",
       "py": "yǒu zérèn",
       "vn": "có trách nhiệm"
      }
     ],
     "vd": [
      {
       "zh": "照顾好孩子是父母的责任。",
       "py": "Zhàogu hǎo háizi shì fùmǔ de zérèn.",
       "vn": "Chăm sóc tốt con cái là trách nhiệm của cha mẹ."
      },
      {
       "zh": "他是个很有责任感的人，交给他的事都做得很好。",
       "py": "Tā shì gè hěn yǒu zérèngǎn de rén, jiāogěi tā de shì dōu zuò de hěn hǎo.",
       "vn": "Anh ấy là người rất có tinh thần trách nhiệm, việc giao cho anh ấy đều làm rất tốt."
      }
     ]
    },
    {
     "i": 21,
     "zh": "负责",
     "py": "fùzé",
     "pos": "Tính từ / Động từ",
     "vn": "có trách nhiệm; phụ trách, chịu trách nhiệm",
     "hv": "phụ trách",
     "cum": [
      {
       "zh": "工作负责",
       "py": "gōngzuò fùzé",
       "vn": "làm việc có trách nhiệm"
      },
      {
       "zh": "负责这个项目",
       "py": "fùzé zhège xiàngmù",
       "vn": "phụ trách dự án này"
      }
     ],
     "vd": [
      {
       "zh": "这次活动由小王负责，有问题可以找他。",
       "py": "Zhè cì huódòng yóu Xiǎo Wáng fùzé, yǒu wèntí kěyǐ zhǎo tā.",
       "vn": "Hoạt động lần này do Tiểu Vương phụ trách, có vấn đề có thể tìm anh ấy."
      },
      {
       "zh": "经理让我负责这个项目，我得好好准备。",
       "py": "Jīnglǐ ràng wǒ fùzé zhège xiàngmù, wǒ de hǎohāo zhǔnbèi.",
       "vn": "Giám đốc giao tôi phụ trách dự án này, tôi phải chuẩn bị thật tốt."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 30,
     "zh": "人生",
     "py": "rénshēng",
     "pos": "Danh từ",
     "vn": "đời người, cuộc đời",
     "hv": "nhân sinh",
     "cum": [
      {
       "zh": "人生目标",
       "py": "rénshēng mùbiāo",
       "vn": "mục tiêu cuộc đời"
      },
      {
       "zh": "人生中",
       "py": "rénshēng zhōng",
       "vn": "trong cuộc đời"
      }
     ],
     "vd": [
      {
       "zh": "上大学是我人生中的一件大事。",
       "py": "Shàng dàxué shì wǒ rénshēng zhōng de yí jiàn dàshì.",
       "vn": "Vào đại học là một việc lớn trong đời tôi."
      },
      {
       "zh": "每个人的人生目标都不一样。",
       "py": "Měi gè rén de rénshēng mùbiāo dōu bù yíyàng.",
       "vn": "Mục tiêu cuộc đời của mỗi người đều không giống nhau."
      }
     ]
    },
    {
     "i": 31,
     "zh": "精彩",
     "py": "jīngcǎi",
     "pos": "Tính từ",
     "vn": "đặc sắc, hấp dẫn, tuyệt vời",
     "hv": "tinh thái",
     "cum": [
      {
       "zh": "精彩的比赛",
       "py": "jīngcǎi de bǐsài",
       "vn": "trận đấu hấp dẫn"
      },
      {
       "zh": "精彩的表演",
       "py": "jīngcǎi de biǎoyǎn",
       "vn": "màn biểu diễn đặc sắc"
      }
     ],
     "vd": [
      {
       "zh": "这场演出太精彩了，可惜你没来，你错过了！",
       "py": "Zhè chǎng yǎnchū tài jīngcǎi le, kěxī nǐ méi lái, nǐ cuòguò le!",
       "vn": "Buổi biểu diễn này đặc sắc quá, tiếc là bạn không đến, bạn bỏ lỡ rồi!"
      },
      {
       "zh": "昨天晚上的足球比赛非常精彩。",
       "py": "Zuótiān wǎnshang de zúqiú bǐsài fēicháng jīngcǎi.",
       "vn": "Trận bóng đá tối qua vô cùng hấp dẫn."
      }
     ]
    }
   ]
  },
  {
   "anh": [
    {
     "src": "/images/hsk4v3/bai-9/anh/nang.webp",
     "w": 640,
     "h": 480,
     "chu": "阳光 · ánh nắng"
    }
   ],
   "tu": [
    {
     "i": 20,
     "zh": "阳光",
     "py": "yángguāng",
     "pos": "Tính từ / Danh từ",
     "vn": "tươi sáng, lạc quan, năng động; ánh nắng",
     "hv": "dương quang",
     "cum": [
      {
       "zh": "阳光很好",
       "py": "yángguāng hěn hǎo",
       "vn": "nắng đẹp"
      },
      {
       "zh": "性格阳光",
       "py": "xìnggé yángguāng",
       "vn": "tính cách tươi sáng"
      }
     ],
     "vd": [
      {
       "zh": "今天阳光很好，我们去公园走走吧。",
       "py": "Jīntiān yángguāng hěn hǎo, wǒmen qù gōngyuán zǒuzou ba.",
       "vn": "Hôm nay nắng đẹp, chúng ta ra công viên đi dạo đi."
      },
      {
       "zh": "他是个性格阳光的男孩儿，每天都笑着。",
       "py": "Tā shì gè xìnggé yángguāng de nánháir, měitiān dōu xiào zhe.",
       "vn": "Cậu ấy là chàng trai tính tình tươi sáng, ngày nào cũng cười."
      }
     ]
    },
    {
     "i": 29,
     "zh": "美好",
     "py": "měihǎo",
     "pos": "Tính từ",
     "vn": "tốt đẹp, đẹp đẽ",
     "hv": "mỹ hảo",
     "cum": [
      {
       "zh": "美好的生活",
       "py": "měihǎo de shēnghuó",
       "vn": "cuộc sống tốt đẹp"
      },
      {
       "zh": "美好的未来",
       "py": "měihǎo de wèilái",
       "vn": "tương lai tươi sáng"
      }
     ],
     "vd": [
      {
       "zh": "大学四年是我人生中最美好的日子。",
       "py": "Dàxué sì nián shì wǒ rénshēng zhōng zuì měihǎo de rìzi.",
       "vn": "Bốn năm đại học là những ngày tháng đẹp nhất trong đời tôi."
      },
      {
       "zh": "只要努力，我们一定会有美好的未来。",
       "py": "Zhǐyào nǔlì, wǒmen yídìng huì yǒu měihǎo de wèilái.",
       "vn": "Chỉ cần cố gắng, chúng ta nhất định sẽ có tương lai tươi sáng."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 23,
     "zh": "此",
     "py": "cǐ",
     "pos": "Đại từ",
     "vn": "này, đây (văn viết, trang trọng)",
     "hv": "thử",
     "cum": [
      {
       "zh": "此次",
       "py": "cǐ cì",
       "vn": "lần này"
      },
      {
       "zh": "此时",
       "py": "cǐshí",
       "vn": "lúc này"
      }
     ],
     "vd": [
      {
       "zh": "此时此刻，我想对大家说一声谢谢。",
       "py": "Cǐshí cǐ kè, wǒ xiǎng duì dàjiā shuō yì shēng xièxie.",
       "vn": "Ngay lúc này đây, tôi muốn nói với mọi người một lời cảm ơn."
      },
      {
       "zh": "此次比赛一共有二十个国家参加。",
       "py": "Cǐ cì bǐsài yígòng yǒu èrshí gè guójiā cānjiā.",
       "vn": "Cuộc thi lần này có tổng cộng hai mươi quốc gia tham gia."
      }
     ]
    },
    {
     "i": 24,
     "zh": "从此",
     "py": "cóngcǐ",
     "pos": "Phó từ",
     "vn": "từ đó, từ nay về sau",
     "hv": "tòng thử",
     "cum": [
      {
       "zh": "从此以后",
       "py": "cóngcǐ yǐhòu",
       "vn": "từ đó về sau"
      },
      {
       "zh": "从此成了朋友",
       "py": "cóngcǐ chéng le péngyou",
       "vn": "từ đó thành bạn"
      }
     ],
     "vd": [
      {
       "zh": "他大学毕业后去了上海，从此我们就很少见面了。",
       "py": "Tā dàxué bìyè hòu qù le Shànghǎi, cóngcǐ wǒmen jiù hěn shǎo jiànmiàn le.",
       "vn": "Tốt nghiệp đại học xong anh ấy đi Thượng Hải, từ đó chúng tôi rất ít gặp nhau."
      },
      {
       "zh": "那次旅行以后，她从此喜欢上了中国菜。",
       "py": "Nà cì lǚxíng yǐhòu, tā cóngcǐ xǐhuan shàng le Zhōngguó cài.",
       "vn": "Sau chuyến du lịch đó, cô ấy từ đó thích món ăn Trung Quốc."
      }
     ]
    }
   ]
  },
  {
   "anh": [
    {
     "src": "/images/hsk4v3/bai-9/anh/nhan-cuoi.webp",
     "w": 720,
     "h": 540,
     "chu": "爱情 · tình yêu"
    }
   ],
   "tu": [
    {
     "i": 25,
     "zh": "产生",
     "py": "chǎnshēng",
     "pos": "Động từ",
     "vn": "nảy sinh, sinh ra",
     "hv": "sản sinh",
     "cum": [
      {
       "zh": "产生兴趣",
       "py": "chǎnshēng xìngqù",
       "vn": "nảy sinh hứng thú"
      },
      {
       "zh": "产生问题",
       "py": "chǎnshēng wèntí",
       "vn": "phát sinh vấn đề"
      }
     ],
     "vd": [
      {
       "zh": "看了这个电影以后，我对中国历史产生了很大的兴趣。",
       "py": "Kàn le zhège diànyǐng yǐhòu, wǒ duì Zhōngguó lìshǐ chǎnshēng le hěn dà de xìngqù.",
       "vn": "Xem bộ phim này xong, tôi nảy sinh hứng thú lớn với lịch sử Trung Quốc."
      },
      {
       "zh": "两个人不常交流，就容易产生问题。",
       "py": "Liǎng gè rén bù cháng jiāoliú, jiù róngyì chǎnshēng wèntí.",
       "vn": "Hai người không thường xuyên trò chuyện thì dễ nảy sinh vấn đề."
      }
     ]
    },
    {
     "i": 26,
     "zh": "爱情",
     "py": "àiqíng",
     "pos": "Danh từ",
     "vn": "tình yêu (đôi lứa)",
     "hv": "ái tình",
     "cum": [
      {
       "zh": "爱情故事",
       "py": "àiqíng gùshi",
       "vn": "chuyện tình yêu"
      },
      {
       "zh": "美好的爱情",
       "py": "měihǎo de àiqíng",
       "vn": "tình yêu đẹp"
      }
     ],
     "vd": [
      {
       "zh": "这是一个关于爱情的电影，很多人看完都感动得哭了。",
       "py": "Zhè shì yí gè guānyú àiqíng de diànyǐng, hěn duō rén kànwán dōu gǎndòng de kū le.",
       "vn": "Đây là bộ phim về tình yêu, nhiều người xem xong cảm động đến phát khóc."
      },
      {
       "zh": "爷爷奶奶的爱情故事，我听了好几遍还想听。",
       "py": "Yéye nǎinai de àiqíng gùshi, wǒ tīng le hǎojǐ biàn hái xiǎng tīng.",
       "vn": "Chuyện tình của ông bà, tôi nghe mấy lần rồi vẫn muốn nghe."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 32,
     "zh": "感情",
     "py": "gǎnqíng",
     "pos": "Danh từ",
     "vn": "tình cảm",
     "hv": "cảm tình",
     "cum": [
      {
       "zh": "感情很好",
       "py": "gǎnqíng hěn hǎo",
       "vn": "tình cảm rất tốt"
      },
      {
       "zh": "感情很深",
       "py": "gǎnqíng hěn shēn",
       "vn": "tình cảm sâu đậm"
      }
     ],
     "vd": [
      {
       "zh": "我们是十年的老朋友了，感情一直很好。",
       "py": "Wǒmen shì shí nián de lǎo péngyou le, gǎnqíng yìzhí hěn hǎo.",
       "vn": "Chúng tôi là bạn cũ mười năm rồi, tình cảm luôn rất tốt."
      },
      {
       "zh": "我和这只小狗有了感情，真不想把它送人。",
       "py": "Wǒ hé zhè zhī xiǎogǒu yǒu le gǎnqíng, zhēn bù xiǎng bǎ tā sòng rén.",
       "vn": "Tôi đã có tình cảm với chú chó nhỏ này, thật không muốn đem cho người khác."
      }
     ]
    },
    {
     "i": 33,
     "zh": "深",
     "py": "shēn",
     "pos": "Tính từ",
     "vn": "sâu; sâu đậm, sâu sắc",
     "hv": "thâm",
     "cum": [
      {
       "zh": "印象很深",
       "py": "yìnxiàng hěn shēn",
       "vn": "ấn tượng sâu sắc"
      },
      {
       "zh": "水很深",
       "py": "shuǐ hěn shēn",
       "vn": "nước rất sâu"
      }
     ],
     "vd": [
      {
       "zh": "这条河很深，小孩子不能在这儿游泳。",
       "py": "Zhè tiáo hé hěn shēn, xiǎoháizi bù néng zài zhèr yóuyǒng.",
       "vn": "Con sông này rất sâu, trẻ con không được bơi ở đây."
      },
      {
       "zh": "那位老师对我的影响很深。",
       "py": "Nà wèi lǎoshī duì wǒ de yǐngxiǎng hěn shēn.",
       "vn": "Người thầy ấy ảnh hưởng đến tôi rất sâu sắc."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 27,
     "zh": "间",
     "py": "jiān",
     "pos": "Danh từ",
     "vn": "giữa (khoảng giữa, quan hệ giữa)",
     "hv": "gian",
     "cum": [
      {
       "zh": "同事间",
       "py": "tóngshì jiān",
       "vn": "giữa đồng nghiệp"
      },
      {
       "zh": "朋友间",
       "py": "péngyou jiān",
       "vn": "giữa bạn bè"
      }
     ],
     "vd": [
      {
       "zh": "朋友间应该相互帮助。",
       "py": "Péngyou jiān yīnggāi xiānghù bāngzhù.",
       "vn": "Giữa bạn bè với nhau nên giúp đỡ lẫn nhau."
      },
      {
       "zh": "同事间有什么问题，最好早点儿说清楚。",
       "py": "Tóngshì jiān yǒu shénme wèntí, zuìhǎo zǎodiǎnr shuō qīngchu.",
       "vn": "Giữa đồng nghiệp có vấn đề gì thì tốt nhất nói rõ sớm."
      }
     ]
    },
    {
     "i": 28,
     "zh": "友情",
     "py": "yǒuqíng",
     "pos": "Danh từ",
     "vn": "tình bạn",
     "hv": "hữu tình",
     "cum": [
      {
       "zh": "美好的友情",
       "py": "měihǎo de yǒuqíng",
       "vn": "tình bạn đẹp"
      },
      {
       "zh": "一份友情",
       "py": "yí fèn yǒuqíng",
       "vn": "một tình bạn"
      }
     ],
     "vd": [
      {
       "zh": "我们从小一起长大，这份友情对我来说特别重要。",
       "py": "Wǒmen cóng xiǎo yìqǐ zhǎngdà, zhè fèn yǒuqíng duì wǒ láishuō tèbié zhòngyào.",
       "vn": "Chúng tôi lớn lên cùng nhau từ nhỏ, tình bạn này đối với tôi đặc biệt quan trọng."
      },
      {
       "zh": "尽管我们很少见面，但是我们的友情一直没变。",
       "py": "Jǐnguǎn wǒmen hěn shǎo jiànmiàn, dànshì wǒmen de yǒuqíng yìzhí méi biàn.",
       "vn": "Mặc dù chúng tôi ít gặp nhau, nhưng tình bạn của chúng tôi vẫn không thay đổi."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 35,
     "zh": "对方",
     "py": "duìfāng",
     "pos": "Danh từ",
     "vn": "đối phương, người kia, bên kia",
     "hv": "đối phương",
     "cum": [
      {
       "zh": "理解对方",
       "py": "lǐjiě duìfāng",
       "vn": "thấu hiểu đối phương"
      },
      {
       "zh": "对方的感受",
       "py": "duìfāng de gǎnshòu",
       "vn": "cảm nhận của người kia"
      }
     ],
     "vd": [
      {
       "zh": "我给她打了好几次电话，可是对方一直没接。",
       "py": "Wǒ gěi tā dǎ le hǎojǐ cì diànhuà, kěshì duìfāng yìzhí méi jiē.",
       "vn": "Tôi gọi cho cô ấy mấy lần liền, nhưng bên kia mãi không nghe máy."
      },
      {
       "zh": "生气的时候，要多想想对方为什么不高兴。",
       "py": "Shēngqì de shíhou, yào duō xiǎngxiang duìfāng wèishénme bù gāoxìng.",
       "vn": "Khi giận, hãy nghĩ nhiều hơn xem vì sao người kia không vui."
      }
     ]
    },
    {
     "i": 36,
     "zh": "感受",
     "py": "gǎnshòu",
     "pos": "Danh từ / Động từ",
     "vn": "cảm nhận, cảm giác; cảm nhận được",
     "hv": "cảm thụ",
     "cum": [
      {
       "zh": "有什么感受",
       "py": "yǒu shénme gǎnshòu",
       "vn": "có cảm nhận gì"
      },
      {
       "zh": "感受到温暖",
       "py": "gǎnshòu dào wēnnuǎn",
       "vn": "cảm nhận được sự ấm áp"
      }
     ],
     "vd": [
      {
       "zh": "来中国以后，我感受到了中国人的热情。",
       "py": "Lái Zhōngguó yǐhòu, wǒ gǎnshòu dào le Zhōngguórén de rèqíng.",
       "vn": "Đến Trung Quốc rồi, tôi cảm nhận được sự nhiệt tình của người Trung Quốc."
      },
      {
       "zh": "第一次一个人出国，你有什么感受？",
       "py": "Dì yí cì yí gè rén chūguó, nǐ yǒu shénme gǎnshòu?",
       "vn": "Lần đầu tiên một mình ra nước ngoài, bạn có cảm nhận gì?"
      }
     ]
    }
   ]
  },
  {
   "anh": [
    {
     "src": "/images/hsk4v3/bai-9/anh/quan-nho.webp",
     "w": 720,
     "h": 540,
     "chu": "经营一家小饭馆 · kinh doanh quán ăn nhỏ"
    }
   ],
   "tu": [
    {
     "i": 34,
     "zh": "经营",
     "py": "jīngyíng",
     "pos": "Động từ",
     "vn": "vun đắp, gây dựng; kinh doanh, quản lý",
     "hv": "kinh doanh",
     "cum": [
      {
       "zh": "经营饭馆",
       "py": "jīngyíng fànguǎn",
       "vn": "kinh doanh quán ăn"
      },
      {
       "zh": "经营家庭",
       "py": "jīngyíng jiātíng",
       "vn": "vun vén gia đình"
      }
     ],
     "vd": [
      {
       "zh": "他爸爸在学校附近经营一家小饭馆。",
       "py": "Tā bàba zài xuéxiào fùjìn jīngyíng yì jiā xiǎo fànguǎn.",
       "vn": "Bố anh ấy kinh doanh một quán ăn nhỏ gần trường."
      },
      {
       "zh": "家庭也需要两个人共同经营。",
       "py": "Jiātíng yě xūyào liǎng gè rén gòngtóng jīngyíng.",
       "vn": "Gia đình cũng cần hai người cùng nhau vun đắp."
      }
     ]
    },
    {
     "i": 38,
     "zh": "日子",
     "py": "rìzi",
     "pos": "Danh từ",
     "vn": "ngày; cuộc sống, ngày tháng",
     "hv": "nhật tử",
     "cum": [
      {
       "zh": "过日子",
       "py": "guò rìzi",
       "vn": "sống, sinh sống"
      },
      {
       "zh": "好日子",
       "py": "hǎo rìzi",
       "vn": "cuộc sống tốt; ngày đẹp"
      }
     ],
     "vd": [
      {
       "zh": "退休以后，爷爷奶奶每天种种花、散散步，日子过得很舒服。",
       "py": "Tuìxiū yǐhòu, yéye nǎinai měitiān zhǒngzhǒng huā, sàn sànbù, rìzi guò de hěn shūfu.",
       "vn": "Sau khi nghỉ hưu, ông bà mỗi ngày trồng hoa, đi dạo, sống rất thoải mái."
      },
      {
       "zh": "今天是我们结婚的日子，我想请大家吃饭。",
       "py": "Jīntiān shì wǒmen jiéhūn de rìzi, wǒ xiǎng qǐng dàjiā chīfàn.",
       "vn": "Hôm nay là ngày cưới của chúng tôi, tôi muốn mời mọi người ăn cơm."
      }
     ]
    }
   ]
  },
  {
   "anh": [],
   "tu": [
    {
     "i": 37,
     "zh": "尤其",
     "py": "yóuqí",
     "pos": "Phó từ",
     "vn": "đặc biệt là, nhất là",
     "hv": "vưu kỳ",
     "cum": [
      {
       "zh": "尤其是",
       "py": "yóuqí shì",
       "vn": "đặc biệt là"
      },
      {
       "zh": "尤其重要",
       "py": "yóuqí zhòngyào",
       "vn": "đặc biệt quan trọng"
      }
     ],
     "vd": [
      {
       "zh": "我喜欢吃中国菜，尤其喜欢吃饺子。",
       "py": "Wǒ xǐhuan chī Zhōngguó cài, yóuqí xǐhuan chī jiǎozi.",
       "vn": "Tôi thích ăn món Trung Quốc, nhất là thích ăn sủi cảo."
      },
      {
       "zh": "这里冬天很冷，尤其是晚上。",
       "py": "Zhèli dōngtiān hěn lěng, yóuqí shì wǎnshang.",
       "vn": "Ở đây mùa đông rất lạnh, nhất là buổi tối."
      }
     ]
    },
    {
     "i": 39,
     "zh": "从来",
     "py": "cónglái",
     "pos": "Phó từ",
     "vn": "từ trước đến nay (luôn / chưa từng)",
     "hv": "tòng lai",
     "cum": [
      {
       "zh": "从来不",
       "py": "cónglái bù",
       "vn": "trước giờ không bao giờ"
      },
      {
       "zh": "从来没……过",
       "py": "cónglái méi…… guò",
       "vn": "chưa từng"
      }
     ],
     "vd": [
      {
       "zh": "他从来不迟到，今天怎么还没来？",
       "py": "Tā cónglái bù chídào, jīntiān zěnme hái méi lái?",
       "vn": "Anh ấy trước giờ chưa bao giờ đến muộn, sao hôm nay vẫn chưa đến?"
      },
      {
       "zh": "我从来没去过长城，明年一定要去一次。",
       "py": "Wǒ cónglái méi qù guò Chángchéng, míngnián yídìng yào qù yí cì.",
       "vn": "Tôi chưa từng đến Trường Thành, năm sau nhất định phải đi một lần."
      }
     ]
    }
   ]
  }
 ],
 "hoiThoai": {
  "kieu": "chat"
 },
 "nguonAnh": [
  {
   "anh": "/images/hsk4v3/bai-9/anh/socola.webp",
   "tacPham": "Chocolate box - Marcolini 01.jpg",
   "tacGia": "M0tty",
   "giayPhep": "CC BY-SA 3.0",
   "giayPhepUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "nguon": "https://commons.wikimedia.org/wiki/File:Chocolate_box_-_Marcolini_01.jpg"
  },
  {
   "anh": "/images/hsk4v3/bai-9/anh/banh-sinh-nhat.webp",
   "tacPham": "Italy - birthday cake with candles 5.jpg",
   "tacGia": "Francesca Cesa Bianchi, Milano",
   "giayPhep": "CC BY-SA 3.0 it",
   "giayPhepUrl": "https://creativecommons.org/licenses/by-sa/3.0/it/",
   "nguon": "https://commons.wikimedia.org/wiki/File:Italy_-_birthday_cake_with_candles_5.jpg"
  },
  {
   "anh": "/images/hsk4v3/bai-9/anh/nhan-cuoi.webp",
   "tacPham": "Wedding rings and roses.jpg",
   "tacGia": "Dako99",
   "giayPhep": "CC BY-SA 3.0",
   "giayPhepUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
   "nguon": "https://commons.wikimedia.org/wiki/File:Wedding_rings_and_roses.jpg"
  },
  {
   "anh": "/images/hsk4v3/bai-9/anh/nang.webp",
   "tacPham": "Sunlight through trees in a spring forest with white flowers.jpg",
   "tacGia": "Muhammadaziz Abdullayev",
   "giayPhep": "CC BY-SA 4.0",
   "giayPhepUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "nguon": "https://commons.wikimedia.org/wiki/File:Sunlight_through_trees_in_a_spring_forest_with_white_flowers.jpg"
  },
  {
   "anh": "/images/hsk4v3/bai-9/anh/quan-nho.webp",
   "tacPham": "China Si-Chuan Restaurant, Amsterdam (2021) 04.jpg",
   "tacGia": "Donald Trung Quoc Don",
   "giayPhep": "CC BY-SA 4.0",
   "giayPhepUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
   "nguon": "https://commons.wikimedia.org/wiki/File:China_Si-Chuan_Restaurant,_Amsterdam_(2021)_04.jpg"
  }
 ]
};
