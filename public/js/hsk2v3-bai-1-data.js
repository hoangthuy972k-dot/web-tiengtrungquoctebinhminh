// HSK 2 (3.0 Mới) · Bài 1 · 她请我们吃了北京烤鸭
// Nguồn: Giáo trình New HSK 2 (bản Trung - Việt), bài 1, trang 001-009.

var vocabData = [
  {
    "n": 1,
    "zh": "就",
    "py": "jiù",
    "pos": "Phó từ",
    "vn": "chính (là), thì",
    "hv": "tựu",
    "em": "👉",
    "lesson": 1,
    "ex_zh": "你们就是她的学生吧？",
    "ex_py": "Nǐmen jiù shì tā de xuésheng ba?",
    "ex_vn": "Các em chính là học sinh của cô ấy phải không?",
    "exList": [
      {
        "zh": "你们就是她的学生吧？",
        "py": "Nǐmen jiù shì tā de xuésheng ba?",
        "vn": "Các em chính là học sinh của cô ấy phải không?"
      },
      {
        "zh": "你们有事就找我。",
        "py": "Nǐmen yǒu shì jiù zhǎo wǒ.",
        "vn": "Các em có việc gì thì cứ tìm chị."
      }
    ],
    "hanzi": [
      {
        "c": "就",
        "p": "jiù",
        "type": "形声字 · Chữ hình thanh",
        "st": 12,
        "ord": "亠 → 口 → 小 → 尤",
        "rad": "尢 (uông)",
        "mean": "liền, ngay, chính là",
        "tip": "Bên trái là 京 (kinh đô) rút gọn, bên phải là 尤 — nhớ \"đến kinh đô là đi ngay\".",
        "cf": "",
        "w": "就是 / 就要 / 有事就找我"
      }
    ],
    "colloFull": [
      {
        "zh": "就来",
        "py": "jiù lái",
        "vn": "đến ngay"
      },
      {
        "zh": "就在这里",
        "py": "jiù zài zhèlǐ",
        "vn": "ngay ở đây"
      },
      {
        "zh": "就是他",
        "py": "jiù shì tā",
        "vn": "chính là anh ấy"
      },
      {
        "zh": "现在就去",
        "py": "xiànzài jiù qù",
        "vn": "bây giờ đi luôn"
      }
    ],
    "patterns": [
      {
        "s": "就 + động từ",
        "m": "Ngay lập tức, không chần chừ: 我就来"
      },
      {
        "s": "就 + 是",
        "m": "Chính là — nhấn mạnh: 他就是我的老师"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn chờ một chút, tôi đến ngay.",
        "answer": "你等一下，我就来。",
        "answerPy": "Nǐ děng yíxià, wǒ jiù lái.",
        "note": "就 nhấn ý ngay lập tức, không chần chừ.",
        "pair": "就 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Anh ấy chính là giáo viên tiếng Trung của tôi.",
        "answer": "他就是我的中文老师。",
        "answerPy": "Tā jiù shì wǒ de Zhōngwén lǎoshī.",
        "note": "就是 dùng để nhấn mạnh.",
        "pair": "就是……"
      }
    ]
  },
  {
    "n": 2,
    "zh": "给",
    "py": "gěi",
    "pos": "Giới từ / Động từ",
    "vn": "cho",
    "hv": "cấp",
    "em": "🎁",
    "img": "/images/hsk2v3-bai-1/gei.jpg",
    "lesson": 1,
    "ex_zh": "一飞给我打电话了。",
    "ex_py": "Yīfēi gěi wǒ dǎ diànhuà le.",
    "ex_vn": "Nhất Phi đã gọi điện thoại cho chị.",
    "exList": [
      {
        "zh": "一飞给我打电话了。",
        "py": "Yīfēi gěi wǒ dǎ diànhuà le.",
        "vn": "Nhất Phi đã gọi điện thoại cho chị."
      },
      {
        "zh": "她还给我们介绍了很多东西。",
        "py": "Tā hái gěi wǒmen jièshàole hěn duō dōngxi.",
        "vn": "Chị ấy còn giới thiệu cho chúng em rất nhiều thứ."
      }
    ],
    "hanzi": [
      {
        "c": "给",
        "p": "gěi",
        "type": "形声字 · Chữ hình thanh",
        "st": 9,
        "ord": "纟 → 人 → 一 → 口",
        "rad": "纟 (mịch – sợi tơ)",
        "mean": "đưa cho, cấp cho",
        "tip": "Bộ 纟 (sợi tơ) + 合 (hợp): ngày xưa vải vóc là thứ đem cho, tặng.",
        "cf": "",
        "w": "给我 / 给你打电话"
      }
    ],
    "colloFull": [
      {
        "zh": "给我打电话",
        "py": "gěi wǒ dǎ diànhuà",
        "vn": "gọi điện cho tôi"
      },
      {
        "zh": "给他介绍",
        "py": "gěi tā jièshào",
        "vn": "giới thiệu cho anh ấy"
      },
      {
        "zh": "给你介绍一下",
        "py": "gěi nǐ jièshào yíxià",
        "vn": "giới thiệu cho bạn một chút"
      },
      {
        "zh": "给我帮忙",
        "py": "gěi wǒ bāngmáng",
        "vn": "giúp đỡ tôi"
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
        "prompt": "Tối nay tôi gọi điện cho bạn.",
        "answer": "今天晚上我给你打电话。",
        "answerPy": "Jīntiān wǎnshang wǒ gěi nǐ dǎ diànhuà.",
        "note": "给 đứng trước động từ, không đứng sau.",
        "pair": "给……打电话"
      },
      {
        "promptLang": "vi",
        "prompt": "Để tôi giới thiệu cho bạn một chút.",
        "answer": "我给你介绍一下。",
        "answerPy": "Wǒ gěi nǐ jièshào yíxià.",
        "note": "động từ + 一下 nghe nhẹ và lịch sự hơn.",
        "pair": "给……介绍"
      }
    ]
  },
  {
    "n": 3,
    "zh": "让",
    "py": "ràng",
    "pos": "Động từ",
    "vn": "bảo, để, cho phép, nhờ",
    "hv": "nhượng",
    "em": "🙏",
    "img": "/images/hsk2v3-bai-1/rang.jpg",
    "lesson": 1,
    "ex_zh": "一飞让我来接你们。",
    "ex_py": "Yīfēi ràng wǒ lái jiē nǐmen.",
    "ex_vn": "Nhất Phi nhờ chị đến đón các em.",
    "exList": [
      {
        "zh": "一飞让我来接你们。",
        "py": "Yīfēi ràng wǒ lái jiē nǐmen.",
        "vn": "Nhất Phi nhờ chị đến đón các em."
      },
      {
        "zh": "王老师让我们说中文。",
        "py": "Wáng lǎoshī ràng wǒmen shuō Zhōngwén.",
        "vn": "Cô Vương bảo chúng tôi nói tiếng Trung."
      }
    ],
    "hanzi": [
      {
        "c": "让",
        "p": "ràng",
        "type": "形声字 · Chữ hình thanh",
        "st": 5,
        "ord": "讠 → 上",
        "rad": "讠 (ngôn – lời nói)",
        "mean": "nhường, để cho, bảo",
        "tip": "Bộ 讠 (lời nói) + 上: dùng lời bảo ai đó làm việc gì.",
        "cf": "",
        "w": "让我来 / 让孩子回家"
      }
    ],
    "colloFull": [
      {
        "zh": "让我来",
        "py": "ràng wǒ lái",
        "vn": "để tôi làm"
      },
      {
        "zh": "让他去",
        "py": "ràng tā qù",
        "vn": "để anh ấy đi"
      },
      {
        "zh": "让我介绍一下",
        "py": "ràng wǒ jièshào yíxià",
        "vn": "để tôi giới thiệu một chút"
      },
      {
        "zh": "不让",
        "py": "bú ràng",
        "vn": "không cho phép"
      }
    ],
    "patterns": [
      {
        "s": "让 + người + động từ",
        "m": "Để, bảo ai làm gì: 让我来"
      },
      {
        "s": "让我来 là câu nói rất lịch sự khi muốn giúp ai đó"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Để tôi làm, bạn nghỉ đi.",
        "answer": "让我来，你休息吧。",
        "answerPy": "Ràng wǒ lái, nǐ xiūxi ba.",
        "note": "让我来 là câu rất lịch sự khi muốn giúp ai.",
        "pair": "让 + người + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Mẹ tôi không cho em trai tôi đi.",
        "answer": "我妈妈不让我弟弟去。",
        "answerPy": "Wǒ māma bú ràng wǒ dìdi qù.",
        "note": "不让 — không cho phép.",
        "pair": "不让 + người + V"
      }
    ]
  },
  {
    "n": 4,
    "zh": "接",
    "py": "jiē",
    "pos": "Động từ",
    "vn": "đón; nhận (điện thoại)",
    "hv": "tiếp",
    "em": "🤝",
    "img": "/images/hsk2v3-bai-1/jie.jpg",
    "lesson": 1,
    "ex_zh": "让我来接你们。",
    "ex_py": "Ràng wǒ lái jiē nǐmen.",
    "ex_vn": "Nhờ chị đến đón các em.",
    "exList": [
      {
        "zh": "让我来接你们。",
        "py": "Ràng wǒ lái jiē nǐmen.",
        "vn": "Nhờ chị đến đón các em."
      },
      {
        "zh": "白家月接了个电话。",
        "py": "Bái Jiāyuè jiēle ge diànhuà.",
        "vn": "Bạch Gia Nguyệt nhận một cuộc điện thoại."
      }
    ],
    "hanzi": [
      {
        "c": "接",
        "p": "jiē",
        "type": "形声字 · Chữ hình thanh",
        "st": 11,
        "ord": "扌 → 立 → 女",
        "rad": "扌 (thủ – tay)",
        "mean": "đón, nối, nhận",
        "tip": "Bộ 扌 (tay) — đón người, nhận đồ đều làm bằng tay.",
        "cf": "",
        "w": "接人 / 接电话 / 接机"
      }
    ],
    "colloFull": [
      {
        "zh": "接你",
        "py": "jiē nǐ",
        "vn": "đón bạn"
      },
      {
        "zh": "去机场接",
        "py": "qù jīchǎng jiē",
        "vn": "ra sân bay đón"
      },
      {
        "zh": "接电话",
        "py": "jiē diànhuà",
        "vn": "nghe điện thoại"
      },
      {
        "zh": "来接我",
        "py": "lái jiē wǒ",
        "vn": "đến đón tôi"
      }
    ],
    "patterns": [
      {
        "s": "接 + người",
        "m": "Đón ai: 去机场接你"
      },
      {
        "s": "接 + 电话",
        "m": "Nghe điện thoại — cũng dùng 接"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sáng mai tôi ra sân bay đón bạn.",
        "answer": "明天早上我去机场接你。",
        "answerPy": "Míngtiān zǎoshang wǒ qù jīchǎng jiē nǐ.",
        "note": "去机场接 — ra sân bay đón.",
        "pair": "接 + người"
      },
      {
        "promptLang": "vi",
        "prompt": "Thầy đang nghe điện thoại, bạn chờ một chút nhé.",
        "answer": "老师正在接电话，你等一下吧。",
        "answerPy": "Lǎoshī zhèngzài jiē diànhuà, nǐ děng yíxià ba.",
        "note": "接电话 — nghe điện thoại, cũng dùng 接.",
        "pair": "正在 + V"
      }
    ]
  },
  {
    "n": 5,
    "zh": "次",
    "py": "cì",
    "pos": "Lượng từ",
    "vn": "lần",
    "hv": "thứ",
    "em": "🔢",
    "lesson": 2,
    "ex_zh": "你们是第一次来北京吗？",
    "ex_py": "Nǐmen shì dì-yī cì lái Běijīng ma?",
    "ex_vn": "Đây là lần đầu các em đến Bắc Kinh phải không?",
    "exList": [
      {
        "zh": "你们是第一次来北京吗？",
        "py": "Nǐmen shì dì-yī cì lái Běijīng ma?",
        "vn": "Đây là lần đầu các em đến Bắc Kinh phải không?"
      },
      {
        "zh": "这已经是我第三次来北京了。",
        "py": "Zhè yǐjīng shì wǒ dì-sān cì lái Běijīng le.",
        "vn": "Đây đã là lần thứ ba tôi đến Bắc Kinh rồi."
      }
    ],
    "hanzi": [
      {
        "c": "次",
        "p": "cì",
        "type": "会意字 · Chữ hội ý",
        "st": 6,
        "ord": "冫 → 欠",
        "rad": "冫 (băng)",
        "mean": "lần, thứ tự",
        "tip": "Đếm số lần: 第一次 (lần đầu), 第二次 (lần hai).",
        "cf": "",
        "w": "第一次 / 一次 / 下次"
      }
    ],
    "colloFull": [
      {
        "zh": "一次",
        "py": "yí cì",
        "vn": "một lần"
      },
      {
        "zh": "第一次",
        "py": "dì yí cì",
        "vn": "lần đầu tiên"
      },
      {
        "zh": "来过一次",
        "py": "lái guo yí cì",
        "vn": "đã đến một lần"
      },
      {
        "zh": "下次",
        "py": "xià cì",
        "vn": "lần sau"
      }
    ],
    "patterns": [
      {
        "s": "số + 次",
        "m": "Bao nhiêu lần: 去过三次"
      },
      {
        "s": "第一次 + động từ",
        "m": "Lần đầu tiên làm gì: 我第一次来北京"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Đây là lần đầu tiên tôi đến Bắc Kinh.",
        "answer": "这是我第一次来北京。",
        "answerPy": "Zhè shì wǒ dì-yī cì lái Běijīng.",
        "note": "第一次 — lần đầu tiên.",
        "pair": "第一次 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Năm ngoái tôi đã đi Tây An ba lần.",
        "answer": "去年我去了三次西安。",
        "answerPy": "Qùnián wǒ qùle sān cì Xī'ān.",
        "note": "三次 — ba lần, đặt sau động từ.",
        "pair": "số + 次"
      }
    ]
  },
  {
    "n": 6,
    "zh": "旅游",
    "py": "lǚyóu",
    "pos": "Động từ",
    "vn": "du lịch",
    "hv": "lữ du",
    "em": "🧳",
    "img": "/images/hsk2v3-bai-1/luyou.jpg",
    "lesson": 2,
    "ex_zh": "我们是来旅游的。",
    "ex_py": "Wǒmen shì lái lǚyóu de.",
    "ex_vn": "Chúng em đến du lịch ạ.",
    "exList": [
      {
        "zh": "我们是来旅游的。",
        "py": "Wǒmen shì lái lǚyóu de.",
        "vn": "Chúng em đến du lịch ạ."
      },
      {
        "zh": "我想去西安旅游。",
        "py": "Wǒ xiǎng qù Xī’ān lǚyóu.",
        "vn": "Tôi muốn đi Tây An du lịch."
      }
    ],
    "hanzi": [
      {
        "c": "旅",
        "p": "lǚ",
        "type": "会意字 · Chữ hội ý",
        "st": 10,
        "ord": "方 → 人 → 衣 phần dưới",
        "rad": "方 (phương)",
        "mean": "đi xa, lữ hành",
        "tip": "Gắn với việc rời nhà đi xa: 旅游 (du lịch), 旅行 (lữ hành).",
        "cf": "",
        "w": "旅游 / 旅行"
      },
      {
        "c": "游",
        "p": "yóu",
        "type": "形声字 · Chữ hình thanh",
        "st": 12,
        "ord": "氵 → 方 → 子",
        "rad": "氵 (thuỷ – nước)",
        "mean": "bơi; đi chơi",
        "tip": "Bộ 氵 cho biết hành động ở dưới nước.",
        "cf": "",
        "w": "旅游 / 游 / 游泳"
      }
    ],
    "colloFull": [
      {
        "zh": "去旅游",
        "py": "qù lǚyóu",
        "vn": "đi du lịch"
      },
      {
        "zh": "来北京旅游",
        "py": "lái Běijīng lǚyóu",
        "vn": "đến Bắc Kinh du lịch"
      },
      {
        "zh": "喜欢旅游",
        "py": "xǐhuan lǚyóu",
        "vn": "thích du lịch"
      },
      {
        "zh": "旅游的时候",
        "py": "lǚyóu de shíhou",
        "vn": "lúc đi du lịch"
      }
    ],
    "patterns": [
      {
        "s": "去 + nơi chốn + 旅游",
        "m": "Đi đâu du lịch: 去西安旅游"
      },
      {
        "s": "旅 + 游",
        "m": "Đi xa (旅) và ngao du (游)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sang năm tôi định đi Trung Quốc du lịch.",
        "answer": "明年我要去中国旅游。",
        "answerPy": "Míngnián wǒ yào qù Zhōngguó lǚyóu.",
        "note": "去 + nơi chốn + 旅游.",
        "pair": "要 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Lúc đi du lịch tôi thích chụp ảnh.",
        "answer": "旅游的时候我喜欢照相。",
        "answerPy": "Lǚyóu de shíhou wǒ xǐhuan zhàoxiàng.",
        "note": "động từ + 的时候 — lúc làm gì.",
        "pair": "……的时候"
      }
    ]
  },
  {
    "n": 7,
    "zh": "帮忙",
    "py": "bāngmáng",
    "pos": "Động từ (ly hợp)",
    "vn": "giúp đỡ",
    "hv": "bang mang",
    "em": "🤲",
    "img": "/images/hsk2v3-bai-1/bangmang.jpg",
    "lesson": 3,
    "ex_zh": "我想请你帮个忙。",
    "ex_py": "Wǒ xiǎng qǐng nǐ bāng ge máng.",
    "ex_vn": "Mình muốn nhờ bạn giúp một việc.",
    "exList": [
      {
        "zh": "我想请你帮个忙。",
        "py": "Wǒ xiǎng qǐng nǐ bāng ge máng.",
        "vn": "Mình muốn nhờ bạn giúp một việc."
      },
      {
        "zh": "你有事可以叫李文帮忙。",
        "py": "Nǐ yǒu shì kěyǐ jiào Lǐ Wén bāngmáng.",
        "vn": "Bạn có việc thì có thể nhờ Lý Văn giúp."
      }
    ],
    "hanzi": [
      {
        "c": "帮",
        "p": "bāng",
        "type": "形声字 · Chữ hình thanh",
        "st": 9,
        "ord": "丰 → 阝 → 巾",
        "rad": "巾 (cân – khăn)",
        "mean": "giúp",
        "tip": "帮忙 là từ ly hợp: nói 帮个忙, không nói 帮忙你.",
        "cf": "",
        "w": "帮忙 / 帮我 / 帮个忙"
      },
      {
        "c": "忙",
        "p": "máng",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "忄(tâm) trái → 亡(vong) phải",
        "rad": "忄 (tâm – trái tim)",
        "mean": "bận rộn",
        "tip": "忄(tâm/lòng dạ) + 亡(mất) → trong lòng cảm thấy như MẤT thời gian vì quá BẬN RỘN.",
        "cf": "忘 (wàng – \"quên\", cũng có 亡\" nhưng ở trên)",
        "w": "帮忙 / 很忙 / 工作忙"
      }
    ],
    "colloFull": [
      {
        "zh": "帮忙",
        "py": "bāngmáng",
        "vn": "giúp đỡ"
      },
      {
        "zh": "给我帮忙",
        "py": "gěi wǒ bāngmáng",
        "vn": "giúp tôi"
      },
      {
        "zh": "请你帮忙",
        "py": "qǐng nǐ bāngmáng",
        "vn": "nhờ bạn giúp"
      },
      {
        "zh": "帮了一个忙",
        "py": "bāng le yí gè máng",
        "vn": "đã giúp một việc"
      }
    ],
    "patterns": [
      {
        "s": "给 + người + 帮忙",
        "m": "Giúp ai — 帮忙 là từ ly hợp"
      },
      {
        "s": "帮忙 tách ra được: 帮了一个忙 ✓ / 帮忙了一个 ✗"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn giúp tôi một chút được không?",
        "answer": "你可以给我帮忙吗？",
        "answerPy": "Nǐ kěyǐ gěi wǒ bāngmáng ma?",
        "note": "帮忙 là từ ly hợp, dùng 给 để nêu người được giúp.",
        "pair": "可以……吗？"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm qua anh ấy đã giúp tôi một việc.",
        "answer": "昨天他帮了我一个忙。",
        "answerPy": "Zuótiān tā bāngle wǒ yí ge máng.",
        "note": "帮了一个忙 ✓ / 帮忙了一个 ✗.",
        "pair": "帮 + người + 一个忙"
      }
    ]
  },
  {
    "n": 8,
    "zh": "不好意思",
    "py": "bù hǎoyìsi",
    "pos": "Cụm từ",
    "vn": "xin lỗi, ngại, áy náy",
    "hv": "bất hảo ý tư",
    "em": "😅",
    "img": "/images/hsk2v3-bai-1/buhaoyisi.jpg",
    "lesson": 3,
    "ex_zh": "不好意思，我已经到北京了。",
    "ex_py": "Bù hǎoyìsi, wǒ yǐjīng dào Běijīng le.",
    "ex_vn": "Xin lỗi nhé, mình đã đến Bắc Kinh rồi.",
    "exList": [
      {
        "zh": "不好意思，我已经到北京了。",
        "py": "Bù hǎoyìsi, wǒ yǐjīng dào Běijīng le.",
        "vn": "Xin lỗi nhé, mình đã đến Bắc Kinh rồi."
      },
      {
        "zh": "不好意思，让你久等了。",
        "py": "Bù hǎoyìsi, ràng nǐ jiǔ děng le.",
        "vn": "Ngại quá, để bạn đợi lâu rồi."
      }
    ],
    "hanzi": [
      {
        "c": "不",
        "p": "bù",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "一(ngang) → 丨→ ㇒ → 丶",
        "rad": "一 (nhất)",
        "mean": "không, chẳng, đừng",
        "tip": "Nét ngang trên cùng như một bức tường CHẶN LẠI → mang nghĩa PHỦ ĐỊNH điều phía sau.",
        "cf": "布 (bù – \"vải\")",
        "w": "不好意思 / 对不起"
      },
      {
        "c": "好",
        "p": "hǎo",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "女(nữ) trái → 子(tử) phải",
        "rad": "女 (nữ – con gái)",
        "mean": "tốt, khoẻ",
        "tip": "女(mẹ) + 子(con) → mẹ bồng con là hình ảnh TỐT ĐẸP nhất → nghĩa TỐT.",
        "cf": "她 (tā – \"cô ấy\", cũng bộ 女\")",
        "w": "不好意思 / 你好 / 好吗"
      },
      {
        "c": "意",
        "p": "yì",
        "type": "会意字 · Chữ hội ý",
        "st": 13,
        "ord": "立 → 曰 → 心",
        "rad": "心 (tâm – trái tim)",
        "mean": "ý, ý nghĩ",
        "tip": "音 (âm thanh) + 心 (tim): tiếng lòng — chính là \"ý\".",
        "cf": "",
        "w": "不好意思 / 意思"
      },
      {
        "c": "思",
        "p": "sī",
        "type": "会意字 · Chữ hội ý",
        "st": 9,
        "ord": "田 → 心",
        "rad": "心 (tâm – trái tim)",
        "mean": "nghĩ, suy nghĩ",
        "tip": "田 (ruộng, tượng trưng cho đầu óc) + 心 (tim) = suy nghĩ.",
        "cf": "",
        "w": "不好意思 / 意思 / 思想"
      }
    ],
    "colloFull": [
      {
        "zh": "不好意思",
        "py": "bù hǎoyìsi",
        "vn": "ngại quá"
      },
      {
        "zh": "真不好意思",
        "py": "zhēn bù hǎoyìsi",
        "vn": "thật ngại quá"
      },
      {
        "zh": "不好意思问",
        "py": "bù hǎoyìsi wèn",
        "vn": "ngại không dám hỏi"
      },
      {
        "zh": "有点儿不好意思",
        "py": "yǒudiǎnr bù hǎoyìsi",
        "vn": "hơi ngại"
      }
    ],
    "patterns": [
      {
        "s": "不好意思 + câu",
        "m": "Mở đầu khi làm phiền ai: 不好意思，请问……"
      },
      {
        "s": "不好意思 nhẹ hơn 对不起 — dùng khi ngại, làm phiền nhẹ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Ngại quá, xin hỏi sân bay ở đâu ạ?",
        "answer": "不好意思，请问机场在哪里？",
        "answerPy": "Bù hǎoyìsi, qǐngwèn jīchǎng zài nǎli?",
        "note": "不好意思 nhẹ hơn 对不起.",
        "pair": "不好意思，……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi hơi ngại không dám hỏi thầy.",
        "answer": "我有点儿不好意思问老师。",
        "answerPy": "Wǒ yǒudiǎnr bù hǎoyìsi wèn lǎoshī.",
        "note": "有点儿 mang ý không thoải mái.",
        "pair": "有点儿 + Adj"
      }
    ]
  },
  {
    "n": 9,
    "zh": "已经",
    "py": "yǐjīng",
    "pos": "Phó từ",
    "vn": "đã",
    "hv": "dĩ kinh",
    "em": "✅",
    "lesson": 3,
    "ex_zh": "我已经到北京了。",
    "ex_py": "Wǒ yǐjīng dào Běijīng le.",
    "ex_vn": "Mình đã đến Bắc Kinh rồi.",
    "exList": [
      {
        "zh": "我已经到北京了。",
        "py": "Wǒ yǐjīng dào Běijīng le.",
        "vn": "Mình đã đến Bắc Kinh rồi."
      },
      {
        "zh": "我们已经到北京了。",
        "py": "Wǒmen yǐjīng dào Běijīng le.",
        "vn": "Chúng em đã tới Bắc Kinh rồi."
      }
    ],
    "hanzi": [
      {
        "c": "已",
        "p": "yǐ",
        "type": "象形字 · Chữ tượng hình",
        "st": 3,
        "ord": "𠃌 → 乚",
        "mean": "đã, xong",
        "rad": "己 (kỷ)",
        "tip": "Rất giống 己 (bản thân) và 巳: 已 hở nửa nét trên.",
        "cf": "己 (jǐ – bản thân), 巳 (sì)",
        "w": "已经 / 已"
      },
      {
        "c": "经",
        "p": "jīng",
        "type": "左右结构 · Trái-phải",
        "st": 8,
        "ord": "纟(mịch) trái → 巛+ 工 phải",
        "rad": "纟(mịch – tơ, sợi)",
        "mean": "trải qua, kinh",
        "tip": "纟(sợi tơ) + phần chỉ âm — vốn là sợi dọc trên khung cửi, chạy suốt từ đầu đến cuối → TRẢI QUA (已经 = đã), THƯỜNG XUYÊN (经常).",
        "cf": "径 (jìng – \"con đường\", bộ 彳)",
        "w": "已经 / 经常 / 经理"
      }
    ],
    "colloFull": [
      {
        "zh": "已经来了",
        "py": "yǐjīng lái le",
        "vn": "đã đến rồi"
      },
      {
        "zh": "已经知道",
        "py": "yǐjīng zhīdào",
        "vn": "đã biết rồi"
      },
      {
        "zh": "已经三次了",
        "py": "yǐjīng sān cì le",
        "vn": "đã ba lần rồi"
      },
      {
        "zh": "已经很晚了",
        "py": "yǐjīng hěn wǎn le",
        "vn": "đã muộn lắm rồi"
      }
    ],
    "patterns": [
      {
        "s": "已经 + động từ + 了",
        "m": "Đã … rồi — hai vế thường đi cùng nhau"
      },
      {
        "s": "已经 đứng TRƯỚC động từ, 了 đứng cuối câu"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Thầy đã đến rồi.",
        "answer": "老师已经来了。",
        "answerPy": "Lǎoshī yǐjīng lái le.",
        "note": "已经 đứng trước động từ, 了 đứng cuối câu.",
        "pair": "已经……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Muộn lắm rồi, chúng ta về nhà thôi.",
        "answer": "已经很晚了，我们回家吧。",
        "answerPy": "Yǐjīng hěn wǎn le, wǒmen huí jiā ba.",
        "note": "已经很晚了 — đã muộn lắm rồi.",
        "pair": "已经……了"
      }
    ]
  },
  {
    "n": 10,
    "zh": "那",
    "py": "nà",
    "pos": "Liên từ",
    "vn": "vậy, vậy thì, thế thì",
    "hv": "na",
    "em": "➡️",
    "lesson": 3,
    "ex_zh": "那我给他打个电话。",
    "ex_py": "Nà wǒ gěi tā dǎ ge diànhuà.",
    "ex_vn": "Vậy mình sẽ gọi điện cho bạn ấy.",
    "exList": [
      {
        "zh": "那我给他打个电话。",
        "py": "Nà wǒ gěi tā dǎ ge diànhuà.",
        "vn": "Vậy mình sẽ gọi điện cho bạn ấy."
      },
      {
        "zh": "那我们明天再去学校找她。",
        "py": "Nà wǒmen míngtiān zài qù xuéxiào zhǎo tā.",
        "vn": "Vậy mai chúng ta lại đến trường tìm cô ấy."
      }
    ],
    "hanzi": [
      {
        "c": "那",
        "p": "nà",
        "type": "形声字 · Chữ hình thanh",
        "st": 6,
        "ord": "刀 phần trái → 阝",
        "rad": "阝 (ấp)",
        "mean": "kia, đó; vậy thì",
        "tip": "Ở đầu câu 那 là liên từ \"vậy thì\", khác với 那 chỉ định \"cái kia\".",
        "cf": "哪 (nǎ – nào)",
        "w": "那我们走吧 / 那个"
      }
    ],
    "colloFull": [
      {
        "zh": "那我们去吧",
        "py": "nà wǒmen qù ba",
        "vn": "vậy thì chúng ta đi"
      },
      {
        "zh": "那好吧",
        "py": "nà hǎo ba",
        "vn": "vậy được thôi"
      },
      {
        "zh": "那你呢",
        "py": "nà nǐ ne",
        "vn": "vậy còn bạn"
      },
      {
        "zh": "那个人",
        "py": "nàge rén",
        "vn": "người kia"
      }
    ],
    "patterns": [
      {
        "s": "那 + câu",
        "m": "Nối câu, nghĩa là \"vậy thì\": 那我们走吧"
      },
      {
        "s": "那 (vậy thì, nối câu) và 那 (kia, chỉ định) — cùng chữ, hai cách dùng"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vậy thì chúng ta đi ăn vịt quay Bắc Kinh nhé.",
        "answer": "那我们去吃北京烤鸭吧。",
        "answerPy": "Nà wǒmen qù chī Běijīng kǎoyā ba.",
        "note": "那 ở đây nghĩa là vậy thì, dùng để nối câu.",
        "pair": "那……吧"
      },
      {
        "promptLang": "vi",
        "prompt": "Chiều nay tôi bận, vậy còn bạn?",
        "answer": "今天下午我很忙，那你呢？",
        "answerPy": "Jīntiān xiàwǔ wǒ hěn máng, nà nǐ ne?",
        "note": "那你呢 — vậy còn bạn thì sao.",
        "pair": "……，……呢？"
      }
    ]
  },
  {
    "n": 11,
    "zh": "介绍",
    "py": "jièshào",
    "pos": "Động từ",
    "vn": "giới thiệu",
    "hv": "giới thiệu",
    "em": "🗣️",
    "img": "/images/hsk2v3-bai-1/jieshao.jpg",
    "lesson": 4,
    "ex_zh": "她还给我们介绍了很多东西。",
    "ex_py": "Tā hái gěi wǒmen jièshàole hěn duō dōngxi.",
    "ex_vn": "Chị ấy còn giới thiệu cho chúng em rất nhiều thứ.",
    "exList": [
      {
        "zh": "她还给我们介绍了很多东西。",
        "py": "Tā hái gěi wǒmen jièshàole hěn duō dōngxi.",
        "vn": "Chị ấy còn giới thiệu cho chúng em rất nhiều thứ."
      },
      {
        "zh": "安妮，我给你介绍一下，这是我的中国朋友李文。",
        "py": "Ānnī, wǒ gěi nǐ jièshào yíxià, zhè shì wǒ de Zhōngguó péngyou Lǐ Wén.",
        "vn": "Annie, mình giới thiệu một chút, đây là bạn Trung Quốc của mình — Lý Văn."
      }
    ],
    "hanzi": [
      {
        "c": "介",
        "p": "jiè",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "人 (biến thể) → 丨 → 丨",
        "rad": "人 (nhân)",
        "mean": "ở giữa, trung gian",
        "tip": "Hình người đứng giữa hai ranh giới → vai trò TRUNG GIAN, kết nối hai bên.",
        "cf": "个 (gè)",
        "w": "介绍 / 中介"
      },
      {
        "c": "绍",
        "p": "shào",
        "type": "形声字 · Chữ hình thanh",
        "st": 8,
        "ord": "纟 → 刀 → 口",
        "rad": "纟 (mịch – sợi tơ)",
        "mean": "nối, tiếp nối",
        "tip": "介绍 = \"đứng giữa nối hai bên lại\", tức giới thiệu người này với người kia.",
        "cf": "",
        "w": "介绍 / 自我介绍"
      }
    ],
    "colloFull": [
      {
        "zh": "介绍一下",
        "py": "jièshào yíxià",
        "vn": "giới thiệu một chút"
      },
      {
        "zh": "给你介绍",
        "py": "gěi nǐ jièshào",
        "vn": "giới thiệu cho bạn"
      },
      {
        "zh": "自我介绍",
        "py": "zì wǒ jièshào",
        "vn": "tự giới thiệu"
      },
      {
        "zh": "介绍北京",
        "py": "jièshào Běijīng",
        "vn": "giới thiệu Bắc Kinh"
      }
    ],
    "patterns": [
      {
        "s": "给 + người + 介绍 + 一下",
        "m": "Giới thiệu cho ai một chút"
      },
      {
        "s": "介 + 绍",
        "m": "Bắc cầu (介) nối (绍) hai bên lại với nhau"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Để tôi tự giới thiệu một chút.",
        "answer": "让我自我介绍一下。",
        "answerPy": "Ràng wǒ zìwǒ jièshào yíxià.",
        "note": "自我介绍 — tự giới thiệu.",
        "pair": "让 + người + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn giới thiệu Bắc Kinh cho chúng tôi một chút đi.",
        "answer": "你给我们介绍一下北京吧。",
        "answerPy": "Nǐ gěi wǒmen jièshào yíxià Běijīng ba.",
        "note": "给 + người + 介绍 + 一下.",
        "pair": "给……介绍"
      }
    ]
  },
  {
    "n": 12,
    "zh": "有时",
    "py": "yǒushí",
    "pos": "Phó từ",
    "vn": "có lúc, có khi",
    "hv": "hữu thời",
    "em": "⏰",
    "lesson": 4,
    "ex_zh": "有时不太懂她的意思。",
    "ex_py": "Yǒushí bú tài dǒng tā de yìsi.",
    "ex_vn": "Đôi khi chưa hiểu hết ý của chị ấy.",
    "exList": [
      {
        "zh": "有时不太懂她的意思。",
        "py": "Yǒushí bú tài dǒng tā de yìsi.",
        "vn": "Đôi khi chưa hiểu hết ý của chị ấy."
      },
      {
        "zh": "我有时去电影院看个电影。",
        "py": "Wǒ yǒushí qù diànyǐngyuàn kàn ge diànyǐng.",
        "vn": "Có khi tôi đi rạp xem một bộ phim."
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
        "w": "有时 / 有点儿 / 没有"
      },
      {
        "c": "时",
        "p": "shí",
        "type": "形声字 · Chữ hình thanh",
        "st": 7,
        "ord": "日 → 寸",
        "rad": "日 (nhật – mặt trời)",
        "mean": "thời gian, lúc",
        "tip": "Bộ 日 (mặt trời) cho biết chữ liên quan đến thời gian.",
        "cf": "",
        "w": "有时 / 时候 / 小时"
      }
    ],
    "colloFull": [
      {
        "zh": "有时去",
        "py": "yǒushí qù",
        "vn": "có lúc đi"
      },
      {
        "zh": "有时在家",
        "py": "yǒushí zài jiā",
        "vn": "có lúc ở nhà"
      },
      {
        "zh": "有时……有时……",
        "py": "yǒushí yǒushí",
        "vn": "lúc thì… lúc thì…"
      },
      {
        "zh": "有时很忙",
        "py": "yǒushí hěn máng",
        "vn": "có lúc rất bận"
      }
    ],
    "patterns": [
      {
        "s": "有时 + V1，有时 + V2",
        "m": "Lúc thì …, lúc thì … — hai vế đối nhau"
      },
      {
        "s": "有时 = 有时候 — cách nói ngắn hơn"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Có lúc tôi ở nhà, có lúc tôi đi thư viện.",
        "answer": "有时我在家，有时我去书店。",
        "answerPy": "Yǒushí wǒ zài jiā, yǒushí wǒ qù shūdiàn.",
        "note": "Hai vế đối nhau, cấu trúc giống nhau.",
        "pair": "有时……有时……"
      },
      {
        "promptLang": "vi",
        "prompt": "Có lúc chị tôi rất bận, không về nhà được.",
        "answer": "有时我姐姐很忙，不能回家。",
        "answerPy": "Yǒushí wǒ jiějie hěn máng, bù néng huí jiā.",
        "note": "有时 = 有时候 — cách nói ngắn hơn.",
        "pair": "有时……"
      }
    ]
  },
  {
    "n": 13,
    "zh": "懂",
    "py": "dǒng",
    "pos": "Động từ",
    "vn": "hiểu",
    "hv": "đổng",
    "em": "💡",
    "img": "/images/hsk2v3-bai-1/dong.jpg",
    "lesson": 4,
    "ex_zh": "有时不太懂她的意思。",
    "ex_py": "Yǒushí bú tài dǒng tā de yìsi.",
    "ex_vn": "Có khi chưa hiểu lắm ý của chị ấy.",
    "exList": [
      {
        "zh": "有时不太懂她的意思。",
        "py": "Yǒushí bú tài dǒng tā de yìsi.",
        "vn": "Có khi chưa hiểu lắm ý của chị ấy."
      },
      {
        "zh": "你懂我的意思吗？",
        "py": "Nǐ dǒng wǒ de yìsi ma?",
        "vn": "Bạn hiểu ý tôi không?"
      }
    ],
    "hanzi": [
      {
        "c": "懂",
        "p": "dǒng",
        "type": "形声字 · Chữ hình thanh",
        "st": 15,
        "ord": "忄 → 艹 → 重",
        "rad": "忄 (tâm đứng – trái tim)",
        "mean": "hiểu, thông tỏ",
        "tip": "Bộ 忄 (tim) + 董: hiểu là việc của trái tim và trí óc.",
        "cf": "",
        "w": "懂 / 听懂 / 看懂"
      }
    ],
    "colloFull": [
      {
        "zh": "听懂",
        "py": "tīng dǒng",
        "vn": "nghe hiểu"
      },
      {
        "zh": "看懂",
        "py": "kàn dǒng",
        "vn": "đọc hiểu"
      },
      {
        "zh": "不懂",
        "py": "bù dǒng",
        "vn": "không hiểu"
      },
      {
        "zh": "懂中文",
        "py": "dǒng Zhōngwén",
        "vn": "hiểu tiếng Trung"
      }
    ],
    "patterns": [
      {
        "s": "听 / 看 + 懂",
        "m": "Nghe hiểu, đọc hiểu — 懂 là kết quả"
      },
      {
        "s": "懂 (hiểu ra) khác 知道 (biết một chuyện)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Thầy nói gì tôi đều nghe hiểu.",
        "answer": "老师说什么我都听懂了。",
        "answerPy": "Lǎoshī shuō shénme wǒ dōu tīngdǒng le.",
        "note": "听懂 — nghe và hiểu được.",
        "pair": "都 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Quyển sách này tôi đọc không hiểu.",
        "answer": "这本书我看不懂。",
        "answerPy": "Zhè běn shū wǒ kàn bu dǒng.",
        "note": "看不懂 — đọc mà không hiểu nổi.",
        "pair": "V 不 + kết quả"
      }
    ]
  },
  {
    "n": 14,
    "zh": "意思",
    "py": "yìsi",
    "pos": "Danh từ",
    "vn": "ý, ý nghĩa",
    "hv": "ý tư",
    "em": "💭",
    "img": "/images/hsk2v3-bai-1/yisi.jpg",
    "lesson": 4,
    "ex_zh": "你懂我的意思吗？",
    "ex_py": "Nǐ dǒng wǒ de yìsi ma?",
    "ex_vn": "Bạn hiểu ý tôi không?",
    "exList": [
      {
        "zh": "你懂我的意思吗？",
        "py": "Nǐ dǒng wǒ de yìsi ma?",
        "vn": "Bạn hiểu ý tôi không?"
      },
      {
        "zh": "有时不太懂她的意思。",
        "py": "Yǒushí bú tài dǒng tā de yìsi.",
        "vn": "Có khi chưa hiểu lắm ý của chị ấy."
      }
    ],
    "hanzi": [
      {
        "c": "意",
        "p": "yì",
        "type": "会意字 · Chữ hội ý",
        "st": 13,
        "ord": "立 → 曰 → 心",
        "rad": "心 (tâm – trái tim)",
        "mean": "ý, ý nghĩ",
        "tip": "音 (âm thanh) + 心 (tim): tiếng lòng — chính là \"ý\".",
        "cf": "",
        "w": "意思 / 不好意思"
      },
      {
        "c": "思",
        "p": "sī",
        "type": "会意字 · Chữ hội ý",
        "st": 9,
        "ord": "田 → 心",
        "rad": "心 (tâm – trái tim)",
        "mean": "nghĩ, suy nghĩ",
        "tip": "田 (ruộng, tượng trưng cho đầu óc) + 心 (tim) = suy nghĩ.",
        "cf": "",
        "w": "意思 / 思想"
      }
    ],
    "colloFull": [
      {
        "zh": "什么意思",
        "py": "shénme yìsi",
        "vn": "nghĩa là gì"
      },
      {
        "zh": "有意思",
        "py": "yǒuyìsi",
        "vn": "thú vị"
      },
      {
        "zh": "这个字的意思",
        "py": "zhège zì de yìsi",
        "vn": "nghĩa của chữ này"
      },
      {
        "zh": "不好意思",
        "py": "bù hǎoyìsi",
        "vn": "ngại quá"
      }
    ],
    "patterns": [
      {
        "s": "……的意思 + 是……",
        "m": "Nghĩa của … là …"
      },
      {
        "s": "有意思 (thú vị) và 不好意思 (ngại) — hai cụm quen thuộc với 意思"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chữ này nghĩa là gì?",
        "answer": "这个字是什么意思？",
        "answerPy": "Zhège zì shì shénme yìsi?",
        "note": "Câu hỏi rất hay dùng trên lớp.",
        "pair": "……什么意思？"
      },
      {
        "promptLang": "vi",
        "prompt": "Bộ phim này rất thú vị.",
        "answer": "这个电影很有意思。",
        "answerPy": "Zhège diànyǐng hěn yǒuyìsi.",
        "note": "有意思 — thú vị.",
        "pair": "很 + Adj"
      }
    ]
  },
  {
    "n": 15,
    "zh": "北京烤鸭",
    "py": "Běijīng Kǎoyā",
    "pos": "Danh từ riêng",
    "vn": "vịt quay Bắc Kinh",
    "hv": "Bắc Kinh khảo áp",
    "em": "🦆",
    "img": "/images/hsk2v3-bai-1/beijingkaoya.jpg",
    "lesson": 4,
    "ex_zh": "她请我们吃了北京烤鸭。",
    "ex_py": "Tā qǐng wǒmen chīle Běijīng Kǎoyā.",
    "ex_vn": "Chị ấy đã mời chúng em ăn vịt quay Bắc Kinh.",
    "exList": [
      {
        "zh": "她请我们吃了北京烤鸭。",
        "py": "Tā qǐng wǒmen chīle Běijīng Kǎoyā.",
        "vn": "Chị ấy đã mời chúng em ăn vịt quay Bắc Kinh."
      },
      {
        "zh": "北京烤鸭是北京的名菜。",
        "py": "Běijīng Kǎoyā shì Běijīng de míngcài.",
        "vn": "Vịt quay Bắc Kinh là món nổi tiếng của Bắc Kinh."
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
        "w": "北京烤鸭 / 北京 / 北方"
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
        "w": "北京烤鸭 / 北京 / 京剧"
      },
      {
        "c": "烤",
        "p": "kǎo",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "火 trái → 考 phải",
        "rad": "火 (hỏa)",
        "mean": "nướng",
        "tip": "Lửa 火 + 考 → NƯỚNG, QUAY. 烤鸭 = vịt quay; 烤肉 = thịt nướng; 考 (thi) không có 火.",
        "cf": "考 (kǎo – thi)",
        "w": "北京烤鸭 / 烤鸭 / 烤肉"
      },
      {
        "c": "鸭",
        "p": "yā",
        "type": "形声字 · Chữ hình thanh",
        "st": 10,
        "ord": "甲 → 鸟",
        "rad": "鸟 (điểu – chim)",
        "mean": "con vịt",
        "tip": "甲 (giáp) chỉ âm + 鸟 (chim) chỉ nghĩa: vịt là một loài chim.",
        "cf": "",
        "w": "烤鸭 / 北京烤鸭"
      }
    ],
    "colloFull": [
      {
        "zh": "吃北京烤鸭",
        "py": "chī Běijīng Kǎoyā",
        "vn": "ăn vịt quay Bắc Kinh"
      },
      {
        "zh": "一只北京烤鸭",
        "py": "yì zhī Běijīng Kǎoyā",
        "vn": "một con vịt quay Bắc Kinh"
      },
      {
        "zh": "好吃的北京烤鸭",
        "py": "hǎochī de Běijīng Kǎoyā",
        "vn": "vịt quay Bắc Kinh ngon"
      },
      {
        "zh": "请你吃北京烤鸭",
        "py": "qǐng nǐ chī Běijīng Kǎoyā",
        "vn": "mời bạn ăn vịt quay Bắc Kinh"
      }
    ],
    "patterns": [
      {
        "s": "吃 + 北京烤鸭",
        "m": "Ăn vịt quay Bắc Kinh — món nổi tiếng nhất của Bắc Kinh"
      },
      {
        "s": "北京 + 烤鸭",
        "m": "Vịt quay (烤鸭) kiểu Bắc Kinh (北京)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi mời bạn ăn vịt quay Bắc Kinh nhé.",
        "answer": "我请你吃北京烤鸭吧。",
        "answerPy": "Wǒ qǐng nǐ chī Běijīng kǎoyā ba.",
        "note": "请 + người + động từ — mời ai làm gì.",
        "pair": "请 + người + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Đây là lần đầu tiên tôi ăn vịt quay Bắc Kinh, ngon cực kỳ.",
        "answer": "这是我第一次吃北京烤鸭，非常好吃。",
        "answerPy": "Zhè shì wǒ dì-yī cì chī Běijīng kǎoyā, fēicháng hǎochī.",
        "note": "北京烤鸭 là món nổi tiếng nhất của Bắc Kinh.",
        "pair": "第一次 + V"
      }
    ]
  }
];

var wuData = [
  { img: '😅', label: '不好意思', py: 'bù hǎoyìsi', letter: 'A' },
  { img: '🧳', label: '旅游', py: 'lǚyóu', letter: 'B' },
  { img: '🗣️', label: '介绍', py: 'jièshào', letter: 'C' },
  { img: '🤲', label: '帮忙', py: 'bāngmáng', letter: 'D' },
  { img: '🤝', label: '接', py: 'jiē', letter: 'E' },
  { img: '🦆', label: '北京烤鸭', py: 'Běijīng Kǎoyā', letter: 'F' }
];

var dialogData = [
  {
    scene: '在机场 · Ở sân bay (Vương Nhất Tuyết đón Bạch Gia Nguyệt và Annie)',
    preQuiz: [
      { q: '谁来接白家月了？', opts: ['王一飞', '王一雪', '她的姐姐'], ans: 1, py: 'Shéi lái jiē Bái Jiāyuè le?', vn: 'Ai đến đón Bạch Gia Nguyệt?', optsPy: ['Wáng Yīfēi', 'Wáng Yīxuě', 'Tā de jiějie'], optsVn: ['Vương Nhất Phi', 'Vương Nhất Tuyết', 'chị gái cô ấy'] },
      { q: '王一飞给谁打电话了？', opts: ['安妮', '白家月', '王一雪'], ans: 2, py: 'Wáng Yīfēi gěi shéi dǎ diànhuà le?', vn: 'Vương Nhất Phi đã gọi điện cho ai?', optsPy: ['Ānní', 'Bái Jiāyuè', 'Wáng Yīxuě'], optsVn: ['Annie', 'Bạch Gia Nguyệt', 'Vương Nhất Tuyết'] }
    ],
    lines: [
      { sp: 0, zh: '请问，您是王一飞老师的姐姐吗？', py: 'Qǐngwèn, nín shì Wáng Yīfēi lǎoshī de jiějie ma?', vn: 'Xin hỏi, chị là chị gái của cô Vương Nhất Phi phải không ạ?' },
      { sp: 1, zh: '是的，你们就是她的学生吧？', py: 'Shì de, nǐmen jiù shì tā de xuésheng ba?', vn: 'Đúng rồi, các em là học sinh của cô ấy phải không?' },
      { sp: 0, zh: '对。我是白家月，她是安妮。', py: 'Duì. Wǒ shì Bái Jiāyuè, tā shì Ānnī.', vn: 'Vâng ạ, em là Bạch Gia Nguyệt, bạn ấy là Annie.' },
      { sp: 1, zh: '你们好，我叫王一雪。一飞给我打电话了，让我来接你们。', py: 'Nǐmen hǎo, wǒ jiào Wáng Yīxuě. Yīfēi gěi wǒ dǎ diànhuà le, ràng wǒ lái jiē nǐmen.', vn: 'Chào các em. Chị tên là Vương Nhất Tuyết. Nhất Phi đã gọi điện thoại cho chị, nhờ chị đến đón các em.' },
      { sp: 0, zh: '谢谢您。', py: 'Xièxie nín.', vn: 'Chúng em cảm ơn chị ạ.' },
      { sp: 1, zh: '不客气。', py: 'Bú kèqi.', vn: 'Đừng khách sáo vậy.' }
    ]
  },
  {
    scene: '在车里 · Trong xe (nói chuyện trên đường về)',
    preQuiz: [
      { q: '白家月是第几次来北京？', opts: ['第一次', '第四次', '第七次'], ans: 0, py: 'Bái Jiāyuè shì dì jǐ cì lái Běijīng?', vn: 'Đây là lần thứ mấy Bạch Gia Nguyệt đến Bắc Kinh?', optsPy: ['Dì-yī cì', 'Dì-sì cì', 'Dì-qī cì'], optsVn: ['lần thứ nhất', 'lần thứ tư', 'lần thứ bảy'] },
      { q: '白家月和安妮是来北京做什么的？', opts: ['旅游', '学中文', '找王一雪'], ans: 0, py: 'Bái Jiāyuè hé Ānní shì lái Běijīng zuò shénme de?', vn: 'Bạch Gia Nguyệt và Annie đến Bắc Kinh để làm gì?', optsPy: ['Lǚyóu', 'Xué Zhōngwén', 'Zhǎo Wáng Yīxuě'], optsVn: ['du lịch', 'học tiếng Trung', 'tìm Vương Nhất Tuyết'] }
    ],
    lines: [
      { sp: 1, zh: '你们是第一次来北京吗？', py: 'Nǐmen shì dì-yī cì lái Běijīng ma?', vn: 'Đây là lần đầu các em đến Bắc Kinh phải không?' },
      { sp: 0, zh: '是的，我们都是第一次来。', py: 'Shì de, wǒmen dōu shì dì-yī cì lái.', vn: 'Vâng ạ, chúng em đều là lần đầu tiên đến đây ạ.' },
      { sp: 1, zh: '你们是来学中文的吗？', py: 'Nǐmen shì lái xué Zhōngwén de ma?', vn: 'Các em đến học tiếng Trung Quốc à?' },
      { sp: 0, zh: '不是，我们是来旅游的。', py: 'Bú shì, wǒmen shì lái lǚyóu de.', vn: 'Không phải, chúng em đến du lịch ạ.' },
      { sp: 1, zh: '我这几天都不忙，你们有事就找我。', py: 'Wǒ zhè jǐ tiān dōu bù máng, nǐmen yǒu shì jiù zhǎo wǒ.', vn: 'Mấy hôm nay chị đều không bận, các em có việc gì thì cứ tìm chị nhé.' },
      { sp: 0, zh: '好的，谢谢您。', py: 'Hǎo de, xièxie nín.', vn: 'Vâng ạ, cảm ơn chị.' }
    ]
  },
  {
    scene: '接电话 · Nghe điện thoại (Trần Thiên Trung gọi cho Bạch Gia Nguyệt)',
    preQuiz: [
      { q: '陈天中为什么给白家月打电话？', opts: ['找她帮忙', '请她吃饭', '让她接个朋友'], ans: 0, py: 'Chén Tiānzhōng wèi shénme gěi Bái Jiāyuè dǎ diànhuà?', vn: 'Vì sao Trần Thiên Trung gọi điện cho Bạch Gia Nguyệt?', optsPy: ['Zhǎo tā bāngmáng', 'Qǐng tā chīfàn', 'Ràng tā jiē gè péngyou'], optsVn: ['nhờ cô ấy giúp', 'mời cô ấy ăn cơm', 'nhờ cô ấy đón một người bạn'] },
      { q: '白家月是什么时候到北京的？', opts: ['昨天中午', '昨天晚上', '今天早上'], ans: 2, py: 'Bái Jiāyuè shì shénme shíhou dào Běijīng de?', vn: 'Bạch Gia Nguyệt đến Bắc Kinh lúc nào?', optsPy: ['Zuótiān zhōngwǔ', 'Zuótiān wǎnshang', 'Jīntiān zǎoshang'], optsVn: ['trưa hôm qua', 'tối hôm qua', 'sáng nay'] }
    ],
    lines: [
      { sp: 1, zh: '喂，家月，你明天有时间吗？我想请你帮个忙。', py: 'Wèi, Jiāyuè, nǐ míngtiān yǒu shíjiān ma? Wǒ xiǎng qǐng nǐ bāng ge máng.', vn: 'A lô, Gia Nguyệt à, mai bạn có thời gian không? Mình muốn nhờ bạn giúp một việc.' },
      { sp: 0, zh: '不好意思，天中，我已经到北京了。', py: 'Bù hǎoyìsi, Tiānzhōng, wǒ yǐjīng dào Běijīng le.', vn: 'Xin lỗi Thiên Trung nhé, mình đã đến Bắc Kinh rồi.' },
      { sp: 1, zh: '你是什么时候到的？', py: 'Nǐ shì shénme shíhou dào de?', vn: 'Bạn đến khi nào vậy?' },
      { sp: 0, zh: '我是今天早上到的。你有事可以叫李文帮忙，他还在学校呢。', py: 'Wǒ shì jīntiān zǎoshang dào de. Nǐ yǒu shì kěyǐ jiào Lǐ Wén bāngmáng, tā hái zài xuéxiào ne.', vn: 'Sáng hôm nay mình đến. Nếu bạn cần giúp việc gì thì có thể nhờ Lý Văn nhé, bạn ấy vẫn đang ở trường.' },
      { sp: 1, zh: '好的，那我给他打个电话。', py: 'Hǎo de, nà wǒ gěi tā dǎ ge diànhuà.', vn: 'Được rồi, vậy mình sẽ gọi điện thoại cho bạn ấy.' },
      { sp: 0, zh: '好，再见！', py: 'Hǎo, zàijiàn!', vn: 'Ừ, tạm biệt nhé.' }
    ]
  },
  {
    scene: '在酒店 · Ở khách sạn (Bạch Gia Nguyệt nhắn tin cho cô Vương Nhất Phi)',
    preQuiz: [
      { q: '王老师的姐姐请白家月吃什么了？', opts: ['面包', '饺子', '北京烤鸭'], ans: 2, py: 'Wáng lǎoshī de jiějie qǐng Bái Jiāyuè chī shénme le?', vn: 'Chị gái cô Vương mời Bạch Gia Nguyệt ăn gì?', optsPy: ['Miànbāo', 'Jiǎozi', 'Běijīng kǎoyā'], optsVn: ['bánh mì', 'sủi cảo', 'vịt quay Bắc Kinh'] },
      { q: '白家月为什么不懂王老师姐姐的意思？', opts: ['她不会中文', '她的中文不太好', '没有王老师帮忙'], ans: 1, py: 'Bái Jiāyuè wèi shénme bù dǒng Wáng lǎoshī jiějie de yìsi?', vn: 'Vì sao Bạch Gia Nguyệt không hiểu ý chị gái cô Vương?', optsPy: ['Tā bú huì Zhōngwén', 'Tā de Zhōngwén bú tài hǎo', 'Méiyǒu Wáng lǎoshī bāngmáng'], optsVn: ['cô ấy không biết tiếng Trung', 'tiếng Trung của cô ấy chưa tốt lắm', 'không có cô Vương giúp'] }
    ],
    lines: [
      { sp: 0, zh: '王老师，我们已经到北京了，是您姐姐来接的我们。', py: 'Wáng lǎoshī, wǒmen yǐjīng dào Běijīng le, shì nín jiějie lái jiē de wǒmen.', vn: 'Thưa cô Vương, chúng em đã tới Bắc Kinh rồi, chị gái của cô đã tới đón chúng em.' },
      { sp: 0, zh: '她请我们吃了北京烤鸭，还给我们介绍了很多东西。', py: 'Tā qǐng wǒmen chīle Běijīng Kǎoyā, hái gěi wǒmen jièshàole hěn duō dōngxi.', vn: 'Chị ấy đã mời chúng em ăn vịt quay Bắc Kinh, còn giới thiệu cho chúng em rất nhiều thứ.' },
      { sp: 0, zh: '我们的中文不太好，有时不太懂她的意思。', py: 'Wǒmen de Zhōngwén bú tài hǎo, yǒushí bú tài dǒng tā de yìsi.', vn: 'Tiếng Trung Quốc của chúng em không tốt lắm, đôi khi chưa hiểu hết ý của chị ấy.' }
    ]
  }
];

var listenData = [
  {
    audio: '我们是昨天晚上到北京的。',
    questions: [
      { q: 'Họ đến Bắc Kinh lúc nào?', opts: ['Sáng hôm qua', 'Tối hôm qua', 'Tối hôm nay'], ans: 1, exp: '是昨天晚上到的 = đến vào tối hôm qua; 是……的 nhấn mạnh thời gian của việc đã xảy ra.' }
    ]
  },
  {
    audio: '妈妈让我去超市买牛奶。',
    questions: [
      { q: 'Ai bảo người nói đi siêu thị?', opts: ['Bố', 'Chị gái', 'Mẹ'], ans: 2, exp: '妈妈让我去…… = mẹ bảo tôi đi…; 让 + người + động từ.' },
      { q: 'Người nói đi mua gì?', opts: ['Sữa', 'Bánh mì', 'Hoa quả'], ans: 0, exp: '买牛奶 = mua sữa.' }
    ]
  },
  {
    audio: '安妮第一次吃饺子，她说非常好吃。',
    questions: [
      { q: 'Annie thấy sủi cảo thế nào?', opts: ['Không ngon lắm', 'Rất ngon', 'Hơi đắt'], ans: 1, exp: '第一次吃 = lần đầu ăn; 非常好吃 = rất ngon.' }
    ]
  },
  {
    audio: '不好意思，我不懂你的意思，你能再说一下吗？',
    questions: [
      { q: 'Người nói muốn người kia làm gì?', opts: ['Nói lại một lần nữa', 'Gọi điện thoại cho mình', 'Đi cùng mình'], ans: 0, exp: '不懂你的意思 = không hiểu ý bạn; 再说一下 = nói lại một chút.' }
    ]
  },
  {
    audio: '这个菜是我爸爸做的，他让我给你们介绍一下。',
    questions: [
      { q: 'Món này do ai nấu?', opts: ['Người nói', 'Mẹ người nói', 'Bố người nói'], ans: 2, exp: '是我爸爸做的 = là bố tôi nấu; 是……的 nhấn mạnh người làm.' }
    ]
  },
  {
    audio: '我已经给小明打电话了，他说下午来接我们。',
    questions: [
      { q: 'Ai sẽ đến đón họ?', opts: ['Tiểu Minh', 'Người nói', 'Thầy giáo'], ans: 0, exp: '他说下午来接我们 — 他 ở đây là 小明.' },
      { q: 'Khi nào người đó đến?', opts: ['Buổi sáng', 'Buổi trưa', 'Buổi chiều'], ans: 2, exp: '下午 = buổi chiều.' }
    ]
  }
];

var matchData = [
  { left: '帮个', right: '忙' },
  { left: '打个', right: '电话' },
  { left: '不好', right: '意思' },
  { left: '第一', right: '次' },
  { left: '北京', right: '烤鸭' },
  { left: '懂', right: '她的意思' },
  { left: '介绍', right: '一下' },
  { left: '去机场', right: '接朋友' }
];

var fillData = [
  { pre: 'Đã 1 giờ chiều mà bạn mình vẫn ngồi làm việc, bạn đoán: “你还没吃午饭', blank: '吧', post: '？”', hint: '(… nhỉ — đoán)', ans: '吧', exp: '吧 cuối câu = đã đoán trước, hỏi để xác nhận; 吗 là hỏi khi hoàn toàn chưa biết.' },
  { pre: '“你是哪年来北京', blank: '的', post: '？” — “去年。”', hint: '(trợ từ cuối câu 是……的)', ans: '的', exp: 'Hỏi thời gian của việc ĐÃ xảy ra dùng 是……的; 的 đứng cuối câu.' },
  { pre: '“这些苹果是在哪儿买的？” — “', blank: '是', post: '在学校外边的超市买的。”', hint: '(nhấn mạnh nơi chốn)', ans: '是', exp: '是 đứng trước phần được nhấn mạnh (在学校外边的超市), 的 ở cuối câu.' },
  { pre: 'Trong giờ học, thầy giáo không cho nói chuyện: “老师不', blank: '让', post: '我们上课说话。”', hint: '(cho phép, bảo)', ans: '让', exp: '让 + người + động từ = bảo / cho ai làm gì; phủ định đặt 不 trước 让.' },
  { pre: '“小明，妈妈', blank: '叫', post: '你回家吃晚饭。”', hint: '(gọi, bảo)', ans: '叫', exp: '叫 + người + động từ = gọi / bảo ai làm gì; 你 vừa là tân ngữ của 叫, vừa là chủ ngữ của 回家.' },
  { pre: '“你还没起床吗？” — “我', blank: '已经', post: '起床了，在吃早饭呢。”', hint: '(đã … rồi)', ans: '已经', exp: '已经 + động từ + 了 = đã … rồi; 已经 đứng trước động từ.' },
  { pre: '“这是你第几', blank: '次', post: '坐飞机？” — “第一次。”', hint: '(lần)', ans: '次', exp: '第 + số + 次 = lần thứ mấy; 第几次 dùng để hỏi.' },
  { pre: 'Giảng xong, thầy hỏi cả lớp: “大家都', blank: '懂', post: '了吗？”', hint: '(hiểu)', ans: '懂', exp: '懂 = hiểu; 懂了吗？= đã hiểu chưa?' },
  { pre: 'Bạn muốn biết thêm về Bắc Kinh, bạn nhờ bạn Trung Quốc: “你能给我', blank: '介绍', post: '一下北京吗？”', hint: '(giới thiệu)', ans: '介绍', exp: '给 + người + 介绍一下 + điều gì = giới thiệu cho ai về điều gì.' },
  { pre: '“我晚上要上班，不能去超市。” — “', blank: '那', post: '我去吧。”', hint: '(vậy thì)', ans: '那', exp: '那 đầu câu = vậy thì, nối tiếp ý người kia vừa nói.' },
  { pre: '“晚上你在家做饭吗？” — “', blank: '有时', post: '做，有时去饭店吃。”', hint: '(có lúc)', ans: '有时', exp: '有时……，有时…… = có lúc …, có lúc …; 有时 đứng trước động từ.' },
  { pre: '“请问，李文在哪儿？” — “我', blank: '就', post: '是李文。”', hint: '(chính là)', ans: '就', exp: '就是 = chính là, nhấn mạnh: 我就是李文 = tôi chính là Lý Văn.' }
];

var sortData = [
  { words: ['我', '是', '坐', '出租车', '来', '的', '。'], ans: '我是坐出租车来的。', audio: '我是坐出租车来的。' },
  { words: ['医生', '让', '爸爸', '多', '休息', '几天', '。'], ans: '医生让爸爸多休息几天。', audio: '医生让爸爸多休息几天。' },
  { words: ['你们', '是', '来', '北京', '旅游', '的', '吧', '？'], ans: '你们是来北京旅游的吧？', audio: '你们是来北京旅游的吧？' },
  { words: ['有事', '你', '就', '给', '我', '打电话', '。'], ans: '有事你就给我打电话。', audio: '有事你就给我打电话。' },
  { words: ['我', '明天', '去', '机场', '接', '姐姐', '。'], ans: '我明天去机场接姐姐。', audio: '我明天去机场接姐姐。', alt: ['明天我去机场接姐姐。'] },
  { words: ['他', '已经', '回', '家', '了', '，', '你', '明天', '再', '来', '吧', '。'], ans: '他已经回家了，你明天再来吧。', audio: '他已经回家了，你明天再来吧。' },
  { words: ['这家', '饭店', '的', '北京烤鸭', '非常', '好吃', '。'], ans: '这家饭店的北京烤鸭非常好吃。', audio: '这家饭店的北京烤鸭非常好吃。' }
];

var mcData = [
  { q: 'Bạn mới vào lớp, bạn muốn hỏi bạn ấy đã đến trường bằng cách nào:', opts: ['你是怎么来学校的？', '你怎么来学校的是？', '你是怎么来学校？', '你怎么是来学校的？'], ans: 0, exp: '是 + phần nhấn mạnh (怎么) + động từ + 的: 你是怎么来学校的？; không bỏ 的, không đặt 是 cuối câu.' },
  { q: 'Câu nào SAI?', opts: ['我们没是坐火车来的。', '她是去年来中国的。', '你是在哪儿认识他的？', '他不是一个人来的。'], ans: 0, exp: 'Phủ định câu 是……的 dùng 不是……的, không dùng 没是.' },
  { q: 'Cô gái đi cùng Annie trông rất giống Annie, bạn đoán: “你是安妮的妹妹＿＿？”', opts: ['吧', '吗', '呢', '的'], ans: 0, exp: 'Đã đoán gần chắc rồi hỏi để xác nhận dùng 吧; 吗 là hỏi khi chưa biết; 呢 không dùng cho câu hỏi có/không này.' },
  { q: 'A: “不好意思，我坐了你的椅子。” — B đáp:', opts: ['没关系，请坐吧。', '不客气，请坐吧。', '不好意思，请坐吧。', '谢谢，请坐吧。'], ans: 0, exp: 'Người khác xin lỗi (不好意思) thì đáp 没关系; 不客气 chỉ dùng để đáp lời cảm ơn.' },
  { q: 'Bạn muốn nói: “Cô giáo bảo chúng tôi viết tên.”', opts: ['老师让我们写名字。', '老师让写我们名字。', '老师我们让写名字。', '让老师我们写名字。'], ans: 0, exp: 'Câu kiêm ngữ: chủ ngữ + 让 + người + động từ + tân ngữ: 老师让我们写名字.' },
  { q: 'Bạn ra đón bạn ở sân bay, nhìn bảng thông báo rồi nói: “Máy bay đến rồi.”', opts: ['飞机已经到了。', '飞机到已经了。', '已经飞机到了。', '飞机已经了到。'], ans: 0, exp: '已经 đứng trước động từ, 了 ở cuối câu: 飞机已经到了.' },
  { q: 'Bạn muốn nói: “Đây là lần đầu tôi ăn vịt quay Bắc Kinh.”', opts: ['这是我第一次吃北京烤鸭。', '这是我吃北京烤鸭第一次。', '这是我一次第吃北京烤鸭。', '这是第一我次吃北京烤鸭。'], ans: 0, exp: '第一次 đứng TRƯỚC động từ: 第一次吃; không đặt 第一次 cuối câu như tiếng Việt “ăn … lần đầu”.' },
  { q: 'Câu nào SAI?', opts: ['我想帮忙你。', '有时间我就来帮忙。', '我想请你帮个忙。', '我们去给她帮忙吧。'], ans: 0, exp: '帮忙 là động từ li hợp, không mang tân ngữ phía sau: không nói 帮忙你, mà nói 给你帮忙 / 帮个忙.' },
  { q: 'Ở buổi gặp mặt, bạn giới thiệu Lý Văn với mọi người:', opts: ['我给大家介绍一下，他是李文。', '我介绍给大家一下，他是李文。', '我给大家一下介绍，他是李文。', '我介绍大家一下，他是李文。'], ans: 0, exp: '给 + người + 介绍一下: 给大家 đứng trước động từ, 一下 đứng ngay sau 介绍.' },
  { q: 'A: “这个字是什么意思？” — B cũng không biết, B nói:', opts: ['我也不懂。', '我也没懂了。', '我不也懂。', '我也懂不。'], ans: 0, exp: '也 đứng trước 不: 我也不懂; 没 không đi cùng 了 trong câu phủ định.' },
  { q: 'A: “电影院的人太多了。” B: “＿＿我们去书店看看书吧。”', opts: ['那', '就', '已经', '有时'], ans: 0, exp: '那 đứng đầu câu = vậy thì, tiếp ý người kia vừa nói; 就 không đứng đầu câu theo cách này.' },
  { q: 'A: “昨天是谁去机场接你的？” — B:', opts: ['是我哥哥去接的。', '我哥哥是去接的。', '是我哥哥去接。', '我哥哥去接是的。'], ans: 0, exp: '是 đứng ngay trước người được nhấn mạnh (我哥哥), 的 ở cuối câu.' }
];

var speakingData = {
  intro: 'Nhấn nút loa nghe câu hỏi / tình huống, rồi tự ghi âm câu trả lời — hãy nói về chính bạn, dùng 是……的, 吧 và 让/请/叫.',
  questions: [
    {
      q_zh: '你是在哪儿认识你的好朋友的？',
      q_vn: 'Bạn quen người bạn thân của mình ở đâu? Hãy trả lời thật.',
      hint: '我们是在……认识的。',
      sample: '我们是在中学认识的。',
      sample_vn: 'Chúng mình quen nhau ở trường cấp hai.',
      note: '是 + nơi chốn / thời gian + động từ + 的: nhấn mạnh chi tiết của việc đã xảy ra.'
    },
    {
      q_zh: '下午你能来帮个忙吗？',
      q_vn: 'Bạn cùng lớp nhờ bạn chiều nay đến giúp, nhưng bạn bận. Hãy từ chối lịch sự.',
      hint: '不好意思，我……',
      sample: '不好意思，我下午有课，明天可以吗？',
      sample_vn: 'Ngại quá, chiều nay mình có tiết học, mai được không?',
      note: '不好意思 = ngại quá / xin lỗi, dùng khi từ chối hoặc làm phiền người khác.'
    },
    {
      q_zh: '在家，爸爸妈妈让你做什么？',
      q_vn: 'Ở nhà, bố mẹ thường bảo bạn làm gì? Hãy nói hai việc.',
      hint: '妈妈让我……，爸爸让我……',
      sample: '妈妈让我早点儿睡觉，爸爸让我多看书。',
      sample_vn: 'Mẹ bảo mình đi ngủ sớm một chút, bố bảo mình đọc sách nhiều hơn.',
      note: 'Câu kiêm ngữ: 让 + người + động từ.'
    },
    {
      q_zh: '朋友第一次来你这儿旅游，你想请他吃什么？',
      q_vn: 'Bạn của bạn lần đầu đến chỗ bạn du lịch. Bạn muốn mời bạn ấy ăn gì?',
      hint: '我想请他吃……',
      sample: '我想请他吃我妈妈做的饺子，非常好吃。',
      sample_vn: 'Mình muốn mời bạn ấy ăn sủi cảo mẹ mình làm, ngon lắm.',
      note: '请 + người + động từ = mời ai làm gì.'
    },
    {
      q_zh: '你想知道他是不是新同学，你怎么问他？',
      q_vn: 'Bạn gặp một bạn lạ ở cổng trường và đoán đó là học sinh mới. Hãy hỏi để xác nhận.',
      hint: '你是……吧？',
      sample: '你是新来的同学吧？',
      sample_vn: 'Bạn là học sinh mới đến phải không?',
      note: '吧 cuối câu: đã đoán rồi, hỏi lại cho chắc.'
    }
  ]
};

var translateData = [
  { vi: 'Bố bảo tôi đi đón em gái.', zh: '爸爸让我去接妹妹。', py: 'Bàba ràng wǒ qù jiē mèimei.' },
  { vi: 'Đây là lần thứ hai cô ấy đến Tây An.', zh: '这是她第二次来西安。', py: 'Zhè shì tā dì-èr cì lái Xī\'ān.' },
  { vi: 'Con vịt quay này là chị gái tôi mua.', zh: '这个烤鸭是我姐姐买的。', py: 'Zhège kǎoyā shì wǒ jiějie mǎi de.' },
  { vi: 'Tiếng Trung của anh ấy, có lúc tôi không hiểu lắm.', zh: '他的汉语我有时不太懂。', py: 'Tā de Hànyǔ wǒ yǒushí bú tài dǒng.' },
  { vi: 'Ngại quá, hôm nay tôi không đi đón bạn được nữa.', zh: '不好意思，今天我不能去接你了。', py: 'Bù hǎoyìsi, jīntiān wǒ bù néng qù jiē nǐ le.' }
];

var translateDataRev = [
  { vi: 'Bạn học tiếng Trung ở đâu?', zh: '你是在哪儿学的中文？', py: 'Nǐ shì zài nǎr xué de Zhōngwén?' },
  { vi: 'Cô Vương mời mọi người ngày mai đến nhà cô ăn cơm.', zh: '王老师请大家明天去她家吃饭。', py: 'Wáng lǎoshī qǐng dàjiā míngtiān qù tā jiā chīfàn.' },
  { vi: 'Chúng tôi đã là bạn tốt của nhau rồi.', zh: '我们已经是好朋友了。', py: 'Wǒmen yǐjīng shì hǎo péngyou le.' }
];

// ══════════════════════════════════════════
// LUYỆN TẬP SÁCH BÀI TẬP (新HSK教程2 学练手册, Bài 1: Hán tự + Từ mới + Mô phỏng đề thi)
// ══════════════════════════════════════════
var wbData = {
  sections: [
    { title: 'Hán tự & từ mới', blocks: [
      { type: 'table', caption: 'Bộ thủ (偏旁) — tên gọi và chữ ví dụ', headers: ['Tên gọi', 'Bộ thủ', 'Chữ ví dụ'], rows: [
        ['提手旁', '扌', '打 (đánh, gọi) · 接 (đón, nhận)'],
        ['两点水', '冫', '冷 (lạnh) · 次 (lần)']
      ] },
      { type: 'table', caption: 'Tập viết (摹写) — chữ → từ → câu', headers: ['Chữ', 'Từ', 'Câu'], rows: [
        ['打', '打电话 — gọi điện thoại', '请你给她打个电话。— Bạn gọi điện cho cô ấy nhé.'],
        ['接', '接人 — đón người', '他让我去接一个人。— Anh ấy bảo tôi đi đón một người.'],
        ['冷', '很冷 — rất lạnh', '北京现在很冷吧？— Bắc Kinh bây giờ lạnh lắm nhỉ?'],
        ['次', '这次 — lần này', '我这次是一个人来的。— Lần này tôi đến một mình.']
      ],
        note: 'Luyện viết tay từng nét theo mẫu trong sách (bấm vào chữ ở phần Từ vựng để xem nét viết).' },
      { type: 'table', caption: 'Từ ghép mới (学一学)', headers: ['Từ đã biết', 'Từ mới', 'Nghĩa'], rows: [
        ['好吃 · 喝', '好喝', 'ngon (đồ uống)'],
        ['茶 · 杯子', '茶杯', 'cốc uống trà, chén trà'],
        ['雨 · 衣服', '雨衣', 'áo mưa']
      ] },
      { type: 'blankdrill', caption: 'Điền từ mới vào chỗ trống (做一做)', hint: 'Gõ từ mới (chữ Hán) vào ô trống rồi bấm "Xem đáp án" để đối chiếu.', maxlength: 4,
        items: [
          { before: '他喜欢喝茶，我就给他买了个', after: '。', answer: '茶杯' },
          { before: '下雨了，她穿了一件', after: '。', answer: '雨衣' },
          { before: '牛奶很', after: '，你是在哪儿买的？', answer: '好喝' }
        ] }
    ]},
    { title: 'Mô phỏng đề thi', audio: '/audio/hsk2v3-bai-1/wb-mocktest.mp3', blocks: [
      { type: 'mocktest',
        listening: [
          { n: 1, part: 'Phần 1 · Nghe một câu, chọn tranh đúng', options: [
            { key: 'A', img: '/images/hsk2v3-bai-1-wb/q1a.jpg' },
            { key: 'B', img: '/images/hsk2v3-bai-1-wb/q1b.jpg' },
            { key: 'C', img: '/images/hsk2v3-bai-1-wb/q1c.jpg' }
          ], answer: 'A', script: '他是坐火车来的。', vn: 'Anh ấy đến bằng tàu hỏa.' },
          { n: 2, options: [
            { key: 'A', img: '/images/hsk2v3-bai-1-wb/q2a.jpg' },
            { key: 'B', img: '/images/hsk2v3-bai-1-wb/q2b.jpg' },
            { key: 'C', img: '/images/hsk2v3-bai-1-wb/q2c.jpg' }
          ], answer: 'C', script: '她们是来帮忙的。', vn: 'Các cô ấy đến để giúp một tay.' },
          { n: 3, options: [
            { key: 'A', img: '/images/hsk2v3-bai-1-wb/q3a.jpg' },
            { key: 'B', img: '/images/hsk2v3-bai-1-wb/q3b.jpg' },
            { key: 'C', img: '/images/hsk2v3-bai-1-wb/q3c.jpg' }
          ], answer: 'B', script: '我今天请朋友们来我家玩。', vn: 'Hôm nay tôi mời các bạn đến nhà mình chơi.' },
          { n: 4, part: 'Phần 2 · Nghe hội thoại, chọn tranh phù hợp', bank: [
            { key: 'A', img: '/images/hsk2v3-bai-1-wb/q4to6_a.jpg' },
            { key: 'B', img: '/images/hsk2v3-bai-1-wb/q4to6_b.jpg' },
            { key: 'C', img: '/images/hsk2v3-bai-1-wb/q4to6_c.jpg' },
            { key: 'D', img: '/images/hsk2v3-bai-1-wb/q4to6_d.jpg' }
          ], letters: ['A', 'B', 'C', 'D'], answer: 'C',
            script: '女：我介绍一下，这是李月。\n男：认识你很高兴。', vn: 'Nữ: Tôi xin giới thiệu, đây là Lý Nguyệt.\nNam: Rất vui được làm quen với bạn.' },
          { n: 5, letters: ['A', 'B', 'C', 'D'], answer: 'A',
            script: '男：你好！请给我一杯牛奶。\n女：对不起，先生，我们店里没有牛奶。', vn: 'Nam: Chào chị! Cho tôi một cốc sữa.\nNữ: Xin lỗi anh, quán chúng tôi không có sữa.' },
          { n: 6, letters: ['A', 'B', 'C', 'D'], answer: 'B',
            script: '女：王老师，我想请您帮个忙。\n男：真不好意思，我不在北京，已经到上海了。', vn: 'Nữ: Thầy Vương, em muốn nhờ thầy giúp một việc.\nNam: Thật ngại quá, thầy không ở Bắc Kinh, đã đến Thượng Hải rồi.' },
          { n: 7, part: 'Phần 3 · Nghe hội thoại, chọn đáp án đúng', options: [
            { key: 'A', text: '饭店' },
            { key: 'B', text: '超市' },
            { key: 'C', text: '学校' }
          ], answer: 'A', script: '女：你好！你知道果果饭店在哪儿吗？\n男：不好意思，我也是来旅游的，你去那家商店问一下吧。\n问：女的要去哪儿？',
            vn: 'Nữ: Chào anh! Anh có biết nhà hàng Quả Quả ở đâu không?\nNam: Xin lỗi, tôi cũng đến du lịch, chị vào cửa hàng kia hỏi thử xem.\nHỏi: Người nữ muốn đi đâu? → nhà hàng (饭店).' },
          { n: 8, options: [
            { key: 'A', text: '北京' },
            { key: 'B', text: '上海' },
            { key: 'C', text: '西安' }
          ], answer: 'B', script: '男：你们这次旅游都去了哪里？\n女：去了西安和北京，明年还想去上海玩。\n问：他们明年想去哪儿？',
            vn: 'Nam: Lần du lịch này các bạn đã đi những đâu?\nNữ: Đi Tây An và Bắc Kinh, sang năm còn muốn đi Thượng Hải chơi.\nHỏi: Sang năm họ muốn đi đâu? → Thượng Hải.' },
          { n: 9, options: [
            { key: 'A', text: '学习' },
            { key: 'B', text: '下班' },
            { key: 'C', text: '买菜' }
          ], answer: 'A', script: '女：爸，你下班了？\n男：是。你要去哪儿啊？\n女：超市，我妈让我去买点儿菜。\n男：我已经买了，你回房间学习吧。\n问：男的让女的做什么？',
            vn: 'Nữ: Bố ơi, bố tan làm rồi ạ?\nNam: Ừ. Con định đi đâu thế?\nNữ: Đi siêu thị, mẹ bảo con đi mua ít rau.\nNam: Bố mua rồi, con về phòng học bài đi.\nHỏi: Người nam bảo người nữ làm gì? → học bài (学习).' },
          { n: 10, options: [
            { key: 'A', text: '今天' },
            { key: 'B', text: '明天' },
            { key: 'C', text: '星期天' }
          ], answer: 'C', script: '男：今天小王给我介绍了一个电影，你想去看吗？\n女：什么时候去？\n男：明天怎么样？我明天能早点儿下班。\n女：我这几天太忙了。星期天去吧。\n问：女的想什么时候去看电影？',
            vn: 'Nam: Hôm nay Tiểu Vương giới thiệu cho anh một bộ phim, em có muốn đi xem không?\nNữ: Khi nào đi?\nNam: Ngày mai thế nào? Mai anh có thể tan làm sớm một chút.\nNữ: Mấy hôm nay em bận quá. Chủ nhật đi nhé.\nHỏi: Người nữ muốn đi xem phim khi nào? → Chủ nhật.' }
        ],
        reading: [
          { n: 11, part: 'Phần 1 · Chọn tranh phù hợp với câu', bank: [
            { key: 'A', img: '/images/hsk2v3-bai-1-wb/q11to13_a.jpg' },
            { key: 'B', img: '/images/hsk2v3-bai-1-wb/q11to13_b.jpg' },
            { key: 'C', img: '/images/hsk2v3-bai-1-wb/q11to13_c.jpg' },
            { key: 'D', img: '/images/hsk2v3-bai-1-wb/q11to13_d.jpg' }
          ], letters: ['A', 'B', 'C', 'D'], prompt: '我们是来旅游的。', answer: 'B',
            vn: 'Chúng tôi đến du lịch. — Tranh B: cả gia đình kéo vali ở sân bay.' },
          { n: 12, letters: ['A', 'B', 'C', 'D'], prompt: '我给你介绍几个新朋友。', answer: 'C',
            vn: 'Tôi giới thiệu với bạn mấy người bạn mới. — Tranh C: mọi người bắt tay làm quen.' },
          { n: 13, letters: ['A', 'B', 'C', 'D'], prompt: '天中，请你说一下这个字的意思。', answer: 'A',
            vn: 'Thiên Trung, em hãy nói nghĩa của chữ này. — Tranh A: đang viết chữ 福.' },
          { n: 14, part: 'Phần 2 · Chọn từ điền vào chỗ trống', bank: [
            { key: 'A', text: '次' },
            { key: 'B', text: '懂' },
            { key: 'C', text: '给' },
            { key: 'D', text: '不好意思' },
            { key: 'E', text: '完' }
          ], letters: ['A', 'B', 'C', 'D', 'E'], prompt: '我是昨天（　）妈妈打的电话。', answer: 'C',
            vn: 'Tôi gọi điện cho mẹ vào hôm qua. — 给 + người + 打电话: gọi điện cho ai.' },
          { n: 15, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '这已经是我第三（　）来西安旅游了。', answer: 'A',
            vn: 'Đây đã là lần thứ ba tôi đến Tây An du lịch. — 第三次: lần thứ ba.' },
          { n: 16, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '女：这几个字的意思我都不（　）。\n男：我们去找老师问一下吧。', answer: 'B',
            vn: 'Nữ: Nghĩa của mấy chữ này mình đều không hiểu.\nNam: Chúng mình đi tìm thầy hỏi thử nhé. — 不懂: không hiểu.' },
          { n: 17, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '男：（　），我家里有点儿事，今天不能去了。\n女：好的，那你就明天再来吧。', answer: 'D',
            vn: 'Nam: Xin lỗi nhé, nhà tôi có chút việc, hôm nay không đi được rồi.\nNữ: Được, vậy mai anh hãy đến. — 不好意思: ngại quá / xin lỗi (khi từ chối).' },
          { n: 18, part: 'Phần 3 · Ghép câu hỏi với câu trả lời', bank: [
            { key: 'A', text: '不是，我是来上学的。' },
            { key: 'B', text: '不客气，有事就给我打电话。' },
            { key: 'C', text: '王老师，她说这儿的饺子非常好吃。' },
            { key: 'D', text: '我爸爸，他是中国人。' },
            { key: 'E', text: '他出去了，一会儿就回来。' }
          ], letters: ['A', 'B', 'C', 'D', 'E'], prompt: '你是来旅游的吧？', answer: 'A',
            vn: 'Bạn đến du lịch phải không? — A: Không, tôi đến để đi học.' },
          { n: 19, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '是谁给你介绍的这家饭店？', answer: 'C',
            vn: 'Ai đã giới thiệu nhà hàng này cho bạn vậy? — C: Cô Vương, cô ấy nói sủi cảo ở đây rất ngon.' },
          { n: 20, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '谢谢你这几天都来帮忙。', answer: 'B',
            vn: 'Cảm ơn bạn mấy hôm nay đều đến giúp. — B: Không có gì, có việc gì cứ gọi điện cho tôi.' },
          { n: 21, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '是谁让你学中文的？', answer: 'D',
            vn: 'Ai đã bảo bạn học tiếng Trung vậy? — D: Bố tôi, ông ấy là người Trung Quốc.' },
          { n: 22, part: 'Phần 4 · Đọc đoạn văn, chọn đáp án đúng', prompt: '到了西安，朋友来接我们，还给我们介绍了一家饭店。我们开车去了那里，菜都很好吃。\n★朋友介绍了什么？', options: [
            { key: 'A', text: '车' },
            { key: 'B', text: '饭店' },
            { key: 'C', text: '西安' }
          ], answer: 'B', vn: 'Đến Tây An, bạn ra đón chúng tôi, còn giới thiệu cho chúng tôi một nhà hàng. Chúng tôi lái xe đến đó, món nào cũng ngon. — "介绍了一家饭店" → bạn giới thiệu nhà hàng.' },
          { n: 23, prompt: '我在北京旅游的时候，一雪姐请我吃了烤鸭，还给我介绍了很多东西。现在，我们已经是好朋友了。\n★他在北京旅游时，一雪：', options: [
            { key: 'A', text: '请他吃饭' },
            { key: 'B', text: '开车接他' },
            { key: 'C', text: '不在北京' }
          ], answer: 'A', vn: 'Khi tôi du lịch Bắc Kinh, chị Nhất Tuyết mời tôi ăn vịt quay, còn giới thiệu cho tôi rất nhiều thứ. Bây giờ chúng tôi đã là bạn thân. — "请我吃了烤鸭" → mời anh ấy ăn.' },
          { n: 24, prompt: '我家在北京，我爸爸现在在上海工作，他让我和妈妈这个星期六坐火车去上海看他。爸爸说，他会接我们。\n★爸爸现在在哪儿工作？', options: [
            { key: 'A', text: '北京' },
            { key: 'B', text: '上海' },
            { key: 'C', text: '西安' }
          ], answer: 'B', vn: 'Nhà tôi ở Bắc Kinh, bố tôi hiện làm việc ở Thượng Hải, bố bảo tôi và mẹ thứ Bảy này đi tàu hỏa đến Thượng Hải thăm bố. Bố nói sẽ ra đón chúng tôi. — "爸爸现在在上海工作" → Thượng Hải.' }
        ],
        writing: [
          { n: 25, part: 'Viết · Phần 1 · Chọn bộ phận ghép thành chữ', bank: [
            { key: 'A', text: '冫' },
            { key: 'B', text: '纟' },
            { key: 'C', text: '忄' },
            { key: 'D', text: '十' }
          ], letters: ['A', 'B', 'C', 'D'], prompt: '不（董）— bù dǒng', answer: 'C', vn: '懂 = 忄 + 董 → 不懂 (không hiểu)' },
          { n: 26, letters: ['A', 'B', 'C', 'D'], prompt: '（合）他 — gěi tā', answer: 'B', vn: '给 = 纟 + 合 → 给他 (cho anh ấy)' },
          { n: 27, letters: ['A', 'B', 'C', 'D'], prompt: '两（欠）— liǎng cì', answer: 'A', vn: '次 = 冫 + 欠 → 两次 (hai lần)' },
          { n: 28, part: 'Viết · Phần 2 · Viết chữ Hán theo pinyin', input: true, prompt: '他（ yǒu ）时候不吃晚饭。', answer: '有', vn: 'Có lúc anh ấy không ăn tối. — 有时候: có lúc, thỉnh thoảng.' },
          { n: 29, input: true, prompt: '我现在（ yǐ ）经到北京了。', answer: '已', vn: 'Bây giờ tôi đã đến Bắc Kinh rồi. — 已经: đã.' },
          { n: 30, input: true, prompt: '这个不太贵，（ nà ）我们买这个吧。', answer: '那', vn: 'Cái này không đắt lắm, vậy chúng ta mua cái này nhé. — 那: vậy thì.' }
        ] }
    ]}
  ]
};

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk2v3/bai-1.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ mới hợp với ảnh đó.","goiY":"chọn từ mới đúng cho mỗi ảnh","nhanTen":"Từ mới","khen":"🎉 Đúng hết! Em sẵn sàng cùng Gia Nguyệt và Annie đi Bắc Kinh rồi!","mon":[{"src":"/images/truc-quan/hsk2v3/bai-1/vali.webp","w":720,"h":540,"chu":"","ten":"旅游","py":"lǚyóu","vn":"du lịch","giai":"Chiếc vali kéo — xếp đồ vào vali là sắp đi 旅游 lǚyóu (du lịch) rồi."},{"src":"/images/truc-quan/hsk2v3/bai-1/vit-quay.webp","w":520,"h":390,"chu":"","ten":"北京烤鸭","py":"Běijīng Kǎoyā","vn":"vịt quay Bắc Kinh","giai":"Đĩa vịt quay thái lát, bánh tráng mỏng, hành lá và tương — đó là 北京烤鸭 Běijīng kǎoyā."},{"src":"/images/truc-quan/hsk2v3/bai-1/dien-thoai.webp","w":720,"h":540,"chu":"","ten":"接","py":"jiē","vn":"đón; nhận (điện thoại)","giai":"Điện thoại đổ chuông, nhấc máy lên nghe — 接电话 jiē diànhuà. 接 còn có nghĩa là đón (接人)."},{"src":"/images/truc-quan/hsk2v3/bai-1/giup-do.webp","w":480,"h":360,"chu":"","ten":"帮忙","py":"bāngmáng","vn":"giúp đỡ","giai":"Một bàn tay chìa ra kéo bạn leo lên dốc — 帮忙 bāngmáng là giúp đỡ (请你帮个忙: nhờ bạn giúp một tay)."}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk2v3/bai-1/dien-thoai.webp","w":720,"h":540,"chu":"接电话 — nghe điện thoại"}],"tu":[{"i":3,"zh":"接","py":"jiē","pos":"Động từ","vn":"đón; nhận (điện thoại)","hv":"tiếp","cum":[{"zh":"接电话","py":"jiē diànhuà","vn":"nghe điện thoại"},{"zh":"去机场接","py":"qù jīchǎng jiē","vn":"ra sân bay đón"}],"vd":[{"zh":"白家月接了个电话。","py":"Bái Jiāyuè jiēle ge diànhuà.","vn":"Bạch Gia Nguyệt nhận một cuộc điện thoại."},{"zh":"明天我去机场接你。","py":"Míngtiān wǒ qù jīchǎng jiē nǐ.","vn":"Mai mình ra sân bay đón cậu nhé."}]},{"i":2,"zh":"让","py":"ràng","pos":"Động từ","vn":"bảo, để, cho phép, nhờ","hv":"nhượng","cum":[{"zh":"让我来","py":"ràng wǒ lái","vn":"để tôi làm"},{"zh":"不让","py":"bú ràng","vn":"không cho phép"}],"vd":[{"zh":"王老师让我们说中文。","py":"Wáng lǎoshī ràng wǒmen shuō Zhōngwén.","vn":"Cô Vương bảo chúng tôi nói tiếng Trung."}]}]},{"anh":[],"tu":[{"i":1,"zh":"给","py":"gěi","pos":"Giới từ / Động từ","vn":"cho","hv":"cấp","cum":[{"zh":"给我打电话","py":"gěi wǒ dǎ diànhuà","vn":"gọi điện cho tôi"},{"zh":"给你介绍一下","py":"gěi nǐ jièshào yíxià","vn":"giới thiệu cho bạn một chút"}],"vd":[{"zh":"一飞给我打电话了。","py":"Yīfēi gěi wǒ dǎ diànhuà le.","vn":"Nhất Phi đã gọi điện thoại cho chị."}]},{"i":10,"zh":"介绍","py":"jièshào","pos":"Động từ","vn":"giới thiệu","hv":"giới thiệu","cum":[{"zh":"自我介绍","py":"zì wǒ jièshào","vn":"tự giới thiệu"},{"zh":"介绍北京","py":"jièshào Běijīng","vn":"giới thiệu Bắc Kinh"}],"vd":[{"zh":"安妮，我给你介绍一下，这是我的中国朋友李文。","py":"Ānnī, wǒ gěi nǐ jièshào yíxià, zhè shì wǒ de Zhōngguó péngyou Lǐ Wén.","vn":"Annie, mình giới thiệu một chút, đây là bạn Trung Quốc của mình — Lý Văn."}]}]},{"anh":[{"src":"/images/truc-quan/hsk2v3/bai-1/giup-do.webp","w":480,"h":360,"chu":"帮忙 — giúp một tay"}],"tu":[{"i":6,"zh":"帮忙","py":"bāngmáng","pos":"Động từ (ly hợp)","vn":"giúp đỡ","hv":"bang mang","cum":[{"zh":"请你帮忙","py":"qǐng nǐ bāngmáng","vn":"nhờ bạn giúp"},{"zh":"帮了一个忙","py":"bāng le yí gè máng","vn":"đã giúp một việc"}],"vd":[{"zh":"你有事可以叫李文帮忙。","py":"Nǐ yǒu shì kěyǐ jiào Lǐ Wén bāngmáng.","vn":"Bạn có việc thì có thể nhờ Lý Văn giúp."}]},{"i":7,"zh":"不好意思","py":"bù hǎoyìsi","pos":"Cụm từ","vn":"xin lỗi, ngại, áy náy","hv":"bất hảo ý tư","cum":[{"zh":"真不好意思","py":"zhēn bù hǎoyìsi","vn":"thật ngại quá"}],"vd":[{"zh":"不好意思，让你久等了。","py":"Bù hǎoyìsi, ràng nǐ jiǔ děng le.","vn":"Ngại quá, để bạn đợi lâu rồi."}]}]},{"anh":[{"src":"/images/truc-quan/hsk2v3/bai-1/vali.webp","w":720,"h":540,"chu":"去旅游 — đi du lịch"}],"tu":[{"i":4,"zh":"次","py":"cì","pos":"Lượng từ","vn":"lần","hv":"thứ","cum":[{"zh":"第一次","py":"dì yí cì","vn":"lần đầu tiên"},{"zh":"下次","py":"xià cì","vn":"lần sau"}],"vd":[{"zh":"这已经是我第三次来北京了。","py":"Zhè yǐjīng shì wǒ dì-sān cì lái Běijīng le.","vn":"Đây đã là lần thứ ba tôi đến Bắc Kinh rồi."}]},{"i":5,"zh":"旅游","py":"lǚyóu","pos":"Động từ","vn":"du lịch","hv":"lữ du","cum":[{"zh":"去旅游","py":"qù lǚyóu","vn":"đi du lịch"},{"zh":"来北京旅游","py":"lái Běijīng lǚyóu","vn":"đến Bắc Kinh du lịch"}],"vd":[{"zh":"我想去西安旅游。","py":"Wǒ xiǎng qù Xī’ān lǚyóu.","vn":"Tôi muốn đi Tây An du lịch."},{"zh":"我们是来旅游的。","py":"Wǒmen shì lái lǚyóu de.","vn":"Chúng em đến du lịch ạ."}]}]},{"anh":[],"tu":[{"i":12,"zh":"懂","py":"dǒng","pos":"Động từ","vn":"hiểu","hv":"đổng","cum":[{"zh":"听懂","py":"tīng dǒng","vn":"nghe hiểu"},{"zh":"懂中文","py":"dǒng Zhōngwén","vn":"hiểu tiếng Trung"}],"vd":[{"zh":"你懂我的意思吗？","py":"Nǐ dǒng wǒ de yìsi ma?","vn":"Bạn hiểu ý tôi không?"}]},{"i":13,"zh":"意思","py":"yìsi","pos":"Danh từ","vn":"ý, ý nghĩa","hv":"ý tư","cum":[{"zh":"什么意思","py":"shénme yìsi","vn":"nghĩa là gì"},{"zh":"这个字的意思","py":"zhège zì de yìsi","vn":"nghĩa của chữ này"}],"vd":[{"zh":"这个字是什么意思？","py":"Zhège zì shì shénme yìsi?","vn":"Chữ này nghĩa là gì?"}]}]},{"anh":[],"tu":[{"i":0,"zh":"就","py":"jiù","pos":"Phó từ","vn":"chính (là), thì","hv":"tựu","cum":[{"zh":"就来","py":"jiù lái","vn":"đến ngay"},{"zh":"现在就去","py":"xiànzài jiù qù","vn":"bây giờ đi luôn"}],"vd":[{"zh":"你们有事就找我。","py":"Nǐmen yǒu shì jiù zhǎo wǒ.","vn":"Các em có việc gì thì cứ tìm chị."}]},{"i":9,"zh":"那","py":"nà","pos":"Liên từ","vn":"vậy, vậy thì, thế thì","hv":"na","cum":[{"zh":"那好吧","py":"nà hǎo ba","vn":"vậy được thôi"},{"zh":"那你呢","py":"nà nǐ ne","vn":"vậy còn bạn"}],"vd":[{"zh":"那我们明天再去学校找她。","py":"Nà wǒmen míngtiān zài qù xuéxiào zhǎo tā.","vn":"Vậy mai chúng ta lại đến trường tìm cô ấy."}]}]},{"anh":[],"tu":[{"i":8,"zh":"已经","py":"yǐjīng","pos":"Phó từ","vn":"đã","hv":"dĩ kinh","cum":[{"zh":"已经知道","py":"yǐjīng zhīdào","vn":"đã biết rồi"},{"zh":"已经很晚了","py":"yǐjīng hěn wǎn le","vn":"đã muộn lắm rồi"}],"vd":[{"zh":"我们已经到北京了。","py":"Wǒmen yǐjīng dào Běijīng le.","vn":"Chúng em đã tới Bắc Kinh rồi."}]},{"i":11,"zh":"有时","py":"yǒushí","pos":"Phó từ","vn":"có lúc, có khi","hv":"hữu thời","cum":[{"zh":"有时很忙","py":"yǒushí hěn máng","vn":"có lúc rất bận"},{"zh":"有时……有时……","py":"yǒushí yǒushí","vn":"lúc thì… lúc thì…"}],"vd":[{"zh":"有时不太懂她的意思。","py":"Yǒushí bú tài dǒng tā de yìsi.","vn":"Đôi khi chưa hiểu hết ý của chị ấy."},{"zh":"我有时去电影院看个电影。","py":"Wǒ yǒushí qù diànyǐngyuàn kàn ge diànyǐng.","vn":"Có khi tôi đi rạp xem một bộ phim."}]}]},{"anh":[{"src":"/images/truc-quan/hsk2v3/bai-1/vit-quay.webp","w":520,"h":390,"chu":"北京烤鸭 — vịt quay Bắc Kinh"}],"tu":[{"i":14,"zh":"北京烤鸭","py":"Běijīng Kǎoyā","pos":"Danh từ riêng","vn":"vịt quay Bắc Kinh","hv":"Bắc Kinh khảo áp","cum":[{"zh":"吃北京烤鸭","py":"chī Běijīng Kǎoyā","vn":"ăn vịt quay Bắc Kinh"},{"zh":"请你吃北京烤鸭","py":"qǐng nǐ chī Běijīng Kǎoyā","vn":"mời bạn ăn vịt quay Bắc Kinh"}],"vd":[{"zh":"北京烤鸭是北京的名菜。","py":"Běijīng Kǎoyā shì Běijīng de míngcài.","vn":"Vịt quay Bắc Kinh là món nổi tiếng của Bắc Kinh."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"},{"ten":"王一雪","anh":"/images/nhan-vat/yixue.svg"}],[{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"},{"ten":"王一雪","anh":"/images/nhan-vat/yixue.svg"}],[{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"},{"ten":"陈天中","anh":"/images/nhan-vat/chen.svg"}],[{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"}]],"anh":[null,null,{"src":"/images/truc-quan/hsk2v3/bai-1/dien-thoai.webp","w":720,"h":540,"chu":"Thiên Trung gọi điện cho Gia Nguyệt"}]},"nguonAnh":[{"anh":"/images/truc-quan/hsk2v3/bai-1/vali.webp","tacPham":"Cloth Suitcase","tacGia":"Mk2010","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=12663041"},{"anh":"/images/truc-quan/hsk2v3/bai-1/vit-quay.webp","tacPham":"Sliced Peking Duck with traditional condiments","tacGia":"Daifawei","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=87145381"},{"anh":"/images/truc-quan/hsk2v3/bai-1/dien-thoai.webp","tacPham":"Siemens mobile phone M65","tacGia":"Keyser Soze","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=736807"},{"anh":"/images/truc-quan/hsk2v3/bai-1/giup-do.webp","tacPham":"Lending a Hand... (27707003493)","tacGia":"Shenandoah National Park from Virginia","giayPhep":"Public domain","giayPhepUrl":"","nguon":"https://commons.wikimedia.org/w/index.php?curid=62022819"}]};
// ==== hết trucQuanData ====
