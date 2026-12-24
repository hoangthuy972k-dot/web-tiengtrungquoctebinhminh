// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 7: 碳排放的“蛋糕”怎么切？ (Chia “chiếc bánh” phát thải carbon thế nào?)
// 第3单元 环保篇 · 课文一 · Nguồn: 顶石中文 高级汉语综合教程 (tr. PDF 89–99; 学以致用 tr. 122–130: 众说纷纭（一）, 妙笔生花（一）)
// 35 từ mới (* = từ mở rộng) · 8 điểm 重点句型与词汇 + 5 成语 · 4 phần 趁热打铁
// Ôn xoáy ốc: ví dụ và bài tập lồng ngữ pháp 顶石 Bài 1–6 (未免, 按说, 并非, 反倒, 话又说回来, 越发, 关键在于, 一则……二则……, 何苦, 无非, 想方设法, 以……居多, 落叶归根, 得益于, 说白了…)
// SINH bằng script từ bản soạn — sách không có đáp án: mọi đáp án là đáp án tự giải
// ══════════════════════════════════════════

var vocabData = [
 {
  "zh": "商定",
  "py": "shāngdìng",
  "pos": "Động từ",
  "vn": "bàn bạc rồi thống nhất, thoả thuận quyết định",
  "hv": "thương định",
  "em": "🤝",
  "explain": [
   "Bàn bạc với nhau rồi đi đến quyết định (商量决定): 我们应当共同商定处理办法 — chúng ta nên cùng nhau bàn bạc để quyết định cách xử lý. Nhấn mạnh KẾT QUẢ: đã thống nhất xong, không còn là đang bàn.",
   "Phân biệt: 商量 = bàn bạc (quá trình, khẩu ngữ, có thể 商量商量); 协商 = hiệp thương, thương lượng (quá trình, trang trọng); 商定 = đã bàn xong và chốt lại (kết quả). Vì thế 双方商定下周再谈 đúng, còn *我们商定商定 thì sai. Văn viết, hay gặp trong tin thời sự, văn bản hợp đồng."
  ],
  "usage": "商定 + 方案 / 时间 / 价格 / 办法; 双方商定 + V (双方商定下周举行会谈); 经……商定. (từ mở rộng *)",
  "collo": [
   "商定方案",
   "共同商定",
   "双方商定",
   "商定时间"
  ],
  "exList": [
   {
    "zh": "国际社会希望在本次大会上商定下一步温室气体减排的方案，就2012到2020年全球应对气候变化问题达成一项新协议。",
    "vn": "Cộng đồng quốc tế hi vọng tại hội nghị lần này sẽ thống nhất được phương án cắt giảm khí nhà kính cho giai đoạn tới, đạt được một thoả thuận mới về việc toàn cầu ứng phó biến đổi khí hậu giai đoạn 2012–2020.",
    "py": "Guójì shèhuì xīwàng zài běn cì dàhuì shàng shāngdìng xià yí bù wēnshì qìtǐ jiǎnpái de fāng'àn, jiù 2012 dào 2020 nián quánqiú yìngduì qìhòu biànhuà wèntí dáchéng yí xiàng xīn xiéyì."
   },
   {
    "zh": "经过一个下午的讨论，两家公司终于商定了合作的具体条件。",
    "vn": "Sau cả buổi chiều thảo luận, hai công ty cuối cùng đã thống nhất được các điều kiện hợp tác cụ thể.",
    "py": "Jīngguò yí ge xiàwǔ de tǎolùn, liǎng jiā gōngsī zhōngyú shāngdìng le hézuò de jùtǐ tiáojiàn."
   },
   {
    "zh": "婚礼的日子是两家父母一起商定的，谁也没有意见。",
    "vn": "Ngày cưới là do bố mẹ hai bên cùng bàn rồi chốt, chẳng ai có ý kiến gì.",
    "py": "Hūnlǐ de rìzi shì liǎng jiā fùmǔ yìqǐ shāngdìng de, shuí yě méiyǒu yìjiàn."
   }
  ],
  "colloFull": [
   {
    "zh": "商定方案",
    "vn": "thống nhất phương án",
    "py": "Shāngdìng fāng'àn"
   },
   {
    "zh": "共同商定",
    "vn": "cùng nhau bàn bạc quyết định",
    "py": "Gòngtóng shāngdìng"
   },
   {
    "zh": "双方商定",
    "vn": "hai bên thoả thuận",
    "py": "Shuāngfāng shāngdìng"
   },
   {
    "zh": "商定时间",
    "vn": "chốt thời gian",
    "py": "Shāngdìng shíjiān"
   },
   {
    "zh": "经双方商定",
    "vn": "theo thoả thuận của hai bên",
    "py": "Jīng shuāngfāng shāngdìng"
   }
  ],
  "patterns": [
   {
    "s": "A 和 B 商定 + 事情 / 时间",
    "m": "A và B bàn rồi chốt việc gì"
   },
   {
    "s": "经（双方）商定，……",
    "m": "Mở đầu văn bản: theo thoả thuận của hai bên…"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hai bên đã thoả thuận: giá cả sẽ được bàn lại một lần nữa vào tháng sau.",
    "answer": "双方已经商定，价格下个月再谈一次。",
    "note": "商定 = kết quả đã chốt; không dùng 商量 ở đây.",
    "pair": "双方商定",
    "answerPy": "Shuāngfāng yǐjīng shāngdìng, jiàgé xià ge yuè zài tán yí cì."
   },
   {
    "promptLang": "vi",
    "prompt": "Theo lý thì kế hoạch đã chốt từ lâu rồi, vậy mà anh ấy lại cứ muốn thay đổi.",
    "answer": "按说计划早就商定好了，他却偏偏要改。",
    "note": "Ôn 按说, 偏偏 (顶石 Bài 1).",
    "pair": "按说 · 偏偏",
    "answerPy": "Ànshuō jìhuà zǎojiù shāngdìng hǎo le, tā què piānpiān yào gǎi."
   }
  ],
  "n": 1,
  "lesson": 1,
  "ex_zh": "国际社会希望在本次大会上商定下一步温室气体减排的方案，就2012到2020年全球应对气候变化问题达成一项新协议。",
  "ex_py": "Guójì shèhuì xīwàng zài běn cì dàhuì shàng shāngdìng xià yí bù wēnshì qìtǐ jiǎnpái de fāng'àn, jiù 2012 dào 2020 nián quánqiú yìngduì qìhòu biànhuà wèntí dáchéng yí xiàng xīn xiéyì.",
  "ex_vn": "Cộng đồng quốc tế hi vọng tại hội nghị lần này sẽ thống nhất được phương án cắt giảm khí nhà kính cho giai đoạn tới, đạt được một thoả thuận mới về việc toàn cầu ứng phó biến đổi khí hậu giai đoạn 2012–2020."
 },
 {
  "zh": "温室",
  "py": "wēnshì",
  "pos": "Danh từ",
  "vn": "nhà kính (trồng cây); “nhà kính” trong hiệu ứng nhà kính",
  "hv": "ôn thất",
  "em": "🌡️",
  "explain": [
   "Nghĩa gốc là căn phòng ấm áp (原指温暖的室内) — tức nhà kính trồng rau, hoa. Nay hay dùng trong ngữ cảnh Trái Đất nóng lên (现多用于地球升温的语境中): 温室气体 (khí nhà kính), 温室效应 (hiệu ứng nhà kính).",
   "Tiếng Việt KHÔNG nói “ôn thất”; dịch là “nhà kính”. Nghĩa bóng: 温室里的花朵 = “bông hoa trong lồng kính”, chỉ trẻ được bao bọc quá kỹ, chưa trải qua gian khổ."
  ],
  "usage": "温室气体, 温室效应, 温室大棚 (nhà kính trồng rau), 温室里的花朵 (nghĩa bóng).",
  "collo": [
   "温室气体",
   "温室效应",
   "温室大棚",
   "温室里的花朵"
  ],
  "exList": [
   {
    "zh": "国际社会希望在本次大会上商定下一步温室气体减排的方案。",
    "vn": "Cộng đồng quốc tế hi vọng tại hội nghị lần này thống nhất được phương án cắt giảm khí nhà kính cho giai đoạn tới.",
    "py": "Guójì shèhuì xīwàng zài běn cì dàhuì shàng shāngdìng xià yí bù wēnshì qìtǐ jiǎnpái de fāng'àn."
   },
   {
    "zh": "冬天，农民在温室大棚里种出了新鲜的西红柿。",
    "vn": "Mùa đông, nông dân trồng được cà chua tươi trong nhà kính.",
    "py": "Dōngtiān, nóngmín zài wēnshì dàpéng lǐ zhòng chū le xīnxiān de xīhóngshì."
   },
   {
    "zh": "现在的孩子大多是温室里的花朵，没吃过什么苦。",
    "vn": "Trẻ con bây giờ phần lớn là “hoa trong lồng kính”, chưa phải chịu khổ gì.",
    "py": "Xiànzài de háizi dàduō shì wēnshì lǐ de huāduǒ, méi chī guò shénme kǔ."
   }
  ],
  "colloFull": [
   {
    "zh": "温室气体",
    "vn": "khí nhà kính",
    "py": "Wēnshì qìtǐ"
   },
   {
    "zh": "温室效应",
    "vn": "hiệu ứng nhà kính",
    "py": "Wēnshì xiàoyìng"
   },
   {
    "zh": "温室大棚",
    "vn": "nhà kính trồng rau",
    "py": "Wēnshì dàpéng"
   },
   {
    "zh": "温室里的花朵",
    "vn": "hoa trong lồng kính (trẻ được nuông chiều)",
    "py": "Wēnshì lǐ de huāduǒ"
   },
   {
    "zh": "排放温室气体",
    "vn": "thải khí nhà kính",
    "py": "Páifàng wēnshì qìtǐ"
   }
  ],
  "patterns": [
   {
    "s": "温室 + 气体 / 效应",
    "m": "Thuật ngữ khí hậu"
   },
   {
    "s": "……是温室里的花朵",
    "m": "Nghĩa bóng: được bao bọc, chưa trải sự đời"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Khí CO₂ là một loại khí nhà kính thường gặp.",
    "answer": "二氧化碳是一种常见的温室气体。",
    "note": "Đúng lời giải của sách cho từ 二氧化碳.",
    "pair": "温室气体",
    "answerPy": "Èryǎnghuàtàn shì yì zhǒng chángjiàn de wēnshì qìtǐ."
   },
   {
    "promptLang": "vi",
    "prompt": "Hiệu ứng nhà kính ngày càng rõ rệt, thời tiết cực đoan cũng xuất hiện liên tục.",
    "answer": "温室效应越发明显，极端天气也层出不穷。",
    "note": "Ôn 越发, 层出不穷 (顶石 Bài 2).",
    "pair": "越发 · 层出不穷",
    "answerPy": "Wēnshì xiàoyìng yuèfā míngxiǎn, jíduān tiānqì yě céngchū-bùqióng."
   }
  ],
  "n": 2,
  "lesson": 1,
  "ex_zh": "国际社会希望在本次大会上商定下一步温室气体减排的方案。",
  "ex_py": "Guójì shèhuì xīwàng zài běn cì dàhuì shàng shāngdìng xià yí bù wēnshì qìtǐ jiǎnpái de fāng'àn.",
  "ex_vn": "Cộng đồng quốc tế hi vọng tại hội nghị lần này thống nhất được phương án cắt giảm khí nhà kính cho giai đoạn tới."
 },
 {
  "zh": "减排",
  "py": "jiǎnpái",
  "pos": "Động từ",
  "vn": "giảm phát thải (đặc biệt là CO₂)",
  "hv": "giảm bài",
  "em": "📉",
  "explain": [
   "Giảm lượng chất có hại thải ra, đặc biệt chỉ việc giảm phát thải CO₂ (减少有害物质的排放量，特指减少二氧化碳的排放). Là từ rút gọn của 减少排放.",
   "Cụm cố định rất hay gặp: 节能减排 = tiết kiệm năng lượng, giảm phát thải. Danh từ hoá được: 减排目标, 减排方案, 减排标准, 有……%的减排 (như bài khoá)."
  ],
  "usage": "节能减排; 减排 + 目标 / 方案 / 标准 / 任务; 减排 + 数量 (减排30%). (từ mở rộng *)",
  "collo": [
   "节能减排",
   "减排目标",
   "减排方案",
   "减排标准"
  ],
  "exList": [
   {
    "zh": "它确实是没有对发展中国家减排设定绝对量，但是它对发达国家设定了减排标准。",
    "vn": "Đúng là nó không đặt ra mức giảm phát thải tuyệt đối cho các nước đang phát triển, nhưng nó đặt tiêu chuẩn giảm phát thải cho các nước phát triển.",
    "py": "Tā quèshí shì méiyǒu duì fāzhǎnzhōng guójiā jiǎnpái shèdìng juéduìliàng, dànshì tā duì fādá guójiā shèdìng le jiǎnpái biāozhǔn."
   },
   {
    "zh": "为了完成减排目标，这家钢铁厂换掉了所有老旧设备。",
    "vn": "Để hoàn thành mục tiêu giảm phát thải, nhà máy thép này đã thay toàn bộ thiết bị cũ.",
    "py": "Wèile wánchéng jiǎnpái mùbiāo, zhè jiā gāngtiěchǎng huàndiào le suǒyǒu lǎo jiù shèbèi."
   },
   {
    "zh": "节能减排不只是政府的事，更是每个家庭的事。",
    "vn": "Tiết kiệm năng lượng, giảm phát thải không chỉ là việc của nhà nước mà còn là việc của từng gia đình.",
    "py": "Jiénéng jiǎnpái bù zhǐshì zhèngfǔ de shì, gèng shì měi ge jiātíng de shì."
   }
  ],
  "colloFull": [
   {
    "zh": "节能减排",
    "vn": "tiết kiệm năng lượng, giảm phát thải",
    "py": "Jiénéng jiǎnpái"
   },
   {
    "zh": "减排目标",
    "vn": "mục tiêu giảm phát thải",
    "py": "Jiǎnpái mùbiāo"
   },
   {
    "zh": "减排方案",
    "vn": "phương án giảm phát thải",
    "py": "Jiǎnpái fāng'àn"
   },
   {
    "zh": "减排标准",
    "vn": "tiêu chuẩn giảm phát thải",
    "py": "Jiǎnpái biāozhǔn"
   },
   {
    "zh": "完成减排任务",
    "vn": "hoàn thành nhiệm vụ giảm phát thải",
    "py": "Wánchéng jiǎnpái rènwu"
   }
  ],
  "patterns": [
   {
    "s": "节能减排",
    "m": "Cụm cố định: tiết kiệm năng lượng, giảm phát thải"
   },
   {
    "s": "有 + 百分比 + 的减排",
    "m": "Giảm phát thải bao nhiêu %"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người cho rằng giảm phát thải nhất định sẽ kìm hãm kinh tế, thật ra không hẳn vậy.",
    "answer": "有人认为减排一定会制约经济发展，其实不尽然。",
    "note": "Ôn 不尽然 (顶石 Bài 2).",
    "pair": "不尽然",
    "answerPy": "Yǒurén rènwéi jiǎnpái yídìng huì zhìyuē jīngjì fāzhǎn, qíshí bú jìnrán."
   },
   {
    "promptLang": "vi",
    "prompt": "Công ty chúng tôi đặt mục tiêu giảm phát thải 30% trong vòng 5 năm.",
    "answer": "我们公司设定了五年内减排百分之三十的目标。",
    "note": "设定 + 目标 (từ 15 của bài).",
    "pair": "减排目标",
    "answerPy": "Wǒmen gōngsī shèdìng le wǔ nián nèi jiǎnpái bǎifēnzhī sānshí de mùbiāo."
   }
  ],
  "n": 3,
  "lesson": 1,
  "ex_zh": "它确实是没有对发展中国家减排设定绝对量，但是它对发达国家设定了减排标准。",
  "ex_py": "Tā quèshí shì méiyǒu duì fāzhǎnzhōng guójiā jiǎnpái shèdìng juéduìliàng, dànshì tā duì fādá guójiā shèdìng le jiǎnpái biāozhǔn.",
  "ex_vn": "Đúng là nó không đặt ra mức giảm phát thải tuyệt đối cho các nước đang phát triển, nhưng nó đặt tiêu chuẩn giảm phát thải cho các nước phát triển."
 },
 {
  "zh": "应对",
  "py": "yìngduì",
  "pos": "Động từ",
  "vn": "ứng phó, đối phó (có biện pháp) với",
  "hv": "ứng đối",
  "em": "🛡️",
  "explain": [
   "Áp dụng biện pháp, đối sách để ứng phó với tình huống xảy ra (采取措施、对策以应付出现的情况): 应对方法, 应对措施, 应对危机. Tân ngữ thường là danh từ trừu tượng: 问题, 挑战, 风险, 挫折, 危机, 气候变化 (词语搭配 của sách).",
   "Bẫy Hán Việt: tiếng Việt “ứng đối” là đối đáp nhanh trí bằng lời; nghĩa của 应对 ở đây là “ỨNG PHÓ”. Phân biệt với 应付: 应付 cũng là đối phó nhưng hay mang nghĩa xấu “làm cho có, đối phó qua loa” (应付了事, 应付考试)."
  ],
  "usage": "应对 + 问题 / 挑战 / 风险 / 挫折 / 危机; 应对方法 / 措施; 积极应对, 从容应对.",
  "collo": [
   "应对挑战",
   "应对风险",
   "应对危机",
   "应对措施"
  ],
  "exList": [
   {
    "zh": "国际社会希望就2012到2020年全球应对气候变化问题达成一项新协议。",
    "vn": "Cộng đồng quốc tế hi vọng đạt được một thoả thuận mới về việc toàn cầu ứng phó với biến đổi khí hậu giai đoạn 2012–2020.",
    "py": "Guójì shèhuì xīwàng jiù 2012 dào 2020 nián quánqiú yìngduì qìhòu biànhuà wèntí dáchéng yí xiàng xīn xiéyì."
   },
   {
    "zh": "我们应该有过硬的心理素质，这样才能应对各种风险，战胜各种挑战。",
    "vn": "Chúng ta phải có bản lĩnh tâm lý vững vàng, như vậy mới ứng phó được mọi rủi ro, vượt qua mọi thử thách.",
    "py": "Wǒmen yīnggāi yǒu guòyìng de xīnlǐ sùzhì, zhèyàng cáinéng yìngduì gèzhǒng fēngxiǎn, zhànshèng gèzhǒng tiǎozhàn."
   },
   {
    "zh": "焦虑情绪得到明显的改善后，求助者应对挫折的能力得到了有效的提高。",
    "vn": "Sau khi tâm trạng lo âu được cải thiện rõ rệt, khả năng đối mặt với thất bại của người tìm kiếm trợ giúp đã được nâng lên hiệu quả.",
    "py": "Jiāolǜ qíngxù dédào míngxiǎn de gǎishàn hòu, qiúzhùzhě yìngduì cuòzhé de nénglì dédào le yǒuxiào de tígāo."
   }
  ],
  "colloFull": [
   {
    "zh": "应对问题",
    "vn": "ứng phó với vấn đề",
    "py": "Yìngduì wèntí"
   },
   {
    "zh": "应对挑战",
    "vn": "ứng phó thách thức",
    "py": "Yìngduì tiǎozhàn"
   },
   {
    "zh": "应对风险",
    "vn": "ứng phó rủi ro",
    "py": "Yìngduì fēngxiǎn"
   },
   {
    "zh": "应对挫折",
    "vn": "đối mặt với thất bại",
    "py": "Yìngduì cuòzhé"
   },
   {
    "zh": "应对危机",
    "vn": "ứng phó khủng hoảng",
    "py": "Yìngduì wēijī"
   }
  ],
  "patterns": [
   {
    "s": "（积极 / 从容）应对 + N（挑战 / 危机）",
    "m": "Ứng phó (tích cực / bình tĩnh) với …"
   },
   {
    "s": "应对 + 的 + 方法 / 措施 / 能力",
    "m": "Phương pháp / biện pháp / năng lực ứng phó"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ứng phó với biến đổi khí hậu không chỉ là trách nhiệm của một nước, mà là trách nhiệm của cả nhân loại.",
    "answer": "应对气候变化不只是一个国家的责任，更是全人类的责任。",
    "note": "Ôn 不只是……，更是…… (顶石 Bài 1).",
    "pair": "不只是……，更是……",
    "answerPy": "Yìngduì qìhòu biànhuà bù zhǐshì yí ge guójiā de zérèn, gèng shì quán rénlèi de zérèn."
   },
   {
    "promptLang": "vi",
    "prompt": "Thi cử chỉ là đối phó cho xong thì học bao nhiêu cũng vô ích.",
    "answer": "如果只是应付考试，学得再多也没用。",
    "note": "Đây phải dùng 应付 (làm cho có), không dùng 应对.",
    "pair": "应付 ≠ 应对",
    "answerPy": "Rúguǒ zhǐshì yìngfu kǎoshì, xué de zài duō yě méiyòng."
   }
  ],
  "n": 4,
  "lesson": 1,
  "ex_zh": "国际社会希望就2012到2020年全球应对气候变化问题达成一项新协议。",
  "ex_py": "Guójì shèhuì xīwàng jiù 2012 dào 2020 nián quánqiú yìngduì qìhòu biànhuà wèntí dáchéng yí xiàng xīn xiéyì.",
  "ex_vn": "Cộng đồng quốc tế hi vọng đạt được một thoả thuận mới về việc toàn cầu ứng phó với biến đổi khí hậu giai đoạn 2012–2020."
 },
 {
  "zh": "历时",
  "py": "lìshí",
  "pos": "Động từ",
  "vn": "kéo dài (bao lâu), trải qua (thời gian)",
  "hv": "lịch thời",
  "em": "⏳",
  "explain": [
   "Chỉ thời gian mà một sự việc trải qua ((事情)经过的时间): 这场战争历时三年 — cuộc chiến này kéo dài ba năm. Sau 历时 thường là khoảng thời gian cụ thể: 历时两周 / 十年 / 一个多月.",
   "Hay làm định ngữ: 历时近两周的会议 (cuộc họp kéo dài gần hai tuần). Văn viết, trang trọng hơn 用了……时间 / 持续了……."
  ],
  "usage": "历时 + khoảng thời gian; 历时……的 + N (历时三年的工程); 历时……，终于…….",
  "collo": [
   "历时三年",
   "历时两周",
   "历时已久",
   "历时……的工程"
  ],
  "exList": [
   {
    "zh": "然而在历时近两周的会议中，参会人数已经远远超过了官方注册的一万五千人。",
    "vn": "Thế nhưng trong suốt gần hai tuần hội nghị, số người tham dự đã vượt xa con số 15.000 người đăng ký chính thức.",
    "py": "Rán'ér zài lìshí jìn liǎng zhōu de huìyì zhōng, cānhuì rénshù yǐjīng yuǎnyuǎn chāoguò le guānfāng zhùcè de yíwàn wǔqiān rén."
   },
   {
    "zh": "这部纪录片历时五年拍摄完成，记录了一个村庄的变化。",
    "vn": "Bộ phim tài liệu này quay mất năm năm mới xong, ghi lại sự đổi thay của một ngôi làng.",
    "py": "Zhè bù jìlùpiàn lìshí wǔ nián pāishè wánchéng, jìlù le yí ge cūnzhuāng de biànhuà."
   },
   {
    "zh": "这场官司历时八个月，最后双方还是和解了。",
    "vn": "Vụ kiện kéo dài tám tháng, cuối cùng hai bên vẫn hoà giải.",
    "py": "Zhè chǎng guānsi lìshí bā ge yuè, zuìhòu shuāngfāng háishi héjiě le."
   }
  ],
  "colloFull": [
   {
    "zh": "历时三年",
    "vn": "kéo dài ba năm",
    "py": "Lìshí sān nián"
   },
   {
    "zh": "历时近两周",
    "vn": "kéo dài gần hai tuần",
    "py": "Lìshí jìn liǎng zhōu"
   },
   {
    "zh": "历时已久",
    "vn": "đã kéo dài từ lâu",
    "py": "Lìshí yǐ jiǔ"
   },
   {
    "zh": "历时最长",
    "vn": "kéo dài lâu nhất",
    "py": "Lìshí zuì cháng"
   },
   {
    "zh": "历时一个月的展览",
    "vn": "cuộc triển lãm kéo dài một tháng",
    "py": "Lìshí yí ge yuè de zhǎnlǎn"
   }
  ],
  "patterns": [
   {
    "s": "N + 历时 + 时间段",
    "m": "Việc gì kéo dài bao lâu"
   },
   {
    "s": "历时 + 时间段 + 的 + N",
    "m": "Làm định ngữ: … kéo dài bao lâu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Công trình kéo dài mười năm này cuối cùng cũng hoàn thành, giá nhà quanh đó cũng tăng theo.",
    "answer": "这项历时十年的工程终于完工了，周边的房价也水涨船高。",
    "note": "Ôn 水涨船高, 周边 (顶石 Bài 2).",
    "pair": "水涨船高",
    "answerPy": "Zhè xiàng lìshí shí nián de gōngchéng zhōngyú wángōng le, zhōubiān de fángjià yě shuǐzhǎng-chuángāo."
   },
   {
    "promptLang": "vi",
    "prompt": "Cuộc đàm phán kéo dài ba ngày, hai bên vẫn chưa thống nhất được giá.",
    "answer": "谈判历时三天，双方仍然没有商定价格。",
    "note": "历时 + thời gian; 商定 (từ 1).",
    "pair": "历时 + thời gian",
    "answerPy": "Tánpàn lìshí sān tiān, shuāngfāng réngrán méiyǒu shāngdìng jiàgé."
   }
  ],
  "n": 5,
  "lesson": 1,
  "ex_zh": "然而在历时近两周的会议中，参会人数已经远远超过了官方注册的一万五千人。",
  "ex_py": "Rán'ér zài lìshí jìn liǎng zhōu de huìyì zhōng, cānhuì rénshù yǐjīng yuǎnyuǎn chāoguò le guānfāng zhùcè de yíwàn wǔqiān rén.",
  "ex_vn": "Thế nhưng trong suốt gần hai tuần hội nghị, số người tham dự đã vượt xa con số 15.000 người đăng ký chính thức."
 },
 {
  "zh": "喧嚣",
  "py": "xuānxiāo",
  "pos": "Tính từ",
  "vn": "ồn ào, huyên náo, xô bồ",
  "hv": "huyên hiêu",
  "em": "📢",
  "explain": [
   "Âm thanh hỗn loạn, không yên tĩnh (声音杂乱；不清净): 城市的喧嚣 (sự ồn ào của thành phố), 喧嚣的车马声 (tiếng xe cộ ồn ã). Hay dùng như danh từ: 远离喧嚣 (tránh xa ồn ào), 一片喧嚣 (một cảnh ồn ã).",
   "Văn viết, giàu hình ảnh. Gần tiếng Việt “huyên náo” (喧闹). Nghĩa mở rộng: chỉ không khí xô bồ, tranh cãi ầm ĩ (bài khoá: 会场内外……一片喧嚣)."
  ],
  "usage": "城市的喧嚣; 远离 / 逃离喧嚣; 一片喧嚣; 喧嚣的 + 街道 / 声音. (từ mở rộng *)",
  "collo": [
   "城市的喧嚣",
   "远离喧嚣",
   "一片喧嚣",
   "喧嚣的街头"
  ],
  "exList": [
   {
    "zh": "会场内外硝烟四起，一片喧嚣，直到接近尾声代表们仍然没能达成共识。",
    "vn": "Trong lẫn ngoài hội trường nồng mùi “khói súng”, ồn ào náo động; cho đến khi gần bế mạc, các đại biểu vẫn không đạt được đồng thuận.",
    "py": "Huìchǎng nèi wài xiāoyān sìqǐ, yí piàn xuānxiāo, zhídào jiējìn wěishēng dàibiǎomen réngrán méi néng dáchéng gòngshí."
   },
   {
    "zh": "周末他喜欢去郊外钓鱼，暂时躲开城市的喧嚣。",
    "vn": "Cuối tuần anh ấy thích ra ngoại ô câu cá, tạm lánh khỏi sự xô bồ của thành phố.",
    "py": "Zhōumò tā xǐhuan qù jiāowài diàoyú, zànshí duǒkāi chéngshì de xuānxiāo."
   },
   {
    "zh": "夜深了，喧嚣的街头终于安静下来。",
    "vn": "Đêm đã khuya, con phố ồn ào cuối cùng cũng lặng xuống.",
    "py": "Yè shēn le, xuānxiāo de jiētóu zhōngyú ānjìng xiàlai."
   }
  ],
  "colloFull": [
   {
    "zh": "城市的喧嚣",
    "vn": "sự ồn ào của thành phố",
    "py": "Chéngshì de xuānxiāo"
   },
   {
    "zh": "远离喧嚣",
    "vn": "tránh xa ồn ào",
    "py": "Yuǎnlí xuānxiāo"
   },
   {
    "zh": "一片喧嚣",
    "vn": "một cảnh ồn ã",
    "py": "Yí piàn xuānxiāo"
   },
   {
    "zh": "喧嚣的车马声",
    "vn": "tiếng xe cộ ồn ã",
    "py": "Xuānxiāo de chēmǎ shēng"
   },
   {
    "zh": "喧嚣的街头",
    "vn": "con phố ồn ào",
    "py": "Xuānxiāo de jiētóu"
   }
  ],
  "patterns": [
   {
    "s": "远离 / 逃离 + ……的喧嚣",
    "m": "Tránh xa sự ồn ào của …"
   },
   {
    "s": "一片喧嚣",
    "m": "Cảnh ồn ào, náo động"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sống lâu giữa thành phố xô bồ, người ta càng thêm khao khát cuộc sống yên tĩnh ở nông thôn.",
    "answer": "在喧嚣的城市里住久了，人们越发向往安静的乡村生活。",
    "note": "Ôn 越发 (顶石 Bài 2).",
    "pair": "越发",
    "answerPy": "Zài xuānxiāo de chéngshì lǐ zhù jiǔ le, rénmen yuèfā xiàngwǎng ānjìng de xiāngcūn shēnghuó."
   },
   {
    "promptLang": "vi",
    "prompt": "Lánh khỏi sự ồn ào của mạng xã hội một tuần, tôi ngược lại thấy nhẹ nhõm hơn hẳn.",
    "answer": "远离网络的喧嚣一个星期，我反倒觉得轻松多了。",
    "note": "Ôn 反倒 (顶石 Bài 1).",
    "pair": "反倒",
    "answerPy": "Yuǎnlí wǎngluò de xuānxiāo yí ge xīngqī, wǒ fǎndào juéde qīngsōng duō le."
   }
  ],
  "n": 6,
  "lesson": 1,
  "ex_zh": "会场内外硝烟四起，一片喧嚣，直到接近尾声代表们仍然没能达成共识。",
  "ex_py": "Huìchǎng nèi wài xiāoyān sìqǐ, yí piàn xuānxiāo, zhídào jiējìn wěishēng dàibiǎomen réngrán méi néng dáchéng gòngshí.",
  "ex_vn": "Trong lẫn ngoài hội trường nồng mùi “khói súng”, ồn ào náo động; cho đến khi gần bế mạc, các đại biểu vẫn không đạt được đồng thuận."
 },
 {
  "zh": "尾声",
  "py": "wěishēng",
  "pos": "Danh từ",
  "vn": "phần cuối, giai đoạn kết thúc",
  "hv": "vĩ thanh",
  "em": "🔚",
  "explain": [
   "Phần cuối cùng của quá trình phát triển sự việc, phần kết thúc, đoạn kết (事情发展的最后部分，结束部分，结尾). Gốc là đoạn nhạc kết thúc bản nhạc.",
   "Tiếng Việt có từ “vĩ thanh” (phần kết của tác phẩm) nhưng ít dùng; nên dịch “gần kết thúc, sắp hạ màn”. Theo 词语搭配 của sách, 尾声 đi với 3 động từ: 接近尾声, 进入尾声, 临近尾声."
  ],
  "usage": "接近 / 进入 / 临近 + 尾声; ……已近尾声.",
  "collo": [
   "接近尾声",
   "进入尾声",
   "临近尾声",
   "已近尾声"
  ],
  "exList": [
   {
    "zh": "直到接近尾声代表们仍然没能达成共识。",
    "vn": "Cho đến lúc gần bế mạc, các đại biểu vẫn không đạt được đồng thuận.",
    "py": "Zhídào jiējìn wěishēng dàibiǎomen réngrán méi néng dáchéng gòngshí."
   },
   {
    "zh": "滑雪比赛进入尾声，哈尔滨选手再添一枚金牌。",
    "vn": "Cuộc thi trượt tuyết bước vào giai đoạn cuối, tuyển thủ Cáp Nhĩ Tân giành thêm một huy chương vàng.",
    "py": "Huáxuě bǐsài jìnrù wěishēng, Hā'ěrbīn xuǎnshǒu zài tiān yì méi jīnpái."
   },
   {
    "zh": "十一黄金周临近尾声，出行者开始有序踏上返程的路。",
    "vn": "“Tuần lễ vàng” Quốc khánh sắp kết thúc, người đi chơi bắt đầu lần lượt lên đường trở về.",
    "py": "Shí-Yī huángjīnzhōu línjìn wěishēng, chūxíng zhě kāishǐ yǒuxù tà shàng fǎn chéng de lù."
   }
  ],
  "colloFull": [
   {
    "zh": "接近尾声",
    "vn": "gần kết thúc",
    "py": "Jiējìn wěishēng"
   },
   {
    "zh": "进入尾声",
    "vn": "bước vào giai đoạn cuối",
    "py": "Jìnrù wěishēng"
   },
   {
    "zh": "临近尾声",
    "vn": "sắp kết thúc",
    "py": "Línjìn wěishēng"
   },
   {
    "zh": "已近尾声",
    "vn": "đã gần kết thúc",
    "py": "Yǐ jìn wěishēng"
   },
   {
    "zh": "故事的尾声",
    "vn": "đoạn kết câu chuyện",
    "py": "Gùshi de wěishēng"
   }
  ],
  "patterns": [
   {
    "s": "N（比赛 / 会议 / 假期）+ 接近 / 进入 / 临近 + 尾声",
    "m": "… sắp / bước vào giai đoạn kết thúc"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Kỳ nghỉ hè sắp kết thúc mà bài tập của con trai tôi vẫn chưa làm xong một nửa.",
    "answer": "暑假已经接近尾声，可我儿子的作业还没写完一半。",
    "note": "接近尾声 — 词语搭配 của sách.",
    "pair": "接近尾声",
    "answerPy": "Shǔjià yǐjīng jiējìn wěishēng, kě wǒ érzi de zuòyè hái méi xiěwán yíbàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Lễ hội sắp kết thúc, du khách nước ngoài ngược lại càng lúc càng đông.",
    "answer": "节日临近尾声，外国游客反倒越来越多了。",
    "note": "Ôn 反倒 (顶石 Bài 1); 临近尾声.",
    "pair": "临近尾声",
    "answerPy": "Jiérì línjìn wěishēng, wàiguó yóukè fǎndào yuèláiyuè duō le."
   }
  ],
  "n": 7,
  "lesson": 1,
  "ex_zh": "直到接近尾声代表们仍然没能达成共识。",
  "ex_py": "Zhídào jiējìn wěishēng dàibiǎomen réngrán méi néng dáchéng gòngshí.",
  "ex_vn": "Cho đến lúc gần bế mạc, các đại biểu vẫn không đạt được đồng thuận."
 },
 {
  "zh": "共识",
  "py": "gòngshí",
  "pos": "Danh từ",
  "vn": "nhận thức chung, sự đồng thuận",
  "hv": "cộng thức",
  "em": "🤝",
  "explain": [
   "Nhận thức chung của các bên (共同的认识): 经过多次讨论，双方达成了共识 — sau nhiều lần thảo luận, hai bên đã đạt được đồng thuận.",
   "Tiếng Việt không nói “cộng thức”, dịch là “đồng thuận / tiếng nói chung / nhận thức chung”. Động từ đi kèm theo 词语搭配: 达成共识, 取得共识, 扩大共识, 增进共识. Chú ý chữ 识 (nhận thức), không viết 式."
  ],
  "usage": "达成 / 取得 / 扩大 / 增进 + 共识; 就……达成共识; 形成共识.",
  "collo": [
   "达成共识",
   "取得共识",
   "扩大共识",
   "增进共识"
  ],
  "exList": [
   {
    "zh": "会场内外硝烟四起，一片喧嚣，直到接近尾声代表们仍然没能达成共识。",
    "vn": "Trong lẫn ngoài hội trường nồng mùi “khói súng”, ồn ào náo động; cho đến lúc gần kết thúc các đại biểu vẫn không đạt được đồng thuận.",
    "py": "Huìchǎng nèi wài xiāoyān sìqǐ, yí piàn xuānxiāo, zhídào jiējìn wěishēng dàibiǎomen réngrán méi néng dáchéng gòngshí."
   },
   {
    "zh": "美国在线公司主席及首席执行官史蒂夫·凯斯先生与我取得共识：通过合并的方式组建全球最大的互联网企业。",
    "vn": "Ông Steve Case, chủ tịch kiêm giám đốc điều hành AOL, đã cùng tôi đạt được đồng thuận: thông qua sáp nhập để lập nên doanh nghiệp Internet lớn nhất thế giới.",
    "py": "Měiguó zàixiàn gōngsī zhǔxí jí shǒuxí zhíxíngguān Shǐdìfū · Kǎisī xiānsheng yǔ wǒ qǔdé gòngshí: tōngguò hébìng de fāngshì zǔjiàn quánqiú zuìdà de hùliánwǎng qǐyè."
   },
   {
    "zh": "要加强双方领导人和各界人士之间的交往，增进互信，扩大共识。",
    "vn": "Cần tăng cường giao lưu giữa lãnh đạo và nhân sĩ các giới của hai bên, tăng thêm lòng tin, mở rộng nhận thức chung.",
    "py": "Yào jiāqiáng shuāngfāng lǐngdǎorén hé gèjiè rénshì zhījiān de jiāowǎng, zēngjìn hùxìn, kuòdà gòngshí."
   }
  ],
  "colloFull": [
   {
    "zh": "达成共识",
    "vn": "đạt được đồng thuận",
    "py": "Dáchéng gòngshí"
   },
   {
    "zh": "取得共识",
    "vn": "có được tiếng nói chung",
    "py": "Qǔdé gòngshí"
   },
   {
    "zh": "扩大共识",
    "vn": "mở rộng nhận thức chung",
    "py": "Kuòdà gòngshí"
   },
   {
    "zh": "增进共识",
    "vn": "tăng thêm đồng thuận",
    "py": "Zēngjìn gòngshí"
   },
   {
    "zh": "形成共识",
    "vn": "hình thành nhận thức chung",
    "py": "Xíngchéng gòngshí"
   }
  ],
  "patterns": [
   {
    "s": "A 和 B 就 + vấn đề + 达成共识",
    "m": "A và B đạt đồng thuận về …"
   },
   {
    "s": "……已成为社会共识",
    "m": "… đã thành nhận thức chung của xã hội"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bảo vệ môi trường đã trở thành nhận thức chung của xã hội, nhưng làm được thì lại là chuyện khác.",
    "answer": "保护环境已经成为社会共识，不过话又说回来，做到又是另一回事。",
    "note": "Ôn 话又说回来 (顶石 Bài 2).",
    "pair": "话又说回来",
    "answerPy": "Bǎohù huánjìng yǐjīng chéngwéi shèhuì gòngshí, búguò huà yòu shuō huílai, zuòdào yòu shì lìng yì huí shì."
   },
   {
    "promptLang": "vi",
    "prompt": "Cả nhà bàn mãi cuối cùng cũng thống nhất được: Tết năm nay về quê.",
    "answer": "全家商量了半天，终于达成共识：今年春节回老家。",
    "note": "达成共识 + dấu hai chấm nêu nội dung.",
    "pair": "达成共识",
    "answerPy": "Quánjiā shāngliang le bàntiān, zhōngyú dáchéng gòngshí: jīnnián Chūnjié huí lǎojiā."
   }
  ],
  "n": 8,
  "lesson": 1,
  "ex_zh": "会场内外硝烟四起，一片喧嚣，直到接近尾声代表们仍然没能达成共识。",
  "ex_py": "Huìchǎng nèi wài xiāoyān sìqǐ, yí piàn xuānxiāo, zhídào jiējìn wěishēng dàibiǎomen réngrán méi néng dáchéng gòngshí.",
  "ex_vn": "Trong lẫn ngoài hội trường nồng mùi “khói súng”, ồn ào náo động; cho đến lúc gần kết thúc các đại biểu vẫn không đạt được đồng thuận."
 },
 {
  "zh": "尖锐",
  "py": "jiānruì",
  "pos": "Tính từ",
  "vn": "gay gắt, sắc bén; (âm thanh) chói tai",
  "hv": "tiêm duệ",
  "em": "⚡",
  "explain": [
   "Sách giải nghĩa: đối lập kịch liệt (对立激烈): 矛盾尖锐 — mâu thuẫn gay gắt. Ngoài ra còn chỉ âm thanh cao, chói (声音尖锐) và lời nói, ý kiến sắc sảo, đánh trúng chỗ yếu (尖锐的批评 / 问题).",
   "Nghĩa gốc là “nhọn, sắc” (尖 = nhọn). Tiếng Việt không dùng “tiêm duệ”, dịch theo ngữ cảnh: gay gắt (tranh cãi, mâu thuẫn), sắc bén (phê bình, câu hỏi), chói tai (âm thanh). Theo 词语搭配: 尖锐的争吵, 尖锐的响声, 尖锐的批评."
  ],
  "usage": "矛盾 / 冲突 + 尖锐; 尖锐的 + 争吵 / 批评 / 问题 / 响声; 尖锐地指出.",
  "collo": [
   "尖锐的争吵",
   "尖锐的批评",
   "尖锐的响声",
   "矛盾尖锐"
  ],
  "exList": [
   {
    "zh": "这次哥本哈根给人的感觉一直是尖锐激烈的争吵，到底在吵什么？",
    "vn": "Hội nghị Copenhagen lần này cho người ta cảm giác toàn là tranh cãi gay gắt, quyết liệt; rốt cuộc họ cãi nhau về chuyện gì?",
    "py": "Zhè cì Gēběnhāgēn gěi rén de gǎnjué yìzhí shì jiānruì jīliè de zhēngchǎo, dàodǐ zài chǎo shénme?"
   },
   {
    "zh": "门外传来了一阵尖锐的响声，人们纷纷挤到窗口一探究竟。",
    "vn": "Ngoài cửa vọng vào một tràng âm thanh chói tai, mọi người lũ lượt chen ra cửa sổ xem chuyện gì.",
    "py": "Mén wài chuánlái le yí zhèn jiānruì de xiǎngshēng, rénmen fēnfēn jǐ dào chuāngkǒu yí tàn jiūjìng."
   },
   {
    "zh": "这篇文章提出的批评十分尖锐、发人深省。",
    "vn": "Lời phê bình mà bài viết đưa ra rất sắc bén, khiến người ta phải suy ngẫm.",
    "py": "Zhè piān wénzhāng tíchū de pīpíng shífēn jiānruì, fārénshēnxǐng."
   }
  ],
  "colloFull": [
   {
    "zh": "尖锐的争吵",
    "vn": "tranh cãi gay gắt",
    "py": "Jiānruì de zhēngchǎo"
   },
   {
    "zh": "尖锐的响声",
    "vn": "tiếng động chói tai",
    "py": "Jiānruì de xiǎngshēng"
   },
   {
    "zh": "尖锐的批评",
    "vn": "lời phê bình sắc bén",
    "py": "Jiānruì de pīpíng"
   },
   {
    "zh": "矛盾尖锐",
    "vn": "mâu thuẫn gay gắt",
    "py": "Máodùn jiānruì"
   },
   {
    "zh": "尖锐地指出",
    "vn": "chỉ ra một cách thẳng thắn, sắc bén",
    "py": "Jiānruì de zhǐchū"
   }
  ],
  "patterns": [
   {
    "s": "尖锐的 + 批评 / 问题 / 争吵",
    "m": "Lời phê bình / câu hỏi / tranh cãi gay gắt, sắc bén"
   },
   {
    "s": "N + 越来越尖锐",
    "m": "Mâu thuẫn ngày càng gay gắt"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mâu thuẫn giữa hai thế hệ ngày càng gay gắt, chung quy là do ít trò chuyện với nhau.",
    "answer": "两代人之间的矛盾越来越尖锐，说到底是因为彼此沟通太少。",
    "note": "Ôn 说到底 (顶石 Bài 6).",
    "pair": "说到底",
    "answerPy": "Liǎng dài rén zhījiān de máodùn yuèláiyuè jiānruì, shuō dàodǐ shì yīnwèi bǐcǐ gōutōng tài shǎo."
   },
   {
    "promptLang": "vi",
    "prompt": "Câu hỏi của khán giả rất sắc bén, vị chuyên gia nhất thời không biết trả lời thế nào.",
    "answer": "观众提的问题很尖锐，专家一时不知道该怎么回答。",
    "note": "尖锐的问题 = câu hỏi sắc, khó.",
    "pair": "尖锐的问题",
    "answerPy": "Guānzhòng tí de wèntí hěn jiānruì, zhuānjiā yìshí bù zhīdao gāi zěnme huídá."
   }
  ],
  "n": 9,
  "lesson": 1,
  "ex_zh": "这次哥本哈根给人的感觉一直是尖锐激烈的争吵，到底在吵什么？",
  "ex_py": "Zhè cì Gēběnhāgēn gěi rén de gǎnjué yìzhí shì jiānruì jīliè de zhēngchǎo, dàodǐ zài chǎo shénme?",
  "ex_vn": "Hội nghị Copenhagen lần này cho người ta cảm giác toàn là tranh cãi gay gắt, quyết liệt; rốt cuộc họ cãi nhau về chuyện gì?"
 },
 {
  "zh": "争吵",
  "py": "zhēngchǎo",
  "pos": "Động từ",
  "vn": "cãi nhau, tranh cãi",
  "hv": "tranh sảo",
  "em": "🗯️",
  "explain": [
   "Vì ý kiến khác nhau mà xảy ra xung đột bằng lời nói (因意见不同发生言语上的冲突): 引发争吵 (gây ra cãi vã), 停止争吵 (thôi cãi nhau).",
   "Vừa là động từ vừa dùng như danh từ (一场争吵, 激烈的争吵). Mạnh hơn 争论 (tranh luận, có lý lẽ), gần với 吵架 (khẩu ngữ, là từ ly hợp: 吵了一架). 争吵 trung tính – văn viết, không tách ra được."
  ],
  "usage": "引发 / 停止 + 争吵; 发生争吵; 一场争吵; 为……争吵 / 跟……争吵.",
  "collo": [
   "引发争吵",
   "停止争吵",
   "发生争吵",
   "激烈的争吵"
  ],
  "exList": [
   {
    "zh": "这次哥本哈根给人的感觉一直是尖锐激烈的争吵。",
    "vn": "Hội nghị Copenhagen lần này từ đầu đến cuối cho người ta cảm giác toàn là tranh cãi gay gắt, quyết liệt.",
    "py": "Zhè cì Gēběnhāgēn gěi rén de gǎnjué yìzhí shì jiānruì jīliè de zhēngchǎo."
   },
   {
    "zh": "一句玩笑话引发了一场争吵，两人谁也不理谁了。",
    "vn": "Một câu nói đùa gây ra một trận cãi nhau, giờ hai người chẳng ai thèm nói chuyện với ai.",
    "py": "Yí jù wán xiàohua yǐnfā le yì chǎng zhēngchǎo, liǎng rén shuí yě bù lǐ shuí le."
   },
   {
    "zh": "为了一点小事争吵不休，未免太不值得了。",
    "vn": "Chỉ vì chuyện cỏn con mà cãi nhau mãi không thôi thì thật quá không đáng. (Ôn 未免 — 顶石 Bài 1)",
    "py": "Wèile yìdiǎn xiǎoshì zhēngchǎo bù xiū, wèimiǎn tài bù zhíde le."
   }
  ],
  "colloFull": [
   {
    "zh": "引发争吵",
    "vn": "gây ra cãi vã",
    "py": "Yǐnfā zhēngchǎo"
   },
   {
    "zh": "停止争吵",
    "vn": "thôi cãi nhau",
    "py": "Tíngzhǐ zhēngchǎo"
   },
   {
    "zh": "发生争吵",
    "vn": "xảy ra cãi vã",
    "py": "Fāshēng zhēngchǎo"
   },
   {
    "zh": "争吵不休",
    "vn": "cãi nhau không ngớt",
    "py": "Zhēngchǎo bù xiū"
   },
   {
    "zh": "激烈的争吵",
    "vn": "trận cãi nhau kịch liệt",
    "py": "Jīliè de zhēngchǎo"
   }
  ],
  "patterns": [
   {
    "s": "A 跟 B 为 + 事 + 争吵",
    "m": "A cãi nhau với B vì chuyện gì"
   },
   {
    "s": "（一场）……的争吵",
    "m": "Dùng như danh từ: một trận cãi vã"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Vợ chồng cãi nhau thì có gì là lạ, quan trọng là sau đó có nói chuyện được với nhau hay không.",
    "answer": "夫妻之间发生争吵并不奇怪，关键在于事后能不能好好沟通。",
    "note": "Ôn 在于 (顶石 Bài 2).",
    "pair": "关键在于",
    "answerPy": "Fūqī zhījiān fāshēng zhēngchǎo bìng bù qíguài, guānjiàn zàiyú shìhòu néng bu néng hǎohāo gōutōng."
   },
   {
    "promptLang": "vi",
    "prompt": "Hai đứa trẻ vì giành một món đồ chơi mà cãi nhau.",
    "answer": "两个孩子为了抢一个玩具争吵起来。",
    "note": "为了…… + 争吵起来 (bắt đầu cãi).",
    "pair": "为……争吵",
    "answerPy": "Liǎng ge háizi wèile qiǎng yí ge wánjù zhēngchǎo qǐlai."
   }
  ],
  "n": 10,
  "lesson": 1,
  "ex_zh": "这次哥本哈根给人的感觉一直是尖锐激烈的争吵。",
  "ex_py": "Zhè cì Gēběnhāgēn gěi rén de gǎnjué yìzhí shì jiānruì jīliè de zhēngchǎo.",
  "ex_vn": "Hội nghị Copenhagen lần này từ đầu đến cuối cho người ta cảm giác toàn là tranh cãi gay gắt, quyết liệt."
 },
 {
  "zh": "排放",
  "py": "páifàng",
  "pos": "Động từ",
  "vn": "thải ra, xả ra (khí thải, nước thải)",
  "hv": "bài phóng",
  "em": "🏭",
  "explain": [
   "Thải ra, xả ra (排泄放出): 尾气排放 (xả khí thải xe), 排放污水 (xả nước thải). Tân ngữ là chất thải: 二氧化碳, 废气, 污水, 有害物质.",
   "Tiếng Việt không nói “bài phóng”; dịch là “thải ra / phát thải / xả thải”. Danh từ hoá rất nhiều trong bài: 排放权 (quyền phát thải), 排放量 / 排放总量 (lượng phát thải), 排放空间, 排放配额. 碳排放 = phát thải carbon."
  ],
  "usage": "排放 + 二氧化碳 / 污水 / 废气; 尾气排放; 排放 + 权 / 量 / 标准 / 配额; 碳排放.",
  "collo": [
   "排放二氧化碳",
   "尾气排放",
   "排放污水",
   "排放标准"
  ],
  "exList": [
   {
    "zh": "其实吵的问题很简单，就是今后不同的国家，还能排放多少二氧化碳。",
    "vn": "Thật ra vấn đề họ cãi nhau rất đơn giản: từ nay về sau các nước khác nhau còn được thải ra bao nhiêu khí CO₂.",
    "py": "Qíshí chǎo de wèntí hěn jiǎndān, jiùshì jīnhòu bùtóng de guójiā, hái néng páifàng duōshao èryǎnghuàtàn."
   },
   {
    "zh": "那家化工厂偷偷往河里排放污水，被罚了一大笔钱。",
    "vn": "Nhà máy hoá chất đó lén xả nước thải ra sông, bị phạt một khoản tiền lớn.",
    "py": "Nà jiā huàgōngchǎng tōutōu wǎng hé lǐ páifàng wūshuǐ, bèi fá le yí dà bǐ qián."
   },
   {
    "zh": "这款新车的尾气排放达到了最严格的标准。",
    "vn": "Khí thải của mẫu xe mới này đạt tiêu chuẩn nghiêm ngặt nhất.",
    "py": "Zhè kuǎn xīn chē de wěiqì páifàng dádào le zuì yángé de biāozhǔn."
   }
  ],
  "colloFull": [
   {
    "zh": "排放二氧化碳",
    "vn": "thải khí CO₂",
    "py": "Páifàng èryǎnghuàtàn"
   },
   {
    "zh": "尾气排放",
    "vn": "xả khí thải xe",
    "py": "Wěiqì páifàng"
   },
   {
    "zh": "排放污水",
    "vn": "xả nước thải",
    "py": "Páifàng wūshuǐ"
   },
   {
    "zh": "排放标准",
    "vn": "tiêu chuẩn khí thải",
    "py": "Páifàng biāozhǔn"
   },
   {
    "zh": "碳排放大国",
    "vn": "nước phát thải carbon lớn",
    "py": "Tàn páifàng dàguó"
   }
  ],
  "patterns": [
   {
    "s": "排放 + chất thải",
    "m": "Thải ra cái gì"
   },
   {
    "s": "排放 + 权 / 量 / 总量 / 配额",
    "m": "Danh từ ghép: quyền / lượng / hạn ngạch phát thải"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ai cũng biết, khí thải xe là một trong những nguyên nhân chính gây ô nhiễm không khí đô thị.",
    "answer": "众所周知，汽车尾气排放是城市空气污染的主要原因之一。",
    "note": "Ôn 众所周知 (顶石 Bài 2).",
    "pair": "众所周知",
    "answerPy": "Zhòngsuǒzhōuzhī, qìchē wěiqì páifàng shì chéngshì kōngqì wūrǎn de zhǔyào yuányīn zhīyī."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhà máy giảm lượng phát thải, như vậy không khí quanh đây cũng sạch hơn.",
    "answer": "工厂减少了排放量，如此一来，周边的空气也干净了。",
    "note": "Ôn 如此一来 (顶石 Bài 2).",
    "pair": "如此一来",
    "answerPy": "Gōngchǎng jiǎnshǎo le páifàngliàng, rúcǐ yìlái, zhōubiān de kōngqì yě gānjìng le."
   }
  ],
  "n": 11,
  "lesson": 1,
  "ex_zh": "其实吵的问题很简单，就是今后不同的国家，还能排放多少二氧化碳。",
  "ex_py": "Qíshí chǎo de wèntí hěn jiǎndān, jiùshì jīnhòu bùtóng de guójiā, hái néng páifàng duōshao èryǎnghuàtàn.",
  "ex_vn": "Thật ra vấn đề họ cãi nhau rất đơn giản: từ nay về sau các nước khác nhau còn được thải ra bao nhiêu khí CO₂."
 },
 {
  "zh": "二氧化碳",
  "py": "èryǎnghuàtàn",
  "pos": "Danh từ",
  "vn": "khí CO₂, các-bon đi-ô-xít",
  "hv": "nhị dưỡng hoá thán",
  "em": "💨",
  "explain": [
   "Công thức hoá học là CO₂, là một loại khí nhà kính thường gặp (化学分子式为CO₂，是一种常见的温室气体).",
   "Cách đọc tên hoá học tiếng Trung: 二 (hai) + 氧 (ô-xy) + 化 + 碳 (các-bon) = hai ô-xy kết hợp với các-bon. Tiếng Việt nói “khí CO₂ / khí cacbonic”, không ai đọc theo Hán Việt. 碳 (carbon) khác 炭 (than củi): 碳排放, 低碳生活 luôn viết 碳."
  ],
  "usage": "排放二氧化碳; 二氧化碳 + 浓度 / 排放量 / 排放权; 吸收二氧化碳.",
  "collo": [
   "排放二氧化碳",
   "二氧化碳浓度",
   "吸收二氧化碳",
   "二氧化碳排放量"
  ],
  "exList": [
   {
    "zh": "你不够排你就得买，前提是你承认二氧化碳排放配额是一种稀缺商品。",
    "vn": "Bạn không đủ hạn mức để thải thì phải mua, với tiền đề là bạn thừa nhận hạn ngạch phát thải CO₂ là một loại hàng hoá khan hiếm.",
    "py": "Nǐ bú gòu pái nǐ jiù děi mǎi, qiántí shì nǐ chéngrèn èryǎnghuàtàn páifàng pèi'é shì yì zhǒng xīquē shāngpǐn."
   },
   {
    "zh": "森林能吸收大量的二氧化碳，被称为“地球之肺”。",
    "vn": "Rừng hấp thụ được lượng lớn khí CO₂, được gọi là “lá phổi của Trái Đất”.",
    "py": "Sēnlín néng xīshōu dàliàng de èryǎnghuàtàn, bèi chēngwéi “dìqiú zhī fèi”."
   },
   {
    "zh": "教室里人一多，二氧化碳浓度就会升高，大家容易犯困。",
    "vn": "Lớp học đông người thì nồng độ CO₂ tăng lên, mọi người dễ buồn ngủ.",
    "py": "Jiàoshì lǐ rén yì duō, èryǎnghuàtàn nóngdù jiù huì shēnggāo, dàjiā róngyì fànkùn."
   }
  ],
  "colloFull": [
   {
    "zh": "排放二氧化碳",
    "vn": "thải khí CO₂",
    "py": "Páifàng èryǎnghuàtàn"
   },
   {
    "zh": "二氧化碳浓度",
    "vn": "nồng độ CO₂",
    "py": "Èryǎnghuàtàn nóngdù"
   },
   {
    "zh": "吸收二氧化碳",
    "vn": "hấp thụ CO₂",
    "py": "Xīshōu èryǎnghuàtàn"
   },
   {
    "zh": "二氧化碳排放量",
    "vn": "lượng phát thải CO₂",
    "py": "Èryǎnghuàtàn páifàngliàng"
   },
   {
    "zh": "二氧化碳排放权",
    "vn": "quyền phát thải CO₂",
    "py": "Èryǎnghuàtàn páifàngquán"
   }
  ],
  "patterns": [
   {
    "s": "二氧化碳 + 的 + 浓度 / 排放量",
    "m": "Nồng độ / lượng thải CO₂"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lượng CO₂ mà mỗi người thải ra mỗi năm phụ thuộc vào lối sống của họ.",
    "answer": "一个人每年排放多少二氧化碳，取决于他的生活方式。",
    "note": "Ôn trước 取决于 (điểm 8 của bài).",
    "pair": "取决于",
    "answerPy": "Yí ge rén měinián páifàng duōshao èryǎnghuàtàn, qǔjué yú tā de shēnghuó fāngshì."
   },
   {
    "promptLang": "vi",
    "prompt": "Trồng cây không chỉ làm đẹp thành phố mà còn hấp thụ được CO₂.",
    "answer": "种树不只是能美化城市，更能吸收二氧化碳。",
    "note": "Ôn 不只是……，更…… (顶石 Bài 1).",
    "pair": "不只是……，更……",
    "answerPy": "Zhòng shù bù zhǐshì néng měihuà chéngshì, gèng néng xīshōu èryǎnghuàtàn."
   }
  ],
  "n": 12,
  "lesson": 1,
  "ex_zh": "你不够排你就得买，前提是你承认二氧化碳排放配额是一种稀缺商品。",
  "ex_py": "Nǐ bú gòu pái nǐ jiù děi mǎi, qiántí shì nǐ chéngrèn èryǎnghuàtàn páifàng pèi'é shì yì zhǒng xīquē shāngpǐn.",
  "ex_vn": "Bạn không đủ hạn mức để thải thì phải mua, với tiền đề là bạn thừa nhận hạn ngạch phát thải CO₂ là một loại hàng hoá khan hiếm."
 },
 {
  "zh": "实质",
  "py": "shízhì",
  "pos": "Danh từ",
  "vn": "thực chất, bản chất",
  "hv": "thực chất",
  "em": "🔍",
  "explain": [
   "Bản chất (本质): 实质上 (về thực chất), 实质性 (mang tính thực chất), 问题的实质 (bản chất vấn đề). Đối lập với 表面 / 形式 (bề ngoài, hình thức).",
   "Trùng Hán Việt “thực chất”, dễ dùng. Theo 词语搭配 của sách: 问题的实质, 实质变化 (thay đổi thực chất), 实质上 (= về thực chất, xét cho cùng). 实质性进展 = tiến triển thực chất (rất hay gặp trong tin ngoại giao)."
  ],
  "usage": "问题的实质; 实质上 + 是 / 体现为; 实质(性) + 变化 / 进展 / 内容.",
  "collo": [
   "问题的实质",
   "实质变化",
   "实质上",
   "实质性进展"
  ],
  "exList": [
   {
    "zh": "这个排放多少，实质又是什么？",
    "vn": "Chuyện thải ra bao nhiêu ấy, thực chất là gì?",
    "py": "Zhège páifàng duōshao, shízhì yòu shì shénme?"
   },
   {
    "zh": "学区房问题的实质可以归结为多种因素造成的优质教育资源稀缺。",
    "vn": "Thực chất của vấn đề nhà khu trường điểm có thể quy về tình trạng khan hiếm nguồn lực giáo dục chất lượng do nhiều nhân tố gây ra.",
    "py": "Xuéqū fáng wèntí de shízhì kěyǐ guījié wéi duōzhǒng yīnsù zàochéng de yōuzhì jiàoyù zīyuán xīquē."
   },
   {
    "zh": "区域之间经济发展的竞争，实质上体现为发展环境的竞争。",
    "vn": "Cạnh tranh phát triển kinh tế giữa các vùng, về thực chất thể hiện ở cạnh tranh về môi trường phát triển.",
    "py": "Qūyù zhījiān jīngjì fāzhǎn de jìngzhēng, shízhì shang tǐxiàn wéi fāzhǎn huánjìng de jìngzhēng."
   }
  ],
  "colloFull": [
   {
    "zh": "问题的实质",
    "vn": "thực chất vấn đề",
    "py": "Wèntí de shízhì"
   },
   {
    "zh": "实质变化",
    "vn": "thay đổi thực chất",
    "py": "Shízhì biànhuà"
   },
   {
    "zh": "实质上",
    "vn": "về thực chất",
    "py": "Shízhì shang"
   },
   {
    "zh": "实质性进展",
    "vn": "tiến triển thực chất",
    "py": "Shízhìxìng jìnzhǎn"
   },
   {
    "zh": "看清实质",
    "vn": "nhìn rõ bản chất",
    "py": "Kànqīng shízhì"
   }
  ],
  "patterns": [
   {
    "s": "……的实质（是 / 在于）……",
    "m": "Thực chất của … là / nằm ở …"
   },
   {
    "s": "A 实质上是 / 体现为 B",
    "m": "Về thực chất A là B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người ta đặc biệt quan tâm đến thay đổi thực chất mà cải cách thể chế mang lại, tức là độc quyền rốt cuộc đã bị phá vỡ chưa, cạnh tranh rốt cuộc đã hình thành chưa.",
    "answer": "人们尤其关注体制改革带来的实质变化，也就是垄断到底打破没有，竞争到底形成没有。",
    "note": "Câu ví dụ 词语搭配 (3) của sách — dịch Việt → Trung để tự kiểm.",
    "pair": "实质变化",
    "answerPy": "Rénmen yóuqí guānzhù tǐzhì gǎigé dàilái de shízhì biànhuà, yě jiùshì lǒngduàn dàodǐ dǎpò méiyǒu, jìngzhēng dàodǐ xíngchéng méiyǒu."
   },
   {
    "promptLang": "vi",
    "prompt": "Đổi tên gọi thì dễ, nhưng về thực chất vấn đề vẫn chưa được giải quyết.",
    "answer": "换个名字很容易，可实质上问题并没有解决。",
    "note": "实质上 + 并没有…….",
    "pair": "实质上",
    "answerPy": "Huàn ge míngzi hěn róngyì, kě shízhì shang wèntí bìng méiyǒu jiějué."
   }
  ],
  "n": 13,
  "lesson": 1,
  "ex_zh": "这个排放多少，实质又是什么？",
  "ex_py": "Zhège páifàng duōshao, shízhì yòu shì shénme?",
  "ex_vn": "Chuyện thải ra bao nhiêu ấy, thực chất là gì?"
 },
 {
  "zh": "能源",
  "py": "néngyuán",
  "pos": "Danh từ",
  "vn": "năng lượng (nguồn năng lượng)",
  "hv": "năng nguyên",
  "em": "⚡",
  "explain": [
   "Vật chất có thể sinh ra năng lượng (可以产生能量的物质): 化石能源 (năng lượng hoá thạch: than, dầu, khí), 节约能源 (tiết kiệm năng lượng), 新能源 (năng lượng mới: gió, mặt trời…).",
   "BẪY Hán Việt: tiếng Việt “năng lượng” ứng với 2 từ: 能源 (NGUỒN năng lượng: than, dầu, điện…) và 能量 (năng lượng — đại lượng vật lý, sức lực). 节约能源 đúng; *节约能量 không tự nhiên. 新能源汽车 = xe năng lượng mới (xe điện)."
  ],
  "usage": "化石能源, 新能源, 清洁能源, 节约能源, 能源危机, 能源问题.",
  "collo": [
   "化石能源",
   "节约能源",
   "新能源",
   "能源危机"
  ],
  "exList": [
   {
    "zh": "所以说争论半天就是我还能排放多少，我还能使用多少能源。",
    "vn": "Vì thế tranh cãi mãi rốt cuộc chỉ là: tôi còn được thải ra bao nhiêu, tôi còn được dùng bao nhiêu năng lượng.",
    "py": "Suǒyǐ shuō zhēnglùn bàntiān jiùshì wǒ hái néng páifàng duōshao, wǒ hái néng shǐyòng duōshao néngyuán."
   },
   {
    "zh": "越南正在大力发展风电、光伏等清洁能源。",
    "vn": "Việt Nam đang ra sức phát triển các nguồn năng lượng sạch như điện gió, điện mặt trời.",
    "py": "Yuènán zhèngzài dàlì fāzhǎn fēngdiàn, guāngfú děng qīngjié néngyuán."
   },
   {
    "zh": "化石能源总有一天会用完，寻找新能源是迟早的事。",
    "vn": "Năng lượng hoá thạch sớm muộn gì cũng cạn, tìm nguồn năng lượng mới là chuyện sớm muộn.",
    "py": "Huàshí néngyuán zǒng yǒu yì tiān huì yòngwán, xúnzhǎo xīn néngyuán shì chízǎo de shì."
   }
  ],
  "colloFull": [
   {
    "zh": "化石能源",
    "vn": "năng lượng hoá thạch",
    "py": "Huàshí néngyuán"
   },
   {
    "zh": "节约能源",
    "vn": "tiết kiệm năng lượng",
    "py": "Jiéyuē néngyuán"
   },
   {
    "zh": "新能源",
    "vn": "năng lượng mới",
    "py": "Xīn néngyuán"
   },
   {
    "zh": "清洁能源",
    "vn": "năng lượng sạch",
    "py": "Qīngjié néngyuán"
   },
   {
    "zh": "能源危机",
    "vn": "khủng hoảng năng lượng",
    "py": "Néngyuán wēijī"
   }
  ],
  "patterns": [
   {
    "s": "化石 / 清洁 / 新 / 可再生 + 能源",
    "m": "Các loại nguồn năng lượng"
   },
   {
    "s": "节约 / 开发 / 消耗 + 能源",
    "m": "Tiết kiệm / khai thác / tiêu hao năng lượng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Xe năng lượng mới ở Việt Nam ngày càng được ưa chuộng.",
    "answer": "新能源汽车在越南越来越吃香了。",
    "note": "Ôn 吃香 (顶石 Bài 2) = được ưa chuộng.",
    "pair": "吃香",
    "answerPy": "Xīn néngyuán qìchē zài Yuènán yuèláiyuè chīxiāng le."
   },
   {
    "promptLang": "vi",
    "prompt": "Tắt đèn khi ra khỏi phòng tuy là việc nhỏ, nhưng tiết kiệm năng lượng không phải chuyện nhỏ.",
    "answer": "离开房间时随手关灯虽然是件小事，但节约能源并非小事。",
    "note": "Ôn 并非 (顶石 Bài 1).",
    "pair": "并非",
    "answerPy": "Líkāi fángjiān shí suíshǒu guān dēng suīrán shì jiàn xiǎoshì, dàn jiéyuē néngyuán bìngfēi xiǎoshì."
   }
  ],
  "n": 14,
  "lesson": 1,
  "ex_zh": "所以说争论半天就是我还能排放多少，我还能使用多少能源。",
  "ex_py": "Suǒyǐ shuō zhēnglùn bàntiān jiùshì wǒ hái néng páifàng duōshao, wǒ hái néng shǐyòng duōshao néngyuán.",
  "ex_vn": "Vì thế tranh cãi mãi rốt cuộc chỉ là: tôi còn được thải ra bao nhiêu, tôi còn được dùng bao nhiêu năng lượng."
 },
 {
  "zh": "设定",
  "py": "shèdìng",
  "pos": "Động từ",
  "vn": "đặt ra, thiết lập, cài đặt",
  "hv": "thiết định",
  "em": "⚙️",
  "explain": [
   "Thiết lập và xác định (设置确定): 设定目标 (đặt mục tiêu), 设定密码 (cài mật khẩu). Dùng cho mục tiêu, tiêu chuẩn, giới hạn, chương trình máy móc.",
   "Tiếng Việt không nói “thiết định”, dịch “đặt ra / đề ra” (mục tiêu, tiêu chuẩn) hoặc “cài đặt” (máy móc). Trong bài khoá: 设定绝对量 (đặt ra lượng tuyệt đối), 设定减排标准 (đặt ra tiêu chuẩn giảm phát thải)."
  ],
  "usage": "设定 + 目标 / 标准 / 密码 / 时间 / 上限; 对……设定…….",
  "collo": [
   "设定目标",
   "设定密码",
   "设定标准",
   "设定上限"
  ],
  "exList": [
   {
    "zh": "它确实是没有对发展中国家减排设定绝对量，但是它对发达国家设定了减排标准。",
    "vn": "Đúng là nó không đặt ra mức giảm phát thải tuyệt đối cho các nước đang phát triển, nhưng nó đặt tiêu chuẩn giảm phát thải cho các nước phát triển.",
    "py": "Tā quèshí shì méiyǒu duì fāzhǎnzhōng guójiā jiǎnpái shèdìng juéduìliàng, dànshì tā duì fādá guójiā shèdìng le jiǎnpái biāozhǔn."
   },
   {
    "zh": "新手机到手以后，第一件事就是设定一个复杂一点儿的密码。",
    "vn": "Điện thoại mới về tay, việc đầu tiên là cài một mật khẩu phức tạp một chút.",
    "py": "Xīn shǒujī dào shǒu yǐhòu, dì-yī jiàn shì jiùshì shèdìng yí ge fùzá yìdiǎnr de mìmǎ."
   },
   {
    "zh": "给自己设定的目标太高，反倒容易半途而废。",
    "vn": "Đặt cho mình mục tiêu quá cao ngược lại dễ bỏ dở giữa chừng. (Ôn 反倒 — 顶石 Bài 1)",
    "py": "Gěi zìjǐ shèdìng de mùbiāo tài gāo, fǎndào róngyì bàntú'érfèi."
   }
  ],
  "colloFull": [
   {
    "zh": "设定目标",
    "vn": "đặt mục tiêu",
    "py": "Shèdìng mùbiāo"
   },
   {
    "zh": "设定密码",
    "vn": "cài mật khẩu",
    "py": "Shèdìng mìmǎ"
   },
   {
    "zh": "设定标准",
    "vn": "đặt tiêu chuẩn",
    "py": "Shèdìng biāozhǔn"
   },
   {
    "zh": "设定上限",
    "vn": "đặt mức trần",
    "py": "Shèdìng shàngxiàn"
   },
   {
    "zh": "设定闹钟",
    "vn": "đặt báo thức",
    "py": "Shèdìng nàozhōng"
   }
  ],
  "patterns": [
   {
    "s": "对 + 对象 + 设定 + 标准 / 绝对量",
    "m": "Đặt ra tiêu chuẩn / hạn mức cho ai"
   },
   {
    "s": "给自己设定 + 目标",
    "m": "Đặt mục tiêu cho bản thân"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thành phố đặt mức trần cho lượng khí thải của mỗi nhà máy.",
    "answer": "这座城市对每家工厂的排放量都设定了上限。",
    "note": "对……设定…… — giống cấu trúc trong bài khoá.",
    "pair": "对……设定……",
    "answerPy": "Zhè zuò chéngshì duì měi jiā gōngchǎng de páifàngliàng dōu shèdìng le shàngxiàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Đặt mục tiêu thì dễ, cái khó nằm ở chỗ kiên trì thực hiện.",
    "answer": "设定目标容易，难就难在坚持落实。",
    "note": "难就难在…… = khó là khó ở chỗ; 落实 (từ 26).",
    "pair": "设定目标",
    "answerPy": "Shèdìng mùbiāo róngyì, nán jiù nán zài jiānchí luòshí."
   }
  ],
  "n": 15,
  "lesson": 1,
  "ex_zh": "它确实是没有对发展中国家减排设定绝对量，但是它对发达国家设定了减排标准。",
  "ex_py": "Tā quèshí shì méiyǒu duì fāzhǎnzhōng guójiā jiǎnpái shèdìng juéduìliàng, dànshì tā duì fādá guójiā shèdìng le jiǎnpái biāozhǔn.",
  "ex_vn": "Đúng là nó không đặt ra mức giảm phát thải tuyệt đối cho các nước đang phát triển, nhưng nó đặt tiêu chuẩn giảm phát thải cho các nước phát triển."
 },
 {
  "zh": "统统",
  "py": "tǒngtǒng",
  "pos": "Phó từ",
  "vn": "tất cả, toàn bộ, hết thảy",
  "hv": "thống thống",
  "em": "🧺",
  "explain": [
   "Phó từ phạm vi, nghĩa là 全, 都 (toàn bộ, đều): 把这些不愉快的经历统统忘掉吧 — hãy quên hết những trải nghiệm không vui này đi.",
   "Đứng trước động từ, tổng kết phạm vi KHÔNG chừa ra cái nào, mạnh hơn 都; khẩu ngữ, sắc thái dứt khoát. Hay đi với câu chữ 把: 把……统统 + V + 掉 / 光. Tương đương 全部 / 通通 (cùng âm, cùng nghĩa)."
  ],
  "usage": "（把 + N）+ 统统 + V（掉 / 光 / 放在……）; 统统 + 都 (nhấn mạnh thêm).",
  "collo": [
   "统统忘掉",
   "统统扔掉",
   "统统放在",
   "统统不要"
  ],
  "exList": [
   {
    "zh": "它有一个总量，就是全世界二氧化碳的排放总量统统放在8000亿吨这个大盘子里。",
    "vn": "Nó có một con số tổng: toàn bộ lượng CO₂ cả thế giới thải ra đều gom hết vào “cái đĩa lớn” 800 tỷ tấn này.",
    "py": "Tā yǒu yí ge zǒngliàng, jiùshì quán shìjiè èryǎnghuàtàn de páifàng zǒngliàng tǒngtǒng fàngzài 8000 yì dūn zhège dà pánzi lǐ."
   },
   {
    "zh": "把这些不愉快的经历统统忘掉吧，明天又是新的一天。",
    "vn": "Hãy quên sạch những chuyện không vui này đi, ngày mai lại là một ngày mới.",
    "py": "Bǎ zhèxiē bù yúkuài de jīnglì tǒngtǒng wàngdiào ba, míngtiān yòu shì xīn de yì tiān."
   },
   {
    "zh": "搬家前，他把用不着的旧东西统统送给了邻居。",
    "vn": "Trước khi chuyển nhà, anh ấy đem toàn bộ đồ cũ không dùng đến cho hàng xóm.",
    "py": "Bānjiā qián, tā bǎ yòngbuzháo de jiù dōngxi tǒngtǒng sònggěi le línjū."
   }
  ],
  "colloFull": [
   {
    "zh": "统统忘掉",
    "vn": "quên sạch",
    "py": "Tǒngtǒng wàngdiào"
   },
   {
    "zh": "统统扔掉",
    "vn": "vứt hết",
    "py": "Tǒngtǒng rēngdiào"
   },
   {
    "zh": "统统放在",
    "vn": "để hết vào",
    "py": "Tǒngtǒng fàngzài"
   },
   {
    "zh": "统统不要",
    "vn": "không cần gì hết",
    "py": "Tǒngtǒng búyào"
   },
   {
    "zh": "统统收起来",
    "vn": "cất hết đi",
    "py": "Tǒngtǒng shōu qǐlai"
   }
  ],
  "patterns": [
   {
    "s": "把 + N + 统统 + V + 掉 / 光",
    "m": "Làm gì đó với toàn bộ N, không chừa lại"
   },
   {
    "s": "N + 统统 + V",
    "m": "N đều … hết"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Túi ni-lông dùng một lần ở siêu thị này đều bị thay hết bằng túi giấy.",
    "answer": "这家超市的一次性塑料袋统统被换成了纸袋。",
    "note": "统统 đứng trước 被 + V.",
    "pair": "统统",
    "answerPy": "Zhè jiā chāoshì de yícìxìng sùliàodài tǒngtǒng bèi huànchéng le zhǐdài."
   },
   {
    "promptLang": "vi",
    "prompt": "Hãy đem hết những gì em biết kể ra, đừng giấu.",
    "answer": "把你知道的统统说出来，别瞒着。",
    "note": "把……统统 + V出来.",
    "pair": "把……统统",
    "answerPy": "Bǎ nǐ zhīdao de tǒngtǒng shuō chūlai, bié mán zhe."
   }
  ],
  "n": 16,
  "lesson": 1,
  "ex_zh": "它有一个总量，就是全世界二氧化碳的排放总量统统放在8000亿吨这个大盘子里。",
  "ex_py": "Tā yǒu yí ge zǒngliàng, jiùshì quán shìjiè èryǎnghuàtàn de páifàng zǒngliàng tǒngtǒng fàngzài 8000 yì dūn zhège dà pánzi lǐ.",
  "ex_vn": "Nó có một con số tổng: toàn bộ lượng CO₂ cả thế giới thải ra đều gom hết vào “cái đĩa lớn” 800 tỷ tấn này."
 },
 {
  "zh": "人均",
  "py": "rénjūn",
  "pos": "Động từ",
  "vn": "bình quân đầu người",
  "hv": "nhân quân",
  "em": "👥",
  "explain": [
   "Tính bình quân theo đầu người (按人平均算): 人均消费 (chi tiêu bình quân đầu người), 人均支出 (chi bình quân mỗi người). Sách xếp là động từ vì 人均 = 按人平均 (một hành động tính toán), nhưng trong câu hay làm định ngữ đứng trước danh từ.",
   "Tiếng Việt: “bình quân đầu người”. Lưu ý trật tự: tiếng Trung 人均收入 (bình quân đầu người + thu nhập) → tiếng Việt đảo: thu nhập bình quân đầu người. Còn dùng làm vị ngữ: 人均三百元 (mỗi người bình quân 300 tệ)."
  ],
  "usage": "人均 + 收入 / 消费 / 支出 / GDP / 排放量 / 排放权; (费用) + 人均 + số tiền.",
  "collo": [
   "人均收入",
   "人均消费",
   "人均排放",
   "人均面积"
  ],
  "exList": [
   {
    "zh": "也就是说，今后发达国家的人均排放权是发展中国家的2.3倍。",
    "vn": "Nói cách khác, sau này quyền phát thải bình quân đầu người của nước phát triển gấp 2,3 lần nước đang phát triển.",
    "py": "Yě jiùshì shuō, jīnhòu fādá guójiā de rénjūn páifàngquán shì fāzhǎnzhōng guójiā de 2.3 bèi."
   },
   {
    "zh": "这家餐厅人均消费两百块左右，环境还不错。",
    "vn": "Nhà hàng này chi tiêu bình quân khoảng 200 tệ một người, không gian khá ổn.",
    "py": "Zhè jiā cāntīng rénjūn xiāofèi liǎngbǎi kuài zuǒyòu, huánjìng hái búcuò."
   },
   {
    "zh": "虽然这个国家经济总量很大，但人均收入并不高。",
    "vn": "Tuy tổng quy mô kinh tế của nước này rất lớn, nhưng thu nhập bình quân đầu người lại không cao.",
    "py": "Suīrán zhège guójiā jīngjì zǒngliàng hěn dà, dàn rénjūn shōurù bìng bù gāo."
   }
  ],
  "colloFull": [
   {
    "zh": "人均收入",
    "vn": "thu nhập bình quân đầu người",
    "py": "Rénjūn shōurù"
   },
   {
    "zh": "人均消费",
    "vn": "chi tiêu bình quân đầu người",
    "py": "Rénjūn xiāofèi"
   },
   {
    "zh": "人均支出",
    "vn": "chi bình quân mỗi người",
    "py": "Rénjūn zhīchū"
   },
   {
    "zh": "人均排放量",
    "vn": "lượng phát thải bình quân đầu người",
    "py": "Rénjūn páifàngliàng"
   },
   {
    "zh": "人均住房面积",
    "vn": "diện tích nhà ở bình quân đầu người",
    "py": "Rénjūn zhùfáng miànjī"
   }
  ],
  "patterns": [
   {
    "s": "人均 + N",
    "m": "N bình quân đầu người (tiếng Việt đảo trật tự)"
   },
   {
    "s": "……，人均 + số lượng",
    "m": "Mỗi người bình quân bao nhiêu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tổng lượng phát thải của nước này đứng đầu thế giới, nhưng tính theo đầu người thì không cao.",
    "answer": "这个国家的排放总量位居世界第一，但人均排放量并不高。",
    "note": "Đối lập 总量 ↔ 人均 — đúng lập luận của bài khoá.",
    "pair": "人均排放量",
    "answerPy": "Zhège guójiā de páifàng zǒngliàng wèijū shìjiè dì-yī, dàn rénjūn páifàngliàng bìng bù gāo."
   },
   {
    "promptLang": "vi",
    "prompt": "Chuyến đi này bình quân mỗi người tốn hai nghìn tệ, cả nhà bàn rồi chốt chia đều.",
    "answer": "这次旅行人均花了两千块，全家商定平摊。",
    "note": "人均 + số tiền; 商定 (từ 1).",
    "pair": "人均 + số",
    "answerPy": "Zhè cì lǚxíng rénjūn huā le liǎngqiān kuài, quánjiā shāngdìng píngtān."
   }
  ],
  "n": 17,
  "lesson": 1,
  "ex_zh": "也就是说，今后发达国家的人均排放权是发展中国家的2.3倍。",
  "ex_py": "Yě jiùshì shuō, jīnhòu fādá guójiā de rénjūn páifàngquán shì fāzhǎnzhōng guójiā de 2.3 bèi.",
  "ex_vn": "Nói cách khác, sau này quyền phát thải bình quân đầu người của nước phát triển gấp 2,3 lần nước đang phát triển."
 },
 {
  "zh": "基数",
  "py": "jīshù",
  "pos": "Danh từ",
  "vn": "cơ số, con số gốc (để tính toán, so sánh)",
  "hv": "cơ số",
  "em": "🔢",
  "explain": [
   "Con số được dùng làm tiêu chuẩn hoặc điểm xuất phát để tính toán (作为计算标准或起点的数目). Ví dụ: lấy lượng phát thải năm 1990 làm 基数 rồi tính giảm bao nhiêu %.",
   "Trùng Hán Việt “cơ số” nhưng nghĩa hẹp hơn: trong đời thường 基数 hay dùng trong lập luận “基数大 / 基数小”: điểm xuất phát lớn thì dù giảm nhiều % vẫn còn nhiều (đúng lập luận của 丁仲礼); điểm xuất phát nhỏ thì tăng vài lần cũng vẫn ít."
  ],
  "usage": "基数大 / 小; 以……为基数; 人口基数, 工资基数.",
  "collo": [
   "基数大",
   "人口基数",
   "以……为基数",
   "基数小"
  ],
  "exList": [
   {
    "zh": "尽管减80%，一步一步往下减，但是发达国家基数大，是发展中国家的4.8倍。",
    "vn": "Dù giảm 80%, giảm dần từng bước, nhưng cơ số của nước phát triển lớn, gấp 4,8 lần nước đang phát triển.",
    "py": "Jǐnguǎn jiǎn 80%, yí bù yí bù wǎng xià jiǎn, dànshì fādá guójiā jīshù dà, shì fāzhǎnzhōng guójiā de 4.8 bèi."
   },
   {
    "zh": "中国人口基数大，哪怕只有百分之一的人参加，也是一千多万人。",
    "vn": "Dân số Trung Quốc có cơ số lớn, dù chỉ 1% số người tham gia thì cũng là hơn mười triệu người.",
    "py": "Zhōngguó rénkǒu jīshù dà, nǎpà zhǐyǒu bǎifēnzhī yì de rén cānjiā, yě shì yìqiān duō wàn rén."
   },
   {
    "zh": "去年的销量基数小，所以今年增长百分之五十也不算多。",
    "vn": "Doanh số năm ngoái có con số gốc nhỏ, nên năm nay tăng 50% cũng chẳng đáng là bao.",
    "py": "Qùnián de xiāoliàng jīshù xiǎo, suǒyǐ jīnnián zēngzhǎng bǎifēnzhī wǔshí yě bú suàn duō."
   }
  ],
  "colloFull": [
   {
    "zh": "基数大",
    "vn": "con số gốc lớn",
    "py": "Jīshù dà"
   },
   {
    "zh": "基数小",
    "vn": "con số gốc nhỏ",
    "py": "Jīshù xiǎo"
   },
   {
    "zh": "人口基数",
    "vn": "quy mô dân số (làm gốc)",
    "py": "Rénkǒu jīshù"
   },
   {
    "zh": "以1990年为基数",
    "vn": "lấy năm 1990 làm mốc tính",
    "py": "Yǐ 1990 nián wéi jīshù"
   },
   {
    "zh": "工资基数",
    "vn": "mức lương làm căn cứ tính",
    "py": "Gōngzī jīshù"
   }
  ],
  "patterns": [
   {
    "s": "（因为）基数大，（所以）……",
    "m": "Lập luận: điểm xuất phát lớn nên …"
   },
   {
    "s": "以 + 年份 / 数字 + 为基数",
    "m": "Lấy … làm mốc để tính"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Các nước phát triển có cơ số lớn, giảm 80% thì lượng còn lại vẫn rất đáng kể — nói cách khác, cách tính này chưa chắc công bằng.",
    "answer": "发达国家基数大，减了80%剩下的量还是很可观，换句话说，这种算法未必公平。",
    "note": "换句话说 + 未必; 可观 = đáng kể.",
    "pair": "基数大",
    "answerPy": "Fādá guójiā jīshù dà, jiǎn le 80% shèngxià de liàng háishi hěn kěguān, huàn jù huà shuō, zhè zhǒng suànfǎ wèibì gōngpíng."
   },
   {
    "promptLang": "vi",
    "prompt": "Theo lý thì tăng gấp đôi là nhiều lắm, nhưng cơ số vốn nhỏ nên thật ra không hẳn vậy.",
    "answer": "按说翻了一番很多了，可原来的基数小，其实不尽然。",
    "note": "Ôn 按说 (顶石 Bài 1), 不尽然 (顶石 Bài 2).",
    "pair": "按说 · 不尽然",
    "answerPy": "Ànshuō fān le yì fān hěn duō le, kě yuánlái de jīshù xiǎo, qíshí bú jìnrán."
   }
  ],
  "n": 18,
  "lesson": 1,
  "ex_zh": "尽管减80%，一步一步往下减，但是发达国家基数大，是发展中国家的4.8倍。",
  "ex_py": "Jǐnguǎn jiǎn 80%, yí bù yí bù wǎng xià jiǎn, dànshì fādá guójiā jīshù dà, shì fāzhǎnzhōng guójiā de 4.8 bèi.",
  "ex_vn": "Dù giảm 80%, giảm dần từng bước, nhưng cơ số của nước phát triển lớn, gấp 4,8 lần nước đang phát triển."
 },
 {
  "zh": "限定",
  "py": "xiàndìng",
  "pos": "Động từ",
  "vn": "giới hạn, hạn định (phạm vi, thời gian)",
  "hv": "hạn định",
  "em": "🚧",
  "explain": [
   "Quy định phạm vi của thời gian, không gian hoặc hành động (规定时间、空间或动作的范围): 限定作用 (tác dụng giới hạn), 限定范围 (giới hạn phạm vi).",
   "Trùng Hán Việt “hạn định”. So với 限制 (hạn chế — kìm lại, không cho vượt): 限定 nhấn mạnh việc VẠCH RA khung, con số cụ thể (限定时间 / 人数 / 字数); 限制 nhấn mạnh việc kìm hãm (限制自由, 限制发展). Bài khoá: 对今后的排放进行严格的限定 — đặt khung nghiêm ngặt cho lượng phát thải."
  ],
  "usage": "限定 + 时间 / 范围 / 人数 / 字数; 对……进行（严格的）限定; 限定在……以内.",
  "collo": [
   "限定范围",
   "限定时间",
   "严格的限定",
   "限定人数"
  ],
  "exList": [
   {
    "zh": "如果国际上对今后的排放进行严格的限定的话，那么二氧化碳的排放权就会变成一种非常稀缺的、不可多得的商品。",
    "vn": "Nếu quốc tế giới hạn nghiêm ngặt lượng phát thải sau này, thì quyền phát thải CO₂ sẽ trở thành một thứ hàng hoá cực kỳ khan hiếm, khó lòng có được.",
    "py": "Rúguǒ guójì shàng duì jīnhòu de páifàng jìnxíng yángé de xiàndìng dehuà, nàme èryǎnghuàtàn de páifàngquán jiù huì biànchéng yì zhǒng fēicháng xīquē de, bùkě-duōdé de shāngpǐn."
   },
   {
    "zh": "这次作文比赛限定字数在八百字以内。",
    "vn": "Cuộc thi viết văn lần này giới hạn số chữ trong vòng 800 chữ.",
    "py": "Zhè cì zuòwén bǐsài xiàndìng zìshù zài bābǎi zì yǐnèi."
   },
   {
    "zh": "这款限定版球鞋只在三个城市发售，一上市就被抢光了。",
    "vn": "Mẫu giày phiên bản giới hạn này chỉ bán ở ba thành phố, vừa tung ra đã bị mua sạch.",
    "py": "Zhè kuǎn xiàndìngbǎn qiúxié zhǐ zài sān ge chéngshì fāshòu, yí shàngshì jiù bèi qiǎngguāng le."
   }
  ],
  "colloFull": [
   {
    "zh": "限定范围",
    "vn": "giới hạn phạm vi",
    "py": "Xiàndìng fànwéi"
   },
   {
    "zh": "限定时间",
    "vn": "giới hạn thời gian",
    "py": "Xiàndìng shíjiān"
   },
   {
    "zh": "严格的限定",
    "vn": "sự giới hạn nghiêm ngặt",
    "py": "Yángé de xiàndìng"
   },
   {
    "zh": "限定人数",
    "vn": "giới hạn số người",
    "py": "Xiàndìng rénshù"
   },
   {
    "zh": "限定版",
    "vn": "phiên bản giới hạn",
    "py": "Xiàndìngbǎn"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 进行（严格的）限定",
    "m": "Đặt khung giới hạn (nghiêm ngặt) cho N"
   },
   {
    "s": "限定 + 在 + phạm vi / con số + 以内",
    "m": "Giới hạn trong vòng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bảo tàng giới hạn mỗi ngày chỉ đón 3.000 khách, nhưng người muốn vào xem thì nhiều lắm.",
    "answer": "博物馆限定每天只接待三千名游客，可想进去参观的人有的是。",
    "note": "Ôn trước ……有的是 (điểm 7 của bài).",
    "pair": "限定 · 有的是",
    "answerPy": "Bówùguǎn xiàndìng měitiān zhǐ jiēdài sānqiān míng yóukè, kě xiǎng jìnqu cānguān de rén yǒudeshì."
   },
   {
    "promptLang": "vi",
    "prompt": "Thời gian thi được giới hạn trong 90 phút, ai viết không xong thì cũng phải nộp bài.",
    "answer": "考试时间限定在九十分钟以内，写不完也得交卷。",
    "note": "限定在……以内.",
    "pair": "限定在……以内",
    "answerPy": "Kǎoshì shíjiān xiàndìng zài jiǔshí fēnzhōng yǐnèi, xiě bu wán yě děi jiāojuàn."
   }
  ],
  "n": 19,
  "lesson": 1,
  "ex_zh": "如果国际上对今后的排放进行严格的限定的话，那么二氧化碳的排放权就会变成一种非常稀缺的、不可多得的商品。",
  "ex_py": "Rúguǒ guójì shàng duì jīnhòu de páifàng jìnxíng yángé de xiàndìng dehuà, nàme èryǎnghuàtàn de páifàngquán jiù huì biànchéng yì zhǒng fēicháng xīquē de, bùkě-duōdé de shāngpǐn.",
  "ex_vn": "Nếu quốc tế giới hạn nghiêm ngặt lượng phát thải sau này, thì quyền phát thải CO₂ sẽ trở thành một thứ hàng hoá cực kỳ khan hiếm, khó lòng có được."
 },
 {
  "zh": "稀缺",
  "py": "xīquē",
  "pos": "Tính từ",
  "vn": "khan hiếm",
  "hv": "hi khuyết",
  "em": "💎",
  "explain": [
   "Thiếu thốn, ít ỏi (缺乏，稀少): 稀缺资源 (tài nguyên khan hiếm), 稀缺能源 (năng lượng khan hiếm).",
   "Tiếng Việt nói “khan hiếm”, không nói “hi khuyết”. Hay dùng trong kinh tế học: thứ gì 稀缺 thì có giá (稀缺商品, 稀缺性). Gần nghĩa 短缺 (thiếu hụt — nhấn mạnh cung không đủ cầu, như 人才短缺) và 匮乏 (thiếu thốn, văn viết)."
  ],
  "usage": "稀缺 + 资源 / 能源 / 商品 / 人才; ……十分稀缺; 稀缺性. (từ mở rộng *)",
  "collo": [
   "稀缺资源",
   "稀缺能源",
   "稀缺商品",
   "十分稀缺"
  ],
  "exList": [
   {
    "zh": "你不够排你就得买，前提是你承认二氧化碳排放配额是一种稀缺商品。",
    "vn": "Bạn không đủ hạn mức để thải thì phải mua, với tiền đề là bạn thừa nhận hạn ngạch phát thải CO₂ là một loại hàng hoá khan hiếm.",
    "py": "Nǐ bú gòu pái nǐ jiù děi mǎi, qiántí shì nǐ chéngrèn èryǎnghuàtàn páifàng pèi'é shì yì zhǒng xīquē shāngpǐn."
   },
   {
    "zh": "在沙漠地区，水是最稀缺的资源。",
    "vn": "Ở vùng sa mạc, nước là tài nguyên khan hiếm nhất.",
    "py": "Zài shāmò dìqū, shuǐ shì zuì xīquē de zīyuán."
   },
   {
    "zh": "懂技术又会外语的人才在这个行业里十分稀缺。",
    "vn": "Nhân tài vừa giỏi kỹ thuật vừa biết ngoại ngữ trong ngành này rất khan hiếm.",
    "py": "Dǒng jìshù yòu huì wàiyǔ de réncái zài zhège hángyè lǐ shífēn xīquē."
   }
  ],
  "colloFull": [
   {
    "zh": "稀缺资源",
    "vn": "tài nguyên khan hiếm",
    "py": "Xīquē zīyuán"
   },
   {
    "zh": "稀缺能源",
    "vn": "năng lượng khan hiếm",
    "py": "Xīquē néngyuán"
   },
   {
    "zh": "稀缺商品",
    "vn": "hàng hoá khan hiếm",
    "py": "Xīquē shāngpǐn"
   },
   {
    "zh": "稀缺人才",
    "vn": "nhân tài hiếm",
    "py": "Xīquē réncái"
   },
   {
    "zh": "十分稀缺",
    "vn": "rất khan hiếm",
    "py": "Shífēn xīquē"
   }
  ],
  "patterns": [
   {
    "s": "稀缺 + 的 + N",
    "m": "N khan hiếm"
   },
   {
    "s": "N + 越来越 / 十分 + 稀缺",
    "m": "N ngày càng / rất khan hiếm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tài nguyên giáo dục chất lượng vốn khan hiếm, giá nhà khu trường điểm đương nhiên nước lên thuyền lên.",
    "answer": "优质教育资源本来就稀缺，学区房的价格自然水涨船高。",
    "note": "Ôn 水涨船高 (顶石 Bài 2).",
    "pair": "水涨船高",
    "answerPy": "Yōuzhì jiàoyù zīyuán běnlái jiù xīquē, xuéqūfáng de jiàgé zìrán shuǐzhǎng-chuángāo."
   },
   {
    "promptLang": "vi",
    "prompt": "Thời gian là thứ tài nguyên khan hiếm nhất, đừng để nó trôi qua vô ích.",
    "answer": "时间是最稀缺的资源，别让它白白流走。",
    "note": "Ôn 白白 + V (顶石 Bài 6).",
    "pair": "白白",
    "answerPy": "Shíjiān shì zuì xīquē de zīyuán, bié ràng tā báibái liúzǒu."
   }
  ],
  "n": 20,
  "lesson": 1,
  "ex_zh": "你不够排你就得买，前提是你承认二氧化碳排放配额是一种稀缺商品。",
  "ex_py": "Nǐ bú gòu pái nǐ jiù děi mǎi, qiántí shì nǐ chéngrèn èryǎnghuàtàn páifàng pèi'é shì yì zhǒng xīquē shāngpǐn.",
  "ex_vn": "Bạn không đủ hạn mức để thải thì phải mua, với tiền đề là bạn thừa nhận hạn ngạch phát thải CO₂ là một loại hàng hoá khan hiếm."
 },
 {
  "zh": "配额",
  "py": "pèi'é",
  "pos": "Danh từ",
  "vn": "hạn ngạch, định mức được phân",
  "hv": "phối ngạch",
  "em": "🎫",
  "explain": [
   "Số lượng được phân chia (分配的数额): 进口配额 (hạn ngạch nhập khẩu), 配额限制 (hạn chế bằng hạn ngạch).",
   "Tiếng Việt: “hạn ngạch” (quota) — gần với Hán Việt “phối ngạch” (配 = phân phối, 额 = mức). Chú ý pinyin có dấu cách âm: pèi'é. 碳排放配额 = hạn ngạch phát thải carbon: doanh nghiệp được phân một mức, thải vượt thì phải mua thêm của doanh nghiệp khác (thị trường carbon)."
  ],
  "usage": "进口 / 出口 / 排放 + 配额; 配额限制; 分配配额; 超出配额. (từ mở rộng *)",
  "collo": [
   "进口配额",
   "排放配额",
   "配额限制",
   "分配配额"
  ],
  "exList": [
   {
    "zh": "前提是你承认二氧化碳排放配额是一种稀缺商品。",
    "vn": "Tiền đề là bạn thừa nhận hạn ngạch phát thải CO₂ là một loại hàng hoá khan hiếm.",
    "py": "Qiántí shì nǐ chéngrèn èryǎnghuàtàn páifàng pèi'é shì yì zhǒng xīquē shāngpǐn."
   },
   {
    "zh": "这家工厂的排放超出了配额，只好向别的企业购买。",
    "vn": "Lượng thải của nhà máy này vượt hạn ngạch, đành phải mua thêm của doanh nghiệp khác.",
    "py": "Zhè jiā gōngchǎng de páifàng chāochū le pèi'é, zhǐhǎo xiàng biéde qǐyè gòumǎi."
   },
   {
    "zh": "政府取消了大米的出口配额限制，农民的收入相应增加了。",
    "vn": "Chính phủ bỏ hạn chế hạn ngạch xuất khẩu gạo, thu nhập của nông dân cũng tăng theo. (Ôn 相应 — 顶石 Bài 2)",
    "py": "Zhèngfǔ qǔxiāo le dàmǐ de chūkǒu pèi'é xiànzhì, nóngmín de shōurù xiāngyìng zēngjiā le."
   }
  ],
  "colloFull": [
   {
    "zh": "进口配额",
    "vn": "hạn ngạch nhập khẩu",
    "py": "Jìnkǒu pèi'é"
   },
   {
    "zh": "排放配额",
    "vn": "hạn ngạch phát thải",
    "py": "Páifàng pèi'é"
   },
   {
    "zh": "配额限制",
    "vn": "hạn chế bằng hạn ngạch",
    "py": "Pèi'é xiànzhì"
   },
   {
    "zh": "分配配额",
    "vn": "phân bổ hạn ngạch",
    "py": "Fēnpèi pèi'é"
   },
   {
    "zh": "超出配额",
    "vn": "vượt hạn ngạch",
    "py": "Chāochū pèi'é"
   }
  ],
  "patterns": [
   {
    "s": "超出 / 用完 + 配额",
    "m": "Vượt / dùng hết hạn ngạch"
   },
   {
    "s": "给……分配 + 配额",
    "m": "Phân bổ hạn ngạch cho …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hạn ngạch phát thải được phân bổ thế nào, rốt cuộc phụ thuộc vào cuộc đàm phán giữa các nước.",
    "answer": "排放配额怎么分配，最终取决于各国之间的谈判。",
    "note": "Ôn trước 取决于 (điểm 8 của bài).",
    "pair": "配额 · 取决于",
    "answerPy": "Páifàng pèi'é zěnme fēnpèi, zuìzhōng qǔjué yú gèguó zhījiān de tánpàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Hạn ngạch năm nay đã dùng hết, đơn hàng mới đành chờ sang năm.",
    "answer": "今年的配额已经用完了，新的订单只好等到明年。",
    "note": "用完配额.",
    "pair": "用完配额",
    "answerPy": "Jīnnián de pèi'é yǐjīng yòngwán le, xīn de dìngdān zhǐhǎo děngdào míngnián."
   }
  ],
  "n": 21,
  "lesson": 1,
  "ex_zh": "前提是你承认二氧化碳排放配额是一种稀缺商品。",
  "ex_py": "Qiántí shì nǐ chéngrèn èryǎnghuàtàn páifàng pèi'é shì yì zhǒng xīquē shāngpǐn.",
  "ex_vn": "Tiền đề là bạn thừa nhận hạn ngạch phát thải CO₂ là một loại hàng hoá khan hiếm."
 },
 {
  "zh": "余下",
  "py": "yúxià",
  "pos": "Động từ",
  "vn": "còn lại, thừa ra",
  "hv": "dư hạ",
  "em": "➗",
  "explain": [
   "Còn lại, thừa ra (剩下来的，多出来的): 一千元，用去六百，还余下四百 — một nghìn tệ, tiêu sáu trăm, còn lại bốn trăm.",
   "Văn viết hơn 剩下. Rất hay làm định ngữ: 余下的 + N (余下的55亿人 = 5,5 tỷ người còn lại; 余下的时间 = thời gian còn lại). “Dư” trong Hán Việt chính là 余, nhưng tiếng Việt nói “còn lại”."
  ],
  "usage": "余下的 + N; （还）余下 + số lượng; 余下来. (từ mở rộng *)",
  "collo": [
   "余下的时间",
   "余下的钱",
   "余下的部分",
   "还余下"
  ],
  "exList": [
   {
    "zh": "发达国家多少人口，11亿人口，余下的55亿人分56%的蛋糕，那么你说公平不公平？",
    "vn": "Các nước phát triển có bao nhiêu dân? 1,1 tỷ người. 5,5 tỷ người còn lại chia nhau 56% chiếc bánh — vậy anh nói xem có công bằng không?",
    "py": "Fādá guójiā duōshao rénkǒu, 11 yì rénkǒu, yúxià de 55 yì rén fēn 56% de dàngāo, nàme nǐ shuō gōngpíng bù gōngpíng?"
   },
   {
    "zh": "他把工资的一半寄回老家，余下的钱勉强够自己生活。",
    "vn": "Anh ấy gửi một nửa tiền lương về quê, số tiền còn lại vừa đủ cho mình sống.",
    "py": "Tā bǎ gōngzī de yíbàn jì huí lǎojiā, yúxià de qián miǎnqiǎng gòu zìjǐ shēnghuó."
   },
   {
    "zh": "考试还余下十分钟，她已经把试卷检查了两遍。",
    "vn": "Giờ thi còn lại mười phút, cô ấy đã kiểm tra bài hai lượt.",
    "py": "Kǎoshì hái yúxià shí fēnzhōng, tā yǐjīng bǎ shìjuàn jiǎnchá le liǎng biàn."
   }
  ],
  "colloFull": [
   {
    "zh": "余下的时间",
    "vn": "thời gian còn lại",
    "py": "Yúxià de shíjiān"
   },
   {
    "zh": "余下的钱",
    "vn": "số tiền còn lại",
    "py": "Yúxià de qián"
   },
   {
    "zh": "余下的部分",
    "vn": "phần còn lại",
    "py": "Yúxià de bùfen"
   },
   {
    "zh": "余下的人",
    "vn": "những người còn lại",
    "py": "Yúxià de rén"
   },
   {
    "zh": "还余下四百",
    "vn": "còn lại bốn trăm",
    "py": "Hái yúxià sìbǎi"
   }
  ],
  "patterns": [
   {
    "s": "余下的 + N",
    "m": "N còn lại"
   },
   {
    "s": "A，用去 B，还余下 C",
    "m": "Có A, dùng B, còn lại C"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ba phần tư đất đai dùng để trồng trọt, phần còn lại đều xây nhà ở.",
    "answer": "四分之三的土地用来种庄稼，余下的部分统统盖了住房。",
    "note": "余下的部分 + 统统 (từ 16).",
    "pair": "余下的部分",
    "answerPy": "Sì fēn zhī sān de tǔdì yònglái zhòng zhuāngjia, yúxià de bùfen tǒngtǒng gài le zhùfáng."
   },
   {
    "promptLang": "vi",
    "prompt": "Thời gian còn lại của kỳ nghỉ không nhiều, em không ngại sắp xếp kế hoạch học tập trước.",
    "answer": "假期余下的时间不多了，你不妨先把学习计划安排好。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨",
    "answerPy": "Jiàqī yúxià de shíjiān bù duō le, nǐ bùfáng xiān bǎ xuéxí jìhuà ānpái hǎo."
   }
  ],
  "n": 22,
  "lesson": 1,
  "ex_zh": "发达国家多少人口，11亿人口，余下的55亿人分56%的蛋糕，那么你说公平不公平？",
  "ex_py": "Fādá guójiā duōshao rénkǒu, 11 yì rénkǒu, yúxià de 55 yì rén fēn 56% de dàngāo, nàme nǐ shuō gōngpíng bù gōngpíng?",
  "ex_vn": "Các nước phát triển có bao nhiêu dân? 1,1 tỷ người. 5,5 tỷ người còn lại chia nhau 56% chiếc bánh — vậy anh nói xem có công bằng không?"
 },
 {
  "zh": "算账",
  "py": "suàn//zhàng",
  "pos": "Động từ",
  "vn": "tính toán sổ sách, tính tiền; (bóng) tính sổ",
  "hv": "toán trướng",
  "em": "🧮",
  "explain": [
   "Thống kê, tính toán sổ sách (统计、计算账目). Là từ ly hợp (sách ghi suàn//zhàng): chen được thành phần vào giữa — 算一下账, 算了一笔账, 算算账 (như bài khoá: 那你算算账).",
   "Nghĩa bóng: ① “tính thử cho rõ lợi hại” (算一笔经济账); ② “tính sổ, trả đũa” (我回头再跟你算账!). Không mang tân ngữ trực tiếp: không nói *算账这些钱, phải nói 把这些钱的账算一下 / 算一下这些钱."
  ],
  "usage": "算账; 算算账 / 算一下账 / 算一笔账; 跟……算账 (tính sổ với ai); 算经济账.",
  "collo": [
   "算算账",
   "算一笔账",
   "跟他算账",
   "算经济账"
  ],
  "exList": [
   {
    "zh": "那你算算账。假如告诉你，中国从2020年以后，每年花一万亿人民币去购买二氧化碳排放权，你会怎么想？",
    "vn": "Thế thì anh tính thử xem. Giả sử người ta bảo anh: từ sau năm 2020, mỗi năm Trung Quốc phải bỏ ra một nghìn tỷ nhân dân tệ để mua quyền phát thải CO₂, anh sẽ nghĩ sao?",
    "py": "Nà nǐ suànsuan zhàng. Jiǎrú gàosu nǐ, Zhōngguó cóng 2020 nián yǐhòu, měinián huā yí wàn yì rénmínbì qù gòumǎi èryǎnghuàtàn páifàngquán, nǐ huì zěnme xiǎng?"
   },
   {
    "zh": "月底了，妈妈坐在桌前算账，看看这个月花了多少钱。",
    "vn": "Cuối tháng, mẹ ngồi bên bàn tính sổ xem tháng này tiêu hết bao nhiêu tiền.",
    "py": "Yuèdǐ le, māma zuò zài zhuō qián suànzhàng, kànkan zhège yuè huā le duōshao qián."
   },
   {
    "zh": "咱们算一笔账：每天少开一小时空调，一年能省下好几百块电费。",
    "vn": "Chúng ta tính thử xem: mỗi ngày bớt bật điều hoà một tiếng, một năm tiết kiệm được mấy trăm tệ tiền điện.",
    "py": "Zánmen suàn yì bǐ zhàng: měitiān shǎo kāi yì xiǎoshí kōngtiáo, yì nián néng shěng xià hǎojǐ bǎi kuài diànfèi."
   }
  ],
  "colloFull": [
   {
    "zh": "算算账",
    "vn": "tính thử xem",
    "py": "Suànsuan zhàng"
   },
   {
    "zh": "算一笔账",
    "vn": "tính một khoản",
    "py": "Suàn yì bǐ zhàng"
   },
   {
    "zh": "算经济账",
    "vn": "tính bài toán kinh tế",
    "py": "Suàn jīngjì zhàng"
   },
   {
    "zh": "跟他算账",
    "vn": "tính sổ với anh ta",
    "py": "Gēn tā suànzhàng"
   },
   {
    "zh": "秋后算账",
    "vn": "đợi xong việc rồi mới tính sổ",
    "py": "Qiūhòu suànzhàng"
   }
  ],
  "patterns": [
   {
    "s": "算 + 一下 / 一笔 + 账",
    "m": "Từ ly hợp: chen số lượng vào giữa"
   },
   {
    "s": "（回头）跟 + 人 + 算账",
    "m": "Tính sổ với ai (nghĩa bóng)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tính thử thì thấy xe điện tuy đắt hơn một chút, nhưng mấy năm sau ngược lại còn tiết kiệm hơn.",
    "answer": "算一笔账就知道，电动车虽然贵一点，几年下来反倒更省钱。",
    "note": "Ôn 反倒 (顶石 Bài 1); 算一笔账.",
    "pair": "算一笔账 · 反倒",
    "answerPy": "Suàn yì bǐ zhàng jiù zhīdao, diàndòngchē suīrán guì yìdiǎn, jǐ nián xiàlai fǎndào gèng shěng qián."
   },
   {
    "promptLang": "vi",
    "prompt": "Ăn xong, chúng tôi tính tiền thì bình quân mỗi người chưa đến một trăm tệ.",
    "answer": "吃完饭我们算了一下账，人均不到一百块。",
    "note": "算了一下账 (ly hợp) + 人均 (từ 17).",
    "pair": "算了一下账",
    "answerPy": "Chīwán fàn wǒmen suànle yíxià zhàng, rénjūn bú dào yìbǎi kuài."
   }
  ],
  "n": 23,
  "lesson": 1,
  "ex_zh": "那你算算账。假如告诉你，中国从2020年以后，每年花一万亿人民币去购买二氧化碳排放权，你会怎么想？",
  "ex_py": "Nà nǐ suànsuan zhàng. Jiǎrú gàosu nǐ, Zhōngguó cóng 2020 nián yǐhòu, měinián huā yí wàn yì rénmínbì qù gòumǎi èryǎnghuàtàn páifàngquán, nǐ huì zěnme xiǎng?",
  "ex_vn": "Thế thì anh tính thử xem. Giả sử người ta bảo anh: từ sau năm 2020, mỗi năm Trung Quốc phải bỏ ra một nghìn tỷ nhân dân tệ để mua quyền phát thải CO₂, anh sẽ nghĩ sao?"
 },
 {
  "zh": "公允",
  "py": "gōngyǔn",
  "pos": "Tính từ",
  "vn": "công bằng, thoả đáng",
  "hv": "công doãn",
  "em": "⚖️",
  "explain": [
   "Công bằng và thoả đáng (公平恰当): 有失公允 (thiếu công bằng), 欠公允 (chưa thoả đáng).",
   "Từ văn viết, trang trọng, gần như chỉ xuất hiện trong mấy cụm cố định: 有失公允, 欠公允, 公允的评价. Tiếng Việt không dùng “công doãn”; dịch là “công bằng, khách quan, thoả đáng”. Khẩu ngữ thì nói 不公平."
  ],
  "usage": "有失公允; 欠公允; 公允的 + 评价 / 结论; 较为公允. (từ mở rộng *)",
  "collo": [
   "有失公允",
   "欠公允",
   "公允的评价",
   "较为公允"
  ],
  "exList": [
   {
    "zh": "假如告诉你，中国从2020年以后，每年花一万亿人民币去购买二氧化碳排放权，你会怎么想，是不是有失公允？",
    "vn": "Giả sử người ta bảo anh: từ sau năm 2020 mỗi năm Trung Quốc phải bỏ ra một nghìn tỷ nhân dân tệ để mua quyền phát thải CO₂, anh sẽ nghĩ sao, có phải là thiếu công bằng không?",
    "py": "Jiǎrú gàosu nǐ, Zhōngguó cóng 2020 nián yǐhòu, měinián huā yí wàn yì rénmínbì qù gòumǎi èryǎnghuàtàn páifàngquán, nǐ huì zěnme xiǎng, shì bu shì yǒushī gōngyǔn?"
   },
   {
    "zh": "只凭一次考试成绩来评价学生，未免欠公允。",
    "vn": "Chỉ dựa vào một lần thi để đánh giá học sinh thì khó tránh khỏi thiếu thoả đáng. (Ôn 未免 — 顶石 Bài 1)",
    "py": "Zhǐ píng yí cì kǎoshì chéngjì lái píngjià xuésheng, wèimiǎn qiàn gōngyǔn."
   },
   {
    "zh": "这篇书评对作者的评价比较公允，既肯定了优点，也指出了不足。",
    "vn": "Bài điểm sách này đánh giá tác giả khá khách quan, vừa ghi nhận ưu điểm vừa chỉ ra chỗ chưa tốt.",
    "py": "Zhè piān shūpíng duì zuòzhě de píngjià bǐjiào gōngyǔn, jì kěndìng le yōudiǎn, yě zhǐchū le bùzú."
   }
  ],
  "colloFull": [
   {
    "zh": "有失公允",
    "vn": "thiếu công bằng",
    "py": "Yǒushī gōngyǔn"
   },
   {
    "zh": "欠公允",
    "vn": "chưa thoả đáng",
    "py": "Qiàn gōngyǔn"
   },
   {
    "zh": "公允的评价",
    "vn": "đánh giá khách quan",
    "py": "Gōngyǔn de píngjià"
   },
   {
    "zh": "较为公允",
    "vn": "tương đối công bằng",
    "py": "Jiàowéi gōngyǔn"
   },
   {
    "zh": "公允地说",
    "vn": "nói một cách công bằng",
    "py": "Gōngyǔn de shuō"
   }
  ],
  "patterns": [
   {
    "s": "……（是不是）有失公允",
    "m": "… (có phải) thiếu công bằng"
   },
   {
    "s": "对……的评价（比较）公允",
    "m": "Đánh giá về … (khá) khách quan"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bắt các nước nghèo và nước giàu thực hiện cùng một tiêu chuẩn, có người cho rằng như thế thiếu công bằng.",
    "answer": "让穷国和富国实施同一个标准，有人认为这样做有失公允。",
    "note": "有失公允 — cũng là điểm ngữ pháp 5 (有 + động từ đơn âm).",
    "pair": "有失公允",
    "answerPy": "Ràng qióngguó hé fùguó shíshī tóng yí ge biāozhǔn, yǒurén rènwéi zhèyàng zuò yǒushī gōngyǔn."
   },
   {
    "promptLang": "vi",
    "prompt": "Nói một cách công bằng, cuốn sách này tuy có chỗ thiếu sót nhưng vẫn là một tác phẩm hay hiếm có.",
    "answer": "公允地说，这本书虽然有不足之处，但仍是一部不可多得的好作品。",
    "note": "Ôn trước 不可多得 (thành ngữ 4 của bài).",
    "pair": "公允地说",
    "answerPy": "Gōngyǔn de shuō, zhè běn shū suīrán yǒu bùzú zhī chù, dàn réng shì yí bù bùkě-duōdé de hǎo zuòpǐn."
   }
  ],
  "n": 24,
  "lesson": 1,
  "ex_zh": "假如告诉你，中国从2020年以后，每年花一万亿人民币去购买二氧化碳排放权，你会怎么想，是不是有失公允？",
  "ex_py": "Jiǎrú gàosu nǐ, Zhōngguó cóng 2020 nián yǐhòu, měinián huā yí wàn yì rénmínbì qù gòumǎi èryǎnghuàtàn páifàngquán, nǐ huì zěnme xiǎng, shì bu shì yǒushī gōngyǔn?",
  "ex_vn": "Giả sử người ta bảo anh: từ sau năm 2020 mỗi năm Trung Quốc phải bỏ ra một nghìn tỷ nhân dân tệ để mua quyền phát thải CO₂, anh sẽ nghĩ sao, có phải là thiếu công bằng không?"
 },
 {
  "zh": "保障",
  "py": "bǎozhàng",
  "pos": "Động từ",
  "vn": "bảo đảm, bảo vệ (quyền lợi, an toàn)",
  "hv": "bảo chướng",
  "em": "🛡️",
  "explain": [
   "Bảo vệ (tính mạng, tài sản, quyền lợi…) không bị xâm phạm và phá hoại (保护（生命、财产、权利等），使不受侵犯和破坏): 保障人身安全 (bảo đảm an toàn thân thể), 保障公民权利 (bảo đảm quyền công dân). Cũng làm danh từ: 社会保障 (an sinh xã hội), 生活有保障.",
   "Tiếng Việt không nói “bảo chướng”, mà dịch “bảo đảm / bảo vệ”. Phân biệt với 保证 (cam đoan, đảm bảo làm được — 我保证按时完成) và 确保 (chắc chắn đảm bảo). 保障 đi với quyền lợi, an toàn, cung ứng; mang tính lâu dài, có hệ thống."
  ],
  "usage": "保障 + 权利 / 安全 / 供应 / 生活; 社会保障; 有 / 没有 + 保障.",
  "collo": [
   "保障权利",
   "保障安全",
   "社会保障",
   "生活有保障"
  ],
  "exList": [
   {
    "zh": "维护发展中国家的利益，保障发展中国家的发展权利，落实联合国千年发展计划，这难道不是人类的利益吗？",
    "vn": "Bảo vệ lợi ích của các nước đang phát triển, bảo đảm quyền phát triển của họ, thực hiện Kế hoạch phát triển Thiên niên kỷ của Liên Hợp Quốc — chẳng lẽ đó không phải là lợi ích của nhân loại sao?",
    "py": "Wéihù fāzhǎnzhōng guójiā de lìyì, bǎozhàng fāzhǎnzhōng guójiā de fāzhǎn quánlì, luòshí Liánhéguó qiānnián fāzhǎn jìhuà, zhè nándào bú shì rénlèi de lìyì ma?"
   },
   {
    "zh": "新的劳动法更好地保障了外卖员的合法权利。",
    "vn": "Luật lao động mới bảo đảm tốt hơn quyền lợi hợp pháp của người giao đồ ăn.",
    "py": "Xīn de láodòngfǎ gèng hǎo de bǎozhàng le wàimàiyuán de héfǎ quánlì."
   },
   {
    "zh": "有了稳定的工作，一家人的生活才算有了保障。",
    "vn": "Có công việc ổn định thì cuộc sống của cả nhà mới coi như được bảo đảm.",
    "py": "Yǒu le wěndìng de gōngzuò, yì jiārén de shēnghuó cái suàn yǒu le bǎozhàng."
   }
  ],
  "colloFull": [
   {
    "zh": "保障人身安全",
    "vn": "bảo đảm an toàn thân thể",
    "py": "Bǎozhàng rénshēn ānquán"
   },
   {
    "zh": "保障公民权利",
    "vn": "bảo đảm quyền công dân",
    "py": "Bǎozhàng gōngmín quánlì"
   },
   {
    "zh": "社会保障",
    "vn": "an sinh xã hội",
    "py": "Shèhuì bǎozhàng"
   },
   {
    "zh": "生活有保障",
    "vn": "cuộc sống được bảo đảm",
    "py": "Shēnghuó yǒu bǎozhàng"
   },
   {
    "zh": "保障供应",
    "vn": "bảo đảm nguồn cung",
    "py": "Bǎozhàng gōngyìng"
   }
  ],
  "patterns": [
   {
    "s": "保障 + 权利 / 安全 / 供应",
    "m": "Bảo đảm quyền lợi / an toàn / nguồn cung"
   },
   {
    "s": "N + 有（了）保障",
    "m": "N được bảo đảm (danh từ)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chỉ khi quyền lợi của người lao động được bảo đảm thì xã hội mới thực sự ổn định.",
    "answer": "只有劳动者的权利得到保障，社会才能真正稳定。",
    "note": "得到保障 = được bảo đảm.",
    "pair": "得到保障",
    "answerPy": "Zhǐyǒu láodòngzhě de quánlì dédào bǎozhàng, shèhuì cáinéng zhēnzhèng wěndìng."
   },
   {
    "promptLang": "vi",
    "prompt": "Bảo đảm cung cấp điện chứ không phải cắt điện, mới là cách giảm phát thải mà người dân chấp nhận được.",
    "answer": "保障电力供应而不是拉闸限电，才是老百姓能接受的减排方式。",
    "note": "拉闸限电 = cắt điện luân phiên (từ trong 学以致用 của sách).",
    "pair": "保障供应",
    "answerPy": "Bǎozhàng diànlì gōngyìng ér bú shì lāzhá xiàndiàn, cái shì lǎobǎixìng néng jiēshòu de jiǎnpái fāngshì."
   }
  ],
  "n": 25,
  "lesson": 1,
  "ex_zh": "维护发展中国家的利益，保障发展中国家的发展权利，落实联合国千年发展计划，这难道不是人类的利益吗？",
  "ex_py": "Wéihù fāzhǎnzhōng guójiā de lìyì, bǎozhàng fāzhǎnzhōng guójiā de fāzhǎn quánlì, luòshí Liánhéguó qiānnián fāzhǎn jìhuà, zhè nándào bú shì rénlèi de lìyì ma?",
  "ex_vn": "Bảo vệ lợi ích của các nước đang phát triển, bảo đảm quyền phát triển của họ, thực hiện Kế hoạch phát triển Thiên niên kỷ của Liên Hợp Quốc — chẳng lẽ đó không phải là lợi ích của nhân loại sao?"
 },
 {
  "zh": "落实",
  "py": "luòshí",
  "pos": "Động từ",
  "vn": "thực hiện cho đến nơi đến chốn, triển khai thực hiện",
  "hv": "lạc thực",
  "em": "✅",
  "explain": [
   "Làm cho kế hoạch, biện pháp, chính sách… được thực hiện (使计划、措施、政策等得以实现): 落实计划 (thực hiện kế hoạch), 落实任务 (triển khai nhiệm vụ). Theo 词语搭配: 落实计划, 落实任务, 落实政策.",
   "BẪY Hán Việt: “lạc thực” không có nghĩa gì trong tiếng Việt; 落 ở đây là “rơi xuống, đặt xuống đất” → 落实 = đưa từ giấy tờ xuống thực tế, “thực hiện đến nơi đến chốn”. Văn bản hành chính – báo chí dùng rất nhiều. Phân biệt 实现 (đạt được mục tiêu, ước mơ — 实现梦想), 落实 thì đi với chính sách, kế hoạch."
  ],
  "usage": "落实 + 计划 / 任务 / 政策 / 措施 / 责任; 尽快 / 切实 + 落实; 得到落实.",
  "collo": [
   "落实计划",
   "落实任务",
   "落实政策",
   "切实落实"
  ],
  "exList": [
   {
    "zh": "维护发展中国家的利益，保障发展中国家的发展权利，落实联合国千年发展计划，这难道不是人类的利益吗？",
    "vn": "Bảo vệ lợi ích các nước đang phát triển, bảo đảm quyền phát triển của họ, thực hiện Kế hoạch phát triển Thiên niên kỷ của Liên Hợp Quốc — chẳng lẽ đó không phải là lợi ích của nhân loại sao?",
    "py": "Wéihù fāzhǎnzhōng guójiā de lìyì, bǎozhàng fāzhǎnzhōng guójiā de fāzhǎn quánlì, luòshí Liánhéguó qiānnián fāzhǎn jìhuà, zhè nándào bú shì rénlèi de lìyì ma?"
   },
   {
    "zh": "此次培训的重点是向成员们宣传公司的理念并落实任务。",
    "vn": "Trọng tâm của đợt tập huấn này là truyền đạt triết lý của công ty tới các thành viên và triển khai nhiệm vụ.",
    "py": "Cǐ cì péixùn de zhòngdiǎn shì xiàng chéngyuánmen xuānchuán gōngsī de lǐniàn bìng luòshí rènwu."
   },
   {
    "zh": "目标已明确，基本思路也已确定，接下来要尽快落实该项政策。",
    "vn": "Mục tiêu đã rõ, hướng đi cơ bản cũng đã xác định, tiếp theo phải nhanh chóng triển khai chính sách này.",
    "py": "Mùbiāo yǐ míngquè, jīběn sīlù yě yǐ quèdìng, jiēxiàlai yào jǐnkuài luòshí gāi xiàng zhèngcè."
   }
  ],
  "colloFull": [
   {
    "zh": "落实计划",
    "vn": "thực hiện kế hoạch",
    "py": "Luòshí jìhuà"
   },
   {
    "zh": "落实任务",
    "vn": "triển khai nhiệm vụ",
    "py": "Luòshí rènwu"
   },
   {
    "zh": "落实政策",
    "vn": "thực hiện chính sách",
    "py": "Luòshí zhèngcè"
   },
   {
    "zh": "切实落实",
    "vn": "thực hiện nghiêm túc",
    "py": "Qièshí luòshí"
   },
   {
    "zh": "得到落实",
    "vn": "được thực hiện",
    "py": "Dédào luòshí"
   }
  ],
  "patterns": [
   {
    "s": "落实 + 计划 / 政策 / 措施",
    "m": "Đưa kế hoạch / chính sách vào thực tế"
   },
   {
    "s": "N + 得到（了）落实",
    "m": "N đã được thực hiện"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Quy định phân loại rác đã ban hành từ lâu, nhưng thực hiện đến nơi đến chốn thì chưa hẳn đã dễ.",
    "answer": "垃圾分类的规定早就出台了，可要真正落实却并非那么容易。",
    "note": "Ôn 并非 (顶石 Bài 1): 并非那么容易 = đâu có dễ như vậy.",
    "pair": "落实 · 并非",
    "answerPy": "Lājī fēnlèi de guīdìng zǎojiù chūtái le, kě yào zhēnzhèng luòshí què bìngfēi nàme róngyì."
   },
   {
    "promptLang": "vi",
    "prompt": "Chính sách tốt đến đâu, không thực hiện thì cũng chỉ là lời nói suông.",
    "answer": "政策再好，不落实也只是一句空话。",
    "note": "再……也…… + 落实.",
    "pair": "不落实",
    "answerPy": "Zhèngcè zài hǎo, bú luòshí yě zhǐshì yí jù kōnghuà."
   }
  ],
  "n": 26,
  "lesson": 1,
  "ex_zh": "维护发展中国家的利益，保障发展中国家的发展权利，落实联合国千年发展计划，这难道不是人类的利益吗？",
  "ex_py": "Wéihù fāzhǎnzhōng guójiā de lìyì, bǎozhàng fāzhǎnzhōng guójiā de fāzhǎn quánlì, luòshí Liánhéguó qiānnián fāzhǎn jìhuà, zhè nándào bú shì rénlèi de lìyì ma?",
  "ex_vn": "Bảo vệ lợi ích các nước đang phát triển, bảo đảm quyền phát triển của họ, thực hiện Kế hoạch phát triển Thiên niên kỷ của Liên Hợp Quốc — chẳng lẽ đó không phải là lợi ích của nhân loại sao?"
 },
 {
  "zh": "效应",
  "py": "xiàoyìng",
  "pos": "Danh từ",
  "vn": "hiệu ứng",
  "hv": "hiệu ứng",
  "em": "🌐",
  "explain": [
   "Hiện tượng và kết quả do tác dụng vật lý hoặc hoá học sinh ra (物理的或化学的作用所产生的现象和结果): 热效应 (hiệu ứng nhiệt), 光电效应 (hiệu ứng quang điện).",
   "Trùng khít Hán Việt “hiệu ứng”. Nghĩa mở rộng: phản ứng, ảnh hưởng dây chuyền trong xã hội: 名人效应 (hiệu ứng người nổi tiếng), 蝴蝶效应 (hiệu ứng cánh bướm), 连锁效应 (hiệu ứng dây chuyền). Bài khoá: 温室效应 = hiệu ứng nhà kính."
  ],
  "usage": "温室效应, 热效应, 光电效应; 名人效应, 蝴蝶效应, 连锁效应; 产生……效应.",
  "collo": [
   "温室效应",
   "名人效应",
   "蝴蝶效应",
   "产生效应"
  ],
  "exList": [
   {
    "zh": "如果它就这么拖下去，这几年下去，会不会温室效应导致的全球变暖的状况变得更糟糕了？",
    "vn": "Nếu cứ dây dưa mãi như thế thêm mấy năm nữa, liệu tình trạng Trái Đất nóng lên do hiệu ứng nhà kính có trở nên tồi tệ hơn không?",
    "py": "Rúguǒ tā jiù zhème tuō xiàqu, zhè jǐ nián xiàqu, huì bu huì wēnshì xiàoyìng dǎozhì de quánqiú biànnuǎn de zhuàngkuàng biànde gèng zāogāo le?"
   },
   {
    "zh": "这位明星穿过的衣服很快就卖断了货，这就是名人效应。",
    "vn": "Bộ quần áo ngôi sao này từng mặc nhanh chóng cháy hàng, đó chính là hiệu ứng người nổi tiếng.",
    "py": "Zhè wèi míngxīng chuān guò de yīfu hěn kuài jiù màiduàn le huò, zhè jiùshì míngrén xiàoyìng."
   },
   {
    "zh": "一家银行倒闭，可能会引起连锁效应，影响整个金融市场。",
    "vn": "Một ngân hàng sụp đổ có thể gây ra hiệu ứng dây chuyền, ảnh hưởng tới cả thị trường tài chính.",
    "py": "Yì jiā yínháng dǎobì, kěnéng huì yǐnqǐ liánsuǒ xiàoyìng, yǐngxiǎng zhěnggè jīnróng shìchǎng."
   }
  ],
  "colloFull": [
   {
    "zh": "温室效应",
    "vn": "hiệu ứng nhà kính",
    "py": "Wēnshì xiàoyìng"
   },
   {
    "zh": "热效应",
    "vn": "hiệu ứng nhiệt",
    "py": "Rè xiàoyìng"
   },
   {
    "zh": "名人效应",
    "vn": "hiệu ứng người nổi tiếng",
    "py": "Míngrén xiàoyìng"
   },
   {
    "zh": "蝴蝶效应",
    "vn": "hiệu ứng cánh bướm",
    "py": "Húdié xiàoyìng"
   },
   {
    "zh": "连锁效应",
    "vn": "hiệu ứng dây chuyền",
    "py": "Liánsuǒ xiàoyìng"
   }
  ],
  "patterns": [
   {
    "s": "……效应（导致 / 带来）……",
    "m": "Hiệu ứng … dẫn đến …"
   },
   {
    "s": "产生 / 引起 + ……效应",
    "m": "Sinh ra / gây ra hiệu ứng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hiệu ứng nhà kính ngày càng nghiêm trọng, nói cách khác, thời gian để nhân loại hành động không còn nhiều.",
    "answer": "温室效应越来越严重，换句话说，留给人类行动的时间不多了。",
    "note": "换句话说 (bài khoá dùng) ≈ 也就是说 (điểm 4).",
    "pair": "换句话说",
    "answerPy": "Wēnshì xiàoyìng yuèláiyuè yánzhòng, huàn jù huà shuō, liú gěi rénlèi xíngdòng de shíjiān bù duō le."
   },
   {
    "promptLang": "vi",
    "prompt": "Một người đi xe đạp đi làm thì nhỏ bé không đáng kể, nhưng cả thành phố cùng làm thì sẽ tạo ra hiệu ứng rất lớn.",
    "answer": "一个人骑车上班微不足道，但全城一起做就会产生很大的效应。",
    "note": "Ôn 微不足道 (顶石 Bài 5).",
    "pair": "微不足道",
    "answerPy": "Yí ge rén qíchē shàngbān wēibùzúdào, dàn quán chéng yìqǐ zuò jiù huì chǎnshēng hěn dà de xiàoyìng."
   }
  ],
  "n": 27,
  "lesson": 1,
  "ex_zh": "如果它就这么拖下去，这几年下去，会不会温室效应导致的全球变暖的状况变得更糟糕了？",
  "ex_py": "Rúguǒ tā jiù zhème tuō xiàqu, zhè jǐ nián xiàqu, huì bu huì wēnshì xiàoyìng dǎozhì de quánqiú biànnuǎn de zhuàngkuàng biànde gèng zāogāo le?",
  "ex_vn": "Nếu cứ dây dưa mãi như thế thêm mấy năm nữa, liệu tình trạng Trái Đất nóng lên do hiệu ứng nhà kính có trở nên tồi tệ hơn không?"
 },
 {
  "zh": "演化",
  "py": "yǎnhuà",
  "pos": "Động từ",
  "vn": "diễn biến, tiến hoá (dần dần biến đổi)",
  "hv": "diễn hoá",
  "em": "🦕",
  "explain": [
   "Phát triển, biến đổi (phần nhiều chỉ biến đổi của giới tự nhiên) (发展变化（多指自然界的变化）): 自然演化, 技术演化.",
   "Hán Việt “diễn hoá” có trong tiếng Việt nhưng ít dùng; dịch “biến đổi, diễn biến, tiến hoá”. Hay đi với 为 / 成: 演化为 / 演化成 (dần biến thành). So với 进化 (tiến hoá — sinh vật từ thấp lên cao, có chiều hướng tốt lên): 演化 trung tính, chỉ quá trình biến đổi, có thể xấu đi (冲突演化为战争)."
  ],
  "usage": "自然 / 技术 / 气候 + 演化; 演化为 / 演化成 + N; 演化过来. (từ mở rộng *)",
  "collo": [
   "自然演化",
   "技术演化",
   "演化为",
   "演化过程"
  ],
  "exList": [
   {
    "zh": "我研究几亿年以来的环境气候演化，这不是人类拯救地球的问题，是人类拯救自己的问题。",
    "vn": "Tôi nghiên cứu sự biến đổi của môi trường, khí hậu suốt mấy trăm triệu năm nay: đây không phải chuyện loài người cứu Trái Đất, mà là chuyện loài người tự cứu mình.",
    "py": "Wǒ yánjiū jǐ yì nián yǐlái de huánjìng qìhòu yǎnhuà, zhè bú shì rénlèi zhěngjiù dìqiú de wèntí, shì rénlèi zhěngjiù zìjǐ de wèntí."
   },
   {
    "zh": "一场小小的误会，最后竟演化成了两个家族的仇恨。",
    "vn": "Một sự hiểu lầm cỏn con, cuối cùng lại biến thành mối thù giữa hai dòng họ.",
    "py": "Yì chǎng xiǎoxiǎo de wùhuì, zuìhòu jìng yǎnhuà chéng le liǎng ge jiāzú de chóuhèn."
   },
   {
    "zh": "从算盘到电脑，计算工具的演化经历了几千年。",
    "vn": "Từ bàn tính đến máy tính, sự biến đổi của công cụ tính toán đã trải qua mấy nghìn năm.",
    "py": "Cóng suànpán dào diànnǎo, jìsuàn gōngjù de yǎnhuà jīnglì le jǐ qiānnián."
   }
  ],
  "colloFull": [
   {
    "zh": "自然演化",
    "vn": "biến đổi tự nhiên",
    "py": "Zìrán yǎnhuà"
   },
   {
    "zh": "技术演化",
    "vn": "sự biến đổi của kỹ thuật",
    "py": "Jìshù yǎnhuà"
   },
   {
    "zh": "演化为",
    "vn": "dần biến thành",
    "py": "Yǎnhuà wéi"
   },
   {
    "zh": "演化过程",
    "vn": "quá trình biến đổi",
    "py": "Yǎnhuà guòchéng"
   },
   {
    "zh": "气候演化",
    "vn": "sự diễn biến của khí hậu",
    "py": "Qìhòu yǎnhuà"
   }
  ],
  "patterns": [
   {
    "s": "A（逐渐）演化为 / 演化成 B",
    "m": "A dần dần biến thành B"
   },
   {
    "s": "N + 的演化",
    "m": "Quá trình biến đổi của N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ngôn ngữ cũng luôn biến đổi, nhiều từ ngữ mạng đã trở thành từ thông dụng.",
    "answer": "语言也一直在演化，不少网络用语已经变成了常用词。",
    "note": "演化 dùng được cho ngôn ngữ, xã hội.",
    "pair": "演化",
    "answerPy": "Yǔyán yě yìzhí zài yǎnhuà, bùshǎo wǎngluò yòngyǔ yǐjīng biànchéng le chángyòngcí."
   },
   {
    "promptLang": "vi",
    "prompt": "Nếu không giải quyết kịp thời, mâu thuẫn nhỏ cũng có thể dần biến thành xung đột gay gắt.",
    "answer": "如果不及时解决，小矛盾也可能逐渐演化为尖锐的冲突。",
    "note": "演化为 + 尖锐 (từ 9).",
    "pair": "演化为",
    "answerPy": "Rúguǒ bù jíshí jiějué, xiǎo máodùn yě kěnéng zhújiàn yǎnhuà wéi jiānruì de chōngtū."
   }
  ],
  "n": 28,
  "lesson": 1,
  "ex_zh": "我研究几亿年以来的环境气候演化，这不是人类拯救地球的问题，是人类拯救自己的问题。",
  "ex_py": "Wǒ yánjiū jǐ yì nián yǐlái de huánjìng qìhòu yǎnhuà, zhè bú shì rénlèi zhěngjiù dìqiú de wèntí, shì rénlèi zhěngjiù zìjǐ de wèntí.",
  "ex_vn": "Tôi nghiên cứu sự biến đổi của môi trường, khí hậu suốt mấy trăm triệu năm nay: đây không phải chuyện loài người cứu Trái Đất, mà là chuyện loài người tự cứu mình."
 },
 {
  "zh": "拯救",
  "py": "zhěngjiù",
  "pos": "Động từ",
  "vn": "cứu, cứu vớt, giải cứu (khỏi nguy nan)",
  "hv": "chửng cứu",
  "em": "🆘",
  "explain": [
   "Giúp thoát khỏi nguy nan; cứu viện (帮助使脱离危难；援救): 朋友们合力把他从破产的边缘拯救过来 — bạn bè hợp sức kéo anh ấy ra khỏi bờ vực phá sản.",
   "Mức độ lớn, trang trọng, đối tượng thường là sinh mạng, số phận, cả một tập thể: 拯救地球, 拯救人类, 拯救濒危物种. So sánh: 抢救 = cấp cứu (gấp gáp, người bệnh, tài sản trong hoả hoạn); 挽救 = vãn hồi, cứu vãn (tình thế đang xấu: 挽救婚姻, 挽救病人的生命); 挽留 = níu kéo (không cho đi). Hán Việt “chửng cứu” không dùng trong tiếng Việt."
  ],
  "usage": "拯救 + 地球 / 人类 / 生命 / 物种; 把……从……中 / 边缘 + 拯救出来 / 过来.",
  "collo": [
   "拯救地球",
   "拯救人类",
   "拯救生命",
   "拯救濒危物种"
  ],
  "exList": [
   {
    "zh": "这不是人类拯救地球的问题，是人类拯救自己的问题，跟拯救地球是没有关系的。",
    "vn": "Đây không phải chuyện loài người cứu Trái Đất, mà là chuyện loài người tự cứu mình, chẳng liên quan gì đến việc cứu Trái Đất cả.",
    "py": "Zhè bú shì rénlèi zhěngjiù dìqiú de wèntí, shì rénlèi zhěngjiù zìjǐ de wèntí, gēn zhěngjiù dìqiú shì méiyǒu guānxi de."
   },
   {
    "zh": "朋友们合力把他从破产的边缘拯救过来。",
    "vn": "Bạn bè hợp sức kéo anh ấy thoát khỏi bờ vực phá sản.",
    "py": "Péngyoumen hélì bǎ tā cóng pòchǎn de biānyuán zhěngjiù guòlai."
   },
   {
    "zh": "这个保护中心十年来拯救了上百只受伤的野生动物。",
    "vn": "Mười năm qua trung tâm bảo tồn này đã cứu hơn trăm con động vật hoang dã bị thương.",
    "py": "Zhège bǎohù zhōngxīn shí nián lái zhěngjiù le shàng bǎi zhǐ shòushāng de yěshēng dòngwù."
   }
  ],
  "colloFull": [
   {
    "zh": "拯救地球",
    "vn": "cứu Trái Đất",
    "py": "Zhěngjiù dìqiú"
   },
   {
    "zh": "拯救人类",
    "vn": "cứu loài người",
    "py": "Zhěngjiù rénlèi"
   },
   {
    "zh": "拯救生命",
    "vn": "cứu sinh mạng",
    "py": "Zhěngjiù shēngmìng"
   },
   {
    "zh": "拯救濒危物种",
    "vn": "cứu các loài có nguy cơ tuyệt chủng",
    "py": "Zhěngjiù bīnwēi wùzhǒng"
   },
   {
    "zh": "从……边缘拯救过来",
    "vn": "kéo ra khỏi bờ vực …",
    "py": "Cóng…… biānyuán zhěngjiù guòlai"
   }
  ],
  "patterns": [
   {
    "s": "把 + 人 + 从 + 困境 + 中 / 边缘 + 拯救出来 / 过来",
    "m": "Cứu ai ra khỏi tình cảnh nào"
   },
   {
    "s": "拯救 + 地球 / 人类 / 物种",
    "m": "Đối tượng lớn, mang tính sống còn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Một quyển sách hay đã kéo cậu ấy ra khỏi tuyệt vọng.",
    "answer": "一本好书把他从绝望中拯救了出来。",
    "note": "把……从……中拯救出来.",
    "pair": "把……拯救出来",
    "answerPy": "Yì běn hǎo shū bǎ tā cóng juéwàng zhōng zhěngjiù le chūlai."
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn cứu những loài đang có nguy cơ tuyệt chủng thì chỉ hô khẩu hiệu thôi là chưa đủ.",
    "answer": "要拯救濒危物种，光喊口号是远远不够的。",
    "note": "拯救 + 濒危物种 (物种 — từ 32).",
    "pair": "拯救物种",
    "answerPy": "Yào zhěngjiù bīnwēi wùzhǒng, guāng hǎn kǒuhào shì yuǎnyuǎn bú gòu de."
   }
  ],
  "n": 29,
  "lesson": 1,
  "ex_zh": "这不是人类拯救地球的问题，是人类拯救自己的问题，跟拯救地球是没有关系的。",
  "ex_py": "Zhè bú shì rénlèi zhěngjiù dìqiú de wèntí, shì rénlèi zhěngjiù zìjǐ de wèntí, gēn zhěngjiù dìqiú shì méiyǒu guānxi de.",
  "ex_vn": "Đây không phải chuyện loài người cứu Trái Đất, mà là chuyện loài người tự cứu mình, chẳng liên quan gì đến việc cứu Trái Đất cả."
 },
 {
  "zh": "浓度",
  "py": "nóngdù",
  "pos": "Danh từ",
  "vn": "nồng độ",
  "hv": "nồng độ",
  "em": "🧪",
  "explain": [
   "Hàm lượng tương đối của một thành phần nào đó (某样成分的相对含量): 高浓度 (nồng độ cao), 血糖浓度 (nồng độ đường huyết), 海水含盐的浓度是多少? (nồng độ muối trong nước biển là bao nhiêu?).",
   "Trùng khít Hán Việt “nồng độ”. Đi với 高 / 低, 升高 / 降低, 超标 (vượt chuẩn): PM2.5浓度超标 = nồng độ PM2.5 vượt chuẩn."
  ],
  "usage": "……的浓度; 高 / 低 + 浓度; 浓度 + 升高 / 降低 / 超标. (từ mở rộng *)",
  "collo": [
   "高浓度",
   "血糖浓度",
   "浓度超标",
   "二氧化碳浓度"
  ],
  "exList": [
   {
    "zh": "地球二氧化碳的浓度比现在高10倍的时候也有的是，地球不都是这么演化过来的？",
    "vn": "Thời kỳ nồng độ CO₂ trên Trái Đất cao gấp 10 lần bây giờ cũng nhiều lắm — chẳng phải Trái Đất cứ thế mà biến đổi đến nay sao?",
    "py": "Dìqiú èryǎnghuàtàn de nóngdù bǐ xiànzài gāo 10 bèi de shíhou yě yǒudeshì, dìqiú bù dōu shì zhème yǎnhuà guòlai de?"
   },
   {
    "zh": "医生说他的血糖浓度偏高，让他少吃甜食。",
    "vn": "Bác sĩ nói nồng độ đường huyết của anh ấy hơi cao, bảo anh ăn ít đồ ngọt.",
    "py": "Yīshēng shuō tā de xuètáng nóngdù piān gāo, ràng tā shǎo chī tiánshí."
   },
   {
    "zh": "今天河内的PM2.5浓度严重超标，最好别出门跑步。",
    "vn": "Hôm nay nồng độ PM2.5 ở Hà Nội vượt chuẩn nghiêm trọng, tốt nhất đừng ra ngoài chạy bộ.",
    "py": "Jīntiān Hénèi de PM2.5 nóngdù yánzhòng chāobiāo, zuìhǎo bié chūmén pǎobù."
   }
  ],
  "colloFull": [
   {
    "zh": "高浓度",
    "vn": "nồng độ cao",
    "py": "Gāo nóngdù"
   },
   {
    "zh": "血糖浓度",
    "vn": "nồng độ đường huyết",
    "py": "Xuètáng nóngdù"
   },
   {
    "zh": "浓度超标",
    "vn": "nồng độ vượt chuẩn",
    "py": "Nóngdù chāobiāo"
   },
   {
    "zh": "二氧化碳浓度",
    "vn": "nồng độ CO₂",
    "py": "Èryǎnghuàtàn nóngdù"
   },
   {
    "zh": "降低浓度",
    "vn": "giảm nồng độ",
    "py": "Jiàngdī nóngdù"
   }
  ],
  "patterns": [
   {
    "s": "N + 的浓度 + 升高 / 降低 / 超标",
    "m": "Nồng độ của N tăng / giảm / vượt chuẩn"
   },
   {
    "s": "A 的浓度比 B 高 + 倍数",
    "m": "So sánh nồng độ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nồng độ bụi mịn trong không khí cao hay thấp phụ thuộc phần lớn vào lượng khí thải của xe cộ.",
    "answer": "空气中细颗粒物浓度的高低，在很大程度上取决于汽车尾气的排放量。",
    "note": "Ôn trước 取决于 (điểm 8 của bài); 排放 (từ 11).",
    "pair": "浓度 · 取决于",
    "answerPy": "Kōngqì zhōng xìkēlìwù nóngdù de gāodī, zài hěn dà chéngdù shàng qǔjué yú qìchē wěiqì de páifàngliàng."
   },
   {
    "promptLang": "vi",
    "prompt": "Rượu nồng độ cao thì phải uống ít thôi.",
    "answer": "高浓度的酒要少喝。",
    "note": "高浓度的 + N.",
    "pair": "高浓度",
    "answerPy": "Gāo nóngdù de jiǔ yào shǎo hē."
   }
  ],
  "n": 30,
  "lesson": 1,
  "ex_zh": "地球二氧化碳的浓度比现在高10倍的时候也有的是，地球不都是这么演化过来的？",
  "ex_py": "Dìqiú èryǎnghuàtàn de nóngdù bǐ xiànzài gāo 10 bèi de shíhou yě yǒudeshì, dìqiú bù dōu shì zhème yǎnhuà guòlai de?",
  "ex_vn": "Thời kỳ nồng độ CO₂ trên Trái Đất cao gấp 10 lần bây giờ cũng nhiều lắm — chẳng phải Trái Đất cứ thế mà biến đổi đến nay sao?"
 },
 {
  "zh": "毁灭",
  "py": "huǐmiè",
  "pos": "Động từ",
  "vn": "huỷ diệt, phá huỷ hoàn toàn",
  "hv": "huỷ diệt",
  "em": "💥",
  "explain": [
   "Tiêu diệt triệt để (彻底消灭): 毁灭证据 (thủ tiêu chứng cứ). Mức độ cực mạnh: làm cho biến mất hoàn toàn.",
   "Trùng Hán Việt “huỷ diệt”. Hay dùng: 毁灭性的 + 打击 / 后果 / 灾难 (đòn / hậu quả / thảm hoạ mang tính huỷ diệt), 自我毁灭 (tự huỷ diệt). Phân biệt 破坏 (phá hoại — chưa chắc mất hẳn) và 消灭 (tiêu diệt — kẻ thù, sâu bệnh)."
  ],
  "usage": "毁灭 + 证据 / 城市 / 文明; 毁灭性的 + 后果 / 打击 / 灾难; 被……毁灭.",
  "collo": [
   "毁灭证据",
   "毁灭性的后果",
   "自我毁灭",
   "彻底毁灭"
  ],
  "exList": [
   {
    "zh": "毁灭的只是物种，毁灭的是人类自己。",
    "vn": "Bị huỷ diệt chỉ là các giống loài — và giống loài bị huỷ diệt chính là loài người.",
    "py": "Huǐmiè de zhǐshì wùzhǒng, huǐmiè de shì rénlèi zìjǐ."
   },
   {
    "zh": "嫌疑人在警察赶到之前就把证据毁灭了。",
    "vn": "Nghi phạm đã thủ tiêu chứng cứ trước khi cảnh sát đến.",
    "py": "Xiányírén zài jǐngchá gǎndào zhīqián jiù bǎ zhèngjù huǐmiè le."
   },
   {
    "zh": "一场大火毁灭了这座有几百年历史的古城。",
    "vn": "Một trận hoả hoạn lớn đã phá huỷ hoàn toàn toà cổ thành mấy trăm năm tuổi này.",
    "py": "Yì chǎng dàhuǒ huǐmiè le zhè zuò yǒu jǐ bǎi nián lìshǐ de gǔchéng."
   }
  ],
  "colloFull": [
   {
    "zh": "毁灭证据",
    "vn": "thủ tiêu chứng cứ",
    "py": "Huǐmiè zhèngjù"
   },
   {
    "zh": "毁灭性的后果",
    "vn": "hậu quả mang tính huỷ diệt",
    "py": "Huǐmièxìng de hòuguǒ"
   },
   {
    "zh": "毁灭性的打击",
    "vn": "đòn đánh huỷ diệt",
    "py": "Huǐmièxìng de dǎjī"
   },
   {
    "zh": "自我毁灭",
    "vn": "tự huỷ diệt",
    "py": "Zìwǒ huǐmiè"
   },
   {
    "zh": "彻底毁灭",
    "vn": "huỷ diệt hoàn toàn",
    "py": "Chèdǐ huǐmiè"
   }
  ],
  "patterns": [
   {
    "s": "毁灭性的 + 后果 / 打击 / 灾难",
    "m": "Hậu quả / đòn / thảm hoạ mang tính huỷ diệt"
   },
   {
    "s": "A + 被 + B + 毁灭",
    "m": "A bị B huỷ diệt"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ai cũng biết, chiến tranh hạt nhân sẽ mang lại hậu quả huỷ diệt cho nhân loại.",
    "answer": "众所周知，核战争会给人类带来毁灭性的后果。",
    "note": "Ôn 众所周知 (顶石 Bài 2).",
    "pair": "众所周知",
    "answerPy": "Zhòngsuǒzhōuzhī, hé zhànzhēng huì gěi rénlèi dàilái huǐmièxìng de hòuguǒ."
   },
   {
    "promptLang": "vi",
    "prompt": "Thứ huỷ diệt con người thường không phải thất bại, mà là sự tuyệt vọng.",
    "answer": "毁灭一个人的往往不是失败，而是绝望。",
    "note": "不是……而是…….",
    "pair": "毁灭",
    "answerPy": "Huǐmiè yí ge rén de wǎngwǎng bú shì shībài, érshì juéwàng."
   }
  ],
  "n": 31,
  "lesson": 1,
  "ex_zh": "毁灭的只是物种，毁灭的是人类自己。",
  "ex_py": "Huǐmiè de zhǐshì wùzhǒng, huǐmiè de shì rénlèi zìjǐ.",
  "ex_vn": "Bị huỷ diệt chỉ là các giống loài — và giống loài bị huỷ diệt chính là loài người."
 },
 {
  "zh": "物种",
  "py": "wùzhǒng",
  "pos": "Danh từ",
  "vn": "loài (sinh vật), giống loài",
  "hv": "vật chủng",
  "em": "🐼",
  "explain": [
   "Đơn vị cơ bản trong phân loại sinh vật (生物分类的基本单位): 濒危物种 (loài có nguy cơ tuyệt chủng), 珍贵物种 (loài quý hiếm).",
   "Tiếng Việt nói “loài / giống loài”, không nói “vật chủng”. 物种多样性 = đa dạng sinh học (đa dạng loài); 外来物种 = loài ngoại lai; 物种灭绝 = loài bị tuyệt chủng. Lượng từ: 一个 / 一种 物种."
  ],
  "usage": "濒危 / 珍贵 / 外来 + 物种; 物种 + 灭绝 / 多样性; 保护物种. (từ mở rộng *)",
  "collo": [
   "濒危物种",
   "珍贵物种",
   "外来物种",
   "物种多样性"
  ],
  "exList": [
   {
    "zh": "毁灭的只是物种？",
    "vn": "Thứ bị huỷ diệt chỉ là các giống loài?",
    "py": "Huǐmiè de zhǐshì wùzhǒng?"
   },
   {
    "zh": "大熊猫曾经是濒危物种，经过多年保护，数量已经稳步回升。",
    "vn": "Gấu trúc từng là loài có nguy cơ tuyệt chủng, sau nhiều năm bảo vệ, số lượng đã tăng trở lại ổn định.",
    "py": "Dàxióngmāo céngjīng shì bīnwēi wùzhǒng, jīng guòduō nián bǎohù, shùliàng yǐjīng wěnbù huíshēng."
   },
   {
    "zh": "外来物种一旦失控，可能给当地的生态带来灾难。",
    "vn": "Loài ngoại lai một khi mất kiểm soát có thể gây thảm hoạ cho hệ sinh thái địa phương.",
    "py": "Wàilái wùzhǒng yídàn shīkòng, kěnéng gěi dāngdì de shēngtài dàilái zāinàn."
   }
  ],
  "colloFull": [
   {
    "zh": "濒危物种",
    "vn": "loài có nguy cơ tuyệt chủng",
    "py": "Bīnwēi wùzhǒng"
   },
   {
    "zh": "珍贵物种",
    "vn": "loài quý hiếm",
    "py": "Zhēnguì wùzhǒng"
   },
   {
    "zh": "外来物种",
    "vn": "loài ngoại lai",
    "py": "Wàilái wùzhǒng"
   },
   {
    "zh": "物种多样性",
    "vn": "đa dạng loài",
    "py": "Wùzhǒng duōyàngxìng"
   },
   {
    "zh": "物种灭绝",
    "vn": "loài tuyệt chủng",
    "py": "Wùzhǒng mièjué"
   }
  ],
  "patterns": [
   {
    "s": "濒危 / 珍贵 / 外来 + 物种",
    "m": "Các loại loài"
   },
   {
    "s": "保护 / 拯救 + 物种",
    "m": "Bảo vệ / cứu các loài"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Rừng nhiệt đới bị chặt phá, nhiều loài còn chưa kịp được phát hiện đã biến mất.",
    "answer": "热带雨林被砍伐以后，许多物种还没来得及被发现就消失了。",
    "note": "还没来得及……就…….",
    "pair": "物种",
    "answerPy": "Rèdài yǔlín bèi kǎnfá yǐhòu, xǔduō wùzhǒng hái méi láidejí bèi fāxiàn jiù xiāoshī le."
   },
   {
    "promptLang": "vi",
    "prompt": "Sự tồn vong của các loài gắn bó mật thiết với hoạt động của con người.",
    "answer": "物种的存亡与人类的活动休戚相关。",
    "note": "Ôn trước 休戚相关 (thành ngữ 3 của bài).",
    "pair": "休戚相关",
    "answerPy": "Wùzhǒng de cúnwáng yǔ rénlèi de huódòng xiūqī-xiāngguān."
   }
  ],
  "n": 32,
  "lesson": 1,
  "ex_zh": "毁灭的只是物种？",
  "ex_py": "Huǐmiè de zhǐshì wùzhǒng?",
  "ex_vn": "Thứ bị huỷ diệt chỉ là các giống loài?"
 },
 {
  "zh": "取决",
  "py": "qǔjué",
  "pos": "Động từ",
  "vn": "phụ thuộc vào, do … quyết định",
  "hv": "thủ quyết",
  "em": "🎯",
  "explain": [
   "Do một phương diện hay một tình huống nào đó quyết định (由某方面或某种情况决定), phía sau phần lớn có chữ 于: 取决于 (phụ thuộc vào). Gần như không dùng 取决 một mình.",
   "Cấu trúc: KẾT QUẢ (thường là câu hỏi lựa chọn: 能不能, 是否, 好坏, 多少…) + 取决于 + NHÂN TỐ QUYẾT ĐỊNH. Tiếng Việt “phụ thuộc vào / tuỳ thuộc vào / do … quyết định”. Xem điểm ngữ pháp 8 ……取决于……."
  ],
  "usage": "A 取决于 B; A 在很大程度上 / 最终 / 主要 + 取决于 B.",
  "collo": [
   "取决于",
   "最终取决于",
   "主要取决于",
   "在很大程度上取决于"
  ],
  "exList": [
   {
    "zh": "到底能不能拯救自己，最核心的东西，最终取决于什么？",
    "vn": "Rốt cuộc có tự cứu được mình hay không, điều cốt lõi nhất, cuối cùng phụ thuộc vào cái gì?",
    "py": "Dàodǐ néng bu néng zhěngjiù zìjǐ, zuì héxīn de dōngxi, zuìzhōng qǔjué yú shénme?"
   },
   {
    "zh": "明天的比赛能不能照常进行，主要取决于天气。",
    "vn": "Trận đấu ngày mai có diễn ra như thường được không chủ yếu phụ thuộc vào thời tiết.",
    "py": "Míngtiān de bǐsài néng bu néng zhàocháng jìnxíng, zhǔyào qǔjué yú tiānqì."
   },
   {
    "zh": "一道菜好不好吃，很大程度上取决于原料是否新鲜。",
    "vn": "Một món ăn ngon hay không phần lớn phụ thuộc vào nguyên liệu có tươi hay không.",
    "py": "Yí dào cài hǎo bu hǎochī, hěn dà chéngdù shàng qǔjué yú yuánliào shìfǒu xīnxiān."
   }
  ],
  "colloFull": [
   {
    "zh": "取决于",
    "vn": "phụ thuộc vào",
    "py": "Qǔjué yú"
   },
   {
    "zh": "最终取决于",
    "vn": "cuối cùng phụ thuộc vào",
    "py": "Zuìzhōng qǔjué yú"
   },
   {
    "zh": "主要取决于",
    "vn": "chủ yếu phụ thuộc vào",
    "py": "Zhǔyào qǔjué yú"
   },
   {
    "zh": "完全取决于",
    "vn": "hoàn toàn phụ thuộc vào",
    "py": "Wánquán qǔjué yú"
   },
   {
    "zh": "在很大程度上取决于",
    "vn": "phần lớn phụ thuộc vào",
    "py": "Zài hěn dà chéngdù shàng qǔjué yú"
   }
  ],
  "patterns": [
   {
    "s": "（能否 / 是否 / 好坏）+ 取决于 + N",
    "m": "Kết quả (có hay không, tốt hay xấu) phụ thuộc vào N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đi hay không hoàn toàn tuỳ ở em, anh không ép.",
    "answer": "去不去完全取决于你，我不勉强。",
    "note": "取决于 + người.",
    "pair": "完全取决于",
    "answerPy": "Qù bu qù wánquán qǔjué yú nǐ, wǒ bù miǎnqiǎng."
   },
   {
    "promptLang": "vi",
    "prompt": "Thu nhập cao hay thấp không chỉ phụ thuộc vào bằng cấp, mà còn phụ thuộc vào năng lực.",
    "answer": "收入的高低不仅取决于学历，还取决于能力。",
    "note": "不仅取决于……，还取决于…….",
    "pair": "不仅取决于……还……",
    "answerPy": "Shōurù de gāodī bùjǐn qǔjué yú xuélì, hái qǔjué yú nénglì."
   }
  ],
  "n": 33,
  "lesson": 1,
  "ex_zh": "到底能不能拯救自己，最核心的东西，最终取决于什么？",
  "ex_py": "Dàodǐ néng bu néng zhěngjiù zìjǐ, zuì héxīn de dōngxi, zuìzhōng qǔjué yú shénme?",
  "ex_vn": "Rốt cuộc có tự cứu được mình hay không, điều cốt lõi nhất, cuối cùng phụ thuộc vào cái gì?"
 },
 {
  "zh": "包容",
  "py": "bāoróng",
  "pos": "Động từ",
  "vn": "bao dung, rộng lượng; dung nạp",
  "hv": "bao dung",
  "em": "🫂",
  "explain": [
   "Rộng lượng, khoan dung (宽容): 大度包容 (độ lượng bao dung), 一味包容 (chỉ biết bao dung một cách mù quáng).",
   "Trùng Hán Việt “bao dung”. Ngoài nghĩa bao dung với con người, còn chỉ sự chấp nhận, dung nạp cái khác biệt: 包容不同的文化 / 意见. Danh từ hoá: 包容性 (tính bao dung, tính dung nạp) — bài khoá: 更具包容性的文明. 一味包容 mang nghĩa chê: dung túng."
  ],
  "usage": "包容 + 人 / 缺点 / 不同的意见; 大度包容; 一味包容; 包容性; 具有包容性.",
  "collo": [
   "大度包容",
   "一味包容",
   "包容性",
   "包容不同的文化"
  ],
  "exList": [
   {
    "zh": "人类应对各种挑战的时候，人们有一种更具包容性的、更有弹性的一种文明的产生。",
    "vn": "Khi loài người ứng phó với đủ loại thách thức, sẽ nảy sinh một nền văn minh bao dung hơn, linh hoạt hơn.",
    "py": "Rénlèi yìngduì gèzhǒng tiǎozhàn de shíhou, rénmen yǒu yì zhǒng gèng jù bāoróngxìng de, gèng yǒu tánxìng de yì zhǒng wénmíng de chǎnshēng."
   },
   {
    "zh": "夫妻相处，要学会包容对方的缺点。",
    "vn": "Vợ chồng sống với nhau phải học cách bao dung khuyết điểm của nhau.",
    "py": "Fūqī xiāngchǔ, yào xuéhuì bāoróng duìfāng de quēdiǎn."
   },
   {
    "zh": "对孩子的错误一味包容，反倒会害了他。",
    "vn": "Lỗi của con mà cứ một mực dung túng thì ngược lại sẽ hại cháu. (Ôn 反倒 — 顶石 Bài 1)",
    "py": "Duì háizi de cuòwù yíwèi bāoróng, fǎndào huì hài le tā."
   }
  ],
  "colloFull": [
   {
    "zh": "大度包容",
    "vn": "độ lượng bao dung",
    "py": "Dàdù bāoróng"
   },
   {
    "zh": "一味包容",
    "vn": "dung túng mù quáng",
    "py": "Yíwèi bāoróng"
   },
   {
    "zh": "包容性",
    "vn": "tính bao dung, tính dung nạp",
    "py": "Bāoróngxìng"
   },
   {
    "zh": "包容不同的文化",
    "vn": "dung nạp các nền văn hoá khác nhau",
    "py": "Bāoróng bùtóng de wénhuà"
   },
   {
    "zh": "互相包容",
    "vn": "bao dung lẫn nhau",
    "py": "Hùxiāng bāoróng"
   }
  ],
  "patterns": [
   {
    "s": "包容 + 别人的缺点 / 不同意见",
    "m": "Bao dung khuyết điểm / ý kiến khác"
   },
   {
    "s": "更具 / 具有 + 包容性",
    "m": "Mang tính bao dung (hơn)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Một thành phố mang tính bao dung thì thu hút được nhân tài từ khắp nơi.",
    "answer": "一座具有包容性的城市，才能吸引来自四面八方的人才。",
    "note": "具有包容性 — danh từ hoá như bài khoá.",
    "pair": "包容性",
    "answerPy": "Yí zuò jùyǒu bāoróngxìng de chéngshì, cáinéng xīyǐn láizì sìmiàn-bāfāng de réncái."
   },
   {
    "promptLang": "vi",
    "prompt": "Bao dung không có nghĩa là bỏ qua tất cả, nói cho cùng là hiểu và tôn trọng người khác.",
    "answer": "包容并非什么都不计较，说到底是理解和尊重别人。",
    "note": "Ôn 并非 (顶石 Bài 1), 说到底 (顶石 Bài 6).",
    "pair": "并非 · 说到底",
    "answerPy": "Bāoróng bìngfēi shénme dōu bú jìjiào, shuō dàodǐ shì lǐjiě hé zūnzhòng biérén."
   }
  ],
  "n": 34,
  "lesson": 1,
  "ex_zh": "人类应对各种挑战的时候，人们有一种更具包容性的、更有弹性的一种文明的产生。",
  "ex_py": "Rénlèi yìngduì gèzhǒng tiǎozhàn de shíhou, rénmen yǒu yì zhǒng gèng jù bāoróngxìng de, gèng yǒu tánxìng de yì zhǒng wénmíng de chǎnshēng.",
  "ex_vn": "Khi loài người ứng phó với đủ loại thách thức, sẽ nảy sinh một nền văn minh bao dung hơn, linh hoạt hơn."
 },
 {
  "zh": "弹性",
  "py": "tánxìng",
  "pos": "Danh từ",
  "vn": "tính linh hoạt, độ co giãn; độ đàn hồi",
  "hv": "đàn tính",
  "em": "🧷",
  "explain": [
   "Sách giải nghĩa theo nghĩa bóng: tính chất có thể điều chỉnh, biến thông tuỳ theo nhu cầu thực tế (比喻事情依实际需要可加以调整、变通的性质): 弹性工作制 (chế độ làm việc linh hoạt giờ giấc), 弹性立场 (lập trường mềm dẻo).",
   "Nghĩa gốc vật lý là “độ đàn hồi” (皮筋的弹性). Chú ý đọc tán (弹 = bật, đàn hồi), không đọc dàn (子弹 = viên đạn). Tiếng Việt dịch “linh hoạt / co giãn / mềm dẻo”: 弹性时间 (giờ linh hoạt), 价格弹性 (độ co giãn của giá)."
  ],
  "usage": "弹性工作制; 弹性 + 时间 / 立场 / 空间; 有 / 没有 + 弹性; 富有弹性.",
  "collo": [
   "弹性工作制",
   "弹性立场",
   "有弹性",
   "弹性时间"
  ],
  "exList": [
   {
    "zh": "人们有一种更具包容性的、更有弹性的一种文明的产生，或者是我们现有文明有很好的发展。",
    "vn": "Hoặc là sẽ nảy sinh một nền văn minh bao dung hơn, linh hoạt hơn, hoặc là nền văn minh hiện có của chúng ta phát triển thật tốt.",
    "py": "Rénmen yǒu yì zhǒng gèng jù bāoróngxìng de, gèng yǒu tánxìng de yì zhǒng wénmíng de chǎnshēng, huòzhě shì wǒmen xiànyǒu wénmíng yǒu hěn hǎo de fāzhǎn."
   },
   {
    "zh": "我们公司实行弹性工作制，只要每天工作满八小时就行。",
    "vn": "Công ty chúng tôi áp dụng chế độ giờ làm linh hoạt, chỉ cần mỗi ngày làm đủ tám tiếng là được.",
    "py": "Wǒmen gōngsī shíxíng tánxìng gōngzuòzhì, zhǐyào měitiān gōngzuò mǎn bā xiǎoshí jiù xíng."
   },
   {
    "zh": "这种运动鞋的鞋底很有弹性，跑起来特别舒服。",
    "vn": "Đế đôi giày thể thao này rất êm và đàn hồi, chạy rất thoải mái.",
    "py": "Zhè zhǒng yùndòngxié de xiédǐ hěn yǒu tánxìng, pǎo qǐlai tèbié shūfu."
   }
  ],
  "colloFull": [
   {
    "zh": "弹性工作制",
    "vn": "chế độ làm việc linh hoạt",
    "py": "Tánxìng gōngzuòzhì"
   },
   {
    "zh": "弹性立场",
    "vn": "lập trường mềm dẻo",
    "py": "Tánxìng lìchǎng"
   },
   {
    "zh": "弹性时间",
    "vn": "giờ giấc linh hoạt",
    "py": "Tánxìng shíjiān"
   },
   {
    "zh": "有弹性",
    "vn": "có tính đàn hồi / linh hoạt",
    "py": "Yǒu tánxìng"
   },
   {
    "zh": "留有弹性空间",
    "vn": "chừa khoảng linh hoạt",
    "py": "Liú yǒu tánxìng kōngjiān"
   }
  ],
  "patterns": [
   {
    "s": "实行 + 弹性工作制",
    "m": "Áp dụng chế độ làm việc linh hoạt"
   },
   {
    "s": "（更）有弹性 / 富有弹性",
    "m": "Linh hoạt / đàn hồi (hơn)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Kế hoạch tốt phải chừa khoảng linh hoạt, có như vậy mới ứng phó được tình huống bất ngờ.",
    "answer": "好的计划要留有弹性，这样才能应对突发情况。",
    "note": "留有弹性 + 应对 (từ 4).",
    "pair": "留有弹性",
    "answerPy": "Hǎo de jìhuà yào liú yǒu tánxìng, zhèyàng cáinéng yìngduì tūfā qíngkuàng."
   },
   {
    "promptLang": "vi",
    "prompt": "Giờ làm linh hoạt nghe thì hay, nói trắng ra là có khi phải làm thêm giờ mà không có tiền.",
    "answer": "弹性工作时间听起来不错，说白了，有时候就是没有加班费的加班。",
    "note": "Ôn 说白了 (顶石 Bài 6).",
    "pair": "说白了",
    "answerPy": "Tánxìng gōngzuò shíjiān tīng qǐlai búcuò, shuō báile, yǒushíhou jiùshì méiyǒu jiābānfèi de jiābān."
   }
  ],
  "n": 35,
  "lesson": 1,
  "ex_zh": "人们有一种更具包容性的、更有弹性的一种文明的产生，或者是我们现有文明有很好的发展。",
  "ex_py": "Rénmen yǒu yì zhǒng gèng jù bāoróngxìng de, gèng yǒu tánxìng de yì zhǒng wénmíng de chǎnshēng, huòzhě shì wǒmen xiànyǒu wénmíng yǒu hěn hǎo de fāzhǎn.",
  "ex_vn": "Hoặc là sẽ nảy sinh một nền văn minh bao dung hơn, linh hoạt hơn, hoặc là nền văn minh hiện có của chúng ta phát triển thật tốt."
 }
];

// ══════════════════════════════════════════
// BÀI KHOÁ — dạng phỏng vấn: A (sp:0) = 记者 phóng viên, B (sp:1) = 丁仲礼 Đinh Trọng Lễ, C (sp:2) = lời dẫn mở đầu
// ══════════════════════════════════════════
var dialogData = [
 {
  "scene": "课文1 · 碳排放的“蛋糕”怎么切？（A 记者 · B 丁仲礼 · C lời dẫn） · Nguồn: CCTV 2010年3月21日，《面对面 · 丁仲礼：什么是公平的减排方案》",
  "preQuiz": [
   {
    "q": "2009年联合国气候变化峰会在哪里召开？",
    "opts": [
     "丹麦首都哥本哈根",
     "法国首都巴黎",
     "日本京都"
    ],
    "ans": 0
   },
   {
    "q": "国际社会希望在这次大会上做什么？",
    "opts": [
     "商定下一步温室气体减排的方案，达成新协议",
     "选出新的联合国秘书长",
     "讨论全球经济危机"
    ],
    "ans": 0
   },
   {
    "q": "会议接近尾声时，情况怎么样？",
    "opts": [
     "代表们很快达成了共识",
     "代表们仍然没能达成共识",
     "会议提前结束了"
    ],
    "ans": 1
   },
   {
    "q": "丁仲礼认为，各国在会上吵的到底是什么？",
    "opts": [
     "今后不同的国家还能排放多少二氧化碳",
     "谁来主办下一届会议",
     "怎样保护濒危物种"
    ],
    "ans": 0
   },
   {
    "q": "丁仲礼认为，排放问题和什么问题休戚相关？",
    "opts": [
     "教育问题",
     "发展问题",
     "人口老龄化问题"
    ],
    "ans": 1
   },
   {
    "q": "对普通国民来说，排放权意味着什么？",
    "opts": [
     "只意味着空气质量",
     "生活的改善、国家的发展、福利和工作",
     "出国旅游的机会"
    ],
    "ans": 1
   },
   {
    "q": "丁仲礼理解的公平是什么？",
    "opts": [
     "每个国家排放的总量相等",
     "人与人之间有个大致相等的排放空间",
     "发达国家完全不排放"
    ],
    "ans": 1
   },
   {
    "q": "这次的方案对发展中国家有什么要求？",
    "opts": [
     "设定了减排的绝对量",
     "没有设定减排的绝对量",
     "要求减排80%到95%"
    ],
    "ans": 1
   },
   {
    "q": "按照这个方案，今后发达国家的人均排放权是发展中国家的多少倍？",
    "opts": [
     "2.3倍",
     "4.8倍",
     "8倍"
    ],
    "ans": 0
   },
   {
    "q": "如果排放受到严格限定，二氧化碳排放权会变成什么？",
    "opts": [
     "免费的资源",
     "一种稀缺的、不可多得的商品",
     "一种没人要的东西"
    ],
    "ans": 1
   },
   {
    "q": "根据G8的方案，余下的55亿人分多少蛋糕？",
    "opts": [
     "44%",
     "56%",
     "80%"
    ],
    "ans": 1
   },
   {
    "q": "丁仲礼把排放权视为什么？",
    "opts": [
     "发展权和基本人权",
     "一种普通商品",
     "发达国家的特权"
    ],
    "ans": 0
   },
   {
    "q": "丁仲礼认为气候变化问题的实质是什么？",
    "opts": [
     "人类如何拯救地球",
     "人类如何拯救人类自己",
     "地球如何拯救物种"
    ],
    "ans": 1
   },
   {
    "q": "丁仲礼认为，人类能不能拯救自己，最终取决于什么？",
    "opts": [
     "科技和资金",
     "文化和文明",
     "人口数量"
    ],
    "ans": 1
   }
  ],
  "lines": [
   {
    "sp": 2,
    "zh": "2009年12月7日，举世瞩目的联合国气候变化峰会在丹麦首都哥本哈根召开，来自192个国家和地区的代表参加了这次大会。",
    "vn": "(Lời dẫn) Ngày 7 tháng 12 năm 2009, Hội nghị thượng đỉnh Liên Hợp Quốc về biến đổi khí hậu được cả thế giới dõi theo đã khai mạc tại Copenhagen, thủ đô Đan Mạch, với đại biểu của 192 quốc gia và vùng lãnh thổ tham dự.",
    "py": "2009 nián 12 yuè 7 rì, jǔshì-zhǔmù de Liánhéguó qìhòu biànhuà fēnghuì zài Dānmài shǒudū Gēběnhāgēn zhàokāi, láizì 192 ge guójiā hé dìqū de dàibiǎo cānjiā le zhè cì dàhuì."
   },
   {
    "sp": 2,
    "zh": "国际社会希望在本次大会上商定下一步温室气体减排的方案，就2012到2020年全球应对气候变化问题达成一项新协议。",
    "vn": "Cộng đồng quốc tế hi vọng tại hội nghị lần này sẽ thống nhất được phương án cắt giảm khí nhà kính cho giai đoạn tới, đạt được một thoả thuận mới về việc toàn cầu ứng phó với biến đổi khí hậu trong giai đoạn 2012–2020.",
    "py": "Guójì shèhuì xīwàng zài běn cì dàhuì shàng shāngdìng xià yí bù wēnshì qìtǐ jiǎnpái de fāng'àn, jiù 2012 dào 2020 nián quánqiú yìngduì qìhòu biànhuà wèntí dáchéng yí xiàng xīn xiéyì."
   },
   {
    "sp": 2,
    "zh": "然而在历时近两周的会议中，参会人数已经远远超过了官方注册的一万五千人，会场内外硝烟四起，一片喧嚣，直到接近尾声代表们仍然没能达成共识。",
    "vn": "Thế nhưng trong suốt gần hai tuần hội nghị, số người tham dự đã vượt xa con số 15.000 người đăng ký chính thức, trong lẫn ngoài hội trường đều nồng mùi “khói súng”, ồn ào náo động; cho đến lúc gần bế mạc, các đại biểu vẫn không đạt được đồng thuận.",
    "py": "Rán'ér zài lìshí jìn liǎng zhōu de huìyì zhōng, cānhuì rénshù yǐjīng yuǎnyuǎn chāoguò le guānfāng zhùcè de yíwàn wǔqiān rén, huìchǎng nèi wài xiāoyān sìqǐ, yí piàn xuānxiāo, zhídào jiējìn wěishēng dàibiǎomen réngrán méi néng dáchéng gòngshí."
   },
   {
    "sp": 0,
    "zh": "这次哥本哈根给人的感觉一直是尖锐激烈的争吵，到底在吵什么？",
    "vn": "(Phóng viên) Hội nghị Copenhagen lần này từ đầu đến cuối cho người ta cảm giác toàn là những cuộc tranh cãi gay gắt, quyết liệt. Rốt cuộc họ cãi nhau về chuyện gì?",
    "py": "Zhè cì Gēběnhāgēn gěi rén de gǎnjué yìzhí shì jiānruì jīliè de zhēngchǎo, dàodǐ zài chǎo shénme?"
   },
   {
    "sp": 1,
    "zh": "其实吵的问题很简单，就是今后不同的国家，还能排放多少二氧化碳。",
    "vn": "(Đinh Trọng Lễ) Thật ra vấn đề họ cãi nhau rất đơn giản: từ nay về sau, các nước khác nhau còn được thải ra bao nhiêu khí CO₂.",
    "py": "Qíshí chǎo de wèntí hěn jiǎndān, jiùshì jīnhòu bùtóng de guójiā, hái néng páifàng duōshao èryǎnghuàtàn."
   },
   {
    "sp": 0,
    "zh": "这个排放多少，实质又是什么？",
    "vn": "(Phóng viên) Chuyện thải ra bao nhiêu ấy, thực chất là gì?",
    "py": "Zhège páifàng duōshao, shízhì yòu shì shénme?"
   },
   {
    "sp": 1,
    "zh": "简单一句话，就是说这个问题是和能源问题联系在一起的，和发展问题是休戚相关的，所以说争论半天就是我还能排放多少，我还能使用多少能源。",
    "vn": "(Đinh Trọng Lễ) Nói gọn một câu: vấn đề này gắn liền với vấn đề năng lượng, gắn bó mật thiết với vấn đề phát triển. Vì thế tranh cãi mãi rốt cuộc chỉ là: tôi còn được thải ra bao nhiêu, tôi còn được dùng bao nhiêu năng lượng.",
    "py": "Jiǎndān yí jù huà, jiùshì shuō zhège wèntí shì hé néngyuán wèntí liánxì zài yìqǐ de, hé fāzhǎn wèntí shì xiūqī-xiāngguān de, suǒyǐ shuō zhēnglùn bàntiān jiùshì wǒ hái néng páifàng duōshao, wǒ hái néng shǐyòng duōshao néngyuán."
   },
   {
    "sp": 0,
    "zh": "您的意思就是这个排放就意味着未来的发展权？",
    "vn": "(Phóng viên) Ý ông là quyền phát thải này chính là quyền phát triển trong tương lai?",
    "py": "Nín de yìsi jiùshì zhège páifàng jiù yìwèizhe wèilái de fāzhǎnquán?"
   },
   {
    "sp": 1,
    "zh": "这个是肯定的。",
    "vn": "(Đinh Trọng Lễ) Điều đó là chắc chắn.",
    "py": "Zhège shì kěndìng de."
   },
   {
    "sp": 0,
    "zh": "这个排放权对于普通国民又意味着什么？",
    "vn": "(Phóng viên) Vậy quyền phát thải này có ý nghĩa gì với người dân bình thường?",
    "py": "Zhège páifàngquán duìyú pǔtōng guómín yòu yìwèizhe shénme?"
   },
   {
    "sp": 1,
    "zh": "意味着生活的改善，意味着国家的发展，你的福利能不能进一步地增加，也意味着你有没有工作。",
    "vn": "(Đinh Trọng Lễ) Nó có nghĩa là đời sống được cải thiện, đất nước phát triển, phúc lợi của bạn có tăng thêm được nữa hay không, và cũng có nghĩa là bạn có việc làm hay không.",
    "py": "Yìwèizhe shēnghuó de gǎishàn, yìwèizhe guójiā de fāzhǎn, nǐ de fúlì néng bu néng jìnyíbù de zēngjiā, yě yìwèizhe nǐ yǒu méiyǒu gōngzuò."
   },
   {
    "sp": 0,
    "zh": "您理解的公平是什么？",
    "vn": "(Phóng viên) Theo cách hiểu của ông, công bằng là gì?",
    "py": "Nín lǐjiě de gōngpíng shì shénme?"
   },
   {
    "sp": 1,
    "zh": "人与人之间应该有个大致相等的排放空间。",
    "vn": "(Đinh Trọng Lễ) Giữa người với người phải có một “khoảng không” phát thải xấp xỉ ngang nhau.",
    "py": "Rén yǔ rén zhījiān yīnggāi yǒu ge dàzhì xiāngděng de páifàng kōngjiān."
   },
   {
    "sp": 0,
    "zh": "不过，这次的方案并没有对发展中国家提出要求，也没有要求你减多少，不是吗？",
    "vn": "(Phóng viên) Nhưng phương án lần này đâu có đặt ra yêu cầu với các nước đang phát triển, cũng không bắt các ông phải giảm bao nhiêu, đúng không?",
    "py": "Búguò, zhè cì de fāng'àn bìng méiyǒu duì fāzhǎnzhōng guójiā tíchū yāoqiú, yě méiyǒu yāoqiú nǐ jiǎn duōshao, bú shì ma?"
   },
   {
    "sp": 1,
    "zh": "它确实是没有对发展中国家减排设定绝对量，但是它对发达国家设定了减排标准。中期，2020年有25%到40%的减排，到2050年要有80%到95%的减排。但是，它有一个总量，就是全世界二氧化碳的排放总量统统放在8000亿吨这个大盘子里。",
    "vn": "(Đinh Trọng Lễ) Đúng là nó không đặt ra mức cắt giảm tuyệt đối cho các nước đang phát triển, nhưng nó đặt tiêu chuẩn giảm phát thải cho các nước phát triển: trung hạn, đến năm 2020 giảm 25%–40%, đến năm 2050 phải giảm 80%–95%. Có điều, nó có một con số tổng: toàn bộ lượng CO₂ cả thế giới thải ra đều gom hết vào “cái đĩa lớn” 800 tỷ tấn này.",
    "py": "Tā quèshí shì méiyǒu duì fāzhǎnzhōng guójiā jiǎnpái shèdìng juéduìliàng, dànshì tā duì fādá guójiā shèdìng le jiǎnpái biāozhǔn. Zhōngqī, 2020 nián yǒu 25% dào 40% de jiǎnpái, dào 2050 nián yào yǒu 80% dào 95% de jiǎnpái. Dànshì, tā yǒu yí ge zǒngliàng, jiùshì quán shìjiè èryǎnghuàtàn de páifàng zǒngliàng tǒngtǒng fàngzài 8000 yì dūn zhège dà pánzi lǐ."
   },
   {
    "sp": 1,
    "zh": "那么等于这个蛋糕的数量是确定下来了，也就是说，今后发达国家的人均排放权是发展中国家的2.3倍。尽管减80%，一步一步往下减，但是发达国家基数大，是发展中国家的4.8倍。如果国际上对今后的排放进行严格的限定的话，那么二氧化碳的排放权就会变成一种非常稀缺的、不可多得的商品。",
    "vn": "(Đinh Trọng Lễ) Như vậy là kích thước “chiếc bánh” đã được chốt lại; nói cách khác, sau này quyền phát thải bình quân đầu người của nước phát triển sẽ gấp 2,3 lần nước đang phát triển. Dù giảm 80%, giảm dần từng bước, nhưng cơ số của nước phát triển lớn, gấp 4,8 lần nước đang phát triển. Nếu quốc tế giới hạn nghiêm ngặt lượng phát thải sau này, thì quyền phát thải CO₂ sẽ trở thành một thứ hàng hoá cực kỳ khan hiếm, có tiền chưa chắc đã mua được.",
    "py": "Nàme děngyú zhège dàngāo de shùliàng shì quèdìng xiàlai le, yě jiùshì shuō, jīnhòu fādá guójiā de rénjūn páifàngquán shì fāzhǎnzhōng guójiā de 2.3 bèi. Jǐnguǎn jiǎn 80%, yí bù yí bù wǎng xià jiǎn, dànshì fādá guójiā jīshù dà, shì fāzhǎnzhōng guójiā de 4.8 bèi. Rúguǒ guójì shàng duì jīnhòu de páifàng jìnxíng yángé de xiàndìng dehuà, nàme èryǎnghuàtàn de páifàngquán jiù huì biànchéng yì zhǒng fēicháng xīquē de, bùkě-duōdé de shāngpǐn."
   },
   {
    "sp": 0,
    "zh": "就是你想要排有可能……",
    "vn": "(Phóng viên) Tức là nếu muốn thải thì có thể…",
    "py": "Jiùshì nǐ xiǎng yào pái yǒu kěnéng……"
   },
   {
    "sp": 1,
    "zh": "你不够排你就得买，前提是你承认二氧化碳排放配额是一种稀缺商品。",
    "vn": "(Đinh Trọng Lễ) Bạn không đủ hạn mức để thải thì phải mua, với tiền đề là bạn thừa nhận hạn ngạch phát thải CO₂ là một loại hàng hoá khan hiếm.",
    "py": "Nǐ bú gòu pái nǐ jiù děi mǎi, qiántí shì nǐ chéngrèn èryǎnghuàtàn páifàng pèi'é shì yì zhǒng xīquē shāngpǐn."
   },
   {
    "sp": 0,
    "zh": "真金白银。",
    "vn": "(Phóng viên) Tiền thật bạc thật.",
    "py": "Zhēnjīn-báiyín."
   },
   {
    "sp": 1,
    "zh": "那么这个8000亿吨分配的过程当中，多分一点，少分一点是多大的利益。",
    "vn": "(Đinh Trọng Lễ) Thế nên trong quá trình chia 800 tỷ tấn này, được chia thêm một chút hay bị chia bớt một chút là cả một khoản lợi ích khổng lồ.",
    "py": "Nàme zhège 8000 yì dūn fēnpèi de guòchéng dāngzhōng, duō fēn yìdiǎn, shǎo fēn yìdiǎn shì duōdà de lìyì."
   },
   {
    "sp": 0,
    "zh": "它现在提出的一个概念，就是说我不管你是人均，还是说贫富，现在只以碳排放大国来算。",
    "vn": "(Phóng viên) Họ đang đưa ra một quan niệm là: không cần biết tính theo đầu người hay giàu nghèo ra sao, giờ chỉ tính theo các nước phát thải lớn.",
    "py": "Tā xiànzài tíchū de yí ge gàiniàn, jiùshì shuō wǒ bùguǎn nǐ shì rénjūn, háishi shuō pínfù, xiànzài zhǐ yǐ tàn páifàng dàguó lái suàn."
   },
   {
    "sp": 1,
    "zh": "根据G8的方案，27个发达国家取走的是多少蛋糕，取走的是44%。发达国家多少人口，11亿人口，余下的55亿人分56%的蛋糕，那么你说公平不公平？",
    "vn": "(Đinh Trọng Lễ) Theo phương án của G8, 27 nước phát triển lấy đi bao nhiêu phần bánh? Lấy đi 44%. Các nước phát triển có bao nhiêu dân? 1,1 tỷ người. 5,5 tỷ người còn lại chia nhau 56% chiếc bánh — vậy anh nói xem có công bằng không?",
    "py": "Gēnjù G8 de fāng'àn, 27 ge fādá guójiā qǔzǒu de shì duōshao dàngāo, qǔzǒu de shì 44%. Fādá guójiā duōshao rénkǒu, 11 yì rénkǒu, yúxià de 55 yì rén fēn 56% de dàngāo, nàme nǐ shuō gōngpíng bù gōngpíng?"
   },
   {
    "sp": 0,
    "zh": "它这个方案本身就没有按人口计算。",
    "vn": "(Phóng viên) Bản thân phương án này đã không tính theo dân số.",
    "py": "Tā zhège fāng'àn běnshēn jiù méiyǒu àn rénkǒu jìsuàn."
   },
   {
    "sp": 1,
    "zh": "那你算算账。假如告诉你，中国从2020年以后，每年花一万亿人民币去购买二氧化碳排放权，你会怎么想，是不是有失公允？",
    "vn": "(Đinh Trọng Lễ) Thế thì anh tính thử xem. Giả sử người ta bảo anh: từ sau năm 2020, mỗi năm Trung Quốc phải bỏ ra một nghìn tỷ nhân dân tệ để mua quyền phát thải CO₂ — anh sẽ nghĩ sao, có phải là thiếu công bằng không?",
    "py": "Nà nǐ suànsuan zhàng. Jiǎrú gàosu nǐ, Zhōngguó cóng 2020 nián yǐhòu, měinián huā yí wàn yì rénmínbì qù gòumǎi èryǎnghuàtàn páifàngquán, nǐ huì zěnme xiǎng, shì bu shì yǒushī gōngyǔn?"
   },
   {
    "sp": 1,
    "zh": "换句话说，我对公平的理解，我把排放权视为发展权，视为基本人权，所以，人与人之间应该有个大致相等的排放空间。维护发展中国家的利益，保障发展中国家的发展权利，落实联合国千年发展计划，这难道不是人类的利益吗？",
    "vn": "Nói cách khác, theo tôi hiểu về công bằng, tôi coi quyền phát thải là quyền phát triển, là quyền cơ bản của con người; vì thế giữa người với người phải có khoảng phát thải xấp xỉ ngang nhau. Bảo vệ lợi ích của các nước đang phát triển, bảo đảm quyền phát triển của họ, thực hiện Kế hoạch phát triển Thiên niên kỷ của Liên Hợp Quốc — chẳng lẽ đó không phải là lợi ích của nhân loại sao?",
    "py": "Huàn jù huà shuō, wǒ duì gōngpíng de lǐjiě, wǒ bǎ páifàngquán shìwéi fāzhǎnquán, shìwéi jīběn rénquán, suǒyǐ, rén yǔ rén zhījiān yīnggāi yǒu ge dàzhì xiāngděng de páifàng kōngjiān. Wéihù fāzhǎnzhōng guójiā de lìyì, bǎozhàng fāzhǎnzhōng guójiā de fāzhǎn quánlì, luòshí Liánhéguó qiānnián fāzhǎn jìhuà, zhè nándào bú shì rénlèi de lìyì ma?"
   },
   {
    "sp": 0,
    "zh": "假如像您所说的，现在这个方案，发达国家又不接受的话，如果它就这么拖下去，这几年下去，会不会温室效应导致的全球变暖的状况变得更糟糕了？",
    "vn": "(Phóng viên) Giả sử đúng như ông nói, còn các nước phát triển lại không chấp nhận phương án hiện nay, nếu cứ dây dưa mãi như thế thêm mấy năm nữa, liệu tình trạng trái đất nóng lên do hiệu ứng nhà kính có trở nên tồi tệ hơn không?",
    "py": "Jiǎrú xiàng nín suǒ shuō de, xiànzài zhège fāng'àn, fādá guójiā yòu bù jiēshòu dehuà, rúguǒ tā jiù zhème tuō xiàqu, zhè jǐ nián xiàqu, huì bu huì wēnshì xiàoyìng dǎozhì de quánqiú biànnuǎn de zhuàngkuàng biànde gèng zāogāo le?"
   },
   {
    "sp": 1,
    "zh": "我很乐观。我研究几亿年以来的环境气候演化，这不是人类拯救地球的问题，是人类拯救自己的问题，跟拯救地球是没有关系的，地球用不着你拯救，地球比现在再高十几度的时候有的是，地球二氧化碳的浓度比现在高10倍的时候也有的是，地球不都是这么演化过来的？都好好的。",
    "vn": "(Đinh Trọng Lễ) Tôi rất lạc quan. Tôi nghiên cứu sự biến đổi của môi trường, khí hậu suốt mấy trăm triệu năm nay: đây không phải chuyện loài người cứu Trái Đất, mà là chuyện loài người tự cứu mình, chẳng liên quan gì đến việc cứu Trái Đất cả. Trái Đất không cần anh cứu đâu. Thời kỳ Trái Đất nóng hơn bây giờ mười mấy độ thì nhiều lắm, thời kỳ nồng độ CO₂ cao gấp 10 lần bây giờ cũng nhiều lắm — chẳng phải Trái Đất cứ thế mà tiến hoá đến nay sao? Vẫn khoẻ re đấy thôi.",
    "py": "Wǒ hěn lèguān. Wǒ yánjiū jǐ yì nián yǐlái de huánjìng qìhòu yǎnhuà, zhè bú shì rénlèi zhěngjiù dìqiú de wèntí, shì rénlèi zhěngjiù zìjǐ de wèntí, gēn zhěngjiù dìqiú shì méiyǒu guānxi de, dìqiú yòngbuzháo nǐ zhěngjiù, dìqiú bǐ xiànzài zài gāo shíjǐ dù de shíhou yǒudeshì, dìqiú èryǎnghuàtàn de nóngdù bǐ xiànzài gāo 10 bèi de shíhou yě yǒudeshì, dìqiú bù dōu shì zhème yǎnhuà guòlai de? Dōu hǎohāo de."
   },
   {
    "sp": 0,
    "zh": "毁灭的只是物种？",
    "vn": "(Phóng viên) Thứ bị huỷ diệt chỉ là các giống loài?",
    "py": "Huǐmiè de zhǐshì wùzhǒng?"
   },
   {
    "sp": 1,
    "zh": "毁灭的只是物种，毁灭的是人类自己。所以是人类如何拯救人类，不是人类如何拯救地球。",
    "vn": "(Đinh Trọng Lễ) Bị huỷ diệt chỉ là các giống loài — và giống loài bị huỷ diệt chính là loài người. Cho nên vấn đề là loài người cứu loài người thế nào, chứ không phải loài người cứu Trái Đất thế nào.",
    "py": "Huǐmiè de zhǐshì wùzhǒng, huǐmiè de shì rénlèi zìjǐ. Suǒyǐ shì rénlèi rúhé zhěngjiù rénlèi, bú shì rénlèi rúhé zhěngjiù dìqiú."
   },
   {
    "sp": 0,
    "zh": "到底能不能拯救自己，最核心的东西，最终取决于什么？",
    "vn": "(Phóng viên) Rốt cuộc có tự cứu được mình hay không, điều cốt lõi nhất, cuối cùng phụ thuộc vào cái gì?",
    "py": "Dàodǐ néng bu néng zhěngjiù zìjǐ, zuì héxīn de dōngxi, zuìzhōng qǔjué yú shénme?"
   },
   {
    "sp": 1,
    "zh": "取决于文化、文明。人类应对各种挑战的时候，人们有一种更具包容性的、更有弹性的一种文明的产生，或者是我们现有文明有很好的发展。",
    "vn": "(Đinh Trọng Lễ) Phụ thuộc vào văn hoá, văn minh. Khi loài người ứng phó với đủ loại thách thức, hoặc là sẽ nảy sinh một nền văn minh bao dung hơn, linh hoạt hơn, hoặc là nền văn minh hiện có của chúng ta phát triển thật tốt.",
    "py": "Qǔjué yú wénhuà, wénmíng. Rénlèi yìngduì gèzhǒng tiǎozhàn de shíhou, rénmen yǒu yì zhǒng gèng jù bāoróngxìng de, gèng yǒu tánxìng de yì zhǒng wénmíng de chǎnshēng, huòzhě shì wǒmen xiànyǒu wénmíng yǒu hěn hǎo de fāzhǎn."
   }
  ]
 }
];

// ══════════════════════════════════════════
// PHÂN BIỆT TỪ GẦN NGHĨA — sách không có 词语辨析: 3 cặp rút từ bài và từ phương án nhiễu của 趁热打铁 二 (应对 — 应付, 商定 — 商量, 拯救 — 挽救)
// ══════════════════════════════════════════
var synonymData = [
 {
  "pair": "应对 — 应付",
  "same": "Đều là động từ, nghĩa “đối phó, ứng phó với một tình huống”; tân ngữ đều có thể là 问题 / 局面: 应对 / 应付突发情况.",
  "sameEx": {
   "zh": "遇到突发情况，他总能从容应对 / 应付。",
   "vn": "Gặp tình huống bất ngờ, anh ấy luôn ứng phó một cách bình tĩnh."
  },
  "items": [
   {
    "word": "应对",
    "points": [
     "Nhấn mạnh có BIỆN PHÁP, ĐỐI SÁCH nghiêm túc (采取措施、对策).",
     "Tân ngữ thường lớn, trừu tượng: 挑战, 风险, 危机, 气候变化.",
     "Trung tính – tích cực, văn viết; hay ghép 应对措施 / 方法 / 能力."
    ],
    "ex": [
     {
      "zh": "面对人口老龄化，政府必须提前制定应对措施。",
      "vn": "Trước tình trạng dân số già hoá, chính phủ phải sớm đề ra biện pháp ứng phó."
     },
     {
      "zh": "这次培训的目的，是提高员工应对危机的能力。",
      "vn": "Mục đích đợt tập huấn này là nâng cao năng lực ứng phó khủng hoảng của nhân viên."
     }
    ]
   },
   {
    "word": "应付",
    "points": [
     "Hay mang nghĩa XẤU: làm cho có, đối phó qua loa (应付了事, 应付差事).",
     "Còn nghĩa “xoay xở cho qua”: 一个人应付不了这么多工作.",
     "Khẩu ngữ hơn; đọc yìngfu (付 nhẹ)."
    ],
    "ex": [
     {
      "zh": "他做作业只是应付老师，根本没用心。",
      "vn": "Cậu ta làm bài tập chỉ để đối phó với thầy, chẳng hề để tâm."
     },
     {
      "zh": "客人太多了，两个服务员根本应付不过来。",
      "vn": "Khách đông quá, hai người phục vụ xoay không xuể."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "各国必须联手＿＿全球气候变化带来的挑战。",
    "options": [
     "应对",
     "应付"
    ],
    "answer": 0,
    "why": "Đối phó nghiêm túc với thách thức lớn, cần biện pháp → 应对."
   },
   {
    "sentence": "这份报告写得很马虎，一看就是在＿＿领导。",
    "options": [
     "应对",
     "应付"
    ],
    "answer": 1,
    "why": "Làm qua loa cho có → 应付 (nghĩa xấu)."
   },
   {
    "sentence": "学校制定了一套＿＿台风的方案。",
    "options": [
     "应对",
     "应付"
    ],
    "answer": 0,
    "why": "应对 + 方案 / 措施: có kế hoạch đối phó → 应对."
   },
   {
    "sentence": "一个人要照顾三个孩子，她实在＿＿不过来。",
    "options": [
     "应对",
     "应付"
    ],
    "answer": 1,
    "why": "应付不过来 = xoay xở không xuể (khẩu ngữ) → 应付."
   }
  ]
 },
 {
  "pair": "商定 — 商量",
  "same": "Đều liên quan đến việc bàn bạc giữa hai hay nhiều người để đi đến quyết định.",
  "sameEx": {
   "zh": "这件事我们得先跟家里人商量，商定以后再告诉你。",
   "vn": "Việc này chúng tôi phải bàn với người nhà trước, chốt xong rồi mới báo anh."
  },
  "items": [
   {
    "word": "商定",
    "points": [
     "Nhấn mạnh KẾT QUẢ: đã bàn xong và quyết định (商量决定).",
     "Văn viết, trang trọng: 双方商定, 经商定.",
     "Không lặp lại thành 商定商定."
    ],
    "ex": [
     {
      "zh": "经过协商，双方商定明年三月正式签约。",
      "vn": "Sau khi thương lượng, hai bên thống nhất tháng Ba năm sau chính thức ký hợp đồng."
     },
     {
      "zh": "活动的具体时间还没有商定。",
      "vn": "Thời gian cụ thể của hoạt động vẫn chưa chốt."
     }
    ]
   },
   {
    "word": "商量",
    "points": [
     "Nhấn mạnh QUÁ TRÌNH bàn bạc, trao đổi ý kiến.",
     "Khẩu ngữ, dùng hằng ngày; lặp được: 商量商量.",
     "Hay đi với 跟……商量, 有商量 (còn thương lượng được)."
    ],
    "ex": [
     {
      "zh": "这么大的事，你怎么不跟我商量一下？",
      "vn": "Chuyện lớn thế này sao anh không bàn với em một tiếng?"
     },
     {
      "zh": "价格还有商量的余地吗？",
      "vn": "Giá còn thương lượng được không?"
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "周末去哪儿玩，咱们再＿＿＿＿吧。",
    "options": [
     "商定商定",
     "商量商量"
    ],
    "answer": 1,
    "why": "Lặp lại để chỉ bàn bạc nhẹ nhàng → chỉ 商量 lặp được."
   },
   {
    "sentence": "经双方＿＿，会议改在下周一举行。",
    "options": [
     "商定",
     "商量"
    ],
    "answer": 0,
    "why": "Kết quả đã chốt + văn bản trang trọng (经双方……) → 商定."
   },
   {
    "sentence": "我有件事想跟你＿＿一下。",
    "options": [
     "商定",
     "商量"
    ],
    "answer": 1,
    "why": "跟……商量一下: muốn trao đổi, chưa có kết quả → 商量."
   },
   {
    "sentence": "合同的价格已经＿＿好了，明天就可以签字。",
    "options": [
     "商定",
     "商量"
    ],
    "answer": 0,
    "both": true,
    "why": "Nhấn mạnh đã chốt → 商定 hay hơn; 商量好了 trong khẩu ngữ cũng được."
   }
  ]
 },
 {
  "pair": "拯救 — 挽救",
  "same": "Đều là “cứu” — làm cho thoát khỏi tình cảnh nguy hiểm, xấu: 拯救 / 挽救病人的生命 đều được.",
  "sameEx": {
   "zh": "医生们拼尽全力，终于拯救 / 挽救了他的生命。",
   "vn": "Các bác sĩ dốc hết sức, cuối cùng đã cứu được mạng sống của anh ấy."
  },
  "items": [
   {
    "word": "拯救",
    "points": [
     "Cứu khỏi tai hoạ, nguy nan lớn; đối tượng thường lớn: 地球, 人类, 物种, 民族, 灵魂.",
     "Sắc thái trang trọng, có tính “giải cứu”.",
     "Hay dùng 把……从……中拯救出来."
    ],
    "ex": [
     {
      "zh": "有人说，只有科技才能拯救人类。",
      "vn": "Có người nói chỉ khoa học công nghệ mới cứu được loài người."
     },
     {
      "zh": "志愿者们把被困的海豚拯救了出来。",
      "vn": "Các tình nguyện viên đã giải cứu được con cá heo bị mắc kẹt."
     }
    ]
   },
   {
    "word": "挽救",
    "points": [
     "Cứu VÃN một tình thế đang xấu đi, sắp hỏng: 挽救婚姻, 挽救公司, 挽救局面.",
     "Nhấn mạnh “kéo lại” trước khi quá muộn.",
     "Đối tượng thường là quan hệ, sự nghiệp, tình thế; ít dùng với 地球."
    ],
    "ex": [
     {
      "zh": "为了挽救公司，他卖掉了自己的房子。",
      "vn": "Để cứu vãn công ty, anh ấy bán cả nhà mình."
     },
     {
      "zh": "两个人都不肯让步，这段婚姻已经无法挽救了。",
      "vn": "Hai người đều không chịu nhường nhau, cuộc hôn nhân này đã không thể cứu vãn."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "减排不是为了＿＿地球，而是为了＿＿人类自己。",
    "options": [
     "拯救",
     "挽救"
    ],
    "answer": 0,
    "why": "Đối tượng lớn (Trái Đất, nhân loại), đúng như bài khoá → 拯救."
   },
   {
    "sentence": "教练换了三个球员，想＿＿败局，可惜已经来不及了。",
    "options": [
     "拯救",
     "挽救"
    ],
    "answer": 1,
    "why": "Cứu vãn một tình thế đang thua → 挽救败局."
   },
   {
    "sentence": "他们的友谊还有没有＿＿的可能？",
    "options": [
     "拯救",
     "挽救"
    ],
    "answer": 1,
    "why": "Quan hệ đang rạn nứt → 挽救."
   },
   {
    "sentence": "这部电影讲的是一个普通人＿＿世界的故事。",
    "options": [
     "拯救",
     "挽救"
    ],
    "answer": 0,
    "why": "Giải cứu thế giới → 拯救 (đối tượng lớn, tình huống nguy nan)."
   }
  ]
 }
];

// ══════════════════════════════════════════
// BẮC CẦU HÁN–VIỆT
// ══════════════════════════════════════════
var hvBridgeData = {
 "easy": [
  {
   "zh": "实质",
   "hv": "thực chất",
   "vn": "thực chất, bản chất",
   "note": "Trùng khít: 实质上 = về thực chất."
  },
  {
   "zh": "效应",
   "hv": "hiệu ứng",
   "vn": "hiệu ứng",
   "note": "Trùng khít: 温室效应 = hiệu ứng nhà kính."
  },
  {
   "zh": "浓度",
   "hv": "nồng độ",
   "vn": "nồng độ",
   "note": "Trùng khít."
  },
  {
   "zh": "毁灭",
   "hv": "huỷ diệt",
   "vn": "huỷ diệt",
   "note": "Trùng khít; 毁灭性的后果 = hậu quả mang tính huỷ diệt."
  },
  {
   "zh": "包容",
   "hv": "bao dung",
   "vn": "bao dung",
   "note": "Trùng khít; còn có nghĩa “dung nạp” (包容不同的文化)."
  },
  {
   "zh": "限定",
   "hv": "hạn định",
   "vn": "hạn định, giới hạn",
   "note": "Gần khít; 限定版 = phiên bản giới hạn."
  },
  {
   "zh": "基数",
   "hv": "cơ số",
   "vn": "cơ số, con số gốc",
   "note": "Gần khít; trong đời thường hay dùng 基数大 / 基数小."
  },
  {
   "zh": "尾声",
   "hv": "vĩ thanh",
   "vn": "phần kết, giai đoạn cuối",
   "note": "Tiếng Việt có “vĩ thanh” (phần kết tác phẩm) nhưng ít dùng; nói 接近尾声 = sắp kết thúc."
  },
  {
   "zh": "演化",
   "hv": "diễn hoá",
   "vn": "biến đổi, tiến hoá",
   "note": "“Diễn hoá” có trong tiếng Việt nhưng hiếm; thường dịch “biến đổi / tiến hoá”."
  },
  {
   "zh": "人均",
   "hv": "nhân quân",
   "vn": "bình quân đầu người",
   "note": "“Quân” = đều (平均); nhớ đảo trật tự: 人均收入 = thu nhập bình quân đầu người."
  }
 ],
 "idiom": [
  {
   "zh": "举世瞩目",
   "hv": "cử thế chúc mục",
   "vn": "cả thế giới dõi theo",
   "note": "“Cử thế” = cả đời, cả thế gian; “chúc mục” = dõi mắt nhìn. Chữ 瞩 bộ 目."
  },
  {
   "zh": "硝烟四起",
   "hv": "tiêu yên tứ khởi",
   "vn": "khói súng nổi khắp nơi; tranh chấp căng thẳng",
   "note": "“Tiêu yên” = khói thuốc súng (硝 = diêm tiêu)."
  },
  {
   "zh": "休戚相关",
   "hv": "hưu thích tương quan",
   "vn": "vui buồn có nhau, chung lợi hại",
   "note": "“Hưu” = vui, “thích” = buồn (như trong “thân thích” — họ hàng chung vui buồn)."
  },
  {
   "zh": "不可多得",
   "hv": "bất khả đa đắc",
   "vn": "hiếm có, khó có được",
   "note": "Dịch sát: không thể có được nhiều."
  },
  {
   "zh": "真金白银",
   "hv": "chân kim bạch ngân",
   "vn": "tiền thật bạc thật",
   "note": "Tiếng Việt có cách nói rất gần: “tiền tươi thóc thật”."
  }
 ],
 "trap": [
  {
   "zh": "能源",
   "hv": "năng nguyên",
   "vn": "(nguồn) năng lượng",
   "warn": "BẪY: “năng lượng” tiếng Việt ứng với 2 từ: 能源 (nguồn năng lượng: than, dầu, điện…) và 能量 (năng lượng vật lý, sức lực). 节约能源 / 新能源 dùng 能源."
  },
  {
   "zh": "应对",
   "hv": "ứng đối",
   "vn": "ứng phó",
   "warn": "BẪY: “ứng đối” tiếng Việt là đối đáp bằng lời (ứng đối nhanh nhạy). 应对 = ỨNG PHÓ với tình huống, thách thức."
  },
  {
   "zh": "落实",
   "hv": "lạc thực",
   "vn": "thực hiện đến nơi đến chốn",
   "warn": "Không có “lạc thực” trong tiếng Việt. 落 = đặt xuống → đưa chính sách từ giấy tờ xuống thực tế: 落实政策."
  },
  {
   "zh": "共识",
   "hv": "cộng thức",
   "vn": "đồng thuận, nhận thức chung",
   "warn": "Không nói “cộng thức”. 达成共识 = đạt được đồng thuận. Chữ 识 (nhận thức), đừng viết 式."
  },
  {
   "zh": "保障",
   "hv": "bảo chướng",
   "vn": "bảo đảm",
   "warn": "Không nói “bảo chướng”. 社会保障 = an sinh xã hội; khác 保证 (cam đoan)."
  },
  {
   "zh": "温室",
   "hv": "ôn thất",
   "vn": "nhà kính",
   "warn": "Không dịch “ôn thất”. 温室效应 = hiệu ứng NHÀ KÍNH; 温室里的花朵 = hoa trong lồng kính."
  },
  {
   "zh": "排放",
   "hv": "bài phóng",
   "vn": "thải ra, phát thải",
   "warn": "Không có “bài phóng”. 碳排放 = phát thải carbon; 排放权 = quyền phát thải."
  },
  {
   "zh": "弹性",
   "hv": "đàn tính",
   "vn": "linh hoạt; đàn hồi",
   "warn": "Đọc tánxìng (không đọc dàn như 子弹). Nghĩa trong bài là LINH HOẠT: 弹性工作制 = giờ làm linh hoạt."
  },
  {
   "zh": "公允",
   "hv": "công doãn",
   "vn": "công bằng, thoả đáng",
   "warn": "Không dùng “công doãn”. Gần như chỉ gặp trong 有失公允 / 欠公允."
  },
  {
   "zh": "设定",
   "hv": "thiết định",
   "vn": "đặt ra, cài đặt",
   "warn": "Không nói “thiết định”: 设定目标 = đặt mục tiêu; 设定密码 = cài mật khẩu."
  }
 ]
};

// ══════════════════════════════════════════
// GHÉP TỪ — cụm trong bài khoá + 词语搭配 của sách (应对, 尾声, 共识, 尖锐, 实质, 落实)
// ══════════════════════════════════════════
var matchData = [
 {
  "left": "应对",
  "right": "气候变化"
 },
 {
  "left": "达成",
  "right": "共识"
 },
 {
  "left": "接近",
  "right": "尾声"
 },
 {
  "left": "尖锐的",
  "right": "批评"
 },
 {
  "left": "问题的",
  "right": "实质"
 },
 {
  "left": "落实",
  "right": "政策"
 },
 {
  "left": "排放",
  "right": "二氧化碳"
 },
 {
  "left": "节约",
  "right": "能源"
 },
 {
  "left": "设定",
  "right": "目标"
 },
 {
  "left": "保障",
  "right": "公民权利"
 },
 {
  "left": "有失",
  "right": "公允"
 },
 {
  "left": "拯救",
  "right": "濒危物种"
 }
];

// ══════════════════════════════════════════
// ĐIỀN TỪ — câu mới, ôn xoáy ốc ngữ pháp 顶石 Bài 1–6
// ══════════════════════════════════════════
var fillData = [
 {
  "pre": "双方在电话里",
  "blank": "商定",
  "post": "，下个月在胡志明市签合同。",
  "hint": "(bàn rồi chốt)",
  "ans": "商定",
  "exp": "商定 + nội dung đã thống nhất; nhấn mạnh kết quả, không phải quá trình bàn bạc."
 },
 {
  "pre": "台风来临前，沿海各省都制定了",
  "blank": "应对",
  "post": "措施。",
  "hint": "(ứng phó)",
  "ans": "应对",
  "exp": "应对措施 = biện pháp ứng phó; không dùng 应付 (đối phó qua loa)."
 },
 {
  "pre": "这场比赛",
  "blank": "历时",
  "post": "四个多小时，是本届比赛中最长的一场。",
  "hint": "(kéo dài)",
  "ans": "历时",
  "exp": "历时 + khoảng thời gian."
 },
 {
  "pre": "两个国家在边界问题上的矛盾越来越",
  "blank": "尖锐",
  "post": "。",
  "hint": "(gay gắt)",
  "ans": "尖锐",
  "exp": "矛盾 + 尖锐 — kết hợp sách cho trong lời giải nghĩa."
 },
 {
  "pre": "新开的工厂每天往河里",
  "blank": "排放",
  "post": "大量污水，附近的鱼都死了。",
  "hint": "(xả thải)",
  "ans": "排放",
  "exp": "排放 + 污水; ôn 统统 nếu muốn: 鱼统统死了."
 },
 {
  "pre": "他的方法看上去不一样，可",
  "blank": "实质",
  "post": "上跟以前没什么区别。",
  "hint": "(thực chất)",
  "ans": "实质",
  "exp": "实质上 = về thực chất; đối lập 看上去 (bề ngoài)."
 },
 {
  "pre": "越南是一个",
  "blank": "人均",
  "post": "用水量增长很快的国家。",
  "hint": "(bình quân đầu người)",
  "ans": "人均",
  "exp": "人均 + 用水量 — định ngữ trước danh từ."
 },
 {
  "pre": "淡水是一种越来越",
  "blank": "稀缺",
  "post": "的资源，我们应该珍惜每一滴水。",
  "hint": "(khan hiếm)",
  "ans": "稀缺",
  "exp": "稀缺的资源; 越来越 + tính từ."
 },
 {
  "pre": "按说这次比赛的评分标准对大家都一样，可只给外地选手加分，未免有失",
  "blank": "公允",
  "post": "。",
  "hint": "(công bằng, thoả đáng)",
  "ans": "公允",
  "exp": "有失公允 — ôn 按说, 未免 (顶石 Bài 1)."
 },
 {
  "pre": "新的法律将更好地",
  "blank": "保障",
  "post": "老年人的合法权益。",
  "hint": "(bảo đảm)",
  "ans": "保障",
  "exp": "保障 + 权益 / 权利 — không dùng 保证 (cam đoan)."
 },
 {
  "pre": "政策再好，如果不",
  "blank": "落实",
  "post": "到每个村子，老百姓也得不到好处。",
  "hint": "(thực hiện đến nơi)",
  "ans": "落实",
  "exp": "落实到 + nơi chốn: thực hiện đến tận …"
 },
 {
  "pre": "一个小小的谣言，在网上竟然",
  "blank": "演化",
  "post": "成了一场全国性的讨论。",
  "hint": "(dần biến thành)",
  "ans": "演化",
  "exp": "演化成 / 演化为 + N."
 },
 {
  "pre": "海水温度升高，许多珊瑚礁面临被",
  "blank": "毁灭",
  "post": "的危险。",
  "hint": "(huỷ diệt)",
  "ans": "毁灭",
  "exp": "被 + 毁灭: bị huỷ diệt hoàn toàn."
 },
 {
  "pre": "城市要发展，就要",
  "blank": "包容",
  "post": "来自不同地方、不同文化背景的人。",
  "hint": "(dung nạp, bao dung)",
  "ans": "包容",
  "exp": "包容 + người / văn hoá khác biệt."
 }
];

var sortData = [
 {
  "words": [
   "双方",
   "就",
   "这个问题",
   "达成了",
   "共识",
   "。"
  ],
  "ans": "双方就这个问题达成了共识。",
  "audio": "双方就这个问题达成了共识。"
 },
 {
  "words": [
   "会议",
   "已经",
   "接近",
   "尾声",
   "了",
   "。"
  ],
  "ans": "会议已经接近尾声了。",
  "audio": "会议已经接近尾声了。"
 },
 {
  "words": [
   "我们",
   "应该",
   "进一步",
   "节约",
   "能源",
   "。"
  ],
  "ans": "我们应该进一步节约能源。",
  "audio": "我们应该进一步节约能源。"
 },
 {
  "words": [
   "他",
   "把",
   "老师",
   "视为",
   "自己的",
   "父亲",
   "。"
  ],
  "ans": "他把老师视为自己的父亲。",
  "audio": "他把老师视为自己的父亲。"
 },
 {
  "words": [
   "考试",
   "的",
   "机会",
   "以后",
   "有的是",
   "。"
  ],
  "ans": "考试的机会以后有的是。",
  "audio": "考试的机会以后有的是。"
 },
 {
  "words": [
   "成绩",
   "好不好",
   "取决于",
   "你",
   "自己",
   "。"
  ],
  "ans": "成绩好不好取决于你自己。",
  "audio": "成绩好不好取决于你自己。"
 },
 {
  "words": [
   "这种",
   "说法",
   "是不是",
   "有失",
   "公允",
   "？"
  ],
  "ans": "这种说法是不是有失公允？",
  "audio": "这种说法是不是有失公允？"
 },
 {
  "words": [
   "人类的",
   "健康",
   "与",
   "环境",
   "休戚相关",
   "。"
  ],
  "ans": "人类的健康与环境休戚相关。",
  "audio": "人类的健康与环境休戚相关。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "经过讨论，两家公司＿＿＿了明年的合作计划。",
  "opts": [
   "商定",
   "商量",
   "协商",
   "商讨"
  ],
  "ans": 0,
  "exp": "Có 了 + tân ngữ là kết quả đã chốt → 商定. 商量 / 协商 / 商讨 là quá trình bàn, sau nó không trực tiếp đi kết quả “计划” như vậy."
 },
 {
  "wrong": "面对突如其来的疫情，医院迅速拿出了＿＿＿方案。",
  "opts": [
   "应对",
   "应付",
   "对待",
   "相对"
  ],
  "ans": 0,
  "exp": "应对方案 = phương án ứng phó. 应付 mang nghĩa qua loa; 对待 = đối xử; 相对 = tương đối."
 },
 {
  "wrong": "这家化工厂的废气＿＿＿严重超标，被责令停产。",
  "opts": [
   "排放",
   "发放",
   "开放",
   "放松"
  ],
  "ans": 0,
  "exp": "废气排放 = xả khí thải. 发放 = phát (tiền, tài liệu); 开放 = mở cửa."
 },
 {
  "wrong": "新年音乐会已经进入＿＿＿，观众们依依不舍。",
  "opts": [
   "尾声",
   "尾巴",
   "结尾",
   "末尾"
  ],
  "ans": 0,
  "exp": "进入尾声 — 词语搭配 cố định. 结尾 / 末尾 là danh từ chỉ “đoạn cuối, cuối cùng” nhưng không đi với 进入 theo nghĩa “bước vào giai đoạn kết thúc”."
 },
 {
  "wrong": "这本小说的人物刻画细腻，语言优美，是一部＿＿＿的好作品。",
  "opts": [
   "不可多得",
   "不可思议",
   "不由自主",
   "不知所措"
  ],
  "ans": 0,
  "exp": "Khen tác phẩm hiếm có → 不可多得. 不可思议 = không thể tin nổi; 不由自主 = bất giác; 不知所措 = luống cuống."
 },
 {
  "wrong": "这次比赛的冠军是一位来自河内的＿＿＿选手。",
  "opts": [
   "十七岁",
   "十七岁的",
   "十七岁地",
   "十七岁得"
  ],
  "ans": 1,
  "exp": "Định ngữ chỉ tuổi trước danh từ có 的: 十七岁的选手. (Câu ôn định ngữ — dạng sai hay gặp của học sinh Việt.)"
 },
 {
  "wrong": "我们要把每一个困难＿＿＿成长的机会。",
  "opts": [
   "视为",
   "视线",
   "认为",
   "以为"
  ],
  "ans": 0,
  "exp": "把 A 视为 B. 认为 / 以为 theo sau là mệnh đề, không theo khung 把……为……."
 },
 {
  "wrong": "你别着急，图书馆里这样的参考书＿＿＿。",
  "opts": [
   "有的是",
   "有的",
   "有时",
   "有点"
  ],
  "ans": 0,
  "exp": "N + 有的是 = thiếu gì. 有的 = một số; 有时 = đôi khi; 有点 = hơi."
 },
 {
  "wrong": "一个人能否长寿，在很大程度上＿＿＿生活习惯。",
  "opts": [
   "取决于",
   "决定于是",
   "在于是",
   "由于"
  ],
  "ans": 0,
  "exp": "A + 取决于 + B. 由于 = do (chỉ nguyên nhân, đứng đầu câu); không có dạng “决定于是 / 在于是”."
 },
 {
  "wrong": "森林能吸收二氧化碳，被＿＿＿为“地球之肺”。",
  "opts": [
   "称",
   "叫",
   "喊",
   "说"
  ],
  "ans": 0,
  "exp": "被称为 = được gọi là (văn viết). 叫 không đi với 为; 喊 = gào; 说 không dùng khung này."
 },
 {
  "wrong": "这家公司没有空口许诺，而是拿出了＿＿＿来帮助受灾群众。",
  "opts": [
   "真金白银",
   "金玉良言",
   "一言为定",
   "白纸黑字"
  ],
  "ans": 0,
  "exp": "拿出真金白银 = bỏ tiền thật ra, đối lập với 空口许诺."
 },
 {
  "wrong": "丁仲礼认为，排放问题与国家的发展＿＿＿。",
  "opts": [
   "休戚相关",
   "相差无几",
   "层出不穷",
   "自然而然"
  ],
  "ans": 0,
  "exp": "A 与 B 休戚相关. Ôn 相差无几, 层出不穷, 自然而然 (顶石 Bài 2) — nghĩa không hợp."
 },
 {
  "wrong": "2015年，＿＿＿的《巴黎协定》终于获得通过。",
  "opts": [
   "举世瞩目",
   "众所周知",
   "茶余饭后",
   "砸锅卖铁"
  ],
  "ans": 0,
  "exp": "举世瞩目的 + sự kiện quốc tế. 众所周知 thường đứng đầu câu làm thành phần chêm; 茶余饭后 / 砸锅卖铁 (顶石 Bài 2) không hợp nghĩa."
 }
];

var translateData = [
 {
  "vi": "Hội nghị kéo dài gần hai tuần, nhưng đến khi gần bế mạc các nước vẫn không đạt được đồng thuận về vấn đề giảm phát thải.",
  "zh": "会议历时近两周，可是直到接近尾声，各国仍然没能就减排问题达成共识。",
  "goiY": [
   "历时",
   "接近尾声",
   "就……达成共识"
  ],
  "giai": "历时 + thời gian; 直到……仍然…… = cho đến … vẫn …; 就 + vấn đề + 达成共识 (điểm 1).",
  "py": "Huìyì lìshí jìn liǎng zhōu, kěshì zhídào jiējìn wěishēng, gèguó réngrán méi néng jiù jiǎnpái wèntí dáchéng gòngshí."
 },
 {
  "vi": "Nói gọn một câu: ai thải nhiều thì người đó phải bỏ tiền thật ra mua hạn ngạch.",
  "zh": "简单一句话，谁排放得多，谁就得用真金白银去购买配额。",
  "goiY": [
   "简单一句话",
   "谁……谁……",
   "真金白银",
   "配额"
  ],
  "giai": "Khung 谁……谁…… (ai … người đó …) + 真金白银 + 配额.",
  "py": "Jiǎndān yí jù huà, shuí páifàng de duō, shuí jiù děi yòng zhēnjīn-báiyín qù gòumǎi pèi'é."
 },
 {
  "vi": "Nếu chỉ tính theo tổng lượng mà không tính bình quân đầu người, cách phân chia này có thiếu công bằng không?",
  "zh": "如果只按总量算而不按人均算，这种分配方法是不是有失公允？",
  "goiY": [
   "按……算",
   "人均",
   "有失公允"
  ],
  "giai": "按 + tiêu chí + 算; 是不是有失公允 — câu hỏi chất vấn nhẹ (điểm 5).",
  "py": "Rúguǒ zhǐ àn zǒngliàng suàn ér bú àn rénjūn suàn, zhè zhǒng fēnpèi fāngfǎ shì bu shì yǒushī gōngyǔn?"
 },
 {
  "vi": "Nhiều thanh niên coi việc phân loại rác là trách nhiệm của bản thân, chứ không phải gánh nặng.",
  "zh": "不少年轻人把垃圾分类视为自己的责任，而不是一种负担。",
  "goiY": [
   "把……视为……",
   "而不是"
  ],
  "giai": "把 A 视为 B，而不是 C.",
  "py": "Bùshǎo niánqīngrén bǎ lājī fēnlèi shìwéi zìjǐ de zérèn, ér bú shì yì zhǒng fùdān."
 },
 {
  "vi": "Thời kỳ Trái Đất nóng hơn bây giờ thì nhiều lắm, thứ thật sự cần được cứu là chính loài người.",
  "zh": "地球比现在热的时候有的是，真正需要被拯救的是人类自己。",
  "goiY": [
   "有的是",
   "拯救",
   "……的是……"
  ],
  "giai": "N + 有的是 (điểm 7); câu nhấn mạnh 需要被拯救的是…….",
  "py": "Dìqiú bǐ xiànzài rè de shíhou yǒudeshì, zhēnzhèng xūyào bèi zhěngjiù de shì rénlèi zìjǐ."
 },
 {
  "vi": "Nền kinh tế có thể phát triển bền vững hay không phần lớn phụ thuộc vào việc chúng ta có thể tiết kiệm năng lượng, giảm phát thải hay không.",
  "zh": "经济能否可持续发展，在很大程度上取决于我们能不能节能减排。",
  "goiY": [
   "能否",
   "在很大程度上",
   "取决于",
   "节能减排"
  ],
  "giai": "A (能否……) + 在很大程度上 + 取决于 + B (能不能……).",
  "py": "Jīngjì néngfǒu kě chíxù fāzhǎn, zài hěn dà chéngdù shàng qǔjué yú wǒmen néng bu néng jiénéng jiǎnpái."
 }
];

var translateDataRev = [
 {
  "vi": "Các nước phát triển có cơ số lớn, nên dù giảm 80% thì lượng thải vẫn rất đáng kể.",
  "zh": "发达国家的基数大，所以就算减了百分之八十，排放量还是很可观。",
  "goiY": [
   "基数 = con số gốc",
   "就算……还是…… = dù … vẫn …",
   "可观 = đáng kể"
  ],
  "giai": "基数 không dịch “cơ số” trong văn thường mà là “con số gốc, quy mô ban đầu”.",
  "py": "Fādá guójiā de jīshù dà, suǒyǐ jiùsuàn jiǎn le bǎifēnzhī bāshí, páifàngliàng háishi hěn kěguān."
 },
 {
  "vi": "Hội nghị Copenhagen đã khép lại, nhưng tranh cãi về việc “chia bánh” vẫn chưa dừng.",
  "zh": "哥本哈根会议落幕了，但是关于怎么分“蛋糕”的争吵还没有停止。",
  "goiY": [
   "落幕 = hạ màn, khép lại",
   "分蛋糕 = chia bánh (ẩn dụ chia lợi ích)",
   "争吵"
  ],
  "giai": "蛋糕 trong bài là ẩn dụ cho tổng lượng phát thải được phép — dịch giữ hình ảnh “chiếc bánh”.",
  "py": "Gēběnhāgēn huìyì luòmù le, dànshì guānyú zěnme fēn “dàngāo” de zhēngchǎo hái méiyǒu tíngzhǐ."
 },
 {
  "vi": "Quyền phát thải chính là quyền phát triển, nói cách khác, ai được thải nhiều hơn thì người đó có nhiều cơ hội phát triển hơn.",
  "zh": "排放权就是发展权，也就是说，谁能多排放，谁就有更多的发展机会。",
  "goiY": [
   "也就是说 = nói cách khác",
   "谁……谁…… = ai … người đó …"
  ],
  "giai": "也就是说 diễn lại ý trước theo cách cụ thể hơn.",
  "py": "Páifàngquán jiùshì fāzhǎnquán, yě jiùshì shuō, shuí néng duō páifàng, shuí jiù yǒu gèng duō de fāzhǎn jīhuì."
 },
 {
  "vi": "Trường học áp dụng chế độ giờ học linh hoạt, sinh viên có thể tự chọn thời gian lên lớp.",
  "zh": "学校实行弹性学制，学生可以自己选择上课时间。",
  "goiY": [
   "弹性 = linh hoạt (không phải “đàn tính”)",
   "实行 = áp dụng, thực hiện"
  ],
  "giai": "弹性学制 = chế độ học linh hoạt — 弹性 đọc tán.",
  "py": "Xuéxiào shíxíng tánxìng xuézhì, xuésheng kěyǐ zìjǐ xuǎnzé shàngkè shíjiān."
 },
 {
  "vi": "Chính sách tốt mà không triển khai đến nơi đến chốn thì cũng chỉ là lời nói suông.",
  "zh": "好的政策如果不落实到位，也只是一纸空文。",
  "goiY": [
   "落实到位 = thực hiện đến nơi đến chốn",
   "一纸空文 = văn bản suông (chỉ có trên giấy)"
  ],
  "giai": "落实 không dịch “lạc thực”; 到位 = đến nơi đến chốn.",
  "py": "Hǎo de zhèngcè rúguǒ bú luòshí dàowèi, yě zhǐshì yì zhǐ kōngwén."
 }
];

// ══════════════════════════════════════════
// LUYỆN VIẾT — 学以致用 · 八、妙笔生花 ·（一）环保产业新蓝海 → 写作题目：垃圾，放错位置的资源 (tr. PDF 129–130); khung câu dùng số liệu lấy từ 三、从句段到篇章 (tr. 123–124)
// ══════════════════════════════════════════
var writingData = {
 "kieu": "sgk",
 "capDo": "顶石中文 · cao cấp",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "soChu": 500,
 "de": "妙笔生花（一）环保产业新蓝海。经过30多年的发展，我国的环保产业已初具规模……有业内人士预计，未来一年，我国的垃圾分类市场将释放出200亿到300亿元产能，10年内，产业规模将达到2000亿到3000亿元。对我们来说，垃圾分类带来的不仅仅是碧水蓝天，还将带来丰厚的市场利润。目前，环保产业发展还有哪些短板？科技创新如何引领环保产业发展？环保产业、环保企业将何去何从？根据你们国家相关环保产业的发展现状以及发展趋势撰写文章。写作题目：垃圾，放错位置的资源",
 "prompt": "Viết · “Biển xanh” mới của ngành công nghiệp môi trường. Sách dẫn: sau hơn 30 năm, ngành môi trường Trung Quốc đã có quy mô; giới trong ngành dự đoán thị trường phân loại rác một năm tới tạo ra công suất 20–30 tỷ tệ, trong 10 năm quy mô ngành đạt 200–300 tỷ tệ; phân loại rác không chỉ đem lại “nước biếc trời xanh” mà còn cả lợi nhuận dồi dào. Câu hỏi gợi ý: ngành môi trường hiện còn những điểm yếu (短板) nào? Đổi mới khoa học công nghệ dẫn dắt ngành phát triển ra sao? Ngành và doanh nghiệp môi trường sẽ đi về đâu? <b>Hãy dựa vào hiện trạng và xu hướng của ngành môi trường ở nước em (Việt Nam) để viết bài.</b> Nhan đề: <b>垃圾，放错位置的资源</b> (Rác — tài nguyên đặt nhầm chỗ). Sách không quy định độ dài; web đặt khoảng <b>450–550 chữ Hán</b>. Số liệu về Việt Nam em dùng phải có nguồn, không chắc thì dùng 据报道 / 大约 / 超过, đừng bịa.",
 "dan": [
  {
   "hoi": "Mở bài: giải thích nhan đề — vì sao rác là “tài nguyên đặt nhầm chỗ”?",
   "goiY": "有人说，世界上没有真正的垃圾，只有放错了位置的资源。／ 简单一句话，垃圾是“废”是“宝”，取决于……"
  },
  {
   "hoi": "Hiện trạng ở Việt Nam: lượng rác bao nhiêu, đang xử lý thế nào? Hệ quả là gì?",
   "goiY": "据……统计，……每天产生的生活垃圾超过……吨，其中大部分……／ 也就是说，……"
  },
  {
   "hoi": "Ngành môi trường còn những điểm yếu (短板) nào?",
   "goiY": "首先，……有待进一步提高；其次，……以……居多；再次，……"
  },
  {
   "hoi": "Khoa học công nghệ giúp gì? Có ví dụ thật nào ở Việt Nam?",
   "goiY": "要补上这些短板，关键在于科技创新。近年来，……投入运行／ 这些例子说明，……"
  },
  {
   "hoi": "Xu hướng: chính sách mới, cơ hội cho doanh nghiệp, cần làm gì?",
   "goiY": "从发展趋势来看，……／ 环保产业有望迎来不可多得的……／ 不过，政策要真正落实，还需要……拿出真金白银"
  },
  {
   "hoi": "Kết bài: khẳng định lại quan điểm, gắn với mỗi người.",
   "goiY": "总而言之，……与每个人的生活休戚相关。只有把垃圾视为资源，……"
  }
 ],
 "tuNen": [
  "简单一句话",
  "也就是说",
  "进一步",
  "有待",
  "把……视为……",
  "取决于",
  "不可多得",
  "真金白银",
  "休戚相关",
  "落实",
  "保障",
  "排放",
  "能源",
  "稀缺",
  "弹性",
  "垃圾分类",
  "回收利用",
  "填埋",
  "焚烧发电",
  "短板",
  "产业规模",
  "碧水蓝天"
 ],
 "cauTruc": [
  {
   "ten": "Dẫn số liệu (có nguồn)",
   "nhan": "据……统计",
   "vd": "据数据统计，……／调查显示，……／……%的受访人群表示……",
   "khi": "Phần HIỆN TRẠNG. Khung câu lấy từ bảng 三、从句段到篇章 của sách (tr. 123–124). Luôn có nguồn hoặc từ rào đón (据报道, 大约, 超过)."
  },
  {
   "ten": "Rút ý từ số liệu",
   "nhan": "这些数据说明",
   "vd": "这些数据说明，……／数据表明，……／也就是说，……",
   "khi": "Ngay sau con số, đừng để số liệu “trơ trọi”: giải thích nó nói lên điều gì (ôn điểm 4 也就是说)."
  },
  {
   "ten": "Liệt kê điểm yếu theo trình tự",
   "nhan": "首先……其次……再次……最后",
   "vd": "首先，……；其次，……；再次，……；最后，……",
   "khi": "Phần 短板. Mỗi ý một câu chủ đề + một chi tiết; khung có trong bảng 分析 của sách."
  },
  {
   "ten": "Đánh giá chung / theo từng mặt",
   "nhan": "整体而言 · 就……而言",
   "vd": "整体而言，……；就回收技术而言，……",
   "khi": "Khi muốn khép một đoạn phân tích hoặc thu hẹp phạm vi nhận xét."
  },
  {
   "ten": "Nêu xu hướng",
   "nhan": "有……的倾向",
   "vd": "越来越多的企业有投资环保产业的倾向。",
   "khi": "Phần XU HƯỚNG — khung trong bảng 分析; kết hợp 有望 (điểm 5) để nói triển vọng."
  },
  {
   "ten": "Câu tổng kết",
   "nhan": "综上所述 · 由此可见",
   "vd": "综上所述，……／由此可见，……／简言之，……／说到底，……",
   "khi": "Kết bài — bảng 总结 của sách cho cả 简单一句话, 简言之, 说白了, 说到底, 一言以蔽之: chọn MỘT, đừng chồng nhiều cái."
  }
 ],
 "checklist": [
  "Mở bài có giải thích được nhan đề 垃圾，放错位置的资源 không?",
  "Có đủ ba ý sách hỏi: điểm yếu (短板) — vai trò khoa học công nghệ — xu hướng / ngành đi về đâu chưa?",
  "Có viết về NƯỚC EM (Việt Nam) với ví dụ cụ thể, số liệu có nguồn hoặc được rào đón (据报道, 大约, 超过) không?",
  "Đã dùng ít nhất 2 khung câu số liệu / phân tích của bảng 从句段到篇章 (据……统计, 数据表明, 整体而言, 有……的倾向…) chưa?",
  "Đã dùng ít nhất 4 điểm ngữ pháp / thành ngữ của bài (简单一句话, 也就是说, 进一步, 有待, 把……视为……, 取决于, 不可多得, 真金白银, 休戚相关) chưa?",
  "Độ dài khoảng 450–550 chữ Hán, kết bài không thêm ý mới?"
 ],
 "huongDan": {
  "tieuDe": "妙笔生花 · 环保产业新蓝海 — Viết bài nghị luận về một ngành nghề",
  "gioiThieu": "Đề này không phải văn kể chuyện mà là bài NGHỊ LUẬN – PHÂN TÍCH NGÀNH: phải có hiện trạng, có vấn đề, có giải pháp, có xu hướng. Sách đặt ba câu hỏi (短板？科技创新？何去何从？) — đó chính là bộ khung của bài. Kinh nghiệm của cô: học sinh hay viết thành bài “kêu gọi bảo vệ môi trường” chung chung, không có số liệu, không nói gì về ngành nghề. Hãy đi theo 5 bước dưới đây.",
  "buoc": [
   "<b>Bước 1 — Giải thích nhan đề ở mở bài.</b> 垃圾，放错位置的资源 là một nghịch lý; câu đầu hãy làm rõ: cùng một vật, đặt chỗ này là rác, đặt chỗ kia là nguyên liệu. Có thể chốt bằng <i>简单一句话，……取决于……</i> (điểm 2 và 8 của bài).",
   "<b>Bước 2 — Nêu hiện trạng bằng số liệu thật.</b> Tìm 1–2 con số về rác thải ở Việt Nam (lượng rác mỗi ngày, tỉ lệ chôn lấp). Dùng khung của sách: <i>据……统计</i>, <i>调查显示</i>, rồi ngay sau đó <i>也就是说 / 这些数据说明</i> để rút ý. Không chắc con số thì dùng <i>大约 / 超过 / 据报道</i>.",
   "<b>Bước 3 — Phân tích điểm yếu (短板) theo trình tự.</b> 2–3 điểm, đi bằng <i>首先……其次……再次……</i>: ý thức phân loại (<i>有待进一步提高</i>), quy mô ngành nhỏ lẻ (ôn <i>以……居多</i> — 顶石 Bài 4), thiếu cơ sở xử lý. Nói nhẹ nhàng, khách quan bằng <i>有待 / 有失</i> (điểm 5).",
   "<b>Bước 4 — Vai trò khoa học công nghệ và xu hướng.</b> Đưa ví dụ cụ thể (nhà máy điện rác, tái chế nhựa…), chốt <i>这些例子说明……</i>. Sau đó nói chính sách và cơ hội: <i>从发展趋势来看</i>, <i>有望迎来不可多得的机遇</i>, <i>有……的倾向</i>; nhắc điều kiện: <i>政策要真正落实，还需要……拿出真金白银</i>.",
   "<b>Bước 5 — Kết bài.</b> Một câu tổng kết của bảng 总结 (<i>总而言之 / 综上所述 / 说到底</i>), quay lại nhan đề (<i>把垃圾视为资源</i>) và gắn với từng người (<i>与每个人休戚相关</i>). Không thêm số liệu hay ý mới ở kết bài."
  ]
 },
 "model": {
  "zh": "有人说，世界上没有真正的垃圾，只有放错了位置的资源。一个塑料瓶扔进垃圾堆，是污染；放进回收箱，就成了原料。简单一句话，垃圾是“废”还是“宝”，取决于我们把它放在哪里。\n以越南为例，随着城市化的加快，生活垃圾的数量越来越可观。据报道，全国每天产生的生活垃圾已超过六万吨，其中大部分仍然以填埋的方式处理。也就是说，大量本可以回收利用的资源被白白埋进了土里，不仅占用了宝贵的土地，还会污染地下水，实在有失长远考虑。\n那么，越南环保产业的短板在哪里？首先，垃圾分类刚刚起步，居民的环保意识有待进一步提高；其次，回收行业以走街串巷收废品的个体户居多，规模小，技术落后；再次，处理设施严重不足，不少城市的垃圾场早已不堪重负。\n要补上这些短板，关键在于科技创新。近年来，河内朔山垃圾发电厂投入运行，每天能把几千吨垃圾变成电；还有一些企业利用新技术，把废塑料加工成建筑材料。这些例子说明，只要技术到位，垃圾完全可以变成能源和商品。\n从发展趋势来看，越南新的《环境保护法》要求居民从源头进行垃圾分类，并让生产企业承担回收责任。这样一来，环保产业有望迎来不可多得的发展机遇。不过，政策要真正落实，还需要政府拿出真金白银，企业加大投入，每个家庭也要从身边的小事做起。\n总而言之，环保产业与每个人的生活休戚相关。只有把垃圾视为资源，我们才能既守住碧水蓝天，又收获实实在在的利润。",
  "vn": "Có người nói: trên đời không có rác thật sự, chỉ có tài nguyên bị đặt nhầm chỗ. Một chai nhựa vứt vào đống rác là ô nhiễm; bỏ vào thùng tái chế thì thành nguyên liệu. Nói gọn một câu: rác là “phế liệu” hay “của quý”, tuỳ vào việc ta đặt nó ở đâu.\nLấy Việt Nam làm ví dụ, đô thị hoá càng nhanh thì lượng rác sinh hoạt càng lớn. Theo báo chí, mỗi ngày cả nước thải ra hơn sáu vạn tấn rác sinh hoạt, phần lớn vẫn xử lý bằng cách chôn lấp. Nói cách khác, một lượng lớn tài nguyên lẽ ra có thể tái chế đã bị chôn vô ích xuống đất, vừa chiếm đất đai quý giá, vừa có thể làm ô nhiễm nước ngầm — thật là thiếu tầm nhìn lâu dài.\nVậy điểm yếu của ngành môi trường Việt Nam nằm ở đâu? Trước hết, phân loại rác mới bắt đầu, ý thức môi trường của người dân còn cần nâng cao hơn nữa; thứ hai, ngành tái chế chủ yếu là những người đồng nát đi khắp hang cùng ngõ hẻm, quy mô nhỏ, công nghệ lạc hậu; thứ ba, cơ sở xử lý thiếu trầm trọng, nhiều bãi rác đô thị từ lâu đã quá tải.\nMuốn khắc phục những điểm yếu này, mấu chốt nằm ở đổi mới khoa học công nghệ. Mấy năm gần đây, nhà máy điện rác Sóc Sơn ở Hà Nội đi vào vận hành, mỗi ngày biến mấy nghìn tấn rác thành điện; một số doanh nghiệp dùng công nghệ mới chế biến nhựa phế thải thành vật liệu xây dựng. Những ví dụ này cho thấy: chỉ cần công nghệ đến nơi đến chốn, rác hoàn toàn có thể trở thành năng lượng và hàng hoá.\nXét về xu hướng phát triển, Luật Bảo vệ môi trường mới của Việt Nam yêu cầu người dân phân loại rác tại nguồn và buộc doanh nghiệp sản xuất chịu trách nhiệm thu hồi. Như vậy, ngành môi trường có triển vọng đón một cơ hội phát triển hiếm có. Tuy nhiên, muốn chính sách thật sự đi vào cuộc sống, nhà nước còn phải bỏ tiền thật ra, doanh nghiệp tăng đầu tư, và mỗi gia đình cũng phải bắt đầu từ những việc nhỏ quanh mình.\nTóm lại, ngành công nghiệp môi trường gắn bó mật thiết với cuộc sống của mỗi người. Chỉ khi coi rác là tài nguyên, chúng ta mới vừa giữ được nước biếc trời xanh, vừa thu về lợi nhuận thực sự.",
  "py": "Yǒurén shuō, shìjiè shàng méiyǒu zhēnzhèng de lājī, zhǐyǒu fàngcuò le wèizhì de zīyuán. Yí ge sùliàopíng rēngjìn lājīduī, shì wūrǎn; fàngjìn huíshōuxiāng, jiù chéng le yuánliào. Jiǎndān yí jù huà, lājī shì “fèi” háishi “bǎo”, qǔjué yú wǒmen bǎ tā fàngzài nǎlǐ. Yǐ Yuènán wéi lì, suízhe chéngshìhuà de jiākuài, shēnghuó lājī de shùliàng yuèláiyuè kěguān. Jù bàodào, quánguó měitiān chǎnshēng de shēnghuó lājī yǐ chāoguò liù wàn dūn, qízhōng dàbùfen réngrán yǐ tiánmái de fāngshì chǔlǐ. Yě jiùshì shuō, dàliàng běn kěyǐ huíshōu lìyòng de zīyuán bèi báibái mái jìn le tǔ lǐ, bùjǐn zhànyòng le bǎoguì de tǔdì, hái huì wūrǎn dìxiàshuǐ, shízai yǒushī chángyuǎn kǎolǜ. Nàme, Yuènán huánbǎo chǎnyè de duǎnbǎn zài nǎlǐ? Shǒuxiān, lājī fēnlèi gānggāng qǐbù, jūmín de huánbǎo yìshí yǒudài jìnyíbù tígāo; qícì, huíshōu hángyè yǐ zǒujiē-chuànxiàng shōu fèipǐn de gètǐhù jūduō, guīmó xiǎo, jìshù luòhòu; zàicì, chǔlǐ shèshī yánzhòng bùzú, bùshǎo chéngshì de lājīchǎng zǎoyǐ bùkān zhòngfù. Yào bǔshang zhèxiē duǎnbǎn, guānjiàn zàiyú kējì chuàngxīn. Jìnnián lái, Hénèi Shuòshān lājī fādiànchǎng tóurù yùnxíng, měitiān néng bǎ jǐqiān dūn lājī biànchéng diàn; hái yǒu yìxiē qǐyè lìyòng xīn jìshù, bǎ fèi sùliào jiāgōng chéng jiànzhù cáiliào. Zhèxiē lìzi shuōmíng, zhǐyào jìshù dàowèi, lājī wánquán kěyǐ biànchéng néngyuán hé shāngpǐn. Cóng fāzhǎn qūshì lái kàn, Yuènán xīn de «Huánjìng Bǎohù Fǎ» yāoqiú jūmín cóng yuántóu jìnxíng lājī fēnlèi, bìng ràng shēngchǎn qǐyè chéngdān huíshōu zérèn. Zhèyàng yìlái, huánbǎo chǎnyè yǒuwàng yínglái bùkě-duōdé de fāzhǎn jīyù. Búguò, zhèngcè yào zhēnzhèng luòshí, hái xūyào zhèngfǔ náchū zhēnjīn-báiyín, qǐyè jiādà tóurù, měi ge jiātíng yě yào cóng shēnbiān de xiǎoshì zuòqǐ. Zǒng'éryánzhī, huánbǎo chǎnyè yǔ měi ge rén de shēnghuó xiūqī-xiāngguān. Zhǐyǒu bǎ lājī shìwéi zīyuán, wǒmen cáinéng jì shǒuzhù bìshuǐ lántiān, yòu shōuhuò shíshí-zàizài de lìrùn."
 }
};

// ══════════════════════════════════════════
// LUYỆN NÓI — 课前思考 (tr. 89) + 学以致用 · 一、众说纷纭 ·（一）哥本哈根会议落幕 · 讨论1、讨论2 (tr. 122)
// ══════════════════════════════════════════
var speakingData = {
 "intro": "Phần nói gồm <b>3 câu 课前思考</b> (suy nghĩ trước bài, tr. 89) và <b>众说纷纭（一）哥本哈根会议落幕</b> của mục 学以致用 (tr. 122): một lãnh đạo doanh nghiệp lớn của Trung Quốc cho rằng các nước đang phát triển nên được “đối xử phân biệt” trong việc hạn chế phát thải; sách đặt 2 câu thảo luận. Bấm loa nghe câu hỏi, đọc gợi ý, rồi <b>tự ghi âm câu trả lời của mình trước</b>, nói 1–2 phút — đừng đọc theo câu mẫu. Cố gắng dùng: 简单一句话 · 也就是说 · 进一步 · 有失公允 · 把……视为…… · 有的是 · 取决于 · 休戚相关 · 真金白银.",
 "questions": [
  {
   "q_zh": "你了解碳排放吗？",
   "q_vn": "Em có hiểu về phát thải carbon không?",
   "hint": "Giải thích ngắn: carbon là gì, từ đâu ra (đốt than, dầu, xe cộ) → gây ra gì (温室效应) → ví dụ đời sống của em",
   "sample": "简单一句话，碳排放就是人类在生产和生活中排放二氧化碳等温室气体。烧煤发电、开车、甚至吃肉，都会产生碳排放。这些气体越来越多，温室效应就越来越明显，地球也就越来越热。我自己每天骑摩托车上学，其实也是碳排放的一部分。",
   "sample_vn": "Nói gọn một câu: phát thải carbon là việc con người thải ra CO₂ và các khí nhà kính khác trong sản xuất và sinh hoạt. Đốt than phát điện, lái xe, thậm chí ăn thịt đều tạo ra phát thải carbon. Các khí này càng nhiều, hiệu ứng nhà kính càng rõ, Trái Đất càng nóng lên. Bản thân em mỗi ngày đi xe máy đến trường, thật ra cũng là một phần của phát thải carbon.",
   "note": "Câu hỏi kiến thức — dùng 简单一句话 để định nghĩa, 温室效应 (từ 2, 33)."
  },
  {
   "q_zh": "全球气候变暖真的有那么大危害吗？人类对此是否反应过度了？",
   "q_vn": "Trái Đất nóng lên thật sự có tác hại lớn như vậy không? Loài người có đang phản ứng thái quá không?",
   "hint": "Nêu quan điểm → dẫn ý của 丁仲礼 (地球有的是更热的时候, 拯救的是人类自己) → ví dụ Việt Nam (nước biển dâng, đồng bằng sông Cửu Long nhiễm mặn) → kết luận",
   "sample": "我觉得危害确实很大，但我同意丁仲礼的看法：地球比现在热的时候有的是，地球自己不会毁灭，需要被拯救的是人类。以越南为例，海平面上升以后，湄公河三角洲的咸水入侵越来越严重，很多农民种不了水稻。所以我不认为人类反应过度了，反倒觉得行动还不够快。",
   "sample_vn": "Em thấy tác hại quả thật rất lớn, nhưng em đồng ý với ông Đinh Trọng Lễ: thời kỳ Trái Đất nóng hơn bây giờ thiếu gì, bản thân Trái Đất sẽ không bị huỷ diệt, thứ cần được cứu là loài người. Lấy Việt Nam làm ví dụ, nước biển dâng lên khiến xâm nhập mặn ở đồng bằng sông Cửu Long ngày càng nặng, nhiều nông dân không trồng lúa được nữa. Vì vậy em không cho rằng loài người phản ứng thái quá, ngược lại còn thấy hành động chưa đủ nhanh.",
   "note": "Dùng ……有的是 (điểm 7); ôn 反倒 (顶石 Bài 1). Câu hỏi mở — có thể chọn quan điểm ngược lại nếu có lý lẽ."
  },
  {
   "q_zh": "你认为全面禁止燃油车生产可行吗？",
   "q_vn": "Em cho rằng cấm hoàn toàn việc sản xuất xe chạy xăng dầu có khả thi không?",
   "hint": "可行 / 不可行 / 要看情况 → lý do (giá xe điện, trạm sạc, nguồn điện từ than) → 取决于…… → đề xuất lộ trình",
   "sample": "我觉得马上全面禁止不太可行。一则电动车的价格还比较高，二则很多地方充电桩不够。再说，如果电还是靠烧煤发出来的，减排效果也有限。能不能实现，取决于技术和基础设施的发展速度。比较现实的办法是先在大城市试点，再一步一步推广。",
   "sample_vn": "Em thấy cấm hoàn toàn ngay lập tức thì không khả thi lắm. Một là giá xe điện vẫn khá cao, hai là nhiều nơi thiếu trạm sạc. Hơn nữa, nếu điện vẫn dựa vào đốt than mà ra thì hiệu quả giảm phát thải cũng có hạn. Có làm được hay không phụ thuộc vào tốc độ phát triển của công nghệ và hạ tầng. Cách thực tế hơn là thí điểm ở các thành phố lớn trước, rồi mở rộng từng bước.",
   "note": "Dùng 取决于 (điểm 8); ôn 一则……二则…… (顶石 Bài 2)."
  },
  {
   "q_zh": "发达国家在发展中国家投资设厂增加就业是否与减少当地碳排放相矛盾？",
   "q_vn": "(Thảo luận 1) Nước phát triển đầu tư mở nhà máy ở nước đang phát triển để tăng việc làm — điều đó có mâu thuẫn với việc giảm phát thải carbon tại chỗ không?",
   "hint": "Thừa nhận mâu thuẫn bề ngoài (nhà máy → thải nhiều hơn) → 也就是说 “chuyển” phát thải sang nước nghèo → nhưng không nhất thiết mâu thuẫn nếu dùng công nghệ sạch → ví dụ FDI ở Việt Nam",
   "sample": "表面上看是矛盾的：工厂建在越南，排放也就算在了越南头上，也就是说，发达国家把一部分排放转移到了发展中国家。不过我认为二者不一定矛盾，关键在于投资方带来的是什么样的技术。如果外资工厂使用清洁能源和先进设备，既能增加就业，又能帮助当地进一步减排。",
   "sample_vn": "Nhìn bề ngoài thì là mâu thuẫn: nhà máy đặt ở Việt Nam thì lượng thải cũng tính lên đầu Việt Nam, nói cách khác, nước phát triển đã chuyển một phần phát thải sang nước đang phát triển. Nhưng em cho rằng hai việc không nhất thiết mâu thuẫn, mấu chốt nằm ở chỗ bên đầu tư mang đến công nghệ như thế nào. Nếu nhà máy vốn ngoại dùng năng lượng sạch và thiết bị tiên tiến, vừa tăng việc làm, vừa giúp địa phương giảm phát thải thêm nữa.",
   "note": "Dùng 也就是说, 进一步 (điểm 3, 4); ôn 关键在于 (顶石 Bài 2)."
  },
  {
   "q_zh": "在节能减排上，发达国家是否有义务帮助发展中国家？",
   "q_vn": "(Thảo luận 2) Trong việc tiết kiệm năng lượng, giảm phát thải, nước phát triển có nghĩa vụ giúp đỡ nước đang phát triển không?",
   "hint": "Có / không → lý do lịch sử (发达国家排放了几百年) → 把排放权视为发展权 → giúp bằng gì (vốn, công nghệ) → 真金白银 chứ không phải lời hứa",
   "sample": "我认为有义务。发达国家已经排放了一两百年，现在的二氧化碳大部分是它们排的。如果把排放权视为发展权，那么让发展中国家和它们承担一样的责任，就有失公允。帮助不能只是口头上的，而要拿出真金白银，比如提供资金、转让技术。",
   "sample_vn": "Em cho rằng có nghĩa vụ. Các nước phát triển đã thải suốt một hai trăm năm, phần lớn CO₂ hiện nay là do họ thải ra. Nếu coi quyền phát thải là quyền phát triển, thì bắt nước đang phát triển gánh trách nhiệm giống họ là thiếu công bằng. Giúp đỡ không thể chỉ ở đầu môi, mà phải bỏ tiền thật ra, ví dụ cấp vốn, chuyển giao công nghệ.",
   "note": "Dùng 把……视为……, 有失公允, 真金白银 — đúng lập luận của bài khoá."
  },
  {
   "q_zh": "这位企业负责人认为发展中国家在限制排放方面应该享受区别对待政策，你同意吗？",
   "q_vn": "Vị lãnh đạo doanh nghiệp này cho rằng nước đang phát triển nên được hưởng chính sách đối xử phân biệt trong hạn chế phát thải. Em có đồng ý không?",
   "hint": "Đồng ý một phần → lý do (人均排放, giai đoạn phát triển) → nhưng “区别对待” không có nghĩa là không làm gì → nước đang phát triển cũng phải có trách nhiệm → kết luận",
   "sample": "我基本同意。发展中国家的人均排放还很低，很多人连电都用不上，如果和欧盟实施同一标准，确实不公平。话又说回来，区别对待并不等于什么都不做。气候变化与每个国家休戚相关，发展中国家也应该在自己的能力范围内减排，比如发展太阳能、风能。",
   "sample_vn": "Em cơ bản đồng ý. Phát thải bình quân đầu người của các nước đang phát triển còn rất thấp, nhiều người còn chưa có điện dùng; nếu áp cùng một tiêu chuẩn với EU thì quả thật không công bằng. Nhưng nói đi cũng phải nói lại, đối xử phân biệt không có nghĩa là không làm gì cả. Biến đổi khí hậu gắn bó mật thiết với mọi quốc gia, các nước đang phát triển cũng nên giảm phát thải trong phạm vi khả năng của mình, ví dụ phát triển điện mặt trời, điện gió.",
   "note": "Câu hỏi dựa trên lời trích của sách. Dùng 休戚相关; ôn 话又说回来 (顶石 Bài 2), 人均 (từ 17)."
  }
 ]
};

var listenExamData = {
 "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Sách 顶石 không có file nghe nên máy đọc thay: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 7 (碳排放、气候变化)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "这次气候大会开了两个星期，结果怎么样？"
    },
    {
     "sp": "男",
     "zh": "吵了半天，各国还是没能就减排目标达成共识。"
    }
   ],
   "q": "关于这次气候大会，可以知道什么？",
   "qvn": "Về hội nghị khí hậu lần này, có thể biết điều gì?",
   "opts": [
    "会议只开了两天",
    "各国达成了共识",
    "各国在减排目标上没谈拢",
    "会议取消了"
   ],
   "ans": 2,
   "why": "没能就减排目标达成共识 = không thống nhất được mục tiêu giảm phát thải (没谈拢).",
   "words": [
    "就",
    "达成",
    "共识",
    "减排"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "你们公司今年的排放超标了吗？"
    },
    {
     "sp": "女",
     "zh": "超了一点儿，只好花钱从别的企业那儿买配额。"
    }
   ],
   "q": "女的公司是怎么解决排放超标问题的？",
   "qvn": "Công ty của người phụ nữ giải quyết chuyện thải vượt mức thế nào?",
   "opts": [
    "停产一个月",
    "购买别的企业的配额",
    "向政府申请补贴",
    "更换所有设备"
   ],
   "ans": 1,
   "why": "花钱从别的企业那儿买配额 → mua hạn ngạch của doanh nghiệp khác.",
   "words": [
    "排放",
    "配额"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "听说你搬到乡下去了？"
    },
    {
     "sp": "男",
     "zh": "是啊，远离城市的喧嚣，每天种种菜、看看书，别提多舒服了。"
    }
   ],
   "q": "男的现在的生活怎么样？",
   "qvn": "Cuộc sống hiện nay của người đàn ông thế nào?",
   "opts": [
    "很忙碌",
    "很安静舒服",
    "很孤独",
    "很不方便"
   ],
   "ans": 1,
   "why": "远离城市的喧嚣 + 别提多舒服了 → yên tĩnh, dễ chịu.",
   "words": [
    "喧嚣"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "这次出国交流的名额只有两个，你报名了吗？"
    },
    {
     "sp": "女",
     "zh": "当然报了，这么不可多得的机会，我可不想错过。"
    }
   ],
   "q": "女的怎么看这次出国交流？",
   "qvn": "Người phụ nữ nhìn nhận chuyến giao lưu nước ngoài này thế nào?",
   "opts": [
    "机会很多，无所谓",
    "是很难得的机会",
    "不想参加",
    "名额太多了"
   ],
   "ans": 1,
   "why": "不可多得的机会 = cơ hội hiếm có.",
   "words": [
    "不可多得"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "考研能不能成功，你觉得主要看什么？"
    },
    {
     "sp": "男",
     "zh": "我觉得取决于你每天能不能坚持复习，聪明不聪明倒是其次。"
    }
   ],
   "q": "男的认为考研成功主要取决于什么？",
   "qvn": "Người đàn ông cho rằng thi cao học thành công chủ yếu phụ thuộc vào gì?",
   "opts": [
    "是否聪明",
    "是否坚持复习",
    "家庭条件",
    "运气"
   ],
   "ans": 1,
   "why": "取决于你每天能不能坚持复习; 聪明不聪明倒是其次 = thông minh hay không chỉ là thứ yếu.",
   "words": [
    "取决于"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "政府说要支持新能源汽车，到底有什么实际行动？"
    },
    {
     "sp": "女",
     "zh": "买车直接补贴两万块，这可是真金白银啊。"
    }
   ],
   "q": "女的是什么意思？",
   "qvn": "Ý của người phụ nữ là gì?",
   "opts": [
    "政府只是说说而已",
    "政府真的拿出钱来支持了",
    "新能源汽车太贵了",
    "补贴还没有发"
   ],
   "ans": 1,
   "why": "这可是真金白银 = đây là tiền thật → nhà nước thực sự bỏ tiền ra hỗ trợ.",
   "words": [
    "能源",
    "真金白银"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói.",
 "items": [
  {
   "scene": "Bạn cùng lớp vừa xem xong cuộc phỏng vấn, hỏi em tóm tắt giúp ý chính.",
   "a": {
    "sp": "Bạn cùng lớp",
    "zh": "这个采访太长了，丁仲礼到底想说什么？",
    "vn": "Bài phỏng vấn dài quá, rốt cuộc ông Đinh Trọng Lễ muốn nói gì?"
   },
   "need": [
    "Dùng 简单一句话",
    "Nêu được ý cốt lõi"
   ],
   "sample": "简单一句话，他认为排放权就是发展权，分配排放权应该按人均来算，这样才公平。",
   "sampleVn": "Nói gọn một câu: ông ấy cho rằng quyền phát thải chính là quyền phát triển, phân chia quyền phát thải phải tính theo đầu người thì mới công bằng.",
   "tip": "简单一句话 đứng đầu, sau đó chỉ một ý chính, không kể lể.",
   "samplePy": "Jiǎndān yí jù huà, tā rènwéi páifàngquán jiùshì fāzhǎnquán, fēnpèi páifàngquán yīnggāi àn rénjūn lái suàn, zhèyàng cái gōngpíng."
  },
  {
   "scene": "Đồng nghiệp phàn nàn công ty bắt tắt điều hoà lúc 5 giờ chiều để tiết kiệm điện.",
   "a": {
    "sp": "Đồng nghiệp",
    "zh": "公司下午五点就关空调，说是节能减排，热死人了！",
    "vn": "Công ty 5 giờ chiều đã tắt điều hoà, bảo là tiết kiệm năng lượng giảm phát thải, nóng chết đi được!"
   },
   "need": [
    "Dùng 有失 / 有待 (nói nhẹ nhàng)",
    "Đề xuất cách khác"
   ],
   "sample": "节能减排是好事，不过一刀切地关空调未免有失考虑，具体的办法还有待改进，比如把温度调到二十六度。",
   "sampleVn": "Tiết kiệm năng lượng là việc tốt, nhưng tắt điều hoà một loạt thì khó tránh thiếu cân nhắc, cách làm cụ thể còn cần cải tiến, chẳng hạn để nhiệt độ 26 độ.",
   "tip": "有失 / 有待 giúp em phê bình mà vẫn lịch sự; ôn 未免 (顶石 Bài 1).",
   "samplePy": "Jiénéng jiǎnpái shì hǎoshì, búguò yìdāoqiē de guān kōngtiáo wèimiǎn yǒushī kǎolǜ, jùtǐ de bànfǎ hái yǒudài gǎijìn, bǐrú bǎ wēndù tiáo dào èrshí liù dù."
  },
  {
   "scene": "Em gái lo lắng vì không được chọn đi trại hè quốc tế.",
   "a": {
    "sp": "Em gái",
    "zh": "这次没选上，我以后再也没机会出国了！",
    "vn": "Lần này không được chọn, sau này em chẳng còn cơ hội ra nước ngoài nữa!"
   },
   "need": [
    "Dùng ……有的是",
    "Động viên em"
   ],
   "sample": "别这么想，以后出国的机会有的是，你先把外语学好，下次一定能选上。",
   "sampleVn": "Đừng nghĩ vậy, sau này cơ hội ra nước ngoài thiếu gì, em cứ học giỏi ngoại ngữ trước, lần sau nhất định được chọn.",
   "tip": "N + 有的是 — giọng khẩu ngữ, an ủi “không thiếu”.",
   "samplePy": "Bié zhème xiǎng, yǐhòu chūguó de jīhuì yǒudeshì, nǐ xiān bǎ wàiyǔ xuéhǎo, xià cì yídìng néng xuǎn shàng."
  },
  {
   "scene": "Trong buổi thảo luận, một bạn nói: “Biến đổi khí hậu là chuyện của các nhà khoa học, chẳng liên quan gì đến sinh viên chúng ta.”",
   "a": {
    "sp": "Bạn cùng nhóm",
    "zh": "气候变化是科学家的事，跟我们大学生没什么关系。",
    "vn": "Biến đổi khí hậu là việc của các nhà khoa học, chẳng liên quan mấy đến sinh viên chúng ta."
   },
   "need": [
    "Dùng 休戚相关",
    "Đưa một ví dụ trong đời sống"
   ],
   "sample": "我不同意，气候变化跟每个人的生活都休戚相关，比如夏天越来越热，电费越来越贵，这不都跟我们有关系吗？",
   "sampleVn": "Mình không đồng ý, biến đổi khí hậu gắn bó mật thiết với cuộc sống của mỗi người, ví dụ mùa hè ngày càng nóng, tiền điện ngày càng đắt — chẳng phải đều liên quan đến chúng ta sao?",
   "tip": "Phản bác lịch sự: 我不同意 + 休戚相关 + ví dụ + câu hỏi tu từ.",
   "samplePy": "Wǒ bù tóngyì, qìhòu biànhuà gēn měi ge rén de shēnghuó dōu xiūqī-xiāngguān, bǐrú xiàtiān yuèláiyuè rè, diànfèi yuèláiyuè guì, zhè bù dōu gēn wǒmen yǒu guānxi ma?"
  },
  {
   "scene": "Bạn em hỏi: có nên mua xe máy điện thay xe xăng không?",
   "a": {
    "sp": "Bạn",
    "zh": "我想把摩托车换成电动摩托车，你觉得划算吗？",
    "vn": "Mình muốn đổi xe máy xăng sang xe máy điện, cậu thấy có lời không?"
   },
   "need": [
    "Dùng 算账 (算一笔账)",
    "Dùng 取决于"
   ],
   "sample": "你可以先算一笔账：电费比油费便宜多了，不过划不划算还取决于你每天骑多远、充电方不方便。",
   "sampleVn": "Cậu cứ tính thử xem: tiền điện rẻ hơn tiền xăng nhiều, nhưng có lời hay không còn tuỳ mỗi ngày cậu đi bao xa, sạc điện có tiện không.",
   "tip": "算一笔账 (ly hợp) + 取决于 + hai câu hỏi lựa chọn.",
   "samplePy": "Nǐ kěyǐ xiān suàn yì bǐ zhàng: diànfèi bǐ yóufèi piányi duō le, búguò huá bu huásuàn hái qǔjué yú nǐ měitiān qí duō yuǎn, chōngdiàn fāng bu fāngbiàn."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài khoá là cuộc phỏng vấn truyền hình nên trộn khẩu ngữ (简单一句话, 有的是, 真金白银, 你算算账) với lời dẫn văn báo chí (举世瞩目, 就……达成协议, 历时, 硝烟四起). Học cách chọn từ theo hoàn cảnh nhé.",
 "items": [
  {
   "scene": "Em viết bản tin cho trang web của khoa.",
   "a": "双方就合作问题达成了共识。",
   "b": "两边把合作的事儿谈好了。",
   "better": "a",
   "why": "Bản tin dùng văn báo chí: 就……达成共识. Câu b là khẩu ngữ (事儿, 谈好了)."
  },
  {
   "scene": "Em nói với bạn thân rằng thời gian còn nhiều, không cần vội.",
   "a": "我们有的是时间，急什么！",
   "b": "我们的时间较为充裕，无须着急。",
   "better": "a",
   "why": "Nói với bạn thân dùng khẩu ngữ 有的是. Câu b giống thông báo hành chính."
  },
  {
   "scene": "Em viết bài luận tốt nghiệp, phê bình một chính sách.",
   "a": "该政策在实施过程中有失公允，有待完善。",
   "b": "这个政策不公平，做得太差了。",
   "better": "a",
   "why": "Bài luận cần giọng khách quan, uyển chuyển: 有失公允, 有待完善 (điểm 5). Câu b quá thẳng, cảm tính."
  },
  {
   "scene": "Em kể chuyện với mẹ rằng thưởng Tết năm nay được nhiều.",
   "a": "妈，今年年终奖发了两万，这可是真金白银啊！",
   "b": "母亲，本年度本人所获年终奖金为两万元。",
   "better": "a",
   "why": "Nói chuyện trong nhà dùng khẩu ngữ sinh động (这可是真金白银). Câu b cứng như báo cáo tài chính."
  },
  {
   "scene": "Em viết đoạn mở đầu bài báo về hội nghị khí hậu.",
   "a": "举世瞩目的气候大会今日开幕，来自近两百个国家的代表出席。",
   "b": "那个大家都特别关心的气候会今天开了，差不多两百个国家的人都来了。",
   "better": "a",
   "why": "Đoạn mở đầu tin tức (như lời dẫn của bài khoá) dùng 举世瞩目, 开幕, 出席. Câu b là lời kể miệng."
  },
  {
   "scene": "Trong lớp, thầy hỏi em tóm tắt ý chính của một đoạn văn — em trả lời miệng.",
   "a": "简单一句话，就是减排的实质是发展权的问题。",
   "b": "综上所述，减排之实质乃发展权之争。",
   "better": "a",
   "why": "Trả lời miệng trong lớp dùng 简单一句话 tự nhiên. Câu b quá văn ngôn (之, 乃), chỉ hợp văn viết rất trang trọng."
  }
 ]
};

var retellData = {
 "intro": "Kể lại nội dung bài khoá bằng lời của em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý, bấm ghi âm rồi nói liền một mạch khoảng 2–3 phút, dùng các từ gợi ý.",
 "outline": [
  {
   "step": "哥本哈根气候大会是一次什么样的会议？结果怎么样？",
   "cue": "2009年 · 举世瞩目 · 192个国家和地区 · 商定减排方案 · 历时近两周 · 硝烟四起 · 没能达成共识",
   "words": [
    "举世瞩目",
    "商定",
    "温室",
    "减排",
    "应对",
    "历时",
    "硝烟四起",
    "喧嚣",
    "尾声",
    "共识"
   ]
  },
  {
   "step": "各国到底在吵什么？实质是什么？",
   "cue": "尖锐激烈的争吵 · 还能排放多少二氧化碳 · 简单一句话 · 和能源、发展休戚相关 · 排放权 = 发展权",
   "words": [
    "尖锐",
    "争吵",
    "排放",
    "二氧化碳",
    "实质",
    "简单一句话",
    "休戚相关",
    "能源"
   ]
  },
  {
   "step": "排放权对普通国民意味着什么？丁仲礼理解的公平是什么？",
   "cue": "生活改善 · 国家发展 · 福利进一步增加 · 有没有工作 · 人与人之间大致相等的排放空间",
   "words": [
    "进一步",
    "公平"
   ]
  },
  {
   "step": "这个方案有什么问题？",
   "cue": "对发达国家设定减排标准 · 总量统统放在8000亿吨的盘子里 · 人均排放权是发展中国家的2.3倍 · 基数大 · 排放权成了稀缺、不可多得的商品 · 不够排就得买 · 真金白银",
   "words": [
    "设定",
    "统统",
    "人均",
    "基数",
    "限定",
    "稀缺",
    "不可多得",
    "配额",
    "真金白银"
   ]
  },
  {
   "step": "丁仲礼为什么说这个方案不公平？",
   "cue": "G8：27个发达国家取走44% · 11亿人 vs 余下55亿人分56% · 算算账：每年花一万亿 · 有失公允 · 把排放权视为发展权、基本人权 · 保障发展权利，落实千年发展计划",
   "words": [
    "余下",
    "算账",
    "公允",
    "视为",
    "保障",
    "落实"
   ]
  },
  {
   "step": "丁仲礼对未来怎么看？人类能不能拯救自己取决于什么？",
   "cue": "我很乐观 · 几亿年的气候演化 · 更热、二氧化碳浓度更高的时候有的是 · 不是拯救地球，是拯救人类自己 · 毁灭的是物种 · 取决于文化、文明 · 更具包容性、更有弹性",
   "words": [
    "效应",
    "演化",
    "拯救",
    "浓度",
    "有的是",
    "毁灭",
    "物种",
    "取决于",
    "包容",
    "弹性"
   ]
  }
 ],
 "checklist": [
  "Kể đủ 6 phần theo đúng trình tự cuộc phỏng vấn chưa (bối cảnh hội nghị → cãi nhau về gì → ý nghĩa với người dân → vấn đề của phương án → vì sao không công bằng → nhìn về tương lai)?",
  "Đã nêu rõ lập luận chính: quyền phát thải = quyền phát triển, công bằng = bình quân đầu người xấp xỉ nhau chưa?",
  "Có dùng được các số liệu then chốt (8000亿吨, 2.3倍, 4.8倍, 44% / 56%, 11亿 / 55亿) chính xác không?",
  "Có dùng được 简单一句话, 也就是说, 有失公允, 把……视为……, ……有的是, 取决于 không?",
  "Có dùng ít nhất 3 thành ngữ (举世瞩目, 硝烟四起, 休戚相关, 不可多得, 真金白银) không?",
  "Có kể bằng LỜI MÌNH, nói liền mạch, không đọc thuộc lòng không?"
 ]
};

// ══════════════════════════════════════════
// SGK · 趁热打铁 (tr. PDF 97–99) — sách KHÔNG có đáp án: đáp án tự giải, cô giáo duyệt
// ══════════════════════════════════════════
var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "选词填空（趁热打铁 一）",
  "vn": "Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "tu": [
   "喧嚣",
   "休戚相关",
   "尖锐",
   "不可多得",
   "实质",
   "落实"
  ],
  "cau": [
   {
    "s": "＿＿国家乡村振兴政策，让老百姓的生活幸福感倍增。",
    "dap": [
     "落实"
    ],
    "giai": "落实 + 政策 (词语搭配 của sách): đưa chính sách vào thực tế, nhờ vậy hạnh phúc của dân tăng lên."
   },
   {
    "s": "教育孩子的＿＿在于教育自己，以身作则是父母影响孩子的最有效的方法。",
    "dap": [
     "实质"
    ],
    "giai": "……的实质在于…… = thực chất của … nằm ở …; danh từ sau 的, trước 在于."
   },
   {
    "s": "这篇文章重点突出、条理分明、语言生动，是＿＿的佳作。",
    "dap": [
     "不可多得"
    ],
    "giai": "不可多得的佳作 = tác phẩm hay hiếm có — thành ngữ làm định ngữ, sắc thái khen."
   },
   {
    "s": "个人命运与国家命运是＿＿的，我们应该在实现个人抱负的同时，也为国家的发展贡献一份力量。",
    "dap": [
     "休戚相关"
    ],
    "giai": "A 与 B 是休戚相关的 = gắn bó mật thiết, chung vui buồn — khung câu giống bài khoá."
   },
   {
    "s": "辞职后远离城市的＿＿，来到遥远的山村，他感到无比轻松。",
    "dap": [
     "喧嚣"
    ],
    "giai": "远离城市的喧嚣 = tránh xa sự ồn ào của thành phố (đối lập với 山村, 轻松)."
   },
   {
    "s": "这位记者提出的问题十分＿＿，他一时间不知道该如何回答。",
    "dap": [
     "尖锐"
    ],
    "giai": "问题十分尖锐 = câu hỏi rất sắc bén, khó trả lời — khớp với vế sau 不知道该如何回答."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "单项选择（趁热打铁 二）",
  "vn": "Chọn một đáp án đúng. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "cau": [
   {
    "s": "经济全球化是当今世界发展的趋势，机遇与风险并存，机遇应该各国共享，风险也需要各国联手（　）。",
    "opts": [
     "负担",
     "对付",
     "应对",
     "应付"
    ],
    "ans": 2,
    "giai": "应对风险 = có biện pháp ứng phó rủi ro (词语搭配 của sách: 应对问题 / 挑战 / 风险). 应付 hay mang nghĩa “đối phó cho xong”; 对付 thiên về đối phó với kẻ địch, người khó chịu (khẩu ngữ); 负担 = gánh vác (chi phí, trách nhiệm), không đi với 风险 theo nghĩa “cùng ứng phó”."
   },
   {
    "s": "由于两国会谈未能取得任何进展，双方（　）下周日再举行新一轮会谈。",
    "opts": [
     "商量",
     "商定",
     "制定",
     "协商"
    ],
    "ans": 1,
    "giai": "Câu nêu KẾT QUẢ đã thống nhất (下周日再举行) → 商定. 商量 / 协商 chỉ quá trình bàn bạc, sau đó cần thêm 好 / 决定; 制定 = soạn ra (kế hoạch, luật), không dùng cho việc hai bên thoả thuận lịch họp."
   },
   {
    "s": "当地方冲突（　）为世界冲突，每个国家、每个人都不能幸免。",
    "opts": [
     "推演",
     "进化",
     "演算",
     "演化"
    ],
    "ans": 3,
    "giai": "演化为 = dần biến thành (biến đổi theo chiều hướng xấu vẫn dùng được). 进化 = tiến hoá (sinh vật, theo hướng tốt lên), không nói 冲突进化; 推演 = suy diễn; 演算 = tính toán (toán học)."
   },
   {
    "s": "唯有（　）顾客至上的理念，才能使服务的品质日渐提升，客户方能真正成为我们的永久支持者。",
    "opts": [
     "落实",
     "达成",
     "成为",
     "作为"
    ],
    "ans": 0,
    "giai": "落实 + 理念 / 政策 = đưa vào thực tế. 达成 đi với 共识 / 协议 / 目标; 成为 / 作为 không mang tân ngữ 理念 theo nghĩa “thực hiện”."
   },
   {
    "s": "地球是我们的家园，（　）地球就是（　）我们的未来。",
    "opts": [
     "拯救",
     "抢救",
     "挽救",
     "挽留"
    ],
    "ans": 0,
    "giai": "拯救地球 — đúng như bài khoá (人类拯救地球 / 拯救自己), đối tượng lớn, mang tính sống còn. 抢救 = cấp cứu (người bệnh, tài sản trong lúc khẩn cấp); 挽救 = cứu vãn một tình thế đang xấu đi (挽救生命 / 婚姻), ít đi với 地球; 挽留 = níu giữ người sắp đi."
   }
  ]
 },
 {
  "kieu": "gx",
  "de": "用所给的词语和句型回答问题（趁热打铁 三）",
  "vn": "Dùng từ ngữ và mẫu câu cho sẵn trả lời câu hỏi (dựa vào nội dung bài khoá). Sách không in đáp án — dưới đây là câu trả lời mẫu, em diễn đạt khác vẫn được nếu dùng đúng cấu trúc và đúng nội dung.",
  "cau": [
   {
    "s": "哥本哈根这次会议，各个国家在争吵什么？",
    "tu": "简单一句话",
    "dap": "简单一句话，各个国家争吵的就是今后自己还能排放多少二氧化碳，也就是还能使用多少能源。",
    "giai": "Ý của 丁仲礼 ở đầu cuộc phỏng vấn: cãi nhau về lượng CO₂ còn được thải = lượng năng lượng còn được dùng. 简单一句话 đứng đầu, tóm gọn ý chính."
   },
   {
    "s": "二氧化碳排放权对普通国民来讲意味着什么？",
    "tu": "进一步地",
    "dap": "对普通国民来讲，二氧化碳排放权意味着生活的改善和国家的发展，意味着自己的福利能不能进一步地增加，也意味着自己有没有工作。",
    "giai": "Đúng nội dung câu trả lời thứ ba của 丁仲礼; 进一步地 + 增加."
   },
   {
    "s": "丁仲礼如何看待二氧化碳的公平排放？",
    "tu": "把……视为……",
    "dap": "丁仲礼把排放权视为发展权，视为基本人权，所以他认为公平的排放应该是人与人之间有个大致相等的排放空间，而不是只按碳排放大国来分配。",
    "giai": "Nội dung đoạn “换句话说，我对公平的理解……”: coi quyền phát thải là quyền phát triển, quyền con người → công bằng = bình quân đầu người xấp xỉ nhau."
   },
   {
    "s": "人类是否能够拯救自己，最核心的问题是什么？",
    "tu": "取决于……",
    "dap": "人类是否能够拯救自己，最终取决于文化和文明，也就是在应对各种挑战的时候，能不能产生一种更具包容性、更有弹性的文明，或者让现有的文明得到很好的发展。",
    "giai": "Câu cuối bài khoá: 取决于文化、文明. Diễn lại ý “văn minh bao dung hơn, linh hoạt hơn”."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 四）：人类与自然",
  "vn": "Dùng các từ cho sẵn điền vào đoạn văn “Con người và tự nhiên”. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "tu": [
   "拯救",
   "落实",
   "排放",
   "共识",
   "毁灭",
   "实质",
   "休戚相关",
   "举世瞩目"
  ],
  "cau": [
   {
    "s": "人类与自然＿＿，气候变化是人类面临的全球性问题。目前公众基本上就环保问题达成了＿＿：全球变暖会对世界造成＿＿性的后果，要＿＿人类自身，减排势在必行。",
    "dap": [
     "休戚相关",
     "共识",
     "毁灭",
     "拯救"
    ],
    "giai": "① A 与 B 休戚相关: con người và tự nhiên gắn bó mật thiết. ② 就……达成了共识 (ôn điểm 1 就……+V). ③ 毁灭性的后果: hậu quả mang tính huỷ diệt. ④ 拯救人类自身 — đúng ý bài khoá “là chuyện loài người tự cứu mình”."
   },
   {
    "s": "在＿＿的第26届联合国气候变化大会上，中国提出：二氧化碳＿＿力争2030年前达到峰值，2060年实现碳中和。＿＿这样的计划，对于中国这个最大的发展中国家来说，绝非易事。国家气候战略中心战略规划部主任柴麒敏认为，碳达峰、碳中和立足于国家利益和人类共同利益的平衡，＿＿上是一个倒逼机制，跟高质量发展，特别是全面建设现代化强国的方向，完全是相符合的。",
    "dap": [
     "举世瞩目",
     "排放",
     "落实",
     "实质"
    ],
    "giai": "⑤ 举世瞩目的 + 大会 (định ngữ). ⑥ 二氧化碳排放 + 达到峰值: lượng phát thải CO₂ đạt đỉnh. ⑦ 落实 + 计划: thực hiện kế hoạch này không dễ. ⑧ 实质上 = về thực chất (词语搭配 của sách). Ghi chú của sách: 碳达峰 = lượng thải CO₂ đạt đỉnh rồi giảm dần; 碳中和 = trung hoà carbon, lượng thải được bù trừ (trồng rừng, tiết kiệm năng lượng) để đạt “phát thải ròng bằng 0”."
   }
  ]
 }
];

