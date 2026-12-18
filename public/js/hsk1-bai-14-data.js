// ══════════════════════════════════════════
// DATA — HSK1 Bài 14: 她买了不少衣服。
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "东西",
    "py": "dōngxi",
    "pos": "Danh từ",
    "vn": "đồ đạc, đồ dùng, hàng hóa",
    "hv": "đông tây",
    "em": "🛍️",
    "lesson": 1,
    "ex_zh": "我去商店买东西了。",
    "ex_py": "Wǒ qù shāngdiàn mǎi dōngxi le.",
    "ex_vn": "Mình đến cửa hàng để mua đồ.",
    "exList": [
      {
        "zh": "我去商店买东西了。",
        "py": "Wǒ qù shāngdiàn mǎi dōngxi le.",
        "vn": "Mình đến cửa hàng để mua đồ."
      },
      {
        "zh": "你想买什么东西？",
        "py": "Nǐ xiǎng mǎi shénme dōngxi?",
        "vn": "Bạn muốn mua đồ gì?"
      }
    ],
    "hanzi": [
      {
        "c": "东",
        "p": "dōng",
        "type": "独体字 · Chữ đơn",
        "st": 5,
        "ord": "一→丨→𠃌→丶丶",
        "rad": "木 (mộc, biến thể)",
        "mean": "phía đông; đồ vật (trong 东西)",
        "tip": "Mặt trời 日 mọc sau lũy tre 木 → hướng ĐÔNG; ghép với 西 thành \"đông tây\" mở rộng nghĩa ĐỒ VẬT.",
        "cf": "柬 (jiǎn – \"thiệp mời\")",
        "w": "东西 / 买东西"
      },
      {
        "c": "西",
        "p": "xī",
        "type": "独体字 · Tượng hình",
        "st": 6,
        "ord": "一→口(biến thể)",
        "rad": "襾 (biến thể)",
        "mean": "phía tây",
        "tip": "Hình cái tổ chim lúc mặt trời lặn phía Tây → HƯỚNG TÂY.",
        "cf": "酉 (yǒu – \"chi dậu\")",
        "w": "东西"
      }
    ],
    "colloFull": [
      {
        "zh": "买东西",
        "py": "mǎi dōngxi",
        "vn": "mua đồ"
      },
      {
        "zh": "好东西",
        "py": "hǎo dōngxi",
        "vn": "đồ tốt"
      },
      {
        "zh": "这些东西",
        "py": "zhèxiē dōngxi",
        "vn": "những thứ này"
      },
      {
        "zh": "很多东西",
        "py": "hěn duō dōngxi",
        "vn": "rất nhiều đồ"
      }
    ],
    "patterns": [
      {
        "s": "买 + 东西",
        "m": "Mua đồ, đi chợ — cụm cố định"
      },
      {
        "s": "东 + 西",
        "m": "Đông và tây ghép lại thành nghĩa đồ đạc"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chiều nay tôi đi cửa hàng mua đồ.",
        "answer": "今天下午我去商店买东西。",
        "answerPy": "Jīntiān xiàwǔ wǒ qù shāngdiàn mǎi dōngxi.",
        "note": "买东西 — mua đồ, cụm cố định.",
        "pair": "去 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Những thứ này đều là của cô ấy.",
        "answer": "这些东西都是她的。",
        "answerPy": "Zhèxiē dōngxi dōu shì tā de.",
        "note": "都 đứng sau cái nó bao quát.",
        "pair": "都是……"
      }
    ]
  },
  {
    "n": 2,
    "zh": "一点儿",
    "py": "yìdiǎnr",
    "pos": "Số lượng từ",
    "vn": "một ít, một chút",
    "hv": "nhất điểm nhi",
    "em": "🤏",
    "lesson": 1,
    "ex_zh": "我买了一点儿苹果。",
    "ex_py": "Wǒ mǎile yìdiǎnr píngguǒ.",
    "ex_vn": "Mình mua một ít táo.",
    "exList": [
      {
        "zh": "我买了一点儿苹果。",
        "py": "Wǒ mǎile yìdiǎnr píngguǒ.",
        "vn": "Mình mua một ít táo."
      },
      {
        "zh": "我会说一点儿汉语。",
        "py": "Wǒ huì shuō yìdiǎnr Hànyǔ.",
        "vn": "Tôi biết nói một chút tiếng Trung."
      }
    ],
    "hanzi": [],
    "colloFull": [
      {
        "zh": "一点儿水",
        "py": "yìdiǎnr shuǐ",
        "vn": "một chút nước"
      },
      {
        "zh": "吃一点儿",
        "py": "chī yìdiǎnr",
        "vn": "ăn một chút"
      },
      {
        "zh": "买一点儿",
        "py": "mǎi yìdiǎnr",
        "vn": "mua một ít"
      },
      {
        "zh": "冷一点儿",
        "py": "lěng yìdiǎnr",
        "vn": "lạnh hơn chút"
      }
    ],
    "patterns": [
      {
        "s": "一点儿 + danh từ",
        "m": "Một chút cái gì: 一点儿水"
      },
      {
        "s": "tính từ + 一点儿",
        "m": "Hơn một chút: 冷一点儿"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn uống một chút nước nóng.",
        "answer": "我想喝一点儿热水。",
        "answerPy": "Wǒ xiǎng hē yìdiǎnr rèshuǐ.",
        "note": "一点儿 + danh từ — một chút cái gì.",
        "pair": "一点儿 + N"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm nay lạnh hơn một chút.",
        "answer": "今天冷一点儿。",
        "answerPy": "Jīntiān lěng yìdiǎnr.",
        "note": "tính từ + 一点儿 — hơn một chút.",
        "pair": "Adj + 一点儿"
      }
    ]
  },
  {
    "n": 3,
    "zh": "苹果",
    "py": "píngguǒ",
    "pos": "Danh từ",
    "vn": "quả táo",
    "hv": "bình quả",
    "em": "🍎",
    "lesson": 1,
    "ex_zh": "我买了一点儿苹果。",
    "ex_py": "Wǒ mǎile yìdiǎnr píngguǒ.",
    "ex_vn": "Mình mua một ít táo.",
    "exList": [
      {
        "zh": "我买了一点儿苹果。",
        "py": "Wǒ mǎile yìdiǎnr píngguǒ.",
        "vn": "Mình mua một ít táo."
      },
      {
        "zh": "这些苹果多少钱？",
        "py": "Zhèxiē píngguǒ duōshao qián?",
        "vn": "Mấy quả táo này bao nhiêu tiền?"
      }
    ],
    "hanzi": [
      {
        "c": "苹",
        "p": "píng",
        "type": "上下结构 · Trên-dưới",
        "st": 8,
        "ord": "艹(thảo) trên → 平(bình) dưới",
        "rad": "艹 (thảo – cỏ cây)",
        "mean": "táo (trong 苹果)",
        "tip": "艹(cây) + 平(mượn âm) → chỉ dùng riêng trong từ TÁO. (果 đã học ở Bài 12)",
        "cf": "平 (píng – \"bằng phẳng\")",
        "w": "苹果"
      }
    ],
    "colloFull": [
      {
        "zh": "买苹果",
        "py": "mǎi píngguǒ",
        "vn": "mua táo"
      },
      {
        "zh": "吃苹果",
        "py": "chī píngguǒ",
        "vn": "ăn táo"
      },
      {
        "zh": "一个苹果",
        "py": "yí gè píngguǒ",
        "vn": "một quả táo"
      },
      {
        "zh": "这些苹果",
        "py": "zhèxiē píngguǒ",
        "vn": "những quả táo này"
      }
    ],
    "patterns": [
      {
        "s": "một + 个 + 苹果",
        "m": "Lượng từ của 苹果 là 个"
      },
      {
        "s": "苹果 là một loại 水果 (bài 12)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn mua ba quả táo.",
        "answer": "我想买三个苹果。",
        "answerPy": "Wǒ xiǎng mǎi sān ge píngguǒ.",
        "note": "Lượng từ của 苹果 là 个.",
        "pair": "想 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Những quả táo này rất ngon.",
        "answer": "这些苹果很好吃。",
        "answerPy": "Zhèxiē píngguǒ hěn hǎochī.",
        "note": "这些 + danh từ, không thêm lượng từ nữa.",
        "pair": "很 + Adj"
      }
    ]
  },
  {
    "n": 4,
    "zh": "看见",
    "py": "kànjiàn",
    "pos": "Động từ",
    "vn": "nhìn thấy, trông thấy",
    "hv": "khán kiến",
    "em": "👁️",
    "lesson": 1,
    "ex_zh": "你看见张先生了吗？",
    "ex_py": "Nǐ kànjiàn Zhāng xiānsheng le ma?",
    "ex_vn": "Anh có thấy ông Trương không?",
    "exList": [
      {
        "zh": "你看见张先生了吗？",
        "py": "Nǐ kànjiàn Zhāng xiānsheng le ma?",
        "vn": "Anh có thấy ông Trương không?"
      },
      {
        "zh": "我没看见你的书。",
        "py": "Wǒ méi kànjiàn nǐ de shū.",
        "vn": "Tôi không thấy sách của bạn."
      }
    ],
    "hanzi": [],
    "colloFull": [
      {
        "zh": "看见他",
        "py": "kànjiàn tā",
        "vn": "nhìn thấy anh ấy"
      },
      {
        "zh": "没看见",
        "py": "méi kànjiàn",
        "vn": "không nhìn thấy"
      },
      {
        "zh": "看见车",
        "py": "kànjiàn chē",
        "vn": "nhìn thấy xe"
      },
      {
        "zh": "看见先生",
        "py": "kànjiàn xiānsheng",
        "vn": "nhìn thấy ông ấy"
      }
    ],
    "patterns": [
      {
        "s": "看见 + đối tượng",
        "m": "Nhìn và THẤY được — 见 là kết quả của 看"
      },
      {
        "s": "看 (nhìn) là hành động; 看见 (thấy) là kết quả"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sáng nay tôi nhìn thấy ông Vương.",
        "answer": "今天上午我看见王先生了。",
        "answerPy": "Jīntiān shàngwǔ wǒ kànjiàn Wáng xiānsheng le.",
        "note": "看见 là kết quả của 看.",
        "pair": "看见……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi không nhìn thấy con mèo của bạn.",
        "answer": "我没看见你的猫。",
        "answerPy": "Wǒ méi kànjiàn nǐ de māo.",
        "note": "Việc đã qua mà không xảy ra thì dùng 没.",
        "pair": "没 + V"
      }
    ]
  },
  {
    "n": 5,
    "zh": "先生",
    "py": "xiānsheng",
    "pos": "Danh từ",
    "vn": "ông, ngài",
    "hv": "tiên sinh",
    "em": "🤵",
    "lesson": 2,
    "ex_zh": "你看见张先生了吗？",
    "ex_py": "Nǐ kànjiàn Zhāng xiānsheng le ma?",
    "ex_vn": "Anh có thấy ông Trương không?",
    "exList": [
      {
        "zh": "你看见张先生了吗？",
        "py": "Nǐ kànjiàn Zhāng xiānsheng le ma?",
        "vn": "Anh có thấy ông Trương không?"
      },
      {
        "zh": "张先生是医生。",
        "py": "Zhāng xiānsheng shì yīshēng.",
        "vn": "Ông Trương là bác sĩ."
      }
    ],
    "hanzi": [
      {
        "c": "先",
        "p": "xiān",
        "type": "上下结构 · Trên-dưới",
        "st": 6,
        "ord": "丿(biến thể) trên → 儿(nhân) dưới",
        "rad": "儿 (nhân – người, biến thể)",
        "mean": "trước, đầu tiên; ông (kính ngữ)",
        "tip": "Hình người bước ra TRƯỚC tiên → ĐẦU TIÊN; 先生 vốn nghĩa \"người sinh ra trước\", dùng gọi ÔNG một cách kính trọng.",
        "cf": "洗 (xǐ – \"rửa\")",
        "w": "先生 / 首先"
      }
    ],
    "colloFull": [
      {
        "zh": "王先生",
        "py": "wáng xiānsheng",
        "vn": "ông Vương"
      },
      {
        "zh": "先生好",
        "py": "xiānsheng hǎo",
        "vn": "chào ông"
      },
      {
        "zh": "先生的车",
        "py": "xiānsheng de chē",
        "vn": "xe của ông ấy"
      },
      {
        "zh": "这个先生",
        "py": "zhège xiānsheng",
        "vn": "ông này"
      }
    ],
    "patterns": [
      {
        "s": "họ + 先生",
        "m": "Cách gọi: 王先生 — ông Vương"
      },
      {
        "s": "先生 (ông) ↔ 小姐 (cô, bài 12)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chào ông Vương ạ!",
        "answer": "王先生好！",
        "answerPy": "Wáng xiānsheng hǎo!",
        "note": "Họ + 先生 — cách gọi nam giới.",
        "pair": "……好！"
      },
      {
        "promptLang": "vi",
        "prompt": "Ông ấy biết lái xe.",
        "answer": "这个先生会开车。",
        "answerPy": "Zhège xiānsheng huì kāichē.",
        "note": "会开车 — biết lái xe.",
        "pair": "会 + V"
      }
    ]
  },
  {
    "n": 6,
    "zh": "开",
    "py": "kāi",
    "pos": "Động từ",
    "vn": "lái (xe), mở, vận hành",
    "hv": "khai",
    "em": "🚦",
    "lesson": 2,
    "ex_zh": "他去学开车了。",
    "ex_py": "Tā qù xué kāi chē le.",
    "ex_vn": "Ông ấy đi học lái xe rồi.",
    "exList": [
      {
        "zh": "他去学开车了。",
        "py": "Tā qù xué kāi chē le.",
        "vn": "Ông ấy đi học lái xe rồi."
      },
      {
        "zh": "你会开车吗？",
        "py": "Nǐ huì kāi chē ma?",
        "vn": "Bạn có biết lái xe không?"
      }
    ],
    "hanzi": [
      {
        "c": "开",
        "p": "kāi",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "一→廾(biến thể)",
        "rad": "廾 (củng – hai tay, biến thể)",
        "mean": "mở, lái, vận hành",
        "tip": "Hình hai tay 廾 kéo then cửa → MỞ; mở rộng nghĩa \"vận hành, lái (xe)\".",
        "cf": "关 (guān – \"đóng, liên quan\", đã học Bài 1\")",
        "w": "开车"
      }
    ],
    "colloFull": [
      {
        "zh": "开车",
        "py": "kāichē",
        "vn": "lái xe"
      },
      {
        "zh": "开电脑",
        "py": "kāi diànnǎo",
        "vn": "mở máy tính"
      },
      {
        "zh": "开电视",
        "py": "kāi diànshì",
        "vn": "bật tivi"
      },
      {
        "zh": "会开车",
        "py": "huì kāichē",
        "vn": "biết lái xe"
      }
    ],
    "patterns": [
      {
        "s": "开 + 车",
        "m": "Lái xe — cụm cố định"
      },
      {
        "s": "开 vừa là lái, vừa là mở, bật: 开电视"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bố tôi biết lái xe.",
        "answer": "我爸爸会开车。",
        "answerPy": "Wǒ bàba huì kāichē.",
        "note": "开车 — lái xe, cụm cố định.",
        "pair": "会 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn bật tivi lên đi.",
        "answer": "你开电视吧。",
        "answerPy": "Nǐ kāi diànshì ba.",
        "note": "开 cũng nghĩa là mở, bật.",
        "pair": "……吧"
      }
    ]
  },
  {
    "n": 7,
    "zh": "车",
    "py": "chē",
    "pos": "Danh từ",
    "vn": "xe, phương tiện giao thông đường bộ",
    "hv": "xa",
    "em": "🚗",
    "lesson": 2,
    "ex_zh": "他去学开车了。",
    "ex_py": "Tā qù xué kāi chē le.",
    "ex_vn": "Ông ấy đi học lái xe rồi.",
    "exList": [
      {
        "zh": "他去学开车了。",
        "py": "Tā qù xué kāi chē le.",
        "vn": "Ông ấy đi học lái xe rồi."
      },
      {
        "zh": "这是我的车。",
        "py": "Zhè shì wǒ de chē.",
        "vn": "Đây là xe của tôi."
      }
    ],
    "hanzi": [
      {
        "c": "车",
        "p": "chē",
        "type": "独体字 · Tượng hình",
        "st": 4,
        "ord": "一→𠃌→丨",
        "rad": "车 (xa – tự thành bộ)",
        "mean": "xe",
        "tip": "Hình bánh xe nhìn từ trên xuống → XE.",
        "cf": "东 (dōng – \"phía đông\", hình dạng gần giống\")",
        "w": "开车 / 汽车"
      }
    ],
    "colloFull": [
      {
        "zh": "开车",
        "py": "kāichē",
        "vn": "lái xe"
      },
      {
        "zh": "坐车",
        "py": "zuò chē",
        "vn": "đi xe"
      },
      {
        "zh": "我的车",
        "py": "wǒ de chē",
        "vn": "xe của tôi"
      },
      {
        "zh": "车上",
        "py": "chē shàng",
        "vn": "trên xe"
      }
    ],
    "patterns": [
      {
        "s": "坐 / 开 + 车",
        "m": "Ngồi xe, lái xe"
      },
      {
        "s": "车 là chữ tượng hình — nét ngang là trục và bánh xe"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Xe của thầy ở phía trước trường.",
        "answer": "老师的车在学校前面。",
        "answerPy": "Lǎoshī de chē zài xuéxiào qiánmiàn.",
        "note": "在 + nơi chốn + 前面.",
        "pair": "在……前面"
      },
      {
        "promptLang": "vi",
        "prompt": "Chúng ta cùng đi xe đến bệnh viện nhé.",
        "answer": "我们坐车去医院吧。",
        "answerPy": "Wǒmen zuò chē qù yīyuàn ba.",
        "note": "坐车 — đi xe.",
        "pair": "……吧"
      }
    ]
  },
  {
    "n": 8,
    "zh": "回来",
    "py": "huílái",
    "pos": "Động từ",
    "vn": "quay về, trở lại",
    "hv": "hồi lai",
    "em": "↩️",
    "lesson": 2,
    "ex_zh": "40分钟后回来。",
    "ex_py": "Sìshí fēnzhōng hòu huílai.",
    "ex_vn": "40 phút nữa quay lại.",
    "exList": [
      {
        "zh": "40分钟后回来。",
        "py": "Sìshí fēnzhōng hòu huílai.",
        "vn": "40 phút nữa quay lại."
      },
      {
        "zh": "妈妈什么时候回来？",
        "py": "Māma shénme shíhou huílai?",
        "vn": "Khi nào mẹ về?"
      }
    ],
    "hanzi": [],
    "colloFull": [
      {
        "zh": "回来了",
        "py": "huílai le",
        "vn": "về rồi"
      },
      {
        "zh": "几点回来",
        "py": "jǐ diǎn huílai",
        "vn": "mấy giờ về"
      },
      {
        "zh": "不回来",
        "py": "bù huílai",
        "vn": "không về"
      },
      {
        "zh": "明天回来",
        "py": "míngtiān huílai",
        "vn": "mai về"
      }
    ],
    "patterns": [
      {
        "s": "几点 + 回来",
        "m": "Mấy giờ quay về"
      },
      {
        "s": "回来 (về chỗ người nói) ≠ 回去 (về chỗ khác)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mấy giờ bạn về?",
        "answer": "你几点回来？",
        "answerPy": "Nǐ jǐ diǎn huílai?",
        "note": "回来 là về chỗ người nói đang đứng.",
        "pair": "几点……？"
      },
      {
        "promptLang": "vi",
        "prompt": "Mẹ tôi về rồi.",
        "answer": "我妈妈回来了。",
        "answerPy": "Wǒ māma huílai le.",
        "note": "了 cho thấy việc vừa xảy ra.",
        "pair": "……了"
      }
    ]
  },
  {
    "n": 9,
    "zh": "分钟",
    "py": "fēnzhōng",
    "pos": "Danh từ",
    "vn": "phút (thời lượng)",
    "hv": "phân chung",
    "em": "⏱️",
    "lesson": 2,
    "ex_zh": "40分钟后回来。",
    "ex_py": "Sìshí fēnzhōng hòu huílai.",
    "ex_vn": "40 phút nữa quay lại.",
    "exList": [
      {
        "zh": "40分钟后回来。",
        "py": "Sìshí fēnzhōng hòu huílai.",
        "vn": "40 phút nữa quay lại."
      },
      {
        "zh": "他十分钟后来。",
        "py": "Tā shí fēnzhōng hòu lái.",
        "vn": "Mười phút nữa anh ấy đến."
      }
    ],
    "hanzi": [
      {
        "c": "钟",
        "p": "zhōng",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "钅(kim) trái → 中(trung) phải",
        "rad": "钅 (kim – kim loại)",
        "mean": "đồng hồ, phút (thời lượng)",
        "tip": "钅(kim loại, làm chuông đồng hồ) + 中(đúng giờ) → ĐỒNG HỒ, đếm THỜI LƯỢNG. (分 đã học ở Bài 11)",
        "cf": "种 (zhǒng – \"loại, giống\")",
        "w": "分钟 / 钟表"
      }
    ],
    "colloFull": [
      {
        "zh": "十分钟",
        "py": "shífēn zhōng",
        "vn": "mười phút"
      },
      {
        "zh": "几分钟",
        "py": "jǐ fēnzhōng",
        "vn": "mấy phút"
      },
      {
        "zh": "五分钟",
        "py": "wǔ fēnzhōng",
        "vn": "năm phút"
      },
      {
        "zh": "十分钟后",
        "py": "shífēn zhōng hòu",
        "vn": "mười phút sau"
      }
    ],
    "patterns": [
      {
        "s": "số + 分钟",
        "m": "Thời lượng bao nhiêu phút: 十分钟"
      },
      {
        "s": "分钟 (thời lượng) ≠ 分 (điểm phút trên đồng hồ, bài 11)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mười phút sau tôi gọi điện cho bạn.",
        "answer": "十分钟后我给你打电话。",
        "answerPy": "Shí fēnzhōng hòu wǒ gěi nǐ dǎ diànhuà.",
        "note": "分钟 là thời lượng, khác 分 trên đồng hồ.",
        "pair": "……后"
      },
      {
        "promptLang": "vi",
        "prompt": "Mấy phút nữa bạn về?",
        "answer": "你几分钟回来？",
        "answerPy": "Nǐ jǐ fēnzhōng huílai?",
        "note": "几分钟 — mấy phút.",
        "pair": "几……？"
      }
    ]
  },
  {
    "n": 10,
    "zh": "后",
    "py": "hòu",
    "pos": "Danh từ",
    "vn": "sau, sau khi",
    "hv": "hậu",
    "em": "⏭️",
    "lesson": 2,
    "ex_zh": "40分钟后回来。",
    "ex_py": "Sìshí fēnzhōng hòu huílai.",
    "ex_vn": "40 phút nữa quay lại.",
    "exList": [
      {
        "zh": "40分钟后回来。",
        "py": "Sìshí fēnzhōng hòu huílai.",
        "vn": "40 phút nữa quay lại."
      },
      {
        "zh": "吃饭后我们去看电影。",
        "py": "Chī fàn hòu wǒmen qù kàn diànyǐng.",
        "vn": "Ăn cơm xong chúng ta đi xem phim."
      }
    ],
    "hanzi": [],
    "colloFull": [
      {
        "zh": "十分钟后",
        "py": "shífēn zhōng hòu",
        "vn": "mười phút sau"
      },
      {
        "zh": "吃饭后",
        "py": "chī fàn hòu",
        "vn": "sau khi ăn"
      },
      {
        "zh": "睡觉后",
        "py": "shuì jiào hòu",
        "vn": "sau khi ngủ"
      },
      {
        "zh": "六点后",
        "py": "liù diǎn hòu",
        "vn": "sau sáu giờ"
      }
    ],
    "patterns": [
      {
        "s": "thời gian / động từ + 后",
        "m": "Sau khi …: 吃饭后"
      },
      {
        "s": "前 (trước) ↔ 后 (sau) — cả hai đều đứng SAU"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sau khi ăn cơm tôi thích đọc sách.",
        "answer": "吃饭后我喜欢看书。",
        "answerPy": "Chī fàn hòu wǒ xǐhuan kàn shū.",
        "note": "động từ + 后 — sau khi làm gì.",
        "pair": "……后"
      },
      {
        "promptLang": "vi",
        "prompt": "Sau sáu giờ tôi không làm việc.",
        "answer": "六点后我不工作。",
        "answerPy": "Liù diǎn hòu wǒ bù gōngzuò.",
        "note": "giờ + 后 — sau mấy giờ.",
        "pair": "……后"
      }
    ]
  },
  {
    "n": 11,
    "zh": "衣服",
    "py": "yīfu",
    "pos": "Danh từ",
    "vn": "quần áo",
    "hv": "y phục",
    "em": "👗",
    "lesson": 3,
    "ex_zh": "王方的衣服太漂亮了！",
    "ex_py": "Wáng Fāng de yīfu tài piàoliang le!",
    "ex_vn": "Quần áo của Vương Phương đẹp quá!",
    "exList": [
      {
        "zh": "王方的衣服太漂亮了！",
        "py": "Wáng Fāng de yīfu tài piàoliang le!",
        "vn": "Quần áo của Vương Phương đẹp quá!"
      },
      {
        "zh": "我去商店买衣服了。",
        "py": "Wǒ qù shāngdiàn mǎi yīfu le.",
        "vn": "Tôi đi cửa hàng mua quần áo rồi."
      }
    ],
    "hanzi": [
      {
        "c": "衣",
        "p": "yī",
        "type": "独体字 · Tượng hình",
        "st": 6,
        "ord": "亠→𧘇(biến thể)",
        "rad": "衣 (y – tự thành bộ)",
        "mean": "áo, quần áo",
        "tip": "Hình chiếc áo có cổ và hai vạt xòe ra → ÁO, QUẦN ÁO.",
        "cf": "农 (nóng – \"nông nghiệp\")",
        "w": "衣服"
      },
      {
        "c": "服",
        "p": "fú",
        "type": "左右结构 · Trái-phải",
        "st": 8,
        "ord": "月(nhục) trái → 𠬝(biến thể) phải",
        "rad": "月 (nhục – thịt, biến thể)",
        "mean": "quần áo; phục vụ",
        "tip": "月(thân thể) + phần biểu thị \"khoác vào\" → thứ khoác lên thân thể = QUẦN ÁO.",
        "cf": "报 (bào – \"báo cáo\")",
        "w": "衣服"
      }
    ],
    "colloFull": [
      {
        "zh": "买衣服",
        "py": "mǎi yīfu",
        "vn": "mua quần áo"
      },
      {
        "zh": "漂亮的衣服",
        "py": "piàoliang de yīfu",
        "vn": "quần áo đẹp"
      },
      {
        "zh": "这些衣服",
        "py": "zhèxiē yīfu",
        "vn": "những bộ quần áo này"
      },
      {
        "zh": "一些衣服",
        "py": "yìxiē yīfu",
        "vn": "một ít quần áo"
      }
    ],
    "patterns": [
      {
        "s": "买 + 衣服",
        "m": "Mua quần áo"
      },
      {
        "s": "衣 + 服",
        "m": "Hai chữ đều nghĩa là áo quần, ghép lại cho đủ từ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bộ quần áo này rất đẹp.",
        "answer": "这些衣服很漂亮。",
        "answerPy": "Zhèxiē yīfu hěn piàoliang.",
        "note": "漂亮 nói về quần áo và người.",
        "pair": "很 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Chiều mai tôi đi mua quần áo.",
        "answer": "明天下午我去买衣服。",
        "answerPy": "Míngtiān xiàwǔ wǒ qù mǎi yīfu.",
        "note": "买衣服 — mua quần áo.",
        "pair": "去 + V"
      }
    ]
  },
  {
    "n": 12,
    "zh": "漂亮",
    "py": "piàoliang",
    "pos": "Tính từ",
    "vn": "đẹp, xinh đẹp",
    "hv": "phiêu lượng",
    "em": "✨",
    "lesson": 3,
    "ex_zh": "王方的衣服太漂亮了！",
    "ex_py": "Wáng Fāng de yīfu tài piàoliang le!",
    "ex_vn": "Quần áo của Vương Phương đẹp quá!",
    "exList": [
      {
        "zh": "王方的衣服太漂亮了！",
        "py": "Wáng Fāng de yīfu tài piàoliang le!",
        "vn": "Quần áo của Vương Phương đẹp quá!"
      },
      {
        "zh": "你的杯子很漂亮。",
        "py": "Nǐ de bēizi hěn piàoliang.",
        "vn": "Cái cốc của bạn rất đẹp."
      }
    ],
    "hanzi": [
      {
        "c": "漂",
        "p": "piào",
        "type": "左右结构 · Trái-phải",
        "st": 14,
        "ord": "氵(thuỷ) trái → 票(phiếu) phải",
        "rad": "氵 (thuỷ – nước)",
        "mean": "đẹp (trong 漂亮)",
        "tip": "氵(nước) + 票(nhẹ, bay) → trôi nổi nhẹ nhàng trên nước, mở rộng nghĩa ĐẸP, thanh thoát.",
        "cf": "票 (piào – \"vé\")",
        "w": "漂亮"
      },
      {
        "c": "亮",
        "p": "liàng",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "亠(đầu) trên → 冗(biến thể) dưới",
        "rad": "亠 (đầu, biến thể)",
        "mean": "sáng, sáng sủa",
        "tip": "Hình ánh sáng toả ra từ trên cao → SÁNG SỦA, đẹp rạng ngời.",
        "cf": "京 (jīng – \"kinh đô\", đã học Bài 11\")",
        "w": "漂亮"
      }
    ],
    "colloFull": [
      {
        "zh": "很漂亮",
        "py": "hěn piàoliang",
        "vn": "rất đẹp"
      },
      {
        "zh": "太漂亮了",
        "py": "tài piàoliang le",
        "vn": "đẹp quá"
      },
      {
        "zh": "漂亮的衣服",
        "py": "piàoliang de yīfu",
        "vn": "quần áo đẹp"
      },
      {
        "zh": "不漂亮",
        "py": "bú piàoliang",
        "vn": "không đẹp"
      }
    ],
    "patterns": [
      {
        "s": "很 / 太 + 漂亮 + 了",
        "m": "Rất đẹp, đẹp quá"
      },
      {
        "s": "漂亮 nói về người và đồ vật; 好看 nói về cả phim và sách"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Con gái cô ấy xinh quá!",
        "answer": "她的女儿太漂亮了！",
        "answerPy": "Tā de nǚ'ér tài piàoliang le!",
        "note": "太……了 phải đủ hai vế.",
        "pair": "太……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Bộ quần áo này không đẹp lắm.",
        "answer": "这些衣服不漂亮。",
        "answerPy": "Zhèxiē yīfu bú piàoliang.",
        "note": "Phủ định tính từ thì bỏ 很.",
        "pair": "不 + Adj"
      }
    ]
  },
  {
    "n": 13,
    "zh": "啊",
    "py": "a",
    "pos": "Trợ từ",
    "vn": "trợ từ ngữ khí cuối câu để khẳng định",
    "hv": "a",
    "em": "💬",
    "lesson": 3,
    "ex_zh": "是啊，她买了不少衣服。",
    "ex_py": "Shì a, tā mǎile bùshǎo yīfu.",
    "ex_vn": "Đúng vậy. Cô ấy mua nhiều quần áo lắm.",
    "exList": [
      {
        "zh": "是啊，她买了不少衣服。",
        "py": "Shì a, tā mǎile bùshǎo yīfu.",
        "vn": "Đúng vậy. Cô ấy mua nhiều quần áo lắm."
      },
      {
        "zh": "是啊，今天太热了。",
        "py": "Shì a, jīntiān tài rè le.",
        "vn": "Đúng vậy, hôm nay nóng quá."
      }
    ],
    "hanzi": [
      {
        "c": "啊",
        "p": "a",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "口(khẩu) trái → 阿(biến thể) phải",
        "rad": "口 (khẩu – miệng)",
        "mean": "trợ từ khẳng định",
        "tip": "口(miệng) mượn âm 阿 → tiếng thốt ra cuối câu để tăng cảm xúc, khẳng định.",
        "cf": "阿 (ā – \"tiền tố thân mật\")",
        "w": "是啊 / 好啊"
      }
    ],
    "colloFull": [
      {
        "zh": "太漂亮了啊",
        "py": "tài piàoliang le a",
        "vn": "đẹp quá đi"
      },
      {
        "zh": "是啊",
        "py": "shì a",
        "vn": "đúng vậy"
      },
      {
        "zh": "好啊",
        "py": "hǎo a",
        "vn": "được đấy"
      },
      {
        "zh": "是他啊",
        "py": "shì tā a",
        "vn": "hoá ra là anh ấy"
      }
    ],
    "patterns": [
      {
        "s": "câu + 啊",
        "m": "Trợ từ cuối câu, nghe thân mật hơn"
      },
      {
        "s": "是啊 là câu đáp đồng tình rất hay dùng"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Đúng vậy! Thời tiết hôm nay đẹp quá.",
        "answer": "是啊！今天天气太好了。",
        "answerPy": "Shì a! Jīntiān tiānqì tài hǎo le.",
        "note": "是啊 là câu đáp đồng tình.",
        "pair": "是啊！"
      },
      {
        "promptLang": "vi",
        "prompt": "Hoá ra là thầy ạ!",
        "answer": "是老师啊！",
        "answerPy": "Shì lǎoshī a!",
        "note": "啊 cuối câu nghe thân mật hơn.",
        "pair": "……啊"
      }
    ]
  },
  {
    "n": 14,
    "zh": "少",
    "py": "shǎo",
    "pos": "Tính từ",
    "vn": "ít (不少: nhiều, khá nhiều)",
    "hv": "thiểu",
    "em": "➖",
    "lesson": 3,
    "ex_zh": "她买了不少衣服。",
    "ex_py": "Tā mǎile bùshǎo yīfu.",
    "ex_vn": "Cô ấy mua nhiều quần áo lắm.",
    "exList": [
      {
        "zh": "她买了不少衣服。",
        "py": "Tā mǎile bùshǎo yīfu.",
        "vn": "Cô ấy mua nhiều quần áo lắm."
      },
      {
        "zh": "我们学校的学生不少。",
        "py": "Wǒmen xuéxiào de xuésheng bùshǎo.",
        "vn": "Trường chúng tôi có khá nhiều học sinh."
      }
    ],
    "hanzi": [],
    "colloFull": [
      {
        "zh": "很少",
        "py": "hěn shǎo",
        "vn": "rất ít"
      },
      {
        "zh": "不少",
        "py": "bù shǎo",
        "vn": "không ít, khá nhiều"
      },
      {
        "zh": "少一点儿",
        "py": "shǎo yìdiǎnr",
        "vn": "ít đi một chút"
      },
      {
        "zh": "少吃",
        "py": "shǎo chī",
        "vn": "ăn ít lại"
      }
    ],
    "patterns": [
      {
        "s": "不 + 少",
        "m": "不少 KHÔNG phải \"không ít\" cho đủ, mà là \"khá nhiều\""
      },
      {
        "s": "少 ↔ 多",
        "m": "Ít ↔ nhiều"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trong nhà tôi có khá nhiều sách tiếng Trung.",
        "answer": "我家有不少汉语书。",
        "answerPy": "Wǒ jiā yǒu bù shǎo Hànyǔ shū.",
        "note": "不少 nghĩa là khá nhiều, không phải không ít.",
        "pair": "不少 + N"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn ăn ít lại một chút đi.",
        "answer": "你少吃一点儿吧。",
        "answerPy": "Nǐ shǎo chī yìdiǎnr ba.",
        "note": "少 + động từ — làm ít lại.",
        "pair": "……吧"
      }
    ]
  },
  {
    "n": 15,
    "zh": "这些",
    "py": "zhèxiē",
    "pos": "Đại từ",
    "vn": "những cái này, những thứ này",
    "hv": "giá ta",
    "em": "📦",
    "lesson": 3,
    "ex_zh": "这些都是王方的东西。",
    "ex_py": "Zhèxiē dōu shì Wáng Fāng de dōngxi.",
    "ex_vn": "Những thứ này đều là đồ của Vương Phương.",
    "exList": [
      {
        "zh": "这些都是王方的东西。",
        "py": "Zhèxiē dōu shì Wáng Fāng de dōngxi.",
        "vn": "Những thứ này đều là đồ của Vương Phương."
      },
      {
        "zh": "这些书是谁的？",
        "py": "Zhèxiē shū shì shéi de?",
        "vn": "Những quyển sách này là của ai?"
      }
    ],
    "hanzi": [],
    "colloFull": [
      {
        "zh": "这些东西",
        "py": "zhèxiē dōngxi",
        "vn": "những thứ này"
      },
      {
        "zh": "这些衣服",
        "py": "zhèxiē yīfu",
        "vn": "những bộ đồ này"
      },
      {
        "zh": "这些人",
        "py": "zhèxiē rén",
        "vn": "những người này"
      },
      {
        "zh": "这些苹果",
        "py": "zhèxiē píngguǒ",
        "vn": "những quả táo này"
      }
    ],
    "patterns": [
      {
        "s": "这些 + danh từ",
        "m": "Những cái này — KHÔNG thêm lượng từ nữa"
      },
      {
        "s": "这些 (những cái này) ↔ 那些 (những cái kia)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Những quyển sách này đều là của thầy.",
        "answer": "这些书都是老师的。",
        "answerPy": "Zhèxiē shū dōu shì lǎoshī de.",
        "note": "这些 + danh từ, không thêm lượng từ.",
        "pair": "都是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Những thứ này bao nhiêu tiền?",
        "answer": "这些东西多少钱？",
        "answerPy": "Zhèxiē dōngxi duōshao qián?",
        "note": "这些东西 — những thứ này.",
        "pair": "多少钱？"
      }
    ]
  },
  {
    "n": 16,
    "zh": "都",
    "py": "dōu",
    "pos": "Phó từ",
    "vn": "đều",
    "hv": "đô",
    "em": "🟰",
    "lesson": 3,
    "ex_zh": "这些都是王方的东西。",
    "ex_py": "Zhèxiē dōu shì Wáng Fāng de dōngxi.",
    "ex_vn": "Những thứ này đều là đồ của Vương Phương.",
    "exList": [
      {
        "zh": "这些都是王方的东西。",
        "py": "Zhèxiē dōu shì Wáng Fāng de dōngxi.",
        "vn": "Những thứ này đều là đồ của Vương Phương."
      },
      {
        "zh": "我们都是学生。",
        "py": "Wǒmen dōu shì xuésheng.",
        "vn": "Chúng tôi đều là học sinh."
      }
    ],
    "hanzi": [
      {
        "c": "都",
        "p": "dōu",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "者(giả) trái → 阝(ấp) phải",
        "rad": "阝 (ấp – thành ấp, phần phải)",
        "mean": "đều",
        "tip": "者(nhiều người) + 阝(cùng một vùng đất) → mọi người trong một nơi ĐỀU như nhau.",
        "cf": "着 (zhe – \"trợ từ động thái\")",
        "w": "这些都是"
      }
    ],
    "colloFull": [
      {
        "zh": "都是",
        "py": "dōu shì",
        "vn": "đều là"
      },
      {
        "zh": "都很好",
        "py": "dōu hěn hǎo",
        "vn": "đều rất tốt"
      },
      {
        "zh": "都去",
        "py": "dōu qù",
        "vn": "đều đi"
      },
      {
        "zh": "都不是",
        "py": "dōu bú shì",
        "vn": "đều không phải"
      }
    ],
    "patterns": [
      {
        "s": "Sub (số nhiều) + 都 + động từ",
        "m": "都 đứng SAU cái nó bao quát"
      },
      {
        "s": "✗ 都这些书是我的 → ✓ 这些书都是我的"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chúng tôi đều là học sinh.",
        "answer": "我们都是学生。",
        "answerPy": "Wǒmen dōu shì xuésheng.",
        "note": "都 đứng sau chủ ngữ số nhiều.",
        "pair": "都是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Những bộ quần áo này đều không đẹp.",
        "answer": "这些衣服都不漂亮。",
        "answerPy": "Zhèxiē yīfu dōu bú piàoliang.",
        "note": "都不 — đều không, phủ định toàn bộ.",
        "pair": "都不……"
      }
    ]
  }
];

const wuData = [
  {img:'🍎',label:'苹果',py:'píngguǒ',letter:'A'},
  {img:'🚗',label:'车',py:'chē',letter:'B'},
  {img:'👗',label:'衣服',py:'yīfu',letter:'C'},
  {img:'✨',label:'漂亮',py:'piàoliang',letter:'D'},
  {img:'🛍️',label:'东西',py:'dōngxi',letter:'E'},
  {img:'🤵',label:'先生',py:'xiānsheng',letter:'F'},
];

var dialogData = [
  {scene:'Ở ký túc xá · Đi mua đồ',
   lines:[
     {sp:0,zh:'昨天上午你去哪儿了？',py:'Zuótiān shàngwù nǐ qù nǎr le?',vn:'Sáng hôm qua bạn đi đâu vậy?'},
     {sp:1,zh:'我去商店买东西了。',py:'Wǒ qù shāngdiàn mǎi dōngxi le.',vn:'Mình đến cửa hàng để mua đồ.'},
     {sp:0,zh:'你买什么了？',py:'Nǐ mǎi shénme le?',vn:'Bạn mua gì vậy?'},
     {sp:1,zh:'我买了一点儿苹果。',py:'Wǒ mǎile yìdiǎnr píngguǒ.',vn:'Mình mua một ít táo.'},
   ]},
  {scene:'Trong công ty · Hỏi thăm đồng nghiệp',
   lines:[
     {sp:0,zh:'你看见张先生了吗？',py:'Nǐ kànjiàn Zhāng xiānsheng le ma?',vn:'Anh có thấy ông Trương không?'},
     {sp:1,zh:'看见了，他去学开车了。',py:'Kànjiàn le, tā qù xué kāi chē le.',vn:'Có, ông ấy đi học lái xe rồi.'},
     {sp:0,zh:'他什么时候能回来？',py:'Tā shénme shíhou néng huílai?',vn:'Khi nào ông ấy quay lại?'},
     {sp:1,zh:'40分钟后回来。',py:'Sìshí fēnzhōng hòu huílai.',vn:'40 phút nữa.'},
   ]},
  {scene:'Trước cửa hàng · Khen quần áo',
   lines:[
     {sp:0,zh:'王方的衣服太漂亮了！',py:'Wáng Fāng de yīfu tài piàoliang le!',vn:'Quần áo của Vương Phương đẹp quá!'},
     {sp:1,zh:'是啊，她买了不少衣服。',py:'Shì a, tā mǎile bùshǎo yīfu.',vn:'Đúng vậy. Cô ấy mua nhiều quần áo lắm.'},
     {sp:0,zh:'你买什么了？',py:'Nǐ mǎi shénme le?',vn:'Còn bạn mua những gì?'},
     {sp:1,zh:'我没买，这些都是王方的东西。',py:'Wǒ méi mǎi, zhèxiē dōu shì Wáng Fāng de dōngxi.',vn:'Mình không mua gì cả, những thứ này đều là đồ của Vương Phương.'},
   ]},
];

// Điền từ — mỗi câu một tình huống mới: 了 (đã làm), 没有 + động từ, 后, 啊, 都, 不少 / 一点儿
var fillData = [
  {pre:'Bạn khoe với mẹ thành tích ở lớp hôm nay: “今天我写',blank:'了',post:'三十个汉字！”',hint:'(đã — hành động hoàn thành)',ans:'了',exp:'Động từ + 了 + số lượng + danh từ = đã làm (xong) bao nhiêu: 写了三十个汉字.'},
  {pre:'Mẹ đi chợ về, tay xách rất nhiều túi. Bạn hỏi: “妈妈，你买了什么',blank:'东西',post:'？”',hint:'(đồ, đồ đạc)',ans:'东西',exp:'买东西 = mua đồ; 买了什么东西 = đã mua những đồ gì.'},
  {pre:'Chủ nhà mời trà, bạn chỉ muốn uống chút ít: “谢谢，我喝',blank:'一点儿',post:'吧。”',hint:'(một chút, một ít)',ans:'一点儿',exp:'一点儿 = một chút / một ít, đứng sau động từ: 喝一点儿.'},
  {pre:'Bố rất thích ăn táo, bạn đi chợ mua cho bố: “爸爸爱吃',blank:'苹果',post:'，我给他买了五个。”',hint:'(quả táo)',ans:'苹果',exp:'苹果 = quả táo; 买了五个 = đã mua năm quả.'},
  {pre:'Bạn cùng phòng tìm cái cốc. Bạn không thấy nó, bạn nói: “我没有',blank:'看见',post:'你的杯子，你看看椅子下面吧。”',hint:'(nhìn thấy)',ans:'看见',exp:'看见 = nhìn thấy; phủ định việc đã xảy ra dùng 没有 + động từ, không thêm 了.'},
  {pre:'Thư ký mang trà vào cho vị khách nam lớn tuổi: “王',blank:'先生',post:'，这是您的茶。”',hint:'(ông, ngài)',ans:'先生',exp:'Họ + 先生 = ông … (gọi lịch sự đàn ông); họ đứng trước: 王先生.'},
  {pre:'Bạn đi học, mẹ ở nhà gọi điện hỏi: “喂，你下午几点',blank:'回来',post:'？”',hint:'(quay về)',ans:'回来',exp:'回来 = quay về chỗ người nói; mẹ đang ở nhà nên hỏi 几点回来.'},
  {pre:'Bạn đang trên đường về, nhắn cho bạn đang đợi ở nhà: “我在开车，十五',blank:'分钟',post:'后回家。”',hint:'(phút — khoảng thời gian)',ans:'分钟',exp:'分钟 = số phút kéo dài: 十五分钟后 = mười lăm phút nữa; 分 dùng khi nói giờ (三点十五分).'},
  {pre:'Bạn rủ bạn: ăn cơm xong thì đi mua đồ: “吃饭',blank:'后',post:'我们去买衣服吧。”',hint:'(sau khi)',ans:'后',exp:'Việc / khoảng thời gian + 后 = sau khi …; 后 đứng SAU, ngược tiếng Việt “sau khi ăn cơm”.'},
  {pre:'Bạn thấy cái cốc mới của bạn cùng bàn rất đẹp: “你的杯子很',blank:'漂亮',post:'，是在哪儿买的？”',hint:'(đẹp)',ans:'漂亮',exp:'漂亮 = đẹp; 很漂亮 — trước tính từ dùng 很, không dùng 是.'},
  {pre:'Bạn của bạn nói: “这个商店的东西很好。” Bạn đồng ý: “是',blank:'啊',post:'，我的衣服都是在这儿买的。”',hint:'(trợ từ đồng ý)',ans:'啊',exp:'是啊 = đúng thế! — 啊 cuối lời làm câu đồng ý nghe tự nhiên, thân mật.'},
  {pre:'Bạn thấy cả chồng sách trên bàn bạn cùng phòng: “这些书',blank:'都',post:'是你的吗？”',hint:'(đều)',ans:'都',exp:'都 đứng sau chủ ngữ (这些书), trước động từ 是: 这些书都是….'},
];

// Sắp xếp — câu mới, mỗi câu một điểm ngữ pháp
var sortData = [
  {words:['妈妈','给','我','买','了','一个','杯子','。'],ans:'妈妈给我买了一个杯子。',audio:'妈妈给我买了一个杯子。'},
  {words:['我','在','商店','看见','王','老师','了','。'],ans:'我在商店看见王老师了。',audio:'我在商店看见王老师了。'},
  {words:['我','和','妈妈','都','爱','吃','苹果','。'],ans:'我和妈妈都爱吃苹果。',audio:'我和妈妈都爱吃苹果。'},
  {words:['妈妈','二十','分钟','后','给','你','打电话','。'],ans:'妈妈二十分钟后给你打电话。',audio:'妈妈二十分钟后给你打电话。',alt:['二十分钟后妈妈给你打电话。']},
  {words:['昨天','我','没有','去','学校','。'],ans:'昨天我没有去学校。',audio:'昨天我没有去学校。',alt:['我昨天没有去学校。']},
  {words:['张','先生','开车','回来','了','。'],ans:'张先生开车回来了。',audio:'张先生开车回来了。'},
];

// Nối — câu hỏi ↔ câu trả lời (mỗi câu trả lời chỉ hợp với một câu hỏi)
var matchData = [
  {left:'你昨天买什么了？',right:'买了两个杯子。'},
  {left:'你看见大卫了吗？',right:'看见了，他在医院呢。'},
  {left:'李小姐什么时候回来？',right:'二十分钟后。'},
  {left:'这些东西都是你的吗？',right:'是啊，都是我的。'},
  {left:'你们都是中国人吗？',right:'不都是，大卫是美国人。'},
  {left:'你去医院了吗？',right:'没有，我身体很好。'},
];

// Trắc nghiệm — chọn câu đúng tình huống / chọn câu đáp / tìm câu sai
var mcData = [
  {q:'Bạn kể: “Sáng nay tôi đã uống một chút trà.”',opts:['今天上午我喝了一点儿茶。','今天上午我喝一点儿了茶。','今天上午我了喝一点儿茶。','今天上午我喝了茶一点儿。'],ans:0,exp:'Động từ + 了 + 一点儿 + danh từ: 喝了一点儿茶; 一点儿 đứng trước danh từ, không đặt cuối câu như tiếng Việt “trà một chút”.'},
  {q:'A: “你昨天去商店了吗？” — B (hôm qua không đi) đáp:',opts:['没有，我昨天在家。','不，我昨天不去了。','没有，我昨天没有去了。','不有，我昨天在家。'],ans:0,exp:'Phủ định việc đã qua dùng 没有 và bỏ 了; 不 dùng cho thói quen / tương lai; không có từ 不有.'},
  {q:'Câu nào SAI?',opts:['都我们是北京人。','这些苹果都很好吃。','我和妈妈都会做菜。','你们都想去中国吗？'],ans:0,exp:'都 đứng sau chủ ngữ, trước động từ: 我们都是北京人; không đặt 都 ở đầu câu.'},
  {q:'Nhóm bạn có 3 người: 2 người là học sinh, 1 người là giáo viên. Bạn nói:',opts:['我们不都是学生。','我们都不是学生。','我们都是学生。','我们不是都学生。'],ans:0,exp:'不都 = không phải tất cả (có người là, có người không); 都不 = tất cả đều không.'},
  {q:'Bạn muốn nói: “Mười phút nữa tôi về.”',opts:['十分钟后我回来。','后十分钟我回来。','我回来十分钟后。','十分后我回来。'],ans:0,exp:'Khoảng thời gian + 后 đứng trước động từ: 十分钟后我回来; “mười phút” (độ dài) là 十分钟, 十分 chỉ dùng khi nói giờ.'},
  {q:'A: “我们去吃中国菜吧！” — B vui vẻ đồng ý:',opts:['好啊，我们去吧！','好吗，我们去吧！','好呢，我们去吧！','好的吗，我们去吧！'],ans:0,exp:'好啊 = được đó! (đồng ý vui vẻ); 吗 chỉ dùng để hỏi, 呢 không đi sau 好 để đồng ý.'},
  {q:'Bạn tìm con chó khắp nhà. Bạn hỏi bố:',opts:['爸爸，你看见我的狗了吗？','爸爸，你看我的狗了吗？','爸爸，你看见我的狗吗了？','爸爸，你看见了我的狗没有了？'],ans:0,exp:'“có thấy … không” là 看见…了吗 (看见 = nhìn thấy; 看 chỉ là “nhìn, xem”); 吗 luôn đứng cuối câu.'},
  {q:'Bạn mua rất nhiều đồ ở cửa hàng. Bạn kể:',opts:['我买了不少东西。','我买了一点儿东西。','我买了少东西。','我买东西了不少。'],ans:0,exp:'不少 = không ít = nhiều; 一点儿 là “một ít”; 少 không đứng một mình trước danh từ.'},
  {q:'Bạn chỉ vào mấy quả táo trên quầy hỏi giá:',opts:['这些苹果多少钱？','这苹果些多少钱？','这些苹果几钱？','这些苹果是多少钱吗？'],ans:0,exp:'这些 + danh từ = những … này; hỏi giá dùng 多少钱, không dùng 几钱, câu có 多少 thì không thêm 吗.'},
  {q:'Bạn xem ảnh Bắc Kinh, bạn khen:',opts:['北京太漂亮了！','北京是太漂亮了！','北京太漂亮！','北京漂亮太了！'],ans:0,exp:'太 + tính từ + 了 = … quá!; không thêm 是 trước tính từ, không bỏ 了.'},
  {q:'A: “昨天下午你做什么了？” — B (đi mua quần áo với mẹ) đáp:',opts:['我和妈妈去买衣服了。','我去买衣服了和妈妈。','我和妈妈了去买衣服。','我和妈妈去买衣服吗。'],ans:0,exp:'“cùng mẹ” (和妈妈) đứng trước động từ, không đặt cuối câu; 了 cuối câu báo việc đã làm.'},
];

var speakingData = {
  t1:{
    intro:'Nhấn nút loa nghe từng câu mẫu, đọc to theo cho tới khi trôi chảy. Chú ý: 东西 (đồ đạc) đọc “dōngxi”, âm sau nhẹ; 了 và 啊 đọc nhẹ, ngắn.',
    models:[
      {zh:'昨天上午你去哪儿了？',py:'Zuótiān shàngwǔ nǐ qù nǎr le?',vn:'Sáng hôm qua bạn đi đâu thế?'},
      {zh:'是啊，她买了不少衣服。',py:'Shì a, tā mǎile bù shǎo yīfu.',vn:'Đúng thế, cô ấy mua khá nhiều quần áo.'},
      {zh:'我没有买，我去看电影了。',py:'Wǒ méiyǒu mǎi, wǒ qù kàn diànyǐng le.',vn:'Tôi không mua, tôi đi xem phim rồi.'},
      {zh:'这些水果都是给你的。',py:'Zhèxiē shuǐguǒ dōu shì gěi nǐ de.',vn:'Chỗ hoa quả này đều là cho bạn đấy.'},
    ],
  },
  t2:{
    intro:'Dùng khung câu cho sẵn, thay phần gạch chân bằng từ trong ô gợi ý. Nhấn nút loa để nghe rồi nói to mỗi câu bạn tạo được.',
    drills:[
      {frame:'＿＿后我给你打电话。',frame_py:'___ hòu wǒ gěi nǐ dǎ diànhuà.',vn:'Sau ＿＿ tôi sẽ gọi điện cho bạn.',options:['二十分钟','下午五点','吃饭'],samples:['二十分钟后我给你打电话。','下午五点后我给你打电话。','吃饭后我给你打电话。']},
      {frame:'我买了＿＿。',frame_py:'Wǒ mǎile ___.',vn:'Tôi đã mua ＿＿.',options:['一点儿米饭','三本书','很多水果'],samples:['我买了一点儿米饭。','我买了三本书。','我买了很多水果。']},
    ],
  },
  t3:{
    intro:'Không nhìn câu mẫu, hãy tưởng tượng bạn đang ở trong tình huống thực tế và tự nói ra câu phù hợp.',
    tasks:[
      {role:'🛍️ Tình huống 1 — Kể lại cuối tuần',
       guide:'Bạn mới quen hỏi thứ Bảy vừa rồi bạn làm gì. Hãy kể bạn đã đi đâu và mua được những gì.',
       structure:['星期六我去……了','我买了……'],
       sample:'星期六我和朋友去商店了，我买了一个电脑。',
       sample_vn:'Thứ Bảy tôi đi cửa hàng với bạn, tôi đã mua một cái máy tính.',
       note:'Người Việt hay quên 了 vì tiếng Việt thường bỏ chữ “đã”. Kể việc đã xong có số lượng (买了一个…) thì 了 đứng ngay sau động từ.'},
      {role:'⏰ Tình huống 2 — Báo sắp về',
       guide:'Bạn đang ở ngoài, người nhà gọi hỏi bao giờ về. Hãy nói bạn đang ở đâu và bao nhiêu phút nữa sẽ về.',
       structure:['我在……呢','……分钟后回……'],
       sample:'我在商店呢，三十分钟后回去。',
       sample_vn:'Con đang ở cửa hàng, ba mươi phút nữa con về.',
       note:'“… phút nữa” là 分钟后 và đặt TRƯỚC động từ: 三十分钟后回去, không nói 回去三十分钟后.'},
      {role:'✨ Tình huống 3 — Khen và đáp lời khen',
       guide:'Đến nhà bạn chơi, bạn thấy con mèo của nhà bạn ấy rất đẹp. Hãy khen, rồi đóng vai bạn ấy đáp lại.',
       structure:['……太漂亮了！','是啊，……都……'],
       sample:'你家的猫太漂亮了！——是啊，我们都很喜欢。',
       sample_vn:'Con mèo nhà bạn đẹp quá! — Đúng thế, cả nhà mình đều rất thích nó.',
       note:'Đồng ý với lời khen dùng 是啊 cho thân mật. 都 luôn đứng sau chủ ngữ: 我们都很喜欢, không nói 都我们.'},
    ],
  },
};

// ══════════════════════════════════════════
// LUYỆN DỊCH — dùng từ bài 14 + ôn lại từ bài 1-13
// ══════════════════════════════════════════
var translateData = [
  {vi:'Hôm qua bố tôi lái xe đi Bắc Kinh rồi.', zh:'昨天我爸爸开车去北京了。', py:'Zuótiān wǒ bàba kāi chē qù Běijīng le.'},
  {vi:'Những quả táo này đều là mẹ tôi mua.', zh:'这些苹果都是我妈妈买的。', py:'Zhèxiē píngguǒ dōu shì wǒ māma mǎi de.'},
  {vi:'Hôm nay tôi không mua đồ gì cả.', zh:'今天我没有买东西。', py:'Jīntiān wǒ méiyǒu mǎi dōngxi.'},
  {vi:'Ba giờ chiều nay cô Lý về.', zh:'李老师下午三点回来。', py:'Lǐ lǎoshī xiàwǔ sān diǎn huílái.'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (chiều Trung→Việt) — nội dung KHÁC với chiều Việt→Trung ở trên
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Con về rồi à! Hôm nay học thế nào?', zh:'你回来了！今天学习怎么样？', py:'Nǐ huílái le! Jīntiān xuéxí zěnmeyàng?'},
  {vi:'Chúng tôi đều không nhìn thấy anh ấy.', zh:'我们都没有看见他。', py:'Wǒmen dōu méiyǒu kànjiàn tā.'},
  {vi:'Thưa ông, ông muốn uống chút gì ạ?', zh:'先生，您想喝一点儿什么？', py:'Xiānsheng, nín xiǎng hē yìdiǎnr shénme?'},
];

// ══════════════════════════════════════════
// LUYỆN NGHE — nghe câu → chọn đáp án (đọc bằng giọng máy), chỉ dùng từ đã học
// ══════════════════════════════════════════
var listenData = [
  {audio:'我昨天去商店了，买了一些苹果，没有买衣服。',
   questions:[
     {q:'Hôm qua người nói đã mua gì?',opts:['Quần áo','Cả táo và quần áo','Táo'],ans:2,exp:'买了一些苹果 = đã mua ít táo; 没有买衣服 = không mua quần áo.'},
   ]},
  {audio:'王小姐不在，她去医院了，五十分钟后回来。',
   questions:[
     {q:'Cô Vương đi đâu?',opts:['Đi bệnh viện','Đi cửa hàng','Về nhà'],ans:0,exp:'她去医院了 = cô ấy đi bệnh viện rồi.'},
     {q:'Bao lâu nữa cô ấy về?',opts:['15 phút','50 phút','5 phút'],ans:1,exp:'五十分钟后回来 = năm mươi phút nữa quay lại.'},
   ]},
  {audio:'这些衣服都是我女儿的，不是我的。',
   questions:[
     {q:'Những bộ quần áo này là của ai?',opts:['Của con gái người nói','Của người nói','Của mẹ người nói'],ans:0,exp:'都是我女儿的 = đều là của con gái tôi; 不是我的 = không phải của tôi.'},
   ]},
  {audio:'我看见大卫了，他在商店里买东西呢。',
   questions:[
     {q:'Đại Vệ đang làm gì?',opts:['Đang lái xe','Đang ăn cơm','Đang mua đồ'],ans:2,exp:'在商店里买东西呢 = đang mua đồ trong cửa hàng.'},
   ]},
  {audio:'今天的苹果太少了，我们明天来买吧。',
   questions:[
     {q:'Vì sao người nói muốn mai mới mua?',opts:['Táo đắt quá','Hôm nay táo ít quá','Cửa hàng đóng cửa'],ans:1,exp:'苹果太少了 = táo ít quá; 明天来买吧 = mai hãy đến mua.'},
   ]},
  {audio:'大卫和谢朋都不在家，都去商店了。',
   questions:[
     {q:'Đại Vệ và Tạ Bằng đang ở đâu?',opts:['Đều đi cửa hàng rồi','Đều ở nhà','Một người ở nhà, một người đi cửa hàng'],ans:0,exp:'都不在家，都去商店了 = cả hai đều không ở nhà, đều đi cửa hàng rồi.'},
   ]},
];

// Sach bai tap (khong pinyin): Doc + Chu Han; Nghe / Ngu am can file nghe nen bo qua
var wbData = {
  sections: [
    { title: 'Sách bài tập · Đọc & Chữ Hán', blocks: [
      { type: 'mocktest',
        note: 'Phần Nghe và Ngữ âm của sách cần file nghe nên chưa có ở đây. Bài tập viết chữ theo thứ tự nét hãy luyện trực tiếp trong sách.',
        listening: [],
        reading: [
          { n: 16, part: 'Phần 1 · Nhìn tranh: từ dưới tranh đúng hay sai?', img: '/images/hsk1-bai-14-wb/q16.jpg', prompt: '一点儿', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'B', vn: '一点儿: một chút, một ít. Tranh có rất nhiều quả táo → Sai.' },
          { n: 17, img: '/images/hsk1-bai-14-wb/q17.jpg', prompt: '漂亮', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'A', vn: '漂亮: xinh đẹp. Tranh là một cô gái xinh đẹp → Đúng.' },
          { n: 18, img: '/images/hsk1-bai-14-wb/q18.jpg', prompt: '买东西', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'A', vn: '买东西: mua đồ. Tranh là cảnh khách đang mua hàng, nhận túi đồ ở cửa hàng → Đúng.' },
          { n: 19, img: '/images/hsk1-bai-14-wb/q19.jpg', prompt: '不少', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'B', vn: '不少: không ít, khá nhiều. Đĩa gần như đã ăn hết, chỉ còn rất ít → Sai.' },
          { n: 20, img: '/images/hsk1-bai-14-wb/q20.jpg', prompt: '衣服', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'A', vn: '衣服: quần áo. Tranh là một giỏ quần áo → Đúng.' },
          { n: 21, part: 'Phần 2 · Đọc câu hỏi, chọn câu trả lời đúng', bank: [
            { key: 'A', text: '我去了。' },
            { key: 'B', text: '我买了一点儿苹果。' },
            { key: 'C', text: '是，这些都是她的东西。' },
            { key: 'D', text: '谢谢，我喜欢买漂亮的衣服。' },
            { key: 'E', text: '看见了，他开车去学校了。' },
            { key: 'F', text: '好的，谢谢！' }
          ], letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '昨天下午你去商店了吗？', answer: 'A', vn: 'Chiều hôm qua bạn có đi cửa hàng không? — A: Tôi đi rồi. (Hỏi …了吗 → trả lời động từ + 了.)' },
          { n: 22, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '我没买水果，你呢？', answer: 'B', vn: 'Tôi không mua hoa quả, còn bạn? — B: Tôi mua một ít táo.' },
          { n: 23, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你看见小王了吗？', answer: 'E', vn: 'Bạn có thấy Tiểu Vương không? — E: Thấy rồi, cậu ấy lái xe đến trường rồi.' },
          { n: 24, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你的衣服太漂亮了！', answer: 'D', vn: 'Quần áo của bạn đẹp quá! — D: Cảm ơn, tôi thích mua quần áo đẹp.' },
          { n: 25, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '这些东西是王老师的吗？', answer: 'C', vn: 'Những đồ này là của cô Vương à? — C: Vâng, những thứ này đều là đồ của cô ấy.' },
          { n: 26, part: 'Phần 3 · Chọn từ thích hợp điền vào chỗ trống', bank: [
            { key: 'A', text: '一点儿' },
            { key: 'B', text: '不少' },
            { key: 'C', text: '都' },
            { key: 'D', text: '名字' },
            { key: 'E', text: '回来' },
            { key: 'F', text: '看见' }
          ], letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你们都来我家吃饭吧，我做了（　）菜。', answer: 'B', vn: 'Các bạn đến nhà tôi ăn cơm nhé, tôi nấu khá nhiều món. — 不少 + danh từ: không ít, nhiều.' },
          { n: 27, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '今天星期五，我想看电影，你什么时候（　）？', answer: 'E', vn: 'Hôm nay thứ Sáu, tôi muốn xem phim, khi nào bạn về? — 回来: trở về.' },
          { n: 28, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '我没（　）王老师的女朋友，很漂亮吧？', answer: 'F', vn: 'Tôi chưa nhìn thấy bạn gái của thầy Vương, chắc xinh lắm nhỉ? — 没看见: không / chưa nhìn thấy.' },
          { n: 29, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '张小姐住在这儿，小猫和小狗（　）是她的。', answer: 'C', vn: 'Cô Trương sống ở đây, con mèo và con chó đều là của cô ấy. — 都: đều (đứng trước động từ, tổng kết nhiều người / vật).' },
          { n: 30, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你吃的太少了，多吃（　）吧。', answer: 'A', vn: 'Bạn ăn ít quá, ăn thêm một chút đi. — 多吃一点儿: ăn thêm chút nữa.' }
        ],
        writing: [
          { n: '1a', part: 'Chữ Hán · Chữ nào dưới đây có bộ 月 (bộ Nguyệt)?', prompt: '月', options: [{ key: 'A', text: '打' }, { key: 'B', text: '胖' }, { key: 'C', text: '接' }, { key: 'D', text: '抓' }], answer: 'B', vn: '胖 (béo) có bộ 月 (bộ Nguyệt). Các chữ có bộ 月 trong bài: 胖, 肚, 肤, 服.' },
          { n: '1b', prompt: '月', options: [{ key: 'A', text: '肚' }, { key: 'B', text: '接' }, { key: 'C', text: '抓' }, { key: 'D', text: '抄' }], answer: 'A', vn: '肚 (bụng) có bộ 月 (bộ Nguyệt). Các chữ có bộ 月 trong bài: 胖, 肚, 肤, 服.' },
          { n: '1c', prompt: '月', options: [{ key: 'A', text: '抓' }, { key: 'B', text: '抄' }, { key: 'C', text: '打' }, { key: 'D', text: '肤' }], answer: 'D', vn: '肤 (da) có bộ 月 (bộ Nguyệt). Các chữ có bộ 月 trong bài: 胖, 肚, 肤, 服.' },
          { n: '1d', prompt: '月', options: [{ key: 'A', text: '抄' }, { key: 'B', text: '打' }, { key: 'C', text: '服' }, { key: 'D', text: '接' }], answer: 'C', vn: '服 (衣服: quần áo) có bộ 月 (bộ Nguyệt). Các chữ có bộ 月 trong bài: 胖, 肚, 肤, 服.' },
          { n: '2a', part: 'Chữ Hán · Chữ nào dưới đây có bộ 扌 (bộ Thủ – tay)?', prompt: '扌', options: [{ key: 'A', text: '胖' }, { key: 'B', text: '打' }, { key: 'C', text: '肚' }, { key: 'D', text: '肤' }], answer: 'B', vn: '打 (đánh; 打电话: gọi điện) có bộ 扌 (bộ Thủ – tay). Các chữ có bộ 扌 trong bài: 打, 接, 抓, 抄.' },
          { n: '2b', prompt: '扌', options: [{ key: 'A', text: '接' }, { key: 'B', text: '肚' }, { key: 'C', text: '肤' }, { key: 'D', text: '服' }], answer: 'A', vn: '接 (đón) có bộ 扌 (bộ Thủ – tay). Các chữ có bộ 扌 trong bài: 打, 接, 抓, 抄.' },
          { n: '2c', prompt: '扌', options: [{ key: 'A', text: '肤' }, { key: 'B', text: '服' }, { key: 'C', text: '胖' }, { key: 'D', text: '抓' }], answer: 'D', vn: '抓 (bắt, nắm) có bộ 扌 (bộ Thủ – tay). Các chữ có bộ 扌 trong bài: 打, 接, 抓, 抄.' },
          { n: '2d', prompt: '扌', options: [{ key: 'A', text: '服' }, { key: 'B', text: '胖' }, { key: 'C', text: '抄' }, { key: 'D', text: '肚' }], answer: 'C', vn: '抄 (chép) có bộ 扌 (bộ Thủ – tay). Các chữ có bộ 扌 trong bài: 打, 接, 抓, 抄.' }
        ]
      }
    ] }
  ]
};

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk1/bai-14.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ hợp với ảnh đó.","goiY":"chọn từ đúng cho mỗi ảnh","nhanTen":"Từ","khen":"🎉 Đúng hết! Táo, xe, quần áo, đồ đạc — em nhớ hết rồi!","mon":[{"src":"/images/truc-quan/hsk1/bai-14/pingguo.webp","w":720,"h":540,"chu":"","ten":"苹果","py":"píngguǒ","vn":"quả táo","giai":"Một quả táo đỏ — 苹果 píngguǒ: quả táo."},{"src":"/images/truc-quan/hsk1/bai-14/che.webp","w":600,"h":450,"chu":"","ten":"车","py":"chē","vn":"xe, phương tiện giao thông đường bộ","giai":"Chiếc ô tô con đỗ bên đường — 车 chē: xe (开车: lái xe)."},{"src":"/images/truc-quan/hsk1/bai-14/yifu.webp","w":720,"h":540,"chu":"","ten":"衣服","py":"yīfu","vn":"quần áo","giai":"Quần áo treo trên giá trong cửa hàng — 衣服 yīfu: quần áo."},{"src":"/images/truc-quan/hsk1/bai-14/dongxi.webp","w":720,"h":540,"chu":"","ten":"东西","py":"dōngxi","vn":"đồ đạc, đồ dùng, hàng hóa","giai":"Túi đầy đồ vừa mua — 东西 dōngxi: đồ, đồ đạc (买东西: mua đồ)."}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk1/bai-14/pingguo.webp","w":720,"h":540,"chu":"苹果"}],"tu":[{"i":2,"zh":"苹果","py":"píngguǒ","pos":"Danh từ","vn":"quả táo","hv":"bình quả","cum":[{"zh":"买苹果","py":"mǎi píngguǒ","vn":"mua táo"},{"zh":"一个苹果","py":"yí gè píngguǒ","vn":"một quả táo"}],"vd":[{"zh":"这些苹果多少钱？","py":"Zhèxiē píngguǒ duōshao qián?","vn":"Mấy quả táo này bao nhiêu tiền?"}]},{"i":1,"zh":"一点儿","py":"yìdiǎnr","pos":"Số lượng từ","vn":"một ít, một chút","hv":"nhất điểm nhi","cum":[{"zh":"吃一点儿","py":"chī yìdiǎnr","vn":"ăn một chút"},{"zh":"一点儿水","py":"yìdiǎnr shuǐ","vn":"một chút nước"}],"vd":[{"zh":"我会说一点儿汉语。","py":"Wǒ huì shuō yìdiǎnr Hànyǔ.","vn":"Tôi biết nói một chút tiếng Trung."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-14/che.webp","w":600,"h":450,"chu":"车"}],"tu":[{"i":5,"zh":"开","py":"kāi","pos":"Động từ","vn":"lái (xe), mở, vận hành","hv":"khai","cum":[{"zh":"开电脑","py":"kāi diànnǎo","vn":"mở máy tính"},{"zh":"开电视","py":"kāi diànshì","vn":"bật tivi"}],"vd":[{"zh":"你会开车吗？","py":"Nǐ huì kāi chē ma?","vn":"Bạn có biết lái xe không?"}]},{"i":6,"zh":"车","py":"chē","pos":"Danh từ","vn":"xe, phương tiện giao thông đường bộ","hv":"xa","cum":[{"zh":"开车","py":"kāichē","vn":"lái xe"},{"zh":"坐车","py":"zuò chē","vn":"đi xe"}],"vd":[{"zh":"这是我的车。","py":"Zhè shì wǒ de chē.","vn":"Đây là xe của tôi."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-14/yifu.webp","w":720,"h":540,"chu":"衣服"}],"tu":[{"i":10,"zh":"衣服","py":"yīfu","pos":"Danh từ","vn":"quần áo","hv":"y phục","cum":[{"zh":"买衣服","py":"mǎi yīfu","vn":"mua quần áo"},{"zh":"一些衣服","py":"yìxiē yīfu","vn":"một ít quần áo"}],"vd":[{"zh":"我去商店买衣服了。","py":"Wǒ qù shāngdiàn mǎi yīfu le.","vn":"Tôi đi cửa hàng mua quần áo rồi."}]},{"i":11,"zh":"漂亮","py":"piàoliang","pos":"Tính từ","vn":"đẹp, xinh đẹp","hv":"phiêu lượng","cum":[{"zh":"很漂亮","py":"hěn piàoliang","vn":"rất đẹp"},{"zh":"漂亮的衣服","py":"piàoliang de yīfu","vn":"quần áo đẹp"}],"vd":[{"zh":"你的杯子很漂亮。","py":"Nǐ de bēizi hěn piàoliang.","vn":"Cái cốc của bạn rất đẹp."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-14/dongxi.webp","w":720,"h":540,"chu":"买东西"}],"tu":[{"i":0,"zh":"东西","py":"dōngxi","pos":"Danh từ","vn":"đồ đạc, đồ dùng, hàng hóa","hv":"đông tây","cum":[{"zh":"买东西","py":"mǎi dōngxi","vn":"mua đồ"},{"zh":"好东西","py":"hǎo dōngxi","vn":"đồ tốt"}],"vd":[{"zh":"你想买什么东西？","py":"Nǐ xiǎng mǎi shénme dōngxi?","vn":"Bạn muốn mua đồ gì?"}]},{"i":14,"zh":"这些","py":"zhèxiē","pos":"Đại từ","vn":"những cái này, những thứ này","hv":"giá ta","cum":[{"zh":"这些衣服","py":"zhèxiē yīfu","vn":"những bộ đồ này"},{"zh":"这些人","py":"zhèxiē rén","vn":"những người này"}],"vd":[{"zh":"这些书是谁的？","py":"Zhèxiē shū shì shéi de?","vn":"Những quyển sách này là của ai?"}]}]},{"anh":[],"tu":[{"i":7,"zh":"回来","py":"huílái","pos":"Động từ","vn":"quay về, trở lại","hv":"hồi lai","cum":[{"zh":"几点回来","py":"jǐ diǎn huílai","vn":"mấy giờ về"},{"zh":"明天回来","py":"míngtiān huílai","vn":"mai về"}],"vd":[{"zh":"妈妈什么时候回来？","py":"Māma shénme shíhou huílai?","vn":"Khi nào mẹ về?"}]},{"i":8,"zh":"分钟","py":"fēnzhōng","pos":"Danh từ","vn":"phút (thời lượng)","hv":"phân chung","cum":[{"zh":"十分钟","py":"shífēn zhōng","vn":"mười phút"},{"zh":"几分钟","py":"jǐ fēnzhōng","vn":"mấy phút"}],"vd":[{"zh":"他十分钟后来。","py":"Tā shí fēnzhōng hòu lái.","vn":"Mười phút nữa anh ấy đến."}]}]},{"anh":[],"tu":[{"i":9,"zh":"后","py":"hòu","pos":"Danh từ","vn":"sau, sau khi","hv":"hậu","cum":[{"zh":"吃饭后","py":"chī fàn hòu","vn":"sau khi ăn"},{"zh":"十分钟后","py":"shífēn zhōng hòu","vn":"mười phút sau"}],"vd":[{"zh":"吃饭后我们去看电影。","py":"Chī fàn hòu wǒmen qù kàn diànyǐng.","vn":"Ăn cơm xong chúng ta đi xem phim."}]},{"i":15,"zh":"都","py":"dōu","pos":"Phó từ","vn":"đều","hv":"đô","cum":[{"zh":"都是","py":"dōu shì","vn":"đều là"},{"zh":"都去","py":"dōu qù","vn":"đều đi"}],"vd":[{"zh":"我们都是学生。","py":"Wǒmen dōu shì xuésheng.","vn":"Chúng tôi đều là học sinh."},{"zh":"我们家的人都喜欢吃苹果。","py":"Wǒmen jiā de rén dōu xǐhuan chī píngguǒ.","vn":"Cả nhà tôi ai cũng thích ăn táo."}]}]},{"anh":[],"tu":[{"i":3,"zh":"看见","py":"kànjiàn","pos":"Động từ","vn":"nhìn thấy, trông thấy","hv":"khán kiến","cum":[{"zh":"没看见","py":"méi kànjiàn","vn":"không nhìn thấy"},{"zh":"看见他","py":"kànjiàn tā","vn":"nhìn thấy anh ấy"}],"vd":[{"zh":"我没看见你的书。","py":"Wǒ méi kànjiàn nǐ de shū.","vn":"Tôi không thấy sách của bạn."}]},{"i":4,"zh":"先生","py":"xiānsheng","pos":"Danh từ","vn":"ông, ngài","hv":"tiên sinh","cum":[{"zh":"王先生","py":"wáng xiānsheng","vn":"ông Vương"},{"zh":"先生的车","py":"xiānsheng de chē","vn":"xe của ông ấy"}],"vd":[{"zh":"张先生是医生。","py":"Zhāng xiānsheng shì yīshēng.","vn":"Ông Trương là bác sĩ."}]}]},{"anh":[],"tu":[{"i":12,"zh":"啊","py":"a","pos":"Trợ từ","vn":"trợ từ ngữ khí cuối câu để khẳng định","hv":"a","cum":[{"zh":"是啊","py":"shì a","vn":"đúng vậy"},{"zh":"好啊","py":"hǎo a","vn":"được đấy"}],"vd":[{"zh":"是啊，今天太热了。","py":"Shì a, jīntiān tài rè le.","vn":"Đúng vậy, hôm nay nóng quá."}]},{"i":13,"zh":"少","py":"shǎo","pos":"Tính từ","vn":"ít (不少: nhiều, khá nhiều)","hv":"thiểu","cum":[{"zh":"不少","py":"bù shǎo","vn":"không ít, khá nhiều"},{"zh":"很少","py":"hěn shǎo","vn":"rất ít"}],"vd":[{"zh":"我们学校的学生不少。","py":"Wǒmen xuéxiào de xuésheng bùshǎo.","vn":"Trường chúng tôi có khá nhiều học sinh."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"朋友","anh":"/images/nhan-vat/vai-ban-nam.svg"},{"ten":"学生","anh":"/images/nhan-vat/vai-hoc-sinh.svg"}],[{"ten":"朋友","anh":"/images/nhan-vat/vai-ban-nam.svg"},{"ten":"学生","anh":"/images/nhan-vat/vai-hoc-sinh.svg"}],[{"ten":"学生","anh":"/images/nhan-vat/vai-hoc-sinh.svg"},{"ten":"朋友","anh":"/images/nhan-vat/vai-ban-nam.svg"}]]},"nguonAnh":[{"anh":"/images/truc-quan/hsk1/bai-14/pingguo.webp","tacPham":"Red Apple","tacGia":"Abhijit Tembhekar from Mumbai, India","giayPhep":"CC BY 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=7823406"},{"anh":"/images/truc-quan/hsk1/bai-14/che.webp","tacPham":"Hyundai Excel (US) (8038131673)","tacGia":"InSapphoWeTrust from Los Angeles, California, USA","giayPhep":"CC BY-SA 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=24265480"},{"anh":"/images/truc-quan/hsk1/bai-14/yifu.webp","tacPham":"Fashion Clothes","tacGia":"Hannah Morgan","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://stocksnap.io/photo/fashion-clothes-ZN97ZIF3ZU"},{"anh":"/images/truc-quan/hsk1/bai-14/dongxi.webp","tacPham":"Groceries in Shopping Bag","tacGia":"Alabama Extension","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://www.flickr.com/photos/184594136@N08/52327379059"}]};
// ==== hết trucQuanData ====
