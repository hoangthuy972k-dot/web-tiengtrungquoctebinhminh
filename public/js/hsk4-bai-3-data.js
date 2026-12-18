// ══════════════════════════════════════════
// DATA — HSK4 Bài 3: 经理对我印象不错 (Giám đốc có ấn tượng tốt về tôi)
// Nguồn: HSK标准教程4上 (Giáo trình chuẩn HSK 4 — nhantriviet.com)
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "挺",
    "py": "tǐng",
    "pos": "Phó từ",
    "vn": "rất",
    "hv": "đĩnh",
    "em": "👍",
    "lesson": 1,
    "explain": [
      "Diễn tả mức độ cao, tương đương \"rất\", thường dùng trong khẩu ngữ, hay đi cùng 的 ở cuối câu."
    ],
    "usage": "Phó từ, đứng trước tính từ/động từ tâm lý, thường kết cấu \"挺……的\": 挺容易的, 挺喜欢的.",
    "collo": [
      "挺容易的",
      "挺好的",
      "挺喜欢"
    ],
    "ex_zh": "他们问的问题都挺容易的。",
    "ex_py": "Tāmen wèn de wèntí dōu tǐng róngyì de.",
    "ex_vn": "Những câu hỏi họ hỏi đều khá dễ.",
    "exList": [
      {
        "zh": "他们问的问题都挺容易的。",
        "py": "Tāmen wèn de wèntí dōu tǐng róngyì de.",
        "vn": "Những câu hỏi họ hỏi đều khá dễ."
      },
      {
        "zh": "这家店的东西挺好的，我经常来这儿买东西。",
        "py": "Zhè jiā diàn de dōngxi tǐng hǎo de, wǒ jīngcháng lái zhèr mǎi dōngxi.",
        "vn": "Đồ ở cửa hàng này khá tốt, tôi thường đến đây mua đồ."
      },
      {
        "zh": "我挺喜欢这个地方的，周围环境比以前住的地方安静很多。",
        "py": "Wǒ tǐng xǐhuan zhège dìfang de, zhōuwéi huánjìng bǐ yǐqián zhù de dìfang ānjìng hěn duō.",
        "vn": "Tôi khá thích nơi này, môi trường xung quanh yên tĩnh hơn nhiều so với nơi ở trước đây."
      }
    ],
    "hanzi": [
      {
        "c": "挺",
        "p": "tǐng",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "扌 (thủ) trái → 廷 (đình) phải",
        "rad": "扌 (thủ – tay)",
        "mean": "thẳng, khá",
        "tip": "Bộ tay 扌 + 廷 (biểu âm) → nghĩa gốc là ĐỨNG THẲNG (bằng tay đỡ), mượn dùng làm phó từ mức độ RẤT, KHÁ.",
        "cf": "廷 (tíng – \"triều đình\", không có bộ 扌\")",
        "w": "挺好 / 挺容易的 / 挺胸"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mấy hôm nay tuy khá lạnh, nhưng chỉ cần mặc thêm một chiếc áo khoác là đủ rồi.",
        "answer": "这几天虽然挺冷的，但是只要多穿一件外套就够了。",
        "answerPy": "Zhè jǐ tiān suīrán tǐng lěng de, dànshì zhǐyào duō chuān yí jiàn wàitào jiù gòu le.",
        "note": "挺 + Adj + 的 — mức độ vừa phải, giọng khẩu ngữ.",
        "pair": "虽然……但是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Căn phòng đó vừa yên tĩnh vừa sạch sẽ, tôi khá thích ở đó.",
        "answer": "那个房间又安静又干净，我挺喜欢的。",
        "answerPy": "Nàge fángjiān yòu ānjìng yòu gānjìng, wǒ tǐng xǐhuan de.",
        "note": "又……又…… ôn lại cấu trúc HSK2.",
        "pair": "又……又……"
      }
    ],
    "colloFull": [
      {
        "zh": "挺好的",
        "py": "tǐng hǎo de",
        "vn": "khá tốt"
      },
      {
        "zh": "挺容易的",
        "py": "tǐng róngyì de",
        "vn": "khá dễ"
      },
      {
        "zh": "挺喜欢",
        "py": "tǐng xǐhuan",
        "vn": "khá thích"
      },
      {
        "zh": "挺忙的",
        "py": "tǐng máng de",
        "vn": "khá bận"
      },
      {
        "zh": "挺有意思的",
        "py": "tǐng yǒuyìsi de",
        "vn": "khá thú vị"
      }
    ],
    "patterns": [
      {
        "s": "挺 + Adj + 的",
        "m": "Rất / khá … (khẩu ngữ, thường có 的 ở cuối)"
      },
      {
        "s": "✗ 挺非常好 → ✓ 挺好的",
        "m": "挺 không dùng chung với phó từ mức độ khác"
      }
    ]
  },
  {
    "n": 2,
    "zh": "紧张",
    "py": "jǐnzhāng",
    "pos": "Tính từ",
    "vn": "hồi hộp, căng thẳng",
    "hv": "khẩn trương",
    "em": "😰",
    "lesson": 1,
    "explain": [
      "Trạng thái tâm lý lo lắng, không thoải mái, thường do áp lực hoặc chưa quen với tình huống."
    ],
    "usage": "Tính từ, làm vị ngữ: 有点儿紧张, 别紧张.",
    "collo": [
      "有点儿紧张",
      "别紧张",
      "时间很紧张"
    ],
    "ex_zh": "还可以，他们问的问题都挺容易的，就是我有点儿紧张。",
    "ex_py": "Hái kěyǐ, tāmen wèn de wèntí dōu tǐng róngyì de, jiùshì wǒ yǒudiǎnr jǐnzhāng.",
    "ex_vn": "Cũng được, những câu hỏi họ hỏi đều khá dễ, chỉ là tôi hơi hồi hộp.",
    "exList": [
      {
        "zh": "还可以，他们问的问题都挺容易的，就是我有点儿紧张。",
        "py": "Hái kěyǐ, tāmen wèn de wèntí dōu tǐng róngyì de, jiùshì wǒ yǒudiǎnr jǐnzhāng.",
        "vn": "Cũng được, những câu hỏi họ hỏi đều khá dễ, chỉ là tôi hơi hồi hộp."
      },
      {
        "zh": "应聘时不要紧张。",
        "py": "Yìngpìn shí búyào jǐnzhāng.",
        "vn": "Khi xin việc đừng hồi hộp."
      },
      {
        "zh": "时间安排得很紧张。",
        "py": "Shíjiān ānpái de hěn jǐnzhāng.",
        "vn": "Thời gian sắp xếp rất căng thẳng, gấp gáp."
      }
    ],
    "hanzi": [
      {
        "c": "紧",
        "p": "jǐn",
        "type": "上下结构 · Trên-dưới (giản thể)",
        "st": 10,
        "ord": "nét liền",
        "rad": "糸 (mịch, biến thể)",
        "mean": "chặt, căng",
        "tip": "Chữ mô phỏng sợi dây bị KÉO CĂNG, THẮT CHẶT → mở rộng thành trạng thái tâm lý CĂNG THẲNG.",
        "cf": "紧 dễ nhầm với 坚 (jiān – \"kiên cố\")",
        "w": "紧张 / 要紧 / 抓紧"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mặc dù lần đầu gặp bạn gái anh ấy hồi hộp đến đỏ cả mặt lẫn tai, nhưng gặp vài lần rồi thì dần quen.",
        "answer": "尽管第一次见女朋友时他紧张得脸和耳朵都红了，但见过几次以后他就慢慢适应了。",
        "answerPy": "Jǐnguǎn dì-yī cì jiàn nǚpéngyou shí tā jǐnzhāng de liǎn hé ěrduo dōu hóng le, dàn jiànguo jǐ cì yǐhòu tā jiù mànmàn shìyìng le.",
        "note": "适应 là từ bài 2 — quen dần với hoàn cảnh mới.",
        "pair": "尽管……但……"
      },
      {
        "promztLang": "vi",
        "prompt": "Cho dù công việc thời gian rất căng thẳng, cô ấy vẫn hoàn thành đúng hạn.",
        "answer": "尽管工作时间安排得很紧张，她还是按时完成了。",
        "answerPy": "Jǐnguǎn gōngzuò shíjiān ānpái de hěn jǐnzhāng, tā háishi ànshí wánchéngle.",
        "note": "尽管……还是…… ôn lại cấu trúc Bài 2.",
        "pair": "尽管……还是……"
      }
    ],
    "colloFull": [
      {
        "zh": "有点儿紧张",
        "py": "yǒudiǎnr jǐnzhāng",
        "vn": "hơi hồi hộp"
      },
      {
        "zh": "别紧张",
        "py": "bié jǐnzhāng",
        "vn": "đừng căng thẳng"
      },
      {
        "zh": "很紧张",
        "py": "hěn jǐnzhāng",
        "vn": "rất hồi hộp"
      },
      {
        "zh": "时间很紧张",
        "py": "shíjiān hěn jǐnzhāng",
        "vn": "thời gian rất gấp"
      },
      {
        "zh": "工作紧张",
        "py": "gōngzuò jǐnzhāng",
        "vn": "công việc căng thẳng"
      }
    ],
    "patterns": [
      {
        "s": "Sub + (有点儿) 紧张",
        "m": "Ai đó (hơi) hồi hộp"
      },
      {
        "s": "时间 / 工作 + 紧张",
        "m": "Thời gian, công việc gấp gáp — không phải cảm xúc"
      }
    ]
  },
  {
    "n": 3,
    "zh": "信心",
    "py": "xìnxīn",
    "pos": "Danh từ",
    "vn": "lòng tin, sự tự tin",
    "hv": "tín tâm",
    "em": "💪",
    "lesson": 1,
    "explain": [
      "Niềm tin vào khả năng của bản thân hoặc vào kết quả của việc gì đó."
    ],
    "usage": "Danh từ; thường đi với 有/对……有信心: 对自己有信心.",
    "collo": [
      "有信心",
      "对自己有信心",
      "没信心"
    ],
    "ex_zh": "面试的时候，一定要对自己有信心。",
    "ex_py": "Miànshì de shíhou, yídìng yào duì zìjǐ yǒu xìnxīn.",
    "ex_vn": "Khi phỏng vấn, nhất định phải tự tin vào bản thân.",
    "exList": [
      {
        "zh": "面试的时候，一定要对自己有信心。",
        "py": "Miànshì de shíhou, yídìng yào duì zìjǐ yǒu xìnxīn.",
        "vn": "Khi phỏng vấn, nhất định phải tự tin vào bản thân."
      },
      {
        "zh": "要相信自己有能力做好。",
        "py": "Yào xiāngxìn zìjǐ yǒu nénglì zuòhǎo.",
        "vn": "Phải tin rằng bản thân có năng lực làm tốt."
      },
      {
        "zh": "她对这次考试很有信心。",
        "py": "Tā duì zhè cì kǎoshì hěn yǒu xìnxīn.",
        "vn": "Cô ấy rất tự tin về kỳ thi lần này."
      }
    ],
    "hanzi": [
      {
        "c": "信",
        "p": "xìn",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "亻 (nhân) trái → 言 (ngôn) phải",
        "rad": "亻 (nhân – người)",
        "mean": "tin tưởng",
        "tip": "Bộ người 亻 + 言 (lời nói) → lời nói của người đáng TIN, kết hợp 心 (tâm) thành 信心 = LÒNG TIN VÀO CHÍNH MÌNH.",
        "cf": "信 dễ nhầm với 认 (rèn – \"nhận biết\")",
        "w": "信心 / 相信 / 自信"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trước hết phải tự tin vào bản thân, tiếp theo mới có thể thuyết phục người khác.",
        "answer": "首先要对自己有信心，其次才能说服别人。",
        "answerPy": "Shǒuxiān yào duì zìjǐ yǒu xìnxīn, qícì cái néng shuōfú biéren.",
        "note": "首先……其次…… ôn lại điểm ngữ pháp của bài.",
        "pair": "首先……其次……"
      },
      {
        "promptLang": "vi",
        "prompt": "Cho dù kết quả thế nào, tôi vẫn có lòng tin vào bản thân.",
        "answer": "不管结果怎么样，我都对自己有信心。",
        "answerPy": "Bùguǎn jiéguǒ zěnmeyàng, wǒ dōu duì zìjǐ yǒu xìnxīn.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "有信心",
        "py": "yǒu xìnxīn",
        "vn": "có lòng tin"
      },
      {
        "zh": "没信心",
        "py": "méi xìnxīn",
        "vn": "không tự tin"
      },
      {
        "zh": "对自己有信心",
        "py": "duì zìjǐ yǒu xìnxīn",
        "vn": "tự tin vào bản thân"
      },
      {
        "zh": "对工作有信心",
        "py": "duì gōngzuò yǒu xìnxīn",
        "vn": "tự tin vào công việc"
      },
      {
        "zh": "增加信心",
        "py": "zēngjiā xìnxīn",
        "vn": "tăng thêm tự tin"
      }
    ],
    "patterns": [
      {
        "s": "对 + N + 有/没有信心",
        "m": "Có / không có lòng tin vào cái gì"
      },
      {
        "s": "✗ 我很信心 → ✓ 我很有信心",
        "m": "信心 là danh từ, phải đi với 有"
      }
    ]
  },
  {
    "n": 4,
    "zh": "能力",
    "py": "nénglì",
    "pos": "Danh từ",
    "vn": "năng lực, khả năng",
    "hv": "năng lực",
    "em": "⚡",
    "lesson": 1,
    "explain": [
      "Khả năng hoàn thành một công việc, nhiệm vụ nào đó."
    ],
    "usage": "Danh từ; thường đi với 有能力, 能力强/不错.",
    "collo": [
      "有能力",
      "能力强",
      "相信自己的能力"
    ],
    "ex_zh": "要相信自己的能力。",
    "ex_py": "Yào xiāngxìn zìjǐ de nénglì.",
    "ex_vn": "Phải tin vào năng lực của bản thân.",
    "exList": [
      {
        "zh": "要相信自己有能力做好。",
        "py": "Yào xiāngxìn zìjǐ yǒu nénglì zuòhǎo.",
        "vn": "Phải tin rằng bản thân có năng lực làm tốt."
      },
      {
        "zh": "这两个人的能力都比较符合我们的要求。",
        "py": "Zhè liǎng ge rén de nénglì dōu bǐjiào fúhé wǒmen de yāoqiú.",
        "vn": "Năng lực của hai người này đều khá phù hợp với yêu cầu của chúng tôi."
      },
      {
        "zh": "他能力比较强，工作有热情。",
        "py": "Tā nénglì bǐjiào qiáng, gōngzuò yǒu rèqíng.",
        "vn": "Anh ấy năng lực khá mạnh, làm việc nhiệt tình."
      }
    ],
    "hanzi": [
      {
        "c": "能",
        "p": "néng",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "厶+月 trái → 匕+匕 phải",
        "rad": "月 (nhục)",
        "mean": "có thể, năng lực",
        "tip": "Chữ tượng hình con gấu (loài vật khỏe mạnh, có NHIỀU KHẢ NĂNG) → mở rộng thành CÓ THỂ, NĂNG LỰC.",
        "cf": "态 (tài – \"thái độ\", có 心 dưới 能\")",
        "w": "能力 / 可能 / 能不能"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cô ấy không những năng lực đáp ứng yêu cầu của công việc này, mà tính cách cũng rất hợp.",
        "answer": "她不但能力符合这份工作的要求，而且性格也很合适。",
        "answerPy": "Tā búdàn nénglì fúhé zhè fèn gōngzuò de yāoqiú, érqiě xìnggé yě hěn héshì.",
        "note": "性格 là từ bài 1; 符合要求 là kết hợp cố định.",
        "pair": "不但……而且……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần bạn thật sự có năng lực, công ty sẽ cho bạn cơ hội.",
        "answer": "只要你真正有能力，公司就会给你机会。",
        "answerPy": "Zhǐyào nǐ zhēnzhèng yǒu nénglì, gōngsī jiù huì gěi nǐ jīhuì.",
        "note": "真正 là từ bài 2 — \"thật sự\", nhấn mạnh tính chân thực.",
        "pair": "只要……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "有能力",
        "py": "yǒu nénglì",
        "vn": "có năng lực"
      },
      {
        "zh": "能力强",
        "py": "nénglì qiáng",
        "vn": "năng lực giỏi"
      },
      {
        "zh": "工作能力",
        "py": "gōngzuò nénglì",
        "vn": "năng lực làm việc"
      },
      {
        "zh": "提高能力",
        "py": "tí gāo nénglì",
        "vn": "nâng cao năng lực"
      },
      {
        "zh": "相信自己的能力",
        "py": "xiāngxìn zìjǐ de nénglì",
        "vn": "tin vào năng lực của mình"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 有 / 没有 + 能力",
        "m": "Ai đó có / không có năng lực"
      },
      {
        "s": "提高 + 能力",
        "m": "Nâng cao năng lực"
      }
    ]
  },
  {
    "n": 5,
    "zh": "招聘",
    "py": "zhāopìn",
    "pos": "Động từ",
    "vn": "tuyển dụng",
    "hv": "chiêu sính",
    "em": "📋",
    "lesson": 1,
    "explain": [
      "Tìm kiếm, mời người phù hợp vào làm việc cho công ty/tổ chức."
    ],
    "usage": "Động từ; thường đi với 招聘会, 负责招聘: 这次招聘.",
    "collo": [
      "招聘会",
      "负责招聘",
      "这次招聘"
    ],
    "ex_zh": "学校体育馆还有一个招聘会，你去吗？",
    "ex_py": "Xuéxiào tǐyùguǎn hái yǒu yí ge zhāopìnhuì, nǐ qù ma?",
    "ex_vn": "Ở nhà thi đấu trường còn có một hội chợ tuyển dụng, bạn đi không?",
    "exList": [
      {
        "zh": "学校体育馆还有一个招聘会，你去吗？",
        "py": "Xuéxiào tǐyùguǎn hái yǒu yí ge zhāopìnhuì, nǐ qù ma?",
        "vn": "Ở nhà thi đấu trường còn có một hội chợ tuyển dụng, bạn đi không?"
      },
      {
        "zh": "这次招聘不是小李负责吗？",
        "py": "Zhè cì zhāopìn bú shì Xiǎo Lǐ fùzé ma?",
        "vn": "Đợt tuyển dụng này chẳng phải Tiểu Lý phụ trách sao?"
      },
      {
        "zh": "这次招聘的要求虽然高，但是那些要求你都符合。",
        "py": "Zhè cì zhāopìn de yāoqiú suīrán gāo, dànshì nàxiē yāoqiú nǐ dōu fúhé.",
        "vn": "Yêu cầu của đợt tuyển dụng này tuy cao, nhưng những yêu cầu đó bạn đều đáp ứng được."
      }
    ],
    "hanzi": [
      {
        "c": "聘",
        "p": "pìn",
        "type": "左右结构 · Trái-phải",
        "st": 13,
        "ord": "耳 (nhĩ) trái → 甹 phải",
        "rad": "耳 (nhĩ – tai)",
        "mean": "mời, tuyển",
        "tip": "Bộ tai 耳 (nghe tin, thông báo) + 甹 (biểu âm) → thông báo MỜI người đến làm việc = TUYỂN DỤNG.",
        "cf": "聘 dễ nhầm với 骋 (chěng – \"rong ruổi\", bộ 马\")",
        "w": "招聘 / 聘请 / 应聘"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nghe nói đợt tuyển dụng này không những nhiều cơ hội việc làm, mà thu nhập cũng khá.",
        "answer": "听说这次招聘不仅提供的工作机会很多，而且收入也不错。",
        "answerPy": "Tīngshuō zhè cì zhāopìn bùjǐn tígōng de gōngzuò jīhuì hěn duō, érqiě shōurù yě búcuò.",
        "note": "招聘 (công ty tuyển) khác 应聘 (người xin việc).",
        "pair": "不仅……而且……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể đợt tuyển dụng này do ai phụ trách, chúng ta đều phải nộp hồ sơ đúng hạn.",
        "answer": "不管这次招聘是谁负责的，我们都要按时交材料。",
        "answerPy": "Bùguǎn zhè cì zhāopìn shì shéi fùzé de, wǒmen dōu yào ànshí jiāo cáiliào.",
        "note": "不管 + 谁 (nghi vấn phiếm chỉ)，都…… — ai cũng vậy.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "招聘会",
        "py": "zhāopìnhuì",
        "vn": "hội chợ tuyển dụng"
      },
      {
        "zh": "负责招聘",
        "py": "fùzé zhāopìn",
        "vn": "phụ trách tuyển dụng"
      },
      {
        "zh": "这次招聘",
        "py": "zhè cì zhāopìn",
        "vn": "đợt tuyển dụng này"
      },
      {
        "zh": "招聘新人",
        "py": "zhāopìn xīn rén",
        "vn": "tuyển người mới"
      },
      {
        "zh": "招聘广告",
        "py": "zhāopìn guǎnggào",
        "vn": "quảng cáo tuyển dụng"
      }
    ],
    "patterns": [
      {
        "s": "招聘 + N (người)",
        "m": "Tuyển dụng ai"
      },
      {
        "s": "负责 + 招聘",
        "m": "Phụ trách việc tuyển dụng"
      }
    ]
  },
  {
    "n": 6,
    "zh": "提供",
    "py": "tígōng",
    "pos": "Động từ",
    "vn": "cung cấp",
    "hv": "đề cung",
    "em": "📦",
    "lesson": 1,
    "explain": [
      "Đưa ra, cấp cho ai đó thứ gì (cơ hội, thông tin, dịch vụ...)."
    ],
    "usage": "Động từ, mang tân ngữ trực tiếp: 提供 + Đối tượng (提供工作机会, 提供材料).",
    "collo": [
      "提供工作机会",
      "提供材料",
      "提供帮助"
    ],
    "ex_zh": "这次招聘会提供的工作机会很多。",
    "ex_py": "Zhè cì zhāopìnhuì tígōng de gōngzuò jīhuì hěn duō.",
    "ex_vn": "Hội chợ tuyển dụng lần này cung cấp rất nhiều cơ hội việc làm.",
    "exList": [
      {
        "zh": "这次招聘会提供的工作机会很多。",
        "py": "Zhè cì zhāopìnhuì tígōng de gōngzuò jīhuì hěn duō.",
        "vn": "Hội chợ tuyển dụng lần này cung cấp rất nhiều cơ hội việc làm."
      },
      {
        "zh": "这里提供的工作机会是最多的。",
        "py": "Zhèli tígōng de gōngzuò jīhuì shì zuì duō de.",
        "vn": "Nơi đây cung cấp cơ hội việc làm nhiều nhất."
      },
      {
        "zh": "他还另外提供了不少新的材料。",
        "py": "Tā hái lìngwài tígōngle bùshǎo xīn de cáiliào.",
        "vn": "Anh ấy còn cung cấp thêm không ít tài liệu mới."
      }
    ],
    "hanzi": [
      {
        "c": "供",
        "p": "gōng",
        "type": "左右结构 · Trái-phải",
        "st": 8,
        "ord": "亻 (nhân) trái → 共 (cộng) phải",
        "rad": "亻 (nhân – người)",
        "mean": "cung cấp",
        "tip": "Bộ người 亻 + 共 (cùng nhau) → NGƯỜI cùng góp CHUNG lại để CẤP cho ai đó = CUNG CẤP.",
        "cf": "供 khi đọc \"gòng\" nghĩa là \"cúng, khai\" (供认)",
        "w": "提供 / 供应 / 供不应求"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nếu hồ sơ của bạn chưa đủ, chúng tôi có thể cung cấp thêm cho bạn một số thông tin mới.",
        "answer": "如果你的材料还不够，我们就可以另外为你提供一些新的信息。",
        "answerPy": "Rúguǒ nǐ de cáiliào hái bú gòu, wǒmen jiù kěyǐ lìngwài wèi nǐ tígōng yìxiē xīn de xìnxī.",
        "note": "为 + ai + 提供 + N — cung cấp cái gì cho ai.",
        "pair": "如果……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể bạn cần loại tài liệu nào, chúng tôi đều có thể cung cấp.",
        "answer": "不管你需要什么材料，我们都可以提供。",
        "answerPy": "Bùguǎn nǐ xūyào shénme cáiliào, wǒmen dōu kěyǐ tígōng.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "提供帮助",
        "py": "tígōng bāngzhù",
        "vn": "cung cấp sự giúp đỡ"
      },
      {
        "zh": "提供材料",
        "py": "tígōng cáiliào",
        "vn": "cung cấp tài liệu"
      },
      {
        "zh": "提供机会",
        "py": "tígōng jīhuì",
        "vn": "tạo cơ hội"
      },
      {
        "zh": "提供工作机会",
        "py": "tígōng gōngzuò jīhuì",
        "vn": "tạo cơ hội việc làm"
      },
      {
        "zh": "为大家提供",
        "py": "wèi dàjiā tígōng",
        "vn": "cung cấp cho mọi người"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 提供 + N",
        "m": "Ai đó cung cấp cái gì"
      },
      {
        "s": "为 + ai + 提供 + N",
        "m": "Cung cấp cái gì cho ai"
      }
    ]
  },
  {
    "n": 7,
    "zh": "负责",
    "py": "fùzé",
    "pos": "Động từ",
    "vn": "phụ trách, chịu trách nhiệm",
    "hv": "phụ trách",
    "em": "📌",
    "lesson": 2,
    "explain": [
      "Đảm nhận, chịu trách nhiệm chính về một công việc/nhiệm vụ."
    ],
    "usage": "Động từ; thường đi với 负责 + việc, hoặc bị động 是……负责的.",
    "collo": [
      "负责招聘",
      "这次……负责",
      "负责这件事"
    ],
    "ex_zh": "这次招聘不是小李负责吗？",
    "ex_py": "Zhè cì zhāopìn bú shì Xiǎo Lǐ fùzé ma?",
    "ex_vn": "Đợt tuyển dụng này chẳng phải Tiểu Lý phụ trách sao?",
    "exList": [
      {
        "zh": "这次招聘不是小李负责吗？",
        "py": "Zhè cì zhāopìn bú shì Xiǎo Lǐ fùzé ma?",
        "vn": "Đợt tuyển dụng này chẳng phải Tiểu Lý phụ trách sao?"
      },
      {
        "zh": "本来是小李负责的，但是他突然生病住院了。",
        "py": "Běnlái shì Xiǎo Lǐ fùzé de, dànshì tā tūrán shēng bìng zhù yuàn le.",
        "vn": "Ban đầu là Tiểu Lý phụ trách, nhưng anh ấy đột nhiên bị bệnh phải nhập viện."
      },
      {
        "zh": "这件事让小王负责怎么样？",
        "py": "Zhè jiàn shì ràng Xiǎo Wáng fùzé zěnmeyàng?",
        "vn": "Việc này để Tiểu Vương phụ trách thì thế nào?"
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
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Ban đầu là anh ấy phụ trách, nhưng vì đột nhiên bị ốm nên giao lại cho tôi làm.",
        "answer": "本来是他负责的，但是因为突然生病，所以就交给我来做了。",
        "answerPy": "Běnlái shì tā fùzé de, dànshì yīnwèi tūrán shēng bìng, suǒyǐ jiù jiāogěi wǒ lái zuò le.",
        "note": "本来……但是…… ôn lại điểm ngữ pháp của bài.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể ai phụ trách việc này, đều phải cẩn thận.",
        "answer": "不管谁负责这件事，都要认真对待。",
        "answerPy": "Bùguǎn shéi fùzé zhè jiàn shì, dōu yào rènzhēn duìdài.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "负责招聘",
        "py": "fùzé zhāopìn",
        "vn": "phụ trách tuyển dụng"
      },
      {
        "zh": "负责这件事",
        "py": "fùzé zhè jiàn shì",
        "vn": "phụ trách việc này"
      },
      {
        "zh": "由他负责",
        "py": "yóu tā fùzé",
        "vn": "do anh ấy phụ trách"
      },
      {
        "zh": "负责人",
        "py": "fùzérén",
        "vn": "người phụ trách"
      },
      {
        "zh": "很负责",
        "py": "hěn fùzé",
        "vn": "rất có trách nhiệm"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 负责 + N/V",
        "m": "Ai đó phụ trách việc gì"
      },
      {
        "s": "由 + ai + 负责",
        "m": "Do ai đó phụ trách"
      }
    ]
  },
  {
    "n": 8,
    "zh": "本来",
    "py": "běnlái",
    "pos": "Phó từ",
    "vn": "lúc đầu, trước đây",
    "hv": "bản lai",
    "em": "⏮️",
    "lesson": 2,
    "explain": [
      "1. Diễn tả tình huống đáng lẽ phải như vậy (theo lý mà nói).",
      "2. Diễn tả trạng thái ban đầu, trước khi có sự thay đổi."
    ],
    "usage": "Phó từ, đứng đầu câu hoặc trước động từ: 本来是……的, 本来 + V.",
    "collo": [
      "本来是……的",
      "本来不会",
      "本来应该"
    ],
    "ex_zh": "本来是小李负责的。",
    "ex_py": "Běnlái shì Xiǎo Lǐ fùzé de.",
    "ex_vn": "Ban đầu là Tiểu Lý phụ trách.",
    "exList": [
      {
        "zh": "本来是小李负责的，但是他突然生病住院了。",
        "py": "Běnlái shì Xiǎo Lǐ fùzé de, dànshì tā tūrán shēng bìng zhù yuàn le.",
        "vn": "Ban đầu là Tiểu Lý phụ trách, nhưng anh ấy đột nhiên bị bệnh phải nhập viện."
      },
      {
        "zh": "这件事本来应该听他的。",
        "py": "Zhè jiàn shì běnlái yīnggāi tīng tā de.",
        "vn": "Việc này lẽ ra nên nghe theo anh ấy."
      },
      {
        "zh": "我本来不会开车，但现在开得特别好。",
        "py": "Wǒ běnlái bú huì kāichē, dàn xiànzài kāi de tèbié hǎo.",
        "vn": "Trước đây tôi không biết lái xe, nhưng bây giờ lái rất giỏi."
      }
    ],
    "hanzi": [
      {
        "c": "本",
        "p": "běn",
        "type": "独体字 · Chữ đơn",
        "st": 5,
        "ord": "nét liền",
        "rad": "木 (mộc)",
        "mean": "gốc, vốn dĩ",
        "tip": "Chữ 木 (cây) thêm một nét ngang ở GỐC rễ → chỉ PHẦN GỐC, mở rộng thành VỐN DĨ, BAN ĐẦU (本来).",
        "cf": "木 (mù – \"cây\", không có nét ngang dưới)",
        "w": "本来 / 本子 / 根本"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Việc này ban đầu do anh ấy phụ trách, nhưng cuối cùng lại giao cho tôi làm.",
        "answer": "这件事本来是他负责的，但最后却交给我做了。",
        "answerPy": "Zhè jiàn shì běnlái shì tā fùzé de, dàn zuìhòu què jiāogěi wǒ zuò le.",
        "note": "本来……但……却…… — kết hợp với 却, ôn lại điểm ngữ pháp Bài 2.",
        "pair": "……，却……"
      },
      {
        "promptLang": "vi",
        "prompt": "Lúc đầu tôi vốn chẳng có chút tự tin nào, nhưng càng chuẩn bị nhiều hồ sơ tôi lại càng tự tin.",
        "answer": "我本来一点儿信心也没有，可是材料准备得越多，我就越有信心。",
        "answerPy": "Wǒ běnlái yìdiǎnr xìnxīn yě méiyǒu, kěshì cáiliào zhǔnbèi de yuè duō, wǒ jiù yuè yǒu xìnxīn.",
        "note": "一点儿……也没有 — phủ định nhấn mạnh.",
        "pair": "越……越……"
      }
    ],
    "colloFull": [
      {
        "zh": "本来想",
        "py": "běnlái xiǎng",
        "vn": "vốn định"
      },
      {
        "zh": "本来不会",
        "py": "běnlái bú huì",
        "vn": "vốn không biết"
      },
      {
        "zh": "本来应该",
        "py": "běnlái yīnggāi",
        "vn": "lẽ ra phải"
      },
      {
        "zh": "本来就",
        "py": "běnlái jiù",
        "vn": "vốn dĩ đã"
      },
      {
        "zh": "本来是……的",
        "py": "běnlái shì de",
        "vn": "vốn là…"
      }
    ],
    "patterns": [
      {
        "s": "本来 + V，后来 + V",
        "m": "Lúc đầu …, về sau …"
      },
      {
        "s": "本来 + 就 + Adj",
        "m": "Vốn dĩ đã …"
      }
    ]
  },
  {
    "n": 9,
    "zh": "应聘",
    "py": "yìngpìn",
    "pos": "Động từ",
    "vn": "xin việc, ứng tuyển",
    "hv": "ứng sính",
    "em": "📝",
    "lesson": 2,
    "explain": [
      "Nộp đơn/tham gia tuyển dụng để xin việc làm."
    ],
    "usage": "Động từ; thường đi với 应聘的人, 来应聘: 应聘的人多吗.",
    "collo": [
      "应聘的人",
      "来应聘",
      "应聘时"
    ],
    "ex_zh": "这次应聘的人多吗？",
    "ex_py": "Zhè cì yìngpìn de rén duō ma?",
    "ex_vn": "Lần này số người ứng tuyển có đông không?",
    "exList": [
      {
        "zh": "这次应聘的人多吗？",
        "py": "Zhè cì yìngpìn de rén duō ma?",
        "vn": "Lần này số người ứng tuyển có đông không?"
      },
      {
        "zh": "这次来应聘的一共有15人。",
        "py": "Zhè cì lái yìngpìn de yígòng yǒu shíwǔ rén.",
        "vn": "Lần này có tổng cộng 15 người đến ứng tuyển."
      },
      {
        "zh": "应聘时不要紧张。",
        "py": "Yìngpìn shí búyào jǐnzhāng.",
        "vn": "Khi ứng tuyển đừng hồi hộp."
      }
    ],
    "hanzi": [
      {
        "c": "应",
        "p": "yìng",
        "type": "半包围结构 · Bán bao vây (giản thể)",
        "st": 7,
        "ord": "广 bao ngoài → 应 trong",
        "rad": "广 (nghiễm)",
        "mean": "đáp lại, ứng",
        "tip": "Chữ giản thể mang nghĩa ĐÁP LẠI lời mời gọi → 应聘 = ĐÁP LẠI lời MỜI TUYỂN, tức đi XIN VIỆC.",
        "cf": "应 khi đọc \"yīng\" nghĩa là \"nên\" (应该)",
        "w": "应聘 / 应该 / 答应"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trước hết phải chuẩn bị tài liệu, tiếp theo mới có thể đi ứng tuyển.",
        "answer": "首先要准备材料，其次才能去应聘。",
        "answerPy": "Shǒuxiān yào zhǔnbèi cáiliào, qícì cái néng qù yìngpìn.",
        "note": "首先……其次…… ôn lại điểm ngữ pháp của bài.",
        "pair": "首先……其次……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể ai đến ứng tuyển, đều phải trải qua thi viết và phỏng vấn.",
        "answer": "不管谁来应聘，都要经过笔试和面试。",
        "answerPy": "Bùguǎn shéi lái yìngpìn, dōu yào jīngguò bǐshì hé miànshì.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "来应聘",
        "py": "lái yìngpìn",
        "vn": "đến ứng tuyển"
      },
      {
        "zh": "应聘的人",
        "py": "yìngpìn de rén",
        "vn": "người ứng tuyển"
      },
      {
        "zh": "应聘时",
        "py": "yìngpìn shí",
        "vn": "khi ứng tuyển"
      },
      {
        "zh": "应聘这个工作",
        "py": "yìngpìn zhège gōngzuò",
        "vn": "ứng tuyển công việc này"
      },
      {
        "zh": "应聘成功",
        "py": "yìngpìn chénggōng",
        "vn": "ứng tuyển thành công"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 应聘 + (vị trí)",
        "m": "Ai đó ứng tuyển vị trí nào"
      },
      {
        "s": "应聘 ≠ 招聘",
        "m": "应聘 là người XIN việc, 招聘 là công ty TUYỂN người"
      }
    ]
  },
  {
    "n": 10,
    "zh": "材料",
    "py": "cáiliào",
    "pos": "Danh từ",
    "vn": "tư liệu, tài liệu",
    "hv": "tài liệu",
    "em": "📄",
    "lesson": 2,
    "explain": [
      "Văn bản, hồ sơ, thông tin dùng để tham khảo/xét duyệt."
    ],
    "usage": "Danh từ; thường đi với 这是……的材料, 提供材料.",
    "collo": [
      "这是材料",
      "准备材料",
      "提供材料"
    ],
    "ex_zh": "这是他们的材料，您看看。",
    "ex_py": "Zhè shì tāmen de cáiliào, nín kànkan.",
    "ex_vn": "Đây là tài liệu của họ, mời anh xem thử.",
    "exList": [
      {
        "zh": "这是他们的材料，您看看。",
        "py": "Zhè shì tāmen de cáiliào, nín kànkan.",
        "vn": "Đây là tài liệu của họ, mời anh xem thử."
      },
      {
        "zh": "他还另外提供了不少新的材料。",
        "py": "Tā hái lìngwài tígōngle bùshǎo xīn de cáiliào.",
        "vn": "Anh ấy còn cung cấp thêm không ít tài liệu mới."
      },
      {
        "zh": "这份材料我已经按照您的要求改好了。",
        "py": "Zhè fèn cáiliào wǒ yǐjīng ànzhào nín de yāoqiú gǎihǎo le.",
        "vn": "Tài liệu này tôi đã sửa xong theo yêu cầu của anh rồi."
      }
    ],
    "hanzi": [
      {
        "c": "料",
        "p": "liào",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "米 (mễ) trái → 斗 (đấu) phải",
        "rad": "米 (mễ – gạo)",
        "mean": "nguyên liệu, tư liệu",
        "tip": "Bộ gạo 米 + 斗 (đong đo) → ĐONG ĐO NGUYÊN LIỆU, mở rộng thành TƯ LIỆU, TÀI LIỆU (nguyên liệu để tham khảo).",
        "cf": "科 (kē – \"môn học\", cũng có 米\" nhưng bộ 禾\")",
        "w": "材料 / 资料 / 原料"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì năng lực của hai người này đều khá phù hợp với yêu cầu, nên tôi đưa hồ sơ của họ cho chị xem.",
        "answer": "因为这两个人的能力都比较符合要求，所以我把他们的材料给您看看。",
        "answerPy": "Yīnwèi zhè liǎng gè rén de nénglì dōu bǐjiào fúhé yāoqiú, suǒyǐ wǒ bǎ tāmen de cáiliào gěi nín kànkan.",
        "note": "Câu chữ 把: 把 + tân ngữ + 给 + người nhận + V.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Ngoài những hồ sơ này ra, tôi còn chuẩn bị thêm một số tài liệu mới.",
        "answer": "除了这些材料以外，我还另外准备了一些新材料。",
        "answerPy": "Chúle zhèxiē cáiliào yǐwài, wǒ hái lìngwài zhǔnbèile yìxiē xīn cáiliào.",
        "note": "除了……以外，还…… — bao gồm cả cái đã nêu (khác 除了……都……).",
        "pair": "除了……以外……还……"
      }
    ],
    "colloFull": [
      {
        "zh": "准备材料",
        "py": "zhǔnbèi cáiliào",
        "vn": "chuẩn bị hồ sơ"
      },
      {
        "zh": "提供材料",
        "py": "tígōng cáiliào",
        "vn": "cung cấp tài liệu"
      },
      {
        "zh": "这些材料",
        "py": "zhèxiē cáiliào",
        "vn": "những tài liệu này"
      },
      {
        "zh": "申请材料",
        "py": "shēnqǐng cáiliào",
        "vn": "hồ sơ xin việc"
      },
      {
        "zh": "交材料",
        "py": "jiāo cáiliào",
        "vn": "nộp hồ sơ"
      }
    ],
    "patterns": [
      {
        "s": "准备 / 交 + 材料",
        "m": "Chuẩn bị / nộp hồ sơ"
      },
      {
        "s": "申请 + 材料",
        "m": "Hồ sơ xin việc, hồ sơ đăng ký"
      }
    ]
  },
  {
    "n": 11,
    "zh": "符合",
    "py": "fúhé",
    "pos": "Động từ",
    "vn": "phù hợp",
    "hv": "phù hợp",
    "em": "✅",
    "lesson": 2,
    "explain": [
      "Đáp ứng đúng yêu cầu, tiêu chuẩn nào đó."
    ],
    "usage": "Động từ, mang tân ngữ trực tiếp: 符合要求, 符合条件.",
    "collo": [
      "符合要求",
      "符合条件",
      "比较符合"
    ],
    "ex_zh": "这两个人的能力都比较符合我们的要求。",
    "ex_py": "Zhè liǎng ge rén de nénglì dōu bǐjiào fúhé wǒmen de yāoqiú.",
    "ex_vn": "Năng lực của hai người này đều khá phù hợp với yêu cầu của chúng tôi.",
    "exList": [
      {
        "zh": "这两个人的能力都比较符合我们的要求。",
        "py": "Zhè liǎng ge rén de nénglì dōu bǐjiào fúhé wǒmen de yāoqiú.",
        "vn": "Năng lực của hai người này đều khá phù hợp với yêu cầu của chúng tôi."
      },
      {
        "zh": "他们这次招聘的要求虽然高，但是那些要求你都符合。",
        "py": "Tāmen zhè cì zhāopìn de yāoqiú suīrán gāo, dànshì nàxiē yāoqiú nǐ dōu fúhé.",
        "vn": "Yêu cầu tuyển dụng lần này của họ tuy cao, nhưng những yêu cầu đó bạn đều đáp ứng được."
      },
      {
        "zh": "我学的专业正好符合这份工作的要求。",
        "py": "Wǒ xué de zhuānyè zhènghǎo fúhé zhè fèn gōngzuò de yāoqiú.",
        "vn": "Chuyên ngành tôi học vừa đúng phù hợp với yêu cầu của công việc này."
      }
    ],
    "hanzi": [
      {
        "c": "符",
        "p": "fú",
        "type": "上下结构 · Trên-dưới",
        "st": 8,
        "ord": "⺮ (trúc) trên → 付 (phó) dưới",
        "rad": "⺮ (trúc – tre)",
        "mean": "phù hợp, khớp",
        "tip": "Bộ tre ⺮ (thẻ tre cổ dùng làm tín vật, ghép khớp nhau) + 付(giao) → hai mảnh thẻ tre GHÉP KHỚP với nhau = PHÙ HỢP.",
        "cf": "符 dễ nhầm với 附 (fù – \"phụ thuộc\")",
        "w": "符合 / 符号"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn không những năng lực đạt yêu cầu, mà tính cách cũng rất hợp với công việc này.",
        "answer": "你不仅能力符合要求，性格也很符合这份工作。",
        "answerPy": "Nǐ bùjǐn nénglì fúhé yāoqiú, xìnggé yě hěn fúhé zhè fèn gōngzuò.",
        "note": "符合 mang tân ngữ trực tiếp: 符合要求 / 符合条件.",
        "pair": "不仅……也……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể yêu cầu thế nào, tôi tin bạn đều có thể đáp ứng được.",
        "answer": "不管要求怎么样，我相信你都能符合。",
        "answerPy": "Bùguǎn yāoqiú zěnmeyàng, wǒ xiāngxìn nǐ dōu néng fúhé.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "符合要求",
        "py": "fúhé yāoqiú",
        "vn": "phù hợp yêu cầu"
      },
      {
        "zh": "符合条件",
        "py": "fúhé tiáojiàn",
        "vn": "đủ điều kiện"
      },
      {
        "zh": "符合标准",
        "py": "fúhé biāozhǔn",
        "vn": "đạt tiêu chuẩn"
      },
      {
        "zh": "比较符合",
        "py": "bǐjiào fúhé",
        "vn": "khá phù hợp"
      },
      {
        "zh": "不符合",
        "py": "bù fúhé",
        "vn": "không phù hợp"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 符合 + 要求 / 条件",
        "m": "Cái gì đó phù hợp với yêu cầu, điều kiện"
      },
      {
        "s": "✗ 符合于要求 → ✓ 符合要求",
        "m": "符合 mang tân ngữ trực tiếp, không cần giới từ"
      }
    ]
  },
  {
    "n": 12,
    "zh": "通知",
    "py": "tōngzhī",
    "pos": "Động từ/Danh từ",
    "vn": "báo tin, thông báo",
    "hv": "thông tri",
    "em": "📢",
    "lesson": 2,
    "explain": [
      "1. (Động từ) Báo cho ai biết thông tin gì đó.",
      "2. (Danh từ) Văn bản/lời nhắn báo tin."
    ],
    "usage": "Động từ mang tân ngữ kép: 通知 + Người + Nội dung; danh từ: 发招聘通知.",
    "collo": [
      "通知他们",
      "发通知",
      "会发邮件通知"
    ],
    "ex_zh": "你通知他们下周一上午九点来我办公室吧。",
    "ex_py": "Nǐ tōngzhī tāmen xià zhōuyī shàngwǔ jiǔ diǎn lái wǒ bàngōngshì ba.",
    "ex_vn": "Bạn báo cho họ sáng thứ Hai tuần sau 9 giờ đến văn phòng tôi nhé.",
    "exList": [
      {
        "zh": "你通知他们下周一上午九点来我办公室吧。",
        "py": "Nǐ tōngzhī tāmen xià zhōuyī shàngwǔ jiǔ diǎn lái wǒ bàngōngshì ba.",
        "vn": "Bạn báo cho họ sáng thứ Hai tuần sau 9 giờ đến văn phòng tôi nhé."
      },
      {
        "zh": "他们说下个星期会发邮件通知。",
        "py": "Tāmen shuō xià ge xīngqī huì fā yóujiàn tōngzhī.",
        "vn": "Họ nói tuần sau sẽ gửi email thông báo."
      },
      {
        "zh": "每天都有很多公司在上面发招聘通知。",
        "py": "Měitiān dōu yǒu hěn duō gōngsī zài shàngmiàn fā zhāopìn tōngzhī.",
        "vn": "Ngày nào cũng có rất nhiều công ty đăng thông báo tuyển dụng ở trên đó."
      }
    ],
    "hanzi": [
      {
        "c": "知",
        "p": "zhī",
        "type": "左右结构 · Trái-phải",
        "st": 8,
        "ord": "矢 (thỉ) trái → 口 (khẩu) phải",
        "rad": "矢 (thỉ – mũi tên)",
        "mean": "biết",
        "tip": "Bộ mũi tên 矢 (chính xác) + 口 (miệng, nói ra) → nói ra một cách CHÍNH XÁC những gì mình BIẾT, kết hợp 通 (thông suốt) thành 通知 = làm cho ai đó BIẾT tin.",
        "cf": "知 dễ nhầm với 智 (zhì – \"trí tuệ\", thêm 日\")",
        "w": "通知 / 知道 / 通知书"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Thời gian cuộc họp vừa sắp xếp xong là tôi gửi mail báo cho họ ngay.",
        "answer": "会议的时间一安排好，我就马上发邮件通知他们。",
        "answerPy": "Huìyì de shíjiān yì ānpái hǎo, wǒ jiù mǎshàng fā yóujiàn tōngzhī tāmen.",
        "note": "一 + V + 就 + V — việc trước vừa xong thì việc sau xảy ra ngay.",
        "pair": "一……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể kết quả thế nào, công ty đều sẽ gửi thông báo cho bạn.",
        "answer": "不管结果怎么样，公司都会给你发通知。",
        "answerPy": "Bùguǎn jiéguǒ zěnmeyàng, gōngsī dōu huì gěi nǐ fā tōngzhī.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "通知他们",
        "py": "tōngzhī tāmen",
        "vn": "báo cho họ"
      },
      {
        "zh": "发通知",
        "py": "fā tōngzhī",
        "vn": "gửi thông báo"
      },
      {
        "zh": "收到通知",
        "py": "shōu dào tōngzhī",
        "vn": "nhận được thông báo"
      },
      {
        "zh": "通知一下",
        "py": "tōngzhī yíxià",
        "vn": "báo một tiếng"
      },
      {
        "zh": "邮件通知",
        "py": "yóu jiàn tōngzhī",
        "vn": "thông báo qua email"
      }
    ],
    "patterns": [
      {
        "s": "通知 + ai + (V)",
        "m": "Báo cho ai (làm gì)"
      },
      {
        "s": "发 / 收到 + 通知 (danh từ)",
        "m": "Gửi / nhận được thông báo"
      }
    ]
  },
  {
    "n": 13,
    "zh": "律师",
    "py": "lùshī",
    "pos": "Danh từ",
    "vn": "luật sư",
    "hv": "luật sư",
    "em": "⚖️",
    "lesson": 3,
    "explain": [
      "Người hành nghề pháp lý, bảo vệ quyền lợi cho khách hàng theo pháp luật."
    ],
    "usage": "Danh từ; thường đi với 当律师, 王律师.",
    "collo": [
      "当律师",
      "王律师",
      "律师专业"
    ],
    "ex_zh": "我一毕业就去上海当律师了。",
    "ex_py": "Wǒ yí bì yè jiù qù Shànghǎi dāng lùshī le.",
    "ex_vn": "Tôi vừa tốt nghiệp là đi Thượng Hải làm luật sư ngay.",
    "exList": [
      {
        "zh": "我一毕业就去上海当律师了。",
        "py": "Wǒ yí bì yè jiù qù Shànghǎi dāng lùshī le.",
        "vn": "Tôi vừa tốt nghiệp là đi Thượng Hải làm luật sư ngay."
      },
      {
        "zh": "如果王律师回来，请你马上通知我。",
        "py": "Rúguǒ Wáng lùshī huílai, qǐng nǐ mǎshàng tōngzhī wǒ.",
        "vn": "Nếu luật sư Vương về, phiền bạn báo cho tôi ngay."
      },
      {
        "zh": "她大学学的就是法律专业，梦想是当一名律师。",
        "py": "Tā dàxué xué de jiùshì fǎlǜ zhuānyè, mèngxiǎng shì dāng yì míng lùshī.",
        "vn": "Cô ấy học đại học chuyên ngành luật, ước mơ là trở thành một luật sư."
      }
    ],
    "hanzi": [
      {
        "c": "律",
        "p": "lǜ",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "彳 (xích) trái → 聿 (duật) phải",
        "rad": "彳 (xích – bước chân nhỏ)",
        "mean": "luật lệ",
        "tip": "Bộ 彳 (hành động) + 聿 (cây bút) → những điều được VIẾT RA để mọi người phải THEO đó mà hành động = LUẬT; 师 (thầy, người hành nghề) → 律师 = người hành nghề LUẬT.",
        "cf": "律 dễ nhầm với 津 (jīn – \"bến đò\")",
        "w": "律师 / 法律 / 规律"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cô ấy vừa tốt nghiệp là đi Thượng Hải làm luật sư ngay.",
        "answer": "她一毕业就去上海当律师了。",
        "answerPy": "Tā yí bì yè jiù qù Shànghǎi dāng lùshī le.",
        "note": "一……就…… — vừa … là ngay, ôn lại cấu trúc HSK3.",
        "pair": "一……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Trước hết cô ấy học luật, tiếp theo mới trở thành luật sư.",
        "answer": "首先她学的是法律，其次才成为了律师。",
        "answerPy": "Shǒuxiān tā xué de shì fǎlǜ, qícì cái chéngwéile lùshī.",
        "note": "首先……其次…… ôn lại điểm ngữ pháp của bài.",
        "pair": "首先……其次……"
      }
    ],
    "colloFull": [
      {
        "zh": "当律师",
        "py": "dāng lùshī",
        "vn": "làm luật sư"
      },
      {
        "zh": "做律师",
        "py": "zuò lùshī",
        "vn": "làm nghề luật sư"
      },
      {
        "zh": "王律师",
        "py": "wáng lùshī",
        "vn": "luật sư Vương"
      },
      {
        "zh": "律师专业",
        "py": "lùshī zhuānyè",
        "vn": "chuyên ngành luật sư"
      },
      {
        "zh": "找律师",
        "py": "zhǎo lùshī",
        "vn": "tìm luật sư"
      }
    ],
    "patterns": [
      {
        "s": "当 / 做 + 律师",
        "m": "Làm luật sư"
      },
      {
        "s": "họ + 律师",
        "m": "Cách xưng hô: Luật sư Vương, Luật sư Lý…"
      }
    ]
  },
  {
    "n": 14,
    "zh": "专业",
    "py": "zhuānyè",
    "pos": "Danh từ",
    "vn": "chuyên ngành",
    "hv": "chuyên nghiệp",
    "em": "🎓",
    "lesson": 3,
    "explain": [
      "Lĩnh vực học tập/công việc chuyên sâu mà một người theo học hoặc làm việc."
    ],
    "usage": "Danh từ; thường đi với 学的是……专业, 法律专业.",
    "collo": [
      "法律专业",
      "学的专业",
      "专业不一样"
    ],
    "ex_zh": "我学的就是法律专业。",
    "ex_py": "Wǒ xué de jiùshì fǎlǜ zhuānyè.",
    "ex_vn": "Chuyên ngành tôi học chính là luật.",
    "exList": [
      {
        "zh": "我学的就是法律专业。",
        "py": "Wǒ xué de jiùshì fǎlǜ zhuānyè.",
        "vn": "Chuyên ngành tôi học chính là luật."
      },
      {
        "zh": "他就是学这个专业的，做事情也很认真。",
        "py": "Tā jiùshì xué zhège zhuānyè de, zuò shìqing yě hěn rènzhēn.",
        "vn": "Anh ấy chính là học chuyên ngành này, làm việc cũng rất nghiêm túc."
      },
      {
        "zh": "你和学的专业一样吗？",
        "py": "Nǐ hé xué de zhuānyè yíyàng ma?",
        "vn": "Bạn có làm đúng chuyên ngành đã học không?"
      }
    ],
    "hanzi": [
      {
        "c": "专",
        "p": "zhuān",
        "type": "独体字 · Chữ đơn (giản thể)",
        "st": 4,
        "ord": "nét liền",
        "rad": "一 (nhất)",
        "mean": "chuyên, riêng",
        "tip": "Chữ giản thể tượng hình trục xe quay CHUYÊN VỀ một hướng → mở rộng thành CHUYÊN NGÀNH, CHUYÊN BIỆT.",
        "cf": "专 dễ nhầm với 云 (yún – \"mây\")",
        "w": "专业 / 专门 / 专家"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi khá thích công việc hiện tại, vì đúng chuyên ngành tôi đã học.",
        "answer": "我挺喜欢现在的工作的，因为正好符合我学的专业。",
        "answerPy": "Wǒ tǐng xǐhuan xiànzài de gōngzuò de, yīnwèi zhènghǎo fúhé wǒ xué de zhuānyè.",
        "note": "挺……的 kết hợp 符合, ôn lại từ vựng bài học.",
        "pair": "因为……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể học chuyên ngành nào, đều phải nỗ lực hết mình.",
        "answer": "不管学什么专业，都要努力去做。",
        "answerPy": "Bùguǎn xué shénme zhuānyè, dōu yào nǔlì qù zuò.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "法律专业",
        "py": "fǎlǜ zhuānyè",
        "vn": "chuyên ngành luật"
      },
      {
        "zh": "学的专业",
        "py": "xué de zhuānyè",
        "vn": "chuyên ngành đã học"
      },
      {
        "zh": "专业不一样",
        "py": "zhuānyè bù yíyàng",
        "vn": "chuyên ngành khác nhau"
      },
      {
        "zh": "选专业",
        "py": "xuǎn zhuānyè",
        "vn": "chọn chuyên ngành"
      },
      {
        "zh": "专业知识",
        "py": "zhuānyè zhīshi",
        "vn": "kiến thức chuyên môn"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 学 + N + 专业",
        "m": "Ai đó học chuyên ngành gì"
      },
      {
        "s": "专业 + 知识 / 水平",
        "m": "Kiến thức / trình độ chuyên môn"
      }
    ]
  },
  {
    "n": 15,
    "zh": "另外",
    "py": "lìngwài",
    "pos": "Đại từ/Phó từ/Liên từ",
    "vn": "ngoài ra, cái khác",
    "hv": "lánh ngoại",
    "em": "➕",
    "lesson": 3,
    "explain": [
      "1. (Đại từ) Chỉ người/vật khác ngoài phạm vi đã nói đến.",
      "2. (Phó từ) Ngoài phạm vi đã nói, thường đi với 还/再/又.",
      "3. (Liên từ) = \"ngoài ra\", nối câu/vế câu."
    ],
    "usage": "Đại từ: 另外(的)+ Số lượng/Danh từ; Phó từ: 另外 + 还/再/又 + V; Liên từ: đứng đầu câu mới.",
    "collo": [
      "另外一条路",
      "另外提供",
      "另外，收入也不错"
    ],
    "ex_zh": "我学的就是法律专业，而且同事们都很喜欢我。另外，收入也不错。",
    "ex_py": "Wǒ xué de jiùshì fǎlǜ zhuānyè, érqiě tóngshìmen dōu hěn xǐhuan wǒ. Lìngwài, shōurù yě búcuò.",
    "ex_vn": "Chuyên ngành tôi học chính là luật, hơn nữa đồng nghiệp đều rất quý tôi. Ngoài ra, thu nhập cũng không tệ.",
    "exList": [
      {
        "zh": "我学的就是法律专业，而且同事们都很喜欢我。另外，收入也不错。",
        "py": "Wǒ xué de jiùshì fǎlǜ zhuānyè, érqiě tóngshìmen dōu hěn xǐhuan wǒ. Lìngwài, shōurù yě búcuò.",
        "vn": "Chuyên ngành tôi học chính là luật, hơn nữa đồng nghiệp đều rất quý tôi. Ngoài ra, thu nhập cũng không tệ."
      },
      {
        "zh": "前面车有点儿多，我们走另外一条路，不会迟到的。",
        "py": "Qiánmian chē yǒudiǎnr duō, wǒmen zǒu lìngwài yì tiáo lù, bú huì chídào de.",
        "vn": "Phía trước xe hơi nhiều, chúng ta đi đường khác, sẽ không muộn đâu."
      },
      {
        "zh": "他这次来参加会议，不但帮我们解决了现在的问题，还另外提供了不少新的材料。",
        "py": "Tā zhè cì lái cānjiā huìyì, búdàn bāng wǒmen jiějuéle xiànzài de wèntí, hái lìngwài tígōngle bùshǎo xīn de cáiliào.",
        "vn": "Lần này anh ấy đến họp, không những giúp chúng tôi giải quyết vấn đề hiện tại, còn cung cấp thêm không ít tài liệu mới."
      }
    ],
    "hanzi": [
      {
        "c": "另",
        "p": "lìng",
        "type": "上下结构 · Trên-dưới",
        "st": 5,
        "ord": "口 trên → 力 dưới",
        "rad": "口 (khẩu)",
        "mean": "khác, riêng",
        "tip": "Chữ mang nghĩa CÁI KHÁC, RIÊNG BIỆT so với những gì đã đề cập; kết hợp 外(ngoài) thành 另外 = NGOÀI RA, CÁI KHÁC.",
        "cf": "另 dễ nhầm với 加 (jiā – \"thêm vào\")",
        "w": "另外 / 另 / 另一个"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Công việc này không những thu nhập khá tốt, mà thời gian cũng sắp xếp khá hợp lý.",
        "answer": "这份工作不但收入挺好的，而且时间也安排得比较合理。",
        "answerPy": "Zhè fèn gōngzuò búdàn shōurù tǐng hǎo de, érqiě shíjiān yě ānpái de bǐjiào hélǐ.",
        "note": "安排得 + Adj — bổ ngữ trạng thái đánh giá cách sắp xếp.",
        "pair": "不但……而且……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chiếc áo sơ mi này thì không sao, nhưng quần thì bạn đổi sang cái khác đi.",
        "answer": "这件衬衫虽然没问题，但是裤子你还是换另外一条吧。",
        "answerPy": "Zhè jiàn chènshān suīrán méi wèntí, dànshì kùzi nǐ háishi huàn lìngwài yì tiáo ba.",
        "note": "另外 + 一 + lượng từ + N — một cái khác.",
        "pair": "虽然……但是……"
      }
    ],
    "colloFull": [
      {
        "zh": "另外一条",
        "py": "lìngwài yì tiáo",
        "vn": "một cái khác"
      },
      {
        "zh": "另外一个人",
        "py": "lìngwài yí gè rén",
        "vn": "một người khác"
      },
      {
        "zh": "另外提供",
        "py": "lìngwài tígōng",
        "vn": "cung cấp thêm"
      },
      {
        "zh": "另外的",
        "py": "lìngwài de",
        "vn": "cái khác"
      },
      {
        "zh": "另外准备",
        "py": "lìngwài zhǔnbèi",
        "vn": "chuẩn bị thêm"
      }
    ],
    "patterns": [
      {
        "s": "另外 + 一 + lượng từ + N",
        "m": "Một … khác"
      },
      {
        "s": "……。另外，……",
        "m": "…. Ngoài ra, … (nối câu)"
      }
    ]
  },
  {
    "n": 16,
    "zh": "收入",
    "py": "shōurù",
    "pos": "Danh từ",
    "vn": "thu nhập",
    "hv": "thu nhập",
    "em": "💰",
    "lesson": 3,
    "explain": [
      "Số tiền kiếm được từ công việc/kinh doanh."
    ],
    "usage": "Danh từ; thường đi với 收入不错, 月收入.",
    "collo": [
      "收入不错",
      "月收入",
      "收入高"
    ],
    "ex_zh": "另外，收入也不错。",
    "ex_py": "Lìngwài, shōurù yě búcuò.",
    "ex_vn": "Ngoài ra, thu nhập cũng không tệ.",
    "exList": [
      {
        "zh": "另外，收入也不错。",
        "py": "Lìngwài, shōurù yě búcuò.",
        "vn": "Ngoài ra, thu nhập cũng không tệ."
      },
      {
        "zh": "你理想中的工作月收入是多少？",
        "py": "Nǐ lǐxiǎng zhōng de gōngzuò yuè shōurù shì duōshao?",
        "vn": "Công việc lý tưởng của bạn thu nhập hàng tháng là bao nhiêu?"
      },
      {
        "zh": "这份工作收入虽然不高，但我很喜欢。",
        "py": "Zhè fèn gōngzuò shōurù suīrán bù gāo, dàn wǒ hěn xǐhuan.",
        "vn": "Công việc này thu nhập tuy không cao, nhưng tôi rất thích."
      }
    ],
    "hanzi": [
      {
        "c": "收",
        "p": "shōu",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "丩 trái → 攵 (phốc) phải",
        "rad": "攵 (phốc – gõ nhẹ)",
        "mean": "thu, nhận",
        "tip": "Bộ 攵 (hành động tay) + 丩(móc, kéo lại) → hành động THU LẠI, kết hợp 入(vào) thành 收入 = tiền THU VÀO.",
        "cf": "收 dễ nhầm với 攻 (gōng – \"tấn công\")",
        "w": "收入 / 收到 / 收拾"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trước hết cô ấy thích công việc này, tiếp theo là thu nhập cũng khá tốt.",
        "answer": "首先她喜欢这份工作，其次是收入也挺好的。",
        "answerPy": "Shǒuxiān tā xǐhuan zhè fèn gōngzuò, qícì shì shōurù yě tǐng hǎo de.",
        "note": "首先……其次…… ôn lại điểm ngữ pháp của bài.",
        "pair": "首先……其次……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể thu nhập cao hay thấp, cô ấy đều rất hài lòng với công việc này.",
        "answer": "不管收入高不高，她都很满意这份工作。",
        "answerPy": "Bùguǎn shōurù gāo bu gāo, tā dōu hěn mǎnyì zhè fèn gōngzuò.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "收入不错",
        "py": "shōurù búcuò",
        "vn": "thu nhập khá"
      },
      {
        "zh": "月收入",
        "py": "yuè shōurù",
        "vn": "thu nhập hằng tháng"
      },
      {
        "zh": "收入高",
        "py": "shōurù gāo",
        "vn": "thu nhập cao"
      },
      {
        "zh": "增加收入",
        "py": "zēngjiā shōurù",
        "vn": "tăng thu nhập"
      },
      {
        "zh": "一年的收入",
        "py": "yì nián de shōurù",
        "vn": "thu nhập một năm"
      }
    ],
    "patterns": [
      {
        "s": "Sub 的 + 收入 + 高 / 不错",
        "m": "Thu nhập của ai cao / khá"
      },
      {
        "s": "增加 + 收入",
        "m": "Tăng thu nhập"
      }
    ]
  },
  {
    "n": 17,
    "zh": "咱们",
    "py": "zánmen",
    "pos": "Đại từ",
    "vn": "chúng ta, chúng mình",
    "hv": "cha môn",
    "em": "🫱🏻‍🫲🏼",
    "lesson": 3,
    "explain": [
      "Đại từ ngôi thứ nhất số nhiều, bao gồm cả người nói và người nghe (khác 我们 có thể không bao gồm người nghe)."
    ],
    "usage": "Đại từ, dùng như 我们 nhưng thân mật hơn, luôn bao gồm người nghe.",
    "collo": [
      "咱们同学聚会",
      "咱们一起",
      "咱们走吧"
    ],
    "ex_zh": "星期天咱们同学聚会，你能来参加吗？",
    "ex_py": "Xīngqītiān zánmen tóngxué jùhuì, nǐ néng lái cānjiā ma?",
    "ex_vn": "Chủ nhật chúng ta họp lớp, bạn tham gia được không?",
    "exList": [
      {
        "zh": "星期天咱们同学聚会，你能来参加吗？",
        "py": "Xīngqītiān zánmen tóngxué jùhuì, nǐ néng lái cānjiā ma?",
        "vn": "Chủ nhật chúng ta họp lớp, bạn tham gia được không?"
      },
      {
        "zh": "走，咱们一起去跑步吧，锻炼锻炼身体。",
        "py": "Zǒu, zánmen yìqǐ qù pǎobù ba, duànliàn duànliàn shēntǐ.",
        "vn": "Đi nào, chúng ta cùng đi chạy bộ đi, rèn luyện thân thể một chút."
      },
      {
        "zh": "咱们这些材料都旧了，这次搬家，我们换新的。",
        "py": "Zánmen zhèxiē cáiliào dōu jiù le, zhè cì bān jiā, wǒmen huàn xīn de.",
        "vn": "Những tài liệu này của chúng ta đều cũ rồi, lần chuyển nhà này, chúng ta đổi cái mới."
      }
    ],
    "hanzi": [
      {
        "c": "咱",
        "p": "zán",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "口 (khẩu) trái → 自 (tự) phải",
        "rad": "口 (khẩu – miệng)",
        "mean": "ta, chúng ta",
        "tip": "Bộ miệng 口 + 自 (tự mình) → lời TỰ XƯNG bao gồm cả bên nghe, mở rộng thành CHÚNG TA (bao gồm người nghe).",
        "cf": "咱 dễ nhầm với 咳 (ké – \"ho\")",
        "w": "咱们 / 咱俩"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần mai rảnh là chúng mình cùng đi xem hội chợ tuyển dụng nhé.",
        "answer": "只要明天有空，咱们就一起去看看招聘会吧。",
        "answerPy": "Zhǐyào míngtiān yǒu kòng, zánmen jiù yìqǐ qù kànkan zhāopìnhuì ba.",
        "note": "咱们 bao gồm cả người nghe — dùng khi rủ rê.",
        "pair": "只要……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Ngoài hồ sơ ra, chúng mình còn phải chuẩn bị cả quần áo trang trọng nữa.",
        "answer": "除了材料以外，咱们还得准备正式的衣服。",
        "answerPy": "Chúle cáiliào yǐwài, zánmen hái děi zhǔnbèi zhèngshì de yīfu.",
        "note": "得 (děi) — phải, bắt buộc; đọc là děi chứ không phải de.",
        "pair": "除了……以外……还……"
      }
    ],
    "colloFull": [
      {
        "zh": "咱们一起",
        "py": "zánmen yìqǐ",
        "vn": "chúng mình cùng"
      },
      {
        "zh": "咱们走吧",
        "py": "zánmen zǒu ba",
        "vn": "chúng mình đi thôi"
      },
      {
        "zh": "咱们俩",
        "py": "zánmen liǎ",
        "vn": "hai chúng mình"
      },
      {
        "zh": "咱们班",
        "py": "zánmen bān",
        "vn": "lớp mình"
      },
      {
        "zh": "咱们同学聚会",
        "py": "zánmen tóngxué jùhuì",
        "vn": "buổi họp lớp của chúng mình"
      }
    ],
    "patterns": [
      {
        "s": "咱们 = 我 + 你(们)",
        "m": "Bao gồm cả người nghe — khác 我们 (có thể không gồm người nghe)"
      },
      {
        "s": "咱们 + 一起 + V",
        "m": "Chúng mình cùng làm gì"
      }
    ]
  },
  {
    "n": 18,
    "zh": "安排",
    "py": "ānpái",
    "pos": "Động từ",
    "vn": "sắp xếp",
    "hv": "an bài",
    "em": "🗂️",
    "lesson": 3,
    "explain": [
      "Bố trí, tổ chức công việc/thời gian/kế hoạch một cách hợp lý."
    ],
    "usage": "Động từ, có thể dùng bị động: 时间安排得很紧张, 安排工作.",
    "collo": [
      "安排得很紧张",
      "安排工作",
      "安排时间"
    ],
    "ex_zh": "虽然这次来北京，时间安排得很紧张，但我一定借这次机会去跟大家见见面。",
    "ex_py": "Suīrán zhè cì lái Běijīng, shíjiān ānpái de hěn jǐnzhāng, dàn wǒ yídìng jiè zhè cì jīhuì qù gēn dàjiā jiànjianmiàn.",
    "ex_vn": "Tuy lần này đến Bắc Kinh, thời gian sắp xếp rất căng thẳng, nhưng tôi nhất định mượn dịp này đi gặp mọi người.",
    "exList": [
      {
        "zh": "虽然这次来北京，时间安排得很紧张，但我一定借这次机会去跟大家见见面。",
        "py": "Suīrán zhè cì lái Běijīng, shíjiān ānpái de hěn jǐnzhāng, dàn wǒ yídìng jiè zhè cì jīhuì qù gēn dàjiā jiànjianmiàn.",
        "vn": "Tuy lần này đến Bắc Kinh, thời gian sắp xếp rất căng thẳng, nhưng tôi nhất định mượn dịp này đi gặp mọi người."
      },
      {
        "zh": "她想借这次机会去长城看看，可是公司的事情很多，时间安排得很紧张。",
        "py": "Tā xiǎng jiè zhè cì jīhuì qù Chángchéng kànkan, kěshì gōngsī de shìqing hěn duō, shíjiān ānpái de hěn jǐnzhāng.",
        "vn": "Cô ấy muốn mượn dịp này đi thăm Vạn Lý Trường Thành, nhưng việc công ty nhiều, thời gian sắp xếp rất căng thẳng."
      },
      {
        "zh": "今天下午的会议提前一个小时，改在两点开。",
        "py": "Jīntiān xiàwǔ de huìyì tíqián yí ge xiǎoshí, gǎi zài liǎng diǎn kāi.",
        "vn": "Cuộc họp chiều nay dời sớm một tiếng, đổi thành 2 giờ họp."
      }
    ],
    "hanzi": [
      {
        "c": "排",
        "p": "pái",
        "type": "左右结构 · Trái-phải",
        "st": 11,
        "ord": "扌 (thủ) trái → 非 (phi) phải",
        "rad": "扌 (thủ – tay)",
        "mean": "sắp xếp, hàng",
        "tip": "Bộ tay 扌 (hành động sắp đặt) + 非 (biểu âm) → dùng TAY xếp thành HÀNG, kết hợp 安(yên ổn) thành 安排 = SẮP XẾP hợp lý.",
        "cf": "排 dễ nhầm với 徘 (pái – \"bồi hồi\", bộ 彳\")",
        "w": "安排 / 排队 / 安排时间"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chúng mình sắp xếp thời gian càng hợp lý thì lúc phỏng vấn càng đỡ hồi hộp.",
        "answer": "咱们的时间安排得越合理，面试的时候就越不紧张。",
        "answerPy": "Zánmen de shíjiān ānpái de yuè hélǐ, miànshì de shíhou jiù yuè bù jǐnzhāng.",
        "note": "Hai vế 越 nằm ở hai mệnh đề khác nhau, vế sau thêm 就.",
        "pair": "越……越……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể công việc sắp xếp căng thẳng thế nào, anh ấy đều sẽ hoàn thành đúng hạn.",
        "answer": "不管工作安排得多紧张，他都会按时完成。",
        "answerPy": "Bùguǎn gōngzuò ānpái de duō jǐnzhāng, tā dōu huì ànshí wánchéng.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "安排时间",
        "py": "ānpái shíjiān",
        "vn": "sắp xếp thời gian"
      },
      {
        "zh": "安排工作",
        "py": "ānpái gōngzuò",
        "vn": "sắp xếp công việc"
      },
      {
        "zh": "重新安排",
        "py": "chóngxīn ānpái",
        "vn": "sắp xếp lại"
      },
      {
        "zh": "安排得很好",
        "py": "ānpái de hěn hǎo",
        "vn": "sắp xếp rất tốt"
      },
      {
        "zh": "安排得很紧张",
        "py": "ānpái de hěn jǐnzhāng",
        "vn": "sắp xếp rất sát sao"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 安排 + N",
        "m": "Ai đó sắp xếp cái gì"
      },
      {
        "s": "安排 + 得 + Adj",
        "m": "Sắp xếp thế nào (bổ ngữ trạng thái)"
      }
    ]
  },
  {
    "n": 19,
    "zh": "首先",
    "py": "shǒuxiān",
    "pos": "Đại từ/Phó từ",
    "vn": "trước hết, trước tiên",
    "hv": "thủ tiên",
    "em": "1️⃣",
    "lesson": 4,
    "explain": [
      "1. (Đại từ) Dùng để liệt kê sự việc theo thứ tự, thường kết hợp với 其次.",
      "2. (Phó từ) Sớm nhất, đầu tiên."
    ],
    "usage": "首先……其次…… — liệt kê trình tự; hoặc 首先 + V (đầu tiên nghĩ đến/làm gì).",
    "collo": [
      "首先……其次……",
      "首先要",
      "首先想到"
    ],
    "ex_zh": "首先，要穿正式的衣服，这会给面试者留下一个好的印象。",
    "ex_py": "Shǒuxiān, yào chuān zhèngshì de yīfu, zhè huì gěi miànshìzhě liúxià yí ge hǎo de yìnxiàng.",
    "ex_vn": "Trước hết, phải mặc trang phục lịch sự, điều này sẽ để lại ấn tượng tốt cho người phỏng vấn.",
    "exList": [
      {
        "zh": "首先，要穿正式的衣服，这会给面试者留下一个好的印象。其次，应聘时不要紧张。",
        "py": "Shǒuxiān, yào chuān zhèngshì de yīfu, zhè huì gěi miànshìzhě liúxià yí ge hǎo de yìnxiàng. Qícì, yìngpìn shí búyào jǐnzhāng.",
        "vn": "Trước hết, phải mặc trang phục lịch sự, điều này sẽ để lại ấn tượng tốt cho người phỏng vấn. Tiếp theo, khi ứng tuyển đừng hồi hộp."
      },
      {
        "zh": "不管以后做什么工作，你首先应该有一个好身体。",
        "py": "Bùguǎn yǐhòu zuò shénme gōngzuò, nǐ shǒuxiān yīnggāi yǒu yí ge hǎo shēntǐ.",
        "vn": "Bất kể sau này làm công việc gì, trước hết bạn nên có một sức khỏe tốt."
      },
      {
        "zh": "很多人遇到不明白的地方，首先想到的是上网查一查。",
        "py": "Hěn duō rén yùdào bù míngbai de dìfang, shǒuxiān xiǎngdào de shì shàngwǎng chá yi chá.",
        "vn": "Nhiều người gặp chỗ không hiểu, đầu tiên nghĩ đến là lên mạng tra thử."
      }
    ],
    "hanzi": [
      {
        "c": "首",
        "p": "shǒu",
        "type": "独体字 · Chữ đơn",
        "st": 9,
        "ord": "nét liền",
        "rad": "首 (thủ – đầu)",
        "mean": "đầu, đứng đầu",
        "tip": "Chữ tượng hình cái ĐẦU (có tóc phía trên) → mở rộng nghĩa ĐỨNG ĐẦU, TRƯỚC TIÊN.",
        "cf": "首 dễ nhầm với 道 (dào – \"đường\", có bộ 辶\")",
        "w": "首先 / 首都 / 首次"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trước hết bạn phải tự tin vào bản thân, tiếp theo mới có thể làm tốt công việc này.",
        "answer": "首先你要对自己有信心，其次才能做好这份工作。",
        "answerPy": "Shǒuxiān nǐ yào duì zìjǐ yǒu xìnxīn, qícì cái néng zuòhǎo zhè fèn gōngzuò.",
        "note": "首先……其次……才…… — trước hết … tiếp theo mới ….",
        "pair": "首先……其次……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể làm việc gì, trước hết đều phải hiểu rõ mục đích của mình.",
        "answer": "不管做什么事情，首先都要明白自己的目的。",
        "answerPy": "Bùguǎn zuò shénme shìqing, shǒuxiān dōu yào míngbai zìjǐ de mùdì.",
        "note": "不管……首先都…… — kết hợp 不管 và 首先.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "首先要",
        "py": "shǒuxiān yào",
        "vn": "trước hết phải"
      },
      {
        "zh": "首先想到",
        "py": "shǒuxiān xiǎng dào",
        "vn": "nghĩ đến đầu tiên"
      },
      {
        "zh": "首先介绍",
        "py": "shǒuxiān jièshào",
        "vn": "trước tiên giới thiệu"
      },
      {
        "zh": "首先应该",
        "py": "shǒuxiān yīnggāi",
        "vn": "trước hết nên"
      },
      {
        "zh": "首先……其次……",
        "py": "shǒuxiān qícì",
        "vn": "trước hết… thứ hai…"
      }
    ],
    "patterns": [
      {
        "s": "首先……，其次……，最后……",
        "m": "Trước hết…, thứ hai…, cuối cùng…"
      },
      {
        "s": "首先 + V",
        "m": "Trước tiên làm gì"
      }
    ]
  },
  {
    "n": 20,
    "zh": "正式",
    "py": "zhèngshì",
    "pos": "Tính từ",
    "vn": "chính thức, trang trọng",
    "hv": "chính thức",
    "em": "👔",
    "lesson": 4,
    "explain": [
      "Nghiêm túc, đúng quy cách, không tùy tiện."
    ],
    "usage": "Tính từ, làm định ngữ hoặc trạng ngữ: 正式的衣服, 正式上班.",
    "collo": [
      "正式的衣服",
      "正式上班",
      "穿得正式"
    ],
    "ex_zh": "要穿正式的衣服。",
    "ex_py": "Yào chuān zhèngshì de yīfu.",
    "ex_vn": "Phải mặc trang phục lịch sự.",
    "exList": [
      {
        "zh": "要穿正式的衣服，这会给面试者留下一个好的印象。",
        "py": "Yào chuān zhèngshì de yīfu, zhè huì gěi miànshìzhě liúxià yí ge hǎo de yìnxiàng.",
        "vn": "Phải mặc trang phục lịch sự, điều này sẽ để lại ấn tượng tốt cho người phỏng vấn."
      },
      {
        "zh": "他要我明天就正式去上班。",
        "py": "Tā yào wǒ míngtiān jiù zhèngshì qù shàngbān.",
        "vn": "Anh ấy muốn tôi ngày mai chính thức đi làm luôn."
      },
      {
        "zh": "穿得这么正式，是不是又有约会？",
        "py": "Chuān de zhème zhèngshì, shì bu shì yòu yǒu yuēhuì?",
        "vn": "Ăn mặc trang trọng vậy, có phải lại có hẹn không?"
      }
    ],
    "hanzi": [
      {
        "c": "式",
        "p": "shì",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "弋 (dặc) trái → 工 (công) phải",
        "rad": "弋 (dặc – dây buộc)",
        "mean": "kiểu, quy cách",
        "tip": "Bộ 弋 + 工(công cụ) → khuôn mẫu CÔNG CỤ chuẩn, mở rộng thành KIỂU CÁCH, QUY CÁCH; kết hợp 正(đúng) thành 正式 = ĐÚNG QUY CÁCH, CHÍNH THỨC.",
        "cf": "式 dễ nhầm với 弓 (gōng – \"cây cung\")",
        "w": "正式 / 方式 / 样式"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trước hết phải mặc trang phục chính thức, tiếp theo mới có thể để lại ấn tượng tốt.",
        "answer": "首先要穿正式的衣服，其次才能留下好印象。",
        "answerPy": "Shǒuxiān yào chuān zhèngshì de yīfu, qícì cái néng liúxià hǎo yìnxiàng.",
        "note": "首先……其次……才…… ôn lại điểm ngữ pháp của bài.",
        "pair": "首先……其次……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể là đi làm hay đi hẹn, ăn mặc chính thức đều rất quan trọng.",
        "answer": "不管是上班还是约会，穿得正式都很重要。",
        "answerPy": "Bùguǎn shì shàngbān háishi yuēhuì, chuān de zhèngshì dōu hěn zhòngyào.",
        "note": "不管是……还是……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "正式的衣服",
        "py": "zhèngshì de yīfu",
        "vn": "trang phục trang trọng"
      },
      {
        "zh": "正式上班",
        "py": "zhèngshì shàngbān",
        "vn": "chính thức đi làm"
      },
      {
        "zh": "穿得正式",
        "py": "chuān de zhèngshì",
        "vn": "ăn mặc trang trọng"
      },
      {
        "zh": "正式通知",
        "py": "zhèngshì tōngzhī",
        "vn": "thông báo chính thức"
      },
      {
        "zh": "正式开始",
        "py": "zhèngshì kāishǐ",
        "vn": "chính thức bắt đầu"
      }
    ],
    "patterns": [
      {
        "s": "正式的 + N",
        "m": "… chính thức, … trang trọng"
      },
      {
        "s": "V + 得 + 正式",
        "m": "Ăn mặc / cư xử một cách trang trọng"
      }
    ]
  },
  {
    "n": 21,
    "zh": "留",
    "py": "liú",
    "pos": "Động từ",
    "vn": "để lại",
    "hv": "lưu",
    "em": "📌",
    "lesson": 4,
    "explain": [
      "Giữ lại, để lại (dấu vết, ấn tượng, đồ vật...)."
    ],
    "usage": "Động từ, mang tân ngữ trực tiếp: 留下 + Đối tượng (留下印象).",
    "collo": [
      "留下印象",
      "留下好印象",
      "留在家里"
    ],
    "ex_zh": "这会给面试者留下一个好的印象。",
    "ex_py": "Zhè huì gěi miànshìzhě liúxià yí ge hǎo de yìnxiàng.",
    "ex_vn": "Điều này sẽ để lại ấn tượng tốt cho người phỏng vấn.",
    "exList": [
      {
        "zh": "这会给面试者留下一个好的印象。",
        "py": "Zhè huì gěi miànshìzhě liúxià yí ge hǎo de yìnxiàng.",
        "vn": "Điều này sẽ để lại ấn tượng tốt cho người phỏng vấn."
      },
      {
        "zh": "给第一次见面的同事留下好的印象，以后的工作可能会更顺利。",
        "py": "Gěi dì-yī cì jiànmiàn de tóngshì liúxià hǎo de yìnxiàng, yǐhòu de gōngzuò kěnéng huì gèng shùnlì.",
        "vn": "Để lại ấn tượng tốt cho đồng nghiệp lần đầu gặp mặt, công việc sau này có thể sẽ thuận lợi hơn."
      },
      {
        "zh": "外面刮大风了，现在只好留在家里上网了。",
        "py": "Wàimiàn guā dàfēng le, xiànzài zhǐhǎo liú zài jiā li shàngwǎng le.",
        "vn": "Bên ngoài nổi gió lớn, bây giờ đành phải ở nhà lướt mạng thôi."
      }
    ],
    "hanzi": [
      {
        "c": "留",
        "p": "liú",
        "type": "上下结构 · Trên-dưới",
        "st": 10,
        "ord": "卯 trên → 田 (điền) dưới",
        "rad": "田 (điền – ruộng)",
        "mean": "ở lại, giữ lại",
        "tip": "Hình tượng người dừng chân ở lại RUỘNG ĐỒNG 田 → Ở LẠI, GIỮ LẠI, mở rộng thành ĐỂ LẠI (ấn tượng, dấu vết).",
        "cf": "留 dễ nhầm với 溜 (liū – \"trượt\", thêm bộ 氵\")",
        "w": "留下 / 留学 / 保留"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trước hết phải để lại ấn tượng tốt, tiếp theo công việc mới thuận lợi.",
        "answer": "首先要留下好印象，其次工作才能顺利。",
        "answerPy": "Shǒuxiān yào liúxià hǎo yìnxiàng, qícì gōngzuò cái néng shùnlì.",
        "note": "首先……其次……才…… ôn lại điểm ngữ pháp của bài.",
        "pair": "首先……其次……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể gặp ai lần đầu, tôi đều muốn để lại ấn tượng tốt.",
        "answer": "不管第一次见到谁，我都想留下好印象。",
        "answerPy": "Bùguǎn dì-yī cì jiàndào shéi, wǒ dōu xiǎng liúxià hǎo yìnxiàng.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "留下印象",
        "py": "liú xià yìnxiàng",
        "vn": "để lại ấn tượng"
      },
      {
        "zh": "留下好印象",
        "py": "liú xià hǎo yìnxiàng",
        "vn": "để lại ấn tượng tốt"
      },
      {
        "zh": "留在家里",
        "py": "liú zài jiā li",
        "vn": "ở lại nhà"
      },
      {
        "zh": "留给你",
        "py": "liú gěi nǐ",
        "vn": "để lại cho bạn"
      },
      {
        "zh": "留时间",
        "py": "liú shíjiān",
        "vn": "dành thời gian"
      }
    ],
    "patterns": [
      {
        "s": "给 + ai + 留下 + 印象",
        "m": "Để lại ấn tượng cho ai"
      },
      {
        "s": "留 + 给 + ai",
        "m": "Để lại cho ai"
      }
    ]
  },
  {
    "n": 22,
    "zh": "其次",
    "py": "qícì",
    "pos": "Đại từ",
    "vn": "thứ hai, sau đó",
    "hv": "kỳ thứ",
    "em": "2️⃣",
    "lesson": 4,
    "explain": [
      "Dùng để liệt kê điều thứ hai trong trình tự, thường đi cùng 首先."
    ],
    "usage": "首先……其次…… — trước hết … tiếp theo ….",
    "collo": [
      "首先……其次……",
      "其次才",
      "其次要"
    ],
    "ex_zh": "首先，要穿正式的衣服……其次，应聘时不要紧张。",
    "ex_py": "Shǒuxiān, yào chuān zhèngshì de yīfu…… Qícì, yìngpìn shí búyào jǐnzhāng.",
    "ex_vn": "Trước hết, phải mặc trang phục lịch sự… Tiếp theo, khi ứng tuyển đừng hồi hộp.",
    "exList": [
      {
        "zh": "首先，要穿正式的衣服……其次，应聘时不要紧张。",
        "py": "Shǒuxiān, yào chuān zhèngshì de yīfu…… Qícì, yìngpìn shí búyào jǐnzhāng.",
        "vn": "Trước hết, phải mặc trang phục lịch sự… Tiếp theo, khi ứng tuyển đừng hồi hộp."
      },
      {
        "zh": "不管做什么事情，首先应该明白你为什么要做，其次要知道怎么做。",
        "py": "Bùguǎn zuò shénme shìqing, shǒuxiān yīnggāi míngbai nǐ wèi shénme yào zuò, qícì yào zhīdào zěnme zuò.",
        "vn": "Bất kể làm việc gì, trước hết nên hiểu rõ vì sao mình làm, tiếp theo phải biết cách làm thế nào."
      },
      {
        "zh": "首先，我对这份工作很感兴趣，其次，我学的也是这个专业。",
        "py": "Shǒuxiān, wǒ duì zhè fèn gōngzuò hěn gǎn xìngqù, qícì, wǒ xué de yě shì zhège zhuānyè.",
        "vn": "Trước hết, tôi rất hứng thú với công việc này, tiếp theo, tôi học cũng đúng chuyên ngành này."
      }
    ],
    "hanzi": [
      {
        "c": "次",
        "p": "cì",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "冫 (băng) trái → 欠 (khiếm) phải",
        "rad": "冫 (băng – nước đá)",
        "mean": "thứ, lần",
        "tip": "Bộ 冫 + 欠 (thiếu, kém hơn) → đứng SAU, KÉM hơn vị trí đầu tiên, mở rộng thành THỨ HAI, LẦN (đếm số lần).",
        "cf": "次 dễ nhầm với 吹 (chuī – \"thổi\", bộ 口\")",
        "w": "其次 / 一次 / 下次"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trước hết bạn cần chuẩn bị tài liệu, tiếp theo mới có thể đi ứng tuyển.",
        "answer": "首先你需要准备材料，其次才能去应聘。",
        "answerPy": "Shǒuxiān nǐ xūyào zhǔnbèi cáiliào, qícì cái néng qù yìngpìn.",
        "note": "首先……其次……才…… ôn lại điểm ngữ pháp của bài.",
        "pair": "首先……其次……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể làm công việc gì, trước hết phải nghiêm túc, thứ đến phải thành thật.",
        "answer": "不管做什么工作，首先要认真，其次要诚实。",
        "answerPy": "Bùguǎn zuò shénme gōngzuò, shǒuxiān yào rènzhēn, qícì yào chéngshí.",
        "note": "不管……首先……其次…… — kết hợp nhiều điểm ngữ pháp của bài.",
        "pair": "首先……其次……"
      }
    ],
    "colloFull": [
      {
        "zh": "其次才",
        "py": "qícì cái",
        "vn": "sau đó mới"
      },
      {
        "zh": "其次要",
        "py": "qícì yào",
        "vn": "tiếp theo phải"
      },
      {
        "zh": "其次是",
        "py": "qícì shì",
        "vn": "tiếp theo là"
      },
      {
        "zh": "其次考虑",
        "py": "qícì kǎolǜ",
        "vn": "cân nhắc sau"
      },
      {
        "zh": "首先……其次……",
        "py": "shǒuxiān qícì",
        "vn": "trước hết… tiếp theo…"
      }
    ],
    "patterns": [
      {
        "s": "首先……，其次……",
        "m": "Trước hết…, tiếp theo…"
      },
      {
        "s": "其次 + 才 + V",
        "m": "Sau đó mới làm gì"
      }
    ]
  },
  {
    "n": 23,
    "zh": "诚实",
    "py": "chéngshí",
    "pos": "Tính từ",
    "vn": "thành thật",
    "hv": "thành thực",
    "em": "🤞",
    "lesson": 4,
    "explain": [
      "Nói và làm đúng sự thật, không dối trá."
    ],
    "usage": "Tính từ, làm vị ngữ/định ngữ: 回答问题要诚实, 诚实的人.",
    "collo": [
      "回答问题要诚实",
      "很诚实",
      "诚实的人"
    ],
    "ex_zh": "最重要的是回答问题要诚实。",
    "ex_py": "Zuì zhòngyào de shì huídá wèntí yào chéngshí.",
    "ex_vn": "Quan trọng nhất là trả lời câu hỏi phải thành thật.",
    "exList": [
      {
        "zh": "最重要的是回答问题要诚实。",
        "py": "Zuì zhòngyào de shì huídá wèntí yào chéngshí.",
        "vn": "Quan trọng nhất là trả lời câu hỏi phải thành thật."
      },
      {
        "zh": "我觉得第一个小伙子不错，不但有能力，而且很诚实。",
        "py": "Wǒ juéde dì-yī ge xiǎohuǒzi búcuò, búdàn yǒu nénglì, érqiě hěn chéngshí.",
        "vn": "Tôi thấy chàng trai đầu tiên khá được, không những có năng lực, mà còn rất thành thật."
      },
      {
        "zh": "做人要诚实，不能说谎。",
        "py": "Zuò rén yào chéngshí, bù néng shuōhuǎng.",
        "vn": "Làm người phải thành thật, không được nói dối."
      }
    ],
    "hanzi": [
      {
        "c": "诚",
        "p": "chéng",
        "type": "左右结构 · Trái-phải (giản thể)",
        "st": 8,
        "ord": "讠 (ngôn) trái → 成 (thành) phải",
        "rad": "讠 (ngôn – lời nói)",
        "mean": "thành thật",
        "tip": "Bộ lời nói 讠 + 成 (thành tựu, biểu âm) → lời nói THÀNH THẬT, đáng tin, kết hợp 实(thực) thành 诚实 = THÀNH THẬT.",
        "cf": "城 (chéng – \"thành phố\", bộ 土\")",
        "w": "诚实 / 真诚 / 诚信"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỉ có thành thật trả lời mọi câu hỏi mới để lại được ấn tượng tốt cho nhà tuyển dụng.",
        "answer": "只有诚实地回答所有问题，才能给招聘的人留下好印象。",
        "answerPy": "Zhǐyǒu chéngshí de huídá suǒyǒu wèntí, cái néng gěi zhāopìn de rén liúxià hǎo yìnxiàng.",
        "note": "印象 là từ bài 1; 给……留下印象 là kết hợp cố định.",
        "pair": "只有……才……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể gặp khó khăn gì, cô ấy vẫn luôn thành thật với mọi người.",
        "answer": "不管遇到什么困难，她都一直对大家很诚实。",
        "answerPy": "Bùguǎn yùdào shénme kùnnan, tā dōu yìzhí duì dàjiā hěn chéngshí.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "很诚实",
        "py": "hěn chéngshí",
        "vn": "rất thành thật"
      },
      {
        "zh": "诚实的人",
        "py": "chéngshí de rén",
        "vn": "người thành thật"
      },
      {
        "zh": "对人诚实",
        "py": "duì rén chéngshí",
        "vn": "thành thật với người khác"
      },
      {
        "zh": "不诚实",
        "py": "bù chéngshí",
        "vn": "không thành thật"
      },
      {
        "zh": "回答要诚实",
        "py": "huídá yào chéngshí",
        "vn": "trả lời phải thành thật"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 很 / 不 + 诚实",
        "m": "Ai đó rất / không thành thật"
      },
      {
        "s": "诚实地 + V",
        "m": "Làm việc gì một cách thành thật"
      }
    ]
  },
  {
    "n": 24,
    "zh": "改变",
    "py": "gǎibiàn",
    "pos": "Động từ",
    "vn": "thay đổi",
    "hv": "cải biến",
    "em": "🔄",
    "lesson": 5,
    "explain": [
      "Làm cho khác đi so với trước, không còn như cũ."
    ],
    "usage": "Động từ, mang tân ngữ trực tiếp hoặc dùng nội động: 改变自己, 很难改变.",
    "collo": [
      "很难改变",
      "改变看法",
      "改变主意"
    ],
    "ex_zh": "虽然第一印象不总是对的，但如果想改变却很困难。",
    "ex_py": "Suīrán dì-yī yìnxiàng bù zǒng shì duì de, dàn rúguǒ xiǎng gǎibiàn què hěn kùnnan.",
    "ex_vn": "Tuy ấn tượng đầu tiên không phải lúc nào cũng đúng, nhưng nếu muốn thay đổi thì lại rất khó.",
    "exList": [
      {
        "zh": "虽然第一印象不总是对的，但如果想改变却很困难。",
        "py": "Suīrán dì-yī yìnxiàng bù zǒng shì duì de, dàn rúguǒ xiǎng gǎibiàn què hěn kùnnan.",
        "vn": "Tuy ấn tượng đầu tiên không phải lúc nào cũng đúng, nhưng nếu muốn thay đổi thì lại rất khó."
      },
      {
        "zh": "第一印象一般很难改变。",
        "py": "Dì-yī yìnxiàng yìbān hěn nán gǎibiàn.",
        "vn": "Ấn tượng ban đầu nhìn chung rất khó thay đổi."
      },
      {
        "zh": "他改变了自己的想法。",
        "py": "Tā gǎibiànle zìjǐ de xiǎngfǎ.",
        "vn": "Anh ấy đã thay đổi suy nghĩ của mình."
      }
    ],
    "hanzi": [
      {
        "c": "变",
        "p": "biàn",
        "type": "独体字 · Chữ đơn (giản thể)",
        "st": 8,
        "ord": "nét liền",
        "rad": "又 (hựu, biến thể)",
        "mean": "thay đổi, biến hóa",
        "tip": "Chữ giản thể mang nghĩa BIẾN HÓA, THAY ĐỔI trạng thái ban đầu.",
        "cf": "恋 (liàn – \"yêu, luyến\", có 心 dưới, không liên quan nghĩa)",
        "w": "改变 / 变化 / 变成"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Ấn tượng ban đầu vốn dĩ không nhất định đúng, nhưng muốn thay đổi lại rất khó.",
        "answer": "第一印象本来不一定是对的，但想改变却很困难。",
        "answerPy": "Dì-yī yìnxiàng běnlái bùyídìng shì duì de, dàn xiǎng gǎibiàn què hěn kùnnan.",
        "note": "本来……但……却…… — kết hợp 本来 và 却, ôn lại điểm ngữ pháp của bài và Bài 2.",
        "pair": "……，却……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể người khác nghĩ thế nào, tôi sẽ không thay đổi quyết định của mình.",
        "answer": "不管别人怎么想，我都不会改变自己的决定。",
        "answerPy": "Bùguǎn biéren zěnme xiǎng, wǒ dōu bú huì gǎibiàn zìjǐ de juédìng.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "改变看法",
        "py": "gǎibiàn kànfǎ",
        "vn": "thay đổi cách nhìn"
      },
      {
        "zh": "改变主意",
        "py": "gǎibiàn zhǔyi",
        "vn": "đổi ý"
      },
      {
        "zh": "很难改变",
        "py": "hěn nán gǎibiàn",
        "vn": "rất khó thay đổi"
      },
      {
        "zh": "改变计划",
        "py": "gǎibiàn jìhuà",
        "vn": "thay đổi kế hoạch"
      },
      {
        "zh": "改变自己",
        "py": "gǎibiàn zìjǐ",
        "vn": "thay đổi bản thân"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 改变 + N",
        "m": "Ai đó thay đổi cái gì"
      },
      {
        "s": "很难 + 改变",
        "m": "Rất khó thay đổi"
      }
    ]
  },
  {
    "n": 25,
    "zh": "感觉",
    "py": "gǎnjué",
    "pos": "Danh từ/Động từ",
    "vn": "cảm giác, cảm nghĩ; cảm thấy",
    "hv": "cảm giác",
    "em": "💭",
    "lesson": 5,
    "explain": [
      "1. (Danh từ) Ấn tượng, nhận thức chủ quan về điều gì đó.",
      "2. (Động từ) Cảm thấy, nhận thấy."
    ],
    "usage": "Danh từ: 影响……的感觉; động từ: 感觉 + tính từ/mệnh đề.",
    "collo": [
      "……的感觉",
      "感觉怎么样",
      "感觉不是很难"
    ],
    "ex_zh": "第一印象会影响你以后对这个人的感觉和判断。",
    "ex_py": "Dì-yī yìnxiàng huì yǐngxiǎng nǐ yǐhòu duì zhège rén de gǎnjué hé pànduàn.",
    "ex_vn": "Ấn tượng đầu tiên sẽ ảnh hưởng đến cảm nhận và đánh giá của bạn về người này sau này.",
    "exList": [
      {
        "zh": "第一印象会影响你以后对这个人的感觉和判断。",
        "py": "Dì-yī yìnxiàng huì yǐngxiǎng nǐ yǐhòu duì zhège rén de gǎnjué hé pànduàn.",
        "vn": "Ấn tượng đầu tiên sẽ ảnh hưởng đến cảm nhận và đánh giá của bạn về người này sau này."
      },
      {
        "zh": "这次工作虽然时间非常紧张，但感觉不是很难。",
        "py": "Zhè cì gōngzuò suīrán shíjiān fēicháng jǐnzhāng, dàn gǎnjué bú shì hěn nán.",
        "vn": "Công việc lần này tuy thời gian rất gấp, nhưng cảm thấy không khó lắm."
      },
      {
        "zh": "你感觉今天来应聘的两个人怎么样？",
        "py": "Nǐ gǎnjué jīntiān lái yìngpìn de liǎng ge rén zěnmeyàng?",
        "vn": "Bạn thấy hai người đến ứng tuyển hôm nay thế nào?"
      }
    ],
    "hanzi": [
      {
        "c": "觉",
        "p": "jué",
        "type": "半包围结构 · Bán bao vây (giản thể)",
        "st": 9,
        "ord": "⺍ trên → 见 (kiến) dưới",
        "rad": "见 (kiến – nhìn thấy)",
        "mean": "cảm thấy, nhận biết",
        "tip": "Bộ 见 (nhìn thấy, nhận biết) → NHẬN BIẾT được bằng giác quan, kết hợp 感(cảm) thành 感觉 = CẢM GIÁC, CẢM THẤY.",
        "cf": "觉 khi đọc \"jiào\" nghĩa là \"giấc ngủ\" (睡觉)",
        "w": "感觉 / 觉得 / 视觉"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Ấn tượng đầu tiên một khi đã để lại thì rất khó thay đổi, vì nó ảnh hưởng đến cảm nhận và đánh giá của bạn sau này.",
        "answer": "第一印象一留下，就很难改变，因为它会影响你以后的感觉和判断。",
        "answerPy": "Dì-yī yìnxiàng yì liúxià, jiù hěn nán gǎibiàn, yīnwèi tā huì yǐngxiǎng nǐ yǐhòu de gǎnjué hé pànduàn.",
        "note": "Ba từ cùng bài dùng chung một câu: 留, 改变, 感觉, 判断.",
        "pair": "一……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể người khác cảm thấy thế nào, tôi vẫn tin vào quyết định của mình.",
        "answer": "不管别人感觉怎么样，我还是相信自己的决定。",
        "answerPy": "Bùguǎn biéren gǎnjué zěnmeyàng, wǒ háishi xiāngxìn zìjǐ de juédìng.",
        "note": "不管……还是…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……"
      }
    ],
    "colloFull": [
      {
        "zh": "感觉怎么样",
        "py": "gǎnjué zěnmeyàng",
        "vn": "cảm thấy thế nào"
      },
      {
        "zh": "感觉不错",
        "py": "gǎnjué búcuò",
        "vn": "cảm thấy khá ổn"
      },
      {
        "zh": "感觉和判断",
        "py": "gǎnjué hé pànduàn",
        "vn": "cảm nhận và đánh giá"
      },
      {
        "zh": "有一种感觉",
        "py": "yǒu yì zhǒng gǎnjué",
        "vn": "có một cảm giác"
      },
      {
        "zh": "感觉不是很难",
        "py": "gǎnjué bú shì hěn nán",
        "vn": "cảm thấy không khó lắm"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 感觉 + Adj / mệnh đề (động từ)",
        "m": "Ai đó cảm thấy thế nào"
      },
      {
        "s": "……的 + 感觉 (danh từ)",
        "m": "Cảm giác …"
      }
    ]
  },
  {
    "n": 26,
    "zh": "判断",
    "py": "pànduàn",
    "pos": "Động từ",
    "vn": "nhận xét, đánh giá",
    "hv": "phán đoạn",
    "em": "🤔",
    "lesson": 5,
    "explain": [
      "Đưa ra kết luận/nhận định dựa trên thông tin, quan sát."
    ],
    "usage": "Động từ, mang tân ngữ trực tiếp: 判断 + Đối tượng, thường đi với 感觉和判断.",
    "collo": [
      "感觉和判断",
      "比较容易判断",
      "做判断"
    ],
    "ex_zh": "看一个人怎么说话，常可以比较容易地判断出他是一个什么样的人。",
    "ex_py": "Kàn yí ge rén zěnme shuōhuà, cháng kěyǐ bǐjiào róngyì de pànduàn chū tā shì yí ge shénmeyàng de rén.",
    "ex_vn": "Nhìn cách một người nói chuyện, thường có thể dễ dàng đánh giá được người đó là người thế nào.",
    "exList": [
      {
        "zh": "看一个人怎么说话，常可以比较容易地判断出他是一个什么样的人。",
        "py": "Kàn yí ge rén zěnme shuōhuà, cháng kěyǐ bǐjiào róngyì de pànduàn chū tā shì yí ge shénmeyàng de rén.",
        "vn": "Nhìn cách một người nói chuyện, thường có thể dễ dàng đánh giá được người đó là người thế nào."
      },
      {
        "zh": "第一印象会影响你以后对这个人的感觉和判断。",
        "py": "Dì-yī yìnxiàng huì yǐngxiǎng nǐ yǐhòu duì zhège rén de gǎnjué hé pànduàn.",
        "vn": "Ấn tượng đầu tiên sẽ ảnh hưởng đến cảm nhận và đánh giá của bạn về người này sau này."
      },
      {
        "zh": "生气时不要急着做决定，因为这个时候做的决定可能让你后悔。",
        "py": "Shēngqì shí búyào jízhe zuò juédìng, yīnwèi zhège shíhou zuò de juédìng kěnéng ràng nǐ hòuhuǐ.",
        "vn": "Lúc giận đừng vội đưa ra quyết định, vì quyết định lúc này có thể khiến bạn hối hận."
      }
    ],
    "hanzi": [
      {
        "c": "断",
        "p": "duàn",
        "type": "左右结构 · Trái-phải (giản thể)",
        "st": 11,
        "ord": "米+断 (biến thể)",
        "rad": "斤 (cân – rìu)",
        "mean": "cắt, quyết định",
        "tip": "Bộ 斤 (rìu, dùng để CẮT ĐỨT) → hành động CẮT DỨT KHOÁT, mở rộng thành QUYẾT ĐOÁN, ĐÁNH GIÁ (phán 判 + 断 = phân định rõ ràng).",
        "cf": "断 dễ nhầm với 继 (jì – \"tiếp tục\")",
        "w": "判断 / 断定 / 不断"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần nhìn cách anh ấy làm việc là tôi có thể khá dễ dàng đánh giá anh ấy là người thế nào.",
        "answer": "只要看他怎么做事，我就可以比较容易地判断出他是什么样的人。",
        "answerPy": "Zhǐyào kàn tā zěnme zuòshì, wǒ jiù kěyǐ bǐjiào róngyì de pànduàn chū tā shì shénme yàng de rén.",
        "note": "判断出 — bổ ngữ xu hướng 出 mang nghĩa \"nhận ra, tìm ra\".",
        "pair": "只要……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể đánh giá thế nào, chúng ta đều cần thêm thời gian để hiểu rõ hơn.",
        "answer": "不管判断得怎么样，我们都需要更多时间来了解。",
        "answerPy": "Bùguǎn pànduàn de zěnmeyàng, wǒmen dōu xūyào gèng duō shíjiān lái liǎojiě.",
        "note": "不管……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "做判断",
        "py": "zuò pànduàn",
        "vn": "đưa ra nhận định"
      },
      {
        "zh": "判断对错",
        "py": "pànduàn duì cuò",
        "vn": "phán đoán đúng sai"
      },
      {
        "zh": "容易判断",
        "py": "róngyì pànduàn",
        "vn": "dễ phán đoán"
      },
      {
        "zh": "判断得很准",
        "py": "pànduàn de hěn zhǔn",
        "vn": "phán đoán rất chuẩn"
      },
      {
        "zh": "感觉和判断",
        "py": "gǎnjué hé pànduàn",
        "vn": "cảm nhận và đánh giá"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 判断 + mệnh đề",
        "m": "Ai đó phán đoán rằng…"
      },
      {
        "s": "做 + 判断 (danh từ)",
        "m": "Đưa ra nhận định"
      }
    ]
  },
  {
    "n": 27,
    "zh": "顾客",
    "py": "gùkè",
    "pos": "Danh từ",
    "vn": "khách hàng",
    "hv": "cố khách",
    "em": "🛍️",
    "lesson": 5,
    "explain": [
      "Người mua hàng/sử dụng dịch vụ."
    ],
    "usage": "Danh từ; thường đi với 给顾客留下印象, 卖给顾客.",
    "collo": [
      "给顾客留下印象",
      "老顾客",
      "顾客满意"
    ],
    "ex_zh": "给第一次见面的顾客留下好的印象，你可能会卖出更多的东西。",
    "ex_py": "Gěi dì-yī cì jiànmiàn de gùkè liúxià hǎo de yìnxiàng, nǐ kěnéng huì màichū gèng duō de dōngxi.",
    "ex_vn": "Để lại ấn tượng tốt cho khách hàng lần đầu gặp mặt, bạn có thể sẽ bán được nhiều hàng hơn.",
    "exList": [
      {
        "zh": "给第一次见面的顾客留下好的印象，你可能会卖出更多的东西。",
        "py": "Gěi dì-yī cì jiànmiàn de gùkè liúxià hǎo de yìnxiàng, nǐ kěnéng huì màichū gèng duō de dōngxi.",
        "vn": "Để lại ấn tượng tốt cho khách hàng lần đầu gặp mặt, bạn có thể sẽ bán được nhiều hàng hơn."
      },
      {
        "zh": "很多顾客都很满意我们的服务。",
        "py": "Hěn duō gùkè dōu hěn mǎnyì wǒmen de fúwù.",
        "vn": "Rất nhiều khách hàng đều hài lòng với dịch vụ của chúng tôi."
      },
      {
        "zh": "今天购物满四百元的顾客可以免费获得一份小礼物。",
        "py": "Jīntiān gòuwù mǎn sìbǎi yuán de gùkè kěyǐ miǎnfèi huòdé yí fèn xiǎo lǐwù.",
        "vn": "Hôm nay khách hàng mua sắm đủ 400 tệ có thể nhận miễn phí một món quà nhỏ."
      }
    ],
    "hanzi": [
      {
        "c": "顾",
        "p": "gù",
        "type": "左右结构 · Trái-phải (giản thể)",
        "st": 10,
        "ord": "户 (hộ) trái → 页 (hiệt) phải",
        "rad": "页 (hiệt – đầu, trang)",
        "mean": "nhìn ngoái lại, chăm sóc",
        "tip": "Bộ 页 (liên quan đến đầu, nhìn) + 户(biểu âm) → NGOÁI ĐẦU NHÌN LẠI, QUAN TÂM đến, mở rộng thành KHÁCH HÀNG (người được chăm sóc, phục vụ).",
        "cf": "雇 (gù – \"thuê mướn\", cũng có 户\" nhưng bộ 隹\")",
        "w": "顾客 / 照顾 / 顾不上"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần để lại ấn tượng tốt cho khách hàng thì công việc sau này sẽ thuận lợi hơn nhiều.",
        "answer": "只要给顾客留下好印象，以后的工作就会顺利得多。",
        "answerPy": "Zhǐyào gěi gùkè liúxià hǎo yìnxiàng, yǐhòu de gōngzuò jiù huì shùnlì de duō.",
        "note": "Adj + 得多 — hơn nhiều, so sánh chênh lệch lớn.",
        "pair": "只要……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể khách hàng nào, chúng tôi đều nhiệt tình phục vụ.",
        "answer": "不管是什么顾客，我们都热情服务。",
        "answerPy": "Bùguǎn shì shénme gùkè, wǒmen dōu rèqíng fúwù.",
        "note": "不管是……都…… ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "老顾客",
        "py": "lǎo gùkè",
        "vn": "khách quen"
      },
      {
        "zh": "顾客满意",
        "py": "gùkè mǎnyì",
        "vn": "khách hàng hài lòng"
      },
      {
        "zh": "顾客的要求",
        "py": "gùkè de yāoqiú",
        "vn": "yêu cầu của khách"
      },
      {
        "zh": "为顾客服务",
        "py": "wèi gùkè fúwù",
        "vn": "phục vụ khách hàng"
      },
      {
        "zh": "给顾客留下印象",
        "py": "gěi gùkè liú xià yìnxiàng",
        "vn": "để lại ấn tượng cho khách"
      }
    ],
    "patterns": [
      {
        "s": "为 + 顾客 + 服务",
        "m": "Phục vụ khách hàng"
      },
      {
        "s": "给 + 顾客 + 留下印象",
        "m": "Để lại ấn tượng cho khách"
      }
    ]
  },
  {
    "n": 28,
    "zh": "准时",
    "py": "zhǔnshí",
    "pos": "Tính từ",
    "vn": "đúng giờ",
    "hv": "chuẩn thời",
    "em": "⏰",
    "lesson": 5,
    "explain": [
      "Đến/làm đúng thời gian đã hẹn, không sớm không muộn."
    ],
    "usage": "Tính từ, làm vị ngữ/trạng ngữ: 准时都非常重要, 准时到.",
    "collo": [
      "准时到",
      "准时都非常重要",
      "特别准时"
    ],
    "ex_zh": "所以不管是上课、上班，还是与别人约会，准时都非常重要。",
    "ex_py": "Suǒyǐ bùguǎn shì shàng kè, shàng bān, háishi yǔ biéren yuēhuì, zhǔnshí dōu fēicháng zhòngyào.",
    "ex_vn": "Vì vậy bất kể là đi học, đi làm, hay hẹn gặp người khác, đúng giờ đều rất quan trọng.",
    "exList": [
      {
        "zh": "所以不管是上课、上班，还是与别人约会，准时都非常重要。",
        "py": "Suǒyǐ bùguǎn shì shàng kè, shàng bān, háishi yǔ biéren yuēhuì, zhǔnshí dōu fēicháng zhòngyào.",
        "vn": "Vì vậy bất kể là đi học, đi làm, hay hẹn gặp người khác, đúng giờ đều rất quan trọng."
      },
      {
        "zh": "王老师真是一个特别准时的人。",
        "py": "Wáng lǎoshī zhēn shì yí ge tèbié zhǔnshí de rén.",
        "vn": "Thầy Vương thật là một người rất đúng giờ."
      },
      {
        "zh": "飞机不仅准时起飞，而且还早到了十分钟。",
        "py": "Fēijī bùjǐn zhǔnshí qǐfēi, érqiě hái zǎo dàole shí fēnzhōng.",
        "vn": "Máy bay không những cất cánh đúng giờ, mà còn đến sớm 10 phút."
      }
    ],
    "hanzi": [
      {
        "c": "准",
        "p": "zhǔn",
        "type": "左右结构 · Trái-phải (giản thể)",
        "st": 10,
        "ord": "冫 (băng) trái → 隹 (chuy) phải",
        "rad": "冫 (băng – nước đá)",
        "mean": "chuẩn xác, đúng",
        "tip": "Bộ 冫(bằng phẳng như mặt băng) + 隹(chim, biểu âm) → CHUẨN XÁC, ĐÚNG MỰC, kết hợp 时(giờ) thành 准时 = ĐÚNG GIỜ.",
        "cf": "准 dễ nhầm với 淮 (huái – \"sông Hoài\")",
        "w": "准时 / 准备 / 标准"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bất kể là họp hay hẹn gặp khách hàng, đúng giờ đều rất quan trọng.",
        "answer": "不管是开会还是与顾客约会，准时都很重要。",
        "answerPy": "Bùguǎn shì kāihuì háishi yǔ gùkè yuēhuì, zhǔnshí dōu hěn zhòngyào.",
        "note": "不管是……还是……都…… ôn lại điểm ngữ pháp của bài, kết hợp từ vựng 顾客/约会.",
        "pair": "不管……都……"
      },
      {
        "promptLang": "vi",
        "prompt": "Cô ấy trước hết chuẩn bị xong hồ sơ, tiếp theo là đến phỏng vấn đúng giờ.",
        "answer": "她首先准备好材料，其次准时去面试。",
        "answerPy": "Tā shǒuxiān zhǔnbèi hǎo cáiliào, qícì zhǔnshí qù miànshì.",
        "note": "首先……其次…… — nêu thứ tự các việc, không phải thứ tự thời gian.",
        "pair": "首先……其次……"
      }
    ],
    "colloFull": [
      {
        "zh": "准时到",
        "py": "zhǔnshí dào",
        "vn": "đến đúng giờ"
      },
      {
        "zh": "准时上班",
        "py": "zhǔnshí shàngbān",
        "vn": "đi làm đúng giờ"
      },
      {
        "zh": "特别准时",
        "py": "tèbié zhǔnshí",
        "vn": "cực kỳ đúng giờ"
      },
      {
        "zh": "很准时",
        "py": "hěn zhǔnshí",
        "vn": "rất đúng giờ"
      },
      {
        "zh": "准时出发",
        "py": "zhǔnshí chūfā",
        "vn": "xuất phát đúng giờ"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 准时 + V",
        "m": "Ai đó làm gì đúng giờ"
      },
      {
        "s": "Sub + 很 / 特别 + 准时",
        "m": "Ai đó rất đúng giờ"
      }
    ]
  },
  {
    "n": 29,
    "zh": "不管",
    "py": "bùguǎn",
    "pos": "Liên từ",
    "vn": "bất kể, bất luận",
    "hv": "bất quản",
    "em": "🔀",
    "lesson": 5,
    "explain": [
      "Liên từ diễn tả kết luận/kết quả không thay đổi trong mọi tình huống giả định, thường đi cùng đại từ nghi vấn (什么/怎么/谁/哪儿/多) hoặc 还是/chính phản, vế sau thường có 都."
    ],
    "usage": "不管 + đại từ nghi vấn/还是,……都…… : 不管做什么事都….",
    "collo": [
      "不管做什么",
      "不管是……还是……",
      "不管……都"
    ],
    "ex_zh": "所以不管是上课、上班，还是与别人约会，准时都非常重要。",
    "ex_py": "Suǒyǐ bùguǎn shì shàng kè, shàng bān, háishi yǔ biéren yuēhuì, zhǔnshí dōu fēicháng zhòngyào.",
    "ex_vn": "Vì vậy bất kể là đi học, đi làm, hay hẹn gặp người khác, đúng giờ đều rất quan trọng.",
    "exList": [
      {
        "zh": "所以不管是上课、上班，还是与别人约会，准时都非常重要。",
        "py": "Suǒyǐ bùguǎn shì shàng kè, shàng bān, háishi yǔ biéren yuēhuì, zhǔnshí dōu fēicháng zhòngyào.",
        "vn": "Vì vậy bất kể là đi học, đi làm, hay hẹn gặp người khác, đúng giờ đều rất quan trọng."
      },
      {
        "zh": "不管做什么事情，首先应该明白你为什么要做，其次要知道怎么做。",
        "py": "Bùguǎn zuò shénme shìqing, shǒuxiān yīnggāi míngbai nǐ wèi shénme yào zuò, qícì yào zhīdào zěnme zuò.",
        "vn": "Bất kể làm việc gì, trước hết nên hiểu rõ vì sao mình làm, tiếp theo phải biết cách làm thế nào."
      },
      {
        "zh": "不管忙不忙，他每天都要锻炼一个小时身体。",
        "py": "Bùguǎn máng bu máng, tā měitiān dōu yào duànliàn yí ge xiǎoshí shēntǐ.",
        "vn": "Bất kể bận hay không bận, ngày nào anh ấy cũng phải rèn luyện thân thể một tiếng đồng hồ."
      }
    ],
    "hanzi": [
      {
        "c": "管",
        "p": "guǎn",
        "type": "上下结构 · Trên-dưới",
        "st": 14,
        "ord": "⺮ (trúc) trên → 官 (quan) dưới",
        "rad": "⺮ (trúc – tre)",
        "mean": "quản lý, để ý",
        "tip": "Bộ tre ⺮ (ống sáo, dụng cụ điều khiển âm thanh) + 官(quan chức, quản lý) → QUẢN LÝ, ĐỂ Ý ĐẾN; kết hợp 不(không) thành 不管 = KHÔNG CẦN ĐỂ Ý ĐẾN (điều kiện nào), tức BẤT KỂ.",
        "cf": "管 dễ nhầm với 馆 (guǎn – \"quán, quán trọ\", bộ 饣\")",
        "w": "不管 / 管理 / 尽管"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bất kể ai phỏng vấn tôi, tôi đều sẽ trả lời một cách thành thật.",
        "answer": "不管是谁面试我，我都会诚实地回答。",
        "answerPy": "Bùguǎn shì shéi miànshì wǒ, wǒ dōu huì chéngshí de huídá.",
        "note": "不管是谁……都…… — bất kể ai … đều ….",
        "pair": "不管……都……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bất kể thời gian sắp xếp căng thẳng thế nào, chúng tôi đều sẽ hoàn thành đúng hạn.",
        "answer": "不管时间安排得多紧张，我们都会按时完成。",
        "answerPy": "Bùguǎn shíjiān ānpái de duō jǐnzhāng, wǒmen dōu huì ànshí wánchéng.",
        "note": "不管……都…… kết hợp từ vựng 安排/紧张 của bài.",
        "pair": "不管……都……"
      }
    ],
    "colloFull": [
      {
        "zh": "不管做什么",
        "py": "bùguǎn zuò shénme",
        "vn": "bất kể làm gì"
      },
      {
        "zh": "不管怎么样",
        "py": "bùguǎn zěnmeyàng",
        "vn": "dù thế nào"
      },
      {
        "zh": "不管多忙",
        "py": "bùguǎn duō máng",
        "vn": "dù bận đến mấy"
      },
      {
        "zh": "不管……都……",
        "py": "bùguǎn dōu",
        "vn": "bất kể… đều…"
      },
      {
        "zh": "不管是……还是……",
        "py": "bùguǎn shì háishi",
        "vn": "bất kể là… hay là…"
      }
    ],
    "patterns": [
      {
        "s": "不管 + từ nghi vấn / A 还是 B，都 / 也 + V",
        "m": "Bất kể … đều …"
      },
      {
        "s": "✗ 不管很忙，都…… → ✓ 不管多忙，都……",
        "m": "Vế trước 不管 phải mang ý \"không xác định\""
      }
    ]
  },
  {
    "n": 30,
    "zh": "与",
    "py": "yǔ",
    "pos": "Giới từ/Liên từ",
    "vn": "với, và",
    "hv": "dữ",
    "em": "🔗",
    "lesson": 5,
    "explain": [
      "Dùng trong văn viết, tương đương 和/跟, chỉ đối tượng cùng tham gia hoặc liệt kê song song."
    ],
    "usage": "Giới từ: 与 + Người (与别人约会); liên từ: A 与 B (顾客与我们).",
    "collo": [
      "与别人约会",
      "与……有关",
      "与此同时"
    ],
    "ex_zh": "不管是上课、上班，还是与别人约会，准时都非常重要。",
    "ex_py": "Bùguǎn shì shàng kè, shàng bān, háishi yǔ biéren yuēhuì, zhǔnshí dōu fēicháng zhòngyào.",
    "ex_vn": "Bất kể là đi học, đi làm, hay hẹn gặp người khác, đúng giờ đều rất quan trọng.",
    "exList": [
      {
        "zh": "不管是上课、上班，还是与别人约会，准时都非常重要。",
        "py": "Bùguǎn shì shàng kè, shàng bān, háishi yǔ biéren yuēhuì, zhǔnshí dōu fēicháng zhòngyào.",
        "vn": "Bất kể là đi học, đi làm, hay hẹn gặp người khác, đúng giờ đều rất quan trọng."
      },
      {
        "zh": "这件事与你没有关系。",
        "py": "Zhè jiàn shì yǔ nǐ méiyǒu guānxi.",
        "vn": "Việc này không liên quan đến bạn."
      },
      {
        "zh": "公司与员工要互相信任。",
        "py": "Gōngsī yǔ yuángōng yào hùxiāng xìnrèn.",
        "vn": "Công ty và nhân viên phải tin tưởng lẫn nhau."
      }
    ],
    "hanzi": [
      {
        "c": "与",
        "p": "yǔ",
        "type": "独体字 · Chữ đơn (giản thể)",
        "st": 3,
        "ord": "nét liền",
        "rad": "一 (nhất)",
        "mean": "với, và",
        "tip": "Chữ giản thể mượn hình tượng hai tay TRAO cho nhau vật gì đó → chỉ sự CÙNG NHAU, mở rộng thành liên từ/giới từ VÀ, VỚI (dùng trong văn viết).",
        "cf": "与 dễ nhầm với 写 (xiě – \"viết\")",
        "w": "与 / 参与 / 与其"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bất kể là với đồng nghiệp hay với khách hàng, thành thật đều rất quan trọng.",
        "answer": "不管是与同事还是与顾客，诚实都很重要。",
        "answerPy": "Bùguǎn shì yǔ tóngshì háishi yǔ gùkè, chéngshí dōu hěn zhòngyào.",
        "note": "不管是……还是……都…… kết hợp 与, ôn lại điểm ngữ pháp của bài.",
        "pair": "不管……都……"
      },
      {
        "promptLang": "vi",
        "prompt": "Việc này không những liên quan đến năng lực của bạn, mà còn liên quan rất lớn đến ấn tượng đầu tiên.",
        "answer": "这件事不但与你的能力有关，而且与你的第一印象也有很大关系。",
        "answerPy": "Zhè jiàn shì búdàn yǔ nǐ de nénglì yǒuguān, érqiě yǔ nǐ de dì-yī yìnxiàng yě yǒu hěn dà guānxi.",
        "note": "与 = 和 / 跟 nhưng thiên về văn viết.",
        "pair": "不但……而且……"
      }
    ],
    "colloFull": [
      {
        "zh": "与别人约会",
        "py": "yǔ biérén yuēhuì",
        "vn": "hẹn gặp người khác"
      },
      {
        "zh": "与工作有关",
        "py": "yǔ gōngzuò yǒu guān",
        "vn": "liên quan đến công việc"
      },
      {
        "zh": "与朋友",
        "py": "yǔ péngyou",
        "vn": "với bạn bè"
      },
      {
        "zh": "与此同时",
        "py": "yǔ cǐ tóngshí",
        "vn": "đồng thời với việc đó"
      },
      {
        "zh": "与……有关",
        "py": "yǔ yǒu guān",
        "vn": "có liên quan đến…"
      }
    ],
    "patterns": [
      {
        "s": "A 与 B",
        "m": "A và B (văn viết, trang trọng hơn 和 / 跟)"
      },
      {
        "s": "与 + N + 有关",
        "m": "Có liên quan đến cái gì"
      }
    ]
  },
  {
    "n": 31,
    "zh": "约会",
    "py": "yuēhuì",
    "pos": "Động từ/Danh từ",
    "vn": "hẹn gặp, hẹn hò",
    "hv": "ước hội",
    "em": "💑",
    "lesson": 5,
    "explain": [
      "1. (Động từ) Hẹn gặp ai đó vào thời gian/địa điểm cụ thể.",
      "2. (Danh từ) Cuộc hẹn."
    ],
    "usage": "Động từ: 与……约会; danh từ: 有约会, 又有约会.",
    "collo": [
      "与别人约会",
      "有约会",
      "又有约会"
    ],
    "ex_zh": "不管是上课、上班，还是与别人约会，准时都非常重要。",
    "ex_py": "Bùguǎn shì shàng kè, shàng bān, háishi yǔ biéren yuēhuì, zhǔnshí dōu fēicháng zhòngyào.",
    "ex_vn": "Bất kể là đi học, đi làm, hay hẹn gặp người khác, đúng giờ đều rất quan trọng.",
    "exList": [
      {
        "zh": "不管是上课、上班，还是与别人约会，准时都非常重要。",
        "py": "Bùguǎn shì shàng kè, shàng bān, háishi yǔ biéren yuēhuì, zhǔnshí dōu fēicháng zhòngyào.",
        "vn": "Bất kể là đi học, đi làm, hay hẹn gặp người khác, đúng giờ đều rất quan trọng."
      },
      {
        "zh": "穿得这么正式，是不是又有约会？",
        "py": "Chuān de zhème zhèngshì, shì bu shì yòu yǒu yuēhuì?",
        "vn": "Ăn mặc trang trọng vậy, có phải lại có hẹn không?"
      },
      {
        "zh": "我们约会的时间改到明天下午三点吧。",
        "py": "Wǒmen yuēhuì de shíjiān gǎidào míngtiān xiàwǔ sān diǎn ba.",
        "vn": "Thời gian hẹn của chúng ta đổi sang 3 giờ chiều mai đi."
      }
    ],
    "hanzi": [
      {
        "c": "约",
        "p": "yuē",
        "type": "左右结构 · Trái-phải (giản thể)",
        "st": 6,
        "ord": "纟 (mịch) trái → 勺 (chước) phải",
        "rad": "纟 (mịch – sợi tơ)",
        "mean": "hẹn, ước",
        "tip": "Bộ 纟(dây, ràng buộc) + 勺(biểu âm) → RÀNG BUỘC bằng lời hứa, mở rộng thành HẸN ƯỚC; kết hợp 会(gặp) thành 约会 = HẸN GẶP.",
        "cf": "约 dễ nhầm với 钓 (diào – \"câu cá\", bộ 钅\")",
        "w": "约会 / 大约 / 预约"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bất kể là hẹn gặp bạn bè hay khách hàng, đúng giờ đều rất quan trọng.",
        "answer": "不管是与朋友约会还是与顾客约会，准时都很重要。",
        "answerPy": "Bùguǎn shì yǔ péngyou yuēhuì háishi yǔ gùkè yuēhuì, zhǔnshí dōu hěn zhòngyào.",
        "note": "不管是……还是……都…… ôn lại điểm ngữ pháp của bài, kết hợp 顾客/准时.",
        "pair": "不管……都……"
      },
      {
        "promptLang": "vi",
        "prompt": "Mặc dù tối nay tôi còn có một cuộc hẹn, nhưng tôi vẫn sẽ đến buổi họp lớp đúng giờ.",
        "answer": "尽管今天晚上我还有一个约会，但我还是会准时去参加同学聚会。",
        "answerPy": "Jǐnguǎn jīntiān wǎnshang wǒ hái yǒu yí gè yuēhuì, dàn wǒ háishi huì zhǔnshí qù cānjiā tóngxué jùhuì.",
        "note": "同学聚会 là từ bài 2 — ôn lại trong ngữ cảnh mới.",
        "pair": "尽管……但……"
      }
    ],
    "colloFull": [
      {
        "zh": "有约会",
        "py": "yǒu yuēhuì",
        "vn": "có hẹn"
      },
      {
        "zh": "与别人约会",
        "py": "yǔ biérén yuēhuì",
        "vn": "hẹn gặp người khác"
      },
      {
        "zh": "约会时间",
        "py": "yuēhuì shíjiān",
        "vn": "thời gian hẹn"
      },
      {
        "zh": "去约会",
        "py": "qù yuēhuì",
        "vn": "đi hẹn hò"
      },
      {
        "zh": "又有约会",
        "py": "yòu yǒu yuēhuì",
        "vn": "lại có hẹn"
      }
    ],
    "patterns": [
      {
        "s": "跟 / 与 + ai + 约会",
        "m": "Hẹn gặp, hẹn hò với ai"
      },
      {
        "s": "有 + 约会 (danh từ)",
        "m": "Có hẹn"
      }
    ]
  },
  {
    "n": 32,
    "zh": "小雨",
    "py": "Xiǎoyǔ",
    "pos": "Danh từ riêng",
    "vn": "Tiểu Vũ (tên người)",
    "hv": "Tiểu Vũ",
    "em": "👩",
    "lesson": 1,
    "explain": [
      "Tên riêng của nhân vật nữ trong hội thoại 1."
    ],
    "usage": "Danh từ riêng chỉ tên người.",
    "collo": [
      "小雨说",
      "小雨的面试"
    ],
    "ex_zh": "小夏和小雨聊小雨面试的情况。",
    "ex_py": "Xiǎo Xià hé Xiǎoyǔ liáo Xiǎoyǔ miànshì de qíngkuàng.",
    "ex_vn": "Tiểu Hạ và Tiểu Vũ nói chuyện về tình hình phỏng vấn của Tiểu Vũ.",
    "exList": [
      {
        "zh": "小夏和小雨聊小雨面试的情况。",
        "py": "Xiǎo Xià hé Xiǎoyǔ liáo Xiǎoyǔ miànshì de qíngkuàng.",
        "vn": "Tiểu Hạ và Tiểu Vũ nói chuyện về tình hình phỏng vấn của Tiểu Vũ."
      }
    ]
  },
  {
    "n": 33,
    "zh": "马",
    "py": "Mǎ",
    "pos": "Danh từ riêng",
    "vn": "Mã (họ)",
    "hv": "Mã",
    "em": "🧑‍💼",
    "lesson": 1,
    "explain": [
      "Họ của nhân vật 马经理 trong hội thoại 2."
    ],
    "usage": "Danh từ riêng chỉ họ người, thường ghép với 经理 thành 马经理.",
    "collo": [
      "马经理",
      "马经理说"
    ],
    "ex_zh": "马经理和小林聊招聘的事情。",
    "ex_py": "Mǎ jīnglǐ hé Xiǎo Lín liáo zhāopìn de shìqing.",
    "ex_vn": "Giám đốc Mã và Tiểu Lâm nói chuyện về việc tuyển dụng.",
    "exList": [
      {
        "zh": "马经理和小林聊招聘的事情。",
        "py": "Mǎ jīnglǐ hé Xiǎo Lín liáo zhāopìn de shìqing.",
        "vn": "Giám đốc Mã và Tiểu Lâm nói chuyện về việc tuyển dụng."
      }
    ]
  }
];

var wuData = [
  {img:'👍',label:'挺',py:'tǐng',letter:'A'},
  {img:'😰',label:'紧张',py:'jǐnzhāng',letter:'B'},
  {img:'📋',label:'招聘',py:'zhāopìn',letter:'C'},
  {img:'✅',label:'符合',py:'fúhé',letter:'D'},
  {img:'⚖️',label:'律师',py:'lùshī',letter:'E'},
  {img:'🔀',label:'不管',py:'bùguǎn',letter:'F'},
];

var dialogData = [
  {scene:'课文1 · 面试之后 (小夏 & 小雨)',
   preQuiz:[{q:'小雨面试的感觉怎么样？',opts:['很难，答不上来','挺容易的，就是有点儿紧张','完全没准备好'],ans:1},{q:'朋友让小雨面试时要怎么样？',opts:['对自己有信心','多穿几件衣服','早点儿回家'],ans:0},{q:'学校体育馆有什么活动？',opts:['篮球比赛','招聘会','音乐会'],ans:1}],
   lines:[
     {sp:0,zh:'小雨，你今天面试得怎么样？',py:'Xiǎoyǔ, nǐ jīntiān miànshì de zěnmeyàng?',vn:'Tiểu Vũ, hôm nay bạn phỏng vấn thế nào?'},
     {sp:1,zh:'还可以，他们问的问题都挺容易的，就是我有点儿紧张。',py:'Hái kěyǐ, tāmen wèn de wèntí dōu tǐng róngyì de, jiùshì wǒ yǒudiǎnr jǐnzhāng.',vn:'Cũng được, những câu hỏi họ hỏi đều khá dễ, chỉ là tôi hơi hồi hộp.'},
     {sp:0,zh:'别紧张，要对自己有信心，相信自己有能力做好。',py:'Bié jǐnzhāng, yào duì zìjǐ yǒu xìnxīn, xiāngxìn zìjǐ yǒu nénglì zuòhǎo.',vn:'Đừng hồi hộp, phải tự tin vào bản thân, tin rằng mình có năng lực làm tốt.'},
     {sp:1,zh:'对了，学校体育馆还有一个招聘会，你去吗？',py:'Duìle, xuéxiào tǐyùguǎn hái yǒu yí ge zhāopìnhuì, nǐ qù ma?',vn:'À đúng rồi, ở nhà thi đấu trường còn có một hội chợ tuyển dụng, bạn đi không?'},
     {sp:0,zh:'这次招聘会提供的工作机会很多，我们一起去看看吧。',py:'Zhè cì zhāopìnhuì tígōng de gōngzuò jīhuì hěn duō, wǒmen yìqǐ qù kànkan ba.',vn:'Hội chợ tuyển dụng lần này cung cấp rất nhiều cơ hội việc làm, chúng ta cùng đi xem thử đi.'},
   ]},
  {scene:'课文2 · 招聘安排 (马经理 & 小林)',
   preQuiz:[{q:'这次招聘本来是谁负责的？',opts:['马经理','小李','小林'],ans:1},{q:'小李为什么不能负责这次招聘？',opts:['他出差了','他突然生病住院了','他换工作了'],ans:1},{q:'经理让应聘的人什么时候来办公室？',opts:['下周一上午九点','今天下午三点','下个月'],ans:0}],
   lines:[
     {sp:0,zh:'这次招聘不是小李负责吗？',py:'Zhè cì zhāopìn bú shì Xiǎo Lǐ fùzé ma?',vn:'Đợt tuyển dụng này chẳng phải Tiểu Lý phụ trách sao?'},
     {sp:1,zh:'本来是小李负责的，但是他突然生病住院了，这件事就让我负责。',py:'Běnlái shì Xiǎo Lǐ fùzé de, dànshì tā tūrán shēng bìng zhù yuàn le, zhè jiàn shì jiù ràng wǒ fùzé.',vn:'Ban đầu là Tiểu Lý phụ trách, nhưng anh ấy đột nhiên bị bệnh phải nhập viện, việc này liền giao cho tôi phụ trách.'},
     {sp:1,zh:'这是他们的材料，您看看，这两个人的能力都比较符合我们的要求。',py:'Zhè shì tāmen de cáiliào, nín kànkan, zhè liǎng ge rén de nénglì dōu bǐjiào fúhé wǒmen de yāoqiú.',vn:'Đây là tài liệu của họ, mời anh xem thử, năng lực của hai người này đều khá phù hợp với yêu cầu của chúng ta.'},
     {sp:0,zh:'好，那你通知他们下周一上午九点来我办公室吧。',py:'Hǎo, nà nǐ tōngzhī tāmen xià zhōuyī shàngwǔ jiǔ diǎn lái wǒ bàngōngshì ba.',vn:'Được, vậy bạn báo cho họ sáng thứ Hai tuần sau 9 giờ đến văn phòng tôi nhé.'},
     {sp:1,zh:'好的，他们说下个星期会发邮件通知。',py:'Hǎode, tāmen shuō xià ge xīngqī huì fā yóujiàn tōngzhī.',vn:'Vâng, họ nói tuần sau sẽ gửi email thông báo.'},
   ]},
  {scene:'课文3 · 好久不见 (老同学重逢)',
   preQuiz:[{q:'B现在的工作是什么？',opts:['经理','律师','老师'],ans:1},{q:'B在哪儿工作？',opts:['北京','上海','广州'],ans:1},{q:'A为什么不能马上和B聚一聚？',opts:['A最近工作安排得很紧张','A要去旅游','A生病了'],ans:0}],
   lines:[
     {sp:0,zh:'好久不见，你现在做什么工作？',py:'Hǎojiǔ bú jiàn, nǐ xiànzài zuò shénme gōngzuò?',vn:'Lâu rồi không gặp, bạn bây giờ làm công việc gì?'},
     {sp:1,zh:'我一毕业就去上海当律师了，我学的就是法律专业。',py:'Wǒ yí bì yè jiù qù Shànghǎi dāng lùshī le, wǒ xué de jiùshì fǎlǜ zhuānyè.',vn:'Tôi vừa tốt nghiệp là đi Thượng Hải làm luật sư ngay, chuyên ngành tôi học chính là luật.'},
     {sp:0,zh:'挺好的，收入怎么样？',py:'Tǐng hǎo de, shōurù zěnmeyàng?',vn:'Khá tốt đấy, thu nhập thế nào?'},
     {sp:1,zh:'另外，收入也不错，同事们都很喜欢我。咱们找时间聚一聚吧。',py:'Lìngwài, shōurù yě búcuò, tóngshìmen dōu hěn xǐhuan wǒ. Zánmen zhǎo shíjiān jù yi jù ba.',vn:'Ngoài ra, thu nhập cũng không tệ, đồng nghiệp đều rất quý tôi. Chúng ta tìm thời gian tụ họp đi.'},
     {sp:0,zh:'好，不过我最近工作安排得很紧张，等我有空通知你。',py:'Hǎo, búguò wǒ zuìjìn gōngzuò ānpái de hěn jǐnzhāng, děng wǒ yǒu kòng tōngzhī nǐ.',vn:'Được, nhưng gần đây công việc tôi sắp xếp rất căng thẳng, đợi tôi rảnh sẽ báo cho bạn.'},
   ]},
  {scene:'课文4 · 面试小建议',
   preQuiz:[{q:'面试时最重要的是什么？',opts:['穿正式的衣服','回答问题要诚实','不要紧张'],ans:1},{q:'面试时首先要注意什么？',opts:['穿正式的衣服','带很多材料','早到一个小时'],ans:0},{q:'穿正式的衣服有什么好处？',opts:['能给面试者留下好印象','能多拿工资','能快点儿回家'],ans:0}],
   lines:[
     {sp:0,zh:'首先，要穿正式的衣服，这会给面试者留下一个好的印象。',py:'Shǒuxiān, yào chuān zhèngshì de yīfu, zhè huì gěi miànshìzhě liúxià yí ge hǎo de yìnxiàng.',vn:'Trước hết, phải mặc trang phục lịch sự, điều này sẽ để lại ấn tượng tốt cho người phỏng vấn.'},
     {sp:0,zh:'其次，应聘时不要紧张，要对自己有信心。',py:'Qícì, yìngpìn shí búyào jǐnzhāng, yào duì zìjǐ yǒu xìnxīn.',vn:'Tiếp theo, khi ứng tuyển đừng hồi hộp, phải tự tin vào bản thân.'},
     {sp:0,zh:'最重要的是回答问题要诚实，不能说谎。',py:'Zuì zhòngyào de shì huídá wèntí yào chéngshí, bù néng shuōhuǎng.',vn:'Quan trọng nhất là trả lời câu hỏi phải thành thật, không được nói dối.'},
   ]},
  {scene:'课文5 · 第一印象',
   preQuiz:[{q:'为什么说准时很重要？',opts:['因为第一印象很难改变','因为公司要求','因为顾客喜欢'],ans:0},{q:'第一印象会影响什么？',opts:['以后对这个人的感觉和判断','天气','收入'],ans:0},{q:'给顾客留下好印象，可能会有什么结果？',opts:['卖出更多的东西','顾客不再来','东西变贵'],ans:0}],
   lines:[
     {sp:0,zh:'第一印象很重要，它会影响你以后对这个人的感觉和判断。',py:'Dì-yī yìnxiàng hěn zhòngyào, tā huì yǐngxiǎng nǐ yǐhòu duì zhège rén de gǎnjué hé pànduàn.',vn:'Ấn tượng đầu tiên rất quan trọng, nó sẽ ảnh hưởng đến cảm nhận và đánh giá của bạn về người này sau này.'},
     {sp:0,zh:'虽然第一印象不总是对的，但如果想改变却很困难。',py:'Suīrán dì-yī yìnxiàng bù zǒng shì duì de, dàn rúguǒ xiǎng gǎibiàn què hěn kùnnan.',vn:'Tuy ấn tượng đầu tiên không phải lúc nào cũng đúng, nhưng nếu muốn thay đổi thì lại rất khó.'},
     {sp:0,zh:'给顾客留下好的印象，你可能会卖出更多的东西。',py:'Gěi gùkè liúxià hǎo de yìnxiàng, nǐ kěnéng huì màichū gèng duō de dōngxi.',vn:'Để lại ấn tượng tốt cho khách hàng, bạn có thể sẽ bán được nhiều hàng hơn.'},
     {sp:0,zh:'所以不管是上课、上班，还是与别人约会，准时都非常重要。',py:'Suǒyǐ bùguǎn shì shàng kè, shàng bān, háishi yǔ biéren yuēhuì, zhǔnshí dōu fēicháng zhòngyào.',vn:'Vì vậy bất kể là đi học, đi làm, hay hẹn gặp người khác, đúng giờ đều rất quan trọng.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 1 · GHÉP TỪ (Collocation)
// ══════════════════════════════════════════
var matchData = [
  {left:'第一次用汉语给大家介绍自己，',right:'他紧张得说不好话'},
  {left:'这家饭店的服务员对',right:'顾客很热情'},
  {left:'星期六晚上要和女朋友',right:'约会'},
  {left:'你大学学的是什么',right:'专业'},
  {left:'公司给新同事',right:'提供住的地方'},
  {left:'他的汉语水平',right:'符合公司的要求'},
  {left:'一个人的习惯很难',right:'改变'},
  {left:'去大公司应聘，最好穿得',right:'正式一点儿'},
];

// ══════════════════════════════════════════
// PHẦN 3a · ĐIỀN TỪ
// ══════════════════════════════════════════
var fillData = [
  {pre:'这家饭店的菜',blank:'挺',post:'好吃的，就是有点儿贵。',hint:'(khá)',ans:'挺',exp:'挺 + tính từ + 的 = khá…, cách nói khẩu ngữ, mức độ nhẹ hơn 非常; nhớ có 的 ở cuối.'},
  {pre:'A：你的新同事怎么样？ B：',blank:'挺',post:'热情的，我去的第一天，他就带我认识了大家。',hint:'(khá, rất)',ans:'挺',exp:'Trả lời nhận xét trong khẩu ngữ: 挺 + tính từ + 的 (挺热情的); không nói 挺热情 rồi bỏ 的 ở câu trả lời ngắn.'},
  {pre:'我',blank:'本来',post:'打算周末去爬山，但是下雨了，只能在家看书。',hint:'(vốn định, ban đầu)',ans:'本来',exp:'本来 = kế hoạch/tình hình ban đầu, sau đó đã thay đổi; vế sau thường có 但是 / 后来.'},
  {pre:'A：你不是说这个周末要去北京吗？ B：我',blank:'本来',post:'要去的，但是公司突然让我加班。',hint:'(vốn dĩ)',ans:'本来',exp:'本来 đứng sau chủ ngữ (我本来要去的), rồi vế sau giải thích vì sao kế hoạch thay đổi.'},
  {pre:'这个周末我要去银行，',blank:'另外',post:'还要去超市买点儿东西。',hint:'(ngoài ra)',ans:'另外',exp:'另外 = ngoài ra, bổ sung thêm một việc; đứng đầu vế sau, thường đi với 还 / 也.'},
  {pre:'A：你为什么想来这家公司工作？ B：首先是离我家近，',blank:'其次',post:'是工作环境很好。',hint:'(thứ hai là)',ans:'其次',exp:'首先……其次…… = trước hết… thứ hai là…, dùng khi liệt kê lý do theo thứ tự quan trọng.'},
  {pre:'',blank:'不管',post:'天气怎么样，我爷爷每天早上都去公园锻炼身体。',hint:'(bất kể)',ans:'不管',exp:'不管 + từ để hỏi (怎么样/谁/哪儿) hoặc A không A, vế sau phải có 都 / 也; khác 尽管 (bài 2) nói một sự thật cụ thể.'},
  {pre:'A：明天下雨的话，咱们还去吗？ B：',blank:'不管',post:'下不下雨，我都去。',hint:'(bất kể)',ans:'不管',exp:'不管 + 下不下雨 (dạng A不A) + 都; người học hay viết nhầm 不管下雨，我都去 (thiếu dạng lựa chọn).'},
  {pre:'老师通知我们明天的考试八点开始，大家一定要',blank:'准时',post:'到。',hint:'(đúng giờ)',ans:'准时',exp:'准时 = đúng giờ đã hẹn; 及时 (bài 2) = kịp lúc cần, không gắn với giờ cụ thể.'},
  {pre:'A：这个周末你有什么',blank:'安排',post:'吗？ B：还没想好，可能在家休息。',hint:'(kế hoạch, sắp xếp)',ans:'安排',exp:'安排 ở đây là danh từ (kế hoạch đã sắp xếp); làm động từ thì nói 安排时间 / 安排工作.'},
  {pre:'A：明天的会几点开？ B：还不知道，经理说下午会',blank:'通知',post:'大家。',hint:'(thông báo)',ans:'通知',exp:'通知 + người = báo cho ai biết một việc chính thức (họp, thi, phỏng vấn); chuyện thường ngày thì dùng 告诉.'},
  {pre:'我们给你',blank:'留',post:'了一些菜，快吃吧。',hint:'(để dành lại)',ans:'留',exp:'留 + (cho ai) + đồ vật = để dành lại; còn cụm 留下印象 = để lại ấn tượng.'},
  {pre:'他是一个很',blank:'诚实',post:'的孩子，做错了事总是马上告诉老师。',hint:'(thật thà)',ans:'诚实',exp:'诚实 (tính từ) = thật thà, không nói dối; làm định ngữ: 诚实的孩子.'},
  {pre:'我们一家四口人，这个房间住不下，能换',blank:'另',post:'一个大一点儿的吗？',hint:'(khác — đứng trước số từ + lượng từ)',ans:'另',exp:'另 + (一) + lượng từ + danh từ = cái khác (另一个); 另外 đứng đầu câu/vế câu = ngoài ra.'},
];

// ══════════════════════════════════════════
// PHẦN 3b · SẮP XẾP
// ══════════════════════════════════════════
var sortData = [
  {words:['这个','工作','收入','挺','高','的','，','但是','每天','都','要','加班','。'],ans:'这个工作收入挺高的，但是每天都要加班。',audio:'这个工作收入挺高的，但是每天都要加班。'},
  {words:['他','本来','是','一个','老师','，','后来','当','了','律师','。'],ans:'他本来是一个老师，后来当了律师。',audio:'他本来是一个老师，后来当了律师。'},
  {words:['她','做','的','菜','很','好吃','，','另外','还','会','做','蛋糕','。'],ans:'她做的菜很好吃，另外还会做蛋糕。',audio:'她做的菜很好吃，另外还会做蛋糕。'},
  {words:['不管','是','大人','还是','孩子','，','都','喜欢','这个','电影','。'],ans:'不管是大人还是孩子，都喜欢这个电影。',audio:'不管是大人还是孩子，都喜欢这个电影。'},
  {words:['公司','让','我','负责','招聘','新','同事','。'],ans:'公司让我负责招聘新同事。',audio:'公司让我负责招聘新同事。'},
  {words:['去','应聘','以前','，','要','先','准备','好','自己','的','材料','。'],ans:'去应聘以前，要先准备好自己的材料。',audio:'去应聘以前，要先准备好自己的材料。'},
  {words:['他','对','自己','的','能力','很','有','信心','。'],ans:'他对自己的能力很有信心。',audio:'他对自己的能力很有信心。'},
  {words:['只','见过','一次','，','很','难','判断','他','是不是','好人','。'],ans:'只见过一次，很难判断他是不是好人。',audio:'只见过一次，很难判断他是不是好人。'},
  {words:['这','件','事','与','他','没有','关系','。'],ans:'这件事与他没有关系。',audio:'这件事与他没有关系。'},
];

var errorFixMode = 'wordchoice';
var errorFixData = [
  {wrong:'面试的时候，我有点儿____，说话都不自然了。',
   opts:['紧张','提供','符合','安排'],ans:0,
   exp:'紧张 (hồi hộp, căng thẳng) phù hợp trạng thái tâm lý khi phỏng vấn. 提供 (cung cấp)、符合 (phù hợp)、安排 (sắp xếp) đều không diễn tả cảm xúc.'},
  {wrong:'这家公司这次招聘____了很多新的工作机会。',
   opts:['判断','提供','咱们','留'],ans:1,
   exp:'提供 (cung cấp) đi với 工作机会 (cơ hội việc làm): 提供工作机会. Các từ còn lại không mang tân ngữ là "cơ hội".'},
  {wrong:'他的能力很强，正好____这份工作的要求。',
   opts:['安排','感觉','符合','材料'],ans:2,
   exp:'符合 (phù hợp) đi với 要求 (yêu cầu): 符合要求. 安排 (sắp xếp)、感觉 (cảm thấy)、材料 (tài liệu) đều không phù hợp nghĩa.'},
  {wrong:'老板把这个星期的工作____得很紧张。',
   opts:['判断','安排','咱们','准时'],ans:1,
   exp:'安排 (sắp xếp) đi với 工作/时间: 安排得很紧张 = sắp xếp căng thẳng. 判断 (đánh giá)、咱们 (chúng ta)、准时 (đúng giờ) không phù hợp cấu trúc này.'},
  {wrong:'别人怎么说都不重要，你要自己好好____，不能只听别人的。',
   opts:['提供','符合','判断','留'],ans:2,
   exp:'判断 (đánh giá, nhận định) phù hợp với ngữ cảnh tự mình suy xét. 提供 (cung cấp)、符合 (phù hợp)、留 (để lại) không phù hợp nghĩa.'},
  {wrong:'第一次见面给我的____很好，他很热情。',
   opts:['材料','感觉','咱们','准时'],ans:1,
   exp:'感觉 (cảm giác) đi với 第一次见面: 给……的感觉 = cảm giác mà ai đó đem lại. 材料 (tài liệu)、咱们 (chúng ta)、准时 (đúng giờ) không phù hợp.'},
  {wrong:'你把这些____整理好，明天交给经理。',
   opts:['咱们','准时','材料','留'],ans:2,
   exp:'材料 (tài liệu) là thứ có thể 整理 (sắp xếp) và 交给 (giao cho): 整理材料. Các từ còn lại không phải là vật có thể sắp xếp.'},
  {wrong:'____下班以后一起去吃饭吧。',
   opts:['咱们','留','准时','感觉'],ans:0,
   exp:'咱们 (chúng ta, bao gồm người nghe) phù hợp làm chủ ngữ mời rủ. 留 (để lại)、准时 (đúng giờ)、感觉 (cảm thấy) không phải đại từ chỉ người.'},
  {wrong:'不管做什么事，都要____，不能迟到。',
   opts:['留','符合','咱们','准时'],ans:3,
   exp:'准时 (đúng giờ) phù hợp với ngữ cảnh "không được đến muộn". 留 (để lại)、符合 (phù hợp)、咱们 (chúng ta) không phù hợp nghĩa.'},
  {wrong:'他做事一直很诚实，给大家____下了很好的印象。',
   opts:['感觉','咱们','留','安排'],ans:2,
   exp:'留下印象 là cụm cố định: 留 (để lại) + 下 + 印象. 感觉 (cảm thấy)、咱们 (chúng ta)、安排 (sắp xếp) không đi được với 下……印象.'},
];

// ══════════════════════════════════════════
// LUYỆN NÓI
// ══════════════════════════════════════════
var speakingData = {
  mode: 'ai-speak',
  intro: 'Mỗi câu hỏi là một tình huống thật, nói về chính bạn bằng từ và mẫu câu của Bài 3. Bấm 🎙️ rồi trả lời bằng tiếng Trung — AI sẽ nghe, ghi lại câu bạn nói và chấm theo Nội dung · Mẫu câu · Từ vựng · Độ trôi chảy. Nên tự trả lời trước rồi mới mở “Câu mẫu” để đối chiếu.',
  tasks: [
    {
      situation: 'Một người bạn lâu ngày gặp lại hỏi thăm công việc/việc học của bạn.',
      q_zh: '你现在的工作（或者学习）怎么样？',
      q_py: 'Nǐ xiànzài de gōngzuò (huòzhě xuéxí) zěnmeyàng?',
      q_vn: 'Công việc (hoặc việc học) hiện tại của bạn thế nào?',
      grammar: { label: '挺……的 (khá…, khẩu ngữ)', any: ['挺'] },
      need: [
        { label: 'Dùng 挺……的', any: ['挺'] },
        { label: 'Nói về công việc/việc học', any: ['工作', '学习', '收入', '同事', '同学', '老师'] }
      ],
      bonus: { label: 'Dùng 收入 hoặc 满意', any: ['收入', '满意'] },
      vocab: ['挺', '收入', '同事', '满意'],
      minLen: 22,
      sample: '我现在在一家银行工作，工作挺忙的，但是同事对我都很热情。收入也挺不错，我对这个工作很满意。',
      sample_py: 'Wǒ xiànzài zài yì jiā yínháng gōngzuò, gōngzuò tǐng máng de, dànshì tóngshì duì wǒ dōu hěn rèqíng. Shōurù yě tǐng búcuò, wǒ duì zhège gōngzuò hěn mǎnyì.',
      sample_vn: 'Hiện tôi làm ở một ngân hàng, công việc khá bận nhưng đồng nghiệp đều rất nhiệt tình với tôi. Thu nhập cũng khá tốt, tôi rất hài lòng với công việc này.',
      tip: '挺 + tính từ + 的: 挺忙的 / 挺不错 (riêng 挺不错 có thể bỏ 的).'
    },
    {
      situation: 'Bạn kể về một việc lúc đầu không muốn làm nhưng rồi lại làm.',
      q_zh: '有没有一件事，你本来不想做，后来却做了？',
      q_py: 'Yǒu méiyǒu yí jiàn shì, nǐ běnlái bù xiǎng zuò, hòulái què zuò le?',
      q_vn: 'Có việc gì lúc đầu bạn không muốn làm, sau đó lại làm không?',
      grammar: { label: '本来……，后来…… (vốn dĩ…, sau đó…)', any: ['本来'] },
      need: [
        { label: 'Dùng 本来', any: ['本来'] },
        { label: 'Nói điều gì đã thay đổi', any: ['后来', '但是', '改变', '慢慢'] }
      ],
      bonus: { label: 'Dùng 却 (bài 2) hoặc 改变', any: ['却', '改变'] },
      vocab: ['本来', '后来', '改变'],
      minLen: 22,
      sample: '我本来不想学汉语，觉得汉字太难了。后来我认识了一个中国朋友，他常常跟我用汉语说话，我就慢慢喜欢上汉语了。',
      sample_py: 'Wǒ běnlái bù xiǎng xué Hànyǔ, juéde Hànzì tài nán le. Hòulái wǒ rènshi le yí ge Zhōngguó péngyou, tā chángcháng gēn wǒ yòng Hànyǔ shuōhuà, wǒ jiù mànmàn xǐhuan shang Hànyǔ le.',
      sample_vn: 'Lúc đầu tôi không muốn học tiếng Trung vì thấy chữ Hán khó quá. Sau đó tôi quen một người bạn Trung Quốc, anh ấy hay nói chuyện với tôi bằng tiếng Trung, thế là tôi dần dần thích tiếng Trung.',
      tip: '本来 nói tình hình ban đầu; vế sau dùng 后来 / 但是 để nói sự thay đổi.'
    },
    {
      situation: 'Bạn sắp đi ứng tuyển vào một công ty bạn rất thích.',
      q_zh: '如果你去应聘，你会怎么准备？',
      q_py: 'Rúguǒ nǐ qù yìngpìn, nǐ huì zěnme zhǔnbèi?',
      q_vn: 'Nếu bạn đi ứng tuyển, bạn sẽ chuẩn bị thế nào?',
      grammar: { label: '首先……，其次…… (trước hết…, thứ hai…)', any: ['首先'] },
      need: [
        { label: 'Dùng 首先……其次……', any: ['首先', '其次'] },
        { label: 'Nói việc cần chuẩn bị', any: ['材料', '衣服', '正式', '了解', '准时'] }
      ],
      bonus: { label: 'Dùng 诚实 hoặc 紧张', any: ['诚实', '紧张'] },
      vocab: ['首先', '其次', '材料', '正式'],
      minLen: 22,
      sample: '首先，我会把自己的材料再看一看，穿正式一点儿的衣服。其次，我会多了解这家公司。回答问题的时候要诚实，也不要太紧张。',
      sample_py: 'Shǒuxiān, wǒ huì bǎ zìjǐ de cáiliào zài kàn yi kàn, chuān zhèngshì yìdiǎnr de yīfu. Qícì, wǒ huì duō liǎojiě zhè jiā gōngsī. Huídá wèntí de shíhou yào chéngshí, yě bú yào tài jǐnzhāng.',
      sample_vn: 'Trước hết, tôi sẽ xem lại hồ sơ của mình một lượt, mặc quần áo trang trọng một chút. Thứ hai, tôi sẽ tìm hiểu nhiều hơn về công ty này. Khi trả lời câu hỏi phải thành thật, cũng đừng quá hồi hộp.',
      tip: '首先 / 其次 đứng đầu câu, có thể thêm dấu phẩy: 首先，……其次，……'
    },
    {
      situation: 'Bạn bè hỏi về một thói quen bạn giữ mỗi ngày.',
      q_zh: '你每天都一定会做的事情是什么？',
      q_py: 'Nǐ měi tiān dōu yídìng huì zuò de shìqing shì shénme?',
      q_vn: 'Việc ngày nào bạn cũng nhất định làm là gì?',
      grammar: { label: '不管……都…… (bất kể… đều…)', any: ['不管'] },
      need: [
        { label: 'Dùng 不管……都……', any: ['不管'] },
        { label: 'Nói việc bạn làm mỗi ngày', any: ['每天', '天天', '早上', '晚上'] }
      ],
      bonus: { label: 'Dùng 本来 hoặc 习惯', any: ['本来', '习惯'] },
      vocab: ['不管', '习惯', '每天'],
      minLen: 20,
      sample: '不管工作多忙，我每天晚上都会看半个小时书。这个习惯我已经有五年了，我觉得对我的帮助很大。',
      sample_py: 'Bùguǎn gōngzuò duō máng, wǒ měi tiān wǎnshang dōu huì kàn bàn ge xiǎoshí shū. Zhège xíguàn wǒ yǐjīng yǒu wǔ nián le, wǒ juéde duì wǒ de bāngzhù hěn dà.',
      sample_vn: 'Dù công việc bận đến đâu, tối nào tôi cũng đọc sách nửa tiếng. Thói quen này tôi đã giữ năm năm rồi, tôi thấy nó giúp tôi rất nhiều.',
      tip: '不管 + 多 + tính từ (多忙/多累) + 都……: không nói 不管很忙.'
    },
    {
      situation: 'Bạn nói về kiểu đồng nghiệp/bạn học bạn thích làm việc cùng.',
      q_zh: '你喜欢跟什么人一起工作或者学习？',
      q_py: 'Nǐ xǐhuan gēn shénme rén yìqǐ gōngzuò huòzhě xuéxí?',
      q_vn: 'Bạn thích làm việc hoặc học cùng người như thế nào?',
      grammar: { label: '另外 (ngoài ra — bổ sung ý)', any: ['另外'] },
      need: [
        { label: 'Dùng 另外 bổ sung ý thứ hai', any: ['另外'] },
        { label: 'Nêu phẩm chất', any: ['诚实', '准时', '热情', '认真', '能力'] }
      ],
      bonus: { label: 'Dùng 互相 (bài 1) hoặc 感觉', any: ['互相', '感觉'] },
      vocab: ['另外', '诚实', '准时', '互相'],
      minLen: 22,
      sample: '我喜欢跟诚实、准时的人一起工作。另外，他最好也比较热情，遇到问题的时候大家可以互相帮助。',
      sample_py: 'Wǒ xǐhuan gēn chéngshí, zhǔnshí de rén yìqǐ gōngzuò. Lìngwài, tā zuìhǎo yě bǐjiào rèqíng, yùdào wèntí de shíhou dàjiā kěyǐ hùxiāng bāngzhù.',
      sample_vn: 'Tôi thích làm việc với người thật thà, đúng giờ. Ngoài ra, người đó tốt nhất cũng nên khá nhiệt tình, khi gặp vấn đề mọi người có thể giúp đỡ lẫn nhau.',
      tip: '另外 đứng đầu câu/vế để thêm một ý mới: ……。另外，……'
    }
  ]
};

// ══════════════════════════════════════════
// LUYỆN DỊCH (Việt → Trung)
// ══════════════════════════════════════════
var translateData = [
  {vi:'Bộ phim này khá hay, bạn nên đi xem thử.', zh:'这个电影挺好看的，你应该去看看。', py:'Zhège diànyǐng tǐng hǎokàn de, nǐ yīnggāi qù kànkan.'},
  {vi:'Bất kể bạn đi đâu, tôi cũng đi cùng bạn.', zh:'不管你去哪儿，我都陪你去。', py:'Bùguǎn nǐ qù nǎr, wǒ dōu péi nǐ qù.'},
  {vi:'Lúc đầu tôi muốn học toán, sau đó lại chọn chuyên ngành luật.', zh:'我本来想学数学，后来选择了法律专业。', py:'Wǒ běnlái xiǎng xué shùxué, hòulái xuǎnzé le fǎlǜ zhuānyè.'},
  {vi:'Chúng ta nghỉ một lát rồi hãy làm nhé.', zh:'咱们先休息一会儿再做吧。', py:'Zánmen xiān xiūxi yíhuìr zài zuò ba.'},
  {vi:'Trước tiên, tôi xin giới thiệu một chút về bản thân.', zh:'首先，我介绍一下我自己。', py:'Shǒuxiān, wǒ jièshào yíxià wǒ zìjǐ.'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (Trung → Việt) — nội dung KHÁC với chiều Việt→Trung ở trên
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Khách hàng đến cửa hàng này đều là người trẻ.', zh:'来这家商店的顾客都是年轻人。', py:'Lái zhè jiā shāngdiàn de gùkè dōu shì niánqīngrén.'},
  {vi:'Anh ấy là người rất đúng giờ, hẹn hò chưa bao giờ đến muộn.', zh:'他是一个很准时的人，约会从来不迟到。', py:'Tā shì yí ge hěn zhǔnshí de rén, yuēhuì cónglái bù chídào.'},
  {vi:'Chuyện này đã thay đổi cuộc sống của tôi.', zh:'这件事改变了我的生活。', py:'Zhè jiàn shì gǎibiàn le wǒ de shēnghuó.'},
  {vi:'Đây là thông báo tuyển dụng của công ty chúng tôi, bạn xem qua đi.', zh:'这是我们公司的招聘通知，你看一下。', py:'Zhè shì wǒmen gōngsī de zhāopìn tōngzhī, nǐ kàn yíxià.'},
];

var listenData = {
  type: 'workbook',
  audioParts: [
    { src: '/audio/hsk4-bai-3/listen-1.mp3', from: 1, to: 5 },
    { src: '/audio/hsk4-bai-3/listen-2.mp3', from: 6, to: 12 },
    { src: '/audio/hsk4-bai-3/listen-3.mp3', from: 13, to: 22 }
  ],
  dictation: [
    {num:1, stmt:'他在等面试通知。', judge:false, lines:[
      {pre:'我通过那家公司的面试了。', blank:'经理对我印象不错', post:'，他要我明天就正式去上班。真没想到，找工作这么容易。',
       py:'Wǒ tōngguò nà jiā gōngsī de miànshì le. Jīnglǐ duì wǒ yìnxiàng búcuò, tā yào wǒ míngtiān jiù zhèngshì qù shàngbān. Zhēn méi xiǎngdào, zhǎo gōngzuò zhème róngyì.',
       vn:'Tôi đã qua vòng phỏng vấn của công ty đó rồi. Giám đốc có ấn tượng tốt về tôi, ông ấy muốn tôi ngày mai đi làm chính thức luôn. Thật không ngờ, tìm việc lại dễ thế này.'}]},
    {num:2, stmt:'小林正在找工作。', judge:false, lines:[
      {pre:'小林，这次招聘是你负责吧？', blank:'李教授介绍了他的一个学生', post:'，还不错，这是他的材料，你看看。',
       py:'Xiǎo Lín, zhè cì zhāopìn shì nǐ fùzé ba? Lǐ jiàoshòu jièshàole tā de yí ge xuésheng, hái búcuò, zhè shì tā de cáiliào, nǐ kànkan.',
       vn:'Tiểu Lâm, đợt tuyển dụng này là cậu phụ trách phải không? Giáo sư Lý giới thiệu một học trò của ông ấy, cũng khá đấy, đây là hồ sơ của cậu ấy, cậu xem thử.'}]},
    {num:3, stmt:'面试时必须准时到。', judge:false, lines:[
      {pre:'去面试的时候衣服要穿得正式一些，不能太随便，', blank:'这样能给面试者留下一个好的第一印象', post:'。',
       py:'Qù miànshì de shíhou yīfu yào chuān de zhèngshì yìxiē, bù néng tài suíbiàn, zhèyàng néng gěi miànshìzhě liúxià yí ge hǎo de dì-yī yìnxiàng.',
       vn:'Khi đi phỏng vấn nên ăn mặc trang trọng một chút, không được quá tuỳ tiện, như vậy mới để lại ấn tượng đầu tiên tốt cho người phỏng vấn.'}]},
    {num:4, stmt:'他去过很多国家。', judge:true, lines:[
      {pre:'大学毕业以后，他去了一家公司。公司经常让他去国外，', blank:'短短一年的时间，就去了十几个国家', post:'。同学们都很羡慕他。',
       py:'Dàxué bìyè yǐhòu, tā qùle yì jiā gōngsī. Gōngsī jīngcháng ràng tā qù guówài, duǎnduǎn yì nián de shíjiān, jiù qùle shí jǐ ge guójiā. Tóngxuémen dōu hěn xiànmù tā.',
       vn:'Sau khi tốt nghiệp đại học, anh ấy vào một công ty. Công ty thường xuyên cử anh ấy ra nước ngoài, chỉ trong vòng một năm ngắn ngủi đã đi hơn mười nước. Các bạn học đều rất ngưỡng mộ anh ấy.'}]},
    {num:5, stmt:'马经理告诉大家他很满意。', judge:false, lines:[
      {pre:'大家现在工作都很努力，虽然马经理没有说，但是大家都明白，', blank:'他对我们最近的工作还是很满意的', post:'。',
       py:'Dàjiā xiànzài gōngzuò dōu hěn nǔlì, suīrán Mǎ jīnglǐ méiyǒu shuō, dànshì dàjiā dōu míngbai, tā duì wǒmen zuìjìn de gōngzuò háishi hěn mǎnyì de.',
       vn:'Bây giờ mọi người làm việc đều rất chăm chỉ, tuy giám đốc Mã không nói ra, nhưng ai cũng hiểu, ông ấy vẫn rất hài lòng với công việc gần đây của chúng tôi.'}]}
  ],
  mc: [
    {num:6, options:['明天上午','明天下午','后天上午','后天下午'], ans:2, q:'会议原来准备什么时候开？',
     lines:[
       {speaker:'男', pre:'小张，', blank:'原定后天上午的会改在明天下午两点了', post:'，你通知一下其他人。', py:'Xiǎo Zhāng, yuándìng hòutiān shàngwǔ de huì gǎi zài míngtiān xiàwǔ liǎng diǎn le, nǐ tōngzhī yíxià qítā rén.', vn:'Tiểu Trương, cuộc họp vốn định vào sáng ngày kia đổi sang hai giờ chiều mai rồi, cậu thông báo cho mọi người nhé.'},
       {speaker:'女', pre:'好的，经理，', blank:'我现在就打电话', post:'。', py:'Hǎo de, jīnglǐ, wǒ xiànzài jiù dǎ diànhuà.', vn:'Vâng, giám đốc, tôi gọi điện ngay bây giờ.'}
     ],
     explain:'问：会议原来准备什么时候开？ 男的说"原定后天上午的会"→ vốn định họp vào sáng ngày kia (C 后天上午). Chú ý phân biệt thời gian cũ (后天上午) và thời gian mới (明天下午).'},
    {num:7, options:['买衣服','招聘人','约会','聚会'], ans:1, q:'男的下午要做什么？',
     lines:[
       {speaker:'女', pre:'穿得这么正式，', blank:'是不是又有约会', post:'？', py:'Chuān de zhème zhèngshì, shì bu shì yòu yǒu yuēhuì?', vn:'Mặc trang trọng thế này, có phải lại có hẹn hò không?'},
       {speaker:'男', pre:'不是，', blank:'下午公司要面试几个人', post:'，我去看一下。', py:'Bú shì, xiàwǔ gōngsī yào miànshì jǐ ge rén, wǒ qù kàn yíxià.', vn:'Không phải, chiều nay công ty phỏng vấn mấy người, tôi đi xem một chút.'}
     ],
     explain:'问：男的下午要做什么？ "公司要面试几个人，我去看一下" → anh ấy đi phỏng vấn (tuyển) người, đáp án B 招聘人. Không phải 约会 (đó chỉ là suy đoán của cô gái).'},
    {num:8, options:['长得很帅','不太认真','专业不对','符合要求'], ans:3, q:'女的觉得小王怎么样？',
     lines:[
       {speaker:'男', pre:'这件事', blank:'让小王负责怎么样', post:'？', py:'Zhè jiàn shì ràng Xiǎo Wáng fùzé zěnmeyàng?', vn:'Việc này để Tiểu Vương phụ trách thì thế nào?'},
       {speaker:'女', pre:'我觉得他挺适合的，', blank:'他就是学这个专业的，做事情也很认真', post:'。', py:'Wǒ juéde tā tǐng shìhé de, tā jiù shì xué zhège zhuānyè de, zuò shìqing yě hěn rènzhēn.', vn:'Tôi thấy cậu ấy rất phù hợp, cậu ấy học đúng chuyên ngành này, làm việc cũng rất nghiêm túc.'}
     ],
     explain:'问：女的觉得小王怎么样？ "挺适合的…学这个专业…很认真" → phù hợp yêu cầu, đáp án D 符合要求. B và C nói ngược lại với nội dung.'},
    {num:9, options:['有信心','有能力','很紧张','不诚实'], ans:1, q:'女的觉得第一个小伙子怎么样？',
     lines:[
       {speaker:'男', pre:'你感觉', blank:'今天来应聘的两个人怎么样', post:'？', py:'Nǐ gǎnjué jīntiān lái yìngpìn de liǎng ge rén zěnmeyàng?', vn:'Cậu thấy hai người đến ứng tuyển hôm nay thế nào?'},
       {speaker:'女', pre:'我觉得第一个小伙子不错，', blank:'不但有能力，而且很诚实', post:'。', py:'Wǒ juéde dì-yī ge xiǎohuǒzi búcuò, búdàn yǒu nénglì, érqiě hěn chéngshí.', vn:'Tôi thấy chàng trai đầu tiên khá tốt, không những có năng lực mà còn rất thật thà.'}
     ],
     explain:'问：女的觉得第一个小伙子怎么样？ "不但有能力，而且很诚实" → B 有能力. D 不诚实 ngược nghĩa với 很诚实.'},
    {num:10, options:['时间变了','地方变了','不举行了','马经理不参加了'], ans:1, q:'关于这次会议，可以知道什么？',
     lines:[
       {speaker:'男', pre:'你', blank:'联系马经理了吗', post:'？', py:'Nǐ liánxì Mǎ jīnglǐ le ma?', vn:'Cậu liên hệ với giám đốc Mã chưa?'},
       {speaker:'女', pre:'联系过了，', blank:'我已经通知他会议改到办公楼了', post:'。', py:'Liánxìguo le, wǒ yǐjīng tōngzhī tā huìyì gǎidào bàngōnglóu le.', vn:'Liên hệ rồi, tôi đã thông báo với ông ấy cuộc họp đổi sang toà nhà văn phòng rồi.'}
     ],
     explain:'问：关于这次会议，可以知道什么？ "会议改到办公楼了" → đổi địa điểm, đáp án B 地方变了. Không nhắc đến thay đổi thời gian.'},
    {num:11, options:['王律师','方律师','王老师','方老师'], ans:0, q:'男的在找谁？',
     lines:[
       {speaker:'男', pre:'如果', blank:'王律师回来', post:'，请你马上通知我。', py:'Rúguǒ Wáng lǜshī huílai, qǐng nǐ mǎshàng tōngzhī wǒ.', vn:'Nếu luật sư Vương quay về, xin hãy báo cho tôi ngay.'},
       {speaker:'女', pre:'好的，', blank:'他一回来我就跟您联系', post:'。', py:'Hǎo de, tā yì huílai wǒ jiù gēn nín liánxì.', vn:'Vâng, ông ấy vừa về là tôi liên lạc với ngài ngay.'}
     ],
     explain:'问：男的在找谁？ "如果王律师回来" → A 王律师. Cần nghe rõ họ 王/方 và chức danh 律师/老师.'},
    {num:12, options:['能力差','不认真','不诚实','没热情'], ans:1, q:'男的觉得小李怎么样？',
     lines:[
       {speaker:'女', pre:'你', blank:'对小李的印象怎么样', post:'？', py:'Nǐ duì Xiǎo Lǐ de yìnxiàng zěnmeyàng?', vn:'Ấn tượng của anh về Tiểu Lý thế nào?'},
       {speaker:'男', pre:'虽然他能力比较强，工作有热情，', blank:'但是太不认真了', post:'，不适合我们的工作。', py:'Suīrán tā nénglì bǐjiào qiáng, gōngzuò yǒu rèqíng, dànshì tài bú rènzhēn le, bú shìhé wǒmen de gōngzuò.', vn:'Tuy cậu ấy năng lực khá tốt, làm việc nhiệt tình, nhưng quá không nghiêm túc, không phù hợp với công việc của chúng ta.'}
     ],
     explain:'问：男的觉得小李怎么样？ Ý chính nằm sau 但是: "太不认真了" → B 不认真. A, D bị phủ định bởi vế 虽然.'},
    {num:13, options:['还没毕业','不想上班','找到工作了','九月七号上班'], ans:2, q:'关于女的，可以知道什么？',
     lines:[
       {speaker:'男', pre:'你', blank:'工作找得怎么样了', post:'？', py:'Nǐ gōngzuò zhǎo de zěnmeyàng le?', vn:'Cậu tìm việc thế nào rồi?'},
       {speaker:'女', pre:'挺好的，', blank:'已经定下来了', post:'。', py:'Tǐng hǎo de, yǐjīng dìng xiàlai le.', vn:'Khá tốt, đã chốt được rồi.'},
       {speaker:'男', pre:'太好了！', blank:'什么时候正式上班', post:'？', py:'Tài hǎo le! Shénme shíhou zhèngshì shàngbān?', vn:'Tốt quá! Bao giờ chính thức đi làm?'},
       {speaker:'女', pre:'', blank:'七月九号', post:'。', py:'Qī yuè jiǔ hào.', vn:'Ngày 9 tháng 7.'}
     ],
     explain:'问：关于女的，可以知道什么？ "已经定下来了" → đã tìm được việc, đáp án C. D sai vì ngày đi làm là 七月九号, không phải 九月七号.'},
    {num:14, options:['去约会了','去面试了','去吃饭了','去看病了'], ans:1, q:'关于男的，下列哪个正确？',
     lines:[
       {speaker:'女', pre:'哥，', blank:'今天面试怎么样', post:'？', py:'Gē, jīntiān miànshì zěnmeyàng?', vn:'Anh ơi, hôm nay phỏng vấn thế nào?'},
       {speaker:'男', pre:'还行，', blank:'刚开始有点儿紧张', post:'，后来慢慢就好了。', py:'Hái xíng, gāng kāishǐ yǒudiǎnr jǐnzhāng, hòulái mànman jiù hǎo le.', vn:'Cũng ổn, lúc mới bắt đầu hơi căng thẳng, sau đó dần dần ổn hơn.'},
       {speaker:'女', pre:'我相信', blank:'你一定没问题', post:'。', py:'Wǒ xiāngxìn nǐ yídìng méi wèntí.', vn:'Em tin anh chắc chắn không có vấn đề gì.'},
       {speaker:'男', pre:'他们说', blank:'下个星期会发邮件通知', post:'。', py:'Tāmen shuō xià ge xīngqī huì fā yóujiàn tōngzhī.', vn:'Họ nói tuần sau sẽ gửi email thông báo.'}
     ],
     explain:'问：关于男的，下列哪个正确？ Cả đoạn nói về buổi 面试 hôm nay của người anh → B 去面试了.'},
    {num:15, options:['可爱','漂亮','客气','认真'], ans:3, q:'男的觉得小李的妹妹怎么样？',
     lines:[
       {speaker:'男', pre:'小李，我那儿还需要个服务员，', blank:'你有没有好的人选', post:'？', py:'Xiǎo Lǐ, wǒ nàr hái xūyào ge fúwùyuán, nǐ yǒu méiyǒu hǎo de rénxuǎn?', vn:'Tiểu Lý, chỗ tôi còn cần một nhân viên phục vụ, cậu có ứng viên nào tốt không?'},
       {speaker:'女', pre:'是吗？', blank:'能让我妹妹来试试吗', post:'？', py:'Shì ma? Néng ràng wǒ mèimei lái shìshi ma?', vn:'Vậy à? Có thể để em gái tôi đến thử không?'},
       {speaker:'男', pre:'当然可以。我见过她，', blank:'很认真', post:'，明天让她来试一下吧。', py:'Dāngrán kěyǐ. Wǒ jiànguo tā, hěn rènzhēn, míngtiān ràng tā lái shì yíxià ba.', vn:'Đương nhiên được. Tôi gặp cô ấy rồi, rất nghiêm túc, mai bảo cô ấy đến thử nhé.'},
       {speaker:'女', pre:'太好了！', blank:'谢谢您给她这个机会', post:'。', py:'Tài hǎo le! Xièxie nín gěi tā zhège jīhuì.', vn:'Tốt quá! Cảm ơn anh đã cho em ấy cơ hội này.'}
     ],
     explain:'问：男的觉得小李的妹妹怎么样？ "我见过她，很认真" → D 认真.'},
    {num:16, options:['还没准备','准备好了','小张负责','经理负责'], ans:2, q:'关于这次招聘，可以知道什么？',
     lines:[
       {speaker:'男', pre:'', blank:'这次招聘谁负责', post:'？小张，是你吗？', py:'Zhè cì zhāopìn shéi fùzé? Xiǎo Zhāng, shì nǐ ma?', vn:'Đợt tuyển dụng này ai phụ trách? Tiểu Trương, là cậu à?'},
       {speaker:'女', pre:'对，是我，经理。', blank:'都准备得差不多了', post:'。', py:'Duì, shì wǒ, jīnglǐ. Dōu zhǔnbèi de chàbuduō le.', vn:'Vâng, là tôi, giám đốc. Đều chuẩn bị gần xong rồi ạ.'},
       {speaker:'男', pre:'有什么问题，', blank:'你可以来找我', post:'。', py:'Yǒu shénme wèntí, nǐ kěyǐ lái zhǎo wǒ.', vn:'Có vấn đề gì cậu cứ đến tìm tôi.'},
       {speaker:'女', pre:'', blank:'谢谢您的帮助', post:'。', py:'Xièxie nín de bāngzhù.', vn:'Cảm ơn sự giúp đỡ của ngài.'}
     ],
     explain:'问：关于这次招聘，可以知道什么？ "小张，是你吗？— 对，是我" → C 小张负责. "准备得差不多了" nghĩa là gần xong, chưa hẳn 准备好了, nên B không phải đáp án chính xác nhất.'},
    {num:17, options:['有约会','要去面试','要去招聘会','要参加聚会'], ans:1, q:'女的为什么穿得很正式？',
     lines:[
       {speaker:'男', pre:'你今天', blank:'怎么穿得这么正式', post:'？', py:'Nǐ jīntiān zěnme chuān de zhème zhèngshì?', vn:'Hôm nay sao cậu mặc trang trọng thế?'},
       {speaker:'女', pre:'', blank:'有家银行通知我去面试', post:'，所以就穿成这样了。', py:'Yǒu jiā yínháng tōngzhī wǒ qù miànshì, suǒyǐ jiù chuānchéng zhèyàng le.', vn:'Có một ngân hàng thông báo tôi đi phỏng vấn, nên mới mặc thế này.'},
       {speaker:'男', pre:'银行挺好的，', blank:'面试时别紧张啊', post:'！', py:'Yínháng tǐng hǎo de, miànshì shí bié jǐnzhāng a!', vn:'Ngân hàng tốt đấy, lúc phỏng vấn đừng căng thẳng nhé!'},
       {speaker:'女', pre:'', blank:'放心吧', post:'。', py:'Fàngxīn ba.', vn:'Yên tâm đi.'}
     ],
     explain:'问：女的为什么穿得很正式？ "有家银行通知我去面试" → B 要去面试.'},
    {num:18, options:['人不多','变化大','工作机会多','环境不错'], ans:2, q:'男的觉得北京怎么样？',
     lines:[
       {speaker:'女', pre:'毕业后', blank:'你打算留在北京', post:'？', py:'Bìyè hòu nǐ dǎsuàn liú zài Běijīng?', vn:'Sau khi tốt nghiệp cậu định ở lại Bắc Kinh à?'},
       {speaker:'男', pre:'是的，我在这儿上了四年学，', blank:'对这儿比较熟悉', post:'。', py:'Shì de, wǒ zài zhèr shàngle sì nián xué, duì zhèr bǐjiào shúxi.', vn:'Đúng vậy, tôi học ở đây bốn năm rồi, khá quen thuộc nơi này.'},
       {speaker:'女', pre:'可', blank:'打算留在北京工作的人很多啊', post:'。', py:'Kě dǎsuàn liú zài Běijīng gōngzuò de rén hěn duō a.', vn:'Nhưng người định ở lại Bắc Kinh làm việc nhiều lắm đấy.'},
       {speaker:'男', pre:'是这样，', blank:'但机会也很多', post:'。', py:'Shì zhèyàng, dàn jīhuì yě hěn duō.', vn:'Đúng thế, nhưng cơ hội cũng rất nhiều.'}
     ],
     explain:'问：男的觉得北京怎么样？ "但机会也很多" → C 工作机会多. A sai vì cô gái nói người ở lại rất nhiều.'},
    {num:19, options:['找人帮忙','马上去做','先想清楚','必须办成'], ans:2, q:'别人让你做的事情太难时，你该怎么办？',
     lines:[
       {speaker:'旁白', pre:'努力把事情做到最好，这当然是对的。不过，当别人请你帮忙时，对那些自己很难办成的事情，', blank:'最好还是先想清楚', post:'。', py:'Nǔlì bǎ shìqing zuòdào zuì hǎo, zhè dāngrán shì duì de. Búguò, dāng biérén qǐng nǐ bāngmáng shí, duì nàxiē zìjǐ hěn nán bànchéng de shìqing, zuì hǎo háishi xiān xiǎng qīngchu.', vn:'Cố gắng làm mọi việc tốt nhất, điều đó đương nhiên đúng. Nhưng khi người khác nhờ bạn giúp, với những việc mà bản thân rất khó làm được, tốt nhất vẫn nên nghĩ kỹ trước.'},
       {speaker:'旁白', pre:'如果最后事情没办成，', blank:'不仅自己会觉得不好意思', post:'，而且别人以后也有可能不再相信你了。', py:'Rúguǒ zuìhòu shìqing méi bànchéng, bùjǐn zìjǐ huì juéde bù hǎoyìsi, érqiě biérén yǐhòu yě yǒu kěnéng bú zài xiāngxìn nǐ le.', vn:'Nếu cuối cùng việc không làm được, không những bản thân thấy ngại, mà người khác sau này cũng có thể không còn tin bạn nữa.'}
     ],
     explain:'问：别人让你做的事情太难时，你该怎么办？ "最好还是先想清楚" → C 先想清楚.'},
    {num:20, options:['要学会说"不"','要努力工作','要帮助朋友','做事情要认真'], ans:0, q:'这段话主要想告诉我们什么？',
     lines:[
       {speaker:'旁白', pre:'（同一段话）对那些自己很难办成的事情，最好还是先想清楚。如果最后事情没办成，不仅自己会觉得不好意思，', blank:'而且别人以后也有可能不再相信你了', post:'。', py:'(Tóng yí duàn huà) Duì nàxiē zìjǐ hěn nán bànchéng de shìqing, zuì hǎo háishi xiān xiǎng qīngchu. Rúguǒ zuìhòu shìqing méi bànchéng, bùjǐn zìjǐ huì juéde bù hǎoyìsi, érqiě biérén yǐhòu yě yǒu kěnéng bú zài xiāngxìn nǐ le.', vn:'(Cùng đoạn văn) Với những việc bản thân khó làm được, tốt nhất nên nghĩ kỹ trước. Nếu cuối cùng không làm được, không những mình thấy ngại mà người khác sau này cũng có thể không tin bạn nữa.'}
     ],
     explain:'问：这段话主要想告诉我们什么？ Ý cả đoạn: việc khó làm không được thì đừng nhận lời bừa → phải biết nói "không", đáp án A.'},
    {num:21, options:['总是对的','不容易改变','不重要','样子最重要'], ans:1, q:'关于第一印象，可以知道什么？',
     lines:[
       {speaker:'旁白', pre:'第一印象本来不一定是对的，', blank:'但改变起来却很困难', post:'。第一印象会影响你以后对这个人的感觉和判断。', py:'Dì-yī yìnxiàng běnlái bù yídìng shì duì de, dàn gǎibiàn qilai què hěn kùnnan. Dì-yī yìnxiàng huì yǐngxiǎng nǐ yǐhòu duì zhège rén de gǎnjué hé pànduàn.', vn:'Ấn tượng đầu tiên vốn không nhất định là đúng, nhưng muốn thay đổi lại rất khó. Ấn tượng đầu tiên sẽ ảnh hưởng đến cảm giác và phán đoán của bạn về người đó sau này.'},
       {speaker:'旁白', pre:'所以，给第一次见面的同事留下好的印象，以后的工作可能会更好做；', blank:'给第一次见面的顾客留下好的印象', post:'，你可能会卖出更多的东西。', py:'Suǒyǐ, gěi dì-yī cì jiànmiàn de tóngshì liúxià hǎo de yìnxiàng, yǐhòu de gōngzuò kěnéng huì gèng hǎo zuò; gěi dì-yī cì jiànmiàn de gùkè liúxià hǎo de yìnxiàng, nǐ kěnéng huì màichū gèng duō de dōngxi.', vn:'Vì vậy, để lại ấn tượng tốt cho đồng nghiệp lần đầu gặp, công việc sau này có thể dễ làm hơn; để lại ấn tượng tốt cho khách hàng lần đầu gặp, bạn có thể bán được nhiều hàng hơn.'}
     ],
     explain:'问：关于第一印象，可以知道什么？ "改变起来却很困难" → B 不容易改变. A sai vì đoạn nói "不一定是对的".'},
    {num:22, options:['爱情','生活','同事关系','第一印象'], ans:3, q:'这段话主要在说什么？',
     lines:[
       {speaker:'旁白', pre:'（同一段话）', blank:'第一印象会影响你以后对这个人的感觉和判断', post:'。所以，给第一次见面的同事、顾客留下好的印象很重要。', py:'(Tóng yí duàn huà) Dì-yī yìnxiàng huì yǐngxiǎng nǐ yǐhòu duì zhège rén de gǎnjué hé pànduàn. Suǒyǐ, gěi dì-yī cì jiànmiàn de tóngshì, gùkè liúxià hǎo de yìnxiàng hěn zhòngyào.', vn:'(Cùng đoạn văn) Ấn tượng đầu tiên sẽ ảnh hưởng đến cảm giác và phán đoán của bạn về người đó sau này. Vì vậy, để lại ấn tượng tốt cho đồng nghiệp, khách hàng lần đầu gặp rất quan trọng.'}
     ],
     explain:'问：这段话主要在说什么？ Cả đoạn xoay quanh 第一印象 → D. 同事关系 chỉ là một ví dụ trong đoạn.'}
  ]
};

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk4/bai-3.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ mới hợp với ảnh đó.","goiY":"chọn từ mới đúng cho mỗi ảnh","nhanTen":"Từ mới","khen":"🎉 Đúng hết! Em đã nhớ từ mới bài 3 rồi.","mon":[{"src":"/images/truc-quan/hsk4/bai-3/com-le.webp","w":720,"h":540,"chu":"","ten":"正式","py":"zhèngshì","vn":"chính thức, trang trọng","giai":"Áo vest, sơ mi và cà vạt chỉnh tề — đi phỏng vấn nên mặc 正式的衣服 zhèngshì (quần áo trang trọng)."},{"src":"/images/truc-quan/hsk4/bai-3/ho-so.webp","w":720,"h":540,"chu":"","ten":"材料","py":"cáiliào","vn":"tư liệu, tài liệu","giai":"Bìa hồ sơ xin việc — giấy tờ nộp khi ứng tuyển gọi là 材料 cáiliào (准备材料: chuẩn bị hồ sơ)."},{"src":"/images/truc-quan/hsk4/bai-3/cong-ly.webp","w":720,"h":540,"chu":"","ten":"律师","py":"lùshī","vn":"luật sư","giai":"Tượng nữ thần công lý cầm cân và kiếm trên nóc toà án — biểu tượng của nghề 律师 lǜshī (luật sư)."},{"src":"/images/truc-quan/hsk4/bai-3/dong-ho.webp","w":720,"h":540,"chu":"","ten":"准时","py":"zhǔnshí","vn":"đúng giờ","giai":"Chiếc đồng hồ treo tường — hẹn mấy giờ đến đúng giờ ấy là 准时 zhǔnshí."}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk4/bai-3/com-le.webp","w":720,"h":540,"chu":"正式的衣服"}],"tu":[{"i":19,"zh":"正式","py":"zhèngshì","pos":"Tính từ","vn":"chính thức, trang trọng","hv":"chính thức","cum":[{"zh":"正式的衣服","py":"zhèngshì de yīfu","vn":"trang phục trang trọng"},{"zh":"正式上班","py":"zhèngshì shàngbān","vn":"chính thức đi làm"}],"vd":[{"zh":"要穿正式的衣服。","py":"Yào chuān zhèngshì de yīfu.","vn":"Phải mặc trang phục lịch sự."},{"zh":"明天第一次见顾客，你最好穿得正式一点儿。","py":"Míngtiān dì yí cì jiàn gùkè, nǐ zuìhǎo chuān de zhèngshì yìdiǎnr.","vn":"Ngày mai lần đầu gặp khách hàng, tốt nhất bạn nên ăn mặc trang trọng một chút."}]},{"i":20,"zh":"留","py":"liú","pos":"Động từ","vn":"để lại","hv":"lưu","cum":[{"zh":"留下印象","py":"liú xià yìnxiàng","vn":"để lại ấn tượng"},{"zh":"留下好印象","py":"liú xià hǎo yìnxiàng","vn":"để lại ấn tượng tốt"}],"vd":[{"zh":"这会给面试者留下一个好的印象。","py":"Zhè huì gěi miànshìzhě liúxià yí ge hǎo de yìnxiàng.","vn":"Điều này sẽ để lại ấn tượng tốt cho người phỏng vấn."},{"zh":"外面刮大风了，现在只好留在家里上网了。","py":"Wàimiàn guā dàfēng le, xiànzài zhǐhǎo liú zài jiā li shàngwǎng le.","vn":"Bên ngoài nổi gió lớn, bây giờ đành phải ở nhà lướt mạng thôi."}]}]},{"anh":[{"src":"/images/truc-quan/hsk4/bai-3/ho-so.webp","w":720,"h":540,"chu":"应聘材料"}],"tu":[{"i":9,"zh":"材料","py":"cáiliào","pos":"Danh từ","vn":"tư liệu, tài liệu","hv":"tài liệu","cum":[{"zh":"准备材料","py":"zhǔnbèi cáiliào","vn":"chuẩn bị hồ sơ"},{"zh":"提供材料","py":"tígōng cáiliào","vn":"cung cấp tài liệu"}],"vd":[{"zh":"这是他们的材料，您看看。","py":"Zhè shì tāmen de cáiliào, nín kànkan.","vn":"Đây là tài liệu của họ, mời anh xem thử."},{"zh":"他还另外提供了不少新的材料。","py":"Tā hái lìngwài tígōngle bùshǎo xīn de cáiliào.","vn":"Anh ấy còn cung cấp thêm không ít tài liệu mới."}]},{"i":8,"zh":"应聘","py":"yìngpìn","pos":"Động từ","vn":"xin việc, ứng tuyển","hv":"ứng sính","cum":[{"zh":"来应聘","py":"lái yìngpìn","vn":"đến ứng tuyển"},{"zh":"应聘的人","py":"yìngpìn de rén","vn":"người ứng tuyển"}],"vd":[{"zh":"应聘时不要紧张。","py":"Yìngpìn shí búyào jǐnzhāng.","vn":"Khi ứng tuyển đừng hồi hộp."},{"zh":"尽管应聘的人很多，他还是对自己很有信心。","py":"Jǐnguǎn yìngpìn de rén hěn duō, tā háishi duì zìjǐ hěn yǒu xìnxīn.","vn":"Dù người ứng tuyển rất đông, anh ấy vẫn rất tự tin vào bản thân."}]}]},{"anh":[{"src":"/images/truc-quan/hsk4/bai-3/cong-ly.webp","w":720,"h":540,"chu":"律师"}],"tu":[{"i":12,"zh":"律师","py":"lùshī","pos":"Danh từ","vn":"luật sư","hv":"luật sư","cum":[{"zh":"当律师","py":"dāng lùshī","vn":"làm luật sư"},{"zh":"做律师","py":"zuò lùshī","vn":"làm nghề luật sư"}],"vd":[{"zh":"我一毕业就去上海当律师了。","py":"Wǒ yí bì yè jiù qù Shànghǎi dāng lùshī le.","vn":"Tôi vừa tốt nghiệp là đi Thượng Hải làm luật sư ngay."},{"zh":"他从小就羡慕律师，所以大学选了法律专业。","py":"Tā cóng xiǎo jiù xiànmù lǜshī, suǒyǐ dàxué xuǎn le fǎlǜ zhuānyè.","vn":"Từ nhỏ cậu ấy đã ngưỡng mộ luật sư, nên lên đại học chọn ngành luật."}]},{"i":13,"zh":"专业","py":"zhuānyè","pos":"Danh từ","vn":"chuyên ngành","hv":"chuyên nghiệp","cum":[{"zh":"法律专业","py":"fǎlǜ zhuānyè","vn":"chuyên ngành luật"},{"zh":"学的专业","py":"xué de zhuānyè","vn":"chuyên ngành đã học"}],"vd":[{"zh":"我学的就是法律专业。","py":"Wǒ xué de jiùshì fǎlǜ zhuānyè.","vn":"Chuyên ngành tôi học chính là luật."},{"zh":"你和学的专业一样吗？","py":"Nǐ hé xué de zhuānyè yíyàng ma?","vn":"Bạn có làm đúng chuyên ngành đã học không?"}]}]},{"anh":[{"src":"/images/truc-quan/hsk4/bai-3/dong-ho.webp","w":720,"h":540,"chu":"准时"}],"tu":[{"i":27,"zh":"准时","py":"zhǔnshí","pos":"Tính từ","vn":"đúng giờ","hv":"chuẩn thời","cum":[{"zh":"准时到","py":"zhǔnshí dào","vn":"đến đúng giờ"},{"zh":"准时上班","py":"zhǔnshí shàngbān","vn":"đi làm đúng giờ"}],"vd":[{"zh":"王老师真是一个特别准时的人。","py":"Wáng lǎoshī zhēn shì yí ge tèbié zhǔnshí de rén.","vn":"Thầy Vương thật là một người rất đúng giờ."},{"zh":"即使下大雨，她上班也总是很准时。","py":"Jíshǐ xià dàyǔ, tā shàngbān yě zǒngshì hěn zhǔnshí.","vn":"Cho dù trời mưa to, cô ấy đi làm vẫn luôn đúng giờ."}]},{"i":30,"zh":"约会","py":"yuēhuì","pos":"Động từ/Danh từ","vn":"hẹn gặp, hẹn hò","hv":"ước hội","cum":[{"zh":"有约会","py":"yǒu yuēhuì","vn":"có hẹn"},{"zh":"与别人约会","py":"yǔ biérén yuēhuì","vn":"hẹn gặp người khác"}],"vd":[{"zh":"穿得这么正式，是不是又有约会？","py":"Chuān de zhème zhèngshì, shì bu shì yòu yǒu yuēhuì?","vn":"Ăn mặc trang trọng vậy, có phải lại có hẹn không?"},{"zh":"我们约会的时间改到明天下午三点吧。","py":"Wǒmen yuēhuì de shíjiān gǎidào míngtiān xiàwǔ sān diǎn ba.","vn":"Thời gian hẹn của chúng ta đổi sang 3 giờ chiều mai đi."}]}]},{"anh":[],"tu":[{"i":4,"zh":"招聘","py":"zhāopìn","pos":"Động từ","vn":"tuyển dụng","hv":"chiêu sính","cum":[{"zh":"招聘会","py":"zhāopìnhuì","vn":"hội chợ tuyển dụng"},{"zh":"负责招聘","py":"fùzé zhāopìn","vn":"phụ trách tuyển dụng"}],"vd":[{"zh":"这次招聘不是小李负责吗？","py":"Zhè cì zhāopìn bú shì Xiǎo Lǐ fùzé ma?","vn":"Đợt tuyển dụng này chẳng phải Tiểu Lý phụ trách sao?"},{"zh":"学校体育馆还有一个招聘会，你去吗？","py":"Xuéxiào tǐyùguǎn hái yǒu yí ge zhāopìnhuì, nǐ qù ma?","vn":"Ở nhà thi đấu trường còn có một hội chợ tuyển dụng, bạn đi không?"}]},{"i":5,"zh":"提供","py":"tígōng","pos":"Động từ","vn":"cung cấp","hv":"đề cung","cum":[{"zh":"提供帮助","py":"tígōng bāngzhù","vn":"cung cấp sự giúp đỡ"},{"zh":"提供材料","py":"tígōng cáiliào","vn":"cung cấp tài liệu"}],"vd":[{"zh":"这里提供的工作机会是最多的。","py":"Zhèli tígōng de gōngzuò jīhuì shì zuì duō de.","vn":"Nơi đây cung cấp cơ hội việc làm nhiều nhất."},{"zh":"这次招聘会提供的工作机会很多。","py":"Zhè cì zhāopìnhuì tígōng de gōngzuò jīhuì hěn duō.","vn":"Hội chợ tuyển dụng lần này cung cấp rất nhiều cơ hội việc làm."}]}]},{"anh":[],"tu":[{"i":6,"zh":"负责","py":"fùzé","pos":"Động từ","vn":"phụ trách, chịu trách nhiệm","hv":"phụ trách","cum":[{"zh":"负责招聘","py":"fùzé zhāopìn","vn":"phụ trách tuyển dụng"},{"zh":"负责这件事","py":"fùzé zhè jiàn shì","vn":"phụ trách việc này"}],"vd":[{"zh":"这件事让小王负责怎么样？","py":"Zhè jiàn shì ràng Xiǎo Wáng fùzé zěnmeyàng?","vn":"Việc này để Tiểu Vương phụ trách thì thế nào?"},{"zh":"本来是小李负责的，但是他突然生病住院了。","py":"Běnlái shì Xiǎo Lǐ fùzé de, dànshì tā tūrán shēng bìng zhù yuàn le.","vn":"Ban đầu là Tiểu Lý phụ trách, nhưng anh ấy đột nhiên bị bệnh phải nhập viện."}]},{"i":11,"zh":"通知","py":"tōngzhī","pos":"Động từ/Danh từ","vn":"báo tin, thông báo","hv":"thông tri","cum":[{"zh":"通知他们","py":"tōngzhī tāmen","vn":"báo cho họ"},{"zh":"发通知","py":"fā tōngzhī","vn":"gửi thông báo"}],"vd":[{"zh":"他们说下个星期会发邮件通知。","py":"Tāmen shuō xià ge xīngqī huì fā yóujiàn tōngzhī.","vn":"Họ nói tuần sau sẽ gửi email thông báo."},{"zh":"每天都有很多公司在上面发招聘通知。","py":"Měitiān dōu yǒu hěn duō gōngsī zài shàngmiàn fā zhāopìn tōngzhī.","vn":"Ngày nào cũng có rất nhiều công ty đăng thông báo tuyển dụng ở trên đó."}]}]},{"anh":[],"tu":[{"i":10,"zh":"符合","py":"fúhé","pos":"Động từ","vn":"phù hợp","hv":"phù hợp","cum":[{"zh":"符合要求","py":"fúhé yāoqiú","vn":"phù hợp yêu cầu"},{"zh":"符合条件","py":"fúhé tiáojiàn","vn":"đủ điều kiện"}],"vd":[{"zh":"我学的专业正好符合这份工作的要求。","py":"Wǒ xué de zhuānyè zhènghǎo fúhé zhè fèn gōngzuò de yāoqiú.","vn":"Chuyên ngành tôi học vừa đúng phù hợp với yêu cầu của công việc này."},{"zh":"这两个人的能力都比较符合我们的要求。","py":"Zhè liǎng ge rén de nénglì dōu bǐjiào fúhé wǒmen de yāoqiú.","vn":"Năng lực của hai người này đều khá phù hợp với yêu cầu của chúng tôi."}]},{"i":3,"zh":"能力","py":"nénglì","pos":"Danh từ","vn":"năng lực, khả năng","hv":"năng lực","cum":[{"zh":"有能力","py":"yǒu nénglì","vn":"có năng lực"},{"zh":"能力强","py":"nénglì qiáng","vn":"năng lực giỏi"}],"vd":[{"zh":"要相信自己的能力。","py":"Yào xiāngxìn zìjǐ de nénglì.","vn":"Phải tin vào năng lực của bản thân."},{"zh":"要相信自己有能力做好。","py":"Yào xiāngxìn zìjǐ yǒu nénglì zuòhǎo.","vn":"Phải tin rằng bản thân có năng lực làm tốt."}]}]},{"anh":[],"tu":[{"i":1,"zh":"紧张","py":"jǐnzhāng","pos":"Tính từ","vn":"hồi hộp, căng thẳng","hv":"khẩn trương","cum":[{"zh":"有点儿紧张","py":"yǒudiǎnr jǐnzhāng","vn":"hơi hồi hộp"},{"zh":"别紧张","py":"bié jǐnzhāng","vn":"đừng căng thẳng"}],"vd":[{"zh":"时间安排得很紧张。","py":"Shíjiān ānpái de hěn jǐnzhāng.","vn":"Thời gian sắp xếp rất căng thẳng, gấp gáp."},{"zh":"当我紧张的时候，说话就会很快。","py":"Dāng wǒ jǐnzhāng de shíhou, shuōhuà jiù huì hěn kuài.","vn":"Khi tôi căng thẳng, tôi nói rất nhanh."}]},{"i":2,"zh":"信心","py":"xìnxīn","pos":"Danh từ","vn":"lòng tin, sự tự tin","hv":"tín tâm","cum":[{"zh":"有信心","py":"yǒu xìnxīn","vn":"có lòng tin"},{"zh":"没信心","py":"méi xìnxīn","vn":"không tự tin"}],"vd":[{"zh":"她对这次考试很有信心。","py":"Tā duì zhè cì kǎoshì hěn yǒu xìnxīn.","vn":"Cô ấy rất tự tin về kỳ thi lần này."},{"zh":"面试的时候，一定要对自己有信心。","py":"Miànshì de shíhou, yídìng yào duì zìjǐ yǒu xìnxīn.","vn":"Khi phỏng vấn, nhất định phải tự tin vào bản thân."}]}]},{"anh":[],"tu":[{"i":0,"zh":"挺","py":"tǐng","pos":"Phó từ","vn":"rất","hv":"đĩnh","cum":[{"zh":"挺好的","py":"tǐng hǎo de","vn":"khá tốt"},{"zh":"挺容易的","py":"tǐng róngyì de","vn":"khá dễ"}],"vd":[{"zh":"他们问的问题都挺容易的。","py":"Tāmen wèn de wèntí dōu tǐng róngyì de.","vn":"Những câu hỏi họ hỏi đều khá dễ."},{"zh":"这家店的东西挺好的，我经常来这儿买东西。","py":"Zhè jiā diàn de dōngxi tǐng hǎo de, wǒ jīngcháng lái zhèr mǎi dōngxi.","vn":"Đồ ở cửa hàng này khá tốt, tôi thường đến đây mua đồ."}]},{"i":24,"zh":"感觉","py":"gǎnjué","pos":"Danh từ/Động từ","vn":"cảm giác, cảm nghĩ; cảm thấy","hv":"cảm giác","cum":[{"zh":"感觉怎么样","py":"gǎnjué zěnmeyàng","vn":"cảm thấy thế nào"},{"zh":"感觉不错","py":"gǎnjué búcuò","vn":"cảm thấy khá ổn"}],"vd":[{"zh":"你感觉今天来应聘的两个人怎么样？","py":"Nǐ gǎnjué jīntiān lái yìngpìn de liǎng ge rén zěnmeyàng?","vn":"Bạn thấy hai người đến ứng tuyển hôm nay thế nào?"},{"zh":"第一印象会影响你以后对这个人的感觉和判断。","py":"Dì-yī yìnxiàng huì yǐngxiǎng nǐ yǐhòu duì zhège rén de gǎnjué hé pànduàn.","vn":"Ấn tượng đầu tiên sẽ ảnh hưởng đến cảm nhận và đánh giá của bạn về người này sau này."}]}]},{"anh":[],"tu":[{"i":7,"zh":"本来","py":"běnlái","pos":"Phó từ","vn":"lúc đầu, trước đây","hv":"bản lai","cum":[{"zh":"本来想","py":"běnlái xiǎng","vn":"vốn định"},{"zh":"本来不会","py":"běnlái bú huì","vn":"vốn không biết"}],"vd":[{"zh":"这件事本来应该听他的。","py":"Zhè jiàn shì běnlái yīnggāi tīng tā de.","vn":"Việc này lẽ ra nên nghe theo anh ấy."},{"zh":"我本来不会开车，但现在开得特别好。","py":"Wǒ běnlái bú huì kāichē, dàn xiànzài kāi de tèbié hǎo.","vn":"Trước đây tôi không biết lái xe, nhưng bây giờ lái rất giỏi."}]},{"i":23,"zh":"改变","py":"gǎibiàn","pos":"Động từ","vn":"thay đổi","hv":"cải biến","cum":[{"zh":"改变看法","py":"gǎibiàn kànfǎ","vn":"thay đổi cách nhìn"},{"zh":"改变主意","py":"gǎibiàn zhǔyi","vn":"đổi ý"}],"vd":[{"zh":"他改变了自己的想法。","py":"Tā gǎibiànle zìjǐ de xiǎngfǎ.","vn":"Anh ấy đã thay đổi suy nghĩ của mình."},{"zh":"第一印象一般很难改变。","py":"Dì-yī yìnxiàng yìbān hěn nán gǎibiàn.","vn":"Ấn tượng ban đầu nhìn chung rất khó thay đổi."}]}]},{"anh":[],"tu":[{"i":15,"zh":"收入","py":"shōurù","pos":"Danh từ","vn":"thu nhập","hv":"thu nhập","cum":[{"zh":"收入不错","py":"shōurù búcuò","vn":"thu nhập khá"},{"zh":"月收入","py":"yuè shōurù","vn":"thu nhập hằng tháng"}],"vd":[{"zh":"另外，收入也不错。","py":"Lìngwài, shōurù yě búcuò.","vn":"Ngoài ra, thu nhập cũng không tệ."},{"zh":"你理想中的工作月收入是多少？","py":"Nǐ lǐxiǎng zhōng de gōngzuò yuè shōurù shì duōshao?","vn":"Công việc lý tưởng của bạn thu nhập hàng tháng là bao nhiêu?"}]},{"i":14,"zh":"另外","py":"lìngwài","pos":"Đại từ/Phó từ/Liên từ","vn":"ngoài ra, cái khác","hv":"lánh ngoại","cum":[{"zh":"另外一条","py":"lìngwài yì tiáo","vn":"một cái khác"},{"zh":"另外一个人","py":"lìngwài yí gè rén","vn":"một người khác"}],"vd":[{"zh":"前面车有点儿多，我们走另外一条路，不会迟到的。","py":"Qiánmian chē yǒudiǎnr duō, wǒmen zǒu lìngwài yì tiáo lù, bú huì chídào de.","vn":"Phía trước xe hơi nhiều, chúng ta đi đường khác, sẽ không muộn đâu."},{"zh":"他这次来参加会议，不但帮我们解决了现在的问题，还另外提供了不少新的材料。","py":"Tā zhè cì lái cānjiā huìyì, búdàn bāng wǒmen jiějuéle xiànzài de wèntí, hái lìngwài tígōngle bùshǎo xīn de cáiliào.","vn":"Lần này anh ấy đến họp, không những giúp chúng tôi giải quyết vấn đề hiện tại, còn cung cấp thêm không ít tài liệu mới."}]}]},{"anh":[],"tu":[{"i":16,"zh":"咱们","py":"zánmen","pos":"Đại từ","vn":"chúng ta, chúng mình","hv":"cha môn","cum":[{"zh":"咱们一起","py":"zánmen yìqǐ","vn":"chúng mình cùng"},{"zh":"咱们走吧","py":"zánmen zǒu ba","vn":"chúng mình đi thôi"}],"vd":[{"zh":"星期天咱们同学聚会，你能来参加吗？","py":"Xīngqītiān zánmen tóngxué jùhuì, nǐ néng lái cānjiā ma?","vn":"Chủ nhật chúng ta họp lớp, bạn tham gia được không?"},{"zh":"咱们俩周末一起去逛街吧。","py":"Zánmen liǎ zhōumò yìqǐ qù guàngjiē ba.","vn":"Cuối tuần hai đứa mình cùng đi dạo phố nhé."}]},{"i":17,"zh":"安排","py":"ānpái","pos":"Động từ","vn":"sắp xếp","hv":"an bài","cum":[{"zh":"安排时间","py":"ānpái shíjiān","vn":"sắp xếp thời gian"},{"zh":"安排工作","py":"ānpái gōngzuò","vn":"sắp xếp công việc"}],"vd":[{"zh":"周末的时间我已经安排好了，先陪妈妈逛街，再去朋友家。","py":"Zhōumò de shíjiān wǒ yǐjīng ānpái hǎo le, xiān péi māma guàngjiē, zài qù péngyou jiā.","vn":"Thời gian cuối tuần tôi đã sắp xếp xong: trước đi dạo phố với mẹ, rồi đến nhà bạn."}]}]},{"anh":[],"tu":[{"i":18,"zh":"首先","py":"shǒuxiān","pos":"Đại từ/Phó từ","vn":"trước hết, trước tiên","hv":"thủ tiên","cum":[{"zh":"首先要","py":"shǒuxiān yào","vn":"trước hết phải"},{"zh":"首先想到","py":"shǒuxiān xiǎng dào","vn":"nghĩ đến đầu tiên"}],"vd":[{"zh":"不管以后做什么工作，你首先应该有一个好身体。","py":"Bùguǎn yǐhòu zuò shénme gōngzuò, nǐ shǒuxiān yīnggāi yǒu yí ge hǎo shēntǐ.","vn":"Bất kể sau này làm công việc gì, trước hết bạn nên có một sức khỏe tốt."},{"zh":"很多人遇到不明白的地方，首先想到的是上网查一查。","py":"Hěn duō rén yùdào bù míngbai de dìfang, shǒuxiān xiǎngdào de shì shàngwǎng chá yi chá.","vn":"Nhiều người gặp chỗ không hiểu, đầu tiên nghĩ đến là lên mạng tra thử."}]},{"i":21,"zh":"其次","py":"qícì","pos":"Đại từ","vn":"thứ hai, sau đó","hv":"kỳ thứ","cum":[{"zh":"其次才","py":"qícì cái","vn":"sau đó mới"},{"zh":"其次要","py":"qícì yào","vn":"tiếp theo phải"}],"vd":[{"zh":"首先，我对这份工作很感兴趣，其次，我学的也是这个专业。","py":"Shǒuxiān, wǒ duì zhè fèn gōngzuò hěn gǎn xìngqù, qícì, wǒ xué de yě shì zhège zhuānyè.","vn":"Trước hết, tôi rất hứng thú với công việc này, tiếp theo, tôi học cũng đúng chuyên ngành này."},{"zh":"不管做什么事情，首先应该明白你为什么要做，其次要知道怎么做。","py":"Bùguǎn zuò shénme shìqing, shǒuxiān yīnggāi míngbai nǐ wèi shénme yào zuò, qícì yào zhīdào zěnme zuò.","vn":"Bất kể làm việc gì, trước hết nên hiểu rõ vì sao mình làm, tiếp theo phải biết cách làm thế nào."}]}]},{"anh":[],"tu":[{"i":22,"zh":"诚实","py":"chéngshí","pos":"Tính từ","vn":"thành thật","hv":"thành thực","cum":[{"zh":"很诚实","py":"hěn chéngshí","vn":"rất thành thật"},{"zh":"诚实的人","py":"chéngshí de rén","vn":"người thành thật"}],"vd":[{"zh":"做人要诚实，不能说谎。","py":"Zuò rén yào chéngshí, bù néng shuōhuǎng.","vn":"Làm người phải thành thật, không được nói dối."},{"zh":"他不仅诚实，脾气也很好。","py":"Tā bùjǐn chéngshí, píqi yě hěn hǎo.","vn":"Anh ấy không những thật thà mà tính tình cũng rất tốt."}]},{"i":25,"zh":"判断","py":"pànduàn","pos":"Động từ","vn":"nhận xét, đánh giá","hv":"phán đoạn","cum":[{"zh":"做判断","py":"zuò pànduàn","vn":"đưa ra nhận định"},{"zh":"判断对错","py":"pànduàn duì cuò","vn":"phán đoán đúng sai"}],"vd":[{"zh":"看一个人怎么说话，常可以比较容易地判断出他是一个什么样的人。","py":"Kàn yí ge rén zěnme shuōhuà, cháng kěyǐ bǐjiào róngyì de pànduàn chū tā shì yí ge shénmeyàng de rén.","vn":"Nhìn cách một người nói chuyện, thường có thể dễ dàng đánh giá được người đó là người thế nào."}]}]},{"anh":[],"tu":[{"i":28,"zh":"不管","py":"bùguǎn","pos":"Liên từ","vn":"bất kể, bất luận","hv":"bất quản","cum":[{"zh":"不管做什么","py":"bùguǎn zuò shénme","vn":"bất kể làm gì"},{"zh":"不管怎么样","py":"bùguǎn zěnmeyàng","vn":"dù thế nào"}],"vd":[{"zh":"不管忙不忙，他每天都要锻炼一个小时身体。","py":"Bùguǎn máng bu máng, tā měitiān dōu yào duànliàn yí ge xiǎoshí shēntǐ.","vn":"Bất kể bận hay không bận, ngày nào anh ấy cũng phải rèn luyện thân thể một tiếng đồng hồ."},{"zh":"所以不管是上课、上班，还是与别人约会，准时都非常重要。","py":"Suǒyǐ bùguǎn shì shàng kè, shàng bān, háishi yǔ biéren yuēhuì, zhǔnshí dōu fēicháng zhòngyào.","vn":"Vì vậy bất kể là đi học, đi làm, hay hẹn gặp người khác, đúng giờ đều rất quan trọng."}]},{"i":29,"zh":"与","py":"yǔ","pos":"Giới từ/Liên từ","vn":"với, và","hv":"dữ","cum":[{"zh":"与别人约会","py":"yǔ biérén yuēhuì","vn":"hẹn gặp người khác"},{"zh":"与工作有关","py":"yǔ gōngzuò yǒu guān","vn":"liên quan đến công việc"}],"vd":[{"zh":"这件事与你没有关系。","py":"Zhè jiàn shì yǔ nǐ méiyǒu guānxi.","vn":"Việc này không liên quan đến bạn."},{"zh":"公司与员工要互相信任。","py":"Gōngsī yǔ yuángōng yào hùxiāng xìnrèn.","vn":"Công ty và nhân viên phải tin tưởng lẫn nhau."}]}]},{"anh":[],"tu":[{"i":26,"zh":"顾客","py":"gùkè","pos":"Danh từ","vn":"khách hàng","hv":"cố khách","cum":[{"zh":"老顾客","py":"lǎo gùkè","vn":"khách quen"},{"zh":"顾客满意","py":"gùkè mǎnyì","vn":"khách hàng hài lòng"}],"vd":[{"zh":"很多顾客都很满意我们的服务。","py":"Hěn duō gùkè dōu hěn mǎnyì wǒmen de fúwù.","vn":"Rất nhiều khách hàng đều hài lòng với dịch vụ của chúng tôi."},{"zh":"这家饭馆的老顾客，差不多都是周围的人。","py":"Zhè jiā fànguǎn de lǎo gùkè, chàbuduō dōu shì zhōuwéi de rén.","vn":"Khách quen của quán này hầu như đều là người sống quanh đây."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"小夏","anh":"/images/nhan-vat/xiaoxia.svg"},{"ten":"小雨","anh":"/images/nhan-vat/xiaoyu2.svg"}],[{"ten":"马经理","anh":"/images/nhan-vat/ma-jingli.svg"},{"ten":"小林","anh":"/images/nhan-vat/xiaolin.svg"}],[{"ten":"同学","anh":"/images/nhan-vat/tongxue.svg"},{"ten":"老同学","anh":"/images/nhan-vat/vai-ban-nam.svg"}],[{"ten":"作者","anh":"/images/nhan-vat/tac-gia.svg"}],[{"ten":"作者","anh":"/images/nhan-vat/tac-gia.svg"}]]},"nguonAnh":[{"anh":"/images/truc-quan/hsk4/bai-3/com-le.webp","tacPham":"Necktie with grey suit","tacGia":"Armitando","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=12381928"},{"anh":"/images/truc-quan/hsk4/bai-3/ho-so.webp","tacPham":"File:Hồ Sơ - Temple of Literature document folder 01.jpg","tacGia":"Donald Trung","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=67355517"},{"anh":"/images/truc-quan/hsk4/bai-3/cong-ly.webp","tacPham":"Artists-impressions-of-Lady-Justice, (statue on the Old Bailey, London)","tacGia":"Lonpicman","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=28976135"},{"anh":"/images/truc-quan/hsk4/bai-3/dong-ho.webp","tacPham":"Modern functual kept battery driven wall clock","tacGia":"Islander61","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=89255135"}]};
// ==== hết trucQuanData ====
