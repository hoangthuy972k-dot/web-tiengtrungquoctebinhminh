// ══════════════════════════════════════════
// DATA — HSK3 Bài 1: 周末你有什么打算？(Cuối tuần bạn có kế hoạch gì?)
// Nguồn: HSK标准教程3 (Giáo trình chuẩn HSK 3 — nhantriviet.com)
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "周末",
    "py": "zhōumò",
    "pos": "Danh từ",
    "vn": "cuối tuần",
    "hv": "chu mạt",
    "em": "📅",
    "lesson": 1,
    "explain": [
      "Hai ngày thứ Bảy và Chủ nhật, khoảng thời gian nghỉ ngơi sau một tuần làm việc/học tập."
    ],
    "usage": "Danh từ chỉ thời gian; thường đứng ĐẦU CÂU hoặc ngay SAU chủ ngữ làm trạng ngữ: 周末 + Chủ ngữ + Vị ngữ.",
    "collo": [
      "周末愉快",
      "这个周末",
      "周末计划"
    ],
    "ex_zh": "周末你有什么打算？",
    "ex_py": "Zhōumò nǐ yǒu shénme dǎsuàn?",
    "ex_vn": "Cuối tuần bạn có kế hoạch gì?",
    "exList": [
      {
        "zh": "周末你有什么打算？",
        "py": "Zhōumò nǐ yǒu shénme dǎsuàn?",
        "vn": "Cuối tuần bạn có kế hoạch gì?"
      },
      {
        "zh": "这个周末我要去旅游。",
        "py": "Zhège zhōumò wǒ yào qù lǚyóu.",
        "vn": "Cuối tuần này tôi định đi du lịch."
      },
      {
        "zh": "周末愉快！",
        "py": "Zhōumò yúkuài!",
        "vn": "Chúc cuối tuần vui vẻ!"
      }
    ],
    "hanzi": [
      {
        "c": "末",
        "p": "mò",
        "type": "独体字 · Chữ đơn (chỉ sự)",
        "st": 5,
        "ord": "木 (mộc) + nét ngang trên cùng",
        "rad": "木 (mộc – cây)",
        "mean": "ngọn, cuối, phần cuối",
        "tip": "Chữ 木(cây) thêm một nét ngang ở ngọn để chỉ ĐẦU NGỌN cây → nghĩa mở rộng \"phần CUỐI\" của một khoảng thời gian.",
        "cf": "未 (wèi – \"chưa\", nét ngang ngắn hơn ở trên)",
        "w": "周末 / 月末 / 期末"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì cuối tuần này tôi rảnh nên tôi định đi thăm bạn.",
        "answer": "因为这个周末我有空，所以我打算去看朋友。",
        "answerPy": "Yīnwèi zhège zhōumò wǒ yǒu kòng, suǒyǐ wǒ dǎsuàn qù kàn péngyou.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu cuối tuần trời đẹp thì chúng ta đi leo núi nhé.",
        "answer": "如果周末天气好，我们就去爬山吧。",
        "answerPy": "Rúguǒ zhōumò tiānqì hǎo, wǒmen jiù qù páshān ba.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "这个周末",
        "py": "zhège zhōumò",
        "vn": "cuối tuần này"
      },
      {
        "zh": "上个周末",
        "py": "shàng gè zhōumò",
        "vn": "cuối tuần trước"
      },
      {
        "zh": "周末愉快",
        "py": "zhōumò yúkuài",
        "vn": "cuối tuần vui vẻ"
      },
      {
        "zh": "周末的打算",
        "py": "zhōumò de dǎsuàn",
        "vn": "kế hoạch cuối tuần"
      },
      {
        "zh": "周末休息",
        "py": "zhōumò xiūxi",
        "vn": "cuối tuần nghỉ ngơi"
      }
    ],
    "patterns": [
      {
        "s": "这个 / 上个 + 周末",
        "m": "Cuối tuần này / cuối tuần trước"
      },
      {
        "s": "周 + 末",
        "m": "Cuối (末) tuần (周) — ghép nghĩa dễ nhớ"
      }
    ]
  },
  {
    "n": 2,
    "zh": "打算",
    "py": "dǎsuàn",
    "pos": "Danh từ/Động từ",
    "vn": "kế hoạch; dự định",
    "hv": "đả toán",
    "em": "📝",
    "lesson": 1,
    "explain": [
      "1. (Danh từ) Kế hoạch, ý định đã nghĩ đến cho việc gì đó.",
      "2. (Động từ) Có ý định làm gì, dự định làm gì."
    ],
    "usage": "Khi làm động từ: 打算 + Động từ khác (打算去旅游); khi làm danh từ: 有/没有 + 打算 (有什么打算).",
    "collo": [
      "有什么打算",
      "打算去旅游",
      "早就打算好了"
    ],
    "ex_zh": "我早就想好了。",
    "ex_py": "Wǒ zǎo jiù xiǎnghǎo le.",
    "ex_vn": "Tôi đã nghĩ xong từ lâu rồi.",
    "exList": [
      {
        "zh": "周末你有什么打算？",
        "py": "Zhōumò nǐ yǒu shénme dǎsuàn?",
        "vn": "Cuối tuần bạn có kế hoạch gì?"
      },
      {
        "zh": "下个月我打算去旅游。",
        "py": "Xià ge yuè wǒ dǎsuàn qù lǚyóu.",
        "vn": "Tháng sau tôi định đi du lịch."
      },
      {
        "zh": "你打算什么时候搬？",
        "py": "Nǐ dǎsuàn shénme shíhou bān?",
        "vn": "Bạn định khi nào chuyển nhà?"
      }
    ],
    "hanzi": [
      {
        "c": "算",
        "p": "suàn",
        "type": "上下结构 · Trên-dưới",
        "st": 14,
        "ord": "竹 (trúc) trên → 目+廾 dưới",
        "rad": "竹 (trúc – tre)",
        "mean": "tính toán",
        "tip": "Bộ tre 竹 (dụng cụ tính toán cổ, như bàn tính) → nghĩa TÍNH TOÁN, mở rộng thành \"dự tính, dự định\".",
        "cf": "笔 (bǐ – \"bút\", cũng có bộ 竹\")",
        "w": "打算 / 计算 / 算了"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tuy tôi đã có kế hoạch nhưng vẫn muốn nghe ý kiến của bạn.",
        "answer": "虽然我已经有打算了，但是还想听听你的意见。",
        "answerPy": "Suīrán wǒ yǐjīng yǒu dǎsuàn le, dànshì hái xiǎng tīngting nǐ de yìjiàn.",
        "note": "虽然……但是…… diễn tả sự tương phản.",
        "pair": "虽然……但是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn chưa có kế hoạch gì thì cùng đi xem phim với tôi đi.",
        "answer": "如果你还没有什么打算，就跟我一起去看电影吧。",
        "answerPy": "Rúguǒ nǐ hái méiyǒu shénme dǎsuàn, jiù gēn wǒ yìqǐ qù kàn diànyǐng ba.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "有什么打算",
        "py": "yǒu shénme dǎsuàn",
        "vn": "có dự định gì"
      },
      {
        "zh": "打算去旅游",
        "py": "dǎsuàn qù lǚyóu",
        "vn": "định đi du lịch"
      },
      {
        "zh": "我的打算",
        "py": "wǒ de dǎsuàn",
        "vn": "kế hoạch của tôi"
      },
      {
        "zh": "没有打算",
        "py": "méiyǒu dǎsuàn",
        "vn": "chưa có dự định"
      },
      {
        "zh": "打算学汉语",
        "py": "dǎsuàn xué Hànyǔ",
        "vn": "định học tiếng Trung"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 打算 + V (động từ)",
        "m": "Ai đó dự định làm gì"
      },
      {
        "s": "有 + 什么 + 打算 (danh từ)",
        "m": "Có dự định gì"
      }
    ]
  },
  {
    "n": 3,
    "zh": "啊",
    "py": "a",
    "pos": "Trợ từ",
    "vn": "à, đấy, nhé (trợ từ cuối câu)",
    "hv": "a",
    "em": "💬",
    "lesson": 1,
    "explain": [
      "Trợ từ ngữ khí đứng cuối câu, dùng để khẳng định, xác nhận hoặc biện minh cho điều vừa nói, giúp lời nói mềm mại, tự nhiên hơn."
    ],
    "usage": "Đứng ở CUỐI CÂU trần thuật hoặc câu hỏi: [câu] + 啊. Không mang nghĩa từ vựng riêng, chỉ thêm sắc thái ngữ khí.",
    "collo": [
      "是啊",
      "好啊",
      "是啊，我已经……"
    ],
    "ex_zh": "是啊，我已经找好饭馆儿了。",
    "ex_py": "Shì a, wǒ yǐjīng zhǎohǎo fànguǎnr le.",
    "ex_vn": "Đúng vậy đấy, anh đã tìm sẵn quán ăn rồi.",
    "exList": [
      {
        "zh": "是啊，我已经找好饭馆儿了。",
        "py": "Shì a, wǒ yǐjīng zhǎohǎo fànguǎnr le.",
        "vn": "Đúng vậy đấy, anh đã tìm sẵn quán ăn rồi."
      },
      {
        "zh": "南方啊，我们去年就是这个时候去的。",
        "py": "Nánfāng a, wǒmen qùnián jiù shì zhège shíhou qù de.",
        "vn": "Miền Nam đấy, năm ngoái chúng tôi cũng đi vào lúc này."
      },
      {
        "zh": "今天的面包真便宜，是啊，那我们多买几个吧！",
        "py": "Jīntiān de miànbāo zhēn piányi, shì a, nà wǒmen duō mǎi jǐ ge ba!",
        "vn": "Bánh mì hôm nay rẻ thật, đúng đấy, vậy chúng ta mua thêm vài cái đi!"
      }
    ],
    "hanzi": [
      {
        "c": "啊",
        "p": "a",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "口 (khẩu) trái → 阿 (a) phải",
        "rad": "口 (khẩu – miệng)",
        "mean": "trợ từ ngữ khí",
        "tip": "Bộ miệng 口 (âm thanh phát ra) + 阿(âm \"a\") → chữ chuyên dùng ghi lại tiếng thốt \"à\" cuối câu.",
        "cf": "阿 (ā – dùng trong tên riêng, không có bộ 口\")",
        "w": "是啊 / 好啊 / 对啊"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Đúng vậy, vì kế hoạch này rất hay nên tôi cũng muốn đi cùng.",
        "answer": "是啊，因为这个打算很好，所以我也想一起去。",
        "answerPy": "Shì a, yīnwèi zhège dǎsuàn hěn hǎo, suǒyǐ wǒ yě xiǎng yìqǐ qù.",
        "note": "打算 vừa là danh từ (có dự định) vừa là động từ (định làm gì).",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Được đấy, nếu cuối tuần này bạn rảnh thì chúng ta cùng đi chơi.",
        "answer": "好啊，如果这个周末你有空儿，我们就一起去玩儿吧。",
        "answerPy": "Hǎo a, rúguǒ zhège zhōumò nǐ yǒu kòngr, wǒmen jiù yìqǐ qù wánr ba.",
        "note": "如果……就…… là khung giả thiết cơ bản của HSK 3.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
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
        "zh": "太好了啊",
        "py": "tài hǎo le a",
        "vn": "hay quá đi"
      },
      {
        "zh": "你好啊",
        "py": "nǐ hǎo a",
        "vn": "chào bạn nhé"
      },
      {
        "zh": "快来啊",
        "py": "kuài lái a",
        "vn": "mau đến đi"
      }
    ],
    "patterns": [
      {
        "s": "câu + 啊",
        "m": "Trợ từ cuối câu — làm câu mềm và thân mật hơn"
      },
      {
        "s": "是啊 / 好啊",
        "m": "Cách đáp lời đồng tình trong khẩu ngữ"
      }
    ]
  },
  {
    "n": 4,
    "zh": "跟",
    "py": "gēn",
    "pos": "Giới từ",
    "vn": "cùng, với",
    "hv": "cân",
    "em": "🤝",
    "lesson": 1,
    "explain": [
      "Giới từ chỉ đối tượng cùng tham gia một hành động với chủ ngữ."
    ],
    "usage": "Đứng TRƯỚC đối tượng, tạo thành cụm giới từ làm trạng ngữ: 跟 + [người] + Động từ (跟你去, 跟我一起玩儿).",
    "collo": [
      "跟你去",
      "跟我一起",
      "跟朋友聊天"
    ],
    "ex_zh": "我还没想好要不要跟你去呢。",
    "ex_py": "Wǒ hái méi xiǎnghǎo yào bu yào gēn nǐ qù ne.",
    "ex_vn": "Tôi vẫn chưa nghĩ xong có nên đi cùng bạn hay không.",
    "exList": [
      {
        "zh": "我还没想好要不要跟你去呢。",
        "py": "Wǒ hái méi xiǎnghǎo yào bu yào gēn nǐ qù ne.",
        "vn": "Tôi vẫn chưa nghĩ xong có nên đi cùng bạn hay không."
      },
      {
        "zh": "你能跟我一起去吗？",
        "py": "Nǐ néng gēn wǒ yìqǐ qù ma?",
        "vn": "Bạn có thể đi cùng tôi không?"
      },
      {
        "zh": "我喜欢跟朋友聊天。",
        "py": "Wǒ xǐhuan gēn péngyou liáotiān.",
        "vn": "Tôi thích trò chuyện cùng bạn bè."
      }
    ],
    "hanzi": [
      {
        "c": "跟",
        "p": "gēn",
        "type": "左右结构 · Trái-phải",
        "st": 13,
        "ord": "足 (túc) trái → 艮 (cấn) phải",
        "rad": "足 (túc – chân)",
        "mean": "theo, đi cùng",
        "tip": "Bộ chân 足 (bước đi) + 艮(dừng lại, đối diện) → BƯỚC THEO SÁT ai đó = ĐI CÙNG.",
        "cf": "很 (hěn – \"rất\", cũng có 艮\")",
        "w": "跟你 / 跟着 / 跟他学"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần bạn đi cùng tôi thì tôi sẽ không sợ lạc đường.",
        "answer": "只要你跟我一起去，我就不怕迷路。",
        "answerPy": "Zhǐyào nǐ gēn wǒ yìqǐ qù, wǒ jiù bú pà mílù.",
        "note": "只要……就…… diễn tả điều kiện đủ.",
        "pair": "只要……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Vì em gái muốn đi cùng nên tôi phải đợi thêm một lúc.",
        "answer": "因为妹妹想跟着去，所以我得再等一会儿。",
        "answerPy": "Yīnwèi mèimei xiǎng gēnzhe qù, suǒyǐ wǒ děi zài děng yíhuìr.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      }
    ],
    "colloFull": [
      {
        "zh": "跟朋友一起",
        "py": "gēn péngyou yìqǐ",
        "vn": "cùng với bạn"
      },
      {
        "zh": "跟我去",
        "py": "gēn wǒ qù",
        "vn": "đi cùng tôi"
      },
      {
        "zh": "跟他说",
        "py": "gēn tā shuō",
        "vn": "nói với anh ấy"
      },
      {
        "zh": "跟老师学",
        "py": "gēn lǎoshī xué",
        "vn": "học với thầy"
      },
      {
        "zh": "跟你一样",
        "py": "gēn nǐ yíyàng",
        "vn": "giống như bạn"
      }
    ],
    "patterns": [
      {
        "s": "跟 + ai + 一起 + V",
        "m": "Cùng ai làm gì"
      },
      {
        "s": "跟 + ai + 一样",
        "m": "Giống như ai"
      }
    ]
  },
  {
    "n": 5,
    "zh": "一直",
    "py": "yīzhí",
    "pos": "Phó từ",
    "vn": "suốt, liên tục",
    "hv": "nhất trực",
    "em": "➡️",
    "lesson": 2,
    "explain": [
      "Diễn tả một hành động hoặc trạng thái kéo dài không ngừng, không thay đổi."
    ],
    "usage": "Phó từ, đứng TRƯỚC động từ/tính từ mà nó bổ nghĩa: 一直 + V/Adj (一直玩儿, 一直想).",
    "collo": [
      "一直玩儿",
      "一直想去",
      "一直没有"
    ],
    "ex_zh": "你一直玩儿电脑游戏，作业写完了吗？",
    "ex_py": "Nǐ yìzhí wánr diànnǎo yóuxì, zuòyè xiěwán le ma?",
    "ex_vn": "Con chơi game máy tính suốt vậy, bài tập làm xong chưa?",
    "exList": [
      {
        "zh": "你一直玩儿电脑游戏，作业写完了吗？",
        "py": "Nǐ yìzhí wánr diànnǎo yóuxì, zuòyè xiěwán le ma?",
        "vn": "Con chơi game máy tính suốt vậy, bài tập làm xong chưa?"
      },
      {
        "zh": "南方我一直想去看看。",
        "py": "Nánfāng wǒ yìzhí xiǎng qù kànkan.",
        "vn": "Miền Nam tôi vẫn luôn muốn đi xem thử."
      },
      {
        "zh": "他一直在办公室工作。",
        "py": "Tā yìzhí zài bàngōngshì gōngzuò.",
        "vn": "Anh ấy làm việc suốt trong văn phòng."
      }
    ],
    "hanzi": [
      {
        "c": "直",
        "p": "zhí",
        "type": "独体字 · Chữ đơn (chỉ sự)",
        "st": 8,
        "ord": "十+目 trên → 一 dưới",
        "rad": "目 (mục – mắt)",
        "mean": "thẳng, liên tục",
        "tip": "Mắt 目 nhìn thẳng theo một đường thẳng 一 không lệch hướng → nghĩa THẲNG, mở rộng thành LIÊN TỤC không đổi.",
        "cf": "真 (zhēn – \"thật\", hình gần giống\")",
        "w": "一直 / 直接 / 直走"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì trời mưa suốt nên chúng tôi không thể đi leo núi được.",
        "answer": "因为雨一直下，所以我们没能去爬山。",
        "answerPy": "Yīnwèi yǔ yìzhí xià, suǒyǐ wǒmen méi néng qù páshān.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tuy đã ôn tập liên tục nhưng cô ấy vẫn thấy lo lắng.",
        "answer": "虽然她一直在复习，但是还是觉得着急。",
        "answerPy": "Suīrán tā yìzhí zài fùxí, dànshì háishi juéde zháojí.",
        "note": "虽然……但是…… diễn tả sự tương phản.",
        "pair": "虽然……但是……"
      }
    ],
    "colloFull": [
      {
        "zh": "一直想去",
        "py": "yīzhí xiǎng qù",
        "vn": "luôn muốn đi"
      },
      {
        "zh": "一直没有",
        "py": "yīzhí méiyǒu",
        "vn": "mãi vẫn chưa có"
      },
      {
        "zh": "一直在家",
        "py": "yīzhí zài jiā",
        "vn": "suốt ở nhà"
      },
      {
        "zh": "一直下雨",
        "py": "yīzhí xià yǔ",
        "vn": "mưa suốt"
      },
      {
        "zh": "一直往前走",
        "py": "yīzhí wǎng qián zǒu",
        "vn": "đi thẳng về phía trước"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 一直 + V",
        "m": "Ai đó … suốt, liên tục"
      },
      {
        "s": "一直 + 往前走",
        "m": "Đi thẳng — nghĩa chỉ phương hướng"
      }
    ]
  },
  {
    "n": 6,
    "zh": "游戏",
    "py": "yóuxì",
    "pos": "Danh từ",
    "vn": "trò chơi",
    "hv": "du hí",
    "em": "🎮",
    "lesson": 2,
    "explain": [
      "Hoạt động giải trí, thường chỉ trò chơi điện tử/máy tính trong ngữ cảnh hiện đại."
    ],
    "usage": "Danh từ; thường kết hợp với động từ 玩儿 (chơi): 玩儿 + 游戏.",
    "collo": [
      "玩儿游戏",
      "电脑游戏",
      "手机游戏"
    ],
    "ex_zh": "你一直玩儿电脑游戏，作业写完了吗？",
    "ex_py": "Nǐ yìzhí wánr diànnǎo yóuxì, zuòyè xiěwán le ma?",
    "ex_vn": "Con chơi game máy tính suốt vậy, bài tập làm xong chưa?",
    "exList": [
      {
        "zh": "你一直玩儿电脑游戏，作业写完了吗？",
        "py": "Nǐ yìzhí wánr diànnǎo yóuxì, zuòyè xiěwán le ma?",
        "vn": "Con chơi game máy tính suốt vậy, bài tập làm xong chưa?"
      },
      {
        "zh": "那也不能一直玩儿啊。",
        "py": "Nà yě bù néng yìzhí wánr a.",
        "vn": "Vậy cũng không thể chơi mãi được."
      },
      {
        "zh": "弟弟很喜欢玩儿手机游戏。",
        "py": "Dìdi hěn xǐhuan wánr shǒujī yóuxì.",
        "vn": "Em trai rất thích chơi game trên điện thoại."
      }
    ],
    "hanzi": [
      {
        "c": "戏",
        "p": "xì",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "又 (hựu) trái → 戈 (qua) phải",
        "rad": "戈 (qua – vũ khí)",
        "mean": "trò chơi; tuồng, kịch",
        "tip": "又(tay) cầm 戈(vũ khí đồ chơi) → diễn tả các trò TRÒ CHƠI, DIỄN KỊCH thời cổ.",
        "cf": "哉 (zāi – trợ từ cổ, cũng có 戈\")",
        "w": "游戏 / 做游戏 / 电脑游戏"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn làm xong bài tập thì có thể chơi game một lúc.",
        "answer": "如果你写完了作业，就可以玩儿一会儿游戏。",
        "answerPy": "Rúguǒ nǐ xiěwánle zuòyè, jiù kěyǐ wánr yíhuìr yóuxì.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần đừng chơi game quá nhiều thì mẹ sẽ không lo lắng.",
        "answer": "只要你别玩儿太多游戏，妈妈就不会着急。",
        "answerPy": "Zhǐyào nǐ bié wánr tài duō yóuxì, māma jiù bú huì zháojí.",
        "note": "只要……就…… diễn tả điều kiện đủ.",
        "pair": "只要……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "玩儿游戏",
        "py": "wánr yóuxì",
        "vn": "chơi trò chơi"
      },
      {
        "zh": "电脑游戏",
        "py": "diànnǎo yóuxì",
        "vn": "trò chơi máy tính"
      },
      {
        "zh": "手机游戏",
        "py": "shǒujī yóuxì",
        "vn": "game điện thoại"
      },
      {
        "zh": "好玩儿的游戏",
        "py": "hǎowánr de yóuxì",
        "vn": "trò chơi hay"
      },
      {
        "zh": "做游戏",
        "py": "zuò yóuxì",
        "vn": "chơi trò chơi (cùng nhau)"
      }
    ],
    "patterns": [
      {
        "s": "玩儿 + 游戏",
        "m": "Chơi game — dùng động từ 玩儿"
      },
      {
        "s": "loại + 游戏",
        "m": "电脑游戏, 手机游戏 — trò chơi loại gì"
      }
    ]
  },
  {
    "n": 7,
    "zh": "作业",
    "py": "zuòyè",
    "pos": "Danh từ",
    "vn": "bài tập về nhà",
    "hv": "tác nghiệp",
    "em": "📓",
    "lesson": 2,
    "explain": [
      "Bài tập giáo viên giao cho học sinh làm ở nhà."
    ],
    "usage": "Danh từ; thường kết hợp với động từ 写 (viết/làm) hoặc 做 (làm): 写作业, 做作业.",
    "collo": [
      "写作业",
      "做作业",
      "作业写完了"
    ],
    "ex_zh": "作业写完了吗？",
    "ex_py": "Zuòyè xiěwán le ma?",
    "ex_vn": "Bài tập làm xong chưa?",
    "exList": [
      {
        "zh": "作业写完了吗？",
        "py": "Zuòyè xiěwán le ma?",
        "vn": "Bài tập làm xong chưa?"
      },
      {
        "zh": "都写完了。",
        "py": "Dōu xiěwán le.",
        "vn": "Đều làm xong hết rồi."
      },
      {
        "zh": "我不能跟你出去玩儿，明天的汉语课我还没做作业。",
        "py": "Wǒ bù néng gēn nǐ chūqu wánr, míngtiān de Hànyǔ kè wǒ hái méi zuò zuòyè.",
        "vn": "Tôi không thể đi chơi cùng bạn, bài tập cho tiết tiếng Trung ngày mai tôi vẫn chưa làm."
      }
    ],
    "hanzi": [
      {
        "c": "业",
        "p": "yè",
        "type": "独体字 · Chữ đơn (giản thể)",
        "st": 5,
        "ord": "nét liền",
        "rad": "一 (nhất)",
        "mean": "nghề nghiệp; công việc",
        "tip": "Chữ giản thể mô phỏng hình cái giá gỗ để treo chuông khánh thời cổ, nơi thực hiện công việc → mở rộng thành CÔNG VIỆC, BÀI VỞ.",
        "cf": "亚 (yà – \"châu Á\", hình dáng gần giống\")",
        "w": "作业 / 工作 / 毕业"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì bài tập còn nhiều nên tôi không có thời gian chơi game.",
        "answer": "因为作业还很多，所以我没有时间玩儿游戏。",
        "answerPy": "Yīnwèi zuòyè hái hěn duō, suǒyǐ wǒ méiyǒu shíjiān wánr yóuxì.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn làm xong bài tập sớm thì có thể đi ngủ sớm.",
        "answer": "如果你早点儿写完作业，就可以早点儿睡觉。",
        "answerPy": "Rúguǒ nǐ zǎo diǎnr xiěwán zuòyè, jiù kěyǐ zǎo diǎnr shuìjiào.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "写作业",
        "py": "xiě zuòyè",
        "vn": "viết bài tập"
      },
      {
        "zh": "做作业",
        "py": "zuò zuòyè",
        "vn": "làm bài tập"
      },
      {
        "zh": "作业写完了",
        "py": "zuòyè xiě wán le",
        "vn": "làm xong bài rồi"
      },
      {
        "zh": "很多作业",
        "py": "hěn duō zuòyè",
        "vn": "rất nhiều bài tập"
      },
      {
        "zh": "交作业",
        "py": "jiāo zuòyè",
        "vn": "nộp bài"
      }
    ],
    "patterns": [
      {
        "s": "写 / 做 + 作业",
        "m": "Làm bài tập về nhà"
      },
      {
        "s": "作业 + 写完了",
        "m": "Bài tập đã làm xong — 完 là bổ ngữ kết quả"
      }
    ]
  },
  {
    "n": 8,
    "zh": "着急",
    "py": "zháojí",
    "pos": "Tính từ",
    "vn": "lo lắng, sốt ruột",
    "hv": "trước cấp",
    "em": "😟",
    "lesson": 2,
    "explain": [
      "Cảm giác không yên tâm, muốn giải quyết ngay một việc gì đó gấp gáp."
    ],
    "usage": "Tính từ, làm vị ngữ với 很/别/一点儿也不: 很着急, 别着急 (đừng lo), 一点儿也不着急 (không lo chút nào).",
    "collo": [
      "别着急",
      "很着急",
      "一点儿也不着急"
    ],
    "ex_zh": "你怎么一点儿也不着急？",
    "ex_py": "Nǐ zěnme yìdiǎnr yě bù zháojí?",
    "ex_vn": "Sao con không lo lắng chút nào vậy?",
    "exList": [
      {
        "zh": "你怎么一点儿也不着急？",
        "py": "Nǐ zěnme yìdiǎnr yě bù zháojí?",
        "vn": "Sao con không lo lắng chút nào vậy?"
      },
      {
        "zh": "如果你着急，我们就先走吧。",
        "py": "Rúguǒ nǐ zháojí, wǒmen jiù xiān zǒu ba.",
        "vn": "Nếu bạn gấp thì chúng ta đi trước đi."
      },
      {
        "zh": "考试快到了，他很着急。",
        "py": "Kǎoshì kuài dào le, tā hěn zháojí.",
        "vn": "Kỳ thi sắp đến rồi, anh ấy rất lo lắng."
      }
    ],
    "hanzi": [
      {
        "c": "急",
        "p": "jí",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "刍+勹 trên → 心 dưới",
        "rad": "心 (tâm – trái tim)",
        "mean": "gấp, vội, lo lắng",
        "tip": "Bộ tâm 心 (trong lòng) ở dưới, phần trên mô phỏng trạng thái GẤP GÁP → trong lòng nôn nóng, VỘI VÃ.",
        "cf": "忽 (hū – \"bỗng nhiên\", cũng có bộ 心\")",
        "w": "着急 / 急事 / 急忙"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì bài tập chưa làm xong nên cậu bé rất lo lắng.",
        "answer": "因为作业还没写完，所以孩子很着急。",
        "answerPy": "Yīnwèi zuòyè hái méi xiěwán, suǒyǐ háizi hěn zháojí.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần bạn ôn tập sớm thì sẽ không phải lo lắng nữa.",
        "answer": "只要你早点儿复习，就不用着急了。",
        "answerPy": "Zhǐyào nǐ zǎo diǎnr fùxí, jiù búyòng zháojí le.",
        "note": "只要……就…… diễn tả điều kiện đủ.",
        "pair": "只要……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "别着急",
        "py": "bié zháojí",
        "vn": "đừng vội"
      },
      {
        "zh": "很着急",
        "py": "hěn zháojí",
        "vn": "rất sốt ruột"
      },
      {
        "zh": "不着急",
        "py": "bù zháojí",
        "vn": "không vội"
      },
      {
        "zh": "着急去",
        "py": "zháojí qù",
        "vn": "vội đi"
      },
      {
        "zh": "妈妈很着急",
        "py": "māma hěn zháojí",
        "vn": "mẹ rất lo"
      }
    ],
    "patterns": [
      {
        "s": "别 + 着急",
        "m": "Đừng vội, đừng lo — lời trấn an"
      },
      {
        "s": "着急 (sốt ruột) khác 忙 (bận)"
      }
    ]
  },
  {
    "n": 9,
    "zh": "复习",
    "py": "fùxí",
    "pos": "Động từ",
    "vn": "ôn tập",
    "hv": "phục tập",
    "em": "📖",
    "lesson": 2,
    "explain": [
      "Xem lại, học lại những kiến thức đã học để ghi nhớ kỹ hơn."
    ],
    "usage": "Động từ, có thể theo sau bởi tân ngữ (复习课文) hoặc kết quả bổ ngữ 好 (复习好了 = ôn xong và tốt).",
    "collo": [
      "复习好了",
      "复习课文",
      "早就复习了"
    ],
    "ex_zh": "我早就复习好了。",
    "ex_py": "Wǒ zǎo jiù fùxí hǎo le.",
    "ex_vn": "Con đã ôn xong từ lâu rồi.",
    "exList": [
      {
        "zh": "我早就复习好了。",
        "py": "Wǒ zǎo jiù fùxí hǎo le.",
        "vn": "Con đã ôn xong từ lâu rồi."
      },
      {
        "zh": "明天不是有考试吗？",
        "py": "Míngtiān bú shì yǒu kǎoshì ma?",
        "vn": "Ngày mai chẳng phải có thi sao?"
      },
      {
        "zh": "考试快到了，你复习得怎么样？",
        "py": "Kǎoshì kuài dào le, nǐ fùxí de zěnmeyàng?",
        "vn": "Kỳ thi sắp đến rồi, bạn ôn tập thế nào rồi?"
      }
    ],
    "hanzi": [
      {
        "c": "习",
        "p": "xí",
        "type": "独体字 · Chữ đơn (giản thể)",
        "st": 3,
        "ord": "nét liền",
        "rad": "乙 (ất)",
        "mean": "học tập, luyện tập",
        "tip": "Chữ giản thể tượng hình cánh chim non tập bay lặp đi lặp lại → nghĩa LUYỆN TẬP, ÔN LẠI nhiều lần.",
        "cf": "刁 (diāo – \"xảo trá\", hình gần giống\")",
        "w": "复习 / 学习 / 习惯"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì tôi đã ôn tập kỹ nên không còn lo lắng về kỳ thi nữa.",
        "answer": "因为我已经复习好了，所以不再担心考试了。",
        "answerPy": "Yīnwèi wǒ yǐjīng fùxí hǎo le, suǒyǐ bú zài dānxīn kǎoshì le.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn chưa ôn tập xong thì đừng đi chơi game nữa.",
        "answer": "如果你还没复习好，就别去玩儿游戏了。",
        "answerPy": "Rúguǒ nǐ hái méi fùxí hǎo, jiù bié qù wánr yóuxì le.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "复习课文",
        "py": "fùxí kè wén",
        "vn": "ôn bài đọc"
      },
      {
        "zh": "复习好了",
        "py": "fùxí hǎo le",
        "vn": "ôn xong rồi"
      },
      {
        "zh": "认真复习",
        "py": "rènzhēn fùxí",
        "vn": "ôn tập nghiêm túc"
      },
      {
        "zh": "复习汉语",
        "py": "fùxí Hànyǔ",
        "vn": "ôn tiếng Trung"
      },
      {
        "zh": "复习一下",
        "py": "fùxí yíxià",
        "vn": "ôn lại một chút"
      }
    ],
    "patterns": [
      {
        "s": "复习 + N",
        "m": "Ôn tập cái gì"
      },
      {
        "s": "复习 ↔ 预习",
        "m": "Ôn lại bài cũ ↔ chuẩn bị bài mới"
      }
    ]
  },
  {
    "n": 10,
    "zh": "南方",
    "py": "nánfāng",
    "pos": "Danh từ",
    "vn": "phía nam, miền Nam",
    "hv": "nam phương",
    "em": "🧭",
    "lesson": 3,
    "explain": [
      "Khu vực phía nam của một quốc gia/vùng đất, thường được nói tắt là 南."
    ],
    "usage": "Danh từ chỉ phương hướng/khu vực; đối lập với 北方 (miền Bắc). Có thể dùng 南 độc lập hoặc 南方 đầy đủ.",
    "collo": [
      "去南方",
      "南方人",
      "南方天气"
    ],
    "ex_zh": "南方啊，我们去年就是这个时候去的。",
    "ex_py": "Nánfāng a, wǒmen qùnián jiù shì zhège shíhou qù de.",
    "ex_vn": "Miền Nam đấy, năm ngoái chúng tôi cũng đi vào lúc này.",
    "exList": [
      {
        "zh": "南方啊，我们去年就是这个时候去的。",
        "py": "Nánfāng a, wǒmen qùnián jiù shì zhège shíhou qù de.",
        "vn": "Miền Nam đấy, năm ngoái chúng tôi cũng đi vào lúc này."
      },
      {
        "zh": "南方太热了，北方好一些，不冷也不热。",
        "py": "Nánfāng tài rè le, běifāng hǎo yìxiē, bù lěng yě bú rè.",
        "vn": "Miền Nam nóng quá, miền Bắc dễ chịu hơn, không lạnh cũng không nóng."
      },
      {
        "zh": "南方我一直想去看看。",
        "py": "Nánfāng wǒ yìzhí xiǎng qù kànkan.",
        "vn": "Miền Nam tôi vẫn luôn muốn đi xem thử."
      }
    ],
    "hanzi": [
      {
        "c": "南",
        "p": "nán",
        "type": "独体字 · Chữ đơn (chỉ sự)",
        "st": 9,
        "ord": "nét liền",
        "rad": "十 (thập)",
        "mean": "phía nam",
        "tip": "Chữ cổ vốn mô phỏng hình một loại nhạc cụ treo hướng về phía có ánh nắng ấm → PHƯƠNG NAM (hướng mặt trời, ấm áp).",
        "cf": "击 (jī – \"đánh\", không liên quan nghĩa\")",
        "w": "南方 / 南边 / 东南"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì miền Nam nóng quá nên chúng tôi quyết định đi miền Bắc.",
        "answer": "因为南方太热了，所以我们决定去北方。",
        "answerPy": "Yīnwèi nánfāng tài rè le, suǒyǐ wǒmen juédìng qù běifāng.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tuy miền Nam nóng nhưng tôi vẫn rất thích đi du lịch ở đó.",
        "answer": "虽然南方很热，但是我还是很喜欢去那儿旅游。",
        "answerPy": "Suīrán nánfāng hěn rè, dànshì wǒ háishi hěn xǐhuan qù nàr lǚyóu.",
        "note": "虽然……但是…… diễn tả sự tương phản.",
        "pair": "虽然……但是……"
      }
    ],
    "colloFull": [
      {
        "zh": "去南方",
        "py": "qù nánfāng",
        "vn": "đi miền Nam"
      },
      {
        "zh": "南方人",
        "py": "nánfāng rén",
        "vn": "người miền Nam"
      },
      {
        "zh": "南方的天气",
        "py": "nánfāng de tiānqì",
        "vn": "thời tiết miền Nam"
      },
      {
        "zh": "在南方",
        "py": "zài nánfāng",
        "vn": "ở miền Nam"
      },
      {
        "zh": "南方很热",
        "py": "nánfāng hěn rè",
        "vn": "miền Nam rất nóng"
      }
    ],
    "patterns": [
      {
        "s": "南方 ↔ 北方",
        "m": "Miền Nam ↔ miền Bắc"
      },
      {
        "s": "南方 + 人 / 菜 / 天气",
        "m": "Người, món ăn, thời tiết miền Nam"
      }
    ]
  },
  {
    "n": 11,
    "zh": "北方",
    "py": "běifāng",
    "pos": "Danh từ",
    "vn": "phía bắc, miền Bắc",
    "hv": "bắc phương",
    "em": "🧭",
    "lesson": 3,
    "explain": [
      "Khu vực phía bắc của một quốc gia/vùng đất, đối lập với 南方 (miền Nam)."
    ],
    "usage": "Danh từ chỉ phương hướng/khu vực, cách dùng tương tự 南方.",
    "collo": [
      "北方人",
      "北方好一些",
      "去北方"
    ],
    "ex_zh": "南方太热了，北方好一些，不冷也不热。",
    "ex_py": "Nánfāng tài rè le, běifāng hǎo yìxiē, bù lěng yě bú rè.",
    "ex_vn": "Miền Nam nóng quá, miền Bắc dễ chịu hơn, không lạnh cũng không nóng.",
    "exList": [
      {
        "zh": "南方太热了，北方好一些，不冷也不热。",
        "py": "Nánfāng tài rè le, běifāng hǎo yìxiē, bù lěng yě bú rè.",
        "vn": "Miền Nam nóng quá, miền Bắc dễ chịu hơn, không lạnh cũng không nóng."
      },
      {
        "zh": "我是北方人。",
        "py": "Wǒ shì běifāngrén.",
        "vn": "Tôi là người miền Bắc."
      },
      {
        "zh": "冬天北方很冷。",
        "py": "Dōngtiān běifāng hěn lěng.",
        "vn": "Mùa đông miền Bắc rất lạnh."
      }
    ],
    "hanzi": [
      {
        "c": "北",
        "p": "běi",
        "type": "左右结构 · Trái-phải",
        "st": 5,
        "ord": "两个\"匕\" đối lưng nhau",
        "rad": "匕 (chuỷ)",
        "mean": "phía bắc",
        "tip": "Hình vẽ cổ hai người quay lưng vào nhau → hướng NGƯỢC với hướng mặt trời (nam) = PHƯƠNG BẮC.",
        "cf": "比 (bǐ – \"so sánh\", hình gần giống nhưng quay cùng chiều\")",
        "w": "北方 / 北边 / 东北"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần mùa đông đến thì miền Bắc sẽ rất lạnh.",
        "answer": "只要冬天一到，北方就会很冷。",
        "answerPy": "Zhǐyào dōngtiān yí dào, běifāng jiù huì hěn lěng.",
        "note": "只要……就…… diễn tả điều kiện đủ.",
        "pair": "只要……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Vì miền Bắc không nóng cũng không lạnh nên nhiều người thích sống ở đó.",
        "answer": "因为北方不冷也不热，所以很多人喜欢住在那儿。",
        "answerPy": "Yīnwèi běifāng bù lěng yě bú rè, suǒyǐ hěn duō rén xǐhuan zhù zài nàr.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      }
    ],
    "colloFull": [
      {
        "zh": "去北方",
        "py": "qù běifāng",
        "vn": "đi miền Bắc"
      },
      {
        "zh": "北方人",
        "py": "běifāng rén",
        "vn": "người miền Bắc"
      },
      {
        "zh": "北方很冷",
        "py": "běifāng hěn lěng",
        "vn": "miền Bắc rất lạnh"
      },
      {
        "zh": "北方的冬天",
        "py": "běifāng de dōng tiān",
        "vn": "mùa đông miền Bắc"
      },
      {
        "zh": "在北方住",
        "py": "zài běifāng zhù",
        "vn": "sống ở miền Bắc"
      }
    ],
    "patterns": [
      {
        "s": "北方 + 冷 / 南方 + 热",
        "m": "Miền Bắc lạnh, miền Nam nóng"
      },
      {
        "s": "北 (bắc) · 南 (nam) · 东 (đông) · 西 (tây)"
      }
    ]
  },
  {
    "n": 12,
    "zh": "面包",
    "py": "miànbāo",
    "pos": "Danh từ",
    "vn": "bánh mì",
    "hv": "diện bao",
    "em": "🍞",
    "lesson": 4,
    "explain": [
      "Loại thực phẩm làm từ bột mì nướng lên, dùng để ăn sáng hoặc ăn nhẹ."
    ],
    "usage": "Danh từ; lượng từ đi kèm là 个 hoặc 块: 一个面包, 一块面包.",
    "collo": [
      "买面包",
      "一个面包",
      "面包便宜"
    ],
    "ex_zh": "今天的面包真便宜。",
    "ex_py": "Jīntiān de miànbāo zhēn piányi.",
    "ex_vn": "Bánh mì hôm nay rẻ thật.",
    "exList": [
      {
        "zh": "今天的面包真便宜。",
        "py": "Jīntiān de miànbāo zhēn piányi.",
        "vn": "Bánh mì hôm nay rẻ thật."
      },
      {
        "zh": "是啊，那我们多买几个吧！",
        "py": "Shì a, nà wǒmen duō mǎi jǐ ge ba!",
        "vn": "Đúng đấy, vậy chúng ta mua thêm vài cái đi!"
      },
      {
        "zh": "水果、面包、茶都准备好了，我们还带什么？",
        "py": "Shuǐguǒ, miànbāo, chá dōu zhǔnbèi hǎo le, wǒmen hái dài shénme?",
        "vn": "Trái cây, bánh mì, trà đều chuẩn bị xong rồi, chúng ta còn mang gì nữa?"
      }
    ],
    "hanzi": [
      {
        "c": "包",
        "p": "bāo",
        "type": "半包围结构 · Bán bao vây",
        "st": 5,
        "ord": "勹 bao ngoài → 巳 trong",
        "rad": "勹 (bao – bao bọc)",
        "mean": "gói, bọc; bánh bao/bánh mì",
        "tip": "Bộ 勹(bao bọc) ôm lấy phần trong → hình ảnh vật gì đó được BỌC LẠI, mở rộng thành các loại bánh có lớp vỏ bọc.",
        "cf": "色 (sè – \"màu sắc\", không liên quan\")",
        "w": "面包 / 书包 / 面包车"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì bánh mì ở cửa hàng này rất ngon nên tôi thường xuyên mua.",
        "answer": "因为这家店的面包很好吃，所以我常常买。",
        "answerPy": "Yīnwèi zhè jiā diàn de miànbāo hěn hǎochī, suǒyǐ wǒ chángcháng mǎi.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu bánh mì hết rồi thì chúng ta mua trái cây thay thế vậy.",
        "answer": "如果面包卖完了，我们就买水果代替吧。",
        "answerPy": "Rúguǒ miànbāo màiwán le, wǒmen jiù mǎi shuǐguǒ dàitì ba.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "买面包",
        "py": "mǎi miànbāo",
        "vn": "mua bánh mì"
      },
      {
        "zh": "一个面包",
        "py": "yí gè miànbāo",
        "vn": "một cái bánh mì"
      },
      {
        "zh": "吃面包",
        "py": "chī miànbāo",
        "vn": "ăn bánh mì"
      },
      {
        "zh": "面包很好吃",
        "py": "miànbāo hěn hǎochī",
        "vn": "bánh mì rất ngon"
      },
      {
        "zh": "面包和牛奶",
        "py": "miànbāo hé niúnǎi",
        "vn": "bánh mì và sữa"
      }
    ],
    "patterns": [
      {
        "s": "một + 个 + 面包",
        "m": "Một cái bánh mì"
      },
      {
        "s": "面 + 包",
        "m": "Bọc (包) bột mì (面)"
      }
    ]
  },
  {
    "n": 13,
    "zh": "带",
    "py": "dài",
    "pos": "Động từ",
    "vn": "mang theo",
    "hv": "đái",
    "em": "🎒",
    "lesson": 4,
    "explain": [
      "Cầm, đem theo một vật gì đó khi di chuyển từ nơi này đến nơi khác."
    ],
    "usage": "Động từ, theo sau là tân ngữ chỉ vật được mang theo: 带 + [vật] (带地图, 带钱).",
    "collo": [
      "带地图",
      "带钱",
      "多带几件"
    ],
    "ex_zh": "再多带几件衣服吧。",
    "ex_py": "Zài duō dài jǐ jiàn yīfu ba.",
    "ex_vn": "Mang thêm vài bộ quần áo nữa đi.",
    "exList": [
      {
        "zh": "再多带几件衣服吧。",
        "py": "Zài duō dài jǐ jiàn yīfu ba.",
        "vn": "Mang thêm vài bộ quần áo nữa đi."
      },
      {
        "zh": "手机、电脑、地图，一个也不能少。",
        "py": "Shǒujī, diànnǎo, dìtú, yí ge yě bù néng shǎo.",
        "vn": "Điện thoại, máy tính, bản đồ, một cái cũng không thể thiếu."
      },
      {
        "zh": "我没带地图，我们问问那边的游客吧。",
        "py": "Wǒ méi dài dìtú, wǒmen wènwen nàbiān de yóukè ba.",
        "vn": "Tôi không mang bản đồ, chúng ta hỏi thử du khách đằng kia đi."
      }
    ],
    "hanzi": [
      {
        "c": "带",
        "p": "dài",
        "type": "独体字 · Chữ đơn (tượng hình)",
        "st": 9,
        "ord": "nét liền, hình dây lưng",
        "rad": "巾 (cân – khăn, vải)",
        "mean": "mang, đeo; dải, đai",
        "tip": "Chữ tượng hình mô phỏng chiếc DÂY LƯNG/dải vải đeo quanh người → mở rộng thành động từ MANG THEO.",
        "cf": "常 (cháng – \"thường xuyên\", không liên quan\")",
        "w": "带东西 / 带钱 / 带路"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì trời sắp mưa nên bạn nhớ mang theo ô nhé.",
        "answer": "因为要下雨了，所以你记得带把伞。",
        "answerPy": "Yīnwèi yào xiàyǔ le, suǒyǐ nǐ jìde dài bǎ sǎn.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn không mang theo tiền thì tôi cho bạn mượn.",
        "answer": "如果你没带钱，我就借给你吧。",
        "answerPy": "Rúguǒ nǐ méi dài qián, wǒ jiù jiè gěi nǐ ba.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "带地图",
        "py": "dài dìtú",
        "vn": "mang bản đồ"
      },
      {
        "zh": "带钱",
        "py": "dài qián",
        "vn": "mang tiền"
      },
      {
        "zh": "带伞",
        "py": "dài sǎn",
        "vn": "mang ô"
      },
      {
        "zh": "忘了带",
        "py": "wàng le dài",
        "vn": "quên mang"
      },
      {
        "zh": "多带几件",
        "py": "duō dài jǐ jiàn",
        "vn": "mang thêm mấy cái"
      }
    ],
    "patterns": [
      {
        "s": "带 + N",
        "m": "Mang theo cái gì"
      },
      {
        "s": "忘了 + 带 + N",
        "m": "Quên mang cái gì"
      }
    ]
  },
  {
    "n": 14,
    "zh": "地图",
    "py": "dìtú",
    "pos": "Danh từ",
    "vn": "bản đồ",
    "hv": "địa đồ",
    "em": "🗺️",
    "lesson": 4,
    "explain": [
      "Bản vẽ thể hiện vị trí địa lý, đường xá, khu vực... dùng để tìm đường."
    ],
    "usage": "Danh từ; lượng từ đi kèm là 张 (tấm): 一张地图.",
    "collo": [
      "一张地图",
      "带地图",
      "看地图"
    ],
    "ex_zh": "手机、电脑、地图，一个也不能少。",
    "ex_py": "Shǒujī, diànnǎo, dìtú, yí ge yě bù néng shǎo.",
    "ex_vn": "Điện thoại, máy tính, bản đồ, một cái cũng không thể thiếu.",
    "exList": [
      {
        "zh": "手机、电脑、地图，一个也不能少。",
        "py": "Shǒujī, diànnǎo, dìtú, yí ge yě bù néng shǎo.",
        "vn": "Điện thoại, máy tính, bản đồ, một cái cũng không thể thiếu."
      },
      {
        "zh": "别着急，车上有电子地图。",
        "py": "Bié zháojí, chē shang yǒu diànzǐ dìtú.",
        "vn": "Đừng lo, trên xe có bản đồ điện tử."
      },
      {
        "zh": "不用，我就是地图，你问我吧。",
        "py": "Búyòng, wǒ jiù shì dìtú, nǐ wèn wǒ ba.",
        "vn": "Không cần đâu, tôi chính là bản đồ, bạn cứ hỏi tôi đi."
      }
    ],
    "hanzi": [
      {
        "c": "图",
        "p": "tú",
        "type": "半包围结构 · Bán bao vây (giản thể)",
        "st": 8,
        "ord": "囗 bao ngoài → 冬 (biến thể) trong",
        "rad": "囗 (vi – bao quanh)",
        "mean": "hình vẽ, bản đồ",
        "tip": "Bộ 囗(khung bao quanh, như đường biên giới) chứa hình vẽ bên trong → BẢN ĐỒ, HÌNH VẼ khu vực.",
        "cf": "因 (yīn – \"nguyên nhân\", cũng có 囗\")",
        "w": "地图 / 图书馆 / 画图"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì không mang bản đồ nên chúng tôi đã đi lạc đường.",
        "answer": "因为没带地图，所以我们走错路了。",
        "answerPy": "Yīnwèi méi dài dìtú, suǒyǐ wǒmen zǒucuò lù le.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu bạn không rành đường thì hãy mang theo bản đồ điện tử.",
        "answer": "如果你不认识路，就带上电子地图吧。",
        "answerPy": "Rúguǒ nǐ bú rènshi lù, jiù dàishang diànzǐ dìtú ba.",
        "note": "如果……就…… diễn tả giả thiết — kết quả.",
        "pair": "如果……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "一张地图",
        "py": "yì zhāng dìtú",
        "vn": "một tấm bản đồ"
      },
      {
        "zh": "带地图",
        "py": "dài dìtú",
        "vn": "mang bản đồ"
      },
      {
        "zh": "看地图",
        "py": "kàn dìtú",
        "vn": "xem bản đồ"
      },
      {
        "zh": "中国地图",
        "py": "Zhōngguó dìtú",
        "vn": "bản đồ Trung Quốc"
      },
      {
        "zh": "地图上",
        "py": "dìtú shàng",
        "vn": "trên bản đồ"
      }
    ],
    "patterns": [
      {
        "s": "một + 张 + 地图",
        "m": "Lượng từ 张 cho vật phẳng mỏng"
      },
      {
        "s": "地 + 图",
        "m": "Hình vẽ (图) mặt đất (地)"
      }
    ]
  },
  {
    "n": 15,
    "zh": "搬",
    "py": "bān",
    "pos": "Động từ",
    "vn": "dọn, dời, chuyển (nhà/đồ)",
    "hv": "ban",
    "em": "📦",
    "lesson": 4,
    "explain": [
      "Di chuyển một vật (thường nặng/cồng kềnh) hoặc chuyển nơi ở từ chỗ này sang chỗ khác."
    ],
    "usage": "Động từ, có thể đi với tân ngữ 家 (搬家 = chuyển nhà) hoặc vật cụ thể (搬东西 = khuân đồ).",
    "collo": [
      "搬家",
      "搬东西",
      "不是搬家"
    ],
    "ex_zh": "我们是去旅游，不是搬家，还是少带一些吧。",
    "ex_py": "Wǒmen shì qù lǚyóu, bú shì bān jiā, háishi shǎo dài yìxiē ba.",
    "ex_vn": "Chúng ta là đi du lịch, không phải chuyển nhà, thôi mang ít thôi.",
    "exList": [
      {
        "zh": "我们是去旅游，不是搬家，还是少带一些吧。",
        "py": "Wǒmen shì qù lǚyóu, bú shì bān jiā, háishi shǎo dài yìxiē ba.",
        "vn": "Chúng ta là đi du lịch, không phải chuyển nhà, thôi mang ít thôi."
      },
      {
        "zh": "请问您打算什么时候搬？",
        "py": "Qǐngwèn nín dǎsuàn shénme shíhou bān?",
        "vn": "Xin hỏi anh định khi nào chuyển nhà?"
      },
      {
        "zh": "这么多东西，你怎么一个人搬？",
        "py": "Zhème duō dōngxi, nǐ zěnme yí ge rén bān?",
        "vn": "Nhiều đồ vậy, sao bạn khuân một mình được?"
      }
    ],
    "hanzi": [
      {
        "c": "搬",
        "p": "bān",
        "type": "左右结构 · Trái-phải",
        "st": 13,
        "ord": "扌 (thủ) trái → 般 (bàn) phải",
        "rad": "扌 (thủ – bàn tay)",
        "mean": "khuân, dời, chuyển",
        "tip": "Bộ tay 扌 + 般(loại, kiểu — vốn chỉ thuyền) → dùng TAY di chuyển đồ vật từ nơi này sang nơi khác.",
        "cf": "船 (chuán – \"thuyền\", cũng chứa 舟 gần 般\")",
        "w": "搬家 / 搬东西 / 搬走"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì nhà mới gần công ty hơn nên tuần sau chúng tôi sẽ chuyển nhà.",
        "answer": "因为新家离公司更近，所以我们下周要搬家。",
        "answerPy": "Yīnwèi xīn jiā lí gōngsī gèng jìn, suǒyǐ wǒmen xià zhōu yào bān jiā.",
        "note": "因为……所以…… nêu nguyên nhân — kết quả.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chỉ cần bạn giúp tôi khuân đồ thì tôi sẽ mời bạn ăn cơm.",
        "answer": "只要你帮我搬东西，我就请你吃饭。",
        "answerPy": "Zhǐyào nǐ bāng wǒ bān dōngxi, wǒ jiù qǐng nǐ chīfàn.",
        "note": "只要……就…… diễn tả điều kiện đủ.",
        "pair": "只要……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "搬家",
        "py": "bān jiā",
        "vn": "chuyển nhà"
      },
      {
        "zh": "搬东西",
        "py": "bān dōngxi",
        "vn": "khiêng đồ"
      },
      {
        "zh": "搬桌子",
        "py": "bān zhuōzi",
        "vn": "khiêng bàn"
      },
      {
        "zh": "搬到北京",
        "py": "bān dào Běijīng",
        "vn": "chuyển đến Bắc Kinh"
      },
      {
        "zh": "帮我搬",
        "py": "bāng wǒ bān",
        "vn": "giúp tôi khiêng"
      }
    ],
    "patterns": [
      {
        "s": "搬 + 家 / 东西",
        "m": "Chuyển nhà, khiêng đồ"
      },
      {
        "s": "搬到 + nơi chốn",
        "m": "Chuyển đến đâu"
      }
    ]
  },
  {
    "n": 16,
    "zh": "小丽",
    "py": "Xiǎolì",
    "pos": "Danh từ riêng",
    "vn": "chị Lệ (tên người)",
    "hv": "Tiểu Lệ",
    "em": "👧",
    "lesson": 1,
    "explain": [
      "Tên riêng của một nhân vật nữ trong bài hội thoại (nhân vật xuất hiện xuyên suốt các bài tiếp theo)."
    ],
    "usage": "Danh từ riêng chỉ tên người, dùng làm chủ ngữ hoặc tân ngữ trong câu như một danh từ bình thường.",
    "collo": [
      "小丽说",
      "跟小丽一起",
      "小丽的打算"
    ],
    "ex_zh": "小丽还没想好要不要跟你去呢。",
    "ex_py": "Xiǎolì hái méi xiǎnghǎo yào bu yào gēn nǐ qù ne.",
    "ex_vn": "Chị Lệ vẫn chưa nghĩ xong có nên đi cùng bạn hay không.",
    "exList": [
      {
        "zh": "小丽还没想好要不要跟你去呢。",
        "py": "Xiǎolì hái méi xiǎnghǎo yào bu yào gēn nǐ qù ne.",
        "vn": "Chị Lệ vẫn chưa nghĩ xong có nên đi cùng bạn hay không."
      },
      {
        "zh": "小丽，周末你有什么打算？",
        "py": "Xiǎolì, zhōumò nǐ yǒu shénme dǎsuàn?",
        "vn": "Chị Lệ ơi, cuối tuần chị có kế hoạch gì không?"
      }
    ]
  },
  {
    "n": 17,
    "zh": "小刚",
    "py": "Xiǎogāng",
    "pos": "Danh từ riêng",
    "vn": "anh Cương (tên người)",
    "hv": "Tiểu Cương",
    "em": "🧑",
    "lesson": 1,
    "explain": [
      "Tên riêng của một nhân vật nam trong bài hội thoại (nhân vật xuất hiện xuyên suốt các bài tiếp theo)."
    ],
    "usage": "Danh từ riêng chỉ tên người, dùng làm chủ ngữ hoặc tân ngữ trong câu như một danh từ bình thường.",
    "collo": [
      "小刚说",
      "跟小刚一起",
      "小刚的打算"
    ],
    "ex_zh": "小刚早就想好了。",
    "ex_py": "Xiǎogāng zǎo jiù xiǎnghǎo le.",
    "ex_vn": "Anh Cương đã nghĩ xong từ lâu rồi.",
    "exList": [
      {
        "zh": "小刚早就想好了。",
        "py": "Xiǎogāng zǎo jiù xiǎnghǎo le.",
        "vn": "Anh Cương đã nghĩ xong từ lâu rồi."
      },
      {
        "zh": "小刚，我们还带什么？",
        "py": "Xiǎogāng, wǒmen hái dài shénme?",
        "vn": "Anh Cương ơi, chúng ta còn mang gì nữa?"
      }
    ]
  }
];

const wuData = [
  {img:'📅',label:'周末',py:'zhōumò',letter:'A'},
  {img:'🎮',label:'游戏',py:'yóuxì',letter:'B'},
  {img:'📓',label:'作业',py:'zuòyè',letter:'C'},
  {img:'🍞',label:'面包',py:'miànbāo',letter:'D'},
  {img:'🗺️',label:'地图',py:'dìtú',letter:'E'},
  {img:'📦',label:'搬',py:'bān',letter:'F'},
];

var dialogData = [
  {scene:'谈周末的打算 · Nói về kế hoạch cuối tuần',
   preQuiz:[
     {q:'小刚周末打算做什么？',opts:['请小丽吃饭、看电影、喝咖啡','去旅游','搬家'],ans:0},
     {q:'小刚已经准备好了吗？',opts:['已经找好饭馆儿、买好电影票了','还没准备','忘记准备了'],ans:0},
     {q:'小丽答应跟小刚去了吗？',opts:['还没想好','答应了','拒绝了'],ans:0},
   ],
   lines:[
     {sp:1,zh:'周末你有什么打算？',py:'Zhōumò nǐ yǒu shénme dǎsuàn?',vn:'Cuối tuần bạn có kế hoạch gì?'},
     {sp:0,zh:'我早就想好了，请你吃饭、看电影、喝咖啡。',py:'Wǒ zǎo jiù xiǎnghǎo le, qǐng nǐ chī fàn, kàn diànyǐng, hē kāfēi.',vn:'Tôi đã nghĩ xong từ lâu rồi, mời bạn ăn cơm, xem phim, uống cà phê.'},
     {sp:1,zh:'请我？',py:'Qǐng wǒ?',vn:'Mời tôi à?'},
     {sp:0,zh:'是啊，我已经找好饭馆儿了，电影票也买好了。',py:'Shì a, wǒ yǐjīng zhǎohǎo fànguǎnr le, diànyǐngpiào yě mǎihǎo le.',vn:'Đúng vậy đấy, tôi đã tìm sẵn quán ăn rồi, vé xem phim cũng mua xong rồi.'},
     {sp:1,zh:'我还没想好要不要跟你去呢。',py:'Wǒ hái méi xiǎnghǎo yào bu yào gēn nǐ qù ne.',vn:'Tôi vẫn chưa nghĩ xong có nên đi cùng bạn hay không.'},
   ]},
  {scene:'在家 · Ở nhà',
   preQuiz:[
     {q:'儿子一直在做什么？',opts:['玩儿电脑游戏','写作业','看电视'],ans:0},
     {q:'儿子的作业写完了吗？',opts:['都写完了','还没写完','忘记写了'],ans:0},
     {q:'妈妈为什么问儿子？',opts:['明天有考试','儿子生病了','要出门了'],ans:0},
   ],
   lines:[
     {sp:1,zh:'你一直玩儿电脑游戏，作业写完了吗？',py:'Nǐ yìzhí wánr diànnǎo yóuxì, zuòyè xiěwán le ma?',vn:'Con chơi game máy tính suốt vậy, bài tập làm xong chưa?'},
     {sp:0,zh:'都写完了。',py:'Dōu xiěwán le.',vn:'Đều làm xong hết rồi.'},
     {sp:1,zh:'明天不是有考试吗？你怎么一点儿也不着急？',py:'Míngtiān bú shì yǒu kǎoshì ma? Nǐ zěnme yìdiǎnr yě bù zháojí?',vn:'Ngày mai chẳng phải có thi sao? Sao con không lo lắng chút nào vậy?'},
     {sp:0,zh:'我早就复习好了。',py:'Wǒ zǎo jiù fùxí hǎo le.',vn:'Con đã ôn xong từ lâu rồi.'},
     {sp:1,zh:'那也不能一直玩儿啊。',py:'Nà yě bù néng yìzhí wánr a.',vn:'Vậy cũng không thể chơi mãi được.'},
   ]},
  {scene:'聊旅游计划 · Nói về kế hoạch đi du lịch',
   preQuiz:[
     {q:'小丽下个月打算做什么？',opts:['去旅游','搬家','考试'],ans:0},
     {q:'小丽觉得哪儿最好玩儿？',opts:['南方','北方','没有想好'],ans:0},
     {q:'小刚觉得北方怎么样？',opts:['不冷也不热，好一些','太冷了','跟南方一样热'],ans:0},
   ],
   lines:[
     {sp:1,zh:'下个月我去旅游，你能跟我一起去吗？',py:'Xià ge yuè wǒ qù lǚyóu, nǐ néng gēn wǒ yìqǐ qù ma?',vn:'Tháng sau tôi đi du lịch, bạn có thể đi cùng tôi không?'},
     {sp:0,zh:'我还没想好呢。你觉得哪儿最好玩儿？',py:'Wǒ hái méi xiǎnghǎo ne. Nǐ juéde nǎr zuì hǎowánr?',vn:'Tôi vẫn chưa nghĩ xong. Bạn thấy đâu vui nhất?'},
     {sp:1,zh:'南方啊，我们去年就是这个时候去的。',py:'Nánfāng a, wǒmen qùnián jiù shì zhège shíhou qù de.',vn:'Miền Nam đấy, năm ngoái chúng tôi cũng đi vào lúc này.'},
     {sp:0,zh:'南方太热了，北方好一些，不冷也不热。',py:'Nánfāng tài rè le, běifāng hǎo yìxiē, bù lěng yě bú rè.',vn:'Miền Nam nóng quá, miền Bắc dễ chịu hơn, không lạnh cũng không nóng.'},
   ]},
  {scene:'准备去旅游 · Chuẩn bị đi du lịch',
   preQuiz:[
     {q:'水果、面包、茶怎么样了？',opts:['都准备好了','还没准备','忘记准备了'],ans:0},
     {q:'小丽说什么东西一个也不能少？',opts:['手机、电脑、地图','衣服、鞋子','钱、护照'],ans:0},
     {q:'小刚最后建议怎么做？',opts:['少带一些衣服','多带一些衣服','不带衣服'],ans:0},
   ],
   lines:[
     {sp:0,zh:'水果、面包、茶都准备好了，我们还带什么？',py:'Shuǐguǒ, miànbāo, chá dōu zhǔnbèi hǎo le, wǒmen hái dài shénme?',vn:'Trái cây, bánh mì, trà đều chuẩn bị xong rồi, chúng ta còn mang gì nữa?'},
     {sp:1,zh:'手机、电脑、地图，一个也不能少。',py:'Shǒujī, diànnǎo, dìtú, yí ge yě bù néng shǎo.',vn:'Điện thoại, máy tính, bản đồ, một cái cũng không thể thiếu.'},
     {sp:0,zh:'这些我昨天下午就准备好了。',py:'Zhèxiē wǒ zuótiān xiàwǔ jiù zhǔnbèi hǎo le.',vn:'Những thứ này chiều hôm qua tôi đã chuẩn bị xong rồi.'},
     {sp:1,zh:'再多带几件衣服吧。',py:'Zài duō dài jǐ jiàn yīfu ba.',vn:'Mang thêm vài bộ quần áo nữa đi.'},
     {sp:0,zh:'我们是去旅游，不是搬家，还是少带一些吧。',py:'Wǒmen shì qù lǚyóu, bú shì bān jiā, háishi shǎo dài yìxiē ba.',vn:'Chúng ta là đi du lịch, không phải chuyển nhà, thôi mang ít thôi.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 1 · GHÉP TỪ (Collocation)
// ══════════════════════════════════════════
var matchData = [
  {left:'写完', right:'作业'},
  {left:'玩儿电脑', right:'游戏'},
  {left:'一张北京', right:'地图'},
  {left:'早上吃了一个', right:'面包'},
  {left:'考试快到了，我在', right:'复习'},
  {left:'下个月去南方', right:'旅游'},
  {left:'时间还早，你别', right:'着急'},
];

// ══════════════════════════════════════════
// PHẦN 3a · ĐIỀN TỪ
// ══════════════════════════════════════════
var fillData = [
  {pre:'下课以后，你有什么', blank:'打算', post:'？想去哪儿玩儿？', hint:'(dự định)', ans:'打算', exp:'有什么打算 = có dự định gì; 打算 ở đây là danh từ, đứng sau 什么.'},
  {pre:'', blank:'周末', post:'我经常睡到十点，起床以后跟朋友去喝咖啡。', hint:'(cuối tuần)', ans:'周末', exp:'周末 = cuối tuần, đứng đầu câu làm trạng ngữ thời gian; 经常 = thường (HSK2).'},
  {pre:'我想', blank:'跟', post:'哥哥学打篮球，他打得非常好。', hint:'(với, theo)', ans:'跟', exp:'跟 + người + động từ: 跟哥哥学 = học với anh trai; ôn bổ ngữ trạng thái 打得非常好 (HSK2).'},
  {pre:'今天从早上到晚上', blank:'一直', post:'在下雨，我们哪儿也没去。', hint:'(suốt, liên tục)', ans:'一直', exp:'一直 = suốt, liên tục trong cả khoảng thời gian 从早上到晚上.'},
  {pre:'A：小刚怎么还没来？我们等了他一个小时了！B：别', blank:'着急', post:'，他说路上车很多。', hint:'(sốt ruột)', ans:'着急', exp:'别着急 = đừng sốt ruột; câu sau nêu lý do để người kia yên tâm.'},
  {pre:'下星期就要考试了，这几天我每天晚上都在', blank:'复习', post:'。', hint:'(ôn tập)', ans:'复习', exp:'在 + động từ = đang làm; 就要……了 = sắp (HSK2).'},
  {pre:'我是', blank:'北方', post:'人，去年第一次去南方，觉得那儿比我家热多了。', hint:'(miền Bắc)', ans:'北方', exp:'北方人 = người miền Bắc; ôn câu so sánh 比 + tính từ + 多了 (HSK2).'},
  {pre:'早上没时间吃饭，我就在路上买了一个', blank:'面包', post:'。', hint:'(bánh mì)', ans:'面包', exp:'一个面包 = một cái bánh mì; lượng từ 个.'},
  {pre:'我', blank:'带', post:'了一些水果，我们在路上吃吧。', hint:'(mang theo)', ans:'带', exp:'带 + 了 + đồ vật = đã mang theo; 了 đứng ngay sau động từ.'},
  {pre:'这是一张北京', blank:'地图', post:'，你看，我们的宾馆在这儿。', hint:'(bản đồ)', ans:'地图', exp:'地图 dùng lượng từ 张: 一张地图.'},
  {pre:'桌子和椅子太多了，我们一起', blank:'搬', post:'吧。', hint:'(khiêng, chuyển)', ans:'搬', exp:'搬 = khiêng, chuyển đồ (搬家 = chuyển nhà).'},
  {pre:'鱼和米饭都做', blank:'好', post:'了，快来吃吧！', hint:'(xong, ổn)', ans:'好', exp:'Động từ + 好 = làm xong và ổn thoả: 做好了 = nấu xong rồi.'},
  {pre:'弟弟一直在玩儿游戏，作业一个字', blank:'也', post:'没写。', hint:'(cũng)', ans:'也', exp:'一 + lượng từ + danh từ + 也 + 没/不 = một … cũng không (phủ định hoàn toàn).'},
  {pre:'A：我今天不想出去吃饭。B：', blank:'那', post:'我们在家做饭吧。', hint:'(vậy thì)', ans:'那', exp:'那 đứng đầu câu = vậy thì, đưa ra đề nghị dựa vào lời người kia vừa nói.'},
];

// ══════════════════════════════════════════
// PHẦN 3b · SẮP XẾP
// ══════════════════════════════════════════
var sortData = [
  {words:['电影票','我','已经','买','好','了','，','是','明天','晚上','的','。'], ans:'电影票我已经买好了，是明天晚上的。', audio:'电影票我已经买好了，是明天晚上的。'},
  {words:['我们','一起','去','南方','旅游','吧','。'], ans:'我们一起去南方旅游吧。', audio:'我们一起去南方旅游吧。'},
  {words:['他','一个','面包','也','没','吃','就','去','上班','了','。'], ans:'他一个面包也没吃就去上班了。', audio:'他一个面包也没吃就去上班了。'},
  {words:['那','我们','明天','再','去','吧','。'], ans:'那我们明天再去吧。', audio:'那我们明天再去吧。'},
  {words:['作业','写','完','了','，','我','可以','玩儿','游戏','了','吗','？'], ans:'作业写完了，我可以玩儿游戏了吗？', audio:'作业写完了，我可以玩儿游戏了吗？'},
  {words:['下个月','我们','要','搬到','学校','旁边','去','。'], ans:'下个月我们要搬到学校旁边去。', audio:'下个月我们要搬到学校旁边去。'},
  {words:['他','一直','在','找','那张','地图','。'], ans:'他一直在找那张地图。', audio:'他一直在找那张地图。'},
  {words:['跟','朋友','一起','复习','，','我','觉得','很','有意思','。'], ans:'跟朋友一起复习，我觉得很有意思。', audio:'跟朋友一起复习，我觉得很有意思。'},
];

// ══════════════════════════════════════════
// PHẦN 3c · SỬA LỖI SAI
// ══════════════════════════════════════════
var errorFixData = [
  {wrong:'电影票我还没买好了。',
   opts:['电影票我还没买好。','电影票我还不买好。','电影票我没还买好。','电影票我还没好买。'], ans:0,
   exp:'Phủ định của “V + 好” là 没 + V + 好, không thêm 了 ở cuối; 还 đứng trước 没.'},
  {wrong:'昨天我一个电话没打也。',
   opts:['昨天我也一个电话没打。','昨天我一个电话也没打。','昨天我一个电话也不打了。','昨天一个电话我没也打。'], ans:1,
   exp:'一 + lượng từ + danh từ + 也 + 没 + động từ; việc đã qua (昨天) phủ định bằng 没, không dùng 不.'},
  {wrong:'我想去北京跟朋友一起。',
   opts:['我想一起跟朋友去北京。','我想跟一起朋友去北京。','我想跟朋友去一起北京。','我想跟朋友一起去北京。'], ans:3,
   exp:'跟 + người + 一起 đứng TRƯỚC động từ: 跟朋友一起去北京 — không đặt cuối câu như tiếng Việt.'},
  {wrong:'妈妈是很着急。',
   opts:['妈妈很着急。','妈妈着急很。','妈妈是着急的很。','妈妈很是着急了吗。'], ans:0,
   exp:'着急 là tính từ: chủ ngữ + 很 + 着急, không chèn 是 (lỗi hay gặp vì tiếng Việt nói “là”).'},
  {wrong:'我带了没地图。',
   opts:['我不带了地图。','我没带了地图。','我没带地图。','我带地图没有了。'], ans:2,
   exp:'Chưa/không mang: 没 + 带 + tân ngữ; 没 không đi cùng 了.'},
  {wrong:'南方比北方很热。',
   opts:['南方比北方是热。','南方热比北方。','南方比北方热。','南方比北方非常热。'], ans:2,
   exp:'Câu 比: A 比 B + tính từ, không thêm 很 / 非常 / 是 trước tính từ.'},
  {wrong:'我已经买电影票好了。',
   opts:['我已经好买电影票了。','我已经买好电影票了。','我已经买电影票了好。','我好已经买电影票了。'], ans:1,
   exp:'Bổ ngữ 好 đứng NGAY SAU động từ, trước tân ngữ: 买好电影票.'},
  {wrong:'他复习得好很。',
   opts:['他复习很好得。','他得复习很好。','他复习得很好。','他复习好得很好。'], ans:2,
   exp:'Bổ ngữ trạng thái: động từ + 得 + 很 + tính từ: 复习得很好.'},
];

// ══════════════════════════════════════════
// LUYỆN NÓI
// ══════════════════════════════════════════
var speakingData = {
  mode: 'ai-speak',
  intro: 'Mỗi câu là một tình huống thật, trả lời về chính bạn bằng từ và mẫu câu của Bài 1 (V + 好, 一……也/都 + 不/没, 那 đầu câu). Bấm 🎙️ rồi nói bằng tiếng Trung — AI sẽ nghe, ghi lại câu bạn nói và chấm theo Nội dung · Mẫu câu · Từ vựng · Độ trôi chảy. Tự trả lời trước rồi mới mở “Câu mẫu” để đối chiếu.',
  tasks: [
    {
      situation: 'Chiều thứ sáu, bạn học hỏi kế hoạch cuối tuần của bạn.',
      q_zh: '这个周末你打算做什么？跟谁一起？',
      q_py: 'Zhège zhōumò nǐ dǎsuàn zuò shénme? Gēn shéi yìqǐ?',
      q_vn: 'Cuối tuần này bạn định làm gì? Đi cùng ai?',
      grammar: { label: '打算 + việc định làm', any: ['打算'] },
      need: [
        { label: 'Nói việc định làm', any: ['打算', '想', '要'] },
        { label: 'Nói làm cùng ai', any: ['跟', '和', '一个人'] }
      ],
      bonus: { label: 'Nói thêm việc làm sau đó bằng 再', any: ['再'] },
      vocab: ['周末', '打算', '跟'],
      minLen: 16,
      sample: '这个周末我打算跟妹妹一起去买衣服，买好衣服我们再去喝咖啡。',
      sample_py: 'Zhège zhōumò wǒ dǎsuàn gēn mèimei yìqǐ qù mǎi yīfu, mǎihǎo yīfu wǒmen zài qù hē kāfēi.',
      sample_vn: 'Cuối tuần này tôi định cùng em gái đi mua quần áo, mua xong chúng tôi lại đi uống cà phê.',
      tip: '跟 + người + 一起 đứng trước động từ: 跟妹妹一起去. Việc làm tiếp theo dùng 再.'
    },
    {
      situation: 'Mẹ hỏi bạn đã làm bài tập xong chưa và tối nay định học gì.',
      q_zh: '今天的作业你写好了吗？晚上你要复习什么？',
      q_py: 'Jīntiān de zuòyè nǐ xiěhǎo le ma? Wǎnshang nǐ yào fùxí shénme?',
      q_vn: 'Bài tập hôm nay con viết xong chưa? Tối nay con định ôn gì?',
      grammar: { label: 'Động từ + 好 (làm xong)', any: ['写好', '做好', '准备好', '想好', '复习好'] },
      need: [
        { label: 'Bài tập xong hay chưa', any: ['写好', '做好', '还没', '已经'] },
        { label: 'Nói sẽ ôn gì', any: ['复习', '汉语', '汉字', '课'] }
      ],
      bonus: { label: 'Dùng 早就 để nói đã xong từ sớm', any: ['早就'] },
      vocab: ['作业', '复习'],
      minLen: 16,
      sample: '今天的作业我早就写好了，晚上我想复习一下汉字。',
      sample_py: 'Jīntiān de zuòyè wǒ zǎo jiù xiěhǎo le, wǎnshang wǒ xiǎng fùxí yíxià Hànzì.',
      sample_vn: 'Bài tập hôm nay con viết xong từ lâu rồi, tối nay con muốn ôn lại chữ Hán một chút.',
      tip: '好 đứng ngay sau động từ: 写好了; chưa xong thì nói 还没写好 (không có 了).'
    },
    {
      situation: 'Hôm qua bạn ốm, nghỉ học. Hôm nay bạn cùng lớp hỏi thăm.',
      q_zh: '昨天你怎么没来上课？',
      q_py: 'Zuótiān nǐ zěnme méi lái shàngkè?',
      q_vn: 'Hôm qua sao bạn không đến lớp?',
      grammar: { label: '一 + lượng từ + danh từ + 也/都 + 没', any: ['也没', '都没', '也不', '都不'] },
      need: [
        { label: 'Nêu lý do nghỉ', any: ['生病', '不舒服', '累', '医院'] },
        { label: 'Kể một việc hoàn toàn không làm', any: ['也没', '都没'] }
      ],
      bonus: { label: 'Nói hôm nay đã khoẻ hơn', any: ['今天', '好了', '好多了'] },
      vocab: ['一直'],
      minLen: 18,
      sample: '昨天我生病了，在家睡了一天，一点儿东西也没吃，一本书也没看。',
      sample_py: 'Zuótiān wǒ shēngbìng le, zài jiā shuìle yì tiān, yìdiǎnr dōngxi yě méi chī, yì běn shū yě méi kàn.',
      sample_vn: 'Hôm qua tôi bị ốm, ở nhà ngủ cả ngày, chẳng ăn chút gì, một cuốn sách cũng không đọc.',
      tip: '也/都 đứng ngay trước 没: 一本书也没看 — không nói 一本书没看也.'
    },
    {
      situation: 'Bạn rủ bạn thân tối nay đi xem phim, bạn ấy trả lời như dưới đây. Hãy đề nghị một hôm khác.',
      q_zh: '今天晚上我没有时间，我要复习。',
      q_py: 'Jīntiān wǎnshang wǒ méiyǒu shíjiān, wǒ yào fùxí.',
      q_vn: 'Tối nay mình không có thời gian, mình phải ôn bài.',
      grammar: { label: '那 + đề nghị (vậy thì…)', any: ['那'] },
      need: [
        { label: 'Đề nghị thời gian khác', any: ['明天', '周末', '星期', '后天'] },
        { label: 'Nói ai mua vé / chuẩn bị', any: ['票', '买', '准备'] }
      ],
      vocab: ['周末'],
      minLen: 12,
      sample: '没关系啊，那我们周末去吧，电影票我来买。',
      sample_py: 'Méi guānxi a, nà wǒmen zhōumò qù ba, diànyǐngpiào wǒ lái mǎi.',
      sample_vn: 'Không sao đâu, vậy cuối tuần chúng mình đi nhé, vé xem phim để mình mua.',
      tip: '那 đứng đầu câu trả lời = “vậy thì”, nối tiếp điều người kia vừa nói.'
    },
    {
      situation: 'Tháng sau bạn đi du lịch. Bạn cùng phòng hỏi bạn đi đâu và mang gì.',
      q_zh: '下个月你想去哪儿旅游？要带什么东西？',
      q_py: 'Xià ge yuè nǐ xiǎng qù nǎr lǚyóu? Yào dài shénme dōngxi?',
      q_vn: 'Tháng sau bạn muốn đi du lịch ở đâu? Phải mang những gì?',
      grammar: { label: '带 + đồ vật', any: ['带'] },
      need: [
        { label: 'Chọn miền Nam hay miền Bắc', any: ['南方', '北方'] },
        { label: 'Kể ít nhất hai món đồ', any: ['衣服', '地图', '手机', '面包', '水果', '电脑'] }
      ],
      bonus: { label: 'Nêu lý do bằng 因为 / 所以', any: ['因为', '所以'] },
      vocab: ['南方', '北方', '带', '地图'],
      minLen: 18,
      sample: '我想去北方旅游，北方比南方冷，所以我要多带几件衣服，还要带一张地图。',
      sample_py: 'Wǒ xiǎng qù běifāng lǚyóu, běifāng bǐ nánfāng lěng, suǒyǐ wǒ yào duō dài jǐ jiàn yīfu, hái yào dài yì zhāng dìtú.',
      sample_vn: 'Tôi muốn đi du lịch miền Bắc, miền Bắc lạnh hơn miền Nam nên tôi phải mang thêm vài bộ quần áo, còn phải mang một tấm bản đồ.',
      tip: 'Mang thêm = 多 + 带 (多带几件衣服), 多 đứng trước động từ.'
    }
  ]
};

// ══════════════════════════════════════════
// LUYỆN DỊCH (Việt → Trung)
// ══════════════════════════════════════════
var translateData = [
  {vi:'Tôi đã chuẩn bị xong quà sinh nhật cho mẹ từ lâu rồi.', zh:'给妈妈的生日东西我早就准备好了。', py:'Gěi māma de shēngrì dōngxi wǒ zǎo jiù zhǔnbèi hǎo le.'},
  {vi:'Anh ấy bận cả buổi sáng, một chút nước cũng chưa uống.', zh:'他忙了一个上午，一点儿水也没喝。', py:'Tā mángle yí ge shàngwǔ, yìdiǎnr shuǐ yě méi hē.'},
  {vi:'Nhà mới cách công ty rất gần, tuần sau chúng tôi chuyển đến.', zh:'新家离公司很近，下个星期我们就搬家。', py:'Xīn jiā lí gōngsī hěn jìn, xià ge xīngqī wǒmen jiù bān jiā.'},
  {vi:'A: Mình không biết đường. — B: Vậy thì mình xem bản đồ trên điện thoại đi.', zh:'A：我不知道怎么走。B：那我们看看手机上的地图吧。', py:'A: Wǒ bù zhīdào zěnme zǒu. B: Nà wǒmen kànkan shǒujī shang de dìtú ba.'},
  {vi:'Tuy ngày mai thi nhưng cậu ấy không sốt ruột chút nào.', zh:'虽然明天考试，但是他一点儿也不着急。', py:'Suīrán míngtiān kǎoshì, dànshì tā yìdiǎnr yě bù zháojí.'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (Trung → Việt) — nội dung KHÁC với chiều Việt→Trung ở trên
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Bạn mang nhiều bánh mì thế, chúng ta ăn hết sao được?', zh:'你带了这么多面包，我们怎么吃得完？', py:'Nǐ dàile zhème duō miànbāo, wǒmen zěnme chī de wán?'},
  {vi:'Tôi sống ở miền Nam ba năm rồi, thích nhất là hoa quả ở đây.', zh:'我在南方住了三年了，最喜欢这儿的水果。', py:'Wǒ zài nánfāng zhùle sān nián le, zuì xǐhuan zhèr de shuǐguǒ.'},
  {vi:'Cuối tuần trước tôi chẳng đi đâu cả, ở nhà ôn bài suốt.', zh:'上个周末我哪儿也没去，一直在家复习。', py:'Shàng ge zhōumò wǒ nǎr yě méi qù, yìzhí zài jiā fùxí.'},
  {vi:'Bạn đã nghĩ kỹ chưa? Có muốn đi cùng chúng tôi không?', zh:'你想好了吗？要不要跟我们一起去？', py:'Nǐ xiǎnghǎo le ma? Yào bu yào gēn wǒmen yìqǐ qù?'},
];

// ══════════════════════════════════════════
// LUYỆN NGHE — đề nghe THẬT từ HSK标准教程3 练习册 (sách bài tập Bài 1)
// Audio gốc duy nhất chứa đủ 20 câu (Phần 1+2+3+4 của đề gốc):
//  - Phần 1 (câu 1-5, gốc: nghe chọn tranh) + Phần 2 (câu 6-10, gốc: nghe
//    phán đoán đúng/sai) → gộp thành 10 câu ĐIỀN CHÍNH TẢ.
//  - Phần 3 (câu 11-15) + Phần 4 (câu 16-20) → 10 câu TRẮC NGHIỆM, kèm
//    nghe-điền-cụm-từ-ngắn trước khi chọn đáp án, giữ đúng như đề gốc.
// ══════════════════════════════════════════
var listenData = {
  type: 'workbook',
  audio: "/audio/hsk3-bai-1/listen-full.mp3",
  dictation: [
    {num:1, lines:[
      {speaker:"男", pre:"你怎么又", blank:"不高兴了", post:"？",
       py:"Nǐ zěnme yòu bù gāoxìng le?",
       vn:"Sao bạn lại không vui vậy nữa?"},
      {speaker:"女", pre:"你工作一直忙，", blank:"一次电影都没跟我一起看过", post:"。",
       py:"Nǐ gōngzuò yìzhí máng, yí cì diànyǐng dōu méi gēn wǒ yìqǐ kànguo.",
       vn:"Anh làm việc bận suốt, một lần phim cũng chưa từng xem cùng em."}]},
    {num:2, lines:[
      {speaker:"男", pre:"喂，您好，", blank:"请问是搬家公司吗", post:"？我们要搬家。",
       py:"Wéi, nín hǎo, qǐngwèn shì bān jiā gōngsī ma? Wǒmen yào bān jiā.",
       vn:"Alô, xin chào, cho hỏi đây có phải công ty chuyển nhà không? Chúng tôi cần chuyển nhà."},
      {speaker:"女", pre:"请问您", blank:"打算什么时候搬", post:"？",
       py:"Qǐngwèn nín dǎsuàn shénme shíhou bān?",
       vn:"Xin hỏi anh định khi nào chuyển nhà?"}]},
    {num:3, lines:[
      {speaker:"男", pre:"爸、妈，今天我给你们做晚饭，", blank:"你们打算吃什么", post:"？",
       py:"Bà, mā, jīntiān wǒ gěi nǐmen zuò wǎnfàn, nǐmen dǎsuàn chī shénme?",
       vn:"Bố, mẹ, hôm nay con nấu cơm tối cho bố mẹ, bố mẹ định ăn gì?"},
      {speaker:"女", pre:"真的啊？那我们", blank:"吃点儿牛肉吧", post:"。",
       py:"Zhēn de a? Nà wǒmen chī diǎnr niúròu ba.",
       vn:"Thật à? Vậy chúng ta ăn chút thịt bò đi."}]},
    {num:4, lines:[
      {speaker:"男", pre:"今天的面包", blank:"真便宜", post:"。",
       py:"Jīntiān de miànbāo zhēn piányi.",
       vn:"Bánh mì hôm nay rẻ thật."},
      {speaker:"女", pre:"是啊，那我们", blank:"多买几个吧", post:"！",
       py:"Shì a, nà wǒmen duō mǎi jǐ ge ba!",
       vn:"Đúng đấy, vậy chúng ta mua thêm vài cái đi!"}]},
    {num:5, lines:[
      {speaker:"女", pre:"这是哪儿啊？你开错了吧？", blank:"我们怎么回家啊", post:"？",
       py:"Zhè shì nǎr a? Nǐ kāicuò le ba? Wǒmen zěnme huí jiā a?",
       vn:"Đây là đâu vậy? Bạn lái nhầm đường rồi phải không? Chúng ta về nhà kiểu gì đây?"},
      {speaker:"男", pre:"别着急，", blank:"车上有电子地图", post:"。",
       py:"Bié zháojí, chē shang yǒu diànzǐ dìtú.",
       vn:"Đừng lo, trên xe có bản đồ điện tử."}]},
    {num:6, stmt:"他不喜欢这个电影。", judge:true, lines:[
      {pre:"这个电影一点儿意思也没有，", blank:"我们看书吧", post:"。",
       py:"Zhège diànyǐng yìdiǎnr yìsi yě méiyǒu, wǒmen kàn shū ba.",
       vn:"Bộ phim này chẳng thú vị chút nào, chúng ta đọc sách đi."}]},
    {num:7, stmt:"他一点儿也不着急。", judge:false, lines:[
      {pre:"你怎么还没准备好？", blank:"快点儿吧，没时间了", post:"。",
       py:"Nǐ zěnme hái méi zhǔnbèi hǎo? Kuài diǎnr ba, méi shíjiān le.",
       vn:"Sao bạn vẫn chưa chuẩn bị xong? Mau lên đi, hết thời gian rồi."}]},
    {num:8, stmt:"他考试考得很好。", judge:false, lines:[
      {pre:"明天的考试我都复习好了，", blank:"没问题", post:"。",
       py:"Míngtiān de kǎoshì wǒ dōu fùxí hǎo le, méi wèntí.",
       vn:"Kỳ thi ngày mai tôi đã ôn tập xong hết rồi, không thành vấn đề."}]},
    {num:9, stmt:"他还没想好去哪儿旅游。", judge:true, lines:[
      {pre:"去南方旅游？去北方旅游？", blank:"去哪儿旅游好呢", post:"？",
       py:"Qù nánfāng lǚyóu? Qù běifāng lǚyóu? Qù nǎr lǚyóu hǎo ne?",
       vn:"Đi du lịch miền Nam? Đi du lịch miền Bắc? Đi đâu du lịch thì tốt nhỉ?"}]},
    {num:10, stmt:"家里还有很多鸡蛋。", judge:false, lines:[
      {pre:"家里一个鸡蛋也没有，", blank:"明天早上吃什么啊", post:"？",
       py:"Jiā lǐ yí ge jīdàn yě méiyǒu, míngtiān zǎoshang chī shénme a?",
       vn:"Trong nhà một quả trứng cũng không có, sáng mai ăn gì đây?"}]}
  ],
  mc: [
    {num:11, options:["送朋友","送衣服","去外边"], ans:0, q:"男的打算做什么？",
     lines:[
      {speaker:"男", pre:"你们等一下，我穿好衣服，", blank:"送送你们", post:"。",
       py:"Nǐmen děng yíxià, wǒ chuānhǎo yīfu, sòngsong nǐmen.",
       vn:"Các bạn đợi chút, tôi mặc xong quần áo rồi tiễn các bạn."},
      {speaker:"女", pre:"你太客气了，外边冷，", blank:"别送了", post:"。",
       py:"Nǐ tài kèqi le, wàibian lěng, bié sòng le.",
       vn:"Bạn khách sáo quá, bên ngoài lạnh, đừng tiễn nữa."}
     ],
     explain:"男：你们等一下，我穿好衣服，送送你们。女：你太客气了，外边冷，别送了。问：男的打算做什么？ → 送朋友。"},
    {num:12, options:["去过一次南方","上个月去了南方","很想去南方"], ans:2, q:"关于女的，可以知道什么？",
     lines:[
      {speaker:"男", pre:"下个月我们去南方旅游，", blank:"怎么样", post:"？",
       py:"Xià ge yuè wǒmen qù nánfāng lǚyóu, zěnmeyàng?",
       vn:"Tháng sau chúng ta đi du lịch miền Nam, thế nào?"},
      {speaker:"女", pre:"南方我还", blank:"一次都没去过呢", post:"，一直想去看看。",
       py:"Nánfāng wǒ hái yí cì dōu méi qùguo ne, yìzhí xiǎng qù kànkan.",
       vn:"Miền Nam tôi vẫn chưa đi lần nào cả, vẫn luôn muốn đi xem thử."}
     ],
     explain:"男：下个月我们去南方旅游，怎么样？女：南方我还一次都没去过呢，一直想去看看。问：关于女的，可以知道什么？ → 很想去南方。"},
    {num:13, options:["买东西","搬东西","找儿子"], ans:1, q:"女的请男的做什么？",
     lines:[
      {speaker:"女", pre:"大雨，你快来", blank:"帮我一下", post:"。",
       py:"Dàyǔ, nǐ kuài lái bāng wǒ yíxià.",
       vn:"Đại Vũ, bạn mau lại đây giúp tôi một chút."},
      {speaker:"男", pre:"这么多东西，你怎么一个人搬？", blank:"你儿子去哪儿了", post:"？",
       py:"Zhème duō dōngxi, nǐ zěnme yí ge rén bān? Nǐ érzi qù nǎr le?",
       vn:"Nhiều đồ vậy, sao bạn khuân một mình được? Con trai bạn đi đâu rồi?"}
     ],
     explain:"女：大雨，你快来帮我一下。男：这么多东西，你怎么一个人搬？你儿子去哪儿了？问：女的请男的做什么？ → 搬东西。"},
    {num:14, options:["票卖完了","没有好看的电影","没带钱"], ans:1, q:"他们为什么没买票？",
     lines:[
      {speaker:"男", pre:"别买票了，", blank:"一个好看的电影都没有", post:"。",
       py:"Bié mǎi piào le, yí ge hǎokàn de diànyǐng dōu méiyǒu.",
       vn:"Đừng mua vé nữa, một phim hay cũng không có."},
      {speaker:"女", pre:"那", blank:"看看明天的吧", post:"。",
       py:"Nà kànkan míngtiān de ba.",
       vn:"Vậy xem phim của ngày mai vậy."}
     ],
     explain:"男：别买票了，一个好看的电影都没有。女：那看看明天的吧。问：他们为什么没买票？ → 没有好看的电影。"},
    {num:15, options:["他带地图了","他没带地图","他知道这是哪儿"], ans:2, q:"男的是什么意思？",
     lines:[
      {speaker:"女", pre:"这是哪儿啊？我没带地图，", blank:"我们问问那边的游客吧", post:"。",
       py:"Zhè shì nǎr a? Wǒ méi dài dìtú, wǒmen wènwen nàbiān de yóukè ba.",
       vn:"Đây là đâu vậy? Tôi không mang bản đồ, chúng ta hỏi thử du khách đằng kia đi."},
      {speaker:"男", pre:"不用，", blank:"我就是地图", post:"，你问我吧。",
       py:"Búyòng, wǒ jiù shì dìtú, nǐ wèn wǒ ba.",
       vn:"Không cần đâu, tôi chính là bản đồ, bạn cứ hỏi tôi đi."}
     ],
     explain:"女：这是哪儿啊？我没带地图，我们问问那边的游客吧。男：不用，我就是地图，你问我吧。问：男的是什么意思？ → 他知道这是哪儿。"},
    {num:16, options:["公司南边","医院北边","医院北门"], ans:1, q:"现在小周家在哪儿？",
     lines:[
      {speaker:"女", pre:"小周，", blank:"你们搬家了", post:"？",
       py:"Xiǎo Zhōu, nǐmen bān jiā le?",
       vn:"Tiểu Chu, các bạn chuyển nhà rồi à?"},
      {speaker:"男", pre:"是啊，", blank:"从公司南边搬到了医院北边", post:"。",
       py:"Shì a, cóng gōngsī nánbian bāndàole yīyuàn běibian.",
       vn:"Đúng vậy, chuyển từ phía nam công ty đến phía bắc bệnh viện."},
      {speaker:"女", pre:"是吗？", blank:"那你们离白雪家很近吧", post:"。",
       py:"Shì ma? Nà nǐmen lí Báixuě jiā hěn jìn ba.",
       vn:"Vậy à? Vậy các bạn ở gần nhà Bạch Tuyết nhỉ."},
      {speaker:"男", pre:"对，", blank:"他们家搬到了医院南边", post:"。",
       py:"Duì, tāmen jiā bāndàole yīyuàn nánbian.",
       vn:"Đúng, nhà họ chuyển đến phía nam bệnh viện rồi."}
     ],
     explain:"女：小周，你们搬家了？男：是啊，从公司南边搬到了医院北边。女：是吗？那你们离白雪家很近吧。男：对，他们家搬到了医院南边。问：现在小周家在哪儿？ → 医院北边。"},
    {num:17, options:["谢谢","漂亮","还没有名字"], ans:2, q:"女的的猫叫什么？",
     lines:[
      {speaker:"男", pre:"这是你的小猫吗？", blank:"真漂亮", post:"！",
       py:"Zhè shì nǐ de xiǎomāo ma? Zhēn piàoliang!",
       vn:"Đây là mèo con của bạn à? Đẹp thật đấy!"},
      {speaker:"女", pre:"", blank:"谢谢", post:"。",
       py:"Xièxie.",
       vn:"Cảm ơn."},
      {speaker:"男", pre:"它叫", blank:"什么名字", post:"？",
       py:"Tā jiào shénme míngzi?",
       vn:"Nó tên gì?"},
      {speaker:"女", pre:"我还没想好", blank:"叫它什么呢", post:"。",
       py:"Wǒ hái méi xiǎnghǎo jiào tā shénme ne.",
       vn:"Tôi vẫn chưa nghĩ xong nên đặt tên gì cho nó."}
     ],
     explain:"男：这是你的小猫吗？真漂亮！女：谢谢。男：它叫什么名字？女：我还没想好叫它什么呢。问：女的的猫叫什么？ → 还没有名字。"},
    {num:18, options:["没去过那个饭馆","晚上没有时间","要请男的吃饭"], ans:0, q:"关于女的，可以知道什么？",
     lines:[
      {speaker:"男", pre:"你帮了我这么多，", blank:"谢谢你", post:"。",
       py:"Nǐ bāngle wǒ zhème duō, xièxie nǐ.",
       vn:"Bạn giúp tôi nhiều như vậy, cảm ơn bạn."},
      {speaker:"男", pre:"晚上我请你吃饭，就去", blank:"公司南边的那家饭馆", post:"。",
       py:"Wǎnshang wǒ qǐng nǐ chīfàn, jiù qù gōngsī nánbian de nà jiā fànguǎn.",
       vn:"Tối nay tôi mời bạn ăn cơm, đến quán ăn ở phía nam công ty đó nhé."},
      {speaker:"女", pre:"好啊，我还", blank:"一次都没去过呢", post:"。",
       py:"Hǎo a, wǒ hái yí cì dōu méi qùguo ne.",
       vn:"Được đấy, tôi vẫn chưa đi lần nào cả."}
     ],
     explain:"男：你帮了我这么多，谢谢你。女：不客气。男：晚上我请你吃饭，就去公司南边的那家饭馆。女：好啊，我还一次都没去过呢。问：关于女的，可以知道什么？ → 没去过那个饭馆。"},
    {num:19, options:["考得不好","没带手表","还没复习"], ans:2, q:"关于女的，可以知道什么？",
     lines:[
      {speaker:"男", pre:"你怎么了？", blank:"一天都不高兴", post:"。",
       py:"Nǐ zěnme le? Yì tiān dōu bù gāoxìng.",
       vn:"Bạn sao vậy? Cả ngày đều không vui."},
      {speaker:"女", pre:"明天就要考试了，", blank:"我一点儿都没复习呢", post:"。",
       py:"Míngtiān jiù yào kǎoshì le, wǒ yìdiǎnr dōu méi fùxí ne.",
       vn:"Mai là thi rồi, tôi vẫn chưa ôn tập chút nào cả."},
      {speaker:"男", pre:"别着急，你学得好，", blank:"考试没问题", post:"。",
       py:"Bié zháojí, nǐ xué de hǎo, kǎoshì méi wèntí.",
       vn:"Đừng lo, bạn học tốt mà, thi không thành vấn đề đâu."}
     ],
     explain:"男：你怎么了？一天都不高兴。女：明天就要考试了，我一点儿都没复习呢。男：别着急，你学得好，考试没问题。女：希望这次能考好。问：关于女的，可以知道什么？ → 还没复习。"},
    {num:20, options:["爱买书","爱看书","读了一本书"], ans:0, q:"关于男的，可以知道什么？",
     lines:[
      {speaker:"女", pre:"你桌子上有", blank:"那么多书啊", post:"？",
       py:"Nǐ zhuōzi shang yǒu nàme duō shū a?",
       vn:"Trên bàn bạn có nhiều sách vậy à?"},
      {speaker:"男", pre:"对，都是", blank:"我买的", post:"。",
       py:"Duì, dōu shì wǒ mǎi de.",
       vn:"Đúng, đều là tôi mua đấy."},
      {speaker:"女", pre:"你真爱读书。哪本最有意思？", blank:"给我介绍一下吧", post:"。",
       py:"Nǐ zhēn ài dúshū. Nǎ běn zuì yǒu yìsi? Gěi wǒ jièshào yíxià ba.",
       vn:"Bạn thật thích đọc sách. Cuốn nào thú vị nhất? Giới thiệu cho tôi với."},
      {speaker:"男", pre:"我爱买书，但是这些书我", blank:"一本都没读过", post:"。",
       py:"Wǒ ài mǎi shū, dànshì zhèxiē shū wǒ yì běn dōu méi dúguo.",
       vn:"Tôi thích mua sách, nhưng những cuốn sách này tôi chưa đọc cuốn nào cả."}
     ],
     explain:"女：你桌子上有那么多书啊？男：对，都是我买的。女：你真爱读书。哪本最有意思？给我介绍一下吧。男：我爱买书，但是这些书我一本都没读过。问：关于男的，可以知道什么？ → 爱买书。"}
  ]
};

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk3/bai-1.json (đừng sửa tay) ====
var trucQuanData = {"anhMo":{"src":"/images/truc-quan/hsk3/bai-1/da-ngoai.webp","w":720,"h":540,"chu":"Cuối tuần mùa xuân ở Nhật: nhiều gia đình trải bạt dưới hoa anh đào, ăn uống và trò chuyện.","zh":"周末","py":"zhōumò","vn":"cuối tuần"},"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ mới hợp với ảnh đó.","goiY":"chọn từ mới đúng cho mỗi ảnh","nhanTen":"Từ mới","khen":"🎉 Đúng hết! Em đã nhớ từ mới của bài rồi.","mon":[{"src":"/images/truc-quan/hsk3/bai-1/tro-choi.webp","w":720,"h":540,"chu":"","ten":"游戏","py":"yóuxì","vn":"trò chơi","giai":"Hai bạn nhỏ ngồi trên sofa chơi game trên TV — 游戏 yóuxì là trò chơi (玩儿游戏: chơi game)."},{"src":"/images/truc-quan/hsk3/bai-1/bai-tap.webp","w":720,"h":540,"chu":"","ten":"作业","py":"zuòyè","vn":"bài tập về nhà","giai":"Mẹ ngồi cạnh con làm bài tập về nhà — 作业 zuòyè (写作业 / 做作业: làm bài tập)."},{"src":"/images/truc-quan/hsk3/bai-1/banh-mi.webp","w":720,"h":540,"chu":"","ten":"面包","py":"miànbāo","vn":"bánh mì","giai":"Một ổ bánh mì nguyên cám vừa nướng — 面包 miànbāo."},{"src":"/images/truc-quan/hsk3/bai-1/ban-do.webp","w":600,"h":450,"chu":"","ten":"地图","py":"dìtú","vn":"bản đồ","giai":"Bản đồ du lịch một thành phố — 地图 dìtú (看地图: xem bản đồ)."}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk3/bai-1/da-ngoai.webp","w":720,"h":540,"chu":"周末去公园"}],"tu":[{"i":0,"zh":"周末","py":"zhōumò","pos":"Danh từ","vn":"cuối tuần","hv":"chu mạt","cum":[{"zh":"这个周末","py":"zhège zhōumò","vn":"cuối tuần này"},{"zh":"周末的打算","py":"zhōumò de dǎsuàn","vn":"kế hoạch cuối tuần"}],"vd":[{"zh":"这个周末我要去旅游。","py":"Zhège zhōumò wǒ yào qù lǚyóu.","vn":"Cuối tuần này tôi định đi du lịch."},{"zh":"上个周末我跟朋友去公园看花了。","py":"Shàng gè zhōumò wǒ gēn péngyou qù gōngyuán kàn huā le.","vn":"Cuối tuần trước tôi cùng bạn đi công viên ngắm hoa."}]},{"i":1,"zh":"打算","py":"dǎsuàn","pos":"Danh từ/Động từ","vn":"kế hoạch; dự định","hv":"đả toán","cum":[{"zh":"有什么打算","py":"yǒu shénme dǎsuàn","vn":"có dự định gì"},{"zh":"打算去旅游","py":"dǎsuàn qù lǚyóu","vn":"định đi du lịch"}],"vd":[{"zh":"下个月我打算去旅游。","py":"Xià ge yuè wǒ dǎsuàn qù lǚyóu.","vn":"Tháng sau tôi định đi du lịch."},{"zh":"你打算什么时候搬？","py":"Nǐ dǎsuàn shénme shíhou bān?","vn":"Bạn định khi nào chuyển nhà?"}]}]},{"anh":[],"tu":[{"i":2,"zh":"啊","py":"a","pos":"Trợ từ","vn":"à, đấy, nhé (trợ từ cuối câu)","hv":"a","cum":[{"zh":"是啊","py":"shì a","vn":"đúng vậy"},{"zh":"好啊","py":"hǎo a","vn":"được đấy"}],"vd":[{"zh":"是啊，我已经找好饭馆儿了。","py":"Shì a, wǒ yǐjīng zhǎohǎo fànguǎnr le.","vn":"Đúng vậy đấy, anh đã tìm sẵn quán ăn rồi."},{"zh":"你来了啊！快进来吧。","py":"Nǐ lái le a! Kuài jìnlai ba.","vn":"Bạn đến rồi à! Mau vào đi."}]},{"i":3,"zh":"跟","py":"gēn","pos":"Giới từ","vn":"cùng, với","hv":"cân","cum":[{"zh":"跟朋友一起","py":"gēn péngyou yìqǐ","vn":"cùng với bạn"},{"zh":"跟老师学","py":"gēn lǎoshī xué","vn":"học với thầy"}],"vd":[{"zh":"你能跟我一起去吗？","py":"Nǐ néng gēn wǒ yìqǐ qù ma?","vn":"Bạn có thể đi cùng tôi không?"},{"zh":"我喜欢跟朋友聊天。","py":"Wǒ xǐhuan gēn péngyou liáotiān.","vn":"Tôi thích trò chuyện cùng bạn bè."}]}]},{"anh":[],"tu":[{"i":15,"zh":"小丽","py":"Xiǎolì","pos":"Danh từ riêng","vn":"chị Lệ (tên người)","hv":"Tiểu Lệ","cum":[],"vd":[{"zh":"小丽，周末你有什么打算？","py":"Xiǎolì, zhōumò nǐ yǒu shénme dǎsuàn?","vn":"Chị Lệ ơi, cuối tuần chị có kế hoạch gì không?"}]},{"i":16,"zh":"小刚","py":"Xiǎogāng","pos":"Danh từ riêng","vn":"anh Cương (tên người)","hv":"Tiểu Cương","cum":[],"vd":[{"zh":"小刚早就想好了。","py":"Xiǎogāng zǎo jiù xiǎnghǎo le.","vn":"Anh Cương đã nghĩ xong từ lâu rồi."}]}]},{"anh":[{"src":"/images/truc-quan/hsk3/bai-1/tro-choi.webp","w":720,"h":540,"chu":"玩儿游戏"}],"tu":[{"i":5,"zh":"游戏","py":"yóuxì","pos":"Danh từ","vn":"trò chơi","hv":"du hí","cum":[{"zh":"玩儿游戏","py":"wánr yóuxì","vn":"chơi trò chơi"},{"zh":"手机游戏","py":"shǒujī yóuxì","vn":"game điện thoại"}],"vd":[{"zh":"弟弟很喜欢玩儿手机游戏。","py":"Dìdi hěn xǐhuan wánr shǒujī yóuxì.","vn":"Em trai rất thích chơi game trên điện thoại."},{"zh":"玩儿了两个小时游戏，眼睛有点儿累了。","py":"Wánr le liǎng gè xiǎoshí yóuxì, yǎnjing yǒudiǎnr lèi le.","vn":"Chơi game hai tiếng rồi, mắt hơi mỏi."}]},{"i":4,"zh":"一直","py":"yīzhí","pos":"Phó từ","vn":"suốt, liên tục","hv":"nhất trực","cum":[{"zh":"一直想去","py":"yīzhí xiǎng qù","vn":"luôn muốn đi"},{"zh":"一直下雨","py":"yīzhí xià yǔ","vn":"mưa suốt"}],"vd":[{"zh":"他一直在办公室工作。","py":"Tā yìzhí zài bàngōngshì gōngzuò.","vn":"Anh ấy làm việc suốt trong văn phòng."},{"zh":"雨一直下，我们就在家里看电视吧。","py":"Yǔ yìzhí xià, wǒmen jiù zài jiāli kàn diànshì ba.","vn":"Mưa cứ rơi mãi, chúng ta ở nhà xem tivi thôi."}]}]},{"anh":[{"src":"/images/truc-quan/hsk3/bai-1/bai-tap.webp","w":720,"h":540,"chu":"写作业"}],"tu":[{"i":6,"zh":"作业","py":"zuòyè","pos":"Danh từ","vn":"bài tập về nhà","hv":"tác nghiệp","cum":[{"zh":"写作业","py":"xiě zuòyè","vn":"viết bài tập"},{"zh":"交作业","py":"jiāo zuòyè","vn":"nộp bài"}],"vd":[{"zh":"作业写完了吗？","py":"Zuòyè xiěwán le ma?","vn":"Bài tập làm xong chưa?"},{"zh":"妈妈一边做饭，一边看我写作业。","py":"Māma yìbiān zuòfàn, yìbiān kàn wǒ xiě zuòyè.","vn":"Mẹ vừa nấu cơm vừa xem tôi làm bài tập."}]},{"i":8,"zh":"复习","py":"fùxí","pos":"Động từ","vn":"ôn tập","hv":"phục tập","cum":[{"zh":"复习课文","py":"fùxí kè wén","vn":"ôn bài đọc"},{"zh":"认真复习","py":"rènzhēn fùxí","vn":"ôn tập nghiêm túc"}],"vd":[{"zh":"我早就复习好了。","py":"Wǒ zǎo jiù fùxí hǎo le.","vn":"Con đã ôn xong từ lâu rồi."},{"zh":"考试快到了，你复习得怎么样？","py":"Kǎoshì kuài dào le, nǐ fùxí de zěnmeyàng?","vn":"Kỳ thi sắp đến rồi, bạn ôn tập thế nào rồi?"}]}]},{"anh":[],"tu":[{"i":7,"zh":"着急","py":"zháojí","pos":"Tính từ","vn":"lo lắng, sốt ruột","hv":"trước cấp","cum":[{"zh":"别着急","py":"bié zháojí","vn":"đừng vội"},{"zh":"很着急","py":"hěn zháojí","vn":"rất sốt ruột"}],"vd":[{"zh":"你怎么一点儿也不着急？","py":"Nǐ zěnme yìdiǎnr yě bù zháojí?","vn":"Sao con không lo lắng chút nào vậy?"},{"zh":"如果你着急，我们就先走吧。","py":"Rúguǒ nǐ zháojí, wǒmen jiù xiān zǒu ba.","vn":"Nếu bạn gấp thì chúng ta đi trước đi."}]}]},{"anh":[],"tu":[{"i":9,"zh":"南方","py":"nánfāng","pos":"Danh từ","vn":"phía nam, miền Nam","hv":"nam phương","cum":[{"zh":"去南方","py":"qù nánfāng","vn":"đi miền Nam"},{"zh":"南方人","py":"nánfāng rén","vn":"người miền Nam"}],"vd":[{"zh":"南方我一直想去看看。","py":"Nánfāng wǒ yìzhí xiǎng qù kànkan.","vn":"Miền Nam tôi vẫn luôn muốn đi xem thử."},{"zh":"南方比北方热多了。","py":"Nánfāng bǐ běifāng rè duō le.","vn":"Miền Nam nóng hơn miền Bắc nhiều."}]},{"i":10,"zh":"北方","py":"běifāng","pos":"Danh từ","vn":"phía bắc, miền Bắc","hv":"bắc phương","cum":[{"zh":"北方的冬天","py":"běifāng de dōng tiān","vn":"mùa đông miền Bắc"},{"zh":"去北方","py":"qù běifāng","vn":"đi miền Bắc"}],"vd":[{"zh":"冬天北方很冷。","py":"Dōngtiān běifāng hěn lěng.","vn":"Mùa đông miền Bắc rất lạnh."},{"zh":"我是北方人。","py":"Wǒ shì běifāngrén.","vn":"Tôi là người miền Bắc."}]}]},{"anh":[{"src":"/images/truc-quan/hsk3/bai-1/banh-mi.webp","w":720,"h":540,"chu":"面包"}],"tu":[{"i":11,"zh":"面包","py":"miànbāo","pos":"Danh từ","vn":"bánh mì","hv":"diện bao","cum":[{"zh":"买面包","py":"mǎi miànbāo","vn":"mua bánh mì"},{"zh":"面包和牛奶","py":"miànbāo hé niúnǎi","vn":"bánh mì và sữa"}],"vd":[{"zh":"今天的面包真便宜。","py":"Jīntiān de miànbāo zhēn piányi.","vn":"Bánh mì hôm nay rẻ thật."},{"zh":"早上我吃了一个面包，喝了一杯牛奶。","py":"Zǎoshang wǒ chī le yí gè miànbāo, hē le yì bēi niúnǎi.","vn":"Sáng nay tôi ăn một cái bánh mì, uống một cốc sữa."}]},{"i":12,"zh":"带","py":"dài","pos":"Động từ","vn":"mang theo","hv":"đái","cum":[{"zh":"带钱","py":"dài qián","vn":"mang tiền"},{"zh":"带伞","py":"dài sǎn","vn":"mang ô"}],"vd":[{"zh":"再多带几件衣服吧。","py":"Zài duō dài jǐ jiàn yīfu ba.","vn":"Mang thêm vài bộ quần áo nữa đi."},{"zh":"我没带地图，我们问问那边的游客吧。","py":"Wǒ méi dài dìtú, wǒmen wènwen nàbiān de yóukè ba.","vn":"Tôi không mang bản đồ, chúng ta hỏi thử du khách đằng kia đi."}]}]},{"anh":[{"src":"/images/truc-quan/hsk3/bai-1/ban-do.webp","w":600,"h":450,"chu":"地图"},{"src":"/images/truc-quan/hsk3/bai-1/thung-do.webp","w":720,"h":540,"chu":"搬家"}],"tu":[{"i":13,"zh":"地图","py":"dìtú","pos":"Danh từ","vn":"bản đồ","hv":"địa đồ","cum":[{"zh":"看地图","py":"kàn dìtú","vn":"xem bản đồ"},{"zh":"一张地图","py":"yì zhāng dìtú","vn":"một tấm bản đồ"}],"vd":[{"zh":"别着急，车上有电子地图。","py":"Bié zháojí, chē shang yǒu diànzǐ dìtú.","vn":"Đừng lo, trên xe có bản đồ điện tử."},{"zh":"我们看看地图吧，火车站离这儿远不远？","py":"Wǒmen kànkan dìtú ba, huǒchēzhàn lí zhèr yuǎn bu yuǎn?","vn":"Chúng ta xem bản đồ đi, ga tàu cách đây có xa không?"}]},{"i":14,"zh":"搬","py":"bān","pos":"Động từ","vn":"dọn, dời, chuyển (nhà/đồ)","hv":"ban","cum":[{"zh":"搬家","py":"bān jiā","vn":"chuyển nhà"},{"zh":"搬东西","py":"bān dōngxi","vn":"khiêng đồ"}],"vd":[{"zh":"这么多东西，你怎么一个人搬？","py":"Zhème duō dōngxi, nǐ zěnme yí ge rén bān?","vn":"Nhiều đồ vậy, sao bạn khuân một mình được?"},{"zh":"我们是去旅游，不是搬家，还是少带一些吧。","py":"Wǒmen shì qù lǚyóu, bú shì bān jiā, háishi shǎo dài yìxiē ba.","vn":"Chúng ta là đi du lịch, không phải chuyển nhà, thôi mang ít thôi."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"小刚","anh":"/images/nhan-vat/xiaogang.svg"},{"ten":"小丽","anh":"/images/nhan-vat/xiaoli.svg"}],[{"ten":"儿子","anh":"/images/nhan-vat/vai-con-trai.svg"},{"ten":"妈妈","anh":"/images/nhan-vat/vai-me.svg"}],[{"ten":"小刚","anh":"/images/nhan-vat/xiaogang.svg"},{"ten":"小丽","anh":"/images/nhan-vat/xiaoli.svg"}],[{"ten":"小丽","anh":"/images/nhan-vat/xiaoli.svg"},{"ten":"小刚","anh":"/images/nhan-vat/xiaogang.svg"}]]},"nguonAnh":[{"anh":"/images/truc-quan/hsk3/bai-1/da-ngoai.webp","tacPham":"A194 Japan Maruyama Park Hanari Picnic time in the night (4764443670)","tacGia":"DANIEL JULIE from Paris, France","giayPhep":"CC BY 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=24245296"},{"anh":"/images/truc-quan/hsk3/bai-1/tro-choi.webp","tacPham":"Two little boys are playing video games at home sitting on sofa","tacGia":"Shixart1985","giayPhep":"CC BY 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=194219283"},{"anh":"/images/truc-quan/hsk3/bai-1/bai-tap.webp","tacPham":"Homework 02","tacGia":"Kwameghana(Bright Kwame Ayisi)","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en/","nguon":"https://commons.wikimedia.org/w/index.php?curid=149517171"},{"anh":"/images/truc-quan/hsk3/bai-1/banh-mi.webp","tacPham":"Vegan no-knead whole wheat bread loaf, September 2010.jpg","tacGia":"Veganbaking.net","giayPhep":"CC BY-SA 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=20031188"},{"anh":"/images/truc-quan/hsk3/bai-1/ban-do.webp","tacPham":"Bydgoszcz-Tourist-Map BWA","tacGia":"Wikibenchris","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=51314155"},{"anh":"/images/truc-quan/hsk3/bai-1/thung-do.webp","tacPham":"Moving-boxes","tacGia":"MoveON moving","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=69576548"}]};
// ==== hết trucQuanData ====
