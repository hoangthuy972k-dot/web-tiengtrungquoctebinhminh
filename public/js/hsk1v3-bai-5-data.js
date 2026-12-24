// ══════════════════════════════════════════
// DATA — HSK1 (3.0 Mới) Bài 5: 今天我休息
// Nguồn: Giáo trình New HSK 1 (chuẩn 3.0) - Trung Việt, NXB Dân Trí
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "今天",
    "py": "jīntiān",
    "pos": "Danh từ",
    "vn": "hôm nay",
    "hv": "kim thiên",
    "em": "📅",
    "lesson": 1,
    "ex_zh": "今天几号？",
    "ex_py": "Jīntiān jǐ hào?",
    "ex_vn": "Hôm nay ngày mấy?",
    "exList": [
      {
        "zh": "今天几号？",
        "py": "Jīntiān jǐ hào?",
        "vn": "Hôm nay ngày mấy?"
      },
      {
        "zh": "今天9月8号。",
        "py": "Jīntiān jiǔ yuè bā hào.",
        "vn": "Hôm nay là ngày 8 tháng 9."
      }
    ],
    "hanzi": [
      {
        "c": "今",
        "p": "jīn",
        "type": "上下结构 · Trên-dưới",
        "st": 4,
        "ord": "𠆢(biến thể của 人) trên → 一 → 𠃌 nét gập dưới",
        "rad": "人 (nhân – người)",
        "mean": "nay, hiện tại, bây giờ",
        "tip": "𠆢(người) đứng trên một vạch ngang 一 và nét gập 𠃌, như đang ở NGAY dưới một mái che → nghĩa HIỆN NAY, BÂY GIỜ.",
        "cf": "令 (lìng – \"ra lệnh\", cũng có 𠆢 ở trên nhưng thêm một nét chấm bên dưới)",
        "w": "今天 / 现在 / 至今"
      },
      {
        "c": "天",
        "p": "tiān",
        "type": "上下结构 · Trên-dưới",
        "st": 4,
        "ord": "一 (nét ngang trên) → 大 (người dang tay) dưới",
        "rad": "大 (đại – lớn)",
        "mean": "trời, ngày",
        "tip": "Một nét NGANG (一) đặt trên chữ 大 (người dang rộng hai tay, nghĩa \"to lớn\") → người đứng dưới bầu TRỜI rộng lớn → nghĩa TRỜI, mở rộng thành NGÀY.",
        "cf": "夫 (fū – \"chồng, đàn ông\", cũng gồm 大 và một nét ngang nhưng vị trí nét ngang khác)",
        "w": "今天 / 明天 / 星期天"
      }
    ],
    "colloFull": [
      {
        "zh": "今天几号",
        "py": "jīntiān jǐ hào",
        "vn": "hôm nay ngày mấy"
      },
      {
        "zh": "今天星期几",
        "py": "jīntiān xīngqī jǐ",
        "vn": "hôm nay thứ mấy"
      },
      {
        "zh": "今天休息",
        "py": "jīntiān xiūxi",
        "vn": "hôm nay nghỉ"
      },
      {
        "zh": "今天很忙",
        "py": "jīntiān hěn máng",
        "vn": "hôm nay rất bận"
      }
    ],
    "patterns": [
      {
        "s": "今天 + Sub + động từ",
        "m": "Từ chỉ thời gian đứng TRƯỚC động từ"
      },
      {
        "s": "今 + 天",
        "m": "Ngày (天) này (今)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay ngày mấy?",
        "answer": "今天几号？",
        "answerPy": "Jīntiān jǐ hào?",
        "note": "号 dùng trong khẩu ngữ để nói ngày.",
        "pair": "几号？"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm nay tôi rất bận.",
        "answer": "今天我很忙。",
        "answerPy": "Jīntiān wǒ hěn máng.",
        "note": "Từ chỉ thời gian đứng trước chủ ngữ hoặc sau chủ ngữ.",
        "pair": "很 + Adj"
      }
    ]
  },
  {
    "n": 2,
    "zh": "号",
    "py": "hào",
    "pos": "Lượng từ",
    "vn": "ngày, mùng",
    "hv": "hiệu",
    "em": "🔢",
    "lesson": 1,
    "ex_zh": "今天9月8号。",
    "ex_py": "Jīntiān jiǔ yuè bā hào.",
    "ex_vn": "Hôm nay là ngày 8 tháng 9.",
    "exList": [
      {
        "zh": "今天9月8号。",
        "py": "Jīntiān jiǔ yuè bā hào.",
        "vn": "Hôm nay là ngày 8 tháng 9."
      }
    ],
    "hanzi": [
      {
        "c": "号",
        "p": "hào",
        "type": "上下结构 · Trên-dưới",
        "st": 5,
        "ord": "口 (khẩu - miệng) trên → 丂 (biến thể) dưới",
        "rad": "口 (khẩu – miệng)",
        "mean": "số, ngày (trong tháng), hiệu, tên gọi",
        "tip": "口 (miệng) hô to phía trên, 丂 (hơi vang) phía dưới → hình ảnh miệng HÔ, GỌI to số hiệu → nghĩa SỐ, NGÀY, TÊN HIỆU.",
        "cf": "亏 (kuī – \"thiệt hại, thua lỗ\", phần dưới giống nhau nhưng không có bộ 口 phía trên)",
        "w": "号码 / 几号 / 8号"
      }
    ],
    "colloFull": [
      {
        "zh": "几号",
        "py": "jǐ hào",
        "vn": "ngày mấy"
      },
      {
        "zh": "五号",
        "py": "wǔ hào",
        "vn": "ngày mùng năm"
      },
      {
        "zh": "今天几号",
        "py": "jīntiān jǐ hào",
        "vn": "hôm nay ngày mấy"
      },
      {
        "zh": "十号",
        "py": "shí hào",
        "vn": "ngày mười"
      }
    ],
    "patterns": [
      {
        "s": "số + 号",
        "m": "Ngày bao nhiêu: 五号 — ngày mùng 5"
      },
      {
        "s": "号 dùng khi nói; văn viết dùng 日"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay ngày mùng năm.",
        "answer": "今天五号。",
        "answerPy": "Jīntiān wǔ hào.",
        "note": "Câu nói ngày tháng không cần động từ 是.",
        "pair": "……号"
      },
      {
        "promptLang": "vi",
        "prompt": "Sinh nhật bạn ngày mấy?",
        "answer": "你的生日几号？",
        "answerPy": "Nǐ de shēngrì jǐ hào?",
        "note": "生日 — sinh nhật.",
        "pair": "几号？"
      }
    ]
  },
  {
    "n": 3,
    "zh": "月",
    "py": "yuè",
    "pos": "Danh từ",
    "vn": "tháng",
    "hv": "nguyệt",
    "em": "🌙",
    "lesson": 1,
    "ex_zh": "今天9月8号。",
    "ex_py": "Jīntiān jiǔ yuè bā hào.",
    "ex_vn": "Hôm nay là ngày 8 tháng 9.",
    "exList": [
      {
        "zh": "今天9月8号。",
        "py": "Jīntiān jiǔ yuè bā hào.",
        "vn": "Hôm nay là ngày 8 tháng 9."
      }
    ],
    "hanzi": [
      {
        "c": "月",
        "p": "yuè",
        "type": "独体字 · Chữ đơn (tượng hình)",
        "st": 4,
        "ord": "ノ→冂→二",
        "rad": "月 (nguyệt)",
        "mean": "tháng, mặt trăng",
        "tip": "Hình vẽ mặt trăng khuyết → NGUYỆT (mặt trăng), mở rộng nghĩa thành THÁNG (chu kỳ mặt trăng).",
        "cf": "肉 (ròu – \"thịt\", dễ nhầm bộ 月 dạng nhục)",
        "w": "九月 / 月亮"
      }
    ],
    "colloFull": [
      {
        "zh": "几月",
        "py": "jǐ yuè",
        "vn": "tháng mấy"
      },
      {
        "zh": "五月",
        "py": "wǔ yuè",
        "vn": "tháng năm"
      },
      {
        "zh": "六月十号",
        "py": "liù yuè shí hào",
        "vn": "ngày mười tháng sáu"
      },
      {
        "zh": "今年五月",
        "py": "jīnnián wǔ yuè",
        "vn": "tháng năm năm nay"
      }
    ],
    "patterns": [
      {
        "s": "số + 月 + số + 号",
        "m": "Thứ tự: lớn trước nhỏ sau — 六月十号"
      },
      {
        "s": "Tiếng Trung nói năm → tháng → ngày, ngược với tiếng Việt"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay ngày mười tháng sáu.",
        "answer": "今天六月十号。",
        "answerPy": "Jīntiān liù yuè shí hào.",
        "note": "Tiếng Trung nói tháng trước, ngày sau.",
        "pair": "……月……号"
      },
      {
        "promptLang": "vi",
        "prompt": "Sinh nhật mẹ tôi vào tháng năm.",
        "answer": "我妈妈的生日是五月。",
        "answerPy": "Wǒ māma de shēngrì shì wǔ yuè.",
        "note": "五月 — tháng năm.",
        "pair": "是……"
      }
    ]
  },
  {
    "n": 4,
    "zh": "日",
    "py": "rì",
    "pos": "Lượng từ",
    "vn": "ngày",
    "hv": "nhật",
    "em": "☀️",
    "lesson": 1,
    "ex_zh": "星期日",
    "ex_py": "Xīngqīrì",
    "ex_vn": "Chủ nhật",
    "exList": [
      {
        "zh": "星期日",
        "py": "Xīngqīrì",
        "vn": "Chủ nhật"
      }
    ],
    "hanzi": [
      {
        "c": "日",
        "p": "rì",
        "type": "独体字 · Chữ đơn (tượng hình)",
        "st": 4,
        "ord": "囗 (khung ngoài) → 一 (nét ngang giữa)",
        "rad": "日 (nhật – tự thành bộ)",
        "mean": "ngày, mặt trời",
        "tip": "Hình vuông có một nét ngang ở giữa, mô phỏng hình MẶT TRỜI nhìn từ xa (hình tròn được vuông hoá) → nghĩa MẶT TRỜI, mở rộng thành NGÀY.",
        "cf": "曰 (yuē – \"nói rằng\", hình dẹt hơn, nét ngang không chạm hai bên)",
        "w": "生日 / 星期日 / 日子"
      }
    ],
    "colloFull": [
      {
        "zh": "五月一日",
        "py": "wǔ yuè yí rì",
        "vn": "ngày 1 tháng 5"
      },
      {
        "zh": "星期日",
        "py": "Xīngqīrì",
        "vn": "chủ nhật"
      },
      {
        "zh": "几月几日",
        "py": "jǐ yuè jǐ rì",
        "vn": "ngày mấy tháng mấy"
      },
      {
        "zh": "生日",
        "py": "shēngrì",
        "vn": "sinh nhật"
      }
    ],
    "patterns": [
      {
        "s": "số + 日",
        "m": "Ngày — dùng trong văn viết, giấy tờ"
      },
      {
        "s": "日 (văn viết) ≠ 号 (khẩu ngữ) — cùng nghĩa là ngày"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay là ngày mùng một tháng năm.",
        "answer": "今天是五月一日。",
        "answerPy": "Jīntiān shì wǔ yuè yī rì.",
        "note": "日 dùng trong văn viết, giấy tờ.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Sinh nhật bạn ngày mấy tháng mấy?",
        "answer": "你的生日是几月几日？",
        "answerPy": "Nǐ de shēngrì shì jǐ yuè jǐ rì?",
        "note": "日 và 号 cùng nghĩa, khác sắc thái.",
        "pair": "几月几日？"
      }
    ]
  },
  {
    "n": 5,
    "zh": "星期",
    "py": "xīngqī",
    "pos": "Danh từ",
    "vn": "thứ, tuần",
    "hv": "tinh kỳ",
    "em": "📆",
    "lesson": 1,
    "ex_zh": "星期几？",
    "ex_py": "Xīngqī jǐ?",
    "ex_vn": "Hôm nay thứ mấy?",
    "exList": [
      {
        "zh": "星期几？",
        "py": "Xīngqī jǐ?",
        "vn": "Hôm nay thứ mấy?"
      }
    ],
    "hanzi": [
      {
        "c": "星",
        "p": "xīng",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "日 (nhật - ánh sáng) trên → 生 (sinh) dưới",
        "rad": "日 (nhật – mặt trời/ánh sáng)",
        "mean": "sao, ngôi sao",
        "tip": "日 (đốm sáng nhỏ) phía trên chữ 生 (sinh ra, mọc lên) → những đốm sáng MỌC LÊN trên bầu trời đêm → nghĩa NGÔI SAO.",
        "cf": "猩 (xīng – \"tinh tinh\", thêm bộ 犭bên trái, cùng âm và cùng có 星 bên phải)",
        "w": "星期 / 明星 / 火星"
      },
      {
        "c": "期",
        "p": "qī",
        "type": "左右结构 · Trái-phải",
        "st": 12,
        "ord": "其 (kỳ - biểu âm) trái → 月 (nguyệt) phải",
        "rad": "月 (nguyệt – mặt trăng/chu kỳ)",
        "mean": "kỳ hạn, thời kỳ, tuần",
        "tip": "其 (đó, ấy - biểu âm) đứng cạnh 月 (mặt trăng, biểu thị chu kỳ thời gian) → một chu kỳ MẶT TRĂNG lặp lại → nghĩa KỲ HẠN, TUẦN.",
        "cf": "欺 (qī – \"lừa dối\", cũng có 其ở trái nhưng bên phải là 欠 chứ không phải 月)",
        "w": "星期 / 学期 / 期末"
      }
    ],
    "colloFull": [
      {
        "zh": "星期几",
        "py": "xīngqī jǐ",
        "vn": "thứ mấy"
      },
      {
        "zh": "星期一",
        "py": "xīngqī yī",
        "vn": "thứ hai"
      },
      {
        "zh": "星期三",
        "py": "xīngqī sān",
        "vn": "thứ tư"
      },
      {
        "zh": "今天星期几",
        "py": "jīntiān xīngqī jǐ",
        "vn": "hôm nay thứ mấy"
      }
    ],
    "patterns": [
      {
        "s": "星期 + số",
        "m": "Thứ trong tuần: 星期一 là THỨ HAI, không phải thứ nhất"
      },
      {
        "s": "Chủ nhật gọi riêng là 星期日 hoặc 星期天, không đánh số"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay thứ mấy?",
        "answer": "今天星期几？",
        "answerPy": "Jīntiān xīngqī jǐ?",
        "note": "Khung hỏi thứ trong tuần.",
        "pair": "星期几？"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm nay thứ hai, tôi rất bận.",
        "answer": "今天星期一，我很忙。",
        "answerPy": "Jīntiān xīngqīyī, wǒ hěn máng.",
        "note": "星期一 là THỨ HAI, không phải thứ nhất.",
        "pair": "星期 + số"
      }
    ]
  },
  {
    "n": 6,
    "zh": "星期日",
    "py": "Xīngqīrì",
    "pos": "Danh từ",
    "vn": "Chủ nhật",
    "hv": "Tinh Kỳ Nhật",
    "em": "🌞",
    "lesson": 1,
    "ex_zh": "星期日。今天我休息。",
    "ex_py": "Xīngqīrì. Jīntiān wǒ xiūxi.",
    "ex_vn": "Chủ nhật. Hôm nay anh được nghỉ.",
    "exList": [
      {
        "zh": "星期日。今天我休息。",
        "py": "Xīngqīrì. Jīntiān wǒ xiūxi.",
        "vn": "Chủ nhật. Hôm nay anh được nghỉ."
      }
    ],
    "hanzi": [
      {
        "c": "星",
        "p": "xīng",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "日 (nhật - ánh sáng) trên → 生 (sinh) dưới",
        "rad": "日 (nhật – mặt trời/ánh sáng)",
        "mean": "sao, ngôi sao",
        "tip": "日 (đốm sáng nhỏ) phía trên chữ 生 (sinh ra, mọc lên) → những đốm sáng MỌC LÊN trên bầu trời đêm → nghĩa NGÔI SAO.",
        "cf": "猩 (xīng – \"tinh tinh\", thêm bộ 犭bên trái, cùng âm và cùng có 星 bên phải)",
        "w": "星期 / 明星 / 火星"
      },
      {
        "c": "期",
        "p": "qī",
        "type": "左右结构 · Trái-phải",
        "st": 12,
        "ord": "其 (kỳ - biểu âm) trái → 月 (nguyệt) phải",
        "rad": "月 (nguyệt – mặt trăng/chu kỳ)",
        "mean": "kỳ hạn, thời kỳ, tuần",
        "tip": "其 (đó, ấy - biểu âm) đứng cạnh 月 (mặt trăng, biểu thị chu kỳ thời gian) → một chu kỳ MẶT TRĂNG lặp lại → nghĩa KỲ HẠN, TUẦN.",
        "cf": "欺 (qī – \"lừa dối\", cũng có 其ở trái nhưng bên phải là 欠 chứ không phải 月)",
        "w": "星期 / 学期 / 期末"
      },
      {
        "c": "日",
        "p": "rì",
        "type": "独体字 · Chữ đơn (tượng hình)",
        "st": 4,
        "ord": "囗 (khung ngoài) → 一 (nét ngang giữa)",
        "rad": "日 (nhật – tự thành bộ)",
        "mean": "ngày, mặt trời",
        "tip": "Hình vuông có một nét ngang ở giữa, mô phỏng hình MẶT TRỜI nhìn từ xa → nghĩa MẶT TRỜI, mở rộng thành NGÀY; 星期日 nghĩa đen là \"ngày của mặt trời\" (Chủ nhật).",
        "cf": "曰 (yuē – \"nói rằng\", hình dẹt hơn, nét ngang không chạm hai bên)",
        "w": "星期日 / 生日 / 日子"
      }
    ],
    "colloFull": [
      {
        "zh": "今天星期日",
        "py": "jīntiān Xīngqīrì",
        "vn": "hôm nay chủ nhật"
      },
      {
        "zh": "星期日休息",
        "py": "Xīngqīrì xiūxi",
        "vn": "chủ nhật nghỉ"
      },
      {
        "zh": "这个星期日",
        "py": "zhège Xīngqīrì",
        "vn": "chủ nhật này"
      }
    ],
    "patterns": [
      {
        "s": "星期 + 日",
        "m": "Chủ nhật — cách nói thiên văn viết"
      },
      {
        "s": "星期日 = 星期天, chỉ khác sắc thái trang trọng"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay là chủ nhật.",
        "answer": "今天是星期日。",
        "answerPy": "Jīntiān shì xīngqīrì.",
        "note": "星期日 nghe trang trọng hơn 星期天.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chủ nhật tôi nghỉ ở nhà.",
        "answer": "星期日我在家休息。",
        "answerPy": "Xīngqīrì wǒ zài jiā xiūxi.",
        "note": "在家 — ở nhà.",
        "pair": "在……休息"
      }
    ]
  },
  {
    "n": 7,
    "zh": "星期天",
    "py": "Xīngqītiān",
    "pos": "Danh từ",
    "vn": "Chủ nhật",
    "hv": "Tinh Kỳ Thiên",
    "em": "🌞",
    "lesson": 2,
    "ex_zh": "星期天我也做饭。",
    "ex_py": "Xīngqītiān wǒ yě zuò fàn.",
    "ex_vn": "Chủ nhật tôi cũng nấu ăn.",
    "exList": [
      {
        "zh": "星期天我也做饭。",
        "py": "Xīngqītiān wǒ yě zuò fàn.",
        "vn": "Chủ nhật tôi cũng nấu ăn."
      }
    ],
    "hanzi": [
      {
        "c": "星",
        "p": "xīng",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "日 (nhật - ánh sáng) trên → 生 (sinh) dưới",
        "rad": "日 (nhật – mặt trời/ánh sáng)",
        "mean": "sao, ngôi sao",
        "tip": "日 (đốm sáng nhỏ) phía trên chữ 生 (sinh ra, mọc lên) → những đốm sáng MỌC LÊN trên bầu trời đêm → nghĩa NGÔI SAO.",
        "cf": "猩 (xīng – \"tinh tinh\", thêm bộ 犭bên trái, cùng âm và cùng có 星 bên phải)",
        "w": "星期 / 明星 / 火星"
      },
      {
        "c": "期",
        "p": "qī",
        "type": "左右结构 · Trái-phải",
        "st": 12,
        "ord": "其 (kỳ - biểu âm) trái → 月 (nguyệt) phải",
        "rad": "月 (nguyệt – mặt trăng/chu kỳ)",
        "mean": "kỳ hạn, thời kỳ, tuần",
        "tip": "其 (đó, ấy - biểu âm) đứng cạnh 月 (mặt trăng, biểu thị chu kỳ thời gian) → một chu kỳ MẶT TRĂNG lặp lại → nghĩa KỲ HẠN, TUẦN.",
        "cf": "欺 (qī – \"lừa dối\", cũng có 其ở trái nhưng bên phải là 欠 chứ không phải 月)",
        "w": "星期 / 学期 / 期末"
      },
      {
        "c": "天",
        "p": "tiān",
        "type": "上下结构 · Trên-dưới",
        "st": 4,
        "ord": "一 (nét ngang trên) → 大 (người dang tay) dưới",
        "rad": "大 (đại – lớn)",
        "mean": "trời, ngày",
        "tip": "Một nét NGANG (一) đặt trên chữ 大 (người dang rộng hai tay) → người đứng dưới bầu TRỜI rộng lớn → nghĩa TRỜI, mở rộng thành NGÀY; 星期天 nghĩa đen là \"ngày trời\" (Chủ nhật).",
        "cf": "夫 (fū – \"chồng, đàn ông\", cũng gồm 大 và một nét ngang nhưng vị trí khác)",
        "w": "星期天 / 今天 / 明天"
      }
    ],
    "colloFull": [
      {
        "zh": "今天星期天",
        "py": "jīntiān Xīngqītiān",
        "vn": "hôm nay chủ nhật"
      },
      {
        "zh": "星期天休息",
        "py": "Xīngqītiān xiūxi",
        "vn": "chủ nhật nghỉ"
      },
      {
        "zh": "星期天做饭",
        "py": "Xīngqītiān zuò fàn",
        "vn": "chủ nhật nấu cơm"
      }
    ],
    "patterns": [
      {
        "s": "星期 + 天",
        "m": "Chủ nhật — cách nói khẩu ngữ, hay dùng hơn"
      },
      {
        "s": "星期天 nghe gần gũi; 星期日 nghe trang trọng"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chủ nhật bạn có nghỉ không?",
        "answer": "星期天你休息吗？",
        "answerPy": "Xīngqītiān nǐ xiūxi ma?",
        "note": "星期天 là cách nói khẩu ngữ, hay dùng hơn.",
        "pair": "……吗？"
      },
      {
        "promptLang": "vi",
        "prompt": "Chủ nhật mẹ tôi nấu sủi cảo.",
        "answer": "星期天我妈妈做饺子。",
        "answerPy": "Xīngqītiān wǒ māma zuò jiǎozi.",
        "note": "做饺子 — gói sủi cảo.",
        "pair": "做 + N"
      }
    ]
  },
  {
    "n": 8,
    "zh": "休息",
    "py": "xiūxi",
    "pos": "Động từ",
    "vn": "nghỉ, nghỉ ngơi",
    "hv": "hưu tức",
    "em": "😴",
    "lesson": 1,
    "ex_zh": "今天我休息。",
    "ex_py": "Jīntiān wǒ xiūxi.",
    "ex_vn": "Hôm nay anh được nghỉ.",
    "exList": [
      {
        "zh": "今天我休息。",
        "py": "Jīntiān wǒ xiūxi.",
        "vn": "Hôm nay anh được nghỉ."
      }
    ],
    "hanzi": [
      {
        "c": "休",
        "p": "xiū",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "亻(nhân) trái → 木(mộc) phải",
        "rad": "亻 (nhân – người)",
        "mean": "nghỉ ngơi",
        "tip": "亻(người) dựa vào 木(cây) → hình ảnh người ngồi tựa gốc cây để NGHỈ NGƠI.",
        "cf": "体 (tǐ – \"thân thể\", cũng bộ 亻\")",
        "w": "休息 / 休假"
      },
      {
        "c": "息",
        "p": "xi",
        "type": "上下结构 · Trên-dưới",
        "st": 10,
        "ord": "自 (tự - mũi) trên → 心 (tâm) dưới",
        "rad": "心 (tâm – trái tim, tấm lòng)",
        "mean": "nghỉ, hơi thở, tin tức",
        "tip": "自 (chỉ cái MŨI, nơi hít thở) đặt trên 心 (trái tim) → hơi thở đi từ mũi xuống tim, nhịp thở đều đặn khi NGHỈ NGƠI → nghĩa NGHỈ, HƠI THỞ.",
        "cf": "自 (zì – \"tự, bản thân\", chính là phần trên của 息 nhưng đứng riêng lẻ mang nghĩa khác)",
        "w": "休息 / 消息 / 信息"
      }
    ],
    "colloFull": [
      {
        "zh": "星期天休息",
        "py": "Xīngqītiān xiūxi",
        "vn": "chủ nhật nghỉ"
      },
      {
        "zh": "想休息",
        "py": "xiǎng xiūxi",
        "vn": "muốn nghỉ"
      },
      {
        "zh": "不休息",
        "py": "bù xiūxi",
        "vn": "không nghỉ"
      },
      {
        "zh": "在家休息",
        "py": "zài jiā xiūxi",
        "vn": "nghỉ ở nhà"
      }
    ],
    "patterns": [
      {
        "s": "thời gian + 休息",
        "m": "Nghỉ vào lúc nào: 星期天休息"
      },
      {
        "s": "休 = 亻 + 木",
        "m": "Người (亻) tựa vào gốc cây (木) — nghỉ ngơi"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn nghỉ một chút.",
        "answer": "我想休息。",
        "answerPy": "Wǒ xiǎng xiūxi.",
        "note": "想 + động từ — muốn làm gì.",
        "pair": "想 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm nay tôi không nghỉ, tôi rất bận.",
        "answer": "今天我不休息，我很忙。",
        "answerPy": "Jīntiān wǒ bù xiūxi, wǒ hěn máng.",
        "note": "不 đặt ngay trước động từ.",
        "pair": "不 + V"
      }
    ]
  },
  {
    "n": 9,
    "zh": "会",
    "py": "huì",
    "pos": "Động từ năng nguyện",
    "vn": "biết, có thể",
    "hv": "hội",
    "em": "✅",
    "lesson": 2,
    "ex_zh": "你会做饭吗？",
    "ex_py": "Nǐ huì zuò fàn ma?",
    "ex_vn": "Em có biết nấu ăn không?",
    "exList": [
      {
        "zh": "你会做饭吗？",
        "py": "Nǐ huì zuò fàn ma?",
        "vn": "Em có biết nấu ăn không?"
      },
      {
        "zh": "我会做。",
        "py": "Wǒ huì zuò.",
        "vn": "Em biết."
      }
    ],
    "hanzi": [
      {
        "c": "会",
        "p": "huì",
        "type": "上下结构 · Trên-dưới",
        "st": 6,
        "ord": "𠆢(nhân, biến thể) trên → 云-dạng giản thể dưới",
        "rad": "人 (nhân – người)",
        "mean": "biết, có thể, hội, gặp gỡ",
        "tip": "𠆢(người) đứng trên phần dưới giống mây 云 (tụ hội lại) → nhiều người TỤ HỘI, học hỏi lẫn nhau nên BIẾT làm việc gì đó → nghĩa BIẾT, CÓ THỂ, HỘI.",
        "cf": "云 (yún – \"mây, nói rằng\", là phần dưới của 会 nhưng đứng riêng mang nghĩa khác)",
        "w": "会说 / 开会 / 机会"
      }
    ],
    "colloFull": [
      {
        "zh": "会做饭",
        "py": "huì zuò fàn",
        "vn": "biết nấu ăn"
      },
      {
        "zh": "不会",
        "py": "bú huì",
        "vn": "không biết"
      },
      {
        "zh": "会做菜",
        "py": "huì zuò cài",
        "vn": "biết nấu món ăn"
      },
      {
        "zh": "会说中文",
        "py": "huì shuō Zhōngwén",
        "vn": "biết nói tiếng Trung"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 会 + động từ",
        "m": "Biết làm gì nhờ học mà có: 我会做饭"
      },
      {
        "s": "Phủ định là 不会, KHÔNG nói 没会"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mẹ tôi biết nấu ăn.",
        "answer": "我妈妈会做饭。",
        "answerPy": "Wǒ māma huì zuò fàn.",
        "note": "会 chỉ khả năng có được nhờ học.",
        "pair": "会 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi không biết nấu món Trung Quốc.",
        "answer": "我不会做中国菜。",
        "answerPy": "Wǒ bú huì zuò Zhōngguó cài.",
        "note": "Phủ định của 会 là 不会.",
        "pair": "不会 + V"
      }
    ]
  },
  {
    "n": 10,
    "zh": "做饭",
    "py": "zuò fàn",
    "pos": "Cụm từ",
    "vn": "nấu ăn",
    "hv": "tố phạn",
    "em": "🍳",
    "lesson": 2,
    "ex_zh": "你会做饭吗？",
    "ex_py": "Nǐ huì zuò fàn ma?",
    "ex_vn": "Em có biết nấu ăn không?",
    "exList": [
      {
        "zh": "你会做饭吗？",
        "py": "Nǐ huì zuò fàn ma?",
        "vn": "Em có biết nấu ăn không?"
      },
      {
        "zh": "星期天我也做饭。",
        "py": "Xīngqītiān wǒ yě zuò fàn.",
        "vn": "Chủ nhật tôi cũng nấu ăn."
      }
    ],
    "hanzi": [
      {
        "c": "做",
        "p": "zuò",
        "type": "左右结构 · Trái-phải",
        "st": 11,
        "ord": "亻 (nhân) trái → 古 (cổ) → 攵 (phốc) phải",
        "rad": "亻 (nhân – người)",
        "mean": "làm, chế tạo, nấu (thức ăn)",
        "tip": "亻(người) đứng cạnh 故 (việc, công việc) → người bắt tay vào công việc, tự tay LÀM ra thứ gì đó → nghĩa LÀM, thường dùng cho 做饭, 做菜.",
        "cf": "作 (zuò – cùng âm \"làm\", cũng bộ 亻, nhưng phải là 乍; 做 dùng cho hành động cụ thể như nấu ăn, 作 dùng trừu tượng hơn như sáng tác)",
        "w": "做饭 / 做菜 / 做作业"
      },
      {
        "c": "饭",
        "p": "fàn",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "饣(thực, biến thể của 食) trái → 反 (phản) phải",
        "rad": "饣 (thực – ăn, đồ ăn)",
        "mean": "cơm, bữa ăn",
        "tip": "饣(bộ ăn) đứng cạnh 反 (lật qua lật lại, biểu âm \"fàn\") → hành động XỚI, LẬT cơm trong bát khi ăn → nghĩa CƠM, BỮA ĂN.",
        "cf": "饱 (bǎo – \"no bụng\", cũng bộ 饣, thêm phần 包)",
        "w": "做饭 / 吃饭 / 米饭"
      }
    ],
    "colloFull": [
      {
        "zh": "会做饭",
        "py": "huì zuò fàn",
        "vn": "biết nấu ăn"
      },
      {
        "zh": "想做饭",
        "py": "xiǎng zuò fàn",
        "vn": "muốn nấu ăn"
      },
      {
        "zh": "在家做饭",
        "py": "zài jiā zuò fàn",
        "vn": "nấu ăn ở nhà"
      },
      {
        "zh": "不会做饭",
        "py": "bú huì zuò fàn",
        "vn": "không biết nấu ăn"
      }
    ],
    "patterns": [
      {
        "s": "会 / 想 + 做饭",
        "m": "Biết nấu ăn, muốn nấu ăn"
      },
      {
        "s": "做 + 饭",
        "m": "Làm (做) cơm (饭) — nấu ăn nói chung"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chủ nhật tôi nấu ăn ở nhà.",
        "answer": "星期天我在家做饭。",
        "answerPy": "Xīngqītiān wǒ zài jiā zuò fàn.",
        "note": "Nơi chốn đứng trước động từ.",
        "pair": "在……做饭"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn có biết nấu ăn không?",
        "answer": "你会做饭吗？",
        "answerPy": "Nǐ huì zuò fàn ma?",
        "note": "做饭 — nấu ăn nói chung.",
        "pair": "……吗？"
      }
    ]
  },
  {
    "n": 11,
    "zh": "做",
    "py": "zuò",
    "pos": "Động từ",
    "vn": "làm, nấu",
    "hv": "tố",
    "em": "👨‍🍳",
    "lesson": 2,
    "ex_zh": "你会做什么？",
    "ex_py": "Nǐ huì zuò shénme?",
    "ex_vn": "Em biết nấu món gì?",
    "exList": [
      {
        "zh": "你会做什么？",
        "py": "Nǐ huì zuò shénme?",
        "vn": "Em biết nấu món gì?"
      }
    ],
    "hanzi": [
      {
        "c": "做",
        "p": "zuò",
        "type": "左右结构 · Trái-phải",
        "st": 11,
        "ord": "亻 (nhân) trái → 古 (cổ) → 攵 (phốc) phải",
        "rad": "亻 (nhân – người)",
        "mean": "làm, chế tạo, nấu (thức ăn)",
        "tip": "亻(người) đứng cạnh 故 (việc, công việc) → người bắt tay vào công việc, tự tay LÀM ra thứ gì đó → nghĩa LÀM, thường dùng cho 做饭, 做菜.",
        "cf": "作 (zuò – cùng âm \"làm\", cũng bộ 亻, nhưng phải là 乍; 做 dùng cho hành động cụ thể như nấu ăn, 作 dùng trừu tượng hơn như sáng tác)",
        "w": "做饭 / 做菜 / 做作业"
      }
    ],
    "colloFull": [
      {
        "zh": "做饭",
        "py": "zuò fàn",
        "vn": "nấu ăn"
      },
      {
        "zh": "做菜",
        "py": "zuò cài",
        "vn": "nấu món ăn"
      },
      {
        "zh": "做什么",
        "py": "zuò shénme",
        "vn": "làm gì"
      },
      {
        "zh": "会做",
        "py": "huì zuò",
        "vn": "biết làm"
      }
    ],
    "patterns": [
      {
        "s": "做 + danh từ",
        "m": "Làm việc gì: 做饭 · 做菜"
      },
      {
        "s": "做 là làm ra một thứ gì đó, khác 工作 (đi làm việc)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chủ nhật bạn làm gì?",
        "answer": "星期天你做什么？",
        "answerPy": "Xīngqītiān nǐ zuò shénme?",
        "note": "Câu có 什么 thì không thêm 吗.",
        "pair": "……什么？"
      },
      {
        "promptLang": "vi",
        "prompt": "Chị tôi biết làm mì.",
        "answer": "我姐姐会做面条儿。",
        "answerPy": "Wǒ jiějie huì zuò miàntiáor.",
        "note": "做 là làm ra một thứ gì đó.",
        "pair": "会 + V"
      }
    ]
  },
  {
    "n": 12,
    "zh": "面条儿",
    "py": "miàntiáor",
    "pos": "Danh từ",
    "vn": "mì, mì sợi",
    "hv": "diện điều nhi",
    "em": "🍜",
    "lesson": 2,
    "ex_zh": "我会做面条儿、饺子。",
    "ex_py": "Wǒ huì zuò miàntiáor, jiǎozi.",
    "ex_vn": "Em biết nấu mì, sủi cảo.",
    "exList": [
      {
        "zh": "我会做面条儿、饺子。",
        "py": "Wǒ huì zuò miàntiáor, jiǎozi.",
        "vn": "Em biết nấu mì, sủi cảo."
      }
    ],
    "hanzi": [
      {
        "c": "面",
        "p": "miàn",
        "type": "独体字 · Chữ đơn (tượng hình)",
        "st": 9,
        "ord": "一 → 丆 → 囗 bao quanh → các nét ngang bên trong (đường nét khuôn mặt)",
        "rad": "面 (diện – tự thành bộ)",
        "mean": "mặt, mặt phẳng; sợi (mì)",
        "tip": "Hình vẽ khuôn MẶT người với đường viền ngoài và các nét bên trong tượng trưng cho mắt, mũi → nghĩa MẶT; mở rộng sang MẶT PHẲNG, rồi chỉ sợi mì dẹt, phẳng như MẶT (面条儿).",
        "cf": "而 (ér – \"mà, mà còn\", phần trên cũng có nét ngang và nét dọc nhưng không có khung bao quanh đầy đủ)",
        "w": "面条儿 / 见面 / 后面"
      },
      {
        "c": "条",
        "p": "tiáo",
        "type": "上下结构 · Trên-dưới",
        "st": 7,
        "ord": "夊(tuy, biến thể - bước chân) trên → 木 (mộc - cây) dưới",
        "rad": "木 (mộc – cây, gỗ)",
        "mean": "sợi, nhánh (lượng từ vật dài, mảnh)",
        "tip": "Phần trên giống bước chân đi (夊), phần dưới là 木 (cây) → hình ảnh một CÀNH CÂY dài, mảnh, đung đưa → dùng làm lượng từ cho vật dài, mảnh như sợi mì, con đường.",
        "cf": "各 (gè – \"mỗi, từng\", phần trên gần giống nhưng bên dưới là 口 chứ không phải 木)",
        "w": "面条儿 / 一条 / 条件"
      },
      {
        "c": "儿",
        "p": "r",
        "type": "独体字 · Chữ đơn",
        "st": 2,
        "ord": "丿 → 乚 (đôi chân người)",
        "rad": "儿 (nhi – tự thành bộ, chân người)",
        "mean": "con, hậu tố nhi hoá (đọc lướt thành \"r\" khi ghép vần)",
        "tip": "Hình vẽ đôi CHÂN của một đứa trẻ đang đi → nghĩa CON, TRẺ NHỎ; khi đứng sau âm tiết khác như 条, nó chỉ còn giữ lại âm cuốn lưỡi \"r\" gọi là nhi hoá, không tách thành âm tiết riêng (miàn-tiáor).",
        "cf": "几 (jǐ – \"mấy, bao nhiêu\", hình dáng gần giống nhưng nét trên cong ở vị trí khác)",
        "w": "面条儿 / 儿子 / 女儿"
      }
    ],
    "colloFull": [
      {
        "zh": "做面条儿",
        "py": "zuò miàntiáor",
        "vn": "làm mì"
      },
      {
        "zh": "吃面条儿",
        "py": "chī miàntiáor",
        "vn": "ăn mì"
      },
      {
        "zh": "一些面条儿",
        "py": "yìxiē miàntiáor",
        "vn": "một ít mì"
      },
      {
        "zh": "好吃的面条儿",
        "py": "hǎochī de miàntiáor",
        "vn": "mì ngon"
      }
    ],
    "patterns": [
      {
        "s": "做 / 吃 + 面条儿",
        "m": "Làm mì, ăn mì"
      },
      {
        "s": "面 + 条 + 儿",
        "m": "Sợi (条) bột mì (面) — 儿 là đuôi uốn lưỡi"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi rất thích ăn mì.",
        "answer": "我很喜欢吃面条儿。",
        "answerPy": "Wǒ hěn xǐhuan chī miàntiáor.",
        "note": "吃面条儿 — ăn mì.",
        "pair": "喜欢 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi rất thích món mì mẹ tôi làm.",
        "answer": "我很喜欢我妈妈做的面条儿。",
        "answerPy": "Wǒ hěn xǐhuan wǒ māma zuò de miàntiáor.",
        "note": "做的面条儿 — mì do ai đó làm.",
        "pair": "喜欢 + N"
      }
    ]
  },
  {
    "n": 13,
    "zh": "饺子",
    "py": "jiǎozi",
    "pos": "Danh từ",
    "vn": "sủi cảo",
    "hv": "giảo tử",
    "em": "🥟",
    "lesson": 2,
    "ex_zh": "我会做面条儿、饺子。",
    "ex_py": "Wǒ huì zuò miàntiáor, jiǎozi.",
    "ex_vn": "Em biết nấu mì, sủi cảo.",
    "exList": [
      {
        "zh": "我会做面条儿、饺子。",
        "py": "Wǒ huì zuò miàntiáor, jiǎozi.",
        "vn": "Em biết nấu mì, sủi cảo."
      }
    ],
    "hanzi": [
      {
        "c": "饺",
        "p": "jiǎo",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "饣(thực) trái → 交 (giao) phải",
        "rad": "饣 (thực – ăn, đồ ăn)",
        "mean": "sủi cảo, bánh chẻo",
        "tip": "饣(bộ ăn) đứng cạnh 交 (giao nhau, gấp chéo) → phần bột được GẤP CHÉO lại ôm lấy nhân bên trong khi làm món ăn → nghĩa SỦI CẢO.",
        "cf": "较 (jiào – \"so sánh\", bộ 车 bên trái thay vì 饣, cùng có 交 bên phải)",
        "w": "饺子 / 水饺 / 包饺子"
      },
      {
        "c": "子",
        "p": "zi",
        "type": "独体字 · Chữ đơn (tượng hình)",
        "st": 3,
        "ord": "了 (nét móc) → 一 ngang bên dưới",
        "rad": "子 (tử – tự thành bộ)",
        "mean": "con, hậu tố danh từ (đọc nhẹ)",
        "tip": "Hình vẽ đứa TRẺ SƠ SINH quấn tã, hai tay dang ra → nghĩa CON, CON CÁI; khi đọc nhẹ (轻声), đứng sau danh từ chỉ là hậu tố không mang nghĩa riêng, như 饺子, 儿子.",
        "cf": "了 (le – trợ từ hoàn thành, hình gần giống phần trên của 子 nhưng thiếu nét ngang)",
        "w": "饺子 / 儿子 / 桌子"
      }
    ],
    "colloFull": [
      {
        "zh": "做饺子",
        "py": "zuò jiǎozi",
        "vn": "gói sủi cảo"
      },
      {
        "zh": "吃饺子",
        "py": "chī jiǎozi",
        "vn": "ăn sủi cảo"
      },
      {
        "zh": "一些饺子",
        "py": "yìxiē jiǎozi",
        "vn": "một ít sủi cảo"
      },
      {
        "zh": "中国饺子",
        "py": "Zhōngguó jiǎozi",
        "vn": "sủi cảo Trung Quốc"
      }
    ],
    "patterns": [
      {
        "s": "做 / 吃 + 饺子",
        "m": "Gói sủi cảo, ăn sủi cảo"
      },
      {
        "s": "饺子 là món người Trung Quốc hay làm vào dịp lễ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chị tôi rất thích sủi cảo Trung Quốc.",
        "answer": "我姐姐很喜欢中国饺子。",
        "answerPy": "Wǒ jiějie hěn xǐhuan Zhōngguó jiǎozi.",
        "note": "中国饺子 — sủi cảo Trung Quốc.",
        "pair": "喜欢 + N"
      },
      {
        "promptLang": "vi",
        "prompt": "Chủ nhật chúng tôi gói sủi cảo.",
        "answer": "星期天我们做饺子。",
        "answerPy": "Xīngqītiān wǒmen zuò jiǎozi.",
        "note": "Người Trung Quốc hay gói sủi cảo vào dịp lễ.",
        "pair": "做 + N"
      }
    ]
  },
  {
    "n": 14,
    "zh": "一些",
    "py": "yìxiē",
    "pos": "Số lượng từ",
    "vn": "một số, một vài",
    "hv": "nhất ta",
    "em": "🔸",
    "lesson": 2,
    "ex_zh": "也会做一些菜。",
    "ex_py": "Yě huì zuò yìxiē cài.",
    "ex_vn": "Cũng biết chế biến một số món ăn khác.",
    "exList": [
      {
        "zh": "也会做一些菜。",
        "py": "Yě huì zuò yìxiē cài.",
        "vn": "Cũng biết chế biến một số món ăn khác."
      }
    ],
    "hanzi": [
      {
        "c": "一",
        "p": "yì",
        "type": "独体字 · Chữ đơn",
        "st": 1,
        "ord": "một nét ngang duy nhất",
        "rad": "一 (nhất – tự thành bộ)",
        "mean": "một, số 1",
        "tip": "Một NÉT NGANG duy nhất tượng trưng cho số ĐẦU TIÊN, đơn giản nhất trong các con số. Trước âm tiết thanh 1 như 些 (xiē), \"一\" biến điệu đọc thành thanh 4: yì xiē.",
        "cf": "丨 (gǔn – nét sổ, không phải chữ độc lập mang nghĩa, dễ nhầm hướng nét)",
        "w": "一些 / 一个 / 星期一"
      },
      {
        "c": "些",
        "p": "xiē",
        "type": "上下结构 · Trên-dưới",
        "st": 8,
        "ord": "此 (thử - này) trên → 二 (nhị) dưới",
        "rad": "二 (nhị – hai)",
        "mean": "một vài, một số (số lượng không xác định)",
        "tip": "此 (này, chỉ định) đặt trên 二 (số hai, tượng trưng số nhiều hơn một) → chỉ \"những cái NÀY\" với số lượng nhiều hơn một → nghĩa MỘT VÀI, MỘT SỐ.",
        "cf": "此 (cǐ – \"này, đây\", chính là phần trên của 些 nhưng đứng riêng, không có 二 bên dưới)",
        "w": "一些 / 这些 / 那些"
      }
    ],
    "colloFull": [
      {
        "zh": "一些菜",
        "py": "yìxiē cài",
        "vn": "một ít thức ăn"
      },
      {
        "zh": "一些饺子",
        "py": "yìxiē jiǎozi",
        "vn": "một ít sủi cảo"
      },
      {
        "zh": "一些人",
        "py": "yìxiē rén",
        "vn": "một vài người"
      },
      {
        "zh": "做一些",
        "py": "zuò yìxiē",
        "vn": "làm một ít"
      }
    ],
    "patterns": [
      {
        "s": "一些 + danh từ",
        "m": "Một vài, một ít — thay cho số cụ thể"
      },
      {
        "s": "些 đã mang nghĩa nhiều, nên KHÔNG thêm lượng từ nữa"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mẹ tôi nấu một ít món ăn.",
        "answer": "我妈妈做一些菜。",
        "answerPy": "Wǒ māma zuò yìxiē cài.",
        "note": "些 đã mang nghĩa nhiều nên không thêm lượng từ.",
        "pair": "一些 + N"
      },
      {
        "promptLang": "vi",
        "prompt": "Có một vài bạn học mới.",
        "answer": "有一些新同学。",
        "answerPy": "Yǒu yìxiē xīn tóngxué.",
        "note": "一些人 — một vài người.",
        "pair": "……有……"
      }
    ]
  },
  {
    "n": 15,
    "zh": "菜",
    "py": "cài",
    "pos": "Danh từ",
    "vn": "món ăn, rau",
    "hv": "thái",
    "em": "🥘",
    "lesson": 2,
    "ex_zh": "也会做一些菜。",
    "ex_py": "Yě huì zuò yìxiē cài.",
    "ex_vn": "Cũng biết chế biến một số món ăn khác.",
    "exList": [
      {
        "zh": "也会做一些菜。",
        "py": "Yě huì zuò yìxiē cài.",
        "vn": "Cũng biết chế biến một số món ăn khác."
      },
      {
        "zh": "你会做这两个菜吗？",
        "py": "Nǐ huì zuò zhè liǎng gè cài ma?",
        "vn": "Bạn có biết làm hai món này không?"
      }
    ],
    "hanzi": [
      {
        "c": "菜",
        "p": "cài",
        "type": "上下结构 · Trên-dưới",
        "st": 11,
        "ord": "艹 (thảo - cỏ) trên → 采 (thái - hái) dưới",
        "rad": "艹 (thảo – cỏ, thực vật)",
        "mean": "rau, món ăn",
        "tip": "艹(cỏ cây) phía trên chữ 采 (hái, thu hoạch bằng tay từ cây) → hành động HÁI RAU CỎ từ cây → nghĩa RAU, mở rộng thành MÓN ĂN nói chung.",
        "cf": "采 (cǎi – \"hái, thu thập\", chính là phần dưới của 菜 nhưng không có bộ 艹 phía trên)",
        "w": "青菜 / 做菜 / 菜单"
      }
    ],
    "colloFull": [
      {
        "zh": "做菜",
        "py": "zuò cài",
        "vn": "nấu món ăn"
      },
      {
        "zh": "中国菜",
        "py": "Zhōngguó cài",
        "vn": "món Trung Quốc"
      },
      {
        "zh": "一些菜",
        "py": "yìxiē cài",
        "vn": "một ít thức ăn"
      },
      {
        "zh": "好吃的菜",
        "py": "hǎochī de cài",
        "vn": "món ngon"
      }
    ],
    "patterns": [
      {
        "s": "做 + 菜",
        "m": "Nấu món ăn — dùng 做"
      },
      {
        "s": "菜 vừa là rau, vừa là món ăn nói chung"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi rất thích món Trung Quốc.",
        "answer": "我很喜欢中国菜。",
        "answerPy": "Wǒ hěn xǐhuan Zhōngguó cài.",
        "note": "喜欢 + danh từ — thích cái gì.",
        "pair": "喜欢 + N"
      },
      {
        "promptLang": "vi",
        "prompt": "Chị tôi biết nấu món ăn.",
        "answer": "我姐姐会做菜。",
        "answerPy": "Wǒ jiějie huì zuò cài.",
        "note": "做菜 — nấu món ăn, luôn dùng 做.",
        "pair": "会 + V"
      }
    ]
  },
  {
    "n": 16,
    "zh": "下班",
    "py": "xiàbān",
    "pos": "Động từ",
    "vn": "tan làm, tan ca",
    "hv": "hạ ban",
    "em": "🏁",
    "lesson": 3,
    "ex_zh": "同乐，下班吗？",
    "ex_py": "Tónglè, xiàbān ma?",
    "ex_vn": "Đồng Lạc, tan làm chưa?",
    "exList": [
      {
        "zh": "同乐，下班吗？",
        "py": "Tónglè, xiàbān ma?",
        "vn": "Đồng Lạc, tan làm chưa?"
      },
      {
        "zh": "下班。",
        "py": "Xiàbān.",
        "vn": "Tan làm rồi."
      }
    ],
    "hanzi": [
      {
        "c": "下",
        "p": "xià",
        "type": "独体字 · Chữ đơn (chỉ sự)",
        "st": 3,
        "ord": "一 (đường chuẩn) trên → 卜 (nét sổ + chấm) dưới, chỉ điểm ở dưới đường chuẩn",
        "rad": "一 (nhất – đường chuẩn, số một)",
        "mean": "dưới, xuống, lần (thứ)",
        "tip": "Một nét ngang 一 làm ĐƯỜNG CHUẨN, một nét ngắn đặt PHÍA DƯỚI đường đó → chỉ vị trí ở DƯỚI, hướng ĐI XUỐNG, như 下班 (xuống ca, tan làm).",
        "cf": "上 (shàng – \"trên, lên\", cùng kiểu chỉ sự nhưng nét ngắn đặt phía TRÊN đường chuẩn thay vì dưới)",
        "w": "下班 / 下午 / 下雨"
      },
      {
        "c": "班",
        "p": "bān",
        "type": "左中右结构 · Trái-giữa-phải",
        "st": 10,
        "ord": "王 (ngọc) trái → 刂 (đao) giữa → 王 (ngọc) phải",
        "rad": "王 (vương/ngọc – vua, ngọc)",
        "mean": "ca (làm việc), lớp, nhóm",
        "tip": "Hai chữ 王 (viên ngọc quý) đặt hai bên, ở giữa là 刂(con dao) dùng để CẮT, PHÂN CHIA ngọc thành từng phần đều nhau → nghĩa PHÂN thành từng NHÓM, từng CA làm việc, từng LỚP học.",
        "cf": "斑 (bān – \"đốm, vết\", cũng có hai chữ 王 nhưng ở giữa là 文 chứ không phải 刂)",
        "w": "下班 / 上班 / 班级"
      }
    ],
    "colloFull": [
      {
        "zh": "下班休息",
        "py": "xiàbān xiūxi",
        "vn": "tan làm rồi nghỉ"
      },
      {
        "zh": "几点下班",
        "py": "jǐ diǎn xiàbān",
        "vn": "mấy giờ tan làm"
      },
      {
        "zh": "下班做饭",
        "py": "xiàbān zuò fàn",
        "vn": "tan làm về nấu cơm"
      },
      {
        "zh": "不下班",
        "py": "bù xiàbān",
        "vn": "chưa tan làm"
      }
    ],
    "patterns": [
      {
        "s": "下班 + động từ",
        "m": "Tan làm rồi làm gì: 下班做饭"
      },
      {
        "s": "下班 (tan làm) ↔ 上班 (đi làm)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tan làm rồi tôi về nhà nấu cơm.",
        "answer": "下班我在家做饭。",
        "answerPy": "Xiàbān wǒ zài jiā zuò fàn.",
        "note": "下班 rồi mới làm việc tiếp theo.",
        "pair": "在……做饭"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm nay bố tôi không tan làm.",
        "answer": "今天我爸爸不下班。",
        "answerPy": "Jīntiān wǒ bàba bú xiàbān.",
        "note": "不下班 — chưa tan làm.",
        "pair": "不 + V"
      }
    ]
  },
  {
    "n": 17,
    "zh": "新",
    "py": "xīn",
    "pos": "Tính từ",
    "vn": "mới",
    "hv": "tân",
    "em": "✨",
    "lesson": 3,
    "ex_zh": "这是你的新电脑吗？",
    "ex_py": "Zhè shì nǐ de xīn diànnǎo ma?",
    "ex_vn": "Đây là máy tính mới của em à?",
    "exList": [
      {
        "zh": "这是你的新电脑吗？",
        "py": "Zhè shì nǐ de xīn diànnǎo ma?",
        "vn": "Đây là máy tính mới của em à?"
      }
    ],
    "hanzi": [
      {
        "c": "新",
        "p": "xīn",
        "type": "左右结构 · Trái-phải",
        "st": 13,
        "ord": "亲 (thân) trái → 斤 (cân/rìu) phải",
        "rad": "斤 (cân – cái rìu)",
        "mean": "mới",
        "tip": "亲 (cây non mới trồng, gần gũi) đứng cạnh 斤 (cái rìu, dùng để chặt, đẽo gỗ) → dùng rìu đẽo gỗ MỚI, tạo ra vật dụng MỚI → nghĩa MỚI.",
        "cf": "亲 (qīn – \"thân thiết, cha mẹ\", chính là phần trái của 新 nhưng đứng riêng không có bộ 斤)",
        "w": "新电脑 / 新年 / 新的"
      }
    ],
    "colloFull": [
      {
        "zh": "新电脑",
        "py": "xīn diànnǎo",
        "vn": "máy tính mới"
      },
      {
        "zh": "新同学",
        "py": "xīn tóngxué",
        "vn": "bạn học mới"
      },
      {
        "zh": "新老师",
        "py": "xīn lǎoshī",
        "vn": "giáo viên mới"
      },
      {
        "zh": "很新",
        "py": "hěn xīn",
        "vn": "rất mới"
      }
    ],
    "patterns": [
      {
        "s": "新 + danh từ",
        "m": "Cái gì mới: 新电脑"
      },
      {
        "s": "新 + danh từ chỉ người",
        "m": "Cũng dùng được cho người: 新同学, 新老师"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Đây là máy tính mới của tôi.",
        "answer": "这是我的新电脑。",
        "answerPy": "Zhè shì wǒ de xīn diànnǎo.",
        "note": "新 đứng trước danh từ làm định ngữ.",
        "pair": "这是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Cô ấy là bạn học mới của chúng tôi.",
        "answer": "她是我们的新同学。",
        "answerPy": "Tā shì wǒmen de xīn tóngxué.",
        "note": "新 cũng dùng được cho người.",
        "pair": "是……"
      }
    ]
  },
  {
    "n": 18,
    "zh": "电脑",
    "py": "diànnǎo",
    "pos": "Danh từ",
    "vn": "máy tính, máy vi tính",
    "hv": "điện não",
    "em": "💻",
    "lesson": 3,
    "ex_zh": "这是你的新电脑吗？",
    "ex_py": "Zhè shì nǐ de xīn diànnǎo ma?",
    "ex_vn": "Đây là máy tính mới của em à?",
    "exList": [
      {
        "zh": "这是你的新电脑吗？",
        "py": "Zhè shì nǐ de xīn diànnǎo ma?",
        "vn": "Đây là máy tính mới của em à?"
      }
    ],
    "hanzi": [
      {
        "c": "脑",
        "p": "nǎo",
        "type": "左右结构 · Trái-phải (giản thể)",
        "st": 10,
        "ord": "月(nhục) trái → 恼(biến thể) phải",
        "rad": "月 (nhục – cơ thể)",
        "mean": "não, đầu óc",
        "tip": "月(bộ phận cơ thể) + phần biểu âm → bộ phận suy nghĩ trong đầu = NÃO; máy tính = \"điện não\" (bộ não điện tử).",
        "cf": "恼 (nǎo – \"phiền não\")",
        "w": "电脑 / 头脑"
      },
      {
        "c": "电",
        "p": "diàn",
        "type": "独体字 · Chữ đơn (tượng hình, biến thể của 申)",
        "st": 5,
        "ord": "曰 (khung ngoài) → 乚 (nét móc xuyên qua, tia chớp)",
        "rad": "电 (điện – tự thành bộ)",
        "mean": "điện",
        "tip": "Hình ảnh cách điệu của một TIA CHỚP xẹt ngang qua bầu trời (từ chữ 申 - tia sét) → nghĩa ĐIỆN; 电脑 (máy tính) nghĩa đen là \"não điện\".",
        "cf": "由 (yóu – \"từ, do\", hình dáng gần giống nhưng nét sổ xuyên thẳng ra ngoài phía trên thay vì móc câu phía dưới)",
        "w": "电脑 / 电话 / 电视"
      }
    ],
    "colloFull": [
      {
        "zh": "新电脑",
        "py": "xīn diànnǎo",
        "vn": "máy tính mới"
      },
      {
        "zh": "我的电脑",
        "py": "wǒ de diànnǎo",
        "vn": "máy tính của tôi"
      },
      {
        "zh": "一个电脑",
        "py": "yí gè diànnǎo",
        "vn": "một cái máy tính"
      },
      {
        "zh": "他的电脑",
        "py": "tā de diànnǎo",
        "vn": "máy tính của anh ấy"
      }
    ],
    "patterns": [
      {
        "s": "新 + 电脑",
        "m": "Máy tính mới"
      },
      {
        "s": "电 + 脑",
        "m": "Bộ óc (脑) chạy bằng điện (电)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Máy tính của tôi rất đẹp.",
        "answer": "我的电脑很好看。",
        "answerPy": "Wǒ de diànnǎo hěn hǎokàn.",
        "note": "我的电脑 — máy tính của tôi.",
        "pair": "很 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Đây có phải máy tính của anh ấy không?",
        "answer": "这是他的电脑吗？",
        "answerPy": "Zhè shì tā de diànnǎo ma?",
        "note": "他的电脑 — máy tính của anh ấy.",
        "pair": "……吗？"
      }
    ]
  },
  {
    "n": 19,
    "zh": "真",
    "py": "zhēn",
    "pos": "Phó từ",
    "vn": "thật, thực sự",
    "hv": "chân",
    "em": "💯",
    "lesson": 3,
    "ex_zh": "真好看！",
    "ex_py": "Zhēn hǎokàn!",
    "ex_vn": "Đẹp thật đấy!",
    "exList": [
      {
        "zh": "真好看！",
        "py": "Zhēn hǎokàn!",
        "vn": "Đẹp thật đấy!"
      }
    ],
    "hanzi": [
      {
        "c": "真",
        "p": "zhēn",
        "type": "上下结构 · Trên-dưới",
        "st": 10,
        "ord": "十 → 目 (mắt) → 八 (đáy)",
        "rad": "目 (mục – con mắt)",
        "mean": "thật, chân thật",
        "tip": "Bên trong có chữ 目 (con mắt) nhìn thẳng, phía trên có nét 十 như đang tập trung quan sát, phía dưới có 八 như đôi chân trụ vững → MẮT NHÌN THẬT KỸ, đứng vững để thấy điều CHÂN THẬT → nghĩa THẬT.",
        "cf": "直 (zhí – \"thẳng\", cũng chứa 目 ở giữa nhưng phần dưới là 十, không có 八 tách hai bên)",
        "w": "真好看 / 真的 / 认真"
      }
    ],
    "colloFull": [
      {
        "zh": "真好",
        "py": "zhēn hǎo",
        "vn": "tốt thật"
      },
      {
        "zh": "真好看",
        "py": "zhēn hǎokàn",
        "vn": "đẹp thật"
      },
      {
        "zh": "真忙",
        "py": "zhēn máng",
        "vn": "bận thật"
      },
      {
        "zh": "真高兴",
        "py": "zhēn gāoxìng",
        "vn": "vui thật"
      }
    ],
    "patterns": [
      {
        "s": "真 + tính từ",
        "m": "Cảm thán, không cần 了: 真好看！"
      },
      {
        "s": "真 (cảm thán) ≠ 很 (kể lại) — 真好看！/ 很好看。"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Đẹp thật!",
        "answer": "真好看！",
        "answerPy": "Zhēn hǎokàn!",
        "note": "真 dùng cho câu cảm thán, không cần 了.",
        "pair": "真 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm nay bận thật!",
        "answer": "今天真忙！",
        "answerPy": "Jīntiān zhēn máng!",
        "note": "真忙！là cảm thán; 很忙。là câu kể.",
        "pair": "真 + Adj"
      }
    ]
  },
  {
    "n": 20,
    "zh": "好看",
    "py": "hǎokàn",
    "pos": "Tính từ",
    "vn": "đẹp",
    "hv": "hảo khán",
    "em": "😍",
    "lesson": 3,
    "ex_zh": "真好看！",
    "ex_py": "Zhēn hǎokàn!",
    "ex_vn": "Đẹp thật đấy!",
    "exList": [
      {
        "zh": "真好看！",
        "py": "Zhēn hǎokàn!",
        "vn": "Đẹp thật đấy!"
      }
    ],
    "hanzi": [
      {
        "c": "好",
        "p": "hǎo",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "女 (nữ) trái → 子 (tử) phải",
        "rad": "女 (nữ – phụ nữ)",
        "mean": "tốt, đẹp, khoẻ",
        "tip": "女 (người mẹ) bên cạnh 子 (đứa con) → hình ảnh MẸ và CON bên nhau, một cảnh tượng TỐT ĐẸP, hạnh phúc → nghĩa TỐT, ĐẸP.",
        "cf": "如 (rú – \"như, giống như\", cũng có bộ 女 bên trái nhưng bên phải là 口 chứ không phải 子)",
        "w": "好看 / 你好 / 很好"
      },
      {
        "c": "看",
        "p": "kàn",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "手 (thủ, biến thể) trên → 目 (mục - mắt) dưới",
        "rad": "目 (mục – con mắt)",
        "mean": "xem, nhìn",
        "tip": "Bàn TAY (手) che phía trên con MẮT (目) → động tác lấy tay che nắng để NHÌN XA cho rõ → nghĩa XEM, NHÌN.",
        "cf": "着 (zhe/zháo – trợ từ/\"chạm\", phần trên cũng giống 手 biến thể nhưng bên dưới nối liền khác cấu trúc, dễ nhầm khi viết nhanh)",
        "w": "好看 / 看书 / 看见"
      }
    ],
    "colloFull": [
      {
        "zh": "真好看",
        "py": "zhēn hǎokàn",
        "vn": "đẹp thật"
      },
      {
        "zh": "很好看",
        "py": "hěn hǎokàn",
        "vn": "rất đẹp"
      },
      {
        "zh": "不好看",
        "py": "bù hǎokàn",
        "vn": "không đẹp"
      },
      {
        "zh": "好看的电脑",
        "py": "hǎokàn de diànnǎo",
        "vn": "cái máy tính đẹp"
      }
    ],
    "patterns": [
      {
        "s": "真 / 很 + 好看",
        "m": "Đẹp — nói về vật, người, phim, sách"
      },
      {
        "s": "好 + 看",
        "m": "Nhìn (看) thấy tốt (好) — cùng kiểu với 好吃"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Máy tính mới này đẹp thật!",
        "answer": "这个新电脑真好看！",
        "answerPy": "Zhège xīn diànnǎo zhēn hǎokàn!",
        "note": "好 + 看 — nhìn thấy tốt, tức là đẹp.",
        "pair": "真 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Cái này không đẹp.",
        "answer": "这个不好看。",
        "answerPy": "Zhège bù hǎokàn.",
        "note": "Phủ định tính từ thì bỏ 很, dùng 不.",
        "pair": "不 + Adj"
      }
    ]
  },
  {
    "n": 21,
    "zh": "喜欢",
    "py": "xǐhuan",
    "pos": "Động từ",
    "vn": "thích",
    "hv": "hỉ hoan",
    "em": "😊",
    "lesson": 3,
    "ex_zh": "我也很喜欢它。",
    "ex_py": "Wǒ yě hěn xǐhuan tā.",
    "ex_vn": "Em cũng rất thích nó.",
    "exList": [
      {
        "zh": "我也很喜欢它。",
        "py": "Wǒ yě hěn xǐhuan tā.",
        "vn": "Em cũng rất thích nó."
      }
    ],
    "hanzi": [
      {
        "c": "喜",
        "p": "xǐ",
        "type": "上下结构 · Trên-dưới",
        "st": 12,
        "ord": "士 → 冖 → 豆 (dạng cái trống) → 口 (miệng) dưới cùng",
        "rad": "口 (khẩu – miệng)",
        "mean": "vui mừng, thích",
        "tip": "Phần trên tượng hình cái TRỐNG được đánh vang lên, phía dưới là 口 (miệng) đang CA HÁT → cảnh đánh trống, ca hát VUI MỪNG → nghĩa VUI, THÍCH.",
        "cf": "嘉 (jiā – \"tốt đẹp\", cấu trúc phần trên khá giống 喜, dễ nhầm khi viết nhanh)",
        "w": "喜欢 / 恭喜 / 欢喜"
      },
      {
        "c": "欢",
        "p": "huan",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "又 (hựu, giản thể) trái → 欠 (khiếm - ngáp/thở) phải",
        "rad": "欠 (khiếm – hà hơi, thở dốc)",
        "mean": "vui vẻ, hoan hỉ",
        "tip": "又 (bàn tay, lặp lại động tác) đứng cạnh 欠 (miệng mở to như hà hơi, reo hò) → vỗ tay REO HÒ VUI VẺ → nghĩa VUI, dùng trong 喜欢 (thích).",
        "cf": "汉 (hàn – \"người Hán, chữ Hán\", cũng có 又 bên phải nhưng bộ 氵bên trái thay vì 欠)",
        "w": "喜欢 / 欢迎 / 欢乐"
      }
    ],
    "colloFull": [
      {
        "zh": "喜欢做饭",
        "py": "xǐhuan zuò fàn",
        "vn": "thích nấu ăn"
      },
      {
        "zh": "喜欢中国菜",
        "py": "xǐhuan Zhōngguó cài",
        "vn": "thích món Trung Quốc"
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
        "s": "喜 + 欢",
        "m": "Hai chữ đều mang nghĩa vui thích"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi rất thích nấu ăn.",
        "answer": "我很喜欢做饭。",
        "answerPy": "Wǒ hěn xǐhuan zuò fàn.",
        "note": "喜欢 + động từ — thích làm gì.",
        "pair": "喜欢 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Chị tôi không thích ăn sủi cảo.",
        "answer": "我姐姐不喜欢吃饺子。",
        "answerPy": "Wǒ jiějie bù xǐhuan chī jiǎozi.",
        "note": "不喜欢 — không thích.",
        "pair": "不 + V"
      }
    ]
  },
  {
    "n": 22,
    "zh": "它",
    "py": "tā",
    "pos": "Đại từ",
    "vn": "nó",
    "hv": "tha",
    "em": "📦",
    "lesson": 3,
    "ex_zh": "我也很喜欢它。",
    "ex_py": "Wǒ yě hěn xǐhuan tā.",
    "ex_vn": "Em cũng rất thích nó.",
    "exList": [
      {
        "zh": "我也很喜欢它。",
        "py": "Wǒ yě hěn xǐhuan tā.",
        "vn": "Em cũng rất thích nó."
      }
    ],
    "hanzi": [
      {
        "c": "它",
        "p": "tā",
        "type": "上下结构 · Trên-dưới",
        "st": 5,
        "ord": "宀 (miên - mái nhà) trên → 匕 (chuỷ) dưới",
        "rad": "宀 (miên – mái nhà)",
        "mean": "nó (đại từ chỉ vật, con vật)",
        "tip": "宀(mái nhà) che trên một hình 匕(giống con vật nhỏ cuộn mình) trú ẩn bên trong → nguyên nghĩa cổ chỉ con vật trong hang, sau dùng làm đại từ chỉ vật/con vật không phải người → nghĩa NÓ.",
        "cf": "宅 (zhái – \"nhà ở\", cũng bộ 宀 trên nhưng bên dưới là 乇 khác 匕)",
        "w": "喜欢它 / 它们 / 它是"
      }
    ],
    "colloFull": [
      {
        "zh": "喜欢它",
        "py": "xǐhuan tā",
        "vn": "thích nó"
      },
      {
        "zh": "它是",
        "py": "tā shì",
        "vn": "nó là"
      },
      {
        "zh": "它的名字",
        "py": "tā de míngzi",
        "vn": "tên của nó"
      }
    ],
    "patterns": [
      {
        "s": "它 thay cho ĐỒ VẬT hoặc con vật, không thay cho người"
      },
      {
        "s": "他 (nam) · 她 (nữ) · 它 (vật) — ba chữ đọc giống nhau là tā"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi rất thích nó.",
        "answer": "我很喜欢它。",
        "answerPy": "Wǒ hěn xǐhuan tā.",
        "note": "它 thay cho đồ vật, không thay cho người.",
        "pair": "喜欢 + N"
      },
      {
        "promptLang": "vi",
        "prompt": "Máy tính này mới, nó rất đẹp.",
        "answer": "这个电脑很新，它很好看。",
        "answerPy": "Zhège diànnǎo hěn xīn, tā hěn hǎokàn.",
        "note": "他 · 她 · 它 đọc giống nhau là tā.",
        "pair": "很 + Adj"
      }
    ]
  }
];

var wuData = [
  {img:'📅',label:'2025 年 5 月',py:'èr líng èr wǔ nián wǔ yuè',letter:'A'},
  {img:'🈷️',label:'星期一',py:'Xīngqīyī',letter:'B'},
  {img:'💻',label:'电脑',py:'diànnǎo',letter:'C'},
  {img:'🍳',label:'做饭',py:'zuò fàn',letter:'D'},
  {img:'😴',label:'休息',py:'xiūxi',letter:'E'},
  {img:'🥟',label:'饺子',py:'jiǎozi',letter:'F'},
];

// ══════════════════════════════════════════
// LUYỆN TẬP SÁCH BÀI TẬP (New HSK Course 1 Workbook, Bài 5: Ngữ âm + Mô phỏng đề thi)
// ══════════════════════════════════════════
var wbData = {
  sections: [
    {
      title: 'Ngữ âm',
      audio: '/audio/hsk1v3-bai-5/wb-yuyin.mp3',
      blocks: [
        { type: 'table', caption: 'Biến điệu của "不" (bù)',
          rows: [
            ['不 (bù) + shì (是)', '→  bú + shì (不是)'],
            ['不 (bù) + huì (会)', '→  bú + huì (不会)'],
            ['不 (bù) + dà (大)', '→  bú + dà (不大)'],
            ['不 (bù) + duì (对)', '→  bú + duì (不对)']
          ],
          note: '"不 (bù)" khi đứng một mình hoặc đứng trước âm tiết thanh 1, 2, 3 thì không đổi thanh. Khi đứng trước âm tiết thanh 4 thì đọc thành thanh 2: 不 (bù) + thanh 4 → 不 (bú) + thanh 4.' },
        { type: 'table', caption: 'Biến điệu của "一" (yī) — trường hợp (1): trước thanh 1/2/3, đọc thành thanh 4',
          rows: [
            ['yī (一) + xiē (些)', '→  yì + xiē (一些)'],
            ['yī (一) + nián (年)', '→  yì + nián (一年)'],
            ['yī (一) + kǒu (口)', '→  yì + kǒu (一口)']
          ] },
        { type: 'table', caption: 'Biến điệu của "一" (yī) — trường hợp (2): trước thanh 4, đọc thành thanh 2',
          rows: [
            ['yī (一) + gè (个)', '→  yí + gè (一个)'],
            ['yī (一) + rì (日)', '→  yí + rì (一日)'],
            ['yī (一) + suì (岁)', '→  yí + suì (一岁)']
          ],
          note: '"一 (yī)" khi đứng một mình hoặc biểu thị số thứ tự thì không đổi thanh. Có 2 trường hợp cần biến điệu: trước thanh 1/2/3 đọc thành thanh 4; trước thanh 4 đọc thành thanh 2.' }
      ]
    },
    {
      title: 'Nghe và đọc luyện tập',
      audio: '/audio/hsk1v3-bai-5/wb-tingdu.mp3',
      blocks: [
        { type: 'tonemc', caption: 'Nghe và chọn âm tiết nghe được, đọc to',
          items: [
            {before:'', after:'', answer:'gē', options:['gē','kē']},
            {before:'', after:'', answer:'qiǎng', options:['jiǎng','qiǎng']},
            {before:'', after:'', answer:'sóng', options:['cóng','sóng']},
            {before:'', after:'', answer:'nìng', options:['nìng','lìng']},
            {before:'', after:'', answer:'jiā', options:['jiā','xiā']},
            {before:'', after:'', answer:'cuàn', options:['zuàn','cuàn']},
            {before:'', after:'', answer:'tōu', options:['tōu','gōu']},
            {before:'', after:'', answer:'shí', options:['zhí','shí']}
          ] },
        { type: 'wordlist', caption: 'Nghe và đọc theo, chú ý biến điệu của "不"',
          items: ['búyào', 'bú kèqi', 'bù hē', 'bù lái', 'bù lěng', 'bù zhīdào', 'bù xuéxí', 'bù hǎotīng'] },
        { type: 'wordlist', caption: 'Nghe và đọc theo, chú ý biến điệu của "一"',
          items: ['yìtiān', 'yì yuán', 'yìdiǎnr', 'yíbàn', 'yì chē', 'yì rén', 'yì wǎn', 'yíxià'] }
      ]
    },
    {
      title: 'Mô phỏng đề thi',
      audio: '/audio/hsk1v3-bai-5/wb-mocktest.mp3',
      blocks: [
        { type: 'mocktest',
          listening: [
            { n: 1, options: [
              {key:'A', img:'/images/hsk1v3-bai-5-wb/q1a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-5-wb/q1b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-5-wb/q1c.jpg'}
            ], answer: 'C' },
            { n: 2, options: [
              {key:'A', img:'/images/hsk1v3-bai-5-wb/q2a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-5-wb/q2b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-5-wb/q2c.jpg'}
            ], answer: 'A' },
            { n: 3, options: [
              {key:'A', img:'/images/hsk1v3-bai-5-wb/q3a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-5-wb/q3b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-5-wb/q3c.jpg'}
            ], answer: 'B' },
            { n: 4, options: [
              {key:'A', text:'我不会'},
              {key:'B', text:'我吃饺子'},
              {key:'C', text:'做面条儿'}
            ], answer: 'A' },
            { n: 5, options: [
              {key:'A', text:'休息'},
              {key:'B', text:'星期四'},
              {key:'C', text:'五口人'}
            ], answer: 'B' },
            { n: 6, options: [
              {key:'A', img:'/images/hsk1v3-bai-5-wb/q6to8_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-5-wb/q6to8_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-5-wb/q6to8_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-5-wb/q6to8_d.jpg'}
            ], answer: 'C' },
            { n: 7, options: [
              {key:'A', img:'/images/hsk1v3-bai-5-wb/q6to8_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-5-wb/q6to8_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-5-wb/q6to8_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-5-wb/q6to8_d.jpg'}
            ], answer: 'B' },
            { n: 8, options: [
              {key:'A', img:'/images/hsk1v3-bai-5-wb/q6to8_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-5-wb/q6to8_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-5-wb/q6to8_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-5-wb/q6to8_d.jpg'}
            ], answer: 'D' },
            { n: 9, options: [
              {key:'A', text:'菜'},
              {key:'B', text:'饺子'},
              {key:'C', text:'面条儿'}
            ], answer: 'B' },
            { n: 10, options: [
              {key:'A', text:'4号'},
              {key:'B', text:'10号'},
              {key:'C', text:'14号'}
            ], answer: 'B' }
          ],
          reading: [
            { n: 11, prompt: '王老师，再见。', options: [
              {key:'A', img:'/images/hsk1v3-bai-5-wb/q11to13_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-5-wb/q11to13_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-5-wb/q11to13_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-5-wb/q11to13_d.jpg'}
            ], answer: 'D' },
            { n: 12, prompt: '今天我休息。', options: [
              {key:'A', img:'/images/hsk1v3-bai-5-wb/q11to13_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-5-wb/q11to13_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-5-wb/q11to13_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-5-wb/q11to13_d.jpg'}
            ], answer: 'C' },
            { n: 13, prompt: '我有一个儿子，他今年7岁。', options: [
              {key:'A', img:'/images/hsk1v3-bai-5-wb/q11to13_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-5-wb/q11to13_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-5-wb/q11to13_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-5-wb/q11to13_d.jpg'}
            ], answer: 'B' },
            { n: 14, prompt: '你去超市买什么？', options: [
              {key:'A', text:'好的，谢谢！'},
              {key:'B', text:'我不会。'},
              {key:'C', text:'面条儿。'},
              {key:'D', text:'5月6号。'}
            ], answer: 'C' },
            { n: 15, prompt: '你会做饭吗？', options: [
              {key:'A', text:'好的，谢谢！'},
              {key:'B', text:'我不会。'},
              {key:'C', text:'面条儿。'},
              {key:'D', text:'5月6号。'}
            ], answer: 'B' },
            { n: 16, prompt: '今天几号？', options: [
              {key:'A', text:'好的，谢谢！'},
              {key:'B', text:'我不会。'},
              {key:'C', text:'面条儿。'},
              {key:'D', text:'5月6号。'}
            ], answer: 'D' },
            { n: 17, prompt: '今天（　）号？', options: [
              {key:'A', text:'几'},
              {key:'B', text:'好看'},
              {key:'C', text:'名字'}
            ], answer: 'A' },
            { n: 18, prompt: '男：你的新电脑真（　）！\n女：谢谢，我也很喜欢。', options: [
              {key:'A', text:'几'},
              {key:'B', text:'好看'},
              {key:'C', text:'名字'}
            ], answer: 'B' },
            { n: 19, prompt: '我非常喜欢我的中文名字。\n★说话人喜欢什么？', options: [
              {key:'A', text:'新电脑'},
              {key:'B', text:'中国菜'},
              {key:'C', text:'中文名字'}
            ], answer: 'C' },
            { n: 20, prompt: '今天8号，你几号休息？\n★说话人想知道什么？', options: [
              {key:'A', text:'今天几号'},
              {key:'B', text:'哪天休息'},
              {key:'C', text:'星期几上班'}
            ], answer: 'B' }
          ]
        }
      ]
    }
  ]
};

var dialogData = [
  {scene:'刘明和王一雪聊天 · Hỏi ngày tháng',
   preQuiz:[
     {q:'今天几月几号？',opts:['9月8号','8月9号','9月18号'],ans:0,py:'Jīntiān jǐ yuè jǐ hào?',vn:'Hôm nay là ngày mấy tháng mấy?',optsPy:['9 yuè 8 hào','8 yuè 9 hào','9 yuè 18 hào'],optsVn:['ngày 8 tháng 9','ngày 9 tháng 8','ngày 18 tháng 9']},
     {q:'今天星期几？',opts:['星期一','星期日','星期六'],ans:1,py:'Jīntiān xīngqī jǐ?',vn:'Hôm nay là thứ mấy?',optsPy:['Xīngqīyī','Xīngqīrì','Xīngqīliù'],optsVn:['thứ Hai','Chủ nhật','thứ Bảy']},
     {q:'今天男的要做什么？',opts:['休息','上班','做饭'],ans:0,py:'Jīntiān nán de yào zuò shénme?',vn:'Hôm nay người nam phải làm gì?',optsPy:['Xiūxi','Shàngbān','Zuòfàn'],optsVn:['nghỉ ngơi','đi làm','nấu cơm']},
   ],
   lines:[
     {sp:1,zh:'今天几号？',py:'Jīntiān jǐ hào?',vn:'Hôm nay ngày mấy anh nhỉ?'},
     {sp:0,zh:'今天9月8号。',py:'Jīntiān jiǔ yuè bā hào.',vn:'Hôm nay là ngày 8 tháng 9.'},
     {sp:1,zh:'星期几？',py:'Xīngqī jǐ?',vn:'Thứ mấy vậy?'},
     {sp:0,zh:'星期日。今天我休息。',py:'Xīngqīrì. Jīntiān wǒ xiūxi.',vn:'Chủ nhật. Hôm nay anh được nghỉ.'},
   ]},
  {scene:'王一雪和杨同乐聊天 · Hỏi chuyện nấu ăn',
   preQuiz:[
     {q:'杨同乐会做饭吗？',opts:['会','不会','不知道'],ans:0,py:'Yáng Tónglè huì zuòfàn ma?',vn:'Dương Đồng Lạc có biết nấu ăn không?',optsPy:['Huì','Bú huì','Bù zhīdao'],optsVn:['biết','không biết','không rõ']},
     {q:'杨同乐会做什么菜？',opts:['面条儿、饺子','米饭、汤','水果沙拉'],ans:0,py:'Yáng Tónglè huì zuò shénme cài?',vn:'Dương Đồng Lạc biết nấu món gì?',optsPy:['Miàntiáor, jiǎozi','Mǐfàn, tāng','Shuǐguǒ shālā'],optsVn:['mì sợi, sủi cảo','cơm, canh','salad hoa quả']},
   ],
   lines:[
     {sp:0,zh:'你会做饭吗？',py:'Nǐ huì zuò fàn ma?',vn:'Em có biết nấu ăn không?'},
     {sp:1,zh:'我会做。',py:'Wǒ huì zuò.',vn:'Em biết.'},
     {sp:0,zh:'你会做什么？',py:'Nǐ huì zuò shénme?',vn:'Em biết nấu món gì?'},
     {sp:1,zh:'我会做面条儿、饺子，也会做一些菜。星期天我也做饭。',py:'Wǒ huì zuò miàntiáor, jiǎozi, yě huì zuò yìxiē cài. Xīngqītiān wǒ yě zuò fàn.',vn:'Em biết nấu mì, sủi cảo và biết chế biến một số món ăn khác. Chủ nhật em cũng nấu ăn.'},
   ]},
  {scene:'王一雪和杨同乐下班聊天 · Khen máy tính mới',
   preQuiz:[
     {q:'这台新电脑是谁的？',opts:['杨同乐的','王一雪的','别人的'],ans:0,py:'Zhè tái xīn diànnǎo shì shéi de?',vn:'Chiếc máy tính mới này là của ai?',optsPy:['Yáng Tónglè de','Wáng Yīxuě de','Biérén de'],optsVn:['của Dương Đồng Lạc','của Vương Nhất Tuyết','của người khác']},
     {q:'王一雪觉得这台电脑怎么样？',opts:['真好看','不好看','太贵了'],ans:0,py:'Wáng Yīxuě juéde zhè tái diànnǎo zěnmeyàng?',vn:'Vương Nhất Tuyết thấy chiếc máy tính này thế nào?',optsPy:['Zhēn hǎokàn','Bù hǎokàn','Tài guì le'],optsVn:['đẹp thật','không đẹp','đắt quá']},
   ],
   lines:[
     {sp:0,zh:'同乐，下班吗？',py:'Tónglè, xiàbān ma?',vn:'Đồng Lạc, em tan làm chưa?'},
     {sp:1,zh:'下班。',py:'Xiàbān.',vn:'Em tan làm rồi.'},
     {sp:0,zh:'这是你的新电脑吗？',py:'Zhè shì nǐ de xīn diànnǎo ma?',vn:'Đây là máy tính mới của em à?'},
     {sp:1,zh:'是的，是我的新电脑。',py:'Shì de, shì wǒ de xīn diànnǎo.',vn:'Đúng vậy, đây là máy tính mới của em.'},
     {sp:0,zh:'真好看！',py:'Zhēn hǎokàn!',vn:'Đẹp thật đấy!'},
     {sp:1,zh:'我也很喜欢它。',py:'Wǒ yě hěn xǐhuan tā.',vn:'Em cũng rất thích nó.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 1 · GHÉP TỪ (Collocation)
// ══════════════════════════════════════════
var matchData = [
  {left:'星', right:'期'},
  {left:'休', right:'息'},
  {left:'做', right:'饭'},
  {left:'面', right:'条儿'},
  {left:'下', right:'班'},
  {left:'喜', right:'欢'},
  {left:'好', right:'看'},
  {left:'电', right:'脑'},
];

// ══════════════════════════════════════════
// PHẦN 2 · NGHE — nghe câu (giọng đọc máy) → chọn đáp án
// ══════════════════════════════════════════
var listenData = [
  {audio:'今天十月一号，星期二。',
   questions:[
     {q:'Hôm nay là ngày nào?', opts:['Ngày 10 tháng 1, thứ Ba', 'Ngày 1 tháng 10, thứ Ba', 'Ngày 1 tháng 10, thứ Hai'], ans:1, exp:'十月一号: tháng trước, ngày sau → ngày 1 tháng 10; 星期二 là thứ Ba (không phải thứ Hai).'},
   ]},
  {audio:'我哥哥不会做饭，我姐姐会做一些菜。',
   questions:[
     {q:'Ai biết nấu ăn?', opts:['Chị gái', 'Anh trai', 'Không ai cả'], ans:0, exp:'哥哥不会做饭 = anh trai không biết nấu; 姐姐会做一些菜 = chị gái biết nấu vài món.'},
   ]},
  {audio:'星期六我不休息，星期天休息。',
   questions:[
     {q:'Người nói được nghỉ ngày nào?', opts:['Thứ Bảy', 'Cả hai ngày', 'Chủ nhật'], ans:2, exp:'星期六我不休息 = thứ Bảy không nghỉ; 星期天休息 = Chủ nhật nghỉ.'},
   ]},
  {audio:'安妮有一个新电脑，它真好看。',
   questions:[
     {q:'Cái gì đẹp?', opts:['Em gái An Ni', 'Món ăn An Ni nấu', 'Máy tính mới của An Ni'], ans:2, exp:'它 = nó, chỉ 新电脑 (máy tính mới) ở câu trước; 真好看 = đẹp thật.'},
   ]},
  {audio:'王一雪今天不下班，她今天很忙。',
   questions:[
     {q:'Hôm nay Vương Nhất Tuyết thế nào?', opts:['Tan làm về nghỉ', 'Không tan làm, rất bận', 'Ở nhà nấu ăn'], ans:1, exp:'不下班 = không tan làm; 很忙 = rất bận.'},
   ]},
  {audio:'你喜欢你的新电脑吗？——不太喜欢，它不好看。',
   questions:[
     {q:'Người thứ hai thấy máy tính mới thế nào?', opts:['Rất thích, nó đẹp', 'Không thích lắm, nó không đẹp', 'Thích, nhưng nó không mới'], ans:1, exp:'不太喜欢 = không thích lắm; 它不好看 = nó không đẹp.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 3a · ĐIỀN TỪ
// ══════════════════════════════════════════
var fillData = [
  {pre:'Hôm nay là ngày 20 tháng 8: “今天', blank:'八月', post:'二十号。”', hint:'(tháng 8)', ans:'八月', exp:'Ngày tháng nói từ lớn đến nhỏ: tháng trước, ngày sau — 八月二十号, không theo tiếng Việt “ngày 20 tháng 8”.'},
  {pre:'A: “你星期几休息？” — Bạn nghỉ thứ Sáu. B: “星期', blank:'五', post:'。”', hint:'(thứ Sáu)', ans:'五', exp:'Thứ Hai = 星期一, nên thứ Sáu = 星期五 (lệch một số so với tiếng Việt).'},
  {pre:'Ghi trên lịch (văn viết), ngày 1 tháng 12: “十二月一', blank:'日', post:'”', hint:'(ngày — văn viết)', ans:'日', exp:'Văn viết dùng 日, khẩu ngữ dùng 号: 十二月一日 = 十二月一号.'},
  {pre:'Bạn hỏi bạn mới quen: “你', blank:'会', post:'做中国菜吗？”', hint:'(biết)', ans:'会', exp:'会 + động từ = biết làm việc gì nhờ học: 会做中国菜.'},
  {pre:'“我', blank:'不会', post:'做泰国菜，你会吗？”', hint:'(không biết)', ans:'不会', exp:'Phủ định của 会 là 不会; không dùng 没有 trước 会.'},
  {pre:'Thấy ảnh em gái của bạn mình, bạn khen: “你妹妹', blank:'真', post:'好看！”', hint:'(thật)', ans:'真', exp:'真 + tính từ = … thật!, câu cảm thán; không dùng 是 trước 好看.'},
  {pre:'Bạn kể về em gái: “我妹妹不太', blank:'喜欢', post:'面条儿。”', hint:'(thích)', ans:'喜欢', exp:'不太 + 喜欢 = không thích lắm; 不太 đứng trước động từ.'},
  {pre:'“这是我的电脑，', blank:'它', post:'很新。”', hint:'(nó)', ans:'它', exp:'Chỉ đồ vật, con vật dùng 它; người nữ mới dùng 她.'},
  {pre:'Năm giờ chiều, bạn hỏi cô giáo: “王老师，您', blank:'下班', post:'吗？”', hint:'(tan làm)', ans:'下班', exp:'下班 = tan làm; thêm 吗 cuối câu để hỏi có/không.'},
  {pre:'Thấy một cô giáo lạ, bạn hỏi bạn cùng lớp: “这是你们的', blank:'新', post:'老师吗？”', hint:'(mới)', ans:'新', exp:'新 đứng TRƯỚC danh từ: 新老师, không nói 老师新 theo tiếng Việt “cô giáo mới”.'},
];

// ══════════════════════════════════════════
// PHẦN 3b · SẮP XẾP
// ══════════════════════════════════════════
var sortData = [
  {words:['你','会','做','哪','国','菜','？'], ans:'你会做哪国菜？', audio:'你会做哪国菜？'},
  {words:['今天','不是','星期六','。'], ans:'今天不是星期六。', audio:'今天不是星期六。'},
  {words:['我','哥哥','也','会','做饭','。'], ans:'我哥哥也会做饭。', audio:'我哥哥也会做饭。'},
  {words:['星期天','你','休息','吗','？'], ans:'星期天你休息吗？', audio:'星期天你休息吗？', alt:['你星期天休息吗？']},
  {words:['这','是','谁','的','电脑','？'], ans:'这是谁的电脑？', audio:'这是谁的电脑？'},
  {words:['我','很','喜欢','做','饺子','。'], ans:'我很喜欢做饺子。', audio:'我很喜欢做饺子。'},
  {words:['我','会','做','面条儿','和','饺子','。'], ans:'我会做面条儿和饺子。', audio:'我会做面条儿和饺子。', alt:['我会做饺子和面条儿。']},
];

// ══════════════════════════════════════════
// PHẦN 3c · TRẮC NGHIỆM
// ══════════════════════════════════════════
var mcData = [
  {q:'Hôm nay là ngày 8 tháng 9. Bạn nói:', opts:['今天九月八号。', '今天八号九月。', '今天是八号九月。', '今天八月九号。'], ans:0, exp:'Tháng trước, ngày sau: 九月八号; 八月九号 lại là ngày 9 tháng 8.'},
  {q:'Câu nào SAI?', opts:['我的电脑是很新。', '今天我们不工作。', '杨同乐会做饺子。', '她喜欢中国。'], ans:0, exp:'Tính từ (新) làm vị ngữ không dùng 是: 我的电脑很新.'},
  {q:'A: “今天几号？” — B đáp:', opts:['二十八号。', '星期三。', '今天休息。', '几月？'], ans:0, exp:'几号 hỏi ngày → trả lời số + 号; 星期三 là câu trả lời cho 星期几.'},
  {q:'Hôm nay thứ Tư. Bạn nói:', opts:['今天星期三。', '今天星期四。', '今天是星期四。', '今天三星期。'], ans:0, exp:'Thứ Tư = 星期三 (thứ Hai là 星期一); số đứng SAU 星期.'},
  {q:'Bạn muốn hỏi Đồng Lạc có biết nấu mì không:', opts:['同乐，你会做面条儿吗？', '同乐，你会面条儿吗？', '同乐，你做会面条儿吗？', '同乐，你会做面条儿呢？'], ans:0, exp:'会 phải đi với động từ (会做), không đứng thẳng trước món ăn.'},
  {q:'Đồng Lạc cho bạn xem máy tính mới. Bạn khen “Đẹp thật!”:', opts:['真好看！', '真很好看！', '好看真！', '是真好看！'], ans:0, exp:'真 đứng ngay trước tính từ; không ghép 真 với 很, không thêm 是.'},
  {q:'Bạn mình hỏi bạn có thích máy tính mới không. Bạn đáp “Tôi rất thích nó.”', opts:['我很喜欢它。', '我喜欢很它。', '我很它喜欢。', '我很喜欢她。'], ans:0, exp:'很 + 喜欢 + tân ngữ; máy tính là đồ vật nên dùng 它, không dùng 她.'},
  {q:'Bạn muốn nói “Tôi biết nấu vài món Pháp.”', opts:['我会做一些法国菜。', '我会做法国一些菜。', '我一些会做法国菜。', '我会一些做法国菜。'], ans:0, exp:'一些 đứng ngay trước cụm danh từ: 一些法国菜.'},
  {q:'Bạn muốn nói “Chủ nhật bố tôi nghỉ.”', opts:['星期日我爸爸休息。', '星期七我爸爸休息。', '我爸爸休息星期日。', '星期日我爸爸是休息。'], ans:0, exp:'Chủ nhật là 星期日/星期天 (không có 星期七); thời gian đứng trước động từ; không thêm 是.'},
  {q:'Bạn muốn hỏi “Mẹ bạn biết nấu món gì?”', opts:['你妈妈会做什么？', '你妈妈会做什么吗？', '你妈妈什么会做？', '你妈妈会什么做？'], ans:0, exp:'Câu đã có 什么 thì không thêm 吗; 什么 đứng sau động từ 做.'},
  {q:'Bạn muốn nói “máy tính mới của tôi”:', opts:['我的新电脑', '我的电脑新', '新我的电脑', '我新的电脑的'], ans:0, exp:'Người sở hữu + 的 + 新 + danh từ: 我的新电脑.'},
];

// ══════════════════════════════════════════
// PHẦN 4 · LUYỆN NÓI
// ══════════════════════════════════════════
var speakingData = {
  intro: 'Nhấn nút loa nghe câu hỏi, rồi tự ghi âm câu trả lời về chính bạn.',
  questions: [
    {q_zh: '今天几月几号？星期几？', q_vn: 'Bạn học hỏi hôm nay ngày mấy tháng mấy, thứ mấy. Hãy trả lời theo đúng ngày hôm nay.',
     hint: '今天……月……号，星期……。', sample: '今天三月六号，星期一。', sample_vn: 'Hôm nay là ngày 6 tháng 3, thứ Hai.',
     note: 'Tháng trước, ngày sau, thứ ở cuối; câu nói ngày tháng không cần 是.'},
    {q_zh: '你会做饭吗？', q_vn: 'Bạn học hỏi bạn có biết nấu ăn không. Hãy trả lời và kể vài món bạn biết nấu.',
     hint: '我会/不会做饭，我会做……', sample: '我会做饭，我会做饺子和一些中国菜。', sample_vn: 'Tôi biết nấu ăn, tôi biết làm sủi cảo và vài món Trung Quốc.',
     note: '会 + động từ = biết làm nhờ học; phủ định là 不会.'},
    {q_zh: '这是我妈妈的新电脑。', q_vn: 'Bạn của bạn khoe máy tính mới của mẹ bạn ấy. Hãy khen và nói bạn thích nó.',
     hint: '……真好看！我很喜欢。', sample: '你妈妈的电脑真好看！我很喜欢。', sample_vn: 'Máy tính của mẹ bạn đẹp thật! Mình rất thích.',
     note: '真 + tính từ để khen; không dùng 是 trước 好看.'},
    {q_zh: '星期天你做什么？', q_vn: 'Bạn học hỏi Chủ nhật bạn làm gì. Hãy nói về bạn.',
     hint: '星期天我……', sample: '星期天我不工作，我做饭。', sample_vn: 'Chủ nhật tôi không làm việc, tôi nấu cơm.',
     note: 'Từ chỉ thời gian (星期天) đứng trước động từ.'},
    {q_zh: '你喜欢什么菜？', q_vn: 'Bạn mới quen hỏi bạn thích món ăn gì. Hãy trả lời.',
     hint: '我喜欢……，也喜欢……', sample: '我喜欢中国菜，也喜欢面条儿。', sample_vn: 'Tôi thích món Trung Quốc, cũng thích mì.',
     note: '也 đứng trước động từ 喜欢.'},
  ],
};

// ══════════════════════════════════════════
// LUYỆN DỊCH (Việt → Trung)
// ══════════════════════════════════════════
var translateData = [
  {vi:'Máy tính của chị gái bạn là máy mới à? — Không phải, nó không mới.', zh:'你姐姐的电脑是新的吗？——不是，它不新。', py:'Nǐ jiějie de diànnǎo shì xīn de ma? — Bú shì, tā bù xīn.'},
  {vi:'Ngày 20 tháng 10 là thứ mấy? — Thứ Năm.', zh:'十月二十号是星期几？——星期四。', py:'Shí yuè èrshí hào shì xīngqī jǐ? — Xīngqīsì.'},
  {vi:'Con gái tôi năm nay sáu tuổi, cháu rất thích sủi cảo.', zh:'我女儿今年六岁，她很喜欢饺子。', py:'Wǒ nǚ\'ér jīnnián liù suì, tā hěn xǐhuan jiǎozi.'},
  {vi:'Bố bạn có thích món Thái không? — Rất thích, mẹ tôi cũng biết nấu.', zh:'你爸爸喜欢泰国菜吗？——很喜欢，我妈妈也会做。', py:'Nǐ bàba xǐhuan Tàiguó cài ma? — Hěn xǐhuan, wǒ māma yě huì zuò.'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (Trung → Việt) — nội dung KHÁC với chiều Việt→Trung ở trên
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Cô Vương Chủ nhật cũng làm việc, cô ấy rất bận.', zh:'王老师星期天也工作，她很忙。', py:'Wáng lǎoshī Xīngqītiān yě gōngzuò, tā hěn máng.'},
  {vi:'Nó là máy tính của bạn gái tôi, không phải của tôi.', zh:'它是我女朋友的电脑，不是我的。', py:'Tā shì wǒ nǚpéngyou de diànnǎo, bú shì wǒ de.'},
  {vi:'Dương Đồng Lạc có biết nấu món Pháp không? — Không, anh ấy biết nấu món Trung Quốc.', zh:'杨同乐会做法国菜吗？——不会，他会做中国菜。', py:'Yáng Tónglè huì zuò Fǎguó cài ma? — Bú huì, tā huì zuò Zhōngguó cài.'},
  {vi:'Nhà bạn ai biết nấu ăn? — Mẹ tôi.', zh:'你们家谁会做饭？——我妈妈。', py:'Nǐmen jiā shéi huì zuò fàn? — Wǒ māma.'},
];

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk1v3/bai-5.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ hợp với ảnh đó.","goiY":"chọn từ đúng cho mỗi ảnh","nhanTen":"Từ","khen":"🎉 Đúng hết! Ngày nghỉ của em chắc vui lắm!","mon":[{"src":"/images/truc-quan/hsk1v3/bai-5/may-tinh.webp","w":720,"h":540,"chu":"","ten":"电脑","py":"diànnǎo","vn":"máy tính, máy vi tính","giai":"Chiếc máy tính xách tay trên bàn — 电脑 diànnǎo: máy tính."},{"src":"/images/truc-quan/hsk1v3/bai-5/nau-an.webp","w":720,"h":540,"chu":"","ten":"做饭","py":"zuò fàn","vn":"nấu ăn","giai":"Đảo thức ăn trong chảo trên bếp — 做饭 zuò fàn: nấu ăn, nấu cơm."},{"src":"/images/truc-quan/hsk1v3/bai-5/sui-cao.webp","w":720,"h":540,"chu":"","ten":"饺子","py":"jiǎozi","vn":"sủi cảo","giai":"Đĩa sủi cảo luộc — 饺子 jiǎozi, món người Trung Quốc rất thích."},{"src":"/images/truc-quan/hsk1v3/bai-5/vong.webp","w":600,"h":450,"chu":"","ten":"休息","py":"xiūxi","vn":"nghỉ, nghỉ ngơi","giai":"Nằm võng thư giãn ngày nghỉ — 休息 xiūxi: nghỉ, nghỉ ngơi."}]},"capTu":[{"anh":[],"tu":[{"i":0,"zh":"今天","py":"jīntiān","pos":"Danh từ","vn":"hôm nay","hv":"kim thiên","cum":[{"zh":"今天的菜","py":"jīntiān de cài","vn":"món ăn hôm nay"}],"vd":[{"zh":"今天几号？","py":"Jīntiān jǐ hào?","vn":"Hôm nay ngày mấy?"}]},{"i":4,"zh":"星期","py":"xīngqī","pos":"Danh từ","vn":"thứ, tuần","hv":"tinh kỳ","cum":[{"zh":"星期几","py":"xīngqī jǐ","vn":"thứ mấy"},{"zh":"星期一","py":"xīngqī yī","vn":"thứ hai"}],"vd":[{"zh":"今天星期几？——星期五。","py":"Jīntiān xīngqī jǐ? — Xīngqīwǔ.","vn":"Hôm nay thứ mấy? — Thứ sáu."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-5/lich.webp","w":720,"h":540,"chu":"几月几号？— lịch để bàn: 7月11号"}],"tu":[{"i":2,"zh":"月","py":"yuè","pos":"Danh từ","vn":"tháng","hv":"nguyệt","cum":[{"zh":"几月","py":"jǐ yuè","vn":"tháng mấy"},{"zh":"五月","py":"wǔ yuè","vn":"tháng năm"}],"vd":[{"zh":"今天五月二十号。","py":"Jīntiān wǔ yuè èrshí hào.","vn":"Hôm nay là ngày 20 tháng 5."}]},{"i":1,"zh":"号","py":"hào","pos":"Lượng từ","vn":"ngày, mùng","hv":"hiệu","cum":[{"zh":"几号","py":"jǐ hào","vn":"ngày mấy"},{"zh":"十号","py":"shí hào","vn":"ngày mười"}],"vd":[{"zh":"今天9月8号。","py":"Jīntiān jiǔ yuè bā hào.","vn":"Hôm nay là ngày 8 tháng 9."}]}]},{"anh":[],"tu":[{"i":3,"zh":"日","py":"rì","pos":"Lượng từ","vn":"ngày","hv":"nhật","cum":[{"zh":"五月一日","py":"wǔ yuè yí rì","vn":"ngày 1 tháng 5"},{"zh":"几月几日","py":"jǐ yuè jǐ rì","vn":"ngày mấy tháng mấy"}],"vd":[{"zh":"今天是五月一日。","py":"Jīntiān shì wǔ yuè yí rì.","vn":"Hôm nay là ngày 1 tháng 5."}]},{"i":5,"zh":"星期日","py":"Xīngqīrì","pos":"Danh từ","vn":"Chủ nhật","hv":"Tinh Kỳ Nhật","cum":[],"vd":[{"zh":"星期日。今天我休息。","py":"Xīngqīrì. Jīntiān wǒ xiūxi.","vn":"Chủ nhật. Hôm nay anh được nghỉ."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-5/vong.webp","w":600,"h":450,"chu":"星期天休息 — Chủ nhật nằm võng"}],"tu":[{"i":6,"zh":"星期天","py":"Xīngqītiān","pos":"Danh từ","vn":"Chủ nhật","hv":"Tinh Kỳ Thiên","cum":[],"vd":[{"zh":"星期天我也做饭。","py":"Xīngqītiān wǒ yě zuò fàn.","vn":"Chủ nhật tôi cũng nấu ăn."}]},{"i":7,"zh":"休息","py":"xiūxi","pos":"Động từ","vn":"nghỉ, nghỉ ngơi","hv":"hưu tức","cum":[{"zh":"想休息","py":"xiǎng xiūxi","vn":"muốn nghỉ"},{"zh":"不休息","py":"bù xiūxi","vn":"không nghỉ"}],"vd":[{"zh":"你今天休息吗？——不，我很忙。","py":"Nǐ jīntiān xiūxi ma? — Bù, wǒ hěn máng.","vn":"Hôm nay bạn nghỉ à? — Không, mình bận lắm."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-5/nau-an.webp","w":720,"h":540,"chu":"做饭 — nấu ăn"}],"tu":[{"i":9,"zh":"做饭","py":"zuò fàn","pos":"Cụm từ","vn":"nấu ăn","hv":"tố phạn","cum":[{"zh":"想做饭","py":"xiǎng zuò fàn","vn":"muốn nấu ăn"}],"vd":[{"zh":"你会做饭吗？","py":"Nǐ huì zuò fàn ma?","vn":"Em có biết nấu ăn không?"}]},{"i":10,"zh":"做","py":"zuò","pos":"Động từ","vn":"làm, nấu","hv":"tố","cum":[{"zh":"做菜","py":"zuò cài","vn":"nấu món ăn"},{"zh":"做什么","py":"zuò shénme","vn":"làm gì"}],"vd":[{"zh":"你会做什么？","py":"Nǐ huì zuò shénme?","vn":"Em biết nấu món gì?"}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-5/mi.webp","w":600,"h":450,"chu":"面条儿 — mì sợi"},{"src":"/images/truc-quan/hsk1v3/bai-5/sui-cao.webp","w":720,"h":540,"chu":"饺子 — sủi cảo"}],"tu":[{"i":11,"zh":"面条儿","py":"miàntiáor","pos":"Danh từ","vn":"mì, mì sợi","hv":"diện điều nhi","cum":[{"zh":"做面条儿","py":"zuò miàntiáor","vn":"làm mì"}],"vd":[{"zh":"我会做面条儿、饺子。","py":"Wǒ huì zuò miàntiáor, jiǎozi.","vn":"Em biết nấu mì, sủi cảo."}]},{"i":12,"zh":"饺子","py":"jiǎozi","pos":"Danh từ","vn":"sủi cảo","hv":"giảo tử","cum":[{"zh":"中国饺子","py":"Zhōngguó jiǎozi","vn":"sủi cảo Trung Quốc"}],"vd":[{"zh":"你喜欢饺子吗？","py":"Nǐ xǐhuan jiǎozi ma?","vn":"Bạn có thích sủi cảo không?"}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-5/mon-an.webp","w":720,"h":540,"chu":"一些中国菜 — vài món ăn Trung Quốc"}],"tu":[{"i":13,"zh":"一些","py":"yìxiē","pos":"Số lượng từ","vn":"một số, một vài","hv":"nhất ta","cum":[{"zh":"一些菜","py":"yìxiē cài","vn":"một ít thức ăn"},{"zh":"一些饺子","py":"yìxiē jiǎozi","vn":"một ít sủi cảo"}],"vd":[{"zh":"也会做一些菜。","py":"Yě huì zuò yìxiē cài.","vn":"Cũng biết chế biến một số món ăn khác."}]},{"i":14,"zh":"菜","py":"cài","pos":"Danh từ","vn":"món ăn, rau","hv":"thái","cum":[{"zh":"中国菜","py":"Zhōngguó cài","vn":"món Trung Quốc"},{"zh":"做菜","py":"zuò cài","vn":"nấu món ăn"}],"vd":[{"zh":"你会做这两个菜吗？","py":"Nǐ huì zuò zhè liǎng gè cài ma?","vn":"Bạn có biết làm hai món này không?"}]}]},{"anh":[],"tu":[{"i":8,"zh":"会","py":"huì","pos":"Động từ năng nguyện","vn":"biết, có thể","hv":"hội","cum":[{"zh":"会做饭","py":"huì zuò fàn","vn":"biết nấu ăn"},{"zh":"不会","py":"bú huì","vn":"không biết"}],"vd":[{"zh":"爸爸不会做饭，妈妈会。","py":"Bàba bú huì zuòfàn, māma huì.","vn":"Bố không biết nấu ăn, mẹ thì biết."}]},{"i":20,"zh":"喜欢","py":"xǐhuan","pos":"Động từ","vn":"thích","hv":"hỉ hoan","cum":[{"zh":"喜欢中国菜","py":"xǐhuan Zhōngguó cài","vn":"thích món Trung Quốc"},{"zh":"很喜欢","py":"hěn xǐhuan","vn":"rất thích"}],"vd":[{"zh":"我很喜欢我的中文老师。","py":"Wǒ hěn xǐhuan wǒ de Zhōngwén lǎoshī.","vn":"Tôi rất thích cô giáo tiếng Trung của tôi."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-5/may-tinh.webp","w":720,"h":540,"chu":"新电脑 — máy tính mới"}],"tu":[{"i":16,"zh":"新","py":"xīn","pos":"Tính từ","vn":"mới","hv":"tân","cum":[{"zh":"新同学","py":"xīn tóngxué","vn":"bạn học mới"},{"zh":"新老师","py":"xīn lǎoshī","vn":"giáo viên mới"}],"vd":[{"zh":"我们有一个新同学。","py":"Wǒmen yǒu yí gè xīn tóngxué.","vn":"Lớp chúng tôi có một bạn mới."}]},{"i":17,"zh":"电脑","py":"diànnǎo","pos":"Danh từ","vn":"máy tính, máy vi tính","hv":"điện não","cum":[{"zh":"新电脑","py":"xīn diànnǎo","vn":"máy tính mới"},{"zh":"我的电脑","py":"wǒ de diànnǎo","vn":"máy tính của tôi"}],"vd":[{"zh":"这是你的新电脑吗？","py":"Zhè shì nǐ de xīn diànnǎo ma?","vn":"Đây là máy tính mới của em à?"}]}]},{"anh":[],"tu":[{"i":18,"zh":"真","py":"zhēn","pos":"Phó từ","vn":"thật, thực sự","hv":"chân","cum":[{"zh":"真好","py":"zhēn hǎo","vn":"tốt thật"},{"zh":"真高兴","py":"zhēn gāoxìng","vn":"vui thật"}],"vd":[{"zh":"今天我真高兴！","py":"Jīntiān wǒ zhēn gāoxìng!","vn":"Hôm nay tôi vui thật!"}]},{"i":19,"zh":"好看","py":"hǎokàn","pos":"Tính từ","vn":"đẹp","hv":"hảo khán","cum":[{"zh":"很好看","py":"hěn hǎokàn","vn":"rất đẹp"},{"zh":"不好看","py":"bù hǎokàn","vn":"không đẹp"}],"vd":[{"zh":"真好看！","py":"Zhēn hǎokàn!","vn":"Đẹp thật đấy!"}]}]},{"anh":[],"tu":[{"i":15,"zh":"下班","py":"xiàbān","pos":"Động từ","vn":"tan làm, tan ca","hv":"hạ ban","cum":[{"zh":"下班做饭","py":"xiàbān zuò fàn","vn":"tan làm về nấu cơm"}],"vd":[{"zh":"同乐，下班吗？","py":"Tónglè, xiàbān ma?","vn":"Đồng Lạc, tan làm chưa?"}]}]},{"anh":[],"tu":[{"i":21,"zh":"它","py":"tā","pos":"Đại từ","vn":"nó","hv":"tha","cum":[{"zh":"喜欢它","py":"xǐhuan tā","vn":"thích nó"}],"vd":[{"zh":"我也很喜欢它。","py":"Wǒ yě hěn xǐhuan tā.","vn":"Em cũng rất thích nó."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"刘明","anh":"/images/nhan-vat/liuming.svg"},{"ten":"王一雪","anh":"/images/nhan-vat/yixue.svg"}],[{"ten":"王一雪","anh":"/images/nhan-vat/yixue.svg"},{"ten":"杨同乐","anh":"/images/nhan-vat/tongle.svg"}],[{"ten":"王一雪","anh":"/images/nhan-vat/yixue.svg"},{"ten":"杨同乐","anh":"/images/nhan-vat/tongle.svg"}]],"anh":[null,null,{"src":"/images/truc-quan/hsk1v3/bai-5/may-tinh.webp","w":720,"h":540,"chu":"这是你的新电脑吗？"}]},"nguonAnh":[{"anh":"/images/truc-quan/hsk1v3/bai-5/may-tinh.webp","tacPham":"HP ENVY 14 eb0001nx Laptop","tacGia":"Kskhh","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=114708355"},{"anh":"/images/truc-quan/hsk1v3/bai-5/nau-an.webp","tacPham":"Ginger chicken (3168342551)","tacGia":"Ginny","giayPhep":"CC BY-SA 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=8196053"},{"anh":"/images/truc-quan/hsk1v3/bai-5/sui-cao.webp","tacPham":"Jiaozi GS CN","tacGia":"Emcc83","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=102442263"},{"anh":"/images/truc-quan/hsk1v3/bai-5/vong.webp","tacPham":"Hammock - Polynesia","tacGia":"Chris McClave from Connecticut, United States","giayPhep":"CC BY 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=4098084"},{"anh":"/images/truc-quan/hsk1v3/bai-5/lich.webp","tacPham":"Desk calendar 2022 July 11 - 03-53PM","tacGia":"Nesnad","giayPhep":"CC BY 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=120330130"},{"anh":"/images/truc-quan/hsk1v3/bai-5/mi.webp","tacPham":"Lanzhou-style beef noodle soup at Qiaotou (20190610190359)","tacGia":"N509FZ","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=79613972"},{"anh":"/images/truc-quan/hsk1v3/bai-5/mon-an.webp","tacPham":"Special foods & cuisines in Chongqing - Family Dinner 3rd","tacGia":"Jason M. C., Han","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=78342888"}]};
// ==== hết trucQuanData ====
