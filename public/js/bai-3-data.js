// ══════════════════════════════════════════
// DATA — Bài 3: 左边那个红色的是我的
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "块",
    "py": "kuài",
    "pos": "Lượng từ",
    "vn": "đồng (tiền); miếng",
    "hv": "khối",
    "em": "💰",
    "lesson": 1,
    "ex_zh": "这块手表花了三千多块。",
    "ex_py": "Zhè kuài shǒubiǎo huāle sānqiān duō kuài.",
    "ex_vn": "Chiếc đồng hồ này tốn hơn 3000 tệ.",
    "exList": [
      {
        "zh": "这块手表花了三千多块。",
        "py": "Zhè kuài shǒubiǎo huāle sānqiān duō kuài.",
        "vn": "Chiếc đồng hồ này tốn hơn 3000 tệ."
      },
      {
        "zh": "一块蛋糕多少钱？",
        "py": "Yí kuài dàngāo duōshao qián?",
        "vn": "Một miếng bánh gato bao nhiêu tiền?"
      },
      {
        "zh": "我只有十块钱。",
        "py": "Wǒ zhǐyǒu shí kuài qián.",
        "vn": "Tôi chỉ có 10 tệ."
      }
    ],
    "hanzi": [
      {
        "c": "块",
        "p": "kuài",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "土 (thổ) trái → 夬 (quyết) phải",
        "rad": "土 (thổ – đất)",
        "mean": "miếng, cục; đơn vị tiền",
        "tip": "Đất 土 + 夬 (tách rời) → một MIẾNG đất tách riêng ra. Dùng đếm vật rời rạc và tiền tệ (khẩu ngữ của 元).",
        "cf": "快 (kuài – nhanh, bộ 忄)",
        "w": "一块 / 三千块 / 块钱"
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
        "prompt": "Cái đồng hồ này mười đồng.",
        "answer": "这个手表十块钱。",
        "answerPy": "Zhège shǒubiǎo shí kuài qián.",
        "note": "Nói giá thì không cần động từ 是.",
        "pair": "……块钱"
      },
      {
        "promptLang": "vi",
        "prompt": "Tờ báo này mấy đồng?",
        "answer": "这个报纸几块钱？",
        "answerPy": "Zhège bàozhǐ jǐ kuài qián?",
        "note": "块 dùng khi nói, văn viết dùng 元.",
        "pair": "几块钱？"
      }
    ]
  },
  {
    "n": 2,
    "zh": "手表",
    "py": "shǒubiǎo",
    "pos": "Danh từ",
    "vn": "đồng hồ đeo tay",
    "hv": "thủ biểu",
    "em": "⌚",
    "lesson": 1,
    "ex_zh": "这块手表是你的吗？",
    "ex_py": "Zhè kuài shǒubiǎo shì nǐ de ma?",
    "ex_vn": "Chiếc đồng hồ này có phải của bạn không?",
    "exList": [
      {
        "zh": "这块手表是你的吗？",
        "py": "Zhè kuài shǒubiǎo shì nǐ de ma?",
        "vn": "Chiếc đồng hồ này có phải của bạn không?"
      },
      {
        "zh": "我的手表坏了。",
        "py": "Wǒ de shǒubiǎo huài le.",
        "vn": "Đồng hồ của tôi hỏng rồi."
      },
      {
        "zh": "他戴了一块新手表。",
        "py": "Tā dàile yí kuài xīn shǒubiǎo.",
        "vn": "Anh ấy đeo một chiếc đồng hồ mới."
      }
    ],
    "hanzi": [
      {
        "c": "手",
        "p": "shǒu",
        "type": "独体字 · Tượng hình",
        "st": 4,
        "ord": "丿 → 一 → 一 → 亅",
        "rad": "手 (thủ – tay)",
        "mean": "tay",
        "tip": "Hình vẽ bàn tay xoè 5 ngón cách điệu → \"TAY\".",
        "cf": "毛 (máo – \"lông\", nét cong khác)",
        "w": "手表 / 手机 / 洗手"
      },
      {
        "c": "表",
        "p": "biǎo",
        "type": "上下结构 · Trên-dưới",
        "st": 8,
        "ord": "土 trên → 衣 (biến thể) dưới",
        "rad": "衣 (y – áo)",
        "mean": "đồng hồ; bề mặt; biểu thị",
        "tip": "Liên quan tới bộ 衣 (áo) — cái gì lộ ra bên ngoài, phần mặt ngoài. Sau dùng chỉ mặt đồng hồ đeo TAY.",
        "cf": "衣 (yī – \"áo\", thiếu nét trên)",
        "w": "手表 / 表哥 / 表示"
      }
    ],
    "colloFull": [
      {
        "zh": "一个手表",
        "py": "yí gè shǒubiǎo",
        "vn": "một cái đồng hồ"
      },
      {
        "zh": "买手表",
        "py": "mǎi shǒubiǎo",
        "vn": "mua đồng hồ"
      },
      {
        "zh": "我的手表",
        "py": "wǒ de shǒubiǎo",
        "vn": "đồng hồ của tôi"
      },
      {
        "zh": "新手表",
        "py": "xīn shǒubiǎo",
        "vn": "đồng hồ mới"
      }
    ],
    "patterns": [
      {
        "s": "một + 个 + 手表",
        "m": "Lượng từ của 手表 là 个"
      },
      {
        "s": "手 + 表",
        "m": "Cái đồng hồ (表) đeo trên tay (手)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cái đồng hồ này là chồng tôi tặng.",
        "answer": "这个手表是我丈夫送的。",
        "answerPy": "Zhège shǒubiǎo shì wǒ zhàngfu sòng de.",
        "note": "手 + 表 — đồng hồ đeo trên tay.",
        "pair": "是……的"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn mua một cái đồng hồ mới.",
        "answer": "我要买一个新手表。",
        "answerPy": "Wǒ yào mǎi yí ge xīn shǒubiǎo.",
        "note": "Lượng từ của 手表 là 个.",
        "pair": "要 + V"
      }
    ]
  },
  {
    "n": 3,
    "zh": "钱",
    "py": "qián",
    "pos": "Danh từ",
    "vn": "tiền",
    "hv": "tiền",
    "em": "💵",
    "lesson": 1,
    "ex_zh": "多少钱买的？",
    "ex_py": "Duōshao qián mǎi de?",
    "ex_vn": "Mua hết bao nhiêu tiền?",
    "exList": [
      {
        "zh": "多少钱买的？",
        "py": "Duōshao qián mǎi de?",
        "vn": "Mua hết bao nhiêu tiền?"
      },
      {
        "zh": "我没有钱了。",
        "py": "Wǒ méiyǒu qián le.",
        "vn": "Tôi hết tiền rồi."
      },
      {
        "zh": "这个多少钱一个？",
        "py": "Zhège duōshao qián yí ge?",
        "vn": "Cái này bao nhiêu tiền một cái?"
      }
    ],
    "hanzi": [
      {
        "c": "钱",
        "p": "qián",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "钅(kim) trái → 戋 (tiễn) phải",
        "rad": "钅(kim – kim loại)",
        "mean": "tiền",
        "tip": "Bộ 钅(kim loại) bên trái → tiền xưa được đúc bằng kim loại (đồng, bạc).",
        "cf": "浅 (qiǎn – \"nông, cạn\", bộ 氵)",
        "w": "多少钱 / 有钱 / 花钱"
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
        "zh": "没有钱",
        "py": "méiyǒu qián",
        "vn": "không có tiền"
      }
    ],
    "patterns": [
      {
        "s": "多少 + 钱",
        "m": "Hỏi giá: 这个手表多少钱？"
      },
      {
        "s": "钱 có bộ 钅 (kim loại) — tiền xưa đúc bằng kim loại"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cái đồng hồ này bao nhiêu tiền?",
        "answer": "这个手表多少钱？",
        "answerPy": "Zhège shǒubiǎo duōshao qián?",
        "note": "Khung hỏi giá quen thuộc nhất.",
        "pair": "多少钱？"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm nay tôi không có tiền, mai mua vậy.",
        "answer": "今天我没有钱，明天买吧。",
        "answerPy": "Jīntiān wǒ méiyǒu qián, míngtiān mǎi ba.",
        "note": "Phủ định của 有 là 没有.",
        "pair": "没有 + N"
      }
    ]
  },
  {
    "n": 4,
    "zh": "买",
    "py": "mǎi",
    "pos": "Động từ",
    "vn": "mua",
    "hv": "mãi",
    "em": "🛍️",
    "lesson": 1,
    "ex_zh": "我想买一块新手表。",
    "ex_py": "Wǒ xiǎng mǎi yí kuài xīn shǒubiǎo.",
    "ex_vn": "Tôi muốn mua một chiếc đồng hồ mới.",
    "exList": [
      {
        "zh": "我想买一块新手表。",
        "py": "Wǒ xiǎng mǎi yí kuài xīn shǒubiǎo.",
        "vn": "Tôi muốn mua một chiếc đồng hồ mới."
      },
      {
        "zh": "你在哪儿买的？",
        "py": "Nǐ zài nǎr mǎi de?",
        "vn": "Bạn mua ở đâu vậy?"
      },
      {
        "zh": "这是爸爸买给我的。",
        "py": "Zhè shì bàba mǎi gěi wǒ de.",
        "vn": "Đây là bố mua cho tôi."
      }
    ],
    "hanzi": [
      {
        "c": "买",
        "p": "mǎi",
        "type": "上下结构 · Trên-dưới",
        "st": 6,
        "ord": "𠂉 → 大 (biến thể)",
        "rad": "大 (đại – biến thể)",
        "mean": "mua",
        "tip": "Không có nét sĩ 士 trên đầu — phân biệt với 卖 (bán, có thêm nét trên đầu). Nhớ theo cặp: 买 (mua) ↔ 卖 (bán).",
        "cf": "卖 (mài – \"bán\", thêm nét trên đầu)",
        "w": "买东西 / 买菜 / 买卖"
      }
    ],
    "colloFull": [
      {
        "zh": "买手表",
        "py": "mǎi shǒubiǎo",
        "vn": "mua đồng hồ"
      },
      {
        "zh": "买报纸",
        "py": "mǎi bàozhǐ",
        "vn": "mua báo"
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
        "m": "Mua cái gì: 买报纸"
      },
      {
        "s": "买 (mǎi, mua) — chú ý thanh 3, khác 卖 (mài, bán)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm qua tôi mua một tờ báo.",
        "answer": "昨天我买了一个报纸。",
        "answerPy": "Zuótiān wǒ mǎile yí ge bàozhǐ.",
        "note": "买 + danh từ — mua cái gì.",
        "pair": "……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn muốn mua gì?",
        "answer": "你要买什么？",
        "answerPy": "Nǐ yào mǎi shénme?",
        "note": "Câu có 什么 thì không thêm 吗.",
        "pair": "……什么？"
      }
    ]
  },
  {
    "n": 5,
    "zh": "报纸",
    "py": "bàozhǐ",
    "pos": "Danh từ",
    "vn": "báo, tờ báo",
    "hv": "báo chỉ",
    "em": "📰",
    "lesson": 2,
    "ex_zh": "这是今天早上的报纸吗？",
    "ex_py": "Zhè shì jīntiān zǎoshang de bàozhǐ ma?",
    "ex_vn": "Đây là tờ báo sáng nay phải không?",
    "exList": [
      {
        "zh": "这是今天早上的报纸吗？",
        "py": "Zhè shì jīntiān zǎoshang de bàozhǐ ma?",
        "vn": "Đây là tờ báo sáng nay phải không?"
      },
      {
        "zh": "爸爸每天看报纸。",
        "py": "Bàba měitiān kàn bàozhǐ.",
        "vn": "Bố đọc báo mỗi ngày."
      },
      {
        "zh": "报纸在桌子上。",
        "py": "Bàozhǐ zài zhuōzi shang.",
        "vn": "Tờ báo ở trên bàn."
      }
    ],
    "hanzi": [
      {
        "c": "报",
        "p": "bào",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "扌(thủ) trái → 及 (cập) biến thể phải",
        "rad": "扌(thủ – tay)",
        "mean": "báo cáo; tin tức",
        "tip": "Bộ 扌(tay) → hành động trao/đưa tin bằng tay. 报 dùng trong 报纸 (báo giấy), 报告 (báo cáo).",
        "cf": "服 (fú – \"phục vụ\", bộ 月)",
        "w": "报纸 / 报告 / 日报"
      },
      {
        "c": "纸",
        "p": "zhǐ",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "纟(mịch) trái → 氏 (thị) phải",
        "rad": "纟(mịch – tơ, sợi)",
        "mean": "giấy",
        "tip": "Bộ 纟(tơ) → giấy cổ đại làm từ xơ vải, tơ lụa nghiền ra.",
        "cf": "低 (dī – \"thấp\", bộ 亻)",
        "w": "报纸 / 纸张 / 一张纸"
      }
    ],
    "colloFull": [
      {
        "zh": "买报纸",
        "py": "mǎi bàozhǐ",
        "vn": "mua báo"
      },
      {
        "zh": "看报纸",
        "py": "kàn bàozhǐ",
        "vn": "đọc báo"
      },
      {
        "zh": "今天的报纸",
        "py": "jīntiān de bàozhǐ",
        "vn": "báo hôm nay"
      },
      {
        "zh": "一张报纸",
        "py": "yì zhāng bàozhǐ",
        "vn": "một tờ báo"
      }
    ],
    "patterns": [
      {
        "s": "看 + 报纸",
        "m": "Đọc báo — dùng 看, không dùng 读"
      },
      {
        "s": "một + 张 + 报纸",
        "m": "Lượng từ của 报纸 là 张"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sáng nào bố tôi cũng đọc báo.",
        "answer": "我爸爸每天早上都看报纸。",
        "answerPy": "Wǒ bàba měi tiān zǎoshang dōu kàn bàozhǐ.",
        "note": "Đọc báo dùng 看, không dùng 读.",
        "pair": "每……都……"
      },
      {
        "promptLang": "vi",
        "prompt": "Báo hôm nay ở trên bàn.",
        "answer": "今天的报纸在桌子上。",
        "answerPy": "Jīntiān de bàozhǐ zài zhuōzi shang.",
        "note": "今天的报纸 — báo hôm nay.",
        "pair": "在……上"
      }
    ]
  },
  {
    "n": 6,
    "zh": "昨天",
    "py": "zuótiān",
    "pos": "Danh từ",
    "vn": "hôm qua",
    "hv": "tạc thiên",
    "em": "📅",
    "lesson": 2,
    "ex_zh": "不是，是昨天的。",
    "ex_py": "Bú shì, shì zuótiān de.",
    "ex_vn": "Không phải, là báo ngày hôm qua.",
    "exList": [
      {
        "zh": "不是，是昨天的。",
        "py": "Bú shì, shì zuótiān de.",
        "vn": "Không phải, là báo ngày hôm qua."
      },
      {
        "zh": "昨天我很忙。",
        "py": "Zuótiān wǒ hěn máng.",
        "vn": "Hôm qua tôi rất bận."
      },
      {
        "zh": "昨天的天气比今天冷。",
        "py": "Zuótiān de tiānqì bǐ jīntiān lěng.",
        "vn": "Thời tiết hôm qua lạnh hơn hôm nay."
      }
    ],
    "hanzi": [
      {
        "c": "昨",
        "p": "zuó",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "日 (nhật) trái → 乍 (sạ) phải",
        "rad": "日 (nhật – mặt trời)",
        "mean": "hôm qua",
        "tip": "Bộ 日 (mặt trời/ngày) + 乍 (vừa mới) → ngày vừa mới trôi qua = HÔM QUA.",
        "cf": "作 (zuò – \"làm\", bộ 亻)",
        "w": "昨天 / 昨晚 / 昨日"
      },
      {
        "c": "天",
        "p": "tiān",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "一 → 一 → 丿 → 捺",
        "rad": "大 (đại)",
        "mean": "ngày; trời",
        "tip": "Đã học ở bài trước — nét ngang trên chữ 大 = bầu trời, cũng dùng đếm NGÀY.",
        "cf": "夫 (fū)",
        "w": "昨天 / 今天 / 明天"
      }
    ],
    "colloFull": [
      {
        "zh": "昨天晚上",
        "py": "zuótiān wǎnshang",
        "vn": "tối qua"
      },
      {
        "zh": "昨天早上",
        "py": "zuótiān zǎoshang",
        "vn": "sáng qua"
      },
      {
        "zh": "昨天买的",
        "py": "zuótiān mǎi de",
        "vn": "mua hôm qua"
      },
      {
        "zh": "昨天没去",
        "py": "zuótiān méi qù",
        "vn": "hôm qua không đi"
      }
    ],
    "patterns": [
      {
        "s": "昨天 + Sub + động từ",
        "m": "Việc đã qua — động từ vẫn giữ nguyên hình thức"
      },
      {
        "s": "昨天 · 今天 · 明天 — ba mốc thời gian đi liền một bộ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tối qua tôi không xem tivi.",
        "answer": "昨天晚上我没看电视。",
        "answerPy": "Zuótiān wǎnshang wǒ méi kàn diànshì.",
        "note": "Việc đã qua không xảy ra thì dùng 没.",
        "pair": "没 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Cái đồng hồ này tôi mua hôm qua.",
        "answer": "这个手表是我昨天买的。",
        "answerPy": "Zhège shǒubiǎo shì wǒ zuótiān mǎi de.",
        "note": "Động từ không đổi hình thức theo thời gian.",
        "pair": "是……的"
      }
    ]
  },
  {
    "n": 7,
    "zh": "送",
    "py": "sòng",
    "pos": "Động từ",
    "vn": "đưa, giao, tặng",
    "hv": "tống",
    "em": "🚚",
    "lesson": 2,
    "ex_zh": "是不是送报纸的来了？",
    "ex_py": "Shìbushì sòng bàozhǐ de lái le?",
    "ex_vn": "Có phải người đưa báo đến rồi không?",
    "exList": [
      {
        "zh": "是不是送报纸的来了？",
        "py": "Shìbushì sòng bàozhǐ de lái le?",
        "vn": "Có phải người đưa báo đến rồi không?"
      },
      {
        "zh": "这是他送给我的礼物。",
        "py": "Zhè shì tā sòng gěi wǒ de lǐwù.",
        "vn": "Đây là món quà anh ấy tặng tôi."
      },
      {
        "zh": "谁送你回家？",
        "py": "Shéi sòng nǐ huí jiā?",
        "vn": "Ai đưa bạn về nhà vậy?"
      }
    ],
    "hanzi": [
      {
        "c": "送",
        "p": "sòng",
        "type": "半包围 · Bán bao (辶)",
        "st": 9,
        "ord": "⺈ → 天 → 辶 (viết sau cùng)",
        "rad": "辶 (sước – bước đi)",
        "mean": "đưa, giao, tặng",
        "tip": "Bộ 辶 (đi) → mang một thứ gì đó ĐI đến chỗ người khác = đưa, giao, tặng.",
        "cf": "关 (guān – \"đóng, liên quan\")",
        "w": "送报纸 / 送礼物 / 送人"
      }
    ],
    "colloFull": [
      {
        "zh": "送礼物",
        "py": "sòng lǐwù",
        "vn": "tặng quà"
      },
      {
        "zh": "送给她",
        "py": "sòng gěi tā",
        "vn": "tặng cho cô ấy"
      },
      {
        "zh": "送你回家",
        "py": "sòng nǐ huí jiā",
        "vn": "đưa bạn về nhà"
      },
      {
        "zh": "想送",
        "py": "xiǎng sòng",
        "vn": "muốn tặng"
      }
    ],
    "patterns": [
      {
        "s": "送 + 给 + người",
        "m": "Tặng cho ai: 送给她一个手表"
      },
      {
        "s": "送 vừa là tặng, vừa là đưa tiễn: 送你回家"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sinh nhật vợ tôi, tôi tặng cô ấy một cái đồng hồ.",
        "answer": "我妻子的生日，我送给她一个手表。",
        "answerPy": "Wǒ qīzi de shēngrì, wǒ sònggěi tā yí ge shǒubiǎo.",
        "note": "送给 + người — tặng cho ai.",
        "pair": "送给 + người"
      },
      {
        "promptLang": "vi",
        "prompt": "Muộn rồi, để tôi đưa bạn về nhà.",
        "answer": "很晚了，我送你回家吧。",
        "answerPy": "Hěn wǎn le, wǒ sòng nǐ huí jiā ba.",
        "note": "送 vừa là tặng, vừa là đưa tiễn.",
        "pair": "送 + người + V"
      }
    ]
  },
  {
    "n": 8,
    "zh": "牛奶",
    "py": "niúnǎi",
    "pos": "Danh từ",
    "vn": "sữa (bò)",
    "hv": "ngưu nãi",
    "em": "🥛",
    "lesson": 2,
    "ex_zh": "不是，是送牛奶的。",
    "ex_py": "Bú shì, shì sòng niúnǎi de.",
    "ex_vn": "Không phải, là người giao sữa.",
    "exList": [
      {
        "zh": "不是，是送牛奶的。",
        "py": "Bú shì, shì sòng niúnǎi de.",
        "vn": "Không phải, là người giao sữa."
      },
      {
        "zh": "我每天早上喝牛奶。",
        "py": "Wǒ měitiān zǎoshang hē niúnǎi.",
        "vn": "Mỗi sáng tôi đều uống sữa."
      },
      {
        "zh": "孩子喜欢喝牛奶。",
        "py": "Háizi xǐhuan hē niúnǎi.",
        "vn": "Trẻ con thích uống sữa."
      }
    ],
    "hanzi": [
      {
        "c": "牛",
        "p": "niú",
        "type": "独体字 · Tượng hình",
        "st": 4,
        "ord": "丿 → 一 → 一 → 丨",
        "rad": "牛 (ngưu – con bò)",
        "mean": "con bò/trâu",
        "tip": "Hình vẽ đầu con bò với 2 cái sừng cách điệu → \"BÒ\".",
        "cf": "午 (wǔ – \"buổi trưa\", thiếu 1 nét)",
        "w": "牛奶 / 牛肉 / 牛年"
      },
      {
        "c": "奶",
        "p": "nǎi",
        "type": "左右结构 · Trái-phải",
        "st": 5,
        "ord": "女 (nữ) trái → 乃 (nãi) phải",
        "rad": "女 (nữ – phụ nữ)",
        "mean": "sữa; bà, mẹ",
        "tip": "Bộ 女 (người mẹ) → liên tưởng người mẹ cho con bú = SỮA.",
        "cf": "奴 (nú – \"nô lệ\", phần phải khác)",
        "w": "牛奶 / 奶奶 / 喝奶"
      }
    ],
    "colloFull": [
      {
        "zh": "买牛奶",
        "py": "mǎi niúnǎi",
        "vn": "mua sữa"
      },
      {
        "zh": "喝牛奶",
        "py": "hē niúnǎi",
        "vn": "uống sữa"
      },
      {
        "zh": "一些牛奶",
        "py": "yìxiē niúnǎi",
        "vn": "một ít sữa"
      },
      {
        "zh": "热牛奶",
        "py": "rè niúnǎi",
        "vn": "sữa nóng"
      }
    ],
    "patterns": [
      {
        "s": "买 / 喝 + 牛奶",
        "m": "Mua sữa, uống sữa"
      },
      {
        "s": "牛 + 奶",
        "m": "Sữa (奶) của con bò (牛)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sáng nào tôi cũng uống một cốc sữa.",
        "answer": "我每天早上都喝一杯牛奶。",
        "answerPy": "Wǒ měi tiān zǎoshang dōu hē yì bēi niúnǎi.",
        "note": "牛 + 奶 — sữa của con bò.",
        "pair": "每……都……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn đi mua một ít sữa nhé.",
        "answer": "你去买一些牛奶吧。",
        "answerPy": "Nǐ qù mǎi yìxiē niúnǎi ba.",
        "note": "一些牛奶 — một ít sữa.",
        "pair": "……吧"
      }
    ]
  },
  {
    "n": 9,
    "zh": "谁",
    "py": "shéi",
    "pos": "Đại từ",
    "vn": "ai",
    "hv": "thùy",
    "em": "❓",
    "lesson": 3,
    "ex_zh": "这是谁的房间？",
    "ex_py": "Zhè shì shéi de fángjiān?",
    "ex_vn": "Đây là phòng của ai vậy?",
    "exList": [
      {
        "zh": "这是谁的房间？",
        "py": "Zhè shì shéi de fángjiān?",
        "vn": "Đây là phòng của ai vậy?"
      },
      {
        "zh": "刚才是谁来了？",
        "py": "Gāngcái shì shéi lái le?",
        "vn": "Vừa nãy là ai đến vậy?"
      },
      {
        "zh": "你在跟谁说话？",
        "py": "Nǐ zài gēn shéi shuōhuà?",
        "vn": "Bạn đang nói chuyện với ai vậy?"
      }
    ],
    "hanzi": [
      {
        "c": "谁",
        "p": "shéi",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "讠(ngôn) trái → 隹 (chuy) phải",
        "rad": "讠(ngôn – lời nói)",
        "mean": "ai",
        "tip": "Bộ 讠(lời nói) + 隹 (chim) → cất lời hỏi xem AI đang ở đó.",
        "cf": "难 (nán – \"khó\", cùng phần phải)",
        "w": "谁的 / 是谁 / 谁知道"
      }
    ],
    "colloFull": [
      {
        "zh": "是谁",
        "py": "shì shéi",
        "vn": "là ai"
      },
      {
        "zh": "谁的",
        "py": "shéi de",
        "vn": "của ai"
      },
      {
        "zh": "送给谁",
        "py": "sòng gěi shéi",
        "vn": "tặng cho ai"
      },
      {
        "zh": "谁买的",
        "py": "shéi mǎi de",
        "vn": "ai mua"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 是 + 谁？",
        "m": "Hỏi người nào: 他是谁？"
      },
      {
        "s": "Câu đã có 谁 thì KHÔNG thêm 吗"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cái đồng hồ này là của ai?",
        "answer": "这个手表是谁的？",
        "answerPy": "Zhège shǒubiǎo shì shéi de?",
        "note": "Câu đã có 谁 thì không thêm 吗.",
        "pair": "……是谁的？"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn muốn tặng cho ai?",
        "answer": "你要送给谁？",
        "answerPy": "Nǐ yào sònggěi shéi?",
        "note": "送给谁 — tặng cho ai.",
        "pair": "送给谁？"
      }
    ]
  },
  {
    "n": 10,
    "zh": "房间",
    "py": "fángjiān",
    "pos": "Danh từ",
    "vn": "phòng",
    "hv": "phòng gian",
    "em": "🚪",
    "lesson": 3,
    "ex_zh": "这是谁的房间？",
    "ex_py": "Zhè shì shéi de fángjiān?",
    "ex_vn": "Đây là phòng của ai vậy?",
    "exList": [
      {
        "zh": "这是谁的房间？",
        "py": "Zhè shì shéi de fángjiān?",
        "vn": "Đây là phòng của ai vậy?"
      },
      {
        "zh": "我的房间不大。",
        "py": "Wǒ de fángjiān bú dà.",
        "vn": "Phòng của tôi không lớn."
      },
      {
        "zh": "房间里有一张床。",
        "py": "Fángjiān lǐ yǒu yì zhāng chuáng.",
        "vn": "Trong phòng có một cái giường."
      }
    ],
    "hanzi": [
      {
        "c": "房",
        "p": "fáng",
        "type": "半包围 · Bán bao (户)",
        "st": 8,
        "ord": "户 (hộ) → 方 (phương) bên trong",
        "rad": "户 (hộ – cửa nhà)",
        "mean": "phòng, nhà",
        "tip": "Bộ 户 (cửa một cánh) → không gian có cửa riêng = PHÒNG.",
        "cf": "防 (fáng – \"phòng ngừa\", bộ 阝)",
        "w": "房间 / 厨房 / 房子"
      },
      {
        "c": "间",
        "p": "jiān",
        "type": "半包围 · Bán bao (门)",
        "st": 7,
        "ord": "门 (môn) bao ngoài → 日 bên trong",
        "rad": "门 (môn – cửa)",
        "mean": "khoảng, giữa",
        "tip": "Đã học ở bài trước — ánh nắng 日 lọt qua khe cửa 门 → khoảng không gian ở giữa.",
        "cf": "问 (wèn – thay 日 bằng 口)",
        "w": "房间 / 时间 / 中间"
      }
    ],
    "colloFull": [
      {
        "zh": "我的房间",
        "py": "wǒ de fángjiān",
        "vn": "phòng của tôi"
      },
      {
        "zh": "房间里",
        "py": "fángjiān li",
        "vn": "trong phòng"
      },
      {
        "zh": "一个房间",
        "py": "yí gè fángjiān",
        "vn": "một căn phòng"
      },
      {
        "zh": "漂亮的房间",
        "py": "piàoliang de fángjiān",
        "vn": "căn phòng đẹp"
      }
    ],
    "patterns": [
      {
        "s": "房间 + 里",
        "m": "Trong phòng — 里 đứng sau danh từ"
      },
      {
        "s": "房 + 间",
        "m": "Gian (间) nhà (房)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Phòng con gái tôi rất đẹp.",
        "answer": "我女儿的房间很漂亮。",
        "answerPy": "Wǒ nǚ'ér de fángjiān hěn piàoliang.",
        "note": "……的房间 — phòng của ai.",
        "pair": "很 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Trong phòng có một cái bàn và bốn cái ghế.",
        "answer": "房间里有一个桌子和四个椅子。",
        "answerPy": "Fángjiān li yǒu yí ge zhuōzi hé sì ge yǐzi.",
        "note": "房间里 — trong phòng.",
        "pair": "nơi chốn + 有 + N"
      }
    ]
  },
  {
    "n": 11,
    "zh": "丈夫",
    "py": "zhàngfu",
    "pos": "Danh từ",
    "vn": "chồng",
    "hv": "trượng phu",
    "em": "🤵",
    "lesson": 3,
    "ex_zh": "这是我和我丈夫的。",
    "ex_py": "Zhè shì wǒ hé wǒ zhàngfu de.",
    "ex_vn": "Đây là phòng của tôi và chồng tôi.",
    "exList": [
      {
        "zh": "这是我和我丈夫的。",
        "py": "Zhè shì wǒ hé wǒ zhàngfu de.",
        "vn": "Đây là phòng của tôi và chồng tôi."
      },
      {
        "zh": "她丈夫是医生。",
        "py": "Tā zhàngfu shì yīshēng.",
        "vn": "Chồng cô ấy là bác sĩ."
      },
      {
        "zh": "我丈夫喜欢运动。",
        "py": "Wǒ zhàngfu xǐhuan yùndòng.",
        "vn": "Chồng tôi thích vận động."
      }
    ],
    "hanzi": [
      {
        "c": "丈",
        "p": "zhàng",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "一 → 丿 → 捺",
        "rad": "一 (nhất)",
        "mean": "trượng (đơn vị đo); người đàn ông",
        "tip": "Ban đầu chỉ đơn vị đo chiều dài (1 trượng ≈ chiều cao người lớn), sau chỉ người đàn ông trưởng thành.",
        "cf": "大 (dà – \"to lớn\")",
        "w": "丈夫 / 岳丈"
      },
      {
        "c": "夫",
        "p": "fū",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "一 → 一 → 丿 → 捺",
        "rad": "大 (đại)",
        "mean": "chồng; người đàn ông",
        "tip": "Hình người 大 cài thêm một trâm cài đầu (một nét ngang) → người đàn ông đã trưởng thành, có gia đình.",
        "cf": "天 (tiān – nét ngang ở vị trí khác)",
        "w": "丈夫 / 夫妻 / 农夫"
      }
    ],
    "colloFull": [
      {
        "zh": "我丈夫",
        "py": "wǒ zhàngfu",
        "vn": "chồng tôi"
      },
      {
        "zh": "她的丈夫",
        "py": "tā de zhàngfu",
        "vn": "chồng cô ấy"
      },
      {
        "zh": "丈夫的手表",
        "py": "zhàngfu de shǒubiǎo",
        "vn": "đồng hồ của chồng"
      },
      {
        "zh": "丈夫送的",
        "py": "zhàngfu sòng de",
        "vn": "chồng tặng"
      }
    ],
    "patterns": [
      {
        "s": "ai + 丈夫",
        "m": "Chồng của ai — người thân hay bỏ 的"
      },
      {
        "s": "丈夫 (chồng) ↔ 妻子 (vợ)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chồng tôi làm việc ở bệnh viện.",
        "answer": "我丈夫在医院工作。",
        "answerPy": "Wǒ zhàngfu zài yīyuàn gōngzuò.",
        "note": "Nơi chốn đứng TRƯỚC động từ.",
        "pair": "在……工作"
      },
      {
        "promptLang": "vi",
        "prompt": "Cái đồng hồ này là chồng cô ấy mua hôm qua.",
        "answer": "这个手表是她丈夫昨天买的。",
        "answerPy": "Zhège shǒubiǎo shì tā zhàngfu zuótiān mǎi de.",
        "note": "丈夫 ↔ 妻子 — chồng và vợ.",
        "pair": "是……的"
      }
    ]
  },
  {
    "n": 12,
    "zh": "旁边",
    "py": "pángbiān",
    "pos": "Danh từ",
    "vn": "bên cạnh",
    "hv": "bàng biên",
    "em": "↔️",
    "lesson": 3,
    "ex_zh": "旁边那个小的房间是我女儿的。",
    "ex_py": "Pángbiān nàge xiǎo de fángjiān shì wǒ nǚ'ér de.",
    "ex_vn": "Căn phòng nhỏ bên cạnh là của con gái tôi.",
    "exList": [
      {
        "zh": "旁边那个小的房间是我女儿的。",
        "py": "Pángbiān nàge xiǎo de fángjiān shì wǒ nǚ'ér de.",
        "vn": "Căn phòng nhỏ bên cạnh là của con gái tôi."
      },
      {
        "zh": "我家旁边有一个商店。",
        "py": "Wǒ jiā pángbiān yǒu yí ge shāngdiàn.",
        "vn": "Cạnh nhà tôi có một cửa hàng."
      },
      {
        "zh": "你可以坐在我旁边。",
        "py": "Nǐ kěyǐ zuò zài wǒ pángbiān.",
        "vn": "Bạn có thể ngồi cạnh tôi."
      }
    ],
    "hanzi": [
      {
        "c": "旁",
        "p": "páng",
        "type": "上下结构 · Trên-dưới",
        "st": 10,
        "ord": "亠 → 冖 → 方 (phương)",
        "rad": "方 (phương – phương hướng)",
        "mean": "bên cạnh",
        "tip": "Liên quan tới bộ 方 (phương hướng) → chỉ vị trí kế bên một hướng nào đó.",
        "cf": "旅 (lǚ – \"du lịch\")",
        "w": "旁边 / 两旁 / 一旁"
      },
      {
        "c": "边",
        "p": "biān",
        "type": "半包围 · Bán bao (辶)",
        "st": 5,
        "ord": "力 (biến thể) → 辶",
        "rad": "辶 (sước – đi)",
        "mean": "bên, cạnh",
        "tip": "Bộ 辶 (đi dọc theo) → đi men theo mép, rìa của vật gì đó = BÊN, CẠNH.",
        "cf": "力 (lì – \"sức lực\")",
        "w": "旁边 / 左边 / 右边"
      }
    ],
    "colloFull": [
      {
        "zh": "我旁边",
        "py": "wǒ pángbiān",
        "vn": "bên cạnh tôi"
      },
      {
        "zh": "房间旁边",
        "py": "fángjiān pángbiān",
        "vn": "bên cạnh phòng"
      },
      {
        "zh": "在旁边",
        "py": "zài pángbiān",
        "vn": "ở bên cạnh"
      },
      {
        "zh": "旁边有",
        "py": "pángbiān yǒu",
        "vn": "bên cạnh có"
      }
    ],
    "patterns": [
      {
        "s": "danh từ + 旁边",
        "m": "Bên cạnh cái gì: 房间旁边"
      },
      {
        "s": "旁边 (ngay cạnh) gần hơn 前面 · 后面"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bên cạnh phòng tôi là phòng của con gái tôi.",
        "answer": "我房间旁边是我女儿的房间。",
        "answerPy": "Wǒ fángjiān pángbiān shì wǒ nǚ'ér de fángjiān.",
        "note": "旁边 là ngay cạnh, gần hơn 前面 · 后面.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bên cạnh bàn có hai cái ghế mới.",
        "answer": "桌子旁边有两个新椅子。",
        "answerPy": "Zhuōzi pángbiān yǒu liǎng ge xīn yǐzi.",
        "note": "danh từ + 旁边 — bên cạnh cái gì.",
        "pair": "nơi chốn + 有 + N"
      }
    ]
  },
  {
    "n": 13,
    "zh": "女儿",
    "py": "nǚ'ér",
    "pos": "Danh từ",
    "vn": "con gái",
    "hv": "nữ nhi",
    "em": "👧",
    "lesson": 3,
    "ex_zh": "粉色是我女儿最喜欢的颜色。",
    "ex_py": "Fěnsè shì wǒ nǚ'ér zuì xǐhuan de yánsè.",
    "ex_vn": "Màu hồng là màu con gái tôi thích nhất.",
    "exList": [
      {
        "zh": "粉色是我女儿最喜欢的颜色。",
        "py": "Fěnsè shì wǒ nǚ'ér zuì xǐhuan de yánsè.",
        "vn": "Màu hồng là màu con gái tôi thích nhất."
      },
      {
        "zh": "我女儿今年五岁。",
        "py": "Wǒ nǚ'ér jīnnián wǔ suì.",
        "vn": "Con gái tôi năm nay 5 tuổi."
      },
      {
        "zh": "她是我的女儿。",
        "py": "Tā shì wǒ de nǚ'ér.",
        "vn": "Cô bé đó là con gái tôi."
      }
    ],
    "hanzi": [
      {
        "c": "女",
        "p": "nǚ",
        "type": "独体字 · Tượng hình",
        "st": 3,
        "ord": "撇点 → 撇 → 横",
        "rad": "女 (nữ – tự thành bộ)",
        "mean": "nữ, con gái",
        "tip": "Hình người phụ nữ ngồi khoanh tay cách điệu → \"NỮ\".",
        "cf": "安 (ān – thêm bộ 宀 trên đầu)",
        "w": "女儿 / 女人 / 女生"
      },
      {
        "c": "儿",
        "p": "ér",
        "type": "独体字 · Chữ đơn",
        "st": 2,
        "ord": "丿 → 乚",
        "rad": "儿 (nhi – tự thành bộ)",
        "mean": "con, trẻ em",
        "tip": "Hình đứa trẻ với đôi chân đang co lại → \"CON, TRẺ EM\". Kết hợp 女+儿 = con gái.",
        "cf": "几 (jǐ – \"mấy\", khác nét)",
        "w": "女儿 / 儿子 / 儿童"
      }
    ],
    "colloFull": [
      {
        "zh": "我女儿",
        "py": "wǒ nǚ'ér",
        "vn": "con gái tôi"
      },
      {
        "zh": "她的女儿",
        "py": "tā de nǚ'ér",
        "vn": "con gái của cô ấy"
      },
      {
        "zh": "有女儿",
        "py": "yǒu nǚ'ér",
        "vn": "có con gái"
      },
      {
        "zh": "女儿的房间",
        "py": "nǚ'ér de fángjiān",
        "vn": "phòng của con gái"
      }
    ],
    "patterns": [
      {
        "s": "người + 女儿",
        "m": "Con gái của ai"
      },
      {
        "s": "女 + 儿",
        "m": "Đứa con (儿) là nữ (女)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Con gái tôi năm nay mười tuổi.",
        "answer": "我女儿今年十岁。",
        "answerPy": "Wǒ nǚ'ér jīnnián shí suì.",
        "note": "女 + 儿 — đứa con là nữ.",
        "pair": "……岁"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi muốn mua cho con gái một cái đồng hồ đẹp.",
        "answer": "我要给女儿买一个漂亮的手表。",
        "answerPy": "Wǒ yào gěi nǚ'ér mǎi yí ge piàoliang de shǒubiǎo.",
        "note": "给 + người + động từ.",
        "pair": "给……买"
      }
    ]
  },
  {
    "n": 14,
    "zh": "漂亮",
    "py": "piàoliang",
    "pos": "Tính từ",
    "vn": "đẹp",
    "hv": "phiêu lượng",
    "em": "✨",
    "lesson": 3,
    "ex_zh": "你女儿的房间真漂亮，都是粉色的。",
    "ex_py": "Nǐ nǚ'ér de fángjiān zhēn piàoliang, dōu shì fěnsè de.",
    "ex_vn": "Phòng con gái bạn đẹp thật đấy, toàn là màu hồng.",
    "exList": [
      {
        "zh": "你女儿的房间真漂亮，都是粉色的。",
        "py": "Nǐ nǚ'ér de fángjiān zhēn piàoliang, dōu shì fěnsè de.",
        "vn": "Phòng con gái bạn đẹp thật đấy, toàn là màu hồng."
      },
      {
        "zh": "这件衣服很漂亮。",
        "py": "Zhè jiàn yīfu hěn piàoliang.",
        "vn": "Chiếc áo này rất đẹp."
      },
      {
        "zh": "她长得很漂亮。",
        "py": "Tā zhǎng de hěn piàoliang.",
        "vn": "Cô ấy trông rất xinh đẹp."
      }
    ],
    "hanzi": [
      {
        "c": "漂",
        "p": "piào",
        "type": "左右结构 · Trái-phải",
        "st": 14,
        "ord": "氵(thủy) trái → 票 (phiếu) phải",
        "rad": "氵(thủy – nước)",
        "mean": "trôi nổi; đẹp",
        "tip": "Bộ 氵(nước) → nghĩa gốc \"trôi nổi trên nước\", mượn âm ghép 漂亮 chỉ vẻ ĐẸP nổi bật, sáng sủa.",
        "cf": "飘 (piāo – \"bay phất phơ\")",
        "w": "漂亮 / 漂浮"
      },
      {
        "c": "亮",
        "p": "liàng",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "亠 → 冖 → 几",
        "rad": "亠 (đầu nắp)",
        "mean": "sáng, sáng đẹp",
        "tip": "Hình ánh sáng phát ra từ trên cao → \"SÁNG\". 漂 + 亮 = sáng đẹp, nổi bật.",
        "cf": "京 (jīng – \"kinh đô\", phần dưới khác)",
        "w": "漂亮 / 明亮 / 天亮"
      }
    ],
    "colloFull": [
      {
        "zh": "很漂亮",
        "py": "hěn piàoliang",
        "vn": "rất đẹp"
      },
      {
        "zh": "不漂亮",
        "py": "bú piàoliang",
        "vn": "không đẹp"
      },
      {
        "zh": "漂亮的房间",
        "py": "piàoliang de fángjiān",
        "vn": "căn phòng đẹp"
      },
      {
        "zh": "最漂亮",
        "py": "zuì piàoliang",
        "vn": "đẹp nhất"
      }
    ],
    "patterns": [
      {
        "s": "很 / 最 + 漂亮",
        "m": "Rất đẹp, đẹp nhất"
      },
      {
        "s": "漂亮 nói về người và đồ vật; 好看 nói được cả phim và sách"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cái đồng hồ này đẹp thật!",
        "answer": "这个手表真漂亮！",
        "answerPy": "Zhège shǒubiǎo zhēn piàoliang!",
        "note": "真 dùng cho câu cảm thán.",
        "pair": "真 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Trong mấy cái này, cái nào đẹp nhất?",
        "answer": "这些里面，哪个最漂亮？",
        "answerPy": "Zhèxiē lǐmiàn, nǎge zuì piàoliang?",
        "note": "最 là mức cao nhất, không thêm 很.",
        "pair": "最 + Adj"
      }
    ]
  },
  {
    "n": 15,
    "zh": "颜色",
    "py": "yánsè",
    "pos": "Danh từ",
    "vn": "màu sắc",
    "hv": "nhan sắc",
    "em": "🎨",
    "lesson": 3,
    "ex_zh": "粉色是我女儿最喜欢的颜色。",
    "ex_py": "Fěnsè shì wǒ nǚ'ér zuì xǐhuan de yánsè.",
    "ex_vn": "Màu hồng là màu con gái tôi thích nhất.",
    "exList": [
      {
        "zh": "粉色是我女儿最喜欢的颜色。",
        "py": "Fěnsè shì wǒ nǚ'ér zuì xǐhuan de yánsè.",
        "vn": "Màu hồng là màu con gái tôi thích nhất."
      },
      {
        "zh": "你喜欢什么颜色？",
        "py": "Nǐ xǐhuan shénme yánsè?",
        "vn": "Bạn thích màu gì?"
      },
      {
        "zh": "这件衣服的颜色很好看。",
        "py": "Zhè jiàn yīfu de yánsè hěn hǎokàn.",
        "vn": "Màu của chiếc áo này rất đẹp."
      }
    ],
    "hanzi": [
      {
        "c": "颜",
        "p": "yán",
        "type": "左右结构 · Trái-phải",
        "st": 15,
        "ord": "彦 (ngạn) trái → 页 (hiệt) phải",
        "rad": "页 (hiệt – đầu, trang)",
        "mean": "sắc mặt; màu",
        "tip": "Bộ 页 (đầu người) → liên quan tới sắc mặt, diện mạo, dần mở rộng nghĩa thành MÀU SẮC nói chung.",
        "cf": "颁 (bān – \"ban bố\")",
        "w": "颜色 / 颜面"
      },
      {
        "c": "色",
        "p": "sè",
        "type": "上下结构 · Trên-dưới",
        "st": 6,
        "ord": "⺈ → 巴 (ba)",
        "rad": "色 (sắc – tự thành bộ)",
        "mean": "màu sắc",
        "tip": "Chữ 色 tự thành bộ, xuất hiện trong hầu hết các từ chỉ MÀU: 红色, 粉色, 颜色.",
        "cf": "邑 (yì – \"ấp, làng\")",
        "w": "颜色 / 红色 / 粉色"
      }
    ],
    "colloFull": [
      {
        "zh": "什么颜色",
        "py": "shénme yánsè",
        "vn": "màu gì"
      },
      {
        "zh": "这个颜色",
        "py": "zhège yánsè",
        "vn": "màu này"
      },
      {
        "zh": "喜欢的颜色",
        "py": "xǐhuan de yánsè",
        "vn": "màu yêu thích"
      },
      {
        "zh": "漂亮的颜色",
        "py": "piàoliang de yánsè",
        "vn": "màu đẹp"
      }
    ],
    "patterns": [
      {
        "s": "什么 + 颜色？",
        "m": "Màu gì: 你喜欢什么颜色？"
      },
      {
        "s": "颜 + 色",
        "m": "Sắc (色) diện (颜) — hai chữ cùng nghĩa ghép lại"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn thích màu gì?",
        "answer": "你喜欢什么颜色？",
        "answerPy": "Nǐ xǐhuan shénme yánsè?",
        "note": "Câu đã có 什么 thì không thêm 吗.",
        "pair": "……什么？"
      },
      {
        "promptLang": "vi",
        "prompt": "Màu này rất đẹp, tôi muốn mua cái này.",
        "answer": "这个颜色很漂亮，我要买这个。",
        "answerPy": "Zhège yánsè hěn piàoliang, wǒ yào mǎi zhège.",
        "note": "颜 + 色 — hai chữ cùng nghĩa ghép lại.",
        "pair": "要 + V"
      }
    ]
  }
];

const wuData = [
  {img:'⌚',label:'手表',py:'shǒubiǎo',letter:'A'},
  {img:'📰',label:'报纸',py:'bàozhǐ',letter:'B'},
  {img:'🥛',label:'牛奶',py:'niúnǎi',letter:'C'},
  {img:'👧',label:'女儿',py:'nǚ\'ér',letter:'D'},
  {img:'🎨',label:'颜色',py:'yánsè',letter:'E'},
  {img:'🚪',label:'房间',py:'fángjiān',letter:'F'},
];

var dialogData = [
  {scene:'在房间 · Trong phòng',
   preQuiz:[
     {q:'那块手表是谁的？',opts:['说话人自己的','他爸爸的','他妈妈的'],ans:1,py:'Nà kuài shǒubiǎo shì shéi de?',vn:'Chiếc đồng hồ đó là của ai?',optsPy:['Shuōhuà rén zìjǐ de','Tā bàba de','Tā māma de'],optsVn:['của chính người nói','của bố anh ấy','của mẹ anh ấy']},
     {q:'手表花了多少钱？',opts:['300多块','3000多块','30块'],ans:1,py:'Shǒubiǎo huā le duōshao qián?',vn:'Chiếc đồng hồ mua hết bao nhiêu tiền?',optsPy:['300 duō kuài','3000 duō kuài','30 kuài'],optsVn:['hơn 300 tệ','hơn 3000 tệ','30 tệ']},
   ],
   lines:[
     {sp:0,zh:'这块手表是你的吗？',py:'Zhè kuài shǒubiǎo shì nǐ de ma?',vn:'Chiếc đồng hồ đeo tay này có phải của bạn không?'},
     {sp:1,zh:'不是我的，是我爸爸的。',py:'Bú shì wǒ de, shì wǒ bàba de.',vn:'Không phải của tôi, là của bố tôi đấy.'},
     {sp:0,zh:'多少钱买的？',py:'Duōshao qián mǎi de?',vn:'Mua hết bao nhiêu tiền thế?'},
     {sp:1,zh:'3000多块。',py:'Sānqiān duō kuài.',vn:'Hơn 3000 tệ.'},
   ]},
  {scene:'在家里 · Ở nhà',
   preQuiz:[
     {q:'那份报纸是今天的还是昨天的？',opts:['今天的','昨天的','前天的'],ans:1,py:'Nà fèn bàozhǐ shì jīntiān de háishi zuótiān de?',vn:'Tờ báo đó là của hôm nay hay hôm qua?',optsPy:['Jīntiān de','Zuótiān de','Qiántiān de'],optsVn:['của hôm nay','của hôm qua','của hôm kia']},
     {q:'来敲门的是谁？',opts:['送报纸的','送牛奶的','邻居'],ans:1,py:'Lái qiāo mén de shì shéi?',vn:'Ai đến gõ cửa?',optsPy:['Sòng bàozhǐ de','Sòng niúnǎi de','Línjū'],optsVn:['người đưa báo','người giao sữa','hàng xóm']},
   ],
   lines:[
     {sp:0,zh:'这是今天早上的报纸吗？',py:'Zhè shì jīntiān zǎoshang de bàozhǐ ma?',vn:'Đây là tờ báo sáng nay phải không?'},
     {sp:1,zh:'不是，是昨天的。',py:'Bú shì, shì zuótiān de.',vn:'Không phải, là báo ngày hôm qua.'},
     {sp:0,zh:'你听，是不是送报纸的来了？',py:'Nǐ tīng, shìbushì sòng bàozhǐ de lái le?',vn:'Bạn nghe xem, có phải người đưa báo đến rồi không?'},
     {sp:1,zh:'我看一下。不是，是送牛奶的。',py:'Wǒ kàn yíxià. Bú shì, shì sòng niúnǎi de.',vn:'Để tôi xem một chút. Không phải, là người giao sữa.'},
   ]},
  {scene:'在家里 · Ở nhà',
   preQuiz:[
     {q:'旁边那间小房间是谁的？',opts:['女儿的','儿子的','客人的'],ans:0,py:'Pángbiān nà jiān xiǎo fángjiān shì shéi de?',vn:'Căn phòng nhỏ bên cạnh là của ai?',optsPy:['Nǚ’ér de','Érzi de','Kèrén de'],optsVn:['của con gái','của con trai','của khách']},
     {q:'女儿的房间是什么颜色的？',opts:['粉色','白色','蓝色'],ans:0,py:'Nǚ’ér de fángjiān shì shénme yánsè de?',vn:'Phòng của con gái màu gì?',optsPy:['Fěnsè','Báisè','Lánsè'],optsVn:['màu hồng','màu trắng','màu xanh lam']},
     {q:'为什么女儿的房间都是粉色的？',opts:['因为那是她最喜欢的颜色','因为便宜','因为妈妈喜欢'],ans:0,py:'Wèi shénme nǚ’ér de fángjiān dōu shì fěnsè de?',vn:'Vì sao phòng con gái toàn màu hồng?',optsPy:['Yīnwèi nà shì tā zuì xǐhuan de yánsè','Yīnwèi piányi','Yīnwèi māma xǐhuan'],optsVn:['vì đó là màu cô bé thích nhất','vì rẻ','vì mẹ thích']},
   ],
   lines:[
     {sp:0,zh:'这是谁的房间？',py:'Zhè shì shéi de fángjiān?',vn:'Đây là phòng của ai vậy?'},
     {sp:1,zh:'这是我和我丈夫的。旁边那个小的房间是我女儿的。',py:'Zhè shì wǒ hé wǒ zhàngfu de. Pángbiān nàge xiǎo de fángjiān shì wǒ nǚ\'ér de.',vn:'Đây là phòng của tôi và chồng tôi. Căn phòng nhỏ bên cạnh là của con gái tôi.'},
     {sp:0,zh:'你女儿的房间真漂亮，都是粉色的。',py:'Nǐ nǚ\'ér de fángjiān zhēn piàoliang, dōu shì fěnsè de.',vn:'Phòng con gái bạn đẹp thật đấy, toàn là màu hồng thôi.'},
     {sp:1,zh:'是啊，粉色是我女儿最喜欢的颜色。',py:'Shì a, fěnsè shì wǒ nǚ\'ér zuì xǐhuan de yánsè.',vn:'Đúng vậy, màu hồng là màu sắc con gái tôi thích nhất.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 1 · GHÉP TỪ (Collocation) — ghép hai nửa thành cụm dùng được ngay
// Không copy câu bài khoá — chỉ ghép CỤM TỪ để phản xạ collocation.
// ══════════════════════════════════════════
var matchData = [
  {left:'送',right:'牛奶'},
  {left:'这块手表',right:'多少钱？'},
  {left:'这是谁',right:'的房间？'},
  {left:'我丈夫坐在',right:'我旁边'},
  {left:'这些水果是',right:'今天早上买的'},
  {left:'你看一下',right:'这个颜色'},
];

// ══════════════════════════════════════════
// PHẦN 2 · NGHE — tình huống MỚI: đi chợ mua đồng hồ, hỏi giá, hỏi màu.
// Ôn lại 新/几/觉得 (Bài 1).
// ══════════════════════════════════════════
var listenData = {
  type: 'workbook',
  audio: '/audio/bai-3/listen-full.mp3',
  dictation: [
    {num:1, lines:[
      {pre:'这块手表不是她的，', blank:'是她丈夫的', post:'。', py:'Zhè kuài shǒubiǎo bú shì tā de, shì tā zhàngfu de.', vn:'Chiếc đồng hồ này không phải của cô ấy, mà là của chồng cô ấy.'},
    ]},
    {num:2, lines:[
      {pre:'他每天早上都要', blank:'喝茶、看报纸', post:'。', py:'Tā měitiān zǎoshang dōu yào hē chá, kàn bàozhǐ.', vn:'Anh ấy sáng nào cũng uống trà, đọc báo.'},
    ]},
    {num:3, lines:[
      {pre:'你女儿的房间真漂亮，', blank:'颜色也好看', post:'。', py:'Nǐ nǚ\'ér de fángjiān zhēn piàoliang, yánsè yě hǎokàn.', vn:'Phòng của con gái bạn thật đẹp, màu sắc cũng đẹp.'},
    ]},
    {num:4, lines:[
      {pre:'送牛奶的来了，', blank:'你去开门吧', post:'。', py:'Sòng niúnǎi de lái le, nǐ qù kāimén ba.', vn:'Người giao sữa đến rồi, bạn ra mở cửa đi.'},
    ]},
    {num:5, lines:[
      {pre:'旁边那个大点儿的杯子', blank:'是我的', post:'。', py:'Pángbiān nàge dà diǎnr de bēizi shì wǒ de.', vn:'Cái cốc to hơn ở bên cạnh là của tôi.'},
    ]},
    {num:6, lines:[
      {speaker:'男', pre:'今天早上', blank:'送牛奶的来了吗', post:'？', py:'Jīntiān zǎoshang sòng niúnǎi de lái le ma?', vn:'Sáng nay người giao sữa đến chưa?'},
      {speaker:'女', pre:'我不知道，', blank:'你看看外边有没有牛奶', post:'。', py:'Wǒ bù zhīdào, nǐ kànkan wàibian yǒu méiyǒu niúnǎi.', vn:'Tôi không biết, bạn xem bên ngoài có sữa không.'},
    ]},
    {num:7, lines:[
      {speaker:'女', pre:'今天的报纸', blank:'在哪儿', post:'？', py:'Jīntiān de bàozhǐ zài nǎr?', vn:'Báo hôm nay ở đâu?'},
      {speaker:'男', pre:'', blank:'在电脑旁边', post:'。', py:'Zài diànnǎo pángbiān.', vn:'Ở cạnh máy tính.'},
    ]},
    {num:8, lines:[
      {speaker:'女', pre:'这个房间', blank:'真漂亮', post:'！', py:'Zhège fángjiān zhēn piàoliang!', vn:'Phòng này đẹp thật đấy!'},
      {speaker:'男', pre:'这是我女儿的房间，', blank:'旁边的是我儿子的', post:'。', py:'Zhè shì wǒ nǚ\'ér de fángjiān, pángbiān de shì wǒ érzi de.', vn:'Đây là phòng của con gái tôi, bên cạnh là của con trai tôi.'},
    ]},
    {num:9, lines:[
      {speaker:'女', pre:'你喜欢', blank:'哪件衣服', post:'？', py:'Nǐ xǐhuan nǎ jiàn yīfu?', vn:'Bạn thích cái áo nào?'},
      {speaker:'男', pre:'我喜欢', blank:'白色的', post:'。', py:'Wǒ xǐhuan báisè de.', vn:'Tôi thích cái màu trắng.'},
    ]},
    {num:10, lines:[
      {speaker:'女', pre:'哪本书', blank:'是你的', post:'？', py:'Nǎ běn shū shì nǐ de?', vn:'Quyển sách nào là của bạn?'},
      {speaker:'男', pre:'这几本书', blank:'都是我的', post:'。', py:'Zhè jǐ běn shū dōu shì wǒ de.', vn:'Mấy quyển sách này đều là của tôi.'},
    ]},
  ],
  mc: [
    {num:11, options:['左边的','旁边的','右边的'], ans:0,
     explain:'女：你最喜欢哪块手表？男：我最喜欢左边的。问：男的最喜欢哪块手表？ → 左边的。'},
    {num:12, options:['昨天的','今天的','明天的'], ans:1,
     explain:'女：今天的报纸在桌子上，你看吧。男：好，我知道了。问：桌子上的报纸是哪天的？ → 今天的。'},
    {num:13, options:['送饭的','送牛奶的','送报纸的'], ans:2,
     explain:'女：你听，送牛奶的来了，你去看一下。男：不是送牛奶的，是送报纸的。问：谁来了？ → 送报纸的。'},
    {num:14, options:['爸爸妈妈的','丽丽的','哥哥的'], ans:0,
     explain:'男：丽丽，这个房间真大，这是谁的房间？女：这是我爸爸妈妈的房间。问：这是谁的房间？ → 爸爸妈妈的。'},
    {num:15, options:['新的','都不是','都是'], ans:1,
     explain:'女：哪个杯子是你的？男：都不是我的，给我一个新的吧。问：哪个杯子是男的的？ → 都不是。'},
  ],
};

// ══════════════════════════════════════════
// PHẦN 3a · ĐIỀN TỪ — mỗi câu một tình huống mới (cụm chữ 的 · V + 一下 · 真 + adj + từ mới bài 3, ôn bài 1–2 và HSK1)
// ══════════════════════════════════════════
var fillData = [
  {pre:'“这个杯子是你的吗？” — “是我女儿',blank:'的',post:'，她今天早上喝了牛奶。”',hint:'(của — không cần nhắc lại danh từ)',ans:'的',exp:'Người/đại từ + 的 thay cho cả cụm danh từ: 我女儿的 = (cái cốc) của con gái tôi.'},
  {pre:'Có người gọi cửa từ sáng sớm: “谁来了？” — “是',blank:'送',post:'报纸的，你听，他在叫我们。”',hint:'(đưa, giao)',ans:'送',exp:'送报纸的 = người đưa báo: động từ + tân ngữ + 的 chỉ người làm việc đó.'},
  {pre:'“你会写我的名字吗？” — “我写',blank:'一下',post:'，你看看。”',hint:'(một chút, thử)',ans:'一下',exp:'一下 đứng NGAY SAU động từ, làm câu nhẹ nhàng: 写一下 = viết thử một chút.'},
  {pre:'Bạn nhìn ảnh con gái của đồng nghiệp: “这是你女儿？她的眼睛',blank:'真',post:'大！”',hint:'(thật)',ans:'真',exp:'真 + tính từ để cảm thán: 真大 = to thật; 真 đứng trước tính từ, không thêm 很.'},
  {pre:'“这些牛奶多少钱？” — “二十',blank:'块',post:'。”',hint:'(đồng — đơn vị tiền)',ans:'块',exp:'Nói giá trong khẩu ngữ: số + 块 (+ 钱): 二十块 = hai mươi đồng.'},
  {pre:'“你知道现在几点吗？” — “我看一下',blank:'手表',post:'，三点二十。”',hint:'(đồng hồ đeo tay)',ans:'手表',exp:'看一下手表 = xem đồng hồ một chút; 一下 đặt sau động từ, tân ngữ đứng sau 一下.'},
  {pre:'Ở cửa hàng hoa quả, bạn hỏi người đi cùng: “你有',blank:'钱',post:'吗？我想买一个苹果。” — “有，给你十块。”',hint:'(tiền)',ans:'钱',exp:'有钱 / 没有钱 = có / không có tiền; 钱 là danh từ, đứng sau 有.'},
  {pre:'Mẹ hỏi: “这个牛奶能喝吗？” — “能，是',blank:'昨天',post:'买的。”',hint:'(hôm qua)',ans:'昨天',exp:'昨天买的 = (sữa) mua hôm qua; từ chỉ thời gian đứng trước động từ.'},
  {pre:'Giới thiệu với đồng nghiệp: “这是我',blank:'丈夫',post:'，他在医院工作，是医生。”',hint:'(chồng)',ans:'丈夫',exp:'丈夫 = chồng; 我丈夫 không cần 的 vì là người thân.'},
  {pre:'“你的椅子在哪儿？” — “在桌子',blank:'旁边',post:'，你看见了吗？”',hint:'(bên cạnh)',ans:'旁边',exp:'Vật mốc + 旁边 = bên cạnh vật đó: 桌子旁边 (không nói 旁边桌子 như tiếng Việt).'},
  {pre:'“你觉得这个杯子的',blank:'颜色',post:'怎么样？” — “很漂亮，我也想买一个。”',hint:'(màu sắc)',ans:'颜色',exp:'颜色 = màu sắc; hỏi ý kiến: 你觉得……怎么样？ (ôn bài 1).'},
  {pre:'Bạn mới chuyển vào ký túc xá, bạn cũ hỏi: “你的',blank:'房间',post:'大不大？” — “不大，有一个桌子、一个椅子。”',hint:'(phòng)',ans:'房间',exp:'房间 = căn phòng; hỏi 大不大 (tính từ khẳng định + phủ định) thì không thêm 吗.'},
];

// ══════════════════════════════════════════
// PHẦN 3b · SẮP XẾP — câu MỚI, dùng cụm chữ 的 / 一下 / 真
// ══════════════════════════════════════════
var sortData = [
  {words:['这','本','书','是','我','的','，','那','本','是','我','同学','的','。'],ans:'这本书是我的，那本是我同学的。',audio:'这本书是我的，那本是我同学的。'},
  {words:['我们','在','这儿','休息','一下','吧','。'],ans:'我们在这儿休息一下吧。',audio:'我们在这儿休息一下吧。'},
  {words:['你','家','的','小猫','真','漂亮','！'],ans:'你家的小猫真漂亮！',audio:'你家的小猫真漂亮！'},
  {words:['今天','送','报纸','的','没有','来','。'],ans:'今天送报纸的没有来。',audio:'今天送报纸的没有来。',alt:['送报纸的今天没有来。']},
  {words:['我','丈夫','昨天','买','了','一','块','新','手表','。'],ans:'我丈夫昨天买了一块新手表。',audio:'我丈夫昨天买了一块新手表。',alt:['昨天我丈夫买了一块新手表。']},
  {words:['桌子','上','的','牛奶','是','谁','的','？'],ans:'桌子上的牛奶是谁的？',audio:'桌子上的牛奶是谁的？'},
  {words:['我','的','房间','在','妈妈','的','房间','旁边','。'],ans:'我的房间在妈妈的房间旁边。',audio:'我的房间在妈妈的房间旁边。'},
];

// ══════════════════════════════════════════
// PHẦN 3c · SỬA LỖI SAI — lỗi học sinh Việt hay mắc
// (thiếu 的 khi nói “của ai”, 一下 đặt trước động từ, 真 đặt sau tính từ, 吗 với 多少, “người giao sữa” dịch từng chữ, 旁边 đặt trước...)
// ══════════════════════════════════════════
var errorFixData = [
  {wrong:'那个杯子是我妈妈。（ý: cái cốc đó là của mẹ tôi）',
   opts:['那个杯子是我妈妈的。','那个杯子是的我妈妈。','那个杯子的是我妈妈。','那个杯子是我的妈妈。'],ans:0,
   exp:'“Là của mẹ tôi” = 是我妈妈的: 的 đứng sau người sở hữu và thay cho “cái cốc”; 是我的妈妈 lại thành “là mẹ của tôi”.'},
  {wrong:'你一下看这本书。',
   opts:['你看这本书一下。','你看一下这本书。','你看看一下这本书。','你一下看看这本书。'],ans:1,
   exp:'一下 đứng ngay sau động từ, tân ngữ đứng sau: 看一下这本书; đã dùng 一下 thì không lặp động từ 看看.'},
  {wrong:'你妈妈做的菜好吃真！',
   opts:['你妈妈做的菜很真好吃！','你妈妈做的真菜好吃！','你妈妈做的菜真好吃！','你妈妈做菜的真好吃！'],ans:2,
   exp:'真 đứng TRƯỚC tính từ (không đặt sau như “ngon thật”), không đi cùng 很: 真好吃.'},
  {wrong:'你的电脑多少钱吗？',
   opts:['你的电脑是多少钱吗？','你的电脑钱多少？','多少钱你的电脑吗？','你的电脑多少钱？'],ans:3,
   exp:'多少钱 đã là câu hỏi nên không thêm 吗; không nói 钱多少 theo kiểu “giá bao nhiêu”.'},
  {wrong:'送牛奶人来了。',
   opts:['送牛奶的来了。','人送牛奶的来了。','牛奶送的来了。','送的牛奶来了。'],ans:0,
   exp:'“Người giao sữa” = 送牛奶的 (động từ + tân ngữ + 的); 送的牛奶 lại là “sữa được giao”.'},
  {wrong:'这是房间谁的？',
   opts:['这是谁房间？','这是谁的房间？','这是房间的谁？','这是谁房间的？'],ans:1,
   exp:'Người sở hữu + 的 đứng TRƯỚC danh từ: 谁的房间 (không đặt sau như “phòng của ai”), không bỏ 的.'},
  {wrong:'学校在旁边医院。（ý: trường học ở cạnh bệnh viện）',
   opts:['学校旁边在医院。','学校是旁边医院。','学校在医院旁边。','学校在旁边的医院。'],ans:2,
   exp:'Vị trí = 在 + vật mốc + 旁边: 在医院旁边; 旁边 đứng sau vật mốc, khác trật tự tiếng Việt.'},
  {wrong:'我不要这个大，我要那个小的。',
   opts:['我不要这个大，我要那个小。','我不要大这个的，我要小那个的。','我不要这个是大的，我要那个是小的。','我不要这个大的，我要那个小的。'],ans:3,
   exp:'Tính từ + 的 thay cho danh từ: 这个大的 = cái to này; bỏ 的 thì câu thiếu danh từ, không chèn 是 vào giữa.'},
];

// ══════════════════════════════════════════
// PHẦN 4 · LUYỆN NÓI 3 TẦNG (tầng 3 có ghi âm thật + chấm điểm AI)
// ══════════════════════════════════════════
// Luyen noi voi AI (mode 'ai-speak'): moi cau hoi la mot tinh huong doi song
// lien quan den bai khoa; hoc sinh tu ghi am cau tra loi, AI nghe lai (nhan
// dien giong noi tieng Trung) roi cham diem theo 4 tieu chi va nhan xet.
var speakingData = {
  mode: 'ai-speak',
  intro: 'Mỗi câu hỏi là một tình huống thật trong đời sống, dùng đúng từ vựng và mẫu câu của Bài 3. Bấm 🎙️ rồi trả lời bằng tiếng Trung — AI sẽ nghe, ghi lại câu bạn nói và chấm điểm theo Nội dung · Mẫu câu · Từ vựng · Độ trôi chảy. Nên tự trả lời trước rồi mới mở “Câu mẫu” để đối chiếu.',
  tasks: [
    {
      situation: 'Bạn học khen đồng hồ của bạn và hỏi giá.',
      q_zh: '你的手表是新的吗？是你买的吗？',
      q_py: 'Nǐ de shǒubiǎo shì xīn de ma? Shì nǐ mǎi de ma?',
      q_vn: 'Đồng hồ của bạn mới à? Bạn tự mua à?',
      grammar: { label: '是新的 / 是我的 / 是我爸爸的 (cụm chữ 的)', any: ['的'] },
      need: [
        { label: 'Trả lời mới hay cũ / của ai', any: ['新的', '我的', '不是', '旧的', '爸爸', '妈妈', '丈夫', '朋友'] },
        { label: 'Nói giá tiền (块)', any: ['块', '钱', '元', '不知道'] },
        { label: 'Nói ai mua / ai tặng (买 / 送)', any: ['买', '送'] }
      ],
      bonus: { label: 'Nói thêm thời gian (昨天 / 去年…)', any: ['去年', '昨天', '上个月', '今年', '星期'] },
      vocab: ['块', '手表', '钱', '买'],
      minLen: 12,
      sample: '是新的，是我丈夫昨天送给我的，两千块。',
      sample_py: 'Shì xīn de, shì wǒ zhàngfu zuótiān sòng gěi wǒ de, liǎngqiān kuài.',
      sample_vn: 'Mới đấy, là chồng tôi tặng tôi hôm qua, hai nghìn tệ.',
      tip: '是新的 = (cái) mới; 块 vừa là lượng từ của đồng hồ vừa là đơn vị tiền; số tròn + 多 + 块 = hơn … đồng.'
    },
    {
      situation: 'Bạn dẫn khách đi xem nhà mình.',
      q_zh: '你家有几个房间？这个房间是谁的？旁边的呢？',
      q_py: 'Nǐ jiā yǒu jǐ ge fángjiān? Zhège fángjiān shì shéi de? Pángbiān de ne?',
      q_vn: 'Nhà bạn có mấy phòng? Phòng này của ai? Còn phòng bên cạnh?',
      grammar: { label: '这个是…的 / 旁边那个大的是…的', any: ['的'] },
      need: [
        { label: 'Nói phòng này của ai', any: ['我', '我们', '爸爸', '妈妈', '哥哥', '姐姐', '弟弟', '妹妹', '丈夫', '女儿', '儿子'] },
        { label: 'Dùng 旁边 để chỉ phòng bên cạnh', any: ['旁边', '边'] },
        { label: 'Dùng 房间', any: ['房间', '屋子'] }
      ],
      bonus: { label: 'Tả thêm: 真漂亮 / 颜色 / 大的 / 小的', any: ['漂亮', '颜色', '大', '小', '真'] },
      vocab: ['房间', '旁边', '漂亮', '颜色'],
      minLen: 12,
      sample: '我家有三个房间。这个是我爸爸妈妈的，旁边那个小的是我的，房间的颜色很漂亮。',
      sample_py: 'Wǒ jiā yǒu sān ge fángjiān. Zhège shì wǒ bàba māma de, pángbiān nàge xiǎo de shì wǒ de, fángjiān de yánsè hěn piàoliang.',
      sample_vn: 'Nhà tôi có ba phòng. Phòng này của bố mẹ tôi, cái nhỏ bên cạnh là của tôi, màu sắc của phòng rất đẹp.',
      tip: 'Có thể lược danh từ sau 的: 旁边那个小的 = căn phòng nhỏ bên cạnh; 我的 = (phòng) của tôi.'
    },
    {
      situation: 'Bạn ngồi cạnh có một quyển sách / tờ báo mới, bạn muốn mượn xem.',
      q_zh: '你旁边的同学有一本新书，你也想看。你怎么说？',
      q_py: 'Nǐ pángbiān de tóngxué yǒu yì běn xīn shū, nǐ yě xiǎng kàn. Nǐ zěnme shuō?',
      q_vn: 'Bạn ngồi cạnh có một quyển sách mới, bạn cũng muốn xem. Bạn nói thế nào?',
      grammar: { label: 'Động từ + 一下 (看一下 / 给我看一下)', any: ['一下', '看看'] },
      need: [
        { label: 'Lời nhờ lịch sự: 请 / 能…吗 / 吧', any: ['请', '能', '可以', '吗', '吧', '好吗'] },
        { label: 'Nói đồ vật muốn xem', any: ['书', '报纸', '手表', '电脑', '杯子', '东西'] },
        { label: 'Khen một câu (真 + tính từ)', any: ['真', '很', '太'] }
      ],
      bonus: { label: 'Cảm ơn (谢谢)', any: ['谢谢', '谢'] },
      vocab: ['一下', '真', '漂亮'],
      minLen: 10,
      sample: '你的新书真漂亮！我能看一下吗？谢谢！',
      sample_py: 'Nǐ de xīn shū zhēn piàoliang! Wǒ néng kàn yíxià ma? Xièxie!',
      sample_vn: 'Sách mới của bạn đẹp thật! Mình xem một chút được không? Cảm ơn nhé!',
      tip: '一下 làm lời nhờ nhẹ nhàng hơn và luôn đứng NGAY SAU động từ: 看一下, 听一下.'
    },
    {
      situation: 'Sáng sớm có người đến nhà, mẹ hỏi bạn là ai.',
      q_zh: '早上六点有人来了，你去看了，是谁？',
      q_py: 'Zǎoshang liù diǎn yǒu rén lái le, nǐ qù kàn le, shì shéi?',
      q_vn: 'Sáu giờ sáng có người đến, bạn đã ra xem, là ai vậy?',
      grammar: { label: '是送…的 / 不是…，是…', any: ['的'] },
      need: [
        { label: 'Trả lời ai đến (是… / …来了)', any: ['是', '不是', '来了', '来'] },
        { label: 'Nói người đó giao gì (报纸 / 牛奶)', any: ['报纸', '牛奶', '东西', '快递', '水果'] },
        { label: 'Dùng 送', any: ['送'] }
      ],
      bonus: { label: 'Nói thêm 每天早上 / 几点来', any: ['每天', '早上', '点'] },
      vocab: ['报纸', '送', '牛奶'],
      minLen: 10,
      sample: '我去看了，是送牛奶的人，牛奶在桌子上。',
      sample_py: 'Wǒ qù kàn le, shì sòng niúnǎi de rén, niúnǎi zài zhuōzi shang.',
      sample_vn: 'Con ra xem rồi, là người giao sữa, sữa để trên bàn ạ.',
      tip: '送报纸的 / 送牛奶的 = người đưa báo / người giao sữa: động từ + tân ngữ + 的 để gọi người làm việc đó.'
    },
    {
      situation: 'Bạn kể cho bạn học về đồ đã mua hôm qua.',
      q_zh: '昨天你买了什么？多少钱？',
      q_py: 'Zuótiān nǐ mǎile shénme? Duōshao qián?',
      q_vn: 'Hôm qua bạn mua gì? Bao nhiêu tiền?',
      grammar: { label: '昨天我买了 + đồ vật + …块钱', any: ['买'] },
      need: [
        { label: 'Nói món đồ đã mua', any: ['手表', '报纸', '牛奶', '衣服', '手机', '书', '东西', '鞋', '包', '水果', '杯子', '苹果'] },
        { label: 'Nói giá (块 / 钱)', any: ['块', '钱', '元'] },
        { label: 'Dùng 昨天', any: ['昨天'] }
      ],
      bonus: { label: 'Khen thêm (真好吃 / 真漂亮)', any: ['真', '颜色', '漂亮', '好吃', '好看'] },
      vocab: ['买', '块', '钱', '昨天'],
      minLen: 12,
      sample: '昨天我在商店买了很多水果，五十多块钱。那些苹果真好吃！',
      sample_py: 'Zuótiān wǒ zài shāngdiàn mǎile hěn duō shuǐguǒ, wǔshí duō kuài qián. Nàxiē píngguǒ zhēn hǎochī!',
      sample_vn: 'Hôm qua tôi mua rất nhiều hoa quả ở cửa hàng, hơn năm mươi tệ. Mấy quả táo đó ngon thật!',
      tip: 'Đã làm xong thì thêm 了 sau động từ: 买了很多水果; khen thì dùng 真 + tính từ.'
    }
  ]
};

// ══════════════════════════════════════════
// LUYỆN DỊCH — câu mới, dùng từ bài 3 + ôn bài 1–2 và HSK1
// ══════════════════════════════════════════
var translateData = [
  {vi:'Người ngồi cạnh bạn là ai thế? Có phải bạn học mới không?', zh:'你旁边的人是谁？是不是新同学？', py:'Nǐ pángbiān de rén shì shéi? Shì bu shì xīn tóngxué?'},
  {vi:'Tờ báo trên bàn là của hôm qua.', zh:'桌子上的报纸是昨天的。', py:'Zhuōzi shang de bàozhǐ shì zuótiān de.'},
  {vi:'Con gái tôi muốn mua một chiếc đồng hồ đeo tay mới, cháu không có tiền.', zh:'我女儿想买一块新手表，她没有钱。', py:'Wǒ nǚ\'ér xiǎng mǎi yí kuài xīn shǒubiǎo, tā méiyǒu qián.'},
  {vi:'Hôm qua mẹ tặng tôi một cái cốc, màu sắc đẹp thật.', zh:'昨天妈妈送给我一个杯子，颜色真漂亮。', py:'Zuótiān māma sòng gěi wǒ yí ge bēizi, yánsè zhēn piàoliang.'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (chiều Trung→Việt) — noi dung KHAC voi chieu Viet->Trung o tren
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Người bên cạnh kia là chồng tôi, anh ấy là giảng viên đại học.', zh:'旁边那个人是我丈夫，他是大学老师。', py:'Pángbiān nàge rén shì wǒ zhàngfu, tā shì dàxué lǎoshī.'},
  {vi:'Sữa tôi mua để trên bàn, bạn uống đi.', zh:'我买的牛奶在桌子上，你喝吧。', py:'Wǒ mǎi de niúnǎi zài zhuōzi shang, nǐ hē ba.'},
  {vi:'Bạn nghe một chút xem, có phải có người gọi bạn không?', zh:'你听一下，是不是有人叫你？', py:'Nǐ tīng yíxià, shì bu shì yǒu rén jiào nǐ?'},
];

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk2/bai-3.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ mới hợp với ảnh đó.","goiY":"chọn từ mới đúng cho mỗi ảnh","nhanTen":"Từ mới","khen":"🎉 Đúng hết! Em nhớ từ mới bài 3 rồi đấy.","mon":[{"src":"/images/truc-quan/hsk2/bai-3/shou-biao.webp","w":720,"h":540,"chu":"","ten":"手表","py":"shǒubiǎo","vn":"đồng hồ đeo tay","giai":"Chiếc đồng hồ đeo tay dây da — 手表 shǒubiǎo. Một chiếc đồng hồ là 一块手表."},{"src":"/images/truc-quan/hsk2/bai-3/bao-zhi.webp","w":720,"h":540,"chu":"","ten":"报纸","py":"bàozhǐ","vn":"báo, tờ báo","giai":"Một chồng báo giấy — 报纸 bàozhǐ. Đọc báo là 看报纸."},{"src":"/images/truc-quan/hsk2/bai-3/niu-nai.webp","w":720,"h":540,"chu":"","ten":"牛奶","py":"niúnǎi","vn":"sữa (bò)","giai":"Cốc sữa trắng trên bàn gỗ — 牛奶 niúnǎi (sữa bò). Uống sữa là 喝牛奶."},{"src":"/images/truc-quan/hsk2/bai-3/fang-jian.webp","w":720,"h":540,"chu":"","ten":"房间","py":"fángjiān","vn":"phòng","giai":"Căn phòng có giường lớn, rèm trắng — 房间 fángjiān là căn phòng. Bài khoá: 这是谁的房间？"}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk2/bai-3/shou-biao.webp","w":720,"h":540,"chu":"一块手表"}],"tu":[{"i":1,"zh":"手表","py":"shǒubiǎo","pos":"Danh từ","vn":"đồng hồ đeo tay","hv":"thủ biểu","cum":[{"zh":"买手表","py":"mǎi shǒubiǎo","vn":"mua đồng hồ"},{"zh":"新手表","py":"xīn shǒubiǎo","vn":"đồng hồ mới"}],"vd":[{"zh":"我的手表坏了。","py":"Wǒ de shǒubiǎo huài le.","vn":"Đồng hồ của tôi hỏng rồi."},{"zh":"我觉得这块手表最漂亮。","py":"Wǒ juéde zhè kuài shǒubiǎo zuì piàoliang.","vn":"Tôi thấy chiếc đồng hồ này đẹp nhất."}]},{"i":0,"zh":"块","py":"kuài","pos":"Lượng từ","vn":"đồng (tiền); miếng","hv":"khối","cum":[{"zh":"十块钱","py":"shí kuài qián","vn":"mười đồng"},{"zh":"几块钱","py":"jǐ kuài qián","vn":"mấy đồng"}],"vd":[{"zh":"我只有十块钱。","py":"Wǒ zhǐyǒu shí kuài qián.","vn":"Tôi chỉ có 10 tệ."}]}]},{"anh":[],"tu":[{"i":2,"zh":"钱","py":"qián","pos":"Danh từ","vn":"tiền","hv":"tiền","cum":[{"zh":"多少钱","py":"duōshao qián","vn":"bao nhiêu tiền"},{"zh":"没有钱","py":"méiyǒu qián","vn":"không có tiền"}],"vd":[{"zh":"我没有钱了。","py":"Wǒ méiyǒu qián le.","vn":"Tôi hết tiền rồi."},{"zh":"这个椅子多少钱？","py":"Zhège yǐzi duōshao qián?","vn":"Cái ghế này bao nhiêu tiền?"}]},{"i":3,"zh":"买","py":"mǎi","pos":"Động từ","vn":"mua","hv":"mãi","cum":[{"zh":"想买","py":"xiǎng mǎi","vn":"muốn mua"},{"zh":"买什么","py":"mǎi shénme","vn":"mua gì"}],"vd":[{"zh":"这是爸爸买给我的。","py":"Zhè shì bàba mǎi gěi wǒ de.","vn":"Đây là bố mua cho tôi."},{"zh":"明天我要去商店买牛奶。","py":"Míngtiān wǒ yào qù shāngdiàn mǎi niúnǎi.","vn":"Mai tôi phải đi cửa hàng mua sữa."}]}]},{"anh":[{"src":"/images/truc-quan/hsk2/bai-3/bao-zhi.webp","w":720,"h":540,"chu":"昨天的报纸"}],"tu":[{"i":4,"zh":"报纸","py":"bàozhǐ","pos":"Danh từ","vn":"báo, tờ báo","hv":"báo chỉ","cum":[{"zh":"看报纸","py":"kàn bàozhǐ","vn":"đọc báo"},{"zh":"今天的报纸","py":"jīntiān de bàozhǐ","vn":"báo hôm nay"}],"vd":[{"zh":"爸爸每天看报纸。","py":"Bàba měitiān kàn bàozhǐ.","vn":"Bố đọc báo mỗi ngày."}]},{"i":5,"zh":"昨天","py":"zuótiān","pos":"Danh từ","vn":"hôm qua","hv":"tạc thiên","cum":[{"zh":"昨天晚上","py":"zuótiān wǎnshang","vn":"tối qua"},{"zh":"昨天买的","py":"zuótiān mǎi de","vn":"mua hôm qua"}],"vd":[{"zh":"昨天我很忙。","py":"Zuótiān wǒ hěn máng.","vn":"Hôm qua tôi rất bận."},{"zh":"昨天下午你为什么没来踢足球？","py":"Zuótiān xiàwǔ nǐ wèishénme méi lái tī zúqiú?","vn":"Chiều qua sao bạn không đến đá bóng?"}]}]},{"anh":[{"src":"/images/truc-quan/hsk2/bai-3/niu-nai.webp","w":720,"h":540,"chu":"喝牛奶"}],"tu":[{"i":6,"zh":"送","py":"sòng","pos":"Động từ","vn":"đưa, giao, tặng","hv":"tống","cum":[{"zh":"送给她","py":"sòng gěi tā","vn":"tặng cho cô ấy"},{"zh":"送你回家","py":"sòng nǐ huí jiā","vn":"đưa bạn về nhà"}],"vd":[{"zh":"这是他送给我的礼物。","py":"Zhè shì tā sòng gěi wǒ de lǐwù.","vn":"Đây là món quà anh ấy tặng tôi."},{"zh":"我送你回家吧。","py":"Wǒ sòng nǐ huíjiā ba.","vn":"Để tôi đưa bạn về nhà nhé."}]},{"i":7,"zh":"牛奶","py":"niúnǎi","pos":"Danh từ","vn":"sữa (bò)","hv":"ngưu nãi","cum":[{"zh":"喝牛奶","py":"hē niúnǎi","vn":"uống sữa"},{"zh":"热牛奶","py":"rè niúnǎi","vn":"sữa nóng"}],"vd":[{"zh":"我每天早上喝牛奶。","py":"Wǒ měitiān zǎoshang hē niúnǎi.","vn":"Mỗi sáng tôi đều uống sữa."}]}]},{"anh":[{"src":"/images/truc-quan/hsk2/bai-3/fang-jian.webp","w":720,"h":540,"chu":"我的房间"}],"tu":[{"i":9,"zh":"房间","py":"fángjiān","pos":"Danh từ","vn":"phòng","hv":"phòng gian","cum":[{"zh":"我的房间","py":"wǒ de fángjiān","vn":"phòng của tôi"},{"zh":"房间里","py":"fángjiān li","vn":"trong phòng"}],"vd":[{"zh":"我的房间不大。","py":"Wǒ de fángjiān bú dà.","vn":"Phòng của tôi không lớn."},{"zh":"房间里有一个桌子和三个椅子。","py":"Fángjiān lǐ yǒu yí gè zhuōzi hé sān gè yǐzi.","vn":"Trong phòng có một cái bàn và ba cái ghế."}]},{"i":11,"zh":"旁边","py":"pángbiān","pos":"Danh từ","vn":"bên cạnh","hv":"bàng biên","cum":[{"zh":"在旁边","py":"zài pángbiān","vn":"ở bên cạnh"},{"zh":"房间旁边","py":"fángjiān pángbiān","vn":"bên cạnh phòng"}],"vd":[{"zh":"我家旁边有一个商店。","py":"Wǒ jiā pángbiān yǒu yí ge shāngdiàn.","vn":"Cạnh nhà tôi có một cửa hàng."},{"zh":"医院旁边有一个饭店。","py":"Yīyuàn pángbiān yǒu yí gè fàndiàn.","vn":"Bên cạnh bệnh viện có một nhà hàng."}]}]},{"anh":[],"tu":[{"i":10,"zh":"丈夫","py":"zhàngfu","pos":"Danh từ","vn":"chồng","hv":"trượng phu","cum":[{"zh":"丈夫的手表","py":"zhàngfu de shǒubiǎo","vn":"đồng hồ của chồng"},{"zh":"她的丈夫","py":"tā de zhàngfu","vn":"chồng cô ấy"}],"vd":[{"zh":"她丈夫是医生。","py":"Tā zhàngfu shì yīshēng.","vn":"Chồng cô ấy là bác sĩ."},{"zh":"她丈夫每天早上都去跑步。","py":"Tā zhàngfu měitiān zǎoshang dōu qù pǎobù.","vn":"Chồng cô ấy sáng nào cũng đi chạy bộ."}]},{"i":12,"zh":"女儿","py":"nǚ'ér","pos":"Danh từ","vn":"con gái","hv":"nữ nhi","cum":[{"zh":"有女儿","py":"yǒu nǚ'ér","vn":"có con gái"},{"zh":"女儿的房间","py":"nǚ'ér de fángjiān","vn":"phòng của con gái"}],"vd":[{"zh":"我女儿今年五岁。","py":"Wǒ nǚ'ér jīnnián wǔ suì.","vn":"Con gái tôi năm nay 5 tuổi."}]}]},{"anh":[{"src":"/images/truc-quan/hsk2/bai-3/yan-se.webp","w":720,"h":540,"chu":"很多颜色"}],"tu":[{"i":13,"zh":"漂亮","py":"piàoliang","pos":"Tính từ","vn":"đẹp","hv":"phiêu lượng","cum":[{"zh":"很漂亮","py":"hěn piàoliang","vn":"rất đẹp"},{"zh":"漂亮的房间","py":"piàoliang de fángjiān","vn":"căn phòng đẹp"}],"vd":[{"zh":"这件衣服很漂亮。","py":"Zhè jiàn yīfu hěn piàoliang.","vn":"Chiếc áo này rất đẹp."}]},{"i":14,"zh":"颜色","py":"yánsè","pos":"Danh từ","vn":"màu sắc","hv":"nhan sắc","cum":[{"zh":"什么颜色","py":"shénme yánsè","vn":"màu gì"},{"zh":"喜欢的颜色","py":"xǐhuan de yánsè","vn":"màu yêu thích"}],"vd":[{"zh":"你喜欢什么颜色？","py":"Nǐ xǐhuan shénme yánsè?","vn":"Bạn thích màu gì?"},{"zh":"你的新手表是什么颜色的？","py":"Nǐ de xīn shǒubiǎo shì shénme yánsè de?","vn":"Đồng hồ mới của bạn màu gì?"}]}]},{"anh":[],"tu":[{"i":8,"zh":"谁","py":"shéi","pos":"Đại từ","vn":"ai","hv":"thùy","cum":[{"zh":"是谁","py":"shì shéi","vn":"là ai"},{"zh":"谁的","py":"shéi de","vn":"của ai"}],"vd":[{"zh":"刚才是谁来了？","py":"Gāngcái shì shéi lái le?","vn":"Vừa nãy là ai đến vậy?"},{"zh":"这个足球是谁的？","py":"Zhège zúqiú shì shuí de?","vn":"Quả bóng này là của ai?"}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"女","anh":"/images/nhan-vat/vai-ban-nu.svg"},{"ten":"男","anh":"/images/nhan-vat/vai-ban-nam.svg"}],[{"ten":"男","anh":"/images/nhan-vat/vai-ban-nam.svg"},{"ten":"女","anh":"/images/nhan-vat/vai-ban-nu.svg"}],[{"ten":"男","anh":"/images/nhan-vat/vai-ban-nam.svg"},{"ten":"女","anh":"/images/nhan-vat/vai-ban-nu.svg"}]],"anh":[{"src":"/images/truc-quan/hsk2/bai-3/shou-biao.webp","w":720,"h":540,"chu":"这块手表是你的吗？"},{"src":"/images/truc-quan/hsk2/bai-3/bao-zhi.webp","w":720,"h":540,"chu":"今天早上的报纸"},{"src":"/images/truc-quan/hsk2/bai-3/fang-jian.webp","w":720,"h":540,"chu":"这是谁的房间？"}]},"nguonAnh":[{"anh":"/images/truc-quan/hsk2/bai-3/shou-biao.webp","tacPham":"Citizen wristwatch","tacGia":"Petar Milošević","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=53949809"},{"anh":"/images/truc-quan/hsk2/bai-3/bao-zhi.webp","tacPham":"The Hoya stack","tacGia":"Patrickneil","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=9826022"},{"anh":"/images/truc-quan/hsk2/bai-3/niu-nai.webp","tacPham":"Glass of milk","tacGia":"Santeri Viinamäki","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=54154543"},{"anh":"/images/truc-quan/hsk2/bai-3/fang-jian.webp","tacPham":"Canopy bed of Amantaka Suite in Amantaka luxury Resort & Hotel in Luang Prabang Laos","tacGia":"Basile Morin","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0","nguon":"https://commons.wikimedia.org/w/index.php?curid=138344663"},{"anh":"/images/truc-quan/hsk2/bai-3/yan-se.webp","tacPham":"Colored pencils chevre","tacGia":"Chevre","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=2525301"}]};
// ==== hết trucQuanData ====
