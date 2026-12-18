// ══════════════════════════════════════════
// DATA — HSK3 Bài 10: 数学比历史难多了 (Môn Toán khó hơn môn Lịch Sử nhiều)
// Nguồn: HSK标准教程3 (Giáo trình chuẩn HSK 3 — nhantriviet.com)
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "个子",
    "py": "gèzi",
    "pos": "Danh từ",
    "vn": "vóc dáng, thân hình",
    "hv": "cá tử",
    "em": "📏",
    "lesson": 1,
    "explain": [
      "Chiều cao và hình dáng cơ thể một người."
    ],
    "usage": "Danh từ; thường đi cùng tính từ 高/矮: 个子高, 个子矮.",
    "collo": [
      "个子高",
      "个子矮",
      "大个子"
    ],
    "ex_zh": "大山，你和马可谁个子高？",
    "ex_py": "Dàshān, nǐ hé Mǎkě shéi gèzi gāo?",
    "ex_vn": "Đại Sơn, giữa bạn và Marco ai cao hơn?",
    "exList": [
      {
        "zh": "大山，你和马可谁个子高？",
        "py": "Dàshān, nǐ hé Mǎkě shéi gèzi gāo?",
        "vn": "Đại Sơn, giữa bạn và Marco ai cao hơn?"
      },
      {
        "zh": "她个子真高，讲得怎么样？",
        "py": "Tā gèzi zhēn gāo, jiǎng de zěnmeyàng?",
        "vn": "Cô ấy cao thật đấy, giảng thế nào?"
      },
      {
        "zh": "你女儿个子真高，比你高多了吧？",
        "py": "Nǐ nǚ'ér gèzi zhēn gāo, bǐ nǐ gāo duō le ba?",
        "vn": "Con gái bạn cao thật đấy, cao hơn bạn nhiều nhỉ?"
      }
    ],
    "hanzi": [
      {
        "c": "个",
        "p": "gè",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "nét liền",
        "rad": "人 (nhân – người)",
        "mean": "cái, chiếc (lượng từ)",
        "tip": "Chữ tượng hình mô phỏng hình một người/vật đơn lẻ → LƯỢNG TỪ đếm đơn vị; 个子 = \"cái khung\" của thân thể = VÓC DÁNG.",
        "cf": "介 (jiè – \"giới thiệu, ở giữa\", nét gần giống\")",
        "w": "个子 / 一个 / 那个"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Marco tuy cao hơn tôi một chút, nhưng chơi bóng rổ không giỏi bằng tôi.",
        "answer": "马可虽然比我高一点儿，但是打篮球没有我好。",
        "answerPy": "Mǎkě suīrán bǐ wǒ gāo yìdiǎnr, dànshì dǎ lánqiú méiyǒu wǒ hǎo.",
        "note": "A 没有 B + Adj — A không bằng B; 个子高 chứ không nói 很高个子.",
        "pair": "虽然……但是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Con trai tôi cao hơn tôi rồi, thật ra nó chỉ mười bảy mười tám tuổi thôi.",
        "answer": "我儿子比我高了，其实他才十七八岁。",
        "answerPy": "Wǒ érzi bǐ wǒ gāo le, qíshí tā cái shíqī-bā suì.",
        "note": "十七八岁 = số ước lượng ghép hai số liên tiếp (điểm ngữ pháp bài này).",
        "pair": "……，才……"
      }
    ],
    "colloFull": [
      {
        "zh": "个子高",
        "py": "gèzi gāo",
        "vn": "dáng cao"
      },
      {
        "zh": "个子矮",
        "py": "gèzi ǎi",
        "vn": "dáng thấp"
      },
      {
        "zh": "大个子",
        "py": "dà gèzi",
        "vn": "người cao lớn"
      },
      {
        "zh": "个子一样高",
        "py": "gèzi yíyàng gāo",
        "vn": "cao bằng nhau"
      },
      {
        "zh": "他个子很高",
        "py": "tā gèzi hěn gāo",
        "vn": "anh ấy rất cao"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 个子 + 高 / 矮",
        "m": "Ai đó cao / thấp"
      },
      {
        "s": "✗ 他很高个子 → ✓ 他个子很高"
      }
    ]
  },
  {
    "n": 2,
    "zh": "矮",
    "py": "ǎi",
    "pos": "Tính từ",
    "vn": "thấp",
    "hv": "ải",
    "em": "📉",
    "lesson": 1,
    "explain": [
      "Có chiều cao thấp, trái nghĩa với 高."
    ],
    "usage": "Tính từ, làm vị ngữ với 很/比: 很矮, A比B矮.",
    "collo": [
      "比……矮",
      "矮一点儿",
      "个子矮"
    ],
    "ex_zh": "马可比我高，我比马可矮一点儿。",
    "ex_py": "Mǎkě bǐ wǒ gāo, wǒ bǐ Mǎkě ǎi yìdiǎnr.",
    "ex_vn": "Marco cao hơn mình, mình thấp hơn Marco một chút.",
    "exList": [
      {
        "zh": "马可比我高，我比马可矮一点儿。",
        "py": "Mǎkě bǐ wǒ gāo, wǒ bǐ Mǎkě ǎi yìdiǎnr.",
        "vn": "Marco cao hơn mình, mình thấp hơn Marco một chút."
      },
      {
        "zh": "他个子也不高，只比我高一点儿。",
        "py": "Tā gèzi yě bù gāo, zhǐ bǐ wǒ gāo yìdiǎnr.",
        "vn": "Vóc dáng cậu ấy cũng không cao, chỉ cao hơn mình một chút."
      },
      {
        "zh": "我比马可大两岁。",
        "py": "Wǒ bǐ Mǎkě dà liǎng suì.",
        "vn": "Mình lớn hơn Marco hai tuổi."
      }
    ],
    "hanzi": [
      {
        "c": "矮",
        "p": "ǎi",
        "type": "左右结构 · Trái-phải",
        "st": 13,
        "ord": "矢 trái → 委 phải",
        "rad": "矢 (thỉ – mũi tên)",
        "mean": "thấp",
        "tip": "矢(mũi tên, vật ngắn) + 委(cong xuống) → hình ảnh vật NGẮN, CONG THẤP xuống = THẤP.",
        "cf": "委 (wěi – \"giao phó, ủy thác\", không có bộ 矢\")",
        "w": "矮 / 很矮 / 比较矮"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tuy cậu ấy thấp hơn tôi nhưng chạy rất nhanh.",
        "answer": "虽然他比我矮，但是跑得很快。",
        "answerPy": "Suīrán tā bǐ wǒ ǎi, dànshì pǎo de hěn kuài.",
        "note": "虽然……但是…… diễn tả sự tương phản.",
        "pair": "虽然……但是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn thấp hơn tôi thì đứng phía trước đi.",
        "answer": "如果你比我矮，就站在前边吧。",
        "answerPy": "Rúguǒ nǐ bǐ wǒ ǎi, jiù zhàn zài qiánbian ba.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "比他矮",
        "py": "bǐ tā ǎi",
        "vn": "thấp hơn anh ấy"
      },
      {
        "zh": "矮一点儿",
        "py": "ǎi yìdiǎnr",
        "vn": "thấp hơn chút"
      },
      {
        "zh": "个子矮",
        "py": "gèzi ǎi",
        "vn": "dáng thấp"
      },
      {
        "zh": "很矮",
        "py": "hěn ǎi",
        "vn": "rất thấp"
      },
      {
        "zh": "矮的桌子",
        "py": "ǎi de zhuōzi",
        "vn": "cái bàn thấp"
      }
    ],
    "patterns": [
      {
        "s": "A 比 B 矮",
        "m": "A thấp hơn B"
      },
      {
        "s": "矮 ↔ 高",
        "m": "Thấp ↔ cao — dùng cho người và đồ vật"
      }
    ]
  },
  {
    "n": 3,
    "zh": "历史",
    "py": "lìshǐ",
    "pos": "Danh từ",
    "vn": "môn Lịch Sử",
    "hv": "lịch sử",
    "em": "📜",
    "lesson": 2,
    "explain": [
      "Môn học nghiên cứu các sự kiện đã xảy ra trong quá khứ."
    ],
    "usage": "Danh từ; đi cùng 课/学: 历史课, 学历史.",
    "collo": [
      "历史课",
      "学历史",
      "中国历史"
    ],
    "ex_zh": "我喜欢历史课、体育课，不喜欢数学课。",
    "ex_py": "Wǒ xǐhuan lìshǐ kè, tǐyù kè, bù xǐhuan shùxué kè.",
    "ex_vn": "Mình thích môn Lịch Sử, môn Thể Dục, không thích môn Toán.",
    "exList": [
      {
        "zh": "我喜欢历史课、体育课，不喜欢数学课。",
        "py": "Wǒ xǐhuan lìshǐ kè, tǐyù kè, bù xǐhuan shùxué kè.",
        "vn": "Mình thích môn Lịch Sử, môn Thể Dục, không thích môn Toán."
      },
      {
        "zh": "我觉得数学比历史难多了，我听不懂。",
        "py": "Wǒ juéde shùxué bǐ lìshǐ nánduō le, wǒ tīng bu dǒng.",
        "vn": "Mình thấy môn Toán khó hơn Lịch Sử nhiều, mình nghe không hiểu."
      },
      {
        "zh": "今年十九了，正在国外学习，学历史和数学。",
        "py": "Jīnnián shíjiǔ le, zhèngzài guówài xuéxí, xué lìshǐ hé shùxué.",
        "vn": "Năm nay 19 tuổi rồi, đang học ở nước ngoài, học Lịch Sử và Toán."
      }
    ],
    "hanzi": [
      {
        "c": "史",
        "p": "shǐ",
        "type": "独体字 · Chữ đơn",
        "st": 5,
        "ord": "nét liền",
        "rad": "口 (khẩu – miệng)",
        "mean": "lịch sử, sử sách",
        "tip": "Chữ cổ mô phỏng người cầm bút ghi chép → người chép SỬ, mở rộng thành LỊCH SỬ.",
        "cf": "吏 (lì – \"quan lại\", gần giống nhưng khác nét trên\")",
        "w": "历史 / 史书"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi thấy Toán khó hơn Lịch sử nhiều, nên mỗi ngày phải học thêm một chút.",
        "answer": "因为我觉得数学比历史难多了，所以每天要多学一点儿。",
        "answerPy": "Yīnwèi wǒ juéde shùxué bǐ lìshǐ nán duō le, suǒyǐ měi tiān yào duō xué yìdiǎnr.",
        "note": "A 比 B + Adj + 多了 — hơn hẳn.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Vì môn Toán khó hơn Lịch Sử nhiều nên mình nghe không hiểu.",
        "answer": "因为数学比历史难多了，所以我听不懂。",
        "answerPy": "Yīnwèi shùxué bǐ lìshǐ nánduō le, suǒyǐ wǒ tīng bu dǒng.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      }
    ],
    "colloFull": [
      {
        "zh": "历史课",
        "py": "lìshǐ kè",
        "vn": "môn Lịch sử"
      },
      {
        "zh": "学历史",
        "py": "xué lìshǐ",
        "vn": "học Lịch sử"
      },
      {
        "zh": "中国历史",
        "py": "Zhōngguó lìshǐ",
        "vn": "lịch sử Trung Quốc"
      },
      {
        "zh": "历史老师",
        "py": "lìshǐ lǎoshī",
        "vn": "giáo viên Lịch sử"
      },
      {
        "zh": "历史很有意思",
        "py": "lìshǐ hěn yǒuyìsi",
        "vn": "Lịch sử rất thú vị"
      }
    ],
    "patterns": [
      {
        "s": "môn học + 课",
        "m": "历史课, 体育课, 数学课"
      },
      {
        "s": "历 + 史",
        "m": "Ghi chép (史) những gì đã qua (历)"
      }
    ]
  },
  {
    "n": 4,
    "zh": "体育",
    "py": "tǐyù",
    "pos": "Danh từ",
    "vn": "môn Thể Dục",
    "hv": "thể dục",
    "em": "⚽",
    "lesson": 2,
    "explain": [
      "Môn học và hoạt động rèn luyện thể chất."
    ],
    "usage": "Danh từ; đi cùng 课: 体育课.",
    "collo": [
      "体育课",
      "喜欢体育",
      "体育比赛"
    ],
    "ex_zh": "我喜欢历史课、体育课，不喜欢数学课。",
    "ex_py": "Wǒ xǐhuan lìshǐ kè, tǐyù kè, bù xǐhuan shùxué kè.",
    "ex_vn": "Mình thích môn Lịch Sử, môn Thể Dục, không thích môn Toán.",
    "exList": [
      {
        "zh": "我喜欢历史课、体育课，不喜欢数学课。",
        "py": "Wǒ xǐhuan lìshǐ kè, tǐyù kè, bù xǐhuan shùxué kè.",
        "vn": "Mình thích môn Lịch Sử, môn Thể Dục, không thích môn Toán."
      },
      {
        "zh": "那么多人踢足球，他们在比赛吗？不是，他们在上体育课呢。",
        "py": "Nàme duō rén tī zúqiú, tāmen zài bǐsài ma? Bú shì, tāmen zài shàng tǐyù kè ne.",
        "vn": "Nhiều người đá bóng thế, họ đang thi đấu à? Không phải, họ đang học thể dục đấy."
      },
      {
        "zh": "数学也很有意思啊。",
        "py": "Shùxué yě hěn yǒu yìsi a.",
        "vn": "Môn Toán cũng thú vị mà."
      }
    ],
    "hanzi": [
      {
        "c": "育",
        "p": "yù",
        "type": "上下结构 · Trên-dưới",
        "st": 8,
        "ord": "亠+厶 trên → 月 dưới",
        "rad": "月 (nhục – thịt, thân thể)",
        "mean": "nuôi dưỡng, giáo dục",
        "tip": "Hình ảnh đứa trẻ được sinh ra và NUÔI DƯỠNG → GIÁO DỤC; 体育 = rèn luyện THÂN THỂ.",
        "cf": "脊 (jǐ – \"xương sống\", có bộ 月 tương tự\")",
        "w": "体育 / 教育 / 体育课"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Con trai tôi thích nhất môn Thể dục, vì cháu vừa thích chạy vừa thích chơi bóng.",
        "answer": "我儿子最喜欢体育课，因为他又喜欢跑步又喜欢打球。",
        "answerPy": "Wǒ érzi zuì xǐhuan tǐyù kè, yīnwèi tā yòu xǐhuan pǎobù yòu xǐhuan dǎqiú.",
        "note": "上体育课 — học tiết Thể dục.",
        "pair": "又……又……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần bạn thích môn Thể Dục thì mỗi ngày đều sẽ rất vui.",
        "answer": "只要你喜欢体育课，每天都会很高兴。",
        "answerPy": "Zhǐyào nǐ xǐhuan tǐyù kè, měitiān dōu huì hěn gāoxìng.",
        "note": "只要……就…… (ở đây rút gọn) diễn tả điều kiện đủ.",
        "pair": "只要……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "体育课",
        "py": "tǐyù kè",
        "vn": "môn Thể dục"
      },
      {
        "zh": "喜欢体育",
        "py": "xǐhuan tǐyù",
        "vn": "thích thể thao"
      },
      {
        "zh": "体育比赛",
        "py": "tǐyù bǐsài",
        "vn": "thi đấu thể thao"
      },
      {
        "zh": "体育老师",
        "py": "tǐyù lǎoshī",
        "vn": "giáo viên Thể dục"
      },
      {
        "zh": "上体育课",
        "py": "shàng tǐyù kè",
        "vn": "học tiết Thể dục"
      }
    ],
    "patterns": [
      {
        "s": "上 + 体育课",
        "m": "Học tiết Thể dục"
      },
      {
        "s": "体育 (môn học, thể thao) ≠ 运动 (hoạt động vận động)"
      }
    ]
  },
  {
    "n": 5,
    "zh": "数学",
    "py": "shùxué",
    "pos": "Danh từ",
    "vn": "môn Toán",
    "hv": "số học",
    "em": "🔢",
    "lesson": 2,
    "explain": [
      "Môn học về số, phép tính và các quy luật liên quan."
    ],
    "usage": "Danh từ; đi cùng 课/学: 数学课, 学数学.",
    "collo": [
      "数学课",
      "学数学",
      "数学老师"
    ],
    "ex_zh": "我觉得数学比历史难多了，我听不懂。",
    "ex_py": "Wǒ juéde shùxué bǐ lìshǐ nánduō le, wǒ tīng bu dǒng.",
    "ex_vn": "Mình thấy môn Toán khó hơn Lịch Sử nhiều, mình nghe không hiểu.",
    "exList": [
      {
        "zh": "我觉得数学比历史难多了，我听不懂。",
        "py": "Wǒ juéde shùxué bǐ lìshǐ nánduō le, wǒ tīng bu dǒng.",
        "vn": "Mình thấy môn Toán khó hơn Lịch Sử nhiều, mình nghe không hiểu."
      },
      {
        "zh": "给笑笑讲题的那个就是我们班数学老师。",
        "py": "Gěi Xiàoxiao jiǎng tí de nàge jiùshì wǒmen bān shùxué lǎoshī.",
        "vn": "Người đang giảng bài cho Tiếu Tiếu chính là giáo viên Toán lớp mình đấy."
      },
      {
        "zh": "我儿子的学习比以前好多了，主要是他有兴趣了。",
        "py": "Wǒ érzi de xuéxí bǐ yǐqián hǎoduō le, zhǔyào shì tā yǒu xìngqù le.",
        "vn": "Việc học của con trai tôi tốt hơn trước nhiều, chủ yếu là vì nó có hứng thú rồi."
      }
    ],
    "hanzi": [
      {
        "c": "数",
        "p": "shù",
        "type": "左右结构 · Trái-phải",
        "st": 13,
        "ord": "娄 trái → 攵 phải",
        "rad": "攵 (phốc – gõ nhẹ)",
        "mean": "số, đếm",
        "tip": "娄(chuỗi hạt xâu liên tiếp) + 攵(hành động) → hành động ĐẾM từng hạt → SỐ, ĐẾM; 数学 = môn học về SỐ.",
        "cf": "楼 (lóu – \"lầu, tòa nhà\", có bộ 木\")",
        "w": "数学 / 数字 / 数一数"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần mỗi ngày học một hai tiếng là môn Toán sẽ tiến bộ.",
        "answer": "只要我们每天学一两个小时，数学就会有进步。",
        "answerPy": "Zhǐyào wǒmen měi tiān xué yì-liǎng ge xiǎoshí, shùxué jiù huì yǒu jìnbù.",
        "note": "一两个 — khoảng một hai, hai số liền nhau chỉ ước lượng.",
        "pair": "只要……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn thấy môn Toán khó thì mình có thể giúp bạn.",
        "answer": "如果你觉得数学难，我就可以帮你。",
        "answerPy": "Rúguǒ nǐ juéde shùxué nán, wǒ jiù kěyǐ bāng nǐ.",
        "note": "如果……就…… diễn tả giả thiết — kết quả (ôn lại 担心 đã học ở Bài 9).",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "数学课",
        "py": "shùxué kè",
        "vn": "môn Toán"
      },
      {
        "zh": "学数学",
        "py": "xué shùxué",
        "vn": "học Toán"
      },
      {
        "zh": "数学老师",
        "py": "shùxué lǎoshī",
        "vn": "giáo viên Toán"
      },
      {
        "zh": "数学很难",
        "py": "shùxué hěn nán",
        "vn": "Toán rất khó"
      },
      {
        "zh": "数学作业",
        "py": "shùxué zuòyè",
        "vn": "bài tập Toán"
      }
    ],
    "patterns": [
      {
        "s": "数学 + 课 / 老师 / 作业",
        "m": "Môn, thầy, bài tập Toán"
      },
      {
        "s": "数 + 学",
        "m": "Môn học (学) về số (数)"
      }
    ]
  },
  {
    "n": 6,
    "zh": "方便",
    "py": "fāngbiàn",
    "pos": "Tính từ",
    "vn": "thuận tiện",
    "hv": "phương tiện",
    "em": "👍",
    "lesson": 3,
    "explain": [
      "Dễ dàng, không gặp trở ngại khi làm việc gì đó."
    ],
    "usage": "Tính từ, làm vị ngữ với 很/更: 很方便, A比B方便.",
    "collo": [
      "很方便",
      "比较方便",
      "不方便"
    ],
    "ex_zh": "那很方便啊。",
    "ex_py": "Nà hěn fāngbiàn a.",
    "ex_vn": "Vậy tiện quá.",
    "exList": [
      {
        "zh": "那很方便啊。",
        "py": "Nà hěn fāngbiàn a.",
        "vn": "Vậy tiện quá."
      },
      {
        "zh": "哪个方便一些呢？",
        "py": "Nǎge fāngbiàn yìxiē ne?",
        "vn": "Chỗ nào tiện hơn một chút?"
      },
      {
        "zh": "学校里边比学校外边方便，附近有三四个车站。",
        "py": "Xuéxiào lǐbian bǐ xuéxiào wàibian fāngbiàn, fùjìn yǒu sān-sì ge chēzhàn.",
        "vn": "Bên trong trường tiện hơn bên ngoài trường, gần đó có ba bốn trạm xe."
      }
    ],
    "hanzi": [
      {
        "c": "便",
        "p": "biàn",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "亻 trái → 更 phải",
        "rad": "亻 (nhân – người)",
        "mean": "tiện lợi",
        "tip": "亻(người) + 更(thay đổi, cải tiến) → người CẢI TIẾN cách làm để dễ dàng hơn = TIỆN LỢI.",
        "cf": "更 (gèng – \"càng, hơn nữa\", không có bộ 亻\")",
        "w": "方便 / 便宜 (pián) / 随便"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nơi này rất tiện, vì đạp xe bảy tám phút là tới.",
        "answer": "这个地方很方便，因为骑车七八分钟就能到。",
        "answerPy": "Zhège dìfang hěn fāngbiàn, yīnwèi qíchē qī-bā fēnzhōng jiù néng dào.",
        "note": "骑 dùng cho xe đạp và ngựa, 坐 dùng cho ô tô, tàu.",
        "pair": "因为……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần gần đó có trạm xe thì sẽ rất tiện.",
        "answer": "只要附近有车站，就会很方便。",
        "answerPy": "Zhǐyào fùjìn yǒu chēzhàn, jiù huì hěn fāngbiàn.",
        "note": "只要……就…… diễn tả điều kiện đủ (ôn lại 附近 sẽ học ngay bên dưới).",
        "pair": "只要……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "很方便",
        "py": "hěn fāngbiàn",
        "vn": "rất tiện"
      },
      {
        "zh": "比较方便",
        "py": "bǐjiào fāngbiàn",
        "vn": "khá tiện"
      },
      {
        "zh": "不方便",
        "py": "bù fāngbiàn",
        "vn": "bất tiện"
      },
      {
        "zh": "方便的时候",
        "py": "fāngbiàn de shíhou",
        "vn": "lúc tiện"
      },
      {
        "zh": "交通方便",
        "py": "jiāotōng fāngbiàn",
        "vn": "giao thông thuận tiện"
      }
    ],
    "patterns": [
      {
        "s": "N + 很 + 方便",
        "m": "Cái gì đó rất tiện"
      },
      {
        "s": "方便 ↔ 麻烦",
        "m": "Tiện lợi ↔ phiền phức"
      }
    ]
  },
  {
    "n": 7,
    "zh": "自行车",
    "py": "zìxíngchē",
    "pos": "Danh từ",
    "vn": "xe đạp",
    "hv": "tự hành xa",
    "em": "🚲",
    "lesson": 3,
    "explain": [
      "Phương tiện hai bánh di chuyển bằng cách đạp."
    ],
    "usage": "Danh từ; lượng từ đi kèm là 辆: 一辆自行车.",
    "collo": [
      "一辆自行车",
      "骑自行车",
      "买自行车"
    ],
    "ex_zh": "我还打算买辆自行车，骑车七八分钟就能到。",
    "ex_py": "Wǒ hái dǎsuàn mǎi liàng zìxíngchē, qí chē qī-bā fēnzhōng jiù néng dào.",
    "ex_vn": "Mình còn định mua một chiếc xe đạp, đi xe bảy tám phút là đến được.",
    "exList": [
      {
        "zh": "我还打算买辆自行车，骑车七八分钟就能到。",
        "py": "Wǒ hái dǎsuàn mǎi liàng zìxíngchē, qí chē qī-bā fēnzhōng jiù néng dào.",
        "vn": "Mình còn định mua một chiếc xe đạp, đi xe bảy tám phút là đến được."
      },
      {
        "zh": "那辆太旧了，要换一辆，很便宜，两三百块钱。",
        "py": "Nà liàng tài jiù le, yào huàn yí liàng, hěn piányi, liǎng-sān bǎi kuài qián.",
        "vn": "Chiếc đó cũ quá rồi, phải đổi cái khác, rất rẻ, chỉ hai ba trăm đồng thôi."
      },
      {
        "zh": "一百多？自行车啊！",
        "py": "Yìbǎi duō? Zìxíngchē a!",
        "vn": "Hơn một trăm á? Xe đạp cơ đấy!"
      }
    ],
    "hanzi": [],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chiếc xe đạp đó cũ quá rồi, nếu có tiền thì đổi cái mới đi.",
        "answer": "那辆自行车太旧了，如果有钱，就换一辆新的吧。",
        "answerPy": "Nà liàng zìxíngchē tài jiù le, rúguǒ yǒu qián, jiù huàn yí liàng xīn de ba.",
        "note": "一辆自行车 — lượng từ 辆; 旧 dùng cho đồ vật, 老 cho người.",
        "pair": "如果……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tuy chiếc xe đạp đó cũ nhưng đi vẫn được.",
        "answer": "虽然那辆自行车很旧，但是骑起来还可以。",
        "answerPy": "Suīrán nà liàng zìxíngchē hěn jiù, dànshì qí qǐlai hái kěyǐ.",
        "note": "虽然……但是…… diễn tả sự tương phản.",
        "pair": "虽然……但是……"
      }
    ],
    "colloFull": [
      {
        "zh": "一辆自行车",
        "py": "yí liàng zìxíngchē",
        "vn": "một chiếc xe đạp"
      },
      {
        "zh": "骑自行车",
        "py": "qí zìxíngchē",
        "vn": "đi xe đạp"
      },
      {
        "zh": "买自行车",
        "py": "mǎi zìxíngchē",
        "vn": "mua xe đạp"
      },
      {
        "zh": "旧自行车",
        "py": "jiù zìxíngchē",
        "vn": "xe đạp cũ"
      },
      {
        "zh": "自行车坏了",
        "py": "zìxíngchē huài le",
        "vn": "xe đạp hỏng rồi"
      }
    ],
    "patterns": [
      {
        "s": "một + 辆 + 自行车",
        "m": "Lượng từ 辆 (bài 2) cho xe cộ"
      },
      {
        "s": "自行 + 车",
        "m": "Xe (车) tự (自) chạy (行)"
      }
    ]
  },
  {
    "n": 8,
    "zh": "骑",
    "py": "qí",
    "pos": "Động từ",
    "vn": "cưỡi, đi (xe)",
    "hv": "kỵ",
    "em": "🚴",
    "lesson": 3,
    "explain": [
      "Ngồi lên và điều khiển một phương tiện hai bánh hoặc động vật."
    ],
    "usage": "Động từ, mang tân ngữ trực tiếp: 骑 + [xe/ngựa] (骑自行车, 骑车).",
    "collo": [
      "骑自行车",
      "骑车",
      "骑马"
    ],
    "ex_zh": "我还打算买辆自行车，骑车七八分钟就能到。",
    "ex_py": "Wǒ hái dǎsuàn mǎi liàng zìxíngchē, qí chē qī-bā fēnzhōng jiù néng dào.",
    "ex_vn": "Mình còn định mua một chiếc xe đạp, đi xe bảy tám phút là đến được.",
    "exList": [
      {
        "zh": "我还打算买辆自行车，骑车七八分钟就能到。",
        "py": "Wǒ hái dǎsuàn mǎi liàng zìxíngchē, qí chē qī-bā fēnzhōng jiù néng dào.",
        "vn": "Mình còn định mua một chiếc xe đạp, đi xe bảy tám phút là đến được."
      },
      {
        "zh": "这个时间，骑车比坐公共汽车快得多。",
        "py": "Zhège shíjiān, qí chē bǐ zuò gōnggòngqìchē kuài de duō.",
        "vn": "Giờ này, đi xe đạp nhanh hơn nhiều so với đi xe buýt."
      },
      {
        "zh": "去中山南路骑自行车快还是坐公共汽车快？",
        "py": "Qù Zhōngshān nánlù qí zìxíngchē kuài háishi zuò gōnggòngqìchē kuài?",
        "vn": "Đi đường Trung Sơn Nam đi xe đạp nhanh hay đi xe buýt nhanh?"
      }
    ],
    "hanzi": [
      {
        "c": "骑",
        "p": "qí",
        "type": "左右结构 · Trái-phải",
        "st": 11,
        "ord": "马 trái → 奇 phải",
        "rad": "马 (mã – ngựa)",
        "mean": "cưỡi, đi (xe)",
        "tip": "马(ngựa) + 奇(đơn lẻ) → ngồi một mình trên NGỰA = CƯỠI, mở rộng nghĩa ĐI (xe đạp, xe máy).",
        "cf": "崎 (qí – \"gập ghềnh\", có bộ 山\")",
        "w": "骑车 / 骑自行车 / 骑马"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Buổi sáng sớm, đi xe đạp nhanh hơn đi bộ nhiều.",
        "answer": "早上，骑自行车比走路快得多。",
        "answerPy": "Zǎoshang, qí zìxíngchē bǐ zǒulù kuài de duō.",
        "note": "A比B+tính từ+得多 diễn tả mức chênh lệch lớn (điểm ngữ pháp bài này).",
        "pair": "比……得多……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu trời không mưa thì tôi thích đi xe đạp đi làm.",
        "answer": "如果不下雨，我喜欢骑自行车上班。",
        "answerPy": "Rúguǒ bú xiàyǔ, wǒ xǐhuan qí zìxíngchē shàngbān.",
        "note": "如果……就…… (ở đây rút gọn) diễn tả giả thiết.",
        "pair": "如果……"
      }
    ],
    "colloFull": [
      {
        "zh": "骑自行车",
        "py": "qí zìxíngchē",
        "vn": "đi xe đạp"
      },
      {
        "zh": "骑车",
        "py": "qí chē",
        "vn": "đạp xe"
      },
      {
        "zh": "骑马",
        "py": "qí mǎ",
        "vn": "cưỡi ngựa"
      },
      {
        "zh": "骑车去",
        "py": "qí chē qù",
        "vn": "đạp xe đi"
      },
      {
        "zh": "骑了半个小时",
        "py": "qí le bàn gè xiǎoshí",
        "vn": "đạp xe nửa tiếng"
      }
    ],
    "patterns": [
      {
        "s": "骑 + 自行车 / 马",
        "m": "Dùng cho phương tiện NGỒI DẠNG CHÂN HAI BÊN"
      },
      {
        "s": "骑 (xe đạp, ngựa) ≠ 坐 (ô tô, tàu, máy bay)"
      }
    ]
  },
  {
    "n": 9,
    "zh": "旧",
    "py": "jiù",
    "pos": "Tính từ",
    "vn": "cũ",
    "hv": "cựu",
    "em": "📦",
    "lesson": 3,
    "explain": [
      "Đã qua sử dụng lâu, không còn mới, trái nghĩa với 新."
    ],
    "usage": "Tính từ, làm vị ngữ hoặc định ngữ: 很旧, 旧车.",
    "collo": [
      "太旧了",
      "旧车",
      "旧衣服"
    ],
    "ex_zh": "那辆太旧了，要换一辆。",
    "ex_py": "Nà liàng tài jiù le, yào huàn yí liàng.",
    "ex_vn": "Chiếc đó cũ quá rồi, phải đổi cái khác.",
    "exList": [
      {
        "zh": "那辆太旧了，要换一辆。",
        "py": "Nà liàng tài jiù le, yào huàn yí liàng.",
        "vn": "Chiếc đó cũ quá rồi, phải đổi cái khác."
      },
      {
        "zh": "听说你们店可以用旧车换新车？",
        "py": "Tīngshuō nǐmen diàn kěyǐ yòng jiù chē huàn xīn chē?",
        "vn": "Nghe nói cửa hàng các bạn có thể dùng xe cũ đổi xe mới à?"
      },
      {
        "zh": "我那辆旧车送给你吧。",
        "py": "Wǒ nà liàng jiù chē sòng gěi nǐ ba.",
        "vn": "Chiếc xe cũ đó của tôi tặng bạn luôn nhé."
      }
    ],
    "hanzi": [
      {
        "c": "旧",
        "p": "jiù",
        "type": "半包围结构 · Bán bao vây",
        "st": 5,
        "ord": "日 trên → 一+丨 dưới",
        "rad": "日 (nhật)",
        "mean": "cũ",
        "tip": "Chữ giản thể mô phỏng hình chiếc lồng đèn cũ (biến thể từ chữ phồn thể 舊) → CŨ, trái nghĩa với 新.",
        "cf": "日 (rì – \"mặt trời, ngày\", không có nét dưới\")",
        "w": "旧车 / 很旧 / 新旧"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chiếc xe này rẻ hơn chiếc kia hai ba trăm đồng, vì nó hơi cũ.",
        "answer": "这辆车比那辆便宜两三百块钱，因为它有点儿旧。",
        "answerPy": "Zhè liàng chē bǐ nà liàng piányi liǎng-sān bǎi kuài qián, yīnwèi tā yǒudiǎnr jiù.",
        "note": "A比B便宜+số tiền diễn tả mức chênh lệch cụ thể.",
        "pair": "因为……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tuy chiếc áo này cũ nhưng tôi vẫn rất thích.",
        "answer": "虽然这件衣服旧了，但是我还是很喜欢。",
        "answerPy": "Suīrán zhè jiàn yīfu jiù le, dànshì wǒ háishi hěn xǐhuan.",
        "note": "虽然……但是…… diễn tả sự tương phản.",
        "pair": "虽然……但是……"
      }
    ],
    "colloFull": [
      {
        "zh": "太旧了",
        "py": "tài jiù le",
        "vn": "cũ quá rồi"
      },
      {
        "zh": "旧车",
        "py": "jiù chē",
        "vn": "xe cũ"
      },
      {
        "zh": "旧衣服",
        "py": "jiù yīfu",
        "vn": "quần áo cũ"
      },
      {
        "zh": "又旧又小",
        "py": "yòu jiù yòu xiǎo",
        "vn": "vừa cũ vừa nhỏ"
      },
      {
        "zh": "旧的换新的",
        "py": "jiù de huàn xīn de",
        "vn": "đổi cũ lấy mới"
      }
    ],
    "patterns": [
      {
        "s": "N + 太旧了",
        "m": "Cái gì đó cũ quá rồi"
      },
      {
        "s": "旧 ↔ 新",
        "m": "Cũ ↔ mới — 旧 dùng cho ĐỒ VẬT, 老 cho người"
      }
    ]
  },
  {
    "n": 10,
    "zh": "换",
    "py": "huàn",
    "pos": "Động từ",
    "vn": "đổi, thay thế",
    "hv": "hoán",
    "em": "🔄",
    "lesson": 3,
    "explain": [
      "Thay thế vật này bằng vật khác."
    ],
    "usage": "Động từ, mang tân ngữ trực tiếp: 换 + [vật] (换一辆, 换车).",
    "collo": [
      "换一辆",
      "换车",
      "换钱"
    ],
    "ex_zh": "那辆太旧了，要换一辆。",
    "ex_py": "Nà liàng tài jiù le, yào huàn yí liàng.",
    "ex_vn": "Chiếc đó cũ quá rồi, phải đổi cái khác.",
    "exList": [
      {
        "zh": "那辆太旧了，要换一辆。",
        "py": "Nà liàng tài jiù le, yào huàn yí liàng.",
        "vn": "Chiếc đó cũ quá rồi, phải đổi cái khác."
      },
      {
        "zh": "听说你们店可以用旧车换新车？",
        "py": "Tīngshuō nǐmen diàn kěyǐ yòng jiù chē huàn xīn chē?",
        "vn": "Nghe nói cửa hàng các bạn có thể dùng xe cũ đổi xe mới à?"
      },
      {
        "zh": "又换了？你已经换了四五辆了吧？",
        "py": "Yòu huàn le? Nǐ yǐjīng huànle sì-wǔ liàng le ba?",
        "vn": "Lại đổi nữa à? Bạn đổi bốn năm chiếc rồi nhỉ?"
      }
    ],
    "hanzi": [
      {
        "c": "换",
        "p": "huàn",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "扌 trái → 奂 phải",
        "rad": "扌 (thủ – tay)",
        "mean": "đổi, thay thế",
        "tip": "扌(tay) + 奂(sáng sủa, mới mẻ) → dùng TAY thay đổi để có cái MỚI hơn = ĐỔI.",
        "cf": "唤 (huàn – \"gọi\", có bộ 口\")",
        "w": "换车 / 换钱 / 交换"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn đổi bốn năm cái điện thoại rồi phải không? Đổi nhiều thế thì tốn tiền lắm.",
        "answer": "你已经换了四五个手机了吧？换这么多，太花钱了。",
        "answerPy": "Nǐ yǐjīng huànle sì-wǔ ge shǒujī le ba? Huàn zhème duō, tài huāqián le.",
        "note": "四五个 — khoảng bốn năm cái.",
        "pair": "……吧？"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu chiếc xe này hỏng thì bạn nên đổi cái mới đi.",
        "answer": "如果这辆车坏了，你就应该换一辆新的。",
        "answerPy": "Rúguǒ zhè liàng chē huài le, nǐ jiù yīnggāi huàn yí liàng xīn de.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "换一辆",
        "py": "huàn yí liàng",
        "vn": "đổi chiếc khác"
      },
      {
        "zh": "换车",
        "py": "huàn chē",
        "vn": "đổi xe"
      },
      {
        "zh": "换钱",
        "py": "huàn qián",
        "vn": "đổi tiền"
      },
      {
        "zh": "换新的",
        "py": "huàn xīn de",
        "vn": "đổi cái mới"
      },
      {
        "zh": "换个地方",
        "py": "huàn gè dìfang",
        "vn": "đổi chỗ khác"
      }
    ],
    "patterns": [
      {
        "s": "换 + 一 + lượng từ",
        "m": "Đổi lấy một cái khác"
      },
      {
        "s": "把 + N + 换成 + N",
        "m": "Đổi cái này thành cái kia"
      }
    ]
  },
  {
    "n": 11,
    "zh": "地方",
    "py": "dìfang",
    "pos": "Danh từ",
    "vn": "chỗ, nơi",
    "hv": "địa phương",
    "em": "📍",
    "lesson": 4,
    "explain": [
      "Vị trí, khu vực cụ thể nào đó."
    ],
    "usage": "Danh từ; làm định ngữ hoặc đứng độc lập: 这个地方, 找地方.",
    "collo": [
      "这个地方",
      "找地方",
      "安静的地方"
    ],
    "ex_zh": "这两个地方的房子一样吗？",
    "ex_py": "Zhè liǎng ge dìfang de fángzi yíyàng ma?",
    "ex_vn": "Nhà ở hai chỗ này có giống nhau không?",
    "exList": [
      {
        "zh": "这两个地方的房子一样吗？",
        "py": "Zhè liǎng ge dìfang de fángzi yíyàng ma?",
        "vn": "Nhà ở hai chỗ này có giống nhau không?"
      },
      {
        "zh": "走，找个环境好的地方，我早就想跟你聊聊了。",
        "py": "Zǒu, zhǎo ge huánjìng hǎo de dìfang, wǒ zǎo jiù xiǎng gēn nǐ liáoliao le.",
        "vn": "Đi nào, tìm chỗ nào môi trường tốt, mình muốn nói chuyện với bạn từ lâu rồi."
      },
      {
        "zh": "我很高兴你们喜欢这个地方，下次我们再来。",
        "py": "Wǒ hěn gāoxìng nǐmen xǐhuan zhège dìfang, xià cì wǒmen zài lái.",
        "vn": "Tôi rất vui vì các bạn thích chỗ này, lần sau chúng ta lại đến."
      }
    ],
    "hanzi": [
      {
        "c": "方",
        "p": "fāng",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "nét liền",
        "rad": "方 (phương)",
        "mean": "phương hướng, vuông",
        "tip": "Chữ tượng hình mô phỏng hai chiếc thuyền buộc nhau (hoặc lưỡi cày) → PHƯƠNG HƯỚNG; 地方 = \"khoảnh đất theo hướng nào đó\" = NƠI, CHỖ.",
        "cf": "放 (fàng – \"đặt, thả\", có bộ 攵\")",
        "w": "地方 / 方便 / 四方"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Ngôi nhà đó môi trường rất tốt, chủ yếu là yên tĩnh.",
        "answer": "那个地方环境很好，主要是很安静。",
        "answerPy": "Nàge dìfang huánjìng hěn hǎo, zhǔyào shì hěn ānjìng.",
        "note": "主要是 diễn tả lý do chính (ôn lại 环境/主要 sẽ học ngay bên dưới).",
        "pair": "要是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn tìm được chỗ yên tĩnh thì báo cho tôi biết nhé.",
        "answer": "如果你找到安静的地方，就告诉我吧。",
        "answerPy": "Rúguǒ nǐ zhǎodào ānjìng de dìfang, jiù gàosu wǒ ba.",
        "note": "如果……就…… diễn tả giả thiết — kết quả (ôn lại 安静 đã học ở Bài 8).",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "这个地方",
        "py": "zhège dìfang",
        "vn": "chỗ này"
      },
      {
        "zh": "找地方",
        "py": "zhǎo dìfang",
        "vn": "tìm chỗ"
      },
      {
        "zh": "安静的地方",
        "py": "ānjìng de dìfang",
        "vn": "nơi yên tĩnh"
      },
      {
        "zh": "什么地方",
        "py": "shénme dìfang",
        "vn": "chỗ nào"
      },
      {
        "zh": "好地方",
        "py": "hǎo dìfang",
        "vn": "chỗ tốt"
      }
    ],
    "patterns": [
      {
        "s": "Adj + 的 + 地方",
        "m": "Nơi thế nào: 安静的地方"
      },
      {
        "s": "地方 (nơi chốn) — 方 đọc nhẹ: dìfang"
      }
    ]
  },
  {
    "n": 12,
    "zh": "中介",
    "py": "zhōngjiè",
    "pos": "Danh từ",
    "vn": "môi giới",
    "hv": "trung giới",
    "em": "🤝",
    "lesson": 4,
    "explain": [
      "Người/tổ chức đứng giữa kết nối hai bên, thường dùng cho môi giới nhà đất."
    ],
    "usage": "Danh từ, làm chủ ngữ hoặc tân ngữ trong câu.",
    "collo": [
      "房屋中介",
      "中介公司",
      "找中介"
    ],
    "ex_zh": "这两个地方的房子一样吗？不一样。",
    "ex_py": "Zhè liǎng ge dìfang de fángzi yíyàng ma? Bù yíyàng.",
    "ex_vn": "Nhà ở hai chỗ này có giống nhau không? Không giống.",
    "exList": [
      {
        "zh": "这两个地方的房子一样吗？不一样。",
        "py": "Zhè liǎng ge dìfang de fángzi yíyàng ma? Bù yíyàng.",
        "vn": "Nhà ở hai chỗ này có giống nhau không? Không giống."
      },
      {
        "zh": "您看，学校外边的房子比学校里边的大一些。",
        "py": "Nín kàn, xuéxiào wàibian de fángzi bǐ xuéxiào lǐbian de dà yìxiē.",
        "vn": "Anh xem, nhà bên ngoài trường to hơn nhà bên trong trường một chút."
      },
      {
        "zh": "学校里边比学校外边方便，附近有三四个车站。",
        "py": "Xuéxiào lǐbian bǐ xuéxiào wàibian fāngbiàn, fùjìn yǒu sān-sì ge chēzhàn.",
        "vn": "Bên trong trường tiện hơn bên ngoài trường, gần đó có ba bốn trạm xe."
      }
    ],
    "hanzi": [
      {
        "c": "介",
        "p": "jiè",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "nét liền",
        "rad": "人 (nhân – người)",
        "mean": "ở giữa, giới thiệu",
        "tip": "Chữ tượng hình mô phỏng người đứng GIỮA hai bên → mở rộng nghĩa GIỚI THIỆU, MÔI GIỚI.",
        "cf": "个 (gè – lượng từ, nét gần giống\")",
        "w": "中介 / 介绍"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bên môi giới nói nhà ngoài trường tuy to hơn, nhưng đi lại không tiện bằng.",
        "answer": "中介说学校外边的房子虽然比学校里边的大一些，但是没有里边的方便。",
        "answerPy": "Zhōngjiè shuō xuéxiào wàibian de fángzi suīrán bǐ xuéxiào lǐbian de dà yìxiē, dànshì méiyǒu lǐbian de fāngbiàn.",
        "note": "A 比 B + Adj + 一些 — hơn một chút.",
        "pair": "虽然……但是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn muốn thuê nhà thì nên hỏi người môi giới.",
        "answer": "如果你想租房子，就应该问问中介。",
        "answerPy": "Rúguǒ nǐ xiǎng zū fángzi, jiù yīnggāi wènwen zhōngjiè.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "房屋中介",
        "py": "fáng wū zhōngjiè",
        "vn": "môi giới nhà đất"
      },
      {
        "zh": "中介公司",
        "py": "zhōngjiè gōngsī",
        "vn": "công ty môi giới"
      },
      {
        "zh": "找中介",
        "py": "zhǎo zhōngjiè",
        "vn": "tìm môi giới"
      },
      {
        "zh": "中介说",
        "py": "zhōngjiè shuō",
        "vn": "bên môi giới nói"
      },
      {
        "zh": "通过中介",
        "py": "tōngguò zhōngjiè",
        "vn": "qua môi giới"
      }
    ],
    "patterns": [
      {
        "s": "找 + 中介",
        "m": "Tìm bên môi giới"
      },
      {
        "s": "中 + 介",
        "m": "Người đứng giữa (中) giới thiệu (介)"
      }
    ]
  },
  {
    "n": 13,
    "zh": "主要",
    "py": "zhǔyào",
    "pos": "Tính từ",
    "vn": "chủ yếu",
    "hv": "chủ yếu",
    "em": "⭐",
    "lesson": 4,
    "explain": [
      "Quan trọng nhất, đóng vai trò chính."
    ],
    "usage": "Tính từ/phó từ, thường đứng đầu vị ngữ: 主要是 + [lý do chính].",
    "collo": [
      "主要是",
      "主要原因",
      "最主要"
    ],
    "ex_zh": "大小没关系，主要是环境，哪个更安静？",
    "ex_py": "Dàxiǎo méi guānxi, zhǔyào shì huánjìng, nǎge gèng ānjìng?",
    "ex_vn": "To nhỏ không quan trọng, chủ yếu là môi trường, chỗ nào yên tĩnh hơn?",
    "exList": [
      {
        "zh": "大小没关系，主要是环境，哪个更安静？",
        "py": "Dàxiǎo méi guānxi, zhǔyào shì huánjìng, nǎge gèng ānjìng?",
        "vn": "To nhỏ không quan trọng, chủ yếu là môi trường, chỗ nào yên tĩnh hơn?"
      },
      {
        "zh": "我爸爸身体那么好，主要是因为每天锻炼。",
        "py": "Wǒ bàba shēntǐ nàme hǎo, zhǔyào shì yīnwèi měitiān duànliàn.",
        "vn": "Bố tôi sức khỏe tốt thế, chủ yếu là vì mỗi ngày đều tập thể dục."
      },
      {
        "zh": "我儿子的学习比以前好多了，主要是他有兴趣了。",
        "py": "Wǒ érzi de xuéxí bǐ yǐqián hǎoduō le, zhǔyào shì tā yǒu xìngqù le.",
        "vn": "Việc học của con trai tôi tốt hơn trước nhiều, chủ yếu là vì nó có hứng thú rồi."
      }
    ],
    "hanzi": [
      {
        "c": "要",
        "p": "yào",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "覀 trên → 女 dưới",
        "rad": "覀 (á)",
        "mean": "cần, quan trọng",
        "tip": "Chữ cổ mô phỏng người phụ nữ chống hai tay vào eo (điểm mấu chốt cơ thể) → nghĩa ĐIỂM MẤU CHỐT, mở rộng thành QUAN TRỌNG, CẦN.",
        "cf": "腰 (yāo – \"cái eo\", có bộ 月\")",
        "w": "主要 / 要求 / 需要"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "To nhỏ không quan trọng, chủ yếu là môi trường.",
        "answer": "大小没关系，主要是环境。",
        "answerPy": "Dàxiǎo méi guānxi, zhǔyào shì huánjìng.",
        "note": "主要是 giới thiệu lý do/yếu tố chính (ôn lại 环境 vừa học trong bài này).",
        "pair": "要是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Vì chủ yếu là môi trường yên tĩnh nên tôi thích căn nhà đó.",
        "answer": "因为主要是环境安静，所以我喜欢那个房子。",
        "answerPy": "Yīnwèi zhǔyào shì huánjìng ānjìng, suǒyǐ wǒ xǐhuan nàge fángzi.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      }
    ],
    "colloFull": [
      {
        "zh": "主要是",
        "py": "zhǔyào shì",
        "vn": "chủ yếu là"
      },
      {
        "zh": "主要原因",
        "py": "zhǔyào yuányīn",
        "vn": "nguyên nhân chính"
      },
      {
        "zh": "最主要",
        "py": "zuì zhǔyào",
        "vn": "chủ yếu nhất"
      },
      {
        "zh": "主要问题",
        "py": "zhǔyào wèntí",
        "vn": "vấn đề chính"
      },
      {
        "zh": "主要看环境",
        "py": "zhǔyào kàn huánjìng",
        "vn": "chủ yếu xem môi trường"
      }
    ],
    "patterns": [
      {
        "s": "主要 + 是 + …",
        "m": "Chủ yếu là …"
      },
      {
        "s": "主要的 + N",
        "m": "Cái chính: 主要原因, 主要问题"
      }
    ]
  },
  {
    "n": 14,
    "zh": "环境",
    "py": "huánjìng",
    "pos": "Danh từ",
    "vn": "môi trường",
    "hv": "hoàn cảnh",
    "em": "🌳",
    "lesson": 4,
    "explain": [
      "Điều kiện xung quanh nơi sinh sống hoặc làm việc."
    ],
    "usage": "Danh từ; làm chủ ngữ hoặc tân ngữ: 环境好, 环境安静.",
    "collo": [
      "环境好",
      "环境安静",
      "学校环境"
    ],
    "ex_zh": "大小没关系，主要是环境，哪个更安静？",
    "ex_py": "Dàxiǎo méi guānxi, zhǔyào shì huánjìng, nǎge gèng ānjìng?",
    "ex_vn": "To nhỏ không quan trọng, chủ yếu là môi trường, chỗ nào yên tĩnh hơn?",
    "exList": [
      {
        "zh": "大小没关系，主要是环境，哪个更安静？",
        "py": "Dàxiǎo méi guānxi, zhǔyào shì huánjìng, nǎge gèng ānjìng?",
        "vn": "To nhỏ không quan trọng, chủ yếu là môi trường, chỗ nào yên tĩnh hơn?"
      },
      {
        "zh": "走，找个环境好的地方，我早就想跟你聊聊了。",
        "py": "Zǒu, zhǎo ge huánjìng hǎo de dìfang, wǒ zǎo jiù xiǎng gēn nǐ liáoliao le.",
        "vn": "Đi nào, tìm chỗ nào môi trường tốt, mình muốn nói chuyện với bạn từ lâu rồi."
      },
      {
        "zh": "这家饭馆的环境真好，菜也很好吃。",
        "py": "Zhè jiā fànguǎn de huánjìng zhēn hǎo, cài yě hěn hǎochī.",
        "vn": "Quán ăn này môi trường đẹp thật, đồ ăn cũng ngon."
      }
    ],
    "hanzi": [
      {
        "c": "境",
        "p": "jìng",
        "type": "左右结构 · Trái-phải",
        "st": 14,
        "ord": "土 trái → 竟 phải",
        "rad": "土 (thổ – đất)",
        "mean": "cảnh, biên giới",
        "tip": "土(đất) + 竟(cuối cùng, hết) → RANH GIỚI của một vùng đất, mở rộng nghĩa MÔI TRƯỜNG, HOÀN CẢNH.",
        "cf": "镜 (jìng – \"gương, kính\", có bộ 钅\")",
        "w": "环境 / 边境 / 环境好"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bên trong trường không yên tĩnh bằng bên ngoài, cho nên tôi muốn thuê nhà bên ngoài.",
        "answer": "因为学校里边的没有学校外边的那么安静，所以我想租外边的房子。",
        "answerPy": "Yīnwèi xuéxiào lǐbian de méiyǒu xuéxiào wàibian de nàme ānjìng, suǒyǐ wǒ xiǎng zū wàibian de fángzi.",
        "note": "A 没有 B 那么 + Adj — A không bằng B đến mức đó.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu môi trường yên tĩnh thì tôi sẽ thuê căn nhà đó.",
        "answer": "如果环境安静，我就租那个房子。",
        "answerPy": "Rúguǒ huánjìng ānjìng, wǒ jiù zū nàge fángzi.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "环境好",
        "py": "huánjìng hǎo",
        "vn": "môi trường tốt"
      },
      {
        "zh": "环境安静",
        "py": "huánjìng ānjìng",
        "vn": "môi trường yên tĩnh"
      },
      {
        "zh": "学校环境",
        "py": "xuéxiào huánjìng",
        "vn": "môi trường trường học"
      },
      {
        "zh": "学习环境",
        "py": "xuéxí huánjìng",
        "vn": "môi trường học tập"
      },
      {
        "zh": "环境不太好",
        "py": "huánjìng bú tài hǎo",
        "vn": "môi trường không tốt lắm"
      }
    ],
    "patterns": [
      {
        "s": "环境 + 好 / 安静",
        "m": "Môi trường tốt, yên tĩnh"
      },
      {
        "s": "环 + 境",
        "m": "Khung cảnh (境) bao quanh (环)"
      }
    ]
  },
  {
    "n": 15,
    "zh": "附近",
    "py": "fùjìn",
    "pos": "Danh từ",
    "vn": "vùng lân cận",
    "hv": "phụ cận",
    "em": "🗺️",
    "lesson": 4,
    "explain": [
      "Khu vực gần một địa điểm nào đó."
    ],
    "usage": "Danh từ chỉ nơi chốn; đứng độc lập hoặc làm định ngữ: 附近有, 学校附近.",
    "collo": [
      "附近有",
      "学校附近",
      "附近的超市"
    ],
    "ex_zh": "学校里边比学校外边方便，附近有三四个车站。",
    "ex_py": "Xuéxiào lǐbian bǐ xuéxiào wàibian fāngbiàn, fùjìn yǒu sān-sì ge chēzhàn.",
    "ex_vn": "Bên trong trường tiện hơn bên ngoài trường, gần đó có ba bốn trạm xe.",
    "exList": [
      {
        "zh": "学校里边比学校外边方便，附近有三四个车站。",
        "py": "Xuéxiào lǐbian bǐ xuéxiào wàibian fāngbiàn, fùjìn yǒu sān-sì ge chēzhàn.",
        "vn": "Bên trong trường tiện hơn bên ngoài trường, gần đó có ba bốn trạm xe."
      },
      {
        "zh": "这儿附近有没有安静点儿的咖啡店？",
        "py": "Zhèr fùjìn yǒu méiyǒu ānjìng diǎnr de kāfēidiàn?",
        "vn": "Gần đây có quán cà phê nào yên tĩnh hơn không?"
      },
      {
        "zh": "楼上有个咖啡店，比这儿安静得多。",
        "py": "Lóushàng yǒu ge kāfēidiàn, bǐ zhèr ānjìng de duō.",
        "vn": "Trên lầu có một quán cà phê, yên tĩnh hơn ở đây nhiều."
      }
    ],
    "hanzi": [
      {
        "c": "附",
        "p": "fù",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "阝 trái → 付 phải",
        "rad": "阝 (phụ – gò đất)",
        "mean": "gần kề, phụ thuộc",
        "tip": "阝(gò đất) + 付(giao cho, gắn liền) → mảnh đất GẮN LIỀN kề bên = GẦN KỀ; 附近 = vùng đất gần đó.",
        "cf": "付 (fù – \"trả tiền\", không có bộ 阝\")",
        "w": "附近 / 附近的超市"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Gần đó có ba bốn trạm xe, nên đi đâu cũng rất tiện.",
        "answer": "因为附近有三四个车站，所以去哪儿都很方便。",
        "answerPy": "Yīnwèi fùjìn yǒu sān-sì ge chēzhàn, suǒyǐ qù nǎr dōu hěn fāngbiàn.",
        "note": "nơi chốn + 附近 — 附近 đứng sau.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu gần đây có siêu thị thì sẽ rất tiện.",
        "answer": "如果附近有超市，就会很方便。",
        "answerPy": "Rúguǒ fùjìn yǒu chāoshì, jiù huì hěn fāngbiàn.",
        "note": "如果……就…… diễn tả giả thiết — kết quả (ôn lại 超市 đã học ở Bài 4).",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "附近有",
        "py": "fùjìn yǒu",
        "vn": "gần đây có"
      },
      {
        "zh": "学校附近",
        "py": "xuéxiào fùjìn",
        "vn": "gần trường"
      },
      {
        "zh": "附近的超市",
        "py": "fùjìn de chāoshì",
        "vn": "siêu thị gần đó"
      },
      {
        "zh": "住在附近",
        "py": "zhù zài fùjìn",
        "vn": "sống gần đây"
      },
      {
        "zh": "附近很方便",
        "py": "fùjìn hěn fāngbiàn",
        "vn": "quanh đây rất tiện"
      }
    ],
    "patterns": [
      {
        "s": "nơi chốn + 附近",
        "m": "Gần nơi nào — 附近 đứng SAU"
      },
      {
        "s": "附近 + 有 + N",
        "m": "Gần đây có cái gì"
      }
    ]
  }
];

const wuData = [
  {img:'📏',label:'个子',py:'gèzi',letter:'A'},
  {img:'📜',label:'历史',py:'lìshǐ',letter:'B'},
  {img:'🔢',label:'数学',py:'shùxué',letter:'C'},
  {img:'🚲',label:'自行车',py:'zìxíngchē',letter:'D'},
  {img:'📍',label:'地方',py:'dìfang',letter:'E'},
  {img:'🌳',label:'环境',py:'huánjìng',letter:'F'},
];

var dialogData = [
  {scene:'在教室 · Trong lớp học (so sánh chiều cao)',
   preQuiz:[
     {q:'谁个子高？',opts:['马可','大山','一样高'],ans:0},
     {q:'谁年纪大？',opts:['大山','马可','一样大'],ans:0},
     {q:'谁的汉语说得更好？',opts:['马可','大山','一样好'],ans:0},
   ],
   lines:[
     {sp:0,zh:'大山，你和马可谁个子高？',py:'Dàshān, nǐ hé Mǎkě shéi gèzi gāo?',vn:'Đại Sơn, giữa bạn và Marco ai cao hơn?'},
     {sp:1,zh:'马可比我高，我比马可矮一点儿。',py:'Mǎkě bǐ wǒ gāo, wǒ bǐ Mǎkě ǎi yìdiǎnr.',vn:'Marco cao hơn mình, mình thấp hơn Marco một chút.'},
     {sp:0,zh:'那你们谁大？',py:'Nà nǐmen shéi dà?',vn:'Vậy ai lớn tuổi hơn?'},
     {sp:1,zh:'我比马可大两岁。',py:'Wǒ bǐ Mǎkě dà liǎng suì.',vn:'Mình lớn hơn Marco hai tuổi.'},
     {sp:0,zh:'你们谁的汉语说得更好？',py:'Nǐmen shéi de Hànyǔ shuō de gèng hǎo?',vn:'Ai trong hai bạn nói tiếng Trung giỏi hơn?'},
     {sp:1,zh:'马可比我说得好一些，我的汉语没有他好。',py:'Mǎkě bǐ wǒ shuō de hǎo yìxiē, wǒ de Hànyǔ méiyǒu tā hǎo.',vn:'Marco nói giỏi hơn mình một chút, tiếng Trung của mình không giỏi bằng cậu ấy.'},
   ]},
  {scene:'在教室 · Trong lớp học (môn học yêu thích)',
   preQuiz:[
     {q:'小明喜欢什么课？',opts:['历史课、体育课','数学课','都不喜欢'],ans:0},
     {q:'小明觉得数学怎么样？',opts:['比历史难多了','很简单','和历史一样难'],ans:0},
     {q:'他们打算每天学多长时间？',opts:['一两个小时','三四个小时','半个小时'],ans:0},
   ],
   lines:[
     {sp:1,zh:'我喜欢历史课、体育课，不喜欢数学课。',py:'Wǒ xǐhuan lìshǐ kè, tǐyù kè, bù xǐhuan shùxué kè.',vn:'Mình thích môn Lịch Sử, môn Thể Dục, không thích môn Toán.'},
     {sp:0,zh:'为什么？数学也很有意思啊。',py:'Wèi shénme? Shùxué yě hěn yǒu yìsi a.',vn:'Sao vậy? Môn Toán cũng thú vị mà.'},
     {sp:1,zh:'我觉得数学比历史难多了，我听不懂。',py:'Wǒ juéde shùxué bǐ lìshǐ nánduō le, wǒ tīng bu dǒng.',vn:'Mình thấy môn Toán khó hơn Lịch Sử nhiều, mình nghe không hiểu.'},
     {sp:0,zh:'别担心，我可以帮你。',py:'Bié dānxīn, wǒ kěyǐ bāng nǐ.',vn:'Đừng lo, mình có thể giúp bạn.'},
     {sp:1,zh:'好啊，我们每天学多长时间？',py:'Hǎo a, wǒmen měitiān xué duō cháng shíjiān?',vn:'Được đấy, mỗi ngày chúng ta học bao lâu?'},
     {sp:0,zh:'一两个小时吧。',py:'Yì-liǎng ge xiǎoshí ba.',vn:'Khoảng một hai tiếng thôi.'},
   ]},
  {scene:'在休息室 · Trong phòng giải lao',
   preQuiz:[
     {q:'小丽最近为什么来得早？',opts:['搬家了','换工作了','早起了'],ans:0},
     {q:'小丽走路要多久到公司？',opts:['二十分钟','十分钟','一个小时'],ans:0},
     {q:'小丽为什么要换自行车？',opts:['那辆太旧了','丢了','被偷了'],ans:0},
   ],
   lines:[
     {sp:0,zh:'你最近比以前来得早多了，搬家了？',py:'Nǐ zuìjìn bǐ yǐqián lái de zǎoduō le, bān jiā le?',vn:'Dạo này bạn đến sớm hơn trước nhiều, chuyển nhà rồi à?'},
     {sp:1,zh:'是啊，你不知道？我上个月就搬家了，走路二十分钟就到。',py:'Shì a, nǐ bù zhīdào? Wǒ shàng ge yuè jiù bān jiā le, zǒu lù èrshí fēnzhōng jiù dào.',vn:'Đúng vậy, bạn không biết à? Tháng trước mình chuyển nhà rồi, đi bộ hai mươi phút là đến.'},
     {sp:0,zh:'那很方便啊。',py:'Nà hěn fāngbiàn a.',vn:'Vậy tiện quá.'},
     {sp:1,zh:'我还打算买辆自行车，骑车七八分钟就能到。',py:'Wǒ hái dǎsuàn mǎi liàng zìxíngchē, qí chē qī-bā fēnzhōng jiù néng dào.',vn:'Mình còn định mua một chiếc xe đạp, đi xe bảy tám phút là đến được.'},
     {sp:0,zh:'你不是有一辆吗？',py:'Nǐ bú shì yǒu yí liàng ma?',vn:'Chẳng phải bạn có một chiếc rồi sao?'},
     {sp:1,zh:'那辆太旧了，要换一辆，很便宜，两三百块钱。',py:'Nà liàng tài jiù le, yào huàn yí liàng, hěn piányi, liǎng-sān bǎi kuài qián.',vn:'Chiếc đó cũ quá rồi, phải đổi cái khác, rất rẻ, chỉ hai ba trăm đồng thôi.'},
   ]},
  {scene:'在看房子 · Đang xem nhà',
   preQuiz:[
     {q:'学校外边和里边的房子一样吗？',opts:['不一样，外边的更大','一样大','里边的更大'],ans:0},
     {q:'大山最看重什么？',opts:['环境安不安静','房子大小','价格'],ans:0},
     {q:'学校里边方便吗？',opts:['比外边方便，附近有车站','不方便','和外边一样'],ans:0},
   ],
   lines:[
     {sp:0,zh:'这两个地方的房子一样吗？',py:'Zhè liǎng ge dìfang de fángzi yíyàng ma?',vn:'Nhà ở hai chỗ này có giống nhau không?'},
     {sp:1,zh:'不一样。您看，学校外边的房子比学校里边的大一些。',py:'Bù yíyàng. Nín kàn, xuéxiào wàibian de fángzi bǐ xuéxiào lǐbian de dà yìxiē.',vn:'Không giống. Anh xem, nhà bên ngoài trường to hơn nhà bên trong trường một chút.'},
     {sp:0,zh:'大小没关系，主要是环境，哪个更安静？',py:'Dàxiǎo méi guānxi, zhǔyào shì huánjìng, nǎge gèng ānjìng?',vn:'To nhỏ không quan trọng, chủ yếu là môi trường, chỗ nào yên tĩnh hơn?'},
     {sp:1,zh:'学校里边的没有学校外边的那么安静。',py:'Xuéxiào lǐbian de méiyǒu xuéxiào wàibian de nàme ānjìng.',vn:'Bên trong trường không yên tĩnh bằng bên ngoài trường.'},
     {sp:0,zh:'哪个方便一些呢？',py:'Nǎge fāngbiàn yìxiē ne?',vn:'Chỗ nào tiện hơn một chút?'},
     {sp:1,zh:'学校里边比学校外边方便，附近有三四个车站。',py:'Xuéxiào lǐbian bǐ xuéxiào wàibian fāngbiàn, fùjìn yǒu sān-sì ge chēzhàn.',vn:'Bên trong trường tiện hơn bên ngoài trường, gần đó có ba bốn trạm xe.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 1 · GHÉP TỪ (Collocation)
// ══════════════════════════════════════════
var matchData = [
  {left:'骑', right:'自行车'},
  {left:'找中介', right:'看房子'},
  {left:'这儿的环境', right:'很安静'},
  {left:'我家附近有', right:'两三个超市'},
  {left:'他个子不高，比我', right:'矮一点儿'},
  {left:'手机太旧了，我想', right:'换一个'},
  {left:'我最喜欢上', right:'体育课'},
  {left:'数学比历史', right:'难多了'},
];

// ══════════════════════════════════════════
// PHẦN 3a · ĐIỀN TỪ
// ══════════════════════════════════════════
var fillData = [
  {pre:'我弟弟今年十四岁，但是他的', blank:'个子', post:'已经比爸爸高了。', hint:'(vóc dáng)', ans:'个子', exp:'个子高/矮 = dáng người cao/thấp; ôn 已经……了 (HSK2).'},
  {pre:'A：你妹妹个子高吗？B：不高，她比我', blank:'矮', post:'一些。', hint:'(thấp)', ans:'矮', exp:'A 比 B + tính từ + 一些/一点儿: chênh lệch ít, 一些 đứng SAU tính từ 矮.'},
  {pre:'这次', blank:'数学', post:'考试太难了，很多题我都不会做。', hint:'(môn Toán)', ans:'数学', exp:'数学考试 = bài thi Toán; 都 + 不会 = đều không biết làm.'},
  {pre:'我对', blank:'历史', post:'很感兴趣，特别喜欢听老师讲中国以前的事情。', hint:'(lịch sử)', ans:'历史', exp:'对……感兴趣 = có hứng thú với… (ôn bài 7); 历史 = lịch sử, chuyện ngày xưa.'},
  {pre:'下午有', blank:'体育', post:'课，大家要穿运动的衣服去外面打篮球。', hint:'(thể dục)', ans:'体育', exp:'体育课 = giờ thể dục; đi kèm 运动、打篮球.'},
  {pre:'他每天', blank:'骑', post:'自行车上班，二十分钟就到公司了。', hint:'(cưỡi, đạp xe)', ans:'骑', exp:'骑 dùng cho xe đạp (ngồi giạng chân); xe buýt, taxi thì dùng 坐.'},
  {pre:'这件衬衫已经穿了好几年，有点儿', blank:'旧', post:'了。', hint:'(cũ)', ans:'旧', exp:'旧 = cũ (trái nghĩa 新); 有点儿 + tính từ = hơi… (ôn HSK2).'},
  {pre:'A：服务员，我们的房间太小了。B：那我给您', blank:'换', post:'一个大一点儿的吧。', hint:'(đổi)', ans:'换', exp:'换 + số + lượng từ = đổi cái khác; 大一点儿的 = cái to hơn một chút; 那 = vậy thì (bài 1).'},
  {pre:'我住的宾馆', blank:'附近', post:'有一个公园，早上我经常去那儿跑步。', hint:'(gần đó, xung quanh)', ans:'附近', exp:'Nơi chốn + 附近 + 有 + vật: 宾馆附近有一个公园.'},
  {pre:'这个', blank:'地方', post:'我去年来过，路我还记得。', hint:'(chỗ, nơi)', ans:'地方', exp:'这个地方 = chỗ này; ôn V + 过 (đã từng) và 记得 (bài 3).'},
  {pre:'我们找了一个', blank:'中介', post:'，他带我们看了三个房子。', hint:'(người môi giới)', ans:'中介', exp:'中介 = môi giới nhà đất; 带 + người + 看 = dẫn ai đi xem.'},
  {pre:'A：你为什么想搬家？B：', blank:'主要', post:'是因为离公司太远，每天路上要两个小时。', hint:'(chủ yếu)', ans:'主要', exp:'主要是因为…… = chủ yếu là vì…; ôn 离 + nơi chốn + 远 (HSK2).'},
  {pre:'A：坐公共汽车去吧？B：骑车更快，坐公共汽车', blank:'没有', post:'骑车方便。', hint:'(không bằng)', ans:'没有', exp:'A 没有 B + tính từ = A không bằng B (ôn 比 HSK2); không nói 不有.'},
  {pre:'A：你昨天睡了几个小时？B：太忙了，只睡了五', blank:'六', post:'个小时。', hint:'(sáu)', ans:'六', exp:'Hai số liền nhau = số ước lượng: 五六个小时 = khoảng năm sáu tiếng; số nhỏ đứng trước.'},
];

// ══════════════════════════════════════════
// PHẦN 3b · SẮP XẾP
// ══════════════════════════════════════════
var sortData = [
  {words:['我的','个子','比','我','妈妈','高','一些','。'], ans:'我的个子比我妈妈高一些。', audio:'我的个子比我妈妈高一些。'},
  {words:['骑','自行车','去','比','坐','公共汽车','快','得多','。'], ans:'骑自行车去比坐公共汽车快得多。', audio:'骑自行车去比坐公共汽车快得多。'},
  {words:['这个','地方','的','环境','没有','那儿','好','。'], ans:'这个地方的环境没有那儿好。', audio:'这个地方的环境没有那儿好。'},
  {words:['我们','班','有','十七八','个','学生','。'], ans:'我们班有十七八个学生。', audio:'我们班有十七八个学生。'},
  {words:['中介','告诉','我们','，','这个','房子','附近','有','两三家','饭馆','。'], ans:'中介告诉我们，这个房子附近有两三家饭馆。', audio:'中介告诉我们，这个房子附近有两三家饭馆。'},
  {words:['我的','手机','是','旧','的','，','我','打算','下个月','换','一个','。'], ans:'我的手机是旧的，我打算下个月换一个。', audio:'我的手机是旧的，我打算下个月换一个。'},
  {words:['我','喜欢','住','在','这儿','，','主要','是','坐车','很','方便','。'], ans:'我喜欢住在这儿，主要是坐车很方便。', audio:'我喜欢住在这儿，主要是坐车很方便。'},
  {words:['今年','夏天','比','去年','热','多了','。'], ans:'今年夏天比去年热多了。', audio:'今年夏天比去年热多了。'},
];

// ══════════════════════════════════════════
// PHẦN 3c · SỬA LỖI SAI
// ══════════════════════════════════════════
var errorFixData = [
  {wrong:'我比我哥哥很矮。',
   opts:['我比我哥哥是矮。','我很比我哥哥矮。','我比我哥哥一点儿矮。','我比我哥哥矮一点儿。'], ans:3,
   exp:'Câu 比 không dùng 很/是 trước tính từ; muốn nói chênh lệch thì thêm 一点儿 SAU tính từ: 矮一点儿.'},
  {wrong:'数学比历史多了难。',
   opts:['数学比历史难多了。','数学多了比历史难。','数学比历史难了多。','数学比历史很难多了。'], ans:0,
   exp:'多了 (hơn nhiều) đứng ngay SAU tính từ: 难多了; không thêm 很.'},
  {wrong:'你的房间真大！我的房间没有大你的房间这么。',
   opts:['你的房间真大！我的房间没有这么大你的房间。','你的房间真大！我的房间没有你的房间这么大。','你的房间真大！我的房间不有你的房间这么大。','你的房间真大！我的房间没有比你的房间这么大。'], ans:1,
   exp:'A 没有 B 这么 + tính từ = A không … bằng B: B đứng ngay sau 没有, 这么 đứng ngay trước tính từ; không nói 不有, không thêm 比.'},
  {wrong:'这次旅游我们花了三两千块钱。',
   opts:['这次旅游我们花了两三块千钱。','这次旅游我们两三千块钱花了。','这次旅游我们花了两三千块钱。','这次旅游我们花了两三千个块钱。'], ans:2,
   exp:'Số ước lượng: số nhỏ trước, số lớn sau (两三千, không nói 三两千); 块 đã là đơn vị, không thêm 个.'},
  {wrong:'他说汉语比我得好。',
   opts:['他比我说汉语得好。','他说得汉语比我好。','他说汉语比我好得。','他说汉语说得比我好。'], ans:3,
   exp:'So sánh mức độ hành động: V + 得 + 比 B + tính từ; có tân ngữ thì lặp động từ: 说汉语说得比我好 (ôn 得 HSK2).'},
  {wrong:'这个地方比那个地方有点儿远。',
   opts:['这个地方比那个地方远一点儿。','这个地方比那个地方一点儿远。','这个地方有点儿比那个地方远。','这个地方比那个地方很远。'], ans:0,
   exp:'Trong câu 比 dùng 一点儿 SAU tính từ (远一点儿), không dùng 有点儿 (有点儿 chỉ dùng khi không so sánh).'},
  {wrong:'我想换一个新自行车。',
   opts:['我想换一张新自行车。','我想换一辆新自行车。','我想换新一辆自行车。','我想一辆新自行车换。'], ans:1,
   exp:'Xe dùng lượng từ 辆 (ôn bài 2): 一辆自行车; số + lượng từ đứng trước 新 + danh từ, động từ 换 đứng trước tân ngữ.'},
];

// ══════════════════════════════════════════
// LUYỆN NÓI
// ══════════════════════════════════════════
var speakingData = {
  mode: 'ai-speak',
  intro: 'Mỗi câu là một tình huống thật, trả lời về chính bạn bằng từ và mẫu câu của Bài 10 (A 比 B + tính từ + 一点儿/得多/多了, A 没有 B + tính từ, số ước lượng 两三、七八). Bấm 🎙️ rồi nói bằng tiếng Trung — AI sẽ nghe, ghi lại câu bạn nói và chấm theo Nội dung · Mẫu câu · Từ vựng · Độ trôi chảy. Tự trả lời trước rồi mới mở “Câu mẫu” để đối chiếu.',
  tasks: [
    {
      situation: 'Bạn cho bạn mới xem ảnh gia đình, bạn ấy hỏi về chiều cao của mọi người.',
      q_zh: '你家里谁的个子最高？你比他高还是矮？',
      q_py: 'Nǐ jiā li shéi de gèzi zuì gāo? Nǐ bǐ tā gāo háishi ǎi?',
      q_vn: 'Nhà bạn ai cao nhất? Bạn cao hơn hay thấp hơn người đó?',
      grammar: { label: 'A 比 B + tính từ + 一点儿/一些/得多', any: ['一点儿', '一些', '得多', '多了'] },
      need: [
        { label: 'Nói ai cao nhất', any: ['最高', '个子'] },
        { label: 'So sánh mình với người đó', any: ['比'] }
      ],
      bonus: { label: 'So sánh thêm một người khác', any: ['差不多', '还矮', '还高', '没有'] },
      vocab: ['个子', '矮'],
      minLen: 14,
      sample: '我家里爸爸的个子最高，我比爸爸矮得多，跟妈妈差不多高。',
      sample_py: 'Wǒ jiā li bàba de gèzi zuì gāo, wǒ bǐ bàba ǎi de duō, gēn māma chàbuduō gāo.',
      sample_vn: 'Nhà tôi bố cao nhất, tôi thấp hơn bố nhiều, cao gần bằng mẹ.',
      tip: '一点儿 đứng SAU tính từ: 比他矮一点儿 — không nói 比他一点儿矮 hay 比他很矮.'
    },
    {
      situation: 'Bạn cùng lớp hỏi bạn thích môn nào và thấy môn nào khó.',
      q_zh: '历史、体育、数学，你最喜欢上什么课？哪个比较难？',
      q_py: 'Lìshǐ, tǐyù, shùxué, nǐ zuì xǐhuan shàng shénme kè? Nǎge bǐjiào nán?',
      q_vn: 'Lịch sử, thể dục, toán, bạn thích học môn nào nhất? Môn nào khó hơn?',
      grammar: { label: 'A 比 B + tính từ + 得多/多了', any: ['得多', '多了'] },
      need: [
        { label: 'Nói môn thích nhất', any: ['最喜欢', '喜欢'] },
        { label: 'So sánh hai môn', any: ['比'] }
      ],
      bonus: { label: 'Nêu lý do bằng 因为', any: ['因为', '所以'] },
      vocab: ['历史', '体育', '数学'],
      minLen: 16,
      sample: '我最喜欢上体育课。数学比历史难得多，上课的时候我经常听不懂。',
      sample_py: 'Wǒ zuì xǐhuan shàng tǐyù kè. Shùxué bǐ lìshǐ nán de duō, shàngkè de shíhou wǒ jīngcháng tīng bu dǒng.',
      sample_vn: 'Tôi thích giờ thể dục nhất. Toán khó hơn lịch sử nhiều, lúc học tôi thường nghe không hiểu.',
      tip: 'Chênh lệch nhiều: tính từ + 得多 hoặc tính từ + 多了 (难得多 / 难多了), không thêm 很.'
    },
    {
      situation: 'Đồng nghiệp mới hỏi bạn đi làm/đi học bằng gì.',
      q_zh: '你每天怎么去学校或者公司？为什么？',
      q_py: 'Nǐ měi tiān zěnme qù xuéxiào huòzhě gōngsī? Wèishénme?',
      q_vn: 'Mỗi ngày bạn đến trường hoặc công ty bằng cách nào? Vì sao?',
      grammar: { label: 'A 没有 B + tính từ (không bằng)', any: ['没有'] },
      need: [
        { label: 'Nói phương tiện', any: ['骑', '自行车', '坐', '公共汽车', '出租车', '走路'] },
        { label: 'Nói lý do (nhanh, tiện, rẻ…)', any: ['方便', '快', '便宜', '近'] }
      ],
      bonus: { label: 'Nói mất bao lâu', any: ['分钟', '小时'] },
      vocab: ['骑', '自行车', '方便'],
      minLen: 18,
      sample: '我每天骑自行车去公司，十几分钟就到了。公共汽车没有自行车快，还要等车。',
      sample_py: 'Wǒ měi tiān qí zìxíngchē qù gōngsī, shí jǐ fēnzhōng jiù dào le. Gōnggòng qìchē méiyǒu zìxíngchē kuài, hái yào děng chē.',
      sample_vn: 'Hằng ngày tôi đạp xe đến công ty, mười mấy phút là tới. Xe buýt không nhanh bằng xe đạp, còn phải chờ xe.',
      tip: '骑 dùng cho xe đạp, 坐 dùng cho xe buýt; “không bằng” nói A 没有 B + tính từ, không nói 不有.'
    },
    {
      situation: 'Thầy giáo hỏi bạn học tiếng Trung nhiều hay ít.',
      q_zh: '你每天学多长时间汉语？一个星期上几次课？',
      q_py: 'Nǐ měi tiān xué duō cháng shíjiān Hànyǔ? Yí ge xīngqī shàng jǐ cì kè?',
      q_vn: 'Mỗi ngày bạn học tiếng Trung bao lâu? Một tuần lên lớp mấy buổi?',
      grammar: { label: 'Số ước lượng: hai số liền nhau (一两、两三…)', any: ['一两', '两三', '三四', '四五', '五六', '七八', '八九'] },
      need: [
        { label: 'Nói thời gian học mỗi ngày', any: ['小时', '分钟'] },
        { label: 'Nói số buổi một tuần', any: ['次'] }
      ],
      bonus: { label: 'Nói thêm cuối tuần làm gì', any: ['周末', '复习'] },
      vocab: [],
      minLen: 16,
      sample: '我每天学一两个小时汉语，一个星期上两三次课，周末再复习一下。',
      sample_py: 'Wǒ měi tiān xué yì liǎng ge xiǎoshí Hànyǔ, yí ge xīngqī shàng liǎng sān cì kè, zhōumò zài fùxí yíxià.',
      sample_vn: 'Mỗi ngày tôi học tiếng Trung một hai tiếng, một tuần lên lớp hai ba buổi, cuối tuần ôn lại một chút.',
      tip: 'Số nhỏ đứng trước: 两三次 (không nói 三两次); lượng từ đặt sau cả hai số: 一两个小时.'
    },
    {
      situation: 'Một người bạn định chuyển đến khu bạn ở và hỏi về chỗ đó.',
      q_zh: '你现在住的地方怎么样？附近有什么？',
      q_py: 'Nǐ xiànzài zhù de dìfang zěnmeyàng? Fùjìn yǒu shénme?',
      q_vn: 'Chỗ bạn đang ở thế nào? Gần đó có gì?',
      grammar: { label: 'A 比 B + tính từ + 多了/一点儿', any: ['比'] },
      need: [
        { label: 'Nói gần đó có gì', any: ['附近'] },
        { label: 'Nhận xét môi trường', any: ['环境', '安静', '热闹', '方便'] }
      ],
      bonus: { label: 'Nói lý do chính bằng 主要', any: ['主要'] },
      vocab: ['地方', '附近', '环境', '主要'],
      minLen: 20,
      sample: '我们家附近有一个很大的超市，买东西很方便，环境也不错，比以前的家安静多了，主要是离公司也不远。',
      sample_py: 'Wǒmen jiā fùjìn yǒu yí ge hěn dà de chāoshì, mǎi dōngxi hěn fāngbiàn, huánjìng yě búcuò, bǐ yǐqián de jiā ānjìng duō le, zhǔyào shì lí gōngsī yě bù yuǎn.',
      sample_vn: 'Gần nhà tôi có một siêu thị rất to, mua đồ rất tiện, môi trường cũng khá, yên tĩnh hơn nhà cũ nhiều, chủ yếu là cũng không xa công ty.',
      tip: '附近 đứng SAU nơi chốn: 我家附近 / 公司附近 — không nói 附近我家.'
    }
  ]
};

// ══════════════════════════════════════════
// LUYỆN DỊCH (Việt → Trung)
// ══════════════════════════════════════════
var translateData = [
  {vi:'Em gái tôi nhỏ hơn tôi ba tuổi nhưng cao hơn tôi một chút.', zh:'我妹妹比我小三岁，但是比我高一点儿。', py:'Wǒ mèimei bǐ wǒ xiǎo sān suì, dànshì bǐ wǒ gāo yìdiǎnr.'},
  {vi:'Hôm qua có hai ba người bạn đến nhà tôi chơi.', zh:'昨天有两三个朋友来我家玩儿。', py:'Zuótiān yǒu liǎng sān ge péngyou lái wǒ jiā wánr.'},
  {vi:'Môi trường ở đây không tốt bằng chỗ chúng tôi ở trước kia.', zh:'这儿的环境没有我们以前住的地方好。', py:'Zhèr de huánjìng méiyǒu wǒmen yǐqián zhù de dìfang hǎo.'},
  {vi:'Cô ấy nấu ăn ngon hơn tôi nhiều.', zh:'她做菜做得比我好多了。', py:'Tā zuò cài zuò de bǐ wǒ hǎo duō le.'},
  {vi:'Cái điện thoại cũ này chậm quá, tôi muốn đổi một cái mới.', zh:'这个旧手机太慢了，我想换一个新的。', py:'Zhège jiù shǒujī tài màn le, wǒ xiǎng huàn yí ge xīn de.'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (Trung → Việt) — nội dung KHÁC với chiều Việt→Trung ở trên
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Người môi giới dẫn chúng tôi xem nhà ở hai nơi, tôi thấy nơi thứ nhất tốt hơn.', zh:'中介带我们看了两个地方的房子，我觉得第一个更好。', py:'Zhōngjiè dài wǒmen kànle liǎng ge dìfang de fángzi, wǒ juéde dì yī ge gèng hǎo.'},
  {vi:'Hôm nay tôi đến sớm hơn hôm qua mười phút.', zh:'今天我比昨天早到了十分钟。', py:'Jīntiān wǒ bǐ zuótiān zǎo dàole shí fēnzhōng.'},
  {vi:'Sau giờ thể dục mọi người đều rất mệt, chủ yếu là vì trời nóng quá.', zh:'体育课以后大家都很累，主要是天气太热了。', py:'Tǐyù kè yǐhòu dàjiā dōu hěn lèi, zhǔyào shì tiānqì tài rè le.'},
];

// ══════════════════════════════════════════
// LUYỆN NGHE — đề nghe THẬT từ HSK标准教程3 练习册 (sách bài tập Bài 10)
// Audio gốc duy nhất chứa đủ 20 câu (Phần 1+2+3+4 của đề gốc):
//  - Phần 1 (câu 1-5, gốc: nghe chọn tranh) + Phần 2 (câu 6-10, gốc: nghe
//    phán đoán đúng/sai) → gộp thành 10 câu ĐIỀN CHÍNH TẢ.
//  - Phần 3 (câu 11-15) + Phần 4 (câu 16-20) → 10 câu TRẮC NGHIỆM, kèm các
//    dòng nghe-điền-cụm-từ-ngắn trước khi chọn đáp án, giữ đúng như đề gốc.
// ══════════════════════════════════════════
var listenData = {
  type: 'workbook',
  audio: "/audio/hsk3-bai-10/listen-full.mp3",
  dictation: [
    {num:1, lines:[
      {speaker:"男", pre:"妈，你看，", blank:"给笑笑讲题的那个就是我们班数学老师", post:"。",
       py:"Mā, nǐ kàn, gěi Xiàoxiao jiǎng tí de nàge jiùshì wǒmen bān shùxué lǎoshī.",
       vn:"Mẹ ơi, mẹ xem, người đang giảng bài cho Tiếu Tiếu chính là giáo viên Toán lớp con đấy."},
      {speaker:"女", pre:"", blank:"她个子真高，讲得怎么样", post:"？",
       py:"Tā gèzi zhēn gāo, jiǎng de zěnmeyàng?",
       vn:"Cô ấy cao thật đấy, giảng thế nào?"}]},
    {num:2, lines:[
      {speaker:"女", pre:"喂，", blank:"你听得见我说话吗", post:"？",
       py:"Wéi, nǐ tīng de jiàn wǒ shuōhuà ma?",
       vn:"Alo, bạn nghe thấy tôi nói không?"},
      {speaker:"男", pre:"喂，喂，你等一会儿，", blank:"我找个安静点儿的地方再跟你说", post:"。",
       py:"Wéi, wéi, nǐ děng yíhuìr, wǒ zhǎo ge ānjìng diǎnr de dìfang zài gēn nǐ shuō.",
       vn:"Alo, alo, bạn đợi chút, tôi tìm chỗ yên tĩnh hơn rồi nói chuyện với bạn tiếp."}]},
    {num:3, lines:[
      {speaker:"男", pre:"谢谢你们请我们吃饭，", blank:"这家饭馆的环境真好，菜也很好吃，特别是主菜", post:"。",
       py:"Xièxie nǐmen qǐng wǒmen chīfàn, zhè jiā fànguǎn de huánjìng zhēn hǎo, cài yě hěn hǎochī, tèbié shì zhǔcài.",
       vn:"Cảm ơn các bạn mời chúng tôi ăn cơm, quán ăn này môi trường đẹp thật, đồ ăn cũng ngon, đặc biệt là món chính."},
      {speaker:"女", pre:"", blank:"我很高兴你们喜欢这个地方，下次我们再来", post:"。",
       py:"Wǒ hěn gāoxìng nǐmen xǐhuan zhège dìfang, xià cì wǒmen zài lái.",
       vn:"Tôi rất vui vì các bạn thích chỗ này, lần sau chúng ta lại đến."}]},
    {num:4, lines:[
      {speaker:"女", pre:"", blank:"听说你们店可以用旧车换新车", post:"？",
       py:"Tīngshuō nǐmen diàn kěyǐ yòng jiù chē huàn xīn chē?",
       vn:"Nghe nói cửa hàng các bạn có thể dùng xe cũ đổi xe mới à?"},
      {speaker:"男", pre:"对，这边请，", blank:"我来给您介绍一下吧。您有旧车吗", post:"？",
       py:"Duì, zhèbiān qǐng, wǒ lái gěi nín jièshào yíxià ba. Nín yǒu jiù chē ma?",
       vn:"Đúng vậy, mời anh/chị lối này, để tôi giới thiệu cho anh/chị nhé. Anh/chị có xe cũ không?"}]},
    {num:5, lines:[
      {speaker:"男", pre:"看，", blank:"那么多人踢足球，他们在比赛吗", post:"？",
       py:"Kàn, nàme duō rén tī zúqiú, tāmen zài bǐsài ma?",
       vn:"Nhìn kìa, nhiều người đá bóng thế, họ đang thi đấu à?"},
      {speaker:"女", pre:"不是，", blank:"他们在上体育课呢", post:"。",
       py:"Bú shì, tāmen zài shàng tǐyù kè ne.",
       vn:"Không phải, họ đang học thể dục đấy."}]},
    {num:6, stmt:"今天比昨天冷得多。", judge:true, lines:[
      {pre:"地面上怎么都是雪？昨天我女朋友还穿裙子呢，", blank:"今天怎么就下雪了", post:"？",
       py:"Dìmiàn shang zěnme dōu shì xuě? Zuótiān wǒ nǚpéngyou hái chuān qúnzi ne, jīntiān zěnme jiù xiàxuě le?",
       vn:"Sao mặt đất toàn tuyết vậy? Hôm qua bạn gái tôi còn mặc váy, sao hôm nay lại có tuyết rồi?"}]},
    {num:7, stmt:"他们要回家了。", judge:false, lines:[
      {pre:"走，找个环境好的地方，我早就想跟你聊聊了，", blank:"这儿附近有没有安静点儿的咖啡店", post:"？",
       py:"Zǒu, zhǎo ge huánjìng hǎo de dìfang, wǒ zǎo jiù xiǎng gēn nǐ liáoliao le, zhèr fùjìn yǒu méiyǒu ānjìng diǎnr de kāfēidiàn?",
       vn:"Đi nào, tìm chỗ môi trường tốt, mình muốn nói chuyện với bạn từ lâu rồi, gần đây có quán cà phê nào yên tĩnh hơn không?"}]},
    {num:8, stmt:"爸爸很健康，因为他喜欢运动。", judge:true, lines:[
      {pre:"我爸爸身体那么好，", blank:"主要是因为每天锻炼", post:"。",
       py:"Wǒ bàba shēntǐ nàme hǎo, zhǔyào shì yīnwèi měitiān duànliàn.",
       vn:"Bố tôi sức khỏe tốt thế, chủ yếu là vì mỗi ngày đều tập thể dục."}]},
    {num:9, stmt:"他每天工作很累。", judge:true, lines:[
      {pre:"我每天工作八九个小时，中午也不能休息，", blank:"能不累吗", post:"？",
       py:"Wǒ měitiān gōngzuò bā-jiǔ ge xiǎoshí, zhōngwǔ yě bù néng xiūxi, néng bú lèi ma?",
       vn:"Tôi mỗi ngày làm việc tám chín tiếng, trưa cũng không được nghỉ, sao mà không mệt được?"}]},
    {num:10, stmt:"以前儿子不喜欢学习。", judge:true, lines:[
      {pre:"我儿子的学习比以前好多了，", blank:"主要是他有兴趣了", post:"。",
       py:"Wǒ érzi de xuéxí bǐ yǐqián hǎoduō le, zhǔyào shì tā yǒu xìngqù le.",
       vn:"Việc học của con trai tôi tốt hơn trước nhiều, chủ yếu là vì nó có hứng thú rồi."}]}
  ],
  mc: [
    {num:11, options:["买两个","买三个","少买一点儿"], ans:2, q:"女的是什么意思？",
     lines:[
      {speaker:"男", pre:"前边有卖水果的，", blank:"我们买点儿苹果吧", post:"？",
       py:"Qiánbian yǒu mài shuǐguǒ de, wǒmen mǎi diǎnr píngguǒ ba?",
       vn:"Phía trước có người bán trái cây, chúng ta mua ít táo đi?"},
      {speaker:"女", pre:"现在是换季的时候，苹果不一定好吃，", blank:"别买太多，买两三个就行", post:"。",
       py:"Xiànzài shì huànjì de shíhou, píngguǒ bù yídìng hǎochī, bié mǎi tài duō, mǎi liǎng-sān ge jiù xíng.",
       vn:"Bây giờ là lúc giao mùa, táo chưa chắc đã ngon, đừng mua nhiều quá, mua hai ba quả là được rồi."}
     ],
     explain:"男：前边有卖水果的，我们买点儿苹果吧？女：现在是换季的时候，苹果不一定好吃，别买太多，买两三个就行。问：女的是什么意思？ → 少买一点儿。"},
    {num:12, options:["好点儿了","好多了","越来越不好"], ans:0, q:"女的现在怎么样了？",
     lines:[
      {speaker:"男", pre:"今天怎么样？", blank:"还发烧吗", post:"？",
       py:"Jīntiān zěnmeyàng? Hái fā shāo ma?",
       vn:"Hôm nay thế nào? Còn sốt không?"},
      {speaker:"女", pre:"吃了药比昨天好一些了，", blank:"但还头疼", post:"。",
       py:"Chīle yào bǐ zuótiān hǎo yìxiē le, dàn hái tóuténg.",
       vn:"Uống thuốc rồi đỡ hơn hôm qua một chút, nhưng vẫn đau đầu."}
     ],
     explain:"男：今天怎么样？还发烧吗？女：吃了药比昨天好一些了，但还头疼。问：女的现在怎么样了？ → 好点儿了。"},
    {num:13, options:["小刚","方明","一样高"], ans:1, q:"小刚和方明谁高？",
     lines:[
      {speaker:"女", pre:"小刚，", blank:"方明高还是你高", post:"？",
       py:"Xiǎogāng, Fāngmíng gāo háishi nǐ gāo?",
       vn:"Tiểu Cương, Phương Minh cao hay bạn cao?"},
      {speaker:"男", pre:"他个子也不高，", blank:"只比我高一点儿", post:"。",
       py:"Tā gèzi yě bù gāo, zhǐ bǐ wǒ gāo yìdiǎnr.",
       vn:"Cậu ấy vóc dáng cũng không cao, chỉ cao hơn mình một chút."}
     ],
     explain:"女：小刚，方明高还是你高？男：他个子也不高，只比我高一点儿。问：小刚和方明谁高？ → 方明。"},
    {num:14, options:["飞机上","电影院","火车上"], ans:0, q:"他们可能在哪儿？",
     lines:[
      {speaker:"男", pre:"怎么还没到？", blank:"我都看了三四个电影了", post:"。",
       py:"Zěnme hái méi dào? Wǒ dōu kànle sān-sì ge diànyǐng le.",
       vn:"Sao vẫn chưa đến? Tôi xem ba bốn bộ phim rồi đấy."},
      {speaker:"女", pre:"我们是从中国到美国，还要再飞五六个小时。", blank:"你睡一会儿，或者再看几个电影", post:"。",
       py:"Wǒmen shì cóng Zhōngguó dào Měiguó, hái yào zài fēi wǔ-liù ge xiǎoshí. Nǐ shuì yíhuìr, huòzhě zài kàn jǐ ge diànyǐng.",
       vn:"Chúng ta bay từ Trung Quốc sang Mỹ, còn phải bay thêm năm sáu tiếng nữa. Bạn ngủ một chút đi, hoặc xem thêm vài bộ phim."}
     ],
     explain:"男：怎么还没到？我都看了三四个电影了。女：我们是从中国到美国，还要再飞五六个小时。你睡一会儿，或者再看几个电影。问：他们可能在哪儿？ → 飞机上。"},
    {num:15, options:["三个","三十个","很多"], ans:2, q:"这个地方有几个姓王的老师？",
     lines:[
      {speaker:"女", pre:"喂，您好，", blank:"请找一下王老师", post:"。",
       py:"Wéi, nín hǎo, qǐng zhǎo yíxià Wáng lǎoshī.",
       vn:"Alo, chào anh, làm ơn tìm giúp tôi cô Vương."},
      {speaker:"男", pre:"我们这儿有三四个姓王的老师呢，", blank:"您找哪一个", post:"？",
       py:"Wǒmen zhèr yǒu sān-sì ge xìng Wáng de lǎoshī ne, nín zhǎo nǎ yí ge?",
       vn:"Ở đây chúng tôi có ba bốn giáo viên họ Vương, anh/chị tìm ai vậy?"}
     ],
     explain:"女：喂，您好，请找一下王老师。男：我们这儿有三四个姓王的老师呢，您找哪一个？问：这个地方有几个姓王的老师？ → 很多。"},
    {num:16, options:["可能骑自行车","可能坐公共汽车","要去上课"], ans:0, q:"关于男的，可以知道什么？",
     lines:[
      {speaker:"女", pre:"", blank:"你要出去吗", post:"？",
       py:"Nǐ yào chūqu ma?",
       vn:"Bạn định ra ngoài à?"},
      {speaker:"男", pre:"小丽，我问你，", blank:"去中山南路骑自行车快还是坐公共汽车快", post:"？",
       py:"Xiǎolì, wǒ wèn nǐ, qù Zhōngshān nánlù qí zìxíngchē kuài háishi zuò gōnggòngqìchē kuài?",
       vn:"Tiểu Lệ, hỏi bạn nè, đi đường Trung Sơn Nam đi xe đạp nhanh hay đi xe buýt nhanh?"},
      {speaker:"女", pre:"这个时间，", blank:"骑车比坐公共汽车快得多。你这么着急，要去上课吗", post:"？",
       py:"Zhège shíjiān, qí chē bǐ zuò gōnggòngqìchē kuài de duō. Nǐ zhème zháojí, yào qù shàngkè ma?",
       vn:"Giờ này, đi xe đạp nhanh hơn nhiều so với đi xe buýt. Bạn vội thế, đi học à?"},
      {speaker:"男", pre:"不，", blank:"我要去见女朋友", post:"。",
       py:"Bù, wǒ yào qù jiàn nǚpéngyou.",
       vn:"Không, tôi đi gặp bạn gái."}
     ],
     explain:"女：你要出去吗？男：小丽，我问你，去中山南路骑自行车快还是坐公共汽车快？女：这个时间，骑车比坐公共汽车快得多。你这么着急，要去上课吗？男：不，我要去见女朋友。问：关于男的，可以知道什么？ → 可能骑自行车。"},
    {num:17, options:["明天很冷","明天是阴天","下雪时最冷"], ans:0, q:"男的是什么意思？",
     lines:[
      {speaker:"女", pre:"", blank:"明天是晴天还是阴天", post:"？",
       py:"Míngtiān shì qíngtiān háishi yīntiān?",
       vn:"Ngày mai nắng hay âm u?"},
      {speaker:"男", pre:"上午下雪，", blank:"下午就晴了", post:"。",
       py:"Shàngwǔ xiàxuě, xiàwǔ jiù qíng le.",
       vn:"Sáng có tuyết, chiều thì nắng lại."},
      {speaker:"女", pre:"太好了，", blank:"明天可以穿我的新裙子了", post:"。",
       py:"Tài hǎo le, míngtiān kěyǐ chuān wǒ de xīn qúnzi le.",
       vn:"Tuyệt quá, mai có thể mặc váy mới của mình rồi."},
      {speaker:"男", pre:"雪后晴天比下雪时冷得多，", blank:"你不知道吗", post:"？",
       py:"Xuě hòu qíngtiān bǐ xiàxuě shí lěng de duō, nǐ bù zhīdào ma?",
       vn:"Trời nắng sau tuyết lạnh hơn lúc có tuyết nhiều đấy, bạn không biết à?"}
     ],
     explain:"女：明天是晴天还是阴天？男：上午下雪，下午就晴了。女：太好了，明天可以穿我的新裙子了。男：雪后晴天比下雪时冷得多，你不知道吗？问：男的是什么意思？ → 明天很冷。"},
    {num:18, options:["买了一辆旧车","买的是自行车","买了五辆车"], ans:1, q:"关于男的，可以知道什么？",
     lines:[
      {speaker:"男", pre:"我昨天换了辆新车，", blank:"比那辆旧的舒服多了", post:"。",
       py:"Wǒ zuótiān huànle liàng xīn chē, bǐ nà liàng jiù de shūfu duō le.",
       vn:"Hôm qua tôi đổi chiếc xe mới rồi, thoải mái hơn chiếc cũ nhiều."},
      {speaker:"女", pre:"又换了？", blank:"你已经换了四五辆了吧？多少钱", post:"？",
       py:"Yòu huàn le? Nǐ yǐjīng huànle sì-wǔ liàng le ba? Duōshao qián?",
       vn:"Lại đổi nữa à? Bạn đổi bốn năm chiếc rồi nhỉ? Bao nhiêu tiền?"},
      {speaker:"男", pre:"不贵，一百多。", blank:"我那辆旧车送给你吧", post:"。",
       py:"Bú guì, yìbǎi duō. Wǒ nà liàng jiù chē sòng gěi nǐ ba.",
       vn:"Không đắt, hơn một trăm thôi. Chiếc xe cũ của tôi tặng bạn luôn nhé."},
      {speaker:"女", pre:"一百多？", blank:"自行车啊", post:"！",
       py:"Yìbǎi duō? Zìxíngchē a!",
       vn:"Hơn một trăm á? Xe đạp cơ đấy!"}
     ],
     explain:"男：我昨天换了辆新车，比那辆旧的舒服多了。女：又换了？你已经换了四五辆了吧？多少钱？男：不贵，一百多。我那辆旧车送给你吧。女：一百多？自行车啊！问：关于男的，可以知道什么？ → 买的是自行车。"},
    {num:19, options:["妈妈高得多","一样高","女儿高得多"], ans:1, q:"关于女的和她女儿，可以知道什么？",
     lines:[
      {speaker:"男", pre:"你女儿个子真高，", blank:"比你高多了吧", post:"？",
       py:"Nǐ nǚ'ér gèzi zhēn gāo, bǐ nǐ gāo duō le ba?",
       vn:"Con gái bạn cao thật đấy, cao hơn bạn nhiều nhỉ?"},
      {speaker:"女", pre:"其实我跟她一样高，", blank:"只是她比我瘦多了", post:"。",
       py:"Qíshí wǒ gēn tā yíyàng gāo, zhǐshì tā bǐ wǒ shòu duō le.",
       vn:"Thực ra tôi cao bằng con bé, chỉ là con bé gầy hơn tôi nhiều thôi."},
      {speaker:"男", pre:"她今年多大？", blank:"十七八岁？在哪儿学习呢", post:"？",
       py:"Tā jīnnián duō dà? Shíqī-bā suì? Zài nǎr xuéxí ne?",
       vn:"Năm nay con bé bao nhiêu tuổi? Mười bảy mười tám à? Đang học ở đâu vậy?"},
      {speaker:"女", pre:"今年十九了，正在国外学习，", blank:"学历史和数学", post:"。",
       py:"Jīnnián shíjiǔ le, zhèngzài guówài xuéxí, xué lìshǐ hé shùxué.",
       vn:"Năm nay 19 tuổi rồi, đang học ở nước ngoài, học Lịch Sử và Toán."}
     ],
     explain:"男：你女儿个子真高，比你高多了吧？女：其实我跟她一样高，只是她比我瘦多了。男：她今年多大？十七八岁？在哪儿学习呢？女：今年十九了，正在国外学习，学历史和数学。问：关于女的和她女儿，可以知道什么？ → 一样高。"},
    {num:20, options:["去咖啡店","听音乐会","买东西"], ans:0, q:"他们要做什么？",
     lines:[
      {speaker:"男", pre:"走了两三个小时了，还买了这么多东西，真累。", blank:"我们休息一会儿吧", post:"。",
       py:"Zǒule liǎng-sān ge xiǎoshí le, hái mǎile zhème duō dōngxi, zhēn lèi. Wǒmen xiūxi yíhuìr ba.",
       vn:"Đi bộ hai ba tiếng rồi, còn mua nhiều đồ thế này, mệt thật. Chúng ta nghỉ một chút đi."},
      {speaker:"女", pre:"那就在这儿坐坐，", blank:"喝点儿水", post:"。",
       py:"Nà jiù zài zhèr zuòzuo, hē diǎnr shuǐ.",
       vn:"Vậy ngồi đây một chút, uống chút nước."},
      {speaker:"男", pre:"楼上有个咖啡店，比这儿安静得多，环境也不错，", blank:"还有音乐", post:"。",
       py:"Lóushàng yǒu ge kāfēidiàn, bǐ zhèr ānjìng de duō, huánjìng yě búcuò, hái yǒu yīnyuè.",
       vn:"Trên lầu có một quán cà phê, yên tĩnh hơn ở đây nhiều, môi trường cũng đẹp, còn có nhạc nữa."},
      {speaker:"女", pre:"也好，", blank:"我们上去喝点儿饮料", post:"。",
       py:"Yě hǎo, wǒmen shàngqu hē diǎnr yǐnliào.",
       vn:"Cũng được, chúng ta lên đó uống chút đồ uống đi."}
     ],
     explain:"男：走了两三个小时了，还买了这么多东西，真累。我们休息一会儿吧。女：那就在这儿坐坐，喝点儿水。男：楼上有个咖啡店，比这儿安静得多，环境也不错，还有音乐。女：也好，我们上去喝点儿饮料。问：他们要做什么？ → 去咖啡店。"}
  ]
};

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk3/bai-10.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ mới hợp với ảnh đó.","goiY":"chọn từ mới đúng cho mỗi ảnh","nhanTen":"Từ mới","khen":"🎉 Đúng hết! Môn nào em cũng nhận ra rồi.","mon":[{"src":"/images/truc-quan/hsk3/bai-10/lich-su.webp","w":720,"h":540,"chu":"","ten":"历史","py":"lìshǐ","vn":"môn Lịch Sử","giai":"Chiếc đỉnh đồng cổ hàng nghìn năm tuổi — đồ vật của lịch sử: 历史 lìshǐ (历史课: môn Lịch sử)."},{"src":"/images/truc-quan/hsk3/bai-10/the-duc.webp","w":720,"h":540,"chu":"","ten":"体育","py":"tǐyù","vn":"môn Thể Dục","giai":"Bóng đá, bóng rổ, bóng bầu dục — đồ của giờ thể thao: 体育 tǐyù (体育课: môn Thể dục)."},{"src":"/images/truc-quan/hsk3/bai-10/toan.webp","w":720,"h":540,"chu":"","ten":"数学","py":"shùxué","vn":"môn Toán","giai":"Bảng đen viết công thức số phức — môn Toán: 数学 shùxué."},{"src":"/images/truc-quan/hsk3/bai-10/xe-dap.webp","w":720,"h":540,"chu":"","ten":"自行车","py":"zìxíngchē","vn":"xe đạp","giai":"Chiếc xe đạp hồng dựng ở giá để xe — 自行车 zìxíngchē (骑自行车)."}]},"capTu":[{"anh":[],"tu":[{"i":0,"zh":"个子","py":"gèzi","pos":"Danh từ","vn":"vóc dáng, thân hình","hv":"cá tử","cum":[{"zh":"大个子","py":"dà gèzi","vn":"người cao lớn"},{"zh":"个子一样高","py":"gèzi yíyàng gāo","vn":"cao bằng nhau"}],"vd":[{"zh":"你女儿个子真高，比你高多了吧？","py":"Nǐ nǚ'ér gèzi zhēn gāo, bǐ nǐ gāo duō le ba?","vn":"Con gái bạn cao thật đấy, cao hơn bạn nhiều nhỉ?"},{"zh":"我们班个子最高的同学是马可。","py":"Wǒmen bān gèzi zuì gāo de tóngxué shì mǎkě.","vn":"Bạn cao nhất lớp mình là Marco."}]},{"i":1,"zh":"矮","py":"ǎi","pos":"Tính từ","vn":"thấp","hv":"ải","cum":[{"zh":"比他矮","py":"bǐ tā ǎi","vn":"thấp hơn anh ấy"},{"zh":"矮一点儿","py":"ǎi yìdiǎnr","vn":"thấp hơn chút"}],"vd":[{"zh":"弟弟比我矮一点儿，但是比我胖。","py":"Dìdi bǐ wǒ ǎi yìdiǎnr, dànshì bǐ wǒ pàng.","vn":"Em trai thấp hơn tôi một chút nhưng béo hơn tôi."},{"zh":"这张桌子太矮了，坐着不舒服。","py":"Zhè zhāng zhuōzi tài ǎi le, zuò zhe bù shūfu.","vn":"Cái bàn này thấp quá, ngồi không thoải mái."}]}]},{"anh":[{"src":"/images/truc-quan/hsk3/bai-10/lich-su.webp","w":720,"h":540,"chu":"中国历史"},{"src":"/images/truc-quan/hsk3/bai-10/toan.webp","w":720,"h":540,"chu":"数学课"}],"tu":[{"i":2,"zh":"历史","py":"lìshǐ","pos":"Danh từ","vn":"môn Lịch Sử","hv":"lịch sử","cum":[{"zh":"历史课","py":"lìshǐ kè","vn":"môn Lịch sử"},{"zh":"中国历史","py":"Zhōngguó lìshǐ","vn":"lịch sử Trung Quốc"}],"vd":[{"zh":"今年十九了，正在国外学习，学历史和数学。","py":"Jīnnián shíjiǔ le, zhèngzài guówài xuéxí, xué lìshǐ hé shùxué.","vn":"Năm nay 19 tuổi rồi, đang học ở nước ngoài, học Lịch Sử và Toán."},{"zh":"我对中国历史很感兴趣。","py":"Wǒ duì Zhōngguó lìshǐ hěn gǎnxìngqù.","vn":"Tôi rất có hứng thú với lịch sử Trung Quốc."}]},{"i":4,"zh":"数学","py":"shùxué","pos":"Danh từ","vn":"môn Toán","hv":"số học","cum":[{"zh":"数学课","py":"shùxué kè","vn":"môn Toán"},{"zh":"数学作业","py":"shùxué zuòyè","vn":"bài tập Toán"}],"vd":[{"zh":"给笑笑讲题的那个就是我们班数学老师。","py":"Gěi Xiàoxiao jiǎng tí de nàge jiùshì wǒmen bān shùxué lǎoshī.","vn":"Người đang giảng bài cho Tiếu Tiếu chính là giáo viên Toán lớp mình đấy."},{"zh":"数学作业太难了，你能帮我看看吗？","py":"Shùxué zuòyè tài nán le, nǐ néng bāng wǒ kànkan ma?","vn":"Bài tập Toán khó quá, bạn xem giúp mình được không?"}]}]},{"anh":[{"src":"/images/truc-quan/hsk3/bai-10/the-duc.webp","w":720,"h":540,"chu":"体育课"}],"tu":[{"i":3,"zh":"体育","py":"tǐyù","pos":"Danh từ","vn":"môn Thể Dục","hv":"thể dục","cum":[{"zh":"体育课","py":"tǐyù kè","vn":"môn Thể dục"},{"zh":"体育比赛","py":"tǐyù bǐsài","vn":"thi đấu thể thao"}],"vd":[{"zh":"那么多人踢足球，他们在比赛吗？不是，他们在上体育课呢。","py":"Nàme duō rén tī zúqiú, tāmen zài bǐsài ma? Bú shì, tāmen zài shàng tǐyù kè ne.","vn":"Nhiều người đá bóng thế, họ đang thi đấu à? Không phải, họ đang học thể dục đấy."},{"zh":"体育课上，我们打了一个小时篮球。","py":"Tǐyùkè shàng, wǒmen dǎ le yí gè xiǎoshí lánqiú.","vn":"Trong giờ thể dục, chúng tôi chơi bóng rổ một tiếng."}]}]},{"anh":[{"src":"/images/truc-quan/hsk3/bai-10/xe-dap.webp","w":720,"h":540,"chu":"一辆自行车"}],"tu":[{"i":6,"zh":"自行车","py":"zìxíngchē","pos":"Danh từ","vn":"xe đạp","hv":"tự hành xa","cum":[{"zh":"一辆自行车","py":"yí liàng zìxíngchē","vn":"một chiếc xe đạp"},{"zh":"旧自行车","py":"jiù zìxíngchē","vn":"xe đạp cũ"}],"vd":[{"zh":"我每天骑自行车去学校。","py":"Wǒ měitiān qí zìxíngchē qù xuéxiào.","vn":"Ngày nào tôi cũng đạp xe đến trường."}]},{"i":7,"zh":"骑","py":"qí","pos":"Động từ","vn":"cưỡi, đi (xe)","hv":"kỵ","cum":[{"zh":"骑车","py":"qí chē","vn":"đạp xe"},{"zh":"骑马","py":"qí mǎ","vn":"cưỡi ngựa"}],"vd":[{"zh":"这个时间，骑车比坐公共汽车快得多。","py":"Zhège shíjiān, qí chē bǐ zuò gōnggòngqìchē kuài de duō.","vn":"Giờ này, đi xe đạp nhanh hơn nhiều so với đi xe buýt."},{"zh":"去中山南路骑自行车快还是坐公共汽车快？","py":"Qù Zhōngshān nánlù qí zìxíngchē kuài háishi zuò gōnggòngqìchē kuài?","vn":"Đi đường Trung Sơn Nam đi xe đạp nhanh hay đi xe buýt nhanh?"}]}]},{"anh":[],"tu":[{"i":8,"zh":"旧","py":"jiù","pos":"Tính từ","vn":"cũ","hv":"cựu","cum":[{"zh":"旧衣服","py":"jiù yīfu","vn":"quần áo cũ"},{"zh":"太旧了","py":"tài jiù le","vn":"cũ quá rồi"}],"vd":[{"zh":"我那辆旧车送给你吧。","py":"Wǒ nà liàng jiù chē sòng gěi nǐ ba.","vn":"Chiếc xe cũ đó của tôi tặng bạn luôn nhé."},{"zh":"听说你们店可以用旧车换新车？","py":"Tīngshuō nǐmen diàn kěyǐ yòng jiù chē huàn xīn chē?","vn":"Nghe nói cửa hàng các bạn có thể dùng xe cũ đổi xe mới à?"}]},{"i":9,"zh":"换","py":"huàn","pos":"Động từ","vn":"đổi, thay thế","hv":"hoán","cum":[{"zh":"换一辆","py":"huàn yí liàng","vn":"đổi chiếc khác"},{"zh":"换个地方","py":"huàn gè dìfang","vn":"đổi chỗ khác"}],"vd":[{"zh":"又换了？你已经换了四五辆了吧？","py":"Yòu huàn le? Nǐ yǐjīng huànle sì-wǔ liàng le ba?","vn":"Lại đổi nữa à? Bạn đổi bốn năm chiếc rồi nhỉ?"},{"zh":"这件衬衫有点儿小，我想换一件大的。","py":"Zhè jiàn chènshān yǒudiǎnr xiǎo, wǒ xiǎng huàn yí jiàn dà de.","vn":"Chiếc sơ mi này hơi chật, tôi muốn đổi chiếc to hơn."}]}]},{"anh":[],"tu":[{"i":5,"zh":"方便","py":"fāngbiàn","pos":"Tính từ","vn":"thuận tiện","hv":"phương tiện","cum":[{"zh":"很方便","py":"hěn fāngbiàn","vn":"rất tiện"},{"zh":"不方便","py":"bù fāngbiàn","vn":"bất tiện"}],"vd":[{"zh":"学校里边比学校外边方便，附近有三四个车站。","py":"Xuéxiào lǐbian bǐ xuéxiào wàibian fāngbiàn, fùjìn yǒu sān-sì ge chēzhàn.","vn":"Bên trong trường tiện hơn bên ngoài trường, gần đó có ba bốn trạm xe."},{"zh":"我家附近有超市，买东西很方便。","py":"Wǒ jiā fùjìn yǒu chāoshì, mǎi dōngxi hěn fāngbiàn.","vn":"Gần nhà tôi có siêu thị, mua đồ rất tiện."}]},{"i":14,"zh":"附近","py":"fùjìn","pos":"Danh từ","vn":"vùng lân cận","hv":"phụ cận","cum":[{"zh":"学校附近","py":"xuéxiào fùjìn","vn":"gần trường"},{"zh":"附近的超市","py":"fùjìn de chāoshì","vn":"siêu thị gần đó"}],"vd":[{"zh":"这儿附近有没有安静点儿的咖啡店？","py":"Zhèr fùjìn yǒu méiyǒu ānjìng diǎnr de kāfēidiàn?","vn":"Gần đây có quán cà phê nào yên tĩnh hơn không?"},{"zh":"学校附近的饭馆儿又便宜又好吃。","py":"Xuéxiào fùjìn de fànguǎnr yòu piányi yòu hǎochī.","vn":"Quán ăn gần trường vừa rẻ vừa ngon."}]}]},{"anh":[],"tu":[{"i":10,"zh":"地方","py":"dìfang","pos":"Danh từ","vn":"chỗ, nơi","hv":"địa phương","cum":[{"zh":"什么地方","py":"shénme dìfang","vn":"chỗ nào"},{"zh":"安静的地方","py":"ānjìng de dìfang","vn":"nơi yên tĩnh"}],"vd":[{"zh":"我很高兴你们喜欢这个地方，下次我们再来。","py":"Wǒ hěn gāoxìng nǐmen xǐhuan zhège dìfang, xià cì wǒmen zài lái.","vn":"Tôi rất vui vì các bạn thích chỗ này, lần sau chúng ta lại đến."},{"zh":"走，找个环境好的地方，我早就想跟你聊聊了。","py":"Zǒu, zhǎo ge huánjìng hǎo de dìfang, wǒ zǎo jiù xiǎng gēn nǐ liáoliao le.","vn":"Đi nào, tìm chỗ nào môi trường tốt, mình muốn nói chuyện với bạn từ lâu rồi."}]},{"i":11,"zh":"中介","py":"zhōngjiè","pos":"Danh từ","vn":"môi giới","hv":"trung giới","cum":[{"zh":"房屋中介","py":"fáng wū zhōngjiè","vn":"môi giới nhà đất"},{"zh":"中介公司","py":"zhōngjiè gōngsī","vn":"công ty môi giới"}],"vd":[{"zh":"我们想买房子，先去中介公司问问吧。","py":"Wǒmen xiǎng mǎi fángzi, xiān qù zhōngjiè gōngsī wènwen ba.","vn":"Chúng tôi muốn mua nhà, trước hết đến công ty môi giới hỏi xem."},{"zh":"这个中介很热情，带我们看了三个地方。","py":"Zhège zhōngjiè hěn rèqíng, dài wǒmen kàn le sān gè dìfang.","vn":"Người môi giới này rất nhiệt tình, dẫn chúng tôi xem ba chỗ."}]}]},{"anh":[],"tu":[{"i":12,"zh":"主要","py":"zhǔyào","pos":"Tính từ","vn":"chủ yếu","hv":"chủ yếu","cum":[{"zh":"主要原因","py":"zhǔyào yuányīn","vn":"nguyên nhân chính"},{"zh":"主要问题","py":"zhǔyào wèntí","vn":"vấn đề chính"}],"vd":[{"zh":"我爸爸身体那么好，主要是因为每天锻炼。","py":"Wǒ bàba shēntǐ nàme hǎo, zhǔyào shì yīnwèi měitiān duànliàn.","vn":"Bố tôi sức khỏe tốt thế, chủ yếu là vì mỗi ngày đều tập thể dục."},{"zh":"我儿子的学习比以前好多了，主要是他有兴趣了。","py":"Wǒ érzi de xuéxí bǐ yǐqián hǎoduō le, zhǔyào shì tā yǒu xìngqù le.","vn":"Việc học của con trai tôi tốt hơn trước nhiều, chủ yếu là vì nó có hứng thú rồi."}]},{"i":13,"zh":"环境","py":"huánjìng","pos":"Danh từ","vn":"môi trường","hv":"hoàn cảnh","cum":[{"zh":"学校环境","py":"xuéxiào huánjìng","vn":"môi trường trường học"},{"zh":"学习环境","py":"xuéxí huánjìng","vn":"môi trường học tập"}],"vd":[{"zh":"这家饭馆的环境真好，菜也很好吃。","py":"Zhè jiā fànguǎn de huánjìng zhēn hǎo, cài yě hěn hǎochī.","vn":"Quán ăn này môi trường đẹp thật, đồ ăn cũng ngon."},{"zh":"这个学校环境很好，花多树也多。","py":"Zhège xuéxiào huánjìng hěn hǎo, huā duō shù yě duō.","vn":"Ngôi trường này môi trường rất tốt, nhiều hoa mà cây cũng nhiều."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"同学","anh":"/images/nhan-vat/liwen.svg"},{"ten":"大山","anh":"/images/nhan-vat/dashan.svg"}],[{"ten":"同学","anh":"/images/nhan-vat/liwen.svg"},{"ten":"小明","anh":"/images/nhan-vat/xiaoming2.svg"}],[{"ten":"同事","anh":"/images/nhan-vat/vai-ban-nu.svg"},{"ten":"小丽","anh":"/images/nhan-vat/xiaoli.svg"}],[{"ten":"大山","anh":"/images/nhan-vat/dashan.svg"},{"ten":"中介","anh":"/images/nhan-vat/shouhuoyuan-nam.svg"}]]},"nguonAnh":[{"anh":"/images/truc-quan/hsk3/bai-10/lich-su.webp","tacPham":"Tripod Cauldron (Ding)","tacGia":"","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en/","nguon":"https://commons.wikimedia.org/w/index.php?curid=76012162"},{"anh":"/images/truc-quan/hsk3/bai-10/xe-dap.webp","tacPham":"Bicycle parking","tacGia":"David Shay","giayPhep":"CC BY-SA 2.5","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/2.5/","nguon":"https://commons.wikimedia.org/w/index.php?curid=1794789"},{"anh":"/images/truc-quan/hsk3/bai-10/the-duc.webp","tacPham":"Sport stress balls -1 (3693409033)","tacGia":"Stephen Edmonds from Melbourne, Australia","giayPhep":"CC BY-SA 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=36181860"},{"anh":"/images/truc-quan/hsk3/bai-10/toan.webp","tacPham":"Blackboard bold on a blackboard","tacGia":"Jacob Rus","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0","nguon":"https://commons.wikimedia.org/w/index.php?curid=134887609"}]};
// ==== hết trucQuanData ====
