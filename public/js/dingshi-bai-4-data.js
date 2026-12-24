// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 4: 融不进的城市，回不去的农村 (Thành phố không hoà nhập được, nông thôn không trở về được)
// 第2单元 时代篇 · 课文一 · Nguồn: 顶石中文 高级汉语综合教程 (tr. PDF 47–58; 学以致用 tr. 80–86: 话题一 — 新闻报告（一）, 众说纷纭（一）, 建言献策（一）, 针锋相对（一）; 写作一 — 妙笔生花（一）)
// 49 từ mới (* = từ mở rộng) · 8 điểm 重点句型与词汇 + 9 成语 · 4 phần 趁热打铁
// Ôn xoáy ốc: ví dụ và bài tập lồng ngữ pháp 顶石 Bài 1 (按说, 未免, 不只是……更是……, 历来, 稍稍, 偏偏, 反倒, 并非, 无论如何……都), Bài 2 (不尽然, 乃至, 越发, 不妨, 自然而然), Bài 3 (可谓, 意味着, 何苦) và HSK 5–6
// SINH bằng script từ bản soạn — sách không có đáp án: mọi đáp án là đáp án tự giải
// ══════════════════════════════════════════

var vocabData = [
 {
  "zh": "庄稼人",
  "py": "zhuāngjia rén",
  "pos": "Danh từ",
  "vn": "người làm ruộng, nhà nông",
  "hv": "trang giá nhân",
  "em": "🌾",
  "explain": [
   "Người trồng hoa màu, tức nông dân (种庄稼的人；农民). 庄稼 = cây trồng ngoài đồng (lúa, ngô, lúa mì…); 种庄稼 = làm ruộng, cày cấy. Chữ 稼 đọc nhẹ: zhuāngjia.",
   "Trong bài: 跨入工业文明的庄稼人的后代 — “con cháu của những người làm ruộng đã bước vào nền văn minh công nghiệp”, tức thế hệ con em nông dân. So sánh: 农民 là từ trung tính, dùng trong văn bản chính thức; 庄稼人 mộc mạc, giàu hình ảnh, gần với “nhà nông”, “dân cày”."
  ],
  "usage": "Hay gặp: 老实的庄稼人, 庄稼人的后代; họ hàng: 种庄稼 (làm ruộng), 庄稼地 (ruộng đồng). (từ mở rộng *)",
  "collo": [
   "老实的庄稼人",
   "庄稼人的后代",
   "种庄稼",
   "庄稼地"
  ],
  "exList": [
   {
    "zh": "他们，是一群跨入工业文明的庄稼人的后代；他们，是游离在城市和农村之间、面临边缘化的群体。",
    "vn": "Họ là con cháu của những người làm ruộng đã bước vào nền văn minh công nghiệp; họ là nhóm người lơ lửng giữa thành thị và nông thôn, đứng trước nguy cơ bị gạt ra bên lề.",
    "py": "Tāmen, shì yì qún kuà rù gōngyè wénmíng de zhuāngjiarén de hòudài; tāmen, shì yóulí zài chéngshì hé nóngcūn zhījiān, miànlín biānyuánhuà de qúntǐ."
   },
   {
    "zh": "我爷爷是个老实的庄稼人，一辈子没离开过村子。",
    "vn": "Ông nội tôi là một người nông dân chất phác, cả đời chưa từng rời khỏi làng.",
    "py": "Wǒ yéye shì gè lǎoshi de zhuāngjiarén, yíbèizi méi líkāi guò cūnzi."
   },
   {
    "zh": "庄稼人历来靠天吃饭，一场大旱就可能让一年的辛苦白费。",
    "vn": "Nhà nông xưa nay vẫn “trông trời mà ăn”, một trận hạn lớn có thể khiến bao vất vả cả năm đổ sông đổ biển. (Ôn 历来 — 顶石 Bài 1)",
    "py": "Zhuāngjiarén lìlái kào tiān chīfàn, yì chǎng dà hàn jiù kěnéng ràng yì nián de xīnkǔ báifèi."
   }
  ],
  "colloFull": [
   {
    "zh": "老实的庄稼人",
    "vn": "người nông dân chất phác",
    "py": "Lǎoshi de zhuāngjiarén"
   },
   {
    "zh": "庄稼人的后代",
    "vn": "con cháu nhà nông",
    "py": "Zhuāngjiarén de hòudài"
   },
   {
    "zh": "种庄稼",
    "vn": "làm ruộng, trồng hoa màu",
    "py": "Zhǒng zhuāngjia"
   },
   {
    "zh": "庄稼地",
    "vn": "ruộng đồng",
    "py": "Zhuāngjiadì"
   },
   {
    "zh": "地道的庄稼人",
    "vn": "dân cày chính hiệu",
    "py": "Dìdao de zhuāngjiarén"
   }
  ],
  "patterns": [
   {
    "s": "庄稼人 + 的 + 后代 / 孩子",
    "m": "con cháu nhà nông"
   },
   {
    "s": "种 + 庄稼",
    "m": "làm ruộng (động từ là 种)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bố mẹ tôi đều là nhà nông, ngày ngày “mặt hướng đất vàng, lưng quay lên trời”.",
    "answer": "我父母都是庄稼人，每天面朝黄土背朝天。",
    "note": "面朝黄土背朝天 (注释 2 của bài) tả sự vất vả của người làm ruộng.",
    "pair": "面朝黄土背朝天",
    "answerPy": "Wǒ fùmǔ dōu shì zhuāngjiarén, měitiān miàn cháo huángtǔ bèi cháo tiān."
   },
   {
    "promptLang": "vi",
    "prompt": "Theo lý thì con nhà nông phải biết làm ruộng, vậy mà cậu ấy lại chẳng biết gì cả.",
    "answer": "按说庄稼人的孩子应该会种地，他却偏偏什么都不会。",
    "note": "Ôn 按说, 偏偏 (顶石 Bài 1).",
    "pair": "按说……偏偏……",
    "answerPy": "Ànshuō zhuāngjiarén de háizi yīnggāi huì zhòng dì, tā què piānpiān shénme dōu bú huì."
   }
  ],
  "n": 1,
  "lesson": 1,
  "ex_zh": "他们，是一群跨入工业文明的庄稼人的后代；他们，是游离在城市和农村之间、面临边缘化的群体。",
  "ex_py": "Tāmen, shì yì qún kuà rù gōngyè wénmíng de zhuāngjiarén de hòudài; tāmen, shì yóulí zài chéngshì hé nóngcūn zhījiān, miànlín biānyuánhuà de qúntǐ.",
  "ex_vn": "Họ là con cháu của những người làm ruộng đã bước vào nền văn minh công nghiệp; họ là nhóm người lơ lửng giữa thành thị và nông thôn, đứng trước nguy cơ bị gạt ra bên lề."
 },
 {
  "zh": "游离",
  "py": "yóulí",
  "pos": "Động từ",
  "vn": "tách rời, lơ lửng bên ngoài",
  "hv": "du ly",
  "em": "🎈",
  "explain": [
   "Nghĩa bóng: rời khỏi tập thể xã hội, không có chỗ dựa, không bám vào đâu (比喻离开社会集体、无所依附的状况). Câu sách: 人无法游离于社会之外 — con người không thể sống tách rời khỏi xã hội.",
   "Hai khung hay gặp: 游离在 A 和 B 之间 (lơ lửng giữa A và B) và 游离于……之外 (đứng ngoài…). Trong bài: 游离在城市和农村之间 — không thuộc hẳn về bên nào. Nghĩa gốc là thuật ngữ hoá học “ở trạng thái tự do, không liên kết”. Văn viết."
  ],
  "usage": "游离于……之外 / 游离在……之间; chủ ngữ thường là người, nhóm người; còn gặp 目光游离 (ánh mắt lơ đãng).",
  "collo": [
   "游离于社会之外",
   "游离在城乡之间",
   "目光游离",
   "游离状态"
  ],
  "exList": [
   {
    "zh": "他们，是一群跨入工业文明的庄稼人的后代；他们，是游离在城市和农村之间、面临边缘化的群体。",
    "vn": "Họ là con cháu của những người làm ruộng đã bước vào nền văn minh công nghiệp; họ là nhóm người lơ lửng giữa thành thị và nông thôn, đứng trước nguy cơ bị gạt ra bên lề.",
    "py": "Tāmen, shì yì qún kuà rù gōngyè wénmíng de zhuāngjiarén de hòudài; tāmen, shì yóulí zài chéngshì hé nóngcūn zhījiān, miànlín biānyuánhuà de qúntǐ."
   },
   {
    "zh": "开会的时候，他的目光一直游离在窗外，显然心不在焉。",
    "vn": "Trong lúc họp, ánh mắt anh ta cứ lơ đãng nhìn ra ngoài cửa sổ, rõ ràng là tâm trí để đâu đâu.",
    "py": "Kāihuì de shíhou, tā de mùguāng yìzhí yóulí zài chuāngwài, xiǎnrán xīnbúzàiyān."
   },
   {
    "zh": "一个人再有个性，也不可能完全游离于集体之外。",
    "vn": "Một người dù cá tính đến đâu cũng không thể hoàn toàn tách mình khỏi tập thể.",
    "py": "Yí gè rén zài yǒu gèxìng, yě bù kěnéng wánquán yóulí yú jítǐ zhīwài."
   }
  ],
  "colloFull": [
   {
    "zh": "游离于社会之外",
    "vn": "đứng ngoài xã hội",
    "py": "Yóulí yú shèhuì zhīwài"
   },
   {
    "zh": "游离在城乡之间",
    "vn": "lơ lửng giữa thành thị và nông thôn",
    "py": "Yóulí zài chéngxiāng zhījiān"
   },
   {
    "zh": "目光游离",
    "vn": "ánh mắt lơ đãng",
    "py": "Mùguāng yóulí"
   },
   {
    "zh": "游离状态",
    "vn": "trạng thái lơ lửng, không gắn kết",
    "py": "Yóulí zhuàngtài"
   },
   {
    "zh": "游离于集体之外",
    "vn": "tách khỏi tập thể",
    "py": "Yóulí yú jítǐ zhīwài"
   }
  ],
  "patterns": [
   {
    "s": "游离于 + N + 之外",
    "m": "đứng ngoài / tách khỏi N"
   },
   {
    "s": "游离在 A 和 B 之间",
    "m": "lơ lửng giữa A và B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ra nước ngoài nhiều năm, anh ấy thấy mình lơ lửng giữa hai nền văn hoá, chẳng thuộc về bên nào.",
    "answer": "出国多年，他觉得自己游离在两种文化之间，哪边都不属于。",
    "note": "游离在 A 和 B 之间 + 哪边都不…….",
    "pair": "游离在……之间",
    "answerPy": "Chūguó duō nián, tā juéde zìjǐ yóulí zài liǎng zhǒng wénhuà zhījiān, nǎ biān dōu bù shǔyú."
   },
   {
    "promptLang": "vi",
    "prompt": "Học sinh không nên đứng ngoài các hoạt động của lớp.",
    "answer": "学生不应该游离于班级活动之外。",
    "note": "游离于……之外 — văn viết, trang trọng.",
    "pair": "游离于……之外",
    "answerPy": "Xuésheng bú yīnggāi yóulí yú bānjí huódòng zhīwài."
   }
  ],
  "n": 2,
  "lesson": 1,
  "ex_zh": "他们，是一群跨入工业文明的庄稼人的后代；他们，是游离在城市和农村之间、面临边缘化的群体。",
  "ex_py": "Tāmen, shì yì qún kuà rù gōngyè wénmíng de zhuāngjiarén de hòudài; tāmen, shì yóulí zài chéngshì hé nóngcūn zhījiān, miànlín biānyuánhuà de qúntǐ.",
  "ex_vn": "Họ là con cháu của những người làm ruộng đã bước vào nền văn minh công nghiệp; họ là nhóm người lơ lửng giữa thành thị và nông thôn, đứng trước nguy cơ bị gạt ra bên lề."
 },
 {
  "zh": "边缘化",
  "py": "biānyuánhuà",
  "pos": "Động từ",
  "vn": "bị gạt ra lề, bị đẩy ra rìa",
  "hv": "biên duyên hoá",
  "em": "🧩",
  "explain": [
   "Rời khỏi trung tâm, dịch dần ra phía rìa (离开事物中心、向边界方向移动). 边缘 = mép, rìa; hậu tố 化 = “-hoá”, biến thành. Nghĩa thường dùng: một nhóm người, một ngôn ngữ, một ngành nghề dần mất vị trí, bị gạt ra lề xã hội.",
   "Hay đi với 被 và 面临: 被边缘化 (bị gạt ra lề), 面临边缘化 (đứng trước nguy cơ bị gạt ra lề — như trong bài). Câu sách: 在城市化的过程当中，本土语言正逐渐被边缘化 — trong quá trình đô thị hoá, ngôn ngữ bản địa đang dần bị gạt ra lề."
  ],
  "usage": "被边缘化 / 面临边缘化 / 逐渐边缘化 / 边缘化群体. Tiếng Việt: “bị gạt ra bên lề”, “bị đẩy ra rìa”. (từ mở rộng *)",
  "collo": [
   "面临边缘化",
   "被边缘化",
   "逐渐边缘化",
   "边缘化群体"
  ],
  "exList": [
   {
    "zh": "他们，是一群跨入工业文明的庄稼人的后代；他们，是游离在城市和农村之间、面临边缘化的群体。",
    "vn": "Họ là con cháu của những người làm ruộng đã bước vào nền văn minh công nghiệp; họ là nhóm người lơ lửng giữa thành thị và nông thôn, đứng trước nguy cơ bị gạt ra bên lề.",
    "py": "Tāmen, shì yì qún kuà rù gōngyè wénmíng de zhuāngjiarén de hòudài; tāmen, shì yóulí zài chéngshì hé nóngcūn zhījiān, miànlín biānyuánhuà de qúntǐ."
   },
   {
    "zh": "不会用智能手机的老人，在数字时代很容易被边缘化。",
    "vn": "Người già không biết dùng điện thoại thông minh rất dễ bị gạt ra lề trong thời đại số.",
    "py": "Bú huì yòng zhìnéng shǒujī de lǎorén, zài shùzì shídài hěn róngyì bèi biānyuánhuà."
   },
   {
    "zh": "随着网购越发普及，一些传统小商店正面临边缘化。",
    "vn": "Khi mua sắm trực tuyến ngày càng phổ biến, một số cửa hàng nhỏ truyền thống đang đứng trước nguy cơ bị gạt ra lề. (Ôn 越发 — 顶石 Bài 2)",
    "py": "Suízhe wǎnggòu yuèfā pǔjí, yìxiē chuántǒng xiǎo shāngdiàn zhèng miànlín biānyuánhuà."
   }
  ],
  "colloFull": [
   {
    "zh": "面临边缘化",
    "vn": "đứng trước nguy cơ bị gạt ra lề",
    "py": "Miànlín biānyuánhuà"
   },
   {
    "zh": "被边缘化",
    "vn": "bị gạt ra lề",
    "py": "Bèi biānyuánhuà"
   },
   {
    "zh": "逐渐边缘化",
    "vn": "dần bị đẩy ra rìa",
    "py": "Zhújiàn biānyuánhuà"
   },
   {
    "zh": "边缘化群体",
    "vn": "nhóm người bị gạt ra lề",
    "py": "Biānyuánhuà qúntǐ"
   },
   {
    "zh": "避免被边缘化",
    "vn": "tránh bị gạt ra lề",
    "py": "Bìmiǎn bèi biānyuánhuà"
   }
  ],
  "patterns": [
   {
    "s": "被 + 边缘化",
    "m": "bị gạt ra lề"
   },
   {
    "s": "面临 + 边缘化",
    "m": "đứng trước nguy cơ bị gạt ra lề"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nếu không chịu học kỹ năng mới, chúng ta khó tránh khỏi bị gạt ra lề.",
    "answer": "如果不肯学习新技能，我们难免会被边缘化。",
    "note": "难免 = khó tránh; 被边缘化.",
    "pair": "难免……被边缘化",
    "answerPy": "Rúguǒ bù kěn xuéxí xīn jìnéng, wǒmen nánmiǎn huì bèi biānyuánhuà."
   },
   {
    "promptLang": "vi",
    "prompt": "Trong công ty, ý kiến của nhân viên mới thường bị gạt ra lề, điều này khó tránh có phần không công bằng.",
    "answer": "在公司里，新员工的意见常常被边缘化，这未免有些不公平。",
    "note": "Ôn 未免 (顶石 Bài 1): khó tránh khỏi hơi….",
    "pair": "未免",
    "answerPy": "Zài gōngsī lǐ, xīn yuángōng de yìjiàn chángcháng bèi biānyuánhuà, zhè wèimiǎn yǒuxiē bù gōngpíng."
   }
  ],
  "n": 3,
  "lesson": 1,
  "ex_zh": "他们，是一群跨入工业文明的庄稼人的后代；他们，是游离在城市和农村之间、面临边缘化的群体。",
  "ex_py": "Tāmen, shì yì qún kuà rù gōngyè wénmíng de zhuāngjiarén de hòudài; tāmen, shì yóulí zài chéngshì hé nóngcūn zhījiān, miànlín biānyuánhuà de qúntǐ.",
  "ex_vn": "Họ là con cháu của những người làm ruộng đã bước vào nền văn minh công nghiệp; họ là nhóm người lơ lửng giữa thành thị và nông thôn, đứng trước nguy cơ bị gạt ra bên lề."
 },
 {
  "zh": "涌入",
  "py": "yǒngrù",
  "pos": "Động từ",
  "vn": "ùa vào, ồ ạt đổ vào",
  "hv": "dũng nhập",
  "em": "🌊",
  "explain": [
   "Tràn vào với số lượng lớn (大量进入). 涌 (bộ 氵) = nước trào lên, tuôn ra → hình ảnh dòng người, dòng tiền… ồ ạt đổ vào như nước. Câu sách: 一批批的人潮涌入会场 — từng đợt người ùa vào hội trường.",
   "Chủ ngữ phải là số đông: 人群, 游客, 资金, 毕业生; tân ngữ là nơi chốn: 涌入城市 / 市场 / 会场 (cũng nói 涌入……中). Gần nghĩa: 进入 (trung tính, không nhấn số lượng), 流入 (chảy vào, dùng nhiều cho tiền, hàng), 拥入 (chen chúc vào). Bài tập 趁热打铁 二 câu 1 hỏi đúng điểm này."
  ],
  "usage": "Số đông + 涌入 + nơi chốn. Không dùng cho một người (không nói *他涌入教室).",
  "collo": [
   "涌入城市",
   "涌入市场",
   "大批游客涌入",
   "资金涌入"
  ],
  "exList": [
   {
    "zh": "当他们身为“农民工一代”的父辈渐渐退出城市舞台，他们陆续涌入大大小小的城市——在原本不属于他们的高楼大厦间寻梦。",
    "vn": "Khi thế hệ cha anh của họ — “lao động nhập cư thế hệ thứ nhất” — dần rời khỏi sân khấu thành phố, họ lần lượt đổ về các thành phố lớn nhỏ — tìm kiếm giấc mơ giữa những toà cao ốc vốn không thuộc về họ.",
    "py": "Dāng tāmen shēnwéi “nóngmíngōng yí dài” de fùbèi jiànjiàn tuìchū chéngshì wǔtái, tāmen lùxù yǒngrù dàdà-xiǎoxiǎo de chéngshì — zài yuánběn bù shǔyú tāmen de gāolóu-dàshà jiān xún mèng."
   },
   {
    "zh": "国庆长假一到，大批游客涌入西湖，景区里到处都是人。",
    "vn": "Kỳ nghỉ dài Quốc khánh vừa đến, du khách ùn ùn đổ về Tây Hồ, khu danh thắng chỗ nào cũng là người.",
    "py": "Guóqìng chángjià yí dào, dàpī yóukè yǒngrù Xī Hú, jǐngqū lǐ dàochù dōu shì rén."
   },
   {
    "zh": "大量外资涌入以后，这个小镇的面貌发生了翻天覆地的变化。",
    "vn": "Sau khi lượng lớn vốn nước ngoài đổ vào, bộ mặt thị trấn nhỏ này thay đổi long trời lở đất.",
    "py": "Dàliàng wàizī yǒngrù yǐhòu, zhège xiǎozhèn de miànmào fāshēng le fāntiān-fùdì de biànhuà."
   }
  ],
  "colloFull": [
   {
    "zh": "涌入城市",
    "vn": "đổ về thành phố",
    "py": "Yǒngrù chéngshì"
   },
   {
    "zh": "涌入市场",
    "vn": "đổ vào thị trường",
    "py": "Yǒngrù shìchǎng"
   },
   {
    "zh": "大批游客涌入",
    "vn": "du khách ùn ùn kéo đến",
    "py": "Dàpī yóukè yǒngrù"
   },
   {
    "zh": "资金涌入",
    "vn": "dòng vốn đổ vào",
    "py": "Zījīn yǒngrù"
   },
   {
    "zh": "人潮涌入",
    "vn": "dòng người ùa vào",
    "py": "Réncháo yǒngrù"
   }
  ],
  "patterns": [
   {
    "s": "Số đông + 涌入 + nơi chốn",
    "m": "ùa vào, đổ vào"
   },
   {
    "s": "大批 / 大量 + N + 涌入",
    "m": "một lượng lớn … đổ vào"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mỗi năm có hàng triệu sinh viên tốt nghiệp đổ về các thành phố lớn tìm việc.",
    "answer": "每年有几百万毕业生涌入大城市找工作。",
    "note": "Số đông + 涌入 + nơi chốn.",
    "pair": "涌入",
    "answerPy": "Měinián yǒu jǐ bǎi wàn bìyèshēng yǒngrù dà chéngshì zhǎo gōngzuò."
   },
   {
    "promptLang": "vi",
    "prompt": "Điện thoại giá rẻ ồ ạt tràn vào thị trường, thậm chí cả các hãng lớn cũng buộc phải giảm giá.",
    "answer": "低价手机大量涌入市场，乃至大品牌也不得不降价。",
    "note": "Ôn 乃至 (顶石 Bài 2): thậm chí.",
    "pair": "乃至",
    "answerPy": "Dījià shǒujī dàliàng yǒngrù shìchǎng, nǎizhì dà pǐnpái yě bùdébù jiàngjià."
   }
  ],
  "n": 4,
  "lesson": 1,
  "ex_zh": "当他们身为“农民工一代”的父辈渐渐退出城市舞台，他们陆续涌入大大小小的城市——在原本不属于他们的高楼大厦间寻梦。",
  "ex_py": "Dāng tāmen shēnwéi “nóngmíngōng yí dài” de fùbèi jiànjiàn tuìchū chéngshì wǔtái, tāmen lùxù yǒngrù dàdà-xiǎoxiǎo de chéngshì — zài yuánběn bù shǔyú tāmen de gāolóu-dàshà jiān xún mèng.",
  "ex_vn": "Khi thế hệ cha anh của họ — “lao động nhập cư thế hệ thứ nhất” — dần rời khỏi sân khấu thành phố, họ lần lượt đổ về các thành phố lớn nhỏ — tìm kiếm giấc mơ giữa những toà cao ốc vốn không thuộc về họ."
 },
 {
  "zh": "繁华",
  "py": "fánhuá",
  "pos": "Tính từ",
  "vn": "phồn hoa, sầm uất",
  "hv": "phồn hoa",
  "em": "🏙️",
  "explain": [
   "(Thành phố, phố xá) phồn vinh, náo nhiệt (繁荣热闹). Câu sách: 王府井是北京繁华的商业街 — Vương Phủ Tỉnh là phố thương mại sầm uất của Bắc Kinh.",
   "Chỉ dùng cho NƠI CHỐN (都市, 街道, 地段, 商业区). Phân biệt: 繁荣 = phồn vinh (kinh tế, văn hoá, đất nước: 经济繁荣); 繁忙 = bận rộn (công việc, giao thông); 繁多 = nhiều chủng loại (品种繁多). Bài tập 趁热打铁 二 câu 2 hỏi đúng bốn từ này."
  ],
  "usage": "繁华的 + 都市 / 街道 / 地段; 繁华地带; N + 的繁华. Hán Việt “phồn hoa” trùng nghĩa — dễ nhớ.",
  "collo": [
   "繁华的都市",
   "繁华地段",
   "繁华的商业街",
   "城市的繁华"
  ],
  "exList": [
   {
    "zh": "繁华的大都市有着先进的教育、发达的医疗、无数的机会……是多少农民工向往的“圣地”。",
    "vn": "Đô thị lớn phồn hoa có nền giáo dục tiên tiến, y tế phát triển, vô số cơ hội… là “thánh địa” mà biết bao người lao động nhập cư khao khát.",
    "py": "Fánhuá de dà dūshì yǒu zhe xiānjìn de jiàoyù, fādá de yīliáo, wúshù de jīhuì…… shì duōshao nóngmíngōng xiàngwǎng de “shèngdì”."
   },
   {
    "zh": "这家咖啡馆开在市中心最繁华的地段，房租自然而然也高得惊人。",
    "vn": "Quán cà phê này mở ở khu sầm uất nhất trung tâm thành phố, tiền thuê mặt bằng tất nhiên cũng cao đến giật mình. (Ôn 自然而然 — 顶石 Bài 2)",
    "py": "Zhè jiā kāfēiguǎn kāi zài shì zhōngxīn zuì fánhuá de dìduàn, fángzū zìrán'érrán yě gāo de jīngrén."
   },
   {
    "zh": "看惯了城市的繁华，他反倒更怀念老家那片安静的稻田。",
    "vn": "Nhìn quen cảnh phồn hoa phố thị, anh lại càng nhớ cánh đồng lúa yên tĩnh ở quê. (Ôn 反倒 — 顶石 Bài 1)",
    "py": "Kàn guàn le chéngshì de fánhuá, tā fǎndào gèng huáiniàn lǎojiā nà piàn ānjìng de dàotián."
   }
  ],
  "colloFull": [
   {
    "zh": "繁华的都市",
    "vn": "đô thị phồn hoa",
    "py": "Fánhuá de dūshì"
   },
   {
    "zh": "繁华地段",
    "vn": "khu đất sầm uất",
    "py": "Fánhuá dìduàn"
   },
   {
    "zh": "繁华的商业街",
    "vn": "phố thương mại sầm uất",
    "py": "Fánhuá de shāngyèjiē"
   },
   {
    "zh": "城市的繁华",
    "vn": "vẻ phồn hoa của thành phố",
    "py": "Chéngshì de fánhuá"
   },
   {
    "zh": "昔日的繁华",
    "vn": "vẻ phồn hoa ngày xưa",
    "py": "Xīrì de fánhuá"
   }
  ],
  "patterns": [
   {
    "s": "繁华的 + 都市 / 街道 / 地段",
    "m": "nơi chốn phồn hoa"
   },
   {
    "s": "N + 的繁华",
    "m": "vẻ phồn hoa của N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Phố cổ Hà Nội về đêm rất sầm uất, du khách nườm nượp.",
    "answer": "河内老街的夜晚非常繁华，游客络绎不绝。",
    "note": "繁华 tả nơi chốn; 络绎不绝 = nườm nượp.",
    "pair": "繁华",
    "answerPy": "Hénèi lǎojiē de yèwǎn fēicháng fánhuá, yóukè luòyì-bùjué."
   },
   {
    "promptLang": "vi",
    "prompt": "Kinh tế phồn vinh không có nghĩa là người dân nào cũng sống tốt.",
    "answer": "经济繁荣并不意味着每个老百姓都过得好。",
    "note": "Kinh tế dùng 繁荣, không dùng 繁华. Ôn 意味着 (顶石 Bài 3).",
    "pair": "繁荣 ≠ 繁华",
    "answerPy": "Jīngjì fánróng bìng bú yìwèizhe měi gè lǎobǎixìng dōu guò de hǎo."
   }
  ],
  "n": 5,
  "lesson": 1,
  "ex_zh": "繁华的大都市有着先进的教育、发达的医疗、无数的机会……是多少农民工向往的“圣地”。",
  "ex_py": "Fánhuá de dà dūshì yǒu zhe xiānjìn de jiàoyù, fādá de yīliáo, wúshù de jīhuì…… shì duōshao nóngmíngōng xiàngwǎng de “shèngdì”.",
  "ex_vn": "Đô thị lớn phồn hoa có nền giáo dục tiên tiến, y tế phát triển, vô số cơ hội… là “thánh địa” mà biết bao người lao động nhập cư khao khát."
 },
 {
  "zh": "变身",
  "py": "biànshēn",
  "pos": "Động từ",
  "vn": "hoá thân thành, biến thành",
  "hv": "biến thân",
  "em": "🦋",
  "explain": [
   "Thay đổi thân phận, vai trò (改变身份). Câu sách: 没人知道她下班后竟然变身电台主播 — chẳng ai biết tan làm cô ấy lại “hoá thân” thành phát thanh viên. Mang trực tiếp tân ngữ là thân phận mới: 变身 + N (cũng gặp 变身为 + N).",
   "Trong bài: 想通过自己的努力变身“城市人” — muốn nhờ nỗ lực của mình biến thành “người thành phố”. Từ mới, sắc thái báo chí, sinh động; văn trang trọng dùng 转变为, 成为."
  ],
  "usage": "变身 + thân phận mới (变身网红 / 变身老板); 从 A 变身 B; 华丽变身 (lột xác ngoạn mục). (từ mở rộng *)",
  "collo": [
   "变身城市人",
   "变身网红",
   "华丽变身",
   "变身为老板"
  ],
  "exList": [
   {
    "zh": "他们十几岁时就背井离乡，想通过自己的努力变身“城市人”。",
    "vn": "Mới mười mấy tuổi họ đã rời quê ra đi, muốn nhờ nỗ lực của bản thân mà trở thành “người thành phố”.",
    "py": "Tāmen shíjǐ suì shí jiù bèijǐng-líxiāng, xiǎng tōngguò zìjǐ de nǔlì biànshēn “chéngshì rén”."
   },
   {
    "zh": "这座废弃的老工厂经过改造，华丽变身为年轻人最爱的文创园区。",
    "vn": "Nhà máy cũ bỏ hoang này sau khi cải tạo đã “lột xác” ngoạn mục thành khu văn hoá sáng tạo mà giới trẻ yêu thích nhất.",
    "py": "Zhè zuò fèi qì de lǎo gōngchǎng jīngguò gǎizào, huálì biànshēn wéi niánqīngrén zuì ài de wénchuàng yuánqū."
   },
   {
    "zh": "他白天是公司职员，周末便变身街头歌手。",
    "vn": "Ban ngày anh ấy là nhân viên công ty, cuối tuần thì hoá thân thành ca sĩ đường phố.",
    "py": "Tā báitiān shì gōngsī zhíyuán, zhōumò biàn biànshēn jiētóu gēshǒu."
   }
  ],
  "colloFull": [
   {
    "zh": "变身城市人",
    "vn": "biến thành người thành phố",
    "py": "Biànshēn chéngshì rén"
   },
   {
    "zh": "变身网红",
    "vn": "hoá thân thành người nổi tiếng trên mạng",
    "py": "Biànshēn wǎnghóng"
   },
   {
    "zh": "华丽变身",
    "vn": "lột xác ngoạn mục",
    "py": "Huálì biànshēn"
   },
   {
    "zh": "变身为老板",
    "vn": "trở thành ông chủ",
    "py": "Biànshēn wéi lǎobǎn"
   },
   {
    "zh": "旧厂房变身博物馆",
    "vn": "xưởng cũ biến thành bảo tàng",
    "py": "Jiù chǎngfáng biànshēn bówùguǎn"
   }
  ],
  "patterns": [
   {
    "s": "变身 + thân phận / vai trò mới",
    "m": "biến thành …"
   },
   {
    "s": "从 A 变身 B",
    "m": "từ A biến thành B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cô giáo vùng núi này trở thành người nổi tiếng trên mạng, nhưng vẫn ở lại bản dạy học.",
    "answer": "这位山区老师变身网红，却依然留在村里教书。",
    "note": "变身 + N; 却依然 = vậy mà vẫn.",
    "pair": "变身",
    "answerPy": "Zhè wèi shānqū lǎoshī biànshēn wǎnghóng, què yīrán liú zài cūnli jiāoshū."
   },
   {
    "promptLang": "vi",
    "prompt": "Tốt nghiệp đại học, anh ấy về quê, từ một sinh viên biến thành ông chủ trang trại.",
    "answer": "大学毕业后，他回到家乡，从大学生变身农场老板。",
    "note": "从 A 变身 B.",
    "pair": "从……变身……",
    "answerPy": "Dàxué bìyè hòu, tā huídào jiāxiāng, cóng dàxuéshēng biànshēn nóngchǎng lǎobǎn."
   }
  ],
  "n": 6,
  "lesson": 1,
  "ex_zh": "他们十几岁时就背井离乡，想通过自己的努力变身“城市人”。",
  "ex_py": "Tāmen shíjǐ suì shí jiù bèijǐng-líxiāng, xiǎng tōngguò zìjǐ de nǔlì biànshēn “chéngshì rén”.",
  "ex_vn": "Mới mười mấy tuổi họ đã rời quê ra đi, muốn nhờ nỗ lực của bản thân mà trở thành “người thành phố”."
 },
 {
  "zh": "纵然",
  "py": "zòngrán",
  "pos": "Liên từ",
  "vn": "dù cho, cho dù",
  "hv": "tung nhiên",
  "em": "🌧️",
  "explain": [
   "Liên từ = 即使 (dù cho). Nêu một giả thiết NHƯỢNG BỘ (hoặc một sự thật được thừa nhận), vế sau dùng 也 / 都 / 还 để nói kết quả không thay đổi. Văn viết, trang trọng hơn 即使, 就算.",
   "Câu bài khoá: 纵然使出浑身解数……也难免感到诸多无奈与彷徨. Xem kỹ điểm ngữ pháp 2 「纵然……，也……». Đừng nhầm với 虽然 (sự thật đã xảy ra, vế sau là 但是)."
  ],
  "usage": "纵然 + giả thiết, (chủ ngữ) + 也 / 都 / 还 + kết quả. Đồng nghĩa: 即使 (trung tính), 就算 (khẩu ngữ), 哪怕.",
  "collo": [
   "纵然……也……",
   "纵然困难重重",
   "纵然失败",
   "纵然千辛万苦"
  ],
  "exList": [
   {
    "zh": "然而，当他们想要融入城市的时候，才发现作为一个外乡人，纵然使出浑身解数，在繁华都市的边缘，也难免感到诸多无奈与彷徨。",
    "vn": "Thế nhưng, khi muốn hoà nhập vào thành phố, họ mới nhận ra là một người nơi khác đến, dù có dốc hết bản lĩnh thì ở rìa đô thị phồn hoa vẫn khó tránh khỏi biết bao bất lực và chơi vơi.",
    "py": "Rán'ér, dāng tāmen xiǎng yào róngrù chéngshì de shíhou, cái fāxiàn zuòwéi yí gè wàixiāngrén, zòngrán shǐ chū húnshēn-xièshù, zài fánhuá dūshì de biānyuán, yě nánmiǎn gǎndào zhūduō wúnài yǔ pánghuáng."
   },
   {
    "zh": "纵然工作再忙，她每天也会抽出半个小时陪孩子看书。",
    "vn": "Dù công việc bận đến đâu, mỗi ngày cô ấy vẫn dành ra nửa tiếng đọc sách cùng con.",
    "py": "Zòngrán gōngzuò zài máng, tā měitiān yě huì chōuchū bàn gè xiǎoshí péi háizi kànshū."
   },
   {
    "zh": "纵然有了导航，在这座陌生的城市里他还是迷了路。",
    "vn": "Dù đã có định vị, ở thành phố xa lạ này anh ta vẫn bị lạc đường.",
    "py": "Zòngrán yǒu le dǎoháng, zài zhè zuò mòshēng de chéngshì lǐ tā háishi mí le lù."
   }
  ],
  "colloFull": [
   {
    "zh": "纵然……也……",
    "vn": "dù… cũng…",
    "py": "Zòngrán…… yě……"
   },
   {
    "zh": "纵然困难重重",
    "vn": "dù khó khăn chồng chất",
    "py": "Zòngrán kùnnan chóngchóng"
   },
   {
    "zh": "纵然失败",
    "vn": "dù có thất bại",
    "py": "Zòngrán shībài"
   },
   {
    "zh": "纵然千辛万苦",
    "vn": "dù muôn vàn gian khổ",
    "py": "Zòngrán qiānxīn-wànkǔ"
   },
   {
    "zh": "纵然再忙",
    "vn": "dù bận đến mấy",
    "py": "Zòngrán zài máng"
   }
  ],
  "patterns": [
   {
    "s": "纵然 + điều kiện，也 / 都 + kết quả",
    "m": "dù … cũng …"
   },
   {
    "s": "纵然 + 再 + Adj，也……",
    "m": "dù … đến đâu cũng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Dù bố mẹ phản đối, cô ấy cũng quyết ở lại thành phố lập nghiệp.",
    "answer": "纵然父母反对，她也决定留在城市打拼。",
    "note": "纵然……也……; 打拼 (từ mới).",
    "pair": "纵然……也……",
    "answerPy": "Zòngrán fùmǔ fǎnduì, tā yě juédìng liú zài chéngshì dǎpīn."
   },
   {
    "promptLang": "vi",
    "prompt": "Cho dù thất bại, khoảng thời gian cố gắng ấy cũng không uổng phí.",
    "answer": "纵然失败了，那段努力的时光也不会白费。",
    "note": "纵然 + sự việc giả định; 白费 = uổng công.",
    "pair": "纵然……也……",
    "answerPy": "Zòngrán shībài le, nà duàn nǔlì de shíguāng yě bú huì báifèi."
   }
  ],
  "n": 7,
  "lesson": 1,
  "ex_zh": "然而，当他们想要融入城市的时候，才发现作为一个外乡人，纵然使出浑身解数，在繁华都市的边缘，也难免感到诸多无奈与彷徨。",
  "ex_py": "Rán'ér, dāng tāmen xiǎng yào róngrù chéngshì de shíhou, cái fāxiàn zuòwéi yí gè wàixiāngrén, zòngrán shǐ chū húnshēn-xièshù, zài fánhuá dūshì de biānyuán, yě nánmiǎn gǎndào zhūduō wúnài yǔ pánghuáng.",
  "ex_vn": "Thế nhưng, khi muốn hoà nhập vào thành phố, họ mới nhận ra là một người nơi khác đến, dù có dốc hết bản lĩnh thì ở rìa đô thị phồn hoa vẫn khó tránh khỏi biết bao bất lực và chơi vơi."
 },
 {
  "zh": "诸多",
  "py": "zhūduō",
  "pos": "Tính từ",
  "vn": "nhiều, rất nhiều (văn viết)",
  "hv": "chư đa",
  "em": "📚",
  "explain": [
   "Rất nhiều, hàng loạt (许多). 诸 = các, mọi (như “chư vị”, “chư hầu”). Sách cho cụm: 诸多因素, 诸多问题, 诸多不便.",
   "Văn viết, đứng trực tiếp trước danh từ trừu tượng (không cần 的): 诸多困难 / 障碍 / 无奈. Không dùng cho người hay vật cụ thể đếm được (không nói *诸多苹果, *诸多学生 — dùng 许多, 很多) và không làm vị ngữ (không nói *问题很诸多)."
  ],
  "usage": "诸多 + danh từ trừu tượng (不便, 困难, 因素, 障碍, 疑问). Bài khoá: 诸多无奈与彷徨, 面临着诸多障碍.",
  "collo": [
   "诸多不便",
   "诸多因素",
   "诸多障碍",
   "诸多困难"
  ],
  "exList": [
   {
    "zh": "从现实角度看，要想在城里定居，新生代农民工在劳有所得、住有所居、病有所医等方面还面临着诸多障碍。",
    "vn": "Nhìn từ góc độ thực tế, muốn định cư ở thành phố, lao động nhập cư thế hệ mới vẫn còn đối mặt với nhiều trở ngại ở các mặt như làm có thu nhập, có chỗ ở, ốm có nơi chữa.",
    "py": "Cóng xiànshí jiǎodù kàn, yào xiǎng zài chéng lǐ dìngjū, xīnshēngdài nóngmíngōng zài láo yǒu suǒ dé, zhù yǒu suǒ jū, bìng yǒu suǒ yī děng fāngmiàn hái miànlín zhe zhūduō zhàng'ài."
   },
   {
    "zh": "施工期间给大家带来诸多不便，敬请谅解。",
    "vn": "Trong thời gian thi công đã gây ra nhiều bất tiện cho mọi người, kính mong thông cảm.",
    "py": "Shī gōng qījiān gěi dàjiā dàilái zhūduō bú biàn, jìng qǐng liàngjiě."
   },
   {
    "zh": "一家企业能否成功，取决于诸多因素，并非只靠运气。",
    "vn": "Một doanh nghiệp có thành công hay không phụ thuộc vào nhiều yếu tố, chứ không phải chỉ nhờ may mắn. (Ôn 并非 — 顶石 Bài 1)",
    "py": "Yì jiā qǐyè néng fǒu chénggōng, qǔjué yú zhūduō yīnsù, bìngfēi zhǐ kào yùnqi."
   }
  ],
  "colloFull": [
   {
    "zh": "诸多不便",
    "vn": "nhiều điều bất tiện",
    "py": "Zhūduō bú biàn"
   },
   {
    "zh": "诸多因素",
    "vn": "nhiều yếu tố",
    "py": "Zhūduō yīnsù"
   },
   {
    "zh": "诸多障碍",
    "vn": "nhiều trở ngại",
    "py": "Zhūduō zhàng'ài"
   },
   {
    "zh": "诸多困难",
    "vn": "vô vàn khó khăn",
    "py": "Zhūduō kùnnan"
   },
   {
    "zh": "诸多疑问",
    "vn": "nhiều nghi vấn",
    "py": "Zhūduō yíwèn"
   }
  ],
  "patterns": [
   {
    "s": "诸多 + N trừu tượng",
    "m": "nhiều …"
   },
   {
    "s": "面临 / 存在 / 带来 + 诸多 + N",
    "m": "đối mặt / tồn tại / gây ra nhiều …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người già sống một mình gặp nhiều bất tiện trong sinh hoạt.",
    "answer": "独居老人在生活上有诸多不便。",
    "note": "诸多不便 — cụm sách cho.",
    "pair": "诸多不便",
    "answerPy": "Dújū lǎorén zài shēnghuó shàng yǒu zhūduō bú biàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Dự án này còn nhiều vấn đề, chúng ta cứ họp bàn lại một lần nữa xem.",
    "answer": "这个项目还存在诸多问题，我们不妨再开会讨论一次。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨",
    "answerPy": "Zhège xiàngmù hái cúnzài zhūduō wèntí, wǒmen bùfáng zài kāihuì tǎolùn yí cì."
   }
  ],
  "n": 8,
  "lesson": 1,
  "ex_zh": "从现实角度看，要想在城里定居，新生代农民工在劳有所得、住有所居、病有所医等方面还面临着诸多障碍。",
  "ex_py": "Cóng xiànshí jiǎodù kàn, yào xiǎng zài chéng lǐ dìngjū, xīnshēngdài nóngmíngōng zài láo yǒu suǒ dé, zhù yǒu suǒ jū, bìng yǒu suǒ yī děng fāngmiàn hái miànlín zhe zhūduō zhàng'ài.",
  "ex_vn": "Nhìn từ góc độ thực tế, muốn định cư ở thành phố, lao động nhập cư thế hệ mới vẫn còn đối mặt với nhiều trở ngại ở các mặt như làm có thu nhập, có chỗ ở, ốm có nơi chữa."
 },
 {
  "zh": "彷徨",
  "py": "pánghuáng",
  "pos": "Động từ",
  "vn": "chơi vơi, lưỡng lự, không biết đi đường nào",
  "hv": "bàng hoàng",
  "em": "🌀",
  "explain": [
   "Do dự không quyết, không biết phải làm sao (犹疑不决；不知所措); sách cho cụm 彷徨失措. Nghĩa gốc là đi tới đi lui không biết hướng nào → nghĩa bóng: phân vân, mất phương hướng trong cuộc đời.",
   "BẪY HÁN VIỆT: “bàng hoàng” tiếng Việt là sững sờ, choáng váng vì sốc (tiếng Trung là 震惊, 惊呆). 彷徨 KHÔNG có nghĩa đó, mà là “lưỡng lự, chơi vơi”. Trong bài: 诸多无奈与彷徨 — biết bao bất lực và chơi vơi. Hay đi cùng 徘徊, 迷茫, 困惑. Văn viết, giàu chất văn chương (Lỗ Tấn có tập truyện 《彷徨》)."
  ],
  "usage": "感到彷徨 / 彷徨失措 / 彷徨不定 / 内心的彷徨; thường làm tân ngữ của 感到 hoặc dùng như danh từ. (từ mở rộng *)",
  "collo": [
   "感到彷徨",
   "彷徨失措",
   "彷徨不定",
   "内心的彷徨"
  ],
  "exList": [
   {
    "zh": "然而，当他们想要融入城市的时候，才发现作为一个外乡人，纵然使出浑身解数，在繁华都市的边缘，也难免感到诸多无奈与彷徨。",
    "vn": "Thế nhưng, khi muốn hoà nhập vào thành phố, họ mới nhận ra là một người nơi khác đến, dù có dốc hết bản lĩnh thì ở rìa đô thị phồn hoa vẫn khó tránh khỏi biết bao bất lực và chơi vơi.",
    "py": "Rán'ér, dāng tāmen xiǎng yào róngrù chéngshì de shíhou, cái fāxiàn zuòwéi yí gè wàixiāngrén, zòngrán shǐ chū húnshēn-xièshù, zài fánhuá dūshì de biānyuán, yě nánmiǎn gǎndào zhūduō wúnài yǔ pánghuáng."
   },
   {
    "zh": "毕业前夕，很多学生对未来感到彷徨，不知该考研还是工作。",
    "vn": "Trước thềm tốt nghiệp, nhiều sinh viên thấy chơi vơi về tương lai, không biết nên thi cao học hay đi làm.",
    "py": "Bìyè qiánxī, hěn duō xuésheng duì wèilái gǎndào pánghuáng, bù zhī gāi kǎo yán háishi gōngzuò."
   },
   {
    "zh": "面对突如其来的变故，她一时彷徨失措，不知道该向谁求助。",
    "vn": "Trước biến cố bất ngờ, cô nhất thời hoang mang không biết làm sao, không biết nên cầu cứu ai.",
    "py": "Miànduì tūrú-qílái de biàngù, tā yìshí pánghuáng shīcuò, bù zhīdao gāi xiàng shuí qiúzhù."
   }
  ],
  "colloFull": [
   {
    "zh": "感到彷徨",
    "vn": "cảm thấy chơi vơi",
    "py": "Gǎndào pánghuáng"
   },
   {
    "zh": "彷徨失措",
    "vn": "hoang mang không biết làm sao",
    "py": "Pánghuáng shīcuò"
   },
   {
    "zh": "彷徨不定",
    "vn": "lưỡng lự không quyết",
    "py": "Pánghuáng bú dìng"
   },
   {
    "zh": "内心的彷徨",
    "vn": "nỗi chơi vơi trong lòng",
    "py": "Nèixīn de pánghuáng"
   },
   {
    "zh": "在十字路口彷徨",
    "vn": "phân vân ở ngã tư đường",
    "py": "Zài shízì lùkǒu pánghuáng"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 感到彷徨",
    "m": "cảm thấy chơi vơi về …"
   },
   {
    "s": "彷徨 + 失措 / 不定",
    "m": "hoang mang / lưỡng lự"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đứng trước ngã rẽ cuộc đời, ai cũng từng phân vân.",
    "answer": "站在人生的十字路口，谁都曾经彷徨过。",
    "note": "彷徨 + 过; 人生的十字路口 = ngã rẽ cuộc đời.",
    "pair": "彷徨",
    "answerPy": "Zhàn zài rénshēng de shízì lùkǒu, shuí dōu céngjīng pánghuáng guò."
   },
   {
    "promptLang": "vi",
    "prompt": "Nghe tin công ty phá sản, anh ấy bàng hoàng.",
    "answer": "听到公司破产的消息，他惊呆了。",
    "note": "“Bàng hoàng” kiểu Việt = 惊呆 / 震惊, KHÔNG dùng 彷徨.",
    "pair": "惊呆 ≠ 彷徨",
    "answerPy": "Tīngdào gōngsī pòchǎn de xiāoxi, tā jīngdāi le."
   }
  ],
  "n": 9,
  "lesson": 1,
  "ex_zh": "然而，当他们想要融入城市的时候，才发现作为一个外乡人，纵然使出浑身解数，在繁华都市的边缘，也难免感到诸多无奈与彷徨。",
  "ex_py": "Rán'ér, dāng tāmen xiǎng yào róngrù chéngshì de shíhou, cái fāxiàn zuòwéi yí gè wàixiāngrén, zòngrán shǐ chū húnshēn-xièshù, zài fánhuá dūshì de biānyuán, yě nánmiǎn gǎndào zhūduō wúnài yǔ pánghuáng.",
  "ex_vn": "Thế nhưng, khi muốn hoà nhập vào thành phố, họ mới nhận ra là một người nơi khác đến, dù có dốc hết bản lĩnh thì ở rìa đô thị phồn hoa vẫn khó tránh khỏi biết bao bất lực và chơi vơi."
 },
 {
  "zh": "徘徊",
  "py": "páihuái",
  "pos": "Động từ",
  "vn": "đi đi lại lại; chần chừ; dao động quanh",
  "hv": "bồi hồi",
  "em": "🚶",
  "explain": [
   "Hai nghĩa theo sách: ① đi tới đi lui ở một chỗ (在一个地方来回走动): 他一个人在小路上徘徊了很久; ② nghĩa bóng: do dự, chần chừ (比喻犹豫不决). Báo chí còn dùng nghĩa ③: con số dao động quanh một mức (价格在……左右徘徊).",
   "BẪY HÁN VIỆT: “bồi hồi” tiếng Việt = xao xuyến, xúc động (tiếng Trung là 激动, 心潮起伏). 徘徊 không có nghĩa xúc động. Trong bài: 不少人都在徘徊、困惑和迷茫 — nhiều người đang chần chừ, băn khoăn và mông lung."
  ],
  "usage": "在 + nơi chốn + 徘徊; 徘徊在 A 和 B 之间; 在……左右徘徊 (dao động quanh); nhận bổ ngữ thời lượng: 徘徊了很久.",
  "collo": [
   "来回徘徊",
   "徘徊不前",
   "在门口徘徊",
   "徘徊不定"
  ],
  "exList": [
   {
    "zh": "望尘莫及的房价、高昂的生活成本，没有稳定的工作也没有社会保障，自己买不起城里的房、孩子上不了城里的学校……不少人都在徘徊、困惑和迷茫。",
    "vn": "Giá nhà ngoài tầm với, chi phí sinh hoạt đắt đỏ, không có việc làm ổn định cũng chẳng có an sinh xã hội, bản thân không mua nổi nhà trong thành phố, con cái không vào được trường thành phố… không ít người đang chần chừ, băn khoăn và mông lung.",
    "py": "Wàngchén-mòjí de fángjià, gāo'áng de shēnghuó chéngběn, méiyǒu wěndìng de gōngzuò yě méiyǒu shèhuì bǎozhàng, zìjǐ mǎi bu qǐ chéng lǐ de fáng, háizi shàng bu le chéng lǐ de xuéxiào…… bùshǎo rén dōu zài páihuái, kùnhuò hé mímáng."
   },
   {
    "zh": "他在办公室门口徘徊了半天，最终还是没敢敲门。",
    "vn": "Anh ta đi đi lại lại trước cửa văn phòng mãi, cuối cùng vẫn không dám gõ cửa.",
    "py": "Tā zài bàngōngshì ménkǒu páihuái le bàntiān, zuìzhōng háishi méi gǎn qiāo mén."
   },
   {
    "zh": "近几个月，这只股票的价格一直在十元左右徘徊。",
    "vn": "Mấy tháng gần đây, giá cổ phiếu này cứ dao động quanh mức mười tệ.",
    "py": "Jìn jǐ gè yuè, zhè zhī gǔpiào de jiàgé yìzhí zài shí yuán zuǒyòu páihuái."
   }
  ],
  "colloFull": [
   {
    "zh": "来回徘徊",
    "vn": "đi tới đi lui",
    "py": "Láihuí páihuái"
   },
   {
    "zh": "徘徊不前",
    "vn": "giậm chân tại chỗ",
    "py": "Páihuái bù qián"
   },
   {
    "zh": "在门口徘徊",
    "vn": "lảng vảng trước cửa",
    "py": "Zài ménkǒu páihuái"
   },
   {
    "zh": "徘徊不定",
    "vn": "chần chừ không quyết",
    "py": "Páihuái bú dìng"
   },
   {
    "zh": "在3%左右徘徊",
    "vn": "dao động quanh mức 3%",
    "py": "Zài 3% zuǒyòu páihuái"
   }
  ],
  "patterns": [
   {
    "s": "在 + nơi chốn + 徘徊",
    "m": "đi tới đi lui ở …"
   },
   {
    "s": "在 + mức + 左右 / 之间 + 徘徊",
    "m": "dao động quanh …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhận được thư mời của hai công ty, cô ấy cứ chần chừ mãi không quyết được.",
    "answer": "收到两家公司的录用通知，她一直徘徊不定，拿不定主意。",
    "note": "徘徊 nghĩa bóng: lưỡng lự; 拿不定主意 = không quyết được.",
    "pair": "徘徊不定",
    "answerPy": "Shōudào liǎng jiā gōngsī de lùyòng tōngzhī, tā yìzhí páihuái bú dìng, ná bu dìng zhǔyi."
   },
   {
    "promptLang": "vi",
    "prompt": "Đọc lại lá thư của mẹ, lòng tôi bồi hồi xúc động.",
    "answer": "重读妈妈的信，我心里非常激动。",
    "note": "“Bồi hồi” kiểu Việt = 激动 / 心潮起伏, không dùng 徘徊.",
    "pair": "激动 ≠ 徘徊",
    "answerPy": "Chóngdú māma de xìn, wǒ xīnli fēicháng jīdòng."
   }
  ],
  "n": 10,
  "lesson": 1,
  "ex_zh": "望尘莫及的房价、高昂的生活成本，没有稳定的工作也没有社会保障，自己买不起城里的房、孩子上不了城里的学校……不少人都在徘徊、困惑和迷茫。",
  "ex_py": "Wàngchén-mòjí de fángjià, gāo'áng de shēnghuó chéngběn, méiyǒu wěndìng de gōngzuò yě méiyǒu shèhuì bǎozhàng, zìjǐ mǎi bu qǐ chéng lǐ de fáng, háizi shàng bu le chéng lǐ de xuéxiào…… bùshǎo rén dōu zài páihuái, kùnhuò hé mímáng.",
  "ex_vn": "Giá nhà ngoài tầm với, chi phí sinh hoạt đắt đỏ, không có việc làm ổn định cũng chẳng có an sinh xã hội, bản thân không mua nổi nhà trong thành phố, con cái không vào được trường thành phố… không ít người đang chần chừ, băn khoăn và mông lung."
 },
 {
  "zh": "困惑",
  "py": "kùnhuò",
  "pos": "Tính từ",
  "vn": "băn khoăn, bối rối",
  "hv": "khốn hoặc",
  "em": "❓",
  "explain": [
   "Cảm thấy khó hiểu, khó xử, không biết nên làm thế nào (感到疑难，不知道该怎么办). 惑 = mê hoặc, không rõ (như 疑惑, 迷惑).",
   "Ngoài làm tính từ (很困惑, 感到困惑, 一脸困惑), 困惑 còn dùng như danh từ (心中的困惑, 解答困惑) và động từ (这个问题困惑了我很久). Gần nghĩa: 迷惑 (bị làm cho mê muội, bị lừa), 疑惑 (nghi ngờ, chưa tin)."
  ],
  "usage": "感到困惑 / 让人困惑 / 一脸困惑 / 解答心中的困惑.",
  "collo": [
   "感到困惑",
   "一脸困惑",
   "困惑不解",
   "心中的困惑"
  ],
  "exList": [
   {
    "zh": "望尘莫及的房价、高昂的生活成本，没有稳定的工作也没有社会保障，自己买不起城里的房、孩子上不了城里的学校……不少人都在徘徊、困惑和迷茫。",
    "vn": "Giá nhà ngoài tầm với, chi phí sinh hoạt đắt đỏ, không có việc làm ổn định cũng chẳng có an sinh xã hội, bản thân không mua nổi nhà trong thành phố, con cái không vào được trường thành phố… không ít người đang chần chừ, băn khoăn và mông lung.",
    "py": "Wàngchén-mòjí de fángjià, gāo'áng de shēnghuó chéngběn, méiyǒu wěndìng de gōngzuò yě méiyǒu shèhuì bǎozhàng, zìjǐ mǎi bu qǐ chéng lǐ de fáng, háizi shàng bu le chéng lǐ de xuéxiào…… bùshǎo rén dōu zài páihuái, kùnhuò hé mímáng."
   },
   {
    "zh": "老师讲完以后，同学们还是一脸困惑，显然没听明白。",
    "vn": "Cô giảng xong, cả lớp vẫn vẻ mặt bối rối, rõ ràng là chưa hiểu.",
    "py": "Lǎoshī jiǎngwán yǐhòu, tóngxuémen háishi yì liǎn kùnhuò, xiǎnrán méi tīng míngbai."
   },
   {
    "zh": "孩子明明很努力，成绩却一直上不去，这让父母很困惑。",
    "vn": "Con rõ ràng rất cố gắng mà điểm mãi không lên, điều này khiến bố mẹ rất băn khoăn.",
    "py": "Háizi míngmíng hěn nǔlì, chéngjì què yìzhí shàng bu qù, zhè ràng fùmǔ hěn kùnhuò."
   }
  ],
  "colloFull": [
   {
    "zh": "感到困惑",
    "vn": "cảm thấy băn khoăn",
    "py": "Gǎndào kùnhuò"
   },
   {
    "zh": "一脸困惑",
    "vn": "vẻ mặt bối rối",
    "py": "Yì liǎn kùnhuò"
   },
   {
    "zh": "困惑不解",
    "vn": "băn khoăn không hiểu",
    "py": "Kùnhuò bù jiě"
   },
   {
    "zh": "心中的困惑",
    "vn": "nỗi băn khoăn trong lòng",
    "py": "Xīnzhōng de kùnhuò"
   },
   {
    "zh": "解答困惑",
    "vn": "giải đáp thắc mắc",
    "py": "Jiědá kùnhuò"
   }
  ],
  "patterns": [
   {
    "s": "让 / 令 + 人 + 困惑",
    "m": "khiến người ta băn khoăn"
   },
   {
    "s": "对 + N + 感到困惑",
    "m": "băn khoăn về …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Rất nhiều người trẻ băn khoăn chuyện “ở lại thành phố lớn hay về quê”.",
    "answer": "很多年轻人对“留在大城市还是回老家”感到困惑。",
    "note": "对……感到困惑.",
    "pair": "对……感到困惑",
    "answerPy": "Hěn duō niánqīngrén duì “liú zài dà chéngshì háishi huí lǎojiā” gǎndào kùnhuò."
   },
   {
    "promptLang": "vi",
    "prompt": "Cuốn sách này đã giải đáp nhiều thắc mắc trong lòng tôi.",
    "answer": "这本书解答了我心中的许多困惑。",
    "note": "困惑 dùng như danh từ.",
    "pair": "解答困惑",
    "answerPy": "Zhè běn shū jiědá le wǒ xīnzhōng de xǔduō kùnhuò."
   }
  ],
  "n": 11,
  "lesson": 1,
  "ex_zh": "望尘莫及的房价、高昂的生活成本，没有稳定的工作也没有社会保障，自己买不起城里的房、孩子上不了城里的学校……不少人都在徘徊、困惑和迷茫。",
  "ex_py": "Wàngchén-mòjí de fángjià, gāo'áng de shēnghuó chéngběn, méiyǒu wěndìng de gōngzuò yě méiyǒu shèhuì bǎozhàng, zìjǐ mǎi bu qǐ chéng lǐ de fáng, háizi shàng bu le chéng lǐ de xuéxiào…… bùshǎo rén dōu zài páihuái, kùnhuò hé mímáng.",
  "ex_vn": "Giá nhà ngoài tầm với, chi phí sinh hoạt đắt đỏ, không có việc làm ổn định cũng chẳng có an sinh xã hội, bản thân không mua nổi nhà trong thành phố, con cái không vào được trường thành phố… không ít người đang chần chừ, băn khoăn và mông lung."
 },
 {
  "zh": "迷茫",
  "py": "mímáng",
  "pos": "Tính từ",
  "vn": "mông lung, mất phương hướng",
  "hv": "mê mang",
  "em": "🌫️",
  "explain": [
   "Tả trạng thái trong cuộc sống, công việc không biết nên chọn thế nào, không có phương hướng (形容生活或者工作不知道该如何选择，没有方向感). Sách cho cụm: 一片迷茫, 迷茫的表情, 迷茫的眼神.",
   "Phân biệt bộ ba trong bài: 徘徊 (chần chừ, giậm chân tại chỗ) — 困惑 (băn khoăn vì không hiểu, không biết xử lý) — 迷茫 (mất phương hướng, không thấy đường đi). Tiếng Việt hay dịch: “mông lung”, “lạc lối”, “mù mịt”."
  ],
  "usage": "感到迷茫 / 一片迷茫 / 迷茫的眼神 / 对未来很迷茫 / 走出迷茫. (từ mở rộng *)",
  "collo": [
   "一片迷茫",
   "迷茫的眼神",
   "对未来感到迷茫",
   "走出迷茫"
  ],
  "exList": [
   {
    "zh": "望尘莫及的房价、高昂的生活成本，没有稳定的工作也没有社会保障，自己买不起城里的房、孩子上不了城里的学校……不少人都在徘徊、困惑和迷茫。",
    "vn": "Giá nhà ngoài tầm với, chi phí sinh hoạt đắt đỏ, không có việc làm ổn định cũng chẳng có an sinh xã hội, bản thân không mua nổi nhà trong thành phố, con cái không vào được trường thành phố… không ít người đang chần chừ, băn khoăn và mông lung.",
    "py": "Wàngchén-mòjí de fángjià, gāo'áng de shēnghuó chéngběn, méiyǒu wěndìng de gōngzuò yě méiyǒu shèhuì bǎozhàng, zìjǐ mǎi bu qǐ chéng lǐ de fáng, háizi shàng bu le chéng lǐ de xuéxiào…… bùshǎo rén dōu zài páihuái, kùnhuò hé mímáng."
   },
   {
    "zh": "刚到国外的那半年，我每天都很迷茫，不知道自己为什么要来。",
    "vn": "Nửa năm đầu mới sang nước ngoài, ngày nào tôi cũng thấy mông lung, không biết mình sang đây để làm gì.",
    "py": "Gāng dào guówài de nà bàn nián, wǒ měitiān dōu hěn mímáng, bù zhīdao zìjǐ wèishénme yào lái."
   },
   {
    "zh": "看着他迷茫的眼神，老师决定找他好好谈一谈。",
    "vn": "Nhìn ánh mắt mông lung của cậu ấy, thầy quyết định tìm cậu nói chuyện một phen.",
    "py": "Kànzhe tā mímáng de yǎnshén, lǎoshī juédìng zhǎo tā hǎohāo tán yi tán."
   }
  ],
  "colloFull": [
   {
    "zh": "一片迷茫",
    "vn": "mù mịt một vùng",
    "py": "Yí piàn mímáng"
   },
   {
    "zh": "迷茫的眼神",
    "vn": "ánh mắt mông lung",
    "py": "Mímáng de yǎnshén"
   },
   {
    "zh": "对未来感到迷茫",
    "vn": "thấy mông lung về tương lai",
    "py": "Duì wèilái gǎndào mímáng"
   },
   {
    "zh": "走出迷茫",
    "vn": "thoát khỏi sự mất phương hướng",
    "py": "Zǒuchū mímáng"
   },
   {
    "zh": "迷茫期",
    "vn": "giai đoạn mất phương hướng",
    "py": "Mímáng qī"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 感到迷茫",
    "m": "mông lung về …"
   },
   {
    "s": "迷茫的 + 眼神 / 表情",
    "m": "ánh mắt / vẻ mặt mông lung"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Học xong ba năm đại học, cậu ấy càng thấy mông lung về tương lai.",
    "answer": "读了三年大学，他对未来越发迷茫了。",
    "note": "Ôn 越发 (顶石 Bài 2).",
    "pair": "越发迷茫",
    "answerPy": "Dú le sān nián dàxué, tā duì wèilái yuèfā mímáng le."
   },
   {
    "promptLang": "vi",
    "prompt": "Ai cũng có lúc mất phương hướng, điều quan trọng là phải bước ra khỏi nó.",
    "answer": "谁都有迷茫的时候，关键是要走出迷茫。",
    "note": "走出迷茫 — cụm hay dùng.",
    "pair": "走出迷茫",
    "answerPy": "Shuí dōu yǒu mímáng de shíhou, guānjiàn shì yào zǒuchū mímáng."
   }
  ],
  "n": 12,
  "lesson": 1,
  "ex_zh": "望尘莫及的房价、高昂的生活成本，没有稳定的工作也没有社会保障，自己买不起城里的房、孩子上不了城里的学校……不少人都在徘徊、困惑和迷茫。",
  "ex_py": "Wàngchén-mòjí de fángjià, gāo'áng de shēnghuó chéngběn, méiyǒu wěndìng de gōngzuò yě méiyǒu shèhuì bǎozhàng, zìjǐ mǎi bu qǐ chéng lǐ de fáng, háizi shàng bu le chéng lǐ de xuéxiào…… bùshǎo rén dōu zài páihuái, kùnhuò hé mímáng.",
  "ex_vn": "Giá nhà ngoài tầm với, chi phí sinh hoạt đắt đỏ, không có việc làm ổn định cũng chẳng có an sinh xã hội, bản thân không mua nổi nhà trong thành phố, con cái không vào được trường thành phố… không ít người đang chần chừ, băn khoăn và mông lung."
 },
 {
  "zh": "残留",
  "py": "cánliú",
  "pos": "Động từ",
  "vn": "sót lại, còn lưu lại",
  "hv": "tàn lưu",
  "em": "🍂",
  "explain": [
   "Phần thừa còn sót lại; còn đọng lại (指剩余下来；留下). Câu sách: 桃花凋谢了，枝头残留着几片花瓣 — hoa đào đã tàn, trên cành còn sót lại mấy cánh hoa.",
   "Dùng cho cả vật cụ thể (农药残留 = dư lượng thuốc trừ sâu, 残留物) lẫn thứ trừu tượng (心里残留的理想, 残留的记忆). Trong bài: 为了心里残留的那份理想与希望 — vì chút lý tưởng và hy vọng còn sót lại trong lòng. Sắc thái: chỉ còn một ít, sắp hết."
  ],
  "usage": "（nơi）+ 残留着 + N; 残留的 + N; N + 残留 (农药残留). Không dùng cho người.",
  "collo": [
   "农药残留",
   "残留的记忆",
   "残留物",
   "残留着香味"
  ],
  "exList": [
   {
    "zh": "要不回家算了？可为了心里残留的那份理想与希望，或仅仅是为了面子，多数人还在坚持着。",
    "vn": "Hay là về quê cho xong? Nhưng vì chút lý tưởng và hy vọng còn sót lại trong lòng, hoặc chỉ đơn giản là vì sĩ diện, phần lớn vẫn đang cố bám trụ.",
    "py": "Yàobu huíjiā suànle? Kě wèile xīnli cánliú de nà fèn lǐxiǎng yǔ xīwàng, huò jǐnjǐn shì wèile miànzi, duōshù rén hái zài jiānchí zhe."
   },
   {
    "zh": "水果买回来以后最好用清水多泡一会儿，以免有农药残留。",
    "vn": "Trái cây mua về tốt nhất nên ngâm nước sạch lâu một chút để tránh còn dư lượng thuốc trừ sâu.",
    "py": "Shuǐguǒ mǎi huílai yǐhòu zuìhǎo yòng qīng shuǐ duō pào yíhuìr, yǐmiǎn yǒu nóngyào cánliú."
   },
   {
    "zh": "客人走了很久，房间里还残留着淡淡的香水味。",
    "vn": "Khách đi lâu rồi mà trong phòng vẫn còn vương mùi nước hoa thoang thoảng.",
    "py": "Kèrén zǒu le hěn jiǔ, fángjiān lǐ hái cánliú zhe dàndan de xiāngshuǐ wèi."
   }
  ],
  "colloFull": [
   {
    "zh": "农药残留",
    "vn": "dư lượng thuốc trừ sâu",
    "py": "Nóngyào cánliú"
   },
   {
    "zh": "残留的记忆",
    "vn": "ký ức còn sót lại",
    "py": "Cánliú de jìyì"
   },
   {
    "zh": "残留物",
    "vn": "chất còn sót lại",
    "py": "Cánliúwù"
   },
   {
    "zh": "残留着香味",
    "vn": "còn vương mùi thơm",
    "py": "Cánliú zhe xiāngwèi"
   },
   {
    "zh": "心里残留的希望",
    "vn": "chút hy vọng còn sót trong lòng",
    "py": "Xīnli cánliú de xīwàng"
   }
  ],
  "patterns": [
   {
    "s": "（nơi chốn）+ 残留着 + N",
    "m": "… còn sót lại …"
   },
   {
    "s": "残留的 + N",
    "m": "… còn sót lại"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Dù đã chuyển nhà nhiều năm, trong lòng anh ấy vẫn còn sót lại một chút lưu luyến với ngôi nhà cũ.",
    "answer": "虽然搬家多年了，他心里还残留着一丝对老房子的留恋。",
    "note": "残留着 + 一丝 + N (một chút).",
    "pair": "残留着",
    "answerPy": "Suīrán bānjiā duō nián le, tā xīnli hái cánliú zhe yìsī duì lǎo fángzi de liú liàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Lô rau này có dư lượng thuốc trừ sâu vượt chuẩn, không được bán ra thị trường.",
    "answer": "这批蔬菜农药残留超标，不能上市销售。",
    "note": "农药残留超标 — cụm báo chí hay gặp.",
    "pair": "农药残留",
    "answerPy": "Zhè pī shūcài nóngyào cánliú chāobiāo, bù néng shàngshì xiāoshòu."
   }
  ],
  "n": 13,
  "lesson": 1,
  "ex_zh": "要不回家算了？可为了心里残留的那份理想与希望，或仅仅是为了面子，多数人还在坚持着。",
  "ex_py": "Yàobu huíjiā suànle? Kě wèile xīnli cánliú de nà fèn lǐxiǎng yǔ xīwàng, huò jǐnjǐn shì wèile miànzi, duōshù rén hái zài jiānchí zhe.",
  "ex_vn": "Hay là về quê cho xong? Nhưng vì chút lý tưởng và hy vọng còn sót lại trong lòng, hoặc chỉ đơn giản là vì sĩ diện, phần lớn vẫn đang cố bám trụ."
 },
 {
  "zh": "固然",
  "py": "gùrán",
  "pos": "Liên từ",
  "vn": "quả là…, tuy… (thừa nhận rồi chuyển ý)",
  "hv": "cố nhiên",
  "em": "⚖️",
  "explain": [
   "Liên từ, thừa nhận một sự thật rồi dẫn sang ý chuyển ngoặt ở vế sau (表示承认某个事实，引起下文转折): A 固然……，但是 / 可是 / 却……. Xem điểm ngữ pháp 3.",
   "BẪY HÁN VIỆT: “cố nhiên” tiếng Việt = đương nhiên, dĩ nhiên (tiếng Trung là 当然). 固然 chủ yếu để THỪA NHẬN rồi chuẩn bị nói “nhưng”: 理想固然很丰满，可现实却很骨感. Ngoài ra: thừa nhận A, cũng không phủ nhận B (A 固然好，B 也不错)."
  ],
  "usage": "Chủ ngữ + 固然 + vị ngữ，但（是）/ 可（是）/ 却 + ý chuyển; 固然 thường đứng SAU chủ ngữ.",
  "collo": [
   "固然……但是……",
   "固然重要",
   "固然不错",
   "固然……也……"
  ],
  "exList": [
   {
    "zh": "理想固然很丰满，可现实却很骨感……",
    "vn": "Lý tưởng thì quả là “đầy đặn”, nhưng hiện thực lại “gầy guộc” quá…",
    "py": "Lǐxiǎng gùrán hěn fēngmǎn, kě xiànshí què hěn gǔgǎn……"
   },
   {
    "zh": "成绩固然重要，可身体健康才是一切的基础。",
    "vn": "Điểm số quả là quan trọng, nhưng sức khoẻ mới là nền tảng của mọi thứ.",
    "py": "Chéngjì gùrán zhòngyào, kě shēntǐ jiànkāng cái shì yíqiè de jīchǔ."
   },
   {
    "zh": "坐飞机固然快，坐高铁也不错，还能欣赏沿途的风景。",
    "vn": "Đi máy bay thì nhanh thật, đi tàu cao tốc cũng không tệ, lại còn ngắm được cảnh dọc đường.",
    "py": "Zuò fēijī gùrán kuài, zuò gāotiě yě búcuò, hái néng xīnshǎng yántú de fēngjǐng."
   }
  ],
  "colloFull": [
   {
    "zh": "固然……但是……",
    "vn": "quả là… nhưng…",
    "py": "Gùrán…… dànshì……"
   },
   {
    "zh": "固然重要",
    "vn": "quả là quan trọng",
    "py": "Gùrán zhòngyào"
   },
   {
    "zh": "固然不错",
    "vn": "quả là không tệ",
    "py": "Gùrán búcuò"
   },
   {
    "zh": "固然……也……",
    "vn": "… thì tốt, … cũng được",
    "py": "Gùrán…… yě……"
   },
   {
    "zh": "固然有道理",
    "vn": "cũng có lý",
    "py": "Gùrán yǒu dàolǐ"
   }
  ],
  "patterns": [
   {
    "s": "A 固然 + Adj / V，但 / 可 + B",
    "m": "A quả là …, nhưng B …"
   },
   {
    "s": "A 固然……，B 也……",
    "m": "A thì …, B cũng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Kiếm tiền quả là quan trọng, nhưng không thể vì thế mà bỏ bê gia đình.",
    "answer": "赚钱固然重要，但不能因此忽视家庭。",
    "note": "固然……但…….",
    "pair": "固然……但……",
    "answerPy": "Zhuànqián gùrán zhòngyào, dàn bù néng yīncǐ hūshì jiātíng."
   },
   {
    "promptLang": "vi",
    "prompt": "Ý kiến của anh cũng có lý, nhưng ngân sách công ty có hạn.",
    "answer": "你的意见固然有道理，可公司的预算有限。",
    "note": "固然有道理，可…….",
    "pair": "固然……可……",
    "answerPy": "Nǐ de yìjiàn gùrán yǒu dàolǐ, kě gōngsī de yùsuàn yǒuxiàn."
   }
  ],
  "n": 14,
  "lesson": 1,
  "ex_zh": "理想固然很丰满，可现实却很骨感……",
  "ex_py": "Lǐxiǎng gùrán hěn fēngmǎn, kě xiànshí què hěn gǔgǎn……",
  "ex_vn": "Lý tưởng thì quả là “đầy đặn”, nhưng hiện thực lại “gầy guộc” quá…"
 },
 {
  "zh": "丰满",
  "py": "fēngmǎn",
  "pos": "Tính từ",
  "vn": "đầy đặn, đẫy đà; (bóng) đẹp đẽ, đầy đủ",
  "hv": "phong mãn",
  "em": "🍑",
  "explain": [
   "(Cơ thể hoặc một phần cơ thể) mập vừa phải, cân đối, ưa nhìn (胖得匀称好看): 身材丰满. Cũng dùng cho vật đầy đặn: 羽毛丰满 (lông cánh đã đủ — ý nói đã trưởng thành, tự lập được), 人物形象丰满 (nhân vật được xây dựng đầy đặn).",
   "Trong bài là câu nói mạng nổi tiếng (注释 3): 理想很丰满，现实很骨感 — lý tưởng thì “đầy đặn” (đẹp đẽ, nhiều mơ ước), hiện thực thì “gầy guộc” (khắc nghiệt). Câu này xuất phát từ phim truyền hình 《我的青春谁做主》 (2009). Khi tả người, 丰满 là lời khen tế nhị, khác với 胖 (béo)."
  ],
  "usage": "身材丰满 / 羽毛丰满 / 形象丰满; đối lập với 骨感 trong câu 理想很丰满，现实很骨感.",
  "collo": [
   "身材丰满",
   "羽毛丰满",
   "理想很丰满",
   "人物形象丰满"
  ],
  "exList": [
   {
    "zh": "理想固然很丰满，可现实却很骨感……",
    "vn": "Lý tưởng thì quả là “đầy đặn”, nhưng hiện thực lại “gầy guộc” quá…",
    "py": "Lǐxiǎng gùrán hěn fēngmǎn, kě xiànshí què hěn gǔgǎn……"
   },
   {
    "zh": "唐代以丰满为美，画中的仕女大多体态圆润。",
    "vn": "Đời Đường lấy đầy đặn làm đẹp, các thiếu nữ trong tranh phần lớn có dáng người tròn trịa.",
    "py": "Tángdài yǐ fēngmǎn wéi měi, huà zhōng de shì nǚ dàduō tǐ tài yuán rùn."
   },
   {
    "zh": "这部小说的人物形象十分丰满，每个角色都让人印象深刻。",
    "vn": "Hình tượng nhân vật trong cuốn tiểu thuyết này rất đầy đặn, nhân vật nào cũng để lại ấn tượng sâu sắc.",
    "py": "Zhè bù xiǎoshuō de rénwù xíngxiàng shífēn fēngmǎn, měi gè juésè dōu ràng rén yìnxiàng shēnkè."
   }
  ],
  "colloFull": [
   {
    "zh": "身材丰满",
    "vn": "dáng người đầy đặn",
    "py": "Shēncái fēngmǎn"
   },
   {
    "zh": "羽毛丰满",
    "vn": "lông cánh đầy đủ (đã đủ lớn)",
    "py": "Yǔmáo fēngmǎn"
   },
   {
    "zh": "理想很丰满",
    "vn": "lý tưởng thì đẹp đẽ",
    "py": "Lǐxiǎng hěn fēngmǎn"
   },
   {
    "zh": "人物形象丰满",
    "vn": "hình tượng nhân vật đầy đặn",
    "py": "Rénwù xíngxiàng fēngmǎn"
   },
   {
    "zh": "内容丰满",
    "vn": "nội dung phong phú",
    "py": "Nèiróng fēngmǎn"
   }
  ],
  "patterns": [
   {
    "s": "身材 / 体态 + 丰满",
    "m": "dáng người đầy đặn"
   },
   {
    "s": "理想很丰满，现实很骨感",
    "m": "lý tưởng đẹp đẽ, hiện thực khắc nghiệt"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Kế hoạch thì đẹp đẽ, bắt tay làm rồi mới biết hiện thực khắc nghiệt.",
    "answer": "计划很丰满，执行起来才知道现实很骨感。",
    "note": "Biến tấu câu 理想很丰满，现实很骨感.",
    "pair": "……很丰满，……很骨感",
    "answerPy": "Jìhuà hěn fēngmǎn, zhíxíng qǐlai cái zhīdao xiànshí hěn gǔgǎn."
   },
   {
    "promptLang": "vi",
    "prompt": "Chim non đã đủ lông đủ cánh, sắp tự bay đi rồi.",
    "answer": "小鸟的羽毛已经丰满了，快要自己飞走了。",
    "note": "羽毛丰满 — nghĩa đen; nghĩa bóng: con cái đã trưởng thành.",
    "pair": "羽毛丰满",
    "answerPy": "Xiǎoniǎo de yǔmáo yǐjīng fēngmǎn le, kuàiyào zìjǐ fēizǒu le."
   }
  ],
  "n": 15,
  "lesson": 1,
  "ex_zh": "理想固然很丰满，可现实却很骨感……",
  "ex_py": "Lǐxiǎng gùrán hěn fēngmǎn, kě xiànshí què hěn gǔgǎn……",
  "ex_vn": "Lý tưởng thì quả là “đầy đặn”, nhưng hiện thực lại “gầy guộc” quá…"
 },
 {
  "zh": "骨感",
  "py": "gǔgǎn",
  "pos": "Tính từ",
  "vn": "gầy, mảnh khảnh; (bóng) khắc nghiệt",
  "hv": "cốt cảm",
  "em": "🦴",
  "explain": [
   "Dáng người gầy, đường nét góc cạnh rõ (身材瘦削，棱角分明): 她是一位很骨感的女孩儿. Từ mới, khẩu ngữ, ban đầu là lời khen vóc dáng kiểu người mẫu.",
   "Nghĩa bóng sinh ra từ câu nói mạng 理想很丰满，现实很骨感: hiện thực “gầy gò” = khắc nghiệt, không như mơ. Khen người thon thả một cách lịch sự thì dùng 苗条; 骨感 nhấn sự gầy lộ xương, nếu quá gầy thì không còn là lời khen."
  ],
  "usage": "很骨感 / 骨感美 / 现实很骨感. (từ mở rộng *)",
  "collo": [
   "现实很骨感",
   "骨感美",
   "骨感的身材",
   "追求骨感"
  ],
  "exList": [
   {
    "zh": "理想固然很丰满，可现实却很骨感……",
    "vn": "Lý tưởng thì quả là “đầy đặn”, nhưng hiện thực lại “gầy guộc” quá…",
    "py": "Lǐxiǎng gùrán hěn fēngmǎn, kě xiànshí què hěn gǔgǎn……"
   },
   {
    "zh": "不少女孩为了追求骨感美而过度节食，结果把身体搞垮了。",
    "vn": "Không ít cô gái vì chạy theo vẻ đẹp mảnh mai mà ăn kiêng quá mức, kết quả là hủy hoại sức khoẻ.",
    "py": "Bùshǎo nǚhái wèile zhuīqiú gǔgǎn měi ér guòdù jiéshí, jiéguǒ bǎ shēntǐ gǎo kuǎ le."
   },
   {
    "zh": "原以为开网店能轻松赚钱，可现实很骨感，第一个月就亏了五千块。",
    "vn": "Cứ tưởng mở cửa hàng online kiếm tiền dễ, nhưng hiện thực khắc nghiệt, tháng đầu đã lỗ năm nghìn tệ.",
    "py": "Yuán yǐwéi kāi wǎngdiàn néng qīngsōng zhuànqián, kě xiànshí hěn gǔgǎn, dì yí gè yuè jiù kuī le wǔqiān kuài."
   }
  ],
  "colloFull": [
   {
    "zh": "现实很骨感",
    "vn": "hiện thực khắc nghiệt",
    "py": "Xiànshí hěn gǔgǎn"
   },
   {
    "zh": "骨感美",
    "vn": "vẻ đẹp mảnh mai",
    "py": "Gǔgǎn měi"
   },
   {
    "zh": "骨感的身材",
    "vn": "dáng người mảnh khảnh",
    "py": "Gǔgǎn de shēncái"
   },
   {
    "zh": "追求骨感",
    "vn": "chạy theo dáng gầy",
    "py": "Zhuīqiú gǔgǎn"
   },
   {
    "zh": "又瘦又骨感",
    "vn": "vừa gầy vừa lộ xương",
    "py": "Yòu shòu yòu gǔgǎn"
   }
  ],
  "patterns": [
   {
    "s": "现实（却）很骨感",
    "m": "hiện thực khắc nghiệt"
   },
   {
    "s": "骨感的 + 身材 / 模特",
    "m": "dáng / người mẫu mảnh khảnh"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mơ ước thì đẹp, nhưng hiện thực khắc nghiệt: lương tháng đầu chỉ đủ trả tiền nhà.",
    "answer": "梦想很美好，现实却很骨感：第一个月的工资只够付房租。",
    "note": "现实却很骨感; 只够 = chỉ đủ.",
    "pair": "现实很骨感",
    "answerPy": "Mèngxiǎng hěn měihǎo, xiànshí què hěn gǔgǎn: dì yí gè yuè de gōngzī zhǐ gòu fù fángzū."
   },
   {
    "promptLang": "vi",
    "prompt": "Người mẫu này rất gầy, nhìn khó tránh khỏi có phần thiếu khoẻ mạnh.",
    "answer": "这个模特很骨感，看起来未免有些不健康。",
    "note": "Ôn 未免 (顶石 Bài 1).",
    "pair": "未免",
    "answerPy": "Zhège mótè hěn gǔgǎn, kànqǐlai wèimiǎn yǒuxiē bú jiànkāng."
   }
  ],
  "n": 16,
  "lesson": 1,
  "ex_zh": "理想固然很丰满，可现实却很骨感……",
  "ex_py": "Lǐxiǎng gùrán hěn fēngmǎn, kě xiànshí què hěn gǔgǎn……",
  "ex_vn": "Lý tưởng thì quả là “đầy đặn”, nhưng hiện thực lại “gầy guộc” quá…"
 },
 {
  "zh": "承载",
  "py": "chéngzài",
  "pos": "Động từ",
  "vn": "chịu (tải trọng); chứa đựng, gửi gắm",
  "hv": "thừa tải",
  "em": "🏋️",
  "explain": [
   "Gánh chịu hoặc gửi gắm (承担或寄托). Nghĩa đen: chịu được sức nặng (承载1000公斤的重量). Nghĩa bóng rất hay dùng: chứa đựng, mang theo ký ức, ước mơ, hy vọng.",
   "Sách 词语搭配: 承载回忆 / 祝福 / 梦想 / 希望 / 重量 / 压力. Trong bài: 农村……是承载着他们童年回忆的地方. Phân biệt (趁热打铁 二 câu 4): 承受 (chịu đựng áp lực, đau khổ), 承担 (gánh vác trách nhiệm, chi phí). 载 ở đây đọc zài (chở, chịu tải), không đọc zǎi (năm; ghi chép)."
  ],
  "usage": "承载 + 着 / 了 + 回忆 / 梦想 / 希望 / 祝福 / 重量; 承载能力 (khả năng chịu tải).",
  "collo": [
   "承载回忆",
   "承载梦想",
   "承载祝福",
   "承载重量"
  ],
  "exList": [
   {
    "zh": "农村是他们的根，是承载着他们童年回忆的地方。",
    "vn": "Nông thôn là gốc rễ của họ, là nơi chứa đựng ký ức tuổi thơ của họ.",
    "py": "Nóngcūn shì tāmen de gēn, shì chéngzài zhe tāmen tóngnián huíyì de dìfang."
   },
   {
    "zh": "这条短信深深地触动了我，因为它承载了朋友真情的祝福。",
    "vn": "Tin nhắn này làm tôi xúc động sâu sắc, vì nó mang theo lời chúc chân thành của người bạn.",
    "py": "Zhè tiáo duǎnxìn shēnshēn de chùdòng le wǒ, yīnwèi tā chéngzài le péngyou zhēnqíng de zhùfú."
   },
   {
    "zh": "时至今日，这张明代的大木床仍然十分结实，可以承载1000公斤的重量。",
    "vn": "Cho đến ngày nay, chiếc giường gỗ lớn đời Minh này vẫn rất chắc chắn, có thể chịu được sức nặng 1000 kg.",
    "py": "Shízhì-jīnrì, zhè zhāng Míngdài de dà mù chuáng réngrán shífēn jiēshi, kěyǐ chéngzài 1000 gōngjīn de zhòngliàng."
   }
  ],
  "colloFull": [
   {
    "zh": "承载回忆",
    "vn": "chứa đựng ký ức",
    "py": "Chéngzài huíyì"
   },
   {
    "zh": "承载梦想",
    "vn": "gửi gắm ước mơ",
    "py": "Chéngzài mèngxiǎng"
   },
   {
    "zh": "承载祝福",
    "vn": "mang lời chúc phúc",
    "py": "Chéngzài zhùfú"
   },
   {
    "zh": "承载重量",
    "vn": "chịu tải trọng",
    "py": "Chéngzài zhòngliàng"
   },
   {
    "zh": "承载能力",
    "vn": "khả năng chịu tải",
    "py": "Chéngzài nénglì"
   }
  ],
  "patterns": [
   {
    "s": "N + 承载着 + 回忆 / 梦想 / 希望",
    "m": "… chứa đựng / gửi gắm …"
   },
   {
    "s": "可以承载 + số + 公斤 / 吨",
    "m": "chịu được … kg / tấn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mỗi ngày lượng xe qua cây cầu này vượt quá khả năng chịu tải của nó, thật đáng lo.",
    "answer": "这座桥每天的车流量超过了它的承载能力，实在令人担心。",
    "note": "承载能力 = khả năng chịu tải.",
    "pair": "承载能力",
    "answerPy": "Zhè zuò qiáo měitiān de chēliúliàng chāoguò le tā de chéngzài nénglì, shízai lìng rén dānxīn."
   },
   {
    "promptLang": "vi",
    "prompt": "Mỗi bức ảnh cũ đều chứa đựng một đoạn ký ức khó quên.",
    "answer": "每一张老照片都承载着一段难忘的回忆。",
    "note": "承载着 + 回忆.",
    "pair": "承载着回忆",
    "answerPy": "Měi yì zhāng lǎo zhàopiàn dōu chéngzài zhe yí duàn nánwàng de huíyì."
   }
  ],
  "n": 17,
  "lesson": 1,
  "ex_zh": "农村是他们的根，是承载着他们童年回忆的地方。",
  "ex_py": "Nóngcūn shì tāmen de gēn, shì chéngzài zhe tāmen tóngnián huíyì de dìfang.",
  "ex_vn": "Nông thôn là gốc rễ của họ, là nơi chứa đựng ký ức tuổi thơ của họ."
 },
 {
  "zh": "拆迁",
  "py": "chāiqiān",
  "pos": "Động từ",
  "vn": "giải toả (phá dỡ nhà, di dời)",
  "hv": "sách thiên",
  "em": "🏚️",
  "explain": [
   "Vì nhu cầu xây dựng mà phá dỡ nhà cửa của đơn vị hoặc dân cư, buộc họ dời đi nơi khác (因建设需要，拆除单位或居民房屋，使迁往别处). 拆 = dỡ, phá; 迁 = dời.",
   "Tương đương “giải toả, giải phóng mặt bằng” ở Việt Nam. Từ liên quan: 拆迁户 (hộ bị giải toả), 拆迁补偿 (tiền đền bù giải toả), 强制拆迁 (cưỡng chế giải toả). Trong bài: 家里的房子拆迁了 — chủ ngữ là ngôi nhà, mang nghĩa bị động mà không cần 被."
  ],
  "usage": "房子 / 村子 + 拆迁了; 拆迁户 / 拆迁补偿 / 面临拆迁.",
  "collo": [
   "房子拆迁了",
   "拆迁户",
   "拆迁补偿",
   "强制拆迁"
  ],
  "exList": [
   {
    "zh": "但是随着农村城镇化的建设，家里的房子拆迁了，童年爬过的大树不见了，当年玩耍的小河堆满垃圾，农村“田园牧歌式”的生活不复存在。",
    "vn": "Nhưng cùng với công cuộc đô thị hoá nông thôn, nhà cửa bị giải toả, cây đại thụ tuổi thơ từng trèo không còn nữa, con sông nhỏ năm xưa từng nô đùa nay chất đầy rác, cuộc sống thôn quê êm đềm như khúc mục ca đã không còn.",
    "py": "Dànshì suízhe nóngcūn chéngzhènhuà de jiànshè, jiāli de fángzi chāiqiān le, tóngnián pá guò de dà shù bú jiàn le, dāngnián wánshuǎ de xiǎohé duī mǎn lājī, nóngcūn “tiányuán mùgē shì” de shēnghuó bú fù cúnzài."
   },
   {
    "zh": "为了修建地铁，这条老街上的几十户人家都要拆迁。",
    "vn": "Để xây tàu điện ngầm, mấy chục hộ trên con phố cổ này đều phải giải toả.",
    "py": "Wèile xiūjiàn dìtiě, zhè tiáo lǎojiē shàng de jǐshí hù rénjiā dōu yào chāiqiān."
   },
   {
    "zh": "他家靠拆迁补偿一夜之间变成了富人，邻居们都很羡慕。",
    "vn": "Nhà anh ta nhờ tiền đền bù giải toả mà sau một đêm thành người giàu, hàng xóm ai cũng ghen tị.",
    "py": "Tā jiā kào chāiqiān bǔcháng yí yè zhījiān biànchéng le fù rén, línjūmen dōu hěn xiànmù."
   }
  ],
  "colloFull": [
   {
    "zh": "房子拆迁了",
    "vn": "nhà bị giải toả",
    "py": "Fángzi chāiqiān le"
   },
   {
    "zh": "拆迁户",
    "vn": "hộ bị giải toả",
    "py": "Chāiqiān hù"
   },
   {
    "zh": "拆迁补偿",
    "vn": "đền bù giải toả",
    "py": "Chāiqiān bǔcháng"
   },
   {
    "zh": "强制拆迁",
    "vn": "cưỡng chế giải toả",
    "py": "Qiángzhì chāiqiān"
   },
   {
    "zh": "面临拆迁",
    "vn": "sắp bị giải toả",
    "py": "Miànlín chāiqiān"
   }
  ],
  "patterns": [
   {
    "s": "N（房子 / 村子）+ 拆迁了",
    "m": "nhà / làng bị giải toả"
   },
   {
    "s": "拆迁 + 户 / 补偿",
    "m": "hộ / tiền đền bù giải toả"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ngôi làng ông bà tôi từng sống sắp bị giải toả, nghe nói sẽ xây khu công nghiệp.",
    "answer": "我爷爷奶奶住过的村子快要拆迁了，听说要建工业园区。",
    "note": "快要……了; 拆迁 không cần 被.",
    "pair": "拆迁",
    "answerPy": "Wǒ yéye nǎinai zhù guò de cūnzi kuàiyào chāiqiān le, tīngshuō yào jiàn gōngyè yuánqū."
   },
   {
    "promptLang": "vi",
    "prompt": "Tiền đền bù giải toả quả là không ít, nhưng nhiều cụ già vẫn không nỡ rời nhà cũ.",
    "answer": "拆迁补偿固然不少，可很多老人还是舍不得离开老房子。",
    "note": "Kết hợp 固然……可…… (điểm 3).",
    "pair": "固然……可……",
    "answerPy": "Chāiqiān bǔcháng gùrán bùshǎo, kě hěn duō lǎorén háishi shěbude líkāi lǎo fángzi."
   }
  ],
  "n": 18,
  "lesson": 1,
  "ex_zh": "但是随着农村城镇化的建设，家里的房子拆迁了，童年爬过的大树不见了，当年玩耍的小河堆满垃圾，农村“田园牧歌式”的生活不复存在。",
  "ex_py": "Dànshì suízhe nóngcūn chéngzhènhuà de jiànshè, jiāli de fángzi chāiqiān le, tóngnián pá guò de dà shù bú jiàn le, dāngnián wánshuǎ de xiǎohé duī mǎn lājī, nóngcūn “tiányuán mùgē shì” de shēnghuó bú fù cúnzài.",
  "ex_vn": "Nhưng cùng với công cuộc đô thị hoá nông thôn, nhà cửa bị giải toả, cây đại thụ tuổi thơ từng trèo không còn nữa, con sông nhỏ năm xưa từng nô đùa nay chất đầy rác, cuộc sống thôn quê êm đềm như khúc mục ca đã không còn."
 },
 {
  "zh": "玩耍",
  "py": "wánshuǎ",
  "pos": "Động từ",
  "vn": "vui chơi, nô đùa",
  "hv": "ngoạn sái",
  "em": "🪁",
  "explain": [
   "Làm những việc khiến tinh thần vui vẻ; chơi đùa (做使自己精神愉快的活动；游戏). Sách cho cụm: 尽情玩耍 (chơi thoả thích).",
   "Văn viết hơn 玩儿; chủ ngữ thường là trẻ em, con vật. 玩耍 KHÔNG mang tân ngữ (không nói *玩耍游戏, *玩耍手机 — phải nói 玩游戏, 玩手机). Trong bài: 当年玩耍的小河 — con sông nhỏ năm xưa từng nô đùa."
  ],
  "usage": "在 + nơi + 玩耍 / 尽情玩耍 / 一起玩耍 / 玩耍的地方. Không mang tân ngữ.",
  "collo": [
   "尽情玩耍",
   "在河边玩耍",
   "一起玩耍",
   "玩耍的地方"
  ],
  "exList": [
   {
    "zh": "但是随着农村城镇化的建设，家里的房子拆迁了，童年爬过的大树不见了，当年玩耍的小河堆满垃圾，农村“田园牧歌式”的生活不复存在。",
    "vn": "Nhưng cùng với công cuộc đô thị hoá nông thôn, nhà cửa bị giải toả, cây đại thụ tuổi thơ từng trèo không còn nữa, con sông nhỏ năm xưa từng nô đùa nay chất đầy rác, cuộc sống thôn quê êm đềm như khúc mục ca đã không còn.",
    "py": "Dànshì suízhe nóngcūn chéngzhènhuà de jiànshè, jiāli de fángzi chāiqiān le, tóngnián pá guò de dà shù bú jiàn le, dāngnián wánshuǎ de xiǎohé duī mǎn lājī, nóngcūn “tiányuán mùgē shì” de shēnghuó bú fù cúnzài."
   },
   {
    "zh": "周末的公园里，孩子们在草地上追逐玩耍，笑声不断。",
    "vn": "Cuối tuần trong công viên, lũ trẻ đuổi bắt nô đùa trên bãi cỏ, tiếng cười không ngớt.",
    "py": "Zhōumò de gōngyuán lǐ, háizimen zài cǎodì shàng zhuīzhú wánshuǎ, xiàoshēng búduàn."
   },
   {
    "zh": "城里的孩子缺少玩耍的空间，只好整天待在家里看电视。",
    "vn": "Trẻ con thành phố thiếu không gian vui chơi, đành cả ngày ở nhà xem tivi.",
    "py": "Chéng lǐ de háizi quēshǎo wánshuǎ de kōngjiān, zhǐhǎo zhěngtiān dāi zài jiāli kàn diànshì."
   }
  ],
  "colloFull": [
   {
    "zh": "尽情玩耍",
    "vn": "chơi thoả thích",
    "py": "Jìnqíng wánshuǎ"
   },
   {
    "zh": "在河边玩耍",
    "vn": "nô đùa bên bờ sông",
    "py": "Zài hébiān wánshuǎ"
   },
   {
    "zh": "一起玩耍",
    "vn": "cùng nhau vui chơi",
    "py": "Yìqǐ wánshuǎ"
   },
   {
    "zh": "玩耍的地方",
    "vn": "chỗ vui chơi",
    "py": "Wánshuǎ de dìfang"
   },
   {
    "zh": "追逐玩耍",
    "vn": "đuổi bắt nô đùa",
    "py": "Zhuīzhú wánshuǎ"
   }
  ],
  "patterns": [
   {
    "s": "在 + nơi + 玩耍",
    "m": "nô đùa ở …"
   },
   {
    "s": "尽情 + 玩耍",
    "m": "chơi thoả thích"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hồi nhỏ, ngày nào chúng tôi cũng nô đùa dưới gốc đa đầu làng.",
    "answer": "小时候，我们每天都在村口的大榕树下玩耍。",
    "note": "在 + nơi + 玩耍; 榕树 = cây đa.",
    "pair": "在……玩耍",
    "answerPy": "Xiǎoshíhou, wǒmen měitiān dōu zài cūnkǒu de dà róngshù xià wánshuǎ."
   },
   {
    "promptLang": "vi",
    "prompt": "Nghỉ hè đến rồi, cứ để bọn trẻ chơi thoả thích đi.",
    "answer": "暑假到了，不妨让孩子们尽情玩耍吧。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "尽情玩耍",
    "answerPy": "Shǔjià dào le, bùfáng ràng háizimen jìnqíng wánshuǎ ba."
   }
  ],
  "n": 19,
  "lesson": 1,
  "ex_zh": "但是随着农村城镇化的建设，家里的房子拆迁了，童年爬过的大树不见了，当年玩耍的小河堆满垃圾，农村“田园牧歌式”的生活不复存在。",
  "ex_py": "Dànshì suízhe nóngcūn chéngzhènhuà de jiànshè, jiāli de fángzi chāiqiān le, tóngnián pá guò de dà shù bú jiàn le, dāngnián wánshuǎ de xiǎohé duī mǎn lājī, nóngcūn “tiányuán mùgē shì” de shēnghuó bú fù cúnzài.",
  "ex_vn": "Nhưng cùng với công cuộc đô thị hoá nông thôn, nhà cửa bị giải toả, cây đại thụ tuổi thơ từng trèo không còn nữa, con sông nhỏ năm xưa từng nô đùa nay chất đầy rác, cuộc sống thôn quê êm đềm như khúc mục ca đã không còn."
 },
 {
  "zh": "田园",
  "py": "tiányuán",
  "pos": "Danh từ",
  "vn": "ruộng vườn, đồng quê",
  "hv": "điền viên",
  "em": "🌻",
  "explain": [
   "Ruộng đồng và vườn tược, dùng để chỉ nông thôn (田地和园地，借指农村). Sách cho cụm: 田园生活, 田园诗人.",
   "Sắc thái văn chương, gợi cuộc sống thanh bình, gần gũi thiên nhiên — y như “điền viên” trong tiếng Việt (“về chốn điền viên”). Trong bài: 农村“田园牧歌式”的生活 — cuộc sống thôn quê thanh bình như trong thơ ca đồng nội."
  ],
  "usage": "田园生活 / 田园风光 / 田园诗（人）/ 回归田园. (từ mở rộng *)",
  "collo": [
   "田园生活",
   "田园风光",
   "田园诗人",
   "回归田园"
  ],
  "exList": [
   {
    "zh": "但是随着农村城镇化的建设，家里的房子拆迁了，童年爬过的大树不见了，当年玩耍的小河堆满垃圾，农村“田园牧歌式”的生活不复存在。",
    "vn": "Nhưng cùng với công cuộc đô thị hoá nông thôn, nhà cửa bị giải toả, cây đại thụ tuổi thơ từng trèo không còn nữa, con sông nhỏ năm xưa từng nô đùa nay chất đầy rác, cuộc sống thôn quê êm đềm như khúc mục ca đã không còn.",
    "py": "Dànshì suízhe nóngcūn chéngzhènhuà de jiànshè, jiāli de fángzi chāiqiān le, tóngnián pá guò de dà shù bú jiàn le, dāngnián wánshuǎ de xiǎohé duī mǎn lājī, nóngcūn “tiányuán mùgē shì” de shēnghuó bú fù cúnzài."
   },
   {
    "zh": "陶渊明是中国最有名的田园诗人，他笔下的乡村宁静而美好。",
    "vn": "Đào Uyên Minh là nhà thơ điền viên nổi tiếng nhất Trung Quốc, làng quê dưới ngòi bút ông yên bình và tươi đẹp.",
    "py": "Táo Yuānmíng shì Zhōngguó zuì yǒumíng de tiányuán shīrén, tā bǐxià de xiāngcūn níngjìng ér měihǎo."
   },
   {
    "zh": "厌倦了城市的喧嚣，他辞职回到老家，过起了田园生活。",
    "vn": "Chán cảnh ồn ào phố thị, anh nghỉ việc về quê, sống cuộc đời điền viên.",
    "py": "Yànjuàn le chéngshì de xuānxiāo, tā cízhí huídào lǎojiā, guò qǐ le tiányuán shēnghuó."
   }
  ],
  "colloFull": [
   {
    "zh": "田园生活",
    "vn": "cuộc sống điền viên",
    "py": "Tiányuán shēnghuó"
   },
   {
    "zh": "田园风光",
    "vn": "phong cảnh đồng quê",
    "py": "Tiányuán fēngguāng"
   },
   {
    "zh": "田园诗人",
    "vn": "nhà thơ điền viên",
    "py": "Tiányuán shīrén"
   },
   {
    "zh": "回归田园",
    "vn": "trở về chốn điền viên",
    "py": "Huíguī tiányuán"
   },
   {
    "zh": "田园式的小镇",
    "vn": "thị trấn kiểu đồng quê",
    "py": "Tiányuán shì de xiǎozhèn"
   }
  ],
  "patterns": [
   {
    "s": "田园 + 生活 / 风光 / 诗",
    "m": "… đồng quê"
   },
   {
    "s": "过（起）+ 田园生活",
    "m": "sống đời điền viên"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhiều người thành phố mơ về cuộc sống điền viên, nhưng về nông thôn thật rồi chưa chắc đã quen.",
    "answer": "很多城里人向往田园生活，可真到了农村却不一定习惯。",
    "note": "向往 + 田园生活; 不一定.",
    "pair": "向往田园生活",
    "answerPy": "Hěn duō chéng lǐ rén xiàngwǎng tiányuán shēnghuó, kě zhēn dào le nóngcūn què bùyídìng xíguàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Phong cảnh đồng quê ở đây đẹp như tranh, thu hút rất nhiều du khách.",
    "answer": "这里的田园风光美得像一幅画，吸引了很多游客。",
    "note": "田园风光.",
    "pair": "田园风光",
    "answerPy": "Zhèli de tiányuán fēngguāng měi de xiàng yì fú huà, xīyǐn le hěn duō yóukè."
   }
  ],
  "n": 20,
  "lesson": 1,
  "ex_zh": "但是随着农村城镇化的建设，家里的房子拆迁了，童年爬过的大树不见了，当年玩耍的小河堆满垃圾，农村“田园牧歌式”的生活不复存在。",
  "ex_py": "Dànshì suízhe nóngcūn chéngzhènhuà de jiànshè, jiāli de fángzi chāiqiān le, tóngnián pá guò de dà shù bú jiàn le, dāngnián wánshuǎ de xiǎohé duī mǎn lājī, nóngcūn “tiányuán mùgē shì” de shēnghuó bú fù cúnzài.",
  "ex_vn": "Nhưng cùng với công cuộc đô thị hoá nông thôn, nhà cửa bị giải toả, cây đại thụ tuổi thơ từng trèo không còn nữa, con sông nhỏ năm xưa từng nô đùa nay chất đầy rác, cuộc sống thôn quê êm đềm như khúc mục ca đã không còn."
 },
 {
  "zh": "牧歌",
  "py": "mùgē",
  "pos": "Danh từ",
  "vn": "khúc mục ca; thơ nhạc đồng quê",
  "hv": "mục ca",
  "em": "🐑",
  "explain": [
   "Bài ca người chăn gia súc, mục đồng hát khi chăn thả; nghĩa rộng: thơ ca, âm nhạc lấy thú vui đời sống nông thôn làm đề tài (牧人、牧童放牧时唱的歌谣，泛指以农村生活情趣为题材的诗歌和乐曲).",
   "Hay dùng trong cụm 田园牧歌（式）的生活 = cuộc sống thôn quê êm đềm, thơ mộng — thường hàm ý đó chỉ là hình ảnh lý tưởng hoá. Văn chương, ít dùng trong khẩu ngữ."
  ],
  "usage": "田园牧歌 / 田园牧歌式的生活 / 一曲牧歌. (từ mở rộng *)",
  "collo": [
   "田园牧歌",
   "牧歌式的生活",
   "一曲牧歌",
   "草原牧歌"
  ],
  "exList": [
   {
    "zh": "但是随着农村城镇化的建设，家里的房子拆迁了，童年爬过的大树不见了，当年玩耍的小河堆满垃圾，农村“田园牧歌式”的生活不复存在。",
    "vn": "Nhưng cùng với công cuộc đô thị hoá nông thôn, nhà cửa bị giải toả, cây đại thụ tuổi thơ từng trèo không còn nữa, con sông nhỏ năm xưa từng nô đùa nay chất đầy rác, cuộc sống thôn quê êm đềm như khúc mục ca đã không còn.",
    "py": "Dànshì suízhe nóngcūn chéngzhènhuà de jiànshè, jiāli de fángzi chāiqiān le, tóngnián pá guò de dà shù bú jiàn le, dāngnián wánshuǎ de xiǎohé duī mǎn lājī, nóngcūn “tiányuán mùgē shì” de shēnghuó bú fù cúnzài."
   },
   {
    "zh": "夕阳西下，远处传来一曲悠扬的牧歌。",
    "vn": "Chiều tà, từ phía xa vọng lại một khúc mục ca du dương.",
    "py": "Xīyáng xī xià, yuǎnchù chuánlái yì qǔ yōuyáng de mùgē."
   },
   {
    "zh": "田园牧歌式的乡村生活只存在于诗里，真实的农活其实非常辛苦。",
    "vn": "Cuộc sống làng quê êm đềm như khúc ca đồng nội chỉ có trong thơ, việc đồng áng thật ra rất vất vả.",
    "py": "Tiányuán mùgē shì de xiāngcūn shēnghuó zhǐ cúnzài yú shī lǐ, zhēnshí de nónghuó qíshí fēicháng xīnkǔ."
   }
  ],
  "colloFull": [
   {
    "zh": "田园牧歌",
    "vn": "khúc ca đồng quê",
    "py": "Tiányuán mùgē"
   },
   {
    "zh": "牧歌式的生活",
    "vn": "cuộc sống êm đềm như khúc mục ca",
    "py": "Mùgē shì de shēnghuó"
   },
   {
    "zh": "一曲牧歌",
    "vn": "một khúc mục ca",
    "py": "Yì qǔ mùgē"
   },
   {
    "zh": "草原牧歌",
    "vn": "khúc ca thảo nguyên",
    "py": "Cǎoyuán mùgē"
   },
   {
    "zh": "悠扬的牧歌",
    "vn": "khúc mục ca du dương",
    "py": "Yōuyáng de mùgē"
   }
  ],
  "patterns": [
   {
    "s": "田园牧歌式的 + 生活",
    "m": "cuộc sống đồng quê êm đềm"
   },
   {
    "s": "一曲 + 牧歌",
    "m": "một khúc mục ca"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trong mắt người thành phố, nông thôn là chốn êm đềm như khúc ca đồng quê; nhưng người nông dân thì không nghĩ vậy.",
    "answer": "在城里人眼中，农村是田园牧歌式的地方；可农民却不这么想。",
    "note": "田园牧歌式的 + N.",
    "pair": "田园牧歌式",
    "answerPy": "Zài chéng lǐ rén yǎnzhōng, nóngcūn shì tiányuán mùgē shì de dìfang; kě nóngmín què bú zhème xiǎng."
   },
   {
    "promptLang": "vi",
    "prompt": "Bản nhạc này lấy cảm hứng từ những khúc mục ca trên thảo nguyên Nội Mông.",
    "answer": "这首乐曲的灵感来自内蒙古草原上的牧歌。",
    "note": "灵感来自…… = cảm hứng đến từ….",
    "pair": "牧歌",
    "answerPy": "Zhè shǒu yuèqǔ de línggǎn láizì Nèiměnggǔ cǎoyuán shàng de mùgē."
   }
  ],
  "n": 21,
  "lesson": 1,
  "ex_zh": "但是随着农村城镇化的建设，家里的房子拆迁了，童年爬过的大树不见了，当年玩耍的小河堆满垃圾，农村“田园牧歌式”的生活不复存在。",
  "ex_py": "Dànshì suízhe nóngcūn chéngzhènhuà de jiànshè, jiāli de fángzi chāiqiān le, tóngnián pá guò de dà shù bú jiàn le, dāngnián wánshuǎ de xiǎohé duī mǎn lājī, nóngcūn “tiányuán mùgē shì” de shēnghuó bú fù cúnzài.",
  "ex_vn": "Nhưng cùng với công cuộc đô thị hoá nông thôn, nhà cửa bị giải toả, cây đại thụ tuổi thơ từng trèo không còn nữa, con sông nhỏ năm xưa từng nô đùa nay chất đầy rác, cuộc sống thôn quê êm đềm như khúc mục ca đã không còn."
 },
 {
  "zh": "务工",
  "py": "wùgōng",
  "pos": "Động từ",
  "vn": "làm thuê, đi làm công",
  "hv": "vụ công",
  "em": "👷",
  "explain": [
   "Làm công việc thuộc ngành công nghiệp hoặc công trình; làm thuê (从事工业或工程方面的工作；做工). 务 = theo đuổi, làm (như 务农, 服务) — không phải “mùa vụ”.",
   "Văn viết, hay gặp trong báo chí, văn bản: 外出务工 (đi làm ăn xa), 进城务工 (lên thành phố làm thuê), 务工人员 (người lao động làm thuê). Khẩu ngữ nói 打工. Trong bài: 在外务工的年轻人."
  ],
  "usage": "外出务工 / 在外务工 / 进城务工 / 务工人员 / 务工收入. (từ mở rộng *)",
  "collo": [
   "外出务工",
   "进城务工",
   "务工人员",
   "务工收入"
  ],
  "exList": [
   {
    "zh": "在外务工的年轻人，很多都是逢年过节时才回家一趟，待上四五天便匆匆返回城市。",
    "vn": "Những người trẻ đi làm ăn xa, nhiều người chỉ dịp lễ Tết mới về nhà một chuyến, ở lại bốn năm ngày rồi lại vội vã quay về thành phố.",
    "py": "Zài wài wùgōng de niánqīngrén, hěn duō dōu shì féngnián-guòjié shí cái huíjiā yí tàng, dāi shang sì wǔ tiān biàn cōngcōng fǎnhuí chéngshì."
   },
   {
    "zh": "这个村子里的青壮年大多外出务工了，留下的只有老人和孩子。",
    "vn": "Thanh niên trai tráng trong làng này phần lớn đã đi làm ăn xa, ở lại chỉ còn người già và trẻ con.",
    "py": "Zhège cūnzi lǐ de qīngzhuàngnián dàduō wàichū wùgōng le, liúxià de zhǐyǒu lǎorén hé háizi."
   },
   {
    "zh": "近年来，进城务工人员的子女入学问题越来越受到重视。",
    "vn": "Những năm gần đây, chuyện đi học của con em người lao động lên thành phố làm thuê ngày càng được coi trọng.",
    "py": "Jìnnián lái, jìn chéng wùgōng rényuán de zǐnǚ rùxué wèntí yuèláiyuè shòudào zhòngshì."
   }
  ],
  "colloFull": [
   {
    "zh": "外出务工",
    "vn": "đi làm ăn xa",
    "py": "Wàichū wùgōng"
   },
   {
    "zh": "进城务工",
    "vn": "lên thành phố làm thuê",
    "py": "Jìn chéng wùgōng"
   },
   {
    "zh": "务工人员",
    "vn": "người lao động làm thuê",
    "py": "Wùgōng rényuán"
   },
   {
    "zh": "务工收入",
    "vn": "thu nhập từ làm thuê",
    "py": "Wùgōng shōurù"
   },
   {
    "zh": "在外务工",
    "vn": "làm ăn xa nhà",
    "py": "Zài wài wùgōng"
   }
  ],
  "patterns": [
   {
    "s": "外出 / 进城 / 在外 + 务工",
    "m": "đi làm thuê xa / lên thành phố / ở xa"
   },
   {
    "s": "务工 + 人员 / 收入",
    "m": "người lao động / thu nhập làm thuê"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bố mẹ đi làm ăn xa, để con ở quê cho ông bà chăm, những đứa trẻ này được gọi là “trẻ em ở lại”.",
    "answer": "父母外出务工，把孩子留在老家让爷爷奶奶照顾，这些孩子被称为“留守儿童”。",
    "note": "外出务工; 留守儿童 = trẻ em ở lại quê khi bố mẹ đi làm xa.",
    "pair": "外出务工",
    "answerPy": "Fùmǔ wàichū wùgōng, bǎ háizi liú zài lǎojiā ràng yéye nǎinai zhàogu, zhèxiē háizi bèi chēngwéi “liúshǒu értóng”."
   },
   {
    "promptLang": "vi",
    "prompt": "Thu nhập làm thuê đã trở thành nguồn thu chính của nhiều hộ nông dân.",
    "answer": "务工收入已经成为许多农民家庭的主要收入来源。",
    "note": "务工收入 — từ ngữ báo chí.",
    "pair": "务工收入",
    "answerPy": "Wùgōng shōurù yǐjīng chéngwéi xǔduō nóngmín jiātíng de zhǔyào shōurù láiyuán."
   }
  ],
  "n": 22,
  "lesson": 1,
  "ex_zh": "在外务工的年轻人，很多都是逢年过节时才回家一趟，待上四五天便匆匆返回城市。",
  "ex_py": "Zài wài wùgōng de niánqīngrén, hěn duō dōu shì féngnián-guòjié shí cái huíjiā yí tàng, dāi shang sì wǔ tiān biàn cōngcōng fǎnhuí chéngshì.",
  "ex_vn": "Những người trẻ đi làm ăn xa, nhiều người chỉ dịp lễ Tết mới về nhà một chuyến, ở lại bốn năm ngày rồi lại vội vã quay về thành phố."
 },
 {
  "zh": "匆匆",
  "py": "cōngcōng",
  "pos": "Tính từ",
  "vn": "vội vã, vội vàng",
  "hv": "thông thông",
  "em": "⏱️",
  "explain": [
   "Dáng vẻ vội vội vàng vàng (急急忙忙的样子). Dạng lặp AA, làm trạng ngữ trực tiếp không cần 地: 匆匆返回 / 匆匆离开 / 匆匆吃了几口.",
   "Sách 词语搭配: 匆匆返回 / 匆匆离开 / 来去匆匆 / 时光匆匆 / 脚步匆匆. Khi làm vị ngữ thường đặt sau danh từ (时光匆匆, 脚步匆匆). Gần nghĩa 匆忙 (cōngmáng — nhận được 很: 很匆忙); không nói *很匆匆."
  ],
  "usage": "匆匆 + V; N + 匆匆 (时光匆匆, 来去匆匆). Không nói *很匆匆.",
  "collo": [
   "匆匆返回",
   "匆匆离开",
   "来去匆匆",
   "时光匆匆"
  ],
  "exList": [
   {
    "zh": "在外务工的年轻人，很多都是逢年过节时才回家一趟，待上四五天便匆匆返回城市。",
    "vn": "Những người trẻ đi làm ăn xa, nhiều người chỉ dịp lễ Tết mới về nhà một chuyến, ở lại bốn năm ngày rồi lại vội vã quay về thành phố.",
    "py": "Zài wài wùgōng de niánqīngrén, hěn duō dōu shì féngnián-guòjié shí cái huíjiā yí tàng, dāi shang sì wǔ tiān biàn cōngcōng fǎnhuí chéngshì."
   },
   {
    "zh": "他只和朋友们打了个招呼就匆匆离开了。",
    "vn": "Anh ấy chỉ chào bạn bè một tiếng rồi vội vàng rời đi.",
    "py": "Tā zhǐ hé péngyoumen dǎ le gè zhāohu jiù cōngcōng líkāi le."
   },
   {
    "zh": "时光匆匆，一转眼两个孩子都已经上了初中了。",
    "vn": "Thời gian trôi vội vã, thoắt cái hai đứa con đều đã lên cấp hai.",
    "py": "Shíguāng cōngcōng, yì zhuǎnyǎn liǎng gè háizi dōu yǐjīng shàng le chūzhōng le."
   }
  ],
  "colloFull": [
   {
    "zh": "匆匆返回",
    "vn": "vội vã quay về",
    "py": "Cōngcōng fǎnhuí"
   },
   {
    "zh": "匆匆离开",
    "vn": "vội vàng rời đi",
    "py": "Cōngcōng líkāi"
   },
   {
    "zh": "来去匆匆",
    "vn": "đến đi vội vã",
    "py": "Lái qù cōngcōng"
   },
   {
    "zh": "时光匆匆",
    "vn": "thời gian vội vã trôi",
    "py": "Shíguāng cōngcōng"
   },
   {
    "zh": "脚步匆匆",
    "vn": "bước chân vội vã",
    "py": "Jiǎobù cōngcōng"
   }
  ],
  "patterns": [
   {
    "s": "匆匆 + V",
    "m": "vội vã làm gì"
   },
   {
    "s": "时光 / 脚步 + 匆匆",
    "m": "thời gian / bước chân vội vã"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sáng nay dậy muộn, tôi vội vàng ăn mấy miếng bánh mì rồi ra khỏi nhà.",
    "answer": "今天早上起晚了，我匆匆吃了几口面包就出门了。",
    "note": "匆匆 + V trực tiếp.",
    "pair": "匆匆 + V",
    "answerPy": "Jīntiān zǎoshang qǐwǎn le, wǒ cōngcōng chī le jǐ kǒu miànbāo jiù chūmén le."
   },
   {
    "promptLang": "vi",
    "prompt": "Ở thành phố lớn, ai cũng bước chân vội vã, chẳng có thời gian trò chuyện với hàng xóm.",
    "answer": "在大城市里，人人都脚步匆匆，根本没有时间跟邻居聊天。",
    "note": "N + 匆匆 làm vị ngữ.",
    "pair": "脚步匆匆",
    "answerPy": "Zài dà chéngshì lǐ, rénrén dōu jiǎobù cōngcōng, gēnběn méiyǒu shíjiān gēn línjū liáotiān."
   }
  ],
  "n": 23,
  "lesson": 1,
  "ex_zh": "在外务工的年轻人，很多都是逢年过节时才回家一趟，待上四五天便匆匆返回城市。",
  "ex_py": "Zài wài wùgōng de niánqīngrén, hěn duō dōu shì féngnián-guòjié shí cái huíjiā yí tàng, dāi shang sì wǔ tiān biàn cōngcōng fǎnhuí chéngshì.",
  "ex_vn": "Những người trẻ đi làm ăn xa, nhiều người chỉ dịp lễ Tết mới về nhà một chuyến, ở lại bốn năm ngày rồi lại vội vã quay về thành phố."
 },
 {
  "zh": "务农",
  "py": "wùnóng",
  "pos": "Động từ",
  "vn": "làm nông, làm ruộng",
  "hv": "vụ nông",
  "em": "🚜",
  "explain": [
   "Làm sản xuất nông nghiệp (从事农业生产). Đối xứng với 务工 (làm thuê công nghiệp): từ 务农 chuyển sang 务工 là con đường của rất nhiều nông dân Trung Quốc mấy chục năm qua.",
   "Văn viết, trung tính; khẩu ngữ nói 种地, 种田, 干农活. Trong bài: 他们并非对务农一窍不通 — họ đâu phải hoàn toàn mù tịt về việc đồng áng."
  ],
  "usage": "在家务农 / 回乡务农 / 以务农为生 / 世代务农. (từ mở rộng *)",
  "collo": [
   "在家务农",
   "回乡务农",
   "世代务农",
   "以务农为生"
  ],
  "exList": [
   {
    "zh": "他们并非对务农一窍不通，但返乡后就是不愿呆在农村，哪怕在城镇租房居住，也不想再接触农村，不想再拿起农具从事农业生产。",
    "vn": "Họ đâu phải mù tịt về chuyện đồng áng, nhưng về quê rồi thì nhất quyết không chịu ở lại nông thôn, thà thuê nhà ở thị trấn cũng không muốn dính dáng tới làng quê nữa, không muốn cầm lại nông cụ làm nông nữa.",
    "py": "Tāmen bìngfēi duì wùnóng yíqiào-bùtōng, dàn fǎnxiāng hòu jiùshì bú yuàn dāi zài nóngcūn, nǎpà zài chéngzhèn zū fáng jūzhù, yě bù xiǎng zài jiēchù nóngcūn, bù xiǎng zài náqǐ nóngjù cóngshì nóngyè shēngchǎn."
   },
   {
    "zh": "他家世代务农，到了他这一代才有人考上大学。",
    "vn": "Nhà anh nhiều đời làm nông, đến thế hệ anh mới có người đỗ đại học.",
    "py": "Tā jiā shìdài wùnóng, dào le tā zhè yí dài cái yǒurén kǎoshàng dàxué."
   },
   {
    "zh": "大学毕业后，她放弃了城里的工作，回乡务农，种起了有机蔬菜。",
    "vn": "Tốt nghiệp đại học, cô bỏ công việc ở thành phố, về quê làm nông, trồng rau hữu cơ.",
    "py": "Dàxué bìyè hòu, tā fàngqì le chéng lǐ de gōngzuò, huíxiāng wùnóng, zhòng qǐ le yǒujī shūcài."
   }
  ],
  "colloFull": [
   {
    "zh": "在家务农",
    "vn": "ở nhà làm ruộng",
    "py": "Zài jiā wùnóng"
   },
   {
    "zh": "回乡务农",
    "vn": "về quê làm nông",
    "py": "Huíxiāng wùnóng"
   },
   {
    "zh": "世代务农",
    "vn": "nhiều đời làm nông",
    "py": "Shìdài wùnóng"
   },
   {
    "zh": "以务农为生",
    "vn": "sống bằng nghề nông",
    "py": "Yǐ wùnóng wéishēng"
   },
   {
    "zh": "务农经验",
    "vn": "kinh nghiệm làm nông",
    "py": "Wùnóng jīngyàn"
   }
  ],
  "patterns": [
   {
    "s": "回乡 / 在家 + 务农",
    "m": "về quê / ở nhà làm nông"
   },
   {
    "s": "以务农为生",
    "m": "sống bằng nghề nông"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người dân ở đây xưa nay sống bằng nghề nông, mấy năm gần đây mới bắt đầu làm du lịch.",
    "answer": "这里的人历来以务农为生，近几年才开始发展旅游业。",
    "note": "Ôn 历来 (顶石 Bài 1); 以……为生.",
    "pair": "以务农为生",
    "answerPy": "Zhèli de rén lìlái yǐ wùnóng wéishēng, jìn jǐ nián cái kāishǐ fāzhǎn lǚyóuyè."
   },
   {
    "promptLang": "vi",
    "prompt": "Có người cho rằng về quê làm nông là thất bại, thật ra không hẳn vậy.",
    "answer": "有人认为回乡务农是一种失败，其实不尽然。",
    "note": "Ôn 不尽然 (顶石 Bài 2).",
    "pair": "不尽然",
    "answerPy": "Yǒurén rènwéi huíxiāng wùnóng shì yì zhǒng shībài, qíshí bú jìnrán."
   }
  ],
  "n": 24,
  "lesson": 1,
  "ex_zh": "他们并非对务农一窍不通，但返乡后就是不愿呆在农村，哪怕在城镇租房居住，也不想再接触农村，不想再拿起农具从事农业生产。",
  "ex_py": "Tāmen bìngfēi duì wùnóng yíqiào-bùtōng, dàn fǎnxiāng hòu jiùshì bú yuàn dāi zài nóngcūn, nǎpà zài chéngzhèn zū fáng jūzhù, yě bù xiǎng zài jiēchù nóngcūn, bù xiǎng zài náqǐ nóngjù cóngshì nóngyè shēngchǎn.",
  "ex_vn": "Họ đâu phải mù tịt về chuyện đồng áng, nhưng về quê rồi thì nhất quyết không chịu ở lại nông thôn, thà thuê nhà ở thị trấn cũng không muốn dính dáng tới làng quê nữa, không muốn cầm lại nông cụ làm nông nữa."
 },
 {
  "zh": "薄弱",
  "py": "bóruò",
  "pos": "Tính từ",
  "vn": "yếu, non yếu, mỏng yếu",
  "hv": "bạc nhược",
  "em": "🧱",
  "explain": [
   "Không dồi dào, không vững chắc, dễ bị phá vỡ, lung lay (不雄厚；不坚强；容易被破坏、动摇). Dùng cho năng lực, nền tảng, khâu, ý chí: 基础薄弱, 薄弱环节, 意志薄弱. Đọc bóruò (không đọc báo).",
   "BẪY HÁN VIỆT: “bạc nhược” tiếng Việt chủ yếu chỉ TÍNH CÁCH hèn yếu, nhu nhược (tiếng Trung gần với 懦弱). 薄弱 dùng chủ yếu cho sự vật: 公共服务相对薄弱 (dịch vụ công còn yếu kém). Sách 词语搭配: 相对薄弱 / 薄弱环节 / 薄弱点 / 薄弱之处 / 意志薄弱."
  ],
  "usage": "N（基础 / 力量 / 服务）+ 薄弱; 薄弱 + 环节 / 点 / 之处; 意志薄弱.",
  "collo": [
   "相对薄弱",
   "薄弱环节",
   "基础薄弱",
   "薄弱之处"
  ],
  "exList": [
   {
    "zh": "农村的基础设施相对落后，教育、医疗等公共性服务相对薄弱，况且农业生产高投入、低回报，效益不彰，这都是不争的事实。",
    "vn": "Cơ sở hạ tầng ở nông thôn tương đối lạc hậu, các dịch vụ công như giáo dục, y tế còn khá yếu kém, hơn nữa sản xuất nông nghiệp đầu tư cao mà lợi nhuận thấp, hiệu quả mờ nhạt — đó đều là những sự thật không thể chối cãi.",
    "py": "Nóngcūn de jīchǔ shèshī xiāngduì luòhòu, jiàoyù, yīliáo děng gōnggòngxìng fúwù xiāngduì bóruò, kuàngqiě nóngyè shēngchǎn gāo tóurù, dī huíbào, xiàoyì bù zhāng, zhè dōu shì bùzhēng de shìshí."
   },
   {
    "zh": "环保目前仍是我们工作中的薄弱环节。",
    "vn": "Bảo vệ môi trường hiện vẫn là khâu yếu trong công việc của chúng ta.",
    "py": "Huánbǎo mùqián réng shì wǒmen gōngzuò zhōng de bóruò huánjié."
   },
   {
    "zh": "意志薄弱的人是经受不住艰苦生活中的种种考验的。",
    "vn": "Người ý chí yếu ớt thì không chịu nổi muôn vàn thử thách của cuộc sống gian khổ.",
    "py": "Yìzhì bóruò de rén shì jīngshòu bu zhù jiānkǔ shēnghuó zhōng de zhǒngzhǒng kǎoyàn de."
   }
  ],
  "colloFull": [
   {
    "zh": "相对薄弱",
    "vn": "tương đối yếu",
    "py": "Xiāngduì bóruò"
   },
   {
    "zh": "薄弱环节",
    "vn": "khâu yếu",
    "py": "Bóruò huánjié"
   },
   {
    "zh": "基础薄弱",
    "vn": "nền tảng yếu",
    "py": "Jīchǔ bóruò"
   },
   {
    "zh": "薄弱之处",
    "vn": "chỗ yếu",
    "py": "Bóruò zhī chù"
   },
   {
    "zh": "意志薄弱",
    "vn": "ý chí yếu ớt",
    "py": "Yìzhì bóruò"
   }
  ],
  "patterns": [
   {
    "s": "N + 相对 / 比较 + 薄弱",
    "m": "… còn tương đối yếu"
   },
   {
    "s": "薄弱 + 环节 / 之处",
    "m": "khâu / chỗ yếu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nền tảng ngữ pháp của em hơi yếu, cứ thử làm thêm vài bài tập cơ bản xem.",
    "answer": "你的语法基础比较薄弱，不妨多做一些基础练习。",
    "note": "基础薄弱; ôn 不妨 (顶石 Bài 2).",
    "pair": "基础薄弱",
    "answerPy": "Nǐ de yǔfǎ jīchǔ bǐjiào bóruò, bùfáng duō zuò yìxiē jīchǔ liànxí."
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn nâng cao thành tích, trước hết phải tìm cho trúng khâu yếu của mình.",
    "answer": "要想提高成绩，首先要找准自己的薄弱环节。",
    "note": "找准 (điểm 7: V + 准) + 薄弱环节.",
    "pair": "找准……薄弱环节",
    "answerPy": "Yào xiǎng tígāo chéngjì, shǒuxiān yào zhǎo zhǔn zìjǐ de bóruò huánjié."
   }
  ],
  "n": 25,
  "lesson": 1,
  "ex_zh": "农村的基础设施相对落后，教育、医疗等公共性服务相对薄弱，况且农业生产高投入、低回报，效益不彰，这都是不争的事实。",
  "ex_py": "Nóngcūn de jīchǔ shèshī xiāngduì luòhòu, jiàoyù, yīliáo děng gōnggòngxìng fúwù xiāngduì bóruò, kuàngqiě nóngyè shēngchǎn gāo tóurù, dī huíbào, xiàoyì bù zhāng, zhè dōu shì bùzhēng de shìshí.",
  "ex_vn": "Cơ sở hạ tầng ở nông thôn tương đối lạc hậu, các dịch vụ công như giáo dục, y tế còn khá yếu kém, hơn nữa sản xuất nông nghiệp đầu tư cao mà lợi nhuận thấp, hiệu quả mờ nhạt — đó đều là những sự thật không thể chối cãi."
 },
 {
  "zh": "况且",
  "py": "kuàngqiě",
  "pos": "Liên từ",
  "vn": "hơn nữa, vả lại",
  "hv": "huống thả",
  "em": "➕",
  "explain": [
   "Dùng ở đầu phân câu sau, biểu thị tăng tiến thêm một tầng (用在后一分句前面，表示更进一层): nêu thêm một lý do bổ sung để củng cố kết luận. Xem điểm ngữ pháp 5.",
   "Chữ 况 là “huống” trong “huống hồ”, nhưng 况且 chủ yếu chỉ bổ sung lý do = 而且, 再说. Ý “huống chi là…” trong câu so sánh, phản vấn phải dùng 何况. Sau 况且 hay có 又 / 也 / 还: 况且他也没有经验."
  ],
  "usage": "Lý do 1，况且 + lý do 2 (+ kết luận). Văn viết hơn 再说; không dùng để nối hai danh từ.",
  "collo": [
   "况且……也……",
   "况且……又……",
   "况且还……",
   "况且，……"
  ],
  "exList": [
   {
    "zh": "农村的基础设施相对落后，教育、医疗等公共性服务相对薄弱，况且农业生产高投入、低回报，效益不彰，这都是不争的事实。",
    "vn": "Cơ sở hạ tầng ở nông thôn tương đối lạc hậu, các dịch vụ công như giáo dục, y tế còn khá yếu kém, hơn nữa sản xuất nông nghiệp đầu tư cao mà lợi nhuận thấp, hiệu quả mờ nhạt — đó đều là những sự thật không thể chối cãi.",
    "py": "Nóngcūn de jīchǔ shèshī xiāngduì luòhòu, jiàoyù, yīliáo děng gōnggòngxìng fúwù xiāngduì bóruò, kuàngqiě nóngyè shēngchǎn gāo tóurù, dī huíbào, xiàoyì bù zhāng, zhè dōu shì bùzhēng de shìshí."
   },
   {
    "zh": "这件衣服太贵了，况且颜色我也不太喜欢，还是别买了。",
    "vn": "Cái áo này đắt quá, vả lại màu cũng không thích lắm, thôi đừng mua.",
    "py": "Zhè jiàn yīfu tài guì le, kuàngqiě yánsè wǒ yě bú tài xǐhuan, háishi bié mǎi le."
   },
   {
    "zh": "时间已经这么晚了，况且外面又在下雨，你今晚就住在这儿吧。",
    "vn": "Đã muộn thế này rồi, hơn nữa bên ngoài lại đang mưa, tối nay cậu ở lại đây đi.",
    "py": "Shíjiān yǐjīng zhème wǎn le, kuàngqiě wàimian yòu zài xiàyǔ, nǐ jīnwǎn jiù zhù zài zhèr ba."
   }
  ],
  "colloFull": [
   {
    "zh": "况且……也……",
    "vn": "vả lại… cũng…",
    "py": "Kuàngqiě…… yě……"
   },
   {
    "zh": "况且……又……",
    "vn": "hơn nữa… lại…",
    "py": "Kuàngqiě…… yòu……"
   },
   {
    "zh": "况且还……",
    "vn": "vả lại còn…",
    "py": "Kuàngqiě hái……"
   },
   {
    "zh": "况且，……",
    "vn": "vả lại, …",
    "py": "Kuàngqiě,……"
   },
   {
    "zh": "……，况且……，所以……",
    "vn": "…, hơn nữa…, nên…",
    "py": "……, Kuàngqiě……, suǒyǐ……"
   }
  ],
  "patterns": [
   {
    "s": "Lý do 1，况且 + lý do 2",
    "m": "…, vả lại …"
   },
   {
    "s": "况且 + chủ ngữ + 也 / 又 / 还……",
    "m": "hơn nữa … cũng / lại / còn …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tôi không muốn đi du lịch dịp Tết, người đông quá, hơn nữa vé máy bay cũng đắt gấp đôi.",
    "answer": "我不想春节去旅游，人太多，况且机票也贵了一倍。",
    "note": "况且 + 也; 贵了一倍 = đắt gấp đôi.",
    "pair": "况且……也……",
    "answerPy": "Wǒ bù xiǎng Chūnjié qù lǚyóu, rén tài duō, kuàngqiě jīpiào yě guì le yí bèi."
   },
   {
    "promptLang": "vi",
    "prompt": "Cậu ấy còn trẻ, hơn nữa lại chịu khó, nhất định sẽ làm tốt.",
    "answer": "他还年轻，况且又肯吃苦，一定能做好。",
    "note": "况且 + 又.",
    "pair": "况且……又……",
    "answerPy": "Tā hái niánqīng, kuàngqiě yòu kěn chīkǔ, yídìng néng zuòhǎo."
   }
  ],
  "n": 26,
  "lesson": 1,
  "ex_zh": "农村的基础设施相对落后，教育、医疗等公共性服务相对薄弱，况且农业生产高投入、低回报，效益不彰，这都是不争的事实。",
  "ex_py": "Nóngcūn de jīchǔ shèshī xiāngduì luòhòu, jiàoyù, yīliáo děng gōnggòngxìng fúwù xiāngduì bóruò, kuàngqiě nóngyè shēngchǎn gāo tóurù, dī huíbào, xiàoyì bù zhāng, zhè dōu shì bùzhēng de shìshí.",
  "ex_vn": "Cơ sở hạ tầng ở nông thôn tương đối lạc hậu, các dịch vụ công như giáo dục, y tế còn khá yếu kém, hơn nữa sản xuất nông nghiệp đầu tư cao mà lợi nhuận thấp, hiệu quả mờ nhạt — đó đều là những sự thật không thể chối cãi."
 },
 {
  "zh": "不彰",
  "py": "bù zhāng",
  "pos": "Động từ",
  "vn": "không rõ rệt, mờ nhạt",
  "hv": "bất chương",
  "em": "🫥",
  "explain": [
   "Không rõ ràng, không minh bạch (不明显；不明确). 彰 = rõ ràng, hiển hiện (như 表彰 biểu dương, 彰显 làm nổi bật, 欲盖弥彰 càng che càng lộ). Sách cho: 效果不彰; 法纪不彰，任何人都将会是受害者 (kỷ cương pháp luật không nghiêm minh thì ai cũng sẽ là nạn nhân).",
   "Văn viết, sắc thái báo chí: 效益不彰 (hiệu quả kinh tế không rõ rệt), 成效不彰 (thành quả mờ nhạt). Khẩu ngữ nói 效果不明显. Trong bài: 农业生产高投入、低回报，效益不彰."
  ],
  "usage": "效果 / 效益 / 成效 / 法纪 + 不彰; thường đứng cuối câu làm vị ngữ. (từ mở rộng *)",
  "collo": [
   "效果不彰",
   "效益不彰",
   "成效不彰",
   "法纪不彰"
  ],
  "exList": [
   {
    "zh": "农村的基础设施相对落后，教育、医疗等公共性服务相对薄弱，况且农业生产高投入、低回报，效益不彰，这都是不争的事实。",
    "vn": "Cơ sở hạ tầng ở nông thôn tương đối lạc hậu, các dịch vụ công như giáo dục, y tế còn khá yếu kém, hơn nữa sản xuất nông nghiệp đầu tư cao mà lợi nhuận thấp, hiệu quả mờ nhạt — đó đều là những sự thật không thể chối cãi.",
    "py": "Nóngcūn de jīchǔ shèshī xiāngduì luòhòu, jiàoyù, yīliáo děng gōnggòngxìng fúwù xiāngduì bóruò, kuàngqiě nóngyè shēngchǎn gāo tóurù, dī huíbào, xiàoyì bù zhāng, zhè dōu shì bùzhēng de shìshí."
   },
   {
    "zh": "这项政策实施了三年，成效不彰，政府决定重新调整。",
    "vn": "Chính sách này thực hiện ba năm mà thành quả mờ nhạt, chính phủ quyết định điều chỉnh lại.",
    "py": "Zhè xiàng zhèngcè shíshī le sān nián, chéngxiào bù zhāng, zhèngfǔ juédìng chóngxīn tiáozhěng."
   },
   {
    "zh": "公司花了大笔钱做广告，可效果不彰，销量几乎没有变化。",
    "vn": "Công ty bỏ ra khoản tiền lớn làm quảng cáo nhưng hiệu quả không rõ rệt, doanh số hầu như không đổi.",
    "py": "Gōngsī huā le dà bǐ qián zuò guǎnggào, kě xiàoguǒ bù zhāng, xiāoliàng jīhū méiyǒu biànhuà."
   }
  ],
  "colloFull": [
   {
    "zh": "效果不彰",
    "vn": "hiệu quả không rõ",
    "py": "Xiàoguǒ bù zhāng"
   },
   {
    "zh": "效益不彰",
    "vn": "hiệu quả kinh tế thấp",
    "py": "Xiàoyì bù zhāng"
   },
   {
    "zh": "成效不彰",
    "vn": "thành quả mờ nhạt",
    "py": "Chéngxiào bù zhāng"
   },
   {
    "zh": "法纪不彰",
    "vn": "kỷ cương không nghiêm",
    "py": "Fǎjì bù zhāng"
   },
   {
    "zh": "政绩不彰",
    "vn": "thành tích cai quản mờ nhạt",
    "py": "Zhèngjì bù zhāng"
   }
  ],
  "patterns": [
   {
    "s": "效果 / 成效 + 不彰",
    "m": "hiệu quả không rõ rệt"
   },
   {
    "s": "……，效果不彰",
    "m": "…, nhưng hiệu quả mờ nhạt"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thuốc này uống nửa tháng mà hiệu quả không rõ, bác sĩ đề nghị đổi loại khác.",
    "answer": "这种药吃了半个月，效果不彰，医生建议换一种。",
    "note": "效果不彰 (văn viết) = 效果不明显 (khẩu ngữ).",
    "pair": "效果不彰",
    "answerPy": "Zhè zhǒng yào chī le bàn gè yuè, xiàoguǒ bù zhāng, yīshēng jiànyì huàn yì zhǒng."
   },
   {
    "promptLang": "vi",
    "prompt": "Đầu tư lớn mà hiệu quả mờ nhạt, dự án này khó tránh khỏi bị nghi ngờ.",
    "answer": "投入大而效益不彰，这个项目难免受到质疑。",
    "note": "Gần với câu bài khoá: 高投入……效益不彰.",
    "pair": "效益不彰",
    "answerPy": "Tóurù dà ér xiàoyì bù zhāng, zhège xiàngmù nánmiǎn shòudào zhìyí."
   }
  ],
  "n": 27,
  "lesson": 1,
  "ex_zh": "农村的基础设施相对落后，教育、医疗等公共性服务相对薄弱，况且农业生产高投入、低回报，效益不彰，这都是不争的事实。",
  "ex_py": "Nóngcūn de jīchǔ shèshī xiāngduì luòhòu, jiàoyù, yīliáo děng gōnggòngxìng fúwù xiāngduì bóruò, kuàngqiě nóngyè shēngchǎn gāo tóurù, dī huíbào, xiàoyì bù zhāng, zhè dōu shì bùzhēng de shìshí.",
  "ex_vn": "Cơ sở hạ tầng ở nông thôn tương đối lạc hậu, các dịch vụ công như giáo dục, y tế còn khá yếu kém, hơn nữa sản xuất nông nghiệp đầu tư cao mà lợi nhuận thấp, hiệu quả mờ nhạt — đó đều là những sự thật không thể chối cãi."
 },
 {
  "zh": "不争",
  "py": "bùzhēng",
  "pos": "Tính từ",
  "vn": "không thể chối cãi",
  "hv": "bất tranh",
  "em": "✅",
  "explain": [
   "Tính từ thuộc tính (属性词): không thể nghi ngờ, không cần tranh cãi (不容置疑的). Gần như chỉ dùng trong cụm 不争的事实 (sự thật không thể chối cãi) — sách 词语搭配: 不争的～事实.",
   "属性词 = loại tính từ chỉ đứng trước danh từ làm định ngữ, không làm vị ngữ, không nhận 很: không nói *这个事实很不争. Đồng nghĩa: 不容置疑, 无可争辩. Đừng nhầm với 不争气 (không ra gì, không biết phấn đấu)."
  ],
  "usage": "（这 / 已）是 + （一个）+ 不争的事实. (từ mở rộng *)",
  "collo": [
   "不争的事实",
   "已是不争的事实",
   "一个不争的事实",
   "这是不争的事实"
  ],
  "exList": [
   {
    "zh": "农村的基础设施相对落后，教育、医疗等公共性服务相对薄弱，况且农业生产高投入、低回报，效益不彰，这都是不争的事实。",
    "vn": "Cơ sở hạ tầng ở nông thôn tương đối lạc hậu, các dịch vụ công như giáo dục, y tế còn khá yếu kém, hơn nữa sản xuất nông nghiệp đầu tư cao mà lợi nhuận thấp, hiệu quả mờ nhạt — đó đều là những sự thật không thể chối cãi.",
    "py": "Nóngcūn de jīchǔ shèshī xiāngduì luòhòu, jiàoyù, yīliáo děng gōnggòngxìng fúwù xiāngduì bóruò, kuàngqiě nóngyè shēngchǎn gāo tóurù, dī huíbào, xiàoyì bù zhāng, zhè dōu shì bùzhēng de shìshí."
   },
   {
    "zh": "几乎每个生态系统中都存在微塑料碎片，微塑料污染已是一个不争的事实。",
    "vn": "Hầu như hệ sinh thái nào cũng có mảnh vi nhựa, ô nhiễm vi nhựa đã là một sự thật không thể chối cãi.",
    "py": "Jīhū měi gè shēngtài xìtǒng zhōng dōu cúnzài wēi sùliào suìpiàn, wēi sùliào wūrǎn yǐ shì yí gè bùzhēng de shìshí."
   },
   {
    "zh": "两性间存在的差异是不争的事实，但这并不能成为某些人制造性别对立的借口。",
    "vn": "Khác biệt giữa hai giới là sự thật không thể chối cãi, nhưng đó không thể là cái cớ để một số người gây đối lập giới tính.",
    "py": "Liǎng xìng jiān cúnzài de chāyì shì bùzhēng de shìshí, dàn zhè bìng bù néng chéngwéi mǒuxiē rén zhìzào xìngbié duìlì de jièkǒu."
   }
  ],
  "colloFull": [
   {
    "zh": "不争的事实",
    "vn": "sự thật không thể chối cãi",
    "py": "Bùzhēng de shìshí"
   },
   {
    "zh": "已是不争的事实",
    "vn": "đã là sự thật hiển nhiên",
    "py": "Yǐ shì bùzhēng de shìshí"
   },
   {
    "zh": "一个不争的事实",
    "vn": "một sự thật không thể chối cãi",
    "py": "Yí gè bùzhēng de shìshí"
   },
   {
    "zh": "这是不争的事实",
    "vn": "đây là điều không cần bàn cãi",
    "py": "Zhè shì bùzhēng de shìshí"
   },
   {
    "zh": "成为不争的事实",
    "vn": "trở thành sự thật không thể phủ nhận",
    "py": "Chéngwéi bùzhēng de shìshí"
   }
  ],
  "patterns": [
   {
    "s": "（这）是 + 不争的事实",
    "m": "đây là sự thật không thể chối cãi"
   },
   {
    "s": "已（经）成为 + 不争的事实",
    "m": "đã trở thành sự thật hiển nhiên"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Dân số già hoá đã là sự thật không thể chối cãi, chúng ta phải sớm chuẩn bị.",
    "answer": "人口老龄化已是不争的事实，我们必须早做准备。",
    "note": "已是不争的事实.",
    "pair": "不争的事实",
    "answerPy": "Rénkǒu lǎolínghuà yǐ shì bùzhēng de shìshí, wǒmen bìxū zǎo zuò zhǔnbèi."
   },
   {
    "promptLang": "vi",
    "prompt": "Giá nhà ở thành phố lớn quá cao là sự thật hiển nhiên, vậy mà người trẻ vẫn không ngừng đổ về.",
    "answer": "大城市房价过高是不争的事实，可年轻人还是不断涌入。",
    "note": "不争的事实 + 涌入 (từ mới).",
    "pair": "不争的事实",
    "answerPy": "Dà chéngshì fángjià guò gāo shì bùzhēng de shìshí, kě niánqīngrén háishi búduàn yǒngrù."
   }
  ],
  "n": 28,
  "lesson": 1,
  "ex_zh": "农村的基础设施相对落后，教育、医疗等公共性服务相对薄弱，况且农业生产高投入、低回报，效益不彰，这都是不争的事实。",
  "ex_py": "Nóngcūn de jīchǔ shèshī xiāngduì luòhòu, jiàoyù, yīliáo děng gōnggòngxìng fúwù xiāngduì bóruò, kuàngqiě nóngyè shēngchǎn gāo tóurù, dī huíbào, xiàoyì bù zhāng, zhè dōu shì bùzhēng de shìshí.",
  "ex_vn": "Cơ sở hạ tầng ở nông thôn tương đối lạc hậu, các dịch vụ công như giáo dục, y tế còn khá yếu kém, hơn nữa sản xuất nông nghiệp đầu tư cao mà lợi nhuận thấp, hiệu quả mờ nhạt — đó đều là những sự thật không thể chối cãi."
 },
 {
  "zh": "打拼",
  "py": "dǎpīn",
  "pos": "Động từ",
  "vn": "bươn chải, lăn lộn lập nghiệp",
  "hv": "đả bính",
  "em": "💪",
  "explain": [
   "Dốc sức làm, liều mình phấn đấu (努力去干，拼搏). Sách cho: 奋力打拼, 为生活而打拼. Gốc tiếng Mân Nam (Phúc Kiến, Đài Loan — có bài hát 《爱拼才会赢》), nay rất phổ biến.",
   "Thường không mang tân ngữ: 在外打拼 (bươn chải nơi đất khách), 在城市打拼; dùng như danh từ: 多年的打拼. Tiếng Việt: “bươn chải”, “lăn lộn”, “lập nghiệp”. Trong bài: 在城市多年的打拼."
  ],
  "usage": "在 + nơi + 打拼 / 为……而打拼 / 多年的打拼 / 独自打拼. (từ mở rộng *)",
  "collo": [
   "在外打拼",
   "奋力打拼",
   "为生活而打拼",
   "多年的打拼"
  ],
  "exList": [
   {
    "zh": "而他们自己，也因为在城市多年的打拼而习惯了城市的生活，已经不想再回归农村了。",
    "vn": "Còn bản thân họ, cũng vì bao năm bươn chải ở thành phố mà đã quen với cuộc sống đô thị, không muốn trở về nông thôn nữa.",
    "py": "Ér tāmen zìjǐ, yě yīnwèi zài chéngshì duō nián de dǎpīn ér xíguàn le chéngshì de shēnghuó, yǐjīng bù xiǎng zài huíguī nóngcūn le."
   },
   {
    "zh": "他十八岁就一个人来到胡志明市打拼，如今已经开了三家餐厅。",
    "vn": "Mười tám tuổi anh đã một mình vào TP. Hồ Chí Minh lập nghiệp, giờ đã mở được ba nhà hàng.",
    "py": "Tā shíbā suì jiù yí gè rén láidào Húzhìmíng Shì dǎpīn, rújīn yǐjīng kāi le sān jiā cāntīng."
   },
   {
    "zh": "在大城市打拼的年轻人，最怕的就是生病没人照顾。",
    "vn": "Người trẻ bươn chải ở thành phố lớn sợ nhất là ốm đau không ai chăm.",
    "py": "Zài dà chéngshì dǎpīn de niánqīngrén, zuì pà de jiùshì shēngbìng méi rén zhàogu."
   }
  ],
  "colloFull": [
   {
    "zh": "在外打拼",
    "vn": "bươn chải nơi đất khách",
    "py": "Zài wài dǎpīn"
   },
   {
    "zh": "奋力打拼",
    "vn": "dốc sức phấn đấu",
    "py": "Fènlì dǎpīn"
   },
   {
    "zh": "为生活而打拼",
    "vn": "bươn chải vì cuộc sống",
    "py": "Wèi shēnghuó ér dǎpīn"
   },
   {
    "zh": "多年的打拼",
    "vn": "bao năm lăn lộn",
    "py": "Duō nián de dǎpīn"
   },
   {
    "zh": "独自打拼",
    "vn": "một mình lập nghiệp",
    "py": "Dúzì dǎpīn"
   }
  ],
  "patterns": [
   {
    "s": "在 + nơi + 打拼",
    "m": "bươn chải ở …"
   },
   {
    "s": "为 + N + 而打拼",
    "m": "phấn đấu vì …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bao năm bươn chải đã giúp cô ấy trưởng thành hơn rất nhiều.",
    "answer": "多年的打拼让她成熟了很多。",
    "note": "打拼 dùng như danh từ: 多年的打拼.",
    "pair": "多年的打拼",
    "answerPy": "Duō nián de dǎpīn ràng tā chéngshú le hěn duō."
   },
   {
    "promptLang": "vi",
    "prompt": "Dù vất vả mấy, họ cũng muốn ở lại thành phố bươn chải vì tương lai của con cái.",
    "answer": "纵然再辛苦，他们也愿意留在城市，为孩子的未来而打拼。",
    "note": "纵然……也…… + 为……而打拼.",
    "pair": "为……而打拼",
    "answerPy": "Zòngrán zài xīnkǔ, tāmen yě yuànyì liú zài chéngshì, wèi háizi de wèilái ér dǎpīn."
   }
  ],
  "n": 29,
  "lesson": 1,
  "ex_zh": "而他们自己，也因为在城市多年的打拼而习惯了城市的生活，已经不想再回归农村了。",
  "ex_py": "Ér tāmen zìjǐ, yě yīnwèi zài chéngshì duō nián de dǎpīn ér xíguàn le chéngshì de shēnghuó, yǐjīng bù xiǎng zài huíguī nóngcūn le.",
  "ex_vn": "Còn bản thân họ, cũng vì bao năm bươn chải ở thành phố mà đã quen với cuộc sống đô thị, không muốn trở về nông thôn nữa."
 },
 {
  "zh": "回归",
  "py": "huíguī",
  "pos": "Động từ",
  "vn": "trở về, quay về (chốn cũ)",
  "hv": "hồi quy",
  "em": "🔁",
  "explain": [
   "Quay về chỗ cũ (回到原来的地方). Sách cho cụm: 回归祖国, 回归家园. Thường mang tân ngữ trừu tượng, trang trọng: 回归自然, 回归家庭, 回归正常, 回归校园.",
   "Văn viết; khẩu ngữ dùng 回到. Trong bài: 已经不想再回归农村了. “Hồi quy” trong tiếng Việt chủ yếu là thuật ngữ thống kê (回归分析 = phân tích hồi quy); nghĩa thường ngày thì dịch là “trở về”."
  ],
  "usage": "回归 + 祖国 / 家园 / 自然 / 家庭 / 正常 / 校园.",
  "collo": [
   "回归祖国",
   "回归家园",
   "回归自然",
   "回归家庭"
  ],
  "exList": [
   {
    "zh": "而他们自己，也因为在城市多年的打拼而习惯了城市的生活，已经不想再回归农村了。",
    "vn": "Còn bản thân họ, cũng vì bao năm bươn chải ở thành phố mà đã quen với cuộc sống đô thị, không muốn trở về nông thôn nữa.",
    "py": "Ér tāmen zìjǐ, yě yīnwèi zài chéngshì duō nián de dǎpīn ér xíguàn le chéngshì de shēnghuó, yǐjīng bù xiǎng zài huíguī nóngcūn le."
   },
   {
    "zh": "香港于1997年回归祖国，澳门于1999年回归。",
    "vn": "Hồng Kông trở về với Trung Quốc năm 1997, Ma Cao trở về năm 1999.",
    "py": "Xiānggǎng yú 1997 nián huíguī zǔguó, Àomén yú 1999 nián huíguī."
   },
   {
    "zh": "疫情结束后，人们的生活渐渐回归正常。",
    "vn": "Sau khi dịch bệnh kết thúc, cuộc sống của mọi người dần trở lại bình thường.",
    "py": "Yìqíng jiéshù hòu, rénmen de shēnghuó jiànjiàn huíguī zhèngcháng."
   }
  ],
  "colloFull": [
   {
    "zh": "回归祖国",
    "vn": "trở về với tổ quốc",
    "py": "Huíguī zǔguó"
   },
   {
    "zh": "回归家园",
    "vn": "trở về quê nhà",
    "py": "Huíguī jiāyuán"
   },
   {
    "zh": "回归自然",
    "vn": "trở về với thiên nhiên",
    "py": "Huíguī zìrán"
   },
   {
    "zh": "回归家庭",
    "vn": "quay về với gia đình",
    "py": "Huíguī jiātíng"
   },
   {
    "zh": "回归正常",
    "vn": "trở lại bình thường",
    "py": "Huíguī zhèngcháng"
   }
  ],
  "patterns": [
   {
    "s": "回归 + 祖国 / 家园",
    "m": "trở về tổ quốc / quê nhà"
   },
   {
    "s": "回归 + 自然 / 正常 / 家庭",
    "m": "trở về với thiên nhiên / bình thường / gia đình"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Kỳ nghỉ này tôi muốn tắt điện thoại, trở về với thiên nhiên.",
    "answer": "这个假期我想关掉手机，回归自然。",
    "note": "回归自然.",
    "pair": "回归自然",
    "answerPy": "Zhège jiàqī wǒ xiǎng guāndiào shǒujī, huíguī zìrán."
   },
   {
    "promptLang": "vi",
    "prompt": "Sau mười năm bôn ba nơi xa, cuối cùng anh ấy quyết định quay về với gia đình.",
    "answer": "在外奔波十年后，他终于决定回归家庭。",
    "note": "奔波 (顶石 Bài 3) + 回归家庭.",
    "pair": "回归家庭",
    "answerPy": "Zài wài bēnbō shí nián hòu, tā zhōngyú juédìng huíguī jiātíng."
   }
  ],
  "n": 30,
  "lesson": 1,
  "ex_zh": "而他们自己，也因为在城市多年的打拼而习惯了城市的生活，已经不想再回归农村了。",
  "ex_py": "Ér tāmen zìjǐ, yě yīnwèi zài chéngshì duō nián de dǎpīn ér xíguàn le chéngshì de shēnghuó, yǐjīng bù xiǎng zài huíguī nóngcūn le.",
  "ex_vn": "Còn bản thân họ, cũng vì bao năm bươn chải ở thành phố mà đã quen với cuộc sống đô thị, không muốn trở về nông thôn nữa."
 },
 {
  "zh": "破解",
  "py": "pòjiě",
  "pos": "Động từ",
  "vn": "giải mã; tháo gỡ, hoá giải",
  "hv": "phá giải",
  "em": "🔓",
  "explain": [
   "Giải mã; giải quyết (破译；解决). Sách 词语搭配: 破解农民工之困 / 难题 / 困局 / 密码. Nghĩa ① kỹ thuật: 破解密码 (bẻ khoá mật mã); nghĩa ② xã hội: 破解难题 (tháo gỡ vấn đề nan giải).",
   "So với 解决: 破解 nhấn vấn đề hóc búa, phải “phá” mới gỡ được; văn báo chí. Bài tập 趁热打铁 二 câu 5: 破解谜案 (phá giải vụ án bí ẩn) — không dùng 解除 (huỷ bỏ, gỡ bỏ: 解除合同) hay 解开 (cởi, mở: 解开绳子; dạng khả năng là 解不开). N + 之困 = cái khó của N (văn viết)."
  ],
  "usage": "破解 + 难题 / 困局 / 密码 / 谜案 / 之困.",
  "collo": [
   "破解难题",
   "破解困局",
   "破解密码",
   "破解农民工之困"
  ],
  "exList": [
   {
    "zh": "新生代农民工之困该如何破解？",
    "vn": "Cái khó của lao động nhập cư thế hệ mới nên tháo gỡ thế nào?",
    "py": "Xīnshēngdài nóngmíngōng zhī kùn gāi rúhé pòjiě?"
   },
   {
    "zh": "要从根本上破解劳资关系紧张的难题，就必须从制度创新入手。",
    "vn": "Muốn tháo gỡ tận gốc bài toán căng thẳng giữa chủ và thợ thì phải bắt đầu từ đổi mới thể chế.",
    "py": "Yào cóng gēnběn shàng pòjiě láozī guānxi jǐnzhāng de nántí, jiù bìxū cóng zhìdù chuàngxīn rùshǒu."
   },
   {
    "zh": "很多黑客并非依靠什么尖端技术，而只是通过分析用户的心理，就能破解密码。",
    "vn": "Nhiều hacker chẳng dựa vào công nghệ mũi nhọn gì cả, mà chỉ nhờ phân tích tâm lý người dùng là bẻ được mật khẩu.",
    "py": "Hěn duō hēikè bìngfēi yīkào shénme jiānduān jìshù, ér zhǐshì tōngguò fēnxī yònghù de xīnlǐ, jiù néng pòjiě mìmǎ."
   }
  ],
  "colloFull": [
   {
    "zh": "破解难题",
    "vn": "tháo gỡ vấn đề nan giải",
    "py": "Pòjiě nántí"
   },
   {
    "zh": "破解困局",
    "vn": "phá thế bế tắc",
    "py": "Pòjiě kùnjú"
   },
   {
    "zh": "破解密码",
    "vn": "bẻ khoá mật mã",
    "py": "Pòjiě mìmǎ"
   },
   {
    "zh": "破解农民工之困",
    "vn": "gỡ khó cho lao động nhập cư",
    "py": "Pòjiě nóngmíngōng zhī kùn"
   },
   {
    "zh": "破解谜团",
    "vn": "giải mã bí ẩn",
    "py": "Pòjiě mítuán"
   }
  ],
  "patterns": [
   {
    "s": "破解 + 难题 / 困局 / 密码",
    "m": "tháo gỡ / bẻ khoá …"
   },
   {
    "s": "N + 之困 + 该如何破解？",
    "m": "cái khó của N nên gỡ thế nào?"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Để tháo gỡ bài toán “khó gửi trẻ”, thành phố đã mở thêm hai mươi trường mầm non công lập.",
    "answer": "为了破解“入托难”的问题，市里新开了二十所公立幼儿园。",
    "note": "破解 + vấn đề; 入托难 = khó gửi trẻ.",
    "pair": "破解……问题",
    "answerPy": "Wèile pòjiě “rù tuō nán” de wèntí, shì lǐ xīn kāi le èrshí suǒ gōnglì yòu'éryuán."
   },
   {
    "promptLang": "vi",
    "prompt": "Các nhà khoa học đến nay vẫn chưa giải mã được bí ẩn này.",
    "answer": "科学家们至今仍未破解这个谜团。",
    "note": "破解谜团.",
    "pair": "破解谜团",
    "answerPy": "Kēxuéjiāmen zhìjīn réng wèi pòjiě zhège mítuán."
   }
  ],
  "n": 31,
  "lesson": 1,
  "ex_zh": "新生代农民工之困该如何破解？",
  "ex_py": "Xīnshēngdài nóngmíngōng zhī kùn gāi rúhé pòjiě?",
  "ex_vn": "Cái khó của lao động nhập cư thế hệ mới nên tháo gỡ thế nào?"
 },
 {
  "zh": "过客",
  "py": "guòkè",
  "pos": "Danh từ",
  "vn": "khách qua đường",
  "hv": "quá khách",
  "em": "🧳",
  "explain": [
   "Khách qua đường; lữ khách (过路的客人；旅客). Câu sách: 我只是你生命中的一个过客 — anh chỉ là người qua đường trong đời em.",
   "Nghĩa bóng: người chỉ dừng chân tạm thời, không thuộc về nơi đó. Trong bài: 农民工一代 biết mình chỉ là 城市的“过客”. Tiếng Việt nói “khách qua đường”, “kẻ qua đường” rất tự nhiên."
  ],
  "usage": "（只是）……的（一个）过客 / 匆匆过客 / 人生过客. (từ mở rộng *)",
  "collo": [
   "城市的过客",
   "匆匆过客",
   "生命中的过客",
   "只是一个过客"
  ],
  "exList": [
   {
    "zh": "对大多数第一代农民工而言，他们清楚地知道自己只是城市的“过客”，他们来自农村，归宿也在农村，想赚了钱后回农村“落叶归根”。",
    "vn": "Với phần lớn lao động nhập cư thế hệ thứ nhất, họ biết rõ mình chỉ là “khách qua đường” của thành phố: họ đến từ nông thôn, chốn về cũng ở nông thôn, muốn kiếm được tiền rồi về làng “lá rụng về cội”.",
    "py": "Duì dàduōshù dì yí dài nóngmíngōng ér yán, tāmen qīngchu de zhīdao zìjǐ zhǐshì chéngshì de “guòkè”, tāmen láizì nóngcūn, guīsù yě zài nóngcūn, xiǎng zhuàn le qián hòu huí nóngcūn “luòyè-guīgēn”."
   },
   {
    "zh": "在这座旅游城市里，我们只是匆匆过客，很难真正了解当地人的生活。",
    "vn": "Ở thành phố du lịch này, chúng tôi chỉ là khách qua đường vội vã, khó mà thật sự hiểu cuộc sống người dân địa phương.",
    "py": "Zài zhè zuò lǚyóu chéngshì lǐ, wǒmen zhǐshì cōngcōng guòkè, hěn nán zhēnzhèng liǎojiě dāngdìrén de shēnghuó."
   },
   {
    "zh": "有些人只是你生命中的过客，不必为他们的离开太难过。",
    "vn": "Có những người chỉ là khách qua đường trong đời bạn, chẳng cần buồn quá vì họ rời đi.",
    "py": "Yǒuxiē rén zhǐshì nǐ shēngmìng zhōng de guòkè, búbì wèi tāmen de líkāi tài nánguò."
   }
  ],
  "colloFull": [
   {
    "zh": "城市的过客",
    "vn": "khách qua đường của thành phố",
    "py": "Chéngshì de guòkè"
   },
   {
    "zh": "匆匆过客",
    "vn": "kẻ qua đường vội vã",
    "py": "Cōngcōng guòkè"
   },
   {
    "zh": "生命中的过客",
    "vn": "người qua đường trong đời",
    "py": "Shēngmìng zhōng de guòkè"
   },
   {
    "zh": "只是一个过客",
    "vn": "chỉ là khách qua đường",
    "py": "Zhǐshì yí gè guòkè"
   },
   {
    "zh": "历史的过客",
    "vn": "khách qua đường của lịch sử",
    "py": "Lìshǐ de guòkè"
   }
  ],
  "patterns": [
   {
    "s": "（只是）+ N + 的过客",
    "m": "(chỉ là) khách qua đường của …"
   },
   {
    "s": "匆匆过客",
    "m": "kẻ qua đường vội vã"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ông ấy sống ở đây ba mươi năm mà vẫn thấy mình chỉ là khách qua đường.",
    "answer": "他在这里住了三十年，却依然觉得自己只是个过客。",
    "note": "只是个过客; 却依然 = vậy mà vẫn.",
    "pair": "过客",
    "answerPy": "Tā zài zhèli zhù le sānshí nián, què yīrán juéde zìjǐ zhǐshì gè guòkè."
   },
   {
    "promptLang": "vi",
    "prompt": "Trong mắt dân làng, những du khách ấy chỉ là khách qua đường, đến rồi lại đi.",
    "answer": "在村民眼里，那些游客只是一些过客，来了又走。",
    "note": "来了又走 = đến rồi lại đi.",
    "pair": "过客",
    "answerPy": "Zài cūnmín yǎn lǐ, nàxiē yóukè zhǐshì yìxiē guòkè, lái le yòu zǒu."
   }
  ],
  "n": 32,
  "lesson": 1,
  "ex_zh": "对大多数第一代农民工而言，他们清楚地知道自己只是城市的“过客”，他们来自农村，归宿也在农村，想赚了钱后回农村“落叶归根”。",
  "ex_py": "Duì dàduōshù dì yí dài nóngmíngōng ér yán, tāmen qīngchu de zhīdao zìjǐ zhǐshì chéngshì de “guòkè”, tāmen láizì nóngcūn, guīsù yě zài nóngcūn, xiǎng zhuàn le qián hòu huí nóngcūn “luòyè-guīgēn”.",
  "ex_vn": "Với phần lớn lao động nhập cư thế hệ thứ nhất, họ biết rõ mình chỉ là “khách qua đường” của thành phố: họ đến từ nông thôn, chốn về cũng ở nông thôn, muốn kiếm được tiền rồi về làng “lá rụng về cội”."
 },
 {
  "zh": "归宿",
  "py": "guīsù",
  "pos": "Danh từ",
  "vn": "chốn về, bến đỗ cuối cùng",
  "hv": "quy túc",
  "em": "🏡",
  "explain": [
   "Chỗ dừng chân cuối cùng của người hoặc sự vật; kết cục (人或事物的最终着落；结局). Câu sách rất đẹp: 河流的归宿是大海，落花的归宿是大地 — nơi về của sông là biển, nơi về của hoa rụng là đất.",
   "Đọc guīsù (宿 = sù, không đọc xiǔ). Hay gặp: 人生的归宿, 心灵的归宿, 找到好的归宿 (có được bến đỗ tốt, thường nói về hôn nhân). Trong bài: 他们来自农村，归宿也在农村."
  ],
  "usage": "N + 的归宿 / 找到（好的）归宿 / 最终的归宿 / 心灵的归宿.",
  "collo": [
   "最终的归宿",
   "人生的归宿",
   "心灵的归宿",
   "找到归宿"
  ],
  "exList": [
   {
    "zh": "对大多数第一代农民工而言，他们清楚地知道自己只是城市的“过客”，他们来自农村，归宿也在农村，想赚了钱后回农村“落叶归根”。",
    "vn": "Với phần lớn lao động nhập cư thế hệ thứ nhất, họ biết rõ mình chỉ là “khách qua đường” của thành phố: họ đến từ nông thôn, chốn về cũng ở nông thôn, muốn kiếm được tiền rồi về làng “lá rụng về cội”.",
    "py": "Duì dàduōshù dì yí dài nóngmíngōng ér yán, tāmen qīngchu de zhīdao zìjǐ zhǐshì chéngshì de “guòkè”, tāmen láizì nóngcūn, guīsù yě zài nóngcūn, xiǎng zhuàn le qián hòu huí nóngcūn “luòyè-guīgēn”."
   },
   {
    "zh": "对很多老人来说，故乡才是人生最终的归宿。",
    "vn": "Với nhiều người già, quê hương mới là bến đỗ cuối cùng của đời người.",
    "py": "Duì hěn duō lǎorén láishuō, gùxiāng cái shì rénshēng zuìzhōng de guīsù."
   },
   {
    "zh": "看到女儿找到了好的归宿，母亲终于放下心来。",
    "vn": "Thấy con gái có được bến đỗ tốt, người mẹ cuối cùng cũng yên lòng.",
    "py": "Kàndào nǚ'ér zhǎodào le hǎo de guīsù, mǔqīn zhōngyú fàngxià xīn lái."
   }
  ],
  "colloFull": [
   {
    "zh": "最终的归宿",
    "vn": "nơi về cuối cùng",
    "py": "Zuìzhōng de guīsù"
   },
   {
    "zh": "人生的归宿",
    "vn": "bến đỗ của đời người",
    "py": "Rénshēng de guīsù"
   },
   {
    "zh": "心灵的归宿",
    "vn": "nơi nương náu tâm hồn",
    "py": "Xīnlíng de guīsù"
   },
   {
    "zh": "找到归宿",
    "vn": "tìm được chốn về",
    "py": "Zhǎodào guīsù"
   },
   {
    "zh": "好的归宿",
    "vn": "bến đỗ tốt",
    "py": "Hǎo de guīsù"
   }
  ],
  "patterns": [
   {
    "s": "A 的归宿是 B",
    "m": "nơi về của A là B"
   },
   {
    "s": "找到 + （好的）归宿",
    "m": "tìm được bến đỗ (tốt)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Với người trẻ ngày nay, thành phố hay nông thôn mới là chốn về của họ? Câu trả lời không hoàn toàn giống nhau.",
    "answer": "对今天的年轻人来说，城市还是农村才是他们的归宿？答案不尽相同。",
    "note": "不尽相同 = không hoàn toàn giống (cùng họ với 不尽然 — 顶石 Bài 2).",
    "pair": "归宿",
    "answerPy": "Duì jīntiān de niánqīngrén láishuō, chéngshì háishi nóngcūn cái shì tāmen de guīsù? Dá'àn bú jìn xiāngtóng."
   },
   {
    "promptLang": "vi",
    "prompt": "Sách vở là nơi nương náu tâm hồn tôi.",
    "answer": "书籍是我心灵的归宿。",
    "note": "心灵的归宿.",
    "pair": "心灵的归宿",
    "answerPy": "Shūjí shì wǒ xīnlíng de guīsù."
   }
  ],
  "n": 33,
  "lesson": 1,
  "ex_zh": "对大多数第一代农民工而言，他们清楚地知道自己只是城市的“过客”，他们来自农村，归宿也在农村，想赚了钱后回农村“落叶归根”。",
  "ex_py": "Duì dàduōshù dì yí dài nóngmíngōng ér yán, tāmen qīngchu de zhīdao zìjǐ zhǐshì chéngshì de “guòkè”, tāmen láizì nóngcūn, guīsù yě zài nóngcūn, xiǎng zhuàn le qián hòu huí nóngcūn “luòyè-guīgēn”.",
  "ex_vn": "Với phần lớn lao động nhập cư thế hệ thứ nhất, họ biết rõ mình chỉ là “khách qua đường” của thành phố: họ đến từ nông thôn, chốn về cũng ở nông thôn, muốn kiếm được tiền rồi về làng “lá rụng về cội”."
 },
 {
  "zh": "接纳",
  "py": "jiēnà",
  "pos": "Động từ",
  "vn": "đón nhận, tiếp nhận; tiếp thu",
  "hv": "tiếp nạp",
  "em": "🤗",
  "explain": [
   "Tiếp thu, chấp nhận (采纳；接受). Sách 词语搭配: 接纳移民 / 观众 / 建议 / 他人 / 自己. Nghĩa ① tiếp nhận người vào một tổ chức, nơi chốn (接纳移民, 将接纳976户住户); ② tiếp thu ý kiến (接纳建议); ③ chấp nhận về tình cảm (接纳自己 — chấp nhận bản thân).",
   "Phân biệt (趁热打铁 二 câu 6): 接纳 + người / ý kiến (đón nhận); 采纳 chỉ + ý kiến, phương án (không nói *采纳移民); 采用 + phương pháp, kỹ thuật; 接待 + khách (tiếp đón). Trong bài: 不被城市所接纳 — không được thành phố đón nhận."
  ],
  "usage": "接纳 + 移民 / 新成员 / 建议 / 自己; 被……（所）接纳.",
  "collo": [
   "接纳移民",
   "接纳建议",
   "接纳他人",
   "接纳自己"
  ],
  "exList": [
   {
    "zh": "对于新生代农民工来说，他们向往城市，却不被城市所接纳；根在农村，却对农村日益疏远。",
    "vn": "Còn với lao động nhập cư thế hệ mới, họ khao khát thành phố nhưng không được thành phố đón nhận; gốc rễ ở nông thôn nhưng lại ngày càng xa cách với nông thôn.",
    "py": "Duìyú xīnshēngdài nóngmíngōng láishuō, tāmen xiàngwǎng chéngshì, què bú bèi chéngshì suǒ jiēnà; gēn zài nóngcūn, què duì nóngcūn rìyì shūyuǎn."
   },
   {
    "zh": "新楼盘总建筑面积超过13万平方米，将接纳976户住户。",
    "vn": "Dự án nhà ở mới có tổng diện tích xây dựng hơn 130.000 m², sẽ tiếp nhận 976 hộ dân.",
    "py": "Xīn lóupán zǒng jiànzhù miànjī chāoguò 13 wàn píngfāngmǐ, jiāng jiēnà 976 hù zhùhù."
   },
   {
    "zh": "我认为他没有理由不接纳我们如此真诚的建议。",
    "vn": "Tôi cho rằng anh ấy không có lý do gì để không tiếp thu đề xuất chân thành đến thế của chúng ta.",
    "py": "Wǒ rènwéi tā méiyǒu lǐyóu bù jiēnà wǒmen rúcǐ zhēnchéng de jiànyì."
   }
  ],
  "colloFull": [
   {
    "zh": "接纳移民",
    "vn": "tiếp nhận người nhập cư",
    "py": "Jiēnà yímín"
   },
   {
    "zh": "接纳建议",
    "vn": "tiếp thu đề xuất",
    "py": "Jiēnà jiànyì"
   },
   {
    "zh": "接纳他人",
    "vn": "chấp nhận người khác",
    "py": "Jiēnà tārén"
   },
   {
    "zh": "接纳自己",
    "vn": "chấp nhận bản thân",
    "py": "Jiēnà zìjǐ"
   },
   {
    "zh": "被社会接纳",
    "vn": "được xã hội đón nhận",
    "py": "Bèi shèhuì jiēnà"
   }
  ],
  "patterns": [
   {
    "s": "接纳 + người / ý kiến",
    "m": "đón nhận / tiếp thu …"
   },
   {
    "s": "被 + N + （所）接纳",
    "m": "được N đón nhận"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Học cách chấp nhận bản thân chưa hoàn hảo là bước đầu tiên để trưởng thành.",
    "answer": "学会接纳不完美的自己，是成长的第一步。",
    "note": "接纳自己.",
    "pair": "接纳自己",
    "answerPy": "Xuéhuì jiēnà bù wánměi de zìjǐ, shì chéngzhǎng de dì yí bù."
   },
   {
    "promptLang": "vi",
    "prompt": "Một thành phố cởi mở nên biết đón nhận những người từ khắp nơi đến.",
    "answer": "一座开放的城市应该接纳来自各地的人。",
    "note": "接纳 + người.",
    "pair": "接纳",
    "answerPy": "Yí zuò kāifàng de chéngshì yīnggāi jiēnà láizì gèdì de rén."
   }
  ],
  "n": 34,
  "lesson": 1,
  "ex_zh": "对于新生代农民工来说，他们向往城市，却不被城市所接纳；根在农村，却对农村日益疏远。",
  "ex_py": "Duìyú xīnshēngdài nóngmíngōng láishuō, tāmen xiàngwǎng chéngshì, què bú bèi chéngshì suǒ jiēnà; gēn zài nóngcūn, què duì nóngcūn rìyì shūyuǎn.",
  "ex_vn": "Còn với lao động nhập cư thế hệ mới, họ khao khát thành phố nhưng không được thành phố đón nhận; gốc rễ ở nông thôn nhưng lại ngày càng xa cách với nông thôn."
 },
 {
  "zh": "日益",
  "py": "rìyì",
  "pos": "Phó từ",
  "vn": "ngày càng, ngày một",
  "hv": "nhật ích",
  "em": "📈",
  "explain": [
   "Mức độ ngày một sâu hơn (程度一天比一天加深 / 一天比一天更加). Phó từ, đứng trước tính từ hoặc động từ hai âm tiết — sách 词语搭配: 日益疏远 / 好转 / 强盛 / 激烈 / 严重.",
   "Văn viết, trang trọng = 越来越 (khẩu ngữ). Không đi với từ đơn âm: không nói *日益好, *日益多 (phải nói 日益增多). So với 越发 (顶石 Bài 2): 越发 nhấn “càng hơn trước, thường do một nguyên nhân”, 日益 nhấn thay đổi đều đặn theo thời gian."
  ],
  "usage": "日益 + tính từ / động từ hai âm tiết (严重, 增加, 激烈, 好转, 疏远, 完善, 突出).",
  "collo": [
   "日益疏远",
   "日益好转",
   "日益严重",
   "日益激烈"
  ],
  "exList": [
   {
    "zh": "对于新生代农民工来说，他们向往城市，却不被城市所接纳；根在农村，却对农村日益疏远。",
    "vn": "Còn với lao động nhập cư thế hệ mới, họ khao khát thành phố nhưng không được thành phố đón nhận; gốc rễ ở nông thôn nhưng lại ngày càng xa cách với nông thôn.",
    "py": "Duìyú xīnshēngdài nóngmíngōng láishuō, tāmen xiàngwǎng chéngshì, què bú bèi chéngshì suǒ jiēnà; gēn zài nóngcūn, què duì nóngcūn rìyì shūyuǎn."
   },
   {
    "zh": "奶奶的病情日益好转，过几天就可以出院了。",
    "vn": "Bệnh tình của bà ngày càng chuyển biến tốt, vài hôm nữa là được ra viện.",
    "py": "Nǎinai de bìngqíng rìyì hǎozhuǎn, guò jǐ tiān jiù kěyǐ chūyuàn le."
   },
   {
    "zh": "该地区的空气污染日益严重，很多人外出都戴上口罩。",
    "vn": "Ô nhiễm không khí ở khu vực này ngày càng nghiêm trọng, nhiều người ra đường đều đeo khẩu trang.",
    "py": "Gāi dìqū de kōngqì wūrǎn rìyì yánzhòng, hěn duō rén wàichū dōu dàishang kǒuzhào."
   }
  ],
  "colloFull": [
   {
    "zh": "日益疏远",
    "vn": "ngày càng xa cách",
    "py": "Rìyì shūyuǎn"
   },
   {
    "zh": "日益好转",
    "vn": "ngày càng chuyển biến tốt",
    "py": "Rìyì hǎozhuǎn"
   },
   {
    "zh": "日益严重",
    "vn": "ngày càng nghiêm trọng",
    "py": "Rìyì yánzhòng"
   },
   {
    "zh": "日益激烈",
    "vn": "ngày càng gay gắt",
    "py": "Rìyì jīliè"
   },
   {
    "zh": "日益强盛",
    "vn": "ngày càng hùng mạnh",
    "py": "Rìyì qiáng shèng"
   }
  ],
  "patterns": [
   {
    "s": "日益 + Adj / V hai âm tiết",
    "m": "ngày càng …"
   },
   {
    "s": "N + 日益 + 增多 / 减少",
    "m": "N ngày càng tăng / giảm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cạnh tranh trong ngành ngày càng gay gắt, công ty nhỏ khó trụ nổi.",
    "answer": "行业竞争日益激烈，小公司很难生存下去。",
    "note": "日益激烈.",
    "pair": "日益激烈",
    "answerPy": "Hángyè jìngzhēng rìyì jīliè, xiǎo gōngsī hěn nán shēngcún xiàqu."
   },
   {
    "promptLang": "vi",
    "prompt": "Quan hệ giữa hai nước ngày càng mật thiết, khách du lịch qua lại cũng ngày một đông.",
    "answer": "两国关系日益密切，来往的游客也日益增多。",
    "note": "日益 + 密切 / 增多 (từ hai âm tiết).",
    "pair": "日益增多",
    "answerPy": "Liǎng guó guānxi rìyì mìqiè, láiwǎng de yóukè yě rìyì zēngduō."
   }
  ],
  "n": 35,
  "lesson": 1,
  "ex_zh": "对于新生代农民工来说，他们向往城市，却不被城市所接纳；根在农村，却对农村日益疏远。",
  "ex_py": "Duìyú xīnshēngdài nóngmíngōng láishuō, tāmen xiàngwǎng chéngshì, què bú bèi chéngshì suǒ jiēnà; gēn zài nóngcūn, què duì nóngcūn rìyì shūyuǎn.",
  "ex_vn": "Còn với lao động nhập cư thế hệ mới, họ khao khát thành phố nhưng không được thành phố đón nhận; gốc rễ ở nông thôn nhưng lại ngày càng xa cách với nông thôn."
 },
 {
  "zh": "疏远",
  "py": "shūyuǎn",
  "pos": "Động từ",
  "vn": "xa cách, lạnh nhạt; xa lánh",
  "hv": "sơ viễn",
  "em": "↔️",
  "explain": [
   "Không thân gần; quan hệ, tình cảm có khoảng cách (不亲近；关系、感情上有距离). Sách: 太久没见面，俩人的感情渐渐疏远了.",
   "Vừa dùng không tân ngữ (感情疏远了, 关系日益疏远), vừa mang tân ngữ = cố ý xa lánh ai (他故意疏远我). Cấu trúc trong bài: 对 + N + 日益疏远 (ngày càng xa cách với…). Trái nghĩa: 亲近, 亲密."
  ],
  "usage": "（A 和 B 的）关系 / 感情 + 疏远了; 疏远 + người; 对 + N + 疏远. (từ mở rộng *)",
  "collo": [
   "关系疏远",
   "感情疏远",
   "日益疏远",
   "故意疏远"
  ],
  "exList": [
   {
    "zh": "对于新生代农民工来说，他们向往城市，却不被城市所接纳；根在农村，却对农村日益疏远。",
    "vn": "Còn với lao động nhập cư thế hệ mới, họ khao khát thành phố nhưng không được thành phố đón nhận; gốc rễ ở nông thôn nhưng lại ngày càng xa cách với nông thôn.",
    "py": "Duìyú xīnshēngdài nóngmíngōng láishuō, tāmen xiàngwǎng chéngshì, què bú bèi chéngshì suǒ jiēnà; gēn zài nóngcūn, què duì nóngcūn rìyì shūyuǎn."
   },
   {
    "zh": "自从搬到外地以后，他和老同学们渐渐疏远了。",
    "vn": "Từ khi chuyển đi nơi khác, anh và bạn học cũ dần xa cách.",
    "py": "Zìcóng bāndào wàidì yǐhòu, tā hé lǎo tóngxuémen jiànjiàn shūyuǎn le."
   },
   {
    "zh": "不知道为什么，最近她总是故意疏远我。",
    "vn": "Không biết vì sao, dạo này cô ấy cứ cố ý xa lánh tôi.",
    "py": "Bù zhīdao wèishénme, zuìjìn tā zǒngshì gùyì shūyuǎn wǒ."
   }
  ],
  "colloFull": [
   {
    "zh": "关系疏远",
    "vn": "quan hệ xa cách",
    "py": "Guānxi shūyuǎn"
   },
   {
    "zh": "感情疏远",
    "vn": "tình cảm nhạt dần",
    "py": "Gǎnqíng shūyuǎn"
   },
   {
    "zh": "日益疏远",
    "vn": "ngày càng xa cách",
    "py": "Rìyì shūyuǎn"
   },
   {
    "zh": "故意疏远",
    "vn": "cố ý xa lánh",
    "py": "Gùyì shūyuǎn"
   },
   {
    "zh": "被朋友疏远",
    "vn": "bị bạn bè xa lánh",
    "py": "Bèi péngyou shūyuǎn"
   }
  ],
  "patterns": [
   {
    "s": "A 和 B（的关系）+ 疏远了",
    "m": "A và B xa cách"
   },
   {
    "s": "对 + N + 日益疏远",
    "m": "ngày càng xa cách với N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mải nhìn điện thoại, cả nhà ngồi chung một bàn mà quan hệ lại ngày càng xa cách.",
    "answer": "光顾着看手机，一家人坐在一张桌子旁，关系却日益疏远。",
    "note": "日益疏远 — gắn với chủ đề của đơn vị (mạng xã hội).",
    "pair": "日益疏远",
    "answerPy": "Guāng gù zhe kàn shǒujī, yì jiārén zuò zài yì zhāng zhuōzi páng, guānxi què rìyì shūyuǎn."
   },
   {
    "promptLang": "vi",
    "prompt": "Làm việc ở thành phố lâu rồi, tôi thấy mình ngày càng xa cách với quê hương.",
    "answer": "在城市工作久了，我觉得自己对家乡越来越疏远。",
    "note": "对……疏远.",
    "pair": "对……疏远",
    "answerPy": "Zài chéngshì gōngzuò jiǔ le, wǒ juéde zìjǐ duì jiāxiāng yuèláiyuè shūyuǎn."
   }
  ],
  "n": 36,
  "lesson": 1,
  "ex_zh": "对于新生代农民工来说，他们向往城市，却不被城市所接纳；根在农村，却对农村日益疏远。",
  "ex_py": "Duìyú xīnshēngdài nóngmíngōng láishuō, tāmen xiàngwǎng chéngshì, què bú bèi chéngshì suǒ jiēnà; gēn zài nóngcūn, què duì nóngcūn rìyì shūyuǎn.",
  "ex_vn": "Còn với lao động nhập cư thế hệ mới, họ khao khát thành phố nhưng không được thành phố đón nhận; gốc rễ ở nông thôn nhưng lại ngày càng xa cách với nông thôn."
 },
 {
  "zh": "定居",
  "py": "dìngjū",
  "pos": "Động từ",
  "vn": "định cư",
  "hv": "định cư",
  "em": "🏠",
  "explain": [
   "Ở lâu dài tại một nơi (在某个地方长期住下来). Sách: 回国定居, 定居北京.",
   "Từ li hợp (sách ghi dìng//jū): về lý có thể chen thành phần vào giữa (定了居), nhưng thường gặp nhất là 定居 + nơi chốn (定居北京), 在 + nơi + 定居 hoặc 定居在 + nơi. Hán Việt “định cư” trùng nghĩa hoàn toàn."
  ],
  "usage": "定居 + nơi / 在 + nơi + 定居 / 定居在 + nơi / 定居国外 / 回国定居 (sách ghi phiên âm dìng//jū — từ li hợp).",
  "collo": [
   "回国定居",
   "定居北京",
   "在城里定居",
   "定居国外"
  ],
  "exList": [
   {
    "zh": "从现实角度看，要想在城里定居，新生代农民工在劳有所得、住有所居、病有所医等方面还面临着诸多障碍。",
    "vn": "Nhìn từ góc độ thực tế, muốn định cư ở thành phố, lao động nhập cư thế hệ mới vẫn còn đối mặt với nhiều trở ngại ở các mặt như làm có thu nhập, có chỗ ở, ốm có nơi chữa.",
    "py": "Cóng xiànshí jiǎodù kàn, yào xiǎng zài chéng lǐ dìngjū, xīnshēngdài nóngmíngōng zài láo yǒu suǒ dé, zhù yǒu suǒ jū, bìng yǒu suǒ yī děng fāngmiàn hái miànlín zhe zhūduō zhàng'ài."
   },
   {
    "zh": "他在德国读完博士以后，就在柏林定居了。",
    "vn": "Học xong tiến sĩ ở Đức, anh ở lại định cư tại Berlin.",
    "py": "Tā zài Déguó dúwán bóshì yǐhòu, jiù zài Bólín dìngjū le."
   },
   {
    "zh": "退休后，老两口决定回国定居，陪伴家乡的亲人。",
    "vn": "Nghỉ hưu rồi, hai ông bà quyết định về nước định cư, ở bên người thân nơi quê nhà.",
    "py": "Tuìxiū hòu, lǎo liǎng kǒu juédìng huíguó dìngjū, péibàn jiāxiāng de qīnrén."
   }
  ],
  "colloFull": [
   {
    "zh": "回国定居",
    "vn": "về nước định cư",
    "py": "Huíguó dìngjū"
   },
   {
    "zh": "定居北京",
    "vn": "định cư ở Bắc Kinh",
    "py": "Dìngjū Běijīng"
   },
   {
    "zh": "在城里定居",
    "vn": "định cư ở thành phố",
    "py": "Zài chéng lǐ dìngjū"
   },
   {
    "zh": "定居国外",
    "vn": "định cư ở nước ngoài",
    "py": "Dìngjū guówài"
   },
   {
    "zh": "长期定居",
    "vn": "định cư lâu dài",
    "py": "Chángqī dìngjū"
   }
  ],
  "patterns": [
   {
    "s": "在 + nơi + 定居 / 定居 + nơi",
    "m": "định cư ở …"
   },
   {
    "s": "回国 / 移民 + 定居",
    "m": "về nước / di cư định cư"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhiều người Việt định cư ở nước ngoài vẫn giữ thói quen ăn Tết cổ truyền.",
    "answer": "很多定居国外的越南人仍然保留着过传统春节的习惯。",
    "note": "定居国外的 + 人.",
    "pair": "定居国外",
    "answerPy": "Hěn duō dìngjū guówài de Yuènánrén réngrán bǎoliú zhe guò chuántǒng Chūnjié de xíguàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn định cư ở Thượng Hải, trước hết phải giải quyết chuyện nhà ở.",
    "answer": "要想在上海定居，首先得解决住房问题。",
    "note": "要想……首先得…….",
    "pair": "在……定居",
    "answerPy": "Yào xiǎng zài Shànghǎi dìngjū, shǒuxiān děi jiějué zhùfáng wèntí."
   }
  ],
  "n": 37,
  "lesson": 1,
  "ex_zh": "从现实角度看，要想在城里定居，新生代农民工在劳有所得、住有所居、病有所医等方面还面临着诸多障碍。",
  "ex_py": "Cóng xiànshí jiǎodù kàn, yào xiǎng zài chéng lǐ dìngjū, xīnshēngdài nóngmíngōng zài láo yǒu suǒ dé, zhù yǒu suǒ jū, bìng yǒu suǒ yī děng fāngmiàn hái miànlín zhe zhūduō zhàng'ài.",
  "ex_vn": "Nhìn từ góc độ thực tế, muốn định cư ở thành phố, lao động nhập cư thế hệ mới vẫn còn đối mặt với nhiều trở ngại ở các mặt như làm có thu nhập, có chỗ ở, ốm có nơi chữa."
 },
 {
  "zh": "宏观",
  "py": "hóngguān",
  "pos": "Tính từ",
  "vn": "vĩ mô, tầm tổng thể",
  "hv": "hoành quan",
  "em": "🔭",
  "explain": [
   "Ở phạm vi lớn hoặc liên quan đến tổng thể (大范围或涉及整体的). Sách: 宏观经济 (kinh tế vĩ mô), 宏观调控 (điều tiết vĩ mô). Trái nghĩa: 微观 (vi mô).",
   "Lưu ý cho học sinh Việt: tiếng Việt nói “vĩ mô / vi mô” chứ không dùng âm Hán Việt “hoành quan”; gặp 宏观 cứ dịch “vĩ mô”, “tầm tổng thể”. Thường làm định ngữ (宏观的国家政策层面) hoặc trạng ngữ (从宏观上看)."
  ],
  "usage": "宏观 + 经济 / 调控 / 政策 / 层面; 从宏观上看 / 从宏观角度.",
  "collo": [
   "宏观经济",
   "宏观调控",
   "宏观层面",
   "从宏观上看"
  ],
  "exList": [
   {
    "zh": "无论是宏观的国家政策层面，还是每一个具体的解决方案，都仍然存在许多有形无形的壁垒，还有很多瓶颈亟待打破。",
    "vn": "Dù là ở tầm chính sách vĩ mô của nhà nước hay ở từng phương án giải quyết cụ thể, đều vẫn tồn tại biết bao rào cản hữu hình và vô hình, còn nhiều điểm nghẽn đang cần gấp rút tháo gỡ.",
    "py": "Wúlùn shì hóngguān de guójiā zhèngcè céngmiàn, háishi měi yí gè jùtǐ de jiějué fāng'àn, dōu réngrán cúnzài xǔduō yǒuxíng wúxíng de bìlěi, hái yǒu hěn duō píngjǐng jídài dǎpò."
   },
   {
    "zh": "从宏观上看，今年的经济形势比去年稍稍好了一些。",
    "vn": "Nhìn ở tầm vĩ mô, tình hình kinh tế năm nay khá hơn năm ngoái một chút. (Ôn 稍稍 — 顶石 Bài 1)",
    "py": "Cóng hóngguān shàng kàn, jīnnián de jīngjì xíngshì bǐ qùnián shāoshāo hǎo le yìxiē."
   },
   {
    "zh": "为了稳定房价，政府加强了对房地产市场的宏观调控。",
    "vn": "Để bình ổn giá nhà, chính phủ tăng cường điều tiết vĩ mô thị trường bất động sản.",
    "py": "Wèile wěndìng fángjià, zhèngfǔ jiāqiáng le duì fángdìchǎn shìchǎng de hóngguān tiáokòng."
   }
  ],
  "colloFull": [
   {
    "zh": "宏观经济",
    "vn": "kinh tế vĩ mô",
    "py": "Hóngguān jīngjì"
   },
   {
    "zh": "宏观调控",
    "vn": "điều tiết vĩ mô",
    "py": "Hóngguān tiáokòng"
   },
   {
    "zh": "宏观层面",
    "vn": "tầm vĩ mô",
    "py": "Hóngguān céngmiàn"
   },
   {
    "zh": "从宏观上看",
    "vn": "nhìn ở tầm vĩ mô",
    "py": "Cóng hóngguān shàng kàn"
   },
   {
    "zh": "宏观与微观",
    "vn": "vĩ mô và vi mô",
    "py": "Hóngguān yǔ wēiguān"
   }
  ],
  "patterns": [
   {
    "s": "宏观 + 经济 / 调控 / 政策",
    "m": "… vĩ mô"
   },
   {
    "s": "从宏观上 / 角度 + 看",
    "m": "nhìn ở tầm vĩ mô"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Giải quyết vấn đề này vừa cần chính sách vĩ mô, vừa cần biện pháp cụ thể.",
    "answer": "解决这个问题既需要宏观政策，也需要具体措施。",
    "note": "既……也……; 宏观 ↔ 具体.",
    "pair": "宏观政策",
    "answerPy": "Jiějué zhège wèntí jì xūyào hóngguān zhèngcè, yě xūyào jùtǐ cuòshī."
   },
   {
    "promptLang": "vi",
    "prompt": "Em học kinh tế vĩ mô hay kinh tế vi mô?",
    "answer": "你学的是宏观经济学还是微观经济学？",
    "note": "宏观 ↔ 微观: vĩ mô ↔ vi mô.",
    "pair": "宏观 ↔ 微观",
    "answerPy": "Nǐ xué de shì hóngguān jīngjìxué háishi wēiguān jīngjìxué?"
   }
  ],
  "n": 38,
  "lesson": 1,
  "ex_zh": "无论是宏观的国家政策层面，还是每一个具体的解决方案，都仍然存在许多有形无形的壁垒，还有很多瓶颈亟待打破。",
  "ex_py": "Wúlùn shì hóngguān de guójiā zhèngcè céngmiàn, háishi měi yí gè jùtǐ de jiějué fāng'àn, dōu réngrán cúnzài xǔduō yǒuxíng wúxíng de bìlěi, hái yǒu hěn duō píngjǐng jídài dǎpò.",
  "ex_vn": "Dù là ở tầm chính sách vĩ mô của nhà nước hay ở từng phương án giải quyết cụ thể, đều vẫn tồn tại biết bao rào cản hữu hình và vô hình, còn nhiều điểm nghẽn đang cần gấp rút tháo gỡ."
 },
 {
  "zh": "壁垒",
  "py": "bìlěi",
  "pos": "Danh từ",
  "vn": "rào cản, hàng rào; thành luỹ",
  "hv": "bích luỹ",
  "em": "🚧",
  "explain": [
   "Nghĩa gốc: tường luỹ quân sự. Nghĩa bóng (sách): ranh giới và trở ngại giữa những sự vật đối lập (比喻对立事物的界限和障碍): 市场壁垒 (rào cản thị trường).",
   "Báo chí kinh tế hay dùng: 贸易壁垒 (rào cản thương mại), 技术壁垒, 打破壁垒, 设置壁垒. Trong bài: 许多有形无形的壁垒 — biết bao rào cản hữu hình và vô hình (hộ khẩu, giá nhà, định kiến…). Tiếng Việt dùng “rào cản” tự nhiên hơn “bích luỹ”."
  ],
  "usage": "打破 / 消除 / 设置 + 壁垒; 贸易 / 技术 / 市场 + 壁垒. (từ mở rộng *)",
  "collo": [
   "市场壁垒",
   "贸易壁垒",
   "打破壁垒",
   "设置壁垒"
  ],
  "exList": [
   {
    "zh": "无论是宏观的国家政策层面，还是每一个具体的解决方案，都仍然存在许多有形无形的壁垒，还有很多瓶颈亟待打破。",
    "vn": "Dù là ở tầm chính sách vĩ mô của nhà nước hay ở từng phương án giải quyết cụ thể, đều vẫn tồn tại biết bao rào cản hữu hình và vô hình, còn nhiều điểm nghẽn đang cần gấp rút tháo gỡ.",
    "py": "Wúlùn shì hóngguān de guójiā zhèngcè céngmiàn, háishi měi yí gè jùtǐ de jiějué fāng'àn, dōu réngrán cúnzài xǔduō yǒuxíng wúxíng de bìlěi, hái yǒu hěn duō píngjǐng jídài dǎpò."
   },
   {
    "zh": "两国签署了自由贸易协定，大大降低了贸易壁垒。",
    "vn": "Hai nước ký hiệp định thương mại tự do, giảm mạnh các rào cản thương mại.",
    "py": "Liǎng guó qiānshǔ le zìyóu màoyì xiédìng, dàdà jiàngdī le màoyì bìlěi."
   },
   {
    "zh": "语言不通往往是外国人融入当地社会的第一道壁垒。",
    "vn": "Bất đồng ngôn ngữ thường là rào cản đầu tiên khi người nước ngoài hoà nhập xã hội sở tại.",
    "py": "Yǔyán bù tōng wǎngwǎng shì wàiguórén róngrù dāngdì shèhuì de dì yí dào bìlěi."
   }
  ],
  "colloFull": [
   {
    "zh": "市场壁垒",
    "vn": "rào cản thị trường",
    "py": "Shìchǎng bìlěi"
   },
   {
    "zh": "贸易壁垒",
    "vn": "rào cản thương mại",
    "py": "Màoyì bìlěi"
   },
   {
    "zh": "打破壁垒",
    "vn": "phá bỏ rào cản",
    "py": "Dǎpò bìlěi"
   },
   {
    "zh": "设置壁垒",
    "vn": "dựng rào cản",
    "py": "Shèzhì bìlěi"
   },
   {
    "zh": "有形无形的壁垒",
    "vn": "rào cản hữu hình và vô hình",
    "py": "Yǒuxíng wúxíng de bìlěi"
   }
  ],
  "patterns": [
   {
    "s": "打破 / 消除 + 壁垒",
    "m": "phá bỏ rào cản"
   },
   {
    "s": "……是 + 第一道壁垒",
    "m": "… là rào cản đầu tiên"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thanh niên nông thôn muốn ở lại thành phố vẫn phải vượt qua nhiều rào cản vô hình.",
    "answer": "农村青年想留在城市，还要跨越许多无形的壁垒。",
    "note": "跨越壁垒; 有形 ↔ 无形.",
    "pair": "无形的壁垒",
    "answerPy": "Nóngcūn qīngnián xiǎng liú zài chéngshì, hái yào kuàyuè xǔduō wúxíng de bìlěi."
   },
   {
    "promptLang": "vi",
    "prompt": "Doanh nghiệp nước ngoài phàn nàn rằng rào cản của thị trường này quá cao.",
    "answer": "外国企业抱怨这个市场的壁垒太高。",
    "note": "N + 的壁垒 + 高.",
    "pair": "壁垒",
    "answerPy": "Wàiguó qǐyè bàoyuàn zhège shìchǎng de bìlěi tài gāo."
   }
  ],
  "n": 39,
  "lesson": 1,
  "ex_zh": "无论是宏观的国家政策层面，还是每一个具体的解决方案，都仍然存在许多有形无形的壁垒，还有很多瓶颈亟待打破。",
  "ex_py": "Wúlùn shì hóngguān de guójiā zhèngcè céngmiàn, háishi měi yí gè jùtǐ de jiějué fāng'àn, dōu réngrán cúnzài xǔduō yǒuxíng wúxíng de bìlěi, hái yǒu hěn duō píngjǐng jídài dǎpò.",
  "ex_vn": "Dù là ở tầm chính sách vĩ mô của nhà nước hay ở từng phương án giải quyết cụ thể, đều vẫn tồn tại biết bao rào cản hữu hình và vô hình, còn nhiều điểm nghẽn đang cần gấp rút tháo gỡ."
 },
 {
  "zh": "瓶颈",
  "py": "píngjǐng",
  "pos": "Danh từ",
  "vn": "nút thắt cổ chai, điểm nghẽn",
  "hv": "bình cảnh",
  "em": "🍾",
  "explain": [
   "Nghĩa gốc: cổ chai. Nghĩa bóng (sách): nhân tố then chốt kìm hãm, khó vượt qua trong quá trình làm việc (比喻事情进行中难以突破的关键制约因素). Sách: 学者总会有遇到研究瓶颈的时候.",
   "Tiếng Việt cũng nói “nút thắt cổ chai”, “điểm nghẽn”. Hay đi với 遇到 / 突破 / 打破 / 进入 + 瓶颈, 瓶颈期 (giai đoạn chững lại). Trong bài: 很多瓶颈亟待打破 — nhiều điểm nghẽn đang cần gấp rút tháo gỡ."
  ],
  "usage": "遇到 / 突破 / 打破 + 瓶颈; 发展瓶颈 / 研究瓶颈 / 瓶颈期.",
  "collo": [
   "突破瓶颈",
   "遇到瓶颈",
   "发展瓶颈",
   "瓶颈期"
  ],
  "exList": [
   {
    "zh": "无论是宏观的国家政策层面，还是每一个具体的解决方案，都仍然存在许多有形无形的壁垒，还有很多瓶颈亟待打破。",
    "vn": "Dù là ở tầm chính sách vĩ mô của nhà nước hay ở từng phương án giải quyết cụ thể, đều vẫn tồn tại biết bao rào cản hữu hình và vô hình, còn nhiều điểm nghẽn đang cần gấp rút tháo gỡ.",
    "py": "Wúlùn shì hóngguān de guójiā zhèngcè céngmiàn, háishi měi yí gè jùtǐ de jiějué fāng'àn, dōu réngrán cúnzài xǔduō yǒuxíng wúxíng de bìlěi, hái yǒu hěn duō píngjǐng jídài dǎpò."
   },
   {
    "zh": "学汉语到了中级阶段，很多人都会进入瓶颈期，觉得自己没有进步。",
    "vn": "Học tiếng Trung đến trình độ trung cấp, nhiều người rơi vào giai đoạn chững lại, cảm thấy mình không tiến bộ.",
    "py": "Xué Hànyǔ dào le zhōngjí jiēduàn, hěn duō rén dōu huì jìnrù píngjǐngqī, juéde zìjǐ méiyǒu jìnbù."
   },
   {
    "zh": "人才短缺已经成为制约这家企业发展的最大瓶颈。",
    "vn": "Thiếu nhân tài đã trở thành nút thắt lớn nhất kìm hãm sự phát triển của doanh nghiệp này.",
    "py": "Réncái duǎnquē yǐjīng chéngwéi zhìyuē zhè jiā qǐyè fāzhǎn de zuìdà píngjǐng."
   }
  ],
  "colloFull": [
   {
    "zh": "突破瓶颈",
    "vn": "vượt qua nút thắt",
    "py": "Tūpò píngjǐng"
   },
   {
    "zh": "遇到瓶颈",
    "vn": "gặp điểm nghẽn",
    "py": "Yùdào píngjǐng"
   },
   {
    "zh": "发展瓶颈",
    "vn": "nút thắt phát triển",
    "py": "Fāzhǎn píngjǐng"
   },
   {
    "zh": "瓶颈期",
    "vn": "giai đoạn chững lại",
    "py": "Píngjǐngqī"
   },
   {
    "zh": "研究瓶颈",
    "vn": "bế tắc trong nghiên cứu",
    "py": "Yánjiū píngjǐng"
   }
  ],
  "patterns": [
   {
    "s": "遇到 / 突破 + 瓶颈",
    "m": "gặp / vượt qua điểm nghẽn"
   },
   {
    "s": "……成为 + 制约……的瓶颈",
    "m": "… trở thành nút thắt kìm hãm …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Viết luận văn gặp bế tắc thì cứ ra ngoài đi dạo cho thoải mái đầu óc.",
    "answer": "写论文遇到瓶颈的时候，不妨出去散散步，放松一下。",
    "note": "遇到瓶颈; ôn 不妨 (顶石 Bài 2).",
    "pair": "遇到瓶颈",
    "answerPy": "Xiě lùnwén yùdào píngjǐng de shíhou, bùfáng chūqu sàn sànbù, fàngsōng yíxià."
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn vượt qua điểm nghẽn này, chỉ dựa vào chăm chỉ là không đủ.",
    "answer": "要突破这个瓶颈，光靠勤奋是不够的。",
    "note": "突破瓶颈; 光靠……是不够的.",
    "pair": "突破瓶颈",
    "answerPy": "Yào tūpò zhège píngjǐng, guāng kào qínfèn shì bú gòu de."
   }
  ],
  "n": 40,
  "lesson": 1,
  "ex_zh": "无论是宏观的国家政策层面，还是每一个具体的解决方案，都仍然存在许多有形无形的壁垒，还有很多瓶颈亟待打破。",
  "ex_py": "Wúlùn shì hóngguān de guójiā zhèngcè céngmiàn, háishi měi yí gè jùtǐ de jiějué fāng'àn, dōu réngrán cúnzài xǔduō yǒuxíng wúxíng de bìlěi, hái yǒu hěn duō píngjǐng jídài dǎpò.",
  "ex_vn": "Dù là ở tầm chính sách vĩ mô của nhà nước hay ở từng phương án giải quyết cụ thể, đều vẫn tồn tại biết bao rào cản hữu hình và vô hình, còn nhiều điểm nghẽn đang cần gấp rút tháo gỡ."
 },
 {
  "zh": "亟",
  "py": "jí",
  "pos": "Phó từ",
  "vn": "gấp, cấp bách",
  "hv": "cức",
  "em": "⚡",
  "explain": [
   "Một cách gấp rút, cấp bách (急迫地). Sách: 亟待恢复, 亟须开发. Văn viết rất trang trọng, chủ yếu gặp trong 亟待 (đang cần gấp được…) và 亟须 / 亟需 (cần gấp).",
   "Đọc jí (thanh 2) — đừng nhầm với chữ 极 jí (cực kỳ). 亟待 + động từ hai âm tiết (解决 / 打破 / 改善 / 加强), chủ ngữ là vấn đề cần xử lý: 这个问题亟待解决. Trong bài: 很多瓶颈亟待打破."
  ],
  "usage": "亟待 + V hai âm tiết (解决, 改善, 加强, 打破); 亟须 + V. (từ mở rộng *)",
  "collo": [
   "亟待解决",
   "亟待改善",
   "亟待打破",
   "亟须加强"
  ],
  "exList": [
   {
    "zh": "无论是宏观的国家政策层面，还是每一个具体的解决方案，都仍然存在许多有形无形的壁垒，还有很多瓶颈亟待打破。",
    "vn": "Dù là ở tầm chính sách vĩ mô của nhà nước hay ở từng phương án giải quyết cụ thể, đều vẫn tồn tại biết bao rào cản hữu hình và vô hình, còn nhiều điểm nghẽn đang cần gấp rút tháo gỡ.",
    "py": "Wúlùn shì hóngguān de guójiā zhèngcè céngmiàn, háishi měi yí gè jùtǐ de jiějué fāng'àn, dōu réngrán cúnzài xǔduō yǒuxíng wúxíng de bìlěi, hái yǒu hěn duō píngjǐng jídài dǎpò."
   },
   {
    "zh": "山区学校的教学条件亟待改善，很多教室连电脑都没有。",
    "vn": "Điều kiện dạy học ở trường miền núi cần được cải thiện gấp, nhiều phòng học đến máy tính cũng không có.",
    "py": "Shānqū xuéxiào de jiàoxué tiáojiàn jídài gǎishàn, hěn duō jiàoshì lián diànnǎo dōu méiyǒu."
   },
   {
    "zh": "城市交通拥堵问题亟待解决，否则会严重影响经济发展。",
    "vn": "Vấn đề ùn tắc giao thông đô thị cần giải quyết gấp, nếu không sẽ ảnh hưởng nghiêm trọng đến phát triển kinh tế.",
    "py": "Chéngshì jiāotōng yōngdǔ wèntí jídài jiějué, fǒuzé huì yánzhòng yǐngxiǎng jīngjì fāzhǎn."
   }
  ],
  "colloFull": [
   {
    "zh": "亟待解决",
    "vn": "cần giải quyết gấp",
    "py": "Jídài jiějué"
   },
   {
    "zh": "亟待改善",
    "vn": "cần cải thiện gấp",
    "py": "Jídài gǎishàn"
   },
   {
    "zh": "亟待打破",
    "vn": "cần gấp rút phá bỏ",
    "py": "Jídài dǎpò"
   },
   {
    "zh": "亟须加强",
    "vn": "cần tăng cường gấp",
    "py": "Jíxū jiāqiáng"
   },
   {
    "zh": "亟待恢复",
    "vn": "cần khôi phục gấp",
    "py": "Jídài huīfù"
   }
  ],
  "patterns": [
   {
    "s": "N（问题）+ 亟待 + V",
    "m": "N cần được … gấp"
   },
   {
    "s": "亟须 + V",
    "m": "cần … gấp"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hệ thống chăm sóc người cao tuổi ở nông thôn đang cần hoàn thiện gấp.",
    "answer": "农村的养老体系亟待完善。",
    "note": "亟待 + 完善.",
    "pair": "亟待完善",
    "answerPy": "Nóngcūn de yǎnglǎo tǐxì jídài wánshàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Sau trận lũ, nhiều cây cầu cần được khôi phục gấp.",
    "answer": "洪水过后，很多桥梁亟待恢复。",
    "note": "亟待恢复 — cụm sách cho.",
    "pair": "亟待恢复",
    "answerPy": "Hóngshuǐ guòhòu, hěn duō qiáoliáng jídài huīfù."
   }
  ],
  "n": 41,
  "lesson": 1,
  "ex_zh": "无论是宏观的国家政策层面，还是每一个具体的解决方案，都仍然存在许多有形无形的壁垒，还有很多瓶颈亟待打破。",
  "ex_py": "Wúlùn shì hóngguān de guójiā zhèngcè céngmiàn, háishi měi yí gè jùtǐ de jiějué fāng'àn, dōu réngrán cúnzài xǔduō yǒuxíng wúxíng de bìlěi, hái yǒu hěn duō píngjǐng jídài dǎpò.",
  "ex_vn": "Dù là ở tầm chính sách vĩ mô của nhà nước hay ở từng phương án giải quyết cụ thể, đều vẫn tồn tại biết bao rào cản hữu hình và vô hình, còn nhiều điểm nghẽn đang cần gấp rút tháo gỡ."
 },
 {
  "zh": "纳入",
  "py": "nàrù",
  "pos": "Động từ",
  "vn": "đưa vào, quy vào",
  "hv": "nạp nhập",
  "em": "📥",
  "explain": [
   "Cho vào; quy vào (放进；归入). Thường dùng 将 / 把 + A + 纳入 + B (hệ thống, kế hoạch, danh sách); sách: 我们应该将行动纳入决策当中.",
   "Sách 词语搭配: 纳入发展规划 / 计划 / 体系 / 系统 / 名单 / 议题. Văn bản chính sách rất hay dùng; bị động: 被纳入…… (được đưa vào). Trong bài: 政府要将农民工群体纳入城市经济社会发展规划和公共政策体系."
  ],
  "usage": "将 / 把 + A + 纳入 + B; A + 被纳入 + B; 纳入 + 规划 / 计划 / 体系 / 名单 / 医保.",
  "collo": [
   "纳入规划",
   "纳入计划",
   "纳入体系",
   "纳入名单"
  ],
  "exList": [
   {
    "zh": "首先，政府要将农民工群体纳入城市经济社会发展规划和公共政策体系，在教育、住房、卫生、交通等公共服务方面加大财政投入，让新生代农民工能够共享城市发展带来的红利。",
    "vn": "Trước hết, nhà nước cần đưa nhóm lao động nhập cư vào quy hoạch phát triển kinh tế – xã hội và hệ thống chính sách công của thành phố, tăng đầu tư ngân sách cho các dịch vụ công như giáo dục, nhà ở, y tế, giao thông, để lao động nhập cư thế hệ mới được cùng hưởng thành quả mà sự phát triển của thành phố mang lại.",
    "py": "Shǒuxiān, zhèngfǔ yào jiāng nóngmíngōng qúntǐ nàrù chéngshì jīngjì shèhuì fāzhǎn guīhuà hé gōnggòng zhèngcè tǐxì, zài jiàoyù, zhùfáng, wèishēng, jiāotōng děng gōnggòng fúwù fāngmiàn jiādà cáizhèng tóurù, ràng xīnshēngdài nóngmíngōng nénggòu gòngxiǎng chéngshì fāzhǎn dàilái de hónglì."
   },
   {
    "zh": "政府将防治荒漠化作为国土整治的重点工程，纳入21世纪国民经济和社会发展计划。",
    "vn": "Chính phủ coi phòng chống sa mạc hoá là công trình trọng điểm của việc chỉnh trị lãnh thổ, đưa vào kế hoạch phát triển kinh tế quốc dân và xã hội thế kỷ 21.",
    "py": "Zhèngfǔ jiāng fángzhì huāngmòhuà zuòwéi guótǔ zhěngzhì de zhòngdiǎn gōngchéng, nàrù 21 shìjì guómín jīngjì hé shèhuì fāzhǎn jìhuà."
   },
   {
    "zh": "2021年有18种抗肿瘤药物被纳入国家医保药品目录，为癌症患者带来了福音。",
    "vn": "Năm 2021 có 18 loại thuốc chống ung thư được đưa vào danh mục thuốc bảo hiểm y tế quốc gia, mang lại tin vui cho bệnh nhân ung thư.",
    "py": "2021 nián yǒu 18 zhǒng kàng zhǒngliú yàowù bèi nàrù guójiā yībǎo yàopǐn mùlù, wèi áizhèng huànzhě dàilái le fúyīn."
   }
  ],
  "colloFull": [
   {
    "zh": "纳入规划",
    "vn": "đưa vào quy hoạch",
    "py": "Nàrù guīhuà"
   },
   {
    "zh": "纳入计划",
    "vn": "đưa vào kế hoạch",
    "py": "Nàrù jìhuà"
   },
   {
    "zh": "纳入体系",
    "vn": "đưa vào hệ thống",
    "py": "Nàrù tǐxì"
   },
   {
    "zh": "纳入名单",
    "vn": "đưa vào danh sách",
    "py": "Nàrù míngdān"
   },
   {
    "zh": "纳入医保",
    "vn": "đưa vào bảo hiểm y tế",
    "py": "Nàrù yībǎo"
   }
  ],
  "patterns": [
   {
    "s": "将 / 把 + A + 纳入 + B",
    "m": "đưa A vào B"
   },
   {
    "s": "A + 被纳入 + B",
    "m": "A được đưa vào B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trường đã đưa môn bơi vào chương trình học bắt buộc.",
    "answer": "学校已经把游泳纳入必修课程。",
    "note": "把 + A + 纳入 + B.",
    "pair": "把……纳入……",
    "answerPy": "Xuéxiào yǐjīng bǎ yóuyǒng nàrù bìxiū kèchéng."
   },
   {
    "promptLang": "vi",
    "prompt": "Ở một số nước, tiếng Trung đã được đưa vào danh sách môn thi tốt nghiệp.",
    "answer": "在一些国家，汉语已经被纳入毕业考试科目。",
    "note": "被纳入.",
    "pair": "被纳入",
    "answerPy": "Zài yìxiē guójiā, Hànyǔ yǐjīng bèi nàrù bìyè kǎoshì kēmù."
   }
  ],
  "n": 42,
  "lesson": 1,
  "ex_zh": "首先，政府要将农民工群体纳入城市经济社会发展规划和公共政策体系，在教育、住房、卫生、交通等公共服务方面加大财政投入，让新生代农民工能够共享城市发展带来的红利。",
  "ex_py": "Shǒuxiān, zhèngfǔ yào jiāng nóngmíngōng qúntǐ nàrù chéngshì jīngjì shèhuì fāzhǎn guīhuà hé gōnggòng zhèngcè tǐxì, zài jiàoyù, zhùfáng, wèishēng, jiāotōng děng gōnggòng fúwù fāngmiàn jiādà cáizhèng tóurù, ràng xīnshēngdài nóngmíngōng nénggòu gòngxiǎng chéngshì fāzhǎn dàilái de hónglì.",
  "ex_vn": "Trước hết, nhà nước cần đưa nhóm lao động nhập cư vào quy hoạch phát triển kinh tế – xã hội và hệ thống chính sách công của thành phố, tăng đầu tư ngân sách cho các dịch vụ công như giáo dục, nhà ở, y tế, giao thông, để lao động nhập cư thế hệ mới được cùng hưởng thành quả mà sự phát triển của thành phố mang lại."
 },
 {
  "zh": "财政",
  "py": "cáizhèng",
  "pos": "Danh từ",
  "vn": "tài chính nhà nước, ngân sách",
  "hv": "tài chính",
  "em": "💰",
  "explain": [
   "Hoạt động quản lý thu – chi tài sản của cơ quan nhà nước (政府部门对资财的收入与支出的管理活动). Sách: 财政支出 (chi ngân sách), 财政收入 (thu ngân sách).",
   "BẪY nhỏ: tiếng Việt “tài chính” rộng (cả tài chính doanh nghiệp, cá nhân), còn 财政 CHỈ là tài chính công của nhà nước. Ngành tài chính – ngân hàng = 金融; tài vụ công ty = 财务. Trong bài: 加大财政投入 = tăng đầu tư từ ngân sách."
  ],
  "usage": "财政 + 收入 / 支出 / 投入 / 补贴 / 赤字; 财政部 (Bộ Tài chính); 加大财政投入.",
  "collo": [
   "财政收入",
   "财政支出",
   "财政投入",
   "财政补贴"
  ],
  "exList": [
   {
    "zh": "首先，政府要将农民工群体纳入城市经济社会发展规划和公共政策体系，在教育、住房、卫生、交通等公共服务方面加大财政投入，让新生代农民工能够共享城市发展带来的红利。",
    "vn": "Trước hết, nhà nước cần đưa nhóm lao động nhập cư vào quy hoạch phát triển kinh tế – xã hội và hệ thống chính sách công của thành phố, tăng đầu tư ngân sách cho các dịch vụ công như giáo dục, nhà ở, y tế, giao thông, để lao động nhập cư thế hệ mới được cùng hưởng thành quả mà sự phát triển của thành phố mang lại.",
    "py": "Shǒuxiān, zhèngfǔ yào jiāng nóngmíngōng qúntǐ nàrù chéngshì jīngjì shèhuì fāzhǎn guīhuà hé gōnggòng zhèngcè tǐxì, zài jiàoyù, zhùfáng, wèishēng, jiāotōng děng gōnggòng fúwù fāngmiàn jiādà cáizhèng tóurù, ràng xīnshēngdài nóngmíngōng nénggòu gòngxiǎng chéngshì fāzhǎn dàilái de hónglì."
   },
   {
    "zh": "今年当地政府把三成的财政支出用在了教育和医疗上。",
    "vn": "Năm nay chính quyền địa phương dành ba phần mười chi ngân sách cho giáo dục và y tế.",
    "py": "Jīnnián dāngdì zhèngfǔ bǎ sān chéng de cáizhèng zhīchū yòng zài le jiàoyù hé yīliáo shàng."
   },
   {
    "zh": "旅游业的发展为这个小县城带来了可观的财政收入。",
    "vn": "Sự phát triển du lịch đã mang lại nguồn thu ngân sách đáng kể cho huyện nhỏ này.",
    "py": "Lǚyóuyè de fāzhǎn wéi zhège xiǎo xiànchéng dàilái le kěguān de cáizhèng shōurù."
   }
  ],
  "colloFull": [
   {
    "zh": "财政收入",
    "vn": "thu ngân sách",
    "py": "Cáizhèng shōurù"
   },
   {
    "zh": "财政支出",
    "vn": "chi ngân sách",
    "py": "Cáizhèng zhīchū"
   },
   {
    "zh": "财政投入",
    "vn": "đầu tư từ ngân sách",
    "py": "Cáizhèng tóurù"
   },
   {
    "zh": "财政补贴",
    "vn": "trợ cấp ngân sách",
    "py": "Cáizhèng bǔtiē"
   },
   {
    "zh": "财政赤字",
    "vn": "thâm hụt ngân sách",
    "py": "Cáizhèng chìzì"
   }
  ],
  "patterns": [
   {
    "s": "加大 + 财政投入",
    "m": "tăng đầu tư ngân sách"
   },
   {
    "s": "财政 + 收入 / 支出 / 补贴",
    "m": "thu / chi / trợ cấp ngân sách"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chi ngân sách quá lớn có thể dẫn đến thâm hụt ngân sách.",
    "answer": "财政支出过大，可能导致财政赤字。",
    "note": "财政支出 / 财政赤字.",
    "pair": "财政赤字",
    "answerPy": "Cáizhèng zhīchū guò dà, kěnéng dǎozhì cáizhèng chìzì."
   },
   {
    "promptLang": "vi",
    "prompt": "Chị ấy làm trong ngành tài chính ngân hàng, không phải ở Bộ Tài chính.",
    "answer": "她在金融行业工作，不是在财政部。",
    "note": "“Tài chính” ngân hàng = 金融; Bộ Tài chính = 财政部.",
    "pair": "金融 ≠ 财政",
    "answerPy": "Tā zài jīnróng hángyè gōngzuò, bú shì zài Cáizhèngbù."
   }
  ],
  "n": 43,
  "lesson": 1,
  "ex_zh": "首先，政府要将农民工群体纳入城市经济社会发展规划和公共政策体系，在教育、住房、卫生、交通等公共服务方面加大财政投入，让新生代农民工能够共享城市发展带来的红利。",
  "ex_py": "Shǒuxiān, zhèngfǔ yào jiāng nóngmíngōng qúntǐ nàrù chéngshì jīngjì shèhuì fāzhǎn guīhuà hé gōnggòng zhèngcè tǐxì, zài jiàoyù, zhùfáng, wèishēng, jiāotōng děng gōnggòng fúwù fāngmiàn jiādà cáizhèng tóurù, ràng xīnshēngdài nóngmíngōng nénggòu gòngxiǎng chéngshì fāzhǎn dàilái de hónglì.",
  "ex_vn": "Trước hết, nhà nước cần đưa nhóm lao động nhập cư vào quy hoạch phát triển kinh tế – xã hội và hệ thống chính sách công của thành phố, tăng đầu tư ngân sách cho các dịch vụ công như giáo dục, nhà ở, y tế, giao thông, để lao động nhập cư thế hệ mới được cùng hưởng thành quả mà sự phát triển của thành phố mang lại."
 },
 {
  "zh": "红利",
  "py": "hónglì",
  "pos": "Danh từ",
  "vn": "cổ tức, tiền chia lãi; (bóng) thành quả được hưởng",
  "hv": "hồng lợi",
  "em": "🎁",
  "explain": [
   "Lợi nhuận doanh nghiệp chia cho cổ đông, hoặc thù lao thêm chia cho công nhân viên; khoản thu thêm mà cá nhân trong đơn vị sản xuất tập thể được nhận (sách). Tiếng Việt: cổ tức, tiền chia lãi, tiền thưởng.",
   "Nghĩa bóng rất phổ biến trên báo: lợi ích mà một sự thay đổi mang lại — 人口红利 (lợi tức dân số), 改革红利, 政策红利, 发展红利. Trong bài: 共享城市发展带来的红利 = cùng hưởng thành quả phát triển của thành phố. 红 ở đây không phải “màu đỏ” mà là “tiền lãi, tiền thưởng”."
  ],
  "usage": "分红利 / 发红利 / 人口红利 / 改革红利 / 共享（发展）红利. (từ mở rộng *)",
  "collo": [
   "发展红利",
   "人口红利",
   "改革红利",
   "分红利"
  ],
  "exList": [
   {
    "zh": "首先，政府要将农民工群体纳入城市经济社会发展规划和公共政策体系，在教育、住房、卫生、交通等公共服务方面加大财政投入，让新生代农民工能够共享城市发展带来的红利。",
    "vn": "Trước hết, nhà nước cần đưa nhóm lao động nhập cư vào quy hoạch phát triển kinh tế – xã hội và hệ thống chính sách công của thành phố, tăng đầu tư ngân sách cho các dịch vụ công như giáo dục, nhà ở, y tế, giao thông, để lao động nhập cư thế hệ mới được cùng hưởng thành quả mà sự phát triển của thành phố mang lại.",
    "py": "Shǒuxiān, zhèngfǔ yào jiāng nóngmíngōng qúntǐ nàrù chéngshì jīngjì shèhuì fāzhǎn guīhuà hé gōnggòng zhèngcè tǐxì, zài jiàoyù, zhùfáng, wèishēng, jiāotōng děng gōnggòng fúwù fāngmiàn jiādà cáizhèng tóurù, ràng xīnshēngdài nóngmíngōng nénggòu gòngxiǎng chéngshì fāzhǎn dàilái de hónglì."
   },
   {
    "zh": "年底公司效益好，每个员工都分到了一笔红利。",
    "vn": "Cuối năm công ty làm ăn tốt, nhân viên nào cũng được chia một khoản tiền thưởng.",
    "py": "Niándǐ gōngsī xiàoyì hǎo, měi gè yuángōng dōu fēn dào le yì bǐ hónglì."
   },
   {
    "zh": "随着人口老龄化日益严重，中国的人口红利正在逐渐消失。",
    "vn": "Khi già hoá dân số ngày càng nghiêm trọng, lợi tức dân số của Trung Quốc đang dần biến mất.",
    "py": "Suízhe rénkǒu lǎolínghuà rìyì yánzhòng, Zhōngguó de rénkǒu hónglì zhèngzài zhújiàn xiāoshī."
   }
  ],
  "colloFull": [
   {
    "zh": "发展红利",
    "vn": "thành quả phát triển",
    "py": "Fāzhǎn hónglì"
   },
   {
    "zh": "人口红利",
    "vn": "lợi tức dân số",
    "py": "Rénkǒu hónglì"
   },
   {
    "zh": "改革红利",
    "vn": "thành quả cải cách",
    "py": "Gǎigé hónglì"
   },
   {
    "zh": "分红利",
    "vn": "chia cổ tức",
    "py": "Fēn hónglì"
   },
   {
    "zh": "共享红利",
    "vn": "cùng hưởng thành quả",
    "py": "Gòngxiǎng hónglì"
   }
  ],
  "patterns": [
   {
    "s": "共享 / 享受 + （……带来的）红利",
    "m": "cùng hưởng thành quả …"
   },
   {
    "s": "人口 / 改革 / 政策 + 红利",
    "m": "lợi tức dân số / cải cách / chính sách"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người cao tuổi cũng nên được hưởng thành quả mà tiến bộ công nghệ mang lại.",
    "answer": "老年人也应该享受到科技进步带来的红利。",
    "note": "享受……带来的红利 — gần với đề 建言献策（二） của đơn vị.",
    "pair": "享受红利",
    "answerPy": "Lǎoniánrén yě yīnggāi xiǎngshòu dào kējì jìnbù dàilái de hónglì."
   },
   {
    "promptLang": "vi",
    "prompt": "Cổ phiếu này năm nào cũng chia cổ tức, nên nhiều người muốn mua.",
    "answer": "这只股票每年都分红利，所以很多人想买。",
    "note": "分红利 = chia cổ tức.",
    "pair": "分红利",
    "answerPy": "Zhè zhī gǔpiào měinián dōu fēn hónglì, suǒyǐ hěn duō rén xiǎng mǎi."
   }
  ],
  "n": 44,
  "lesson": 1,
  "ex_zh": "首先，政府要将农民工群体纳入城市经济社会发展规划和公共政策体系，在教育、住房、卫生、交通等公共服务方面加大财政投入，让新生代农民工能够共享城市发展带来的红利。",
  "ex_py": "Shǒuxiān, zhèngfǔ yào jiāng nóngmíngōng qúntǐ nàrù chéngshì jīngjì shèhuì fāzhǎn guīhuà hé gōnggòng zhèngcè tǐxì, zài jiàoyù, zhùfáng, wèishēng, jiāotōng děng gōnggòng fúwù fāngmiàn jiādà cáizhèng tóurù, ràng xīnshēngdài nóngmíngōng nénggòu gòngxiǎng chéngshì fāzhǎn dàilái de hónglì.",
  "ex_vn": "Trước hết, nhà nước cần đưa nhóm lao động nhập cư vào quy hoạch phát triển kinh tế – xã hội và hệ thống chính sách công của thành phố, tăng đầu tư ngân sách cho các dịch vụ công như giáo dục, nhà ở, y tế, giao thông, để lao động nhập cư thế hệ mới được cùng hưởng thành quả mà sự phát triển của thành phố mang lại."
 },
 {
  "zh": "冷漠",
  "py": "lěngmò",
  "pos": "Tính từ",
  "vn": "lạnh lùng, thờ ơ, dửng dưng",
  "hv": "lãnh mạc",
  "em": "🧊",
  "explain": [
   "(Với người hoặc sự việc) lạnh nhạt, không quan tâm (冷淡，不关心). Sách: 神情冷漠, 冷漠的态度.",
   "Nặng hơn 冷淡 (lạnh nhạt): 冷漠 là thờ ơ trước nỗi khổ của người khác, mang nghĩa phê phán. Tiếng Việt không dùng “lãnh mạc”; “lãnh đạm” là 冷淡. Hay gặp: 人情冷漠, 冷漠的旁观者 (kẻ đứng ngoài dửng dưng). Trong bài: 莫让他们遭受冷漠的社会歧视."
  ],
  "usage": "神情 / 态度 + 冷漠; 冷漠的 + 态度 / 眼神; 对 + N + 冷漠.",
  "collo": [
   "神情冷漠",
   "冷漠的态度",
   "冷漠的旁观者",
   "人情冷漠"
  ],
  "exList": [
   {
    "zh": "其次，城市居民要不断提升认同与接纳程度，给他们以温暖和关注，莫让他们遭受冷漠的社会歧视。",
    "vn": "Thứ hai, cư dân thành phố cần không ngừng nâng cao mức độ đồng cảm và đón nhận, dành cho họ sự ấm áp và quan tâm, đừng để họ phải chịu sự kỳ thị lạnh lùng của xã hội.",
    "py": "Qícì, chéngshì jūmín yào búduàn tíshēng rèntóng yǔ jiēnà chéngdù, gěi tāmen yǐ wēnnuǎn hé guānzhù, mò ràng tāmen zāoshòu lěngmò de shèhuì qíshì."
   },
   {
    "zh": "老人摔倒在路边，围观的人不少，却没有一个人上前帮忙，实在太冷漠了。",
    "vn": "Cụ già ngã bên đường, người đứng xem không ít mà chẳng ai đến giúp, thật quá thờ ơ.",
    "py": "Lǎorén shuāidǎo zài lùbiān, wéiguān de rén bùshǎo, què méiyǒu yí gè rén shàngqián bāngmáng, shízai tài lěngmò le."
   },
   {
    "zh": "他表面上神情冷漠，其实内心非常善良。",
    "vn": "Bề ngoài anh ta trông lạnh lùng, thật ra trong lòng rất tốt bụng.",
    "py": "Tā biǎomiàn shàng shénqíng lěngmò, qíshí nèixīn fēicháng shànliáng."
   }
  ],
  "colloFull": [
   {
    "zh": "神情冷漠",
    "vn": "vẻ mặt lạnh lùng",
    "py": "Shénqíng lěngmò"
   },
   {
    "zh": "冷漠的态度",
    "vn": "thái độ thờ ơ",
    "py": "Lěngmò de tàidu"
   },
   {
    "zh": "冷漠的旁观者",
    "vn": "kẻ đứng ngoài dửng dưng",
    "py": "Lěngmò de pángguānzhě"
   },
   {
    "zh": "人情冷漠",
    "vn": "tình người lạnh nhạt",
    "py": "Rénqíng lěngmò"
   },
   {
    "zh": "对他人冷漠",
    "vn": "thờ ơ với người khác",
    "py": "Duì tārén lěngmò"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 冷漠",
    "m": "thờ ơ với N"
   },
   {
    "s": "冷漠的 + 态度 / 眼神",
    "m": "thái độ / ánh mắt thờ ơ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người nói thành phố lớn tình người lạnh nhạt, nhưng cũng không hẳn vậy.",
    "answer": "有人说大城市人情冷漠，但也不尽然。",
    "note": "人情冷漠; ôn 不尽然 (顶石 Bài 2).",
    "pair": "人情冷漠",
    "answerPy": "Yǒurén shuō dà chéngshì rénqíng lěngmò, dàn yě bú jìnrán."
   },
   {
    "promptLang": "vi",
    "prompt": "Đừng dửng dưng trước khó khăn của người khác như vậy.",
    "answer": "别对别人的困难那么冷漠。",
    "note": "对……冷漠.",
    "pair": "对……冷漠",
    "answerPy": "Bié duì biérén de kùnnan nàme lěngmò."
   }
  ],
  "n": 45,
  "lesson": 1,
  "ex_zh": "其次，城市居民要不断提升认同与接纳程度，给他们以温暖和关注，莫让他们遭受冷漠的社会歧视。",
  "ex_py": "Qícì, chéngshì jūmín yào búduàn tíshēng rèntóng yǔ jiēnà chéngdù, gěi tāmen yǐ wēnnuǎn hé guānzhù, mò ràng tāmen zāoshòu lěngmò de shèhuì qíshì.",
  "ex_vn": "Thứ hai, cư dân thành phố cần không ngừng nâng cao mức độ đồng cảm và đón nhận, dành cho họ sự ấm áp và quan tâm, đừng để họ phải chịu sự kỳ thị lạnh lùng của xã hội."
 },
 {
  "zh": "歧视",
  "py": "qíshì",
  "pos": "Động từ",
  "vn": "kỳ thị, phân biệt đối xử",
  "hv": "kỳ thị",
  "em": "⚖️",
  "explain": [
   "Nhìn nhận, đối xử không bình đẳng (不平等地看待). Vừa là động từ (歧视女性, 歧视外地人) vừa dùng như danh từ (遭受歧视, 性别歧视). Hán Việt “kỳ thị” trùng nghĩa.",
   "Collocation quan trọng của sách (词语搭配 9 · 遭受, HSK 6): 遭受歧视 / 遭受重创 / 遭受挫折 — 遭受 = phải chịu (điều không may). Hay gặp: 性别歧视, 年龄歧视, 地域歧视 (phân biệt vùng miền), 受到歧视, 反对歧视."
  ],
  "usage": "歧视 + người; 遭受 / 受到 + 歧视; 性别 / 年龄 / 地域 / 身份 + 歧视.",
  "collo": [
   "遭受歧视",
   "性别歧视",
   "地域歧视",
   "年龄歧视"
  ],
  "exList": [
   {
    "zh": "其次，城市居民要不断提升认同与接纳程度，给他们以温暖和关注，莫让他们遭受冷漠的社会歧视。",
    "vn": "Thứ hai, cư dân thành phố cần không ngừng nâng cao mức độ đồng cảm và đón nhận, dành cho họ sự ấm áp và quan tâm, đừng để họ phải chịu sự kỳ thị lạnh lùng của xã hội.",
    "py": "Qícì, chéngshì jūmín yào búduàn tíshēng rèntóng yǔ jiēnà chéngdù, gěi tāmen yǐ wēnnuǎn hé guānzhù, mò ràng tāmen zāoshòu lěngmò de shèhuì qíshì."
   },
   {
    "zh": "招聘时只要男性不要女性，这明显是性别歧视。",
    "vn": "Tuyển dụng chỉ nhận nam không nhận nữ, rõ ràng là phân biệt giới tính.",
    "py": "Zhāopìn shí zhǐyào nánxìng búyào nǚxìng, zhè míngxiǎn shì xìngbié qíshì."
   },
   {
    "zh": "任何人都不应该因为口音不同而歧视外地人。",
    "vn": "Không ai nên vì giọng nói khác mà kỳ thị người nơi khác.",
    "py": "Rènhé rén dōu bú yīnggāi yīnwèi kǒuyīn bùtóng ér qíshì wàidìrén."
   }
  ],
  "colloFull": [
   {
    "zh": "遭受歧视",
    "vn": "bị kỳ thị",
    "py": "Zāoshòu qíshì"
   },
   {
    "zh": "性别歧视",
    "vn": "phân biệt giới tính",
    "py": "Xìngbié qíshì"
   },
   {
    "zh": "地域歧视",
    "vn": "phân biệt vùng miền",
    "py": "Dìyù qíshì"
   },
   {
    "zh": "年龄歧视",
    "vn": "phân biệt tuổi tác",
    "py": "Niánlíng qíshì"
   },
   {
    "zh": "反对歧视",
    "vn": "phản đối phân biệt đối xử",
    "py": "Fǎnduì qíshì"
   }
  ],
  "patterns": [
   {
    "s": "歧视 + người",
    "m": "kỳ thị ai"
   },
   {
    "s": "遭受 / 受到 + （……的）歧视",
    "m": "bị phân biệt đối xử"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhiều người trên 35 tuổi khi tìm việc bị phân biệt tuổi tác.",
    "answer": "很多三十五岁以上的人找工作时会遭受年龄歧视。",
    "note": "遭受 + 年龄歧视 (词语搭配 遭受).",
    "pair": "遭受歧视",
    "answerPy": "Hěn duō sānshíwǔ suì yǐshàng de rén zhǎo gōngzuò shí huì zāoshòu niánlíng qíshì."
   },
   {
    "promptLang": "vi",
    "prompt": "Con em người lao động nhập cư không nên bị kỳ thị ở trường.",
    "answer": "农民工的孩子在学校里不应该受到歧视。",
    "note": "受到歧视.",
    "pair": "受到歧视",
    "answerPy": "Nóngmíngōng de háizi zài xuéxiào lǐ bú yīnggāi shòudào qíshì."
   }
  ],
  "n": 46,
  "lesson": 1,
  "ex_zh": "其次，城市居民要不断提升认同与接纳程度，给他们以温暖和关注，莫让他们遭受冷漠的社会歧视。",
  "ex_py": "Qícì, chéngshì jūmín yào búduàn tíshēng rèntóng yǔ jiēnà chéngdù, gěi tāmen yǐ wēnnuǎn hé guānzhù, mò ràng tāmen zāoshòu lěngmò de shèhuì qíshì.",
  "ex_vn": "Thứ hai, cư dân thành phố cần không ngừng nâng cao mức độ đồng cảm và đón nhận, dành cho họ sự ấm áp và quan tâm, đừng để họ phải chịu sự kỳ thị lạnh lùng của xã hội."
 },
 {
  "zh": "适宜",
  "py": "shìyí",
  "pos": "Tính từ",
  "vn": "thích hợp, phù hợp",
  "hv": "thích nghi",
  "em": "🌤️",
  "explain": [
   "Hợp, thích hợp (合适；相宜). Sách: 气温适宜, 适宜居住.",
   "BẪY HÁN VIỆT: “thích nghi” tiếng Việt = thay đổi để hợp với hoàn cảnh (tiếng Trung là 适应). 适宜 là tính từ “thích hợp”: 适宜居住 = thích hợp để ở. Văn viết hơn 合适; hay dùng 适宜 + V (适宜种植 / 居住 / 发展), phủ định 不适宜 / 不宜."
  ],
  "usage": "N + 适宜; 适宜 + V (居住 / 种植 / 发展); 适宜的 + 温度 / 环境.",
  "collo": [
   "气温适宜",
   "适宜居住",
   "适宜发展",
   "适宜人群"
  ],
  "exList": [
   {
    "zh": "此外，新生代农民工自己也要量力而行，选准适宜发展的地方安居乐业。",
    "vn": "Ngoài ra, bản thân lao động nhập cư thế hệ mới cũng phải liệu sức mà làm, chọn đúng nơi thích hợp để phát triển mà an cư lạc nghiệp.",
    "py": "Cǐwài, xīnshēngdài nóngmíngōng zìjǐ yě yào liànglì-érxíng, xuǎn zhǔn shìyí fāzhǎn de dìfang ānjū-lèyè."
   },
   {
    "zh": "大理四季如春，气候适宜，是很多人心中最适宜居住的城市。",
    "vn": "Đại Lý bốn mùa như xuân, khí hậu dễ chịu, là thành phố đáng sống nhất trong lòng nhiều người.",
    "py": "Dàlǐ sìjì rú chūn, qìhòu shìyí, shì hěn duō rén xīnzhōng zuì shìyí jūzhù de chéngshì."
   },
   {
    "zh": "这种茶叶适宜在高海拔的山区种植。",
    "vn": "Loại chè này thích hợp trồng ở vùng núi cao.",
    "py": "Zhè zhǒng cháyè shìyí zài gāo hǎibá de shānqū zhòngzhí."
   }
  ],
  "colloFull": [
   {
    "zh": "气温适宜",
    "vn": "nhiệt độ dễ chịu",
    "py": "Qìwēn shìyí"
   },
   {
    "zh": "适宜居住",
    "vn": "thích hợp để ở",
    "py": "Shìyí jūzhù"
   },
   {
    "zh": "适宜发展",
    "vn": "thích hợp để phát triển",
    "py": "Shìyí fāzhǎn"
   },
   {
    "zh": "适宜人群",
    "vn": "đối tượng phù hợp",
    "py": "Shìyí rénqún"
   },
   {
    "zh": "适宜的环境",
    "vn": "môi trường thích hợp",
    "py": "Shìyí de huánjìng"
   }
  ],
  "patterns": [
   {
    "s": "适宜 + V（居住 / 种植 / 发展）",
    "m": "thích hợp để …"
   },
   {
    "s": "N + 适宜",
    "m": "… thích hợp, dễ chịu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mới đến Bắc Kinh, tôi mất nửa năm mới thích nghi được với khí hậu khô.",
    "answer": "刚到北京，我花了半年才适应干燥的气候。",
    "note": "“Thích nghi” = 适应, không phải 适宜.",
    "pair": "适应 ≠ 适宜",
    "answerPy": "Gāng dào Běijīng, wǒ huā le bàn nián cái shìyìng gānzào de qìhòu."
   },
   {
    "promptLang": "vi",
    "prompt": "Bài tập này không phù hợp cho trẻ dưới mười tuổi.",
    "answer": "这个练习不适宜十岁以下的孩子做。",
    "note": "不适宜 + đối tượng + V.",
    "pair": "不适宜",
    "answerPy": "Zhège liànxí bú shìyí shí suì yǐxià de háizi zuò."
   }
  ],
  "n": 47,
  "lesson": 1,
  "ex_zh": "此外，新生代农民工自己也要量力而行，选准适宜发展的地方安居乐业。",
  "ex_py": "Cǐwài, xīnshēngdài nóngmíngōng zìjǐ yě yào liànglì-érxíng, xuǎn zhǔn shìyí fāzhǎn de dìfang ānjū-lèyè.",
  "ex_vn": "Ngoài ra, bản thân lao động nhập cư thế hệ mới cũng phải liệu sức mà làm, chọn đúng nơi thích hợp để phát triển mà an cư lạc nghiệp."
 },
 {
  "zh": "偌大",
  "py": "ruòdà",
  "pos": "Tính từ",
  "vn": "rộng lớn như thế, to đến vậy",
  "hv": "nhược đại",
  "em": "🏟️",
  "explain": [
   "Lớn như thế này, lớn như thế kia (这么大；那么大), thường gặp trong bạch thoại thời kỳ đầu (多见于早期白话). Sách: 偌大的城市, 偌大的教室.",
   "Văn viết, giàu cảm xúc: thường nhấn sự rộng lớn đối lập với sự nhỏ bé, cô đơn của con người: 偌大的房子只住着他一个人. Chỉ đứng trước 的 + danh từ, không làm vị ngữ. Đọc ruò (không đọc nuò). Trong bài: 在偌大的城市中迷失自己."
  ],
  "usage": "偌大的 + N (城市 / 房子 / 校园 / 会场). (từ mở rộng *)",
  "collo": [
   "偌大的城市",
   "偌大的房子",
   "偌大的校园",
   "偌大的会场"
  ],
  "exList": [
   {
    "zh": "这样一来，他们才不会在偌大的城市中迷失自己。",
    "vn": "Như vậy, họ mới không lạc lối giữa thành phố rộng lớn.",
    "py": "Zhèyàng yì lái, tāmen cái bú huì zài ruòdà de chéngshì zhōng míshī zìjǐ."
   },
   {
    "zh": "孩子们都出国了，偌大的房子里只剩下老两口。",
    "vn": "Con cái đều ra nước ngoài, căn nhà rộng thênh thang chỉ còn lại hai ông bà.",
    "py": "Háizimen dōu chūguó le, ruòdà de fángzi lǐ zhǐ shèngxià lǎo liǎng kǒu."
   },
   {
    "zh": "放假了，偌大的校园里空荡荡的，一个人也看不见。",
    "vn": "Nghỉ lễ rồi, khuôn viên trường rộng lớn vắng tanh, chẳng thấy một bóng người.",
    "py": "Fàngjià le, ruòdà de xiàoyuán lǐ kōngdàngdàng de, yí gè rén yě kàn bujiàn."
   }
  ],
  "colloFull": [
   {
    "zh": "偌大的城市",
    "vn": "thành phố rộng lớn",
    "py": "Ruòdà de chéngshì"
   },
   {
    "zh": "偌大的房子",
    "vn": "căn nhà rộng thênh thang",
    "py": "Ruòdà de fángzi"
   },
   {
    "zh": "偌大的校园",
    "vn": "khuôn viên trường rộng lớn",
    "py": "Ruòdà de xiàoyuán"
   },
   {
    "zh": "偌大的会场",
    "vn": "hội trường rộng mênh mông",
    "py": "Ruòdà de huìchǎng"
   },
   {
    "zh": "偌大的家业",
    "vn": "cơ nghiệp lớn như thế",
    "py": "Ruòdà de jiāyè"
   }
  ],
  "patterns": [
   {
    "s": "偌大的 + N",
    "m": "… rộng lớn như thế"
   },
   {
    "s": "偌大的 + N + 里，只……",
    "m": "… rộng thế mà chỉ …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hội trường rộng như thế mà chỉ có hơn chục khán giả.",
    "answer": "偌大的会场里，只坐着十几个观众。",
    "note": "偌大的 + N + 只…… (tương phản).",
    "pair": "偌大的",
    "answerPy": "Ruòdà de huìchǎng lǐ, zhǐ zuò zhe shíjǐ gè guānzhòng."
   },
   {
    "promptLang": "vi",
    "prompt": "Đến thành phố rộng lớn này, tôi chẳng quen một ai.",
    "answer": "来到这座偌大的城市，我一个人也不认识。",
    "note": "偌大的城市.",
    "pair": "偌大的城市",
    "answerPy": "Láidào zhè zuò ruòdà de chéngshì, wǒ yí gè rén yě bú rènshi."
   }
  ],
  "n": 48,
  "lesson": 1,
  "ex_zh": "这样一来，他们才不会在偌大的城市中迷失自己。",
  "ex_py": "Zhèyàng yì lái, tāmen cái bú huì zài ruòdà de chéngshì zhōng míshī zìjǐ.",
  "ex_vn": "Như vậy, họ mới không lạc lối giữa thành phố rộng lớn."
 },
 {
  "zh": "迷失",
  "py": "míshī",
  "pos": "Động từ",
  "vn": "lạc (hướng); đánh mất (bản thân)",
  "hv": "mê thất",
  "em": "🧭",
  "explain": [
   "Lệch khỏi phương hướng đúng đắn của đời người (偏离了正确的人生方向). Sách: 迷失自我, 迷失方向.",
   "Nghĩa đen: lạc đường (在森林里迷失了方向); nghĩa bóng: đánh mất chính mình giữa danh lợi, cám dỗ. Hay gặp: 迷失自我 / 迷失自己 / 迷失方向 / 在……中迷失. Trong bài: 在偌大的城市中迷失自己."
  ],
  "usage": "迷失 + 方向 / 自我 / 自己; 在 + N（金钱 / 诱惑 / 城市）+ 中迷失.",
  "collo": [
   "迷失方向",
   "迷失自我",
   "在诱惑中迷失",
   "迷失在人群中"
  ],
  "exList": [
   {
    "zh": "这样一来，他们才不会在偌大的城市中迷失自己。",
    "vn": "Như vậy, họ mới không lạc lối giữa thành phố rộng lớn.",
    "py": "Zhèyàng yì lái, tāmen cái bú huì zài ruòdà de chéngshì zhōng míshī zìjǐ."
   },
   {
    "zh": "登山队在大雾中迷失了方向，直到第二天才被找到。",
    "vn": "Đoàn leo núi lạc hướng trong sương mù dày, mãi đến hôm sau mới được tìm thấy.",
    "py": "Dēngshānduì zài dàwù zhōng míshī le fāngxiàng, zhídào dì èr tiān cái bèi zhǎodào."
   },
   {
    "zh": "有些明星成名以后在金钱和名利中迷失了自我。",
    "vn": "Có những ngôi sao sau khi nổi tiếng đã đánh mất bản thân giữa tiền bạc và danh lợi.",
    "py": "Yǒuxiē míngxīng chéng míng yǐhòu zài jīnqián hé mínglì zhōng míshī le zìwǒ."
   }
  ],
  "colloFull": [
   {
    "zh": "迷失方向",
    "vn": "lạc hướng",
    "py": "Míshī fāngxiàng"
   },
   {
    "zh": "迷失自我",
    "vn": "đánh mất bản thân",
    "py": "Míshī zìwǒ"
   },
   {
    "zh": "在诱惑中迷失",
    "vn": "sa ngã trước cám dỗ",
    "py": "Zài yòuhuò zhōng míshī"
   },
   {
    "zh": "迷失在人群中",
    "vn": "lạc giữa đám đông",
    "py": "Míshī zài rénqún zhōng"
   },
   {
    "zh": "不再迷失",
    "vn": "không còn lạc lối",
    "py": "Bú zài míshī"
   }
  ],
  "patterns": [
   {
    "s": "迷失 + 方向 / 自我",
    "m": "lạc hướng / đánh mất bản thân"
   },
   {
    "s": "在 + N + 中迷失",
    "m": "lạc lối giữa …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người trẻ phải biết rõ mình muốn gì, như vậy mới không lạc lối ở thành phố lớn.",
    "answer": "年轻人要清楚自己想要什么，这样一来才不会在大城市里迷失。",
    "note": "Kết hợp 这样一来 (điểm 8).",
    "pair": "这样一来……迷失",
    "answerPy": "Niánqīngrén yào qīngchu zìjǐ xiǎng yào shénme, zhèyàng yì lái cái bú huì zài dà chéngshì lǐ míshī."
   },
   {
    "promptLang": "vi",
    "prompt": "Đừng vì chạy theo điểm số mà đánh mất ý nguyện ban đầu của việc học.",
    "answer": "别为了追求分数而迷失了学习的初心。",
    "note": "迷失 + 初心 (nghĩa bóng).",
    "pair": "迷失",
    "answerPy": "Bié wèile zhuīqiú fēnshù ér míshī le xuéxí de chūxīn."
   }
  ],
  "n": 49,
  "lesson": 1,
  "ex_zh": "这样一来，他们才不会在偌大的城市中迷失自己。",
  "ex_py": "Zhèyàng yì lái, tāmen cái bú huì zài ruòdà de chéngshì zhōng míshī zìjǐ.",
  "ex_vn": "Như vậy, họ mới không lạc lối giữa thành phố rộng lớn."
 }
];

var dialogData = [
 {
  "scene": "课文1 · 融不进的城市，回不去的农村 · Nguồn: 宋子荣, 中新网微信公众号 / 《中国新闻网》",
  "preQuiz": [
   {
    "q": "“新生代农民工”主要指哪些人？",
    "opts": [
     "80后、90后进城打工的农村青年",
     "在农村种地的老一代农民",
     "在城市出生的大学毕业生"
    ],
    "ans": 0
   },
   {
    "q": "目前外出打工的人数大约有多少？",
    "opts": [
     "约1亿",
     "约2.7亿",
     "约27亿"
    ],
    "ans": 1
   },
   {
    "q": "新生代农民工大概有多少人？",
    "opts": [
     "大约1个亿",
     "大约2.7亿",
     "不到一千万"
    ],
    "ans": 0
   },
   {
    "q": "下面哪一项不是课文提到的新生代农民工在城市的困难？",
    "opts": [
     "房价太高",
     "孩子上不了城里的学校",
     "不会说普通话"
    ],
    "ans": 2
   },
   {
    "q": "很多人还在城市坚持，原因之一是什么？",
    "opts": [
     "城里的工作很轻松",
     "为了心里的理想与希望，或者为了面子",
     "农村没有亲人了"
    ],
    "ans": 1
   },
   {
    "q": "“理想很丰满，现实很骨感”是什么意思？",
    "opts": [
     "理想很美好，现实很残酷",
     "理想和现实一样美好",
     "现实比理想更美好"
    ],
    "ans": 0
   },
   {
    "q": "农村“田园牧歌式”的生活为什么不复存在？",
    "opts": [
     "因为农民都搬走了",
     "因为城镇化建设，房子拆迁、小河堆满垃圾",
     "因为发生了自然灾害"
    ],
    "ans": 1
   },
   {
    "q": "在外务工的年轻人一般什么时候回家？",
    "opts": [
     "每个周末",
     "逢年过节的时候",
     "从来不回家"
    ],
    "ans": 1
   },
   {
    "q": "新生代农民工不想回农村，下面哪个原因课文没有提到？",
    "opts": [
     "农村基础设施落后",
     "农业生产投入高、回报低",
     "农村的空气不好"
    ],
    "ans": 2
   },
   {
    "q": "第一代农民工对未来的想法是什么？",
    "opts": [
     "一定要留在城市",
     "赚了钱回农村落叶归根",
     "出国打工"
    ],
    "ans": 1
   },
   {
    "q": "课文认为谁应该帮助破解新生代农民工之困？",
    "opts": [
     "只有政府",
     "只有农民工自己",
     "政府、城市居民和农民工自己"
    ],
    "ans": 2
   },
   {
    "q": "课文希望城市居民怎么做？",
    "opts": [
     "提升认同与接纳程度，不歧视他们",
     "让他们回农村去",
     "少和他们接触"
    ],
    "ans": 0
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "他们，是一群跨入工业文明的庄稼人的后代；他们，是游离在城市和农村之间、面临边缘化的群体。",
    "py": "Tāmen, shì yì qún kuà rù gōngyè wénmíng de zhuāngjiarén de hòudài; tāmen, shì yóulí zài chéngshì hé nóngcūn zhījiān, miànlín biānyuánhuà de qúntǐ.",
    "vn": "Họ là con cháu của những người làm ruộng đã bước vào nền văn minh công nghiệp; họ là nhóm người lơ lửng giữa thành thị và nông thôn, đứng trước nguy cơ bị gạt ra bên lề."
   },
   {
    "sp": 0,
    "zh": "当他们身为“农民工一代”的父辈渐渐退出城市舞台，他们陆续涌入大大小小的城市——在原本不属于他们的高楼大厦间寻梦。",
    "py": "Dāng tāmen shēnwéi “nóngmíngōng yí dài” de fùbèi jiànjiàn tuìchū chéngshì wǔtái, tāmen lùxù yǒngrù dàdà-xiǎoxiǎo de chéngshì — zài yuánběn bù shǔyú tāmen de gāolóu-dàshà jiān xún mèng.",
    "vn": "Khi thế hệ cha anh của họ — “lao động nhập cư thế hệ thứ nhất” — dần rời khỏi sân khấu thành phố, họ lần lượt đổ về các thành phố lớn nhỏ, tìm kiếm giấc mơ giữa những toà cao ốc vốn không thuộc về họ."
   },
   {
    "sp": 0,
    "zh": "他们，有着一个共同的名字：新生代农民工。",
    "py": "Tāmen, yǒu zhe yí gè gòngtóng de míngzi: xīnshēngdài nóngmíngōng.",
    "vn": "Họ có chung một cái tên: lao động nhập cư thế hệ mới."
   },
   {
    "sp": 0,
    "zh": "他们离“新市民”还有多远？",
    "py": "Tāmen lí “xīn shìmín” hái yǒu duō yuǎn?",
    "vn": "Họ còn cách “thị dân mới” bao xa?"
   },
   {
    "sp": 0,
    "zh": "繁华的大都市有着先进的教育、发达的医疗、无数的机会……是多少农民工向往的“圣地”。",
    "py": "Fánhuá de dà dūshì yǒu zhe xiānjìn de jiàoyù, fādá de yīliáo, wúshù de jīhuì…… shì duōshao nóngmíngōng xiàngwǎng de “shèngdì”.",
    "vn": "Đô thị lớn phồn hoa có nền giáo dục tiên tiến, y tế phát triển, vô số cơ hội… là “thánh địa” mà biết bao người lao động nhập cư khao khát."
   },
   {
    "sp": 0,
    "zh": "目前，外出打工的人数约有2.7亿，在这当中，80后、90后的新生代农民工居多，大约有1个亿。",
    "py": "Mùqián, wàichū dǎgōng de rénshù yuē yǒu 2.7 yì, zài zhè dāngzhōng, 80 hòu, 90 hòu de xīnshēngdài nóngmíngōng jūduō, dàyuē yǒu 1 gè yì.",
    "vn": "Hiện nay số người rời quê đi làm thuê khoảng 270 triệu, trong đó lao động nhập cư thế hệ mới sinh sau năm 1980, 1990 chiếm đa số, vào khoảng 100 triệu."
   },
   {
    "sp": 0,
    "zh": "他们十几岁时就背井离乡，想通过自己的努力变身“城市人”。",
    "py": "Tāmen shíjǐ suì shí jiù bèijǐng-líxiāng, xiǎng tōngguò zìjǐ de nǔlì biànshēn “chéngshì rén”.",
    "vn": "Mới mười mấy tuổi họ đã rời quê ra đi, muốn nhờ nỗ lực của bản thân mà trở thành “người thành phố”."
   },
   {
    "sp": 0,
    "zh": "然而，当他们想要融入城市的时候，才发现作为一个外乡人，纵然使出浑身解数，在繁华都市的边缘，也难免感到诸多无奈与彷徨。",
    "py": "Rán'ér, dāng tāmen xiǎng yào róngrù chéngshì de shíhou, cái fāxiàn zuòwéi yí gè wàixiāngrén, zòngrán shǐ chū húnshēn-xièshù, zài fánhuá dūshì de biānyuán, yě nánmiǎn gǎndào zhūduō wúnài yǔ pánghuáng.",
    "vn": "Thế nhưng, khi muốn hoà nhập vào thành phố, họ mới nhận ra là một người nơi khác đến, dù có dốc hết bản lĩnh thì ở rìa đô thị phồn hoa vẫn khó tránh khỏi biết bao bất lực và chơi vơi."
   },
   {
    "sp": 0,
    "zh": "望尘莫及的房价、高昂的生活成本，没有稳定的工作也没有社会保障，自己买不起城里的房、孩子上不了城里的学校……不少人都在徘徊、困惑和迷茫。",
    "py": "Wàngchén-mòjí de fángjià, gāo'áng de shēnghuó chéngběn, méiyǒu wěndìng de gōngzuò yě méiyǒu shèhuì bǎozhàng, zìjǐ mǎi bu qǐ chéng lǐ de fáng, háizi shàng bu le chéng lǐ de xuéxiào…… bùshǎo rén dōu zài páihuái, kùnhuò hé mímáng.",
    "vn": "Giá nhà ngoài tầm với, chi phí sinh hoạt đắt đỏ, không có việc làm ổn định cũng chẳng có an sinh xã hội, bản thân không mua nổi nhà trong thành phố, con cái không vào được trường thành phố… không ít người đang chần chừ, băn khoăn và mông lung."
   },
   {
    "sp": 0,
    "zh": "要不回家算了？可为了心里残留的那份理想与希望，或仅仅是为了面子，多数人还在坚持着。",
    "py": "Yàobu huíjiā suànle? Kě wèile xīnli cánliú de nà fèn lǐxiǎng yǔ xīwàng, huò jǐnjǐn shì wèile miànzi, duōshù rén hái zài jiānchí zhe.",
    "vn": "Hay là về quê cho xong? Nhưng vì chút lý tưởng và hy vọng còn sót lại trong lòng, hoặc chỉ đơn giản là vì sĩ diện, phần lớn vẫn đang cố bám trụ."
   },
   {
    "sp": 0,
    "zh": "他们希望经过几年甚至十几年的辛苦奋斗，融入这座城市，让下一代告别祖辈“面朝黄土背朝天”的生活。",
    "py": "Tāmen xīwàng jīngguò jǐ nián shènzhì shíjǐ nián de xīnkǔ fèndòu, róngrù zhè zuò chéngshì, ràng xià yí dài gàobié zǔbèi “miàn cháo huángtǔ bèi cháo tiān” de shēnghuó.",
    "vn": "Họ mong qua vài năm, thậm chí mười mấy năm vất vả phấn đấu, sẽ hoà nhập được vào thành phố này, để thế hệ sau từ biệt cuộc sống “mặt hướng đất vàng, lưng quay lên trời” của ông cha."
   },
   {
    "sp": 0,
    "zh": "理想固然很丰满，可现实却很骨感……",
    "py": "Lǐxiǎng gùrán hěn fēngmǎn, kě xiànshí què hěn gǔgǎn……",
    "vn": "Lý tưởng thì quả là “đầy đặn”, nhưng hiện thực lại “gầy guộc” quá…"
   },
   {
    "sp": 0,
    "zh": "农村：不想回还是不能回？",
    "py": "Nóngcūn: bù xiǎng huí háishi bù néng huí?",
    "vn": "Nông thôn: không muốn về hay không thể về?"
   },
   {
    "sp": 0,
    "zh": "农村是他们的根，是承载着他们童年回忆的地方。",
    "py": "Nóngcūn shì tāmen de gēn, shì chéngzài zhe tāmen tóngnián huíyì de dìfang.",
    "vn": "Nông thôn là gốc rễ của họ, là nơi chứa đựng ký ức tuổi thơ của họ."
   },
   {
    "sp": 0,
    "zh": "但是随着农村城镇化的建设，家里的房子拆迁了，童年爬过的大树不见了，当年玩耍的小河堆满垃圾，农村“田园牧歌式”的生活不复存在。",
    "py": "Dànshì suízhe nóngcūn chéngzhènhuà de jiànshè, jiāli de fángzi chāiqiān le, tóngnián pá guò de dà shù bú jiàn le, dāngnián wánshuǎ de xiǎohé duī mǎn lājī, nóngcūn “tiányuán mùgē shì” de shēnghuó bú fù cúnzài.",
    "vn": "Nhưng cùng với công cuộc đô thị hoá nông thôn, nhà cửa bị giải toả, cây đại thụ tuổi thơ từng trèo không còn nữa, con sông nhỏ năm xưa từng nô đùa nay chất đầy rác, cuộc sống thôn quê êm đềm như khúc mục ca đã không còn."
   },
   {
    "sp": 0,
    "zh": "在外务工的年轻人，很多都是逢年过节时才回家一趟，待上四五天便匆匆返回城市。",
    "py": "Zài wài wùgōng de niánqīngrén, hěn duō dōu shì féngnián-guòjié shí cái huíjiā yí tàng, dāi shang sì wǔ tiān biàn cōngcōng fǎnhuí chéngshì.",
    "vn": "Những người trẻ đi làm ăn xa, nhiều người chỉ dịp lễ Tết mới về nhà một chuyến, ở lại bốn năm ngày rồi lại vội vã quay về thành phố."
   },
   {
    "sp": 0,
    "zh": "他们并非对务农一窍不通，但返乡后就是不愿呆在农村，哪怕在城镇租房居住，也不想再接触农村，不想再拿起农具从事农业生产。",
    "py": "Tāmen bìngfēi duì wùnóng yíqiào-bùtōng, dàn fǎnxiāng hòu jiùshì bú yuàn dāi zài nóngcūn, nǎpà zài chéngzhèn zū fáng jūzhù, yě bù xiǎng zài jiēchù nóngcūn, bù xiǎng zài náqǐ nóngjù cóngshì nóngyè shēngchǎn.",
    "vn": "Họ đâu phải mù tịt về chuyện đồng áng, nhưng về quê rồi thì nhất quyết không chịu ở lại nông thôn; thà thuê nhà ở thị trấn cũng không muốn dính dáng tới làng quê nữa, không muốn cầm lại nông cụ làm nông nữa."
   },
   {
    "sp": 0,
    "zh": "农村的基础设施相对落后，教育、医疗等公共性服务相对薄弱，况且农业生产高投入、低回报，效益不彰，这都是不争的事实。",
    "py": "Nóngcūn de jīchǔ shèshī xiāngduì luòhòu, jiàoyù, yīliáo děng gōnggòngxìng fúwù xiāngduì bóruò, kuàngqiě nóngyè shēngchǎn gāo tóurù, dī huíbào, xiàoyì bù zhāng, zhè dōu shì bùzhēng de shìshí.",
    "vn": "Cơ sở hạ tầng ở nông thôn tương đối lạc hậu, các dịch vụ công như giáo dục, y tế còn khá yếu kém, hơn nữa sản xuất nông nghiệp đầu tư cao mà lợi nhuận thấp, hiệu quả mờ nhạt — đó đều là những sự thật không thể chối cãi."
   },
   {
    "sp": 0,
    "zh": "而他们自己，也因为在城市多年的打拼而习惯了城市的生活，已经不想再回归农村了。",
    "py": "Ér tāmen zìjǐ, yě yīnwèi zài chéngshì duō nián de dǎpīn ér xíguàn le chéngshì de shēnghuó, yǐjīng bù xiǎng zài huíguī nóngcūn le.",
    "vn": "Còn bản thân họ, cũng vì bao năm bươn chải ở thành phố mà đã quen với cuộc sống đô thị, không muốn trở về nông thôn nữa."
   },
   {
    "sp": 0,
    "zh": "新生代农民工之困该如何破解？",
    "py": "Xīnshēngdài nóngmíngōng zhī kùn gāi rúhé pòjiě?",
    "vn": "Cái khó của lao động nhập cư thế hệ mới nên tháo gỡ thế nào?"
   },
   {
    "sp": 0,
    "zh": "未来在哪里？对这一问题的回答，第一代农民工和新生代农民工有着显著的差异。",
    "py": "Wèilái zài nǎlǐ? Duì zhè yí wèntí de huídá, dì yí dài nóngmíngōng hé xīnshēngdài nóngmíngōng yǒu zhe xiǎnzhù de chāyì.",
    "vn": "Tương lai ở đâu? Với câu hỏi này, câu trả lời của lao động nhập cư thế hệ thứ nhất và thế hệ mới khác nhau rõ rệt."
   },
   {
    "sp": 0,
    "zh": "对大多数第一代农民工而言，他们清楚地知道自己只是城市的“过客”，他们来自农村，归宿也在农村，想赚了钱后回农村“落叶归根”。",
    "py": "Duì dàduōshù dì yí dài nóngmíngōng ér yán, tāmen qīngchu de zhīdao zìjǐ zhǐshì chéngshì de “guòkè”, tāmen láizì nóngcūn, guīsù yě zài nóngcūn, xiǎng zhuàn le qián hòu huí nóngcūn “luòyè-guīgēn”.",
    "vn": "Với phần lớn lao động nhập cư thế hệ thứ nhất, họ biết rõ mình chỉ là “khách qua đường” của thành phố: họ đến từ nông thôn, chốn về cũng ở nông thôn, muốn kiếm được tiền rồi về làng “lá rụng về cội”."
   },
   {
    "sp": 0,
    "zh": "对于新生代农民工来说，他们向往城市，却不被城市所接纳；根在农村，却对农村日益疏远。他们进退两难，不知道自己的未来在哪里！",
    "py": "Duìyú xīnshēngdài nóngmíngōng láishuō, tāmen xiàngwǎng chéngshì, què bú bèi chéngshì suǒ jiēnà; gēn zài nóngcūn, què duì nóngcūn rìyì shūyuǎn. Tāmen jìntuì-liǎngnán, bù zhīdao zìjǐ de wèilái zài nǎlǐ!",
    "vn": "Còn với lao động nhập cư thế hệ mới, họ khao khát thành phố nhưng không được thành phố đón nhận; gốc rễ ở nông thôn nhưng lại ngày càng xa cách với nông thôn. Họ tiến thoái lưỡng nan, không biết tương lai của mình ở đâu!"
   },
   {
    "sp": 0,
    "zh": "从现实角度看，要想在城里定居，新生代农民工在劳有所得、住有所居、病有所医等方面还面临着诸多障碍。",
    "py": "Cóng xiànshí jiǎodù kàn, yào xiǎng zài chéng lǐ dìngjū, xīnshēngdài nóngmíngōng zài láo yǒu suǒ dé, zhù yǒu suǒ jū, bìng yǒu suǒ yī děng fāngmiàn hái miànlín zhe zhūduō zhàng'ài.",
    "vn": "Nhìn từ góc độ thực tế, muốn định cư ở thành phố, lao động nhập cư thế hệ mới vẫn còn đối mặt với nhiều trở ngại ở các mặt như làm có thu nhập, có chỗ ở, ốm có nơi chữa."
   },
   {
    "sp": 0,
    "zh": "无论是宏观的国家政策层面，还是每一个具体的解决方案，都仍然存在许多有形无形的壁垒，还有很多瓶颈亟待打破。",
    "py": "Wúlùn shì hóngguān de guójiā zhèngcè céngmiàn, háishi měi yí gè jùtǐ de jiějué fāng'àn, dōu réngrán cúnzài xǔduō yǒuxíng wúxíng de bìlěi, hái yǒu hěn duō píngjǐng jídài dǎpò.",
    "vn": "Dù là ở tầm chính sách vĩ mô của nhà nước hay ở từng phương án giải quyết cụ thể, đều vẫn tồn tại biết bao rào cản hữu hình và vô hình, còn nhiều điểm nghẽn đang cần gấp rút tháo gỡ."
   },
   {
    "sp": 0,
    "zh": "破解新生代农民工融入城市的难题，需要全社会的共同努力。",
    "py": "Pòjiě xīnshēngdài nóngmíngōng róngrù chéngshì de nántí, xūyào quán shèhuì de gòngtóng nǔlì.",
    "vn": "Tháo gỡ bài toán hoà nhập đô thị của lao động nhập cư thế hệ mới cần sự chung tay của toàn xã hội."
   },
   {
    "sp": 0,
    "zh": "首先，政府要将农民工群体纳入城市经济社会发展规划和公共政策体系，在教育、住房、卫生、交通等公共服务方面加大财政投入，让新生代农民工能够共享城市发展带来的红利。",
    "py": "Shǒuxiān, zhèngfǔ yào jiāng nóngmíngōng qúntǐ nàrù chéngshì jīngjì shèhuì fāzhǎn guīhuà hé gōnggòng zhèngcè tǐxì, zài jiàoyù, zhùfáng, wèishēng, jiāotōng děng gōnggòng fúwù fāngmiàn jiādà cáizhèng tóurù, ràng xīnshēngdài nóngmíngōng nénggòu gòngxiǎng chéngshì fāzhǎn dàilái de hónglì.",
    "vn": "Trước hết, nhà nước cần đưa nhóm lao động nhập cư vào quy hoạch phát triển kinh tế – xã hội và hệ thống chính sách công của thành phố, tăng đầu tư ngân sách cho các dịch vụ công như giáo dục, nhà ở, y tế, giao thông, để lao động nhập cư thế hệ mới được cùng hưởng thành quả mà sự phát triển của thành phố mang lại."
   },
   {
    "sp": 0,
    "zh": "其次，城市居民要不断提升认同与接纳程度，给他们以温暖和关注，莫让他们遭受冷漠的社会歧视。",
    "py": "Qícì, chéngshì jūmín yào búduàn tíshēng rèntóng yǔ jiēnà chéngdù, gěi tāmen yǐ wēnnuǎn hé guānzhù, mò ràng tāmen zāoshòu lěngmò de shèhuì qíshì.",
    "vn": "Thứ hai, cư dân thành phố cần không ngừng nâng cao mức độ đồng cảm và đón nhận, dành cho họ sự ấm áp và quan tâm, đừng để họ phải chịu sự kỳ thị lạnh lùng của xã hội."
   },
   {
    "sp": 0,
    "zh": "此外，新生代农民工自己也要量力而行，选准适宜发展的地方安居乐业。这样一来，他们才不会在偌大的城市中迷失自己。",
    "py": "Cǐwài, xīnshēngdài nóngmíngōng zìjǐ yě yào liànglì-érxíng, xuǎn zhǔn shìyí fāzhǎn de dìfang ānjū-lèyè. Zhèyàng yì lái, tāmen cái bú huì zài ruòdà de chéngshì zhōng míshī zìjǐ.",
    "vn": "Ngoài ra, bản thân lao động nhập cư thế hệ mới cũng phải liệu sức mà làm, chọn đúng nơi thích hợp để phát triển mà an cư lạc nghiệp. Như vậy, họ mới không lạc lối giữa thành phố rộng lớn."
   }
  ]
 }
];

// ══════════════════════════════════════════
// PHÂN BIỆT TỪ GẦN NGHĨA — sách không có 词语辨析: 3 cặp rút từ bài và từ 趁热打铁 二 (纵然 — 虽然, 承载 — 承受, 接纳 — 采纳)
// ══════════════════════════════════════════
var synonymData = [
 {
  "pair": "纵然 — 虽然",
  "same": "Đều là liên từ đứng ở vế đầu câu phức, nêu ý nhượng bộ; vế sau đều đưa ra điều trái với mong đợi. Khi vế đầu là sự thật đã biết, đôi khi cả hai đều nói được (văn viết).",
  "sameEx": {
   "zh": "纵然 / 虽然条件艰苦，他也从没抱怨过一句。",
   "vn": "Dù điều kiện gian khổ, anh ấy chưa từng than một câu."
  },
  "items": [
   {
    "word": "纵然",
    "points": [
     "= 即使: chủ yếu nêu GIẢ THIẾT (chưa xảy ra, hoặc điều kiện cực đoan).",
     "Vế sau hô ứng bằng 也 / 都 / 还.",
     "Văn viết, sắc thái mạnh: “dù có… đi nữa”."
    ],
    "ex": [
     {
      "zh": "纵然明天下暴雨，我们也要按时出发。",
      "vn": "Dù mai có mưa bão, chúng ta cũng phải xuất phát đúng giờ."
     },
     {
      "zh": "纵然你有再多的钱，也买不回失去的时间。",
      "vn": "Dù anh có bao nhiêu tiền đi nữa cũng không mua lại được thời gian đã mất."
     }
    ]
   },
   {
    "word": "虽然",
    "points": [
     "Nêu SỰ THẬT đã xảy ra / đang là như vậy.",
     "Vế sau hô ứng bằng 但是 / 可是 / 却.",
     "Dùng cả khẩu ngữ lẫn văn viết; có thể đứng sau chủ ngữ."
    ],
    "ex": [
     {
      "zh": "他虽然才二十岁，却已经在城里打拼了五年。",
      "vn": "Cậu ấy tuy mới hai mươi tuổi nhưng đã bươn chải ở thành phố năm năm rồi."
     },
     {
      "zh": "虽然房子不大，但是住得很舒服。",
      "vn": "Tuy nhà không rộng nhưng ở rất thoải mái."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "＿＿全世界都反对你，我也会站在你这边。",
    "options": [
     "纵然",
     "虽然"
    ],
    "answer": 0,
    "why": "Giả thiết cực đoan (cả thế giới phản đối) + 也 → 纵然."
   },
   {
    "sentence": "他＿＿生在农村，但是从来没干过农活。",
    "options": [
     "纵然",
     "虽然"
    ],
    "answer": 1,
    "why": "Sự thật (sinh ra ở nông thôn) + 但是 → 虽然."
   },
   {
    "sentence": "这家餐厅＿＿有点儿贵，可是菜做得确实好吃。",
    "options": [
     "纵然",
     "虽然"
    ],
    "answer": 1,
    "why": "Sự thật đã biết, vế sau dùng 可是 → 虽然."
   },
   {
    "sentence": "＿＿失败了，这次经历对我们也很有价值。",
    "options": [
     "纵然",
     "虽然"
    ],
    "answer": 0,
    "both": true,
    "why": "Vế sau dùng 也 → 纵然 tự nhiên nhất (dù có thất bại); nếu đã thất bại thật thì 虽然……但…… cũng nói được, nhưng phải đổi 也 thành 但."
   }
  ]
 },
 {
  "pair": "承载 — 承受",
  "same": "Đều có chữ 承 (đỡ, chịu), đều có thể nói về sức nặng: 承载 / 承受 1000公斤的重量 (chịu được 1000 kg).",
  "sameEx": {
   "zh": "这座桥能承载 / 承受二十吨的重量。",
   "vn": "Cây cầu này chịu được trọng lượng hai mươi tấn."
  },
  "items": [
   {
    "word": "承载",
    "points": [
     "Nghĩa bóng: CHỨA ĐỰNG, gửi gắm điều tốt đẹp, có giá trị tinh thần.",
     "Tân ngữ: 回忆, 梦想, 希望, 祝福, 历史, 文化.",
     "Chủ ngữ thường là vật / nơi chốn (照片, 老房子, 这片土地)."
    ],
    "ex": [
     {
      "zh": "这座老房子承载着我们一家三代人的回忆。",
      "vn": "Ngôi nhà cũ này chứa đựng ký ức của ba thế hệ nhà tôi."
     },
     {
      "zh": "一张小小的车票，承载着游子回家的希望。",
      "vn": "Một tấm vé tàu nhỏ bé mang theo hy vọng về nhà của người con xa xứ."
     }
    ]
   },
   {
    "word": "承受",
    "points": [
     "Nghĩa bóng: CHỊU ĐỰNG điều nặng nề, tiêu cực.",
     "Tân ngữ: 压力, 痛苦, 打击, 损失, 后果.",
     "Hay dùng dạng khả năng: 承受得了 / 承受不了 / 难以承受."
    ],
    "ex": [
     {
      "zh": "年轻人在大城市要承受很大的生活压力。",
      "vn": "Người trẻ ở thành phố lớn phải chịu áp lực cuộc sống rất lớn."
     },
     {
      "zh": "这样的打击，一般人很难承受。",
      "vn": "Cú sốc như thế người bình thường khó mà chịu nổi."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "这首老歌＿＿着我们这一代人的青春记忆。",
    "options": [
     "承载",
     "承受"
    ],
    "answer": 0,
    "why": "Chứa đựng ký ức (điều quý giá) → 承载."
   },
   {
    "sentence": "他再也＿＿不了这么大的工作压力了。",
    "options": [
     "承载",
     "承受"
    ],
    "answer": 1,
    "why": "Chịu đựng áp lực, dạng khả năng 承受不了 → 承受."
   },
   {
    "sentence": "当爱情＿＿了太多不切实际的希望，它也会幻灭得更快。",
    "options": [
     "承载",
     "承受"
    ],
    "answer": 0,
    "why": "Câu 4 趁热打铁 二: “gửi gắm quá nhiều hy vọng” → 承载 + 希望."
   },
   {
    "sentence": "这个书架最多能＿＿五十公斤。",
    "options": [
     "承载",
     "承受"
    ],
    "answer": 0,
    "both": true,
    "why": "Nghĩa đen sức nặng — cả hai đều được; 承载 hay dùng cho tải trọng thiết kế, 承受 thiên về sức chịu đựng."
   }
  ]
 },
 {
  "pair": "接纳 — 采纳",
  "same": "Đều có nghĩa “tiếp nhận” khi tân ngữ là Ý KIẾN, ĐỀ XUẤT: 接纳 / 采纳建议 đều đúng.",
  "sameEx": {
   "zh": "公司最终接纳 / 采纳了员工的建议。",
   "vn": "Cuối cùng công ty đã tiếp thu đề xuất của nhân viên."
  },
  "items": [
   {
    "word": "接纳",
    "points": [
     "Tân ngữ có thể là NGƯỜI hoặc tổ chức: 接纳移民, 接纳新成员, 接纳他人.",
     "Còn có nghĩa tình cảm: chấp nhận, bao dung (接纳自己, 被社会接纳).",
     "Hay dùng dạng bị động 被……（所）接纳."
    ],
    "ex": [
     {
      "zh": "这所学校今年接纳了两百多名农民工子女。",
      "vn": "Năm nay trường này tiếp nhận hơn hai trăm con em lao động nhập cư."
     },
     {
      "zh": "一个人只有先接纳自己，才能真正接纳别人。",
      "vn": "Một người chỉ khi chấp nhận bản thân trước mới thật sự chấp nhận được người khác."
     }
    ]
   },
   {
    "word": "采纳",
    "points": [
     "Chỉ đi với Ý KIẾN, PHƯƠNG ÁN: 采纳意见 / 建议 / 方案.",
     "Nghĩa: chọn lấy và đem ra dùng; không dùng cho người.",
     "Không mang nghĩa tình cảm (không nói *采纳自己)."
    ],
    "ex": [
     {
      "zh": "专家的意见被政府采纳了。",
      "vn": "Ý kiến của chuyên gia đã được chính phủ tiếp thu."
     },
     {
      "zh": "这个方案成本太高，暂时不会被采纳。",
      "vn": "Phương án này chi phí quá cao, tạm thời sẽ không được chấp thuận."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "该国若要缓解人口老化问题，就需要＿＿外来移民。",
    "options": [
     "接纳",
     "采纳"
    ],
    "answer": 0,
    "why": "Tân ngữ là người (移民) → chỉ dùng 接纳 (câu 6 趁热打铁 二)."
   },
   {
    "sentence": "经过讨论，大家最后＿＿了小王的方案。",
    "options": [
     "接纳",
     "采纳"
    ],
    "answer": 1,
    "why": "Chọn một phương án để thực hiện → 采纳 tự nhiên nhất."
   },
   {
    "sentence": "他性格内向，一直很难被新同学＿＿。",
    "options": [
     "接纳",
     "采纳"
    ],
    "answer": 0,
    "why": "Được bạn mới chấp nhận (người, tình cảm) → 接纳."
   },
   {
    "sentence": "我认为他没有理由不＿＿我们如此真诚的建议。",
    "options": [
     "接纳",
     "采纳"
    ],
    "answer": 0,
    "both": true,
    "why": "Tân ngữ là 建议 → cả hai đều đúng; sách dùng 接纳 (词语搭配)."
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
   "zh": "繁华",
   "hv": "phồn hoa",
   "vn": "phồn hoa, sầm uất",
   "note": "Trùng khít: “chốn phồn hoa đô hội”."
  },
  {
   "zh": "定居",
   "hv": "định cư",
   "vn": "định cư",
   "note": "Trùng khít."
  },
  {
   "zh": "歧视",
   "hv": "kỳ thị",
   "vn": "kỳ thị, phân biệt đối xử",
   "note": "Trùng khít: 性别歧视 = kỳ thị / phân biệt giới tính."
  },
  {
   "zh": "田园",
   "hv": "điền viên",
   "vn": "đồng quê, ruộng vườn",
   "note": "“Về chốn điền viên” — nghĩa giống hệt."
  },
  {
   "zh": "牧歌",
   "hv": "mục ca",
   "vn": "khúc ca chăn thả, khúc ca đồng quê",
   "note": "Hán Việt “mục đồng” (牧童) cùng chữ 牧."
  },
  {
   "zh": "障碍",
   "hv": "chướng ngại",
   "vn": "trở ngại, chướng ngại",
   "note": "Trùng khít: “chướng ngại vật”."
  },
  {
   "zh": "政策",
   "hv": "chính sách",
   "vn": "chính sách",
   "note": "Trùng khít: 公共政策 = chính sách công."
  },
  {
   "zh": "基础设施",
   "hv": "cơ sở thiết thi",
   "vn": "cơ sở hạ tầng",
   "note": "基础 = cơ sở; cả cụm tiếng Việt nói “cơ sở hạ tầng”."
  },
  {
   "zh": "工业文明",
   "hv": "công nghiệp văn minh",
   "vn": "văn minh công nghiệp",
   "note": "Nghĩa giống nhưng ĐẢO trật tự: tiếng Trung định ngữ đứng trước (工业 + 文明)."
  },
  {
   "zh": "城镇化",
   "hv": "thành trấn hoá",
   "vn": "đô thị hoá",
   "note": "化 = “-hoá” như 现代化 hiện đại hoá, 边缘化 bị gạt ra lề."
  },
  {
   "zh": "农具",
   "hv": "nông cụ",
   "vn": "nông cụ",
   "note": "Trùng khít."
  },
  {
   "zh": "社会保障",
   "hv": "xã hội bảo chướng",
   "vn": "an sinh xã hội, bảo đảm xã hội",
   "note": "Đảo trật tự như 工业文明; 保障 = bảo đảm."
  }
 ],
 "idiom": [
  {
   "zh": "高楼大厦",
   "hv": "cao lâu đại hạ",
   "vn": "nhà cao tầng, cao ốc",
   "note": "Tiếng Việt: “nhà cao cửa rộng” (nghĩa gần, nhưng 高楼大厦 chỉ toà nhà đô thị)."
  },
  {
   "zh": "浑身解数",
   "hv": "hồn thân giải số",
   "vn": "mọi bản lĩnh, hết ngón nghề",
   "note": "解 đọc xiè. Tiếng Việt: “giở hết ngón nghề”, “trổ hết tài”."
  },
  {
   "zh": "望尘莫及",
   "hv": "vọng trần mạc cập",
   "vn": "chạy theo không kịp, ngoài tầm với",
   "note": "Hình ảnh: chỉ thấy bụi người đi trước, đuổi không kịp."
  },
  {
   "zh": "逢年过节",
   "hv": "phùng niên quá tiết",
   "vn": "những dịp lễ Tết",
   "note": "Tiếng Việt: “ngày lễ ngày Tết”."
  },
  {
   "zh": "一窍不通",
   "hv": "nhất khiếu bất thông",
   "vn": "mù tịt, không biết gì",
   "note": "Tiếng Việt: “dốt đặc cán mai”."
  },
  {
   "zh": "落叶归根",
   "hv": "lạc diệp quy căn",
   "vn": "lá rụng về cội",
   "note": "Trùng khít với thành ngữ Việt."
  },
  {
   "zh": "进退两难",
   "hv": "tiến thoái lưỡng nan",
   "vn": "tiến thoái lưỡng nan",
   "note": "Người Việt dùng nguyên âm Hán Việt."
  },
  {
   "zh": "量力而行",
   "hv": "lượng lực nhi hành",
   "vn": "liệu sức mà làm",
   "note": "Tiếng Việt: “liệu cơm gắp mắm”, “lượng sức mình”. 量 đọc liàng."
  },
  {
   "zh": "安居乐业",
   "hv": "an cư lạc nghiệp",
   "vn": "an cư lạc nghiệp",
   "note": "Người Việt dùng nguyên âm Hán Việt. 乐 đọc lè."
  }
 ],
 "trap": [
  {
   "zh": "彷徨",
   "hv": "bàng hoàng",
   "vn": "chơi vơi, lưỡng lự",
   "warn": "BẪY: “bàng hoàng” tiếng Việt = sững sờ, choáng váng (tiếng Trung: 震惊, 惊呆). 彷徨 = không biết đi đường nào."
  },
  {
   "zh": "徘徊",
   "hv": "bồi hồi",
   "vn": "đi tới đi lui; chần chừ",
   "warn": "BẪY: “bồi hồi” tiếng Việt = xao xuyến, xúc động (激动). 徘徊 không có nghĩa xúc động."
  },
  {
   "zh": "固然",
   "hv": "cố nhiên",
   "vn": "quả là… (rồi chuyển ý)",
   "warn": "BẪY: “cố nhiên” tiếng Việt = đương nhiên (当然). 固然 dùng để thừa nhận rồi nói “nhưng”."
  },
  {
   "zh": "薄弱",
   "hv": "bạc nhược",
   "vn": "yếu, non yếu (về sự vật)",
   "warn": "BẪY: “bạc nhược” tiếng Việt nói tính cách hèn yếu (懦弱). 薄弱 dùng cho nền tảng, khâu, dịch vụ: 基础薄弱."
  },
  {
   "zh": "适宜",
   "hv": "thích nghi",
   "vn": "thích hợp",
   "warn": "BẪY: “thích nghi” tiếng Việt = làm quen với hoàn cảnh (适应). 适宜 = thích hợp: 适宜居住."
  },
  {
   "zh": "财政",
   "hv": "tài chính",
   "vn": "tài chính công, ngân sách nhà nước",
   "warn": "BẪY: “tài chính” ngân hàng, doanh nghiệp là 金融 / 财务. 财政 chỉ dùng cho nhà nước."
  },
  {
   "zh": "回归",
   "hv": "hồi quy",
   "vn": "trở về",
   "warn": "BẪY: “hồi quy” tiếng Việt là thuật ngữ thống kê (回归分析). Nghĩa thường ngày của 回归 là “trở về”: 回归农村."
  },
  {
   "zh": "冷漠",
   "hv": "lãnh mạc",
   "vn": "thờ ơ, dửng dưng",
   "warn": "Đừng dịch “lãnh đạm” — đó là 冷淡 (lạnh nhạt). 冷漠 nặng hơn: thờ ơ trước nỗi khổ của người khác."
  },
  {
   "zh": "宏观",
   "hv": "hoành quan",
   "vn": "vĩ mô",
   "warn": "Tiếng Việt nói “vĩ mô / vi mô”, không dùng “hoành quan”. 宏观经济 = kinh tế vĩ mô, 微观 = vi mô."
  }
 ]
};

// ══════════════════════════════════════════
// GHÉP TỪ — cụm trong bài khoá + 词语搭配 của sách (承载, 匆匆, 薄弱, 不争的, 破解, 接纳, 日益, 纳入, 遭受)
// ══════════════════════════════════════════
var matchData = [
 {
  "left": "承载",
  "right": "童年回忆"
 },
 {
  "left": "破解",
  "right": "农民工之困"
 },
 {
  "left": "接纳",
  "right": "外来移民"
 },
 {
  "left": "纳入",
  "right": "发展规划"
 },
 {
  "left": "遭受",
  "right": "社会歧视"
 },
 {
  "left": "匆匆",
  "right": "返回城市"
 },
 {
  "left": "日益",
  "right": "疏远"
 },
 {
  "left": "加大",
  "right": "财政投入"
 },
 {
  "left": "不争的",
  "right": "事实"
 },
 {
  "left": "意志",
  "right": "薄弱"
 },
 {
  "left": "迷失",
  "right": "自我"
 },
 {
  "left": "适宜",
  "right": "居住"
 }
];

// ══════════════════════════════════════════
// ĐIỀN TỪ — câu mới, ôn xoáy ốc ngữ pháp 顶石 Bài 1–3
// ══════════════════════════════════════════
var fillData = [
 {
  "pre": "每年春节过后，大批年轻人",
  "blank": "涌入",
  "post": "沿海城市，火车站里到处都是背着行李的人。",
  "hint": "(ùa vào, đổ về)",
  "ans": "涌入",
  "exp": "涌入 + nơi chốn: số đông ồ ạt đổ vào."
 },
 {
  "pre": "这个方案虽然不错，可是实施起来还有",
  "blank": "诸多",
  "post": "困难，不妨先在小范围试一试。",
  "hint": "(nhiều, rất nhiều — văn viết)",
  "ans": "诸多",
  "exp": "诸多 + danh từ trừu tượng; ôn 不妨 (顶石 Bài 2)."
 },
 {
  "pre": "杯子里还",
  "blank": "残留",
  "post": "着一点儿咖啡，说明他刚离开不久。",
  "hint": "(còn sót lại)",
  "ans": "残留",
  "exp": "残留着 + N: còn sót lại một ít."
 },
 {
  "pre": "爷爷住了一辈子的老房子明年就要",
  "blank": "拆迁",
  "post": "了，他心里怎么也舍不得。",
  "hint": "(giải toả)",
  "ans": "拆迁",
  "exp": "Nhà + 拆迁: mang nghĩa bị động, không cần 被."
 },
 {
  "pre": "他一个人在外地",
  "blank": "打拼",
  "post": "了十年，终于有了自己的小公司。",
  "hint": "(bươn chải, lăn lộn)",
  "ans": "打拼",
  "exp": "在 + nơi + 打拼; không mang tân ngữ."
 },
 {
  "pre": "留学结束后，她没有回国，而是在加拿大",
  "blank": "定居",
  "post": "了。",
  "hint": "(định cư)",
  "ans": "定居",
  "exp": "在 + nơi + 定居."
 },
 {
  "pre": "这家企业的发展遇到了",
  "blank": "瓶颈",
  "post": "，光靠降价已经吸引不了顾客了。",
  "hint": "(nút thắt, điểm nghẽn)",
  "ans": "瓶颈",
  "exp": "遇到瓶颈 = gặp điểm nghẽn."
 },
 {
  "pre": "山区孩子上学难的问题",
  "blank": "亟待",
  "post": "解决，政府已经开始修路建校。",
  "hint": "(cần gấp)",
  "ans": "亟待",
  "exp": "亟待 + V hai âm tiết (解决)."
 },
 {
  "pre": "随着高铁的开通，沿线的小城市也享受到了经济发展的",
  "blank": "红利",
  "post": "。",
  "hint": "(thành quả, lợi ích được hưởng)",
  "ans": "红利",
  "exp": "享受 / 共享 + ……的红利."
 },
 {
  "pre": "看到有人需要帮助，我们不能",
  "blank": "冷漠",
  "post": "地走开，哪怕只是帮忙打个电话也好。",
  "hint": "(thờ ơ, dửng dưng)",
  "ans": "冷漠",
  "exp": "冷漠 làm trạng ngữ: 冷漠地走开."
 },
 {
  "pre": "",
  "blank": "偌大",
  "post": "的图书馆里只有我一个人，安静得能听见自己的心跳。",
  "hint": "(rộng lớn như thế)",
  "ans": "偌大",
  "exp": "偌大的 + N, nhấn sự rộng lớn tương phản với sự cô đơn."
 },
 {
  "pre": "对很多海外游子来说，家乡才是心灵最后的",
  "blank": "归宿",
  "post": "。",
  "hint": "(chốn về, bến đỗ)",
  "ans": "归宿",
  "exp": "心灵的归宿 = nơi nương náu tâm hồn."
 },
 {
  "pre": "从",
  "blank": "宏观",
  "post": "上看，经济在增长；可具体到每个家庭，感受却不尽相同。",
  "hint": "(vĩ mô)",
  "ans": "宏观",
  "exp": "从宏观上看 ↔ 具体到……."
 },
 {
  "pre": "没想到这位安静的会计下班后竟然",
  "blank": "变身",
  "post": "摇滚乐队的主唱。",
  "hint": "(hoá thân thành)",
  "ans": "变身",
  "exp": "变身 + thân phận mới."
 }
];

var sortData = [
 {
  "words": [
   "他们",
   "陆续",
   "涌入",
   "大大小小的",
   "城市",
   "。"
  ],
  "ans": "他们陆续涌入大大小小的城市。",
  "audio": "他们陆续涌入大大小小的城市。"
 },
 {
  "words": [
   "多数人",
   "为了",
   "心里的",
   "理想",
   "还在",
   "坚持着",
   "。"
  ],
  "ans": "多数人为了心里的理想还在坚持着。",
  "audio": "多数人为了心里的理想还在坚持着。"
 },
 {
  "words": [
   "当年",
   "玩耍的",
   "小河",
   "已经",
   "堆满了",
   "垃圾",
   "。"
  ],
  "ans": "当年玩耍的小河已经堆满了垃圾。",
  "audio": "当年玩耍的小河已经堆满了垃圾。"
 },
 {
  "words": [
   "这些年轻人",
   "已经",
   "不想",
   "再回归",
   "农村了",
   "。"
  ],
  "ans": "这些年轻人已经不想再回归农村了。",
  "audio": "这些年轻人已经不想再回归农村了。"
 },
 {
  "words": [
   "政府",
   "要",
   "加大",
   "对",
   "公共服务的",
   "财政投入",
   "。"
  ],
  "ans": "政府要加大对公共服务的财政投入。",
  "audio": "政府要加大对公共服务的财政投入。"
 },
 {
  "words": [
   "城市居民",
   "应该",
   "给他们",
   "以",
   "温暖和关注",
   "。"
  ],
  "ans": "城市居民应该给他们以温暖和关注。",
  "audio": "城市居民应该给他们以温暖和关注。"
 },
 {
  "words": [
   "新生代农民工",
   "对农村",
   "日益",
   "疏远",
   "。"
  ],
  "ans": "新生代农民工对农村日益疏远。",
  "audio": "新生代农民工对农村日益疏远。"
 },
 {
  "words": [
   "他们",
   "在城市",
   "面临着",
   "诸多",
   "有形无形的",
   "壁垒",
   "。"
  ],
  "ans": "他们在城市面临着诸多有形无形的壁垒。",
  "audio": "他们在城市面临着诸多有形无形的壁垒。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "周末一到，大量游客＿＿＿古镇，小街上挤得走不动。",
  "opts": [
   "涌入",
   "深入",
   "投入",
   "收入"
  ],
  "ans": 0,
  "exp": "Số đông ồ ạt đổ vào một nơi → 涌入. 深入 = đi sâu vào (深入研究); 投入 = đầu tư, dồn sức; 收入 = thu nhập."
 },
 {
  "wrong": "改革开放以后，中国经济日益＿＿＿。",
  "opts": [
   "繁荣",
   "繁华",
   "繁忙",
   "繁多"
  ],
  "ans": 0,
  "exp": "Kinh tế phồn vinh → 繁荣. 繁华 chỉ dùng cho phố xá, đô thị."
 },
 {
  "wrong": "考试前，同学们都＿＿＿着很大的心理压力。",
  "opts": [
   "承受",
   "承载",
   "承认",
   "承包"
  ],
  "ans": 0,
  "exp": "Chịu đựng áp lực → 承受. 承载 dùng cho ký ức, ước mơ; 承认 = thừa nhận; 承包 = nhận khoán."
 },
 {
  "wrong": "公司最终＿＿＿了我们提出的第二套方案。",
  "opts": [
   "采纳",
   "接待",
   "吸纳",
   "纳入"
  ],
  "ans": 0,
  "exp": "Chọn dùng một phương án → 采纳. 接待 = tiếp đón khách; 吸纳 = thu hút (vốn, nhân lực); 纳入 cần cấu trúc 把 A 纳入 B."
 },
 {
  "wrong": "警方花了三年时间，终于＿＿＿了这起离奇的案件。",
  "opts": [
   "破解",
   "解除",
   "解答",
   "解放"
  ],
  "ans": 0,
  "exp": "Phá giải vụ án bí ẩn → 破解. 解除 = huỷ bỏ (合同, 警报); 解答 = giải đáp câu hỏi; 解放 = giải phóng."
 },
 {
  "wrong": "＿＿＿你说得再好听，我也不会相信你了。",
  "opts": [
   "纵然",
   "虽然",
   "固然",
   "况且"
  ],
  "ans": 0,
  "exp": "Giả thiết + 也 → 纵然. 虽然 đi với 但是; 固然 thừa nhận rồi chuyển; 况且 = hơn nữa."
 },
 {
  "wrong": "这台电脑＿＿＿便宜，但速度实在太慢了。",
  "opts": [
   "固然",
   "纵然",
   "况且",
   "果然"
  ],
  "ans": 0,
  "exp": "Thừa nhận ưu điểm rồi chuyển ý (但) → 固然, đứng sau chủ ngữ."
 },
 {
  "wrong": "天已经黑了，＿＿＿你一个女孩子，还是别一个人走夜路了。",
  "opts": [
   "况且",
   "固然",
   "纵然",
   "尽管"
  ],
  "ans": 0,
  "exp": "Thêm một lý do cùng chiều → 况且."
 },
 {
  "wrong": "我对历史不太了解，你说的那些事我＿＿＿。",
  "opts": [
   "一窍不通",
   "望尘莫及",
   "进退两难",
   "量力而行"
  ],
  "ans": 0,
  "exp": "Không biết gì về một lĩnh vực → 一窍不通."
 },
 {
  "wrong": "爷爷在外漂泊了几十年，老了总想＿＿＿，回到出生的那个小村子。",
  "opts": [
   "落叶归根",
   "安居乐业",
   "逢年过节",
   "高楼大厦"
  ],
  "ans": 0,
  "exp": "Người xa quê về già muốn về quê → 落叶归根."
 },
 {
  "wrong": "政府决定把这项环保工程＿＿＿明年的发展计划。",
  "opts": [
   "纳入",
   "接纳",
   "采纳",
   "收入"
  ],
  "ans": 0,
  "exp": "Khung 把 A 纳入 B (đưa A vào B). 接纳 / 采纳 không đi với 把……+ nơi chốn; 收入 = thu nhập."
 },
 {
  "wrong": "近几年，这个地区的交通拥堵问题＿＿＿严重，市民怨声载道。",
  "opts": [
   "日益",
   "日常",
   "日后",
   "每日"
  ],
  "ans": 0,
  "exp": "Mức độ tăng dần theo thời gian → 日益 + Adj hai âm tiết. 日常 = thường ngày; 日后 = sau này."
 },
 {
  "wrong": "他在大城市找不到工作，回老家又不甘心，一时＿＿＿。",
  "opts": [
   "进退两难",
   "一窍不通",
   "浑身解数",
   "安居乐业"
  ],
  "ans": 0,
  "exp": "Tiến không được, lùi không xong → 进退两难."
 },
 {
  "wrong": "这款新手机的功能让同类产品＿＿＿。",
  "opts": [
   "望尘莫及",
   "一窍不通",
   "量力而行",
   "落叶归根"
  ],
  "ans": 0,
  "exp": "A 让 B 望尘莫及: B không theo kịp A."
 }
];

var translateData = [
 {
  "vi": "Người trẻ từ nông thôn lên thành phố bây giờ chủ yếu là sinh viên mới tốt nghiệp, họ không còn chỉ vì kiếm sống mà lên thành phố nữa.",
  "zh": "现在从农村进城的年轻人以刚毕业的大学生居多，他们不再只是为了生存而进城。",
  "goiY": [
   "以……居多",
   "不再",
   "为了……而……"
  ],
  "giai": "以 + nhóm + 居多; 为了生存而进城 (dẫn ý từ 材料 của 妙笔生花).",
  "py": "Xiànzài cóng nóngcūn jìn chéng de niánqīngrén yǐ gāng bìyè de dàxuéshēng jūduō, tāmen bú zài zhǐshì wèile shēngcún ér jìn chéng."
 },
 {
  "vi": "Dù làm việc ở thành phố hơn mười năm, ông ấy vẫn thấy mình chỉ là một người khách qua đường.",
  "zh": "纵然在城里工作了十几年，他也仍然觉得自己只是个过客。",
  "goiY": [
   "纵然……也……",
   "过客"
  ],
  "giai": "纵然 + hoàn cảnh, S + 也仍然…….",
  "py": "Zòngrán zài chéng lǐ gōngzuò le shíjǐ nián, tā yě réngrán juéde zìjǐ zhǐshì gè guòkè."
 },
 {
  "vi": "Cuộc sống thành phố quả là tiện lợi, nhưng nhịp sống quá nhanh khiến nhiều người thấy mệt mỏi.",
  "zh": "城市生活固然便利，可节奏太快，让很多人感到疲惫。",
  "goiY": [
   "固然……可……",
   "节奏"
  ],
  "giai": "A 固然……, 可 + B (ý chính ở vế sau).",
  "py": "Chéngshì shēnghuó gùrán biànlì, kě jiézòu tài kuài, ràng hěn duō rén gǎndào píbèi."
 },
 {
  "vi": "Cái sân nhỏ nơi tôi chơi đùa hồi bé giờ đã không còn nữa, thay vào đó là một bãi đỗ xe.",
  "zh": "我小时候玩耍的那个小院子已经不复存在，取而代之的是一个停车场。",
  "goiY": [
   "玩耍",
   "不复存在",
   "取而代之"
  ],
  "giai": "不复存在 = không còn nữa; 取而代之 = thay vào đó.",
  "py": "Wǒ xiǎoshíhou wánshuǎ de nàge xiǎo yuànzi yǐjīng bú fù cúnzài, qǔ'érdàizhī de shì yí gè tíngchēchǎng."
 },
 {
  "vi": "Thành phố nên đưa con em lao động nhập cư vào hệ thống giáo dục công, như vậy các em mới không phải về quê đi học.",
  "zh": "城市应该把农民工子女纳入公共教育体系，这样一来，孩子们才不用回老家上学。",
  "goiY": [
   "把……纳入……",
   "这样一来",
   "才"
  ],
  "giai": "把 A 纳入 B; 这样一来 + S + 才…….",
  "py": "Chéngshì yīnggāi bǎ nóngmíngōng zǐnǚ nàrù gōnggòng jiàoyù tǐxì, zhèyàng yì lái, háizimen cái búyòng huí lǎojiā shàngxué."
 },
 {
  "vi": "Bị danh lợi chi phối, anh ta dần đánh mất bản thân giữa thành phố rộng lớn.",
  "zh": "为名利所左右，他在偌大的城市里渐渐迷失了自己。",
  "goiY": [
   "为……所",
   "偌大",
   "迷失"
  ],
  "giai": "为 + tác nhân + 所 + V; 偌大的城市; 迷失自己.",
  "py": "Wéi mínglì suǒ zuǒyòu, tā zài ruòdà de chéngshì lǐ jiànjiàn míshī le zìjǐ."
 }
];

var translateDataRev = [
 {
  "vi": "Có người nói lao động nhập cư thế hệ mới không chịu được khổ, thật ra không hẳn vậy.",
  "zh": "有人说新生代农民工吃不了苦，其实不尽然。",
  "goiY": [
   "吃不了苦 = không chịu được khổ",
   "不尽然 = không hẳn vậy"
  ],
  "giai": "Ôn 不尽然 (顶石 Bài 2): phản bác nhẹ một nhận định.",
  "py": "Yǒurén shuō xīnshēngdài nóngmíngōng chī bu le kǔ, qíshí bú jìnrán."
 },
 {
  "vi": "Lương ở thành phố lớn cao hơn nhiều, vả lại cơ hội học hỏi cũng nhiều, nên cậu ấy quyết ở lại.",
  "zh": "大城市的工资高得多，况且学习的机会也多，所以他决定留下来。",
  "goiY": [
   "况且 = vả lại, hơn nữa",
   "留下来 = ở lại"
  ],
  "giai": "况且 nối lý do thứ hai cùng chiều; 所以 dẫn kết luận.",
  "py": "Dà chéngshì de gōngzī gāo de duō, kuàngqiě xuéxí de jīhuì yě duō, suǒyǐ tā juédìng liú xiàlai."
 },
 {
  "vi": "Mỗi dịp lễ Tết, bến xe khách lúc nào cũng chật ních người về quê.",
  "zh": "每逢节假日，长途汽车站总是挤满了回乡的人。",
  "goiY": [
   "每逢节假日 = mỗi dịp lễ Tết, ngày nghỉ",
   "挤满 = chật ních"
  ],
  "giai": "每逢 + dịp = mỗi khi đến…; gần nghĩa 逢年过节.",
  "py": "Měi féng jiéjiàrì, chángtú qìchēzhàn zǒngshì jǐ mǎn le huíxiāng de rén."
 },
 {
  "vi": "Chỉ khi nhắm trúng mục tiêu, mọi nỗ lực của bạn mới không uổng phí.",
  "zh": "只有看准了目标，你所有的努力才不会白费。",
  "goiY": [
   "看准 = nhắm trúng",
   "白费 = uổng phí"
  ],
  "giai": "V + 准; 只有……才…….",
  "py": "Zhǐyǒu kàn zhǔn le mùbiāo, nǐ suǒyǒu de nǔlì cái bú huì báifèi."
 },
 {
  "vi": "Anh ấy đã dốc hết bản lĩnh nhưng vẫn không thuyết phục được ban giám đốc.",
  "zh": "他使出了浑身解数，却还是没能说服董事会。",
  "goiY": [
   "使出浑身解数 = dốc hết bản lĩnh",
   "董事会 = hội đồng quản trị, ban giám đốc"
  ],
  "giai": "浑身解数 (解 đọc xiè); 却还是 = vậy mà vẫn.",
  "py": "Tā shǐ chū le húnshēn-xièshù, què háishi méi néng shuōfú dǒngshìhuì."
 }
];

// ══════════════════════════════════════════
// LUYỆN VIẾT — 学以致用 · 七、妙笔生花（一）· 材料作文 新生代农民工 (tr. PDF 86); hướng dẫn do giáo viên soạn (sách không có hướng dẫn riêng cho đề này)
// ══════════════════════════════════════════
var writingData = {
 "kieu": "sgk",
 "capDo": "顶石中文 · cao cấp",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "soChu": 800,
 "de": "七、妙笔生花（一）阅读下面的材料，根据要求写作。材料一：近年来，新生代农民工（80后、90后农民工）备受关注。与老一代农民工相比，新生代农民工呈现出“三高一低”的特征：受教育程度高、职业期望值高、物质和精神享受要求高、工作耐受力低。他们不再是为了生存而进城，而是为了谋求发展而留在城市。他们不仅希望多挣钱，更希望扎根城市、成为城市中的一员。他们中的不少人虽然缺乏必要的专业技能，但并不愿从事最脏、最累、最“没出息”的工作。材料二：新生代农民工因其出生成长于改革开放、社会加速转型的时代背景下，而明显带有不同于传统农民工的时代烙印。社会应该正视、关注他们对于人生的渴望与诉求，并给他们一个相对公平的生存机会。他们的命运，不该是父辈的轮回。阅读材料引发了你怎样的思考和感悟？请写一篇作文，题目自拟，不少于800字。",
 "prompt": "Viết · 妙笔生花（一）— <b>Văn nghị luận theo tài liệu (材料作文)</b>. Đọc hai đoạn tài liệu về lao động nhập cư thế hệ mới: tài liệu một nêu đặc điểm “ba cao một thấp” (trình độ học vấn cao, kỳ vọng nghề nghiệp cao, đòi hỏi hưởng thụ vật chất – tinh thần cao, sức chịu đựng công việc thấp), họ lên thành phố không còn để sinh tồn mà để phát triển, muốn bám rễ thành phố; tài liệu hai kêu gọi xã hội nhìn thẳng vào khát vọng của họ, cho họ một cơ hội tương đối công bằng, để số phận họ không lặp lại vòng luân hồi của cha anh. Hãy viết một bài văn nêu <b>suy nghĩ và cảm nhận</b> của em, <b>tự đặt nhan đề</b>, <b>không dưới 800 chữ Hán</b>.",
 "dan": [
  {
   "hoi": "Nhan đề: em muốn nói điều gì nhất? Đặt nhan đề thành một câu ngắn có quan điểm.",
   "goiY": "别让他们只做城市的“过客”／他们的命运不该是父辈的轮回／给“新市民”一个公平的机会"
  },
  {
   "hoi": "Mở bài: tóm tắt tài liệu trong 2–3 câu rồi nêu thẳng quan điểm (论点).",
   "goiY": "材料告诉我们……。读完材料，我最大的感受是：……"
  },
  {
   "hoi": "Thân bài 1: thế hệ mới khác cha anh ở chỗ nào? Vì sao họ muốn ở lại thành phố?",
   "goiY": "第一代农民工……落叶归根；而新生代农民工……日益疏远。这种变化固然与……有关，但更重要的是……"
  },
  {
   "hoi": "Thân bài 2: họ gặp những khó khăn gì? Em nghĩ sao về đánh giá “sức chịu đựng thấp”?",
   "goiY": "望尘莫及的房价……纵然……也……进退两难。有人批评……，在我看来，这种看法并不尽然……并非……而是……"
  },
  {
   "hoi": "Thân bài 3: nên giải quyết thế nào? (nhà nước — người dân thành phố — bản thân họ)",
   "goiY": "首先，政府应该……纳入……；其次，城市居民……莫让他们遭受歧视；此外，……量力而行，选准……这样一来，……"
  },
  {
   "hoi": "Liên hệ: ở Việt Nam có hiện tượng tương tự không? Em đã thấy gì?",
   "goiY": "在越南，……也……；逢年过节，……"
  },
  {
   "hoi": "Kết bài: nhắc lại quan điểm, mở rộng thành một lời kêu gọi.",
   "goiY": "总而言之，……只有……才……"
  }
 ],
 "tuNen": [
  "居多",
  "纵然……也……",
  "固然……可……",
  "不复",
  "况且",
  "被……所",
  "选准",
  "这样一来",
  "浑身解数",
  "望尘莫及",
  "逢年过节",
  "一窍不通",
  "落叶归根",
  "进退两难",
  "量力而行",
  "安居乐业",
  "过客",
  "归宿",
  "接纳",
  "日益",
  "疏远",
  "纳入",
  "红利",
  "歧视",
  "破解"
 ],
 "cauTruc": [
  {
   "ten": "Dẫn tài liệu vào bài",
   "nhan": "材料告诉我们",
   "vd": "材料告诉我们，……／读了这两段材料，我不禁想到……／材料中“……”一句，引发了我的思考。",
   "khi": "MỞ BÀI của văn theo tài liệu: phải bám vào tài liệu, trích một câu then chốt, không chép lại cả đoạn."
  },
  {
   "ten": "Nêu luận điểm",
   "nhan": "在我看来",
   "vd": "在我看来，……／我认为，……／我最大的感受是：……",
   "khi": "Ngay sau phần dẫn: nói rõ quan điểm của em trong MỘT câu, cả bài xoay quanh câu này."
  },
  {
   "ten": "Thừa nhận rồi chuyển ý",
   "nhan": "固然……但",
   "vd": "A固然……，但更重要的是……／不可否认，……；然而……",
   "khi": "Khi bàn về ý kiến trái chiều (ví dụ “sức chịu đựng thấp”): công nhận một phần rồi đưa lập luận của em."
  },
  {
   "ten": "Phản bác nhẹ",
   "nhan": "并不尽然",
   "vd": "有人认为……，其实并不尽然。……并非因为……，而是因为……",
   "khi": "Ôn 不尽然 (顶石 Bài 2) và 并非 (Bài 1): bác bỏ một định kiến một cách lịch sự."
  },
  {
   "ten": "Trình tự giải pháp",
   "nhan": "首先……其次……此外",
   "vd": "首先，……；其次，……；此外，……。这样一来，……",
   "khi": "Phần giải pháp: học theo cách bài khoá sắp xếp (政府 — 城市居民 — 农民工自己), cuối cùng dùng 这样一来 nói kết quả."
  },
  {
   "ten": "Liên hệ bản thân",
   "nhan": "联系实际",
   "vd": "我是一名……。在越南，……也……／这让我想起……",
   "khi": "Văn theo tài liệu cần “联系实际”: liên hệ thực tế mình biết để bài có cảm xúc thật, không chỉ lý thuyết."
  },
  {
   "ten": "Kết bài",
   "nhan": "总而言之",
   "vd": "总而言之，……／只有……，……才……／愿……",
   "khi": "Nhắc lại luận điểm bằng lời khác, có thể kết bằng một câu kêu gọi hoặc mong ước."
  }
 ],
 "checklist": [
  "Nhan đề do em tự đặt, ngắn, thể hiện quan điểm chưa?",
  "Mở bài có dẫn ý tài liệu (không chép nguyên văn) và nêu rõ luận điểm chưa?",
  "Thân bài có ít nhất 3 đoạn: sự khác biệt giữa hai thế hệ — khó khăn / đánh giá — giải pháp chưa?",
  "Có bàn tới đặc điểm “工作耐受力低” bằng lập luận công bằng (固然……但／并不尽然) chưa?",
  "Có liên hệ thực tế (Việt Nam hoặc điều em đã thấy) chưa?",
  "Đã dùng ít nhất 5 từ / ngữ pháp của bài (纵然……也, 固然, 况且, 被……所, 这样一来, 进退两难, 量力而行, 安居乐业…) chưa?",
  "Đủ 800 chữ Hán trở lên; giọng văn khách quan, tôn trọng người lao động, không dùng từ miệt thị chưa?"
 ],
 "huongDan": {
  "tieuDe": "Cách viết văn nghị luận theo tài liệu (材料作文)",
  "gioiThieu": "Sách không in hướng dẫn riêng cho đề này, nên phần dưới đây do cô soạn theo yêu cầu đề (“阅读材料引发了你怎样的思考和感悟”). 材料作文 là dạng đề rất hay gặp ở trình độ cao cấp và trong kỳ thi đại học Trung Quốc: đề cho một hoặc vài đoạn tài liệu, em phải TỰ rút ra quan điểm rồi lập luận. Lỗi hay gặp nhất của học sinh Việt: chép lại tài liệu quá dài, hoặc viết lạc sang chuyện khác. Làm theo 5 bước sau.",
  "buoc": [
   "<b>Bước 1 — Đọc tài liệu, gạch câu then chốt.</b> Tài liệu một có từ khoá <i>三高一低</i>, <i>谋求发展</i>, <i>扎根城市</i>; tài liệu hai có <i>正视、关注</i>, <i>相对公平</i>, <i>不该是父辈的轮回</i>. Câu cuối của tài liệu hai thường chính là “ý đề” mà người ra đề muốn em bàn.",
   "<b>Bước 2 — Chọn MỘT luận điểm và đặt nhan đề.</b> Ví dụ: <i>社会应该给新生代农民工一个公平的机会</i>, hoặc <i>新生代农民工要融入城市，既靠社会，也靠自己</i>. Nhan đề nên là một câu ngắn có quan điểm, không đặt chung chung kiểu “新生代农民工”.",
   "<b>Bước 3 — Mở bài: dẫn tài liệu + nêu luận điểm</b> trong khoảng 100–150 chữ. Tóm ý tài liệu bằng lời mình (<i>材料告诉我们……</i>), rồi nói ngay <i>在我看来／我最大的感受是……</i>.",
   "<b>Bước 4 — Thân bài 3 đoạn, mỗi đoạn một ý.</b> Gợi ý: ① hai thế hệ khác nhau thế nào (dùng 落叶归根, 过客, 日益疏远); ② họ gặp khó khăn gì, nhìn nhận đặc điểm “sức chịu đựng thấp” ra sao (<i>固然……但</i>, <i>并不尽然</i>, <i>并非……而是……</i>); ③ giải pháp, sắp theo <i>首先……其次……此外……这样一来</i> như bài khoá. Mỗi đoạn có câu chủ đề ở đầu, ví dụ ở giữa, câu chốt ở cuối.",
   "<b>Bước 5 — Liên hệ thực tế và kết bài.</b> Một đoạn ngắn kể điều em thấy ở Việt Nam (lao động từ nông thôn lên Hà Nội, TP. Hồ Chí Minh, các khu công nghiệp) giúp bài có cảm xúc thật. Kết bằng <i>总而言之</i> + nhắc lại luận điểm + một câu mong ước. Đọc lại, đếm đủ 800 chữ, soát lỗi chữ và lỗi dấu câu."
  ]
 },
 "model": {
  "zh": "别让他们只做城市的“过客”\n近年来，新生代农民工备受关注。材料告诉我们，他们受教育程度高、职业期望值高，不再是为了生存而进城，而是为了谋求发展而留在城市。读完这两段材料，我最大的感受是：社会应该正视他们的渴望，给他们一个相对公平的机会，别让他们只做城市的过客。\n首先，新生代农民工和父辈有着显著的差异。第一代农民工大多把自己看作城市的过客，赚了钱就回农村落叶归根。而新生代农民工十几岁就离开家乡，在城市里打拼多年，早已习惯了城市的生活，对农村反倒日益疏远。这种变化固然与时代背景有关，但更重要的是，他们读过更多的书，见过更大的世界，希望通过自己的努力，真正成为城市中的一员。\n其次，他们融入城市仍然面临诸多障碍。望尘莫及的房价、不稳定的工作、孩子上学难，还有一些人冷漠的眼光，这些都是不争的事实。纵然使出浑身解数，不少人仍然不被城市所接纳，只能在城乡之间徘徊，进退两难。有人批评他们“工作耐受力低”，不愿意从事最脏、最累的工作。在我看来，这种看法并不尽然。他们不愿意只做最辛苦的体力活，并非因为懒惰，而是因为他们想要的不只是一份工资，更是一份尊严和一个看得见的未来。\n那么，怎样才能破解新生代农民工之困呢？我认为，政府、城市居民和农民工自己都应该承担起责任。首先，政府应该将农民工纳入城市公共服务体系，在住房、教育、医疗等方面加大财政投入，让他们共享城市发展的红利。其次，城市居民应该放下偏见，多一些理解和尊重，莫让他们遭受歧视。此外，新生代农民工自己也要量力而行，不断学习专业技能，选准适合自己发展的城市。这样一来，他们才能在城市安居乐业，而不会在偌大的城市中迷失自己。\n我是一名越南留学生。在越南，也有很多年轻人从农村来到河内、胡志明市或者工业区打工，他们的处境和中国的新生代农民工相差无几。逢年过节，长途汽车站总是挤满了回乡的年轻人，过完节他们又匆匆返回城市。看着他们，我常常想：一座城市的繁华，离不开这些建设者的汗水；城市的高楼大厦是他们一砖一瓦建起来的，城市也理应给他们一个家。\n总而言之，新生代农民工是城市的建设者，而不应该只是城市的过客。只有社会给他们一个公平的机会，他们自己也不断努力，他们的命运才不会成为父辈的轮回。",
  "vn": "Đừng để họ mãi chỉ là “khách qua đường” của thành phố\nNhững năm gần đây, lao động nhập cư thế hệ mới được xã hội đặc biệt quan tâm. Tài liệu cho biết họ có trình độ học vấn cao, kỳ vọng nghề nghiệp cao, lên thành phố không còn để kiếm sống mà để tìm kiếm sự phát triển. Đọc xong hai đoạn tài liệu, cảm nhận lớn nhất của tôi là: xã hội nên nhìn thẳng vào khát vọng của họ, cho họ một cơ hội tương đối công bằng, đừng để họ mãi chỉ là khách qua đường của thành phố.\nTrước hết, lao động nhập cư thế hệ mới khác rõ rệt với cha anh. Thế hệ thứ nhất phần lớn coi mình là khách qua đường của thành phố, kiếm được tiền thì về làng lá rụng về cội. Còn thế hệ mới mười mấy tuổi đã rời quê, bao năm bươn chải ở thành phố, sớm đã quen với cuộc sống đô thị, ngược lại ngày càng xa cách với nông thôn. Sự thay đổi này quả là có liên quan tới bối cảnh thời đại, nhưng quan trọng hơn là họ được học nhiều hơn, được thấy thế giới rộng lớn hơn, mong nhờ nỗ lực của mình mà thật sự trở thành một thành viên của thành phố.\nThứ hai, việc hoà nhập vào thành phố của họ vẫn gặp nhiều trở ngại. Giá nhà ngoài tầm với, việc làm không ổn định, con cái khó đi học, lại thêm ánh mắt thờ ơ của một số người — đó đều là những sự thật không thể chối cãi. Dù dốc hết bản lĩnh, không ít người vẫn không được thành phố đón nhận, chỉ biết chần chừ giữa thành thị và nông thôn, tiến thoái lưỡng nan. Có người phê phán họ “sức chịu đựng công việc thấp”, không chịu làm những việc bẩn nhất, mệt nhất. Theo tôi, cách nhìn ấy không hẳn đúng. Họ không muốn chỉ làm việc chân tay vất vả nhất, không phải vì lười biếng, mà vì điều họ muốn không chỉ là một khoản lương, mà còn là sự tôn trọng và một tương lai nhìn thấy được.\nVậy làm sao để tháo gỡ cái khó của lao động nhập cư thế hệ mới? Tôi cho rằng nhà nước, cư dân thành phố và chính người lao động đều phải gánh trách nhiệm. Trước hết, nhà nước nên đưa người lao động nhập cư vào hệ thống dịch vụ công của thành phố, tăng đầu tư ngân sách cho nhà ở, giáo dục, y tế…, để họ được cùng hưởng thành quả phát triển của thành phố. Thứ hai, cư dân thành phố nên gác lại định kiến, thêm chút thấu hiểu và tôn trọng, đừng để họ phải chịu kỳ thị. Ngoài ra, bản thân lao động nhập cư thế hệ mới cũng phải liệu sức mà làm, không ngừng học kỹ năng chuyên môn, chọn đúng thành phố hợp với sự phát triển của mình. Như vậy, họ mới có thể an cư lạc nghiệp ở thành phố, mà không lạc lối giữa đô thị rộng lớn.\nTôi là một du học sinh Việt Nam. Ở Việt Nam cũng có rất nhiều người trẻ từ nông thôn lên Hà Nội, TP. Hồ Chí Minh hay vào các khu công nghiệp làm việc, hoàn cảnh của họ cũng xêm xêm lao động nhập cư thế hệ mới ở Trung Quốc. Mỗi dịp lễ Tết, bến xe khách lúc nào cũng chật ních người trẻ về quê, hết Tết họ lại vội vã quay về thành phố. Nhìn họ, tôi thường nghĩ: vẻ phồn hoa của một thành phố không thể thiếu mồ hôi của những người xây dựng ấy; những toà cao ốc của thành phố là do họ xây nên từng viên gạch, viên ngói, thì thành phố cũng nên cho họ một mái nhà.\nTóm lại, lao động nhập cư thế hệ mới là những người xây dựng thành phố, chứ không nên chỉ là khách qua đường của nó. Chỉ khi xã hội cho họ một cơ hội công bằng, và chính họ cũng không ngừng cố gắng, thì số phận của họ mới không lặp lại vòng luân hồi của cha anh.",
  "py": "Bié ràng tāmen zhǐ zuò chéngshì de “guòkè”\nJìnnián lái, xīnshēngdài nóngmíngōng bèishòu guānzhù. Cáiliào gàosu wǒmen, tāmen shòu jiàoyù chéngdù gāo, zhíyè qīwàngzhí gāo, bú zài shì wèile shēngcún ér jìn chéng, érshì wèile móuqiú fāzhǎn ér liú zài chéngshì. Dúwán zhè liǎng duàn cáiliào, wǒ zuìdà de gǎnshòu shì: shèhuì yīnggāi zhèngshì tāmen de kěwàng, gěi tāmen yí gè xiāngduì gōngpíng de jīhuì, bié ràng tāmen zhǐ zuò chéngshì de guòkè.\nShǒuxiān, xīnshēngdài nóngmíngōng hé fùbèi yǒu zhe xiǎnzhù de chāyì. Dì yí dài nóngmíngōng dàduō bǎ zìjǐ kànzuò chéngshì de guòkè, zhuàn le qián jiù huí nóngcūn luòyè-guīgēn. Ér xīnshēngdài nóngmíngōng shíjǐ suì jiù líkāi jiāxiāng, zài chéngshì lǐ dǎpīn duō nián, zǎoyǐ xíguàn le chéngshì de shēnghuó, duì nóngcūn fǎndào rìyì shūyuǎn. Zhè zhǒng biànhuà gùrán yǔ shídài bèijǐng yǒuguān, dàn gèng zhòngyào de shì, tāmen dú guò gèng duō de shū, jiàn guò gèng dà de shìjiè, xīwàng tōngguò zìjǐ de nǔlì, zhēnzhèng chéngwéi chéngshì zhōng de yì yuán.\nQícì, tāmen róngrù chéngshì réngrán miànlín zhūduō zhàng'ài. Wàngchén-mòjí de fángjià, bù wěndìng de gōngzuò, háizi shàngxué nán, hái yǒu yìxiē rén lěngmò de yǎnguāng, zhèxiē dōu shì bùzhēng de shìshí. Zòngrán shǐ chū húnshēn-xièshù, bùshǎo rén réngrán bú bèi chéngshì suǒ jiēnà, zhǐnéng zài chéngxiāng zhījiān páihuái, jìntuì-liǎngnán. Yǒurén pīpíng tāmen “gōngzuò nàishòulì dī”, bú yuànyì cóngshì zuì zāng, zuì lèi de gōngzuò. Zài wǒ kànlái, zhè zhǒng kànfǎ bìng bú jìnrán. Tāmen bú yuànyì zhǐ zuò zuì xīnkǔ de tǐlì huó, bìngfēi yīnwèi lǎnduò, érshì yīnwèi tāmen xiǎng yào de bù zhǐshì yí fèn gōngzī, gèng shì yí fèn zūnyán hé yí gè kàn de jiàn de wèilái.\nNàme, zěnyàng cáinéng pòjiě xīnshēngdài nóngmíngōng zhī kùn ne? Wǒ rènwéi, zhèngfǔ, chéngshì jūmín hé nóngmíngōng zìjǐ dōu yīnggāi chéngdān qǐ zérèn. Shǒuxiān, zhèngfǔ yīnggāi jiāng nóngmíngōng nàrù chéngshì gōnggòng fúwù tǐxì, zài zhùfáng, jiàoyù, yīliáo děng fāngmiàn jiādà cáizhèng tóurù, ràng tāmen gòngxiǎng chéngshì fāzhǎn de hónglì. Qícì, chéngshì jūmín yīnggāi fàngxià piānjiàn, duō yìxiē lǐjiě hé zūnzhòng, mò ràng tāmen zāoshòu qíshì. Cǐwài, xīnshēngdài nóngmíngōng zìjǐ yě yào liànglì-érxíng, búduàn xuéxí zhuānyè jìnéng, xuǎn zhǔn shìhé zìjǐ fāzhǎn de chéngshì. Zhèyàng yì lái, tāmen cáinéng zài chéngshì ānjū-lèyè, ér bú huì zài ruòdà de chéngshì zhōng míshī zìjǐ.\nWǒ shì yì míng Yuènán liúxuéshēng. Zài Yuènán, yě yǒu hěn duō niánqīngrén cóng nóngcūn láidào Hénèi, Húzhìmíng Shì huòzhě gōngyèqū dǎgōng, tāmen de chǔjìng hé Zhōngguó de xīnshēngdài nóngmíngōng xiāngchà-wújǐ. Féngnián-guòjié, chángtú qìchēzhàn zǒngshì jǐ mǎn le huíxiāng de niánqīngrén, guòwán jié tāmen yòu cōngcōng fǎnhuí chéngshì. Kànzhe tāmen, wǒ chángcháng xiǎng: yí zuò chéngshì de fánhuá, lí bu kāi zhèxiē jiànshèzhě de hànshuǐ; chéngshì de gāolóu-dàshà shì tāmen yì zhuān yì wǎ jiàn qǐlai de, chéngshì yě lǐyīng gěi tāmen yí gè jiā.\nZǒng'éryánzhī, xīnshēngdài nóngmíngōng shì chéngshì de jiànshèzhě, ér bú yīnggāi zhǐshì chéngshì de guòkè. Zhǐyǒu shèhuì gěi tāmen yí gè gōngpíng de jīhuì, tāmen zìjǐ yě búduàn nǔlì, tāmen de mìngyùn cái bú huì chéngwéi fùbèi de lúnhuí."
 }
};

// ══════════════════════════════════════════
// LUYỆN NÓI — 课前思考 (tr. 47) + 学以致用: 新闻报告（一）, 众说纷纭（一）, 建言献策（一）, 针锋相对（一） (tr. 80–86)
// ══════════════════════════════════════════
var speakingData = {
 "intro": "Phần nói gồm <b>3 câu 课前思考</b> (suy nghĩ trước bài, tr. 47) và các đề thảo luận của mục 学以致用 đơn vị 2 dành cho chủ đề lao động nhập cư – di dân: <b>一、新闻报告（一）</b>, <b>三、众说纷纭（一）</b> (chính sách lao động khách), <b>四、建言献策（一）</b> và <b>六、针锋相对（一）</b> (tr. 80–86). Bấm loa nghe câu hỏi, đọc gợi ý, rồi <b>tự ghi âm câu trả lời của mình trước</b>, nói 1–2 phút — đừng đọc theo câu mẫu. Cố gắng dùng: 以……居多 · 纵然……也 · 固然……可 · 况且 · 被……所 · 这样一来 · 进退两难 · 量力而行 · 安居乐业.",
 "questions": [
  {
   "q_zh": "你喜欢住在城市还是农村？为什么？",
   "q_vn": "Em thích sống ở thành phố hay nông thôn? Vì sao?",
   "hint": "Chọn một bên → 固然……可…… (thừa nhận ưu điểm bên kia) → 况且 thêm lý do → kết luận",
   "sample": "我更喜欢住在城市。农村的空气固然新鲜，生活节奏也慢，可是城市的教育、医疗和工作机会都比农村多得多。况且我学的是汉语，在大城市更容易找到和专业有关的工作。不过等我老了，也许会像很多人一样，回到乡下过安静的田园生活。",
   "sample_vn": "Em thích sống ở thành phố hơn. Không khí nông thôn quả là trong lành, nhịp sống cũng chậm, nhưng giáo dục, y tế và cơ hội việc làm ở thành phố nhiều hơn hẳn. Hơn nữa em học tiếng Trung, ở thành phố lớn dễ tìm được việc đúng chuyên ngành hơn. Có điều khi về già, có lẽ em cũng sẽ như nhiều người khác, về quê sống cuộc đời điền viên yên tĩnh.",
   "note": "Câu hỏi mở. Dùng 固然……可…… để công bằng với cả hai bên, rồi 况且 thêm lý do."
  },
  {
   "q_zh": "你们国家城乡居民的差别大吗？体现在哪些方面？",
   "q_vn": "Ở nước em, chênh lệch giữa cư dân thành thị và nông thôn có lớn không? Thể hiện ở những mặt nào?",
   "hint": "Đánh giá chung → 首先 thu nhập, 其次 giáo dục / y tế, 此外 hạ tầng → nhận xét xu hướng (日益缩小 / 扩大)",
   "sample": "我觉得越南的城乡差别还是比较大的。首先是收入，城里人的工资一般比农村高不少；其次是教育和医疗，好的学校和大医院大多集中在河内、胡志明市这样的大城市；此外，一些山区的交通等基础设施也相对落后。不过这些年政府在农村修了很多路，差距正在日益缩小。",
   "sample_vn": "Em thấy chênh lệch thành thị – nông thôn ở Việt Nam vẫn khá lớn. Trước hết là thu nhập, lương người thành phố thường cao hơn nông thôn kha khá; thứ hai là giáo dục và y tế, trường tốt và bệnh viện lớn phần nhiều tập trung ở các thành phố lớn như Hà Nội, TP. Hồ Chí Minh; ngoài ra, hạ tầng giao thông ở một số vùng núi cũng còn tương đối lạc hậu. Nhưng mấy năm nay nhà nước làm rất nhiều đường ở nông thôn, khoảng cách đang ngày càng thu hẹp.",
   "note": "Sắp ý theo 首先……其次……此外 như đoạn cuối bài khoá; dùng 日益 cho xu hướng."
  },
  {
   "q_zh": "政府是否有责任缩小区域间发展的不平衡？",
   "q_vn": "Nhà nước có trách nhiệm thu hẹp sự phát triển không cân bằng giữa các vùng hay không?",
   "hint": "Có / có một phần → lý do (公平, 稳定) → biện pháp (纳入规划, 加大财政投入) → 这样一来 kết quả",
   "sample": "我认为政府当然有这个责任。发展不平衡会让大量年轻人涌入大城市，大城市越来越挤，农村却只剩下老人和孩子。政府应该把落后地区纳入发展规划，加大财政投入，改善当地的教育和医疗。这样一来，年轻人在家乡也能找到机会，就不必背井离乡了。当然，政府也不能包办一切，各地还要发挥自己的优势。",
   "sample_vn": "Em cho rằng nhà nước đương nhiên có trách nhiệm này. Phát triển không đồng đều sẽ khiến rất nhiều người trẻ đổ về thành phố lớn, thành phố lớn ngày càng chật chội, còn nông thôn chỉ còn người già và trẻ em. Nhà nước nên đưa các vùng chậm phát triển vào quy hoạch phát triển, tăng đầu tư ngân sách, cải thiện giáo dục và y tế ở địa phương. Như vậy người trẻ ở quê cũng tìm được cơ hội, không cần phải rời quê ra đi. Tất nhiên nhà nước cũng không thể bao biện mọi thứ, các địa phương còn phải phát huy thế mạnh của mình.",
   "note": "Câu hỏi về chính sách — trả lời cân bằng, dùng từ của bài: 纳入, 财政投入, 这样一来, 背井离乡."
  },
  {
   "q_zh": "（新闻报告·一）“农民工一代”和“新生代农民工”之间有哪些差异？新生代农民工融入城市有哪些“门槛”？",
   "q_vn": "(Báo cáo tin tức · một) Giữa “lao động nhập cư thế hệ thứ nhất” và “thế hệ mới” có những khác biệt gì? Thế hệ mới hoà nhập thành phố gặp những “ngưỡng cửa” (rào cản) nào?",
   "hint": "Khác biệt: mục đích vào thành phố, gắn bó với nông thôn, dự định tương lai (落叶归根 ↔ 扎根城市) → rào cản: nhà ở, hộ khẩu, con đi học, an sinh, định kiến",
   "sample": "两代农民工的差异主要有三点。第一，进城的目的不同：老一代是为了生存，新一代更多是为了发展。第二，和农村的关系不同：老一代对土地有感情，新一代对农村日益疏远，很多人对务农几乎一窍不通。第三，对未来的打算不同：老一代想落叶归根，新一代更希望扎根城市。至于门槛，最大的是房价和户籍，其次是孩子上学和社会保障，还有一些看不见的门槛，比如城里人的偏见。",
   "sample_vn": "Khác biệt giữa hai thế hệ chủ yếu có ba điểm. Một là mục đích lên thành phố khác nhau: thế hệ cũ để sinh tồn, thế hệ mới phần nhiều để phát triển. Hai là quan hệ với nông thôn khác nhau: thế hệ cũ gắn bó với ruộng đất, thế hệ mới ngày càng xa cách nông thôn, nhiều người gần như mù tịt chuyện đồng áng. Ba là dự định tương lai khác nhau: thế hệ cũ muốn lá rụng về cội, thế hệ mới mong bám rễ ở thành phố. Còn về rào cản, lớn nhất là giá nhà và hộ khẩu, sau đó là chuyện con đi học và an sinh xã hội, ngoài ra còn những rào cản vô hình như định kiến của người thành phố.",
   "note": "Đề (1)(2) của 新闻报告（一）. Sách gợi ý xem 《老梁观世界——新生代农民工的困惑》 trước khi làm; ở đây em có thể trả lời dựa vào bài khoá."
  },
  {
   "q_zh": "（新闻报告·一）“用工荒”将给用工企业管理者带来哪些思考和改变？",
   "q_vn": "(Báo cáo tin tức · một) “Cơn khát lao động” sẽ khiến các nhà quản lý doanh nghiệp suy nghĩ và thay đổi những gì?",
   "hint": "用工荒 = thiếu lao động phổ thông → doanh nghiệp phải: tăng lương / đãi ngộ, cải thiện môi trường, đào tạo kỹ năng, tôn trọng nhu cầu tinh thần, tự động hoá",
   "sample": "用工荒说明，靠低工资吸引工人的时代已经不复存在了。新生代农民工不仅看工资，更看重发展机会和工作环境。所以企业管理者首先要提高待遇，其次要改善住宿和工作条件，还要给员工提供技能培训和上升的空间。这样一来，员工才愿意留下来。当然，有的企业也会选择用机器代替人工，这固然能解决一部分问题，可也需要更多懂技术的工人。",
   "sample_vn": "“Cơn khát lao động” cho thấy thời kỳ dùng lương thấp để thu hút công nhân đã không còn nữa. Lao động nhập cư thế hệ mới không chỉ nhìn tiền lương mà còn coi trọng cơ hội phát triển và môi trường làm việc. Vì vậy nhà quản lý doanh nghiệp trước hết phải nâng đãi ngộ, sau đó cải thiện chỗ ở và điều kiện làm việc, còn phải đào tạo kỹ năng và cho nhân viên cơ hội thăng tiến. Như vậy nhân viên mới chịu ở lại. Tất nhiên, có doanh nghiệp sẽ chọn dùng máy móc thay người, điều này quả là giải quyết được một phần vấn đề, nhưng cũng cần thêm nhiều công nhân hiểu kỹ thuật.",
   "note": "Đề (3) của 新闻报告（一）. 用工荒 (yònggōnghuāng) = tình trạng thiếu lao động."
  },
  {
   "q_zh": "（众说纷纭·一）低生育率给很多经济发达国家带来了问题，一些国家引进没有永久居留权、不具有公民权的“客籍工人”。你觉得客籍工人的方案合理吗？",
   "q_vn": "(Mỗi người một ý · một) Tỷ lệ sinh thấp gây ra vấn đề cho nhiều nước phát triển; một số nước đưa vào “lao động khách” — không có quyền cư trú vĩnh viễn, không có quyền công dân. Em thấy phương án lao động khách có hợp lý không?",
   "hint": "Thừa nhận lợi ích (固然 bù thiếu lao động, người nghèo kiếm được tiền) → mặt bất hợp lý (có thể bị trục xuất bất cứ lúc nào, ở mấy chục năm vẫn không được đón nhận) → quan điểm của em",
   "sample": "我觉得这个方案有一定道理，但不太公平。它固然能解决发达国家劳动力不足的问题，穷国的人也能赚到更多钱；可是这些工人在一个国家工作了几年甚至几十年，却始终不被当地社会所接纳，随时可能被驱逐，这对他们来说太不稳定了。况且他们为这个国家做出了贡献，理应得到相应的权利。",
   "sample_vn": "Em thấy phương án này có lý ở một mức độ nào đó nhưng không mấy công bằng. Nó quả là giải quyết được tình trạng thiếu lao động ở nước phát triển, người nước nghèo cũng kiếm được nhiều tiền hơn; nhưng những công nhân này làm việc ở một nước vài năm, thậm chí vài chục năm mà vẫn mãi không được xã hội sở tại đón nhận, có thể bị trục xuất bất cứ lúc nào — với họ như thế quá bấp bênh. Hơn nữa họ đã đóng góp cho đất nước đó, lẽ ra phải được hưởng quyền lợi tương xứng.",
   "note": "Câu thảo luận thứ nhất của 众说纷纭（一）. 客籍工人 = lao động khách (guest worker); 永久居留权 = quyền thường trú; 驱逐 = trục xuất."
  },
  {
   "q_zh": "（众说纷纭·一）你们觉得这些制定客籍工人方案的国家会面临什么实际问题？",
   "q_vn": "(Mỗi người một ý · một) Theo các em, những nước đặt ra phương án lao động khách sẽ gặp phải những vấn đề thực tế nào?",
   "hint": "一则 hoà nhập văn hoá, ngôn ngữ → 二则 con cái của lao động khách (học hành, quốc tịch) → 再者 cư trú bất hợp pháp, phân biệt đối xử → kết luận",
   "sample": "我觉得至少会有三个问题。一是融合问题，客籍工人语言、文化都不同，很容易形成一个个封闭的小圈子；二是下一代的问题，他们的孩子在当地出生、长大，却不是公民，上学和工作都会进退两难；三是歧视问题，当地人可能把他们看成“外人”，社会矛盾就会越发明显。所以这些国家迟早要考虑怎样让他们真正安居乐业。",
   "sample_vn": "Em nghĩ ít nhất sẽ có ba vấn đề. Một là vấn đề hoà nhập: lao động khách khác ngôn ngữ, văn hoá, rất dễ hình thành những nhóm nhỏ khép kín; hai là vấn đề thế hệ sau: con cái họ sinh ra, lớn lên ở nước sở tại mà không phải công dân, chuyện học hành, việc làm đều tiến thoái lưỡng nan; ba là vấn đề kỳ thị: người bản xứ có thể coi họ là “người ngoài”, mâu thuẫn xã hội sẽ ngày càng rõ. Vì vậy sớm muộn gì các nước này cũng phải tính đến chuyện làm sao để họ thật sự an cư lạc nghiệp.",
   "note": "Câu thảo luận thứ hai của 众说纷纭（一）. Ôn 越发 (顶石 Bài 2)."
  },
  {
   "q_zh": "（建言献策·一）假设你们生活在一个富裕的国家，国家劳动力短缺，你赞成国家吸收大量的移民人口吗？如果反对，原因何在？如果支持，在制定相关的移民政策时应该考虑哪些因素？",
   "q_vn": "(Hiến kế · một) Giả sử các em sống ở một nước giàu đang thiếu lao động, em có tán thành nhà nước tiếp nhận một lượng lớn người nhập cư không? Nếu phản đối, lý do ở đâu? Nếu ủng hộ, khi xây dựng chính sách nhập cư cần cân nhắc những yếu tố nào?",
   "hint": "Nêu lập trường → (ủng hộ) các yếu tố: nhu cầu ngành nghề, số lượng phù hợp sức chứa, ngôn ngữ – hoà nhập, quyền lợi và nghĩa vụ, nhà ở, giáo dục con cái → 量力而行",
   "sample": "我有条件地支持。国家缺少劳动力，接纳移民是解决问题的好办法，但一定要量力而行。制定政策时，首先要考虑哪些行业真正缺人，选准需要的人才；其次要考虑城市的承载能力，住房、学校、医院能不能跟上；此外，还要帮助移民学习语言、了解当地文化，让他们享有基本的权利，同时也要遵守当地的法律。这样一来，移民才能真正融入，而不会成为社会的“边缘群体”。",
   "sample_vn": "Em ủng hộ có điều kiện. Đất nước thiếu lao động thì tiếp nhận người nhập cư là cách giải quyết tốt, nhưng nhất định phải liệu sức mà làm. Khi xây dựng chính sách, trước hết phải xem ngành nào thật sự thiếu người, chọn đúng nhân lực cần thiết; thứ hai phải tính đến sức chứa của thành phố: nhà ở, trường học, bệnh viện có theo kịp không; ngoài ra còn phải giúp người nhập cư học ngôn ngữ, hiểu văn hoá địa phương, cho họ được hưởng các quyền cơ bản, đồng thời họ cũng phải tuân thủ pháp luật sở tại. Như vậy người nhập cư mới thật sự hoà nhập, chứ không trở thành “nhóm người bên lề” của xã hội.",
   "note": "Đề 建言献策（一）. Đề sách yêu cầu thảo luận nhóm; ở đây em tự trả lời trước. 承载能力 = sức chứa / khả năng chịu tải."
  },
  {
   "q_zh": "（针锋相对·一）辩论：应支持更严格的移民政策还是更开放的移民政策？请选择一方，说说你的理由。",
   "q_vn": "(Đối đáp · một) Tranh biện: nên ủng hộ chính sách nhập cư chặt chẽ hơn hay cởi mở hơn? Hãy chọn một phe và nêu lý do.",
   "hint": "Phe chặt chẽ: việc làm cho người bản xứ, an ninh, gánh nặng phúc lợi. Phe cởi mở: bù thiếu lao động, đóng thuế, sáng tạo, đa dạng văn hoá. Mở đầu 我方认为 → 2–3 lý do → phản bác phe kia bằng 固然……但……",
   "sample": "我方支持更开放的移民政策。第一，很多发达国家人口老龄化日益严重，没有移民，很多工作没人做；第二，有数据表明，移民不仅填补了劳动力缺口，还交了大量的税，并非只是福利的“消费者”；第三，不同文化的人在一起，更容易产生新的想法。对方认为工作岗位应该留给本国人，这固然可以理解，但很多移民做的恰恰是本国人不愿意做的工作。当然，开放并不等于没有规则，我们支持的是有秩序的开放。",
   "sample_vn": "Phe chúng tôi ủng hộ chính sách nhập cư cởi mở hơn. Thứ nhất, nhiều nước phát triển già hoá dân số ngày càng nghiêm trọng, không có người nhập cư thì nhiều việc không ai làm; thứ hai, có số liệu cho thấy người nhập cư không chỉ lấp chỗ trống lao động mà còn đóng rất nhiều thuế, không phải chỉ là “người tiêu thụ” phúc lợi; thứ ba, người thuộc các nền văn hoá khác nhau ở cùng nhau dễ nảy sinh ý tưởng mới hơn. Phe bạn cho rằng việc làm nên dành cho người bản xứ — điều đó quả là dễ hiểu, nhưng nhiều người nhập cư làm chính những việc người bản xứ không muốn làm. Tất nhiên, cởi mở không có nghĩa là không có luật lệ; chúng tôi ủng hộ sự cởi mở có trật tự.",
   "note": "Đề 针锋相对（一）. Câu mẫu chọn phe cởi mở; em có thể chọn phe ngược lại. Ôn 并非 (顶石 Bài 1)."
  }
 ]
};

var listenExamData = {
 "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Sách 顶石 không có file nghe nên máy đọc thay: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 4 (新生代农民工)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "小李，你在上海打拼这么多年，还打算回老家吗？"
    },
    {
     "sp": "男",
     "zh": "不回了。老家的房子早就拆迁了，我对种地也一窍不通，回去能干什么呢？"
    }
   ],
   "q": "男的为什么不打算回老家？",
   "qvn": "Vì sao người đàn ông không định về quê?",
   "opts": [
    "上海的工资特别高",
    "老家房子没了，他也不会种地",
    "父母都搬到上海了",
    "他在上海买了房"
   ],
   "ans": 1,
   "why": "房子早就拆迁了 + 对种地一窍不通 → nhà ở quê không còn, anh ấy cũng không biết làm ruộng.",
   "words": [
    "打拼",
    "拆迁",
    "一窍不通"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "听说你们公司新来的员工大部分是外地人？"
    },
    {
     "sp": "女",
     "zh": "对，以二十多岁的年轻人居多，有的是从农村来的，干活都特别肯吃苦。"
    }
   ],
   "q": "女的公司新员工有什么特点？",
   "qvn": "Nhân viên mới ở công ty người phụ nữ có đặc điểm gì?",
   "opts": [
    "大多是本地老员工",
    "多数是二十多岁的年轻人",
    "都是大学教授",
    "都不愿意吃苦"
   ],
   "ans": 1,
   "why": "以二十多岁的年轻人居多 → phần lớn là người trẻ hơn hai mươi tuổi.",
   "words": [
    "居多"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "你春节回家待了几天？"
    },
    {
     "sp": "男",
     "zh": "就三天，初三一早就匆匆赶回来了，工地上等着开工呢。"
    }
   ],
   "q": "关于男的，可以知道什么？",
   "qvn": "Có thể biết điều gì về người đàn ông?",
   "opts": [
    "春节没有回家",
    "在家待了一个月",
    "只在家待了三天就回来了",
    "在工地上过的春节"
   ],
   "ans": 2,
   "why": "就三天 + 匆匆赶回来 → chỉ ở nhà ba ngày rồi vội vã quay lại.",
   "words": [
    "匆匆"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "城里条件那么好，你为什么还要回乡下开农场？"
    },
    {
     "sp": "女",
     "zh": "城市固然机会多，可房价我实在望尘莫及。况且家乡现在路修好了，网络也通了，在家创业不比城里差。"
    }
   ],
   "q": "女的为什么回乡创业？",
   "qvn": "Vì sao người phụ nữ về quê khởi nghiệp?",
   "opts": [
    "她在城里找不到工作",
    "城里房价太高，家乡条件也变好了",
    "父母要求她回去",
    "农场是父母留下的"
   ],
   "ans": 1,
   "why": "房价望尘莫及 + 况且路修好了、网络通了 → giá nhà ngoài tầm với, quê lại đã khá lên.",
   "words": [
    "固然",
    "望尘莫及",
    "况且"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "这个城市给外来务工人员的孩子开了好几所公立学校。"
    },
    {
     "sp": "男",
     "zh": "这样一来，他们就不用把孩子留在老家了，一家人总算能在一起了。"
    }
   ],
   "q": "男的认为这样做有什么好处？",
   "qvn": "Người đàn ông cho rằng làm vậy có lợi gì?",
   "opts": [
    "学校的老师更多了",
    "孩子可以和父母住在一起",
    "老家的学校会关门",
    "外地人可以买房了"
   ],
   "ans": 1,
   "why": "不用把孩子留在老家 + 一家人能在一起 → con được ở cùng bố mẹ.",
   "words": [
    "这样一来",
    "务工"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "我想贷款买套大房子，一步到位。"
    },
    {
     "sp": "女",
     "zh": "买房还是要量力而行，别为了面子把自己压得喘不过气来。"
    }
   ],
   "q": "女的是什么意思？",
   "qvn": "Ý người phụ nữ là gì?",
   "opts": [
    "支持他马上买大房子",
    "劝他根据自己的能力来决定",
    "建议他别买房，一直租房",
    "让他向父母借钱"
   ],
   "ans": 1,
   "why": "量力而行 = liệu sức mà làm → khuyên anh ấy quyết định theo khả năng của mình.",
   "words": [
    "量力而行"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói.",
 "items": [
  {
   "scene": "Một người bạn quê ở nông thôn than rằng ở thành phố mãi vẫn thấy mình là người ngoài.",
   "a": {
    "sp": "Bạn",
    "zh": "我在这儿干了五年了，还是觉得自己是个外人。",
    "vn": "Tôi làm ở đây năm năm rồi mà vẫn thấy mình là người ngoài."
   },
   "need": [
    "Dùng 纵然……也……",
    "Động viên bạn"
   ],
   "sample": "纵然现在还不习惯，你也别灰心，慢慢地交些朋友，这座城市总会接纳你的。",
   "sampleVn": "Dù bây giờ còn chưa quen, cậu cũng đừng nản, từ từ kết thêm bạn, thành phố này rồi sẽ đón nhận cậu.",
   "tip": "纵然 + tình hình hiện tại, 也 + lời khuyên; dùng thêm 接纳 của bài.",
   "samplePy": "Zòngrán xiànzài hái bù xíguàn, nǐ yě bié huīxīn, mànmàn de jiāo xiē péngyou, zhè zuò chéngshì zǒng huì jiēnà nǐ de."
  },
  {
   "scene": "Em họ em muốn bỏ học đại học để lên thành phố đi làm ngay kiếm tiền.",
   "a": {
    "sp": "Em họ",
    "zh": "读书太慢了，我想现在就去大城市打工赚钱。",
    "vn": "Học hành chậm quá, em muốn đi thành phố lớn làm thuê kiếm tiền ngay bây giờ."
   },
   "need": [
    "Dùng 固然……可……",
    "Khuyên em suy nghĩ lại"
   ],
   "sample": "早点儿赚钱固然好，可没有学历和技能，在城里只能干最累的活，你还是先把大学读完吧。",
   "sampleVn": "Kiếm tiền sớm thì tốt thật, nhưng không có bằng cấp và kỹ năng thì lên thành phố chỉ làm được việc mệt nhất thôi, em cứ học xong đại học đã.",
   "tip": "Công nhận ý của người kia trước (固然) rồi mới khuyên — lịch sự, thuyết phục hơn.",
   "samplePy": "Zǎodiǎnr zhuànqián gùrán hǎo, kě méiyǒu xuélì hé jìnéng, zài chéng lǐ zhǐnéng gàn zuì lèi de huó, nǐ háishi xiān bǎ dàxué dúwán ba."
  },
  {
   "scene": "Đồng nghiệp hỏi vì sao em không chuyển sang công ty ở thành phố khác dù lương cao hơn.",
   "a": {
    "sp": "Đồng nghiệp",
    "zh": "那家公司工资高一倍，你怎么不去？",
    "vn": "Công ty kia lương gấp đôi, sao cậu không đi?"
   },
   "need": [
    "Dùng 况且",
    "Nêu ít nhất hai lý do"
   ],
   "sample": "那边生活成本也高得多，况且我父母年纪大了，我想离他们近一点儿。",
   "sampleVn": "Bên đó chi phí sinh hoạt cũng cao hơn nhiều, vả lại bố mẹ mình có tuổi rồi, mình muốn ở gần bố mẹ một chút.",
   "tip": "Lý do 1, 况且 + lý do 2 (thường là lý do có sức nặng hơn).",
   "samplePy": "Nàbiān shēnghuó chéngběn yě gāo de duō, kuàngqiě wǒ fùmǔ niánjì dà le, wǒ xiǎng lí tāmen jìn yìdiǎnr."
  },
  {
   "scene": "Trong buổi thảo luận, một bạn nói: “Người nhập cư làm thành phố đông đúc và lộn xộn hơn.”",
   "a": {
    "sp": "Bạn cùng lớp",
    "zh": "外来人口太多，城市变得又挤又乱。",
    "vn": "Người nơi khác đến đông quá, thành phố vừa chật vừa loạn."
   },
   "need": [
    "Dùng 并非 hoặc 不尽然",
    "Dùng 高楼大厦 hoặc 繁华"
   ],
   "sample": "这个说法不尽然吧。城市的高楼大厦有很多是外来务工人员建起来的，没有他们，城市也不会这么繁华。",
   "sampleVn": "Nói vậy không hẳn đâu. Nhiều toà cao ốc của thành phố là do người lao động nơi khác xây nên, không có họ thì thành phố cũng chẳng phồn hoa thế này.",
   "tip": "Phản bác lịch sự bằng 不尽然 (顶石 Bài 2), rồi đưa dẫn chứng.",
   "samplePy": "Zhège shuōfǎ bú jìnrán ba. Chéngshì de gāolóu-dàshà yǒu hěn duō shì wàilái wùgōng rényuán jiàn qǐlai de, méiyǒu tāmen, chéngshì yě bú huì zhème fánhuá."
  },
  {
   "scene": "Bạn em định vay một khoản lớn để mở cửa hàng to ngay ở trung tâm thành phố.",
   "a": {
    "sp": "Bạn",
    "zh": "我要贷款在市中心开一家大店，一下子就做大！",
    "vn": "Mình sẽ vay tiền mở một cửa hàng lớn ở trung tâm, làm lớn ngay một lần!"
   },
   "need": [
    "Dùng 量力而行",
    "Dùng 这样一来"
   ],
   "sample": "开店还是量力而行吧，先在小区附近开家小店试试，这样一来，就算亏了压力也不大。",
   "sampleVn": "Mở cửa hàng vẫn nên liệu sức mà làm, cứ mở một tiệm nhỏ gần khu dân cư thử trước, như vậy dù có lỗ thì áp lực cũng không lớn.",
   "tip": "Lời khuyên (量力而行) + biện pháp cụ thể + 这样一来 + kết quả.",
   "samplePy": "Kāi diàn háishi liànglì-érxíng ba, xiān zài xiǎoqū fùjìn kāi jiā xiǎodiàn shìshi, zhèyàng yì lái, jiùsuàn kuī le yālì yě bú dà."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài khoá là văn báo chí – nghị luận nên dùng nhiều từ văn viết (纵然, 固然, 况且, 不复, 亟待, 被……所); khi nói chuyện thường ngày lại phải dùng khẩu ngữ.",
 "items": [
  {
   "scene": "Em viết bài báo cáo về tình hình lao động nhập cư.",
   "a": "新生代农民工在融入城市的过程中面临诸多障碍。",
   "b": "年轻的农民工想在城里住下来，麻烦事儿可多了。",
   "better": "a",
   "why": "Báo cáo dùng văn viết: 融入, 过程中, 面临诸多障碍. 麻烦事儿可多了 là khẩu ngữ."
  },
  {
   "scene": "Em gọi điện hỏi thăm anh họ đang làm ở công trường.",
   "a": "哥，最近活儿累不累？过年回来吗？",
   "b": "请问您近期的务工状况如何？是否计划于春节期间返乡？",
   "better": "a",
   "why": "Nói chuyện với người nhà dùng khẩu ngữ: 活儿, 累不累, 回来吗. Câu b như phiếu khảo sát."
  },
  {
   "scene": "Em viết kết bài văn nghị luận về vấn đề đô thị hoá.",
   "a": "总而言之，城乡发展不平衡的问题亟待解决。",
   "b": "反正啊，城里和农村差得太远了，得赶紧想想办法。",
   "better": "a",
   "why": "Kết bài nghị luận: 总而言之, 亟待解决. 反正啊, 得赶紧 là lời nói thân mật."
  },
  {
   "scene": "Em nhắn tin cho bạn thân sau khi xem giá nhà.",
   "a": "天哪，市中心的房子贵得离谱，我这辈子都买不起！",
   "b": "市中心的房价令普通工薪阶层望尘莫及。",
   "better": "a",
   "why": "Tin nhắn với bạn: cảm thán, khẩu ngữ (天哪, 贵得离谱). Câu b đúng nhưng như câu báo chí."
  },
  {
   "scene": "Em là MC giới thiệu một phóng sự truyền hình.",
   "a": "今天，我们一起走近一群游离在城市和农村之间的年轻人。",
   "b": "今天咱们来聊聊那些在城里待不下去、回村又不乐意的小年轻。",
   "better": "a",
   "why": "MC truyền hình cần trang trọng, giàu hình ảnh: 走近, 游离在……之间. 咱们聊聊, 小年轻 quá suồng sã."
  },
  {
   "scene": "Em kể với bạn cùng phòng về ông nội.",
   "a": "我爷爷在外面干了一辈子，老了非要回老家，说那儿才是他的根。",
   "b": "我祖父客居他乡多年，晚年终得落叶归根。",
   "better": "a",
   "why": "Kể chuyện với bạn dùng khẩu ngữ: 爷爷, 干了一辈子, 非要. Câu b văn vẻ như văn tế."
  }
 ]
};

var retellData = {
 "intro": "Kể lại nội dung bài khoá bằng lời của em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý, bấm ghi âm rồi nói liền một mạch khoảng 2–3 phút, dùng các từ gợi ý.",
 "outline": [
  {
   "step": "新生代农民工是一群什么样的人？",
   "cue": "庄稼人的后代 · 游离在城乡之间 · 父辈退出城市舞台 · 涌入城市寻梦 · 2.7亿中约1个亿",
   "words": [
    "庄稼人",
    "游离",
    "边缘化",
    "涌入",
    "高楼大厦",
    "居多"
   ]
  },
  {
   "step": "他们在城市过得怎么样？",
   "cue": "向往繁华都市 · 想变身城市人 · 纵然使出浑身解数也无奈彷徨 · 房价望尘莫及 · 为理想或面子坚持",
   "words": [
    "繁华",
    "变身",
    "纵然",
    "浑身解数",
    "诸多",
    "彷徨",
    "望尘莫及",
    "徘徊",
    "困惑",
    "迷茫",
    "残留"
   ]
  },
  {
   "step": "理想和现实有什么差距？",
   "cue": "希望下一代告别“面朝黄土背朝天” · 理想固然很丰满，可现实却很骨感",
   "words": [
    "固然",
    "丰满",
    "骨感"
   ]
  },
  {
   "step": "他们为什么不想回、也不能回农村？",
   "cue": "农村承载童年回忆 · 房子拆迁、小河堆满垃圾，田园牧歌不复存在 · 逢年过节才回家 · 并非一窍不通 · 基础设施落后，况且效益不彰 · 习惯了城市",
   "words": [
    "承载",
    "拆迁",
    "玩耍",
    "田园",
    "牧歌",
    "不复",
    "务工",
    "逢年过节",
    "匆匆",
    "务农",
    "一窍不通",
    "薄弱",
    "况且",
    "不争",
    "打拼",
    "回归"
   ]
  },
  {
   "step": "两代农民工对未来的想法有什么不同？",
   "cue": "第一代：城市的过客，落叶归根 · 新生代：不被城市所接纳，对农村日益疏远，进退两难 · 定居面临诸多障碍、壁垒和瓶颈",
   "words": [
    "过客",
    "归宿",
    "落叶归根",
    "接纳",
    "日益",
    "疏远",
    "进退两难",
    "定居",
    "宏观",
    "壁垒",
    "瓶颈",
    "亟"
   ]
  },
  {
   "step": "应该怎样破解新生代农民工之困？",
   "cue": "首先政府：纳入规划，加大财政投入，共享红利 · 其次城市居民：提升接纳程度，莫让他们遭受歧视 · 此外农民工自己：量力而行，选准地方安居乐业 · 这样一来不会迷失",
   "words": [
    "破解",
    "纳入",
    "财政",
    "红利",
    "冷漠",
    "歧视",
    "量力而行",
    "适宜",
    "安居乐业",
    "偌大",
    "迷失"
   ]
  }
 ],
 "checklist": [
  "Kể đủ 6 phần theo đúng trình tự bài khoá (họ là ai — cuộc sống ở thành phố — lý tưởng và hiện thực — nông thôn — hai thế hệ — giải pháp) chưa?",
  "Đã nói rõ vì sao họ “tiến thoái lưỡng nan”: thành phố không đón nhận, nông thôn không về được chưa?",
  "Có dùng được 纵然……也, 固然……可, 不复, 况且, 被……所, 选准, 这样一来 không?",
  "Có dùng ít nhất 4 thành ngữ (浑身解数, 望尘莫及, 逢年过节, 一窍不通, 落叶归根, 进退两难, 量力而行, 安居乐业) không?",
  "Có kể bằng LỜI MÌNH, nói liền mạch, không đọc thuộc lòng không?"
 ]
};

// ══════════════════════════════════════════
// SGK · 趁热打铁 (tr. PDF 57–58) — sách KHÔNG có đáp án: đáp án tự giải, cô giáo duyệt
// ══════════════════════════════════════════
var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "选词填空（趁热打铁 一）",
  "vn": "Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "tu": [
   "繁华",
   "迷茫",
   "承载",
   "不争",
   "浑身解数",
   "一窍不通",
   "望尘莫及",
   "量力而行",
   "安居乐业"
  ],
  "cau": [
   {
    "s": "大城市竞争十分激烈，这是个＿＿的事实。",
    "dap": [
     "不争"
    ],
    "giai": "Cụm cố định 不争的事实 = sự thật không thể chối cãi."
   },
   {
    "s": "对于心理学我是＿＿，所以不敢随意评论。",
    "dap": [
     "一窍不通"
    ],
    "giai": "Không hiểu gì về tâm lý học → không dám bình luận: 一窍不通."
   },
   {
    "s": "在这个风景优美的小城里，人们＿＿。",
    "dap": [
     "安居乐业"
    ],
    "giai": "Chủ ngữ 人们 + 安居乐业 làm vị ngữ (sống yên ổn, vui với nghề)."
   },
   {
    "s": "没有农民工的汗水，就没有城市的＿＿。",
    "dap": [
     "繁华"
    ],
    "giai": "N + 的繁华: vẻ phồn hoa của thành phố."
   },
   {
    "s": "信仰是无言的指路人，让我们在＿＿中找到出路。",
    "dap": [
     "迷茫"
    ],
    "giai": "Tìm ra lối thoát giữa lúc mất phương hướng → 在迷茫中."
   },
   {
    "s": "金灿灿的稻田中那一串串饱满的稻子，＿＿着农民一整年的梦想。",
    "dap": [
     "承载"
    ],
    "giai": "承载着 + 梦想 (词语搭配 承载梦想)."
   },
   {
    "s": "为了在市场竞争中占有一席之地，商家们动足了脑筋，使出了＿＿。",
    "dap": [
     "浑身解数"
    ],
    "giai": "Khung cố định 使出浑身解数."
   },
   {
    "s": "人要有自知之明，处世做人，要＿＿，不强求自己去做超出能力以外的事情。",
    "dap": [
     "量力而行"
    ],
    "giai": "Vế sau giải thích: không ép mình làm việc quá sức → 量力而行."
   },
   {
    "s": "近年来，他发表的作品无论从质量上还是数量上说，都是我们＿＿的。",
    "dap": [
     "望尘莫及"
    ],
    "giai": "Khung 是 + 我们 + 望尘莫及的: chúng tôi không theo kịp."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "单项选择（趁热打铁 二）",
  "vn": "Chọn một đáp án đúng. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "cau": [
   {
    "s": "随着大批毕业生（　）长期以来号称“世界工厂”的经济体中，人们对市场吸收能力和未来政治局势的担忧也开始加深。",
    "opts": [
     "涌入",
     "流入",
     "深入",
     "进入"
    ],
    "ans": 0,
    "giai": "Chủ ngữ là 大批毕业生 (số đông người) ồ ạt đổ vào → 涌入. 流入 hay dùng cho dòng nước, vốn, hàng hoá; 深入 = đi sâu vào; 进入 trung tính, không thể hiện “một lượng lớn ồ ạt”."
   },
   {
    "s": "在这人来人往的（　）都市，他心中却感到空落落的，有一种说不出的孤独与迷茫。",
    "opts": [
     "繁荣",
     "繁华",
     "繁忙",
     "繁多"
    ],
    "ans": 1,
    "giai": "Tả nơi chốn (都市) náo nhiệt, người qua kẻ lại → 繁华. 繁荣 dùng cho kinh tế, văn hoá; 繁忙 = bận rộn (công việc, giao thông); 繁多 = nhiều chủng loại."
   },
   {
    "s": "（　）以后你成了领导，也没有权利要求别人放弃自己的尊严。",
    "opts": [
     "尽管",
     "不然",
     "虽然",
     "纵然"
    ],
    "ans": 3,
    "giai": "Giả thiết về tương lai (以后你成了领导) + vế sau dùng 也 → 纵然 (= 即使). 尽管 / 虽然 nêu sự thật đã có và hô ứng 但是 / 可是; 不然 = nếu không thì."
   },
   {
    "s": "当爱情（　）了太多不切实际的希望，它也会幻灭得更快。",
    "opts": [
     "承载",
     "承受",
     "承担",
     "接受"
    ],
    "ans": 0,
    "giai": "Tân ngữ là 希望 (điều được gửi gắm) → 承载 (词语搭配: 承载希望). 承受 + áp lực, đau khổ; 承担 + trách nhiệm, chi phí; 接受 + lời mời, quà, ý kiến."
   },
   {
    "s": "警官使出浑身解数，也（　）不了这如乱麻似的谜案。",
    "opts": [
     "解决",
     "解除",
     "破解",
     "解开"
    ],
    "ans": 2,
    "giai": "Tân ngữ là 谜案 (vụ án bí ẩn) → 破解 (phá giải điều hóc búa, bí ẩn). 解除 + 合同, 警报, 关系; 解开 hợp với 谜团 / 绳子, dạng khả năng là 解不开 (không nói 解开不了); 解决 + 问题, nhưng 谜案 cần “phá” mới ra → 破解 sát nhất."
   },
   {
    "s": "该国若要缓解人口老化问题，保持就业人口和退休人口之间的平衡关系，就需要（　）外来移民。",
    "opts": [
     "接待",
     "采纳",
     "采用",
     "接纳"
    ],
    "ans": 3,
    "giai": "Tân ngữ là người (移民) và nghĩa tiếp nhận vào sống, làm việc lâu dài → 接纳 (词语搭配 接纳移民). 接待 = tiếp đón khách ngắn hạn; 采纳 + ý kiến; 采用 + phương pháp, kỹ thuật."
   }
  ]
 },
 {
  "kieu": "gx",
  "de": "用所给的词语和句型回答问题（趁热打铁 三）",
  "vn": "Dùng từ ngữ và mẫu câu cho sẵn trả lời câu hỏi (dựa vào nội dung bài khoá). Sách không in đáp án — dưới đây là câu trả lời mẫu, em diễn đạt khác vẫn được nếu dùng đúng cấu trúc và đúng nội dung.",
  "cau": [
   {
    "s": "为什么新生代农民工在城市感到无奈和彷徨？",
    "tu": "纵然……也……",
    "dap": "因为大城市的房价高得望尘莫及，生活成本高，他们没有稳定的工作和社会保障，孩子也上不了城里的学校。作为外乡人，他们纵然使出浑身解数，也难以真正融入城市，所以难免感到无奈和彷徨。",
    "giai": "Nội dung đoạn 4–5 bài khoá. 纵然 + 使出浑身解数, 也 + 难以融入: dù dốc hết sức cũng khó hoà nhập."
   },
   {
    "s": "为什么新生代农民工不想留在农村？",
    "tu": "况且……，不争的",
    "dap": "一方面，他们在城市打拼多年，已经习惯了城市生活；另一方面，农村的基础设施相对落后，教育、医疗等公共服务相对薄弱，况且农业生产高投入、低回报，效益不彰，这些都是不争的事实，所以他们不想再回归农村。",
    "giai": "Nội dung đoạn 8–9. 况且 nêu thêm lý do “đầu tư cao, lợi nhuận thấp”; 不争的事实 tổng kết."
   },
   {
    "s": "新生代农民工怎样做才不会在城市迷失自己？",
    "tu": "……这样一来……",
    "dap": "新生代农民工自己要量力而行，根据自己的能力和条件，选准适宜发展的地方安居乐业。这样一来，他们才不会在偌大的城市中迷失自己。",
    "giai": "Nội dung đoạn cuối. Biện pháp (量力而行, 选准) + 这样一来 + 才不会……."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 四）",
  "vn": "Dùng các từ cho sẵn điền vào đoạn văn. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "tu": [
   "涌入",
   "歧视",
   "接纳",
   "疏远",
   "定居",
   "打拼",
   "诸多",
   "进退两难",
   "落叶归根"
  ],
  "cau": [
   {
    "s": "在第一代农民工逐渐退出历史舞台、＿＿的同时，新生代农民工不断＿＿城市，正成为当今农民工的主体。第一代农民工大多在城市赚了钱后便会返乡，并没有超出自己所在阶层的想法。而随着新生代农民工对土地情感的＿＿，他们不再视“土”为谋生的根基，甚至认为以土地为生是失败的体现。他们表现出对城市生活更大的向往，以及更强的融入城市的意愿，希望能通过自己的＿＿，最终＿＿城市。然而，这种希望的实现却面临着＿＿困境。新生代农民工一方面同他们的父辈一样，遭受身份＿＿、制度排斥等不公平的待遇，很难被城市＿＿；另一方面，他们失去了对乡土世界的认同感，也无法回归乡村，因此处于＿＿的窘境之中。",
    "dap": [
     "落叶归根",
     "涌入",
     "疏远",
     "打拼",
     "定居",
     "诸多",
     "歧视",
     "接纳",
     "进退两难"
    ],
    "giai": "Lần lượt: ① thế hệ thứ nhất rút khỏi sân khấu, về quê → 落叶归根; ② thế hệ mới không ngừng đổ vào thành phố → 涌入; ③ tình cảm với đất đai nhạt dần → 疏远 (danh từ hoá: ……的疏远); ④ nhờ nỗ lực của mình → 打拼; ⑤ cuối cùng định cư ở thành phố → 定居 + 城市; ⑥ đối mặt với nhiều khó khăn → 诸多 + 困境; ⑦ chịu kỳ thị thân phận → 遭受身份歧视 (词语搭配 遭受歧视); ⑧ khó được thành phố đón nhận → 被城市接纳; ⑨ không vào được thành phố, không về được làng → 进退两难."
   }
  ]
 }
];
