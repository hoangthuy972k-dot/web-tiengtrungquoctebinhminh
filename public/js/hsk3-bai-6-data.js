// ══════════════════════════════════════════
// DATA — HSK3 Bài 6: 怎么突然找不到了 (Sao đột nhiên tìm không thấy)
// Nguồn: HSK标准教程3 (Giáo trình chuẩn HSK 3 — nhantriviet.com)
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "眼镜",
    "py": "yǎnjìng",
    "pos": "Danh từ",
    "vn": "mắt kính",
    "hv": "nhãn kính",
    "em": "👓",
    "lesson": 1,
    "explain": [
      "Dụng cụ đeo trên mắt giúp nhìn rõ hơn."
    ],
    "usage": "Danh từ; lượng từ đi kèm là 副: 一副眼镜.",
    "collo": [
      "一副眼镜",
      "戴眼镜",
      "找眼镜"
    ],
    "ex_zh": "我的眼镜呢？怎么突然找不到了？",
    "ex_py": "Wǒ de yǎnjìng ne? Zěnme tūrán zhǎo bu dào le?",
    "ex_vn": "Kính của tôi đâu rồi? Sao đột nhiên lại không tìm thấy?",
    "exList": [
      {
        "zh": "我的眼镜呢？怎么突然找不到了？",
        "py": "Wǒ de yǎnjìng ne? Zěnme tūrán zhǎo bu dào le?",
        "vn": "Kính của tôi đâu rồi? Sao đột nhiên lại không tìm thấy?"
      },
      {
        "zh": "我离不开眼镜，没有眼镜，我一个字也看不清楚。",
        "py": "Wǒ lí bu kāi yǎnjìng, méiyǒu yǎnjìng, wǒ yí ge zì yě kàn bu qīngchu.",
        "vn": "Anh không thể rời kính được, không có kính, anh một chữ cũng không nhìn rõ."
      },
      {
        "zh": "树那么远，你看得清楚吗？我有眼镜，看得清楚。",
        "py": "Shù nàme yuǎn, nǐ kàn de qīngchu ma? Wǒ yǒu yǎnjìng, kàn de qīngchu.",
        "vn": "Cây xa vậy, bạn nhìn rõ không? Tôi có kính, nhìn rõ mà."
      }
    ],
    "hanzi": [
      {
        "c": "镜",
        "p": "jìng",
        "type": "左右结构 · Trái-phải",
        "st": 16,
        "ord": "钅 trái → 竟 phải",
        "rad": "钅 (kim – kim loại)",
        "mean": "gương, kính",
        "tip": "钅(kim loại, xưa gương làm bằng đồng) + 竟(cuối cùng, trọn vẹn) → vật kim loại soi TRỌN VẸN hình ảnh = GƯƠNG, KÍNH.",
        "cf": "境 (jìng – \"cảnh, biên giới\", có bộ 土\")",
        "w": "眼镜 / 镜子"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi tìm mãi không thấy kính, nếu bạn nhìn thấy thì bảo tôi một tiếng nhé.",
        "answer": "我找不到我的眼镜，如果你看见了，就告诉我一声。",
        "answerPy": "Wǒ zhǎo bu dào wǒ de yǎnjìng, rúguǒ nǐ kànjiàn le, jiù gàosu wǒ yì shēng.",
        "note": "V + 不到 — bổ ngữ khả năng phủ định: tìm không ra.",
        "pair": "如果……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Không có kính tôi một chữ cũng không nhìn rõ.",
        "answer": "没有眼镜，我一个字也看不清楚。",
        "answerPy": "Méiyǒu yǎnjìng, wǒ yí ge zì yě kàn bu qīngchu.",
        "note": "看不清楚 = bổ ngữ khả năng dạng phủ định.",
        "pair": "一……也……"
      }
    ],
    "colloFull": [
      {
        "zh": "一副眼镜",
        "py": "yí fù yǎnjìng",
        "vn": "một cặp kính"
      },
      {
        "zh": "戴眼镜",
        "py": "dài yǎnjìng",
        "vn": "đeo kính"
      },
      {
        "zh": "找眼镜",
        "py": "zhǎo yǎnjìng",
        "vn": "tìm kính"
      },
      {
        "zh": "戴眼镜的人",
        "py": "dài yǎnjìng de rén",
        "vn": "người đeo kính"
      },
      {
        "zh": "忘了戴眼镜",
        "py": "wàng le dài yǎnjìng",
        "vn": "quên đeo kính"
      }
    ],
    "patterns": [
      {
        "s": "một + 副 + 眼镜",
        "m": "Lượng từ 副 cho vật đi thành bộ"
      },
      {
        "s": "✗ 穿眼镜 → ✓ 戴眼镜",
        "m": "穿 cho quần áo giày, 戴 cho kính mũ đồng hồ"
      }
    ]
  },
  {
    "n": 2,
    "zh": "突然",
    "py": "tūrán",
    "pos": "Phó từ",
    "vn": "bỗng nhiên, bỗng dưng",
    "hv": "đột nhiên",
    "em": "⚡",
    "lesson": 1,
    "explain": [
      "Xảy ra bất ngờ, không có dấu hiệu báo trước."
    ],
    "usage": "Phó từ, đứng trước động từ/tính từ: 突然 + V/Adj.",
    "collo": [
      "突然找不到",
      "突然不下了",
      "突然生病"
    ],
    "ex_zh": "怎么突然找不到了？",
    "ex_py": "Zěnme tūrán zhǎo bu dào le?",
    "ex_vn": "Sao đột nhiên lại không tìm thấy?",
    "exList": [
      {
        "zh": "怎么突然找不到了？",
        "py": "Zěnme tūrán zhǎo bu dào le?",
        "vn": "Sao đột nhiên lại không tìm thấy?"
      },
      {
        "zh": "怎么突然不下了？是啊，刚才还下得那么大。",
        "py": "Zěnme tūrán bú xià le? Shì a, gāngcái hái xià de nàme dà.",
        "vn": "Sao đột nhiên hết mưa rồi? Đúng vậy, lúc nãy còn mưa to thế."
      },
      {
        "zh": "你怎么突然说要用我的车？",
        "py": "Nǐ zěnme tūrán shuō yào yòng wǒ de chē?",
        "vn": "Sao bạn đột nhiên nói cần dùng xe của tôi?"
      }
    ],
    "hanzi": [
      {
        "c": "突",
        "p": "tū",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "穴 trên → 犬 dưới",
        "rad": "穴 (huyệt – hang)",
        "mean": "đột ngột",
        "tip": "穴(cái hang) + 犬(con chó) → hình ảnh con chó bất ngờ lao ra khỏi hang → ĐỘT NGỘT, BẤT NGỜ.",
        "cf": "究 (jiū – \"nghiên cứu\", có 九 thay vì 犬\")",
        "w": "突然 / 突出"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì trời đột nhiên đổ mưa nên chúng tôi phải vào nhà.",
        "answer": "因为天突然下雨了，所以我们得进屋。",
        "answerPy": "Yīnwèi tiān tūrán xiàyǔ le, suǒyǐ wǒmen děi jìn wū.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn đột nhiên không thấy khỏe thì nên nghỉ ngơi ngay.",
        "answer": "如果你突然觉得不舒服，就应该马上休息。",
        "answerPy": "Rúguǒ nǐ tūrán juéde bù shūfu, jiù yīnggāi mǎshàng xiūxi.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "突然生病",
        "py": "tūrán shēngbìng",
        "vn": "bỗng nhiên bị ốm"
      },
      {
        "zh": "突然找不到",
        "py": "tūrán zhǎo bú dào",
        "vn": "bỗng dưng không tìm thấy"
      },
      {
        "zh": "突然不下了",
        "py": "tūrán bú xià le",
        "vn": "bỗng ngừng rơi"
      },
      {
        "zh": "突然想起来",
        "py": "tūrán xiǎng qǐlai",
        "vn": "chợt nhớ ra"
      },
      {
        "zh": "天突然黑了",
        "py": "tiān tūrán hēi le",
        "vn": "trời bỗng tối"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 突然 + V",
        "m": "Ai đó bỗng nhiên …"
      },
      {
        "s": "突然 (bất ngờ) khác 马上 (ngay lập tức)"
      }
    ]
  },
  {
    "n": 3,
    "zh": "离开",
    "py": "líkāi",
    "pos": "Động từ",
    "vn": "rời khỏi, tách khỏi",
    "hv": "li khai",
    "em": "🚶",
    "lesson": 1,
    "explain": [
      "Rời xa một người, nơi chốn hoặc vật gì đó."
    ],
    "usage": "Động từ, mang tân ngữ trực tiếp: 离开 + [người/nơi chốn]; thường dùng dạng phủ định khả năng 离不开 (không thể rời khỏi).",
    "collo": [
      "离不开",
      "离开家",
      "离开学校"
    ],
    "ex_zh": "我离不开眼镜，没有眼镜，我一个字也看不清楚。",
    "ex_py": "Wǒ lí bu kāi yǎnjìng, méiyǒu yǎnjìng, wǒ yí ge zì yě kàn bu qīngchu.",
    "ex_vn": "Anh không thể rời kính được, không có kính, anh một chữ cũng không nhìn rõ.",
    "exList": [
      {
        "zh": "我离不开眼镜，没有眼镜，我一个字也看不清楚。",
        "py": "Wǒ lí bu kāi yǎnjìng, méiyǒu yǎnjìng, wǒ yí ge zì yě kàn bu qīngchu.",
        "vn": "Anh không thể rời kính được, không có kính, anh một chữ cũng không nhìn rõ."
      },
      {
        "zh": "她刚离开学校，最近一直在家休息。",
        "py": "Tā gāng líkāi xuéxiào, zuìjìn yìzhí zài jiā xiūxi.",
        "vn": "Cô ấy vừa rời trường, dạo này luôn ở nhà nghỉ ngơi."
      },
      {
        "zh": "我孩子太小，离不开人。",
        "py": "Wǒ háizi tài xiǎo, lí bu kāi rén.",
        "vn": "Con tôi còn nhỏ quá, không thể rời người lớn được."
      }
    ],
    "hanzi": [
      {
        "c": "离",
        "p": "lí",
        "type": "上下结构 · Trên-dưới",
        "st": 10,
        "ord": "亠+凶 trên → 离(giản thể riêng)",
        "rad": "离",
        "mean": "rời xa, cách",
        "tip": "Chữ cổ mô phỏng hình con chim tách bầy bay đi → nghĩa RỜI XA, TÁCH KHỎI.",
        "cf": "禽 (qín – \"cầm thú, chim\", có nét dưới tương tự\")",
        "w": "离开 / 离不开 / 距离"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần bạn không rời khỏi nhà thì sẽ an toàn.",
        "answer": "只要你不离开家，就会很安全。",
        "answerPy": "Zhǐyào nǐ bù líkāi jiā, jiù huì hěn ānquán.",
        "note": "只要……就…… diễn tả điều kiện đủ.",
        "pair": "只要……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tuy anh ấy đã rời công ty nhưng vẫn thường liên lạc với đồng nghiệp cũ.",
        "answer": "虽然他已经离开公司了，但是还是常常联系老同事。",
        "answerPy": "Suīrán tā yǐjīng líkāi gōngsī le, dànshì háishi chángcháng liánxì lǎo tóngshì.",
        "note": "虽然……但是…… diễn tả sự tương phản.",
        "pair": "虽然……但是……"
      }
    ],
    "colloFull": [
      {
        "zh": "离开家",
        "py": "líkāi jiā",
        "vn": "rời nhà"
      },
      {
        "zh": "离开学校",
        "py": "líkāi xuéxiào",
        "vn": "rời trường"
      },
      {
        "zh": "离不开",
        "py": "lí bù kāi",
        "vn": "không rời được"
      },
      {
        "zh": "离开这儿",
        "py": "líkāi zhèr",
        "vn": "rời khỏi đây"
      },
      {
        "zh": "已经离开了",
        "py": "yǐjīng líkāi le",
        "vn": "đã đi rồi"
      }
    ],
    "patterns": [
      {
        "s": "离开 + nơi chốn",
        "m": "Rời khỏi đâu"
      },
      {
        "s": "离开 + 不了 / 离不开",
        "m": "Không rời được — bổ ngữ khả năng"
      }
    ]
  },
  {
    "n": 4,
    "zh": "清楚",
    "py": "qīngchu",
    "pos": "Tính từ",
    "vn": "rõ ràng",
    "hv": "thanh sở",
    "em": "🔍",
    "lesson": 1,
    "explain": [
      "Nhìn/nghe/hiểu một cách rõ ràng, không mơ hồ."
    ],
    "usage": "Tính từ, thường làm bổ ngữ khả năng sau động từ: 看得/不清楚, 说得/不清楚.",
    "collo": [
      "看得清楚",
      "看不清楚",
      "说清楚"
    ],
    "ex_zh": "我一个字也看不清楚。",
    "ex_py": "Wǒ yí ge zì yě kàn bu qīngchu.",
    "ex_vn": "Tôi một chữ cũng không nhìn rõ.",
    "exList": [
      {
        "zh": "我一个字也看不清楚。",
        "py": "Wǒ yí ge zì yě kàn bu qīngchu.",
        "vn": "Tôi một chữ cũng không nhìn rõ."
      },
      {
        "zh": "你刚才说什么？我听不清楚。",
        "py": "Nǐ gāngcái shuō shénme? Wǒ tīng bu qīngchu.",
        "vn": "Lúc nãy bạn nói gì? Tôi nghe không rõ."
      },
      {
        "zh": "树那么远，你看得清楚吗？",
        "py": "Shù nàme yuǎn, nǐ kàn de qīngchu ma?",
        "vn": "Cây xa vậy, bạn nhìn rõ không?"
      }
    ],
    "hanzi": [
      {
        "c": "楚",
        "p": "chǔ",
        "type": "左右结构 · Trái-phải",
        "st": 13,
        "ord": "林 trái → 疋 phải",
        "rad": "木 (mộc – cây)",
        "mean": "rõ ràng; nước Sở",
        "tip": "林(rừng cây) + 疋(chân, đi qua) → đi xuyên rừng cây rậm rạp mà vẫn nhìn RÕ đường = RÕ RÀNG.",
        "cf": "礎 (chǔ – \"nền móng\", có bộ 石\")",
        "w": "清楚 / 楚国"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn nói rõ ràng hơn một chút thì tôi sẽ hiểu.",
        "answer": "如果你说得清楚一点儿，我就会明白。",
        "answerPy": "Rúguǒ nǐ shuō de qīngchu yìdiǎnr, wǒ jiù huì míngbai.",
        "note": "如果……就…… diễn tả giả thiết — kết quả (ôn lại 明白 vừa học trong bài này).",
        "pair": "如果……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Vì chữ viết quá nhỏ nên tôi nhìn không rõ.",
        "answer": "因为字写得太小了，所以我看不清楚。",
        "answerPy": "Yīnwèi zì xiě de tài xiǎo le, suǒyǐ wǒ kàn bu qīngchu.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      }
    ],
    "colloFull": [
      {
        "zh": "看得清楚",
        "py": "kàn de qīngchu",
        "vn": "nhìn thấy rõ"
      },
      {
        "zh": "看不清楚",
        "py": "kàn bù qīngchu",
        "vn": "nhìn không rõ"
      },
      {
        "zh": "说清楚",
        "py": "shuō qīngchu",
        "vn": "nói cho rõ"
      },
      {
        "zh": "听清楚",
        "py": "tīng qīngchu",
        "vn": "nghe rõ"
      },
      {
        "zh": "很清楚",
        "py": "hěn qīngchu",
        "vn": "rất rõ ràng"
      }
    ],
    "patterns": [
      {
        "s": "V + 得 / 不 + 清楚",
        "m": "Nhìn, nghe rõ / không rõ — bổ ngữ khả năng"
      },
      {
        "s": "V + 清楚",
        "m": "Làm gì cho rõ — 清楚 là bổ ngữ kết quả"
      }
    ]
  },
  {
    "n": 5,
    "zh": "刚才",
    "py": "gāngcái",
    "pos": "Danh từ",
    "vn": "lúc nãy",
    "hv": "cương tài",
    "em": "⏱️",
    "lesson": 1,
    "explain": [
      "Khoảng thời gian vài phút trước hiện tại."
    ],
    "usage": "Danh từ, có thể đứng đầu câu hoặc trước động từ: 刚才 + [câu], khác với 刚 (phó từ, chỉ đứng trước động từ).",
    "collo": [
      "刚才说什么",
      "刚才还在",
      "刚才放在"
    ],
    "ex_zh": "是不是刚才放在桌子上了？",
    "ex_py": "Shì bu shì gāngcái fàng zài zhuōzi shang le?",
    "ex_vn": "Có phải lúc nãy để trên bàn không?",
    "exList": [
      {
        "zh": "是不是刚才放在桌子上了？",
        "py": "Shì bu shì gāngcái fàng zài zhuōzi shang le?",
        "vn": "Có phải lúc nãy để trên bàn không?"
      },
      {
        "zh": "你刚才说什么？我听不清楚。",
        "py": "Nǐ gāngcái shuō shénme? Wǒ tīng bu qīngchu.",
        "vn": "Lúc nãy bạn nói gì? Tôi nghe không rõ."
      },
      {
        "zh": "是啊，刚才还下得那么大。",
        "py": "Shì a, gāngcái hái xià de nàme dà.",
        "vn": "Đúng vậy, lúc nãy còn mưa to thế."
      }
    ],
    "hanzi": [
      {
        "c": "刚",
        "p": "gāng",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "冈 trái → 刂 phải",
        "rad": "刂 (đao – dao)",
        "mean": "vừa mới",
        "tip": "冈(quả đồi, cứng rắn) + 刂(dao, cắt) → hành động vừa được \"cắt\" ra, mới xảy ra = VỪA MỚI.",
        "cf": "钢 (gāng – \"thép\", có bộ 钅\")",
        "w": "刚才 / 刚刚 / 刚好"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vừa nãy có người gọi điện tìm bạn, nhưng lúc đó bạn không ở đây.",
        "answer": "刚才有人打电话找你，但是那时候你不在。",
        "answerPy": "Gāngcái yǒu rén dǎ diànhuà zhǎo nǐ, dànshì nà shíhou nǐ bú zài.",
        "note": "刚才 là danh từ chỉ lúc nãy, khác 刚 (phó từ, vừa mới).",
        "pair": "虽然……但是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chị tôi vừa nãy còn ở đây, sao bỗng dưng giờ không thấy nữa?",
        "answer": "我姐姐刚才还在这儿，怎么突然找不到了？",
        "answerPy": "Wǒ jiějie gāngcái hái zài zhèr, zěnme tūrán zhǎo bu dào le?",
        "note": "突然 nêu việc xảy ra ngoài dự tính.",
        "pair": "突然……"
      }
    ],
    "colloFull": [
      {
        "zh": "刚才还在",
        "py": "gāngcái hái zài",
        "vn": "vừa nãy còn ở đây"
      },
      {
        "zh": "刚才说什么",
        "py": "gāngcái shuō shénme",
        "vn": "vừa nãy nói gì"
      },
      {
        "zh": "刚才有人找你",
        "py": "gāngcái yǒu rén zhǎo nǐ",
        "vn": "vừa nãy có người tìm bạn"
      },
      {
        "zh": "刚才放在桌子上",
        "py": "gāngcái fàng zài zhuōzi shàng",
        "vn": "vừa nãy để trên bàn"
      },
      {
        "zh": "刚才的事",
        "py": "gāngcái de shì",
        "vn": "chuyện vừa nãy"
      }
    ],
    "patterns": [
      {
        "s": "刚才 + Sub + V",
        "m": "Vừa nãy ai đó …"
      },
      {
        "s": "刚才 (danh từ chỉ lúc nãy) ≠ 刚 (phó từ, vừa mới)"
      }
    ]
  },
  {
    "n": 6,
    "zh": "帮忙",
    "py": "bāngmáng",
    "pos": "Động từ",
    "vn": "giúp, giúp đỡ",
    "hv": "bang mang",
    "em": "🤝",
    "lesson": 1,
    "explain": [
      "Trợ giúp người khác làm việc gì đó."
    ],
    "usage": "Động từ ly hợp; không mang tân ngữ trực tiếp, muốn nói \"giúp ai\" phải dùng 帮 + người + 忙 hoặc 帮 + người + V.",
    "collo": [
      "帮个忙",
      "过来帮忙",
      "请你帮忙"
    ],
    "ex_zh": "你快过来帮忙啊。",
    "ex_py": "Nǐ kuài guòlai bāng máng a.",
    "ex_vn": "Em mau lại đây giúp anh đi.",
    "exList": [
      {
        "zh": "你快过来帮忙啊。",
        "py": "Nǐ kuài guòlai bāng máng a.",
        "vn": "Em mau lại đây giúp anh đi."
      },
      {
        "zh": "我的车可能有点儿问题，你能过来帮个忙吗？",
        "py": "Wǒ de chē kěnéng yǒudiǎnr wèntí, nǐ néng guòlai bāng ge máng ma?",
        "vn": "Xe của tôi có lẽ có vấn đề, bạn qua giúp tôi một chút được không?"
      },
      {
        "zh": "我过去帮他给他家里打了个电话。",
        "py": "Wǒ guòqu bāng tā gěi tā jiālǐ dǎle ge diànhuà.",
        "vn": "Tôi qua giúp cậu bé gọi điện về nhà cậu ấy."
      }
    ],
    "hanzi": [
      {
        "c": "帮",
        "p": "bāng",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "邦 trên → 巾 dưới",
        "rad": "巾 (cân – khăn)",
        "mean": "giúp đỡ",
        "tip": "邦(đất nước, cộng đồng) + 巾(khăn, vật dụng) → hỗ trợ lẫn nhau trong cộng đồng = GIÚP ĐỠ.",
        "cf": "邦 (bāng – \"đất nước\", không có bộ 巾\")",
        "w": "帮忙 / 帮助 / 帮我"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần bạn cần giúp thì gọi cho tôi bất cứ lúc nào.",
        "answer": "只要你需要帮忙，随时给我打电话。",
        "answerPy": "Zhǐyào nǐ xūyào bāngmáng, suíshí gěi wǒ dǎ diànhuà.",
        "note": "只要……就…… diễn tả điều kiện đủ.",
        "pair": "只要……"
      },
      {
        "promptLang": "vi",
        "prompt": "Vì cậu bé tìm không thấy đường về nhà nên tôi qua giúp cậu ấy.",
        "answer": "因为那个孩子找不到回家的路，所以我过去帮他。",
        "answerPy": "Yīnwèi nàge háizi zhǎo bu dào huí jiā de lù, suǒyǐ wǒ guòqu bāng tā.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả (ôn lại 找不到 vừa học trong bài này).",
        "pair": "因为……所以……"
      }
    ],
    "colloFull": [
      {
        "zh": "帮个忙",
        "py": "bāng gè máng",
        "vn": "giúp một tay"
      },
      {
        "zh": "请你帮忙",
        "py": "qǐng nǐ bāngmáng",
        "vn": "nhờ bạn giúp"
      },
      {
        "zh": "过来帮忙",
        "py": "guòlái bāngmáng",
        "vn": "qua giúp"
      },
      {
        "zh": "帮了我一个忙",
        "py": "bāng le wǒ yí gè máng",
        "vn": "đã giúp tôi một việc"
      },
      {
        "zh": "需要帮忙吗",
        "py": "xūyào bāngmáng ma",
        "vn": "cần giúp không"
      }
    ],
    "patterns": [
      {
        "s": "帮 + 个 + 忙",
        "m": "帮忙 là từ ly hợp: 帮个忙 ✓ / 帮忙我 ✗"
      },
      {
        "s": "帮 + ai + 的忙",
        "m": "Giúp ai — 帮我的忙"
      }
    ]
  },
  {
    "n": 7,
    "zh": "特别",
    "py": "tèbié",
    "pos": "Phó từ",
    "vn": "vô cùng, rất",
    "hv": "đặc biệt",
    "em": "❗",
    "lesson": 2,
    "explain": [
      "Mức độ cao hơn bình thường, nhấn mạnh hơn 很."
    ],
    "usage": "Phó từ, đứng trước tính từ: 特别 + Adj (特别难, 特别高兴).",
    "collo": [
      "特别难",
      "特别高兴",
      "特别喜欢"
    ],
    "ex_zh": "今天这些题特别难，我看不懂，不会做。",
    "ex_py": "Jīntiān zhèxiē tí tèbié nán, wǒ kàn bu dǒng, bú huì zuò.",
    "ex_vn": "Mấy bài hôm nay khó quá, mình không hiểu, không làm được.",
    "exList": [
      {
        "zh": "今天这些题特别难，我看不懂，不会做。",
        "py": "Jīntiān zhèxiē tí tèbié nán, wǒ kàn bu dǒng, bú huì zuò.",
        "vn": "Mấy bài hôm nay khó quá, mình không hiểu, không làm được."
      },
      {
        "zh": "外边特别冷，你出去的时候多穿点儿。",
        "py": "Wàibian tèbié lěng, nǐ chūqu de shíhou duō chuān diǎnr.",
        "vn": "Bên ngoài rất lạnh, lúc bạn ra ngoài mặc thêm chút đi."
      },
      {
        "zh": "刚才跟朋友聊天儿聊得特别高兴。",
        "py": "Gāngcái gēn péngyou liáotiānr liáo de tèbié gāoxìng.",
        "vn": "Lúc nãy tán gẫu với bạn bè vui vô cùng."
      }
    ],
    "hanzi": [
      {
        "c": "特",
        "p": "tè",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "牛 trái → 寺 phải",
        "rad": "牛 (ngưu – trâu, bò)",
        "mean": "đặc biệt",
        "tip": "牛(con vật quý) + 寺(chùa, nơi trang trọng) → vật quý được đưa vào nơi trang trọng = ĐẶC BIỆT.",
        "cf": "持 (chí – \"cầm, giữ\", có bộ 扌\")",
        "w": "特别 / 特点"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì bài tập hôm nay đặc biệt khó nên tôi làm rất lâu.",
        "answer": "因为今天的作业特别难，所以我做了很久。",
        "answerPy": "Yīnwèi jīntiān de zuòyè tèbié nán, suǒyǐ wǒ zuòle hěn jiǔ.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả (ôn lại 作业/难 đã học ở Bài 1-2).",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Anh ấy không những rất thích xem bóng đá, mà trận nào cũng xem.",
        "answer": "他不但特别喜欢看足球比赛，而且每场比赛都看。",
        "answerPy": "Tā búdàn tèbié xǐhuan kàn zúqiú bǐsài, érqiě měi chǎng bǐsài dōu kàn.",
        "note": "一场比赛 — lượng từ 场 (bài 4).",
        "pair": "不但……而且……"
      }
    ],
    "colloFull": [
      {
        "zh": "特别难",
        "py": "tèbié nán",
        "vn": "đặc biệt khó"
      },
      {
        "zh": "特别高兴",
        "py": "tèbié gāoxìng",
        "vn": "vô cùng vui"
      },
      {
        "zh": "特别喜欢",
        "py": "tèbié xǐhuan",
        "vn": "rất thích"
      },
      {
        "zh": "特别的礼物",
        "py": "tèbié de lǐwù",
        "vn": "món quà đặc biệt"
      },
      {
        "zh": "没什么特别",
        "py": "méi shénme tèbié",
        "vn": "chẳng có gì đặc biệt"
      }
    ],
    "patterns": [
      {
        "s": "特别 + Adj / V (phó từ)",
        "m": "Rất, vô cùng …"
      },
      {
        "s": "特别的 + N (tính từ)",
        "m": "… đặc biệt, riêng biệt"
      }
    ]
  },
  {
    "n": 8,
    "zh": "讲",
    "py": "jiǎng",
    "pos": "Động từ",
    "vn": "giải thích, nói",
    "hv": "giảng",
    "em": "🗣️",
    "lesson": 2,
    "explain": [
      "Nói, giải thích một vấn đề cho người khác hiểu."
    ],
    "usage": "Động từ, thường đi cùng bổ ngữ khả năng: 讲得/不明白.",
    "collo": [
      "讲明白",
      "讲不明白",
      "给你讲讲"
    ],
    "ex_zh": "电话里讲不明白，你来我家吧，我给你讲讲。",
    "ex_py": "Diànhuà li jiǎng bu míngbai, nǐ lái wǒ jiā ba, wǒ gěi nǐ jiǎngjiang.",
    "ex_vn": "Nói qua điện thoại không giải thích rõ được, bạn đến nhà mình đi, mình giảng cho bạn.",
    "exList": [
      {
        "zh": "电话里讲不明白，你来我家吧，我给你讲讲。",
        "py": "Diànhuà li jiǎng bu míngbai, nǐ lái wǒ jiā ba, wǒ gěi nǐ jiǎngjiang.",
        "vn": "Nói qua điện thoại không giải thích rõ được, bạn đến nhà mình đi, mình giảng cho bạn."
      },
      {
        "zh": "我都讲了三次了，你怎么还听不明白？",
        "py": "Wǒ dōu jiǎngle sān cì le, nǐ zěnme hái tīng bu míngbai?",
        "vn": "Tôi giảng những ba lần rồi, sao bạn vẫn không hiểu vậy?"
      },
      {
        "zh": "这个问题老师讲得很清楚。",
        "py": "Zhège wèntí lǎoshī jiǎng de hěn qīngchu.",
        "vn": "Vấn đề này thầy giáo giảng rất rõ ràng."
      }
    ],
    "hanzi": [
      {
        "c": "讲",
        "p": "jiǎng",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "讠 trái → 井 phải",
        "rad": "讠 (ngôn – lời nói)",
        "mean": "giảng, nói",
        "tip": "讠(lời nói) + 井(giếng, có trật tự) → nói năng CÓ TRẬT TỰ, rõ ràng = GIẢNG GIẢI.",
        "cf": "井 (jǐng – \"cái giếng\", không có bộ 讠\")",
        "w": "讲课 / 讲明白 / 讲话"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần bạn giải thích rõ thì tôi sẽ hiểu.",
        "answer": "只要你讲明白，我就会懂。",
        "answerPy": "Zhǐyào nǐ jiǎng míngbai, wǒ jiù huì dǒng.",
        "note": "只要……就…… diễn tả điều kiện đủ.",
        "pair": "只要……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tuy thầy giáo giảng ba lần rồi nhưng tôi vẫn chưa hiểu.",
        "answer": "虽然老师讲了三次了，但是我还是不明白。",
        "answerPy": "Suīrán lǎoshī jiǎngle sān cì le, dànshì wǒ háishi bù míngbai.",
        "note": "虽然……但是…… diễn tả sự tương phản.",
        "pair": "虽然……但是……"
      }
    ],
    "colloFull": [
      {
        "zh": "讲明白",
        "py": "jiǎng míngbai",
        "vn": "giảng cho rõ"
      },
      {
        "zh": "讲故事",
        "py": "jiǎng gùshi",
        "vn": "kể chuyện"
      },
      {
        "zh": "给你讲讲",
        "py": "gěi nǐ jiǎngjiǎng",
        "vn": "giảng cho bạn nghe"
      },
      {
        "zh": "老师讲课",
        "py": "lǎoshī jiǎng kè",
        "vn": "thầy giảng bài"
      },
      {
        "zh": "讲不明白",
        "py": "jiǎng bù míngbai",
        "vn": "giảng không rõ"
      }
    ],
    "patterns": [
      {
        "s": "讲 + 给 + ai + 听",
        "m": "Kể, giảng cho ai nghe"
      },
      {
        "s": "讲 ≈ 说",
        "m": "讲 nhấn việc trình bày có nội dung: 讲课, 讲故事"
      }
    ]
  },
  {
    "n": 9,
    "zh": "明白",
    "py": "míngbai",
    "pos": "Tính từ",
    "vn": "rõ ràng, dễ hiểu",
    "hv": "minh bạch",
    "em": "💡",
    "lesson": 2,
    "explain": [
      "Hiểu rõ, không còn thắc mắc; cũng dùng làm động từ nghĩa \"hiểu\"."
    ],
    "usage": "Tính từ/động từ; thường làm bổ ngữ khả năng: 讲得/不明白, 听得/不明白.",
    "collo": [
      "听明白",
      "讲不明白",
      "我明白了"
    ],
    "ex_zh": "电话里讲不明白，你来我家吧。",
    "ex_py": "Diànhuà li jiǎng bu míngbai, nǐ lái wǒ jiā ba.",
    "ex_vn": "Nói qua điện thoại không giải thích rõ được, bạn đến nhà mình đi.",
    "exList": [
      {
        "zh": "电话里讲不明白，你来我家吧。",
        "py": "Diànhuà li jiǎng bu míngbai, nǐ lái wǒ jiā ba.",
        "vn": "Nói qua điện thoại không giải thích rõ được, bạn đến nhà mình đi."
      },
      {
        "zh": "我都讲了三次了，你怎么还听不明白？",
        "py": "Wǒ dōu jiǎngle sān cì le, nǐ zěnme hái tīng bu míngbai?",
        "vn": "Tôi giảng những ba lần rồi, sao bạn vẫn không hiểu vậy?"
      },
      {
        "zh": "如果你还不明白，就再问问老师吧。",
        "py": "Rúguǒ nǐ hái bù míngbai, jiù zài wènwen lǎoshī ba.",
        "vn": "Nếu bạn vẫn chưa hiểu thì hỏi lại thầy giáo đi."
      }
    ],
    "hanzi": [
      {
        "c": "白",
        "p": "bái",
        "type": "独体字 · Chữ đơn",
        "st": 5,
        "ord": "nét liền, hình ánh sáng",
        "rad": "白 (bạch – trắng)",
        "mean": "trắng; rõ ràng",
        "tip": "Hình tượng ánh sáng trắng chiếu rọi → mở rộng nghĩa RÕ RÀNG, SÁNG TỎ; 明(sáng)+白(rõ) = HIỂU RÕ.",
        "cf": "百 (bǎi – \"trăm\", thêm 1 nét trên 白\")",
        "w": "明白 / 白色 / 白天"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn đọc lại một lần nữa thì sẽ hiểu rõ hơn.",
        "answer": "如果你再读一遍，就会更明白。",
        "answerPy": "Rúguǒ nǐ zài dú yí biàn, jiù huì gèng míngbai.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Vì bài này khó quá, nên tôi nghe thầy giảng ba lần mới hiểu.",
        "answer": "因为这课特别难，所以我听老师讲了三次才明白。",
        "answerPy": "Yīnwèi zhè kè tèbié nán, suǒyǐ wǒ tīng lǎoshī jiǎngle sān cì cái míngbai.",
        "note": "V + 明白 — 明白 là bổ ngữ kết quả: nghe đến chỗ hiểu ra.",
        "pair": "因为……所以……"
      }
    ],
    "colloFull": [
      {
        "zh": "听明白",
        "py": "tīng míngbai",
        "vn": "nghe hiểu"
      },
      {
        "zh": "我明白了",
        "py": "wǒ míngbai le",
        "vn": "tôi hiểu rồi"
      },
      {
        "zh": "讲不明白",
        "py": "jiǎng bù míngbai",
        "vn": "giảng không rõ"
      },
      {
        "zh": "不明白",
        "py": "bù míngbai",
        "vn": "không hiểu"
      },
      {
        "zh": "明白他的意思",
        "py": "míngbai tā de yìsi",
        "vn": "hiểu ý anh ấy"
      }
    ],
    "patterns": [
      {
        "s": "V + 明白",
        "m": "Làm gì đến chỗ hiểu — 明白 là bổ ngữ kết quả"
      },
      {
        "s": "明白 ≈ 懂",
        "m": "明白 nhấn việc vỡ lẽ ra; 懂 nhấn việc nắm được"
      }
    ]
  },
  {
    "n": 10,
    "zh": "锻炼",
    "py": "duànliàn",
    "pos": "Động từ",
    "vn": "tập thể dục",
    "hv": "đoán luyện",
    "em": "🏃",
    "lesson": 2,
    "explain": [
      "Rèn luyện cơ thể thông qua vận động thể chất."
    ],
    "usage": "Động từ, có thể mang tân ngữ 身体: 锻炼身体.",
    "collo": [
      "锻炼身体",
      "去锻炼",
      "锻炼完了"
    ],
    "ex_zh": "我锻炼完了就过去。",
    "ex_py": "Wǒ duànliàn wán le jiù guòqu.",
    "ex_vn": "Mình tập thể dục xong là qua ngay.",
    "exList": [
      {
        "zh": "我锻炼完了就过去。",
        "py": "Wǒ duànliàn wán le jiù guòqu.",
        "vn": "Mình tập thể dục xong là qua ngay."
      },
      {
        "zh": "我每天早上都去公园跑步，锻炼身体。",
        "py": "Wǒ měitiān zǎoshang dōu qù gōngyuán pǎobù, duànliàn shēntǐ.",
        "vn": "Mỗi sáng tôi đều đi công viên chạy bộ, tập thể dục."
      },
      {
        "zh": "为了让自己更健康，他每天都花一个小时去锻炼。",
        "py": "Wèile ràng zìjǐ gèng jiànkāng, tā měitiān dōu huā yí ge xiǎoshí qù duànliàn.",
        "vn": "Để bản thân khỏe mạnh hơn, anh ấy mỗi ngày đều dành một tiếng để tập thể dục."
      }
    ],
    "hanzi": [
      {
        "c": "炼",
        "p": "liàn",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "火 trái → 东 phải",
        "rad": "火 (hỏa – lửa)",
        "mean": "tôi luyện, rèn luyện",
        "tip": "火(lửa) + 东(hướng đông) → dùng LỬA để TÔI LUYỆN kim loại, mở rộng nghĩa RÈN LUYỆN cơ thể.",
        "cf": "练 (liàn – \"luyện tập\", có 纟 thay vì 火\")",
        "w": "锻炼 / 炼习"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần bạn tập thể dục xong là qua nhà tôi.",
        "answer": "只要你锻炼完了就过来我家。",
        "answerPy": "Zhǐyào nǐ duànliàn wán le jiù guòlai wǒ jiā.",
        "note": "只要……就…… diễn tả điều kiện đủ.",
        "pair": "只要……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Vì muốn khỏe mạnh hơn nên anh ấy mỗi ngày đều tập thể dục.",
        "answer": "因为想更健康，所以他每天都锻炼。",
        "answerPy": "Yīnwèi xiǎng gèng jiànkāng, suǒyǐ tā měitiān dōu duànliàn.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả (ôn lại 更 sẽ học ngay bên dưới trong bài này).",
        "pair": "因为……所以……"
      }
    ],
    "colloFull": [
      {
        "zh": "锻炼身体",
        "py": "duànliàn shēntǐ",
        "vn": "rèn luyện sức khoẻ"
      },
      {
        "zh": "去锻炼",
        "py": "qù duànliàn",
        "vn": "đi tập"
      },
      {
        "zh": "每天锻炼",
        "py": "měi tiān duànliàn",
        "vn": "tập mỗi ngày"
      },
      {
        "zh": "锻炼完了",
        "py": "duànliàn wán le",
        "vn": "tập xong rồi"
      },
      {
        "zh": "爱锻炼",
        "py": "ài duànliàn",
        "vn": "thích tập thể dục"
      }
    ],
    "patterns": [
      {
        "s": "锻炼 + 身体",
        "m": "Rèn luyện sức khoẻ — kết hợp cố định"
      },
      {
        "s": "锻 + 炼",
        "m": "Rèn (锻) luyện (炼) — vốn là nghề rèn kim loại"
      }
    ]
  },
  {
    "n": 11,
    "zh": "音乐",
    "py": "yīnyuè",
    "pos": "Danh từ",
    "vn": "âm nhạc",
    "hv": "âm nhạc",
    "em": "🎵",
    "lesson": 3,
    "explain": [
      "Nghệ thuật âm thanh, giai điệu."
    ],
    "usage": "Danh từ; đi cùng động từ 听 (nghe): 听音乐.",
    "collo": [
      "听音乐",
      "音乐会",
      "喜欢音乐"
    ],
    "ex_zh": "那你请她听音乐会吧，她喜欢听音乐。",
    "ex_py": "Nà nǐ qǐng tā tīng yīnyuèhuì ba, tā xǐhuan tīng yīnyuè.",
    "ex_vn": "Vậy bạn mời cô ấy đi nghe hòa nhạc đi, cô ấy thích nghe nhạc mà.",
    "exList": [
      {
        "zh": "那你请她听音乐会吧，她喜欢听音乐。",
        "py": "Nà nǐ qǐng tā tīng yīnyuèhuì ba, tā xǐhuan tīng yīnyuè.",
        "vn": "Vậy bạn mời cô ấy đi nghe hòa nhạc đi, cô ấy thích nghe nhạc mà."
      },
      {
        "zh": "音乐会人太多，买不到票。",
        "py": "Yīnyuèhuì rén tài duō, mǎi bu dào piào.",
        "vn": "Buổi hòa nhạc đông người quá, không mua được vé."
      },
      {
        "zh": "她特别喜欢听音乐。",
        "py": "Tā tèbié xǐhuan tīng yīnyuè.",
        "vn": "Cô ấy đặc biệt thích nghe nhạc."
      }
    ],
    "hanzi": [
      {
        "c": "乐",
        "p": "yuè",
        "type": "独体字 · Chữ đơn",
        "st": 5,
        "ord": "nét liền",
        "rad": "丿(phiệt)",
        "mean": "âm nhạc; vui (lè)",
        "tip": "Chữ tượng hình mô phỏng nhạc cụ cổ (trống trên giá gỗ) → ÂM NHẠC; đọc \"lè\" thì mang nghĩa VUI.",
        "cf": "药 (yào – \"thuốc\", có bộ 艹\")",
        "w": "音乐 / 音乐会 / 快乐 (lè)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì cô ấy thích nghe nhạc nên tôi mời cô ấy đi nghe hòa nhạc.",
        "answer": "因为她喜欢听音乐，所以我请她听音乐会。",
        "answerPy": "Yīnwèi tā xǐhuan tīng yīnyuè, suǒyǐ wǒ qǐng tā tīng yīnyuèhuì.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu buổi hòa nhạc còn vé thì chúng ta mua hai vé đi.",
        "answer": "如果音乐会还有票，我们就买两张吧。",
        "answerPy": "Rúguǒ yīnyuèhuì hái yǒu piào, wǒmen jiù mǎi liǎng zhāng ba.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "听音乐",
        "py": "tīng yīnyuè",
        "vn": "nghe nhạc"
      },
      {
        "zh": "音乐会",
        "py": "yīnyuè huì",
        "vn": "buổi hoà nhạc"
      },
      {
        "zh": "喜欢音乐",
        "py": "xǐhuan yīnyuè",
        "vn": "thích âm nhạc"
      },
      {
        "zh": "音乐很好听",
        "py": "yīnyuè hěn hǎotīng",
        "vn": "nhạc rất hay"
      },
      {
        "zh": "一边听音乐一边看书",
        "py": "yìbiān tīng yīnyuè yìbiān kàn shū",
        "vn": "vừa nghe nhạc vừa đọc sách"
      }
    ],
    "patterns": [
      {
        "s": "听 + 音乐",
        "m": "Nghe nhạc"
      },
      {
        "s": "音乐 + 会",
        "m": "Buổi (会) hoà nhạc (音乐)"
      }
    ]
  },
  {
    "n": 12,
    "zh": "公园",
    "py": "gōngyuán",
    "pos": "Danh từ",
    "vn": "công viên",
    "hv": "công viên",
    "em": "🏞️",
    "lesson": 3,
    "explain": [
      "Khu vực công cộng có cây xanh, dùng để nghỉ ngơi, giải trí."
    ],
    "usage": "Danh từ; đi cùng động từ 去 (đi): 去公园.",
    "collo": [
      "去公园",
      "公园里",
      "公园走走"
    ],
    "ex_zh": "那去公园走走，聊聊天儿吧。",
    "ex_py": "Nà qù gōngyuán zǒuzou, liáoliao tiānr ba.",
    "ex_vn": "Vậy đi công viên dạo chút, tán gẫu đi.",
    "exList": [
      {
        "zh": "那去公园走走，聊聊天儿吧。",
        "py": "Nà qù gōngyuán zǒuzou, liáoliao tiānr ba.",
        "vn": "Vậy đi công viên dạo chút, tán gẫu đi."
      },
      {
        "zh": "公园太大，多累啊。",
        "py": "Gōngyuán tài dà, duō lèi a.",
        "vn": "Công viên to quá, mệt lắm."
      },
      {
        "zh": "我每天早上都去公园跑步，锻炼身体。",
        "py": "Wǒ měitiān zǎoshang dōu qù gōngyuán pǎobù, duànliàn shēntǐ.",
        "vn": "Mỗi sáng tôi đều đi công viên chạy bộ, tập thể dục."
      }
    ],
    "hanzi": [
      {
        "c": "园",
        "p": "yuán",
        "type": "半包围结构 · Bán bao vây",
        "st": 7,
        "ord": "囗 bao ngoài → 元 trong",
        "rad": "囗 (vi – vây quanh)",
        "mean": "vườn, công viên",
        "tip": "囗(hàng rào bao quanh) + 元(khởi đầu, cơ bản) → khu đất được rào lại để trồng trọt/nghỉ ngơi = VƯỜN, CÔNG VIÊN.",
        "cf": "国 (guó – \"quốc gia\", cũng có bộ 囗\")",
        "w": "公园 / 花园"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tuy công viên rất lớn nhưng đi dạo cũng thú vị.",
        "answer": "虽然公园很大，但是走走也很有意思。",
        "answerPy": "Suīrán gōngyuán hěn dà, dànshì zǒuzou yě hěn yǒu yìsi.",
        "note": "虽然……但是…… diễn tả sự tương phản.",
        "pair": "虽然……但是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần trời không mưa thì chúng ta đi công viên dạo chút.",
        "answer": "只要天不下雨，我们就去公园走走。",
        "answerPy": "Zhǐyào tiān bú xiàyǔ, wǒmen jiù qù gōngyuán zǒuzou.",
        "note": "只要……就…… diễn tả điều kiện đủ.",
        "pair": "只要……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "去公园",
        "py": "qù gōngyuán",
        "vn": "đi công viên"
      },
      {
        "zh": "公园里",
        "py": "gōngyuán li",
        "vn": "trong công viên"
      },
      {
        "zh": "在公园走走",
        "py": "zài gōngyuán zǒuzǒu",
        "vn": "đi dạo trong công viên"
      },
      {
        "zh": "公园很大",
        "py": "gōngyuán hěn dà",
        "vn": "công viên rất rộng"
      },
      {
        "zh": "家附近的公园",
        "py": "jiā fùjìn de gōngyuán",
        "vn": "công viên gần nhà"
      }
    ],
    "patterns": [
      {
        "s": "在 + 公园 + 里",
        "m": "Trong công viên"
      },
      {
        "s": "公 + 园",
        "m": "Vườn (园) công cộng (公)"
      }
    ]
  },
  {
    "n": 13,
    "zh": "聊天(儿)",
    "py": "liáotiān(r)",
    "pos": "Động từ",
    "vn": "tán gẫu",
    "hv": "liêu thiên nhi",
    "em": "💬",
    "lesson": 3,
    "explain": [
      "Nói chuyện phiếm, trò chuyện thoải mái không có chủ đề cố định."
    ],
    "usage": "Động từ ly hợp; thường đi cùng 跟/和 + người: 跟朋友聊天儿.",
    "collo": [
      "跟朋友聊天儿",
      "聊聊天儿",
      "正在聊天儿"
    ],
    "ex_zh": "那去公园走走，聊聊天儿吧。",
    "ex_py": "Nà qù gōngyuán zǒuzou, liáoliao tiānr ba.",
    "ex_vn": "Vậy đi công viên dạo chút, tán gẫu đi.",
    "exList": [
      {
        "zh": "那去公园走走，聊聊天儿吧。",
        "py": "Nà qù gōngyuán zǒuzou, liáoliao tiānr ba.",
        "vn": "Vậy đi công viên dạo chút, tán gẫu đi."
      },
      {
        "zh": "刚才还在这儿跟我们聊天儿呢。",
        "py": "Gāngcái hái zài zhèr gēn wǒmen liáotiānr ne.",
        "vn": "Lúc nãy còn ở đây tán gẫu với chúng tôi mà."
      },
      {
        "zh": "我听不懂汉语，那跟我聊聊天儿吧。",
        "py": "Wǒ tīng bu dǒng Hànyǔ, nà gēn wǒ liáoliao tiānr ba.",
        "vn": "Tôi không nghe hiểu tiếng Trung, vậy tán gẫu với tôi đi."
      }
    ],
    "hanzi": [
      {
        "c": "聊",
        "p": "liáo",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "耳 trái → 卯 phải",
        "rad": "耳 (nhĩ – tai)",
        "mean": "trò chuyện, tán gẫu",
        "tip": "耳(tai, lắng nghe) + 卯(âm mão) → dùng TAI lắng nghe nhau trò chuyện thoải mái = TÁN GẪU.",
        "cf": "柳 (liǔ – \"cây liễu\", có bộ 木\")",
        "w": "聊天儿 / 聊聊"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn nghe không hiểu tiếng Trung thì cứ tán gẫu với tôi là được.",
        "answer": "如果你听不懂汉语，就跟我聊聊天儿吧。",
        "answerPy": "Rúguǒ nǐ tīng bu dǒng Hànyǔ, jiù gēn wǒ liáoliao tiānr ba.",
        "note": "聊天儿 là từ ly hợp: 聊了半天天儿.",
        "pair": "如果……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Cô bé đó vừa thích nói chuyện với bà, vừa thích nghe bà kể chuyện.",
        "answer": "那个小女孩儿又喜欢跟奶奶聊天儿，又喜欢听奶奶讲故事。",
        "answerPy": "Nàge xiǎo nǚháir yòu xǐhuan gēn nǎinai liáotiānr, yòu xǐhuan tīng nǎinai jiǎng gùshi.",
        "note": "讲故事 — 讲 dùng cho việc kể, giảng có nội dung.",
        "pair": "又……又……"
      }
    ],
    "colloFull": [
      {
        "zh": "跟朋友聊天儿",
        "py": "gēn péngyou liáo tiān ér",
        "vn": "tán gẫu với bạn"
      },
      {
        "zh": "聊聊天儿",
        "py": "liáoliáo tiān ér",
        "vn": "trò chuyện chút"
      },
      {
        "zh": "正在聊天儿",
        "py": "zhèngzài liáo tiān ér",
        "vn": "đang nói chuyện"
      },
      {
        "zh": "聊了半天天儿",
        "py": "liáo le bàn tiāntiān ér",
        "vn": "nói chuyện cả buổi"
      },
      {
        "zh": "喜欢聊天儿",
        "py": "xǐhuan liáo tiān ér",
        "vn": "thích trò chuyện"
      }
    ],
    "patterns": [
      {
        "s": "跟 + ai + 聊天儿",
        "m": "Trò chuyện với ai"
      },
      {
        "s": "聊 + 了 + thời lượng + 天儿",
        "m": "聊天儿 là từ ly hợp"
      }
    ]
  },
  {
    "n": 14,
    "zh": "睡着",
    "py": "shuìzháo",
    "pos": "Động từ",
    "vn": "ngủ được",
    "hv": "thụy trước",
    "em": "😴",
    "lesson": 4,
    "explain": [
      "Chìm vào giấc ngủ thành công; thường dùng ở dạng phủ định 睡不着 (không ngủ được)."
    ],
    "usage": "Bổ ngữ khả năng: 睡+得/不+着.",
    "collo": [
      "睡不着",
      "睡不着觉",
      "睡得着"
    ],
    "ex_zh": "你不是说晚上睡不着觉吗？",
    "ex_py": "Nǐ bú shì shuō wǎnshang shuì bu zháo jiào ma?",
    "ex_vn": "Chẳng phải anh nói buổi tối ngủ không được sao?",
    "exList": [
      {
        "zh": "你不是说晚上睡不着觉吗？",
        "py": "Nǐ bú shì shuō wǎnshang shuì bu zháo jiào ma?",
        "vn": "Chẳng phải anh nói buổi tối ngủ không được sao?"
      },
      {
        "zh": "我刚到北京，晚上总是睡不着。",
        "py": "Wǒ gāng dào Běijīng, wǎnshang zǒngshì shuì bu zháo.",
        "vn": "Tôi vừa đến Bắc Kinh, buổi tối cứ ngủ không được."
      },
      {
        "zh": "我睡不着的时候喜欢看电视。",
        "py": "Wǒ shuì bu zháo de shíhou xǐhuan kàn diànshì.",
        "vn": "Lúc tôi ngủ không được thì thích xem tivi."
      }
    ],
    "hanzi": [
      {
        "c": "着",
        "p": "zháo",
        "type": "上下结构 · Trên-dưới",
        "st": 11,
        "ord": "羊(biến thể) trên → 目 dưới",
        "rad": "目 (mục – mắt)",
        "mean": "đạt được, trúng",
        "tip": "Khi đọc \"zháo\", 着 mang nghĩa ĐẠT ĐƯỢC kết quả mong muốn — 睡着 = đạt được trạng thái NGỦ.",
        "cf": "着 (zhe – \"đang\", cùng chữ nhưng khác âm và nghĩa\")",
        "w": "睡着 / 找着 / 着急"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn chẳng phải nói tối qua ngủ không được sao? Vậy hôm nay nghỉ sớm một chút đi.",
        "answer": "你不是说昨晚睡不着觉吗？那今天就早点儿休息吧。",
        "answerPy": "Nǐ bú shì shuō zuówǎn shuì bu zháo jiào ma? Nà jīntiān jiù zǎo diǎnr xiūxi ba.",
        "note": "睡不着 — bổ ngữ khả năng phủ định, khác 不睡觉.",
        "pair": "……吗？那……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần uống một ly sữa nóng là bạn sẽ ngủ ngon hơn.",
        "answer": "只要喝杯热牛奶，你就可以睡得更好。",
        "answerPy": "Zhǐyào hē bēi rè niúnǎi, nǐ jiù kěyǐ shuì de gèng hǎo.",
        "note": "更 dùng khi so với tình trạng đã có.",
        "pair": "只要……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "睡不着",
        "py": "shuì bù zhe",
        "vn": "không ngủ được"
      },
      {
        "zh": "睡着了",
        "py": "shuìzháo le",
        "vn": "ngủ thiếp đi rồi"
      },
      {
        "zh": "睡得着",
        "py": "shuì de zhe",
        "vn": "ngủ được"
      },
      {
        "zh": "很快就睡着了",
        "py": "hěn kuài jiù shuìzháo le",
        "vn": "nhanh chóng ngủ thiếp"
      },
      {
        "zh": "昨晚睡不着",
        "py": "zuó wǎn shuì bù zhe",
        "vn": "tối qua mất ngủ"
      }
    ],
    "patterns": [
      {
        "s": "睡 + 得 / 不 + 着",
        "m": "Ngủ được / không ngủ được — bổ ngữ khả năng"
      },
      {
        "s": "睡着 (zháo, ngủ thiếp đi) ≠ 睡觉 (đi ngủ)"
      }
    ]
  },
  {
    "n": 15,
    "zh": "更",
    "py": "gèng",
    "pos": "Phó từ",
    "vn": "càng, hơn nữa",
    "hv": "cánh",
    "em": "📊",
    "lesson": 4,
    "explain": [
      "Diễn tả mức độ tăng thêm so với một mức đã có."
    ],
    "usage": "Phó từ, đứng trước tính từ/động từ: 更 + Adj/V (更好, 更喜欢).",
    "collo": [
      "更好",
      "更漂亮",
      "更喜欢"
    ],
    "ex_zh": "你还是喝杯牛奶吧，可以睡得更好些。",
    "ex_py": "Nǐ háishi hē bēi niúnǎi ba, kěyǐ shuì de gèng hǎo xiē.",
    "ex_vn": "Anh nên uống ly sữa thì hơn, ngủ sẽ ngon hơn.",
    "exList": [
      {
        "zh": "你还是喝杯牛奶吧，可以睡得更好些。",
        "py": "Nǐ háishi hē bēi niúnǎi ba, kěyǐ shuì de gèng hǎo xiē.",
        "vn": "Anh nên uống ly sữa thì hơn, ngủ sẽ ngon hơn."
      },
      {
        "zh": "你女儿越来越漂亮了！现在更漂亮。",
        "py": "Nǐ nǚ'ér yuè lái yuè piàoliang le! Xiànzài gèng piàoliang.",
        "vn": "Con gái bạn ngày càng xinh! Bây giờ càng xinh hơn."
      },
      {
        "zh": "为了让自己更健康，他每天都去锻炼。",
        "py": "Wèile ràng zìjǐ gèng jiànkāng, tā měitiān dōu qù duànliàn.",
        "vn": "Để bản thân khỏe mạnh hơn, anh ấy mỗi ngày đều đi tập thể dục."
      }
    ],
    "hanzi": [
      {
        "c": "更",
        "p": "gèng",
        "type": "上下结构 · Trên-dưới",
        "st": 7,
        "ord": "一+日 trên → 乂+丨 dưới",
        "rad": "曰 (viết)",
        "mean": "càng, hơn nữa; canh (giờ)",
        "tip": "Chữ cổ vốn chỉ việc \"thay đổi, tiếp diễn\" (như canh giờ đêm) → mở rộng nghĩa \"tiếp tục tăng thêm\" = CÀNG, HƠN NỮA.",
        "cf": "硬 (yìng – \"cứng\", có phần giống bên phải\")",
        "w": "更好 / 更漂亮 / 更喜欢"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn tập thể dục thường xuyên thì sẽ càng khỏe mạnh hơn.",
        "answer": "如果你常常锻炼，就会更健康。",
        "answerPy": "Rúguǒ nǐ chángcháng duànliàn, jiù huì gèng jiànkāng.",
        "note": "如果……就…… diễn tả giả thiết — kết quả (ôn lại 锻炼 vừa học trong bài này).",
        "pair": "如果……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm nay cô ấy mặc chiếc váy đó trông càng xinh hơn hôm qua.",
        "answer": "她今天穿那条裙子，比昨天更漂亮了。",
        "answerPy": "Tā jīntiān chuān nà tiáo qúnzi, bǐ zuótiān gèng piàoliang le.",
        "note": "裙子 là từ bài 5, dùng lượng từ 条.",
        "pair": "比……更……"
      }
    ],
    "colloFull": [
      {
        "zh": "更好",
        "py": "gèng hǎo",
        "vn": "tốt hơn"
      },
      {
        "zh": "更漂亮",
        "py": "gèng piàoliang",
        "vn": "đẹp hơn"
      },
      {
        "zh": "更喜欢",
        "py": "gèng xǐhuan",
        "vn": "thích hơn"
      },
      {
        "zh": "更重要",
        "py": "gèng zhòngyào",
        "vn": "quan trọng hơn"
      },
      {
        "zh": "比以前更好",
        "py": "bǐ yǐqián gèng hǎo",
        "vn": "tốt hơn trước"
      }
    ],
    "patterns": [
      {
        "s": "更 + Adj",
        "m": "Càng, hơn — dùng khi so với cái đã nói"
      },
      {
        "s": "更 (hơn cái đã có) ≠ 最 (nhất)"
      }
    ]
  }
];

const wuData = [
  {img:'👓',label:'眼镜',py:'yǎnjìng',letter:'A'},
  {img:'🎵',label:'音乐',py:'yīnyuè',letter:'B'},
  {img:'🏞️',label:'公园',py:'gōngyuán',letter:'C'},
  {img:'💬',label:'聊天儿',py:'liáotiānr',letter:'D'},
  {img:'🏃',label:'锻炼',py:'duànliàn',letter:'E'},
  {img:'🤝',label:'帮忙',py:'bāngmáng',letter:'F'},
];

var dialogData = [
  {scene:'在客厅 · Trong phòng khách (buổi sáng)',
   preQuiz:[
     {q:'周明找不到什么？',opts:['眼镜','手机','钥匙'],ans:0},
     {q:'周太太建议周明去哪儿找？',opts:['房间','厨房','客厅'],ans:0},
     {q:'最后谁去帮周明找眼镜？',opts:['周太太','邻居','儿子'],ans:0},
   ],
   lines:[
     {sp:0,zh:'我的眼镜呢？怎么突然找不到了？你看见了吗？',py:'Wǒ de yǎnjìng ne? Zěnme tūrán zhǎo bu dào le? Nǐ kànjiàn le ma?',vn:'Kính của tôi đâu rồi? Sao đột nhiên lại không tìm thấy? Em có nhìn thấy không?'},
     {sp:1,zh:'我没看见啊。',py:'Wǒ méi kànjiàn a.',vn:'Em không thấy đâu.'},
     {sp:0,zh:'我离不开眼镜，没有眼镜，我一个字也看不清楚。',py:'Wǒ lí bu kāi yǎnjìng, méiyǒu yǎnjìng, wǒ yí ge zì yě kàn bu qīngchu.',vn:'Anh không thể rời kính được, không có kính, anh một chữ cũng không nhìn rõ.'},
     {sp:1,zh:'你去房间找找，是不是刚才放在桌子上了？',py:'Nǐ qù fángjiān zhǎozhao, shì bu shì gāngcái fàng zài zhuōzi shang le?',vn:'Anh vào phòng tìm thử xem, có phải lúc nãy để trên bàn không?'},
     {sp:0,zh:'我怎么看得到啊？你快过来帮忙啊。',py:'Wǒ zěnme kàn de dào a? Nǐ kuài guòlai bāng máng a.',vn:'Anh làm sao nhìn thấy được? Em mau lại đây giúp anh đi.'},
     {sp:1,zh:'好吧，我帮你去找找。',py:'Hǎo ba, wǒ bāng nǐ qù zhǎozhao.',vn:'Được rồi, em giúp anh tìm thử.'},
   ]},
  {scene:'在打电话 · Nói chuyện qua điện thoại',
   preQuiz:[
     {q:'同学的作业做完了吗？',opts:['没做完，题特别难','已经做完了','忘记做了'],ans:0},
     {q:'儿子建议同学怎么办？',opts:['来他家，他讲给她听','在电话里讲','明天再说'],ans:0},
     {q:'同学什么时候过去？',opts:['锻炼完了就过去','马上过去','明天过去'],ans:0},
   ],
   lines:[
     {sp:0,zh:'今天的作业你做完了吗？',py:'Jīntiān de zuòyè nǐ zuòwán le ma?',vn:'Bài tập hôm nay bạn làm xong chưa?'},
     {sp:1,zh:'刚做完，你呢？',py:'Gāng zuòwán, nǐ ne?',vn:'Vừa xong xong, còn bạn thì sao?'},
     {sp:0,zh:'今天这些题特别难，我看不懂，不会做，你能帮我吗？',py:'Jīntiān zhèxiē tí tèbié nán, wǒ kàn bu dǒng, bú huì zuò, nǐ néng bāng wǒ ma?',vn:'Mấy bài hôm nay khó quá, mình không hiểu, không làm được, bạn giúp mình được không?'},
     {sp:1,zh:'电话里讲不明白，你来我家吧，我给你讲讲。',py:'Diànhuà li jiǎng bu míngbai, nǐ lái wǒ jiā ba, wǒ gěi nǐ jiǎngjiang.',vn:'Nói qua điện thoại không giải thích rõ được, bạn đến nhà mình đi, mình giảng cho bạn.'},
     {sp:0,zh:'好啊，我锻炼完了就过去。',py:'Hǎo a, wǒ duànliàn wán le jiù guòqu.',vn:'Được đấy, mình tập thể dục xong là qua ngay.'},
   ]},
  {scene:'在休息室 · Trong phòng giải lao',
   preQuiz:[
     {q:'小刚为什么不高兴？',opts:['找不到好饭馆儿','没有钱','小丽不理他'],ans:0},
     {q:'音乐会为什么不能去？',opts:['买不到票','太贵了','小丽不喜欢'],ans:0},
     {q:'小刚觉得去公园怎么样？',opts:['公园太大，很累','很好的主意','没有意见'],ans:0},
   ],
   lines:[
     {sp:1,zh:'你怎么有点儿不高兴？',py:'Nǐ zěnme yǒudiǎnr bù gāoxìng?',vn:'Sao bạn có vẻ không vui vậy?'},
     {sp:0,zh:'我想请小丽吃饭，但是找不到好饭馆儿。',py:'Wǒ xiǎng qǐng Xiǎolì chī fàn, dànshì zhǎo bu dào hǎo fànguǎnr.',vn:'Tôi muốn mời Tiểu Lệ đi ăn, nhưng không tìm được quán ngon.'},
     {sp:1,zh:'那你请她听音乐会吧，她喜欢听音乐。',py:'Nà nǐ qǐng tā tīng yīnyuèhuì ba, tā xǐhuan tīng yīnyuè.',vn:'Vậy bạn mời cô ấy đi nghe hòa nhạc đi, cô ấy thích nghe nhạc mà.'},
     {sp:0,zh:'音乐会人太多，买不到票。',py:'Yīnyuèhuì rén tài duō, mǎi bu dào piào.',vn:'Buổi hòa nhạc đông người quá, không mua được vé.'},
     {sp:1,zh:'那去公园走走，聊聊天儿吧。',py:'Nà qù gōngyuán zǒuzou, liáoliao tiānr ba.',vn:'Vậy đi công viên dạo chút, tán gẫu đi.'},
     {sp:0,zh:'公园太大，多累啊。',py:'Gōngyuán tài dà, duō lèi a.',vn:'Công viên to quá, mệt lắm.'},
   ]},
  {scene:'在客厅 · Trong phòng khách (buổi tối)',
   preQuiz:[
     {q:'周明晚上有什么问题？',opts:['睡不着觉','头疼','感冒了'],ans:0},
     {q:'周太太建议周明怎么办？',opts:['喝杯牛奶','喝杯咖啡','去公园走走'],ans:0},
     {q:'牛奶买了吗？',opts:['还没买','已经买了','周明去买'],ans:0},
   ],
   lines:[
     {sp:1,zh:'你怎么还喝咖啡？',py:'Nǐ zěnme hái hē kāfēi?',vn:'Sao anh vẫn còn uống cà phê vậy?'},
     {sp:0,zh:'怎么了？',py:'Zěnme le?',vn:'Sao thế?'},
     {sp:1,zh:'你不是说晚上睡不着觉吗？',py:'Nǐ bú shì shuō wǎnshang shuì bu zháo jiào ma?',vn:'Chẳng phải anh nói buổi tối ngủ không được sao?'},
     {sp:0,zh:'没事，我只喝一杯。',py:'Méi shì, wǒ zhǐ hē yì bēi.',vn:'Không sao đâu, anh chỉ uống một ly thôi.'},
     {sp:1,zh:'你还是喝杯牛奶吧，可以睡得更好些。',py:'Nǐ háishi hē bēi niúnǎi ba, kěyǐ shuì de gèng hǎo xiē.',vn:'Anh nên uống ly sữa thì hơn, ngủ sẽ ngon hơn.'},
     {sp:0,zh:'好吧，牛奶呢？',py:'Hǎo ba, niúnǎi ne?',vn:'Được rồi, sữa đâu?'},
     {sp:1,zh:'还没买呢。',py:'Hái méi mǎi ne.',vn:'Chưa mua đâu.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 1 · GHÉP TỪ (Collocation)
// ══════════════════════════════════════════
var matchData = [
  {left:'每天早上去公园', right:'锻炼身体'},
  {left:'周末经常跟朋友', right:'聊天儿'},
  {left:'晚上喝了咖啡，我', right:'睡不着'},
  {left:'没有眼镜，我', right:'看不清楚'},
  {left:'她做饭的时候喜欢听', right:'音乐'},
  {left:'东西太多了，快来', right:'帮忙'},
  {left:'这个问题老师', right:'讲得很明白'},
];

// ══════════════════════════════════════════
// PHẦN 3a · ĐIỀN TỪ
// ══════════════════════════════════════════
var fillData = [
  {pre:'A：桌子上的苹果', blank:'呢', post:'？B：弟弟刚才吃了。', hint:'(… đâu rồi?)', ans:'呢', exp:'Danh từ + 呢？= … đâu rồi? dùng khi đang tìm một đồ vật; không cần thêm 在哪儿 hay 吗.'},
  {pre:'A：你身体这么好，经常运动吗？B：对，我每天下班以后都', blank:'锻炼', post:'一个小时。', hint:'(tập thể dục)', ans:'锻炼', exp:'锻炼 = rèn luyện, tập thể dục; thời lượng 一个小时 đứng sau động từ (ôn HSK2).'},
  {pre:'', blank:'刚才', post:'我没听清楚，你能再说一次吗？', hint:'(lúc nãy)', ans:'刚才', exp:'刚才 = lúc nãy (từ chỉ thời gian), đứng đầu câu hoặc sau chủ ngữ và đi được với 没.'},
  {pre:'这本书上的字太小了，没有眼镜我看不', blank:'清楚', post:'。', hint:'(rõ)', ans:'清楚', exp:'看不清楚 = không thể nhìn rõ: động từ + 不 + bổ ngữ là bổ ngữ khả năng phủ định.'},
  {pre:'后天就要比赛了，我有点儿着急，一直睡不', blank:'着', post:'。', hint:'(chìm vào giấc ngủ)', ans:'着', exp:'睡不着 = không ngủ được, 着 đọc zháo; khác 着 (zhe) trong V着 (HSK2); ôn 就要……了.'},
  {pre:'A：老师给的题这么多，今天晚上你做得', blank:'完', post:'吗？B：做得完，不太难。', hint:'(xong)', ans:'完', exp:'做得完 = làm xong được; hỏi bằng V得C吗, trả lời lặp lại 做得完 / 做不完.'},
  {pre:'早上天气还很好，下午', blank:'突然', post:'下雨了，公园里的人都走了。', hint:'(bỗng nhiên)', ans:'突然', exp:'突然 = bỗng nhiên, việc xảy ra không ngờ, đứng trước động từ.'},
  {pre:'这家饭馆的鱼', blank:'特别', post:'好吃，我们下次再来吧。', hint:'(cực kỳ, đặc biệt)', ans:'特别', exp:'特别 + tính từ = cực kỳ …, mạnh hơn 很; 再 = lần sau lại (việc chưa xảy ra).'},
  {pre:'A：你的汉语说得比我好。B：哪儿啊，小丽说得', blank:'更', post:'好。', hint:'(càng, còn … hơn)', ans:'更', exp:'更 + tính từ = còn … hơn (so với điều vừa nói); ôn 比 + bổ ngữ trạng thái (HSK2).'},
  {pre:'A：这张桌子你一个人搬得了吗？B：搬不了，你能过来', blank:'帮忙', post:'吗？', hint:'(giúp một tay)', ans:'帮忙', exp:'帮忙 = giúp một tay, không mang tân ngữ người phía sau (không nói 帮忙我, nói 帮我).'},
  {pre:'老师又讲了一次，这次我听', blank:'明白', post:'了。', hint:'(hiểu rõ)', ans:'明白', exp:'听明白 = nghe hiểu rõ; ôn 又 + V + 了 (bài 4) cho việc lặp lại đã xảy ra.'},
  {pre:'A：这个题我不会做。B：没关系，我给你', blank:'讲', post:'一下。', hint:'(giảng, giải thích)', ans:'讲', exp:'给 + người + 讲 = giảng cho ai nghe; 一下 sau động từ làm câu nhẹ nhàng hơn.'},
  {pre:'他', blank:'离开', post:'北京已经三年了，但是还经常给那儿的朋友打电话。', hint:'(rời khỏi)', ans:'离开', exp:'离开 + nơi chốn = rời khỏi; 已经 … 了 nói thời gian đã trôi qua.'},
  {pre:'A：我们去吃饭吧？B：不了，我', blank:'刚', post:'吃完饭，你们去吧。', hint:'(vừa mới)', ans:'刚', exp:'刚 là phó từ, đứng ngay trước động từ: 刚吃完饭 = vừa ăn xong; 刚才 (lúc nãy) là danh từ thời gian, có thể đứng đầu câu.'}
];

// ══════════════════════════════════════════
// PHẦN 3b · SẮP XẾP
// ══════════════════════════════════════════
var sortData = [
  {words:['晚上','我们','在','宾馆','旁边','的','公园','里','聊天儿','。'], ans:'晚上我们在宾馆旁边的公园里聊天儿。', audio:'晚上我们在宾馆旁边的公园里聊天儿。'},
  {words:['虽然','天气','很','冷','，','但是','爸爸','每天','早上','都','去','跑步','。'], ans:'虽然天气很冷，但是爸爸每天早上都去跑步。', audio:'虽然天气很冷，但是爸爸每天早上都去跑步。'},
  {words:['爸爸','的','报纸','呢','？','我','刚才','还','在','桌子上','看见','了','。'], ans:'爸爸的报纸呢？我刚才还在桌子上看见了。', audio:'爸爸的报纸呢？我刚才还在桌子上看见了。'},
  {words:['这么','多','菜','，','我们','两个','人','吃','得','完','吗','？'], ans:'这么多菜，我们两个人吃得完吗？', audio:'这么多菜，我们两个人吃得完吗？'},
  {words:['电影','还','没','完','，','他','怎么','突然','离开','了','？'], ans:'电影还没完，他怎么突然离开了？', audio:'电影还没完，他怎么突然离开了？'},
  {words:['听','着','音乐','，','我','很','快','就','睡着','了','。'], ans:'听着音乐，我很快就睡着了。', audio:'听着音乐，我很快就睡着了。'},
  {words:['你','在','说','什么','？','电话','里','我','听','不','见','。'], ans:'你在说什么？电话里我听不见。', audio:'你在说什么？电话里我听不见。'},
];

// ══════════════════════════════════════════
// PHẦN 3c · SỬA LỖI SAI
// ══════════════════════════════════════════
var errorFixData = [
  {wrong:'黑色的字我看清楚不。',
   opts:['黑色的字我不看清楚。','黑色的字我看不清楚。','黑色的字我没看得清楚。','黑色的字我清楚不看。'], ans:1,
   exp:'Bổ ngữ khả năng phủ định: động từ + 不 + bổ ngữ (看不清楚); 不 không đứng trước động từ, không dùng 没 với 得.'},
  {wrong:'我没吃饭刚才，现在有点儿饿。',
   opts:['我刚才没吃了饭，现在有点儿饿。','我没刚才吃饭，现在有点儿饿。','我刚才没有吃饭了，现在有点儿饿。','刚才我没吃饭，现在有点儿饿。'], ans:3,
   exp:'刚才 (lúc nãy) đứng đầu câu hoặc ngay sau chủ ngữ, trước 没 — không đặt cuối câu như tiếng Việt; 没 không đi với 了.'},
  {wrong:'电影里的人说得这么快，你听懂得吗？',
   opts:['电影里的人说得这么快，你听得懂吗？','电影里的人说得这么快，你得听懂吗？','电影里的人说得这么快，你听得懂不懂吗？','电影里的人说得这么快，你听不得懂吗？'], ans:0,
   exp:'Bổ ngữ khả năng: 得 đứng giữa động từ và bổ ngữ (听得懂); câu hỏi chính phản (听得懂听不懂) thì không thêm 吗.'},
  {wrong:'我们的小狗在哪儿吗？',
   opts:['我们的小狗哪儿呢吗？','我们的小狗是在哪儿吗？','我们的小狗呢？','我们的小狗呢吗？'], ans:2,
   exp:'Hỏi đồ vật / con vật đang tìm: danh từ + 呢？; câu đã có từ để hỏi (哪儿) hay 呢 thì không thêm 吗.'},
  {wrong:'我找手机不到了。',
   opts:['我不找到手机了。','我没找得到手机了。','我找到不手机了。','我找不到手机了。'], ans:3,
   exp:'找不到 phải đi liền nhau, tân ngữ 手机 đứng SAU cả cụm: 找不到手机.'},
  {wrong:'这家的面包比那家很好吃。',
   opts:['这家的面包比那家特别好吃。','这家的面包比那家更好吃。','这家的面包比那家是好吃。','这家的面包好吃比那家。'], ans:1,
   exp:'Câu 比 không dùng 很 / 特别 / 是 trước tính từ; muốn nhấn mạnh thì dùng 更 (ôn 比, HSK2).'},
  {wrong:'你能帮忙我搬桌子吗？',
   opts:['你能搬桌子帮我吗？','你能帮我搬桌子吗？','你帮我能搬桌子吗？','你能帮我桌子搬吗？'], ans:1,
   exp:'帮 + người + việc: 帮我搬桌子; 帮忙 không mang tân ngữ người; 能 đứng trước 帮.'},
  {wrong:'昨天晚上太热了，十二点我还不睡着。',
   opts:['昨天晚上太热了，十二点我还睡没着。','昨天晚上太热了，十二点我还没睡着了。','昨天晚上太热了，十二点我还不睡得着。','昨天晚上太热了，十二点我还没睡着。'], ans:3,
   exp:'Việc đã qua chưa xảy ra: 还没 + 睡着; 不 không đứng trước 睡着, 没 không đi với 了.'},
  {wrong:'他刚才来北京一个月。',
   opts:['他刚来北京一个月。','刚他来北京一个月。','他刚才来了北京一个月。','他来北京一个月刚。'], ans:0,
   exp:'Mới đến được một tháng dùng 刚 + động từ; 刚才 chỉ “lúc nãy” (vài phút trước) nên không đi với 一个月, và 刚 phải đứng trước động từ.'}
];

// ══════════════════════════════════════════
// LUYỆN NÓI
// ══════════════════════════════════════════
var speakingData = {
  mode: 'ai-speak',
  intro: 'Mỗi câu là một tình huống thật, trả lời về chính bạn bằng từ và mẫu câu của Bài 6 (bổ ngữ khả năng V + 得/不 + bổ ngữ, danh từ + 呢？, 刚才). Bấm 🎙️ rồi nói bằng tiếng Trung — AI sẽ nghe, ghi lại câu bạn nói và chấm theo Nội dung · Mẫu câu · Từ vựng · Độ trôi chảy. Tự trả lời trước rồi mới mở “Câu mẫu” để đối chiếu.',
  tasks: [
    {
      situation: 'Sau giờ học, cô giáo hỏi bạn nghe giảng có hiểu không.',
      q_zh: '老师讲的汉语你都听得懂吗？',
      q_py: 'Lǎoshī jiǎng de Hànyǔ nǐ dōu tīng de dǒng ma?',
      q_vn: 'Tiếng Hán cô giảng em đều nghe hiểu chứ?',
      grammar: { label: 'Bổ ngữ khả năng: V + 得/不 + bổ ngữ', any: ['得懂', '不懂', '得清楚', '不清楚', '得明白', '不明白'] },
      need: [
        { label: 'Nói nghe hiểu được hay không', any: ['听得懂', '听不懂', '明白', '清楚'] },
        { label: 'Nói khi nào còn khó', any: ['快', '生词', '时候', '汉字'] }
      ],
      bonus: { label: 'Nói bạn sẽ làm gì để hiểu hơn', any: ['问', '复习', '再听'] },
      vocab: ['讲', '清楚', '明白'],
      minLen: 18,
      sample: '老师讲得很清楚，我都听得懂。但是同学说得快的时候，我还听不明白。',
      sample_py: 'Lǎoshī jiǎng de hěn qīngchu, wǒ dōu tīng de dǒng. Dànshì tóngxué shuō de kuài de shíhou, wǒ hái tīng bu míngbai.',
      sample_vn: 'Cô giảng rất rõ, em đều nghe hiểu. Nhưng lúc các bạn nói nhanh thì em vẫn nghe chưa hiểu.',
      tip: '得 / 不 đứng giữa động từ và bổ ngữ: 听得懂 / 听不懂 — không nói 听懂不.'
    },
    {
      situation: 'Sắp đi làm, bạn không thấy điện thoại đâu. Bạn hỏi người nhà.',
      q_zh: '你要去上班了，但是找不到手机，你会怎么问家里人？',
      q_py: 'Nǐ yào qù shàngbān le, dànshì zhǎo bu dào shǒujī, nǐ huì zěnme wèn jiā li rén?',
      q_vn: 'Bạn sắp đi làm mà không tìm thấy điện thoại, bạn sẽ hỏi người nhà thế nào?',
      grammar: { label: 'Danh từ + 呢？(… đâu rồi?)', any: ['呢'] },
      need: [
        { label: 'Hỏi đồ vật đâu rồi', any: ['呢', '哪儿'] },
        { label: 'Nói lúc nãy còn dùng / để ở đâu', any: ['刚才', '桌子', '房间', '用'] }
      ],
      bonus: { label: 'Nhờ người nhà giúp', any: ['帮', '帮忙', '打'] },
      vocab: ['刚才', '突然', '帮忙'],
      minLen: 16,
      sample: '妈妈，我的手机呢？刚才我还在用，怎么突然找不到了？你帮我打一下我的电话吧。',
      sample_py: 'Māma, wǒ de shǒujī ne? Gāngcái wǒ hái zài yòng, zěnme tūrán zhǎo bu dào le? Nǐ bāng wǒ dǎ yíxià wǒ de diànhuà ba.',
      sample_vn: 'Mẹ ơi, điện thoại của con đâu rồi? Lúc nãy con còn đang dùng, sao tự nhiên không thấy nữa? Mẹ gọi giúp con vào số của con nhé.',
      tip: 'Chỉ cần “danh từ + 呢？” là đủ nghĩa “… đâu rồi?”: 我的手机呢？'
    },
    {
      situation: 'Bạn thân gọi lại và hỏi vì sao lúc nãy bạn không nghe máy.',
      q_zh: '刚才我给你打电话，你怎么没接？',
      q_py: 'Gāngcái wǒ gěi nǐ dǎ diànhuà, nǐ zěnme méi jiē?',
      q_vn: 'Lúc nãy mình gọi cho cậu, sao cậu không nghe máy?',
      grammar: { label: '刚才 (lúc nãy)', any: ['刚才'] },
      need: [
        { label: 'Nói lúc nãy bạn đang làm gì', any: ['锻炼', '跑步', '洗', '睡', '上课', '公园'] },
        { label: 'Nói bây giờ bạn đang ở đâu / làm xong chưa', any: ['现在', '到家', '完'] }
      ],
      bonus: { label: 'Hỏi lại bạn ấy có việc gì', any: ['什么事情', '怎么了'] },
      vocab: ['刚才', '锻炼', '公园'],
      minLen: 16,
      sample: '对不起，刚才我在公园锻炼，没带手机。现在我已经到家了，你有什么事情吗？',
      sample_py: 'Duìbuqǐ, gāngcái wǒ zài gōngyuán duànliàn, méi dài shǒujī. Xiànzài wǒ yǐjīng dào jiā le, nǐ yǒu shénme shìqing ma?',
      sample_vn: 'Xin lỗi, lúc nãy mình đang tập ở công viên, không mang điện thoại. Giờ mình về đến nhà rồi, cậu có việc gì thế?',
      tip: '刚才 = lúc nãy, đứng đầu câu hoặc sau chủ ngữ và đi được với 没: 刚才没接 — không đặt 刚才 ở cuối câu.'
    },
    {
      situation: 'Bạn cùng phòng hỏi buổi tối bạn có dễ ngủ không.',
      q_zh: '你晚上睡得着吗？睡不着的时候你做什么？',
      q_py: 'Nǐ wǎnshang shuì de zháo ma? Shuì bu zháo de shíhou nǐ zuò shénme?',
      q_vn: 'Buổi tối cậu có ngủ được không? Lúc không ngủ được cậu làm gì?',
      grammar: { label: '睡得着 / 睡不着 (bổ ngữ khả năng)', any: ['睡着', '睡得着', '睡不着'] },
      need: [
        { label: 'Nói dễ ngủ hay khó ngủ, vì sao', any: ['睡不着', '睡得着', '因为', '忙'] },
        { label: 'Kể việc làm khi không ngủ được', any: ['音乐', '看书', '牛奶', '听'] }
      ],
      bonus: { label: 'Nói kết quả bằng 更', any: ['更'] },
      vocab: ['睡着', '音乐', '特别'],
      minLen: 18,
      sample: '最近工作特别忙，我晚上经常睡不着。睡不着的时候，我就听听音乐，听着听着就睡着了。',
      sample_py: 'Zuìjìn gōngzuò tèbié máng, wǒ wǎnshang jīngcháng shuì bu zháo. Shuì bu zháo de shíhou, wǒ jiù tīngting yīnyuè, tīngzhe tīngzhe jiù shuìzháo le.',
      sample_vn: 'Dạo này công việc cực kỳ bận, buổi tối tôi hay không ngủ được. Những lúc đó tôi nghe nhạc, nghe một lúc là ngủ thiếp đi.',
      tip: '睡着 đọc shuìzháo = chìm vào giấc ngủ; 睡觉 chỉ là “đi ngủ”.'
    },
    {
      situation: 'Cuối tuần này bạn chuyển nhà, đồ đạc rất nhiều. Bạn kể với bạn học.',
      q_zh: '这个周末你要搬家，东西多吗？你会请谁来帮忙？',
      q_py: 'Zhège zhōumò nǐ yào bān jiā, dōngxi duō ma? Nǐ huì qǐng shéi lái bāngmáng?',
      q_vn: 'Cuối tuần này bạn chuyển nhà, đồ có nhiều không? Bạn sẽ nhờ ai đến giúp?',
      grammar: { label: 'Bổ ngữ khả năng: 搬不完 / 搬得了', any: ['不完', '得完', '不了', '得了'] },
      need: [
        { label: 'Nói mời ai đến giúp', any: ['帮忙', '帮', '请'] },
        { label: 'Nói làm gì sau khi chuyển xong', any: ['吃饭', '聊天', '喝', '休息'] }
      ],
      vocab: ['帮忙', '聊天儿'],
      minLen: 18,
      sample: '东西太多了，我一个人搬不完，我想请哥哥来帮忙。搬好以后，我请他吃饭，跟他聊天儿。',
      sample_py: 'Dōngxi tài duō le, wǒ yí ge rén bān bu wán, wǒ xiǎng qǐng gēge lái bāngmáng. Bānhǎo yǐhòu, wǒ qǐng tā chī fàn, gēn tā liáotiānr.',
      sample_vn: 'Đồ nhiều quá, một mình tôi chuyển không hết, tôi muốn nhờ anh trai đến giúp. Chuyển xong tôi mời anh ấy ăn cơm, trò chuyện với anh ấy.',
      tip: '帮忙 không mang tân ngữ: 请哥哥来帮忙 / 请哥哥帮我 — không nói 帮忙我.'
    }
  ]
};

// ══════════════════════════════════════════
// LUYỆN DỊCH (Việt → Trung)
// ══════════════════════════════════════════
var translateData = [
  {vi:'Lúc nãy tôi đi siêu thị mua ít hoa quả và sữa.', zh:'刚才我去超市买了一些水果和牛奶。', py:'Gāngcái wǒ qù chāoshì mǎile yìxiē shuǐguǒ hé niúnǎi.'},
  {vi:'Phòng này nhỏ quá, sáu người ngồi không đủ chỗ.', zh:'这个房间太小了，六个人坐不下。', py:'Zhège fángjiān tài xiǎo le, liù ge rén zuò bu xià.'},
  {vi:'Bạn nói chậm một chút nhé, tôi nghe không hiểu.', zh:'请你说慢一点儿，我听不懂。', py:'Qǐng nǐ shuō màn yìdiǎnr, wǒ tīng bu dǒng.'},
  {vi:'Câu hỏi này khó, câu hỏi kia còn khó hơn.', zh:'这个问题很难，那个问题更难。', py:'Zhège wèntí hěn nán, nàge wèntí gèng nán.'},
  {vi:'Lúc nãy ai gọi điện cho bạn thế? Sao bạn vui vậy?', zh:'刚才谁给你打电话了？你怎么这么高兴？', py:'Gāngcái shéi gěi nǐ dǎ diànhuà le? Nǐ zěnme zhème gāoxìng?'},
  {vi:'Tôi vừa mới về đến nhà thì mẹ gọi điện tới.', zh:'我刚回到家，妈妈就打电话来了。', py:'Wǒ gāng huídào jiā, māma jiù dǎ diànhuà lái le.'}
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (Trung → Việt) — nội dung KHÁC với chiều Việt→Trung ở trên
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Tôi học tiếng Hán được hai tháng rồi, phim Trung Quốc vẫn xem không hiểu.', zh:'我学了两个月汉语了，中国电影还看不懂。', py:'Wǒ xuéle liǎng ge yuè Hànyǔ le, Zhōngguó diànyǐng hái kàn bu dǒng.'},
  {vi:'Bố tôi không thể thiếu cà phê, sáng nào cũng phải uống một cốc.', zh:'爸爸离不开咖啡，每天早上都要喝一杯。', py:'Bàba lí bu kāi kāfēi, měi tiān zǎoshang dōu yào hē yì bēi.'},
  {vi:'Quán ăn đó ồn ào quá, chúng tôi nói chuyện mà nghe không rõ.', zh:'那家饭馆太热闹了，我们说话都听不清楚。', py:'Nà jiā fànguǎn tài rènao le, wǒmen shuōhuà dōu tīng bu qīngchu.'},
];

// ══════════════════════════════════════════
// LUYỆN NGHE — đề nghe THẬT từ HSK标准教程3 练习册 (sách bài tập Bài 6)
// Audio gốc duy nhất chứa đủ 20 câu (Phần 1+2+3+4 của đề gốc):
//  - Phần 1 (câu 1-5, gốc: nghe chọn tranh) + Phần 2 (câu 6-10, gốc: nghe
//    phán đoán đúng/sai) → gộp thành 10 câu ĐIỀN CHÍNH TẢ.
//  - Phần 3 (câu 11-15) + Phần 4 (câu 16-20) → 10 câu TRẮC NGHIỆM, kèm các
//    dòng nghe-điền-cụm-từ-ngắn trước khi chọn đáp án, giữ đúng như đề gốc.
// ══════════════════════════════════════════
var listenData = {
  type: 'workbook',
  audio: "/audio/hsk3-bai-6/listen-full.mp3",
  dictation: [
    {num:1, lines:[
      {speaker:"男", pre:"", blank:"你刚才说什么？我听不清楚", post:"。",
       py:"Nǐ gāngcái shuō shénme? Wǒ tīng bu qīngchu.",
       vn:"Lúc nãy bạn nói gì? Tôi nghe không rõ."},
      {speaker:"女", pre:"", blank:"我让你快点儿过来", post:"。",
       py:"Wǒ ràng nǐ kuài diǎnr guòlai.",
       vn:"Tôi bảo bạn nhanh lên đến đây."}]},
    {num:2, lines:[
      {speaker:"男", pre:"", blank:"怎么突然不下了", post:"？",
       py:"Zěnme tūrán bú xià le?",
       vn:"Sao đột nhiên hết mưa rồi?"},
      {speaker:"女", pre:"是啊，", blank:"刚才还下得那么大", post:"。",
       py:"Shì a, gāngcái hái xià de nàme dà.",
       vn:"Đúng vậy, lúc nãy còn mưa to thế."}]},
    {num:3, lines:[
      {speaker:"男", pre:"喂，", blank:"你今天不出来跟大家一起玩儿了吗", post:"？",
       py:"Wéi, nǐ jīntiān bù chūlai gēn dàjiā yìqǐ wánr le ma?",
       vn:"Này, hôm nay bạn không ra chơi cùng mọi người à?"},
      {speaker:"女", pre:"对不起，", blank:"我孩子太小，离不开人", post:"。",
       py:"Duìbuqǐ, wǒ háizi tài xiǎo, lí bu kāi rén.",
       vn:"Xin lỗi, con tôi còn nhỏ quá, không thể rời người lớn được."}]},
    {num:4, lines:[
      {speaker:"女", pre:"喂，", blank:"我的车可能有点儿问题，你能过来帮个忙吗", post:"？",
       py:"Wéi, wǒ de chē kěnéng yǒudiǎnr wèntí, nǐ néng guòlai bāng ge máng ma?",
       vn:"Alo, xe của tôi có lẽ có vấn đề, bạn qua giúp tôi một chút được không?"},
      {speaker:"男", pre:"", blank:"我现在就过去，你在哪儿", post:"？",
       py:"Wǒ xiànzài jiù guòqu, nǐ zài nǎr?",
       vn:"Tôi qua ngay đây, bạn đang ở đâu?"}]},
    {num:5, lines:[
      {speaker:"男", pre:"树那么远，", blank:"你看得清楚吗", post:"？",
       py:"Shù nàme yuǎn, nǐ kàn de qīngchu ma?",
       vn:"Cây xa vậy, bạn nhìn rõ không?"},
      {speaker:"女", pre:"", blank:"我有眼镜，看得清楚", post:"。",
       py:"Wǒ yǒu yǎnjìng, kàn de qīngchu.",
       vn:"Tôi có kính, nhìn rõ mà."}]},
    {num:6, stmt:"外面下雪了。", judge:false, lines:[
      {pre:"外边特别冷，你出去的时候多穿点儿。伞呢？", blank:"带把伞吧，可能要下雨", post:"。",
       py:"Wàibian tèbié lěng, nǐ chūqu de shíhou duō chuān diǎnr. Sǎn ne? Dài bǎ sǎn ba, kěnéng yào xiàyǔ.",
       vn:"Bên ngoài rất lạnh, lúc bạn ra ngoài mặc thêm chút đi. Ô đâu? Mang theo cái ô đi, có thể sẽ mưa đấy."}]},
    {num:7, stmt:"这辆车他们不打算上去。", judge:true, lines:[
      {pre:"车上那么多人，我们还有这么多东西，", blank:"等下一辆吧，5分钟就来车了", post:"。",
       py:"Chē shang nàme duō rén, wǒmen hái yǒu zhème duō dōngxi, děng xià yí liàng ba, wǔ fēnzhōng jiù lái chē le.",
       vn:"Trên xe đông người vậy, chúng ta lại còn nhiều đồ thế này, đợi chuyến sau đi, 5 phút nữa xe đến rồi."}]},
    {num:8, stmt:"他正在打电话。", judge:true, lines:[
      {pre:"小丽，我刚看见你给我打的电话，", blank:"刚才我去楼下送客人了，没带手机", post:"。你找我有事吗？",
       py:"Xiǎolì, wǒ gāng kànjiàn nǐ gěi wǒ dǎ de diànhuà, gāngcái wǒ qù lóuxià sòng kèrén le, méi dài shǒujī. Nǐ zhǎo wǒ yǒu shì ma?",
       vn:"Tiểu Lệ, tôi vừa thấy cuộc gọi nhỡ của bạn, lúc nãy tôi xuống dưới tiễn khách nên không mang điện thoại. Bạn tìm tôi có việc gì à?"}]},
    {num:9, stmt:"他每天都运动。", judge:true, lines:[
      {pre:"", blank:"我每天早上都去公园跑步，锻炼身体", post:"。",
       py:"Wǒ měitiān zǎoshang dōu qù gōngyuán pǎobù, duànliàn shēntǐ.",
       vn:"Mỗi sáng tôi đều đi công viên chạy bộ, tập thể dục."}]},
    {num:10, stmt:"他想知道小丽觉得作业难不难。", judge:true, lines:[
      {pre:"昨天的作业真容易，我不到一个小时就写完了。小丽，", blank:"你的作业呢？带了吗", post:"？",
       py:"Zuótiān de zuòyè zhēn róngyì, wǒ bú dào yí ge xiǎoshí jiù xiěwán le. Xiǎolì, nǐ de zuòyè ne? Dài le ma?",
       vn:"Bài tập hôm qua dễ thật, tôi chưa đến một tiếng đã viết xong. Tiểu Lệ, bài tập của bạn đâu? Mang theo chưa?"}]}
  ],
  mc: [
    {num:11, options:["蛋糕不好吃","没吃饱","蛋糕太多了"], ans:2, q:"女的是什么意思？",
     lines:[
      {speaker:"男", pre:"饭桌上的蛋糕怎么没吃完？", blank:"你们吃饱了吗", post:"？",
       py:"Fànzhuō shang de dàngāo zěnme méi chīwán? Nǐmen chībǎo le ma?",
       vn:"Bánh kem trên bàn ăn sao chưa ăn hết? Mọi người no rồi à?"},
      {speaker:"女", pre:"你买得太多了，", blank:"刚才还吃了很多饭，怎么吃得完啊", post:"？",
       py:"Nǐ mǎi de tài duō le, gāngcái hái chīle hěn duō fàn, zěnme chī de wán a?",
       vn:"Bạn mua nhiều quá, lúc nãy còn ăn nhiều cơm rồi, sao ăn hết được?"}
     ],
     explain:"男：饭桌上的蛋糕怎么没吃完？你们吃饱了吗？女：你买得太多了，刚才还吃了很多饭，怎么吃得完啊？问：女的是什么意思？ → 蛋糕太多了。"},
    {num:12, options:["没听清楚","没听明白","讲了三次"], ans:1, q:"关于男的，可以知道什么？",
     lines:[
      {speaker:"男", pre:"", blank:"这个题我还不太清楚怎么做", post:"。",
       py:"Zhège tí wǒ hái bú tài qīngchu zěnme zuò.",
       vn:"Bài này tôi vẫn chưa rõ làm thế nào."},
      {speaker:"女", pre:"我都讲了三次了，", blank:"你怎么还听不明白", post:"？",
       py:"Wǒ dōu jiǎngle sān cì le, nǐ zěnme hái tīng bu míngbai?",
       vn:"Tôi giảng những ba lần rồi, sao bạn vẫn không hiểu vậy?"}
     ],
     explain:"男：这个题我还不太清楚怎么做。女：我都讲了三次了，你怎么还听不明白？问：关于男的，可以知道什么？ → 没听明白。"},
    {num:13, options:["聊天儿","找人","问旁边办公室的人"], ans:1, q:"女的在做什么？",
     lines:[
      {speaker:"女", pre:"小雨呢？", blank:"在你们这儿吗", post:"？",
       py:"Xiǎoyǔ ne? Zài nǐmen zhèr ma?",
       vn:"Tiểu Vũ đâu? Có ở chỗ các bạn không?"},
      {speaker:"男", pre:"刚才还在这儿跟我们聊天儿呢，", blank:"您去旁边的办公室问问", post:"？",
       py:"Gāngcái hái zài zhèr gēn wǒmen liáotiānr ne, nín qù pángbiān de bàngōngshì wènwen?",
       vn:"Lúc nãy còn ở đây tán gẫu với chúng tôi mà, bác qua văn phòng bên cạnh hỏi thử xem?"}
     ],
     explain:"女：小雨呢？在你们这儿吗？男：刚才还在这儿跟我们聊天儿呢，您去旁边的办公室问问？问：女的在做什么？ → 找人。"},
    {num:14, options:["现在没有车","要去外地","这几天不在家"], ans:0, q:"关于女的，可以知道什么？",
     lines:[
      {speaker:"男", pre:"你怎么了？突然说要用我的车，", blank:"你的车呢", post:"？",
       py:"Nǐ zěnme le? Tūrán shuō yào yòng wǒ de chē, nǐ de chē ne?",
       vn:"Bạn sao vậy? Đột nhiên nói cần dùng xe tôi, xe của bạn đâu?"},
      {speaker:"女", pre:"我弟弟去外地，他开走了，", blank:"这几天回不来", post:"。",
       py:"Wǒ dìdi qù wàidì, tā kāizǒu le, zhè jǐ tiān huí bu lái.",
       vn:"Em trai tôi đi tỉnh khác, nó lái xe đi mất rồi, mấy hôm nay chưa về được."}
     ],
     explain:"男：你怎么了？突然说要用我的车，你的车呢？女：我弟弟去外地，他开走了，这几天回不来。问：关于女的，可以知道什么？ → 现在没有车。"},
    {num:15, options:["在花园","在饭馆","在宾馆"], ans:2, q:"男的现在在哪儿？",
     lines:[
      {speaker:"女", pre:"喂，", blank:"你下飞机了吗？吃饭了没有", post:"？",
       py:"Wéi, nǐ xià fēijī le ma? Chīfàn le méiyǒu?",
       vn:"Alo, bạn xuống máy bay chưa? Ăn cơm chưa?"},
      {speaker:"男", pre:"我刚到宾馆，", blank:"刚才跟朋友在下边的花园聊天儿聊得特别高兴，还没吃饭呢", post:"。",
       py:"Wǒ gāng dào bīnguǎn, gāngcái gēn péngyou zài xiàbian de huāyuán liáotiānr liáo de tèbié gāoxìng, hái méi chīfàn ne.",
       vn:"Tôi vừa đến khách sạn, lúc nãy tán gẫu với bạn ở vườn hoa phía dưới vui lắm, vẫn chưa ăn cơm đâu."}
     ],
     explain:"女：喂，你下飞机了吗？吃饭了没有？男：我刚到宾馆，刚才跟朋友在下边的花园聊天儿聊得特别高兴，还没吃饭呢。问：男的现在在哪儿？ → 在宾馆。"},
    {num:16, options:["在学校工作过","在女的的公司工作过","一直没有工作"], ans:0, q:"关于男的的妻子，可以知道什么？",
     lines:[
      {speaker:"女", pre:"", blank:"你妻子找到新工作了吗", post:"？",
       py:"Nǐ qīzi zhǎodào xīn gōngzuò le ma?",
       vn:"Vợ bạn tìm được việc mới chưa?"},
      {speaker:"男", pre:"还没呢。", blank:"她刚离开学校，最近一直在家休息", post:"。",
       py:"Hái méi ne. Tā gāng líkāi xuéxiào, zuìjìn yìzhí zài jiā xiūxi.",
       vn:"Vẫn chưa. Cô ấy vừa rời trường, dạo này luôn ở nhà nghỉ ngơi."},
      {speaker:"女", pre:"", blank:"你问问她想不想来我们公司", post:"。",
       py:"Nǐ wènwen tā xiǎng bu xiǎng lái wǒmen gōngsī.",
       vn:"Bạn hỏi thử cô ấy có muốn đến công ty chúng tôi không."},
      {speaker:"男", pre:"谢谢你，", blank:"我回家就告诉她", post:"。",
       py:"Xièxie nǐ, wǒ huí jiā jiù gàosu tā.",
       vn:"Cảm ơn bạn, tôi về nhà là báo cho cô ấy ngay."}
     ],
     explain:"女：你妻子找到新工作了吗？男：还没呢。她刚离开学校，最近一直在家休息。女：你问问她想不想来我们公司。男：谢谢你，我回家就告诉她。问：关于男的的妻子，可以知道什么？ → 在学校工作过。"},
    {num:17, options:["现在更漂亮","小时候更漂亮","最爱看照片"], ans:0, q:"关于女儿，可以知道什么？",
     lines:[
      {speaker:"男", pre:"", blank:"这些都是你女儿的照片吗", post:"？",
       py:"Zhèxiē dōu shì nǐ nǚ'ér de zhàopiàn ma?",
       vn:"Đây đều là ảnh con gái bạn à?"},
      {speaker:"女", pre:"对，", blank:"这是今年的，那是她六岁时的", post:"。",
       py:"Duì, zhè shì jīnnián de, nà shì tā liù suì shí de.",
       vn:"Đúng vậy, đây là ảnh năm nay, kia là lúc cháu 6 tuổi."},
      {speaker:"男", pre:"", blank:"你女儿越来越漂亮了", post:"！",
       py:"Nǐ nǚ'ér yuè lái yuè piàoliang le!",
       vn:"Con gái bạn ngày càng xinh!"},
      {speaker:"女", pre:"谢谢，", blank:"她最爱听这些了", post:"。",
       py:"Xièxie, tā zuì ài tīng zhèxiē le.",
       vn:"Cảm ơn, cháu thích nghe những lời này nhất đấy."}
     ],
     explain:"男：这些都是你女儿的照片吗？女：对，这是今年的，那是她六岁时的。男：你女儿越来越漂亮了！女：谢谢，她最爱听这些了。问：关于女儿，可以知道什么？ → 现在更漂亮。"},
    {num:18, options:["考得不好","睡不着","喜欢看电视"], ans:1, q:"男的有什么问题？",
     lines:[
      {speaker:"男", pre:"我刚到北京，", blank:"晚上总是睡不着", post:"。",
       py:"Wǒ gāng dào Běijīng, wǎnshang zǒngshì shuì bu zháo.",
       vn:"Tôi vừa đến Bắc Kinh, buổi tối cứ ngủ không được."},
      {speaker:"女", pre:"我睡不着的时候喜欢看电视，", blank:"你也看看吧", post:"。",
       py:"Wǒ shuì bu zháo de shíhou xǐhuan kàn diànshì, nǐ yě kànkan ba.",
       vn:"Lúc tôi ngủ không được thì thích xem tivi, bạn cũng xem thử đi."},
      {speaker:"男", pre:"我听不懂汉语，也看不懂汉字。", blank:"多没意思啊", post:"！",
       py:"Wǒ tīng bu dǒng Hànyǔ, yě kàn bu dǒng Hànzì. Duō méi yìsi a!",
       vn:"Tôi không nghe hiểu tiếng Trung, cũng không đọc hiểu chữ Hán. Chán quá!"},
      {speaker:"女", pre:"", blank:"那跟我聊聊天儿吧", post:"。",
       py:"Nà gēn wǒ liáoliao tiānr ba.",
       vn:"Vậy tán gẫu với tôi đi."}
     ],
     explain:"男：我刚到北京，晚上总是睡不着。女：我睡不着的时候喜欢看电视，你也看看吧。男：我听不懂汉语，也看不懂汉字。多没意思啊！女：那跟我聊聊天儿吧。问：男的有什么问题？ → 睡不着。"},
    {num:19, options:["去商店买东西了","找不到回家的路了","帮孩子的忙了"], ans:2, q:"男的为什么回来晚了？",
     lines:[
      {speaker:"女", pre:"怎么回来这么晚？", blank:"去哪儿了", post:"？",
       py:"Zěnme huílai zhème wǎn? Qù nǎr le?",
       vn:"Sao về muộn vậy? Đi đâu rồi?"},
      {speaker:"男", pre:"你不是让我给小猫买点儿吃的吗？", blank:"刚才我去商店了", post:"。",
       py:"Nǐ bú shì ràng wǒ gěi xiǎomāo mǎi diǎnr chī de ma? Gāngcái wǒ qù shāngdiàn le.",
       vn:"Chẳng phải bạn bảo tôi mua chút đồ ăn cho mèo con sao? Lúc nãy tôi ra cửa hàng rồi."},
      {speaker:"女", pre:"商店就在楼下。", blank:"你还去什么地方了", post:"？",
       py:"Shāngdiàn jiù zài lóuxià. Nǐ hái qù shénme dìfang le?",
       vn:"Cửa hàng ở ngay dưới lầu mà. Bạn còn đi đâu nữa?"},
      {speaker:"男", pre:"刚出商店，有个孩子找不到回家的路了，", blank:"我过去帮他给他家里打了个电话", post:"。",
       py:"Gāng chū shāngdiàn, yǒu ge háizi zhǎo bu dào huí jiā de lù le, wǒ guòqu bāng tā gěi tā jiālǐ dǎle ge diànhuà.",
       vn:"Vừa ra khỏi cửa hàng, có một đứa trẻ tìm không thấy đường về nhà, tôi qua giúp gọi điện về nhà cho cậu bé."}
     ],
     explain:"女：怎么回来这么晚？去哪儿了？男：你不是让我给小猫买点儿吃的吗？刚才我去商店了。女：商店就在楼下。你还去什么地方了？男：刚出商店，有个孩子找不到回家的路了，我过去帮他给他家里打了个电话。问：男的为什么回来晚了？ → 帮孩子的忙了。"},
    {num:20, options:["手里的东西多","看不见前边那个人","离周朋很近"], ans:0, q:"关于男的，可以知道什么？",
     lines:[
      {speaker:"女", pre:"看，", blank:"前边那个人是不是周朋", post:"？",
       py:"Kàn, qiánbian nàge rén shì bu shì Zhōu Péng?",
       vn:"Nhìn kìa, người đằng trước có phải Chu Bằng không?"},
      {speaker:"男", pre:"离得太远，", blank:"我看不清楚", post:"。",
       py:"Lí de tài yuǎn, wǒ kàn bu qīngchu.",
       vn:"Cách xa quá, tôi nhìn không rõ."},
      {speaker:"女", pre:"", blank:"我们快点儿走过去看看是不是他", post:"。",
       py:"Wǒmen kuài diǎnr zǒu guòqu kànkan shì bu shì tā.",
       vn:"Chúng ta đi nhanh qua xem có phải anh ấy không."},
      {speaker:"男", pre:"刚才买了这么多东西，你也不帮我拿，", blank:"我走不快", post:"。",
       py:"Gāngcái mǎile zhème duō dōngxi, nǐ yě bù bāng wǒ ná, wǒ zǒu bu kuài.",
       vn:"Lúc nãy mua nhiều đồ thế này, bạn cũng không giúp tôi cầm, tôi đi không nhanh được."}
     ],
     explain:"女：看，前边那个人是不是周朋？男：离得太远，我看不清楚。女：我们快点儿走过去看看是不是他。男：刚才买了这么多东西，你也不帮我拿，我走不快。问：关于男的，可以知道什么？ → 手里的东西多。"}
  ]
};

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk3/bai-6.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ mới hợp với ảnh đó.","goiY":"chọn từ mới đúng cho mỗi ảnh","nhanTen":"Từ mới","khen":"🎉 Đúng hết! Em nhìn rõ, hiểu rõ rồi đấy.","mon":[{"src":"/images/truc-quan/hsk3/bai-6/kinh.webp","w":720,"h":540,"chu":"","ten":"眼镜","py":"yǎnjìng","vn":"mắt kính","giai":"Cặp kính gọng vàng — 眼镜 yǎnjìng (戴眼镜: đeo kính; 找眼镜: tìm kính)."},{"src":"/images/truc-quan/hsk3/bai-6/tai-nghe.webp","w":720,"h":540,"chu":"","ten":"音乐","py":"yīnyuè","vn":"âm nhạc","giai":"Chiếc tai nghe chụp tai — dùng để nghe nhạc: 听音乐 tīng yīnyuè."},{"src":"/images/truc-quan/hsk3/bai-6/cong-vien.webp","w":600,"h":450,"chu":"","ten":"公园","py":"gōngyuán","vn":"công viên","giai":"Lối đi, ghế đá, bãi cỏ và hàng cây — đó là 公园 gōngyuán (去公园走走)."},{"src":"/images/truc-quan/hsk3/bai-6/ta.webp","w":720,"h":540,"chu":"","ten":"锻炼","py":"duànliàn","vn":"tập thể dục","giai":"Giá tạ tay trong phòng tập — tập luyện thân thể là 锻炼 duànliàn (锻炼身体)."}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk3/bai-6/kinh.webp","w":720,"h":540,"chu":"一副眼镜"}],"tu":[{"i":0,"zh":"眼镜","py":"yǎnjìng","pos":"Danh từ","vn":"mắt kính","hv":"nhãn kính","cum":[{"zh":"一副眼镜","py":"yí fù yǎnjìng","vn":"một cặp kính"},{"zh":"戴眼镜","py":"dài yǎnjìng","vn":"đeo kính"}],"vd":[{"zh":"树那么远，你看得清楚吗？我有眼镜，看得清楚。","py":"Shù nàme yuǎn, nǐ kàn de qīngchu ma? Wǒ yǒu yǎnjìng, kàn de qīngchu.","vn":"Cây xa vậy, bạn nhìn rõ không? Tôi có kính, nhìn rõ mà."},{"zh":"你的眼镜放在桌子上了，别着急。","py":"Nǐ de yǎnjìng fàngzài zhuōzi shàng le, bié zháojí.","vn":"Kính của anh để trên bàn ấy, đừng sốt ruột."}]},{"i":3,"zh":"清楚","py":"qīngchu","pos":"Tính từ","vn":"rõ ràng","hv":"thanh sở","cum":[{"zh":"看得清楚","py":"kàn de qīngchu","vn":"nhìn thấy rõ"},{"zh":"说清楚","py":"shuō qīngchu","vn":"nói cho rõ"}],"vd":[{"zh":"我一个字也看不清楚。","py":"Wǒ yí ge zì yě kàn bu qīngchu.","vn":"Tôi một chữ cũng không nhìn rõ."},{"zh":"离得太远了，我看不清楚上面的字。","py":"Lí de tài yuǎn le, wǒ kànbuqīngchu shàngmian de zì.","vn":"Xa quá, tôi không nhìn rõ chữ ở trên."}]}]},{"anh":[],"tu":[{"i":1,"zh":"突然","py":"tūrán","pos":"Phó từ","vn":"bỗng nhiên, bỗng dưng","hv":"đột nhiên","cum":[{"zh":"突然想起来","py":"tūrán xiǎng qǐlai","vn":"chợt nhớ ra"},{"zh":"突然生病","py":"tūrán shēngbìng","vn":"bỗng nhiên bị ốm"}],"vd":[{"zh":"你怎么突然说要用我的车？","py":"Nǐ zěnme tūrán shuō yào yòng wǒ de chē?","vn":"Sao bạn đột nhiên nói cần dùng xe của tôi?"},{"zh":"他突然站起来，走出了教室。","py":"Tā tūrán zhàn qǐlai, zǒuchū le jiàoshì.","vn":"Cậu ấy bỗng đứng dậy, đi ra khỏi lớp."}]},{"i":4,"zh":"刚才","py":"gāngcái","pos":"Danh từ","vn":"lúc nãy","hv":"cương tài","cum":[{"zh":"刚才还在","py":"gāngcái hái zài","vn":"vừa nãy còn ở đây"},{"zh":"刚才的事","py":"gāngcái de shì","vn":"chuyện vừa nãy"}],"vd":[{"zh":"你刚才说什么？我听不清楚。","py":"Nǐ gāngcái shuō shénme? Wǒ tīng bu qīngchu.","vn":"Lúc nãy bạn nói gì? Tôi nghe không rõ."},{"zh":"刚才有人给你打电话，你回一个吧。","py":"Gāngcái yǒurén gěi nǐ dǎdiànhuà, nǐ huí yí gè ba.","vn":"Lúc nãy có người gọi cho bạn, bạn gọi lại đi."}]}]},{"anh":[],"tu":[{"i":2,"zh":"离开","py":"líkāi","pos":"Động từ","vn":"rời khỏi, tách khỏi","hv":"li khai","cum":[{"zh":"离开家","py":"líkāi jiā","vn":"rời nhà"},{"zh":"离不开","py":"lí bù kāi","vn":"không rời được"}],"vd":[{"zh":"她刚离开学校，最近一直在家休息。","py":"Tā gāng líkāi xuéxiào, zuìjìn yìzhí zài jiā xiūxi.","vn":"Cô ấy vừa rời trường, dạo này luôn ở nhà nghỉ ngơi."},{"zh":"他离开北京已经三年了。","py":"Tā líkāi Běijīng yǐjīng sān nián le.","vn":"Anh ấy rời Bắc Kinh đã ba năm rồi."}]}]},{"anh":[],"tu":[{"i":5,"zh":"帮忙","py":"bāngmáng","pos":"Động từ","vn":"giúp, giúp đỡ","hv":"bang mang","cum":[{"zh":"帮个忙","py":"bāng gè máng","vn":"giúp một tay"},{"zh":"过来帮忙","py":"guòlái bāngmáng","vn":"qua giúp"}],"vd":[{"zh":"你快过来帮忙啊。","py":"Nǐ kuài guòlai bāng máng a.","vn":"Em mau lại đây giúp anh đi."},{"zh":"我们要搬家，你周末能来帮忙吗？","py":"Wǒmen yào bānjiā, nǐ zhōumò néng lái bāngmáng ma?","vn":"Nhà mình sắp chuyển, cuối tuần bạn đến giúp được không?"}]}]},{"anh":[],"tu":[{"i":7,"zh":"讲","py":"jiǎng","pos":"Động từ","vn":"giải thích, nói","hv":"giảng","cum":[{"zh":"讲故事","py":"jiǎng gùshi","vn":"kể chuyện"},{"zh":"讲明白","py":"jiǎng míngbai","vn":"giảng cho rõ"}],"vd":[{"zh":"这个问题老师讲得很清楚。","py":"Zhège wèntí lǎoshī jiǎng de hěn qīngchu.","vn":"Vấn đề này thầy giáo giảng rất rõ ràng."},{"zh":"我都讲了三次了，你怎么还听不明白？","py":"Wǒ dōu jiǎngle sān cì le, nǐ zěnme hái tīng bu míngbai?","vn":"Tôi giảng những ba lần rồi, sao bạn vẫn không hiểu vậy?"}]},{"i":8,"zh":"明白","py":"míngbai","pos":"Tính từ","vn":"rõ ràng, dễ hiểu","hv":"minh bạch","cum":[{"zh":"听明白","py":"tīng míngbai","vn":"nghe hiểu"},{"zh":"不明白","py":"bù míngbai","vn":"không hiểu"}],"vd":[{"zh":"如果你还不明白，就再问问老师吧。","py":"Rúguǒ nǐ hái bù míngbai, jiù zài wènwen lǎoshī ba.","vn":"Nếu bạn vẫn chưa hiểu thì hỏi lại thầy giáo đi."},{"zh":"你说得太快了，我没听明白。","py":"Nǐ shuō de tài kuài le, wǒ méi tīng míngbai.","vn":"Bạn nói nhanh quá, tôi nghe không hiểu."}]}]},{"anh":[],"tu":[{"i":6,"zh":"特别","py":"tèbié","pos":"Phó từ","vn":"vô cùng, rất","hv":"đặc biệt","cum":[{"zh":"特别喜欢","py":"tèbié xǐhuan","vn":"rất thích"},{"zh":"特别的礼物","py":"tèbié de lǐwù","vn":"món quà đặc biệt"}],"vd":[{"zh":"外边特别冷，你出去的时候多穿点儿。","py":"Wàibian tèbié lěng, nǐ chūqu de shíhou duō chuān diǎnr.","vn":"Bên ngoài rất lạnh, lúc bạn ra ngoài mặc thêm chút đi."},{"zh":"刚才跟朋友聊天儿聊得特别高兴。","py":"Gāngcái gēn péngyou liáotiānr liáo de tèbié gāoxìng.","vn":"Lúc nãy tán gẫu với bạn bè vui vô cùng."}]},{"i":14,"zh":"更","py":"gèng","pos":"Phó từ","vn":"càng, hơn nữa","hv":"cánh","cum":[{"zh":"更好","py":"gèng hǎo","vn":"tốt hơn"},{"zh":"比以前更好","py":"bǐ yǐqián gèng hǎo","vn":"tốt hơn trước"}],"vd":[{"zh":"为了让自己更健康，他每天都去锻炼。","py":"Wèile ràng zìjǐ gèng jiànkāng, tā měitiān dōu qù duànliàn.","vn":"Để bản thân khỏe mạnh hơn, anh ấy mỗi ngày đều đi tập thể dục."},{"zh":"这件衬衫比那件更好看。","py":"Zhè jiàn chènshān bǐ nà jiàn gèng hǎokàn.","vn":"Chiếc sơ mi này đẹp hơn chiếc kia."}]}]},{"anh":[{"src":"/images/truc-quan/hsk3/bai-6/ta.webp","w":720,"h":540,"chu":"锻炼身体"},{"src":"/images/truc-quan/hsk3/bai-6/cong-vien.webp","w":600,"h":450,"chu":"公园"}],"tu":[{"i":9,"zh":"锻炼","py":"duànliàn","pos":"Động từ","vn":"tập thể dục","hv":"đoán luyện","cum":[{"zh":"锻炼身体","py":"duànliàn shēntǐ","vn":"rèn luyện sức khoẻ"},{"zh":"每天锻炼","py":"měi tiān duànliàn","vn":"tập mỗi ngày"}],"vd":[{"zh":"我每天早上都去公园跑步，锻炼身体。","py":"Wǒ měitiān zǎoshang dōu qù gōngyuán pǎobù, duànliàn shēntǐ.","vn":"Mỗi sáng tôi đều đi công viên chạy bộ, tập thể dục."},{"zh":"下雨了，今天就在家里锻炼吧。","py":"Xiàyǔ le, jīntiān jiù zài jiāli duànliàn ba.","vn":"Trời mưa rồi, hôm nay tập ở nhà thôi."}]},{"i":11,"zh":"公园","py":"gōngyuán","pos":"Danh từ","vn":"công viên","hv":"công viên","cum":[{"zh":"去公园","py":"qù gōngyuán","vn":"đi công viên"},{"zh":"公园里","py":"gōngyuán li","vn":"trong công viên"}],"vd":[{"zh":"春天的时候，公园里的花都开了。","py":"Chūntiān de shíhou, gōngyuán lǐ de huā dōu kāi le.","vn":"Vào mùa xuân, hoa trong công viên đều nở cả."}]}]},{"anh":[{"src":"/images/truc-quan/hsk3/bai-6/tai-nghe.webp","w":720,"h":540,"chu":"听音乐"}],"tu":[{"i":10,"zh":"音乐","py":"yīnyuè","pos":"Danh từ","vn":"âm nhạc","hv":"âm nhạc","cum":[{"zh":"听音乐","py":"tīng yīnyuè","vn":"nghe nhạc"},{"zh":"音乐会","py":"yīnyuè huì","vn":"buổi hoà nhạc"}],"vd":[{"zh":"她特别喜欢听音乐。","py":"Tā tèbié xǐhuan tīng yīnyuè.","vn":"Cô ấy đặc biệt thích nghe nhạc."},{"zh":"那你请她听音乐会吧，她喜欢听音乐。","py":"Nà nǐ qǐng tā tīng yīnyuèhuì ba, tā xǐhuan tīng yīnyuè.","vn":"Vậy bạn mời cô ấy đi nghe hòa nhạc đi, cô ấy thích nghe nhạc mà."}]},{"i":12,"zh":"聊天(儿)","py":"liáotiān(r)","pos":"Động từ","vn":"tán gẫu","hv":"liêu thiên nhi","cum":[{"zh":"跟朋友聊天儿","py":"gēn péngyou liáo tiān ér","vn":"tán gẫu với bạn"},{"zh":"聊聊天儿","py":"liáoliáo tiān ér","vn":"trò chuyện chút"}],"vd":[{"zh":"刚才还在这儿跟我们聊天儿呢。","py":"Gāngcái hái zài zhèr gēn wǒmen liáotiānr ne.","vn":"Lúc nãy còn ở đây tán gẫu với chúng tôi mà."},{"zh":"周末我常常跟朋友一边喝茶一边聊天儿。","py":"Zhōumò wǒ chángcháng gēn péngyou yìbiān hē chá yìbiān liáotiānr.","vn":"Cuối tuần tôi hay vừa uống trà vừa trò chuyện với bạn bè."}]}]},{"anh":[],"tu":[{"i":13,"zh":"睡着","py":"shuìzháo","pos":"Động từ","vn":"ngủ được","hv":"thụy trước","cum":[{"zh":"睡不着","py":"shuì bù zhe","vn":"không ngủ được"},{"zh":"很快就睡着了","py":"hěn kuài jiù shuìzháo le","vn":"nhanh chóng ngủ thiếp"}],"vd":[{"zh":"昨天晚上我看着电视就睡着了。","py":"Zuótiān wǎnshang wǒ kànzhe diànshì jiù shuìzháo le.","vn":"Tối qua tôi đang xem tivi thì ngủ thiếp đi."},{"zh":"喝了那杯咖啡以后，我一直没睡着。","py":"Hē le nà bēi kāfēi yǐhòu, wǒ yìzhí méi shuìzháo.","vn":"Uống cốc cà phê đó xong, tôi mãi không ngủ được."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"周明","anh":"/images/nhan-vat/zhouming.svg"},{"ten":"周太太","anh":"/images/nhan-vat/wanghong.svg"}],[{"ten":"女同学","anh":"/images/nhan-vat/wangfang.svg"},{"ten":"儿子","anh":"/images/nhan-vat/vai-con-trai.svg"}],[{"ten":"小刚","anh":"/images/nhan-vat/xiaogang.svg"},{"ten":"同事","anh":"/images/nhan-vat/vai-ban-nu.svg"}],[{"ten":"周明","anh":"/images/nhan-vat/zhouming.svg"},{"ten":"周太太","anh":"/images/nhan-vat/wanghong.svg"}]]},"nguonAnh":[{"anh":"/images/truc-quan/hsk3/bai-6/kinh.webp","tacPham":"Eyeglasses (AM 71518-7)","tacGia":"Auckland War Memorial Museum","giayPhep":"CC BY 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=83124698"},{"anh":"/images/truc-quan/hsk3/bai-6/tai-nghe.webp","tacPham":"Philips-headphones","tacGia":"Pertsaboy","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=547813"},{"anh":"/images/truc-quan/hsk3/bai-6/cong-vien.webp","tacPham":"Bournemouth , Redhill Park - geograph.org.uk - 1703887","tacGia":"Lewis Clarke","giayPhep":"CC BY-SA 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=14421728"},{"anh":"/images/truc-quan/hsk3/bai-6/ta.webp","tacPham":"A close-up view of a set of heavy dumbbells","tacGia":"Shixart1985","giayPhep":"CC BY 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=197293168"}]};
// ==== hết trucQuanData ====
