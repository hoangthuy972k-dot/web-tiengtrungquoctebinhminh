// ══════════════════════════════════════════
// DATA — HSK1 Bài 13: 他在学做中国菜呢。
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "喂",
    "py": "wèi",
    "pos": "Cảm thán từ",
    "vn": "a lô, này",
    "hv": "úy",
    "em": "📞",
    "lesson": 1,
    "ex_zh": "喂，你在做什么呢？",
    "ex_py": "Wèi, nǐ zài zuò shénme ne?",
    "ex_vn": "A lô, anh đang làm gì vậy?",
    "exList": [
      {
        "zh": "喂，你在做什么呢？",
        "py": "Wèi, nǐ zài zuò shénme ne?",
        "vn": "A lô, anh đang làm gì vậy?"
      },
      {
        "zh": "喂，李老师在吗？",
        "py": "Wèi, Lǐ lǎoshī zài ma?",
        "vn": "A lô, cô Lý có ở đó không ạ?"
      }
    ],
    "hanzi": [
      {
        "c": "喂",
        "p": "wèi",
        "type": "左右结构 · Trái-phải",
        "st": 12,
        "ord": "口(khẩu) trái → 畏(biến thể) phải",
        "rad": "口 (khẩu – miệng)",
        "mean": "a lô (đầu dây điện thoại)",
        "tip": "口(miệng) mượn âm 畏 → thán từ dùng để GỌI, đặc biệt khi nghe điện thoại.",
        "cf": "畏 (wèi – \"sợ hãi\")",
        "w": "喂，你好"
      }
    ],
    "colloFull": [
      {
        "zh": "喂，你好",
        "py": "wèi nǐ hǎo",
        "vn": "a lô, xin chào"
      },
      {
        "zh": "喂，是王小姐吗",
        "py": "wèi shì wáng xiǎojiě ma",
        "vn": "a lô, cô Vương phải không"
      },
      {
        "zh": "喂，老师",
        "py": "wèi lǎoshī",
        "vn": "a lô, thầy ạ"
      }
    ],
    "patterns": [
      {
        "s": "喂 + lời chào",
        "m": "Câu mở đầu khi nghe điện thoại: 喂，你好！"
      },
      {
        "s": "喂 chỉ dùng trong điện thoại, không dùng khi gặp mặt"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "A lô, chào bạn! Tôi là Vương Phương.",
        "answer": "喂，你好！我是王方。",
        "answerPy": "Wèi, nǐ hǎo! Wǒ shì Wáng Fāng.",
        "note": "喂 chỉ dùng khi nghe điện thoại.",
        "pair": "喂，……"
      },
      {
        "promptLang": "vi",
        "prompt": "A lô, thầy ạ, bây giờ thầy ở đâu ạ?",
        "answer": "喂，老师，您现在在哪儿？",
        "answerPy": "Wèi, lǎoshī, nín xiànzài zài nǎr?",
        "note": "Gọi người ta trước rồi mới hỏi.",
        "pair": "在哪儿？"
      }
    ]
  },
  {
    "n": 2,
    "zh": "也",
    "py": "yě",
    "pos": "Phó từ",
    "vn": "cũng",
    "hv": "dã",
    "em": "➕",
    "lesson": 1,
    "ex_zh": "大卫也在看书吗？",
    "ex_py": "Dàwèi yě zài kàn shū ma?",
    "ex_vn": "David cũng đang đọc sách à?",
    "exList": [
      {
        "zh": "大卫也在看书吗？",
        "py": "Dàwèi yě zài kàn shū ma?",
        "vn": "David cũng đang đọc sách à?"
      },
      {
        "zh": "我也是学生。",
        "py": "Wǒ yě shì xuésheng.",
        "vn": "Tôi cũng là học sinh."
      }
    ],
    "hanzi": [
      {
        "c": "也",
        "p": "yě",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "乛→𠃊→乙",
        "rad": "乙 (ất)",
        "mean": "cũng",
        "tip": "Chữ cổ vốn chỉ hình cái bình đựng nước, nay dùng làm phó từ \"CŨNG\".",
        "cf": "心 (xīn – \"tim\")",
        "w": "也在看书 / 我也是"
      }
    ],
    "colloFull": [
      {
        "zh": "也是",
        "py": "yě shì",
        "vn": "cũng là"
      },
      {
        "zh": "也去",
        "py": "yě qù",
        "vn": "cũng đi"
      },
      {
        "zh": "也很好",
        "py": "yě hěn hǎo",
        "vn": "cũng rất tốt"
      },
      {
        "zh": "也喜欢",
        "py": "yě xǐhuan",
        "vn": "cũng thích"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 也 + động từ / tính từ",
        "m": "也 đứng TRƯỚC động từ, SAU chủ ngữ"
      },
      {
        "s": "✗ 也我去 → ✓ 我也去"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi cũng là học sinh.",
        "answer": "我也是学生。",
        "answerPy": "Wǒ yě shì xuésheng.",
        "note": "也 đứng sau chủ ngữ, trước động từ.",
        "pair": "也 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Cô ấy cũng thích xem tivi.",
        "answer": "她也喜欢看电视。",
        "answerPy": "Tā yě xǐhuan kàn diànshì.",
        "note": "Không nói 也她喜欢.",
        "pair": "也 + V"
      }
    ]
  },
  {
    "n": 3,
    "zh": "学习",
    "py": "xuéxí",
    "pos": "Động từ",
    "vn": "học, học tập",
    "hv": "học tập",
    "em": "📖",
    "lesson": 1,
    "ex_zh": "我在学习汉语。",
    "ex_py": "Wǒ zài xuéxí Hànyǔ.",
    "ex_vn": "Tôi đang học tiếng Trung.",
    "exList": [
      {
        "zh": "我在学习汉语。",
        "py": "Wǒ zài xuéxí Hànyǔ.",
        "vn": "Tôi đang học tiếng Trung."
      },
      {
        "zh": "你在哪儿学习汉语？",
        "py": "Nǐ zài nǎr xuéxí Hànyǔ?",
        "vn": "Bạn học tiếng Trung ở đâu?"
      }
    ],
    "hanzi": [
      {
        "c": "习",
        "p": "xí",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "𠃌→乙→丨(biến thể)",
        "rad": "乙 (ất, biến thể)",
        "mean": "học tập, luyện tập",
        "tip": "Hình đôi cánh chim non tập bay lặp đi lặp lại → LUYỆN TẬP, HỌC TẬP. (学 đã học ở Bài 3)",
        "cf": "羽 (yǔ – \"lông vũ\", chữ gốc\")",
        "w": "学习汉语"
      }
    ],
    "colloFull": [
      {
        "zh": "学习汉语",
        "py": "xuéxí Hànyǔ",
        "vn": "học tiếng Trung"
      },
      {
        "zh": "在学校学习",
        "py": "zài xuéxiào xuéxí",
        "vn": "học ở trường"
      },
      {
        "zh": "学习汉字",
        "py": "xuéxí Hànzì",
        "vn": "học chữ Hán"
      },
      {
        "zh": "喜欢学习",
        "py": "xǐhuan xuéxí",
        "vn": "thích học"
      }
    ],
    "patterns": [
      {
        "s": "学习 + môn học",
        "m": "Học cái gì: 学习汉语"
      },
      {
        "s": "学 + 习",
        "m": "Học (学) rồi ôn đi ôn lại (习)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi học tiếng Trung ở trường.",
        "answer": "我在学校学习汉语。",
        "answerPy": "Wǒ zài xuéxiào xuéxí Hànyǔ.",
        "note": "Nơi chốn đứng trước động từ.",
        "pair": "在……学习"
      },
      {
        "promptLang": "vi",
        "prompt": "Sáng nay bạn học gì?",
        "answer": "今天上午你学习什么？",
        "answerPy": "Jīntiān shàngwǔ nǐ xuéxí shénme?",
        "note": "今天上午 đứng đầu câu.",
        "pair": "……什么？"
      }
    ]
  },
  {
    "n": 4,
    "zh": "上午",
    "py": "shàngwǔ",
    "pos": "Danh từ",
    "vn": "buổi sáng",
    "hv": "thượng ngọ",
    "em": "🌅",
    "lesson": 1,
    "ex_zh": "昨天上午你在做什么呢？",
    "ex_py": "Zuótiān shàngwǔ nǐ zài zuò shénme ne?",
    "ex_vn": "Chị làm gì vào sáng hôm qua vậy?",
    "exList": [
      {
        "zh": "昨天上午你在做什么呢？",
        "py": "Zuótiān shàngwǔ nǐ zài zuò shénme ne?",
        "vn": "Chị làm gì vào sáng hôm qua vậy?"
      },
      {
        "zh": "我上午在家，下午去学校。",
        "py": "Wǒ shàngwǔ zài jiā, xiàwǔ qù xuéxiào.",
        "vn": "Buổi sáng tôi ở nhà, buổi chiều đến trường."
      }
    ],
    "hanzi": [],
    "colloFull": [
      {
        "zh": "今天上午",
        "py": "jīntiān shàngwǔ",
        "vn": "sáng nay"
      },
      {
        "zh": "明天上午",
        "py": "míngtiān shàngwǔ",
        "vn": "sáng mai"
      },
      {
        "zh": "上午学习",
        "py": "shàngwǔ xuéxí",
        "vn": "sáng học bài"
      },
      {
        "zh": "上午十点",
        "py": "shàngwǔ shí diǎn",
        "vn": "mười giờ sáng"
      }
    ],
    "patterns": [
      {
        "s": "ngày + 上午",
        "m": "Ghép với 今天, 明天, 昨天"
      },
      {
        "s": "上午 · 中午 · 下午 — ba buổi trong ngày"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sáng mai tôi đi bệnh viện.",
        "answer": "明天上午我去医院。",
        "answerPy": "Míngtiān shàngwǔ wǒ qù yīyuàn.",
        "note": "明天上午 — sáng mai.",
        "pair": "……上午……"
      },
      {
        "promptLang": "vi",
        "prompt": "Mười giờ sáng tôi gọi điện cho bạn.",
        "answer": "上午十点我给你打电话。",
        "answerPy": "Shàngwǔ shí diǎn wǒ gěi nǐ dǎ diànhuà.",
        "note": "Thời gian đứng đầu, rồi mới đến 给.",
        "pair": "给……打电话"
      }
    ]
  },
  {
    "n": 5,
    "zh": "睡觉",
    "py": "shuì jiào",
    "pos": "Động từ",
    "vn": "ngủ",
    "hv": "thụy giác",
    "em": "😴",
    "lesson": 2,
    "ex_zh": "我在睡觉呢。",
    "ex_py": "Wǒ zài shuì jiào ne.",
    "ex_vn": "Tôi đang ngủ.",
    "exList": [
      {
        "zh": "我在睡觉呢。",
        "py": "Wǒ zài shuì jiào ne.",
        "vn": "Tôi đang ngủ."
      },
      {
        "zh": "我十点睡觉。",
        "py": "Wǒ shí diǎn shuì jiào.",
        "vn": "Tôi đi ngủ lúc 10 giờ."
      }
    ],
    "hanzi": [
      {
        "c": "睡",
        "p": "shuì",
        "type": "左右结构 · Trái-phải",
        "st": 13,
        "ord": "目(mục) trái → 垂(thùy) phải",
        "rad": "目 (mục – mắt)",
        "mean": "ngủ",
        "tip": "目(mắt) + 垂(rủ xuống) → mắt rủ xuống khép lại = NGỦ.",
        "cf": "垂 (chuí – \"rủ xuống\")",
        "w": "睡觉"
      },
      {
        "c": "觉",
        "p": "jiào",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "冖 trên → 见(kiến) dưới",
        "rad": "见 (kiến – nhìn thấy)",
        "mean": "ngủ (trong 睡觉)",
        "tip": "冖(nhắm mắt che lại) + 见(nhìn) → khi ngủ mắt nhắm lại không còn nhìn thấy gì.",
        "cf": "学 (xué – \"học\", đã học Bài 3, phần trên gần giống\")",
        "w": "睡觉"
      }
    ],
    "colloFull": [
      {
        "zh": "去睡觉",
        "py": "qù shuì jiào",
        "vn": "đi ngủ"
      },
      {
        "zh": "睡觉前",
        "py": "shuì jiào qián",
        "vn": "trước khi ngủ"
      },
      {
        "zh": "想睡觉",
        "py": "xiǎng shuì jiào",
        "vn": "muốn ngủ"
      },
      {
        "zh": "几点睡觉",
        "py": "jǐ diǎn shuì jiào",
        "vn": "mấy giờ ngủ"
      }
    ],
    "patterns": [
      {
        "s": "几点 + 睡觉",
        "m": "Mấy giờ đi ngủ"
      },
      {
        "s": "睡 + 觉",
        "m": "睡觉 gồm hai chữ, nghĩa là ngủ một giấc"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mấy giờ bạn đi ngủ?",
        "answer": "你几点睡觉？",
        "answerPy": "Nǐ jǐ diǎn shuì jiào?",
        "note": "睡觉 — đi ngủ.",
        "pair": "几点……？"
      },
      {
        "promptLang": "vi",
        "prompt": "Trước khi ngủ tôi thích đọc sách.",
        "answer": "睡觉前我喜欢看书。",
        "answerPy": "Shuì jiào qián wǒ xǐhuan kàn shū.",
        "note": "động từ + 前 — trước khi làm gì.",
        "pair": "……前"
      }
    ]
  },
  {
    "n": 6,
    "zh": "电视",
    "py": "diànshì",
    "pos": "Danh từ",
    "vn": "tivi",
    "hv": "điện thị",
    "em": "📺",
    "lesson": 2,
    "ex_zh": "我在家看电视呢。",
    "ex_py": "Wǒ zài jiā kàn diànshì ne.",
    "ex_vn": "Tôi xem tivi ở nhà.",
    "exList": [
      {
        "zh": "我在家看电视呢。",
        "py": "Wǒ zài jiā kàn diànshì ne.",
        "vn": "Tôi xem tivi ở nhà."
      },
      {
        "zh": "爸爸在看电视呢。",
        "py": "Bàba zài kàn diànshì ne.",
        "vn": "Bố đang xem tivi."
      }
    ],
    "hanzi": [
      {
        "c": "视",
        "p": "shì",
        "type": "左右结构 · Trái-phải",
        "st": 8,
        "ord": "礻(biến thể) trái → 见(kiến) phải",
        "rad": "见 (kiến – nhìn thấy)",
        "mean": "xem, nhìn",
        "tip": "礻(biểu thị điều thiêng liêng) + 见(nhìn) → chăm chú NHÌN, XEM. (电 đã học ở Bài 10)",
        "cf": "现 (xiàn – \"hiện tại\", đã học Bài 11\")",
        "w": "电视 / 看电视"
      }
    ],
    "colloFull": [
      {
        "zh": "看电视",
        "py": "kàn diànshì",
        "vn": "xem tivi"
      },
      {
        "zh": "一个电视",
        "py": "yí gè diànshì",
        "vn": "một cái tivi"
      },
      {
        "zh": "电视里",
        "py": "diànshì li",
        "vn": "trong tivi"
      },
      {
        "zh": "喜欢看电视",
        "py": "xǐhuan kàn diànshì",
        "vn": "thích xem tivi"
      }
    ],
    "patterns": [
      {
        "s": "看 + 电视",
        "m": "Xem tivi — dùng 看"
      },
      {
        "s": "电视 · 电影 · 电脑 — ba từ đều bắt đầu bằng 电"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay tôi không xem tivi.",
        "answer": "今天我不看电视。",
        "answerPy": "Jīntiān wǒ bú kàn diànshì.",
        "note": "看电视 — xem tivi.",
        "pair": "不 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Con trai tôi rất thích xem tivi.",
        "answer": "我儿子很喜欢看电视。",
        "answerPy": "Wǒ érzi hěn xǐhuan kàn diànshì.",
        "note": "喜欢 + động từ — thích làm gì.",
        "pair": "喜欢 + V"
      }
    ]
  },
  {
    "n": 7,
    "zh": "喜欢",
    "py": "xǐhuan",
    "pos": "Động từ",
    "vn": "thích, ưa thích",
    "hv": "hỉ hoan",
    "em": "😊",
    "lesson": 2,
    "ex_zh": "你喜欢看电视吗？",
    "ex_py": "Nǐ xǐhuan kàn diànshì ma?",
    "ex_vn": "Chị có thích xem tivi không?",
    "exList": [
      {
        "zh": "你喜欢看电视吗？",
        "py": "Nǐ xǐhuan kàn diànshì ma?",
        "vn": "Chị có thích xem tivi không?"
      },
      {
        "zh": "我喜欢喝茶。",
        "py": "Wǒ xǐhuan hē chá.",
        "vn": "Tôi thích uống trà."
      }
    ],
    "hanzi": [
      {
        "c": "喜",
        "p": "xǐ",
        "type": "上下结构 · Trên-dưới",
        "st": 12,
        "ord": "壴(biến thể) trên → 口(khẩu) dưới",
        "rad": "口 (khẩu – miệng)",
        "mean": "vui, thích",
        "tip": "壴(trống nhạc) + 口(miệng cười) → nghe nhạc vui miệng cười = VUI THÍCH.",
        "cf": "嘉 (jiā – \"tốt đẹp\")",
        "w": "喜欢"
      },
      {
        "c": "欢",
        "p": "huān",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "又(biến thể) trái → 欠(khiếm) phải",
        "rad": "欠 (khiếm – thiếu, ngáp)",
        "mean": "vui mừng",
        "tip": "又(bàn tay, lặp lại) + 欠(mở miệng) → cười nói VUI VẺ.",
        "cf": "次 (cì – \"lần\")",
        "w": "喜欢"
      }
    ],
    "colloFull": [
      {
        "zh": "喜欢学习",
        "py": "xǐhuan xuéxí",
        "vn": "thích học"
      },
      {
        "zh": "喜欢看电视",
        "py": "xǐhuan kàn diànshì",
        "vn": "thích xem tivi"
      },
      {
        "zh": "很喜欢",
        "py": "hěn xǐhuan",
        "vn": "rất thích"
      },
      {
        "zh": "不喜欢",
        "py": "bù xǐhuan",
        "vn": "không thích"
      }
    ],
    "patterns": [
      {
        "s": "喜欢 + danh từ / động từ",
        "m": "Thích cái gì, thích làm gì"
      },
      {
        "s": "喜欢 (thích) nhẹ hơn 爱 (yêu, thành thói quen — bài 12)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi thích học tiếng Trung.",
        "answer": "我喜欢学习汉语。",
        "answerPy": "Wǒ xǐhuan xuéxí Hànyǔ.",
        "note": "喜欢 nhẹ hơn 爱.",
        "pair": "喜欢 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Cô ấy không thích uống trà.",
        "answer": "她不喜欢喝茶。",
        "answerPy": "Tā bù xǐhuan hē chá.",
        "note": "不喜欢 — không thích.",
        "pair": "不 + V"
      }
    ]
  },
  {
    "n": 8,
    "zh": "给",
    "py": "gěi",
    "pos": "Giới từ",
    "vn": "cho, hướng về",
    "hv": "cấp",
    "em": "🎁",
    "lesson": 3,
    "ex_zh": "我现在给她打电话。",
    "ex_py": "Wǒ xiànzài gěi tā dǎ diànhuà.",
    "ex_vn": "Bây giờ tôi gọi điện cho cô ấy đây.",
    "exList": [
      {
        "zh": "我现在给她打电话。",
        "py": "Wǒ xiànzài gěi tā dǎ diànhuà.",
        "vn": "Bây giờ tôi gọi điện cho cô ấy đây."
      },
      {
        "zh": "我给妈妈打电话。",
        "py": "Wǒ gěi māma dǎ diànhuà.",
        "vn": "Tôi gọi điện cho mẹ."
      }
    ],
    "hanzi": [
      {
        "c": "给",
        "p": "gěi",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "纟(mịch) trái → 合(hợp) phải",
        "rad": "纟 (mịch – tơ, sợi)",
        "mean": "cho, hướng về",
        "tip": "纟(sợi tơ, buộc quà) + 合(hợp lại, trao) → trao CHO, dành CHO ai đó.",
        "cf": "合 (hé – \"hợp\")",
        "w": "给她打电话"
      }
    ],
    "colloFull": [
      {
        "zh": "给我打电话",
        "py": "gěi wǒ dǎ diànhuà",
        "vn": "gọi điện cho tôi"
      },
      {
        "zh": "给妈妈打电话",
        "py": "gěi māma dǎ diànhuà",
        "vn": "gọi điện cho mẹ"
      },
      {
        "zh": "给你",
        "py": "gěi nǐ",
        "vn": "cho bạn"
      },
      {
        "zh": "给老师",
        "py": "gěi lǎoshī",
        "vn": "cho thầy"
      }
    ],
    "patterns": [
      {
        "s": "给 + người + động từ",
        "m": "Làm gì cho ai — 给 đứng TRƯỚC động từ"
      },
      {
        "s": "✗ 打电话给我 → ✓ 给我打电话"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Buổi trưa mẹ tôi gọi điện cho tôi.",
        "answer": "中午我妈妈给我打电话。",
        "answerPy": "Zhōngwǔ wǒ māma gěi wǒ dǎ diànhuà.",
        "note": "给 đứng trước động từ, không đứng sau.",
        "pair": "给……打电话"
      },
      {
        "promptLang": "vi",
        "prompt": "Quyển sách này cho bạn.",
        "answer": "这本书给你。",
        "answerPy": "Zhè běn shū gěi nǐ.",
        "note": "Ở đây 给 mang nghĩa đưa cho.",
        "pair": "给 + người"
      }
    ]
  },
  {
    "n": 9,
    "zh": "打电话",
    "py": "dǎ diànhuà",
    "pos": "Động từ",
    "vn": "gọi điện thoại",
    "hv": "đả điện thoại",
    "em": "☎️",
    "lesson": 3,
    "ex_zh": "我现在给她打电话。",
    "ex_py": "Wǒ xiànzài gěi tā dǎ diànhuà.",
    "ex_vn": "Bây giờ tôi gọi điện cho cô ấy đây.",
    "exList": [
      {
        "zh": "我现在给她打电话。",
        "py": "Wǒ xiànzài gěi tā dǎ diànhuà.",
        "vn": "Bây giờ tôi gọi điện cho cô ấy đây."
      },
      {
        "zh": "明天给我打电话吧。",
        "py": "Míngtiān gěi wǒ dǎ diànhuà ba.",
        "vn": "Ngày mai gọi điện cho tôi nhé."
      }
    ],
    "hanzi": [
      {
        "c": "打",
        "p": "dǎ",
        "type": "左右结构 · Trái-phải",
        "st": 5,
        "ord": "扌(thủ) trái → 丁(đinh) phải",
        "rad": "扌 (thủ – tay, biến thể)",
        "mean": "đánh, gọi (điện thoại)",
        "tip": "扌(tay) + 丁(cái đinh) → dùng tay tác động vào vật → mở rộng \"打电话\" = bấm máy GỌI ĐIỆN.",
        "cf": "订 (dìng – \"đặt hàng\")",
        "w": "打电话"
      },
      {
        "c": "话",
        "p": "huà",
        "type": "左右结构 · Trái-phải",
        "st": 8,
        "ord": "讠(ngôn) trái → 舌(thiệt) phải",
        "rad": "讠 (ngôn – lời nói)",
        "mean": "lời nói, chuyện",
        "tip": "讠(lời nói) + 舌(lưỡi, cơ quan phát âm) → LỜI NÓI, câu CHUYỆN.",
        "cf": "活 (huó – \"sống\")",
        "w": "电话 / 打电话"
      }
    ],
    "colloFull": [
      {
        "zh": "给我打电话",
        "py": "gěi wǒ dǎ diànhuà",
        "vn": "gọi điện cho tôi"
      },
      {
        "zh": "打电话回家",
        "py": "dǎ diànhuà huí jiā",
        "vn": "gọi điện về nhà"
      },
      {
        "zh": "想打电话",
        "py": "xiǎng dǎ diànhuà",
        "vn": "muốn gọi điện"
      },
      {
        "zh": "几点打电话",
        "py": "jǐ diǎn dǎ diànhuà",
        "vn": "mấy giờ gọi điện"
      }
    ],
    "patterns": [
      {
        "s": "给 + người + 打电话",
        "m": "Gọi điện cho ai"
      },
      {
        "s": "打 + 电话",
        "m": "Gọi điện dùng động từ 打, không dùng 做"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn gọi điện cho thầy.",
        "answer": "我想给老师打电话。",
        "answerPy": "Wǒ xiǎng gěi lǎoshī dǎ diànhuà.",
        "note": "Gọi điện dùng động từ 打.",
        "pair": "给……打电话"
      },
      {
        "promptLang": "vi",
        "prompt": "Mấy giờ bạn gọi điện về nhà?",
        "answer": "你几点打电话回家？",
        "answerPy": "Nǐ jǐ diǎn dǎ diànhuà huí jiā?",
        "note": "打电话回家 — gọi điện về nhà.",
        "pair": "几点……？"
      }
    ]
  },
  {
    "n": 10,
    "zh": "吧",
    "py": "ba",
    "pos": "Trợ từ",
    "vn": "trợ từ ngữ khí (làm dịu giọng, đề nghị)",
    "hv": "ba",
    "em": "💬",
    "lesson": 3,
    "ex_zh": "你下午打吧。",
    "ex_py": "Nǐ xiàwǔ dǎ ba.",
    "ex_vn": "Buổi chiều anh hãy gọi.",
    "exList": [
      {
        "zh": "你下午打吧。",
        "py": "Nǐ xiàwǔ dǎ ba.",
        "vn": "Buổi chiều anh hãy gọi."
      },
      {
        "zh": "我们去看电影吧！",
        "py": "Wǒmen qù kàn diànyǐng ba!",
        "vn": "Chúng mình đi xem phim đi!"
      }
    ],
    "hanzi": [
      {
        "c": "吧",
        "p": "ba",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "口(khẩu) trái → 巴(ba) phải",
        "rad": "口 (khẩu – miệng)",
        "mean": "trợ từ ngữ khí",
        "tip": "口(miệng) mượn âm 巴 → trợ từ đặt cuối câu làm giọng nói nhẹ nhàng hơn, mang tính đề nghị.",
        "cf": "爸 (bà – \"cha\", đã học Bài 9, cũng mượn âm 巴\")",
        "w": "你下午打吧"
      }
    ],
    "colloFull": [
      {
        "zh": "我们去吧",
        "py": "wǒmen qù ba",
        "vn": "chúng ta đi nhé"
      },
      {
        "zh": "你说吧",
        "py": "nǐ shuō ba",
        "vn": "bạn nói đi"
      },
      {
        "zh": "好吧",
        "py": "hǎo ba",
        "vn": "thôi được"
      },
      {
        "zh": "回家吧",
        "py": "huí jiā ba",
        "vn": "về nhà thôi"
      }
    ],
    "patterns": [
      {
        "s": "câu + 吧",
        "m": "Làm dịu giọng, thành lời đề nghị: 我们去吧"
      },
      {
        "s": "吧 (đề nghị nhẹ nhàng) ≠ 吗 (câu hỏi)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chúng ta cùng đi xem phim nhé.",
        "answer": "我们去看电影吧。",
        "answerPy": "Wǒmen qù kàn diànyǐng ba.",
        "note": "吧 làm lời đề nghị nghe nhẹ nhàng hơn.",
        "pair": "……吧"
      },
      {
        "promptLang": "vi",
        "prompt": "Mưa rồi, về nhà thôi.",
        "answer": "下雨了，回家吧。",
        "answerPy": "Xià yǔ le, huí jiā ba.",
        "note": "吧 khác 吗: 吧 là đề nghị, 吗 là câu hỏi.",
        "pair": "……吧"
      }
    ]
  }
];

const wuData = [
  {img:'📞',label:'喂',py:'wèi',letter:'A'},
  {img:'😴',label:'睡觉',py:'shuì jiào',letter:'B'},
  {img:'📺',label:'电视',py:'diànshì',letter:'C'},
  {img:'😊',label:'喜欢',py:'xǐhuan',letter:'D'},
  {img:'☎️',label:'打电话',py:'dǎ diànhuà',letter:'E'},
  {img:'📖',label:'学习',py:'xuéxí',letter:'F'},
];

var dialogData = [
  {scene:'Gọi điện thoại · Hỏi đang làm gì',
   lines:[
     {sp:0,zh:'喂，你在做什么呢？',py:'Wèi, nǐ zài zuò shénme ne?',vn:'A lô, anh đang làm gì vậy?'},
     {sp:1,zh:'我在看书呢。',py:'Wǒ zài kàn shū ne.',vn:'Tôi đang đọc sách.'},
     {sp:0,zh:'大卫也在看书吗？',py:'Dàwèi yě zài kàn shū ma?',vn:'David cũng đang đọc sách à?'},
     {sp:1,zh:'他没看书，他在学做中国菜呢。',py:'Tā méi kàn shū, tā zài xué zuò Zhōngguó cài ne.',vn:'Không phải, anh ấy đang học nấu món ăn Trung Quốc.'},
   ]},
  {scene:'Ở quán cà phê · Hoạt động hôm qua',
   lines:[
     {sp:0,zh:'昨天上午你在做什么呢？',py:'Zuótiān shàngwǔ nǐ zài zuò shénme ne?',vn:'Chị làm gì vào sáng hôm qua vậy?'},
     {sp:1,zh:'我在睡觉呢。你呢？',py:'Wǒ zài shuì jiào ne. Nǐ ne?',vn:'Tôi ngủ. Còn cô thì sao?'},
     {sp:0,zh:'我在家看电视呢。你喜欢看电视吗？',py:'Wǒ zài jiā kàn diànshì ne. Nǐ xǐhuan kàn diànshì ma?',vn:'Tôi xem tivi ở nhà. Chị có thích xem tivi không?'},
     {sp:1,zh:'我不喜欢看电视，我喜欢看电影。',py:'Wǒ bù xǐhuan kàn diànshì, wǒ xǐhuan kàn diànyǐng.',vn:'Không, tôi thích xem phim.'},
   ]},
  {scene:'Trong văn phòng của trường · Gọi điện tìm cô giáo',
   lines:[
     {sp:0,zh:'82304155，这是李老师的电话吗？',py:'Bā èr sān líng sì yāo wǔ wǔ, zhè shì Lǐ lǎoshī de diànhuà ma?',vn:'82304155, đây là số điện thoại của cô Lý phải không?'},
     {sp:1,zh:'不是。她的电话是82304156。',py:'Bú shì. Tā de diànhuà shì bā èr sān líng sì yāo wǔ liù.',vn:'Không phải. Số của cô ấy là 82304156.'},
     {sp:0,zh:'好，我现在给她打电话。',py:'Hǎo, wǒ xiànzài gěi tā dǎ diànhuà.',vn:'Được, bây giờ tôi gọi điện cho cô ấy đây.'},
     {sp:1,zh:'她在工作呢，你下午打吧。',py:'Tā zài gōngzuò ne, nǐ xiàwǔ dǎ ba.',vn:'Cô ấy đang làm việc, buổi chiều anh hãy gọi.'},
   ]},
];

// Điền từ — mỗi câu một tình huống mới: gọi điện (喂, 给…打电话), đang làm gì (在…呢), 也, 喜欢, 吧
var fillData = [
  {pre:'Bạn gọi điện cho Vương Phương, đầu dây bên kia vừa nhấc máy. Bạn nói: “',blank:'喂',post:'，是王方吗？”',hint:'(a lô)',ans:'喂',exp:'Mở đầu cuộc gọi điện thoại nói 喂 (a lô); gặp mặt trực tiếp thì không dùng 喂.'},
  {pre:'Bạn cùng phòng khoe: “我有一个中国朋友。” Bạn cũng có, bạn nói: “我',blank:'也',post:'有，他在北京工作。”',hint:'(cũng)',ans:'也',exp:'也 đứng sau chủ ngữ, trước động từ: 我也有 = tôi cũng có; không nói 也我有.'},
  {pre:'Hàng xóm hỏi con trai bạn đâu. Bạn đáp: “我儿子在学校',blank:'学习',post:'呢。”',hint:'(học)',ans:'学习',exp:'学习 = học (động từ), 学校 = trường học; 在学校学习呢 = đang học ở trường.'},
  {pre:'Bạn kể về lịch học của hai anh em: “我们',blank:'上午',post:'去学校，中午回家吃饭。”',hint:'(buổi sáng)',ans:'上午',exp:'上午 = buổi sáng; thời gian đặt trước động từ, không nói 我们去学校上午.'},
  {pre:'Bé Na sốt nhẹ, mẹ đặt bé lên giường và nói: “你',blank:'睡觉',post:'吧，妈妈在这儿。”',hint:'(ngủ)',ans:'睡觉',exp:'睡觉 = ngủ; động từ + 吧 ở cuối câu là lời khuyên nhẹ nhàng (ngủ đi con).'},
  {pre:'Bạn đến nhà bạn, thấy bố bạn ấy ngồi trên ghế, mắt nhìn màn hình tivi: “你爸爸坐在椅子上看',blank:'电视',post:'呢。”',hint:'(tivi)',ans:'电视',exp:'看电视 = xem tivi; 坐在椅子上 + 看电视呢 = đang ngồi trên ghế xem tivi.'},
  {pre:'Bạn muốn mua quà cho mẹ của bạn mình, bạn hỏi: “你妈妈',blank:'喜欢',post:'喝什么茶？”',hint:'(thích)',ans:'喜欢',exp:'喜欢 + động từ + tân ngữ = thích làm gì: 喜欢喝茶; câu có 什么 thì không thêm 吗.'},
  {pre:'Mẹ bạn làm ở bệnh viện, trưa nào bạn cũng gọi cho mẹ: “妈妈在医院工作，我中午',blank:'给',post:'她打电话。”',hint:'(cho — chỉ người nhận)',ans:'给',exp:'给 + người + 打电话 = gọi điện cho ai; 给她 đứng trước 打电话, khác thứ tự tiếng Việt “gọi cho cô ấy”.'},
  {pre:'Các bạn đến trường tìm cô Lý nhưng cô không có ở đó: “李老师不在学校，我们给她',blank:'打电话',post:'吧。”',hint:'(gọi điện thoại)',ans:'打电话',exp:'打电话 = gọi điện thoại; 我们给她打电话吧 = mình gọi điện cho cô ấy đi.'},
  {pre:'Bạn gọi cho bạn thân, bạn ấy nói đang nấu ăn và mời bạn đến: “我',blank:'在',post:'做中国菜呢，你来我家吃饭吧！”',hint:'(đang)',ans:'在',exp:'在 + động từ (+ 呢) = đang làm gì; 在 đứng ngay trước động từ 做.'},
  {pre:'Bạn nhắn tin cho bố: con mèo đang ngủ dưới gầm ghế. “小猫在椅子下面睡觉',blank:'呢',post:'。”',hint:'(trợ từ cuối câu — đang)',ans:'呢',exp:'呢 cuối câu trần thuật nhấn mạnh việc đang diễn ra: …睡觉呢; không dùng 吗 vì đây không phải câu hỏi.'},
];

// Sắp xếp — câu mới, mỗi câu một điểm ngữ pháp
var sortData = [
  {words:['你','在','给','谁','打电话','呢','？'],ans:'你在给谁打电话呢？',audio:'你在给谁打电话呢？'},
  {words:['大卫','也','喜欢','吃','中国','菜','。'],ans:'大卫也喜欢吃中国菜。',audio:'大卫也喜欢吃中国菜。'},
  {words:['星期六','上午','我们','去','商店','买','杯子','吧','。'],ans:'星期六上午我们去商店买杯子吧。',audio:'星期六上午我们去商店买杯子吧。',alt:['我们星期六上午去商店买杯子吧。']},
  {words:['喂','，','王','小姐','在','家','吗','？'],ans:'喂，王小姐在家吗？',audio:'喂，王小姐在家吗？'},
  {words:['爸爸','没有','看','电视','，','他','在','睡觉','呢','。'],ans:'爸爸没有看电视，他在睡觉呢。',audio:'爸爸没有看电视，他在睡觉呢。'},
  {words:['我','女儿','很','喜欢','学习','汉语','。'],ans:'我女儿很喜欢学习汉语。',audio:'我女儿很喜欢学习汉语。'},
];

// Nối — câu hỏi ↔ câu trả lời (mỗi câu trả lời chỉ hợp với một câu hỏi)
var matchData = [
  {left:'喂，你现在在哪儿？',right:'我在学校呢，下午回家。'},
  {left:'你儿子在学习吗？',right:'没有，他在看电视呢。'},
  {left:'你喜欢喝茶吗？',right:'不喜欢，我爱喝水。'},
  {left:'我们什么时候给她打电话？',right:'明天上午吧。'},
  {left:'谁在给你打电话？',right:'是我的中国朋友。'},
  {left:'大卫会做中国菜吗？',right:'会，他做的菜很好吃。'},
];

// Trắc nghiệm — chọn câu đúng tình huống / chọn câu đáp / tìm câu sai
var mcData = [
  {q:'Bạn gọi điện cho nhóm bạn đi chơi chưa về, nghe đầu dây bên kia rất ồn. Bạn hỏi: “Các cậu đang ở đâu thế?”',opts:['你们在哪儿呢？','你们在哪儿吗？','你们哪儿在呢？','你们是哪儿呢？'],ans:0,exp:'Câu đã có 哪儿 thì không thêm 吗; 在 đứng trước 哪儿, cuối câu dùng 呢.'},
  {q:'Câu nào SAI?',opts:['我看电视在家呢。','你们在说什么呢？','那个医生在吃饭呢。','我朋友在北京学习汉语呢。'],ans:0,exp:'Nơi chốn (在家) đặt trước động từ: 我在家看电视呢; không đặt sau như tiếng Việt “xem tivi ở nhà”.'},
  {q:'A: “你女儿在工作吗？” — B (con gái đang uống trà) đáp:',opts:['没有，她在喝茶呢。','不有，她在喝茶呢。','没有，她喝茶在呢。','没有，她在喝茶吗？'],ans:0,exp:'Phủ định “không đang làm” dùng 没有 (không dùng 不有); 在 đứng trước động từ; câu trần thuật kết thúc bằng 呢, không dùng 吗.'},
  {q:'Bạn cùng phòng nói: “我喜欢猫。” Bạn cũng thích, bạn đáp:',opts:['我也喜欢。','也我喜欢。','我喜欢也。','我很也喜欢。'],ans:0,exp:'也 đứng sau chủ ngữ, trước động từ: 我也喜欢; không đặt 也 đầu câu hay cuối câu.'},
  {q:'Trời mưa to, bạn rủ bạn ở nhà xem phim. Bạn nói:',opts:['下雨了，我们在家看电影吧。','下雨了，我们在家看电影吗？','下雨了，我们看电影在家吧。','下雨了，我们在家看电影呢。'],ans:0,exp:'吧 cuối câu = rủ rê, đề nghị (…nhé / …đi); 吗 là câu hỏi, 呢 không dùng để rủ; 在家 đặt trước 看电影.'},
  {q:'Bạn muốn nói: “Sáng mai tôi gọi điện cho bác sĩ Vương.”',opts:['明天上午我给王医生打电话。','我明天上午打电话王医生。','明天上午我王医生给打电话。','明天我给王医生打电话上午。'],ans:0,exp:'Thời gian (明天上午) đứng đầu câu hoặc sau chủ ngữ; 给 + người đứng trước 打电话: 给王医生打电话.'},
  {q:'Bạn gặp thầy giáo ở cổng trường. Bạn chào:',opts:['老师好！','喂，老师！','喂，你好！','老师，喂！'],ans:0,exp:'Gặp mặt trực tiếp thì chào 老师好; 喂 chỉ dùng khi nghe/gọi điện thoại, gặp mặt mà nói 喂 nghe thiếu lịch sự.'},
  {q:'Bạn muốn nói: “Con gái tôi không thích uống nước.”',opts:['我女儿不喜欢喝水。','我女儿没有喜欢喝水。','不我女儿喜欢喝水。','我女儿不喜欢水喝。'],ans:0,exp:'不 đứng ngay trước 喜欢: 不喜欢喝水; nói về sở thích không dùng 没有 喜欢; tân ngữ (水) đứng sau động từ 喝.'},
  {q:'Bạn muốn nói: “Sáng thứ Bảy tôi học tiếng Trung ở nhà.”',opts:['星期六上午我在家学习汉语。','星期六上午我学习汉语在家。','我学习汉语在家星期六上午。','星期六上午我在家学校汉语。'],ans:0,exp:'Thứ tự: thời gian + chủ ngữ + 在 + nơi chốn + động từ; “học” là 学习, còn 学校 là “trường học”.'},
  {q:'A: “我们几点去商店？” — B (gợi ý ba giờ chiều) đáp:',opts:['下午三点吧。','下午三点吗？','三点下午吧。','下午三点呢？'],ans:0,exp:'吧 = đề nghị nhẹ nhàng (…nhé); giờ nói từ lớn đến nhỏ: 下午 đứng trước 三点.'},
  {q:'Câu nào SAI?',opts:['我不也喜欢睡觉。','爸爸也在医院工作。','她也不会写汉字。','我们也想喝茶。'],ans:0,exp:'Có cả 也 và 不 thì 也 đứng trước: 我也不喜欢…; không nói 不也.'},
];

var speakingData = {
  t1:{
    intro:'Nhấn nút loa nghe từng câu mẫu, đọc to theo cho tới khi trôi chảy. Chú ý: 喂 khi nghe điện thoại thường đọc lên giọng (wéi); số 1 trong số điện thoại đọc là “yāo”.',
    models:[
      {zh:'喂，你在做什么呢？',py:'Wèi, nǐ zài zuò shénme ne?',vn:'A lô, bạn đang làm gì thế?'},
      {zh:'我不喜欢看电视，我喜欢看电影。',py:'Wǒ bù xǐhuan kàn diànshì, wǒ xǐhuan kàn diànyǐng.',vn:'Tôi không thích xem tivi, tôi thích xem phim.'},
      {zh:'星期六上午我喜欢在家睡觉。',py:'Xīngqīliù shàngwǔ wǒ xǐhuan zài jiā shuì jiào.',vn:'Sáng thứ Bảy tôi thích ngủ ở nhà.'},
      {zh:'今天上午我们也去吧！',py:'Jīntiān shàngwǔ wǒmen yě qù ba!',vn:'Sáng nay chúng mình cũng đi nhé!'},
      {zh:'九七一四零五二八。',py:'Jiǔ qī yāo sì líng wǔ èr bā.',vn:'97140528 (đọc từng chữ số, số 1 đọc là yāo).'},
    ],
  },
  t2:{
    intro:'Dùng khung câu cho sẵn, thay phần gạch chân bằng từ trong ô gợi ý. Nhấn nút loa để nghe rồi nói to mỗi câu bạn tạo được.',
    drills:[
      {frame:'他在＿＿呢，你下午给他打电话吧。',frame_py:'Tā zài ___ ne, nǐ xiàwǔ gěi tā dǎ diànhuà ba.',vn:'Anh ấy đang ＿＿, buổi chiều bạn gọi điện cho anh ấy nhé.',options:['写汉字','医院工作','打电话'],samples:['他在写汉字呢，你下午给他打电话吧。','他在医院工作呢，你下午给他打电话吧。','他在打电话呢，你下午给他打电话吧。']},
      {frame:'我也喜欢＿＿。',frame_py:'Wǒ yě xǐhuan ___.',vn:'Tôi cũng thích ＿＿.',options:['喝茶','吃米饭','写汉字'],samples:['我也喜欢喝茶。','我也喜欢吃米饭。','我也喜欢写汉字。']},
    ],
  },
  t3:{
    intro:'Không nhìn câu mẫu, hãy tưởng tượng bạn đang ở trong tình huống thực tế và tự nói ra câu phù hợp.',
    tasks:[
      {role:'📞 Tình huống 1 — Gọi điện rủ bạn đi chơi',
       guide:'Bạn gọi điện cho một người bạn: mở đầu bằng “a lô”, hỏi bạn ấy đang ở đâu / đang làm gì, rồi rủ bạn ấy trưa nay đi ăn.',
       structure:['喂，……','你在……呢？','我们……吧！'],
       sample:'喂，你在家吗？我们中午去吃中国菜吧！',
       sample_vn:'A lô, bạn có ở nhà không? Trưa nay chúng mình đi ăn món Trung Quốc nhé!',
       note:'喂 chỉ dùng trên điện thoại. Cuối lời rủ nhớ thêm 吧 cho mềm mỏng; không có 吧 câu nghe như ra lệnh.'},
      {role:'📺 Tình huống 2 — Kể một ngày nghỉ của bạn',
       guide:'Bạn kể cho bạn mới quen nghe: buổi sáng bạn thường làm gì, buổi chiều làm gì, và bạn thích làm gì nhất.',
       structure:['我上午……','下午……','我喜欢……'],
       sample:'我上午学习汉语，下午去朋友家。我喜欢做中国菜。',
       sample_vn:'Buổi sáng tôi học tiếng Trung, buổi chiều đến nhà bạn. Tôi thích nấu món Trung Quốc.',
       note:'Người Việt hay nói 我睡觉在家 theo thứ tự tiếng Việt. Nhớ: thời gian và nơi chốn (上午, 在家) luôn đứng TRƯỚC động từ.'},
      {role:'☎️ Tình huống 3 — Cho bạn mới số điện thoại',
       guide:'Một bạn Trung Quốc muốn liên lạc với bạn. Hãy giới thiệu tên và đọc số điện thoại của bạn, dặn bạn ấy gọi cho bạn.',
       structure:['我叫……','你给我打电话吧：……'],
       sample:'我叫王方，你给我打电话吧：一三九零一二八七六五四。',
       sample_vn:'Mình tên là Vương Phương, bạn gọi cho mình nhé: 139 0128 7654.',
       note:'Đọc số điện thoại từng chữ số một, không đọc thành hàng trăm, hàng nghìn. Số 1 thường đọc là “yāo” để khỏi nhầm với 7 (qī).'},
    ],
  },
};

// ══════════════════════════════════════════
// LUYỆN DỊCH — dùng từ bài 13 + ôn lại từ bài 1-12
// ══════════════════════════════════════════
var translateData = [
  {vi:'A lô, cô Lý có ở nhà không ạ?', zh:'喂，李老师在家吗？', py:'Wèi, Lǐ lǎoshī zài jiā ma?'},
  {vi:'Hôm qua buổi sáng mẹ tôi đang làm việc ở bệnh viện.', zh:'昨天上午我妈妈在医院工作呢。', py:'Zuótiān shàngwǔ wǒ māma zài yīyuàn gōngzuò ne.'},
  {vi:'Tôi không thích trời nóng, bạn tôi cũng không thích.', zh:'我不喜欢热的天气，我朋友也不喜欢。', py:'Wǒ bù xǐhuan rè de tiānqì, wǒ péngyou yě bù xǐhuan.'},
  {vi:'Bạn gọi số 67192803 nhé, đó là số của cô Lý.', zh:'你给六七一九二八零三打电话吧，那是李老师。', py:'Nǐ gěi liù qī yāo jiǔ èr bā líng sān dǎ diànhuà ba, nà shì Lǐ lǎoshī.'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (chiều Trung→Việt) — nội dung KHÁC với chiều Việt→Trung ở trên
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Con trai tôi buổi sáng ngủ, buổi chiều học bài.', zh:'我儿子上午睡觉，下午学习。', py:'Wǒ érzi shàngwǔ shuì jiào, xiàwǔ xuéxí.'},
  {vi:'Chúng mình mua ít hoa quả cho cô ấy nhé.', zh:'我们给她买些水果吧。', py:'Wǒmen gěi tā mǎi xiē shuǐguǒ ba.'},
  {vi:'Cô Vương cũng là giáo viên à?', zh:'王小姐也是老师吗？', py:'Wáng xiǎojiě yě shì lǎoshī ma?'},
];

// ══════════════════════════════════════════
// LUYỆN NGHE — nghe câu → chọn đáp án (đọc bằng giọng máy), chỉ dùng từ đã học
// ══════════════════════════════════════════
var listenData = [
  {audio:'喂，王方在吗？——她在医院看医生呢。',
   questions:[
     {q:'Vương Phương đang ở đâu?',opts:['Ở nhà','Ở bệnh viện','Ở trường'],ans:1,exp:'她在医院… = cô ấy ở bệnh viện.'},
     {q:'Cô ấy đến đó làm gì?',opts:['Đi khám bệnh','Đi làm','Đi thăm mẹ'],ans:0,exp:'看医生 = đi khám bác sĩ.'},
   ]},
  {audio:'喂，是八二三零四一五六吗？',
   questions:[
     {q:'Người gọi hỏi có phải số nào không?',opts:['82304165','83204156','82304156'],ans:2,exp:'八二三零四一五六 = 8-2-3-0-4-1-5-6; đọc từng chữ số một.'},
   ]},
  {audio:'我上午在学校，下午在家看电视。',
   questions:[
     {q:'Buổi chiều người nói làm gì?',opts:['Học ở trường','Xem tivi ở nhà','Ngủ ở nhà'],ans:1,exp:'下午在家看电视 = buổi chiều xem tivi ở nhà; 上午 (buổi sáng) mới ở trường.'},
   ]},
  {audio:'我很喜欢喝茶，我女儿也喜欢。',
   questions:[
     {q:'Ai thích uống trà?',opts:['Chỉ người nói','Chỉ con gái','Cả người nói và con gái'],ans:2,exp:'我女儿也喜欢 = con gái tôi cũng thích → cả hai đều thích.'},
   ]},
  {audio:'我没有看书，我在给朋友打电话呢。',
   questions:[
     {q:'Người nói đang làm gì?',opts:['Đọc sách','Gọi điện cho bạn','Xem tivi'],ans:1,exp:'没有看书 = không đọc sách; 在给朋友打电话呢 = đang gọi điện cho bạn.'},
   ]},
  {audio:'明天上午下雨，你们下午去吧。',
   questions:[
     {q:'Người nói khuyên điều gì?',opts:['Đi vào buổi chiều','Đi vào sáng mai','Ở nhà cả ngày'],ans:0,exp:'你们下午去吧 = các bạn đi buổi chiều nhé; …吧 là lời khuyên nhẹ nhàng.'},
     {q:'Sáng mai thời tiết thế nào?',opts:['Rất nóng','Có mưa','Rất lạnh'],ans:1,exp:'明天上午下雨 = sáng mai trời mưa.'},
   ]},
];

// Sach bai tap (khong pinyin): Doc + Chu Han; Nghe / Ngu am can file nghe nen bo qua
var wbData = {
  sections: [
    { title: 'Sách bài tập · Đọc & Chữ Hán', blocks: [
      { type: 'mocktest',
        note: 'Phần Nghe và Ngữ âm của sách cần file nghe nên chưa có ở đây. Bài tập viết chữ theo thứ tự nét và so sánh chữ gần giống hãy luyện trực tiếp trong sách.',
        listening: [],
        reading: [
          { n: 16, part: 'Phần 1 · Nhìn tranh: từ dưới tranh đúng hay sai?', img: '/images/hsk1-bai-13-wb/q16.jpg', prompt: '水', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'B', vn: '水: nước. Tranh là một cốc sữa (牛奶), không phải nước → Sai.' },
          { n: 17, img: '/images/hsk1-bai-13-wb/q17.jpg', prompt: '菜', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'A', vn: '菜: rau, món ăn. Tranh là rau củ (ớt chuông, tỏi, cà chua…) → Đúng.' },
          { n: 18, img: '/images/hsk1-bai-13-wb/q18.jpg', prompt: '学校', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'A', vn: '学校: trường học. Tranh là các tòa nhà của một ngôi trường → Đúng.' },
          { n: 19, img: '/images/hsk1-bai-13-wb/q19.jpg', prompt: '家', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'B', vn: '家: nhà. Tranh là phòng bệnh có giường bệnh (ở 医院 bệnh viện) → Sai.' },
          { n: 20, img: '/images/hsk1-bai-13-wb/q20.jpg', prompt: '电脑', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'A', vn: '电脑: máy tính. Tranh là một chiếc máy tính xách tay → Đúng.' },
          { n: 21, part: 'Phần 2 · Đọc câu hỏi, chọn câu trả lời đúng', bank: [
            { key: 'A', text: '在下雨呢。' },
            { key: 'B', text: '我和朋友在看书呢。' },
            { key: 'C', text: '我没看电视，我在学习呢。' },
            { key: 'D', text: '在家吃吧。' },
            { key: 'E', text: '我喜欢喝水。' },
            { key: 'F', text: '好的，谢谢！' }
          ], letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '今天我们去哪儿吃饭？', answer: 'D', vn: 'Hôm nay chúng ta đi đâu ăn cơm? — D: Ăn ở nhà đi.' },
          { n: 22, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '昨天下午你在家做什么呢？', answer: 'B', vn: 'Chiều hôm qua bạn ở nhà làm gì thế? — B: Tôi và bạn đang đọc sách. (在…呢: đang làm gì.)' },
          { n: 23, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你喜欢喝茶吗？', answer: 'E', vn: 'Bạn có thích uống trà không? — E: Tôi thích uống nước.' },
          { n: 24, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '今天天气怎么样？', answer: 'A', vn: 'Thời tiết hôm nay thế nào? — A: Đang mưa đấy.' },
          { n: 25, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你在看电视吗？', answer: 'C', vn: 'Bạn đang xem ti vi à? — C: Tôi không xem ti vi, tôi đang học.' },
          { n: 26, part: 'Phần 3 · Chọn từ thích hợp điền vào chỗ trống', bank: [
            { key: 'A', text: '在' },
            { key: 'B', text: '呢' },
            { key: 'C', text: '没' },
            { key: 'D', text: '名字' },
            { key: 'E', text: '也' },
            { key: 'F', text: '吧' }
          ], letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '我（　）打电话呢。', answer: 'A', vn: 'Tôi đang gọi điện thoại. — 在 + động từ + 呢: đang làm gì.' },
          { n: 27, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '爸爸（　）看电视，他在工作呢。', answer: 'C', vn: 'Bố không xem ti vi, bố đang làm việc. — 没 + động từ: không (làm), phủ định việc đã/đang xảy ra.' },
          { n: 28, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '我家的小狗在吃饭（　）。', answer: 'B', vn: 'Con chó nhà tôi đang ăn. — 在…呢: đang…; 呢 đứng cuối câu.' },
          { n: 29, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '中国菜很好吃，我们做中国菜（　）。', answer: 'F', vn: 'Món Trung Quốc rất ngon, chúng mình nấu món Trung Quốc đi. — 吧 cuối câu: đề nghị.' },
          { n: 30, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '我会写汉字，我妈妈（　）会写汉字。', answer: 'E', vn: 'Tôi biết viết chữ Hán, mẹ tôi cũng biết viết chữ Hán. — 也: cũng (đứng trước động từ).' },
          { n: 31, part: 'Phần 3 (tiếp) · Chọn từ G–K điền vào chỗ trống', bank: [
            { key: 'G', text: '喜欢' },
            { key: 'H', text: '看' },
            { key: 'I', text: '做' },
            { key: 'J', text: '电话' },
            { key: 'K', text: '会' }
          ], letters: ['G', 'H', 'I', 'J', 'K'], prompt: '我想学习（　）中国菜。', answer: 'I', vn: 'Tôi muốn học nấu món Trung Quốc. — 做菜: nấu món ăn.' },
          { n: 32, letters: ['G', 'H', 'I', 'J', 'K'], prompt: '我没有你的（　）。', answer: 'J', vn: 'Tôi không có số điện thoại của bạn. — 你的电话: điện thoại (số điện thoại) của bạn.' },
          { n: 33, letters: ['G', 'H', 'I', 'J', 'K'], prompt: '我不（　）看电影。', answer: 'G', vn: 'Tôi không thích xem phim. — 喜欢 + động từ: thích làm gì.' },
          { n: 34, letters: ['G', 'H', 'I', 'J', 'K'], prompt: '我昨天下午四点在家（　）电视呢。', answer: 'H', vn: '4 giờ chiều hôm qua tôi đang xem ti vi ở nhà. — 看电视: xem ti vi.' },
          { n: 35, letters: ['G', 'H', 'I', 'J', 'K'], prompt: '我不（　）写汉字，我很想学。', answer: 'K', vn: 'Tôi không biết viết chữ Hán, tôi rất muốn học. — 会: biết (làm gì nhờ học mà có).' }
        ],
        writing: [
          { n: '2a', part: 'Chữ Hán · Chữ nào dưới đây có bộ 日 (bộ Nhật)?', prompt: '日', options: [{ key: 'A', text: '着' }, { key: 'B', text: '明' }, { key: 'C', text: '睡' }, { key: 'D', text: '眼' }], answer: 'B', vn: '明 (sáng; 明天: ngày mai) có bộ 日 (bộ Nhật). Các chữ có bộ 日 trong bài: 明, 晴, 时, 昨, 晚.' },
          { n: '2b', prompt: '日', options: [{ key: 'A', text: '晴' }, { key: 'B', text: '睡' }, { key: 'C', text: '眼' }, { key: 'D', text: '着' }], answer: 'A', vn: '晴 (trời nắng) có bộ 日 (bộ Nhật). Các chữ có bộ 日 trong bài: 明, 晴, 时, 昨, 晚.' },
          { n: '2c', prompt: '日', options: [{ key: 'A', text: '眼' }, { key: 'B', text: '着' }, { key: 'C', text: '睡' }, { key: 'D', text: '时' }], answer: 'D', vn: '时 (thời gian; 时候) có bộ 日 (bộ Nhật). Các chữ có bộ 日 trong bài: 明, 晴, 时, 昨, 晚.' },
          { n: '2d', prompt: '日', options: [{ key: 'A', text: '着' }, { key: 'B', text: '睡' }, { key: 'C', text: '昨' }, { key: 'D', text: '眼' }], answer: 'C', vn: '昨 (昨天: hôm qua) có bộ 日 (bộ Nhật). Các chữ có bộ 日 trong bài: 明, 晴, 时, 昨, 晚.' },
          { n: '2e', prompt: '日', options: [{ key: 'A', text: '睡' }, { key: 'B', text: '晚' }, { key: 'C', text: '眼' }, { key: 'D', text: '着' }], answer: 'B', vn: '晚 (tối) có bộ 日 (bộ Nhật). Các chữ có bộ 日 trong bài: 明, 晴, 时, 昨, 晚.' },
          { n: '3a', part: 'Chữ Hán · Chữ nào dưới đây có bộ 目 (bộ Mục)?', prompt: '目', options: [{ key: 'A', text: '明' }, { key: 'B', text: '着' }, { key: 'C', text: '晴' }, { key: 'D', text: '时' }], answer: 'B', vn: '着 (trợ từ; 睡着: ngủ say) có bộ 目 (bộ Mục). Các chữ có bộ 目 trong bài: 着, 睡, 眼.' },
          { n: '3b', prompt: '目', options: [{ key: 'A', text: '睡' }, { key: 'B', text: '晴' }, { key: 'C', text: '时' }, { key: 'D', text: '昨' }], answer: 'A', vn: '睡 (ngủ) có bộ 目 (bộ Mục). Các chữ có bộ 目 trong bài: 着, 睡, 眼.' },
          { n: '3c', prompt: '目', options: [{ key: 'A', text: '时' }, { key: 'B', text: '昨' }, { key: 'C', text: '晚' }, { key: 'D', text: '眼' }], answer: 'D', vn: '眼 (mắt) có bộ 目 (bộ Mục). Các chữ có bộ 目 trong bài: 着, 睡, 眼.' }
        ]
      }
    ] }
  ]
};

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk1/bai-13.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ hợp với ảnh đó.","goiY":"chọn từ đúng cho mỗi ảnh","nhanTen":"Từ","khen":"🎉 Đúng hết! Gọi điện, ngủ, xem tivi, học bài — em giỏi lắm!","mon":[{"src":"/images/truc-quan/hsk1/bai-13/dadianhua.webp","w":720,"h":540,"chu":"","ten":"打电话","py":"dǎ diànhuà","vn":"gọi điện thoại","giai":"Áp điện thoại lên tai nói chuyện — đang 打电话 dǎ diànhuà: gọi điện thoại (nhấc máy nói 喂！)."},{"src":"/images/truc-quan/hsk1/bai-13/shuijiao.webp","w":720,"h":540,"chu":"","ten":"睡觉","py":"shuì jiào","vn":"ngủ","giai":"Chú mèo nhắm mắt ngủ say — 睡觉 shuì jiào: ngủ."},{"src":"/images/truc-quan/hsk1/bai-13/dianshi.webp","w":720,"h":540,"chu":"","ten":"电视","py":"diànshì","vn":"tivi","giai":"Chiếc tivi kiểu xưa — 电视 diànshì: tivi (看电视: xem tivi)."},{"src":"/images/truc-quan/hsk1/bai-13/xuexi.webp","w":720,"h":540,"chu":"","ten":"学习","py":"xuéxí","vn":"học, học tập","giai":"Quyển sách mở trên bàn học dưới ánh đèn — 学习 xuéxí: học, học tập."}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk1/bai-13/dadianhua.webp","w":720,"h":540,"chu":"喂，你好！"}],"tu":[{"i":0,"zh":"喂","py":"wèi","pos":"Cảm thán từ","vn":"a lô, này","hv":"úy","cum":[],"vd":[{"zh":"喂，李老师在吗？","py":"Wèi, Lǐ lǎoshī zài ma?","vn":"A lô, cô Lý có ở đó không ạ?"}]},{"i":8,"zh":"打电话","py":"dǎ diànhuà","pos":"Động từ","vn":"gọi điện thoại","hv":"đả điện thoại","cum":[{"zh":"想打电话","py":"xiǎng dǎ diànhuà","vn":"muốn gọi điện"},{"zh":"几点打电话","py":"jǐ diǎn dǎ diànhuà","vn":"mấy giờ gọi điện"}],"vd":[{"zh":"明天给我打电话吧。","py":"Míngtiān gěi wǒ dǎ diànhuà ba.","vn":"Ngày mai gọi điện cho tôi nhé."}]}]},{"anh":[],"tu":[{"i":7,"zh":"给","py":"gěi","pos":"Giới từ","vn":"cho, hướng về","hv":"cấp","cum":[{"zh":"给我打电话","py":"gěi wǒ dǎ diànhuà","vn":"gọi điện cho tôi"},{"zh":"给老师","py":"gěi lǎoshī","vn":"cho thầy"}],"vd":[{"zh":"我给妈妈打电话。","py":"Wǒ gěi māma dǎ diànhuà.","vn":"Tôi gọi điện cho mẹ."}]},{"i":9,"zh":"吧","py":"ba","pos":"Trợ từ","vn":"trợ từ ngữ khí (làm dịu giọng, đề nghị)","hv":"ba","cum":[{"zh":"好吧","py":"hǎo ba","vn":"thôi được"},{"zh":"回家吧","py":"huí jiā ba","vn":"về nhà thôi"}],"vd":[{"zh":"我们去看电影吧！","py":"Wǒmen qù kàn diànyǐng ba!","vn":"Chúng mình đi xem phim đi!"}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-13/shuijiao.webp","w":720,"h":540,"chu":"睡觉"}],"tu":[{"i":4,"zh":"睡觉","py":"shuì jiào","pos":"Động từ","vn":"ngủ","hv":"thụy giác","cum":[{"zh":"睡觉前","py":"shuì jiào qián","vn":"trước khi ngủ"},{"zh":"去睡觉","py":"qù shuì jiào","vn":"đi ngủ"}],"vd":[{"zh":"我十点睡觉。","py":"Wǒ shí diǎn shuì jiào.","vn":"Tôi đi ngủ lúc 10 giờ."}]},{"i":3,"zh":"上午","py":"shàngwǔ","pos":"Danh từ","vn":"buổi sáng","hv":"thượng ngọ","cum":[{"zh":"今天上午","py":"jīntiān shàngwǔ","vn":"sáng nay"},{"zh":"上午十点","py":"shàngwǔ shí diǎn","vn":"mười giờ sáng"}],"vd":[{"zh":"我上午在家，下午去学校。","py":"Wǒ shàngwǔ zài jiā, xiàwǔ qù xuéxiào.","vn":"Buổi sáng tôi ở nhà, buổi chiều đến trường."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-13/dianshi.webp","w":720,"h":540,"chu":"电视"}],"tu":[{"i":5,"zh":"电视","py":"diànshì","pos":"Danh từ","vn":"tivi","hv":"điện thị","cum":[{"zh":"看电视","py":"kàn diànshì","vn":"xem tivi"},{"zh":"电视里","py":"diànshì li","vn":"trong tivi"}],"vd":[{"zh":"爸爸在看电视呢。","py":"Bàba zài kàn diànshì ne.","vn":"Bố đang xem tivi."}]},{"i":6,"zh":"喜欢","py":"xǐhuan","pos":"Động từ","vn":"thích, ưa thích","hv":"hỉ hoan","cum":[{"zh":"喜欢学习","py":"xǐhuan xuéxí","vn":"thích học"},{"zh":"很喜欢","py":"hěn xǐhuan","vn":"rất thích"}],"vd":[{"zh":"我喜欢喝茶。","py":"Wǒ xǐhuan hē chá.","vn":"Tôi thích uống trà."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-13/xuexi.webp","w":720,"h":540,"chu":"学习"}],"tu":[{"i":2,"zh":"学习","py":"xuéxí","pos":"Động từ","vn":"học, học tập","hv":"học tập","cum":[{"zh":"学习汉语","py":"xuéxí Hànyǔ","vn":"học tiếng Trung"},{"zh":"学习汉字","py":"xuéxí Hànzì","vn":"học chữ Hán"}],"vd":[{"zh":"你在哪儿学习汉语？","py":"Nǐ zài nǎr xuéxí Hànyǔ?","vn":"Bạn học tiếng Trung ở đâu?"}]},{"i":1,"zh":"也","py":"yě","pos":"Phó từ","vn":"cũng","hv":"dã","cum":[{"zh":"也是","py":"yě shì","vn":"cũng là"},{"zh":"也去","py":"yě qù","vn":"cũng đi"}],"vd":[{"zh":"我也是学生。","py":"Wǒ yě shì xuésheng.","vn":"Tôi cũng là học sinh."},{"zh":"我爸爸是医生，我妈妈也是医生。","py":"Wǒ bàba shì yīshēng, wǒ māma yě shì yīshēng.","vn":"Bố tôi là bác sĩ, mẹ tôi cũng là bác sĩ."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"朋友","anh":"/images/nhan-vat/vai-ban-nam.svg"},{"ten":"学生","anh":"/images/nhan-vat/vai-hoc-sinh.svg"}],[{"ten":"朋友","anh":"/images/nhan-vat/vai-ban-nam.svg"},{"ten":"学生","anh":"/images/nhan-vat/vai-hoc-sinh.svg"}],[{"ten":"学生","anh":"/images/nhan-vat/vai-hoc-sinh.svg"},{"ten":"老师","anh":"/images/nhan-vat/vai-co-giao.svg"}]]},"nguonAnh":[{"anh":"/images/truc-quan/hsk1/bai-13/dadianhua.webp","tacPham":"Guy Man","tacGia":"Freestocks.org","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://stocksnap.io/photo/guy-man-BS14HROXH6"},{"anh":"/images/truc-quan/hsk1/bai-13/shuijiao.webp","tacPham":"Sleeping Cat","tacGia":"Travel Photographer","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://stocksnap.io/photo/sleeping-cat-CYUELCXZ74"},{"anh":"/images/truc-quan/hsk1/bai-13/dianshi.webp","tacPham":"The last one of TTV television set 20220428","tacGia":"Solomon203","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=117994946"},{"anh":"/images/truc-quan/hsk1/bai-13/xuexi.webp","tacPham":"Book Reading","tacGia":"Aaron Burden","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://stocksnap.io/photo/book-reading-MCC6WG6ZN5"}]};
// ==== hết trucQuanData ====
