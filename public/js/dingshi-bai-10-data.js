// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 10: 真的，你的隐私只值一分钱！ (Thật đấy, sự riêng tư của bạn chỉ đáng một xu!)
// 第4单元 科技篇 · 课文一 · Nguồn: 顶石中文 高级汉语综合教程 (tr. PDF 133–144; 学以致用 tr. 167–175: 话题一, 辩题一, 写作一)
// 45 từ mới (* = từ mở rộng) · 9 điểm 重点句型与词汇 + 14 成语 · 4 phần 趁热打铁
// Ôn xoáy ốc: ví dụ và bài tập lồng ngữ pháp 顶石 Bài 1–9 (按说, 反倒, 并非, 越发, 不妨, 话又说回来, 何苦, 可谓, 高枕无忧, 量力而行, 得不行, 由此可见, 白白, 说到底, 有的是, 取决于, 一V了之, 何必, 一时兴起, 举足轻重…)
// SINH bằng script từ bản soạn — sách không có đáp án: mọi đáp án là đáp án tự giải
// ══════════════════════════════════════════

var vocabData = [
 {
  "n": 1,
  "zh": "黑市",
  "py": "hēishì",
  "pos": "Danh từ",
  "vn": "chợ đen",
  "hv": "hắc thị",
  "em": "🕶️",
  "lesson": 1,
  "explain": [
   "Chợ đen — nơi mua bán lén lút, trái pháp luật (暗中进行非法买卖的市场). Trong bài: 从黑市购买的34.6万条个人信息 — thông tin cá nhân của hàng trăm nghìn người bị đem bán như một món hàng trên chợ đen.",
   "Hán Việt “hắc thị”, nhưng tiếng Việt chỉ nói “chợ đen”. Thường đi với 从 / 在 + 黑市 + động từ mua bán; danh từ phía sau: 黑市交易, 黑市价格. Đối lập: 正规渠道 (kênh chính thức)."
  ],
  "usage": "Hay gặp: 从黑市购买, 在黑市上出售, 黑市交易, 黑市价格. (từ mở rộng *)",
  "collo": [
   "从黑市购买",
   "黑市交易",
   "黑市价格",
   "流入黑市"
  ],
  "ex_zh": "展览的东西有点特别：从黑市购买的34.6万条个人信息，包括姓名、电话、住址、银行存款等内容。",
  "ex_py": "Zhǎnlǎn de dōngxi yǒudiǎn tèbié: cóng hēishì gòumǎi de 34.6 wàn tiáo gèrén xìnxī, bāokuò xìngmíng, diànhuà, zhùzhǐ, yínháng cúnkuǎn děng nèiróng.",
  "ex_vn": "Thứ được trưng bày khá đặc biệt: 346 nghìn dòng thông tin cá nhân mua từ chợ đen, gồm họ tên, số điện thoại, địa chỉ, tiền gửi ngân hàng…",
  "exList": [
   {
    "zh": "展览的东西有点特别：从黑市购买的34.6万条个人信息，包括姓名、电话、住址、银行存款等内容。",
    "vn": "Thứ được trưng bày khá đặc biệt: 346 nghìn dòng thông tin cá nhân mua từ chợ đen, gồm họ tên, số điện thoại, địa chỉ, tiền gửi ngân hàng…",
    "py": "Zhǎnlǎn de dōngxi yǒudiǎn tèbié: cóng hēishì gòumǎi de 34.6 wàn tiáo gèrén xìnxī, bāokuò xìngmíng, diànhuà, zhùzhǐ, yínháng cúnkuǎn děng nèiróng."
   },
   {
    "zh": "警方破获了一个专门在黑市上倒卖手机号码的团伙。",
    "vn": "Cảnh sát triệt phá một băng nhóm chuyên mua đi bán lại số điện thoại trên chợ đen.",
    "py": "Jǐngfāng pò huò le yí gè zhuānmén zài hēishì shàng dǎo mài shǒujī hàomǎ de tuánhuǒ."
   },
   {
    "zh": "演唱会的门票早就卖光了，黑市上的价格竟然翻了五倍。",
    "vn": "Vé buổi hòa nhạc bán hết từ lâu, giá ở chợ đen vậy mà tăng gấp năm lần.",
    "py": "Yǎnchànghuì de ménpiào zǎojiù màiguāng le, hēishì shàng de jiàgé jìngrán fān le wǔ bèi."
   }
  ],
  "colloFull": [
   {
    "zh": "从黑市购买",
    "vn": "mua từ chợ đen",
    "py": "Cóng hēishì gòumǎi"
   },
   {
    "zh": "黑市交易",
    "vn": "giao dịch chợ đen",
    "py": "Hēishì jiāoyì"
   },
   {
    "zh": "黑市价格",
    "vn": "giá chợ đen",
    "py": "Hēishì jiàgé"
   },
   {
    "zh": "流入黑市",
    "vn": "chảy ra chợ đen",
    "py": "Liú rù hēishì"
   },
   {
    "zh": "打击黑市",
    "vn": "trấn áp chợ đen",
    "py": "Dǎjī hēishì"
   }
  ],
  "patterns": [
   {
    "s": "在黑市上 + 买／卖／出售 + N",
    "m": "mua / bán … ở chợ đen"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Rất nhiều thông tin cá nhân sau khi bị rò rỉ thì bị đem ra chợ đen bán; nói gọn một câu: quyền riêng tư của chúng ta đang bị mua bán.",
    "answer": "很多个人信息泄露以后被拿到黑市上出售，简单一句话：我们的隐私正在被买卖。",
    "note": "Ôn 简单一句话 (顶石 Bài 7).",
    "pair": "简单一句话",
    "answerPy": "Hěn duō gèrén xìnxī xièlòu yǐhòu bèi nádào hēishì shàng chūshòu, jiǎndān yí jù huà: wǒmen de yǐnsī zhèngzài bèi mǎimai."
   },
   {
    "promptLang": "vi",
    "prompt": "Những kẻ bán thông tin trên chợ đen chẳng qua chỉ muốn kiếm tiền nhanh.",
    "answer": "在黑市上卖信息的人，无非是想快点儿赚钱。",
    "note": "Ôn 无非 = chẳng qua là (顶石 Bài 3).",
    "pair": "无非",
    "answerPy": "Zài hēishì shàng mài xìnxī de rén, wúfēi shì xiǎng kuài diǎnr zhuànqián."
   }
  ]
 },
 {
  "n": 2,
  "zh": "细化",
  "py": "xìhuà",
  "pos": "Động từ",
  "vn": "chi tiết hoá, cụ thể hoá",
  "hv": "tế hoá",
  "em": "🔍",
  "lesson": 1,
  "explain": [
   "Chia nhỏ (nhiệm vụ, mục tiêu…) ra cho cụ thể hơn ((对任务、目标等)进行分解，使更加具体). Ví dụ của sách: 管理工作要细化到各个岗位 — công tác quản lý phải chia nhỏ tới từng vị trí.",
   "Hậu tố 化 = “-hoá” (现代化, 简化). Trong bài, 一些信息细化到令人瞠目结舌的地步 — thông tin chi tiết đến mức đáng sợ. Hay đi với 到 + phạm vi / mức độ: 细化到每一天, 细化到个人. Văn viết, hay gặp trong văn bản công việc."
  ],
  "usage": "Hay gặp: 细化到……, 细化任务, 细化方案, 进一步细化. (từ mở rộng *)",
  "collo": [
   "细化到各个岗位",
   "进一步细化",
   "细化方案",
   "细化目标"
  ],
  "ex_zh": "一些信息细化到令人瞠目结舌的地步。",
  "ex_py": "Yìxiē xìnxī xìhuà dào lìng rén chēngmù-jiéshé de dìbù.",
  "ex_vn": "Có những thông tin chi tiết đến mức khiến người ta há hốc mồm.",
  "exList": [
   {
    "zh": "一些信息细化到令人瞠目结舌的地步。",
    "vn": "Có những thông tin chi tiết đến mức khiến người ta há hốc mồm.",
    "py": "Yìxiē xìnxī xìhuà dào lìng rén chēngmù-jiéshé de dìbù."
   },
   {
    "zh": "老师把复习计划细化到了每一天，大家照着做就行。",
    "vn": "Cô giáo đã chia kế hoạch ôn tập ra tới từng ngày, mọi người cứ theo đó mà làm.",
    "py": "Lǎoshī bǎ fùxí jìhuà xìhuà dào le měi yì tiān, dàjiā zhàozhe zuò jiù xíng."
   },
   {
    "zh": "这个目标太大了，我们得把它细化成几个小目标。",
    "vn": "Mục tiêu này lớn quá, chúng ta phải chia nó thành mấy mục tiêu nhỏ.",
    "py": "Zhège mùbiāo tài dà le, wǒmen děi bǎ tā xìhuà chéng jǐ gè xiǎo mùbiāo."
   }
  ],
  "colloFull": [
   {
    "zh": "细化到各个岗位",
    "vn": "chia nhỏ tới từng vị trí",
    "py": "Xìhuà dào gègè gǎngwèi"
   },
   {
    "zh": "进一步细化",
    "vn": "cụ thể hoá thêm một bước",
    "py": "Jìnyíbù xìhuà"
   },
   {
    "zh": "细化方案",
    "vn": "chi tiết hoá phương án",
    "py": "Xìhuà fāng'àn"
   },
   {
    "zh": "细化目标",
    "vn": "chia nhỏ mục tiêu",
    "py": "Xìhuà mùbiāo"
   },
   {
    "zh": "细化分工",
    "vn": "phân công cụ thể",
    "py": "Xìhuà fēngōng"
   }
  ],
  "patterns": [
   {
    "s": "把 + N + 细化到／细化成 + ……",
    "m": "chia nhỏ … tới / thành …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Muốn nâng cao hiệu quả thì chi bằng chia nhỏ nhiệm vụ tới từng người.",
    "answer": "要想提高效率，不妨把任务细化到每个人。",
    "note": "Ôn 不妨 = chi bằng, cứ thử (顶石 Bài 2).",
    "pair": "不妨",
    "answerPy": "Yào xiǎng tígāo xiàolǜ, bùfáng bǎ rènwu xìhuà dào měi gè rén."
   },
   {
    "promptLang": "vi",
    "prompt": "Phương án đã được cụ thể hoá thêm, như vậy mọi người biết rõ mình phải làm gì.",
    "answer": "方案已经进一步细化了，如此一来，大家都清楚自己该做什么。",
    "note": "Ôn 如此一来 (顶石 Bài 2), 进一步 (顶石 Bài 7).",
    "pair": "如此一来",
    "answerPy": "Fāng'àn yǐjīng jìnyíbù xìhuà le, rúcǐ yì lái, dàjiā dōu qīngchu zìjǐ gāi zuò shénme."
   }
  ]
 },
 {
  "n": 3,
  "zh": "地步",
  "py": "dìbù",
  "pos": "Danh từ",
  "vn": "nông nỗi, tình cảnh; mức độ",
  "hv": "địa bộ",
  "em": "📉",
  "lesson": 1,
  "explain": [
   "Hai nghĩa (sách): ① tình cảnh, hoàn cảnh — thường là xấu (处境；情况(多指不好的)): 落到这个地步 (đến nông nỗi này); ② mức độ đạt tới (达到的程度): 他兴奋得到了不能入睡的地步 (phấn khích đến mức không ngủ được).",
   "Gần như luôn đứng trong khung 到……的地步 / 到了……地步. Hán Việt “địa bộ” không dùng trong tiếng Việt — đừng dịch “địa bàn” hay “bước”. Dịch: “đến mức…”, “đến nông nỗi…”. Xem điểm ngữ pháp 1."
  ],
  "usage": "Hay gặp: 到……的地步, 落到这个地步, 到了无法……的地步.",
  "collo": [
   "到这个地步",
   "落到今天的地步",
   "到了不能入睡的地步",
   "发展到……的地步"
  ],
  "ex_zh": "一些信息细化到令人瞠目结舌的地步。",
  "ex_py": "Yìxiē xìnxī xìhuà dào lìng rén chēngmù-jiéshé de dìbù.",
  "ex_vn": "Có những thông tin chi tiết đến mức khiến người ta há hốc mồm.",
  "exList": [
   {
    "zh": "一些信息细化到令人瞠目结舌的地步。",
    "vn": "Có những thông tin chi tiết đến mức khiến người ta há hốc mồm.",
    "py": "Yìxiē xìnxī xìhuà dào lìng rén chēngmù-jiéshé de dìbù."
   },
   {
    "zh": "他忙到了连饭都顾不上吃的地步。",
    "vn": "Anh ấy bận đến mức chẳng kịp ăn cơm.",
    "py": "Tā mángdào le lián fàn dōu gù bu shàng chī de dìbù."
   },
   {
    "zh": "要不是一直拖着不看病，他的病也不会严重到这个地步。",
    "vn": "Nếu không cứ trì hoãn không đi khám thì bệnh của ông ấy đã không nặng đến mức này.",
    "py": "Yàobúshì yìzhí tuōzhe bú kànbìng, tā de bìng yě bú huì yánzhòng dào zhège dìbù."
   }
  ],
  "colloFull": [
   {
    "zh": "到这个地步",
    "vn": "đến nông nỗi này",
    "py": "Dào zhège dìbù"
   },
   {
    "zh": "落到今天的地步",
    "vn": "rơi vào tình cảnh hôm nay",
    "py": "Luòdào jīntiān de dìbù"
   },
   {
    "zh": "到了不能入睡的地步",
    "vn": "đến mức không ngủ được",
    "py": "Dào le bù néng rùshuì de dìbù"
   },
   {
    "zh": "发展到……的地步",
    "vn": "phát triển đến mức …",
    "py": "Fāzhǎn dào…… de dìbù"
   },
   {
    "zh": "到了无法收拾的地步",
    "vn": "đến mức không cứu vãn được",
    "py": "Dào le wúfǎ shōushi de dìbù"
   }
  ],
  "patterns": [
   {
    "s": "A + V／Adj + 到……的地步",
    "m": "A … đến mức …"
   },
   {
    "s": "落到 + 这个／今天的 + 地步",
    "m": "rơi vào tình cảnh …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lẽ ra một dự án nhỏ không đến mức lỗ nặng như vậy, vậy mà nó lại lỗ tới mức phải đóng cửa.",
    "answer": "按说一个小项目不至于亏得这么厉害，可它偏偏亏到了不得不关门的地步。",
    "note": "Ôn 按说, 偏偏 (顶石 Bài 1).",
    "pair": "按说",
    "answerPy": "Ànshuō yí gè xiǎo xiàngmù bú zhìyú kuī de zhème lìhai, kě tā piānpiān kuī dào le bùdébù guānmén de dìbù."
   },
   {
    "promptLang": "vi",
    "prompt": "Hai người đi đến tình cảnh hôm nay, xét cho cùng là do thiếu giao tiếp.",
    "answer": "两个人走到今天的地步，说到底是因为缺少沟通。",
    "note": "Ôn 说到底 (顶石 Bài 6).",
    "pair": "说到底",
    "answerPy": "Liǎng gè rén zǒudào jīntiān de dìbù, shuō dàodǐ shì yīnwèi quēshǎo gōutōng."
   }
  ]
 },
 {
  "n": 4,
  "zh": "彼岸",
  "py": "bǐ'àn",
  "pos": "Danh từ",
  "vn": "bờ bên kia",
  "hv": "bỉ ngạn",
  "em": "🌊",
  "lesson": 1,
  "explain": [
   "Bờ bên kia, phía bên kia (那一边；对岸). Trong bài: 大洋彼岸的老外 — người nước ngoài bên kia đại dương (ý nói người phương Tây).",
   "Văn viết, giàu hình ảnh. Tiếng Việt có “bỉ ngạn” (hoa bỉ ngạn, đáo bỉ ngạn) mang màu Phật giáo; trong tiếng Trung hiện đại 彼岸 thường chỉ bờ bên kia một con sông, eo biển, đại dương; nghĩa bóng: nơi mình hướng tới (到达成功的彼岸 = đến được bến bờ thành công)."
  ],
  "usage": "Hay gặp: 大洋彼岸, 海峡彼岸, 到达……的彼岸. (từ mở rộng *)",
  "collo": [
   "大洋彼岸",
   "河的彼岸",
   "到达成功的彼岸",
   "遥望彼岸"
  ],
  "ex_zh": "身在中国，我们常常听到一种声音：大洋彼岸的老外对于隐私太小气，连问个生日、年龄、工作都得小心翼翼。",
  "ex_py": "Shēn zài Zhōngguó, wǒmen chángcháng tīngdào yì zhǒng shēngyīn: dàyáng bǐ'àn de lǎowài duìyú yǐnsī tài xiǎoqì, lián wèn gè shēngrì, niánlíng, gōngzuò dōu děi xiǎoxīn-yìyì.",
  "ex_vn": "Ở Trung Quốc, ta thường nghe một luồng ý kiến: người nước ngoài bên kia đại dương quá “keo kiệt” chuyện riêng tư, đến hỏi ngày sinh, tuổi, công việc cũng phải dè dặt.",
  "exList": [
   {
    "zh": "身在中国，我们常常听到一种声音：大洋彼岸的老外对于隐私太小气，连问个生日、年龄、工作都得小心翼翼。",
    "vn": "Ở Trung Quốc, ta thường nghe một luồng ý kiến: người nước ngoài bên kia đại dương quá “keo kiệt” chuyện riêng tư, đến hỏi ngày sinh, tuổi, công việc cũng phải dè dặt.",
    "py": "Shēn zài Zhōngguó, wǒmen chángcháng tīngdào yì zhǒng shēngyīn: dàyáng bǐ'àn de lǎowài duìyú yǐnsī tài xiǎoqì, lián wèn gè shēngrì, niánlíng, gōngzuò dōu děi xiǎoxīn-yìyì."
   },
   {
    "zh": "有了视频通话，远在大洋彼岸的孩子每天都能和父母见面。",
    "vn": "Có gọi video rồi, đứa con ở tận bên kia đại dương ngày nào cũng gặp được bố mẹ.",
    "py": "Yǒu le shìpín tōnghuà, yuǎn zài dàyáng bǐ'àn de háizi měitiān dōu néng hé fùmǔ jiànmiàn."
   },
   {
    "zh": "只要坚持下去，总有一天能到达理想的彼岸。",
    "vn": "Chỉ cần kiên trì, sẽ có ngày đến được bến bờ lý tưởng.",
    "py": "Zhǐyào jiānchí xiàqu, zǒng yǒu yì tiān néng dàodá lǐxiǎng de bǐ'àn."
   }
  ],
  "colloFull": [
   {
    "zh": "大洋彼岸",
    "vn": "bên kia đại dương",
    "py": "Dàyáng bǐ'àn"
   },
   {
    "zh": "河的彼岸",
    "vn": "bờ bên kia sông",
    "py": "Hé de bǐ'àn"
   },
   {
    "zh": "到达成功的彼岸",
    "vn": "đến được bến bờ thành công",
    "py": "Dàodá chénggōng de bǐ'àn"
   },
   {
    "zh": "遥望彼岸",
    "vn": "nhìn sang bờ bên kia",
    "py": "Yáowàng bǐ'àn"
   },
   {
    "zh": "彼岸的朋友",
    "vn": "bạn bè bên kia bờ",
    "py": "Bǐ'àn de péngyou"
   }
  ],
  "patterns": [
   {
    "s": "大洋／海峡 + 彼岸",
    "m": "bên kia đại dương / eo biển"
   },
   {
    "s": "到达 + ……的彼岸",
    "m": "đến được bến bờ …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bạn bè bên kia đại dương ngược lại còn hiểu văn hoá Việt Nam hơn tôi.",
    "answer": "大洋彼岸的朋友反倒比我更了解越南文化。",
    "note": "Ôn 反倒 (顶石 Bài 1).",
    "pair": "反倒",
    "answerPy": "Dàyáng bǐ'àn de péngyou fǎndào bǐ wǒ gèng liǎojiě Yuènán wénhuà."
   },
   {
    "promptLang": "vi",
    "prompt": "Học ngoại ngữ không thể thành công trong một sớm một chiều; muốn đến được bến bờ ấy phải kiên trì.",
    "answer": "学外语不是一朝一夕的事，要想到达成功的彼岸，就得坚持下去。",
    "note": "Ôn 一朝一夕 (顶石 Bài 9).",
    "pair": "一朝一夕",
    "answerPy": "Xué wàiyǔ bú shì yì cháo yì xī de shì, yào xiǎng dàodá chénggōng de bǐ'àn, jiù děi jiānchí xiàqu."
   }
  ]
 },
 {
  "n": 5,
  "zh": "小气",
  "py": "xiǎoqì",
  "pos": "Tính từ",
  "vn": "keo kiệt, bủn xỉn; hẹp hòi",
  "hv": "tiểu khí",
  "em": "🤏",
  "lesson": 1,
  "explain": [
   "Không hào phóng, bủn xỉn (不大方，吝啬). Trái nghĩa: 大方. Bài khoá dùng cặp đối lập rất khéo: 老外对于隐私太小气 — người nước ngoài “keo kiệt” với chuyện riêng tư (không cho ai biết), còn 我们对隐私太大方了 — ta lại “hào phóng” quá mức.",
   "Khẩu ngữ. Nghĩa thứ hai: hẹp hòi, hay để bụng (他这个人很小气，一点玩笑都开不起). Đừng hiểu theo Hán Việt “tiểu khí” là “khí nhỏ”. Sách ghi xiǎoqì; khẩu ngữ phổ thông hay đọc nhẹ xiǎoqi."
  ],
  "usage": "Hay gặp: 太小气, 小气鬼 (đồ keo kiệt), 对……很小气.",
  "collo": [
   "对隐私太小气",
   "小气鬼",
   "花钱很小气",
   "不要这么小气"
  ],
  "ex_zh": "身在中国，我们常常听到一种声音：大洋彼岸的老外对于隐私太小气，连问个生日、年龄、工作都得小心翼翼。",
  "ex_py": "Shēn zài Zhōngguó, wǒmen chángcháng tīngdào yì zhǒng shēngyīn: dàyáng bǐ'àn de lǎowài duìyú yǐnsī tài xiǎoqì, lián wèn gè shēngrì, niánlíng, gōngzuò dōu děi xiǎoxīn-yìyì.",
  "ex_vn": "Ở Trung Quốc, ta thường nghe một luồng ý kiến: người nước ngoài bên kia đại dương quá “keo kiệt” chuyện riêng tư, đến hỏi ngày sinh, tuổi, công việc cũng phải dè dặt.",
  "exList": [
   {
    "zh": "身在中国，我们常常听到一种声音：大洋彼岸的老外对于隐私太小气，连问个生日、年龄、工作都得小心翼翼。",
    "vn": "Ở Trung Quốc, ta thường nghe một luồng ý kiến: người nước ngoài bên kia đại dương quá “keo kiệt” chuyện riêng tư, đến hỏi ngày sinh, tuổi, công việc cũng phải dè dặt.",
    "py": "Shēn zài Zhōngguó, wǒmen chángcháng tīngdào yì zhǒng shēngyīn: dàyáng bǐ'àn de lǎowài duìyú yǐnsī tài xiǎoqì, lián wèn gè shēngrì, niánlíng, gōngzuò dōu děi xiǎoxīn-yìyì."
   },
   {
    "zh": "他对自己很小气，对朋友却特别大方。",
    "vn": "Anh ấy rất bủn xỉn với bản thân, nhưng với bạn bè lại cực kỳ hào phóng.",
    "py": "Tā duì zìjǐ hěn xiǎoqì, duì péngyou què tèbié dàfang."
   },
   {
    "zh": "开个玩笑而已，你何必这么小气？",
    "vn": "Đùa một chút thôi mà, cậu cần gì phải hẹp hòi thế?",
    "py": "Kāi gè wánxiào éryǐ, nǐ hébì zhème xiǎoqì?"
   }
  ],
  "colloFull": [
   {
    "zh": "对隐私太小气",
    "vn": "quá giữ kẽ chuyện riêng tư",
    "py": "Duì yǐnsī tài xiǎoqì"
   },
   {
    "zh": "小气鬼",
    "vn": "đồ keo kiệt",
    "py": "Xiǎoqì guǐ"
   },
   {
    "zh": "花钱很小气",
    "vn": "tiêu tiền rất bủn xỉn",
    "py": "Huāqián hěn xiǎoqì"
   },
   {
    "zh": "不要这么小气",
    "vn": "đừng hẹp hòi thế",
    "py": "Búyào zhème xiǎoqì"
   },
   {
    "zh": "又小气又爱计较",
    "vn": "vừa keo kiệt vừa hay tính toán",
    "py": "Yòu xiǎoqì yòu ài jìjiào"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 小气／大方",
    "m": "keo kiệt / hào phóng với …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lẽ ra ông chủ kiếm được nhiều tiền như vậy thì không nên bủn xỉn đến thế, vậy mà tiền thưởng cuối năm chẳng có đồng nào.",
    "answer": "按说老板赚了那么多钱，不该那么小气，可年终奖一分都没有。",
    "note": "Ôn 按说 (顶石 Bài 1).",
    "pair": "按说",
    "answerPy": "Ànshuō lǎobǎn zhuàn le nàme duō qián, bù gāi nàme xiǎoqì, kě nián zhōng jiǎng yì fēn dōu méiyǒu."
   },
   {
    "promptLang": "vi",
    "prompt": "Chỉ là một cuốn sách cỏn con, cho bạn mượn có sao đâu, đừng keo kiệt như vậy.",
    "answer": "区区一本书，借给朋友又怎么了，别这么小气。",
    "note": "Ôn 区区 (顶石 Bài 8).",
    "pair": "区区",
    "answerPy": "Qūqu yì běn shū, jiègěi péngyou yòu zěnme le, bié zhème xiǎoqì."
   }
  ]
 },
 {
  "n": 6,
  "zh": "懒得",
  "py": "lǎnde",
  "pos": "Động từ",
  "vn": "lười, chẳng buồn (làm gì)",
  "hv": "lãn đắc",
  "em": "😪",
  "lesson": 1,
  "explain": [
   "Chán, không muốn (làm việc gì) (厌烦；不愿意(做某件事)). Ví dụ sách: 天太热，我懒得上街 — trời nóng quá, tôi chẳng buồn ra phố. Sau 懒得 luôn là một động từ / cụm động từ.",
   "Khẩu ngữ. 懒得 ≠ 懒 (lười, tính cách): 懒得 nói thái độ tại một thời điểm — không buồn làm. Khung nhấn mạnh: (连) V 都懒得 V (删都懒得删 = đến xoá cũng chẳng buồn xoá) — xem điểm ngữ pháp 2. Đọc lǎnde (得 thanh nhẹ)."
  ],
  "usage": "Hay gặp: 懒得 + V, 懒得理他, 懒得解释, 连……都懒得…….",
  "collo": [
   "懒得理他",
   "懒得解释",
   "懒得出门",
   "懒得做饭"
  ],
  "ex_zh": "打开邮箱，广告邮件是不是多到删都懒得删？",
  "ex_py": "Dǎkāi yóuxiāng, guǎnggào yóujiàn shì bu shì duō dào shān dōu lǎnde shān?",
  "ex_vn": "Mở hộp thư ra, chẳng phải thư quảng cáo nhiều đến mức xoá cũng chẳng buồn xoá sao?",
  "exList": [
   {
    "zh": "打开邮箱，广告邮件是不是多到删都懒得删？",
    "vn": "Mở hộp thư ra, chẳng phải thư quảng cáo nhiều đến mức xoá cũng chẳng buồn xoá sao?",
    "py": "Dǎkāi yóuxiāng, guǎnggào yóujiàn shì bu shì duō dào shān dōu lǎnde shān?"
   },
   {
    "zh": "周末我懒得做饭，干脆叫了外卖。",
    "vn": "Cuối tuần tôi lười nấu cơm, gọi luôn đồ ăn ngoài.",
    "py": "Zhōumò wǒ lǎnde zuòfàn, gāncuì jiào le wàimài."
   },
   {
    "zh": "这种谣言根本不值一驳，我懒得解释。",
    "vn": "Loại tin đồn này chẳng đáng để bác bỏ, tôi lười giải thích.",
    "py": "Zhè zhǒng yáoyán gēnběn bù zhí yì bó, wǒ lǎnde jiěshì."
   }
  ],
  "colloFull": [
   {
    "zh": "懒得理他",
    "vn": "chẳng buồn để ý đến hắn",
    "py": "Lǎnde lǐ tā"
   },
   {
    "zh": "懒得解释",
    "vn": "lười giải thích",
    "py": "Lǎnde jiěshì"
   },
   {
    "zh": "懒得出门",
    "vn": "chẳng buồn ra ngoài",
    "py": "Lǎnde chūmén"
   },
   {
    "zh": "懒得做饭",
    "vn": "lười nấu cơm",
    "py": "Lǎnde zuòfàn"
   },
   {
    "zh": "删都懒得删",
    "vn": "xoá cũng chẳng buồn xoá",
    "py": "Shān dōu lǎnde shān"
   }
  ],
  "patterns": [
   {
    "s": "懒得 + V",
    "m": "chẳng buồn làm …"
   },
   {
    "s": "（连）V 都懒得 V",
    "m": "đến … cũng chẳng buồn …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Khi ấy tôi bận đến mức chẳng buồn trả lời tin nhắn, chứ không phải không muốn để ý đến cậu.",
    "answer": "那时我忙得连短信都懒得回，并非不想理你。",
    "note": "Ôn 并非 (顶石 Bài 1).",
    "pair": "并非",
    "answerPy": "Nà shí wǒ máng de lián duǎnxìn dōu lǎnde huí, bìngfēi bù xiǎng lǐ nǐ."
   },
   {
    "promptLang": "vi",
    "prompt": "Trời nóng quá, tôi chẳng buồn ra ngoài; huống hồ hôm nay lại là cuối tuần.",
    "answer": "天太热了，我懒得出门，何况今天又是周末。",
    "note": "何况 = huống hồ (HSK 5).",
    "pair": "何况",
    "answerPy": "Tiān tài rè le, wǒ lǎnde chūmén, hékuàng jīntiān yòu shì zhōumò."
   }
  ]
 },
 {
  "n": 7,
  "zh": "骚扰",
  "py": "sāorǎo",
  "pos": "Động từ",
  "vn": "quấy rối, làm phiền",
  "hv": "tao nhiễu",
  "em": "📵",
  "lesson": 1,
  "explain": [
   "Làm cho không yên, quấy nhiễu (使不安宁；扰乱). Ví dụ sách: 骚扰电话 (cuộc gọi làm phiền), 短信骚扰 (tin nhắn quấy rối). Trong bài: 更不要说无数骚扰电话 — chưa kể vô số cuộc gọi rác.",
   "Vừa là động từ (骚扰别人), vừa làm định ngữ trước danh từ (骚扰电话 / 短信 / 软件). Sắc thái tiêu cực, cũng dùng trong 性骚扰 (quấy rối tình dục). Tiếng Việt quen gọi 骚扰电话 là “cuộc gọi rác”, “cuộc gọi làm phiền”."
  ],
  "usage": "Hay gặp: 骚扰电话, 骚扰短信, 受到骚扰, 拦截骚扰.",
  "collo": [
   "骚扰短信",
   "骚扰电话",
   "骚扰软件",
   "骚扰拦截"
  ],
  "ex_zh": "更不要说无数骚扰电话，一张口就能准确地报上你的姓氏。",
  "ex_py": "Gèng búyào shuō wúshù sāorǎo diànhuà, yì zhāng kǒu jiù néng zhǔnquè de bào shàng nǐ de xìngshì.",
  "ex_vn": "Chưa kể vô số cuộc gọi rác, vừa mở miệng đã gọi đúng họ của bạn.",
  "exList": [
   {
    "zh": "更不要说无数骚扰电话，一张口就能准确地报上你的姓氏。",
    "vn": "Chưa kể vô số cuộc gọi rác, vừa mở miệng đã gọi đúng họ của bạn.",
    "py": "Gèng búyào shuō wúshù sāorǎo diànhuà, yì zhāng kǒu jiù néng zhǔnquè de bào shàng nǐ de xìngshì."
   },
   {
    "zh": "随着各种平台软件不断的发展，骚扰短信的问题层出不穷。",
    "vn": "Cùng với sự phát triển không ngừng của đủ loại ứng dụng, nạn tin nhắn rác cứ liên tục xuất hiện.",
    "py": "Suízhe gèzhǒng píngtái ruǎnjiàn búduàn de fāzhǎn, sāorǎo duǎnxìn de wèntí céngchū-bùqióng."
   },
   {
    "zh": "许多人因为骚扰电话不断而不胜其烦。",
    "vn": "Nhiều người bị cuộc gọi rác làm phiền liên tục đến mức không chịu nổi.",
    "py": "Xǔduō rén yīnwèi sāorǎo diànhuà búduàn ér bú shèng qí fán."
   }
  ],
  "colloFull": [
   {
    "zh": "骚扰短信",
    "vn": "tin nhắn rác",
    "py": "Sāorǎo duǎnxìn"
   },
   {
    "zh": "骚扰电话",
    "vn": "cuộc gọi rác",
    "py": "Sāorǎo diànhuà"
   },
   {
    "zh": "骚扰软件",
    "vn": "phần mềm quấy rối",
    "py": "Sāorǎo ruǎnjiàn"
   },
   {
    "zh": "骚扰拦截",
    "vn": "chặn làm phiền",
    "py": "Sāorǎo lánjié"
   },
   {
    "zh": "受到骚扰",
    "vn": "bị quấy rối",
    "py": "Shòudào sāorǎo"
   }
  ],
  "patterns": [
   {
    "s": "骚扰 + 电话／短信／软件",
    "m": "cuộc gọi / tin nhắn / phần mềm làm phiền"
   },
   {
    "s": "受到 + ……的骚扰",
    "m": "bị … quấy rối"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lắp ứng dụng chặn rồi mà cuộc gọi rác vẫn cứ gọi đến, thật hết cách.",
    "answer": "装了拦截软件，骚扰电话偏偏还是打进来，真没办法。",
    "note": "Ôn 偏偏 (顶石 Bài 1).",
    "pair": "偏偏",
    "answerPy": "Zhuāng le lánjié ruǎnjiàn, sāorǎo diànhuà piānpiān háishi dǎjìn lái, zhēn méi bànfǎ."
   },
   {
    "promptLang": "vi",
    "prompt": "Cuộc gọi rác ngày càng nhiều, dẫn đến nhiều người không dám nghe số lạ.",
    "answer": "骚扰电话越来越多，以致很多人都不敢接陌生号码了。",
    "note": "Ôn 以致 (顶石 Bài 5).",
    "pair": "以致",
    "answerPy": "Sāorǎo diànhuà yuèláiyuè duō, yǐzhì hěn duō rén dōu bù gǎn jiē mòshēng hàomǎ le."
   }
  ]
 },
 {
  "n": 8,
  "zh": "报",
  "py": "bào",
  "pos": "Động từ",
  "vn": "báo, nói ra (tên, số…)",
  "hv": "báo",
  "em": "📢",
  "lesson": 1,
  "explain": [
   "Nói cho biết (告诉): 报姓名 (xưng tên), 报电话号码 (đọc số điện thoại), 报价 (báo giá). Trong bài: 一张口就能准确地报上你的姓氏 — vừa mở miệng đã đọc đúng họ của bạn.",
   "Động từ đơn âm, thường mang bổ ngữ: 报上 / 报出 (nói ra). Nghĩa khác của 报: 报名 (đăng ký), 报警 (báo cảnh sát), 报仇 (báo thù), danh từ 报 = báo chí (看报). Đừng nhầm 报 (báo cho biết) với 告 (cáo — tố cáo)."
  ],
  "usage": "Hay gặp: 报上姓名, 报出……, 报价, 报个数.",
  "collo": [
   "报上姓名",
   "报出你的地址",
   "报电话号码",
   "报价"
  ],
  "ex_zh": "更不要说无数骚扰电话，一张口就能准确地报上你的姓氏。",
  "ex_py": "Gèng búyào shuō wúshù sāorǎo diànhuà, yì zhāng kǒu jiù néng zhǔnquè de bào shàng nǐ de xìngshì.",
  "ex_vn": "Chưa kể vô số cuộc gọi rác, vừa mở miệng đã gọi đúng họ của bạn.",
  "exList": [
   {
    "zh": "更不要说无数骚扰电话，一张口就能准确地报上你的姓氏。",
    "vn": "Chưa kể vô số cuộc gọi rác, vừa mở miệng đã gọi đúng họ của bạn.",
    "py": "Gèng búyào shuō wúshù sāorǎo diànhuà, yì zhāng kǒu jiù néng zhǔnquè de bào shàng nǐ de xìngshì."
   },
   {
    "zh": "进门前请先向保安报上姓名和房间号。",
    "vn": "Trước khi vào xin xưng tên và số phòng với bảo vệ.",
    "py": "Jìn mén qián qǐng xiān xiàng bǎo ān bào shàng xìngmíng hé fángjiān hào."
   },
   {
    "zh": "快递员在电话里准确地报出了我的地址，我才放心开门。",
    "vn": "Anh giao hàng đọc chính xác địa chỉ của tôi qua điện thoại, tôi mới yên tâm mở cửa.",
    "py": "Kuàidìyuán zài diànhuà lǐ zhǔnquè de bào chū le wǒ de dìzhǐ, wǒ cái fàngxīn kāimén."
   }
  ],
  "colloFull": [
   {
    "zh": "报上姓名",
    "vn": "xưng tên",
    "py": "Bào shàng xìngmíng"
   },
   {
    "zh": "报出你的地址",
    "vn": "nói ra địa chỉ của bạn",
    "py": "Bào chū nǐ de dìzhǐ"
   },
   {
    "zh": "报电话号码",
    "vn": "đọc số điện thoại",
    "py": "Bào diànhuà hàomǎ"
   },
   {
    "zh": "报价",
    "vn": "báo giá",
    "py": "Bào jià"
   },
   {
    "zh": "报个数",
    "vn": "nói một con số",
    "py": "Bào gè shù"
   }
  ],
  "patterns": [
   {
    "s": "报上／报出 + 姓名／地址／号码",
    "m": "nói ra tên / địa chỉ / số"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người lạ vừa gọi điện đã đọc đúng tên tôi, xem ra thông tin của tôi bị lộ từ lâu rồi.",
    "answer": "陌生人一打电话就报出了我的名字，看来我的信息早就泄露了。",
    "note": "看来 = xem ra (HSK 4).",
    "pair": "看来",
    "answerPy": "Mòshēngrén yì dǎdiànhuà jiù bào chū le wǒ de míngzi, kànlái wǒ de xìnxī zǎojiù xièlòu le."
   },
   {
    "promptLang": "vi",
    "prompt": "Xin mọi người lần lượt xưng tên; ai không đến thì chi bằng nhắn tin trong nhóm.",
    "answer": "请大家依次报上姓名，没来的人不妨在群里发个消息。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨",
    "answerPy": "Qǐng dàjiā yī cì bào shàng xìngmíng, méi lái de rén bùfáng zài qún lǐ fā gè xiāoxi."
   }
  ]
 },
 {
  "n": 9,
  "zh": "社交",
  "py": "shèjiāo",
  "pos": "Danh từ",
  "vn": "giao tiếp xã hội, giao thiệp",
  "hv": "xã giao",
  "em": "💬",
  "lesson": 1,
  "explain": [
   "Sự giao tiếp, qua lại giữa người với người trong xã hội (指社会上人与人的交际往来). Ví dụ sách: 社交活动 (hoạt động giao lưu), 社交场合 (chốn giao tế). Trong bài: 社交软件 — ứng dụng mạng xã hội (WeChat, Zalo…).",
   "BẪY Hán Việt: tiếng Việt “xã giao” thường mang nghĩa “lịch sự xã giao, hời hợt” (chào hỏi xã giao). 社交 trung tính, chỉ chung việc giao tiếp xã hội. 社交软件 / 社交媒体 = mạng xã hội; 社交能力 = kỹ năng giao tiếp; 社交恐惧 / 社恐 = sợ giao tiếp."
  ],
  "usage": "Hay gặp: 社交软件, 社交媒体, 社交平台, 社交活动, 社交场合.",
  "collo": [
   "社交软件",
   "社交活动",
   "社交场合",
   "社交媒体"
  ],
  "ex_zh": "外卖网站、网购平台、社交软件……到处都是防不胜防的漏洞。",
  "ex_py": "Wàimài wǎngzhàn, wǎnggòu píngtái, shèjiāo ruǎnjiàn…… dàochù dōu shì fángbùshèngfáng de lòudòng.",
  "ex_vn": "Trang đặt đồ ăn, sàn mua sắm, ứng dụng mạng xã hội… đâu đâu cũng là lỗ hổng không sao phòng hết.",
  "exList": [
   {
    "zh": "外卖网站、网购平台、社交软件……到处都是防不胜防的漏洞。",
    "vn": "Trang đặt đồ ăn, sàn mua sắm, ứng dụng mạng xã hội… đâu đâu cũng là lỗ hổng không sao phòng hết.",
    "py": "Wàimài wǎngzhàn, wǎnggòu píngtái, shèjiāo ruǎnjiàn…… dàochù dōu shì fángbùshèngfáng de lòudòng."
   },
   {
    "zh": "他性格内向，很少参加社交活动。",
    "vn": "Anh ấy hướng nội, rất ít khi tham gia các hoạt động giao lưu.",
    "py": "Tā xìnggé nèixiàng, hěn shǎo cānjiā shèjiāo huódòng."
   },
   {
    "zh": "在正式的社交场合，穿着打扮要得体。",
    "vn": "Ở chốn giao tế trang trọng, ăn mặc phải phù hợp.",
    "py": "Zài zhèngshì de shèjiāo chǎnghé, chuānzhe dǎban yào de tǐ."
   }
  ],
  "colloFull": [
   {
    "zh": "社交软件",
    "vn": "ứng dụng mạng xã hội",
    "py": "Shèjiāo ruǎnjiàn"
   },
   {
    "zh": "社交活动",
    "vn": "hoạt động giao lưu",
    "py": "Shèjiāo huódòng"
   },
   {
    "zh": "社交场合",
    "vn": "chốn giao tế",
    "py": "Shèjiāo chǎnghé"
   },
   {
    "zh": "社交媒体",
    "vn": "mạng xã hội",
    "py": "Shèjiāo méitǐ"
   },
   {
    "zh": "社交能力",
    "vn": "kỹ năng giao tiếp",
    "py": "Shèjiāo nénglì"
   }
  ],
  "patterns": [
   {
    "s": "社交 + 软件／平台／媒体／场合",
    "m": "ứng dụng / nền tảng / phương tiện / chốn … xã hội"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người đăng cả ảnh căn cước lên mạng xã hội, thật là bất cẩn đến mức khó tin.",
    "answer": "有人把身份证照片也发到社交平台上，真是粗心到了令人难以相信的地步。",
    "note": "Ôn khung 到……的地步 (điểm 1 bài này).",
    "pair": "到……的地步",
    "answerPy": "Yǒurén bǎ shēnfènzhèng zhàopiàn yě fādào shèjiāo píngtái shàng, zhēnshì cūxīn dào le lìng rén nányǐ xiāngxìn de dìbù."
   },
   {
    "promptLang": "vi",
    "prompt": "Mạng xã hội vừa giúp ta kết bạn, vừa có thể làm lộ thông tin; không thể đánh đồng tiện lợi với an toàn.",
    "answer": "社交软件能帮我们交朋友，也可能泄露信息，不能把方便与安全划等号。",
    "note": "Ôn 把A与B划等号 (顶石 Bài 6).",
    "pair": "把A与B划等号",
    "answerPy": "Shèjiāo ruǎnjiàn néng bāng wǒmen jiāo péngyou, yě kěnéng xièlòu xìnxī, bù néng bǎ fāngbiàn yǔ ānquán huà děng hào."
   }
  ]
 },
 {
  "n": 10,
  "zh": "漏洞",
  "py": "lòudòng",
  "pos": "Danh từ",
  "vn": "lỗ hổng, kẽ hở",
  "hv": "lậu động",
  "em": "🕳️",
  "lesson": 1,
  "explain": [
   "Điểm yếu, khiếm khuyết của một hệ thống khiến nó có nguy cơ mất an toàn, bị tấn công (指一个系统的弱点或缺陷，使其存在安全风险和被攻击的可能). Ví dụ sách: 系统漏洞, 安全漏洞.",
   "Nghĩa gốc: lỗ thủng làm rò rỉ (漏 = rò, 洞 = lỗ). Nghĩa mở rộng: kẽ hở trong luật lệ, lời nói, quản lý: 法律漏洞, 管理漏洞, 他的话漏洞百出 (lời hắn đầy sơ hở). Động từ đi kèm: 存在 / 出现 / 发现 / 堵住 / 修补 + 漏洞."
  ],
  "usage": "Hay gặp: 系统漏洞, 安全漏洞, 堵住漏洞, 修补漏洞, 漏洞百出.",
  "collo": [
   "系统漏洞",
   "安全漏洞",
   "堵住漏洞",
   "修补漏洞"
  ],
  "ex_zh": "外卖网站、网购平台、社交软件……到处都是防不胜防的漏洞，单凭一己之力，永远不可能堵得上。",
  "ex_py": "Wàimài wǎngzhàn, wǎnggòu píngtái, shèjiāo ruǎnjiàn…… dàochù dōu shì fángbùshèngfáng de lòudòng, dān píng yījǐ zhī lì, yǒngyuǎn bù kěnéng dǔ de shàng.",
  "ex_vn": "Trang đặt đồ ăn, sàn mua sắm, ứng dụng mạng xã hội… đâu đâu cũng là lỗ hổng không sao phòng hết, chỉ dựa vào sức một người thì mãi mãi không thể bịt nổi.",
  "exList": [
   {
    "zh": "外卖网站、网购平台、社交软件……到处都是防不胜防的漏洞，单凭一己之力，永远不可能堵得上。",
    "vn": "Trang đặt đồ ăn, sàn mua sắm, ứng dụng mạng xã hội… đâu đâu cũng là lỗ hổng không sao phòng hết, chỉ dựa vào sức một người thì mãi mãi không thể bịt nổi.",
    "py": "Wàimài wǎngzhàn, wǎnggòu píngtái, shèjiāo ruǎnjiàn…… dàochù dōu shì fángbùshèngfáng de lòudòng, dān píng yījǐ zhī lì, yǒngyuǎn bù kěnéng dǔ de shàng."
   },
   {
    "zh": "工程师连夜修补了系统漏洞，避免了更大的损失。",
    "vn": "Kỹ sư vá lỗ hổng hệ thống suốt đêm, tránh được tổn thất lớn hơn.",
    "py": "Gōngchéngshī liányè xiū bǔ le xìtǒng lòudòng, bìmiǎn le gèng dà de sǔnshī."
   },
   {
    "zh": "他的说法漏洞百出，谁都听得出来是在撒谎。",
    "vn": "Lời anh ta đầy sơ hở, ai nghe cũng biết là đang nói dối.",
    "py": "Tā de shuōfǎ lòudòng bǎi chū, shuí dōu tīng déchū lái shì zài sāhuǎng."
   }
  ],
  "colloFull": [
   {
    "zh": "系统漏洞",
    "vn": "lỗ hổng hệ thống",
    "py": "Xìtǒng lòudòng"
   },
   {
    "zh": "安全漏洞",
    "vn": "lỗ hổng bảo mật",
    "py": "Ānquán lòudòng"
   },
   {
    "zh": "堵住漏洞",
    "vn": "bịt lỗ hổng",
    "py": "Dǔ zhù lòudòng"
   },
   {
    "zh": "修补漏洞",
    "vn": "vá lỗ hổng",
    "py": "Xiū bǔ lòudòng"
   },
   {
    "zh": "漏洞百出",
    "vn": "đầy sơ hở",
    "py": "Lòudòng bǎi chū"
   }
  ],
  "patterns": [
   {
    "s": "堵住／修补／发现 + 漏洞",
    "m": "bịt / vá / phát hiện lỗ hổng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Kẻ lừa đảo chuyên lợi dụng kẽ hở của hệ thống, cho nên phải vá lỗ hổng trước tiên.",
    "answer": "骗子专门钻系统的空子，所以当务之急是修补漏洞。",
    "note": "Ôn 钻……的空子, 当务之急 (顶石 Bài 3).",
    "pair": "钻……的空子",
    "answerPy": "Piànzi zhuānmén zuàn xìtǒng de kòng zi, suǒyǐ dāngwùzhījí shì xiū bǔ lòudòng."
   },
   {
    "promptLang": "vi",
    "prompt": "Hệ thống có lỗ hổng bảo mật thì chẳng khác nào tạo cơ hội cho kẻ xấu lợi dụng.",
    "answer": "系统存在安全漏洞，无异于给坏人以可乘之机。",
    "note": "Ôn 给……以, 可乘之机 (顶石 Bài 3); 无异于 (điểm 4).",
    "pair": "可乘之机",
    "answerPy": "Xìtǒng cúnzài ānquán lòudòng, wúyìyú gěi huàirén yǐ kě chéng zhī jī."
   }
  ]
 },
 {
  "n": 11,
  "zh": "一己",
  "py": "yījǐ",
  "pos": "Danh từ",
  "vn": "bản thân, một mình mình",
  "hv": "nhất kỷ",
  "em": "🙋",
  "lesson": 1,
  "explain": [
   "Tự thân, cá nhân (自身，个人). 一己之力 = sức lực nhỏ bé của một cá nhân (个人微薄的力量). Trong bài: 单凭一己之力，永远不可能堵得上 — chỉ dựa vào sức một người thì không bao giờ bịt nổi.",
   "Văn viết, gần như chỉ dùng trong các cụm cố định 一己之 + N: 一己之力 (sức một người), 一己之见 (ý kiến riêng, nói khiêm tốn), 一己之私 / 一己之利 (lợi ích riêng, mang ý chê). Không nói 我的一己."
  ],
  "usage": "Hay gặp: 一己之力, 一己之见, 一己之私, 一己之利. (từ mở rộng *)",
  "collo": [
   "一己之力",
   "一己之见",
   "一己之私",
   "一己之利"
  ],
  "ex_zh": "单凭一己之力，永远不可能堵得上。",
  "ex_py": "Dān píng yījǐ zhī lì, yǒngyuǎn bù kěnéng dǔ de shàng.",
  "ex_vn": "Chỉ dựa vào sức một người thì mãi mãi không thể bịt nổi.",
  "exList": [
   {
    "zh": "单凭一己之力，永远不可能堵得上。",
    "vn": "Chỉ dựa vào sức một người thì mãi mãi không thể bịt nổi.",
    "py": "Dān píng yījǐ zhī lì, yǒngyuǎn bù kěnéng dǔ de shàng."
   },
   {
    "zh": "以上只是我的一己之见，欢迎大家批评指正。",
    "vn": "Trên đây chỉ là ý kiến riêng của tôi, rất mong mọi người góp ý sửa chữa.",
    "py": "Yǐshàng zhǐshì wǒ de yījǐ zhī jiàn, huānyíng dàjiā pīpíng zhǐ zhèng."
   },
   {
    "zh": "你怎么能为了一己之利而损害大家的利益呢？",
    "vn": "Sao anh có thể vì lợi ích riêng mà làm tổn hại lợi ích của mọi người?",
    "py": "Nǐ zěnme néng wèile yījǐ zhī lì ér sǔnhài dàjiā de lìyì ne?"
   }
  ],
  "colloFull": [
   {
    "zh": "一己之力",
    "vn": "sức một người",
    "py": "Yījǐ zhī lì"
   },
   {
    "zh": "一己之见",
    "vn": "ý kiến riêng (khiêm tốn)",
    "py": "Yījǐ zhī jiàn"
   },
   {
    "zh": "一己之私",
    "vn": "cái tư lợi riêng",
    "py": "Yījǐ zhī sī"
   },
   {
    "zh": "一己之利",
    "vn": "lợi ích riêng",
    "py": "Yījǐ zhī lì"
   },
   {
    "zh": "凭一己之力",
    "vn": "dựa vào sức một mình",
    "py": "Píng yījǐ zhī lì"
   }
  ],
  "patterns": [
   {
    "s": "凭／靠 + 一己之力",
    "m": "dựa vào sức một mình"
   },
   {
    "s": "为了一己之私／利",
    "m": "vì cái lợi riêng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bảo vệ môi trường không phải việc một người làm nổi, mà là trách nhiệm của mỗi người.",
    "answer": "保护环境并非凭一己之力就能做到，而是每个人的责任。",
    "note": "Ôn 并非……而是…… (顶石 Bài 1).",
    "pair": "并非",
    "answerPy": "Bǎohù huánjìng bìngfēi píng yījǐ zhī lì jiù néng zuòdào, érshì měi gè rén de zérèn."
   },
   {
    "promptLang": "vi",
    "prompt": "Chỉ dựa vào sức một mình mà muốn đổi ngành trong một năm thì nói dễ hơn làm.",
    "answer": "单凭一己之力在一年之内转行，谈何容易。",
    "note": "Ôn 谈何容易 (顶石 Bài 9).",
    "pair": "谈何容易",
    "answerPy": "Dān píng yījǐ zhī lì zài yì nián zhīnèi zhuǎn xíng, tán hé róngyì."
   }
  ]
 },
 {
  "n": 12,
  "zh": "让渡",
  "py": "ràngdù",
  "pos": "Động từ",
  "vn": "nhượng lại, chuyển nhượng",
  "hv": "nhượng độ",
  "em": "🤝",
  "lesson": 1,
  "explain": [
   "Nhường ra, chuyển nhượng (让出、转让). Ví dụ sách: 让渡权利 (nhượng quyền), 让渡隐私 (nhượng lại quyền riêng tư). Trong bài: 很多人为了便利，部分地让渡了自己的隐私权 — vì tiện lợi, nhiều người đã nhượng đi một phần quyền riêng tư.",
   "Văn viết, sắc thái pháp lý – kinh tế; tân ngữ là quyền, lợi ích, tài nguyên (主权, 权利, 利益, 资源, 使用权). Gần nghĩa 转让 (chuyển nhượng — dùng nhiều cho tài sản: 转让房子). Khẩu ngữ hằng ngày dùng 让出 / 交出."
  ],
  "usage": "Hay gặp: 让渡权利, 让渡利益, 让渡隐私, 部分地让渡. (từ mở rộng *)",
  "collo": [
   "让渡主权",
   "让渡权利",
   "让渡利益",
   "让渡资源"
  ],
  "ex_zh": "很多人为了便利，部分地让渡了自己的隐私权。",
  "ex_py": "Hěn duō rén wèile biànlì, bùfen de ràngdù le zìjǐ de yǐnsīquán.",
  "ex_vn": "Nhiều người vì sự tiện lợi đã nhượng đi một phần quyền riêng tư của mình.",
  "exList": [
   {
    "zh": "很多人为了便利，部分地让渡了自己的隐私权。",
    "vn": "Nhiều người vì sự tiện lợi đã nhượng đi một phần quyền riêng tư của mình.",
    "py": "Hěn duō rén wèile biànlì, bùfen de ràngdù le zìjǐ de yǐnsīquán."
   },
   {
    "zh": "全球化必然带来国际交往与合作，企业不可避免地需要让渡部分利益。",
    "vn": "Toàn cầu hoá tất yếu kéo theo giao lưu và hợp tác quốc tế, doanh nghiệp không tránh khỏi phải nhượng bớt một phần lợi ích.",
    "py": "Quánqiúhuà bìrán dàilái guójì jiāowǎng yǔ hézuò, qǐyè bù kě bìmiǎn de xūyào ràngdù bùfen lìyì."
   },
   {
    "zh": "在互联网上生存，每个举动都会生成数据，要享受更好的、更个性化的服务，就得让渡更多的个人信息。",
    "vn": "Sống trên Internet, mỗi hành động đều sinh ra dữ liệu; muốn hưởng dịch vụ tốt hơn, cá nhân hoá hơn thì phải nhượng ra nhiều thông tin cá nhân hơn.",
    "py": "Zài hùliánwǎng shàng shēngcún, měi gè jǔdòng dōu huì shēng chéng shùjù, yào xiǎngshòu gèng hǎo de, gèng gèxìng huà de fúwù, jiù děi ràngdù gèng duō de gèrén xìnxī."
   }
  ],
  "colloFull": [
   {
    "zh": "让渡主权",
    "vn": "nhượng chủ quyền",
    "py": "Ràngdù zhǔ quán"
   },
   {
    "zh": "让渡权利",
    "vn": "nhượng quyền",
    "py": "Ràngdù quánlì"
   },
   {
    "zh": "让渡利益",
    "vn": "nhượng lợi ích",
    "py": "Ràngdù lìyì"
   },
   {
    "zh": "让渡资源",
    "vn": "nhượng tài nguyên",
    "py": "Ràngdù zīyuán"
   },
   {
    "zh": "让渡隐私",
    "vn": "nhượng quyền riêng tư",
    "py": "Ràngdù yǐnsī"
   }
  ],
  "patterns": [
   {
    "s": "（部分地）让渡 + 权利／利益／隐私",
    "m": "nhượng (một phần) quyền / lợi ích / quyền riêng tư"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhượng quyền riêng tư để đổi lấy tiện lợi, xét cho cùng có đáng hay không?",
    "answer": "让渡隐私来换取便利，说到底值不值得？",
    "note": "Ôn 说到底 (顶石 Bài 6).",
    "pair": "说到底",
    "answerPy": "Ràngdù yǐnsī lái huànqǔ biànlì, shuō dàodǐ zhí bu zhíde?"
   },
   {
    "promptLang": "vi",
    "prompt": "Người dùng có nhượng thông tin hay không, phần lớn phụ thuộc vào việc họ có hiểu rõ thoả thuận hay không.",
    "answer": "用户是否让渡个人信息，很大程度上取决于他们是否看懂了协议。",
    "note": "Ôn 取决于 (顶石 Bài 7).",
    "pair": "取决于",
    "answerPy": "Yònghù shìfǒu ràngdù gèrén xìnxī, hěn dà chéngdù shàng qǔjué yú tāmen shìfǒu kàndǒng le xiéyì."
   }
  ]
 },
 {
  "n": 13,
  "zh": "授权",
  "py": "shòuquán",
  "pos": "Động từ",
  "vn": "uỷ quyền, cấp quyền",
  "hv": "thụ quyền",
  "em": "✅",
  "lesson": 1,
  "explain": [
   "Giao quyền cho người khác hoặc tổ chức khác thay mình thực hiện (把权力委托给他人或机构代为执行). Trong bài: 很多应用让用户打勾授权 — nhiều ứng dụng bắt người dùng tích chọn cấp quyền (truy cập danh bạ, vị trí, ảnh…).",
   "BẪY Hán Việt: 授 (thụ) = TRAO cho (như 传授 truyền thụ), không phải 受 (thụ) = nhận. Nên 授权 = người có quyền TRAO quyền đi; 被授权 / 获得授权 = được trao quyền. Tiếng Việt: “uỷ quyền”, với điện thoại là “cấp quyền”. Danh từ: 授权书 (giấy uỷ quyền), 授权协议."
  ],
  "usage": "Hay gặp: 授权给……, 打勾授权, 获得授权, 未经授权, 授权协议.",
  "collo": [
   "打勾授权",
   "未经授权",
   "获得授权",
   "授权协议"
  ],
  "ex_zh": "最典型的例子就是，很多应用让用户打勾授权，但授权明细后面只是含糊地写个“等”字。",
  "ex_py": "Zuì diǎnxíng de lìzi jiùshì, hěn duō yìngyòng ràng yònghù dǎgōu shòuquán, dàn shòuquán míngxì hòumian zhǐshì hánhu de xiě gè “děng” zì.",
  "ex_vn": "Ví dụ điển hình nhất là nhiều ứng dụng bắt người dùng tích chọn cấp quyền, nhưng phía sau danh mục quyền chỉ ghi mập mờ một chữ “v.v.”.",
  "exList": [
   {
    "zh": "最典型的例子就是，很多应用让用户打勾授权，但授权明细后面只是含糊地写个“等”字。",
    "vn": "Ví dụ điển hình nhất là nhiều ứng dụng bắt người dùng tích chọn cấp quyền, nhưng phía sau danh mục quyền chỉ ghi mập mờ một chữ “v.v.”.",
    "py": "Zuì diǎnxíng de lìzi jiùshì, hěn duō yìngyòng ràng yònghù dǎgōu shòuquán, dàn shòuquán míngxì hòumian zhǐshì hánhu de xiě gè “děng” zì."
   },
   {
    "zh": "未经作者授权，任何人不得转载这篇文章。",
    "vn": "Chưa được tác giả cho phép, không ai được đăng lại bài viết này.",
    "py": "Wèi jīng zuòzhě shòuquán, rènhé rén bù de zhuǎn zǎi zhè piān wénzhāng."
   },
   {
    "zh": "经理出差期间，授权小王处理部门的日常事务。",
    "vn": "Trong thời gian giám đốc đi công tác, ông uỷ quyền cho Tiểu Vương xử lý việc thường ngày của phòng.",
    "py": "Jīnglǐ chūchāi qījiān, shòuquán Xiǎo Wáng chǔlǐ bùmén de rìcháng shìwù."
   }
  ],
  "colloFull": [
   {
    "zh": "打勾授权",
    "vn": "tích chọn cấp quyền",
    "py": "Dǎgōu shòuquán"
   },
   {
    "zh": "未经授权",
    "vn": "chưa được cho phép",
    "py": "Wèi jīng shòuquán"
   },
   {
    "zh": "获得授权",
    "vn": "được uỷ quyền",
    "py": "Huòdé shòuquán"
   },
   {
    "zh": "授权协议",
    "vn": "thoả thuận cấp quyền",
    "py": "Shòuquán xiéyì"
   },
   {
    "zh": "授权书",
    "vn": "giấy uỷ quyền",
    "py": "Shòuquán shū"
   }
  ],
  "patterns": [
   {
    "s": "授权 + 某人 + V",
    "m": "uỷ quyền cho ai làm gì"
   },
   {
    "s": "未经 + 授权／允许",
    "m": "chưa được cho phép"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có app chưa được người dùng cấp quyền đã lén thu thập danh bạ, đây có thể gọi là vi phạm trắng trợn.",
    "answer": "有的应用未经用户授权就偷偷收集通讯录，这可谓是明目张胆的侵权。",
    "note": "Ôn 可谓是 (顶石 Bài 3).",
    "pair": "可谓是",
    "answerPy": "Yǒude yìngyòng wèi jīng yònghù shòuquán jiù tōutōu shōují tōngxùnlù, zhè kěwèi shì míng mù zhāng dǎn de qīn quán."
   },
   {
    "promptLang": "vi",
    "prompt": "Cấp quyền tức là đồng ý cho người khác dùng thông tin của bạn, nói cách khác bạn đã nhượng quyền riêng tư.",
    "answer": "授权就是同意别人使用你的信息，也就是说，你已经让渡了隐私权。",
    "note": "Ôn 也就是说 (顶石 Bài 7).",
    "pair": "也就是说",
    "answerPy": "Shòuquán jiùshì tóngyì biérén shǐyòng nǐ de xìnxī, yě jiùshì shuō, nǐ yǐjīng ràngdù le yǐnsīquán."
   }
  ]
 },
 {
  "n": 14,
  "zh": "卖身契",
  "py": "màishēnqì",
  "pos": "Danh từ",
  "vn": "văn tự bán thân",
  "hv": "mại thân khế",
  "em": "📜",
  "lesson": 1,
  "explain": [
   "Thời xưa: giấy tờ bán thân, khi người ta vì nghèo khó mà buộc phải bán tự do của mình (古代指因为贫穷等原因，被迫出卖人身自由的文书). 契 = văn tự mua bán, khế ước: 地契 (văn tự đất), 房契 (văn tự nhà).",
   "Chú thích của sách: trong bài 卖身契 chỉ những bản thoả thuận đòi hỏi vô lý, bắt người dùng “bán” quyền riêng tư (条件要求不合理的出卖隐私协议). Dùng trong ngoặc kép như ẩn dụ: 互联网授权协议成了“卖身契”. Tiếng Việt cũng có “văn tự bán thân”."
  ],
  "usage": "Hay gặp: 签下卖身契, 成了“卖身契”; họ từ: 地契, 房契, 契约. (từ mở rộng *)",
  "collo": [
   "签下卖身契",
   "成了“卖身契”",
   "霸王条款",
   "地契"
  ],
  "ex_zh": "互联网授权协议成了“卖身契”。",
  "ex_py": "Hùliánwǎng shòuquán xiéyì chéng le “màishēnqì”.",
  "ex_vn": "Thoả thuận cấp quyền trên Internet đã thành “văn tự bán thân”.",
  "exList": [
   {
    "zh": "互联网授权协议成了“卖身契”。",
    "vn": "Thoả thuận cấp quyền trên Internet đã thành “văn tự bán thân”.",
    "py": "Hùliánwǎng shòuquán xiéyì chéng le “màishēnqì”."
   },
   {
    "zh": "旧社会，很多穷人为了活命，不得不签下卖身契。",
    "vn": "Thời xã hội cũ, nhiều người nghèo vì muốn sống mà buộc phải ký văn tự bán thân.",
    "py": "Jiù shèhuì, hěn duō qióngrén wèile huó mìng, bùdébù qiān xià màishēnqì."
   },
   {
    "zh": "这份合同限制员工十年内不能跳槽，简直就是一份卖身契。",
    "vn": "Hợp đồng này cấm nhân viên nhảy việc trong mười năm, chẳng khác gì một tờ văn tự bán thân.",
    "py": "Zhè fèn hétong xiànzhì yuángōng shí nián nèi bù néng tiàocáo, jiǎnzhí jiùshì yí fèn màishēnqì."
   }
  ],
  "colloFull": [
   {
    "zh": "签下卖身契",
    "vn": "ký văn tự bán thân",
    "py": "Qiān xià màishēnqì"
   },
   {
    "zh": "成了“卖身契”",
    "vn": "thành “văn tự bán thân”",
    "py": "Chéng le “màishēnqì”"
   },
   {
    "zh": "霸王条款",
    "vn": "điều khoản bá đạo",
    "py": "Bà wáng tiáo kuǎn"
   },
   {
    "zh": "地契",
    "vn": "văn tự đất",
    "py": "Dì qì"
   },
   {
    "zh": "房契",
    "vn": "văn tự nhà",
    "py": "Fáng qì"
   }
  ],
  "patterns": [
   {
    "s": "签（下）+ 卖身契",
    "m": "ký văn tự bán thân"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Không đọc kỹ mà cứ thế đồng ý thoả thuận người dùng chẳng khác nào ký văn tự bán thân.",
    "answer": "不仔细看就同意用户协议，无异于签了一份卖身契。",
    "note": "Ôn 无异于 (điểm 4 bài này).",
    "pair": "无异于",
    "answerPy": "Bù zǐxì kàn jiù tóngyì yònghù xiéyì, wúyìyú qiān le yí fèn màishēnqì."
   },
   {
    "promptLang": "vi",
    "prompt": "Hợp đồng này vừa không công bằng vừa không minh bạch, có thể nói là một tờ văn tự bán thân.",
    "answer": "这份合同既不公平也不透明，可谓是一份卖身契。",
    "note": "Ôn 可谓是 (顶石 Bài 3).",
    "pair": "可谓是",
    "answerPy": "Zhè fèn hétong jì bù gōngpíng yě bú tòumíng, kěwèi shì yí fèn màishēnqì."
   }
  ]
 },
 {
  "n": 15,
  "zh": "陷阱",
  "py": "xiànjǐng",
  "pos": "Danh từ",
  "vn": "cạm bẫy, cái bẫy",
  "hv": "hãm tỉnh",
  "em": "🪤",
  "lesson": 1,
  "explain": [
   "Nghĩa gốc: hố bẫy thú. Sách giải nghĩa bóng: cái bẫy khiến người ta bị lừa, mắc mưu (比喻使人受骗上当的圈套). Ví dụ sách: 落入陷阱 (sa bẫy), 设陷阱 (giăng bẫy).",
   "Động từ đi kèm: 设 / 布下 (giăng), 落入 / 掉进 (rơi vào), 识破 (nhìn thấu), 避开 (tránh) + 陷阱. Trong bài: 用户协议，会不会藏着什么陷阱呢 — thoả thuận người dùng liệu có giấu cạm bẫy gì không. Hay gặp: 消费陷阱, 价格陷阱, 文字陷阱."
  ],
  "usage": "Hay gặp: 落入陷阱, 设陷阱, 识破陷阱, 消费陷阱, 藏着陷阱.",
  "collo": [
   "落入陷阱",
   "设陷阱",
   "识破陷阱",
   "消费陷阱"
  ],
  "ex_zh": "那些在屏幕上一闪而过的用户协议，会不会藏着什么陷阱呢？",
  "ex_py": "Nàxiē zài píngmù shàng yìshǎn'érguò de yònghù xiéyì, huì bu huì cángzhe shénme xiànjǐng ne?",
  "ex_vn": "Những thoả thuận người dùng lướt qua vụt một cái trên màn hình, liệu có giấu cạm bẫy gì không?",
  "exList": [
   {
    "zh": "那些在屏幕上一闪而过的用户协议，会不会藏着什么陷阱呢？",
    "vn": "Những thoả thuận người dùng lướt qua vụt một cái trên màn hình, liệu có giấu cạm bẫy gì không?",
    "py": "Nàxiē zài píngmù shàng yìshǎn'érguò de yònghù xiéyì, huì bu huì cángzhe shénme xiànjǐng ne?"
   },
   {
    "zh": "所谓的“免费体验”往往是商家设下的消费陷阱。",
    "vn": "Cái gọi là “trải nghiệm miễn phí” thường là bẫy tiêu dùng do người bán giăng ra.",
    "py": "Suǒwèi de “miǎnfèi tǐyàn” wǎngwǎng shì shāngjiā shèxià de xiāofèi xiànjǐng."
   },
   {
    "zh": "多亏同事提醒，我才没有落入骗子的陷阱。",
    "vn": "May nhờ đồng nghiệp nhắc, tôi mới không sa vào bẫy của kẻ lừa đảo.",
    "py": "Duōkuī tóngshì tíxǐng, wǒ cái méiyǒu luòrù piànzi de xiànjǐng."
   }
  ],
  "colloFull": [
   {
    "zh": "落入陷阱",
    "vn": "sa vào bẫy",
    "py": "Luòrù xiànjǐng"
   },
   {
    "zh": "设陷阱",
    "vn": "giăng bẫy",
    "py": "Shè xiànjǐng"
   },
   {
    "zh": "识破陷阱",
    "vn": "nhìn thấu cạm bẫy",
    "py": "Shípò xiànjǐng"
   },
   {
    "zh": "消费陷阱",
    "vn": "bẫy tiêu dùng",
    "py": "Xiāofèi xiànjǐng"
   },
   {
    "zh": "文字陷阱",
    "vn": "bẫy câu chữ",
    "py": "Wénzì xiànjǐng"
   }
  ],
  "patterns": [
   {
    "s": "落入／掉进 + ……的陷阱",
    "m": "rơi vào bẫy của …"
   },
   {
    "s": "设（下）+ 陷阱",
    "m": "giăng bẫy"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Quảng cáo “0 đồng nhận quà” kiểu này, chẳng qua là cái bẫy để lấy thông tin của bạn.",
    "answer": "这种“零元领礼品”的广告，无非是一个骗取你个人信息的陷阱。",
    "note": "Ôn 无非 (顶石 Bài 3).",
    "pair": "无非",
    "answerPy": "Zhè zhǒng “líng yuán lǐng lǐpǐn” de guǎnggào, wúfēi shì yí gè piànqǔ nǐ gèrén xìnxī de xiànjǐng."
   },
   {
    "promptLang": "vi",
    "prompt": "Biết rõ là bẫy, vậy mà anh ta vẫn cứ nhảy vào.",
    "answer": "明明知道是陷阱，他偏偏还要往里跳。",
    "note": "Ôn 偏偏 (顶石 Bài 1).",
    "pair": "偏偏",
    "answerPy": "Míngmíng zhīdao shì xiànjǐng, tā piānpiān hái yào wǎng lǐ tiào."
   }
  ]
 },
 {
  "n": 16,
  "zh": "打勾",
  "py": "dǎgōu",
  "pos": "Động từ",
  "vn": "đánh dấu tích, tích chọn",
  "hv": "đả câu",
  "em": "☑️",
  "lesson": 1,
  "explain": [
   "Đánh dấu ✓ để chọn, biểu thị lựa chọn hoặc đồng ý (勾选，表示选择或同意). Trong bài: 很多应用让用户打勾授权 — nhiều ứng dụng bắt người dùng tích vào ô cấp quyền.",
   "Kết cấu động – tân (li hợp): 打个勾, 打了勾, 在……上打勾 / 在……旁边打勾. Cũng viết 打钩. Đối lập: 打叉 (đánh dấu ✗). Tiếng Việt: “đánh dấu tích”, “tích chọn”, “tick”."
  ],
  "usage": "Hay gặp: 在……打勾, 打勾同意, 打勾授权, 打个勾. (cũng viết 打钩) (từ mở rộng *)",
  "collo": [
   "打勾授权",
   "打勾同意",
   "在方框里打勾",
   "打个勾"
  ],
  "ex_zh": "最典型的例子就是，很多应用让用户打勾授权。",
  "ex_py": "Zuì diǎnxíng de lìzi jiùshì, hěn duō yìngyòng ràng yònghù dǎgōu shòuquán.",
  "ex_vn": "Ví dụ điển hình nhất là nhiều ứng dụng bắt người dùng tích chọn cấp quyền.",
  "exList": [
   {
    "zh": "最典型的例子就是，很多应用让用户打勾授权。",
    "vn": "Ví dụ điển hình nhất là nhiều ứng dụng bắt người dùng tích chọn cấp quyền.",
    "py": "Zuì diǎnxíng de lìzi jiùshì, hěn duō yìngyòng ràng yònghù dǎgōu shòuquán."
   },
   {
    "zh": "请在您同意的选项后面打勾。",
    "vn": "Xin đánh dấu tích vào sau các lựa chọn mà quý vị đồng ý.",
    "py": "Qǐng zài nín tóngyì de xuǎnxiàng hòumian dǎgōu."
   },
   {
    "zh": "很多人连条款都没看，就直接打勾同意了。",
    "vn": "Nhiều người chẳng xem điều khoản gì cả, cứ thế tích luôn.",
    "py": "Hěn duō rén lián tiáo kuǎn dōu méi kàn, jiù zhíjiē dǎgōu tóngyì le."
   }
  ],
  "colloFull": [
   {
    "zh": "打勾授权",
    "vn": "tích chọn cấp quyền",
    "py": "Dǎgōu shòuquán"
   },
   {
    "zh": "打勾同意",
    "vn": "tích vào ô đồng ý",
    "py": "Dǎgōu tóngyì"
   },
   {
    "zh": "在方框里打勾",
    "vn": "đánh dấu vào ô vuông",
    "py": "Zài fāng kuàng lǐ dǎgōu"
   },
   {
    "zh": "打个勾",
    "vn": "đánh một dấu tích",
    "py": "Dǎ gè gōu"
   },
   {
    "zh": "打勾或打叉",
    "vn": "đánh dấu tích hoặc dấu nhân",
    "py": "Dǎgōu huò dǎ chā"
   }
  ],
  "patterns": [
   {
    "s": "在 + 选项／方框 + 打勾",
    "m": "đánh dấu tích vào …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chỉ cần tích một cái, nói cách khác bạn đã đồng ý cho họ đọc toàn bộ ảnh của bạn.",
    "answer": "只要打个勾，也就是说，你已经同意他们读取你所有的照片了。",
    "note": "Ôn 也就是说 (顶石 Bài 7).",
    "pair": "也就是说",
    "answerPy": "Zhǐyào dǎ gè gōu, yě jiùshì shuō, nǐ yǐjīng tóngyì tāmen dú qǔ nǐ suǒyǒu de zhàopiàn le."
   },
   {
    "promptLang": "vi",
    "prompt": "Trước khi tích chọn, chi bằng đọc kỹ điều khoản một lượt.",
    "answer": "打勾之前，不妨把条款仔细看一遍。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨",
    "answerPy": "Dǎgōu zhīqián, bùfáng bǎ tiáo kuǎn zǐxì kàn yí biàn."
   }
  ]
 },
 {
  "n": 17,
  "zh": "明细",
  "py": "míngxì",
  "pos": "Danh từ",
  "vn": "chi tiết, danh mục cụ thể",
  "hv": "minh tế",
  "em": "🧾",
  "lesson": 1,
  "explain": [
   "Các hạng mục cụ thể (具体的项目). Ví dụ sách: 消费明细 (chi tiết chi tiêu), 采购明细 (danh mục mua sắm). Trong bài: 授权明细 — danh mục các quyền được cấp.",
   "Danh từ, hay dùng trong ngân hàng, kế toán: 账单明细 (sao kê chi tiết), 工资明细 (bảng lương chi tiết), 查看明细. Cũng làm tính từ: 明细账 (sổ chi tiết). Phân biệt 细化 (động từ: chi tiết hoá) với 明细 (danh từ: bảng chi tiết)."
  ],
  "usage": "Hay gặp: 消费明细, 账单明细, 授权明细, 查看明细. (từ mở rộng *)",
  "collo": [
   "消费明细",
   "采购明细",
   "授权明细",
   "账单明细"
  ],
  "ex_zh": "很多应用让用户打勾授权，但授权明细后面只是含糊地写个“等”字。",
  "ex_py": "Hěn duō yìngyòng ràng yònghù dǎgōu shòuquán, dàn shòuquán míngxì hòumian zhǐshì hánhu de xiě gè “děng” zì.",
  "ex_vn": "Nhiều ứng dụng bắt người dùng tích chọn cấp quyền, nhưng phía sau danh mục quyền chỉ ghi mập mờ một chữ “v.v.”.",
  "exList": [
   {
    "zh": "很多应用让用户打勾授权，但授权明细后面只是含糊地写个“等”字。",
    "vn": "Nhiều ứng dụng bắt người dùng tích chọn cấp quyền, nhưng phía sau danh mục quyền chỉ ghi mập mờ một chữ “v.v.”.",
    "py": "Hěn duō yìngyòng ràng yònghù dǎgōu shòuquán, dàn shòuquán míngxì hòumian zhǐshì hánhu de xiě gè “děng” zì."
   },
   {
    "zh": "月底查看消费明细，我才发现外卖花了一大笔钱。",
    "vn": "Cuối tháng xem chi tiết chi tiêu, tôi mới phát hiện mình tiêu cả đống tiền vào đồ ăn đặt ngoài.",
    "py": "Yuèdǐ chákàn xiāofèi míngxì, wǒ cái fāxiàn wàimài huā le yí dà bǐ qián."
   },
   {
    "zh": "财务要求每一笔采购都必须附上明细。",
    "vn": "Phòng tài chính yêu cầu mỗi khoản mua sắm đều phải kèm danh mục chi tiết.",
    "py": "Cáiwù yāoqiú měi yì bǐ cǎigòu dōu bìxū fù shàng míngxì."
   }
  ],
  "colloFull": [
   {
    "zh": "消费明细",
    "vn": "chi tiết chi tiêu",
    "py": "Xiāofèi míngxì"
   },
   {
    "zh": "采购明细",
    "vn": "danh mục mua sắm",
    "py": "Cǎigòu míngxì"
   },
   {
    "zh": "授权明细",
    "vn": "danh mục quyền cấp phép",
    "py": "Shòuquán míngxì"
   },
   {
    "zh": "账单明细",
    "vn": "sao kê chi tiết",
    "py": "Zhàng dān míngxì"
   },
   {
    "zh": "查看明细",
    "vn": "xem chi tiết",
    "py": "Chákàn míngxì"
   }
  ],
  "patterns": [
   {
    "s": "查看／打印 + ……明细",
    "m": "xem / in bảng chi tiết …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhìn bảng lương chi tiết mới biết, tiền bảo hiểm cao hơn nhiều so với tôi tưởng.",
    "answer": "看了工资明细才知道，保险费远高于我原来想的。",
    "note": "Ôn 远高于 (顶石 Bài 3).",
    "pair": "远高于",
    "answerPy": "Kàn le gōngzī míngxì cái zhīdao, bǎoxiǎn fèi yuǎn gāo yú wǒ yuánlái xiǎng de."
   },
   {
    "promptLang": "vi",
    "prompt": "Hoá đơn ghi rất rõ, còn phần chi tiết thì ngược lại viết mập mờ.",
    "answer": "账单写得很清楚，明细部分反倒写得很含糊。",
    "note": "Ôn 反倒 (顶石 Bài 1).",
    "pair": "反倒",
    "answerPy": "Zhàng dān xiě de hěn qīngchu, míngxì bùfen fǎndào xiě de hěn hánhu."
   }
  ]
 },
 {
  "n": 18,
  "zh": "含糊",
  "py": "hánhu",
  "pos": "Tính từ",
  "vn": "mập mờ, không rõ ràng",
  "hv": "hàm hồ",
  "em": "🌫️",
  "lesson": 1,
  "explain": [
   "Không rõ ràng, không minh bạch (不明确；不清晰). Ví dụ sách: 含糊不清 (lờ mờ, không rõ). Trong bài: 授权明细后面只是含糊地写个“等”字 — chỉ ghi mập mờ một chữ “v.v.”.",
   "BẪY Hán Việt: tiếng Việt “hàm hồ” = nói bừa, không có căn cứ (ăn nói hàm hồ). 含糊 = MẬP MỜ, lấp lửng, không nói rõ. Còn có: 不含糊 (khẩu ngữ: không xoàng, giỏi; hoặc dứt khoát): 他做事可一点儿都不含糊. Phân biệt 模糊 (mờ, nhòe — hình ảnh, ký ức) và 糊涂 (hồ đồ, lẫn)."
  ],
  "usage": "Hay gặp: 含糊不清, 含糊其辞, 含糊地回答, 一点儿也不含糊.",
  "collo": [
   "含糊不清",
   "含糊其辞",
   "含糊地回答",
   "说得很含糊"
  ],
  "ex_zh": "很多应用让用户打勾授权，但授权明细后面只是含糊地写个“等”字。",
  "ex_py": "Hěn duō yìngyòng ràng yònghù dǎgōu shòuquán, dàn shòuquán míngxì hòumian zhǐshì hánhu de xiě gè “děng” zì.",
  "ex_vn": "Nhiều ứng dụng bắt người dùng tích chọn cấp quyền, nhưng phía sau danh mục quyền chỉ ghi mập mờ một chữ “v.v.”.",
  "exList": [
   {
    "zh": "很多应用让用户打勾授权，但授权明细后面只是含糊地写个“等”字。",
    "vn": "Nhiều ứng dụng bắt người dùng tích chọn cấp quyền, nhưng phía sau danh mục quyền chỉ ghi mập mờ một chữ “v.v.”.",
    "py": "Hěn duō yìngyòng ràng yònghù dǎgōu shòuquán, dàn shòuquán míngxì hòumian zhǐshì hánhu de xiě gè “děng” zì."
   },
   {
    "zh": "问他什么时候还钱，他总是含糊其辞。",
    "vn": "Hỏi anh ta bao giờ trả tiền, anh ta toàn nói lấp lửng.",
    "py": "Wèn tā shénme shíhou huán qián, tā zǒngshì hánhu-qící."
   },
   {
    "zh": "别看他年纪小，干起活来一点儿也不含糊。",
    "vn": "Đừng thấy cậu ấy ít tuổi, làm việc chẳng xoàng chút nào.",
    "py": "Bié kàn tā niánjì xiǎo, gànqǐ huó lái yìdiǎnr yě bù hánhu."
   }
  ],
  "colloFull": [
   {
    "zh": "含糊不清",
    "vn": "lờ mờ không rõ",
    "py": "Hánhu bù qīng"
   },
   {
    "zh": "含糊其辞",
    "vn": "nói lấp lửng",
    "py": "Hánhu-qící"
   },
   {
    "zh": "含糊地回答",
    "vn": "trả lời úp mở",
    "py": "Hánhu de huídá"
   },
   {
    "zh": "说得很含糊",
    "vn": "nói rất mập mờ",
    "py": "Shuō de hěn hánhu"
   },
   {
    "zh": "一点儿也不含糊",
    "vn": "chẳng xoàng chút nào",
    "py": "Yìdiǎnr yě bù hánhu"
   }
  ],
  "patterns": [
   {
    "s": "含糊地 + V",
    "m": "… một cách mập mờ"
   },
   {
    "s": "含糊不清／含糊其辞",
    "m": "mập mờ không rõ / nói lấp lửng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lẽ ra điều khoản quan trọng phải viết rõ ràng, vậy mà công ty lại viết rất mập mờ.",
    "answer": "按说重要的条款应该写清楚，可公司偏偏写得很含糊。",
    "note": "Ôn 按说, 偏偏 (顶石 Bài 1).",
    "pair": "按说",
    "answerPy": "Ànshuō zhòngyào de tiáo kuǎn yīnggāi xiě qīngchu, kě gōngsī piānpiān xiě de hěn hánhu."
   },
   {
    "promptLang": "vi",
    "prompt": "Anh ta trả lời mập mờ như vậy, rõ ràng là có điều gì giấu giếm.",
    "answer": "他回答得这么含糊，显而易见是有什么事瞒着大家。",
    "note": "Ôn 显而易见 (顶石 Bài 3).",
    "pair": "显而易见",
    "answerPy": "Tā huídá de zhème hánhu, xiǎn éryìjiàn shì yǒu shénme shì mánzhe dàjiā."
   }
  ]
 },
 {
  "n": 19,
  "zh": "缝",
  "py": "fèng",
  "pos": "Danh từ",
  "vn": "khe hở, kẽ hở",
  "hv": "phùng",
  "em": "🚪",
  "lesson": 1,
  "explain": [
   "Khoảng trống nhỏ hẹp (细小的空隙). Ví dụ sách: 门开了一条小缝 — cửa hé ra một khe nhỏ. Lượng từ: 一条缝 / 一道缝. Trong bài: 你以为你只是开了一条小缝，但其实推开的是一扇大门 — bạn tưởng chỉ hé một khe nhỏ, thật ra đã đẩy toang một cánh cửa lớn.",
   "Chữ đa âm: 缝 fèng (danh từ: khe, đường may: 门缝, 墙缝, 裂缝) ≠ 缝 féng (động từ: khâu, may: 缝衣服, 缝扣子). Nhớ: danh từ thanh 4, động từ thanh 2."
  ],
  "usage": "Hay gặp: 一条缝, 门缝, 墙缝, 裂缝, 开了一条小缝.",
  "collo": [
   "开了一条小缝",
   "门缝",
   "墙缝",
   "裂缝"
  ],
  "ex_zh": "你以为你只是开了一条小缝，但其实推开的是一扇大门。",
  "ex_py": "Nǐ yǐwéi nǐ zhǐshì kāi le yì tiáo xiǎo fèng, dàn qíshí tuīkāi de shì yí shàn dàmén.",
  "ex_vn": "Bạn tưởng mình chỉ hé một khe nhỏ, nhưng thật ra đã đẩy toang một cánh cửa lớn.",
  "exList": [
   {
    "zh": "你以为你只是开了一条小缝，但其实推开的是一扇大门。",
    "vn": "Bạn tưởng mình chỉ hé một khe nhỏ, nhưng thật ra đã đẩy toang một cánh cửa lớn.",
    "py": "Nǐ yǐwéi nǐ zhǐshì kāi le yì tiáo xiǎo fèng, dàn qíshí tuīkāi de shì yí shàn dàmén."
   },
   {
    "zh": "阳光从窗帘的缝里照了进来。",
    "vn": "Ánh nắng chiếu vào qua khe rèm cửa.",
    "py": "Yángguāng cóng chuānglián de fèng lǐ zhào le jìnlai."
   },
   {
    "zh": "地震过后，这面墙上出现了好几道裂缝。",
    "vn": "Sau trận động đất, bức tường này xuất hiện mấy vết nứt.",
    "py": "Dìzhèn guòhòu, zhè miàn qiáng shàng chūxiàn le hǎojǐ dào lièfèng."
   }
  ],
  "colloFull": [
   {
    "zh": "开了一条小缝",
    "vn": "hé ra một khe nhỏ",
    "py": "Kāi le yì tiáo xiǎo fèng"
   },
   {
    "zh": "门缝",
    "vn": "khe cửa",
    "py": "Mén fèng"
   },
   {
    "zh": "墙缝",
    "vn": "kẽ tường",
    "py": "Qiáng fèng"
   },
   {
    "zh": "裂缝",
    "vn": "vết nứt",
    "py": "Lièfèng"
   },
   {
    "zh": "从缝里",
    "vn": "từ trong khe",
    "py": "Cóng fèng lǐ"
   }
  ],
  "patterns": [
   {
    "s": "开了一条（小）缝",
    "m": "hé ra một khe (nhỏ)"
   },
   {
    "s": "从 + N + 缝里 + V",
    "m": "… qua khe …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cửa chỉ hé một khe nhỏ, con mèo vậy mà vẫn chui ra được.",
    "answer": "门只开了一条小缝，猫竟然还是钻了出去。",
    "note": "竟然 = vậy mà (HSK 5).",
    "pair": "竟然",
    "answerPy": "Mén zhǐ kāi le yì tiáo xiǎo fèng, māo jìngrán háishi zuàn le chūqu."
   },
   {
    "promptLang": "vi",
    "prompt": "Ánh đèn lọt ra từ khe cửa, hoá ra cậu ấy vẫn chưa ngủ.",
    "answer": "灯光从门缝里透出来，原来他还没睡。",
    "note": "原来 = hoá ra (HSK 4).",
    "pair": "原来",
    "answerPy": "Dēngguāng cóng mén fèng lǐ tòu chūlai, yuánlái tā hái méi shuì."
   }
  ]
 },
 {
  "n": 20,
  "zh": "有偿",
  "py": "yǒucháng",
  "pos": "Tính từ",
  "vn": "có trả công, có thù lao",
  "hv": "hữu thường",
  "em": "💰",
  "lesson": 1,
  "explain": [
   "Có giá phải trả; có thù lao (有代价的；有报酬的). Ví dụ sách: 有偿服务 (dịch vụ có thu phí). Trong bài: 一些居心不良者在网上发布有偿任务 — kẻ có ý đồ xấu đăng “nhiệm vụ có trả tiền” lên mạng.",
   "偿 = đền, trả (赔偿 bồi thường, 补偿 bù đắp). Trái nghĩa: 无偿 (không công, miễn phí: 无偿献血 = hiến máu tình nguyện). Văn viết; hay đứng trước danh từ: 有偿服务, 有偿任务, 有偿使用, 有偿新闻."
  ],
  "usage": "Hay gặp: 有偿服务, 有偿任务, 有偿使用, 有偿 ↔ 无偿. (từ mở rộng *)",
  "collo": [
   "有偿服务",
   "有偿任务",
   "有偿使用",
   "无偿献血"
  ],
  "ex_zh": "近日，一些居心不良者在网上发布有偿任务。",
  "ex_py": "Jìnrì, yìxiē jūxīn-bùliáng zhě zài wǎngshang fābù yǒucháng rènwu.",
  "ex_vn": "Gần đây, một số kẻ có ý đồ xấu đăng những “nhiệm vụ có trả tiền” trên mạng.",
  "exList": [
   {
    "zh": "近日，一些居心不良者在网上发布有偿任务。",
    "vn": "Gần đây, một số kẻ có ý đồ xấu đăng những “nhiệm vụ có trả tiền” trên mạng.",
    "py": "Jìnrì, yìxiē jūxīn-bùliáng zhě zài wǎngshang fābù yǒucháng rènwu."
   },
   {
    "zh": "这家图书馆的自习室实行有偿使用，每小时五块钱。",
    "vn": "Phòng tự học của thư viện này thu phí sử dụng, năm tệ một giờ.",
    "py": "Zhè jiā túshūguǎn de zìxí shì shíxíng yǒucháng shǐyòng, měi xiǎoshí wǔ kuài qián."
   },
   {
    "zh": "律师为困难群众提供的是免费咨询，而不是有偿服务。",
    "vn": "Luật sư tư vấn miễn phí cho người khó khăn, chứ không phải dịch vụ có thu phí.",
    "py": "Lǜshī wèi kùnnan qúnzhòng tígōng de shì miǎnfèi zīxún, ér bú shì yǒucháng fúwù."
   }
  ],
  "colloFull": [
   {
    "zh": "有偿服务",
    "vn": "dịch vụ có thu phí",
    "py": "Yǒucháng fúwù"
   },
   {
    "zh": "有偿任务",
    "vn": "nhiệm vụ có trả tiền",
    "py": "Yǒucháng rènwu"
   },
   {
    "zh": "有偿使用",
    "vn": "sử dụng có trả phí",
    "py": "Yǒucháng shǐyòng"
   },
   {
    "zh": "无偿献血",
    "vn": "hiến máu không lấy tiền",
    "py": "Wúcháng xiànxuè"
   },
   {
    "zh": "有偿转让",
    "vn": "chuyển nhượng có đền bù",
    "py": "Yǒucháng zhuǎn ràng"
   }
  ],
  "patterns": [
   {
    "s": "有偿 + 服务／任务／使用",
    "m": "dịch vụ / nhiệm vụ / sử dụng có trả phí"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những “nhiệm vụ có trả tiền” kiểu này nhìn thì là tiền kiếm dễ, nhưng thật ra rất có thể là cạm bẫy.",
    "answer": "这种有偿任务看起来是唾手可得的钱，其实很可能是陷阱。",
    "note": "Ôn 唾手可得 (thành ngữ bài này), 陷阱.",
    "pair": "唾手可得",
    "answerPy": "Zhè zhǒng yǒucháng rènwu kànqǐlai shì tuòshǒu-kědé de qián, qíshí hěn kěnéng shì xiànjǐng."
   },
   {
    "promptLang": "vi",
    "prompt": "Dịch vụ miễn phí ngược lại thường thu thập nhiều thông tin hơn dịch vụ trả phí.",
    "answer": "免费服务反倒常常比有偿服务收集更多的个人信息。",
    "note": "Ôn 反倒 (顶石 Bài 1).",
    "pair": "反倒",
    "answerPy": "Miǎnfèi fúwù fǎndào chángcháng bǐ yǒucháng fúwù shōují gèng duō de gèrén xìnxī."
   }
  ]
 },
 {
  "n": 21,
  "zh": "识别",
  "py": "shíbié",
  "pos": "Động từ",
  "vn": "nhận diện, nhận biết",
  "hv": "thức biệt",
  "em": "🧑‍💻",
  "lesson": 1,
  "explain": [
   "Phân biệt, nhận ra (辨别、辨认). Ví dụ sách: 人脸识别 (nhận diện khuôn mặt), 语音识别 (nhận dạng giọng nói). Trong bài: 面部识别技术 — công nghệ nhận diện khuôn mặt.",
   "Văn viết, rất hay gặp trong ngữ cảnh công nghệ: 指纹识别 (vân tay), 识别系统, 自动识别. Còn dùng cho con người: 识别真假 (phân biệt thật giả), 识别骗局 (nhận ra trò lừa). Hán Việt “thức biệt” không dùng — dịch “nhận diện”, “nhận dạng”, “phân biệt”."
  ],
  "usage": "Hay gặp: 人脸识别, 语音识别, 指纹识别, 识别真假, 无法识别.",
  "collo": [
   "人脸识别",
   "语音识别",
   "面部识别技术",
   "识别真假"
  ],
  "ex_zh": "如果联系到最近大热的面部识别技术，不能不让人对其真实目的产生怀疑。",
  "ex_py": "Rúguǒ liánxì dào zuìjìn dà rè de miànbù shíbié jìshù, bù néng bú ràng rén duì qí zhēnshí mùdì chǎnshēng huáiyí.",
  "ex_vn": "Nếu liên hệ với công nghệ nhận diện khuôn mặt đang rất “hot” gần đây, không thể không khiến người ta nghi ngờ mục đích thật của họ.",
  "exList": [
   {
    "zh": "如果联系到最近大热的面部识别技术，不能不让人对其真实目的产生怀疑。",
    "vn": "Nếu liên hệ với công nghệ nhận diện khuôn mặt đang rất “hot” gần đây, không thể không khiến người ta nghi ngờ mục đích thật của họ.",
    "py": "Rúguǒ liánxì dào zuìjìn dà rè de miànbù shíbié jìshù, bù néng bú ràng rén duì qí zhēnshí mùdì chǎnshēng huáiyí."
   },
   {
    "zh": "现在很多小区都装了人脸识别门禁，刷脸就能进门。",
    "vn": "Giờ nhiều khu dân cư đã lắp cửa nhận diện khuôn mặt, quét mặt là vào được.",
    "py": "Xiànzài hěn duō xiǎoqū dōu zhuāng le rénliǎn shíbié mén jìn, shuāliǎn jiù néng jìn mén."
   },
   {
    "zh": "老人往往很难识别网上的虚假广告。",
    "vn": "Người già thường khó nhận ra quảng cáo giả trên mạng.",
    "py": "Lǎorén wǎngwǎng hěn nán shíbié wǎngshang de xūjiǎ guǎnggào."
   }
  ],
  "colloFull": [
   {
    "zh": "人脸识别",
    "vn": "nhận diện khuôn mặt",
    "py": "Rénliǎn shíbié"
   },
   {
    "zh": "语音识别",
    "vn": "nhận dạng giọng nói",
    "py": "Yǔyīn shíbié"
   },
   {
    "zh": "面部识别技术",
    "vn": "công nghệ nhận diện khuôn mặt",
    "py": "Miànbù shíbié jìshù"
   },
   {
    "zh": "识别真假",
    "vn": "phân biệt thật giả",
    "py": "Shíbié zhēnjiǎ"
   },
   {
    "zh": "无法识别",
    "vn": "không nhận diện được",
    "py": "Wúfǎ shíbié"
   }
  ],
  "patterns": [
   {
    "s": "……识别（技术／系统）",
    "m": "(công nghệ / hệ thống) nhận diện …"
   },
   {
    "s": "识别 + 真假／骗局",
    "m": "phân biệt thật giả / nhận ra trò lừa"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhận diện khuôn mặt vừa tiện lợi vừa nguy hiểm; nói đi cũng phải nói lại, không ai có thể sống ngoài công nghệ.",
    "answer": "人脸识别既方便又危险，不过话又说回来，谁也不可能离开科技生活。",
    "note": "Ôn 话又说回来 (顶石 Bài 2).",
    "pair": "话又说回来",
    "answerPy": "Rénliǎn shíbié jì fāngbiàn yòu wēixiǎn, búguò huà yòu shuō huílai, shuí yě bù kěnéng líkāi kējì shēnghuó."
   },
   {
    "promptLang": "vi",
    "prompt": "Hệ thống càng thông minh thì lừa đảo càng khó nhận ra.",
    "answer": "系统越智能，骗局反而越难识别。",
    "note": "越……越…… (HSK 4); 反而 (HSK 5).",
    "pair": "越……越……",
    "answerPy": "Xìtǒng yuè zhìnéng, piànjú fǎn'ér yuè nán shíbié."
   }
  ]
 },
 {
  "n": 22,
  "zh": "骑手",
  "py": "qíshǒu",
  "pos": "Danh từ",
  "vn": "tài xế giao hàng (shipper)",
  "hv": "kỵ thủ",
  "em": "🛵",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa theo bài: người giao đồ ăn đặt ngoài (外卖配送员). Nghĩa gốc: người cưỡi ngựa, kỵ sĩ; hiện nay dùng nhiều nhất cho shipper đi xe máy điện: 外卖骑手, 快递骑手.",
   "Tiếng Việt quen gọi “shipper”, “tài xế giao đồ ăn”. Từ liên quan: 外卖 (đồ ăn đặt ngoài), 配送 (giao hàng), 准时送达 (giao đúng giờ), 点外卖 (gọi đồ ăn)."
  ],
  "usage": "Hay gặp: 外卖骑手, 快递骑手, 给骑手打差评. (từ mở rộng *)",
  "collo": [
   "外卖骑手",
   "给骑手打差评",
   "骑手送餐",
   "骑手超时"
  ],
  "ex_zh": "还有媒体报道过，一位女士因为给外卖骑手打了差评，遭到对方无休止的谩骂和恐吓。",
  "ex_py": "Hái yǒu méitǐ bàodào guò, yí wèi nǚshì yīnwèi gěi wàimài qíshǒu dǎ le chàpíng, zāodào duìfāng wú xiūzhǐ de mànmà hé kǒnghè.",
  "ex_vn": "Còn có báo đưa tin, một chị vì cho shipper đồ ăn đánh giá xấu mà bị đối phương chửi bới, đe doạ không dứt.",
  "exList": [
   {
    "zh": "还有媒体报道过，一位女士因为给外卖骑手打了差评，遭到对方无休止的谩骂和恐吓。",
    "vn": "Còn có báo đưa tin, một chị vì cho shipper đồ ăn đánh giá xấu mà bị đối phương chửi bới, đe doạ không dứt.",
    "py": "Hái yǒu méitǐ bàodào guò, yí wèi nǚshì yīnwèi gěi wàimài qíshǒu dǎ le chàpíng, zāodào duìfāng wú xiūzhǐ de mànmà hé kǒnghè."
   },
   {
    "zh": "雨下得这么大，骑手还是准时把饭送到了。",
    "vn": "Mưa to như vậy mà shipper vẫn giao cơm đúng giờ.",
    "py": "Yǔ xià de zhème dà, qíshǒu háishi zhǔnshí bǎ fàn sòngdào le."
   },
   {
    "zh": "为了多送几单，有的骑手常常闯红灯。",
    "vn": "Để giao thêm được mấy đơn, có shipper thường xuyên vượt đèn đỏ.",
    "py": "Wèile duō sòng jǐ dān, yǒude qíshǒu chángcháng chuǎng hóngdēng."
   }
  ],
  "colloFull": [
   {
    "zh": "外卖骑手",
    "vn": "shipper đồ ăn",
    "py": "Wàimài qíshǒu"
   },
   {
    "zh": "给骑手打差评",
    "vn": "đánh giá xấu cho shipper",
    "py": "Gěi qíshǒu dǎ chàpíng"
   },
   {
    "zh": "骑手送餐",
    "vn": "shipper giao cơm",
    "py": "Qíshǒu sòng cān"
   },
   {
    "zh": "骑手超时",
    "vn": "shipper giao trễ",
    "py": "Qíshǒu chāo shí"
   },
   {
    "zh": "专职骑手",
    "vn": "shipper chuyên nghiệp",
    "py": "Zhuān zhí qíshǒu"
   }
  ],
  "patterns": [
   {
    "s": "外卖／快递 + 骑手",
    "m": "shipper đồ ăn / chuyển phát"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Shipper bị thời gian khống chế, vì giao nhanh mà thậm chí bất chấp an toàn.",
    "answer": "骑手被时间绑架，为了送得快，甚至连安全都不顾了。",
    "note": "Ôn 被……绑架 (điểm 8 bài này).",
    "pair": "被……绑架",
    "answerPy": "Qíshǒu bèi shíjiān bǎngjià, wèile sòng de kuài, shènzhì lián ānquán dōu búgù le."
   },
   {
    "promptLang": "vi",
    "prompt": "Vào giờ cao điểm, những shipper chạy khắp phố đâu có thiếu.",
    "answer": "在用餐高峰时段，满街跑的骑手有的是。",
    "note": "Ôn 有的是 (顶石 Bài 7).",
    "pair": "有的是",
    "answerPy": "Zài yòng cān gāofēng shíduàn, mǎn jiē pǎo de qíshǒu yǒudeshì."
   }
  ]
 },
 {
  "n": 23,
  "zh": "差评",
  "py": "chàpíng",
  "pos": "Danh từ",
  "vn": "đánh giá xấu (1 sao)",
  "hv": "sai bình",
  "em": "👎",
  "lesson": 1,
  "explain": [
   "Lời đánh giá không tốt (不好的评价). Ví dụ sách: 给差评, 打差评 — cho đánh giá xấu. Trái nghĩa: 好评 (đánh giá tốt), 中评 (trung bình). Trong bài: 一位女士因为给外卖骑手打了差评 — vì cho shipper đánh giá xấu.",
   "Đọc chà (差 = kém), không đọc chā (差别) hay chāi (出差). Động từ đi kèm: 给 / 打 + 差评; 收到 / 遭到差评; 差评率 (tỉ lệ đánh giá xấu). Tiếng Việt hay nói “đánh giá 1 sao”, “cho review xấu”."
  ],
  "usage": "Hay gặp: 给差评, 打差评, 收到差评, 好评 ↔ 差评. (từ mở rộng *)",
  "collo": [
   "给差评",
   "打差评",
   "收到差评",
   "差评率"
  ],
  "ex_zh": "还有媒体报道过，一位女士因为给外卖骑手打了差评，遭到对方无休止的谩骂和恐吓。",
  "ex_py": "Hái yǒu méitǐ bàodào guò, yí wèi nǚshì yīnwèi gěi wàimài qíshǒu dǎ le chàpíng, zāodào duìfāng wú xiūzhǐ de mànmà hé kǒnghè.",
  "ex_vn": "Còn có báo đưa tin, một chị vì cho shipper đồ ăn đánh giá xấu mà bị đối phương chửi bới, đe doạ không dứt.",
  "exList": [
   {
    "zh": "还有媒体报道过，一位女士因为给外卖骑手打了差评，遭到对方无休止的谩骂和恐吓。",
    "vn": "Còn có báo đưa tin, một chị vì cho shipper đồ ăn đánh giá xấu mà bị đối phương chửi bới, đe doạ không dứt.",
    "py": "Hái yǒu méitǐ bàodào guò, yí wèi nǚshì yīnwèi gěi wàimài qíshǒu dǎ le chàpíng, zāodào duìfāng wú xiūzhǐ de mànmà hé kǒnghè."
   },
   {
    "zh": "这家店的菜又贵又难吃，难怪差评这么多。",
    "vn": "Đồ ăn quán này vừa đắt vừa dở, thảo nào nhiều đánh giá xấu đến thế.",
    "py": "Zhè jiā diàn de cài yòu guì yòu nán chī, nánguài chàpíng zhème duō."
   },
   {
    "zh": "有的商家为了删掉差评，不停地给顾客打电话。",
    "vn": "Có người bán để xoá đánh giá xấu mà gọi điện cho khách liên tục.",
    "py": "Yǒude shāngjiā wèile shāndiào chàpíng, bù tíng de gěi gùkè dǎdiànhuà."
   }
  ],
  "colloFull": [
   {
    "zh": "给差评",
    "vn": "cho đánh giá xấu",
    "py": "Gěi chàpíng"
   },
   {
    "zh": "打差评",
    "vn": "đánh giá xấu",
    "py": "Dǎ chàpíng"
   },
   {
    "zh": "收到差评",
    "vn": "nhận đánh giá xấu",
    "py": "Shōudào chàpíng"
   },
   {
    "zh": "差评率",
    "vn": "tỉ lệ đánh giá xấu",
    "py": "Chàpíng lǜ"
   },
   {
    "zh": "好评如潮",
    "vn": "khen ngợi tới tấp",
    "py": "Hǎopíng rú cháo"
   }
  ],
  "patterns": [
   {
    "s": "给／打 + 差评",
    "m": "cho đánh giá xấu"
   },
   {
    "s": "收到／遭到 + 差评",
    "m": "nhận phải đánh giá xấu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người cho đánh giá xấu xong lại bị trả đũa, vì thế nhiều người dù không hài lòng cũng chẳng buồn đánh giá.",
    "answer": "有人打了差评以后遭到报复，所以很多人即使不满意也懒得评价了。",
    "note": "Ôn 懒得 (từ mới bài này).",
    "pair": "懒得",
    "answerPy": "Yǒurén dǎ le chàpíng yǐhòu zāodào bào fù, suǒyǐ hěn duō rén jíshǐ bù mǎnyì yě lǎnde píngjià le."
   },
   {
    "promptLang": "vi",
    "prompt": "Tỉ lệ đánh giá xấu cao như vậy, xét cho cùng là do chất lượng phục vụ.",
    "answer": "差评率这么高，说到底还是服务质量的问题。",
    "note": "Ôn 说到底 (顶石 Bài 6).",
    "pair": "说到底",
    "answerPy": "Chàpíng lǜ zhème gāo, shuō dàodǐ háishi fúwù zhìliàng de wèntí."
   }
  ]
 },
 {
  "n": 24,
  "zh": "休止",
  "py": "xiūzhǐ",
  "pos": "Động từ",
  "vn": "ngừng, dừng",
  "hv": "hưu chỉ",
  "em": "⏸️",
  "lesson": 1,
  "explain": [
   "Dừng lại (停止). Cụm hay gặp nhất: 无休止 = không ngớt, dai dẳng, không bao giờ dứt (没完没了，一直不停). Trong bài: 遭到对方无休止的谩骂和恐吓 — bị chửi bới, đe doạ không ngớt.",
   "Văn viết. Ngoài 无休止(地 / 的), còn: 休止符 (dấu lặng trong âm nhạc), 永无休止 (mãi không dứt). 无休止 thường đi với điều tiêu cực: 争吵, 加班, 抱怨, 骚扰."
  ],
  "usage": "Hay gặp: 无休止的 + N, 无休止地 + V, 永无休止, 休止符. (từ mở rộng *)",
  "collo": [
   "无休止的谩骂",
   "无休止地加班",
   "无休止的争吵",
   "永无休止"
  ],
  "ex_zh": "还有媒体报道过，一位女士因为给外卖骑手打了差评，遭到对方无休止的谩骂和恐吓。",
  "ex_py": "Hái yǒu méitǐ bàodào guò, yí wèi nǚshì yīnwèi gěi wàimài qíshǒu dǎ le chàpíng, zāodào duìfāng wú xiūzhǐ de mànmà hé kǒnghè.",
  "ex_vn": "Còn có báo đưa tin, một chị vì cho shipper đồ ăn đánh giá xấu mà bị đối phương chửi bới, đe doạ không dứt.",
  "exList": [
   {
    "zh": "还有媒体报道过，一位女士因为给外卖骑手打了差评，遭到对方无休止的谩骂和恐吓。",
    "vn": "Còn có báo đưa tin, một chị vì cho shipper đồ ăn đánh giá xấu mà bị đối phương chửi bới, đe doạ không dứt.",
    "py": "Hái yǒu méitǐ bàodào guò, yí wèi nǚshì yīnwèi gěi wàimài qíshǒu dǎ le chàpíng, zāodào duìfāng wú xiūzhǐ de mànmà hé kǒnghè."
   },
   {
    "zh": "无休止的加班让他的身体越来越差。",
    "vn": "Tăng ca triền miên khiến sức khoẻ anh ấy ngày càng kém.",
    "py": "Wú xiūzhǐ de jiābān ràng tā de shēntǐ yuèláiyuè chà."
   },
   {
    "zh": "与其无休止地争论下去，不如先听听专家的意见。",
    "vn": "Thay vì tranh cãi mãi không dứt, chi bằng trước hết nghe ý kiến chuyên gia.",
    "py": "Yǔqí wú xiūzhǐ de zhēnglùn xiàqu, bùrú xiān tīngting zhuānjiā de yìjiàn."
   }
  ],
  "colloFull": [
   {
    "zh": "无休止的谩骂",
    "vn": "những lời chửi rủa không ngớt",
    "py": "Wú xiūzhǐ de mànmà"
   },
   {
    "zh": "无休止地加班",
    "vn": "tăng ca triền miên",
    "py": "Wú xiūzhǐ de jiābān"
   },
   {
    "zh": "无休止的争吵",
    "vn": "cãi vã không dứt",
    "py": "Wú xiūzhǐ de zhēngchǎo"
   },
   {
    "zh": "永无休止",
    "vn": "mãi không dứt",
    "py": "Yǒng wú xiūzhǐ"
   },
   {
    "zh": "休止符",
    "vn": "dấu lặng",
    "py": "Xiūzhǐ fú"
   }
  ],
  "patterns": [
   {
    "s": "无休止的 + N／无休止地 + V",
    "m": "… không ngớt"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những cuộc gọi rác không ngớt làm tôi bực đến mức không muốn dùng điện thoại nữa.",
    "answer": "无休止的骚扰电话让我烦到了不想用手机的地步。",
    "note": "Ôn 到……的地步 (điểm 1), 骚扰.",
    "pair": "到……的地步",
    "answerPy": "Wú xiūzhǐ de sāorǎo diànhuà ràng wǒ fán dào le bù xiǎng yòng shǒujī de dìbù."
   },
   {
    "promptLang": "vi",
    "prompt": "Hai người cãi nhau không dứt như vậy thì chẳng giải quyết được gì, chi bằng mỗi người nhường một bước.",
    "answer": "两个人这样无休止地吵下去解决不了问题，不妨各让一步。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨",
    "answerPy": "Liǎng gè rén zhèyàng wú xiūzhǐ de chǎo xiàqu jiějué bù le wèntí, bùfáng gè ràng yí bù."
   }
  ]
 },
 {
  "n": 25,
  "zh": "谩骂",
  "py": "mànmà",
  "pos": "Động từ",
  "vn": "chửi bới, mạt sát",
  "hv": "mạn mạ",
  "em": "🤬",
  "lesson": 1,
  "explain": [
   "Chửi rủa tuỳ tiện, bừa bãi (随意乱骂). Trong bài: 遭到对方无休止的谩骂和恐吓 — bị chửi bới, đe doạ không ngớt.",
   "Văn viết, nặng hơn 骂: 谩 = khinh nhờn, coi thường → chửi bới thiếu tôn trọng. Hay làm danh từ sau 遭到 / 受到 / 面对: 遭到谩骂, 网络谩骂 (chửi bới trên mạng). Đừng nhầm 谩 (màn) với 漫 (màn — 漫画) hay 慢."
  ],
  "usage": "Hay gặp: 遭到谩骂, 恶意谩骂, 网络谩骂, 谩骂和恐吓. (từ mở rộng *)",
  "collo": [
   "遭到谩骂",
   "恶意谩骂",
   "网络谩骂",
   "谩骂和恐吓"
  ],
  "ex_zh": "还有媒体报道过，一位女士因为给外卖骑手打了差评，遭到对方无休止的谩骂和恐吓。",
  "ex_py": "Hái yǒu méitǐ bàodào guò, yí wèi nǚshì yīnwèi gěi wàimài qíshǒu dǎ le chàpíng, zāodào duìfāng wú xiūzhǐ de mànmà hé kǒnghè.",
  "ex_vn": "Còn có báo đưa tin, một chị vì cho shipper đồ ăn đánh giá xấu mà bị đối phương chửi bới, đe doạ không dứt.",
  "exList": [
   {
    "zh": "还有媒体报道过，一位女士因为给外卖骑手打了差评，遭到对方无休止的谩骂和恐吓。",
    "vn": "Còn có báo đưa tin, một chị vì cho shipper đồ ăn đánh giá xấu mà bị đối phương chửi bới, đe doạ không dứt.",
    "py": "Hái yǒu méitǐ bàodào guò, yí wèi nǚshì yīnwèi gěi wàimài qíshǒu dǎ le chàpíng, zāodào duìfāng wú xiūzhǐ de mànmà hé kǒnghè."
   },
   {
    "zh": "这位歌手只是说错了一句话，就在网上遭到了大量的谩骂。",
    "vn": "Ca sĩ này chỉ nói sai một câu đã bị chửi bới hàng loạt trên mạng.",
    "py": "Zhè wèi gēshǒu zhǐshì shuōcuò le yí jù huà, jiù zài wǎngshang zāodào le dàliàng de mànmà."
   },
   {
    "zh": "批评可以，但不能变成人身谩骂。",
    "vn": "Phê bình thì được, nhưng không được biến thành mạt sát cá nhân.",
    "py": "Pīpíng kěyǐ, dàn bù néng biànchéng rénshēn mànmà."
   }
  ],
  "colloFull": [
   {
    "zh": "遭到谩骂",
    "vn": "bị chửi bới",
    "py": "Zāodào mànmà"
   },
   {
    "zh": "恶意谩骂",
    "vn": "chửi rủa ác ý",
    "py": "È yì mànmà"
   },
   {
    "zh": "网络谩骂",
    "vn": "chửi bới trên mạng",
    "py": "Wǎngluò mànmà"
   },
   {
    "zh": "谩骂和恐吓",
    "vn": "chửi bới và đe doạ",
    "py": "Mànmà hé kǒnghè"
   },
   {
    "zh": "互相谩骂",
    "vn": "chửi rủa lẫn nhau",
    "py": "Hùxiāng mànmà"
   }
  ],
  "patterns": [
   {
    "s": "遭到／受到 + 谩骂",
    "m": "bị chửi bới"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chửi bới không giải quyết được vấn đề, ngược lại còn khiến mâu thuẫn ngày càng gay gắt.",
    "answer": "谩骂解决不了问题，反而会让矛盾越发严重。",
    "note": "Ôn 越发 (顶石 Bài 2).",
    "pair": "越发",
    "answerPy": "Mànmà jiějué bù le wèntí, fǎn'ér huì ràng máodùn yuèfā yánzhòng."
   },
   {
    "promptLang": "vi",
    "prompt": "Đối mặt với lời chửi bới trên mạng, anh ấy chọn im lặng; suy cho cùng tranh cãi với người lạ thì có ích gì.",
    "answer": "面对网上的谩骂，他选择了沉默，毕竟何必跟陌生人争吵呢？",
    "note": "Ôn 何必 (顶石 Bài 8).",
    "pair": "何必",
    "answerPy": "Miànduì wǎngshang de mànmà, tā xuǎnzé le chénmò, bìjìng hébì gēn mòshēngrén zhēngchǎo ne?"
   }
  ]
 },
 {
  "n": 26,
  "zh": "恐吓",
  "py": "kǒnghè",
  "pos": "Động từ",
  "vn": "đe doạ, hăm doạ",
  "hv": "khủng hách",
  "em": "😱",
  "lesson": 1,
  "explain": [
   "Uy hiếp người khác, làm cho sợ (威胁人，使害怕). Ví dụ sách: 恐吓信 (thư đe doạ), 恐吓电话 (cuộc gọi đe doạ).",
   "Văn viết, sắc thái pháp lý: 恐吓他人 có thể phạm pháp. Đọc kǒnghè — 吓 ở đây đọc hè (như 恫吓), còn 吓一跳 / 吓坏了 đọc xià. Gần nghĩa: 威胁 (uy hiếp — rộng hơn, cả nghĩa “mối đe doạ”), 吓唬 (doạ cho sợ — khẩu ngữ, nhẹ)."
  ],
  "usage": "Hay gặp: 恐吓信, 恐吓电话, 受到恐吓, 谩骂和恐吓.",
  "collo": [
   "恐吓信",
   "恐吓电话",
   "受到恐吓",
   "恐吓他人"
  ],
  "ex_zh": "还有媒体报道过，一位女士因为给外卖骑手打了差评，遭到对方无休止的谩骂和恐吓。",
  "ex_py": "Hái yǒu méitǐ bàodào guò, yí wèi nǚshì yīnwèi gěi wàimài qíshǒu dǎ le chàpíng, zāodào duìfāng wú xiūzhǐ de mànmà hé kǒnghè.",
  "ex_vn": "Còn có báo đưa tin, một chị vì cho shipper đồ ăn đánh giá xấu mà bị đối phương chửi bới, đe doạ không dứt.",
  "exList": [
   {
    "zh": "还有媒体报道过，一位女士因为给外卖骑手打了差评，遭到对方无休止的谩骂和恐吓。",
    "vn": "Còn có báo đưa tin, một chị vì cho shipper đồ ăn đánh giá xấu mà bị đối phương chửi bới, đe doạ không dứt.",
    "py": "Hái yǒu méitǐ bàodào guò, yí wèi nǚshì yīnwèi gěi wàimài qíshǒu dǎ le chàpíng, zāodào duìfāng wú xiūzhǐ de mànmà hé kǒnghè."
   },
   {
    "zh": "他接到一个恐吓电话，对方要他马上转账。",
    "vn": "Anh ấy nhận được một cuộc gọi đe doạ, đối phương bắt anh chuyển khoản ngay.",
    "py": "Tā jiēdào yí gè kǒnghè diànhuà, duìfāng yào tā mǎshàng zhuǎnzhàng."
   },
   {
    "zh": "受到恐吓以后，她立刻报了警。",
    "vn": "Sau khi bị đe doạ, cô ấy lập tức báo cảnh sát.",
    "py": "Shòudào kǒnghè yǐhòu, tā lìkè bào le jǐng."
   }
  ],
  "colloFull": [
   {
    "zh": "恐吓信",
    "vn": "thư đe doạ",
    "py": "Kǒnghè xìn"
   },
   {
    "zh": "恐吓电话",
    "vn": "cuộc gọi đe doạ",
    "py": "Kǒnghè diànhuà"
   },
   {
    "zh": "受到恐吓",
    "vn": "bị đe doạ",
    "py": "Shòudào kǒnghè"
   },
   {
    "zh": "恐吓他人",
    "vn": "đe doạ người khác",
    "py": "Kǒnghè tārén"
   },
   {
    "zh": "威胁恐吓",
    "vn": "uy hiếp, đe doạ",
    "py": "Wēixié kǒnghè"
   }
  ],
  "patterns": [
   {
    "s": "受到／遭到 + 恐吓",
    "m": "bị đe doạ"
   },
   {
    "s": "恐吓 + 信／电话",
    "m": "thư / cuộc gọi đe doạ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Gặp phải đe doạ thì nhất định phải báo cảnh sát, tuyệt đối đừng giữ trong lòng.",
    "answer": "遇到恐吓一定要报警，切勿自己憋在心里。",
    "note": "Ôn 切勿 (điểm 9 bài này).",
    "pair": "切勿",
    "answerPy": "Yùdào kǒnghè yídìng yào bàojǐng, qièwù zìjǐ biē zài xīnli."
   },
   {
    "promptLang": "vi",
    "prompt": "Hắn ta dựa vào việc biết địa chỉ nhà tôi mà nhiều lần đe doạ tôi.",
    "answer": "他仗着知道我家的地址，三番五次地恐吓我。",
    "note": "Ôn 仗着 (điểm 6 bài này).",
    "pair": "仗着",
    "answerPy": "Tā zhàngzhe zhīdao wǒ jiā de dìzhǐ, sānfān wǔcì de kǒnghè wǒ."
   }
  ]
 },
 {
  "n": 27,
  "zh": "韭菜",
  "py": "jiǔcài",
  "pos": "Danh từ",
  "vn": "hẹ; (bóng) người bị “gặt”, “cừu non”",
  "hv": "cửu thái",
  "em": "🌱",
  "lesson": 1,
  "explain": [
   "Nghĩa gốc: cây hẹ — một loại rau thường gặp (一种常见蔬菜). Chú thích của sách: hẹ chỉ cần khi thu hoạch không nhổ cả rễ thì vẫn mọc lại liên tục; vì thế dùng ví những người chơi chứng khoán: lớp này thua lỗ rời đi, lớp mới lại liên tục nhảy vào, bị tư bản “cắt” hết lứa này đến lứa khác.",
   "Tiếng lóng mạng rất phổ biến: 当韭菜 (làm “hẹ”, bị gặt), 割韭菜 (cắt hẹ = trục lợi từ đám đông non tay). Tiếng Việt gần nhất: “cừu non”, “bị lùa gà”, “làm con mồi”. Trong bài: 别当了韭菜还不自知 — đừng bị gặt mà vẫn không hay biết."
  ],
  "usage": "Hay gặp: 当韭菜, 割韭菜, 被割韭菜; nghĩa đen: 韭菜饺子, 韭菜炒鸡蛋. (từ mở rộng *)",
  "collo": [
   "当韭菜",
   "割韭菜",
   "被割了韭菜",
   "韭菜饺子"
  ],
  "ex_zh": "别当了韭菜还不自知。",
  "ex_py": "Bié dāng le jiǔcài hái bú zìzhī.",
  "ex_vn": "Đừng làm “hẹ” cho người ta gặt mà vẫn không hay biết.",
  "exList": [
   {
    "zh": "别当了韭菜还不自知。",
    "vn": "Đừng làm “hẹ” cho người ta gặt mà vẫn không hay biết.",
    "py": "Bié dāng le jiǔcài hái bú zìzhī."
   },
   {
    "zh": "妈妈包的韭菜饺子是我最爱吃的。",
    "vn": "Sủi cảo nhân hẹ mẹ gói là món tôi thích ăn nhất.",
    "py": "Māma bāo de jiǔcài jiǎozi shì wǒ zuì ài chī de."
   },
   {
    "zh": "他什么都不懂就跟着别人炒股，结果被人割了韭菜。",
    "vn": "Anh ta chẳng hiểu gì mà cứ theo người ta chơi chứng khoán, kết quả bị “gặt” sạch.",
    "py": "Tā shénme dōu bù dǒng jiù gēnzhe biérén chǎo gǔ, jiéguǒ bèi rén gē le jiǔcài."
   }
  ],
  "colloFull": [
   {
    "zh": "当韭菜",
    "vn": "làm “hẹ”, bị gặt",
    "py": "Dāng jiǔcài"
   },
   {
    "zh": "割韭菜",
    "vn": "cắt hẹ, lùa gà",
    "py": "Gē jiǔcài"
   },
   {
    "zh": "被割了韭菜",
    "vn": "bị gặt mất",
    "py": "Bèi gē le jiǔcài"
   },
   {
    "zh": "韭菜饺子",
    "vn": "sủi cảo nhân hẹ",
    "py": "Jiǔcài jiǎozi"
   },
   {
    "zh": "韭菜炒鸡蛋",
    "vn": "trứng xào hẹ",
    "py": "Jiǔcài chǎo jīdàn"
   }
  ],
  "patterns": [
   {
    "s": "当（了）韭菜",
    "m": "bị làm “hẹ”"
   },
   {
    "s": "割 + 某人的 + 韭菜",
    "m": "“gặt” ai đó"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người nghĩ mình đang kiếm tiền, đâu ngờ đã bị “gặt” từ lâu.",
    "answer": "有人以为自己在赚钱，殊不知早就被人割了韭菜。",
    "note": "Ôn 殊不知 (điểm 3 bài này).",
    "pair": "殊不知",
    "answerPy": "Yǒurén yǐwéi zìjǐ zài zhuànqián, shūbùzhī zǎojiù bèi rén gē le jiǔcài."
   },
   {
    "promptLang": "vi",
    "prompt": "Bị lừa một lần là bài học cho lần sau, đừng làm “hẹ” cho người ta gặt nữa.",
    "answer": "被骗一次就是前车之鉴，别再当韭菜了。",
    "note": "Ôn 前车之鉴 (thành ngữ bài này).",
    "pair": "前车之鉴",
    "answerPy": "Bèi piàn yí cì jiùshì qiánchēzhījiàn, bié zài dāng jiǔcài le."
   }
  ]
 },
 {
  "n": 28,
  "zh": "大佬",
  "py": "dàlǎo",
  "pos": "Danh từ",
  "vn": "ông trùm, “đại ca”, người có tầm ảnh hưởng",
  "hv": "đại lão",
  "em": "🕴️",
  "lesson": 1,
  "explain": [
   "Sách: từ phương ngữ (tiếng Quảng Đông), nghĩa “anh cả, đại ca”; cũng chỉ người có ảnh hưởng lớn trong một ngành, lĩnh vực (方言词，老大、大哥的意思，也用来指在某行业或领域内有巨大影响力的人). Ví dụ sách: 商业大佬, 行业大佬.",
   "Khẩu ngữ, báo mạng; sắc thái nể phục hoặc hơi châm biếm tuỳ ngữ cảnh. Trong bài: 电商大佬们借着大数据的东风 — các ông trùm thương mại điện tử. Tiếng Việt: “ông trùm”, “ông lớn”, “cá mập”. Trên mạng 大佬 còn dùng để khen ai đó giỏi (大佬，求带！)."
  ],
  "usage": "Hay gặp: 电商大佬, 商业大佬, 行业大佬, 科技大佬. (từ mở rộng *)",
  "collo": [
   "电商大佬",
   "商业大佬",
   "行业大佬",
   "科技大佬"
  ],
  "ex_zh": "电商大佬们借着大数据的东风，可能比你更懂你自己。",
  "ex_py": "Diànshāng dàlǎo men jièzhe dà shùjù de dōngfēng, kěnéng bǐ nǐ gèng dǒng nǐ zìjǐ.",
  "ex_vn": "Các ông trùm thương mại điện tử “mượn gió đông” dữ liệu lớn, có khi còn hiểu bạn hơn chính bạn.",
  "exList": [
   {
    "zh": "电商大佬们借着大数据的东风，可能比你更懂你自己。",
    "vn": "Các ông trùm thương mại điện tử “mượn gió đông” dữ liệu lớn, có khi còn hiểu bạn hơn chính bạn.",
    "py": "Diànshāng dàlǎo men jièzhe dà shùjù de dōngfēng, kěnéng bǐ nǐ gèng dǒng nǐ zìjǐ."
   },
   {
    "zh": "这次论坛请来了好几位互联网行业的大佬。",
    "vn": "Diễn đàn lần này mời được mấy “ông lớn” ngành Internet.",
    "py": "Zhè cì lùntán qǐnglái le hǎojǐ wèi hùliánwǎng hángyè de dàlǎo."
   },
   {
    "zh": "他从一个小店员做起，十年后成了餐饮业的大佬。",
    "vn": "Anh ấy khởi đầu từ một nhân viên bán hàng nhỏ, mười năm sau thành ông trùm ngành ăn uống.",
    "py": "Tā cóng yí gè xiǎo diànyuán zuòqǐ, shí nián hòu chéng le cān yǐn yè de dàlǎo."
   }
  ],
  "colloFull": [
   {
    "zh": "电商大佬",
    "vn": "ông trùm thương mại điện tử",
    "py": "Diànshāng dàlǎo"
   },
   {
    "zh": "商业大佬",
    "vn": "ông lớn giới kinh doanh",
    "py": "Shāngyè dàlǎo"
   },
   {
    "zh": "行业大佬",
    "vn": "ông trùm trong ngành",
    "py": "Hángyè dàlǎo"
   },
   {
    "zh": "科技大佬",
    "vn": "ông lớn công nghệ",
    "py": "Kējì dàlǎo"
   },
   {
    "zh": "各路大佬",
    "vn": "các “cao nhân” khắp nơi",
    "py": "Gè lù dàlǎo"
   }
  ],
  "patterns": [
   {
    "s": "……（行业）+ 大佬",
    "m": "ông trùm ngành …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Các ông lớn công nghệ đóng vai trò cực kỳ quan trọng trong cuộc sống của chúng ta.",
    "answer": "科技大佬们在我们的生活中扮演着举足轻重的角色。",
    "note": "Ôn 扮演……的角色, 举足轻重 (顶石 Bài 9).",
    "pair": "扮演……的角色",
    "answerPy": "Kējì dàlǎo men zài wǒmen de shēnghuó zhōng bànyǎn zhe jǔzú-qīngzhòng de juésè."
   },
   {
    "promptLang": "vi",
    "prompt": "Không phải ông lớn nào cũng thành công trong một sớm một chiều.",
    "answer": "并非每个大佬都是一朝一夕成功的。",
    "note": "Ôn 并非 (顶石 Bài 1), 一朝一夕 (顶石 Bài 9).",
    "pair": "并非",
    "answerPy": "Bìngfēi měi gè dàlǎo dōu shì yì cháo yì xī chénggōng de."
   }
  ]
 },
 {
  "n": 29,
  "zh": "殊不知",
  "py": "shūbùzhī",
  "pos": "Động từ",
  "vn": "đâu ngờ, nào hay biết",
  "hv": "thù bất tri",
  "em": "😳",
  "lesson": 1,
  "explain": [
   "Sách: vậy mà không biết; đâu ngờ (竟不知道；竟没想到). Dùng để sửa lại một nhận thức sai — của người khác hoặc của chính mình. Xem kỹ điểm ngữ pháp 3.",
   "Văn viết. Thường đứng đầu vế sau, trước nó là vế nêu suy nghĩ sai (有人以为…… / 我以为……), sau nó là sự thật: 殊不知 + sự thật. Tiếng Việt: “đâu ngờ”, “nào biết đâu”, “có biết đâu rằng”."
  ],
  "usage": "Hay gặp: (有人)以为……，殊不知……. (từ mở rộng *)",
  "collo": [
   "以为……，殊不知……",
   "殊不知早已……",
   "殊不知事实恰恰相反",
   "殊不知危险就在身边"
  ],
  "ex_zh": "当我们享受着线上购物的便利时，殊不知我们的生活方式、个人偏好乃至通讯地址都被大数据平台悉数掌握。",
  "ex_py": "Dāng wǒmen xiǎngshòu zhe xiànshàng gòuwù de biànlì shí, shūbùzhī wǒmen de shēnghuó fāngshì, gèrén piānhào nǎizhì tōngxùn dìzhǐ dōu bèi dà shùjù píngtái xīshù zhǎngwò.",
  "ex_vn": "Khi ta đang tận hưởng sự tiện lợi của mua sắm trực tuyến, đâu ngờ lối sống, sở thích, thậm chí địa chỉ liên lạc của mình đều đã bị các nền tảng dữ liệu lớn nắm trọn.",
  "exList": [
   {
    "zh": "当我们享受着线上购物的便利时，殊不知我们的生活方式、个人偏好乃至通讯地址都被大数据平台悉数掌握。",
    "vn": "Khi ta đang tận hưởng sự tiện lợi của mua sắm trực tuyến, đâu ngờ lối sống, sở thích, thậm chí địa chỉ liên lạc của mình đều đã bị các nền tảng dữ liệu lớn nắm trọn.",
    "py": "Dāng wǒmen xiǎngshòu zhe xiànshàng gòuwù de biànlì shí, shūbùzhī wǒmen de shēnghuó fāngshì, gèrén piānhào nǎizhì tōngxùn dìzhǐ dōu bèi dà shùjù píngtái xīshù zhǎngwò."
   },
   {
    "zh": "很多人以为删除了照片就安全了，殊不知云端还保存着备份。",
    "vn": "Nhiều người tưởng xoá ảnh là an toàn, đâu ngờ trên đám mây vẫn còn lưu bản sao.",
    "py": "Hěn duō rén yǐwéi shān chúle zhàopiàn jiù ānquán le, shūbùzhī yún duān hái bǎo cúnzhe bèifèn."
   },
   {
    "zh": "他以为装病就能逃过考试，殊不知老师早就看出来了。",
    "vn": "Cậu ta tưởng giả ốm là thoát được kỳ thi, đâu ngờ thầy đã nhìn ra từ lâu.",
    "py": "Tā yǐwéi zhuāng bìng jiù néng táo guò kǎoshì, shūbùzhī lǎoshī zǎojiù kàn chūlai le."
   }
  ],
  "colloFull": [
   {
    "zh": "以为……，殊不知……",
    "vn": "cứ tưởng…, đâu ngờ…",
    "py": "Yǐwéi……, shūbùzhī……"
   },
   {
    "zh": "殊不知早已……",
    "vn": "đâu ngờ đã … từ lâu",
    "py": "Shūbùzhī zǎoyǐ……"
   },
   {
    "zh": "殊不知事实恰恰相反",
    "vn": "đâu ngờ sự thật hoàn toàn ngược lại",
    "py": "Shūbùzhī shìshí qiàqià xiāngfǎn"
   },
   {
    "zh": "殊不知危险就在身边",
    "vn": "đâu ngờ nguy hiểm ở ngay bên cạnh",
    "py": "Shūbùzhī wēixiǎn jiù zài shēnbiān"
   },
   {
    "zh": "殊不知这只是开始",
    "vn": "đâu biết đó mới chỉ là khởi đầu",
    "py": "Shūbùzhī zhè zhǐshì kāishǐ"
   }
  ],
  "patterns": [
   {
    "s": "以为 A，殊不知 B",
    "m": "cứ tưởng A, đâu ngờ B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người cho rằng tải ứng dụng miễn phí thì chẳng mất gì, đâu ngờ cái giá phải trả là thông tin cá nhân.",
    "answer": "有人以为下载免费软件没什么损失，殊不知代价就是个人信息。",
    "note": "Khung 以为……殊不知…… (điểm 3).",
    "pair": "以为",
    "answerPy": "Yǒurén yǐwéi xiàzài miǎnfèi ruǎnjiàn méi shénme sǔnshī, shūbùzhī dàijià jiùshì gèrén xìnxī."
   },
   {
    "promptLang": "vi",
    "prompt": "Bọn trẻ tưởng nói dối thì có thể giấu được, đâu ngờ bố mẹ đã biết từ lâu; như thế thì khổ gì phải nói dối.",
    "answer": "孩子以为撒谎能瞒过去，殊不知父母早就知道了，何苦呢？",
    "note": "Ôn 何苦 (顶石 Bài 3).",
    "pair": "何苦",
    "answerPy": "Háizi yǐwéi sāhuǎng néng mán guòqu, shūbùzhī fùmǔ zǎojiù zhīdao le, hékǔ ne?"
   }
  ]
 },
 {
  "n": 30,
  "zh": "偏好",
  "py": "piānhào",
  "pos": "Động từ",
  "vn": "đặc biệt ưa thích; sở thích, thiên hướng",
  "hv": "thiên hiếu",
  "em": "❤️",
  "lesson": 1,
  "explain": [
   "Đặc biệt yêu thích một thứ gì đó (对某种事物特别爱好). Ví dụ sách: 他偏好京剧 (ông ấy đặc biệt mê kinh kịch); 不能凭个人偏好处理问题 (không thể dựa vào sở thích cá nhân để xử lý vấn đề) — câu sau dùng như danh từ.",
   "Đọc piānhào (好 thanh 4 = ưa thích, như 爱好, 喜好). 偏 = lệch về một phía → thích nghiêng hẳn về một thứ. Trong bài: 个人偏好 — sở thích cá nhân (thứ mà dữ liệu lớn rất muốn biết). Văn viết; khẩu ngữ hay nói 特别喜欢 / 爱."
  ],
  "usage": "Hay gặp: 个人偏好, 消费偏好, 偏好 + N, 凭个人偏好. (từ mở rộng *)",
  "collo": [
   "个人偏好",
   "消费偏好",
   "偏好京剧",
   "阅读偏好"
  ],
  "ex_zh": "当我们享受着线上购物的便利时，殊不知我们的生活方式、个人偏好乃至通讯地址都被大数据平台悉数掌握。",
  "ex_py": "Dāng wǒmen xiǎngshòu zhe xiànshàng gòuwù de biànlì shí, shūbùzhī wǒmen de shēnghuó fāngshì, gèrén piānhào nǎizhì tōngxùn dìzhǐ dōu bèi dà shùjù píngtái xīshù zhǎngwò.",
  "ex_vn": "Khi ta đang tận hưởng sự tiện lợi của mua sắm trực tuyến, đâu ngờ lối sống, sở thích, thậm chí địa chỉ liên lạc của mình đều đã bị các nền tảng dữ liệu lớn nắm trọn.",
  "exList": [
   {
    "zh": "当我们享受着线上购物的便利时，殊不知我们的生活方式、个人偏好乃至通讯地址都被大数据平台悉数掌握。",
    "vn": "Khi ta đang tận hưởng sự tiện lợi của mua sắm trực tuyến, đâu ngờ lối sống, sở thích, thậm chí địa chỉ liên lạc của mình đều đã bị các nền tảng dữ liệu lớn nắm trọn.",
    "py": "Dāng wǒmen xiǎngshòu zhe xiànshàng gòuwù de biànlì shí, shūbùzhī wǒmen de shēnghuó fāngshì, gèrén piānhào nǎizhì tōngxùn dìzhǐ dōu bèi dà shùjù píngtái xīshù zhǎngwò."
   },
   {
    "zh": "爷爷偏好京剧，每天早上都要听上一段。",
    "vn": "Ông nội rất mê kinh kịch, sáng nào cũng phải nghe một đoạn.",
    "py": "Yéye piānhào jīngjù, měitiān zǎoshang dōu yào tīng shàng yí duàn."
   },
   {
    "zh": "选拔人才不能凭个人偏好，而要看实际能力。",
    "vn": "Tuyển chọn nhân tài không thể dựa vào sở thích cá nhân mà phải xem năng lực thực tế.",
    "py": "Xuǎnbá réncái bù néng píng gèrén piānhào, ér yào kàn shíjì nénglì."
   }
  ],
  "colloFull": [
   {
    "zh": "个人偏好",
    "vn": "sở thích cá nhân",
    "py": "Gèrén piānhào"
   },
   {
    "zh": "消费偏好",
    "vn": "thói quen tiêu dùng",
    "py": "Xiāofèi piānhào"
   },
   {
    "zh": "偏好京剧",
    "vn": "đặc biệt mê kinh kịch",
    "py": "Piānhào jīngjù"
   },
   {
    "zh": "阅读偏好",
    "vn": "thói quen đọc",
    "py": "Yuèdú piānhào"
   },
   {
    "zh": "凭个人偏好",
    "vn": "dựa vào sở thích riêng",
    "py": "Píng gèrén piānhào"
   }
  ],
  "patterns": [
   {
    "s": "偏好 + N",
    "m": "đặc biệt thích …"
   },
   {
    "s": "……的（消费／阅读）偏好",
    "m": "thói quen, sở thích … của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ứng dụng đoán sở thích của tôi chuẩn đến mức đáng sợ.",
    "answer": "这个软件对我个人偏好的推测准到了让人害怕的地步。",
    "note": "Ôn 到……的地步 (điểm 1 bài này).",
    "pair": "到……的地步",
    "answerPy": "Zhège ruǎnjiàn duì wǒ gèrén piānhào de tuīcè zhǔn dào le ràng rén hàipà de dìbù."
   },
   {
    "promptLang": "vi",
    "prompt": "Người trẻ thích mua sắm trên mạng hơn, còn người lớn tuổi thì ngược lại vẫn thích đi chợ.",
    "answer": "年轻人偏好网购，与之形成对比的是，老年人还是喜欢逛菜市场。",
    "note": "Ôn 与……形成对比的是 (顶石 Bài 6).",
    "pair": "与……形成对比的是",
    "answerPy": "Niánqīngrén piānhào wǎnggòu, yǔ zhī xíngchéng duìbǐ de shì, lǎoniánrén háishi xǐhuan guàng cài shìchǎng."
   }
  ]
 },
 {
  "n": 31,
  "zh": "悉数",
  "py": "xīshù",
  "pos": "Phó từ",
  "vn": "toàn bộ, tất cả",
  "hv": "tất số",
  "em": "💯",
  "lesson": 1,
  "explain": [
   "Toàn bộ, tất cả (全部，全数). Phó từ, đứng trước động từ: 悉数掌握 (nắm trọn), 悉数到场 (có mặt đủ cả), 悉数参加, 悉数上涨. Trong bài: 都被大数据平台悉数掌握 — đều bị nắm hết.",
   "Văn viết, rất trang trọng — hay gặp trong tin tức, báo chí. 悉 = hết thảy (như 悉心 — hết lòng). Đọc xīshù (数 thanh 4, số lượng) — không đọc shǔ. Khẩu ngữ tương đương: 全部, 都."
  ],
  "usage": "Hay gặp: 悉数掌握, 悉数到场, 悉数参加, 悉数上涨, 悉数归还. (từ mở rộng *)",
  "collo": [
   "悉数掌握",
   "悉数到场",
   "悉数参加",
   "悉数上涨"
  ],
  "ex_zh": "当我们享受着线上购物的便利时，殊不知我们的生活方式、个人偏好乃至通讯地址都被大数据平台悉数掌握。",
  "ex_py": "Dāng wǒmen xiǎngshòu zhe xiànshàng gòuwù de biànlì shí, shūbùzhī wǒmen de shēnghuó fāngshì, gèrén piānhào nǎizhì tōngxùn dìzhǐ dōu bèi dà shùjù píngtái xīshù zhǎngwò.",
  "ex_vn": "Khi ta đang tận hưởng sự tiện lợi của mua sắm trực tuyến, đâu ngờ lối sống, sở thích, thậm chí địa chỉ liên lạc của mình đều đã bị các nền tảng dữ liệu lớn nắm trọn.",
  "exList": [
   {
    "zh": "当我们享受着线上购物的便利时，殊不知我们的生活方式、个人偏好乃至通讯地址都被大数据平台悉数掌握。",
    "vn": "Khi ta đang tận hưởng sự tiện lợi của mua sắm trực tuyến, đâu ngờ lối sống, sở thích, thậm chí địa chỉ liên lạc của mình đều đã bị các nền tảng dữ liệu lớn nắm trọn.",
    "py": "Dāng wǒmen xiǎngshòu zhe xiànshàng gòuwù de biànlì shí, shūbùzhī wǒmen de shēnghuó fāngshì, gèrén piānhào nǎizhì tōngxùn dìzhǐ dōu bèi dà shùjù píngtái xīshù zhǎngwò."
   },
   {
    "zh": "之所以上周股市三大指数悉数上涨，是因为周一公布了新的利好政策。",
    "vn": "Sở dĩ tuần trước ba chỉ số chính của thị trường chứng khoán đồng loạt tăng là vì thứ Hai đã công bố chính sách mới có lợi.",
    "py": "Zhīsuǒyǐ shàng zhōu gǔshì sān dà zhǐshù xīshù shàngzhǎng, shì yīnwèi zhōuyī gōngbù le xīn de lìhǎo zhèngcè."
   },
   {
    "zh": "六月的世界杯比赛，传统强队悉数参加，他们将为大家带来一场视觉盛宴。",
    "vn": "World Cup tháng Sáu, các đội mạnh truyền thống đều tham dự đủ cả, họ sẽ mang đến một bữa tiệc thị giác.",
    "py": "Liùyuè de shìjièbēi bǐsài, chuántǒng qiáng duì xīshù cānjiā, tāmen jiāng wèi dàjiā dàilái yì chǎng shì jué shèng yàn."
   }
  ],
  "colloFull": [
   {
    "zh": "悉数掌握",
    "vn": "nắm trọn",
    "py": "Xīshù zhǎngwò"
   },
   {
    "zh": "悉数到场",
    "vn": "có mặt đầy đủ",
    "py": "Xīshù dào chǎng"
   },
   {
    "zh": "悉数参加",
    "vn": "tham gia đủ cả",
    "py": "Xīshù cānjiā"
   },
   {
    "zh": "悉数上涨",
    "vn": "đồng loạt tăng",
    "py": "Xīshù shàngzhǎng"
   },
   {
    "zh": "悉数归还",
    "vn": "trả lại toàn bộ",
    "py": "Xīshù guīhuán"
   }
  ],
  "patterns": [
   {
    "s": "悉数 + V（掌握／到场／参加／上涨）",
    "m": "… toàn bộ / đồng loạt …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Các nhân vật quan trọng có mặt đầy đủ, có thể nói buổi hội nghị này thu hút sự chú ý của cả thế giới.",
    "answer": "重要人物悉数到场，这场会议可谓举世瞩目。",
    "note": "Ôn 举世瞩目 (顶石 Bài 7), 可谓 (顶石 Bài 3).",
    "pair": "举世瞩目",
    "answerPy": "Zhòngyào rénwù xīshù dào chǎng, zhè chǎng huìyì kěwèi jǔshìzhǔmù."
   },
   {
    "promptLang": "vi",
    "prompt": "Tiền quyên góp đã được chuyển toàn bộ cho các em ở vùng núi, nói cách khác không bị dùng vào việc khác một đồng nào.",
    "answer": "捐款已经悉数交给山区的孩子们，也就是说，没有一分钱被挪作他用。",
    "note": "Ôn 也就是说 (顶石 Bài 7).",
    "pair": "也就是说",
    "answerPy": "Juānkuǎn yǐjīng xīshù jiāogěi shānqū de háizimen, yě jiùshì shuō, méiyǒu yì fēn qián bèi nuó zuò tā yòng."
   }
  ]
 },
 {
  "n": 32,
  "zh": "无异于",
  "py": "wúyìyú",
  "pos": "Động từ",
  "vn": "chẳng khác nào, không khác gì",
  "hv": "vô dị ư",
  "em": "🟰",
  "lesson": 1,
  "explain": [
   "Không có gì khác với…; nhấn mạnh hai việc ngang nhau (和……没有不同；强调等同). Trong bài: 无异于在各大平台上裸奔 — chẳng khác nào “chạy trần truồng” trên các nền tảng. Xem điểm ngữ pháp 4.",
   "Văn viết. Cấu trúc: A 无异于 B — B thường là một hình ảnh so sánh mạnh, gây ấn tượng (火上浇油, 自杀, 杀鸡取卵). Tiếng Việt: “chẳng khác nào”, “có khác gì”. Khẩu ngữ: 跟……一样 / 等于."
  ],
  "usage": "Hay gặp: A 无异于 B; 无异于火上浇油, 无异于自杀. (từ mở rộng *)",
  "collo": [
   "无异于裸奔",
   "无异于火上浇油",
   "无异于自欺欺人",
   "无异于杀鸡取卵"
  ],
  "ex_zh": "当我们享受着线上购物的便利时，殊不知我们的生活方式、个人偏好乃至通讯地址都被大数据平台悉数掌握，无异于在各大平台上裸奔，毫无隐私可言。",
  "ex_py": "Dāng wǒmen xiǎngshòu zhe xiànshàng gòuwù de biànlì shí, shūbùzhī wǒmen de shēnghuó fāngshì, gèrén piānhào nǎizhì tōngxùn dìzhǐ dōu bèi dà shùjù píngtái xīshù zhǎngwò, wúyìyú zài gè dà píngtái shàng luǒbēn, háowú yǐnsī kě yán.",
  "ex_vn": "Khi ta đang tận hưởng sự tiện lợi của mua sắm trực tuyến, đâu ngờ lối sống, sở thích, thậm chí địa chỉ liên lạc đều đã bị các nền tảng dữ liệu lớn nắm trọn, chẳng khác nào “chạy trần” trên các nền tảng lớn, chẳng còn chút riêng tư nào.",
  "exList": [
   {
    "zh": "当我们享受着线上购物的便利时，殊不知我们的生活方式、个人偏好乃至通讯地址都被大数据平台悉数掌握，无异于在各大平台上裸奔，毫无隐私可言。",
    "vn": "Khi ta đang tận hưởng sự tiện lợi của mua sắm trực tuyến, đâu ngờ lối sống, sở thích, thậm chí địa chỉ liên lạc đều đã bị các nền tảng dữ liệu lớn nắm trọn, chẳng khác nào “chạy trần” trên các nền tảng lớn, chẳng còn chút riêng tư nào.",
    "py": "Dāng wǒmen xiǎngshòu zhe xiànshàng gòuwù de biànlì shí, shūbùzhī wǒmen de shēnghuó fāngshì, gèrén piānhào nǎizhì tōngxùn dìzhǐ dōu bèi dà shùjù píngtái xīshù zhǎngwò, wúyìyú zài gè dà píngtái shàng luǒbēn, háowú yǐnsī kě yán."
   },
   {
    "zh": "把密码写在手机背面，无异于把家门钥匙挂在门上。",
    "vn": "Viết mật khẩu ở mặt sau điện thoại chẳng khác nào treo chìa khoá nhà ngay trên cửa.",
    "py": "Bǎ mìmǎ xiě zài shǒujī bèi miàn, wúyìyú bǎ jiā mén yàoshi guà zài mén shàng."
   },
   {
    "zh": "一边减肥一边天天喝奶茶，无异于自欺欺人。",
    "vn": "Vừa giảm cân vừa ngày nào cũng uống trà sữa thì chẳng khác nào tự lừa mình.",
    "py": "Yìbiān jiǎnféi yìbiān tiāntiān hē nǎichá, wúyìyú zìqī-qīrén."
   }
  ],
  "colloFull": [
   {
    "zh": "无异于裸奔",
    "vn": "chẳng khác nào chạy trần",
    "py": "Wúyìyú luǒbēn"
   },
   {
    "zh": "无异于火上浇油",
    "vn": "chẳng khác nào đổ thêm dầu vào lửa",
    "py": "Wúyìyú huǒshàng-jiāoyóu"
   },
   {
    "zh": "无异于自欺欺人",
    "vn": "chẳng khác nào tự lừa mình",
    "py": "Wúyìyú zìqī-qīrén"
   },
   {
    "zh": "无异于杀鸡取卵",
    "vn": "chẳng khác nào giết gà lấy trứng",
    "py": "Wúyìyú shājī-qǔluǎn"
   },
   {
    "zh": "无异于浪费生命",
    "vn": "chẳng khác nào phí hoài cuộc sống",
    "py": "Wúyìyú làngfèi shēngmìng"
   }
  ],
  "patterns": [
   {
    "s": "A + 无异于 + B",
    "m": "A chẳng khác nào B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Để trẻ con mỗi ngày chơi điện thoại năm sáu tiếng chẳng khác nào hại chúng.",
    "answer": "让孩子每天玩五六个小时手机，无异于害了他们。",
    "note": "Câu A 无异于 B (điểm 4).",
    "pair": "A 无异于 B",
    "answerPy": "Ràng háizi měitiān wán wǔ liù gè xiǎoshí shǒujī, wúyìyú hài le tāmen."
   },
   {
    "promptLang": "vi",
    "prompt": "Vì lợi nhuận trước mắt mà phá rừng chẳng khác nào giết gà lấy trứng, rõ như ban ngày.",
    "answer": "为了眼前的利益砍伐森林无异于杀鸡取卵，这是显而易见的。",
    "note": "Ôn 显而易见 (顶石 Bài 3).",
    "pair": "显而易见",
    "answerPy": "Wèile yǎnqián de lìyì kǎnfá sēnlín wúyìyú shājī-qǔluǎn, zhè shì xiǎn éryìjiàn de."
   }
  ]
 },
 {
  "n": 33,
  "zh": "仗着",
  "py": "zhàngzhe",
  "pos": "Động từ",
  "vn": "cậy, ỷ vào",
  "hv": "trượng trước",
  "em": "💪",
  "lesson": 1,
  "explain": [
   "Dựa vào, cậy vào (凭借，倚仗). Khẩu ngữ, thường mang nghĩa xấu: cậy có chỗ dựa mà làm điều không nên. Trong bài: 一些不良商家，仗着手握用户信息，不再下功夫提升服务水平 — ỷ vào việc nắm trong tay thông tin người dùng. Xem điểm ngữ pháp 6.",
   "Sau 仗着 là danh từ hoặc cả mệnh đề (仗着人多, 仗着父亲有钱有势), vế sau là hành động thiếu đúng đắn. Hán Việt “trượng” (cậy thế: 仗势欺人 = cậy thế ức hiếp người). Tiếng Việt: “cậy”, “ỷ”, “dựa hơi”. Đọc zhàngzhe, 着 thanh nhẹ."
  ],
  "usage": "Hay gặp: 仗着 + N／mệnh đề, 仗着有钱, 仗着人多, 仗势欺人.",
  "collo": [
   "仗着人多",
   "仗着有钱有势",
   "仗着自己聪明",
   "仗着手握用户信息"
  ],
  "ex_zh": "一些不良商家，仗着手握用户信息，不再下功夫提升服务水平。",
  "ex_py": "Yìxiē bùliáng shāngjiā, zhàngzhe shǒu wò yònghù xìnxī, bú zài xià gōngfu tíshēng fúwù shuǐpíng.",
  "ex_vn": "Một số nhà buôn bất lương, ỷ vào việc nắm trong tay thông tin người dùng, không còn chịu bỏ công nâng cao chất lượng phục vụ.",
  "exList": [
   {
    "zh": "一些不良商家，仗着手握用户信息，不再下功夫提升服务水平。",
    "vn": "Một số nhà buôn bất lương, ỷ vào việc nắm trong tay thông tin người dùng, không còn chịu bỏ công nâng cao chất lượng phục vụ.",
    "py": "Yìxiē bùliáng shāngjiā, zhàngzhe shǒu wò yònghù xìnxī, bú zài xià gōngfu tíshēng fúwù shuǐpíng."
   },
   {
    "zh": "他仗着自己年轻，天天熬夜，结果把身体搞垮了。",
    "vn": "Cậy mình còn trẻ, ngày nào cậu ta cũng thức khuya, kết quả là suy sụp sức khoẻ.",
    "py": "Tā zhàngzhe zìjǐ niánqīng, tiāntiān áoyè, jiéguǒ bǎ shēntǐ gǎo kuǎ le."
   },
   {
    "zh": "别仗着老板喜欢你就不把同事放在眼里。",
    "vn": "Đừng ỷ được sếp quý mà coi thường đồng nghiệp.",
    "py": "Bié zhàngzhe lǎobǎn xǐhuan nǐ jiù bù bǎ tóngshì fàngzài yǎn lǐ."
   }
  ],
  "colloFull": [
   {
    "zh": "仗着人多",
    "vn": "cậy đông người",
    "py": "Zhàngzhe rén duō"
   },
   {
    "zh": "仗着有钱有势",
    "vn": "cậy có tiền có thế",
    "py": "Zhàngzhe yǒuqián-yǒushì"
   },
   {
    "zh": "仗着自己聪明",
    "vn": "ỷ mình thông minh",
    "py": "Zhàngzhe zìjǐ cōngming"
   },
   {
    "zh": "仗着手握用户信息",
    "vn": "ỷ vào việc nắm thông tin người dùng",
    "py": "Zhàngzhe shǒu wò yònghù xìnxī"
   },
   {
    "zh": "仗势欺人",
    "vn": "cậy thế ức hiếp người",
    "py": "Zhàngshì-qīrén"
   }
  ],
  "patterns": [
   {
    "s": "仗着 + N／小句，+ hành động xấu",
    "m": "cậy …, làm …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người cậy mình có quan hệ mà chuyên lợi dụng kẽ hở của luật.",
    "answer": "有的人仗着自己有关系，专钻法律的空子。",
    "note": "Ôn 钻……的空子 (顶石 Bài 3).",
    "pair": "钻……的空子",
    "answerPy": "Yǒude rén zhàngzhe zìjǐ yǒu guānxi, zhuān zuàn fǎlǜ de kòng zi."
   },
   {
    "promptLang": "vi",
    "prompt": "Cậy mình thông minh mà không chịu cố gắng thì thông minh đến mấy cũng phí công.",
    "answer": "仗着聪明不努力，再聪明也是白白浪费。",
    "note": "Ôn 白白 (顶石 Bài 6).",
    "pair": "白白",
    "answerPy": "Zhàngzhe cōngming bù nǔlì, zài cōngming yě shì báibái làngfèi."
   }
  ]
 },
 {
  "n": 34,
  "zh": "可悲",
  "py": "kěbēi",
  "pos": "Tính từ",
  "vn": "đáng buồn, thảm hại",
  "hv": "khả bi",
  "em": "😢",
  "lesson": 1,
  "explain": [
   "Khiến người ta đau buồn, xót xa (让人悲伤，让人心痛). Trong bài: 可悲的是，很多用户当了任人宰割的韭菜还不自知 — điều đáng buồn là nhiều người dùng bị “gặt” mà vẫn không hay biết.",
   "可 + động từ tâm lý = “đáng…”: 可悲 (đáng buồn), 可怜 (đáng thương), 可怕 (đáng sợ), 可惜 (đáng tiếc), 可笑 (nực cười). Khung 可悲的是，…… đứng đầu câu để bình luận — ôn 可 + Adj 的是 (顶石 Bài 9). 可悲 nặng hơn 可惜: có ý xót xa xen lẫn phê phán."
  ],
  "usage": "Hay gặp: 可悲的是……, 真是可悲, 可悲又可笑.",
  "collo": [
   "可悲的是",
   "可悲的现实",
   "既可悲又可笑",
   "可悲的下场"
  ],
  "ex_zh": "可悲的是，很多用户当了任人宰割的韭菜还不自知。",
  "ex_py": "Kěbēi de shì, hěn duō yònghù dāng le rènrén-zǎigē de jiǔcài hái bú zìzhī.",
  "ex_vn": "Điều đáng buồn là nhiều người dùng bị làm “hẹ” cho người ta tuỳ ý cắt gặt mà vẫn không hay biết.",
  "exList": [
   {
    "zh": "可悲的是，很多用户当了任人宰割的韭菜还不自知。",
    "vn": "Điều đáng buồn là nhiều người dùng bị làm “hẹ” cho người ta tuỳ ý cắt gặt mà vẫn không hay biết.",
    "py": "Kěbēi de shì, hěn duō yònghù dāng le rènrén-zǎigē de jiǔcài hái bú zìzhī."
   },
   {
    "zh": "最可悲的不是失败，而是失败了还不知道原因。",
    "vn": "Đáng buồn nhất không phải là thất bại, mà là thất bại rồi vẫn không biết vì sao.",
    "py": "Zuì kěbēi de bú shì shībài, érshì shībài le hái bù zhīdao yuányīn."
   },
   {
    "zh": "一个人为了钱出卖朋友，结局往往很可悲。",
    "vn": "Một người vì tiền mà bán đứng bạn bè, kết cục thường rất thảm hại.",
    "py": "Yí gè rén wèile qián chūmài péngyou, jiéjú wǎngwǎng hěn kěbēi."
   }
  ],
  "colloFull": [
   {
    "zh": "可悲的是",
    "vn": "điều đáng buồn là",
    "py": "Kěbēi de shì"
   },
   {
    "zh": "可悲的现实",
    "vn": "thực tế đáng buồn",
    "py": "Kěbēi de xiànshí"
   },
   {
    "zh": "既可悲又可笑",
    "vn": "vừa đáng buồn vừa nực cười",
    "py": "Jì kěbēi yòu kěxiào"
   },
   {
    "zh": "可悲的下场",
    "vn": "kết cục thảm hại",
    "py": "Kěbēi de xià chǎng"
   },
   {
    "zh": "真是可悲",
    "vn": "thật đáng buồn",
    "py": "Zhēnshì kěbēi"
   }
  ],
  "patterns": [
   {
    "s": "可悲的是，……",
    "m": "điều đáng buồn là …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Điều đáng buồn là nhiều người già bị lừa rồi vẫn còn giúp kẻ lừa đảo đếm tiền.",
    "answer": "可悲的是，很多老人被骗了，还在帮骗子数钱。",
    "note": "Khung 可悲的是 — ôn 可+Adj+的是 (顶石 Bài 9).",
    "pair": "可+Adj+的是",
    "answerPy": "Kěbēi de shì, hěn duō lǎorén bèi piàn le, hái zài bāng piànzi shǔ qián."
   },
   {
    "promptLang": "vi",
    "prompt": "Người có thể tự lực sống tốt thì nhiều vô kể; điều đáng buồn là có người cứ thích dựa dẫm.",
    "answer": "能靠自己过好日子的人有的是，可悲的是，有些人偏偏喜欢依赖别人。",
    "note": "Ôn 有的是 (顶石 Bài 7), 偏偏 (顶石 Bài 1).",
    "pair": "有的是",
    "answerPy": "Néng kào zìjǐ guò hǎo rìzi de rén yǒudeshì, kěbēi de shì, yǒuxiē rén piānpiān xǐhuan yīlài biérén."
   }
  ]
 },
 {
  "n": 35,
  "zh": "反面",
  "py": "fǎnmiàn",
  "pos": "Danh từ",
  "vn": "mặt trái, mặt ngược lại",
  "hv": "phản diện",
  "em": "🔄",
  "lesson": 1,
  "explain": [
   "Mặt ngược với “mặt phải” (与“正面”相反的一面); mặt khác của sự việc, vấn đề (事情、问题等的另一面). Ví dụ sách: 不但要看问题的正面，还要看问题的反面 — không chỉ nhìn mặt phải mà còn phải nhìn mặt trái của vấn đề.",
   "BẪY Hán Việt: tiếng Việt “phản diện” gần như chỉ dùng cho nhân vật xấu (vai phản diện = 反面人物 / 反派). 反面 rộng hơn: mặt sau tờ giấy (纸的反面), mặt trái của vấn đề, thái cực ngược lại. Trong bài: 带我们通往“自由”的反面 — dẫn ta đến cái ngược lại với tự do. Còn có 反面教材 (bài học phản diện, ví dụ xấu)."
  ],
  "usage": "Hay gặp: 走向反面, ……的反面, 正面和反面, 反面教材, 反面人物.",
  "collo": [
   "自由的反面",
   "走向反面",
   "问题的反面",
   "反面教材"
  ],
  "ex_zh": "然而“方便”非但不是“自由”的替代品，反而可能带我们通往“自由”的反面，被消费主义绑架。",
  "ex_py": "Rán'ér “fāngbiàn” fēidàn bú shì “zìyóu” de tìdàipǐn, fǎn'ér kěnéng dài wǒmen tōngwǎng “zìyóu” de fǎnmiàn, bèi xiāofèi zhǔyì bǎngjià.",
  "ex_vn": "Thế nhưng “tiện lợi” chẳng những không phải là thứ thay thế cho “tự do”, trái lại còn có thể dẫn ta đến cái ngược lại với “tự do” — bị chủ nghĩa tiêu dùng trói buộc.",
  "exList": [
   {
    "zh": "然而“方便”非但不是“自由”的替代品，反而可能带我们通往“自由”的反面，被消费主义绑架。",
    "vn": "Thế nhưng “tiện lợi” chẳng những không phải là thứ thay thế cho “tự do”, trái lại còn có thể dẫn ta đến cái ngược lại với “tự do” — bị chủ nghĩa tiêu dùng trói buộc.",
    "py": "Rán'ér “fāngbiàn” fēidàn bú shì “zìyóu” de tìdàipǐn, fǎn'ér kěnéng dài wǒmen tōngwǎng “zìyóu” de fǎnmiàn, bèi xiāofèi zhǔyì bǎngjià."
   },
   {
    "zh": "请把答案写在试卷的反面。",
    "vn": "Xin viết đáp án ở mặt sau tờ đề.",
    "py": "Qǐng bǎ dá'àn xiě zài shìjuàn de fǎnmiàn."
   },
   {
    "zh": "他在电影里演的是反面人物，可现实中他非常善良。",
    "vn": "Trong phim anh ấy đóng vai phản diện, nhưng ngoài đời anh ấy rất hiền lành.",
    "py": "Tā zài diànyǐng lǐ yǎn de shì fǎnmiàn rénwù, kě xiànshí zhōng tā fēicháng shànliáng."
   }
  ],
  "colloFull": [
   {
    "zh": "自由的反面",
    "vn": "cái ngược lại với tự do",
    "py": "Zìyóu de fǎnmiàn"
   },
   {
    "zh": "走向反面",
    "vn": "đi đến chỗ ngược lại",
    "py": "Zǒuxiàng fǎnmiàn"
   },
   {
    "zh": "问题的反面",
    "vn": "mặt trái của vấn đề",
    "py": "Wèntí de fǎnmiàn"
   },
   {
    "zh": "反面教材",
    "vn": "tấm gương xấu, bài học phản diện",
    "py": "Fǎnmiàn jiàocái"
   },
   {
    "zh": "反面人物",
    "vn": "nhân vật phản diện",
    "py": "Fǎnmiàn rénwù"
   }
  ],
  "patterns": [
   {
    "s": "走向／通往 + ……的反面",
    "m": "đi đến chỗ ngược lại với …"
   },
   {
    "s": "正面 ↔ 反面",
    "m": "mặt phải ↔ mặt trái"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tự tin quá mức sẽ đi đến chỗ ngược lại, biến thành tự phụ.",
    "answer": "自信过了头，就会走向反面，变成自负。",
    "note": "过了头 = quá mức.",
    "pair": "走向反面",
    "answerPy": "Zìxìn guò le tóu, jiù huì zǒuxiàng fǎnmiàn, biànchéng zì fù."
   },
   {
    "promptLang": "vi",
    "prompt": "Vụ việc của anh ta trở thành một tấm gương xấu, bài học nhãn tiền cho mọi người.",
    "answer": "他的事成了一个反面教材，给大家提供了前车之鉴。",
    "note": "Ôn 前车之鉴 (thành ngữ bài này).",
    "pair": "前车之鉴",
    "answerPy": "Tā de shì chéng le yí gè fǎnmiàn jiàocái, gěi dàjiā tígōng le qiánchēzhījiàn."
   }
  ]
 },
 {
  "n": 36,
  "zh": "主义",
  "py": "zhǔyì",
  "pos": "Danh từ",
  "vn": "chủ nghĩa; lối, thói",
  "hv": "chủ nghĩa",
  "em": "🏷️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa theo bài: lối hành xử, tác phong tư tưởng (行为方式，思想作风). Ví dụ sách: 自由主义 (lối tự do tuỳ tiện), 消费主义 (chủ nghĩa tiêu dùng), 个人主义 (chủ nghĩa cá nhân).",
   "Hậu tố rất năng sản: N + 主义 = “chủ nghĩa …”, “lối …”: 浪漫主义, 完美主义 (cầu toàn), 形式主义 (bệnh hình thức), 拜金主义 (thói sùng bái đồng tiền). Trong bài: 被消费主义绑架 — bị chủ nghĩa tiêu dùng trói buộc (mua vì bị kích thích, không vì cần)."
  ],
  "usage": "Hay gặp: 消费主义, 个人主义, 完美主义, 形式主义, 拜金主义.",
  "collo": [
   "消费主义",
   "个人主义",
   "完美主义",
   "形式主义"
  ],
  "ex_zh": "然而“方便”非但不是“自由”的替代品，反而可能带我们通往“自由”的反面，被消费主义绑架。",
  "ex_py": "Rán'ér “fāngbiàn” fēidàn bú shì “zìyóu” de tìdàipǐn, fǎn'ér kěnéng dài wǒmen tōngwǎng “zìyóu” de fǎnmiàn, bèi xiāofèi zhǔyì bǎngjià.",
  "ex_vn": "Thế nhưng “tiện lợi” chẳng những không phải là thứ thay thế cho “tự do”, trái lại còn có thể dẫn ta đến cái ngược lại với “tự do” — bị chủ nghĩa tiêu dùng trói buộc.",
  "exList": [
   {
    "zh": "然而“方便”非但不是“自由”的替代品，反而可能带我们通往“自由”的反面，被消费主义绑架。",
    "vn": "Thế nhưng “tiện lợi” chẳng những không phải là thứ thay thế cho “tự do”, trái lại còn có thể dẫn ta đến cái ngược lại với “tự do” — bị chủ nghĩa tiêu dùng trói buộc.",
    "py": "Rán'ér “fāngbiàn” fēidàn bú shì “zìyóu” de tìdàipǐn, fǎn'ér kěnéng dài wǒmen tōngwǎng “zìyóu” de fǎnmiàn, bèi xiāofèi zhǔyì bǎngjià."
   },
   {
    "zh": "她是个完美主义者，一份报告要改十几遍。",
    "vn": "Cô ấy là người cầu toàn, một bản báo cáo phải sửa mười mấy lần.",
    "py": "Tā shì gè wánměi zhǔyì zhě, yí fèn bàogào yào gǎi shíjǐ biàn."
   },
   {
    "zh": "开会不解决问题，只是走走形式，这就是典型的形式主义。",
    "vn": "Họp không giải quyết vấn đề, chỉ làm cho có, đó là bệnh hình thức điển hình.",
    "py": "Kāihuì bù jiějué wèntí, zhǐshì zǒuzou xíngshì, zhè jiùshì diǎnxíng de xíngshì zhǔyì."
   }
  ],
  "colloFull": [
   {
    "zh": "消费主义",
    "vn": "chủ nghĩa tiêu dùng",
    "py": "Xiāofèi zhǔyì"
   },
   {
    "zh": "个人主义",
    "vn": "chủ nghĩa cá nhân",
    "py": "Gèrén zhǔyì"
   },
   {
    "zh": "完美主义",
    "vn": "chủ nghĩa cầu toàn",
    "py": "Wánměi zhǔyì"
   },
   {
    "zh": "形式主义",
    "vn": "bệnh hình thức",
    "py": "Xíngshì zhǔyì"
   },
   {
    "zh": "拜金主义",
    "vn": "thói sùng bái đồng tiền",
    "py": "Bài jīn zhǔyì"
   }
  ],
  "patterns": [
   {
    "s": "N + 主义（者）",
    "m": "chủ nghĩa … / người theo …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chủ nghĩa tiêu dùng khiến nhiều người trẻ mua quá tay, thậm chí đến mức vay tiền để mua sắm.",
    "answer": "消费主义让很多年轻人买东西大手大脚，甚至到了借钱购物的地步。",
    "note": "Ôn 到……的地步 (điểm 1 bài này).",
    "pair": "到……的地步",
    "answerPy": "Xiāofèi zhǔyì ràng hěn duō niánqīngrén mǎi dōngxi dàshǒu-dàjiǎo, shènzhì dào le jièqián gòuwù de dìbù."
   },
   {
    "promptLang": "vi",
    "prompt": "Người cầu toàn thường làm việc rất kỹ, nhưng nói đi cũng phải nói lại, hiệu suất có thể không cao.",
    "answer": "完美主义者做事很认真，不过话又说回来，效率不一定高。",
    "note": "Ôn 话又说回来 (顶石 Bài 2).",
    "pair": "话又说回来",
    "answerPy": "Wánměi zhǔyì zhě zuòshì hěn rènzhēn, búguò huà yòu shuō huílai, xiàolǜ bùyídìng gāo."
   }
  ]
 },
 {
  "n": 37,
  "zh": "绑架",
  "py": "bǎngjià",
  "pos": "Động từ",
  "vn": "bắt cóc; (bóng) khống chế, trói buộc",
  "hv": "bảng giá",
  "em": "⛓️",
  "lesson": 1,
  "explain": [
   "Nghĩa gốc: dùng sức mạnh bắt người đi (用强力把人劫走). Trong bài là nghĩa bóng: hành vi bị cưỡng ép, khống chế (行为受到胁迫、控制). Ví dụ sách: 道德绑架 — “bắt cóc đạo đức”, dùng đạo đức để ép người khác. Xem điểm ngữ pháp 8.",
   "Hán Việt “bảng giá” — trùng âm với “bảng giá” (price list) trong tiếng Việt, rất dễ gây cười, đừng dùng! Dịch nghĩa gốc: “bắt cóc”; nghĩa bóng: “trói buộc”, “khống chế”, “bị … dắt mũi”. Hay gặp: 被……绑架, 道德绑架, 绑架案 (vụ bắt cóc)."
  ],
  "usage": "Hay gặp: 被……绑架, 道德绑架, 被消费主义绑架, 绑架案.",
  "collo": [
   "道德绑架",
   "被消费主义绑架",
   "被速度绑架",
   "被资本绑架"
  ],
  "ex_zh": "然而“方便”非但不是“自由”的替代品，反而可能带我们通往“自由”的反面，被消费主义绑架。",
  "ex_py": "Rán'ér “fāngbiàn” fēidàn bú shì “zìyóu” de tìdàipǐn, fǎn'ér kěnéng dài wǒmen tōngwǎng “zìyóu” de fǎnmiàn, bèi xiāofèi zhǔyì bǎngjià.",
  "ex_vn": "Thế nhưng “tiện lợi” chẳng những không phải là thứ thay thế cho “tự do”, trái lại còn có thể dẫn ta đến cái ngược lại với “tự do” — bị chủ nghĩa tiêu dùng trói buộc.",
  "exList": [
   {
    "zh": "然而“方便”非但不是“自由”的替代品，反而可能带我们通往“自由”的反面，被消费主义绑架。",
    "vn": "Thế nhưng “tiện lợi” chẳng những không phải là thứ thay thế cho “tự do”, trái lại còn có thể dẫn ta đến cái ngược lại với “tự do” — bị chủ nghĩa tiêu dùng trói buộc.",
    "py": "Rán'ér “fāngbiàn” fēidàn bú shì “zìyóu” de tìdàipǐn, fǎn'ér kěnéng dài wǒmen tōngwǎng “zìyóu” de fǎnmiàn, bèi xiāofèi zhǔyì bǎngjià."
   },
   {
    "zh": "警方经过三天三夜的搜救，终于解救了被绑架的孩子。",
    "vn": "Sau ba ngày ba đêm tìm kiếm, cảnh sát cuối cùng đã giải cứu được đứa trẻ bị bắt cóc.",
    "py": "Jǐngfāng jīngguò sān tiān sān yè de sōu jiù, zhōngyú jiě jiù le bèi bǎngjià de háizi."
   },
   {
    "zh": "“你是年轻人，就应该给老人让座”，有人觉得这种说法是道德绑架。",
    "vn": "“Cậu là người trẻ thì phải nhường ghế cho người già” — có người cho rằng cách nói này là ép buộc bằng đạo đức.",
    "py": "“Nǐ shì niánqīngrén, jiù yīnggāi gěi lǎorén ràngzuò”, yǒurén juéde zhè zhǒng shuōfǎ shì dàodé bǎngjià."
   }
  ],
  "colloFull": [
   {
    "zh": "道德绑架",
    "vn": "bắt ép bằng đạo đức",
    "py": "Dàodé bǎngjià"
   },
   {
    "zh": "被消费主义绑架",
    "vn": "bị chủ nghĩa tiêu dùng trói buộc",
    "py": "Bèi xiāofèi zhǔyì bǎngjià"
   },
   {
    "zh": "被速度绑架",
    "vn": "bị tốc độ khống chế",
    "py": "Bèi sùdù bǎngjià"
   },
   {
    "zh": "被资本绑架",
    "vn": "bị tư bản chi phối",
    "py": "Bèi zīběn bǎngjià"
   },
   {
    "zh": "绑架案",
    "vn": "vụ bắt cóc",
    "py": "Bǎngjià àn"
   }
  ],
  "patterns": [
   {
    "s": "被 + N + 绑架",
    "m": "bị … khống chế, trói buộc"
   },
   {
    "s": "道德绑架",
    "m": "ép buộc bằng đạo đức"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đừng để lượt thích trên mạng xã hội trói buộc cuộc sống của bạn.",
    "answer": "别让社交软件上的点赞绑架了你的生活。",
    "note": "Khung 被／让……绑架 (điểm 8).",
    "pair": "被……绑架",
    "answerPy": "Bié ràng shèjiāo ruǎnjiàn shàng de diǎn zàn bǎngjià le nǐ de shēnghuó."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhiều phụ huynh bị điểm số trói buộc, đến mức coi điểm là tất cả của con.",
    "answer": "很多家长被分数绑架，把分数视为孩子的一切。",
    "note": "Ôn 把……视为…… (顶石 Bài 7).",
    "pair": "把……视为……",
    "answerPy": "Hěn duō jiāzhǎng bèi fēnshù bǎngjià, bǎ fēnshù shìwéi háizi de yíqiè."
   }
  ]
 },
 {
  "n": 38,
  "zh": "筛子",
  "py": "shāizi",
  "pos": "Danh từ",
  "vn": "cái sàng, cái rây",
  "hv": "si tử",
  "em": "🧺",
  "lesson": 1,
  "explain": [
   "Dụng cụ đan bằng nan tre, dây thép… có nhiều lỗ nhỏ; thứ vụn nhỏ lọt xuống, thứ to thô ở lại bên trên, dùng để phân loại (用竹条、铁丝等编成的有许多小孔的器具……以达到分选的目的).",
   "Trong bài là ẩn dụ: 互联网可能正在成为信息的一个大筛子 — Internet đang thành một cái sàng khổng lồ, thông tin lọt qua khắp nơi (lỗ chỗ như cái sàng). Động từ: 筛 (sàng, lọc) → 筛选 (sàng lọc). Ví von tiếng Việt: “thủng như cái sàng”, “lỗ chỗ như tổ ong”."
  ],
  "usage": "Hay gặp: 一个大筛子, 用筛子筛, 像筛子一样; 筛选 (sàng lọc).",
  "collo": [
   "信息的大筛子",
   "用筛子筛面粉",
   "漏得像筛子",
   "竹筛子"
  ],
  "ex_zh": "连接世界的互联网，可能正在成为信息的一个大筛子。",
  "ex_py": "Liánjiē shìjiè de hùliánwǎng, kěnéng zhèngzài chéngwéi xìnxī de yí gè dà shāizi.",
  "ex_vn": "Internet — thứ kết nối cả thế giới — có thể đang trở thành một cái sàng thông tin khổng lồ.",
  "exList": [
   {
    "zh": "连接世界的互联网，可能正在成为信息的一个大筛子。",
    "vn": "Internet — thứ kết nối cả thế giới — có thể đang trở thành một cái sàng thông tin khổng lồ.",
    "py": "Liánjiē shìjiè de hùliánwǎng, kěnéng zhèngzài chéngwéi xìnxī de yí gè dà shāizi."
   },
   {
    "zh": "奶奶用筛子把米里的沙子筛了出来。",
    "vn": "Bà dùng sàng sàng hết sạn trong gạo ra.",
    "py": "Nǎinai yòng shāizi bǎ mǐ lǐ de shāzi shāi le chūlai."
   },
   {
    "zh": "这个公司的管理制度漏洞太多，简直像个筛子。",
    "vn": "Chế độ quản lý của công ty này quá nhiều lỗ hổng, đúng là thủng như cái sàng.",
    "py": "Zhège gōngsī de guǎnlǐ zhìdù lòudòng tài duō, jiǎnzhí xiàng gè shāizi."
   }
  ],
  "colloFull": [
   {
    "zh": "信息的大筛子",
    "vn": "cái sàng thông tin khổng lồ",
    "py": "Xìnxī de dà shāizi"
   },
   {
    "zh": "用筛子筛面粉",
    "vn": "dùng rây rây bột",
    "py": "Yòng shāizi shāi miànfěn"
   },
   {
    "zh": "漏得像筛子",
    "vn": "thủng như cái sàng",
    "py": "Lòu de xiàng shāizi"
   },
   {
    "zh": "竹筛子",
    "vn": "sàng tre",
    "py": "Zhú shāizi"
   },
   {
    "zh": "筛选",
    "vn": "sàng lọc",
    "py": "Shāixuǎn"
   }
  ],
  "patterns": [
   {
    "s": "用筛子 + 筛 + N",
    "m": "dùng sàng sàng …"
   },
   {
    "s": "像筛子一样",
    "m": "lỗ chỗ như cái sàng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hệ thống bảo mật của trang web này thủng như cái sàng, đến mức ai cũng lấy được dữ liệu.",
    "answer": "这个网站的安全系统漏得像筛子，到了谁都能拿到数据的地步。",
    "note": "Ôn 到……的地步 (điểm 1 bài này).",
    "pair": "到……的地步",
    "answerPy": "Zhège wǎngzhàn de ānquán xìtǒng lòu de xiàng shāizi, dào le shuí dōu néng nádào shùjù de dìbù."
   },
   {
    "promptLang": "vi",
    "prompt": "Mạng Internet giống như một cái sàng, nhưng không phải thông tin nào cũng đáng tin.",
    "answer": "互联网像一个大筛子，然而并非所有留下来的信息都可信。",
    "note": "Ôn 并非 (顶石 Bài 1).",
    "pair": "并非",
    "answerPy": "Hùliánwǎng xiàng yí gè dà shāizi, rán'ér bìngfēi suǒyǒu liúxià lái de xìnxī dōu kě xìn."
   }
  ]
 },
 {
  "n": 39,
  "zh": "不乏",
  "py": "bùfá",
  "pos": "Động từ",
  "vn": "không thiếu, có không ít",
  "hv": "bất phạp",
  "em": "➕",
  "lesson": 1,
  "explain": [
   "Không thiếu, cho thấy có một số lượng đáng kể (不缺少，表示有相当数量). Ví dụ sách: 不乏其人 (không thiếu người như vậy), 不乏先例 (không thiếu tiền lệ).",
   "Văn viết. 乏 = thiếu (như 缺乏). Tân ngữ thường là danh từ trừu tượng hoặc cụm 其人 / 其例 / 先例; cũng có thể là cụm danh từ dài: 不乏海量的个人信息泄露. Tiếng Việt: “không thiếu”, “có không ít”. Phân biệt: 不乏 (khẳng định là có nhiều) ≠ 缺乏 (thiếu)."
  ],
  "usage": "Hay gặp: 不乏其人, 不乏先例, 不乏其例, 其中不乏……. (từ mở rộng *)",
  "collo": [
   "不乏先例",
   "不乏其人",
   "不乏其例",
   "其中不乏佳作"
  ],
  "ex_zh": "泥沙俱下之中，不乏海量的个人信息泄露。",
  "ex_py": "Níshā-jùxià zhīzhōng, bùfá hǎiliàng de gèrén xìnxī xièlòu.",
  "ex_vn": "Giữa dòng thông tin lẫn lộn tốt xấu ấy, không thiếu những vụ rò rỉ thông tin cá nhân với số lượng khổng lồ.",
  "exList": [
   {
    "zh": "泥沙俱下之中，不乏海量的个人信息泄露。",
    "vn": "Giữa dòng thông tin lẫn lộn tốt xấu ấy, không thiếu những vụ rò rỉ thông tin cá nhân với số lượng khổng lồ.",
    "py": "Níshā-jùxià zhīzhōng, bùfá hǎiliàng de gèrén xìnxī xièlòu."
   },
   {
    "zh": "其实，实现区域合作的共同发展是不乏先例的。",
    "vn": "Thật ra, việc hợp tác khu vực để cùng phát triển không thiếu tiền lệ.",
    "py": "Qíshí, shíxiàn qūyù hézuò de gòngtóng fāzhǎn shì bùfá xiān lì de."
   },
   {
    "zh": "在众多的科学家中，自学成才的也不乏其人。",
    "vn": "Trong số rất nhiều nhà khoa học, người tự học mà thành tài cũng không hiếm.",
    "py": "Zài zhòngduō de kēxuéjiā zhōng, zìxué chéng cái de yě bùfá qí rén."
   }
  ],
  "colloFull": [
   {
    "zh": "不乏先例",
    "vn": "không thiếu tiền lệ",
    "py": "Bùfá xiān lì"
   },
   {
    "zh": "不乏其人",
    "vn": "không thiếu người như thế",
    "py": "Bùfá qí rén"
   },
   {
    "zh": "不乏其例",
    "vn": "không thiếu ví dụ",
    "py": "Bùfá qí lì"
   },
   {
    "zh": "其中不乏佳作",
    "vn": "trong đó không ít tác phẩm hay",
    "py": "Qízhōng bùfá jiā zuò"
   },
   {
    "zh": "不乏海量的信息泄露",
    "vn": "không ít vụ rò rỉ thông tin hàng loạt",
    "py": "Bùfá hǎiliàng de xìnxī xièlòu"
   }
  ],
  "patterns": [
   {
    "s": "不乏 + 其人／先例／其例",
    "m": "không thiếu người / tiền lệ / ví dụ"
   },
   {
    "s": "其中不乏 + N",
    "m": "trong đó có không ít …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những người tham gia cuộc thi lần này không thiếu cao thủ, nhưng nói đi cũng phải nói lại, cậu cũng không phải dạng vừa.",
    "answer": "参加这次比赛的人中不乏高手，不过话又说回来，你也不差。",
    "note": "Ôn 话又说回来 (顶石 Bài 2).",
    "pair": "话又说回来",
    "answerPy": "Cānjiā zhè cì bǐsài de rén zhōng bùfá gāoshǒu, búguò huà yòu shuō huílai, nǐ yě bú chà."
   },
   {
    "promptLang": "vi",
    "prompt": "Người vì tham rẻ mà mắc lừa nhiều vô kể; trong số bạn bè tôi cũng không thiếu người như thế.",
    "answer": "因为贪便宜而上当的人有的是，我的朋友中也不乏其人。",
    "note": "Ôn 有的是 (顶石 Bài 7).",
    "pair": "有的是",
    "answerPy": "Yīnwèi tān piányi ér shàngdàng de rén yǒudeshì, wǒ de péngyou zhōng yě bùfá qí rén."
   }
  ]
 },
 {
  "n": 40,
  "zh": "海量",
  "py": "hǎiliàng",
  "pos": "Tính từ",
  "vn": "khổng lồ, số lượng cực lớn",
  "hv": "hải lượng",
  "em": "🌊",
  "lesson": 1,
  "explain": [
   "Chỉ số lượng cực lớn (指极大的数量). Ví dụ sách: 海量存储 (lưu trữ dung lượng lớn), 海量信息 (thông tin khổng lồ).",
   "Nghĩa khác (cổ / khẩu ngữ): tửu lượng rất cao (他是海量 = anh ấy uống rất khoẻ), hoặc lòng độ lượng (您海量 — xin lượng thứ). Trong ngữ cảnh công nghệ chỉ có nghĩa “khổng lồ”: 海量数据, 海量用户, 海量空间. Tiếng Việt: “khổng lồ”, “cực lớn”, “hàng loạt”."
  ],
  "usage": "Hay gặp: 海量信息, 海量数据, 海量空间, 海量存储, 海量用户.",
  "collo": [
   "海量信息",
   "海量数据",
   "海量空间",
   "海量存储"
  ],
  "ex_zh": "泥沙俱下之中，不乏海量的个人信息泄露。",
  "ex_py": "Níshā-jùxià zhīzhōng, bùfá hǎiliàng de gèrén xìnxī xièlòu.",
  "ex_vn": "Giữa dòng thông tin lẫn lộn tốt xấu ấy, không thiếu những vụ rò rỉ thông tin cá nhân với số lượng khổng lồ.",
  "exList": [
   {
    "zh": "泥沙俱下之中，不乏海量的个人信息泄露。",
    "vn": "Giữa dòng thông tin lẫn lộn tốt xấu ấy, không thiếu những vụ rò rỉ thông tin cá nhân với số lượng khổng lồ.",
    "py": "Níshā-jùxià zhīzhōng, bùfá hǎiliàng de gèrén xìnxī xièlòu."
   },
   {
    "zh": "网络服务商在海量用户数据的保护方面缺乏足够投入。",
    "vn": "Các nhà cung cấp dịch vụ mạng đầu tư chưa đủ cho việc bảo vệ khối dữ liệu người dùng khổng lồ.",
    "py": "Wǎngluò fúwù shāng zài hǎiliàng yònghù shùjù de bǎohù fāngmiàn quēfá zúgòu tóurù."
   },
   {
    "zh": "面对海量的出版物，书店和读者都难免会迷失方向。",
    "vn": "Trước lượng ấn phẩm khổng lồ, cả hiệu sách lẫn người đọc khó tránh khỏi lạc hướng.",
    "py": "Miànduì hǎiliàng de chūbǎn wù, shūdiàn hé dúzhě dōu nánmiǎn huì míshī fāngxiàng."
   }
  ],
  "colloFull": [
   {
    "zh": "海量信息",
    "vn": "lượng thông tin khổng lồ",
    "py": "Hǎiliàng xìnxī"
   },
   {
    "zh": "海量数据",
    "vn": "dữ liệu khổng lồ",
    "py": "Hǎiliàng shùjù"
   },
   {
    "zh": "海量空间",
    "vn": "dung lượng cực lớn",
    "py": "Hǎiliàng kōngjiān"
   },
   {
    "zh": "海量存储",
    "vn": "lưu trữ dung lượng lớn",
    "py": "Hǎiliàng cún chǔ"
   },
   {
    "zh": "海量用户",
    "vn": "lượng người dùng khổng lồ",
    "py": "Hǎiliàng yònghù"
   }
  ],
  "patterns": [
   {
    "s": "海量（的）+ 信息／数据／用户",
    "m": "… khổng lồ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trước lượng thông tin khổng lồ, điều cần nhất là học cách phân biệt thật giả.",
    "answer": "面对海量信息，当务之急是学会识别真假。",
    "note": "Ôn 当务之急 (顶石 Bài 3), 识别.",
    "pair": "当务之急",
    "answerPy": "Miànduì hǎiliàng xìnxī, dāngwùzhījí shì xuéhuì shíbié zhēnjiǎ."
   },
   {
    "promptLang": "vi",
    "prompt": "Dữ liệu khổng lồ vừa có thể giúp chúng ta, vừa có thể bị kẻ xấu lợi dụng, việc này liên quan mật thiết đến mỗi người.",
    "answer": "海量数据既能帮助我们，也可能被坏人利用，这和每个人都休戚相关。",
    "note": "Ôn 休戚相关 (顶石 Bài 7).",
    "pair": "休戚相关",
    "answerPy": "Hǎiliàng shùjù jì néng bāngzhù wǒmen, yě kěnéng bèi huàirén lìyòng, zhè hé měi gè rén dōu xiūqī-xiāngguān."
   }
  ]
 },
 {
  "n": 41,
  "zh": "泄露",
  "py": "xièlòu",
  "pos": "Động từ",
  "vn": "rò rỉ, để lộ (bí mật)",
  "hv": "tiết lộ",
  "em": "💧",
  "lesson": 1,
  "explain": [
   "Để người khác biết điều không nên để họ biết (不应该让人知道的事情让人知道了). Ví dụ sách: 泄露消息 (lộ tin), 泄露秘密 (lộ bí mật). Trong bài: 不乏海量的个人信息泄露 — không ít vụ rò rỉ thông tin cá nhân.",
   "Đọc xièlòu (露 lòu trong khẩu ngữ, cũng thấy xièlù). Phân biệt với tiếng Việt “tiết lộ”: tiếng Việt “tiết lộ” thường là chủ động kể ra (tiết lộ chuyện tình cảm); 泄露 thiên về điều KHÔNG NÊN lộ bị lộ ra, thường mang nghĩa tiêu cực: 信息泄露 (rò rỉ thông tin), 泄露机密 (làm lộ bí mật). Nói khí, nước rò ra thì thường viết 泄漏 (煤气泄漏 = rò rỉ gas)."
  ],
  "usage": "Hay gặp: 泄露消息, 泄露秘密, 信息泄露, 泄露隐私, 防止泄露.",
  "collo": [
   "泄露消息",
   "泄露秘密",
   "个人信息泄露",
   "泄露隐私"
  ],
  "ex_zh": "泥沙俱下之中，不乏海量的个人信息泄露。",
  "ex_py": "Níshā-jùxià zhīzhōng, bùfá hǎiliàng de gèrén xìnxī xièlòu.",
  "ex_vn": "Giữa dòng thông tin lẫn lộn tốt xấu ấy, không thiếu những vụ rò rỉ thông tin cá nhân với số lượng khổng lồ.",
  "exList": [
   {
    "zh": "泥沙俱下之中，不乏海量的个人信息泄露。",
    "vn": "Giữa dòng thông tin lẫn lộn tốt xấu ấy, không thiếu những vụ rò rỉ thông tin cá nhân với số lượng khổng lồ.",
    "py": "Níshā-jùxià zhīzhōng, bùfá hǎiliàng de gèrén xìnxī xièlòu."
   },
   {
    "zh": "比赛题目提前泄露了，组委会只好重新出题。",
    "vn": "Đề thi bị lộ trước, ban tổ chức đành phải ra đề mới.",
    "py": "Bǐsài tímù tíqián xièlòu le, zǔ wěi huì zhǐhǎo chóngxīn chū tí."
   },
   {
    "zh": "他不小心把公司的计划泄露给了竞争对手。",
    "vn": "Anh ấy vô ý làm lộ kế hoạch của công ty cho đối thủ cạnh tranh.",
    "py": "Tā bù xiǎoxīn bǎ gōngsī de jìhuà xièlòu gěi le jìngzhēng duìshǒu."
   }
  ],
  "colloFull": [
   {
    "zh": "泄露消息",
    "vn": "lộ tin",
    "py": "Xièlòu xiāoxi"
   },
   {
    "zh": "泄露秘密",
    "vn": "làm lộ bí mật",
    "py": "Xièlòu mìmì"
   },
   {
    "zh": "个人信息泄露",
    "vn": "rò rỉ thông tin cá nhân",
    "py": "Gèrén xìnxī xièlòu"
   },
   {
    "zh": "泄露隐私",
    "vn": "làm lộ đời tư",
    "py": "Xièlòu yǐnsī"
   },
   {
    "zh": "防止泄露",
    "vn": "phòng chống rò rỉ",
    "py": "Fángzhǐ xièlòu"
   }
  ],
  "patterns": [
   {
    "s": "把 + N + 泄露给 + 某人",
    "m": "làm lộ … cho ai"
   },
   {
    "s": "……信息泄露",
    "m": "rò rỉ thông tin …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thông tin cá nhân một khi bị lộ thì muốn lấy lại là chuyện nói dễ hơn làm.",
    "answer": "个人信息一旦泄露，想要收回谈何容易。",
    "note": "Ôn 谈何容易 (顶石 Bài 9).",
    "pair": "谈何容易",
    "answerPy": "Gèrén xìnxī yídàn xièlòu, xiǎng yào shōuhuí tán hé róngyì."
   },
   {
    "promptLang": "vi",
    "prompt": "Sở dĩ thông tin bị rò rỉ là vì khâu quản lý có lỗ hổng.",
    "answer": "之所以会发生信息泄露，是因为管理上存在漏洞。",
    "note": "之所以……是因为…… (HSK 5); 漏洞 (từ mới).",
    "pair": "之所以……是因为……",
    "answerPy": "Zhīsuǒyǐ huì fāshēng xìnxī xièlòu, shì yīnwèi guǎnlǐ shàng cúnzài lòudòng."
   }
  ]
 },
 {
  "n": 42,
  "zh": "渺小",
  "py": "miǎoxiǎo",
  "pos": "Tính từ",
  "vn": "nhỏ bé, bé mọn",
  "hv": "diểu tiểu",
  "em": "🐜",
  "lesson": 1,
  "explain": [
   "Rất nhỏ bé, hoặc chẳng đáng nhắc tới (指非常微小或不值得一提). Trong bài: 在它面前，任何个人的力量都是渺小的 — trước nó (Internet), sức lực của bất kỳ cá nhân nào cũng nhỏ bé.",
   "Văn viết, hay dùng khi so với cái rất lớn (vũ trụ, thiên nhiên, lịch sử): 在……面前，……显得很渺小. Phân biệt: 渺小 (nhỏ bé, tầm thường — nói về sức lực, con người, sinh mệnh) ≠ 渺茫 (mờ mịt, mong manh — nói về hy vọng, tiền đồ; ôn 顶石 Bài 1) ≠ 细小 (nhỏ — kích thước vật cụ thể). Trái nghĩa: 伟大."
  ],
  "usage": "Hay gặp: 在……面前显得渺小, 力量渺小, 渺小的个人.",
  "collo": [
   "生命渺小",
   "力量渺小",
   "声音渺小",
   "显得十分渺小"
  ],
  "ex_zh": "在它面前，任何个人的力量都是渺小的，对此制度的约束尤为必要。",
  "ex_py": "Zài tā miànqián, rènhé gèrén de lìliang dōu shì miǎoxiǎo de, duì cǐ zhìdù de yuēshù yóuwéi bìyào.",
  "ex_vn": "Trước nó, sức lực của bất kỳ cá nhân nào cũng nhỏ bé; vì vậy sự ràng buộc của chế độ, luật lệ lại càng cần thiết.",
  "exList": [
   {
    "zh": "在它面前，任何个人的力量都是渺小的，对此制度的约束尤为必要。",
    "vn": "Trước nó, sức lực của bất kỳ cá nhân nào cũng nhỏ bé; vì vậy sự ràng buộc của chế độ, luật lệ lại càng cần thiết.",
    "py": "Zài tā miànqián, rènhé gèrén de lìliang dōu shì miǎoxiǎo de, duì cǐ zhìdù de yuēshù yóuwéi bìyào."
   },
   {
    "zh": "微生物如此渺小，以致常被人们忽视。",
    "vn": "Vi sinh vật nhỏ bé đến thế, nên thường bị con người xem nhẹ.",
    "py": "Wēi shēngwù rúcǐ miǎoxiǎo, yǐzhì cháng bèi rénmen hūshì."
   },
   {
    "zh": "在大自然面前，人们总是感觉自己的力量十分渺小。",
    "vn": "Trước thiên nhiên, con người luôn cảm thấy sức mình vô cùng nhỏ bé.",
    "py": "Zài dàzìrán miànqián, rénmen zǒngshì gǎnjué zìjǐ de lìliang shífēn miǎoxiǎo."
   }
  ],
  "colloFull": [
   {
    "zh": "生命渺小",
    "vn": "sinh mệnh nhỏ bé",
    "py": "Shēngmìng miǎoxiǎo"
   },
   {
    "zh": "力量渺小",
    "vn": "sức lực nhỏ bé",
    "py": "Lìliang miǎoxiǎo"
   },
   {
    "zh": "声音渺小",
    "vn": "tiếng nói yếu ớt",
    "py": "Shēngyīn miǎoxiǎo"
   },
   {
    "zh": "显得十分渺小",
    "vn": "trông thật nhỏ bé",
    "py": "Xiǎnde shífēn miǎoxiǎo"
   },
   {
    "zh": "渺小的个人",
    "vn": "cá nhân bé nhỏ",
    "py": "Miǎoxiǎo de gèrén"
   }
  ],
  "patterns": [
   {
    "s": "在 + N + 面前，……显得（很）渺小",
    "m": "trước …, … trông thật nhỏ bé"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sức một người tuy nhỏ bé, nhưng làm việc gì cũng có thể bắt tay từ những việc nhỏ quanh mình.",
    "answer": "个人的力量虽然渺小，但做什么事都可以从身边的小事入手。",
    "note": "Ôn 从……入手 (顶石 Bài 9).",
    "pair": "从……入手",
    "answerPy": "Gèrén de lìliang suīrán miǎoxiǎo, dàn zuò shénme shì dōu kěyǐ cóng shēnbiān de xiǎoshì rùshǒu."
   },
   {
    "promptLang": "vi",
    "prompt": "Đứng trên đỉnh núi nhìn xuống, thành phố trông nhỏ bé đến lạ, những phiền muộn của tôi lại càng chẳng đáng nhắc tới.",
    "answer": "站在山顶往下看，城市显得格外渺小，我的烦恼更是微不足道了。",
    "note": "Ôn 微不足道 (顶石 Bài 5).",
    "pair": "微不足道",
    "answerPy": "Zhàn zài shāndǐng wǎng xià kàn, chéngshì xiǎnde géwài miǎoxiǎo, wǒ de fánnǎo gèng shì wēibùzúdào le."
   }
  ]
 },
 {
  "n": 43,
  "zh": "尤为",
  "py": "yóuwéi",
  "pos": "Phó từ",
  "vn": "càng, đặc biệt, hết sức",
  "hv": "vưu vi",
  "em": "⭐",
  "lesson": 1,
  "explain": [
   "Phó từ, phần nhiều đứng trước tính từ hoặc động từ HAI ÂM TIẾT; khi so trong toàn thể hoặc so với sự vật khác thì đặc biệt nổi bật (多用在双音节的形容词或动词前，在全体中或跟其他事物比较时特别突出). Ví dụ sách: 尤为奇妙 (đặc biệt kỳ diệu), 尤为不满 (đặc biệt bất mãn).",
   "Văn viết, trang trọng hơn 尤其 / 特别. Lưu ý: 尤为 + từ 2 âm tiết (尤为重要, 尤为严重, 尤为必要) — không nói 尤为好 / 尤为大. Đọc yóuwéi (为 thanh 2, như 作为, 成为). Tiếng Việt: “càng”, “đặc biệt”, “hết sức”."
  ],
  "usage": "Hay gặp: 尤为重要, 尤为严重, 尤为必要, 尤为突出, 尤为引人注意.",
  "collo": [
   "尤为严重",
   "尤为深刻",
   "尤为重要",
   "尤为引人注意"
  ],
  "ex_zh": "在它面前，任何个人的力量都是渺小的，对此制度的约束尤为必要。",
  "ex_py": "Zài tā miànqián, rènhé gèrén de lìliang dōu shì miǎoxiǎo de, duì cǐ zhìdù de yuēshù yóuwéi bìyào.",
  "ex_vn": "Trước nó, sức lực của bất kỳ cá nhân nào cũng nhỏ bé; vì vậy sự ràng buộc của chế độ, luật lệ lại càng cần thiết.",
  "exList": [
   {
    "zh": "在它面前，任何个人的力量都是渺小的，对此制度的约束尤为必要。",
    "vn": "Trước nó, sức lực của bất kỳ cá nhân nào cũng nhỏ bé; vì vậy sự ràng buộc của chế độ, luật lệ lại càng cần thiết.",
    "py": "Zài tā miànqián, rènhé gèrén de lìliang dōu shì miǎoxiǎo de, duì cǐ zhìdù de yuēshù yóuwéi bìyào."
   },
   {
    "zh": "今年中国遭遇了百年不遇的旱灾，西南地区尤为严重。",
    "vn": "Năm nay Trung Quốc gặp hạn hán trăm năm có một, vùng Tây Nam đặc biệt nghiêm trọng.",
    "py": "Jīnnián Zhōngguó zāoyù le bǎi nián bú yù de hàn zāi, xīnán dìqū yóuwéi yánzhòng."
   },
   {
    "zh": "有了技能就有了生存的根本，所以再就业培训就显得尤为重要。",
    "vn": "Có kỹ năng là có cái gốc để sinh tồn, vì vậy đào tạo để tìm việc làm mới càng trở nên quan trọng.",
    "py": "Yǒu le jìnéng jiù yǒu le shēngcún de gēnběn, suǒyǐ zài jiùyè péixùn jiù xiǎnde yóuwéi zhòngyào."
   }
  ],
  "colloFull": [
   {
    "zh": "尤为严重",
    "vn": "đặc biệt nghiêm trọng",
    "py": "Yóuwéi yánzhòng"
   },
   {
    "zh": "尤为深刻",
    "vn": "hết sức sâu sắc",
    "py": "Yóuwéi shēnkè"
   },
   {
    "zh": "尤为重要",
    "vn": "càng quan trọng",
    "py": "Yóuwéi zhòngyào"
   },
   {
    "zh": "尤为引人注意",
    "vn": "đặc biệt gây chú ý",
    "py": "Yóuwéi yǐn rén zhùyì"
   },
   {
    "zh": "尤为必要",
    "vn": "càng cần thiết",
    "py": "Yóuwéi bìyào"
   }
  ],
  "patterns": [
   {
    "s": "……，（其中）A 尤为 + Adj／V (2 âm tiết)",
    "m": "…, trong đó A đặc biệt …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ô nhiễm không khí ở các thành phố lớn đều nghiêm trọng, trong đó vào mùa đông lại càng rõ rệt.",
    "answer": "大城市的空气污染都很严重，其中冬季尤为明显。",
    "note": "尤为 + từ 2 âm tiết.",
    "pair": "尤为",
    "answerPy": "Dà chéngshì de kōngqì wūrǎn dōu hěn yánzhòng, qízhōng dōngjì yóuwéi míngxiǎn."
   },
   {
    "promptLang": "vi",
    "prompt": "Trong thời đại dữ liệu lớn, việc bảo vệ quyền riêng tư càng trở nên quan trọng, chuyện này liên quan mật thiết đến mỗi người.",
    "answer": "在大数据时代，隐私保护显得尤为重要，与每个人都休戚相关。",
    "note": "Ôn 休戚相关 (顶石 Bài 7).",
    "pair": "休戚相关",
    "answerPy": "Zài dà shùjù shídài, yǐnsī bǎohù xiǎnde yóuwéi zhòngyào, yǔ měi gè rén dōu xiūqī-xiāngguān."
   }
  ]
 },
 {
  "n": 44,
  "zh": "审视",
  "py": "shěnshì",
  "pos": "Động từ",
  "vn": "xem xét kỹ, nhìn nhận lại",
  "hv": "thẩm thị",
  "em": "🧐",
  "lesson": 1,
  "explain": [
   "Xem xét tỉ mỉ (仔细察看). Trong bài: 实在应该重新审视个人隐私这个问题了 — thật sự nên nhìn nhận lại vấn đề quyền riêng tư cá nhân.",
   "Văn viết. 审 = xét (thẩm tra), 视 = nhìn. Tân ngữ thường là vấn đề, bản thân, quan hệ, giá trị: 审视自己, 重新审视, 冷静地审视. Gần nghĩa 审查 (thẩm tra — thủ tục chính thức), 观察 (quan sát). Tiếng Việt: “nhìn nhận lại”, “soi xét”, “xem xét kỹ”."
  ],
  "usage": "Hay gặp: 重新审视, 审视自己, 冷静地审视, 用……的眼光审视.",
  "collo": [
   "重新审视",
   "审视自己",
   "冷静地审视",
   "审视这个问题"
  ],
  "ex_zh": "而作为千百年来习惯了连“你吃了吗”都要问一问的普通中国人，实在应该重新审视个人隐私这个问题了。",
  "ex_py": "Ér zuòwéi qiān bǎi nián lái xíguàn le lián “nǐ chī le ma” dōu yào wèn yi wèn de pǔtōng Zhōngguórén, shízài yīnggāi chóngxīn shěnshì gèrén yǐnsī zhège wèntí le.",
  "ex_vn": "Còn những người Trung Quốc bình thường, suốt hàng nghìn năm đã quen hỏi han nhau đến cả câu “Ăn cơm chưa?”, thật sự nên nhìn nhận lại vấn đề quyền riêng tư cá nhân.",
  "exList": [
   {
    "zh": "而作为千百年来习惯了连“你吃了吗”都要问一问的普通中国人，实在应该重新审视个人隐私这个问题了。",
    "vn": "Còn những người Trung Quốc bình thường, suốt hàng nghìn năm đã quen hỏi han nhau đến cả câu “Ăn cơm chưa?”, thật sự nên nhìn nhận lại vấn đề quyền riêng tư cá nhân.",
    "py": "Ér zuòwéi qiān bǎi nián lái xíguàn le lián “nǐ chī le ma” dōu yào wèn yi wèn de pǔtōng Zhōngguórén, shízài yīnggāi chóngxīn shěnshì gèrén yǐnsī zhège wèntí le."
   },
   {
    "zh": "失败以后，他开始冷静地审视自己的问题。",
    "vn": "Sau thất bại, anh ấy bắt đầu bình tĩnh soi xét lại vấn đề của bản thân.",
    "py": "Shībài yǐhòu, tā kāishǐ lěngjìng de shěnshì zìjǐ de wèntí."
   },
   {
    "zh": "她站在镜子前，仔细地审视着自己的新发型。",
    "vn": "Cô ấy đứng trước gương, ngắm nghía kỹ kiểu tóc mới của mình.",
    "py": "Tā zhàn zài jìngzi qián, zǐxì de shěnshì zhe zìjǐ de xīn fàxíng."
   }
  ],
  "colloFull": [
   {
    "zh": "重新审视",
    "vn": "nhìn nhận lại",
    "py": "Chóngxīn shěnshì"
   },
   {
    "zh": "审视自己",
    "vn": "tự soi xét bản thân",
    "py": "Shěnshì zìjǐ"
   },
   {
    "zh": "冷静地审视",
    "vn": "bình tĩnh xem xét",
    "py": "Lěngjìng de shěnshì"
   },
   {
    "zh": "审视这个问题",
    "vn": "xem xét vấn đề này",
    "py": "Shěnshì zhège wèntí"
   },
   {
    "zh": "用批判的眼光审视",
    "vn": "nhìn bằng con mắt phê phán",
    "py": "Yòng pī pàn de yǎnguāng shěnshì"
   }
  ],
  "patterns": [
   {
    "s": "重新／冷静地 + 审视 + N",
    "m": "nhìn nhận lại / bình tĩnh xem xét …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ở thời đại dữ liệu lớn, chúng ta nên nhìn nhận lại mối quan hệ giữa tiện lợi và quyền riêng tư; đây là một sự thật hiển nhiên.",
    "answer": "在大数据时代，我们应当重新审视方便与隐私的关系，这是显而易见的。",
    "note": "Ôn 显而易见 (顶石 Bài 3).",
    "pair": "显而易见",
    "answerPy": "Zài dà shùjù shídài, wǒmen yīngdāng chóngxīn shěnshì fāngbiàn yǔ yǐnsī de guānxi, zhè shì xiǎn éryìjiàn de."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhìn nhận lại vấn đề từ góc độ khác, có lẽ sẽ có phát hiện mới.",
    "answer": "换一个角度来重新审视这个问题，也许会有新的发现。",
    "note": "Ôn 换一个角度 (顶石 Bài 1).",
    "pair": "换一个角度",
    "answerPy": "Huàn yí gè jiǎodù lái chóngxīn shěnshì zhège wèntí, yěxǔ huì yǒu xīn de fāxiàn."
   }
  ]
 },
 {
  "n": 45,
  "zh": "切勿",
  "py": "qièwù",
  "pos": "Phó từ",
  "vn": "tuyệt đối đừng, nhất thiết không được",
  "hv": "thiết vật",
  "em": "⛔",
  "lesson": 1,
  "explain": [
   "Phó từ: nhất định không được, tuyệt đối đừng (一定不要，务必不要). Ví dụ sách: 切勿乱扔垃圾 (tuyệt đối đừng vứt rác bừa bãi), 切勿外传 (tuyệt đối đừng nói ra ngoài). Xem điểm ngữ pháp 9.",
   "Văn viết, giọng cảnh báo, hay gặp trên biển báo, thông báo, lời khuyên trang trọng. 切 đọc qiè (thiết tha, nhất thiết), 勿 = đừng (văn cổ). Gần nghĩa: 千万不要 (khẩu ngữ), 务必不要, 请勿 (xin đừng — lịch sự: 请勿吸烟)."
  ],
  "usage": "Hay gặp: 切勿 + V, 切勿外传, 切勿轻信, 切勿酒后开车. (từ mở rộng *)",
  "collo": [
   "切勿乱扔垃圾",
   "切勿外传",
   "切勿轻信",
   "切勿酒后开车"
  ],
  "ex_zh": "身处互联网时代的中国人，对每条个人信息都应当重视起来，切勿放弃这个权利。",
  "ex_py": "Shēnchǔ hùliánwǎng shídài de Zhōngguórén, duì měi tiáo gèrén xìnxī dōu yīngdāng zhòngshì qǐlai, qièwù fàngqì zhège quánlì.",
  "ex_vn": "Người Trung Quốc sống trong thời đại Internet phải coi trọng từng dòng thông tin cá nhân, tuyệt đối đừng từ bỏ quyền này.",
  "exList": [
   {
    "zh": "身处互联网时代的中国人，对每条个人信息都应当重视起来，切勿放弃这个权利。",
    "vn": "Người Trung Quốc sống trong thời đại Internet phải coi trọng từng dòng thông tin cá nhân, tuyệt đối đừng từ bỏ quyền này.",
    "py": "Shēnchǔ hùliánwǎng shídài de Zhōngguórén, duì měi tiáo gèrén xìnxī dōu yīngdāng zhòngshì qǐlai, qièwù fàngqì zhège quánlì."
   },
   {
    "zh": "陌生人发来的链接，切勿随便点开。",
    "vn": "Đường link người lạ gửi đến, tuyệt đối đừng tuỳ tiện bấm vào.",
    "py": "Mòshēngrén fā lái de liànjiē, qièwù suíbiàn diǎn kāi."
   },
   {
    "zh": "这件事目前还在调查中，请大家切勿外传。",
    "vn": "Việc này hiện vẫn đang được điều tra, mong mọi người tuyệt đối đừng nói ra ngoài.",
    "py": "Zhè jiàn shì mùqián hái zài diàochá zhōng, qǐng dàjiā qièwù wàichuán."
   }
  ],
  "colloFull": [
   {
    "zh": "切勿乱扔垃圾",
    "vn": "tuyệt đối đừng vứt rác bừa bãi",
    "py": "Qièwù luàn rēng lājī"
   },
   {
    "zh": "切勿外传",
    "vn": "tuyệt đối đừng nói ra ngoài",
    "py": "Qièwù wàichuán"
   },
   {
    "zh": "切勿轻信",
    "vn": "đừng dễ dàng tin",
    "py": "Qièwù qīngxìn"
   },
   {
    "zh": "切勿酒后开车",
    "vn": "tuyệt đối không lái xe sau khi uống rượu",
    "py": "Qièwù jiǔ hòu kāichē"
   },
   {
    "zh": "切勿放弃",
    "vn": "đừng bao giờ từ bỏ",
    "py": "Qièwù fàngqì"
   }
  ],
  "patterns": [
   {
    "s": "切勿 + V（cụm động từ）",
    "m": "tuyệt đối đừng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ở nơi công cộng, tuyệt đối đừng tuỳ tiện kết nối wifi miễn phí, kẻo thông tin cá nhân bị rò rỉ.",
    "answer": "在公共场所切勿随便连接免费无线网络，以免个人信息被泄露。",
    "note": "以免 = để tránh (HSK 5); 泄露 (từ mới).",
    "pair": "以免",
    "answerPy": "Zài gōnggòng chǎngsuǒ qièwù suíbiàn liánjiē miǎnfèi wúxiàn wǎngluò, yǐmiǎn gèrén xìnxī bèi xièlòu."
   },
   {
    "promptLang": "vi",
    "prompt": "Giảm cân là việc không thể thành trong một lần, tuyệt đối đừng nóng vội.",
    "answer": "减肥不可能一蹴而就，切勿操之过急。",
    "note": "Ôn 一蹴而就 (顶石 Bài 8).",
    "pair": "一蹴而就",
    "answerPy": "Jiǎnféi bù kěnéng yícù'érjiù, qièwù cāo zhī guò jí."
   }
  ]
 }
];

var dialogData = [
 {
  "scene": "课文1 · 真的，你的隐私只值一分钱！ · Nguồn: 《新周刊》官方帐号文章 (2018年4月)",
  "preQuiz": [
   {
    "q": "邓玉峰在哪里举办了个人展览？",
    "opts": [
     "武汉美术馆",
     "北京美术馆",
     "湖北博物馆"
    ],
    "ans": 0
   },
   {
    "q": "这场展览展出的是什么？",
    "opts": [
     "邓玉峰自己画的三十多幅画",
     "从黑市买来的34.6万条个人信息",
     "网购平台捐出的旧手机"
    ],
    "ans": 1
   },
   {
    "q": "艺术家说，一条个人信息的最低价格是多少？",
    "opts": [
     "一块钱",
     "三十元",
     "一分钱"
    ],
    "ans": 2
   },
   {
    "q": "志愿者给信息的主人发短信邀请他们看展，结果怎么样？",
    "opts": [
     "只收到了一条回复：“有病吧！”",
     "很多人都来看了展览",
     "短信全都没有发出去"
    ],
    "ans": 0
   },
   {
    "q": "作者认为，和“大洋彼岸的老外”相比，我们对隐私的态度怎么样？",
    "opts": [
     "太小气了",
     "可能太大方了",
     "差不多"
    ],
    "ans": 1
   },
   {
    "q": "作者为什么说“单凭一己之力”保护不了个人信息？",
    "opts": [
     "个人信息根本没有价值",
     "网速升级得太慢",
     "到处都是防不胜防的漏洞"
    ],
    "ans": 2
   },
   {
    "q": "授权明细后面只写一个“等”字，问题在哪儿？",
    "opts": [
     "看似只开了一条小缝，其实推开了一扇大门",
     "用户看不懂这个字",
     "应用会因此无法使用"
    ],
    "ans": 0
   },
   {
    "q": "有人出30元让人从各个角度自拍30张照片，作者为什么怀疑？",
    "opts": [
     "照片拍得不够好看",
     "可能和面部识别技术有关",
     "报酬给得太高了"
    ],
    "ans": 1
   },
   {
    "q": "那位女士为什么遭到外卖骑手的谩骂和恐吓？",
    "opts": [
     "她没有付外卖钱",
     "她故意写错了地址",
     "她给骑手打了差评"
    ],
    "ans": 2
   },
   {
    "q": "文中“借着大数据的东风”是什么意思？",
    "opts": [
     "凭借大数据蓬勃发展的形势行事",
     "利用天气变化做生意",
     "向东方国家学习大数据"
    ],
    "ans": 0
   },
   {
    "q": "作者认为“方便”和“自由”是什么关系？",
    "opts": [
     "方便就是自由",
     "方便不能代替自由，反而可能让人被消费主义绑架",
     "有了自由才会有方便"
    ],
    "ans": 1
   },
   {
    "q": "面对海量的个人信息泄露，作者认为什么尤为必要？",
    "opts": [
     "个人的力量",
     "更快的网速",
     "制度的约束"
    ],
    "ans": 2
   },
   {
    "q": "文章最后，作者提醒我们什么？",
    "opts": [
     "重视每条个人信息，切勿放弃隐私权",
     "尽量少用互联网",
     "把个人信息卖个好价钱"
    ],
    "ans": 0
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "最近，湖北青年艺术家邓玉峰在武汉美术馆举办了一场个人展览，展览的东西有点特别：从黑市购买的34.6万条个人信息，包括姓名、电话、住址、银行存款等内容。",
    "py": "Zuìjìn, Húběi qīngnián yìshùjiā Dèng Yùfēng zài Wǔhàn Měishùguǎn jǔbàn le yì chǎng gèrén zhǎnlǎn, zhǎnlǎn de dōngxi yǒudiǎn tèbié: cóng hēishì gòumǎi de 34.6 wàn tiáo gèrén xìnxī, bāokuò xìngmíng, diànhuà, zhùzhǐ, yínháng cúnkuǎn děng nèiróng.",
    "vn": "Gần đây, nghệ sĩ trẻ người Hồ Bắc Đặng Ngọc Phong mở một cuộc triển lãm cá nhân tại Bảo tàng Mỹ thuật Vũ Hán. Thứ được trưng bày khá đặc biệt: 346.000 dòng thông tin cá nhân mua từ chợ đen, gồm họ tên, số điện thoại, địa chỉ, tiền gửi ngân hàng…"
   },
   {
    "sp": 0,
    "zh": "一些信息细化到令人瞠目结舌的地步：除了基本的姓名住址，还有网购记录、购票记录、家用车发动机号等。",
    "py": "Yìxiē xìnxī xìhuà dào lìng rén chēngmù-jiéshé de dìbù: chúle jīběn de xìngmíng zhùzhǐ, hái yǒu wǎnggòu jìlù, gòupiào jìlù, jiāyòngchē fādòngjīhào děng.",
    "vn": "Có những thông tin chi tiết đến mức khiến người ta há hốc mồm: ngoài họ tên, địa chỉ cơ bản còn có lịch sử mua hàng trên mạng, lịch sử mua vé, cả số máy của xe ô tô gia đình…"
   },
   {
    "sp": 0,
    "zh": "好奇的记者询问邓玉峰一条信息的最低价格，艺术家给出的答案是：“一分钱。”",
    "py": "Hàoqí de jìzhě xúnwèn Dèng Yùfēng yì tiáo xìnxī de zuì dī jiàgé, yìshùjiā gěichū de dá'àn shì: “yì fēn qián.”",
    "vn": "Phóng viên tò mò hỏi Đặng Ngọc Phong giá thấp nhất của một dòng thông tin, câu trả lời của người nghệ sĩ là: “Một xu.”"
   },
   {
    "sp": 0,
    "zh": "原来只用花一分钱，就能买到一个人这么多的秘密。",
    "py": "Yuánlái zhǐ yòng huā yì fēn qián, jiù néng mǎidào yí gè rén zhème duō de mìmì.",
    "vn": "Hoá ra chỉ cần bỏ ra một xu là mua được ngần ấy bí mật của một con người."
   },
   {
    "sp": 0,
    "zh": "开展前邓玉峰还找来了几个志愿者，给这些信息的主人发短信，邀请他们来观看这场展览。",
    "py": "Kāizhǎn qián Dèng Yùfēng hái zhǎolái le jǐ gè zhìyuànzhě, gěi zhèxiē xìnxī de zhǔrén fā duǎnxìn, yāoqǐng tāmen lái guānkàn zhè chǎng zhǎnlǎn.",
    "vn": "Trước ngày khai mạc, Đặng Ngọc Phong còn nhờ mấy tình nguyện viên nhắn tin cho chủ nhân của những thông tin này, mời họ đến xem triển lãm."
   },
   {
    "sp": 0,
    "zh": "但在开展当天上午，只收到了一条回复：“有病吧！”",
    "py": "Dàn zài kāizhǎn dàngtiān shàngwǔ, zhǐ shōudào le yì tiáo huífù: “yǒu bìng ba!”",
    "vn": "Nhưng đến sáng hôm khai mạc, chỉ nhận được đúng một tin trả lời: “Bị điên à!”"
   },
   {
    "sp": 0,
    "zh": "我们是不是对隐私太大方了？",
    "py": "Wǒmen shì bu shì duì yǐnsī tài dàfang le?",
    "vn": "Có phải chúng ta quá “hào phóng” với sự riêng tư của mình?"
   },
   {
    "sp": 0,
    "zh": "身在中国，我们常常听到一种声音：大洋彼岸的老外对于隐私太小气，连问个生日、年龄、工作都得小心翼翼。",
    "py": "Shēn zài Zhōngguó, wǒmen chángcháng tīngdào yì zhǒng shēngyīn: dàyáng bǐ'àn de lǎowài duìyú yǐnsī tài xiǎoqì, lián wèn gè shēngrì, niánlíng, gōngzuò dōu děi xiǎoxīn-yìyì.",
    "vn": "Sống ở Trung Quốc, ta thường nghe một luồng ý kiến: người nước ngoài bên kia đại dương quá “keo kiệt” chuyện riêng tư, đến hỏi ngày sinh, tuổi tác, công việc cũng phải dè dặt."
   },
   {
    "sp": 0,
    "zh": "然而，反过来想，是不是我们对隐私太大方了呢？",
    "py": "Rán'ér, fǎn guòlai xiǎng, shì bu shì wǒmen duì yǐnsī tài dàfang le ne?",
    "vn": "Thế nhưng nghĩ ngược lại, phải chăng chính chúng ta mới quá hào phóng với sự riêng tư?"
   },
   {
    "sp": 0,
    "zh": "打开手机，看看垃圾短信划几下才能划到头？打开邮箱，广告邮件是不是多到删都懒得删？更不要说无数骚扰电话，一张口就能准确地报上你的姓氏。",
    "py": "Dǎkāi shǒujī, kànkan lājī duǎnxìn huá jǐ xià cáinéng huá dào tóu? Dǎkāi yóuxiāng, guǎnggào yóujiàn shì bu shì duō dào shān dōu lǎnde shān? Gèng búyào shuō wúshù sāorǎo diànhuà, yì zhāng kǒu jiù néng zhǔnquè de bào shàng nǐ de xìngshì.",
    "vn": "Mở điện thoại ra, xem tin nhắn rác phải vuốt mấy lần mới hết? Mở hộp thư, chẳng phải thư quảng cáo nhiều đến mức xoá cũng chẳng buồn xoá sao? Chưa kể vô số cuộc gọi làm phiền, vừa mở miệng đã gọi đúng họ của bạn."
   },
   {
    "sp": 0,
    "zh": "身处互联网社会中的我们，很难像过去一样，把自己包裹起来，独善其身。",
    "py": "Shēnchǔ hùliánwǎng shèhuì zhōng de wǒmen, hěn nán xiàng guòqu yíyàng, bǎ zìjǐ bāoguǒ qǐlai, dúshàn-qíshēn.",
    "vn": "Sống giữa xã hội Internet, chúng ta khó mà như ngày trước, bọc kín mình lại để đứng ngoài một mình."
   },
   {
    "sp": 0,
    "zh": "网速升级短短几年，我们的个人信息就像洪水一样决堤而出，外卖网站、网购平台、社交软件……到处都是防不胜防的漏洞，单凭一己之力，永远不可能堵得上。",
    "py": "Wǎngsù shēngjí duǎnduǎn jǐ nián, wǒmen de gèrén xìnxī jiù xiàng hóngshuǐ yíyàng juédī'érchū, wàimài wǎngzhàn, wǎnggòu píngtái, shèjiāo ruǎnjiàn…… dàochù dōu shì fángbùshèngfáng de lòudòng, dān píng yījǐ zhī lì, yǒngyuǎn bù kěnéng dǔ de shàng.",
    "vn": "Tốc độ mạng mới nâng cấp có mấy năm, thông tin cá nhân của chúng ta đã như nước lũ vỡ đê tuôn ra: trang gọi đồ ăn, nền tảng mua sắm, ứng dụng mạng xã hội… đâu đâu cũng là lỗ hổng phòng không xuể, chỉ dựa vào sức một mình thì mãi mãi không bịt nổi."
   },
   {
    "sp": 0,
    "zh": "百度老总李彦宏其实说得没错，短短数年，我们已经适应了“互联网+”的生活，很多人为了便利，部分地让渡了自己的隐私权。",
    "py": "Bǎidù lǎozǒng Lǐ Yànhóng qíshí shuō de méicuò, duǎnduǎn shù nián, wǒmen yǐjīng shìyìng le “hùliánwǎng +” de shēnghuó, hěn duō rén wèile biànlì, bùfen de ràngdù le zìjǐ de yǐnsīquán.",
    "vn": "Ông chủ Baidu Lý Ngạn Hoành thật ra nói không sai: chỉ trong vài năm ngắn ngủi, ta đã quen với cuộc sống “Internet+”, nhiều người vì tiện lợi mà đã nhượng lại một phần quyền riêng tư của mình."
   },
   {
    "sp": 0,
    "zh": "互联网授权协议成了“卖身契”",
    "py": "Hùliánwǎng shòuquán xiéyì chéng le “màishēnqì”",
    "vn": "Thoả thuận cấp quyền trên Internet thành “văn tự bán thân”"
   },
   {
    "sp": 0,
    "zh": "那些在屏幕上一闪而过的用户协议，会不会藏着什么陷阱呢？",
    "py": "Nàxiē zài píngmù shàng yìshǎn'érguò de yònghù xiéyì, huì bu huì cángzhe shénme xiànjǐng ne?",
    "vn": "Những thoả thuận người dùng lướt qua vụt một cái trên màn hình, liệu có giấu cạm bẫy gì không?"
   },
   {
    "sp": 0,
    "zh": "最典型的例子就是，很多应用让用户打勾授权，但授权明细后面只是含糊地写个“等”字，你以为你只是开了一条小缝，但其实推开的是一扇大门，可以让他人堂而皇之地收集你的个人信息。",
    "py": "Zuì diǎnxíng de lìzi jiùshì, hěn duō yìngyòng ràng yònghù dǎgōu shòuquán, dàn shòuquán míngxì hòumian zhǐshì hánhu de xiě gè “děng” zì, nǐ yǐwéi nǐ zhǐshì kāi le yì tiáo xiǎo fèng, dàn qíshí tuīkāi de shì yí shàn dàmén, kěyǐ ràng tārén táng'érhuángzhī de shōují nǐ de gèrén xìnxī.",
    "vn": "Ví dụ điển hình nhất là: nhiều ứng dụng bắt người dùng tích chọn để cấp quyền, nhưng sau danh mục quyền chỉ ghi mập mờ một chữ “v.v.”. Bạn tưởng mình chỉ hé một khe nhỏ, thật ra lại đẩy toang cả một cánh cửa lớn, để người khác ngang nhiên thu thập thông tin cá nhân của bạn."
   },
   {
    "sp": 0,
    "zh": "近日，一些居心不良者在网上发布有偿任务，如从各个角度自拍30张照片发给对方即可获得30元报酬，如果联系到最近大热的面部识别技术，不能不让人对其真实目的产生怀疑。",
    "py": "Jìnrì, yìxiē jūxīn-bùliáng zhě zài wǎngshang fābù yǒucháng rènwu, rú cóng gègè jiǎodù zìpāi 30 zhāng zhàopiàn fāgěi duìfāng jí kě huòdé 30 yuán bàochou, rúguǒ liánxì dào zuìjìn dà rè de miànbù shíbié jìshù, bù néng bú ràng rén duì qí zhēnshí mùdì chǎnshēng huáiyí.",
    "vn": "Gần đây, một số kẻ có ý đồ xấu đăng “nhiệm vụ có thù lao” trên mạng, chẳng hạn tự chụp 30 tấm ảnh từ đủ các góc rồi gửi cho họ là nhận được 30 tệ. Nếu liên hệ với công nghệ nhận diện khuôn mặt đang rất “hot” gần đây, không thể không khiến người ta nghi ngờ mục đích thật của họ."
   },
   {
    "sp": 0,
    "zh": "还有媒体报道过，一位女士因为给外卖骑手打了差评，遭到对方无休止的谩骂和恐吓。而对方正是根据外卖信息上的地址电话一路找来的。",
    "py": "Hái yǒu méitǐ bàodào guò, yí wèi nǚshì yīnwèi gěi wàimài qíshǒu dǎ le chàpíng, zāodào duìfāng wú xiūzhǐ de mànmà hé kǒnghè. Ér duìfāng zhèngshì gēnjù wàimài xìnxī shàng de dìzhǐ diànhuà yílù zhǎolái de.",
    "vn": "Còn có báo đưa tin: một phụ nữ vì đánh giá xấu một shipper giao đồ ăn mà bị người đó chửi bới, đe doạ không dứt. Mà người đó lần ra cô ấy chính nhờ địa chỉ, số điện thoại trên đơn đặt đồ ăn."
   },
   {
    "sp": 0,
    "zh": "这不禁让人担忧，大量的购物网站掌握了用户的私人信息，如何保证这些信息不被非法利用呢？",
    "py": "Zhè bùjīn ràng rén dānyōu, dàliàng de gòuwù wǎngzhàn zhǎngwò le yònghù de sīrén xìnxī, rúhé bǎozhèng zhèxiē xìnxī bú bèi fēifǎ lìyòng ne?",
    "vn": "Điều này khiến người ta không khỏi lo lắng: vô số trang mua sắm nắm trong tay thông tin riêng của người dùng, làm sao đảm bảo những thông tin ấy không bị sử dụng trái phép?"
   },
   {
    "sp": 0,
    "zh": "有了这样的前车之鉴，用户在评价商品时，还能理直气壮地有一说一吗？",
    "py": "Yǒu le zhèyàng de qiánchēzhījiàn, yònghù zài píngjià shāngpǐn shí, hái néng lǐzhí-qìzhuàng de yǒuyī-shuōyī ma?",
    "vn": "Có bài học nhãn tiền như vậy rồi, người dùng khi đánh giá sản phẩm còn dám thẳng thắn có sao nói vậy nữa không?"
   },
   {
    "sp": 0,
    "zh": "别当了韭菜还不自知",
    "py": "Bié dāng le jiǔcài hái bú zìzhī",
    "vn": "Đừng làm “hẹ” cho người ta gặt mà không hay biết"
   },
   {
    "sp": 0,
    "zh": "根据对中国网络购物市场的预测，2018年网络购物用户数量将超过6亿。",
    "py": "Gēnjù duì Zhōngguó wǎngluò gòuwù shìchǎng de yùcè, 2018 nián wǎngluò gòuwù yònghù shùliàng jiāng chāoguò 6 yì.",
    "vn": "Theo dự báo về thị trường mua sắm trực tuyến Trung Quốc, năm 2018 số người dùng mua sắm trực tuyến sẽ vượt 600 triệu."
   },
   {
    "sp": 0,
    "zh": "电商大佬们借着大数据的东风，可能比你更懂你自己。",
    "py": "Diànshāng dàlǎo men jièzhe dà shùjù de dōngfēng, kěnéng bǐ nǐ gèng dǒng nǐ zìjǐ.",
    "vn": "Các ông trùm thương mại điện tử nương theo “ngọn gió đông” dữ liệu lớn, có khi còn hiểu bạn hơn chính bạn."
   },
   {
    "sp": 0,
    "zh": "当我们享受着线上购物的便利时，殊不知我们的生活方式、个人偏好乃至通讯地址都被大数据平台悉数掌握，无异于在各大平台上裸奔，毫无隐私可言。",
    "py": "Dāng wǒmen xiǎngshòu zhe xiànshàng gòuwù de biànlì shí, shūbùzhī wǒmen de shēnghuó fāngshì, gèrén piānhào nǎizhì tōngxùn dìzhǐ dōu bèi dà shùjù píngtái xīshù zhǎngwò, wúyìyú zài gè dà píngtái shàng luǒbēn, háowú yǐnsī kě yán.",
    "vn": "Khi ta đang tận hưởng sự tiện lợi của mua sắm trực tuyến, đâu ngờ lối sống, sở thích, thậm chí địa chỉ liên lạc đều đã bị các nền tảng dữ liệu lớn nắm trọn, chẳng khác nào “chạy trần” trên các nền tảng lớn, chẳng còn chút riêng tư nào."
   },
   {
    "sp": 0,
    "zh": "一些不良商家，仗着手握用户信息，不再下功夫提升服务水平，反正服务和产品再烂，都能赚得盆满钵满。",
    "py": "Yìxiē bùliáng shāngjiā, zhàngzhe shǒu wò yònghù xìnxī, bú zài xià gōngfu tíshēng fúwù shuǐpíng, fǎnzhèng fúwù hé chǎnpǐn zài làn, dōu néng zhuàn de pénmǎn-bōmǎn.",
    "vn": "Một số nhà buôn bất lương, ỷ vào việc nắm trong tay thông tin người dùng, không còn chịu bỏ công nâng cao chất lượng phục vụ, đằng nào dịch vụ và sản phẩm tệ đến mấy cũng vẫn hốt bạc."
   },
   {
    "sp": 0,
    "zh": "可悲的是，很多用户当了任人宰割的韭菜还不自知，这种唾手可得的“方便”让我们产生了“自由”的错觉，然而“方便”非但不是“自由”的替代品，反而可能带我们通往“自由”的反面，被消费主义绑架。",
    "py": "Kěbēi de shì, hěn duō yònghù dāng le rènrén-zǎigē de jiǔcài hái bú zìzhī, zhè zhǒng tuòshǒu-kědé de “fāngbiàn” ràng wǒmen chǎnshēng le “zìyóu” de cuòjué, rán'ér “fāngbiàn” fēidàn bú shì “zìyóu” de tìdàipǐn, fǎn'ér kěnéng dài wǒmen tōngwǎng “zìyóu” de fǎnmiàn, bèi xiāofèi zhǔyì bǎngjià.",
    "vn": "Đáng buồn là nhiều người dùng bị làm “hẹ” cho người ta tuỳ ý cắt gặt mà vẫn không hay biết. Thứ “tiện lợi” dễ như trở bàn tay này khiến ta có ảo giác về “tự do”; thế nhưng “tiện lợi” chẳng những không phải là thứ thay thế cho “tự do”, trái lại còn có thể dẫn ta đến cái ngược lại với “tự do” — bị chủ nghĩa tiêu dùng trói buộc."
   },
   {
    "sp": 0,
    "zh": "连接世界的互联网，可能正在成为信息的一个大筛子。",
    "py": "Liánjiē shìjiè de hùliánwǎng, kěnéng zhèngzài chéngwéi xìnxī de yí gè dà shāizi.",
    "vn": "Internet nối liền thế giới có lẽ đang trở thành một cái sàng thông tin khổng lồ."
   },
   {
    "sp": 0,
    "zh": "泥沙俱下之中，不乏海量的个人信息泄露。",
    "py": "Níshā-jùxià zhīzhōng, bùfá hǎiliàng de gèrén xìnxī xièlòu.",
    "vn": "Giữa dòng thông tin lẫn lộn tốt xấu ấy, không thiếu những vụ rò rỉ thông tin cá nhân với số lượng khổng lồ."
   },
   {
    "sp": 0,
    "zh": "在它面前，任何个人的力量都是渺小的，对此制度的约束尤为必要。",
    "py": "Zài tā miànqián, rènhé gèrén de lìliang dōu shì miǎoxiǎo de, duì cǐ zhìdù de yuēshù yóuwéi bìyào.",
    "vn": "Trước nó, sức lực của bất kỳ cá nhân nào cũng đều nhỏ bé, vì thế sự ràng buộc của chế độ, luật lệ lại càng đặc biệt cần thiết."
   },
   {
    "sp": 0,
    "zh": "而作为千百年来习惯了连“你吃了吗”都要问一问的普通中国人，实在应该重新审视个人隐私这个问题了。",
    "py": "Ér zuòwéi qiān bǎi nián lái xíguàn le lián “nǐ chī le ma” dōu yào wèn yi wèn de pǔtōng Zhōngguórén, shízài yīnggāi chóngxīn shěnshì gèrén yǐnsī zhège wèntí le.",
    "vn": "Còn những người Trung Quốc bình thường như chúng ta — bao đời nay quen cả việc gặp ai cũng phải hỏi một câu “Ăn cơm chưa?” — thật sự nên nhìn nhận lại vấn đề riêng tư cá nhân."
   },
   {
    "sp": 0,
    "zh": "身处互联网时代的中国人，对每条个人信息都应当重视起来，切勿放弃这个权利，否则总有一天，你的隐私将连一分钱都不值。",
    "py": "Shēnchǔ hùliánwǎng shídài de Zhōngguórén, duì měi tiáo gèrén xìnxī dōu yīngdāng zhòngshì qǐlai, qièwù fàngqì zhège quánlì, fǒuzé zǒng yǒu yì tiān, nǐ de yǐnsī jiāng lián yì fēn qián dōu bù zhí.",
    "vn": "Người Trung Quốc sống trong thời đại Internet phải coi trọng từng dòng thông tin cá nhân, tuyệt đối đừng từ bỏ quyền này; nếu không, sẽ có ngày sự riêng tư của bạn đến một xu cũng chẳng đáng."
   }
  ]
 }
];

var synonymData = [
 {
  "pair": "含糊 — 模糊",
  "same": "Đều là tính từ, nghĩa chung “không rõ ràng”; khi nói về cách diễn đạt có lúc dùng thay nhau được: 说法含糊 / 说法模糊.",
  "sameEx": {
   "zh": "这份协议的说法有些含糊／模糊，看不出到底要收集哪些信息。",
   "vn": "Thoả thuận này viết hơi mập mờ, không nhìn ra rốt cuộc muốn thu thập những thông tin gì."
  },
  "items": [
   {
    "word": "含糊",
    "points": [
     "Nói về LỜI NÓI, THÁI ĐỘ: nói, viết cố ý hoặc vô ý không rõ ràng (含糊地写个“等”字, 回答得很含糊).",
     "Cụm hay gặp: 含糊其辞 (nói lấp lửng), 含糊不清.",
     "毫不含糊 / 一点儿也不含糊 = dứt khoát, làm đâu ra đấy (nghĩa khen) — 模糊 không có cách dùng này."
    ],
    "ex": [
     {
      "zh": "问到那笔钱去了哪里，他回答得很含糊，让人越发怀疑。",
      "vn": "Hỏi đến khoản tiền ấy đi đâu, anh ta trả lời rất mập mờ, khiến người ta càng thêm nghi ngờ."
     },
     {
      "zh": "她做起事来毫不含糊，交给她的任务从来没出过错。",
      "vn": "Cô ấy làm việc dứt khoát đâu ra đấy, việc giao cho cô ấy chưa bao giờ sai sót."
     }
    ]
   },
   {
    "word": "模糊",
    "points": [
     "Nói về HÌNH ẢNH, ÂM THANH, KÝ ỨC, KHÁI NIỆM: mờ, nhoè, không rõ nét (照片模糊, 记忆模糊, 界限模糊).",
     "Còn làm động từ: 模糊了界限 / 模糊了视线 (làm mờ đi).",
     "Thường là trạng thái khách quan, không hàm ý cố tình như 含糊."
    ],
    "ex": [
     {
      "zh": "雾太大了，远处的高楼看起来一片模糊。",
      "vn": "Sương mù dày quá, toà nhà cao phía xa trông nhoè nhoẹt."
     },
     {
      "zh": "手机和网络让工作和生活的界限越来越模糊。",
      "vn": "Điện thoại và Internet khiến ranh giới giữa công việc và cuộc sống ngày càng mờ nhạt."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "监控录像太＿＿了，警察看不清小偷的脸。",
    "options": [
     "含糊",
     "模糊"
    ],
    "answer": 1,
    "why": "Hình ảnh không rõ nét → 模糊."
   },
   {
    "sentence": "问他到底同不同意，他总是＿＿其辞。",
    "options": [
     "含糊",
     "模糊"
    ],
    "answer": 0,
    "why": "Thành ngữ cố định 含糊其辞 = nói lấp lửng."
   },
   {
    "sentence": "时间久了，那天发生的事在我的记忆里已经很＿＿了。",
    "options": [
     "含糊",
     "模糊"
    ],
    "answer": 1,
    "why": "Ký ức mờ đi → 模糊."
   },
   {
    "sentence": "这位老师批改作业一点儿也不＿＿，每个错字都会圈出来。",
    "options": [
     "含糊",
     "模糊"
    ],
    "answer": 0,
    "why": "一点儿也不含糊 = làm việc đâu ra đấy."
   }
  ]
 },
 {
  "pair": "渺小 — 渺茫",
  "same": "Đều có chữ 渺 (xa xăm, mờ mịt), đều là tính từ, Hán Việt gần nhau (diểu tiểu / diểu mang) nên học sinh rất hay lẫn; nhưng hầu như KHÔNG thay nhau được.",
  "sameEx": {
   "zh": "在大自然面前，人显得十分渺小；可是如果放弃努力，未来的希望就会更加渺茫。",
   "vn": "Trước thiên nhiên, con người thật nhỏ bé; nhưng nếu buông bỏ nỗ lực, hy vọng tương lai sẽ càng mong manh."
  },
  "items": [
   {
    "word": "渺小",
    "points": [
     "Nghĩa: NHỎ BÉ, không đáng kể — nói về người, sức lực, vai trò khi đặt cạnh cái to lớn.",
     "Hay đi với: 显得 / 感到 + 渺小; 渺小的个人; 力量渺小.",
     "Trái nghĩa: 伟大 / 巨大."
    ],
    "ex": [
     {
      "zh": "站在雪山脚下，我第一次觉得自己这么渺小。",
      "vn": "Đứng dưới chân núi tuyết, lần đầu tiên tôi thấy mình nhỏ bé đến thế."
     },
     {
      "zh": "一个人的力量虽然渺小，但千千万万个人加起来就能改变很多事。",
      "vn": "Sức một người tuy nhỏ bé, nhưng hàng nghìn hàng vạn người cộng lại thì thay đổi được nhiều điều."
     }
    ]
   },
   {
    "word": "渺茫",
    "points": [
     "Nghĩa: MỜ MỊT, MONG MANH — nói về hy vọng, tiền đồ, tin tức (希望渺茫, 前途渺茫, 音信渺茫).",
     "Cũng tả cảnh vật mịt mù xa xăm (烟波渺茫), nhưng ít gặp.",
     "Không dùng tả kích thước hay sức lực."
    ],
    "ex": [
     {
      "zh": "已经过去一个星期了，找到失踪渔民的希望越来越渺茫。",
      "vn": "Đã một tuần trôi qua, hy vọng tìm thấy ngư dân mất tích ngày càng mong manh."
     },
     {
      "zh": "那时他没有学历也没有门路，觉得自己的前途一片渺茫。",
      "vn": "Hồi đó anh ấy không bằng cấp cũng không quan hệ, thấy tương lai mình mịt mù."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "和宇宙相比，地球显得非常＿＿。",
    "options": [
     "渺小",
     "渺茫"
    ],
    "answer": 0,
    "why": "So sánh kích thước, tầm vóc → 渺小."
   },
   {
    "sentence": "比赛只剩最后一分钟，他们赢的希望已经十分＿＿。",
    "options": [
     "渺小",
     "渺茫"
    ],
    "answer": 1,
    "why": "希望 + 渺茫 = hy vọng mong manh."
   },
   {
    "sentence": "别觉得自己＿＿，每个人都能为社会做点什么。",
    "options": [
     "渺小",
     "渺茫"
    ],
    "answer": 0,
    "why": "Tự thấy mình nhỏ bé → 渺小."
   },
   {
    "sentence": "出国留学的事一拖再拖，现在看来越来越＿＿了。",
    "options": [
     "渺小",
     "渺茫"
    ],
    "answer": 1,
    "why": "Một dự định, hy vọng ngày càng mờ mịt → 渺茫."
   }
  ]
 },
 {
  "pair": "泄露 — 透露",
  "same": "Đều là động từ, nghĩa “để lộ ra, nói ra thông tin”; tân ngữ đều có thể là 消息 / 秘密 / 信息.",
  "sameEx": {
   "zh": "比赛结果正式公布以前，谁也不许把消息泄露／透露出去。",
   "vn": "Trước khi chính thức công bố kết quả cuộc thi, không ai được để lộ tin ra ngoài."
  },
  "items": [
   {
    "word": "泄露",
    "points": [
     "Nhấn mạnh thông tin KHÔNG ĐƯỢC PHÉP lộ mà bị lộ — thường do sơ suất, bị đánh cắp; mang nghĩa XẤU.",
     "Hay gặp: 信息泄露, 泄露机密 / 隐私, 遭到泄露, 数据泄露事件.",
     "Chủ thể có thể là người, cũng có thể là hệ thống (系统漏洞导致数据泄露)."
    ],
    "ex": [
     {
      "zh": "由于员工操作失误，五千名客户的银行卡信息遭到了泄露。",
      "vn": "Do nhân viên thao tác sai, thông tin thẻ ngân hàng của năm nghìn khách hàng đã bị rò rỉ."
     },
     {
      "zh": "他因为把公司的机密泄露给对手，被开除了。",
      "vn": "Anh ta bị đuổi việc vì làm lộ bí mật công ty cho đối thủ."
     }
    ]
   },
   {
    "word": "透露",
    "points": [
     "Nhấn mạnh CHỦ Ý nói ra MỘT PHẦN, hé lộ — trung tính, thường là người có thẩm quyền hé lộ với báo chí, bạn bè.",
     "Hay gặp: 向记者透露, 据……透露, 透露出……的意思 / 心情.",
     "Không dùng cho hệ thống, dữ liệu bị rò rỉ (×数据透露)."
    ],
    "ex": [
     {
      "zh": "导演在采访中透露，这部电影明年春节上映。",
      "vn": "Đạo diễn hé lộ trong buổi phỏng vấn rằng bộ phim này sẽ ra rạp vào Tết năm sau."
     },
     {
      "zh": "她笑着向朋友透露：“下个月我就要当妈妈了。”",
      "vn": "Cô ấy cười, hé lộ với bạn bè: “Tháng sau tớ sắp làm mẹ rồi.”"
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "由于网站存在漏洞，几十万用户的数据被＿＿了。",
    "options": [
     "泄露",
     "透露"
    ],
    "answer": 0,
    "why": "Dữ liệu bị lộ do lỗ hổng (không mong muốn) → 泄露."
   },
   {
    "sentence": "据一位不愿透露姓名的官员＿＿，新政策下个月实施。",
    "options": [
     "泄露",
     "透露"
    ],
    "answer": 1,
    "why": "Người có thẩm quyền chủ ý hé lộ với báo chí → 透露."
   },
   {
    "sentence": "医生不得随意＿＿病人的隐私。",
    "options": [
     "泄露",
     "透露"
    ],
    "answer": 0,
    "why": "Làm lộ điều không được phép lộ (隐私) → 泄露."
   },
   {
    "sentence": "他的眼神＿＿出一丝不安。",
    "options": [
     "泄露",
     "透露"
    ],
    "answer": 1,
    "why": "透露出……的心情 / 神情 — hé lộ cảm xúc."
   }
  ]
 }
];

var hvBridgeData = {
 "easy": [
  {
   "zh": "黑市",
   "hv": "hắc thị",
   "vn": "chợ đen",
   "note": "Dịch sát từng chữ: hắc = đen, thị = chợ. Tiếng Việt nói “chợ đen”."
  },
  {
   "zh": "细化",
   "hv": "tế hoá",
   "vn": "chi tiết hoá, cụ thể hoá",
   "note": "Tế = nhỏ, tỉ mỉ (tinh tế, tế bào); 细化方案 = chi tiết hoá phương án."
  },
  {
   "zh": "主义",
   "hv": "chủ nghĩa",
   "vn": "chủ nghĩa; lối, thói",
   "note": "Trùng khít: 消费主义 = chủ nghĩa tiêu dùng."
  },
  {
   "zh": "骚扰",
   "hv": "tao nhiễu",
   "vn": "quấy rối, làm phiền",
   "note": "Gần với “quấy nhiễu”; 骚扰电话 = cuộc gọi làm phiền / cuộc gọi rác."
  },
  {
   "zh": "漏洞",
   "hv": "lậu động",
   "vn": "lỗ hổng, kẽ hở",
   "note": "Lậu = rò rỉ (như “lậu thuế”), động = hang, lỗ. 系统漏洞 = lỗ hổng hệ thống."
  },
  {
   "zh": "识别",
   "hv": "thức biệt",
   "vn": "nhận diện, nhận biết",
   "note": "Thức = biết (tri thức), biệt = phân biệt. 面部识别 = nhận diện khuôn mặt."
  },
  {
   "zh": "恐吓",
   "hv": "khủng hách",
   "vn": "đe doạ, hăm doạ",
   "note": "Khủng = sợ (khủng bố, khủng hoảng); hách = doạ. Tiếng Việt nói “đe doạ”."
  },
  {
   "zh": "谩骂",
   "hv": "mạn mạ",
   "vn": "chửi bới, mạt sát",
   "note": "Mạ = chửi (như “lăng mạ”)."
  },
  {
   "zh": "审视",
   "hv": "thẩm thị",
   "vn": "xem xét kỹ, nhìn nhận lại",
   "note": "Thẩm = xét kỹ (thẩm định, thẩm tra), thị = nhìn. 重新审视 = nhìn nhận lại."
  },
  {
   "zh": "彼岸",
   "hv": "bỉ ngạn",
   "vn": "bờ bên kia",
   "note": "Tiếng Việt có “bỉ ngạn” trong văn Phật giáo (bến bờ giác ngộ); trong bài chỉ nghĩa đen: bên kia đại dương."
  },
  {
   "zh": "卖身契",
   "hv": "mại thân khế",
   "vn": "văn tự bán thân",
   "note": "Khế = khế ước, giấy giao kèo. Trong bài: thoả thuận cấp quyền bất hợp lý, như “bán” sự riêng tư."
  }
 ],
 "idiom": [
  {
   "zh": "瞠目结舌",
   "hv": "sanh mục kết thiệt",
   "vn": "trố mắt há mồm, sững sờ",
   "note": "Sanh mục = trợn mắt, kết thiệt = lưỡi cứng lại → không nói nên lời."
  },
  {
   "zh": "独善其身",
   "hv": "độc thiện kỳ thân",
   "vn": "chỉ lo giữ mình",
   "note": "Tiếng Việt có dùng nguyên câu “độc thiện kỳ thân” (Mạnh Tử: cùng tắc độc thiện kỳ thân)."
  },
  {
   "zh": "防不胜防",
   "hv": "phòng bất thắng phòng",
   "vn": "phòng không xuể",
   "note": "Thắng ở đây = kham nổi, xuể (không phải “chiến thắng”)."
  },
  {
   "zh": "前车之鉴",
   "hv": "tiền xa chi giám",
   "vn": "bài học nhãn tiền, vết xe đổ",
   "note": "Giám = gương soi (như “giám” trong “tấm gương tày liếp”)."
  },
  {
   "zh": "居心不良",
   "hv": "cư tâm bất lương",
   "vn": "có ý đồ xấu",
   "note": "“Bất lương” tiếng Việt = gian xảo, xấu xa — nghĩa khá khớp."
  },
  {
   "zh": "唾手可得",
   "hv": "thoá thủ khả đắc",
   "vn": "dễ như trở bàn tay",
   "note": "Thoá thủ = nhổ nước bọt vào lòng bàn tay (sắp bắt tay làm) là đã lấy được."
  },
  {
   "zh": "泥沙俱下",
   "hv": "nê sa câu hạ",
   "vn": "vàng thau lẫn lộn",
   "note": "Nê = bùn, sa = cát, câu = đều → bùn cát cùng trôi xuống."
  }
 ],
 "trap": [
  {
   "zh": "社交",
   "hv": "xã giao",
   "vn": "giao tiếp xã hội, giao thiệp",
   "warn": "BẪY: “xã giao” tiếng Việt thường là lịch sự bề ngoài, hời hợt (câu chào xã giao). 社交 là hoạt động giao tiếp xã hội nói chung; 社交软件 = ứng dụng mạng xã hội, không phải “phần mềm xã giao”."
  },
  {
   "zh": "含糊",
   "hv": "hàm hồ",
   "vn": "mập mờ, không rõ ràng",
   "warn": "BẪY: “hàm hồ” tiếng Việt = nói bừa, vô căn cứ, có ý vu khống. 含糊 chỉ là KHÔNG RÕ RÀNG; 毫不含糊 lại là khen “dứt khoát”."
  },
  {
   "zh": "反面",
   "hv": "phản diện",
   "vn": "mặt trái, mặt ngược lại",
   "warn": "BẪY: “phản diện” tiếng Việt gần như chỉ nhân vật xấu. 反面 trước hết là mặt trái, mặt ngược (自由的反面 = cái ngược lại với tự do); chỉ 反面人物 mới là “vai phản diện”."
  },
  {
   "zh": "授权",
   "hv": "thụ quyền",
   "vn": "cấp quyền, uỷ quyền",
   "warn": "BẪY: 授 (trao) và 受 (nhận) đều đọc “thụ”. 授权 là TRAO quyền cho người khác (打勾授权 = tích chọn cấp quyền), không phải “nhận quyền”."
  },
  {
   "zh": "绑架",
   "hv": "bảng giá",
   "vn": "bắt cóc; trói buộc, khống chế",
   "warn": "BẪY âm: Hán Việt “bảng giá” trùng âm với “bảng giá” (price list) — chẳng liên quan. Nghĩa là bắt cóc; nghĩa bóng: bị trói buộc (被消费主义绑架)."
  },
  {
   "zh": "小气",
   "hv": "tiểu khí",
   "vn": "keo kiệt, bủn xỉn; hẹp hòi",
   "warn": "BẪY: không phải “khí nhỏ” hay “nhỏ mọn” theo nghĩa thân hình. 小气 = keo kiệt, tiếc của; trong bài nói người phương Tây “keo kiệt” về riêng tư (giữ kỹ)."
  },
  {
   "zh": "地步",
   "hv": "địa bộ",
   "vn": "nông nỗi, tình cảnh; mức độ",
   "warn": "BẪY: “địa bộ” tiếng Việt là sổ địa chính, sổ ruộng đất. 地步 = tình cảnh, mức độ (到……的地步)."
  },
  {
   "zh": "泄露",
   "hv": "tiết lộ",
   "vn": "rò rỉ, để lộ (điều không được lộ)",
   "warn": "BẪY: “tiết lộ” tiếng Việt có thể là chủ ý, trung tính (tiết lộ với báo chí) — nghĩa đó tiếng Trung là 透露. 泄露 là bị lộ, bị rò rỉ, mang nghĩa xấu."
  },
  {
   "zh": "海量",
   "hv": "hải lượng",
   "vn": "khổng lồ, số lượng cực lớn",
   "warn": "BẪY: “hải lượng” tiếng Việt = độ lượng rộng như biển (lòng hải lượng). 海量信息 / 数据 = lượng thông tin / dữ liệu khổng lồ."
  },
  {
   "zh": "堂而皇之",
   "hv": "đường nhi hoàng chi",
   "vn": "ngang nhiên, trắng trợn",
   "warn": "BẪY: dễ liên tưởng “đường hoàng” (khen, đàng hoàng). 堂而皇之 gần như luôn CHÊ: ngang nhiên làm việc sai trái."
  }
 ]
};

var matchData = [
 {
  "left": "骚扰",
  "right": "短信"
 },
 {
  "left": "堵上",
  "right": "漏洞"
 },
 {
  "left": "落入",
  "right": "陷阱"
 },
 {
  "left": "面部",
  "right": "识别"
 },
 {
  "left": "让渡",
  "right": "隐私权"
 },
 {
  "left": "打",
  "right": "差评"
 },
 {
  "left": "发布",
  "right": "有偿任务"
 },
 {
  "left": "遭到",
  "right": "谩骂和恐吓"
 },
 {
  "left": "提升",
  "right": "服务水平"
 },
 {
  "left": "重新审视",
  "right": "个人隐私问题"
 },
 {
  "left": "个人信息",
  "right": "泄露"
 },
 {
  "left": "借着",
  "right": "大数据的东风"
 }
];

var fillData = [
 {
  "pre": "这份旅游计划太粗了，每天去哪儿、住哪儿还要再",
  "blank": "细化",
  "post": "一下。",
  "hint": "(chi tiết hoá)",
  "ans": "细化",
  "exp": "细化 + 计划 / 方案 / 步骤: làm cho cụ thể, chi tiết hơn."
 },
 {
  "pre": "他连一杯咖啡都舍不得请别人喝，真是太",
  "blank": "小气",
  "post": "了。",
  "hint": "(keo kiệt)",
  "ans": "小气",
  "exp": "小气 = keo kiệt, tiếc của. Trái nghĩa: 大方."
 },
 {
  "pre": "我已经设置了拦截，可是",
  "blank": "骚扰",
  "post": "电话还是一个接一个地打进来。",
  "hint": "(làm phiền)",
  "ans": "骚扰",
  "exp": "骚扰电话 = cuộc gọi làm phiền (词语搭配 của sách)."
 },
 {
  "pre": "这套系统存在安全",
  "blank": "漏洞",
  "post": "，黑客很容易就能进入。",
  "hint": "(lỗ hổng)",
  "ans": "漏洞",
  "exp": "安全漏洞 = lỗ hổng bảo mật."
 },
 {
  "pre": "安装软件时别急着点“同意”，你可能已经",
  "blank": "授权",
  "post": "它读取你的通讯录了。",
  "hint": "(cấp quyền)",
  "ans": "授权",
  "exp": "授权 + 某人 / 某应用 + V: cấp quyền cho … làm …."
 },
 {
  "pre": "天上不会掉馅饼，“免费领手机”的活动很可能是个",
  "blank": "陷阱",
  "post": "。",
  "hint": "(cạm bẫy)",
  "ans": "陷阱",
  "exp": "是个陷阱 / 落入陷阱 / 设下陷阱."
 },
 {
  "pre": "问他到底什么时候还钱，他总是",
  "blank": "含糊",
  "post": "其辞。",
  "hint": "(mập mờ)",
  "ans": "含糊",
  "exp": "含糊其辞 = nói lấp lửng, cố tình không rõ ràng."
 },
 {
  "pre": "现在很多手机都能用面部",
  "blank": "识别",
  "post": "解锁。",
  "hint": "(nhận diện)",
  "ans": "识别",
  "exp": "面部识别 / 人脸识别 = nhận diện khuôn mặt."
 },
 {
  "pre": "那个人打电话",
  "blank": "恐吓",
  "post": "她，说如果不给钱就把她的照片发到网上。",
  "hint": "(đe doạ)",
  "ans": "恐吓",
  "exp": "恐吓 + 人: đe doạ ai đó (thường kèm điều kiện, hậu quả)."
 },
 {
  "pre": "每个人的阅读",
  "blank": "偏好",
  "post": "不同，有人爱看小说，有人只看新闻。",
  "hint": "(sở thích riêng)",
  "ans": "偏好",
  "exp": "偏好 (danh từ) = thiên hướng, sở thích riêng: 消费偏好 / 阅读偏好."
 },
 {
  "pre": "每件事都有正面和",
  "blank": "反面",
  "post": "，不能只看一边。",
  "hint": "(mặt trái)",
  "ans": "反面",
  "exp": "正面 ↔ 反面: mặt phải — mặt trái."
 },
 {
  "pre": "据报道，这次系统故障导致约两千名患者的病历被",
  "blank": "泄露",
  "post": "。",
  "hint": "(rò rỉ)",
  "ans": "泄露",
  "exp": "被泄露 / 遭到泄露: thông tin không được phép lộ mà bị lộ."
 },
 {
  "pre": "新领导上任后，决定对过去十年的管理制度进行全面",
  "blank": "审视",
  "post": "。",
  "hint": "(xem xét kỹ)",
  "ans": "审视",
  "exp": "对……进行审视 / 重新审视 = xem xét lại kỹ lưỡng."
 },
 {
  "pre": "在这起事故中，好几位外卖",
  "blank": "骑手",
  "post": "受了伤。",
  "hint": "(người giao hàng)",
  "ans": "骑手",
  "exp": "外卖骑手 = shipper giao đồ ăn (骑 = cưỡi, đi xe)."
 }
];

var sortData = [
 {
  "words": [
   "黑客",
   "利用",
   "系统漏洞",
   "盗取了",
   "大量",
   "用户信息",
   "。"
  ],
  "ans": "黑客利用系统漏洞盗取了大量用户信息。",
  "audio": "黑客利用系统漏洞盗取了大量用户信息。"
 },
 {
  "words": [
   "这款应用",
   "未经",
   "用户同意",
   "就",
   "收集了",
   "通讯录",
   "。"
  ],
  "ans": "这款应用未经用户同意就收集了通讯录。",
  "audio": "这款应用未经用户同意就收集了通讯录。"
 },
 {
  "words": [
   "我们",
   "应该",
   "重新审视",
   "自己",
   "使用手机的",
   "习惯",
   "。"
  ],
  "ans": "我们应该重新审视自己使用手机的习惯。",
  "audio": "我们应该重新审视自己使用手机的习惯。"
 },
 {
  "words": [
   "大数据",
   "比你",
   "更了解",
   "你的",
   "购物偏好",
   "。"
  ],
  "ans": "大数据比你更了解你的购物偏好。",
  "audio": "大数据比你更了解你的购物偏好。"
 },
 {
  "words": [
   "不少",
   "网站",
   "在",
   "用户协议里",
   "设下了",
   "陷阱",
   "。"
  ],
  "ans": "不少网站在用户协议里设下了陷阱。",
  "audio": "不少网站在用户协议里设下了陷阱。"
 },
 {
  "words": [
   "这个",
   "平台",
   "已经",
   "悉数",
   "删除了",
   "违规收集的",
   "数据",
   "。"
  ],
  "ans": "这个平台已经悉数删除了违规收集的数据。",
  "audio": "这个平台已经悉数删除了违规收集的数据。"
 },
 {
  "words": [
   "她",
   "因为",
   "给骑手",
   "打了差评",
   "而",
   "接到了",
   "恐吓电话",
   "。"
  ],
  "ans": "她因为给骑手打了差评而接到了恐吓电话。",
  "audio": "她因为给骑手打了差评而接到了恐吓电话。"
 },
 {
  "words": [
   "请",
   "不要",
   "随意",
   "在网上",
   "透露",
   "孩子的",
   "学校",
   "。"
  ],
  "ans": "请不要随意在网上透露孩子的学校。",
  "audio": "请不要随意在网上透露孩子的学校。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "这家公司的数据库出现了安全＿＿＿，几万条客户信息被盗。",
  "opts": [
   "漏洞",
   "缺点",
   "毛病",
   "洞口"
  ],
  "ans": 0,
  "exp": "Lỗ hổng bảo mật của hệ thống → 漏洞. 缺点 = khuyết điểm (con người, sản phẩm); 毛病 = tật, lỗi vặt; 洞口 = miệng hang."
 },
 {
  "wrong": "未经本人＿＿＿，任何人不得用他的照片做广告。",
  "opts": [
   "权利",
   "授权",
   "权力",
   "授予"
  ],
  "ans": 1,
  "exp": "未经……授权 = chưa được … cho phép, cấp quyền. 权利 / 权力 là danh từ (quyền lợi / quyền lực), không đi với 未经; 授予 cần tân ngữ (授予称号)."
 },
 {
  "wrong": "他说话总是＿＿＿不清，谁也不知道他到底同不同意。",
  "opts": [
   "模糊",
   "糊涂",
   "含糊",
   "粗心"
  ],
  "ans": 2,
  "exp": "Nói năng không rõ ràng → 含糊不清. 模糊 nói hình ảnh, ký ức; 糊涂 = hồ đồ, lẫn; 粗心 = cẩu thả."
 },
 {
  "wrong": "照片拍得很＿＿＿，根本看不出是谁。",
  "opts": [
   "含糊",
   "渺小",
   "糊涂",
   "模糊"
  ],
  "ans": 3,
  "exp": "Hình ảnh không rõ nét → 模糊."
 },
 {
  "wrong": "由于员工操作失误，五千名客户的个人信息遭到＿＿＿。",
  "opts": [
   "泄露",
   "透露",
   "表露",
   "显露"
  ],
  "ans": 0,
  "exp": "Thông tin bị lộ ngoài ý muốn → 遭到泄露. 透露 = chủ ý hé lộ; 表露 / 显露 = bộc lộ cảm xúc, tài năng."
 },
 {
  "wrong": "导演在记者会上＿＿＿，新片将在明年春节上映。",
  "opts": [
   "泄露",
   "透露",
   "暴露",
   "揭露"
  ],
  "ans": 1,
  "exp": "Chủ ý hé lộ tin cho báo chí → 透露. 暴露 = phơi bày (điều xấu, nhược điểm); 揭露 = vạch trần."
 },
 {
  "wrong": "在浩瀚的宇宙中，人类显得多么＿＿＿。",
  "opts": [
   "渺茫",
   "细小",
   "渺小",
   "矮小"
  ],
  "ans": 2,
  "exp": "Tầm vóc nhỏ bé trước cái vĩ đại → 渺小. 细小 = nhỏ li ti (vật); 矮小 = thấp bé (dáng người)."
 },
 {
  "wrong": "报名时间已经过了，他考上那所大学的希望十分＿＿＿。",
  "opts": [
   "渺小",
   "模糊",
   "细微",
   "渺茫"
  ],
  "ans": 3,
  "exp": "希望 + 渺茫 = hy vọng mong manh."
 },
 {
  "wrong": "警方提醒，那些“高薪兼职”很可能是诈骗分子设下的＿＿＿。",
  "opts": [
   "陷阱",
   "漏洞",
   "圈子",
   "坑道"
  ],
  "ans": 0,
  "exp": "设下陷阱 = giăng bẫy. 圈子 = giới, vòng quan hệ; 坑道 = đường hầm."
 },
 {
  "wrong": "网络时代，我们每个人都应该重新＿＿＿自己和手机的关系。",
  "opts": [
   "视察",
   "审视",
   "审查",
   "监视"
  ],
  "ans": 1,
  "exp": "重新审视 = xem xét, nhìn nhận lại. 视察 = (lãnh đạo) đi thị sát; 审查 = kiểm duyệt; 监视 = theo dõi, giám sát."
 },
 {
  "wrong": "老板＿＿＿自己是公司的大股东，经常不来上班。",
  "opts": [
   "凭着",
   "趁着",
   "仗着",
   "按着"
  ],
  "ans": 2,
  "exp": "Cậy thế làm việc không đúng → 仗着. 凭着 trung tính / tích cực; 趁着 = nhân lúc; 按着 = theo (quy định)."
 },
 {
  "wrong": "两国关系已经恶化到了无法对话的＿＿＿。",
  "opts": [
   "地位",
   "步骤",
   "场合",
   "地步"
  ],
  "ans": 3,
  "exp": "到……的地步 = đến mức … (tiêu cực). 地位 = địa vị; 步骤 = các bước; 场合 = dịp, hoàn cảnh."
 },
 {
  "wrong": "这些广告几乎都是按照用户的消费＿＿＿量身定做的。",
  "opts": [
   "偏好",
   "爱好",
   "好奇",
   "偏见"
  ],
  "ans": 0,
  "exp": "消费偏好 = thói quen / thiên hướng tiêu dùng (từ dùng trong phân tích dữ liệu). 爱好 thường là sở thích cá nhân (唱歌, 运动); 偏见 = định kiến."
 }
];

var translateData = [
 {
  "vi": "Thông tin cá nhân của chúng ta đã bị rò rỉ đến mức khiến người ta sững sờ: ngay cả biển số xe cũng bị đem ra chợ đen bán.",
  "zh": "我们的个人信息已经泄露到了令人瞠目结舌的地步，连车牌号都被拿到黑市上卖。",
  "goiY": [
   "到……的地步",
   "瞠目结舌",
   "黑市"
  ],
  "giai": "Adj / V + 到了 + 令人瞠目结舌的地步 (điểm 1 + 成语 1); “ngay cả … cũng …” = 连……都……; 拿到黑市上卖 = đem ra chợ đen bán.",
  "py": "Wǒmen de gèrén xìnxī yǐjīng xièlòu dào le lìng rén chēngmù-jiéshé de dìbù, lián chēpáihào dōu bèi nádào hēishì shàng mài."
 },
 {
  "vi": "Nhiều người tưởng dùng ứng dụng miễn phí là được lợi, đâu ngờ thứ mình phải trả chính là sự riêng tư.",
  "zh": "很多人以为用免费的应用占了便宜，殊不知自己付出的正是隐私。",
  "goiY": [
   "以为",
   "殊不知",
   "占便宜"
  ],
  "giai": "以为 A，殊不知 B (điểm 3); “được lợi” = 占便宜; “chính là” = 正是.",
  "py": "Hěn duō rén yǐwéi yòng miǎnfèi de yìngyòng zhàn le piányi, shūbùzhī zìjǐ fùchū de zhèngshì yǐnsī."
 },
 {
  "vi": "Đăng ảnh vé máy bay lên mạng chẳng khác nào báo cho kẻ trộm biết nhà mình đang không có ai.",
  "zh": "把机票的照片发到网上，无异于告诉小偷你家里没人。",
  "goiY": [
   "无异于",
   "把……发到网上"
  ],
  "giai": "A + 无异于 + B (điểm 4): hành vi + hình ảnh so sánh mạnh.",
  "py": "Bǎ jīpiào de zhàopiàn fādào wǎngshang, wúyìyú gàosu xiǎotōu nǐ jiāli méi rén."
 },
 {
  "vi": "Một số ứng dụng ỷ vào việc người dùng không đọc kỹ thoả thuận mà ngang nhiên thu thập danh bạ của họ.",
  "zh": "一些应用仗着用户不仔细看协议，堂而皇之地收集他们的通讯录。",
  "goiY": [
   "仗着",
   "堂而皇之",
   "协议"
  ],
  "giai": "仗着 + mệnh đề (điểm 6), + 堂而皇之地 + V (成语 7) — cả hai đều mang nghĩa chê.",
  "py": "Yìxiē yìngyòng zhàngzhe yònghù bù zǐxì kàn xiéyì, táng'érhuángzhī de shōují tāmen de tōngxùnlù."
 },
 {
  "vi": "Tôi đã từ chối anh ta rồi, thế nhưng anh ta chẳng những không bỏ cuộc mà còn ngày nào cũng gọi điện quấy rối tôi.",
  "zh": "我已经拒绝了他，然而他非但没有放弃，反而每天打电话骚扰我。",
  "goiY": [
   "然而",
   "非但没有……反而……",
   "骚扰"
  ],
  "giai": "Việc đã xảy ra → 非但没有; vế sau bắt buộc 反而 (điểm 7). 打电话骚扰 = gọi điện quấy rối.",
  "py": "Wǒ yǐjīng jùjué le tā, rán'ér tā fēidàn méiyǒu fàngqì, fǎn'ér měitiān dǎdiànhuà sāorǎo wǒ."
 },
 {
  "vi": "Trước những lỗ hổng phòng không xuể, sức một người thật nhỏ bé, vì vậy sự ràng buộc của pháp luật lại càng đặc biệt cần thiết.",
  "zh": "面对防不胜防的漏洞，一个人的力量是渺小的，所以法律的约束尤为必要。",
  "goiY": [
   "防不胜防",
   "渺小",
   "尤为"
  ],
  "giai": "防不胜防的 + N (成语 5); 力量渺小; 尤为 + tính từ 2 âm tiết (尤为必要 / 重要).",
  "py": "Miànduì fángbùshèngfáng de lòudòng, yí gè rén de lìliang shì miǎoxiǎo de, suǒyǐ fǎlǜ de yuēshù yóuwéi bìyào."
 }
];

var translateDataRev = [
 {
  "vi": "Có bài học nhãn tiền là bà hàng xóm bị lừa, giờ bà nội nhận cuộc gọi lạ đều hỏi kỹ thêm vài câu.",
  "zh": "有了邻居被骗的前车之鉴，奶奶现在接到陌生电话都会多问几句。",
  "goiY": [
   "前车之鉴 → bài học nhãn tiền",
   "多问几句 → hỏi thêm vài câu"
  ],
  "giai": "有了……的前车之鉴 dịch “có bài học … rồi”; 都会 nêu thói quen mới, dịch “đều”.",
  "py": "Yǒu le línjū bèi piàn de qiánchēzhījiàn, nǎinai xiànzài jiēdào mòshēng diànhuà dōu huì duō wèn jǐ jù."
 },
 {
  "vi": "Hàng của cửa hàng online này vừa đắt vừa kém, vậy mà nhờ “cày” đánh giá tốt mà vẫn hốt bạc.",
  "zh": "这家网店的东西又贵又差，却靠刷好评赚得盆满钵满。",
  "goiY": [
   "刷好评 → cày đánh giá tốt (thuê người khen ảo)",
   "盆满钵满 → hốt bạc"
  ],
  "giai": "却 chuyển ý: “vậy mà”; 刷 = làm số liệu ảo, tiếng Việt mạng hay nói “cày”, “buff”.",
  "py": "Zhè jiā wǎngdiàn de dōngxi yòu guì yòu chà, què kào shuā hǎopíng zhuàn de pénmǎn-bōmǎn."
 },
 {
  "vi": "Ngày nay, khi thông tin vàng thau lẫn lộn, học cách phân biệt thật giả quan trọng hơn việc thu thập thông tin.",
  "zh": "在信息泥沙俱下的今天，学会分辨真假比获取信息更重要。",
  "goiY": [
   "泥沙俱下 → vàng thau lẫn lộn",
   "获取 → thu nhận, có được"
  ],
  "giai": "Cụm định ngữ dài 在……的今天 nên tách thành “Ngày nay, khi …” cho tự nhiên.",
  "py": "Zài xìnxī níshā-jùxià de jīntiān, xuéhuì fēnbiàn zhēnjiǎ bǐ huòqǔ xìnxī gèng zhòngyào."
 },
 {
  "vi": "Ông ta ngoài miệng nói tôn trọng sự riêng tư của nhân viên, sau lưng lại theo dõi máy tính của mọi người, đúng là chẳng có chút thành tín nào.",
  "zh": "他嘴上说尊重员工的隐私，暗地里却监控大家的电脑，真是毫无诚信可言。",
  "goiY": [
   "嘴上……暗地里…… → ngoài miệng … sau lưng …",
   "毫无……可言 → chẳng có chút … nào"
  ],
  "giai": "毫无诚信可言 dịch “chẳng có chút thành tín / uy tín nào”, đặt cuối câu như bản gốc.",
  "py": "Tā zuǐ shàng shuō zūnzhòng yuángōng de yǐnsī, àn dì lǐ què jiānkòng dàjiā de diànnǎo, zhēnshì háowú chéngxìn kě yán."
 },
 {
  "vi": "Những quảng cáo bật lên vụt qua trên điện thoại, lúc nào không hay đã khiến ta tiêu thêm không ít tiền.",
  "zh": "手机上那些一闪而过的弹窗广告，不知不觉中就让我们多花了不少钱。",
  "goiY": [
   "一闪而过 → vụt qua",
   "弹窗广告 → quảng cáo bật lên (pop-up)",
   "不知不觉 → lúc nào không hay"
  ],
  "giai": "Giữ cụm danh từ dài làm chủ đề đầu câu; 让我们多花了 = khiến ta tiêu thêm.",
  "py": "Shǒujī shàng nàxiē yìshǎn'érguò de tánchuāng guǎnggào, bù zhī bù jué zhōng jiù ràng wǒmen duō huā le bùshǎo qián."
 }
];

var writingData = {
 "kieu": "sgk",
 "capDo": "顶石中文 · cao cấp",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "soChu": 800,
 "tieuDe": "人工智能将走向何方？",
 "huongDan": {
  "tieuDe": "妙笔生花 · 人工智能将走向何方 — Viết bài nghị luận về trí tuệ nhân tạo",
  "gioiThieu": "Đây là đề 写作一 trong phần 学以致用 · 妙笔生花 của đơn vị 4 (科技篇). Sách không in mục kỹ năng riêng cho đề này (kỹ năng viết thuộc 写作二), nhưng cho 4 câu hỏi “动笔之前，可以思考，谈论以下问题” — đó chính là bộ khung của bài. Đề yêu cầu KHÔNG DƯỚI 800 chữ, tự đặt nhan đề. Kinh nghiệm của cô: học sinh hay viết thành bài “AI tốt hay xấu” liệt kê lan man, hoặc chỉ kể nội dung phim. Phim chỉ là cái cớ để mở bài; thân bài phải là LẬP LUẬN của em: AI đi về đâu, vì sao, cần làm gì.",
  "buoc": [
   "<b>Bước 1 — Đặt nhan đề nêu quan điểm.</b> Đề cho tự đặt nhan đề: đừng chép lại 人工智能将走向何方; hãy đặt một nhan đề có thái độ, ví dụ <i>做人类的“大白”，而不是人类的主人</i>. Đọc nhan đề là biết em đứng ở đâu.",
   "<b>Bước 2 — Mở bài từ hình ảnh trong đề.</b> Dùng “Baymax” và Westworld làm hai cực: một bên là trợ thủ ấm áp, một bên là nỗi lo máy có ý thức. Câu cuối mở bài nêu luận điểm: <i>我认为，……</i>",
   "<b>Bước 3 — Thân bài đi theo 4 câu hỏi của sách.</b> Mỗi câu hỏi một đoạn: ① quan hệ người – máy (hợp tác hay thay thế); ② thách thức (việc làm, quyền riêng tư, thuật toán thiên lệch); ③ ranh giới pháp luật – đạo đức (đề xuất 2–3 nguyên tắc cụ thể); ④ điều con người có mà máy không có. Mở đầu mỗi đoạn bằng câu chủ đề: <i>首先／其次／那么……呢？／最后</i>.",
   "<b>Bước 4 — Đem kiến thức bài 10 vào.</b> Đoạn thách thức là chỗ dùng chính bài khoá: dữ liệu cá nhân, 授权, 漏洞, 被……绑架, 毫无隐私可言, 非但不……反而……. Đoạn ranh giới dùng 切勿, 前车之鉴. Ít nhất 5 điểm ngữ pháp / thành ngữ của bài.",
   "<b>Bước 5 — Kết bài trả lời thẳng câu hỏi của đề.</b> AI đi về đâu? — tuỳ vào lựa chọn của con người. Có thể dùng <i>取决于</i> (ôn 顶石 Bài 7) hoặc <i>无异于</i>. Không thêm luận cứ mới ở kết bài.",
   "<b>Bước 6 — Soát độ dài và câu chữ.</b> Đề yêu cầu ≥800 chữ: nên viết 850–1000 chữ. Đọc lại, gạch những câu kể phim quá dài, thay bằng lập luận."
  ]
 },
 "de": "如今，人工智能的影视剧大热，《西部世界》、《超能陆战队》、《我的机器人女友》、《人工智能》（AI）大多都是人们熟悉的作品。迪士尼动画《超能陆战队》中俘获了无数少女心的“大白”（Baymax），被设定为一台医疗机器人，在用户受伤之后启动，了解病人病情后自动匹配治疗方案。有人说，假如家家户户都配一个暖心“大白”，医患问题早就解决了。有的则陷入对“假如机器人有灵魂”的思考，比如《西部世界》探讨了如果机器人有了自主意识，那它们还会接受人类的差遣吗？科技发展带来的可能是惊喜和便利，也有可能是纠结和担忧，人工智能会将我们引向何方？请写一篇文章，题目自拟，不少于800字。\n动笔之前，可以思考，谈论以下问题：\n（1）人工智能时代的“人机关系”如何？\n（2）人工智能发展可能会带来何种挑战？\n（3）如何为智能社会划出法律和伦理道德的边界？\n（4）反思人类的特点和优势（价值观、审美、学习力、道德、同情心……）。",
 "prompt": "Trí tuệ nhân tạo sẽ đi về đâu? Ngày nay phim ảnh về trí tuệ nhân tạo rất được ưa chuộng: 《西部世界》 (Westworld), 《超能陆战队》 (Big Hero 6 — Biệt đội Big Hero 6), 《我的机器人女友》 (Cyborg Girl — Bạn gái tôi là người máy), 《人工智能》 (A.I. — Trí tuệ nhân tạo) đều là những tác phẩm quen thuộc. Trong phim hoạt hình Disney Big Hero 6, “Baymax” — nhân vật “đốn tim” vô số khán giả — là một robot y tế, khởi động khi người dùng bị thương, tìm hiểu bệnh tình rồi tự động đưa ra phác đồ điều trị phù hợp. Có người nói: giá như nhà nhà đều có một “Baymax” ấm áp, mâu thuẫn bác sĩ – bệnh nhân đã được giải quyết từ lâu. Có người lại trăn trở với câu hỏi “giả như robot có linh hồn”: Westworld đặt vấn đề nếu robot có ý thức tự chủ, chúng có còn chịu để con người sai khiến không? Phát triển khoa học công nghệ có thể đem lại bất ngờ và tiện lợi, cũng có thể đem lại giằng xé và lo âu — trí tuệ nhân tạo sẽ dẫn chúng ta đi về đâu? Hãy viết một bài văn, tự đặt nhan đề, KHÔNG DƯỚI 800 CHỮ. Trước khi viết, hãy suy nghĩ, thảo luận: (1) quan hệ “người – máy” trong thời đại AI sẽ ra sao; (2) AI phát triển có thể đem lại những thách thức gì; (3) làm thế nào vạch ra ranh giới pháp luật và đạo đức cho xã hội thông minh; (4) nhìn lại đặc điểm và ưu thế của con người (giá trị quan, thẩm mỹ, khả năng học hỏi, đạo đức, lòng trắc ẩn…).",
 "dan": [
  {
   "hoi": "Nhan đề + mở bài: dùng hình ảnh “Baymax” và Westworld, nêu luận điểm.",
   "goiY": "看过《超能陆战队》的人，大概都忘不了……／ 可是，《西部世界》又提醒我们：……／ 人工智能会把我们引向何方？我认为，……"
  },
  {
   "hoi": "Câu hỏi 1: quan hệ người – máy nên là gì? Hợp tác hay thay thế?",
   "goiY": "首先，人工智能时代的人机关系，应当是“合作”，而不是“替代”。机器擅长……，人类擅长……／ 有人担心……，殊不知……"
  },
  {
   "hoi": "Câu hỏi 2: AI đem lại những thách thức nào? (việc làm, riêng tư, thuật toán)",
   "goiY": "其次，……其中最现实的就是隐私与安全。／ 如果……，那么……非但不……，反而……／ 看似……，实际上却被……绑架"
  },
  {
   "hoi": "Câu hỏi 3: ranh giới pháp luật – đạo đức: đề xuất cụ thể.",
   "goiY": "那么，如何为智能社会划出……的边界呢？我认为至少要做到三点。第一，……第二，……第三，……／ 切勿……／ ……就是我们的前车之鉴"
  },
  {
   "hoi": "Câu hỏi 4: con người có gì mà máy không thay được?",
   "goiY": "最后，人工智能的发展也逼着我们反思：……／ 机器可以……，却不会……／ 正因为人类会……，我们才……"
  },
  {
   "hoi": "Kết bài: trả lời câu hỏi của đề.",
   "goiY": "人工智能将走向何方？……方向盘始终握在人类手中。／ 未来是……还是……，取决于……"
  }
 ],
 "tuNen": [
  "殊不知",
  "无异于",
  "毫无……可言",
  "非但不……反而……",
  "被……绑架",
  "切勿",
  "到……的地步",
  "唾手可得",
  "泥沙俱下",
  "堂而皇之",
  "前车之鉴",
  "盆满钵满",
  "防不胜防",
  "尤为",
  "审视",
  "授权",
  "漏洞",
  "泄露",
  "偏好",
  "识别",
  "海量",
  "取决于"
 ],
 "cauTruc": [
  {
   "ten": "Nêu luận điểm ở mở bài",
   "nhan": "我认为，答案不在……，而在……",
   "vd": "人工智能会把我们引向何方？我认为，答案不在机器，而在人类自己。",
   "khi": "Câu cuối mở bài. Dùng cặp 不在……而在…… để luận điểm sắc gọn, người đọc biết ngay hướng của bài."
  },
  {
   "ten": "Bác bỏ ý kiến phổ biến",
   "nhan": "有人担心／以为……，殊不知……",
   "vd": "有人担心人工智能会抢走所有的工作，殊不知每一次技术革命也会创造新的岗位。",
   "khi": "Thân bài, khi muốn sửa một nhận thức sai — đúng chức năng của 殊不知 (điểm 3)."
  },
  {
   "ten": "Nêu hệ quả trái mong đợi",
   "nhan": "……非但不……，反而……",
   "vd": "这样的方便非但不是幸福，反而可能让我们毫无隐私可言。",
   "khi": "Đoạn thách thức: cái tưởng là lợi hoá ra là hại (điểm 7 + điểm 5)."
  },
  {
   "ten": "Đề xuất theo thứ tự",
   "nhan": "我认为至少要做到三点。第一，……第二，……第三，……",
   "vd": "第一，数据的收集必须经过本人明确授权；第二，重要的决定必须由人来负责……",
   "khi": "Đoạn giải pháp. Mỗi ý một câu chủ đề ngắn, sau đó một câu giải thích."
  },
  {
   "ten": "Kết bài trả lời đề",
   "nhan": "……将走向何方？……取决于……",
   "vd": "未来是“大白”还是“西部世界”，取决于我们今天的选择。",
   "khi": "Câu chốt cuối bài: nhắc lại câu hỏi của đề và trả lời bằng quan điểm của em (ôn 取决于 — 顶石 Bài 7)."
  }
 ],
 "checklist": [
  "Nhan đề do em tự đặt và thể hiện được quan điểm chưa?",
  "Mở bài có dùng hình ảnh trong đề (Baymax / Westworld) và kết thúc bằng một luận điểm rõ ràng không?",
  "Thân bài có trả lời đủ 4 câu hỏi của sách: quan hệ người – máy, thách thức, ranh giới pháp luật – đạo đức, ưu thế của con người?",
  "Có ví dụ cụ thể (công việc, y tế, dữ liệu cá nhân, thuật toán…) chứ không chỉ nói chung chung?",
  "Đã dùng ít nhất 5 điểm ngữ pháp / thành ngữ của bài 10 (殊不知, 无异于, 毫无……可言, 非但不……反而……, 被……绑架, 切勿, 前车之鉴…) chưa?",
  "Độ dài ≥800 chữ Hán, kết bài trả lời thẳng câu hỏi “AI đi về đâu” và không thêm ý mới?"
 ],
 "model": {
  "zh": "做人类的“大白”，而不是人类的主人\n看过《超能陆战队》的人，大概都忘不了那个胖乎乎的“大白”：你一喊疼，它就启动，先扫描病情，再轻声安慰，最后还能自动匹配治疗方案。很多人看完都感叹，要是家家户户都有一个“大白”该多好。如今，这样的想象已经不再遥远：手机能听懂我们说话，汽车能自己避开障碍，医院里的人工智能几秒钟就能读完一张CT片。可是，《西部世界》又提醒我们：如果有一天机器人有了自主意识，它们还愿意接受人类的差遣吗？人工智能会把我们引向何方？我认为，答案不在机器，而在人类自己。\n首先，人工智能时代的人机关系，应当是“合作”，而不是“替代”。机器擅长计算、记忆和重复，人类擅长判断、创造和关心他人。一个好医生加上一套好的诊断系统，可以看更多的病人、犯更少的错误；但病人需要的不只是一份准确的报告，还有一句温暖的安慰。有人担心人工智能会抢走所有的工作，殊不知每一次技术革命在淘汰旧岗位的同时，也创造了新岗位。真正危险的不是机器太聪明，而是人不肯学习，把自己的价值降低到了只会重复劳动的地步。\n其次，人工智能的发展也带来了不少挑战，其中最现实的就是隐私与安全。人工智能越“懂”我们，就越需要我们的数据：我们的面孔、声音、位置、购物偏好，都可能成为训练机器的材料。如果这些数据被随意收集，又因为系统漏洞大量泄露，那么人工智能带来的方便非但不是幸福，反而可能让我们毫无隐私可言。此外，算法会根据我们的喜好不停地推送内容，久而久之，人们只看到自己愿意看到的东西，看似信息唾手可得，实际上却被算法绑架了。至于让机器替人做关键决定，比如判断谁能贷款、谁该被录用，一旦算法本身带有偏见，受害者甚至不知道该去哪里讲理。\n那么，如何为智能社会划出法律和伦理道德的边界呢？我认为至少要做到三点。第一，数据的收集必须经过本人明确授权，不能在协议里含糊地写一个“等”字，就堂而皇之地拿走一切。第二，重要的决定必须由人来负责，机器可以提供建议，但不能成为推卸责任的借口。第三，研发人工智能的企业不能只想着赚得盆满钵满，而要接受政府、专家和公众的共同监督。法律往往跑在技术后面，所以伦理的讨论更要走在前面，切勿等到出了大事再去补救，历史上许多新技术被滥用的例子，就是我们的前车之鉴。\n最后，人工智能的发展也逼着我们反思：人究竟有什么是机器取代不了的？我想，是价值观，是审美，是在没有标准答案的时候依然愿意承担责任的勇气，更是对他人的同情心。机器可以写诗，却不会因为一首诗流泪；机器可以下赢世界冠军，却不懂得输的滋味。正因为人类会犹豫、会犯错、会心疼别人，我们才需要一个“大白”来照顾，而不是一个“主人”来统治。\n人工智能将走向何方？它不会自己决定方向，方向盘始终握在人类手中。只要我们既敢于拥抱新技术，又守得住法律和道德的底线，人工智能就会成为人类最好的帮手；反之，如果放任它野蛮生长，那无异于亲手为自己打造一副枷锁。未来是“大白”还是“西部世界”，取决于我们今天的选择。",
  "py": "Zuò rénlèi de “Dàbái”, ér bú shì rénlèi de zhǔrén\nKàn guò «Chāonéng Lùzhànduì» de rén, dàgài dōu wàng bu le nàge pànghūhū de “Dàbái”: nǐ yì hǎn téng, tā jiù qǐdòng, xiān sǎomiáo bìngqíng, zài qīngshēng ānwèi, zuìhòu hái néng zìdòng pǐpèi zhìliáo fāng'àn. Hěn duō rén kànwán dōu gǎntàn, yàoshi jiājiāhùhù dōu yǒu yí gè “Dàbái” gāi duō hǎo. Rújīn, zhèyàng de xiǎngxiàng yǐjīng bú zài yáoyuǎn: shǒujī néng tīngdǒng wǒmen shuōhuà, qìchē néng zìjǐ bìkāi zhàng'ài, yīyuàn lǐ de réngōng zhìnéng jǐ miǎozhōng jiù néng dúwán yì zhāng CT piàn. Kěshì, «Xībù Shìjiè» yòu tíxǐng wǒmen: rúguǒ yǒu yì tiān jīqìrén yǒu le zìzhǔ yìshí, tāmen huán yuànyì jiēshòu rénlèi de chāiqiǎn ma? Réngōng zhìnéng huì bǎ wǒmen yǐn xiàng hé fāng? Wǒ rènwéi, dá'àn bú zài jīqì, ér zài rénlèi zìjǐ.\nShǒuxiān, réngōng zhìnéng shídài de rén-jī guānxi, yīngdāng shì “hézuò”, ér bú shì “tìdài”. Jīqì shàncháng jìsuàn, jìyì hé chóngfù, rénlèi shàncháng pànduàn, chuàngzào hé guānxīn tārén. Yí gè hǎo yīshēng jiāshang yí tào hǎo de zhěnduàn xìtǒng, kěyǐ kàn gèng duō de bìngrén, fàn gèng shǎo de cuòwù; dàn bìngrén xūyào de bù zhǐshì yí fèn zhǔnquè de bàogào, hái yǒu yí jù wēnnuǎn de ānwèi. Yǒurén dānxīn réngōng zhìnéng huì qiǎngzǒu suǒyǒu de gōngzuò, shūbùzhī měi yí cì jìshù gémìng zài táotài jiù gǎngwèi de tóngshí, yě chuàngzào le xīn gǎngwèi. Zhēnzhèng wēixiǎn de bú shì jīqì tài cōngming, érshì rén bù kěn xuéxí, bǎ zìjǐ de jiàzhí jiàngdī dào le zhǐ huì chóngfù láodòng de dìbù.\nQícì, réngōng zhìnéng de fāzhǎn yě dàilái le bùshǎo tiǎozhàn, qízhōng zuì xiànshí de jiùshì yǐnsī yǔ ānquán. Réngōng zhìnéng yuè “dǒng” wǒmen, jiù yuè xūyào wǒmen de shùjù: wǒmen de miànkǒng, shēngyīn, wèizhi, gòuwù piānhào, dōu kěnéng chéngwéi xùnliàn jīqì de cáiliào. Rúguǒ zhèxiē shùjù bèi suíyì shōují, yòu yīnwèi xìtǒng lòudòng dàliàng xièlòu, nàme réngōng zhìnéng dàilái de fāngbiàn fēidàn bú shì xìngfú, fǎn'ér kěnéng ràng wǒmen háowú yǐnsī kě yán. Cǐwài, suànfǎ huì gēnjù wǒmen de xǐhào bù tíng de tuīsòng nèiróng, jiǔ'érjiǔzhī, rénmen zhǐ kàndào zìjǐ yuànyì kàndào de dōngxi, kànsì xìnxī tuòshǒu-kědé, shíjìshang què bèi suànfǎ bǎngjià le. Zhìyú ràng jīqì tì rén zuò guānjiàn juédìng, bǐrú pànduàn shuí néng dàikuǎn, shuí gāi bèi lùyòng, yídàn suànfǎ běnshēn dàiyǒu piānjiàn, shòu hài zhě shènzhì bù zhīdao gāi qù nǎlǐ jiǎnglǐ.\nNàme, rúhé wèi zhìnéng shèhuì huà chū fǎlǜ hé lúnlǐ dàodé de biānjiè ne? Wǒ rènwéi zhìshǎo yào zuòdào sān diǎn. Dì yī, shùjù de shōují bìxū jīngguò běnrén míngquè shòuquán, bù néng zài xiéyì lǐ hánhu de xiě yí gè “děng” zì, jiù táng'érhuángzhī de názǒu yíqiè. Dì èr, zhòngyào de juédìng bìxū yóu rén lái fùzé, jīqì kěyǐ tígōng jiànyì, dàn bù néng chéngwéi tuīxiè zérèn de jièkǒu. Dì sān, yánfā réngōng zhìnéng de qǐyè bù néng zhǐ xiǎng zhe zhuàn de pénmǎn-bōmǎn, ér yào jiēshòu zhèngfǔ, zhuānjiā hé gōngzhòng de gòngtóng jiāndū. Fǎlǜ wǎngwǎng pǎo zài jìshù hòumian, suǒyǐ lúnlǐ de tǎolùn gèng yào zǒu zài qiánmian, qièwù děngdào chū le dàshì zài qù bǔ jiù, lìshǐ shàng xǔduō xīn jìshù bèi làn yòng de lìzi, jiùshì wǒmen de qiánchēzhījiàn.\nZuìhòu, réngōng zhìnéng de fāzhǎn yě bī zhe wǒmen fǎnsī: rén jiūjìng yǒu shénme shì jīqì qǔdài bù le de? Wǒ xiǎng, shì jiàzhíguān, shì shěnměi, shì zài méiyǒu biāozhǔn dá'àn de shíhou yīrán yuànyì chéngdān zérèn de yǒngqì, gèng shì duì tārén de tóngqíngxīn. Jīqì kěyǐ xiě shī, què bú huì yīnwèi yì shǒu shī liúlèi; jīqì kěyǐ xià yíng shìjiè guànjūn, què bu dǒngde shū de zīwèi. Zhèng yīnwèi rénlèi huì yóuyù, huì fàncuò, huì xīnténg biérén, wǒmen cái xūyào yí gè “Dàbái” lái zhàogu, ér bú shì yí gè “zhǔrén” lái tǒngzhì.\nRéngōng zhìnéng jiāng zǒuxiàng hé fāng? Tā bú huì zìjǐ juédìng fāngxiàng, fāngxiàngpán shǐzhōng wò zài rénlèi shǒu zhōng. Zhǐyào wǒmen jì gǎnyú yōngbào xīn jìshù, yòu shǒu de zhù fǎlǜ hé dàodé de dǐxiàn, réngōng zhìnéng jiù huì chéngwéi rénlèi zuìhǎo de bāngshǒu; fǎnzhī, rúguǒ fàngrèn tā yěmán shēngzhǎng, nà wúyìyú qīnshǒu wèi zìjǐ dǎzào yí fù jiāsuǒ. Wèilái shì “Dàbái” háishi “Xībù Shìjiè”, qǔjué yú wǒmen jīntiān de xuǎnzé.",
  "vn": "Hãy làm “Baymax” của con người, chứ đừng làm chủ nhân của con người\nAi đã xem Big Hero 6 hẳn khó quên chú “Baymax” béo tròn: bạn vừa kêu đau là nó khởi động, quét bệnh tình trước, dịu dàng an ủi sau, cuối cùng còn tự đưa ra phác đồ điều trị phù hợp. Xem xong, nhiều người cảm thán: giá như nhà nào cũng có một “Baymax” thì tốt biết mấy. Ngày nay, tưởng tượng ấy không còn xa vời: điện thoại hiểu được ta nói, ô tô tự tránh chướng ngại vật, trí tuệ nhân tạo trong bệnh viện chỉ vài giây đã đọc xong một tấm phim CT. Thế nhưng Westworld lại nhắc ta: nếu một ngày robot có ý thức tự chủ, chúng có còn chịu để con người sai khiến? Trí tuệ nhân tạo sẽ dẫn ta đi về đâu? Tôi cho rằng câu trả lời không nằm ở máy móc, mà nằm ở chính con người.\nTrước hết, quan hệ người – máy trong thời đại trí tuệ nhân tạo phải là “hợp tác” chứ không phải “thay thế”. Máy giỏi tính toán, ghi nhớ và lặp lại; con người giỏi phán đoán, sáng tạo và quan tâm người khác. Một bác sĩ giỏi cộng với một hệ thống chẩn đoán tốt có thể khám nhiều bệnh nhân hơn, mắc ít sai sót hơn; nhưng người bệnh cần không chỉ một bản kết quả chính xác, mà còn một lời an ủi ấm áp. Có người lo trí tuệ nhân tạo sẽ cướp hết việc làm, đâu ngờ mỗi cuộc cách mạng công nghệ, cùng lúc xoá bỏ vị trí cũ, cũng tạo ra vị trí mới. Điều thật sự nguy hiểm không phải là máy quá thông minh, mà là con người không chịu học, tự hạ giá trị của mình đến mức chỉ biết làm việc lặp đi lặp lại.\nKế đến, sự phát triển của trí tuệ nhân tạo cũng đem lại không ít thách thức, thực tế nhất là quyền riêng tư và an toàn. Trí tuệ nhân tạo càng “hiểu” ta thì càng cần dữ liệu của ta: khuôn mặt, giọng nói, vị trí, sở thích mua sắm của ta đều có thể thành nguyên liệu để huấn luyện máy. Nếu những dữ liệu này bị thu thập tuỳ tiện, rồi lại rò rỉ hàng loạt vì lỗ hổng hệ thống, thì sự tiện lợi mà trí tuệ nhân tạo đem lại chẳng những không phải hạnh phúc, trái lại còn có thể khiến ta chẳng còn chút riêng tư nào. Ngoài ra, thuật toán không ngừng đẩy nội dung theo sở thích của ta; lâu dần, người ta chỉ thấy những gì mình muốn thấy — tưởng như thông tin dễ như trở bàn tay, thật ra đã bị thuật toán trói buộc. Còn việc để máy quyết định thay người những việc hệ trọng, như xét ai được vay tiền, ai được tuyển dụng — một khi bản thân thuật toán đã thiên lệch, người bị hại thậm chí không biết phải đi đâu mà phân trần.\nVậy làm thế nào vạch ra ranh giới pháp luật và đạo đức cho xã hội thông minh? Tôi cho rằng ít nhất phải làm được ba điều. Một, việc thu thập dữ liệu phải được chính chủ cấp quyền rõ ràng, không thể ghi mập mờ một chữ “v.v.” trong thoả thuận rồi ngang nhiên lấy đi tất cả. Hai, những quyết định quan trọng phải do con người chịu trách nhiệm; máy có thể đưa ra gợi ý, nhưng không được trở thành cái cớ để đùn đẩy trách nhiệm. Ba, doanh nghiệp phát triển trí tuệ nhân tạo không thể chỉ nghĩ đến chuyện hốt bạc, mà phải chịu sự giám sát chung của nhà nước, giới chuyên gia và công chúng. Pháp luật thường chạy sau công nghệ, vì thế thảo luận về đạo đức càng phải đi trước; tuyệt đối đừng đợi xảy ra chuyện lớn rồi mới khắc phục — biết bao ví dụ công nghệ mới bị lạm dụng trong lịch sử chính là bài học nhãn tiền của chúng ta.\nCuối cùng, sự phát triển của trí tuệ nhân tạo cũng buộc ta nhìn lại: rốt cuộc con người có gì mà máy không thay được? Tôi nghĩ, đó là giá trị quan, là cảm thụ cái đẹp, là dũng khí vẫn dám nhận trách nhiệm khi không có đáp án chuẩn, và hơn hết là lòng trắc ẩn với người khác. Máy có thể làm thơ, nhưng sẽ không rơi lệ vì một bài thơ; máy có thể thắng nhà vô địch thế giới, nhưng không hiểu mùi vị của thua cuộc. Chính vì con người biết do dự, biết sai, biết xót thương người khác, nên ta mới cần một “Baymax” chăm sóc, chứ không cần một “chủ nhân” cai trị.\nTrí tuệ nhân tạo sẽ đi về đâu? Nó sẽ không tự quyết định phương hướng; tay lái vẫn luôn nằm trong tay con người. Chỉ cần ta vừa dám đón nhận công nghệ mới, vừa giữ vững lằn ranh pháp luật và đạo đức, trí tuệ nhân tạo sẽ trở thành người trợ giúp tốt nhất của nhân loại; ngược lại, nếu để mặc nó phát triển hoang dại, thì chẳng khác nào tự tay rèn cho mình một chiếc gông. Tương lai là “Baymax” hay là “Westworld”, tuỳ thuộc vào lựa chọn của chúng ta hôm nay."
 }
};

var speakingData = {
 "intro": "Phần nói gồm <b>3 câu 课前思考</b> (suy nghĩ trước bài, tr. 133) và hai đề của mục 学以致用 đơn vị 4: <b>话题一 · 个人隐私的边界</b> (ranh giới của riêng tư cá nhân) và <b>辩题一</b> (tranh luận: người bình thường coi trọng quyền riêng tư có phải là chuyện bé xé ra to?). Bấm loa nghe câu hỏi, đọc gợi ý, rồi <b>tự ghi âm câu trả lời của mình trước</b>, nói 1–2 phút — đừng đọc theo câu mẫu. Cố gắng dùng: 到……的地步 · 殊不知 · 无异于 · 毫无……可言 · 仗着 · 非但不……反而…… · 被……绑架 · 切勿 · 有一说一 · 前车之鉴 · 防不胜防.",
 "questions": [
  {
   "q_zh": "你理解的隐私包括哪些？",
   "q_vn": "Theo em, riêng tư (sự riêng tư) bao gồm những gì?",
   "hint": "Chia nhóm: thông tin cá nhân (tên, số điện thoại, địa chỉ, số căn cước…) → đời sống riêng (sức khoẻ, tình cảm, thu nhập) → không gian riêng (nhà, điện thoại, tin nhắn) → kết bằng một câu khái quát",
   "sample": "在我看来，隐私至少包括三个方面。第一是个人信息，比如姓名、电话、住址、身份证号和银行账户；第二是私人生活，比如健康状况、感情经历和收入；第三是私人空间，比如自己的房间、手机里的聊天记录和照片。简单地说，凡是我不愿意让陌生人知道、而且别人没有正当理由知道的事情，都属于我的隐私。",
   "sample_vn": "Theo tôi, riêng tư gồm ít nhất ba mặt. Thứ nhất là thông tin cá nhân như họ tên, số điện thoại, địa chỉ, số căn cước và tài khoản ngân hàng; thứ hai là đời sống riêng như tình trạng sức khoẻ, chuyện tình cảm và thu nhập; thứ ba là không gian riêng như phòng của mình, tin nhắn và ảnh trong điện thoại. Nói đơn giản, hễ là chuyện tôi không muốn người lạ biết, và người khác không có lý do chính đáng để biết, thì đều thuộc về riêng tư của tôi.",
   "note": "Câu hỏi định nghĩa — liệt kê theo nhóm (第一……第二……第三……) rồi chốt bằng một câu khái quát (凡是……都……)."
  },
  {
   "q_zh": "在你们国家，什么样的行为算是侵犯隐私权？",
   "q_vn": "Ở nước em, hành vi như thế nào bị coi là xâm phạm quyền riêng tư?",
   "hint": "Nêu 3–4 hành vi cụ thể (đăng ảnh người khác khi chưa được phép, xem trộm điện thoại, công khai tin nhắn, bán dữ liệu khách hàng) → nói cảm nhận chung của người Việt, có rào đón → so sánh: chuyện hỏi tuổi, hỏi lương ở Việt Nam thường không bị coi là xâm phạm",
   "sample": "在越南，一般来说，未经允许把别人的照片发到网上、偷看别人的手机、公开别人的私人聊天记录，都会被认为是侵犯隐私。商家把客户的电话卖给别人，大家也会觉得很过分。据我所知，越南这几年也越来越重视个人信息的保护。不过，有一说一，越南人对有些问题并不那么敏感，比如长辈问你多大了、结婚了没有、一个月挣多少钱，很多人觉得这只是关心，不算侵犯隐私。",
   "sample_vn": "Ở Việt Nam, nói chung, đăng ảnh người khác lên mạng khi chưa được phép, xem trộm điện thoại người khác, công khai tin nhắn riêng của người khác đều bị coi là xâm phạm riêng tư. Người bán hàng đem số điện thoại khách bán cho người khác, mọi người cũng thấy rất quá đáng. Theo tôi biết, mấy năm nay Việt Nam cũng ngày càng coi trọng việc bảo vệ thông tin cá nhân. Có điều, nói thật lòng, người Việt không nhạy cảm lắm với một số chuyện, như người lớn hỏi bao nhiêu tuổi, cưới chưa, một tháng kiếm bao nhiêu — nhiều người thấy đó chỉ là quan tâm, không tính là xâm phạm riêng tư.",
   "note": "Nói về đất nước mình nên rào đón (一般来说, 据我所知) — đừng khẳng định chắc chắn về luật nếu không rõ. 有一说一 dùng để nêu mặt còn lại."
  },
  {
   "q_zh": "大数据时代，你觉得哪些新技术可能侵犯了人的隐私？",
   "q_vn": "Trong thời đại dữ liệu lớn, em thấy những công nghệ mới nào có thể xâm phạm riêng tư của con người?",
   "hint": "Chọn 2–3 công nghệ (nhận diện khuôn mặt, định vị, thuật toán gợi ý) → mỗi cái một nguy cơ cụ thể → kết: công nghệ không có lỗi, lỗi ở cách thu thập và dùng",
   "sample": "我觉得最值得警惕的是面部识别和定位技术。现在很多地方刷脸就能进门、付款，殊不知我们的脸一旦被泄露，可不像密码那样能随时换掉。手机定位也是这样，很多应用打开就要读取位置，它们几乎知道你每天去了哪儿。还有那些“猜你喜欢”的推荐功能，看起来很贴心，其实说明平台早就把你的偏好悉数掌握了。技术本身没有错，关键在于谁在收集、怎么使用。",
   "sample_vn": "Tôi thấy đáng cảnh giác nhất là công nghệ nhận diện khuôn mặt và định vị. Bây giờ nhiều nơi quét mặt là vào cửa, thanh toán được, đâu ngờ khuôn mặt của ta một khi bị lộ thì không thể thay bất cứ lúc nào như mật khẩu. Định vị điện thoại cũng vậy, nhiều ứng dụng vừa mở đã đòi đọc vị trí, chúng gần như biết mỗi ngày bạn đi đâu. Còn những chức năng gợi ý “có thể bạn thích”, trông thì chu đáo, thật ra cho thấy nền tảng đã nắm trọn sở thích của bạn từ lâu. Bản thân công nghệ không có lỗi, mấu chốt là ai thu thập và dùng thế nào.",
   "note": "Dùng 殊不知 để nêu điều người ta không để ý; 关键在于 (ôn 顶石 Bài 6) để kết."
  },
  {
   "q_zh": "话题一 · 个人隐私的边界：以下哪些行为在你们的文化看来是“侵犯个人隐私”的？你们还能想到社会上的哪些行为侵犯了你的个人隐私？各个国家对于个人隐私的态度和界定范围有何不同？（1）公司监控员工的办公电脑，比如浏览的网址页面、是在工作还是摸鱼、部分网站的账号密码输入过程等；（2）邻居在楼层公共区域内安装摄像头；（3）长辈问你的年龄、婚姻状况、工作收入等；（4）某些网站为了给用户提供更好的服务，过度搜集个人信息；（5）网购商家用你的买家秀图片做宣传；（6）偷拍曝光明星隐私、行踪、照片；（7）未经允许公开私人聊天记录及共享的照片……",
   "q_vn": "Chủ đề 1 · Ranh giới của riêng tư cá nhân: Theo văn hoá của em, những hành vi nào dưới đây là “xâm phạm riêng tư cá nhân”? Em còn nghĩ ra những hành vi nào trong xã hội đã xâm phạm riêng tư của em? Thái độ và phạm vi xác định riêng tư ở các nước khác nhau ra sao? (1) Công ty giám sát máy tính làm việc của nhân viên: trang web đã xem, đang làm việc hay “lướt cá”, cả quá trình nhập tài khoản mật khẩu một số trang…; (2) hàng xóm lắp camera ở khu vực chung của tầng; (3) người lớn hỏi tuổi, tình trạng hôn nhân, thu nhập của em; (4) một số trang web thu thập quá mức thông tin cá nhân để “phục vụ tốt hơn”; (5) người bán hàng online dùng ảnh “khách khoe hàng” của em để quảng cáo; (6) chụp lén, phơi bày đời tư, lịch trình, ảnh của người nổi tiếng; (7) công khai tin nhắn riêng và ảnh đã chia sẻ khi chưa được phép…",
   "hint": "Không cần nói hết 7 hành vi: chia thành 3 nhóm — chắc chắn xâm phạm (6, 7, phần nhập mật khẩu của 1) / tuỳ mức độ (1, 2, 4, 5) / ở Việt Nam thường không bị coi là xâm phạm (3) → so sánh với phương Tây như bài khoá → kết: ranh giới là “có được đồng ý hay không”",
   "sample": "我觉得这七种行为可以分成三类。第一类，偷拍明星、未经允许公开别人的聊天记录，还有公司记录员工输入的密码，这些毫无疑问是侵犯隐私。第二类要看程度：公司监控员工是不是在工作，可以理解，可是监控到连密码都记录下来的地步，就过分了；邻居装摄像头保护自己家没问题，但如果对着别人家门口，那就不行。第三类是长辈问年龄、问工资，在越南多半被看成关心，不算侵犯隐私，可是在西方，正像课文说的，连问个年龄都得小心翼翼。所以我认为，隐私的边界说到底在于：对方有没有得到你的同意。",
   "sample_vn": "Tôi nghĩ bảy hành vi này có thể chia thành ba loại. Loại một: chụp lén người nổi tiếng, công khai tin nhắn của người khác khi chưa được phép, và việc công ty ghi lại mật khẩu nhân viên nhập — những việc này chắc chắn là xâm phạm riêng tư. Loại hai phải xét mức độ: công ty giám sát xem nhân viên có làm việc không thì hiểu được, nhưng giám sát đến mức ghi lại cả mật khẩu thì quá đáng; hàng xóm lắp camera để bảo vệ nhà mình không sao, nhưng nếu chĩa vào cửa nhà người khác thì không được. Loại ba là người lớn hỏi tuổi, hỏi lương: ở Việt Nam phần nhiều được xem là quan tâm, không tính là xâm phạm, còn ở phương Tây, đúng như bài khoá nói, đến hỏi tuổi cũng phải dè dặt. Vì vậy tôi cho rằng ranh giới của riêng tư, nói cho cùng, nằm ở chỗ: người kia có được sự đồng ý của bạn hay không.",
   "note": "Đề nhiều ý → phân loại cho gọn (分成三类). Dùng 到……的地步, 小心翼翼 của bài; ôn 说到底 (顶石 Bài 6)."
  },
  {
   "q_zh": "辩题一：日前，《新京报》随机采访了30名手机用户，询问其是否愿意对APP开放自己的隐私权限。结果显示：有15名用户明确表示不愿意使用隐私换取便捷；有10名用户认为使用隐私换取便捷需要“视情况而定”。其中，3名用户认为，如果是微信等较为普遍的APP，会给予自己的隐私权限。7名用户表示，是否为APP开通隐私权限，要看实际情况；另有5名用户表示“会使用隐私换取便捷”。辩论题：普通人重视隐私权限是小题大做吗？（备用辩题：你又不是名人，有啥好隐的？）",
   "q_vn": "Tranh luận 1: Mới đây, báo 新京报 (Tân Kinh báo) phỏng vấn ngẫu nhiên 30 người dùng điện thoại, hỏi họ có sẵn lòng mở quyền truy cập riêng tư cho ứng dụng không. Kết quả: 15 người nói rõ không muốn đổi riêng tư lấy tiện lợi; 10 người cho rằng đổi riêng tư lấy tiện lợi phải “tuỳ tình hình” — trong đó 3 người nói nếu là ứng dụng phổ biến như WeChat thì sẽ cho quyền, 7 người nói có mở quyền hay không phải xem thực tế; 5 người còn lại nói “sẽ đổi riêng tư lấy tiện lợi”. Đề tranh luận: Người bình thường coi trọng quyền riêng tư có phải là chuyện bé xé ra to? (Đề dự phòng: Bạn có phải người nổi tiếng đâu, có gì mà phải giấu?)",
   "hint": "Phe phản đối (không phải bé xé ra to): người thường càng dễ bị lừa, bị quấy rối; ví dụ shipper trong bài; số liệu 15/30. Phe ủng hộ: thông tin người thường “không đáng tiền”, đổi lấy tiện lợi cũng hợp lý. Nêu phe ngay câu đầu; thừa nhận ý đối phương rồi phản bác",
   "sample": "我是反方，我认为普通人重视隐私权限一点儿也不是小题大做。有人说：“你又不是名人，有啥好隐的？”殊不知正因为是普通人，我们才更没有能力保护自己。明星的信息泄露了，有公司、有律师帮他处理；普通人的电话、住址被卖了，只能每天接骚扰电话，甚至像课文里那位女士一样，打了个差评就遭到恐吓。调查里一半的人明确表示不愿意用隐私换便捷，这说明大家心里很清楚：方便非但不能代替安全，反而可能让我们付出更大的代价。有了这么多前车之鉴，重视隐私不是小题大做，而是保护自己最起码的常识。",
   "sample_vn": "Tôi ở phe phản đối: tôi cho rằng người bình thường coi trọng quyền riêng tư hoàn toàn không phải chuyện bé xé ra to. Có người nói: “Bạn có phải người nổi tiếng đâu, có gì mà phải giấu?” — đâu ngờ chính vì là người bình thường nên ta càng không có khả năng tự bảo vệ. Thông tin của ngôi sao bị lộ thì có công ty, có luật sư xử lý giúp; còn số điện thoại, địa chỉ của người thường bị bán thì chỉ còn cách ngày ngày nghe điện thoại quấy rối, thậm chí như người phụ nữ trong bài khoá, đánh giá xấu một lần là bị đe doạ. Trong cuộc khảo sát, một nửa số người nói rõ không muốn đổi riêng tư lấy tiện lợi; điều đó cho thấy mọi người hiểu rất rõ: tiện lợi chẳng những không thay được an toàn, trái lại còn có thể khiến ta trả giá đắt hơn. Có ngần ấy bài học nhãn tiền, coi trọng riêng tư không phải là bé xé ra to, mà là thường thức tối thiểu để tự bảo vệ mình.",
   "note": "Tranh luận: nêu phe ngay câu đầu (我是正方／反方); dẫn ý đối phương rồi bác bằng 殊不知; dùng số liệu trong đề (一半的人); kết bằng 不是……而是……."
  }
 ]
};

var listenExamData = {
 "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Sách 顶石 không có file nghe nên máy đọc thay: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 10 (个人隐私、信息泄露、大数据)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "你怎么又换手机号了？"
    },
    {
     "sp": "男",
     "zh": "旧号码不知道被谁卖了，每天都有十几个推销电话，我现在连接都懒得接了。"
    }
   ],
   "q": "男的为什么换了手机号？",
   "qvn": "Vì sao người đàn ông đổi số điện thoại?",
   "opts": [
    "旧手机坏了",
    "每天接到太多骚扰电话",
    "原来的话费太贵",
    "旧号码太难记"
   ],
   "ans": 1,
   "why": "Số cũ bị bán, mỗi ngày mười mấy cuộc gọi chào hàng — tức là bị quấy rối (骚扰电话). 连接都懒得接 = đến nghe cũng chẳng buồn nghe.",
   "words": [
    "懒得",
    "推销"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "这个软件要读取你的通讯录、相册和位置，你都同意了？"
    },
    {
     "sp": "女",
     "zh": "我没细看就全打了勾，现在想想，确实对自己的隐私太大方了。"
    }
   ],
   "q": "女的现在怎么看自己的做法？",
   "qvn": "Giờ người phụ nữ nghĩ gì về cách làm của mình?",
   "opts": [
    "觉得这个软件很好用",
    "觉得男的太小气了",
    "觉得自己对隐私太大方了",
    "觉得没有任何问题"
   ],
   "ans": 2,
   "why": "确实对自己的隐私太大方了 = quả thật quá hào phóng với riêng tư của mình — cô ấy tự thấy mình sai.",
   "words": [
    "打勾",
    "大方"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "听说小王给外卖骑手打了差评，后来怎么样了？"
    },
    {
     "sp": "男",
     "zh": "那个骑手居然根据订单上的电话，连着骂了她好几天，她吓得赶紧把评价删了。"
    }
   ],
   "q": "小王后来怎么了？",
   "qvn": "Sau đó Tiểu Vương thế nào?",
   "opts": [
    "收到了全额退款",
    "骑手登门向她道歉",
    "她又点了一份外卖",
    "被骑手谩骂，删了评价"
   ],
   "ans": 3,
   "why": "连着骂了她好几天 = bị chửi mấy ngày liền (谩骂); 吓得把评价删了 = sợ quá xoá đánh giá.",
   "words": [
    "差评",
    "骑手"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "网上有人出五十块钱，让人从各个角度拍自拍照发过去，你去不去？"
    },
    {
     "sp": "女",
     "zh": "我才不去呢！谁知道他们拿我的脸去干什么，说不定跟面部识别有关。"
    }
   ],
   "q": "女的为什么不去？",
   "qvn": "Vì sao người phụ nữ không đi?",
   "opts": [
    "担心照片被用来做面部识别",
    "觉得五十块太少了",
    "她不喜欢自拍",
    "她最近没有时间"
   ],
   "ans": 0,
   "why": "说不定跟面部识别有关 — lo ảnh khuôn mặt bị dùng cho nhận diện khuôn mặt; giống ví dụ 有偿任务 trong bài.",
   "words": [
    "识别",
    "有偿"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "真奇怪，我刚搜了一次运动鞋，现在每个应用都在给我推鞋子。"
    },
    {
     "sp": "男",
     "zh": "这有什么奇怪的？你的购物偏好，平台早就悉数掌握了。"
    }
   ],
   "q": "根据对话，可以知道什么？",
   "qvn": "Theo đoạn hội thoại, có thể biết điều gì?",
   "opts": [
    "女的已经买了运动鞋",
    "平台掌握了女的购物偏好",
    "男的在网上卖鞋",
    "女的不喜欢运动"
   ],
   "ans": 1,
   "why": "你的购物偏好，平台早就悉数掌握了 → nền tảng nắm trọn sở thích mua sắm của cô ấy. Cô ấy mới chỉ tìm, chưa mua.",
   "words": [
    "偏好",
    "悉数"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "公司打算在每台电脑上装监控软件，你怎么看？"
    },
    {
     "sp": "女",
     "zh": "看看大家是不是在工作，我能理解；可要是连输入的密码都记下来，那就太过分了。"
    }
   ],
   "q": "女的对监控软件是什么态度？",
   "qvn": "Người phụ nữ có thái độ thế nào với phần mềm giám sát?",
   "opts": [
    "完全支持公司的做法",
    "坚决反对任何监控",
    "可以监控工作，但不能侵犯隐私",
    "觉得无所谓"
   ],
   "ans": 2,
   "why": "我能理解 (chấp nhận giám sát công việc) + 太过分了 (phản đối ghi mật khẩu) → đồng ý có giới hạn.",
   "words": [
    "监控",
    "过分"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói.",
 "items": [
  {
   "scene": "Bạn cùng phòng thắc mắc vì sao đi du lịch em không bao giờ đăng ảnh vé máy bay lên mạng.",
   "a": {
    "sp": "Bạn cùng phòng",
    "zh": "你出去旅游怎么从来不晒机票啊？",
    "vn": "Đi du lịch sao cậu chẳng bao giờ khoe vé máy bay thế?"
   },
   "need": [
    "Dùng 无异于",
    "Nêu được thông tin gì trên vé có thể bị lộ"
   ],
   "sample": "机票上有姓名、航班号，有的还有证件号，晒出去无异于把自己的行程告诉所有陌生人。",
   "samplePy": "Jīpiào shàng yǒu xìngmíng, hángbān hào, yǒude hái yǒu zhèngjiàn hào, shài chūqu wúyìyú bǎ zìjǐ de xíngchéng gàosu suǒyǒu mòshēngrén.",
   "sampleVn": "Trên vé có họ tên, số hiệu chuyến bay, có vé còn có cả số giấy tờ; đăng lên chẳng khác nào báo lịch trình của mình cho tất cả người lạ.",
   "tip": "无异于 + hình ảnh so sánh mạnh; trước đó liệt kê cụ thể để lý do thuyết phục."
  },
  {
   "scene": "Mẹ nhận được cuộc gọi báo “trúng thưởng” và định đọc số thẻ ngân hàng.",
   "a": {
    "sp": "Mẹ",
    "zh": "他们说我中了大奖，只要把银行卡号告诉他们就行。",
    "vn": "Họ bảo mẹ trúng giải lớn, chỉ cần đọc số thẻ ngân hàng cho họ là được."
   },
   "need": [
    "Dùng 前车之鉴",
    "Can ngăn dứt khoát nhưng lễ phép"
   ],
   "sample": "妈，这肯定是骗子！上次王阿姨就是这么被骗走了两万块，有了这个前车之鉴，您千万别告诉他们任何信息。",
   "samplePy": "Mā, zhè kěndìng shì piànzi! Shàng cì Wáng āyí jiùshì zhème bèi piàn zǒu le liǎngwàn kuài, yǒu le zhège qiánchēzhījiàn, nín qiānwàn bié gàosu tāmen rènhé xìnxī.",
   "sampleVn": "Mẹ ơi, chắc chắn là lừa đảo! Lần trước cô Vương bị lừa mất hai vạn tệ đúng kiểu này, có bài học nhãn tiền rồi, mẹ tuyệt đối đừng nói gì với họ cả.",
   "tip": "Nói với người nhà dùng 千万别 (thân mật), không dùng 切勿 (văn cảnh báo, trang trọng)."
  },
  {
   "scene": "Đồng nghiệp bảo cứ bấm “đồng ý” thoả thuận cho nhanh.",
   "a": {
    "sp": "Đồng nghiệp",
    "zh": "这么长的协议谁看啊，直接点“同意”吧。",
    "vn": "Thoả thuận dài thế ai mà đọc, bấm “đồng ý” luôn đi."
   },
   "need": [
    "Dùng 殊不知",
    "Nói được nguy cơ cụ thể"
   ],
   "sample": "很多人都这么想，殊不知协议里常常写着可以读取通讯录和位置，一个“等”字就能让他们堂而皇之地拿走更多信息。",
   "samplePy": "Hěn duō rén dōu zhème xiǎng, shūbùzhī xiéyì lǐ chángcháng xiězhe kěyǐ dú qǔ tōngxùnlù hé wèizhi, yí gè “děng” zì jiù néng ràng tāmen táng'érhuángzhī de názǒu gèng duō xìnxī.",
   "sampleVn": "Nhiều người cũng nghĩ vậy, đâu ngờ trong thoả thuận thường ghi được phép đọc danh bạ và vị trí, chỉ một chữ “v.v.” là họ có thể ngang nhiên lấy thêm nhiều thông tin.",
   "tip": "Nhắc lại ý đối phương (很多人都这么想) rồi sửa bằng 殊不知 — đúng chức năng của từ này."
  },
  {
   "scene": "Bạn em hỏi: ngày Tết họ hàng cứ hỏi lương, hỏi người yêu, như vậy có tính là xâm phạm riêng tư không.",
   "a": {
    "sp": "Bạn",
    "zh": "每次过年亲戚都问我工资多少、有没有对象，你觉得这算侵犯隐私吗？",
    "vn": "Tết nào họ hàng cũng hỏi tớ lương bao nhiêu, có người yêu chưa, cậu thấy thế có tính là xâm phạm riêng tư không?"
   },
   "need": [
    "Dùng 有一说一",
    "Nhìn cả hai mặt"
   ],
   "sample": "有一说一，长辈问这些多半是出于关心，不能算侵犯隐私；不过你要是不想说，也可以笑着把话题岔开。",
   "samplePy": "Yǒuyī-shuōyī, zhǎngbèi wèn zhèxiē duō bàn shì chūyú guānxīn, bù néng suàn qīnfàn yǐnsī; búguò nǐ yàoshi bù xiǎng shuō, yě kěyǐ xiàozhe bǎ huàtí chàkāi.",
   "sampleVn": "Nói thật lòng, người lớn hỏi những chuyện đó phần nhiều là vì quan tâm, không tính là xâm phạm riêng tư được; nhưng nếu cậu không muốn nói thì cũng có thể cười rồi lái sang chuyện khác.",
   "tip": "有一说一 đứng đầu như lời rào đón trước một nhận xét khách quan."
  },
  {
   "scene": "Em là nhân viên chăm sóc khách hàng của một cửa hàng online. Khách gọi đến bực bội vì bị lộ số điện thoại.",
   "a": {
    "sp": "Khách hàng",
    "zh": "自从在你们店买了东西，我每天都接到推销电话，是不是你们把我的信息卖了？",
    "vn": "Từ khi mua hàng ở cửa hàng các anh chị, ngày nào tôi cũng nhận cuộc gọi chào hàng, có phải các anh chị đã bán thông tin của tôi không?"
   },
   "need": [
    "Xin lỗi lịch sự",
    "Dùng 尤为 hoặc 漏洞",
    "Hứa hành động cụ thể"
   ],
   "sample": "非常抱歉给您带来麻烦。我们对客户信息的保护尤为重视，绝不会出售。我马上请技术部门检查系统是否存在漏洞，查清楚以后第一时间给您答复。",
   "samplePy": "Fēicháng bàoqiàn gěi nín dàilái máfan. Wǒmen duì kèhù xìnxī de bǎohù yóuwéi zhòngshì, jué bú huì chūshòu. Wǒ mǎshàng qǐng jìshù bùmén jiǎnchá xìtǒng shìfǒu cúnzài lòudòng, chá qīngchu yǐhòu dì yìshíjiān gěi nín dáfù.",
   "sampleVn": "Thành thật xin lỗi vì đã gây phiền phức cho anh/chị. Chúng tôi đặc biệt coi trọng việc bảo vệ thông tin khách hàng, tuyệt đối không bán. Tôi sẽ nhờ bộ phận kỹ thuật kiểm tra ngay xem hệ thống có lỗ hổng không, kiểm tra xong sẽ trả lời anh/chị sớm nhất.",
   "tip": "Giọng dịch vụ khách hàng: xin lỗi trước, khẳng định lập trường, hứa hành động cụ thể. 尤为 + động từ / tính từ 2 âm tiết (尤为重视)."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài khoá là bài báo mạng nên trộn khẩu ngữ (删都懒得删, 有病吧, 有一说一, 韭菜, 大佬) với văn viết bình luận (殊不知, 无异于, 毫无……可言, 切勿, 尤为必要). Học cách chọn từ theo hoàn cảnh nhé.",
 "items": [
  {
   "scene": "Em viết bài bình luận cho báo tường của khoa.",
   "a": "个人信息泄露的问题，已经到了不得不重视的地步。",
   "b": "信息老是被泄露，真烦死人了。",
   "better": "a",
   "why": "Bài viết cần giọng văn viết: 到了……的地步, 不得不重视. Câu b là than thở khẩu ngữ (老是, 烦死人了)."
  },
  {
   "scene": "Em nhắn tin than thở với bạn thân về thư rác.",
   "a": "垃圾邮件数量庞大，本人已无意逐一删除。",
   "b": "垃圾邮件多到我删都懒得删了！",
   "better": "b",
   "why": "Nhắn bạn thân → khẩu ngữ 删都懒得删. Câu a (本人, 无意逐一删除) cứng như công văn."
  },
  {
   "scene": "Ngân hàng gửi tin nhắn cảnh báo cho toàn bộ khách hàng.",
   "a": "切勿将验证码透露给任何人。",
   "b": "千万别把验证码告诉别人啊！",
   "better": "a",
   "why": "Thông báo chính thức dùng 切勿 + 透露 (văn viết, ngắn gọn). Câu b thân mật như người nhà dặn nhau."
  },
  {
   "scene": "Em dặn bà nội khi nghe điện thoại lạ.",
   "a": "奶奶，请您切勿向他人透露验证码。",
   "b": "奶奶，您千万别把验证码告诉陌生人。",
   "better": "b",
   "why": "Nói với bà → 千万别 thân mật, ấm áp. 切勿, 向他人透露 nghe như đọc thông báo."
  },
  {
   "scene": "Em viết báo cáo kỹ thuật gửi lãnh đạo công ty.",
   "a": "部分用户数据存在泄露风险，建议尽快修补系统漏洞。",
   "b": "系统有好多窟窿，用户的东西可能都漏出去了。",
   "better": "a",
   "why": "Báo cáo dùng thuật ngữ: 存在……风险, 修补漏洞. Câu b khẩu ngữ (窟窿, 漏出去)."
  },
  {
   "scene": "Em nói chuyện với bạn sau khi nhận đồ ăn.",
   "a": "客观而言，该配送员效率较高，建议给予正面评价。",
   "b": "有一说一，这个骑手送得挺快的，给个好评吧。",
   "better": "b",
   "why": "Chuyện trò thường ngày → 有一说一, 挺快的, 给个好评. Câu a (客观而言, 该配送员, 给予正面评价) như văn bản đánh giá nhân sự."
  }
 ]
};

var retellData = {
 "intro": "Kể lại nội dung bài khoá bằng lời của em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý, bấm ghi âm rồi nói liền một mạch khoảng 2–3 phút, dùng các từ gợi ý.",
 "outline": [
  {
   "step": "邓玉峰的展览有什么特别？结果怎么样？",
   "cue": "湖北青年艺术家 · 武汉美术馆 · 从黑市购买的34.6万条个人信息 · 细化到……地步 · 一分钱 · 志愿者发短信 · “有病吧！”",
   "words": [
    "黑市",
    "细化",
    "地步",
    "瞠目结舌"
   ]
  },
  {
   "step": "作者为什么说我们对隐私太大方了？",
   "cue": "大洋彼岸的老外 · 太小气 · 小心翼翼 · 垃圾短信 · 删都懒得删 · 骚扰电话 · 报上你的姓氏",
   "words": [
    "彼岸",
    "小气",
    "小心翼翼",
    "懒得",
    "骚扰",
    "报"
   ]
  },
  {
   "step": "为什么个人很难保护自己的信息？",
   "cue": "很难独善其身 · 像洪水一样决堤而出 · 外卖网站、网购平台、社交软件 · 防不胜防的漏洞 · 单凭一己之力 · 李彦宏 · 为了便利，让渡隐私权",
   "words": [
    "独善其身",
    "决堤而出",
    "社交",
    "防不胜防",
    "漏洞",
    "一己",
    "让渡"
   ]
  },
  {
   "step": "互联网授权协议有什么陷阱？文章举了哪些例子？",
   "cue": "一闪而过的用户协议 · 打勾授权 · 含糊地写个“等”字 · 一条小缝／一扇大门 · 堂而皇之 · 居心不良者 · 30张自拍换30元 · 面部识别 · 差评 · 谩骂和恐吓 · 前车之鉴 · 有一说一",
   "words": [
    "授权",
    "卖身契",
    "陷阱",
    "打勾",
    "明细",
    "含糊",
    "缝",
    "有偿",
    "识别",
    "骑手",
    "差评",
    "谩骂",
    "恐吓"
   ]
  },
  {
   "step": "大数据时代，商家和用户的关系怎么样？",
   "cue": "6亿网购用户 · 电商大佬 · 借着大数据的东风 · 殊不知 · 悉数掌握 · 无异于裸奔 · 毫无隐私可言 · 仗着 · 盆满钵满 · 任人宰割的韭菜 · 唾手可得的“方便” · 非但不……反而…… · 被消费主义绑架",
   "words": [
    "大佬",
    "殊不知",
    "偏好",
    "悉数",
    "无异于",
    "仗着",
    "韭菜",
    "可悲",
    "反面",
    "主义",
    "绑架"
   ]
  },
  {
   "step": "作者的结论是什么？",
   "cue": "互联网是一个大筛子 · 泥沙俱下 · 不乏海量信息泄露 · 个人力量渺小 · 制度的约束尤为必要 · 重新审视 · 切勿放弃 · 连一分钱都不值",
   "words": [
    "筛子",
    "不乏",
    "海量",
    "泄露",
    "渺小",
    "尤为",
    "审视",
    "切勿"
   ]
  }
 ],
 "checklist": [
  "Kể đủ 6 phần theo đúng thứ tự bài khoá chưa (triển lãm → hào phóng với riêng tư → khó tự bảo vệ → cạm bẫy thoả thuận → thương gia và người dùng → kết luận)?",
  "Phần 1 có nhắc con số 34,6 vạn dòng, giá “một xu” và câu trả lời “有病吧！” không?",
  "Phần 3–4 có dùng 独善其身, 防不胜防, 堂而皇之, 前车之鉴 và kể được ít nhất hai ví dụ (30 tấm ảnh, shipper) không?",
  "Phần 5 có dùng 殊不知, 无异于, 毫无……可言, 仗着, 非但不……反而……, 被……绑架 không?",
  "Câu kết có nêu được lời khuyên 切勿放弃这个权利 và ý “riêng tư sẽ đến một xu cũng chẳng đáng” — và em kể bằng LỜI MÌNH chứ không đọc thuộc?"
 ]
};

var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "选择最合适的词语填空（趁热打铁 一）",
  "vn": "Chọn từ thích hợp nhất điền vào chỗ trống. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "tu": [
   "细化",
   "瞠目结舌",
   "彼岸",
   "让渡",
   "小心翼翼",
   "防不胜防",
   "决堤而出",
   "独善其身"
  ],
  "cau": [
   {
    "s": "害怕吵醒入睡的孩子，张小海＿＿地上了楼。",
    "dap": [
     "小心翼翼"
    ],
    "giai": "Sợ đánh thức đứa trẻ đang ngủ → rón rén lên lầu: 小心翼翼地 + V (成语 2)."
   },
   {
    "s": "每当思念家乡时，我都会站在海边，想象着大洋＿＿的家人正在做什么。",
    "dap": [
     "彼岸"
    ],
    "giai": "大洋彼岸 = bên kia đại dương — đúng cụm trong bài khoá (大洋彼岸的老外)."
   },
   {
    "s": "眼睁睁看到他居然把车开到人行道上，我们都＿＿。",
    "dap": [
     "瞠目结舌"
    ],
    "giai": "Chứng kiến việc quá bất ngờ → sững sờ không nói nên lời: 瞠目结舌 (成语 1)."
   },
   {
    "s": "所谓投资就是＿＿资金使用权，从而获取利益的行为。",
    "dap": [
     "让渡"
    ],
    "giai": "让渡 + 使用权 / 权利 (词语搭配 của sách): nhượng quyền sử dụng vốn để thu lợi."
   },
   {
    "s": "目前的方案只是一个大概的设想，具体实施步骤还需要进一步＿＿。",
    "dap": [
     "细化"
    ],
    "giai": "Phương án mới là ý tưởng sơ bộ → các bước cụ thể cần 细化 (chi tiết hoá)."
   },
   {
    "s": "网络骗局不仅数量和种类众多，手段还越来越高明，有时候真是让人＿＿。",
    "dap": [
     "防不胜防"
    ],
    "giai": "Lừa đảo nhiều, tinh vi → 让人防不胜防 (成语 5)."
   },
   {
    "s": "多年感情只因她的一句话就终结了，我的悲伤就如同海水一样＿＿。",
    "dap": [
     "决堤而出"
    ],
    "giai": "Nỗi buồn tuôn trào như nước vỡ đê: 如同海水一样决堤而出 (成语 4)."
   },
   {
    "s": "＿＿也好，兼济天下也好，除了做“愤怒青年”，还应当有“奋斗青年”的理想。",
    "dap": [
     "独善其身"
    ],
    "giai": "Cặp đối của Mạnh Tử: 独善其身 — 兼济天下 (成语 3)."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "单项选择（趁热打铁 二）",
  "vn": "Chọn một đáp án đúng. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "cau": [
   {
    "s": "他因这场网络暴力去世后，众多网友又对他的朋友开始了一场新的道德（　）。",
    "opts": [
     "谩骂",
     "绑架",
     "恐吓",
     "约束"
    ],
    "ans": 1,
    "giai": "道德绑架 là cụm cố định: lấy đạo đức ép buộc, khống chế người khác (被……绑架 — điểm 8). 谩骂 / 恐吓 không đi với 道德 làm cụm danh từ; 道德约束 là ràng buộc đạo đức (nghĩa tích cực), không hợp với “bạo lực mạng”."
   },
   {
    "s": "我们已经掌握了关键证据，所以说话才能（　）。",
    "opts": [
     "堂而皇之",
     "理直气壮",
     "有一说一",
     "直来直去"
    ],
    "ans": 1,
    "giai": "Có bằng chứng → lý lẽ vững nên nói năng hùng hồn: 理直气壮. 堂而皇之 mang nghĩa chê (ngang nhiên); 有一说一 / 直来直去 là có sao nói vậy, thẳng tính — không liên quan đến “có bằng chứng”."
   },
   {
    "s": "失败并不可怕，我们应分析原因，吸取（　），以免再犯同样的错误。",
    "opts": [
     "泥沙俱下",
     "唾手可得",
     "前车之鉴",
     "防不胜防"
    ],
    "ans": 2,
    "giai": "吸取 + 教训 / 前车之鉴: rút bài học từ thất bại để không lặp lại sai lầm (成语 9). Ba thành ngữ còn lại không làm tân ngữ của 吸取."
   },
   {
    "s": "在关键问题上，他总是说得（　）不清，大家对此都很不满意。",
    "opts": [
     "含糊",
     "模糊",
     "糊涂",
     "马虎"
    ],
    "ans": 0,
    "giai": "Nói năng không rõ ràng → 含糊不清 (cụm cố định). 模糊 nói hình ảnh, ký ức; 糊涂 = hồ đồ; 马虎 = cẩu thả (xem bài phân biệt 含糊 — 模糊)."
   },
   {
    "s": "尽管他是这个时代的风云人物，但是从人类发展史上来看，仍然（　）得很。",
    "opts": [
     "细微",
     "渺茫",
     "细小",
     "渺小"
    ],
    "ans": 3,
    "giai": "Đặt một con người cạnh lịch sử nhân loại → nhỏ bé: 渺小. 渺茫 nói hy vọng, tiền đồ; 细微 / 细小 nói vật nhỏ, chi tiết nhỏ (xem bài phân biệt 渺小 — 渺茫)."
   }
  ]
 },
 {
  "kieu": "gx",
  "de": "用所给的词语和句型回答问题（趁热打铁 三）",
  "vn": "Dùng từ ngữ và mẫu câu cho sẵn trả lời câu hỏi (dựa vào nội dung bài khoá). Sách không in đáp án — dưới đây là câu trả lời mẫu, em diễn đạt khác vẫn được nếu dùng đúng cấu trúc và đúng nội dung.",
  "cau": [
   {
    "s": "邓玉峰从黑市购买的个人信息包括哪些内容？",
    "tu": "……到……地步",
    "dap": "这些信息包括姓名、电话、住址、银行存款等内容，有的还细化到了令人瞠目结舌的地步，连网购记录、购票记录、家用车发动机号都有。",
    "giai": "Đoạn 1 bài khoá: liệt kê thông tin cơ bản, rồi dùng 细化到……的地步 nói mức độ chi tiết đáng kinh ngạc (điểm 1)."
   },
   {
    "s": "我们的个人信息如何泄露的？",
    "tu": "殊不知",
    "dap": "我们在网购、点外卖、用社交软件的时候，常常不看协议就打勾授权，殊不知授权明细后面一个含糊的“等”字，就能让他人堂而皇之地收集我们的个人信息；再加上平台到处都是漏洞，信息就像洪水一样决堤而出。",
    "giai": "Gom ý đoạn 5–6: thói quen tích chọn cấp quyền + chữ “等” mập mờ + lỗ hổng nền tảng. 以为 / 常常…… rồi 殊不知 nêu sự thật (điểm 3)."
   },
   {
    "s": "商家是如何利用个人信息的？",
    "tu": "仗着……",
    "dap": "一些不良商家仗着手握用户信息，不再下功夫提升服务水平，反正服务和产品再烂，也能赚得盆满钵满；有的还拿这些信息给用户推送广告、打骚扰电话。",
    "giai": "Đoạn 9: 仗着 + chỗ dựa (手握用户信息) + hành vi xấu (điểm 6); ý cuối lấy từ đoạn 4 (骚扰电话)."
   },
   {
    "s": "让渡个人隐私真的让人们的生活更便利吗？",
    "tu": "……，然而……非但不……，反而……",
    "dap": "表面上看，让渡隐私确实让我们购物、出行都更方便了，然而这种“方便”非但不是“自由”的替代品，反而可能让我们变成任人宰割的韭菜，被消费主义绑架，甚至因为一个差评就遭到恐吓。",
    "giai": "Đoạn 10: thừa nhận mặt tiện lợi, rồi 然而……非但不……，反而…… nêu hệ quả ngược (điểm 7, 8)."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 四）",
  "vn": "Dùng các từ cho sẵn điền vào đoạn văn. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "tu": [
   "任人宰割",
   "泄露",
   "别有用心",
   "骚扰",
   "堂而皇之",
   "一己之力",
   "陷阱"
  ],
  "cau": [
   {
    "s": "大数据时代，没有人能凭借＿＿来保全个人隐私。个人隐私数据一旦＿＿，造成的危害往往难以想象，不可不防：当用户的隐私被让渡给＿＿的商家，他们便会＿＿地收集和传播用户信息，对用户进行有针对性的广告＿＿；更可怕的是，诈骗分子非法获得隐私数据的成本越来越低，很多人因为一时疏忽，便落入诈骗分子的＿＿，只能＿＿。",
    "dap": [
     "一己之力",
     "泄露",
     "别有用心",
     "堂而皇之",
     "骚扰",
     "陷阱",
     "任人宰割"
    ],
    "giai": "① 凭借一己之力 = chỉ dựa vào sức một mình (bài khoá: 单凭一己之力). ② 数据一旦泄露 = dữ liệu một khi bị rò rỉ. ③ 别有用心的商家 = kẻ buôn có ý đồ mờ ám (gần nghĩa 居心不良). ④ 堂而皇之地收集 = ngang nhiên thu thập. ⑤ 广告骚扰 = quấy rối bằng quảng cáo. ⑥ 落入……的陷阱 = sập bẫy. ⑦ 只能任人宰割 = chỉ còn cách mặc người chèn ép."
   }
  ]
 }
];

