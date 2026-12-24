// ══════════════════════════════════════════
// DATA — HSK1 (3.0 Mới) Bài 12: 昨天下雪了
// Nguồn: Giáo trình New HSK 1 (chuẩn 3.0) - Trung Việt, NXB Dân Trí
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "天气",
    "py": "tiānqì",
    "pos": "Danh từ",
    "vn": "thời tiết",
    "hv": "thiên khí",
    "em": "🌦️",
    "lesson": 1,
    "ex_zh": "今天天气怎么样？",
    "ex_py": "Jīntiān tiānqì zěnmeyàng?",
    "ex_vn": "Hôm nay thời tiết thế nào?",
    "exList": [
      {
        "zh": "今天天气怎么样？",
        "py": "Jīntiān tiānqì zěnmeyàng?",
        "vn": "Hôm nay thời tiết thế nào?"
      }
    ],
    "hanzi": [
      {
        "c": "天",
        "p": "tiān",
        "type": "独体字 · Chỉ sự",
        "st": 4,
        "ord": "一→一→丿→㇏",
        "rad": "大 (đại – to lớn)",
        "mean": "trời, bầu trời, ngày",
        "tip": "Nét ngang phía trên tượng trưng bầu TRỜI, đặt trên chữ 大(người dang tay đứng) → khoảng không cao nhất phía trên đầu người → TRỜI.",
        "cf": "太 (tài – \"quá, thái\", cũng từ 大 thêm dấu chấm)",
        "w": "天气 / 今天 / 明天"
      },
      {
        "c": "气",
        "p": "qì",
        "type": "独体字 · Tượng hình",
        "st": 4,
        "ord": "丿→一→一→乙",
        "rad": "气 (khí – tự thành bộ)",
        "mean": "khí, hơi, không khí",
        "tip": "Hình những làn hơi/mây bốc lên uốn lượn trong không trung → KHÍ, HƠI.",
        "cf": "汽 (qì – \"hơi nước, xe hơi\", thêm bộ 氵\")",
        "w": "天气 / 空气 / 客气"
      }
    ],
    "colloFull": [
      {
        "zh": "今天的天气",
        "py": "jīntiān de tiānqì",
        "vn": "thời tiết hôm nay"
      },
      {
        "zh": "天气怎么样",
        "py": "tiānqì zěnmeyàng",
        "vn": "thời tiết thế nào"
      },
      {
        "zh": "这里的天气",
        "py": "zhèlǐ de tiānqì",
        "vn": "thời tiết ở đây"
      },
      {
        "zh": "好天气",
        "py": "hǎo tiānqì",
        "vn": "thời tiết đẹp"
      }
    ],
    "patterns": [
      {
        "s": "天气 + 怎么样？",
        "m": "Hỏi thời tiết: 今天天气怎么样？"
      },
      {
        "s": "天 + 气",
        "m": "Khí trời (气) của bầu trời (天)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Thời tiết hôm nay thế nào?",
        "answer": "今天天气怎么样？",
        "answerPy": "Jīntiān tiānqì zěnmeyàng?",
        "note": "Khung hỏi thời tiết quen thuộc nhất.",
        "pair": "怎么样？"
      },
      {
        "promptLang": "vi",
        "prompt": "Thời tiết ở đây rất đẹp.",
        "answer": "这里的天气很好。",
        "answerPy": "Zhèli de tiānqì hěn hǎo.",
        "note": "这里的天气 — thời tiết ở đây.",
        "pair": "很 + Adj"
      }
    ]
  },
  {
    "n": 2,
    "zh": "这里",
    "py": "zhèlǐ",
    "pos": "Đại từ",
    "vn": "ở đây, chỗ này",
    "hv": "giá lí",
    "em": "📍",
    "lesson": 1,
    "ex_zh": "这里的天不太好，下雨了。",
    "ex_py": "Zhèlǐ de tiān bú tài hǎo, xià yǔ le.",
    "ex_vn": "Thời tiết ở đây không ổn lắm, mưa rồi ạ.",
    "exList": [
      {
        "zh": "这里的天不太好，下雨了。",
        "py": "Zhèlǐ de tiān bú tài hǎo, xià yǔ le.",
        "vn": "Thời tiết ở đây không ổn lắm, mưa rồi ạ."
      }
    ],
    "hanzi": [
      {
        "c": "这",
        "p": "zhè",
        "type": "半包围结构 · Bán bao vây",
        "st": 7,
        "ord": "文(văn) trong → 辶(sước) bao ngoài dưới-trái",
        "rad": "辶 (sước – đi, chuyển động)",
        "mean": "này, đây",
        "tip": "Bộ 辶(đi, tiến đến gần) bao lấy 文(dấu hiệu, sự vật) → chỉ sự vật đang ở NGAY GẦN, TRƯỚC MẮT → NÀY, ĐÂY.",
        "cf": "那 (nà – \"kia, đó\", đối lập vị trí xa-gần với 这)",
        "w": "这里 / 这个 / 这是"
      },
      {
        "c": "里",
        "p": "lǐ",
        "type": "上下结构 · Trên-dưới",
        "st": 7,
        "ord": "田(điền) trên → 土(thổ) dưới",
        "rad": "里 (lý – tự thành bộ)",
        "mean": "bên trong, dặm (đơn vị đo)",
        "tip": "田(ruộng) ở trên 土(đất) → nơi con người sinh sống, quây quần BÊN TRONG làng xóm → BÊN TRONG.",
        "cf": "理 (lǐ – \"lý lẽ, đạo lý\", thêm bộ 王 bên trái)",
        "w": "这里 / 哪里 / 里边"
      }
    ],
    "colloFull": [
      {
        "zh": "在这里",
        "py": "zài zhèlǐ",
        "vn": "ở đây"
      },
      {
        "zh": "这里的天气",
        "py": "zhèlǐ de tiānqì",
        "vn": "thời tiết ở đây"
      },
      {
        "zh": "来这里",
        "py": "lái zhèlǐ",
        "vn": "đến đây"
      },
      {
        "zh": "这里有",
        "py": "zhèlǐ yǒu",
        "vn": "ở đây có"
      }
    ],
    "patterns": [
      {
        "s": "在 / 来 + 这里",
        "m": "Ở đây, đến đây"
      },
      {
        "s": "这里 = 这儿 — 这里 thiên văn viết hơn"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Ở đây có một hiệu thuốc.",
        "answer": "这里有一个药店。",
        "answerPy": "Zhèli yǒu yí ge yàodiàn.",
        "note": "这里 = 这儿.",
        "pair": "nơi chốn + 有 + N"
      },
      {
        "promptLang": "vi",
        "prompt": "Mời bạn đến đây.",
        "answer": "请你来这里。",
        "answerPy": "Qǐng nǐ lái zhèli.",
        "note": "来这里 — đến đây.",
        "pair": "请 + V"
      }
    ]
  },
  {
    "n": 3,
    "zh": "天",
    "py": "tiān",
    "pos": "Danh từ",
    "vn": "thời tiết, trời",
    "hv": "thiên",
    "em": "☁️",
    "lesson": 1,
    "ex_zh": "这里的天不太好，下雨了。",
    "ex_py": "Zhèlǐ de tiān bú tài hǎo, xià yǔ le.",
    "ex_vn": "Thời tiết ở đây không ổn lắm, mưa rồi ạ.",
    "exList": [
      {
        "zh": "这里的天不太好，下雨了。",
        "py": "Zhèlǐ de tiān bú tài hǎo, xià yǔ le.",
        "vn": "Thời tiết ở đây không ổn lắm, mưa rồi ạ."
      }
    ],
    "hanzi": [
      {
        "c": "天",
        "p": "tiān",
        "type": "独体字 · Chỉ sự",
        "st": 4,
        "ord": "一→一→丿→㇏",
        "rad": "大 (đại – to lớn)",
        "mean": "trời, bầu trời, thời tiết",
        "tip": "Nét ngang trên cùng tượng trưng bầu TRỜI, đặt trên 大(người dang tay) → khoảng không cao nhất trên đầu người → TRỜI, THỜI TIẾT (trời như thế nào).",
        "cf": "太 (tài – \"quá, thái\", cũng từ 大 thêm dấu chấm)",
        "w": "天气 / 今天天不好 / 明天"
      }
    ],
    "colloFull": [
      {
        "zh": "三天",
        "py": "sān tiān",
        "vn": "ba ngày"
      },
      {
        "zh": "几天",
        "py": "jǐ tiān",
        "vn": "mấy ngày"
      },
      {
        "zh": "一天",
        "py": "yì tiān",
        "vn": "một ngày"
      },
      {
        "zh": "两天",
        "py": "liǎng tiān",
        "vn": "hai ngày"
      }
    ],
    "patterns": [
      {
        "s": "số + 天",
        "m": "Bao nhiêu ngày: 三天 — 天 tự làm lượng từ"
      },
      {
        "s": "✗ 三个天 → ✓ 三天",
        "m": "天 · 年 · 岁 đều không cần thêm 个"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi ốm ba ngày rồi.",
        "answer": "我生病三天了。",
        "answerPy": "Wǒ shēngbìng sān tiān le.",
        "note": "天 tự làm lượng từ, không thêm 个.",
        "pair": "……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Mấy ngày nay trời đều mưa.",
        "answer": "这几天都下雨。",
        "answerPy": "Zhè jǐ tiān dōu xià yǔ.",
        "note": "几天 — mấy ngày.",
        "pair": "都 + V"
      }
    ]
  },
  {
    "n": 4,
    "zh": "下雨",
    "py": "xià yǔ",
    "pos": "Động từ",
    "vn": "mưa, mưa rơi",
    "hv": "hạ vũ",
    "em": "🌧️",
    "lesson": 1,
    "ex_zh": "这里的天不太好，下雨了。",
    "ex_py": "Zhèlǐ de tiān bú tài hǎo, xià yǔ le.",
    "ex_vn": "Thời tiết ở đây không ổn lắm, mưa rồi ạ.",
    "exList": [
      {
        "zh": "这里的天不太好，下雨了。",
        "py": "Zhèlǐ de tiān bú tài hǎo, xià yǔ le.",
        "vn": "Thời tiết ở đây không ổn lắm, mưa rồi ạ."
      }
    ],
    "hanzi": [
      {
        "c": "雨",
        "p": "yǔ",
        "type": "独体字 · Tượng hình",
        "st": 8,
        "ord": "一→冂→丨→丶丶丶丶",
        "rad": "雨 (vũ – tự thành bộ)",
        "mean": "mưa",
        "tip": "Hình những giọt nước rơi từ đám mây → MƯA.",
        "cf": "雪 (xuě – \"tuyết\")",
        "w": "下雨"
      },
      {
        "c": "下",
        "p": "xià",
        "type": "独体字 · Chỉ sự",
        "st": 3,
        "ord": "一(ngang, mốc) → 丨(sổ) → 丶(chấm dưới)",
        "rad": "一 (nhất – nét ngang, chỉ vị trí)",
        "mean": "dưới, xuống, rơi xuống",
        "tip": "Một nét ngắn nằm DƯỚI một đường ngang dài → chỉ vị trí ở phía DƯỚI → DƯỚI, RƠI XUỐNG.",
        "cf": "上 (shàng – \"trên\", đối lập vị trí với 下)",
        "w": "下雨 / 下雪 / 下班"
      }
    ],
    "colloFull": [
      {
        "zh": "今天下雨",
        "py": "jīntiān xià yǔ",
        "vn": "hôm nay mưa"
      },
      {
        "zh": "不下雨",
        "py": "bú xià yǔ",
        "vn": "không mưa"
      },
      {
        "zh": "下雨了",
        "py": "xià yǔ le",
        "vn": "mưa rồi"
      },
      {
        "zh": "明天下雨",
        "py": "míngtiān xià yǔ",
        "vn": "mai mưa"
      }
    ],
    "patterns": [
      {
        "s": "下雨 + 了",
        "m": "Mưa rồi — 了 cho thấy trời vừa đổi"
      },
      {
        "s": "下雨 không cần chủ ngữ: 下雨了 ✓"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mưa rồi, chúng ta về nhà thôi.",
        "answer": "下雨了，我们回家吧。",
        "answerPy": "Xià yǔ le, wǒmen huí jiā ba.",
        "note": "下雨 không cần chủ ngữ.",
        "pair": "……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Ngày mai không mưa.",
        "answer": "明天不下雨。",
        "answerPy": "Míngtiān bú xià yǔ.",
        "note": "不下雨 — không mưa.",
        "pair": "不 + V"
      }
    ]
  },
  {
    "n": 5,
    "zh": "了",
    "py": "le",
    "pos": "Trợ từ",
    "vn": "(dùng cuối câu chỉ sự thay đổi tình hình hoặc trạng thái)",
    "hv": "liễu",
    "em": "❕",
    "lesson": 1,
    "ex_zh": "这里的天不太好，下雨了。",
    "ex_py": "Zhèlǐ de tiān bú tài hǎo, xià yǔ le.",
    "ex_vn": "Thời tiết ở đây không ổn lắm, mưa rồi ạ.",
    "exList": [
      {
        "zh": "这里的天不太好，下雨了。",
        "py": "Zhèlǐ de tiān bú tài hǎo, xià yǔ le.",
        "vn": "Thời tiết ở đây không ổn lắm, mưa rồi ạ."
      }
    ],
    "hanzi": [
      {
        "c": "了",
        "p": "le",
        "type": "独体字 · Chữ đơn",
        "st": 2,
        "ord": "乛(ngang gập) → 亅(sổ móc)",
        "rad": "乙 (ất – nét cong, quy ước)",
        "mean": "trợ từ chỉ sự hoàn thành/thay đổi",
        "tip": "Hình dáng đơn giản như đứa trẻ mới sinh co tay chân (gốc tượng hình) → mượn âm làm TRỢ TỪ đặt cuối câu để báo hiệu việc đã XONG hoặc vừa THAY ĐỔI.",
        "cf": "子 (zǐ – \"con, con cái\", cùng gốc hình đứa trẻ)",
        "w": "下雨了 / 太冷了 / 好了"
      }
    ],
    "colloFull": [
      {
        "zh": "下雨了",
        "py": "xià yǔ le",
        "vn": "mưa rồi"
      },
      {
        "zh": "冷了",
        "py": "lěng le",
        "vn": "lạnh rồi"
      },
      {
        "zh": "生病了",
        "py": "shēngbìng le",
        "vn": "ốm rồi"
      },
      {
        "zh": "来了",
        "py": "lái le",
        "vn": "đến rồi"
      }
    ],
    "patterns": [
      {
        "s": "câu + 了",
        "m": "Chỉ sự thay đổi: 下雨了 — trước chưa mưa, nay mưa rồi"
      },
      {
        "s": "了 đặt CUỐI câu, mang nghĩa trước chưa vậy nay đã vậy"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trời lạnh rồi, bạn mặc thêm quần áo đi.",
        "answer": "冷了，你穿衣服吧。",
        "answerPy": "Lěng le, nǐ chuān yīfu ba.",
        "note": "了 ở cuối câu chỉ sự thay đổi.",
        "pair": "……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Em trai tôi ốm rồi.",
        "answer": "我弟弟生病了。",
        "answerPy": "Wǒ dìdi shēngbìng le.",
        "note": "Trước chưa ốm, nay ốm rồi.",
        "pair": "……了"
      }
    ]
  },
  {
    "n": 6,
    "zh": "雨",
    "py": "yǔ",
    "pos": "Danh từ",
    "vn": "mưa",
    "hv": "vũ",
    "em": "☔",
    "lesson": 1,
    "ex_zh": "雨大吗？",
    "ex_py": "Yǔ dà ma?",
    "ex_vn": "Mưa to không?",
    "exList": [
      {
        "zh": "雨大吗？",
        "py": "Yǔ dà ma?",
        "vn": "Mưa to không?"
      }
    ],
    "hanzi": [
      {
        "c": "雨",
        "p": "yǔ",
        "type": "独体字 · Tượng hình",
        "st": 8,
        "ord": "一→冂→丨→丶丶丶丶",
        "rad": "雨 (vũ – tự thành bộ)",
        "mean": "mưa",
        "tip": "Hình những giọt nước rơi từ đám mây → MƯA.",
        "cf": "雪 (xuě – \"tuyết\")",
        "w": "下雨 / 大雨 / 小雨"
      }
    ],
    "colloFull": [
      {
        "zh": "下雨",
        "py": "xià yǔ",
        "vn": "mưa"
      },
      {
        "zh": "大雨",
        "py": "dà yǔ",
        "vn": "mưa to"
      },
      {
        "zh": "小雨",
        "py": "Xiǎoyǔ",
        "vn": "mưa nhỏ"
      },
      {
        "zh": "下大雨",
        "py": "xià dà yǔ",
        "vn": "trời mưa to"
      }
    ],
    "patterns": [
      {
        "s": "下 + 雨",
        "m": "Trời mưa — dùng động từ 下"
      },
      {
        "s": "雨 là chữ tượng hình — bốn chấm là hạt mưa rơi"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay mưa to quá!",
        "answer": "今天雨太大了！",
        "answerPy": "Jīntiān yǔ tài dà le!",
        "note": "大雨 — mưa to.",
        "pair": "太……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Chiều nay trời mưa to.",
        "answer": "今天下午下大雨。",
        "answerPy": "Jīntiān xiàwǔ xià dà yǔ.",
        "note": "Trời mưa dùng động từ 下.",
        "pair": "下 + N"
      }
    ]
  },
  {
    "n": 7,
    "zh": "有点儿",
    "py": "yǒudiǎnr",
    "pos": "Phó từ",
    "vn": "hơi, hơi... một chút",
    "hv": "hữu điểm nhi",
    "em": "📏",
    "lesson": 1,
    "ex_zh": "有点儿大，我觉得很冷。",
    "ex_py": "Yǒudiǎnr dà, wǒ juéde hěn lěng.",
    "ex_vn": "Hơi to ạ, em cảm thấy rất lạnh.",
    "exList": [
      {
        "zh": "有点儿大，我觉得很冷。",
        "py": "Yǒudiǎnr dà, wǒ juéde hěn lěng.",
        "vn": "Hơi to ạ, em cảm thấy rất lạnh."
      }
    ],
    "hanzi": [
      {
        "c": "有",
        "p": "yǒu",
        "type": "上下结构 · Trên-dưới",
        "st": 6,
        "ord": "𠂇(tay, biến thể) trên → 月(nguyệt/thịt) dưới",
        "rad": "月 (nguyệt – thịt/tháng)",
        "mean": "có",
        "tip": "𠂇(bàn tay) cầm nắm lấy 月(miếng thịt) → cầm được vật trong tay → CÓ.",
        "cf": "右 (yòu – \"bên phải\", cùng phần trên nhưng dưới là 口 không phải 月)",
        "w": "有点儿 / 没有 / 有的"
      },
      {
        "c": "点",
        "p": "diǎn",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "占(chiêm) trên → 灬(hỏa) dưới",
        "rad": "灬 (hỏa – lửa, biến thể 4 chấm)",
        "mean": "chấm, điểm, một chút; giờ",
        "tip": "Bộ 灬(4 chấm nhỏ tượng trưng đốm lửa) → nghĩa mở rộng thành CHẤM nhỏ, MỘT CHÚT, ĐIỂM.",
        "cf": "店 (diàn – \"cửa hàng\", cũng có 占 nhưng thêm bộ 广\")",
        "w": "有点儿 / 一点儿 / 几点"
      },
      {
        "c": "儿",
        "p": "r",
        "type": "独体字 · Tượng hình",
        "st": 2,
        "ord": "丿(phẩy) → 乚(sổ cong)",
        "rad": "儿 (nhi – tự thành bộ, người)",
        "mean": "con, trẻ nhỏ; hậu tố uốn lưỡi (儿化音)",
        "tip": "Hình người đang bước đi bằng hai chân (biến thể của 人) → dùng chỉ CON, TRẺ NHỎ; khi đứng sau âm tiết khác thì đọc lướt thành âm \"-r\".",
        "cf": "几 (jǐ – \"mấy, bao nhiêu\", hình dáng gần giống)",
        "w": "有点儿 / 一点儿 / 儿子"
      }
    ],
    "colloFull": [
      {
        "zh": "有点儿冷",
        "py": "yǒudiǎnr lěng",
        "vn": "hơi lạnh"
      },
      {
        "zh": "有点儿热",
        "py": "yǒudiǎnr rè",
        "vn": "hơi nóng"
      },
      {
        "zh": "有点儿贵",
        "py": "yǒudiǎnr guì",
        "vn": "hơi đắt"
      },
      {
        "zh": "有点儿忙",
        "py": "yǒudiǎnr máng",
        "vn": "hơi bận"
      }
    ],
    "patterns": [
      {
        "s": "有点儿 + tính từ",
        "m": "Hơi … — mang ý KHÔNG hài lòng: 有点儿冷"
      },
      {
        "s": "有点儿 đứng TRƯỚC tính từ; 一点儿 đứng SAU: 有点儿冷 / 冷一点儿"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay tôi thấy hơi lạnh.",
        "answer": "今天我觉得有点儿冷。",
        "answerPy": "Jīntiān wǒ juéde yǒudiǎnr lěng.",
        "note": "有点儿 mang ý không hài lòng.",
        "pair": "有点儿 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Bộ quần áo này hơi đắt.",
        "answer": "这件衣服有点儿贵。",
        "answerPy": "Zhè jiàn yīfu yǒudiǎnr guì.",
        "note": "有点儿 đứng TRƯỚC tính từ.",
        "pair": "有点儿 + Adj"
      }
    ]
  },
  {
    "n": 8,
    "zh": "觉得",
    "py": "juéde",
    "pos": "Động từ",
    "vn": "cảm thấy",
    "hv": "giác đắc",
    "em": "💭",
    "lesson": 1,
    "ex_zh": "有点儿大，我觉得很冷。",
    "ex_py": "Yǒudiǎnr dà, wǒ juéde hěn lěng.",
    "ex_vn": "Hơi to ạ, em cảm thấy rất lạnh.",
    "exList": [
      {
        "zh": "有点儿大，我觉得很冷。",
        "py": "Yǒudiǎnr dà, wǒ juéde hěn lěng.",
        "vn": "Hơi to ạ, em cảm thấy rất lạnh."
      }
    ],
    "hanzi": [
      {
        "c": "觉",
        "p": "jué",
        "type": "上中下结构 · Trên-giữa-dưới",
        "st": 9,
        "ord": "⺍(nét nhỏ) trên → 冖(che phủ) giữa → 见(kiến) dưới",
        "rad": "见 (kiến – nhìn, thấy)",
        "mean": "cảm thấy, nhận ra; ngủ (giấc)",
        "tip": "⺍(ánh sáng/ý nghĩ) + 冖(che trong đầu) ở trên, 见(nhìn thấy) ở dưới → đầu óc NHẬN RA điều gì đó qua những gì nhìn/cảm được → CẢM THẤY.",
        "cf": "学 (xué – \"học\", cũng có phần trên ⺍冖 giống nhưng dưới là 子\")",
        "w": "觉得 / 睡觉 / 感觉"
      },
      {
        "c": "得",
        "p": "de",
        "type": "左中右结构 · Trái-giữa-phải",
        "st": 11,
        "ord": "彳(xích) trái → 日+一 giữa → 寸(thốn) phải",
        "rad": "彳 (xích – bước chân nhỏ, đi lại)",
        "mean": "được, đạt được; (trong \"觉得\" mang nghĩa \"cảm thấy\")",
        "tip": "彳(bước chân đi tìm) + 寸(bàn tay, nắm giữ/đo lường) → đi tìm và NẮM ĐƯỢC điều mình muốn → ĐƯỢC, ĐẠT ĐƯỢC.",
        "cf": "待 (dài – \"chờ, đợi\", cũng có bộ 彳 bên trái)",
        "w": "觉得 / 得到 / 记得"
      }
    ],
    "colloFull": [
      {
        "zh": "觉得冷",
        "py": "juéde lěng",
        "vn": "thấy lạnh"
      },
      {
        "zh": "觉得好",
        "py": "juéde hǎo",
        "vn": "thấy tốt"
      },
      {
        "zh": "我觉得",
        "py": "wǒ juéde",
        "vn": "tôi thấy rằng"
      },
      {
        "zh": "不觉得",
        "py": "bù juéde",
        "vn": "không thấy"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 觉得 + mệnh đề",
        "m": "Ai đó cảm thấy …: 我觉得有点儿冷"
      },
      {
        "s": "觉得 dùng để nêu cảm nhận, ý kiến của mình"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi thấy món của nhà hàng này rất ngon.",
        "answer": "我觉得这个饭店的菜很好吃。",
        "answerPy": "Wǒ juéde zhège fàndiàn de cài hěn hǎochī.",
        "note": "觉得 dùng để nêu cảm nhận.",
        "pair": "觉得 + mệnh đề"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn thấy thời tiết ở đây thế nào?",
        "answer": "你觉得这里的天气怎么样？",
        "answerPy": "Nǐ juéde zhèli de tiānqì zěnmeyàng?",
        "note": "Câu hỏi ý kiến rất hay dùng.",
        "pair": "怎么样？"
      }
    ]
  },
  {
    "n": 9,
    "zh": "冷",
    "py": "lěng",
    "pos": "Tính từ",
    "vn": "lạnh",
    "hv": "lãnh",
    "em": "🥶",
    "lesson": 1,
    "ex_zh": "有点儿大，我觉得很冷。",
    "ex_py": "Yǒudiǎnr dà, wǒ juéde hěn lěng.",
    "ex_vn": "Hơi to ạ, em cảm thấy rất lạnh.",
    "exList": [
      {
        "zh": "有点儿大，我觉得很冷。",
        "py": "Yǒudiǎnr dà, wǒ juéde hěn lěng.",
        "vn": "Hơi to ạ, em cảm thấy rất lạnh."
      },
      {
        "zh": "是的，太冷了。",
        "py": "Shì de, tài lěng le.",
        "vn": "Đúng vậy, trời lạnh quá."
      }
    ],
    "hanzi": [
      {
        "c": "冷",
        "p": "lěng",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "冫(băng) trái → 令(lệnh) phải",
        "rad": "冫 (băng – băng giá)",
        "mean": "lạnh",
        "tip": "冫(băng giá) + 令(mượn âm) → LẠNH.",
        "cf": "令 (lìng – \"ra lệnh\")",
        "w": "太冷了 / 很冷"
      }
    ],
    "colloFull": [
      {
        "zh": "很冷",
        "py": "hěn lěng",
        "vn": "rất lạnh"
      },
      {
        "zh": "有点儿冷",
        "py": "yǒudiǎnr lěng",
        "vn": "hơi lạnh"
      },
      {
        "zh": "太冷了",
        "py": "tài lěng le",
        "vn": "lạnh quá"
      },
      {
        "zh": "不冷",
        "py": "bù lěng",
        "vn": "không lạnh"
      }
    ],
    "patterns": [
      {
        "s": "很 / 太 + 冷",
        "m": "Lạnh — nói về thời tiết"
      },
      {
        "s": "冷 có bộ 冫 (hai chấm băng) bên trái"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm qua lạnh quá!",
        "answer": "昨天太冷了！",
        "answerPy": "Zuótiān tài lěng le!",
        "note": "太……了 phải đủ hai vế.",
        "pair": "太……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Thời tiết ở đây có lạnh không?",
        "answer": "这里的天气冷吗？",
        "answerPy": "Zhèli de tiānqì lěng ma?",
        "note": "Câu hỏi có 吗 thì bỏ 很.",
        "pair": "……吗？"
      }
    ]
  },
  {
    "n": 10,
    "zh": "下",
    "py": "xià",
    "pos": "Động từ",
    "vn": "(mưa, tuyết...) rơi",
    "hv": "hạ",
    "em": "🌨️",
    "lesson": 2,
    "ex_zh": "昨天下雪了。",
    "ex_py": "Zuótiān xià xuě le.",
    "ex_vn": "Hôm qua tuyết rơi rồi.",
    "exList": [
      {
        "zh": "昨天下雪了。",
        "py": "Zuótiān xià xuě le.",
        "vn": "Hôm qua tuyết rơi rồi."
      }
    ],
    "hanzi": [
      {
        "c": "下",
        "p": "xià",
        "type": "独体字 · Chỉ sự",
        "st": 3,
        "ord": "一(ngang, mốc) → 丨(sổ) → 丶(chấm dưới)",
        "rad": "一 (nhất – nét ngang, chỉ vị trí)",
        "mean": "dưới, xuống, (mưa/tuyết) rơi",
        "tip": "Một nét ngắn nằm DƯỚI đường ngang dài → chỉ vị trí ở phía DƯỚI, sự vật từ trên RƠI XUỐNG dưới → DƯỚI, RƠI.",
        "cf": "上 (shàng – \"trên\", đối lập vị trí với 下)",
        "w": "下雪 / 下雨 / 下班"
      }
    ],
    "colloFull": [
      {
        "zh": "下雨",
        "py": "xià yǔ",
        "vn": "mưa"
      },
      {
        "zh": "下雪",
        "py": "xià xuě",
        "vn": "tuyết rơi"
      },
      {
        "zh": "桌子下",
        "py": "zhuōzi xià",
        "vn": "dưới bàn"
      },
      {
        "zh": "下课",
        "py": "xiàkè",
        "vn": "tan học"
      }
    ],
    "patterns": [
      {
        "s": "下 + 雨 / 雪",
        "m": "Trời mưa, trời tuyết"
      },
      {
        "s": "下 vừa là rơi xuống, vừa là phía dưới"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tối qua trời đổ tuyết.",
        "answer": "昨天晚上下雪了。",
        "answerPy": "Zuótiān wǎnshang xià xuě le.",
        "note": "下雨 · 下雪 — cùng một cách nói.",
        "pair": "……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Con mèo ở dưới bàn.",
        "answer": "猫在桌子下。",
        "answerPy": "Māo zài zhuōzi xià.",
        "note": "下 vừa là rơi xuống, vừa là phía dưới.",
        "pair": "在……下"
      }
    ]
  },
  {
    "n": 11,
    "zh": "雪",
    "py": "xuě",
    "pos": "Danh từ",
    "vn": "tuyết",
    "hv": "tuyết",
    "em": "❄️",
    "lesson": 2,
    "ex_zh": "昨天下雪了。",
    "ex_py": "Zuótiān xià xuě le.",
    "ex_vn": "Hôm qua tuyết rơi rồi.",
    "exList": [
      {
        "zh": "昨天下雪了。",
        "py": "Zuótiān xià xuě le.",
        "vn": "Hôm qua tuyết rơi rồi."
      }
    ],
    "hanzi": [
      {
        "c": "雪",
        "p": "xuě",
        "type": "上下结构 · Trên-dưới",
        "st": 11,
        "ord": "雨(vũ) trên → 彐 dưới",
        "rad": "雨 (vũ – mưa)",
        "mean": "tuyết",
        "tip": "Bộ 雨(mưa) ở trên → trời lạnh khiến mưa đóng băng thành TUYẾT.",
        "cf": "雨 (yǔ – \"mưa\", thiếu phần dưới)",
        "w": "下雪"
      }
    ],
    "colloFull": [
      {
        "zh": "下雪",
        "py": "xià xuě",
        "vn": "tuyết rơi"
      },
      {
        "zh": "大雪",
        "py": "dà xuě",
        "vn": "tuyết lớn"
      },
      {
        "zh": "下雪了",
        "py": "xià xuě le",
        "vn": "tuyết rơi rồi"
      },
      {
        "zh": "看雪",
        "py": "kàn xuě",
        "vn": "ngắm tuyết"
      }
    ],
    "patterns": [
      {
        "s": "下 + 雪",
        "m": "Trời đổ tuyết — dùng động từ 下"
      },
      {
        "s": "下雨 · 下雪 — cùng một cách nói về thời tiết"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tuyết rơi rồi, các em nhỏ đều rất vui.",
        "answer": "下雪了，小朋友们很高兴。",
        "answerPy": "Xià xuě le, xiǎopéngyoumen hěn gāoxìng.",
        "note": "下雪 dùng động từ 下.",
        "pair": "……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn đi Trung Quốc ngắm tuyết.",
        "answer": "我想去中国看雪。",
        "answerPy": "Wǒ xiǎng qù Zhōngguó kàn xuě.",
        "note": "看雪 — ngắm tuyết.",
        "pair": "想 + V"
      }
    ]
  },
  {
    "n": 12,
    "zh": "来",
    "py": "lái",
    "pos": "Động từ",
    "vn": "đến",
    "hv": "lai",
    "em": "🚶",
    "lesson": 2,
    "ex_zh": "你昨天没来公司，生病了？",
    "ex_py": "Nǐ zuótiān méi lái gōngsī, shēngbìng le?",
    "ex_vn": "Hôm qua bạn không đến công ty, bị ốm à?",
    "exList": [
      {
        "zh": "你昨天没来公司，生病了？",
        "py": "Nǐ zuótiān méi lái gōngsī, shēngbìng le?",
        "vn": "Hôm qua bạn không đến công ty, bị ốm à?"
      }
    ],
    "hanzi": [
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
        "w": "来公司 / 回来"
      }
    ],
    "colloFull": [
      {
        "zh": "来这里",
        "py": "lái zhèlǐ",
        "vn": "đến đây"
      },
      {
        "zh": "来公司",
        "py": "lái gōngsī",
        "vn": "tới công ty"
      },
      {
        "zh": "不来",
        "py": "bù lái",
        "vn": "không đến"
      },
      {
        "zh": "来了",
        "py": "lái le",
        "vn": "đến rồi"
      }
    ],
    "patterns": [
      {
        "s": "来 + nơi chốn",
        "m": "Đến đâu — lại gần người nói"
      },
      {
        "s": "来 (lại gần) ↔ 去 (rời xa) — nhìn từ chỗ người nói"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Ngày mai bạn có đến công ty không?",
        "answer": "明天你来公司吗？",
        "answerPy": "Míngtiān nǐ lái gōngsī ma?",
        "note": "来 là lại gần người nói, 去 là rời xa.",
        "pair": "……吗？"
      },
      {
        "promptLang": "vi",
        "prompt": "Thầy đến rồi.",
        "answer": "老师来了。",
        "answerPy": "Lǎoshī lái le.",
        "note": "来了 — đến rồi.",
        "pair": "……了"
      }
    ]
  },
  {
    "n": 13,
    "zh": "公司",
    "py": "gōngsī",
    "pos": "Danh từ",
    "vn": "công ty",
    "hv": "công ti",
    "em": "🏢",
    "lesson": 2,
    "ex_zh": "你昨天没来公司，生病了？",
    "ex_py": "Nǐ zuótiān méi lái gōngsī, shēngbìng le?",
    "ex_vn": "Hôm qua bạn không đến công ty, bị ốm à?",
    "exList": [
      {
        "zh": "你昨天没来公司，生病了？",
        "py": "Nǐ zuótiān méi lái gōngsī, shēngbìng le?",
        "vn": "Hôm qua bạn không đến công ty, bị ốm à?"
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
        "w": "公司 / 公园 / 老公"
      },
      {
        "c": "司",
        "p": "sī",
        "type": "半包围结构 · Bán bao vây",
        "st": 5,
        "ord": "𠃌(bao trên-trái) → 一 → 口(khẩu) bên trong",
        "rad": "口 (khẩu – miệng)",
        "mean": "ty, ban, cơ quan quản lý; điều hành",
        "tip": "Hình người đứng trên cao dùng 口(miệng) ra lệnh, điều hành công việc → QUẢN LÝ, ĐIỀU HÀNH; ghép với 公 thành \"công ty\" – nơi được điều hành chung.",
        "cf": "同 (tóng – \"giống nhau\", khung ngoài gần giống nhưng khác phần trong\")",
        "w": "公司 / 司机 / 上司"
      }
    ],
    "colloFull": [
      {
        "zh": "去公司",
        "py": "qù gōngsī",
        "vn": "đến công ty"
      },
      {
        "zh": "在公司",
        "py": "zài gōngsī",
        "vn": "ở công ty"
      },
      {
        "zh": "公司的人",
        "py": "gōngsī de rén",
        "vn": "người của công ty"
      },
      {
        "zh": "来公司",
        "py": "lái gōngsī",
        "vn": "tới công ty"
      }
    ],
    "patterns": [
      {
        "s": "去 / 在 + 公司",
        "m": "Đi công ty, ở công ty"
      },
      {
        "s": "公 + 司",
        "m": "Nơi làm việc chung — cùng kiểu với 商店 · 书店"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chị tôi làm việc ở công ty này.",
        "answer": "我姐姐在这个公司工作。",
        "answerPy": "Wǒ jiějie zài zhège gōngsī gōngzuò.",
        "note": "Nơi chốn đứng trước động từ.",
        "pair": "在……工作"
      },
      {
        "promptLang": "vi",
        "prompt": "Mấy giờ bạn về công ty?",
        "answer": "你几点回公司？",
        "answerPy": "Nǐ jǐ diǎn huí gōngsī?",
        "note": "回公司 — về công ty.",
        "pair": "几点……？"
      }
    ]
  },
  {
    "n": 14,
    "zh": "生病",
    "py": "shēngbìng",
    "pos": "Động từ",
    "vn": "ốm, bị ốm, bị bệnh",
    "hv": "sinh bệnh",
    "em": "🤒",
    "lesson": 2,
    "ex_zh": "你昨天没来公司，生病了？",
    "ex_py": "Nǐ zuótiān méi lái gōngsī, shēngbìng le?",
    "ex_vn": "Hôm qua bạn không đến công ty, bị ốm à?",
    "exList": [
      {
        "zh": "你昨天没来公司，生病了？",
        "py": "Nǐ zuótiān méi lái gōngsī, shēngbìng le?",
        "vn": "Hôm qua bạn không đến công ty, bị ốm à?"
      }
    ],
    "hanzi": [
      {
        "c": "病",
        "p": "bìng",
        "type": "半包围 · Bán bao (疒)",
        "st": 10,
        "ord": "疒(bộ bệnh) → 丙 bên trong",
        "rad": "疒 (nạch – bệnh tật)",
        "mean": "bệnh, ốm",
        "tip": "Bộ 疒 = hình người nằm trên giường bệnh. Thấy 疒 → nghĩ ngay tới ỐM ĐAU.",
        "cf": "痛 (tòng – cùng bộ 疒)",
        "w": "生病 / 看病"
      },
      {
        "c": "生",
        "p": "shēng",
        "type": "独体字 · Chữ đơn",
        "st": 5,
        "ord": "丿→一→丨→一→一",
        "rad": "生 (sinh – tự thành bộ)",
        "mean": "sinh ra, sống, mọc lên; (sinh) bệnh",
        "tip": "Hình mầm cây (屮) đang mọc lên khỏi mặt đất (一) → SINH RA, SỐNG, MỌC LÊN; \"生病\" nghĩa là \"sinh ra bệnh\" → bị ốm.",
        "cf": "牛 (niú – \"con bò\", hình dáng gần giống nhưng thiếu nét ngang trên đầu)",
        "w": "生病 / 学生 / 先生"
      }
    ],
    "colloFull": [
      {
        "zh": "生病了",
        "py": "shēngbìng le",
        "vn": "ốm rồi"
      },
      {
        "zh": "没生病",
        "py": "méi shēngbìng",
        "vn": "không ốm"
      },
      {
        "zh": "生病的孩子",
        "py": "shēngbìng de háizi",
        "vn": "đứa trẻ bị ốm"
      },
      {
        "zh": "生病的时候",
        "py": "shēngbìng de shíhou",
        "vn": "lúc bị ốm"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 生病 + 了",
        "m": "Ai đó bị ốm rồi"
      },
      {
        "s": "生病 (bị ốm) → 看病 (đi khám) → 吃药 (uống thuốc)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay tôi ốm rồi, không đi làm được.",
        "answer": "今天我生病了，不能上班。",
        "answerPy": "Jīntiān wǒ shēngbìng le, bù néng shàngbān.",
        "note": "不能 — không thể, do hoàn cảnh không cho phép.",
        "pair": "……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Lúc bị ốm bạn nên uống nhiều nước nóng.",
        "answer": "生病的时候你要多喝热水。",
        "answerPy": "Shēngbìng de shíhou nǐ yào duō hē rèshuǐ.",
        "note": "生病的时候 — lúc bị ốm.",
        "pair": "要 + V"
      }
    ]
  },
  {
    "n": 15,
    "zh": "看病",
    "py": "kànbìng",
    "pos": "Động từ",
    "vn": "khám bệnh",
    "hv": "khán bệnh",
    "em": "🏥",
    "lesson": 2,
    "ex_zh": "对，我昨天去医院看病了。",
    "ex_py": "Duì, wǒ zuótiān qù yīyuàn kànbìng le.",
    "ex_vn": "Đúng vậy, hôm qua em đi bệnh viện khám bệnh.",
    "exList": [
      {
        "zh": "对，我昨天去医院看病了。",
        "py": "Duì, wǒ zuótiān qù yīyuàn kànbìng le.",
        "vn": "Đúng vậy, hôm qua em đi bệnh viện khám bệnh."
      }
    ],
    "hanzi": [
      {
        "c": "看",
        "p": "kàn",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "手(thủ, biến thể) trên → 目(mục) dưới",
        "rad": "目 (mục – mắt)",
        "mean": "xem, nhìn; khám (bệnh)",
        "tip": "Bàn 手(tay) che lên trên 目(mắt) như đang nhìn ra xa cho rõ → XEM, NHÌN; dùng với bệnh viện/bác sĩ → KHÁM (bệnh).",
        "cf": "着 (zhe/zháo – cũng có 目 ở dưới nhưng phần trên là 羊\")",
        "w": "看病 / 看书 / 看电视"
      },
      {
        "c": "病",
        "p": "bìng",
        "type": "半包围 · Bán bao (疒)",
        "st": 10,
        "ord": "疒(bộ bệnh) → 丙 bên trong",
        "rad": "疒 (nạch – bệnh tật)",
        "mean": "bệnh, ốm",
        "tip": "Bộ 疒 = hình người nằm trên giường bệnh. Thấy 疒 → nghĩ ngay tới ỐM ĐAU.",
        "cf": "痛 (tòng – cùng bộ 疒)",
        "w": "看病 / 生病 / 看医生"
      }
    ],
    "colloFull": [
      {
        "zh": "去医院看病",
        "py": "qù yīyuàn kànbìng",
        "vn": "đi bệnh viện khám"
      },
      {
        "zh": "看病的人",
        "py": "kànbìng de rén",
        "vn": "người đi khám"
      },
      {
        "zh": "给他看病",
        "py": "gěi tā kànbìng",
        "vn": "khám cho anh ấy"
      },
      {
        "zh": "来看病",
        "py": "lái kànbìng",
        "vn": "đến khám"
      }
    ],
    "patterns": [
      {
        "s": "去 + 医院 + 看病",
        "m": "Đi bệnh viện khám bệnh"
      },
      {
        "s": "看病 dùng cho cả người bệnh lẫn bác sĩ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chiều nay tôi đi bệnh viện khám bệnh.",
        "answer": "今天下午我去医院看病。",
        "answerPy": "Jīntiān xiàwǔ wǒ qù yīyuàn kànbìng.",
        "note": "去医院看病 — đi bệnh viện khám.",
        "pair": "去 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Bác sĩ đang khám cho anh ấy.",
        "answer": "医生正在给他看病。",
        "answerPy": "Yīshēng zhèngzài gěi tā kànbìng.",
        "note": "给 + người + động từ — làm gì cho ai.",
        "pair": "正在 + V"
      }
    ]
  },
  {
    "n": 16,
    "zh": "病",
    "py": "bìng",
    "pos": "Động từ",
    "vn": "ốm, bị ốm, bị bệnh",
    "hv": "bệnh",
    "em": "🤢",
    "lesson": 3,
    "ex_zh": "医生，我病了。",
    "ex_py": "Yīshēng, wǒ bìng le.",
    "ex_vn": "Thưa bác sĩ, tôi bị ốm rồi.",
    "exList": [
      {
        "zh": "医生，我病了。",
        "py": "Yīshēng, wǒ bìng le.",
        "vn": "Thưa bác sĩ, tôi bị ốm rồi."
      }
    ],
    "hanzi": [
      {
        "c": "病",
        "p": "bìng",
        "type": "半包围 · Bán bao (疒)",
        "st": 10,
        "ord": "疒(bộ bệnh) → 丙 bên trong",
        "rad": "疒 (nạch – bệnh tật)",
        "mean": "bệnh, ốm",
        "tip": "Bộ 疒 = hình người nằm trên giường bệnh. Thấy 疒 → nghĩ ngay tới ỐM ĐAU.",
        "cf": "痛 (tòng – cùng bộ 疒)",
        "w": "病了 / 生病 / 看病"
      }
    ],
    "colloFull": [
      {
        "zh": "生病",
        "py": "shēngbìng",
        "vn": "bị ốm"
      },
      {
        "zh": "看病",
        "py": "kànbìng",
        "vn": "khám bệnh"
      },
      {
        "zh": "病人",
        "py": "bìngrén",
        "vn": "bệnh nhân"
      },
      {
        "zh": "他的病",
        "py": "tā de bìng",
        "vn": "bệnh của anh ấy"
      }
    ],
    "patterns": [
      {
        "s": "生 / 看 + 病",
        "m": "Bị ốm, khám bệnh"
      },
      {
        "s": "病 nằm trong 生病 · 看病 · 病人 — cùng một gốc nghĩa"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bệnh của anh ấy không nặng lắm.",
        "answer": "他的病不太大。",
        "answerPy": "Tā de bìng bú tài dà.",
        "note": "不太 — không … lắm.",
        "pair": "不太 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm nay bệnh viện có rất nhiều người đi khám.",
        "answer": "今天医院有很多看病的人。",
        "answerPy": "Jīntiān yīyuàn yǒu hěn duō kànbìng de rén.",
        "note": "看病的人 — người đi khám.",
        "pair": "……有……"
      }
    ]
  },
  {
    "n": 17,
    "zh": "一点儿",
    "py": "yìdiǎnr",
    "pos": "Số lượng từ",
    "vn": "một chút, một ít",
    "hv": "nhất điểm nhi",
    "em": "🤏",
    "lesson": 3,
    "ex_zh": "好的，吃一点儿药，今天休息半天吧。",
    "ex_py": "Hǎo de, chī yìdiǎnr yào, jīntiān xiūxi bàn tiān ba.",
    "ex_vn": "Được rồi, uống một ít thuốc nhé, hôm nay nghỉ ngơi nửa ngày nhé.",
    "exList": [
      {
        "zh": "好的，吃一点儿药，今天休息半天吧。",
        "py": "Hǎo de, chī yìdiǎnr yào, jīntiān xiūxi bàn tiān ba.",
        "vn": "Được rồi, uống một ít thuốc nhé, hôm nay nghỉ ngơi nửa ngày nhé."
      }
    ],
    "hanzi": [
      {
        "c": "一",
        "p": "yì",
        "type": "独体字 · Chỉ sự",
        "st": 1,
        "ord": "一 (một nét ngang duy nhất)",
        "rad": "一 (nhất – tự thành bộ, số một)",
        "mean": "một, số 1",
        "tip": "Một nét NGANG đơn giản nhất, tượng trưng cho đơn vị ÍT NHẤT, MỘT → SỐ MỘT. (Ở đây đọc biến điệu thành \"yì\" vì đứng trước 点 mang thanh 3.)",
        "cf": "二 (èr – \"số hai\", thêm một nét ngang thứ hai)",
        "w": "一点儿 / 一起 / 第一"
      },
      {
        "c": "点",
        "p": "diǎn",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "占(chiêm) trên → 灬(hỏa) dưới",
        "rad": "灬 (hỏa – lửa, biến thể 4 chấm)",
        "mean": "chấm, điểm, một chút; giờ",
        "tip": "Bộ 灬(4 chấm nhỏ tượng trưng đốm lửa) → nghĩa mở rộng thành CHẤM nhỏ, MỘT CHÚT, ĐIỂM.",
        "cf": "店 (diàn – \"cửa hàng\", cũng có 占 nhưng thêm bộ 广\")",
        "w": "一点儿 / 有点儿 / 几点"
      },
      {
        "c": "儿",
        "p": "r",
        "type": "独体字 · Tượng hình",
        "st": 2,
        "ord": "丿(phẩy) → 乚(sổ cong)",
        "rad": "儿 (nhi – tự thành bộ, người)",
        "mean": "con, trẻ nhỏ; hậu tố uốn lưỡi (儿化音)",
        "tip": "Hình người đang bước đi bằng hai chân (biến thể của 人) → dùng chỉ CON, TRẺ NHỎ; khi đứng sau âm tiết khác thì đọc lướt thành âm \"-r\".",
        "cf": "几 (jǐ – \"mấy, bao nhiêu\", hình dáng gần giống)",
        "w": "一点儿 / 有点儿 / 儿子"
      }
    ],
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
        "zh": "冷一点儿",
        "py": "lěng yìdiǎnr",
        "vn": "lạnh hơn chút"
      },
      {
        "zh": "喝一点儿热水",
        "py": "hē yìdiǎnr rè shuǐ",
        "vn": "uống chút nước nóng"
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
        "prompt": "Bạn uống một chút nước nóng đi.",
        "answer": "你喝一点儿热水吧。",
        "answerPy": "Nǐ hē yìdiǎnr rèshuǐ ba.",
        "note": "一点儿 + danh từ — một chút cái gì.",
        "pair": "……吧"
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
    "n": 18,
    "zh": "药",
    "py": "yào",
    "pos": "Danh từ",
    "vn": "thuốc",
    "hv": "dược",
    "em": "💊",
    "lesson": 3,
    "ex_zh": "好的，吃一点儿药，今天休息半天吧。",
    "ex_py": "Hǎo de, chī yìdiǎnr yào, jīntiān xiūxi bàn tiān ba.",
    "ex_vn": "Được rồi, uống một ít thuốc nhé, hôm nay nghỉ ngơi nửa ngày nhé.",
    "exList": [
      {
        "zh": "好的，吃一点儿药，今天休息半天吧。",
        "py": "Hǎo de, chī yìdiǎnr yào, jīntiān xiūxi bàn tiān ba.",
        "vn": "Được rồi, uống một ít thuốc nhé, hôm nay nghỉ ngơi nửa ngày nhé."
      }
    ],
    "hanzi": [
      {
        "c": "药",
        "p": "yào",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "艹(thảo đầu) trên → 约(ước) dưới",
        "rad": "艹 (thảo – cỏ cây)",
        "mean": "thuốc",
        "tip": "Bộ 艹(cỏ) ở trên → thuốc xưa làm từ cây cỏ, thảo dược.",
        "cf": "约 (yuē – \"hẹn\", thiếu 艹)",
        "w": "吃药 / 一点儿药"
      }
    ],
    "colloFull": [
      {
        "zh": "吃药",
        "py": "chī yào",
        "vn": "uống thuốc"
      },
      {
        "zh": "买药",
        "py": "mǎi yào",
        "vn": "mua thuốc"
      },
      {
        "zh": "一些药",
        "py": "yìxiē yào",
        "vn": "một ít thuốc"
      },
      {
        "zh": "医生的药",
        "py": "yīshēng de yào",
        "vn": "thuốc của bác sĩ"
      }
    ],
    "patterns": [
      {
        "s": "吃 + 药",
        "m": "Uống thuốc — tiếng Trung nói 吃药, không nói 喝药"
      },
      {
        "s": "药 có bộ 艹 (cỏ) ở trên — thuốc xưa làm từ cây cỏ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Uống thuốc rồi bạn đi ngủ đi.",
        "answer": "吃药后你去睡觉吧。",
        "answerPy": "Chī yào hòu nǐ qù shuìjiào ba.",
        "note": "Tiếng Trung nói 吃药, không nói 喝药.",
        "pair": "……后"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn đi mua một ít thuốc.",
        "answer": "我想去买一些药。",
        "answerPy": "Wǒ xiǎng qù mǎi yìxiē yào.",
        "note": "一些药 — một ít thuốc.",
        "pair": "想 + V"
      }
    ]
  },
  {
    "n": 19,
    "zh": "天",
    "py": "tiān",
    "pos": "Lượng từ",
    "vn": "ngày",
    "hv": "thiên",
    "em": "📆",
    "lesson": 3,
    "ex_zh": "今天休息半天吧。",
    "ex_py": "Jīntiān xiūxi bàn tiān ba.",
    "ex_vn": "Hôm nay nghỉ ngơi nửa ngày nhé.",
    "exList": [
      {
        "zh": "今天休息半天吧。",
        "py": "Jīntiān xiūxi bàn tiān ba.",
        "vn": "Hôm nay nghỉ ngơi nửa ngày nhé."
      }
    ],
    "hanzi": [
      {
        "c": "天",
        "p": "tiān",
        "type": "独体字 · Chỉ sự",
        "st": 4,
        "ord": "一→一→丿→㇏",
        "rad": "大 (đại – to lớn)",
        "mean": "ngày, trời",
        "tip": "Nét ngang trên cùng tượng trưng bầu TRỜI, đặt trên 大(người dang tay) → một vòng mặt trời mọc-lặn trên bầu trời tính là một NGÀY.",
        "cf": "太 (tài – \"quá, thái\", cũng từ 大 thêm dấu chấm)",
        "w": "半天 / 今天 / 明天"
      }
    ],
    "colloFull": [
      {
        "zh": "三天",
        "py": "sān tiān",
        "vn": "ba ngày"
      },
      {
        "zh": "几天",
        "py": "jǐ tiān",
        "vn": "mấy ngày"
      },
      {
        "zh": "一天",
        "py": "yì tiān",
        "vn": "một ngày"
      },
      {
        "zh": "两天",
        "py": "liǎng tiān",
        "vn": "hai ngày"
      }
    ],
    "patterns": [
      {
        "s": "số + 天",
        "m": "Bao nhiêu ngày: 三天 — 天 tự làm lượng từ"
      },
      {
        "s": "✗ 三个天 → ✓ 三天",
        "m": "天 · 年 · 岁 đều không cần thêm 个"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi ốm ba ngày rồi.",
        "answer": "我生病三天了。",
        "answerPy": "Wǒ shēngbìng sān tiān le.",
        "note": "天 tự làm lượng từ, không thêm 个.",
        "pair": "……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Mấy ngày nay trời đều mưa.",
        "answer": "这几天都下雨。",
        "answerPy": "Zhè jǐ tiān dōu xià yǔ.",
        "note": "几天 — mấy ngày.",
        "pair": "都 + V"
      }
    ]
  },
  {
    "n": 20,
    "zh": "回",
    "py": "huí",
    "pos": "Động từ",
    "vn": "về, quay về",
    "hv": "hồi",
    "em": "🏠",
    "lesson": 3,
    "ex_zh": "回家后再喝些热水。",
    "ex_py": "Huí jiā hòu zài hē xiē rè shuǐ.",
    "ex_vn": "Sau khi về nhà nhớ uống thêm ít nước ấm nhé.",
    "exList": [
      {
        "zh": "回家后再喝些热水。",
        "py": "Huí jiā hòu zài hē xiē rè shuǐ.",
        "vn": "Sau khi về nhà nhớ uống thêm ít nước ấm nhé."
      }
    ],
    "hanzi": [
      {
        "c": "回",
        "p": "huí",
        "type": "全包围结构 · Bao vây hoàn toàn",
        "st": 6,
        "ord": "囗(vi) ngoài → 口(khẩu) trong",
        "rad": "囗 (vi – vây quanh)",
        "mean": "trở về, về",
        "tip": "Hình vòng xoáy đi rồi lại vòng về điểm cũ → TRỞ VỀ.",
        "cf": "回 dễ nhầm 囘 (dị thể cổ)",
        "w": "回家 / 回来"
      }
    ],
    "colloFull": [
      {
        "zh": "回家",
        "py": "huí jiā",
        "vn": "về nhà"
      },
      {
        "zh": "回公司",
        "py": "huí gōngsī",
        "vn": "về công ty"
      },
      {
        "zh": "回学校",
        "py": "huí xuéxiào",
        "vn": "về trường"
      },
      {
        "zh": "回来",
        "py": "huílái",
        "vn": "quay về"
      }
    ],
    "patterns": [
      {
        "s": "回 + nơi chốn",
        "m": "Về đâu: 回家 — không cần giới từ"
      },
      {
        "s": "回 (về chỗ cũ) ≠ 去 (đi đến một nơi)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mưa rồi, chúng ta về nhà thôi.",
        "answer": "下雨了，我们回家吧。",
        "answerPy": "Xià yǔ le, wǒmen huí jiā ba.",
        "note": "回家 không cần giới từ.",
        "pair": "……吧"
      },
      {
        "promptLang": "vi",
        "prompt": "Mấy giờ bạn về trường?",
        "answer": "你几点回学校？",
        "answerPy": "Nǐ jǐ diǎn huí xuéxiào?",
        "note": "回 là về chỗ cũ, 去 là đi đến một nơi.",
        "pair": "几点……？"
      }
    ]
  },
  {
    "n": 21,
    "zh": "再",
    "py": "zài",
    "pos": "Phó từ",
    "vn": "sau đó, mới (chỉ trình tự)",
    "hv": "tái",
    "em": "➡️",
    "lesson": 3,
    "ex_zh": "回家后再喝些热水。",
    "ex_py": "Huí jiā hòu zài hē xiē rè shuǐ.",
    "ex_vn": "Sau khi về nhà nhớ uống thêm ít nước ấm nhé.",
    "exList": [
      {
        "zh": "回家后再喝些热水。",
        "py": "Huí jiā hòu zài hē xiē rè shuǐ.",
        "vn": "Sau khi về nhà nhớ uống thêm ít nước ấm nhé."
      }
    ],
    "hanzi": [
      {
        "c": "再",
        "p": "zài",
        "type": "独体字 · Chữ đơn",
        "st": 6,
        "ord": "一(trên) → 冂(khung bao) → 二(hai nét ngang bên trong)",
        "rad": "冂 (quynh – khung bao ngoài)",
        "mean": "lại, thêm lần nữa, sau đó",
        "tip": "Một lớp KHUNG 冂 bao thêm bên ngoài, bên trong lại có thêm nét → ý LẶP LẠI, THÊM MỘT LẦN NỮA → LẠI, SAU ĐÓ.",
        "cf": "冉 (rǎn – \"dần dần\", thiếu nét ngang trên cùng so với 再\")",
        "w": "再见 / 再来 / 回家后再"
      }
    ],
    "colloFull": [
      {
        "zh": "再来",
        "py": "zài lái",
        "vn": "lại đến"
      },
      {
        "zh": "再说",
        "py": "zài shuō",
        "vn": "nói lại"
      },
      {
        "zh": "再见",
        "py": "zàijiàn",
        "vn": "tạm biệt"
      },
      {
        "zh": "再吃一点儿",
        "py": "zài chī yìdiǎnr",
        "vn": "ăn thêm một chút"
      }
    ],
    "patterns": [
      {
        "s": "再 + động từ",
        "m": "Làm lại lần nữa: 再来 · 再说"
      },
      {
        "s": "再见 nghĩa đen là gặp (见) lại (再)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn ăn thêm một chút đi.",
        "answer": "你再吃一点儿吧。",
        "answerPy": "Nǐ zài chī yìdiǎnr ba.",
        "note": "再 + động từ — làm thêm lần nữa.",
        "pair": "……吧"
      },
      {
        "promptLang": "vi",
        "prompt": "Ngày mai mời bạn lại đến nhé.",
        "answer": "明天请你再来吧。",
        "answerPy": "Míngtiān qǐng nǐ zài lái ba.",
        "note": "再来 — lại đến.",
        "pair": "请 + V"
      }
    ]
  },
  {
    "n": 22,
    "zh": "喝",
    "py": "hē",
    "pos": "Động từ",
    "vn": "uống",
    "hv": "hát",
    "em": "🥤",
    "lesson": 3,
    "ex_zh": "回家后再喝些热水。",
    "ex_py": "Huí jiā hòu zài hē xiē rè shuǐ.",
    "ex_vn": "Sau khi về nhà nhớ uống thêm ít nước ấm nhé.",
    "exList": [
      {
        "zh": "回家后再喝些热水。",
        "py": "Huí jiā hòu zài hē xiē rè shuǐ.",
        "vn": "Sau khi về nhà nhớ uống thêm ít nước ấm nhé."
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
        "w": "喝水 / 喝热水"
      }
    ],
    "colloFull": [
      {
        "zh": "喝水",
        "py": "hē shuǐ",
        "vn": "uống nước"
      },
      {
        "zh": "喝热水",
        "py": "hē rè shuǐ",
        "vn": "uống nước nóng"
      },
      {
        "zh": "喝牛奶",
        "py": "hē niúnǎi",
        "vn": "uống sữa"
      },
      {
        "zh": "想喝",
        "py": "xiǎng hē",
        "vn": "muốn uống"
      }
    ],
    "patterns": [
      {
        "s": "喝 + đồ uống",
        "m": "Uống cái gì: 喝水"
      },
      {
        "s": "喝 (uống) ≠ 吃 (ăn) — nhưng thuốc thì nói 吃药"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Lúc bị ốm phải uống nhiều nước nóng.",
        "answer": "生病的时候要多喝热水。",
        "answerPy": "Shēngbìng de shíhou yào duō hē rèshuǐ.",
        "note": "喝热水 — uống nước nóng.",
        "pair": "要 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn muốn uống gì?",
        "answer": "你想喝什么？",
        "answerPy": "Nǐ xiǎng hē shénme?",
        "note": "Câu có 什么 thì không thêm 吗.",
        "pair": "……什么？"
      }
    ]
  },
  {
    "n": 23,
    "zh": "热",
    "py": "rè",
    "pos": "Tính từ",
    "vn": "nóng, ấm",
    "hv": "nhiệt",
    "em": "🔥",
    "lesson": 3,
    "ex_zh": "回家后再喝些热水。",
    "ex_py": "Huí jiā hòu zài hē xiē rè shuǐ.",
    "ex_vn": "Sau khi về nhà nhớ uống thêm ít nước ấm nhé.",
    "exList": [
      {
        "zh": "回家后再喝些热水。",
        "py": "Huí jiā hòu zài hē xiē rè shuǐ.",
        "vn": "Sau khi về nhà nhớ uống thêm ít nước ấm nhé."
      }
    ],
    "hanzi": [
      {
        "c": "热",
        "p": "rè",
        "type": "上下结构 · Trên-dưới",
        "st": 10,
        "ord": "执(biến thể) trên → 灬(hỏa) dưới",
        "rad": "灬 (hỏa – lửa, phần dưới)",
        "mean": "nóng",
        "tip": "执(cầm nắm) + 灬(lửa) → cầm phải vật có lửa → NÓNG.",
        "cf": "势 (shì – \"thế lực\")",
        "w": "热水 / 太热了"
      }
    ],
    "colloFull": [
      {
        "zh": "很热",
        "py": "hěn rè",
        "vn": "rất nóng"
      },
      {
        "zh": "有点儿热",
        "py": "yǒudiǎnr rè",
        "vn": "hơi nóng"
      },
      {
        "zh": "热水",
        "py": "rè shuǐ",
        "vn": "nước nóng"
      },
      {
        "zh": "太热了",
        "py": "tài rè le",
        "vn": "nóng quá"
      }
    ],
    "patterns": [
      {
        "s": "很 / 太 + 热",
        "m": "Nóng — nói về thời tiết hoặc đồ vật"
      },
      {
        "s": "热 ↔ 冷",
        "m": "Nóng ↔ lạnh"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay nóng quá!",
        "answer": "今天太热了！",
        "answerPy": "Jīntiān tài rè le!",
        "note": "热 ↔ 冷 — nóng và lạnh.",
        "pair": "太……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi thấy hôm nay hơi nóng.",
        "answer": "我觉得今天有点儿热。",
        "answerPy": "Wǒ juéde jīntiān yǒudiǎnr rè.",
        "note": "有点儿 mang ý không hài lòng.",
        "pair": "有点儿 + Adj"
      }
    ]
  },
  {
    "n": 24,
    "zh": "水",
    "py": "shuǐ",
    "pos": "Danh từ",
    "vn": "nước",
    "hv": "thủy",
    "em": "💧",
    "lesson": 3,
    "ex_zh": "回家后再喝些热水。",
    "ex_py": "Huí jiā hòu zài hē xiē rè shuǐ.",
    "ex_vn": "Sau khi về nhà nhớ uống thêm ít nước ấm nhé.",
    "exList": [
      {
        "zh": "回家后再喝些热水。",
        "py": "Huí jiā hòu zài hē xiē rè shuǐ.",
        "vn": "Sau khi về nhà nhớ uống thêm ít nước ấm nhé."
      }
    ],
    "hanzi": [
      {
        "c": "水",
        "p": "shuǐ",
        "type": "独体字 · Tượng hình",
        "st": 4,
        "ord": "丨→𠃌→丿→㇏",
        "rad": "水 (thuỷ – tự thành bộ)",
        "mean": "nước",
        "tip": "Hình dòng nước chảy uốn lượn → NƯỚC.",
        "cf": "冰 (bīng – \"băng\")",
        "w": "热水 / 喝水"
      }
    ],
    "colloFull": [
      {
        "zh": "喝水",
        "py": "hē shuǐ",
        "vn": "uống nước"
      },
      {
        "zh": "热水",
        "py": "rè shuǐ",
        "vn": "nước nóng"
      },
      {
        "zh": "一点儿水",
        "py": "yìdiǎnr shuǐ",
        "vn": "một chút nước"
      },
      {
        "zh": "一杯水",
        "py": "yì bēi shuǐ",
        "vn": "một cốc nước"
      }
    ],
    "patterns": [
      {
        "s": "喝 + 水",
        "m": "Uống nước"
      },
      {
        "s": "水 là chữ tượng hình — nét giữa là dòng chảy"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn uống một chút nước.",
        "answer": "我想喝一点儿水。",
        "answerPy": "Wǒ xiǎng hē yìdiǎnr shuǐ.",
        "note": "喝水 — uống nước.",
        "pair": "想 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Trên bàn có một cốc nước nóng.",
        "answer": "桌子上有一杯热水。",
        "answerPy": "Zhuōzi shang yǒu yì bēi rèshuǐ.",
        "note": "一杯水 — một cốc nước.",
        "pair": "nơi chốn + 有 + N"
      }
    ]
  }
];

var wuData = [
  {img:'/images/hsk1v3-bai-12/xiayu.jpg',label:'下雨',py:'xià yǔ',letter:'A'},
  {img:'/images/hsk1v3-bai-12/leng.jpg',label:'冷',py:'lěng',letter:'B'},
  {img:'/images/hsk1v3-bai-12/shengbing.jpg',label:'生病',py:'shēngbìng',letter:'C'},
  {img:'/images/hsk1v3-bai-12/kanbing.jpg',label:'看病',py:'kànbìng',letter:'D'},
  {img:'/images/hsk1v3-bai-12/xue.jpg',label:'雪',py:'xuě',letter:'E'},
  {img:'/images/hsk1v3-bai-12/shui.jpg',label:'水',py:'shuǐ',letter:'F'},
];

// ══════════════════════════════════════════
// LUYỆN TẬP SÁCH BÀI TẬP (New HSK Course 1 Workbook, Bài 12: Ngữ âm + Hán tự + Mô phỏng đề thi)
// ══════════════════════════════════════════
var wbData = {
  sections: [
    {
      title: 'Ngữ âm',
      audio: '/audio/hsk1v3-bai-12/wb-yuyin.mp3',
      blocks: [
        { type: 'tonemc', caption: 'Phân biệt thanh điệu — chọn âm tiết có thanh điệu KHÁC trong nhóm',
          items: [
            {before:'', after:'', answer:'shuì', options:['shuǐ','shuì','hěn']},
            {before:'', after:'', answer:'wèntí', options:['wèntí','kànbìng','diànshì']},
            {before:'', after:'', answer:'fēicháng', options:['gāoxìng','fēicháng','zhīdào']},
            {before:'', after:'', answer:'duìbuqǐ', options:['qù chāoshì','zài shāngdiàn','duìbuqǐ']}
          ] },
        { type: 'pymatch', caption: 'Nghe âm tiết, ghép với từ đúng',
          items: [{py:'nǐ hǎo', hz:'你好'}, {py:'míngzi', hz:'名字'}, {py:'Zhōngguó', hz:'中国'}, {py:'lǎoshī', hz:'老师'}, {py:'háizi', hz:'孩子'}, {py:'xièxie', hz:'谢谢'}] },
        { type: 'table', caption: 'Chữ Hán (汉字) — Cấu tạo và bút thuận (tiếp)',
          rows: [
            ['Nét mới', '横折钩 (ngang-gập-móc), 竖弯钩 (sổ-cong-móc), 横折弯钩 (ngang-gập-cong-móc), 竖折折钩 (sổ-gập-gập-móc)'],
            ['Quy tắc bút thuận', '先中间后两边 (giữa trước hai bên sau) — ví dụ: 水'],
            ['Ví dụ luyện viết', '书 → 读书; 几 → 几岁; 吃 → 吃饭; 妈 → 妈妈; 少 → 多少']
          ],
          note: 'Phần luyện viết tay theo từng nét cần thực hành trực tiếp trên giấy/vở theo mẫu trong sách.' }
      ]
    },
    {
      title: 'Mô phỏng đề thi',
      audio: '/audio/hsk1v3-bai-12/wb-mocktest.mp3',
      blocks: [
        { type: 'mocktest',
          listening: [
            { n: 1, options: [
              {key:'A', img:'/images/hsk1v3-bai-12-wb/q1a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-12-wb/q1b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-12-wb/q1c.jpg'}
            ], answer: 'A' },
            { n: 2, options: [
              {key:'A', img:'/images/hsk1v3-bai-12-wb/q2a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-12-wb/q2b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-12-wb/q2c.jpg'}
            ], answer: 'C' },
            { n: 3, options: [
              {key:'A', img:'/images/hsk1v3-bai-12-wb/q3a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-12-wb/q3b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-12-wb/q3c.jpg'}
            ], answer: 'B' },
            { n: 4, options: [
              {key:'A', text:'在吃药'},
              {key:'B', text:'有点儿'},
              {key:'C', text:'不太好'}
            ], answer: 'C' },
            { n: 5, options: [
              {key:'A', text:'下雪了'},
              {key:'B', text:'太热了'},
              {key:'C', text:'不喝水'}
            ], answer: 'B' },
            { n: 6, options: [
              {key:'A', img:'/images/hsk1v3-bai-12-wb/q6to8_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-12-wb/q6to8_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-12-wb/q6to8_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-12-wb/q6to8_d.jpg'}
            ], answer: 'D' },
            { n: 7, options: [
              {key:'A', img:'/images/hsk1v3-bai-12-wb/q6to8_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-12-wb/q6to8_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-12-wb/q6to8_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-12-wb/q6to8_d.jpg'}
            ], answer: 'C' },
            { n: 8, options: [
              {key:'A', img:'/images/hsk1v3-bai-12-wb/q6to8_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-12-wb/q6to8_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-12-wb/q6to8_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-12-wb/q6to8_d.jpg'}
            ], answer: 'B' },
            { n: 9, options: [
              {key:'A', text:'看医生'},
              {key:'B', text:'看朋友'},
              {key:'C', text:'看病人'}
            ], answer: 'A' },
            { n: 10, options: [
              {key:'A', text:'工作'},
              {key:'B', text:'休息'},
              {key:'C', text:'读书'}
            ], answer: 'B' }
          ],
          reading: [
            { n: 11, prompt: '我女儿生病了。', options: [
              {key:'A', img:'/images/hsk1v3-bai-12-wb/q11to13_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-12-wb/q11to13_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-12-wb/q11to13_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-12-wb/q11to13_d.jpg'}
            ], answer: 'D' },
            { n: 12, prompt: '今天天不太好，下雪了。', options: [
              {key:'A', img:'/images/hsk1v3-bai-12-wb/q11to13_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-12-wb/q11to13_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-12-wb/q11to13_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-12-wb/q11to13_d.jpg'}
            ], answer: 'B' },
            { n: 13, prompt: '12:00了，你们怎么还在看电视？', options: [
              {key:'A', img:'/images/hsk1v3-bai-12-wb/q11to13_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-12-wb/q11to13_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-12-wb/q11to13_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-12-wb/q11to13_d.jpg'}
            ], answer: 'C' },
            { n: 14, prompt: '你怎么了？', options: [
              {key:'A', text:'热水。'},
              {key:'B', text:'我病了。'},
              {key:'C', text:'对。'},
              {key:'D', text:'好的，谢谢！'}
            ], answer: 'B' },
            { n: 15, prompt: '你想喝点儿什么？', options: [
              {key:'A', text:'热水。'},
              {key:'B', text:'我病了。'},
              {key:'C', text:'对。'},
              {key:'D', text:'好的，谢谢！'}
            ], answer: 'A' },
            { n: 16, prompt: '你开车了？', options: [
              {key:'A', text:'热水。'},
              {key:'B', text:'我病了。'},
              {key:'C', text:'对。'},
              {key:'D', text:'好的，谢谢！'}
            ], answer: 'C' },
            { n: 17, prompt: '他（　）了，没来上班。', options: [
              {key:'A', text:'冷'},
              {key:'B', text:'生病'},
              {key:'C', text:'名字'}
            ], answer: 'B' },
            { n: 18, prompt: '男：外边雨大吗？\n女：很大，我觉得有点儿（　）。', options: [
              {key:'A', text:'冷'},
              {key:'B', text:'生病'},
              {key:'C', text:'名字'}
            ], answer: 'A' },
            { n: 19, prompt: '昨天的天气很好，我和朋友们去外边玩了。\n★说话人觉得昨天：', options: [
              {key:'A', text:'天气好'},
              {key:'B', text:'雨不大'},
              {key:'C', text:'有点儿冷'}
            ], answer: 'A' },
            { n: 20, prompt: '老张去看病，医生说他要吃三天药。\n★医生说老张：', options: [
              {key:'A', text:'要吃药'},
              {key:'B', text:'要多睡觉'},
              {key:'C', text:'要多喝水'}
            ], answer: 'A' }
          ]
        }
      ]
    }
  ]
};

var dialogData = [
  {scene:'王一雪打电话给王一飞询问天气 · Hỏi thăm thời tiết',
   preQuiz:[
     {q:'王一飞那儿的天气（　）。',opts:['很好','很不好','不太好'],ans:2,py:'Wáng Yīfēi nàr de tiānqì (  ).',vn:'Thời tiết chỗ Vương Nhất Phi (...).',optsPy:['Hěn hǎo','Hěn bù hǎo','Bú tài hǎo'],optsVn:['rất đẹp','rất xấu','không đẹp lắm']},
     {q:'王一飞觉得（　）。',opts:['不冷','很冷','有点儿冷'],ans:1,py:'Wáng Yīfēi juéde (  ).',vn:'Vương Nhất Phi thấy (...).',optsPy:['Bù lěng','Hěn lěng','Yǒudiǎnr lěng'],optsVn:['không lạnh','rất lạnh','hơi lạnh']},
   ],
   lines:[
     {sp:0,zh:'今天天气怎么样？',py:'Jīntiān tiānqì zěnmeyàng?',vn:'Hôm nay thời tiết thế nào?'},
     {sp:1,zh:'这里的天不太好，下雨了。',py:'Zhèlǐ de tiān bú tài hǎo, xià yǔ le.',vn:'Thời tiết ở đây không ổn lắm, mưa rồi ạ.'},
     {sp:0,zh:'雨大吗？',py:'Yǔ dà ma?',vn:'Mưa to không?'},
     {sp:1,zh:'有点儿大，我觉得很冷。',py:'Yǒudiǎnr dà, wǒ juéde hěn lěng.',vn:'Hơi to ạ, em cảm thấy rất lạnh.'},
   ]},
  {scene:'王一雪和杨同乐在公司电梯里聊天儿 · Hôm qua bị ốm',
   preQuiz:[
     {q:'杨同乐昨天（　）了。',opts:['生病','上班','去公司'],ans:0,py:'Yáng Tónglè zuótiān (  ) le.',vn:'Hôm qua Dương Đồng Lạc (...).',optsPy:['Shēngbìng','Shàngbān','Qù gōngsī'],optsVn:['bị ốm','đi làm','đến công ty']},
     {q:'杨同乐今天（　）了。',opts:['在家里','去医院','来公司'],ans:2,py:'Yáng Tónglè jīntiān (  ) le.',vn:'Hôm nay Dương Đồng Lạc (...).',optsPy:['Zài jiāli','Qù yīyuàn','Lái gōngsī'],optsVn:['ở nhà','đi bệnh viện','đến công ty']},
   ],
   lines:[
     {sp:0,zh:'昨天下雪了。',py:'Zuótiān xià xuě le.',vn:'Hôm qua tuyết rơi rồi.'},
     {sp:1,zh:'是的，太冷了。',py:'Shì de, tài lěng le.',vn:'Đúng vậy, trời lạnh quá.'},
     {sp:0,zh:'你昨天没来公司，生病了？',py:'Nǐ zuótiān méi lái gōngsī, shēngbìng le?',vn:'Hôm qua bạn không đến công ty, bị ốm à?'},
     {sp:1,zh:'对，我昨天去医院看病了。',py:'Duì, wǒ zuótiān qù yīyuàn kànbìng le.',vn:'Đúng vậy, hôm qua em đi bệnh viện khám bệnh.'},
   ]},
  {scene:'医生给杨同乐看病 · Khám bệnh',
   preQuiz:[
     {q:'杨同乐觉得（　）。',opts:['很热','很冷','有点儿冷'],ans:1,py:'Yáng Tónglè juéde (  ).',vn:'Dương Đồng Lạc thấy (...).',optsPy:['Hěn rè','Hěn lěng','Yǒudiǎnr lěng'],optsVn:['rất nóng','rất lạnh','hơi lạnh']},
     {q:'医生对杨同乐说："今天（　）吧。"',opts:['上班','下班','休息半天'],ans:2,py:'Yīshēng duì Yáng Tónglè shuō: “Jīntiān (  ) ba.”',vn:'Bác sĩ nói với Dương Đồng Lạc: “Hôm nay (...) nhé.”',optsPy:['Shàngbān','Xiàbān','Xiūxi bàntiān'],optsVn:['đi làm','tan làm','nghỉ nửa ngày']},
   ],
   lines:[
     {sp:0,zh:'医生，我病了。',py:'Yīshēng, wǒ bìng le.',vn:'Thưa bác sĩ, tôi bị ốm rồi.'},
     {sp:1,zh:'我看看。你觉得怎么样？',py:'Wǒ kànkan. Nǐ juéde zěnmeyàng?',vn:'Để tôi khám xem. Anh cảm thấy thế nào?'},
     {sp:0,zh:'我很冷。',py:'Wǒ hěn lěng.',vn:'Tôi rất lạnh.'},
     {sp:1,zh:'好的，吃一点儿药，今天休息半天吧。',py:'Hǎo de, chī yìdiǎnr yào, jīntiān xiūxi bàn tiān ba.',vn:'Được rồi, uống một ít thuốc nhé, hôm nay nghỉ ngơi nửa ngày nhé.'},
     {sp:0,zh:'好的。',py:'Hǎo de.',vn:'Vâng.'},
     {sp:1,zh:'回家后再喝些热水。',py:'Huí jiā hòu zài hē xiē rè shuǐ.',vn:'Sau khi về nhà nhớ uống thêm ít nước ấm nhé.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 1 · GHÉP TỪ (Collocation)
// ══════════════════════════════════════════
var matchData = [
  {left:'天', right:'气'},
  {left:'下', right:'雨'},
  {left:'下', right:'雪'},
  {left:'生', right:'病'},
  {left:'看', right:'病'},
  {left:'公', right:'司'},
  {left:'热', right:'水'},
  {left:'觉', right:'得'},
];

// ══════════════════════════════════════════
// PHẦN 2 · NGHE — nghe câu (giọng đọc máy) → chọn đáp án
// ══════════════════════════════════════════
var listenData = [
  {audio:'昨天下雪了，今天天气很好，也不太冷。',
   questions:[
     {q:'Thời tiết hôm nay thế nào?', opts:['Tuyết rơi, rất lạnh', 'Trời đẹp, không lạnh lắm', 'Mưa, hơi lạnh'], ans:1, exp:'昨天下雪了 = hôm qua tuyết rơi; 今天天气很好，也不太冷 = hôm nay trời đẹp, cũng không lạnh lắm.'},
   ]},
  {audio:'昨天我生病了，我没去上班，去医院看病了。',
   questions:[
     {q:'Hôm qua người nói đã đi đâu?', opts:['Bệnh viện', 'Công ty', 'Siêu thị'], ans:0, exp:'没去上班 = không đi làm; 去医院看病了 = đi bệnh viện khám bệnh.'},
   ]},
  {audio:'我下午要上课，晚上再去超市。',
   questions:[
     {q:'Khi nào người nói đi siêu thị?', opts:['Buổi chiều', 'Buổi tối', 'Ngày mai'], ans:1, exp:'晚上再去超市 = tối rồi mới đi siêu thị; buổi chiều phải lên lớp.'},
   ]},
  {audio:'医生说，回家后再喝些热水。',
   questions:[
     {q:'Bác sĩ dặn về nhà uống gì?', opts:['Sữa', 'Nước lạnh', 'Nước ấm'], ans:2, exp:'热水 = nước nóng, nước ấm; 回家后再… = về nhà rồi hãy…'},
   ]},
  {audio:'现在十二点了，我们去吃午饭吧。',
   questions:[
     {q:'Bây giờ là mấy giờ?', opts:['12 giờ', '2 giờ', '10 giờ'], ans:0, exp:'十二点了 = 12 giờ rồi; 了 báo thời điểm mới đã đến.'},
     {q:'Họ định làm gì?', opts:['Đi làm', 'Đi ăn trưa', 'Đi ngủ'], ans:1, exp:'吃午饭 = ăn cơm trưa; 吧 dùng để rủ.'},
   ]},
  {audio:'昨天我很冷，今天不冷了。',
   questions:[
     {q:'Hôm nay người nói thấy thế nào?', opts:['Vẫn còn lạnh', 'Hết lạnh rồi', 'Rất nóng'], ans:1, exp:'不……了 = không … nữa (đã thay đổi): 今天不冷了 = hôm nay hết lạnh rồi.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 3a · ĐIỀN TỪ
// ══════════════════════════════════════════
var fillData = [
  {pre:'Bạn xem dự báo: “明天的', blank:'天气', post:'不好，有雨。”', hint:'(thời tiết)', ans:'天气', exp:'天气 = thời tiết; 明天的天气 = thời tiết ngày mai.'},
  {pre:'Bạn khen chiếc áo mới của bạn mình: “我', blank:'觉得', post:'你的新衣服很漂亮。”', hint:'(cảm thấy, thấy rằng)', ans:'觉得', exp:'觉得 + nhận xét = cảm thấy, thấy rằng…: 我觉得……很漂亮.'},
  {pre:'Bạn mời bạn đến chơi: “你吃', blank:'一点儿', post:'苹果吧。”', hint:'(một ít — đứng SAU động từ)', ans:'一点儿', exp:'Động từ + 一点儿 + danh từ = … một ít: 吃一点儿苹果.'},
  {pre:'Hôm nay 36 độ, bạn nói: “今天太', blank:'热', post:'了，我想在家里休息。”', hint:'(nóng)', ans:'热', exp:'热 = nóng; 太热了 = nóng quá — khung 太 + tính từ + 了.'},
  {pre:'Bạn thấy chiếc áo hơi đắt: “这件衣服', blank:'有点儿', post:'贵。”', hint:'(hơi — đứng TRƯỚC tính từ)', ans:'有点儿', exp:'有点儿 + tính từ (thường là điều không như ý): 有点儿贵; không nói 一点儿贵.'},
  {pre:'Bạn hỏi đồng nghiệp vừa ở ngoài vào: “外边', blank:'雨', post:'大吗？”', hint:'(mưa)', ans:'雨', exp:'雨 = mưa (danh từ); 雨大吗？ = mưa to không?'},
  {pre:'Con mèo nhỏ đáng yêu quá: “这只小猫', blank:'太', post:'漂亮了！”', hint:'(quá — khung ＿…了)', ans:'太', exp:'太……了 diễn tả mức độ rất cao; không dùng thêm 很 trước 太.'},
  {pre:'Bạn ở công ty, gọi cho đồng nghiệp: “你什么时候', blank:'来', post:'公司？”', hint:'(đến — về phía người nói)', ans:'来', exp:'Người nói đang ở công ty nên dùng 来 (đến chỗ tôi); 去 là đi chỗ khác.'},
  {pre:'Tan làm, bạn chào đồng nghiệp: “我', blank:'回', post:'家了，明天见！”', hint:'(về)', ans:'回', exp:'回家 = về nhà; 回 + nơi chốn = quay về chỗ đó.'},
  {pre:'Con trai bạn năm nay tròn 6 tuổi: “我儿子今年六岁', blank:'了', post:'。”', hint:'(báo đã đến một mức mới)', ans:'了', exp:'六岁了 = đã 6 tuổi rồi; 了 cuối câu báo sự thay đổi.'},
  {pre:'Em gái hôm qua bị ốm: “妹妹昨天', blank:'病', post:'了，今天没去学校。”', hint:'(ốm — 1 chữ)', ans:'病', exp:'病了 = 生病了 (bị ốm rồi); 病 ở đây là động từ, không thêm 很.'},
];

// ══════════════════════════════════════════
// PHẦN 3b · SẮP XẾP
// ══════════════════════════════════════════
var sortData = [
  {words:['今天','天气','怎么样','？'], ans:'今天天气怎么样？', audio:'今天天气怎么样？'},
  {words:['这里','的','天','不太好','，','下雨','了','。'], ans:'这里的天不太好，下雨了。', audio:'这里的天不太好，下雨了。'},
  {words:['你','昨天','没','来','公司','，','生病','了','？'], ans:'你昨天没来公司，生病了？', audio:'你昨天没来公司，生病了？', alt:['昨天你没来公司，生病了？']},
  {words:['医生','，','我','病','了','。'], ans:'医生，我病了。', audio:'医生，我病了。'},
  {words:['我','觉得','有点儿','冷','。'], ans:'我觉得有点儿冷。', audio:'我觉得有点儿冷。'},
  {words:['吃','一点儿','药','，','今天','休息','半天','吧','。'], ans:'吃一点儿药，今天休息半天吧。', audio:'吃一点儿药，今天休息半天吧。'},
  {words:['我','弟弟','现在','是','大学生','了','。'], ans:'我弟弟现在是大学生了。', audio:'我弟弟现在是大学生了。', alt:['现在我弟弟是大学生了。']},
  {words:['雨','太','大','了','，','我们','坐','出租车','去','吧','。'], ans:'雨太大了，我们坐出租车去吧。', audio:'雨太大了，我们坐出租车去吧。'},
];

// ══════════════════════════════════════════
// PHẦN 3c · TRẮC NGHIỆM
// ══════════════════════════════════════════
var mcData = [
  {q:'Mấy hôm trước còn ấm, hôm nay trời lạnh hẳn: “天冷＿＿。”', opts:['了', '很', '太', '的'], ans:0, exp:'了 cuối câu báo sự thay đổi: 天冷了 = trời lạnh rồi (trước không lạnh).'},
  {q:'Bạn muốn nói: “Em trai tôi bị ốm rồi.”', opts:['我弟弟生病了。', '我弟弟很生病。', '我弟弟是生病。', '我弟弟生病很。'], ans:0, exp:'生病 là động từ: 生病了; không đặt 很 trước 生病, cũng không thêm 是.'},
  {q:'A: “昨天下雨了吗？” — Hôm qua không mưa. B đáp:', opts:['没下雨。', '没下雨了。', '不下雨了。', '没有下雨了。'], ans:0, exp:'Phủ định việc đã qua dùng 没 và BỎ 了: 没下雨. 不下雨了 lại là “không mưa nữa”.'},
  {q:'Chiếc áo giá 2000 tệ. Bạn kêu lên:', opts:['太贵了！', '是太贵了！', '很太贵了！', '太了贵！'], ans:0, exp:'太 + tính từ + 了: không thêm 是 hay 很 trước 太, và 了 đứng sau tính từ.'},
  {q:'Hôm nay bạn hơi bận: “我今天＿＿忙。”', opts:['有点儿', '一点儿', '多', '些'], ans:0, exp:'有点儿 đứng TRƯỚC tính từ: 有点儿忙; 一点儿 đứng sau động từ (吃一点儿).'},
  {q:'Câu nào SAI?', opts:['这件衣服一点儿贵。', '今天天气不太好。', '今天雨不大。', '我们去公司吧。'], ans:0, exp:'“Hơi + tính từ” phải dùng 有点儿: 有点儿贵; dịch “một chút” thành 一点儿 đặt trước tính từ là lỗi hay gặp.'},
  {q:'A: “外边冷不冷？” — Rất lạnh, tuyết đang rơi. B đáp:', opts:['很冷，外边在下雪呢。', '是很冷，在下雪。', '很冷，下雪在呢。', '很冷，在下雪吗。'], ans:0, exp:'Tính từ làm vị ngữ không cần 是; 在 + động từ + 呢 = đang (ôn bài 11).'},
  {q:'Bạn đang bận, bạn của bạn rủ đi ăn: “我很忙，下午＿＿去吃饭吧。”', opts:['再', '在', '了', '很'], ans:0, exp:'再 = để sau rồi hãy làm; 在 cùng âm zài nhưng là “ở / đang” — hay viết nhầm.'},
  {q:'Bạn đang ở công ty, gọi về nhà hỏi: Mấy giờ bố về nhà? “爸爸几点＿＿家？”', opts:['回', '来', '去', '上'], ans:0, exp:'Trở về nơi của mình dùng 回: 回家; không nói 来家 hay 去家.'},
  {q:'Đồng nghiệp nói: “我很冷。” Bạn khuyên:', opts:['喝一点儿热水吧。', '喝有点儿热水吧。', '热水一点儿喝吧。', '喝热水一点儿吧。'], ans:0, exp:'Động từ + 一点儿 + danh từ: 喝一点儿热水; không dùng 有点儿 sau động từ.'},
  {q:'Hôm nay bạn phải đi khám bệnh nên không đi làm: “我今天要去＿＿，不去公司了。”', opts:['看病', '生病', '病人', '医生'], ans:0, exp:'Đến bệnh viện để 看病 (khám bệnh); 生病 là bị ốm, 病人 là bệnh nhân.'},
];

// ══════════════════════════════════════════
// PHẦN 4 · LUYỆN NÓI
// ══════════════════════════════════════════
var speakingData = {
  intro: 'Nhấn nút loa nghe câu hỏi, rồi tự ghi âm câu trả lời của bạn (nói về chính bạn).',
  questions: [
    {q_zh: '喂，你那里天气好吗？', q_vn: 'Một người bạn ở xa gọi hỏi thời tiết chỗ bạn hôm nay. Hãy trả lời theo thời tiết thật.',
     hint: '天气……，……', sample: '天气很好，不冷也不热。', sample_vn: 'Thời tiết rất đẹp, không lạnh cũng không nóng.',
     note: 'Tính từ làm vị ngữ không cần 是; trời mưa/tuyết thì nói 下雨了 / 下雪了.'},
    {q_zh: '喂，你的病怎么样了？', q_vn: 'Bạn bị ốm mấy hôm, bạn cùng lớp gọi hỏi thăm. Hãy nói bạn đã đỡ hơn và khi nào đi học lại.',
     hint: '好一点儿了，……', sample: '好一点儿了，明天我能去学校。', sample_vn: 'Đỡ hơn một chút rồi, mai mình đi học được.',
     note: '好一点儿了 = đỡ hơn một chút rồi; 了 báo tình trạng đã thay đổi.'},
    {q_zh: '你现在还是学生吗？', q_vn: 'Một người quen lâu ngày gặp lại hỏi bạn có còn là học sinh/sinh viên không. Hãy trả lời thật.',
     hint: '对，我还是学生。／不是了，我现在……了。', sample: '不是了，我现在工作了。', sample_vn: 'Không còn nữa, bây giờ mình đi làm rồi.',
     note: '不是了 = không còn là … nữa; 了 cuối câu báo sự thay đổi.'},
    {q_zh: '你觉得这儿的菜怎么样？', q_vn: 'Bạn bè hỏi bạn thấy món ăn ở quán quen của bạn thế nào. Hãy khen thật nhiệt tình.',
     hint: '太……了！', sample: '太好吃了！我非常喜欢。', sample_vn: 'Ngon quá! Tôi rất thích.',
     note: 'Khung 太 + tính từ + 了; không nói 很太好吃.'},
    {q_zh: '你今年多大了？', q_vn: 'Một người bạn mới hỏi tuổi bạn. Hãy nói tuổi thật của bạn.',
     hint: '我今年……岁了。', sample: '我今年二十岁了。', sample_vn: 'Năm nay tôi hai mươi tuổi rồi.',
     note: '了 cuối câu báo đã đến một mức mới (tuổi, giờ…).'},
  ],
};

// ══════════════════════════════════════════
// LUYỆN DỊCH (Việt → Trung)
// ══════════════════════════════════════════
var translateData = [
  {vi:'Bây giờ tôi không bận nữa rồi.', zh:'现在我不忙了。', py:'Xiànzài wǒ bù máng le.'},
  {vi:'Hôm nay hơi nóng, tôi muốn uống một chút nước.', zh:'今天有点儿热，我想喝一点儿水。', py:'Jīntiān yǒudiǎnr rè, wǒ xiǎng hē yìdiǎnr shuǐ.'},
  {vi:'Ngày mai có tuyết rơi không?', zh:'明天下不下雪？', py:'Míngtiān xià bu xià xuě?'},
  {vi:'Bên ngoài lạnh quá, chúng ta về nhà đi.', zh:'外边太冷了，我们回家吧。', py:'Wàibian tài lěng le, wǒmen huí jiā ba.'},
  {vi:'Tôi thấy cô giáo mới rất tốt.', zh:'我觉得新老师很好。', py:'Wǒ juéde xīn lǎoshī hěn hǎo.'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (Trung → Việt) — nội dung KHÁC với chiều Việt→Trung ở trên
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Hôm nay công ty chúng tôi nghỉ, tôi ở nhà xem ti vi.', zh:'我们公司今天休息，我在家里看电视。', py:'Wǒmen gōngsī jīntiān xiūxi, wǒ zài jiā li kàn diànshì.'},
  {vi:'Tuyết rất dày, các bạn nhỏ vô cùng vui.', zh:'雪很大，小朋友们非常高兴。', py:'Xuě hěn dà, xiǎopéngyǒumen fēicháng gāoxìng.'},
  {vi:'Hôm qua tôi có đến công ty mà, bạn không nhìn thấy tôi à?', zh:'我昨天来公司了，你没看见我吗？', py:'Wǒ zuótiān lái gōngsī le, nǐ méi kànjiàn wǒ ma?'},
];

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk1v3/bai-12.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ hợp với ảnh đó.","goiY":"chọn từ đúng cho mỗi ảnh","nhanTen":"Từ","khen":"🎉 Đúng hết! Em nhớ từ mới nhanh quá!","mon":[{"src":"/images/truc-quan/hsk1v3/bai-12/mua.webp","w":720,"h":540,"chu":"","ten":"下雨","py":"xià yǔ","vn":"mưa, mưa rơi","giai":"Che ô đi giữa trời mưa to — 下雨 xià yǔ: mưa, trời mưa."},{"src":"/images/truc-quan/hsk1v3/bai-12/tuyet.webp","w":600,"h":450,"chu":"","ten":"雪","py":"xuě","vn":"tuyết","giai":"Cây cối, đường núi phủ trắng — đó là 雪 xuě: tuyết (下雪: tuyết rơi)."},{"src":"/images/truc-quan/hsk1v3/bai-12/nhiet-ke.webp","w":720,"h":540,"chu":"","ten":"生病","py":"shēngbìng","vn":"ốm, bị ốm, bị bệnh","giai":"Cặp nhiệt độ khi thấy người không khoẻ — 生病 shēngbìng: bị ốm."},{"src":"/images/truc-quan/hsk1v3/bai-12/nuoc.webp","w":720,"h":540,"chu":"","ten":"水","py":"shuǐ","vn":"nước","giai":"Cốc nước trong veo — 水 shuǐ: nước (喝水: uống nước)."}]},"capTu":[{"anh":[],"tu":[{"i":0,"zh":"天气","py":"tiānqì","pos":"Danh từ","vn":"thời tiết","hv":"thiên khí","cum":[{"zh":"今天的天气","py":"jīntiān de tiānqì","vn":"thời tiết hôm nay"},{"zh":"好天气","py":"hǎo tiānqì","vn":"thời tiết đẹp"}],"vd":[{"zh":"今天天气怎么样？","py":"Jīntiān tiānqì zěnmeyàng?","vn":"Hôm nay thời tiết thế nào?"},{"zh":"明天的天气很好，我们去看电影吧。","py":"Míngtiān de tiānqì hěn hǎo, wǒmen qù kàn diànyǐng ba.","vn":"Thời tiết ngày mai đẹp, chúng mình đi xem phim nhé."}]},{"i":2,"zh":"天","py":"tiān","pos":"Danh từ","vn":"thời tiết, trời","hv":"thiên","cum":[{"zh":"这里的天","py":"zhèli de tiān","vn":"trời ở đây"},{"zh":"今天的天","py":"jīntiān de tiān","vn":"trời hôm nay"}],"vd":[{"zh":"这里的天不太好，下雨了。","py":"Zhèlǐ de tiān bú tài hǎo, xià yǔ le.","vn":"Thời tiết ở đây không ổn lắm, mưa rồi ạ."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-12/mua.webp","w":720,"h":540,"chu":"下雨 — trời mưa to"}],"tu":[{"i":3,"zh":"下雨","py":"xià yǔ","pos":"Động từ","vn":"mưa, mưa rơi","hv":"hạ vũ","cum":[{"zh":"下雨了","py":"xià yǔ le","vn":"mưa rồi"},{"zh":"不下雨","py":"bú xià yǔ","vn":"không mưa"}],"vd":[{"zh":"外边下雨了，我们在家看电视吧。","py":"Wàibian xiàyǔ le, wǒmen zài jiā kàn diànshì ba.","vn":"Ngoài trời mưa rồi, chúng mình ở nhà xem ti vi nhé."}]},{"i":5,"zh":"雨","py":"yǔ","pos":"Danh từ","vn":"mưa","hv":"vũ","cum":[{"zh":"大雨","py":"dà yǔ","vn":"mưa to"},{"zh":"小雨","py":"Xiǎoyǔ","vn":"mưa nhỏ"}],"vd":[{"zh":"雨大吗？","py":"Yǔ dà ma?","vn":"Mưa to không?"}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-12/tuyet.webp","w":600,"h":450,"chu":"下雪 — tuyết rơi trắng núi"}],"tu":[{"i":9,"zh":"下","py":"xià","pos":"Động từ","vn":"(mưa, tuyết...) rơi","hv":"hạ","cum":[{"zh":"下雪","py":"xià xuě","vn":"tuyết rơi"},{"zh":"下大雨","py":"xià dàyǔ","vn":"mưa to"}],"vd":[{"zh":"昨天下雪了。","py":"Zuótiān xià xuě le.","vn":"Hôm qua tuyết rơi rồi."}]},{"i":10,"zh":"雪","py":"xuě","pos":"Danh từ","vn":"tuyết","hv":"tuyết","cum":[{"zh":"大雪","py":"dà xuě","vn":"tuyết lớn"},{"zh":"看雪","py":"kàn xuě","vn":"ngắm tuyết"}],"vd":[{"zh":"我很想去看雪。","py":"Wǒ hěn xiǎng qù kàn xuě.","vn":"Mình rất muốn đi ngắm tuyết."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-12/lanh.webp","w":720,"h":540,"chu":"冷还是热？— nhìn nhiệt kế"}],"tu":[{"i":8,"zh":"冷","py":"lěng","pos":"Tính từ","vn":"lạnh","hv":"lãnh","cum":[{"zh":"很冷","py":"hěn lěng","vn":"rất lạnh"},{"zh":"太冷了","py":"tài lěng le","vn":"lạnh quá"}],"vd":[{"zh":"是的，太冷了。","py":"Shì de, tài lěng le.","vn":"Đúng vậy, trời lạnh quá."}]},{"i":22,"zh":"热","py":"rè","pos":"Tính từ","vn":"nóng, ấm","hv":"nhiệt","cum":[{"zh":"很热","py":"hěn rè","vn":"rất nóng"},{"zh":"太热了","py":"tài rè le","vn":"nóng quá"}],"vd":[{"zh":"今天很热，我们去超市买些水果吧。","py":"Jīntiān hěn rè, wǒmen qù chāoshì mǎi xiē shuǐguǒ ba.","vn":"Hôm nay nóng quá, chúng mình đi siêu thị mua ít hoa quả nhé."}]}]},{"anh":[],"tu":[{"i":6,"zh":"有点儿","py":"yǒudiǎnr","pos":"Phó từ","vn":"hơi, hơi... một chút","hv":"hữu điểm nhi","cum":[{"zh":"有点儿冷","py":"yǒudiǎnr lěng","vn":"hơi lạnh"},{"zh":"有点儿贵","py":"yǒudiǎnr guì","vn":"hơi đắt"}],"vd":[{"zh":"有点儿大，我觉得很冷。","py":"Yǒudiǎnr dà, wǒ juéde hěn lěng.","vn":"Hơi to ạ, em cảm thấy rất lạnh."}]},{"i":7,"zh":"觉得","py":"juéde","pos":"Động từ","vn":"cảm thấy","hv":"giác đắc","cum":[{"zh":"觉得冷","py":"juéde lěng","vn":"thấy lạnh"},{"zh":"不觉得","py":"bù juéde","vn":"không thấy"}],"vd":[{"zh":"你觉得这个饭店的菜怎么样？","py":"Nǐ juéde zhège fàndiàn de cài zěnmeyàng?","vn":"Bạn thấy món ăn ở nhà hàng này thế nào?"}]}]},{"anh":[],"tu":[{"i":1,"zh":"这里","py":"zhèlǐ","pos":"Đại từ","vn":"ở đây, chỗ này","hv":"giá lí","cum":[{"zh":"在这里","py":"zài zhèlǐ","vn":"ở đây"},{"zh":"这里有","py":"zhèlǐ yǒu","vn":"ở đây có"}],"vd":[{"zh":"这里有一家书店，那里有一家医院。","py":"Zhèli yǒu yì jiā shūdiàn, nàli yǒu yì jiā yīyuàn.","vn":"Ở đây có một hiệu sách, đằng kia có một bệnh viện."}]},{"i":11,"zh":"来","py":"lái","pos":"Động từ","vn":"đến","hv":"lai","cum":[{"zh":"不来","py":"bù lái","vn":"không đến"},{"zh":"来这里","py":"lái zhèlǐ","vn":"đến đây"}],"vd":[{"zh":"明天你来我家吃饭吧。","py":"Míngtiān nǐ lái wǒ jiā chīfàn ba.","vn":"Ngày mai bạn đến nhà mình ăn cơm nhé."}]}]},{"anh":[],"tu":[{"i":4,"zh":"了","py":"le","pos":"Trợ từ","vn":"(dùng cuối câu chỉ sự thay đổi tình hình hoặc trạng thái)","hv":"liễu","cum":[{"zh":"冷了","py":"lěng le","vn":"lạnh rồi"},{"zh":"来了","py":"lái le","vn":"đến rồi"}],"vd":[{"zh":"八点了，他还没起床。","py":"Bā diǎn le, tā hái méi qǐchuáng.","vn":"8 giờ rồi, cậu ấy vẫn chưa dậy."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-12/cong-ty.webp","w":600,"h":450,"chu":"公司 — toà nhà công ty"}],"tu":[{"i":12,"zh":"公司","py":"gōngsī","pos":"Danh từ","vn":"công ty","hv":"công ti","cum":[{"zh":"去公司","py":"qù gōngsī","vn":"đến công ty"},{"zh":"在公司","py":"zài gōngsī","vn":"ở công ty"}],"vd":[{"zh":"你昨天没来公司，生病了？","py":"Nǐ zuótiān méi lái gōngsī, shēngbìng le?","vn":"Hôm qua bạn không đến công ty, bị ốm à?"}]},{"i":19,"zh":"回","py":"huí","pos":"Động từ","vn":"về, quay về","hv":"hồi","cum":[{"zh":"回家","py":"huí jiā","vn":"về nhà"},{"zh":"回学校","py":"huí xuéxiào","vn":"về trường"}],"vd":[{"zh":"你几点回家？——六点。","py":"Nǐ jǐ diǎn huíjiā? — Liù diǎn.","vn":"Mấy giờ bạn về nhà? — Sáu giờ."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-12/nhiet-ke.webp","w":720,"h":540,"chu":"生病了 — cặp nhiệt độ"}],"tu":[{"i":13,"zh":"生病","py":"shēngbìng","pos":"Động từ","vn":"ốm, bị ốm, bị bệnh","hv":"sinh bệnh","cum":[{"zh":"生病了","py":"shēngbìng le","vn":"ốm rồi"},{"zh":"没生病","py":"méi shēngbìng","vn":"không ốm"}],"vd":[{"zh":"我妈妈生病了，我在医院。","py":"Wǒ māma shēngbìng le, wǒ zài yīyuàn.","vn":"Mẹ mình bị ốm, mình đang ở bệnh viện."}]},{"i":15,"zh":"病","py":"bìng","pos":"Động từ","vn":"ốm, bị ốm, bị bệnh","hv":"bệnh","cum":[{"zh":"病人","py":"bìngrén","vn":"bệnh nhân"},{"zh":"他的病","py":"tā de bìng","vn":"bệnh của anh ấy"}],"vd":[{"zh":"医生，我病了。","py":"Yīshēng, wǒ bìng le.","vn":"Thưa bác sĩ, tôi bị ốm rồi."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-12/thuoc.webp","w":720,"h":540,"chu":"吃药 — uống thuốc"}],"tu":[{"i":14,"zh":"看病","py":"kànbìng","pos":"Động từ","vn":"khám bệnh","hv":"khán bệnh","cum":[{"zh":"去医院看病","py":"qù yīyuàn kànbìng","vn":"đi bệnh viện khám"},{"zh":"给他看病","py":"gěi tā kànbìng","vn":"khám cho anh ấy"}],"vd":[{"zh":"对，我昨天去医院看病了。","py":"Duì, wǒ zuótiān qù yīyuàn kànbìng le.","vn":"Đúng vậy, hôm qua em đi bệnh viện khám bệnh."}]},{"i":17,"zh":"药","py":"yào","pos":"Danh từ","vn":"thuốc","hv":"dược","cum":[{"zh":"吃药","py":"chī yào","vn":"uống thuốc"},{"zh":"买药","py":"mǎi yào","vn":"mua thuốc"}],"vd":[{"zh":"好的，吃一点儿药，今天休息半天吧。","py":"Hǎo de, chī yìdiǎnr yào, jīntiān xiūxi bàn tiān ba.","vn":"Được rồi, uống một ít thuốc nhé, hôm nay nghỉ ngơi nửa ngày nhé."}]}]},{"anh":[],"tu":[{"i":16,"zh":"一点儿","py":"yìdiǎnr","pos":"Số lượng từ","vn":"một chút, một ít","hv":"nhất điểm nhi","cum":[{"zh":"吃一点儿","py":"chī yìdiǎnr","vn":"ăn một chút"},{"zh":"喝一点儿热水","py":"hē yìdiǎnr rè shuǐ","vn":"uống chút nước nóng"}],"vd":[{"zh":"这件衣服有点儿大，有小一点儿的吗？","py":"Zhè jiàn yīfu yǒudiǎnr dà, yǒu xiǎo yìdiǎnr de ma?","vn":"Cái áo này hơi rộng, có cái nhỏ hơn một chút không?"}]},{"i":20,"zh":"再","py":"zài","pos":"Phó từ","vn":"sau đó, mới (chỉ trình tự)","hv":"tái","cum":[{"zh":"再吃一点儿","py":"zài chī yìdiǎnr","vn":"ăn thêm một chút"},{"zh":"再来","py":"zài lái","vn":"lại đến"}],"vd":[{"zh":"回家后再喝些热水。","py":"Huí jiā hòu zài hē xiē rè shuǐ.","vn":"Sau khi về nhà nhớ uống thêm ít nước ấm nhé."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-12/nuoc.webp","w":720,"h":540,"chu":"一杯水 — một cốc nước"}],"tu":[{"i":21,"zh":"喝","py":"hē","pos":"Động từ","vn":"uống","hv":"hát","cum":[{"zh":"喝牛奶","py":"hē niúnǎi","vn":"uống sữa"},{"zh":"想喝","py":"xiǎng hē","vn":"muốn uống"}],"vd":[{"zh":"我想喝一杯牛奶。","py":"Wǒ xiǎng hē yì bēi niúnǎi.","vn":"Mình muốn uống một cốc sữa."}]},{"i":23,"zh":"水","py":"shuǐ","pos":"Danh từ","vn":"nước","hv":"thủy","cum":[{"zh":"热水","py":"rè shuǐ","vn":"nước nóng"},{"zh":"一杯水","py":"yì bēi shuǐ","vn":"một cốc nước"}],"vd":[{"zh":"天冷了，你多喝点儿热水。","py":"Tiān lěng le, nǐ duō hē diǎnr rèshuǐ.","vn":"Trời lạnh rồi, bạn uống nhiều nước ấm vào."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"王一雪","anh":"/images/nhan-vat/yixue.svg"},{"ten":"王一飞","anh":"/images/nhan-vat/yifei.svg"}],[{"ten":"王一雪","anh":"/images/nhan-vat/yixue.svg"},{"ten":"杨同乐","anh":"/images/nhan-vat/tongle.svg"}],[{"ten":"杨同乐","anh":"/images/nhan-vat/tongle.svg"},{"ten":"医生","anh":"/images/nhan-vat/vai-bac-si.svg"}]],"anh":[null,{"src":"/images/truc-quan/hsk1v3/bai-12/tuyet.webp","w":600,"h":450,"chu":"昨天下雪了。"},{"src":"/images/truc-quan/hsk1v3/bai-12/thuoc.webp","w":720,"h":540,"chu":"吃药 — uống thuốc"}]},"nguonAnh":[{"anh":"/images/truc-quan/hsk1v3/bai-12/mua.webp","tacPham":"A man walks through heavy rain under an umbrella in Kigali, Rwanda. Emmanuel Kwizera","tacGia":"Emmanuelkwizera","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=87450277"},{"anh":"/images/truc-quan/hsk1v3/bai-12/tuyet.webp","tacPham":"Snowing street to Fanealm","tacGia":"Llorenzi","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=12442179"},{"anh":"/images/truc-quan/hsk1v3/bai-12/nhiet-ke.webp","tacPham":"Clinical thermometer 38.7","tacGia":"Menchi","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=51236"},{"anh":"/images/truc-quan/hsk1v3/bai-12/nuoc.webp","tacPham":"Glass of water ouside","tacGia":"Kurt Kaiser","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=105399729"},{"anh":"/images/truc-quan/hsk1v3/bai-12/lanh.webp","tacPham":"Thermometer - by Don","tacGia":"Don from USA","giayPhep":"CC BY 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=386045"},{"anh":"/images/truc-quan/hsk1v3/bai-12/cong-ty.webp","tacPham":"Warner studios office building burbank","tacGia":"Junkyardsparkle","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=31343686"},{"anh":"/images/truc-quan/hsk1v3/bai-12/thuoc.webp","tacPham":"Lexapro pills","tacGia":"Tom Varco","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=1031875"}]};
// ==== hết trucQuanData ====
