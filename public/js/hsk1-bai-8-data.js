// ══════════════════════════════════════════
// DATA — HSK1 Bài 8: 我想喝茶
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "想",
    "py": "xiǎng",
    "pos": "Động từ năng nguyện",
    "vn": "muốn, dự định làm gì",
    "hv": "tưởng",
    "em": "💭",
    "lesson": 1,
    "ex_zh": "我想喝茶。",
    "ex_py": "Wǒ xiǎng hē chá.",
    "ex_vn": "Tôi muốn uống trà.",
    "exList": [
      {
        "zh": "我想喝茶。",
        "py": "Wǒ xiǎng hē chá.",
        "vn": "Tôi muốn uống trà."
      },
      {
        "zh": "你想喝什么？",
        "py": "Nǐ xiǎng hē shénme?",
        "vn": "Cô muốn uống gì?"
      }
    ],
    "hanzi": [
      {
        "c": "想",
        "p": "xiǎng",
        "type": "上下结构 · Trên-dưới",
        "st": 13,
        "ord": "相(tương) trên → 心(tâm) dưới",
        "rad": "心 (tâm – trái tim)",
        "mean": "muốn, nghĩ, dự định",
        "tip": "相(nhìn nhau, quan sát) + 心(tâm trí) → trong lòng suy nghĩ, mong MUỐN điều gì.",
        "cf": "相 (xiāng – \"lẫn nhau\")",
        "w": "我想 / 你想"
      }
    ],
    "colloFull": [
      {
        "zh": "想吃",
        "py": "xiǎng chī",
        "vn": "muốn ăn"
      },
      {
        "zh": "想喝茶",
        "py": "xiǎng hē chá",
        "vn": "muốn uống trà"
      },
      {
        "zh": "想去中国",
        "py": "xiǎng qù Zhōngguó",
        "vn": "muốn đi Trung Quốc"
      },
      {
        "zh": "不想",
        "py": "bù xiǎng",
        "vn": "không muốn"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 想 + động từ",
        "m": "Muốn làm gì: 我想喝茶"
      },
      {
        "s": "想 (muốn) ≠ 会 (biết làm) — 我想说汉语 / 我会说汉语"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn uống trà Trung Quốc.",
        "answer": "我想喝中国茶。",
        "answerPy": "Wǒ xiǎng hē Zhōngguó chá.",
        "note": "想 + động từ — muốn làm gì.",
        "pair": "想 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Chiều nay tôi không muốn đi cửa hàng.",
        "answer": "今天下午我不想去商店。",
        "answerPy": "Jīntiān xiàwǔ wǒ bù xiǎng qù shāngdiàn.",
        "note": "Phủ định đặt trước 想: 不想去.",
        "pair": "不想 + V"
      }
    ]
  },
  {
    "n": 2,
    "zh": "喝",
    "py": "hē",
    "pos": "Động từ",
    "vn": "uống",
    "hv": "hát",
    "em": "🥤",
    "lesson": 1,
    "ex_zh": "我想喝茶。",
    "ex_py": "Wǒ xiǎng hē chá.",
    "ex_vn": "Tôi muốn uống trà.",
    "exList": [
      {
        "zh": "我想喝茶。",
        "py": "Wǒ xiǎng hē chá.",
        "vn": "Tôi muốn uống trà."
      },
      {
        "zh": "你想喝茶吗？",
        "py": "Nǐ xiǎng hē chá ma?",
        "vn": "Bạn có muốn uống trà không?"
      }
    ],
    "hanzi": [
      {
        "c": "喝",
        "p": "hē",
        "type": "左右结构 · Trái-phải",
        "st": 12,
        "ord": "口(khẩu) trái → 曷(hạt) phải",
        "rad": "口 (khẩu – miệng)",
        "mean": "uống",
        "tip": "口(miệng) dùng để UỐNG chất lỏng.",
        "cf": "渴 (kě – \"khát\", cũng có 曷\")",
        "w": "喝茶 / 喝水"
      }
    ],
    "colloFull": [
      {
        "zh": "喝茶",
        "py": "hē chá",
        "vn": "uống trà"
      },
      {
        "zh": "想喝",
        "py": "xiǎng hē",
        "vn": "muốn uống"
      },
      {
        "zh": "喝什么",
        "py": "hē shénme",
        "vn": "uống gì"
      },
      {
        "zh": "不喝",
        "py": "bù hē",
        "vn": "không uống"
      }
    ],
    "patterns": [
      {
        "s": "喝 + đồ uống",
        "m": "Uống cái gì: 喝茶"
      },
      {
        "s": "喝 (uống) ≠ 吃 (ăn) — dùng sai là lỗi rất hay gặp"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn muốn uống gì?",
        "answer": "你想喝什么？",
        "answerPy": "Nǐ xiǎng hē shénme?",
        "note": "喝 dùng cho đồ uống, 吃 dùng cho đồ ăn.",
        "pair": "……什么？"
      },
      {
        "promptLang": "vi",
        "prompt": "Mẹ tôi không uống trà.",
        "answer": "我妈妈不喝茶。",
        "answerPy": "Wǒ māma bù hē chá.",
        "note": "不喝 — không uống.",
        "pair": "不 + V"
      }
    ]
  },
  {
    "n": 3,
    "zh": "茶",
    "py": "chá",
    "pos": "Danh từ",
    "vn": "trà",
    "hv": "trà",
    "em": "🍵",
    "lesson": 1,
    "ex_zh": "我想喝茶。",
    "ex_py": "Wǒ xiǎng hē chá.",
    "ex_vn": "Tôi muốn uống trà.",
    "exList": [
      {
        "zh": "我想喝茶。",
        "py": "Wǒ xiǎng hē chá.",
        "vn": "Tôi muốn uống trà."
      },
      {
        "zh": "我妈妈不喝茶。",
        "py": "Wǒ māma bù hē chá.",
        "vn": "Mẹ tôi không uống trà."
      }
    ],
    "hanzi": [
      {
        "c": "茶",
        "p": "chá",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "艹(thảo) trên → 余(biến thể) dưới",
        "rad": "艹 (thảo – cỏ cây)",
        "mean": "trà",
        "tip": "艹(lá cây) pha thành thức uống → TRÀ.",
        "cf": "茶 dễ nhầm 荼 (tú – \"cỏ đắng\")",
        "w": "喝茶"
      }
    ],
    "colloFull": [
      {
        "zh": "喝茶",
        "py": "hē chá",
        "vn": "uống trà"
      },
      {
        "zh": "中国茶",
        "py": "Zhōngguó chá",
        "vn": "trà Trung Quốc"
      },
      {
        "zh": "喝中国茶",
        "py": "hē Zhōngguó chá",
        "vn": "uống trà Trung Quốc"
      },
      {
        "zh": "想喝茶",
        "py": "xiǎng hē chá",
        "vn": "muốn uống trà"
      }
    ],
    "patterns": [
      {
        "s": "喝 + 茶",
        "m": "Uống trà"
      },
      {
        "s": "茶 có bộ 艹 (cỏ) ở trên — trà làm từ lá cây"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trà Trung Quốc rất ngon.",
        "answer": "中国茶很好喝。",
        "answerPy": "Zhōngguó chá hěn hǎohē.",
        "note": "好喝 ghép giống 好吃: uống thấy ngon.",
        "pair": "很 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Chiều nay bạn có muốn uống trà không?",
        "answer": "今天下午你想喝茶吗？",
        "answerPy": "Jīntiān xiàwǔ nǐ xiǎng hē chá ma?",
        "note": "Từ chỉ thời gian đứng đầu câu.",
        "pair": "……吗？"
      }
    ]
  },
  {
    "n": 4,
    "zh": "吃",
    "py": "chī",
    "pos": "Động từ",
    "vn": "ăn",
    "hv": "ngật",
    "em": "🍽️",
    "lesson": 1,
    "ex_zh": "我想吃米饭。",
    "ex_py": "Wǒ xiǎng chī mǐfàn.",
    "ex_vn": "Tôi muốn ăn cơm.",
    "exList": [
      {
        "zh": "我想吃米饭。",
        "py": "Wǒ xiǎng chī mǐfàn.",
        "vn": "Tôi muốn ăn cơm."
      },
      {
        "zh": "你想吃什么？",
        "py": "Nǐ xiǎng chī shénme?",
        "vn": "Bạn muốn ăn gì?"
      }
    ],
    "hanzi": [],
    "colloFull": [
      {
        "zh": "吃米饭",
        "py": "chī mǐfàn",
        "vn": "ăn cơm"
      },
      {
        "zh": "吃菜",
        "py": "chī cài",
        "vn": "ăn thức ăn"
      },
      {
        "zh": "吃什么",
        "py": "chī shénme",
        "vn": "ăn gì"
      },
      {
        "zh": "想吃",
        "py": "xiǎng chī",
        "vn": "muốn ăn"
      }
    ],
    "patterns": [
      {
        "s": "吃 + đồ ăn",
        "m": "Ăn cái gì: 吃米饭"
      },
      {
        "s": "吃 có bộ 口 (miệng) bên trái — mọi chữ liên quan đến miệng đều có bộ này"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trưa nay tôi muốn ăn cơm.",
        "answer": "今天我想吃米饭。",
        "answerPy": "Jīntiān wǒ xiǎng chī mǐfàn.",
        "note": "吃米饭 — ăn cơm.",
        "pair": "想 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn muốn ăn gì?",
        "answer": "你想吃什么？",
        "answerPy": "Nǐ xiǎng chī shénme?",
        "note": "Câu có 什么 thì không thêm 吗.",
        "pair": "……什么？"
      }
    ]
  },
  {
    "n": 5,
    "zh": "米饭",
    "py": "mǐfàn",
    "pos": "Danh từ",
    "vn": "cơm",
    "hv": "mễ phạn",
    "em": "🍚",
    "lesson": 1,
    "ex_zh": "我想吃米饭。",
    "ex_py": "Wǒ xiǎng chī mǐfàn.",
    "ex_vn": "Tôi muốn ăn cơm.",
    "exList": [
      {
        "zh": "我想吃米饭。",
        "py": "Wǒ xiǎng chī mǐfàn.",
        "vn": "Tôi muốn ăn cơm."
      },
      {
        "zh": "米饭很好吃。",
        "py": "Mǐfàn hěn hǎochī.",
        "vn": "Cơm rất ngon."
      }
    ],
    "hanzi": [
      {
        "c": "米",
        "p": "mǐ",
        "type": "独体字 · Tượng hình",
        "st": 6,
        "ord": "丶→一→丨→㇏→ノ→一",
        "rad": "米 (mễ – tự thành bộ)",
        "mean": "gạo",
        "tip": "Hình hạt gạo tản ra từ bông lúa → GẠO.",
        "cf": "来 (lái – \"đến\")",
        "w": "米饭"
      },
      {
        "c": "饭",
        "p": "fàn",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "饣(thực) trái → 反(phản) phải",
        "rad": "饣 (thực – ăn uống)",
        "mean": "cơm",
        "tip": "饣(bộ ăn uống) + 反(lật qua lật lại, xới cơm) → CƠM.",
        "cf": "饱 (bǎo – \"no\")",
        "w": "米饭"
      }
    ],
    "colloFull": [
      {
        "zh": "吃米饭",
        "py": "chī mǐfàn",
        "vn": "ăn cơm"
      },
      {
        "zh": "做米饭",
        "py": "zuò mǐfàn",
        "vn": "nấu cơm"
      },
      {
        "zh": "好吃的米饭",
        "py": "hǎochī de mǐfàn",
        "vn": "cơm ngon"
      },
      {
        "zh": "想吃米饭",
        "py": "xiǎng chī mǐfàn",
        "vn": "muốn ăn cơm"
      }
    ],
    "patterns": [
      {
        "s": "吃 + 米饭",
        "m": "Ăn cơm"
      },
      {
        "s": "米 + 饭",
        "m": "Cơm (饭) nấu từ gạo (米)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cơm mẹ nấu rất ngon.",
        "answer": "妈妈做的米饭很好吃。",
        "answerPy": "Māma zuò de mǐfàn hěn hǎochī.",
        "note": "做的米饭 — cơm do ai đó nấu.",
        "pair": "很 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Cô ấy không ăn cơm.",
        "answer": "她不吃米饭。",
        "answerPy": "Tā bù chī mǐfàn.",
        "note": "不吃 — không ăn.",
        "pair": "不 + V"
      }
    ]
  },
  {
    "n": 6,
    "zh": "下午",
    "py": "xiàwǔ",
    "pos": "Danh từ",
    "vn": "buổi chiều",
    "hv": "hạ ngọ",
    "em": "🌇",
    "lesson": 2,
    "ex_zh": "下午你想做什么？",
    "ex_py": "Xiàwǔ nǐ xiǎng zuò shénme?",
    "ex_vn": "Buổi chiều bạn muốn làm gì?",
    "exList": [
      {
        "zh": "下午你想做什么？",
        "py": "Xiàwǔ nǐ xiǎng zuò shénme?",
        "vn": "Buổi chiều bạn muốn làm gì?"
      },
      {
        "zh": "下午我去学校看书。",
        "py": "Xiàwǔ wǒ qù xuéxiào kàn shū.",
        "vn": "Buổi chiều tôi đến trường đọc sách."
      }
    ],
    "hanzi": [
      {
        "c": "下",
        "p": "xià",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "一→丨→丶",
        "rad": "一 (nhất)",
        "mean": "dưới, phía dưới",
        "tip": "Một điểm nằm DƯỚI đường ngang → chỉ vị trí PHÍA DƯỚI.",
        "cf": "卡 (kǎ – \"thẻ\")",
        "w": "下午 / 下面"
      },
      {
        "c": "午",
        "p": "wǔ",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "ノ→一→十(biến thể)",
        "rad": "十 (thập, biến thể)",
        "mean": "buổi trưa",
        "tip": "Hình cái chày giã gạo lúc giữa trưa → BUỔI TRƯA.",
        "cf": "牛 (niú – \"con trâu\")",
        "w": "下午 / 中午"
      }
    ],
    "colloFull": [
      {
        "zh": "下午去",
        "py": "xiàwǔ qù",
        "vn": "chiều đi"
      },
      {
        "zh": "今天下午",
        "py": "jīntiān xiàwǔ",
        "vn": "chiều nay"
      },
      {
        "zh": "明天下午",
        "py": "míngtiān xiàwǔ",
        "vn": "chiều mai"
      },
      {
        "zh": "下午看书",
        "py": "xiàwǔ kàn shū",
        "vn": "chiều đọc sách"
      }
    ],
    "patterns": [
      {
        "s": "ngày + 下午",
        "m": "Ghép với 今天, 明天, 昨天: 今天下午"
      },
      {
        "s": "下 + 午",
        "m": "Sau (下) buổi trưa (午)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chiều mai tôi đi cửa hàng.",
        "answer": "明天下午我去商店。",
        "answerPy": "Míngtiān xiàwǔ wǒ qù shāngdiàn.",
        "note": "明天下午 — chiều mai.",
        "pair": "……下午……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chiều nay bạn có đi học không?",
        "answer": "今天下午你去学校吗？",
        "answerPy": "Jīntiān xiàwǔ nǐ qù xuéxiào ma?",
        "note": "今天下午 đứng đầu câu.",
        "pair": "……吗？"
      }
    ]
  },
  {
    "n": 7,
    "zh": "商店",
    "py": "shāngdiàn",
    "pos": "Danh từ",
    "vn": "cửa hàng, tiệm",
    "hv": "thương điếm",
    "em": "🏪",
    "lesson": 2,
    "ex_zh": "下午我想去商店。",
    "ex_py": "Xiàwǔ wǒ xiǎng qù shāngdiàn.",
    "ex_vn": "Chiều nay mình muốn đến cửa hàng.",
    "exList": [
      {
        "zh": "下午我想去商店。",
        "py": "Xiàwǔ wǒ xiǎng qù shāngdiàn.",
        "vn": "Chiều nay mình muốn đến cửa hàng."
      },
      {
        "zh": "你去商店买什么？",
        "py": "Nǐ qù shāngdiàn mǎi shénme?",
        "vn": "Bạn đến cửa hàng mua gì?"
      }
    ],
    "hanzi": [
      {
        "c": "商",
        "p": "shāng",
        "type": "上下结构 · Trên-dưới",
        "st": 11,
        "ord": "立(lập) trên → 冏(biến thể) dưới",
        "rad": "冂 (biến thể)",
        "mean": "buôn bán, thương mại",
        "tip": "Người đứng 立 tính toán trao đổi hàng hoá → THƯƠNG MẠI, BUÔN BÁN.",
        "cf": "裔 (yì – \"hậu duệ\")",
        "w": "商店"
      },
      {
        "c": "店",
        "p": "diàn",
        "type": "半包围结构 · Bán bao vây",
        "st": 8,
        "ord": "广(nghiễm) ngoài → 占(chiếm) trong",
        "rad": "广 (nghiễm – mái hiên)",
        "mean": "cửa hàng, tiệm",
        "tip": "广(mái nhà lớn) + 占(bày bán) → nơi bày bán hàng hoá = CỬA HÀNG.",
        "cf": "点 (diǎn – \"điểm, giờ\")",
        "w": "商店"
      }
    ],
    "colloFull": [
      {
        "zh": "去商店",
        "py": "qù shāngdiàn",
        "vn": "đi cửa hàng"
      },
      {
        "zh": "商店的书",
        "py": "shāngdiàn de shū",
        "vn": "sách của cửa hàng"
      },
      {
        "zh": "这个商店",
        "py": "zhège shāngdiàn",
        "vn": "cửa hàng này"
      },
      {
        "zh": "明天去商店",
        "py": "míngtiān qù shāngdiàn",
        "vn": "mai đi cửa hàng"
      }
    ],
    "patterns": [
      {
        "s": "去 + 商店",
        "m": "Đi cửa hàng"
      },
      {
        "s": "商 + 店",
        "m": "Tiệm (店) buôn bán (商)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cửa hàng này rất lớn.",
        "answer": "这个商店很大。",
        "answerPy": "Zhège shāngdiàn hěn dà.",
        "note": "这个 + danh từ — cái này.",
        "pair": "很 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Chiều nay tôi muốn đi cửa hàng mua sách.",
        "answer": "今天下午我想去商店买书。",
        "answerPy": "Jīntiān xiàwǔ wǒ xiǎng qù shāngdiàn mǎi shū.",
        "note": "Hai động từ nối nhau: 去商店买书.",
        "pair": "想 + V"
      }
    ]
  },
  {
    "n": 8,
    "zh": "买",
    "py": "mǎi",
    "pos": "Động từ",
    "vn": "mua",
    "hv": "mãi",
    "em": "🛒",
    "lesson": 2,
    "ex_zh": "你想买什么？",
    "ex_py": "Nǐ xiǎng mǎi shénme?",
    "ex_vn": "Bạn muốn mua gì vậy?",
    "exList": [
      {
        "zh": "你想买什么？",
        "py": "Nǐ xiǎng mǎi shénme?",
        "vn": "Bạn muốn mua gì vậy?"
      },
      {
        "zh": "我想买茶。",
        "py": "Wǒ xiǎng mǎi chá.",
        "vn": "Tôi muốn mua trà."
      }
    ],
    "hanzi": [
      {
        "c": "买",
        "p": "mǎi",
        "type": "独体字 · Chữ đơn",
        "st": 6,
        "ord": "一→フ→大(biến thể)",
        "rad": "大 (đại, biến thể)",
        "mean": "mua",
        "tip": "Hình dáng cầm vật phẩm trao đổi → MUA.",
        "cf": "卖 (mài – \"bán\", thêm nét trên đầu\")",
        "w": "买东西 / 买杯子"
      }
    ],
    "colloFull": [
      {
        "zh": "买书",
        "py": "mǎi shū",
        "vn": "mua sách"
      },
      {
        "zh": "买茶",
        "py": "mǎi chá",
        "vn": "mua trà"
      },
      {
        "zh": "想买",
        "py": "xiǎng mǎi",
        "vn": "muốn mua"
      },
      {
        "zh": "买什么",
        "py": "mǎi shénme",
        "vn": "mua gì"
      }
    ],
    "patterns": [
      {
        "s": "买 + danh từ",
        "m": "Mua cái gì: 买书"
      },
      {
        "s": "买 (mǎi, mua) ≠ 卖 (mài, bán) — chỉ khác một nét ở trên"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn mua một cái cốc.",
        "answer": "我想买一个杯子。",
        "answerPy": "Wǒ xiǎng mǎi yí ge bēizi.",
        "note": "Số + lượng từ + danh từ: 一个杯子.",
        "pair": "想 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn muốn mua gì?",
        "answer": "你想买什么？",
        "answerPy": "Nǐ xiǎng mǎi shénme?",
        "note": "买什么 — mua cái gì.",
        "pair": "……什么？"
      }
    ]
  },
  {
    "n": 9,
    "zh": "个",
    "py": "gè",
    "pos": "Lượng từ",
    "vn": "cái, chiếc (lượng từ dùng chung)",
    "hv": "cá",
    "em": "🔘",
    "lesson": 2,
    "ex_zh": "我想买一个杯子。",
    "ex_py": "Wǒ xiǎng mǎi yí ge bēizi.",
    "ex_vn": "Mình muốn mua một cái ly.",
    "exList": [
      {
        "zh": "我想买一个杯子。",
        "py": "Wǒ xiǎng mǎi yí ge bēizi.",
        "vn": "Mình muốn mua một cái ly."
      },
      {
        "zh": "你想买几个杯子？",
        "py": "Nǐ xiǎng mǎi jǐ ge bēizi?",
        "vn": "Bạn muốn mua mấy cái cốc?"
      }
    ],
    "hanzi": [
      {
        "c": "个",
        "p": "gè",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "丿→丨→㇏",
        "rad": "人 (nhân, biến thể)",
        "mean": "cái, chiếc",
        "tip": "Hình đơn giản một cá thể đứng riêng lẻ → lượng từ dùng CHUNG cho hầu hết danh từ.",
        "cf": "介 (jiè – \"giới thiệu\")",
        "w": "一个 / 这个 / 那个"
      }
    ],
    "colloFull": [
      {
        "zh": "一个",
        "py": "yí gè",
        "vn": "một cái"
      },
      {
        "zh": "几个",
        "py": "jǐ gè",
        "vn": "mấy cái"
      },
      {
        "zh": "这个",
        "py": "zhège",
        "vn": "cái này"
      },
      {
        "zh": "那个杯子",
        "py": "nàge bēizi",
        "vn": "cái cốc kia"
      }
    ],
    "patterns": [
      {
        "s": "số / chỉ định + 个 + danh từ",
        "m": "Lượng từ dùng được nhiều nhất: 一个杯子"
      },
      {
        "s": "Không nói 一杯子 — giữa số và danh từ BẮT BUỘC có lượng từ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi có một cái cốc.",
        "answer": "我有一个杯子。",
        "answerPy": "Wǒ yǒu yí ge bēizi.",
        "note": "Giữa số và danh từ bắt buộc có lượng từ.",
        "pair": "……有……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn muốn mua mấy cái?",
        "answer": "你想买几个？",
        "answerPy": "Nǐ xiǎng mǎi jǐ ge?",
        "note": "几 luôn đi kèm lượng từ.",
        "pair": "几个？"
      }
    ]
  },
  {
    "n": 10,
    "zh": "杯子",
    "py": "bēizi",
    "pos": "Danh từ",
    "vn": "cốc, ly, tách",
    "hv": "bôi tử",
    "em": "☕",
    "lesson": 2,
    "ex_zh": "我想买一个杯子。",
    "ex_py": "Wǒ xiǎng mǎi yí ge bēizi.",
    "ex_vn": "Mình muốn mua một cái ly.",
    "exList": [
      {
        "zh": "我想买一个杯子。",
        "py": "Wǒ xiǎng mǎi yí ge bēizi.",
        "vn": "Mình muốn mua một cái ly."
      },
      {
        "zh": "这是我的杯子。",
        "py": "Zhè shì wǒ de bēizi.",
        "vn": "Đây là cốc của tôi."
      }
    ],
    "hanzi": [
      {
        "c": "杯",
        "p": "bēi",
        "type": "左右结构 · Trái-phải",
        "st": 8,
        "ord": "木(mộc) trái → 不(bất) phải",
        "rad": "木 (mộc – gỗ)",
        "mean": "cốc, ly, tách",
        "tip": "木(gỗ, vật liệu làm cốc thời xưa) + 不(mượn âm) → CỐC, LY.",
        "cf": "坏 (huài – \"hỏng\")",
        "w": "杯子 / 一杯茶"
      },
      {
        "c": "子",
        "p": "zi",
        "type": "独体字 · Tượng hình",
        "st": 3,
        "ord": "了→一",
        "rad": "子 (tử – tự thành bộ)",
        "mean": "con; hậu tố danh từ",
        "tip": "Hình đứa trẻ mới sinh, tay chân còn quấn tã → CON; dùng làm hậu tố cho nhiều danh từ (杯子, 椅子...).",
        "cf": "孑 (jié – \"cô độc\")",
        "w": "杯子 / 儿子"
      }
    ],
    "colloFull": [
      {
        "zh": "一个杯子",
        "py": "yí gè bēizi",
        "vn": "một cái cốc"
      },
      {
        "zh": "买杯子",
        "py": "mǎi bēizi",
        "vn": "mua cốc"
      },
      {
        "zh": "这个杯子",
        "py": "zhège bēizi",
        "vn": "cái cốc này"
      },
      {
        "zh": "多少钱一个杯子",
        "py": "duōshao qián yí gè bēizi",
        "vn": "cái cốc bao nhiêu tiền"
      }
    ],
    "patterns": [
      {
        "s": "一 + 个 + 杯子",
        "m": "Một cái cốc — lượng từ của 杯子 là 个"
      },
      {
        "s": "杯 + 子",
        "m": "子 ở đây là đuôi từ, đọc nhẹ: bēizi"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cái cốc này bao nhiêu tiền?",
        "answer": "这个杯子多少钱？",
        "answerPy": "Zhège bēizi duōshao qián?",
        "note": "Khung hỏi giá quen thuộc nhất.",
        "pair": "多少钱？"
      },
      {
        "promptLang": "vi",
        "prompt": "Cái cốc kia là của thầy.",
        "answer": "那个杯子是老师的。",
        "answerPy": "Nàge bēizi shì lǎoshī de.",
        "note": "老师的 — của thầy, lược bỏ danh từ phía sau.",
        "pair": "是……的"
      }
    ]
  },
  {
    "n": 11,
    "zh": "这",
    "py": "zhè",
    "pos": "Đại từ",
    "vn": "đây, này",
    "hv": "giá",
    "em": "👇",
    "lesson": 3,
    "ex_zh": "这个杯子多少钱？",
    "ex_py": "Zhège bēizi duōshao qián?",
    "ex_vn": "Cái ly này bao nhiêu tiền?",
    "exList": [
      {
        "zh": "这个杯子多少钱？",
        "py": "Zhège bēizi duōshao qián?",
        "vn": "Cái ly này bao nhiêu tiền?"
      },
      {
        "zh": "这是我妈妈。",
        "py": "Zhè shì wǒ māma.",
        "vn": "Đây là mẹ tôi."
      }
    ],
    "hanzi": [
      {
        "c": "这",
        "p": "zhè",
        "type": "半包围结构 · Bán bao vây",
        "st": 7,
        "ord": "文(biến thể) → 辶(sước) bao ngoài",
        "rad": "辶 (sước – đi)",
        "mean": "này, đây",
        "tip": "辶(đi tới gần) → chỉ vật/việc GẦN người nói = NÀY, ĐÂY.",
        "cf": "达 (dá – \"đạt tới\")",
        "w": "这个 / 这是"
      }
    ],
    "colloFull": [
      {
        "zh": "这个",
        "py": "zhège",
        "vn": "cái này"
      },
      {
        "zh": "这是",
        "py": "zhè shì",
        "vn": "đây là"
      },
      {
        "zh": "这个杯子",
        "py": "zhège bēizi",
        "vn": "cái cốc này"
      },
      {
        "zh": "这个商店",
        "py": "zhège shāngdiàn",
        "vn": "cửa hàng này"
      }
    ],
    "patterns": [
      {
        "s": "这 + 个 + danh từ",
        "m": "Cái này — giữa 这 và danh từ phải có lượng từ"
      },
      {
        "s": "这 (gần) ↔ 那 (xa) — cặp từ chỉ định cơ bản"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Đây là sách tiếng Trung của tôi.",
        "answer": "这是我的汉语书。",
        "answerPy": "Zhè shì wǒ de Hànyǔ shū.",
        "note": "这是 — đây là.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Cái này bao nhiêu tiền?",
        "answer": "这个多少钱？",
        "answerPy": "Zhège duōshao qián?",
        "note": "这个 dùng khi không nhắc lại tên đồ vật.",
        "pair": "多少钱？"
      }
    ]
  },
  {
    "n": 12,
    "zh": "多少",
    "py": "duōshao",
    "pos": "Đại từ",
    "vn": "bao nhiêu (hỏi số lượng thường lớn hơn 10)",
    "hv": "đa thiểu",
    "em": "❔",
    "lesson": 3,
    "ex_zh": "这个杯子多少钱？",
    "ex_py": "Zhège bēizi duōshao qián?",
    "ex_vn": "Cái ly này bao nhiêu tiền?",
    "exList": [
      {
        "zh": "这个杯子多少钱？",
        "py": "Zhège bēizi duōshao qián?",
        "vn": "Cái ly này bao nhiêu tiền?"
      },
      {
        "zh": "这个菜多少钱？",
        "py": "Zhège cài duōshao qián?",
        "vn": "Món này bao nhiêu tiền?"
      }
    ],
    "hanzi": [
      {
        "c": "少",
        "p": "shǎo",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "小(biến thể) → 丿",
        "rad": "小 (tiểu – nhỏ, biến thể)",
        "mean": "ít",
        "tip": "小(nhỏ) thêm một nét phẩy → càng NHỎ, ÍT hơn nữa; ghép với 多(nhiều) để hỏi SỐ LƯỢNG.",
        "cf": "小 (xiǎo – \"nhỏ\")",
        "w": "多少钱 / 多少人"
      }
    ],
    "colloFull": [
      {
        "zh": "多少钱",
        "py": "duōshao qián",
        "vn": "bao nhiêu tiền"
      },
      {
        "zh": "多少个",
        "py": "duōshao gè",
        "vn": "bao nhiêu cái"
      },
      {
        "zh": "多少人",
        "py": "duōshao rén",
        "vn": "bao nhiêu người"
      },
      {
        "zh": "多少书",
        "py": "duōshao shū",
        "vn": "bao nhiêu sách"
      }
    ],
    "patterns": [
      {
        "s": "多少 + danh từ",
        "m": "Hỏi số lượng BẤT KỲ, có thể rất lớn"
      },
      {
        "s": "多少 không cần lượng từ; 几 thì phải có: 多少人 ✓ / 几个人 ✓"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cái cốc này bao nhiêu tiền?",
        "answer": "这个杯子多少钱？",
        "answerPy": "Zhège bēizi duōshao qián?",
        "note": "多少 hỏi số lượng bất kỳ.",
        "pair": "多少钱？"
      },
      {
        "promptLang": "vi",
        "prompt": "Trường bạn có bao nhiêu người?",
        "answer": "你的学校有多少人？",
        "answerPy": "Nǐ de xuéxiào yǒu duōshao rén?",
        "note": "多少 không cần lượng từ phía sau.",
        "pair": "多少 + N？"
      }
    ]
  },
  {
    "n": 13,
    "zh": "钱",
    "py": "qián",
    "pos": "Danh từ",
    "vn": "tiền",
    "hv": "tiền",
    "em": "💰",
    "lesson": 3,
    "ex_zh": "这个杯子多少钱？",
    "ex_py": "Zhège bēizi duōshao qián?",
    "ex_vn": "Cái ly này bao nhiêu tiền?",
    "exList": [
      {
        "zh": "这个杯子多少钱？",
        "py": "Zhège bēizi duōshao qián?",
        "vn": "Cái ly này bao nhiêu tiền?"
      },
      {
        "zh": "那个杯子多少钱？",
        "py": "Nàge bēizi duōshao qián?",
        "vn": "Cái cốc kia bao nhiêu tiền?"
      }
    ],
    "hanzi": [
      {
        "c": "钱",
        "p": "qián",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "钅(kim) trái → 戋(biến thể) phải",
        "rad": "钅 (kim – kim loại)",
        "mean": "tiền",
        "tip": "钅(kim loại, đúc tiền xu) → TIỀN.",
        "cf": "浅 (qiǎn – \"nông, cạn\")",
        "w": "多少钱 / 花钱"
      }
    ],
    "colloFull": [
      {
        "zh": "多少钱",
        "py": "duōshao qián",
        "vn": "bao nhiêu tiền"
      },
      {
        "zh": "十块钱",
        "py": "shí kuài qián",
        "vn": "mười đồng"
      },
      {
        "zh": "有钱",
        "py": "yǒu qián",
        "vn": "có tiền"
      },
      {
        "zh": "几块钱",
        "py": "jǐ kuài qián",
        "vn": "mấy đồng"
      }
    ],
    "patterns": [
      {
        "s": "多少 + 钱",
        "m": "Hỏi giá: 这个多少钱？"
      },
      {
        "s": "钱 có bộ 钅 (kim loại) — tiền xưa đúc bằng kim loại"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cái này mười đồng.",
        "answer": "这个十块钱。",
        "answerPy": "Zhège shí kuài qián.",
        "note": "Nói giá thì không cần động từ 是.",
        "pair": "……块钱"
      },
      {
        "promptLang": "vi",
        "prompt": "Sách tiếng Trung bao nhiêu tiền?",
        "answer": "汉语书多少钱？",
        "answerPy": "Hànyǔ shū duōshao qián?",
        "note": "Đưa tên đồ vật lên đầu câu.",
        "pair": "多少钱？"
      }
    ]
  },
  {
    "n": 14,
    "zh": "块",
    "py": "kuài",
    "pos": "Lượng từ",
    "vn": "đồng (đơn vị tiền tệ khẩu ngữ)",
    "hv": "khối",
    "em": "💵",
    "lesson": 3,
    "ex_zh": "28块。",
    "ex_py": "Èrshíbā kuài.",
    "ex_vn": "28 đồng.",
    "exList": [
      {
        "zh": "28块。",
        "py": "Èrshíbā kuài.",
        "vn": "28 đồng."
      },
      {
        "zh": "这个杯子20块钱。",
        "py": "Zhège bēizi èrshí kuài qián.",
        "vn": "Cái cốc này 20 đồng."
      }
    ],
    "hanzi": [
      {
        "c": "块",
        "p": "kuài",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "土(thổ) trái → 夬(quyết) phải",
        "rad": "土 (thổ – đất)",
        "mean": "đồng (tiền), cục, miếng",
        "tip": "土(đất nặn thành cục) → mở rộng dùng để đếm ĐỒNG TIỀN, MIẾNG.",
        "cf": "快 (kuài – \"nhanh\", cùng phần 夬\")",
        "w": "28块 / 一块钱"
      }
    ],
    "colloFull": [
      {
        "zh": "五块",
        "py": "wǔ kuài",
        "vn": "năm đồng"
      },
      {
        "zh": "十块钱",
        "py": "shí kuài qián",
        "vn": "mười đồng"
      },
      {
        "zh": "几块钱",
        "py": "jǐ kuài qián",
        "vn": "mấy đồng"
      },
      {
        "zh": "一块",
        "py": "yí kuài",
        "vn": "một đồng"
      }
    ],
    "patterns": [
      {
        "s": "số + 块 + (钱)",
        "m": "Đơn vị tiền trong khẩu ngữ: 十块钱"
      },
      {
        "s": "块 dùng khi nói; văn viết dùng 元"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cái cốc này năm đồng.",
        "answer": "这个杯子五块钱。",
        "answerPy": "Zhège bēizi wǔ kuài qián.",
        "note": "块 là đơn vị tiền dùng khi nói.",
        "pair": "……块钱"
      },
      {
        "promptLang": "vi",
        "prompt": "Cái kia mấy đồng?",
        "answer": "那个几块钱？",
        "answerPy": "Nàge jǐ kuài qián?",
        "note": "几块钱 dùng khi đoán giá rẻ, dưới mười đồng.",
        "pair": "几块钱？"
      }
    ]
  },
  {
    "n": 15,
    "zh": "那",
    "py": "nà",
    "pos": "Đại từ",
    "vn": "kia, đó",
    "hv": "na",
    "em": "👉",
    "lesson": 3,
    "ex_zh": "那个杯子18块钱。",
    "ex_py": "Nàge bēizi shíbā kuài qián.",
    "ex_vn": "Ly đó 18 đồng.",
    "exList": [
      {
        "zh": "那个杯子18块钱。",
        "py": "Nàge bēizi shíbā kuài qián.",
        "vn": "Ly đó 18 đồng."
      },
      {
        "zh": "那是我的书。",
        "py": "Nà shì wǒ de shū.",
        "vn": "Kia là sách của tôi."
      }
    ],
    "hanzi": [
      {
        "c": "那",
        "p": "nà",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "刀(biến thể) → 阝(ấp) phải",
        "rad": "阝 (ấp – thành ấp, phần phải)",
        "mean": "kia, đó",
        "tip": "阝(vùng đất, thành ấp ở xa) → chỉ vật/việc XA người nói = KIA, ĐÓ.",
        "cf": "哪 (nǎ – \"nào\", đã học Bài 4\")",
        "w": "那个 / 那是"
      }
    ],
    "colloFull": [
      {
        "zh": "那个",
        "py": "nàge",
        "vn": "cái kia"
      },
      {
        "zh": "那是",
        "py": "nà shì",
        "vn": "kia là"
      },
      {
        "zh": "那个杯子",
        "py": "nàge bēizi",
        "vn": "cái cốc kia"
      },
      {
        "zh": "那个商店",
        "py": "nàge shāngdiàn",
        "vn": "cửa hàng kia"
      }
    ],
    "patterns": [
      {
        "s": "那 + 个 + danh từ",
        "m": "Cái kia — vật ở xa người nói"
      },
      {
        "s": "那 (nà, kia) ≠ 哪 (nǎ, nào) — 哪 có thêm bộ 口 bên trái"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Kia là cửa hàng của thầy.",
        "answer": "那是老师的商店。",
        "answerPy": "Nà shì lǎoshī de shāngdiàn.",
        "note": "那是 — kia là, chỉ vật ở xa.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn mua cái cốc kia.",
        "answer": "我想买那个杯子。",
        "answerPy": "Wǒ xiǎng mǎi nàge bēizi.",
        "note": "那 chỉ vật xa, 这 chỉ vật gần.",
        "pair": "想 + V"
      }
    ]
  }
];

const wuData = [
  {img:'🍵',label:'茶',py:'chá',letter:'A'},
  {img:'🍚',label:'米饭',py:'mǐfàn',letter:'B'},
  {img:'🏪',label:'商店',py:'shāngdiàn',letter:'C'},
  {img:'☕',label:'杯子',py:'bēizi',letter:'D'},
  {img:'💰',label:'钱',py:'qián',letter:'E'},
  {img:'🥤',label:'喝',py:'hē',letter:'F'},
];

var dialogData = [
  {scene:'Ở quán ăn · Gọi đồ uống, món ăn',
   lines:[
     {sp:0,zh:'你想喝什么？',py:'Nǐ xiǎng hē shénme?',vn:'Cô muốn uống gì?'},
     {sp:1,zh:'我想喝茶。',py:'Wǒ xiǎng hē chá.',vn:'Tôi muốn uống trà.'},
     {sp:0,zh:'你想吃什么？',py:'Nǐ xiǎng chī shénme?',vn:'Cô muốn dùng món gì?'},
     {sp:1,zh:'我想吃米饭。',py:'Wǒ xiǎng chī mǐfàn.',vn:'Tôi muốn ăn cơm.'},
   ]},
  {scene:'Trong phòng khách · Kế hoạch buổi chiều',
   lines:[
     {sp:0,zh:'下午你想做什么？',py:'Xiàwǔ nǐ xiǎng zuò shénme?',vn:'Buổi chiều bạn muốn làm gì?'},
     {sp:1,zh:'下午我想去商店。',py:'Xiàwǔ wǒ xiǎng qù shāngdiàn.',vn:'Mình muốn đến cửa hàng.'},
     {sp:0,zh:'你想买什么？',py:'Nǐ xiǎng mǎi shénme?',vn:'Bạn muốn mua gì vậy?'},
     {sp:1,zh:'我想买一个杯子。',py:'Wǒ xiǎng mǎi yí ge bēizi.',vn:'Mình muốn mua một cái ly.'},
   ]},
  {scene:'Ở cửa hàng · Hỏi giá',
   lines:[
     {sp:0,zh:'你好！这个杯子多少钱？',py:'Nǐ hǎo! Zhège bēizi duōshao qián?',vn:'Chào cô! Cái ly này bao nhiêu tiền?'},
     {sp:1,zh:'28块。',py:'Èrshíbā kuài.',vn:'28 đồng.'},
     {sp:0,zh:'那个杯子多少钱？',py:'Nàge bēizi duōshao qián?',vn:'Còn cái ly đó?'},
     {sp:1,zh:'那个杯子18块钱。',py:'Nàge bēizi shíbā kuài qián.',vn:'Ly đó 18 đồng.'},
   ]},
];

// Điền từ — 想 / 多少 / 个 / 这-那 / tiền; ôn 会/很/怎么/去+nơi chốn/ngày tháng/几/谁的
var fillData = [
  {pre:'Bạn bè hỏi kế hoạch cuối tuần, bạn đáp: “星期六我',blank:'想',post:'去朋友家看书。”',hint:'(muốn)',ans:'想',exp:'想 + động từ = muốn làm gì: 想去朋友家看书 = muốn đến nhà bạn đọc sách.'},
  {pre:'Khách đến nhà, bạn mời: “您想',blank:'喝',post:'茶吗？”',hint:'(uống)',ans:'喝',exp:'喝茶 = uống trà; 吃 dùng cho đồ ăn.'},
  {pre:'Bạn đi ngang một tiệm trà, hỏi bạn đi cùng: “那个商店的',blank:'茶',post:'多少钱？”',hint:'(trà)',ans:'茶',exp:'茶 = trà; 那个商店的茶 = trà của cửa hàng kia.'},
  {pre:'Bạn khoe con gái hai tuổi: “我女儿会',blank:'吃',post:'米饭了！”',hint:'(ăn)',ans:'吃',exp:'吃米饭 = ăn cơm; 会……了 = (bây giờ) đã biết làm gì.'},
  {pre:'Ở căng tin, A: “',blank:'米饭',post:'多少钱？” — B: “两块。”',hint:'(cơm)',ans:'米饭',exp:'米饭 = cơm; hỏi giá dùng 多少钱.'},
  {pre:'A: “明天',blank:'下午',post:'你去学校吗？” — B: “不去，我去商店。”',hint:'(buổi chiều)',ans:'下午',exp:'下午 = buổi chiều; 明天下午 = chiều mai, đặt trước động từ.'},
  {pre:'Bạn hỏi bạn cùng lớp: “学校的',blank:'商店',post:'有杯子吗？”',hint:'(cửa hàng)',ans:'商店',exp:'商店 = cửa hàng; 学校的商店 = cửa hàng trong trường.'},
  {pre:'Con gái đứng trước tiệm sách: “妈妈，我想',blank:'买',post:'书。”',hint:'(mua)',ans:'买',exp:'买书 = mua sách; 想买 = muốn mua.'},
  {pre:'Bạn khoe đã học tiếng Trung một năm: “我会写一百多',blank:'个',post:'汉字！”',hint:'(lượng từ chung)',ans:'个',exp:'Số + 个 + danh từ: 一百多个汉字 = hơn một trăm chữ Hán.'},
  {pre:'Thấy bạn cầm chiếc cốc to: “你的',blank:'杯子',post:'很大！”',hint:'(cái cốc)',ans:'杯子',exp:'杯子 = cái cốc, cái ly; 很大 = rất to.'},
  {pre:'Bạn mời bạn ăn món đặt ngay trước mặt: “',blank:'这',post:'是我妈妈做的菜，很好吃！”',hint:'(đây, này — gần)',ans:'这',exp:'这 chỉ người/vật ở gần: 这是我妈妈做的菜 = đây là món mẹ tôi nấu.'},
  {pre:'Bạn hỏi bạn Trung Quốc về trường rất lớn của bạn ấy: “你们学校有',blank:'多少',post:'学生？”',hint:'(bao nhiêu — số lớn)',ans:'多少',exp:'Số lượng lớn (trên 10) hỏi bằng 多少; 多少 không cần 个 đi kèm.'},
];

// Sắp xếp — câu mới, không chép bài khoá
var sortData = [
  {words:['明天','下午','我','想','去','商店','买','杯子','。'],ans:'明天下午我想去商店买杯子。',audio:'明天下午我想去商店买杯子。'},
  {words:['那','个','字','怎么','读','？'],ans:'那个字怎么读？',audio:'那个字怎么读？'},
  {words:['那','个','学生','是','美国人','。'],ans:'那个学生是美国人。',audio:'那个学生是美国人。'},
  {words:['两','个','杯子','三十','块','。'],ans:'两个杯子三十块。',audio:'两个杯子三十块。'},
  {words:['这','是','谁','的','杯子','？'],ans:'这是谁的杯子？',audio:'这是谁的杯子？'},
  {words:['我朋友','家','有','六','口','人','。'],ans:'我朋友家有六口人。',audio:'我朋友家有六口人。'},
];

// Nối — câu hỏi ↔ câu trả lời
var matchData = [
  {left:'米饭好吃吗？',right:'很好吃，你想吃吗？'},
  {left:'一个杯子多少钱？',right:'十二块。'},
  {left:'下午你想去商店吗？',right:'不想，我想看书。'},
  {left:'你有几个中国朋友？',right:'两个。'},
  {left:'这个字怎么读？',right:'你问老师。'},
  {left:'你想喝什么茶？',right:'中国茶。'},
];

// Trắc nghiệm — chọn câu đúng tình huống, chọn câu đáp, tìm câu sai
var mcData = [
  {q:'Bạn chưa biết viết chữ Hán nhưng rất muốn học viết. Bạn nói: “Tôi muốn viết chữ Hán.”',opts:['我想写汉字。','我会写汉字。','我想汉字写。','我写想汉字。'],ans:0,exp:'想 = muốn (dự định); 会 = biết (đã học được) — chưa biết viết thì không dùng 会.'},
  {q:'Bạn hỏi bé bốn tuổi: “Cháu có mấy người bạn?”',opts:['你有几个朋友？','你有几朋友？','你有几个朋友吗？','你几个朋友有？'],ans:0,exp:'Sau 几 phải có lượng từ: 几个朋友; đã có 几 thì không thêm 吗.'},
  {q:'A: “你的杯子多少钱？” — B nói giá 2 đồng:',opts:['两块。','二块。','两个块。','块两。'],ans:0,exp:'Trước lượng từ (块, 个) số 2 đọc là 两, không phải 二; 块 đã là lượng từ nên không thêm 个.'},
  {q:'Bạn muốn nói: “Nhà cô ấy có bảy người.”',opts:['她家有七口人。','她家有七个口人。','她家有七人。','她家是七口人。'],ans:0,exp:'Đếm số người trong gia đình dùng lượng từ 口: 七口人; không dùng 个 cùng 口, không thay 有 bằng 是.'},
  {q:'Bạn chỉ vào quyển sách trên bàn phía bên kia phòng, hỏi:',opts:['那是谁的书？','这是谁的书？','那是谁书的？','那是书谁的？'],ans:0,exp:'Vật ở xa dùng 那; trật tự: 谁的 + danh từ (谁的书).'},
  {q:'A: “你想吃米饭吗？” — B (không muốn) đáp:',opts:['我不想吃。','我想不吃。','我不会吃。','我吃不想。'],ans:0,exp:'Phủ định của 想 là 不想; 不会吃 nghĩa là “không biết ăn”, sai ý.'},
  {q:'Giá ghi 70 đồng. Người bán nói:',opts:['七十块。','十七块。','七十个块。','块七十。'],ans:0,exp:'70 = 七十 (bảy chục), còn 十七 là 17; số đứng trước 块, không thêm 个.'},
  {q:'Câu nào SAI?',opts:['这个杯子多少钱吗？','李月想去学校看书。','她不想喝茶。','我朋友想去中国。'],ans:0,exp:'Câu đã có từ để hỏi 多少 thì không thêm 吗: 这个杯子多少钱？'},
  {q:'Bạn muốn nói: “Chiều nay tôi đi cửa hàng mua trà.”',opts:['今天下午我去商店买茶。','我去商店买茶今天下午。','今天下午我买茶去商店。','我今天去商店下午买茶。'],ans:0,exp:'Thời gian (今天下午) đứng đầu hoặc sau chủ ngữ; 去 + nơi chốn rồi mới đến việc làm (买茶).'},
  {q:'A: “这是你的杯子吗？” — B (không phải, cốc của B ở đằng kia):',opts:['不是，那是我的杯子。','不是，这是我的杯子。','不，那个我的杯子。','不是，那我的是杯子。'],ans:0,exp:'Cốc ở xa dùng 那; câu “A là B” cần 是: 那是我的杯子.'},
];

var speakingData = {
  t1:{
    intro:'Nhấn nút loa nghe từng câu mẫu, đọc to theo cho tới khi trôi chảy. Chú ý 想 (xiǎng) thanh 3, 两个 đọc liǎng ge.',
    models:[
      {zh:'你想喝什么？',py:'Nǐ xiǎng hē shénme?',vn:'Bạn muốn uống gì?'},
      {zh:'下午我想去商店。',py:'Xiàwǔ wǒ xiǎng qù shāngdiàn.',vn:'Buổi chiều tôi muốn đến cửa hàng.'},
      {zh:'我想买两个杯子。',py:'Wǒ xiǎng mǎi liǎng ge bēizi.',vn:'Tôi muốn mua hai cái cốc.'},
      {zh:'那个人是我的老师。',py:'Nà ge rén shì wǒ de lǎoshī.',vn:'Người kia là thầy giáo của tôi.'},
    ],
  },
  t2:{
    intro:'Dùng khung câu cho sẵn, thay phần gạch chân bằng cụm từ trong ô gợi ý. Nhấn nút loa để nghe rồi nói to mỗi câu bạn tạo được.',
    drills:[
      {frame:'我想＿＿。',frame_py:'Wǒ xiǎng ___.',vn:'Tôi muốn ＿＿.',options:['喝中国茶','写我的中国名字','买很多书'],samples:['我想喝中国茶。','我想写我的中国名字。','我想买很多书。']},
      {frame:'我有＿＿。',frame_py:'Wǒ yǒu ___.',vn:'Tôi có ＿＿.',options:['两个女儿','三个中国朋友','很多杯子'],samples:['我有两个女儿。','我有三个中国朋友。','我有很多杯子。']},
    ],
  },
  t3:{
    intro:'Không nhìn câu mẫu, hãy tưởng tượng bạn đang ở trong tình huống thực tế và tự nói ra câu phù hợp.',
    tasks:[
      {role:'☕ Tình huống 1 — Gọi đồ ở quán',
       guide:'Bạn và một người bạn vào quán. Phục vụ hỏi hai bạn muốn dùng gì. Hãy nói bạn muốn uống trà, còn bạn của bạn muốn ăn cơm.',
       structure:['我想＿＿，','我朋友想＿＿。'],
       sample:'我想喝茶，我朋友想吃米饭。',
       sample_vn:'Tôi muốn uống trà, bạn tôi muốn ăn cơm.',
       note:'Đồ uống dùng 喝, đồ ăn dùng 吃 — người Việt hay nói nhầm “吃茶” vì tiếng Việt có “ăn uống” đi liền nhau.'},
      {role:'🛍️ Tình huống 2 — Hỏi giá ở cửa hàng',
       guide:'Bạn thấy hai cái cốc đẹp: một cái ngay trước mặt, một cái trên kệ xa. Hãy chào người bán và hỏi giá cả hai.',
       structure:['你好！这个＿＿多少钱？','那个呢？'],
       sample:'你好！这个杯子多少钱？那个呢？',
       sample_vn:'Chào chị! Cái cốc này bao nhiêu tiền? Còn cái kia?',
       note:'Vật gần dùng 这个, vật xa dùng 那个. Hỏi giá: 多少钱 — đừng thêm 吗 vào cuối.'},
      {role:'🫖 Tình huống 3 — Mời bạn đến nhà',
       guide:'Bạn muốn mời bạn cùng lớp chiều thứ bảy đến nhà uống trà, và khoe mẹ bạn biết nấu món Trung Quốc.',
       structure:['星期＿＿下午你想＿＿吗？','我妈妈会＿＿。'],
       sample:'星期六下午你想去我家喝茶吗？我妈妈会做中国菜。',
       sample_vn:'Chiều thứ bảy bạn có muốn đến nhà mình uống trà không? Mẹ mình biết nấu món Trung Quốc đấy.',
       note:'Hỏi “có muốn … không” dùng 想……吗; trả lời 想 (muốn) hoặc 不想 (không muốn).'},
    ],
  },
};

// ══════════════════════════════════════════
// LUYỆN DỊCH — dùng từ bài 8 + ôn lại từ bài 1-7
// ══════════════════════════════════════════
var translateData = [
  {vi:'Tôi muốn đi Trung Quốc thăm bạn.', zh:'我想去中国看朋友。', py:'Wǒ xiǎng qù Zhōngguó kàn péngyou.'},
  {vi:'Trà ở cửa hàng này 99 đồng.', zh:'这个商店的茶九十九块。', py:'Zhège shāngdiàn de chá jiǔshíjiǔ kuài.'},
  {vi:'Chữ Hán này viết thế nào?', zh:'这个汉字怎么写？', py:'Zhège Hànzì zěnme xiě?'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (chiều Trung→Việt) — noi dung KHAC voi chieu Viet->Trung o tren
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Cửa hàng kia có rất nhiều cốc.', zh:'那个商店有很多杯子。', py:'Nà ge shāngdiàn yǒu hěn duō bēizi.'},
  {vi:'Cái cốc này là của con gái tôi, cái kia là của tôi.', zh:'这个杯子是我女儿的，那个是我的。', py:'Zhège bēizi shì wǒ nǚ\'ér de, nà ge shì wǒ de.'},
];

// ══════════════════════════════════════════
// LUYỆN NGHE — nghe câu → chọn đáp án (đọc bằng giọng máy), chỉ dùng từ đã học
// ══════════════════════════════════════════
var listenData = [
  {audio:'一个杯子二十块，两个四十块。',
   questions:[
     {q:'Hai cái cốc bao nhiêu tiền?',opts:['20 đồng','24 đồng','40 đồng'],ans:2,exp:'两个四十块 = hai cái bốn mươi đồng.'},
   ]},
  {audio:'我下午去商店买杯子，你去吗？',
   questions:[
     {q:'Khi nào người nói đi cửa hàng?',opts:['Buổi sáng','Buổi chiều','Ngày mai'],ans:1,exp:'下午 = buổi chiều.'},
     {q:'Người nói đi cửa hàng mua gì?',opts:['Cốc','Trà','Sách'],ans:0,exp:'买杯子 = mua cốc.'},
   ]},
  {audio:'我不想吃米饭，我想吃中国菜。',
   questions:[
     {q:'Người nói muốn ăn gì?',opts:['Cơm trắng','Món Trung Quốc','Cả hai'],ans:1,exp:'不想吃米饭 = không muốn ăn cơm; 想吃中国菜 = muốn ăn món Trung Quốc.'},
   ]},
  {audio:'那个人是谁？那是李月的妈妈。',
   questions:[
     {q:'Người đó là ai?',opts:['Lý Nguyệt','Cô giáo','Mẹ của Lý Nguyệt'],ans:2,exp:'李月的妈妈 = mẹ của Lý Nguyệt.'},
   ]},
  {audio:'这个茶一百块，那个茶八十块。',
   questions:[
     {q:'Loại trà “này” giá bao nhiêu?',opts:['100 đồng','10 đồng','108 đồng'],ans:0,exp:'这个茶一百块 = loại trà này 100 đồng.'},
     {q:'Loại nào rẻ hơn?',opts:['Loại này','Loại kia','Bằng giá nhau'],ans:1,exp:'那个茶八十块 — loại kia 80 đồng, rẻ hơn 100 đồng.'},
   ]},
  {audio:'明天我想去李月家做中国菜。',
   questions:[
     {q:'Ngày mai người nói muốn làm gì?',opts:['Đi mua đồ','Đến trường','Đến nhà Lý Nguyệt nấu món Trung Quốc'],ans:2,exp:'想去李月家做中国菜 = muốn đến nhà Lý Nguyệt nấu món Trung Quốc.'},
   ]},
];

// Sach bai tap bai 8 (Doc + Chu Han, khong pinyin)
var wbData = { sections: [
  { title: 'Sách bài tập · Đọc & Chữ Hán', blocks: [
    { type: 'mocktest',
      note: 'Phần Nghe và Ngữ âm của sách cần file nghe nên chưa có ở đây. Bài viết chữ theo thứ tự nét (Chữ Hán – Phần 2) không chấm được trên máy, hãy luyện viết vào vở.',
      listening: [],
      reading: [
        { n: 13, part: 'Phần 1 · Nhìn tranh: từ dưới tranh đúng hay sai?', img: '/images/hsk1-bai-8-wb/q13.jpg', prompt: '茶', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'B', vn: '茶: trà. Tranh là tách cà phê sữa vẽ hình trái tim → Sai.' },
        { n: 14, img: '/images/hsk1-bai-8-wb/q14.jpg', prompt: '吃饭', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'A', vn: '吃饭: ăn cơm. Tranh mọi người đang dùng đũa gắp thức ăn → Đúng.' },
        { n: 15, img: '/images/hsk1-bai-8-wb/q15.jpg', prompt: '米饭', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'B', vn: '米饭: cơm (gạo nấu chín). Tranh là đĩa rau thịt xào, không phải cơm → Sai.' },
        { n: 16, img: '/images/hsk1-bai-8-wb/q16.jpg', prompt: '四个学生', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'A', vn: '四个学生: bốn học sinh. Tranh có bốn bạn đang cùng học bài → Đúng.' },
        { n: 17, img: '/images/hsk1-bai-8-wb/q17.jpg', prompt: '喝茶', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'B', vn: '喝茶: uống trà. Tranh bốn người đang nâng cốc bia → Sai.' },
        { n: 18, part: 'Phần 2 · Đọc câu hỏi, chọn câu trả lời đúng', bank: [
          { key: 'A', text: '我喝茶，谢谢。' },
          { key: 'B', text: '这个菜18块。' },
          { key: 'C', text: '25块。' },
          { key: 'D', text: '我想去商店买个杯子。' },
          { key: 'E', text: '不去，明天我去朋友家。' },
          { key: 'F', text: '好的，谢谢！' }
        ], letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '请问，这个杯子多少钱？', answer: 'C', vn: 'Xin hỏi, cái cốc này bao nhiêu tiền? — C: 25 đồng. (B cũng là giá tiền nhưng nói về 菜 – món ăn)' },
        { n: 19, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你想喝什么？', answer: 'A', vn: 'Bạn muốn uống gì? — A: Tôi uống trà, cảm ơn.' },
        { n: 20, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你好，这个菜多少钱？', answer: 'B', vn: 'Chào bạn, món này bao nhiêu tiền? — B: Món này 18 đồng.' },
        { n: 21, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '下午你想去哪儿？', answer: 'D', vn: 'Buổi chiều bạn muốn đi đâu? — D: Tôi muốn đến cửa hàng mua một cái cốc.' },
        { n: 22, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '明天你去学校吗？', answer: 'E', vn: 'Ngày mai bạn có đến trường không? — E: Không đi, mai tôi đến nhà bạn. (去…吗 → trả lời 不去)' },
        { n: 23, part: 'Phần 3 · Chọn từ điền vào chỗ trống', bank: [
          { key: 'A', text: '吃' },
          { key: 'B', text: '喝' },
          { key: 'C', text: '买' },
          { key: 'D', text: '名字' },
          { key: 'E', text: '做' }
        ], letters: ['A', 'B', 'C', 'D', 'E'], prompt: '我想（　）米饭。', answer: 'A', vn: 'Tôi muốn ăn cơm. — 吃米饭: ăn cơm (想 + động từ: muốn làm gì).' },
        { n: 24, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '您好，您（　）茶吗？', answer: 'B', vn: 'Chào ông/bà, ông/bà uống trà không ạ? — 喝茶: uống trà.' },
        { n: 25, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '我妈妈会（　）中国菜。', answer: 'E', vn: 'Mẹ tôi biết nấu món Trung Quốc. — 做中国菜: nấu món Trung Quốc (会 + động từ, bài 6).' },
        { n: 26, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '你想去商店（　）什么？', answer: 'C', vn: 'Bạn muốn đến cửa hàng mua gì? — 去商店买东西: đến cửa hàng mua đồ.' },
        { n: 27, bank: [
          { key: 'F', text: '几' },
          { key: 'G', text: '多少' }
        ], letters: ['F', 'G'], prompt: '你家有（　）口人？', answer: 'F', vn: 'Nhà bạn có mấy người? — 几口人: mấy người (số nhỏ, 几 + lượng từ 口).' },
        { n: 28, letters: ['F', 'G'], prompt: '你们学校有（　）学生？', answer: 'G', vn: 'Trường các bạn có bao nhiêu học sinh? — Số lượng lớn, không có lượng từ → dùng 多少.' },
        { n: 29, letters: ['F', 'G'], prompt: '你好，这个杯子（　）钱？', answer: 'G', vn: 'Chào bạn, cái cốc này bao nhiêu tiền? — Hỏi giá: 多少钱.' },
        { n: 30, letters: ['F', 'G'], prompt: 'A：你有（　）个中国朋友？\nB：两个。', answer: 'F', vn: 'A: Bạn có mấy người bạn Trung Quốc? B: Hai người. — Số nhỏ (dưới 10) và có lượng từ 个 → dùng 几.' }
      ],
      writing: [
        { n: '1a', part: 'Chữ Hán · Phần 1 · Tìm chữ có bộ cho sẵn (A 吃 · B 唱 · C 钱 · D 针 · E 叫 · F 喝 · G 钉 · H 钓)', prompt: 'Chữ nào dưới đây có bộ 钅 (bộ kim – kim loại)?', options: [{ key: 'A', text: '吃' }, { key: 'B', text: '钱' }, { key: 'C', text: '唱' }, { key: 'D', text: '叫' }], answer: 'B', vn: '钱 (tiền) có bộ 钅 — liên quan đến kim loại (tiền xu). 吃, 唱, 叫 có bộ 口.' },
        { n: '1b', prompt: 'Chữ nào dưới đây có bộ 钅 (bộ kim – kim loại)?', options: [{ key: 'A', text: '针' }, { key: 'B', text: '喝' }, { key: 'C', text: '吃' }, { key: 'D', text: '唱' }], answer: 'A', vn: '针 (cây kim) có bộ 钅. 喝, 吃, 唱 có bộ 口.' },
        { n: '1c', prompt: 'Chữ nào dưới đây có bộ 钅 (bộ kim – kim loại)?', options: [{ key: 'A', text: '叫' }, { key: 'B', text: '喝' }, { key: 'C', text: '吃' }, { key: 'D', text: '钉' }], answer: 'D', vn: '钉 (cái đinh) có bộ 钅. 叫, 喝, 吃 có bộ 口.' },
        { n: '1d', prompt: 'Chữ nào dưới đây có bộ 钅 (bộ kim – kim loại)?', options: [{ key: 'A', text: '唱' }, { key: 'B', text: '叫' }, { key: 'C', text: '钓' }, { key: 'D', text: '喝' }], answer: 'C', vn: '钓 (câu cá – lưỡi câu bằng kim loại) có bộ 钅. 唱, 叫, 喝 có bộ 口.' },
        { n: '2a', prompt: 'Chữ nào dưới đây có bộ 口 (bộ khẩu – cái miệng)?', options: [{ key: 'A', text: '钱' }, { key: 'B', text: '针' }, { key: 'C', text: '吃' }, { key: 'D', text: '钓' }], answer: 'C', vn: '吃 (ăn) có bộ 口 — hoạt động của miệng. 钱, 针, 钓 có bộ 钅.' },
        { n: '2b', prompt: 'Chữ nào dưới đây có bộ 口 (bộ khẩu – cái miệng)?', options: [{ key: 'A', text: '唱' }, { key: 'B', text: '钉' }, { key: 'C', text: '钱' }, { key: 'D', text: '针' }], answer: 'A', vn: '唱 (hát) có bộ 口. 钉, 钱, 针 có bộ 钅.' },
        { n: '2c', prompt: 'Chữ nào dưới đây có bộ 口 (bộ khẩu – cái miệng)?', options: [{ key: 'A', text: '钓' }, { key: 'B', text: '叫' }, { key: 'C', text: '钉' }, { key: 'D', text: '钱' }], answer: 'B', vn: '叫 (gọi, tên là) có bộ 口. 钓, 钉, 钱 có bộ 钅.' },
        { n: '2d', prompt: 'Chữ nào dưới đây có bộ 口 (bộ khẩu – cái miệng)?', options: [{ key: 'A', text: '针' }, { key: 'B', text: '钓' }, { key: 'C', text: '钉' }, { key: 'D', text: '喝' }], answer: 'D', vn: '喝 (uống) có bộ 口. 针, 钓, 钉 có bộ 钅.' }
      ]
    }
  ]}
] };

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk1/bai-8.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ hợp với ảnh đó.","goiY":"chọn từ đúng cho mỗi ảnh","nhanTen":"Từ","khen":"🎉 Đúng hết! Trà, cơm, cửa hàng, tiền — em sẵn sàng đi mua sắm rồi!","mon":[{"src":"/images/truc-quan/hsk1/bai-8/cha.webp","w":720,"h":540,"chu":"","ten":"茶","py":"chá","vn":"trà","giai":"Ấm tử sa và chén trà xanh — 茶 chá: trà (喝茶: uống trà)."},{"src":"/images/truc-quan/hsk1/bai-8/mifan.webp","w":720,"h":540,"chu":"","ten":"米饭","py":"mǐfàn","vn":"cơm","giai":"Một bát cơm trắng vừa nấu — 米饭 mǐfàn: cơm."},{"src":"/images/truc-quan/hsk1/bai-8/shangdian.webp","w":600,"h":450,"chu":"","ten":"商店","py":"shāngdiàn","vn":"cửa hàng, tiệm","giai":"Kệ đầy đồ uống trong một cửa hàng — 商店 shāngdiàn: cửa hàng (去商店买东西)."},{"src":"/images/truc-quan/hsk1/bai-8/qian.webp","w":720,"h":540,"chu":"","ten":"钱","py":"qián","vn":"tiền","giai":"Đồng tiền xu cổ của Trung Quốc có lỗ vuông — 钱 qián: tiền (多少钱？: bao nhiêu tiền?)."}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk1/bai-8/cha.webp","w":720,"h":540,"chu":"喝茶"}],"tu":[{"i":1,"zh":"喝","py":"hē","pos":"Động từ","vn":"uống","hv":"hát","cum":[{"zh":"喝什么","py":"hē shénme","vn":"uống gì"},{"zh":"想喝","py":"xiǎng hē","vn":"muốn uống"}],"vd":[{"zh":"你想喝茶吗？","py":"Nǐ xiǎng hē chá ma?","vn":"Bạn có muốn uống trà không?"}]},{"i":2,"zh":"茶","py":"chá","pos":"Danh từ","vn":"trà","hv":"trà","cum":[{"zh":"喝茶","py":"hē chá","vn":"uống trà"},{"zh":"中国茶","py":"Zhōngguó chá","vn":"trà Trung Quốc"}],"vd":[{"zh":"我妈妈不喝茶。","py":"Wǒ māma bù hē chá.","vn":"Mẹ tôi không uống trà."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-8/mifan.webp","w":720,"h":540,"chu":"米饭"}],"tu":[{"i":3,"zh":"吃","py":"chī","pos":"Động từ","vn":"ăn","hv":"ngật","cum":[{"zh":"吃菜","py":"chī cài","vn":"ăn thức ăn"},{"zh":"吃什么","py":"chī shénme","vn":"ăn gì"}],"vd":[{"zh":"你想吃什么？","py":"Nǐ xiǎng chī shénme?","vn":"Bạn muốn ăn gì?"}]},{"i":4,"zh":"米饭","py":"mǐfàn","pos":"Danh từ","vn":"cơm","hv":"mễ phạn","cum":[{"zh":"做米饭","py":"zuò mǐfàn","vn":"nấu cơm"},{"zh":"好吃的米饭","py":"hǎochī de mǐfàn","vn":"cơm ngon"}],"vd":[{"zh":"米饭很好吃。","py":"Mǐfàn hěn hǎochī.","vn":"Cơm rất ngon."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-8/shangdian.webp","w":600,"h":450,"chu":"商店"}],"tu":[{"i":5,"zh":"下午","py":"xiàwǔ","pos":"Danh từ","vn":"buổi chiều","hv":"hạ ngọ","cum":[{"zh":"今天下午","py":"jīntiān xiàwǔ","vn":"chiều nay"},{"zh":"明天下午","py":"míngtiān xiàwǔ","vn":"chiều mai"}],"vd":[{"zh":"下午我去学校看书。","py":"Xiàwǔ wǒ qù xuéxiào kàn shū.","vn":"Buổi chiều tôi đến trường đọc sách."}]},{"i":6,"zh":"商店","py":"shāngdiàn","pos":"Danh từ","vn":"cửa hàng, tiệm","hv":"thương điếm","cum":[{"zh":"去商店","py":"qù shāngdiàn","vn":"đi cửa hàng"},{"zh":"这个商店","py":"zhège shāngdiàn","vn":"cửa hàng này"}],"vd":[{"zh":"你去商店买什么？","py":"Nǐ qù shāngdiàn mǎi shénme?","vn":"Bạn đến cửa hàng mua gì?"}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-8/qian.webp","w":720,"h":540,"chu":"钱"}],"tu":[{"i":7,"zh":"买","py":"mǎi","pos":"Động từ","vn":"mua","hv":"mãi","cum":[{"zh":"买书","py":"mǎi shū","vn":"mua sách"},{"zh":"买茶","py":"mǎi chá","vn":"mua trà"}],"vd":[{"zh":"我想买茶。","py":"Wǒ xiǎng mǎi chá.","vn":"Tôi muốn mua trà."}]},{"i":12,"zh":"钱","py":"qián","pos":"Danh từ","vn":"tiền","hv":"tiền","cum":[{"zh":"有钱","py":"yǒu qián","vn":"có tiền"}],"vd":[{"zh":"那个杯子多少钱？","py":"Nàge bēizi duōshao qián?","vn":"Cái cốc kia bao nhiêu tiền?"}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-8/beizi.webp","w":720,"h":540,"chu":"杯子"}],"tu":[{"i":8,"zh":"个","py":"gè","pos":"Lượng từ","vn":"cái, chiếc (lượng từ dùng chung)","hv":"cá","cum":[{"zh":"几个","py":"jǐ gè","vn":"mấy cái"},{"zh":"一个","py":"yí gè","vn":"một cái"}],"vd":[{"zh":"你想买几个杯子？","py":"Nǐ xiǎng mǎi jǐ ge bēizi?","vn":"Bạn muốn mua mấy cái cốc?"}]},{"i":9,"zh":"杯子","py":"bēizi","pos":"Danh từ","vn":"cốc, ly, tách","hv":"bôi tử","cum":[{"zh":"买杯子","py":"mǎi bēizi","vn":"mua cốc"},{"zh":"这个杯子","py":"zhège bēizi","vn":"cái cốc này"}],"vd":[{"zh":"这是我的杯子。","py":"Zhè shì wǒ de bēizi.","vn":"Đây là cốc của tôi."}]}]},{"anh":[],"tu":[{"i":10,"zh":"这","py":"zhè","pos":"Đại từ","vn":"đây, này","hv":"giá","cum":[{"zh":"这个商店","py":"zhège shāngdiàn","vn":"cửa hàng này"}],"vd":[{"zh":"这是我妈妈。","py":"Zhè shì wǒ māma.","vn":"Đây là mẹ tôi."}]},{"i":14,"zh":"那","py":"nà","pos":"Đại từ","vn":"kia, đó","hv":"na","cum":[{"zh":"那个杯子","py":"nàge bēizi","vn":"cái cốc kia"}],"vd":[{"zh":"那是我的书。","py":"Nà shì wǒ de shū.","vn":"Kia là sách của tôi."}]}]},{"anh":[],"tu":[{"i":11,"zh":"多少","py":"duōshao","pos":"Đại từ","vn":"bao nhiêu (hỏi số lượng thường lớn hơn 10)","hv":"đa thiểu","cum":[{"zh":"多少钱","py":"duōshao qián","vn":"bao nhiêu tiền"},{"zh":"多少人","py":"duōshao rén","vn":"bao nhiêu người"}],"vd":[{"zh":"这个菜多少钱？","py":"Zhège cài duōshao qián?","vn":"Món này bao nhiêu tiền?"}]},{"i":13,"zh":"块","py":"kuài","pos":"Lượng từ","vn":"đồng (đơn vị tiền tệ khẩu ngữ)","hv":"khối","cum":[{"zh":"几块钱","py":"jǐ kuài qián","vn":"mấy đồng"}],"vd":[{"zh":"这个杯子20块钱。","py":"Zhège bēizi èrshí kuài qián.","vn":"Cái cốc này 20 đồng."}]}]},{"anh":[],"tu":[{"i":0,"zh":"想","py":"xiǎng","pos":"Động từ năng nguyện","vn":"muốn, dự định làm gì","hv":"tưởng","cum":[{"zh":"想吃","py":"xiǎng chī","vn":"muốn ăn"},{"zh":"想去中国","py":"xiǎng qù Zhōngguó","vn":"muốn đi Trung Quốc"}],"vd":[{"zh":"我想喝茶。","py":"Wǒ xiǎng hē chá.","vn":"Tôi muốn uống trà."},{"zh":"明天下午我想去商店买书。","py":"Míngtiān xiàwǔ wǒ xiǎng qù shāngdiàn mǎi shū.","vn":"Chiều mai tôi muốn đi cửa hàng mua sách."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"服务员","anh":"/images/nhan-vat/vai-phuc-vu.svg"},{"ten":"学生","anh":"/images/nhan-vat/vai-hoc-sinh.svg"}],[{"ten":"妈妈","anh":"/images/nhan-vat/vai-me.svg"},{"ten":"女儿","anh":"/images/nhan-vat/vai-con-gai.svg"}],[{"ten":"学生","anh":"/images/nhan-vat/vai-hoc-sinh.svg"},{"ten":"售货员","anh":"/images/nhan-vat/vai-ban-hang.svg"}]]},"nguonAnh":[{"anh":"/images/truc-quan/hsk1/bai-8/cha.webp","tacPham":"Cup of green tea and tea pot on table","tacGia":"Thomas Berg from Oslo, Norway","giayPhep":"CC BY-SA 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=3701068"},{"anh":"/images/truc-quan/hsk1/bai-8/mifan.webp","tacPham":"Steamed rice in bowl 01","tacGia":"Anna Frodesiak","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=15599710"},{"anh":"/images/truc-quan/hsk1/bai-8/shangdian.webp","tacPham":"ドリンク (15727473543)","tacGia":"General Eccentric","giayPhep":"CC BY-SA 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=39720399"},{"anh":"/images/truc-quan/hsk1/bai-8/qian.webp","tacPham":"Yuan Coin (9850081944)","tacGia":"Gary Todd from Xinzheng, China","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=108879839"},{"anh":"/images/truc-quan/hsk1/bai-8/beizi.webp","tacPham":"Colorful plastic cups and mugs","tacGia":"Rlevente","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=34247794"}]};
// ==== hết trucQuanData ====
