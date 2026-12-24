// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 11: 机器人医生，简直神了！ (Bác sĩ robot — đúng là thần sầu!)
// 第4单元 科技篇 · 课文二 · Bài báo gốc: 胡春艳, 《中国青年报》2017年2月10日第6版 · Nguồn: 顶石中文 高级汉语综合教程 (tr. PDF 145–154; 学以致用 tr. 167–175: 众说纷纭（二）, 针锋相对 辩题二, 妙笔生花（二）)
// 44 từ mới (* = từ mở rộng) · 9 điểm 重点句型与词汇 + 6 成语 · 4 phần 趁热打铁
// Ôn xoáy ốc: ví dụ và bài tập lồng ngữ pháp 顶石 Bài 1–10 (未免, 按说, 并非, 反倒, 不妨, 话又说回来, 越发, 不尽然, 可谓是, 显而易见, 鉴于, 望尘莫及, 不冷不热, 也就是说, 识别…)
// SINH bằng script từ bản soạn — sách không có đáp án: mọi đáp án là đáp án tự giải
// ══════════════════════════════════════════

var vocabData = [
 {
  "zh": "神",
  "py": "shén",
  "pos": "Tính từ",
  "vn": "thần kỳ, tài tình đến khó tin; “đỉnh”, “thần sầu”",
  "hv": "thần",
  "em": "✨",
  "explain": [
   "Sách giải thích: đặc biệt cao siêu hoặc khác thường, khiến người ta kinh ngạc; thần diệu (特别高超或出奇，令人惊异的；神妙). Ví dụ của sách: 神速 (nhanh như thần), 神效 (hiệu quả thần kỳ), 这事真是越说越神了 (chuyện này càng kể càng hoá thần thoại).",
   "Ngoài nghĩa danh từ quen thuộc “thần, thần linh”, ở đây 神 là TÍNH TỪ, rất khẩu ngữ, hay đứng sau 太 / 真 / 简直 và kết thúc bằng 了: 简直神了！ (đỉnh thật!, thần sầu thật!). Giới trẻ còn dùng làm tiền tố khen: 神助攻 (pha kiến tạo thần sầu), 神操作 (thao tác “đỉnh của chóp”). Tiếng Việt nói “thần sầu”, “đỉnh”, chứ không dịch là “thần” trơ trọi."
  ],
  "usage": "简直 / 真 / 太 + 神了; 神 + 速 / 效 / 奇; 越说越神 (kể càng ngày càng thêm thắt). Khẩu ngữ, sắc thái khen ngợi, ngạc nhiên.",
  "collo": [
   "简直神了",
   "神速",
   "神效",
   "越说越神"
  ],
  "exList": [
   {
    "zh": "机器人医生，简直神了！",
    "vn": "Bác sĩ robot, đúng là thần sầu!",
    "py": "Jīqìrén yīshēng, jiǎnzhí shén le!"
   },
   {
    "zh": "这个老中医开的药真神，我才吃了三天，咳嗽就好了。",
    "vn": "Thuốc ông lang này kê đúng là thần kỳ, tôi mới uống ba ngày đã khỏi ho.",
    "py": "Zhège lǎo zhōngyī kāi de yào zhēn shén, wǒ cái chī le sān tiān, késou jiù hǎo le."
   },
   {
    "zh": "他三分钟就把坏了半年的电脑修好了，你说神不神？",
    "vn": "Cậu ấy ba phút đã sửa xong cái máy tính hỏng nửa năm nay, bạn bảo có đỉnh không?",
    "py": "Tā sān fēnzhōng jiù bǎ huài le bàn nián de diànnǎo xiūhǎo le, nǐ shuō shén bu shén?"
   }
  ],
  "colloFull": [
   {
    "zh": "简直神了",
    "vn": "đúng là thần sầu",
    "py": "Jiǎnzhí shén le"
   },
   {
    "zh": "神速",
    "vn": "nhanh như thần",
    "py": "Shénsù"
   },
   {
    "zh": "神效",
    "vn": "hiệu quả thần kỳ",
    "py": "Shénxiào"
   },
   {
    "zh": "越说越神",
    "vn": "càng kể càng hoá thần thoại",
    "py": "Yuè shuō yuè shén"
   },
   {
    "zh": "神助攻",
    "vn": "pha hỗ trợ thần sầu",
    "py": "Shénzhùgōng"
   }
  ],
  "patterns": [
   {
    "s": "N + 简直 / 真 + 神了！",
    "m": "Khen ai / cái gì tài tình đến khó tin"
   },
   {
    "s": "这事越说越神了",
    "m": "Chuyện bị thêu dệt, kể càng lúc càng li kỳ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ứng dụng này chụp ảnh một cái là nhận ra tên loài hoa, đúng là thần sầu!",
    "answer": "这个应用拍张照片就能认出是什么花，简直神了！",
    "note": "简直 + 神了 — khẩu ngữ, cảm thán.",
    "pair": "简直神了",
    "answerPy": "Zhège yìngyòng pāi zhāng zhàopiàn jiù néng rènchū shì shénme huā, jiǎnzhí shén le!"
   },
   {
    "promptLang": "vi",
    "prompt": "Chuyện ấy vốn chẳng có gì, vậy mà càng kể càng li kỳ, nghe cứ như thật.",
    "answer": "那件事本来没什么，可越说越神，听起来跟真的一样。",
    "note": "越说越神 = càng kể càng thêm thắt (ví dụ của sách).",
    "pair": "越说越神",
    "answerPy": "Nà jiàn shì běnlái méi shénme, kě yuè shuō yuè shén, tīng qǐlai gēn zhēn de yíyàng."
   }
  ],
  "n": 1,
  "lesson": 1,
  "ex_zh": "机器人医生，简直神了！",
  "ex_py": "Jīqìrén yīshēng, jiǎnzhí shén le!",
  "ex_vn": "Bác sĩ robot, đúng là thần sầu!"
 },
 {
  "zh": "亮相",
  "py": "liàngxiàng",
  "pos": "Động từ",
  "vn": "xuất hiện trước công chúng, ra mắt, trình làng",
  "hv": "lượng tướng",
  "em": "🎬",
  "explain": [
   "Sách giải thích: lộ diện hoặc biểu diễn công khai (公开露面或表演). Ví dụ: 首次亮相 (lần đầu ra mắt). Gốc là thuật ngữ hí kịch: diễn viên bước ra, dừng lại tạo dáng cho khán giả nhìn rõ.",
   "Là từ ly hợp (sách ghi liàng//xiàng): có thể nói 亮了个相, 亮一下相. Dùng cho người, sản phẩm, công nghệ lần đầu xuất hiện trước công chúng: 新车亮相车展 (xe mới trình làng ở triển lãm). Tiếng Việt: “ra mắt”, “trình làng”, “lộ diện”; KHÔNG có từ “lượng tướng”."
  ],
  "usage": "(首次 / 正式 / 公开) + 亮相; 在……亮相 / 亮相 + 地点 (亮相车展); ly hợp: 亮了个相.",
  "collo": [
   "首次亮相",
   "正式亮相",
   "公开亮相",
   "亮相车展"
  ],
  "exList": [
   {
    "zh": "近日，机器人医生沃森第一次在中国患者面前亮相，并为20多位患者做了义诊。",
    "vn": "Mới đây, bác sĩ robot Watson lần đầu tiên ra mắt trước bệnh nhân Trung Quốc, đồng thời khám miễn phí cho hơn 20 bệnh nhân.",
    "py": "Jìnrì, jīqìrén yīshēng Wòsēn dì-yī cì zài Zhōngguó huànzhě miànqián liàngxiàng, bìng wèi 20 duō wèi huànzhě zuò le yìzhěn."
   },
   {
    "zh": "这款国产电动汽车将在下个月的车展上正式亮相。",
    "vn": "Mẫu ô tô điện nội địa này sẽ chính thức trình làng tại triển lãm ô tô tháng sau.",
    "py": "Zhè kuǎn guóchǎn diàndòng qìchē jiāng zài xià ge yuè de chēzhǎn shàng zhèngshì liàngxiàng."
   },
   {
    "zh": "失踪了三个月的歌手昨晚突然在电视晚会上亮了个相。",
    "vn": "Ca sĩ “mất tích” ba tháng nay tối qua bỗng lộ diện chớp nhoáng trên một chương trình truyền hình.",
    "py": "Shīzōng le sān ge yuè de gēshǒu zuówǎn tūrán zài diànshì wǎnhuì shàng liàng le ge xiàng."
   }
  ],
  "colloFull": [
   {
    "zh": "首次亮相",
    "vn": "lần đầu ra mắt",
    "py": "Shǒucì liàngxiàng"
   },
   {
    "zh": "正式亮相",
    "vn": "chính thức trình làng",
    "py": "Zhèngshì liàngxiàng"
   },
   {
    "zh": "公开亮相",
    "vn": "xuất hiện công khai",
    "py": "Gōngkāi liàngxiàng"
   },
   {
    "zh": "亮相车展",
    "vn": "ra mắt tại triển lãm ô tô",
    "py": "Liàngxiàng chēzhǎn"
   },
   {
    "zh": "在舞台上亮相",
    "vn": "xuất hiện trên sân khấu",
    "py": "Zài wǔtái shàng liàngxiàng"
   }
  ],
  "patterns": [
   {
    "s": "N + 在 + 地点 / 场合 + (首次) 亮相",
    "m": "Ai / cái gì lần đầu ra mắt ở đâu"
   },
   {
    "s": "亮了个相 / 亮一下相",
    "m": "Ly hợp: xuất hiện chớp nhoáng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chiếc điện thoại gập mới sẽ lần đầu ra mắt tại Hà Nội vào tháng sau.",
    "answer": "这款新的折叠手机下个月将在河内首次亮相。",
    "note": "首次亮相; trạng ngữ thời gian + nơi chốn đặt trước động từ.",
    "pair": "首次亮相",
    "answerPy": "Zhè kuǎn xīn de zhédié shǒujī xià ge yuè jiāng zài Hénèi shǒucì liàngxiàng."
   },
   {
    "promptLang": "vi",
    "prompt": "Lẽ ra sản phẩm mới phải trình làng từ tháng trước, vậy mà cứ hoãn mãi.",
    "answer": "按说新产品上个月就该亮相了，却一直推迟。",
    "note": "Ôn 按说 (顶石 Bài 1).",
    "pair": "按说 · 亮相",
    "answerPy": "Ànshuō xīn chǎnpǐn shàng ge yuè jiù gāi liàngxiàng le, què yìzhí tuīchí."
   }
  ],
  "n": 2,
  "lesson": 1,
  "ex_zh": "近日，机器人医生沃森第一次在中国患者面前亮相，并为20多位患者做了义诊。",
  "ex_py": "Jìnrì, jīqìrén yīshēng Wòsēn dì-yī cì zài Zhōngguó huànzhě miànqián liàngxiàng, bìng wèi 20 duō wèi huànzhě zuò le yìzhěn.",
  "ex_vn": "Mới đây, bác sĩ robot Watson lần đầu tiên ra mắt trước bệnh nhân Trung Quốc, đồng thời khám miễn phí cho hơn 20 bệnh nhân."
 },
 {
  "zh": "义诊",
  "py": "yìzhěn",
  "pos": "Động từ",
  "vn": "khám bệnh miễn phí, khám từ thiện",
  "hv": "nghĩa chẩn",
  "em": "🩺",
  "explain": [
   "Sách giải thích: bác sĩ chữa bệnh cho người khác mà không lấy thù lao (医生无报酬地给人治病). 义 ở đây là “làm việc nghĩa, không vì tiền” như trong 义卖 (bán gây quỹ từ thiện), 义演 (biểu diễn gây quỹ), 义工 (tình nguyện viên).",
   "Dùng như động từ (为……义诊, 做义诊) và cả như danh từ (一次义诊, 义诊活动). Tiếng Việt: “khám bệnh miễn phí”, “khám từ thiện”; không nói “nghĩa chẩn”. Ở Việt Nam các đoàn y bác sĩ tình nguyện về vùng sâu vùng xa khám miễn phí chính là 下乡义诊."
  ],
  "usage": "为 + người + 义诊 / 做义诊; 义诊活动; 下乡义诊 (về nông thôn khám miễn phí); họ từ: 义卖, 义演, 义工. (từ mở rộng *)",
  "collo": [
   "做义诊",
   "义诊活动",
   "下乡义诊",
   "免费义诊"
  ],
  "exList": [
   {
    "zh": "近日，机器人医生沃森第一次在中国患者面前亮相，并为20多位患者做了义诊。",
    "vn": "Mới đây, bác sĩ robot Watson lần đầu ra mắt trước bệnh nhân Trung Quốc và khám miễn phí cho hơn 20 người.",
    "py": "Jìnrì, jīqìrén yīshēng Wòsēn dì-yī cì zài Zhōngguó huànzhě miànqián liàngxiàng, bìng wèi 20 duō wèi huànzhě zuò le yìzhěn."
   },
   {
    "zh": "每年暑假，医学院的师生都会到山区为老百姓义诊。",
    "vn": "Mỗi kỳ nghỉ hè, thầy trò trường y đều lên vùng núi khám bệnh miễn phí cho bà con.",
    "py": "Měinián shǔjià, yī xuéyuàn de shīshēng dōu huì dào shānqū wèi lǎobǎixìng yìzhěn."
   },
   {
    "zh": "这次义诊活动吸引了附近几个村子的老人前来看病。",
    "vn": "Đợt khám miễn phí lần này thu hút người già ở mấy làng lân cận đến khám bệnh.",
    "py": "Zhè cì yìzhěn huódòng xīyǐn le fùjìn jǐ ge cūnzi de lǎorén qiánlái kànbìng."
   }
  ],
  "colloFull": [
   {
    "zh": "做义诊",
    "vn": "khám miễn phí",
    "py": "Zuò yìzhěn"
   },
   {
    "zh": "义诊活动",
    "vn": "hoạt động khám từ thiện",
    "py": "Yìzhěn huódòng"
   },
   {
    "zh": "下乡义诊",
    "vn": "về nông thôn khám miễn phí",
    "py": "Xiàxiāng yìzhěn"
   },
   {
    "zh": "为老人义诊",
    "vn": "khám miễn phí cho người già",
    "py": "Wèi lǎorén yìzhěn"
   },
   {
    "zh": "参加义诊",
    "vn": "tham gia khám từ thiện",
    "py": "Cānjiā yìzhěn"
   }
  ],
  "patterns": [
   {
    "s": "为 + đối tượng + 义诊 / 做义诊",
    "m": "Khám miễn phí cho ai"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cuối tuần này bệnh viện tổ chức khám miễn phí ở quảng trường, khám mắt cho người cao tuổi.",
    "answer": "这个周末医院在广场举办义诊活动，为老年人检查眼睛。",
    "note": "义诊活动 (danh từ hoá); 为 + đối tượng + V.",
    "pair": "义诊活动",
    "answerPy": "Zhège zhōumò yīyuàn zài guǎngchǎng jǔbàn yìzhěn huódòng, wèi lǎoniánrén jiǎnchá yǎnjing."
   },
   {
    "promptLang": "vi",
    "prompt": "Hơn chục năm nay ông ấy xưa nay vẫn tranh thủ ngày nghỉ về quê khám miễn phí.",
    "answer": "十几年来，他历来利用假期回家乡义诊。",
    "note": "Ôn 历来 (顶石 Bài 1).",
    "pair": "历来 · 义诊",
    "answerPy": "Shíjǐ nián lái, tā lìlái lìyòng jiàqī huí jiāxiāng yìzhěn."
   }
  ],
  "n": 3,
  "lesson": 1,
  "ex_zh": "近日，机器人医生沃森第一次在中国患者面前亮相，并为20多位患者做了义诊。",
  "ex_py": "Jìnrì, jīqìrén yīshēng Wòsēn dì-yī cì zài Zhōngguó huànzhě miànqián liàngxiàng, bìng wèi 20 duō wèi huànzhě zuò le yìzhěn.",
  "ex_vn": "Mới đây, bác sĩ robot Watson lần đầu ra mắt trước bệnh nhân Trung Quốc và khám miễn phí cho hơn 20 người."
 },
 {
  "zh": "癌症",
  "py": "áizhèng",
  "pos": "Danh từ",
  "vn": "bệnh ung thư",
  "hv": "nham chứng",
  "em": "🎗️",
  "explain": [
   "Sách giải thích: bệnh do có khối u ác tính (生有恶性肿瘤的病). 癌 = ung thư, đứng sau tên cơ quan để gọi tên bệnh: 胃癌 (ung thư dạ dày), 肺癌 (phổi), 乳腺癌 (vú)…; 癌症 là tên gọi chung.",
   "Chú ý phát âm: 癌 đọc ái (thanh 2), không đọc “yán”. Tiếng Việt nói “ung thư”; âm Hán Việt “nham” không dùng. 癌症晚期 = ung thư giai đoạn cuối; 抗癌 = chống ung thư; 防癌 = phòng ung thư."
  ],
  "usage": "得了 / 患了 + 癌症; 癌症 + 患者 / 晚期 / 早期 / 专家; 治疗癌症; Tên bệnh cụ thể: 胃癌, 肺癌, 肝癌…",
  "collo": [
   "癌症患者",
   "癌症晚期",
   "治疗癌症",
   "癌症专家"
  ],
  "exList": [
   {
    "zh": "在印度，它为一名已经无药可救的癌症晚期患者找到了诊疗方案。",
    "vn": "Ở Ấn Độ, nó đã tìm ra phác đồ điều trị cho một bệnh nhân ung thư giai đoạn cuối tưởng như đã hết thuốc chữa.",
    "py": "Zài Yìndù, tā wèi yì míng yǐjīng wúyào-kějiù de áizhèng wǎnqī huànzhě zhǎodào le zhěnliáo fāng'àn."
   },
   {
    "zh": "很多癌症如果能早发现、早治疗，治愈率会大大提高。",
    "vn": "Nhiều loại ung thư nếu phát hiện sớm, điều trị sớm thì tỉ lệ khỏi bệnh sẽ tăng lên rất nhiều.",
    "py": "Hěn duō áizhèng rúguǒ néng zǎo fāxiàn, zǎo zhìliáo, zhìyùlǜ huì dàdà tígāo."
   },
   {
    "zh": "吸烟会大大增加患癌症的风险，这一点显而易见。",
    "vn": "Hút thuốc làm tăng mạnh nguy cơ mắc ung thư, điều này rõ như ban ngày. (Ôn 显而易见 — 顶石 Bài 3)",
    "py": "Xīyān huì dàdà zēngjiā huàn áizhèng de fēngxiǎn, zhè yìdiǎn xiǎn'éryìjiàn."
   }
  ],
  "colloFull": [
   {
    "zh": "癌症患者",
    "vn": "bệnh nhân ung thư",
    "py": "Áizhèng huànzhě"
   },
   {
    "zh": "癌症晚期",
    "vn": "ung thư giai đoạn cuối",
    "py": "Áizhèng wǎnqī"
   },
   {
    "zh": "治疗癌症",
    "vn": "điều trị ung thư",
    "py": "Zhìliáo áizhèng"
   },
   {
    "zh": "癌症专家",
    "vn": "chuyên gia ung thư",
    "py": "Áizhèng zhuānjiā"
   },
   {
    "zh": "得了癌症",
    "vn": "mắc bệnh ung thư",
    "py": "Dé le áizhèng"
   }
  ],
  "patterns": [
   {
    "s": "得了 / 患了 + 癌症",
    "m": "Mắc ung thư"
   },
   {
    "s": "Cơ quan + 癌 (胃癌 / 肺癌…)",
    "m": "Gọi tên bệnh ung thư cụ thể"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ung thư không còn là “án tử” nữa, nhiều bệnh nhân đã sống được rất nhiều năm.",
    "answer": "癌症已经不再是“死刑判决”了，很多患者又活了很多年。",
    "note": "癌症 + 患者; 不再是 = không còn là.",
    "pair": "癌症患者",
    "answerPy": "Áizhèng yǐjīng bú zài shì “sǐxíng pànjué” le, hěn duō huànzhě yòu huó le hěn duō nián."
   },
   {
    "promptLang": "vi",
    "prompt": "Mắc ung thư không có nghĩa là hết hi vọng, mấu chốt là phát hiện sớm.",
    "answer": "得了癌症并不意味着没有希望，关键在于早发现。",
    "note": "Ôn 意味着 (顶石 Bài 3), 关键在于.",
    "pair": "意味着 · 癌症",
    "answerPy": "Dé le áizhèng bìng bú yìwèizhe méiyǒu xīwàng, guānjiàn zàiyú zǎo fāxiàn."
   }
  ],
  "n": 4,
  "lesson": 1,
  "ex_zh": "在印度，它为一名已经无药可救的癌症晚期患者找到了诊疗方案。",
  "ex_py": "Zài Yìndù, tā wèi yì míng yǐjīng wúyào-kějiù de áizhèng wǎnqī huànzhě zhǎodào le zhěnliáo fāng'àn.",
  "ex_vn": "Ở Ấn Độ, nó đã tìm ra phác đồ điều trị cho một bệnh nhân ung thư giai đoạn cuối tưởng như đã hết thuốc chữa."
 },
 {
  "zh": "诊疗",
  "py": "zhěnliáo",
  "pos": "Động từ",
  "vn": "chẩn đoán và điều trị, khám chữa bệnh",
  "hv": "chẩn liệu",
  "em": "🏥",
  "explain": [
   "Sách giải thích: chẩn đoán và điều trị (诊断和治疗). Ví dụ: 诊疗室 (phòng khám), 诊疗器械 (dụng cụ y tế), 免费诊疗 (khám chữa miễn phí).",
   "Từ ghép rút gọn kiểu văn viết: 诊 (chẩn đoán) + 疗 (điều trị). Hay làm định ngữ: 诊疗方案 (phác đồ điều trị), 诊疗效率, 诊疗服务. Tiếng Việt: “khám chữa bệnh”; “phác đồ điều trị” = 诊疗方案 / 治疗方案."
  ],
  "usage": "诊疗 + 方案 / 室 / 器械 / 服务 / 效率; 免费诊疗; 参与诊疗. Văn viết y tế. (từ mở rộng *)",
  "collo": [
   "诊疗方案",
   "诊疗室",
   "诊疗器械",
   "免费诊疗"
  ],
  "exList": [
   {
    "zh": "其诊疗的速度与精准让一众医学权威甚为惊叹！",
    "vn": "Tốc độ và độ chính xác trong khám chữa bệnh của nó khiến hàng loạt chuyên gia đầu ngành vô cùng kinh ngạc!",
    "py": "Qí zhěnliáo de sùdù yǔ jīngzhǔn ràng yízhòng yīxué quánwēi shènwéi jīngtàn!"
   },
   {
    "zh": "互联网医院让山区的病人在家里也能得到专家的诊疗。",
    "vn": "Bệnh viện trực tuyến giúp người bệnh vùng núi ở nhà cũng được chuyên gia khám chữa.",
    "py": "Hùliánwǎng yīyuàn ràng shānqū de bìngrén zài jiāli yě néng dédào zhuānjiā de zhěnliáo."
   },
   {
    "zh": "诊疗室里的器械每天都要严格消毒。",
    "vn": "Dụng cụ trong phòng khám ngày nào cũng phải tiệt trùng nghiêm ngặt.",
    "py": "Zhěnliáo shì lǐ de qìxiè měitiān dōu yào yángé xiāodú."
   }
  ],
  "colloFull": [
   {
    "zh": "诊疗方案",
    "vn": "phác đồ điều trị",
    "py": "Zhěnliáo fāng'àn"
   },
   {
    "zh": "诊疗室",
    "vn": "phòng khám",
    "py": "Zhěnliáo shì"
   },
   {
    "zh": "诊疗器械",
    "vn": "dụng cụ khám chữa bệnh",
    "py": "Zhěnliáo qìxiè"
   },
   {
    "zh": "免费诊疗",
    "vn": "khám chữa miễn phí",
    "py": "Miǎnfèi zhěnliáo"
   },
   {
    "zh": "诊疗效率",
    "vn": "hiệu suất khám chữa bệnh",
    "py": "Zhěnliáo xiàolǜ"
   }
  ],
  "patterns": [
   {
    "s": "为 + 患者 + 制定 / 提供 + 诊疗方案",
    "m": "Lập / đưa ra phác đồ điều trị cho bệnh nhân"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bác sĩ lập cho mỗi bệnh nhân một phác đồ điều trị riêng.",
    "answer": "医生为每一位患者制定了不同的诊疗方案。",
    "note": "制定 + 诊疗方案.",
    "pair": "诊疗方案",
    "answerPy": "Yīshēng wèi měi yí wèi huànzhě zhìdìng le bùtóng de zhěnliáo fāng'àn."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhờ ứng dụng trí tuệ nhân tạo, hiệu suất khám chữa bệnh của bệnh viện này đã nâng lên rất nhiều.",
    "answer": "得益于人工智能的应用，这家医院的诊疗效率大大提高了。",
    "note": "Ôn 得益于 (顶石 Bài 5).",
    "pair": "得益于 · 诊疗",
    "answerPy": "Déyì yú réngōng zhìnéng de yìngyòng, zhè jiā yīyuàn de zhěnliáo xiàolǜ dàdà tígāo le."
   }
  ],
  "n": 5,
  "lesson": 1,
  "ex_zh": "其诊疗的速度与精准让一众医学权威甚为惊叹！",
  "ex_py": "Qí zhěnliáo de sùdù yǔ jīngzhǔn ràng yízhòng yīxué quánwēi shènwéi jīngtàn!",
  "ex_vn": "Tốc độ và độ chính xác trong khám chữa bệnh của nó khiến hàng loạt chuyên gia đầu ngành vô cùng kinh ngạc!"
 },
 {
  "zh": "确诊",
  "py": "quèzhěn",
  "pos": "Động từ",
  "vn": "chẩn đoán xác định, khẳng định mắc bệnh",
  "hv": "xác chẩn",
  "em": "📋",
  "explain": [
   "Sách giải thích: đưa ra chẩn đoán rõ ràng (做出明确的诊断). Ví dụ của sách: 确诊病例 (ca bệnh đã xác định), 经过检查，确诊为肺炎 (sau khi kiểm tra, xác định là viêm phổi).",
   "Khung hay gặp: (被)确诊为 + tên bệnh; 确诊 + 病例 / 患者. Khác 诊断 (chẩn đoán nói chung, có thể sai), 确诊 là đã CHẮC CHẮN. Thời dịch bệnh, báo chí Việt nói “ca mắc / ca dương tính đã được xác định” = 确诊病例."
  ],
  "usage": "(被) 确诊为 + bệnh; 确诊 + 病例 / 患者; 经过检查确诊.",
  "collo": [
   "确诊病例",
   "确诊为肺炎",
   "被确诊",
   "尚未确诊"
  ],
  "exList": [
   {
    "zh": "在日本，它只花了10分钟就确诊了一例罕见白血病。",
    "vn": "Ở Nhật Bản, nó chỉ mất 10 phút đã chẩn đoán xác định một ca bạch cầu hiếm gặp.",
    "py": "Zài Rìběn, tā zhǐ huā le 10 fēnzhōng jiù quèzhěn le yí lì hǎnjiàn báixuèbìng."
   },
   {
    "zh": "他咳嗽了一个多月，到医院一查，被确诊为肺炎。",
    "vn": "Anh ấy ho hơn một tháng, đến viện kiểm tra thì được xác định là viêm phổi.",
    "py": "Tā késou le yí ge duō yuè, dào yīyuàn yì chá, bèi quèzhěn wéi fèiyán."
   },
   {
    "zh": "病因尚未确诊，医生建议他先住院观察几天。",
    "vn": "Nguyên nhân bệnh vẫn chưa xác định được, bác sĩ khuyên anh ấy nằm viện theo dõi vài ngày trước đã.",
    "py": "Bìngyīn shàngwèi quèzhěn, yīshēng jiànyì tā xiān zhùyuàn guānchá jǐ tiān."
   }
  ],
  "colloFull": [
   {
    "zh": "确诊病例",
    "vn": "ca bệnh đã xác định",
    "py": "Quèzhěn bìnglì"
   },
   {
    "zh": "确诊为肺炎",
    "vn": "được xác định là viêm phổi",
    "py": "Quèzhěn wéi fèiyán"
   },
   {
    "zh": "被确诊",
    "vn": "bị chẩn đoán xác định",
    "py": "Bèi quèzhěn"
   },
   {
    "zh": "尚未确诊",
    "vn": "chưa xác định được",
    "py": "Shàngwèi quèzhěn"
   },
   {
    "zh": "确诊患者",
    "vn": "bệnh nhân đã xác định mắc bệnh",
    "py": "Quèzhěn huànzhě"
   }
  ],
  "patterns": [
   {
    "s": "A + (被) 确诊为 + tên bệnh",
    "m": "A được xác định mắc bệnh gì"
   },
   {
    "s": "经过……检查，确诊……",
    "m": "Sau khi kiểm tra … xác định …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sau ba lần xét nghiệm, cô ấy được xác định mắc bệnh tiểu đường.",
    "answer": "经过三次化验，她被确诊为糖尿病。",
    "note": "被确诊为 + tên bệnh.",
    "pair": "确诊为",
    "answerPy": "Jīngguò sān cì huàyàn, tā bèi quèzhěn wéi tángniàobìng."
   },
   {
    "promptLang": "vi",
    "prompt": "Ông ấy cứ nghĩ mình chỉ cảm cúm thôi, không ngờ lại được xác định là ung thư phổi.",
    "answer": "他还以为自己只是感冒，没想到被确诊为肺癌。",
    "note": "以为 (tưởng — sai) + 没想到.",
    "pair": "确诊 · 以为",
    "answerPy": "Tā hái yǐwéi zìjǐ zhǐshì gǎnmào, méi xiǎngdào bèi quèzhěn wéi fèi'ái."
   }
  ],
  "n": 6,
  "lesson": 1,
  "ex_zh": "在日本，它只花了10分钟就确诊了一例罕见白血病。",
  "ex_py": "Zài Rìběn, tā zhǐ huā le 10 fēnzhōng jiù quèzhěn le yí lì hǎnjiàn báixuèbìng.",
  "ex_vn": "Ở Nhật Bản, nó chỉ mất 10 phút đã chẩn đoán xác định một ca bạch cầu hiếm gặp."
 },
 {
  "zh": "罕见",
  "py": "hǎnjiàn",
  "pos": "Tính từ",
  "vn": "hiếm thấy, hiếm gặp",
  "hv": "hãn kiến",
  "em": "💎",
  "explain": [
   "Sách giải thích: ít thấy (少见). Ví dụ: 罕见的奇迹 (kỳ tích hiếm thấy). 罕 = hiếm (như 罕有); Hán Việt “hãn” — gần với “hãn hữu” của tiếng Việt.",
   "Sắc thái văn viết hơn 少见. Hay làm định ngữ (罕见的病 / 罕见病, 罕见的大雪) hoặc vị ngữ sau 十分 / 极为 / 世间 (世间罕见 = trên đời hiếm có). 百年罕见 = trăm năm có một."
  ],
  "usage": "罕见 + 的 + N / 罕见病; 十分 / 极为 + 罕见; 世间罕见, 百年罕见.",
  "collo": [
   "罕见病",
   "罕见的奇迹",
   "百年罕见",
   "世间罕见"
  ],
  "exList": [
   {
    "zh": "在日本，它只花了10分钟就确诊了一例罕见白血病。",
    "vn": "Ở Nhật Bản, nó chỉ mất 10 phút đã xác định được một ca bạch cầu hiếm gặp.",
    "py": "Zài Rìběn, tā zhǐ huā le 10 fēnzhōng jiù quèzhěn le yí lì hǎnjiàn báixuèbìng."
   },
   {
    "zh": "今年冬天，北方下了一场百年罕见的大雪。",
    "vn": "Mùa đông năm nay miền Bắc có một trận tuyết lớn trăm năm hiếm gặp.",
    "py": "Jīnnián dōngtiān, běifāng xià le yì chǎng bǎi nián hǎnjiàn de dàxuě."
   },
   {
    "zh": "一个五岁的孩子能背出三百首唐诗，这种情况十分罕见。",
    "vn": "Một đứa trẻ năm tuổi thuộc ba trăm bài thơ Đường, trường hợp như thế rất hiếm thấy.",
    "py": "Yí ge wǔ suì de háizi néng bèichū sānbǎi shǒu Tángshī, zhè zhǒng qíngkuàng shífēn hǎnjiàn."
   }
  ],
  "colloFull": [
   {
    "zh": "罕见病",
    "vn": "bệnh hiếm",
    "py": "Hǎnjiàn bìng"
   },
   {
    "zh": "罕见的奇迹",
    "vn": "kỳ tích hiếm thấy",
    "py": "Hǎnjiàn de qíjì"
   },
   {
    "zh": "百年罕见",
    "vn": "trăm năm hiếm gặp",
    "py": "Bǎi nián hǎnjiàn"
   },
   {
    "zh": "世间罕见",
    "vn": "trên đời hiếm có",
    "py": "Shìjiān hǎnjiàn"
   },
   {
    "zh": "极为罕见",
    "vn": "cực kỳ hiếm",
    "py": "Jíwéi hǎnjiàn"
   }
  ],
  "patterns": [
   {
    "s": "(百年 / 世间 / 极为) 罕见 + 的 + N",
    "m": "Hiếm thấy đến mức nào"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ở Việt Nam, tuyết rơi là hiện tượng rất hiếm gặp, chỉ thỉnh thoảng có ở Sa Pa.",
    "answer": "在越南，下雪是一种十分罕见的现象，只有沙坝偶尔会下。",
    "note": "十分罕见的现象.",
    "pair": "十分罕见",
    "answerPy": "Zài Yuènán, xià xuě shì yì zhǒng shífēn hǎnjiàn de xiànxiàng, zhǐyǒu Shābà ǒu'ěr huì xià."
   },
   {
    "promptLang": "vi",
    "prompt": "Loại bệnh hiếm này xưa nay rất khó chẩn đoán.",
    "answer": "这种罕见病历来很难确诊。",
    "note": "Ôn 历来 (顶石 Bài 1); 罕见病 + 确诊.",
    "pair": "历来 · 罕见病",
    "answerPy": "Zhè zhǒng hǎnjiàn bìng lìlái hěn nán quèzhěn."
   }
  ],
  "n": 7,
  "lesson": 1,
  "ex_zh": "在日本，它只花了10分钟就确诊了一例罕见白血病。",
  "ex_py": "Zài Rìběn, tā zhǐ huā le 10 fēnzhōng jiù quèzhěn le yí lì hǎnjiàn báixuèbìng.",
  "ex_vn": "Ở Nhật Bản, nó chỉ mất 10 phút đã xác định được một ca bạch cầu hiếm gặp."
 },
 {
  "zh": "白血病",
  "py": "báixuèbìng",
  "pos": "Danh từ",
  "vn": "bệnh bạch cầu, ung thư máu",
  "hv": "bạch huyết bệnh",
  "em": "🩸",
  "explain": [
   "Sách giải thích: một loại bệnh có triệu chứng bạch cầu tăng bất thường, thiếu máu, xuất huyết, lá lách sưng to, chóng mặt…; tên gọi dân gian là 血癌 (ung thư máu).",
   "Tiếng Việt gọi “bệnh bạch cầu” hoặc “ung thư máu”. Cẩn thận bẫy Hán Việt: “bạch huyết” trong tiếng Việt là dịch lympho (淋巴), không phải 白血. Phát âm: 血 trong từ này đọc xuè (văn đọc), khẩu ngữ đôi khi nghe xiě."
  ],
  "usage": "得了 / 患 + 白血病; 白血病患者; 俗称血癌. (từ mở rộng *)",
  "collo": [
   "白血病患者",
   "急性白血病",
   "治疗白血病",
   "俗称血癌"
  ],
  "exList": [
   {
    "zh": "在日本，它只花了10分钟就确诊了一例罕见白血病。",
    "vn": "Ở Nhật Bản, nó chỉ mất 10 phút đã xác định một ca bạch cầu hiếm gặp.",
    "py": "Zài Rìběn, tā zhǐ huā le 10 fēnzhōng jiù quèzhěn le yí lì hǎnjiàn báixuèbìng."
   },
   {
    "zh": "这个七岁的孩子得了白血病，全校师生都为他捐了款。",
    "vn": "Đứa bé bảy tuổi này mắc bệnh bạch cầu, toàn bộ thầy trò trong trường đều quyên góp cho em.",
    "py": "Zhège qī suì de háizi dé le báixuèbìng, quánxiào shīshēng dōu wèi tā juān le kuǎn."
   },
   {
    "zh": "捐献骨髓可以挽救白血病患者的生命。",
    "vn": "Hiến tuỷ xương có thể cứu sống bệnh nhân ung thư máu.",
    "py": "Juānxiàn gǔsuǐ kěyǐ wǎnjiù báixuèbìng huànzhě de shēngmìng."
   }
  ],
  "colloFull": [
   {
    "zh": "白血病患者",
    "vn": "bệnh nhân bạch cầu",
    "py": "Báixuèbìng huànzhě"
   },
   {
    "zh": "急性白血病",
    "vn": "bạch cầu cấp tính",
    "py": "Jíxìng báixuèbìng"
   },
   {
    "zh": "治疗白血病",
    "vn": "điều trị bệnh bạch cầu",
    "py": "Zhìliáo báixuèbìng"
   },
   {
    "zh": "俗称血癌",
    "vn": "dân gian gọi là ung thư máu",
    "py": "Súchēng xuè'ái"
   },
   {
    "zh": "得了白血病",
    "vn": "mắc bệnh bạch cầu",
    "py": "Dé le báixuèbìng"
   }
  ],
  "patterns": [
   {
    "s": "得了 / 患有 + 白血病",
    "m": "Mắc bệnh bạch cầu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bệnh bạch cầu dân gian thường gọi là ung thư máu.",
    "answer": "白血病俗称血癌。",
    "note": "俗称 = tục gọi (theo đúng lời giải nghĩa của sách).",
    "pair": "俗称血癌",
    "answerPy": "Báixuèbìng súchēng xuè'ái."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhờ có y học hiện đại, rất nhiều trẻ mắc bệnh bạch cầu đã khỏi hẳn.",
    "answer": "得益于现代医学，许多患白血病的孩子都已经完全治愈了。",
    "note": "Ôn 得益于 (顶石 Bài 5).",
    "pair": "得益于 · 白血病",
    "answerPy": "Déyì yú xiàndài yīxué, xǔduō huàn báixuèbìng de háizi dōu yǐjīng wánquán zhìyù le."
   }
  ],
  "n": 8,
  "lesson": 1,
  "ex_zh": "在日本，它只花了10分钟就确诊了一例罕见白血病。",
  "ex_py": "Zài Rìběn, tā zhǐ huā le 10 fēnzhōng jiù quèzhěn le yí lì hǎnjiàn báixuèbìng.",
  "ex_vn": "Ở Nhật Bản, nó chỉ mất 10 phút đã xác định một ca bạch cầu hiếm gặp."
 },
 {
  "zh": "精准",
  "py": "jīngzhǔn",
  "pos": "Tính từ",
  "vn": "chính xác cao, chuẩn xác",
  "hv": "tinh chuẩn",
  "em": "🎯",
  "explain": [
   "Sách giải thích: rất chính xác; chính xác tinh vi (非常准确；精确). Ví dụ: 精准判断 (phán đoán chuẩn xác), 精准定位 (định vị chính xác).",
   "Mạnh hơn 准确: 精 = tinh, tỉ mỉ đến từng chi tiết. Rất hay gặp trong ngôn ngữ chính sách, công nghệ, y khoa hiện nay: 精准扶贫 (giảm nghèo đúng đối tượng), 精准医疗 (y học chính xác), 精准推荐 (gợi ý trúng đích). Có thể làm danh từ: 速度与精准 (tốc độ và độ chính xác)."
  ],
  "usage": "精准 + 判断 / 定位 / 评估 / 推荐 / 打击; 十分精准; 精准地 + V. (từ mở rộng *)",
  "collo": [
   "精准判断",
   "精准定位",
   "精准评估",
   "精准推荐"
  ],
  "exList": [
   {
    "zh": "其诊疗的速度与精准让一众医学权威甚为惊叹！",
    "vn": "Tốc độ và độ chính xác trong chẩn trị của nó khiến hàng loạt chuyên gia đầu ngành vô cùng kinh ngạc!",
    "py": "Qí zhěnliáo de sùdù yǔ jīngzhǔn ràng yízhòng yīxué quánwēi shènwéi jīngtàn!"
   },
   {
    "zh": "购物网站会根据你的浏览记录，精准推荐你可能喜欢的商品。",
    "vn": "Trang mua sắm sẽ dựa vào lịch sử duyệt web của bạn để gợi ý trúng những món hàng bạn có thể thích.",
    "py": "Gòuwù wǎngzhàn huì gēnjù nǐ de liúlǎn jìlù, jīngzhǔn tuījiàn nǐ kěnéng xǐhuan de shāngpǐn."
   },
   {
    "zh": "天气预报越来越精准，连哪个小时下雨都能预测出来。",
    "vn": "Dự báo thời tiết ngày càng chuẩn xác, đến cả mấy giờ mưa cũng đoán được.",
    "py": "Tiānqì yùbào yuèláiyuè jīngzhǔn, lián nǎge xiǎoshí xiàyǔ dōu néng yùcè chūlai."
   }
  ],
  "colloFull": [
   {
    "zh": "精准判断",
    "vn": "phán đoán chuẩn xác",
    "py": "Jīngzhǔn pànduàn"
   },
   {
    "zh": "精准定位",
    "vn": "định vị chính xác",
    "py": "Jīngzhǔn dìngwèi"
   },
   {
    "zh": "精准评估",
    "vn": "đánh giá chính xác",
    "py": "Jīngzhǔn pínggū"
   },
   {
    "zh": "精准推荐",
    "vn": "gợi ý trúng đích",
    "py": "Jīngzhǔn tuījiàn"
   },
   {
    "zh": "精准医疗",
    "vn": "y học chính xác",
    "py": "Jīngzhǔn yīliáo"
   }
  ],
  "patterns": [
   {
    "s": "精准 + 地 + V (精准地找到 / 判断)",
    "m": "Làm gì một cách chuẩn xác"
   },
   {
    "s": "……的速度与精准",
    "m": "Danh từ hoá: tốc độ và độ chính xác"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhờ định vị chính xác, đội cứu hộ chỉ mất nửa tiếng đã tìm thấy người leo núi bị lạc.",
    "answer": "靠着精准定位，救援队只花了半个小时就找到了迷路的登山者。",
    "note": "精准定位 — từ trong lời giải nghĩa của sách.",
    "pair": "精准定位",
    "answerPy": "Kào zhe jīngzhǔn dìngwèi, jiùyuán duì zhǐ huā le bàn ge xiǎoshí jiù zhǎodào le mílù de dēngshān zhě."
   },
   {
    "promptLang": "vi",
    "prompt": "Dự báo thời tiết có chuẩn xác hay không phụ thuộc vào số liệu có đủ hay không.",
    "answer": "天气预报精准不精准，取决于数据够不够。",
    "note": "Ôn 取决于 (顶石 Bài 7).",
    "pair": "取决于 · 精准",
    "answerPy": "Tiānqì yùbào jīngzhǔn bù jīngzhǔn, qǔjué yú shùjù gòu bu gòu."
   }
  ],
  "n": 9,
  "lesson": 1,
  "ex_zh": "其诊疗的速度与精准让一众医学权威甚为惊叹！",
  "ex_py": "Qí zhěnliáo de sùdù yǔ jīngzhǔn ràng yízhòng yīxué quánwēi shènwéi jīngtàn!",
  "ex_vn": "Tốc độ và độ chính xác trong chẩn trị của nó khiến hàng loạt chuyên gia đầu ngành vô cùng kinh ngạc!"
 },
 {
  "zh": "权威",
  "py": "quánwēi",
  "pos": "Danh từ",
  "vn": "người / cơ quan có uy tín nhất, chuyên gia đầu ngành; (tính từ) có uy tín",
  "hv": "quyền uy",
  "em": "🎓",
  "explain": [
   "Sách giải thích: người và sự vật có địa vị cao nhất trong một phạm vi nào đó (在某种范围里最有地位的人和事物). Ví dụ: 医学权威 (chuyên gia đầu ngành y học), 学术权威 (người có uy tín học thuật hàng đầu).",
   "Cũng dùng như tính từ: 权威医院 (bệnh viện hàng đầu), 最权威的杂志 (tạp chí uy tín nhất), 权威人士. Bẫy Hán Việt: “quyền uy” tiếng Việt nghiêng về quyền lực, sự hống hách; còn 权威 chủ yếu là UY TÍN CHUYÊN MÔN. Dịch: “chuyên gia đầu ngành”, “uy tín nhất”, “có thẩm quyền”. 一众医学权威 = hàng loạt chuyên gia đầu ngành y."
  ],
  "usage": "医学 / 学术 + 权威; 权威 + 医院 / 杂志 / 人士 / 机构; 挑战权威, 不惧权威.",
  "collo": [
   "医学权威",
   "学术权威",
   "权威杂志",
   "不惧权威"
  ],
  "exList": [
   {
    "zh": "其诊疗的速度与精准让一众医学权威甚为惊叹！",
    "vn": "Tốc độ và độ chính xác của nó khiến hàng loạt chuyên gia đầu ngành y học vô cùng kinh ngạc!",
    "py": "Qí zhěnliáo de sùdù yǔ jīngzhǔn ràng yízhòng yīxué quánwēi shènwéi jīngtàn!"
   },
   {
    "zh": "这篇论文发表在国际上最权威的医学杂志上。",
    "vn": "Bài luận văn này được đăng trên tạp chí y học uy tín nhất thế giới.",
    "py": "Zhè piān lùnwén fābiǎo zài guójì shàng zuì quánwēi de yīxué zázhì shàng."
   },
   {
    "zh": "年轻的研究者敢于挑战权威，科学才能不断进步。",
    "vn": "Các nhà nghiên cứu trẻ dám thách thức những người đầu ngành thì khoa học mới không ngừng tiến bộ.",
    "py": "Niánqīng de yánjiūzhě gǎnyú tiǎozhàn quánwēi, kēxué cáinéng búduàn jìnbù."
   }
  ],
  "colloFull": [
   {
    "zh": "医学权威",
    "vn": "chuyên gia đầu ngành y",
    "py": "Yīxué quánwēi"
   },
   {
    "zh": "学术权威",
    "vn": "người có uy tín học thuật hàng đầu",
    "py": "Xuéshù quánwēi"
   },
   {
    "zh": "权威杂志",
    "vn": "tạp chí uy tín",
    "py": "Quánwēi zázhì"
   },
   {
    "zh": "不惧权威",
    "vn": "không sợ người có uy tín",
    "py": "Bú jù quánwēi"
   },
   {
    "zh": "权威机构",
    "vn": "cơ quan có thẩm quyền",
    "py": "Quánwēi jīgòu"
   }
  ],
  "patterns": [
   {
    "s": "领域 + 权威 (医学权威)",
    "m": "Chuyên gia đầu ngành của lĩnh vực"
   },
   {
    "s": "权威 + 的 + N / 权威 + N",
    "m": "Tính từ: có uy tín nhất"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tin này đến từ cơ quan có thẩm quyền, không phải tin đồn trên mạng.",
    "answer": "这个消息来自权威机构，并非网上的传言。",
    "note": "权威机构; ôn 并非 (顶石 Bài 1).",
    "pair": "权威 · 并非",
    "answerPy": "Zhège xiāoxi láizì quánwēi jīgòu, bìngfēi wǎngshang de chuányán."
   },
   {
    "promptLang": "vi",
    "prompt": "Ngay cả chuyên gia đầu ngành cũng có lúc sai, chúng ta không nên mù quáng tin theo.",
    "answer": "连权威也有出错的时候，我们不应该盲目相信。",
    "note": "连……也…….",
    "pair": "连 · 权威",
    "answerPy": "Lián quánwēi yě yǒu chūcuò de shíhou, wǒmen bú yīnggāi mángmù xiāngxìn."
   }
  ],
  "n": 10,
  "lesson": 1,
  "ex_zh": "其诊疗的速度与精准让一众医学权威甚为惊叹！",
  "ex_py": "Qí zhěnliáo de sùdù yǔ jīngzhǔn ràng yízhòng yīxué quánwēi shènwéi jīngtàn!",
  "ex_vn": "Tốc độ và độ chính xác của nó khiến hàng loạt chuyên gia đầu ngành y học vô cùng kinh ngạc!"
 },
 {
  "zh": "甚为",
  "py": "shènwéi",
  "pos": "Phó từ",
  "vn": "rất, hết sức, vô cùng (văn viết)",
  "hv": "thậm vi",
  "em": "📈",
  "explain": [
   "Sách giải thích: biểu thị mức độ khá cao (表示程度相当高). Ví dụ của sách: 甚为热情 (hết sức nhiệt tình), 甚为不满 (vô cùng bất mãn), 资金甚为短缺 (vốn hết sức thiếu hụt).",
   "Là cách nói VĂN VIẾT của 非常 / 很; chỉ đứng trước tính từ, động từ tâm lý hai âm tiết (惊叹, 满意, 复杂, 缓慢), không đứng trước tính từ một âm tiết (*甚为好). Đọc wéi (thanh 2), không đọc wèi. Xem thêm điểm ngữ pháp 1."
  ],
  "usage": "甚为 + tính từ / động từ tâm lý hai âm tiết: 甚为惊叹 / 满意 / 复杂 / 不满. Văn viết, báo chí. (từ mở rộng *)",
  "collo": [
   "甚为惊叹",
   "甚为满意",
   "甚为不满",
   "甚为短缺"
  ],
  "exList": [
   {
    "zh": "其诊疗的速度与精准让一众医学权威甚为惊叹！",
    "vn": "Tốc độ và độ chính xác trong chẩn trị của nó khiến hàng loạt chuyên gia đầu ngành vô cùng kinh ngạc!",
    "py": "Qí zhěnliáo de sùdù yǔ jīngzhǔn ràng yízhòng yīxué quánwēi shènwéi jīngtàn!"
   },
   {
    "zh": "这家小饭馆的服务甚为热情，客人走时老板总要送到门口。",
    "vn": "Quán ăn nhỏ này phục vụ hết sức nhiệt tình, khách về lúc nào ông chủ cũng tiễn tận cửa.",
    "py": "Zhè jiā xiǎo fànguǎn de fúwù shènwéi rèqíng, kèrén zǒu shí lǎobǎn zǒng yào sòngdào ménkǒu."
   },
   {
    "zh": "对于涨价的新规定，不少市民甚为不满。",
    "vn": "Trước quy định tăng giá mới, không ít người dân vô cùng bất mãn.",
    "py": "Duìyú zhǎngjià de xīn guīdìng, bùshǎo shìmín shènwéi bùmǎn."
   }
  ],
  "colloFull": [
   {
    "zh": "甚为惊叹",
    "vn": "vô cùng kinh ngạc thán phục",
    "py": "Shènwéi jīngtàn"
   },
   {
    "zh": "甚为满意",
    "vn": "hết sức hài lòng",
    "py": "Shènwéi mǎnyì"
   },
   {
    "zh": "甚为不满",
    "vn": "vô cùng bất mãn",
    "py": "Shènwéi bùmǎn"
   },
   {
    "zh": "资金甚为短缺",
    "vn": "vốn hết sức thiếu hụt",
    "py": "Zījīn shènwéi duǎnquē"
   },
   {
    "zh": "甚为热情",
    "vn": "hết sức nhiệt tình",
    "py": "Shènwéi rèqíng"
   }
  ],
  "patterns": [
   {
    "s": "(让 / 令 + người) + 甚为 + tính từ / động từ tâm lý",
    "m": "Khiến ai vô cùng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ban giám khảo hết sức hài lòng với phần trình bày của đội Việt Nam.",
    "answer": "评委们对越南队的表现甚为满意。",
    "note": "对……甚为满意 — văn viết, báo chí.",
    "pair": "甚为满意",
    "answerPy": "Píngwěimen duì Yuènán duì de biǎoxiàn shènwéi mǎnyì."
   },
   {
    "promptLang": "vi",
    "prompt": "Dạo này vốn của công ty hết sức thiếu hụt, thế nên kế hoạch tạm thời không triển khai được.",
    "answer": "最近公司资金甚为短缺，以致计划暂时无法展开。",
    "note": "Ôn 以致 (顶石 Bài 5).",
    "pair": "甚为 · 以致",
    "answerPy": "Zuìjìn gōngsī zījīn shènwéi duǎnquē, yǐzhì jìhuà zànshí wúfǎ zhǎnkāi."
   }
  ],
  "n": 11,
  "lesson": 1,
  "ex_zh": "其诊疗的速度与精准让一众医学权威甚为惊叹！",
  "ex_py": "Qí zhěnliáo de sùdù yǔ jīngzhǔn ràng yízhòng yīxué quánwēi shènwéi jīngtàn!",
  "ex_vn": "Tốc độ và độ chính xác trong chẩn trị của nó khiến hàng loạt chuyên gia đầu ngành vô cùng kinh ngạc!"
 },
 {
  "zh": "惊叹",
  "py": "jīngtàn",
  "pos": "Động từ",
  "vn": "kinh ngạc và thán phục, trầm trồ",
  "hv": "kinh thán",
  "em": "😲",
  "explain": [
   "Sách giải thích: kinh ngạc và khen ngợi (惊讶赞叹). Ví dụ: 令人惊叹 (khiến người ta trầm trồ), 惊叹不已 (trầm trồ mãi không thôi).",
   "Khác 惊讶 (chỉ ngạc nhiên, có thể là xấu) — 惊叹 luôn kèm sự KHEN NGỢI, sắc thái tích cực. Hay dùng: 令人惊叹, 让人惊叹, 惊叹于…… (trầm trồ trước…). Tiếng Việt: “trầm trồ”, “kinh ngạc thán phục”."
  ],
  "usage": "令人 / 让人 + 惊叹; 惊叹不已; 惊叹于 + N; 甚为惊叹.",
  "collo": [
   "令人惊叹",
   "惊叹不已",
   "惊叹于",
   "发出惊叹"
  ],
  "exList": [
   {
    "zh": "与人类医生相比，沃森的反应之快令人惊叹。",
    "vn": "So với bác sĩ là con người, tốc độ phản ứng của Watson nhanh đến mức khiến người ta phải trầm trồ.",
    "py": "Yǔ rénlèi yīshēng xiāngbǐ, Wòsēn de fǎnyìng zhī kuài lìng rén jīngtàn."
   },
   {
    "zh": "第一次看到下龙湾的风景，外国游客们惊叹不已。",
    "vn": "Lần đầu ngắm cảnh vịnh Hạ Long, du khách nước ngoài trầm trồ mãi không thôi.",
    "py": "Dì-yī cì kàndào Xiàlóng Wān de fēngjǐng, wàiguó yóukèmen jīngtàn bùyǐ."
   },
   {
    "zh": "人们惊叹于这位老匠人的手艺，一块普通的木头在他手里变成了艺术品。",
    "vn": "Mọi người thán phục tay nghề của người thợ già: một khúc gỗ bình thường qua tay ông đã thành tác phẩm nghệ thuật.",
    "py": "Rénmen jīngtàn yú zhè wèi lǎo jiàngrén de shǒuyì, yí kuài pǔtōng de mùtou zài tā shǒu lǐ biànchéng le yìshùpǐn."
   }
  ],
  "colloFull": [
   {
    "zh": "令人惊叹",
    "vn": "khiến người ta trầm trồ",
    "py": "Lìng rén jīngtàn"
   },
   {
    "zh": "惊叹不已",
    "vn": "trầm trồ mãi không thôi",
    "py": "Jīngtàn bùyǐ"
   },
   {
    "zh": "惊叹于美景",
    "vn": "thán phục trước cảnh đẹp",
    "py": "Jīngtàn yú měijǐng"
   },
   {
    "zh": "发出惊叹",
    "vn": "thốt lên kinh ngạc",
    "py": "Fāchū jīngtàn"
   },
   {
    "zh": "甚为惊叹",
    "vn": "vô cùng thán phục",
    "py": "Shènwéi jīngtàn"
   }
  ],
  "patterns": [
   {
    "s": "N + 之 + adj + 令人惊叹",
    "m": "… đến mức khiến người ta trầm trồ (ôn điểm 6)"
   },
   {
    "s": "人们惊叹于 + N",
    "m": "Người ta thán phục trước …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tốc độ phát triển của thành phố này khiến người ta phải trầm trồ.",
    "answer": "这座城市的发展速度令人惊叹。",
    "note": "令人惊叹 — cụm cố định.",
    "pair": "令人惊叹",
    "answerPy": "Zhè zuò chéngshì de fāzhǎn sùdù lìng rén jīngtàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Khiến người ta thán phục không chỉ là kỹ thuật của anh ấy, mà còn là sự kiên trì.",
    "answer": "令人惊叹的不只是他的技术，更是他的坚持。",
    "note": "Ôn 不只是……更是…… (顶石 Bài 1).",
    "pair": "不只是……更是…… · 惊叹",
    "answerPy": "Lìng rén jīngtàn de bù zhǐshì tā de jìshù, gèng shì tā de jiānchí."
   }
  ],
  "n": 12,
  "lesson": 1,
  "ex_zh": "与人类医生相比，沃森的反应之快令人惊叹。",
  "ex_py": "Yǔ rénlèi yīshēng xiāngbǐ, Wòsēn de fǎnyìng zhī kuài lìng rén jīngtàn.",
  "ex_vn": "So với bác sĩ là con người, tốc độ phản ứng của Watson nhanh đến mức khiến người ta phải trầm trồ."
 },
 {
  "zh": "出诊",
  "py": "chūzhěn",
  "pos": "Động từ",
  "vn": "(bác sĩ) khám bệnh, ngồi khám; đi khám tại nhà",
  "hv": "xuất chẩn",
  "em": "👨‍⚕️",
  "explain": [
   "Sách giải thích: bác sĩ khám bệnh cho người bệnh tại bệnh viện hoặc phòng khám (医生在医院或诊所为病人看病). Nghĩa thông thường trong từ điển còn là “bác sĩ đến nhà người bệnh khám”.",
   "Trong bài, 出诊 được đặt trong ngoặc kép “出诊” vì chủ thể là ROBOT — dùng từ của con người cho máy móc, tạo sắc thái dí dỏm. Các bệnh viện Trung Quốc thường niêm yết 专家出诊时间 (lịch khám của chuyên gia). Tiếng Việt: “ngồi khám”, “đi khám bệnh”."
  ],
  "usage": "出诊 + 时间 / 表; 专家出诊; 上门出诊 (đến tận nhà khám); 每周 + mấy ngày + 出诊. (từ mở rộng *)",
  "collo": [
   "出诊时间",
   "专家出诊",
   "上门出诊",
   "出诊表"
  ],
  "exList": [
   {
    "zh": "这是机器人医生沃森第一次在中国“出诊”。",
    "vn": "Đây là lần đầu tiên bác sĩ robot Watson “đi khám bệnh” ở Trung Quốc.",
    "py": "Zhè shì jīqìrén yīshēng Wòsēn dì-yī cì zài Zhōngguó “chūzhěn”."
   },
   {
    "zh": "王教授每周只出诊两天，挂他的号得提前一个月预约。",
    "vn": "Giáo sư Vương mỗi tuần chỉ ngồi khám hai ngày, muốn lấy số khám của ông phải đặt trước một tháng.",
    "py": "Wáng jiàoshòu měi zhōu zhǐ chūzhěn liǎng tiān, guà tā de hào děi tíqián yí ge yuè yùyuē."
   },
   {
    "zh": "老人行动不便，社区医生每个月都会上门出诊。",
    "vn": "Người già đi lại khó khăn, bác sĩ khu dân cư tháng nào cũng đến tận nhà khám.",
    "py": "Lǎorén xíngdòng búbiàn, shèqū yīshēng měi ge yuè dōu huì shàngmén chūzhěn."
   }
  ],
  "colloFull": [
   {
    "zh": "出诊时间",
    "vn": "giờ khám bệnh",
    "py": "Chūzhěn shíjiān"
   },
   {
    "zh": "专家出诊",
    "vn": "chuyên gia ngồi khám",
    "py": "Zhuānjiā chūzhěn"
   },
   {
    "zh": "上门出诊",
    "vn": "đến tận nhà khám bệnh",
    "py": "Shàngmén chūzhěn"
   },
   {
    "zh": "出诊表",
    "vn": "lịch khám của bác sĩ",
    "py": "Chūzhěn biǎo"
   },
   {
    "zh": "第一次出诊",
    "vn": "lần đầu đi khám bệnh",
    "py": "Dì-yī cì chūzhěn"
   }
  ],
  "patterns": [
   {
    "s": "(医生) + 每周 + 时间 + 出诊",
    "m": "Bác sĩ khám vào những ngày nào"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bạn xem trên mạng giúp mình lịch khám của bác sĩ Lý tuần này nhé.",
    "answer": "你帮我在网上看看李医生这周的出诊时间吧。",
    "note": "出诊时间 — thông tin thường gặp trên web bệnh viện.",
    "pair": "出诊时间",
    "answerPy": "Nǐ bāng wǒ zài wǎngshang kànkan Lǐ yīshēng zhè zhōu de chūzhěn shíjiān ba."
   },
   {
    "promptLang": "vi",
    "prompt": "Ông lang già ấy dù tuổi đã cao vẫn tranh thủ đến nhà khám cho bà con, có thể nói là thầy thuốc như mẹ hiền.",
    "answer": "那位老中医虽然年纪大了，仍然上门为乡亲们出诊，可谓是医者仁心。",
    "note": "Ôn 可谓是 (顶石 Bài 3).",
    "pair": "可谓是 · 出诊",
    "answerPy": "Nà wèi lǎo zhōngyī suīrán niánjì dà le, réngrán shàngmén wèi xiāngqīnmen chūzhěn, kěwèi shì yīzhě rénxīn."
   }
  ],
  "n": 13,
  "lesson": 1,
  "ex_zh": "这是机器人医生沃森第一次在中国“出诊”。",
  "ex_py": "Zhè shì jīqìrén yīshēng Wòsēn dì-yī cì zài Zhōngguó “chūzhěn”.",
  "ex_vn": "Đây là lần đầu tiên bác sĩ robot Watson “đi khám bệnh” ở Trung Quốc."
 },
 {
  "zh": "资深",
  "py": "zīshēn",
  "pos": "Tính từ",
  "vn": "lâu năm, kỳ cựu, giàu kinh nghiệm",
  "hv": "tư thâm",
  "em": "🧓",
  "explain": [
   "Sách giải thích: từng trải phong phú, thâm niên lâu (阅历丰富，资格老). Ví dụ: 资深主持人 (người dẫn chương trình kỳ cựu), 资深经理.",
   "Chỉ làm ĐỊNH NGỮ trước danh từ chỉ người theo nghề: 资深医生 / 记者 / 律师 / 编辑 / HR. Không nói *他很资深 trong văn chuẩn (khẩu ngữ mạng có dùng). Bẫy Hán Việt: không có “tư thâm”; dịch “lâu năm, kỳ cựu, nhiều kinh nghiệm”, trong công ty gọi là “senior”."
  ],
  "usage": "资深 + nghề nghiệp: 资深记者 / 律师 / 主持人 / 经理 / 医生; Thường làm định ngữ trực tiếp, không cần 的.",
  "collo": [
   "资深记者",
   "资深主持人",
   "资深律师",
   "资深专家"
  ],
  "exList": [
   {
    "zh": "它作为现场5位资深人类主任医生的得力助手，全程参与了诊疗。",
    "vn": "Với vai trò trợ thủ đắc lực của 5 bác sĩ trưởng khoa giàu kinh nghiệm tại chỗ, nó tham gia toàn bộ quá trình khám chữa.",
    "py": "Tā zuòwéi xiànchǎng 5 wèi zīshēn rénlèi zhǔrèn yīshēng de délì zhùshǒu, quánchéng cānyù le zhěnliáo."
   },
   {
    "zh": "这位资深记者跑了二十年新闻，对这个城市了如指掌。",
    "vn": "Nhà báo kỳ cựu này làm tin hai mươi năm, nắm rõ thành phố như lòng bàn tay.",
    "py": "Zhè wèi zīshēn jìzhě pǎo le èrshí nián xīnwén, duì zhège chéngshì liǎorú zhǐzhǎng."
   },
   {
    "zh": "公司请来一位资深律师，帮员工免费解答法律问题。",
    "vn": "Công ty mời một luật sư lâu năm đến giải đáp miễn phí các vấn đề pháp lý cho nhân viên.",
    "py": "Gōngsī qǐnglái yí wèi zīshēn lǜshī, bāng yuángōng miǎnfèi jiědá fǎlǜ wèntí."
   }
  ],
  "colloFull": [
   {
    "zh": "资深记者",
    "vn": "nhà báo kỳ cựu",
    "py": "Zīshēn jìzhě"
   },
   {
    "zh": "资深主持人",
    "vn": "MC lâu năm",
    "py": "Zīshēn zhǔchírén"
   },
   {
    "zh": "资深律师",
    "vn": "luật sư giàu kinh nghiệm",
    "py": "Zīshēn lǜshī"
   },
   {
    "zh": "资深专家",
    "vn": "chuyên gia lão luyện",
    "py": "Zīshēn zhuānjiā"
   },
   {
    "zh": "资深经理",
    "vn": "quản lý cấp cao (senior manager)",
    "py": "Zīshēn jīnglǐ"
   }
  ],
  "patterns": [
   {
    "s": "资深 + nghề nghiệp",
    "m": "Người làm nghề lâu năm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Theo một chuyên viên nhân sự lâu năm, ấn tượng đầu tiên khi phỏng vấn cực kỳ quan trọng.",
    "answer": "一位资深HR表示，面试时的第一印象非常重要。",
    "note": "资深 + HR — giống câu trong 趁热打铁 一.",
    "pair": "资深HR",
    "answerPy": "Yí wèi zīshēn HR biǎoshì, miànshì shí de dì-yī yìnxiàng fēicháng zhòngyào."
   },
   {
    "promptLang": "vi",
    "prompt": "Ngay cả biên tập viên kỳ cựu cũng có lúc bỏ sót lỗi chính tả, huống hồ là người mới.",
    "answer": "连资深编辑也有看漏错字的时候，更不用说新人了。",
    "note": "Ôn 连……也……，更不用说…… (顶石 Bài 5).",
    "pair": "连……更不用说 · 资深",
    "answerPy": "Lián zīshēn biānjí yě yǒu kànlòu cuòzì de shíhou, gèng búyòng shuō xīnrén le."
   }
  ],
  "n": 14,
  "lesson": 1,
  "ex_zh": "它作为现场5位资深人类主任医生的得力助手，全程参与了诊疗。",
  "ex_py": "Tā zuòwéi xiànchǎng 5 wèi zīshēn rénlèi zhǔrèn yīshēng de délì zhùshǒu, quánchéng cānyù le zhěnliáo.",
  "ex_vn": "Với vai trò trợ thủ đắc lực của 5 bác sĩ trưởng khoa giàu kinh nghiệm tại chỗ, nó tham gia toàn bộ quá trình khám chữa."
 },
 {
  "zh": "得力",
  "py": "délì",
  "pos": "Tính từ",
  "vn": "đắc lực, giỏi giang, được việc",
  "hv": "đắc lực",
  "em": "💪",
  "explain": [
   "Sách giải thích: giỏi giang; có tài cán (能干的；有才干的). Ví dụ: 得力助手 (trợ thủ đắc lực).",
   "Trùng khít với tiếng Việt “đắc lực”. Hay làm định ngữ: 得力助手 / 干将 (cánh tay phải); làm vị ngữ: 办事得力 (làm việc đắc lực), 领导得力 (lãnh đạo có hiệu quả). Chú ý 得 đọc dé, không đọc de / děi."
  ],
  "usage": "得力 + 助手 / 干将; 办事 / 措施 / 领导 + 得力.",
  "collo": [
   "得力助手",
   "得力干将",
   "办事得力",
   "措施得力"
  ],
  "exList": [
   {
    "zh": "它作为现场5位资深人类主任医生的得力助手，全程参与了诊疗。",
    "vn": "Nó là trợ thủ đắc lực của 5 bác sĩ trưởng khoa giàu kinh nghiệm tại chỗ, tham gia toàn bộ quá trình khám chữa.",
    "py": "Tā zuòwéi xiànchǎng 5 wèi zīshēn rénlèi zhǔrèn yīshēng de délì zhùshǒu, quánchéng cānyù le zhěnliáo."
   },
   {
    "zh": "小王办事得力，不到两年就成了经理的左膀右臂。",
    "vn": "Tiểu Vương làm việc rất được việc, chưa đầy hai năm đã thành cánh tay phải của giám đốc.",
    "py": "Xiǎo Wáng bànshì délì, bú dào liǎng nián jiù chéng le jīnglǐ de zuǒbǎng yòubì."
   },
   {
    "zh": "由于防控措施得力，这次疫情很快就得到了控制。",
    "vn": "Nhờ biện pháp phòng chống hiệu quả, đợt dịch lần này nhanh chóng được kiểm soát.",
    "py": "Yóuyú fángkòng cuòshī délì, zhè cì yìqíng hěn kuài jiù dédào le kòngzhì."
   }
  ],
  "colloFull": [
   {
    "zh": "得力助手",
    "vn": "trợ thủ đắc lực",
    "py": "Délì zhùshǒu"
   },
   {
    "zh": "得力干将",
    "vn": "cánh tay phải (người giỏi việc)",
    "py": "Délì gànjiàng"
   },
   {
    "zh": "办事得力",
    "vn": "làm việc được việc",
    "py": "Bànshì délì"
   },
   {
    "zh": "措施得力",
    "vn": "biện pháp hiệu quả",
    "py": "Cuòshī délì"
   },
   {
    "zh": "领导得力",
    "vn": "lãnh đạo có năng lực",
    "py": "Lǐngdǎo délì"
   }
  ],
  "patterns": [
   {
    "s": "A 是 B 的得力助手",
    "m": "A là trợ thủ đắc lực của B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Điện thoại thông minh đã trở thành trợ thủ đắc lực của sinh viên trong việc học ngoại ngữ.",
    "answer": "智能手机已经成为大学生学外语的得力助手。",
    "note": "成为……的得力助手.",
    "pair": "得力助手",
    "answerPy": "Zhìnéng shǒujī yǐjīng chéngwéi dàxuéshēng xué wàiyǔ de délì zhùshǒu."
   },
   {
    "promptLang": "vi",
    "prompt": "Anh ấy là cánh tay phải của tôi, thiếu anh ấy tôi chẳng biết phải làm sao.",
    "answer": "他是我的得力干将，少了他，我真不知如何是好。",
    "note": "Ôn 不知……好 (顶石 Bài 5).",
    "pair": "不知如何是好 · 得力",
    "answerPy": "Tā shì wǒ de délì gànjiàng, shǎo le tā, wǒ zhēn bù zhī rúhé shì hǎo."
   }
  ],
  "n": 15,
  "lesson": 1,
  "ex_zh": "它作为现场5位资深人类主任医生的得力助手，全程参与了诊疗。",
  "ex_py": "Tā zuòwéi xiànchǎng 5 wèi zīshēn rénlèi zhǔrèn yīshēng de délì zhùshǒu, quánchéng cānyù le zhěnliáo.",
  "ex_vn": "Nó là trợ thủ đắc lực của 5 bác sĩ trưởng khoa giàu kinh nghiệm tại chỗ, tham gia toàn bộ quá trình khám chữa."
 },
 {
  "zh": "肿瘤",
  "py": "zhǒngliú",
  "pos": "Danh từ",
  "vn": "khối u, u bướu",
  "hv": "thũng lựu",
  "em": "🔬",
  "explain": [
   "Sách giải thích: vật mới sinh ra do một phần mô, tế bào của cơ thể tăng sinh bất thường trong thời gian dài; có hại cho cơ thể, chia thành u lành tính (良性肿瘤) và u ác tính (恶性肿瘤); còn gọi là 瘤子.",
   "Tiếng Việt: “khối u”, “u bướu”; khoa trong bệnh viện là 肿瘤科 = khoa Ung bướu. Hán Việt “thũng lựu” không dùng. Phân biệt: 肿瘤 chưa chắc là ung thư (có u lành); 癌症 là u ÁC TÍNH. Phát âm: 肿 zhǒng (thanh 3), 瘤 liú."
  ],
  "usage": "良性 / 恶性 + 肿瘤; 肿瘤科 / 医院; 切除肿瘤 (cắt bỏ khối u); 肿瘤缩小 / 扩散.",
  "collo": [
   "恶性肿瘤",
   "良性肿瘤",
   "肿瘤科",
   "切除肿瘤"
  ],
  "exList": [
   {
    "zh": "这些人类医生分别来自肿瘤科、普外科、心胸外科等科室。",
    "vn": "Các bác sĩ này lần lượt đến từ khoa Ung bướu, khoa Ngoại tổng quát, khoa Ngoại tim – lồng ngực…",
    "py": "Zhèxiē rénlèi yīshēng fēnbié láizì zhǒngliúkē, pǔwàikē, xīnxiōng wàikē děng kēshì."
   },
   {
    "zh": "检查结果出来了，是良性肿瘤，全家人终于松了一口气。",
    "vn": "Kết quả kiểm tra đã có: là u lành tính, cả nhà cuối cùng cũng thở phào nhẹ nhõm.",
    "py": "Jiǎnchá jiéguǒ chūlai le, shì liángxìng zhǒngliú, quánjiārén zhōngyú sōng le yìkǒuqì."
   },
   {
    "zh": "手术很成功，医生把肿瘤完整地切除了。",
    "vn": "Ca mổ rất thành công, bác sĩ đã cắt bỏ trọn vẹn khối u.",
    "py": "Shǒushù hěn chénggōng, yīshēng bǎ zhǒngliú wánzhěng de qiēchú le."
   }
  ],
  "colloFull": [
   {
    "zh": "恶性肿瘤",
    "vn": "u ác tính",
    "py": "Èxìng zhǒngliú"
   },
   {
    "zh": "良性肿瘤",
    "vn": "u lành tính",
    "py": "Liángxìng zhǒngliú"
   },
   {
    "zh": "肿瘤科",
    "vn": "khoa Ung bướu",
    "py": "Zhǒngliúkē"
   },
   {
    "zh": "切除肿瘤",
    "vn": "cắt bỏ khối u",
    "py": "Qiēchú zhǒngliú"
   },
   {
    "zh": "肿瘤医院",
    "vn": "bệnh viện Ung bướu",
    "py": "Zhǒngliú yīyuàn"
   }
  ],
  "patterns": [
   {
    "s": "(良性 / 恶性) 肿瘤",
    "m": "Phân loại khối u"
   },
   {
    "s": "通过化疗将肿瘤缩小",
    "m": "Dùng hoá trị làm khối u nhỏ lại (bài khoá)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Không phải khối u nào cũng là ung thư, phần lớn là u lành tính.",
    "answer": "并非所有的肿瘤都是癌症，大部分是良性肿瘤。",
    "note": "Ôn 并非 (顶石 Bài 1); 良性肿瘤.",
    "pair": "并非 · 肿瘤",
    "answerPy": "Bìngfēi suǒyǒu de zhǒngliú dōu shì áizhèng, dà bùfen shì liángxìng zhǒngliú."
   },
   {
    "promptLang": "vi",
    "prompt": "Bác sĩ khuyên hoá trị trước cho khối u nhỏ lại rồi mới mổ.",
    "answer": "医生建议先通过化疗把肿瘤缩小，然后再做手术。",
    "note": "Diễn lại câu bài khoá bằng 把.",
    "pair": "肿瘤缩小",
    "answerPy": "Yīshēng jiànyì xiān tōngguò huàliáo bǎ zhǒngliú suōxiǎo, ránhòu zài zuò shǒushù."
   }
  ],
  "n": 16,
  "lesson": 1,
  "ex_zh": "这些人类医生分别来自肿瘤科、普外科、心胸外科等科室。",
  "ex_py": "Zhèxiē rénlèi yīshēng fēnbié láizì zhǒngliúkē, pǔwàikē, xīnxiōng wàikē děng kēshì.",
  "ex_vn": "Các bác sĩ này lần lượt đến từ khoa Ung bướu, khoa Ngoại tổng quát, khoa Ngoại tim – lồng ngực…"
 },
 {
  "zh": "心胸",
  "py": "xīnxiōng",
  "pos": "Danh từ",
  "vn": "tim và lồng ngực (y học); tấm lòng, độ lượng (nghĩa bóng)",
  "hv": "tâm hung",
  "em": "🫀",
  "explain": [
   "Sách giải thích: phần ngực và tim (胸部及心脏). Trong bài: 心胸外科 = khoa Ngoại tim – lồng ngực (phẫu thuật tim, phổi, thực quản…).",
   "Nghĩa thường gặp hơn trong đời sống là nghĩa bóng “tấm lòng, độ lượng”: 心胸宽广 / 开阔 (rộng lượng), 心胸狭窄 (hẹp hòi). Hai nghĩa này rất khác nhau — dựa vào ngữ cảnh: đi với 外科 là y học, đi với 宽广 / 狭窄 là tính cách."
  ],
  "usage": "心胸外科 (y học); 心胸宽广 / 开阔 / 狭窄 (tính cách).",
  "collo": [
   "心胸外科",
   "心胸宽广",
   "心胸狭窄",
   "心胸开阔"
  ],
  "exList": [
   {
    "zh": "这些人类医生分别来自肿瘤科、普外科、心胸外科等科室。",
    "vn": "Các bác sĩ này đến từ khoa Ung bướu, khoa Ngoại tổng quát, khoa Ngoại tim – lồng ngực…",
    "py": "Zhèxiē rénlèi yīshēng fēnbié láizì zhǒngliúkē, pǔwàikē, xīnxiōng wàikē děng kēshì."
   },
   {
    "zh": "他在心胸外科工作了十年，做过上千台手术。",
    "vn": "Anh ấy làm ở khoa Ngoại tim – lồng ngực mười năm, đã mổ hơn một nghìn ca.",
    "py": "Tā zài xīnxiōng wàikē gōngzuò le shí nián, zuò guo shàng qiān tái shǒushù."
   },
   {
    "zh": "心胸宽广的人不会为一点小事跟别人斤斤计较。",
    "vn": "Người rộng lượng sẽ không vì chuyện nhỏ mà so đo tính toán với người khác.",
    "py": "Xīnxiōng kuānguǎng de rén bú huì wèi yìdiǎn xiǎoshì gēn biérén jīnjīn jìjiào."
   }
  ],
  "colloFull": [
   {
    "zh": "心胸外科",
    "vn": "khoa Ngoại tim – lồng ngực",
    "py": "Xīnxiōng wàikē"
   },
   {
    "zh": "心胸宽广",
    "vn": "rộng lượng",
    "py": "Xīnxiōng kuānguǎng"
   },
   {
    "zh": "心胸狭窄",
    "vn": "hẹp hòi",
    "py": "Xīnxiōng xiázhǎi"
   },
   {
    "zh": "心胸开阔",
    "vn": "lòng dạ thoáng đạt",
    "py": "Xīnxiōng kāikuò"
   },
   {
    "zh": "心胸外科医生",
    "vn": "bác sĩ ngoại tim – lồng ngực",
    "py": "Xīnxiōng wàikē yīshēng"
   }
  ],
  "patterns": [
   {
    "s": "心胸 + 宽广 / 狭窄",
    "m": "Nghĩa bóng: độ lượng / hẹp hòi"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ông ấy là bác sĩ ngoại tim – lồng ngực, ngày nào cũng mổ đến tận khuya.",
    "answer": "他是心胸外科医生，每天都要做手术做到深夜。",
    "note": "心胸外科 — nghĩa y học.",
    "pair": "心胸外科",
    "answerPy": "Tā shì xīnxiōng wàikē yīshēng, měitiān dōu yào zuò shǒushù zuòdào shēnyè."
   },
   {
    "promptLang": "vi",
    "prompt": "Đừng chấp nhặt nữa, người hẹp hòi thì chính mình mới là người mệt nhất.",
    "answer": "别再计较了，心胸狭窄的人，自己反倒最累。",
    "note": "Nghĩa bóng; ôn 反倒 (顶石 Bài 1).",
    "pair": "反倒 · 心胸狭窄",
    "answerPy": "Bié zài jìjiào le, xīnxiōng xiázhǎi de rén, zìjǐ fǎndào zuì lèi."
   }
  ],
  "n": 17,
  "lesson": 1,
  "ex_zh": "这些人类医生分别来自肿瘤科、普外科、心胸外科等科室。",
  "ex_py": "Zhèxiē rénlèi yīshēng fēnbié láizì zhǒngliúkē, pǔwàikē, xīnxiōng wàikē děng kēshì.",
  "ex_vn": "Các bác sĩ này đến từ khoa Ung bướu, khoa Ngoại tổng quát, khoa Ngoại tim – lồng ngực…"
 },
 {
  "zh": "科室",
  "py": "kēshì",
  "pos": "Danh từ",
  "vn": "khoa, phòng (trong bệnh viện, cơ quan)",
  "hv": "khoa thất",
  "em": "🚪",
  "explain": [
   "Sách giải thích: tên gọi chung các khoa, các phòng thuộc bộ phận quản lý trong doanh nghiệp hoặc cơ quan (企业或机关中管理部门的各科、各室的总称). Ví dụ: 科室人员 (cán bộ các phòng ban), 心胸科室.",
   "Trong bệnh viện, 科室 = các khoa: 内科 (nội), 外科 (ngoại), 儿科 (nhi), 妇产科 (sản)… Tiếng Việt nói “khoa phòng”. Hay đi sau liệt kê với 等: 肿瘤科、普外科、心胸外科等科室."
  ],
  "usage": "各个 / 相关 + 科室; 科室 + 人员 / 主任; liệt kê + 等科室. (từ mở rộng *)",
  "collo": [
   "各个科室",
   "相关科室",
   "科室人员",
   "科室主任"
  ],
  "exList": [
   {
    "zh": "这些人类医生分别来自肿瘤科、普外科、心胸外科等科室。",
    "vn": "Các bác sĩ này lần lượt đến từ khoa Ung bướu, Ngoại tổng quát, Ngoại tim – lồng ngực…",
    "py": "Zhèxiē rénlèi yīshēng fēnbié láizì zhǒngliúkē, pǔwàikē, xīnxiōng wàikē děng kēshì."
   },
   {
    "zh": "新来的护士要在各个科室轮流实习半年。",
    "vn": "Y tá mới đến phải thực tập luân phiên ở các khoa trong nửa năm.",
    "py": "Xīnlái de hùshi yào zài gège kēshì lúnliú shíxí bàn nián."
   },
   {
    "zh": "病人情况复杂，需要几个相关科室的医生一起会诊。",
    "vn": "Tình trạng bệnh nhân phức tạp, cần bác sĩ của mấy khoa liên quan cùng hội chẩn.",
    "py": "Bìngrén qíngkuàng fùzá, xūyào jǐ ge xiāngguān kēshì de yīshēng yìqǐ huìzhěn."
   }
  ],
  "colloFull": [
   {
    "zh": "各个科室",
    "vn": "các khoa phòng",
    "py": "Gège kēshì"
   },
   {
    "zh": "相关科室",
    "vn": "khoa liên quan",
    "py": "Xiāngguān kēshì"
   },
   {
    "zh": "科室人员",
    "vn": "nhân viên các phòng ban",
    "py": "Kēshì rényuán"
   },
   {
    "zh": "科室主任",
    "vn": "trưởng khoa / trưởng phòng",
    "py": "Kēshì zhǔrèn"
   },
   {
    "zh": "临床科室",
    "vn": "khoa lâm sàng",
    "py": "Línchuáng kēshì"
   }
  ],
  "patterns": [
   {
    "s": "A、B、C + 等科室",
    "m": "Liệt kê các khoa"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bệnh viện này có hơn ba mươi khoa, lần đầu đến rất dễ lạc đường.",
    "answer": "这家医院有三十多个科室，第一次来很容易迷路。",
    "note": "个 làm lượng từ cho 科室.",
    "pair": "科室",
    "answerPy": "Zhè jiā yīyuàn yǒu sānshí duō ge kēshì, dì-yī cì lái hěn róngyì mílù."
   },
   {
    "promptLang": "vi",
    "prompt": "Bệnh nhân nhiều khiến các khoa người thì đông mà bác sĩ thì ít, với bác sĩ quả là quá vất vả.",
    "answer": "病人多，各个科室人多医生少，对医生来说未免太辛苦了。",
    "note": "Ôn 未免 (顶石 Bài 1).",
    "pair": "未免 · 科室",
    "answerPy": "Bìngrén duō, gège kēshì rén duō yīshēng shǎo, duì yīshēng láishuō wèimiǎn tài xīnkǔ le."
   }
  ],
  "n": 18,
  "lesson": 1,
  "ex_zh": "这些人类医生分别来自肿瘤科、普外科、心胸外科等科室。",
  "ex_py": "Zhèxiē rénlèi yīshēng fēnbié láizì zhǒngliúkē, pǔwàikē, xīnxiōng wàikē děng kēshì.",
  "ex_vn": "Các bác sĩ này lần lượt đến từ khoa Ung bướu, Ngoại tổng quát, Ngoại tim – lồng ngực…"
 },
 {
  "zh": "从医",
  "py": "cóngyī",
  "pos": "Động từ",
  "vn": "làm nghề y, hành nghề y",
  "hv": "tòng y",
  "em": "⚕️",
  "explain": [
   "Sách giải thích: làm việc trong ngành y (从事医学行业). Cách nói tương tự: 从商 (kinh doanh), 从政 (làm chính trị). 词语搭配 của sách còn cho: 从军 (tòng quân), 从教 (làm nghề giáo).",
   "从 ở đây = 从事 (theo, làm nghề), giống chữ “tòng” trong “tòng quân” của tiếng Việt. Ví dụ 词语搭配 của sách: 她从教近半个世纪，可谓是桃李满天下 (bà dạy học gần nửa thế kỷ, học trò khắp thiên hạ); 他90年放弃了稳定的工作，决定下海从商 (năm 1990 ông bỏ việc ổn định, “xuống biển” kinh doanh). Hay đi với 生涯 / 经历 / 多年: 从医生涯 (cuộc đời làm nghề y), 从医三十年. Văn viết, gọn."
  ],
  "usage": "从医 + thời gian (从医三十年); 从医生涯 / 经历; họ từ: 从军, 从教, 从政, 从商. (từ mở rộng *)",
  "collo": [
   "从医生涯",
   "从医多年",
   "从医经历",
   "弃医从商"
  ],
  "exList": [
   {
    "zh": "这在他们的从医生涯中是破天荒的经历。",
    "vn": "Đây là trải nghiệm lần đầu tiên có trong cuộc đời làm nghề y của họ.",
    "py": "Zhè zài tāmen de cóngyī shēngyá zhōng shì pòtiānhuāng de jīnglì."
   },
   {
    "zh": "受父亲的影响，她从小就立志从医，长大后果然考上了医学院。",
    "vn": "Chịu ảnh hưởng của bố, từ nhỏ cô đã quyết chí theo nghề y, lớn lên quả nhiên thi đỗ trường y.",
    "py": "Shòu fùqīn de yǐngxiǎng, tā cóng xiǎo jiù lìzhì cóngyī, zhǎngdà hòu guǒrán kǎoshàng le yī xuéyuàn."
   },
   {
    "zh": "从医二十多年，他见过太多因为拖延治疗而后悔的病人。",
    "vn": "Làm nghề y hơn hai mươi năm, ông đã gặp quá nhiều bệnh nhân hối hận vì chần chừ điều trị.",
    "py": "Cóngyī èrshí duō nián, tā jiàn guò tài duō yīnwèi tuōyán zhìliáo ér hòuhuǐ de bìngrén."
   }
  ],
  "colloFull": [
   {
    "zh": "从医生涯",
    "vn": "cuộc đời làm nghề y",
    "py": "Cóngyī shēngyá"
   },
   {
    "zh": "从医多年",
    "vn": "làm nghề y nhiều năm",
    "py": "Cóngyī duō nián"
   },
   {
    "zh": "从军",
    "vn": "tòng quân, đi lính",
    "py": "Cóngjūn"
   },
   {
    "zh": "从教",
    "vn": "làm nghề giáo",
    "py": "Cóngjiào"
   },
   {
    "zh": "下海从商",
    "vn": "bỏ việc nhà nước ra kinh doanh",
    "py": "Xiàhǎi cóngshāng"
   }
  ],
  "patterns": [
   {
    "s": "从 + 医 / 军 / 教 / 政 / 商",
    "m": "Làm nghề gì (词语搭配 của sách)"
   },
   {
    "s": "从医 + thời gian",
    "m": "Hành nghề y bao lâu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ông nội tôi làm nghề y bốn mươi năm, chưa từng nhận phong bì của bệnh nhân.",
    "answer": "我爷爷从医四十年，从来没收过病人的红包。",
    "note": "从医 + thời gian.",
    "pair": "从医四十年",
    "answerPy": "Wǒ yéye cóngyī sìshí nián, cónglái méi shōu guo bìngrén de hóngbāo."
   },
   {
    "promptLang": "vi",
    "prompt": "Cô ấy vốn có thể làm nghề y, vậy mà lại chọn làm chính trị.",
    "answer": "她本来可以从医，却偏偏选择了从政。",
    "note": "Ôn 偏偏 (顶石 Bài 1); 从医 / 从政.",
    "pair": "偏偏 · 从医 · 从政",
    "answerPy": "Tā běnlái kěyǐ cóngyī, què piānpiān xuǎnzé le cóngzhèng."
   }
  ],
  "n": 19,
  "lesson": 1,
  "ex_zh": "这在他们的从医生涯中是破天荒的经历。",
  "ex_py": "Zhè zài tāmen de cóngyī shēngyá zhōng shì pòtiānhuāng de jīnglì.",
  "ex_vn": "Đây là trải nghiệm lần đầu tiên có trong cuộc đời làm nghề y của họ."
 },
 {
  "zh": "生涯",
  "py": "shēngyá",
  "pos": "Danh từ",
  "vn": "quãng đời làm một nghề, sự nghiệp",
  "hv": "sinh nhai",
  "em": "🛤️",
  "explain": [
   "Sách giải thích: cuộc sống gắn với một hoạt động hay nghề nghiệp nào đó (指从事某种活动或职业的生活). Ví dụ: 学术生涯, 运动生涯. 词语搭配 của sách: N + 生涯 — 教书生涯, 舞台生涯, 演艺生涯, 运动生涯, 军旅生涯.",
   "Bẫy Hán Việt: “sinh nhai” trong tiếng Việt là KIẾM SỐNG (kế sinh nhai); còn 生涯 = cả một quãng đời gắn bó với nghề, tiếng Việt dịch “sự nghiệp”, “cuộc đời (làm nghề)”. 职业生涯规划 = định hướng nghề nghiệp."
  ],
  "usage": "N (nghề / hoạt động) + 生涯: 教学 / 从医 / 运动 / 演艺 / 军旅 / 职业 + 生涯; 在……生涯中 / 里.",
  "collo": [
   "职业生涯",
   "运动生涯",
   "演艺生涯",
   "军旅生涯"
  ],
  "exList": [
   {
    "zh": "这在他们的从医生涯中是破天荒的经历。",
    "vn": "Đây là trải nghiệm lần đầu tiên có trong cuộc đời làm nghề y của họ.",
    "py": "Zhè zài tāmen de cóngyī shēngyá zhōng shì pòtiānhuāng de jīnglì."
   },
   {
    "zh": "毕业后他参了军，开始了他的军旅生涯。",
    "vn": "Tốt nghiệp xong anh ấy nhập ngũ, bắt đầu cuộc đời binh nghiệp. (Ví dụ 词语搭配 của sách)",
    "py": "Bìyè hòu tā cān le jūn, kāishǐ le tā de jūnlǚ shēngyá."
   },
   {
    "zh": "在近三十年的教学生涯里，王老师一直兢兢业业。",
    "vn": "Trong gần ba mươi năm dạy học, thầy Vương luôn tận tuỵ, cẩn trọng. (Ví dụ 词语搭配 của sách)",
    "py": "Zài jìn sānshí nián de jiàoxué shēngyá lǐ, Wáng lǎoshī yìzhí jīngjīng-yèyè."
   }
  ],
  "colloFull": [
   {
    "zh": "职业生涯",
    "vn": "sự nghiệp, con đường nghề nghiệp",
    "py": "Zhíyè shēngyá"
   },
   {
    "zh": "运动生涯",
    "vn": "sự nghiệp thi đấu thể thao",
    "py": "Yùndòng shēngyá"
   },
   {
    "zh": "演艺生涯",
    "vn": "sự nghiệp diễn xuất",
    "py": "Yǎnyì shēngyá"
   },
   {
    "zh": "军旅生涯",
    "vn": "cuộc đời binh nghiệp",
    "py": "Jūnlǚ shēngyá"
   },
   {
    "zh": "教书生涯",
    "vn": "cuộc đời dạy học",
    "py": "Jiāoshū shēngyá"
   }
  ],
  "patterns": [
   {
    "s": "在 + ……生涯 + 中 / 里",
    "m": "Trong quãng đời làm nghề …"
   },
   {
    "s": "开始 / 结束 + ……生涯",
    "m": "Bắt đầu / khép lại sự nghiệp"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chấn thương nặng đã khiến sự nghiệp thi đấu của anh ấy phải khép lại sớm.",
    "answer": "严重的伤病让他的运动生涯过早地结束了。",
    "note": "运动生涯 + 结束.",
    "pair": "运动生涯",
    "answerPy": "Yánzhòng de shāngbìng ràng tā de yùndòng shēngyá guò zǎo de jiéshù le."
   },
   {
    "promptLang": "vi",
    "prompt": "Trong sự nghiệp diễn xuất của mình, bà từng đóng hơn một trăm vai, có thể nói là vai nào cũng ấn tượng.",
    "answer": "在她的演艺生涯中，她演过一百多个角色，可谓是个个都让人印象深刻。",
    "note": "Ôn 可谓是 (顶石 Bài 3).",
    "pair": "可谓是 · 演艺生涯",
    "answerPy": "Zài tā de yǎnyì shēngyá zhōng, tā yǎn guò yìbǎi duō ge juésè, kěwèi shì gègè dōu ràng rén yìnxiàng shēnkè."
   }
  ],
  "n": 20,
  "lesson": 1,
  "ex_zh": "这在他们的从医生涯中是破天荒的经历。",
  "ex_py": "Zhè zài tāmen de cóngyī shēngyá zhōng shì pòtiānhuāng de jīnglì.",
  "ex_vn": "Đây là trải nghiệm lần đầu tiên có trong cuộc đời làm nghề y của họ."
 },
 {
  "zh": "破天荒",
  "py": "pòtiānhuāng",
  "pos": "Cụm từ cố định",
  "vn": "lần đầu tiên xảy ra, chuyện chưa từng có",
  "hv": "phá thiên hoang",
  "em": "🌅",
  "explain": [
   "Sách giải thích: sự vật lần đầu xuất hiện (事物第一次出现); ở mục 成语 sách giải thích thêm: chỉ việc từ trước tới nay chưa từng có, lần đầu xuất hiện. Sách không ghi từ loại. Điển tích: thời Đường, Kinh Châu nhiều năm không ai đỗ tiến sĩ, bị gọi là “thiên hoang” (vùng đất hoang trời); khi có người đầu tiên đỗ, người ta gọi là “phá thiên hoang”.",
   "Dùng như định ngữ (破天荒的经历 / 第一次) hoặc trạng ngữ (破天荒地 + V — hay nói về người vốn không bao giờ làm việc đó). Sắc thái hơi dí dỏm. Xem thêm điểm thành ngữ 11. (từ mở rộng *)"
  ],
  "usage": "破天荒的 + N (经历 / 事); 破天荒地 + V; 这可是破天荒头一回. (từ mở rộng *)",
  "collo": [
   "破天荒的经历",
   "破天荒地",
   "破天荒头一回",
   "破天荒的事"
  ],
  "exList": [
   {
    "zh": "这在他们的从医生涯中是破天荒的经历。",
    "vn": "Đây là trải nghiệm lần đầu tiên có trong cuộc đời làm nghề y của họ.",
    "py": "Zhè zài tāmen de cóngyī shēngyá zhōng shì pòtiānhuāng de jīnglì."
   },
   {
    "zh": "这个小村子今年破天荒地出了一个北大学生。",
    "vn": "Năm nay ngôi làng nhỏ này lần đầu tiên có một sinh viên Đại học Bắc Kinh.",
    "py": "Zhège xiǎo cūnzi jīnnián pòtiānhuāng de chū le yí ge Běidà xuésheng."
   },
   {
    "zh": "一向不爱说话的他，昨天在会上破天荒地发了言。",
    "vn": "Anh ấy vốn chẳng thích nói năng, vậy mà hôm qua lần đầu tiên phát biểu trong cuộc họp.",
    "py": "Yíxiàng bú ài shuōhuà de tā, zuótiān zài huì shàng pòtiānhuāng de fā le yán."
   }
  ],
  "colloFull": [
   {
    "zh": "破天荒的经历",
    "vn": "trải nghiệm chưa từng có",
    "py": "Pòtiānhuāng de jīnglì"
   },
   {
    "zh": "破天荒地发言",
    "vn": "lần đầu tiên phát biểu",
    "py": "Pòtiānhuāng de fāyán"
   },
   {
    "zh": "破天荒头一回",
    "vn": "lần đầu tiên trong đời",
    "py": "Pòtiānhuāng tóu yì huí"
   },
   {
    "zh": "破天荒的事",
    "vn": "chuyện chưa từng có",
    "py": "Pòtiānhuāng de shì"
   },
   {
    "zh": "破天荒地夸了我",
    "vn": "lần đầu tiên khen tôi",
    "py": "Pòtiānhuāng de kuā le wǒ"
   }
  ],
  "patterns": [
   {
    "s": "(一向 / 从不……的) + 人 + 破天荒地 + V",
    "m": "Người vốn không bao giờ làm, nay lần đầu làm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ông chủ keo kiệt ấy lần đầu tiên mời cả công ty đi ăn.",
    "answer": "那个小气的老板破天荒地请全公司的人吃饭。",
    "note": "破天荒地 + V; chủ ngữ là người vốn không làm việc đó.",
    "pair": "破天荒地",
    "answerPy": "Nàge xiǎoqì de lǎobǎn pòtiānhuāng de qǐng quán gōngsī de rén chīfàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Cả đời mẹ tôi chưa từng đi máy bay, năm nay lần đầu tiên bay đi Hà Nội.",
    "answer": "我妈妈一辈子没坐过飞机，今年破天荒头一回飞去了河内。",
    "note": "破天荒头一回 — khẩu ngữ.",
    "pair": "破天荒头一回",
    "answerPy": "Wǒ māma yíbèizi méi zuò guò fēijī, jīnnián pòtiānhuāng tóu yì huí fēi qù le Hénèi."
   }
  ],
  "n": 21,
  "lesson": 1,
  "ex_zh": "这在他们的从医生涯中是破天荒的经历。",
  "ex_py": "Zhè zài tāmen de cóngyī shēngyá zhōng shì pòtiānhuāng de jīnglì.",
  "ex_vn": "Đây là trải nghiệm lần đầu tiên có trong cuộc đời làm nghề y của họ."
 },
 {
  "zh": "局部",
  "py": "júbù",
  "pos": "Danh từ",
  "vn": "cục bộ, một phần (của tổng thể)",
  "hv": "cục bộ",
  "em": "🧩",
  "explain": [
   "Sách giải thích: một phần của tổng thể (整体的一部分). Ví dụ: 局部麻醉 (gây tê cục bộ), 局部地区有阵雨 (có mưa rào cục bộ).",
   "Trùng khít với tiếng Việt “cục bộ”, đối lập 整体 / 全局. Trong bài: 胃癌局部晚期 = ung thư dạ dày giai đoạn muộn tại chỗ (khu trú, chưa di căn xa). Bản tin thời tiết hay nói 局部地区 (một số khu vực)."
  ],
  "usage": "局部 + 麻醉 / 地区 / 利益 / 晚期; 从局部看 (xét một phần) ↔ 从整体看.",
  "collo": [
   "局部麻醉",
   "局部地区",
   "局部利益",
   "局部晚期"
  ],
  "exList": [
   {
    "zh": "一位胃癌局部晚期患者坐到肿瘤科主任吴尘轩面前，递上自己的各种检查单据。",
    "vn": "Một bệnh nhân ung thư dạ dày giai đoạn muộn tại chỗ ngồi xuống trước mặt trưởng khoa Ung bướu Ngô Trần Hiên, đưa ra đủ loại phiếu xét nghiệm.",
    "py": "Yí wèi wèi'ái júbù wǎnqī huànzhě zuò dào zhǒngliúkē zhǔrèn Wú Chénxuān miànqián, dìshang zìjǐ de gèzhǒng jiǎnchá dānjù."
   },
   {
    "zh": "天气预报说，明天下午局部地区有阵雨。",
    "vn": "Dự báo thời tiết nói chiều mai có mưa rào cục bộ ở một số khu vực.",
    "py": "Tiānqì yùbào shuō, míngtiān xiàwǔ júbù dìqū yǒu zhènyǔ."
   },
   {
    "zh": "这只是个小手术，做局部麻醉就可以了。",
    "vn": "Đây chỉ là tiểu phẫu, gây tê cục bộ là được.",
    "py": "Zhè zhǐshì ge xiǎo shǒushù, zuò júbù mázuì jiù kěyǐ le."
   }
  ],
  "colloFull": [
   {
    "zh": "局部麻醉",
    "vn": "gây tê cục bộ",
    "py": "Júbù mázuì"
   },
   {
    "zh": "局部地区",
    "vn": "một số khu vực",
    "py": "Júbù dìqū"
   },
   {
    "zh": "局部利益",
    "vn": "lợi ích cục bộ",
    "py": "Júbù lìyì"
   },
   {
    "zh": "局部晚期",
    "vn": "giai đoạn muộn tại chỗ",
    "py": "Júbù wǎnqī"
   },
   {
    "zh": "从局部看",
    "vn": "xét ở một phần",
    "py": "Cóng júbù kàn"
   }
  ],
  "patterns": [
   {
    "s": "局部 ↔ 整体 / 全局",
    "m": "Cặp đối lập: một phần ↔ tổng thể"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Không thể vì lợi ích cục bộ mà hi sinh lợi ích tổng thể.",
    "answer": "不能为了局部利益而牺牲整体利益。",
    "note": "局部 ↔ 整体.",
    "pair": "局部利益",
    "answerPy": "Bù néng wèile júbù lìyì ér xīshēng zhěngtǐ lìyì."
   },
   {
    "promptLang": "vi",
    "prompt": "Xét một phần thì kế hoạch này có lý, nhưng nhìn từ góc độ khác thì lại có nhiều vấn đề.",
    "answer": "从局部来看，这个计划有道理，可换一个角度来看，问题就多了。",
    "note": "Ôn 换一个角度（来看）(顶石 Bài 1).",
    "pair": "换一个角度来看 · 局部",
    "answerPy": "Cóng júbù lái kàn, zhège jìhuà yǒu dàolǐ, kě huàn yí ge jiǎodù lái kàn, wèntí jiù duō le."
   }
  ],
  "n": 22,
  "lesson": 1,
  "ex_zh": "一位胃癌局部晚期患者坐到肿瘤科主任吴尘轩面前，递上自己的各种检查单据。",
  "ex_py": "Yí wèi wèi'ái júbù wǎnqī huànzhě zuò dào zhǒngliúkē zhǔrèn Wú Chénxuān miànqián, dìshang zìjǐ de gèzhǒng jiǎnchá dānjù.",
  "ex_vn": "Một bệnh nhân ung thư dạ dày giai đoạn muộn tại chỗ ngồi xuống trước mặt trưởng khoa Ung bướu Ngô Trần Hiên, đưa ra đủ loại phiếu xét nghiệm."
 },
 {
  "zh": "临床",
  "py": "línchuáng",
  "pos": "Động từ",
  "vn": "lâm sàng (trực tiếp khám, chữa cho người bệnh)",
  "hv": "lâm sàng",
  "em": "🛏️",
  "explain": [
   "Sách giải thích: trong y học chỉ việc bác sĩ chẩn đoán và điều trị bệnh cho người bệnh (医学上称医生给病人诊断和治疗疾病). Ví dụ: 临床经验 (kinh nghiệm lâm sàng), 临床教学 (dạy lâm sàng).",
   "Trùng khít với tiếng Việt “lâm sàng” (lâm = đến bên, sàng = giường bệnh). Sách xếp là động từ, nhưng thực tế hay làm định ngữ: 临床医生, 临床试验 (thử nghiệm lâm sàng), 临床医学. Đối lập với nghiên cứu trong phòng thí nghiệm (基础研究)."
  ],
  "usage": "临床 + 经验 / 医生 / 试验 / 诊断 / 医学 / 教学; 多年临床.",
  "collo": [
   "临床经验",
   "临床医生",
   "临床试验",
   "临床诊断"
  ],
  "exList": [
   {
    "zh": "有着多年肿瘤临床经验的吴尘轩一边思考，一边把病理数据“讲述”给电脑里的助手沃森。",
    "vn": "Bác sĩ Ngô Trần Hiên, người có nhiều năm kinh nghiệm lâm sàng về ung bướu, vừa suy nghĩ vừa “kể” số liệu bệnh lý cho trợ lý Watson trong máy tính.",
    "py": "Yǒu zhe duō nián zhǒngliú línchuáng jīngyàn de Wú Chénxuān yìbiān sīkǎo, yìbiān bǎ bìnglǐ shùjù “jiǎngshù” gěi diànnǎo lǐ de zhùshǒu Wòsēn."
   },
   {
    "zh": "这种新药还在做临床试验，暂时不能上市。",
    "vn": "Loại thuốc mới này vẫn đang thử nghiệm lâm sàng, tạm thời chưa được bán ra thị trường.",
    "py": "Zhè zhǒng xīnyào hái zài zuò línchuáng shìyàn, zànshí bù néng shàngshì."
   },
   {
    "zh": "医学生读完书本知识以后，还要到医院接受临床教学。",
    "vn": "Sinh viên y học xong kiến thức sách vở còn phải vào bệnh viện học lâm sàng.",
    "py": "Yī xuésheng dúwán shūběn zhīshi yǐhòu, hái yào dào yīyuàn jiēshòu línchuáng jiàoxué."
   }
  ],
  "colloFull": [
   {
    "zh": "临床经验",
    "vn": "kinh nghiệm lâm sàng",
    "py": "Línchuáng jīngyàn"
   },
   {
    "zh": "临床医生",
    "vn": "bác sĩ lâm sàng",
    "py": "Línchuáng yīshēng"
   },
   {
    "zh": "临床试验",
    "vn": "thử nghiệm lâm sàng",
    "py": "Línchuáng shìyàn"
   },
   {
    "zh": "临床诊断",
    "vn": "chẩn đoán lâm sàng",
    "py": "Línchuáng zhěnduàn"
   },
   {
    "zh": "临床教学",
    "vn": "dạy học lâm sàng",
    "py": "Línchuáng jiàoxué"
   }
  ],
  "patterns": [
   {
    "s": "有着 + 多年 + 临床经验 + 的 + 人",
    "m": "Người có nhiều năm kinh nghiệm lâm sàng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Vắc-xin này đã qua ba giai đoạn thử nghiệm lâm sàng.",
    "answer": "这种疫苗已经通过了三期临床试验。",
    "note": "临床试验 — thuật ngữ y khoa.",
    "pair": "临床试验",
    "answerPy": "Zhè zhǒng yìmiáo yǐjīng tōngguò le sān qī línchuáng shìyàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Kinh nghiệm lâm sàng không phải đọc sách vài ngày là có được, phải tích luỹ từng chút một.",
    "answer": "临床经验并非看几天书就能得到的，要靠一点一点积累。",
    "note": "Ôn 并非 (顶石 Bài 1).",
    "pair": "并非 · 临床经验",
    "answerPy": "Línchuáng jīngyàn bìngfēi kàn jǐ tiān shū jiù néng dédào de, yào kào yì diǎn yi diǎn jīlěi."
   }
  ],
  "n": 23,
  "lesson": 1,
  "ex_zh": "有着多年肿瘤临床经验的吴尘轩一边思考，一边把病理数据“讲述”给电脑里的助手沃森。",
  "ex_py": "Yǒu zhe duō nián zhǒngliú línchuáng jīngyàn de Wú Chénxuān yìbiān sīkǎo, yìbiān bǎ bìnglǐ shùjù “jiǎngshù” gěi diànnǎo lǐ de zhùshǒu Wòsēn.",
  "ex_vn": "Bác sĩ Ngô Trần Hiên, người có nhiều năm kinh nghiệm lâm sàng về ung bướu, vừa suy nghĩ vừa “kể” số liệu bệnh lý cho trợ lý Watson trong máy tính."
 },
 {
  "zh": "病理",
  "py": "bìnglǐ",
  "pos": "Danh từ",
  "vn": "bệnh lý (quá trình và cơ chế phát sinh bệnh)",
  "hv": "bệnh lý",
  "em": "🧫",
  "explain": [
   "Sách giải thích: quá trình phát sinh, phát triển và nguyên lý của bệnh tật (疾病发生发展的过程和原理).",
   "Trùng âm Hán Việt “bệnh lý”, nhưng chú ý: tiếng Việt hay dùng “bệnh lý” để chỉ chính căn bệnh (bệnh lý tim mạch = bệnh tim mạch); còn 病理 tiếng Trung là thuật ngữ chuyên môn về CƠ CHẾ bệnh: 病理检查 / 报告 (xét nghiệm / kết quả giải phẫu bệnh), 病理科 (khoa Giải phẫu bệnh), 病理数据."
  ],
  "usage": "病理 + 数据 / 报告 / 检查 / 切片 / 科; 病理学. (từ mở rộng *)",
  "collo": [
   "病理数据",
   "病理报告",
   "病理检查",
   "病理科"
  ],
  "exList": [
   {
    "zh": "吴尘轩一边思考，一边把病理数据“讲述”给电脑里的助手沃森。",
    "vn": "Bác sĩ Ngô Trần Hiên vừa suy nghĩ vừa “kể” số liệu bệnh lý cho trợ lý Watson trong máy tính.",
    "py": "Wú Chénxuān yìbiān sīkǎo, yìbiān bǎ bìnglǐ shùjù “jiǎngshù” gěi diànnǎo lǐ de zhùshǒu Wòsēn."
   },
   {
    "zh": "肿瘤是良性还是恶性，要等病理报告出来才能确定。",
    "vn": "Khối u lành hay ác phải đợi có kết quả giải phẫu bệnh mới khẳng định được.",
    "py": "Zhǒngliú shì liángxìng háishi èxìng, yào děng bìnglǐ bàogào chūlai cáinéng quèdìng."
   },
   {
    "zh": "他大学学的是病理学，毕业后留在医学院当了老师。",
    "vn": "Đại học anh ấy học ngành bệnh lý học, tốt nghiệp xong ở lại trường y làm giảng viên.",
    "py": "Tā dàxué xué de shì bìnglǐxué, bìyè hòu liú zài yī xuéyuàn dāng le lǎoshī."
   }
  ],
  "colloFull": [
   {
    "zh": "病理数据",
    "vn": "số liệu bệnh lý",
    "py": "Bìnglǐ shùjù"
   },
   {
    "zh": "病理报告",
    "vn": "kết quả giải phẫu bệnh",
    "py": "Bìnglǐ bàogào"
   },
   {
    "zh": "病理检查",
    "vn": "xét nghiệm giải phẫu bệnh",
    "py": "Bìnglǐ jiǎnchá"
   },
   {
    "zh": "病理科",
    "vn": "khoa Giải phẫu bệnh",
    "py": "Bìnglǐ kē"
   },
   {
    "zh": "病理学",
    "vn": "bệnh lý học",
    "py": "Bìnglǐxué"
   }
  ],
  "patterns": [
   {
    "s": "等病理报告出来 + 才能 + V",
    "m": "Phải đợi kết quả giải phẫu bệnh mới …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bác sĩ nói phải làm xét nghiệm giải phẫu bệnh mới chẩn đoán xác định được.",
    "answer": "医生说要做病理检查才能确诊。",
    "note": "病理检查 + 确诊 (từ 6).",
    "pair": "病理检查",
    "answerPy": "Yīshēng shuō yào zuò bìnglǐ jiǎnchá cáinéng quèzhěn."
   },
   {
    "promptLang": "vi",
    "prompt": "Kết quả giải phẫu bệnh có thể nói là căn cứ quan trọng nhất để chẩn đoán ung thư.",
    "answer": "病理报告可谓是诊断癌症最重要的依据。",
    "note": "Ôn 可谓是 (顶石 Bài 3).",
    "pair": "可谓是 · 病理报告",
    "answerPy": "Bìnglǐ bàogào kěwèi shì zhěnduàn áizhèng zuì zhòngyào de yījù."
   }
  ],
  "n": 24,
  "lesson": 1,
  "ex_zh": "吴尘轩一边思考，一边把病理数据“讲述”给电脑里的助手沃森。",
  "ex_py": "Wú Chénxuān yìbiān sīkǎo, yìbiān bǎ bìnglǐ shùjù “jiǎngshù” gěi diànnǎo lǐ de zhùshǒu Wòsēn.",
  "ex_vn": "Bác sĩ Ngô Trần Hiên vừa suy nghĩ vừa “kể” số liệu bệnh lý cho trợ lý Watson trong máy tính."
 },
 {
  "zh": "庞大",
  "py": "pángdà",
  "pos": "Tính từ",
  "vn": "to lớn, đồ sộ, khổng lồ",
  "hv": "bàng đại",
  "em": "🐘",
  "explain": [
   "Sách giải thích: hình thể, tổ chức, số lượng hoặc mức độ lớn, cực lớn (形体、组织、数量或程度大，极大). Ví dụ: 庞大的身躯 (thân hình đồ sộ), 开支庞大 (chi tiêu khổng lồ). 词语搭配 của sách: 体型庞大 | 市场庞大 | 人口数量庞大 | 庞大开支 | 庞大工程.",
   "Thường chỉ quy mô, số lượng lớn của TỔ CHỨC, HỆ THỐNG, SỐ LIỆU (庞大的数据库 / 机构 / 计划), đôi khi hàm ý “quá lớn, cồng kềnh”. Khác 巨大 (lớn — hay dùng cho tác dụng, thay đổi, áp lực: 巨大的变化) và 宏大 (hoành tráng, nói về quy mô dự án, lý tưởng)."
  ],
  "usage": "庞大 + 的 + 数据库 / 机构 / 工程 / 开支; 体型 / 市场 / 人口 + 庞大; 日益庞大.",
  "collo": [
   "体型庞大",
   "市场庞大",
   "庞大开支",
   "庞大工程"
  ],
  "exList": [
   {
    "zh": "在患者看不见的网络时空里，它跑了趟美国，在庞大的数据库里翻阅了超过300份全球最权威的医学杂志。",
    "vn": "Trong không gian mạng mà bệnh nhân không thấy, nó “chạy một chuyến” sang Mỹ, lục tìm trong kho dữ liệu khổng lồ hơn 300 tạp chí y học uy tín nhất thế giới.",
    "py": "Zài huànzhě kàn bujiàn de wǎngluò shíkōng lǐ, tā pǎo le tàng Měiguó, zài pángdà de shùjùkù lǐ fānyuè le chāoguò 300 fèn quánqiú zuì quánwēi de yīxué zázhì."
   },
   {
    "zh": "医院信息化是一项庞大、复杂的系统工程，需要各个部门合力完成。",
    "vn": "Tin học hoá bệnh viện là một công trình hệ thống đồ sộ và phức tạp, cần các bộ phận cùng chung sức hoàn thành. (Ví dụ 词语搭配 của sách)",
    "py": "Yīyuàn xìnxīhuà shì yí xiàng pángdà, fùzá de xìtǒng gōngchéng, xūyào gège bùmén hé lì wánchéng."
   },
   {
    "zh": "冰雪旅游正在逐渐成为人们的一种生活方式，未来市场将日益庞大。",
    "vn": "Du lịch băng tuyết đang dần trở thành một lối sống, thị trường tương lai sẽ ngày càng lớn. (Ví dụ 词语搭配 của sách)",
    "py": "Bīngxuě lǚyóu zhèngzài zhújiàn chéngwéi rénmen de yì zhǒng shēnghuó fāngshì, wèilái shìchǎng jiāng rìyì pángdà."
   }
  ],
  "colloFull": [
   {
    "zh": "体型庞大",
    "vn": "thân hình to lớn",
    "py": "Tǐxíng pángdà"
   },
   {
    "zh": "市场庞大",
    "vn": "thị trường khổng lồ",
    "py": "Shìchǎng pángdà"
   },
   {
    "zh": "庞大开支",
    "vn": "khoản chi khổng lồ",
    "py": "Pángdà kāizhī"
   },
   {
    "zh": "庞大工程",
    "vn": "công trình đồ sộ",
    "py": "Pángdà gōngchéng"
   },
   {
    "zh": "人口数量庞大",
    "vn": "dân số đông đảo",
    "py": "Rénkǒu shùliàng pángdà"
   }
  ],
  "patterns": [
   {
    "s": "庞大 + 的 + N (hệ thống, tổ chức, số liệu)",
    "m": "Quy mô khổng lồ"
   },
   {
    "s": "N + 日益庞大",
    "m": "Ngày càng lớn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Việt Nam dân số đông, thị trường tiêu dùng rất lớn.",
    "answer": "越南人口数量庞大，消费市场也十分庞大。",
    "note": "人口数量庞大, 市场庞大 — 词语搭配 của sách.",
    "pair": "人口数量庞大",
    "answerPy": "Yuènán rénkǒu shùliàng pángdà, xiāofèi shìchǎng yě shífēn pángdà."
   },
   {
    "promptLang": "vi",
    "prompt": "Bộ máy quá cồng kềnh, đến mức làm việc gì cũng chậm.",
    "answer": "机构过于庞大，以致办什么事都很慢。",
    "note": "Ôn 以致 (顶石 Bài 5); 庞大 hàm ý “cồng kềnh”.",
    "pair": "以致 · 庞大",
    "answerPy": "Jīgòu guòyú pángdà, yǐzhì bàn shénme shì dōu hěn màn."
   }
  ],
  "n": 25,
  "lesson": 1,
  "ex_zh": "在患者看不见的网络时空里，它跑了趟美国，在庞大的数据库里翻阅了超过300份全球最权威的医学杂志。",
  "ex_py": "Zài huànzhě kàn bujiàn de wǎngluò shíkōng lǐ, tā pǎo le tàng Měiguó, zài pángdà de shùjùkù lǐ fānyuè le chāoguò 300 fèn quánqiú zuì quánwēi de yīxué zázhì.",
  "ex_vn": "Trong không gian mạng mà bệnh nhân không thấy, nó “chạy một chuyến” sang Mỹ, lục tìm trong kho dữ liệu khổng lồ hơn 300 tạp chí y học uy tín nhất thế giới."
 },
 {
  "zh": "数据库",
  "py": "shùjùkù",
  "pos": "Danh từ",
  "vn": "cơ sở dữ liệu",
  "hv": "số cứ khố",
  "em": "🗄️",
  "explain": [
   "Sách giải thích: dịch thẳng từ “database”, chỉ tập hợp dữ liệu được lưu trữ cùng nhau theo một cách nhất định và có thể dùng chung cho nhiều người dùng.",
   "数据 = dữ liệu, 库 = kho. Tiếng Việt: “cơ sở dữ liệu”, không nói “số cứ khố”. Hay đi với: 建立 / 查询 / 更新 + 数据库; 庞大的数据库."
  ],
  "usage": "建立 / 查询 / 更新 / 访问 + 数据库; 庞大的数据库; 数据库里 + V.",
  "collo": [
   "建立数据库",
   "查询数据库",
   "庞大的数据库",
   "更新数据库"
  ],
  "exList": [
   {
    "zh": "它跑了趟美国，在庞大的数据库里翻阅了超过300份全球最权威的医学杂志。",
    "vn": "Nó “chạy một chuyến” sang Mỹ, lục tìm trong kho dữ liệu khổng lồ hơn 300 tạp chí y học uy tín nhất thế giới.",
    "py": "Tā pǎo le tàng Měiguó, zài pángdà de shùjùkù lǐ fānyuè le chāoguò 300 fèn quánqiú zuì quánwēi de yīxué zázhì."
   },
   {
    "zh": "图书馆建立了一个古籍数据库，读者在网上就能查阅。",
    "vn": "Thư viện đã xây dựng một cơ sở dữ liệu sách cổ, bạn đọc tra cứu trên mạng là được.",
    "py": "Túshūguǎn jiànlì le yí ge gǔjí shùjùkù, dúzhě zài wǎngshang jiù néng cháyuè."
   },
   {
    "zh": "只要输入身份证号，系统就会自动查询数据库。",
    "vn": "Chỉ cần nhập số căn cước, hệ thống sẽ tự động truy vấn cơ sở dữ liệu.",
    "py": "Zhǐyào shūrù shēnfènzhèng hào, xìtǒng jiù huì zìdòng cháxún shùjùkù."
   }
  ],
  "colloFull": [
   {
    "zh": "建立数据库",
    "vn": "xây dựng cơ sở dữ liệu",
    "py": "Jiànlì shùjùkù"
   },
   {
    "zh": "查询数据库",
    "vn": "truy vấn cơ sở dữ liệu",
    "py": "Cháxún shùjùkù"
   },
   {
    "zh": "庞大的数据库",
    "vn": "kho dữ liệu khổng lồ",
    "py": "Pángdà de shùjùkù"
   },
   {
    "zh": "更新数据库",
    "vn": "cập nhật cơ sở dữ liệu",
    "py": "Gēngxīn shùjùkù"
   },
   {
    "zh": "数据库泄露",
    "vn": "rò rỉ cơ sở dữ liệu",
    "py": "Shùjùkù xièlù"
   }
  ],
  "patterns": [
   {
    "s": "在 + 数据库 + 里 + V",
    "m": "Làm gì trong cơ sở dữ liệu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thông tin của hàng triệu khách hàng đều được lưu trong cơ sở dữ liệu này.",
    "answer": "几百万名客户的信息都储存在这个数据库里。",
    "note": "储存在……数据库里.",
    "pair": "数据库",
    "answerPy": "Jǐ bǎi wàn míng kèhù de xìnxī dōu chǔcún zài zhège shùjùkù lǐ."
   },
   {
    "promptLang": "vi",
    "prompt": "Cơ sở dữ liệu một khi bị rò rỉ, hậu quả rõ như ban ngày.",
    "answer": "数据库一旦泄露，后果显而易见。",
    "note": "Ôn 显而易见 (顶石 Bài 3).",
    "pair": "显而易见 · 数据库",
    "answerPy": "Shùjùkù yídàn xièlù, hòuguǒ xiǎn'éryìjiàn."
   }
  ],
  "n": 26,
  "lesson": 1,
  "ex_zh": "它跑了趟美国，在庞大的数据库里翻阅了超过300份全球最权威的医学杂志。",
  "ex_py": "Tā pǎo le tàng Měiguó, zài pángdà de shùjùkù lǐ fānyuè le chāoguò 300 fèn quánqiú zuì quánwēi de yīxué zázhì.",
  "ex_vn": "Nó “chạy một chuyến” sang Mỹ, lục tìm trong kho dữ liệu khổng lồ hơn 300 tạp chí y học uy tín nhất thế giới."
 },
 {
  "zh": "翻阅",
  "py": "fānyuè",
  "pos": "Động từ",
  "vn": "lật xem, giở đọc (sách, tài liệu)",
  "hv": "phiên duyệt",
  "em": "📖",
  "explain": [
   "Sách giải thích: lật xem (sách vở, văn kiện…) (翻看（书籍、文件等）). Ví dụ: 翻阅画报 (giở xem họa báo), 翻阅书籍 (lật đọc sách).",
   "Văn viết hơn 翻看 / 看; tân ngữ là sách, tài liệu, hồ sơ, tạp chí: 翻阅资料 / 档案 / 杂志. Hàm ý xem lướt hoặc tra cứu nhiều tài liệu, không phải đọc kỹ từng chữ. Trong bài, robot “翻阅” cơ sở dữ liệu — cách nói nhân hoá."
  ],
  "usage": "翻阅 + 资料 / 书籍 / 杂志 / 档案 / 文献; 翻阅了大量…… (từ mở rộng *)",
  "collo": [
   "翻阅资料",
   "翻阅书籍",
   "翻阅档案",
   "翻阅杂志"
  ],
  "exList": [
   {
    "zh": "它跑了趟美国，在庞大的数据库里翻阅了超过300份全球最权威的医学杂志、200余种教科书。",
    "vn": "Nó “chạy một chuyến” sang Mỹ, lục xem trong kho dữ liệu khổng lồ hơn 300 tạp chí y học uy tín nhất thế giới, hơn 200 đầu sách giáo khoa.",
    "py": "Tā pǎo le tàng Měiguó, zài pángdà de shùjùkù lǐ fānyuè le chāoguò 300 fèn quánqiú zuì quánwēi de yīxué zázhì, 200 yú zhǒng jiàokēshū."
   },
   {
    "zh": "为了写这篇论文，她在图书馆翻阅了大量历史资料。",
    "vn": "Để viết bài luận văn này, cô ấy đã lật xem rất nhiều tư liệu lịch sử ở thư viện.",
    "py": "Wèile xiě zhè piān lùnwén, tā zài túshūguǎn fānyuè le dàliàng lìshǐ zīliào."
   },
   {
    "zh": "警察翻阅了十年前的档案，终于找到了一条重要线索。",
    "vn": "Cảnh sát giở lại hồ sơ của mười năm trước, cuối cùng tìm được một manh mối quan trọng.",
    "py": "Jǐngchá fānyuè le shí nián qián de dàng'àn, zhōngyú zhǎodào le yì tiáo zhòngyào xiànsuǒ."
   }
  ],
  "colloFull": [
   {
    "zh": "翻阅资料",
    "vn": "lật xem tài liệu",
    "py": "Fānyuè zīliào"
   },
   {
    "zh": "翻阅书籍",
    "vn": "giở đọc sách",
    "py": "Fānyuè shūjí"
   },
   {
    "zh": "翻阅档案",
    "vn": "tra lại hồ sơ",
    "py": "Fānyuè dàng'àn"
   },
   {
    "zh": "翻阅杂志",
    "vn": "lật xem tạp chí",
    "py": "Fānyuè zázhì"
   },
   {
    "zh": "翻阅画报",
    "vn": "giở xem họa báo",
    "py": "Fānyuè huàbào"
   }
  ],
  "patterns": [
   {
    "s": "翻阅了 + 大量 / 数百份 + 资料",
    "m": "Tra cứu rất nhiều tài liệu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ông nội thích ngồi bên cửa sổ giở xem những cuốn album cũ.",
    "answer": "爷爷喜欢坐在窗边翻阅那些旧相册。",
    "note": "翻阅 + 相册.",
    "pair": "翻阅相册",
    "answerPy": "Yéye xǐhuan zuò zài chuāng biān fānyuè nàxiē jiù xiàngcè."
   },
   {
    "promptLang": "vi",
    "prompt": "Để tìm ra căn cứ, anh ấy đã tìm mọi cách tra cứu đủ loại tài liệu.",
    "answer": "为了找到依据，他想方设法翻阅了各种文献。",
    "note": "Ôn 想方设法 (顶石 Bài 3); 翻阅 + 文献 (từ 33).",
    "pair": "想方设法 · 翻阅",
    "answerPy": "Wèile zhǎodào yījù, tā xiǎngfāng-shèfǎ fānyuè le gèzhǒng wénxiàn."
   }
  ],
  "n": 27,
  "lesson": 1,
  "ex_zh": "它跑了趟美国，在庞大的数据库里翻阅了超过300份全球最权威的医学杂志、200余种教科书。",
  "ex_py": "Tā pǎo le tàng Měiguó, zài pángdà de shùjùkù lǐ fānyuè le chāoguò 300 fèn quánqiú zuì quánwēi de yīxué zázhì, 200 yú zhǒng jiàokēshū.",
  "ex_vn": "Nó “chạy một chuyến” sang Mỹ, lục xem trong kho dữ liệu khổng lồ hơn 300 tạp chí y học uy tín nhất thế giới, hơn 200 đầu sách giáo khoa."
 },
 {
  "zh": "顺便",
  "py": "shùnbiàn",
  "pos": "Phó từ",
  "vn": "tiện thể, nhân tiện, tiện tay",
  "hv": "thuận tiện",
  "em": "🛍️",
  "explain": [
   "Sách giải thích: nhân lúc làm việc này thuận tiện (làm thêm việc khác) (趁做某事的方便（做另一事）).",
   "Bẫy Hán Việt: “thuận tiện” tiếng Việt là TÍNH TỪ (= 方便); còn 顺便 là PHÓ TỪ “tiện thể”, đứng trước động từ: 顺便 + V. Việc chính thường nêu trước (你回来的时候 / 去超市的时候), việc phụ sau 顺便. Xem thêm điểm ngữ pháp 2."
  ],
  "usage": "(Làm việc chính) + 顺便 + V (việc phụ); 顺便问一下 / 说一句 (nhân tiện hỏi / nói).",
  "collo": [
   "顺便问一下",
   "顺便说一句",
   "顺便看看",
   "顺便带回来"
  ],
  "exList": [
   {
    "zh": "在返回中国这位患者身边之前，它又顺便把自己的诊疗方案部分内容翻译成了中文。",
    "vn": "Trước khi quay về bên bệnh nhân Trung Quốc này, nó còn tiện tay dịch luôn một phần phác đồ điều trị sang tiếng Trung.",
    "py": "Zài fǎnhuí Zhōngguó zhè wèi huànzhě shēnbiān zhīqián, tā yòu shùnbiàn bǎ zìjǐ de zhěnliáo fāng'àn bùfen nèiróng fānyì chéng le Zhōngwén."
   },
   {
    "zh": "我去银行办事，顺便把这个月的电费交了。",
    "vn": "Tôi ra ngân hàng làm việc, tiện thể nộp luôn tiền điện tháng này.",
    "py": "Wǒ qù yínháng bànshì, shùnbiàn bǎ zhège yuè de diànfèi jiāo le."
   },
   {
    "zh": "顺便问一下，明天的会议改到几点了？",
    "vn": "Nhân tiện hỏi luôn, cuộc họp ngày mai đổi sang mấy giờ rồi?",
    "py": "Shùnbiàn wèn yíxià, míngtiān de huìyì gǎidào jǐ diǎn le?"
   }
  ],
  "colloFull": [
   {
    "zh": "顺便问一下",
    "vn": "nhân tiện hỏi một chút",
    "py": "Shùnbiàn wèn yíxià"
   },
   {
    "zh": "顺便说一句",
    "vn": "nhân tiện nói thêm",
    "py": "Shùnbiàn shuō yí jù"
   },
   {
    "zh": "顺便看看",
    "vn": "tiện thể ghé xem",
    "py": "Shùnbiàn kànkan"
   },
   {
    "zh": "顺便带回来",
    "vn": "tiện mang về",
    "py": "Shùnbiàn dài huílai"
   },
   {
    "zh": "顺便去一趟",
    "vn": "tiện thể ghé qua một chuyến",
    "py": "Shùnbiàn qù yí tàng"
   }
  ],
  "patterns": [
   {
    "s": "V1 (việc chính)，顺便 + V2",
    "m": "Làm V1, tiện thể làm V2"
   },
   {
    "s": "顺便问 / 说一下，……",
    "m": "Mở lời một ý phụ trong hội thoại"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lúc đi đón con tiện thể ghé chợ mua ít rau nhé.",
    "answer": "你去接孩子的时候，顺便去市场买点儿菜吧。",
    "note": "Việc chính trước, 顺便 + việc phụ.",
    "pair": "顺便",
    "answerPy": "Nǐ qù jiē háizi de shíhou, shùnbiàn qù shìchǎng mǎi diǎnr cài ba."
   },
   {
    "promptLang": "vi",
    "prompt": "Đã ra Đà Nẵng công tác thì chi bằng tiện thể ghé Hội An một chuyến.",
    "answer": "既然去岘港出差，你不妨顺便去一趟会安。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨 · 顺便",
    "answerPy": "Jìrán qù Xiàngǎng chūchāi, nǐ bùfáng shùnbiàn qù yí tàng Huì'ān."
   }
  ],
  "n": 28,
  "lesson": 1,
  "ex_zh": "在返回中国这位患者身边之前，它又顺便把自己的诊疗方案部分内容翻译成了中文。",
  "ex_py": "Zài fǎnhuí Zhōngguó zhè wèi huànzhě shēnbiān zhīqián, tā yòu shùnbiàn bǎ zìjǐ de zhěnliáo fāng'àn bùfen nèiróng fānyì chéng le Zhōngwén.",
  "ex_vn": "Trước khi quay về bên bệnh nhân Trung Quốc này, nó còn tiện tay dịch luôn một phần phác đồ điều trị sang tiếng Trung."
 },
 {
  "zh": "化疗",
  "py": "huàliáo",
  "pos": "Danh từ",
  "vn": "hoá trị (điều trị bằng hoá chất)",
  "hv": "hoá liệu",
  "em": "💉",
  "explain": [
   "Sách giải thích: điều trị hoá học, tức phương pháp dùng thuốc tổng hợp hoá học để chữa bệnh (化学治疗，即用化学合成药物治疗疾病的方法).",
   "Là dạng rút gọn của 化学治疗, giống 放疗 = 放射治疗 (xạ trị). Tiếng Việt: “hoá trị”. Sách xếp danh từ, nhưng thực tế cũng dùng như động từ: 做化疗 / 接受化疗 / 化疗了三次."
  ],
  "usage": "做 / 接受 + 化疗; 通过化疗 + V; 化疗 + 药物 / 副作用; 化疗、放疗. (từ mở rộng *)",
  "collo": [
   "做化疗",
   "接受化疗",
   "化疗药物",
   "化疗的副作用"
  ],
  "exList": [
   {
    "zh": "“通过化疗将肿瘤缩小后再进行手术。”",
    "vn": "“Dùng hoá trị làm khối u nhỏ lại rồi mới phẫu thuật.”",
    "py": "“Tōngguò huàliáo jiāng zhǒngliú suōxiǎo hòu zài jìnxíng shǒushù.”"
   },
   {
    "zh": "化疗的副作用很大，很多病人会掉头发、吃不下饭。",
    "vn": "Hoá trị có tác dụng phụ rất lớn, nhiều bệnh nhân bị rụng tóc, ăn không nổi.",
    "py": "Huàliáo de fùzuòyòng hěn dà, hěn duō bìngrén huì diào tóufa, chī bu xià fàn."
   },
   {
    "zh": "她已经接受了六次化疗，身体虚弱了很多。",
    "vn": "Bà ấy đã hoá trị sáu lần, người yếu đi nhiều.",
    "py": "Tā yǐjīng jiēshòu le liù cì huàliáo, shēntǐ xūruò le hěn duō."
   }
  ],
  "colloFull": [
   {
    "zh": "做化疗",
    "vn": "hoá trị",
    "py": "Zuò huàliáo"
   },
   {
    "zh": "接受化疗",
    "vn": "tiến hành hoá trị",
    "py": "Jiēshòu huàliáo"
   },
   {
    "zh": "化疗药物",
    "vn": "thuốc hoá trị",
    "py": "Huàliáo yàowù"
   },
   {
    "zh": "化疗的副作用",
    "vn": "tác dụng phụ của hoá trị",
    "py": "Huàliáo de fùzuòyòng"
   },
   {
    "zh": "化疗和放疗",
    "vn": "hoá trị và xạ trị",
    "py": "Huàliáo hé fàngliáo"
   }
  ],
  "patterns": [
   {
    "s": "通过化疗 + 将 / 把 + O + V",
    "m": "Dùng hoá trị làm gì (văn viết: 将 = 把)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sau ba đợt hoá trị, khối u của ông ấy đã nhỏ đi rõ rệt.",
    "answer": "经过三个疗程的化疗，他的肿瘤明显缩小了。",
    "note": "疗程 = đợt điều trị.",
    "pair": "化疗",
    "answerPy": "Jīngguò sān ge liáochéng de huàliáo, tā de zhǒngliú míngxiǎn suōxiǎo le."
   },
   {
    "promptLang": "vi",
    "prompt": "Hoá trị tuy vất vả, nhưng nói đi cũng phải nói lại, nó đã cứu sống rất nhiều người.",
    "answer": "化疗虽然很痛苦，不过话又说回来，它救了很多人的命。",
    "note": "Ôn 话又说回来 (顶石 Bài 2).",
    "pair": "话又说回来 · 化疗",
    "answerPy": "Huàliáo suīrán hěn tòngkǔ, búguò huà yòu shuō huílai, tā jiù le hěn duō rén de mìng."
   }
  ],
  "n": 29,
  "lesson": 1,
  "ex_zh": "“通过化疗将肿瘤缩小后再进行手术。”",
  "ex_py": "“Tōngguò huàliáo jiāng zhǒngliú suōxiǎo hòu zài jìnxíng shǒushù.”",
  "ex_vn": "“Dùng hoá trị làm khối u nhỏ lại rồi mới phẫu thuật.”"
 },
 {
  "zh": "赞许",
  "py": "zànxǔ",
  "pos": "Động từ",
  "vn": "khen ngợi, tán thưởng, đồng tình khen",
  "hv": "tán hứa",
  "em": "👍",
  "explain": [
   "Sách giải thích: khen là làm tốt (称赞做得好). Trái nghĩa: 责怪 (trách móc), 批评 (phê bình).",
   "许 = công nhận, đồng ý (như 许可). 赞许 = khen + tán thành, thường là thái độ của người trên / người có chuyên môn với kết quả của người khác. Hay dùng: 赞许地 + 点头 / 笑, 得到……的赞许, 赞许的目光 (ánh mắt tán thưởng). Văn viết, nhẹ hơn 称赞 / 表扬 (không phải khen to tiếng)."
  ],
  "usage": "赞许地 + V (点了点头 / 看着); 得到 / 受到 + 赞许; 赞许的目光 / 眼神.",
  "collo": [
   "赞许地点头",
   "得到赞许",
   "赞许的目光",
   "表示赞许"
  ],
  "exList": [
   {
    "zh": "吴尘轩赞许地点了点头。",
    "vn": "Bác sĩ Ngô Trần Hiên gật gù tán thưởng.",
    "py": "Wú Chénxuān zànxǔ de diǎn le diǎn tóu."
   },
   {
    "zh": "看完我的设计方案，经理向我投来了赞许的目光。",
    "vn": "Xem xong phương án thiết kế của tôi, giám đốc nhìn tôi bằng ánh mắt tán thưởng.",
    "py": "Kànwán wǒ de shèjì fāng'àn, jīnglǐ xiàng wǒ tóulai le zànxǔ de mùguāng."
   },
   {
    "zh": "他主动照顾生病同学的做法得到了老师的赞许。",
    "vn": "Việc cậu ấy chủ động chăm sóc bạn ốm được thầy cô khen ngợi.",
    "py": "Tā zhǔdòng zhàogu shēngbìng tóngxué de zuòfǎ dédào le lǎoshī de zànxǔ."
   }
  ],
  "colloFull": [
   {
    "zh": "赞许地点头",
    "vn": "gật đầu tán thưởng",
    "py": "Zànxǔ de diǎntóu"
   },
   {
    "zh": "得到赞许",
    "vn": "được khen ngợi",
    "py": "Dédào zànxǔ"
   },
   {
    "zh": "赞许的目光",
    "vn": "ánh mắt tán thưởng",
    "py": "Zànxǔ de mùguāng"
   },
   {
    "zh": "表示赞许",
    "vn": "tỏ ý khen ngợi",
    "py": "Biǎoshì zànxǔ"
   },
   {
    "zh": "受到大家的赞许",
    "vn": "được mọi người khen",
    "py": "Shòudào dàjiā de zànxǔ"
   }
  ],
  "patterns": [
   {
    "s": "赞许地 + 点头 / 笑",
    "m": "Gật đầu / mỉm cười tán thưởng"
   },
   {
    "s": "A 的做法 + 得到了 + B 的赞许",
    "m": "Cách làm của A được B khen"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nghe xong câu trả lời của tôi, giáo sư khẽ gật đầu tán thưởng.",
    "answer": "听完我的回答，教授赞许地点了点头。",
    "note": "赞许地 + 点了点头 — đúng khung bài khoá.",
    "pair": "赞许地点头",
    "answerPy": "Tīngwán wǒ de huídá, jiàoshòu zànxǔ de diǎn le diǎn tóu."
   },
   {
    "promptLang": "vi",
    "prompt": "Cách làm của cậu ấy tuy được thầy khen, nhưng bạn bè thì ngược lại thấy cậu ấy quá thích thể hiện.",
    "answer": "他的做法虽然得到了老师的赞许，同学们反倒觉得他太爱表现了。",
    "note": "Ôn 反倒 (顶石 Bài 1).",
    "pair": "反倒 · 赞许",
    "answerPy": "Tā de zuòfǎ suīrán dédào le lǎoshī de zànxǔ, tóngxuémen fǎndào juéde tā tài ài biǎoxiàn le."
   }
  ],
  "n": 30,
  "lesson": 1,
  "ex_zh": "吴尘轩赞许地点了点头。",
  "ex_py": "Wú Chénxuān zànxǔ de diǎn le diǎn tóu.",
  "ex_vn": "Bác sĩ Ngô Trần Hiên gật gù tán thưởng."
 },
 {
  "zh": "闪烁",
  "py": "shǎnshuò",
  "pos": "Động từ",
  "vn": "lấp lánh, nhấp nháy (ánh sáng chập chờn)",
  "hv": "thiểm thước",
  "em": "💡",
  "explain": [
   "Sách giải thích: (ánh sáng) lay động không ổn định, lúc sáng lúc tối (（光亮）摇晃不定，忽明忽暗). Ví dụ: 闪烁的灯光 (ánh đèn nhấp nháy), 群星闪烁 (sao trời lấp lánh).",
   "Tiếng Việt chọn từ theo ngữ cảnh: sao trời → “lấp lánh”; đèn, màn hình → “nhấp nháy”. Nghĩa bóng: 闪烁其词 (nói úp úp mở mở, lấp lửng). Phát âm: 烁 shuò (thanh 4), không đọc lè (乐)."
  ],
  "usage": "灯光 / 星星 / 屏幕 + 闪烁; 闪烁着 + màu / ánh sáng; 闪烁的 + N; 闪烁其词 (thành ngữ).",
  "collo": [
   "闪烁的灯光",
   "群星闪烁",
   "闪烁着泪光",
   "闪烁其词"
  ],
  "exList": [
   {
    "zh": "吴尘轩指着电脑屏幕上的分析单上闪烁着绿色的条目说，“这是沃森提供给医生参考的最佳诊疗方案。”",
    "vn": "Bác sĩ Ngô Trần Hiên chỉ vào mục đang nhấp nháy màu xanh lá trên bản phân tích trên màn hình và nói: “Đây là phác đồ tốt nhất Watson đưa ra để bác sĩ tham khảo.”",
    "py": "Wú Chénxuān zhǐ zhe diànnǎo píngmù shàng de fēnxīdān shàng shǎnshuò zhe lǜsè de tiáomù shuō, “zhè shì Wòsēn tígōng gěi yīshēng cānkǎo de zuìjiā zhěnliáo fāng'àn.”"
   },
   {
    "zh": "夜深了，城市里闪烁的灯光一盏一盏地熄灭了。",
    "vn": "Đêm đã khuya, những ánh đèn nhấp nháy trong thành phố lần lượt tắt từng ngọn.",
    "py": "Yè shēn le, chéngshì lǐ shǎnshuò de dēngguāng yì zhǎn yì zhǎn de xīmiè le."
   },
   {
    "zh": "记者问到关键问题时，他闪烁其词，不肯正面回答。",
    "vn": "Khi phóng viên hỏi đến vấn đề mấu chốt, ông ta nói lấp lửng, không chịu trả lời thẳng.",
    "py": "Jìzhě wèndào guānjiàn wèntí shí, tā shǎnshuò qící, bù kěn zhèngmiàn huídá."
   }
  ],
  "colloFull": [
   {
    "zh": "闪烁的灯光",
    "vn": "ánh đèn nhấp nháy",
    "py": "Shǎnshuò de dēngguāng"
   },
   {
    "zh": "群星闪烁",
    "vn": "sao trời lấp lánh",
    "py": "Qúnxīng shǎnshuò"
   },
   {
    "zh": "闪烁着泪光",
    "vn": "long lanh ngấn lệ",
    "py": "Shǎnshuò zhe lèiguāng"
   },
   {
    "zh": "闪烁其词",
    "vn": "nói úp úp mở mở",
    "py": "Shǎnshuò qící"
   },
   {
    "zh": "红灯闪烁",
    "vn": "đèn đỏ nhấp nháy",
    "py": "Hóngdēng shǎnshuò"
   }
  ],
  "patterns": [
   {
    "s": "N + 上 + 闪烁着 + màu / ánh sáng",
    "m": "Trên … nhấp nháy …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đèn cảnh báo trên bảng điều khiển cứ nhấp nháy mãi, chắc là xe có vấn đề rồi.",
    "answer": "仪表盘上的警示灯一直在闪烁，车大概出问题了。",
    "note": "闪烁 dùng cho đèn → “nhấp nháy”.",
    "pair": "灯 + 闪烁",
    "answerPy": "Yíbiǎopán shang de jǐngshìdēng yìzhí zài shǎnshuò, chē dàgài chū wèntí le."
   },
   {
    "promptLang": "vi",
    "prompt": "Hỏi gì anh ta cũng nói lấp lửng, chẳng qua là không muốn nhận lỗi thôi.",
    "answer": "问他什么他都闪烁其词，无非是不想承认错误罢了。",
    "note": "Ôn 无非 (顶石 Bài 3).",
    "pair": "无非 · 闪烁其词",
    "answerPy": "Wèn tā shénme tā dōu shǎnshuò qící, wúfēi shì bù xiǎng chéngrèn cuòwù bàle."
   }
  ],
  "n": 31,
  "lesson": 1,
  "ex_zh": "吴尘轩指着电脑屏幕上的分析单上闪烁着绿色的条目说，“这是沃森提供给医生参考的最佳诊疗方案。”",
  "ex_py": "Wú Chénxuān zhǐ zhe diànnǎo píngmù shàng de fēnxīdān shàng shǎnshuò zhe lǜsè de tiáomù shuō, “zhè shì Wòsēn tígōng gěi yīshēng cānkǎo de zuìjiā zhěnliáo fāng'àn.”",
  "ex_vn": "Bác sĩ Ngô Trần Hiên chỉ vào mục đang nhấp nháy màu xanh lá trên bản phân tích trên màn hình và nói: “Đây là phác đồ tốt nhất Watson đưa ra để bác sĩ tham khảo.”"
 },
 {
  "zh": "条目",
  "py": "tiáomù",
  "pos": "Danh từ",
  "vn": "mục, điều khoản, hạng mục (chia theo nội dung)",
  "hv": "điều mục",
  "em": "📑",
  "explain": [
   "Sách giải thích: các hạng mục cụ thể chia theo nội dung (按内容分的具体项目). Ví dụ: 合同条目 (các điều khoản hợp đồng).",
   "Dùng cho văn bản, danh sách, từ điển, bách khoa: 词典条目 (mục từ), 百科条目 (mục bách khoa), 合同条目. Trong bài: 绿色的条目 = các mục (dòng) màu xanh trong bản phân tích. Tiếng Việt: “mục”, “điều khoản”."
  ],
  "usage": "合同 / 词典 / 百科 + 条目; 一个个 / 一条条 + 条目; 列出条目. (từ mở rộng *)",
  "collo": [
   "合同条目",
   "词典条目",
   "百科条目",
   "列出条目"
  ],
  "exList": [
   {
    "zh": "吴尘轩指着分析单上闪烁着绿色的条目说，“这是最佳诊疗方案。”",
    "vn": "Bác sĩ Ngô Trần Hiên chỉ vào các mục nhấp nháy màu xanh lá trên bản phân tích và nói: “Đây là phác đồ tốt nhất.”",
    "py": "Wú Chénxuān zhǐ zhe fēnxīdān shàng shǎnshuò zhe lǜsè de tiáomù shuō, “zhè shì zuìjiā zhěnliáo fāng'àn.”"
   },
   {
    "zh": "签字之前，请把合同里的每一个条目都看清楚。",
    "vn": "Trước khi ký, xin hãy đọc kỹ từng điều khoản trong hợp đồng.",
    "py": "Qiānzì zhīqián, qǐng bǎ hétong lǐ de měi yí ge tiáomù dōu kàn qīngchu."
   },
   {
    "zh": "这部词典收录了六万多个条目，例句也很丰富。",
    "vn": "Cuốn từ điển này có hơn sáu vạn mục từ, câu ví dụ cũng rất phong phú.",
    "py": "Zhè bù cídiǎn shōulù le liù wàn duō ge tiáomù, lìjù yě hěn fēngfù."
   }
  ],
  "colloFull": [
   {
    "zh": "合同条目",
    "vn": "điều khoản hợp đồng",
    "py": "Hétong tiáomù"
   },
   {
    "zh": "词典条目",
    "vn": "mục từ trong từ điển",
    "py": "Cídiǎn tiáomù"
   },
   {
    "zh": "百科条目",
    "vn": "mục bách khoa",
    "py": "Bǎikē tiáomù"
   },
   {
    "zh": "列出条目",
    "vn": "liệt kê các mục",
    "py": "Lièchū tiáomù"
   },
   {
    "zh": "绿色的条目",
    "vn": "các mục màu xanh lá",
    "py": "Lǜsè de tiáomù"
   }
  ],
  "patterns": [
   {
    "s": "把……的每一个条目都 + V",
    "m": "Làm gì với từng mục một"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mỗi mục trong bách khoa toàn thư trên mạng đều có thể có người chỉnh sửa.",
    "answer": "网络百科全书里的每个条目都可能有人修改。",
    "note": "百科条目.",
    "pair": "条目",
    "answerPy": "Wǎngluò bǎikē quánshū lǐ de měi ge tiáomù dōu kěnéng yǒurén xiūgǎi."
   },
   {
    "promptLang": "vi",
    "prompt": "Các điều khoản hợp đồng nhiều như vậy, đọc không hiểu thì chi bằng nhờ luật sư xem giúp.",
    "answer": "合同条目这么多，看不懂的话不妨请律师帮忙看看。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨 · 条目",
    "answerPy": "Hétong tiáomù zhème duō, kàn bu dǒng de huà bùfáng qǐng lǜshī bāngmáng kànkan."
   }
  ],
  "n": 32,
  "lesson": 1,
  "ex_zh": "吴尘轩指着分析单上闪烁着绿色的条目说，“这是最佳诊疗方案。”",
  "ex_py": "Wú Chénxuān zhǐ zhe fēnxīdān shàng shǎnshuò zhe lǜsè de tiáomù shuō, “zhè shì zuìjiā zhěnliáo fāng'àn.”",
  "ex_vn": "Bác sĩ Ngô Trần Hiên chỉ vào các mục nhấp nháy màu xanh lá trên bản phân tích và nói: “Đây là phác đồ tốt nhất.”"
 },
 {
  "zh": "文献",
  "py": "wénxiàn",
  "pos": "Danh từ",
  "vn": "tài liệu (có giá trị lịch sử hoặc tham khảo), văn liệu",
  "hv": "văn hiến",
  "em": "📚",
  "explain": [
   "Sách giải thích: sách vở, tư liệu có giá trị lịch sử hoặc giá trị tham khảo (有历史价值或参考价值的图书资料). Ví dụ: 历史文献 (tư liệu lịch sử), 科技文献 (tài liệu khoa học kỹ thuật).",
   "Bẫy Hán Việt lớn: “văn hiến” tiếng Việt là truyền thống văn hoá lâu đời (nước Việt ta là nước văn hiến); còn 文献 tiếng Trung = TÀI LIỆU, đặc biệt là tài liệu học thuật. 参考文献 = tài liệu tham khảo (cuối luận văn); 查阅文献 = tra cứu tài liệu."
  ],
  "usage": "参考 / 历史 / 科技 / 医学 + 文献; 查阅 / 引用 + 文献; 文献全文. (từ mở rộng *)",
  "collo": [
   "参考文献",
   "历史文献",
   "查阅文献",
   "科技文献"
  ],
  "exList": [
   {
    "zh": "与此同时，沃森还列出了详细的用药、治疗建议、参考文献全文等。",
    "vn": "Cùng lúc đó, Watson còn liệt kê chi tiết cách dùng thuốc, đề xuất điều trị, toàn văn tài liệu tham khảo…",
    "py": "Yǔ cǐ tóngshí, Wòsēn hái lièchū le xiángxì de yòngyào, zhìliáo jiànyì, cānkǎo wénxiàn quánwén děng."
   },
   {
    "zh": "论文最后一定要列出参考文献，不然就有抄袭的嫌疑。",
    "vn": "Cuối luận văn nhất định phải liệt kê tài liệu tham khảo, nếu không sẽ bị nghi đạo văn.",
    "py": "Lùnwén zuìhòu yídìng yào lièchū cānkǎo wénxiàn, bùrán jiù yǒu chāoxí de xiányí."
   },
   {
    "zh": "这批古代文献对研究宋朝的经济有重要的价值。",
    "vn": "Lô tư liệu cổ này có giá trị quan trọng đối với việc nghiên cứu kinh tế thời Tống.",
    "py": "Zhè pī gǔdài wénxiàn duì yánjiū Sòngcháo de jīngjì yǒu zhòngyào de jiàzhí."
   }
  ],
  "colloFull": [
   {
    "zh": "参考文献",
    "vn": "tài liệu tham khảo",
    "py": "Cānkǎo wénxiàn"
   },
   {
    "zh": "历史文献",
    "vn": "tư liệu lịch sử",
    "py": "Lìshǐ wénxiàn"
   },
   {
    "zh": "查阅文献",
    "vn": "tra cứu tài liệu",
    "py": "Cháyuè wénxiàn"
   },
   {
    "zh": "科技文献",
    "vn": "tài liệu khoa học kỹ thuật",
    "py": "Kējì wénxiàn"
   },
   {
    "zh": "引用文献",
    "vn": "trích dẫn tài liệu",
    "py": "Yǐnyòng wénxiàn"
   }
  ],
  "patterns": [
   {
    "s": "查阅 / 引用 + 大量 + 文献",
    "m": "Tra cứu / trích dẫn nhiều tài liệu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Viết luận văn tốt nghiệp ít nhất phải tra cứu năm mươi tài liệu.",
    "answer": "写毕业论文至少要查阅五十篇文献。",
    "note": "查阅 + 文献; lượng từ 篇.",
    "pair": "查阅文献",
    "answerPy": "Xiě bìyè lùnwén zhìshǎo yào cháyuè wǔshí piān wénxiàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhờ cơ sở dữ liệu trên mạng, việc tra cứu tài liệu ngày càng tiện lợi.",
    "answer": "得益于网上的数据库，查阅文献越来越方便了。",
    "note": "Ôn 得益于 (顶石 Bài 5).",
    "pair": "得益于 · 文献",
    "answerPy": "Déyì yú wǎngshang de shùjùkù, cháyuè wénxiàn yuèláiyuè fāngbiàn le."
   }
  ],
  "n": 33,
  "lesson": 1,
  "ex_zh": "与此同时，沃森还列出了详细的用药、治疗建议、参考文献全文等。",
  "ex_py": "Yǔ cǐ tóngshí, Wòsēn hái lièchū le xiángxì de yòngyào, zhìliáo jiànyì, cānkǎo wénxiàn quánwén děng.",
  "ex_vn": "Cùng lúc đó, Watson còn liệt kê chi tiết cách dùng thuốc, đề xuất điều trị, toàn văn tài liệu tham khảo…"
 },
 {
  "zh": "标示",
  "py": "biāoshì",
  "pos": "Động từ",
  "vn": "ghi rõ, đánh dấu, hiển thị (bằng ký hiệu, màu sắc)",
  "hv": "tiêu thị",
  "em": "🚩",
  "explain": [
   "Sách giải thích: ghi rõ, hiển thị (标明、显示). Ví dụ: 地上画了一道红线，标示此处禁止通行 (dưới đất kẻ một vạch đỏ, đánh dấu chỗ này cấm đi qua).",
   "Dùng khi thông tin được thể hiện bằng ký hiệu, màu sắc, nhãn mác: 标示出……的部分, 用红色标示. Gần nghĩa 标明 (ghi rõ bằng chữ) và 标注 (chú thích). Tiếng Việt: “đánh dấu”, “ghi rõ”; không có từ “tiêu thị”. Đừng nhầm với 表示 (biểu thị bằng lời, thái độ)."
  ],
  "usage": "用 + màu / ký hiệu + 标示; 标示出 + N; 标示 + 价格 / 位置 / 危险.",
  "collo": [
   "标示出",
   "用红色标示",
   "标示价格",
   "标示位置"
  ],
  "exList": [
   {
    "zh": "沃森的分析单中还同时标示出了橙色和红色的部分，分别代表谨慎使用和不推荐使用。",
    "vn": "Trong bản phân tích của Watson còn đồng thời đánh dấu những phần màu cam và màu đỏ, lần lượt có nghĩa “dùng thận trọng” và “không khuyến nghị dùng”.",
    "py": "Wòsēn de fēnxīdān zhōng hái tóngshí biāoshì chū le chéngsè hé hóngsè de bùfen, fēnbié dàibiǎo jǐnshèn shǐyòng hé bù tuījiàn shǐyòng."
   },
   {
    "zh": "超市的每件商品都必须清楚地标示价格和生产日期。",
    "vn": "Mọi món hàng trong siêu thị đều phải ghi rõ giá và ngày sản xuất.",
    "py": "Chāoshì de měi jiàn shāngpǐn dōu bìxū qīngchu de biāoshì jiàgé hé shēngchǎn rìqī."
   },
   {
    "zh": "地图上用红点标示出了所有的地铁站。",
    "vn": "Trên bản đồ dùng chấm đỏ đánh dấu tất cả các ga tàu điện ngầm.",
    "py": "Dìtú shàng yòng hóngdiǎn biāoshì chū le suǒyǒu de dìtiězhàn."
   }
  ],
  "colloFull": [
   {
    "zh": "标示出",
    "vn": "đánh dấu ra",
    "py": "Biāoshì chū"
   },
   {
    "zh": "用红色标示",
    "vn": "đánh dấu bằng màu đỏ",
    "py": "Yòng hóngsè biāoshì"
   },
   {
    "zh": "标示价格",
    "vn": "ghi rõ giá",
    "py": "Biāoshì jiàgé"
   },
   {
    "zh": "标示位置",
    "vn": "đánh dấu vị trí",
    "py": "Biāoshì wèizhì"
   },
   {
    "zh": "标示危险区域",
    "vn": "đánh dấu khu vực nguy hiểm",
    "py": "Biāoshì wēixiǎn qūyù"
   }
  ],
  "patterns": [
   {
    "s": "用 + màu / ký hiệu + 标示（出）+ N",
    "m": "Dùng màu / ký hiệu đánh dấu cái gì"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Khu vực nguy hiểm đã được đánh dấu bằng biển vàng, mọi người đừng lại gần.",
    "answer": "危险区域已经用黄色的牌子标示出来了，大家别靠近。",
    "note": "用 + màu + 标示出来.",
    "pair": "标示出来",
    "answerPy": "Wēixiǎn qūyù yǐjīng yòng huángsè de páizi biāoshì chūlai le, dàjiā bié kàojìn."
   },
   {
    "promptLang": "vi",
    "prompt": "Trên bao bì phải ghi rõ thành phần, kẻo người bị dị ứng ăn nhầm.",
    "answer": "包装上要标示清楚成分，免得过敏的人误食。",
    "note": "标示清楚 + 免得.",
    "pair": "标示清楚",
    "answerPy": "Bāozhuāng shàng yào biāoshì qīngchu chéngfèn, miǎnde guòmǐn de rén wù shí."
   }
  ],
  "n": 34,
  "lesson": 1,
  "ex_zh": "沃森的分析单中还同时标示出了橙色和红色的部分，分别代表谨慎使用和不推荐使用。",
  "ex_py": "Wòsēn de fēnxīdān zhōng hái tóngshí biāoshì chū le chéngsè hé hóngsè de bùfen, fēnbié dàibiǎo jǐnshèn shǐyòng hé bù tuījiàn shǐyòng.",
  "ex_vn": "Trong bản phân tích của Watson còn đồng thời đánh dấu những phần màu cam và màu đỏ, lần lượt có nghĩa “dùng thận trọng” và “không khuyến nghị dùng”."
 },
 {
  "zh": "谨慎",
  "py": "jǐnshèn",
  "pos": "Tính từ",
  "vn": "cẩn thận, thận trọng",
  "hv": "cẩn thận",
  "em": "⚠️",
  "explain": [
   "Sách giải thích: cẩn thận, thận trọng, chú ý tới môi trường bên ngoài và lời nói việc làm của mình (细心慎重，注意外界环境和自己的言行). Ví dụ: 保持谨慎 (giữ thận trọng), 谨慎处理 (xử lý thận trọng).",
   "Hán Việt trùng “cẩn thận”, nhưng sắc thái tiếng Trung TRANG TRỌNG hơn tiếng Việt: dùng cho quyết định lớn, lời nói, việc làm có hậu quả (谨慎决断, 谨慎投资, 言行谨慎); việc vặt hằng ngày thì dùng 小心 (小心路滑). Phân biệt với 严谨 (chặt chẽ, nghiêm cẩn — nói về thái độ khoa học, văn phong) — xem phần phân biệt từ gần nghĩa."
  ],
  "usage": "谨慎 + 处理 / 使用 / 决断 / 投资; 言行 / 说话 + 谨慎; 保持谨慎; 谨慎起见 (để cẩn thận).",
  "collo": [
   "谨慎使用",
   "谨慎处理",
   "保持谨慎",
   "言行谨慎"
  ],
  "exList": [
   {
    "zh": "沃森的分析单中还同时标示出了橙色和红色的部分，分别代表谨慎使用和不推荐使用。",
    "vn": "Bản phân tích của Watson còn đánh dấu phần màu cam và màu đỏ, lần lượt là “dùng thận trọng” và “không khuyến nghị dùng”.",
    "py": "Wòsēn de fēnxīdān zhōng hái tóngshí biāoshì chū le chéngsè hé hóngsè de bùfen, fēnbié dàibiǎo jǐnshèn shǐyòng hé bù tuījiàn shǐyòng."
   },
   {
    "zh": "这种药副作用较大，孕妇要谨慎使用。",
    "vn": "Loại thuốc này tác dụng phụ khá lớn, phụ nữ mang thai phải thận trọng khi dùng.",
    "py": "Zhè zhǒng yào fùzuòyòng jiào dà, yùnfù yào jǐnshèn shǐyòng."
   },
   {
    "zh": "股市行情不稳定，投资一定要谨慎。",
    "vn": "Thị trường chứng khoán không ổn định, đầu tư nhất định phải thận trọng.",
    "py": "Gǔshì hángqíng bù wěndìng, tóuzī yídìng yào jǐnshèn."
   }
  ],
  "colloFull": [
   {
    "zh": "谨慎使用",
    "vn": "dùng thận trọng",
    "py": "Jǐnshèn shǐyòng"
   },
   {
    "zh": "谨慎处理",
    "vn": "xử lý thận trọng",
    "py": "Jǐnshèn chǔlǐ"
   },
   {
    "zh": "保持谨慎",
    "vn": "giữ thái độ thận trọng",
    "py": "Bǎochí jǐnshèn"
   },
   {
    "zh": "言行谨慎",
    "vn": "lời nói việc làm cẩn trọng",
    "py": "Yánxíng jǐnshèn"
   },
   {
    "zh": "谨慎起见",
    "vn": "để cho chắc ăn",
    "py": "Jǐnshèn qǐjiàn"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 要 / 应该 + 谨慎",
    "m": "Phải thận trọng với …"
   },
   {
    "s": "谨慎起见，……",
    "m": "Để cẩn thận, …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Để cẩn thận, chúng ta nên hỏi ý kiến luật sư trước rồi hẵng ký.",
    "answer": "谨慎起见，我们还是先听听律师的意见再签字吧。",
    "note": "谨慎起见 đứng đầu câu.",
    "pair": "谨慎起见",
    "answerPy": "Jǐnshèn qǐjiàn, wǒmen háishi xiān tīngting lǜshī de yìjiàn zài qiānzì ba."
   },
   {
    "promptLang": "vi",
    "prompt": "Người làm giáo dục lời nói việc làm phải thận trọng, dù sao học sinh luôn nhìn vào mình.",
    "answer": "做教育的人言行要谨慎，毕竟学生一直都在看着你。",
    "note": "言行谨慎; 毕竟 = suy cho cùng (giống câu cuối bài khoá).",
    "pair": "言行谨慎 · 毕竟",
    "answerPy": "Zuò jiàoyù de rén yánxíng yào jǐnshèn, bìjìng xuésheng yìzhí dōu zài kànzhe nǐ."
   }
  ],
  "n": 35,
  "lesson": 1,
  "ex_zh": "沃森的分析单中还同时标示出了橙色和红色的部分，分别代表谨慎使用和不推荐使用。",
  "ex_py": "Wòsēn de fēnxīdān zhōng hái tóngshí biāoshì chū le chéngsè hé hóngsè de bùfen, fēnbié dàibiǎo jǐnshèn shǐyòng hé bù tuījiàn shǐyòng.",
  "ex_vn": "Bản phân tích của Watson còn đánh dấu phần màu cam và màu đỏ, lần lượt là “dùng thận trọng” và “không khuyến nghị dùng”."
 },
 {
  "zh": "推荐",
  "py": "tuījiàn",
  "pos": "Động từ",
  "vn": "giới thiệu, đề cử, gợi ý, khuyến nghị",
  "hv": "suy tiến",
  "em": "📣",
  "explain": [
   "Sách giải thích: giới thiệu người hoặc sự vật tốt với người khác hoặc tổ chức, mong được dùng hoặc tiếp nhận (把好的人或事物向人或组织介绍，希望任用或接受). Ví dụ: 推荐信 (thư giới thiệu), 推荐她去当教师 (tiến cử cô ấy đi làm giáo viên), 向学生推荐优秀的文学作品 (giới thiệu tác phẩm văn học hay cho học sinh).",
   "Hán Việt “suy tiến” không dùng; tiếng Việt chọn theo đối tượng: người → “tiến cử, đề cử”; sách, món ăn, sản phẩm → “giới thiệu, gợi ý”; thuốc, phương án (y khoa) → “khuyến nghị”. Trong bài: 不推荐使用 = không khuyến nghị dùng. Ngày nay: 推荐算法 (thuật toán gợi ý), 精准推荐."
  ],
  "usage": "向 + người + 推荐 + N; 推荐 + người + 去 / 当 + V; 推荐信; 不推荐使用; 推荐算法.",
  "collo": [
   "推荐信",
   "向学生推荐",
   "不推荐使用",
   "精准推荐"
  ],
  "exList": [
   {
    "zh": "沃森的分析单中还同时标示出了橙色和红色的部分，分别代表谨慎使用和不推荐使用。",
    "vn": "Bản phân tích của Watson còn đánh dấu phần màu cam và màu đỏ, lần lượt là “dùng thận trọng” và “không khuyến nghị dùng”.",
    "py": "Wòsēn de fēnxīdān zhōng hái tóngshí biāoshì chū le chéngsè hé hóngsè de bùfen, fēnbié dàibiǎo jǐnshèn shǐyòng hé bù tuījiàn shǐyòng."
   },
   {
    "zh": "申请出国读研，一般需要两封教授写的推荐信。",
    "vn": "Xin học thạc sĩ ở nước ngoài thường cần hai lá thư giới thiệu của giáo sư.",
    "py": "Shēnqǐng chūguó dúyán, yìbān xūyào liǎng fēng jiàoshòu xiě de tuījiànxìn."
   },
   {
    "zh": "服务员向我们推荐了这家店的招牌菜。",
    "vn": "Người phục vụ giới thiệu cho chúng tôi món đặc trưng của quán.",
    "py": "Fúwùyuán xiàng wǒmen tuījiàn le zhè jiā diàn de zhāopáicài."
   }
  ],
  "colloFull": [
   {
    "zh": "推荐信",
    "vn": "thư giới thiệu",
    "py": "Tuījiànxìn"
   },
   {
    "zh": "向学生推荐",
    "vn": "giới thiệu cho học sinh",
    "py": "Xiàng xuésheng tuījiàn"
   },
   {
    "zh": "不推荐使用",
    "vn": "không khuyến nghị dùng",
    "py": "Bù tuījiàn shǐyòng"
   },
   {
    "zh": "精准推荐",
    "vn": "gợi ý trúng đích",
    "py": "Jīngzhǔn tuījiàn"
   },
   {
    "zh": "推荐他当班长",
    "vn": "đề cử cậu ấy làm lớp trưởng",
    "py": "Tuījiàn tā dāng bānzhǎng"
   }
  ],
  "patterns": [
   {
    "s": "向 + người + 推荐 + N",
    "m": "Giới thiệu cái gì cho ai"
   },
   {
    "s": "推荐 + người + 去 / 当 + V",
    "m": "Tiến cử ai làm gì"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bạn có thể giới thiệu cho mình vài cuốn sách nhập môn về trí tuệ nhân tạo không?",
    "answer": "你能向我推荐几本人工智能的入门书吗？",
    "note": "向 + người + 推荐 + N.",
    "pair": "向……推荐",
    "answerPy": "Nǐ néng xiàng wǒ tuījiàn jǐ běn réngōng zhìnéng de rùménshū ma?"
   },
   {
    "promptLang": "vi",
    "prompt": "Ứng dụng xem video gợi ý toàn những thứ mình thích, đến mức mình mỗi ngày lướt ba bốn tiếng.",
    "answer": "视频软件推荐的都是我喜欢的内容，以致我每天要刷三四个小时。",
    "note": "Ôn 以致 (顶石 Bài 5).",
    "pair": "以致 · 推荐",
    "answerPy": "Shìpín ruǎnjiàn tuījiàn de dōu shì wǒ xǐhuan de nèiróng, yǐzhì wǒ měitiān yào shuā sān sì ge xiǎoshí."
   }
  ],
  "n": 36,
  "lesson": 1,
  "ex_zh": "沃森的分析单中还同时标示出了橙色和红色的部分，分别代表谨慎使用和不推荐使用。",
  "ex_py": "Wòsēn de fēnxīdān zhōng hái tóngshí biāoshì chū le chéngsè hé hóngsè de bùfen, fēnbié dàibiǎo jǐnshèn shǐyòng hé bù tuījiàn shǐyòng.",
  "ex_vn": "Bản phân tích của Watson còn đánh dấu phần màu cam và màu đỏ, lần lượt là “dùng thận trọng” và “không khuyến nghị dùng”."
 },
 {
  "zh": "评定",
  "py": "píngdìng",
  "pos": "Động từ",
  "vn": "đánh giá xếp loại, thẩm định (để quyết định)",
  "hv": "bình định",
  "em": "🏅",
  "explain": [
   "Sách giải thích: qua bình xét hoặc thẩm tra để quyết định (经过评判或审核来决定). Ví dụ: 评定职称 (xét chức danh nghề nghiệp), 评定成绩 (đánh giá xếp loại thành tích).",
   "Bẫy Hán Việt: “bình định” tiếng Việt là DẸP YÊN (bình định vùng loạn) — hoàn toàn khác. 评定 = 评 (bình xét) + 定 (quyết định): xét xong ra kết luận chính thức. Trong bài: 执业医师资格评定考试 = kỳ thi đánh giá cấp chứng chỉ hành nghề bác sĩ."
  ],
  "usage": "评定 + 职称 / 成绩 / 等级 / 资格; 被评定为 + N; 评定标准.",
  "collo": [
   "评定职称",
   "评定成绩",
   "评定等级",
   "评定标准"
  ],
  "exList": [
   {
    "zh": "目前，在美国已通过执业医师资格评定考试。",
    "vn": "Hiện nó đã vượt qua kỳ thi đánh giá cấp chứng chỉ hành nghề bác sĩ ở Mỹ.",
    "py": "Mùqián, zài Měiguó yǐ tōngguò zhíyè yīshī zīgé píngdìng kǎoshì."
   },
   {
    "zh": "这家酒店去年被评定为五星级酒店。",
    "vn": "Khách sạn này năm ngoái được xếp hạng khách sạn năm sao.",
    "py": "Zhè jiā jiǔdiàn qùnián bèi píngdìng wéi wǔxīngjí jiǔdiàn."
   },
   {
    "zh": "学生的期末成绩由平时表现和考试两部分评定。",
    "vn": "Điểm cuối kỳ của học sinh được đánh giá dựa trên hai phần: thể hiện thường ngày và bài thi.",
    "py": "Xuésheng de qīmò chéngjì yóu píngshí biǎoxiàn hé kǎoshì liǎng bùfen píngdìng."
   }
  ],
  "colloFull": [
   {
    "zh": "评定职称",
    "vn": "xét chức danh nghề nghiệp",
    "py": "Píngdìng zhíchēng"
   },
   {
    "zh": "评定成绩",
    "vn": "đánh giá xếp loại thành tích",
    "py": "Píngdìng chéngjì"
   },
   {
    "zh": "评定等级",
    "vn": "xếp hạng",
    "py": "Píngdìng děngjí"
   },
   {
    "zh": "评定标准",
    "vn": "tiêu chuẩn đánh giá",
    "py": "Píngdìng biāozhǔn"
   },
   {
    "zh": "资格评定",
    "vn": "thẩm định tư cách",
    "py": "Zīgé píngdìng"
   }
  ],
  "patterns": [
   {
    "s": "A + 被评定为 + 等级 / 称号",
    "m": "A được xếp loại / công nhận là …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Năm nay chị ấy cuối cùng cũng được xét lên phó giáo sư.",
    "answer": "今年她终于被评定为副教授了。",
    "note": "被评定为 + chức danh.",
    "pair": "被评定为",
    "answerPy": "Jīnnián tā zhōngyú bèi píngdìng wéi fù jiàoshòu le."
   },
   {
    "promptLang": "vi",
    "prompt": "Tiêu chuẩn đánh giá phải công khai, nếu không khó tránh khỏi thiếu công bằng.",
    "answer": "评定标准一定要公开，不然未免有失公允。",
    "note": "Ôn 未免 (顶石 Bài 1), 有失公允 (顶石 Bài 7).",
    "pair": "未免 · 有失公允",
    "answerPy": "Píngdìng biāozhǔn yídìng yào gōngkāi, bùrán wèimiǎn yǒu shī gōngyǔn."
   }
  ],
  "n": 37,
  "lesson": 1,
  "ex_zh": "目前，在美国已通过执业医师资格评定考试。",
  "ex_py": "Mùqián, zài Měiguó yǐ tōngguò zhíyè yīshī zīgé píngdìng kǎoshì.",
  "ex_vn": "Hiện nó đã vượt qua kỳ thi đánh giá cấp chứng chỉ hành nghề bác sĩ ở Mỹ."
 },
 {
  "zh": "记忆力",
  "py": "jìyìlì",
  "pos": "Danh từ",
  "vn": "trí nhớ, khả năng ghi nhớ",
  "hv": "ký ức lực",
  "em": "🧠",
  "explain": [
   "Sách giải thích: năng lực ghi nhớ hình ảnh sự vật hoặc diễn biến sự việc (记住事物的形象或事情的经过的能力). Ví dụ: 超强的记忆力 (trí nhớ siêu phàm), 记忆力差 (trí nhớ kém).",
   "Tiếng Việt: “trí nhớ”; đừng dịch “ký ức lực”. Phân biệt: 记忆 = ký ức, việc ghi nhớ (美好的记忆); 记忆力 = KHẢ NĂNG nhớ. Hay đi với 好 / 差 / 强 / 惊人 / 下降 / 训练 — đúng chủ đề bài viết của đơn vị: “AI时代，人类还需要记忆大量的知识吗？”. (từ mở rộng *)"
  ],
  "usage": "记忆力 + 好 / 差 / 强 / 惊人 / 下降 / 衰退; 训练 / 提高 + 记忆力; 超强的记忆力. (từ mở rộng *)",
  "collo": [
   "记忆力好",
   "记忆力下降",
   "训练记忆力",
   "超强的记忆力"
  ],
  "exList": [
   {
    "zh": "其超强的记忆力和超快的反应速度，对于任何一个人类医生来说，几乎都是望尘莫及的。",
    "vn": "Trí nhớ siêu phàm và tốc độ phản ứng siêu nhanh của nó, với bất kỳ bác sĩ là con người nào, gần như đều không thể theo kịp.",
    "py": "Qí chāoqiáng de jìyìlì hé chāokuài de fǎnyìng sùdù, duìyú rènhé yí ge rénlèi yīshēng láishuō, jīhū dōu shì wàngchén-mòjí de."
   },
   {
    "zh": "人上了年纪，记忆力难免会下降。",
    "vn": "Người có tuổi thì trí nhớ khó tránh khỏi suy giảm.",
    "py": "Rén shàng le niánjì, jìyìlì nánmiǎn huì xiàjiàng."
   },
   {
    "zh": "下棋不但能训练记忆力，还能培养耐心。",
    "vn": "Chơi cờ không chỉ rèn trí nhớ mà còn rèn tính kiên nhẫn.",
    "py": "Xiàqí búdàn néng xùnliàn jìyìlì, hái néng péiyǎng nàixīn."
   }
  ],
  "colloFull": [
   {
    "zh": "记忆力好",
    "vn": "trí nhớ tốt",
    "py": "Jìyìlì hǎo"
   },
   {
    "zh": "记忆力下降",
    "vn": "trí nhớ giảm sút",
    "py": "Jìyìlì xiàjiàng"
   },
   {
    "zh": "训练记忆力",
    "vn": "rèn luyện trí nhớ",
    "py": "Xùnliàn jìyìlì"
   },
   {
    "zh": "超强的记忆力",
    "vn": "trí nhớ siêu phàm",
    "py": "Chāoqiáng de jìyìlì"
   },
   {
    "zh": "记忆力惊人",
    "vn": "trí nhớ đáng kinh ngạc",
    "py": "Jìyìlì jīngrén"
   }
  ],
  "patterns": [
   {
    "s": "某人 + 的 + 记忆力 + 好 / 差 / 惊人",
    "m": "Trí nhớ của ai thế nào"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Từ khi dùng điện thoại thông minh, mình thấy trí nhớ của mình ngày càng kém.",
    "answer": "自从用了智能手机，我觉得自己的记忆力越来越差了。",
    "note": "记忆力 + 差; 自从……以后.",
    "pair": "记忆力差",
    "answerPy": "Zìcóng yòng le zhìnéng shǒujī, wǒ juéde zìjǐ de jìyìlì yuèláiyuè chà le."
   },
   {
    "promptLang": "vi",
    "prompt": "Có người cho rằng có máy tìm kiếm rồi thì không cần rèn trí nhớ nữa, thực ra không hẳn vậy.",
    "answer": "有人认为有了搜索引擎就不用训练记忆力了，其实不尽然。",
    "note": "Ôn 不尽然 (顶石 Bài 2) — gắn với đề viết của đơn vị.",
    "pair": "不尽然 · 记忆力",
    "answerPy": "Yǒurén rènwéi yǒu le sōusuǒ yǐnqíng jiù búyòng xùnliàn jìyìlì le, qíshí bújìnrán."
   }
  ],
  "n": 38,
  "lesson": 1,
  "ex_zh": "其超强的记忆力和超快的反应速度，对于任何一个人类医生来说，几乎都是望尘莫及的。",
  "ex_py": "Qí chāoqiáng de jìyìlì hé chāokuài de fǎnyìng sùdù, duìyú rènhé yí ge rénlèi yīshēng láishuō, jīhū dōu shì wàngchén-mòjí de.",
  "ex_vn": "Trí nhớ siêu phàm và tốc độ phản ứng siêu nhanh của nó, với bất kỳ bác sĩ là con người nào, gần như đều không thể theo kịp."
 },
 {
  "zh": "倾力",
  "py": "qīnglì",
  "pos": "Động từ",
  "vn": "dốc hết sức, dồn toàn lực",
  "hv": "khuynh lực",
  "em": "🏋️",
  "explain": [
   "Sách giải thích: bỏ ra toàn bộ sức lực (投入全部力量). Ví dụ: 倾力相助 (dốc sức giúp đỡ). 词语搭配 của sách: 倾力 + V — 倾力打造 | 倾力相助 | 倾力支持.",
   "倾 = dốc, nghiêng đổ hết ra (như 倾盆大雨 mưa như trút, 倾家荡产 khuynh gia bại sản). Văn viết, báo chí, quảng cáo; luôn đứng TRƯỚC động từ khác làm trạng ngữ: 倾力 + V. Gần nghĩa 全力 / 竭尽全力 nhưng gọn và trang trọng hơn. (từ mở rộng *)"
  ],
  "usage": "倾力 + 打造 / 相助 / 支持 / 推出 / 合作; (共同) 倾力 + V. (từ mở rộng *)",
  "collo": [
   "倾力打造",
   "倾力相助",
   "倾力支持",
   "倾力合作"
  ],
  "exList": [
   {
    "zh": "这个人工智能医生，是由IBM公司开发，并与美国癌症治疗领域的权威医院——纪念斯隆-凯特琳癌症中心共同倾力打造出来的。",
    "vn": "Vị bác sĩ trí tuệ nhân tạo này do IBM phát triển, cùng bệnh viện hàng đầu về điều trị ung thư của Mỹ — Trung tâm Ung thư Memorial Sloan-Kettering — dốc toàn lực tạo dựng nên.",
    "py": "Zhège réngōng zhìnéng yīshēng, shì yóu IBM gōngsī kāifā, bìng yǔ Měiguó áizhèng zhìliáo lǐngyù de quánwēi yīyuàn — Jìniàn Sīlóng-Kǎitèlín Áizhèng Zhōngxīn gòngtóng qīnglì dǎzào chūlai de."
   },
   {
    "zh": "市政府正在投巨资倾力打造度假旅游基础设施。",
    "vn": "Chính quyền thành phố đang bỏ vốn lớn dốc sức xây dựng hạ tầng du lịch nghỉ dưỡng. (Ví dụ 词语搭配 của sách)",
    "py": "Shì zhèngfǔ zhèngzài tóu jùzī qīnglì dǎzào dùjià lǚyóu jīchǔ shèshī."
   },
   {
    "zh": "这件事由于有他倾力相助，终于圆满完成。",
    "vn": "Việc này nhờ có anh ấy dốc sức giúp đỡ nên cuối cùng đã hoàn thành tốt đẹp. (Ví dụ 词语搭配 của sách)",
    "py": "Zhè jiàn shì yóuyú yǒu tā qīnglì xiāngzhù, zhōngyú yuánmǎn wánchéng."
   }
  ],
  "colloFull": [
   {
    "zh": "倾力打造",
    "vn": "dốc sức tạo dựng",
    "py": "Qīnglì dǎzào"
   },
   {
    "zh": "倾力相助",
    "vn": "dốc sức giúp đỡ",
    "py": "Qīnglì xiāngzhù"
   },
   {
    "zh": "倾力支持",
    "vn": "hết lòng ủng hộ",
    "py": "Qīnglì zhīchí"
   },
   {
    "zh": "倾力合作",
    "vn": "dốc sức hợp tác",
    "py": "Qīnglì hézuò"
   },
   {
    "zh": "倾力推出",
    "vn": "dồn sức tung ra",
    "py": "Qīnglì tuīchū"
   }
  ],
  "patterns": [
   {
    "s": "(A 与 B) 共同 + 倾力 + V",
    "m": "Cùng dốc toàn lực làm gì"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đoàn làm phim mất ba năm dốc toàn lực tạo dựng bộ phim này.",
    "answer": "剧组花了三年时间倾力打造了这部电影。",
    "note": "倾力 + 打造 — 词语搭配 của sách.",
    "pair": "倾力打造",
    "answerPy": "Jùzǔ huā le sān nián shíjiān qīnglì dǎzào le zhè bù diànyǐng."
   },
   {
    "promptLang": "vi",
    "prompt": "Lúc khó khăn nhất, chính bạn bè đã dốc sức giúp đỡ, nhờ vậy công ty mới vượt qua được.",
    "answer": "最困难的时候，是朋友们倾力相助，公司才渡过了难关。",
    "note": "是……才…… nhấn mạnh; 倾力相助.",
    "pair": "倾力相助",
    "answerPy": "Zuì kùnnan de shíhou, shì péngyoumen qīnglì xiāngzhù, gōngsī cái dùguò le nánguān."
   }
  ],
  "n": 39,
  "lesson": 1,
  "ex_zh": "这个人工智能医生，是由IBM公司开发，并与美国癌症治疗领域的权威医院——纪念斯隆-凯特琳癌症中心共同倾力打造出来的。",
  "ex_py": "Zhège réngōng zhìnéng yīshēng, shì yóu IBM gōngsī kāifā, bìng yǔ Měiguó áizhèng zhìliáo lǐngyù de quánwēi yīyuàn — Jìniàn Sīlóng-Kǎitèlín Áizhèng Zhōngxīn gòngtóng qīnglì dǎzào chūlai de.",
  "ex_vn": "Vị bác sĩ trí tuệ nhân tạo này do IBM phát triển, cùng bệnh viện hàng đầu về điều trị ung thư của Mỹ — Trung tâm Ung thư Memorial Sloan-Kettering — dốc toàn lực tạo dựng nên."
 },
 {
  "zh": "打造",
  "py": "dǎzào",
  "pos": "Động từ",
  "vn": "tạo dựng, xây dựng, kiến tạo (nghĩa gốc: rèn, chế tạo)",
  "hv": "đả tạo",
  "em": "🔨",
  "explain": [
   "Sách giải thích: sáng tạo hoặc tạo dựng (创造或造就). Ví dụ: 打造优质品牌 (tạo dựng thương hiệu chất lượng), 打造企业形象 (xây dựng hình ảnh doanh nghiệp), 打造优秀人才 (đào tạo nhân tài). 词语搭配 của sách: 打造 + N — 打造精品 | 打造品牌 | 重金打造 | 打造新产品.",
   "Nghĩa gốc là rèn, chế tạo (打造农具 — rèn nông cụ). Nghĩa hiện đại rất thịnh hành trong báo chí, quảng cáo: tạo dựng một cái gì có giá trị, tầm cỡ, cần đầu tư lớn. Không dùng “đả tạo”. Phân biệt với 创造 / 制造 / 营造 — xem phần phân biệt từ gần nghĩa và 趁热打铁 二, câu 5."
  ],
  "usage": "打造 + 品牌 / 精品 / 形象 / 团队 / 人才 / 城市; 重金 / 倾力 / 合力 + 打造; 打造成 + N.",
  "collo": [
   "打造品牌",
   "打造精品",
   "重金打造",
   "打造新产品"
  ],
  "exList": [
   {
    "zh": "这个人工智能医生，是由IBM公司开发，并与纪念斯隆-凯特琳癌症中心共同倾力打造出来的。",
    "vn": "Vị bác sĩ trí tuệ nhân tạo này do IBM phát triển và cùng Trung tâm Ung thư Memorial Sloan-Kettering dốc toàn lực tạo dựng nên.",
    "py": "Zhège réngōng zhìnéng yīshēng, shì yóu IBM gōngsī kāifā, bìng yǔ Jìniàn Sīlóng-Kǎitèlín Áizhèng Zhōngxīn gòngtóng qīnglì dǎzào chūlai de."
   },
   {
    "zh": "这件艺术品是数十位艺术家合力打造的精品。",
    "vn": "Tác phẩm nghệ thuật này là một tinh phẩm do mấy chục nghệ sĩ hợp sức tạo nên. (Ví dụ 词语搭配 của sách)",
    "py": "Zhè jiàn yìshùpǐn shì shùshí wèi yìshùjiā hé lì dǎzào de jīngpǐn."
   },
   {
    "zh": "这是我们公司重金打造的新产品。",
    "vn": "Đây là sản phẩm mới mà công ty chúng tôi đầu tư lớn để tạo ra. (Ví dụ 词语搭配 của sách)",
    "py": "Zhè shì wǒmen gōngsī zhòngjīn dǎzào de xīn chǎnpǐn."
   }
  ],
  "colloFull": [
   {
    "zh": "打造品牌",
    "vn": "xây dựng thương hiệu",
    "py": "Dǎzào pǐnpái"
   },
   {
    "zh": "打造精品",
    "vn": "tạo ra tinh phẩm",
    "py": "Dǎzào jīngpǐn"
   },
   {
    "zh": "重金打造",
    "vn": "bỏ vốn lớn tạo dựng",
    "py": "Zhòngjīn dǎzào"
   },
   {
    "zh": "打造新产品",
    "vn": "tạo ra sản phẩm mới",
    "py": "Dǎzào xīn chǎnpǐn"
   },
   {
    "zh": "打造企业形象",
    "vn": "xây dựng hình ảnh doanh nghiệp",
    "py": "Dǎzào qǐyè xíngxiàng"
   }
  ],
  "patterns": [
   {
    "s": "把 + A + 打造成 + B",
    "m": "Biến A thành B (một cái có tầm cỡ)"
   },
   {
    "s": "重金 / 倾力 / 合力 + 打造 + N",
    "m": "Đầu tư / dốc sức tạo dựng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thành phố muốn biến khu phố cổ thành một điểm du lịch văn hoá.",
    "answer": "市里想把老城区打造成一个文化旅游景点。",
    "note": "把 A 打造成 B.",
    "pair": "打造成",
    "answerPy": "Shì lǐ xiǎng bǎ lǎochéngqū dǎzào chéng yí ge wénhuà lǚyóu jǐngdiǎn."
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn xây dựng một thương hiệu Việt có tiếng thì không thể một sớm một chiều mà làm được.",
    "answer": "要打造一个有名的越南品牌，不是一朝一夕就能做到的。",
    "note": "Ôn 一朝一夕 (顶石 Bài 9).",
    "pair": "一朝一夕 · 打造品牌",
    "answerPy": "Yào dǎzào yí ge yǒumíng de Yuènán pǐnpái, bú shì yìzhāo-yìxī jiù néng zuòdào de."
   }
  ],
  "n": 40,
  "lesson": 1,
  "ex_zh": "这个人工智能医生，是由IBM公司开发，并与纪念斯隆-凯特琳癌症中心共同倾力打造出来的。",
  "ex_py": "Zhège réngōng zhìnéng yīshēng, shì yóu IBM gōngsī kāifā, bìng yǔ Jìniàn Sīlóng-Kǎitèlín Áizhèng Zhōngxīn gòngtóng qīnglì dǎzào chūlai de.",
  "ex_vn": "Vị bác sĩ trí tuệ nhân tạo này do IBM phát triển và cùng Trung tâm Ung thư Memorial Sloan-Kettering dốc toàn lực tạo dựng nên."
 },
 {
  "zh": "企及",
  "py": "qǐjí",
  "pos": "Động từ",
  "vn": "mong với tới, sánh kịp, đuổi kịp",
  "hv": "xí cập",
  "em": "🧗",
  "explain": [
   "Sách giải thích: mong đạt tới, hi vọng đuổi kịp (盼望达到，希望赶上). Ví dụ: 难以企及 (khó lòng sánh kịp).",
   "企 = kiễng chân trông ngóng (như 企盼, 企望) — hình ảnh kiễng chân với lên. Gần như chỉ dùng trong cụm phủ định 难以企及 / 无法企及 / 不可企及, làm vị ngữ hoặc định ngữ (人类大脑难以企及的能力). Văn viết. (từ mở rộng *)"
  ],
  "usage": "难以 / 无法 / 不可 + 企及; (là) + người + 难以企及的 + N. (từ mở rộng *)",
  "collo": [
   "难以企及",
   "无法企及",
   "不可企及",
   "难以企及的高度"
  ],
  "exList": [
   {
    "zh": "它们比医生还医生，有着人类大脑难以企及的学习与决策能力。",
    "vn": "Chúng còn “bác sĩ” hơn cả bác sĩ, có năng lực học hỏi và ra quyết định mà bộ óc con người khó lòng sánh kịp.",
    "py": "Tāmen bǐ yīshēng hái yīshēng, yǒu zhe rénlèi dànǎo nányǐ qǐjí de xuéxí yǔ juécè nénglì."
   },
   {
    "zh": "这位老画家的艺术成就，是很多年轻人难以企及的。",
    "vn": "Thành tựu nghệ thuật của vị hoạ sĩ già này là điều nhiều người trẻ khó lòng với tới.",
    "py": "Zhè wèi lǎo huàjiā de yìshù chéngjiù, shì hěn duō niánqīngrén nányǐ qǐjí de."
   },
   {
    "zh": "对普通家庭来说，市中心的房价简直是无法企及的。",
    "vn": "Với gia đình bình thường, giá nhà ở trung tâm thành phố quả là ngoài tầm với.",
    "py": "Duì pǔtōng jiātíng láishuō, shì zhōngxīn de fángjià jiǎnzhí shì wúfǎ qǐjí de."
   }
  ],
  "colloFull": [
   {
    "zh": "难以企及",
    "vn": "khó lòng sánh kịp",
    "py": "Nányǐ qǐjí"
   },
   {
    "zh": "无法企及",
    "vn": "không thể với tới",
    "py": "Wúfǎ qǐjí"
   },
   {
    "zh": "不可企及",
    "vn": "không thể đuổi kịp",
    "py": "Bùkě qǐjí"
   },
   {
    "zh": "难以企及的高度",
    "vn": "tầm cao khó với tới",
    "py": "Nányǐ qǐjí de gāodù"
   },
   {
    "zh": "令人难以企及",
    "vn": "khiến người khác khó sánh bằng",
    "py": "Lìng rén nányǐ qǐjí"
   }
  ],
  "patterns": [
   {
    "s": "A + 是 + B + 难以企及的",
    "m": "A là thứ B khó sánh kịp"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tốc độ tính toán của máy tính là thứ bộ óc con người khó lòng sánh kịp.",
    "answer": "计算机的运算速度是人脑难以企及的。",
    "note": "是……难以企及的 — khung câu đúng bài khoá.",
    "pair": "难以企及",
    "answerPy": "Jìsuànjī de yùnsuàn sùdù shì rénnǎo nányǐ qǐjí de."
   },
   {
    "promptLang": "vi",
    "prompt": "Thành tích của anh ấy khiến các vận động viên khác khó lòng với tới, có thể nói là kỷ lục khó phá.",
    "answer": "他的成绩令其他运动员难以企及，可谓是一项很难打破的纪录。",
    "note": "Ôn 可谓是 (顶石 Bài 3).",
    "pair": "可谓是 · 难以企及",
    "answerPy": "Tā de chéngjì lìng qítā yùndòngyuán nányǐ qǐjí, kěwèi shì yí xiàng hěn nán dǎpò de jìlù."
   }
  ],
  "n": 41,
  "lesson": 1,
  "ex_zh": "它们比医生还医生，有着人类大脑难以企及的学习与决策能力。",
  "ex_py": "Tāmen bǐ yīshēng hái yīshēng, yǒu zhe rénlèi dànǎo nányǐ qǐjí de xuéxí yǔ juécè nénglì.",
  "ex_vn": "Chúng còn “bác sĩ” hơn cả bác sĩ, có năng lực học hỏi và ra quyết định mà bộ óc con người khó lòng sánh kịp."
 },
 {
  "zh": "愈发",
  "py": "yùfā",
  "pos": "Phó từ",
  "vn": "càng thêm, càng ngày càng (văn viết)",
  "hv": "dũ phát",
  "em": "📶",
  "explain": [
   "Sách giải thích: càng thêm, hơn nữa (越发、更加). Ví dụ: 愈发严重 (càng thêm nghiêm trọng), 情况愈发复杂 (tình hình càng thêm phức tạp).",
   "愈 là chữ văn viết của 越 (愈来愈 = 越来越). 愈发 = 越发 (đã học ở 顶石 Bài 2) nhưng trang trọng hơn. Đứng trước tính từ / động từ tâm lý, thường có điều kiện hay thời gian làm tiền đề (随着……, 经历了……). Xem thêm điểm ngữ pháp 8. (từ mở rộng *)"
  ],
  "usage": "愈发 + tính từ / động từ tâm lý (严重, 复杂, 强大, 坚定, 想念); (随着……) + 愈发…… (từ mở rộng *)",
  "collo": [
   "愈发严重",
   "愈发复杂",
   "愈发强大",
   "愈发明显"
  ],
  "exList": [
   {
    "zh": "随着科学技术的不断突破，沃森医生的“大脑”将愈发强大。",
    "vn": "Cùng với những đột phá không ngừng của khoa học kỹ thuật, “bộ não” của bác sĩ Watson sẽ ngày càng mạnh hơn.",
    "py": "Suízhe kēxué jìshù de búduàn tūpò, Wòsēn yīshēng de “dànǎo” jiāng yùfā qiángdà."
   },
   {
    "zh": "雨季到了，城市里的内涝问题愈发严重。",
    "vn": "Mùa mưa đến, tình trạng ngập úng trong thành phố càng thêm nghiêm trọng.",
    "py": "Yǔjì dào le, chéngshì lǐ de nèilào wèntí yùfā yánzhòng."
   },
   {
    "zh": "两国的贸易关系愈发紧密，人员往来也越来越多。",
    "vn": "Quan hệ thương mại giữa hai nước càng thêm khăng khít, giao lưu đi lại cũng ngày càng nhiều.",
    "py": "Liǎng guó de màoyì guānxi yùfā jǐnmì, rényuán wǎnglái yě yuèláiyuè duō."
   }
  ],
  "colloFull": [
   {
    "zh": "愈发严重",
    "vn": "càng thêm nghiêm trọng",
    "py": "Yùfā yánzhòng"
   },
   {
    "zh": "愈发复杂",
    "vn": "càng thêm phức tạp",
    "py": "Yùfā fùzá"
   },
   {
    "zh": "愈发强大",
    "vn": "ngày càng mạnh",
    "py": "Yùfā qiángdà"
   },
   {
    "zh": "愈发明显",
    "vn": "càng rõ rệt",
    "py": "Yùfā míngxiǎn"
   },
   {
    "zh": "愈发紧密",
    "vn": "càng khăng khít",
    "py": "Yùfā jǐnmì"
   }
  ],
  "patterns": [
   {
    "s": "随着 + N 的 + 变化，A + 愈发 + adj",
    "m": "Theo đà …, A càng thêm …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thế hệ trẻ càng ngày càng phụ thuộc vào điện thoại.",
    "answer": "年轻一代对手机愈发依赖了。",
    "note": "愈发 + động từ tâm lý 依赖.",
    "pair": "愈发依赖",
    "answerPy": "Niánqīng yí dài duì shǒujī yùfā yīlài le."
   },
   {
    "promptLang": "vi",
    "prompt": "Sau khi bị phê bình, nó không những không sửa mà ngược lại càng thêm bướng bỉnh.",
    "answer": "被批评以后，他非但没有改，反而愈发固执了。",
    "note": "Ôn 非但不 / 没有……反而…… (顶石 Bài 10).",
    "pair": "非但……反而 · 愈发",
    "answerPy": "Bèi pīpíng yǐhòu, tā fēi dàn méiyǒu gǎi, fǎn'ér yùfā gùzhí le."
   }
  ],
  "n": 42,
  "lesson": 1,
  "ex_zh": "随着科学技术的不断突破，沃森医生的“大脑”将愈发强大。",
  "ex_py": "Suízhe kēxué jìshù de búduàn tūpò, Wòsēn yīshēng de “dànǎo” jiāng yùfā qiángdà.",
  "ex_vn": "Cùng với những đột phá không ngừng của khoa học kỹ thuật, “bộ não” của bác sĩ Watson sẽ ngày càng mạnh hơn."
 },
 {
  "zh": "但愿",
  "py": "dànyuàn",
  "pos": "Động từ",
  "vn": "chỉ mong, mong sao, cầu cho",
  "hv": "đãn nguyện",
  "em": "🙏",
  "explain": [
   "Sách giải thích: chỉ mong, chỉ ước (只希望，只愿). 但 ở đây nghĩa cổ là “chỉ” (只), không phải “nhưng”.",
   "Đứng đầu câu, sau là cả một mệnh đề nêu điều mong muốn (thường là điều không chắc xảy ra hoặc lo xảy ra điều ngược lại): 但愿明天不下雨. Thơ Tô Thức nổi tiếng: 但愿人长久，千里共婵娟 (chỉ mong người mãi bên nhau, nghìn dặm cùng chung một vầng trăng). Tiếng Việt: “mong sao”, “cầu cho”, “mong là”."
  ],
  "usage": "但愿 + mệnh đề; 但愿如此 (mong là như vậy); 但愿这只是…… (mong rằng đó chỉ là…).",
  "collo": [
   "但愿如此",
   "但愿一切顺利",
   "但愿这只是",
   "但愿人长久"
  ],
  "exList": [
   {
    "zh": "但愿这只是“杞人忧天”，毕竟最先进的技术是由人类发明并造福于人类的。",
    "vn": "Mong rằng đó chỉ là “lo bò trắng răng”, bởi suy cho cùng công nghệ tiên tiến nhất vẫn do con người phát minh và để mang lại phúc lợi cho con người.",
    "py": "Dànyuàn zhè zhǐshì “qǐrén-yōutiān”, bìjìng zuì xiānjìn de jìshù shì yóu rénlèi fāmíng bìng zàofú yú rénlèi de."
   },
   {
    "zh": "明天就要考试了，但愿不会考我没复习到的内容。",
    "vn": "Mai thi rồi, mong sao đừng ra phần mình chưa ôn.",
    "py": "Míngtiān jiù yào kǎoshì le, dànyuàn bú huì kǎo wǒ méi fùxí dào de nèiróng."
   },
   {
    "zh": "“听说下周股票会涨。”“但愿如此吧。”",
    "vn": "“Nghe nói tuần sau cổ phiếu sẽ lên.” “Mong là vậy.”",
    "py": "“Tīngshuō xià zhōu gǔpiào huì zhǎng.” “Dànyuàn rúcǐ ba.”"
   }
  ],
  "colloFull": [
   {
    "zh": "但愿如此",
    "vn": "mong là như vậy",
    "py": "Dànyuàn rúcǐ"
   },
   {
    "zh": "但愿一切顺利",
    "vn": "mong mọi việc suôn sẻ",
    "py": "Dànyuàn yíqiè shùnlì"
   },
   {
    "zh": "但愿这只是误会",
    "vn": "mong đó chỉ là hiểu lầm",
    "py": "Dànyuàn zhè zhǐshì wùhuì"
   },
   {
    "zh": "但愿人长久",
    "vn": "chỉ mong người mãi bên nhau",
    "py": "Dànyuàn rén chángjiǔ"
   },
   {
    "zh": "但愿他平安",
    "vn": "cầu cho anh ấy bình an",
    "py": "Dànyuàn tā píng'ān"
   }
  ],
  "patterns": [
   {
    "s": "但愿 + mệnh đề (điều mong muốn)",
    "m": "Mong sao …"
   },
   {
    "s": "但愿如此",
    "m": "Đáp ngắn: mong là vậy"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mong rằng đây chỉ là một sự hiểu lầm, nếu không thì phiền to.",
    "answer": "但愿这只是一场误会，不然就麻烦了。",
    "note": "但愿这只是…… — khung câu cuối bài khoá.",
    "pair": "但愿这只是",
    "answerPy": "Dànyuàn zhè zhǐshì yì chǎng wùhuì, bùrán jiù máfan le."
   },
   {
    "promptLang": "vi",
    "prompt": "Mong sao đợt thi này sẽ thuận lợi, dù sao thì em ấy đã ôn suốt nửa năm.",
    "answer": "但愿这次考试一切顺利，毕竟他已经复习了半年。",
    "note": "但愿 + 毕竟 — y như câu kết bài khoá.",
    "pair": "但愿 · 毕竟",
    "answerPy": "Dànyuàn zhè cì kǎoshì yíqiè shùnlì, bìjìng tā yǐjīng fùxí le bàn nián."
   }
  ],
  "n": 43,
  "lesson": 1,
  "ex_zh": "但愿这只是“杞人忧天”，毕竟最先进的技术是由人类发明并造福于人类的。",
  "ex_py": "Dànyuàn zhè zhǐshì “qǐrén-yōutiān”, bìjìng zuì xiānjìn de jìshù shì yóu rénlèi fāmíng bìng zàofú yú rénlèi de.",
  "ex_vn": "Mong rằng đó chỉ là “lo bò trắng răng”, bởi suy cho cùng công nghệ tiên tiến nhất vẫn do con người phát minh và để mang lại phúc lợi cho con người."
 },
 {
  "zh": "造福",
  "py": "zàofú",
  "pos": "Động từ",
  "vn": "mang lại phúc lợi, đem lại lợi ích (cho con cháu, nhân dân)",
  "hv": "tạo phúc",
  "em": "🌱",
  "explain": [
   "Sách giải thích: tạo ra hạnh phúc (cho con cháu hoặc nhân dân) (（为子孙或人民）创造幸福).",
   "Tân ngữ là người được hưởng lợi, thường là tập thể lớn: 人类, 人民, 社会, 子孙后代, 百姓, 患者. Văn viết trang trọng; có thể thêm 于: 造福于人类. Tiếng Việt: “mang lại lợi ích / phúc lợi cho…”, “tạo phúc cho…”. Xem thêm điểm ngữ pháp 9."
  ],
  "usage": "造福 + 人类 / 人民 / 社会 / 子孙后代 / 一方; 造福于 + N.",
  "collo": [
   "造福人类",
   "造福人民",
   "造福子孙后代",
   "造福一方"
  ],
  "exList": [
   {
    "zh": "毕竟最先进的技术是由人类发明并造福于人类的。",
    "vn": "Suy cho cùng, công nghệ tiên tiến nhất vẫn do con người phát minh và để mang lại phúc lợi cho con người.",
    "py": "Bìjìng zuì xiānjìn de jìshù shì yóu rénlèi fāmíng bìng zàofú yú rénlèi de."
   },
   {
    "zh": "这座新桥建成以后，将造福两岸几十万居民。",
    "vn": "Cây cầu mới này xây xong sẽ mang lại lợi ích cho mấy chục vạn cư dân hai bờ.",
    "py": "Zhè zuò xīn qiáo jiànchéng yǐhòu, jiāng zàofú liǎng àn jǐ shíwàn jūmín."
   },
   {
    "zh": "他一辈子致力于研究新品种水稻，造福了无数农民。",
    "vn": "Cả đời ông dốc sức nghiên cứu giống lúa mới, đem lại lợi ích cho vô số nông dân. (Ôn 致力于 — 顶石 Bài 5)",
    "py": "Tā yíbèizi zhìlì yú yánjiū xīn pǐnzhǒng shuǐdào, zàofú le wúshù nóngmín."
   }
  ],
  "colloFull": [
   {
    "zh": "造福人类",
    "vn": "mang lại phúc lợi cho nhân loại",
    "py": "Zàofú rénlèi"
   },
   {
    "zh": "造福人民",
    "vn": "tạo phúc cho nhân dân",
    "py": "Zàofú rénmín"
   },
   {
    "zh": "造福子孙后代",
    "vn": "đem lại lợi ích cho con cháu mai sau",
    "py": "Zàofú zǐsūn hòudài"
   },
   {
    "zh": "造福一方",
    "vn": "làm lợi cho cả một vùng",
    "py": "Zàofú yìfāng"
   },
   {
    "zh": "造福社会",
    "vn": "làm lợi cho xã hội",
    "py": "Zàofú shèhuì"
   }
  ],
  "patterns": [
   {
    "s": "A + 造福（于）+ 人类 / 人民",
    "m": "A mang lại lợi ích cho …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Khoa học công nghệ chỉ khi mang lại lợi ích cho con người thì mới thật sự có giá trị.",
    "answer": "科学技术只有造福人类，才真正有价值。",
    "note": "只有……才…… + 造福人类.",
    "pair": "造福人类",
    "answerPy": "Kēxué jìshù zhǐyǒu zàofú rénlèi, cái zhēnzhèng yǒu jiàzhí."
   },
   {
    "promptLang": "vi",
    "prompt": "Ông ấy cả đời xây trường, mở đường, có thể nói là đã làm lợi cho cả một vùng.",
    "answer": "他一辈子修学校、建公路，可谓是造福一方。",
    "note": "Ôn 可谓是 (顶石 Bài 3).",
    "pair": "可谓是 · 造福一方",
    "answerPy": "Tā yíbèizi xiū xuéxiào, jiàn gōnglù, kěwèi shì zàofú yìfāng."
   }
  ],
  "n": 44,
  "lesson": 1,
  "ex_zh": "毕竟最先进的技术是由人类发明并造福于人类的。",
  "ex_py": "Bìjìng zuì xiānjìn de jìshù shì yóu rénlèi fāmíng bìng zàofú yú rénlèi de.",
  "ex_vn": "Suy cho cùng, công nghệ tiên tiến nhất vẫn do con người phát minh và để mang lại phúc lợi cho con người."
 }
];

// ══════════════════════════════════════════
// BÀI KHOÁ — bài báo (tin – ký sự), mỗi đoạn / câu một dòng sp:0
// ══════════════════════════════════════════
var dialogData = [
 {
  "scene": "课文2 · 机器人医生，简直神了！ · Nguồn: 胡春艳, 《中国青年报》2017年2月10日第6版",
  "preQuiz": [
   {
    "q": "机器人医生沃森在中国做了什么？",
    "opts": [
     "第一次亮相，并为20多位患者做了义诊",
     "做了一次大型手术",
     "在中国开了一家医院"
    ],
    "ans": 0
   },
   {
    "q": "沃森在日本做了一件什么事？",
    "opts": [
     "为一名晚期患者做了手术",
     "只花了10分钟就确诊了一例罕见白血病",
     "培训了一批日本医生"
    ],
    "ans": 1
   },
   {
    "q": "沃森这次在中国“出诊”，扮演什么角色？",
    "opts": [
     "代替人类医生独立看病",
     "做5位资深主任医生的得力助手",
     "只负责翻译病历"
    ],
    "ans": 1
   },
   {
    "q": "对现场的人类医生来说，这次经历怎么样？",
    "opts": [
     "很平常，每天都有",
     "是从医生涯中破天荒的经历",
     "让他们很不满意"
    ],
    "ans": 1
   },
   {
    "q": "沃森“思考”了多长时间就开出了诊疗方案分析单？",
    "opts": [
     "不到10秒钟",
     "10分钟",
     "两个小时"
    ],
    "ans": 0
   },
   {
    "q": "在那10秒里，沃森没有做下面哪件事？",
    "opts": [
     "翻阅了300多份权威医学杂志",
     "把部分诊疗方案翻译成了中文",
     "给患者做了检查"
    ],
    "ans": 2
   },
   {
    "q": "吴尘轩对沃森的方案是什么态度？",
    "opts": [
     "完全反对",
     "跟自己的判断完全一致，十分赞许",
     "觉得需要再研究"
    ],
    "ans": 1
   },
   {
    "q": "吴尘轩和沃森做判断的依据有什么不同？",
    "opts": [
     "一个靠多年临床经验，一个靠全球病例的大数据分析",
     "两个都靠教科书",
     "一个靠化验，一个靠问诊"
    ],
    "ans": 0
   },
   {
    "q": "沃森的分析单中，橙色和红色分别代表什么？",
    "opts": [
     "推荐使用和必须使用",
     "谨慎使用和不推荐使用",
     "便宜和昂贵"
    ],
    "ans": 1
   },
   {
    "q": "短短两个小时，有多少位患者获得了诊疗方案？",
    "opts": [
     "5位",
     "20多位",
     "200多位"
    ],
    "ans": 1
   },
   {
    "q": "沃森是由谁打造出来的？",
    "opts": [
     "中国的几家医院",
     "IBM公司与美国一家权威癌症中心",
     "日本的科学家"
    ],
    "ans": 1
   },
   {
    "q": "文章说沃森在哪方面让人类医生“望尘莫及”？",
    "opts": [
     "超强的记忆力和超快的反应速度",
     "对病人的关心和体贴",
     "做手术的技术"
    ],
    "ans": 0
   },
   {
    "q": "作者对“人类医生会被取而代之”的担心是什么看法？",
    "opts": [
     "认为这种担心很有道理",
     "但愿只是杞人忧天，因为技术由人类发明并造福人类",
     "认为机器人很快会取代所有医生"
    ],
    "ans": 1
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "近日，机器人医生沃森第一次在中国患者面前亮相，并为20多位患者做了义诊。",
    "vn": "Mới đây, “bác sĩ robot” Watson lần đầu tiên ra mắt trước bệnh nhân Trung Quốc, đồng thời khám bệnh miễn phí cho hơn 20 bệnh nhân.",
    "py": "Jìnrì, jīqìrén yīshēng Wòsēn dì-yī cì zài Zhōngguó huànzhě miànqián liàngxiàng, bìng wèi 20 duō wèi huànzhě zuò le yìzhěn."
   },
   {
    "sp": 0,
    "zh": "沃森医生出生于2015年，年仅2岁。是拥有更强大脑的癌症专家，在印度，它为一名已经无药可救的癌症晚期患者找到了诊疗方案；在日本，它只花了10分钟就确诊了一例罕见白血病……其诊疗的速度与精准让一众医学权威甚为惊叹！",
    "vn": "Bác sĩ Watson “chào đời” năm 2015, mới vỏn vẹn 2 tuổi, nhưng là một chuyên gia ung thư sở hữu bộ óc mạnh hơn người. Ở Ấn Độ, nó đã tìm ra phác đồ điều trị cho một bệnh nhân ung thư giai đoạn cuối tưởng như đã hết thuốc chữa; ở Nhật Bản, nó chỉ mất 10 phút đã chẩn đoán xác định một ca bệnh bạch cầu hiếm gặp… Tốc độ và độ chính xác trong chẩn đoán, điều trị của nó khiến hàng loạt chuyên gia đầu ngành y học vô cùng kinh ngạc, thán phục!",
    "py": "Wòsēn yīshēng chūshēng yú 2015 nián, nián jǐn 2 suì. Shì yōngyǒu gèng qiáng dànǎo de áizhèng zhuānjiā, zài Yìndù, tā wèi yì míng yǐjīng wúyào-kějiù de áizhèng wǎnqī huànzhě zhǎodào le zhěnliáo fāng'àn; zài Rìběn, tā zhǐ huā le 10 fēnzhōng jiù quèzhěn le yí lì hǎnjiàn báixuèbìng…… qí zhěnliáo de sùdù yǔ jīngzhǔn ràng yízhòng yīxué quánwēi shènwéi jīngtàn!"
   },
   {
    "sp": 0,
    "zh": "这是机器人医生沃森第一次在中国“出诊”，它作为现场5位资深人类主任医生的得力助手，全程参与了诊疗。",
    "vn": "Đây là lần đầu tiên bác sĩ robot Watson “đi khám bệnh” ở Trung Quốc. Với vai trò trợ thủ đắc lực của 5 bác sĩ trưởng khoa là người thật, giàu kinh nghiệm có mặt tại chỗ, nó tham gia vào toàn bộ quá trình khám và điều trị.",
    "py": "Zhè shì jīqìrén yīshēng Wòsēn dì-yī cì zài Zhōngguó “chūzhěn”, tā zuòwéi xiànchǎng 5 wèi zīshēn rénlèi zhǔrèn yīshēng de délì zhùshǒu, quánchéng cānyù le zhěnliáo."
   },
   {
    "sp": 0,
    "zh": "这些人类医生分别来自肿瘤科、普外科、心胸外科等科室。这在他们的从医生涯中是破天荒的经历。",
    "vn": "Các bác sĩ này lần lượt đến từ khoa Ung bướu, khoa Ngoại tổng quát, khoa Ngoại tim – lồng ngực… Đây là trải nghiệm lần đầu tiên có trong suốt cuộc đời làm nghề y của họ.",
    "py": "Zhèxiē rénlèi yīshēng fēnbié láizì zhǒngliúkē, pǔwàikē, xīnxiōng wàikē děng kēshì. Zhè zài tāmen de cóngyī shēngyá zhōng shì pòtiānhuāng de jīnglì."
   },
   {
    "sp": 0,
    "zh": "一位胃癌局部晚期患者坐到肿瘤科主任吴尘轩面前，递上自己的各种检查单据。",
    "vn": "Một bệnh nhân ung thư dạ dày giai đoạn muộn tại chỗ (khu trú) ngồi xuống trước mặt bác sĩ Ngô Trần Hiên, trưởng khoa Ung bướu, đưa ra đủ loại phiếu xét nghiệm của mình.",
    "py": "Yí wèi wèi'ái júbù wǎnqī huànzhě zuò dào zhǒngliúkē zhǔrèn Wú Chénxuān miànqián, dìshang zìjǐ de gèzhǒng jiǎnchá dānjù."
   },
   {
    "sp": 0,
    "zh": "有着多年肿瘤临床经验的吴尘轩一边思考，一边把病理数据“讲述”给电脑里的助手沃森，沃森医生“思考”了不到10秒钟，在电脑屏幕上开出了一张详细的西医诊疗方案分析单。",
    "vn": "Bác sĩ Ngô Trần Hiên, người có nhiều năm kinh nghiệm lâm sàng về ung bướu, vừa suy nghĩ vừa “kể” số liệu bệnh lý cho trợ lý Watson trong máy tính. Bác sĩ Watson “suy nghĩ” chưa đầy 10 giây đã đưa ra trên màn hình một bản phân tích phác đồ điều trị Tây y chi tiết.",
    "py": "Yǒu zhe duō nián zhǒngliú línchuáng jīngyàn de Wú Chénxuān yìbiān sīkǎo, yìbiān bǎ bìnglǐ shùjù “jiǎngshù” gěi diànnǎo lǐ de zhùshǒu Wòsēn, Wòsēn yīshēng “sīkǎo” le bu dào 10 miǎozhōng, zài diànnǎo píngmù shàng kāichū le yì zhāng xiángxì de xīyī zhěnliáo fāng'àn fēnxīdān."
   },
   {
    "sp": 0,
    "zh": "在这不可思议的10秒里，沃森都干了些什么呢？",
    "vn": "Trong 10 giây khó tin ấy, Watson đã làm những gì?",
    "py": "Zài zhè bùkě-sīyì de 10 miǎo lǐ, Wòsēn dōu gàn le xiē shénme ne?"
   },
   {
    "sp": 0,
    "zh": "在患者看不见的网络时空里，它跑了趟美国，在庞大的数据库里翻阅了超过300份全球最权威的医学杂志、200余种教科书，以及1500多万页资料中的关键信息。",
    "vn": "Trong không gian – thời gian mạng mà bệnh nhân không nhìn thấy, nó đã “chạy một chuyến” sang Mỹ, lục tìm trong kho dữ liệu khổng lồ những thông tin then chốt từ hơn 300 tạp chí y học uy tín nhất thế giới, hơn 200 đầu sách giáo khoa và hơn 15 triệu trang tài liệu.",
    "py": "Zài huànzhě kàn bujiàn de wǎngluò shíkōng lǐ, tā pǎo le tàng Měiguó, zài pángdà de shùjùkù lǐ fānyuè le chāoguò 300 fèn quánqiú zuì quánwēi de yīxué zázhì, 200 yú zhǒng jiàokēshū, yǐjí 1500 duō wàn yè zīliào zhōng de guānjiàn xìnxī."
   },
   {
    "sp": 0,
    "zh": "在返回中国这位患者身边之前，它又顺便把自己的诊疗方案部分内容翻译成了中文。",
    "vn": "Trước khi quay về bên bệnh nhân Trung Quốc này, nó còn tiện tay dịch luôn một phần nội dung phác đồ điều trị của mình sang tiếng Trung.",
    "py": "Zài fǎnhuí Zhōngguó zhè wèi huànzhě shēnbiān zhīqián, tā yòu shùnbiàn bǎ zìjǐ de zhěnliáo fāng'àn bùfen nèiróng fānyì chéng le Zhōngwén."
   },
   {
    "sp": 0,
    "zh": "“通过化疗将肿瘤缩小后再进行手术。”吴尘轩赞许地点了点头，指着电脑屏幕上的分析单上闪烁着绿色的条目说，“这是沃森提供给医生参考的最佳诊疗方案，跟我的判断完全一致。”这真是“英雄所见略同”！",
    "vn": "“Dùng hoá trị làm khối u nhỏ lại rồi mới phẫu thuật.” Bác sĩ Ngô Trần Hiên gật gù tán thưởng, chỉ vào mục đang nhấp nháy màu xanh lá trên bản phân tích hiển thị trên màn hình và nói: “Đây là phác đồ điều trị tốt nhất mà Watson đưa ra để bác sĩ tham khảo, hoàn toàn trùng với nhận định của tôi.” Đúng là “tư tưởng lớn gặp nhau”!",
    "py": "“Tōngguò huàliáo jiāng zhǒngliú suōxiǎo hòu zài jìnxíng shǒushù.” Wú Chénxuān zànxǔ de diǎn le diǎn tóu, zhǐ zhe diànnǎo píngmù shàng de fēnxīdān shàng shǎnshuò zhe lǜsè de tiáomù shuō, “zhè shì Wòsēn tígōng gěi yīshēng cānkǎo de zuìjiā zhěnliáo fāng'àn, gēn wǒ de pànduàn wánquán yízhì.” Zhè zhēnshì “yīngxióng suǒjiàn lüètóng”!"
   },
   {
    "sp": 0,
    "zh": "神奇的是，吴尘轩依据的是自己多年临床诊断的经验，而沃森依据的是目前全球范围内对相关病例的大数据分析。",
    "vn": "Điều kỳ diệu là: bác sĩ Ngô Trần Hiên dựa vào kinh nghiệm chẩn đoán lâm sàng nhiều năm của bản thân, còn Watson lại dựa vào phân tích dữ liệu lớn về các ca bệnh liên quan trên phạm vi toàn cầu hiện nay.",
    "py": "Shénqí de shì, Wú Chénxuān yījù de shì zìjǐ duō nián línchuáng zhěnduàn de jīngyàn, ér Wòsēn yījù de shì mùqián quánqiú fànwéi nèi duì xiāngguān bìnglì de dàshùjù fēnxī."
   },
   {
    "sp": 0,
    "zh": "与此同时，沃森还列出了详细的用药、治疗建议、参考文献全文等。",
    "vn": "Cùng lúc đó, Watson còn liệt kê chi tiết cách dùng thuốc, đề xuất điều trị, toàn văn các tài liệu tham khảo…",
    "py": "Yǔ cǐ tóngshí, Wòsēn hái lièchū le xiángxì de yòngyào, zhìliáo jiànyì, cānkǎo wénxiàn quánwén děng."
   },
   {
    "sp": 0,
    "zh": "也就是说，针对这个患者的具体情况，如何服药，效果怎样，风险多高，沃森都已经进行了精准评估。",
    "vn": "Nói cách khác, căn cứ vào tình trạng cụ thể của bệnh nhân này — uống thuốc thế nào, hiệu quả ra sao, rủi ro cao đến đâu — Watson đều đã đánh giá chính xác.",
    "py": "Yě jiùshì shuō, zhēnduì zhège huànzhě de jùtǐ qíngkuàng, rúhé fúyào, xiàoguǒ zěnyàng, fēngxiǎn duō gāo, Wòsēn dōu yǐjīng jìnxíng le jīngzhǔn pínggū."
   },
   {
    "sp": 0,
    "zh": "短短两个小时，在沃森医生的神助力下，20多位患有胃癌、肺癌、直肠癌、结肠癌、乳腺癌和宫颈癌的患者获得了诊疗方案。",
    "vn": "Chỉ vỏn vẹn hai tiếng đồng hồ, nhờ “cú hỗ trợ thần sầu” của bác sĩ Watson, hơn 20 bệnh nhân mắc ung thư dạ dày, ung thư phổi, ung thư trực tràng, ung thư đại tràng, ung thư vú và ung thư cổ tử cung đã có được phác đồ điều trị.",
    "py": "Duǎnduǎn liǎng ge xiǎoshí, zài Wòsēn yīshēng de shénzhùlì xià, 20 duō wèi huànyǒu wèi'ái, fèi'ái, zhícháng'ái, jiécháng'ái, rǔxiàn'ái hé gōngjǐng'ái de huànzhě huòdé le zhěnliáo fāng'àn."
   },
   {
    "sp": 0,
    "zh": "与人类医生相比，沃森的反应之快令人惊叹，“大大提高了诊疗效率。”吴尘轩说，沃森的分析单中还同时标示出了橙色和红色的部分，分别代表谨慎使用和不推荐使用，“甚至能比人类医生考虑得更全面更细致，把风险降到了最低。”",
    "vn": "So với bác sĩ là con người, tốc độ phản ứng của Watson nhanh đến mức khiến người ta phải trầm trồ. “Hiệu suất khám chữa bệnh được nâng lên rất nhiều.” Bác sĩ Ngô Trần Hiên cho biết, trong bản phân tích của Watson còn đồng thời đánh dấu những phần màu cam và màu đỏ, lần lượt có nghĩa là “dùng thận trọng” và “không khuyến nghị dùng”, “thậm chí còn cân nhắc toàn diện hơn, tỉ mỉ hơn cả bác sĩ là con người, hạ rủi ro xuống mức thấp nhất.”",
    "py": "Yǔ rénlèi yīshēng xiāngbǐ, Wòsēn de fǎnyìng zhī kuài lìng rén jīngtàn, “dàdà tígāo le zhěnliáo xiàolǜ.” Wú Chénxuān shuō, Wòsēn de fēnxīdān zhōng hái tóngshí biāoshì chū le chéngsè hé hóngsè de bùfen, fēnbié dàibiǎo jǐnshèn shǐyòng hé bù tuījiàn shǐyòng, “shènzhì néng bǐ rénlèi yīshēng kǎolǜ de gèng quánmiàn gèng xìzhì, bǎ fēngxiǎn jiàng dào le zuì dī.”"
   },
   {
    "sp": 0,
    "zh": "事实上，这个没有生命却有着“最强大脑”的人工智能医生，是由IBM公司开发，并与美国癌症治疗领域的权威医院——纪念斯隆-凯特琳癌症中心共同倾力打造出来的，目前，在美国已通过执业医师资格评定考试，是目前国际上癌症治疗领域最先进的机器人。",
    "vn": "Thực ra, vị bác sĩ trí tuệ nhân tạo không có sự sống nhưng lại sở hữu “bộ não siêu phàm” này là do công ty IBM phát triển, cùng với bệnh viện hàng đầu trong lĩnh vực điều trị ung thư của Mỹ — Trung tâm Ung thư Memorial Sloan-Kettering — dốc toàn lực tạo dựng nên. Hiện nó đã vượt qua kỳ thi đánh giá cấp chứng chỉ hành nghề bác sĩ ở Mỹ, và là robot tiên tiến nhất thế giới hiện nay trong lĩnh vực điều trị ung thư.",
    "py": "Shìshí shang, zhège méiyǒu shēngmìng què yǒu zhe “Zuìqiáng Dànǎo” de réngōng zhìnéng yīshēng, shì yóu IBM gōngsī kāifā, bìng yǔ Měiguó áizhèng zhìliáo lǐngyù de quánwēi yīyuàn — Jìniàn Sīlóng-Kǎitèlín Áizhèng Zhōngxīn gòngtóng qīnglì dǎzào chūlai de, mùqián, zài Měiguó yǐ tōngguò zhíyè yīshī zīgé píngdìng kǎoshì, shì mùqián guójì shàng áizhèng zhìliáo lǐngyù zuì xiānjìn de jīqìrén."
   },
   {
    "sp": 0,
    "zh": "它们比医生还医生，有着人类大脑难以企及的学习与决策能力，其超强的记忆力和超快的反应速度，对于任何一个人类医生来说，几乎都是望尘莫及的。",
    "vn": "Chúng còn “bác sĩ” hơn cả bác sĩ, có năng lực học hỏi và ra quyết định mà bộ óc con người khó lòng sánh kịp; trí nhớ siêu phàm và tốc độ phản ứng siêu nhanh của chúng thì gần như bác sĩ là con người nào cũng chỉ có thể đứng nhìn theo mà không đuổi kịp.",
    "py": "Tāmen bǐ yīshēng hái yīshēng, yǒu zhe rénlèi dànǎo nányǐ qǐjí de xuéxí yǔ juécè nénglì, qí chāoqiáng de jìyìlì hé chāokuài de fǎnyìng sùdù, duìyú rènhé yí ge rénlèi yīshēng láishuō, jīhū dōu shì wàngchén-mòjí de."
   },
   {
    "sp": 0,
    "zh": "随着科学技术的不断突破，沃森医生的“大脑”将愈发强大，有人担心人类医生最终会被他取而代之。但愿这只是“杞人忧天”，毕竟最先进的技术是由人类发明并造福于人类的。",
    "vn": "Cùng với những đột phá không ngừng của khoa học kỹ thuật, “bộ não” của bác sĩ Watson sẽ ngày càng mạnh hơn; có người lo rằng bác sĩ là con người rốt cuộc sẽ bị nó thay thế. Mong rằng đó chỉ là “lo bò trắng răng”, bởi suy cho cùng, công nghệ tiên tiến nhất vẫn do con người phát minh ra và để mang lại phúc lợi cho con người.",
    "py": "Suízhe kēxué jìshù de búduàn tūpò, Wòsēn yīshēng de “dànǎo” jiāng yùfā qiángdà, yǒurén dānxīn rénlèi yīshēng zuìzhōng huì bèi tā qǔ'érdàizhī. Dànyuàn zhè zhǐshì “qǐrén-yōutiān”, bìjìng zuì xiānjìn de jìshù shì yóu rénlèi fāmíng bìng zàofú yú rénlèi de."
   }
  ]
 }
];

// ══════════════════════════════════════════
// PHÂN BIỆT TỪ GẦN NGHĨA — sách không có 词语辨析: 3 cặp rút từ bài và từ phương án nhiễu của 趁热打铁 二 (精准 — 准确, 谨慎 — 严谨, 打造 — 创造)
// ══════════════════════════════════════════
var synonymData = [
 {
  "pair": "精准 — 准确",
  "same": "Đều là tính từ nghĩa “chính xác, đúng với thực tế / yêu cầu”; đều đi được với 判断, 定位: 精准判断 / 准确判断.",
  "sameEx": {
   "zh": "医生对病情的判断非常精准 / 准确。",
   "vn": "Nhận định của bác sĩ về bệnh tình rất chính xác."
  },
  "items": [
   {
    "word": "精准",
    "points": [
     "Mức độ CAO hơn: chính xác đến từng chi tiết nhỏ (非常准确；精确).",
     "Hay dùng trong ngôn ngữ công nghệ, y khoa, chính sách mới: 精准定位, 精准医疗, 精准推荐, 精准扶贫.",
     "Có thể dùng như danh từ: 速度与精准."
    ],
    "ex": [
     {
      "zh": "这款导航软件能把位置精准到一米以内。",
      "vn": "Phần mềm dẫn đường này định vị chính xác tới dưới một mét."
     },
     {
      "zh": "商家利用大数据向顾客精准推送广告。",
      "vn": "Nhà bán hàng dùng dữ liệu lớn để đẩy quảng cáo trúng đích tới khách."
     }
    ]
   },
   {
    "word": "准确",
    "points": [
     "Nghĩa chung: đúng, không sai (发音准确, 答案准确, 时间准确).",
     "Dùng trong mọi ngữ cảnh, khẩu ngữ lẫn văn viết.",
     "Hay đi với 发音, 翻译, 表达, 数字 — những thứ chỉ cần “đúng”, không cần “tinh vi”."
    ],
    "ex": [
     {
      "zh": "他的汉语发音很准确，听不出是外国人。",
      "vn": "Phát âm tiếng Trung của anh ấy rất chuẩn, nghe không ra là người nước ngoài."
     },
     {
      "zh": "请把你的意思表达得准确一点儿。",
      "vn": "Hãy diễn đạt ý của bạn chính xác hơn một chút."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "他的翻译很＿＿，一个错误也没有。",
    "options": [
     "精准",
     "准确"
    ],
    "answer": 1,
    "why": "Bản dịch chỉ cần “đúng, không sai” — kết hợp quen thuộc 翻译准确."
   },
   {
    "sentence": "这枚导弹可以＿＿命中几千公里外的目标。",
    "options": [
     "精准",
     "准确"
    ],
    "answer": 0,
    "both": true,
    "why": "Nhấn độ chính xác cực cao của công nghệ → 精准 hay hơn (准确命中 vẫn chấp nhận được)."
   },
   {
    "sentence": "这个孩子的发音不太＿＿，“四”和“十”分不清。",
    "options": [
     "精准",
     "准确"
    ],
    "answer": 1,
    "why": "发音准确 — kết hợp cố định; 精准 không đi với 发音."
   },
   {
    "sentence": "利用大数据，政府可以对贫困家庭进行＿＿帮扶。",
    "options": [
     "精准",
     "准确"
    ],
    "answer": 0,
    "why": "Ngôn ngữ chính sách mới: 精准帮扶 / 精准扶贫 (hỗ trợ đúng đối tượng)."
   }
  ]
 },
 {
  "pair": "谨慎 — 严谨",
  "same": "Đều có chữ 谨 (cẩn), đều chỉ thái độ cẩn thận, không cẩu thả; đều là tính từ mang sắc thái tốt.",
  "sameEx": {
   "zh": "他做事一向谨慎 / 严谨，很少出错。",
   "vn": "Anh ấy làm việc xưa nay rất cẩn trọng, hiếm khi sai sót."
  },
  "items": [
   {
    "word": "谨慎",
    "points": [
     "Nhấn THẬN TRỌNG để tránh rủi ro, hậu quả xấu (慎 = dè dặt).",
     "Đi với lời nói, hành động, quyết định: 谨慎决断, 谨慎投资, 谨慎使用, 言行谨慎.",
     "Đối lập với 冲动, 轻率, 大意."
    ],
    "ex": [
     {
      "zh": "第一次见客户，说话要谨慎一些。",
      "vn": "Lần đầu gặp khách hàng, nói năng phải dè dặt một chút."
     },
     {
      "zh": "在网上填写个人信息时，一定要谨慎。",
      "vn": "Khi điền thông tin cá nhân trên mạng nhất định phải thận trọng."
     }
    ]
   },
   {
    "word": "严谨",
    "points": [
     "Nhấn CHẶT CHẼ, NGHIÊM CẨN, có logic, không có kẽ hở (严 = nghiêm).",
     "Đi với thái độ khoa học, văn phong, kết cấu, lập luận: 治学严谨, 结构严谨, 逻辑严谨, 严谨的态度.",
     "Ít dùng cho hành động có rủi ro (không nói *严谨投资)."
    ],
    "ex": [
     {
      "zh": "这篇论文结构严谨，论证有力。",
      "vn": "Bài luận văn này kết cấu chặt chẽ, lập luận đanh thép."
     },
     {
      "zh": "科学研究需要严谨的态度，不能有一点马虎。",
      "vn": "Nghiên cứu khoa học cần thái độ nghiêm cẩn, không được qua loa chút nào."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "王教授治学＿＿，学生的论文他一个字一个字地改。",
    "options": [
     "谨慎",
     "严谨"
    ],
    "answer": 1,
    "why": "治学严谨 — thái độ học thuật chặt chẽ, kết hợp cố định."
   },
   {
    "sentence": "股市风险很大，投资一定要＿＿。",
    "options": [
     "谨慎",
     "严谨"
    ],
    "answer": 0,
    "why": "Hành động có rủi ro → thận trọng → 谨慎."
   },
   {
    "sentence": "这份合同的条目写得很＿＿，找不出任何漏洞。",
    "options": [
     "谨慎",
     "严谨"
    ],
    "answer": 1,
    "why": "Văn bản không có kẽ hở → 严谨."
   },
   {
    "sentence": "这种药副作用大，孕妇要＿＿使用。",
    "options": [
     "谨慎",
     "严谨"
    ],
    "answer": 0,
    "why": "谨慎使用 — đúng như bài khoá (橙色代表谨慎使用)."
   }
  ]
 },
 {
  "pair": "打造 — 创造",
  "same": "Đều có nghĩa “làm ra cái mới”; sách giải thích 打造 = 创造或造就.",
  "sameEx": {
   "zh": "这家公司用十年时间打造 / 创造了一个世界知名的品牌。",
   "vn": "Công ty này mất mười năm tạo dựng nên một thương hiệu nổi tiếng thế giới."
  },
  "items": [
   {
    "word": "打造",
    "points": [
     "Nhấn quá trình ĐẦU TƯ, GIA CÔNG, XÂY DỰNG có chủ đích (như rèn sắt — nghĩa gốc).",
     "Tân ngữ: 品牌, 精品, 形象, 团队, 人才, 城市, 产品; hay đi với 重金 / 倾力 / 合力.",
     "Rất hay gặp trong báo chí, quảng cáo hiện đại."
    ],
    "ex": [
     {
      "zh": "这座城市正努力把自己打造成国际旅游中心。",
      "vn": "Thành phố này đang nỗ lực biến mình thành trung tâm du lịch quốc tế."
     },
     {
      "zh": "教练花了三年时间才打造出这支冠军球队。",
      "vn": "Huấn luyện viên mất ba năm mới xây dựng nên đội bóng vô địch này."
     }
    ]
   },
   {
    "word": "创造",
    "points": [
     "Nhấn cái MỚI chưa từng có, sáng tạo ra (从无到有).",
     "Tân ngữ: 奇迹, 纪录, 条件, 机会, 价值, 财富, 历史.",
     "Dùng được cho cả kết quả trừu tượng: 创造美好生活."
    ],
    "ex": [
     {
      "zh": "她在这次比赛中创造了新的世界纪录。",
      "vn": "Cô ấy lập kỷ lục thế giới mới trong cuộc thi lần này."
     },
     {
      "zh": "学校应该为学生创造更多实践的机会。",
      "vn": "Nhà trường nên tạo thêm nhiều cơ hội thực hành cho học sinh."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "中国女排在那届奥运会上＿＿了奇迹。",
    "options": [
     "打造",
     "创造"
    ],
    "answer": 1,
    "why": "创造 + 奇迹 / 纪录 — kết hợp cố định."
   },
   {
    "sentence": "公司准备投入巨资，＿＿一个高端手机品牌。",
    "options": [
     "打造",
     "创造"
    ],
    "answer": 0,
    "why": "Đầu tư lớn xây dựng thương hiệu → 打造品牌."
   },
   {
    "sentence": "政府要为年轻人＿＿更多就业机会。",
    "options": [
     "打造",
     "创造"
    ],
    "answer": 1,
    "why": "创造 + 机会 / 条件."
   },
   {
    "sentence": "这部电影由一流团队倾力＿＿，还没上映就很受关注。",
    "options": [
     "打造",
     "创造"
    ],
    "answer": 0,
    "why": "倾力打造 — 词语搭配 của sách."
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
   "zh": "临床",
   "hv": "lâm sàng",
   "vn": "lâm sàng",
   "note": "Trùng khít: 临床经验 = kinh nghiệm lâm sàng; 临床试验 = thử nghiệm lâm sàng."
  },
  {
   "zh": "局部",
   "hv": "cục bộ",
   "vn": "cục bộ",
   "note": "Trùng khít: 局部麻醉 = gây tê cục bộ."
  },
  {
   "zh": "得力",
   "hv": "đắc lực",
   "vn": "đắc lực",
   "note": "Trùng khít: 得力助手 = trợ thủ đắc lực."
  },
  {
   "zh": "谨慎",
   "hv": "cẩn thận",
   "vn": "thận trọng, cẩn thận",
   "note": "Gần khít, nhưng tiếng Trung trang trọng hơn; việc vặt hằng ngày dùng 小心."
  },
  {
   "zh": "罕见",
   "hv": "hãn kiến",
   "vn": "hiếm thấy",
   "note": "“Hãn” như trong “hãn hữu” (hiếm có)."
  },
  {
   "zh": "庞大",
   "hv": "bàng đại",
   "vn": "đồ sộ, khổng lồ",
   "note": "“Bàng đại” có trong tiếng Việt nhưng ít dùng; thường dịch “đồ sộ, khổng lồ”."
  },
  {
   "zh": "惊叹",
   "hv": "kinh thán",
   "vn": "kinh ngạc thán phục",
   "note": "Ghép “kinh (ngạc)” + “(cảm) thán” là ra nghĩa."
  },
  {
   "zh": "病理",
   "hv": "bệnh lý",
   "vn": "bệnh lý (cơ chế bệnh)",
   "note": "Cùng âm, nhưng 病理 là thuật ngữ chuyên môn: 病理报告 = kết quả giải phẫu bệnh."
  },
  {
   "zh": "化疗",
   "hv": "hoá liệu",
   "vn": "hoá trị",
   "note": "Tiếng Việt nói “hoá trị” (liệu = trị). 放疗 = xạ trị."
  },
  {
   "zh": "造福",
   "hv": "tạo phúc",
   "vn": "mang lại lợi ích, tạo phúc",
   "note": "“Tạo phúc cho dân” có trong tiếng Việt, sắc thái trang trọng."
  }
 ],
 "idiom": [
  {
   "zh": "无药可救",
   "hv": "vô dược khả cứu",
   "vn": "hết thuốc chữa",
   "note": "Tiếng Việt có cách nói y hệt: “hết thuốc chữa” (cả nghĩa đen lẫn nghĩa bóng)."
  },
  {
   "zh": "破天荒",
   "hv": "phá thiên hoang",
   "vn": "lần đầu tiên, chưa từng có",
   "note": "Điển tích Kinh Châu thời Đường lần đầu có người đỗ tiến sĩ."
  },
  {
   "zh": "不可思议",
   "hv": "bất khả tư nghị",
   "vn": "khó tin, không thể tưởng tượng",
   "note": "“Bất khả tư nghị” có trong văn Phật giáo, văn chương Việt; đời thường nói “khó tin”."
  },
  {
   "zh": "英雄所见略同",
   "hv": "anh hùng sở kiến lược đồng",
   "vn": "tư tưởng lớn gặp nhau",
   "note": "“Lược đồng” = gần giống nhau. Dùng vui khi hai người cùng ý."
  },
  {
   "zh": "取而代之",
   "hv": "thủ nhi đại chi",
   "vn": "thế chỗ, thay vào đó",
   "note": "“Chi” = nó (đại từ văn ngôn), nên không thêm tân ngữ phía sau."
  },
  {
   "zh": "杞人忧天",
   "hv": "Kỷ nhân ưu thiên",
   "vn": "lo bò trắng răng",
   "note": "Người nước Kỷ lo trời sập. Tiếng Việt có thành ngữ tương đương: “lo bò trắng răng”."
  }
 ],
 "trap": [
  {
   "zh": "文献",
   "hv": "văn hiến",
   "vn": "tài liệu (tham khảo, lịch sử)",
   "warn": "BẪY: “văn hiến” tiếng Việt = truyền thống văn hoá lâu đời (nước văn hiến). 文献 = TÀI LIỆU: 参考文献 = tài liệu tham khảo."
  },
  {
   "zh": "生涯",
   "hv": "sinh nhai",
   "vn": "sự nghiệp, quãng đời làm nghề",
   "warn": "BẪY: “sinh nhai” tiếng Việt = kiếm sống (kế sinh nhai). 生涯 = cả quãng đời gắn với một nghề: 从医生涯, 运动生涯."
  },
  {
   "zh": "评定",
   "hv": "bình định",
   "vn": "đánh giá xếp loại, thẩm định",
   "warn": "BẪY: “bình định” tiếng Việt = dẹp yên (bình định vùng loạn). 评定 = bình xét rồi quyết định: 评定职称."
  },
  {
   "zh": "顺便",
   "hv": "thuận tiện",
   "vn": "tiện thể, nhân tiện",
   "warn": "BẪY: “thuận tiện” tiếng Việt là tính từ (= 方便). 顺便 là PHÓ TỪ, đứng trước động từ: 顺便买点儿菜."
  },
  {
   "zh": "权威",
   "hv": "quyền uy",
   "vn": "chuyên gia đầu ngành; uy tín nhất",
   "warn": "“Quyền uy” tiếng Việt nghiêng về quyền lực. 权威 chủ yếu là UY TÍN CHUYÊN MÔN: 医学权威, 权威杂志."
  },
  {
   "zh": "心胸",
   "hv": "tâm hung",
   "vn": "tim – lồng ngực; tấm lòng, độ lượng",
   "warn": "Không có “tâm hung”. 心胸外科 = khoa Ngoại tim – lồng ngực; 心胸宽广 = rộng lượng."
  },
  {
   "zh": "白血病",
   "hv": "bạch huyết bệnh",
   "vn": "bệnh bạch cầu, ung thư máu",
   "warn": "BẪY: “bạch huyết” tiếng Việt là dịch lympho (淋巴). 白血病 = bệnh BẠCH CẦU."
  },
  {
   "zh": "资深",
   "hv": "tư thâm",
   "vn": "lâu năm, kỳ cựu",
   "warn": "Không có “tư thâm”. 资深记者 = nhà báo kỳ cựu; 资深 chỉ làm định ngữ."
  },
  {
   "zh": "推荐",
   "hv": "suy tiến",
   "vn": "giới thiệu, đề cử, khuyến nghị",
   "warn": "Không nói “suy tiến”. Người → tiến cử; sách, món ăn → giới thiệu; thuốc → khuyến nghị (不推荐使用)."
  },
  {
   "zh": "亮相",
   "hv": "lượng tướng",
   "vn": "ra mắt, trình làng",
   "warn": "Không có “lượng tướng”. 首次亮相 = lần đầu ra mắt."
  },
  {
   "zh": "打造",
   "hv": "đả tạo",
   "vn": "tạo dựng, xây dựng",
   "warn": "Không nói “đả tạo”. 打造品牌 = xây dựng thương hiệu."
  },
  {
   "zh": "数据库",
   "hv": "số cứ khố",
   "vn": "cơ sở dữ liệu",
   "warn": "数据 = dữ liệu; 库 = kho. Tiếng Việt: “cơ sở dữ liệu”."
  }
 ]
};

// ══════════════════════════════════════════
// GHÉP TỪ — cụm trong bài khoá + 词语搭配 của sách (生涯, 从, 庞大, 倾力, 打造)
// ══════════════════════════════════════════
var matchData = [
 {
  "left": "首次",
  "right": "亮相"
 },
 {
  "left": "确诊",
  "right": "病例"
 },
 {
  "left": "罕见的",
  "right": "奇迹"
 },
 {
  "left": "精准",
  "right": "定位"
 },
 {
  "left": "医学",
  "right": "权威"
 },
 {
  "left": "得力",
  "right": "助手"
 },
 {
  "left": "军旅",
  "right": "生涯"
 },
 {
  "left": "临床",
  "right": "经验"
 },
 {
  "left": "参考",
  "right": "文献"
 },
 {
  "left": "倾力",
  "right": "相助"
 },
 {
  "left": "重金",
  "right": "打造"
 },
 {
  "left": "造福",
  "right": "子孙后代"
 }
];

// ══════════════════════════════════════════
// ĐIỀN TỪ — câu mới, ôn xoáy ốc ngữ pháp 顶石 Bài 1–10
// ══════════════════════════════════════════
var fillData = [
 {
  "pre": "这款新手机将于下周在河内",
  "blank": "亮相",
  "post": "，粉丝们早就排起了长队。",
  "hint": "(ra mắt)",
  "ans": "亮相",
  "exp": "在 + nơi chốn + 亮相."
 },
 {
  "pre": "每到周末，这位退休医生都会去社区为老人",
  "blank": "义诊",
  "post": "。",
  "hint": "(khám miễn phí)",
  "ans": "义诊",
  "exp": "为 + đối tượng + 义诊."
 },
 {
  "pre": "连续发烧三天以后，他终于被",
  "blank": "确诊",
  "post": "为登革热。",
  "hint": "(xác định bệnh)",
  "ans": "确诊",
  "exp": "被确诊为 + tên bệnh (登革热 = sốt xuất huyết)."
 },
 {
  "pre": "按说这种病在年轻人中十分",
  "blank": "罕见",
  "post": "，可最近却接连出现了好几例。",
  "hint": "(hiếm gặp)",
  "ans": "罕见",
  "exp": "十分罕见; ôn 按说 (顶石 Bài 1)."
 },
 {
  "pre": "这位",
  "blank": "资深",
  "post": "编辑在出版社工作了三十年，经手的书有上千本。",
  "hint": "(kỳ cựu)",
  "ans": "资深",
  "exp": "资深 + nghề nghiệp, làm định ngữ trực tiếp."
 },
 {
  "pre": "在他的足球",
  "blank": "生涯",
  "post": "中，他一共参加过三届世界杯。",
  "hint": "(sự nghiệp)",
  "ans": "生涯",
  "exp": "N + 生涯; 在……生涯中."
 },
 {
  "pre": "这个项目所需的资金",
  "blank": "庞大",
  "post": "，单靠一家公司根本无力承担。",
  "hint": "(khổng lồ)",
  "ans": "庞大",
  "exp": "资金庞大; ôn 单凭 / 单靠 (khái niệm “một mình”)."
 },
 {
  "pre": "为了写好这本历史小说，作家花了两年时间",
  "blank": "翻阅",
  "post": "古代文献。",
  "hint": "(lật xem, tra cứu)",
  "ans": "翻阅",
  "exp": "翻阅 + 文献 / 资料."
 },
 {
  "pre": "看到女儿认真做实验的样子，父亲",
  "blank": "赞许",
  "post": "地笑了。",
  "hint": "(tán thưởng)",
  "ans": "赞许",
  "exp": "赞许地 + V."
 },
 {
  "pre": "这家餐厅被美食杂志",
  "blank": "评定",
  "post": "为全市最受欢迎的越南餐厅。",
  "hint": "(xếp loại, công nhận)",
  "ans": "评定",
  "exp": "被评定为 + danh hiệu."
 },
 {
  "pre": "公司投入重金，",
  "blank": "倾力",
  "post": "打造一支年轻的研发团队。",
  "hint": "(dốc toàn lực)",
  "ans": "倾力",
  "exp": "倾力 + 打造 — 词语搭配 của sách."
 },
 {
  "pre": "在数学方面，他的天分是一般人难以",
  "blank": "企及",
  "post": "的。",
  "hint": "(sánh kịp)",
  "ans": "企及",
  "exp": "难以企及 — cụm cố định."
 },
 {
  "pre": "",
  "blank": "但愿",
  "post": "明天的飞机不要晚点，不然就赶不上会议了。",
  "hint": "(mong sao)",
  "ans": "但愿",
  "exp": "但愿 + mệnh đề điều mong muốn."
 },
 {
  "pre": "这本小说写得很感人，作者对人物心理的描写",
  "blank": "甚为",
  "post": "细腻。",
  "hint": "(hết sức — văn viết)",
  "ans": "甚为",
  "exp": "甚为 + tính từ hai âm tiết (细腻)."
 }
];

var sortData = [
 {
  "words": [
   "这位",
   "歌手",
   "在",
   "晚会上",
   "首次",
   "亮相",
   "。"
  ],
  "ans": "这位歌手在晚会上首次亮相。",
  "audio": "这位歌手在晚会上首次亮相。"
 },
 {
  "words": [
   "他",
   "被",
   "确诊为",
   "急性",
   "肺炎",
   "。"
  ],
  "ans": "他被确诊为急性肺炎。",
  "audio": "他被确诊为急性肺炎。"
 },
 {
  "words": [
   "这种",
   "病",
   "在",
   "老年人",
   "中",
   "十分",
   "罕见",
   "。"
  ],
  "ans": "这种病在老年人中十分罕见。",
  "audio": "这种病在老年人中十分罕见。"
 },
 {
  "words": [
   "人工智能",
   "已经",
   "成为",
   "医生的",
   "得力",
   "助手",
   "。"
  ],
  "ans": "人工智能已经成为医生的得力助手。",
  "audio": "人工智能已经成为医生的得力助手。"
 },
 {
  "words": [
   "我",
   "回家",
   "的时候",
   "顺便",
   "买了",
   "一些",
   "水果",
   "。"
  ],
  "ans": "我回家的时候顺便买了一些水果。",
  "audio": "我回家的时候顺便买了一些水果。"
 },
 {
  "words": [
   "他的",
   "记忆力",
   "是",
   "一般人",
   "难以",
   "企及",
   "的",
   "。"
  ],
  "ans": "他的记忆力是一般人难以企及的。",
  "audio": "他的记忆力是一般人难以企及的。"
 },
 {
  "words": [
   "这座",
   "大桥",
   "将",
   "造福",
   "两岸",
   "的",
   "百姓",
   "。"
  ],
  "ans": "这座大桥将造福两岸的百姓。",
  "audio": "这座大桥将造福两岸的百姓。"
 },
 {
  "words": [
   "对",
   "这种",
   "新药",
   "医生",
   "建议",
   "谨慎",
   "使用",
   "。"
  ],
  "ans": "对这种新药，医生建议谨慎使用。",
  "audio": "对这种新药，医生建议谨慎使用。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "这款新车将在下个月的车展上首次＿＿＿。",
  "opts": [
   "亮相",
   "见面",
   "出现",
   "表现"
  ],
  "ans": 0,
  "exp": "首次亮相 — cụm cố định khi sản phẩm / người lần đầu ra mắt công chúng. 见面 cần có đối tượng (和……见面); 出现 trung tính, không có sắc thái “trình làng”; 表现 = biểu hiện."
 },
 {
  "wrong": "经过医院的全面检查，他被＿＿＿为胃癌早期。",
  "opts": [
   "确诊",
   "确定",
   "诊疗",
   "确认"
  ],
  "ans": 0,
  "exp": "被确诊为 + bệnh. 确定 / 确认 dùng cho sự việc chung, không dùng cho bệnh; 诊疗 = khám chữa."
 },
 {
  "wrong": "这是一位＿＿＿记者，跑了二十年社会新闻。",
  "opts": [
   "资深",
   "深刻",
   "深厚",
   "资格"
  ],
  "ans": 0,
  "exp": "资深 + nghề nghiệp = kỳ cựu. 深刻 (ấn tượng, nhận thức), 深厚 (tình cảm, nền tảng), 资格 là danh từ."
 },
 {
  "wrong": "人工智能已经成为医生的＿＿＿助手。",
  "opts": [
   "得力",
   "努力",
   "有力",
   "能力"
  ],
  "ans": 0,
  "exp": "得力助手 — cụm cố định. 有力 = mạnh mẽ (有力的证据); 努力, 能力 không hợp."
 },
 {
  "wrong": "在三十多年的教学＿＿＿里，她从来没有迟到过一次。",
  "opts": [
   "生涯",
   "生活",
   "生存",
   "生命"
  ],
  "ans": 0,
  "exp": "N (nghề) + 生涯: 教学生涯. 生活 = cuộc sống nói chung, không ghép với 教学 theo nghĩa “quãng đời làm nghề”."
 },
 {
  "wrong": "论文的最后要列出所有的参考＿＿＿。",
  "opts": [
   "文献",
   "文化",
   "文件",
   "文字"
  ],
  "ans": 0,
  "exp": "参考文献 = tài liệu tham khảo. Bẫy Hán Việt: 文献 không phải “văn hiến”. 文件 = văn bản, file."
 },
 {
  "wrong": "这种药副作用很大，医生建议＿＿＿使用。",
  "opts": [
   "谨慎",
   "严谨",
   "细致",
   "仔细"
  ],
  "ans": 0,
  "exp": "谨慎使用 = dùng thận trọng (giống bài khoá). 严谨 nói về văn phong, thái độ khoa học; 细致 / 仔细 = tỉ mỉ, kỹ càng khi làm việc."
 },
 {
  "wrong": "这家酒店被＿＿＿为本市最好的五星级酒店。",
  "opts": [
   "评定",
   "评论",
   "评价",
   "批评"
  ],
  "ans": 0,
  "exp": "被评定为 + danh hiệu / hạng. 评价 = đánh giá (không đi với 为); 评论 = bình luận; 批评 = phê bình."
 },
 {
  "wrong": "政府投入巨资，＿＿＿打造国际旅游城市。",
  "opts": [
   "倾力",
   "努力",
   "用力",
   "有力"
  ],
  "ans": 0,
  "exp": "倾力 + 打造 — 词语搭配 của sách, văn báo chí. 努力 cũng có nghĩa “cố gắng” nhưng không ghép tự nhiên với 投入巨资……打造 trong văn trang trọng; 用力 = dùng sức (cơ bắp)."
 },
 {
  "wrong": "这位歌唱家的嗓音条件，是一般人难以＿＿＿的。",
  "opts": [
   "企及",
   "企图",
   "达到",
   "及格"
  ],
  "ans": 0,
  "exp": "难以企及 — cụm cố định. 企图 = mưu đồ (nghĩa xấu); 达到 cần tân ngữ phía sau; 及格 = đạt điểm đỗ."
 },
 {
  "wrong": "这家医院设备之＿＿＿，在全国都是数一数二的。",
  "opts": [
   "先进",
   "很先进",
   "非常先进",
   "先进的"
  ],
  "ans": 0,
  "exp": "N + 之 + tính từ trơn (điểm 6); không chèn 很 / 非常, không thêm 的."
 },
 {
  "wrong": "我觉得你在担心不会发生的事，真是＿＿＿。",
  "opts": [
   "杞人忧天",
   "无药可救",
   "英雄所见略同",
   "破天荒"
  ],
  "ans": 0,
  "exp": "Lo điều không xảy ra = 杞人忧天 (lo bò trắng răng)."
 },
 {
  "wrong": "旧的收费站全部拆除了，＿＿＿的是电子不停车收费系统。",
  "opts": [
   "取而代之",
   "取代",
   "代替",
   "替代"
  ],
  "ans": 0,
  "exp": "Khung cố định ……，取而代之的是 + cái mới. 取代 / 代替 / 替代 là động từ thường, cần tân ngữ, không đứng trong khung “……的是”."
 }
];

var translateData = [
 {
  "vi": "Chỉ trong mười giây, robot đã lục xem hàng chục triệu trang tài liệu trong một kho dữ liệu khổng lồ.",
  "zh": "短短十秒钟，机器人就在庞大的数据库里翻阅了上千万页资料。",
  "goiY": [
   "短短……就……",
   "庞大的数据库",
   "翻阅"
  ],
  "giai": "短短 + thời gian + 就 (điểm 5); 在 + nơi chốn + V.",
  "py": "Duǎnduǎn shí miǎozhōng, jīqìrén jiù zài pángdà de shùjùkù lǐ fānyuè le shàng qiānwàn yè zīliào."
 },
 {
  "vi": "Bác sĩ trưởng khoa giàu kinh nghiệm lâm sàng ấy gật đầu tán thưởng, nói phác đồ của máy hoàn toàn trùng với nhận định của ông.",
  "zh": "那位有着丰富临床经验的主任医生赞许地点了点头，说机器的诊疗方案跟他的判断完全一致。",
  "goiY": [
   "临床经验",
   "赞许地",
   "诊疗方案",
   "完全一致"
  ],
  "giai": "Định ngữ dài đặt trước 主任医生; 赞许地 + 点了点头.",
  "py": "Nà wèi yǒu zhe fēngfù línchuáng jīngyàn de zhǔrèn yīshēng zànxǔ de diǎn le diǎn tóu, shuō jīqì de zhěnliáo fāng'àn gēn tā de pànduàn wánquán yízhì."
 },
 {
  "vi": "Hệ thống không chỉ đưa ra cách dùng thuốc, cùng lúc đó còn đánh dấu những loại thuốc cần dùng thận trọng.",
  "zh": "系统不仅给出了用药方法，与此同时，还标示出了需要谨慎使用的药物。",
  "goiY": [
   "与此同时",
   "标示出",
   "谨慎使用"
  ],
  "giai": "不仅……，与此同时，还…… (điểm 3); 标示出 + N.",
  "py": "Xìtǒng bùjǐn gěichū le yòngyào fāngfǎ, yǔ cǐ tóngshí, hái biāoshì chū le xūyào jǐnshèn shǐyòng de yàowù."
 },
 {
  "vi": "Năng lực học hỏi của robot mạnh đến mức bộ óc con người khó lòng sánh kịp.",
  "zh": "机器人学习能力之强，是人类大脑难以企及的。",
  "goiY": [
   "N + 之 + adj",
   "难以企及"
  ],
  "giai": "Cấu trúc 之 (điểm 6) + 是……难以企及的.",
  "py": "Jīqìrén xuéxí nénglì zhī qiáng, shì rénlèi dànǎo nányǐ qǐjí de."
 },
 {
  "vi": "Theo đà phát triển của công nghệ, trợ lý trí tuệ nhân tạo sẽ ngày càng thông minh hơn.",
  "zh": "随着技术的发展，人工智能助手将愈发聪明。",
  "goiY": [
   "随着……",
   "愈发"
  ],
  "giai": "随着 + tiền đề + 愈发 + tính từ (điểm 8).",
  "py": "Suízhe jìshù de fāzhǎn, réngōng zhìnéng zhùshǒu jiāng yùfā cōngming."
 },
 {
  "vi": "Có người lo robot sẽ chiếm chỗ của con người, nhưng suy cho cùng công nghệ là để phục vụ, mang lại lợi ích cho con người.",
  "zh": "有人担心机器人会取而代之，可是毕竟技术是为了服务人类、造福人类的。",
  "goiY": [
   "取而代之",
   "毕竟",
   "造福"
  ],
  "giai": "取而代之 không mang tân ngữ; 毕竟 = suy cho cùng; 造福 + 人类 (điểm 9).",
  "py": "Yǒurén dānxīn jīqìrén huì qǔ'érdàizhī, kěshì bìjìng jìshù shì wèile fúwù rénlèi, zàofú rénlèi de."
 }
];

var translateDataRev = [
 {
  "vi": "Thầy thuốc lâu năm ấy lần đầu tiên dùng máy để khám bệnh, ông nói đây là trải nghiệm chưa từng có.",
  "zh": "那位资深医生破天荒地用机器看病，他说这是从来没有过的经历。",
  "goiY": [
   "资深 = lâu năm",
   "破天荒地 = lần đầu tiên (người vốn chưa từng)",
   "经历 = trải nghiệm"
  ],
  "giai": "破天荒地 + V — không dịch “phá thiên hoang”.",
  "py": "Nà wèi zīshēn yīshēng pòtiānhuāng de yòng jīqì kànbìng, tā shuō zhè shì cónglái méiyǒu guò de jīnglì."
 },
 {
  "vi": "Bệnh này không phải là hết thuốc chữa, mấu chốt là phát hiện sớm.",
  "zh": "这种病并非无药可救，关键在于早发现。",
  "goiY": [
   "并非 = không phải",
   "无药可救 = hết thuốc chữa",
   "关键在于 = mấu chốt nằm ở"
  ],
  "giai": "Ôn 并非 (顶石 Bài 1); 无药可救 tiếng Việt có cách nói trùng khít.",
  "py": "Zhè zhǒng bìng bìngfēi wúyào-kějiù, guānjiàn zàiyú zǎo fāxiàn."
 },
 {
  "vi": "Hai chúng ta không hẹn mà cùng chọn đề tài này, đúng là tư tưởng lớn gặp nhau.",
  "zh": "咱们俩不约而同地选了这个题目，真是英雄所见略同。",
  "goiY": [
   "不约而同 = không hẹn mà gặp",
   "英雄所见略同 = tư tưởng lớn gặp nhau"
  ],
  "giai": "Dịch thành ngữ bằng thành ngữ tương đương, không dịch từng chữ.",
  "py": "Zánmen liǎ bù yuē ér tóng de xuǎn le zhège tímù, zhēnshì yīngxióng suǒjiàn lüètóng."
 },
 {
  "vi": "Lo AI thay thế hết mọi nghề nghiệp có lẽ là lo bò trắng răng.",
  "zh": "担心人工智能会取代所有职业，大概是杞人忧天。",
  "goiY": [
   "取代 = thay thế (có tân ngữ)",
   "杞人忧天 = lo bò trắng răng"
  ],
  "giai": "Có tân ngữ 所有职业 nên dùng 取代, không dùng 取而代之.",
  "py": "Dānxīn réngōng zhìnéng huì qǔdài suǒyǒu zhíyè, dàgài shì qǐrén-yōutiān."
 },
 {
  "vi": "Lúc anh lên mạng đặt vé tàu thì tiện thể đặt giúp em một vé khứ hồi nhé.",
  "zh": "你在网上订火车票的时候，顺便帮我也订一张往返票吧。",
  "goiY": [
   "顺便 = tiện thể",
   "往返票 = vé khứ hồi"
  ],
  "giai": "Việc chính (……的时候) + 顺便 + việc phụ (điểm 2).",
  "py": "Nǐ zài wǎngshang dìng huǒchēpiào de shíhou, shùnbiàn bāng wǒ yě dìng yì zhāng wǎngfǎnpiào ba."
 }
];

// ══════════════════════════════════════════
// LUYỆN VIẾT — 学以致用 · 五、妙笔生花 · 写作二「作者是如何正反论证的？」+ 练习「AI时代，人类还需要记忆大量的知识吗？」(tr. PDF 174–175)
// ══════════════════════════════════════════
var writingData = {
 "kieu": "sgk",
 "capDo": "顶石中文 · cao cấp",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "soChu": 800,
 "de": "妙笔生花（二）作者是如何正反论证的？练习：众所周知，教育很重要的一点就是训练记忆力，强调记忆的重要性。然而现在也有人认为：BING，Google，百度等搜索引擎既可以快速得到诸如“美国第一任总统是谁”“汉朝第四个皇帝是谁”等可靠而快速的事实性信息，网络百科全书也可以为人们提供较为权威的科学知识入门介绍，人类似乎没有必要记住它们了，你觉得，AI时代，人类还需要大量记忆知识吗？请写一篇文章，不少于800字。写作题目：AI时代，人类还需要记忆大量的知识吗？",
 "prompt": "Viết · Kỹ năng: <b>lập luận hai chiều (正反论证)</b>. Sách dẫn: ai cũng biết giáo dục coi trọng rèn trí nhớ; nhưng nay có người cho rằng công cụ tìm kiếm (Bing, Google, Baidu) cho ta ngay thông tin sự kiện đáng tin như “Tổng thống đầu tiên của Mỹ là ai”, “Hoàng đế thứ tư nhà Hán là ai”, bách khoa toàn thư trên mạng cũng giới thiệu kiến thức khoa học nhập môn khá chính xác, nên con người dường như không cần nhớ những thứ đó nữa. <b>Theo em, thời AI con người còn cần ghi nhớ nhiều kiến thức không?</b> Nhan đề: <b>AI时代，人类还需要记忆大量的知识吗？</b> Độ dài: <b>không dưới 800 chữ Hán</b>. Bài phải trình bày được CẢ HAI phía rồi mới nêu kết luận của em, theo đúng 4 bước sách dạy.",
 "dan": [
  {
   "hoi": "Bước 1 — Bối cảnh, dẫn ra vấn đề: giáo dục xưa nay coi trọng trí nhớ; công cụ tìm kiếm và AI đã thay đổi điều gì?",
   "goiY": "众所周知，……／然而，随着……的飞速发展，……正受到前所未有的挑战。／于是，有人提出：……？"
  },
  {
   "hoi": "Bước 2 — Trình bày một phía (không cần nhớ nhiều): lý do + ví dụ.",
   "goiY": "持……意见的人认为，……。首先，……；其次，……；再次，……。以我自己为例，……"
  },
  {
   "hoi": "Bước 3 — Câu hỏi chuyển ý (设问), chuyển sang phía ngược lại.",
   "goiY": "那么，……是不是就真的……了呢？／毋庸讳言，……；但是，事情并非如此简单。"
  },
  {
   "hoi": "Bước 3 (tiếp) — Trình bày phía ngược lại (vẫn cần nhớ): 2–3 lý do, mỗi lý do có ví dụ.",
   "goiY": "第一，……是……的基础。……更不用说……／第二，……良莠不齐，……反倒……／第三，……"
  },
  {
   "hoi": "Bước 4 — Kết luận: trung lập cân nhắc hai bên, hoặc nêu rõ em ủng hộ phía nào và vì sao.",
   "goiY": "综上所述，……只是……需要重新考虑。／说到底，技术应当是……的得力助手，而不是……"
  }
 ],
 "tuNen": [
  "众所周知",
  "与此同时",
  "也就是说",
  "短短",
  "愈发",
  "甚为",
  "比N还N",
  "取而代之",
  "造福于",
  "杞人忧天",
  "并非",
  "反倒",
  "说到底",
  "由此可见"
 ],
 "cauTruc": [
  {
   "ten": "Nêu bối cảnh, dẫn vấn đề",
   "nhan": "众所周知……然而……",
   "vd": "众所周知，……。然而，随着……的发展，……正受到前所未有的挑战。",
   "khi": "Đoạn MỞ BÀI (bước 1). 众所周知 nêu điều ai cũng thừa nhận (ôn 顶石 Bài 2), 然而 lật sang thay đổi mới, cuối đoạn đặt câu hỏi của đề."
  },
  {
   "ten": "Trình bày một quan điểm",
   "nhan": "持……意见的人认为",
   "vd": "持否定意见的人认为，……。在他们看来，……",
   "khi": "Bước 2. Gọi tên phía đó một cách khách quan, chưa vội bác bỏ; liệt kê lý do bằng 首先 / 其次 / 再次."
  },
  {
   "ten": "Câu hỏi chuyển ý (设问)",
   "nhan": "那么……是不是……呢？",
   "vd": "那么，既然什么都能查到，记忆是不是就真的可有可无了呢？",
   "khi": "Bước 3 — đúng như bảng phân tích của sách (基于数据分析的“门当户对”真的可以……吗？). Tự hỏi để dẫn sang phía ngược lại, rồi trả lời ngay: 事情并非如此简单."
  },
  {
   "ten": "Thừa nhận rồi phản bác",
   "nhan": "毋庸讳言……但……",
   "vd": "毋庸讳言，搜索引擎确实方便；但是，……",
   "khi": "Bước 3. Thừa nhận điểm đúng của phía kia trước khi nói “nhưng” — bài viết sẽ công bằng và thuyết phục hơn (sách dùng 毋庸讳言 trong bài AI 相亲)."
  },
  {
   "ten": "Kết luận cân bằng",
   "nhan": "综上所述……只是……",
   "vd": "综上所述，……仍然……，只是……需要重新考虑。",
   "khi": "Bước 4. Có thể đứng giữa, hoặc nghiêng về một phía nhưng nói rõ điều kiện; câu cuối nên mở rộng ý (说到底 / 只有……才……)."
  }
 ],
 "checklist": [
  "Bài có đủ 4 bước của lập luận hai chiều: bối cảnh → một phía → câu hỏi chuyển ý + phía ngược lại → kết luận chưa?",
  "Mỗi phía có ít nhất 2 lý do, và có ít nhất một ví dụ cụ thể (của bản thân, của người học tiếng Trung, của nghề nghiệp) không?",
  "Có câu hỏi chuyển ý (设问) rõ ràng ở giữa bài không?",
  "Kết luận có trả lời thẳng câu hỏi của nhan đề (cần hay không cần, cần nhớ cái gì) không?",
  "Đã dùng ít nhất 5 từ / cấu trúc của bài (甚为, 与此同时, 也就是说, 短短, N之adj, 愈发, 取而代之, 造福于…) chưa?",
  "Độ dài từ 800 chữ Hán trở lên, chia 5–6 đoạn, không có câu nào chép nguyên văn đề bài quá dài chưa?"
 ],
 "huongDan": {
  "tieuDe": "Cách viết bài lập luận hai chiều (正反论证)",
  "gioiThieu": "Sách dạy: khi bàn một đề tài gây tranh cãi, cần phân tích ý kiến của CẢ HAI phía, trên cơ sở đó mới trình bày quan điểm và thái độ của mình. Về bố cục, phần trình bày hai phía thường chia 4 bước. Sách lấy bài khoá 3 của đơn vị (AI xem mắt — AI相亲) làm ví dụ phân tích; dưới đây cô giải thích từng bước để em áp dụng cho đề “Thời AI, con người còn cần ghi nhớ nhiều kiến thức không?”.",
  "buoc": [
   "<b>Bước 1 — Nói rõ bối cảnh, dẫn ra vấn đề (说明话题背景，引出问题).</b> Đừng vào thẳng “Tôi cho rằng…”. Hãy nêu điều ai cũng biết (giáo dục coi trọng trí nhớ), rồi nêu thay đổi mới (Google, AI tra gì cũng có), cuối đoạn đặt câu hỏi của đề. Trong bài AI相亲, tác giả mở bằng: xem mắt mù quáng khó có kết cục đẹp → AI xuất hiện → giải thích nguyên lý.",
   "<b>Bước 2 — Trình bày một quan điểm, có lý do hoặc ví dụ (阐述一种看法，给出理由或者举例说明).</b> Thường trình bày trước phía mà em SẼ KHÔNG hoàn toàn đồng ý, để phần sau phản biện. Viết khách quan, công bằng: 持……意见的人认为…… + 首先 / 其次 / 再次. Bài AI相亲 nêu mặt tốt bằng số liệu: tỉ lệ thành công tăng 16%.",
   "<b>Bước 3 — Đặt câu hỏi chuyển ý, chuyển sang phía ngược lại (设问，过渡到相反观点的阐述).</b> Câu hỏi tự đặt là “bản lề” của cả bài: 那么，……真的……吗？ Sau đó trình bày phía ngược lại, cũng có lý do và ví dụ. Mẹo: thừa nhận điểm đúng của phía kia trước (毋庸讳言……) rồi mới “nhưng”. Bài AI相亲: “数据后面是一个个活生生的人”, “画像只能形似难以神似”.",
   "<b>Bước 4 — Tổng kết (总结全文).</b> Có hai cách: (a) cân nhắc hai phía, giữ trung lập; (b) nói rõ em ủng hộ một phía. Dù chọn cách nào, kết luận phải trả lời thẳng câu hỏi của nhan đề. Bài AI相亲 kết: dữ liệu lớn chỉ cho một cơ hội, không thể “bảo hành” cho tình yêu.",
   "<b>Mẹo cho người Việt.</b> (1) Ví dụ của chính em (học tiếng Trung, tra từ điển, thi HSK) luôn thuyết phục hơn ví dụ chung chung. (2) Không bịa số liệu; không chắc thì dùng 据说 / 不少人 / 越来越多的. (3) Dùng từ nối rõ ràng: 首先 / 其次 / 再次, 第一 / 第二 / 第三, 综上所述 — giám khảo HSK chấm rất kỹ mạch lạc."
  ]
 },
 "model": {
  "zh": "AI时代，人类还需要记忆大量的知识吗？\n\n众所周知，记忆一直是教育的重要组成部分。从小到大，我们背过古诗、公式、单词，也背过历史年代和地理知识。然而，随着人工智能和搜索引擎的飞速发展，这种传统的学习方式正受到前所未有的挑战。“美国第一任总统是谁？”“汉朝第四个皇帝是谁？”这样的问题，在手机上输入几个字，短短几秒就能得到答案。于是，有人提出：在AI时代，人类还有必要记忆大量的知识吗？\n\n持否定意见的人认为，大量记忆知识已经没有必要了。首先，人脑的记忆力十分有限，而网络数据库之庞大，是任何人都难以企及的。与其花大量时间去背那些随时能查到的事实，不如把精力放在理解、分析和创造上。其次，知识更新的速度愈发加快，今天背下来的内容，过几年也许就过时了。再次，网络百科全书和各类专业网站已经能够提供较为权威的入门知识，人工智能还能把复杂的信息整理得清清楚楚。以我自己为例，学汉语时遇到不认识的成语，用手机一查，意思、出处、例句全都有，比翻纸质词典方便得多。在他们看来，未来需要的人才不是“活字典”，而是会提问、会筛选信息的人。\n\n那么，既然什么都能查到，记忆是不是就真的可有可无了呢？毋庸讳言，搜索引擎确实给学习带来了极大的便利，但我认为事情并非如此简单。\n\n第一，记忆是思考的基础。一个人如果头脑中没有基本的知识，就很难发现问题，更不用说分析和解决问题了。医生面对病人时，不可能每说一句话都去查资料；翻译在会场上，也没有时间一个词一个词地搜索。正如沃森医生离不开庞大的数据库一样，人类专家的判断也离不开头脑中长期积累的知识和经验。第二，网上的信息良莠不齐，真假难辨。如果自己心中没有一定的知识储备，就无法判断哪些信息可靠，哪些是谣言，反倒容易被错误的信息误导。第三，有些知识的价值并不在于“用得上”，而在于它已经成为我们的一部分。背过的诗句会在某个时刻突然涌上心头，让我们更深刻地感受生活；熟记的母语和外语词汇，让我们能够自然而然地与人交流。这些都是搜索引擎无法替代的。\n\n综上所述，AI时代的人类仍然需要记忆，只是记什么、怎么记需要重新考虑。那些零散的、随时可查的事实性信息，不必死记硬背；而那些构成思维框架的核心概念、基本规律，以及语言和文化的精华，则值得我们花时间牢牢记住。说到底，技术应当是人类大脑的得力助手，而不是将其取而代之的“替身”。只有把记忆和思考结合起来，我们才能真正用好人工智能，让它造福于人类。",
  "vn": "Thời AI, con người còn cần ghi nhớ nhiều kiến thức không?\n\nAi cũng biết, ghi nhớ xưa nay vẫn là một phần quan trọng của giáo dục. Từ nhỏ đến lớn, chúng ta đã thuộc lòng thơ cổ, công thức, từ vựng, cả niên đại lịch sử và kiến thức địa lý. Thế nhưng, cùng với sự phát triển chóng mặt của trí tuệ nhân tạo và công cụ tìm kiếm, cách học truyền thống ấy đang gặp thách thức chưa từng có. Những câu hỏi như “Tổng thống đầu tiên của Mỹ là ai?”, “Hoàng đế thứ tư nhà Hán là ai?” — chỉ cần gõ vài chữ trên điện thoại, vỏn vẹn vài giây là có đáp án. Vì vậy, có người đặt câu hỏi: trong thời đại AI, con người còn cần ghi nhớ nhiều kiến thức nữa không?\n\nNhững người phản đối cho rằng ghi nhớ nhiều kiến thức không còn cần thiết. Thứ nhất, trí nhớ của bộ não con người rất có hạn, còn cơ sở dữ liệu trên mạng đồ sộ đến mức không ai sánh kịp. Thay vì tốn nhiều thời gian học thuộc những sự kiện tra được bất cứ lúc nào, chi bằng dồn sức cho việc hiểu, phân tích và sáng tạo. Thứ hai, tốc độ cập nhật tri thức ngày càng nhanh, những gì hôm nay học thuộc, vài năm nữa có thể đã lỗi thời. Thứ ba, bách khoa toàn thư trên mạng và các trang chuyên ngành đã có thể cung cấp kiến thức nhập môn khá đáng tin, AI còn sắp xếp thông tin phức tạp rõ ràng mạch lạc. Lấy chính tôi làm ví dụ: khi học tiếng Trung gặp thành ngữ không biết, tra điện thoại một cái là có đủ nghĩa, xuất xứ, câu ví dụ, tiện hơn lật từ điển giấy nhiều. Theo họ, nhân tài tương lai không phải là “từ điển sống”, mà là người biết đặt câu hỏi và biết chọn lọc thông tin.\n\nVậy thì, đã tra được mọi thứ, phải chăng ghi nhớ thật sự có cũng được, không có cũng chẳng sao? Phải thừa nhận rằng công cụ tìm kiếm đã mang lại tiện lợi rất lớn cho việc học, nhưng tôi cho rằng mọi chuyện không đơn giản như vậy.\n\nThứ nhất, ghi nhớ là nền tảng của tư duy. Một người nếu trong đầu không có kiến thức cơ bản thì rất khó phát hiện vấn đề, nói gì đến phân tích và giải quyết vấn đề. Bác sĩ đứng trước bệnh nhân không thể nói câu nào cũng đi tra tài liệu; phiên dịch viên trong hội trường cũng không có thời gian tìm từng từ một. Cũng như bác sĩ Watson không thể thiếu cơ sở dữ liệu khổng lồ, phán đoán của chuyên gia con người cũng không thể thiếu tri thức và kinh nghiệm tích luỹ lâu dài trong đầu. Thứ hai, thông tin trên mạng tốt xấu lẫn lộn, thật giả khó phân. Nếu trong lòng không có một vốn kiến thức nhất định, ta sẽ không thể phán đoán thông tin nào đáng tin, thông tin nào là tin đồn, trái lại còn dễ bị thông tin sai dẫn dắt. Thứ ba, giá trị của một số kiến thức không nằm ở chỗ “dùng được”, mà ở chỗ nó đã trở thành một phần của chúng ta. Câu thơ từng thuộc có lúc bỗng trào lên trong lòng, giúp ta cảm nhận cuộc sống sâu sắc hơn; vốn từ tiếng mẹ đẻ và ngoại ngữ đã nhớ kỹ giúp ta giao tiếp với người khác một cách tự nhiên. Đó đều là những điều công cụ tìm kiếm không thể thay thế.\n\nTóm lại, con người thời AI vẫn cần ghi nhớ, chỉ là nhớ cái gì, nhớ thế nào thì cần cân nhắc lại. Những thông tin sự kiện vụn vặt, tra được bất cứ lúc nào thì không cần học vẹt; còn những khái niệm cốt lõi, quy luật cơ bản tạo nên khung tư duy, cùng tinh hoa của ngôn ngữ và văn hoá, thì đáng để ta bỏ thời gian ghi nhớ thật chắc. Suy cho cùng, công nghệ nên là trợ thủ đắc lực của bộ não con người, chứ không phải “kẻ thế thân” chiếm chỗ của nó. Chỉ khi kết hợp ghi nhớ với tư duy, chúng ta mới thật sự dùng tốt trí tuệ nhân tạo, để nó mang lại phúc lợi cho con người.",
  "py": "AI shídài, rénlèi hái xūyào jìyì dàliàng de zhīshi ma? Zhòngsuǒzhōuzhī, jìyì yìzhí shì jiàoyù de zhòngyào zǔchéng bùfen. Cóng xiǎo dào dà, wǒmen bèi guò gǔshī, gōngshì, dāncí, yě bèi guò lìshǐ niándài hé dìlǐ zhīshi. Rán'ér, suízhe réngōng zhìnéng hé sōusuǒ yǐnqíng de fēi sù fāzhǎn, zhè zhǒng chuántǒng de xuéxí fāngshì zhèng shòudào qiánsuǒwèiyǒu de tiǎozhàn. “Měiguó dì-yī rèn zǒngtǒng shì shuí?” “Hàncháo dì sì ge huángdì shì shuí?” Zhèyàng de wèntí, zài shǒujī shàng shūrù jǐ ge zì, duǎnduǎn jǐ miǎo jiù néng dédào dá'àn. Yúshì, yǒurén tíchū: zài AI shídài, rénlèi hái yǒu bìyào jìyì dàliàng de zhīshi ma? Chí fǒudìng yìjiàn de rén rènwéi, dàliàng jìyì zhīshi yǐjīng méiyǒu bìyào le. Shǒuxiān, rénnǎo de jìyìlì shífēn yǒuxiàn, ér wǎngluò shùjùkù zhī pángdà, shì rènhé rén dōu nányǐ qǐjí de. Yǔqí huā dàliàng shíjiān qù bèi nàxiē suíshí néng chádào de shìshí, bùrú bǎ jīnglì fàngzài lǐjiě, fēnxī hé chuàngzào shàng. Qícì, zhīshi gēngxīn de sùdù yùfā jiākuài, jīntiān bèi xiàlai de nèiróng, guò jǐ nián yěxǔ jiù guòshí le. Zàicì, wǎngluò bǎikē quánshū hé gèlèi zhuānyè wǎngzhàn yǐjīng nénggòu tígōng jiàowéi quánwēi de rù mén zhīshi, réngōng zhìnéng hái néng bǎ fùzá de xìnxī zhěnglǐ de qīngqīng-chǔchǔ. Yǐ wǒ zìjǐ wéi lì, xué Hànyǔ shí yùdào bú rènshi de chéngyǔ, yòng shǒujī yì chá, yìsi, chūchù, lìjù quán dōu yǒu, bǐ fān zhǐzhì cídiǎn fāngbiàn de duō. Zài tāmen kànlái, wèilái xūyào de réncái bú shì “huó zìdiǎn”, érshì huì tíwèn, huì shāixuǎn xìnxī de rén. Nàme, jìrán shénme dōu néng chádào, jìyì shì bu shì jiù zhēn de kěyǒu-kěwú le ne? Wúyōng-huìyán, sōusuǒ yǐnqíng quèshí gěi xuéxí dàilái le jí dà de biànlì, dàn wǒ rènwéi shìqing bìngfēi rúcǐ jiǎndān. Dì yī, jìyì shì sīkǎo de jīchǔ. Yí ge rén rúguǒ tóunǎo zhōng méiyǒu jīběn de zhīshi, jiù hěn nán fāxiàn wèntí, gèng búyòng shuō fēnxī hé jiějué wèntí le. Yīshēng miànduì bìngrén shí, bù kěnéng měi shuō yí jù huà dōu qù chá zīliào; fānyì zài huìchǎng shàng, yě méiyǒu shíjiān yí ge cí yí ge cí de sōusuǒ. Zhèngrú Wòsēn yīshēng lí bu kāi pángdà de shùjùkù yíyàng, rénlèi zhuānjiā de pànduàn yě lí bu kāi tóunǎo zhōng chángqī jīlěi de zhīshi hé jīngyàn. Dì èr, wǎngshang de xìnxī liáng yǒu bù qí, zhēnjiǎ nán biàn. Rúguǒ zìjǐ xīnzhōng méiyǒu yídìng de zhīshi chǔbèi, jiù wúfǎ pànduàn nǎxiē xìnxī kěkào, nǎxiē shì yáoyán, fǎndào róngyì bèi cuòwù de xìnxī wù dǎo. Dì sān, yǒuxiē zhīshi de jiàzhí bìng bú zàiyú “yòng de shàng”, ér zàiyú tā yǐjīng chéngwéi wǒmen de yí bùfen. Bèi guò de shī jù huì zài mǒu ge shíkè tūrán yǒng shàng xīn tóu, ràng wǒmen gèng shēnkè de gǎnshòu shēnghuó; shújì de mǔyǔ hé wàiyǔ cíhuì, ràng wǒmen nénggòu zì rán'ér rán de yǔ rén jiāoliú. Zhèxiē dōu shì sōusuǒ yǐnqíng wúfǎ tì dài de. Zōng shàng suǒ shù, AI shídài de rénlèi réngrán xūyào jìyì, zhǐshì jì shénme, zěnme jì xūyào chóngxīn kǎolǜ. Nàxiē líng sǎn de, suíshí kě chá de shìshí xìng xìnxī, búbì sǐjìyìngbèi; ér nàxiē gòuchéng sīwéi kuàngjià de héxīn gàiniàn, jīběn guīlǜ, yǐjí yǔyán hé wénhuà de jīnghuá, zé zhíde wǒmen huā shíjiān láolao jìzhù. Shuō dàodǐ, jìshù yīngdāng shì rénlèi dànǎo de délì zhùshǒu, ér bú shì jiāng qí qǔ'érdàizhī de “tì shēn”. Zhǐyǒu bǎ jìyì hé sīkǎo jiéhé qǐlai, wǒmen cáinéng zhēnzhèng yòng hǎo réngōng zhìnéng, ràng tā zàofú yú rénlèi."
 }
};

// ══════════════════════════════════════════
// LUYỆN NÓI — 3 câu 课前思考 (tr. 145) + 众说纷纭 · 话题二「要隐私还是便利？」(tr. 171) + 针锋相对 · 辩题二「名人隐私权该不该受保护？」(tr. 173)
// ══════════════════════════════════════════
var speakingData = {
 "intro": "Phần nói gồm <b>3 câu 课前思考</b> (suy nghĩ trước bài, tr. 145), <b>众说纷纭（二）要隐私还是便利？</b> của mục 学以致用 (tr. 171) — sách đặt 2 câu thảo luận về quảng cáo “đề xuất chính xác” và việc chuỗi lẩu 海底捞 “gắn nhãn” khách hàng — và <b>辩题二 名人隐私权该不该受保护？</b> của 针锋相对 (tr. 173). Bấm loa nghe câu hỏi, đọc gợi ý, rồi <b>tự ghi âm câu trả lời của mình trước</b>, nói 1–2 phút — đừng đọc theo câu mẫu. Cố gắng dùng: 甚为 · 顺便 · 与此同时 · 也就是说 · 短短 · N之adj · 比N还N · 愈发 · 造福于 · 取而代之 · 杞人忧天 · 英雄所见略同.",
 "questions": [
  {
   "q_zh": "在你们国家的医疗机构中，机器诊断的使用频率如何，费用高不高？",
   "q_vn": "(课前思考 1) Ở các cơ sở y tế nước em, chẩn đoán bằng máy được dùng thường xuyên không, chi phí có cao không?",
   "hint": "Nói điều em biết chắc (máy xét nghiệm, chụp CT, siêu âm rất phổ biến) → AI hỗ trợ chẩn đoán thì mới bắt đầu ở bệnh viện lớn (dùng 据我了解, đừng khẳng định số liệu) → chi phí: so với thu nhập, bảo hiểm y tế",
   "sample": "据我了解，在越南的医院里，验血、拍片、做B超这些机器检查已经甚为普遍了。至于人工智能辅助诊断，好像只有大城市的一些大医院开始尝试，在大多数地方还不算常见。费用方面，有医保的话，普通检查并不算贵；可是一些高端检查，对农村家庭来说还是一笔不小的开支。",
   "sample_vn": "Theo em biết, ở bệnh viện Việt Nam, những kiểm tra bằng máy như xét nghiệm máu, chụp phim, siêu âm đã rất phổ biến. Còn AI hỗ trợ chẩn đoán thì hình như mới có một số bệnh viện lớn ở thành phố lớn bắt đầu thử, ở phần lớn nơi khác vẫn chưa thường gặp. Về chi phí, nếu có bảo hiểm y tế thì kiểm tra thông thường không đắt lắm; nhưng một số kiểm tra cao cấp vẫn là khoản chi không nhỏ với gia đình nông thôn.",
   "note": "Dùng 甚为 + 普遍 (điểm 1). Nói về tình hình Việt Nam nên rào đón: 据我了解 / 好像 / 不算常见 — không đưa số liệu mình không chắc."
  },
  {
   "q_zh": "你手边使用了哪些人工智能设备？人工智能在生活中还有哪些应用？",
   "q_vn": "(课前思考 2) Em đang dùng những thiết bị trí tuệ nhân tạo nào? AI còn có những ứng dụng nào trong cuộc sống?",
   "hint": "Kể thiết bị của mình (điện thoại: trợ lý giọng nói, dịch ảnh, nhận diện khuôn mặt; loa thông minh) → 与此同时 mở rộng sang ứng dụng xã hội (y tế, giao thông, giáo dục)",
   "sample": "我每天都离不开手机里的人工智能：用人脸识别解锁，用语音助手定闹钟，看不懂的中文菜单拍张照片就能翻译。我家还有一个智能音箱，我做饭的时候顺便让它放音乐、报天气。与此同时，人工智能还被用在医疗、交通和教育领域，比如帮医生看片子、帮城市管理红绿灯、帮学生批改作文。",
   "sample_vn": "Ngày nào em cũng không thể thiếu AI trong điện thoại: mở khoá bằng nhận diện khuôn mặt, đặt báo thức bằng trợ lý giọng nói, thực đơn tiếng Trung đọc không hiểu thì chụp ảnh là dịch được. Nhà em còn có một chiếc loa thông minh, lúc nấu cơm em tiện thể bảo nó mở nhạc, báo thời tiết. Cùng lúc đó, AI còn được dùng trong y tế, giao thông và giáo dục, ví dụ giúp bác sĩ đọc phim, giúp thành phố điều khiển đèn giao thông, giúp học sinh chấm bài văn.",
   "note": "Dùng 顺便 (điểm 2), 与此同时 (điểm 3); từ 识别 (顶石 Bài 10)."
  },
  {
   "q_zh": "你对人工智能技术发展有没有担心？",
   "q_vn": "(课前思考 3) Em có lo lắng gì về sự phát triển của công nghệ trí tuệ nhân tạo không?",
   "hint": "Nêu 1–2 nỗi lo cụ thể (mất việc, lộ thông tin, phụ thuộc máy) → cân nhắc: có lo nhưng không bi quan → kết bằng 杞人忧天 / 造福于",
   "sample": "说实话，我有一些担心。人工智能愈发强大，一些重复性的工作很可能会被它取而代之；与此同时，我们的个人信息也越来越容易被收集。不过我觉得没必要太悲观，过分担心机器统治人类，多少有点儿杞人忧天。关键在于人类要制定好规则，让技术真正造福于人类。",
   "sample_vn": "Nói thật, em có chút lo. AI ngày càng mạnh, một số công việc lặp đi lặp lại rất có thể sẽ bị nó thay thế; cùng lúc đó, thông tin cá nhân của chúng ta cũng ngày càng dễ bị thu thập. Nhưng em nghĩ không cần quá bi quan, lo quá mức chuyện máy móc thống trị loài người thì ít nhiều là lo bò trắng răng. Mấu chốt là con người phải đặt ra quy tắc tốt, để công nghệ thật sự mang lại lợi ích cho con người.",
   "note": "Dùng 愈发, 取而代之, 杞人忧天, 造福于 (điểm 8, 9, thành ngữ 5, 6); ôn 关键在于 (顶石 Bài 2)."
  },
  {
   "q_zh": "一些电商会根据客户表现出的喜好或者购买记录等数据来调整页面广告，精准推荐购物。有人认为这是大数据发展的大势所趋，便利了商家和消费者，提高买卖效率，应该鼓励。但也有人认为这种行为未经用户许可，窥探用户隐私，容易造成隐私泄露，应该抵制。对此你怎么看？",
   "q_vn": "(话题二 · 1) Một số sàn thương mại điện tử dựa vào sở thích, lịch sử mua hàng của khách để điều chỉnh quảng cáo, đề xuất mua sắm “trúng đích”. Có người cho đây là xu thế tất yếu của dữ liệu lớn, tiện cho cả người bán lẫn người mua, nâng hiệu suất mua bán, nên khuyến khích. Nhưng có người cho rằng việc này không được người dùng cho phép, dòm ngó riêng tư, dễ gây lộ thông tin, nên tẩy chay. Em nghĩ sao?",
   "hint": "Lập luận hai chiều như bài viết: thừa nhận tiện lợi (精准推荐) → 设问: nhưng ai cho phép? → hai mối lo: không xin phép, lộ thông tin → kết luận: không cấm, nhưng phải 经用户许可 và cho người dùng quyền tắt",
   "sample": "我觉得不能简单地说鼓励还是抵制。精准推荐确实很方便，我刚搜过运动鞋，首页就出现了好几款合适的，省了不少时间。可问题是，这些数据是谁允许他们收集的？很多用户根本不知道自己的浏览记录被分析了，也就是说，便利是用隐私换来的。所以我的看法是：可以推荐，但必须先经过用户许可，而且要让用户随时可以关闭这个功能。",
   "sample_vn": "Em nghĩ không thể nói đơn giản là khuyến khích hay tẩy chay. Đề xuất trúng đích quả thật rất tiện, em vừa tìm giày thể thao thì trang chủ đã hiện ra mấy mẫu phù hợp, đỡ được khối thời gian. Nhưng vấn đề là ai cho phép họ thu thập những dữ liệu này? Nhiều người dùng hoàn toàn không biết lịch sử duyệt web của mình bị phân tích, nói cách khác, sự tiện lợi được đổi bằng quyền riêng tư. Nên quan điểm của em là: có thể đề xuất, nhưng phải được người dùng cho phép trước, và phải để người dùng tắt chức năng này bất cứ lúc nào.",
   "note": "Áp dụng đúng 4 bước 正反论证 của 写作二; dùng 也就是说 (điểm 4); từ 精准, 推荐 của bài."
  },
  {
   "q_zh": "“20-30岁、瓜子脸、白皮肤、长发……喜好菜品牛羊肉、海鲜……”，近日海底捞给客户“打标签”冲上热搜，曝光图片显示，海底捞会员系统中会对顾客进行信息备注，包括年龄、身高、体貌特征、个人喜好和个性化需求等信息，引发网友广泛议论。对此海底捞回应，有个性化备注才有个性化服务。对此你怎么看？",
   "q_vn": "(话题二 · 2) “20–30 tuổi, mặt trái xoan, da trắng, tóc dài… thích món thịt bò cừu, hải sản…” — chuyện chuỗi lẩu 海底捞 “gắn nhãn” khách hàng lên top tìm kiếm: ảnh bị lộ cho thấy hệ thống hội viên ghi chú tuổi, chiều cao, đặc điểm ngoại hình, sở thích, nhu cầu riêng của khách, gây bàn tán rộng rãi. 海底捞 đáp lại: có ghi chú cá nhân hoá thì mới có phục vụ cá nhân hoá. Em nghĩ sao?",
   "hint": "Phân biệt hai loại thông tin: sở thích món ăn (phục vụ tốt hơn — chấp nhận được) và ngoại hình (mặt trái xoan, da trắng — không liên quan đến phục vụ, dễ gây khó chịu) → 设问: khách có biết không? → kết: thông tin phải 必要 + 公开 + được bảo vệ",
   "sample": "我觉得要区分两种信息。记下顾客爱吃什么、对什么过敏，确实能让服务更贴心，这一点我能接受。可是“瓜子脸、白皮肤”这样的外貌描述，跟吃火锅有什么关系呢？顾客本人知道自己被这样“打标签”吗？如果不知道，那就未免太不尊重人了。我认为商家收集信息应该只收集必要的部分，事先告诉顾客，并且保证这些信息不会泄露。",
   "sample_vn": "Em nghĩ phải phân biệt hai loại thông tin. Ghi lại khách thích ăn gì, dị ứng với gì thì quả thật giúp phục vụ chu đáo hơn, điểm này em chấp nhận được. Nhưng những mô tả ngoại hình như “mặt trái xoan, da trắng” thì liên quan gì đến chuyện ăn lẩu? Bản thân khách có biết mình bị “gắn nhãn” như vậy không? Nếu không biết thì như vậy e là quá thiếu tôn trọng người khác. Em cho rằng doanh nghiệp chỉ nên thu thập phần thông tin cần thiết, báo trước cho khách và bảo đảm thông tin không bị lộ.",
   "note": "Câu hỏi tu từ (设问) để chuyển ý; ôn 未免 (顶石 Bài 1). Nói về một doanh nghiệp có thật: chỉ bàn trên những gì đề bài nêu, không thêm chi tiết mình không chắc."
  },
  {
   "q_zh": "辩论题：名人隐私权该不该受保护？",
   "q_vn": "(针锋相对 · 辩题二) Đề tranh biện: Quyền riêng tư của người nổi tiếng có nên được bảo vệ không? (Sách dẫn vụ việc của diễn viên 翟天临 gây tranh cãi trên mạng. Lưu ý: sách in nhầm nhãn thành “辩题一”.)",
   "hint": "Chọn một phía. Phía “nên bảo vệ”: người nổi tiếng cũng là người, đời sống gia đình, sức khoẻ, con cái không phải chuyện công chúng → Phía “không cần bảo vệ như người thường”: họ hưởng lợi từ sự chú ý, những gì liên quan đến lợi ích công cộng (bằng cấp, thuế, phát ngôn) phải chịu giám sát → có thể kết bằng ranh giới: 公共利益 vs 私人生活",
   "sample": "我方认为，名人的隐私权应该受到保护，但保护是有边界的。名人首先是普通人，他们的家庭、健康、孩子的生活，跟公众利益没有关系，不应该被随意曝光。但是，凡是涉及公共利益的事情，比如学历是否真实、是否依法纳税，名人就必须接受社会监督，这不是窥探隐私，而是公众的知情权。也就是说，私人生活要保护，公共责任不能逃避。",
   "sample_vn": "Phía chúng tôi cho rằng quyền riêng tư của người nổi tiếng nên được bảo vệ, nhưng sự bảo vệ có giới hạn. Người nổi tiếng trước hết là người bình thường, gia đình, sức khoẻ, cuộc sống của con cái họ không liên quan đến lợi ích công chúng, không nên bị tuỳ tiện phơi bày. Nhưng hễ là việc liên quan đến lợi ích công cộng, như bằng cấp có thật không, có nộp thuế đúng luật không, thì người nổi tiếng phải chịu sự giám sát của xã hội — đó không phải dòm ngó riêng tư mà là quyền được biết của công chúng. Nói cách khác, đời tư cần bảo vệ, còn trách nhiệm công thì không được trốn tránh.",
   "note": "Mở đầu tranh biện bằng 我方认为; dùng 凡是……就…… và 也就是说 (điểm 4) để chốt ranh giới. Khi nhắc người thật chỉ dùng thông tin sách nêu, không phán xét thêm."
  }
 ]
};

var listenExamData = {
 "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Sách 顶石 không có file nghe nên máy đọc thay: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 11 (机器人医生、人工智能与医疗)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "听说你爸爸去医院复查了，结果怎么样？"
    },
    {
     "sp": "男",
     "zh": "医生说就是一个良性的小肿瘤，做个局部麻醉的小手术就行了。"
    }
   ],
   "q": "关于男的的爸爸，可以知道什么？",
   "qvn": "Về bố của người đàn ông, có thể biết điều gì?",
   "opts": [
    "得了癌症晚期",
    "需要做一个小手术",
    "已经无药可救了",
    "要做好几次化疗"
   ],
   "ans": 1,
   "why": "良性的小肿瘤 + 局部麻醉的小手术就行了 → chỉ cần một tiểu phẫu.",
   "words": [
    "肿瘤",
    "局部"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "这家医院的人工智能系统真有那么神吗？"
    },
    {
     "sp": "女",
     "zh": "可不是，片子拍完不到一分钟，诊断结果就出来了，比我们科的老医生还快。"
    }
   ],
   "q": "女的认为人工智能系统怎么样？",
   "qvn": "Người phụ nữ cho rằng hệ thống AI thế nào?",
   "opts": [
    "速度很快",
    "经常出错",
    "价格太贵",
    "不如老医生"
   ],
   "ans": 0,
   "why": "不到一分钟 + 比老医生还快 → rất nhanh.",
   "words": [
    "神"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "王教授这周出诊吗？我想挂他的号。"
    },
    {
     "sp": "男",
     "zh": "他这周在外地开会，下周二才回来，你下周二上午再来吧。"
    }
   ],
   "q": "女的想做什么？",
   "qvn": "Người phụ nữ muốn làm gì?",
   "opts": [
    "去外地开会",
    "请王教授吃饭",
    "挂王教授的号看病",
    "给王教授打电话"
   ],
   "ans": 2,
   "why": "挂他的号 = lấy số khám của ông ấy.",
   "words": [
    "出诊"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "你去药店的时候，顺便帮我买一盒感冒药吧。"
    },
    {
     "sp": "女",
     "zh": "行，不过这种药不能空腹吃，你记得饭后再吃。"
    }
   ],
   "q": "关于感冒药，女的提醒了什么？",
   "qvn": "Về thuốc cảm, người phụ nữ nhắc điều gì?",
   "opts": [
    "要饭后吃",
    "一天只能吃一次",
    "不能和水一起吃",
    "要睡前吃"
   ],
   "ans": 0,
   "why": "不能空腹吃 + 饭后再吃 → uống sau bữa ăn.",
   "words": [
    "顺便"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "你说以后机器人会不会把医生都取代了？"
    },
    {
     "sp": "男",
     "zh": "我看你是杞人忧天。看病不只是开药，医生的关心和交流，机器可做不到。"
    }
   ],
   "q": "男的是什么态度？",
   "qvn": "Người đàn ông có thái độ gì?",
   "opts": [
    "也很担心",
    "认为没有必要担心",
    "认为机器人比医生好",
    "不知道怎么回答"
   ],
   "ans": 1,
   "why": "杞人忧天 = lo thừa → không cần lo.",
   "words": [
    "杞人忧天",
    "取代"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "我觉得这个方案的第三条应该改一改。"
    },
    {
     "sp": "女",
     "zh": "英雄所见略同！我刚才也想说这一条不太妥当。"
    }
   ],
   "q": "女的对男的的意见是什么态度？",
   "qvn": "Người phụ nữ có thái độ gì với ý kiến của người đàn ông?",
   "opts": [
    "完全反对",
    "跟他的看法一样",
    "觉得无所谓",
    "没听明白"
   ],
   "ans": 1,
   "why": "英雄所见略同 = tư tưởng lớn gặp nhau → cùng ý kiến.",
   "words": [
    "英雄所见略同"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói.",
 "items": [
  {
   "scene": "Bà nội lo lắng vì nghe nói bệnh viện sắp dùng robot khám bệnh.",
   "a": {
    "sp": "Bà nội",
    "zh": "听说以后看病都是机器人了，机器哪懂得看病啊？",
    "vn": "Nghe nói sau này đi khám toàn là robot, máy móc thì biết gì mà khám bệnh?"
   },
   "need": [
    "Dùng 杞人忧天 hoặc 但愿",
    "Giải thích robot chỉ là trợ thủ"
   ],
   "sample": "奶奶，您这是杞人忧天了。机器人只是医生的得力助手，最后拿主意的还是医生。",
   "sampleVn": "Bà ơi, bà lo bò trắng răng rồi. Robot chỉ là trợ thủ đắc lực của bác sĩ, người quyết định cuối cùng vẫn là bác sĩ.",
   "tip": "An ủi người lớn tuổi: 您 + 杞人忧天 + giải thích nhẹ nhàng; dùng 得力助手 (từ 15).",
   "samplePy": "Nǎinai, nín zhè shì qǐrén-yōutiān le. Jīqìrén zhǐshì yīshēng de délì zhùshǒu, zuìhòu ná zhǔyi de háishi yīshēng."
  },
  {
   "scene": "Đồng nghiệp đi họp ở Hà Nội; em muốn nhờ mua đặc sản.",
   "a": {
    "sp": "Đồng nghiệp",
    "zh": "我明天去河内开会，后天就回来。",
    "vn": "Mai tôi ra Hà Nội họp, ngày kia về rồi."
   },
   "need": [
    "Dùng 顺便",
    "Nhờ một việc nhỏ, lịch sự"
   ],
   "sample": "那太好了，你开完会要是有时间，能不能顺便帮我带两盒绿豆糕回来？",
   "sampleVn": "Hay quá, họp xong nếu có thời gian, anh tiện thể mua giúp tôi hai hộp bánh đậu xanh mang về được không?",
   "tip": "Nhờ vả lịch sử: 要是有时间 + 能不能顺便帮我…….",
   "samplePy": "Nà tài hǎo le, nǐ kāiwán huì yàoshi yǒu shíjiān, néng bu néng shùnbiàn bāng wǒ dài liǎng hé lǜdòugāo huílai?"
  },
  {
   "scene": "Bạn kể: chỉ trong một tháng, kênh video của bạn ấy đã có mười vạn người theo dõi.",
   "a": {
    "sp": "Bạn",
    "zh": "我的视频频道开了一个月，已经有十万个粉丝了！",
    "vn": "Kênh video của mình mở được một tháng mà đã có mười vạn người theo dõi rồi!"
   },
   "need": [
    "Dùng 短短……就……",
    "Dùng 不可思议 hoặc 令人惊叹"
   ],
   "sample": "短短一个月就有十万个粉丝？简直不可思议！你是怎么做到的？",
   "sampleVn": "Mới một tháng đã có mười vạn người theo dõi? Thật khó tin! Cậu làm cách nào vậy?",
   "tip": "短短 + thời gian + 就 nhấn mạnh tốc độ; 不可思议 thể hiện kinh ngạc.",
   "samplePy": "Duǎnduǎn yí ge yuè jiù yǒu shíwàn ge fěnsī? Jiǎnzhí bùkě-sīyì! Nǐ shì zěnme zuòdào de?"
  },
  {
   "scene": "Trong buổi họp nhóm, bạn đề xuất đúng phương án em định nói.",
   "a": {
    "sp": "Bạn cùng nhóm",
    "zh": "我觉得我们应该先做一个问卷调查，再决定报告的题目。",
    "vn": "Mình nghĩ chúng ta nên làm một bảng khảo sát trước, rồi mới quyết định đề tài báo cáo."
   },
   "need": [
    "Dùng 英雄所见略同",
    "Bổ sung một ý của mình"
   ],
   "sample": "英雄所见略同！我也是这么想的。另外，问卷的问题最好不超过十个，这样大家才愿意认真填。",
   "sampleVn": "Tư tưởng lớn gặp nhau! Mình cũng nghĩ thế. Thêm nữa, bảng hỏi tốt nhất không quá mười câu, như vậy mọi người mới chịu điền nghiêm túc.",
   "tip": "Đồng tình vui vẻ bằng thành ngữ, rồi thêm ý để cuộc trao đổi tiếp tục.",
   "samplePy": "Yīngxióng suǒjiàn lüètóng! Wǒ yě shì zhème xiǎng de. Lìngwài, wèn juàn de wèntí zuìhǎo bù chāoguò shí ge, zhèyàng dàjiā cái yuànyì rènzhēn tián."
  },
  {
   "scene": "Bạn hỏi em: AI có thay thế được giáo viên không?",
   "a": {
    "sp": "Bạn",
    "zh": "你觉得以后老师会不会被人工智能取代？",
    "vn": "Cậu nghĩ sau này giáo viên có bị AI thay thế không?"
   },
   "need": [
    "Dùng 取而代之 (không mang tân ngữ)",
    "Dùng 也就是说 hoặc 与此同时"
   ],
   "sample": "我觉得老师不会被取而代之。人工智能可以批改作业、回答问题，与此同时，老师就有更多时间关心每个学生了。",
   "sampleVn": "Mình nghĩ giáo viên sẽ không bị thay thế. AI có thể chấm bài, trả lời câu hỏi; cùng lúc đó, giáo viên sẽ có thêm thời gian quan tâm từng học sinh.",
   "tip": "被 + 取而代之 ở cuối vế; 与此同时 nối mặt tích cực.",
   "samplePy": "Wǒ juéde lǎoshī bú huì bèi qǔ'érdàizhī. Réngōng zhìnéng kěyǐ pīgǎi zuòyè, huídá wèntí, yǔ cǐ tóngshí, lǎoshī jiù yǒu gèng duō shíjiān guānxīn měi ge xuésheng le."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài khoá là bài báo nên dùng nhiều từ văn viết (甚为, 愈发, 造福于, 倾力打造, N之adj), xen vài câu khẩu ngữ để sinh động (简直神了, 比医生还医生, 跑了趟美国). Học cách chọn từ theo hoàn cảnh nhé.",
 "items": [
  {
   "scene": "Em viết bản tin cho trang web bệnh viện.",
   "a": "该院引进的人工智能诊断系统令专家们甚为惊叹。",
   "b": "医院买的那个机器太厉害了，医生们都看傻了。",
   "better": "a",
   "why": "Bản tin dùng văn viết: 该院, 引进, 甚为惊叹. Câu b là khẩu ngữ (太厉害了, 看傻了)."
  },
  {
   "scene": "Em nhắn tin cho bạn thân sau khi thử app chẩn đoán qua ảnh.",
   "a": "这个应用拍张照片就能看出是什么病，简直神了！",
   "b": "该应用可通过图像识别技术对疾病进行精准判断。",
   "better": "a",
   "why": "Nhắn tin với bạn thân → khẩu ngữ sinh động 简直神了. Câu b giống giới thiệu sản phẩm."
  },
  {
   "scene": "Em viết kết luận cho bài luận về trí tuệ nhân tạo.",
   "a": "随着技术不断突破，人工智能将愈发强大，但它终究应当造福于人类。",
   "b": "技术越来越牛，AI会越来越厉害，不过还是得对人好。",
   "better": "a",
   "why": "Bài luận dùng 愈发, 造福于, 终究 trang trọng. Câu b quá khẩu ngữ (牛, 厉害, 对人好)."
  },
  {
   "scene": "Em an ủi mẹ đang lo con một mình ở nước ngoài.",
   "a": "妈，您别杞人忧天了，我在这儿吃得好睡得好。",
   "b": "母亲大人不必过虑，儿在此处一切安好。",
   "better": "a",
   "why": "Nói với mẹ hằng ngày dùng khẩu ngữ ấm áp. Câu b văn vẻ như thư thời xưa, nghe xa cách."
  },
  {
   "scene": "Em viết đoạn giới thiệu một sản phẩm mới trong báo cáo công ty.",
   "a": "这款新产品由公司研发团队历时三年倾力打造。",
   "b": "这个新东西是我们组的人花了三年弄出来的。",
   "better": "a",
   "why": "Báo cáo, giới thiệu sản phẩm dùng 历时, 倾力打造. Câu b khẩu ngữ (东西, 弄出来)."
  },
  {
   "scene": "Em nói chuyện với bạn về một ông bác trong xóm sống rất giản dị.",
   "a": "隔壁那位大爷的生活比和尚还和尚，一年到头就那两件衣服。",
   "b": "邻居老人的生活方式之简朴，令人甚为感叹。",
   "better": "a",
   "why": "Chuyện phiếm với bạn → 比 N 还 N (khẩu ngữ, hài hước). Câu b dùng 之 + adj, 甚为 — quá trang trọng cho câu chuyện phiếm."
  }
 ]
};

var retellData = {
 "intro": "Kể lại nội dung bài khoá bằng lời của em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý, bấm ghi âm rồi nói liền một mạch khoảng 2–3 phút, dùng các từ gợi ý.",
 "outline": [
  {
   "step": "沃森是谁？它在中国做了什么？以前有过什么成绩？",
   "cue": "机器人医生 · 第一次在中国亮相 · 为20多位患者义诊 · 印度：无药可救的晚期患者 · 日本：10分钟确诊罕见白血病 · 医学权威甚为惊叹",
   "words": [
    "亮相",
    "义诊",
    "癌症",
    "无药可救",
    "确诊",
    "罕见",
    "白血病",
    "精准",
    "权威",
    "甚为",
    "惊叹"
   ]
  },
  {
   "step": "这次“出诊”有哪些医生参与？对他们来说意味着什么？",
   "cue": "5位资深主任医生的得力助手 · 肿瘤科、普外科、心胸外科 · 从医生涯中破天荒的经历",
   "words": [
    "出诊",
    "资深",
    "得力",
    "肿瘤",
    "心胸",
    "科室",
    "从医",
    "生涯",
    "破天荒"
   ]
  },
  {
   "step": "吴尘轩和沃森是怎么一起为胃癌患者看病的？",
   "cue": "胃癌局部晚期 · 多年临床经验 · 把病理数据“讲述”给沃森 · 不到10秒 · 分析单 · 庞大的数据库 · 翻阅300份杂志、200余种教科书、1500多万页资料 · 顺便翻译成中文",
   "words": [
    "局部",
    "临床",
    "病理",
    "不可思议",
    "庞大",
    "数据库",
    "翻阅",
    "顺便"
   ]
  },
  {
   "step": "沃森的方案和吴尘轩的判断一样吗？两人依据的有什么不同？",
   "cue": "通过化疗缩小肿瘤再手术 · 赞许地点头 · 闪烁的绿色条目 · 英雄所见略同 · 经验 vs 大数据 · 与此同时：用药、建议、参考文献 · 也就是说：精准评估",
   "words": [
    "化疗",
    "赞许",
    "闪烁",
    "条目",
    "英雄所见略同",
    "文献",
    "精准"
   ]
  },
  {
   "step": "沃森的效率怎么样？它是由谁打造的？",
   "cue": "短短两个小时 · 20多位患者 · 反应之快 · 标示橙色和红色：谨慎使用、不推荐使用 · IBM + 纪念斯隆-凯特琳癌症中心倾力打造 · 通过执业医师资格评定考试 · 比医生还医生 · 难以企及 · 记忆力 · 望尘莫及",
   "words": [
    "短短",
    "标示",
    "谨慎",
    "推荐",
    "倾力",
    "打造",
    "评定",
    "企及",
    "记忆力",
    "望尘莫及"
   ]
  },
  {
   "step": "人们有什么担心？作者怎么看？",
   "cue": "科技不断突破 · “大脑”愈发强大 · 人类医生被取而代之？ · 但愿只是杞人忧天 · 技术由人类发明并造福于人类",
   "words": [
    "愈发",
    "取而代之",
    "但愿",
    "杞人忧天",
    "造福"
   ]
  }
 ],
 "checklist": [
  "Kể đủ 6 phần theo đúng trình tự bài báo chưa (Watson là ai → ê-kíp bác sĩ → ca bệnh ung thư dạ dày → so sánh hai phán đoán → hiệu suất và “lai lịch” → nỗi lo và thái độ tác giả)?",
  "Có dùng đúng các con số then chốt (2015 / 2 tuổi, 20多位患者, 5位主任医生, 不到10秒, 300份杂志 / 200余种教科书 / 1500多万页, 短短两个小时) không?",
  "Đã dùng ít nhất 4 điểm ngữ pháp (甚为, 顺便, 与此同时, 也就是说, 短短, N之adj, 比N还N, 愈发, 造福于) chưa?",
  "Có dùng ít nhất 3 thành ngữ (无药可救, 破天荒, 不可思议, 英雄所见略同, 取而代之, 杞人忧天) không?",
  "Có nêu được thái độ của tác giả ở câu cuối (但愿……杞人忧天，毕竟……) không?",
  "Có kể bằng LỜI MÌNH, nói liền mạch, không đọc thuộc lòng không?"
 ]
};

// ══════════════════════════════════════════
// SGK · 趁热打铁 (tr. PDF 153–154) — sách KHÔNG có đáp án: đáp án tự giải, cô giáo duyệt
// ══════════════════════════════════════════
var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 一）",
  "vn": "Dùng các từ cho sẵn điền vào chỗ trống. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "tu": [
   "确诊",
   "甚为",
   "望尘莫及",
   "谨慎",
   "罕见",
   "亮相",
   "权威",
   "取而代之"
  ],
  "cau": [
   {
    "s": "这是成都熊猫宝宝的最新照片，它们已经为十一黄金周的初次＿＿做好了准备。",
    "dap": [
     "亮相"
    ],
    "giai": "初次亮相 = lần đầu ra mắt công chúng (sách: 首次亮相). Các bé gấu trúc chuẩn bị “ra mắt” du khách dịp nghỉ lễ Quốc khánh 1/10 (十一黄金周)."
   },
   {
    "s": "在地质博物馆中，我见到许多世间＿＿的奇石珍宝。",
    "dap": [
     "罕见"
    ],
    "giai": "世间罕见的 + N = trên đời hiếm thấy; làm định ngữ cho 奇石珍宝 (đá lạ, của quý)."
   },
   {
    "s": "老师在小学生心目中地位非常高，所以他们的一言一行都应该非常＿＿。",
    "dap": [
     "谨慎"
    ],
    "giai": "一言一行 + 谨慎 = lời nói việc làm phải thận trọng (đúng lời giải nghĩa của sách: 注意……自己的言行). Có 非常 phía trước nên cần một tính từ → 谨慎."
   },
   {
    "s": "经过反复的检测，他被＿＿为新冠阳性。",
    "dap": [
     "确诊"
    ],
    "giai": "被确诊为 + kết quả / tên bệnh: được xác định là dương tính với COVID (新冠). 经过检测 → 确诊, đúng ví dụ của sách “经过检查，确诊为肺炎”."
   },
   {
    "s": "电子时代，固定电话已经逐渐被淘汰，＿＿的是手机。",
    "dap": [
     "取而代之"
    ],
    "giai": "……被淘汰，取而代之的是 + cái mới — khung câu của thành ngữ 5 (giống ví dụ “许多落后工艺被淘汰，取而代之的是先进的新工艺”)."
   },
   {
    "s": "很多资深HR认为：面试时，言行举止＿＿关键。",
    "dap": [
     "甚为"
    ],
    "giai": "甚为 + 关键 = hết sức quan trọng (phó từ văn viết đứng trước tính từ hai âm tiết, điểm ngữ pháp 1). Câu thiếu phó từ chỉ mức độ trước 关键."
   },
   {
    "s": "怎样培养学生不惧＿＿，勇于表达，这是现代教育讨论的核心话题。",
    "dap": [
     "权威"
    ],
    "giai": "不惧权威 = không sợ người có uy tín / không e dè trước “người đầu ngành”; đối ứng với 勇于表达 (dám bày tỏ ý kiến)."
   },
   {
    "s": "他表现得太优异了，让其余参赛者＿＿。",
    "dap": [
     "望尘莫及"
    ],
    "giai": "望尘莫及 (ôn thành ngữ 顶石 Bài 4): chỉ thấy bụi của người đi trước mà không đuổi kịp → những thí sinh khác không thể sánh bằng. Bài khoá cũng dùng: 对于任何一个人类医生来说，几乎都是望尘莫及的."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "单项选择（趁热打铁 二）",
  "vn": "Chọn một đáp án đúng. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "cau": [
   {
    "s": "张大千先生在书画上的杰出成就，令人难以（　）。",
    "opts": [
     "权威",
     "赞许",
     "企及",
     "资深"
    ],
    "ans": 2,
    "giai": "难以企及 là cụm cố định (sách: 企及 — 难以～): thành tựu thư hoạ xuất sắc của Trương Đại Thiên khiến người khác khó lòng sánh kịp. 权威 / 资深 không đứng sau 难以 làm động từ; 难以赞许 không hợp nghĩa “thành tựu xuất sắc”."
   },
   {
    "s": "在自然科学（　），数学是最重要的基础学科。",
    "opts": [
     "领域",
     "界限",
     "范围",
     "规模"
    ],
    "ans": 0,
    "giai": "在……领域 = trong lĩnh vực … (bài khoá: 癌症治疗领域). 界限 = ranh giới; 范围 phải nói 在……范围内; 规模 = quy mô — đều không hợp."
   },
   {
    "s": "团队终于突破了技术难关，新研制的无人机可以实现GPS（　）定位。",
    "opts": [
     "精准",
     "明确",
     "精细",
     "正确"
    ],
    "ans": 0,
    "giai": "精准定位 là kết hợp cố định (sách: 精准 — ～定位). 明确 = rõ ràng (mục tiêu, thái độ); 精细 = tinh xảo, tỉ mỉ (tay nghề, chế tác); 正确 = đúng (đáp án, quan điểm)."
   },
   {
    "s": "面对巨大的市场商机，一个成熟的领导者要（　）决断，切不可冲动行事。",
    "opts": [
     "谨慎",
     "细致",
     "细心",
     "严谨"
    ],
    "ans": 0,
    "giai": "谨慎决断 = quyết định một cách thận trọng, đối lập trực tiếp với 冲动行事 (hành động bốc đồng). 细致 / 细心 = tỉ mỉ, cẩn thận trong việc nhỏ; 严谨 = chặt chẽ, nghiêm cẩn (thái độ khoa học, văn phong) — không đi với 决断."
   },
   {
    "s": "他花费七年时间（　）的新服饰品牌，一上市就受到追捧。",
    "opts": [
     "打造",
     "创造",
     "制造",
     "营造"
    ],
    "ans": 0,
    "giai": "打造 + 品牌 (词语搭配 của sách: 打造品牌, 打造优质品牌). 创造 đi với 奇迹 / 纪录 / 条件; 制造 đi với sản phẩm cụ thể (制造汽车) hoặc 制造麻烦; 营造 đi với 气氛 / 环境."
   }
  ]
 },
 {
  "kieu": "gx",
  "de": "用所给的词语和句型回答问题（趁热打铁 三）",
  "vn": "Dùng từ ngữ và mẫu câu cho sẵn trả lời câu hỏi. Đây là câu hỏi mở — sách không in đáp án; dưới đây là câu trả lời mẫu, em diễn đạt khác vẫn được nếu dùng đúng cấu trúc.",
  "cau": [
   {
    "s": "在你看来，未来哪些职业会被人工智能取代？",
    "tu": "比N还／更N",
    "dap": "在我看来，未来像翻译、收银员、司机这样重复性强的职业很可能会被人工智能取代。现在的翻译软件几秒钟就能翻完一整篇文章，有时候比翻译还翻译；有的自动驾驶汽车简直比老司机还老司机，既不会疲劳，也不会分心。",
    "giai": "Nêu nghề cụ thể + lý do; 比 N 还 N phải lặp CÙNG một danh từ (比翻译还翻译, 比老司机还老司机). Có thể ôn 取而代之 (thành ngữ 5)."
   },
   {
    "s": "人工智能在生活中的应用有哪些？",
    "tu": "与此同时……",
    "dap": "人工智能在生活中的应用越来越多。比如手机里的语音助手可以帮我们查天气、定闹钟，购物网站能根据我们的喜好精准推荐商品。与此同时，人工智能还走进了医院，像沃森这样的机器人医生能帮助医生诊断疾病，大大提高了诊疗效率。",
    "giai": "Liệt kê ứng dụng đời thường trước, rồi 与此同时 + 还 bổ sung một lĩnh vực khác (y tế, như bài khoá)."
   },
   {
    "s": "人工智能医生和人类医生相比有哪些优势？",
    "tu": "短短……，甚为……",
    "dap": "人工智能医生最大的优势是速度快、诊断准。短短两个小时，沃森就为20多位患者制定了诊疗方案，其速度让医学权威们甚为惊叹。此外，它的记忆力超强，能在庞大的数据库里翻阅上千万页资料，把风险降到最低。",
    "giai": "Dùng số liệu của bài khoá: 短短两个小时 + 20多位患者; 甚为 + 惊叹 (điểm 1, điểm 5)."
   },
   {
    "s": "线上教育是否能够创造新的就业机会？",
    "tu": "愈发……",
    "dap": "我认为能。随着网络技术的发展，线上教育愈发普及，它不仅需要大量的网课老师，还需要课程设计师、技术支持人员和在线辅导员等新岗位。也就是说，线上教育在改变学习方式的同时，也创造了不少新的就业机会。",
    "giai": "Nêu quan điểm → 随着…… + 愈发 + tính từ (điểm 8) → ví dụ nghề mới → 也就是说 chốt lại (điểm 4)."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 四）",
  "vn": "Dùng các từ cho sẵn điền vào đoạn văn về “AI + chẩn đoán hình ảnh y khoa”. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải. (Sách in “在一众疗服务中”, thiếu chữ 医 — đã sửa thành 医疗服务.)",
  "tu": [
   "庞大",
   "倾力",
   "造福",
   "时空",
   "得力",
   "识别",
   "愈发"
  ],
  "cau": [
   {
    "s": "在医学影像诊断中，人工智能（AI）技术已成为医生的＿＿助手。“AI+医学影像”技术在一众医疗服务中率先得到应用。随着科技的不断进步，医学影像的采集＿＿便利和精准，",
    "dap": [
     "得力",
     "愈发"
    ],
    "giai": "① 得力助手 (词语 của bài: 得力 — ～助手; bài khoá: 资深主任医生的得力助手). ② 随着…… + 愈发 + 便利和精准 (điểm 8: có tiền đề “khoa học tiến bộ” → mức độ tăng thêm)."
   },
   {
    "s": "加上＿＿的数据库突破了＿＿障碍，使得医学影像处理和＿＿的技术逐渐成熟。未来，在企业与医院、医生的＿＿合作之下，“AI+医学影像”技术的发展必将＿＿更多患者。",
    "dap": [
     "庞大",
     "时空",
     "识别",
     "倾力",
     "造福"
    ],
    "giai": "③ 庞大的数据库 (bài khoá: 在庞大的数据库里). ④ 突破时空障碍 = vượt qua rào cản không gian – thời gian (bài khoá: 网络时空). ⑤ 处理和识别 = xử lý và nhận dạng hình ảnh (识别 — từ mới của 顶石 Bài 10). ⑥ 倾力合作 = dốc sức hợp tác (倾力 + V). ⑦ 造福 + 患者 (điểm 9: tân ngữ là người được hưởng lợi)."
   }
  ]
 }
];

