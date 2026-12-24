// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 16: 职场996 (Văn hoá làm việc “996” nơi công sở)
// 第6单元 职场篇 · 课文1 · Nguồn: 顶石中文 (Capstone Chinese, tr. 227–240) + 学以致用 đơn vị 6 (tr. 267–274)
// Bài khoá 1226 chữ · 45 từ mới (* = từ mở rộng) · 25 điểm ngữ pháp
// Ôn xoáy ốc: ví dụ và bài tập lồng từ + ngữ pháp các bài 顶石 trước và HSK 5–6
// ══════════════════════════════════════════

var vocabData = [
  {
    "n": 1,
    "zh": "代码",
    "py": "dàimǎ",
    "pos": "Danh từ",
    "vn": "mã (lập trình), code",
    "hv": "đại mã",
    "em": "💻",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: những câu lệnh mà trình biên dịch đọc hiểu được (编译器可以读懂的语句) — tức là “mã”, “code” mà lập trình viên viết ra. Trong bài: 代码托管平台 = nền tảng lưu trữ và quản lý mã nguồn (kiểu GitHub), nơi dự án “996.ICU” ra đời.",
      "Âm Hán Việt “đại mã” không dùng trong tiếng Việt — cứ dịch “mã”, “code”. Cụm hay gặp: 写代码 (viết code), 源代码 (mã nguồn), 一行代码 (một dòng code). Ngoài tin học, 代码 còn là “mã số” quy ước: 股票代码 (mã cổ phiếu), 城市代码 (mã vùng)."
    ],
    "usage": "Hay gặp: 写代码, 源代码, 一行代码, 代码托管平台, 股票代码. (từ mở rộng *)",
    "collo": [
      "写代码",
      "源代码",
      "一行代码",
      "代码托管平台"
    ],
    "ex_zh": "最近，有人在知名代码托管平台上发起了一个名为“996.ICU”的项目，以此抵制互联网公司超时工作。",
    "ex_py": "Zuìjìn, yǒurén zài zhīmíng dàimǎ tuōguǎn píngtái shàng fāqǐ le yí ge míng wéi “996.ICU” de xiàngmù, yǐ cǐ dǐzhì hùliánwǎng gōngsī chāoshí gōngzuò.",
    "ex_vn": "Gần đây, có người đã khởi xướng trên một nền tảng lưu trữ mã nguồn nổi tiếng một dự án tên là “996.ICU”, nhằm phản đối việc các công ty Internet bắt làm quá giờ.",
    "exList": [
      {
        "zh": "最近，有人在知名代码托管平台上发起了一个名为“996.ICU”的项目，以此抵制互联网公司超时工作。",
        "py": "Zuìjìn, yǒurén zài zhīmíng dàimǎ tuōguǎn píngtái shàng fāqǐ le yí ge míng wéi “996.ICU” de xiàngmù, yǐ cǐ dǐzhì hùliánwǎng gōngsī chāoshí gōngzuò.",
        "vn": "Gần đây, có người đã khởi xướng trên một nền tảng lưu trữ mã nguồn nổi tiếng một dự án tên là “996.ICU”, nhằm phản đối việc các công ty Internet bắt làm quá giờ."
      },
      {
        "zh": "程序员每天要写几百行代码，有时候连周末都在改程序。",
        "py": "Chéngxùyuán měitiān yào xiě jǐ bǎi háng dàimǎ, yǒushíhou lián zhōumò dōu zài gǎi chéngxù.",
        "vn": "Lập trình viên mỗi ngày phải viết mấy trăm dòng code, có khi cuối tuần cũng vẫn ngồi sửa chương trình."
      },
      {
        "zh": "这段代码写得太乱了，别人几乎看不懂，后来只好全部重写。",
        "py": "Zhè duàn dàimǎ xiě de tài luàn le, biérén jīhū kàn bu dǒng, hòulái zhǐhǎo quánbù chóngxiě.",
        "vn": "Đoạn code này viết lộn xộn quá, người khác gần như đọc không hiểu, sau đó đành phải viết lại toàn bộ."
      }
    ],
    "colloFull": [
      {
        "zh": "写代码",
        "py": "xiě dàimǎ",
        "vn": "viết code"
      },
      {
        "zh": "源代码",
        "py": "yuándàimǎ",
        "vn": "mã nguồn"
      },
      {
        "zh": "一行代码",
        "py": "yì háng dàimǎ",
        "vn": "một dòng code"
      },
      {
        "zh": "代码托管平台",
        "py": "dàimǎ tuōguǎn píngtái",
        "vn": "nền tảng lưu trữ mã nguồn"
      },
      {
        "zh": "股票代码",
        "py": "gǔpiào dàimǎ",
        "vn": "mã cổ phiếu"
      }
    ],
    "patterns": [
      {
        "s": "写 + (số) 行 + 代码",
        "m": "viết … dòng code (lượng từ của 代码 là 行 / 段)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Anh ấy viết code hơn hai mươi năm rồi, chưa bao giờ gặp lỗi khó hiểu như thế này.",
        "answer": "他写代码写了二十多年，从来没见过这么莫名其妙的错误。",
        "answerPy": "Tā xiě dàimǎ xiě le èrshí duō nián, cónglái méi jiàn guò zhème mòmíngqímiào de cuòwù.",
        "note": "Động từ có tân ngữ + thời lượng thì lặp động từ: 写代码写了二十多年. Ôn 莫名其妙 (顶石 Bài 1).",
        "pair": "V + O + V + 了 + thời lượng"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu không có ai kiểm tra, code do trí tuệ nhân tạo viết chưa chắc đã dùng được.",
        "answer": "如果没人检查，人工智能写的代码未必能用。",
        "answerPy": "Rúguǒ méi rén jiǎnchá, réngōng zhìnéng xiě de dàimǎ wèibì néng yòng.",
        "note": "未必 = chưa chắc (HSK 5); 人工智能写的代码: định ngữ là cụm chủ – vị + 的.",
        "pair": "未必"
      }
    ]
  },
  {
    "n": 2,
    "zh": "托管",
    "py": "tuōguǎn",
    "pos": "Động từ",
    "vn": "uỷ thác quản lý, gửi giữ hộ, lưu trữ",
    "hv": "thác quản",
    "em": "🗄️",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: giao cho người khác quản lý hoặc giữ hộ (委托管理或保管), ví dụ 托管项目. Trong bài: 代码托管平台 — nền tảng mà lập trình viên “gửi” mã nguồn lên để lưu trữ, quản lý chung.",
      "Tiếng Việt không nói “thác quản”, phải dịch theo ngữ cảnh: gửi trẻ (托管孩子, 托管班 = lớp trông trẻ sau giờ học), ký quỹ / lưu ký (资金托管), thuê ngoài quản lý (托管给专业公司), lưu trữ (服务器托管). Cấu trúc: A 托管给 B (giao cho B quản lý), A 托管在 + nơi."
    ],
    "usage": "A 托管给 B; 托管在 + nơi; 托管项目／孩子／资金; 托管班. (từ mở rộng *)",
    "collo": [
      "托管平台",
      "托管项目",
      "托管孩子",
      "资金托管"
    ],
    "ex_zh": "最近，有人在知名代码托管平台上发起了一个名为“996.ICU”的项目，以此抵制互联网公司超时工作。",
    "ex_py": "Zuìjìn, yǒurén zài zhīmíng dàimǎ tuōguǎn píngtái shàng fāqǐ le yí ge míng wéi “996.ICU” de xiàngmù, yǐ cǐ dǐzhì hùliánwǎng gōngsī chāoshí gōngzuò.",
    "ex_vn": "Gần đây, có người khởi xướng trên một nền tảng lưu trữ mã nguồn nổi tiếng dự án tên “996.ICU”, để phản đối việc các công ty Internet bắt làm quá giờ.",
    "exList": [
      {
        "zh": "最近，有人在知名代码托管平台上发起了一个名为“996.ICU”的项目，以此抵制互联网公司超时工作。",
        "py": "Zuìjìn, yǒurén zài zhīmíng dàimǎ tuōguǎn píngtái shàng fāqǐ le yí ge míng wéi “996.ICU” de xiàngmù, yǐ cǐ dǐzhì hùliánwǎng gōngsī chāoshí gōngzuò.",
        "vn": "Gần đây, có người khởi xướng trên một nền tảng lưu trữ mã nguồn nổi tiếng dự án tên “996.ICU”, để phản đối việc các công ty Internet bắt làm quá giờ."
      },
      {
        "zh": "很多双职工家庭下午没空接孩子，只好把孩子送到学校附近的托管班。",
        "py": "Hěn duō shuāngzhígōng jiātíng xiàwǔ méi kòng jiē háizi, zhǐhǎo bǎ háizi sòngdào xuéxiào fùjìn de tuōguǎnbān.",
        "vn": "Nhiều gia đình bố mẹ đều đi làm, buổi chiều không rảnh đón con, đành gửi con vào lớp trông trẻ gần trường."
      },
      {
        "zh": "为了安全起见，这笔钱先由银行托管，等工程完工后再付给对方。",
        "py": "Wèile ānquán qǐjiàn, zhè bǐ qián xiān yóu yínháng tuōguǎn, děng gōngchéng wángōng hòu zài fùgěi duìfāng.",
        "vn": "Để cho an toàn, khoản tiền này tạm do ngân hàng giữ (ký quỹ), đợi công trình xong rồi mới trả cho bên kia."
      }
    ],
    "colloFull": [
      {
        "zh": "托管平台",
        "py": "tuōguǎn píngtái",
        "vn": "nền tảng lưu trữ"
      },
      {
        "zh": "托管项目",
        "py": "tuōguǎn xiàngmù",
        "vn": "giao dự án cho bên khác quản lý"
      },
      {
        "zh": "托管孩子",
        "py": "tuōguǎn háizi",
        "vn": "gửi trẻ cho người trông"
      },
      {
        "zh": "资金托管",
        "py": "zījīn tuōguǎn",
        "vn": "ký quỹ, lưu ký tiền"
      },
      {
        "zh": "托管班",
        "py": "tuōguǎnbān",
        "vn": "lớp trông trẻ sau giờ học"
      }
    ],
    "patterns": [
      {
        "s": "A + 托管给 + B",
        "m": "giao A cho B quản lý / giữ hộ"
      },
      {
        "s": "A + 托管在 + nơi",
        "m": "A được gửi / lưu trữ ở đâu"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sau khi giao dự án này cho một công ty chuyên nghiệp quản lý, hiệu quả trái lại còn cao hơn trước.",
        "answer": "这个项目托管给一家专业公司以后，效率反倒比以前高了。",
        "answerPy": "Zhège xiàngmù tuōguǎn gěi yì jiā zhuānyè gōngsī yǐhòu, xiàolǜ fǎndào bǐ yǐqián gāo le.",
        "note": "Lẽ ra giao cho người ngoài thì khó kiểm soát, nhưng kết quả ngược lại → 反倒. Ôn 反倒 (顶石 Bài 1).",
        "pair": "反倒"
      },
      {
        "promptLang": "vi",
        "prompt": "Code của nhóm chúng tôi lưu trên một nền tảng trực tuyến, ai trong nhóm cũng có thể sửa bất cứ lúc nào.",
        "answer": "我们团队的代码托管在网上平台，谁都可以随时修改。",
        "answerPy": "Wǒmen tuánduì de dàimǎ tuōguǎn zài wǎngshang píngtái, shuí dōu kěyǐ suíshí xiūgǎi.",
        "note": "托管在 + nơi chốn; 谁都 = ai cũng (đại từ nghi vấn + 都 chỉ toàn bộ).",
        "pair": "谁都……"
      }
    ]
  },
  {
    "n": 3,
    "zh": "抵制",
    "py": "dǐzhì",
    "pos": "Động từ",
    "vn": "chống lại, tẩy chay, cưỡng lại (cái xấu)",
    "hv": "để chế",
    "em": "✋",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: ngăn chặn sự vật có hại, không cho nó xâm nhập hay phát huy tác dụng (阻止有害的事物，使不能侵入或发生作用), ví dụ 抵制不良习气的毒害 (chống lại sự đầu độc của thói hư tật xấu). Trong bài: dự án “996.ICU” ra đời 以此抵制互联网公司超时工作 — để phản đối, tẩy chay chuyện bắt làm quá giờ.",
      "Tân ngữ luôn là thứ bị coi là CÓ HẠI: 抵制假货 (tẩy chay hàng giả), 抵制诱惑 (cưỡng lại cám dỗ), 抵制不良信息. Phân biệt: 抵抗 = kháng cự một lực tấn công (抵抗敌人, 抵抗力); 反对 = phản đối nói chung (ý kiến, kế hoạch); 拒绝 = từ chối một lời mời, yêu cầu cụ thể. Tiếng Việt “tẩy chay hàng hoá” = 抵制 + 商品."
    ],
    "usage": "抵制 + 不良习气／诱惑／假货／超时工作; 自觉抵制; 联合抵制",
    "collo": [
      "抵制诱惑",
      "抵制假货",
      "自觉抵制",
      "抵制不良习气"
    ],
    "ex_zh": "最近，有人在知名代码托管平台上发起了一个名为“996.ICU”的项目，以此抵制互联网公司超时工作。",
    "ex_py": "Zuìjìn, yǒurén zài zhīmíng dàimǎ tuōguǎn píngtái shàng fāqǐ le yí ge míng wéi “996.ICU” de xiàngmù, yǐ cǐ dǐzhì hùliánwǎng gōngsī chāoshí gōngzuò.",
    "ex_vn": "Gần đây, có người khởi xướng trên một nền tảng lưu trữ mã nguồn nổi tiếng dự án tên “996.ICU”, lấy đó để phản đối việc các công ty Internet bắt làm quá giờ.",
    "exList": [
      {
        "zh": "最近，有人在知名代码托管平台上发起了一个名为“996.ICU”的项目，以此抵制互联网公司超时工作。",
        "py": "Zuìjìn, yǒurén zài zhīmíng dàimǎ tuōguǎn píngtái shàng fāqǐ le yí ge míng wéi “996.ICU” de xiàngmù, yǐ cǐ dǐzhì hùliánwǎng gōngsī chāoshí gōngzuò.",
        "vn": "Gần đây, có người khởi xướng trên một nền tảng lưu trữ mã nguồn nổi tiếng dự án tên “996.ICU”, lấy đó để phản đối việc các công ty Internet bắt làm quá giờ."
      },
      {
        "zh": "面对网络上的各种诱惑，青少年要学会自觉抵制不良信息。",
        "py": "Miànduì wǎngluò shàng de gèzhǒng yòuhuò, qīngshàonián yào xuéhuì zìjué dǐzhì bùliáng xìnxī.",
        "vn": "Trước đủ loại cám dỗ trên mạng, thanh thiếu niên phải học cách tự giác tránh xa những thông tin độc hại."
      },
      {
        "zh": "消费者纷纷抵制这家欺骗顾客的商家，它的销量一时间大幅下降。",
        "py": "Xiāofèizhě fēnfēn dǐzhì zhè jiā qīpiàn gùkè de shāngjiā, tā de xiāoliàng yìshíjiān dàfú xiàjiàng.",
        "vn": "Người tiêu dùng lần lượt tẩy chay cửa hàng lừa dối khách này, doanh số của nó trong chốc lát giảm mạnh. (Ôn 一时间 — 顶石 Bài 15)"
      }
    ],
    "colloFull": [
      {
        "zh": "抵制诱惑",
        "py": "dǐzhì yòuhuò",
        "vn": "cưỡng lại cám dỗ"
      },
      {
        "zh": "抵制假货",
        "py": "dǐzhì jiǎhuò",
        "vn": "tẩy chay hàng giả"
      },
      {
        "zh": "自觉抵制",
        "py": "zìjué dǐzhì",
        "vn": "tự giác chống lại"
      },
      {
        "zh": "抵制不良习气",
        "py": "dǐzhì bùliáng xíqì",
        "vn": "chống lại thói hư tật xấu"
      },
      {
        "zh": "联合抵制",
        "py": "liánhé dǐzhì",
        "vn": "cùng nhau tẩy chay"
      }
    ],
    "patterns": [
      {
        "s": "(自觉／坚决) + 抵制 + điều có hại",
        "m": "(tự giác / kiên quyết) chống lại điều xấu"
      },
      {
        "s": "抵制 vs 抵抗",
        "m": "抵制: chống điều có hại (hàng giả, thói xấu); 抵抗: kháng cự lực tấn công (敌人, 病毒)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Muốn chống lại văn hoá làm thêm giờ mà chỉ dựa vào sức một người thì nói dễ hơn làm.",
        "answer": "想要抵制加班文化，光靠一个人的力量谈何容易。",
        "answerPy": "Xiǎng yào dǐzhì jiābān wénhuà, guāng kào yí ge rén de lìliang tánhé-róngyì.",
        "note": "谈何容易 = nói thì dễ, làm mới khó. Ôn 谈何容易 (顶石 Bài 9).",
        "pair": "谈何容易"
      },
      {
        "promptLang": "vi",
        "prompt": "Nhà trường kêu gọi học sinh tự giác nói không với đồ ăn vặt kém chất lượng bán trước cổng trường.",
        "answer": "学校呼吁学生自觉抵制校门口卖的劣质零食。",
        "answerPy": "Xuéxiào hūyù xuésheng zìjué dǐzhì xiào ménkǒu mài de lièzhì língshí.",
        "note": "呼吁 (từ mới số 14) + 自觉抵制; 校门口卖的 là định ngữ của 劣质零食.",
        "pair": "呼吁……抵制……"
      }
    ]
  },
  {
    "n": 4,
    "zh": "响应",
    "py": "xiǎngyìng",
    "pos": "Động từ",
    "vn": "hưởng ứng",
    "hv": "hưởng ứng",
    "em": "📣",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: tiếng vọng đáp lại; nghĩa bóng là dùng lời nói, hành động để tỏ ý tán thành, ủng hộ một lời kêu gọi hay một đề xướng (回声相应，比喻用言语行动表示赞同、支持某种号召或倡议). Trong bài: 此举得到大批程序员响应 — việc làm này được đông đảo lập trình viên hưởng ứng.",
      "Hán Việt “hưởng ứng” trùng khít nghĩa. Tân ngữ điển hình: 号召 (lời hiệu triệu), 倡议 (đề xướng). 词语搭配 của sách: 响应号召, 积极响应, 热烈响应, 无人响应. Đừng nhầm: 反应 = phản ứng (với kích thích, sự việc); 反响 = tiếng vang, dư luận; 答应 = đồng ý lời nhờ vả của ai đó."
    ],
    "usage": "响应 + 号召／倡议; 积极／热烈 + 响应; 得到……的响应; 无人响应",
    "collo": [
      "响应号召",
      "积极响应",
      "热烈响应",
      "无人响应"
    ],
    "ex_zh": "此举得到大批程序员响应。",
    "ex_py": "Cǐ jǔ dédào dàpī chéngxùyuán xiǎngyìng.",
    "ex_vn": "Việc làm này được đông đảo lập trình viên hưởng ứng.",
    "exList": [
      {
        "zh": "此举得到大批程序员响应。",
        "py": "Cǐ jǔ dédào dàpī chéngxùyuán xiǎngyìng.",
        "vn": "Việc làm này được đông đảo lập trình viên hưởng ứng."
      },
      {
        "zh": "青年们积极响应政府的号召，参加绿化祖国的义务劳动。",
        "py": "Qīngniánmen jījí xiǎngyìng zhèngfǔ de hàozhào, cānjiā lǜhuà zǔguó de yìwù láodòng.",
        "vn": "Thanh niên tích cực hưởng ứng lời kêu gọi của chính phủ, tham gia lao động công ích phủ xanh đất nước."
      },
      {
        "zh": "“希望工程”的建设是百年大计，因而获得广泛的支持和响应。",
        "py": "“Xīwàng Gōngchéng” de jiànshè shì bǎinián dàjì, yīn'ér huòdé guǎngfàn de zhīchí hé xiǎngyìng.",
        "vn": "Xây dựng “Công trình Hy vọng” là kế sách trăm năm, vì vậy nhận được sự ủng hộ và hưởng ứng rộng rãi."
      }
    ],
    "colloFull": [
      {
        "zh": "响应号召",
        "py": "xiǎngyìng hàozhào",
        "vn": "hưởng ứng lời kêu gọi"
      },
      {
        "zh": "积极响应",
        "py": "jījí xiǎngyìng",
        "vn": "tích cực hưởng ứng"
      },
      {
        "zh": "热烈响应",
        "py": "rèliè xiǎngyìng",
        "vn": "nhiệt liệt hưởng ứng"
      },
      {
        "zh": "无人响应",
        "py": "wú rén xiǎngyìng",
        "vn": "không ai hưởng ứng"
      },
      {
        "zh": "响应倡议",
        "py": "xiǎngyìng chàngyì",
        "vn": "hưởng ứng lời đề xướng"
      }
    ],
    "patterns": [
      {
        "s": "响应 + 号召／倡议",
        "m": "hưởng ứng lời kêu gọi / đề xướng"
      },
      {
        "s": "响应 ≠ 反应 ≠ 反响",
        "m": "hưởng ứng (ủng hộ) / phản ứng / tiếng vang, dư luận"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Lời đề xướng anh ấy tốn bao công sức đưa ra, không ngờ lại chẳng ai hưởng ứng.",
        "answer": "他费尽心机发起的倡议，没想到竟然无人响应。",
        "answerPy": "Tā fèijìn-xīnjī fāqǐ de chàngyì, méi xiǎngdào jìngrán wú rén xiǎngyìng.",
        "note": "无人响应 = không ai hưởng ứng (văn viết). Ôn 费尽心机 (顶石 Bài 1).",
        "pair": "费尽心机"
      },
      {
        "promptLang": "vi",
        "prompt": "Công ty đề xướng nhân viên tiện tay tắt đèn khi tan làm, hầu như ai cũng tích cực hưởng ứng.",
        "answer": "公司倡议员工下班时随手关灯，几乎每个人都积极响应。",
        "answerPy": "Gōngsī chàngyì yuángōng xiàbān shí suíshǒu guān dēng, jīhū měi ge rén dōu jījí xiǎngyìng.",
        "note": "倡议 (đề xướng) đi đôi với 响应; 随手 = tiện tay.",
        "pair": "倡议……响应"
      }
    ]
  },
  {
    "n": 5,
    "zh": "日前",
    "py": "rìqián",
    "pos": "Danh từ",
    "vn": "mấy hôm trước, mới đây",
    "hv": "nhật tiền",
    "em": "📅",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: mấy ngày trước (几天前), ví dụ 日前他曾来过一次 (mấy hôm trước anh ấy từng đến một lần). Đây là từ chỉ thời gian rất hay gặp trong tin tức, thông cáo báo chí; khẩu ngữ nói 前几天. Trong bài: 日前有40多家互联网公司被指实行“996工作制”.",
      "BẪY lớn: 日前 (mấy hôm trước — sự việc ĐÃ xảy ra) ≠ 目前 (hiện nay — tình hình đang diễn ra) ≠ 前日 (hôm kia). Chữ 日 và 目 trông giống nhau, đọc lướt rất dễ nhầm. 日前 đứng đầu câu hoặc sau chủ ngữ, động từ phía sau thường là việc đã làm: 日前宣布 / 发布 / 召开 / 表示."
    ],
    "usage": "(Chủ ngữ) + 日前 + 宣布／发布／表示／召开……; khẩu ngữ = 前几天",
    "collo": [
      "日前宣布",
      "日前发布",
      "日前召开",
      "日前表示"
    ],
    "ex_zh": "日前有40多家互联网公司被指实行“996工作制”，其中包括多家知名互联网公司。",
    "ex_py": "Rìqián yǒu 40 duō jiā hùliánwǎng gōngsī bèi zhǐ shíxíng “996 gōngzuòzhì”, qízhōng bāokuò duō jiā zhīmíng hùliánwǎng gōngsī.",
    "ex_vn": "Mới đây, hơn 40 công ty Internet bị chỉ ra là áp dụng “chế độ làm việc 996”, trong đó có nhiều công ty Internet nổi tiếng.",
    "exList": [
      {
        "zh": "日前有40多家互联网公司被指实行“996工作制”，其中包括多家知名互联网公司。",
        "py": "Rìqián yǒu 40 duō jiā hùliánwǎng gōngsī bèi zhǐ shíxíng “996 gōngzuòzhì”, qízhōng bāokuò duō jiā zhīmíng hùliánwǎng gōngsī.",
        "vn": "Mới đây, hơn 40 công ty Internet bị chỉ ra là áp dụng “chế độ làm việc 996”, trong đó có nhiều công ty Internet nổi tiếng."
      },
      {
        "zh": "市政府日前宣布，从下个月起地铁运营时间将延长一个小时。",
        "py": "Shì zhèngfǔ rìqián xuānbù, cóng xià ge yuè qǐ dìtiě yùnyíng shíjiān jiāng yáncháng yí ge xiǎoshí.",
        "vn": "Mấy hôm trước, chính quyền thành phố tuyên bố từ tháng sau giờ chạy tàu điện ngầm sẽ kéo dài thêm một tiếng."
      },
      {
        "zh": "该公司日前发布声明，否认了员工被强制加班的传闻。",
        "py": "Gāi gōngsī rìqián fābù shēngmíng, fǒurèn le yuángōng bèi qiángzhì jiābān de chuánwén.",
        "vn": "Mới đây công ty này ra thông cáo, phủ nhận tin đồn nhân viên bị ép làm thêm giờ."
      }
    ],
    "colloFull": [
      {
        "zh": "日前宣布",
        "py": "rìqián xuānbù",
        "vn": "mới đây tuyên bố"
      },
      {
        "zh": "日前发布",
        "py": "rìqián fābù",
        "vn": "mấy hôm trước công bố"
      },
      {
        "zh": "日前召开",
        "py": "rìqián zhàokāi",
        "vn": "mới đây tổ chức (hội nghị)"
      },
      {
        "zh": "日前表示",
        "py": "rìqián biǎoshì",
        "vn": "mới đây cho biết"
      }
    ],
    "patterns": [
      {
        "s": "日前 (đã xảy ra) ≠ 目前 (hiện nay)",
        "m": "日前宣布了… = mấy hôm trước đã tuyên bố; 目前还在调查 = hiện vẫn đang điều tra"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mấy hôm trước Bộ Giáo dục công bố phương án tuyển sinh mới, gây ra tranh luận sôi nổi trên mạng.",
        "answer": "教育部日前公布了新的招生方案，在网上引起了热烈讨论。",
        "answerPy": "Jiàoyùbù rìqián gōngbù le xīn de zhāoshēng fāng'àn, zài wǎngshang yǐnqǐ le rèliè tǎolùn.",
        "note": "日前 + động từ đã hoàn thành (公布了); văn phong tin tức.",
        "pair": "日前 + V + 了"
      },
      {
        "promptLang": "vi",
        "prompt": "Hiện nay vấn đề này vẫn chưa được giải quyết, nhưng mấy hôm trước hai bên đã ngồi lại thương lượng.",
        "answer": "目前这个问题还没有解决，不过双方日前已经坐下来进行了协商。",
        "answerPy": "Mùqián zhège wèntí hái méiyǒu jiějué, búguò shuāngfāng rìqián yǐjīng zuò xiàlai jìnxíng le xiéshāng.",
        "note": "Đặt 目前 và 日前 cạnh nhau để thấy khác biệt: hiện nay ↔ mấy hôm trước.",
        "pair": "目前 vs 日前"
      }
    ]
  },
  {
    "n": 6,
    "zh": "猝死",
    "py": "cùsǐ",
    "pos": "Động từ",
    "vn": "đột tử",
    "hv": "thốt tử",
    "em": "💔",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: thuật ngữ y học, chỉ cái chết đột ngột do bệnh tiềm ẩn trong cơ thể gây ra (医学上指由于体内潜在的疾病引起的突然死亡), ví dụ 运动猝死 (đột tử khi vận động). 猝 = đột ngột, bất ngờ (như 猝不及防 — trở tay không kịp). Tiếng Việt: “đột tử”.",
      "Trong bài, “被猝死”的程序员 là cách nói mỉa mai của mạng xã hội: thêm 被 vào trước một từ vốn không dùng bị động để ngụ ý người ta “bị” đẩy tới cái chết (do làm việc quá sức) chứ đâu phải tự nhiên. Đây là đề tài nghiêm túc — dùng từ trang trọng, không đùa cợt. Hay đi với 突发疾病, 过度劳累, 风险."
    ],
    "usage": "运动猝死; 猝死事件; 有猝死的风险; 因……而猝死 (từ mở rộng *)",
    "collo": [
      "运动猝死",
      "猝死事件",
      "猝死的风险",
      "心源性猝死"
    ],
    "ex_zh": "“被猝死”的程序员，“累成狗”的年轻人……这两年，民间的抱怨与传闻，终于成为显性的控诉与新闻。",
    "ex_py": "“Bèi cùsǐ” de chéngxùyuán, “lèichénggǒu” de niánqīngrén…… zhè liǎng nián, mínjiān de bàoyuàn yǔ chuánwén, zhōngyú chéngwéi xiǎnxìng de kòngsù yǔ xīnwén.",
    "ex_vn": "Những lập trình viên “bị” đột tử, những người trẻ “mệt như chó”… mấy năm nay, những lời than phiền và tin đồn trong dân gian cuối cùng đã thành lời tố cáo công khai và tin tức thời sự.",
    "exList": [
      {
        "zh": "“被猝死”的程序员，“累成狗”的年轻人……这两年，民间的抱怨与传闻，终于成为显性的控诉与新闻。",
        "py": "“Bèi cùsǐ” de chéngxùyuán, “lèichénggǒu” de niánqīngrén…… zhè liǎng nián, mínjiān de bàoyuàn yǔ chuánwén, zhōngyú chéngwéi xiǎnxìng de kòngsù yǔ xīnwén.",
        "vn": "Những lập trình viên “bị” đột tử, những người trẻ “mệt như chó”… mấy năm nay, những lời than phiền và tin đồn trong dân gian cuối cùng đã thành lời tố cáo công khai và tin tức thời sự."
      },
      {
        "zh": "专家提醒，长期压力过大、睡眠不足的年轻人也有猝死的风险。",
        "py": "Zhuānjiā tíxǐng, chángqī yālì guò dà, shuìmián bùzú de niánqīngrén yě yǒu cùsǐ de fēngxiǎn.",
        "vn": "Chuyên gia nhắc nhở: người trẻ thường xuyên chịu áp lực quá lớn, thiếu ngủ cũng có nguy cơ đột tử."
      },
      {
        "zh": "这位运动员在比赛中突发心脏病猝死，令所有人震惊。",
        "py": "Zhè wèi yùndòngyuán zài bǐsài zhōng tūfā xīnzàngbìng cùsǐ, lìng suǒyǒu rén zhènjīng.",
        "vn": "Vận động viên này lên cơn đau tim đột ngột và đột tử ngay trong trận đấu, khiến tất cả mọi người bàng hoàng."
      }
    ],
    "colloFull": [
      {
        "zh": "运动猝死",
        "py": "yùndòng cùsǐ",
        "vn": "đột tử khi vận động"
      },
      {
        "zh": "猝死事件",
        "py": "cùsǐ shìjiàn",
        "vn": "vụ đột tử"
      },
      {
        "zh": "猝死的风险",
        "py": "cùsǐ de fēngxiǎn",
        "vn": "nguy cơ đột tử"
      },
      {
        "zh": "心源性猝死",
        "py": "xīnyuánxìng cùsǐ",
        "vn": "đột tử do tim"
      }
    ],
    "patterns": [
      {
        "s": "因 + nguyên nhân + 而猝死",
        "m": "đột tử vì …"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sau khi liên tiếp xảy ra mấy vụ nhân viên đột tử, công ty này buộc phải xem xét lại chế độ làm thêm giờ.",
        "answer": "接连发生几起员工猝死事件之后，这家公司不得不重新审视加班制度。",
        "answerPy": "Jiēlián fāshēng jǐ qǐ yuángōng cùsǐ shìjiàn zhīhòu, zhè jiā gōngsī bùdébù chóngxīn shěnshì jiābān zhìdù.",
        "note": "起 là lượng từ của vụ việc (几起事件); 不得不 = buộc phải.",
        "pair": "不得不"
      },
      {
        "promptLang": "vi",
        "prompt": "Đột tử vì làm việc quá sức hoàn toàn không phải là nỗi lo vô cớ.",
        "answer": "因过度劳累而猝死并非杞人忧天。",
        "answerPy": "Yīn guòdù láolèi ér cùsǐ bìngfēi qǐrén-yōutiān.",
        "note": "因……而…… (văn viết). Ôn 并非 (顶石 Bài 1) và 杞人忧天 (顶石 Bài 11).",
        "pair": "并非"
      }
    ]
  },
  {
    "n": 7,
    "zh": "显性",
    "py": "xiǎnxìng",
    "pos": "Tính từ",
    "vn": "lộ ra ngoài, công khai; (sinh học) trội",
    "hv": "hiển tính",
    "em": "🔍",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: chỉ tính chất hoặc tính trạng biểu hiện ra bên ngoài (指性质或性状表现在外的), ví dụ 显性特征 (đặc trưng lộ rõ), 显性基因 (gen trội). Trái nghĩa: 隐性 (ẩn, tiềm ẩn). Trong bài: 成为显性的控诉与新闻 — những lời than phiền vốn âm thầm nay đã “lộ diện”, thành lời tố cáo công khai và tin tức.",
      "Âm Hán Việt “hiển tính” ít dùng; tuỳ ngữ cảnh dịch “lộ rõ, công khai, hữu hình” hoặc trong sinh học là “trội” (显性基因 = gen trội, 隐性基因 = gen lặn). Trong kinh tế hay nói cặp 显性成本 / 隐性成本 (chi phí hữu hình / chi phí ẩn). Thường làm định ngữ: 显性 + 的 + N."
    ],
    "usage": "显性 + 特征／基因／成本／问题; 显性 ↔ 隐性",
    "collo": [
      "显性特征",
      "显性基因",
      "显性成本",
      "显性与隐性"
    ],
    "ex_zh": "“被猝死”的程序员，“累成狗”的年轻人……这两年，民间的抱怨与传闻，终于成为显性的控诉与新闻。",
    "ex_py": "“Bèi cùsǐ” de chéngxùyuán, “lèichénggǒu” de niánqīngrén…… zhè liǎng nián, mínjiān de bàoyuàn yǔ chuánwén, zhōngyú chéngwéi xiǎnxìng de kòngsù yǔ xīnwén.",
    "ex_vn": "Những lập trình viên “bị” đột tử, những người trẻ “mệt như chó”… mấy năm nay, lời than phiền và tin đồn trong dân gian cuối cùng đã trở thành lời tố cáo công khai và tin tức.",
    "exList": [
      {
        "zh": "“被猝死”的程序员，“累成狗”的年轻人……这两年，民间的抱怨与传闻，终于成为显性的控诉与新闻。",
        "py": "“Bèi cùsǐ” de chéngxùyuán, “lèichénggǒu” de niánqīngrén…… zhè liǎng nián, mínjiān de bàoyuàn yǔ chuánwén, zhōngyú chéngwéi xiǎnxìng de kòngsù yǔ xīnwén.",
        "vn": "Những lập trình viên “bị” đột tử, những người trẻ “mệt như chó”… mấy năm nay, lời than phiền và tin đồn trong dân gian cuối cùng đã trở thành lời tố cáo công khai và tin tức."
      },
      {
        "zh": "在遗传学上，显性基因和隐性基因共同决定了一个人的长相。",
        "py": "Zài yíchuánxué shàng, xiǎnxìng jīyīn hé yǐnxìng jīyīn gòngtóng juédìng le yí ge rén de zhǎngxiàng.",
        "vn": "Về mặt di truyền học, gen trội và gen lặn cùng quyết định diện mạo của một người."
      },
      {
        "zh": "加班费是企业的显性成本，而员工的健康损失却是一种看不见的隐性成本。",
        "py": "Jiābānfèi shì qǐyè de xiǎnxìng chéngběn, ér yuángōng de jiànkāng sǔnshī què shì yì zhǒng kàn bu jiàn de yǐnxìng chéngběn.",
        "vn": "Tiền làm thêm giờ là chi phí hữu hình của doanh nghiệp, còn tổn hại sức khoẻ của nhân viên lại là một loại chi phí ẩn không nhìn thấy được."
      }
    ],
    "colloFull": [
      {
        "zh": "显性特征",
        "py": "xiǎnxìng tèzhēng",
        "vn": "đặc trưng lộ rõ bên ngoài"
      },
      {
        "zh": "显性基因",
        "py": "xiǎnxìng jīyīn",
        "vn": "gen trội"
      },
      {
        "zh": "显性成本",
        "py": "xiǎnxìng chéngběn",
        "vn": "chi phí hữu hình"
      },
      {
        "zh": "显性与隐性",
        "py": "xiǎnxìng yǔ yǐnxìng",
        "vn": "hiện và ẩn"
      }
    ],
    "patterns": [
      {
        "s": "显性 ↔ 隐性",
        "m": "lộ ra ngoài ↔ ẩn bên trong (gen trội ↔ gen lặn)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nhiều vấn đề trước đây chỉ được bàn tán sau lưng, nay đều đã trở thành vấn đề công khai.",
        "answer": "很多过去只在私下议论的问题，如今都变成了显性问题。",
        "answerPy": "Hěn duō guòqu zhǐ zài sīxià yìlùn de wèntí, rújīn dōu biànchéng le xiǎnxìng wèntí.",
        "note": "私下 = sau lưng, riêng tư; 显性问题 = vấn đề đã lộ rõ, ai cũng thấy.",
        "pair": "过去……，如今……"
      },
      {
        "promptLang": "vi",
        "prompt": "Áp lực tâm lý thường là ẩn, không lộ rõ như bệnh tật trên cơ thể.",
        "answer": "心理压力往往是隐性的，不像身体上的疾病那样显性。",
        "answerPy": "Xīnlǐ yālì wǎngwǎng shì yǐnxìng de, bú xiàng shēntǐ shàng de jíbìng nàyàng xiǎnxìng.",
        "note": "Cặp trái nghĩa 隐性 / 显性; 不像……那样 + Adj = không … như ….",
        "pair": "不像……那样"
      }
    ]
  },
  {
    "n": 8,
    "zh": "控诉",
    "py": "kòngsù",
    "pos": "Danh từ",
    "vn": "lời tố cáo, sự lên án; (động từ) tố cáo, lên án",
    "hv": "khống tố",
    "em": "📢",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: (người bị hại) trình bày với cơ quan hữu quan hoặc với công chúng những gì mình phải chịu, yêu cầu kẻ gây hại bị pháp luật hoặc dư luận trừng phạt (向有关机关或公众陈述受害经过，请求对于加害者做出法律的或舆论的制裁). Sách xếp là danh từ (显性的控诉 — lời tố cáo công khai), nhưng từ này cũng làm động từ rất thường gặp: 控诉罪行, 控诉那个时代.",
      "BẪY Hán Việt: “khống” khiến người Việt nghĩ tới “vu khống” — sai hoàn toàn! 控诉 là NGƯỜI BỊ HẠI kể tội để đòi công lý, tiếng Việt: “tố cáo, lên án, kể tội”. Phân biệt: 指控 = cáo buộc, buộc tội (ai phạm tội gì); 起诉 = khởi kiện; 上诉 = kháng cáo; 告诉 = bảo cho biết. 词语搭配 của sách: 控诉罪行, 控诉暴行, 血泪控诉, 控诉时代."
    ],
    "usage": "控诉 + 罪行／暴行／时代; 血泪控诉; 对……的控诉 (từ mở rộng *)",
    "collo": [
      "控诉罪行",
      "控诉暴行",
      "血泪控诉",
      "控诉时代"
    ],
    "ex_zh": "这两年，民间的抱怨与传闻，终于成为显性的控诉与新闻。",
    "ex_py": "Zhè liǎng nián, mínjiān de bàoyuàn yǔ chuánwén, zhōngyú chéngwéi xiǎnxìng de kòngsù yǔ xīnwén.",
    "ex_vn": "Mấy năm nay, những lời than phiền và tin đồn trong dân gian cuối cùng đã trở thành lời tố cáo công khai và tin tức.",
    "exList": [
      {
        "zh": "这两年，民间的抱怨与传闻，终于成为显性的控诉与新闻。",
        "py": "Zhè liǎng nián, mínjiān de bàoyuàn yǔ chuánwén, zhōngyú chéngwéi xiǎnxìng de kòngsù yǔ xīnwén.",
        "vn": "Mấy năm nay, những lời than phiền và tin đồn trong dân gian cuối cùng đã trở thành lời tố cáo công khai và tin tức."
      },
      {
        "zh": "画家用手中的笔控诉着那个黑暗的时代。",
        "py": "Huàjiā yòng shǒu zhōng de bǐ kòngsù zhe nàge hēi'àn de shídài.",
        "vn": "Người hoạ sĩ dùng ngòi bút trong tay để lên án thời đại đen tối ấy."
      },
      {
        "zh": "老人通过这个童话故事，含蓄地控诉了那个冷漠无情的世界。",
        "py": "Lǎorén tōngguò zhège tónghuà gùshi, hánxù de kòngsù le nàge lěngmò wúqíng de shìjiè.",
        "vn": "Qua câu chuyện cổ tích này, ông lão đã kín đáo lên án thế giới lạnh lùng vô tình kia."
      }
    ],
    "colloFull": [
      {
        "zh": "控诉罪行",
        "py": "kòngsù zuìxíng",
        "vn": "tố cáo tội ác"
      },
      {
        "zh": "控诉暴行",
        "py": "kòngsù bàoxíng",
        "vn": "lên án hành vi tàn bạo"
      },
      {
        "zh": "血泪控诉",
        "py": "xuèlèi kòngsù",
        "vn": "lời tố cáo đẫm máu và nước mắt"
      },
      {
        "zh": "控诉时代",
        "py": "kòngsù shídài",
        "vn": "lên án thời đại"
      }
    ],
    "patterns": [
      {
        "s": "控诉 ≠ 指控",
        "m": "控诉: người bị hại kể tội, lên án; 指控: cáo buộc ai đó phạm tội"
      },
      {
        "s": "对 + N + 的控诉",
        "m": "lời tố cáo / lên án đối với N"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bộ phim lên án sự lạnh lùng của xã hội ấy bằng một giọng kể rất bình thản.",
        "answer": "这部电影用非常平静的语气控诉了那个社会的冷漠。",
        "answerPy": "Zhè bù diànyǐng yòng fēicháng píngjìng de yǔqì kòngsù le nàge shèhuì de lěngmò.",
        "note": "控诉 làm động từ, tân ngữ là điều xấu bị lên án (冷漠).",
        "pair": "用……控诉……"
      },
      {
        "promptLang": "vi",
        "prompt": "Đọc những lá thư ấy, ai cũng không kìm được nghẹn ngào — đó là lời tố cáo đẫm máu và nước mắt đối với chiến tranh.",
        "answer": "读着这些信，谁都不由得哽咽起来——这是对战争的血泪控诉。",
        "answerPy": "Dú zhe zhèxiē xìn, shuí dōu bùyóude gěngyè qǐlai — zhè shì duì zhànzhēng de xuèlèi kòngsù.",
        "note": "血泪控诉 là cụm 词语搭配 của sách. Ôn 不由得 (顶石 Bài 15).",
        "pair": "不由得"
      }
    ]
  },
  {
    "n": 9,
    "zh": "谎称",
    "py": "huǎngchēng",
    "pos": "Động từ",
    "vn": "nói dối rằng, khai man là",
    "hv": "hoang xưng",
    "em": "🤥",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: cố ý không nói thật (故意不说实话). Cụ thể hơn: bịa ra một lời nói để che giấu sự thật — “nói dối rằng”, “khai man là”. 谎 = lời nói dối (说谎, 撒谎), 称 = nói, xưng. Trong bài: 有的公司加班成“疯”，却谎称是“年轻人太拼” — công ty bắt làm thêm đến “phát điên” mà lại nói dối là do “người trẻ quá chăm chỉ”.",
      "Văn viết, báo chí; khẩu ngữ nói 骗人说 / 撒谎说. Sau 谎称 là nội dung lời nói dối (một mệnh đề): 谎称自己是医生, 谎称身体不适. Phân biệt: 声称 = tuyên bố (chưa chắc là dối); 号称 = tự xưng / được mệnh danh. Âm “hoang xưng” không dùng trong tiếng Việt."
    ],
    "usage": "谎称 + mệnh đề (自己是……／生病了／家里有事); 却谎称…… (từ mở rộng *)",
    "collo": [
      "谎称生病",
      "谎称自己是",
      "谎称身体不适",
      "却谎称"
    ],
    "ex_zh": "有的公司加班成“疯”，却谎称是“年轻人太拼”。",
    "ex_py": "Yǒude gōngsī jiābān chéng “fēng”, què huǎngchēng shì “niánqīngrén tài pīn”.",
    "ex_vn": "Có công ty bắt làm thêm đến mức “phát điên”, vậy mà lại nói dối rằng tại “người trẻ quá liều mạng”.",
    "exList": [
      {
        "zh": "有的公司加班成“疯”，却谎称是“年轻人太拼”。",
        "py": "Yǒude gōngsī jiābān chéng “fēng”, què huǎngchēng shì “niánqīngrén tài pīn”.",
        "vn": "Có công ty bắt làm thêm đến mức “phát điên”, vậy mà lại nói dối rằng tại “người trẻ quá liều mạng”."
      },
      {
        "zh": "这名男子谎称自己是银行工作人员，骗走了老人的十万元存款。",
        "py": "Zhè míng nánzǐ huǎngchēng zìjǐ shì yínháng gōngzuò rényuán, piàn zǒu le lǎorén de shíwàn yuán cúnkuǎn.",
        "vn": "Người đàn ông này khai man mình là nhân viên ngân hàng, lừa lấy một trăm nghìn tệ tiền tiết kiệm của cụ già."
      },
      {
        "zh": "为了不参加周末的团建活动，他谎称家里有急事。",
        "py": "Wèile bù cānjiā zhōumò de tuánjiàn huódòng, tā huǎngchēng jiāli yǒu jíshì.",
        "vn": "Để khỏi phải dự buổi hoạt động gắn kết tập thể cuối tuần, anh ta nói dối là nhà có việc gấp."
      }
    ],
    "colloFull": [
      {
        "zh": "谎称生病",
        "py": "huǎngchēng shēngbìng",
        "vn": "nói dối là bị ốm"
      },
      {
        "zh": "谎称自己是记者",
        "py": "huǎngchēng zìjǐ shì jìzhě",
        "vn": "khai man mình là nhà báo"
      },
      {
        "zh": "谎称身体不适",
        "py": "huǎngchēng shēntǐ búshì",
        "vn": "nói dối là trong người không khoẻ"
      },
      {
        "zh": "却谎称",
        "py": "què huǎngchēng",
        "vn": "vậy mà lại nói dối rằng"
      }
    ],
    "patterns": [
      {
        "s": "谎称 + (自己) + 是／有／生了……",
        "m": "nói dối rằng (mình) là / có …"
      },
      {
        "s": "谎称 vs 声称",
        "m": "谎称: chắc chắn là nói dối; 声称: tuyên bố (thật hay dối chưa rõ)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hắn khai man mình là bác sĩ, lừa được lòng tin của không ít người.",
        "answer": "他谎称自己是医生，骗取了不少人的信任。",
        "answerPy": "Tā huǎngchēng zìjǐ shì yīshēng, piànqǔ le bùshǎo rén de xìnrèn.",
        "note": "骗取 + 信任 / 钱财 = lừa lấy; 谎称 + 自己是….",
        "pair": "谎称自己是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Công ty rõ ràng đang ép nhân viên làm thêm, vậy mà lại nói dối rằng nhân viên tự nguyện.",
        "answer": "公司明明是在强迫员工加班，却谎称是员工自愿的。",
        "answerPy": "Gōngsī míngmíng shì zài qiǎngpò yuángōng jiābān, què huǎngchēng shì yuángōng zìyuàn de.",
        "note": "明明……却…… nêu sự thật rành rành rồi lật lại. Ôn 明明 (顶石 Bài 1).",
        "pair": "明明……却……"
      }
    ]
  },
  {
    "n": 10,
    "zh": "机制",
    "py": "jīzhì",
    "pos": "Danh từ",
    "vn": "cơ chế (cách một hệ thống, bộ phận vận hành)",
    "hv": "cơ chế",
    "em": "⚙️",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa (mục 10): quá trình hoặc phương thức mà tổ chức của một hệ thống công việc, hay các bộ phận trong đó, tác động lẫn nhau (工作系统的组织或部门间相互作用的过程或方式), ví dụ 分配机制 (cơ chế phân phối), 奖惩机制 (cơ chế thưởng phạt). Trong bài: KPI倒逼机制 — cơ chế dùng chỉ tiêu KPI để “ép ngược”, buộc nhân viên phải chạy theo; và 工时协商机制 — cơ chế thương lượng giờ làm.",
      "Hán Việt “cơ chế” trùng khít. Lưu ý: sách in 机制 HAI LẦN (mục 10 nghĩa hẹp — cơ chế vận hành trong một tổ chức; mục 44 nghĩa rộng — cơ chế nói chung, đi cặp với 体制). Phân biệt: 机制 = cách các bộ phận phối hợp, vận hành; 体制 = thể chế, cơ cấu tổ chức; 制度 = chế độ, quy định cụ thể (加班制度). Động từ đi kèm: 建立 / 健全 / 完善 + 机制."
    ],
    "usage": "建立／健全／完善 + ……机制; 分配机制, 奖惩机制, 考核机制, 协商机制",
    "collo": [
      "分配机制",
      "奖惩机制",
      "倒逼机制",
      "建立机制"
    ],
    "ex_zh": "没错，它们都没有“加班文化”，只是有着扎实的“加班考核”或者KPI倒逼机制而已。",
    "ex_py": "Méi cuò, tāmen dōu méiyǒu “jiābān wénhuà”, zhǐshì yǒu zhe zhāshi de “jiābān kǎohé” huòzhě KPI dàobī jīzhì éryǐ.",
    "ex_vn": "Không sai, các công ty ấy đều không có “văn hoá làm thêm giờ”, chỉ có “chế độ chấm điểm làm thêm” chặt chẽ hoặc cơ chế dùng KPI ép ngược mà thôi.",
    "exList": [
      {
        "zh": "没错，它们都没有“加班文化”，只是有着扎实的“加班考核”或者KPI倒逼机制而已。",
        "py": "Méi cuò, tāmen dōu méiyǒu “jiābān wénhuà”, zhǐshì yǒu zhe zhāshi de “jiābān kǎohé” huòzhě KPI dàobī jīzhì éryǐ.",
        "vn": "Không sai, các công ty ấy đều không có “văn hoá làm thêm giờ”, chỉ có “chế độ chấm điểm làm thêm” chặt chẽ hoặc cơ chế dùng KPI ép ngược mà thôi."
      },
      {
        "zh": "公司建立了公平的奖惩机制以后，员工的积极性明显提高了。",
        "py": "Gōngsī jiànlì le gōngpíng de jiǎngchéng jīzhì yǐhòu, yuángōng de jījíxìng míngxiǎn tígāo le.",
        "vn": "Sau khi công ty xây dựng được cơ chế thưởng phạt công bằng, tính tích cực của nhân viên tăng lên rõ rệt."
      },
      {
        "zh": "缺乏有效的监督机制，再好的规定也难免变成一纸空文。",
        "py": "Quēfá yǒuxiào de jiāndū jīzhì, zài hǎo de guīdìng yě nánmiǎn biànchéng yìzhǐ-kōngwén.",
        "vn": "Thiếu cơ chế giám sát hiệu quả thì quy định có hay đến mấy cũng khó tránh khỏi thành giấy tờ suông. (Ôn 难免 — HSK 5)"
      }
    ],
    "colloFull": [
      {
        "zh": "分配机制",
        "py": "fēnpèi jīzhì",
        "vn": "cơ chế phân phối"
      },
      {
        "zh": "奖惩机制",
        "py": "jiǎngchéng jīzhì",
        "vn": "cơ chế thưởng phạt"
      },
      {
        "zh": "倒逼机制",
        "py": "dàobī jīzhì",
        "vn": "cơ chế ép ngược (tạo sức ép buộc phải làm)"
      },
      {
        "zh": "建立机制",
        "py": "jiànlì jīzhì",
        "vn": "xây dựng cơ chế"
      },
      {
        "zh": "协商机制",
        "py": "xiéshāng jīzhì",
        "vn": "cơ chế thương lượng"
      }
    ],
    "patterns": [
      {
        "s": "建立／健全 + N + 机制",
        "m": "xây dựng / hoàn thiện cơ chế …"
      },
      {
        "s": "机制 / 体制 / 制度",
        "m": "cơ chế vận hành / thể chế, cơ cấu / chế độ, quy định cụ thể"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cơ chế phân phối không hợp lý chính là mấu chốt khiến nhiều nhân tài ra đi.",
        "answer": "分配机制不合理，是很多人才流失的症结所在。",
        "answerPy": "Fēnpèi jīzhì bù hélǐ, shì hěn duō réncái liúshī de zhēngjié suǒzài.",
        "note": "症结所在 = mấu chốt của vấn đề nằm ở đó (症结 là từ mới số 27).",
        "pair": "……是……的症结所在"
      },
      {
        "promptLang": "vi",
        "prompt": "Lương của nhân viên mới hoàn toàn phụ thuộc vào cơ chế đánh giá của phòng ban.",
        "answer": "新员工的工资完全取决于部门的考核机制。",
        "answerPy": "Xīn yuángōng de gōngzī wánquán qǔjué yú bùmén de kǎohé jīzhì.",
        "note": "考核机制 = cơ chế đánh giá, chấm điểm. Ôn 取决于 (顶石 Bài 7).",
        "pair": "取决于"
      }
    ]
  },
  {
    "n": 11,
    "zh": "熬夜",
    "py": "áoyè",
    "pos": "Động từ",
    "vn": "thức khuya, thức đêm",
    "hv": "ngao dạ",
    "em": "🌙",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: thức thâu đêm hoặc thức đến tận khuya không ngủ (通宵或深夜不睡觉). 熬 vốn nghĩa là “ninh, sắc” (熬粥, 熬药) và “chịu đựng, cố gắng vượt qua” (熬过难关) — 熬夜 là “gồng mình chịu đựng qua đêm”, nên có sắc thái vất vả, mệt mỏi. Trong bài: 夜以继日加班熬夜 và sản phẩm bảo hiểm “熬夜险”.",
      "Là từ ly hợp: 熬了一夜, 熬了两个通宵, 熬不了夜. Hay đi: 熬夜加班, 熬夜复习, 经常熬夜. Khẩu ngữ “cú đêm” = 夜猫子. Đừng dùng 熬夜 cho việc ngủ muộn vì vui chơi một lần nhẹ nhàng — từ này gợi sự kéo dài, hao sức."
    ],
    "usage": "熬夜 + 加班／复习／赶稿; 熬了一夜; 长期熬夜; 熬夜险",
    "collo": [
      "熬夜加班",
      "熬夜复习",
      "经常熬夜",
      "熬了一整夜"
    ],
    "ex_zh": "夜以继日加班熬夜似乎已经成为一种工作日常，甚至披着道德与情怀的外衣，在诸多企事业单位之间招摇。",
    "ex_py": "Yèyǐjìrì jiābān áoyè sìhū yǐjīng chéngwéi yì zhǒng gōngzuò rìcháng, shènzhì pīzhe dàodé yǔ qínghuái de wàiyī, zài zhūduō qǐshìyè dānwèi zhījiān zhāoyáo.",
    "ex_vn": "Làm thêm, thức đêm ngày này qua ngày khác dường như đã thành chuyện thường ngày trong công việc, thậm chí còn khoác chiếc áo đạo đức và “tâm huyết”, nghênh ngang khắp các doanh nghiệp, đơn vị sự nghiệp.",
    "exList": [
      {
        "zh": "夜以继日加班熬夜似乎已经成为一种工作日常，甚至披着道德与情怀的外衣，在诸多企事业单位之间招摇。",
        "py": "Yèyǐjìrì jiābān áoyè sìhū yǐjīng chéngwéi yì zhǒng gōngzuò rìcháng, shènzhì pīzhe dàodé yǔ qínghuái de wàiyī, zài zhūduō qǐshìyè dānwèi zhījiān zhāoyáo.",
        "vn": "Làm thêm, thức đêm ngày này qua ngày khác dường như đã thành chuyện thường ngày trong công việc, thậm chí còn khoác chiếc áo đạo đức và “tâm huyết”, nghênh ngang khắp các doanh nghiệp, đơn vị sự nghiệp."
      },
      {
        "zh": "考试前一天晚上他熬夜复习，结果第二天在考场上困得睁不开眼。",
        "py": "Kǎoshì qián yì tiān wǎnshang tā áoyè fùxí, jiéguǒ dì èr tiān zài kǎochǎng shàng kùn de zhēng bu kāi yǎn.",
        "vn": "Tối hôm trước kỳ thi cậu ấy thức khuya ôn bài, kết quả hôm sau trong phòng thi buồn ngủ đến không mở nổi mắt."
      },
      {
        "zh": "为了赶在截止日期前交方案，整个团队已经连续熬夜一个星期了。",
        "py": "Wèile gǎn zài jiézhǐ rìqī qián jiāo fāng'àn, zhěnggè tuánduì yǐjīng liánxù áoyè yí ge xīngqī le.",
        "vn": "Để kịp nộp phương án trước hạn chót, cả nhóm đã thức khuya liền một tuần rồi."
      }
    ],
    "colloFull": [
      {
        "zh": "熬夜加班",
        "py": "áoyè jiābān",
        "vn": "thức khuya làm thêm"
      },
      {
        "zh": "熬夜复习",
        "py": "áoyè fùxí",
        "vn": "thức khuya ôn bài"
      },
      {
        "zh": "经常熬夜",
        "py": "jīngcháng áoyè",
        "vn": "hay thức khuya"
      },
      {
        "zh": "熬了一整夜",
        "py": "áo le yì zhěng yè",
        "vn": "thức trắng cả đêm"
      }
    ],
    "patterns": [
      {
        "s": "熬 + 了 + thời lượng + (的)夜／通宵",
        "m": "từ ly hợp: 熬了一夜, 熬了两个通宵"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Thức khuya làm thêm, nhìn ngắn hạn có vẻ hiệu quả cao, nhưng về lâu dài lại hại sức khoẻ.",
        "answer": "熬夜加班短期看似效率很高，长期来看却会损害健康。",
        "answerPy": "Áoyè jiābān duǎnqī kànsì xiàolǜ hěn gāo, chángqī lái kàn què huì sǔnhài jiànkāng.",
        "note": "看似 = trông có vẻ (thực ra không phải). Ôn 看似 (顶石 Bài 12).",
        "pair": "看似……却……"
      },
      {
        "promptLang": "vi",
        "prompt": "Mọi người khuyên cậu ấy đừng thức khuya, vậy mà cậu ấy lại cứ chơi game đến ba giờ sáng.",
        "answer": "大家劝他别熬夜，他偏偏要打游戏打到凌晨三点。",
        "answerPy": "Dàjiā quàn tā bié áoyè, tā piānpiān yào dǎ yóuxì dǎdào língchén sān diǎn.",
        "note": "偏偏 = cố tình làm ngược lời khuyên. Ôn 偏偏 (顶石 Bài 1).",
        "pair": "偏偏"
      }
    ]
  },
  {
    "n": 12,
    "zh": "情怀",
    "py": "qínghuái",
    "pos": "Danh từ",
    "vn": "tâm tình, tấm lòng; lý tưởng, tâm huyết",
    "hv": "tình hoài",
    "em": "🌸",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: tâm trạng, tâm cảnh mang một tình cảm nào đó (含有某种感情的心境), ví dụ 爱国情怀 (tấm lòng yêu nước). Từ này văn vẻ, chỉ những tình cảm cao đẹp, sâu lắng: 家国情怀, 人文情怀. Gần đây trên mạng 情怀 còn chỉ “lý tưởng, đam mê, tâm huyết” không vì tiền (做企业要有情怀).",
      "Trong bài có giọng mỉa mai: làm thêm giờ “披着道德与情怀的外衣” — khoác áo đạo đức và “tâm huyết”, và câu kết 靠情怀奉献毕竟是不可持续的 — cống hiến chỉ nhờ “tâm huyết” thì không bền. Tiếng Việt không có “tình hoài”, phải dịch theo văn cảnh. 词语搭配 của sách: 高尚的情怀, 浪漫主义情怀, 伤感的情怀, 无私的情怀, 富有情怀."
    ],
    "usage": "高尚的／无私的／伤感的 + 情怀; 富有情怀; 家国／人文／爱国 + 情怀; 靠情怀……",
    "collo": [
      "高尚的情怀",
      "浪漫主义情怀",
      "无私的情怀",
      "富有情怀"
    ],
    "ex_zh": "夜以继日加班熬夜似乎已经成为一种工作日常，甚至披着道德与情怀的外衣，在诸多企事业单位之间招摇。",
    "ex_py": "Yèyǐjìrì jiābān áoyè sìhū yǐjīng chéngwéi yì zhǒng gōngzuò rìcháng, shènzhì pīzhe dàodé yǔ qínghuái de wàiyī, zài zhūduō qǐshìyè dānwèi zhījiān zhāoyáo.",
    "ex_vn": "Ngày đêm làm thêm, thức khuya dường như đã thành chuyện thường ngày, thậm chí còn khoác chiếc áo đạo đức và “tâm huyết”, nghênh ngang giữa vô số doanh nghiệp, đơn vị.",
    "exList": [
      {
        "zh": "夜以继日加班熬夜似乎已经成为一种工作日常，甚至披着道德与情怀的外衣，在诸多企事业单位之间招摇。",
        "py": "Yèyǐjìrì jiābān áoyè sìhū yǐjīng chéngwéi yì zhǒng gōngzuò rìcháng, shènzhì pīzhe dàodé yǔ qínghuái de wàiyī, zài zhūduō qǐshìyè dānwèi zhījiān zhāoyáo.",
        "vn": "Ngày đêm làm thêm, thức khuya dường như đã thành chuyện thường ngày, thậm chí còn khoác chiếc áo đạo đức và “tâm huyết”, nghênh ngang giữa vô số doanh nghiệp, đơn vị."
      },
      {
        "zh": "善良是一种美德，是一种高尚的情怀。它发自人的内心，它是人与人之间看得见的爱。",
        "py": "Shànliáng shì yì zhǒng měidé, shì yì zhǒng gāoshàng de qínghuái. Tā fāzì rén de nèixīn, tā shì rén yǔ rén zhījiān kàn de jiàn de ài.",
        "vn": "Lòng tốt là một đức tính đẹp, là một tấm lòng cao thượng. Nó xuất phát từ trong tim, là tình yêu thương nhìn thấy được giữa người với người."
      },
      {
        "zh": "曾宪梓是一个富有情怀的企业家，他所创立的曾宪梓教育基金会在尊师重教、扶困助学等方面发挥了独特的作用。",
        "py": "Zēng Xiànzǐ shì yí ge fùyǒu qínghuái de qǐyèjiā, tā suǒ chuànglì de Zēng Xiànzǐ jiàoyù jījīnhuì zài zūnshī-zhòngjiào, fúkùn-zhùxué děng fāngmiàn fāhuī le dútè de zuòyòng.",
        "vn": "Tăng Hiến Tử là một doanh nhân giàu tâm huyết; quỹ giáo dục Tăng Hiến Tử do ông sáng lập đã phát huy vai trò đặc biệt trong việc tôn sư trọng đạo, giúp học sinh nghèo đến trường."
      }
    ],
    "colloFull": [
      {
        "zh": "高尚的情怀",
        "py": "gāoshàng de qínghuái",
        "vn": "tấm lòng cao thượng"
      },
      {
        "zh": "浪漫主义情怀",
        "py": "làngmàn zhǔyì qínghuái",
        "vn": "tâm hồn lãng mạn"
      },
      {
        "zh": "伤感的情怀",
        "py": "shānggǎn de qínghuái",
        "vn": "nỗi niềm buồn thương"
      },
      {
        "zh": "无私的情怀",
        "py": "wúsī de qínghuái",
        "vn": "tấm lòng vô tư, vị tha"
      },
      {
        "zh": "富有情怀",
        "py": "fùyǒu qínghuái",
        "vn": "giàu tâm huyết, giàu tình cảm"
      }
    ],
    "patterns": [
      {
        "s": "Adj + 的 + 情怀 / 富有 + 情怀",
        "m": "tấm lòng …; giàu tâm huyết"
      },
      {
        "s": "靠情怀 + V",
        "m": "(mỉa mai) chỉ dựa vào “tâm huyết” mà làm"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Làm doanh nghiệp mà chỉ dựa vào tâm huyết thì không đủ, công ty muốn tồn tại rốt cuộc vẫn phải có lãi.",
        "answer": "做企业光靠情怀是不够的，公司要生存终究还是要赚钱。",
        "answerPy": "Zuò qǐyè guāng kào qínghuái shì bú gòu de, gōngsī yào shēngcún zhōngjiū háishi yào zhuànqián.",
        "note": "光靠 = chỉ dựa vào; 终究 = rốt cuộc (từ mới số 33). Ôn 终究 (顶石 Bài 8).",
        "pair": "光靠……是不够的"
      },
      {
        "promptLang": "vi",
        "prompt": "Bài thơ này thể hiện tình yêu quê hương đất nước sâu nặng của nhà thơ.",
        "answer": "这首诗表达了诗人深厚的家国情怀。",
        "answerPy": "Zhè shǒu shī biǎodá le shīrén shēnhòu de jiāguó qínghuái.",
        "note": "家国情怀 = tình cảm với gia đình và đất nước, rất hay gặp trong văn bình luận.",
        "pair": "表达……的情怀"
      }
    ]
  },
  {
    "n": 13,
    "zh": "招摇",
    "py": "zhāoyáo",
    "pos": "Động từ",
    "vn": "phô trương, khoe khoang, nghênh ngang",
    "hv": "chiêu dao",
    "em": "🦚",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: cố ý làm rùm beng, phô trương thanh thế để gây chú ý (故意大张声势，引人注意), ví dụ 招摇过市 (nghênh ngang khoe mẽ giữa phố). Sắc thái CHÊ. Trong bài, tác giả nhân hoá: thói làm thêm giờ “在诸多企事业单位之间招摇” — nghênh ngang khắp các doanh nghiệp như một thứ đáng tự hào.",
      "Hay gặp trong thành ngữ: 招摇过市, 招摇撞骗 (mạo danh để lừa bịp). Làm vị ngữ: 太招摇了 (phô trương quá). Âm “chiêu dao” không dùng; dịch “phô trương, khoe mẽ, nghênh ngang”. Gần nghĩa: 张扬 (để lộ ra, làm ầm lên — nhẹ hơn), 炫耀 (khoe khoang)."
    ],
    "usage": "招摇过市; 招摇撞骗; (太／别) 招摇; 在……之间招摇 (từ mở rộng *)",
    "collo": [
      "招摇过市",
      "招摇撞骗",
      "太招摇",
      "四处招摇"
    ],
    "ex_zh": "夜以继日加班熬夜似乎已经成为一种工作日常，甚至披着道德与情怀的外衣，在诸多企事业单位之间招摇。",
    "ex_py": "Yèyǐjìrì jiābān áoyè sìhū yǐjīng chéngwéi yì zhǒng gōngzuò rìcháng, shènzhì pīzhe dàodé yǔ qínghuái de wàiyī, zài zhūduō qǐshìyè dānwèi zhījiān zhāoyáo.",
    "ex_vn": "Làm thêm, thức đêm ngày đêm liền dường như đã thành chuyện thường, thậm chí còn khoác áo đạo đức và tâm huyết mà nghênh ngang khắp các doanh nghiệp, đơn vị sự nghiệp.",
    "exList": [
      {
        "zh": "夜以继日加班熬夜似乎已经成为一种工作日常，甚至披着道德与情怀的外衣，在诸多企事业单位之间招摇。",
        "py": "Yèyǐjìrì jiābān áoyè sìhū yǐjīng chéngwéi yì zhǒng gōngzuò rìcháng, shènzhì pīzhe dàodé yǔ qínghuái de wàiyī, zài zhūduō qǐshìyè dānwèi zhījiān zhāoyáo.",
        "vn": "Làm thêm, thức đêm ngày đêm liền dường như đã thành chuyện thường, thậm chí còn khoác áo đạo đức và tâm huyết mà nghênh ngang khắp các doanh nghiệp, đơn vị sự nghiệp."
      },
      {
        "zh": "他刚买了一辆跑车，就天天开着它在校园里招摇过市。",
        "py": "Tā gāng mǎi le yí liàng pǎochē, jiù tiāntiān kāi zhe tā zài xiàoyuán lǐ zhāoyáo-guòshì.",
        "vn": "Cậu ta vừa mua một chiếc xe thể thao, thế là ngày nào cũng lái nó đi nghênh ngang khoe mẽ trong khuôn viên trường."
      },
      {
        "zh": "出门在外，钱包里的现金别太招摇，免得被小偷盯上。",
        "py": "Chūmén zài wài, qiánbāo lǐ de xiànjīn bié tài zhāoyáo, miǎnde bèi xiǎotōu dīngshang.",
        "vn": "Ra ngoài thì đừng phô tiền trong ví ra quá, kẻo bị trộm để ý."
      }
    ],
    "colloFull": [
      {
        "zh": "招摇过市",
        "py": "zhāoyáo-guòshì",
        "vn": "nghênh ngang khoe mẽ ngoài phố"
      },
      {
        "zh": "招摇撞骗",
        "py": "zhāoyáo-zhuàngpiàn",
        "vn": "mạo danh lừa bịp"
      },
      {
        "zh": "太招摇了",
        "py": "tài zhāoyáo le",
        "vn": "phô trương quá"
      },
      {
        "zh": "四处招摇",
        "py": "sìchù zhāoyáo",
        "vn": "khoe khoang khắp nơi"
      }
    ],
    "patterns": [
      {
        "s": "(太／别) + 招摇",
        "m": "(quá / đừng) phô trương"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Giàu thì giàu thật, nhưng cũng chẳng cần phô trương đến vậy.",
        "answer": "有钱归有钱，可也没必要这么招摇。",
        "answerPy": "Yǒu qián guī yǒu qián, kě yě méi bìyào zhème zhāoyáo.",
        "note": "A归A，可…… = thừa nhận A rồi chuyển ý. Ôn A归A (顶石 Bài 8).",
        "pair": "A归A"
      },
      {
        "promptLang": "vi",
        "prompt": "Tên lừa đảo này mạo danh nhà báo, đi khắp nơi lừa bịp.",
        "answer": "这个骗子冒充记者，到处招摇撞骗。",
        "answerPy": "Zhège piànzi màochōng jìzhě, dàochù zhāoyáo-zhuàngpiàn.",
        "note": "冒充 = mạo danh; 招摇撞骗 = thành ngữ cố định.",
        "pair": "冒充……招摇撞骗"
      }
    ]
  },
  {
    "n": 14,
    "zh": "呼吁",
    "py": "hūyù",
    "pos": "Động từ",
    "vn": "kêu gọi, lên tiếng kêu gọi",
    "hv": "hô dụ",
    "em": "🗣️",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: trình bày với công chúng, xã hội để xin giúp đỡ hoặc đòi lẽ công bằng (向社会公众申述，请求援助或主持公道). Trong bài: 工会界委员就曾呼吁，要遏制过度加班现象 — các uỷ viên giới công đoàn từng lên tiếng kêu gọi phải kiềm chế tình trạng làm thêm quá mức.",
      "Âm “hô dụ” không dùng — dịch “kêu gọi, lên tiếng”. Phân biệt với 号召: 号召 là lời hiệu triệu thường từ trên xuống, có uy quyền (政府号召, 响应号召); 呼吁 là lên tiếng kêu gọi xã hội quan tâm / giúp đỡ, thường do chuyên gia, tổ chức, đại biểu đưa ra. Cấu trúc: 呼吁 + 社会／大家 + V; 向……呼吁. 词语搭配 của sách: 呼吁捐款, 呼吁环保, 呼吁公平, 呼吁平等, 积极呼吁, 大力呼吁."
    ],
    "usage": "呼吁 + (社会／大家) + V; 向……呼吁; 积极／大力 + 呼吁",
    "collo": [
      "呼吁捐款",
      "呼吁环保",
      "呼吁平等",
      "大力呼吁"
    ],
    "ex_zh": "2018年的全国两会上，工会界委员就曾呼吁，要遏制过度加班现象，在企业层面建立健全工时协商机制等。",
    "ex_py": "2018 nián de quánguó Liǎnghuì shàng, gōnghuìjiè wěiyuán jiù céng hūyù, yào èzhì guòdù jiābān xiànxiàng, zài qǐyè céngmiàn jiànlì jiànquán gōngshí xiéshāng jīzhì děng.",
    "ex_vn": "Tại kỳ “Lưỡng hội” toàn quốc năm 2018, các uỷ viên giới công đoàn từng lên tiếng kêu gọi phải kiềm chế tình trạng làm thêm quá mức, xây dựng và hoàn thiện cơ chế thương lượng giờ làm ở cấp doanh nghiệp…",
    "exList": [
      {
        "zh": "2018年的全国两会上，工会界委员就曾呼吁，要遏制过度加班现象，在企业层面建立健全工时协商机制等。",
        "py": "2018 nián de quánguó Liǎnghuì shàng, gōnghuìjiè wěiyuán jiù céng hūyù, yào èzhì guòdù jiābān xiànxiàng, zài qǐyè céngmiàn jiànlì jiànquán gōngshí xiéshāng jīzhì děng.",
        "vn": "Tại kỳ “Lưỡng hội” toàn quốc năm 2018, các uỷ viên giới công đoàn từng lên tiếng kêu gọi phải kiềm chế tình trạng làm thêm quá mức, xây dựng và hoàn thiện cơ chế thương lượng giờ làm ở cấp doanh nghiệp…"
      },
      {
        "zh": "我们应该呼吁全社会一起节约用水，让我们的地球变得更加美丽。",
        "py": "Wǒmen yīnggāi hūyù quán shèhuì yìqǐ jiéyuē yòngshuǐ, ràng wǒmen de dìqiú biànde gèngjiā měilì.",
        "vn": "Chúng ta nên kêu gọi toàn xã hội cùng tiết kiệm nước, để trái đất của chúng ta ngày càng đẹp hơn."
      },
      {
        "zh": "我要向社会大力呼吁保障女性平等的就业机会。",
        "py": "Wǒ yào xiàng shèhuì dàlì hūyù bǎozhàng nǚxìng píngděng de jiùyè jīhuì.",
        "vn": "Tôi muốn mạnh mẽ kêu gọi xã hội bảo đảm cơ hội việc làm bình đẳng cho phụ nữ."
      }
    ],
    "colloFull": [
      {
        "zh": "呼吁捐款",
        "py": "hūyù juānkuǎn",
        "vn": "kêu gọi quyên góp"
      },
      {
        "zh": "呼吁环保",
        "py": "hūyù huánbǎo",
        "vn": "kêu gọi bảo vệ môi trường"
      },
      {
        "zh": "呼吁公平",
        "py": "hūyù gōngpíng",
        "vn": "kêu gọi công bằng"
      },
      {
        "zh": "呼吁平等",
        "py": "hūyù píngděng",
        "vn": "kêu gọi bình đẳng"
      },
      {
        "zh": "大力呼吁",
        "py": "dàlì hūyù",
        "vn": "mạnh mẽ kêu gọi"
      }
    ],
    "patterns": [
      {
        "s": "(向 + 社会) + 呼吁 + V",
        "m": "kêu gọi (xã hội) làm gì"
      },
      {
        "s": "呼吁 vs 号召",
        "m": "呼吁: lên tiếng xin quan tâm, giúp đỡ; 号召: hiệu triệu từ trên xuống (响应号召)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nhiều chuyên gia kêu gọi doanh nghiệp tôn trọng quyền được nghỉ ngơi của người lao động.",
        "answer": "不少专家呼吁企业尊重劳动者的休息权。",
        "answerPy": "Bùshǎo zhuānjiā hūyù qǐyè zūnzhòng láodòngzhě de xiūxiquán.",
        "note": "呼吁 + đối tượng + V; 休息权 = quyền nghỉ ngơi.",
        "pair": "呼吁 + N + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Biết tin ấy, cô lập tức lên mạng kêu gọi mọi người quyên góp cho vùng bị lũ.",
        "answer": "得知这个消息后，她立刻在网上呼吁大家为灾区捐款。",
        "answerPy": "Dézhī zhège xiāoxi hòu, tā lìkè zài wǎngshang hūyù dàjiā wèi zāiqū juānkuǎn.",
        "note": "为 + 对象 + 捐款 = quyên góp cho ai; 得知 = biết được (văn viết).",
        "pair": "为……捐款"
      }
    ]
  },
  {
    "n": 15,
    "zh": "遏制",
    "py": "èzhì",
    "pos": "Động từ",
    "vn": "kiềm chế, ngăn chặn, kìm hãm",
    "hv": "át chế",
    "em": "🛑",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: ngăn lại; khống chế (制止；控制). Thường dùng để chặn đà phát triển của một hiện tượng XẤU đang lan rộng hoặc tăng nhanh. Trong bài: 要遏制过度加班现象 — phải kiềm chế, ngăn chặn tình trạng làm thêm quá mức.",
      "Âm “át chế” (át = chặn) không dùng — dịch “kiềm chế, ngăn chặn, kìm hãm”. Phân biệt: 抑制 = kìm nén (cảm xúc, phản ứng sinh lý: 抑制不住激动); 控制 = kiểm soát nói chung; 遏制 nhấn vào việc chặn một xu thế đang lên: 遏制……的势头／蔓延／上涨. 词语搭配 của sách: 遏制人口增长, 遏制通货膨胀, 遏制发展, 遏制腐败, 遏制……现象."
    ],
    "usage": "遏制 + 现象／势头／增长／上涨／腐败; 有效遏制; 以遏制……",
    "collo": [
      "遏制人口增长",
      "遏制通货膨胀",
      "遏制腐败",
      "遏制……现象"
    ],
    "ex_zh": "工会界委员就曾呼吁，要遏制过度加班现象，在企业层面建立健全工时协商机制等。",
    "ex_py": "Gōnghuìjiè wěiyuán jiù céng hūyù, yào èzhì guòdù jiābān xiànxiàng, zài qǐyè céngmiàn jiànlì jiànquán gōngshí xiéshāng jīzhì děng.",
    "ex_vn": "Các uỷ viên giới công đoàn từng kêu gọi phải ngăn chặn tình trạng làm thêm quá mức, xây dựng và hoàn thiện cơ chế thương lượng giờ làm ở cấp doanh nghiệp.",
    "exList": [
      {
        "zh": "工会界委员就曾呼吁，要遏制过度加班现象，在企业层面建立健全工时协商机制等。",
        "py": "Gōnghuìjiè wěiyuán jiù céng hūyù, yào èzhì guòdù jiābān xiànxiàng, zài qǐyè céngmiàn jiànlì jiànquán gōngshí xiéshāng jīzhì děng.",
        "vn": "Các uỷ viên giới công đoàn từng kêu gọi phải ngăn chặn tình trạng làm thêm quá mức, xây dựng và hoàn thiện cơ chế thương lượng giờ làm ở cấp doanh nghiệp."
      },
      {
        "zh": "民众期待新的就业政策能够有效遏制失业率的持续上升。",
        "py": "Mínzhòng qīdài xīn de jiùyè zhèngcè nénggòu yǒuxiào èzhì shīyèlǜ de chíxù shàngshēng.",
        "vn": "Người dân mong chính sách việc làm mới có thể kìm hãm hiệu quả việc tỷ lệ thất nghiệp liên tục tăng."
      },
      {
        "zh": "越南、印度等大米出口国近期都宣布了出口限制政策以遏制国内大米价格的飞涨。",
        "py": "Yuènán, Yìndù děng dàmǐ chūkǒu guó jìnqī dōu xuānbù le chūkǒu xiànzhì zhèngcè yǐ èzhì guónèi dàmǐ jiàgé de fēizhǎng.",
        "vn": "Gần đây các nước xuất khẩu gạo như Việt Nam, Ấn Độ đều công bố chính sách hạn chế xuất khẩu để kìm đà tăng vọt của giá gạo trong nước."
      }
    ],
    "colloFull": [
      {
        "zh": "遏制人口增长",
        "py": "èzhì rénkǒu zēngzhǎng",
        "vn": "kìm hãm tăng dân số"
      },
      {
        "zh": "遏制通货膨胀",
        "py": "èzhì tōnghuò péngzhàng",
        "vn": "kiềm chế lạm phát"
      },
      {
        "zh": "遏制发展",
        "py": "èzhì fāzhǎn",
        "vn": "kìm hãm sự phát triển"
      },
      {
        "zh": "遏制腐败",
        "py": "èzhì fǔbài",
        "vn": "ngăn chặn tham nhũng"
      },
      {
        "zh": "遏制……现象",
        "py": "èzhì…… xiànxiàng",
        "vn": "ngăn chặn hiện tượng …"
      }
    ],
    "patterns": [
      {
        "s": "(有效) 遏制 + 势头／现象／上涨",
        "m": "ngăn chặn (hiệu quả) đà / hiện tượng / sự tăng"
      },
      {
        "s": "遏制 vs 抑制",
        "m": "遏制: chặn xu thế xấu ngoài xã hội; 抑制: kìm nén cảm xúc, phản ứng"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nếu không kịp thời ngăn chặn, xu thế này sẽ ngày càng lan rộng.",
        "answer": "如果不及时遏制，这种势头就会日益蔓延。",
        "answerPy": "Rúguǒ bù jíshí èzhì, zhè zhǒng shìtou jiù huì rìyì mànyán.",
        "note": "日益蔓延 lấy từ bài khoá (之所以日益蔓延); 势头 = đà, xu thế.",
        "pair": "如果不……，就会……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chính phủ đã đưa ra một loạt biện pháp để kìm hãm giá nhà tăng quá nhanh.",
        "answer": "政府出台了一系列措施，以遏制房价过快上涨。",
        "answerPy": "Zhèngfǔ chūtái le yíxìliè cuòshī, yǐ èzhì fángjià guò kuài shàngzhǎng.",
        "note": "以 + V = để (chỉ mục đích, văn viết). Ôn 以 chỉ mục đích (顶石 Bài 14).",
        "pair": "……，以 + V"
      }
    ]
  },
  {
    "n": 16,
    "zh": "涉事",
    "py": "shèshì",
    "pos": "Động từ",
    "vn": "liên quan đến vụ việc",
    "hv": "thiệp sự",
    "em": "📁",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: có liên quan đến sự việc (người hoặc vật) (和事件有关（的人或物）), ví dụ 涉事单位 (đơn vị liên quan), 涉事官员 (quan chức liên quan). Đây là từ của báo chí, thông cáo chính thức; “sự việc” ở đây thường là vụ việc tiêu cực (sai phạm, tai nạn, bê bối). Trong bài: 诸多涉事互联网企业负责人 — lãnh đạo của nhiều doanh nghiệp Internet dính vào chuyện này.",
      "Thường đứng thẳng trước danh từ làm định ngữ, không cần 的: 涉事企业 / 司机 / 车辆 / 餐厅. 涉 = dính đến (涉及, 涉嫌 = bị tình nghi). BẪY: chữ 涉 trong tiếng Việt quen với “can thiệp” (干涉) — nhưng 涉事 KHÔNG phải “can thiệp vào việc” mà là “có liên quan, dính líu đến vụ việc”."
    ],
    "usage": "涉事 + 企业／单位／官员／司机／车辆 (báo chí) (từ mở rộng *)",
    "collo": [
      "涉事企业",
      "涉事单位",
      "涉事官员",
      "涉事车辆"
    ],
    "ex_zh": "更令人匪夷所思的是，诸多涉事互联网企业负责人在面对员工爆料和申诉时，采取了以下三种可疑的策略……",
    "ex_py": "Gèng lìng rén fěiyísuǒsī de shì, zhūduō shèshì hùliánwǎng qǐyè fùzérén zài miànduì yuángōng bàoliào hé shēnsù shí, cǎiqǔ le yǐxià sān zhǒng kěyí de cèlüè……",
    "ex_vn": "Điều khiến người ta khó hiểu hơn nữa là: khi đối mặt với những tiết lộ và khiếu nại của nhân viên, lãnh đạo của nhiều doanh nghiệp Internet có liên quan đã dùng ba chiêu đáng ngờ sau đây…",
    "exList": [
      {
        "zh": "更令人匪夷所思的是，诸多涉事互联网企业负责人在面对员工爆料和申诉时，采取了以下三种可疑的策略……",
        "py": "Gèng lìng rén fěiyísuǒsī de shì, zhūduō shèshì hùliánwǎng qǐyè fùzérén zài miànduì yuángōng bàoliào hé shēnsù shí, cǎiqǔ le yǐxià sān zhǒng kěyí de cèlüè……",
        "vn": "Điều khiến người ta khó hiểu hơn nữa là: khi đối mặt với những tiết lộ và khiếu nại của nhân viên, lãnh đạo của nhiều doanh nghiệp Internet có liên quan đã dùng ba chiêu đáng ngờ sau đây…"
      },
      {
        "zh": "事故发生后，涉事司机已被警方控制，事故原因正在调查中。",
        "py": "Shìgù fāshēng hòu, shèshì sījī yǐ bèi jǐngfāng kòngzhì, shìgù yuányīn zhèngzài diàochá zhōng.",
        "vn": "Sau khi tai nạn xảy ra, tài xế liên quan đã bị cảnh sát tạm giữ, nguyên nhân vụ việc đang được điều tra."
      },
      {
        "zh": "有关部门已责令涉事餐厅停业整顿。",
        "py": "Yǒuguān bùmén yǐ zélìng shèshì cāntīng tíngyè zhěngdùn.",
        "vn": "Cơ quan chức năng đã yêu cầu nhà hàng liên quan đóng cửa để chấn chỉnh."
      }
    ],
    "colloFull": [
      {
        "zh": "涉事企业",
        "py": "shèshì qǐyè",
        "vn": "doanh nghiệp liên quan đến vụ việc"
      },
      {
        "zh": "涉事单位",
        "py": "shèshì dānwèi",
        "vn": "đơn vị liên quan"
      },
      {
        "zh": "涉事官员",
        "py": "shèshì guānyuán",
        "vn": "quan chức liên quan"
      },
      {
        "zh": "涉事车辆",
        "py": "shèshì chēliàng",
        "vn": "phương tiện liên quan (trong vụ tai nạn)"
      }
    ],
    "patterns": [
      {
        "s": "涉事 + N (không cần 的)",
        "m": "N có liên quan đến vụ việc (văn báo chí)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Doanh nghiệp liên quan đến vụ việc đến nay vẫn chưa đưa ra lời giải thích hợp lý.",
        "answer": "涉事企业至今仍未给出合理的解释。",
        "answerPy": "Shèshì qǐyè zhìjīn réng wèi gěichū hélǐ de jiěshì.",
        "note": "至今仍未 = đến nay vẫn chưa (văn viết, = 到现在还没).",
        "pair": "至今仍未"
      },
      {
        "promptLang": "vi",
        "prompt": "Sau khi vụ việc bị phanh phui, mấy quan chức có liên quan lần lượt bị điều tra.",
        "answer": "事件曝光后，几名涉事官员先后接受调查。",
        "answerPy": "Shìjiàn bàoguāng hòu, jǐ míng shèshì guānyuán xiānhòu jiēshòu diàochá.",
        "note": "曝光 = bị đưa ra ánh sáng; 先后 = lần lượt; 名 là lượng từ trang trọng cho người.",
        "pair": "先后"
      }
    ]
  },
  {
    "n": 17,
    "zh": "爆料",
    "py": "bàoliào",
    "pos": "Động từ",
    "vn": "tiết lộ, tung tin (gây bất ngờ)",
    "hv": "bạo liệu",
    "em": "💥",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: công bố tin tức, thông tin khiến người ta bất ngờ hoặc kinh ngạc (发表令人感到意外或吃惊的新闻、消息等). 爆 = nổ, 料 = “tư liệu, tin”. Từ của báo chí và mạng xã hội; tiếng Việt: “tiết lộ”, “tung tin”, khẩu ngữ mạng là “bóc phốt”. Trong bài, 员工爆料和申诉 — những gì nhân viên tiết lộ và khiếu nại (ở đây 爆料 dùng như danh từ).",
      "Cấu trúc: 某人爆料（说／称）+ nội dung; 据……爆料 (theo tiết lộ của…). Danh từ người: 爆料人, 爆料者. Phân biệt: 揭露 = vạch trần (văn viết, nghiêm túc); 曝光 = bị đưa ra ánh sáng (sự việc làm chủ ngữ). Tin “爆料” chưa chắc đã đúng — cần kiểm chứng."
    ],
    "usage": "网友／员工／知情人 + 爆料 (称)……; 据……爆料; 爆料人 (từ mở rộng *)",
    "collo": [
      "网友爆料",
      "员工爆料",
      "据知情人爆料",
      "独家爆料"
    ],
    "ex_zh": "更令人匪夷所思的是，诸多涉事互联网企业负责人在面对员工爆料和申诉时，采取了以下三种可疑的策略……",
    "ex_py": "Gèng lìng rén fěiyísuǒsī de shì, zhūduō shèshì hùliánwǎng qǐyè fùzérén zài miànduì yuángōng bàoliào hé shēnsù shí, cǎiqǔ le yǐxià sān zhǒng kěyí de cèlüè……",
    "ex_vn": "Điều khiến người ta không tài nào hiểu nổi là: khi đối mặt với những tiết lộ và khiếu nại của nhân viên, lãnh đạo nhiều doanh nghiệp Internet liên quan lại dùng ba chiêu đáng ngờ sau đây…",
    "exList": [
      {
        "zh": "更令人匪夷所思的是，诸多涉事互联网企业负责人在面对员工爆料和申诉时，采取了以下三种可疑的策略……",
        "py": "Gèng lìng rén fěiyísuǒsī de shì, zhūduō shèshì hùliánwǎng qǐyè fùzérén zài miànduì yuángōng bàoliào hé shēnsù shí, cǎiqǔ le yǐxià sān zhǒng kěyí de cèlüè……",
        "vn": "Điều khiến người ta không tài nào hiểu nổi là: khi đối mặt với những tiết lộ và khiếu nại của nhân viên, lãnh đạo nhiều doanh nghiệp Internet liên quan lại dùng ba chiêu đáng ngờ sau đây…"
      },
      {
        "zh": "据知情人爆料，这家公司去年就已经开始秘密裁员了。",
        "py": "Jù zhīqíngrén bàoliào, zhè jiā gōngsī qùnián jiù yǐjīng kāishǐ mìmì cáiyuán le.",
        "vn": "Theo tiết lộ của người trong cuộc, công ty này từ năm ngoái đã bắt đầu âm thầm cắt giảm nhân sự."
      },
      {
        "zh": "一位网友在社交媒体上爆料，称自己点的外卖里吃出了虫子。",
        "py": "Yí wèi wǎngyǒu zài shèjiāo méitǐ shàng bàoliào, chēng zìjǐ diǎn de wàimài lǐ chī chū le chóngzi.",
        "vn": "Một cư dân mạng “bóc phốt” trên mạng xã hội, nói rằng ăn phải sâu trong suất đồ ăn mình gọi."
      }
    ],
    "colloFull": [
      {
        "zh": "网友爆料",
        "py": "wǎngyǒu bàoliào",
        "vn": "cư dân mạng tiết lộ"
      },
      {
        "zh": "员工爆料",
        "py": "yuángōng bàoliào",
        "vn": "nhân viên tiết lộ"
      },
      {
        "zh": "据知情人爆料",
        "py": "jù zhīqíngrén bàoliào",
        "vn": "theo tiết lộ của người trong cuộc"
      },
      {
        "zh": "独家爆料",
        "py": "dújiā bàoliào",
        "vn": "tin tiết lộ độc quyền"
      }
    ],
    "patterns": [
      {
        "s": "某人 + 爆料（称）+ nội dung",
        "m": "ai đó tiết lộ rằng …"
      },
      {
        "s": "据 + 某人 + 爆料，……",
        "m": "theo tiết lộ của …"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Một nhân viên cũ tiết lộ rằng công ty này thường xuyên nợ lương.",
        "answer": "一位前员工爆料说，这家公司经常拖欠工资。",
        "answerPy": "Yí wèi qián yuángōng bàoliào shuō, zhè jiā gōngsī jīngcháng tuōqiàn gōngzī.",
        "note": "拖欠工资 = nợ lương; 前员工 = nhân viên cũ.",
        "pair": "爆料说……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tin mà blogger đó tung ra hoá ra là bịa đặt, khiến cư dân mạng tức đến phát điên.",
        "answer": "那个博主爆料的消息原来是编造的，网友们气得不行。",
        "answerPy": "Nàge bózhǔ bàoliào de xiāoxi yuánlái shì biānzào de, wǎngyǒumen qì de bùxíng.",
        "note": "Adj + 得不行 = … vô cùng (khẩu ngữ). Ôn 得不行 (顶石 Bài 5).",
        "pair": "Adj + 得不行"
      }
    ]
  },
  {
    "n": 18,
    "zh": "申诉",
    "py": "shēnsù",
    "pos": "Động từ",
    "vn": "khiếu nại, kêu oan (lên cấp trên)",
    "hv": "thân tố",
    "em": "📝",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: trình bày lý do, sự tình với cấp trên hoặc cơ quan cấp trên (向上级或上属机关申述情由). Người bị xử lý (kỷ luật, phạt, quyết định bất lợi) cho rằng mình bị oan, xin xem xét lại — “khiếu nại”, “kêu oan”. Trong bài: 员工爆料和申诉 — nhân viên tiết lộ và khiếu nại về chuyện bị ép làm thêm.",
      "Phân biệt dễ nhầm: 投诉 = khách hàng khiếu nại về dịch vụ, thái độ (向经理投诉); 上诉 = kháng cáo lên toà cấp trên trong tố tụng; 申诉 = khiếu nại với cấp trên / cơ quan có thẩm quyền về một quyết định với mình. Cấu trúc: 向 + cấp trên + 申诉; 提出申诉; 申诉渠道 (kênh khiếu nại)."
    ],
    "usage": "向 + 上级／学校／仲裁机构 + 申诉; 提出申诉; 申诉渠道 (từ mở rộng *)",
    "collo": [
      "提出申诉",
      "向上级申诉",
      "申诉渠道",
      "申诉材料"
    ],
    "ex_zh": "更令人匪夷所思的是，诸多涉事互联网企业负责人在面对员工爆料和申诉时，采取了以下三种可疑的策略……",
    "ex_py": "Gèng lìng rén fěiyísuǒsī de shì, zhūduō shèshì hùliánwǎng qǐyè fùzérén zài miànduì yuángōng bàoliào hé shēnsù shí, cǎiqǔ le yǐxià sān zhǒng kěyí de cèlüè……",
    "ex_vn": "Điều khó hiểu hơn nữa là: lãnh đạo của nhiều doanh nghiệp Internet liên quan, khi đối mặt với những tiết lộ và khiếu nại của nhân viên, đã dùng ba chiêu đáng ngờ sau đây…",
    "exList": [
      {
        "zh": "更令人匪夷所思的是，诸多涉事互联网企业负责人在面对员工爆料和申诉时，采取了以下三种可疑的策略……",
        "py": "Gèng lìng rén fěiyísuǒsī de shì, zhūduō shèshì hùliánwǎng qǐyè fùzérén zài miànduì yuángōng bàoliào hé shēnsù shí, cǎiqǔ le yǐxià sān zhǒng kěyí de cèlüè……",
        "vn": "Điều khó hiểu hơn nữa là: lãnh đạo của nhiều doanh nghiệp Internet liên quan, khi đối mặt với những tiết lộ và khiếu nại của nhân viên, đã dùng ba chiêu đáng ngờ sau đây…"
      },
      {
        "zh": "他认为处分不公平，决定向学校提出申诉。",
        "py": "Tā rènwéi chǔfèn bù gōngpíng, juédìng xiàng xuéxiào tíchū shēnsù.",
        "vn": "Cậu ấy cho rằng hình thức kỷ luật không công bằng, quyết định gửi đơn khiếu nại lên nhà trường."
      },
      {
        "zh": "公司应当建立畅通的申诉渠道，让员工的声音能被听到。",
        "py": "Gōngsī yīngdāng jiànlì chàngtōng de shēnsù qúdào, ràng yuángōng de shēngyīn néng bèi tīngdào.",
        "vn": "Công ty nên xây dựng kênh khiếu nại thông suốt, để tiếng nói của nhân viên được lắng nghe."
      }
    ],
    "colloFull": [
      {
        "zh": "提出申诉",
        "py": "tíchū shēnsù",
        "vn": "đưa ra khiếu nại"
      },
      {
        "zh": "向上级申诉",
        "py": "xiàng shàngjí shēnsù",
        "vn": "khiếu nại lên cấp trên"
      },
      {
        "zh": "申诉渠道",
        "py": "shēnsù qúdào",
        "vn": "kênh khiếu nại"
      },
      {
        "zh": "申诉材料",
        "py": "shēnsù cáiliào",
        "vn": "hồ sơ khiếu nại"
      }
    ],
    "patterns": [
      {
        "s": "向 + 机关／上级 + 申诉",
        "m": "khiếu nại lên …"
      },
      {
        "s": "申诉 / 投诉 / 上诉",
        "m": "khiếu nại quyết định với cấp trên / khiếu nại dịch vụ / kháng cáo lên toà"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nếu em cho rằng quyết định này không công bằng, em có quyền khiếu nại lên cấp trên.",
        "answer": "如果你认为这个决定不公平，你有权向上级申诉。",
        "answerPy": "Rúguǒ nǐ rènwéi zhège juédìng bù gōngpíng, nǐ yǒu quán xiàng shàngjí shēnsù.",
        "note": "有权 + V = có quyền làm gì; 向上级申诉.",
        "pair": "有权 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Sau ba tháng khiếu nại, kết quả phúc tra cuối cùng cũng có.",
        "answer": "经过三个月的申诉，复查结果终于出来了。",
        "answerPy": "Jīngguò sān ge yuè de shēnsù, fùchá jiéguǒ zhōngyú chūlai le.",
        "note": "Chú ý: phàn nàn thái độ nhân viên phục vụ thì dùng 投诉, không dùng 申诉.",
        "pair": "经过……，终于……"
      }
    ]
  },
  {
    "n": 19,
    "zh": "姿态",
    "py": "zītài",
    "pos": "Danh từ",
    "vn": "thái độ, tư thế (cách ứng xử); dáng vẻ",
    "hv": "tư thái",
    "em": "🧍",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: thái độ, khí độ (态度、气度), ví dụ 以普通劳动者的姿态出现 (xuất hiện với tư cách / tư thế một người lao động bình thường). Từ này có hai nét nghĩa: (1) dáng vẻ, dáng điệu của thân thể (姿态优美, 姿态万千, 姿态各异); (2) thái độ, cách ứng xử thể hiện ra bên ngoài (高姿态, 放低姿态, 以……的姿态). Trong bài: 有了以上姿态 — “với cách ứng xử như trên” của các ông chủ.",
      "Phân biệt (giúp làm bài 二.3): 姿势 = tư thế cơ thể cụ thể (坐姿, 姿势不对); 态度 = thái độ nói chung (đối với người, việc); 状态 = trạng thái (身体状态). Cụm “放低姿态” = hạ mình, khiêm tốn — dùng 姿态, không dùng 姿势. 词语搭配 của sách: 放低姿态, 高姿态, 低姿态, 姿态万千, 姿态优美."
    ],
    "usage": "以 + ……的姿态 + V; 放低姿态; 高／低 + 姿态; 姿态优美／万千／各异",
    "collo": [
      "放低姿态",
      "高姿态",
      "姿态万千",
      "姿态优美"
    ],
    "ex_zh": "有了以上姿态，也就不难理解以下数字了……",
    "ex_py": "Yǒu le yǐshàng zītài, yě jiù bù nán lǐjiě yǐxià shùzì le……",
    "ex_vn": "Với thái độ như trên thì cũng không khó hiểu những con số sau đây…",
    "exList": [
      {
        "zh": "有了以上姿态，也就不难理解以下数字了……",
        "py": "Yǒu le yǐshàng zītài, yě jiù bù nán lǐjiě yǐxià shùzì le……",
        "vn": "Với thái độ như trên thì cũng không khó hiểu những con số sau đây…"
      },
      {
        "zh": "商场的橱窗里摆放着姿态各异的模特。",
        "py": "Shāngchǎng de chúchuāng lǐ bǎi fàngzhe zītài gèyì de mótè.",
        "vn": "Trong tủ kính của trung tâm thương mại bày những ma-nơ-canh dáng vẻ khác nhau."
      },
      {
        "zh": "同学们个个准备以全新的姿态迎接新学期的到来。",
        "py": "Tóngxuémen gègè zhǔnbèi yǐ quánxīn de zītài yíngjiē xīn xuéqī de dàolái.",
        "vn": "Các bạn học sinh ai nấy đều chuẩn bị đón học kỳ mới với một diện mạo hoàn toàn mới."
      }
    ],
    "colloFull": [
      {
        "zh": "放低姿态",
        "py": "fàngdī zītài",
        "vn": "hạ thấp tư thế, khiêm nhường"
      },
      {
        "zh": "高姿态",
        "py": "gāo zītài",
        "vn": "thái độ cao thượng / kẻ cả (tuỳ văn cảnh)"
      },
      {
        "zh": "低姿态",
        "py": "dī zītài",
        "vn": "thái độ khiêm nhường"
      },
      {
        "zh": "姿态万千",
        "py": "zītài wànqiān",
        "vn": "muôn hình muôn dáng"
      },
      {
        "zh": "姿态优美",
        "py": "zītài yōuměi",
        "vn": "dáng vẻ uyển chuyển, đẹp"
      }
    ],
    "patterns": [
      {
        "s": "以 + ……的姿态 + V",
        "m": "làm gì với tư thế / diện mạo …"
      },
      {
        "s": "姿态 vs 姿势",
        "m": "放低姿态 (thái độ); 坐的姿势不对 (tư thế cơ thể)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nhân viên mới muốn được đồng nghiệp đón nhận thì chẳng ngại gì hạ thấp tư thế một chút.",
        "answer": "新员工想被同事接纳，不妨把姿态放低一点。",
        "answerPy": "Xīn yuángōng xiǎng bèi tóngshì jiēnà, bùfáng bǎ zītài fàngdī yìdiǎn.",
        "note": "把姿态放低 = 放低姿态. Ôn 不妨 (顶石 Bài 2).",
        "pair": "不妨"
      },
      {
        "promptLang": "vi",
        "prompt": "Thành phố này đang chào đón du khách khắp nơi trên thế giới với một thái độ cởi mở hơn.",
        "answer": "这座城市正以更加开放的姿态欢迎世界各地的游客。",
        "answerPy": "Zhè zuò chéngshì zhèng yǐ gèngjiā kāifàng de zītài huānyíng shìjiè gèdì de yóukè.",
        "note": "以……的姿态 + V: cấu trúc văn viết rất hay gặp trong báo chí.",
        "pair": "以……的姿态"
      }
    ]
  },
  {
    "n": 20,
    "zh": "足额",
    "py": "zú'é",
    "pos": "Danh từ",
    "vn": "đủ mức, đủ số (tiền)",
    "hv": "túc ngạch",
    "em": "💯",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: đầy đủ mức quy định (满额), ví dụ 足额发放 (phát đủ), 足额赔偿 (bồi thường đủ). 足 = đủ, 额 = mức, hạn ngạch (金额 số tiền, 名额 suất). Trong bài: 拿到足额加班费 — nhận đủ tiền làm thêm giờ; 按时足额发放加班工资 — trả lương làm thêm đúng hạn và đủ.",
      "Thường đứng trước động từ làm trạng ngữ (足额发放 / 缴纳 / 支付 / 赔偿) hoặc trước danh từ làm định ngữ (足额的加班费). Hay đi cặp 按时足额 (đúng hạn, đủ mức) trong văn bản pháp luật, thông báo. Trái nghĩa: 不足额. Pinyin có dấu cách âm: zú'é."
    ],
    "usage": "(按时) 足额 + 发放／缴纳／支付／赔偿; 足额的 + N (từ mở rộng *)",
    "collo": [
      "足额发放",
      "足额赔偿",
      "足额缴纳",
      "按时足额"
    ],
    "ex_zh": "比如全国总工会调查显示，每周工作时间在48小时以上的职工占比21.6%，而拿到足额加班费或得到调休的职工仅占44%。",
    "ex_py": "Bǐrú quánguó Zǒnggōnghuì diàochá xiǎnshì, měi zhōu gōngzuò shíjiān zài 48 xiǎoshí yǐshàng de zhígōng zhànbǐ 21.6%, ér nádào zú'é jiābānfèi huò dédào tiáoxiū de zhígōng jǐn zhàn 44%.",
    "ex_vn": "Ví dụ, điều tra của Tổng Công đoàn toàn quốc cho thấy: người lao động làm trên 48 tiếng mỗi tuần chiếm 21,6%, còn người nhận đủ tiền làm thêm hoặc được nghỉ bù chỉ chiếm 44%.",
    "exList": [
      {
        "zh": "比如全国总工会调查显示，每周工作时间在48小时以上的职工占比21.6%，而拿到足额加班费或得到调休的职工仅占44%。",
        "py": "Bǐrú quánguó Zǒnggōnghuì diàochá xiǎnshì, měi zhōu gōngzuò shíjiān zài 48 xiǎoshí yǐshàng de zhígōng zhànbǐ 21.6%, ér nádào zú'é jiābānfèi huò dédào tiáoxiū de zhígōng jǐn zhàn 44%.",
        "vn": "Ví dụ, điều tra của Tổng Công đoàn toàn quốc cho thấy: người lao động làm trên 48 tiếng mỗi tuần chiếm 21,6%, còn người nhận đủ tiền làm thêm hoặc được nghỉ bù chỉ chiếm 44%."
      },
      {
        "zh": "按照规定，企业必须为员工足额缴纳社会保险。",
        "py": "Ànzhào guīdìng, qǐyè bìxū wèi yuángōng zú'é jiǎonà shèhuì bǎoxiǎn.",
        "vn": "Theo quy định, doanh nghiệp phải đóng đủ bảo hiểm xã hội cho nhân viên."
      },
      {
        "zh": "事故发生后，保险公司很快就足额赔偿了他的损失。",
        "py": "Shìgù fāshēng hòu, bǎoxiǎn gōngsī hěn kuài jiù zú'é péicháng le tā de sǔnshī.",
        "vn": "Sau tai nạn, công ty bảo hiểm đã nhanh chóng bồi thường đủ thiệt hại cho anh ấy."
      }
    ],
    "colloFull": [
      {
        "zh": "足额发放",
        "py": "zú'é fāfàng",
        "vn": "phát / trả đủ"
      },
      {
        "zh": "足额赔偿",
        "py": "zú'é péicháng",
        "vn": "bồi thường đủ"
      },
      {
        "zh": "足额缴纳",
        "py": "zú'é jiǎonà",
        "vn": "nộp / đóng đủ"
      },
      {
        "zh": "按时足额",
        "py": "ànshí zú'é",
        "vn": "đúng hạn và đủ mức"
      }
    ],
    "patterns": [
      {
        "s": "按时足额 + V",
        "m": "làm gì đúng hạn và đủ mức (văn bản quy định)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Dù công ty gặp khó khăn, lương tháng này vẫn được trả đúng hạn và đủ.",
        "answer": "尽管公司遇到了困难，这个月的工资还是按时足额发放了。",
        "answerPy": "Jǐnguǎn gōngsī yùdào le kùnnan, zhège yuè de gōngzī háishi ànshí zú'é fāfàng le.",
        "note": "尽管……还是…… (HSK 5); 按时足额 lấy từ bài khoá.",
        "pair": "尽管……还是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Làm thêm giờ mà không được trả đủ tiền làm thêm thì là trái luật.",
        "answer": "加班却拿不到足额的加班费，这是违法的。",
        "answerPy": "Jiābān què ná bu dào zú'é de jiābānfèi, zhè shì wéifǎ de.",
        "note": "足额 làm định ngữ: 足额的加班费; 违法 = trái luật.",
        "pair": "足额的 + N"
      }
    ]
  },
  {
    "n": 21,
    "zh": "调休",
    "py": "tiáoxiū",
    "pos": "Động từ",
    "vn": "đổi ngày nghỉ, nghỉ bù",
    "hv": "điều hưu",
    "em": "🔄",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: (người lao động) hoán đổi ngày làm việc và ngày nghỉ ((职工)调换工作日和休息日). Hai cách dùng thường gặp: (1) làm thêm vào ngày nghỉ rồi được nghỉ bù một ngày khác (加班后可以调休); (2) dịp lễ, nhà nước “ghép” ngày nghỉ cho dài bằng cách đi làm bù vào cuối tuần (调休上班). Trong bài: 得到调休 — được nghỉ bù.",
      "Chú ý chữ 调 đọc tiáo (điều chỉnh), KHÔNG đọc diào (điều động). Ở Việt Nam cũng có chuyện “hoán đổi ngày làm việc” dịp lễ để được nghỉ liền nhiều ngày — có thể dùng 调休 để kể. Cấu trúc: 申请调休, 调休一天, 安排调休."
    ],
    "usage": "加班后调休; 申请／安排 + 调休; 调休一天; 调休上班 (từ mở rộng *)",
    "collo": [
      "申请调休",
      "安排调休",
      "调休一天",
      "调休上班"
    ],
    "ex_zh": "比如全国总工会调查显示，每周工作时间在48小时以上的职工占比21.6%，而拿到足额加班费或得到调休的职工仅占44%。",
    "ex_py": "Bǐrú quánguó Zǒnggōnghuì diàochá xiǎnshì, měi zhōu gōngzuò shíjiān zài 48 xiǎoshí yǐshàng de zhígōng zhànbǐ 21.6%, ér nádào zú'é jiābānfèi huò dédào tiáoxiū de zhígōng jǐn zhàn 44%.",
    "ex_vn": "Chẳng hạn, khảo sát của Tổng Công đoàn toàn quốc cho thấy người lao động làm trên 48 giờ mỗi tuần chiếm 21,6%, trong khi số người được trả đủ tiền làm thêm hoặc được nghỉ bù chỉ chiếm 44%.",
    "exList": [
      {
        "zh": "比如全国总工会调查显示，每周工作时间在48小时以上的职工占比21.6%，而拿到足额加班费或得到调休的职工仅占44%。",
        "py": "Bǐrú quánguó Zǒnggōnghuì diàochá xiǎnshì, měi zhōu gōngzuò shíjiān zài 48 xiǎoshí yǐshàng de zhígōng zhànbǐ 21.6%, ér nádào zú'é jiābānfèi huò dédào tiáoxiū de zhígōng jǐn zhàn 44%.",
        "vn": "Chẳng hạn, khảo sát của Tổng Công đoàn toàn quốc cho thấy người lao động làm trên 48 giờ mỗi tuần chiếm 21,6%, trong khi số người được trả đủ tiền làm thêm hoặc được nghỉ bù chỉ chiếm 44%."
      },
      {
        "zh": "为了让大家连休五天，这个周六要调休上班。",
        "py": "Wèile ràng dàjiā liánxiū wǔ tiān, zhège zhōuliù yào tiáoxiū shàngbān.",
        "vn": "Để mọi người được nghỉ liền năm ngày, thứ Bảy này phải đi làm bù."
      },
      {
        "zh": "上周末我在公司加了两天班，这周可以申请调休。",
        "py": "Shàng zhōumò wǒ zài gōngsī jiā le liǎng tiān bān, zhè zhōu kěyǐ shēnqǐng tiáoxiū.",
        "vn": "Cuối tuần trước tôi làm thêm hai ngày ở công ty, tuần này có thể xin nghỉ bù."
      }
    ],
    "colloFull": [
      {
        "zh": "申请调休",
        "py": "shēnqǐng tiáoxiū",
        "vn": "xin nghỉ bù"
      },
      {
        "zh": "安排调休",
        "py": "ānpái tiáoxiū",
        "vn": "sắp xếp nghỉ bù"
      },
      {
        "zh": "调休一天",
        "py": "tiáoxiū yì tiān",
        "vn": "nghỉ bù một ngày"
      },
      {
        "zh": "调休上班",
        "py": "tiáoxiū shàngbān",
        "vn": "đi làm bù (để ghép ngày nghỉ)"
      }
    ],
    "patterns": [
      {
        "s": "加班 → 调休",
        "m": "làm thêm thì được nghỉ bù"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Làm thêm vào ngày lễ thì hoặc được trả tiền làm thêm, hoặc được sắp xếp nghỉ bù.",
        "answer": "节假日加班，要么拿加班费，要么安排调休。",
        "answerPy": "Jiéjiàrì jiābān, yàome ná jiābānfèi, yàome ānpái tiáoxiū.",
        "note": "要么……要么…… = hoặc … hoặc … (HSK 5).",
        "pair": "要么……要么……"
      },
      {
        "promptLang": "vi",
        "prompt": "Vì phải đi làm bù, kỳ nghỉ năm nay thoạt nhìn rất dài, thật ra không được nghỉ thêm ngày nào.",
        "answer": "因为要调休，今年的假期乍一看很长，其实一天也没多休。",
        "answerPy": "Yīnwèi yào tiáoxiū, jīnnián de jiàqī zhà yí kàn hěn cháng, qíshí yì tiān yě méi duō xiū.",
        "note": "乍一看 = thoạt nhìn (thực tế khác). Ôn 乍一看 (顶石 Bài 15).",
        "pair": "乍一看……，其实……"
      }
    ]
  },
  {
    "n": 22,
    "zh": "亚健康",
    "py": "yàjiànkāng",
    "pos": "Danh từ",
    "vn": "tình trạng “cận bệnh”, sức khoẻ dưới mức bình thường",
    "hv": "á kiện khang",
    "em": "😩",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: chỉ trạng thái cơ thể tuy chưa mắc bệnh nhưng chức năng sinh lý suy giảm, mức trao đổi chất thấp (指身体虽然没患病，却出现生理功能减退、代谢水平低下的状态) — kiểu hay mệt mỏi, mất ngủ, đau đầu, khó tập trung mà đi khám chưa ra bệnh. 亚 = kém một bậc, thứ hai (như 亚军 = á quân). Trong bài: 76%的白领处于亚健康状态.",
      "Tiếng Việt chưa có từ cố định; có thể nói “tình trạng cận bệnh”, “sức khoẻ ở mức báo động”, “trạng thái nửa khoẻ nửa bệnh”. Cụm cố định: 处于亚健康状态, 亚健康人群, 摆脱亚健康. Đây là từ hay gặp trong báo chí về đời sống dân văn phòng (白领, 上班族)."
    ],
    "usage": "处于亚健康状态; 亚健康人群; 摆脱亚健康; 陷入亚健康 (từ mở rộng *)",
    "collo": [
      "处于亚健康状态",
      "亚健康人群",
      "摆脱亚健康",
      "亚健康问题"
    ],
    "ex_zh": "又比如早在2010年，《中国城市白领健康白皮书》就给出了这样的数据：76%的白领处于亚健康状态。",
    "ex_py": "Yòu bǐrú zǎo zài 2010 nián, «Zhōngguó chéngshì báilǐng jiànkāng báipíshū» jiù gěichū le zhèyàng de shùjù: 76% de báilǐng chǔyú yàjiànkāng zhuàngtài.",
    "ex_vn": "Lại ví dụ, ngay từ năm 2010, “Sách trắng về sức khoẻ nhân viên văn phòng đô thị Trung Quốc” đã đưa ra số liệu: 76% nhân viên văn phòng ở trong tình trạng “cận bệnh”.",
    "exList": [
      {
        "zh": "又比如早在2010年，《中国城市白领健康白皮书》就给出了这样的数据：76%的白领处于亚健康状态。",
        "py": "Yòu bǐrú zǎo zài 2010 nián, «Zhōngguó chéngshì báilǐng jiànkāng báipíshū» jiù gěichū le zhèyàng de shùjù: 76% de báilǐng chǔyú yàjiànkāng zhuàngtài.",
        "vn": "Lại ví dụ, ngay từ năm 2010, “Sách trắng về sức khoẻ nhân viên văn phòng đô thị Trung Quốc” đã đưa ra số liệu: 76% nhân viên văn phòng ở trong tình trạng “cận bệnh”."
      },
      {
        "zh": "长期久坐、缺乏运动，让很多上班族不知不觉陷入了亚健康。",
        "py": "Chángqī jiǔzuò, quēfá yùndòng, ràng hěn duō shàngbānzú bùzhī-bùjué xiànrù le yàjiànkāng.",
        "vn": "Ngồi lâu triền miên, thiếu vận động khiến nhiều người đi làm bất giác rơi vào tình trạng sức khoẻ kém."
      },
      {
        "zh": "失眠、容易疲劳、注意力不集中，都可能是亚健康的信号。",
        "py": "Shīmián, róngyì píláo, zhùyìlì bù jízhōng, dōu kěnéng shì yàjiànkāng de xìnhào.",
        "vn": "Mất ngủ, dễ mệt, không tập trung được — đều có thể là tín hiệu của tình trạng cận bệnh."
      }
    ],
    "colloFull": [
      {
        "zh": "处于亚健康状态",
        "py": "chǔyú yàjiànkāng zhuàngtài",
        "vn": "ở trong tình trạng cận bệnh"
      },
      {
        "zh": "亚健康人群",
        "py": "yàjiànkāng rénqún",
        "vn": "nhóm người sức khoẻ dưới mức bình thường"
      },
      {
        "zh": "摆脱亚健康",
        "py": "bǎituō yàjiànkāng",
        "vn": "thoát khỏi tình trạng cận bệnh"
      },
      {
        "zh": "亚健康问题",
        "py": "yàjiànkāng wèntí",
        "vn": "vấn đề sức khoẻ “nửa bệnh”"
      }
    ],
    "patterns": [
      {
        "s": "处于 + 亚健康 + 状态",
        "m": "ở trong tình trạng cận bệnh"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Khảo sát cho thấy, những người đi làm ở trong tình trạng cận bệnh không phải là ít.",
        "answer": "调查显示，处于亚健康状态的上班族不在少数。",
        "answerPy": "Diàochá xiǎnshì, chǔyú yàjiànkāng zhuàngtài de shàngbānzú bú zài shǎoshù.",
        "note": "不在少数 = không phải số ít, khá nhiều. Ôn 不在少数 (顶石 Bài 6).",
        "pair": "不在少数"
      },
      {
        "promptLang": "vi",
        "prompt": "Muốn thoát khỏi tình trạng cận bệnh thì trước hết phải đảm bảo ngủ đủ giấc.",
        "answer": "要想摆脱亚健康，首先得保证充足的睡眠。",
        "answerPy": "Yào xiǎng bǎituō yàjiànkāng, shǒuxiān děi bǎozhèng chōngzú de shuìmián.",
        "note": "得 đọc děi = phải; 保证充足的睡眠 = đảm bảo ngủ đủ.",
        "pair": "要想……，首先得……"
      }
    ]
  },
  {
    "n": 23,
    "zh": "致命",
    "py": "zhìmìng",
    "pos": "Tính từ",
    "vn": "chí mạng, chết người",
    "hv": "trí mạng",
    "em": "☠️",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa: có thể làm mất mạng (可使丧失生命), ví dụ 致命伤 (vết thương chí mạng). 致 = dẫn đến, gây ra (导致, 致癌 gây ung thư). Nghĩa đen: gây chết người (致命疾病, 致命的病毒); nghĩa bóng: đòn / sai lầm / điểm yếu nghiêm trọng đến mức quyết định thất bại (致命弱点, 致命一击, 致命错误). Trong bài: 死于因过度疲劳引起的致命疾病.",
      "Tiếng Việt quen nói “chí mạng” (đòn chí mạng); âm Hán Việt chuẩn của 致 là “trí” (trí mạng) — cả hai cách nói đều gặp. Làm định ngữ (致命的 + N hoặc 致命 + N đơn tiết/cố định) hoặc vị ngữ (这对他来说是致命的). 词语搭配 của sách: 致命伤, 致命一击, 致命弱点, 致命错误."
    ],
    "usage": "致命 + 伤／一击／弱点／错误／疾病; 对……来说是致命的",
    "collo": [
      "致命伤",
      "致命一击",
      "致命弱点",
      "致命错误"
    ],
    "ex_zh": "在30岁至50岁英年早逝的人群中，95.7%死于因过度疲劳引起的致命疾病。",
    "ex_py": "Zài 30 suì zhì 50 suì yīngnián-zǎoshì de rénqún zhōng, 95.7% sǐ yú yīn guòdù píláo yǐnqǐ de zhìmìng jíbìng.",
    "ex_vn": "Trong số những người qua đời sớm ở độ tuổi 30 đến 50, 95,7% chết vì những căn bệnh chết người do mệt mỏi quá độ gây ra.",
    "exList": [
      {
        "zh": "在30岁至50岁英年早逝的人群中，95.7%死于因过度疲劳引起的致命疾病。",
        "py": "Zài 30 suì zhì 50 suì yīngnián-zǎoshì de rénqún zhōng, 95.7% sǐ yú yīn guòdù píláo yǐnqǐ de zhìmìng jíbìng.",
        "vn": "Trong số những người qua đời sớm ở độ tuổi 30 đến 50, 95,7% chết vì những căn bệnh chết người do mệt mỏi quá độ gây ra."
      },
      {
        "zh": "每个人都会有致命的弱点，对一个企业家来说，优柔寡断就是一个致命弱点。",
        "py": "Měi ge rén dōu huì yǒu zhìmìng de ruòdiǎn, duì yí ge qǐyèjiā láishuō, yōuróu-guǎduàn jiùshì yí ge zhìmìng ruòdiǎn.",
        "vn": "Ai cũng có điểm yếu chí mạng; với một doanh nhân, thiếu quyết đoán chính là điểm yếu chí mạng."
      },
      {
        "zh": "爸爸因车祸去世，这对她来说是一个致命的打击。",
        "py": "Bàba yīn chēhuò qùshì, zhè duì tā láishuō shì yí ge zhìmìng de dǎjī.",
        "vn": "Bố mất vì tai nạn giao thông — với cô ấy đó là một đòn giáng chí mạng."
      }
    ],
    "colloFull": [
      {
        "zh": "致命伤",
        "py": "zhìmìngshāng",
        "vn": "vết thương chí mạng"
      },
      {
        "zh": "致命一击",
        "py": "zhìmìng yì jī",
        "vn": "đòn chí mạng"
      },
      {
        "zh": "致命弱点",
        "py": "zhìmìng ruòdiǎn",
        "vn": "điểm yếu chí mạng"
      },
      {
        "zh": "致命错误",
        "py": "zhìmìng cuòwù",
        "vn": "sai lầm chết người"
      }
    ],
    "patterns": [
      {
        "s": "对 + 某人／某事 + 来说是致命的",
        "m": "đối với … là chí mạng"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Với một công ty mới thành lập, thiếu vốn thường là điều chí mạng.",
        "answer": "对于初创公司来说，资金不足往往是致命的。",
        "answerPy": "Duìyú chūchuàng gōngsī láishuō, zījīn bùzú wǎngwǎng shì zhìmìng de.",
        "note": "初创 = mới thành lập (từ mới số 38); 对于……来说 + 是致命的.",
        "pair": "对于……来说"
      },
      {
        "promptLang": "vi",
        "prompt": "Nói dối khi phỏng vấn chẳng khác nào phạm một sai lầm chết người.",
        "answer": "面试时说谎，无异于犯了一个致命的错误。",
        "answerPy": "Miànshì shí shuōhuǎng, wúyìyú fàn le yí ge zhìmìng de cuòwù.",
        "note": "无异于 = chẳng khác gì. Ôn 无异于 (顶石 Bài 10).",
        "pair": "无异于"
      }
    ]
  },
  {
    "n": 24,
    "zh": "抑或",
    "py": "yìhuò",
    "pos": "Liên từ",
    "vn": "hoặc, hay là (văn viết)",
    "hv": "ức hoặc",
    "em": "🔀",
    "lesson": 1,
    "explain": [
      "Liên từ VĂN VIẾT nêu quan hệ lựa chọn (书面语。表示选择关系) — nghĩa như 或者 / 还是: “hoặc”, “hay là”. Thường đứng giữa hai vế song song, hay đi thành 抑或是, và rất hợp với khung 无论是……抑或是……都…… như trong bài khoá.",
      "Đã gặp ở 顶石 Bài 12 (抑或 trong câu hỏi lựa chọn) — bài này ôn và mở rộng. Hai cách dùng: (1) câu trần thuật / khung 无论: A，抑或 B (≈ 或者); (2) câu hỏi lựa chọn: 是 A，抑或 B？ (≈ 还是). Nói chuyện hằng ngày gần như không ai dùng — khẩu ngữ nói 或者 / 还是. Chữ 抑 Hán Việt là “ức” (ức chế), nhưng ở đây chỉ là hư từ, không mang nghĩa “đè nén”."
    ],
    "usage": "A，抑或（是）B；是A，抑或B？；无论是……抑或是……都…… (từ mở rộng *)",
    "collo": [
      "抑或是",
      "是……抑或……",
      "无论是……抑或是……",
      "抑或相反"
    ],
    "ex_zh": "无论是从劳动力红利终结的现实阶段来看，抑或是从健康中国战略的性价比来说，哪怕是关照柴米油盐的小日子，关注过劳加班的年轻人，都体现了文明社会对国计民生的关切。",
    "ex_py": "Wúlùn shì cóng láodònglì hónglì zhōngjié de xiànshí jiēduàn lái kàn, yìhuò shì cóng jiànkāng Zhōngguó zhànlüè de xìngjiàbǐ láishuō, nǎpà shì guānzhào chái-mǐ-yóu-yán de xiǎo rìzi, guānzhù guòláo jiābān de niánqīngrén, dōu tǐxiàn le wénmíng shèhuì duì guójì-mínshēng de guānqiè.",
    "ex_vn": "Dù xét từ giai đoạn thực tế khi lợi thế dân số lao động đã chấm dứt, hay nói từ góc độ “đáng đồng tiền” của chiến lược Trung Quốc khoẻ mạnh, cho dù chỉ là lo cho cuộc sống cơm áo gạo tiền, quan tâm tới những người trẻ làm thêm quá sức, tất cả đều thể hiện sự quan tâm của một xã hội văn minh tới quốc kế dân sinh.",
    "exList": [
      {
        "zh": "无论是从劳动力红利终结的现实阶段来看，抑或是从健康中国战略的性价比来说，哪怕是关照柴米油盐的小日子，关注过劳加班的年轻人，都体现了文明社会对国计民生的关切。",
        "py": "Wúlùn shì cóng láodònglì hónglì zhōngjié de xiànshí jiēduàn lái kàn, yìhuò shì cóng jiànkāng Zhōngguó zhànlüè de xìngjiàbǐ láishuō, nǎpà shì guānzhào chái-mǐ-yóu-yán de xiǎo rìzi, guānzhù guòláo jiābān de niánqīngrén, dōu tǐxiàn le wénmíng shèhuì duì guójì-mínshēng de guānqiè.",
        "vn": "Dù xét từ giai đoạn thực tế khi lợi thế dân số lao động đã chấm dứt, hay nói từ góc độ “đáng đồng tiền” của chiến lược Trung Quốc khoẻ mạnh, cho dù chỉ là lo cho cuộc sống cơm áo gạo tiền, quan tâm tới những người trẻ làm thêm quá sức, tất cả đều thể hiện sự quan tâm của một xã hội văn minh tới quốc kế dân sinh."
      },
      {
        "zh": "这次失败是因为准备不足，抑或是运气不好，我们得冷静地分析一下。",
        "py": "Zhè cì shībài shì yīnwèi zhǔnbèi bùzú, yìhuò shì yùnqi bù hǎo, wǒmen děi lěngjìng de fēnxī yíxià.",
        "vn": "Lần thất bại này là do chuẩn bị chưa đủ hay do kém may mắn, chúng ta phải bình tĩnh phân tích lại."
      },
      {
        "zh": "选择留在大城市打拼，抑或回到家乡过安稳的日子，说到底取决于你想要什么样的生活。",
        "py": "Xuǎnzé liú zài dà chéngshì dǎpīn, yìhuò huídào jiāxiāng guò ānwěn de rìzi, shuō dào dǐ qǔjué yú nǐ xiǎng yào shénmeyàng de shēnghuó.",
        "vn": "Chọn ở lại thành phố lớn bươn chải hay về quê sống yên ổn, suy cho cùng tuỳ vào việc bạn muốn một cuộc sống thế nào. (Ôn 取决于 — 顶石 Bài 7)"
      }
    ],
    "colloFull": [
      {
        "zh": "抑或是",
        "py": "yìhuò shì",
        "vn": "hoặc là, hay là"
      },
      {
        "zh": "是A，抑或B？",
        "py": "shì A, yìhuò B?",
        "vn": "là A hay là B? (văn viết)"
      },
      {
        "zh": "无论是……抑或是……都……",
        "py": "wúlùn shì…… yìhuò shì…… dōu……",
        "vn": "dù là … hay là … đều …"
      },
      {
        "zh": "抑或相反",
        "py": "yìhuò xiāngfǎn",
        "vn": "hoặc ngược lại"
      }
    ],
    "patterns": [
      {
        "s": "（无论是）A，抑或（是）B（，都……）",
        "m": "Dù A hay B (đều…) — bản văn viết của 或者"
      },
      {
        "s": "是A，抑或B？",
        "m": "Câu hỏi lựa chọn văn viết = 是A还是B？"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Dù là sinh viên mới ra trường hay là nhân viên lâu năm, ai cũng cần không ngừng học hỏi.",
        "answer": "无论是刚毕业的大学生，抑或是工作多年的老员工，都需要不断学习。",
        "answerPy": "Wúlùn shì gāng bìyè de dàxuéshēng, yìhuò shì gōngzuò duō nián de lǎo yuángōng, dōu xūyào búduàn xuéxí.",
        "note": "Khung 无论是……抑或是……都…… của bài; 不断 = không ngừng.",
        "pair": "无论是……抑或是……都……"
      },
      {
        "promptLang": "vi",
        "prompt": "Con người làm việc để sống, hay sống để làm việc? Câu hỏi này đáng để mỗi chúng ta suy nghĩ.",
        "answer": "人是为了生活而工作，抑或是为了工作而生活？这个问题值得我们每个人思考。",
        "answerPy": "Rén shì wèile shēnghuó ér gōngzuò, yìhuò shì wèile gōngzuò ér shēnghuó? Zhège wèntí zhíde wǒmen měi ge rén sīkǎo.",
        "note": "抑或 thay 还是 trong câu hỏi lựa chọn văn viết; 为了……而…… (HSK 5).",
        "pair": "为了……而……"
      }
    ]
  },
  {
    "n": 25,
    "zh": "性价比",
    "py": "xìngjiàbǐ",
    "pos": "Danh từ",
    "vn": "tỉ lệ chất lượng / giá, độ “đáng đồng tiền”",
    "hv": "tính giá tỉ",
    "em": "🏷️",
    "lesson": 1,
    "explain": [
      "Tỉ lệ giữa chất lượng, tính năng… của hàng hoá với giá của nó (商品的质量、性能等与其价格所形成的比率). 性 = tính năng, 价 = giá, 比 = tỉ lệ. Tiếng Việt hay nói “đáng đồng tiền bát gạo”, “ngon – bổ – rẻ”, “giá tốt so với chất lượng”.",
      "Chỉ đi với 高 / 低: 性价比高 (đáng tiền), 性价比低 (không đáng tiền); 追求性价比, 性价比之王. Trong bài dùng theo nghĩa bóng: 健康中国战略的性价比 — tính toán “lời – lỗ”, hiệu quả so với cái giá phải trả của một chiến lược. Đừng nói ×性价比很便宜 / ×性价比很贵 — 便宜, 贵 nói về giá, còn 性价比 chỉ nói 高 / 低."
    ],
    "usage": "性价比 + 高／低；追求性价比；性价比最高的……；从……的性价比来说",
    "collo": [
      "性价比高",
      "性价比低",
      "追求性价比",
      "性价比之王"
    ],
    "ex_zh": "无论是从劳动力红利终结的现实阶段来看，抑或是从健康中国战略的性价比来说，哪怕是关照柴米油盐的小日子，关注过劳加班的年轻人，都体现了文明社会对国计民生的关切。",
    "ex_py": "Wúlùn shì cóng láodònglì hónglì zhōngjié de xiànshí jiēduàn lái kàn, yìhuò shì cóng jiànkāng Zhōngguó zhànlüè de xìngjiàbǐ láishuō, nǎpà shì guānzhào chái-mǐ-yóu-yán de xiǎo rìzi, guānzhù guòláo jiābān de niánqīngrén, dōu tǐxiàn le wénmíng shèhuì duì guójì-mínshēng de guānqiè.",
    "ex_vn": "Dù xét từ giai đoạn lợi thế dân số lao động đã kết thúc, hay xét về độ “đáng đồng tiền” của chiến lược Trung Quốc khoẻ mạnh, thì việc lo cho cuộc sống cơm áo gạo tiền, quan tâm tới người trẻ làm thêm quá sức đều thể hiện sự quan tâm của xã hội văn minh tới quốc kế dân sinh.",
    "exList": [
      {
        "zh": "无论是从劳动力红利终结的现实阶段来看，抑或是从健康中国战略的性价比来说，哪怕是关照柴米油盐的小日子，关注过劳加班的年轻人，都体现了文明社会对国计民生的关切。",
        "py": "Wúlùn shì cóng láodònglì hónglì zhōngjié de xiànshí jiēduàn lái kàn, yìhuò shì cóng jiànkāng Zhōngguó zhànlüè de xìngjiàbǐ láishuō, nǎpà shì guānzhào chái-mǐ-yóu-yán de xiǎo rìzi, guānzhù guòláo jiābān de niánqīngrén, dōu tǐxiàn le wénmíng shèhuì duì guójì-mínshēng de guānqiè.",
        "vn": "Dù xét từ giai đoạn lợi thế dân số lao động đã kết thúc, hay xét về độ “đáng đồng tiền” của chiến lược Trung Quốc khoẻ mạnh, thì việc lo cho cuộc sống cơm áo gạo tiền, quan tâm tới người trẻ làm thêm quá sức đều thể hiện sự quan tâm của xã hội văn minh tới quốc kế dân sinh."
      },
      {
        "zh": "这款手机价格不到两千元，功能却一点儿不比贵的差，性价比相当高。",
        "py": "Zhè kuǎn shǒujī jiàgé bú dào liǎngqiān yuán, gōngnéng què yìdiǎnr bù bǐ guì de chà, xìngjiàbǐ xiāngdāng gāo.",
        "vn": "Chiếc điện thoại này giá chưa tới hai nghìn tệ mà tính năng chẳng kém máy đắt tiền chút nào, rất đáng đồng tiền."
      },
      {
        "zh": "现在的年轻人买东西越来越理性，不再盲目追求名牌，而是更看重性价比。",
        "py": "Xiànzài de niánqīngrén mǎi dōngxi yuèláiyuè lǐxìng, bú zài mángmù zhuīqiú míngpái, érshì gèng kànzhòng xìngjiàbǐ.",
        "vn": "Người trẻ bây giờ mua sắm ngày càng lý trí, không còn mù quáng chạy theo hàng hiệu mà coi trọng chuyện có đáng tiền hay không hơn."
      }
    ],
    "colloFull": [
      {
        "zh": "性价比高",
        "py": "xìngjiàbǐ gāo",
        "vn": "đáng đồng tiền"
      },
      {
        "zh": "性价比低",
        "py": "xìngjiàbǐ dī",
        "vn": "không đáng tiền"
      },
      {
        "zh": "追求性价比",
        "py": "zhuīqiú xìngjiàbǐ",
        "vn": "chuộng hàng đáng tiền"
      },
      {
        "zh": "性价比最高的选择",
        "py": "xìngjiàbǐ zuì gāo de xuǎnzé",
        "vn": "lựa chọn đáng tiền nhất"
      }
    ],
    "patterns": [
      {
        "s": "N + 性价比高／低",
        "m": "N đáng tiền / không đáng tiền"
      },
      {
        "s": "性价比 ≠ 价格",
        "m": "Không nói ×性价比很便宜 / 很贵"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Khách sạn này tuy không sang trọng nhưng sạch sẽ, lại gần trung tâm, rất đáng đồng tiền.",
        "answer": "这家酒店虽然不豪华，但是干净，离市中心又近，性价比很高。",
        "answerPy": "Zhè jiā jiǔdiàn suīrán bù háohuá, dànshì gānjìng, lí shì zhōngxīn yòu jìn, xìngjiàbǐ hěn gāo.",
        "note": "虽然……但是……; 性价比很高 = rất đáng tiền (không nói 性价比很便宜).",
        "pair": "虽然……但是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Đừng chỉ nhìn giá rẻ, đồ rẻ quá chưa chắc đã đáng tiền.",
        "answer": "别只看价格便宜，太便宜的东西性价比未必高。",
        "answerPy": "Bié zhǐ kàn jiàgé piányi, tài piányi de dōngxi xìngjiàbǐ wèibì gāo.",
        "note": "未必 = chưa chắc (HSK 5); 性价比 + 高.",
        "pair": "未必"
      }
    ]
  },
  {
    "n": 26,
    "zh": "关切",
    "py": "guānqiè",
    "pos": "Động từ",
    "vn": "quan tâm sâu sắc, ân cần lo lắng",
    "hv": "quan thiết",
    "em": "🤲",
    "lesson": 1,
    "explain": [
      "Sách giải nghĩa gọn: 关心 — quan tâm. Nhưng 关切 trang trọng hơn và mang sắc thái “quan tâm thiết tha, lo lắng thật lòng”; thường gặp trong văn viết, báo chí, ngoại giao (表示关切, 密切关切).",
      "Làm động từ (关切地问, 关切着……) và rất hay làm danh từ: 对……的关切 (sự quan tâm đến…), 表达关切, 引起关切 — trong bài: 体现了文明社会对国计民生的关切. BẪY Hán Việt: “quan thiết” trong tiếng Việt gần như không dùng và dễ nhầm với “thân thiết / thiết yếu”; hãy dịch “quan tâm sâu sắc”, “ân cần”. Nói chuyện thường ngày dùng 关心."
    ],
    "usage": "对……的关切；表示／表达关切；关切地 + V；引起……的关切 (từ mở rộng *)",
    "collo": [
      "表示关切",
      "对……的关切",
      "关切地问",
      "深表关切"
    ],
    "ex_zh": "无论是从劳动力红利终结的现实阶段来看，抑或是从健康中国战略的性价比来说，哪怕是关照柴米油盐的小日子，关注过劳加班的年轻人，都体现了文明社会对国计民生的关切。",
    "ex_py": "Wúlùn shì cóng láodònglì hónglì zhōngjié de xiànshí jiēduàn lái kàn, yìhuò shì cóng jiànkāng Zhōngguó zhànlüè de xìngjiàbǐ láishuō, nǎpà shì guānzhào chái-mǐ-yóu-yán de xiǎo rìzi, guānzhù guòláo jiābān de niánqīngrén, dōu tǐxiàn le wénmíng shèhuì duì guójì-mínshēng de guānqiè.",
    "ex_vn": "Dù nhìn từ góc độ nào, việc chăm lo cuộc sống cơm áo gạo tiền và quan tâm tới người trẻ làm thêm quá sức đều thể hiện sự quan tâm sâu sắc của một xã hội văn minh tới quốc kế dân sinh.",
    "exList": [
      {
        "zh": "无论是从劳动力红利终结的现实阶段来看，抑或是从健康中国战略的性价比来说，哪怕是关照柴米油盐的小日子，关注过劳加班的年轻人，都体现了文明社会对国计民生的关切。",
        "py": "Wúlùn shì cóng láodònglì hónglì zhōngjié de xiànshí jiēduàn lái kàn, yìhuò shì cóng jiànkāng Zhōngguó zhànlüè de xìngjiàbǐ láishuō, nǎpà shì guānzhào chái-mǐ-yóu-yán de xiǎo rìzi, guānzhù guòláo jiābān de niánqīngrén, dōu tǐxiàn le wénmíng shèhuì duì guójì-mínshēng de guānqiè.",
        "vn": "Dù nhìn từ góc độ nào, việc chăm lo cuộc sống cơm áo gạo tiền và quan tâm tới người trẻ làm thêm quá sức đều thể hiện sự quan tâm sâu sắc của một xã hội văn minh tới quốc kế dân sinh."
      },
      {
        "zh": "看到我脸色不好，老师关切地问我是不是身体不舒服。",
        "py": "Kàndào wǒ liǎnsè bù hǎo, lǎoshī guānqiè de wèn wǒ shì bu shì shēntǐ bù shūfu.",
        "vn": "Thấy sắc mặt tôi không tốt, cô giáo ân cần hỏi tôi có phải không được khoẻ không."
      },
      {
        "zh": "食品安全问题一直是老百姓最关切的话题之一。",
        "py": "Shípǐn ānquán wèntí yìzhí shì lǎobǎixìng zuì guānqiè de huàtí zhīyī.",
        "vn": "An toàn thực phẩm luôn là một trong những chủ đề người dân quan tâm nhất."
      }
    ],
    "colloFull": [
      {
        "zh": "表示关切",
        "py": "biǎoshì guānqiè",
        "vn": "bày tỏ sự quan tâm"
      },
      {
        "zh": "对国计民生的关切",
        "py": "duì guójì-mínshēng de guānqiè",
        "vn": "sự quan tâm đến quốc kế dân sinh"
      },
      {
        "zh": "关切地问",
        "py": "guānqiè de wèn",
        "vn": "ân cần hỏi"
      },
      {
        "zh": "深表关切",
        "py": "shēn biǎo guānqiè",
        "vn": "bày tỏ sự quan tâm sâu sắc"
      },
      {
        "zh": "引起社会关切",
        "py": "yǐnqǐ shèhuì guānqiè",
        "vn": "khiến xã hội quan tâm"
      }
    ],
    "patterns": [
      {
        "s": "体现了／表达了 + 对……的关切",
        "m": "thể hiện / bày tỏ sự quan tâm đối với…"
      },
      {
        "s": "关切地 + V",
        "m": "ân cần, lo lắng mà…"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bài báo về những người làm thêm giờ quá sức đã khiến xã hội hết sức quan tâm.",
        "answer": "那篇关于过劳加班的报道引起了社会的极大关切。",
        "answerPy": "Nà piān guānyú guòláo jiābān de bàodào yǐnqǐ le shèhuì de jí dà guānqiè.",
        "note": "引起……的关切 = khiến … quan tâm; 极大 bổ nghĩa cho danh từ 关切.",
        "pair": "引起……的关切"
      },
      {
        "promptLang": "vi",
        "prompt": "Mỗi lần tôi về nhà muộn, mẹ đều ân cần hỏi tôi có mệt không.",
        "answer": "每次我回家晚了，妈妈都关切地问我累不累。",
        "answerPy": "Měi cì wǒ huíjiā wǎn le, māma dōu guānqiè de wèn wǒ lèi bu lèi.",
        "note": "关切地 + V (trạng ngữ có 地); 累不累 là câu hỏi chính phản.",
        "pair": "关切地 + V"
      }
    ]
  },
  {
    "n": 27,
    "zh": "症结",
    "py": "zhēngjié",
    "pos": "Danh từ",
    "vn": "mấu chốt (gây ra vấn đề), nút thắt",
    "hv": "chứng kết",
    "em": "🩺",
    "lesson": 1,
    "explain": [
      "Nghĩa gốc: khối cứng trong bụng — một chứng bệnh (原指病症); nghĩa bóng (dùng chủ yếu): chỗ mấu chốt khiến sự việc hỏng hoặc không giải quyết được (比喻事情弄坏或不能解决的关键). Tiếng Việt: “mấu chốt”, “gốc rễ vấn đề”, “nút thắt”, “căn bệnh”.",
      "Chữ 症 ở đây đọc zhēng (thanh 1), khác 症状 zhèngzhuàng. Hay đi: 问题的症结, 症结在于……, 找到／抓住症结, 症结所在. So với 关键 (then chốt — trung tính, có thể là điều tốt): 症结 luôn chỉ chỗ GÂY RA vấn đề, mang màu tiêu cực. Từ Hán Việt “chứng kết” không dùng trong tiếng Việt."
    ],
    "usage": "症结在于……；问题的症结；找到／抓住症结；症结所在",
    "collo": [
      "问题的症结",
      "症结在于",
      "找到症结",
      "症结所在"
    ],
    "ex_zh": "不过，“996工作制”之所以日益蔓延，说到底，无非是两个症结：一是法律责任的缺位。",
    "ex_py": "Búguò, “996 gōngzuòzhì” zhīsuǒyǐ rìyì mànyán, shuō dào dǐ, wúfēi shì liǎng ge zhēngjié: yī shì fǎlǜ zérèn de quēwèi.",
    "ex_vn": "Có điều, sở dĩ “chế độ 996” ngày càng lan rộng, suy cho cùng chẳng qua là do hai nút thắt: một là trách nhiệm pháp lý bị bỏ trống.",
    "exList": [
      {
        "zh": "不过，“996工作制”之所以日益蔓延，说到底，无非是两个症结：一是法律责任的缺位。",
        "py": "Búguò, “996 gōngzuòzhì” zhīsuǒyǐ rìyì mànyán, shuō dào dǐ, wúfēi shì liǎng ge zhēngjié: yī shì fǎlǜ zérèn de quēwèi.",
        "vn": "Có điều, sở dĩ “chế độ 996” ngày càng lan rộng, suy cho cùng chẳng qua là do hai nút thắt: một là trách nhiệm pháp lý bị bỏ trống."
      },
      {
        "zh": "交通拥堵的症结在于城市规划不合理，光靠限号是解决不了的。",
        "py": "Jiāotōng yōngdǔ de zhēngjié zàiyú chéngshì guīhuà bù hélǐ, guāng kào xiànhào shì jiějué bu liǎo de.",
        "vn": "Gốc rễ của tắc đường nằm ở quy hoạch đô thị bất hợp lý, chỉ dựa vào hạn chế biển số thì không giải quyết được."
      },
      {
        "zh": "医生说，只有找到失眠的症结，才能对症下药。",
        "py": "Yīshēng shuō, zhǐyǒu zhǎodào shīmián de zhēngjié, cáinéng duìzhèng-xiàyào.",
        "vn": "Bác sĩ nói chỉ khi tìm ra căn nguyên của chứng mất ngủ thì mới bốc thuốc đúng bệnh được. (Ôn 对症下药 — 顶石 Bài 3)"
      }
    ],
    "colloFull": [
      {
        "zh": "问题的症结",
        "py": "wèntí de zhēngjié",
        "vn": "mấu chốt của vấn đề"
      },
      {
        "zh": "症结在于……",
        "py": "zhēngjié zàiyú……",
        "vn": "mấu chốt nằm ở …"
      },
      {
        "zh": "找到症结",
        "py": "zhǎodào zhēngjié",
        "vn": "tìm ra căn nguyên"
      },
      {
        "zh": "症结所在",
        "py": "zhēngjié suǒzài",
        "vn": "chỗ mấu chốt"
      },
      {
        "zh": "抓住症结",
        "py": "zhuāzhù zhēngjié",
        "vn": "nắm được nút thắt"
      }
    ],
    "patterns": [
      {
        "s": "……的症结在于 + N／câu",
        "m": "Mấu chốt (gây ra) … nằm ở …"
      },
      {
        "s": "症结 vs 关键",
        "m": "症结: chỗ gây ra vấn đề (tiêu cực); 关键: then chốt nói chung"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Công ty thua lỗ mấy năm liền, mấu chốt nằm ở chỗ quản lý hỗn loạn.",
        "answer": "公司连续几年亏损，症结在于管理混乱。",
        "answerPy": "Gōngsī liánxù jǐ nián kuīsǔn, zhēngjié zàiyú guǎnlǐ hùnluàn.",
        "note": "症结在于 + N; 连续几年 = mấy năm liền.",
        "pair": "症结在于"
      },
      {
        "promptLang": "vi",
        "prompt": "Muốn giải quyết vấn đề thì phải tìm ra nút thắt trước, nếu không chỉ chữa được phần ngọn.",
        "answer": "要想解决问题，就得先找到症结，否则只能治标不治本。",
        "answerPy": "Yào xiǎng jiějué wèntí, jiù děi xiān zhǎodào zhēngjié, fǒuzé zhǐnéng zhì biāo bú zhì běn.",
        "note": "Ôn 治标不治本 (顶石 Bài 3); 否则 = nếu không; 就得 (děi) = thì phải.",
        "pair": "治标不治本"
      }
    ]
  },
  {
    "n": 28,
    "zh": "举证",
    "py": "jǔzhèng",
    "pos": "Động từ",
    "vn": "đưa ra chứng cứ, chứng minh (trước pháp luật)",
    "hv": "cử chứng",
    "em": "⚖️",
    "lesson": 1,
    "explain": [
      "Đưa ra chứng cứ, cung cấp chứng cứ (出示证据；提供证据) — thuật ngữ pháp lý: trong tranh chấp, bên nào khẳng định điều gì thì phải 举证. Ví dụ của sách: 原告、被告先后举证，进行法庭辩论 (nguyên đơn, bị đơn lần lượt đưa ra chứng cứ rồi tranh luận tại toà).",
      "Cụm hay gặp: 举证难 (khó chứng minh), 举证责任 (nghĩa vụ chứng minh), 由……举证, 举证不足 (chứng cứ không đủ). Trong bài: 举证难、认定难、违法成本低 — người lao động khó có bằng chứng mình bị ép làm thêm quá giờ. Tiếng Việt pháp lý: “cung cấp chứng cứ”, “nghĩa vụ chứng minh”; không ai nói “cử chứng”."
    ],
    "usage": "举证难；举证责任；由……举证；向法院举证 (từ mở rộng *)",
    "collo": [
      "举证难",
      "举证责任",
      "先后举证",
      "举证不足"
    ],
    "ex_zh": "举证难、认定难、违法成本低，这是过劳加班难以禁绝的根源。",
    "ex_py": "Jǔzhèng nán, rèndìng nán, wéifǎ chéngběn dī, zhè shì guòláo jiābān nányǐ jìnjué de gēnyuán.",
    "ex_vn": "Khó đưa ra chứng cứ, khó xác định vi phạm, cái giá của việc phạm luật lại thấp — đó là gốc rễ khiến tình trạng làm thêm quá sức khó dẹp bỏ hẳn.",
    "exList": [
      {
        "zh": "举证难、认定难、违法成本低，这是过劳加班难以禁绝的根源。",
        "py": "Jǔzhèng nán, rèndìng nán, wéifǎ chéngběn dī, zhè shì guòláo jiābān nányǐ jìnjué de gēnyuán.",
        "vn": "Khó đưa ra chứng cứ, khó xác định vi phạm, cái giá của việc phạm luật lại thấp — đó là gốc rễ khiến tình trạng làm thêm quá sức khó dẹp bỏ hẳn."
      },
      {
        "zh": "员工如果想证明自己长期被迫加班，就要保存好打卡记录，否则很难举证。",
        "py": "Yuángōng rúguǒ xiǎng zhèngmíng zìjǐ chángqī bèipò jiābān, jiù yào bǎocún hǎo dǎkǎ jìlù, fǒuzé hěn nán jǔzhèng.",
        "vn": "Nếu nhân viên muốn chứng minh mình bị ép làm thêm giờ trong thời gian dài thì phải giữ cẩn thận dữ liệu chấm công, nếu không rất khó đưa ra chứng cứ."
      },
      {
        "zh": "法官要求双方在十五天之内向法院举证。",
        "py": "Fǎguān yāoqiú shuāngfāng zài shíwǔ tiān zhīnèi xiàng fǎyuàn jǔzhèng.",
        "vn": "Thẩm phán yêu cầu hai bên nộp chứng cứ cho toà trong vòng mười lăm ngày."
      }
    ],
    "colloFull": [
      {
        "zh": "举证难",
        "py": "jǔzhèng nán",
        "vn": "khó chứng minh"
      },
      {
        "zh": "举证责任",
        "py": "jǔzhèng zérèn",
        "vn": "nghĩa vụ chứng minh"
      },
      {
        "zh": "原告、被告先后举证",
        "py": "yuángào, bèigào xiānhòu jǔzhèng",
        "vn": "nguyên đơn, bị đơn lần lượt đưa ra chứng cứ"
      },
      {
        "zh": "举证不足",
        "py": "jǔzhèng bùzú",
        "vn": "chứng cứ không đủ"
      },
      {
        "zh": "向法院举证",
        "py": "xiàng fǎyuàn jǔzhèng",
        "vn": "nộp chứng cứ cho toà"
      }
    ],
    "patterns": [
      {
        "s": "（由）A + 举证",
        "m": "A có nghĩa vụ đưa ra chứng cứ"
      },
      {
        "s": "举证难、认定难",
        "m": "khó chứng minh, khó xác định (văn báo chí, liệt kê bằng 、)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì chứng cứ không đủ nên toà không chấp nhận yêu cầu của anh ấy.",
        "answer": "由于举证不足，法院没有支持他的请求。",
        "answerPy": "Yóuyú jǔzhèng bùzú, fǎyuàn méiyǒu zhīchí tā de qǐngqiú.",
        "note": "由于 (HSK 5) văn viết; 支持……的请求 = chấp nhận yêu cầu.",
        "pair": "由于"
      },
      {
        "promptLang": "vi",
        "prompt": "Cậu bảo anh ta nợ tiền cậu, vậy thì cậu phải đưa ra chứng cứ.",
        "answer": "你说他欠你的钱，那你就得举证。",
        "answerPy": "Nǐ shuō tā qiàn nǐ de qián, nà nǐ jiù děi jǔzhèng.",
        "note": "得 (děi) = phải; khẩu ngữ hơn có thể nói 拿出证据来.",
        "pair": "得 (děi)"
      }
    ]
  },
  {
    "n": 29,
    "zh": "禁绝",
    "py": "jìnjué",
    "pos": "Động từ",
    "vn": "cấm tiệt, dẹp bỏ hoàn toàn",
    "hv": "cấm tuyệt",
    "em": "🚫",
    "lesson": 1,
    "explain": [
      "Cấm triệt để, dẹp hẳn (彻底禁止): 禁绝贪污, 禁绝毒品 (ví dụ của sách). 禁 = cấm, 绝 = tuyệt, hết sạch — nghĩa mạnh hơn 禁止 nhiều: không chỉ “cấm” mà là làm cho hiện tượng biến mất hoàn toàn.",
      "Văn viết, hay đi với 难以 / 无法 / 彻底: 难以禁绝 (khó dẹp bỏ hẳn) như trong bài. Tân ngữ thường là hiện tượng xấu, tệ nạn: 毒品, 赌博, 贪污, 过劳加班. So sánh: 禁止 = ra lệnh cấm (禁止吸烟 — biển báo); 禁绝 = cấm đến mức không còn (nói kết quả)."
    ],
    "usage": "禁绝 + 毒品／贪污／赌博；难以禁绝；彻底禁绝 (từ mở rộng *)",
    "collo": [
      "禁绝毒品",
      "禁绝贪污",
      "难以禁绝",
      "彻底禁绝"
    ],
    "ex_zh": "举证难、认定难、违法成本低，这是过劳加班难以禁绝的根源。",
    "ex_py": "Jǔzhèng nán, rèndìng nán, wéifǎ chéngběn dī, zhè shì guòláo jiābān nányǐ jìnjué de gēnyuán.",
    "ex_vn": "Khó chứng minh, khó xác định, cái giá phạm luật thấp — đó là căn nguyên khiến việc làm thêm quá sức khó mà dẹp bỏ hoàn toàn.",
    "exList": [
      {
        "zh": "举证难、认定难、违法成本低，这是过劳加班难以禁绝的根源。",
        "py": "Jǔzhèng nán, rèndìng nán, wéifǎ chéngběn dī, zhè shì guòláo jiābān nányǐ jìnjué de gēnyuán.",
        "vn": "Khó chứng minh, khó xác định, cái giá phạm luật thấp — đó là căn nguyên khiến việc làm thêm quá sức khó mà dẹp bỏ hoàn toàn."
      },
      {
        "zh": "有关部门多次出手整治，可网络诈骗还是难以禁绝，新花样层出不穷。",
        "py": "Yǒuguān bùmén duō cì chūshǒu zhěngzhì, kě wǎngluò zhàpiàn háishi nányǐ jìnjué, xīn huāyàng céngchū-bùqióng.",
        "vn": "Cơ quan chức năng nhiều lần ra tay chấn chỉnh, vậy mà lừa đảo qua mạng vẫn khó dẹp hẳn, chiêu trò mới cứ xuất hiện liên tục. (Ôn 层出不穷 — 顶石 Bài 2)"
      },
      {
        "zh": "要想彻底禁绝校园欺凌，光靠学校还不够，家庭和社会都得出一份力。",
        "py": "Yào xiǎng chèdǐ jìnjué xiàoyuán qīlíng, guāng kào xuéxiào hái bú gòu, jiātíng hé shèhuì dōu děi chū yí fèn lì.",
        "vn": "Muốn chấm dứt hoàn toàn bạo lực học đường thì chỉ dựa vào nhà trường là chưa đủ, gia đình và xã hội đều phải góp sức."
      }
    ],
    "colloFull": [
      {
        "zh": "禁绝毒品",
        "py": "jìnjué dúpǐn",
        "vn": "triệt tiêu ma tuý"
      },
      {
        "zh": "禁绝贪污",
        "py": "jìnjué tānwū",
        "vn": "dẹp bỏ tham nhũng"
      },
      {
        "zh": "难以禁绝",
        "py": "nányǐ jìnjué",
        "vn": "khó dẹp bỏ hẳn"
      },
      {
        "zh": "彻底禁绝",
        "py": "chèdǐ jìnjué",
        "vn": "cấm tiệt hoàn toàn"
      }
    ],
    "patterns": [
      {
        "s": "难以／无法 + 禁绝 + N",
        "m": "không thể dẹp bỏ hẳn N"
      },
      {
        "s": "禁止 vs 禁绝",
        "m": "禁止: ra lệnh cấm; 禁绝: cấm đến mức không còn"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Việc hút thuốc nơi công cộng tuy đã bị cấm nhưng vẫn khó dẹp bỏ hoàn toàn.",
        "answer": "公共场所吸烟的现象虽然已经被禁止，但仍然难以禁绝。",
        "answerPy": "Gōnggòng chǎngsuǒ xīyān de xiànxiàng suīrán yǐjīng bèi jìnzhǐ, dàn réngrán nányǐ jìnjué.",
        "note": "Đối chiếu 禁止 (đã ra lệnh cấm) với 难以禁绝 (chưa dẹp được hẳn).",
        "pair": "虽然……但仍然……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chỉ dựa vào phạt tiền thì không thể dẹp bỏ hẳn việc lái xe sau khi uống rượu.",
        "answer": "光靠罚款是无法禁绝酒后开车的。",
        "answerPy": "Guāng kào fákuǎn shì wúfǎ jìnjué jiǔ hòu kāichē de.",
        "note": "光靠……是……的 nhấn mạnh; 无法 = không thể (văn viết).",
        "pair": "光靠……"
      }
    ]
  },
  {
    "n": 30,
    "zh": "过劳死",
    "py": "guòláosǐ",
    "pos": "Động từ",
    "vn": "chết vì làm việc quá sức",
    "hv": "quá lao tử",
    "em": "😵",
    "lesson": 1,
    "explain": [
      "Cường độ lao động vượt quá sức chịu đựng của con người, gây bệnh rồi dẫn tới tử vong (超出个人承受的劳动强度而引发疾病，导致死亡). Từ này vốn bắt nguồn từ tiếng Nhật (karōshi), nay dùng phổ biến trên báo chí tiếng Trung. Tiếng Việt: “chết vì làm việc quá sức”, “đột tử do kiệt sức”.",
      "Sách ghi là động từ, nhưng thực tế rất hay dùng như danh từ: 防止过劳死, 过劳死事件, 被认定为过劳死. Đặt cạnh 猝死 (đột tử — do bất kỳ nguyên nhân nào) và 亚健康 (chưa bệnh nhưng sức khoẻ sa sút) để thấy “chuỗi” trong bài: 亚健康 → 致命疾病 → 过劳死. Trong bài: 《工伤保险条例》 không liệt 过劳死 vào bảy trường hợp tai nạn lao động."
    ],
    "usage": "过劳死事件；防止过劳死；被认定为过劳死；因过劳而死 (từ mở rộng *)",
    "collo": [
      "防止过劳死",
      "过劳死事件",
      "认定为过劳死",
      "过劳死风险"
    ],
    "ex_zh": "比如《工伤保险条例》规定的7种工伤不包含“过劳死”，只规定“在工作时间和工作岗位，突发疾病死亡或者在48小时内经抢救无效死亡的”，视同工伤。",
    "ex_py": "Bǐrú «gōngshāng bǎoxiǎn tiáolì» guīdìng de 7 zhǒng gōngshāng bù bāohán “guòláosǐ”, zhǐ guīdìng “zài gōngzuò shíjiān hé gōngzuò gǎngwèi, tūfā jíbìng sǐwáng huòzhě zài 48 xiǎoshí nèi jīng qiǎngjiù wúxiào sǐwáng de”, shìtóng gōngshāng.",
    "ex_vn": "Chẳng hạn bảy trường hợp tai nạn lao động mà 《Điều lệ bảo hiểm tai nạn lao động》 quy định không bao gồm “chết vì quá sức”, chỉ quy định trường hợp “trong giờ làm và tại vị trí làm việc, đột phát bệnh mà chết, hoặc cấp cứu không qua khỏi trong vòng 48 giờ” thì được coi như tai nạn lao động.",
    "exList": [
      {
        "zh": "比如《工伤保险条例》规定的7种工伤不包含“过劳死”，只规定“在工作时间和工作岗位，突发疾病死亡或者在48小时内经抢救无效死亡的”，视同工伤。",
        "py": "Bǐrú «gōngshāng bǎoxiǎn tiáolì» guīdìng de 7 zhǒng gōngshāng bù bāohán “guòláosǐ”, zhǐ guīdìng “zài gōngzuò shíjiān hé gōngzuò gǎngwèi, tūfā jíbìng sǐwáng huòzhě zài 48 xiǎoshí nèi jīng qiǎngjiù wúxiào sǐwáng de”, shìtóng gōngshāng.",
        "vn": "Chẳng hạn bảy trường hợp tai nạn lao động mà 《Điều lệ bảo hiểm tai nạn lao động》 quy định không bao gồm “chết vì quá sức”, chỉ quy định trường hợp “trong giờ làm và tại vị trí làm việc, đột phát bệnh mà chết, hoặc cấp cứu không qua khỏi trong vòng 48 giờ” thì được coi như tai nạn lao động."
      },
      {
        "zh": "长期熬夜加班、得不到休息的人，过劳死的风险要比一般人高得多。",
        "py": "Chángqī áoyè jiābān, dé bu dào xiūxi de rén, guòláosǐ de fēngxiǎn yào bǐ yìbān rén gāo de duō.",
        "vn": "Người thường xuyên thức đêm làm thêm, không được nghỉ ngơi có nguy cơ chết vì kiệt sức cao hơn người bình thường rất nhiều."
      },
      {
        "zh": "那位年轻医生连续工作了三十多个小时，最后不幸过劳死，让人十分痛心。",
        "py": "Nà wèi niánqīng yīshēng liánxù gōngzuò le sānshí duō ge xiǎoshí, zuìhòu búxìng guòláosǐ, ràng rén shífēn tòngxīn.",
        "vn": "Vị bác sĩ trẻ ấy làm việc liên tục hơn ba mươi tiếng, cuối cùng không may qua đời vì kiệt sức, khiến ai nấy đều đau lòng."
      }
    ],
    "colloFull": [
      {
        "zh": "防止过劳死",
        "py": "fángzhǐ guòláosǐ",
        "vn": "phòng tránh chết vì quá sức"
      },
      {
        "zh": "过劳死事件",
        "py": "guòláosǐ shìjiàn",
        "vn": "vụ chết vì làm việc quá sức"
      },
      {
        "zh": "被认定为过劳死",
        "py": "bèi rèndìng wéi guòláosǐ",
        "vn": "được xác định là chết do quá sức"
      },
      {
        "zh": "过劳死风险",
        "py": "guòláosǐ fēngxiǎn",
        "vn": "nguy cơ chết vì quá sức"
      }
    ],
    "patterns": [
      {
        "s": "（因长期加班而）过劳死",
        "m": "chết vì làm việc quá sức (do làm thêm lâu dài)"
      },
      {
        "s": "亚健康 → 致命疾病 → 过劳死",
        "m": "chuỗi từ vựng sức khoẻ của bài"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Có người cho rằng còn trẻ thì sợ gì làm thêm, nào ngờ chết vì quá sức cũng thỉnh thoảng xảy ra ở người trẻ.",
        "answer": "有人认为年轻就不怕加班，殊不知过劳死在年轻人身上也时有发生。",
        "answerPy": "Yǒurén rènwéi niánqīng jiù bú pà jiābān, shūbùzhī guòláosǐ zài niánqīngrén shēnshang yě shí yǒu fāshēng.",
        "note": "Ôn 殊不知 (顶石 Bài 10) = nào ngờ, đâu biết rằng; 时有发生 = thỉnh thoảng lại xảy ra.",
        "pair": "殊不知"
      },
      {
        "promptLang": "vi",
        "prompt": "Để phòng tránh chết vì quá sức, dù bận đến đâu cũng phải ngủ đủ giấc.",
        "answer": "为了防止过劳死，再忙也要保证足够的睡眠。",
        "answerPy": "Wèile fángzhǐ guòláosǐ, zài máng yě yào bǎozhèng zúgòu de shuìmián.",
        "note": "再 + Adj + 也 = dù … đến đâu cũng (HSK 5).",
        "pair": "再……也……"
      }
    ]
  },
  {
    "n": 31,
    "zh": "错位",
    "py": "cuòwèi",
    "pos": "Động từ",
    "vn": "lệch vị trí, trật; (nghĩa bóng) lệch lạc, đảo lộn",
    "hv": "thác vị",
    "em": "🧩",
    "lesson": 1,
    "explain": [
      "Hai nghĩa theo sách: (1) rời khỏi vị trí vốn có / đáng có (离开原来的或应有的位置): 骨关节错位 (trật khớp xương); (2) nghĩa bóng: mất đi trạng thái bình thường, đáng có (比喻失去正常的或应有的状态): 荣辱观发生了错位 (quan niệm vinh – nhục bị đảo lộn).",
      "Trong bài: 文化价值的错位 — thang giá trị bị lệch: coi làm việc đến kiệt sức là điều đáng khen. Hay đi: 发生错位, 角色错位 (lệch vai — vd bố mẹ làm thay con), 价值错位, 时空错位. Để ý cặp đối trong bài: 法律责任的缺位 (vắng mặt, bỏ trống) ↔ 文化价值的错位 (đứng sai chỗ). Hán Việt “thác vị” không dùng; dịch “lệch”, “trật”, “đảo lộn”."
    ],
    "usage": "发生（了）错位；角色错位；价值（观）错位；骨关节错位",
    "collo": [
      "发生错位",
      "角色错位",
      "价值错位",
      "关节错位"
    ],
    "ex_zh": "二是文化价值的错位。拼搏与奋斗固然是时代热词，但是，人终究不是劳作的机器，从人的可持续发展来看，“悠着点儿”“慢生活”亦是张弛有度的生活节奏。",
    "ex_py": "Èr shì wénhuà jiàzhí de cuòwèi. Pīnbó yǔ fèndòu gùrán shì shídài rècí, dànshì, rén zhōngjiū bú shì láozuò de jīqì, cóng rén de kě chíxù fāzhǎn lái kàn, “yōuzhe diǎnr” “màn shēnghuó” yì shì zhāngchí-yǒudù de shēnghuó jiézòu.",
    "ex_vn": "Hai là sự lệch lạc về giá trị văn hoá. Dốc sức và phấn đấu tất nhiên là những từ khoá của thời đại, nhưng suy cho cùng con người không phải cỗ máy lao động; xét từ sự phát triển bền vững của con người, “làm từ từ thôi”, “sống chậm” cũng là một nhịp sống có căng có chùng hợp lý.",
    "exList": [
      {
        "zh": "二是文化价值的错位。拼搏与奋斗固然是时代热词，但是，人终究不是劳作的机器，从人的可持续发展来看，“悠着点儿”“慢生活”亦是张弛有度的生活节奏。",
        "py": "Èr shì wénhuà jiàzhí de cuòwèi. Pīnbó yǔ fèndòu gùrán shì shídài rècí, dànshì, rén zhōngjiū bú shì láozuò de jīqì, cóng rén de kě chíxù fāzhǎn lái kàn, “yōuzhe diǎnr” “màn shēnghuó” yì shì zhāngchí-yǒudù de shēnghuó jiézòu.",
        "vn": "Hai là sự lệch lạc về giá trị văn hoá. Dốc sức và phấn đấu tất nhiên là những từ khoá của thời đại, nhưng suy cho cùng con người không phải cỗ máy lao động; xét từ sự phát triển bền vững của con người, “làm từ từ thôi”, “sống chậm” cũng là một nhịp sống có căng có chùng hợp lý."
      },
      {
        "zh": "有些父母替孩子做作业、选专业，这其实是一种角色错位。",
        "py": "Yǒuxiē fùmǔ tì háizi zuò zuòyè, xuǎn zhuānyè, zhè qíshí shì yì zhǒng juésè cuòwèi.",
        "vn": "Có những bố mẹ làm bài tập, chọn ngành thay con — thực ra đó là một kiểu lệch vai."
      },
      {
        "zh": "他打球时摔了一跤，肩关节错位了，只好休息了一个月。",
        "py": "Tā dǎqiú shí shuāi le yì jiāo, jiān guānjié cuòwèi le, zhǐhǎo xiūxi le yí ge yuè.",
        "vn": "Anh ấy chơi bóng bị ngã, trật khớp vai, đành phải nghỉ một tháng."
      }
    ],
    "colloFull": [
      {
        "zh": "骨关节错位",
        "py": "gǔ guānjié cuòwèi",
        "vn": "trật khớp xương"
      },
      {
        "zh": "荣辱观发生了错位",
        "py": "róngrǔguān fāshēng le cuòwèi",
        "vn": "quan niệm vinh nhục bị đảo lộn"
      },
      {
        "zh": "角色错位",
        "py": "juésè cuòwèi",
        "vn": "lệch vai trò"
      },
      {
        "zh": "文化价值的错位",
        "py": "wénhuà jiàzhí de cuòwèi",
        "vn": "sự lệch lạc giá trị văn hoá"
      }
    ],
    "patterns": [
      {
        "s": "A + 发生（了）错位",
        "m": "A bị lệch / đảo lộn"
      },
      {
        "s": "……的缺位 ↔ ……的错位",
        "m": "thiếu vắng ↔ đứng sai chỗ (cặp từ đối của bài)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Khi tiền bạc bị coi là thước đo duy nhất của thành công, giá trị quan của xã hội đã bị lệch lạc.",
        "answer": "当金钱被视为衡量成功的唯一标准时，社会的价值观就发生了错位。",
        "answerPy": "Dāng jīnqián bèi shìwéi héngliáng chénggōng de wéiyī biāozhǔn shí, shèhuì de jiàzhíguān jiù fāshēng le cuòwèi.",
        "note": "Ôn 把／被……视为…… (顶石 Bài 7); 发生了错位 = bị lệch.",
        "pair": "被……视为……"
      },
      {
        "promptLang": "vi",
        "prompt": "Thầy giáo việc gì cũng làm thay học sinh, học sinh chỉ ngồi nghe — đó chính là lệch vai.",
        "answer": "老师什么都替学生做，学生只是坐着听，这就是角色错位。",
        "answerPy": "Lǎoshī shénme dōu tì xuésheng zuò, xuésheng zhǐshì zuò zhe tīng, zhè jiùshì juésè cuòwèi.",
        "note": "什么都 + V = cái gì cũng…; 角色错位 = lệch vai.",
        "pair": "什么都……"
      }
    ]
  },
  {
    "n": 32,
    "zh": "悠着",
    "py": "yōuzhe",
    "pos": "Động từ",
    "vn": "từ từ, chừng mực, đừng quá sức",
    "hv": "du trước",
    "em": "🐢",
    "lesson": 1,
    "explain": [
      "Phương ngữ phía Bắc (北方方言): kiềm chế, giữ cho không quá mức (控制着不使过度). Câu mẫu của sách: 悠着点儿，别累着 — “làm từ từ thôi, đừng để mệt”. Tiếng Việt: “từ từ thôi”, “chừng mực thôi”, “nhẹ tay thôi”, “giữ sức”.",
      "Gần như luôn đi thành 悠着点儿 (xem thêm điểm quán dụng ngữ 悠着点儿 của bài), hay kèm lời khuyên 别累着 / 别喝多了 / 慢慢来. Dùng trong khẩu ngữ, giữa người quen, mang ý quan tâm. Có thể mang tân ngữ: 悠着劲儿 (giữ sức). 着 đọc nhẹ zhe. Trong bài, tác giả đưa từ khẩu ngữ này vào ngoặc kép để đối lập với không khí “cày” của công sở."
    ],
    "usage": "悠着点儿；悠着点儿 + V；悠着劲儿；悠着点儿，别……",
    "collo": [
      "悠着点儿",
      "悠着劲儿",
      "悠着点儿干",
      "悠着点儿花"
    ],
    "ex_zh": "从人的可持续发展来看，“悠着点儿”“慢生活”亦是张弛有度的生活节奏。",
    "ex_py": "Cóng rén de kě chíxù fāzhǎn lái kàn, “yōuzhe diǎnr” “màn shēnghuó” yì shì zhāngchí-yǒudù de shēnghuó jiézòu.",
    "ex_vn": "Xét từ sự phát triển bền vững của con người, “làm từ từ thôi”, “sống chậm” cũng là một nhịp sống có căng có chùng hợp lý.",
    "exList": [
      {
        "zh": "从人的可持续发展来看，“悠着点儿”“慢生活”亦是张弛有度的生活节奏。",
        "py": "Cóng rén de kě chíxù fāzhǎn lái kàn, “yōuzhe diǎnr” “màn shēnghuó” yì shì zhāngchí-yǒudù de shēnghuó jiézòu.",
        "vn": "Xét từ sự phát triển bền vững của con người, “làm từ từ thôi”, “sống chậm” cũng là một nhịp sống có căng có chùng hợp lý."
      },
      {
        "zh": "你刚出院，干活儿悠着点儿，别一下子又把身体累垮了。",
        "py": "Nǐ gāng chūyuàn, gàn huór yōuzhe diǎnr, bié yíxiàzi yòu bǎ shēntǐ lèikuǎ le.",
        "vn": "Anh vừa ra viện, làm gì cũng từ từ thôi, đừng để một cái lại kiệt sức."
      },
      {
        "zh": "这个月的工资还没发，你花钱悠着点儿吧。",
        "py": "Zhège yuè de gōngzī hái méi fā, nǐ huā qián yōuzhe diǎnr ba.",
        "vn": "Lương tháng này còn chưa phát, cậu tiêu tiền dè dặt chút đi."
      }
    ],
    "colloFull": [
      {
        "zh": "悠着点儿",
        "py": "yōuzhe diǎnr",
        "vn": "từ từ thôi"
      },
      {
        "zh": "悠着劲儿",
        "py": "yōuzhe jìnr",
        "vn": "giữ sức"
      },
      {
        "zh": "悠着点儿干",
        "py": "yōuzhe diǎnr gàn",
        "vn": "làm từ từ thôi"
      },
      {
        "zh": "悠着点儿花",
        "py": "yōuzhe diǎnr huā",
        "vn": "tiêu dè dặt thôi"
      },
      {
        "zh": "悠着点儿，别累着",
        "py": "yōuzhe diǎnr, bié lèizhe",
        "vn": "từ từ thôi, đừng để mệt"
      }
    ],
    "patterns": [
      {
        "s": "（V得）悠着点儿，别 + 累着／喝多了……",
        "m": "Lời khuyên: từ từ thôi, đừng …"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tuổi anh cũng không còn trẻ nữa, uống rượu chừng mực thôi.",
        "answer": "你年纪也不小了，喝酒悠着点儿吧。",
        "answerPy": "Nǐ niánjì yě bù xiǎo le, hējiǔ yōuzhe diǎnr ba.",
        "note": "悠着点儿 khẩu ngữ, giọng quan tâm; 年纪不小了 = không còn trẻ nữa.",
        "pair": "悠着点儿"
      },
      {
        "promptLang": "vi",
        "prompt": "Chạy marathon phải biết giữ sức, đừng vừa xuất phát đã lao lên quá nhanh.",
        "answer": "跑马拉松要悠着劲儿，别一开始就冲得太快。",
        "answerPy": "Pǎo mǎlāsōng yào yōuzhe jìnr, bié yì kāishǐ jiù chōng de tài kuài.",
        "note": "悠着劲儿 = giữ sức; 一……就…… = vừa … đã ….",
        "pair": "一……就……"
      }
    ]
  },
  {
    "n": 33,
    "zh": "终究",
    "py": "zhōngjiū",
    "pos": "Phó từ",
    "vn": "rốt cuộc, suy cho cùng, dù sao vẫn",
    "hv": "chung cứu",
    "em": "🏁",
    "lesson": 1,
    "explain": [
      "Rốt cuộc, chung quy (毕竟；终归) — nhấn mạnh bản chất hoặc kết quả cuối cùng không thay đổi được. Ví dụ sách: 这件事终究还是没办成 (rốt cuộc việc ấy vẫn không làm xong). Trong bài: 人终究不是劳作的机器 — suy cho cùng con người không phải cỗ máy lao động.",
      "Đã học ở 顶石 Bài 8 (điểm ngữ pháp 终究……) — ở đây ôn lại. Hai cách dùng: (1) kết quả cuối cùng: 终究会成功 / 终究没来; (2) nhấn bản chất: 孩子终究是孩子 (trẻ con dù sao vẫn là trẻ con) — gần 毕竟. 终究 hơi văn viết hơn 到底 / 毕竟; không dùng để hỏi dồn (khác 到底: 你到底去不去？)."
    ],
    "usage": "终究 + 会／还是 + V；N 终究是 N；终究不是……",
    "collo": [
      "终究会",
      "终究还是",
      "终究是",
      "终究不是"
    ],
    "ex_zh": "拼搏与奋斗固然是时代热词，但是，人终究不是劳作的机器……",
    "ex_py": "Pīnbó yǔ fèndòu gùrán shì shídài rècí, dànshì, rén zhōngjiū bú shì láozuò de jīqì……",
    "ex_vn": "Dốc sức và phấn đấu tất nhiên là từ khoá của thời đại, nhưng suy cho cùng con người không phải cỗ máy lao động…",
    "exList": [
      {
        "zh": "拼搏与奋斗固然是时代热词，但是，人终究不是劳作的机器……",
        "py": "Pīnbó yǔ fèndòu gùrán shì shídài rècí, dànshì, rén zhōngjiū bú shì láozuò de jīqì……",
        "vn": "Dốc sức và phấn đấu tất nhiên là từ khoá của thời đại, nhưng suy cho cùng con người không phải cỗ máy lao động…"
      },
      {
        "zh": "谎言终究会被揭穿，与其事后后悔，不如现在就说实话。",
        "py": "Huǎngyán zhōngjiū huì bèi jiēchuān, yǔqí shìhòu hòuhuǐ, bùrú xiànzài jiù shuō shíhuà.",
        "vn": "Lời nói dối rồi cũng sẽ bị vạch trần, thay vì sau này hối hận chi bằng nói thật ngay bây giờ. (Ôn 与其……不如 — HSK 5)"
      },
      {
        "zh": "他再能干，终究只是个刚毕业的新人，经验还远远不够。",
        "py": "Tā zài nénggàn, zhōngjiū zhǐshì ge gāng bìyè de xīnrén, jīngyàn hái yuǎnyuǎn bú gòu.",
        "vn": "Cậu ấy giỏi giang đến mấy thì rốt cuộc vẫn chỉ là người mới tốt nghiệp, kinh nghiệm còn thiếu nhiều."
      }
    ],
    "colloFull": [
      {
        "zh": "终究会成功",
        "py": "zhōngjiū huì chénggōng",
        "vn": "rồi sẽ thành công"
      },
      {
        "zh": "终究还是没办成",
        "py": "zhōngjiū háishi méi bàn chéng",
        "vn": "rốt cuộc vẫn không làm được"
      },
      {
        "zh": "孩子终究是孩子",
        "py": "háizi zhōngjiū shì háizi",
        "vn": "trẻ con dù sao vẫn là trẻ con"
      },
      {
        "zh": "终究不是办法",
        "py": "zhōngjiū bú shì bànfǎ",
        "vn": "suy cho cùng không phải là cách"
      }
    ],
    "patterns": [
      {
        "s": "终究 + 会／还是 + V",
        "m": "rốt cuộc (rồi) cũng / vẫn …"
      },
      {
        "s": "N 终究是 N",
        "m": "N dù sao vẫn là N (nhấn bản chất)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Dựa vào làm thêm giờ để tăng thu nhập rốt cuộc không phải là kế lâu dài.",
        "answer": "靠加班来增加收入终究不是长久之计。",
        "answerPy": "Kào jiābān lái zēngjiā shōurù zhōngjiū bú shì chángjiǔ zhī jì.",
        "note": "终究不是…… = suy cho cùng không phải…; 长久之计 = kế lâu dài.",
        "pair": "终究不是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Dù tranh luận gay gắt thế nào, hai bên rốt cuộc vẫn đạt được thoả thuận.",
        "answer": "尽管争论得很激烈，双方终究还是达成了协议。",
        "answerPy": "Jǐnguǎn zhēnglùn de hěn jīliè, shuāngfāng zhōngjiū háishi dáchéng le xiéyì.",
        "note": "尽管……还是…… (HSK 5); 终究 nhấn kết quả cuối cùng.",
        "pair": "尽管……还是……"
      }
    ]
  },
  {
    "n": 34,
    "zh": "拼搏",
    "py": "pīnbó",
    "pos": "Động từ",
    "vn": "dốc sức phấn đấu, liều mình tranh đấu",
    "hv": "bính bác",
    "em": "💪",
    "lesson": 1,
    "explain": [
      "Dốc toàn bộ sức lực để vật lộn hoặc giành lấy (使出全部力量搏斗或争取): 顽强拼搏, 拼搏的精神. Tiếng Việt: “dốc sức”, “phấn đấu hết mình”, “cày”, “liều mình tranh đấu”. Sắc thái tích cực, hay gặp trong thể thao, sự nghiệp, khẩu hiệu.",
      "词语搭配 của sách: 拼搏精神 / 顽强拼搏 / 奋力拼搏. Hay đứng cạnh 奋斗: 拼搏与奋斗 (như bài khoá). Bài khoá tách bạch 自觉拼搏 (tự nguyện dốc sức) với 压榨加班 (bị vắt kiệt) — hai chuyện khác hẳn nhau. Khẩu ngữ hay rút gọn thành 拼 (年轻人太拼). 拼搏 thường không mang tân ngữ: không nói ×拼搏工作, mà nói 为……而拼搏 / 在……上拼搏."
    ],
    "usage": "拼搏精神；顽强拼搏；奋力拼搏；为……（而）拼搏",
    "collo": [
      "拼搏精神",
      "顽强拼搏",
      "奋力拼搏",
      "为梦想拼搏"
    ],
    "ex_zh": "更重要的是，自觉拼搏与压榨加班压根儿是两码事——前者指向个体自由选择，后者指向群体强制遵从。",
    "ex_py": "Gèng zhòngyào de shì, zìjué pīnbó yǔ yāzhà jiābān yàgēnr shì liǎng mǎ shì — qiánzhě zhǐxiàng gètǐ zìyóu xuǎnzé, hòuzhě zhǐxiàng qúntǐ qiángzhì zūncóng.",
    "ex_vn": "Quan trọng hơn, tự nguyện dốc sức và bị ép làm thêm đến kiệt sức vốn là hai chuyện khác hẳn nhau — cái trước là lựa chọn tự do của cá nhân, cái sau là sự phục tùng bị cưỡng ép của cả tập thể.",
    "exList": [
      {
        "zh": "更重要的是，自觉拼搏与压榨加班压根儿是两码事——前者指向个体自由选择，后者指向群体强制遵从。",
        "py": "Gèng zhòngyào de shì, zìjué pīnbó yǔ yāzhà jiābān yàgēnr shì liǎng mǎ shì — qiánzhě zhǐxiàng gètǐ zìyóu xuǎnzé, hòuzhě zhǐxiàng qúntǐ qiángzhì zūncóng.",
        "vn": "Quan trọng hơn, tự nguyện dốc sức và bị ép làm thêm đến kiệt sức vốn là hai chuyện khác hẳn nhau — cái trước là lựa chọn tự do của cá nhân, cái sau là sự phục tùng bị cưỡng ép của cả tập thể."
      },
      {
        "zh": "许多残疾人自强不息、顽强拼搏的精神，感人肺腑，催人奋进。",
        "py": "Xǔduō cánjírén zìqiáng-bùxī, wánqiáng pīnbó de jīngshén, gǎnrén-fèifǔ, cuī rén fènjìn.",
        "vn": "Tinh thần tự cường không ngừng, kiên cường phấn đấu của nhiều người khuyết tật khiến người ta xúc động tận đáy lòng và thôi thúc người khác vươn lên."
      },
      {
        "zh": "篮球场上，队员们个个生龙活虎，奋力拼搏，投进一个又一个好球。",
        "py": "Lánqiúchǎng shàng, duìyuánmen gègè shēnglóng-huóhǔ, fènlì pīnbó, tóujìn yí ge yòu yí ge hǎo qiú.",
        "vn": "Trên sân bóng rổ, cầu thủ nào cũng sung sức như rồng như hổ, dốc hết sức tranh đấu, ghi hết quả này đến quả khác."
      }
    ],
    "colloFull": [
      {
        "zh": "拼搏精神",
        "py": "pīnbó jīngshén",
        "vn": "tinh thần phấn đấu"
      },
      {
        "zh": "顽强拼搏",
        "py": "wánqiáng pīnbó",
        "vn": "kiên cường phấn đấu"
      },
      {
        "zh": "奋力拼搏",
        "py": "fènlì pīnbó",
        "vn": "dốc sức tranh đấu"
      },
      {
        "zh": "为梦想拼搏",
        "py": "wèi mèngxiǎng pīnbó",
        "vn": "phấn đấu vì ước mơ"
      },
      {
        "zh": "自觉拼搏",
        "py": "zìjué pīnbó",
        "vn": "tự nguyện dốc sức"
      }
    ],
    "patterns": [
      {
        "s": "为 + mục tiêu +（而）拼搏",
        "m": "dốc sức vì …"
      },
      {
        "s": "拼搏 không mang tân ngữ",
        "m": "×拼搏工作 → 为工作拼搏 / 拼命工作"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nhiều người trẻ một mình lên thành phố lớn, phấn đấu vì ước mơ.",
        "answer": "很多年轻人独自来到大城市，为了梦想而拼搏。",
        "answerPy": "Hěn duō niánqīngrén dúzì láidào dà chéngshì, wèile mèngxiǎng ér pīnbó.",
        "note": "为了……而 + V (HSK 5); 拼搏 không mang tân ngữ.",
        "pair": "为了……而……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tự nguyện dốc sức tất nhiên là chuyện tốt, nhưng không thể vì thế mà xem nhẹ sức khoẻ.",
        "answer": "自觉拼搏固然是好事，但是不能因此忽视健康。",
        "answerPy": "Zìjué pīnbó gùrán shì hǎoshì, dànshì bù néng yīncǐ hūshì jiànkāng.",
        "note": "Khung 固然……但是…… của bài (ôn 顶石 Bài 4); 因此 = vì thế.",
        "pair": "固然……但是……"
      }
    ]
  },
  {
    "n": 35,
    "zh": "压榨",
    "py": "yāzhà",
    "pos": "Động từ",
    "vn": "ép (lấy nước); bóc lột, vắt kiệt",
    "hv": "áp trá",
    "em": "🍋",
    "lesson": 1,
    "explain": [
      "Nghĩa gốc: ép lấy nước, lấy dầu trong vật (压取物体里的汁液): 压榨甘蔗, 压榨花生油. Nghĩa bóng: bóc lột, vơ vét (比喻剥削或搜刮). Ví dụ sách: 他们的利润常常被压榨，客户被抢走 — lợi nhuận của họ thường xuyên bị chèn ép, khách hàng bị giành mất.",
      "Trong bài: 压榨加班 — bị ép làm thêm đến kiệt sức, đối lập với 自觉拼搏. Hay đi: 压榨员工 / 压榨劳动力 / 被压榨 / 压榨利润; tiếng Việt: “vắt kiệt sức”, “bóc lột”, “chèn ép”. Sắc thái chê rất rõ. So với 剥削 (bóc lột — thuật ngữ kinh tế, chính trị): 压榨 giàu hình ảnh hơn, như vắt một quả chanh cho đến giọt cuối."
    ],
    "usage": "压榨 + 员工／劳动力／利润；被压榨；压榨加班 (từ mở rộng *)",
    "collo": [
      "压榨员工",
      "被压榨",
      "压榨利润",
      "压榨甘蔗"
    ],
    "ex_zh": "更重要的是，自觉拼搏与压榨加班压根儿是两码事——前者指向个体自由选择，后者指向群体强制遵从。",
    "ex_py": "Gèng zhòngyào de shì, zìjué pīnbó yǔ yāzhà jiābān yàgēnr shì liǎng mǎ shì — qiánzhě zhǐxiàng gètǐ zìyóu xuǎnzé, hòuzhě zhǐxiàng qúntǐ qiángzhì zūncóng.",
    "ex_vn": "Quan trọng hơn, tự nguyện dốc sức và bị vắt kiệt bằng làm thêm giờ vốn là hai chuyện khác nhau — một bên là cá nhân tự do lựa chọn, một bên là tập thể bị ép phải tuân theo.",
    "exList": [
      {
        "zh": "更重要的是，自觉拼搏与压榨加班压根儿是两码事——前者指向个体自由选择，后者指向群体强制遵从。",
        "py": "Gèng zhòngyào de shì, zìjué pīnbó yǔ yāzhà jiābān yàgēnr shì liǎng mǎ shì — qiánzhě zhǐxiàng gètǐ zìyóu xuǎnzé, hòuzhě zhǐxiàng qúntǐ qiángzhì zūncóng.",
        "vn": "Quan trọng hơn, tự nguyện dốc sức và bị vắt kiệt bằng làm thêm giờ vốn là hai chuyện khác nhau — một bên là cá nhân tự do lựa chọn, một bên là tập thể bị ép phải tuân theo."
      },
      {
        "zh": "有些老板只想着压榨员工，却从来不考虑他们的身心健康。",
        "py": "Yǒuxiē lǎobǎn zhǐ xiǎng zhe yāzhà yuángōng, què cónglái bù kǎolǜ tāmen de shēnxīn jiànkāng.",
        "vn": "Có những ông chủ chỉ nghĩ cách vắt kiệt sức nhân viên mà chưa từng nghĩ tới sức khoẻ thể chất lẫn tinh thần của họ."
      },
      {
        "zh": "这种花生油是用传统方法压榨出来的，香味特别浓。",
        "py": "Zhè zhǒng huāshēngyóu shì yòng chuántǒng fāngfǎ yāzhà chūlai de, xiāngwèi tèbié nóng.",
        "vn": "Loại dầu lạc này được ép theo phương pháp truyền thống, mùi thơm rất đậm."
      }
    ],
    "colloFull": [
      {
        "zh": "压榨员工",
        "py": "yāzhà yuángōng",
        "vn": "vắt kiệt sức nhân viên"
      },
      {
        "zh": "利润被压榨",
        "py": "lìrùn bèi yāzhà",
        "vn": "lợi nhuận bị chèn ép"
      },
      {
        "zh": "压榨劳动力",
        "py": "yāzhà láodònglì",
        "vn": "bóc lột sức lao động"
      },
      {
        "zh": "压榨甘蔗",
        "py": "yāzhà gānzhe",
        "vn": "ép mía"
      }
    ],
    "patterns": [
      {
        "s": "A 压榨 B ／ B 被（A）压榨",
        "m": "A bóc lột, vắt kiệt B"
      },
      {
        "s": "自觉拼搏 ≠ 压榨加班",
        "m": "tự nguyện dốc sức ≠ bị ép làm thêm đến kiệt sức"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Lợi nhuận của nhà cung cấp nhỏ thường bị các doanh nghiệp lớn chèn ép, chẳng lời được bao nhiêu.",
        "answer": "小供应商的利润常常被大企业压榨，赚不了多少钱。",
        "answerPy": "Xiǎo gōngyìngshāng de lìrùn chángcháng bèi dà qǐyè yāzhà, zhuàn bu liǎo duōshao qián.",
        "note": "被 + (A) + 压榨; 赚不了多少 = chẳng lời được bao nhiêu.",
        "pair": "被……压榨"
      },
      {
        "promptLang": "vi",
        "prompt": "Lấy danh nghĩa “rèn luyện” để bắt thực tập sinh làm không công, thực chất là bóc lột.",
        "answer": "以“锻炼”为名让实习生免费干活，实际上就是压榨。",
        "answerPy": "Yǐ “duànliàn” wèi míng ràng shíxíshēng miǎnfèi gànhuó, shíjìshang jiùshì yāzhà.",
        "note": "以……为名 = lấy danh nghĩa…; 实际上 = thực chất.",
        "pair": "以……为名"
      }
    ]
  },
  {
    "n": 36,
    "zh": "压根儿",
    "py": "yàgēnr",
    "pos": "Phó từ",
    "vn": "hoàn toàn (không), chẳng hề, vốn dĩ",
    "hv": "áp căn nhi",
    "em": "🙅",
    "lesson": 1,
    "explain": [
      "Phương ngữ, khẩu ngữ (方言): căn bản, xưa nay (根本；从来), đa số dùng trong câu PHỦ ĐỊNH: 我压根儿不认识他 (tôi hoàn toàn không quen anh ta). Tiếng Việt: “hoàn toàn không”, “chẳng hề”, “từ đầu đã không”, “làm gì có”.",
      "Sách để trống từ loại; thực chất là phó từ, đứng trước 不 / 没（有）/ 就: 压根儿没想过, 压根儿就不知道. Ở câu khẳng định thì nghĩa là “vốn dĩ”: bài khoá 自觉拼搏与压榨加班压根儿是两码事 — hai chuyện vốn khác hẳn nhau. So với 根本: nghĩa gần như nhau nhưng 压根儿 đậm màu khẩu ngữ; văn viết trang trọng nên dùng 根本 / 从来. Chữ 压 ở đây đọc thanh 4 yà (khác 压力 yālì); 儿 hoá thành -r."
    ],
    "usage": "压根儿 + 不／没（有）+ V；压根儿就……；压根儿是两码事 (từ mở rộng *)",
    "collo": [
      "压根儿不",
      "压根儿没",
      "压根儿就",
      "压根儿不知道"
    ],
    "ex_zh": "更重要的是，自觉拼搏与压榨加班压根儿是两码事——前者指向个体自由选择，后者指向群体强制遵从。",
    "ex_py": "Gèng zhòngyào de shì, zìjué pīnbó yǔ yāzhà jiābān yàgēnr shì liǎng mǎ shì — qiánzhě zhǐxiàng gètǐ zìyóu xuǎnzé, hòuzhě zhǐxiàng qúntǐ qiángzhì zūncóng.",
    "ex_vn": "Quan trọng hơn, tự nguyện dốc sức và bị ép làm thêm vốn dĩ là hai chuyện khác hẳn nhau — cái trước là lựa chọn tự do của cá nhân, cái sau là sự tuân theo bị cưỡng ép của tập thể.",
    "exList": [
      {
        "zh": "更重要的是，自觉拼搏与压榨加班压根儿是两码事——前者指向个体自由选择，后者指向群体强制遵从。",
        "py": "Gèng zhòngyào de shì, zìjué pīnbó yǔ yāzhà jiābān yàgēnr shì liǎng mǎ shì — qiánzhě zhǐxiàng gètǐ zìyóu xuǎnzé, hòuzhě zhǐxiàng qúntǐ qiángzhì zūncóng.",
        "vn": "Quan trọng hơn, tự nguyện dốc sức và bị ép làm thêm vốn dĩ là hai chuyện khác hẳn nhau — cái trước là lựa chọn tự do của cá nhân, cái sau là sự tuân theo bị cưỡng ép của tập thể."
      },
      {
        "zh": "你说他答应了？他压根儿就没提过这件事。",
        "py": "Nǐ shuō tā dāying le? Tā yàgēnr jiù méi tí guò zhè jiàn shì.",
        "vn": "Cậu bảo anh ấy đồng ý rồi á? Anh ấy chẳng hề nhắc tới chuyện này."
      },
      {
        "zh": "我压根儿没想到，这家小店能在三年里开出二十多家分店。",
        "py": "Wǒ yàgēnr méi xiǎngdào, zhè jiā xiǎodiàn néng zài sān nián lǐ kāichū èrshí duō jiā fēndiàn.",
        "vn": "Tôi hoàn toàn không ngờ cửa hàng nhỏ này trong ba năm lại mở được hơn hai mươi chi nhánh."
      }
    ],
    "colloFull": [
      {
        "zh": "压根儿不认识",
        "py": "yàgēnr bú rènshi",
        "vn": "hoàn toàn không quen"
      },
      {
        "zh": "压根儿没想过",
        "py": "yàgēnr méi xiǎng guò",
        "vn": "chưa hề nghĩ tới"
      },
      {
        "zh": "压根儿就不知道",
        "py": "yàgēnr jiù bù zhīdao",
        "vn": "căn bản là không biết"
      },
      {
        "zh": "压根儿是两码事",
        "py": "yàgēnr shì liǎng mǎ shì",
        "vn": "vốn dĩ là hai chuyện khác nhau"
      }
    ],
    "patterns": [
      {
        "s": "压根儿（就）+ 不／没 + V",
        "m": "hoàn toàn không, chẳng hề …"
      },
      {
        "s": "压根儿 ≈ 根本 (khẩu ngữ hơn)",
        "m": "văn viết dùng 根本 / 从来"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cậu đừng trách cô ấy, cô ấy hoàn toàn không biết chuyện này.",
        "answer": "你别怪她，她压根儿不知道这件事。",
        "answerPy": "Nǐ bié guài tā, tā yàgēnr bù zhīdao zhè jiàn shì.",
        "note": "压根儿 + 不 + V; khẩu ngữ.",
        "pair": "压根儿不……"
      },
      {
        "promptLang": "vi",
        "prompt": "Anh ta nói là bận, thật ra từ đầu đã chẳng muốn đi.",
        "answer": "他说是忙，其实压根儿就不想去。",
        "answerPy": "Tā shuō shì máng, qíshí yàgēnr jiù bù xiǎng qù.",
        "note": "其实 = thật ra; 压根儿就不 nhấn mạnh hơn 压根儿不.",
        "pair": "压根儿就……"
      }
    ]
  },
  {
    "n": 37,
    "zh": "遵从",
    "py": "zūncóng",
    "pos": "Động từ",
    "vn": "tuân theo, vâng theo",
    "hv": "tuân tòng",
    "em": "🫡",
    "lesson": 1,
    "explain": [
      "Tuân theo và phục tùng (遵照并服从): 遵从教导, 遵从上级的指示 (ví dụ của sách). Tiếng Việt: “tuân theo”, “vâng theo”, “làm theo”. Văn viết, sắc thái trang trọng.",
      "Tân ngữ là ý chí, chỉ thị, lời dạy, ý nguyện của người khác hoặc quy luật: 遵从……的意愿, 遵从内心, 遵从自然规律. Phân biệt: 遵守 + luật lệ, quy định, kỷ luật (遵守交通规则); 遵从 + ý nguyện, chỉ thị (của người); 听从 + lời khuyên, sự sắp xếp (khẩu ngữ hơn). Trong bài: 群体强制遵从 — cả tập thể bị cưỡng ép phải tuân theo."
    ],
    "usage": "遵从 + 意愿／指示／教导／内心；强制遵从 (từ mở rộng *)",
    "collo": [
      "遵从意愿",
      "遵从指示",
      "遵从教导",
      "遵从内心"
    ],
    "ex_zh": "更重要的是，自觉拼搏与压榨加班压根儿是两码事——前者指向个体自由选择，后者指向群体强制遵从。",
    "ex_py": "Gèng zhòngyào de shì, zìjué pīnbó yǔ yāzhà jiābān yàgēnr shì liǎng mǎ shì — qiánzhě zhǐxiàng gètǐ zìyóu xuǎnzé, hòuzhě zhǐxiàng qúntǐ qiángzhì zūncóng.",
    "ex_vn": "Quan trọng hơn, tự nguyện dốc sức và bị ép làm thêm vốn là hai chuyện khác nhau — cái trước hướng tới lựa chọn tự do của cá nhân, cái sau là cả tập thể bị cưỡng ép phải tuân theo.",
    "exList": [
      {
        "zh": "更重要的是，自觉拼搏与压榨加班压根儿是两码事——前者指向个体自由选择，后者指向群体强制遵从。",
        "py": "Gèng zhòngyào de shì, zìjué pīnbó yǔ yāzhà jiābān yàgēnr shì liǎng mǎ shì — qiánzhě zhǐxiàng gètǐ zìyóu xuǎnzé, hòuzhě zhǐxiàng qúntǐ qiángzhì zūncóng.",
        "vn": "Quan trọng hơn, tự nguyện dốc sức và bị ép làm thêm vốn là hai chuyện khác nhau — cái trước hướng tới lựa chọn tự do của cá nhân, cái sau là cả tập thể bị cưỡng ép phải tuân theo."
      },
      {
        "zh": "老人在遗嘱里写明，后事要遵从简朴的原则，不要铺张浪费。",
        "py": "Lǎorén zài yízhǔ lǐ xiěmíng, hòushì yào zūncóng jiǎnpǔ de yuánzé, búyào pūzhāng làngfèi.",
        "vn": "Cụ ghi rõ trong di chúc: việc hậu sự phải theo nguyên tắc giản dị, đừng phô trương lãng phí."
      },
      {
        "zh": "在选择职业这件事上，我最终还是遵从了自己内心的声音。",
        "py": "Zài xuǎnzé zhíyè zhè jiàn shì shàng, wǒ zuìzhōng háishi zūncóng le zìjǐ nèixīn de shēngyīn.",
        "vn": "Trong chuyện chọn nghề, cuối cùng tôi vẫn nghe theo tiếng nói của trái tim mình."
      }
    ],
    "colloFull": [
      {
        "zh": "遵从教导",
        "py": "zūncóng jiàodǎo",
        "vn": "vâng theo lời dạy"
      },
      {
        "zh": "遵从上级的指示",
        "py": "zūncóng shàngjí de zhǐshì",
        "vn": "tuân theo chỉ thị của cấp trên"
      },
      {
        "zh": "遵从内心",
        "py": "zūncóng nèixīn",
        "vn": "làm theo trái tim"
      },
      {
        "zh": "强制遵从",
        "py": "qiángzhì zūncóng",
        "vn": "bị cưỡng ép tuân theo"
      }
    ],
    "patterns": [
      {
        "s": "遵从 + ý nguyện / chỉ thị / lời dạy",
        "m": "tuân theo (ý người, chỉ thị)"
      },
      {
        "s": "遵守 vs 遵从 vs 听从",
        "m": "遵守 + luật lệ; 遵从 + ý nguyện, chỉ thị; 听从 + lời khuyên (khẩu ngữ hơn)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bác sĩ dặn tôi phải làm theo y lệnh, uống thuốc đúng giờ.",
        "answer": "医生叮嘱我要遵从医嘱，按时吃药。",
        "answerPy": "Yīshēng dīngzhǔ wǒ yào zūncóng yīzhǔ, ànshí chī yào.",
        "note": "遵从医嘱 = làm theo y lệnh; 按时 = đúng giờ.",
        "pair": "遵从 + N"
      },
      {
        "promptLang": "vi",
        "prompt": "Lên đại học rồi, tôi không muốn chuyện gì cũng phải theo sắp đặt của bố mẹ nữa.",
        "answer": "上了大学以后，我不想什么事都遵从父母的安排了。",
        "answerPy": "Shàng le dàxué yǐhòu, wǒ bù xiǎng shénme shì dōu zūncóng fùmǔ de ānpái le.",
        "note": "什么事都 + V; 遵从……的安排; 不想……了 = không muốn … nữa.",
        "pair": "什么……都……"
      }
    ]
  },
  {
    "n": 38,
    "zh": "初创",
    "py": "chūchuàng",
    "pos": "Động từ",
    "vn": "mới thành lập, mới khởi nghiệp",
    "hv": "sơ sáng",
    "em": "🌱",
    "lesson": 1,
    "explain": [
      "Vừa mới thành lập (刚刚创立). Hay làm định ngữ: 初创公司 / 初创企业 = công ty khởi nghiệp, “startup”; 初创阶段 / 初创时期 = giai đoạn mới thành lập.",
      "Văn viết, ngôn ngữ kinh tế; ít khi làm vị ngữ đứng một mình. Gần nghĩa 创业 (lập nghiệp — hành động) và 新成立 (mới thành lập — khẩu ngữ hơn). Trong bài: 即便是一个初创公司 — dù là công ty mới lập (thiếu người, thiếu vốn) cũng không thể lấy đó làm cớ vắt kiệt nhân viên. Hán Việt “sơ sáng” không dùng; nói “khởi nghiệp”, “mới thành lập”."
    ],
    "usage": "初创公司／企业；初创阶段／时期；处于初创期 (từ mở rộng *)",
    "collo": [
      "初创公司",
      "初创企业",
      "初创阶段",
      "初创团队"
    ],
    "ex_zh": "即便是一个初创公司，“苦情发展”也并非文明社会的价值取向。",
    "ex_py": "Jíbiàn shì yí ge chūchuàng gōngsī, “kǔqíng fāzhǎn” yě bìngfēi wénmíng shèhuì de jiàzhí qǔxiàng.",
    "ex_vn": "Cho dù là một công ty mới khởi nghiệp, kiểu “phát triển bằng khổ cực” cũng không phải định hướng giá trị của một xã hội văn minh.",
    "exList": [
      {
        "zh": "即便是一个初创公司，“苦情发展”也并非文明社会的价值取向。",
        "py": "Jíbiàn shì yí ge chūchuàng gōngsī, “kǔqíng fāzhǎn” yě bìngfēi wénmíng shèhuì de jiàzhí qǔxiàng.",
        "vn": "Cho dù là một công ty mới khởi nghiệp, kiểu “phát triển bằng khổ cực” cũng không phải định hướng giá trị của một xã hội văn minh."
      },
      {
        "zh": "公司还处在初创阶段，资金紧张，每个人都得身兼数职。",
        "py": "Gōngsī hái chù zài chūchuàng jiēduàn, zījīn jǐnzhāng, měi ge rén dōu děi shēnjiān-shùzhí.",
        "vn": "Công ty vẫn đang ở giai đoạn mới thành lập, vốn eo hẹp, ai cũng phải kiêm nhiều việc."
      },
      {
        "zh": "毕业后他没去大公司，而是加入了一家做教育软件的初创企业。",
        "py": "Bìyè hòu tā méi qù dà gōngsī, érshì jiārù le yì jiā zuò jiàoyù ruǎnjiàn de chūchuàng qǐyè.",
        "vn": "Tốt nghiệp xong cậu ấy không vào công ty lớn mà gia nhập một doanh nghiệp khởi nghiệp làm phần mềm giáo dục."
      }
    ],
    "colloFull": [
      {
        "zh": "初创公司",
        "py": "chūchuàng gōngsī",
        "vn": "công ty khởi nghiệp"
      },
      {
        "zh": "初创企业",
        "py": "chūchuàng qǐyè",
        "vn": "doanh nghiệp mới thành lập"
      },
      {
        "zh": "初创阶段",
        "py": "chūchuàng jiēduàn",
        "vn": "giai đoạn mới thành lập"
      },
      {
        "zh": "初创团队",
        "py": "chūchuàng tuánduì",
        "vn": "đội ngũ sáng lập ban đầu"
      }
    ],
    "patterns": [
      {
        "s": "初创 + 公司／企业／阶段／团队",
        "m": "(công ty / giai đoạn / đội ngũ) mới thành lập"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Công ty khởi nghiệp lương tuy không cao, nhưng cơ hội học hỏi lại nhiều.",
        "answer": "初创公司的工资虽然不高，学习的机会却很多。",
        "answerPy": "Chūchuàng gōngsī de gōngzī suīrán bù gāo, xuéxí de jīhuì què hěn duō.",
        "note": "虽然……却……; 初创公司 = công ty khởi nghiệp.",
        "pair": "虽然……却……"
      },
      {
        "promptLang": "vi",
        "prompt": "Trong giai đoạn mới thành lập, làm thêm giờ là khó tránh, nhưng không thể kéo dài mãi như vậy.",
        "answer": "在初创阶段，加班在所难免，但不能一直这样下去。",
        "answerPy": "Zài chūchuàng jiēduàn, jiābān zàisuǒnánmiǎn, dàn bù néng yìzhí zhèyàng xiàqu.",
        "note": "在所难免 = khó tránh khỏi (HSK 6); V + 下去 = tiếp tục mãi.",
        "pair": "在所难免"
      }
    ]
  },
  {
    "n": 39,
    "zh": "苦情",
    "py": "kǔqíng",
    "pos": "Danh từ",
    "vn": "nỗi khổ; (định ngữ) bi luỵ, khổ tình",
    "hv": "khổ tình",
    "em": "😢",
    "lesson": 1,
    "explain": [
      "Cảm giác đau khổ, khó chịu (令人痛苦不适的感受). Ví dụ sách: 苦情戏 — phim / vở diễn bi luỵ, nhiều nước mắt (người Việt quen gọi “phim khổ tình”). Hay làm định ngữ: 苦情歌, 苦情故事, 走苦情路线 (đi theo lối bán thảm).",
      "Trong bài: “苦情发展” — kiểu phát triển dựa trên sự khổ cực, hy sinh (nhân viên chịu cực để công ty lớn lên); tác giả đặt trong ngoặc kép với ý mỉa. Từ Hán Việt “khổ tình” người Việt hiểu được (nhờ phim Trung Quốc), nhưng ngoài chuyện phim ảnh nên dịch “bi luỵ”, “bán thảm”, “phát triển bằng khổ cực”. Gần nghĩa: 煽情 (khơi gợi cảm xúc), 卖惨 (bán thảm — khẩu ngữ mạng)."
    ],
    "usage": "苦情戏；苦情歌；走苦情路线；“苦情发展” (từ mở rộng *)",
    "collo": [
      "苦情戏",
      "苦情歌",
      "苦情路线",
      "苦情发展"
    ],
    "ex_zh": "即便是一个初创公司，“苦情发展”也并非文明社会的价值取向。",
    "ex_py": "Jíbiàn shì yí ge chūchuàng gōngsī, “kǔqíng fāzhǎn” yě bìngfēi wénmíng shèhuì de jiàzhí qǔxiàng.",
    "ex_vn": "Dù là một công ty mới thành lập, “phát triển bằng khổ cực” cũng không phải định hướng giá trị của xã hội văn minh.",
    "exList": [
      {
        "zh": "即便是一个初创公司，“苦情发展”也并非文明社会的价值取向。",
        "py": "Jíbiàn shì yí ge chūchuàng gōngsī, “kǔqíng fāzhǎn” yě bìngfēi wénmíng shèhuì de jiàzhí qǔxiàng.",
        "vn": "Dù là một công ty mới thành lập, “phát triển bằng khổ cực” cũng không phải định hướng giá trị của xã hội văn minh."
      },
      {
        "zh": "这部电视剧是典型的苦情戏，女主角几乎每一集都在哭。",
        "py": "Zhè bù diànshìjù shì diǎnxíng de kǔqíngxì, nǚ zhǔjué jīhū měi yì jí dōu zài kū.",
        "vn": "Bộ phim truyền hình này là phim khổ tình điển hình, gần như tập nào nữ chính cũng khóc."
      },
      {
        "zh": "有的主播靠讲苦情故事博取同情，乍一看很感人，细想却漏洞百出。",
        "py": "Yǒude zhǔbō kào jiǎng kǔqíng gùshi bóqǔ tóngqíng, zhà yí kàn hěn gǎnrén, xì xiǎng què lòudòng-bǎichū.",
        "vn": "Có người livestream kể chuyện bi luỵ để câu sự thương cảm, thoạt nghe rất cảm động, nghĩ kỹ thì đầy lỗ hổng. (Ôn 乍一看 — 顶石 Bài 15)"
      }
    ],
    "colloFull": [
      {
        "zh": "苦情戏",
        "py": "kǔqíngxì",
        "vn": "phim khổ tình"
      },
      {
        "zh": "苦情歌",
        "py": "kǔqínggē",
        "vn": "bài hát bi luỵ"
      },
      {
        "zh": "走苦情路线",
        "py": "zǒu kǔqíng lùxiàn",
        "vn": "đi theo lối bán thảm"
      },
      {
        "zh": "“苦情发展”",
        "py": "“Kǔqíng fāzhǎn”",
        "vn": "phát triển bằng khổ cực"
      }
    ],
    "patterns": [
      {
        "s": "苦情 + 戏／歌／故事／路线",
        "m": "(phim, nhạc, chuyện) bi luỵ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mẹ tôi thích nhất là xem phim khổ tình, vừa xem vừa lau nước mắt.",
        "answer": "我妈妈最爱看苦情戏，一边看一边擦眼泪。",
        "answerPy": "Wǒ māma zuì ài kàn kǔqíngxì, yìbiān kàn yìbiān cā yǎnlèi.",
        "note": "一边……一边……; 苦情戏 = phim khổ tình.",
        "pair": "一边……一边……"
      },
      {
        "promptLang": "vi",
        "prompt": "Quảng cáo này đi theo lối bi luỵ, nhưng khán giả xem xong trái lại chẳng thấy cảm động.",
        "answer": "这个广告走苦情路线，可观众看了反倒不感动。",
        "answerPy": "Zhège guǎnggào zǒu kǔqíng lùxiàn, kě guānzhòng kàn le fǎndào bù gǎndòng.",
        "note": "Ôn 反倒 (顶石 Bài 1) = trái lại; 走……路线 = đi theo lối….",
        "pair": "反倒"
      }
    ]
  },
  {
    "n": 40,
    "zh": "取向",
    "py": "qǔxiàng",
    "pos": "Danh từ",
    "vn": "định hướng, xu hướng lựa chọn",
    "hv": "thủ hướng",
    "em": "🧭",
    "lesson": 1,
    "explain": [
      "Phương hướng được chọn; xu hướng (选取的方向；趋向): 价值取向 (định hướng giá trị), 审美取向 (thị hiếu thẩm mỹ). Tiếng Việt: “định hướng”, “xu hướng”, “thiên hướng”.",
      "词语搭配 của sách: 价值取向 / 性取向 (xu hướng tính dục) / 错误取向 / 人文主义取向 / 以……为取向 (lấy … làm định hướng). Văn viết, học thuật. Gần nghĩa: 导向 (sự định hướng — do bên ngoài dẫn dắt: 市场导向), 倾向 (khuynh hướng — nghiêng về phía nào). 取向 nhấn vào phía chủ thể tự chọn hướng đi."
    ],
    "usage": "价值取向；审美取向；以……为取向 (từ mở rộng *)",
    "collo": [
      "价值取向",
      "审美取向",
      "以……为取向",
      "错误取向"
    ],
    "ex_zh": "即便是一个初创公司，“苦情发展”也并非文明社会的价值取向。",
    "ex_py": "Jíbiàn shì yí ge chūchuàng gōngsī, “kǔqíng fāzhǎn” yě bìngfēi wénmíng shèhuì de jiàzhí qǔxiàng.",
    "ex_vn": "Ngay cả với một công ty mới thành lập, “phát triển bằng khổ cực” cũng không phải định hướng giá trị của một xã hội văn minh.",
    "exList": [
      {
        "zh": "即便是一个初创公司，“苦情发展”也并非文明社会的价值取向。",
        "py": "Jíbiàn shì yí ge chūchuàng gōngsī, “kǔqíng fāzhǎn” yě bìngfēi wénmíng shèhuì de jiàzhí qǔxiàng.",
        "vn": "Ngay cả với một công ty mới thành lập, “phát triển bằng khổ cực” cũng không phải định hướng giá trị của một xã hội văn minh."
      },
      {
        "zh": "以结果为取向的评价考核方式，导致了急功近利的行为。",
        "py": "Yǐ jiéguǒ wèi qǔxiàng de píngjià kǎohé fāngshì, dǎozhì le jígōng-jìnlì de xíngwéi.",
        "vn": "Cách đánh giá, sát hạch lấy kết quả làm định hướng đã dẫn tới lối hành xử nóng vội chạy theo cái lợi trước mắt."
      },
      {
        "zh": "俗话说文如其人，一部优秀的小说蕴含着作者的价值观念，同时还在一定程度上折射了社会的价值取向。",
        "py": "Súhuà shuō wénrúqírén, yí bù yōuxiù de xiǎoshuō yùnhán zhe zuòzhě de jiàzhí guānniàn, tóngshí hái zài yídìng chéngdù shàng zhéshè le shèhuì de jiàzhí qǔxiàng.",
        "vn": "Tục ngữ có câu “văn là người”: một cuốn tiểu thuyết hay chứa đựng quan niệm giá trị của tác giả, đồng thời ở mức độ nào đó còn phản chiếu định hướng giá trị của xã hội."
      }
    ],
    "colloFull": [
      {
        "zh": "价值取向",
        "py": "jiàzhí qǔxiàng",
        "vn": "định hướng giá trị"
      },
      {
        "zh": "审美取向",
        "py": "shěnměi qǔxiàng",
        "vn": "thị hiếu thẩm mỹ"
      },
      {
        "zh": "错误取向",
        "py": "cuòwù qǔxiàng",
        "vn": "định hướng sai lầm"
      },
      {
        "zh": "人文主义取向",
        "py": "rénwén zhǔyì qǔxiàng",
        "vn": "định hướng nhân văn"
      },
      {
        "zh": "以结果为取向",
        "py": "yǐ jiéguǒ wèi qǔxiàng",
        "vn": "lấy kết quả làm định hướng"
      }
    ],
    "patterns": [
      {
        "s": "以 + N + 为取向",
        "m": "lấy N làm định hướng"
      },
      {
        "s": "取向 vs 导向 vs 倾向",
        "m": "取向: chủ thể tự chọn hướng; 导向: được dẫn hướng; 倾向: nghiêng về"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Định hướng giá trị của người trẻ ngày nay đa dạng hơn thế hệ trước nhiều.",
        "answer": "如今年轻人的价值取向比上一代人多元得多。",
        "answerPy": "Rújīn niánqīngrén de jiàzhí qǔxiàng bǐ shàng yí dài rén duōyuán de duō.",
        "note": "比……多元得多 = đa dạng hơn nhiều; 如今 = ngày nay (văn viết).",
        "pair": "比……得多"
      },
      {
        "promptLang": "vi",
        "prompt": "Một ngôi trường lấy điểm số làm định hướng thì khó đào tạo ra học sinh có óc sáng tạo.",
        "answer": "以分数为取向的学校，很难培养出有创造力的学生。",
        "answerPy": "Yǐ fēnshù wèi qǔxiàng de xuéxiào, hěn nán péiyǎng chū yǒu chuàngzàolì de xuésheng.",
        "note": "以……为取向 + 的 + N làm định ngữ; 培养出 = đào tạo ra.",
        "pair": "以……为取向"
      }
    ]
  },
  {
    "n": 41,
    "zh": "工时",
    "py": "gōngshí",
    "pos": "Danh từ",
    "vn": "giờ công, giờ làm",
    "hv": "công thời",
    "em": "⏱️",
    "lesson": 1,
    "explain": [
      "Đơn vị tính lượng lao động: một công nhân làm một giờ là một 工时 (工人工作一小时为一个工时，是工业上计算工人劳动量的时间单位). Tiếng Việt: “giờ công”. Nghĩa rộng: thời giờ làm việc nói chung (工时制度 = chế độ giờ làm).",
      "Trong bài: 工时协商机制 — cơ chế thương lượng giờ làm giữa doanh nghiệp và người lao động. Hay đi: 标准工时 (giờ làm tiêu chuẩn), 延长工时 (kéo dài giờ làm), 工时制度, 计算工时. Hán Việt “công thời” không dùng; dịch “giờ công”, “giờ làm”."
    ],
    "usage": "标准工时；延长工时；工时制度；工时协商机制 (từ mở rộng *)",
    "collo": [
      "标准工时",
      "延长工时",
      "工时制度",
      "计算工时"
    ],
    "ex_zh": "2018年的全国两会上，工会界委员就曾呼吁，要遏制过度加班现象，在企业层面建立健全工时协商机制等。",
    "ex_py": "2018 nián de quánguó Liǎnghuì shàng, gōnghuìjiè wěiyuán jiù céng hūyù, yào èzhì guòdù jiābān xiànxiàng, zài qǐyè céngmiàn jiànlì jiànquán gōngshí xiéshāng jīzhì děng.",
    "ex_vn": "Tại kỳ “Lưỡng hội” toàn quốc năm 2018, các uỷ viên giới công đoàn từng kêu gọi kiềm chế hiện tượng làm thêm quá mức, xây dựng và kiện toàn cơ chế thương lượng giờ làm ở cấp doanh nghiệp…",
    "exList": [
      {
        "zh": "2018年的全国两会上，工会界委员就曾呼吁，要遏制过度加班现象，在企业层面建立健全工时协商机制等。",
        "py": "2018 nián de quánguó Liǎnghuì shàng, gōnghuìjiè wěiyuán jiù céng hūyù, yào èzhì guòdù jiābān xiànxiàng, zài qǐyè céngmiàn jiànlì jiànquán gōngshí xiéshāng jīzhì děng.",
        "vn": "Tại kỳ “Lưỡng hội” toàn quốc năm 2018, các uỷ viên giới công đoàn từng kêu gọi kiềm chế hiện tượng làm thêm quá mức, xây dựng và kiện toàn cơ chế thương lượng giờ làm ở cấp doanh nghiệp…"
      },
      {
        "zh": "这批货一共用了三百个工时才完成，成本比预计的高。",
        "py": "Zhè pī huò yígòng yòng le sānbǎi ge gōngshí cái wánchéng, chéngběn bǐ yùjì de gāo.",
        "vn": "Lô hàng này mất tổng cộng ba trăm giờ công mới xong, chi phí cao hơn dự tính."
      },
      {
        "zh": "工厂为了赶订单随意延长工时，引起了工人们的不满。",
        "py": "Gōngchǎng wèile gǎn dìngdān suíyì yáncháng gōngshí, yǐnqǐ le gōngrénmen de bùmǎn.",
        "vn": "Nhà máy tuỳ tiện kéo dài giờ làm để chạy đơn hàng, khiến công nhân bất bình."
      }
    ],
    "colloFull": [
      {
        "zh": "标准工时",
        "py": "biāozhǔn gōngshí",
        "vn": "giờ làm tiêu chuẩn"
      },
      {
        "zh": "延长工时",
        "py": "yáncháng gōngshí",
        "vn": "kéo dài giờ làm"
      },
      {
        "zh": "工时制度",
        "py": "gōngshí zhìdù",
        "vn": "chế độ giờ làm"
      },
      {
        "zh": "工时协商机制",
        "py": "gōngshí xiéshāng jīzhì",
        "vn": "cơ chế thương lượng giờ làm"
      }
    ],
    "patterns": [
      {
        "s": "số + 个工时",
        "m": "bao nhiêu giờ công"
      },
      {
        "s": "延长／缩短 + 工时",
        "m": "kéo dài / rút ngắn giờ làm"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Theo quy định của công ty, giờ làm mỗi tuần không được vượt quá bốn mươi tiếng.",
        "answer": "按照公司的规定，每周的工时不得超过四十小时。",
        "answerPy": "Ànzhào gōngsī de guīdìng, měi zhōu de gōngshí bùdé chāoguò sìshí xiǎoshí.",
        "note": "不得 = không được (văn bản quy định); 超过 = vượt quá.",
        "pair": "不得"
      },
      {
        "promptLang": "vi",
        "prompt": "Muốn tính lương chính xác thì phải ghi lại giờ công của từng người.",
        "answer": "要想准确计算工资，就得把每个人的工时记录下来。",
        "answerPy": "Yào xiǎng zhǔnquè jìsuàn gōngzī, jiù děi bǎ měi ge rén de gōngshí jìlù xiàlai.",
        "note": "要想……就得……; 把……记录下来 = ghi lại.",
        "pair": "把……V下来"
      }
    ]
  },
  {
    "n": 42,
    "zh": "定额",
    "py": "dìng'é",
    "pos": "Danh từ",
    "vn": "định mức, chỉ tiêu",
    "hv": "định ngạch",
    "em": "📊",
    "lesson": 1,
    "explain": [
      "Số lượng được quy định (规定的数量): 提前完成生产定额 — hoàn thành định mức sản xuất trước thời hạn. Tiếng Việt: “định mức”, “chỉ tiêu”.",
      "Trong bài: 企业层面的劳动定额 — định mức lao động ở cấp doanh nghiệp (mỗi người một ngày làm bao nhiêu là hợp lý), để không ai bị giao việc vô hạn. Hay đi: 劳动定额, 生产定额, 完成／超额完成定额, 定额管理. BẪY Hán Việt: không nói “định ngạch” mà nói “định mức”; đừng lẫn với 足额 (đủ số — từ của bài) và 名额 (suất, chỉ tiêu người)."
    ],
    "usage": "劳动定额；生产定额；完成／超额完成定额；定额管理 (từ mở rộng *)",
    "collo": [
      "劳动定额",
      "生产定额",
      "完成定额",
      "定额管理"
    ],
    "ex_zh": "当务之急，不让“996工作制”成为职场明规则，除了建立健全工时协商机制等高阶要求之外，最迫切的，恐怕还是企业层面的劳动定额和法律层面的过劳立法。",
    "ex_py": "Dāngwùzhījí, bú ràng “996 gōngzuòzhì” chéngwéi zhíchǎng míngguīzé, chúle jiànlì jiànquán gōngshí xiéshāng jīzhì děng gāojiē yāoqiú zhīwài, zuì pòqiè de, kǒngpà háishi qǐyè céngmiàn de láodòng dìng'é hé fǎlǜ céngmiàn de guòláo lìfǎ.",
    "ex_vn": "Việc cấp bách trước mắt — không để “chế độ 996” thành luật lệ công khai nơi công sở — ngoài những yêu cầu cao hơn như xây dựng, kiện toàn cơ chế thương lượng giờ làm, thì gấp nhất có lẽ vẫn là định mức lao động ở cấp doanh nghiệp và luật chống làm việc quá sức ở cấp pháp luật.",
    "exList": [
      {
        "zh": "当务之急，不让“996工作制”成为职场明规则，除了建立健全工时协商机制等高阶要求之外，最迫切的，恐怕还是企业层面的劳动定额和法律层面的过劳立法。",
        "py": "Dāngwùzhījí, bú ràng “996 gōngzuòzhì” chéngwéi zhíchǎng míngguīzé, chúle jiànlì jiànquán gōngshí xiéshāng jīzhì děng gāojiē yāoqiú zhīwài, zuì pòqiè de, kǒngpà háishi qǐyè céngmiàn de láodòng dìng'é hé fǎlǜ céngmiàn de guòláo lìfǎ.",
        "vn": "Việc cấp bách trước mắt — không để “chế độ 996” thành luật lệ công khai nơi công sở — ngoài những yêu cầu cao hơn như xây dựng, kiện toàn cơ chế thương lượng giờ làm, thì gấp nhất có lẽ vẫn là định mức lao động ở cấp doanh nghiệp và luật chống làm việc quá sức ở cấp pháp luật."
      },
      {
        "zh": "车间实行定额管理，每人每天的工作量都写得清清楚楚。",
        "py": "Chējiān shíxíng dìng'é guǎnlǐ, měi rén měitiān de gōngzuòliàng dōu xiě de qīngqīng-chǔchǔ.",
        "vn": "Phân xưởng quản lý theo định mức, khối lượng việc mỗi người mỗi ngày đều ghi rõ ràng."
      },
      {
        "zh": "定额定得太高，工人们不加班就根本完不成。",
        "py": "Dìng'é dìng de tài gāo, gōngrénmen bù jiābān jiù gēnběn wán bu chéng.",
        "vn": "Định mức đặt ra quá cao, công nhân không làm thêm giờ thì căn bản không hoàn thành nổi."
      }
    ],
    "colloFull": [
      {
        "zh": "劳动定额",
        "py": "láodòng dìng'é",
        "vn": "định mức lao động"
      },
      {
        "zh": "提前完成生产定额",
        "py": "tíqián wánchéng shēngchǎn dìng'é",
        "vn": "hoàn thành định mức sản xuất trước hạn"
      },
      {
        "zh": "超额完成定额",
        "py": "chāo'é wánchéng dìng'é",
        "vn": "hoàn thành vượt định mức"
      },
      {
        "zh": "定额管理",
        "py": "dìng'é guǎnlǐ",
        "vn": "quản lý theo định mức"
      }
    ],
    "patterns": [
      {
        "s": "完成／超额完成 + 定额",
        "m": "hoàn thành / vượt định mức"
      },
      {
        "s": "定额 / 足额 / 名额",
        "m": "định mức / đủ số / suất (người)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tháng này cả tổ đã hoàn thành định mức sản xuất sớm một tuần.",
        "answer": "这个月全组提前一个星期完成了生产定额。",
        "answerPy": "Zhège yuè quán zǔ tíqián yí ge xīngqī wánchéng le shēngchǎn dìng'é.",
        "note": "提前 + thời lượng + V = làm trước bao lâu.",
        "pair": "提前……完成"
      },
      {
        "promptLang": "vi",
        "prompt": "Định mức hợp lý vừa bảo đảm hiệu suất, vừa bảo vệ được sức khoẻ người lao động.",
        "answer": "合理的劳动定额既能保证效率，又能保护劳动者的健康。",
        "answerPy": "Hélǐ de láodòng dìng'é jì néng bǎozhèng xiàolǜ, yòu néng bǎohù láodòngzhě de jiànkāng.",
        "note": "既……又…… (HSK 4–5).",
        "pair": "既……又……"
      }
    ]
  },
  {
    "n": 43,
    "zh": "体制",
    "py": "tǐzhì",
    "pos": "Danh từ",
    "vn": "thể chế, hệ thống tổ chức",
    "hv": "thể chế",
    "em": "🏛️",
    "lesson": 1,
    "explain": [
      "Chế độ tổ chức của nhà nước, cơ quan nhà nước, doanh nghiệp, đơn vị sự nghiệp… (国家、国家机关、企业、事业单位等的组织制度). Tiếng Việt: “thể chế”, “hệ thống tổ chức”.",
      "Hay đi: 教育体制 (đã gặp ở 顶石 Bài 1: 应试教育的体制), 管理体制, 经济体制, 体制改革, 体制内 (khu vực nhà nước, trong biên chế — khẩu ngữ: 进体制内). Phân biệt: 体制 = cách tổ chức cả hệ thống (cái khung); 机制 = cách các bộ phận vận hành, tác động lẫn nhau (bánh răng); 制度 = các quy định cụ thể. Bài khoá ghép 体制机制 — cả khung tổ chức lẫn cơ chế vận hành."
    ],
    "usage": "教育／管理／经济 + 体制；体制改革；体制机制；体制内／体制外",
    "collo": [
      "教育体制",
      "管理体制",
      "体制改革",
      "体制内"
    ],
    "ex_zh": "总之，人不是定好闹钟的机器，享受生活与享受工作，是须有体制机制保障的美好生活刚需。",
    "ex_py": "Zǒngzhī, rén bú shì dìnghǎo nàozhōng de jīqì, xiǎngshòu shēnghuó yǔ xiǎngshòu gōngzuò, shì xū yǒu tǐzhì jīzhì bǎozhàng de měihǎo shēnghuó gāngxū.",
    "ex_vn": "Tóm lại, con người không phải cỗ máy đã hẹn sẵn đồng hồ báo thức; tận hưởng cuộc sống và tận hưởng công việc là nhu cầu thiết yếu của một cuộc sống tốt đẹp, cần được thể chế và cơ chế bảo đảm.",
    "exList": [
      {
        "zh": "总之，人不是定好闹钟的机器，享受生活与享受工作，是须有体制机制保障的美好生活刚需。",
        "py": "Zǒngzhī, rén bú shì dìnghǎo nàozhōng de jīqì, xiǎngshòu shēnghuó yǔ xiǎngshòu gōngzuò, shì xū yǒu tǐzhì jīzhì bǎozhàng de měihǎo shēnghuó gāngxū.",
        "vn": "Tóm lại, con người không phải cỗ máy đã hẹn sẵn đồng hồ báo thức; tận hưởng cuộc sống và tận hưởng công việc là nhu cầu thiết yếu của một cuộc sống tốt đẹp, cần được thể chế và cơ chế bảo đảm."
      },
      {
        "zh": "管理体制不改革，再好的政策也很难落到实处。",
        "py": "Guǎnlǐ tǐzhì bù gǎigé, zài hǎo de zhèngcè yě hěn nán luòdào shíchù.",
        "vn": "Không cải cách thể chế quản lý thì chính sách hay đến mấy cũng khó đi vào thực tế."
      },
      {
        "zh": "毕业时，不少人纠结是进体制内求稳定，还是去企业闯一闯。",
        "py": "Bìyè shí, bùshǎo rén jiūjié shì jìn tǐzhìnèi qiú wěndìng, háishi qù qǐyè chuǎng yi chuǎng.",
        "vn": "Lúc tốt nghiệp, không ít người phân vân nên vào khu vực nhà nước để cầu ổn định hay ra doanh nghiệp thử sức một phen."
      }
    ],
    "colloFull": [
      {
        "zh": "教育体制",
        "py": "jiàoyù tǐzhì",
        "vn": "thể chế giáo dục"
      },
      {
        "zh": "管理体制",
        "py": "guǎnlǐ tǐzhì",
        "vn": "thể chế quản lý"
      },
      {
        "zh": "体制改革",
        "py": "tǐzhì gǎigé",
        "vn": "cải cách thể chế"
      },
      {
        "zh": "进体制内",
        "py": "jìn tǐzhìnèi",
        "vn": "vào làm trong khu vực nhà nước"
      },
      {
        "zh": "体制机制保障",
        "py": "tǐzhì jīzhì bǎozhàng",
        "vn": "sự bảo đảm của thể chế, cơ chế"
      }
    ],
    "patterns": [
      {
        "s": "体制 / 机制 / 制度",
        "m": "khung tổ chức / cơ chế vận hành / quy định cụ thể"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Có người cho rằng gốc rễ của vấn đề không nằm ở con người mà nằm ở thể chế.",
        "answer": "有人认为，问题的症结并非在于人，而在于体制。",
        "answerPy": "Yǒurén rènwéi, wèntí de zhēngjié bìngfēi zàiyú rén, ér zàiyú tǐzhì.",
        "note": "Ôn 并非……而是…… (顶石 Bài 8), ở đây là biến thể 并非在于……而在于……; 症结 cũng là từ của bài.",
        "pair": "并非……而……"
      },
      {
        "promptLang": "vi",
        "prompt": "Cải cách thể chế giáo dục phải làm từng bước, không thể nóng vội.",
        "answer": "教育体制改革要一步一步来，不能操之过急。",
        "answerPy": "Jiàoyù tǐzhì gǎigé yào yí bù yí bù lái, bù néng cāozhī-guòjí.",
        "note": "操之过急 = nóng vội; có thể ôn thêm 一蹴而就 (顶石 Bài 8): 不可能一蹴而就.",
        "pair": "一步一步来"
      }
    ]
  },
  {
    "n": 44,
    "zh": "机制",
    "py": "jīzhì",
    "pos": "Danh từ",
    "vn": "cơ chế (nói chung)",
    "hv": "cơ chế",
    "em": "⚙️",
    "lesson": 1,
    "explain": [
      "Sách in 机制 hai lần trong 生词表; mục này mang nghĩa RỘNG: chỉ chung quá trình và cách thức các bộ phận của một hệ thống tác động lẫn nhau (泛指一个工作系统的组织或部分之间相互作用的过程和方式): 市场机制 (cơ chế thị trường). Mục 10 nghiêng về cơ chế làm việc cụ thể trong một tổ chức (分配机制, 奖惩机制, KPI倒逼机制).",
      "Trong bài: 体制机制保障 — vừa có thể chế (khung) vừa có cơ chế (cách vận hành) bảo đảm. Hay đi: 市场机制, 竞争机制, 激励机制, 长效机制 (cơ chế lâu dài), 建立／健全／完善……机制. “Cơ chế” trùng khít Hán Việt nên dễ dùng; chỉ cần nhớ nó khác 体制 (khung tổ chức) và 制度 (quy định cụ thể)."
    ],
    "usage": "市场机制；竞争机制；激励机制；建立健全……机制；体制机制",
    "collo": [
      "市场机制",
      "竞争机制",
      "激励机制",
      "长效机制"
    ],
    "ex_zh": "总之，人不是定好闹钟的机器，享受生活与享受工作，是须有体制机制保障的美好生活刚需。",
    "ex_py": "Zǒngzhī, rén bú shì dìnghǎo nàozhōng de jīqì, xiǎngshòu shēnghuó yǔ xiǎngshòu gōngzuò, shì xū yǒu tǐzhì jīzhì bǎozhàng de měihǎo shēnghuó gāngxū.",
    "ex_vn": "Tóm lại, con người không phải cỗ máy đã hẹn giờ sẵn; được tận hưởng cuộc sống lẫn công việc là nhu cầu thiết yếu của cuộc sống tốt đẹp, cần được thể chế và cơ chế bảo đảm.",
    "exList": [
      {
        "zh": "总之，人不是定好闹钟的机器，享受生活与享受工作，是须有体制机制保障的美好生活刚需。",
        "py": "Zǒngzhī, rén bú shì dìnghǎo nàozhōng de jīqì, xiǎngshòu shēnghuó yǔ xiǎngshòu gōngzuò, shì xū yǒu tǐzhì jīzhì bǎozhàng de měihǎo shēnghuó gāngxū.",
        "vn": "Tóm lại, con người không phải cỗ máy đã hẹn giờ sẵn; được tận hưởng cuộc sống lẫn công việc là nhu cầu thiết yếu của cuộc sống tốt đẹp, cần được thể chế và cơ chế bảo đảm."
      },
      {
        "zh": "价格的涨落主要由市场机制来调节，供大于求时自然会降价。",
        "py": "Jiàgé de zhǎngluò zhǔyào yóu shìchǎng jīzhì lái tiáojié, gōng dà yú qiú shí zìrán huì jiàngjià.",
        "vn": "Giá cả lên xuống chủ yếu do cơ chế thị trường điều tiết; cung vượt cầu thì tự khắc giảm giá."
      },
      {
        "zh": "公司引入了竞争机制以后，员工的积极性一下子提高了。",
        "py": "Gōngsī yǐnrù le jìngzhēng jīzhì yǐhòu, yuángōng de jījíxìng yíxiàzi tígāo le.",
        "vn": "Từ khi công ty đưa vào cơ chế cạnh tranh, tính tích cực của nhân viên lập tức tăng lên."
      }
    ],
    "colloFull": [
      {
        "zh": "市场机制",
        "py": "shìchǎng jīzhì",
        "vn": "cơ chế thị trường"
      },
      {
        "zh": "竞争机制",
        "py": "jìngzhēng jīzhì",
        "vn": "cơ chế cạnh tranh"
      },
      {
        "zh": "激励机制",
        "py": "jīlì jīzhì",
        "vn": "cơ chế khuyến khích"
      },
      {
        "zh": "建立长效机制",
        "py": "jiànlì chángxiào jīzhì",
        "vn": "xây dựng cơ chế lâu dài"
      }
    ],
    "patterns": [
      {
        "s": "建立／健全／完善 + ……机制",
        "m": "xây dựng / kiện toàn / hoàn thiện cơ chế …"
      },
      {
        "s": "体制机制",
        "m": "thể chế và cơ chế (cụm hay gặp trong văn bản)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Muốn giữ chân nhân tài thì phải xây dựng một cơ chế khuyến khích hợp lý.",
        "answer": "要想留住人才，就必须建立合理的激励机制。",
        "answerPy": "Yào xiǎng liúzhù réncái, jiù bìxū jiànlì hélǐ de jīlì jīzhì.",
        "note": "要想……就必须……; 留住 = giữ chân.",
        "pair": "要想……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Một khi cơ chế cạnh tranh không công bằng, người chăm chỉ thật thà trái lại sẽ chịu thiệt.",
        "answer": "一旦竞争机制不公平，踏实肯干的人反而会吃亏。",
        "answerPy": "Yídàn jìngzhēng jīzhì bù gōngpíng, tāshi kěn gàn de rén fǎn'ér huì chīkuī.",
        "note": "一旦 = một khi (HSK 5); 反而 = trái lại; 吃亏 = chịu thiệt.",
        "pair": "一旦"
      }
    ]
  },
  {
    "n": 45,
    "zh": "刚需",
    "py": "gāngxū",
    "pos": "Danh từ",
    "vn": "nhu cầu thiết yếu, thứ không thể thiếu",
    "hv": "cương nhu",
    "em": "🏠",
    "lesson": 1,
    "explain": [
      "Viết tắt của 刚性需求 (nhu cầu “cứng”, không co giãn): thứ bắt buộc phải có, điều kiện cần (必需品，必要的条件). Tiếng Việt: “nhu cầu thiết yếu”, “nhu cầu thực”, “thứ không thể thiếu”.",
      "Từ mới của thời kinh tế thị trường, gặp nhiều nhất trong chuyện mua nhà — 词语搭配 của sách: 刚需买家 (người mua để ở thật), 刚需楼盘, 刚需价, 刚需供应. Nghĩa mở rộng như trong bài: 享受生活与享受工作……是美好生活刚需 — điều kiện thiết yếu của một cuộc sống tốt. Khẩu ngữ mạng còn nói ……是我的刚需 (… là thứ tôi không thể thiếu). Hán Việt “cương nhu” không dùng."
    ],
    "usage": "刚需买家；刚需楼盘／住宅；……是刚需 (từ mở rộng *)",
    "collo": [
      "刚需买家",
      "刚需楼盘",
      "刚需价",
      "刚需供应"
    ],
    "ex_zh": "总之，人不是定好闹钟的机器，享受生活与享受工作，是须有体制机制保障的美好生活刚需。",
    "ex_py": "Zǒngzhī, rén bú shì dìnghǎo nàozhōng de jīqì, xiǎngshòu shēnghuó yǔ xiǎngshòu gōngzuò, shì xū yǒu tǐzhì jīzhì bǎozhàng de měihǎo shēnghuó gāngxū.",
    "ex_vn": "Tóm lại, con người không phải cỗ máy cài sẵn đồng hồ báo thức; tận hưởng cuộc sống và tận hưởng công việc là nhu cầu thiết yếu của một cuộc sống tốt đẹp, cần có thể chế và cơ chế bảo đảm.",
    "exList": [
      {
        "zh": "总之，人不是定好闹钟的机器，享受生活与享受工作，是须有体制机制保障的美好生活刚需。",
        "py": "Zǒngzhī, rén bú shì dìnghǎo nàozhōng de jīqì, xiǎngshòu shēnghuó yǔ xiǎngshòu gōngzuò, shì xū yǒu tǐzhì jīzhì bǎozhàng de měihǎo shēnghuó gāngxū.",
        "vn": "Tóm lại, con người không phải cỗ máy cài sẵn đồng hồ báo thức; tận hưởng cuộc sống và tận hưởng công việc là nhu cầu thiết yếu của một cuộc sống tốt đẹp, cần có thể chế và cơ chế bảo đảm."
      },
      {
        "zh": "问题的关键是，水电是刚需，无论涨价与否，百姓不能不用。",
        "py": "Wèntí de guānjiàn shì, shuǐdiàn shì gāngxū, wúlùn zhǎngjià yǔfǒu, bǎixìng bù néng búyòng.",
        "vn": "Vấn đề then chốt là điện nước là nhu cầu thiết yếu, tăng giá hay không thì người dân cũng không thể không dùng."
      },
      {
        "zh": "80平方米的刚需住宅性价比合适，在住房市场上特别受年轻人欢迎。",
        "py": "80 píngfāngmǐ de gāngxū zhùzhái xìngjiàbǐ héshì, zài zhùfáng shìchǎng shàng tèbié shòu niánqīngrén huānyíng.",
        "vn": "Căn hộ 80 mét vuông dành cho người mua để ở có giá hợp lý so với chất lượng, trên thị trường nhà ở rất được người trẻ ưa chuộng."
      }
    ],
    "colloFull": [
      {
        "zh": "刚需买家",
        "py": "gāngxū mǎijiā",
        "vn": "người mua có nhu cầu thực"
      },
      {
        "zh": "刚需楼盘",
        "py": "gāngxū lóupán",
        "vn": "dự án nhà ở cho người mua để ở"
      },
      {
        "zh": "刚需价",
        "py": "gāngxū jià",
        "vn": "mức giá cho nhu cầu thực"
      },
      {
        "zh": "刚需供应",
        "py": "gāngxū gōngyìng",
        "vn": "nguồn cung cho nhu cầu thiết yếu"
      },
      {
        "zh": "美好生活刚需",
        "py": "měihǎo shēnghuó gāngxū",
        "vn": "nhu cầu thiết yếu của cuộc sống tốt đẹp"
      }
    ],
    "patterns": [
      {
        "s": "N + 是刚需",
        "m": "N là thứ thiết yếu, bắt buộc phải có"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Với dân công sở, một chiếc máy tính tốt là thứ không thể thiếu.",
        "answer": "对上班族来说，一台好电脑是刚需。",
        "answerPy": "Duì shàngbānzú láishuō, yì tái hǎo diànnǎo shì gāngxū.",
        "note": "对……来说 = với…; 上班族 = dân công sở.",
        "pair": "对……来说"
      },
      {
        "promptLang": "vi",
        "prompt": "Giá nhà cứ tăng mãi, người mua để ở thật ngày càng không mua nổi nhà.",
        "answer": "房价一直往上涨，刚需买家越来越买不起房了。",
        "answerPy": "Fángjià yìzhí wǎng shàng zhǎng, gāngxū mǎijiā yuèláiyuè mǎi bu qǐ fáng le.",
        "note": "越来越 + V不起; 买不起 = không đủ tiền mua.",
        "pair": "越来越……"
      }
    ]
  }
];

var dialogData = [
  {
    "scene": "课文1 · 职场996 · Nguồn: 光明网, bài 《莫让“996工作制”成了职场明规则》 (6/4/2019, có cải biên)",
    "preQuiz": [
      {
        "q": "“996”是指什么？",
        "opts": [
          "每天工作9个小时，每周工作6天",
          "每天上午9点工作到晚上9点，每周工作6天",
          "每周一共工作96个小时"
        ],
        "ans": 1
      },
      {
        "q": "有人发起“996.ICU”项目，目的是什么？",
        "opts": [
          "宣传知名互联网公司",
          "抵制互联网公司超时工作",
          "招聘更多的程序员"
        ],
        "ans": 1
      },
      {
        "q": "文中说，有的公司要求员工每月加班多长时间？",
        "opts": [
          "48小时",
          "100小时",
          "996小时"
        ],
        "ans": 1
      },
      {
        "q": "去年底在微信朋友圈受到关注的是什么？",
        "opts": [
          "一种名叫“熬夜险”的保险产品",
          "一部关于程序员的电影",
          "一份新的劳动法"
        ],
        "ans": 0
      },
      {
        "q": "2018年全国两会上，工会界委员呼吁什么？",
        "opts": [
          "取消所有的加班费",
          "遏制过度加班现象，建立健全工时协商机制",
          "在全国实行“996工作制”"
        ],
        "ans": 1
      },
      {
        "q": "面对员工的爆料和申诉，涉事企业负责人的策略不包括哪一项？",
        "opts": [
          "矢口否认",
          "认为这是家务事",
          "主动道歉并立即改正"
        ],
        "ans": 2
      },
      {
        "q": "根据全国总工会的调查，拿到足额加班费或得到调休的职工占多少？",
        "opts": [
          "21.6%",
          "44%",
          "35.1%"
        ],
        "ans": 1
      },
      {
        "q": "《中国城市白领健康白皮书》显示，处于亚健康状态的白领占多少？",
        "opts": [
          "76%",
          "95.7%",
          "44%"
        ],
        "ans": 0
      },
      {
        "q": "2017年中国人每天平均休闲时间是多少？",
        "opts": [
          "2.27小时",
          "4.54小时",
          "8小时"
        ],
        "ans": 0
      },
      {
        "q": "作者认为“996工作制”日益蔓延的两个症结是什么？",
        "opts": [
          "工资太低和工作太多",
          "法律责任的缺位和文化价值的错位",
          "年轻人太拼和公司太少"
        ],
        "ans": 1
      },
      {
        "q": "关于《工伤保险条例》，下列哪项符合原文？",
        "opts": [
          "规定的7种工伤不包含“过劳死”",
          "把所有“过劳死”都视同工伤",
          "规定每周工作不能超过48小时"
        ],
        "ans": 0
      },
      {
        "q": "作者怎么看“自觉拼搏”和“压榨加班”？",
        "opts": [
          "两者其实是一回事",
          "两者压根儿是两码事",
          "压榨加班比自觉拼搏更有价值"
        ],
        "ans": 1
      },
      {
        "q": "作者认为当务之急，最迫切的是什么？",
        "opts": [
          "鼓励员工更加拼搏",
          "企业层面的劳动定额和法律层面的过劳立法",
          "让所有公司都变成初创公司"
        ],
        "ans": 1
      }
    ],
    "lines": [
      {
        "sp": 0,
        "zh": "最近，有人在知名代码托管平台上发起了一个名为“996.ICU”的项目，以此抵制互联网公司超时工作。",
        "py": "Zuìjìn, yǒurén zài zhīmíng dàimǎ tuōguǎn píngtái shàng fāqǐ le yí ge míng wéi “996.ICU” de xiàngmù, yǐ cǐ dǐzhì hùliánwǎng gōngsī chāoshí gōngzuò.",
        "vn": "Gần đây, có người khởi xướng trên một nền tảng lưu trữ mã nguồn nổi tiếng một dự án mang tên “996.ICU”, nhằm phản đối việc các công ty Internet bắt nhân viên làm quá giờ."
      },
      {
        "sp": 0,
        "zh": "此举得到大批程序员响应。“一石激起千层浪”，有关加班，超时，过劳的抱怨瞬间引起年轻打工一族的共鸣。",
        "py": "Cǐ jǔ dédào dàpī chéngxùyuán xiǎngyìng. “Yì shí jī qǐ qiān céng làng”, yǒuguān jiābān, chāoshí, guòláo de bàoyuàn shùnjiān yǐnqǐ niánqīng dǎgōng yì zú de gòngmíng.",
        "vn": "Động thái này được đông đảo lập trình viên hưởng ứng. “Một hòn đá khuấy lên nghìn lớp sóng” — những lời than phiền về tăng ca, làm quá giờ, làm việc kiệt sức lập tức chạm đến nỗi lòng của giới trẻ đi làm thuê."
      },
      {
        "sp": 0,
        "zh": "所谓“996”，是指每天上午9点工作到晚上9点，每周工作6天；而“996.ICU”，意为“工作996，生病ICU”。",
        "py": "Suǒwèi “996”, shì zhǐ měitiān shàngwǔ 9 diǎn gōngzuò dào wǎnshang 9 diǎn, měi zhōu gōngzuò 6 tiān; ér “996.ICU”, yì wéi “gōngzuò 996, shēngbìng ICU”.",
        "vn": "Cái gọi là “996” là làm việc từ 9 giờ sáng đến 9 giờ tối mỗi ngày, mỗi tuần 6 ngày; còn “996.ICU” có nghĩa là “làm việc 996 thì ốm phải vào ICU (phòng hồi sức cấp cứu)”."
      },
      {
        "sp": 0,
        "zh": "日前有40多家互联网公司被指实行“996工作制”，其中包括多家知名互联网公司。",
        "py": "Rìqián yǒu 40 duō jiā hùliánwǎng gōngsī bèi zhǐ shíxíng “996 gōngzuòzhì”, qízhōng bāokuò duō jiā zhīmíng hùliánwǎng gōngsī.",
        "vn": "Mới đây, hơn 40 công ty Internet bị chỉ ra là đang áp dụng “chế độ làm việc 996”, trong đó có nhiều công ty Internet tên tuổi."
      },
      {
        "sp": 0,
        "zh": "“被猝死”的程序员，“累成狗”的年轻人……这两年，民间的抱怨与传闻，终于成为显性的控诉与新闻。",
        "py": "“Bèi cùsǐ” de chéngxùyuán, “lèichénggǒu” de niánqīngrén…… zhè liǎng nián, mínjiān de bàoyuàn yǔ chuánwén, zhōngyú chéngwéi xiǎnxìng de kòngsù yǔ xīnwén.",
        "vn": "Lập trình viên “bị đột tử”, người trẻ “mệt như chó” (累成狗 — tiếng lóng trên mạng, tự giễu mình vất vả)… Mấy năm nay, những lời than phiền và tin đồn ngoài dân gian rốt cuộc đã thành những lời tố cáo công khai, thành tin tức trên báo."
      },
      {
        "sp": 0,
        "zh": "“不是在上班，就是在上班的路上。”有的公司虽不明说，但要求员工每月加班时长要满100小时，加不够就扣钱；有的公司加班成“疯”，却谎称是“年轻人太拼”。",
        "py": "“Bú shì zài shàngbān, jiùshì zài shàngbān de lùshang.” Yǒude gōngsī suī bù míngshuō, dàn yāoqiú yuángōng měi yuè jiābān shícháng yào mǎn 100 xiǎoshí, jiā bú gòu jiù kòu qián; yǒude gōngsī jiābān chéng “fēng”, què huǎngchēng shì “niánqīngrén tài pīn”.",
        "vn": "“Không phải đang làm thì cũng đang trên đường đi làm.” Có công ty tuy không nói thẳng nhưng yêu cầu nhân viên mỗi tháng phải tăng ca đủ 100 tiếng, không đủ thì trừ lương; có công ty tăng ca đến “phát rồ”, lại nói dối rằng “tại người trẻ quá máu”."
      },
      {
        "sp": 0,
        "zh": "没错，它们都没有“加班文化”，只是有着扎实的“加班考核”或者KPI倒逼机制而已。",
        "py": "Méi cuò, tāmen dōu méiyǒu “jiābān wénhuà”, zhǐshì yǒu zhe zhāshi de “jiābān kǎohé” huòzhě KPI dàobī jīzhì éryǐ.",
        "vn": "Đúng thế, họ đều chẳng có “văn hoá tăng ca” nào cả, chỉ có “chỉ tiêu chấm công tăng ca” chặt chẽ hoặc cơ chế KPI ép ngược từ trên xuống mà thôi."
      },
      {
        "sp": 0,
        "zh": "去年底，一份名叫“熬夜险”的保险产品开始在微信朋友圈受到关注。",
        "py": "Qùnián dǐ, yí fèn míng jiào “áoyèxiǎn” de bǎoxiǎn chǎnpǐn kāishǐ zài Wēixìn péngyouquān shòudào guānzhù.",
        "vn": "Cuối năm ngoái, một sản phẩm bảo hiểm tên là “bảo hiểm thức khuya” bắt đầu được chú ý trên “vòng bạn bè” WeChat."
      },
      {
        "sp": 0,
        "zh": "夜以继日加班熬夜似乎已经成为一种工作日常，甚至披着道德与情怀的外衣，在诸多企事业单位之间招摇。",
        "py": "Yèyǐjìrì jiābān áoyè sìhū yǐjīng chéngwéi yì zhǒng gōngzuò rìcháng, shènzhì pīzhe dàodé yǔ qínghuái de wàiyī, zài zhūduō qǐshìyè dānwèi zhījiān zhāoyáo.",
        "vn": "Tăng ca thức khuya ngày này qua đêm khác dường như đã thành chuyện thường ngày của công việc, thậm chí còn khoác chiếc áo đạo đức và tâm huyết, nghênh ngang phô trương ở rất nhiều doanh nghiệp, cơ quan."
      },
      {
        "sp": 0,
        "zh": "这当然不是杞人忧天。2018年的全国两会上，工会界委员就曾呼吁，要遏制过度加班现象，在企业层面建立健全工时协商机制等。",
        "py": "Zhè dāngrán bú shì qǐrén-yōutiān. 2018 nián de quánguó Liǎnghuì shàng, gōnghuìjiè wěiyuán jiù céng hūyù, yào èzhì guòdù jiābān xiànxiàng, zài qǐyè céngmiàn jiànlì jiànquán gōngshí xiéshāng jīzhì děng.",
        "vn": "Đây tất nhiên không phải lo bò trắng răng. Tại kỳ “Lưỡng hội” toàn quốc năm 2018 (两会 — kỳ họp thường niên của Quốc hội và Hội nghị Hiệp thương Chính trị Trung Quốc), các uỷ viên thuộc giới công đoàn đã từng kêu gọi kiềm chế tình trạng tăng ca quá mức, xây dựng và hoàn thiện cơ chế thương lượng giờ làm ở cấp doanh nghiệp."
      },
      {
        "sp": 0,
        "zh": "及至眼下耸人听闻的“996.ICU”项目，足以说明过劳加班似已成为某种职场明规则，其导致的职工亚健康、患病乃至英年早逝的传闻更是层出不穷。",
        "py": "Jízhì yǎnxià sǒngréntīngwén de “996.ICU” xiàngmù, zúyǐ shuōmíng guòláo jiābān sì yǐ chéngwéi mǒu zhǒng zhíchǎng míngguīzé, qí dǎozhì de zhígōng yàjiànkāng, huànbìng nǎizhì yīngnián-zǎoshì de chuánwén gèng shì céngchū-bùqióng.",
        "vn": "Đến dự án “996.ICU” gây chấn động hiện nay thì đủ thấy tăng ca kiệt sức dường như đã thành một thứ “luật công khai” nơi công sở (明规则 — “luật ngầm” đã bị công khai hoá, trắng trợn áp dụng, vẫn mang nghĩa xấu); còn tin đồn về người lao động vì thế mà rơi vào trạng thái cận bệnh, mắc bệnh, thậm chí ra đi khi còn trẻ thì xuất hiện liên miên."
      },
      {
        "sp": 0,
        "zh": "更令人匪夷所思的是，诸多涉事互联网企业负责人在面对员工爆料和申诉时，采取了以下三种可疑的策略：一是矢口否认，二是认为这是家务事、员工属于“嚼舌头”，三是干脆不以为耻、反以为荣。",
        "py": "Gèng lìng rén fěiyísuǒsī de shì, zhūduō shèshì hùliánwǎng qǐyè fùzérén zài miànduì yuángōng bàoliào hé shēnsù shí, cǎiqǔ le yǐxià sān zhǒng kěyí de cèlüè: yī shì shǐkǒu-fǒurèn, èr shì rènwéi zhè shì jiāwùshì, yuángōng shǔyú “jiáo shétou”, sān shì gāncuì bùyǐwéichǐ, fǎnyǐwéiróng.",
        "vn": "Khó hiểu hơn nữa là, khi đối mặt với những tiết lộ và khiếu nại của nhân viên, lãnh đạo nhiều doanh nghiệp Internet dính líu đã dùng ba chiêu đáng ngờ: một là một mực chối bay, hai là coi đây là chuyện nội bộ, cho rằng nhân viên chỉ “lắm mồm”, ba là thẳng thừng không lấy làm xấu hổ mà còn lấy làm vinh dự."
      },
      {
        "sp": 0,
        "zh": "有了以上姿态，也就不难理解以下数字了：比如全国总工会调查显示，每周工作时间在48小时以上的职工占比21.6%，而拿到足额加班费或得到调休的职工仅占44%。",
        "py": "Yǒu le yǐshàng zītài, yě jiù bù nán lǐjiě yǐxià shùzì le: bǐrú quánguó Zǒnggōnghuì diàochá xiǎnshì, měi zhōu gōngzuò shíjiān zài 48 xiǎoshí yǐshàng de zhígōng zhànbǐ 21.6%, ér nádào zú'é jiābānfèi huò dédào tiáoxiū de zhígōng jǐn zhàn 44%.",
        "vn": "Với những thái độ như trên thì cũng chẳng khó hiểu các con số sau đây: chẳng hạn khảo sát của Tổng Công đoàn toàn quốc cho thấy, người lao động làm trên 48 tiếng mỗi tuần chiếm 21,6%, trong khi số người được nhận đủ tiền tăng ca hoặc được nghỉ bù chỉ chiếm 44%."
      },
      {
        "sp": 0,
        "zh": "没有享受带薪年假、没有补偿的占35.1%。",
        "py": "Méiyǒu xiǎngshòu dàixīn niánjià, méiyǒu bǔcháng de zhàn 35.1%.",
        "vn": "Người không được nghỉ phép năm hưởng lương, cũng không được bù đắp gì chiếm 35,1%."
      },
      {
        "sp": 0,
        "zh": "又比如早在2010年，《中国城市白领健康白皮书》就给出了这样的数据：76%的白领处于亚健康状态。在30岁至50岁英年早逝的人群中，95.7%死于因过度疲劳引起的致命疾病。",
        "py": "Yòu bǐrú zǎo zài 2010 nián, «Zhōngguó chéngshì báilǐng jiànkāng báipíshū» jiù gěichū le zhèyàng de shùjù: 76% de báilǐng chǔyú yàjiànkāng zhuàngtài. Zài 30 suì zhì 50 suì yīngnián-zǎoshì de rénqún zhōng, 95.7% sǐ yú yīn guòdù píláo yǐnqǐ de zhìmìng jíbìng.",
        "vn": "Hay như ngay từ năm 2010, 《Sách trắng về sức khoẻ dân văn phòng ở đô thị Trung Quốc》 (白皮书 — văn bản chính thức công bố về một vấn đề lớn, bìa màu trắng) đã đưa ra số liệu thế này: 76% dân văn phòng ở trạng thái cận bệnh. Trong số những người qua đời sớm ở tuổi 30 đến 50, 95,7% chết vì những căn bệnh hiểm nghèo do làm việc quá sức gây ra."
      },
      {
        "sp": 0,
        "zh": "中国社科院的一项调查显示，2017年中国人每天平均休闲时间仅为2.27小时，美国、德国等国家国民每天平均休闲时间是中国人的两倍以上。",
        "py": "Zhōngguó Shèkēyuàn de yí xiàng diàochá xiǎnshì, 2017 nián Zhōngguórén měitiān píngjūn xiūxián shíjiān jǐn wèi 2.27 xiǎoshí, Měiguó, Déguó děng guójiā guómín měitiān píngjūn xiūxián shíjiān shì Zhōngguórén de liǎng bèi yǐshàng.",
        "vn": "Một khảo sát của Viện Khoa học Xã hội Trung Quốc cho thấy, năm 2017 thời gian nghỉ ngơi, giải trí trung bình mỗi ngày của người Trung Quốc chỉ có 2,27 giờ, còn của người dân các nước như Mỹ, Đức thì gấp hơn hai lần."
      },
      {
        "sp": 0,
        "zh": "无论是从劳动力红利终结的现实阶段来看，抑或是从健康中国战略的性价比来说，哪怕是关照柴米油盐的小日子，关注过劳加班的年轻人，都体现了文明社会对国计民生的关切。",
        "py": "Wúlùn shì cóng láodònglì hónglì zhōngjié de xiànshí jiēduàn lái kàn, yìhuò shì cóng jiànkāng Zhōngguó zhànlüè de xìngjiàbǐ láishuō, nǎpà shì guānzhào chái-mǐ-yóu-yán de xiǎo rìzi, guānzhù guòláo jiābān de niánqīngrén, dōu tǐxiàn le wénmíng shèhuì duì guójì-mínshēng de guānqiè.",
        "vn": "Dù nhìn từ thực tế giai đoạn “lợi thế dân số lao động” đã cạn, hay xét theo “tỉ lệ hiệu quả trên chi phí” của chiến lược Trung Quốc khoẻ mạnh, hay thậm chí chỉ để lo cho cái cuộc sống cơm áo gạo tiền nho nhỏ, thì việc quan tâm đến những người trẻ tăng ca kiệt sức đều thể hiện sự quan tâm của một xã hội văn minh đối với quốc kế dân sinh."
      },
      {
        "sp": 0,
        "zh": "不过，“996工作制”之所以日益蔓延，说到底，无非是两个症结：一是法律责任的缺位。",
        "py": "Búguò, “996 gōngzuòzhì” zhīsuǒyǐ rìyì mànyán, shuō dào dǐ, wúfēi shì liǎng ge zhēngjié: yī shì fǎlǜ zérèn de quēwèi.",
        "vn": "Có điều, “chế độ làm việc 996” sở dĩ ngày càng lan rộng, nói cho cùng cũng chỉ vì hai nút thắt: một là trách nhiệm pháp lý bị bỏ trống."
      },
      {
        "sp": 0,
        "zh": "举证难、认定难、违法成本低，这是过劳加班难以禁绝的根源。",
        "py": "Jǔzhèng nán, rèndìng nán, wéifǎ chéngběn dī, zhè shì guòláo jiābān nányǐ jìnjué de gēnyuán.",
        "vn": "Khó đưa ra chứng cứ, khó xác định, cái giá của việc vi phạm pháp luật lại thấp — đó là gốc rễ khiến tình trạng tăng ca kiệt sức khó bị cấm tuyệt."
      },
      {
        "sp": 0,
        "zh": "比如《工伤保险条例》规定的7种工伤不包含“过劳死”，只规定“在工作时间和工作岗位，突发疾病死亡或者在48小时内经抢救无效死亡的”，视同工伤。",
        "py": "Bǐrú «gōngshāng bǎoxiǎn tiáolì» guīdìng de 7 zhǒng gōngshāng bù bāohán “guòláosǐ”, zhǐ guīdìng “zài gōngzuò shíjiān hé gōngzuò gǎngwèi, tūfā jíbìng sǐwáng huòzhě zài 48 xiǎoshí nèi jīng qiǎngjiù wúxiào sǐwáng de”, shìtóng gōngshāng.",
        "vn": "Chẳng hạn, 7 trường hợp tai nạn lao động mà 《Điều lệ bảo hiểm tai nạn lao động》 (do Quốc vụ viện ban hành năm 2003, có hiệu lực từ 1/1/2004) quy định không bao gồm “chết vì làm việc quá sức”; điều lệ chỉ quy định trường hợp “đột ngột phát bệnh tử vong trong giờ làm việc và tại vị trí làm việc, hoặc cấp cứu không hiệu quả và tử vong trong vòng 48 giờ” thì được coi như tai nạn lao động."
      },
      {
        "sp": 0,
        "zh": "事实上的“过劳无责”令过劳加班肆无忌惮。",
        "py": "Shìshí shàng de “guòláo wú zé” lìng guòláo jiābān sìwú-jìdàn.",
        "vn": "Trên thực tế, chuyện “làm việc đến kiệt sức mà không ai chịu trách nhiệm” khiến việc ép tăng ca quá sức không còn chút kiêng dè."
      },
      {
        "sp": 0,
        "zh": "二是文化价值的错位。拼搏与奋斗固然是时代热词，但是，人终究不是劳作的机器，从人的可持续发展来看，“悠着点儿”“慢生活”亦是张弛有度的生活节奏。",
        "py": "Èr shì wénhuà jiàzhí de cuòwèi. Pīnbó yǔ fèndòu gùrán shì shídài rècí, dànshì, rén zhōngjiū bú shì láozuò de jīqì, cóng rén de kě chíxù fāzhǎn lái kàn, “yōuzhe diǎnr” “màn shēnghuó” yì shì zhāngchí-yǒudù de shēnghuó jiézòu.",
        "vn": "Hai là giá trị văn hoá bị lệch chuẩn. “Phấn đấu”, “dốc sức” đương nhiên là những từ khoá của thời đại, nhưng con người rốt cuộc không phải cỗ máy lao động; xét từ sự phát triển bền vững của con người, “thong thả một chút”, “sống chậm” cũng là một nhịp sống biết lúc căng lúc chùng."
      },
      {
        "sp": 0,
        "zh": "更重要的是，自觉拼搏与压榨加班压根儿是两码事——前者指向个体自由选择，后者指向群体强制遵从。",
        "py": "Gèng zhòngyào de shì, zìjué pīnbó yǔ yāzhà jiābān yàgēnr shì liǎng mǎ shì — qiánzhě zhǐxiàng gètǐ zìyóu xuǎnzé, hòuzhě zhǐxiàng qúntǐ qiángzhì zūncóng.",
        "vn": "Quan trọng hơn, tự giác dốc sức và bị bóc lột tăng ca vốn dĩ là hai chuyện hoàn toàn khác nhau — cái trước là lựa chọn tự do của mỗi cá nhân, cái sau là sự phục tùng bị cưỡng ép của cả tập thể."
      },
      {
        "sp": 0,
        "zh": "即便是一个初创公司，“苦情发展”也并非文明社会的价值取向。",
        "py": "Jíbiàn shì yí ge chūchuàng gōngsī, “kǔqíng fāzhǎn” yě bìngfēi wénmíng shèhuì de jiàzhí qǔxiàng.",
        "vn": "Cho dù là một công ty mới khởi nghiệp, thì “phát triển bằng cách vắt kiệt sức người” cũng không phải định hướng giá trị của một xã hội văn minh."
      },
      {
        "sp": 0,
        "zh": "当务之急，不让“996工作制”成为职场明规则，除了建立健全工时协商机制等高阶要求之外，最迫切的，恐怕还是企业层面的劳动定额和法律层面的过劳立法。",
        "py": "Dāngwùzhījí, bú ràng “996 gōngzuòzhì” chéngwéi zhíchǎng míngguīzé, chúle jiànlì jiànquán gōngshí xiéshāng jīzhì děng gāojiē yāoqiú zhīwài, zuì pòqiè de, kǒngpà háishi qǐyè céngmiàn de láodòng dìng'é hé fǎlǜ céngmiàn de guòláo lìfǎ.",
        "vn": "Việc cấp bách trước mắt là không để “chế độ làm việc 996” trở thành luật công khai nơi công sở; ngoài những yêu cầu ở tầm cao hơn như xây dựng, hoàn thiện cơ chế thương lượng giờ làm, thì điều bức thiết nhất e rằng vẫn là định mức lao động ở cấp doanh nghiệp và việc làm luật về lao động quá sức ở cấp pháp luật."
      },
      {
        "sp": 0,
        "zh": "总之，人不是定好闹钟的机器，享受生活与享受工作，是须有体制机制保障的美好生活刚需。",
        "py": "Zǒngzhī, rén bú shì dìnghǎo nàozhōng de jīqì, xiǎngshòu shēnghuó yǔ xiǎngshòu gōngzuò, shì xū yǒu tǐzhì jīzhì bǎozhàng de měihǎo shēnghuó gāngxū.",
        "vn": "Tóm lại, con người không phải cỗ máy đã cài sẵn đồng hồ báo thức; được tận hưởng cuộc sống và tận hưởng công việc là nhu cầu thiết yếu của một cuộc sống tốt đẹp, cần được thể chế và cơ chế bảo đảm."
      },
      {
        "sp": 0,
        "zh": "即使偶尔因工作需要不得不“996”也必须按劳动法的有关规定按时足额发放加班工资，无论以何种冠冕堂皇的借口对职工进行道德绑架都是不可接受的。",
        "py": "Jíshǐ ǒu'ěr yīn gōngzuò xūyào bùdébù “996” yě bìxū àn láodòngfǎ de yǒuguān guīdìng ànshí zú'é fāfàng jiābān gōngzī, wúlùn yǐ hézhǒng guānmiǎn-tánghuáng de jièkǒu duì zhígōng jìnxíng dàodé bǎngjià dōu shì bù kě jiēshòu de.",
        "vn": "Cho dù thỉnh thoảng vì yêu cầu công việc mà buộc phải “996”, thì cũng phải trả lương tăng ca đúng hạn, đủ mức theo các quy định liên quan của Luật Lao động; lấy bất kỳ cái cớ nghe đạo mạo, đường hoàng đến đâu để “bắt cóc đạo đức” người lao động cũng đều không thể chấp nhận."
      },
      {
        "sp": 0,
        "zh": "因为靠情怀奉献毕竟是不可持续的，抛开收获谈付出都是耍流氓。",
        "py": "Yīnwèi kào qínghuái fèngxiàn bìjìng shì bù kě chíxù de, pāokāi shōuhuò tán fùchū dōu shì shuǎ liúmáng.",
        "vn": "Bởi lẽ trông vào tâm huyết để cống hiến thì dù sao cũng không thể kéo dài mãi; gạt chuyện quyền lợi sang một bên mà chỉ nói chuyện bỏ công sức thì đều là giở trò lưu manh."
      }
    ]
  }
];

var synonymData = [
  {
    "pair": "遏制 — 抵制",
    "same": "Đều là ĐỘNG TỪ, đều có nghĩa “chặn lại, không để điều xấu phát triển”, đều xuất hiện trong bài (遏制过度加班现象 / 抵制互联网公司超时工作) và hay đi với các hiện tượng tiêu cực.",
    "sameEx": {
      "zh": "面对这种不良风气，我们既要自觉抵制，也要想办法遏制它继续蔓延。",
      "vn": "Trước thói xấu này, chúng ta vừa phải tự giác tẩy chay, vừa phải tìm cách kiềm chế không cho nó tiếp tục lan rộng."
    },
    "items": [
      {
        "word": "遏制",
        "points": [
          "Nhấn vào việc KÌM LẠI, chặn ĐÀ phát triển của một xu thế đang diễn ra: 遏制 + 增长 / 上涨 / 蔓延 / 势头 / 现象 — “kiềm chế, ngăn chặn”.",
          "Chủ thể thường là nhà nước, tổ chức, chính sách, biện pháp; tân ngữ là một quá trình, một xu hướng.",
          "Văn viết, hay đi với 有效 / 坚决 / 得到: 得到有效遏制 (được kiềm chế hiệu quả)."
        ],
        "ex": [
          {
            "zh": "新措施实施以后，房价过快上涨的势头得到了有效遏制。",
            "vn": "Sau khi áp dụng biện pháp mới, đà tăng quá nhanh của giá nhà đã được kiềm chế hiệu quả."
          },
          {
            "zh": "必须从源头上遏制酒后驾车的现象。",
            "vn": "Phải ngăn chặn tình trạng lái xe sau khi uống rượu ngay từ gốc."
          }
        ]
      },
      {
        "word": "抵制",
        "points": [
          "Nhấn vào việc CHỐNG LẠI, KHÔNG CHẤP NHẬN, không tham gia: 抵制 + 不良习气 / 假货 / 超时工作 — “tẩy chay, phản đối, cưỡng lại”.",
          "Chủ thể thường là người dân, người tiêu dùng, người lao động — người bị tác động tự đứng lên chống.",
          "Dùng được với cám dỗ: 抵制诱惑 (cưỡng lại cám dỗ) — 遏制 không dùng như vậy."
        ],
        "ex": [
          {
            "zh": "消费者纷纷抵制这家使用过期原料的餐厅。",
            "vn": "Người tiêu dùng lần lượt tẩy chay nhà hàng dùng nguyên liệu quá hạn này."
          },
          {
            "zh": "青少年要学会抵制网络游戏的诱惑。",
            "vn": "Thanh thiếu niên phải học cách cưỡng lại sức cám dỗ của trò chơi trên mạng."
          }
        ]
      }
    ],
    "quiz": [
      {
        "sentence": "央行出台了一系列措施，以＿＿通货膨胀。",
        "options": [
          "遏制",
          "抵制"
        ],
        "answer": 0,
        "why": "Kìm đà của một xu thế (lạm phát), chủ thể là ngân hàng trung ương → 遏制."
      },
      {
        "sentence": "面对金钱的诱惑，他始终能够坚决＿＿。",
        "options": [
          "遏制",
          "抵制"
        ],
        "answer": 1,
        "why": "Cưỡng lại cám dỗ → 抵制诱惑; 遏制 không đi với 诱惑."
      },
      {
        "sentence": "程序员们在网上发起项目，＿＿公司无休止的加班要求。",
        "options": [
          "遏制",
          "抵制"
        ],
        "answer": 1,
        "why": "Người lao động tự đứng lên phản đối, không chấp nhận → 抵制 (như câu đầu bài khoá)."
      },
      {
        "sentence": "经过半年的治理，这条河的污染终于得到了有效＿＿。",
        "options": [
          "遏制",
          "抵制"
        ],
        "answer": 0,
        "why": "Cụm cố định 得到有效遏制 — xu thế ô nhiễm bị chặn lại."
      }
    ]
  },
  {
    "pair": "遵从 — 遵守",
    "same": "Đều có chữ 遵 (tuân theo), đều là ĐỘNG TỪ, nghĩa chung là “làm theo”. Người Việt hay dịch cả hai là “tuân theo”, nên rất dễ dùng lẫn.",
    "sameEx": {
      "zh": "员工既要遵守公司的规章制度，也要遵从上级合理的工作安排。",
      "vn": "Nhân viên vừa phải tuân thủ nội quy của công ty, vừa phải làm theo sự sắp xếp công việc hợp lý của cấp trên."
    },
    "items": [
      {
        "word": "遵从",
        "points": [
          "Tân ngữ là Ý MUỐN, CHỈ THỊ, LỜI DẠY của một con người / cấp trên: 遵从 + 意愿 / 指示 / 教导 / 医嘱 / 内心 — “nghe theo, làm theo, phục tùng”.",
          "Hàm ý vị thế: người dưới làm theo người trên. Trong bài: 群体强制遵从 = tập thể bị buộc phải phục tùng.",
          "Văn viết, trang trọng; khẩu ngữ hay nói 听 / 听从."
        ],
        "ex": [
          {
            "zh": "他遵从父亲的意愿，回老家接管了工厂。",
            "vn": "Anh ấy nghe theo ý cha, về quê tiếp quản nhà máy."
          },
          {
            "zh": "病人应该遵从医嘱，按时吃药。",
            "vn": "Người bệnh nên làm theo chỉ định của bác sĩ, uống thuốc đúng giờ."
          }
        ]
      },
      {
        "word": "遵守",
        "points": [
          "Tân ngữ là QUY ĐỊNH, LUẬT LỆ, GIỜ GIẤC, LỜI HỨA: 遵守 + 法律 / 纪律 / 规则 / 交通规则 / 时间 / 诺言 — “tuân thủ, chấp hành, giữ (lời hứa)”.",
          "Không hàm ý phục tùng một người cụ thể — chỉ là chấp hành chuẩn mực chung.",
          "Dùng cả văn nói lẫn văn viết; trái nghĩa: 违反 (vi phạm)."
        ],
        "ex": [
          {
            "zh": "不管多晚，开车都要遵守交通规则。",
            "vn": "Dù khuya đến đâu, lái xe vẫn phải tuân thủ luật giao thông."
          },
          {
            "zh": "他是个遵守诺言的人，答应的事一定做到。",
            "vn": "Anh ấy là người giữ lời, đã hứa việc gì là nhất định làm bằng được."
          }
        ]
      }
    ],
    "quiz": [
      {
        "sentence": "每个公民都应该＿＿国家的法律。",
        "options": [
          "遵从",
          "遵守"
        ],
        "answer": 1,
        "why": "Tân ngữ là luật pháp → 遵守法律."
      },
      {
        "sentence": "她＿＿母亲临终前的嘱咐，把弟弟抚养成人。",
        "options": [
          "遵从",
          "遵守"
        ],
        "answer": 0,
        "why": "Làm theo lời dặn (ý muốn) của một người → 遵从嘱咐."
      },
      {
        "sentence": "参加考试的人必须＿＿考场纪律。",
        "options": [
          "遵从",
          "遵守"
        ],
        "answer": 1,
        "why": "Kỷ luật phòng thi là quy định chung → 遵守纪律."
      },
      {
        "sentence": "公司不能强迫员工无条件＿＿加班的安排。",
        "options": [
          "遵从",
          "遵守"
        ],
        "answer": 0,
        "why": "Phục tùng sự sắp đặt của cấp trên (vị thế trên – dưới) → 遵从; giống 群体强制遵从 trong bài."
      }
    ]
  },
  {
    "pair": "终究 — 毕竟",
    "same": "Đều là PHÓ TỪ, nghĩa gần “rốt cuộc, suy cho cùng”, và đều có mặt trong bài: 人终究不是劳作的机器 / 靠情怀奉献毕竟是不可持续的. Sách giải nghĩa 终究 bằng chính 毕竟 (毕竟；终归).",
    "sameEx": {
      "zh": "孩子毕竟还小，犯点儿错误难免，但他终究会明白父母的苦心。",
      "vn": "Dù sao con cũng còn nhỏ, mắc chút lỗi là khó tránh, nhưng rồi cuối cùng con sẽ hiểu tấm lòng của bố mẹ."
    },
    "items": [
      {
        "word": "终究",
        "points": [
          "Nhấn vào KẾT CỤC CUỐI CÙNG — sớm muộn gì cũng thế: 终究会…… / 终究还是…… — “rốt cuộc, cuối cùng thì vẫn”.",
          "Cũng dùng để khẳng định bản chất không đổi: 人终究不是机器 — lúc này rất gần 毕竟.",
          "Hay đi với 会 / 还是 / 要; đã học là điểm ngữ pháp ở 顶石 Bài 8."
        ],
        "ex": [
          {
            "zh": "谎言终究会被揭穿。",
            "vn": "Lời nói dối rồi cũng sẽ bị vạch trần."
          },
          {
            "zh": "他努力了很久，终究还是没有考上。",
            "vn": "Cậu ấy cố gắng rất lâu, rốt cuộc vẫn không thi đỗ."
          }
        ]
      },
      {
        "word": "毕竟",
        "points": [
          "Nhấn vào LÝ DO KHÔNG THỂ BỎ QUA — nêu một đặc điểm, sự thật để giải thích hay bào chữa: 毕竟 + 是…… / 毕竟 + 还小 — “dù sao thì, xét cho cùng thì”.",
          "Thường nằm ở vế nêu lý do, không dùng để đoán kết cục tương lai: không nói ×他毕竟会成功 (phải nói 他终究会成功).",
          "Dùng cả văn nói lẫn văn viết; gần 到底."
        ],
        "ex": [
          {
            "zh": "别怪他了，他毕竟是第一次做这种工作。",
            "vn": "Đừng trách cậu ấy nữa, dù sao đây cũng là lần đầu cậu ấy làm việc này."
          },
          {
            "zh": "这里毕竟是大城市，生活成本比老家高得多。",
            "vn": "Dù sao đây cũng là thành phố lớn, chi phí sinh hoạt cao hơn ở quê nhiều."
          }
        ]
      }
    ],
    "quiz": [
      {
        "sentence": "做坏事的人＿＿会受到法律的惩罚。",
        "options": [
          "终究",
          "毕竟"
        ],
        "answer": 0,
        "why": "Nói kết cục tất yếu trong tương lai (终究会) → 终究."
      },
      {
        "sentence": "你别对他要求太高，他＿＿才十八岁。",
        "options": [
          "终究",
          "毕竟"
        ],
        "answer": 1,
        "why": "Nêu lý do để thông cảm (còn trẻ) → 毕竟."
      },
      {
        "sentence": "她想了一整夜，＿＿还是决定辞职。",
        "options": [
          "终究",
          "毕竟"
        ],
        "answer": 0,
        "why": "Kết cục cuối cùng sau một quá trình → 终究还是."
      },
      {
        "sentence": "这件事＿＿不是我们能决定的，还是先请示一下领导吧。",
        "options": [
          "终究",
          "毕竟"
        ],
        "answer": 1,
        "why": "Nêu sự thật làm lý do cho lời khuyên phía sau → 毕竟."
      }
    ]
  }
];

var hvBridgeData = {
  "easy": [
    {
      "zh": "响应",
      "hv": "hưởng ứng",
      "vn": "hưởng ứng",
      "note": "Trùng khít: 响应号召 = hưởng ứng lời kêu gọi."
    },
    {
      "zh": "机制",
      "hv": "cơ chế",
      "vn": "cơ chế",
      "note": "Trùng khít: 奖惩机制 = cơ chế thưởng phạt."
    },
    {
      "zh": "体制",
      "hv": "thể chế",
      "vn": "thể chế",
      "note": "Trùng khít; 体制机制 hay đi đôi trong văn bản chính luận."
    },
    {
      "zh": "控诉",
      "hv": "khống tố",
      "vn": "tố cáo, kể tội",
      "note": "Tiếng Việt không dùng “khống tố”; nói “tố cáo”, “lên án”, “kể tội”."
    },
    {
      "zh": "呼吁",
      "hv": "hô dụ",
      "vn": "kêu gọi",
      "note": "“Hô” = gọi to; tiếng Việt nói “kêu gọi”, “lên tiếng kêu gọi”."
    },
    {
      "zh": "姿态",
      "hv": "tư thái",
      "vn": "tư thế, thái độ",
      "note": "“Tư thái” ít dùng; nghĩa bóng = thái độ, tư thế (放低姿态 = hạ mình, khiêm tốn)."
    },
    {
      "zh": "申诉",
      "hv": "thân tố",
      "vn": "khiếu nại",
      "note": "Người lao động 申诉 = gửi khiếu nại lên cấp trên / cơ quan có thẩm quyền."
    },
    {
      "zh": "症结",
      "hv": "chứng kết",
      "vn": "mấu chốt, nút thắt (của vấn đề)",
      "note": "“Chứng” = bệnh chứng, “kết” = khối u → nghĩa bóng: chỗ “bệnh” then chốt."
    },
    {
      "zh": "定额",
      "hv": "định ngạch",
      "vn": "định mức",
      "note": "Gần “định ngạch” (lương theo ngạch) nhưng nghĩa là “định mức” (劳动定额 = định mức lao động)."
    },
    {
      "zh": "工时",
      "hv": "công thời",
      "vn": "giờ công",
      "note": "Tiếng Việt nói “giờ công”: một công nhân làm một giờ = một giờ công."
    },
    {
      "zh": "取向",
      "hv": "thủ hướng",
      "vn": "định hướng, khuynh hướng",
      "note": "价值取向 = định hướng giá trị; 性取向 = xu hướng tính dục."
    },
    {
      "zh": "致命",
      "hv": "trí mệnh",
      "vn": "chí mạng, chết người",
      "note": "Tiếng Việt quen nói “chí mạng” (đòn chí mạng = 致命一击)."
    }
  ],
  "idiom": [
    {
      "zh": "国计民生",
      "hv": "quốc kế dân sinh",
      "vn": "kinh tế đất nước và đời sống nhân dân",
      "note": "Người Việt dùng y nguyên “quốc kế dân sinh” trong văn chính luận."
    },
    {
      "zh": "当务之急",
      "hv": "đương vụ chi cấp",
      "vn": "việc cấp bách trước mắt",
      "note": "Tiếng Việt không đọc âm Hán Việt cụm này; dịch “việc cấp bách nhất lúc này”."
    },
    {
      "zh": "夜以继日",
      "hv": "dạ dĩ kế nhật",
      "vn": "làm ngày làm đêm, thâu đêm suốt sáng",
      "note": "Lấy đêm nối tiếp ngày → không lúc nào nghỉ."
    },
    {
      "zh": "肆无忌惮",
      "hv": "tứ vô kỵ đạn",
      "vn": "không chút kiêng dè, ngang nhiên",
      "note": "“Kỵ” = kiêng kỵ, “đạn” = sợ → chẳng kiêng chẳng sợ gì."
    },
    {
      "zh": "英年早逝",
      "hv": "anh niên tảo thệ",
      "vn": "ra đi khi còn trẻ, mất sớm",
      "note": "“Tảo” = sớm (tảo hôn), “thệ” = qua đời (trong “ra đi vĩnh viễn”)."
    },
    {
      "zh": "柴米油盐",
      "hv": "sài mễ du diêm",
      "vn": "củi gạo dầu muối, cơm áo gạo tiền",
      "note": "Tiếng Việt có cách nói tương đương: “cơm áo gạo tiền”."
    }
  ],
  "trap": [
    {
      "zh": "冠冕堂皇",
      "hv": "quan miện đường hoàng",
      "vn": "nghe thì đạo mạo, đường hoàng (nhưng rỗng)",
      "warn": "BẪY: “đường hoàng” trong tiếng Việt là KHEN (đàng hoàng, đường đường chính chính). 冠冕堂皇 là CHÊ: bề ngoài trang nghiêm, đạo mạo, bên trong rỗng tuếch hoặc che giấu ý đồ — 冠冕堂皇的借口 = cái cớ nghe rất kêu."
    },
    {
      "zh": "抵制",
      "hv": "để chế",
      "vn": "tẩy chay, chống lại",
      "warn": "Đừng nhầm với “đế chế” (帝国). 抵制 = chống lại, tẩy chay; không phải “chế ngự”."
    },
    {
      "zh": "爆料",
      "hv": "bạo liệu",
      "vn": "tiết lộ tin sốc, “bóc phốt”",
      "warn": "Chữ 爆 làm người Việt liên tưởng “bạo lực”, nhưng 爆料 chỉ là tung ra tin gây bất ngờ (料 = tin, tư liệu)."
    },
    {
      "zh": "显性",
      "hv": "hiển tính",
      "vn": "lộ ra, công khai, (gen) trội",
      "warn": "Không phải “hiển nhiên” (显然). 显性 đối lập 隐性 (ẩn): 显性的控诉 = lời tố cáo đã công khai; 显性基因 = gen trội."
    },
    {
      "zh": "关切",
      "hv": "quan thiết",
      "vn": "quan tâm (sâu sắc)",
      "warn": "Không phải “thiết tha” hay “thân thiết”. 关切 = quan tâm, trang trọng hơn 关心; hay gặp trong văn bản: 表示关切."
    },
    {
      "zh": "招摇",
      "hv": "chiêu dao",
      "vn": "phô trương, khoe khoang",
      "warn": "招 ở đây không phải “chiêu mộ”, “chiêu đãi”. 招摇 = cố tình làm rùm beng cho người ta chú ý; 招摇过市 = nghênh ngang qua phố."
    },
    {
      "zh": "错位",
      "hv": "thác vị",
      "vn": "lệch chỗ; lệch chuẩn",
      "warn": "Không chỉ là “sai vị trí” vật lý (骨关节错位 = trật khớp); nghĩa bóng = giá trị, quan niệm bị lệch khỏi trạng thái bình thường."
    }
  ]
};

var matchData = [
  {
    "left": "积极响应",
    "right": "政府的号召"
  },
  {
    "left": "有效遏制",
    "right": "通货膨胀"
  },
  {
    "left": "自觉抵制",
    "right": "不良习气"
  },
  {
    "left": "足额发放",
    "right": "加班工资"
  },
  {
    "left": "彻底禁绝",
    "right": "毒品"
  },
  {
    "left": "发起",
    "right": "一个网上项目"
  },
  {
    "left": "放低",
    "right": "姿态"
  },
  {
    "left": "顽强",
    "right": "拼搏"
  },
  {
    "left": "价值",
    "right": "取向"
  },
  {
    "left": "建立健全",
    "right": "工时协商机制"
  },
  {
    "left": "遵从",
    "right": "上级的指示"
  }
];

var fillData = [
  {
    "pre": "他连续三个晚上通宵写代码，医生警告他：再这样下去，很可能会",
    "blank": "猝死",
    "post": "。",
    "hint": "(đột tử)",
    "ans": "猝死",
    "exp": "猝死 = chết đột ngột do bệnh tiềm ẩn; hay gặp: 运动猝死, 加班猝死."
  },
  {
    "pre": "很多年轻人习惯",
    "blank": "熬夜",
    "post": "刷手机，第二天上班却一点儿精神都没有。",
    "hint": "(thức khuya)",
    "ans": "熬夜",
    "exp": "熬夜 là động từ li hợp (熬了一夜), đứng trước động từ khác chỉ cách thức: 熬夜刷手机."
  },
  {
    "pre": "公司规定，国庆节期间来加班的员工，节后可以",
    "blank": "调休",
    "post": "两天。",
    "hint": "(nghỉ bù)",
    "ans": "调休",
    "exp": "调休 = đổi ngày làm việc lấy ngày nghỉ; khác 休假 (nghỉ phép) ở chỗ có “đổi”."
  },
  {
    "pre": "这款手机功能齐全，价格又不贵，",
    "blank": "性价比",
    "post": "很高。",
    "hint": "(tỉ lệ chất lượng / giá)",
    "ans": "性价比",
    "exp": "性价比高 = đáng đồng tiền; người Việt hay nói “ngon – bổ – rẻ”."
  },
  {
    "pre": "有员工向媒体",
    "blank": "爆料",
    "post": "，说公司长期拖欠加班费。",
    "hint": "(tiết lộ tin sốc)",
    "ans": "爆料",
    "exp": "向媒体爆料 = tiết lộ với báo chí; nội dung thường gây bất ngờ."
  },
  {
    "pre": "对处理结果不满意的职工，可以在十五天内向上级部门提出",
    "blank": "申诉",
    "post": "。",
    "hint": "(khiếu nại)",
    "ans": "申诉",
    "exp": "提出申诉 = gửi khiếu nại; 申诉 đi lên cấp trên, khác 投诉 (phàn nàn về dịch vụ)."
  },
  {
    "pre": "劳动合同上写得很清楚，企业必须按时、",
    "blank": "足额",
    "post": "发放工资。",
    "hint": "(đủ mức)",
    "ans": "足额",
    "exp": "足额发放 = trả đủ, không thiếu; hay đi đôi với 按时 (đúng hạn)."
  },
  {
    "pre": "交通拥堵的",
    "blank": "症结",
    "post": "在于城市规划不合理，光靠限号是治标不治本。",
    "hint": "(nút thắt, mấu chốt)",
    "ans": "症结",
    "exp": "……的症结在于…… = mấu chốt của… nằm ở…. Ôn 治标不治本 (顶石 Bài 3)."
  },
  {
    "pre": "这家",
    "blank": "初创",
    "post": "公司只有五个人，却已经拿到了第一笔投资。",
    "hint": "(mới thành lập)",
    "ans": "初创",
    "exp": "初创公司 = công ty khởi nghiệp, mới thành lập (startup)."
  },
  {
    "pre": "老板嘴上说是为了大家好，实际上是在",
    "blank": "压榨",
    "post": "员工的劳动成果。",
    "hint": "(bóc lột, vắt kiệt)",
    "ans": "压榨",
    "exp": "压榨 nghĩa gốc là ép lấy nước; nghĩa bóng = bóc lột, vắt kiệt sức người."
  },
  {
    "pre": "我",
    "blank": "压根儿",
    "post": "没听说过这件事，你别冤枉我。",
    "hint": "(hoàn toàn, căn bản)",
    "ans": "压根儿",
    "exp": "压根儿 + 没 / 不 = hoàn toàn không, xưa nay chưa từng (khẩu ngữ)."
  },
  {
    "pre": "不知道他是忘了，",
    "blank": "抑或",
    "post": "是故意不来。",
    "hint": "(hay là)",
    "ans": "抑或",
    "exp": "抑或 = 还是 / 或者 trong văn viết, nối hai khả năng lựa chọn."
  },
  {
    "pre": "对刚结婚的年轻人来说，房子是",
    "blank": "刚需",
    "post": "，所以小户型特别好卖。",
    "hint": "(nhu cầu thiết yếu)",
    "ans": "刚需",
    "exp": "刚需 = 刚性需求: nhu cầu cứng, bắt buộc phải có."
  },
  {
    "pre": "对员工的困难，领导应该多一些",
    "blank": "关切",
    "post": "，少一些指责。",
    "hint": "(quan tâm)",
    "ans": "关切",
    "exp": "关切 trang trọng hơn 关心, có thể làm danh từ: 多一些关切."
  }
];

var sortData = [
  {
    "words": [
      "公司",
      "不能",
      "以",
      "任何借口",
      "拖欠",
      "员工的",
      "加班费",
      "。"
    ],
    "ans": "公司不能以任何借口拖欠员工的加班费。",
    "audio": "公司不能以任何借口拖欠员工的加班费。"
  },
  {
    "words": [
      "这种",
      "做法",
      "遭到了",
      "广大消费者的",
      "抵制",
      "。"
    ],
    "ans": "这种做法遭到了广大消费者的抵制。",
    "audio": "这种做法遭到了广大消费者的抵制。"
  },
  {
    "words": [
      "长期",
      "熬夜",
      "容易",
      "让人",
      "处于",
      "亚健康",
      "状态",
      "。"
    ],
    "ans": "长期熬夜容易让人处于亚健康状态。",
    "audio": "长期熬夜容易让人处于亚健康状态。"
  },
  {
    "words": [
      "他",
      "以",
      "普通志愿者的",
      "姿态",
      "出现在",
      "活动现场",
      "。"
    ],
    "ans": "他以普通志愿者的姿态出现在活动现场。",
    "audio": "他以普通志愿者的姿态出现在活动现场。"
  },
  {
    "words": [
      "我们",
      "应该",
      "先",
      "找出",
      "问题的",
      "症结",
      "，",
      "再",
      "对症下药",
      "。"
    ],
    "ans": "我们应该先找出问题的症结，再对症下药。",
    "audio": "我们应该先找出问题的症结，再对症下药。"
  },
  {
    "words": [
      "他说的",
      "那些话",
      "压根儿",
      "不",
      "可信",
      "。"
    ],
    "ans": "他说的那些话压根儿不可信。",
    "audio": "他说的那些话压根儿不可信。"
  },
  {
    "words": [
      "这项",
      "新政策",
      "得到了",
      "年轻人的",
      "热烈",
      "响应",
      "。"
    ],
    "ans": "这项新政策得到了年轻人的热烈响应。",
    "audio": "这项新政策得到了年轻人的热烈响应。"
  },
  {
    "words": [
      "工作",
      "再忙",
      "也",
      "要",
      "按时",
      "吃饭",
      "，",
      "别把",
      "身体",
      "累垮了",
      "。"
    ],
    "ans": "工作再忙也要按时吃饭，别把身体累垮了。",
    "audio": "工作再忙也要按时吃饭，别把身体累垮了。"
  }
];

var errorFixMode = "wordchoice";

var errorFixData = [
  {
    "wrong": "青年们积极＿＿学校的号召，报名参加志愿服务。",
    "opts": [
      "响应",
      "反应",
      "答应",
      "反响"
    ],
    "ans": 0,
    "exp": "响应 + 号召 / 倡议 = hưởng ứng. 反应 = phản ứng (của cơ thể, của người trước sự việc); 答应 = đồng ý lời nhờ của một người; 反响 = tiếng vang (danh từ)."
  },
  {
    "wrong": "对一家企业来说，产品质量出问题是＿＿的打击。",
    "opts": [
      "致命",
      "拼命",
      "生命",
      "使命"
    ],
    "ans": 0,
    "exp": "致命的打击 = đòn chí mạng. 拼命 = liều mạng (động từ / trạng ngữ); 生命 = sinh mạng; 使命 = sứ mệnh."
  },
  {
    "wrong": "新的就业政策有效＿＿了失业率的上升。",
    "opts": [
      "遏制",
      "抵制",
      "压制",
      "禁止"
    ],
    "ans": 0,
    "exp": "Kìm đà một xu thế → 遏制. 抵制 = tẩy chay (người chống lại); 压制 = đè nén (ý kiến, con người); 禁止 = cấm (hành vi), không đi với 上升."
  },
  {
    "wrong": "他在大会上＿＿全社会关注留守儿童的教育问题。",
    "opts": [
      "呼吁",
      "呼喊",
      "吆喝",
      "嚷嚷"
    ],
    "ans": 0,
    "exp": "呼吁 = kêu gọi công chúng, trang trọng. 呼喊 = gào to; 吆喝 = rao, quát; 嚷嚷 = la lối (khẩu ngữ) — đều là phát ra tiếng, không mang nghĩa kêu gọi."
  },
  {
    "wrong": "他＿＿自己生病了，其实是去外地旅游了。",
    "opts": [
      "谎称",
      "称赞",
      "称呼",
      "称作"
    ],
    "ans": 0,
    "exp": "谎称 = nói dối rằng…; vế sau 其实 lật tẩy sự thật. 称赞 = khen; 称呼 = xưng hô; 称作 = gọi là."
  },
  {
    "wrong": "由于缺少证据，原告无法＿＿，这个案子只好暂时搁置。",
    "opts": [
      "举证",
      "举例",
      "举手",
      "举办"
    ],
    "ans": 0,
    "exp": "举证 = đưa ra chứng cứ (thuật ngữ pháp luật). 举例 = lấy ví dụ; 举手 = giơ tay; 举办 = tổ chức."
  },
  {
    "wrong": "他是公司里最有能力的人，可他从不摆架子，总是放低＿＿和同事相处。",
    "opts": [
      "姿态",
      "姿势",
      "状态",
      "形态"
    ],
    "ans": 0,
    "exp": "放低姿态 = hạ mình, khiêm tốn (nghĩa bóng). 姿势 = tư thế thân thể; 状态 = trạng thái; 形态 = hình thái."
  },
  {
    "wrong": "这家公司加班严重的＿＿在于考核制度不合理。",
    "opts": [
      "症结",
      "症状",
      "结果",
      "结论"
    ],
    "ans": 0,
    "exp": "……的症结在于…… = mấu chốt nằm ở…. 症状 = triệu chứng (biểu hiện bên ngoài, không phải nguyên nhân gốc)."
  },
  {
    "wrong": "每个人的价值＿＿不同，对成功的理解也不同。",
    "opts": [
      "取向",
      "方向",
      "方面",
      "取舍"
    ],
    "ans": 0,
    "exp": "价值取向 là cụm cố định (định hướng giá trị). 方向 = phương hướng (đường đi); 方面 = mặt; 取舍 = chọn bỏ."
  },
  {
    "wrong": "这周六公司安排大家上班，作为补偿，下周一＿＿。",
    "opts": [
      "调休",
      "退休",
      "休学",
      "休养"
    ],
    "ans": 0,
    "exp": "Làm bù thứ Bảy, nghỉ thứ Hai → đổi ngày làm lấy ngày nghỉ: 调休. 退休 = nghỉ hưu; 休学 = bảo lưu việc học; 休养 = an dưỡng."
  },
  {
    "wrong": "老人不愿意搬家，子女应该＿＿老人的意愿。",
    "opts": [
      "遵从",
      "遵守",
      "遵循",
      "服从"
    ],
    "ans": 0,
    "exp": "遵从 + 意愿 = nghe theo ý muốn của ai. 遵守 đi với quy định; 遵循 đi với 原则 / 规律; 服从 đi với 命令 / 安排 (phục tùng mệnh lệnh)."
  },
  {
    "wrong": "为了赶在节前交货，工人们＿＿地工作着。",
    "opts": [
      "夜以继日",
      "日新月异",
      "夜深人静",
      "日积月累"
    ],
    "ans": 0,
    "exp": "夜以继日 = làm ngày làm đêm (+ 地 + V). 日新月异 = thay đổi từng ngày; 夜深人静 = đêm khuya thanh vắng; 日积月累 = tích luỹ dần."
  },
  {
    "wrong": "有的网站为了点击量，专门编造一些＿＿的假新闻。",
    "opts": [
      "耸人听闻",
      "张弛有度",
      "国计民生",
      "柴米油盐"
    ],
    "ans": 0,
    "exp": "Bịa tin để giật gân → 耸人听闻 (phóng đại, bịa đặt khiến người nghe kinh hãi). Ba thành ngữ còn lại không làm định ngữ cho 假新闻 được."
  }
];

var translateData = [
  {
    "vi": "Cái gọi là “sống chậm” không phải là lười biếng, mà là sống có nhịp điệu.",
    "zh": "所谓“慢生活”，并不是懒惰，而是有节奏地生活。",
    "goiY": [
      "所谓……",
      "并不是……，而是……",
      "有节奏地"
    ],
    "giai": "“Cái gọi là” = 所谓 (văn viết); “sống có nhịp điệu” dùng trạng ngữ 有节奏地 + 生活, nhớ có 地.",
    "py": "Suǒwèi “màn shēnghuó”, bìng bú shì lǎnduò, érshì yǒu jiézòu de shēnghuó."
  },
  {
    "vi": "Công ty chẳng qua chỉ muốn tiết kiệm chi phí mà thôi, chứ đâu phải vì muốn tốt cho nhân viên.",
    "zh": "公司只不过是想节省成本而已，并不是为了员工好。",
    "goiY": [
      "只不过……而已",
      "节省成本",
      "为了……好"
    ],
    "giai": "“Chẳng qua… mà thôi” = 只不过……而已 — hai đầu khung hô ứng nhau; “vì tốt cho ai” = 为了 + người + 好.",
    "py": "Gōngsī zhǐ búguò shì xiǎng jiéshěng chéngběn éryǐ, bìng bú shì wèile yuángōng hǎo."
  },
  {
    "vi": "Tự nguyện làm thêm giờ và bị ép làm thêm giờ là hai chuyện hoàn toàn khác nhau.",
    "zh": "自愿加班和被迫加班完全是两码事。",
    "goiY": [
      "自愿 / 被迫",
      "……和……是两码事"
    ],
    "giai": "“Hai chuyện khác nhau” = 两码事 (khẩu ngữ hơn 两回事 một chút); 完全 nhấn mạnh.",
    "py": "Zìyuàn jiābān hé bèipò jiābān wánquán shì liǎng mǎ shì."
  },
  {
    "vi": "Lương cao đương nhiên quan trọng, nhưng sức khoẻ còn quan trọng hơn.",
    "zh": "高工资固然重要，但是健康更重要。",
    "goiY": [
      "……固然……，但是……",
      "更"
    ],
    "giai": "固然 thừa nhận vế trước rồi mới chuyển ý; vế sau dùng 更 để so sánh mức độ.",
    "py": "Gāo gōngzī gùrán zhòngyào, dànshì jiànkāng gèng zhòngyào."
  },
  {
    "vi": "Dù là sinh viên mới ra trường hay nhân viên lâu năm, ai cũng có quyền được nghỉ ngơi.",
    "zh": "无论是刚毕业的大学生，抑或是工作多年的老员工，都有休息的权利。",
    "goiY": [
      "无论是……抑或是……都……",
      "休息的权利"
    ],
    "giai": "抑或是 = 还是 / 或者 (văn viết); 都 bắt buộc ở vế kết quả.",
    "py": "Wúlùn shì gāng bìyè de dàxuéshēng, yìhuò shì gōngzuò duō nián de lǎo yuángōng, dōu yǒu xiūxi de quánlì."
  },
  {
    "vi": "Việc cấp bách trước mắt là tìm ra mấu chốt của vấn đề.",
    "zh": "当务之急是找出问题的症结。",
    "goiY": [
      "当务之急",
      "症结"
    ],
    "giai": "当务之急 làm chủ ngữ + 是 + việc cần làm; “mấu chốt (chỗ bệnh) của vấn đề” = 问题的症结.",
    "py": "Dāngwùzhījí shì zhǎochū wèntí de zhēngjié."
  }
];

var translateDataRev = [
  {
    "vi": "Hắn đội lốt nhà từ thiện, nhưng thứ hắn làm lại là trò lừa đảo.",
    "zh": "他披着慈善家的外衣，做的却是骗人的生意。",
    "goiY": [
      "披着……的外衣 = khoác áo…, đội lốt…",
      "慈善家 = nhà từ thiện"
    ],
    "giai": "披着……的外衣 mang nghĩa chê: vẻ ngoài tốt đẹp che bản chất xấu → dịch “đội lốt” rất tự nhiên.",
    "py": "Tā pīzhe císhànjiā de wàiyī, zuò de què shì piàn rén de shēngyi."
  },
  {
    "vi": "Nói cho cùng, cạnh tranh giữa các doanh nghiệp chính là cạnh tranh về nhân tài.",
    "zh": "说到底，企业之间的竞争就是人才的竞争。",
    "goiY": [
      "说到底 = nói cho cùng, suy cho cùng"
    ],
    "giai": "说到底 đứng đầu câu, dẫn ra bản chất; dịch “nói cho cùng / suy cho cùng”.",
    "py": "Shuō dào dǐ, qǐyè zhījiān de jìngzhēng jiùshì réncái de jìngzhēng."
  },
  {
    "vi": "Những yêu cầu hợp lý của nhân viên cũng cần được tôn trọng.",
    "zh": "员工的合理诉求亦应得到尊重。",
    "goiY": [
      "亦 = 也 (văn viết)",
      "诉求 = yêu cầu, nguyện vọng"
    ],
    "giai": "亦应 = 也应该; câu văn viết trang trọng, dịch “cũng cần”.",
    "py": "Yuángōng de hélǐ sùqiú yì yīng dédào zūnzhòng."
  },
  {
    "vi": "Anh ấy làm việc ngày đêm không nghỉ, cuối cùng đổ bệnh vì kiệt sức.",
    "zh": "他夜以继日地工作，终于累倒了。",
    "goiY": [
      "夜以继日 = ngày đêm không nghỉ",
      "累倒 = kiệt sức mà ngã bệnh"
    ],
    "giai": "累倒 là bổ ngữ kết quả: mệt đến mức ngã bệnh — dịch “đổ bệnh vì kiệt sức”.",
    "py": "Tā yèyǐjìrì de gōngzuò, zhōngyú lèidǎo le."
  },
  {
    "vi": "Trước những bằng chứng rành rành, anh ta vẫn một mực chối.",
    "zh": "面对铁证，他仍然矢口否认。",
    "goiY": [
      "铁证 = bằng chứng sắt, rành rành",
      "矢口否认 = một mực chối"
    ],
    "giai": "矢口否认 = khăng khăng chối, chối bay chối biến; 铁证 dịch “bằng chứng rành rành”.",
    "py": "Miànduì tiězhèng, tā réngrán shǐkǒu-fǒurèn."
  }
];

var writingData = {
  "kieu": "sgk",
  "capDo": "顶石中文 · cao cấp",
  "nhanDe": "写作",
  "nhanDan": "Dàn ý gợi ý",
  "theLoai": "nghi-luan",
  "soChu": 600,
  "tieuDe": "用“反证法”反驳：“能做996是一种巨大的福气”",
  "huongDan": {
    "tieuDe": "Bác bỏ ý kiến người khác bằng “phản chứng” (反证法) — 写作一 · 从句段到篇章（一）",
    "gioiThieu": "Đây là đề 写作一 trong phần 学以致用 · 从句段到篇章 của đơn vị 6. Sách dạy: khi thảo luận hay tranh luận, ta thường phải bác bỏ quan điểm của đối phương; một cách hay dùng là 反证法 (phản chứng) — muốn chứng minh luận điểm của mình đúng, trước hết chứng minh luận điểm NGƯỢC LẠI với nó là sai. Sách chia ba bước: ① nêu quan điểm của đối phương và tỏ rõ thái độ của mình; ② phân tích quan điểm đối phương, đưa ra phản ví dụ; ③ nêu quan điểm của mình. Sách không quy định số chữ — ở đây đặt khoảng 600 chữ để đủ ba bước. Bài phản bác cao cấp cần lịch sự mà sắc: thừa nhận phần hợp lý trước, rồi mới “đánh” vào lỗ hổng logic.",
    "buoc": [
      "Bước 1 (mở bài): dẫn nguyên văn ý kiến của 马云 trong ngoặc kép, rồi tỏ thái độ bằng khung 这个观点表面上……实际上…… hoặc ……的观点有一定的道理，然而……. Câu cuối mở bài nêu rõ: em KHÔNG đồng ý điều gì.",
      "Bước 2a (nhượng bộ có chừng mực): 不可否认的是 / 我承认……，但是…… — thừa nhận tuổi trẻ nên chịu khó; sau đó chỉ ra ý kiến kia 忽视了……的问题, 只是问题的一个侧面，并不全面.",
      "Bước 2b (phản chứng — phần quan trọng nhất): 按照这种逻辑，我们设想一下…… — đẩy lập luận “làm càng nhiều càng có phúc” tới kết luận vô lý (người kiệt sức, đột tử cũng là “có phúc”?). Thêm phản ví dụ: 我们可以举出……的反例 / ……的例子不胜枚举, và chỉ lỗi 以偏概全, 缺乏说服力.",
      "Bước 3 (nêu quan điểm mình): 在我看来 / 依我看……不是……，而是……; dùng 事实证明 / 由此可见 / 问题的实质是…… để chứng minh, rồi chốt bằng 既然……的说法不成立，那么正确的观点是…….",
      "Kết bài: một hai câu nâng ý (vai trò của luật lao động, của doanh nghiệp, của mỗi người trẻ). Tránh công kích cá nhân — phản bác QUAN ĐIỂM, không phản bác con người.",
      "Tự soát: khoảng 600 chữ; có đủ ba bước của 反证法; dùng ít nhất 6 khung câu của sách và 5 điểm ngữ pháp của bài (所谓……是指……, ……而已, 披着……的外衣, 无论是……抑或是……都……, 无非, 说到底, 固然……但是, 亦, ……与……是两码事)."
    ]
  },
  "de": "请用反证法反驳下面的观点。马云：“我个人认为，能做996是一种巨大的福气，很多公司、很多人想996都没有机会。如果你年轻的时候不996，你什么时候可以996？”",
  "prompt": "Hãy dùng phương pháp phản chứng để bác bỏ quan điểm sau. Mã Vân (Jack Ma): “Cá nhân tôi cho rằng, được làm 996 là một phúc lớn; rất nhiều công ty, rất nhiều người muốn 996 còn không có cơ hội. Nếu lúc còn trẻ bạn không 996, thì đến bao giờ bạn mới có thể 996?”",
  "dan": [
    {
      "hoi": "第一：提出对方的观点，并表明自己的态度。",
      "goiY": "有人认为，“……”。这个观点表面上……，实际上……。对此，我不能同意。"
    },
    {
      "hoi": "第二：分析对方的观点，举出反例。",
      "goiY": "不可否认的是……；但是，这只是问题的一个侧面……；按照这种逻辑，我们设想一下……；……是以偏概全；……缺乏说服力"
    },
    {
      "hoi": "第三：提出自己的观点。",
      "goiY": "在我看来，……不是……，而是……；实践证明……；既然……的说法不成立，那么正确的观点是……"
    }
  ],
  "tuNen": [
    "拼搏",
    "压榨",
    "熬夜",
    "亚健康",
    "英年早逝",
    "致命",
    "足额",
    "调休",
    "遏制",
    "机制",
    "体制",
    "刚需",
    "张弛有度",
    "冠冕堂皇",
    "所谓……是指……",
    "……而已",
    "披着……的外衣",
    "说到底",
    "固然……但是……",
    "……与……是两码事"
  ],
  "cauTruc": [
    {
      "ten": "这个观点表面上……，实际上……",
      "nhan": "Lật mặt trái",
      "vd": "这个观点表面上是在鼓励年轻人奋斗，实际上是在为过度加班找借口。",
      "khi": "Bước 1: nêu ý đối phương rồi chỉ ra bản chất thật của nó."
    },
    {
      "ten": "……的观点有一定的道理，然而……／我承认……，但是……／不可否认的是，……",
      "nhan": "Nhượng bộ trước",
      "vd": "不可否认的是，年轻时多拼一拼有好处，然而拼搏并不等于无限度地加班。",
      "khi": "Bước 1–2: thừa nhận phần hợp lý để lời phản bác khách quan, có sức nặng hơn."
    },
    {
      "ten": "……忽视了……的问题／这只是问题的一个侧面，并不全面",
      "nhan": "Chỉ chỗ phiến diện",
      "vd": "这种说法忽视了员工身心健康的问题，只看到了问题的一个侧面。",
      "khi": "Bước 2: chỉ ra đối phương bỏ sót điều gì."
    },
    {
      "ten": "这不过是一个暂时的／个别的／特殊的情况而已",
      "nhan": "Bác dẫn chứng",
      "vd": "靠拼命加班获得成功的人，不过是个别的情况而已。",
      "khi": "Khi đối phương lấy vài người thành công làm bằng chứng."
    },
    {
      "ten": "……难以让人信服／……缺乏说服力（可信度、科学性）／这个说法是无稽之谈（毫无道理可言、十分荒谬、让人费解）",
      "nhan": "Đánh giá lập luận",
      "vd": "“想996都没有机会”的说法缺乏说服力。",
      "khi": "Chọn mức độ cho phù hợp: 缺乏说服力 nhẹ nhàng; 无稽之谈 / 十分荒谬 rất nặng — chỉ dùng khi ý kia thật sự vô lý."
    },
    {
      "ten": "客观地讲，……／事实上（实际上），……",
      "nhan": "Đưa sự thật",
      "vd": "客观地讲，大多数求职者想要的是一份稳定的工作，而不是每天工作十二个小时。",
      "khi": "Đặt sự thật khách quan cạnh lời của đối phương."
    },
    {
      "ten": "按照这种逻辑，我们设想一下，……",
      "nhan": "Phản chứng",
      "vd": "按照这种逻辑，我们设想一下：如果加班越多越有福气，那么累倒在工位上的人岂不是最有福气的人？",
      "khi": "Bước 2 — cốt lõi của 反证法: đẩy logic của đối phương tới một kết luận phi lý."
    },
    {
      "ten": "我们可以举出……的反例／除此之外，……／……的例子不胜枚举／事实胜于雄辩",
      "nhan": "Phản ví dụ",
      "vd": "不靠加班也做得很成功的企业，这样的例子不胜枚举。",
      "khi": "Bước 2: đưa phản ví dụ, càng cụ thể càng thuyết phục."
    },
    {
      "ten": "……是以偏概全",
      "nhan": "Chỉ lỗi suy diễn",
      "vd": "用少数成功者的经历证明“996是福气”，是以偏概全。",
      "khi": "Khi đối phương lấy một bộ phận suy ra toàn bộ."
    },
    {
      "ten": "……不是……，而是……／在我看来（依我看），……",
      "nhan": "Nêu ý mình",
      "vd": "在我看来，真正的福气不是能加班，而是能健康、体面地工作。",
      "khi": "Bước 3: đưa ra quan điểm của mình rõ ràng, dứt khoát."
    },
    {
      "ten": "事实（实践、历史）证明，……／由此可见，……／根本上讲，……／问题的实质是……",
      "nhan": "Chứng minh, rút ra",
      "vd": "问题的实质是劳动者的权益能不能得到保障。",
      "khi": "Bước 3: dẫn chứng cho quan điểm của mình và đi tới bản chất vấn đề."
    },
    {
      "ten": "既然……的说法不成立，那么正确的观点是……／这意味着……",
      "nhan": "Câu chốt",
      "vd": "既然“996是福气”的说法不成立，那么正确的观点是：拼搏应该是自由的选择。",
      "khi": "Câu chốt của phản chứng: ý đối phương sai → quan điểm đúng là…."
    }
  ],
  "checklist": [
    "Mở bài đã dẫn ý kiến cần bác bỏ và tỏ rõ thái độ của em chưa?",
    "Có đủ ba bước của 反证法: nêu ý đối phương + thái độ → phân tích, phản ví dụ → quan điểm của mình chưa?",
    "Có câu phản chứng 按照这种逻辑，我们设想一下…… đẩy lập luận đối phương tới chỗ vô lý chưa?",
    "Đã dùng ít nhất 6 khung câu của sách (表面上……实际上 / 不可否认的是 / 以偏概全 / 缺乏说服力 / 既然……不成立 …) chưa?",
    "Đã dùng ít nhất 5 điểm ngữ pháp và 8 từ mới của bài chưa?",
    "Giọng văn có lịch sự, phản bác quan điểm chứ không công kích cá nhân; bài khoảng 600 chữ chưa?"
  ],
  "model": {
    "zh": "“996”真的是福气吗？\n有人认为：“能做996是一种巨大的福气，很多公司、很多人想996都没有机会。如果你年轻的时候不996，你什么时候可以996？”这个观点表面上是在鼓励年轻人奋斗，实际上却把自觉的拼搏和过度的加班混为一谈。对此，我不能同意。\n不可否认的是，年轻时多吃些苦、多学些本事，对一个人的成长固然有好处，也确实有人靠拼搏改变了命运。但是，这只是问题的一个侧面，并不全面。所谓“996”，是指每天从上午九点工作到晚上九点，每周工作六天。按照这种逻辑，我们设想一下：如果加班越多就越有福气，那么那些长期熬夜、身体处于亚健康状态，甚至英年早逝的程序员，难道也是最有福气的人吗？有调查显示，在三十岁至五十岁英年早逝的人群中，绝大多数人死于过度疲劳引起的致命疾病。这样的“福气”，恐怕谁都不想要。\n除此之外，“想996都没有机会”的说法也缺乏说服力。很多人找不到工作，问题的实质是就业机会不足，而不是大家都渴望加班。把求职者的无奈说成对996的向往，是以偏概全。再说，有些公司所谓的“奋斗文化”，无非是披着“梦想”和“情怀”的外衣，压榨员工的劳动而已。员工加了班，却拿不到足额的加班费，也得不到调休，这和自觉的拼搏压根儿是两码事。\n在我看来，年轻人当然应该努力，但努力不等于牺牲健康，更不等于放弃休息的权利。无论是刚毕业的大学生，抑或是工作多年的老员工，哪怕是创业公司的老板，都需要张弛有度的生活节奏。说到底，真正的福气不是“能996”，而是能在规定的时间里高效地工作，下班以后还有时间陪伴家人、读书、运动。实践证明，休息充足的员工效率更高，企业亦能因此走得更远。\n既然“996是福气”的说法不成立，那么正确的观点应该是：拼搏值得尊重，但它必须是个人自由的选择，并且要有法律和制度的保障。企业要按劳动法的规定发放加班工资，社会也要想办法遏制过度加班的现象。只有这样，年轻人的努力才不会被冠冕堂皇的口号绑架，奋斗也才能真正成为一种幸福。",
    "vn": "“996” có thật sự là phúc?\nCó người cho rằng: “Được làm 996 là một phúc lớn; rất nhiều công ty, rất nhiều người muốn 996 còn không có cơ hội. Nếu lúc còn trẻ bạn không 996, thì đến bao giờ bạn mới có thể 996?” Quan điểm này bề ngoài là khích lệ người trẻ phấn đấu, nhưng thực chất lại đánh đồng sự dốc sức tự giác với việc tăng ca quá mức. Về điều này, tôi không thể đồng ý.\nKhông thể phủ nhận rằng, lúc trẻ chịu khổ nhiều hơn, học thêm nhiều bản lĩnh hơn đương nhiên có lợi cho sự trưởng thành của mỗi người, và quả thật cũng có người nhờ dốc sức mà đổi đời. Nhưng đó chỉ là một mặt của vấn đề, chưa toàn diện. Cái gọi là “996” là làm từ chín giờ sáng đến chín giờ tối mỗi ngày, sáu ngày mỗi tuần. Theo logic ấy, ta thử hình dung: nếu càng tăng ca càng có phúc, thì những lập trình viên thức khuya triền miên, cơ thể rơi vào trạng thái cận bệnh, thậm chí ra đi khi còn trẻ, chẳng lẽ lại là những người có phúc nhất? Có khảo sát cho thấy, trong số những người mất sớm ở độ tuổi ba mươi đến năm mươi, tuyệt đại đa số chết vì bệnh hiểm nghèo do làm việc quá sức. Thứ “phúc” như vậy, e rằng chẳng ai muốn.\nNgoài ra, câu “muốn 996 cũng không có cơ hội” cũng thiếu sức thuyết phục. Nhiều người không tìm được việc, bản chất vấn đề là thiếu cơ hội việc làm, chứ không phải ai cũng khao khát được tăng ca. Biến sự bất lực của người tìm việc thành niềm khao khát 996 là lấy một phần suy ra toàn bộ. Hơn nữa, cái gọi là “văn hoá phấn đấu” ở một số công ty chẳng qua là khoác chiếc áo “ước mơ”, “tâm huyết” để vắt kiệt sức lao động của nhân viên mà thôi. Nhân viên tăng ca mà không được trả đủ tiền tăng ca, cũng chẳng được nghỉ bù — điều đó với sự dốc sức tự giác vốn dĩ là hai chuyện hoàn toàn khác nhau.\nTheo tôi, người trẻ đương nhiên phải nỗ lực, nhưng nỗ lực không đồng nghĩa với hy sinh sức khoẻ, càng không đồng nghĩa với từ bỏ quyền được nghỉ ngơi. Dù là sinh viên mới ra trường, hay nhân viên đã đi làm nhiều năm, thậm chí là ông chủ một công ty khởi nghiệp, ai cũng cần một nhịp sống biết lúc căng lúc chùng. Nói cho cùng, cái phúc thật sự không phải là “được làm 996”, mà là được làm việc hiệu quả trong thời gian quy định, tan làm vẫn còn thời gian ở bên gia đình, đọc sách, chơi thể thao. Thực tế chứng minh, nhân viên được nghỉ ngơi đầy đủ làm việc hiệu quả hơn, doanh nghiệp cũng nhờ vậy mà đi được xa hơn.\nĐã vậy thì cách nói “996 là phúc” không đứng vững, và quan điểm đúng phải là: dốc sức phấn đấu đáng được tôn trọng, nhưng đó phải là lựa chọn tự do của mỗi người và phải được pháp luật, chế độ bảo đảm. Doanh nghiệp phải trả lương tăng ca theo quy định của Luật Lao động, xã hội cũng phải tìm cách kiềm chế tình trạng tăng ca quá mức. Chỉ như vậy, nỗ lực của người trẻ mới không bị những khẩu hiệu nghe thì đường hoàng “bắt cóc”, và phấn đấu mới thật sự trở thành một niềm hạnh phúc.",
    "py": "“996” zhēn de shì fúqi ma?\nYǒurén rènwéi: “néng zuò 996 shì yì zhǒng jùdà de fúqi, hěn duō gōngsī, hěn duō rén xiǎng 996 dōu méiyǒu jīhuì. Rúguǒ nǐ niánqīng de shíhou bù 996, nǐ shénme shíhou kěyǐ 996?” Zhège guāndiǎn biǎomiàn shàng shì zài gǔlì niánqīngrén fèndòu, shíjìshang què bǎ zìjué de pīnbó hé guòdù de jiābān húnwéi-yìtán. Duì cǐ, wǒ bù néng tóngyì.\nBù kě fǒurèn de shì, niánqīng shí duō chī xiē kǔ, duō xué xiē běnshi, duì yí ge rén de chéngzhǎng gùrán yǒu hǎochu, yě quèshí yǒurén kào pīnbó gǎibiàn le mìngyùn. Dànshì, zhè zhǐshì wèntí de yí ge cèmiàn, bìng bù quánmiàn. Suǒwèi “996”, shì zhǐ měitiān cóng shàngwǔ jiǔ diǎn gōngzuò dào wǎnshang jiǔ diǎn, měi zhōu gōngzuò liù tiān. Ànzhào zhè zhǒng luójí, wǒmen shèxiǎng yíxià: rúguǒ jiābān yuè duō jiù yuè yǒu fúqi, nàme nàxiē chángqī áoyè, shēntǐ chǔyú yàjiànkāng zhuàngtài, shènzhì yīngnián-zǎoshì de chéngxùyuán, nándào yě shì zuì yǒu fúqi de rén ma? Yǒu diàochá xiǎnshì, zài sānshí suì zhì wǔshí suì yīngnián-zǎoshì de rénqún zhōng, jué dàduōshù rén sǐ yú guòdù píláo yǐnqǐ de zhìmìng jíbìng. Zhèyàng de “fúqi”, kǒngpà shuí dōu bù xiǎng yào.\nChú cǐ zhīwài, “xiǎng 996 dōu méiyǒu jīhuì” de shuōfǎ yě quēfá shuōfúlì. Hěn duō rén zhǎobudào gōngzuò, wèntí de shízhì shì jiùyè jīhuì bùzú, ér bú shì dàjiā dōu kěwàng jiābān. Bǎ qiúzhízhě de wúnài shuōchéng duì 996 de xiàngwǎng, shì yǐpiān-gàiquán. Zàishuō, yǒuxiē gōngsī suǒwèi de “fèndòu wénhuà”, wúfēi shì pīzhe “mèngxiǎng” hé “qínghuái” de wàiyī, yāzhà yuángōng de láodòng éryǐ. Yuángōng jiā le bān, què ná bu dào zú'é de jiābānfèi, yě dé bu dào tiáoxiū, zhè hé zìjué de pīnbó yàgēnr shì liǎng mǎ shì.\nZài wǒ kànlái, niánqīngrén dāngrán yīnggāi nǔlì, dàn nǔlì bù děngyú xīshēng jiànkāng, gèng bù děngyú fàngqì xiūxi de quánlì. Wúlùn shì gāng bìyè de dàxuéshēng, yìhuò shì gōngzuò duō nián de lǎo yuángōng, nǎpà shì chuàngyè gōngsī de lǎobǎn, dōu xūyào zhāngchí-yǒudù de shēnghuó jiézòu. Shuō dào dǐ, zhēnzhèng de fúqi bú shì “néng 996”, érshì néng zài guīdìng de shíjiān lǐ gāoxiào de gōngzuò, xiàbān yǐhòu hái yǒu shíjiān péibàn jiārén, dúshū, yùndòng. Shíjiàn zhèngmíng, xiūxi chōngzú de yuángōng xiàolǜ gèng gāo, qǐyè yì néng yīncǐ zǒu de gèng yuǎn.\nJìrán “996 shì fúqi” de shuōfǎ bù chénglì, nàme zhèngquè de guāndiǎn yīnggāi shì: pīnbó zhíde zūnzhòng, dàn tā bìxū shì gèrén zìyóu de xuǎnzé, bìngqiě yào yǒu fǎlǜ hé zhìdù de bǎozhàng. Qǐyè yào àn láodòngfǎ de guīdìng fāfàng jiābān gōngzī, shèhuì yě yào xiǎng bànfǎ èzhì guòdù jiābān de xiànxiàng. Zhǐyǒu zhèyàng, niánqīngrén de nǔlì cái bú huì bèi guānmiǎn-tánghuáng de kǒuhào bǎngjià, fèndòu yě cáinéng zhēnzhèng chéngwéi yì zhǒng xìngfú."
  }
};

var speakingData = {
  "intro": "Phần nói gồm <b>3 câu 课前思考</b> (suy nghĩ trước bài, tr. 227), và các đề của mục 学以致用 đơn vị 6: <b>话题一 · 千奇百怪新职业</b> (những nghề mới kỳ lạ), <b>新闻报告</b> (báo cáo một tin tức về 996) và <b>辩题一</b> (tranh luận: phấn đấu, dốc sức mới là giai điệu chủ đạo của đời người?). Bấm loa nghe câu hỏi, đọc gợi ý, rồi <b>tự ghi âm câu trả lời của mình trước</b>, nói 1–2 phút — đừng đọc theo câu mẫu. Cố gắng dùng: 所谓……是指…… · ……而已 · 披着……的外衣 · 无论是……抑或是……都…… · 说到底 · 固然……但是…… · ……亦…… · ……与……是两码事.",
  "questions": [
    {
      "q_zh": "在你们国家有没有所谓的“加班文化”？",
      "q_vn": "Ở nước em có cái gọi là “văn hoá tăng ca” không?",
      "hint": "Nói chung → nêu ngoại lệ; dùng 所谓……是指…… để định nghĩa; nói về đất nước mình nên rào đón: 据我了解 / 一般来说 / 在一些行业……",
      "sample": "所谓“加班文化”，是指把长时间加班当成一种理所当然的工作习惯。据我了解，在越南，大部分单位还是实行八小时工作制，一般来说没有“996”那么严重。不过，在一些忙碌的行业或者年底赶工的时候，加班也是常有的事，只是大多数人并不把它当成一种“文化”而已。",
      "sample_vn": "Cái gọi là “văn hoá tăng ca” là coi việc tăng ca dài giờ như một thói quen làm việc đương nhiên. Theo tôi biết, ở Việt Nam phần lớn cơ quan, đơn vị vẫn làm theo chế độ 8 tiếng, nói chung không nặng nề như “996”. Tuy vậy, ở một số ngành bận rộn hoặc lúc cuối năm chạy việc thì tăng ca cũng là chuyện thường, chỉ có điều đa số mọi người không coi đó là một thứ “văn hoá” mà thôi.",
      "note": "Mở bằng định nghĩa (所谓……是指……), rồi nói chung → ngoại lệ; kết bằng ……而已. Ôn 理所当然 (顶石 Bài 14)."
    },
    {
      "q_zh": "在你们国家哪些行业盛行“加班文化”？",
      "q_vn": "Ở nước em, những ngành nào thịnh hành “văn hoá tăng ca”?",
      "hint": "IT / 互联网、广告、金融、会计（年底）、服装加工、电子工厂（旺季）、医生护士…… — nêu ví dụ + lý do (赶工、订单、绩效考核)",
      "sample": "据我所知，互联网和广告行业加班比较多，因为项目上线的时间往往很紧；会计到了年底也特别忙。另外，一些服装厂、电子厂在订单多的旺季，工人常常要夜以继日地赶工。不过，加班多固然跟行业特点有关，但是说到底，还要看企业有没有合理的管理制度。",
      "sample_vn": "Theo tôi biết, ngành Internet và quảng cáo tăng ca khá nhiều vì thời hạn ra mắt dự án thường rất gấp; kế toán đến cuối năm cũng đặc biệt bận. Ngoài ra, một số xưởng may, nhà máy điện tử vào mùa cao điểm nhiều đơn hàng thì công nhân thường phải làm ngày làm đêm. Có điều, tăng ca nhiều đương nhiên có liên quan đến đặc thù ngành nghề, nhưng nói cho cùng còn phải xem doanh nghiệp có chế độ quản lý hợp lý hay không.",
      "note": "Liệt kê ngành + lý do, rồi nâng ý bằng 固然……但是…… và 说到底. Nói về nước mình nên dùng 据我所知 cho khách quan."
    },
    {
      "q_zh": "你更推崇哪种工作制？为什么？",
      "q_vn": "Em đề cao chế độ làm việc nào hơn? Vì sao?",
      "hint": "八小时工作制、双休、弹性工作制、远程办公、四天工作制…… — chọn một, nêu 2–3 lý do, so sánh với 996",
      "sample": "我更推崇弹性工作制。所谓弹性工作制，是指在完成工作任务的前提下，员工可以自己安排上下班的时间。这样既能提高效率，又能照顾家庭。我觉得，工作时间长与工作效率高是两码事，与其坐在办公室里熬时间，不如让大家张弛有度地工作。",
      "sample_vn": "Tôi đề cao chế độ làm việc linh hoạt hơn. Chế độ làm việc linh hoạt là với điều kiện hoàn thành nhiệm vụ, nhân viên được tự sắp xếp giờ đến và về. Như vậy vừa nâng cao hiệu suất, vừa lo được cho gia đình. Tôi cho rằng làm việc nhiều giờ và làm việc hiệu quả là hai chuyện khác nhau; thay vì ngồi ở văn phòng “câu giờ”, chi bằng để mọi người làm việc biết lúc căng lúc chùng.",
      "note": "Ôn 与其……不如…… (HSK 5); 熬时间 = ngồi cho hết giờ, “câu giờ”."
    },
    {
      "q_zh": "话题一：千奇百怪新职业。世界之大，无奇不有。所谓行行出状元，现在世界上的职业是千奇百怪，应有尽有。请认真查看以下职业的名字，猜猜这些职业都是做什么的？并说一说你认为哪些职业最奇葩，哪些职业最有趣？你还知道哪些奇葩或有趣的新职业呢？（闻香师、幸运饼干作家、地铁“推手”、职业“美人鱼”、数鱼师、夜班护送师、送葬者、鸡性别判定工作者、合法“抢银行”职业、天鹅守望者、僵尸装扮者）",
      "q_vn": "Chủ đề 1: Những nghề mới muôn hình vạn trạng. Thế giới rộng lớn, chuyện lạ gì cũng có; “nghề nào cũng có trạng nguyên”, nghề nghiệp trên đời ngày nay kỳ lạ đủ kiểu, muốn gì có nấy. Hãy xem kỹ tên các nghề sau, đoán xem họ làm gì? Em thấy nghề nào “dị” nhất, nghề nào thú vị nhất? Em còn biết nghề mới kỳ lạ hay thú vị nào nữa?",
      "hint": "Đoán nghĩa từ tên: 闻香师 (ngửi, thử mùi hương nước hoa / hương liệu) · 幸运饼干作家 (viết câu chúc trong bánh quy may mắn) · 地铁“推手” (đẩy khách vào toa tàu điện ngầm giờ cao điểm) · 职业“美人鱼” (biểu diễn nàng tiên cá dưới nước) · 数鱼师 (đếm cá di cư để theo dõi nguồn cá) · 夜班护送师 (đưa người đi đêm về nhà an toàn) · 送葬者 (người đưa tang thuê) · 鸡性别判定工作者 (phân biệt gà con trống mái) · 合法“抢银行” (thử tấn công hệ thống an ninh ngân hàng để tìm lỗ hổng) · 天鹅守望者 (trông nom, kiểm đếm đàn thiên nga) · 僵尸装扮者 (hoá trang xác sống ở khu vui chơi, phim trường). Dùng: 所谓……是指……；我觉得最奇葩的是……；说到底……",
      "sample": "我猜，所谓“闻香师”，是指专门用鼻子分辨各种香味、帮助设计香水的人；“地铁推手”应该是在上下班高峰时把乘客推进车厢的工作人员。我觉得最奇葩的是合法“抢银行”，听起来像犯罪，其实是银行请专业人员假装攻击自己的安全系统，找出漏洞而已。最有趣的可能是职业“美人鱼”，每天在水里表演，又美又辛苦。我还知道一种新职业叫“陪诊师”，专门陪老人去医院看病。说到底，社会有了新的需求，就会出现新的职业。",
      "sample_vn": "Tôi đoán, “闻香师” là người chuyên dùng mũi phân biệt các loại hương, giúp thiết kế nước hoa; “người đẩy ở tàu điện ngầm” chắc là nhân viên đẩy hành khách vào toa giờ cao điểm. Tôi thấy dị nhất là nghề “cướp ngân hàng” hợp pháp: nghe như phạm tội, thật ra là ngân hàng thuê chuyên gia giả vờ tấn công hệ thống an ninh của chính mình để tìm lỗ hổng mà thôi. Thú vị nhất có lẽ là “nàng tiên cá” chuyên nghiệp, ngày nào cũng biểu diễn dưới nước, vừa đẹp vừa vất vả. Tôi còn biết một nghề mới gọi là “người đi khám cùng” (陪诊师), chuyên đưa người già đi khám bệnh. Nói cho cùng, xã hội có nhu cầu mới thì sẽ xuất hiện nghề mới.",
      "note": "Nghĩa các nghề trong gợi ý là cách hiểu phổ biến — sách không giải thích, em cứ đoán và lý giải theo tên gọi. Cấu trúc: đoán 2–3 nghề → nghề dị nhất → nghề thú vị nhất → nghề em biết thêm → câu kết khái quát."
    },
    {
      "q_zh": "新闻报告：请你从网上查找最近的996工作制的新闻，阅读后，做一个PPT向全班同学报告这篇新闻。报告之前需要把这篇新闻中的关键词找出来，做一份生词表发给大家。",
      "q_vn": "Báo cáo tin tức: Hãy tìm trên mạng một tin gần đây về chế độ làm việc 996, đọc xong làm PPT báo cáo trước lớp. Trước khi báo cáo, tìm các từ khoá trong bản tin, làm một bảng từ mới phát cho cả lớp.",
      "hint": "Khung báo cáo: 新闻的来源和时间 → 主要内容（谁、做了什么、结果）→ 关键词（3–5个）→ 公众的反应 → 我的看法. Dùng: 据……报道；日前；一石激起千层浪；所谓……是指……；说到底",
      "sample": "我要报告的是一篇关于“996工作制”的新闻。据报道，日前有员工在网上爆料，说自己所在的公司长期要求员工晚上九点以后才能下班，周末也经常加班，却从来没有足额发放加班费。这件事一石激起千层浪，很多网友纷纷留言，说自己也有类似的经历。这篇新闻的关键词有“爆料”“足额”“调休”和“亚健康”。我认为，加班本身不一定是问题，说到底，问题在于企业有没有尊重员工的权利。",
      "sample_vn": "Tin tôi muốn báo cáo là một bản tin về “chế độ làm việc 996”. Theo tin cho biết, mới đây có nhân viên lên mạng tiết lộ rằng công ty mình lâu nay yêu cầu nhân viên sau chín giờ tối mới được về, cuối tuần cũng thường tăng ca, nhưng chưa bao giờ trả đủ tiền tăng ca. Chuyện này như hòn đá khuấy lên nghìn lớp sóng, rất nhiều cư dân mạng để lại bình luận, kể mình cũng từng gặp chuyện tương tự. Từ khoá của bản tin gồm “爆料”, “足额”, “调休” và “亚健康”. Tôi cho rằng bản thân việc tăng ca chưa hẳn là vấn đề; nói cho cùng, vấn đề là doanh nghiệp có tôn trọng quyền lợi của nhân viên hay không.",
      "note": "Câu mẫu là một bản tin giả định để luyện khung báo cáo; khi làm thật, em phải dùng tin có thật và ghi rõ nguồn, ngày đăng."
    },
    {
      "q_zh": "辩题一：有人说，奋斗与拼搏为社会作出贡献体现了人生的价值；也有人说，人生是一场单程旅行，奋斗的最终目的是提升生活品质，从而获得幸福感。奋斗与拼搏才是人生的主旋律，你同意吗？",
      "q_vn": "Tranh luận 1: Có người nói phấn đấu, dốc sức cống hiến cho xã hội mới thể hiện giá trị đời người; cũng có người nói đời người là chuyến đi một chiều, mục đích cuối cùng của phấn đấu là nâng cao chất lượng cuộc sống để có cảm giác hạnh phúc. “Phấn đấu và dốc sức mới là giai điệu chủ đạo của đời người” — em có đồng ý không?",
      "hint": "正方：同意（贡献社会、实现自我、时代热词）　反方：不同意（单程旅行、幸福感、张弛有度、慢生活）　Dùng: 固然……但是……；……与……是两码事；无论是……抑或是……都……；说到底",
      "sample": "我是反方，我不完全同意。拼搏固然能体现人生的价值，但是，人终究不是机器。如果把拼搏当成人生唯一的旋律，人很容易忘记为什么出发。在我看来，奋斗与幸福并不矛盾，可“为了奋斗而奋斗”与“为了幸福而奋斗”是两码事。无论是事业有成的人，抑或是普普通通的打工人，都需要张弛有度的生活。说到底，人生的主旋律应该是让自己和身边的人过得更好，拼搏只是其中重要的一段旋律而已。",
      "sample_vn": "Tôi ở phe phản đối, tôi không hoàn toàn đồng ý. Dốc sức đương nhiên thể hiện được giá trị đời người, nhưng con người rốt cuộc không phải cỗ máy. Nếu coi dốc sức là giai điệu duy nhất của đời mình, người ta rất dễ quên mình xuất phát vì điều gì. Theo tôi, phấn đấu và hạnh phúc không mâu thuẫn, nhưng “phấn đấu vì phấn đấu” và “phấn đấu vì hạnh phúc” là hai chuyện khác nhau. Dù là người thành đạt hay người làm công bình thường, ai cũng cần một cuộc sống biết lúc căng lúc chùng. Nói cho cùng, giai điệu chủ đạo của đời người nên là khiến bản thân và những người xung quanh sống tốt hơn; dốc sức chỉ là một đoạn giai điệu quan trọng trong đó mà thôi.",
      "note": "Tranh luận: nêu phe ngay câu đầu, nhượng bộ bằng 固然……但是……, phân biệt hai khái niệm bằng ……与……是两码事, kết bằng 说到底…… và ……而已."
    }
  ]
};

var listenExamData = {
  "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Sách 顶石 không có file nghe nên máy đọc thay: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu.",
  "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 16 (加班、996工作制、职场健康)",
  "items": [
    {
      "n": 1,
      "lines": [
        {
          "sp": "女",
          "zh": "你最近怎么天天熬夜？脸色这么差。"
        },
        {
          "sp": "男",
          "zh": "项目下周就要上线了，经理要求我们每天加班到十一点，周末也得来公司。"
        }
      ],
      "q": "男的为什么天天熬夜？",
      "qvn": "Vì sao người đàn ông ngày nào cũng thức khuya?",
      "opts": [
        "身体不舒服，睡不着",
        "项目快要上线了",
        "喜欢晚上工作",
        "周末要出去玩"
      ],
      "ans": 1,
      "why": "项目下周就要上线了 + 经理要求每天加班 → vì dự án sắp ra mắt.",
      "words": [
        "熬夜",
        "上线"
      ]
    },
    {
      "n": 2,
      "lines": [
        {
          "sp": "男",
          "zh": "听说你们公司国庆节加班有三倍工资？"
        },
        {
          "sp": "女",
          "zh": "规定上是这么写的，可实际上公司只让我们调休，加班费压根儿就没发过。"
        }
      ],
      "q": "关于女的的公司，可以知道什么？",
      "qvn": "Về công ty của người phụ nữ, có thể biết điều gì?",
      "opts": [
        "加班费足额发放",
        "国庆节不用加班",
        "实际上没发过加班费",
        "加班以后也不能调休"
      ],
      "ans": 2,
      "why": "压根儿就没发过 = chưa từng trả; chỉ cho 调休 (nghỉ bù).",
      "words": [
        "调休",
        "压根儿"
      ]
    },
    {
      "n": 3,
      "lines": [
        {
          "sp": "女",
          "zh": "小王才三十岁就查出了高血压。"
        },
        {
          "sp": "男",
          "zh": "他那个工作太拼了，常年处于亚健康状态。我劝他悠着点儿，他总说年轻就是资本。"
        }
      ],
      "q": "男的劝小王什么？",
      "qvn": "Người đàn ông khuyên Tiểu Vương điều gì?",
      "opts": [
        "多加班多挣钱",
        "别太拼了",
        "赶快换工作",
        "马上去医院"
      ],
      "ans": 1,
      "why": "悠着点儿 = thong thả, đừng làm quá sức → 别太拼了.",
      "words": [
        "亚健康",
        "悠着点儿"
      ]
    },
    {
      "n": 4,
      "lines": [
        {
          "sp": "男",
          "zh": "你觉得这台电脑怎么样？"
        },
        {
          "sp": "女",
          "zh": "配置不算最高，可价格便宜了将近一半，性价比很高，我觉得挺适合学生用的。"
        }
      ],
      "q": "女的觉得这台电脑怎么样？",
      "qvn": "Người phụ nữ thấy chiếc máy tính này thế nào?",
      "opts": [
        "配置是最高的",
        "价格太贵了",
        "性价比很高",
        "不适合学生"
      ],
      "ans": 2,
      "why": "Cấu hình không cao nhất nhưng rẻ gần một nửa → 性价比很高.",
      "words": [
        "性价比"
      ]
    },
    {
      "n": 5,
      "lines": [
        {
          "sp": "女",
          "zh": "员工在网上爆料以后，公司是什么态度？"
        },
        {
          "sp": "男",
          "zh": "一开始矢口否认，后来证据越来越多，才承认确实存在超时工作的问题，还说会尽快改进。"
        }
      ],
      "q": "公司的态度有什么变化？",
      "qvn": "Thái độ của công ty thay đổi thế nào?",
      "opts": [
        "一直不承认",
        "先否认，后承认",
        "一开始就承认了",
        "始终没有回应"
      ],
      "ans": 1,
      "why": "一开始矢口否认 → 后来……才承认: trước chối, sau nhận.",
      "words": [
        "爆料",
        "矢口否认"
      ]
    },
    {
      "n": 6,
      "lines": [
        {
          "sp": "男",
          "zh": "你为什么从大公司辞职，去了一家初创公司？"
        },
        {
          "sp": "女",
          "zh": "工资是低了点儿，但工作时间灵活。我更看重工作和生活的平衡，在我看来，钱多和过得幸福是两码事。"
        }
      ],
      "q": "女的为什么去初创公司？",
      "qvn": "Vì sao người phụ nữ chuyển sang công ty khởi nghiệp?",
      "opts": [
        "工资比以前高",
        "想自己当老板",
        "更看重工作和生活的平衡",
        "大公司把她辞退了"
      ],
      "ans": 2,
      "why": "我更看重工作和生活的平衡; 钱多和过得幸福是两码事.",
      "words": [
        "初创",
        "两码事"
      ]
    }
  ]
};

var situationData = {
  "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói, em nói khác mà đúng yêu cầu vẫn được.",
  "items": [
    {
      "scene": "Đồng nghiệp rủ em ở lại văn phòng tới 10 giờ tối dù chẳng còn việc gì, chỉ để “ghi điểm” với sếp.",
      "a": {
        "sp": "Đồng nghiệp",
        "zh": "大家都还没走，我们也再待一会儿吧，让经理看看我们多努力。",
        "vn": "Mọi người còn chưa về, mình cũng ngồi thêm lát nữa đi, cho sếp thấy bọn mình chăm thế nào."
      },
      "need": [
        "Dùng ……而已",
        "Dùng ……与……是两码事"
      ],
      "sample": "没事做还坐在这儿，只是做做样子而已。认真工作与在办公室待得久是两码事，今天的任务完成了，我们就可以下班。",
      "sampleVn": "Hết việc mà vẫn ngồi đây thì chỉ là làm màu thôi. Làm việc nghiêm túc với ngồi lâu ở văn phòng là hai chuyện khác nhau; xong nhiệm vụ hôm nay rồi thì mình về được.",
      "tip": "……而已 làm nhẹ giọng (chỉ là… thôi), không làm bạn mất lòng; 两码事 tách hai khái niệm hay bị đánh đồng.",
      "samplePy": "Méishì zuò hái zuò zài zhèr, zhǐshì zuòzuo yàngzi éryǐ. Rènzhēn gōngzuò yǔ zài bàngōngshì dāi de jiǔ shì liǎng mǎ shì, jīntiān de rènwu wánchéng le, wǒmen jiù kěyǐ xiàbān."
    },
    {
      "scene": "Sếp nói với cả nhóm: “Công ty mới khởi nghiệp, mọi người chịu khó làm 996 một thời gian nhé.” Em thay mặt nhóm trả lời khéo.",
      "a": {
        "sp": "Sếp",
        "zh": "公司刚起步，大家辛苦一点，先996一段时间吧。",
        "vn": "Công ty mới khởi đầu, mọi người vất vả chút, làm 996 một thời gian trước đã nhé."
      },
      "need": [
        "Dùng 固然……但是……",
        "Dùng 足额 hoặc 调休"
      ],
      "sample": "公司初创阶段，大家多付出一些固然是应该的，但是也希望公司能按规定足额发放加班费，或者安排调休，这样大家才能干得长久。",
      "sampleVn": "Giai đoạn công ty mới thành lập, mọi người bỏ thêm công sức đương nhiên là nên, nhưng cũng mong công ty trả đủ tiền tăng ca theo quy định hoặc sắp xếp nghỉ bù, như vậy mọi người mới gắn bó lâu dài được.",
      "tip": "Nói với cấp trên: thừa nhận trước bằng 固然, rồi mới đề nghị — lịch sự mà vẫn rõ quyền lợi.",
      "samplePy": "Gōngsī chūchuàng jiēduàn, dàjiā duō fùchū yìxiē gùrán shì yīnggāi de, dànshì yě xīwàng gōngsī néng àn guīdìng zú'é fāfàng jiābānfèi, huòzhě ānpái tiáoxiū, zhèyàng dàjiā cáinéng gàn de chángjiǔ."
    },
    {
      "scene": "Mẹ gọi video, thấy em gầy đi vì dạo này làm việc khuya.",
      "a": {
        "sp": "Mẹ",
        "zh": "你最近怎么又瘦了？是不是天天熬夜？",
        "vn": "Dạo này sao con lại gầy đi thế? Có phải đêm nào cũng thức khuya không?"
      },
      "need": [
        "Dùng 悠着点儿",
        "Dùng 亚健康"
      ],
      "sample": "妈，最近项目紧，确实熬了几次夜。我也知道长期这样容易亚健康，以后我会悠着点儿，按时吃饭、按时睡觉，您放心吧。",
      "sampleVn": "Mẹ ơi, dạo này dự án gấp nên con có thức khuya mấy lần thật. Con cũng biết cứ thế mãi dễ bị cận bệnh, sau này con sẽ thong thả hơn, ăn đúng bữa, ngủ đúng giờ, mẹ yên tâm nhé.",
      "tip": "悠着点儿 là khẩu ngữ phương Bắc, rất hợp khi nói chuyện trong nhà; 亚健康 là từ báo chí nhưng giờ dùng phổ biến.",
      "samplePy": "Mā, zuìjìn xiàngmù jǐn, quèshí áo le jǐ cì yè. Wǒ yě zhīdao chángqī zhèyàng róngyì yàjiànkāng, yǐhòu wǒ huì yōuzhe diǎnr, ànshí chīfàn, ànshí shuìjiào, nín fàngxīn ba."
    },
    {
      "scene": "Một người bạn Trung Quốc nói: “Nghe nói người Việt bây giờ cũng làm 996 cả rồi.” Em đính chính nhẹ nhàng.",
      "a": {
        "sp": "Bạn Trung Quốc",
        "zh": "听说现在越南人也都996了？",
        "vn": "Nghe nói bây giờ người Việt cũng 996 hết rồi à?"
      },
      "need": [
        "Dùng 所谓……是指……",
        "Dùng 并非 (ôn 顶石 Bài 8)"
      ],
      "sample": "所谓“996”，是指每天早上九点工作到晚上九点、一周工作六天。据我了解，这种情况在越南并非普遍，大多数单位还是八小时工作制，不过有些行业加班确实比较多。",
      "sampleVn": "“996” là làm từ chín giờ sáng đến chín giờ tối, mỗi tuần sáu ngày. Theo tôi biết, tình trạng đó ở Việt Nam không phổ biến; phần lớn cơ quan vẫn làm 8 tiếng, có điều vài ngành đúng là tăng ca khá nhiều.",
      "tip": "Định nghĩa trước để hai bên hiểu cùng một khái niệm, rồi đính chính bằng 并非; nói về nước mình nên rào: 据我了解, 有些行业.",
      "samplePy": "Suǒwèi “996”, shì zhǐ měitiān zǎoshang jiǔ diǎn gōngzuò dào wǎnshang jiǔ diǎn, yì zhōu gōngzuò liù tiān. Jù wǒ liǎojiě, zhè zhǒng qíngkuàng zài Yuènán bìngfēi pǔbiàn, dàduōshù dānwèi háishi bā xiǎoshí gōngzuòzhì, búguò yǒuxiē hángyè jiābān quèshí bǐjiào duō."
    },
    {
      "scene": "Trong giờ thảo luận, một bạn nói: “Lương cao thì làm bao nhiêu giờ cũng đáng.”",
      "a": {
        "sp": "Bạn cùng lớp",
        "zh": "只要工资高，加多少班都值得。",
        "vn": "Miễn lương cao thì tăng ca bao nhiêu cũng đáng."
      },
      "need": [
        "Dùng 无论是……抑或是……都……",
        "Dùng 说到底"
      ],
      "sample": "我不太同意。无论是工资高的岗位，抑或是工资低的岗位，员工都需要休息。说到底，钱挣得再多，也买不回失去的健康。",
      "sampleVn": "Mình không đồng ý lắm. Dù là vị trí lương cao hay lương thấp, nhân viên đều cần nghỉ ngơi. Nói cho cùng, kiếm được bao nhiêu tiền cũng không mua lại được sức khoẻ đã mất.",
      "tip": "Phản bác trong thảo luận: nêu thái độ (我不太同意) → lý lẽ bao quát (无论是……抑或是……都) → chốt bản chất (说到底).",
      "samplePy": "Wǒ bú tài tóngyì. Wúlùn shì gōngzī gāo de gǎngwèi, yìhuò shì gōngzī dī de gǎngwèi, yuángōng dōu xūyào xiūxi. Shuō dào dǐ, qián zhèng de zài duō, yě mǎi bù huí shīqù de jiànkāng."
    }
  ]
};

var registerData = {
  "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài 16 là văn xã luận báo chí: 亦, 抑或, 而已, 所谓……是指……, 遏制, 呼吁 rất “văn viết”; còn 累成狗, 悠着点儿, 压根儿, 两码事 lại là khẩu ngữ, tiếng lóng mạng.",
  "items": [
    {
      "scene": "Một bài xã luận trên báo về tình trạng tăng ca.",
      "a": "过度加班的现象亟须遏制。",
      "b": "加班太多了，真得好好管管了。",
      "better": "a",
      "why": "Xã luận cần văn viết: 亟须 (cần gấp) + 遏制 + 现象 trang trọng, súc tích. Câu b là giọng nói chuyện."
    },
    {
      "scene": "Em nhắn tin cho bạn thân sau một tuần tăng ca liên tục.",
      "a": "这周天天加班，累成狗了！",
      "b": "本周持续加班，本人身心俱疲。",
      "better": "a",
      "why": "累成狗 là tiếng lóng mạng, giọng tự giễu (注释 1 của sách) — rất hợp tin nhắn bạn bè. Câu b như công văn, nghe buồn cười."
    },
    {
      "scene": "Thông báo chính thức của phòng nhân sự gửi toàn công ty.",
      "a": "国庆来加班的，回头可以补休几天哈。",
      "b": "国庆期间加班的员工，节后可申请调休。",
      "better": "b",
      "why": "Thông báo chính thức: 期间, 可申请调休 chuẩn mực. Câu a có 回头, 哈 — giọng nói miệng."
    },
    {
      "scene": "Giờ nghỉ trưa, em nói với đồng nghiệp thân về chuyện cậu ấy nhận thêm việc.",
      "a": "你压根儿就不该答应他。",
      "b": "你从根本上不应当应允其要求。",
      "better": "a",
      "why": "Nói chuyện thân mật: 压根儿 (khẩu ngữ) tự nhiên. Câu b dùng 应当, 应允, 其 — quá văn viết."
    },
    {
      "scene": "Em viết bài nghị luận nộp cho cô giáo.",
      "a": "自觉拼搏与压榨加班是两码事。",
      "b": "自己愿意拼和老板逼着加班，那根本不是一回事儿嘛。",
      "better": "a",
      "why": "Bài nghị luận: 自觉拼搏 / 压榨加班 là từ ngữ khái quát, đối xứng. Câu b có 嘛, 一回事儿 — khẩu ngữ. (两码事 vốn hơi khẩu ngữ, nhưng đặt trong câu văn viết như bài khoá vẫn được.)"
    },
    {
      "scene": "Bà nội dặn cháu trước khi cháu lên thành phố đi làm.",
      "a": "别太累着，悠着点儿干。",
      "b": "工作宜张弛有度，切勿过度劳累。",
      "better": "a",
      "why": "Lời bà dặn: 悠着点儿, 别太累着 thân thương, tự nhiên. Câu b (宜, 切勿 — ôn 顶石 Bài 10) giống khẩu hiệu dán tường."
    }
  ]
};

var retellData = {
  "intro": "Kể lại nội dung bài khoá bằng lời của chính em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý từng bước, bấm ghi âm rồi kể liền một mạch khoảng 2–3 phút, như thể em là bình luận viên đang trình bày một bài xã luận trên đài.",
  "outline": [
    {
      "step": "“996.ICU”项目是怎么回事？引起了什么反响？",
      "cue": "有人在……平台上发起……，以此抵制……；此举……响应；一石激起千层浪；所谓“996”，是指……",
      "words": [
        "代码",
        "托管",
        "抵制",
        "响应",
        "一石激起千层浪",
        "所谓……是指……"
      ]
    },
    {
      "step": "民间有哪些抱怨？有的公司是怎么要求员工加班的？",
      "cue": "被猝死、累成狗；每月加班要满100小时；谎称……；只是……而已；熬夜险；夜以继日；披着……的外衣",
      "words": [
        "猝死",
        "显性",
        "控诉",
        "谎称",
        "机制",
        "而已",
        "熬夜",
        "夜以继日",
        "披着……的外衣",
        "招摇"
      ]
    },
    {
      "step": "社会上有什么呼声？涉事企业负责人是什么态度？",
      "cue": "两会上呼吁遏制……；耸人听闻；层出不穷；匪夷所思；一是矢口否认，二是……，三是不以为耻、反以为荣",
      "words": [
        "呼吁",
        "遏制",
        "耸人听闻",
        "层出不穷",
        "匪夷所思",
        "涉事",
        "爆料",
        "申诉",
        "矢口否认",
        "不以为耻、反以为荣"
      ]
    },
    {
      "step": "文章用哪些数字说明问题？",
      "cue": "48小时以上占21.6%；足额加班费或调休仅占44%；76%白领亚健康；英年早逝的人中95.7%……；休闲时间仅2.27小时",
      "words": [
        "姿态",
        "足额",
        "调休",
        "亚健康",
        "英年早逝",
        "致命"
      ]
    },
    {
      "step": "为什么要关注过劳加班？“996”为什么日益蔓延？",
      "cue": "无论是……抑或是……哪怕是……都……；之所以……，说到底，无非是两个症结：法律责任的缺位、文化价值的错位；固然……但是……；两码事",
      "words": [
        "抑或",
        "性价比",
        "柴米油盐",
        "国计民生",
        "症结",
        "举证",
        "禁绝",
        "过劳死",
        "肆无忌惮",
        "错位",
        "终究",
        "压榨",
        "两码事"
      ]
    },
    {
      "step": "作者认为应该怎么做？他的结论是什么？",
      "cue": "当务之急……劳动定额和过劳立法；人不是定好闹钟的机器；按时足额发放加班工资；冠冕堂皇的借口；抛开收获谈付出都是耍流氓",
      "words": [
        "当务之急",
        "工时",
        "定额",
        "体制",
        "机制",
        "刚需",
        "冠冕堂皇",
        "耍流氓"
      ]
    }
  ],
  "checklist": [
    "Kể đủ 6 phần theo đúng thứ tự bài khoá chưa?",
    "Phần 1–2 có dùng 所谓……是指……, 一石激起千层浪, ……而已, 披着……的外衣 không?",
    "Phần 3 có kể được ba “chiêu” của lãnh đạo doanh nghiệp (矢口否认 / 家务事 / 不以为耻、反以为荣) không?",
    "Phần 4–5 có nêu được ít nhất ba con số và hai “nút thắt” (法律责任的缺位、文化价值的错位) với 说到底, 无非, 固然……但是……, 两码事 không?",
    "Phần kết có nêu được đề xuất của tác giả (劳动定额、过劳立法、足额发放加班工资) — và em kể bằng LỜI MÌNH chứ không đọc thuộc?"
  ]
};

var sgkData = [
  {
    "kieu": "kho",
    "dapSgk": false,
    "de": "选择合适的成语填空（趁热打铁 一）",
    "vn": "Chọn thành ngữ thích hợp điền vào chỗ trống (Luyện tập 1). Sách không in đáp án — dưới đây là đáp án gợi ý.",
    "tu": [
      "当务之急",
      "肆无忌惮",
      "国计民生",
      "英年早逝",
      "耸人听闻",
      "柴米油盐",
      "张弛有度",
      "杞人忧天",
      "冠冕堂皇",
      "匪夷所思"
    ],
    "cau": [
      {
        "s": "工作就是这样，有时得加班加点，有时则要悠着点儿，这就是所谓的＿＿。",
        "dap": [
          "张弛有度"
        ],
        "giai": "Lúc căng (加班加点) lúc chùng (悠着点儿) → 张弛有度; đúng câu bài khoá “悠着点儿”“慢生活”亦是张弛有度的生活节奏."
      },
      {
        "s": "十年树木，百年树人，办好教育是我们的＿＿，也是我们的百年大计。",
        "dap": [
          "当务之急"
        ],
        "giai": "是我们的 + danh từ; “việc cấp bách trước mắt” đối với 百年大计 (kế lâu dài) → 当务之急 (đúng câu ví dụ (3) của sách)."
      },
      {
        "s": "如果没有法制，不法分子就会为所欲为，＿＿地做出危害国家和人民利益的坏事来。",
        "dap": [
          "肆无忌惮"
        ],
        "giai": "Trạng ngữ + 地, nghĩa “không kiêng dè gì” nối tiếp 为所欲为 → 肆无忌惮地."
      },
      {
        "s": "爱情虽然甜蜜，回到现实，我们会为生活中的＿＿和一些琐碎的家务事烦恼，这时我们也许会怀疑爱情是否已经结束了。",
        "dap": [
          "柴米油盐"
        ],
        "giai": "Chuyện cơm áo gạo tiền đi đôi với 琐碎的家务事 → 柴米油盐."
      },
      {
        "s": "有人看到现在社会风气不好，就担心要出大乱子，这真是＿＿。",
        "dap": [
          "杞人忧天"
        ],
        "giai": "Lo chuyện không đáng lo → 杞人忧天 (lo bò trắng răng) — thành ngữ đã học ở 顶石 Bài 11 và xuất hiện trong bài khoá: 这当然不是杞人忧天."
      },
      {
        "s": "对于有关＿＿这样的大事，改革必须慎之又慎。",
        "dap": [
          "国计民生"
        ],
        "giai": "有关国计民生的大事 = việc lớn liên quan đến kinh tế đất nước và đời sống nhân dân."
      },
      {
        "s": "最近发生了好几起＿＿的枪支犯罪，令人忧心忡忡。",
        "dap": [
          "耸人听闻"
        ],
        "giai": "Định ngữ cho vụ án gây kinh hoàng, khiến người nghe chấn động → 耸人听闻的…犯罪."
      },
      {
        "s": "他光会说些＿＿的大话，能不能做到又是另外一回事。",
        "dap": [
          "冠冕堂皇"
        ],
        "giai": "Lời nói nghe rất kêu, rất đạo mạo nhưng không làm được → 冠冕堂皇的大话 (nghĩa chê)."
      },
      {
        "s": "在千里之外的专家指导当地医生成功实施了一台手术，真令人＿＿。",
        "dap": [
          "匪夷所思"
        ],
        "giai": "Ở cách nghìn dặm mà chỉ đạo mổ thành công → vượt ngoài sức tưởng tượng thông thường: 令人匪夷所思. Ở câu này thành ngữ mang sắc thái kinh ngạc (khó tin nổi), không phải chê. Còn lại một thành ngữ khác (英年早逝) dành cho câu 10."
      },
      {
        "s": "海子是位极有才华的诗人，却不幸＿＿，令人叹息。",
        "dap": [
          "英年早逝"
        ],
        "giai": "Nhà thơ tài hoa mà 不幸 + mất khi còn trẻ → 英年早逝 (Hải Tử mất năm 25 tuổi)."
      }
    ]
  },
  {
    "kieu": "ab",
    "dapSgk": false,
    "de": "选择最合适的词语填空（趁热打铁 二）",
    "vn": "Chọn từ thích hợp nhất điền vào chỗ trống (Luyện tập 2). Sách không in đáp án — dưới đây là đáp án gợi ý.",
    "cau": [
      {
        "s": "五六十年代，一批血气方刚的青年（　）国家的号召，自愿报名支援边疆建设。",
        "opts": [
          "A. 答应",
          "B. 响应",
          "C. 反应",
          "D. 反响"
        ],
        "ans": 1,
        "giai": "响应 + 号召 là kết hợp cố định (hưởng ứng lời kêu gọi). 答应 = nhận lời một người cụ thể; 反应 = phản ứng; 反响 = tiếng vang (danh từ), không mang tân ngữ."
      },
      {
        "s": "听了受害人的（　），警察都气得不行。",
        "opts": [
          "A. 控诉",
          "B. 指控",
          "C. 告诉",
          "D. 上诉"
        ],
        "ans": 0,
        "giai": "受害人的控诉 = lời kể tội, tố cáo đầy phẫn uất của người bị hại → khiến cảnh sát phẫn nộ. 指控 thường là lời buộc tội (của bên tố tụng) đối với nghi phạm, không gợi cảm xúc; 告诉 = nói cho biết; 上诉 = kháng cáo lên toà cấp trên."
      },
      {
        "s": "天外有天，人外有人，无论什么时候，都要放低（　），才能走得更远。",
        "opts": [
          "A. 姿势",
          "B. 态度",
          "C. 姿态",
          "D. 状态"
        ],
        "ans": 2,
        "giai": "放低姿态 = hạ mình, khiêm tốn — cụm cố định (词语搭配 của bài). 姿势 = tư thế cơ thể; 态度 không đi với 放低; 状态 = trạng thái."
      },
      {
        "s": "现代社会婚姻自主，父母不能一味要求子女（　）自己的意愿。",
        "opts": [
          "A. 遵守",
          "B. 听从",
          "C. 遵命",
          "D. 遵从"
        ],
        "ans": 3,
        "giai": "遵从 + 意愿 (nghe theo ý muốn của người trên) — từ mới của bài, văn viết. 遵守 đi với luật lệ, quy định; 遵命 là nội động từ (tuân lệnh), không mang tân ngữ; 听从 hay đi với 安排 / 劝告 / 指挥, với 意愿 kém tự nhiên hơn."
      },
      {
        "s": "人生就是一个选择的过程，只有那些清楚自己的方向和价值（　）的人，才能够活得明白和自在。",
        "opts": [
          "A. 取向",
          "B. 趋向",
          "C. 选取",
          "D. 指向"
        ],
        "ans": 0,
        "giai": "价值取向 là cụm cố định (định hướng giá trị) — từ mới của bài. 趋向 = xu hướng (của sự vật phát triển); 选取 là động từ; 指向 = hướng về."
      }
    ]
  },
  {
    "kieu": "gx",
    "dapSgk": false,
    "de": "用所给的词语和句型回答问题（趁热打铁 三）",
    "vn": "Dùng từ và mẫu câu cho sẵn trả lời câu hỏi (Luyện tập 3). Sách không in đáp án — dưới đây là câu trả lời gợi ý; em trả lời theo ý mình, chỉ cần dùng đúng từ / mẫu câu.",
    "cau": [
      {
        "s": "“996.ICU”指的是什么？（所谓……是指……）",
        "tu": "所谓……是指……",
        "dap": "所谓“996.ICU”，是指有人在代码托管平台上发起的一个项目，意思是“工作996，生病ICU”，以此抵制互联网公司超时工作。而“996”是指每天上午9点工作到晚上9点，每周工作6天。",
        "giai": "所谓 + khái niệm cần giải thích，是指 + định nghĩa. Nên giải thích cả “996” lẫn “ICU” (phòng hồi sức) để người nghe hiểu ý châm biếm."
      },
      {
        "s": "为何要关注过劳加班的年轻人？（无论是……抑或是……哪怕是……都……）",
        "tu": "无论是……抑或是……哪怕是……都……",
        "dap": "无论是从劳动力红利终结的现实来看，抑或是从健康中国战略的性价比来说，哪怕只是为了照顾好柴米油盐的小日子，关注过劳加班的年轻人都是必要的，这体现了文明社会对国计民生的关切。",
        "giai": "Ba vế điều kiện nối bằng 无论是 / 抑或是 / 哪怕是 (vế 哪怕是 là mức thấp nhất, “thậm chí chỉ là”), kết quả không đổi đặt sau 都."
      },
      {
        "s": "996工作制日益普遍的原因何在？（……之所以……，说到底……，无非是……）",
        "tu": "之所以……，说到底……，无非是……",
        "dap": "996工作制之所以日益普遍，说到底，无非是两个原因：一是法律责任的缺位，举证难、认定难、违法成本低；二是文化价值的错位，有人把压榨加班当成了拼搏奋斗。",
        "giai": "之所以 + kết quả (ôn 顶石 Bài 14); 说到底 dẫn tới bản chất; 无非是 thu hẹp lại “chỉ có” hai nguyên nhân rồi liệt kê 一是……二是……."
      },
      {
        "s": "拼搏与压榨有何区别？（……与……是两码事）",
        "tu": "……与……是两码事",
        "dap": "自觉拼搏与压榨加班是两码事：前者是个人自由的选择，是为了自己的理想主动付出；后者是企业强制员工服从，员工往往得不到足额的加班费和应有的休息。",
        "giai": "Nêu khung 两码事 trước, sau đó dùng 前者……后者…… để chỉ ra khác biệt cụ thể — giống cách bài khoá lập luận."
      }
    ]
  },
  {
    "kieu": "kho",
    "dapSgk": false,
    "de": "用所给的词语填空（趁热打铁 四）",
    "vn": "Dùng từ cho sẵn điền vào đoạn văn (Luyện tập 4). Sách không in đáp án — dưới đây là đáp án gợi ý.",
    "tu": [
      "亚健康",
      "悠着点儿",
      "过劳死",
      "压榨",
      "症结",
      "猝死"
    ],
    "cau": [
      {
        "s": "日前，又一程序员在公司＿＿，引发了人们的广泛讨论。人们意识到，加班熬夜造成＿＿并不是杞人忧天，虽然人们常说年轻就是资本，但也需要＿＿。实际上，鲜有年轻人真正想“用命换钱”，＿＿在于，许多企业披着“忠诚”和“敬业”的外衣肆无忌惮地＿＿员工，因此员工不得不超负荷工作，以至于身体常年处于＿＿状态。",
        "dap": [
          "猝死",
          "过劳死",
          "悠着点儿",
          "症结",
          "压榨",
          "亚健康"
        ],
        "giai": "① 在公司猝死 (đột tử tại công ty — sự việc cụ thể); ② 加班熬夜造成过劳死 (hậu quả của làm việc quá sức — đúng định nghĩa 过劳死); ③ 但也需要悠着点儿 (đối lập với 年轻就是资本); ④ 症结在于 (mấu chốt nằm ở); ⑤ 肆无忌惮地压榨员工 (bóc lột nhân viên); ⑥ 处于亚健康状态. Ô ① và ② về nghĩa có thể đổi chỗ, nhưng cách điền trên sát nghĩa từ nhất: 猝死 tả cái chết đột ngột, 过劳死 nhấn nguyên nhân do làm việc quá sức."
      }
    ]
  }
];

