// HSK 2 (3.0 Mới) · Bài 2 · 还是打车去北大吧
// Nguồn: Giáo trình New HSK 2 (bản Trung - Việt), bài 2, trang 010-018.

var vocabData = [
  {
    "n": 1,
    "zh": "公交车",
    "py": "gōngjiāochē",
    "pos": "Danh từ",
    "vn": "xe buýt",
    "hv": "công giao xa",
    "em": "🚌",
    "img": "/images/hsk2v3-bai-2/gongjiaoche.jpg",
    "lesson": 1,
    "ex_zh": "这儿有到北京大学的公交车吗？",
    "ex_py": "Zhèr yǒu dào Běijīng Dàxué de gōngjiāochē ma?",
    "ex_vn": "Ở đây có xe buýt đi đến Đại học Bắc Kinh không?",
    "exList": [
      {
        "zh": "这儿有到北京大学的公交车吗？",
        "py": "Zhèr yǒu dào Běijīng Dàxué de gōngjiāochē ma?",
        "vn": "Ở đây có xe buýt đi đến Đại học Bắc Kinh không?"
      },
      {
        "zh": "我每天坐公交车上班。",
        "py": "Wǒ měitiān zuò gōngjiāochē shàngbān.",
        "vn": "Ngày nào tôi cũng đi làm bằng xe buýt."
      }
    ],
    "hanzi": [
      {
        "c": "公",
        "p": "gōng",
        "type": "上下结构 · Trên-dưới",
        "st": 4,
        "ord": "八(bát) trên → 厶(khư) dưới",
        "rad": "八 (bát – chia, tách ra)",
        "mean": "công cộng, công bằng; ông (kính xưng)",
        "tip": "八(chia đều làm hai) đặt trên 厶(cái riêng tư, cá nhân) → chia sẻ CÁI RIÊNG thành CHUNG → CÔNG CỘNG, CÔNG BẰNG.",
        "cf": "分 (fēn – \"chia, phút\", cũng có bộ 八 ở trên)",
        "w": "公交车 / 公司 / 公园"
      },
      {
        "c": "交",
        "p": "jiāo",
        "type": "会意字 · Chữ hội ý",
        "st": 6,
        "ord": "亠 → 父 phần dưới",
        "rad": "亠 (đầu)",
        "mean": "giao, qua lại",
        "tip": "公交车 = 公共交通车 (xe giao thông công cộng) nói tắt.",
        "cf": "",
        "w": "公交车 / 交通"
      },
      {
        "c": "车",
        "p": "chē",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "一→𠃌→丨",
        "rad": "车 (xa – tự thành bộ)",
        "mean": "xe",
        "tip": "Hình bánh xe nhìn từ trên xuống → XE.",
        "cf": "东 (dōng – \"phía đông\", hình dạng gần giống\")",
        "w": "公交车 / 开车 / 坐车"
      }
    ],
    "colloFull": [
      {
        "zh": "坐公交车",
        "py": "zuò gōngjiāochē",
        "vn": "đi xe buýt"
      },
      {
        "zh": "公交车站",
        "py": "gōngjiāochē zhàn",
        "vn": "bến xe buýt"
      },
      {
        "zh": "公交车上",
        "py": "gōngjiāochē shàng",
        "vn": "trên xe buýt"
      },
      {
        "zh": "等公交车",
        "py": "děng gōngjiāochē",
        "vn": "đợi xe buýt"
      }
    ],
    "patterns": [
      {
        "s": "坐 + 公交车",
        "m": "Đi xe buýt — dùng 坐"
      },
      {
        "s": "公交 + 车",
        "m": "Xe (车) công cộng (公交)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi đi xe buýt đến trường.",
        "answer": "我坐公交车去学校。",
        "answerPy": "Wǒ zuò gōngjiāochē qù xuéxiào.",
        "note": "坐公交车 — đi xe buýt.",
        "pair": "坐 + phương tiện"
      },
      {
        "promptLang": "vi",
        "prompt": "Trên xe buýt có rất nhiều người.",
        "answer": "公交车上有很多人。",
        "answerPy": "Gōngjiāochē shang yǒu hěn duō rén.",
        "note": "公交车上 — trên xe buýt.",
        "pair": "nơi chốn + 有 + N"
      }
    ]
  },
  {
    "n": 2,
    "zh": "但",
    "py": "dàn",
    "pos": "Liên từ",
    "vn": "nhưng, nhưng mà",
    "hv": "đãn",
    "em": "↔️",
    "lesson": 1,
    "ex_zh": "有，但车站有点儿远。",
    "ex_py": "Yǒu, dàn chēzhàn yǒudiǎnr yuǎn.",
    "ex_vn": "Có đấy, nhưng bến xe buýt hơi xa.",
    "exList": [
      {
        "zh": "有，但车站有点儿远。",
        "py": "Yǒu, dàn chēzhàn yǒudiǎnr yuǎn.",
        "vn": "Có đấy, nhưng bến xe buýt hơi xa."
      },
      {
        "zh": "李文让我去接他的朋友，但我太忙了。",
        "py": "Lǐ Wén ràng wǒ qù jiē tā de péngyou, dàn wǒ tài máng le.",
        "vn": "Lý Văn nhờ tôi đi đón bạn của cậu ấy, nhưng tôi bận quá."
      }
    ],
    "hanzi": [
      {
        "c": "但",
        "p": "dàn",
        "type": "形声字 · Chữ hình thanh",
        "st": 7,
        "ord": "亻 → 日 → 一",
        "rad": "亻 (nhân đứng)",
        "mean": "nhưng, chỉ",
        "tip": "但 = 但是 dạng ngắn, hay dùng trong văn viết và khẩu ngữ nhanh.",
        "cf": "",
        "w": "但 / 但是"
      }
    ],
    "colloFull": [
      {
        "zh": "但是",
        "py": "dànshì",
        "vn": "nhưng mà"
      },
      {
        "zh": "远但方便",
        "py": "yuǎn dàn fāngbiàn",
        "vn": "xa nhưng tiện"
      },
      {
        "zh": "但不贵",
        "py": "dàn bú guì",
        "vn": "nhưng không đắt"
      },
      {
        "zh": "但我不去",
        "py": "dàn wǒ bú qù",
        "vn": "nhưng tôi không đi"
      }
    ],
    "patterns": [
      {
        "s": "câu 1，但 + câu 2",
        "m": "Nhưng — nối hai vế trái ngược nhau"
      },
      {
        "s": "但 = 但是 — 但 ngắn gọn hơn, hay dùng khi nói"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỗ đó rất xa, nhưng đi xe buýt rất tiện.",
        "answer": "那里很远，但坐公交车很方便。",
        "answerPy": "Nàli hěn yuǎn, dàn zuò gōngjiāochē hěn fāngbiàn.",
        "note": "但 nối hai vế trái ngược nhau.",
        "pair": "……但……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bộ quần áo này đẹp, nhưng không đắt.",
        "answer": "这件衣服很漂亮，但不贵。",
        "answerPy": "Zhè jiàn yīfu hěn piàoliang, dàn bú guì.",
        "note": "但 = 但是, 但 ngắn gọn hơn.",
        "pair": "……但……"
      }
    ]
  },
  {
    "n": 3,
    "zh": "车站",
    "py": "chēzhàn",
    "pos": "Danh từ",
    "vn": "bến xe, trạm xe",
    "hv": "xa trạm",
    "em": "🚏",
    "img": "/images/hsk2v3-bai-2/chezhan.jpg",
    "lesson": 1,
    "ex_zh": "去北京大学的车站在哪儿？",
    "ex_py": "Qù Běijīng Dàxué de chēzhàn zài nǎr?",
    "ex_vn": "Bến xe đi Đại học Bắc Kinh ở đâu?",
    "exList": [
      {
        "zh": "去北京大学的车站在哪儿？",
        "py": "Qù Běijīng Dàxué de chēzhàn zài nǎr?",
        "vn": "Bến xe đi Đại học Bắc Kinh ở đâu?"
      },
      {
        "zh": "车站有点儿远。",
        "py": "Chēzhàn yǒudiǎnr yuǎn.",
        "vn": "Bến xe hơi xa."
      }
    ],
    "hanzi": [
      {
        "c": "车",
        "p": "chē",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "一→𠃌→丨",
        "rad": "车 (xa – tự thành bộ)",
        "mean": "xe",
        "tip": "Hình bánh xe nhìn từ trên xuống → XE.",
        "cf": "东 (dōng – \"phía đông\", hình dạng gần giống\")",
        "w": "车站 / 开车 / 坐车"
      },
      {
        "c": "站",
        "p": "zhàn",
        "type": "形声字 · Chữ hình thanh",
        "st": 10,
        "ord": "立 → 占",
        "rad": "立 (lập – đứng)",
        "mean": "đứng; ga, bến",
        "tip": "Bộ 立 (đứng) — chỗ xe dừng cho người đứng đợi.",
        "cf": "",
        "w": "车站 / 站起来"
      }
    ],
    "colloFull": [
      {
        "zh": "公交车站",
        "py": "gōngjiāochē zhàn",
        "vn": "bến xe buýt"
      },
      {
        "zh": "在车站等",
        "py": "zài chēzhàn děng",
        "vn": "đợi ở bến xe"
      },
      {
        "zh": "去车站",
        "py": "qù chēzhàn",
        "vn": "ra bến xe"
      },
      {
        "zh": "车站前面",
        "py": "chēzhàn qiánmiàn",
        "vn": "trước bến xe"
      }
    ],
    "patterns": [
      {
        "s": "在 / 去 + 车站",
        "m": "Ở bến xe, ra bến xe"
      },
      {
        "s": "车 + 站",
        "m": "Chỗ dừng (站) của xe (车)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Xin hỏi, bến xe buýt ở đâu ạ?",
        "answer": "请问，公交车站在哪里？",
        "answerPy": "Qǐngwèn, gōngjiāo chēzhàn zài nǎli?",
        "note": "请问 đặt đầu câu cho lễ phép.",
        "pair": "在哪里？"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi đợi bạn ở bến xe nhé.",
        "answer": "我在车站等你吧。",
        "answerPy": "Wǒ zài chēzhàn děng nǐ ba.",
        "note": "Nơi chốn đứng trước động từ.",
        "pair": "在……等"
      }
    ]
  },
  {
    "n": 4,
    "zh": "远",
    "py": "yuǎn",
    "pos": "Tính từ",
    "vn": "xa",
    "hv": "viễn",
    "em": "📏",
    "img": "/images/hsk2v3-bai-2/yuan.jpg",
    "lesson": 1,
    "ex_zh": "你家太远了。",
    "ex_py": "Nǐ jiā tài yuǎn le.",
    "ex_vn": "Nhà bạn xa quá.",
    "exList": [
      {
        "zh": "你家太远了。",
        "py": "Nǐ jiā tài yuǎn le.",
        "vn": "Nhà bạn xa quá."
      },
      {
        "zh": "就在前边，不远。",
        "py": "Jiù zài qiánbian, bù yuǎn.",
        "vn": "Ngay phía trước thôi, không xa."
      }
    ],
    "hanzi": [
      {
        "c": "远",
        "p": "yuǎn",
        "type": "形声字 · Chữ hình thanh",
        "st": 7,
        "ord": "元 → 辶",
        "rad": "辶 (sước – đi)",
        "mean": "xa",
        "tip": "Bộ 辶 (bước đi) — phải đi lâu tức là xa. Trái nghĩa: 近 (gần).",
        "cf": "近 (jìn – gần)",
        "w": "远 / 不远 / 远方"
      }
    ],
    "colloFull": [
      {
        "zh": "很远",
        "py": "hěn yuǎn",
        "vn": "rất xa"
      },
      {
        "zh": "不远",
        "py": "bù yuǎn",
        "vn": "không xa"
      },
      {
        "zh": "太远了",
        "py": "tài yuǎn le",
        "vn": "xa quá"
      },
      {
        "zh": "离这里很远",
        "py": "lí zhèlǐ hěn yuǎn",
        "vn": "cách đây rất xa"
      }
    ],
    "patterns": [
      {
        "s": "离 + nơi chốn + 很远",
        "m": "Cách nơi nào đó rất xa"
      },
      {
        "s": "远 ↔ 近",
        "m": "Xa ↔ gần"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sân bay cách đây rất xa.",
        "answer": "机场离这里很远。",
        "answerPy": "Jīchǎng lí zhèli hěn yuǎn.",
        "note": "离 + nơi chốn + 很远 — cách nơi nào rất xa.",
        "pair": "离……很远"
      },
      {
        "promptLang": "vi",
        "prompt": "Trường học không xa, đi bộ mười phút là đến.",
        "answer": "学校不远，走十分钟就到。",
        "answerPy": "Xuéxiào bù yuǎn, zǒu shí fēnzhōng jiù dào.",
        "note": "就 nhấn ý là đến ngay.",
        "pair": "就 + V"
      }
    ]
  },
  {
    "n": 5,
    "zh": "打车",
    "py": "dǎchē",
    "pos": "Động từ (ly hợp)",
    "vn": "gọi taxi, bắt xe",
    "hv": "đả xa",
    "em": "🚕",
    "img": "/images/hsk2v3-bai-2/dache.jpg",
    "lesson": 1,
    "ex_zh": "我们还是打车去吧。",
    "ex_py": "Wǒmen háishi dǎchē qù ba.",
    "ex_vn": "Chúng ta vẫn nên gọi taxi đi thôi.",
    "exList": [
      {
        "zh": "我们还是打车去吧。",
        "py": "Wǒmen háishi dǎchē qù ba.",
        "vn": "Chúng ta vẫn nên gọi taxi đi thôi."
      },
      {
        "zh": "这儿好打车吗？",
        "py": "Zhèr hǎo dǎchē ma?",
        "vn": "Ở đây gọi taxi có dễ không?"
      }
    ],
    "hanzi": [
      {
        "c": "打",
        "p": "dǎ",
        "type": "形声字 · Chữ hình thanh",
        "st": 5,
        "ord": "扌 → 丁",
        "rad": "扌 (thủ – tay)",
        "mean": "đánh; làm (nhiều nghĩa)",
        "tip": "打 ghép rất nhiều từ: 打车, 打电话, 打球.",
        "cf": "",
        "w": "打车 / 打电话 / 打篮球"
      },
      {
        "c": "车",
        "p": "chē",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "一→𠃌→丨",
        "rad": "车 (xa – tự thành bộ)",
        "mean": "xe",
        "tip": "Hình bánh xe nhìn từ trên xuống → XE.",
        "cf": "东 (dōng – \"phía đông\", hình dạng gần giống\")",
        "w": "打车 / 开车 / 坐车"
      }
    ],
    "colloFull": [
      {
        "zh": "打车去",
        "py": "dǎchē qù",
        "vn": "bắt taxi đi"
      },
      {
        "zh": "打车来",
        "py": "dǎchē lái",
        "vn": "bắt taxi đến"
      },
      {
        "zh": "想打车",
        "py": "xiǎng dǎchē",
        "vn": "muốn bắt taxi"
      },
      {
        "zh": "打车很快",
        "py": "dǎchē hěn kuài",
        "vn": "bắt taxi rất nhanh"
      }
    ],
    "patterns": [
      {
        "s": "打车 + 去 / 来 + nơi chốn",
        "m": "Bắt taxi đi đâu"
      },
      {
        "s": "打车 = 坐出租车 — 打车 là cách nói khẩu ngữ, ngắn hơn"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Muộn rồi, chúng ta bắt taxi đi thôi.",
        "answer": "已经很晚了，我们打车去吧。",
        "answerPy": "Yǐjīng hěn wǎn le, wǒmen dǎchē qù ba.",
        "note": "打车 = 坐出租车, cách nói khẩu ngữ.",
        "pair": "已经……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi không muốn bắt taxi, tôi muốn đi xe buýt.",
        "answer": "我不想打车，我想坐公交车。",
        "answerPy": "Wǒ bù xiǎng dǎchē, wǒ xiǎng zuò gōngjiāochē.",
        "note": "Phủ định đặt trước 想.",
        "pair": "不想 + V"
      }
    ]
  },
  {
    "n": 6,
    "zh": "还是",
    "py": "háishi",
    "pos": "Phó từ",
    "vn": "vẫn, tốt hơn là…",
    "hv": "hoàn thị",
    "em": "👍",
    "lesson": 1,
    "ex_zh": "还是别看电影了。",
    "ex_py": "Háishi bié kàn diànyǐng le.",
    "ex_vn": "Thôi đừng xem phim nữa.",
    "exList": [
      {
        "zh": "还是别看电影了。",
        "py": "Háishi bié kàn diànyǐng le.",
        "vn": "Thôi đừng xem phim nữa."
      },
      {
        "zh": "明天有雨，我们还是今天去吧。",
        "py": "Míngtiān yǒu yǔ, wǒmen háishi jīntiān qù ba.",
        "vn": "Mai có mưa, chúng ta vẫn nên đi hôm nay thì hơn."
      }
    ],
    "hanzi": [
      {
        "c": "还",
        "p": "hái",
        "type": "形声字 · Chữ hình thanh",
        "st": 7,
        "ord": "不 → 辶",
        "rad": "辶 (sước – đi)",
        "mean": "còn, vẫn",
        "tip": "Đọc hái nghĩa \"còn, vẫn\"; đọc huán nghĩa \"trả lại\".",
        "cf": "",
        "w": "还是 / 还有 / 还书 (huán)"
      },
      {
        "c": "是",
        "p": "shì",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "日(nhật) trên → 疋(sơ biến thể) dưới",
        "rad": "日 (nhật – mặt trời)",
        "mean": "là, đúng",
        "tip": "日(mặt trời) luôn ĐÚNG giờ mọc → mở rộng thành nghĩa \"ĐÚNG, LÀ\".",
        "cf": "定 (dìng – \"quyết định\")",
        "w": "还是 / 是学生 / 不是"
      }
    ],
    "colloFull": [
      {
        "zh": "坐公交车还是打车",
        "py": "zuò gōngjiāochē háishi dǎchē",
        "vn": "đi buýt hay bắt taxi"
      },
      {
        "zh": "你还是我",
        "py": "nǐ háishi wǒ",
        "vn": "bạn hay tôi"
      },
      {
        "zh": "今天还是明天",
        "py": "jīntiān háishi míngtiān",
        "vn": "hôm nay hay ngày mai"
      },
      {
        "zh": "还是这个好",
        "py": "háishi zhège hǎo",
        "vn": "vẫn là cái này tốt hơn"
      }
    ],
    "patterns": [
      {
        "s": "A 还是 B？",
        "m": "Câu hỏi lựa chọn: 你坐公交车还是打车？"
      },
      {
        "s": "Câu đã có 还是 thì KHÔNG thêm 吗"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn đi xe buýt hay bắt taxi?",
        "answer": "你坐公交车还是打车？",
        "answerPy": "Nǐ zuò gōngjiāochē háishi dǎchē?",
        "note": "Câu đã có 还是 thì không thêm 吗.",
        "pair": "A 还是 B？"
      },
      {
        "promptLang": "vi",
        "prompt": "Chúng ta đi hôm nay hay ngày mai?",
        "answer": "我们今天去还是明天去？",
        "answerPy": "Wǒmen jīntiān qù háishi míngtiān qù?",
        "note": "Câu hỏi lựa chọn hai khả năng.",
        "pair": "A 还是 B？"
      }
    ]
  },
  {
    "n": 7,
    "zh": "啊",
    "py": "a",
    "pos": "Trợ từ",
    "vn": "à, nhỉ, thế (trợ từ ngữ khí)",
    "hv": "a",
    "em": "❗",
    "lesson": 2,
    "ex_zh": "学校里人真多啊！",
    "ex_py": "Xuéxiào li rén zhēn duō a!",
    "ex_vn": "Trường đông người quá!",
    "exList": [
      {
        "zh": "学校里人真多啊！",
        "py": "Xuéxiào li rén zhēn duō a!",
        "vn": "Trường đông người quá!"
      },
      {
        "zh": "天啊！有的还不到二十块钱。",
        "py": "Tiān a! Yǒude hái bú dào èrshí kuài qián.",
        "vn": "Trời ơi! Có vé còn chưa tới 20 tệ."
      }
    ],
    "hanzi": [
      {
        "c": "啊",
        "p": "a",
        "type": "形声字 · Chữ hình thanh",
        "st": 10,
        "ord": "口 → 阝 → 可",
        "rad": "口 (khẩu – miệng)",
        "mean": "trợ từ cảm thán",
        "tip": "Bộ 口 cho biết đây là tiếng thốt ra, dùng cuối câu cảm thán.",
        "cf": "",
        "w": "真多啊 / 天啊"
      }
    ],
    "colloFull": [
      {
        "zh": "好啊",
        "py": "hǎo a",
        "vn": "được đấy"
      },
      {
        "zh": "是啊",
        "py": "shì a",
        "vn": "đúng vậy"
      },
      {
        "zh": "太远了啊",
        "py": "tài yuǎn le a",
        "vn": "xa quá đi"
      },
      {
        "zh": "你来了啊",
        "py": "nǐ lái le a",
        "vn": "bạn đến rồi à"
      }
    ],
    "patterns": [
      {
        "s": "câu + 啊",
        "m": "Trợ từ cuối câu, nghe thân mật hơn"
      },
      {
        "s": "好啊 · 是啊 — hai câu đáp đồng tình rất hay dùng"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Được đấy! Vậy thì chiều nay chúng ta đi nhé.",
        "answer": "好啊！那今天下午我们去吧。",
        "answerPy": "Hǎo a! Nà jīntiān xiàwǔ wǒmen qù ba.",
        "note": "好啊 là câu đáp đồng tình.",
        "pair": "好啊！"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn đến rồi à! Mời ngồi.",
        "answer": "你来了啊！请坐。",
        "answerPy": "Nǐ lái le a! Qǐng zuò.",
        "note": "啊 cuối câu nghe thân mật hơn.",
        "pair": "……啊"
      }
    ]
  },
  {
    "n": 8,
    "zh": "万",
    "py": "wàn",
    "pos": "Số từ",
    "vn": "vạn (mười nghìn)",
    "hv": "vạn",
    "em": "🔟",
    "lesson": 2,
    "ex_zh": "北京大学有四万多名学生。",
    "ex_py": "Běijīng Dàxué yǒu sìwàn duō míng xuésheng.",
    "ex_vn": "Đại học Bắc Kinh có hơn bốn vạn sinh viên.",
    "exList": [
      {
        "zh": "北京大学有四万多名学生。",
        "py": "Běijīng Dàxué yǒu sìwàn duō míng xuésheng.",
        "vn": "Đại học Bắc Kinh có hơn bốn vạn sinh viên."
      },
      {
        "zh": "这个体育馆能坐两万人。",
        "py": "Zhège tǐyùguǎn néng zuò liǎngwàn rén.",
        "vn": "Nhà thi đấu này chứa được hai vạn người."
      }
    ],
    "hanzi": [
      {
        "c": "万",
        "p": "wàn",
        "type": "象形字 · Chữ tượng hình",
        "st": 3,
        "ord": "一 → 𠃌 → 丿",
        "rad": "一 (nhất)",
        "mean": "vạn, mười nghìn",
        "tip": "一万 = 10 000; 四万多 = hơn bốn vạn (hơn 40 000).",
        "cf": "方 (fāng)",
        "w": "一万 / 四万多 / 千万"
      }
    ],
    "colloFull": [
      {
        "zh": "一万",
        "py": "yíwàn",
        "vn": "một vạn"
      },
      {
        "zh": "两万",
        "py": "liǎngwàn",
        "vn": "hai vạn"
      },
      {
        "zh": "一万块钱",
        "py": "yíwàn kuài qián",
        "vn": "một vạn tệ"
      },
      {
        "zh": "三万名学生",
        "py": "sānwàn míng xuésheng",
        "vn": "ba vạn học sinh"
      }
    ],
    "patterns": [
      {
        "s": "số + 万",
        "m": "Bao nhiêu vạn: 一万 = 10.000"
      },
      {
        "s": "百 → 千 → 万",
        "m": "Tiếng Trung đếm theo vạn, không theo \"chục nghìn\""
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cái máy tính này một vạn tệ.",
        "answer": "这个电脑一万块钱。",
        "answerPy": "Zhège diànnǎo yí wàn kuài qián.",
        "note": "一万 = 10.000.",
        "pair": "……块钱"
      },
      {
        "promptLang": "vi",
        "prompt": "Đại học Bắc Kinh có ba vạn sinh viên.",
        "answer": "北京大学有三万名学生。",
        "answerPy": "Běijīng Dàxué yǒu sān wàn míng xuésheng.",
        "note": "Người Trung Quốc đếm theo vạn.",
        "pair": "……有……"
      }
    ]
  },
  {
    "n": 9,
    "zh": "名",
    "py": "míng",
    "pos": "Lượng từ / Danh từ",
    "vn": "(lượng từ chỉ người); tên, thứ hạng",
    "hv": "danh",
    "em": "🧑‍🎓",
    "img": "/images/hsk2v3-bai-2/ming.jpg",
    "lesson": 2,
    "ex_zh": "北京大学有三千多名外国学生。",
    "ex_py": "Běijīng Dàxué yǒu sānqiān duō míng wàiguó xuésheng.",
    "ex_vn": "Đại học Bắc Kinh có hơn ba nghìn sinh viên nước ngoài.",
    "exList": [
      {
        "zh": "北京大学有三千多名外国学生。",
        "py": "Běijīng Dàxué yǒu sānqiān duō míng wàiguó xuésheng.",
        "vn": "Đại học Bắc Kinh có hơn ba nghìn sinh viên nước ngoài."
      },
      {
        "zh": "他考试得了第一名。",
        "py": "Tā kǎoshì déle dì-yī míng.",
        "vn": "Cậu ấy thi được hạng nhất."
      }
    ],
    "hanzi": [
      {
        "c": "名",
        "p": "míng",
        "type": "会意字 · Chữ hội ý",
        "st": 6,
        "ord": "夕 → 口",
        "rad": "口 (khẩu – miệng)",
        "mean": "tên; lượng từ chỉ người",
        "tip": "夕 (tối) + 口 (miệng): trời tối phải xưng tên để nhận ra nhau.",
        "cf": "",
        "w": "一名学生 / 名字 / 第一名"
      }
    ],
    "colloFull": [
      {
        "zh": "一名学生",
        "py": "yì míng xuésheng",
        "vn": "một học sinh"
      },
      {
        "zh": "三万名学生",
        "py": "sānwàn míng xuésheng",
        "vn": "ba vạn học sinh"
      },
      {
        "zh": "几名老师",
        "py": "jǐ míng lǎoshī",
        "vn": "mấy giáo viên"
      },
      {
        "zh": "一名医生",
        "py": "yì míng yīshēng",
        "vn": "một bác sĩ"
      }
    ],
    "patterns": [
      {
        "s": "số + 名 + người",
        "m": "Lượng từ 名 dùng cho người, trang trọng hơn 个"
      },
      {
        "s": "名 (lượng từ) và 名字 (tên) — cùng chữ 名"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Lớp chúng tôi có hai mươi học sinh.",
        "answer": "我们班有二十名学生。",
        "answerPy": "Wǒmen bān yǒu èrshí míng xuésheng.",
        "note": "名 trang trọng hơn 个 khi đếm người.",
        "pair": "……有……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chị tôi là một bác sĩ.",
        "answer": "我姐姐是一名医生。",
        "answerPy": "Wǒ jiějie shì yì míng yīshēng.",
        "note": "名 (lượng từ) và 名字 (tên) — cùng chữ 名.",
        "pair": "是……"
      }
    ]
  },
  {
    "n": 10,
    "zh": "网上",
    "py": "wǎngshang",
    "pos": "Danh từ",
    "vn": "trên mạng",
    "hv": "võng thượng",
    "em": "🌐",
    "img": "/images/hsk2v3-bai-2/wangshang.jpg",
    "lesson": 2,
    "ex_zh": "是网上说的。",
    "ex_py": "Shì wǎngshang shuō de.",
    "ex_vn": "Là thông tin trên mạng nói vậy.",
    "exList": [
      {
        "zh": "是网上说的。",
        "py": "Shì wǎngshang shuō de.",
        "vn": "Là thông tin trên mạng nói vậy."
      },
      {
        "zh": "我喜欢在网上买东西。",
        "py": "Wǒ xǐhuan zài wǎngshang mǎi dōngxi.",
        "vn": "Tôi thích mua đồ trên mạng."
      }
    ],
    "hanzi": [
      {
        "c": "网",
        "p": "wǎng",
        "type": "象形字 · Chữ tượng hình",
        "st": 6,
        "ord": "冂 → 㐅 → 㐅",
        "rad": "冂 (quynh)",
        "mean": "lưới, mạng",
        "tip": "Hình cái lưới đan — ngày nay chỉ mạng Internet.",
        "cf": "",
        "w": "网上 / 上网 / 网站"
      },
      {
        "c": "上",
        "p": "shàng",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "丨(sổ) → 一(ngang ngắn) → 一(ngang dài)",
        "rad": "一 (nhất – nét ngang)",
        "mean": "lên, trên",
        "tip": "Một vật được đặt phía TRÊN một đường ngang (mặt đất) → chỉ vị trí Ở TRÊN, hướng đi LÊN.",
        "cf": "下 (xià – \"xuống\", trái nghĩa, dễ nhầm vì hình đối xứng)",
        "w": "网上 / 上车 / 上学"
      }
    ],
    "colloFull": [
      {
        "zh": "在网上",
        "py": "zài wǎngshang",
        "vn": "trên mạng"
      },
      {
        "zh": "网上买票",
        "py": "wǎngshang mǎi piào",
        "vn": "mua vé trên mạng"
      },
      {
        "zh": "网上的东西",
        "py": "wǎngshang de dōngxi",
        "vn": "đồ trên mạng"
      },
      {
        "zh": "网上看电影",
        "py": "wǎngshang kàn diànyǐng",
        "vn": "xem phim trên mạng"
      }
    ],
    "patterns": [
      {
        "s": "在 + 网上 + động từ",
        "m": "Làm gì trên mạng: 在网上买票"
      },
      {
        "s": "网 + 上",
        "m": "Trên (上) mạng (网) — 上 đứng sau như 桌子上"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi mua vé máy bay trên mạng.",
        "answer": "我在网上买飞机票。",
        "answerPy": "Wǒ zài wǎngshàng mǎi fēijī piào.",
        "note": "在网上 + động từ — làm gì trên mạng.",
        "pair": "在……买"
      },
      {
        "promptLang": "vi",
        "prompt": "Buổi tối tôi thích xem phim trên mạng.",
        "answer": "晚上我喜欢在网上看电影。",
        "answerPy": "Wǎnshang wǒ xǐhuan zài wǎngshàng kàn diànyǐng.",
        "note": "网 + 上 — 上 đứng sau như 桌子上.",
        "pair": "在……看"
      }
    ]
  },
  {
    "n": 11,
    "zh": "外国",
    "py": "wàiguó",
    "pos": "Danh từ",
    "vn": "nước ngoài",
    "hv": "ngoại quốc",
    "em": "🌍",
    "img": "/images/hsk2v3-bai-2/waiguo.jpg",
    "lesson": 2,
    "ex_zh": "北京大学有很多外国学生。",
    "ex_py": "Běijīng Dàxué yǒu hěn duō wàiguó xuésheng.",
    "ex_vn": "Đại học Bắc Kinh có rất nhiều sinh viên nước ngoài.",
    "exList": [
      {
        "zh": "北京大学有很多外国学生。",
        "py": "Běijīng Dàxué yǒu hěn duō wàiguó xuésheng.",
        "vn": "Đại học Bắc Kinh có rất nhiều sinh viên nước ngoài."
      },
      {
        "zh": "我有一个外国朋友。",
        "py": "Wǒ yǒu yí ge wàiguó péngyou.",
        "vn": "Tôi có một người bạn nước ngoài."
      }
    ],
    "hanzi": [
      {
        "c": "外",
        "p": "wài",
        "type": "会意字 · Chữ hội ý",
        "st": 5,
        "ord": "夕 → 卜",
        "rad": "夕 (tịch – chiều tối)",
        "mean": "ngoài",
        "tip": "Trái nghĩa với 里 (trong), 内 (nội).",
        "cf": "",
        "w": "外国 / 外边 / 外面"
      },
      {
        "c": "国",
        "p": "guó",
        "type": "全包围结构 · Bao vây toàn phần",
        "st": 8,
        "ord": "囗(vi) bao ngoài → 玉(ngọc, biến thể) bên trong",
        "rad": "囗 (vi – vây quanh, bao bọc)",
        "mean": "nước, quốc gia",
        "tip": "囗(đường biên giới bao quanh) + 玉(ngọc quý) → một vùng đất có ĐƯỜNG BIÊN bao bọc lấy báu vật (ngọc) bên trong, tượng trưng cho một QUỐC GIA.",
        "cf": "固 (gù – \"vững chắc\", cũng có 囗 bao ngoài nhưng bên trong là 古\")",
        "w": "外国 / 中国 / 法国"
      }
    ],
    "colloFull": [
      {
        "zh": "外国人",
        "py": "wàiguó rén",
        "vn": "người nước ngoài"
      },
      {
        "zh": "外国学生",
        "py": "wàiguó xuésheng",
        "vn": "học sinh nước ngoài"
      },
      {
        "zh": "去外国",
        "py": "qù wàiguó",
        "vn": "ra nước ngoài"
      },
      {
        "zh": "外国的东西",
        "py": "wàiguó de dōngxi",
        "vn": "đồ nước ngoài"
      }
    ],
    "patterns": [
      {
        "s": "外国 + 人 / 学生",
        "m": "Người, học sinh nước ngoài"
      },
      {
        "s": "外 + 国",
        "m": "Nước (国) bên ngoài (外)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Lớp chúng tôi có mấy học sinh nước ngoài.",
        "answer": "我们班有几名外国学生。",
        "answerPy": "Wǒmen bān yǒu jǐ míng wàiguó xuésheng.",
        "note": "外国学生 — học sinh nước ngoài.",
        "pair": "……有……"
      },
      {
        "promptLang": "vi",
        "prompt": "Sang năm tôi muốn ra nước ngoài du lịch.",
        "answer": "明年我想去外国旅游。",
        "answerPy": "Míngnián wǒ xiǎng qù wàiguó lǚyóu.",
        "note": "外 + 国 — nước bên ngoài.",
        "pair": "想 + V"
      }
    ]
  },
  {
    "n": 12,
    "zh": "间",
    "py": "jiān",
    "pos": "Lượng từ",
    "vn": "gian, căn (phòng)",
    "hv": "gian",
    "em": "🚪",
    "lesson": 2,
    "ex_zh": "那边就有一间教室。",
    "ex_py": "Nàbiān jiù yǒu yì jiān jiàoshì.",
    "ex_vn": "Đằng kia có một phòng học.",
    "exList": [
      {
        "zh": "那边就有一间教室。",
        "py": "Nàbiān jiù yǒu yì jiān jiàoshì.",
        "vn": "Đằng kia có một phòng học."
      },
      {
        "zh": "那是一间大教室。",
        "py": "Nà shì yì jiān dà jiàoshì.",
        "vn": "Đó là một phòng học lớn."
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
        "mean": "khoảng, gian phòng",
        "tip": "门 (cửa) + 日 (mặt trời): ánh nắng lọt qua khe cửa — nghĩa \"khoảng giữa\".",
        "cf": "",
        "w": "一间教室 / 房间 / 时间"
      }
    ],
    "colloFull": [
      {
        "zh": "一间教室",
        "py": "yì jiān jiàoshì",
        "vn": "một phòng học"
      },
      {
        "zh": "两间房间",
        "py": "liǎng jiān fángjiān",
        "vn": "hai căn phòng"
      },
      {
        "zh": "几间",
        "py": "jǐ jiān",
        "vn": "mấy gian"
      },
      {
        "zh": "这间教室",
        "py": "zhè jiān jiàoshì",
        "vn": "phòng học này"
      }
    ],
    "patterns": [
      {
        "s": "số + 间 + phòng",
        "m": "Lượng từ 间 dùng cho phòng ốc"
      },
      {
        "s": "✗ 一个教室 → ✓ 一间教室"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trường chúng tôi có ba mươi phòng học.",
        "answer": "我们学校有三十间教室。",
        "answerPy": "Wǒmen xuéxiào yǒu sānshí jiān jiàoshì.",
        "note": "✗ 一个教室 → ✓ 一间教室.",
        "pair": "……有……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nhà tôi có ba căn phòng.",
        "answer": "我家有三间房间。",
        "answerPy": "Wǒ jiā yǒu sān jiān fángjiān.",
        "note": "间 dùng cho phòng ốc.",
        "pair": "……有……"
      }
    ]
  },
  {
    "n": 13,
    "zh": "教室",
    "py": "jiàoshì",
    "pos": "Danh từ",
    "vn": "phòng học, lớp học",
    "hv": "giáo thất",
    "em": "🏫",
    "img": "/images/hsk2v3-bai-2/jiaoshi.jpg",
    "lesson": 2,
    "ex_zh": "教室里有二十多个学生。",
    "ex_py": "Jiàoshì li yǒu èrshí duō ge xuésheng.",
    "ex_vn": "Trong phòng học có hơn hai mươi học sinh.",
    "exList": [
      {
        "zh": "教室里有二十多个学生。",
        "py": "Jiàoshì li yǒu èrshí duō ge xuésheng.",
        "vn": "Trong phòng học có hơn hai mươi học sinh."
      },
      {
        "zh": "我们明天要去那儿上课。",
        "py": "Wǒmen míngtiān yào qù nàr shàngkè.",
        "vn": "Ngày mai chúng tôi sẽ đến đó học."
      }
    ],
    "hanzi": [
      {
        "c": "教",
        "p": "jiāo",
        "type": "会意字 · Chữ hội ý",
        "st": 11,
        "ord": "孝 → 攵",
        "rad": "攵 (phốc)",
        "mean": "dạy",
        "tip": "教 cũng là câu hai tân ngữ: 教 + người + môn học.",
        "cf": "学 (xué – học)",
        "w": "教室 / 教 / 教我们中文"
      },
      {
        "c": "室",
        "p": "shì",
        "type": "形声字 · Chữ hình thanh",
        "st": 9,
        "ord": "宀 → 至",
        "rad": "宀 (miên – mái nhà)",
        "mean": "phòng, buồng",
        "tip": "Bộ 宀 (mái nhà) cho biết chữ chỉ một căn phòng.",
        "cf": "",
        "w": "教室 / 办公室 / 洗手间"
      }
    ],
    "colloFull": [
      {
        "zh": "一间教室",
        "py": "yì jiān jiàoshì",
        "vn": "một phòng học"
      },
      {
        "zh": "在教室",
        "py": "zài jiàoshì",
        "vn": "ở phòng học"
      },
      {
        "zh": "教室里",
        "py": "jiàoshì li",
        "vn": "trong phòng học"
      },
      {
        "zh": "去教室",
        "py": "qù jiàoshì",
        "vn": "đến phòng học"
      }
    ],
    "patterns": [
      {
        "s": "在 + 教室 + 里",
        "m": "Ở trong phòng học"
      },
      {
        "s": "教 + 室",
        "m": "Phòng (室) dạy học (教)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Thầy đang ở trong phòng học.",
        "answer": "老师正在教室里。",
        "answerPy": "Lǎoshī zhèngzài jiàoshì li.",
        "note": "教室里 — trong phòng học.",
        "pair": "在……里"
      },
      {
        "promptLang": "vi",
        "prompt": "Phòng học này rất lớn, có năm mươi cái ghế.",
        "answer": "这间教室很大，有五十个椅子。",
        "answerPy": "Zhè jiān jiàoshì hěn dà, yǒu wǔshí ge yǐzi.",
        "note": "这间教室 — phòng học này.",
        "pair": "很 + Adj"
      }
    ]
  },
  {
    "n": 14,
    "zh": "票",
    "py": "piào",
    "pos": "Danh từ",
    "vn": "vé",
    "hv": "phiếu",
    "em": "🎟️",
    "img": "/images/hsk2v3-bai-2/piao.jpg",
    "lesson": 3,
    "ex_zh": "他们卖的电影票也很便宜。",
    "ex_py": "Tāmen mài de diànyǐngpiào yě hěn piányi.",
    "ex_vn": "Vé xem phim họ bán cũng rất rẻ.",
    "exList": [
      {
        "zh": "他们卖的电影票也很便宜。",
        "py": "Tāmen mài de diànyǐngpiào yě hěn piányi.",
        "vn": "Vé xem phim họ bán cũng rất rẻ."
      },
      {
        "zh": "有的电影票还不到二十块钱。",
        "py": "Yǒude diànyǐngpiào hái bú dào èrshí kuài qián.",
        "vn": "Có vé xem phim còn chưa tới hai mươi tệ."
      }
    ],
    "hanzi": [
      {
        "c": "票",
        "p": "piào",
        "type": "会意字 · Chữ hội ý",
        "st": 11,
        "ord": "覀 → 示",
        "rad": "示 (kỳ)",
        "mean": "vé, phiếu",
        "tip": "Ghép với loại vé: 电影票, 车票, 机票.",
        "cf": "",
        "w": "电影票 / 车票 / 门票"
      }
    ],
    "colloFull": [
      {
        "zh": "买票",
        "py": "mǎi piào",
        "vn": "mua vé"
      },
      {
        "zh": "网上买票",
        "py": "wǎngshang mǎi piào",
        "vn": "mua vé trên mạng"
      },
      {
        "zh": "一张票",
        "py": "yì zhāng piào",
        "vn": "một cái vé"
      },
      {
        "zh": "飞机票",
        "py": "fēijī piào",
        "vn": "vé máy bay"
      }
    ],
    "patterns": [
      {
        "s": "một + 张 + 票",
        "m": "Lượng từ của 票 là 张"
      },
      {
        "s": "买 + 票",
        "m": "Mua vé — 飞机票 · 火车票 đều ghép với 票"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn mua hai vé máy bay.",
        "answer": "我想买两张飞机票。",
        "answerPy": "Wǒ xiǎng mǎi liǎng zhāng fēijī piào.",
        "note": "Lượng từ của 票 là 张.",
        "pair": "想 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Vé mua trên mạng rẻ hơn một chút.",
        "answer": "在网上买的票便宜一点儿。",
        "answerPy": "Zài wǎngshàng mǎi de piào piányi yìdiǎnr.",
        "note": "在网上买的票 — vé mua trên mạng.",
        "pair": "Adj + 一点儿"
      }
    ]
  },
  {
    "n": 15,
    "zh": "别",
    "py": "bié",
    "pos": "Phó từ",
    "vn": "đừng",
    "hv": "biệt",
    "em": "🚫",
    "lesson": 3,
    "ex_zh": "还是别看电影了。",
    "ex_py": "Háishi bié kàn diànyǐng le.",
    "ex_vn": "Thôi đừng xem phim nữa.",
    "exList": [
      {
        "zh": "还是别看电影了。",
        "py": "Háishi bié kàn diànyǐng le.",
        "vn": "Thôi đừng xem phim nữa."
      },
      {
        "zh": "别忘了带护照。",
        "py": "Bié wàngle dài hùzhào.",
        "vn": "Đừng quên mang hộ chiếu."
      }
    ],
    "hanzi": [
      {
        "c": "别",
        "p": "bié",
        "type": "会意字 · Chữ hội ý",
        "st": 7,
        "ord": "口 → 力 → 刂",
        "rad": "刂 (đao – dao)",
        "mean": "khác; đừng",
        "tip": "别 + động từ = đừng làm gì: 别说话、别走。",
        "cf": "",
        "w": "别看 / 别的 / 别人"
      }
    ],
    "colloFull": [
      {
        "zh": "别去",
        "py": "bié qù",
        "vn": "đừng đi"
      },
      {
        "zh": "别说话",
        "py": "bié shuōhuà",
        "vn": "đừng nói chuyện"
      },
      {
        "zh": "别忘了",
        "py": "bié wàng le",
        "vn": "đừng quên"
      },
      {
        "zh": "别打车",
        "py": "bié dǎchē",
        "vn": "đừng bắt taxi"
      }
    ],
    "patterns": [
      {
        "s": "别 + động từ",
        "m": "Đừng làm gì — câu khuyên, ngăn lại"
      },
      {
        "s": "别 = 不要 — 别 ngắn gọn hơn, hay dùng khi nói"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trong tiết học đừng nói chuyện.",
        "answer": "上课的时候别说话。",
        "answerPy": "Shàngkè de shíhou bié shuōhuà.",
        "note": "别 = 不要, 别 ngắn gọn hơn.",
        "pair": "别 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Đừng quên mang vé nhé.",
        "answer": "别忘了票。",
        "answerPy": "Bié wàng le piào.",
        "note": "别忘了 — đừng quên.",
        "pair": "别 + V"
      }
    ]
  },
  {
    "n": 16,
    "zh": "过来",
    "py": "guòlái",
    "pos": "Động từ",
    "vn": "đến, đến đây, qua đây",
    "hv": "quá lai",
    "em": "➡️",
    "img": "/images/hsk2v3-bai-2/guolai.jpg",
    "lesson": 4,
    "ex_zh": "我们有时间还想再过来看个电影。",
    "ex_py": "Wǒmen yǒu shíjiān hái xiǎng zài guòlái kàn ge diànyǐng.",
    "ex_vn": "Nếu có thời gian chúng tôi vẫn muốn quay lại xem phim.",
    "exList": [
      {
        "zh": "我们有时间还想再过来看个电影。",
        "py": "Wǒmen yǒu shíjiān hái xiǎng zài guòlái kàn ge diànyǐng.",
        "vn": "Nếu có thời gian chúng tôi vẫn muốn quay lại xem phim."
      },
      {
        "zh": "你家太远了，我们是打车过来的。",
        "py": "Nǐ jiā tài yuǎn le, wǒmen shì dǎchē guòlái de.",
        "vn": "Nhà bạn xa quá, chúng tôi bắt taxi qua đây đấy."
      }
    ],
    "hanzi": [
      {
        "c": "过",
        "p": "guò",
        "type": "形声字 · Chữ hình thanh",
        "st": 6,
        "ord": "寸 → 辶",
        "rad": "辶 (sước – đi)",
        "mean": "qua, vượt qua",
        "tip": "过来 = đi về phía người nói; 过去 = đi xa người nói.",
        "cf": "",
        "w": "过来 / 过去 / 经过"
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
    "colloFull": [
      {
        "zh": "过来看",
        "py": "guòlái kàn",
        "vn": "lại đây xem"
      },
      {
        "zh": "走过来",
        "py": "zǒu guòlái",
        "vn": "đi lại đây"
      },
      {
        "zh": "请过来",
        "py": "qǐng guòlái",
        "vn": "mời lại đây"
      },
      {
        "zh": "过来吧",
        "py": "guòlái ba",
        "vn": "lại đây nào"
      }
    ],
    "patterns": [
      {
        "s": "V + 过来",
        "m": "Tiến về phía người nói: 走过来"
      },
      {
        "s": "过来 (lại gần mình) ↔ 过去 (đi ra xa mình)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn lại đây xem một chút.",
        "answer": "你过来看一下。",
        "answerPy": "Nǐ guòlai kàn yíxià.",
        "note": "过来 — tiến về phía người nói.",
        "pair": "V + 过来"
      },
      {
        "promptLang": "vi",
        "prompt": "Thầy ơi, mời thầy lại đây ạ.",
        "answer": "老师，请过来吧。",
        "answerPy": "Lǎoshī, qǐng guòlai ba.",
        "note": "过来 (lại gần) ↔ 过去 (ra xa).",
        "pair": "请 + V"
      }
    ]
  },
  {
    "n": 17,
    "zh": "北京大学",
    "py": "Běijīng Dàxué",
    "pos": "Danh từ riêng",
    "vn": "Đại học Bắc Kinh",
    "hv": "Bắc Kinh Đại Học",
    "em": "🎓",
    "lesson": 1,
    "ex_zh": "这儿有到北京大学的公交车吗？",
    "ex_py": "Zhèr yǒu dào Běijīng Dàxué de gōngjiāochē ma?",
    "ex_vn": "Ở đây có xe buýt đi Đại học Bắc Kinh không?",
    "exList": [
      {
        "zh": "这儿有到北京大学的公交车吗？",
        "py": "Zhèr yǒu dào Běijīng Dàxué de gōngjiāochē ma?",
        "vn": "Ở đây có xe buýt đi Đại học Bắc Kinh không?"
      },
      {
        "zh": "北京大学很大，也很漂亮。",
        "py": "Běijīng Dàxué hěn dà, yě hěn piàoliang.",
        "vn": "Đại học Bắc Kinh rất lớn và cũng rất đẹp."
      }
    ],
    "hanzi": [
      {
        "c": "北",
        "p": "běi",
        "type": "左右结构 · Trái-phải",
        "st": 5,
        "ord": "丬(biến thể, người quay lưng) trái → 匕(biến thể) phải",
        "rad": "匕 (chuỷ – tự thành bộ, gốc nghĩa \"người\")",
        "mean": "phía bắc",
        "tip": "Hình hai người quay LƯNG lại nhau (nghĩa gốc của 北 chính là \"背\") → hướng lưng ngoảnh về là hướng BẮC.",
        "cf": "比 (bǐ – \"so sánh\", hình rất giống nhưng nét móc khác hướng\")",
        "w": "北京大学 / 北京 / 北方"
      },
      {
        "c": "京",
        "p": "jīng",
        "type": "上中下结构 · Trên-giữa-dưới",
        "st": 8,
        "ord": "亠(đầu) trên → 口(khẩu) giữa → 小(biến thể) dưới",
        "rad": "亠 (đầu – nắp đậy)",
        "mean": "kinh đô, thủ đô",
        "tip": "Hình ngôi lầu cao xây trên nền đất vững (tượng hình kinh đô cổ) → nơi vua ở, KINH ĐÔ, thủ đô.",
        "cf": "亮 (liàng – \"sáng\", cũng có 亠 trên và nét dưới phức tạp\")",
        "w": "北京大学 / 北京 / 京剧"
      },
      {
        "c": "大",
        "p": "dà",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "一→ノ→乀",
        "rad": "大 (đại)",
        "mean": "to, lớn",
        "tip": "Hình người dang rộng hai tay hai chân → biểu thị sự TO LỚN.",
        "cf": "太 (tài – \"quá\", thêm 1 chấm)",
        "w": "北京大学 / 大家 / 大学"
      },
      {
        "c": "学",
        "p": "xué",
        "type": "会意字 · Chữ hội ý",
        "st": 8,
        "ord": "⺍ → 冖 → 子",
        "rad": "子 (tử – con)",
        "mean": "học",
        "tip": "北大 là cách gọi tắt của 北京大学 trong khẩu ngữ.",
        "cf": "",
        "w": "大学 / 学生 / 学校"
      }
    ],
    "colloFull": [
      {
        "zh": "去北京大学",
        "py": "qù Běijīng Dàxué",
        "vn": "đến Đại học Bắc Kinh"
      },
      {
        "zh": "在北京大学",
        "py": "zài Běijīng Dàxué",
        "vn": "ở Đại học Bắc Kinh"
      },
      {
        "zh": "北京大学的学生",
        "py": "Běijīng Dàxué de xuésheng",
        "vn": "sinh viên Đại học Bắc Kinh"
      },
      {
        "zh": "上北京大学",
        "py": "shàng Běijīng Dàxué",
        "vn": "học Đại học Bắc Kinh"
      }
    ],
    "patterns": [
      {
        "s": "上 / 去 + 北京大学",
        "m": "Học ở, đi đến Đại học Bắc Kinh"
      },
      {
        "s": "北京大学 hay gọi tắt là 北大 — trường đại học nổi tiếng nhất Trung Quốc"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sang năm em trai tôi học Đại học Bắc Kinh.",
        "answer": "明年我弟弟上北京大学。",
        "answerPy": "Míngnián wǒ dìdi shàng Běijīng Dàxué.",
        "note": "北京大学 hay gọi tắt là 北大.",
        "pair": "上 + trường"
      },
      {
        "promptLang": "vi",
        "prompt": "Đại học Bắc Kinh cách đây có xa không?",
        "answer": "北京大学离这里远吗？",
        "answerPy": "Běijīng Dàxué lí zhèli yuǎn ma?",
        "note": "离 + nơi chốn + 远吗 — hỏi xa hay gần.",
        "pair": "……吗？"
      }
    ]
  }
];

var wuData = [
  { img: '🎟️', label: '票', py: 'piào', letter: 'A' },
  { img: '🏫', label: '教室', py: 'jiàoshì', letter: 'B' },
  { img: '🚕', label: '打车', py: 'dǎchē', letter: 'C' },
  { img: '🚌', label: '公交车', py: 'gōngjiāochē', letter: 'D' },
  { img: '🚏', label: '车站', py: 'chēzhàn', letter: 'E' },
  { img: '🌐', label: '网上', py: 'wǎngshang', letter: 'F' }
];

var dialogData = [
  {
    scene: '在宾馆前台 · Ở quầy lễ tân khách sạn',
    preQuiz: [
      { q: '白家月和安妮想去哪儿？', opts: ['饭店', '车站', '北京大学'], ans: 2, py: 'Bái Jiāyuè hé Ānní xiǎng qù nǎr?', vn: 'Bạch Gia Nguyệt và Annie muốn đi đâu?', optsPy: ['Fàndiàn', 'Chēzhàn', 'Běijīng Dàxué'], optsVn: ['nhà hàng', 'bến xe', 'Đại học Bắc Kinh'] },
      { q: '白家月和安妮怎么去那儿？', opts: ['开车', '坐出租车', '坐公交车'], ans: 1, py: 'Bái Jiāyuè hé Ānní zěnme qù nàr?', vn: 'Bạch Gia Nguyệt và Annie đến đó bằng gì?', optsPy: ['Kāichē', 'Zuò chūzūchē', 'Zuò gōngjiāochē'], optsVn: ['lái xe', 'đi taxi', 'đi xe buýt'] }
    ],
    lines: [
      { sp: 0, zh: '请问，这儿有到北京大学的公交车吗？', py: 'Qǐngwèn, zhèr yǒu dào Běijīng Dàxué de gōngjiāochē ma?', vn: 'Xin hỏi, ở đây có xe buýt đi đến Đại học Bắc Kinh không?' },
      { sp: 1, zh: '有，但车站有点儿远。', py: 'Yǒu, dàn chēzhàn yǒudiǎnr yuǎn.', vn: 'Có đấy, nhưng bến xe buýt hơi xa.' },
      { sp: 0, zh: '这儿好打车吗？', py: 'Zhèr hǎo dǎchē ma?', vn: 'Ở đây gọi xe taxi có dễ không vậy?' },
      { sp: 1, zh: '好打车。', py: 'Hǎo dǎchē.', vn: 'Dễ gọi.' },
      { sp: 0, zh: '谢谢。安妮，我们还是打车去吧。', py: 'Xièxie. Ānnī, wǒmen háishi dǎchē qù ba.', vn: 'Cảm ơn! Annie, chúng ta vẫn nên gọi xe taxi đi thôi.' },
      { sp: 2, zh: '好，没问题。', py: 'Hǎo, méi wèntí.', vn: 'Được, không vấn đề gì cả.' }
    ]
  },
  {
    scene: '在北京大学 · Tham quan khuôn viên Đại học Bắc Kinh',
    preQuiz: [
      { q: '北京大学有多少学生？', opts: ['三千多', '四万多', '十万多'], ans: 1, py: 'Běijīng Dàxué yǒu duōshao xuésheng?', vn: 'Đại học Bắc Kinh có bao nhiêu sinh viên?', optsPy: ['Sānqiān duō', 'Sìwàn duō', 'Shíwàn duō'], optsVn: ['hơn 3 nghìn', 'hơn 4 vạn (40 nghìn)', 'hơn 10 vạn (100 nghìn)'] },
      { q: '白家月想在北京大学做什么？', opts: ['玩', '学习', '找教室'], ans: 1, py: 'Bái Jiāyuè xiǎng zài Běijīng Dàxué zuò shénme?', vn: 'Bạch Gia Nguyệt muốn làm gì ở Đại học Bắc Kinh?', optsPy: ['Wán', 'Xuéxí', 'Zhǎo jiàoshì'], optsVn: ['đi chơi', 'học', 'tìm phòng học'] }
    ],
    lines: [
      { sp: 0, zh: '学校里人真多啊！', py: 'Xuéxiào li rén zhēn duō a!', vn: 'Trường học đông người quá!' },
      { sp: 2, zh: '是啊，北京大学有四万多名学生呢！', py: 'Shì a, Běijīng Dàxué yǒu sìwàn duō míng xuésheng ne!', vn: 'Đúng vậy, Đại học Bắc Kinh có hơn 40 000 sinh viên.' },
      { sp: 0, zh: '你是怎么知道的？', py: 'Nǐ shì zěnme zhīdào de?', vn: 'Làm sao bạn biết được thế?' },
      { sp: 2, zh: '是网上说的，网上还说北京大学有三千多名外国学生。', py: 'Shì wǎngshang shuō de, wǎngshang hái shuō Běijīng Dàxué yǒu sānqiān duō míng wàiguó xuésheng.', vn: 'Là thông tin trên mạng nói vậy, trên mạng còn cho biết Đại học Bắc Kinh có hơn 3 000 sinh viên nước ngoài.' },
      { sp: 0, zh: '我也想来这儿学习。', py: 'Wǒ yě xiǎng lái zhèr xuéxí.', vn: 'Mình cũng muốn đến đây học tập.' },
      { sp: 2, zh: '那边就有一间教室，我们去看一下吧。', py: 'Nàbiān jiù yǒu yì jiān jiàoshì, wǒmen qù kàn yíxià ba.', vn: 'Đằng kia có một phòng học, chúng ta đến xem đi.' }
    ]
  },
  {
    scene: '在校园里 · Trong khuôn viên trường (rạp chiếu phim)',
    preQuiz: [
      { q: '安妮说北京大学里有什么？', opts: ['银行', '电影院', '公交车站'], ans: 1, py: 'Ānní shuō Běijīng Dàxué lǐ yǒu shénme?', vn: 'Annie nói trong Đại học Bắc Kinh có gì?', optsPy: ['Yínháng', 'Diànyǐngyuàn', 'Gōngjiāo chēzhàn'], optsVn: ['ngân hàng', 'rạp chiếu phim', 'bến xe buýt'] },
      { q: '有的电影票还不到多少钱？', opts: ['十块钱', '二十块钱', '三十块钱'], ans: 1, py: 'Yǒude diànyǐngpiào hái bú dào duōshao qián?', vn: 'Có loại vé xem phim chưa đến bao nhiêu tiền?', optsPy: ['Shí kuài qián', 'Èrshí kuài qián', 'Sānshí kuài qián'], optsVn: ['10 tệ', '20 tệ', '30 tệ'] }
    ],
    lines: [
      { sp: 2, zh: '家月，你看，学校里有家电影院！', py: 'Jiāyuè, nǐ kàn, xuéxiào li yǒu jiā diànyǐngyuàn!', vn: 'Gia Nguyệt, bạn nhìn kìa, trong trường có rạp chiếu phim đấy.' },
      { sp: 0, zh: '是啊，电影院还不小。', py: 'Shì a, diànyǐngyuàn hái bù xiǎo.', vn: 'Đúng rồi, rạp chiếu phim cũng không nhỏ.' },
      { sp: 2, zh: '他们卖的电影票也很便宜。', py: 'Tāmen mài de diànyǐngpiào yě hěn piányi.', vn: 'Họ bán vé xem phim cũng rất rẻ nhé.' },
      { sp: 0, zh: '天啊！有的还不到二十块钱。', py: 'Tiān a! Yǒude hái bú dào èrshí kuài qián.', vn: 'Trời, có loại vé còn không đến 20 đồng kìa.' },
      { sp: 2, zh: '那你想不想去看个电影？', py: 'Nà nǐ xiǎng bu xiǎng qù kàn ge diànyǐng?', vn: 'Thế bạn có muốn đi xem phim không?' },
      { sp: 0, zh: '还是别看电影了，北京大学就很好看！', py: 'Háishi bié kàn diànyǐng le, Běijīng Dàxué jiù hěn hǎokàn!', vn: 'Thôi đừng xem phim nữa, Đại học Bắc Kinh đã rất đẹp rồi.' }
    ]
  },
  {
    scene: '在北京大学门口 · Trước cổng trường (nhắn tin cho Trần Thiên Trung)',
    preQuiz: [
      { q: '北京大学怎么样？', opts: ['人不多', '很漂亮', '东西很贵'], ans: 1, py: 'Běijīng Dàxué zěnmeyàng?', vn: 'Đại học Bắc Kinh thế nào?', optsPy: ['Rén bù duō', 'Hěn piàoliang', 'Dōngxi hěn guì'], optsVn: ['không đông người', 'rất đẹp', 'đồ đạc rất đắt'] },
      { q: '白家月和安妮有时间还想再来北京大学做什么？', opts: ['看学生', '学中文', '看电影'], ans: 2, py: 'Bái Jiāyuè hé Ānní yǒu shíjiān hái xiǎng zài lái Běijīng Dàxué zuò shénme?', vn: 'Khi có thời gian, Bạch Gia Nguyệt và Annie còn muốn đến Đại học Bắc Kinh làm gì?', optsPy: ['Kàn xuésheng', 'Xué Zhōngwén', 'Kàn diànyǐng'], optsVn: ['ngắm sinh viên', 'học tiếng Trung', 'xem phim'] }
    ],
    lines: [
      { sp: 0, zh: '北京大学很大，有四万多名学生。', py: 'Běijīng Dàxué hěn dà, yǒu sìwàn duō míng xuésheng.', vn: 'Đại học Bắc Kinh rất lớn, có hơn 40 000 sinh viên.' },
      { sp: 0, zh: '学校很漂亮，里边还有家电影院，电影票也不贵。', py: 'Xuéxiào hěn piàoliang, lǐbian hái yǒu jiā diànyǐngyuàn, diànyǐngpiào yě bú guì.', vn: 'Trường rất đẹp, trong trường còn có rạp chiếu phim, vé xem phim cũng không đắt.' },
      { sp: 0, zh: '我们有时间还想再过来看个电影。', py: 'Wǒmen yǒu shíjiān hái xiǎng zài guòlái kàn ge diànyǐng.', vn: 'Chúng tôi vẫn muốn quay lại để xem phim nếu có thời gian.' }
    ]
  }
];

var listenData = [
  {
    audio: '机场很远，坐公交车要两个多小时，打车只要一个小时。',
    questions: [
      { q: 'Đi xe buýt ra sân bay mất bao lâu?', opts: ['Một tiếng', 'Hơn hai tiếng', 'Hai tiếng'], ans: 1, exp: '两个多小时 = hơn hai tiếng; số dưới 10: số + 个 + 多 + 小时.' },
      { q: 'Bắt taxi thì mất bao lâu?', opts: ['Hơn hai tiếng', 'Nửa tiếng', 'Một tiếng'], ans: 2, exp: '打车只要一个小时 = bắt taxi chỉ mất một tiếng.' }
    ]
  },
  {
    audio: '这个大学有一万多名学生，有三百多名是外国学生。',
    questions: [
      { q: 'Trường đại học này có bao nhiêu sinh viên?', opts: ['Hơn 10 000', 'Đúng 10 000', 'Hơn 1 000'], ans: 0, exp: '一万多 = hơn một vạn (hơn 10 000); 多 đứng sau số tròn, trước lượng từ 名.' },
      { q: 'Có bao nhiêu học sinh nước ngoài?', opts: ['Khoảng 30', 'Hơn 3 000', 'Hơn 300'], ans: 2, exp: '三百多名 = hơn 300 người; 外国学生 = học sinh nước ngoài.' }
    ]
  },
  {
    audio: '我在网上买的电影票只要三十多块钱。',
    questions: [
      { q: 'Người nói mua vé xem phim ở đâu?', opts: ['Ở rạp chiếu phim', 'Trên mạng', 'Ở siêu thị'], ans: 1, exp: '在网上买的电影票 = vé xem phim mua trên mạng; cụm 在网上买 làm định ngữ, có 的.' },
      { q: 'Vé giá bao nhiêu?', opts: ['Hơn 13 đồng', 'Đúng 30 đồng', 'Hơn 30 đồng'], ans: 2, exp: '三十多块 = hơn 30 đồng.' }
    ]
  },
  {
    audio: '外边在下雨，你别过来了，明天我去你家吧。',
    questions: [
      { q: 'Người nói bảo người kia làm gì?', opts: ['Mang ô sang', 'Đến ngay', 'Đừng sang nữa'], ans: 2, exp: '别过来了 = đừng sang (đây) nữa; 别 + động từ + 了 = thôi đừng … nữa.' },
      { q: 'Ngày mai thì sao?', opts: ['Người nói sẽ đến nhà người kia', 'Người kia đến nhà người nói', 'Hai người đi xem phim'], ans: 0, exp: '明天我去你家 = mai tôi đến nhà bạn.' }
    ]
  },
  {
    audio: '那个在看书的男学生是我哥哥的同学。',
    questions: [
      { q: 'Cậu học sinh đang đọc sách là ai?', opts: ['Anh trai người nói', 'Bạn học của anh trai người nói', 'Thầy giáo của người nói'], ans: 1, exp: '在看书的男学生 = cậu học sinh đang đọc sách; 我哥哥的同学 = bạn học của anh trai tôi.' }
    ]
  },
  {
    audio: '去北京大学的公交车很多，但车上人也很多。',
    questions: [
      { q: 'Xe buýt đi Đại học Bắc Kinh thế nào?', opts: ['Ít chuyến và vắng người', 'Nhiều chuyến nhưng đông người', 'Nhiều chuyến và vắng người'], ans: 1, exp: '公交车很多 = xe buýt nhiều; 但车上人也很多 = nhưng trên xe cũng đông người.' }
    ]
  }
];

var matchData = [
  { left: '坐', right: '公交车' },
  { left: '一间', right: '教室' },
  { left: '三千多名', right: '外国学生' },
  { left: '在网上', right: '买票' },
  { left: '车站', right: '有点儿远' },
  { left: '别', right: '过来了' },
  { left: '人真多', right: '啊' }
];

var fillData = [
  { pre: 'Trời đổ mưa, bạn khuyên bạn mình: “下雨了，你', blank: '还是', post: '打车回家吧。”', hint: '(thôi thì cứ … — chọn cách tốt hơn)', ans: '还是', exp: '还是……吧 = thôi thì cứ … đi: cân nhắc rồi đề nghị cách tốt hơn.' },
  { pre: '“你们公司有多少人？” — “两万', blank: '多', post: '人。”', hint: '(hơn — số ước lượng)', ans: '多', exp: 'Số tròn (万) + 多 = hơn …: 两万多人 = hơn hai vạn (hơn 20 000) người.' },
  { pre: '我买的这本书不贵，十五块', blank: '多', post: '。', hint: '(hơn một chút)', ans: '多', exp: 'Số có hàng đơn vị: số + lượng từ + 多: 十五块多 = hơn 15 đồng một chút; không nói 十五多块.' },
  { pre: '这家医院有三百多', blank: '名', post: '医生。', hint: '(lượng từ chỉ người)', ans: '名', exp: '名 là lượng từ cho người (trang trọng): 三百多名医生.' },
  { pre: '我家有三', blank: '间', post: '房间，我和姐姐住一间。', hint: '(lượng từ: gian, căn)', ans: '间', exp: '间 là lượng từ cho phòng: 三间房间; không dùng 个 hay 名.' },
  { pre: '“你家远吗？” — “不', blank: '远', post: '，坐公交车十分钟就到了。”', hint: '(xa)', ans: '远', exp: '远 = xa; 不远 = không xa; 就到了 = là đến rồi.' },
  { pre: '这家饭店的菜很好吃，', blank: '但', post: '人太多了。', hint: '(nhưng)', ans: '但', exp: '但 = nhưng, nối hai vế trái ý: đồ ăn ngon — nhưng đông người quá.' },
  { pre: 'Mẹ đang ngủ, bạn nhắc em: “妈妈在睡觉呢，你', blank: '别', post: '说话了。”', hint: '(đừng)', ans: '别', exp: '别 + động từ + 了 = đừng … nữa; 别 đứng trước động từ.' },
  { pre: '这件衣服是我在', blank: '网上', post: '买的，很便宜。', hint: '(trên mạng)', ans: '网上', exp: '在网上买 = mua trên mạng; 是……的 nhấn mạnh nơi mua.' },
  { pre: '“去西安的火车', blank: '票', post: '贵吗？” — “不太贵。”', hint: '(vé)', ans: '票', exp: '火车票 = vé tàu hỏa; 去西安的火车票 = vé tàu đi Tây An.' },
  { pre: '这是妈妈给我买', blank: '的', post: '手机。', hint: '(trợ từ nối định ngữ với danh từ)', ans: '的', exp: 'Cụm 妈妈给我买 làm định ngữ cho 手机, phải có 的: 妈妈给我买的手机 = điện thoại mẹ mua cho tôi.' },
  { pre: '“你在哪儿？” — “我在车站，你能', blank: '过来', post: '接我吗？”', hint: '(qua đây, đến đây)', ans: '过来', exp: '过来 = qua đây (về phía người nói); 过来接我 = qua đón tôi.' }
];

var sortData = [
  { words: ['今天', '外边', '很', '冷', '，', '我们', '还是', '在', '家', '看', '电视', '吧', '。'], ans: '今天外边很冷，我们还是在家看电视吧。', audio: '今天外边很冷，我们还是在家看电视吧。' },
  { words: ['那家', '饭店', '有', '一百多', '个', '服务员', '。'], ans: '那家饭店有一百多个服务员。', audio: '那家饭店有一百多个服务员。' },
  { words: ['他', '买', '的', '水果', '都', '很', '好吃', '。'], ans: '他买的水果都很好吃。', audio: '他买的水果都很好吃。' },
  { words: ['在', '网上', '买', '的', '票', '便宜', '一点儿', '。'], ans: '在网上买的票便宜一点儿。', audio: '在网上买的票便宜一点儿。' },
  { words: ['这', '间', '教室', '不', '大', '，', '但', '很', '漂亮', '。'], ans: '这间教室不大，但很漂亮。', audio: '这间教室不大，但很漂亮。' },
  { words: ['别', '看', '电视', '了', '，', '去', '睡觉', '吧', '。'], ans: '别看电视了，去睡觉吧。', audio: '别看电视了，去睡觉吧。' },
  { words: ['你', '下午', '能', '过来', '一下', '吗', '？'], ans: '你下午能过来一下吗？', audio: '你下午能过来一下吗？', alt: ['下午你能过来一下吗？'] },
  { words: ['坐', '在', '那边', '的', '人', '是', '我们', '的', '外国', '老师', '。'], ans: '坐在那边的人是我们的外国老师。', audio: '坐在那边的人是我们的外国老师。' }
];

var mcData = [
  { q: 'Đã 11 giờ đêm mà em trai vẫn chơi điện thoại, bạn khuyên: “Muộn rồi, em đi ngủ thôi.”', opts: ['很晚了，你还是去睡觉吧。', '很晚了，你还是去睡觉吗？', '很晚了，你去睡觉还是吧。', '很晚了，你是还去睡觉吧。'], ans: 0, exp: '还是 đứng trước động từ, 吧 ở cuối câu: 你还是去睡觉吧; dùng 吗 sẽ thành câu hỏi, không còn là lời khuyên.' },
  { q: 'A: “坐公交车去电影院要一个多小时。” — B đáp:', opts: ['那我们还是打车去吧。', '那我们打车还是去吧。', '那我们还是打车去吗？', '那我们还是打车去了。'], ans: 0, exp: 'Xe buýt lâu quá nên đề nghị cách tốt hơn: 还是 + cách làm + 吧; 了 ở cuối sẽ thành “đã đi rồi”.' },
  { q: 'Bạn muốn nói: “Hôm qua có hơn 20 người đến nhà tôi.”', opts: ['昨天有二十多个人来我家。', '昨天有二十个多人来我家。', '昨天有多二十个人来我家。', '昨天来我家有二十多个人。'], ans: 0, exp: 'Số tròn chục + 多 + lượng từ: 二十多个人; 多 không đứng sau 个, cũng không đứng trước số.' },
  { q: 'Bạn mua táo hết hơn 8 đồng một chút, bạn nói:', opts: ['这些苹果八块多。', '这些苹果八多块。', '这些苹果多八块。', '这些苹果八十多块。'], ans: 0, exp: 'Số dưới 10: số + lượng từ + 多: 八块多 = hơn 8 đồng; 八十多块 là hơn 80 đồng.' },
  { q: 'Bạn muốn nói: “Mì bố tôi nấu rất ngon.”', opts: ['我爸爸做的面条儿很好吃。', '面条儿我爸爸做的很好吃。', '我爸爸做面条儿的很好吃。', '我爸爸做的面条儿是很好吃。'], ans: 0, exp: 'Định ngữ (我爸爸做) + 的 + danh từ (面条儿): 我爸爸做的面条儿; trước tính từ không thêm 是.' },
  { q: 'Bạn chỉ vào người đang nói chuyện với thầy giáo và hỏi bạn bên cạnh:', opts: ['和老师说话的那个人是谁？', '那个人和老师说话的是谁？', '那个人是谁和老师说话？', '和老师说话那个的人是谁？'], ans: 0, exp: 'Cụm 和老师说话 làm định ngữ, đứng trước 的 và danh từ: 和老师说话的那个人; không đặt định ngữ sau danh từ như tiếng Việt.' },
  { q: 'Bạn mình định gọi điện cho thầy lúc 11 giờ đêm, bạn can:', opts: ['现在十一点了，别给老师打电话了。', '现在十一点了，没给老师打电话。', '现在十一点了，给老师别打电话了。', '现在十一点了，别给老师打电话吗？'], ans: 0, exp: '别 đứng trước cụm 给老师打电话: 别给老师打电话了; 没 là “chưa/không (đã)”, không dùng để khuyên can.' },
  { q: 'A: “这个手机怎么样？” — B: “很好看，＿＿有点儿贵。”', opts: ['但', '还是', '和', '就'], ans: 0, exp: 'Hai vế trái ý (đẹp — hơi đắt) dùng 但 = nhưng; 和 chỉ nối danh từ, không nối hai vế câu.' },
  { q: 'Câu nào SAI?', opts: ['我家很远学校。', '车站不太远。', '你家远不远？', '我们学校有点儿远。'], ans: 0, exp: '远 là tính từ, không mang tân ngữ phía sau; không dịch từng chữ “nhà tôi rất xa trường”.' },
  { q: 'Bạn kể: “Trường chúng tôi có hơn 40 phòng học.”', opts: ['我们学校有四十多间教室。', '我们学校有四十多名教室。', '我们学校有四十间多教室。', '我们学校有四十多本教室。'], ans: 0, exp: 'Phòng dùng lượng từ 间 (名 cho người, 本 cho sách); 多 đứng giữa số tròn và lượng từ: 四十多间.' },
  { q: 'A: “你怎么知道这家饭店的？” — B:', opts: ['是在网上看见的。', '是网上看见的在。', '在网上是看见的。', '是在网上看见了。'], ans: 0, exp: '是 + 在网上 (phần nhấn mạnh) + động từ + 的; 是……的 không dùng 了 ở cuối.' },
  { q: 'Đến Bắc Kinh, thấy rất nhiều người nước ngoài, bạn thốt lên:', opts: ['这儿的外国人真多啊！', '这儿的外国人真多吗！', '这儿真多外国人啊！', '这儿的外国人多真啊！'], ans: 0, exp: '真 + tính từ + 啊 để cảm thán: 外国人真多啊; không nói 真多外国人 theo trật tự tiếng Việt.' }
];

var speakingData = {
  intro: 'Nhấn nút loa nghe câu hỏi / tình huống, rồi tự ghi âm câu trả lời — hãy nói về chính bạn, dùng 还是……吧, số + 多 và cụm “… 的 + danh từ”.',
  questions: [
    {
      q_zh: '你们学校有多少学生？有外国学生吗？',
      q_vn: 'Trường bạn có khoảng bao nhiêu học sinh? Có học sinh nước ngoài không?',
      hint: '我们学校有……多名学生。',
      sample: '我们学校有两千多名学生，有二十多名外国学生。',
      sample_vn: 'Trường mình có hơn hai nghìn học sinh, có hơn hai mươi học sinh nước ngoài.',
      note: 'Số tròn + 多 + lượng từ: 两千多名; 名 là lượng từ cho người.'
    },
    {
      q_zh: '我生病了，但下午还有课，我去不去上课？',
      q_vn: 'Bạn của bạn bị ốm nhưng chiều vẫn muốn đi học. Hãy khuyên bạn ấy.',
      hint: '你还是……吧，别……了。',
      sample: '你还是在家休息吧，别去上课了。',
      sample_vn: 'Cậu cứ ở nhà nghỉ ngơi đi, đừng đi học nữa.',
      note: '还是……吧 = đề nghị cách tốt hơn; 别……了 = đừng … nữa.'
    },
    {
      q_zh: '你喜欢吃谁做的菜？',
      q_vn: 'Bạn thích ăn món do ai nấu? Hãy kể một món.',
      hint: '我喜欢吃……做的菜。',
      sample: '我喜欢吃我妈妈做的菜，她做的饺子非常好吃。',
      sample_vn: 'Mình thích ăn món mẹ mình nấu, sủi cảo mẹ làm cực kỳ ngon.',
      note: 'Cụm chủ vị (我妈妈做) + 的 + danh từ: 我妈妈做的菜.'
    },
    {
      q_zh: '你在网上买什么东西？',
      q_vn: 'Bạn hay mua gì trên mạng? Hãy kể.',
      hint: '我在网上买……',
      sample: '我在网上买衣服和书，网上的东西有时很便宜。',
      sample_vn: 'Mình mua quần áo và sách trên mạng, đồ trên mạng có lúc rất rẻ.',
      note: '在网上 + động từ = làm gì trên mạng; 在网上 đứng trước động từ.'
    },
    {
      q_zh: '外国朋友第一次来你家，你想请他去哪儿？',
      q_vn: 'Một người bạn nước ngoài lần đầu đến nhà bạn. Bạn muốn mời bạn ấy đi đâu?',
      hint: '我想请他去……，再……',
      sample: '我想请他去书店，再请他吃饺子。',
      sample_vn: 'Mình muốn mời bạn ấy đi hiệu sách, rồi mời bạn ấy ăn sủi cảo.',
      note: '请 + người + động từ = mời ai làm gì; 再 = rồi, sau đó.'
    }
  ]
};

var translateData = [
  { vi: 'Hiệu sách hơi xa, hay là chúng ta đi xe buýt đi.', zh: '书店有点儿远，我们还是坐公交车去吧。', py: 'Shūdiàn yǒudiǎnr yuǎn, wǒmen háishi zuò gōngjiāochē qù ba.' },
  { vi: 'Quyển sách thầy giáo giới thiệu rất hay.', zh: '老师介绍的那本书很好看。', py: 'Lǎoshī jièshào de nà běn shū hěn hǎokàn.' },
  { vi: 'Năm ngoái có hơn ba nghìn người nước ngoài đến đây du lịch.', zh: '去年有三千多个外国人来这儿旅游。', py: 'Qùnián yǒu sānqiān duō ge wàiguórén lái zhèr lǚyóu.' },
  { vi: 'Đừng mua nữa, ở nhà vẫn còn nhiều hoa quả lắm.', zh: '别买了，家里还有很多水果。', py: 'Bié mǎi le, jiā li hái yǒu hěn duō shuǐguǒ.' },
  { vi: 'Người đến đón chúng tôi là bạn của bố tôi.', zh: '来接我们的人是我爸爸的朋友。', py: 'Lái jiē wǒmen de rén shì wǒ bàba de péngyou.' }
];

var translateDataRev = [
  { vi: 'Vé tàu của bạn là mua trên mạng à?', zh: '你的火车票是在网上买的吗？', py: 'Nǐ de huǒchēpiào shì zài wǎngshang mǎi de ma?' },
  { vi: 'Hôm nay có hơn mười bạn học không đến lớp.', zh: '今天有十多个同学没来上课。', py: 'Jīntiān yǒu shí duō ge tóngxué méi lái shàngkè.' },
  { vi: 'Trời ơi, cái điện thoại này hơn năm nghìn tệ cơ à!', zh: '天啊，这个手机五千多块啊！', py: 'Tiān a, zhège shǒujī wǔqiān duō kuài a!' }
];

// ══════════════════════════════════════════
// LUYỆN TẬP SÁCH BÀI TẬP (新HSK教程2 学练手册, Bài 2: Hán tự + Từ mới + Mô phỏng đề thi)
// ══════════════════════════════════════════
var wbData = {
  sections: [
    { title: 'Hán tự & từ mới', blocks: [
      { type: 'table', caption: 'Bộ thủ (偏旁) — tên gọi và chữ ví dụ', headers: ['Tên gọi', 'Bộ thủ', 'Chữ ví dụ'], rows: [
        ['门字框', '门', '间 (gian, phòng) · 问 (hỏi)'],
        ['走之旁', '辶', '过 (qua, sang) · 远 (xa)']
      ] },
      { type: 'table', caption: 'Tập viết (摹写) — chữ → từ → câu', headers: ['Chữ', 'Từ', 'Câu'], rows: [
        ['间', '二十间 — hai mươi gian (phòng)', '这儿有二十多间教室。— Ở đây có hơn hai mươi phòng học.'],
        ['问', '问一下 — hỏi một chút', '你还是问一下老师吧。— Tốt hơn là bạn hỏi thầy cô một chút đi.'],
        ['过', '过来 — qua đây', '你还是过来吧。— Bạn cứ qua đây thì hơn.'],
        ['远', '不远 — không xa', '不远，十多分钟就到了。— Không xa đâu, hơn mười phút là tới.']
      ], note: 'Luyện viết tay từng nét theo mẫu trong sách (bấm vào chữ ở phần Từ vựng để xem nét viết).' },
      { type: 'table', caption: 'Từ ghép mới (学一学)', headers: ['Từ đã biết', 'Từ mới', 'Nghĩa'], rows: [
        ['公交车 · 车站', '公交站', 'trạm xe buýt'],
        ['火车 · 车站', '火车站', 'ga tàu hỏa'],
        ['下 · 次', '下次', 'lần sau']
      ] },
      { type: 'blankdrill', caption: 'Điền từ mới vào chỗ trống (做一做)', hint: 'Gõ từ mới (chữ Hán) vào ô trống rồi bấm "Xem đáp án" để đối chiếu.', maxlength: 4,
        items: [
          { before: '我们还是', after: '再去饭店吃饭吧。', answer: '下次' },
          { before: '前边有个', after: '，我们去看一下有没有到学校的车。', answer: '公交站' },
          { before: '我们的火车是十点的，现在九点多了，打车去', after: '吧。', answer: '火车站' }
        ] }
    ]},
    { title: 'Mô phỏng đề thi', audio: '/audio/hsk2v3-bai-2/wb-mocktest.mp3', blocks: [
      { type: 'mocktest',
        listening: [
          { n: 1, part: 'Phần 1 · Nghe một câu, chọn tranh đúng', options: [
            { key: 'A', img: '/images/hsk2v3-bai-2-wb/q1a.jpg' },
            { key: 'B', img: '/images/hsk2v3-bai-2-wb/q1b.jpg' },
            { key: 'C', img: '/images/hsk2v3-bai-2-wb/q1c.jpg' }
          ], answer: 'A', script: '教室里有十多名学生。', vn: 'Trong phòng học có hơn mười học sinh.' },
          { n: 2, options: [
            { key: 'A', img: '/images/hsk2v3-bai-2-wb/q2a.jpg' },
            { key: 'B', img: '/images/hsk2v3-bai-2-wb/q2b.jpg' },
            { key: 'C', img: '/images/hsk2v3-bai-2-wb/q2c.jpg' }
          ], answer: 'C', script: '我们还是开车去吧。', vn: 'Chúng ta cứ lái xe đi thì hơn.' },
          { n: 3, options: [
            { key: 'A', img: '/images/hsk2v3-bai-2-wb/q3a.jpg' },
            { key: 'B', img: '/images/hsk2v3-bai-2-wb/q3b.jpg' },
            { key: 'C', img: '/images/hsk2v3-bai-2-wb/q3c.jpg' }
          ], answer: 'C', script: '王老师的儿子六岁多了。', vn: 'Con trai thầy Vương hơn sáu tuổi rồi.' },
          { n: 4, part: 'Phần 2 · Nghe hội thoại, chọn tranh phù hợp', bank: [
            { key: 'A', img: '/images/hsk2v3-bai-2-wb/q4to6_a.jpg' },
            { key: 'B', img: '/images/hsk2v3-bai-2-wb/q4to6_b.jpg' },
            { key: 'C', img: '/images/hsk2v3-bai-2-wb/q4to6_c.jpg' },
            { key: 'D', img: '/images/hsk2v3-bai-2-wb/q4to6_d.jpg' }
          ], letters: ['A', 'B', 'C', 'D'], answer: 'B', script: '女：我们还是打车去吧。\n男：好，打车能早一点儿到。',
            vn: 'Nữ: Chúng ta cứ bắt taxi đi thì hơn.\nNam: Được, đi taxi có thể đến sớm hơn một chút.' },
          { n: 5, letters: ['A', 'B', 'C', 'D'], answer: 'A', script: '男：电影票贵不贵？\n女：不太贵，我是在网上买的。',
            vn: 'Nam: Vé xem phim có đắt không?\nNữ: Không đắt lắm, tôi mua trên mạng.' },
          { n: 6, letters: ['A', 'B', 'C', 'D'], answer: 'C', script: '女：老师，您在哪儿？我有事找您。\n男：我在教室，你过来吧。',
            vn: 'Nữ: Thầy ơi, thầy đang ở đâu ạ? Em có việc cần gặp thầy.\nNam: Thầy ở phòng học, em qua đây đi.' },
          { n: 7, part: 'Phần 3 · Nghe hội thoại, chọn đáp án đúng', options: [
            { key: 'A', text: '公交站' },
            { key: 'B', text: '出租车里' },
            { key: 'C', text: '公交车上' }
          ], answer: 'A', script: '女：已经二十多分钟了，公交车还没来。\n男：是啊，我们还是坐出租车吧。\n问：他们现在在哪儿？',
            vn: 'Nữ: Đã hơn hai mươi phút rồi mà xe buýt vẫn chưa đến.\nNam: Đúng vậy, chúng ta đi taxi thì hơn.\nHỏi: Bây giờ họ đang ở đâu? → Đang đợi xe buýt nên ở trạm xe buýt.' },
          { n: 8, options: [
            { key: 'A', text: '菜' },
            { key: 'B', text: '米饭' },
            { key: 'C', text: '饺子' }
          ], answer: 'C', script: '男：今天别吃饺子了，我买了很多菜，还是吃米饭吧。\n女：好，那明天再吃饺子。\n问：明天他们吃什么？',
            vn: 'Nam: Hôm nay đừng ăn sủi cảo nữa, anh mua nhiều thức ăn rồi, ăn cơm thì hơn.\nNữ: Được, vậy mai ăn sủi cảo.\nHỏi: Ngày mai họ ăn gì?' },
          { n: 9, options: [
            { key: 'A', text: '打车' },
            { key: 'B', text: '坐火车' },
            { key: 'C', text: '坐公交车' }
          ], answer: 'A', script: '女：我们去北京大学了，北京大学真大啊！\n男：你们是怎么去的？\n女：坐公交车去的，去那儿的公交车很多。\n男：北京大学太远了，下次你们还是打车吧。\n问：男的让女的下次怎么去北京大学？',
            vn: 'Nữ: Bọn mình đi Đại học Bắc Kinh rồi, Đại học Bắc Kinh rộng thật!\nNam: Các bạn đi bằng gì?\nNữ: Đi xe buýt, xe buýt đến đó nhiều lắm.\nNam: Đại học Bắc Kinh xa quá, lần sau các bạn cứ bắt taxi thì hơn.\nHỏi: Nam bảo nữ lần sau đi Đại học Bắc Kinh bằng gì?' },
          { n: 10, options: [
            { key: 'A', text: '爸爸' },
            { key: 'B', text: '妈妈' },
            { key: 'C', text: '老师' }
          ], answer: 'A', script: '男：您是小明妈妈吧？您什么时候来接孩子？\n女：李老师，今天我有事，他爸爸去接了。\n男：他爸爸没来啊！您还是打个电话问一下吧。\n女：不好意思，我现在就打电话。\n问：谁去接孩子了？',
            vn: 'Nam: Chị là mẹ của Tiểu Minh phải không? Khi nào chị đến đón cháu?\nNữ: Thầy Lý ơi, hôm nay tôi có việc, bố cháu đi đón rồi.\nNam: Bố cháu chưa đến mà! Chị gọi điện hỏi thử xem.\nNữ: Xin lỗi thầy, tôi gọi ngay đây.\nHỏi: Ai đi đón con? → Mẹ nói bố cháu đi đón.' }
        ],
        reading: [
          { n: 11, part: 'Phần 1 · Chọn tranh phù hợp với câu', bank: [
            { key: 'A', img: '/images/hsk2v3-bai-2-wb/q11to13_a.jpg' },
            { key: 'B', img: '/images/hsk2v3-bai-2-wb/q11to13_b.jpg' },
            { key: 'C', img: '/images/hsk2v3-bai-2-wb/q11to13_c.jpg' },
            { key: 'D', img: '/images/hsk2v3-bai-2-wb/q11to13_d.jpg' }
          ], letters: ['A', 'B', 'C', 'D'], prompt: '我和朋友去看电影了，是她买的票。', answer: 'A',
            vn: 'Tôi với bạn đi xem phim, bạn ấy mua vé. — Tranh cô gái cầm bỏng ngô ở rạp chiếu phim.' },
          { n: 12, letters: ['A', 'B', 'C', 'D'], prompt: '这是我们的教室，但学生们都去外边玩了。', answer: 'B',
            vn: 'Đây là phòng học của chúng tôi, nhưng học sinh đều ra ngoài chơi rồi. — Tranh phòng học không có ai.' },
          { n: 13, letters: ['A', 'B', 'C', 'D'], prompt: '这家饭店的菜都不贵，一个菜十多块钱，还很好吃。', answer: 'C',
            vn: 'Món ăn ở nhà hàng này đều không đắt, một món hơn mười đồng mà còn rất ngon. — Tranh hai mẹ con ăn ở nhà hàng.' },
          { n: 14, part: 'Phần 2 · Chọn từ điền vào chỗ trống', bank: [
            { key: 'A', text: '万' },
            { key: 'B', text: '远' },
            { key: 'C', text: '教室' },
            { key: 'D', text: '车站' },
            { key: 'E', text: '完' }
          ], letters: ['A', 'B', 'C', 'D', 'E'], prompt: '下课了，但外边下雨了，我还是在（　）里看书吧。', answer: 'C',
            vn: 'Tan học rồi nhưng bên ngoài trời mưa, tôi cứ ở trong phòng học đọc sách thì hơn. — 在教室里: ở trong phòng học.' },
          { n: 15, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '那个（　）没有到北京大学的公交车。', answer: 'D',
            vn: 'Bến xe đó không có xe buýt đến Đại học Bắc Kinh. — Xe buýt đỗ ở 车站 (bến xe).' },
          { n: 16, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '女：我让一雪来接我们吧。\n男：一雪家有点儿（　），别让她来接我们了。', answer: 'B',
            vn: 'Nữ: Để em bảo Nhất Tuyết đến đón chúng ta nhé.\nNam: Nhà Nhất Tuyết hơi xa, đừng bảo cô ấy đến đón nữa. — 有点儿 + tính từ: 有点儿远.' },
          { n: 17, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '男：你们学校有多少学生？\n女：有一（　）多名中国学生，还有两千多名外国学生。', answer: 'A',
            vn: 'Nam: Trường các bạn có bao nhiêu học sinh?\nNữ: Có hơn một vạn (mười nghìn) học sinh Trung Quốc, còn có hơn hai nghìn học sinh nước ngoài. — 一万多: hơn mười nghìn.' },
          { n: 18, part: 'Phần 3 · Ghép câu hỏi với câu trả lời', bank: [
            { key: 'A', text: '我去找几个人过来帮忙。' },
            { key: 'B', text: '他五岁多了。' },
            { key: 'C', text: '天气不好，我们还是在家看电视吧。' },
            { key: 'D', text: '我没事，你别过来了。' },
            { key: 'E', text: '他出去了，一会儿就回来。' }
          ], letters: ['A', 'B', 'C', 'D', 'E'], prompt: '小王说你生病了，我下班后就去看你。', answer: 'D',
            vn: 'Tiểu Vương nói bạn bị ốm, tan làm mình sẽ đến thăm bạn. → D: Mình không sao, bạn đừng qua nữa.' },
          { n: 19, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '王老师，你儿子几岁了？', answer: 'B',
            vn: 'Thầy Vương, con trai thầy mấy tuổi rồi? → B: Nó hơn năm tuổi rồi.' },
          { n: 20, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '今天星期天，我们去看电影吧。', answer: 'C',
            vn: 'Hôm nay Chủ nhật, chúng mình đi xem phim đi. → C: Thời tiết không tốt, chúng mình ở nhà xem tivi thì hơn.' },
          { n: 21, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '今天工作太多了。', answer: 'A',
            vn: 'Hôm nay nhiều việc quá. → A: Để tôi đi tìm vài người qua giúp.' },
          { n: 22, part: 'Phần 4 · Đọc đoạn văn, chọn đáp án đúng', prompt: '我今年要去外国上大学，我妈有个朋友在那儿工作，她让我有事就给她的朋友打电话。\n★他要到外国做什么？', options: [
            { key: 'A', text: '找朋友' },
            { key: 'B', text: '上大学' },
            { key: 'C', text: '打电话' }
          ], answer: 'B',
            vn: 'Năm nay tôi sẽ ra nước ngoài học đại học, mẹ tôi có một người bạn làm việc ở đó, mẹ bảo có việc gì thì gọi điện cho bạn của mẹ. — Câu đầu: 去外国上大学.' },
          { n: 23, prompt: '我在网上认识了一个外国朋友。他九月要来北京学中文，他说到时候来西安找我玩。\n★外国朋友来北京做什么？', options: [
            { key: 'A', text: '旅游' },
            { key: 'B', text: '找朋友' },
            { key: 'C', text: '学中文' }
          ], answer: 'C',
            vn: 'Tôi quen một người bạn nước ngoài trên mạng. Tháng Chín bạn ấy sẽ đến Bắc Kinh học tiếng Trung, bạn ấy nói khi đó sẽ đến Tây An tìm tôi chơi. — 来北京学中文; tìm bạn là ở Tây An.' },
          { n: 24, prompt: '下雪天不好打车，但坐公交车太冷。爸爸说："你还是去学开车吧，开车上下班就不会冷了。"\n★爸爸让他：', options: [
            { key: 'A', text: '开车上班' },
            { key: 'B', text: '打车上学' },
            { key: 'C', text: '坐公交车上班' }
          ], answer: 'A',
            vn: 'Ngày tuyết rơi khó bắt taxi, mà đi xe buýt thì lạnh quá. Bố nói: "Con nên đi học lái xe, lái xe đi làm sẽ không bị lạnh nữa." — Bố khuyên học lái xe để lái xe đi làm.' }
        ],
        writing: [
          { n: 25, part: 'Viết · Phần 1 · Chọn bộ phận ghép thành chữ', bank: [
            { key: 'A', text: '攵' },
            { key: 'B', text: '辶' },
            { key: 'C', text: '刂' },
            { key: 'D', text: '十' }
          ], letters: ['A', 'B', 'C', 'D'], prompt: '很（元）— hěn yuǎn', answer: 'B', vn: '远 = 辶 + 元 → 很远 (rất xa)' },
          { n: 26, letters: ['A', 'B', 'C', 'D'], prompt: '（孝）室 — jiàoshì', answer: 'A', vn: '教 = 孝 + 攵 → 教室 (phòng học)' },
          { n: 27, letters: ['A', 'B', 'C', 'D'], prompt: '（另）去 — bié qù', answer: 'C', vn: '别 = 另 + 刂 → 别去 (đừng đi)' },
          { n: 28, part: 'Viết · Phần 2 · Viết chữ Hán theo pinyin', input: true, prompt: '我是在（ wǎng ）上买的电影票。', answer: '网', vn: 'Tôi mua vé xem phim trên mạng. — 网上: trên mạng.' },
          { n: 29, input: true, prompt: '王老师在那（ jiān ）教室上课。', answer: '间', vn: 'Thầy Vương dạy ở phòng học kia. — 间: lượng từ của phòng.' },
          { n: 30, input: true, prompt: '我们下次再过（ lái ）看电影吧。', answer: '来', vn: 'Lần sau chúng ta lại qua đây xem phim nhé. — 过来: qua đây.' }
        ] }
    ]}
  ]
};

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk2v3/bai-2.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ mới hợp với ảnh đó.","goiY":"chọn từ mới đúng cho mỗi ảnh","nhanTen":"Từ mới","khen":"🎉 Đúng hết! Đi Đại học Bắc Kinh bằng gì em cũng nói được rồi!","mon":[{"src":"/images/truc-quan/hsk2v3/bai-2/ve.webp","w":600,"h":450,"chu":"","ten":"票","py":"piào","vn":"vé","giai":"Những tấm vé xem phim xếp trên quầy bán vé — 票 piào là vé (电影票: vé xem phim)."},{"src":"/images/truc-quan/hsk2v3/bai-2/lop-hoc.webp","w":720,"h":540,"chu":"","ten":"教室","py":"jiàoshì","vn":"phòng học, lớp học","giai":"Phòng có bàn ghế xếp hàng, cửa sổ lớn, quạt trần — đó là 教室 jiàoshì (phòng học)."},{"src":"/images/truc-quan/hsk2v3/bai-2/taxi.webp","w":720,"h":540,"chu":"","ten":"打车","py":"dǎchē","vn":"gọi taxi, bắt xe","giai":"Chiếc taxi xanh vàng ở Bắc Kinh — vẫy taxi để đi là 打车 dǎchē."},{"src":"/images/truc-quan/hsk2v3/bai-2/xe-buyt.webp","w":720,"h":540,"chu":"","ten":"公交车","py":"gōngjiāochē","vn":"xe buýt","giai":"Xe buýt thành phố chở nhiều người, chạy theo tuyến — 公交车 gōngjiāochē."}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk2v3/bai-2/xe-buyt.webp","w":720,"h":540,"chu":"公交车 — xe buýt"},{"src":"/images/truc-quan/hsk2v3/bai-2/ben-xe.webp","w":600,"h":450,"chu":"公交车站 — bến xe buýt"}],"tu":[{"i":0,"zh":"公交车","py":"gōngjiāochē","pos":"Danh từ","vn":"xe buýt","hv":"công giao xa","cum":[{"zh":"坐公交车","py":"zuò gōngjiāochē","vn":"đi xe buýt"},{"zh":"等公交车","py":"děng gōngjiāochē","vn":"đợi xe buýt"}],"vd":[{"zh":"我每天坐公交车上班。","py":"Wǒ měitiān zuò gōngjiāochē shàngbān.","vn":"Ngày nào tôi cũng đi làm bằng xe buýt."}]},{"i":2,"zh":"车站","py":"chēzhàn","pos":"Danh từ","vn":"bến xe, trạm xe","hv":"xa trạm","cum":[{"zh":"公交车站","py":"gōngjiāochē zhàn","vn":"bến xe buýt"},{"zh":"在车站等","py":"zài chēzhàn děng","vn":"đợi ở bến xe"}],"vd":[{"zh":"去北京大学的车站在哪儿？","py":"Qù Běijīng Dàxué de chēzhàn zài nǎr?","vn":"Bến xe đi Đại học Bắc Kinh ở đâu?"}]}]},{"anh":[{"src":"/images/truc-quan/hsk2v3/bai-2/taxi.webp","w":720,"h":540,"chu":"打车 — bắt taxi"}],"tu":[{"i":4,"zh":"打车","py":"dǎchē","pos":"Động từ (ly hợp)","vn":"gọi taxi, bắt xe","hv":"đả xa","cum":[{"zh":"打车去","py":"dǎchē qù","vn":"bắt taxi đi"},{"zh":"打车很快","py":"dǎchē hěn kuài","vn":"bắt taxi rất nhanh"}],"vd":[{"zh":"这儿好打车吗？","py":"Zhèr hǎo dǎchē ma?","vn":"Ở đây gọi taxi có dễ không?"}]},{"i":3,"zh":"远","py":"yuǎn","pos":"Tính từ","vn":"xa","hv":"viễn","cum":[{"zh":"不远","py":"bù yuǎn","vn":"không xa"},{"zh":"太远了","py":"tài yuǎn le","vn":"xa quá"}],"vd":[{"zh":"就在前边，不远。","py":"Jiù zài qiánbian, bù yuǎn.","vn":"Ngay phía trước thôi, không xa."}]}]},{"anh":[],"tu":[{"i":1,"zh":"但","py":"dàn","pos":"Liên từ","vn":"nhưng, nhưng mà","hv":"đãn","cum":[{"zh":"但不贵","py":"dàn bú guì","vn":"nhưng không đắt"}],"vd":[{"zh":"有，但车站有点儿远。","py":"Yǒu, dàn chēzhàn yǒudiǎnr yuǎn.","vn":"Có đấy, nhưng bến xe buýt hơi xa."}]},{"i":5,"zh":"还是","py":"háishi","pos":"Phó từ","vn":"vẫn, tốt hơn là…","hv":"hoàn thị","cum":[{"zh":"还是这个好","py":"háishi zhège hǎo","vn":"vẫn là cái này tốt hơn"}],"vd":[{"zh":"明天有雨，我们还是今天去吧。","py":"Míngtiān yǒu yǔ, wǒmen háishi jīntiān qù ba.","vn":"Mai có mưa, chúng ta vẫn nên đi hôm nay thì hơn."}]}]},{"anh":[{"src":"/images/truc-quan/hsk2v3/bai-2/lop-hoc.webp","w":720,"h":540,"chu":"一间教室 — một phòng học"}],"tu":[{"i":11,"zh":"间","py":"jiān","pos":"Lượng từ","vn":"gian, căn (phòng)","hv":"gian","cum":[{"zh":"一间教室","py":"yì jiān jiàoshì","vn":"một phòng học"},{"zh":"这间教室","py":"zhè jiān jiàoshì","vn":"phòng học này"}],"vd":[{"zh":"那是一间大教室。","py":"Nà shì yì jiān dà jiàoshì.","vn":"Đó là một phòng học lớn."}]},{"i":12,"zh":"教室","py":"jiàoshì","pos":"Danh từ","vn":"phòng học, lớp học","hv":"giáo thất","cum":[{"zh":"在教室","py":"zài jiàoshì","vn":"ở phòng học"},{"zh":"去教室","py":"qù jiàoshì","vn":"đến phòng học"}],"vd":[{"zh":"教室里有二十多个学生。","py":"Jiàoshì li yǒu èrshí duō ge xuésheng.","vn":"Trong phòng học có hơn hai mươi học sinh."}]}]},{"anh":[{"src":"/images/truc-quan/hsk2v3/bai-2/ve.webp","w":600,"h":450,"chu":"电影票 — vé xem phim"}],"tu":[{"i":13,"zh":"票","py":"piào","pos":"Danh từ","vn":"vé","hv":"phiếu","cum":[{"zh":"买票","py":"mǎi piào","vn":"mua vé"},{"zh":"一张票","py":"yì zhāng piào","vn":"một cái vé"}],"vd":[{"zh":"他们卖的电影票也很便宜。","py":"Tāmen mài de diànyǐngpiào yě hěn piányi.","vn":"Vé xem phim họ bán cũng rất rẻ."}]},{"i":9,"zh":"网上","py":"wǎngshang","pos":"Danh từ","vn":"trên mạng","hv":"võng thượng","cum":[{"zh":"网上买票","py":"wǎngshang mǎi piào","vn":"mua vé trên mạng"},{"zh":"在网上","py":"zài wǎngshang","vn":"trên mạng"}],"vd":[{"zh":"我喜欢在网上买东西。","py":"Wǒ xǐhuan zài wǎngshang mǎi dōngxi.","vn":"Tôi thích mua đồ trên mạng."}]}]},{"anh":[],"tu":[{"i":7,"zh":"万","py":"wàn","pos":"Số từ","vn":"vạn (mười nghìn)","hv":"vạn","cum":[{"zh":"一万块钱","py":"yíwàn kuài qián","vn":"một vạn tệ"},{"zh":"两万","py":"liǎngwàn","vn":"hai vạn"}],"vd":[{"zh":"这个体育馆能坐两万人。","py":"Zhège tǐyùguǎn néng zuò liǎngwàn rén.","vn":"Nhà thi đấu này chứa được hai vạn người."}]},{"i":8,"zh":"名","py":"míng","pos":"Lượng từ / Danh từ","vn":"(lượng từ chỉ người); tên, thứ hạng","hv":"danh","cum":[{"zh":"一名学生","py":"yì míng xuésheng","vn":"một học sinh"},{"zh":"几名老师","py":"jǐ míng lǎoshī","vn":"mấy giáo viên"}],"vd":[{"zh":"他考试得了第一名。","py":"Tā kǎoshì déle dì-yī míng.","vn":"Cậu ấy thi được hạng nhất."}]}]},{"anh":[],"tu":[{"i":10,"zh":"外国","py":"wàiguó","pos":"Danh từ","vn":"nước ngoài","hv":"ngoại quốc","cum":[{"zh":"外国人","py":"wàiguó rén","vn":"người nước ngoài"},{"zh":"外国学生","py":"wàiguó xuésheng","vn":"học sinh nước ngoài"}],"vd":[{"zh":"北京大学有很多外国学生。","py":"Běijīng Dàxué yǒu hěn duō wàiguó xuésheng.","vn":"Đại học Bắc Kinh có rất nhiều sinh viên nước ngoài."}]},{"i":16,"zh":"北京大学","py":"Běijīng Dàxué","pos":"Danh từ riêng","vn":"Đại học Bắc Kinh","hv":"Bắc Kinh Đại Học","cum":[{"zh":"去北京大学","py":"qù Běijīng Dàxué","vn":"đến Đại học Bắc Kinh"},{"zh":"北京大学的学生","py":"Běijīng Dàxué de xuésheng","vn":"sinh viên Đại học Bắc Kinh"}],"vd":[{"zh":"北京大学很大，也很漂亮。","py":"Běijīng Dàxué hěn dà, yě hěn piàoliang.","vn":"Đại học Bắc Kinh rất lớn và cũng rất đẹp."}]}]},{"anh":[],"tu":[{"i":14,"zh":"别","py":"bié","pos":"Phó từ","vn":"đừng","hv":"biệt","cum":[{"zh":"别去","py":"bié qù","vn":"đừng đi"},{"zh":"别忘了","py":"bié wàng le","vn":"đừng quên"}],"vd":[{"zh":"别打车了，我们坐公交车去吧。","py":"Bié dǎchē le, wǒmen zuò gōngjiāochē qù ba.","vn":"Đừng bắt taxi nữa, mình đi xe buýt đi."}]},{"i":15,"zh":"过来","py":"guòlái","pos":"Động từ","vn":"đến, đến đây, qua đây","hv":"quá lai","cum":[{"zh":"过来看","py":"guòlái kàn","vn":"lại đây xem"},{"zh":"过来吧","py":"guòlái ba","vn":"lại đây nào"}],"vd":[{"zh":"你家太远了，我们是打车过来的。","py":"Nǐ jiā tài yuǎn le, wǒmen shì dǎchē guòlái de.","vn":"Nhà bạn xa quá, chúng tôi bắt taxi qua đây đấy."}]}]},{"anh":[],"tu":[{"i":6,"zh":"啊","py":"a","pos":"Trợ từ","vn":"à, nhỉ, thế (trợ từ ngữ khí)","hv":"a","cum":[{"zh":"好啊","py":"hǎo a","vn":"được đấy"},{"zh":"是啊","py":"shì a","vn":"đúng vậy"}],"vd":[{"zh":"学校里人真多啊！","py":"Xuéxiào li rén zhēn duō a!","vn":"Trường đông người quá!"}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"},{"ten":"服务员","anh":"/images/nhan-vat/vai-phuc-vu.svg"},{"ten":"安妮","anh":"/images/nhan-vat/annie.svg"}],[{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"},{"ten":"服务员","anh":"/images/nhan-vat/vai-phuc-vu.svg"},{"ten":"安妮","anh":"/images/nhan-vat/annie.svg"}],[{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"},{"ten":"服务员","anh":"/images/nhan-vat/vai-phuc-vu.svg"},{"ten":"安妮","anh":"/images/nhan-vat/annie.svg"}],[{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"}]]},"nguonAnh":[{"anh":"/images/truc-quan/hsk2v3/bai-2/ve.webp","tacPham":"HK Hung Hom 寶石戲院 Lux Theatre historical exhibits - movie tickets n seating floorplan Mar-2013","tacGia":"Mandralimari","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=25075376"},{"anh":"/images/truc-quan/hsk2v3/bai-2/lop-hoc.webp","tacPham":"Empty classroom views","tacGia":"Shanmughapriya200410","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=194273588"},{"anh":"/images/truc-quan/hsk2v3/bai-2/taxi.webp","tacPham":"Xian China Morning Walk Taxi License Plate 陕","tacGia":"Xianxing","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=4429310"},{"anh":"/images/truc-quan/hsk2v3/bai-2/xe-buyt.webp","tacPham":"Beijing bus transport route 966","tacGia":"CNHowey","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=144587680"},{"anh":"/images/truc-quan/hsk2v3/bai-2/ben-xe.webp","tacPham":"Beijing bus Puhuangyu Station","tacGia":"Wcr1993","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=109072137"}]};
// ==== hết trucQuanData ====
