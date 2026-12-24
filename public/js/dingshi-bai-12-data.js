// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 12: 算法时代：谁是你的菜？ (Thời đại thuật toán: Ai là “gu” của bạn?)
// 第4单元 科技篇 · 课文三 · Nguồn: 顶石中文 (tr. PDF 155–166) + 学以致用 đơn vị 4 (tr. 167–175: 话题三, 话题四, 辩题三–四, 明察暗访)
// 47 từ mới (* = từ mở rộng) · 20 điểm ngữ pháp (10 重点句型与词汇 + 10 成语/俗语) · 3 phần 趁热打铁
// ══════════════════════════════════════════

var vocabData = [
 {
  "n": 1,
  "zh": "算法",
  "py": "suànfǎ",
  "pos": "Danh từ",
  "vn": "thuật toán; (Internet) thuật toán đề xuất",
  "hv": "toán pháp",
  "em": "🧮",
  "lesson": 1,
  "explain": [
   "Thuật ngữ Internet, thường chỉ thuật toán đề xuất (推荐算法): dùng các phép toán để suy đoán ra thứ người dùng có thể thích (通过一些数学算法，推测出用户可能喜欢的东西).",
   "Tên bài 算法时代 = “thời đại thuật toán”. Hán Việt “toán pháp” không dùng; tiếng Việt nói “thuật toán” — báo mạng Việt hay viết “thuật toán của nền tảng”, “bị thuật toán dẫn dắt”."
  ],
  "usage": "Hay gặp: 推荐算法 (thuật toán đề xuất), 算法时代, 算法推荐, 平台的算法, 优化算法. (từ mở rộng *)",
  "collo": [
   "推荐算法",
   "算法时代",
   "算法推荐",
   "平台的算法"
  ],
  "ex_zh": "算法时代：谁是你的菜？",
  "ex_py": "Suànfǎ shídài: shuí shì nǐ de cài?",
  "ex_vn": "Thời đại thuật toán: ai là “gu” của bạn?",
  "exList": [
   {
    "zh": "算法时代：谁是你的菜？",
    "py": "Suànfǎ shídài: shuí shì nǐ de cài?",
    "vn": "Thời đại thuật toán: ai là “gu” của bạn?"
   },
   {
    "zh": "短视频平台的算法很懂用户，刷了几条就停不下来。",
    "py": "Duǎn shìpín píngtái de suànfǎ hěn dǒng yònghù, shuā le jǐ tiáo jiù tíng bu xiàlai.",
    "vn": "Thuật toán của nền tảng video ngắn rất hiểu người dùng, lướt vài clip là không dừng lại được."
   },
   {
    "zh": "有人担心，长期只看算法推荐的内容，眼界会越来越窄。",
    "py": "Yǒurén dānxīn, chángqī zhǐ kàn suànfǎ tuījiàn de nèiróng, yǎnjiè huì yuèláiyuè zhǎi.",
    "vn": "Có người lo rằng nếu lâu ngày chỉ xem nội dung do thuật toán đề xuất, tầm nhìn sẽ ngày càng hẹp."
   }
  ],
  "colloFull": [
   {
    "zh": "推荐算法",
    "py": "Tuījiàn suànfǎ",
    "vn": "thuật toán đề xuất"
   },
   {
    "zh": "算法时代",
    "py": "Suànfǎ shídài",
    "vn": "thời đại thuật toán"
   },
   {
    "zh": "算法推荐",
    "py": "Suànfǎ tuījiàn",
    "vn": "đề xuất bằng thuật toán"
   },
   {
    "zh": "平台的算法",
    "py": "Píngtái de suànfǎ",
    "vn": "thuật toán của nền tảng"
   },
   {
    "zh": "优化算法",
    "py": "Yōuhuà suànfǎ",
    "vn": "tối ưu hoá thuật toán"
   }
  ],
  "patterns": [
   {
    "s": "靠算法 + V（推荐 / 匹配 / 筛选）",
    "m": "dựa vào thuật toán để đề xuất / ghép đôi / sàng lọc"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nói trắng ra, thuật toán đề xuất chính là đoán xem bạn thích gì.",
    "answer": "说白了，推荐算法就是猜你喜欢什么。",
    "answerPy": "Shuō bái le, tuījiàn suànfǎ jiùshì cāi nǐ xǐhuan shénme.",
    "note": "Ôn 说白了 (顶石 Bài 6) = nói trắng ra.",
    "pair": "说白了"
   },
   {
    "promptLang": "vi",
    "prompt": "Thuật toán của nền tảng ngày càng thông minh, nhưng chưa chắc nó đã thật sự hiểu bạn.",
    "answer": "平台的算法越来越聪明，但它未必真正了解你。",
    "answerPy": "Píngtái de suànfǎ yuèláiyuè cōngming, dàn tā wèibì zhēnzhèng liǎojiě nǐ.",
    "note": "未必 = chưa chắc; 了解 đọc liǎojiě.",
    "pair": "未必"
   }
  ]
 },
 {
  "n": 2,
  "zh": "日趋",
  "py": "rìqū",
  "pos": "Phó từ",
  "vn": "ngày càng, dần dần (văn viết)",
  "hv": "nhật xu",
  "em": "📈",
  "lesson": 1,
  "explain": [
   "Ngày một ngày đi tới; dần dần (一天一天地走向；逐渐地). Đứng trước động từ / tính từ hai âm tiết: 日趋繁荣 (ngày càng phồn vinh), 日趋没落 (ngày càng sa sút).",
   "Văn viết, trang trọng hơn 越来越. Gần nghĩa 日益 (bài khoá dùng cả hai: 日益进步, 日趋便利). Sau 日趋 KHÔNG thêm 很 / 非常. Xem thêm phần ngữ pháp."
  ],
  "usage": "Theo sách: 日趋繁荣, 日趋没落. Thêm: 日趋成熟, 日趋严重, 日趋激烈, 日趋完善, 日趋便利.",
  "collo": [
   "日趋繁荣",
   "日趋没落",
   "日趋成熟",
   "日趋激烈"
  ],
  "ex_zh": "在科技日益进步，人际交往日趋便利的当今社会，无论是偶遇，还是刻意安排，甚至是微信上的“摇一摇”，都有可能开启一段感情。",
  "ex_py": "Zài kējì rìyì jìnbù, rénjì jiāowǎng rìqū biànlì de dāngjīn shèhuì, wúlùn shì ǒuyù, háishi kèyì ānpái, shènzhì shì Wēixìn shàng de “yáo yi yáo”, dōu yǒu kěnéng kāiqǐ yí duàn gǎnqíng.",
  "ex_vn": "Trong xã hội ngày nay, khi khoa học kỹ thuật ngày một tiến bộ và giao tiếp giữa người với người ngày càng thuận tiện, dù là tình cờ gặp gỡ hay có sắp đặt, thậm chí là tính năng “lắc một cái” trên WeChat, đều có thể mở ra một mối tình.",
  "exList": [
   {
    "zh": "在科技日益进步，人际交往日趋便利的当今社会，无论是偶遇，还是刻意安排，甚至是微信上的“摇一摇”，都有可能开启一段感情。",
    "py": "Zài kējì rìyì jìnbù, rénjì jiāowǎng rìqū biànlì de dāngjīn shèhuì, wúlùn shì ǒuyù, háishi kèyì ānpái, shènzhì shì Wēixìn shàng de “yáo yi yáo”, dōu yǒu kěnéng kāiqǐ yí duàn gǎnqíng.",
    "vn": "Trong xã hội ngày nay, khi khoa học kỹ thuật ngày một tiến bộ và giao tiếp giữa người với người ngày càng thuận tiện, dù là tình cờ gặp gỡ hay có sắp đặt, thậm chí là tính năng “lắc một cái” trên WeChat, đều có thể mở ra một mối tình."
   },
   {
    "zh": "随着网购日趋普及，街边的小书店日趋没落。",
    "py": "Suízhe wǎnggòu rìqū pǔjí, jiē biān de xiǎo shūdiàn rìqū mòluò.",
    "vn": "Khi mua sắm trực tuyến ngày càng phổ biến, những hiệu sách nhỏ ven đường ngày càng sa sút."
   },
   {
    "zh": "这几年两国的经贸往来日趋频繁。",
    "py": "Zhè jǐ nián liǎng guó de jīngmào wǎnglái rìqū pínfán.",
    "vn": "Mấy năm nay giao thương kinh tế giữa hai nước ngày càng thường xuyên."
   }
  ],
  "colloFull": [
   {
    "zh": "日趋繁荣",
    "py": "Rìqū fánróng",
    "vn": "ngày càng phồn vinh"
   },
   {
    "zh": "日趋没落",
    "py": "Rìqū mòluò",
    "vn": "ngày càng sa sút"
   },
   {
    "zh": "日趋成熟",
    "py": "Rìqū chéngshú",
    "vn": "ngày càng chín chắn"
   },
   {
    "zh": "日趋激烈",
    "py": "Rìqū jīliè",
    "vn": "ngày càng gay gắt"
   },
   {
    "zh": "日趋完善",
    "py": "Rìqū wánshàn",
    "vn": "ngày càng hoàn thiện"
   }
  ],
  "patterns": [
   {
    "s": "日趋 + tính từ / động từ hai âm tiết",
    "m": "ngày càng … (văn viết)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cạnh tranh trên thị trường ngày càng gay gắt, chẳng trách nhiều công ty nhỏ không trụ được.",
    "answer": "市场竞争日趋激烈，难怪很多小公司撑不下去。",
    "answerPy": "Shìchǎng jìngzhēng rìqū jīliè, nánguài hěn duō xiǎo gōngsī chēng bu xiàqu.",
    "note": "难怪 = chẳng trách; 日趋激烈 không thêm 很.",
    "pair": "日趋激烈"
   },
   {
    "promptLang": "vi",
    "prompt": "Luật bảo vệ thông tin cá nhân ở nhiều nước đang ngày càng hoàn thiện.",
    "answer": "许多国家保护个人信息的法律正日趋完善。",
    "answerPy": "Xǔduō guójiā bǎohù gèrén xìnxī de fǎlǜ zhèng rìqū wánshàn.",
    "note": "正 + 日趋 + 完善: đang ngày càng hoàn thiện.",
    "pair": "日趋完善"
   }
  ]
 },
 {
  "n": 3,
  "zh": "偶遇",
  "py": "ǒuyù",
  "pos": "Động từ",
  "vn": "tình cờ gặp; cuộc gặp gỡ tình cờ",
  "hv": "ngẫu ngộ",
  "em": "✨",
  "lesson": 1,
  "explain": [
   "Tình cờ gặp (偶然遇到). 偶 = ngẫu nhiên, 遇 = gặp. Trong bài: 无论是偶遇，还是刻意安排 — dù là tình cờ gặp hay có sắp đặt.",
   "Dùng như động từ (在街上偶遇老同学) hoặc danh từ (一次浪漫的偶遇). Hán Việt “ngẫu ngộ” rất ít dùng; tiếng Việt nói “tình cờ gặp, cuộc gặp gỡ ngẫu nhiên”. Đối lập trong bài: 偶遇 ↔ 刻意安排."
  ],
  "usage": "Hay gặp: 偶遇老同学, 在……偶遇……, 一次偶遇, 浪漫的偶遇. Sách ghi từ loại 副, nhưng trong thực tế 偶遇 dùng như động từ hoặc danh từ. (từ mở rộng *)",
  "collo": [
   "偶遇老同学",
   "一次偶遇",
   "浪漫的偶遇",
   "在地铁上偶遇"
  ],
  "ex_zh": "在科技日益进步，人际交往日趋便利的当今社会，无论是偶遇，还是刻意安排，甚至是微信上的“摇一摇”，都有可能开启一段感情。",
  "ex_py": "Zài kējì rìyì jìnbù, rénjì jiāowǎng rìqū biànlì de dāngjīn shèhuì, wúlùn shì ǒuyù, háishi kèyì ānpái, shènzhì shì Wēixìn shàng de “yáo yi yáo”, dōu yǒu kěnéng kāiqǐ yí duàn gǎnqíng.",
  "ex_vn": "Trong xã hội ngày nay, khi khoa học kỹ thuật ngày một tiến bộ và giao tiếp giữa người với người ngày càng thuận tiện, dù là tình cờ gặp gỡ hay có sắp đặt, thậm chí là tính năng “lắc một cái” trên WeChat, đều có thể mở ra một mối tình.",
  "exList": [
   {
    "zh": "在科技日益进步，人际交往日趋便利的当今社会，无论是偶遇，还是刻意安排，甚至是微信上的“摇一摇”，都有可能开启一段感情。",
    "py": "Zài kējì rìyì jìnbù, rénjì jiāowǎng rìqū biànlì de dāngjīn shèhuì, wúlùn shì ǒuyù, háishi kèyì ānpái, shènzhì shì Wēixìn shàng de “yáo yi yáo”, dōu yǒu kěnéng kāiqǐ yí duàn gǎnqíng.",
    "vn": "Trong xã hội ngày nay, khi khoa học kỹ thuật ngày một tiến bộ và giao tiếp giữa người với người ngày càng thuận tiện, dù là tình cờ gặp gỡ hay có sắp đặt, thậm chí là tính năng “lắc một cái” trên WeChat, đều có thể mở ra một mối tình."
   },
   {
    "zh": "上个月我在河内的一家书店偶遇了十年没见的老同学。",
    "py": "Shàng gè yuè wǒ zài Hénèi de yì jiā shūdiàn ǒuyù le shí nián méi jiàn de lǎo tóngxué.",
    "vn": "Tháng trước tôi tình cờ gặp lại người bạn học cũ mười năm không gặp ở một hiệu sách tại Hà Nội."
   },
   {
    "zh": "他们的爱情始于一次雨中的偶遇。",
    "py": "Tāmen de àiqíng shǐ yú yí cì yǔ zhōng de ǒuyù.",
    "vn": "Chuyện tình của họ bắt đầu từ một lần tình cờ gặp nhau dưới mưa."
   }
  ],
  "colloFull": [
   {
    "zh": "偶遇老同学",
    "py": "Ǒuyù lǎo tóngxué",
    "vn": "tình cờ gặp bạn học cũ"
   },
   {
    "zh": "一次偶遇",
    "py": "Yí cì ǒuyù",
    "vn": "một lần tình cờ gặp"
   },
   {
    "zh": "浪漫的偶遇",
    "py": "Làngmàn de ǒuyù",
    "vn": "cuộc gặp gỡ tình cờ lãng mạn"
   },
   {
    "zh": "在地铁上偶遇",
    "py": "Zài dìtiě shàng ǒuyù",
    "vn": "tình cờ gặp trên tàu điện ngầm"
   },
   {
    "zh": "偶遇明星",
    "py": "Ǒuyù míngxīng",
    "vn": "tình cờ gặp người nổi tiếng"
   }
  ],
  "patterns": [
   {
    "s": "在 + nơi chốn + 偶遇 + người",
    "m": "tình cờ gặp ai ở đâu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người tin vào duyên tình cờ gặp gỡ, có người lại thích được giới thiệu hơn.",
    "answer": "有人相信偶遇的缘分，有人则更喜欢别人介绍。",
    "answerPy": "Yǒurén xiāngxìn ǒuyù de yuánfèn, yǒurén zé gèng xǐhuan biérén jièshào.",
    "note": "有人……，有人则…… = người thì …, người lại ….",
    "pair": "有人……，有人则……"
   },
   {
    "promptLang": "vi",
    "prompt": "Cái gọi là “tình cờ gặp” lần ấy thật ra là do anh ta cố ý sắp đặt.",
    "answer": "那次所谓的偶遇，其实是他刻意安排的。",
    "answerPy": "Nà cì suǒwèi de ǒuyù, qíshí shì tā kèyì ānpái de.",
    "note": "所谓的 = cái gọi là; 偶遇 ↔ 刻意安排 (cặp đối trong bài).",
    "pair": "所谓的偶遇"
   }
  ]
 },
 {
  "n": 4,
  "zh": "刻意",
  "py": "kèyì",
  "pos": "Phó từ",
  "vn": "cố ý, cố tình, dụng công",
  "hv": "khắc ý",
  "em": "🎯",
  "lesson": 1,
  "explain": [
   "Dốc hết tâm tư mà làm (用尽心思): 刻意打扮 (cố tình chải chuốt), 刻意回避 (cố tình né tránh).",
   "Nhấn việc làm có chủ đích, tốn công sức, đôi khi hơi gượng ép, thiếu tự nhiên. Khác 故意 (cố ý — thường là việc xấu: 故意撞人) và 特意 (đặc biệt vì ai mà làm: 特意来看你). Hán Việt “khắc ý” không dùng trong tiếng Việt."
  ],
  "usage": "Theo sách: 刻意打扮, 刻意回避; 词语搭配: 刻意追求, 刻意模仿, 刻意制造, 刻意安排, 刻意回避. Thêm: 不必刻意.",
  "collo": [
   "刻意追求",
   "刻意模仿",
   "刻意制造",
   "刻意安排"
  ],
  "ex_zh": "在科技日益进步，人际交往日趋便利的当今社会，无论是偶遇，还是刻意安排，甚至是微信上的“摇一摇”，都有可能开启一段感情。",
  "ex_py": "Zài kējì rìyì jìnbù, rénjì jiāowǎng rìqū biànlì de dāngjīn shèhuì, wúlùn shì ǒuyù, háishi kèyì ānpái, shènzhì shì Wēixìn shàng de “yáo yi yáo”, dōu yǒu kěnéng kāiqǐ yí duàn gǎnqíng.",
  "ex_vn": "Trong xã hội ngày nay, khi khoa học kỹ thuật ngày một tiến bộ và giao tiếp giữa người với người ngày càng thuận tiện, dù là tình cờ gặp gỡ hay có sắp đặt, thậm chí là tính năng “lắc một cái” trên WeChat, đều có thể mở ra một mối tình.",
  "exList": [
   {
    "zh": "在科技日益进步，人际交往日趋便利的当今社会，无论是偶遇，还是刻意安排，甚至是微信上的“摇一摇”，都有可能开启一段感情。",
    "py": "Zài kējì rìyì jìnbù, rénjì jiāowǎng rìqū biànlì de dāngjīn shèhuì, wúlùn shì ǒuyù, háishi kèyì ānpái, shènzhì shì Wēixìn shàng de “yáo yi yáo”, dōu yǒu kěnéng kāiqǐ yí duàn gǎnqíng.",
    "vn": "Trong xã hội ngày nay, khi khoa học kỹ thuật ngày một tiến bộ và giao tiếp giữa người với người ngày càng thuận tiện, dù là tình cờ gặp gỡ hay có sắp đặt, thậm chí là tính năng “lắc một cái” trên WeChat, đều có thể mở ra một mối tình."
   },
   {
    "zh": "许多事情并不需要刻意追求，顺其自然也可能取得好的结果。",
    "py": "Xǔduō shìqing bìng bù xūyào kèyì zhuīqiú, shùnqízìrán yě kěnéng qǔdé hǎo de jiéguǒ.",
    "vn": "Nhiều việc không cần phải cố công theo đuổi, cứ thuận theo tự nhiên cũng có thể đạt kết quả tốt."
   },
   {
    "zh": "有了误会之后，两个人总是刻意回避与对方见面。",
    "py": "Yǒu le wùhuì zhīhòu, liǎng gè rén zǒngshì kèyì huíbì yǔ duìfāng jiànmiàn.",
    "vn": "Sau khi có hiểu lầm, hai người lúc nào cũng cố tình tránh gặp mặt nhau."
   }
  ],
  "colloFull": [
   {
    "zh": "刻意追求",
    "py": "Kèyì zhuīqiú",
    "vn": "cố công theo đuổi"
   },
   {
    "zh": "刻意模仿",
    "py": "Kèyì mófǎng",
    "vn": "cố tình bắt chước"
   },
   {
    "zh": "刻意制造",
    "py": "Kèyì zhìzào",
    "vn": "cố ý tạo ra"
   },
   {
    "zh": "刻意安排",
    "py": "Kèyì ānpái",
    "vn": "cố ý sắp đặt"
   },
   {
    "zh": "刻意回避",
    "py": "Kèyì huíbì",
    "vn": "cố tình né tránh"
   }
  ],
  "patterns": [
   {
    "s": "刻意 + 追求 / 回避 / 模仿 / 安排",
    "m": "cố tình, cố công làm gì"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hôm phỏng vấn cô ấy không hề cố tình trang điểm, nhưng trông rất có tinh thần.",
    "answer": "面试那天她并没有刻意打扮，但看上去很有精神。",
    "answerPy": "Miànshì nàtiān tā bìng méiyǒu kèyì dǎban, dàn kàn shàngqu hěn yǒu jīngshén.",
    "note": "并没有 nhấn phủ định; 刻意打扮 = cố tình chải chuốt.",
    "pair": "刻意打扮"
   },
   {
    "promptLang": "vi",
    "prompt": "Nói chuyện với người khác không cần cố tình bắt chước giọng, nói rõ ràng là được.",
    "answer": "跟别人说话不必刻意模仿口音，说清楚就行了。",
    "answerPy": "Gēn biérén shuōhuà búbì kèyì mófǎng kǒuyīn, shuō qīngchu jiù xíng le.",
    "note": "不必 + 刻意 + V.",
    "pair": "不必刻意"
   }
  ]
 },
 {
  "n": 5,
  "zh": "开启",
  "py": "kāiqǐ",
  "pos": "Động từ",
  "vn": "mở, mở ra; bắt đầu",
  "hv": "khai khải",
  "em": "🔓",
  "lesson": 1,
  "explain": [
   "Mở ra; bắt đầu (打开，开始): 这个机器的开关可以自动开启 (công tắc máy này có thể tự bật), 开启一段感情 (bắt đầu một mối tình).",
   "Văn viết, trang trọng hơn 打开 / 开始; hay đi với danh từ trừu tượng: 开启新时代, 开启新生活, 开启……之旅. Tiếng Việt: “mở ra, khởi đầu”."
  ],
  "usage": "Theo sách: 自动开启, 开启一段感情. Thêm: 开启新时代, 开启新生活, 开启……之旅.",
  "collo": [
   "自动开启",
   "开启一段感情",
   "开启新时代",
   "开启新生活"
  ],
  "ex_zh": "在科技日益进步，人际交往日趋便利的当今社会，无论是偶遇，还是刻意安排，甚至是微信上的“摇一摇”，都有可能开启一段感情。",
  "ex_py": "Zài kējì rìyì jìnbù, rénjì jiāowǎng rìqū biànlì de dāngjīn shèhuì, wúlùn shì ǒuyù, háishi kèyì ānpái, shènzhì shì Wēixìn shàng de “yáo yi yáo”, dōu yǒu kěnéng kāiqǐ yí duàn gǎnqíng.",
  "ex_vn": "Trong xã hội ngày nay, khi khoa học kỹ thuật ngày một tiến bộ và giao tiếp giữa người với người ngày càng thuận tiện, dù là tình cờ gặp gỡ hay có sắp đặt, thậm chí là tính năng “lắc một cái” trên WeChat, đều có thể mở ra một mối tình.",
  "exList": [
   {
    "zh": "在科技日益进步，人际交往日趋便利的当今社会，无论是偶遇，还是刻意安排，甚至是微信上的“摇一摇”，都有可能开启一段感情。",
    "py": "Zài kējì rìyì jìnbù, rénjì jiāowǎng rìqū biànlì de dāngjīn shèhuì, wúlùn shì ǒuyù, háishi kèyì ānpái, shènzhì shì Wēixìn shàng de “yáo yi yáo”, dōu yǒu kěnéng kāiqǐ yí duàn gǎnqíng.",
    "vn": "Trong xã hội ngày nay, khi khoa học kỹ thuật ngày một tiến bộ và giao tiếp giữa người với người ngày càng thuận tiện, dù là tình cờ gặp gỡ hay có sắp đặt, thậm chí là tính năng “lắc một cái” trên WeChat, đều có thể mở ra một mối tình."
   },
   {
    "zh": "这个机器的开关可以自动开启，不用人工操作。",
    "py": "Zhège jīqì de kāi guān kěyǐ zìdòng kāiqǐ, búyòng réngōng cāozuò.",
    "vn": "Công tắc của chiếc máy này có thể tự động bật, không cần người thao tác."
   },
   {
    "zh": "大学毕业后，她来到胡志明市，开启了新的生活。",
    "py": "Dàxué bìyè hòu, tā láidào Húzhìmíng Shì, kāiqǐ le xīn de shēnghuó.",
    "vn": "Tốt nghiệp đại học xong, cô ấy đến TP. Hồ Chí Minh, bắt đầu một cuộc sống mới."
   }
  ],
  "colloFull": [
   {
    "zh": "自动开启",
    "py": "Zìdòng kāiqǐ",
    "vn": "tự động mở"
   },
   {
    "zh": "开启一段感情",
    "py": "Kāiqǐ yí duàn gǎnqíng",
    "vn": "bắt đầu một mối tình"
   },
   {
    "zh": "开启新时代",
    "py": "Kāiqǐ xīn shídài",
    "vn": "mở ra thời đại mới"
   },
   {
    "zh": "开启新生活",
    "py": "Kāiqǐ xīn shēnghuó",
    "vn": "bắt đầu cuộc sống mới"
   },
   {
    "zh": "开启……之旅",
    "py": "Kāiqǐ…… zhī lǚ",
    "vn": "khởi đầu hành trình …"
   }
  ],
  "patterns": [
   {
    "s": "开启 + 新时代 / 新生活 / 一段感情",
    "m": "mở ra, khởi đầu …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Điện thoại thông minh đã mở ra một thời đại mới của giao tiếp xã hội.",
    "answer": "智能手机开启了社交的新时代。",
    "answerPy": "Zhìnéng shǒujī kāiqǐ le shèjiāo de xīn shídài.",
    "note": "Văn viết: 开启……的新时代.",
    "pair": "开启……的新时代"
   },
   {
    "promptLang": "vi",
    "prompt": "Cửa xe sẽ tự động mở khi người lái đến gần.",
    "answer": "司机走近时，车门会自动开启。",
    "answerPy": "Sījī zǒujìn shí, chēmén huì zìdòng kāiqǐ.",
    "note": "自动开启 = tự động mở (máy móc).",
    "pair": "自动开启"
   }
  ]
 },
 {
  "n": 6,
  "zh": "奔",
  "py": "bèn",
  "pos": "Động từ",
  "vn": "nhắm tới, hướng tới (một mục đích)",
  "hv": "bôn",
  "em": "🏃",
  "lesson": 1,
  "explain": [
   "Hướng về, nhắm vào một mục đích (朝、向某个目的). Đọc bèn (thanh 4). Trong bài: 奔着婚姻目标去 = nhắm tới mục tiêu hôn nhân mà đến.",
   "Khẩu ngữ hay nói 奔着……去 / 来; còn nghĩa “đi thẳng tới”: 直奔主题 (vào thẳng vấn đề), 奔四十了 (sắp bốn mươi tuổi). Phân biệt với 奔 bēn (thanh 1) = chạy, bôn ba: 奔跑, 奔波 — Hán Việt “bôn” là nghĩa bēn này."
  ],
  "usage": "Hay gặp: 奔着……去 / 来, 直奔主题, 直奔……而去, 奔四十 (sắp chạm tuổi 40). Phân biệt bèn (nhắm tới) với bēn (chạy: 奔跑, 奔波). Xem 奔着 ở phần ngữ pháp.",
  "collo": [
   "奔着目标去",
   "奔着结婚去",
   "直奔主题",
   "直奔机场"
  ],
  "ex_zh": "但是，这些交往的打开方式对于奔着婚姻目标去的双方来说，多多少少显得有些盲目。",
  "ex_py": "Dànshì, zhèxiē jiāowǎng de dǎkāi fāngshì duìyú bèn zhe hūnyīn mùbiāo qù de shuāngfāng láishuō, duōduōshǎoshǎo xiǎnde yǒuxiē mángmù.",
  "ex_vn": "Thế nhưng, với hai người đang nhắm tới mục tiêu hôn nhân, những cách làm quen này ít nhiều có vẻ hơi mù quáng.",
  "exList": [
   {
    "zh": "但是，这些交往的打开方式对于奔着婚姻目标去的双方来说，多多少少显得有些盲目。",
    "py": "Dànshì, zhèxiē jiāowǎng de dǎkāi fāngshì duìyú bèn zhe hūnyīn mùbiāo qù de shuāngfāng láishuō, duōduōshǎoshǎo xiǎnde yǒuxiē mángmù.",
    "vn": "Thế nhưng, với hai người đang nhắm tới mục tiêu hôn nhân, những cách làm quen này ít nhiều có vẻ hơi mù quáng."
   },
   {
    "zh": "一下飞机，他就直奔医院去看望生病的母亲。",
    "py": "Yíxià fēijī, tā jiù zhí bèn yīyuàn qù kànwàng shēngbìng de mǔqīn.",
    "vn": "Vừa xuống máy bay, anh ấy đi thẳng tới bệnh viện thăm mẹ ốm."
   },
   {
    "zh": "我们时间不多，咱们直奔主题吧。",
    "py": "Wǒmen shíjiān bù duō, zánmen zhí bèn zhǔtí ba.",
    "vn": "Chúng ta không có nhiều thời gian, vào thẳng vấn đề đi."
   }
  ],
  "colloFull": [
   {
    "zh": "奔着目标去",
    "py": "Bèn zhe mùbiāo qù",
    "vn": "nhắm mục tiêu mà đi"
   },
   {
    "zh": "奔着结婚去",
    "py": "Bèn zhe jiéhūn qù",
    "vn": "hướng tới kết hôn"
   },
   {
    "zh": "直奔主题",
    "py": "Zhí bèn zhǔtí",
    "vn": "vào thẳng vấn đề"
   },
   {
    "zh": "直奔机场",
    "py": "Zhí bèn jīchǎng",
    "vn": "đi thẳng ra sân bay"
   },
   {
    "zh": "奔四十的人",
    "py": "Bēn sìshí de rén",
    "vn": "người sắp bốn mươi"
   }
  ],
  "patterns": [
   {
    "s": "奔着 + mục tiêu + 去 / 来",
    "m": "nhắm tới … mà đi / mà đến"
   },
   {
    "s": "直奔 + nơi chốn / 主题",
    "m": "đi thẳng tới …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhiều người lên thành phố lớn là vì cơ hội việc làm tốt hơn.",
    "answer": "很多人来大城市，都是奔着更好的工作机会来的。",
    "answerPy": "Hěn duō rén lái dà chéngshì, dōu shì bèn zhe gèng hǎo de gōngzuò jīhuì lái de.",
    "note": "Khung 是……的 nhấn mục đích; 奔着……来.",
    "pair": "奔着……来"
   },
   {
    "promptLang": "vi",
    "prompt": "Đã ngoài ba mươi rồi, anh ấy yêu đương là hướng thẳng tới hôn nhân.",
    "answer": "已经三十多了，他谈恋爱就是奔着结婚去的。",
    "answerPy": "Yǐjīng sānshí duō le, tā tán liàn'ài jiùshì bèn zhe jiéhūn qù de.",
    "note": "奔着结婚去 = yêu với mục đích tiến tới hôn nhân.",
    "pair": "奔着结婚去"
   }
  ]
 },
 {
  "n": 7,
  "zh": "或多或少",
  "py": "huòduōhuòshǎo",
  "pos": "Phó từ",
  "vn": "ít nhiều, nhiều hay ít",
  "hv": "hoặc đa hoặc thiểu",
  "em": "⚖️",
  "lesson": 1,
  "explain": [
   "Hoặc nhiều hoặc ít: có thể nhiều một chút, có thể ít một chút, cả hai khả năng đều có thể xảy ra (多少，有可能就是也许多一点，也许少一点，两种情况都有可能发生): 他的话，或多或少有点儿道理.",
   "Ý chính: dù thế nào cũng CÓ một mức độ nhất định — tiếng Việt “ít nhiều”. Hay đi với 有点儿 / 有些 / 都 / 会. Bài khoá dùng dạng lặp khẩu ngữ hơn: 多多少少 (xem phần ngữ pháp)."
  ],
  "usage": "Theo sách: 他的话，或多或少有点儿道理. Hay gặp: 或多或少（都）有点儿 / 有些……, 或多或少会受到……的影响. Gần nghĩa: 多多少少, 多少.",
  "collo": [
   "或多或少有点儿道理",
   "或多或少都有",
   "或多或少受到影响",
   "或多或少帮了忙"
  ],
  "ex_zh": "他的话，或多或少有点儿道理。",
  "ex_py": "Tā de huà, huò duō huò shǎo yǒudiǎnr dàolǐ.",
  "ex_vn": "Lời anh ấy nói ít nhiều cũng có lý. (Câu ví dụ trong 生词表 — bài khoá dùng dạng 多多少少.)",
  "exList": [
   {
    "zh": "他的话，或多或少有点儿道理。",
    "py": "Tā de huà, huò duō huò shǎo yǒudiǎnr dàolǐ.",
    "vn": "Lời anh ấy nói ít nhiều cũng có lý. (Câu ví dụ trong 生词表 — bài khoá dùng dạng 多多少少.)"
   },
   {
    "zh": "第一次上台演讲，谁都或多或少会有些紧张。",
    "py": "Dì yí cì shàngtái yǎnjiǎng, shuí dōu huò duō huò shǎo huì yǒuxiē jǐnzhāng.",
    "vn": "Lần đầu lên bục diễn thuyết, ai cũng ít nhiều có chút hồi hộp."
   },
   {
    "zh": "这次失败或多或少跟我们准备不足有关。",
    "py": "Zhè cì shībài huò duō huò shǎo gēn wǒmen zhǔnbèi bùzú yǒuguān.",
    "vn": "Thất bại lần này ít nhiều có liên quan tới việc chúng ta chuẩn bị chưa kỹ."
   }
  ],
  "colloFull": [
   {
    "zh": "或多或少有点儿道理",
    "py": "Huò duō huò shǎo yǒudiǎnr dàolǐ",
    "vn": "ít nhiều có lý"
   },
   {
    "zh": "或多或少都有",
    "py": "Huò duō huò shǎo dōu yǒu",
    "vn": "ai cũng ít nhiều có"
   },
   {
    "zh": "或多或少受到影响",
    "py": "Huò duō huò shǎo shòudào yǐngxiǎng",
    "vn": "ít nhiều bị ảnh hưởng"
   },
   {
    "zh": "或多或少帮了忙",
    "py": "Huò duō huò shǎo bāng le máng",
    "vn": "ít nhiều đã giúp được"
   },
   {
    "zh": "或多或少有些担心",
    "py": "Huò duō huò shǎo yǒuxiē dānxīn",
    "vn": "ít nhiều có chút lo lắng"
   }
  ],
  "patterns": [
   {
    "s": "（主语）+ 或多或少 + 都 / 会 + 有点儿 / 有些……",
    "m": "ai / cái gì ít nhiều cũng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người trẻ ít nhiều đều chịu ảnh hưởng của mạng xã hội.",
    "answer": "年轻人或多或少都受到了社交媒体的影响。",
    "answerPy": "Niánqīngrén huò duō huò shǎo dōu shòudào le shèjiāo méitǐ de yǐngxiǎng.",
    "note": "或多或少 + 都 + 受到……的影响.",
    "pair": "或多或少都……"
   },
   {
    "promptLang": "vi",
    "prompt": "Tuy cậu ấy không nói ra, nhưng tôi biết trong lòng cậu ấy ít nhiều có chút thất vọng.",
    "answer": "虽然他没说出来，但我知道他心里或多或少有些失望。",
    "answerPy": "Suīrán tā méi shuō chūlai, dàn wǒ zhīdao tā xīnli huò duō huò shǎo yǒuxiē shīwàng.",
    "note": "或多或少 + 有些 + tính từ tâm lý.",
    "pair": "或多或少有些"
   }
  ]
 },
 {
  "n": 8,
  "zh": "盲目",
  "py": "mángmù",
  "pos": "Tính từ",
  "vn": "mù quáng",
  "hv": "manh mục",
  "em": "🙈",
  "lesson": 1,
  "explain": [
   "Nghĩa gốc: mắt không nhìn thấy (眼睛看不见东西); nghĩa bóng: nhận thức không rõ ràng, làm mà không suy xét (比喻认识不清): 盲目追求.",
   "Hán Việt “manh mục” → tiếng Việt nói “mù quáng”. Hay làm trạng ngữ: 盲目（地）跟风 / 追求 / 投资 / 自信, hoặc vị ngữ: 显得有些盲目."
  ],
  "usage": "Theo sách: 盲目追求. Thêm: 盲目跟风, 盲目投资, 盲目乐观, 盲目自信, 显得盲目.",
  "collo": [
   "盲目追求",
   "盲目跟风",
   "盲目投资",
   "盲目乐观"
  ],
  "ex_zh": "但是，这些交往的打开方式对于奔着婚姻目标去的双方来说，多多少少显得有些盲目。",
  "ex_py": "Dànshì, zhèxiē jiāowǎng de dǎkāi fāngshì duìyú bèn zhe hūnyīn mùbiāo qù de shuāngfāng láishuō, duōduōshǎoshǎo xiǎnde yǒuxiē mángmù.",
  "ex_vn": "Thế nhưng, với hai người đang nhắm tới mục tiêu hôn nhân, những cách làm quen này ít nhiều có vẻ hơi mù quáng.",
  "exList": [
   {
    "zh": "但是，这些交往的打开方式对于奔着婚姻目标去的双方来说，多多少少显得有些盲目。",
    "py": "Dànshì, zhèxiē jiāowǎng de dǎkāi fāngshì duìyú bèn zhe hūnyīn mùbiāo qù de shuāngfāng láishuō, duōduōshǎoshǎo xiǎnde yǒuxiē mángmù.",
    "vn": "Thế nhưng, với hai người đang nhắm tới mục tiêu hôn nhân, những cách làm quen này ít nhiều có vẻ hơi mù quáng."
   },
   {
    "zh": "买房是大事，千万不能盲目跟风。",
    "py": "Mǎi fáng shì dàshì, qiānwàn bù néng mángmù gēnfēng.",
    "vn": "Mua nhà là chuyện lớn, tuyệt đối không được mù quáng chạy theo phong trào."
   },
   {
    "zh": "他对自己的能力有点儿盲目自信，结果吃了大亏。",
    "py": "Tā duì zìjǐ de nénglì yǒudiǎnr mángmù zìxìn, jiéguǒ chī le dà kuī.",
    "vn": "Cậu ấy hơi tự tin mù quáng vào năng lực của mình, kết quả chịu thiệt lớn."
   }
  ],
  "colloFull": [
   {
    "zh": "盲目追求",
    "py": "Mángmù zhuīqiú",
    "vn": "theo đuổi mù quáng"
   },
   {
    "zh": "盲目跟风",
    "py": "Mángmù gēnfēng",
    "vn": "chạy theo trào lưu mù quáng"
   },
   {
    "zh": "盲目投资",
    "py": "Mángmù tóuzī",
    "vn": "đầu tư mù quáng"
   },
   {
    "zh": "盲目乐观",
    "py": "Mángmù lèguān",
    "vn": "lạc quan mù quáng"
   },
   {
    "zh": "显得有些盲目",
    "py": "Xiǎnde yǒuxiē mángmù",
    "vn": "có vẻ hơi mù quáng"
   }
  ],
  "patterns": [
   {
    "s": "盲目（地）+ V（追求 / 跟风 / 投资）",
    "m": "làm … một cách mù quáng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chọn ngành không thể mù quáng chạy theo ngành “hot”, mà còn phải xem sở thích của mình.",
    "answer": "选专业不能盲目追求热门，还要看自己的兴趣。",
    "answerPy": "Xuǎn zhuānyè bù néng mángmù zhuīqiú rèmén, hái yào kàn zìjǐ de xìngqù.",
    "note": "不能盲目 + V，还要…….",
    "pair": "盲目追求"
   },
   {
    "promptLang": "vi",
    "prompt": "Lẽ ra anh ấy làm việc rất cẩn thận, vậy mà lần này lại đầu tư mù quáng.",
    "answer": "按说他做事很谨慎，这次却盲目投资了。",
    "answerPy": "Ànshuō tā zuòshì hěn jǐnshèn, zhè cì què mángmù tóuzī le.",
    "note": "Ôn 按说 (顶石 Bài 1): 按说……，却…….",
    "pair": "按说……，却……"
   }
  ]
 },
 {
  "n": 9,
  "zh": "结局",
  "py": "jiéjú",
  "pos": "Danh từ",
  "vn": "kết cục, cái kết",
  "hv": "kết cục",
  "em": "🎬",
  "lesson": 1,
  "explain": [
   "Kết quả cuối cùng; cục diện sau cùng (最后的结果；最终的局面): 出人意料的结局, 圆满的结局.",
   "Hán Việt “kết cục” — tiếng Việt dùng được, nhưng “kết cục” tiếng Việt hơi nghiêng về nghĩa xấu, còn 结局 trung tính: 美好的结局 = cái kết đẹp. Nói về phim, truyện thì dịch “cái kết”."
  ],
  "usage": "Theo sách: 出人意料的结局, 圆满的结局. Thêm: 理想的结局, 悲剧结局, 大团圆结局.",
  "collo": [
   "出人意料的结局",
   "圆满的结局",
   "理想的结局",
   "悲剧结局"
  ],
  "ex_zh": "由此导致浪漫的开始却无法带来理想的结局，于是AI（人工智能）的介入便应运而生。",
  "ex_py": "Yóucǐ dǎozhì làngmàn de kāishǐ què wúfǎ dàilái lǐxiǎng de jiéjú, yúshì AI (réngōng zhìnéng) de jièrù biàn yìngyùn ér shēng.",
  "ex_vn": "Vì thế, khởi đầu lãng mạn lại không đem đến một kết cục lý tưởng, và thế là sự can thiệp của AI (trí tuệ nhân tạo) ra đời đáp ứng nhu cầu ấy.",
  "exList": [
   {
    "zh": "由此导致浪漫的开始却无法带来理想的结局，于是AI（人工智能）的介入便应运而生。",
    "py": "Yóucǐ dǎozhì làngmàn de kāishǐ què wúfǎ dàilái lǐxiǎng de jiéjú, yúshì AI (réngōng zhìnéng) de jièrù biàn yìngyùn ér shēng.",
    "vn": "Vì thế, khởi đầu lãng mạn lại không đem đến một kết cục lý tưởng, và thế là sự can thiệp của AI (trí tuệ nhân tạo) ra đời đáp ứng nhu cầu ấy."
   },
   {
    "zh": "这部电视剧的结局出人意料，观众议论纷纷。",
    "py": "Zhè bù diànshìjù de jiéjú chū rén yìliào, guānzhòng yìlùn fēnfēn.",
    "vn": "Cái kết của bộ phim truyền hình này nằm ngoài dự đoán, khán giả bàn tán xôn xao."
   },
   {
    "zh": "两家公司谈了半年，最后总算有了一个圆满的结局。",
    "py": "Liǎng jiā gōngsī tán le bàn nián, zuìhòu zǒngsuàn yǒu le yí gè yuánmǎn de jiéjú.",
    "vn": "Hai công ty đàm phán nửa năm, cuối cùng cũng có một kết cục viên mãn."
   }
  ],
  "colloFull": [
   {
    "zh": "出人意料的结局",
    "py": "Chū rén yìliào de jiéjú",
    "vn": "cái kết bất ngờ"
   },
   {
    "zh": "圆满的结局",
    "py": "Yuánmǎn de jiéjú",
    "vn": "kết cục viên mãn"
   },
   {
    "zh": "理想的结局",
    "py": "Lǐxiǎng de jiéjú",
    "vn": "kết cục lý tưởng"
   },
   {
    "zh": "悲剧结局",
    "py": "Bēijù jiéjú",
    "vn": "kết bi kịch"
   },
   {
    "zh": "大团圆结局",
    "py": "Dà tuányuán jiéjú",
    "vn": "kết đoàn viên có hậu"
   }
  ],
  "patterns": [
   {
    "s": "……的结局（圆满 / 出人意料 / 悲惨）",
    "m": "cái kết …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tôi không thích phim có kết bi kịch, xem xong buồn mấy ngày liền.",
    "answer": "我不喜欢悲剧结局的电影，看完要难过好几天。",
    "answerPy": "Wǒ bù xǐhuan bēijù jiéjú de diànyǐng, kànwán yào nánguò hǎojǐ tiān.",
    "note": "悲剧结局 làm định ngữ cho 电影.",
    "pair": "悲剧结局"
   },
   {
    "promptLang": "vi",
    "prompt": "Chuyện này dù kết cục ra sao, chúng ta cũng đã cố gắng hết sức.",
    "answer": "这件事无论结局如何，我们都已经尽力了。",
    "answerPy": "Zhè jiàn shì wúlùn jiéjú rúhé, wǒmen dōu yǐjīng jìnlì le.",
    "note": "无论……如何，都…… = dù … ra sao cũng ….",
    "pair": "无论结局如何"
   }
  ]
 },
 {
  "n": 10,
  "zh": "介入",
  "py": "jièrù",
  "pos": "Động từ",
  "vn": "can thiệp, vào cuộc, nhúng tay vào",
  "hv": "giới nhập",
  "em": "🤚",
  "lesson": 1,
  "explain": [
   "Chen vào giữa để can thiệp (插进其中进行干预). Chủ thể thường là bên thứ ba có quyền lực / sức ảnh hưởng: 警方介入, 政府介入, 第三方介入.",
   "Văn viết. Tiếng Việt: “can thiệp, vào cuộc”: 警方已经介入调查 = công an đã vào cuộc điều tra. Khác 参与 (tham gia, cùng làm) — 介入 nhấn “chen vào việc vốn không phải của mình”. 介入 còn làm danh từ: AI的介入 (sự can thiệp của AI)."
  ],
  "usage": "Theo sách (词语搭配): 警方介入, 政府介入, 介入方式, 介入程度. Thêm: 介入调查, 第三方介入, 不便介入.",
  "collo": [
   "警方介入",
   "政府介入",
   "介入方式",
   "介入程度"
  ],
  "ex_zh": "由此导致浪漫的开始却无法带来理想的结局，于是AI（人工智能）的介入便应运而生。",
  "ex_py": "Yóucǐ dǎozhì làngmàn de kāishǐ què wúfǎ dàilái lǐxiǎng de jiéjú, yúshì AI (réngōng zhìnéng) de jièrù biàn yìngyùn ér shēng.",
  "ex_vn": "Vì thế, khởi đầu lãng mạn lại không đem đến một kết cục lý tưởng, và thế là sự can thiệp của AI (trí tuệ nhân tạo) ra đời đáp ứng nhu cầu ấy.",
  "exList": [
   {
    "zh": "由此导致浪漫的开始却无法带来理想的结局，于是AI（人工智能）的介入便应运而生。",
    "py": "Yóucǐ dǎozhì làngmàn de kāishǐ què wúfǎ dàilái lǐxiǎng de jiéjú, yúshì AI (réngōng zhìnéng) de jièrù biàn yìngyùn ér shēng.",
    "vn": "Vì thế, khởi đầu lãng mạn lại không đem đến một kết cục lý tưởng, và thế là sự can thiệp của AI (trí tuệ nhân tạo) ra đời đáp ứng nhu cầu ấy."
   },
   {
    "zh": "目前，政府有关部门已经积极介入，争取早日解决老旧小区停车难问题。",
    "py": "Mùqián, zhèngfǔ yǒuguān bùmén yǐjīng jījí jièrù, zhēngqǔ zǎorì jiějué lǎo jiù xiǎoqū tíngchē nán wèntí.",
    "vn": "Hiện nay, các cơ quan chức năng đã tích cực vào cuộc, cố gắng sớm giải quyết chuyện khó đỗ xe ở các khu dân cư cũ."
   },
   {
    "zh": "近期当地发生多起网络诈骗案件，警方已经介入调查。",
    "py": "Jìnqī dāngdì fāshēng duō qǐ wǎngluò zhàpiàn ànjiàn, jǐngfāng yǐjīng jièrù diàochá.",
    "vn": "Gần đây ở địa phương xảy ra nhiều vụ lừa đảo qua mạng, công an đã vào cuộc điều tra."
   }
  ],
  "colloFull": [
   {
    "zh": "警方介入",
    "py": "Jǐngfāng jièrù",
    "vn": "công an vào cuộc"
   },
   {
    "zh": "政府介入",
    "py": "Zhèngfǔ jièrù",
    "vn": "chính quyền can thiệp"
   },
   {
    "zh": "介入方式",
    "py": "Jièrù fāngshì",
    "vn": "cách thức can thiệp"
   },
   {
    "zh": "介入程度",
    "py": "Jièrù chéngdù",
    "vn": "mức độ can thiệp"
   },
   {
    "zh": "介入调查",
    "py": "Jièrù diàochá",
    "vn": "vào cuộc điều tra"
   }
  ],
  "patterns": [
   {
    "s": "（警方 / 政府 / 第三方）+ 介入 + （调查 / 此事）",
    "m": "bên thứ ba vào cuộc"
   },
   {
    "s": "……的介入",
    "m": "sự can thiệp của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chuyện tình cảm của hai người, người ngoài tốt nhất đừng can thiệp.",
    "answer": "两个人的感情问题，外人最好不要介入。",
    "answerPy": "Liǎng gè rén de gǎnqíng wèntí, wàirén zuìhǎo búyào jièrù.",
    "note": "最好不要 + 介入.",
    "pair": "不要介入"
   },
   {
    "promptLang": "vi",
    "prompt": "Nhờ sự can thiệp của nhà trường, mâu thuẫn giữa hai học sinh nhanh chóng được giải quyết.",
    "answer": "由于学校的介入，两个学生之间的矛盾很快得到了解决。",
    "answerPy": "Yóuyú xuéxiào de jièrù, liǎng gè xuésheng zhījiān de máodùn hěn kuài dédào le jiějué.",
    "note": "……的介入 dùng như danh từ; 得到解决 = được giải quyết.",
    "pair": "……的介入"
   }
  ]
 },
 {
  "n": 11,
  "zh": "时日",
  "py": "shírì",
  "pos": "Danh từ",
  "vn": "thời gian (khá dài), ngày tháng",
  "hv": "thời nhật",
  "em": "⏳",
  "lesson": 1,
  "explain": [
   "Thời gian và ngày tháng (时间和日期): 不计时日 (không tính ngày giờ), 延误时日 (để lỡ thời gian); hoặc khoảng thời gian khá dài (较长的时间): 这项工程需要时日.",
   "Văn viết. Cụm hay gặp: 已有时日 (đã khá lâu rồi), 假以时日 (cho thêm thời gian), 时日无多 (chẳng còn bao lâu). Không dùng 时日 cho giờ giấc cụ thể."
  ],
  "usage": "Theo sách: 不计时日, 延误时日, 需要时日. Thêm: 已有时日, 假以时日, 时日无多.",
  "collo": [
   "已有时日",
   "需要时日",
   "假以时日",
   "延误时日"
  ],
  "ex_zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
  "ex_py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
  "ex_vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”.",
  "exList": [
   {
    "zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
    "py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
    "vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”."
   },
   {
    "zh": "这项工程规模很大，需要时日才能完成。",
    "py": "Zhè xiàng gōngchéng guīmó hěn dà, xūyào shírì cáinéng wánchéng.",
    "vn": "Công trình này quy mô rất lớn, cần một thời gian dài mới hoàn thành được."
   },
   {
    "zh": "这孩子很有天赋，假以时日，一定能成为优秀的画家。",
    "py": "Zhè háizi hěn yǒu tiānfù, jiǎ yǐ shírì, yídìng néng chéngwéi yōuxiù de huàjiā.",
    "vn": "Đứa trẻ này rất có năng khiếu, cho thêm thời gian, nhất định sẽ trở thành một hoạ sĩ giỏi."
   }
  ],
  "colloFull": [
   {
    "zh": "已有时日",
    "py": "Yǐ yǒu shírì",
    "vn": "đã có từ lâu"
   },
   {
    "zh": "需要时日",
    "py": "Xūyào shírì",
    "vn": "cần thời gian"
   },
   {
    "zh": "假以时日",
    "py": "Jiǎ yǐ shírì",
    "vn": "cho thêm thời gian"
   },
   {
    "zh": "延误时日",
    "py": "Yánwù shírì",
    "vn": "để lỡ thời gian"
   },
   {
    "zh": "不计时日",
    "py": "Bú jì shírì",
    "vn": "không kể ngày tháng"
   }
  ],
  "patterns": [
   {
    "s": "……出现 / 存在 + 已有时日",
    "m": "… đã xuất hiện / tồn tại khá lâu"
   },
   {
    "s": "假以时日，……",
    "m": "cho thêm thời gian thì …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hiện tượng này đã tồn tại từ lâu, không thể giải quyết trong chốc lát.",
    "answer": "这种现象存在已有时日，不是一时半会儿能解决的。",
    "answerPy": "Zhè zhǒng xiànxiàng cúnzài yǐ yǒu shírì, bú shì yìshí bàn huìr néng jiějué de.",
    "note": "已有时日 văn viết; 一时半会儿 khẩu ngữ = chốc lát.",
    "pair": "已有时日"
   },
   {
    "promptLang": "vi",
    "prompt": "Học ngoại ngữ cần thời gian, đừng nóng vội.",
    "answer": "学外语需要时日，别着急。",
    "answerPy": "Xué wàiyǔ xūyào shírì, bié zháojí.",
    "note": "需要时日 = cần thời gian (dài).",
    "pair": "需要时日"
   }
  ]
 },
 {
  "n": 12,
  "zh": "相容性",
  "py": "xiāngróngxìng",
  "pos": "Danh từ",
  "vn": "tính tương hợp, tính tương thích",
  "hv": "tương dung tính",
  "em": "🧬",
  "lesson": 1,
  "explain": [
   "Khái niệm chỉ các phản ứng sinh học, vật lý, hoá học… sinh ra sau khi vật liệu và cơ thể sống tác động qua lại (材料与生物体之间相互作用后产生的各种生物、物理、化学等反应的一种概念). Trong bài: 组织相容性抗原 = kháng nguyên tương hợp mô (dùng khi ghép tạng).",
   "Thuật ngữ y sinh; trong kỹ thuật, tin học hay nói 兼容性 (tính tương thích phần mềm). Tiếng Việt: “tính tương hợp, tính tương thích”."
  ],
  "usage": "Hay gặp: 组织相容性, 生物相容性, 相容性好 / 差. Tin học thường dùng 兼容性. (từ mở rộng *)",
  "collo": [
   "组织相容性",
   "生物相容性",
   "相容性好",
   "相容性差"
  ],
  "ex_zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
  "ex_py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
  "ex_vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”.",
  "exList": [
   {
    "zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
    "py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
    "vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”."
   },
   {
    "zh": "器官移植前，医生要先检查双方的组织相容性。",
    "py": "Qìguān yízhí qián, yīshēng yào xiān jiǎnchá shuāngfāng de zǔzhī xiāngróngxìng.",
    "vn": "Trước khi ghép tạng, bác sĩ phải kiểm tra tính tương hợp mô của hai bên."
   },
   {
    "zh": "这种新材料的生物相容性很好，可以用来制造人工关节。",
    "py": "Zhè zhǒng xīn cáiliào de shēngwù xiāngróngxìng hěn hǎo, kěyǐ yònglái zhìzào réngōng guānjié.",
    "vn": "Vật liệu mới này có tính tương thích sinh học rất tốt, có thể dùng để chế tạo khớp nhân tạo."
   }
  ],
  "colloFull": [
   {
    "zh": "组织相容性",
    "py": "Zǔzhī xiāngróngxìng",
    "vn": "tính tương hợp mô"
   },
   {
    "zh": "生物相容性",
    "py": "Shēngwù xiāngróngxìng",
    "vn": "tính tương thích sinh học"
   },
   {
    "zh": "相容性好",
    "py": "Xiāngróngxìng hǎo",
    "vn": "tương thích tốt"
   },
   {
    "zh": "相容性差",
    "py": "Xiāngróngxìng chà",
    "vn": "tương thích kém"
   },
   {
    "zh": "相容性检测",
    "py": "Xiāngróngxìng jiǎncè",
    "vn": "xét nghiệm tương hợp"
   }
  ],
  "patterns": [
   {
    "s": "A 和 B 的相容性（好 / 差）",
    "m": "độ tương hợp giữa A và B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mức độ tương hợp càng cao thì tỉ lệ ghép tạng thành công càng cao.",
    "answer": "相容性程度越高，移植成功率就越高。",
    "answerPy": "Xiāngróngxìng chéngdù yuè gāo, yízhí chénggōnglǜ jiù yuè gāo.",
    "note": "越……就越…… (theo chú thích 抗原 của sách).",
    "pair": "越……就越……"
   },
   {
    "promptLang": "vi",
    "prompt": "Hai người có hợp tính nhau không, e rằng còn quan trọng hơn “độ tương hợp” của gen.",
    "answer": "两个人性格合不合得来，恐怕比基因的“相容性”还重要。",
    "answerPy": "Liǎng gè rén xìnggé hé bù hé de lái, kǒngpà bǐ jīyīn de “xiāngróngxìng” hái zhòngyào.",
    "note": "合不合得来 = có hợp nhau không; 恐怕 = e rằng.",
    "pair": "比……还重要"
   }
  ]
 },
 {
  "n": 13,
  "zh": "抗原",
  "py": "kàngyuán",
  "pos": "Danh từ",
  "vn": "kháng nguyên",
  "hv": "kháng nguyên",
  "em": "🦠",
  "lesson": 1,
  "explain": [
   "Chất hữu cơ khi vào máu người và động vật thì làm huyết thanh sinh ra kháng thể và phản ứng hoá học với kháng thể (进入人和动物体的血液中能使血清产生抗体并与抗体发生化学反应的有机物质).",
   "Hán Việt “kháng nguyên” trùng khít tiếng Việt. Đi cặp với 抗体 (kháng thể). Thời dịch bệnh hay nghe 抗原检测 (xét nghiệm nhanh kháng nguyên)."
  ],
  "usage": "Hay gặp: 抗原检测, 组织相容性抗原, 抗原与抗体, 抗原差异. (từ mở rộng *)",
  "collo": [
   "抗原检测",
   "抗原和抗体",
   "组织相容性抗原",
   "抗原差异"
  ],
  "ex_zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
  "ex_py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
  "ex_vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”.",
  "exList": [
   {
    "zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
    "py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
    "vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”."
   },
   {
    "zh": "抗原进入人体以后，会刺激身体产生抗体。",
    "py": "Kàngyuán jìnrù réntǐ yǐhòu, huì cìjī shēntǐ chǎnshēng kàngtǐ.",
    "vn": "Kháng nguyên sau khi vào cơ thể sẽ kích thích cơ thể sinh ra kháng thể."
   },
   {
    "zh": "他早上做了抗原检测，结果是阴性。",
    "py": "Tā zǎoshang zuò le kàngyuán jiǎncè, jiéguǒ shì yīnxìng.",
    "vn": "Sáng nay anh ấy làm xét nghiệm nhanh kháng nguyên, kết quả âm tính."
   }
  ],
  "colloFull": [
   {
    "zh": "抗原检测",
    "py": "Kàngyuán jiǎncè",
    "vn": "xét nghiệm kháng nguyên"
   },
   {
    "zh": "抗原和抗体",
    "py": "Kàngyuán hé kàngtǐ",
    "vn": "kháng nguyên và kháng thể"
   },
   {
    "zh": "组织相容性抗原",
    "py": "Zǔzhī xiāngróngxìng kàngyuán",
    "vn": "kháng nguyên tương hợp mô"
   },
   {
    "zh": "抗原差异",
    "py": "Kàngyuán chāyì",
    "vn": "khác biệt kháng nguyên"
   },
   {
    "zh": "抗原阳性",
    "py": "Kàngyuán yángxìng",
    "vn": "dương tính kháng nguyên"
   }
  ],
  "patterns": [
   {
    "s": "做抗原检测",
    "m": "làm xét nghiệm kháng nguyên"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Theo giới thiệu, khác biệt kháng nguyên giữa hai người càng lớn thì sức hút giữa họ càng mạnh.",
    "answer": "据介绍，两个人的抗原差异越大，彼此之间的吸引力就越强。",
    "answerPy": "Jù jièshào, liǎng gè rén de kàngyuán chāyì yuè dà, bǐcǐ zhījiān de xīyǐnlì jiù yuè qiáng.",
    "note": "据介绍 = theo giới thiệu; 越……就越…….",
    "pair": "据介绍"
   },
   {
    "promptLang": "vi",
    "prompt": "Kháng nguyên và kháng thể giống như ổ khoá và chìa khoá.",
    "answer": "抗原和抗体就像锁和钥匙一样。",
    "answerPy": "Kàngyuán hé kàngtǐ jiù xiàng suǒ hé yàoshi yíyàng.",
    "note": "就像……一样 = giống như ….",
    "pair": "就像……一样"
   }
  ]
 },
 {
  "n": 14,
  "zh": "匹配",
  "py": "pǐpèi",
  "pos": "Động từ",
  "vn": "ghép đôi, khớp, tương xứng",
  "hv": "thất phối",
  "em": "🧩",
  "lesson": 1,
  "explain": [
   "Thường chỉ phối hợp, kết hợp ăn khớp (配合或搭配); cũng chỉ hợp để thành vợ chồng (适合成为夫妻). Trong bài: AI匹配相亲 = xem mắt ghép đôi bằng AI; 匹配度 = độ phù hợp.",
   "Còn dùng trong kỹ thuật, tuyển dụng: 型号匹配 (khớp đời máy), 能力与岗位匹配 (năng lực tương xứng vị trí). Hán Việt “thất phối” hầu như không dùng; tiếng Việt: “ghép đôi, khớp, tương xứng, phù hợp”."
  ],
  "usage": "Hay gặp: 匹配度, 进行匹配, A与B相匹配, 能力与岗位不匹配, 智能匹配, 匹配成功.",
  "collo": [
   "匹配度",
   "智能匹配",
   "匹配成功",
   "与岗位相匹配"
  ],
  "ex_zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
  "ex_py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
  "ex_vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”.",
  "exList": [
   {
    "zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
    "py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
    "vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”."
   },
   {
    "zh": "他的学历和能力都与这个岗位相匹配。",
    "py": "Tā de xuélì hé nénglì dōu yǔ zhège gǎngwèi xiāng pǐpèi.",
    "vn": "Bằng cấp và năng lực của anh ấy đều tương xứng với vị trí này."
   },
   {
    "zh": "系统根据乘客的位置，自动为他匹配最近的司机。",
    "py": "Xìtǒng gēnjù chéngkè de wèizhi, zìdòng wèi tā pǐpèi zuìjìn de sījī.",
    "vn": "Hệ thống căn cứ vào vị trí của hành khách, tự động ghép cho anh ta tài xế gần nhất."
   }
  ],
  "colloFull": [
   {
    "zh": "匹配度",
    "py": "Pǐpèidù",
    "vn": "độ phù hợp"
   },
   {
    "zh": "智能匹配",
    "py": "Zhìnéng pǐpèi",
    "vn": "ghép đôi thông minh"
   },
   {
    "zh": "匹配成功",
    "py": "Pǐpèi chénggōng",
    "vn": "ghép đôi thành công"
   },
   {
    "zh": "与岗位相匹配",
    "py": "Yǔ gǎngwèi xiāng pǐpèi",
    "vn": "tương xứng với vị trí"
   },
   {
    "zh": "不太匹配",
    "py": "Bú tài pǐpèi",
    "vn": "không khớp lắm"
   }
  ],
  "patterns": [
   {
    "s": "A 与 / 和 B（相）匹配",
    "m": "A khớp / tương xứng với B"
   },
   {
    "s": "为……匹配……",
    "m": "ghép … cho …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Phần mềm này nói độ phù hợp của hai chúng tôi lên tới 95%.",
    "answer": "这个软件说我们俩的匹配度高达95%。",
    "answerPy": "Zhège ruǎnjiàn shuō wǒmen liǎ de pǐpèidù gāo dá 95%.",
    "note": "高达 = lên tới (văn viết).",
    "pair": "匹配度高达……"
   },
   {
    "promptLang": "vi",
    "prompt": "Mức lương anh ấy đòi không khớp lắm với kinh nghiệm làm việc của anh ấy.",
    "answer": "他要求的工资和他的工作经验不太匹配。",
    "answerPy": "Tā yāoqiú de gōngzī hé tā de gōngzuò jīngyàn bú tài pǐpèi.",
    "note": "和……不太匹配 = không khớp lắm với ….",
    "pair": "和……不匹配"
   }
  ]
 },
 {
  "n": 15,
  "zh": "眼缘",
  "py": "yǎnyuán",
  "pos": "Danh từ",
  "vn": "duyên nhìn, cảm tình từ cái nhìn đầu tiên",
  "hv": "nhãn duyên",
  "em": "👀",
  "lesson": 1,
  "explain": [
   "Hai người lần đầu gặp mặt đã bị vẻ ngoài, khí chất của đối phương thu hút (两个人在第一次见面的时候被对方的外表长相、气质所吸引). 有眼缘 = vừa nhìn đã thấy có cảm tình.",
   "Khẩu ngữ, dùng cả cho người lẫn đồ vật (这件衣服跟我有眼缘 = cái áo này nhìn là thích). Tiếng Việt gần với “hợp nhãn, nhìn là mến, có duyên”."
  ],
  "usage": "Hay gặp: 有眼缘, 没眼缘, 看眼缘, 讲眼缘, 跟……有眼缘. Đối lập trong bài: 有眼缘 ↔ 不来电. (từ mở rộng *)",
  "collo": [
   "有眼缘",
   "没眼缘",
   "看眼缘",
   "讲眼缘"
  ],
  "ex_zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
  "ex_py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
  "ex_vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”.",
  "exList": [
   {
    "zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
    "py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
    "vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”."
   },
   {
    "zh": "买东西我全看眼缘，看着顺眼就买。",
    "py": "Mǎi dōngxi wǒ quán kàn yǎnyuán, kàn zhe shùnyǎn jiù mǎi.",
    "vn": "Mua đồ tôi hoàn toàn theo cảm giác, nhìn thấy ưng mắt là mua."
   },
   {
    "zh": "那只小狗跟我特别有眼缘，我一眼就决定收养它。",
    "py": "Nà zhī xiǎogǒu gēn wǒ tèbié yǒu yǎnyuán, wǒ yì yǎn jiù juédìng shōuyǎng tā.",
    "vn": "Con chó nhỏ đó với tôi rất hợp nhãn, tôi nhìn một cái là quyết định nhận nuôi."
   }
  ],
  "colloFull": [
   {
    "zh": "有眼缘",
    "py": "Yǒu yǎnyuán",
    "vn": "hợp nhãn, nhìn là mến"
   },
   {
    "zh": "没眼缘",
    "py": "Méi yǎnyuán",
    "vn": "nhìn không thấy cảm tình"
   },
   {
    "zh": "看眼缘",
    "py": "Kàn yǎnyuán",
    "vn": "tuỳ cảm giác đầu tiên"
   },
   {
    "zh": "讲眼缘",
    "py": "Jiǎng yǎnyuán",
    "vn": "coi trọng ấn tượng đầu"
   },
   {
    "zh": "跟……有眼缘",
    "py": "Gēn…… yǒu yǎnyuán",
    "vn": "thấy hợp nhãn với …"
   }
  ],
  "patterns": [
   {
    "s": "A 跟 B 有眼缘",
    "m": "A thấy B hợp nhãn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lần đầu gặp mặt, tôi đã thấy rất có cảm tình với cô ấy.",
    "answer": "第一次见面，我就觉得跟她很有眼缘。",
    "answerPy": "Dì yí cì jiànmiàn, wǒ jiù juéde gēn tā hěn yǒu yǎnyuán.",
    "note": "跟……很有眼缘.",
    "pair": "跟……有眼缘"
   },
   {
    "promptLang": "vi",
    "prompt": "Người ta nói xem mắt phải xem duyên nhìn, nhưng tôi thấy tính cách quan trọng hơn.",
    "answer": "人们说相亲要看眼缘，可我觉得性格更重要。",
    "answerPy": "Rénmen shuō xiāngqīn yào kàn yǎnyuán, kě wǒ juéde xìnggé gèng zhòngyào.",
    "note": "看眼缘 = dựa vào cảm giác đầu tiên.",
    "pair": "看眼缘"
   }
  ]
 },
 {
  "n": 16,
  "zh": "反之",
  "py": "fǎnzhī",
  "pos": "Liên từ",
  "vn": "ngược lại",
  "hv": "phản chi",
  "em": "🔄",
  "lesson": 1,
  "explain": [
   "Trái với điều này; nói ngược lại hoặc làm ngược lại (与此相反；反过来说或反过来做). Đứng đầu vế sau, nêu trường hợp ngược với vế trước.",
   "Văn viết, gọn hơn 相反 / 反过来说. 之 = điều vừa nói. Sau 反之 hay có 则 / 便 / 就. Đừng nhầm với 反而 (trái lại — kết quả ngược dự đoán). Xem phần ngữ pháp."
  ],
  "usage": "Hay gặp: ……；反之，……则 / 就 / 便……; 反之亦然 (ngược lại cũng vậy).",
  "collo": [
   "反之则弱",
   "反之亦然",
   "反之就会……",
   "反之便……"
  ],
  "ex_zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
  "ex_py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
  "ex_vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”.",
  "exList": [
   {
    "zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
    "py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
    "vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”."
   },
   {
    "zh": "价格合理，顾客就多；反之，生意就难做。",
    "py": "Jiàgé hélǐ, gùkè jiù duō; fǎnzhī, shēngyi jiù nán zuò.",
    "vn": "Giá cả hợp lý thì khách đông; ngược lại thì làm ăn khó khăn."
   },
   {
    "zh": "你尊重别人，别人也会尊重你，反之亦然。",
    "py": "Nǐ zūnzhòng biérén, biérén yě huì zūnzhòng nǐ, fǎnzhī yìrán.",
    "vn": "Bạn tôn trọng người khác thì người khác cũng tôn trọng bạn, và ngược lại."
   }
  ],
  "colloFull": [
   {
    "zh": "反之则弱",
    "py": "Fǎnzhī zé ruò",
    "vn": "ngược lại thì yếu"
   },
   {
    "zh": "反之亦然",
    "py": "Fǎnzhī yìrán",
    "vn": "ngược lại cũng vậy"
   },
   {
    "zh": "反之就会……",
    "py": "Fǎnzhī jiù huì……",
    "vn": "ngược lại thì sẽ …"
   },
   {
    "zh": "反之便……",
    "py": "Fǎnzhī biàn……",
    "vn": "ngược lại thì …"
   },
   {
    "zh": "反之，如果……",
    "py": "Fǎnzhī, rúguǒ……",
    "vn": "ngược lại, nếu …"
   }
  ],
  "patterns": [
   {
    "s": "（如果）A，就 B；反之，（则）C",
    "m": "nếu A thì B; ngược lại thì C"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tìm được công việc mình thích thì càng làm càng hăng; ngược lại thì sẽ thấy rất mệt.",
    "answer": "找到自己喜欢的工作，就会越干越有劲；反之，就会觉得很累。",
    "answerPy": "Zhǎodào zìjǐ xǐhuan de gōngzuò, jiù huì yuè gān yuè yǒu jìn; fǎnzhī, jiù huì juéde hěn lèi.",
    "note": "反之 đứng đầu vế sau, tiếp theo là 就.",
    "pair": "反之，就……"
   },
   {
    "promptLang": "vi",
    "prompt": "Đầu tư nhiều cho giáo dục thì xã hội tiến bộ nhanh; ngược lại thì tụt hậu.",
    "answer": "在教育上投入多，社会就进步快；反之则落后。",
    "answerPy": "Zài jiàoyù shàng tóurù duō, shèhuì jiù jìnbù kuài; fǎnzhī zé luòhòu.",
    "note": "反之则 + V — văn viết rất gọn.",
    "pair": "反之则……"
   }
  ]
 },
 {
  "n": 17,
  "zh": "俗称",
  "py": "súchēng",
  "pos": "Động từ",
  "vn": "thường gọi là, dân gian gọi là",
  "hv": "tục xưng",
  "em": "🗣️",
  "lesson": 1,
  "explain": [
   "Gọi theo cách thông tục, dân gian (通俗地叫作). Trong bài: 反之则弱，俗称“不来电” — ngược lại thì yếu, dân gian gọi là “không có điện” (không rung động).",
   "Cũng làm danh từ: 这是它的俗称 (đây là tên gọi dân gian của nó). Tiếng Việt: “thường gọi là, dân gian gọi là, tục gọi là”. Cặp đối: 学名 (tên khoa học) ↔ 俗称."
  ],
  "usage": "Hay gặp: ……，俗称……, ……的俗称, 民间俗称. So sánh: 学名, 简称, 又称, 统称. (từ mở rộng *)",
  "collo": [
   "俗称“不来电”",
   "……的俗称",
   "民间俗称",
   "俗称为"
  ],
  "ex_zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
  "ex_py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
  "ex_vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”.",
  "exList": [
   {
    "zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
    "py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
    "vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”."
   },
   {
    "zh": "马铃薯俗称土豆，是很多家庭餐桌上的常见菜。",
    "py": "Mǎlíngshǔ súchēng tǔdòu, shì hěn duō jiātíng cānzhuō shàng de chángjiàn cài.",
    "vn": "Mã linh thự, thường gọi là khoai tây, là món quen thuộc trên mâm cơm nhiều gia đình."
   },
   {
    "zh": "“月光族”是对每个月把工资花光的年轻人的俗称。",
    "py": "“Yuèguāngzú” shì duì měi gè yuè bǎ gōngzī huāguāng de niánqīngrén de súchēng.",
    "vn": "“Tộc ánh trăng” là cách gọi dân dã những người trẻ tiêu hết sạch lương mỗi tháng."
   }
  ],
  "colloFull": [
   {
    "zh": "俗称“不来电”",
    "py": "Súchēng “bù láidiàn”",
    "vn": "thường gọi là “không có điện”"
   },
   {
    "zh": "……的俗称",
    "py": "…… De súchēng",
    "vn": "tên gọi dân gian của …"
   },
   {
    "zh": "民间俗称",
    "py": "Mínjiān súchēng",
    "vn": "dân gian gọi là"
   },
   {
    "zh": "俗称为",
    "py": "Súchēng wèi",
    "vn": "thường được gọi là"
   },
   {
    "zh": "学名和俗称",
    "py": "Xuémíng hé súchēng",
    "vn": "tên khoa học và tên thường gọi"
   }
  ],
  "patterns": [
   {
    "s": "A，俗称 B",
    "m": "A, dân gian gọi là B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những người trẻ ở nhà không đi làm, sống hoàn toàn dựa vào bố mẹ, dân gian gọi là “tộc ăn bám”.",
    "answer": "在家不工作、全靠父母养活的年轻人，俗称“啃老族”。",
    "answerPy": "Zài jiā bù gōngzuò, quán kào fùmǔ yǎnghuó de niánqīngrén, súchēng “kěnlǎozú”.",
    "note": "啃老族 = tộc ăn bám bố mẹ.",
    "pair": "俗称"
   },
   {
    "promptLang": "vi",
    "prompt": "Tên khoa học của bệnh này rất khó nhớ, nhưng tên thường gọi thì ai cũng biết.",
    "answer": "这种病的学名很难记，可它的俗称谁都知道。",
    "answerPy": "Zhè zhǒng bìng de xuémíng hěn nán jì, kě tā de súchēng shuí dōu zhīdao.",
    "note": "学名 ↔ 俗称.",
    "pair": "学名 / 俗称"
   }
  ]
 },
 {
  "n": 18,
  "zh": "来电",
  "py": "láidiàn",
  "pos": "Tính từ",
  "vn": "có cảm giác, rung động (khẩu ngữ: “có điện”)",
  "hv": "lai điện",
  "em": "⚡",
  "lesson": 1,
  "explain": [
   "Nam nữ có cảm giác thích đối phương (男女双方对对方有喜欢的感觉). 不来电 = không rung động, không có cảm giác.",
   "Khẩu ngữ, ví von như dòng điện chạy qua — giống tiếng Việt “có điện, có tia lửa”. Chú ý: 来电 còn là động từ / danh từ thường: 来电话 (gọi điện tới), 来电显示 (hiện số người gọi) — chữ giống nhưng nghĩa khác."
  ],
  "usage": "Hay gặp: 不来电, 很来电, 对……来电, 来电的感觉. Nghĩa khác: 来电显示 (hiển thị số gọi đến), 感谢来电 (cảm ơn đã gọi).",
  "collo": [
   "不来电",
   "很来电",
   "对他来电",
   "来电的感觉"
  ],
  "ex_zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
  "ex_py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
  "ex_vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”.",
  "exList": [
   {
    "zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
    "py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
    "vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”."
   },
   {
    "zh": "他人挺好的，可我就是对他不来电。",
    "py": "Tā rén tǐng hǎo de, kě wǒ jiùshì duì tā bù láidiàn.",
    "vn": "Anh ấy là người khá tốt, nhưng tôi cứ không có cảm giác gì với anh ấy."
   },
   {
    "zh": "两个人聊了一晚上，越聊越来电。",
    "py": "Liǎng gè rén liáo le yì wǎnshang, yuè liáo yuè láidiàn.",
    "vn": "Hai người nói chuyện cả buổi tối, càng nói càng thấy rung động."
   }
  ],
  "colloFull": [
   {
    "zh": "不来电",
    "py": "Bù láidiàn",
    "vn": "không có cảm giác"
   },
   {
    "zh": "很来电",
    "py": "Hěn láidiàn",
    "vn": "rất có cảm giác"
   },
   {
    "zh": "对他来电",
    "py": "Duì tā láidiàn",
    "vn": "có cảm giác với anh ấy"
   },
   {
    "zh": "来电的感觉",
    "py": "Láidiàn de gǎnjué",
    "vn": "cảm giác rung động"
   },
   {
    "zh": "互相来电",
    "py": "Hùxiāng láidiàn",
    "vn": "cả hai cùng rung động"
   }
  ],
  "patterns": [
   {
    "s": "A 对 B（不）来电",
    "m": "A (không) có cảm giác với B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Xem mắt ba lần rồi mà vẫn chưa có ai khiến tôi rung động.",
    "answer": "相亲了三次，可还没有一个让我来电的。",
    "answerPy": "Xiāngqīn le sān cì, kě hái méiyǒu yí gè ràng wǒ láidiàn de.",
    "note": "让我来电的 = người khiến tôi có cảm giác.",
    "pair": "让……来电"
   },
   {
    "promptLang": "vi",
    "prompt": "Hai người hợp nhãn chưa chắc đã có cảm giác với nhau.",
    "answer": "两个人有眼缘，不一定就互相来电。",
    "answerPy": "Liǎng gè rén yǒu yǎnyuán, bùyídìng jiù hùxiāng láidiàn.",
    "note": "有眼缘 ≠ 来电 — cặp từ trong bài.",
    "pair": "不一定……"
   }
  ]
 },
 {
  "n": 19,
  "zh": "一番",
  "py": "yīfān",
  "pos": "Lượng từ",
  "vn": "một phen, một lượt, một hồi",
  "hv": "nhất phiên",
  "em": "🔁",
  "lesson": 1,
  "explain": [
   "Lượng từ dùng cho tâm tư, lời nói, quá trình… (用于心思、言语、过程等), số từ chỉ là 一 hoặc 几: 一番好意 (một tấm lòng tốt), 一番话 (một lời / một tràng lời), 一番事业 (một sự nghiệp).",
   "Văn viết, trang trọng hơn 一下 / 一次; hay đi với động từ hai âm tiết: 进行一番 + V (进行一番梳理 / 调查 / 讨论), V + 了一番 (打扮了一番, 研究了一番). Đọc thực tế yì fān (一 đổi thanh)."
  ],
  "usage": "Theo sách: 一番好意, 一番话, 一番事业; 词语搭配: 下一番功夫, 干一番事业, 有一番作为, 取得一番成绩. Thêm: 进行一番 + V.",
  "collo": [
   "下一番功夫",
   "干一番事业",
   "有一番作为",
   "取得一番成绩"
  ],
  "ex_zh": "依靠技术手段，相关软件可以通过事先设计并提取的问题对双方的信息进行一番全方位的交互梳理，涉及价值观、性格、兴趣爱好、受教育程度、经济条件，家庭背景等社会性的因素。",
  "ex_py": "Yīkào jìshù shǒuduàn, xiāngguān ruǎnjiàn kěyǐ tōngguò shìxiān shèjì bìng tíqǔ de wèntí duì shuāngfāng de xìnxī jìnxíng yì fān quánfāngwèi de jiāohù shūlǐ, shèjí jiàzhíguān, xìnggé, xìngqù àihào, shòu jiàoyù chéngdù, jīngjì tiáojiàn, jiātíng bèijǐng děng shèhuìxìng de yīnsù.",
  "ex_vn": "Dựa vào phương tiện kỹ thuật, các phần mềm liên quan có thể thông qua những câu hỏi được thiết kế và chắt lọc từ trước để sắp xếp, đối chiếu qua lại thông tin của hai bên một cách toàn diện, liên quan đến các yếu tố xã hội như giá trị quan, tính cách, sở thích, trình độ học vấn, điều kiện kinh tế, hoàn cảnh gia đình.",
  "exList": [
   {
    "zh": "依靠技术手段，相关软件可以通过事先设计并提取的问题对双方的信息进行一番全方位的交互梳理，涉及价值观、性格、兴趣爱好、受教育程度、经济条件，家庭背景等社会性的因素。",
    "py": "Yīkào jìshù shǒuduàn, xiāngguān ruǎnjiàn kěyǐ tōngguò shìxiān shèjì bìng tíqǔ de wèntí duì shuāngfāng de xìnxī jìnxíng yì fān quánfāngwèi de jiāohù shūlǐ, shèjí jiàzhíguān, xìnggé, xìngqù àihào, shòu jiàoyù chéngdù, jīngjì tiáojiàn, jiātíng bèijǐng děng shèhuìxìng de yīnsù.",
    "vn": "Dựa vào phương tiện kỹ thuật, các phần mềm liên quan có thể thông qua những câu hỏi được thiết kế và chắt lọc từ trước để sắp xếp, đối chiếu qua lại thông tin của hai bên một cách toàn diện, liên quan đến các yếu tố xã hội như giá trị quan, tính cách, sở thích, trình độ học vấn, điều kiện kinh tế, hoàn cảnh gia đình."
   },
   {
    "zh": "青年人要想干一番轰轰烈烈的事业，少不了拼搏精神。",
    "py": "Qīngniánrén yào xiǎng gàn yì fān hōnghōng-lièliè de shìyè, shǎo bu liǎo pīnbó jīngshén.",
    "vn": "Người trẻ muốn làm nên một sự nghiệp lẫy lừng thì không thể thiếu tinh thần phấn đấu."
   },
   {
    "zh": "要学习戏剧，打基础的阶段是需要下一番苦功夫的。",
    "py": "Yào xuéxí xìjù, dǎ jīchǔ de jiēduàn shì xūyào xià yì fān kǔ gōngfu de.",
    "vn": "Muốn học hí kịch, giai đoạn đặt nền móng là phải bỏ ra nhiều công sức khổ luyện."
   }
  ],
  "colloFull": [
   {
    "zh": "下一番功夫",
    "py": "Xià yì fān gōngfu",
    "vn": "bỏ ra một phen công sức"
   },
   {
    "zh": "干一番事业",
    "py": "Gān yì fān shìyè",
    "vn": "làm nên một sự nghiệp"
   },
   {
    "zh": "有一番作为",
    "py": "Yǒu yì fān zuòwéi",
    "vn": "làm được chút thành tựu"
   },
   {
    "zh": "取得一番成绩",
    "py": "Qǔdé yì fān chéngjì",
    "vn": "đạt được thành tích nhất định"
   },
   {
    "zh": "一番好意",
    "py": "Yì fān hǎoyì",
    "vn": "một tấm lòng tốt"
   }
  ],
  "patterns": [
   {
    "s": "进行一番 + V（hai âm tiết）",
    "m": "tiến hành một lượt …"
   },
   {
    "s": "V + 了一番",
    "m": "… một hồi, một phen"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trước khi ký hợp đồng, chúng tôi đã tiến hành một cuộc tìm hiểu về công ty này.",
    "answer": "签合同之前，我们对这家公司进行了一番调查。",
    "answerPy": "Qiān hétong zhīqián, wǒmen duì zhè jiā gōngsī jìnxíng le yì fān diàochá.",
    "note": "对……进行一番 + V.",
    "pair": "进行一番"
   },
   {
    "promptLang": "vi",
    "prompt": "Một lời của thầy khiến tôi suy nghĩ rất lâu.",
    "answer": "老师的一番话让我想了很久。",
    "answerPy": "Lǎoshī de yì fān huà ràng wǒ xiǎng le hěn jiǔ.",
    "note": "一番话 = một lời (có trọng lượng).",
    "pair": "一番话"
   }
  ]
 },
 {
  "n": 20,
  "zh": "交互",
  "py": "jiāohù",
  "pos": "Động từ",
  "vn": "tương tác, qua lại",
  "hv": "giao hỗ",
  "em": "🔁",
  "lesson": 1,
  "explain": [
   "Liên hệ với nhau, liên quan qua lại (相互联系，相互关联). Trong bài: 交互梳理 = sắp xếp, đối chiếu qua lại thông tin của hai bên.",
   "Rất hay gặp trong công nghệ: 人机交互 (tương tác người – máy), 交互设计 (thiết kế tương tác), 交互式 (dạng tương tác). Hán Việt “giao hỗ” không dùng; tiếng Việt nói “tương tác”."
  ],
  "usage": "Hay gặp: 人机交互, 交互设计, 交互式教学, 交互体验, 信息交互. (từ mở rộng *)",
  "collo": [
   "人机交互",
   "交互设计",
   "交互式教学",
   "信息交互"
  ],
  "ex_zh": "依靠技术手段，相关软件可以通过事先设计并提取的问题对双方的信息进行一番全方位的交互梳理，涉及价值观、性格、兴趣爱好、受教育程度、经济条件，家庭背景等社会性的因素。",
  "ex_py": "Yīkào jìshù shǒuduàn, xiāngguān ruǎnjiàn kěyǐ tōngguò shìxiān shèjì bìng tíqǔ de wèntí duì shuāngfāng de xìnxī jìnxíng yì fān quánfāngwèi de jiāohù shūlǐ, shèjí jiàzhíguān, xìnggé, xìngqù àihào, shòu jiàoyù chéngdù, jīngjì tiáojiàn, jiātíng bèijǐng děng shèhuìxìng de yīnsù.",
  "ex_vn": "Dựa vào phương tiện kỹ thuật, các phần mềm liên quan có thể thông qua những câu hỏi được thiết kế và chắt lọc từ trước để sắp xếp, đối chiếu qua lại thông tin của hai bên một cách toàn diện, liên quan đến các yếu tố xã hội như giá trị quan, tính cách, sở thích, trình độ học vấn, điều kiện kinh tế, hoàn cảnh gia đình.",
  "exList": [
   {
    "zh": "依靠技术手段，相关软件可以通过事先设计并提取的问题对双方的信息进行一番全方位的交互梳理，涉及价值观、性格、兴趣爱好、受教育程度、经济条件，家庭背景等社会性的因素。",
    "py": "Yīkào jìshù shǒuduàn, xiāngguān ruǎnjiàn kěyǐ tōngguò shìxiān shèjì bìng tíqǔ de wèntí duì shuāngfāng de xìnxī jìnxíng yì fān quánfāngwèi de jiāohù shūlǐ, shèjí jiàzhíguān, xìnggé, xìngqù àihào, shòu jiàoyù chéngdù, jīngjì tiáojiàn, jiātíng bèijǐng děng shèhuìxìng de yīnsù.",
    "vn": "Dựa vào phương tiện kỹ thuật, các phần mềm liên quan có thể thông qua những câu hỏi được thiết kế và chắt lọc từ trước để sắp xếp, đối chiếu qua lại thông tin của hai bên một cách toàn diện, liên quan đến các yếu tố xã hội như giá trị quan, tính cách, sở thích, trình độ học vấn, điều kiện kinh tế, hoàn cảnh gia đình."
   },
   {
    "zh": "这款应用的交互设计很简单，老人也能很快学会。",
    "py": "Zhè kuǎn yìngyòng de jiāohù shèjì hěn jiǎndān, lǎorén yě néng hěn kuài xuéhuì.",
    "vn": "Thiết kế tương tác của ứng dụng này rất đơn giản, người già cũng học được nhanh."
   },
   {
    "zh": "交互式课堂让学生不再只是被动地听讲。",
    "py": "Jiāohùshì kètáng ràng xuésheng bú zài zhǐshì bèidòng de tīng jiǎng.",
    "vn": "Lớp học tương tác khiến học sinh không còn chỉ thụ động ngồi nghe."
   }
  ],
  "colloFull": [
   {
    "zh": "人机交互",
    "py": "Rénjī jiāohù",
    "vn": "tương tác người – máy"
   },
   {
    "zh": "交互设计",
    "py": "Jiāohù shèjì",
    "vn": "thiết kế tương tác"
   },
   {
    "zh": "交互式教学",
    "py": "Jiāohùshì jiàoxué",
    "vn": "dạy học tương tác"
   },
   {
    "zh": "信息交互",
    "py": "Xìnxī jiāohù",
    "vn": "trao đổi thông tin qua lại"
   },
   {
    "zh": "交互体验",
    "py": "Jiāohù tǐyàn",
    "vn": "trải nghiệm tương tác"
   }
  ],
  "patterns": [
   {
    "s": "人机交互 / 交互式 + N",
    "m": "tương tác người – máy / … dạng tương tác"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trợ lý giọng nói khiến tương tác người – máy ngày càng tự nhiên.",
    "answer": "语音助手让人机交互变得越来越自然。",
    "answerPy": "Yǔyīn zhùshǒu ràng rénjī jiāohù biànde yuèláiyuè zìrán.",
    "note": "让……变得 + tính từ.",
    "pair": "人机交互"
   },
   {
    "promptLang": "vi",
    "prompt": "Trải nghiệm tương tác của trang web này thật sự quá tệ.",
    "answer": "这个网站的交互体验实在太差了。",
    "answerPy": "Zhège wǎngzhàn de jiāohù tǐyàn shízai tài chà le.",
    "note": "实在太……了 = thật sự quá ….",
    "pair": "交互体验"
   }
  ]
 },
 {
  "n": 21,
  "zh": "全方位",
  "py": "quánfāngwèi",
  "pos": "Danh từ",
  "vn": "toàn diện, mọi phương diện",
  "hv": "toàn phương vị",
  "em": "🧭",
  "lesson": 1,
  "explain": [
   "Bốn phương tám hướng; mọi phương hướng, vị trí, mọi phương diện (四面八方；各个方向或位置，所有的方面): 全方位检查, 全方位合作.",
   "Hay làm định ngữ (全方位的服务) hoặc trạng ngữ (全方位满足需求). Gần nghĩa 全面 nhưng 全方位 nhấn “mọi góc độ, không bỏ sót hướng nào”, sắc thái báo chí, quảng cáo."
  ],
  "usage": "Theo sách: 全方位检查, 全方位合作; 词语搭配: 全方位合作, 全方位检查, 全方位服务. Thêm: 全方位发展, 全方位满足.",
  "collo": [
   "全方位合作",
   "全方位检查",
   "全方位服务",
   "全方位发展"
  ],
  "ex_zh": "依靠技术手段，相关软件可以通过事先设计并提取的问题对双方的信息进行一番全方位的交互梳理，涉及价值观、性格、兴趣爱好、受教育程度、经济条件，家庭背景等社会性的因素。",
  "ex_py": "Yīkào jìshù shǒuduàn, xiāngguān ruǎnjiàn kěyǐ tōngguò shìxiān shèjì bìng tíqǔ de wèntí duì shuāngfāng de xìnxī jìnxíng yì fān quánfāngwèi de jiāohù shūlǐ, shèjí jiàzhíguān, xìnggé, xìngqù àihào, shòu jiàoyù chéngdù, jīngjì tiáojiàn, jiātíng bèijǐng děng shèhuìxìng de yīnsù.",
  "ex_vn": "Dựa vào phương tiện kỹ thuật, các phần mềm liên quan có thể thông qua những câu hỏi được thiết kế và chắt lọc từ trước để sắp xếp, đối chiếu qua lại thông tin của hai bên một cách toàn diện, liên quan đến các yếu tố xã hội như giá trị quan, tính cách, sở thích, trình độ học vấn, điều kiện kinh tế, hoàn cảnh gia đình.",
  "exList": [
   {
    "zh": "依靠技术手段，相关软件可以通过事先设计并提取的问题对双方的信息进行一番全方位的交互梳理，涉及价值观、性格、兴趣爱好、受教育程度、经济条件，家庭背景等社会性的因素。",
    "py": "Yīkào jìshù shǒuduàn, xiāngguān ruǎnjiàn kěyǐ tōngguò shìxiān shèjì bìng tíqǔ de wèntí duì shuāngfāng de xìnxī jìnxíng yì fān quánfāngwèi de jiāohù shūlǐ, shèjí jiàzhíguān, xìnggé, xìngqù àihào, shòu jiàoyù chéngdù, jīngjì tiáojiàn, jiātíng bèijǐng děng shèhuìxìng de yīnsù.",
    "vn": "Dựa vào phương tiện kỹ thuật, các phần mềm liên quan có thể thông qua những câu hỏi được thiết kế và chắt lọc từ trước để sắp xếp, đối chiếu qua lại thông tin của hai bên một cách toàn diện, liên quan đến các yếu tố xã hội như giá trị quan, tính cách, sở thích, trình độ học vấn, điều kiện kinh tế, hoàn cảnh gia đình."
   },
   {
    "zh": "EMS努力为客户提供全方位的物流服务，推出了特快、普快、信件、生鲜等多种业务。",
    "py": "EMS nǔlì wèi kèhù tígōng quánfāngwèi de wùliú fúwù, tuīchū le tèkuài, pǔkuài, xìnjiàn, shēngxiān děng duōzhǒng yèwù.",
    "vn": "EMS nỗ lực cung cấp cho khách hàng dịch vụ hậu cần toàn diện, tung ra nhiều mảng như chuyển phát hoả tốc, chuyển phát thường, thư tín, hàng tươi sống."
   },
   {
    "zh": "公司宗旨是提供优质产品和最佳服务，全方位满足市场需求。",
    "py": "Gōngsī zōngzhǐ shì tígōng yōuzhì chǎnpǐn hé zuìjiā fúwù, quánfāngwèi mǎnzú shìchǎng xūqiú.",
    "vn": "Tôn chỉ của công ty là cung cấp sản phẩm chất lượng cao và dịch vụ tốt nhất, đáp ứng nhu cầu thị trường về mọi mặt."
   }
  ],
  "colloFull": [
   {
    "zh": "全方位合作",
    "py": "Quánfāngwèi hézuò",
    "vn": "hợp tác toàn diện"
   },
   {
    "zh": "全方位检查",
    "py": "Quánfāngwèi jiǎnchá",
    "vn": "kiểm tra toàn diện"
   },
   {
    "zh": "全方位服务",
    "py": "Quánfāngwèi fúwù",
    "vn": "dịch vụ toàn diện"
   },
   {
    "zh": "全方位发展",
    "py": "Quánfāngwèi fāzhǎn",
    "vn": "phát triển toàn diện"
   },
   {
    "zh": "全方位满足",
    "py": "Quánfāngwèi mǎnzú",
    "vn": "đáp ứng mọi mặt"
   }
  ],
  "patterns": [
   {
    "s": "全方位的 + N（服务 / 合作 / 检查）",
    "m": "… toàn diện"
   },
   {
    "s": "全方位（地）+ V",
    "m": "… về mọi mặt"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hai trường đại học đã ký thoả thuận hợp tác toàn diện.",
    "answer": "两所大学签订了全方位的合作协议。",
    "answerPy": "Liǎng suǒ dàxué qiāndìng le quánfāngwèi de hézuò xiéyì.",
    "note": "全方位的 + 合作协议.",
    "pair": "全方位的合作"
   },
   {
    "promptLang": "vi",
    "prompt": "Trước khi xuất viện, bác sĩ đã kiểm tra toàn diện cho bà.",
    "answer": "出院前，医生给奶奶做了一次全方位的检查。",
    "answerPy": "Chūyuàn qián, yīshēng gěi nǎinai zuò le yí cì quánfāngwèi de jiǎnchá.",
    "note": "做一次全方位的检查.",
    "pair": "全方位的检查"
   }
  ]
 },
 {
  "n": 22,
  "zh": "梳理",
  "py": "shūlǐ",
  "pos": "Động từ",
  "vn": "sắp xếp, hệ thống lại, rà soát",
  "hv": "sơ lý",
  "em": "🗂️",
  "lesson": 1,
  "explain": [
   "Nghĩa bóng: sắp xếp, phân tích sự việc cho có hệ thống (比喻对事物进行整理、分析). Nghĩa gốc: 梳 = chải (梳头 chải đầu), 理 = sửa sang — như chải mớ tóc rối cho suôn.",
   "Hay đi với vấn đề, mạch lạc, suy nghĩ, tư liệu: 梳理问题, 梳理脉络, 梳理思绪. Khác 整理 (dọn dẹp, sắp xếp đồ vật / tài liệu nói chung): 梳理 nhấn phân tích làm rõ đầu mối. Tiếng Việt: “hệ thống lại, rà soát, sắp xếp lại”."
  ],
  "usage": "Theo sách (词语搭配): 仔细梳理, 全面梳理, 梳理脉络, 梳理思绪. Thêm: 梳理问题, 系统梳理.",
  "collo": [
   "仔细梳理",
   "全面梳理",
   "梳理脉络",
   "梳理思绪"
  ],
  "ex_zh": "依靠技术手段，相关软件可以通过事先设计并提取的问题对双方的信息进行一番全方位的交互梳理，涉及价值观、性格、兴趣爱好、受教育程度、经济条件，家庭背景等社会性的因素。",
  "ex_py": "Yīkào jìshù shǒuduàn, xiāngguān ruǎnjiàn kěyǐ tōngguò shìxiān shèjì bìng tíqǔ de wèntí duì shuāngfāng de xìnxī jìnxíng yì fān quánfāngwèi de jiāohù shūlǐ, shèjí jiàzhíguān, xìnggé, xìngqù àihào, shòu jiàoyù chéngdù, jīngjì tiáojiàn, jiātíng bèijǐng děng shèhuìxìng de yīnsù.",
  "ex_vn": "Dựa vào phương tiện kỹ thuật, các phần mềm liên quan có thể thông qua những câu hỏi được thiết kế và chắt lọc từ trước để sắp xếp, đối chiếu qua lại thông tin của hai bên một cách toàn diện, liên quan đến các yếu tố xã hội như giá trị quan, tính cách, sở thích, trình độ học vấn, điều kiện kinh tế, hoàn cảnh gia đình.",
  "exList": [
   {
    "zh": "依靠技术手段，相关软件可以通过事先设计并提取的问题对双方的信息进行一番全方位的交互梳理，涉及价值观、性格、兴趣爱好、受教育程度、经济条件，家庭背景等社会性的因素。",
    "py": "Yīkào jìshù shǒuduàn, xiāngguān ruǎnjiàn kěyǐ tōngguò shìxiān shèjì bìng tíqǔ de wèntí duì shuāngfāng de xìnxī jìnxíng yì fān quánfāngwèi de jiāohù shūlǐ, shèjí jiàzhíguān, xìnggé, xìngqù àihào, shòu jiàoyù chéngdù, jīngjì tiáojiàn, jiātíng bèijǐng děng shèhuìxìng de yīnsù.",
    "vn": "Dựa vào phương tiện kỹ thuật, các phần mềm liên quan có thể thông qua những câu hỏi được thiết kế và chắt lọc từ trước để sắp xếp, đối chiếu qua lại thông tin của hai bên một cách toàn diện, liên quan đến các yếu tố xã hội như giá trị quan, tính cách, sở thích, trình độ học vấn, điều kiện kinh tế, hoàn cảnh gia đình."
   },
   {
    "zh": "公司打算重新梳理、整合各部门的管理职能，以提质增效。",
    "py": "Gōngsī dǎsuàn chóngxīn shūlǐ, zhěnghé gè bùmén de guǎnlǐ zhínéng, yǐ tízhì zēngxiào.",
    "vn": "Công ty dự định rà soát, hợp nhất lại chức năng quản lý của các phòng ban để nâng cao chất lượng và hiệu quả."
   },
   {
    "zh": "这本书对鲁迅先生1923年—1936年的作品进行了全面梳理。",
    "py": "Zhè běn shū duì Lǔ Xùn xiānsheng 1923 nián — 1936 nián de zuòpǐn jìnxíng le quánmiàn shūlǐ.",
    "vn": "Cuốn sách này đã hệ thống lại toàn diện các tác phẩm của Lỗ Tấn từ năm 1923 đến năm 1936."
   }
  ],
  "colloFull": [
   {
    "zh": "仔细梳理",
    "py": "Zǐxì shūlǐ",
    "vn": "rà soát kỹ"
   },
   {
    "zh": "全面梳理",
    "py": "Quánmiàn shūlǐ",
    "vn": "hệ thống lại toàn diện"
   },
   {
    "zh": "梳理脉络",
    "py": "Shūlǐ màiluò",
    "vn": "làm rõ mạch lạc"
   },
   {
    "zh": "梳理思绪",
    "py": "Shūlǐ sīxù",
    "vn": "sắp xếp lại suy nghĩ"
   },
   {
    "zh": "系统梳理",
    "py": "Xìtǒng shūlǐ",
    "vn": "hệ thống hoá"
   }
  ],
  "patterns": [
   {
    "s": "对……进行梳理",
    "m": "hệ thống lại / rà soát …"
   },
   {
    "s": "梳理 + 脉络 / 思绪 / 问题",
    "m": "làm rõ mạch / suy nghĩ / vấn đề"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trước khi viết luận văn, em nên hệ thống lại mạch tư liệu trước đã.",
    "answer": "写论文之前，你最好先梳理一下资料的脉络。",
    "answerPy": "Xiě lùnwén zhīqián, nǐ zuìhǎo xiān shūlǐ yíxià zīliào de màiluò.",
    "note": "最好先……一下.",
    "pair": "梳理脉络"
   },
   {
    "promptLang": "vi",
    "prompt": "Đi dạo một mình giúp tôi sắp xếp lại suy nghĩ.",
    "answer": "一个人散散步，能帮我梳理思绪。",
    "answerPy": "Yí gè rén sàn sànbù, néng bāng wǒ shūlǐ sīxù.",
    "note": "梳理思绪 = sắp xếp lại suy nghĩ.",
    "pair": "梳理思绪"
   }
  ]
 },
 {
  "n": 23,
  "zh": "比对",
  "py": "bǐduì",
  "pos": "Động từ",
  "vn": "đối chiếu, so khớp",
  "hv": "tỉ đối",
  "em": "🔍",
  "lesson": 1,
  "explain": [
   "So sánh đối chiếu để phân tích (对比分析). Trong bài: 经过分析比对以确认其匹配度 — qua phân tích đối chiếu để xác nhận độ phù hợp.",
   "Hay dùng trong kỹ thuật, điều tra: 指纹比对 (đối chiếu vân tay), 数据比对, 人脸比对. Khác 比较 (so sánh hơn kém, dùng rộng): 比对 nhấn đặt cạnh nhau để tìm chỗ khớp / chỗ khác."
  ],
  "usage": "Hay gặp: 指纹比对, 人脸比对, 数据比对, 比对结果, 经过比对.",
  "collo": [
   "指纹比对",
   "人脸比对",
   "数据比对",
   "比对结果"
  ],
  "ex_zh": "经过分析比对以确认其匹配度，甚至还会调查一些双方交往时不便提出的问题，如金钱观、消费观，是否有生育意愿之类的，有效避免了双方当面谈论时的尴尬。",
  "ex_py": "Jīngguò fēnxī bǐduì yǐ quèrèn qí pǐpèidù, shènzhì hái huì diàochá yìxiē shuāngfāng jiāowǎng shí búbiàn tíchū de wèntí, rú jīnqiánguān, xiāofèiguān, shìfǒu yǒu shēngyù yìyuàn zhī lèi de, yǒuxiào bìmiǎn le shuāngfāng dāngmiàn tánlùn shí de gān'gà.",
  "ex_vn": "Qua phân tích, đối chiếu để xác nhận độ phù hợp, phần mềm thậm chí còn tìm hiểu một số vấn đề mà hai bên khó mở lời khi qua lại, như quan niệm về tiền bạc, chi tiêu, có muốn sinh con hay không…, nhờ vậy tránh được sự ngượng ngùng khi hai người bàn chuyện trực tiếp.",
  "exList": [
   {
    "zh": "经过分析比对以确认其匹配度，甚至还会调查一些双方交往时不便提出的问题，如金钱观、消费观，是否有生育意愿之类的，有效避免了双方当面谈论时的尴尬。",
    "py": "Jīngguò fēnxī bǐduì yǐ quèrèn qí pǐpèidù, shènzhì hái huì diàochá yìxiē shuāngfāng jiāowǎng shí búbiàn tíchū de wèntí, rú jīnqiánguān, xiāofèiguān, shìfǒu yǒu shēngyù yìyuàn zhī lèi de, yǒuxiào bìmiǎn le shuāngfāng dāngmiàn tánlùn shí de gān'gà.",
    "vn": "Qua phân tích, đối chiếu để xác nhận độ phù hợp, phần mềm thậm chí còn tìm hiểu một số vấn đề mà hai bên khó mở lời khi qua lại, như quan niệm về tiền bạc, chi tiêu, có muốn sinh con hay không…, nhờ vậy tránh được sự ngượng ngùng khi hai người bàn chuyện trực tiếp."
   },
   {
    "zh": "警方经过指纹比对，很快就找到了嫌疑人。",
    "py": "Jǐngfāng jīngguò zhǐwén bǐduì, hěn kuài jiù zhǎodào le xiányírén.",
    "vn": "Qua đối chiếu vân tay, công an nhanh chóng tìm ra nghi phạm."
   },
   {
    "zh": "我把两份合同仔细比对了一遍，发现有三处不一样。",
    "py": "Wǒ bǎ liǎng fèn hétong zǐxì bǐduì le yí biàn, fāxiàn yǒu sān chù bù yíyàng.",
    "vn": "Tôi đối chiếu kỹ hai bản hợp đồng một lượt, phát hiện có ba chỗ khác nhau."
   }
  ],
  "colloFull": [
   {
    "zh": "指纹比对",
    "py": "Zhǐwén bǐduì",
    "vn": "đối chiếu vân tay"
   },
   {
    "zh": "人脸比对",
    "py": "Rénliǎn bǐduì",
    "vn": "đối chiếu khuôn mặt"
   },
   {
    "zh": "数据比对",
    "py": "Shùjù bǐduì",
    "vn": "đối chiếu dữ liệu"
   },
   {
    "zh": "比对结果",
    "py": "Bǐduì jiéguǒ",
    "vn": "kết quả đối chiếu"
   },
   {
    "zh": "反复比对",
    "py": "Fǎnfù bǐduì",
    "vn": "đối chiếu nhiều lần"
   }
  ],
  "patterns": [
   {
    "s": "把 A 和 B 进行比对",
    "m": "đối chiếu A với B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Khi lên máy bay, hệ thống sẽ đối chiếu khuôn mặt bạn với ảnh trên hộ chiếu.",
    "answer": "登机时，系统会把你的脸和护照上的照片进行比对。",
    "answerPy": "Dēngjī shí, xìtǒng huì bǎ nǐ de liǎn hé hùzhào shàng de zhàopiàn jìnxíng bǐduì.",
    "note": "把……和……进行比对.",
    "pair": "把……和……比对"
   },
   {
    "promptLang": "vi",
    "prompt": "Kết quả đối chiếu cho thấy hai bài luận văn giống nhau tới 70%.",
    "answer": "比对结果显示，两篇论文的相似度高达70%。",
    "answerPy": "Bǐduì jiéguǒ xiǎnshì, liǎng piān lùnwén de xiāngsì dù gāo dá 70%.",
    "note": "比对结果显示 = kết quả đối chiếu cho thấy.",
    "pair": "比对结果"
   }
  ]
 },
 {
  "n": 24,
  "zh": "提取",
  "py": "tíqǔ",
  "pos": "Động từ",
  "vn": "trích xuất, rút ra; chiết xuất",
  "hv": "đề thủ",
  "em": "🧪",
  "lesson": 1,
  "explain": [
   "Lấy ra sau khi phân tích (分析后取得): 提取观点 (rút ra quan điểm), 提取关键词 (trích từ khoá).",
   "Còn nghĩa: rút ra (tiền, hàng): 提取现金; và chiết xuất (hoá học): 从植物中提取. Trong bài: 事先设计并提取的问题 = những câu hỏi được thiết kế và chắt lọc sẵn từ trước."
  ],
  "usage": "Theo sách: 提取观点, 提取关键词. Thêm: 提取信息, 提取指纹, 提取现金, 从……中提取. (từ mở rộng *)",
  "collo": [
   "提取观点",
   "提取关键词",
   "提取信息",
   "提取指纹"
  ],
  "ex_zh": "依靠技术手段，相关软件可以通过事先设计并提取的问题对双方的信息进行一番全方位的交互梳理，涉及价值观、性格、兴趣爱好、受教育程度、经济条件，家庭背景等社会性的因素。",
  "ex_py": "Yīkào jìshù shǒuduàn, xiāngguān ruǎnjiàn kěyǐ tōngguò shìxiān shèjì bìng tíqǔ de wèntí duì shuāngfāng de xìnxī jìnxíng yì fān quánfāngwèi de jiāohù shūlǐ, shèjí jiàzhíguān, xìnggé, xìngqù àihào, shòu jiàoyù chéngdù, jīngjì tiáojiàn, jiātíng bèijǐng děng shèhuìxìng de yīnsù.",
  "ex_vn": "Dựa vào phương tiện kỹ thuật, các phần mềm liên quan có thể thông qua những câu hỏi được thiết kế và chắt lọc từ trước để sắp xếp, đối chiếu qua lại thông tin của hai bên một cách toàn diện, liên quan đến các yếu tố xã hội như giá trị quan, tính cách, sở thích, trình độ học vấn, điều kiện kinh tế, hoàn cảnh gia đình.",
  "exList": [
   {
    "zh": "依靠技术手段，相关软件可以通过事先设计并提取的问题对双方的信息进行一番全方位的交互梳理，涉及价值观、性格、兴趣爱好、受教育程度、经济条件，家庭背景等社会性的因素。",
    "py": "Yīkào jìshù shǒuduàn, xiāngguān ruǎnjiàn kěyǐ tōngguò shìxiān shèjì bìng tíqǔ de wèntí duì shuāngfāng de xìnxī jìnxíng yì fān quánfāngwèi de jiāohù shūlǐ, shèjí jiàzhíguān, xìnggé, xìngqù àihào, shòu jiàoyù chéngdù, jīngjì tiáojiàn, jiātíng bèijǐng děng shèhuìxìng de yīnsù.",
    "vn": "Dựa vào phương tiện kỹ thuật, các phần mềm liên quan có thể thông qua những câu hỏi được thiết kế và chắt lọc từ trước để sắp xếp, đối chiếu qua lại thông tin của hai bên một cách toàn diện, liên quan đến các yếu tố xã hội như giá trị quan, tính cách, sở thích, trình độ học vấn, điều kiện kinh tế, hoàn cảnh gia đình."
   },
   {
    "zh": "读完文章后，请提取出作者的主要观点。",
    "py": "Dúwán wénzhāng hòu, qǐng tíqǔ chū zuòzhě de zhǔyào guāndiǎn.",
    "vn": "Đọc xong bài, hãy rút ra những quan điểm chính của tác giả."
   },
   {
    "zh": "这种药是从一种植物中提取出来的。",
    "py": "Zhè zhǒng yào shì cóng yì zhǒng zhíwù zhōng tíqǔ chūlai de.",
    "vn": "Loại thuốc này được chiết xuất từ một loài thực vật."
   }
  ],
  "colloFull": [
   {
    "zh": "提取观点",
    "py": "Tíqǔ guāndiǎn",
    "vn": "rút ra quan điểm"
   },
   {
    "zh": "提取关键词",
    "py": "Tíqǔ guānjiàncí",
    "vn": "trích xuất từ khoá"
   },
   {
    "zh": "提取信息",
    "py": "Tíqǔ xìnxī",
    "vn": "trích xuất thông tin"
   },
   {
    "zh": "提取指纹",
    "py": "Tíqǔ zhǐwén",
    "vn": "lấy dấu vân tay"
   },
   {
    "zh": "从……中提取",
    "py": "Cóng…… zhōng tíqǔ",
    "vn": "chiết xuất từ …"
   }
  ],
  "patterns": [
   {
    "s": "从 A 中提取 B",
    "m": "chiết xuất / rút B từ A"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Phần mềm này có thể tự động trích xuất từ khoá trong bài viết.",
    "answer": "这个软件能自动提取文章里的关键词。",
    "answerPy": "Zhège ruǎnjiàn néng zìdòng tíqǔ wénzhāng lǐ de guānjiàncí.",
    "note": "自动提取 + 关键词.",
    "pair": "提取关键词"
   },
   {
    "promptLang": "vi",
    "prompt": "Công an đã lấy được dấu vân tay của nghi phạm tại hiện trường.",
    "answer": "警方在现场提取到了嫌疑人的指纹。",
    "answerPy": "Jǐngfāng zài xiànchǎng tíqǔ dào le xiányírén de zhǐwén.",
    "note": "提取到 = lấy được.",
    "pair": "提取指纹"
   }
  ]
 },
 {
  "n": 25,
  "zh": "尴尬",
  "py": "gān'gà",
  "pos": "Tính từ",
  "vn": "ngượng ngùng, khó xử, lúng túng",
  "hv": "giam giới",
  "em": "😅",
  "lesson": 1,
  "explain": [
   "Thần sắc, thái độ không tự nhiên (神色、态度不自然); hoặc hoàn cảnh khó khăn, sự việc khó xử lý (处境困难或事情难处理): 尴尬局面 (tình thế khó xử), 尴尬场面 (cảnh ngượng ngùng).",
   "Dùng cả cho cảm giác của người (我很尴尬) lẫn cho tình huống (气氛很尴尬, 处境尴尬). Hán Việt “giam giới” không dùng; tiếng Việt: “ngượng, quê, khó xử”. Giới trẻ Việt hay nói “quê độ”, “awkward”."
  ],
  "usage": "Theo sách: 尴尬局面, 尴尬场面. Thêm: 气氛尴尬, 处境尴尬, 避免尴尬, 化解尴尬, 尴尬地笑了笑.",
  "collo": [
   "尴尬局面",
   "尴尬场面",
   "气氛很尴尬",
   "化解尴尬"
  ],
  "ex_zh": "经过分析比对以确认其匹配度，甚至还会调查一些双方交往时不便提出的问题，如金钱观、消费观，是否有生育意愿之类的，有效避免了双方当面谈论时的尴尬。",
  "ex_py": "Jīngguò fēnxī bǐduì yǐ quèrèn qí pǐpèidù, shènzhì hái huì diàochá yìxiē shuāngfāng jiāowǎng shí búbiàn tíchū de wèntí, rú jīnqiánguān, xiāofèiguān, shìfǒu yǒu shēngyù yìyuàn zhī lèi de, yǒuxiào bìmiǎn le shuāngfāng dāngmiàn tánlùn shí de gān'gà.",
  "ex_vn": "Qua phân tích, đối chiếu để xác nhận độ phù hợp, phần mềm thậm chí còn tìm hiểu một số vấn đề mà hai bên khó mở lời khi qua lại, như quan niệm về tiền bạc, chi tiêu, có muốn sinh con hay không…, nhờ vậy tránh được sự ngượng ngùng khi hai người bàn chuyện trực tiếp.",
  "exList": [
   {
    "zh": "经过分析比对以确认其匹配度，甚至还会调查一些双方交往时不便提出的问题，如金钱观、消费观，是否有生育意愿之类的，有效避免了双方当面谈论时的尴尬。",
    "py": "Jīngguò fēnxī bǐduì yǐ quèrèn qí pǐpèidù, shènzhì hái huì diàochá yìxiē shuāngfāng jiāowǎng shí búbiàn tíchū de wèntí, rú jīnqiánguān, xiāofèiguān, shìfǒu yǒu shēngyù yìyuàn zhī lèi de, yǒuxiào bìmiǎn le shuāngfāng dāngmiàn tánlùn shí de gān'gà.",
    "vn": "Qua phân tích, đối chiếu để xác nhận độ phù hợp, phần mềm thậm chí còn tìm hiểu một số vấn đề mà hai bên khó mở lời khi qua lại, như quan niệm về tiền bạc, chi tiêu, có muốn sinh con hay không…, nhờ vậy tránh được sự ngượng ngùng khi hai người bàn chuyện trực tiếp."
   },
   {
    "zh": "第一次见面，两个人都不说话，气氛十分尴尬。",
    "py": "Dì yí cì jiànmiàn, liǎng gè rén dōu bù shuōhuà, qìfēn shífēn gān'gà.",
    "vn": "Lần đầu gặp mặt, hai người đều không nói gì, bầu không khí vô cùng ngượng ngùng."
   },
   {
    "zh": "他叫错了老师的名字，只好尴尬地笑了笑。",
    "py": "Tā jiàocuò le lǎoshī de míngzi, zhǐhǎo gān'gà de xiào le xiào.",
    "vn": "Cậu ấy gọi nhầm tên thầy giáo, đành cười gượng một cái."
   }
  ],
  "colloFull": [
   {
    "zh": "尴尬局面",
    "py": "Gān'gà júmiàn",
    "vn": "tình thế khó xử"
   },
   {
    "zh": "尴尬场面",
    "py": "Gān'gà chǎngmiàn",
    "vn": "cảnh ngượng ngùng"
   },
   {
    "zh": "气氛很尴尬",
    "py": "Qìfēn hěn gān'gà",
    "vn": "bầu không khí rất ngượng"
   },
   {
    "zh": "化解尴尬",
    "py": "Huàjiě gān'gà",
    "vn": "xua tan sự ngượng ngùng"
   },
   {
    "zh": "尴尬地笑",
    "py": "Gān'gà de xiào",
    "vn": "cười gượng"
   }
  ],
  "patterns": [
   {
    "s": "让 / 使 + 人 + 很尴尬",
    "m": "khiến ai đó khó xử"
   },
   {
    "s": "避免 / 化解 + 尴尬",
    "m": "tránh / xua tan sự ngượng ngùng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Để tránh khó xử, cô ấy giả vờ không nhìn thấy anh ta.",
    "answer": "为了避免尴尬，她假装没看见他。",
    "answerPy": "Wèile bìmiǎn gān'gà, tā jiǎzhuāng méi kànjiàn tā.",
    "note": "为了避免尴尬 = để tránh ngượng.",
    "pair": "避免尴尬"
   },
   {
    "promptLang": "vi",
    "prompt": "Một câu đùa của anh ấy đã hoá giải tình thế khó xử.",
    "answer": "他的一句玩笑化解了尴尬的局面。",
    "answerPy": "Tā de yí jù wánxiào huàjiě le gān'gà de júmiàn.",
    "note": "化解 + 尴尬的局面.",
    "pair": "尴尬的局面"
   }
  ]
 },
 {
  "n": 26,
  "zh": "筛选",
  "py": "shāixuǎn",
  "pos": "Động từ",
  "vn": "sàng lọc, chọn lọc",
  "hv": "sư tuyển",
  "em": "🧺",
  "lesson": 1,
  "explain": [
   "Chọn lọc bằng cách loại bỏ (指通过淘汰的方法挑选): 筛选结果 (kết quả sàng lọc), 筛选节目 (chọn lọc tiết mục). 筛 = cái sàng, 选 = chọn.",
   "Nhấn quá trình loại dần những cái không đạt để giữ lại cái tốt — giống tiếng Việt “sàng lọc”. Khác 挑选 (chọn lựa nói chung, khẩu ngữ hơn). Trên máy tính, ứng dụng: 筛选 = nút “Lọc” (filter)."
  ],
  "usage": "Theo sách: 筛选结果, 筛选节目; 词语搭配: 筛选参赛队员, 筛选人才, 精心筛选. Thêm: 层层筛选, 经过筛选.",
  "collo": [
   "筛选参赛队员",
   "筛选人才",
   "精心筛选",
   "层层筛选"
  ],
  "ex_zh": "不论是通过收入、职业等门槛进行筛选，还是根据人们在社交软件上的性格特征来进行匹配，抑或通过照片检测技术来精准定位兴趣爱好，AI婚恋软件能够提供的服务，或许会超出我们的想象，于是AI相亲便受到许多适婚人群的青睐。",
  "ex_py": "Búlùn shì tōngguò shōurù, zhíyè děng ménkǎn jìnxíng shāixuǎn, háishi gēnjù rénmen zài shèjiāo ruǎnjiàn shàng de xìnggé tèzhēng lái jìnxíng pǐpèi, yìhuò tōngguò zhàopiàn jiǎncè jìshù lái jīngzhǔn dìngwèi xìngqù àihào, AI hūnliàn ruǎnjiàn nénggòu tígōng de fúwù, huòxǔ huì chāochū wǒmen de xiǎngxiàng, yúshì AI xiāngqīn biàn shòudào xǔduō shìhūn rénqún de qīnglài.",
  "ex_vn": "Dù là sàng lọc qua “ngưỡng cửa” thu nhập, nghề nghiệp, hay ghép đôi dựa trên đặc điểm tính cách của mọi người trên mạng xã hội, hoặc là dùng công nghệ nhận diện ảnh để xác định chính xác sở thích, dịch vụ mà phần mềm hẹn hò AI có thể cung cấp có lẽ vượt xa tưởng tượng của chúng ta; thế là xem mắt bằng AI được rất nhiều người trong độ tuổi kết hôn ưa chuộng.",
  "exList": [
   {
    "zh": "不论是通过收入、职业等门槛进行筛选，还是根据人们在社交软件上的性格特征来进行匹配，抑或通过照片检测技术来精准定位兴趣爱好，AI婚恋软件能够提供的服务，或许会超出我们的想象，于是AI相亲便受到许多适婚人群的青睐。",
    "py": "Búlùn shì tōngguò shōurù, zhíyè děng ménkǎn jìnxíng shāixuǎn, háishi gēnjù rénmen zài shèjiāo ruǎnjiàn shàng de xìnggé tèzhēng lái jìnxíng pǐpèi, yìhuò tōngguò zhàopiàn jiǎncè jìshù lái jīngzhǔn dìngwèi xìngqù àihào, AI hūnliàn ruǎnjiàn nénggòu tígōng de fúwù, huòxǔ huì chāochū wǒmen de xiǎngxiàng, yúshì AI xiāngqīn biàn shòudào xǔduō shìhūn rénqún de qīnglài.",
    "vn": "Dù là sàng lọc qua “ngưỡng cửa” thu nhập, nghề nghiệp, hay ghép đôi dựa trên đặc điểm tính cách của mọi người trên mạng xã hội, hoặc là dùng công nghệ nhận diện ảnh để xác định chính xác sở thích, dịch vụ mà phần mềm hẹn hò AI có thể cung cấp có lẽ vượt xa tưởng tượng của chúng ta; thế là xem mắt bằng AI được rất nhiều người trong độ tuổi kết hôn ưa chuộng."
   },
   {
    "zh": "我们这样层层筛选、考察，就是为了最终能招聘到有真才实学的人。",
    "py": "Wǒmen zhèyàng céngcéng shāixuǎn, kǎochá, jiùshì wèile zuìzhōng néng zhāopìn dào yǒu zhēncái-shíxué de rén.",
    "vn": "Chúng tôi sàng lọc, khảo sát qua nhiều vòng như vậy chính là để cuối cùng tuyển được người có thực tài."
   },
   {
    "zh": "目前在训练的这些运动员，都是各地精心筛选并推荐到我们运动队的。",
    "py": "Mùqián zài xùnliàn de zhèxiē yùndòngyuán, dōu shì gèdì jīngxīn shāixuǎn bìng tuījiàn dào wǒmen yùndòng duì de.",
    "vn": "Những vận động viên đang tập luyện hiện nay đều được các địa phương chọn lọc kỹ và giới thiệu về đội của chúng tôi."
   }
  ],
  "colloFull": [
   {
    "zh": "筛选参赛队员",
    "py": "Shāixuǎn cānsài duìyuán",
    "vn": "tuyển chọn vận động viên dự thi"
   },
   {
    "zh": "筛选人才",
    "py": "Shāixuǎn réncái",
    "vn": "sàng lọc nhân tài"
   },
   {
    "zh": "精心筛选",
    "py": "Jīngxīn shāixuǎn",
    "vn": "chọn lọc kỹ càng"
   },
   {
    "zh": "层层筛选",
    "py": "Céngcéng shāixuǎn",
    "vn": "sàng lọc qua nhiều vòng"
   },
   {
    "zh": "筛选结果",
    "py": "Shāixuǎn jiéguǒ",
    "vn": "kết quả sàng lọc"
   }
  ],
  "patterns": [
   {
    "s": "通过 / 经过 + 筛选",
    "m": "qua sàng lọc"
   },
   {
    "s": "对……进行筛选",
    "m": "sàng lọc …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trong hơn năm trăm hồ sơ, chỉ có mười người qua được vòng sàng lọc đầu tiên.",
    "answer": "五百多份简历中，只有十个人通过了第一轮筛选。",
    "answerPy": "Wǔbǎi duō fèn jiǎnlì zhōng, zhǐyǒu shí gè rén tōngguò le dì yì lún shāixuǎn.",
    "note": "通过 + 第一轮筛选.",
    "pair": "通过筛选"
   },
   {
    "promptLang": "vi",
    "prompt": "Trên trang mua sắm, bạn có thể lọc sản phẩm theo giá.",
    "answer": "在购物网站上，你可以按价格筛选商品。",
    "answerPy": "Zài gòuwù wǎngzhàn shàng, nǐ kěyǐ àn jiàgé shāixuǎn shāngpǐn.",
    "note": "按 + tiêu chí + 筛选 = lọc theo ….",
    "pair": "按……筛选"
   }
  ]
 },
 {
  "n": 27,
  "zh": "抑或",
  "py": "yìhuò",
  "pos": "Liên từ",
  "vn": "hay là, hoặc là (văn viết)",
  "hv": "ức hoặc",
  "em": "🔀",
  "lesson": 1,
  "explain": [
   "Văn viết, tương đương 还是 / 或者 (书面语，相当于“还是”“或者”). Dùng trong câu hỏi lựa chọn hoặc trong chuỗi liệt kê 不论 / 无论 A，还是 B，抑或 C.",
   "Rất trang trọng, hay gặp trong báo chí, nghị luận; khẩu ngữ không dùng. 抑 đọc yì (thanh 4). Xem thêm phần ngữ pháp."
  ],
  "usage": "Hay gặp: A，还是 B，抑或 C; A 抑或 B？; 抑或是…… . (từ mở rộng *)",
  "collo": [
   "抑或是",
   "A抑或B",
   "还是……抑或……",
   "成功抑或失败"
  ],
  "ex_zh": "不论是通过收入、职业等门槛进行筛选，还是根据人们在社交软件上的性格特征来进行匹配，抑或通过照片检测技术来精准定位兴趣爱好，AI婚恋软件能够提供的服务，或许会超出我们的想象，于是AI相亲便受到许多适婚人群的青睐。",
  "ex_py": "Búlùn shì tōngguò shōurù, zhíyè děng ménkǎn jìnxíng shāixuǎn, háishi gēnjù rénmen zài shèjiāo ruǎnjiàn shàng de xìnggé tèzhēng lái jìnxíng pǐpèi, yìhuò tōngguò zhàopiàn jiǎncè jìshù lái jīngzhǔn dìngwèi xìngqù àihào, AI hūnliàn ruǎnjiàn nénggòu tígōng de fúwù, huòxǔ huì chāochū wǒmen de xiǎngxiàng, yúshì AI xiāngqīn biàn shòudào xǔduō shìhūn rénqún de qīnglài.",
  "ex_vn": "Dù là sàng lọc qua “ngưỡng cửa” thu nhập, nghề nghiệp, hay ghép đôi dựa trên đặc điểm tính cách của mọi người trên mạng xã hội, hoặc là dùng công nghệ nhận diện ảnh để xác định chính xác sở thích, dịch vụ mà phần mềm hẹn hò AI có thể cung cấp có lẽ vượt xa tưởng tượng của chúng ta; thế là xem mắt bằng AI được rất nhiều người trong độ tuổi kết hôn ưa chuộng.",
  "exList": [
   {
    "zh": "不论是通过收入、职业等门槛进行筛选，还是根据人们在社交软件上的性格特征来进行匹配，抑或通过照片检测技术来精准定位兴趣爱好，AI婚恋软件能够提供的服务，或许会超出我们的想象，于是AI相亲便受到许多适婚人群的青睐。",
    "py": "Búlùn shì tōngguò shōurù, zhíyè děng ménkǎn jìnxíng shāixuǎn, háishi gēnjù rénmen zài shèjiāo ruǎnjiàn shàng de xìnggé tèzhēng lái jìnxíng pǐpèi, yìhuò tōngguò zhàopiàn jiǎncè jìshù lái jīngzhǔn dìngwèi xìngqù àihào, AI hūnliàn ruǎnjiàn nénggòu tígōng de fúwù, huòxǔ huì chāochū wǒmen de xiǎngxiàng, yúshì AI xiāngqīn biàn shòudào xǔduō shìhūn rénqún de qīnglài.",
    "vn": "Dù là sàng lọc qua “ngưỡng cửa” thu nhập, nghề nghiệp, hay ghép đôi dựa trên đặc điểm tính cách của mọi người trên mạng xã hội, hoặc là dùng công nghệ nhận diện ảnh để xác định chính xác sở thích, dịch vụ mà phần mềm hẹn hò AI có thể cung cấp có lẽ vượt xa tưởng tượng của chúng ta; thế là xem mắt bằng AI được rất nhiều người trong độ tuổi kết hôn ưa chuộng."
   },
   {
    "zh": "人生的意义在于结果，抑或在于过程？",
    "py": "Rénshēng de yìyì zàiyú jiéguǒ, yìhuò zàiyú guòchéng?",
    "vn": "Ý nghĩa cuộc đời nằm ở kết quả, hay là ở quá trình?"
   },
   {
    "zh": "不管是线上课程抑或线下课程，学生都需要自觉。",
    "py": "Bùguǎn shì xiànshàng kèchéng yìhuò xiànxià kèchéng, xuésheng dōu xūyào zìjué.",
    "vn": "Dù là học trực tuyến hay học trực tiếp, học sinh đều cần tự giác."
   }
  ],
  "colloFull": [
   {
    "zh": "抑或是",
    "py": "Yìhuò shì",
    "vn": "hay là"
   },
   {
    "zh": "A抑或B",
    "py": "A yìhuò B",
    "vn": "A hay B"
   },
   {
    "zh": "还是……抑或……",
    "py": "Háishi…… yìhuò……",
    "vn": "hay … hoặc là …"
   },
   {
    "zh": "成功抑或失败",
    "py": "Chénggōng yìhuò shībài",
    "vn": "thành công hay thất bại"
   },
   {
    "zh": "线上抑或线下",
    "py": "Xiànshàng yìhuò xiànxià",
    "vn": "trực tuyến hay trực tiếp"
   }
  ],
  "patterns": [
   {
    "s": "A，还是 B，抑或 C",
    "m": "A, hay B, hoặc là C"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đây là sự tiến bộ của xã hội, hay là sự xuống cấp của đạo đức?",
    "answer": "这是社会的进步，抑或是道德的退步？",
    "answerPy": "Zhè shì shèhuì de jìnbù, yìhuò shì dàodé de tuìbù?",
    "note": "Câu hỏi lựa chọn văn viết: A，抑或是 B？",
    "pair": "抑或是"
   },
   {
    "promptLang": "vi",
    "prompt": "Dù là học tập hay công việc, hoặc là tình yêu, đều cần kiên nhẫn.",
    "answer": "无论是学习、工作，抑或是爱情，都需要耐心。",
    "answerPy": "Wúlùn shì xuéxí, gōngzuò, yìhuò shì àiqíng, dōu xūyào nàixīn.",
    "note": "无论……抑或……，都…….",
    "pair": "无论……抑或……"
   }
  ]
 },
 {
  "n": 28,
  "zh": "适婚",
  "py": "shìhūn",
  "pos": "Tính từ",
  "vn": "(ở độ tuổi) thích hợp kết hôn",
  "hv": "thích hôn",
  "em": "💍",
  "lesson": 1,
  "explain": [
   "(Về tuổi tác, thể chất và tâm lý) thích hợp để kết hôn ((年龄和身心方面)适合结婚的): 适婚青年 (thanh niên đến tuổi lập gia đình).",
   "Chỉ làm định ngữ: 适婚年龄, 适婚人群, 适婚男女. Tiếng Việt: “trong độ tuổi kết hôn, đến tuổi lấy vợ lấy chồng”."
  ],
  "usage": "Theo sách: 适婚青年. Thêm: 适婚年龄, 适婚人群, 适婚男女. Chỉ làm định ngữ. (từ mở rộng *)",
  "collo": [
   "适婚青年",
   "适婚年龄",
   "适婚人群",
   "适婚男女"
  ],
  "ex_zh": "不论是通过收入、职业等门槛进行筛选，还是根据人们在社交软件上的性格特征来进行匹配，抑或通过照片检测技术来精准定位兴趣爱好，AI婚恋软件能够提供的服务，或许会超出我们的想象，于是AI相亲便受到许多适婚人群的青睐。",
  "ex_py": "Búlùn shì tōngguò shōurù, zhíyè děng ménkǎn jìnxíng shāixuǎn, háishi gēnjù rénmen zài shèjiāo ruǎnjiàn shàng de xìnggé tèzhēng lái jìnxíng pǐpèi, yìhuò tōngguò zhàopiàn jiǎncè jìshù lái jīngzhǔn dìngwèi xìngqù àihào, AI hūnliàn ruǎnjiàn nénggòu tígōng de fúwù, huòxǔ huì chāochū wǒmen de xiǎngxiàng, yúshì AI xiāngqīn biàn shòudào xǔduō shìhūn rénqún de qīnglài.",
  "ex_vn": "Dù là sàng lọc qua “ngưỡng cửa” thu nhập, nghề nghiệp, hay ghép đôi dựa trên đặc điểm tính cách của mọi người trên mạng xã hội, hoặc là dùng công nghệ nhận diện ảnh để xác định chính xác sở thích, dịch vụ mà phần mềm hẹn hò AI có thể cung cấp có lẽ vượt xa tưởng tượng của chúng ta; thế là xem mắt bằng AI được rất nhiều người trong độ tuổi kết hôn ưa chuộng.",
  "exList": [
   {
    "zh": "不论是通过收入、职业等门槛进行筛选，还是根据人们在社交软件上的性格特征来进行匹配，抑或通过照片检测技术来精准定位兴趣爱好，AI婚恋软件能够提供的服务，或许会超出我们的想象，于是AI相亲便受到许多适婚人群的青睐。",
    "py": "Búlùn shì tōngguò shōurù, zhíyè děng ménkǎn jìnxíng shāixuǎn, háishi gēnjù rénmen zài shèjiāo ruǎnjiàn shàng de xìnggé tèzhēng lái jìnxíng pǐpèi, yìhuò tōngguò zhàopiàn jiǎncè jìshù lái jīngzhǔn dìngwèi xìngqù àihào, AI hūnliàn ruǎnjiàn nénggòu tígōng de fúwù, huòxǔ huì chāochū wǒmen de xiǎngxiàng, yúshì AI xiāngqīn biàn shòudào xǔduō shìhūn rénqún de qīnglài.",
    "vn": "Dù là sàng lọc qua “ngưỡng cửa” thu nhập, nghề nghiệp, hay ghép đôi dựa trên đặc điểm tính cách của mọi người trên mạng xã hội, hoặc là dùng công nghệ nhận diện ảnh để xác định chính xác sở thích, dịch vụ mà phần mềm hẹn hò AI có thể cung cấp có lẽ vượt xa tưởng tượng của chúng ta; thế là xem mắt bằng AI được rất nhiều người trong độ tuổi kết hôn ưa chuộng."
   },
   {
    "zh": "不少适婚青年工作太忙，根本没时间谈恋爱。",
    "py": "Bùshǎo shìhūn qīngnián gōngzuò tài máng, gēnběn méi shíjiān tán liàn'ài.",
    "vn": "Không ít thanh niên đến tuổi lập gia đình bận đến mức chẳng có thời gian yêu đương."
   },
   {
    "zh": "在越南农村，过了适婚年龄还不结婚，亲戚们常常会追问。",
    "py": "Zài Yuènán nóngcūn, guò le shìhūn niánlíng hái bù jiéhūn, qīnqimen chángcháng huì zhuīwèn.",
    "vn": "Ở nông thôn Việt Nam, quá tuổi lấy chồng lấy vợ mà chưa cưới thì họ hàng thường hỏi han mãi."
   }
  ],
  "colloFull": [
   {
    "zh": "适婚青年",
    "py": "Shìhūn qīngnián",
    "vn": "thanh niên tuổi kết hôn"
   },
   {
    "zh": "适婚年龄",
    "py": "Shìhūn niánlíng",
    "vn": "độ tuổi kết hôn"
   },
   {
    "zh": "适婚人群",
    "py": "Shìhūn rénqún",
    "vn": "nhóm người tuổi kết hôn"
   },
   {
    "zh": "适婚男女",
    "py": "Shìhūn nánnǚ",
    "vn": "nam nữ tuổi kết hôn"
   },
   {
    "zh": "大龄适婚",
    "py": "Dàlíng shìhūn",
    "vn": "quá tuổi kết hôn “đẹp”"
   }
  ],
  "patterns": [
   {
    "s": "适婚 + 青年 / 年龄 / 人群",
    "m": "thanh niên / độ tuổi / nhóm người … kết hôn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mỗi dịp Tết, người trẻ đến tuổi kết hôn đều sợ bị giục cưới.",
    "answer": "每到春节，适婚青年都怕被催婚。",
    "answerPy": "Měi dào Chūnjié, shìhūn qīngnián dōu pà bèi cuīhūn.",
    "note": "催婚 = giục cưới.",
    "pair": "适婚青年"
   },
   {
    "promptLang": "vi",
    "prompt": "Mỗi thời đại có quan niệm khác nhau về độ tuổi kết hôn thích hợp.",
    "answer": "不同时代的人对适婚年龄有不同的看法。",
    "answerPy": "Bùtóng shídài de rén duì shìhūn niánlíng yǒu bùtóng de kànfǎ.",
    "note": "适婚年龄 làm tân ngữ cho 对.",
    "pair": "适婚年龄"
   }
  ]
 },
 {
  "n": 29,
  "zh": "青睐",
  "py": "qīnglài",
  "pos": "Danh từ",
  "vn": "sự ưa chuộng, sự quý mến (văn viết)",
  "hv": "thanh lãi",
  "em": "💖",
  "lesson": 1,
  "explain": [
   "Nhìn bằng con mắt chính diện, chỉ sự yêu thích hoặc coi trọng (用正眼相看，指喜爱或重视); 青 = con ngươi đen, 睐 = nhìn: 深受读者青睐 (rất được độc giả ưa chuộng).",
   "Văn viết. Hay đi với 受到 / 深受 / 赢得 + ……的青睐. Sách xếp là danh từ, nhưng cũng gặp dùng như động từ (青睐国货). Tiếng Việt: “được ưa chuộng, được ưu ái”."
  ],
  "usage": "Theo sách: 深受读者青睐. Hay gặp: 受到……的青睐, 赢得……的青睐, 备受青睐. (từ mở rộng *)",
  "collo": [
   "深受读者青睐",
   "受到……的青睐",
   "赢得青睐",
   "备受青睐"
  ],
  "ex_zh": "不论是通过收入、职业等门槛进行筛选，还是根据人们在社交软件上的性格特征来进行匹配，抑或通过照片检测技术来精准定位兴趣爱好，AI婚恋软件能够提供的服务，或许会超出我们的想象，于是AI相亲便受到许多适婚人群的青睐。",
  "ex_py": "Búlùn shì tōngguò shōurù, zhíyè děng ménkǎn jìnxíng shāixuǎn, háishi gēnjù rénmen zài shèjiāo ruǎnjiàn shàng de xìnggé tèzhēng lái jìnxíng pǐpèi, yìhuò tōngguò zhàopiàn jiǎncè jìshù lái jīngzhǔn dìngwèi xìngqù àihào, AI hūnliàn ruǎnjiàn nénggòu tígōng de fúwù, huòxǔ huì chāochū wǒmen de xiǎngxiàng, yúshì AI xiāngqīn biàn shòudào xǔduō shìhūn rénqún de qīnglài.",
  "ex_vn": "Dù là sàng lọc qua “ngưỡng cửa” thu nhập, nghề nghiệp, hay ghép đôi dựa trên đặc điểm tính cách của mọi người trên mạng xã hội, hoặc là dùng công nghệ nhận diện ảnh để xác định chính xác sở thích, dịch vụ mà phần mềm hẹn hò AI có thể cung cấp có lẽ vượt xa tưởng tượng của chúng ta; thế là xem mắt bằng AI được rất nhiều người trong độ tuổi kết hôn ưa chuộng.",
  "exList": [
   {
    "zh": "不论是通过收入、职业等门槛进行筛选，还是根据人们在社交软件上的性格特征来进行匹配，抑或通过照片检测技术来精准定位兴趣爱好，AI婚恋软件能够提供的服务，或许会超出我们的想象，于是AI相亲便受到许多适婚人群的青睐。",
    "py": "Búlùn shì tōngguò shōurù, zhíyè děng ménkǎn jìnxíng shāixuǎn, háishi gēnjù rénmen zài shèjiāo ruǎnjiàn shàng de xìnggé tèzhēng lái jìnxíng pǐpèi, yìhuò tōngguò zhàopiàn jiǎncè jìshù lái jīngzhǔn dìngwèi xìngqù àihào, AI hūnliàn ruǎnjiàn nénggòu tígōng de fúwù, huòxǔ huì chāochū wǒmen de xiǎngxiàng, yúshì AI xiāngqīn biàn shòudào xǔduō shìhūn rénqún de qīnglài.",
    "vn": "Dù là sàng lọc qua “ngưỡng cửa” thu nhập, nghề nghiệp, hay ghép đôi dựa trên đặc điểm tính cách của mọi người trên mạng xã hội, hoặc là dùng công nghệ nhận diện ảnh để xác định chính xác sở thích, dịch vụ mà phần mềm hẹn hò AI có thể cung cấp có lẽ vượt xa tưởng tượng của chúng ta; thế là xem mắt bằng AI được rất nhiều người trong độ tuổi kết hôn ưa chuộng."
   },
   {
    "zh": "这本小说语言幽默，深受年轻读者青睐。",
    "py": "Zhè běn xiǎoshuō yǔyán yōumò, shēnshòu niánqīng dúzhě qīnglài.",
    "vn": "Cuốn tiểu thuyết này ngôn ngữ hài hước, rất được độc giả trẻ ưa chuộng."
   },
   {
    "zh": "越南咖啡凭着独特的味道，赢得了不少外国游客的青睐。",
    "py": "Yuènán kāfēi píng zhe dútè de wèidào, yíngdé le bùshǎo wàiguó yóukè de qīnglài.",
    "vn": "Cà phê Việt Nam nhờ hương vị độc đáo đã chiếm được cảm tình của không ít du khách nước ngoài."
   }
  ],
  "colloFull": [
   {
    "zh": "深受读者青睐",
    "py": "Shēnshòu dúzhě qīnglài",
    "vn": "rất được độc giả ưa chuộng"
   },
   {
    "zh": "受到……的青睐",
    "py": "Shòudào…… de qīnglài",
    "vn": "được … ưa chuộng"
   },
   {
    "zh": "赢得青睐",
    "py": "Yíngdé qīnglài",
    "vn": "giành được sự ưu ái"
   },
   {
    "zh": "备受青睐",
    "py": "Bèishòu qīnglài",
    "vn": "rất được ưa chuộng"
   },
   {
    "zh": "投资者的青睐",
    "py": "Tóuzīzhě de qīnglài",
    "vn": "sự ưu ái của nhà đầu tư"
   }
  ],
  "patterns": [
   {
    "s": "受到 / 深受 / 赢得 + ……的青睐",
    "m": "được … ưa chuộng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Xe điện ngày càng được người tiêu dùng ưa chuộng.",
    "answer": "电动汽车越来越受到消费者的青睐。",
    "answerPy": "Diàndòng qìchē yuèláiyuè shòudào xiāofèizhě de qīnglài.",
    "note": "受到 + 消费者的青睐.",
    "pair": "受到……的青睐"
   },
   {
    "promptLang": "vi",
    "prompt": "Mẫu điện thoại này giá rẻ mà chất lượng tốt, rất được sinh viên ưa chuộng.",
    "answer": "这款手机价格便宜、质量又好，深受大学生青睐。",
    "answerPy": "Zhè kuǎn shǒujī jiàgé piányi, zhìliàng yòu hǎo, shēnshòu dàxuéshēng qīnglài.",
    "note": "深受 + người + 青睐.",
    "pair": "深受……青睐"
   }
  ]
 },
 {
  "n": 30,
  "zh": "引入",
  "py": "yǐnrù",
  "pos": "Động từ",
  "vn": "đưa vào, du nhập; dẫn vào",
  "hv": "dẫn nhập",
  "em": "📥",
  "lesson": 1,
  "explain": [
   "Dẫn dắt, đưa vào (引导、引进): 引入话题 (dẫn vào chủ đề), 引入新品种 (du nhập giống mới).",
   "Nghĩa 1: du nhập (kỹ thuật, sản phẩm, vốn): 引入技术, 引入市场. Nghĩa 2: dẫn ai vào một tình trạng (thường xấu): 引入歧途 (dẫn vào đường lầm lạc), 引入误区. Tiếng Việt “dẫn nhập” chỉ dùng cho bài viết (phần dẫn nhập); thông thường dịch “đưa vào, áp dụng, du nhập”."
  ],
  "usage": "Theo sách: 引入话题, 引入新品种; 词语搭配: 引入市场, 引入轨道, 引入歧途, 引入误区. Thêm: 引入技术, 引入机制.",
  "collo": [
   "引入市场",
   "引入轨道",
   "引入歧途",
   "引入误区"
  ],
  "ex_zh": "日本爱媛县从2008年开始由志愿者组织单身青年男女联合约会（集体相亲），从2011年开始，他们在集体相亲活动中引入了AI技术，对每次集体相亲的人员进行筛选匹配，结果相亲成功率提高了16%。",
  "ex_py": "Rìběn Àiyuán Xiàn cóng 2008 nián kāishǐ yóu zhìyuànzhě zǔzhī dānshēn qīngnián nánnǚ liánhé yuēhuì (jítǐ xiāngqīn), cóng 2011 nián kāishǐ, tāmen zài jítǐ xiāngqīn huódòng zhōng yǐnrù le AI jìshù, duì měi cì jítǐ xiāngqīn de rényuán jìnxíng shāixuǎn pǐpèi, jiéguǒ xiāngqīn chénggōnglǜ tígāo le 16%.",
  "ex_vn": "Tỉnh Ehime của Nhật Bản từ năm 2008 bắt đầu có tình nguyện viên tổ chức các buổi hẹn hò chung (xem mắt tập thể) cho nam nữ thanh niên độc thân; từ năm 2011, họ đưa công nghệ AI vào các hoạt động xem mắt tập thể, sàng lọc và ghép đôi những người tham gia mỗi buổi, kết quả tỉ lệ xem mắt thành công tăng 16%.",
  "exList": [
   {
    "zh": "日本爱媛县从2008年开始由志愿者组织单身青年男女联合约会（集体相亲），从2011年开始，他们在集体相亲活动中引入了AI技术，对每次集体相亲的人员进行筛选匹配，结果相亲成功率提高了16%。",
    "py": "Rìběn Àiyuán Xiàn cóng 2008 nián kāishǐ yóu zhìyuànzhě zǔzhī dānshēn qīngnián nánnǚ liánhé yuēhuì (jítǐ xiāngqīn), cóng 2011 nián kāishǐ, tāmen zài jítǐ xiāngqīn huódòng zhōng yǐnrù le AI jìshù, duì měi cì jítǐ xiāngqīn de rényuán jìnxíng shāixuǎn pǐpèi, jiéguǒ xiāngqīn chénggōnglǜ tígāo le 16%.",
    "vn": "Tỉnh Ehime của Nhật Bản từ năm 2008 bắt đầu có tình nguyện viên tổ chức các buổi hẹn hò chung (xem mắt tập thể) cho nam nữ thanh niên độc thân; từ năm 2011, họ đưa công nghệ AI vào các hoạt động xem mắt tập thể, sàng lọc và ghép đôi những người tham gia mỗi buổi, kết quả tỉ lệ xem mắt thành công tăng 16%."
   },
   {
    "zh": "这款产品刚引入中国市场时销量一直上不去，现在已经成了抢手货。",
    "py": "Zhè kuǎn chǎnpǐn gāng yǐnrù Zhōngguó shìchǎng shí xiāoliàng yìzhí shàng bu qù, xiànzài yǐjīng chéng le qiǎngshǒuhuò.",
    "vn": "Sản phẩm này khi mới đưa vào thị trường Trung Quốc thì doanh số mãi không lên, giờ đã thành hàng hút khách."
   },
   {
    "zh": "对网络资讯，我们需要有一些分辨力，不然很可能被不良信息引入歧途。",
    "py": "Duì wǎngluò zīxùn, wǒmen xūyào yǒu yìxiē fēnbiànlì, bùrán hěn kěnéng bèi bùliáng xìnxī yǐnrù qítú.",
    "vn": "Với thông tin trên mạng, chúng ta cần có chút khả năng phân biệt, nếu không rất có thể bị thông tin xấu dẫn vào đường lầm lạc."
   }
  ],
  "colloFull": [
   {
    "zh": "引入市场",
    "py": "Yǐnrù shìchǎng",
    "vn": "đưa vào thị trường"
   },
   {
    "zh": "引入轨道",
    "py": "Yǐnrù guǐdào",
    "vn": "đưa vào quỹ đạo"
   },
   {
    "zh": "引入歧途",
    "py": "Yǐnrù qítú",
    "vn": "dẫn vào đường lầm lạc"
   },
   {
    "zh": "引入误区",
    "py": "Yǐnrù wùqū",
    "vn": "dẫn vào lối nghĩ sai"
   },
   {
    "zh": "引入新技术",
    "py": "Yǐnrù xīn jìshù",
    "vn": "áp dụng công nghệ mới"
   }
  ],
  "patterns": [
   {
    "s": "在……中引入 + N",
    "m": "đưa … vào trong …"
   },
   {
    "s": "被……引入歧途 / 误区",
    "m": "bị … dẫn vào đường sai"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trường đã đưa vào một hệ thống chấm bài mới.",
    "answer": "学校引入了一套新的阅卷系统。",
    "answerPy": "Xuéxiào yǐnrù le yí tào xīn de yuèjuàn xìtǒng.",
    "note": "引入 + 一套 + 系统.",
    "pair": "引入系统"
   },
   {
    "promptLang": "vi",
    "prompt": "Thầy giáo dùng một câu chuyện nhỏ để dẫn vào chủ đề hôm nay.",
    "answer": "老师用一个小故事引入了今天的话题。",
    "answerPy": "Lǎoshī yòng yí gè xiǎo gùshi yǐnrù le jīntiān de huàtí.",
    "note": "引入话题 = dẫn vào chủ đề.",
    "pair": "引入话题"
   }
  ]
 },
 {
  "n": 31,
  "zh": "基于",
  "py": "jīyú",
  "pos": "Giới từ",
  "vn": "dựa trên, căn cứ vào, xuất phát từ",
  "hv": "cơ ư",
  "em": "🧱",
  "lesson": 1,
  "explain": [
   "Căn cứ, dựa vào (根据); có ý “trên cơ sở …” (在……基础上). Dùng như giới từ: 基于……（的）+ N / 基于……，+ câu.",
   "Văn viết. Hay đi với 事实, 数据, 考虑, 原因, 现状. Đừng dùng 基于 cho nguyên nhân thời tiết, sự cố (基于下雨 ✗ → 由于下雨). Xem thêm phần ngữ pháp."
  ],
  "usage": "Hay gặp: 基于事实, 基于数据, 基于……考虑, 基于以上原因, 基于……的 + N.",
  "collo": [
   "基于事实",
   "基于数据",
   "基于安全考虑",
   "基于以上原因"
  ],
  "ex_zh": "基于数据分析的“门当户对”真的可以成就一段美满的姻缘吗？",
  "ex_py": "Jīyú shùjù fēnxī de “méndāng-hùduì” zhēn de kěyǐ chéngjiù yí duàn měimǎn de yīnyuán ma?",
  "ex_vn": "Sự “môn đăng hộ đối” dựa trên phân tích dữ liệu thật sự có thể thành tựu một mối nhân duyên hạnh phúc sao?",
  "exList": [
   {
    "zh": "基于数据分析的“门当户对”真的可以成就一段美满的姻缘吗？",
    "py": "Jīyú shùjù fēnxī de “méndāng-hùduì” zhēn de kěyǐ chéngjiù yí duàn měimǎn de yīnyuán ma?",
    "vn": "Sự “môn đăng hộ đối” dựa trên phân tích dữ liệu thật sự có thể thành tựu một mối nhân duyên hạnh phúc sao?"
   },
   {
    "zh": "基于对市场的判断，公司决定暂时不推出新产品。",
    "py": "Jīyú duì shìchǎng de pànduàn, gōngsī juédìng zànshí bù tuīchū xīn chǎnpǐn.",
    "vn": "Dựa trên nhận định về thị trường, công ty quyết định tạm thời chưa tung ra sản phẩm mới."
   },
   {
    "zh": "任何结论都应该基于充分的证据。",
    "py": "Rènhé jiélùn dōu yīnggāi jīyú chōngfèn de zhèngjù.",
    "vn": "Mọi kết luận đều phải dựa trên bằng chứng đầy đủ."
   }
  ],
  "colloFull": [
   {
    "zh": "基于事实",
    "py": "Jīyú shìshí",
    "vn": "dựa trên sự thật"
   },
   {
    "zh": "基于数据",
    "py": "Jīyú shùjù",
    "vn": "dựa trên dữ liệu"
   },
   {
    "zh": "基于安全考虑",
    "py": "Jīyú ānquán kǎolǜ",
    "vn": "xuất phát từ cân nhắc an toàn"
   },
   {
    "zh": "基于以上原因",
    "py": "Jīyú yǐshàng yuányīn",
    "vn": "vì những lý do trên"
   },
   {
    "zh": "基于兴趣的推荐",
    "py": "Jīyú xìngqù de tuījiàn",
    "vn": "đề xuất dựa trên sở thích"
   }
  ],
  "patterns": [
   {
    "s": "基于 + N，……",
    "m": "dựa trên …, …"
   },
   {
    "s": "基于……的 + N",
    "m": "… dựa trên …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đề xuất của nền tảng dựa trên lịch sử tìm kiếm của bạn.",
    "answer": "平台的推荐是基于你的搜索记录的。",
    "answerPy": "Píngtái de tuījiàn shì jīyú nǐ de sōusuǒ jìlù de.",
    "note": "是基于……的 nhấn căn cứ.",
    "pair": "是基于……的"
   },
   {
    "promptLang": "vi",
    "prompt": "Xuất phát từ cân nhắc về sức khoẻ, anh ấy đã bỏ thuốc lá.",
    "answer": "基于健康方面的考虑，他戒了烟。",
    "answerPy": "Jīyú jiànkāng fāngmiàn de kǎolǜ, tā jiè le yān.",
    "note": "基于……考虑 = xuất phát từ cân nhắc ….",
    "pair": "基于……考虑"
   }
  ]
 },
 {
  "n": 32,
  "zh": "美满",
  "py": "měimǎn",
  "pos": "Tính từ",
  "vn": "tốt đẹp viên mãn, hạnh phúc trọn vẹn",
  "hv": "mỹ mãn",
  "em": "🏡",
  "lesson": 1,
  "explain": [
   "Tốt đẹp và trọn vẹn (美好圆满): 美满的生活 (cuộc sống hạnh phúc), 小两口日子过得挺美满 (đôi vợ chồng trẻ sống rất hạnh phúc).",
   "Chủ yếu dùng cho hôn nhân, gia đình, cuộc sống: 美满的婚姻, 家庭美满. Tiếng Việt có “mỹ mãn” (nhưng nghĩa “ưng ý, như ý”: kết quả mỹ mãn) — 美满 thì dịch “hạnh phúc, êm ấm, viên mãn”."
  ],
  "usage": "Theo sách: 美满的生活, 小两口日子过得挺美满. Thêm: 美满的婚姻, 家庭美满, 美满幸福.",
  "collo": [
   "美满的婚姻",
   "美满的生活",
   "家庭美满",
   "幸福美满"
  ],
  "ex_zh": "基于数据分析的“门当户对”真的可以成就一段美满的姻缘吗？",
  "ex_py": "Jīyú shùjù fēnxī de “méndāng-hùduì” zhēn de kěyǐ chéngjiù yí duàn měimǎn de yīnyuán ma?",
  "ex_vn": "Sự “môn đăng hộ đối” dựa trên phân tích dữ liệu thật sự có thể thành tựu một mối nhân duyên hạnh phúc sao?",
  "exList": [
   {
    "zh": "基于数据分析的“门当户对”真的可以成就一段美满的姻缘吗？",
    "py": "Jīyú shùjù fēnxī de “méndāng-hùduì” zhēn de kěyǐ chéngjiù yí duàn měimǎn de yīnyuán ma?",
    "vn": "Sự “môn đăng hộ đối” dựa trên phân tích dữ liệu thật sự có thể thành tựu một mối nhân duyên hạnh phúc sao?"
   },
   {
    "zh": "他们结婚二十年了，小两口日子过得挺美满。",
    "py": "Tāmen jiéhūn èrshí nián le, xiǎoliǎngkǒu rìzi guò de tǐng měimǎn.",
    "vn": "Họ cưới nhau đã hai mươi năm, vợ chồng sống rất êm ấm."
   },
   {
    "zh": "祝你们新婚快乐，家庭幸福美满！",
    "py": "Zhù nǐmen xīnhūn kuàilè, jiātíng xìngfú měimǎn!",
    "vn": "Chúc hai bạn tân hôn vui vẻ, gia đình hạnh phúc viên mãn!"
   }
  ],
  "colloFull": [
   {
    "zh": "美满的婚姻",
    "py": "Měimǎn de hūnyīn",
    "vn": "hôn nhân hạnh phúc"
   },
   {
    "zh": "美满的生活",
    "py": "Měimǎn de shēnghuó",
    "vn": "cuộc sống êm ấm"
   },
   {
    "zh": "家庭美满",
    "py": "Jiātíng měimǎn",
    "vn": "gia đình hạnh phúc"
   },
   {
    "zh": "幸福美满",
    "py": "Xìngfú měimǎn",
    "vn": "hạnh phúc viên mãn"
   },
   {
    "zh": "日子过得美满",
    "py": "Rìzi guò de měimǎn",
    "vn": "sống êm ấm"
   }
  ],
  "patterns": [
   {
    "s": "（婚姻 / 家庭 / 生活）+ 美满",
    "m": "hôn nhân / gia đình / cuộc sống hạnh phúc"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Một cuộc hôn nhân hạnh phúc cần cả hai cùng vun đắp.",
    "answer": "美满的婚姻需要两个人共同经营。",
    "answerPy": "Měimǎn de hūnyīn xūyào liǎng gè rén gòngtóng jīngyíng.",
    "note": "经营 = vun đắp (hôn nhân).",
    "pair": "美满的婚姻"
   },
   {
    "promptLang": "vi",
    "prompt": "Bà tôi thường nói, gia đình êm ấm quan trọng hơn bất cứ thứ gì.",
    "answer": "我奶奶常说，家庭美满比什么都重要。",
    "answerPy": "Wǒ nǎinai cháng shuō, jiātíng měimǎn bǐ shénme dōu zhòngyào.",
    "note": "比什么都重要 = quan trọng hơn mọi thứ.",
    "pair": "家庭美满"
   }
  ]
 },
 {
  "n": 33,
  "zh": "姻缘",
  "py": "yīnyuán",
  "pos": "Danh từ",
  "vn": "nhân duyên, duyên vợ chồng",
  "hv": "nhân duyên",
  "em": "🧧",
  "lesson": 1,
  "explain": [
   "Duyên phận hôn nhân (婚姻的缘分): 美满的姻缘 (mối nhân duyên tốt đẹp), 结姻缘 (kết duyên), 求姻缘 (cầu duyên).",
   "Hán Việt “nhân duyên” trùng tiếng Việt (chú ý: 姻 nhân = hôn nhân, khác 因缘 nhân duyên trong nhà Phật). Người Việt đi chùa “cầu duyên” ≈ 求姻缘. Sắc thái trang trọng, có màu sắc truyền thống."
  ],
  "usage": "Theo sách: 美满的姻缘, 结姻缘, 求姻缘. Thêm: 好姻缘, 一段姻缘, 千里姻缘一线牵. (từ mở rộng *)",
  "collo": [
   "美满的姻缘",
   "结姻缘",
   "求姻缘",
   "一段姻缘"
  ],
  "ex_zh": "基于数据分析的“门当户对”真的可以成就一段美满的姻缘吗？",
  "ex_py": "Jīyú shùjù fēnxī de “méndāng-hùduì” zhēn de kěyǐ chéngjiù yí duàn měimǎn de yīnyuán ma?",
  "ex_vn": "Sự “môn đăng hộ đối” dựa trên phân tích dữ liệu thật sự có thể thành tựu một mối nhân duyên hạnh phúc sao?",
  "exList": [
   {
    "zh": "基于数据分析的“门当户对”真的可以成就一段美满的姻缘吗？",
    "py": "Jīyú shùjù fēnxī de “méndāng-hùduì” zhēn de kěyǐ chéngjiù yí duàn měimǎn de yīnyuán ma?",
    "vn": "Sự “môn đăng hộ đối” dựa trên phân tích dữ liệu thật sự có thể thành tựu một mối nhân duyên hạnh phúc sao?"
   },
   {
    "zh": "很多年轻人春节去寺庙求姻缘，希望早日遇到心上人。",
    "py": "Hěn duō niánqīngrén Chūnjié qù sìmiào qiú yīnyuán, xīwàng zǎorì yùdào xīnshàngrén.",
    "vn": "Nhiều bạn trẻ dịp Tết đi chùa cầu duyên, mong sớm gặp được người trong mộng."
   },
   {
    "zh": "俗话说“千里姻缘一线牵”，他们一个在河内，一个在上海，却走到了一起。",
    "py": "Súhuà shuō “qiānlǐ yīnyuán yí xiàn qiān”, tāmen yí gè zài Hénèi, yí gè zài Shànghǎi, què zǒudào le yìqǐ.",
    "vn": "Tục ngữ nói “duyên ngàn dặm một sợi chỉ hồng”, một người ở Hà Nội, một người ở Thượng Hải mà vẫn đến được với nhau."
   }
  ],
  "colloFull": [
   {
    "zh": "美满的姻缘",
    "py": "Měimǎn de yīnyuán",
    "vn": "mối nhân duyên tốt đẹp"
   },
   {
    "zh": "结姻缘",
    "py": "Jié yīnyuán",
    "vn": "kết duyên"
   },
   {
    "zh": "求姻缘",
    "py": "Qiú yīnyuán",
    "vn": "cầu duyên"
   },
   {
    "zh": "一段姻缘",
    "py": "Yí duàn yīnyuán",
    "vn": "một mối nhân duyên"
   },
   {
    "zh": "千里姻缘一线牵",
    "py": "Qiānlǐ yīnyuán yí xiàn qiān",
    "vn": "duyên ngàn dặm một sợi chỉ hồng"
   }
  ],
  "patterns": [
   {
    "s": "成就 / 促成 + 一段姻缘",
    "m": "tác thành một mối nhân duyên"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Một lần đi lạc đã tác thành mối nhân duyên của họ.",
    "answer": "一次迷路成就了他们的一段姻缘。",
    "answerPy": "Yí cì mílù chéngjiù le tāmen de yí duàn yīnyuán.",
    "note": "成就 + 一段姻缘 (giống bài khoá).",
    "pair": "成就姻缘"
   },
   {
    "promptLang": "vi",
    "prompt": "Bà nói chuyện nhân duyên không vội được.",
    "answer": "奶奶说，姻缘这种事急不来。",
    "answerPy": "Nǎinai shuō, yīnyuán zhè zhǒng shì jí bu lái.",
    "note": "急不来 = không vội được.",
    "pair": "姻缘"
   }
  ]
 },
 {
  "n": 34,
  "zh": "局限",
  "py": "júxiàn",
  "pos": "Động từ",
  "vn": "giới hạn, bó hẹp (trong phạm vi)",
  "hv": "cục hạn",
  "em": "🔲",
  "lesson": 1,
  "explain": [
   "Hạn chế trong một phạm vi nào đó (限制在某个范围内): 局限性 (tính hạn chế), 他的报告不局限于教学法问题 (báo cáo của ông ấy không bó hẹp trong vấn đề phương pháp giảng dạy).",
   "Hay dùng 局限于 / 局限在 + phạm vi; danh từ hoá: 局限性 (tính hạn chế), 有局限. Khác 限制 (hạn chế — động từ mang tân ngữ: 限制速度): 局限 thường không mang tân ngữ trực tiếp mà dùng 于."
  ],
  "usage": "Theo sách: 局限性, 他的报告不局限于教学法问题. Hay gặp: 局限于……, 不局限于……, 有一定的局限性.",
  "collo": [
   "局限于",
   "不局限于",
   "局限性",
   "有局限"
  ],
  "ex_zh": "毋庸讳言，技术辅助手段的作用再大，也只能局限于“师傅领进门”，而后面的恋爱“修行还要全靠个人”。",
  "ex_py": "Wúyōng-huìyán, jìshù fǔzhù shǒuduàn de zuòyòng zài dà, yě zhǐ néng júxiàn yú “shīfu lǐng jìn mén”, ér hòumian de liàn'ài “xiūxíng hái yào quán kào gèrén”.",
  "ex_vn": "Phải thẳng thắn mà nói, tác dụng của phương tiện kỹ thuật hỗ trợ dù lớn đến đâu cũng chỉ giới hạn ở mức “thầy dẫn vào cửa”, còn chặng đường yêu đương phía sau thì “tu hành vẫn hoàn toàn do mình”.",
  "exList": [
   {
    "zh": "毋庸讳言，技术辅助手段的作用再大，也只能局限于“师傅领进门”，而后面的恋爱“修行还要全靠个人”。",
    "py": "Wúyōng-huìyán, jìshù fǔzhù shǒuduàn de zuòyòng zài dà, yě zhǐ néng júxiàn yú “shīfu lǐng jìn mén”, ér hòumian de liàn'ài “xiūxíng hái yào quán kào gèrén”.",
    "vn": "Phải thẳng thắn mà nói, tác dụng của phương tiện kỹ thuật hỗ trợ dù lớn đến đâu cũng chỉ giới hạn ở mức “thầy dẫn vào cửa”, còn chặng đường yêu đương phía sau thì “tu hành vẫn hoàn toàn do mình”."
   },
   {
    "zh": "他的报告不局限于教学法问题，还谈到了教材建设。",
    "py": "Tā de bàogào bù júxiàn yú jiàoxuéfǎ wèntí, hái tándào le jiàocái jiànshè.",
    "vn": "Báo cáo của ông ấy không bó hẹp trong vấn đề phương pháp giảng dạy, mà còn bàn tới việc biên soạn giáo trình."
   },
   {
    "zh": "任何技术都有它的局限性，不能把它看得万能。",
    "py": "Rènhé jìshù dōu yǒu tā de júxiànxìng, bù néng bǎ tā kàn de wànnéng.",
    "vn": "Công nghệ nào cũng có tính hạn chế của nó, không thể coi nó là vạn năng."
   }
  ],
  "colloFull": [
   {
    "zh": "局限于",
    "py": "Júxiàn yú",
    "vn": "bó hẹp trong"
   },
   {
    "zh": "不局限于",
    "py": "Bù júxiàn yú",
    "vn": "không bó hẹp trong"
   },
   {
    "zh": "局限性",
    "py": "Júxiànxìng",
    "vn": "tính hạn chế"
   },
   {
    "zh": "有局限",
    "py": "Yǒu júxiàn",
    "vn": "có hạn chế"
   },
   {
    "zh": "眼光局限",
    "py": "Yǎnguāng júxiàn",
    "vn": "tầm nhìn hạn hẹp"
   }
  ],
  "patterns": [
   {
    "s": "（不）局限于 + phạm vi",
    "m": "(không) bó hẹp trong …"
   },
   {
    "s": "……的局限性",
    "m": "tính hạn chế của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Học tiếng Trung không nên chỉ bó hẹp trong sách giáo khoa.",
    "answer": "学汉语不应该只局限于课本。",
    "answerPy": "Xué Hànyǔ bù yīnggāi zhǐ júxiàn yú kèběn.",
    "note": "只局限于 + phạm vi.",
    "pair": "局限于"
   },
   {
    "promptLang": "vi",
    "prompt": "Phương pháp này có tính hạn chế nhất định.",
    "answer": "这种方法有一定的局限性。",
    "answerPy": "Zhè zhǒng fāngfǎ yǒu yídìng de júxiànxìng.",
    "note": "有一定的局限性 = có hạn chế nhất định.",
    "pair": "局限性"
   }
  ]
 },
 {
  "n": 35,
  "zh": "即便",
  "py": "jíbiàn",
  "pos": "Liên từ",
  "vn": "cho dù, dù cho, ngay cả khi",
  "hv": "tức tiện",
  "em": "🌧️",
  "lesson": 1,
  "explain": [
   "Tức là 即使 (即使). Liên từ nhượng bộ – giả thiết: 即便 A，也 B = cho dù A thì B vẫn vậy.",
   "Văn viết hơn 即使 một chút; 便 ở đây đọc biàn (không phải pián). Vế sau thường có 也 / 都 / 还 / 仍. Xem thêm phần ngữ pháp."
  ],
  "usage": "Hay gặp: 即便……也……, 即便是……也……, 即便如此 (dù vậy).",
  "collo": [
   "即便如此",
   "即便……也……",
   "即便是专家",
   "即便失败"
  ],
  "ex_zh": "即便现代男女自由恋爱的过程中长时间考察了对方，但也有可能不太了解对方的心灵深处，以及对方的原生家庭对其性格与行为的影响，因此仍有可能导致婚姻的失败。",
  "ex_py": "Jíbiàn xiàndài nánnǚ zìyóu liàn'ài de guòchéng zhōng cháng shíjiān kǎochá le duìfāng, dàn yě yǒu kěnéng bú tài liǎojiě duìfāng de xīnlíng shēnchù, yǐjí duìfāng de yuánshēng jiātíng duì qí xìnggé yǔ xíngwéi de yǐngxiǎng, yīncǐ réng yǒu kěnéng dǎozhì hūnyīn de shībài.",
  "ex_vn": "Cho dù nam nữ thời nay trong quá trình tự do yêu đương đã tìm hiểu đối phương trong thời gian dài, thì vẫn có thể không hiểu lắm tận sâu tâm hồn người kia, cũng như ảnh hưởng của gia đình gốc lên tính cách và hành vi của họ, vì vậy vẫn có thể dẫn tới hôn nhân thất bại.",
  "exList": [
   {
    "zh": "即便现代男女自由恋爱的过程中长时间考察了对方，但也有可能不太了解对方的心灵深处，以及对方的原生家庭对其性格与行为的影响，因此仍有可能导致婚姻的失败。",
    "py": "Jíbiàn xiàndài nánnǚ zìyóu liàn'ài de guòchéng zhōng cháng shíjiān kǎochá le duìfāng, dàn yě yǒu kěnéng bú tài liǎojiě duìfāng de xīnlíng shēnchù, yǐjí duìfāng de yuánshēng jiātíng duì qí xìnggé yǔ xíngwéi de yǐngxiǎng, yīncǐ réng yǒu kěnéng dǎozhì hūnyīn de shībài.",
    "vn": "Cho dù nam nữ thời nay trong quá trình tự do yêu đương đã tìm hiểu đối phương trong thời gian dài, thì vẫn có thể không hiểu lắm tận sâu tâm hồn người kia, cũng như ảnh hưởng của gia đình gốc lên tính cách và hành vi của họ, vì vậy vẫn có thể dẫn tới hôn nhân thất bại."
   },
   {
    "zh": "即便如此，他还是不愿意放弃。",
    "py": "Jíbiàn rúcǐ, tā háishi bú yuànyì fàngqì.",
    "vn": "Dù vậy, anh ấy vẫn không muốn bỏ cuộc."
   },
   {
    "zh": "即便AI再聪明，也代替不了妈妈做的一顿饭。",
    "py": "Jíbiàn AI zài cōngming, yě dàitì bù le māma zuò de yí dùn fàn.",
    "vn": "Cho dù AI có thông minh đến đâu, cũng không thay được một bữa cơm mẹ nấu."
   }
  ],
  "colloFull": [
   {
    "zh": "即便如此",
    "py": "Jíbiàn rúcǐ",
    "vn": "dù vậy"
   },
   {
    "zh": "即便……也……",
    "py": "Jíbiàn…… yě……",
    "vn": "cho dù … cũng …"
   },
   {
    "zh": "即便是专家",
    "py": "Jíbiàn shì zhuānjiā",
    "vn": "ngay cả chuyên gia"
   },
   {
    "zh": "即便失败",
    "py": "Jíbiàn shībài",
    "vn": "dù có thất bại"
   },
   {
    "zh": "即便再忙",
    "py": "Jíbiàn zài máng",
    "vn": "dù bận đến mấy"
   }
  ],
  "patterns": [
   {
    "s": "即便 A，也 / 都 / 仍 B",
    "m": "cho dù A, vẫn B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Dù cho ngày mai có mưa, chúng ta vẫn xuất phát đúng giờ.",
    "answer": "即便明天下雨，我们也照常出发。",
    "answerPy": "Jíbiàn míngtiān xiàyǔ, wǒmen yě zhàocháng chūfā.",
    "note": "照常 = như thường lệ.",
    "pair": "即便……也……"
   },
   {
    "promptLang": "vi",
    "prompt": "Cho dù là bạn thân nhất, cũng cần tôn trọng sự riêng tư của nhau.",
    "answer": "即便是最好的朋友，也需要尊重彼此的隐私。",
    "answerPy": "Jíbiàn shì zuìhǎo de péngyou, yě xūyào zūnzhòng bǐcǐ de yǐnsī.",
    "note": "即便是 + danh từ, 也…….",
    "pair": "即便是……也……"
   }
  ]
 },
 {
  "n": 36,
  "zh": "原生家庭",
  "py": "yuánshēng-jiātíng",
  "pos": "Danh từ",
  "vn": "gia đình gốc (gia đình mình lớn lên)",
  "hv": "nguyên sinh gia đình",
  "em": "👨‍👩‍👧",
  "lesson": 1,
  "explain": [
   "Khái niệm xã hội học: gia đình mà con cái chưa kết hôn, vẫn sống cùng cha mẹ (社会学概念，是指儿女还未结婚，仍与父母生活在一起的家庭). Đối lập với 新生家庭 (gia đình mới do hai vợ chồng lập ra).",
   "Chú thích của sách: không khí, thói quen, cách người nhà đối xử với nhau trong 原生家庭 đều ảnh hưởng tới cách con cái cư xử trong gia đình mới sau này. Tiếng Việt hay dịch “gia đình gốc, gia đình nguyên sinh”."
  ],
  "usage": "Hay gặp: 原生家庭的影响, 来自……的原生家庭, 原生家庭和新生家庭. (từ mở rộng *)",
  "collo": [
   "原生家庭的影响",
   "新生家庭",
   "原生家庭的气氛",
   "摆脱原生家庭的阴影"
  ],
  "ex_zh": "即便现代男女自由恋爱的过程中长时间考察了对方，但也有可能不太了解对方的心灵深处，以及对方的原生家庭对其性格与行为的影响，因此仍有可能导致婚姻的失败。",
  "ex_py": "Jíbiàn xiàndài nánnǚ zìyóu liàn'ài de guòchéng zhōng cháng shíjiān kǎochá le duìfāng, dàn yě yǒu kěnéng bú tài liǎojiě duìfāng de xīnlíng shēnchù, yǐjí duìfāng de yuánshēng jiātíng duì qí xìnggé yǔ xíngwéi de yǐngxiǎng, yīncǐ réng yǒu kěnéng dǎozhì hūnyīn de shībài.",
  "ex_vn": "Cho dù nam nữ thời nay trong quá trình tự do yêu đương đã tìm hiểu đối phương trong thời gian dài, thì vẫn có thể không hiểu lắm tận sâu tâm hồn người kia, cũng như ảnh hưởng của gia đình gốc lên tính cách và hành vi của họ, vì vậy vẫn có thể dẫn tới hôn nhân thất bại.",
  "exList": [
   {
    "zh": "即便现代男女自由恋爱的过程中长时间考察了对方，但也有可能不太了解对方的心灵深处，以及对方的原生家庭对其性格与行为的影响，因此仍有可能导致婚姻的失败。",
    "py": "Jíbiàn xiàndài nánnǚ zìyóu liàn'ài de guòchéng zhōng cháng shíjiān kǎochá le duìfāng, dàn yě yǒu kěnéng bú tài liǎojiě duìfāng de xīnlíng shēnchù, yǐjí duìfāng de yuánshēng jiātíng duì qí xìnggé yǔ xíngwéi de yǐngxiǎng, yīncǐ réng yǒu kěnéng dǎozhì hūnyīn de shībài.",
    "vn": "Cho dù nam nữ thời nay trong quá trình tự do yêu đương đã tìm hiểu đối phương trong thời gian dài, thì vẫn có thể không hiểu lắm tận sâu tâm hồn người kia, cũng như ảnh hưởng của gia đình gốc lên tính cách và hành vi của họ, vì vậy vẫn có thể dẫn tới hôn nhân thất bại."
   },
   {
    "zh": "一个人的性格，或多或少都带着原生家庭的影子。",
    "py": "Yí gè rén de xìnggé, huò duō huò shǎo dōu dài zhe yuánshēng jiātíng de yǐngzi.",
    "vn": "Tính cách một người ít nhiều đều mang bóng dáng của gia đình gốc."
   },
   {
    "zh": "心理学家认为，人要认识原生家庭的影响，才不会把负面的东西带到新家庭去。",
    "py": "Xīnlǐxuéjiā rènwéi, rén yào rènshi yuánshēng jiātíng de yǐngxiǎng, cái bú huì bǎ fùmiàn de dōngxi dàidào xīn jiātíng qù.",
    "vn": "Các nhà tâm lý học cho rằng con người phải nhận ra ảnh hưởng của gia đình gốc thì mới không mang những điều tiêu cực sang gia đình mới."
   }
  ],
  "colloFull": [
   {
    "zh": "原生家庭的影响",
    "py": "Yuánshēng jiātíng de yǐngxiǎng",
    "vn": "ảnh hưởng của gia đình gốc"
   },
   {
    "zh": "新生家庭",
    "py": "Xīnshēng jiātíng",
    "vn": "gia đình mới (do hai vợ chồng lập)"
   },
   {
    "zh": "原生家庭的气氛",
    "py": "Yuánshēng jiātíng de qìfēn",
    "vn": "không khí gia đình gốc"
   },
   {
    "zh": "摆脱原生家庭的阴影",
    "py": "Bǎituō yuánshēng jiātíng de yīnyǐng",
    "vn": "thoát khỏi bóng ma gia đình gốc"
   },
   {
    "zh": "来自单亲的原生家庭",
    "py": "Láizì dānqīn de yuánshēng jiātíng",
    "vn": "lớn lên trong gia đình đơn thân"
   }
  ],
  "patterns": [
   {
    "s": "原生家庭对……的影响",
    "m": "ảnh hưởng của gia đình gốc lên …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cách anh ấy đối xử với vợ rất giống bố mình, đó chính là ảnh hưởng của gia đình gốc.",
    "answer": "他对待妻子的方式很像他父亲，这就是原生家庭的影响。",
    "answerPy": "Tā duìdài qīzi de fāngshì hěn xiàng tā fùqīn, zhè jiùshì yuánshēng jiātíng de yǐngxiǎng.",
    "note": "这就是…… = đó chính là ….",
    "pair": "原生家庭的影响"
   },
   {
    "promptLang": "vi",
    "prompt": "Gia đình gốc không quyết định tất cả, chúng ta có thể thay đổi bản thân.",
    "answer": "原生家庭并不能决定一切，我们可以改变自己。",
    "answerPy": "Yuánshēng jiātíng bìng bù néng juédìng yíqiè, wǒmen kěyǐ gǎibiàn zìjǐ.",
    "note": "Ôn 并 + 不 nhấn phủ định (顶石 Bài 1).",
    "pair": "并不能"
   }
  ]
 },
 {
  "n": 37,
  "zh": "活生生",
  "py": "huóshēngshēng",
  "pos": "Tính từ",
  "vn": "sống sờ sờ, bằng xương bằng thịt; sống động",
  "hv": "hoạt sinh sinh",
  "em": "🧍",
  "lesson": 1,
  "explain": [
   "Có sức sống, tràn đầy sinh khí (有生命力，充满生机). Trong bài: 冷冰冰的数据后面是一个个活生生的人 — sau những con số lạnh lùng là những con người bằng xương bằng thịt.",
   "Dạng ABB, đã hàm mức độ (không thêm 很). Hay dùng: 活生生的人 / 例子 / 事实 (con người thật / ví dụ sống / sự thật rành rành). Đối lập trong bài: 冷冰冰 (lạnh tanh) ↔ 活生生."
  ],
  "usage": "Hay gặp: 活生生的人, 活生生的例子, 活生生的事实; 活生生地 + V (ngay trước mắt). (từ mở rộng *)",
  "collo": [
   "活生生的人",
   "活生生的例子",
   "活生生的事实",
   "活生生地摆在眼前"
  ],
  "ex_zh": "更何况冷冰冰的数据后面是一个个活生生的人，“AI匹配相亲”试图给人们精准画像，终究也只能形似，难以神似；只能画出一个大致的轮廓，难以做到栩栩如生，入木三分。",
  "ex_py": "Gèng hékuàng lěngbīngbīng de shùjù hòumian shì yí gègè huóshēngshēng de rén, “AI pǐpèi xiāngqīn” shìtú gěi rénmen jīngzhǔn huàxiàng, zhōngjiū yě zhǐ néng xíngsì, nányǐ shénsì; zhǐ néng huàchū yí gè dàzhì de lúnkuò, nányǐ zuòdào xǔxǔ-rúshēng, rùmù-sānfēn.",
  "ex_vn": "Huống hồ phía sau những con số lạnh lùng là từng con người bằng xương bằng thịt; “xem mắt ghép đôi bằng AI” cố vẽ chân dung chính xác cho con người, rốt cuộc cũng chỉ giống được cái vỏ, khó giống được cái thần; chỉ phác ra một đường nét đại khái, khó mà sống động như thật, sâu sắc thấu đáo.",
  "exList": [
   {
    "zh": "更何况冷冰冰的数据后面是一个个活生生的人，“AI匹配相亲”试图给人们精准画像，终究也只能形似，难以神似；只能画出一个大致的轮廓，难以做到栩栩如生，入木三分。",
    "py": "Gèng hékuàng lěngbīngbīng de shùjù hòumian shì yí gègè huóshēngshēng de rén, “AI pǐpèi xiāngqīn” shìtú gěi rénmen jīngzhǔn huàxiàng, zhōngjiū yě zhǐ néng xíngsì, nányǐ shénsì; zhǐ néng huàchū yí gè dàzhì de lúnkuò, nányǐ zuòdào xǔxǔ-rúshēng, rùmù-sānfēn.",
    "vn": "Huống hồ phía sau những con số lạnh lùng là từng con người bằng xương bằng thịt; “xem mắt ghép đôi bằng AI” cố vẽ chân dung chính xác cho con người, rốt cuộc cũng chỉ giống được cái vỏ, khó giống được cái thần; chỉ phác ra một đường nét đại khái, khó mà sống động như thật, sâu sắc thấu đáo."
   },
   {
    "zh": "他从一个胆小的孩子变成了优秀的演讲者，这就是一个活生生的例子。",
    "py": "Tā cóng yí gè dǎnxiǎo de háizi biànchéng le yōuxiù de yǎnjiǎngzhě, zhè jiùshì yí gè huóshēngshēng de lìzi.",
    "vn": "Cậu ấy từ một đứa trẻ nhút nhát trở thành một diễn giả xuất sắc, đó chính là một ví dụ sống động."
   },
   {
    "zh": "顾客不是数字，而是一个个活生生的人，有自己的感受。",
    "py": "Gùkè bú shì shùzì, érshì yí gègè huóshēngshēng de rén, yǒu zìjǐ de gǎnshòu.",
    "vn": "Khách hàng không phải là con số, mà là những con người thật, có cảm nhận riêng."
   }
  ],
  "colloFull": [
   {
    "zh": "活生生的人",
    "py": "Huóshēngshēng de rén",
    "vn": "con người bằng xương bằng thịt"
   },
   {
    "zh": "活生生的例子",
    "py": "Huóshēngshēng de lìzi",
    "vn": "ví dụ sống động"
   },
   {
    "zh": "活生生的事实",
    "py": "Huóshēngshēng de shìshí",
    "vn": "sự thật rành rành"
   },
   {
    "zh": "活生生地摆在眼前",
    "py": "Huóshēngshēng de bǎi zài yǎnqián",
    "vn": "bày ra sờ sờ trước mắt"
   },
   {
    "zh": "冷冰冰和活生生",
    "py": "Lěngbīngbīng hé huóshēngshēng",
    "vn": "lạnh tanh và sống động"
   }
  ],
  "patterns": [
   {
    "s": "活生生的 + 人 / 例子 / 事实",
    "m": "con người / ví dụ / sự thật sống động"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sự thật rành rành bày ra trước mắt, anh ta vẫn không chịu thừa nhận.",
    "answer": "活生生的事实摆在眼前，他还是不肯承认。",
    "answerPy": "Huóshēngshēng de shìshí bǎi zài yǎnqián, tā háishi bù kěn chéngrèn.",
    "note": "活生生的事实 = sự thật rành rành.",
    "pair": "活生生的事实"
   },
   {
    "promptLang": "vi",
    "prompt": "Đối với bác sĩ, bệnh nhân là con người bằng xương bằng thịt chứ không chỉ là một ca bệnh.",
    "answer": "对医生来说，病人是活生生的人，而不只是一个病例。",
    "answerPy": "Duì yīshēng láishuō, bìngrén shì huóshēngshēng de rén, ér bù zhǐshì yí gè bìnglì.",
    "note": "而不只是 = chứ không chỉ là.",
    "pair": "活生生的人"
   }
  ]
 },
 {
  "n": 38,
  "zh": "形似",
  "py": "xíngsì",
  "pos": "Động từ",
  "vn": "giống về hình thức, giống cái vỏ",
  "hv": "hình tự",
  "em": "🖼️",
  "lesson": 1,
  "explain": [
   "Giống nhau về hình thức, bề ngoài (形式、外表上相像).",
   "Thuật ngữ bình luận nghệ thuật, thường đi cặp với 神似: 形似而神不似 (giống hình mà không giống thần). Bài khoá: AI 只能形似，难以神似. Tiếng Việt: “giống về hình, giống bề ngoài”."
  ],
  "usage": "Hay gặp: 形似……, 形似而神不似, 不求形似，但求神似. (từ mở rộng *)",
  "collo": [
   "只能形似",
   "形似而神不似",
   "形似神似",
   "不求形似"
  ],
  "ex_zh": "更何况冷冰冰的数据后面是一个个活生生的人，“AI匹配相亲”试图给人们精准画像，终究也只能形似，难以神似；只能画出一个大致的轮廓，难以做到栩栩如生，入木三分。",
  "ex_py": "Gèng hékuàng lěngbīngbīng de shùjù hòumian shì yí gègè huóshēngshēng de rén, “AI pǐpèi xiāngqīn” shìtú gěi rénmen jīngzhǔn huàxiàng, zhōngjiū yě zhǐ néng xíngsì, nányǐ shénsì; zhǐ néng huàchū yí gè dàzhì de lúnkuò, nányǐ zuòdào xǔxǔ-rúshēng, rùmù-sānfēn.",
  "ex_vn": "Huống hồ phía sau những con số lạnh lùng là từng con người bằng xương bằng thịt; “xem mắt ghép đôi bằng AI” cố vẽ chân dung chính xác cho con người, rốt cuộc cũng chỉ giống được cái vỏ, khó giống được cái thần; chỉ phác ra một đường nét đại khái, khó mà sống động như thật, sâu sắc thấu đáo.",
  "exList": [
   {
    "zh": "更何况冷冰冰的数据后面是一个个活生生的人，“AI匹配相亲”试图给人们精准画像，终究也只能形似，难以神似；只能画出一个大致的轮廓，难以做到栩栩如生，入木三分。",
    "py": "Gèng hékuàng lěngbīngbīng de shùjù hòumian shì yí gègè huóshēngshēng de rén, “AI pǐpèi xiāngqīn” shìtú gěi rénmen jīngzhǔn huàxiàng, zhōngjiū yě zhǐ néng xíngsì, nányǐ shénsì; zhǐ néng huàchū yí gè dàzhì de lúnkuò, nányǐ zuòdào xǔxǔ-rúshēng, rùmù-sānfēn.",
    "vn": "Huống hồ phía sau những con số lạnh lùng là từng con người bằng xương bằng thịt; “xem mắt ghép đôi bằng AI” cố vẽ chân dung chính xác cho con người, rốt cuộc cũng chỉ giống được cái vỏ, khó giống được cái thần; chỉ phác ra một đường nét đại khái, khó mà sống động như thật, sâu sắc thấu đáo."
   },
   {
    "zh": "这座山形似一头大象，当地人叫它“象山”。",
    "py": "Zhè zuò shān xíngsì yì tóu dàxiàng, dāngdìrén jiào tā “Xiàng Shān”.",
    "vn": "Ngọn núi này có hình giống một con voi, người địa phương gọi nó là “núi Voi”."
   },
   {
    "zh": "他模仿名画只做到了形似，却画不出原作的味道。",
    "py": "Tā mófǎng mínghuà zhǐ zuòdào le xíngsì, què huà bu chū yuánzuò de wèidào.",
    "vn": "Anh ấy chép tranh nổi tiếng chỉ giống được hình dáng, mà không vẽ ra được cái hồn của nguyên tác."
   }
  ],
  "colloFull": [
   {
    "zh": "只能形似",
    "py": "Zhǐ néng xíngsì",
    "vn": "chỉ giống được cái vỏ"
   },
   {
    "zh": "形似而神不似",
    "py": "Xíngsì ér shén bú sì",
    "vn": "giống hình mà không giống thần"
   },
   {
    "zh": "形似神似",
    "py": "Xíngsì shénsì",
    "vn": "giống cả hình lẫn thần"
   },
   {
    "zh": "不求形似",
    "py": "Bù qiú xíngsì",
    "vn": "không cầu giống hình"
   },
   {
    "zh": "形似一只鸟",
    "py": "Xíngsì yì zhī niǎo",
    "vn": "có hình giống con chim"
   }
  ],
  "patterns": [
   {
    "s": "A 形似 B",
    "m": "A có hình giống B"
   },
   {
    "s": "形似而神不似",
    "m": "giống hình mà không giống thần"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tấm ảnh AI vẽ chỉ giống cái vỏ, nhìn kỹ là biết không phải người thật.",
    "answer": "AI画的照片只是形似，仔细一看就知道不是真人。",
    "answerPy": "AI huà de zhàopiàn zhǐshì xíngsì, zǐxì yí kàn jiù zhīdao bú shì zhēnrén.",
    "note": "只是形似 = chỉ giống bề ngoài.",
    "pair": "只是形似"
   },
   {
    "promptLang": "vi",
    "prompt": "Hòn đá này có hình giống một con rùa.",
    "answer": "这块石头形似一只乌龟。",
    "answerPy": "Zhè kuài shítou xíngsì yì zhī wūguī.",
    "note": "A + 形似 + B.",
    "pair": "A形似B"
   }
  ]
 },
 {
  "n": 39,
  "zh": "神似",
  "py": "shénsì",
  "pos": "Động từ",
  "vn": "giống về thần thái, giống cái hồn",
  "hv": "thần tự",
  "em": "🎭",
  "lesson": 1,
  "explain": [
   "Thần thái tương tự, giống hệt (神态相似，极相似). Đối lập với 形似: 神似 là giống cái hồn, cái tinh thần bên trong.",
   "Trong nghệ thuật, 神似 được đánh giá cao hơn 形似. Khẩu ngữ hiện đại còn dùng để khen người này rất giống người kia: 他和那位明星有几分神似. Tiếng Việt: “giống thần thái, có nét giống, giống cái hồn”."
  ],
  "usage": "Hay gặp: 难以神似, 有几分神似, 形神兼备 (cả hình lẫn thần đều đạt). (từ mở rộng *)",
  "collo": [
   "难以神似",
   "有几分神似",
   "与……神似",
   "形似与神似"
  ],
  "ex_zh": "更何况冷冰冰的数据后面是一个个活生生的人，“AI匹配相亲”试图给人们精准画像，终究也只能形似，难以神似；只能画出一个大致的轮廓，难以做到栩栩如生，入木三分。",
  "ex_py": "Gèng hékuàng lěngbīngbīng de shùjù hòumian shì yí gègè huóshēngshēng de rén, “AI pǐpèi xiāngqīn” shìtú gěi rénmen jīngzhǔn huàxiàng, zhōngjiū yě zhǐ néng xíngsì, nányǐ shénsì; zhǐ néng huàchū yí gè dàzhì de lúnkuò, nányǐ zuòdào xǔxǔ-rúshēng, rùmù-sānfēn.",
  "ex_vn": "Huống hồ phía sau những con số lạnh lùng là từng con người bằng xương bằng thịt; “xem mắt ghép đôi bằng AI” cố vẽ chân dung chính xác cho con người, rốt cuộc cũng chỉ giống được cái vỏ, khó giống được cái thần; chỉ phác ra một đường nét đại khái, khó mà sống động như thật, sâu sắc thấu đáo.",
  "exList": [
   {
    "zh": "更何况冷冰冰的数据后面是一个个活生生的人，“AI匹配相亲”试图给人们精准画像，终究也只能形似，难以神似；只能画出一个大致的轮廓，难以做到栩栩如生，入木三分。",
    "py": "Gèng hékuàng lěngbīngbīng de shùjù hòumian shì yí gègè huóshēngshēng de rén, “AI pǐpèi xiāngqīn” shìtú gěi rénmen jīngzhǔn huàxiàng, zhōngjiū yě zhǐ néng xíngsì, nányǐ shénsì; zhǐ néng huàchū yí gè dàzhì de lúnkuò, nányǐ zuòdào xǔxǔ-rúshēng, rùmù-sānfēn.",
    "vn": "Huống hồ phía sau những con số lạnh lùng là từng con người bằng xương bằng thịt; “xem mắt ghép đôi bằng AI” cố vẽ chân dung chính xác cho con người, rốt cuộc cũng chỉ giống được cái vỏ, khó giống được cái thần; chỉ phác ra một đường nét đại khái, khó mà sống động như thật, sâu sắc thấu đáo."
   },
   {
    "zh": "你笑起来和你妈妈有几分神似。",
    "py": "Nǐ xiào qǐlai hé nǐ māma yǒu jǐ fēn shénsì.",
    "vn": "Cậu cười trông có mấy phần giống mẹ cậu."
   },
   {
    "zh": "好的翻译不仅要准确，还要神似原作的风格。",
    "py": "Hǎo de fānyì bùjǐn yào zhǔnquè, hái yào shénsì yuánzuò de fēnggé.",
    "vn": "Bản dịch hay không chỉ phải chính xác mà còn phải giữ được cái hồn phong cách của nguyên tác."
   }
  ],
  "colloFull": [
   {
    "zh": "难以神似",
    "py": "Nányǐ shénsì",
    "vn": "khó giống được cái hồn"
   },
   {
    "zh": "有几分神似",
    "py": "Yǒu jǐ fēn shénsì",
    "vn": "có mấy phần giống"
   },
   {
    "zh": "与……神似",
    "py": "Yǔ…… shénsì",
    "vn": "giống thần thái với …"
   },
   {
    "zh": "形似与神似",
    "py": "Xíngsì yǔ shénsì",
    "vn": "giống hình và giống thần"
   },
   {
    "zh": "神似原作",
    "py": "Shénsì yuánzuò",
    "vn": "giữ được hồn nguyên tác"
   }
  ],
  "patterns": [
   {
    "s": "A 与 B（有几分）神似",
    "m": "A có nét giống B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Diễn viên này đóng Lỗ Tấn không chỉ giống bề ngoài, mà còn giống cả thần thái.",
    "answer": "这个演员演鲁迅不但形似，而且神似。",
    "answerPy": "Zhège yǎnyuán yǎn Lǔ Xùn búdàn xíngsì, érqiě shénsì.",
    "note": "不但形似，而且神似.",
    "pair": "形似 / 神似"
   },
   {
    "promptLang": "vi",
    "prompt": "Bức chân dung này tuy không giống lắm về hình, nhưng rất có hồn.",
    "answer": "这幅肖像虽然不太形似，但很神似。",
    "answerPy": "Zhè fú xiàoxiàng suīrán bú tài xíngsì, dàn hěn shénsì.",
    "note": "虽然……但…… đối hai khái niệm.",
    "pair": "神似"
   }
  ]
 },
 {
  "n": 40,
  "zh": "轮廓",
  "py": "lúnkuò",
  "pos": "Danh từ",
  "vn": "đường nét, đường viền; hình dáng đại khái",
  "hv": "luân khuếch",
  "em": "✏️",
  "lesson": 1,
  "explain": [
   "Hình dáng bên ngoài hoặc dáng vẻ đại khái của sự vật (物体的外形或大致的样貌).",
   "Nghĩa 1: đường viền bên ngoài: 脸部轮廓 (đường nét khuôn mặt), 山的轮廓. Nghĩa 2: tình hình đại khái của sự việc: 计划已经有了轮廓 (kế hoạch đã có hình hài). Hán Việt “luân khuếch” không dùng; tiếng Việt: “đường nét, hình hài, phác thảo”."
  ],
  "usage": "Hay gặp: 大致的轮廓, 脸部轮廓, 画出轮廓, 有了一个轮廓, 轮廓清晰 / 模糊.",
  "collo": [
   "大致的轮廓",
   "脸部轮廓",
   "画出轮廓",
   "轮廓清晰"
  ],
  "ex_zh": "更何况冷冰冰的数据后面是一个个活生生的人，“AI匹配相亲”试图给人们精准画像，终究也只能形似，难以神似；只能画出一个大致的轮廓，难以做到栩栩如生，入木三分。",
  "ex_py": "Gèng hékuàng lěngbīngbīng de shùjù hòumian shì yí gègè huóshēngshēng de rén, “AI pǐpèi xiāngqīn” shìtú gěi rénmen jīngzhǔn huàxiàng, zhōngjiū yě zhǐ néng xíngsì, nányǐ shénsì; zhǐ néng huàchū yí gè dàzhì de lúnkuò, nányǐ zuòdào xǔxǔ-rúshēng, rùmù-sānfēn.",
  "ex_vn": "Huống hồ phía sau những con số lạnh lùng là từng con người bằng xương bằng thịt; “xem mắt ghép đôi bằng AI” cố vẽ chân dung chính xác cho con người, rốt cuộc cũng chỉ giống được cái vỏ, khó giống được cái thần; chỉ phác ra một đường nét đại khái, khó mà sống động như thật, sâu sắc thấu đáo.",
  "exList": [
   {
    "zh": "更何况冷冰冰的数据后面是一个个活生生的人，“AI匹配相亲”试图给人们精准画像，终究也只能形似，难以神似；只能画出一个大致的轮廓，难以做到栩栩如生，入木三分。",
    "py": "Gèng hékuàng lěngbīngbīng de shùjù hòumian shì yí gègè huóshēngshēng de rén, “AI pǐpèi xiāngqīn” shìtú gěi rénmen jīngzhǔn huàxiàng, zhōngjiū yě zhǐ néng xíngsì, nányǐ shénsì; zhǐ néng huàchū yí gè dàzhì de lúnkuò, nányǐ zuòdào xǔxǔ-rúshēng, rùmù-sānfēn.",
    "vn": "Huống hồ phía sau những con số lạnh lùng là từng con người bằng xương bằng thịt; “xem mắt ghép đôi bằng AI” cố vẽ chân dung chính xác cho con người, rốt cuộc cũng chỉ giống được cái vỏ, khó giống được cái thần; chỉ phác ra một đường nét đại khái, khó mà sống động như thật, sâu sắc thấu đáo."
   },
   {
    "zh": "雾太大了，只能看见远处高楼模糊的轮廓。",
    "py": "Wù tài dà le, zhǐ néng kànjiàn yuǎnchù gāolóu móhu de lúnkuò.",
    "vn": "Sương mù dày quá, chỉ nhìn thấy đường nét mờ mờ của những toà nhà cao ở xa."
   },
   {
    "zh": "经过几次讨论，新课程的设计已经有了一个初步的轮廓。",
    "py": "Jīngguò jǐ cì tǎolùn, xīn kèchéng de shèjì yǐjīng yǒu le yí gè chūbù de lúnkuò.",
    "vn": "Sau mấy lần thảo luận, thiết kế khoá học mới đã có hình hài bước đầu."
   }
  ],
  "colloFull": [
   {
    "zh": "大致的轮廓",
    "py": "Dàzhì de lúnkuò",
    "vn": "đường nét đại khái"
   },
   {
    "zh": "脸部轮廓",
    "py": "Liǎnbù lúnkuò",
    "vn": "đường nét khuôn mặt"
   },
   {
    "zh": "画出轮廓",
    "py": "Huàchū lúnkuò",
    "vn": "phác ra đường viền"
   },
   {
    "zh": "轮廓清晰",
    "py": "Lúnkuò qīngxī",
    "vn": "đường nét rõ ràng"
   },
   {
    "zh": "初步的轮廓",
    "py": "Chūbù de lúnkuò",
    "vn": "hình hài bước đầu"
   }
  ],
  "patterns": [
   {
    "s": "画出 / 勾勒出 + ……的轮廓",
    "m": "phác ra đường nét của …"
   },
   {
    "s": "……有了（一个）轮廓",
    "m": "… đã có hình hài"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Học vẽ người, trước tiên phải phác đường viền.",
    "answer": "学画人物，要先画出轮廓。",
    "answerPy": "Xué huà rénwù, yào xiān huàchū lúnkuò.",
    "note": "先画出轮廓 = phác đường viền trước.",
    "pair": "画出轮廓"
   },
   {
    "promptLang": "vi",
    "prompt": "Hoàng hôn buông xuống, đường nét của dãy núi xa dần mờ đi.",
    "answer": "夕阳西下，远山的轮廓渐渐模糊了。",
    "answerPy": "Xīyáng xīxià, yuǎn shān de lúnkuò jiànjiàn móhu le.",
    "note": "轮廓 + 模糊.",
    "pair": "轮廓模糊"
   }
  ]
 },
 {
  "n": 41,
  "zh": "严峻",
  "py": "yánjùn",
  "pos": "Tính từ",
  "vn": "nghiêm trọng, khắc nghiệt, gay go",
  "hv": "nghiêm tuấn",
  "em": "⛰️",
  "lesson": 1,
  "explain": [
   "Nghiêm khắc; nghiêm trọng (严厉；严重): 严峻的考验 (thử thách khắc nghiệt), 形势严峻 (tình hình gay go).",
   "Dùng cho thử thách, tình hình, thách thức; cũng tả vẻ mặt, ánh mắt nghiêm nghị (严峻的神情). Phân biệt (趁热打铁 二1): 严厉 (nghiêm khắc — dùng cho người, thái độ phê bình), 严格 (chặt chẽ — yêu cầu, quản lý), 严肃 (nghiêm túc — không khí, thái độ), 严峻 (khắc nghiệt — thử thách, hoàn cảnh)."
  ],
  "usage": "Theo sách: 严峻的考验, 形势严峻; 词语搭配: 严峻挑战, 形势严峻, 严峻神情, 严峻目光.",
  "collo": [
   "严峻挑战",
   "形势严峻",
   "严峻的神情",
   "严峻的目光"
  ],
  "ex_zh": "看似事半功倍的“AI匹配相亲”，难免要接受线下相处的严峻考验。",
  "ex_py": "Kànsì shìbàn-gōngbèi de “AI pǐpèi xiāngqīn”, nánmiǎn yào jiēshòu xiànxià xiāngchǔ de yánjùn kǎoyàn.",
  "ex_vn": "“Xem mắt ghép đôi bằng AI” tưởng như làm ít được nhiều, nhưng khó tránh khỏi phải chịu thử thách khắc nghiệt khi gặp gỡ, chung sống ngoài đời thực.",
  "exList": [
   {
    "zh": "看似事半功倍的“AI匹配相亲”，难免要接受线下相处的严峻考验。",
    "py": "Kànsì shìbàn-gōngbèi de “AI pǐpèi xiāngqīn”, nánmiǎn yào jiēshòu xiànxià xiāngchǔ de yánjùn kǎoyàn.",
    "vn": "“Xem mắt ghép đôi bằng AI” tưởng như làm ít được nhiều, nhưng khó tránh khỏi phải chịu thử thách khắc nghiệt khi gặp gỡ, chung sống ngoài đời thực."
   },
   {
    "zh": "本届奥运会，首轮比赛就与强手美国队相遇，中国女排面临严峻的考验。",
    "py": "Běn jiè Àoyùnhuì, shǒulún bǐsài jiù yǔ qiángshǒu Měiguó duì xiāngyù, Zhōngguó nǚpái miànlín yánjùn de kǎoyàn.",
    "vn": "Ở kỳ Olympic này, ngay trận đầu đã gặp đối thủ mạnh là đội Mỹ, đội bóng chuyền nữ Trung Quốc đứng trước thử thách khắc nghiệt."
   },
   {
    "zh": "新冠疫情在全球蔓延，各国的防疫形势都十分严峻。",
    "py": "Xīnguān yìqíng zài quánqiú mànyán, gè guó de fángyì xíngshì dōu shífēn yánjùn.",
    "vn": "Dịch COVID-19 lan rộng toàn cầu, tình hình phòng dịch ở các nước đều vô cùng gay go."
   }
  ],
  "colloFull": [
   {
    "zh": "严峻挑战",
    "py": "Yánjùn tiǎozhàn",
    "vn": "thách thức nghiêm trọng"
   },
   {
    "zh": "形势严峻",
    "py": "Xíngshì yánjùn",
    "vn": "tình hình gay go"
   },
   {
    "zh": "严峻的神情",
    "py": "Yánjùn de shénqíng",
    "vn": "vẻ mặt nghiêm nghị"
   },
   {
    "zh": "严峻的目光",
    "py": "Yánjùn de mùguāng",
    "vn": "ánh mắt nghiêm khắc"
   },
   {
    "zh": "严峻的考验",
    "py": "Yánjùn de kǎoyàn",
    "vn": "thử thách khắc nghiệt"
   }
  ],
  "patterns": [
   {
    "s": "面临 + 严峻的考验 / 挑战",
    "m": "đứng trước thử thách / thách thức khắc nghiệt"
   },
   {
    "s": "形势 + 严峻",
    "m": "tình hình gay go"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Biến đổi khí hậu đang đặt ra thách thức nghiêm trọng cho nông nghiệp đồng bằng sông Cửu Long.",
    "answer": "气候变化正给湄公河三角洲的农业带来严峻的挑战。",
    "answerPy": "Qìhòu biànhuà zhèng gěi Méigōng Hé sānjiǎozhōu de nóngyè dàilái yánjùn de tiǎozhàn.",
    "note": "给……带来严峻的挑战.",
    "pair": "严峻的挑战"
   },
   {
    "promptLang": "vi",
    "prompt": "Thầy hiệu trưởng nhìn chúng tôi bằng ánh mắt nghiêm nghị, cả lớp lập tức im phăng phắc.",
    "answer": "校长用严峻的目光看着我们，全班立刻安静下来。",
    "answerPy": "Xiàozhǎng yòng yánjùn de mùguāng kàn zhe wǒmen, quán bān lìkè ānjìng xiàlai.",
    "note": "严峻的目光 = ánh mắt nghiêm nghị.",
    "pair": "严峻的目光"
   }
  ]
 },
 {
  "n": 42,
  "zh": "看似",
  "py": "kànsì",
  "pos": "Động từ",
  "vn": "trông như, tưởng như, bề ngoài có vẻ",
  "hv": "khán tự",
  "em": "🫥",
  "lesson": 1,
  "explain": [
   "Nhìn bề ngoài thì giống như (从表面看着好像): 这件事看似容易，做起来难 (việc này trông thì dễ, làm mới khó).",
   "Hàm ý “bề ngoài là vậy, thực chất không phải” — vế sau thường có 其实 / 实际上 / 却 / 但. Văn viết hơn 看起来. Xem thêm phần ngữ pháp."
  ],
  "usage": "Theo sách: 这件事看似容易，做起来难. Hay gặp: 看似……，其实 / 实际上……; 看似 + adj + 的 + N.",
  "collo": [
   "看似容易",
   "看似简单",
   "看似平常",
   "看似无关"
  ],
  "ex_zh": "看似事半功倍的“AI匹配相亲”，难免要接受线下相处的严峻考验。",
  "ex_py": "Kànsì shìbàn-gōngbèi de “AI pǐpèi xiāngqīn”, nánmiǎn yào jiēshòu xiànxià xiāngchǔ de yánjùn kǎoyàn.",
  "ex_vn": "“Xem mắt ghép đôi bằng AI” tưởng như làm ít được nhiều, nhưng khó tránh khỏi phải chịu thử thách khắc nghiệt khi gặp gỡ, chung sống ngoài đời thực.",
  "exList": [
   {
    "zh": "看似事半功倍的“AI匹配相亲”，难免要接受线下相处的严峻考验。",
    "py": "Kànsì shìbàn-gōngbèi de “AI pǐpèi xiāngqīn”, nánmiǎn yào jiēshòu xiànxià xiāngchǔ de yánjùn kǎoyàn.",
    "vn": "“Xem mắt ghép đôi bằng AI” tưởng như làm ít được nhiều, nhưng khó tránh khỏi phải chịu thử thách khắc nghiệt khi gặp gỡ, chung sống ngoài đời thực."
   },
   {
    "zh": "这件事看似容易，做起来难。",
    "py": "Zhè jiàn shì kànsì róngyì, zuò qǐlai nán.",
    "vn": "Việc này trông thì dễ, làm mới thấy khó."
   },
   {
    "zh": "他的成功看似偶然，实际上是十年努力的结果。",
    "py": "Tā de chénggōng kànsì ǒurán, shíjìshang shì shí nián nǔlì de jiéguǒ.",
    "vn": "Thành công của anh ấy tưởng như ngẫu nhiên, thực ra là kết quả của mười năm nỗ lực."
   }
  ],
  "colloFull": [
   {
    "zh": "看似容易",
    "py": "Kànsì róngyì",
    "vn": "trông thì dễ"
   },
   {
    "zh": "看似简单",
    "py": "Kànsì jiǎndān",
    "vn": "tưởng như đơn giản"
   },
   {
    "zh": "看似平常",
    "py": "Kànsì píngcháng",
    "vn": "trông bình thường"
   },
   {
    "zh": "看似无关",
    "py": "Kànsì wúguān",
    "vn": "tưởng như không liên quan"
   },
   {
    "zh": "看似偶然",
    "py": "Kànsì ǒurán",
    "vn": "tưởng như ngẫu nhiên"
   }
  ],
  "patterns": [
   {
    "s": "看似 A，其实 / 实际上 B",
    "m": "trông như A, thực ra B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Câu hỏi này trông đơn giản, thực ra rất khó trả lời.",
    "answer": "这个问题看似简单，其实很难回答。",
    "answerPy": "Zhège wèntí kànsì jiǎndān, qíshí hěn nán huídá.",
    "note": "看似……，其实…….",
    "pair": "看似……其实……"
   },
   {
    "promptLang": "vi",
    "prompt": "Một lựa chọn tưởng như bình thường, có thể thay đổi cả cuộc đời bạn.",
    "answer": "一个看似平常的选择，可能改变你的一生。",
    "answerPy": "Yí gè kànsì píngcháng de xuǎnzé, kěnéng gǎibiàn nǐ de yìshēng.",
    "note": "看似 + adj + 的 + N.",
    "pair": "看似平常的"
   }
  ]
 },
 {
  "n": 43,
  "zh": "打包票",
  "py": "dǎ bāopiào",
  "pos": "Động từ",
  "vn": "cam đoan, đảm bảo chắc chắn",
  "hv": "đả bao phiếu",
  "em": "🤞",
  "lesson": 1,
  "explain": [
   "Khi ước tính sự việc có nắm chắc tuyệt đối thì nói có thể “đánh phiếu bảo đảm” (估计事情有绝对的把握时，说可以打包票). 包票 = 保票, tên cũ của giấy bảo đảm.",
   "Khẩu ngữ, là cụm động – tân (打了包票, 打不了包票). Đối tượng dùng 给 / 为: 给你打包票. Tiếng Việt: “dám cam đoan, vỗ ngực bảo đảm”. Xem thêm phần thành ngữ."
  ],
  "usage": "Hay gặp: 我敢打包票, 给……打包票, 为……打包票, 不敢打包票, 打不了包票. (từ mở rộng *)",
  "collo": [
   "我敢打包票",
   "给你打包票",
   "不敢打包票",
   "打不了包票"
  ],
  "ex_zh": "大数据只是提供了一个机会，一种可能。无法为爱情婚姻“打包票”，开“质保卡”。",
  "ex_py": "Dà shùjù zhǐshì tígōng le yí gè jīhuì, yì zhǒng kěnéng. Wúfǎ wèi àiqíng hūnyīn “dǎ bāopiào”, kāi “zhìbǎokǎ”.",
  "ex_vn": "Dữ liệu lớn chỉ đem lại một cơ hội, một khả năng. Nó không thể “cam đoan” cho tình yêu, hôn nhân, cũng không thể “xuất phiếu bảo hành” cho chúng.",
  "exList": [
   {
    "zh": "大数据只是提供了一个机会，一种可能。无法为爱情婚姻“打包票”，开“质保卡”。",
    "py": "Dà shùjù zhǐshì tígōng le yí gè jīhuì, yì zhǒng kěnéng. Wúfǎ wèi àiqíng hūnyīn “dǎ bāopiào”, kāi “zhìbǎokǎ”.",
    "vn": "Dữ liệu lớn chỉ đem lại một cơ hội, một khả năng. Nó không thể “cam đoan” cho tình yêu, hôn nhân, cũng không thể “xuất phiếu bảo hành” cho chúng."
   },
   {
    "zh": "这次比赛我们队能不能赢，谁也不敢打包票。",
    "py": "Zhè cì bǐsài wǒmen duì néng bu néng yíng, shuí yě bù gǎn dǎ bāopiào.",
    "vn": "Trận đấu lần này đội ta có thắng hay không, chẳng ai dám cam đoan."
   },
   {
    "zh": "他拍着胸脯打包票，说这批货下周一定能到。",
    "py": "Tā pāi zhe xiōng pú dǎ bāopiào, shuō zhè pī huò xià zhōu yídìng néng dào.",
    "vn": "Anh ta vỗ ngực cam đoan, nói lô hàng này tuần sau nhất định tới nơi."
   }
  ],
  "colloFull": [
   {
    "zh": "我敢打包票",
    "py": "Wǒ gǎn dǎ bāopiào",
    "vn": "tôi dám cam đoan"
   },
   {
    "zh": "给你打包票",
    "py": "Gěi nǐ dǎ bāopiào",
    "vn": "cam đoan với bạn"
   },
   {
    "zh": "不敢打包票",
    "py": "Bù gǎn dǎ bāopiào",
    "vn": "không dám cam đoan"
   },
   {
    "zh": "打不了包票",
    "py": "Dǎ bu liǎo bāopiào",
    "vn": "không thể cam đoan"
   },
   {
    "zh": "拍胸脯打包票",
    "py": "Pāi xiōng pú dǎ bāopiào",
    "vn": "vỗ ngực cam đoan"
   }
  ],
  "patterns": [
   {
    "s": "（我）敢打包票，……",
    "m": "tôi dám cam đoan …"
   },
   {
    "s": "给 / 为 + 人 / việc + 打包票",
    "m": "cam đoan cho …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cô ấy nhất định sẽ đến, tôi dám cam đoan.",
    "answer": "她一定会来的，我敢打包票。",
    "answerPy": "Tā yídìng huì lái de, wǒ gǎn dǎ bāopiào.",
    "note": "Điều cam đoan trước, 我敢打包票 sau.",
    "pair": "我敢打包票"
   },
   {
    "promptLang": "vi",
    "prompt": "Bác sĩ nói phẫu thuật có rủi ro, ông ấy không dám cam đoan trăm phần trăm.",
    "answer": "医生说手术有风险，他不敢百分之百打包票。",
    "answerPy": "Yīshēng shuō shǒushù yǒu fēngxiǎn, tā bù gǎn bǎifēnzhī bǎi dǎ bāopiào.",
    "note": "不敢 + 百分之百 + 打包票.",
    "pair": "不敢打包票"
   }
  ]
 },
 {
  "n": 44,
  "zh": "质保卡",
  "py": "zhìbǎokǎ",
  "pos": "Danh từ",
  "vn": "phiếu bảo hành",
  "hv": "chất bảo tạp",
  "em": "🧾",
  "lesson": 1,
  "explain": [
   "Giấy tờ chứng minh bảo đảm chất lượng sản phẩm (产品质量保证的证明文件). 质保 = 质量保证 (bảo đảm chất lượng), 卡 = thẻ, phiếu.",
   "Đời sống: mua điện thoại, tủ lạnh thường kèm 质保卡 / 保修卡. Bài khoá dùng ví von: dữ liệu lớn không thể “xuất phiếu bảo hành” (开质保卡) cho hôn nhân — đặt cạnh 打包票 cho cùng ý."
  ],
  "usage": "Hay gặp: 开质保卡, 凭质保卡维修, 质保期 (thời hạn bảo hành), 保修卡. (từ mở rộng *)",
  "collo": [
   "开质保卡",
   "凭质保卡",
   "质保期",
   "保修卡"
  ],
  "ex_zh": "大数据只是提供了一个机会，一种可能。无法为爱情婚姻“打包票”，开“质保卡”。",
  "ex_py": "Dà shùjù zhǐshì tígōng le yí gè jīhuì, yì zhǒng kěnéng. Wúfǎ wèi àiqíng hūnyīn “dǎ bāopiào”, kāi “zhìbǎokǎ”.",
  "ex_vn": "Dữ liệu lớn chỉ đem lại một cơ hội, một khả năng. Nó không thể “cam đoan” cho tình yêu, hôn nhân, cũng không thể “xuất phiếu bảo hành” cho chúng.",
  "exList": [
   {
    "zh": "大数据只是提供了一个机会，一种可能。无法为爱情婚姻“打包票”，开“质保卡”。",
    "py": "Dà shùjù zhǐshì tígōng le yí gè jīhuì, yì zhǒng kěnéng. Wúfǎ wèi àiqíng hūnyīn “dǎ bāopiào”, kāi “zhìbǎokǎ”.",
    "vn": "Dữ liệu lớn chỉ đem lại một cơ hội, một khả năng. Nó không thể “cam đoan” cho tình yêu, hôn nhân, cũng không thể “xuất phiếu bảo hành” cho chúng."
   },
   {
    "zh": "买空调的时候，一定要让商家把质保卡填好。",
    "py": "Mǎi kōngtiáo de shíhou, yídìng yào ràng shāngjiā bǎ zhìbǎokǎ tiánhǎo.",
    "vn": "Khi mua điều hoà nhất định phải bảo cửa hàng điền đầy đủ phiếu bảo hành."
   },
   {
    "zh": "手机坏了，凭质保卡可以免费维修一年。",
    "py": "Shǒujī huài le, píng zhìbǎokǎ kěyǐ miǎnfèi wéixiū yì nián.",
    "vn": "Điện thoại hỏng thì dựa vào phiếu bảo hành có thể sửa miễn phí trong một năm."
   }
  ],
  "colloFull": [
   {
    "zh": "开质保卡",
    "py": "Kāi zhìbǎokǎ",
    "vn": "xuất phiếu bảo hành"
   },
   {
    "zh": "凭质保卡",
    "py": "Píng zhìbǎokǎ",
    "vn": "dựa vào phiếu bảo hành"
   },
   {
    "zh": "质保期",
    "py": "Zhìbǎoqī",
    "vn": "thời hạn bảo hành"
   },
   {
    "zh": "保修卡",
    "py": "Bǎoxiūkǎ",
    "vn": "thẻ bảo hành"
   },
   {
    "zh": "丢了质保卡",
    "py": "Diū le zhìbǎokǎ",
    "vn": "mất phiếu bảo hành"
   }
  ],
  "patterns": [
   {
    "s": "凭质保卡 + V（维修 / 退换）",
    "m": "dựa vào phiếu bảo hành để sửa / đổi trả"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đừng vứt phiếu bảo hành, sau này sửa chữa còn cần đến.",
    "answer": "别把质保卡扔了，以后维修还用得着。",
    "answerPy": "Bié bǎ zhìbǎokǎ rēng le, yǐhòu wéixiū hái yòng de zhe.",
    "note": "用得着 = còn cần đến.",
    "pair": "质保卡"
   },
   {
    "promptLang": "vi",
    "prompt": "Tình cảm không phải món hàng, không ai có thể xuất phiếu bảo hành cho nó.",
    "answer": "感情不是商品，谁也不能给它开质保卡。",
    "answerPy": "Gǎnqíng bú shì shāngpǐn, shuí yě bù néng gěi tā kāi zhìbǎokǎ.",
    "note": "Ví von như bài khoá.",
    "pair": "开质保卡"
   }
  ]
 },
 {
  "n": 45,
  "zh": "诚心",
  "py": "chéngxīn",
  "pos": "Tính từ",
  "vn": "thành tâm, thật lòng",
  "hv": "thành tâm",
  "em": "🙏",
  "lesson": 1,
  "explain": [
   "Thật lòng thật dạ; chân thành (真心诚意；真诚). Bài khoá: 美满的婚姻需要诚心地经营 — hôn nhân hạnh phúc cần được vun đắp bằng cả tấm lòng thành.",
   "Hán Việt “thành tâm” trùng tiếng Việt. Vừa là tính từ (很诚心), vừa là danh từ (一片诚心 = một tấm lòng thành). Hay làm trạng ngữ: 诚心（地）+ V: 诚心诚意 là dạng nhấn mạnh."
  ],
  "usage": "Hay gặp: 诚心地 + V, 诚心诚意, 一片诚心, 诚心道歉, 诚心想…… . (từ mở rộng *)",
  "collo": [
   "诚心地经营",
   "诚心诚意",
   "一片诚心",
   "诚心道歉"
  ],
  "ex_zh": "美好的情感需要真情的付出，美满的婚姻需要诚心地经营。",
  "ex_py": "Měihǎo de qínggǎn xūyào zhēnqíng de fùchū, měimǎn de hūnyīn xūyào chéngxīn de jīngyíng.",
  "ex_vn": "Tình cảm đẹp cần sự cho đi bằng chân tình, hôn nhân hạnh phúc cần được vun đắp bằng cả tấm lòng thành.",
  "exList": [
   {
    "zh": "美好的情感需要真情的付出，美满的婚姻需要诚心地经营。",
    "py": "Měihǎo de qínggǎn xūyào zhēnqíng de fùchū, měimǎn de hūnyīn xūyào chéngxīn de jīngyíng.",
    "vn": "Tình cảm đẹp cần sự cho đi bằng chân tình, hôn nhân hạnh phúc cần được vun đắp bằng cả tấm lòng thành."
   },
   {
    "zh": "他是诚心向你道歉的，你就原谅他吧。",
    "py": "Tā shì chéngxīn xiàng nǐ dàoqiàn de, nǐ jiù yuánliàng tā ba.",
    "vn": "Anh ấy thật lòng xin lỗi cậu đấy, cậu tha thứ cho anh ấy đi."
   },
   {
    "zh": "只要你诚心想学，我一定把手艺全部教给你。",
    "py": "Zhǐyào nǐ chéngxīn xiǎng xué, wǒ yídìng bǎ shǒuyì quánbù jiào gěi nǐ.",
    "vn": "Chỉ cần cậu thật lòng muốn học, tôi nhất định truyền hết tay nghề cho cậu."
   }
  ],
  "colloFull": [
   {
    "zh": "诚心地经营",
    "py": "Chéngxīn de jīngyíng",
    "vn": "thành tâm vun đắp"
   },
   {
    "zh": "诚心诚意",
    "py": "Chéngxīn chéngyì",
    "vn": "thật lòng thật dạ"
   },
   {
    "zh": "一片诚心",
    "py": "Yí piàn chéngxīn",
    "vn": "một tấm lòng thành"
   },
   {
    "zh": "诚心道歉",
    "py": "Chéngxīn dàoqiàn",
    "vn": "thành tâm xin lỗi"
   },
   {
    "zh": "诚心求教",
    "py": "Chéngxīn qiújiào",
    "vn": "thành tâm xin chỉ bảo"
   }
  ],
  "patterns": [
   {
    "s": "诚心（地）+ V",
    "m": "thành tâm làm gì"
   },
   {
    "s": "诚心诚意地 + V",
    "m": "thật lòng thật dạ làm gì"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tôi thật lòng mời bạn đến nhà ăn Tết.",
    "answer": "我诚心诚意地请你来我家过年。",
    "answerPy": "Wǒ chéngxīn chéngyì de qǐng nǐ lái wǒ jiā guònián.",
    "note": "诚心诚意地 + V.",
    "pair": "诚心诚意"
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn người khác tin mình thì phải thành tâm đối xử với họ.",
    "answer": "想让别人信任你，就要诚心待人。",
    "answerPy": "Xiǎng ràng biérén xìnrèn nǐ, jiù yào chéngxīn dàirén.",
    "note": "诚心待人 = đối xử thành tâm.",
    "pair": "诚心待人"
   }
  ]
 },
 {
  "n": 46,
  "zh": "设定",
  "py": "shèdìng",
  "pos": "Động từ",
  "vn": "cài đặt, thiết lập; đặt ra",
  "hv": "thiết định",
  "em": "⚙️",
  "lesson": 1,
  "explain": [
   "Đặt và xác định; đề ra (设置确定；拟定): 设定指标 (đặt chỉ tiêu), 设定空调自动关机时间 (cài giờ tự tắt cho điều hoà).",
   "Dùng cho máy móc (设定密码, 设定闹钟) và cho mục tiêu, quy tắc (设定目标). Hán Việt “thiết định” ít dùng; tiếng Việt: “cài đặt, thiết lập, đặt ra”. Bài khoá: 幸福的密码只有你自己可以设定."
  ],
  "usage": "Theo sách: 设定指标, 设定空调自动关机时间. Thêm: 设定密码, 设定目标, 设定闹钟.",
  "collo": [
   "设定密码",
   "设定目标",
   "设定指标",
   "设定闹钟"
  ],
  "ex_zh": "幸福的密码只有你自己可以设定，幸福号列车的方向盘永远由你掌握，愿你在茫茫人海中找到那个与你同行的人。",
  "ex_py": "Xìngfú de mìmǎ zhǐyǒu nǐ zìjǐ kěyǐ shèdìng, xìngfú hào lièchē de fāngxiàngpán yǒngyuǎn yóu nǐ zhǎngwò, yuàn nǐ zài mángmáng rénhǎi zhōng zhǎodào nàge yǔ nǐ tóngxíng de rén.",
  "ex_vn": "Mật mã của hạnh phúc chỉ mình bạn mới đặt được, vô lăng của chuyến tàu hạnh phúc mãi mãi do bạn nắm giữ; chúc bạn giữa biển người mênh mông tìm được người cùng mình đồng hành.",
  "exList": [
   {
    "zh": "幸福的密码只有你自己可以设定，幸福号列车的方向盘永远由你掌握，愿你在茫茫人海中找到那个与你同行的人。",
    "py": "Xìngfú de mìmǎ zhǐyǒu nǐ zìjǐ kěyǐ shèdìng, xìngfú hào lièchē de fāngxiàngpán yǒngyuǎn yóu nǐ zhǎngwò, yuàn nǐ zài mángmáng rénhǎi zhōng zhǎodào nàge yǔ nǐ tóngxíng de rén.",
    "vn": "Mật mã của hạnh phúc chỉ mình bạn mới đặt được, vô lăng của chuyến tàu hạnh phúc mãi mãi do bạn nắm giữ; chúc bạn giữa biển người mênh mông tìm được người cùng mình đồng hành."
   },
   {
    "zh": "睡觉前我设定了空调自动关机时间。",
    "py": "Shuìjiào qián wǒ shèdìng le kōngtiáo zìdòng guānjī shíjiān.",
    "vn": "Trước khi ngủ, tôi cài giờ tự tắt cho điều hoà."
   },
   {
    "zh": "新学期开始，每个同学都给自己设定了一个学习目标。",
    "py": "Xīn xuéqī kāishǐ, měi gè tóngxué dōu gěi zìjǐ shèdìng le yí gè xuéxí mùbiāo.",
    "vn": "Học kỳ mới bắt đầu, mỗi bạn đều tự đặt cho mình một mục tiêu học tập."
   }
  ],
  "colloFull": [
   {
    "zh": "设定密码",
    "py": "Shèdìng mìmǎ",
    "vn": "cài mật khẩu"
   },
   {
    "zh": "设定目标",
    "py": "Shèdìng mùbiāo",
    "vn": "đặt mục tiêu"
   },
   {
    "zh": "设定指标",
    "py": "Shèdìng zhǐbiāo",
    "vn": "đặt chỉ tiêu"
   },
   {
    "zh": "设定闹钟",
    "py": "Shèdìng nàozhōng",
    "vn": "đặt báo thức"
   },
   {
    "zh": "重新设定",
    "py": "Chóngxīn shèdìng",
    "vn": "cài đặt lại"
   }
  ],
  "patterns": [
   {
    "s": "给……设定 + 目标 / 密码 / 时间",
    "m": "đặt … cho …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bạn nên đặt một mật khẩu phức tạp hơn cho tài khoản.",
    "answer": "你应该给账号设定一个更复杂的密码。",
    "answerPy": "Nǐ yīnggāi gěi zhànghào shèdìng yí gè gèng fùzá de mìmǎ.",
    "note": "给 + 账号 + 设定 + 密码.",
    "pair": "设定密码"
   },
   {
    "promptLang": "vi",
    "prompt": "Mục tiêu đặt ra quá cao ngược lại dễ khiến người ta nản lòng.",
    "answer": "目标设定得太高，反倒容易让人灰心。",
    "answerPy": "Mùbiāo shèdìng de tài gāo, fǎndào róngyì ràng rén huīxīn.",
    "note": "Ôn 反倒 (顶石 Bài 1).",
    "pair": "设定得太高"
   }
  ]
 },
 {
  "n": 47,
  "zh": "方向盘",
  "py": "fāngxiàngpán",
  "pos": "Danh từ",
  "vn": "vô lăng, bánh lái",
  "hv": "phương hướng bàn",
  "em": "🚗",
  "lesson": 1,
  "explain": [
   "Bộ phận hình vòng tròn dùng để điều khiển hướng đi của ô tô, tàu thuyền… (汽车、轮船等的操纵行驶方向的轮状装置).",
   "Nghĩa bóng: quyền làm chủ, định hướng (掌握人生的方向盘 = nắm vô lăng cuộc đời). Bài khoá: 幸福号列车的方向盘永远由你掌握. Lượng từ: 一个方向盘."
  ],
  "usage": "Hay gặp: 握着方向盘, 转方向盘, 掌握方向盘, 人生的方向盘.",
  "collo": [
   "握着方向盘",
   "转方向盘",
   "掌握方向盘",
   "人生的方向盘"
  ],
  "ex_zh": "幸福的密码只有你自己可以设定，幸福号列车的方向盘永远由你掌握，愿你在茫茫人海中找到那个与你同行的人。",
  "ex_py": "Xìngfú de mìmǎ zhǐyǒu nǐ zìjǐ kěyǐ shèdìng, xìngfú hào lièchē de fāngxiàngpán yǒngyuǎn yóu nǐ zhǎngwò, yuàn nǐ zài mángmáng rénhǎi zhōng zhǎodào nàge yǔ nǐ tóngxíng de rén.",
  "ex_vn": "Mật mã của hạnh phúc chỉ mình bạn mới đặt được, vô lăng của chuyến tàu hạnh phúc mãi mãi do bạn nắm giữ; chúc bạn giữa biển người mênh mông tìm được người cùng mình đồng hành.",
  "exList": [
   {
    "zh": "幸福的密码只有你自己可以设定，幸福号列车的方向盘永远由你掌握，愿你在茫茫人海中找到那个与你同行的人。",
    "py": "Xìngfú de mìmǎ zhǐyǒu nǐ zìjǐ kěyǐ shèdìng, xìngfú hào lièchē de fāngxiàngpán yǒngyuǎn yóu nǐ zhǎngwò, yuàn nǐ zài mángmáng rénhǎi zhōng zhǎodào nàge yǔ nǐ tóngxíng de rén.",
    "vn": "Mật mã của hạnh phúc chỉ mình bạn mới đặt được, vô lăng của chuyến tàu hạnh phúc mãi mãi do bạn nắm giữ; chúc bạn giữa biển người mênh mông tìm được người cùng mình đồng hành."
   },
   {
    "zh": "开车时要双手握着方向盘，不能看手机。",
    "py": "Kāichē shí yào shuāngshǒu wò zhe fāngxiàngpán, bù néng kàn shǒujī.",
    "vn": "Khi lái xe phải cầm vô lăng bằng hai tay, không được xem điện thoại."
   },
   {
    "zh": "人生的方向盘要握在自己手里，别让别人替你决定。",
    "py": "Rénshēng de fāngxiàngpán yào wò zài zìjǐ shǒu lǐ, bié ràng biérén tì nǐ juédìng.",
    "vn": "Vô lăng cuộc đời phải nằm trong tay mình, đừng để người khác quyết định thay bạn."
   }
  ],
  "colloFull": [
   {
    "zh": "握着方向盘",
    "py": "Wò zhe fāngxiàngpán",
    "vn": "cầm vô lăng"
   },
   {
    "zh": "转方向盘",
    "py": "Zhuǎn fāngxiàngpán",
    "vn": "xoay vô lăng"
   },
   {
    "zh": "掌握方向盘",
    "py": "Zhǎngwò fāngxiàngpán",
    "vn": "nắm vô lăng"
   },
   {
    "zh": "人生的方向盘",
    "py": "Rénshēng de fāngxiàngpán",
    "vn": "vô lăng cuộc đời"
   },
   {
    "zh": "方向盘失灵",
    "py": "Fāngxiàngpán shīlíng",
    "vn": "vô lăng mất lái"
   }
  ],
  "patterns": [
   {
    "s": "握（着）/ 掌握 + 方向盘",
    "m": "cầm / nắm vô lăng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lần đầu cầm vô lăng, tay tôi run cả lên.",
    "answer": "第一次握方向盘，我的手都在发抖。",
    "answerPy": "Dì yí cì wò fāngxiàngpán, wǒ de shǒu dōu zài fādǒu.",
    "note": "握方向盘 = cầm lái.",
    "pair": "握方向盘"
   },
   {
    "promptLang": "vi",
    "prompt": "Chiếc xe này vô lăng nằm bên phải, mới lái tôi không quen lắm.",
    "answer": "这辆车的方向盘在右边，刚开的时候我不太习惯。",
    "answerPy": "Zhè liàng chē de fāngxiàngpán zài yòubian, gāng kāi de shíhou wǒ bú tài xíguàn.",
    "note": "Xe tay lái nghịch.",
    "pair": "方向盘"
   }
  ]
 }
];

var dialogData = [
 {
  "scene": "课文3 · 算法时代：谁是你的菜？ · Nguồn: 张田勘《基因相亲，AI让男女一见钟情》, 《中国新闻周刊》 2019年8月7日 (sách có chỉnh sửa)",
  "preQuiz": [
   {
    "q": "文章认为，在当今社会，哪些方式都有可能开启一段感情？",
    "opts": [
     "偶遇、刻意安排、微信“摇一摇”",
     "只有父母介绍",
     "只有AI匹配"
    ],
    "ans": 0
   },
   {
    "q": "对于奔着婚姻目标去的双方来说，这些交往方式有什么问题？",
    "opts": [
     "太浪费钱",
     "太花时间",
     "多多少少显得有些盲目"
    ],
    "ans": 2
   },
   {
    "q": "DNA相亲起初的原理是什么？",
    "opts": [
     "确定双方组织相容性抗原的匹配度",
     "比较双方的收入",
     "分析双方的照片"
    ],
    "ans": 0
   },
   {
    "q": "如果双方的抗原差异性大，结果会怎样？",
    "opts": [
     "两个人“不来电”",
     "两性之间吸引力强，即“有眼缘”",
     "两个人不能结婚"
    ],
    "ans": 1
   },
   {
    "q": "AI婚恋软件还会调查哪些双方不便当面提出的问题？",
    "opts": [
     "天气和交通",
     "喜欢看什么电影",
     "金钱观、消费观、是否有生育意愿"
    ],
    "ans": 2
   },
   {
    "q": "日本爱媛县在集体相亲中引入AI以后，结果怎么样？",
    "opts": [
     "相亲成功率提高了16%",
     "相亲成功率下降了16%",
     "参加的人少了"
    ],
    "ans": 0
   },
   {
    "q": "作者认为技术辅助手段的作用怎么样？",
    "opts": [
     "能决定婚姻的成败",
     "再大也只能“师傅领进门”",
     "完全没有作用"
    ],
    "ans": 1
   },
   {
    "q": "为什么即便长时间考察了对方，婚姻也可能失败？",
    "opts": [
     "因为没有使用AI",
     "因为双方收入不同",
     "因为可能不了解对方的心灵深处和原生家庭的影响"
    ],
    "ans": 2
   },
   {
    "q": "作者认为“AI匹配相亲”给人画像，结果会怎样？",
    "opts": [
     "只能形似，难以神似",
     "栩栩如生，入木三分",
     "完全准确"
    ],
    "ans": 0
   },
   {
    "q": "“AI匹配相亲”看似事半功倍，却难免要接受什么考验？",
    "opts": [
     "考试的考验",
     "线下相处的严峻考验",
     "父母的考验"
    ],
    "ans": 1
   },
   {
    "q": "作者认为大数据能为爱情婚姻做什么？",
    "opts": [
     "打包票",
     "开质保卡",
     "只是提供一个机会，一种可能"
    ],
    "ans": 2
   },
   {
    "q": "作者认为美满的婚姻需要什么？",
    "opts": [
     "诚心地经营",
     "精准的数据",
     "门当户对的条件"
    ],
    "ans": 0
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "在科技日益进步，人际交往日趋便利的当今社会，无论是偶遇，还是刻意安排，甚至是微信上的“摇一摇”，都有可能开启一段感情。",
    "py": "Zài kējì rìyì jìnbù, rénjì jiāowǎng rìqū biànlì de dāngjīn shèhuì, wúlùn shì ǒuyù, háishi kèyì ānpái, shènzhì shì Wēixìn shàng de “yáo yi yáo”, dōu yǒu kěnéng kāiqǐ yí duàn gǎnqíng.",
    "vn": "Trong xã hội ngày nay, khi khoa học kỹ thuật ngày một tiến bộ và giao tiếp giữa người với người ngày càng thuận tiện, dù là tình cờ gặp gỡ hay có sắp đặt, thậm chí là tính năng “lắc một cái” trên WeChat, đều có thể mở ra một mối tình."
   },
   {
    "sp": 0,
    "zh": "但是，这些交往的打开方式对于奔着婚姻目标去的双方来说，多多少少显得有些盲目。",
    "py": "Dànshì, zhèxiē jiāowǎng de dǎkāi fāngshì duìyú bèn zhe hūnyīn mùbiāo qù de shuāngfāng láishuō, duōduōshǎoshǎo xiǎnde yǒuxiē mángmù.",
    "vn": "Thế nhưng, với hai người đang nhắm tới mục tiêu hôn nhân, những cách làm quen này ít nhiều có vẻ hơi mù quáng."
   },
   {
    "sp": 0,
    "zh": "由此导致浪漫的开始却无法带来理想的结局，于是AI（人工智能）的介入便应运而生。",
    "py": "Yóucǐ dǎozhì làngmàn de kāishǐ què wúfǎ dàilái lǐxiǎng de jiéjú, yúshì AI (réngōng zhìnéng) de jièrù biàn yìngyùn ér shēng.",
    "vn": "Vì thế, khởi đầu lãng mạn lại không đem đến một kết cục lý tưởng, và thế là sự can thiệp của AI (trí tuệ nhân tạo) ra đời đáp ứng nhu cầu ấy."
   },
   {
    "sp": 0,
    "zh": "借助AI的DNA相亲出现已有时日，起初的原理是确定双方组织相容性抗原的匹配度，如果这种抗原差异性大，两性之间吸引力就强，即所谓“有眼缘”；反之则弱，俗称“不来电”。",
    "py": "Jièzhù AI de DNA xiāngqīn chūxiàn yǐ yǒu shírì, qǐchū de yuánlǐ shì quèdìng shuāngfāng zǔzhī xiāngróngxìng kàngyuán de pǐpèidù, rúguǒ zhè zhǒng kàngyuán chāyìxìng dà, liǎngxìng zhījiān xīyǐnlì jiù qiáng, jí suǒwèi “yǒu yǎnyuán”; fǎnzhī zé ruò, súchēng “bù láidiàn”.",
    "vn": "Xem mắt bằng DNA nhờ AI đã xuất hiện khá lâu; nguyên lý ban đầu là xác định độ phù hợp của kháng nguyên tương hợp mô giữa hai người: nếu khác biệt kháng nguyên lớn thì sức hút giữa hai giới mạnh, tức cái gọi là “hợp nhãn”; ngược lại thì yếu, dân gian gọi là “không có điện”."
   },
   {
    "sp": 0,
    "zh": "依靠技术手段，相关软件可以通过事先设计并提取的问题对双方的信息进行一番全方位的交互梳理，涉及价值观、性格、兴趣爱好、受教育程度、经济条件，家庭背景等社会性的因素。",
    "py": "Yīkào jìshù shǒuduàn, xiāngguān ruǎnjiàn kěyǐ tōngguò shìxiān shèjì bìng tíqǔ de wèntí duì shuāngfāng de xìnxī jìnxíng yì fān quánfāngwèi de jiāohù shūlǐ, shèjí jiàzhíguān, xìnggé, xìngqù àihào, shòu jiàoyù chéngdù, jīngjì tiáojiàn, jiātíng bèijǐng děng shèhuìxìng de yīnsù.",
    "vn": "Dựa vào phương tiện kỹ thuật, các phần mềm liên quan có thể thông qua những câu hỏi được thiết kế và chắt lọc từ trước để sắp xếp, đối chiếu qua lại thông tin của hai bên một cách toàn diện, liên quan đến các yếu tố xã hội như giá trị quan, tính cách, sở thích, trình độ học vấn, điều kiện kinh tế, hoàn cảnh gia đình."
   },
   {
    "sp": 0,
    "zh": "经过分析比对以确认其匹配度，甚至还会调查一些双方交往时不便提出的问题，如金钱观、消费观，是否有生育意愿之类的，有效避免了双方当面谈论时的尴尬。",
    "py": "Jīngguò fēnxī bǐduì yǐ quèrèn qí pǐpèidù, shènzhì hái huì diàochá yìxiē shuāngfāng jiāowǎng shí búbiàn tíchū de wèntí, rú jīnqiánguān, xiāofèiguān, shìfǒu yǒu shēngyù yìyuàn zhī lèi de, yǒuxiào bìmiǎn le shuāngfāng dāngmiàn tánlùn shí de gān'gà.",
    "vn": "Qua phân tích, đối chiếu để xác nhận độ phù hợp, phần mềm thậm chí còn tìm hiểu một số vấn đề mà hai bên khó mở lời khi qua lại, như quan niệm về tiền bạc, chi tiêu, có muốn sinh con hay không…, nhờ vậy tránh được sự ngượng ngùng khi hai người bàn chuyện trực tiếp."
   },
   {
    "sp": 0,
    "zh": "不论是通过收入、职业等门槛进行筛选，还是根据人们在社交软件上的性格特征来进行匹配，抑或通过照片检测技术来精准定位兴趣爱好，AI婚恋软件能够提供的服务，或许会超出我们的想象，于是AI相亲便受到许多适婚人群的青睐。",
    "py": "Búlùn shì tōngguò shōurù, zhíyè děng ménkǎn jìnxíng shāixuǎn, háishi gēnjù rénmen zài shèjiāo ruǎnjiàn shàng de xìnggé tèzhēng lái jìnxíng pǐpèi, yìhuò tōngguò zhàopiàn jiǎncè jìshù lái jīngzhǔn dìngwèi xìngqù àihào, AI hūnliàn ruǎnjiàn nénggòu tígōng de fúwù, huòxǔ huì chāochū wǒmen de xiǎngxiàng, yúshì AI xiāngqīn biàn shòudào xǔduō shìhūn rénqún de qīnglài.",
    "vn": "Dù là sàng lọc qua “ngưỡng cửa” thu nhập, nghề nghiệp, hay ghép đôi dựa trên đặc điểm tính cách của mọi người trên mạng xã hội, hoặc là dùng công nghệ nhận diện ảnh để xác định chính xác sở thích, dịch vụ mà phần mềm hẹn hò AI có thể cung cấp có lẽ vượt xa tưởng tượng của chúng ta; thế là xem mắt bằng AI được rất nhiều người trong độ tuổi kết hôn ưa chuộng."
   },
   {
    "sp": 0,
    "zh": "日本爱媛县从2008年开始由志愿者组织单身青年男女联合约会（集体相亲），从2011年开始，他们在集体相亲活动中引入了AI技术，对每次集体相亲的人员进行筛选匹配，结果相亲成功率提高了16%。",
    "py": "Rìběn Àiyuán Xiàn cóng 2008 nián kāishǐ yóu zhìyuànzhě zǔzhī dānshēn qīngnián nánnǚ liánhé yuēhuì (jítǐ xiāngqīn), cóng 2011 nián kāishǐ, tāmen zài jítǐ xiāngqīn huódòng zhōng yǐnrù le AI jìshù, duì měi cì jítǐ xiāngqīn de rényuán jìnxíng shāixuǎn pǐpèi, jiéguǒ xiāngqīn chénggōnglǜ tígāo le 16%.",
    "vn": "Tỉnh Ehime của Nhật Bản từ năm 2008 bắt đầu có tình nguyện viên tổ chức các buổi hẹn hò chung (xem mắt tập thể) cho nam nữ thanh niên độc thân; từ năm 2011, họ đưa công nghệ AI vào các hoạt động xem mắt tập thể, sàng lọc và ghép đôi những người tham gia mỗi buổi, kết quả tỉ lệ xem mắt thành công tăng 16%."
   },
   {
    "sp": 0,
    "zh": "基于数据分析的“门当户对”真的可以成就一段美满的姻缘吗？",
    "py": "Jīyú shùjù fēnxī de “méndāng-hùduì” zhēn de kěyǐ chéngjiù yí duàn měimǎn de yīnyuán ma?",
    "vn": "Sự “môn đăng hộ đối” dựa trên phân tích dữ liệu thật sự có thể thành tựu một mối nhân duyên hạnh phúc sao?"
   },
   {
    "sp": 0,
    "zh": "毋庸讳言，技术辅助手段的作用再大，也只能局限于“师傅领进门”，而后面的恋爱“修行还要全靠个人”。",
    "py": "Wúyōng-huìyán, jìshù fǔzhù shǒuduàn de zuòyòng zài dà, yě zhǐ néng júxiàn yú “shīfu lǐng jìn mén”, ér hòumian de liàn'ài “xiūxíng hái yào quán kào gèrén”.",
    "vn": "Phải thẳng thắn mà nói, tác dụng của phương tiện kỹ thuật hỗ trợ dù lớn đến đâu cũng chỉ giới hạn ở mức “thầy dẫn vào cửa”, còn chặng đường yêu đương phía sau thì “tu hành vẫn hoàn toàn do mình”."
   },
   {
    "sp": 0,
    "zh": "即便现代男女自由恋爱的过程中长时间考察了对方，但也有可能不太了解对方的心灵深处，以及对方的原生家庭对其性格与行为的影响，因此仍有可能导致婚姻的失败。",
    "py": "Jíbiàn xiàndài nánnǚ zìyóu liàn'ài de guòchéng zhōng cháng shíjiān kǎochá le duìfāng, dàn yě yǒu kěnéng bú tài liǎojiě duìfāng de xīnlíng shēnchù, yǐjí duìfāng de yuánshēng jiātíng duì qí xìnggé yǔ xíngwéi de yǐngxiǎng, yīncǐ réng yǒu kěnéng dǎozhì hūnyīn de shībài.",
    "vn": "Cho dù nam nữ thời nay trong quá trình tự do yêu đương đã tìm hiểu đối phương trong thời gian dài, thì vẫn có thể không hiểu lắm tận sâu tâm hồn người kia, cũng như ảnh hưởng của gia đình gốc lên tính cách và hành vi của họ, vì vậy vẫn có thể dẫn tới hôn nhân thất bại."
   },
   {
    "sp": 0,
    "zh": "更何况冷冰冰的数据后面是一个个活生生的人，“AI匹配相亲”试图给人们精准画像，终究也只能形似，难以神似；只能画出一个大致的轮廓，难以做到栩栩如生，入木三分。",
    "py": "Gèng hékuàng lěngbīngbīng de shùjù hòumian shì yí gègè huóshēngshēng de rén, “AI pǐpèi xiāngqīn” shìtú gěi rénmen jīngzhǔn huàxiàng, zhōngjiū yě zhǐ néng xíngsì, nányǐ shénsì; zhǐ néng huàchū yí gè dàzhì de lúnkuò, nányǐ zuòdào xǔxǔ-rúshēng, rùmù-sānfēn.",
    "vn": "Huống hồ phía sau những con số lạnh lùng là từng con người bằng xương bằng thịt; “xem mắt ghép đôi bằng AI” cố vẽ chân dung chính xác cho con người, rốt cuộc cũng chỉ giống được cái vỏ, khó giống được cái thần; chỉ phác ra một đường nét đại khái, khó mà sống động như thật, sâu sắc thấu đáo."
   },
   {
    "sp": 0,
    "zh": "两个人从素不相识，到逐渐相知相爱，最终进入婚姻，需要人们花费更多的心思，投入更多的精力。",
    "py": "Liǎng gè rén cóng sùbù-xiāngshí, dào zhújiàn xiāngzhī xiāng'ài, zuìzhōng jìnrù hūnyīn, xūyào rénmen huāfèi gèng duō de xīnsi, tóurù gèng duō de jīnglì.",
    "vn": "Hai người từ chỗ chẳng quen biết, dần dần hiểu nhau rồi yêu nhau, cuối cùng bước vào hôn nhân — điều đó đòi hỏi người ta bỏ ra nhiều tâm tư hơn, dồn nhiều sức lực hơn."
   },
   {
    "sp": 0,
    "zh": "看似事半功倍的“AI匹配相亲”，难免要接受线下相处的严峻考验。",
    "py": "Kànsì shìbàn-gōngbèi de “AI pǐpèi xiāngqīn”, nánmiǎn yào jiēshòu xiànxià xiāngchǔ de yánjùn kǎoyàn.",
    "vn": "“Xem mắt ghép đôi bằng AI” tưởng như làm ít được nhiều, nhưng khó tránh khỏi phải chịu thử thách khắc nghiệt khi gặp gỡ, chung sống ngoài đời thực."
   },
   {
    "sp": 0,
    "zh": "大数据只是提供了一个机会，一种可能。无法为爱情婚姻“打包票”，开“质保卡”。",
    "py": "Dà shùjù zhǐshì tígōng le yí gè jīhuì, yì zhǒng kěnéng. Wúfǎ wèi àiqíng hūnyīn “dǎ bāopiào”, kāi “zhìbǎokǎ”.",
    "vn": "Dữ liệu lớn chỉ đem lại một cơ hội, một khả năng. Nó không thể “cam đoan” cho tình yêu, hôn nhân, cũng không thể “xuất phiếu bảo hành” cho chúng."
   },
   {
    "sp": 0,
    "zh": "美好的情感需要真情的付出，美满的婚姻需要诚心地经营。",
    "py": "Měihǎo de qínggǎn xūyào zhēnqíng de fùchū, měimǎn de hūnyīn xūyào chéngxīn de jīngyíng.",
    "vn": "Tình cảm đẹp cần sự cho đi bằng chân tình, hôn nhân hạnh phúc cần được vun đắp bằng cả tấm lòng thành."
   },
   {
    "sp": 0,
    "zh": "幸福的密码只有你自己可以设定，幸福号列车的方向盘永远由你掌握，愿你在茫茫人海中找到那个与你同行的人。",
    "py": "Xìngfú de mìmǎ zhǐyǒu nǐ zìjǐ kěyǐ shèdìng, xìngfú hào lièchē de fāngxiàngpán yǒngyuǎn yóu nǐ zhǎngwò, yuàn nǐ zài mángmáng rénhǎi zhōng zhǎodào nàge yǔ nǐ tóngxíng de rén.",
    "vn": "Mật mã của hạnh phúc chỉ mình bạn mới đặt được, vô lăng của chuyến tàu hạnh phúc mãi mãi do bạn nắm giữ; chúc bạn giữa biển người mênh mông tìm được người cùng mình đồng hành."
   }
  ]
 }
];

var synonymData = [
 {
  "pair": "反之 — 相反",
  "same": "Đều có nghĩa “ngược lại”, đều có thể đứng đầu vế sau để nêu trường hợp trái với vế trước. Trong khung “A thì B; ngược lại thì C”, hai từ thường thay nhau được.",
  "sameEx": {
   "zh": "平时多练习，考试就不紧张；反之／相反，就会手忙脚乱。",
   "vn": "Ngày thường luyện nhiều thì thi không căng thẳng; ngược lại thì sẽ luống cuống."
  },
  "items": [
   {
    "word": "反之 fǎnzhī",
    "points": [
     "Liên từ VĂN VIẾT (之 = điều vừa nói): chỉ dùng nối câu, nêu trường hợp ngược với điều kiện ở vế trước.",
     "Hay đi với 则 / 便 / 就; có cụm cố định 反之亦然 (ngược lại cũng vậy), 反之则 + V (rất gọn: 反之则弱).",
     "Không làm tính từ, không làm vị ngữ (两人的意见反之 ✗)."
    ],
    "ex": [
     {
      "zh": "信任是相互的，反之亦然。",
      "vn": "Lòng tin là chuyện của hai phía, và ngược lại cũng vậy."
     },
     {
      "zh": "方法得当，效果就好；反之则事倍功半。",
      "vn": "Phương pháp thích đáng thì hiệu quả tốt; ngược lại thì công nhiều hiệu quả ít."
     }
    ]
   },
   {
    "word": "相反 xiāngfǎn",
    "points": [
     "Vừa là TÍNH TỪ (trái ngược): 方向相反, 相反的意见, 与……相反 — làm vị ngữ, định ngữ được.",
     "Vừa làm từ nối đầu câu (相反，……) — khẩu ngữ và văn viết đều dùng; còn có 恰恰相反 (hoàn toàn ngược lại).",
     "Đừng nhầm với 反而 (trái lại — kết quả NGƯỢC VỚI DỰ ĐOÁN: 吃了药，病反而重了)."
    ],
    "ex": [
     {
      "zh": "两个人的性格正好相反，却成了好朋友。",
      "vn": "Tính cách hai người hoàn toàn trái ngược, vậy mà lại thành bạn thân."
     },
     {
      "zh": "机器人给出的诊断和人类医生的完全相反。",
      "vn": "Chẩn đoán robot đưa ra hoàn toàn trái ngược với của bác sĩ con người."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "他俩的看法正好＿＿，一见面就争论。",
    "options": [
     "相反",
     "反之"
    ],
    "answer": 0,
    "why": "Làm vị ngữ “trái ngược nhau” → chỉ 相反 (tính từ). 反之 chỉ là liên từ nối câu."
   },
   {
    "sentence": "尊重别人，别人才会尊重你，＿＿亦然。",
    "options": [
     "反之",
     "相反"
    ],
    "answer": 0,
    "why": "Cụm cố định 反之亦然 = ngược lại cũng vậy."
   },
   {
    "sentence": "收入高，消费能力就强；＿＿，消费能力就弱。",
    "options": [
     "反之",
     "相反"
    ],
    "answer": 0,
    "both": true,
    "why": "Khung “A thì B; ngược lại thì C” → cả hai đều được; 反之 văn viết hơn."
   },
   {
    "sentence": "这条路的方向和我们要去的地方＿＿。",
    "options": [
     "相反",
     "反之"
    ],
    "answer": 0,
    "why": "和……相反 = trái hướng với … → tính từ 相反."
   }
  ]
 },
 {
  "pair": "看似 — 好像",
  "same": "Đều có nghĩa “trông như, có vẻ như”, đều đứng trước tính từ / động từ để nói về vẻ bề ngoài. Khi nói về ấn tượng nhìn thấy, hai từ có thể thay nhau.",
  "sameEx": {
   "zh": "这道题看似／好像很简单。",
   "vn": "Bài này trông có vẻ rất đơn giản."
  },
  "items": [
   {
    "word": "看似 kànsì",
    "points": [
     "Văn viết; hàm ý RÕ: bề ngoài là vậy nhưng thực chất KHÁC — vế sau thường có 其实 / 实际上 / 却 / 难免.",
     "Hay làm định ngữ: 看似 + adj + 的 + N (看似平常的问候, 看似事半功倍的“AI匹配相亲”).",
     "Không dùng để đoán sự việc mình không nhìn thấy (他看似不在家 ✗)."
    ],
    "ex": [
     {
      "zh": "看似简单的工作，做好了也不容易。",
      "vn": "Công việc trông đơn giản, làm cho tốt cũng không dễ."
     },
     {
      "zh": "这个决定看似冒险，其实经过了周密的考虑。",
      "vn": "Quyết định này trông có vẻ mạo hiểm, thực ra đã được cân nhắc chu đáo."
     }
    ]
   },
   {
    "word": "好像 hǎoxiàng",
    "points": [
     "Khẩu ngữ, dùng rất rộng; không nhất thiết hàm ý “thực tế khác”.",
     "Có thể là PHỎNG ĐOÁN không chắc chắn: 他好像不在家 (hình như anh ấy không ở nhà).",
     "Còn dùng so sánh: 好像……一样 / 似的 (giống như …)."
    ],
    "ex": [
     {
      "zh": "外面好像下雨了，你带把伞吧。",
      "vn": "Ngoài trời hình như mưa rồi, cậu mang ô đi."
     },
     {
      "zh": "他高兴得好像个孩子一样。",
      "vn": "Anh ấy vui như một đứa trẻ."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "我＿＿在哪儿见过他，可是想不起来了。",
    "options": [
     "好像",
     "看似"
    ],
    "answer": 0,
    "why": "Phỏng đoán không chắc (hình như) → 好像. 看似 chỉ nói vẻ bề ngoài nhìn thấy."
   },
   {
    "sentence": "这些＿＿免费的服务，其实是在收集你的数据。",
    "options": [
     "看似",
     "好像"
    ],
    "answer": 0,
    "why": "Định ngữ + vế sau 其实 phủ định vẻ ngoài, văn viết → 看似."
   },
   {
    "sentence": "她笑得＿＿一朵花一样。",
    "options": [
     "好像",
     "看似"
    ],
    "answer": 0,
    "why": "So sánh 好像……一样 → chỉ 好像."
   },
   {
    "sentence": "这份工作＿＿轻松，其实压力很大。",
    "options": [
     "看似",
     "好像"
    ],
    "answer": 0,
    "both": true,
    "why": "Vẻ ngoài ↔ thực tế: cả hai đều được; 看似 gọn và văn viết hơn."
   }
  ]
 },
 {
  "pair": "严峻 — 严重",
  "same": "Đều có nghĩa “nghiêm trọng, gay go”, đều làm vị ngữ, định ngữ. Khi nói về TÌNH HÌNH, hai từ đều dùng được.",
  "sameEx": {
   "zh": "当地的就业形势十分严峻／严重。",
   "vn": "Tình hình việc làm ở địa phương vô cùng gay go."
  },
  "items": [
   {
    "word": "严峻 yánjùn",
    "points": [
     "Nhấn sự KHẮC NGHIỆT, đòi hỏi con người phải đối mặt, vượt qua: 严峻的考验 / 挑战 / 形势.",
     "Còn tả vẻ mặt, ánh mắt nghiêm nghị: 严峻的神情, 严峻的目光.",
     "Không dùng cho bệnh tật, sai lầm, hậu quả; không làm trạng ngữ (严峻影响 ✗)."
    ],
    "ex": [
     {
      "zh": "新来的队员很快就要面对严峻的挑战。",
      "vn": "Các thành viên mới sắp phải đối mặt với thách thức khắc nghiệt."
     },
     {
      "zh": "父亲的神情很严峻，谁也不敢说话。",
      "vn": "Vẻ mặt bố rất nghiêm nghị, chẳng ai dám nói gì."
     }
    ]
   },
   {
    "word": "严重 yánzhòng",
    "points": [
     "Nhấn MỨC ĐỘ nặng, hậu quả xấu: 病情严重, 问题严重, 严重的后果, 污染严重, 严重的错误.",
     "Làm trạng ngữ được: 严重影响 / 严重超标 (ảnh hưởng nghiêm trọng, vượt chuẩn nghiêm trọng).",
     "Dùng rộng, cả khẩu ngữ lẫn văn viết."
    ],
    "ex": [
     {
      "zh": "熬夜严重影响了他的健康。",
      "vn": "Thức khuya đã ảnh hưởng nghiêm trọng đến sức khoẻ anh ấy."
     },
     {
      "zh": "这次事故造成了严重的后果。",
      "vn": "Vụ tai nạn này đã gây ra hậu quả nghiêm trọng."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "他的病情很＿＿，需要马上手术。",
    "options": [
     "严重",
     "严峻"
    ],
    "answer": 0,
    "why": "Bệnh tình nặng → 严重. 严峻 không dùng cho bệnh."
   },
   {
    "sentence": "刚创业的那几年，公司经受住了＿＿的考验。",
    "options": [
     "严峻",
     "严重"
    ],
    "answer": 0,
    "why": "严峻的考验 là kết hợp cố định."
   },
   {
    "sentence": "空气污染＿＿影响了人们的生活。",
    "options": [
     "严重",
     "严峻"
    ],
    "answer": 0,
    "why": "Làm trạng ngữ trước 影响 → chỉ 严重."
   },
   {
    "sentence": "面对＿＿的形势，政府出台了一系列新政策。",
    "options": [
     "严峻",
     "严重"
    ],
    "answer": 0,
    "both": true,
    "why": "Tình hình (形势) → cả hai đều được; 严峻的形势 thường gặp hơn trong văn báo chí."
   }
  ]
 }
];

var hvBridgeData = {
 "easy": [
  {
   "zh": "抗原",
   "hv": "kháng nguyên",
   "vn": "kháng nguyên",
   "note": "Trùng khít thuật ngữ y học tiếng Việt; đi cặp 抗体 = kháng thể."
  },
  {
   "zh": "姻缘",
   "hv": "nhân duyên",
   "vn": "nhân duyên, duyên vợ chồng",
   "note": "Tiếng Việt dùng y hệt; 求姻缘 ≈ “cầu duyên”."
  },
  {
   "zh": "诚心",
   "hv": "thành tâm",
   "vn": "thành tâm, thật lòng",
   "note": "Trùng khít: 诚心道歉 = thành tâm xin lỗi."
  },
  {
   "zh": "原生家庭",
   "hv": "nguyên sinh gia đình",
   "vn": "gia đình nguyên sinh, gia đình gốc",
   "note": "Sách tâm lý học tiếng Việt cũng dùng “gia đình nguyên sinh” — chỉ cần đảo trật tự."
  },
  {
   "zh": "价值观",
   "hv": "giá trị quan",
   "vn": "quan niệm giá trị, giá trị quan",
   "note": "Cùng họ với “nhân sinh quan, thế giới quan” mà tiếng Việt đã quen."
  },
  {
   "zh": "引入",
   "hv": "dẫn nhập",
   "vn": "đưa vào, áp dụng",
   "note": "Tiếng Việt “dẫn nhập” chỉ quen với phần mở bài; 引入 rộng hơn: 引入AI技术 = áp dụng công nghệ AI."
  },
  {
   "zh": "全方位",
   "hv": "toàn phương vị",
   "vn": "toàn diện, mọi phương diện",
   "note": "“Phương vị” tiếng Việt có; 全方位 = mọi phương, mọi hướng → toàn diện."
  },
  {
   "zh": "神似",
   "hv": "thần tự",
   "vn": "giống cái thần, giống thần thái",
   "note": "神 = thần (thần thái), 似 = tựa, giống — ghép lại là “tựa thần”."
  }
 ],
 "idiom": [
  {
   "zh": "门当户对",
   "hv": "môn đăng hộ đối",
   "vn": "môn đăng hộ đối",
   "note": "Tiếng Việt mượn nguyên thành ngữ này, nghĩa giống hệt."
  },
  {
   "zh": "应运而生",
   "hv": "ứng vận nhi sinh",
   "vn": "ra đời theo thời thế, theo nhu cầu",
   "note": "Ứng = thuận theo, vận = vận hội → thuận vận hội mà sinh ra."
  },
  {
   "zh": "毋庸讳言",
   "hv": "vô dung huý ngôn",
   "vn": "không cần nói tránh, thẳng thắn mà nói",
   "note": "“Huý” như kiêng huý tên vua — 讳言 = kiêng không nói."
  },
  {
   "zh": "栩栩如生",
   "hv": "hủ hủ như sinh",
   "vn": "sống động như thật",
   "note": "Chữ 栩 lạ nhưng “như sinh” (như đang sống) giúp đoán nghĩa."
  },
  {
   "zh": "入木三分",
   "hv": "nhập mộc tam phân",
   "vn": "sâu sắc, thấu đáo",
   "note": "Nét mực ngấm vào gỗ ba phân — tích Vương Hy Chi."
  },
  {
   "zh": "素不相识",
   "hv": "tố bất tương thức",
   "vn": "xưa nay chưa từng quen biết",
   "note": "“Tương thức” = quen biết nhau (như “tương ngộ”); 素 = vốn, xưa nay."
  },
  {
   "zh": "事半功倍",
   "hv": "sự bán công bội",
   "vn": "làm ít được nhiều",
   "note": "Việc một nửa, công gấp đôi; trái nghĩa 事倍功半."
  },
  {
   "zh": "茫茫人海",
   "hv": "mang mang nhân hải",
   "vn": "biển người mênh mông",
   "note": "“Nhân hải” = biển người; 茫茫 = mênh mang."
  }
 ],
 "trap": [
  {
   "zh": "美满",
   "hv": "mỹ mãn",
   "vn": "hạnh phúc, êm ấm (gia đình, hôn nhân)",
   "warn": "BẪY: “mỹ mãn” tiếng Việt = như ý, trọn vẹn (kết quả mỹ mãn). 美满 chủ yếu nói hôn nhân, gia đình: 家庭美满 = gia đình êm ấm."
  },
  {
   "zh": "来电",
   "hv": "lai điện",
   "vn": "có cảm giác, rung động",
   "warn": "BẪY: nghĩa thường là “gọi điện tới” (来电显示); trong chuyện tình cảm 来电 = có “điện”, rung động."
  },
  {
   "zh": "俗称",
   "hv": "tục xưng",
   "vn": "thường gọi là, dân gian gọi là",
   "warn": "BẪY: “tục” ở đây là thông tục, dân gian — không phải “tục tĩu”."
  },
  {
   "zh": "严峻",
   "hv": "nghiêm tuấn",
   "vn": "khắc nghiệt, gay go",
   "warn": "BẪY: 峻 “tuấn” = núi cao hiểm trở, không phải “tuấn tú”. 严峻的考验 = thử thách khắc nghiệt."
  },
  {
   "zh": "匹配",
   "hv": "thất phối",
   "vn": "ghép đôi, tương xứng",
   "warn": "BẪY: 匹 “thất” (như 匹夫 thất phu) không phải “thất bại, mất”. 匹配 = xứng đôi, khớp nhau."
  },
  {
   "zh": "介入",
   "hv": "giới nhập",
   "vn": "can thiệp, vào cuộc",
   "warn": "BẪY: đừng nhầm với “gia nhập” (加入 = tham gia làm thành viên). 介入 = chen vào can thiệp: 警方介入 = công an vào cuộc."
  },
  {
   "zh": "结局",
   "hv": "kết cục",
   "vn": "cái kết, kết cục (trung tính)",
   "warn": "BẪY nhẹ: “kết cục” tiếng Việt thường gợi chuyện không hay; 结局 trung tính — 圆满的结局 = cái kết viên mãn."
  }
 ]
};

var matchData = [
 {
  "left": "开启",
  "right": "一段感情"
 },
 {
  "left": "奔着",
  "right": "婚姻目标去"
 },
 {
  "left": "确定",
  "right": "双方的匹配度"
 },
 {
  "left": "避免",
  "right": "当面谈论时的尴尬"
 },
 {
  "left": "受到",
  "right": "适婚人群的青睐"
 },
 {
  "left": "引入",
  "right": "AI技术"
 },
 {
  "left": "成就",
  "right": "一段美满的姻缘"
 },
 {
  "left": "接受",
  "right": "严峻的考验"
 },
 {
  "left": "画出",
  "right": "大致的轮廓"
 },
 {
  "left": "握着",
  "right": "方向盘"
 },
 {
  "left": "设定",
  "right": "幸福的密码"
 },
 {
  "left": "进行一番",
  "right": "全方位的梳理"
 }
];

var fillData = [
 {
  "pre": "他们俩第一次见面就聊得很投机，看来是很有",
  "blank": "眼缘",
  "post": "。",
  "hint": "(duyên nhìn, hợp nhãn)",
  "ans": "眼缘",
  "exp": "有眼缘 = vừa gặp đã thấy có cảm tình (khẩu ngữ)."
 },
 {
  "pre": "为了提高效率，我们公司从国外",
  "blank": "引入",
  "post": "了一套先进的管理系统。",
  "hint": "(đưa vào, áp dụng)",
  "ans": "引入",
  "exp": "引入 + 系统 / 技术 = áp dụng, du nhập."
 },
 {
  "pre": "招聘时，人事部门要先",
  "blank": "筛选",
  "post": "简历，再安排笔试。",
  "hint": "(sàng lọc)",
  "ans": "筛选",
  "exp": "筛选简历 = lọc hồ sơ, loại bớt những hồ sơ không đạt."
 },
 {
  "pre": "看到前男友和他的新女友走过来，她",
  "blank": "尴尬",
  "post": "得不知道说什么好。",
  "hint": "(ngượng ngùng, khó xử)",
  "ans": "尴尬",
  "exp": "尴尬 + 得 + bổ ngữ mức độ."
 },
 {
  "pre": "疫情期间，很多小饭馆都面临着",
  "blank": "严峻",
  "post": "的考验。",
  "hint": "(khắc nghiệt, gay go)",
  "ans": "严峻",
  "exp": "严峻的考验 — kết hợp cố định."
 },
 {
  "pre": "买基金之前要先了解风险，千万不要",
  "blank": "盲目",
  "post": "跟风。",
  "hint": "(mù quáng)",
  "ans": "盲目",
  "exp": "盲目跟风 = mù quáng chạy theo phong trào."
 },
 {
  "pre": "这部电视剧的",
  "blank": "结局",
  "post": "让所有观众都没想到。",
  "hint": "(cái kết)",
  "ans": "结局",
  "exp": "结局 = cái kết của phim, truyện."
 },
 {
  "pre": "新家门锁的密码我已经",
  "blank": "设定",
  "post": "好了，你记一下。",
  "hint": "(cài đặt)",
  "ans": "设定",
  "exp": "设定密码 = cài mật khẩu."
 },
 {
  "pre": "他们结婚十年了，一直过得幸福",
  "blank": "美满",
  "post": "。",
  "hint": "(hạnh phúc, êm ấm)",
  "ans": "美满",
  "exp": "幸福美满 — cặp từ hay đi với nhau khi nói về hôn nhân."
 },
 {
  "pre": "记者花了一个月",
  "blank": "梳理",
  "post": "大量资料，终于把事件的来龙去脉弄清楚了。",
  "hint": "(hệ thống lại, rà soát)",
  "ans": "梳理",
  "exp": "梳理资料 = sắp xếp, phân tích lại tư liệu cho có hệ thống."
 },
 {
  "pre": "这种护肤品的主要成分是从一种海藻中",
  "blank": "提取",
  "post": "出来的。",
  "hint": "(chiết xuất)",
  "ans": "提取",
  "exp": "从……中提取 = chiết xuất từ …."
 },
 {
  "pre": "孩子之间的小矛盾，家长最好不要过多",
  "blank": "介入",
  "post": "。",
  "hint": "(can thiệp)",
  "ans": "介入",
  "exp": "介入 = chen vào can thiệp; 过多介入 = can thiệp quá nhiều."
 },
 {
  "pre": "警方把现场留下的指纹和数据库进行了",
  "blank": "比对",
  "post": "。",
  "hint": "(đối chiếu)",
  "ans": "比对",
  "exp": "进行比对 = tiến hành đối chiếu."
 },
 {
  "pre": "他平时从不打扮，今天却",
  "blank": "刻意",
  "post": "换上了一身西装，看来是要去相亲。",
  "hint": "(cố ý, cố tình)",
  "ans": "刻意",
  "exp": "刻意 + V: cố ý làm (khác thói quen thường ngày)."
 }
];

var sortData = [
 {
  "words": [
   "AI相亲",
   "受到了",
   "许多",
   "适婚青年的",
   "青睐",
   "。"
  ],
  "ans": "AI相亲受到了许多适婚青年的青睐。",
  "audio": "AI相亲受到了许多适婚青年的青睐。"
 },
 {
  "words": [
   "大数据",
   "无法",
   "为婚姻",
   "打包票",
   "。"
  ],
  "ans": "大数据无法为婚姻打包票。",
  "audio": "大数据无法为婚姻打包票。"
 },
 {
  "words": [
   "她",
   "刻意",
   "回避了",
   "这个",
   "敏感的问题",
   "。"
  ],
  "ans": "她刻意回避了这个敏感的问题。",
  "audio": "她刻意回避了这个敏感的问题。"
 },
 {
  "words": [
   "我们",
   "对报名者",
   "进行了",
   "一番",
   "筛选",
   "。"
  ],
  "ans": "我们对报名者进行了一番筛选。",
  "audio": "我们对报名者进行了一番筛选。"
 },
 {
  "words": [
   "这家银行",
   "引入了",
   "人工智能",
   "客服",
   "。"
  ],
  "ans": "这家银行引入了人工智能客服。",
  "audio": "这家银行引入了人工智能客服。"
 },
 {
  "words": [
   "系统显示",
   "两个人的",
   "匹配度",
   "高达",
   "百分之九十",
   "。"
  ],
  "ans": "系统显示两个人的匹配度高达百分之九十。",
  "audio": "系统显示两个人的匹配度高达百分之九十。"
 },
 {
  "words": [
   "这座城市的",
   "交通",
   "日趋",
   "便利",
   "。"
  ],
  "ans": "这座城市的交通日趋便利。",
  "audio": "这座城市的交通日趋便利。"
 },
 {
  "words": [
   "人生的方向盘",
   "永远",
   "握在",
   "你自己",
   "手里",
   "。"
  ],
  "ans": "人生的方向盘永远握在你自己手里。",
  "audio": "人生的方向盘永远握在你自己手里。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "面对____的就业形势，大学生要早做准备。",
  "opts": [
   "严峻",
   "严厉",
   "严格",
   "严肃"
  ],
  "ans": 0,
  "exp": "Hình thế việc làm gay go → 严峻的形势. 严厉 = nghiêm khắc (người); 严格 = chặt chẽ (yêu cầu); 严肃 = nghiêm túc (thái độ)."
 },
 {
  "wrong": "李老师对迟到的学生非常____，从不轻易原谅。",
  "opts": [
   "严峻",
   "严重",
   "尖锐",
   "严厉"
  ],
  "ans": 3,
  "exp": "Thái độ nghiêm khắc của người → 严厉. 严峻 dùng cho thử thách, tình hình; 严重 cho mức độ hậu quả."
 },
 {
  "wrong": "这家医院____了一套新的预约系统，病人不用再排长队了。",
  "opts": [
   "引导",
   "吸引",
   "引入",
   "引起"
  ],
  "ans": 2,
  "exp": "Đưa hệ thống mới vào sử dụng → 引入. 引起 = gây ra; 引导 = dẫn dắt; 吸引 = thu hút."
 },
 {
  "wrong": "别____相信网上的广告，先多比较比较再买。",
  "opts": [
   "刻意",
   "盲目",
   "盲人",
   "茫然"
  ],
  "ans": 1,
  "exp": "盲目相信 = tin mù quáng. 茫然 = ngơ ngác; 刻意 = cố tình (không hợp nghĩa)."
 },
 {
  "wrong": "我们把两份数据进行了____，发现了几处错误。",
  "opts": [
   "比对",
   "比喻",
   "比如",
   "对照表"
  ],
  "ans": 0,
  "exp": "进行比对 = đối chiếu. 比喻 = ví von; 比如 = ví dụ; 对照表 là danh từ “bảng đối chiếu”."
 },
 {
  "wrong": "你____的密码太简单了，很容易被别人猜到。",
  "opts": [
   "设计",
   "假定",
   "规定",
   "设定"
  ],
  "ans": 3,
  "exp": "Cài mật khẩu → 设定密码. 设计 = thiết kế; 假定 = giả định; 规定 = quy định."
 },
 {
  "wrong": "这只是我的猜测，结果怎么样我可不敢____。",
  "opts": [
   "打交道",
   "打折扣",
   "打包票",
   "打招呼"
  ],
  "ans": 2,
  "exp": "Không dám cam đoan → 不敢打包票. 打招呼 = chào hỏi; 打交道 = giao thiệp; 打折扣 = giảm bớt."
 },
 {
  "wrong": "____你明天不来，我们也会按时开会。",
  "opts": [
   "便于",
   "即便",
   "既然",
   "以便"
  ],
  "ans": 1,
  "exp": "Nhượng bộ – giả thiết 即便……也…… . 既然 = đã … thì; 以便 = để; 便于 = tiện cho."
 },
 {
  "wrong": "大人都搬不动这个箱子，____一个孩子呢？",
  "opts": [
   "何况",
   "况且",
   "反之",
   "抑或"
  ],
  "ans": 0,
  "exp": "……都……，何况……呢？ = huống hồ (phản vấn). 况且 thêm lý do, không đi với 呢 phản vấn kiểu này."
 },
 {
  "wrong": "天气好，游客就多；____，游客就少。",
  "opts": [
   "反而",
   "反正",
   "何况",
   "反之"
  ],
  "ans": 3,
  "exp": "Nêu trường hợp ngược lại → 反之. 反而 = trái với dự đoán; 反正 = đằng nào cũng."
 },
 {
  "wrong": "这个方案是____大量调查提出来的。",
  "opts": [
   "关于",
   "对于",
   "基于",
   "由于"
  ],
  "ans": 2,
  "exp": "基于 = dựa trên (cơ sở). 由于 = do (nguyên nhân); 关于 / 对于 = về, đối với."
 },
 {
  "wrong": "这道题____简单，其实有很多陷阱。",
  "opts": [
   "看待",
   "看似",
   "看来",
   "看见"
  ],
  "ans": 1,
  "exp": "看似……，其实…… = trông như … thực ra …. 看来 = xem ra (suy đoán); 看待 = đối đãi."
 },
 {
  "wrong": "这本小说出版后，深受年轻读者____。",
  "opts": [
   "青睐",
   "青春",
   "清楚",
   "眼缘"
  ],
  "ans": 0,
  "exp": "深受……青睐 = rất được … ưa chuộng. 眼缘 = cảm tình lần đầu gặp, không đi với 深受."
 }
];

var translateData = [
 {
  "vi": "Cùng với sự phát triển của trí tuệ nhân tạo, ngày càng nhiều ứng dụng hẹn hò dựa trên phân tích dữ liệu đã ra đời.",
  "zh": "随着人工智能的发展，越来越多基于数据分析的婚恋软件应运而生。",
  "py": "Suízhe réngōng zhìnéng de fāzhǎn, yuèláiyuè duō jīyú shùjù fēnxī de hūnliàn ruǎnjiàn yìngyùn ér shēng.",
  "goiY": [
   "随着……，……应运而生",
   "基于……的 + N",
   "婚恋软件 = ứng dụng hẹn hò"
  ],
  "giai": "“Dựa trên phân tích dữ liệu” làm định ngữ → 基于数据分析的; “ra đời (đáp ứng nhu cầu)” → 应运而生, đặt cuối câu."
 },
 {
  "vi": "Phần mềm này trông thì tiện lợi, nhưng ít nhiều có nguy cơ làm lộ thông tin cá nhân.",
  "zh": "这个软件看似方便，但多多少少存在泄露个人信息的风险。",
  "py": "Zhège ruǎnjiàn kànsì fāngbiàn, dàn duōduōshǎoshǎo cúnzài xièlòu gèrén xìnxī de fēngxiǎn.",
  "goiY": [
   "看似……，但……",
   "多多少少",
   "泄露 = làm lộ"
  ],
  "giai": "看似 nêu vẻ bề ngoài, vế sau chuyển ý bằng 但; “ít nhiều” = 多多少少 (khẩu ngữ hơn 或多或少)."
 },
 {
  "vi": "Cho dù hai người môn đăng hộ đối, nếu không thật lòng vun đắp thì hôn nhân cũng khó hạnh phúc.",
  "zh": "即便两个人门当户对，如果不诚心经营，婚姻也难以美满。",
  "py": "Jíbiàn liǎng gè rén méndāng-hùduì, rúguǒ bù chéngxīn jīngyíng, hūnyīn yě nányǐ měimǎn.",
  "goiY": [
   "即便……也……",
   "诚心经营",
   "难以 + V"
  ],
  "giai": "即便 mở vế nhượng bộ; 也 đứng trước 难以; “vun đắp hôn nhân” = 经营婚姻 (như bài khoá)."
 },
 {
  "vi": "Phải thẳng thắn mà nói, dữ liệu dù chính xác đến đâu cũng chỉ vẽ ra được đường nét đại khái của một con người.",
  "zh": "毋庸讳言，数据再精准，也只能画出一个人大致的轮廓。",
  "py": "Wúyōng-huìyán, shùjù zài jīngzhǔn, yě zhǐ néng huàchū yí gè rén dàzhì de lúnkuò.",
  "goiY": [
   "毋庸讳言",
   "再……也……",
   "大致的轮廓"
  ],
  "giai": "“Dù … đến đâu cũng …” → 再 + adj，也……(khung bài khoá 作用再大，也只能……)."
 },
 {
  "vi": "Ban đầu tôi rất phản đối việc xem mắt, về sau mới phát hiện đó cũng là một cách làm quen bạn mới.",
  "zh": "起初我很反对相亲，后来才发现那也是认识新朋友的一种方式。",
  "py": "Qǐchū wǒ hěn fǎnduì xiāngqīn, hòulái cái fāxiàn nà yě shì rènshi xīn péngyou de yì zhǒng fāngshì.",
  "goiY": [
   "起初……，后来才……",
   "相亲 = xem mắt"
  ],
  "giai": "起初 đối với 后来; 才 nhấn “mãi sau mới”."
 },
 {
  "vi": "Hai người vốn chẳng quen biết, vậy mà lại gặp được nhau giữa biển người mênh mông, có thể nói là duyên phận.",
  "zh": "两个素不相识的人，竟然能在茫茫人海中相遇，可谓是缘分。",
  "py": "Liǎng gè sùbù-xiāngshí de rén, jìngrán néng zài mángmáng rénhǎi zhōng xiāngyù, kěwèi shì yuánfèn.",
  "goiY": [
   "素不相识的 + 人",
   "在茫茫人海中",
   "可谓是 (Ôn Bài 3)"
  ],
  "giai": "竟然 diễn tả bất ngờ (“vậy mà”); 可谓是 + 缘分 để đánh giá."
 }
];

var translateDataRev = [
 {
  "vi": "Ứng dụng này ghép đôi dựa trên sở thích của người dùng, rất được giới trẻ ưa chuộng.",
  "zh": "这款软件基于用户的兴趣爱好进行匹配，深受年轻人青睐。",
  "py": "Zhè kuǎn ruǎnjiàn jīyú yònghù de xìngqù àihào jìnxíng pǐpèi, shēnshòu niánqīngrén qīnglài.",
  "goiY": [
   "基于 = dựa trên",
   "进行匹配 = ghép đôi",
   "深受……青睐 = rất được … ưa chuộng"
  ],
  "giai": "进行 + động từ hai âm tiết không cần dịch “tiến hành”; 深受青睐 dịch “rất được ưa chuộng”."
 },
 {
  "vi": "Những con số lạnh lùng rốt cuộc không thay thế được việc gặp gỡ, chung sống thật sự.",
  "zh": "冷冰冰的数据，终究代替不了活生生的相处。",
  "py": "Lěngbīngbīng de shùjù, zhōngjiū dàitì bù liǎo huóshēngshēng de xiāngchǔ.",
  "goiY": [
   "冷冰冰 = lạnh tanh, lạnh lùng",
   "终究 = rốt cuộc",
   "活生生的相处 = chung sống bằng xương bằng thịt"
  ],
  "giai": "Đối 冷冰冰 ↔ 活生生; dịch “thật sự” cho 活生生 nghe tự nhiên hơn “sống sờ sờ”."
 },
 {
  "vi": "Hai người họ trông thì môn đăng hộ đối, nhưng thực ra quan niệm sống hoàn toàn khác nhau.",
  "zh": "他俩看似门当户对，其实三观完全不同。",
  "py": "Tā liǎ kànsì méndāng-hùduì, qíshí sānguān wánquán bùtóng.",
  "goiY": [
   "看似 = trông thì",
   "三观 = ba quan niệm (thế giới quan, nhân sinh quan, giá trị quan)"
  ],
  "giai": "三观 dịch gọn “quan niệm sống”; giới trẻ Việt cũng hay nói “tam quan”."
 },
 {
  "vi": "Kết bạn qua mạng tất nhiên tiện lợi, nhưng với người hoàn toàn xa lạ thì vẫn nên đề phòng.",
  "zh": "网络交友固然方便，但对素不相识的人还是要多留个心眼。",
  "py": "Wǎngluò jiāoyǒu gùrán fāngbiàn, dàn duì sùbù-xiāngshí de rén háishi yào duō liú gè xīnyǎn.",
  "goiY": [
   "固然……但…… (Ôn Bài 4)",
   "素不相识 = chưa từng quen biết",
   "留个心眼 = đề phòng, cảnh giác"
  ],
  "giai": "留个心眼 là khẩu ngữ: để tâm, cảnh giác một chút."
 },
 {
  "vi": "Hai người có đi được đến cuối cùng hay không, chẳng ai dám cam đoan.",
  "zh": "两个人能否走到最后，谁也不敢打包票。",
  "py": "Liǎng gè rén néngfǒu zǒudào zuìhòu, shuí yě bù gǎn dǎ bāopiào.",
  "goiY": [
   "能否 = có … hay không",
   "走到最后 = đi tới cuối cùng",
   "打包票 = cam đoan"
  ],
  "giai": "Đưa phần “có … hay không” lên đầu như tiếng Trung; 谁也不 = chẳng ai."
 }
];

var writingData = {
 "kieu": "sgk",
 "capDo": "顶石中文 · cao cấp",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "tieuDe": "Đề tự soạn · 算法算得出“心动”吗？",
 "soChu": 500,
 "de": "如今，越来越多的年轻人开始使用婚恋软件，输入年龄、收入、学历、兴趣爱好，算法就能为你推荐“高匹配度”的对象。有人说，这是算法时代送给单身青年的礼物；也有人担心，爱情从此变成了一道数学题。你认为算法能帮人找到真正的爱情吗？请写一篇议论文，题目自拟，不少于500字。（本题为自拟练习题：本单元“妙笔生花”只有写作一、写作二，写作二的正反论证分析已在第11课学习。）",
 "prompt": "Ngày nay ngày càng nhiều người trẻ dùng ứng dụng hẹn hò: nhập tuổi, thu nhập, học vấn, sở thích là thuật toán đề xuất ngay những đối tượng “độ phù hợp cao”. Có người nói đây là món quà thời đại thuật toán tặng người độc thân; cũng có người lo tình yêu từ nay biến thành một bài toán. Em có cho rằng thuật toán giúp con người tìm được tình yêu thật sự không? Hãy viết một bài nghị luận, tự đặt tiêu đề, không dưới 500 chữ. (Đề tự soạn theo chủ đề bài: phần 妙笔生花 của đơn vị này chỉ có 写作一 và 写作二; cách phân tích lập luận chính – phản của 写作二 em đã học ở Bài 11. Bài này luyện một kỹ năng khác: lập luận NHƯỢNG BỘ – PHẢN BÁC.)",
 "dan": [
  {
   "hoi": "（动笔之前 1）你身边有人用过婚恋软件或AI相亲吗？效果怎么样？",
   "goiY": "Mở bài: nêu hiện tượng (婚恋软件应运而生, 日趋普遍) bằng 1–2 câu, kể ngắn một quan sát của em, rồi đặt câu hỏi của đề và nêu LUẬN ĐIỂM (在我看来，……)."
  },
  {
   "hoi": "（动笔之前 2）算法相亲有哪些长处？",
   "goiY": "Đoạn NHƯỢNG BỘ: mở bằng 毋庸讳言 / 诚然, thừa nhận thật lòng 2–3 ưu điểm (节省时间, 筛选, 避免尴尬). Nhượng bộ càng công bằng, phần phản bác càng có sức nặng."
  },
  {
   "hoi": "（动笔之前 3）算法有哪些做不到的地方？",
   "goiY": "Đoạn PHẢN BÁC 1: 然而，即便……再……，也只能…… — nêu giới hạn của dữ liệu (性格, 原生家庭, 人设 có thể được 美化); dùng 看似……其实…… hoặc 形似 / 神似."
  },
  {
   "hoi": "（动笔之前 4）感情还需要什么？",
   "goiY": "Đoạn PHẢN BÁC 2 (đẩy mạnh): 更何况 / 再说 — tình cảm cần 相处, 磨合; lồng 师傅领进门，修行靠个人 hoặc 素不相识到相知相爱."
  },
  {
   "hoi": "（动笔之前 5）我们应该怎样看待算法？",
   "goiY": "Kết bài: không phủ nhận sạch trơn — đặt lại vai trò cho AI (“介绍人” chứ không phải “裁判”), nhắc 无法打包票, kết bằng một câu có hình ảnh (茫茫人海, 方向盘)."
  }
 ],
 "tuNen": [
  "算法",
  "日趋",
  "应运而生",
  "毋庸讳言",
  "基于",
  "筛选",
  "匹配",
  "尴尬",
  "即便……也……",
  "看似",
  "形似 / 神似",
  "更何况",
  "素不相识",
  "师傅领进门，修行靠个人",
  "打包票",
  "茫茫人海",
  "诚心"
 ],
 "cauTruc": [
  {
   "ten": "在我看来，……可以……，却……",
   "nhan": "Nêu luận điểm",
   "vd": "在我看来，算法可以帮我们找到“合适”的人，却算不出真正的“心动”。",
   "khi": "CUỐI MỞ BÀI: nói rõ lập trường trong một câu, có cả phần thừa nhận lẫn phần phủ định."
  },
  {
   "ten": "毋庸讳言，……确实……",
   "nhan": "Nhượng bộ",
   "vd": "毋庸讳言，AI相亲确实有它的长处。",
   "khi": "ĐẦU ĐOẠN NHƯỢNG BỘ: thẳng thắn thừa nhận điểm mạnh của phía bên kia."
  },
  {
   "ten": "然而，即便……再……，也只能……",
   "nhan": "Phản bác",
   "vd": "然而，即便算法再精准，它也只能处理能够被写进表格的信息。",
   "khi": "ĐẦU ĐOẠN PHẢN BÁC: 然而 chuyển ý, 即便……也 chỉ ra giới hạn không vượt qua được."
  },
  {
   "ten": "更何况，……",
   "nhan": "Đẩy mạnh",
   "vd": "更何况，很多人在网上会刻意美化自己的“人设”。",
   "khi": "GIỮA PHẢN BÁC: thêm một lý do mạnh hơn, hàm ý “huống hồ”."
  },
  {
   "ten": "看似……，其实只能……",
   "nhan": "Lật vẻ ngoài",
   "vd": "这样得出的“门当户对”，看似科学，其实只能形似，难以神似。",
   "khi": "Khi muốn chỉ ra cái “có vẻ đúng” nhưng thực chất có hạn chế."
  },
  {
   "ten": "与其……，不如……",
   "nhan": "Đề xuất",
   "vd": "与其把一切交给算法，不如把它当作一个热心的“介绍人”。",
   "khi": "KẾT BÀI: đưa ra cách nhìn cân bằng."
  }
 ],
 "checklist": [
  "Đã tự đặt TIÊU ĐỀ thể hiện quan điểm chưa (vd 《算法算得出“心动”吗？》)?",
  "Mở bài có nêu hiện tượng và một câu LUẬN ĐIỂM rõ ràng chưa?",
  "Có đoạn NHƯỢNG BỘ thật lòng (毋庸讳言 / 诚然) với ít nhất 2 ưu điểm của AI không?",
  "Có ít nhất 2 lý lẽ PHẢN BÁC, nối bằng 然而 / 即便……也…… / 更何况 không?",
  "Có ví dụ cụ thể (một người quen, một số liệu, ví dụ tỉnh Ehime trong bài…) chứ không chỉ nói chung chung?",
  "Đã dùng ít nhất 6 từ / cấu trúc của bài và đủ 500 chữ Hán, chia 4–5 đoạn chưa?"
 ],
 "huongDan": {
  "tieuDe": "Cách viết bài nghị luận theo lối NHƯỢNG BỘ – PHẢN BÁC (让步论证)",
  "gioiThieu": "Ở Bài 11 em đã học cách tác giả bài khoá trình bày hai mặt chính – phản theo 4 bước. Bài này luyện một kỹ năng gần nhưng khác: viết bài có LẬP TRƯỜNG RÕ RÀNG, nhưng trước khi phản bác thì thừa nhận một cách công bằng những điểm đúng của phía bên kia. Người Trung Quốc gọi là 让步论证 (lập luận nhượng bộ): “诚然 / 毋庸讳言 A 有道理，然而 / 但是 B 更重要”. Bài khoá dùng chính lối này ở đoạn 毋庸讳言，技术辅助手段的作用再大，也只能…… Viết theo cách này bài văn sẽ chín chắn, thuyết phục hơn hẳn việc chỉ khen hoặc chỉ chê.",
  "buoc": [
   "Bước 1 — Chọn lập trường và viết câu luận điểm có hai vế: một vế thừa nhận, một vế khẳng định quan điểm chính. Ví dụ: “算法可以帮我们找到合适的人，却算不出真正的心动。” Tự đặt tiêu đề nói luôn quan điểm.",
   "Bước 2 — Mở bài (khoảng 100 chữ): nêu hiện tượng bằng từ của bài (婚恋软件应运而生 / 日趋普遍), có thể thêm một quan sát của em, rồi đặt câu hỏi và nêu luận điểm.",
   "Bước 3 — Đoạn nhượng bộ (khoảng 120 chữ): 毋庸讳言 / 诚然 + 2–3 ưu điểm cụ thể của AI (基于数据筛选, 节省时间, 避免尴尬). Nhớ: nhượng bộ phải THẬT LÒNG, đừng nói qua loa — người đọc sẽ tin em công bằng.",
   "Bước 4 — Đoạn phản bác (khoảng 250 chữ, có thể chia 2 đoạn): mở bằng 然而, dùng 即便……也…… để chỉ ra giới hạn không thể vượt qua, rồi 更何况 / 再说 để thêm lý do mạnh hơn. Mỗi lý lẽ đi kèm một ví dụ.",
   "Bước 5 — Kết bài (khoảng 100 chữ): đừng phủ nhận sạch trơn — đặt lại vị trí cho đối tượng (AI là “介绍人”, không phải “裁判”), dùng 与其……不如……, kết bằng một hình ảnh đẹp (茫茫人海, 方向盘).",
   "Bước 6 — Soát lại: luận điểm ở mở bài và kết bài có khớp nhau không? Đoạn nhượng bộ có ngắn hơn đoạn phản bác không (phải ngắn hơn, vì đó không phải quan điểm chính)? Đủ 500 chữ Hán chưa?"
  ]
 },
 "model": {
  "zh": "《算法算得出“心动”吗？》　　如今，打开手机，各种婚恋软件扑面而来：填好年龄、收入、学历和兴趣爱好，系统几秒钟就能为你推荐几十位“高匹配度”的对象。有人说，这是算法时代送给单身青年的礼物；也有人担心，爱情从此变成了一道数学题。在我看来，算法可以帮我们找到“合适”的人，却算不出真正的“心动”。　　毋庸讳言，AI相亲确实有它的长处。它基于大量数据进行筛选，能帮工作繁忙的年轻人节省不少时间；它还能提前了解双方的金钱观、消费观等不便当面提出的问题，避免了见面时的尴尬。我的一位表姐工作很忙，就是通过婚恋软件认识了现在的男朋友。对她来说，算法多多少少打开了一扇新的窗户。　　然而，即便算法再精准，它也只能处理那些能够被写进表格的信息。一个人是否善良、幽默，吵架之后愿不愿意先低头，生病时会不会守在你身边，这些都很难变成数字。更何况，不少人在网上会刻意美化自己的“人设”，数据本身未必真实。基于这样的数据得出的“门当户对”，看似科学，其实只能形似，难以神似。　　再说，感情本来就不完全是“算”出来的。两个人从素不相识到相知相爱，靠的是一次次的相处，一次次的磨合。我的表姐也说，软件只是让他们认识了，真正让她心动的，是第一次约会时他认真听她说话的样子。算法可以“师傅领进门”，后面的“修行”还要全靠两个人自己。如果把一切都交给机器，我们反倒可能失去用心去认识一个人的耐心。　　因此，与其把算法当作爱情的“裁判”，不如把它当作一个热心的“介绍人”。它提供的只是一个机会，一种可能，谁也无法为婚姻打包票。在茫茫人海中，愿每个人都能诚心对待感情，找到那个让自己真正心动的人。",
  "py": "Rújīn, dǎkāi shǒujī, gè zhǒng hūnliàn ruǎnjiàn pūmiàn ér lái: tiánhǎo niánlíng, shōurù, xuélì hé xìngqù àihào, xìtǒng jǐ miǎozhōng jiù néng wèi nǐ tuījiàn jǐshí wèi “gāo pǐpèidù” de duìxiàng. Yǒurén shuō, zhè shì suànfǎ shídài sònggěi dānshēn qīngnián de lǐwù; yě yǒurén dānxīn, àiqíng cóngcǐ biànchéng le yí dào shùxuétí. Zài wǒ kànlái, suànfǎ kěyǐ bāng wǒmen zhǎodào “héshì” de rén, què suàn bu chū zhēnzhèng de “xīndòng”. Wúyōng-huìyán, AI xiāngqīn quèshí yǒu tā de chángchù. Tā jīyú dàliàng shùjù jìnxíng shāixuǎn, néng bāng gōngzuò fánmáng de niánqīngrén jiéshěng bùshǎo shíjiān; tā hái néng tíqián liǎojiě shuāngfāng de jīnqiánguān, xiāofèiguān děng búbiàn dāngmiàn tíchū de wèntí, bìmiǎn le jiànmiàn shí de gān'gà. Wǒ de yí wèi biǎojiě gōngzuò hěn máng, jiùshì tōngguò hūnliàn ruǎnjiàn rènshi le xiànzài de nánpéngyou. Duì tā láishuō, suànfǎ duōduōshǎoshǎo dǎkāi le yí shàn xīn de chuānghu. Rán'ér, jíbiàn suànfǎ zài jīngzhǔn, tā yě zhǐ néng chǔlǐ nàxiē nénggòu bèi xiě jìn biǎogé de xìnxī. Yí gè rén shìfǒu shànliáng, yōumò, chǎojià zhīhòu yuàn bu yuànyì xiān dītóu, shēngbìng shí huì bu huì shǒu zài nǐ shēnbiān, zhèxiē dōu hěn nán biànchéng shùzì. Gèng hékuàng, bùshǎo rén zài wǎngshang huì kèyì měihuà zìjǐ de “rénshè”, shùjù běnshēn wèibì zhēnshí. Jīyú zhèyàng de shùjù déchū de “méndāng-hùduì”, kànsì kēxué, qíshí zhǐ néng xíngsì, nányǐ shénsì. Zàishuō, gǎnqíng běnlái jiù bù wánquán shì “suàn” chūlai de. Liǎng gè rén cóng sùbù-xiāngshí dào xiāngzhī xiāng'ài, kào de shì yí cìcì de xiāngchǔ, yí cìcì de móhé. Wǒ de biǎojiě yě shuō, ruǎnjiàn zhǐshì ràng tāmen rènshi le, zhēnzhèng ràng tā xīndòng de, shì dì yí cì yuēhuì shí tā rènzhēn tīng tā shuōhuà de yàngzi. Suànfǎ kěyǐ “shīfu lǐng jìn mén”, hòumian de “xiūxíng” hái yào quán kào liǎng gè rén zìjǐ. Rúguǒ bǎ yíqiè dōu jiāogěi jīqì, wǒmen fǎndào kěnéng shīqù yòngxīn qù rènshi yí gè rén de nàixīn. Yīncǐ, yǔqí bǎ suànfǎ dàngzuò àiqíng de “cáipàn”, bùrú bǎ tā dàngzuò yí gè rèxīn de “jièshàorén”. Tā tígōng de zhǐshì yí gè jīhuì, yì zhǒng kěnéng, shuí yě wúfǎ wèi hūnyīn dǎ bāopiào. Zài mángmáng rénhǎi zhōng, yuàn měi gè rén dōu néng chéngxīn duìdài gǎnqíng, zhǎodào nàge ràng zìjǐ zhēnzhèng xīndòng de rén.",
  "vn": "《Thuật toán có tính ra được “rung động” không?》 Ngày nay, mở điện thoại ra là đủ loại ứng dụng hẹn hò ập tới: điền tuổi, thu nhập, học vấn và sở thích, chỉ vài giây hệ thống đã có thể gợi ý cho bạn mấy chục đối tượng “độ phù hợp cao”. Có người nói đây là món quà thời đại thuật toán tặng người trẻ độc thân; cũng có người lo tình yêu từ nay biến thành một bài toán. Theo tôi, thuật toán có thể giúp ta tìm được người “phù hợp”, nhưng không tính ra được sự “rung động” thật sự. Phải thẳng thắn mà nói, xem mắt bằng AI quả thật có điểm mạnh. Nó sàng lọc dựa trên lượng dữ liệu lớn, giúp người trẻ bận rộn tiết kiệm không ít thời gian; nó còn có thể tìm hiểu trước quan niệm tiền bạc, chi tiêu… của hai bên — những điều khó mở lời trực tiếp — tránh được sự ngượng ngùng khi gặp mặt. Một người chị họ của tôi công việc rất bận, chính nhờ ứng dụng hẹn hò mà quen bạn trai hiện tại. Với chị ấy, thuật toán ít nhiều đã mở ra một cánh cửa sổ mới. Thế nhưng, dù thuật toán chính xác đến đâu, nó cũng chỉ xử lý được những thông tin có thể ghi vào bảng biểu. Một người có tốt bụng, hài hước không, sau khi cãi nhau có chịu xuống nước trước không, lúc mình ốm có ở bên cạnh không — những điều đó rất khó biến thành con số. Huống hồ không ít người trên mạng còn cố tình tô đẹp “hình tượng” của mình, bản thân dữ liệu chưa chắc đã thật. Sự “môn đăng hộ đối” rút ra từ những dữ liệu như vậy trông thì khoa học, thực ra chỉ giống cái vỏ, khó giống cái hồn. Hơn nữa, tình cảm vốn không hoàn toàn “tính” ra được. Hai người từ chỗ chẳng quen biết đến hiểu nhau, yêu nhau là nhờ từng lần gặp gỡ, từng lần điều chỉnh để hợp nhau. Chị họ tôi cũng nói, phần mềm chỉ giúp họ quen nhau, điều thật sự khiến chị rung động là dáng vẻ anh ấy chăm chú nghe chị nói trong buổi hẹn đầu tiên. Thuật toán có thể “thầy dẫn vào cửa”, còn chuyện “tu hành” phía sau vẫn hoàn toàn do hai người. Nếu giao hết mọi thứ cho máy móc, có khi chúng ta lại đánh mất sự kiên nhẫn để dụng tâm tìm hiểu một con người. Vì vậy, thay vì coi thuật toán là “trọng tài” của tình yêu, chi bằng coi nó là một “người mai mối” nhiệt tình. Thứ nó đem lại chỉ là một cơ hội, một khả năng; chẳng ai có thể cam đoan cho hôn nhân. Giữa biển người mênh mông, mong mỗi người đều đối xử với tình cảm bằng tấm lòng thành, tìm được người khiến mình thật sự rung động."
 }
};

var speakingData = {
 "intro": "Phần nói gồm các nhóm lấy từ sách: <b>课前思考</b> (3 câu suy nghĩ trước bài khoá), <b>话题三 · 机器人医生</b> (câu hỏi chung + 3 tình huống), <b>话题四 · AI能促成完美婚姻吗？</b>, <b>辩题三, 辩题四</b> (tranh luận) và <b>明察暗访</b> (3 đề tài điều tra – báo cáo trước lớp). Bấm loa nghe câu hỏi, nhìn gợi ý, nói 1–2 phút rồi mới mở bài mẫu. Bài mẫu chỉ là MỘT cách trả lời — quan trọng là em dùng được từ và mẫu câu của bài.",
 "questions": [
  {
   "q_zh": "（课前思考 1）你觉得谈恋爱和找对象是不是一回事？",
   "q_vn": "(Suy nghĩ trước bài 1) Em thấy yêu đương và tìm bạn đời có phải là một chuyện không?",
   "hint": "不完全是一回事 · 谈恋爱更看重感觉 · 找对象是奔着结婚去的 · 要考虑……",
   "sample": "我觉得不完全是一回事。谈恋爱更看重感觉，两个人来电就可以开始；找对象则是奔着婚姻去的，除了感情，还要考虑性格、家庭、价值观等因素。当然，最好的情况是两者结合在一起。",
   "sample_vn": "Tôi thấy không hoàn toàn là một chuyện. Yêu đương coi trọng cảm giác hơn, hai người có “điện” là có thể bắt đầu; còn tìm bạn đời là nhắm tới hôn nhân, ngoài tình cảm còn phải tính đến tính cách, gia đình, quan niệm giá trị… Tất nhiên tốt nhất là hai điều đó đi cùng nhau.",
   "note": "So sánh hai khái niệm: A更看重……；B则……; kết bằng một câu dung hoà."
  },
  {
   "q_zh": "（课前思考 2）你对把计算机技术应用于相亲怎么看？",
   "q_vn": "(Suy nghĩ trước bài 2) Em nghĩ sao về việc ứng dụng công nghệ máy tính vào xem mắt?",
   "hint": "有利有弊 · 节省时间、扩大交友范围 · 但…… · 只能作为参考",
   "sample": "我觉得有利也有弊。计算机可以基于数据帮我们筛选，节省时间，还能扩大交友范围。但感情是很复杂的东西，数据只能作为参考，两个人合不合适，还得见面相处了才知道。",
   "sample_vn": "Tôi thấy có lợi cũng có hại. Máy tính có thể dựa vào dữ liệu giúp ta sàng lọc, tiết kiệm thời gian, còn mở rộng phạm vi kết bạn. Nhưng tình cảm là thứ rất phức tạp, dữ liệu chỉ để tham khảo, hai người có hợp không vẫn phải gặp nhau, tiếp xúc rồi mới biết.",
   "note": "Khung 有利也有弊 + 但…… rất an toàn cho câu hỏi “怎么看”."
  },
  {
   "q_zh": "（课前思考 3）你怎么看待感情和婚姻中的“门当户对”？",
   "q_vn": "(Suy nghĩ trước bài 3) Em nhìn nhận thế nào về “môn đăng hộ đối” trong tình cảm và hôn nhân?",
   "hint": "传统的门当户对 / 现在的门当户对 · 不单指……更包括…… · 有一定道理，但……",
   "sample": "传统的门当户对主要看家庭的经济条件和社会地位，而现在的门当户对不单指收入，更包括学历、性格和价值观。我觉得它有一定的道理，因为两个人差距太大，生活中容易产生矛盾。但是如果只看条件不看感情，婚姻也很难美满。",
   "sample_vn": "“Môn đăng hộ đối” truyền thống chủ yếu xem điều kiện kinh tế và địa vị xã hội của gia đình, còn bây giờ không chỉ là thu nhập mà còn gồm học vấn, tính cách và giá trị quan. Tôi thấy nó có lý nhất định, vì hai người chênh lệch quá lớn thì dễ nảy sinh mâu thuẫn. Nhưng nếu chỉ xem điều kiện mà không xem tình cảm, hôn nhân cũng khó hạnh phúc.",
   "note": "Mượn câu ví dụ của sách: 不单指……，更包括……."
  },
  {
   "q_zh": "（话题三）据福布斯和财富网站预测，到2025年，机器人医生将遍及美国90%的医院，取代目前人类医生80%的工作。如此看来，机器人医生将以迅雷不及掩耳之势“攻占”医院。对此，你有什么看法？关于机器人看病的现状，你们国家是什么样的？",
   "q_vn": "(Chủ đề 3) Theo dự báo của các trang Forbes và Fortune, đến năm 2025 bác sĩ robot sẽ có mặt ở 90% bệnh viện Mỹ, thay thế 80% công việc hiện nay của bác sĩ. Như vậy, bác sĩ robot sẽ “chiếm lĩnh” bệnh viện nhanh như chớp. Em nghĩ sao? Ở nước em, hiện trạng khám bệnh bằng robot thế nào?",
   "hint": "我觉得这个预测未免…… · 机器人可以帮医生……，但…… · 在越南，据我了解…… · 还处于起步阶段",
   "sample": "我觉得这个预测未免有点儿夸张。机器人确实可以帮医生看片子、分析数据，甚至做一些精细的手术，但看病不只是看数据，病人还需要医生的关心和沟通。在越南，据我了解，一些大医院已经开始用人工智能辅助诊断，不过整体来说还处于起步阶段，大部分时候还是由人类医生看病。",
   "sample_vn": "Tôi thấy dự báo này hơi phóng đại. Robot quả thật có thể giúp bác sĩ đọc phim, phân tích dữ liệu, thậm chí làm một số ca mổ tinh vi, nhưng khám bệnh không chỉ là xem dữ liệu, bệnh nhân còn cần sự quan tâm và trò chuyện của bác sĩ. Ở Việt Nam, theo tôi biết, một số bệnh viện lớn đã bắt đầu dùng trí tuệ nhân tạo hỗ trợ chẩn đoán, nhưng nhìn chung vẫn ở giai đoạn đầu, phần lớn vẫn do bác sĩ con người khám.",
   "note": "Nói về nước mình nên rào đón 据我了解 và nói chung chung — đừng đưa số liệu em không chắc. Ôn 未免 (Bài 1)."
  },
  {
   "q_zh": "（话题三 · 情景一）这几天，你身体很不舒服，便去医院检查。你拿着验血报告去找医生分析，推开诊室门，迎面走来的是一个机器人。你会放心让一个机器人给你看病吗？此时你会怎么想？怎么做？",
   "q_vn": "(Tình huống 1) Mấy hôm nay em thấy rất khó chịu nên đi khám. Em cầm phiếu xét nghiệm máu đi tìm bác sĩ, đẩy cửa phòng khám thì người bước tới là một con robot. Em có yên tâm để robot khám không? Lúc đó em nghĩ gì, làm gì?",
   "hint": "一开始肯定会吓一跳 · 多多少少有些不放心 · 先听听它怎么说 · 再请人类医生确认一下",
   "sample": "一开始我肯定会吓一跳，心里多多少少有些不放心。不过既然来了，我会先听听它怎么分析我的报告。如果它说得有道理，我也可以接受；如果问题比较严重，我还是会再请人类医生确认一下，这样更安心。",
   "sample_vn": "Lúc đầu chắc chắn tôi sẽ giật mình, trong lòng ít nhiều không yên tâm. Nhưng đã đến rồi thì tôi sẽ nghe xem nó phân tích phiếu xét nghiệm thế nào. Nếu nó nói có lý thì tôi cũng chấp nhận được; nếu vấn đề khá nghiêm trọng, tôi vẫn sẽ nhờ bác sĩ con người xác nhận lại cho yên tâm.",
   "note": "Kể phản ứng theo trình tự: cảm xúc đầu tiên → hành động → phương án dự phòng (如果……；如果……)."
  },
  {
   "q_zh": "（话题三 · 情景二）如果你的身体里长了一个肿瘤，即将为你做手术的是一个机器人医生，你能接受吗？你愿意将自己的健康甚至是生命交给机器人医生吗？为什么？",
   "q_vn": "(Tình huống 2) Nếu trong người em có một khối u, và người sắp mổ cho em là bác sĩ robot, em có chấp nhận không? Em có sẵn lòng giao sức khoẻ, thậm chí tính mạng mình cho bác sĩ robot không? Vì sao?",
   "hint": "如果……有人类医生在旁边……，我可以接受 · 机器人的手比人稳 · 但完全交给机器……",
   "sample": "如果有经验丰富的人类医生在旁边监督，我可以接受。机器人的手比人稳，不会累，做精细的手术也许更准确。但如果把生命完全交给机器，没有任何人负责，我是不愿意的，因为万一出了意外，谁来处理呢？",
   "sample_vn": "Nếu có bác sĩ con người giàu kinh nghiệm giám sát bên cạnh thì tôi chấp nhận được. Tay robot vững hơn tay người, không biết mệt, mổ những ca tinh vi có lẽ chính xác hơn. Nhưng nếu giao hẳn tính mạng cho máy mà không ai chịu trách nhiệm thì tôi không muốn, vì lỡ xảy ra sự cố thì ai xử lý?",
   "note": "Trả lời có điều kiện (如果……，我可以接受) nghe chín chắn hơn “có” hay “không” tuyệt đối."
  },
  {
   "q_zh": "（话题三 · 情景三）某研究表明，目前机器人医生的诊断正确率已超越人类医生。如果你去看病，机器人医生给出的诊断结果和人类医生的完全相反，你会相信谁的？",
   "q_vn": "(Tình huống 3) Một nghiên cứu cho thấy tỉ lệ chẩn đoán đúng của bác sĩ robot đã vượt bác sĩ con người. Nếu kết quả chẩn đoán của bác sĩ robot hoàn toàn trái ngược với của bác sĩ con người, em sẽ tin ai?",
   "hint": "两个都不会马上相信 · 再做一次检查 / 再找一位医生 · 正确率高不等于每次都对",
   "sample": "我两个都不会马上相信。正确率高并不意味着每一次都对，人类医生也可能出错。我会要求再做一次检查，或者再找一位医生看看，等结果比较一致了再做决定。毕竟这关系到自己的健康，不能马虎。",
   "sample_vn": "Tôi sẽ không tin ngay bên nào cả. Tỉ lệ đúng cao không có nghĩa lần nào cũng đúng, bác sĩ con người cũng có thể sai. Tôi sẽ yêu cầu làm thêm một lần xét nghiệm, hoặc tìm thêm một bác sĩ khác xem, đợi kết quả tương đối thống nhất rồi mới quyết định. Dù sao đây là sức khoẻ của mình, không thể qua loa.",
   "note": "Ôn 意味着 (Bài 3): 并不意味着 = không có nghĩa là. Sách in nhầm tình huống này là 情景一."
  },
  {
   "q_zh": "（话题四 1）如果AI婚配软件给你匹配了一个最理想的伴侣，但是你们谈了一段时间后分手了，接下来你会选择找排行榜上第二个适合做你伴侣的人吗？为什么？",
   "q_vn": "(Chủ đề 4 – 1) Nếu phần mềm ghép đôi AI tìm cho em người bạn đời lý tưởng nhất, nhưng quen một thời gian thì chia tay, tiếp theo em có chọn người đứng thứ hai trên bảng xếp hạng không? Vì sao?",
   "hint": "不会马上…… · 先想清楚分手的原因 · 排行榜只是参考 · 感情不是考试排名",
   "sample": "我不会马上去找第二个。连“最理想”的人都不合适，说明软件的排名多多少少有问题。我会先想清楚我们分手的真正原因，再决定要不要继续用这个软件。感情不是考试，不能按排名一个一个试。",
   "sample_vn": "Tôi sẽ không lập tức đi tìm người thứ hai. Đến người “lý tưởng nhất” còn không hợp, chứng tỏ bảng xếp hạng của phần mềm ít nhiều có vấn đề. Tôi sẽ nghĩ cho rõ nguyên nhân thật sự chia tay trước, rồi mới quyết định có tiếp tục dùng phần mềm hay không. Tình cảm không phải kỳ thi, không thể thử lần lượt theo thứ hạng.",
   "note": "连……都……，说明…… là cách lập luận rất mạnh."
  },
  {
   "q_zh": "（话题四 2）如果你使用AI婚配软件，会不会为了结识理想型伴侣而美化自己的人设？（比如在个人卫生、家务分配、人生选择等方面美化自己）",
   "q_vn": "(Chủ đề 4 – 2) Nếu dùng phần mềm ghép đôi AI, em có “tô đẹp” hình tượng của mình để quen được người lý tưởng không? (vd về vệ sinh cá nhân, phân chia việc nhà, lựa chọn cuộc sống)",
   "hint": "说实话，可能会有一点儿…… · 但不会刻意…… · 早晚会露馅 · 反倒影响匹配",
   "sample": "说实话，可能会稍稍美化一点儿，比如选一张好看的照片。但我不会刻意在家务、生活习惯这些问题上说假话，因为两个人见面相处以后早晚会露馅，而且数据不真实，匹配结果反倒不准确。",
   "sample_vn": "Nói thật thì có thể tôi sẽ tô đẹp một chút, ví dụ chọn một tấm ảnh đẹp. Nhưng tôi sẽ không cố tình nói dối về việc nhà, thói quen sinh hoạt, vì gặp nhau rồi sớm muộn cũng lộ, hơn nữa dữ liệu không thật thì kết quả ghép đôi lại càng không chính xác.",
   "note": "Ôn 稍稍, 反倒 (Bài 1); 露馅 = lộ tẩy."
  },
  {
   "q_zh": "（话题四 3）如果你在相亲时，一眼看中的心动对象和AI给你推荐的完美对象不同，你会如何选择？",
   "q_vn": "(Chủ đề 4 – 3) Nếu khi xem mắt, người em vừa nhìn đã rung động khác với đối tượng hoàn hảo AI gợi ý, em sẽ chọn thế nào? (Sách hỏi “心动女生”; ở đây nói chung “心动对象”.)",
   "hint": "我会先选择心动的那个人 · 有眼缘 / 来电 · 但不会完全不考虑…… · 相处一段时间再说",
   "sample": "我会先选择让我心动的那个人，因为来电的感觉是数据算不出来的。不过我也不会完全不考虑AI的建议，比如它提醒我们价值观差别大，我会特别注意。最后还是要相处一段时间，看两个人合不合得来。",
   "sample_vn": "Tôi sẽ chọn người khiến mình rung động trước, vì cảm giác “có điện” là thứ dữ liệu không tính ra được. Nhưng tôi cũng không hoàn toàn bỏ qua gợi ý của AI, ví dụ nó nhắc rằng giá trị quan hai người khác nhau nhiều thì tôi sẽ đặc biệt chú ý. Cuối cùng vẫn phải tiếp xúc một thời gian xem hai người có hợp nhau không.",
   "note": "Chọn một bên nhưng vẫn “giữ” ý của bên kia — cách trả lời cân bằng."
  },
  {
   "q_zh": "（辩题三）伴随着近些年人工智能技术的兴起，智能科技为人类生活带来众多便利，但同时也有人担心机器最终将超越人类，导致千万人失业，甚至威胁人类文明。辩论题：人工智能对人类来说，是利大于弊还是弊大于利？",
   "q_vn": "(Đề tranh luận 3) Trí tuệ nhân tạo mang lại nhiều tiện lợi, nhưng cũng có người lo máy móc sẽ vượt qua con người, khiến hàng chục triệu người thất nghiệp, thậm chí đe doạ nền văn minh. Đề: AI đối với loài người lợi nhiều hơn hại hay hại nhiều hơn lợi?",
   "hint": "我方认为利大于弊 · 首先…… · 其次…… · 至于失业问题…… · 关键在于人类怎么用",
   "sample": "我方认为人工智能利大于弊。首先，它把人们从辛苦、危险的工作中解放出来；其次，在医疗、交通、教育等领域，它让很多服务事半功倍。至于失业问题，毋庸讳言，一些岗位确实会被取代，但新的职业也会应运而生。说到底，工具本身没有好坏，关键在于人类怎么使用它。",
   "sample_vn": "Phe chúng tôi cho rằng AI lợi nhiều hơn hại. Thứ nhất, nó giải phóng con người khỏi những công việc vất vả, nguy hiểm; thứ hai, trong y tế, giao thông, giáo dục, nó giúp nhiều dịch vụ làm ít được nhiều. Còn chuyện thất nghiệp, phải thẳng thắn thừa nhận một số vị trí sẽ bị thay thế, nhưng nghề mới cũng sẽ ra đời. Nói cho cùng, công cụ tự thân không tốt không xấu, mấu chốt là con người dùng nó thế nào.",
   "note": "Mở đầu tranh luận: 我方认为…… · 首先 / 其次 · dùng 毋庸讳言 để chủ động nhận điểm yếu rồi phản bác. Ôn 说到底 (Bài 6)."
  },
  {
   "q_zh": "（辩题四）爱人离世后，如果有一个芯片记载着他/她所有的记忆与感情，你会让AI承载爱人的记忆继续陪你走下去吗？辩论题：当爱人离世之后，你是否会把他/她的记忆交给AI？",
   "q_vn": "(Đề tranh luận 4) Sau khi người yêu qua đời, nếu có một con chip ghi lại toàn bộ ký ức và tình cảm của người ấy, em có để AI mang ký ức đó tiếp tục đồng hành với mình không? Đề: Khi người yêu qua đời, em có giao ký ức của người ấy cho AI không?",
   "hint": "我方认为不会 / 会 · 再像也只是形似 · 无法真正走出悲伤 · 或者：可以给人安慰",
   "sample": "我不会。即便AI能模仿他的声音和说话方式，再像也只能形似，难以神似。如果一直活在过去，我反倒无法真正走出悲伤，开始新的生活。我宁可把回忆留在心里，带着他的爱好好生活下去。",
   "sample_vn": "Tôi sẽ không. Dù AI có bắt chước được giọng nói và cách nói chuyện của người ấy, giống đến đâu cũng chỉ là cái vỏ, khó có cái hồn. Nếu cứ sống mãi trong quá khứ, tôi lại không thể thật sự bước ra khỏi nỗi buồn để bắt đầu cuộc sống mới. Tôi thà giữ kỷ niệm trong lòng, mang theo tình yêu của người ấy mà sống thật tốt.",
   "note": "Đề nhạy cảm — nói nhẹ nhàng, dùng 宁可 (thà). Phe ngược lại có thể nói: 在最难过的时候，它能给人一些安慰."
  },
  {
   "q_zh": "（明察暗访 · 调查一）请设计一份问卷，请朋友谈谈对app获取个人隐私数据的看法：安装app时是否会阅读用户协议？是否觉得app获取了过多的权限？有些app不授权便不能使用，你怎么看？大数据时代个人隐私泄露可能带来哪些危害？",
   "q_vn": "(Điều tra 1) Thiết kế bảng hỏi, mời bạn bè nói về việc app thu thập dữ liệu riêng tư: khi cài app có đọc thoả thuận người dùng không? Có thấy app đòi quá nhiều quyền không? App không cấp quyền thì không dùng được — em nghĩ sao? Lộ thông tin cá nhân thời dữ liệu lớn có thể gây hại gì?",
   "hint": "我一共调查了……人 · 大多数人…… · 只有少数人…… · 由此可见……",
   "sample": "我一共调查了十位朋友。结果显示，大多数人安装app时从来不看用户协议，因为太长了；八个人觉得app获取的权限太多，比如一个手电筒软件也要读取通讯录。对于不授权就不能用的做法，大家多多少少都有些不满。由此可见，提高个人隐私保护意识已经刻不容缓。",
   "sample_vn": "Tôi đã khảo sát tổng cộng mười người bạn. Kết quả cho thấy phần lớn khi cài app chưa bao giờ đọc thoả thuận người dùng vì quá dài; tám người thấy app đòi quá nhiều quyền, ví dụ một phần mềm đèn pin cũng đòi đọc danh bạ. Với cách làm không cấp quyền thì không dùng được, ai cũng ít nhiều bất mãn. Từ đó có thể thấy nâng cao ý thức bảo vệ quyền riêng tư đã là việc cấp bách.",
   "note": "Số liệu trong bài mẫu là ví dụ minh hoạ — khi báo cáo thật em dùng kết quả em tự thu được. Ôn 由此可见 (Bài 5)."
  },
  {
   "q_zh": "（明察暗访 · 调查二）据第44次《中国互联网发展状况统计报告》显示，44.4%的网民曾遭遇网络安全问题。请收集资料，向人们宣传隐私保护的重要性和方法：如何理性看待大数据对个人信息的收集？你打算怎么宣传？隐私保护的方法有哪些？",
   "q_vn": "(Điều tra 2) Theo Báo cáo thống kê lần thứ 44 về tình hình phát triển Internet Trung Quốc, 44,4% người dùng mạng từng gặp sự cố an ninh mạng. Hãy thu thập tư liệu để tuyên truyền tầm quan trọng và cách bảo vệ quyền riêng tư: nhìn nhận lý trí việc dữ liệu lớn thu thập thông tin cá nhân thế nào? Em định tuyên truyền ra sao? Có những cách bảo vệ nào?",
   "hint": "理性看待：有好处也有风险 · 宣传方式：做短视频 / 海报 · 方法：不随便授权、设定复杂密码、不乱点链接",
   "sample": "首先，我们要理性看待大数据：合理收集个人信息能让服务更方便，但过度收集就有泄露的风险。我打算做一个短视频，用身边真实的例子来宣传。保护隐私的方法其实不难：不随便给app授权，给账号设定复杂的密码，不乱点陌生链接，也不在网上晒自己的证件和住址。",
   "sample_vn": "Trước hết, cần nhìn dữ liệu lớn một cách lý trí: thu thập thông tin hợp lý giúp dịch vụ tiện hơn, nhưng thu thập quá mức thì có nguy cơ lộ lọt. Tôi định làm một video ngắn, dùng ví dụ thật quanh mình để tuyên truyền. Cách bảo vệ quyền riêng tư thật ra không khó: không tuỳ tiện cấp quyền cho app, đặt mật khẩu phức tạp cho tài khoản, không bấm bừa đường link lạ, cũng không khoe giấy tờ và địa chỉ nhà lên mạng.",
   "note": "Trả lời đủ 3 ý theo đúng 3 câu hỏi gợi ý; dùng 设定密码 vừa học."
  },
  {
   "q_zh": "（明察暗访 · 调查三）你对靠AI人工智能“找对象”怎么看？请采访几个朋友：你觉得通过AI匹配和亲朋好友介绍，哪种更可靠？有人认为AI匹配更容易找到门当户对的伴侣，你同意吗？你对大数据相亲有担忧吗？（另可用书中14项“是／否”表格统计）",
   "q_vn": "(Điều tra 3) Em nghĩ sao về việc nhờ AI “tìm đối tượng”? Phỏng vấn vài người bạn: AI ghép đôi và người thân bạn bè giới thiệu, cách nào đáng tin hơn? Có người cho rằng AI dễ tìm được người môn đăng hộ đối hơn, em có đồng ý không? Em có lo ngại gì về xem mắt bằng dữ liệu lớn? (Có thể thống kê thêm bằng bảng 14 mục “có/không” trong sách.)",
   "hint": "采访结果显示…… · 多数人认为亲友介绍更可靠，因为…… · 担忧主要是隐私泄露和信息不真实",
   "sample": "我采访了六个朋友。采访结果显示，四个人认为亲朋好友介绍更可靠，因为介绍人了解双方；两个人觉得AI匹配效率更高。关于“门当户对”，大家都觉得AI只能看条件，看不出性格合不合得来。至于担忧，主要是两点：一是个人隐私可能泄露，二是匹配效果关键要看信息是否真实。",
   "sample_vn": "Tôi đã phỏng vấn sáu người bạn. Kết quả cho thấy bốn người cho rằng người thân bạn bè giới thiệu đáng tin hơn vì người giới thiệu hiểu cả hai bên; hai người thấy AI ghép đôi hiệu quả hơn. Về “môn đăng hộ đối”, mọi người đều thấy AI chỉ xem được điều kiện, không thấy được tính cách có hợp nhau không. Còn lo ngại thì chủ yếu hai điểm: một là thông tin cá nhân có thể bị lộ, hai là hiệu quả ghép đôi phụ thuộc vào thông tin có thật hay không.",
   "note": "Báo cáo phỏng vấn: 采访结果显示 + số người + lý do; nêu lo ngại bằng 一是……，二是…… (ôn 一则……二则, Bài 2). Số liệu là ví dụ minh hoạ."
  }
 ]
};

var listenExamData = {
 "intro": "Đề nghe dạng HSK 6 chỉ phát <b>một lượt</b>: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu. Sách không có file nghe nên đây là bài tự soạn theo chủ đề bài khoá, máy đọc.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề 顶石中文 Bài 12 (AI相亲, 机器人医生)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "你最近用的那个交友软件怎么样？"
    },
    {
     "sp": "男",
     "zh": "给我匹配了好几个，见面以后发现都不来电。看来数据也不是万能的。"
    }
   ],
   "q": "男的对交友软件是什么看法？",
   "qvn": "Người đàn ông nghĩ gì về ứng dụng kết bạn?",
   "opts": [
    "非常满意",
    "觉得数据不是万能的",
    "准备推荐给朋友",
    "已经找到了女朋友"
   ],
   "ans": 1,
   "why": "看来数据也不是万能的 = xem ra dữ liệu cũng không phải vạn năng; gặp mấy người đều 不来电.",
   "words": [
    "匹配",
    "来电"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "听说你表姐结婚了？是相亲认识的吗？"
    },
    {
     "sp": "女",
     "zh": "不是。两家虽然门当户对，可他们是在一次朋友聚会上偶遇的，一见面就很有眼缘。"
    }
   ],
   "q": "女的表姐是怎么认识丈夫的？",
   "qvn": "Chị họ của người phụ nữ quen chồng thế nào?",
   "opts": [
    "通过AI相亲",
    "父母介绍",
    "在网上认识",
    "在朋友聚会上偶遇"
   ],
   "ans": 3,
   "why": "在一次朋友聚会上偶遇的 — đáp án D; câu hỏi “是相亲认识的吗” bị phủ định bằng 不是.",
   "words": [
    "门当户对",
    "偶遇",
    "眼缘"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "这个软件居然要我填收入、有没有房，还问想不想要孩子。"
    },
    {
     "sp": "男",
     "zh": "这些问题当面问挺尴尬的，提前填好反倒省事。不过你也要注意，别泄露太多隐私。"
    }
   ],
   "q": "男的认为提前填这些问题有什么好处？",
   "qvn": "Người đàn ông cho rằng điền trước những câu hỏi này có lợi gì?",
   "opts": [
    "可以避免当面问的尴尬",
    "能赚到钱",
    "能保证找到对象",
    "能保护隐私"
   ],
   "ans": 0,
   "why": "当面问挺尴尬的，提前填好反倒省事 → tránh ngượng khi hỏi trực tiếp. Còn 隐私 là điều anh ta nhắc cẩn thận.",
   "words": [
    "尴尬",
    "反倒"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "王老师，我按您教的方法练了一个月，好像还是没什么进步。"
    },
    {
     "sp": "女",
     "zh": "师傅领进门，修行靠个人。方法我已经教给你了，关键是要每天坚持，别三天打鱼两天晒网。"
    }
   ],
   "q": "女的是什么意思？",
   "qvn": "Ý của người phụ nữ là gì?",
   "opts": [
    "她教的方法不对",
    "她不想再教了",
    "学生要靠自己坚持练习",
    "学生应该换个老师"
   ],
   "ans": 2,
   "why": "师傅领进门，修行靠个人 + 关键是要每天坚持 → học trò phải tự kiên trì luyện.",
   "words": [
    "师傅领进门，修行靠个人"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "据说日本有个地方在集体相亲活动中引入了AI，成功率提高了不少。"
    },
    {
     "sp": "男",
     "zh": "提高了多少？"
    },
    {
     "sp": "女",
     "zh": "百分之十六左右。不过牵手以后能不能走到最后，谁也不敢打包票。"
    }
   ],
   "q": "引入AI以后，集体相亲的成功率怎么样？",
   "qvn": "Sau khi áp dụng AI, tỉ lệ thành công của xem mắt tập thể thế nào?",
   "opts": [
    "下降了百分之十六",
    "提高了百分之十六左右",
    "提高了百分之六十",
    "没有什么变化"
   ],
   "ans": 1,
   "why": "百分之十六左右 = khoảng 16%, và là 提高 (tăng).",
   "words": [
    "引入",
    "打包票"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "我看新闻说，机器人医生的诊断比人类医生还准，以后看病我就找机器人。"
    },
    {
     "sp": "女",
     "zh": "看似准确的诊断也可能出错，更何况看病不只是看数据，医生的关心对病人也很重要。"
    }
   ],
   "q": "女的对机器人医生是什么态度？",
   "qvn": "Người phụ nữ có thái độ thế nào với bác sĩ robot?",
   "opts": [
    "完全支持",
    "不相信任何医生",
    "认为人类医生不重要",
    "有保留意见"
   ],
   "ans": 3,
   "why": "看似准确……也可能出错，更何况…… → không phản đối hẳn nhưng còn dè dặt (有保留意见).",
   "words": [
    "看似",
    "何况"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ/cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói.",
 "items": [
  {
   "scene": "Bạn thân kể vừa đăng ký một ứng dụng hẹn hò dùng AI ghép đôi, hỏi em nghĩ sao.",
   "a": {
    "sp": "朋友",
    "zh": "我刚下载了一个AI相亲软件，说能帮我找到匹配度最高的人，你觉得靠谱吗？",
    "vn": "Mình vừa tải một ứng dụng xem mắt AI, nói là giúp tìm người có độ phù hợp cao nhất, cậu thấy có đáng tin không?"
   },
   "need": [
    "Dùng 看似……其实……",
    "Đưa một lời khuyên (不妨……)"
   ],
   "sample": "这种软件看似方便，其实只能帮你认识人，合不合适还得见了面才知道。你不妨先聊聊，别太早下结论。",
   "samplePy": "Zhè zhǒng ruǎnjiàn kànsì fāngbiàn, qíshí zhǐ néng bāng nǐ rènshi rén, hé bu héshì hái děi jiàn le miàn cái zhīdao. Nǐ bùfáng xiān liáoliao, bié tài zǎo xià jiélùn.",
   "sampleVn": "Loại phần mềm này trông thì tiện, thực ra chỉ giúp cậu quen người thôi, hợp hay không phải gặp rồi mới biết. Cậu cứ thử nói chuyện trước, đừng vội kết luận.",
   "tip": "看似……其实…… giúp vừa thừa nhận vừa chuyển ý nhẹ nhàng; 不妨 (Bài 2) để khuyên mềm mỏng."
  },
  {
   "scene": "Mẹ giục em đi xem mắt, bảo nhà đối phương “môn đăng hộ đối” với nhà mình.",
   "a": {
    "sp": "妈妈",
    "zh": "王阿姨的儿子跟你同岁，两家门当户对，你就去见一面吧！",
    "vn": "Con trai cô Vương bằng tuổi con, hai nhà môn đăng hộ đối, con đi gặp một lần đi!"
   },
   "need": [
    "Dùng 门当户对",
    "Dùng 即便……也……"
   ],
   "sample": "妈，我知道他家跟咱们门当户对，可即便条件再合适，也得我们俩合得来才行啊。我可以去见一面，但成不成您别勉强。",
   "samplePy": "Mā, wǒ zhīdao tā jiā gēn zánmen méndāng-hùduì, kě jíbiàn tiáojiàn zài héshì, yě děi wǒmen liǎ hé de lái cái xíng a. Wǒ kěyǐ qù jiàn yí miàn, dàn chéng bu chéng nín bié miǎnqiǎng.",
   "sampleVn": "Mẹ ơi, con biết nhà anh ấy môn đăng hộ đối với nhà mình, nhưng dù điều kiện hợp đến đâu thì cũng phải hai đứa hợp nhau mới được. Con có thể đi gặp một lần, nhưng thành hay không mẹ đừng ép con.",
   "tip": "Thừa nhận ý mẹ trước (我知道……), rồi mới dùng 即便……也…… để nêu quan điểm — lễ phép mà rõ ràng."
  },
  {
   "scene": "Đồng nghiệp hỏi vì sao em không tiếp tục hẹn hò với người được ứng dụng ghép đôi.",
   "a": {
    "sp": "同事",
    "zh": "那个软件不是说你们匹配度有九十分吗？怎么不继续了？",
    "vn": "Phần mềm chẳng phải nói hai người hợp tới 90 điểm sao? Sao không tiếp tục?"
   },
   "need": [
    "Dùng 不来电",
    "Dùng 多多少少 hoặc 反之"
   ],
   "sample": "分数是挺高的，可我就是对他不来电。聊了几次，多多少少觉得有点儿勉强，还不如早点说清楚。",
   "samplePy": "Fēnshù shì tǐng gāo de, kě wǒ jiùshì duì tā bù láidiàn. Liáo le jǐ cì, duōduōshǎoshǎo juéde yǒudiǎnr miǎnqiǎng, hái bùrú zǎo diǎn shuō qīngchu.",
   "sampleVn": "Điểm thì cao thật, nhưng mình cứ không có cảm giác với anh ấy. Nói chuyện mấy lần, ít nhiều thấy hơi gượng ép, thà nói rõ sớm còn hơn.",
   "tip": "不来电 là khẩu ngữ tự nhiên khi kể chuyện tình cảm; 还不如 = thà … còn hơn."
  },
  {
   "scene": "Bạn lo vì ứng dụng hẹn hò hỏi quá nhiều thông tin riêng tư (thu nhập, chuyện sinh con).",
   "a": {
    "sp": "朋友",
    "zh": "这个软件连我想不想要孩子都问，是不是太过分了？",
    "vn": "Phần mềm này đến chuyện mình có muốn có con không cũng hỏi, có quá đáng quá không?"
   },
   "need": [
    "Dùng 毋庸讳言",
    "Dùng 尴尬"
   ],
   "sample": "毋庸讳言，提前了解这些问题能避免见面时的尴尬，但你也要注意保护隐私，不想回答的就别填。",
   "samplePy": "Wúyōng-huìyán, tíqián liǎojiě zhèxiē wèntí néng bìmiǎn jiànmiàn shí de gān'gà, dàn nǐ yě yào zhùyì bǎohù yǐnsī, bù xiǎng huídá de jiù bié tián.",
   "sampleVn": "Phải nói thẳng là tìm hiểu trước những vấn đề này giúp tránh ngượng khi gặp mặt, nhưng cậu cũng phải chú ý bảo vệ quyền riêng tư, cái gì không muốn trả lời thì đừng điền.",
   "tip": "毋庸讳言 thừa nhận mặt tốt trước, 但 chuyển sang lời nhắc — đúng kiểu lập luận của bài khoá."
  },
  {
   "scene": "Em gái hỏi em làm sao để tìm được người phù hợp với mình.",
   "a": {
    "sp": "妹妹",
    "zh": "姐，现在相亲的方法这么多，到底怎样才能找到对的人啊？",
    "vn": "Chị ơi, bây giờ có bao nhiêu cách xem mắt, rốt cuộc làm sao mới tìm được đúng người?"
   },
   "need": [
    "Dùng 茫茫人海",
    "Dùng 师傅领进门，修行靠个人"
   ],
   "sample": "茫茫人海中，别人介绍也好，AI匹配也好，都只是师傅领进门，修行还得靠你自己。最重要的是真心去了解对方。",
   "samplePy": "Mángmáng rénhǎi zhōng, biérén jièshào yě hǎo, AI pǐpèi yě hǎo, dōu zhǐshì shīfu lǐng jìn mén, xiūxíng hái děi kào nǐ zìjǐ. Zuì zhòngyào de shì zhēnxīn qù liǎojiě duìfāng.",
   "sampleVn": "Giữa biển người mênh mông, người khác giới thiệu cũng được, AI ghép đôi cũng được, đều chỉ là thầy dẫn vào cửa, tu hành vẫn phải do em. Quan trọng nhất là thật lòng tìm hiểu đối phương.",
   "tip": "A也好，B也好，都…… = dù A hay B thì đều …; lồng tục ngữ vào câu như bài khoá."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b> — không có câu sai. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài khoá là văn nghị luận báo chí, nhiều từ văn viết (日趋, 抑或, 基于, 即便, 毋庸讳言, 看似); khi nói chuyện thường ngày thì dùng từ khẩu ngữ tương ứng (越来越, 还是, 根据, 就算, 说实话, 看起来).",
 "items": [
  {
   "scene": "Em viết bài bình luận đăng báo về xem mắt bằng AI.",
   "a": "基于数据分析的匹配看似精准，实则难以神似。",
   "b": "靠数据配对，看着挺准，其实根本不像那么回事。",
   "better": "a",
   "why": "Văn báo chí dùng 基于, 看似, 实则, 难以神似. Câu b (挺准, 根本不像那么回事) là khẩu ngữ khi tán gẫu."
  },
  {
   "scene": "Em nhắn tin cho bạn thân kể về buổi xem mắt.",
   "a": "经分析比对，本人与该男士匹配度较低，故不再交往。",
   "b": "那人我真不来电，算了吧。",
   "better": "b",
   "why": "Nhắn tin bạn thân dùng khẩu ngữ: 不来电, 算了吧. Câu a giống báo cáo hành chính, nghe rất buồn cười trong tin nhắn."
  },
  {
   "scene": "Em trình bày kết quả điều tra (明察暗访) trước lớp.",
   "a": "调查结果显示，六成受访者对大数据相亲持观望态度。",
   "b": "我问了问，好多人都觉得这玩意儿不太靠谱。",
   "better": "a",
   "why": "Báo cáo trước lớp cần trang trọng, có số liệu: 调查结果显示, 受访者, 持观望态度. Câu b quá suồng sã (这玩意儿)."
  },
  {
   "scene": "Em giải thích cho bà nội về ứng dụng hẹn hò.",
   "a": "奶奶，当今社会婚恋软件应运而生，基于算法进行精准匹配。",
   "b": "奶奶，现在手机上有软件能帮人找对象，它会自己算谁跟谁合适。",
   "better": "b",
   "why": "Nói với người lớn tuổi cần đơn giản, gần gũi. Câu a toàn từ văn viết (应运而生, 基于算法), bà khó hiểu."
  },
  {
   "scene": "Em phát biểu mở đầu trong buổi tranh luận (辩题三).",
   "a": "毋庸讳言，人工智能在医疗、交通等领域的作用日趋重要。",
   "b": "说实话，AI现在挺厉害的，看病开车都行。",
   "better": "a",
   "why": "Tranh luận chính thức dùng văn viết: 毋庸讳言, 领域, 日趋重要. Câu b là cách nói chuyện thường ngày."
  },
  {
   "scene": "Một người lạ giúp em nhặt đồ rơi trên tàu điện ngầm.",
   "a": "素不相识，承蒙相助，不胜感激。",
   "b": "太谢谢您了！",
   "better": "b",
   "why": "Lời cảm ơn nhanh với người lạ dùng câu ngắn, tự nhiên. Câu a là văn viết cổ kính, chỉ hợp thư cảm ơn trang trọng."
  }
 ]
};

var retellData = {
 "intro": "Kể lại bài khoá bằng lời của chính em, <b>KHÔNG đọc thuộc lòng</b>. Bài là văn nghị luận dạng “chính – phản”: nêu bối cảnh → mặt mạnh của AI (nguyên lý, cách làm, ví dụ) → câu hỏi chuyển ý → mặt hạn chế → kết luận. Nhìn câu gợi ý và từ cần dùng, bấm ghi âm rồi nói liền một mạch.",
 "outline": [
  {
   "step": "为什么现在的交往方式显得有些盲目？",
   "cue": "在……日趋便利的当今社会 · 无论是偶遇，还是刻意安排 · 对于奔着婚姻目标去的双方来说 · 多多少少显得有些盲目 · AI的介入便应运而生",
   "words": [
    "日趋",
    "偶遇",
    "刻意",
    "开启",
    "奔",
    "盲目",
    "结局",
    "介入",
    "应运而生"
   ]
  },
  {
   "step": "DNA相亲的原理是什么？",
   "cue": "借助AI的DNA相亲出现已有时日 · 起初的原理是…… · 抗原差异性大，吸引力就强（有眼缘）· 反之则弱（不来电）",
   "words": [
    "时日",
    "相容性",
    "抗原",
    "匹配",
    "眼缘",
    "反之",
    "俗称",
    "来电"
   ]
  },
  {
   "step": "AI婚恋软件能做些什么？",
   "cue": "通过事先设计并提取的问题 · 进行一番全方位的交互梳理 · 分析比对 · 避免当面谈论时的尴尬 · 筛选 / 匹配 / 抑或 · 受到……的青睐",
   "words": [
    "提取",
    "一番",
    "全方位",
    "交互",
    "梳理",
    "比对",
    "尴尬",
    "筛选",
    "抑或",
    "适婚",
    "青睐"
   ]
  },
  {
   "step": "文章举了什么例子？",
   "cue": "日本爱媛县 · 从2008年开始…… · 从2011年开始引入AI · 相亲成功率提高了16%",
   "words": [
    "引入",
    "筛选",
    "匹配"
   ]
  },
  {
   "step": "作者对AI相亲有哪些保留意见？",
   "cue": "基于数据分析的“门当户对”真的……吗？· 毋庸讳言，作用再大，也只能…… · 即便……也…… · 更何况……活生生的人 · 只能形似，难以神似",
   "words": [
    "基于",
    "门当户对",
    "美满",
    "姻缘",
    "毋庸讳言",
    "局限",
    "即便",
    "原生家庭",
    "何况",
    "活生生",
    "形似",
    "神似",
    "轮廓"
   ]
  },
  {
   "step": "作者最后的结论是什么？",
   "cue": "从素不相识到…… · 看似事半功倍，难免要接受…… · 无法为爱情婚姻打包票 · 诚心地经营 · 方向盘永远由你掌握 · 在茫茫人海中……",
   "words": [
    "素不相识",
    "看似",
    "事半功倍",
    "严峻",
    "打包票",
    "质保卡",
    "诚心",
    "设定",
    "方向盘",
    "茫茫人海"
   ]
  }
 ],
 "checklist": [
  "Kể đủ 6 phần theo đúng mạch “chính – phản” của bài (bối cảnh → nguyên lý → cách làm → ví dụ → hạn chế → kết luận) chưa?",
  "Có giải thích được 有眼缘 và 不来电 bằng lời của mình không?",
  "Có nhắc ví dụ tỉnh Ehime (爱媛县) và con số 16% không?",
  "Có dùng câu hỏi chuyển ý 基于……真的……吗？ và 毋庸讳言 khi sang phần hạn chế không?",
  "Có dùng ít nhất 4 thành ngữ của bài (应运而生, 门当户对, 栩栩如生, 事半功倍, 打包票, 茫茫人海…) và kể bằng LỜI MÌNH chứ không đọc thuộc?"
 ]
};

var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 一）",
  "vn": "Dùng các từ cho sẵn điền vào chỗ trống (Bài tập củng cố 1). Sách không in đáp án — đáp án dưới đây do cô/thầy tự giải.",
  "tu": [
   "栩栩如生",
   "筛选",
   "一番",
   "事半功倍",
   "入木三分"
  ],
  "cau": [
   {
    "s": "他的眼光非常独到，无论分析什么事情都＿＿。",
    "dap": [
     "入木三分"
    ],
    "giai": "Phân tích sâu sắc → 入木三分 (现多比喻分析问题很深刻). 眼光独到 là manh mối."
   },
   {
    "s": "“台上一分钟，台下十年功。”学京剧他是下了＿＿苦功夫的。",
    "dap": [
     "一番"
    ],
    "giai": "下了一番苦功夫 = đã bỏ ra một phen khổ luyện (词语搭配: 下一番功夫)."
   },
   {
    "s": "他学画才一年多，进步神速，你看这金鱼画得真是＿＿。",
    "dap": [
     "栩栩如生"
    ],
    "giai": "Tranh cá vàng vẽ giống như thật → 画得栩栩如生 (hình tượng nghệ thuật)."
   },
   {
    "s": "我们在学习中要善于摸索规律，这样才能收到＿＿的效果。",
    "dap": [
     "事半功倍"
    ],
    "giai": "Nắm quy luật → làm ít được nhiều: 收到事半功倍的效果."
   },
   {
    "s": "竞争就是企业要经过市场的＿＿，适合的才能生存下来。",
    "dap": [
     "筛选"
    ],
    "giai": "Thị trường loại bỏ dần, giữ lại cái phù hợp → 市场的筛选 (通过淘汰的方法挑选)."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "单项选择（趁热打铁 二）",
  "vn": "Chọn đáp án đúng (Bài tập củng cố 2). Sách không in đáp án — đáp án dưới đây do cô/thầy tự giải.",
  "cau": [
   {
    "s": "人的一生不可能总是一帆风顺，我们都难免会经历生活的（ ）考验。",
    "opts": [
     "严厉",
     "严峻",
     "严格",
     "严肃"
    ],
    "ans": 1,
    "giai": "严峻的考验 = thử thách khắc nghiệt (kết hợp cố định, như bài khoá). 严厉 = nghiêm khắc (người); 严格 = chặt chẽ (yêu cầu, quản lý); 严肃 = nghiêm túc (thái độ, không khí)."
   },
   {
    "s": "发现问题之后，我们要进行系统（ ）和深入分析，进而有针对性地提出整改意见。",
    "opts": [
     "疏通",
     "整理",
     "梳理",
     "清理"
    ],
    "ans": 2,
    "giai": "Hệ thống lại, phân tích vấn đề → 系统梳理 (梳理 = 对事物进行整理、分析). 整理 thiên về sắp xếp đồ đạc, tài liệu; 疏通 = khơi thông; 清理 = dọn dẹp."
   },
   {
    "s": "在学习中，老师要引导学生开动脑筋、举一反三，这样才能收到（ ）的效果。",
    "opts": [
     "栩栩如生",
     "事半功倍",
     "入木三分",
     "应运而生"
    ],
    "ans": 1,
    "giai": "收到事半功倍的效果 = đạt hiệu quả làm ít được nhiều. Ba thành ngữ còn lại không đi với 效果."
   },
   {
    "s": "她总是（ ）地去模仿别人，结果失去了自己的特色，人也越来越焦虑。",
    "opts": [
     "在意",
     "随意",
     "故意",
     "刻意"
    ],
    "ans": 3,
    "giai": "刻意模仿 = cố công bắt chước (词语搭配). 故意 thiên về cố ý làm điều xấu với người khác; 随意 = tuỳ tiện; 在意 = để tâm (không làm trạng ngữ kiểu này)."
   },
   {
    "s": "不要（ ）这两家公司的冲突，否则它会给你带来不必要的麻烦。",
    "opts": [
     "进入",
     "走入",
     "介入",
     "步入"
    ],
    "ans": 2,
    "giai": "Chen vào can thiệp xung đột của người khác → 介入. 进入 / 走入 / 步入 đều là “đi vào” một nơi hay giai đoạn (步入社会), không dùng cho xung đột."
   },
   {
    "s": "人类的祖先学会制造使用铁器，这（ ）了文明的新时代。",
    "opts": [
     "开启",
     "启发",
     "启动",
     "发动"
    ],
    "ans": 0,
    "giai": "开启……新时代 = mở ra thời đại mới. 启发 = gợi mở (suy nghĩ); 启动 = khởi động (máy, dự án); 发动 = phát động (chiến tranh, quần chúng)."
   }
  ]
 },
 {
  "kieu": "gx",
  "dapSgk": false,
  "de": "用所给的词语回答问题（趁热打铁 三）",
  "vn": "Dùng từ cho sẵn trả lời câu hỏi (dựa vào nội dung bài khoá). Sách không in đáp án — dưới đây là câu trả lời mẫu, em diễn đạt khác vẫn được nếu dùng đúng từ và đúng nội dung.",
  "cau": [
   {
    "s": "人工智能为什么会介入感情？（奔着）",
    "tu": "奔着",
    "dap": "因为对于奔着婚姻目标去的双方来说，偶遇、刻意安排或者微信“摇一摇”这些交往方式多多少少显得有些盲目，浪漫的开始往往无法带来理想的结局，于是AI的介入便应运而生。",
    "giai": "Đúng đoạn 1 của bài: cách làm quen “mù quáng” với người muốn kết hôn → AI ra đời. 奔着 + 婚姻目标 + 去."
   },
   {
    "s": "什么叫“不来电”？（有眼缘）",
    "tu": "有眼缘",
    "dap": "按照DNA相亲的原理，如果双方组织相容性抗原的差异性大，两性之间的吸引力就强，这叫“有眼缘”；反之，吸引力弱，就是俗称的“不来电”，也就是两个人对彼此没有喜欢的感觉。",
    "giai": "Giải thích qua cặp đối 有眼缘 ↔ 不来电 trong đoạn 2; thêm nghĩa thường: không có cảm giác thích nhau."
   },
   {
    "s": "“门当户对”可以促成美满姻缘吗？（反之）",
    "tu": "反之",
    "dap": "不一定。门当户对只能说明两个人的条件相当，如果双方真心相爱、诚心经营，婚姻才可能美满；反之，即便条件再相配，婚姻也难以幸福。",
    "giai": "Ý tác giả: dữ liệu “môn đăng hộ đối” chưa đủ; 反之 nêu trường hợp không có tình cảm, không vun đắp."
   },
   {
    "s": "AI匹配技术可以为婚姻“打包票”吗？（看似）",
    "tu": "看似",
    "dap": "不可以。AI匹配看似事半功倍，但冷冰冰的数据只能画出一个人大致的轮廓，难以神似，两个人还要接受线下相处的严峻考验。大数据只是提供了一个机会，无法为婚姻“打包票”。",
    "giai": "Tóm đoạn cuối: 看似事半功倍 → 难免要接受线下相处的严峻考验 → 无法打包票."
   }
  ]
 }
];

