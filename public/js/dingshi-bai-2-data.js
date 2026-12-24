// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 2: 学区房情结怎么破？ (Làm sao gỡ được “cơn sốt” nhà khu trường điểm?)
// 第1单元 教育篇 · 课文二 · Nguồn: 顶石中文 高级汉语综合教程 (tr. PDF 14–24; 学以致用 tr. 37–44: 话题二, 写作二)
// 40 từ mới (* = từ mở rộng) · 11 điểm 重点句型与词汇 + 7 成语 · 4 phần 趁热打铁
// Ôn xoáy ốc: ví dụ và bài tập lồng ngữ pháp 顶石 Bài 1 (按说, 未免, 换一个角度, 不只是……更是……, 历来, 稍稍, 偏偏, 反倒, 并非, 无论如何……都, 相反的是, 莫名其妙, 费尽心机) và HSK 5–6
// SINH bằng script từ bản soạn — sách không có đáp án: mọi đáp án là đáp án tự giải
// ══════════════════════════════════════════

var vocabData = [
 {
  "zh": "学区",
  "py": "xuéqū",
  "pos": "Danh từ",
  "vn": "khu tuyển sinh của trường, học khu",
  "hv": "học khu",
  "em": "🗺️",
  "explain": [
   "Khu vực quản lý được chia ra theo sự phân bố của các trường tiểu học, THCS, để học sinh đi học thuận tiện và để quản lý trường (为了便于学生上学和对学校的业务领导……). Nhà ở thuộc khu nào thì con được học trường của khu đó — gần với “tuyến tuyển sinh, đúng tuyến” ở Việt Nam.",
   "Từ ghép quan trọng của bài: 学区房 = nhà nằm trong khu tuyển sinh của trường tốt (nhà “khu trường điểm”); 好学区 / 坏学区 = khu có trường tốt / trường kém."
  ],
  "usage": "Hay gặp: 学区房, 好学区, 所属学区, 划分学区, 在……学区. (từ mở rộng *)",
  "collo": [
   "学区房",
   "好学区",
   "所属学区",
   "划分学区"
  ],
  "exList": [
   {
    "zh": "中国的学区房是好学区带动了高房价，而外国的学区房是高房价带动了好学区。",
    "vn": "Ở Trung Quốc là khu trường tốt kéo giá nhà lên cao, còn ở nước ngoài là giá nhà cao kéo theo khu trường tốt.",
    "py": "Zhōngguó de xuéqūfáng shì hǎo xuéqū dàidòng le gāo fángjià, ér wàiguó de xuéqūfáng shì gāo fángjià dàidòng le hǎo xuéqū."
   },
   {
    "zh": "我家虽然离那所小学很近，却偏偏不在它的学区里。",
    "vn": "Nhà tôi tuy rất gần trường tiểu học đó nhưng lại không nằm trong khu tuyển sinh của trường.",
    "py": "Wǒ jiā suīrán lí nà suǒ xiǎoxué hěn jìn, què piānpiān bú zài tā de xuéqū lǐ."
   },
   {
    "zh": "今年教育局重新划分了学区，不少家长都在打听自家属于哪个学区。",
    "vn": "Năm nay Sở Giáo dục chia lại khu tuyển sinh, nhiều phụ huynh đều đi dò hỏi nhà mình thuộc khu nào.",
    "py": "Jīnnián jiàoyù jú chóngxīn huàfēn le xuéqū, bùshǎo jiāzhǎng dōu zài dǎting zìjiā shǔyú nǎge xuéqū."
   }
  ],
  "colloFull": [
   {
    "zh": "学区房",
    "vn": "nhà trong khu trường tốt",
    "py": "Xuéqūfáng"
   },
   {
    "zh": "好学区",
    "vn": "khu tuyển sinh có trường tốt",
    "py": "Hǎo xuéqū"
   },
   {
    "zh": "所属学区",
    "vn": "khu tuyển sinh mình thuộc về",
    "py": "Suǒshǔ xuéqū"
   },
   {
    "zh": "划分学区",
    "vn": "chia khu tuyển sinh",
    "py": "Huàfēn xuéqū"
   },
   {
    "zh": "跨学区上学",
    "vn": "đi học trái tuyến",
    "py": "Kuà xuéqū shàngxué"
   }
  ],
  "patterns": [
   {
    "s": "在 + 学校名 + 的学区里",
    "m": "Nằm trong khu tuyển sinh của trường …"
   },
   {
    "s": "学区 + 房 / 制度 / 划分",
    "m": "Ghép với danh từ khác thành thuật ngữ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nói theo lý thì nhà gần trường thế này phải thuộc khu tuyển sinh của trường mới đúng.",
    "answer": "按说房子离学校这么近，应该在这所学校的学区里才对。",
    "note": "Ôn 按说 (顶石 Bài 1): nói theo lẽ thường thì…; 在……的学区里.",
    "pair": "按说",
    "answerPy": "Ànshuō fángzi lí xuéxiào zhème jìn, yīnggāi zài zhè suǒ xuéxiào de xuéqū lǐ cái duì."
   },
   {
    "promptLang": "vi",
    "prompt": "Để con được vào trường tốt, nhiều gia đình không tiếc tiền mua nhà trong khu trường điểm.",
    "answer": "为了让孩子上好学校，很多家庭不惜花钱买学区房。",
    "note": "为了…… nêu mục đích; 不惜 (HSK 6) = không tiếc.",
    "pair": "为了……",
    "answerPy": "Wèile ràng háizi shàng hǎo xuéxiào, hěn duō jiātíng bùxī huāqián mǎi xuéqūfáng."
   }
  ],
  "n": 1,
  "lesson": 1,
  "ex_zh": "中国的学区房是好学区带动了高房价，而外国的学区房是高房价带动了好学区。",
  "ex_py": "Zhōngguó de xuéqūfáng shì hǎo xuéqū dàidòng le gāo fángjià, ér wàiguó de xuéqūfáng shì gāo fángjià dàidòng le hǎo xuéqū.",
  "ex_vn": "Ở Trung Quốc là khu trường tốt kéo giá nhà lên cao, còn ở nước ngoài là giá nhà cao kéo theo khu trường tốt."
 },
 {
  "zh": "情结",
  "py": "qíngjié",
  "pos": "Danh từ",
  "vn": "nỗi niềm, “cơn ám ảnh”, tình cảm khó dứt bỏ",
  "hv": "tình kết",
  "em": "💭",
  "explain": [
   "Một thứ tình cảm khó cắt bỏ, không buông xuống được (难以割舍、无法放下的某种情感). Có thể là tình cảm đẹp (思乡情结 — nỗi nhớ quê) hoặc một sự “ám ảnh”, mê muội (学区房情结, 名校情结).",
   "Trong tâm lý học, 情结 cũng là “phức cảm” (complex). Tiếng Việt không dùng “tình kết”, nên dịch theo ngữ cảnh: nỗi niềm, nỗi canh cánh, cơn sốt, sự ám ảnh."
  ],
  "usage": "Cấu trúc: (N) + 情结, 有……情结, ……情结很重 / 浓重. Tiêu đề 学区房情结怎么破 = làm sao gỡ “cơn sốt” nhà khu trường điểm (破 = phá bỏ).",
  "collo": [
   "思乡情结",
   "学区房情结",
   "名校情结",
   "浓重的情结"
  ],
  "exList": [
   {
    "zh": "学区房情结怎么破？",
    "vn": "Làm sao gỡ được “cơn sốt” nhà khu trường điểm?",
    "py": "Xuéqūfáng qíngjié zěnme pò?"
   },
   {
    "zh": "在国外生活了二十年，他心里浓重的思乡情结一直没有放下。",
    "vn": "Sống ở nước ngoài hai mươi năm, nỗi nhớ quê da diết trong lòng ông chưa bao giờ nguôi.",
    "py": "Zài guówài shēnghuó le èrshí nián, tā xīnli nóng zhòng de sī xiāng qíngjié yìzhí méiyǒu fàngxià."
   },
   {
    "zh": "很多家长都有名校情结，觉得孩子不上名校就没有前途。",
    "vn": "Nhiều phụ huynh mang nặng “bệnh” trường danh tiếng, cho rằng con không học trường nổi tiếng thì không có tương lai.",
    "py": "Hěn duō jiāzhǎng dōu yǒu míngxiào qíngjié, juéde háizi bú shàng míngxiào jiù méiyǒu qiántú."
   }
  ],
  "colloFull": [
   {
    "zh": "思乡情结",
    "vn": "nỗi nhớ quê",
    "py": "Sī xiāng qíngjié"
   },
   {
    "zh": "学区房情结",
    "vn": "cơn sốt nhà khu trường điểm",
    "py": "Xuéqūfáng qíngjié"
   },
   {
    "zh": "名校情结",
    "vn": "tâm lý chuộng trường danh tiếng",
    "py": "Míngxiào qíngjié"
   },
   {
    "zh": "浓重的情结",
    "vn": "nỗi niềm sâu nặng",
    "py": "Nóng zhòng de qíngjié"
   },
   {
    "zh": "打破……情结",
    "vn": "phá bỏ sự ám ảnh …",
    "py": "Dǎpò…… qíngjié"
   }
  ],
  "patterns": [
   {
    "s": "N + 情结",
    "m": "Nỗi niềm / sự ám ảnh về N"
   },
   {
    "s": "对……有一种……情结",
    "m": "Có một thứ tình cảm khó dứt với …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nỗi nhớ quê của ông nội càng về già càng nặng.",
    "answer": "爷爷的思乡情结越到老越重。",
    "note": "越……越…… = càng… càng…; 思乡情结 là cụm cố định.",
    "pair": "越……越……",
    "answerPy": "Yéye de sī xiāng qíngjié yuè dào lǎo yuè zhòng."
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn giải quyết vấn đề giáo dục, không thể chỉ dựa vào việc phá bỏ tâm lý chuộng trường danh tiếng.",
    "answer": "要解决教育问题，不能只靠打破名校情结。",
    "note": "只靠…… = chỉ dựa vào; 打破……情结 = phá bỏ.",
    "pair": "只靠……",
    "answerPy": "Yào jiějué jiàoyù wèntí, bù néng zhǐ kào dǎpò míngxiào qíngjié."
   }
  ],
  "n": 2,
  "lesson": 1,
  "ex_zh": "学区房情结怎么破？",
  "ex_py": "Xuéqūfáng qíngjié zěnme pò?",
  "ex_vn": "Làm sao gỡ được “cơn sốt” nhà khu trường điểm?"
 },
 {
  "zh": "谈资",
  "py": "tánzī",
  "pos": "Danh từ",
  "vn": "đề tài bàn tán, chuyện để nói",
  "hv": "đàm tư",
  "em": "🗣️",
  "explain": [
   "Chuyện, tư liệu để đem ra nói chuyện, bàn tán (谈话的资料). 资 ở đây là “tư liệu” (资料), không phải “tư bản”.",
   "Hay đi thành cụm cố định 茶余饭后的谈资 — chuyện bàn tán lúc trà dư tửu hậu; 成为 / 变成……的谈资."
  ],
  "usage": "成为 / 变成 / 当作 + ……的谈资. Sắc thái văn viết, hơi trung tính đến chê (chuyện thiên hạ đem ra bàn). (từ mở rộng *)",
  "collo": [
   "茶余饭后的谈资",
   "成为谈资",
   "当作谈资",
   "新的谈资"
  ],
  "exList": [
   {
    "zh": "一到开学季，学区房这三个字就变成了人们茶余饭后的谈资。",
    "vn": "Cứ đến mùa tựu trường, ba chữ “nhà khu trường điểm” lại thành đề tài bàn tán lúc trà dư tửu hậu của mọi người.",
    "py": "Yí dào kāixuéjì, xuéqūfáng zhè sān ge zì jiù biànchéng le rénmen cháyú-fànhòu de tánzī."
   },
   {
    "zh": "他在婚礼上说错的那句话，成了亲戚们好几年的谈资。",
    "vn": "Câu nói lỡ lời của anh ấy trong đám cưới thành chuyện để họ hàng bàn tán suốt mấy năm.",
    "py": "Tā zài hūnlǐ shàng shuōcuò de nà jù huà, chéng le qīnqi men hǎojǐ nián de tánzī."
   },
   {
    "zh": "别把朋友的隐私当作谈资，这样很不尊重人。",
    "vn": "Đừng đem chuyện riêng của bạn bè ra làm đề tài bàn tán, như thế rất thiếu tôn trọng người khác.",
    "py": "Bié bǎ péngyou de yǐnsī dàngzuò tánzī, zhèyàng hěn bù zūnzhòng rén."
   }
  ],
  "colloFull": [
   {
    "zh": "茶余饭后的谈资",
    "vn": "chuyện bàn tán lúc rảnh rỗi",
    "py": "Cháyú-fànhòu de tánzī"
   },
   {
    "zh": "成为谈资",
    "vn": "trở thành đề tài bàn tán",
    "py": "Chéngwéi tánzī"
   },
   {
    "zh": "当作谈资",
    "vn": "đem làm chuyện để nói",
    "py": "Dàngzuò tánzī"
   },
   {
    "zh": "新的谈资",
    "vn": "đề tài bàn tán mới",
    "py": "Xīn de tánzī"
   },
   {
    "zh": "增加谈资",
    "vn": "thêm chuyện để nói",
    "py": "Zēngjiā tánzī"
   }
  ],
  "patterns": [
   {
    "s": "A 成了 / 变成了 B 的谈资",
    "m": "A trở thành đề tài bàn tán của B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chuyện giá nhà tăng gần như ngày nào cũng là đề tài bàn tán của cư dân khu này.",
    "answer": "房价上涨的事，几乎每天都是这个小区居民的谈资。",
    "note": "Chủ đề đưa lên đầu câu (……的事), sau đó 是……的谈资.",
    "pair": "……的谈资",
    "answerPy": "Fángjià shàngzhǎng de shì, jīhū měitiān dōu shì zhège xiǎoqū jūmín de tánzī."
   },
   {
    "promptLang": "vi",
    "prompt": "Một chuyện nhỏ như vậy mà lại thành đề tài bàn tán của cả lớp, thật khó hiểu.",
    "answer": "这么一件小事，竟然成了全班的谈资，真是莫名其妙。",
    "note": "Ôn 莫名其妙 (顶石 Bài 1): kỳ quặc, không hiểu nổi; 竟然 = vậy mà.",
    "pair": "莫名其妙",
    "answerPy": "Zhème yí jiàn xiǎoshì, jìngrán chéng le quán bān de tánzī, zhēnshì mòmíngqímiào."
   }
  ],
  "n": 3,
  "lesson": 1,
  "ex_zh": "一到开学季，学区房这三个字就变成了人们茶余饭后的谈资。",
  "ex_py": "Yí dào kāixuéjì, xuéqūfáng zhè sān ge zì jiù biànchéng le rénmen cháyú-fànhòu de tánzī.",
  "ex_vn": "Cứ đến mùa tựu trường, ba chữ “nhà khu trường điểm” lại thành đề tài bàn tán lúc trà dư tửu hậu của mọi người."
 },
 {
  "zh": "不尽然",
  "py": "bù jìnrán",
  "pos": "Cụm cố định",
  "vn": "không hẳn như vậy, không hoàn toàn đúng thế",
  "hv": "bất tận nhiên",
  "em": "🤔",
  "explain": [
   "Không nhất định là như thế; không hoàn toàn như vậy (不一定是这样；不完全如此). 尽 = hết, toàn bộ; 然 = như thế → “không phải toàn bộ đều như thế”.",
   "Dùng để phản bác NHẸ một nhận định phổ biến: thường đứng sau một câu nói chung (都说……, 人们常说……), làm vị ngữ hoặc tự thành một câu: 其实不尽然. Sắc thái văn viết, trang nhã hơn 不一定."
  ],
  "usage": "……，其实 / 也 / 但也 + 不尽然. Sách không ghi từ loại: là cụm cố định làm vị ngữ. Đây cũng là điểm ngữ pháp 1 của bài.",
  "collo": [
   "其实不尽然",
   "也不尽然",
   "但也不尽然",
   "未必尽然"
  ],
  "exList": [
   {
    "zh": "学区房到底是不是中国特色呢？其实不尽然。",
    "vn": "Nhà khu trường điểm rốt cuộc có phải “đặc sản” của Trung Quốc không? Thật ra không hẳn vậy.",
    "py": "Xuéqūfáng dàodǐ shì bu shì Zhōngguó tèsè ne? Qíshí bú jìnrán."
   },
   {
    "zh": "很多人以为名牌大学毕业就一定能找到好工作，其实不尽然。",
    "vn": "Nhiều người cho rằng tốt nghiệp trường danh tiếng là chắc chắn tìm được việc tốt, thật ra không hẳn thế.",
    "py": "Hěn duō rén yǐwéi míngpái dàxué bìyè jiù yídìng néng zhǎodào hǎo gōngzuò, qíshí bú jìnrán."
   },
   {
    "zh": "有人说城里的孩子一定比农村的孩子见识多，这话也不尽然。",
    "vn": "Có người nói trẻ thành phố chắc chắn hiểu biết rộng hơn trẻ nông thôn, câu đó cũng không hoàn toàn đúng.",
    "py": "Yǒurén shuō chéng lǐ de háizi yídìng bǐ nóngcūn de háizi jiàn shi duō, zhè huà yě bú jìnrán."
   }
  ],
  "colloFull": [
   {
    "zh": "其实不尽然",
    "vn": "thật ra không hẳn thế",
    "py": "Qíshí bú jìnrán"
   },
   {
    "zh": "也不尽然",
    "vn": "cũng không hoàn toàn vậy",
    "py": "Yě bú jìnrán"
   },
   {
    "zh": "但也不尽然",
    "vn": "nhưng cũng chưa hẳn",
    "py": "Dàn yě bú jìnrán"
   },
   {
    "zh": "事实并不尽然",
    "vn": "sự thật không hẳn như vậy",
    "py": "Shìshí bìng bú jìnrán"
   },
   {
    "zh": "不尽然如此",
    "vn": "không hoàn toàn như thế",
    "py": "Bú jìnrán rúcǐ"
   }
  ],
  "patterns": [
   {
    "s": "人们都说 / 很多人以为……，其实不尽然。",
    "m": "Người ta hay nói …, thật ra không hẳn vậy"
   },
   {
    "s": "A 不尽然是 B",
    "m": "A không hoàn toàn là B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người ta hay nói đắt xắt ra miếng, thật ra không hẳn vậy.",
    "answer": "人们常说一分钱一分货，其实不尽然。",
    "note": "一分钱一分货 = tiền nào của nấy; 其实不尽然 đứng cuối, phản bác nhẹ.",
    "pair": "其实不尽然",
    "answerPy": "Rénmen cháng shuō yì fēn qián yì fēn huò, qíshí bú jìnrán."
   },
   {
    "promptLang": "vi",
    "prompt": "Nói theo lẽ thường thì học thêm nhiều sẽ thi tốt, nhưng cũng không hẳn như vậy.",
    "answer": "按说多补课就能考好，但也不尽然。",
    "note": "Ôn 按说 (顶石 Bài 1) + 但也不尽然: nêu lẽ thường rồi phản bác.",
    "pair": "按说",
    "answerPy": "Ànshuō duō bǔkè jiù néng kǎohǎo, dàn yě bú jìnrán."
   }
  ],
  "n": 4,
  "lesson": 1,
  "ex_zh": "学区房到底是不是中国特色呢？其实不尽然。",
  "ex_py": "Xuéqūfáng dàodǐ shì bu shì Zhōngguó tèsè ne? Qíshí bú jìnrán.",
  "ex_vn": "Nhà khu trường điểm rốt cuộc có phải “đặc sản” của Trung Quốc không? Thật ra không hẳn vậy."
 },
 {
  "zh": "发源",
  "py": "fāyuán",
  "pos": "Động từ",
  "vn": "bắt nguồn, khởi nguồn",
  "hv": "phát nguyên",
  "em": "🏞️",
  "explain": [
   "Nghĩa gốc: (sông) bắt đầu chảy ra ((河流) 开始流出): 长江发源于青藏高原. Nghĩa mở rộng: khởi nguồn, bắt nguồn (起源): 学区房这个概念发源于英美.",
   "Hay dùng thành 发源于 + nơi chốn (văn viết) và danh từ 发源地 (nơi khởi nguồn, cái nôi). Phân biệt: 来源 là danh từ “nguồn”, 源于 là động từ “bắt nguồn từ” (không thêm 于 lần nữa)."
  ],
  "usage": "A 发源于 B; ……的发源地. (từ mở rộng *)",
  "collo": [
   "发源于",
   "发源地",
   "文明的发源地",
   "发源于青藏高原"
  ],
  "exList": [
   {
    "zh": "学区房这个概念在十几年前发源于英美。",
    "vn": "Khái niệm nhà khu trường điểm khởi nguồn từ Anh, Mỹ hơn chục năm trước.",
    "py": "Xuéqūfáng zhège gàiniàn zài shíjǐ nián qián fāyuán yú Yīng-Měi."
   },
   {
    "zh": "足球运动最早发源于中国古代的蹴鞠。",
    "vn": "Môn bóng đá sớm nhất bắt nguồn từ môn “xúc cúc” thời Trung Quốc cổ đại.",
    "py": "Zúqiú yùndòng zuì zǎo fāyuán yú Zhōngguó gǔdài de cù jū."
   },
   {
    "zh": "这条河发源于北部山区，一路向南流入大海。",
    "vn": "Con sông này bắt nguồn từ vùng núi phía bắc, chảy một mạch về phía nam đổ ra biển.",
    "py": "Zhè tiáo hé fāyuán yú běibù shānqū, yílù xiàng nán liú rù dàhǎi."
   }
  ],
  "colloFull": [
   {
    "zh": "发源于",
    "vn": "bắt nguồn từ",
    "py": "Fāyuán yú"
   },
   {
    "zh": "发源地",
    "vn": "nơi khởi nguồn",
    "py": "Fāyuándì"
   },
   {
    "zh": "文明的发源地",
    "vn": "cái nôi văn minh",
    "py": "Wénmíng de fāyuándì"
   },
   {
    "zh": "发源于青藏高原",
    "vn": "bắt nguồn từ cao nguyên Thanh Tạng",
    "py": "Fāyuán yú Qīngzàng Gāoyuán"
   },
   {
    "zh": "河流发源",
    "vn": "sông bắt nguồn",
    "py": "Héliú fāyuán"
   }
  ],
  "patterns": [
   {
    "s": "A 发源于 B",
    "m": "A bắt nguồn từ B"
   },
   {
    "s": "B 是 A 的发源地",
    "m": "B là nơi khởi nguồn của A"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trà đạo bắt nguồn từ Trung Quốc, về sau mới truyền sang Nhật Bản.",
    "answer": "茶道发源于中国，后来才传到日本。",
    "note": "发源于 + nơi chốn; 后来才 = về sau mới.",
    "pair": "发源于",
    "answerPy": "Chá dào fāyuán yú Zhōngguó, hòulái cái chuándào Rìběn."
   },
   {
    "promptLang": "vi",
    "prompt": "Vùng này từ trước đến nay luôn được coi là cái nôi của nền văn hoá địa phương.",
    "answer": "这一带历来被看作当地文化的发源地。",
    "note": "Ôn 历来 (顶石 Bài 1) = xưa nay vẫn; 被看作 = được coi là.",
    "pair": "历来",
    "answerPy": "Zhè yídài lìlái bèi kànzuò dāngdì wénhuà de fāyuándì."
   }
  ],
  "n": 5,
  "lesson": 1,
  "ex_zh": "学区房这个概念在十几年前发源于英美。",
  "ex_py": "Xuéqūfáng zhège gàiniàn zài shíjǐ nián qián fāyuán yú Yīng-Měi.",
  "ex_vn": "Khái niệm nhà khu trường điểm khởi nguồn từ Anh, Mỹ hơn chục năm trước."
 },
 {
  "zh": "联手",
  "py": "liánshǒu",
  "pos": "Động từ",
  "vn": "bắt tay (hợp tác), chung tay",
  "hv": "liên thủ",
  "em": "🤝",
  "explain": [
   "Liên kết, hợp tác với nhau (联合；彼此合作). Chủ ngữ thường là hai bên trở lên: 学校和企业联手, 警民联手.",
   "Theo sách (词语搭配): 联手 + V — 联手合作, 联手打击, 联手打造. Cụm 强强联手 = hai bên mạnh bắt tay nhau. Sắc thái báo chí, trang trọng hơn 一起做."
  ],
  "usage": "A 和 B 联手 + V; 强强联手. Không mang tân ngữ người trực tiếp (không nói 联手他, mà nói 和他联手).",
  "collo": [
   "联手合作",
   "联手打击",
   "联手打造",
   "强强联手"
  ],
  "exList": [
   {
    "zh": "那个时候它们的教育集团和房地产机构强强联手打造了一个又一个学区。",
    "vn": "Khi đó các tập đoàn giáo dục và các công ty bất động sản của họ “mạnh bắt tay mạnh”, dựng lên hết khu trường này đến khu trường khác.",
    "py": "Nàge shíhou tāmen de jiàoyù jí tuán hé fángdìchǎn jīgòu qiángqiáng liánshǒu dǎzào le yí ge yòu yí ge xuéqū."
   },
   {
    "zh": "大学企业尝试联手合作，为毕业生提供更多的实习就业机会。",
    "vn": "Trường đại học và doanh nghiệp thử bắt tay hợp tác, tạo thêm cơ hội thực tập và việc làm cho sinh viên tốt nghiệp.",
    "py": "Dàxué qǐyè chángshì liánshǒu hézuò, wèi bìyèshēng tígōng gèng duō de shíxí jiùyè jīhuì."
   },
   {
    "zh": "最近社会上违法案件层出不穷，警民应该联手打击犯罪。",
    "vn": "Gần đây các vụ phạm pháp liên tục xảy ra, cảnh sát và người dân nên chung tay chống tội phạm.",
    "py": "Zuìjìn shèhuì shàng wéifǎ ànjiàn céngchū-bùqióng, jǐng mín yīnggāi liánshǒu dǎjī fànzuì."
   }
  ],
  "colloFull": [
   {
    "zh": "联手合作",
    "vn": "bắt tay hợp tác",
    "py": "Liánshǒu hézuò"
   },
   {
    "zh": "联手打击",
    "vn": "chung tay trấn áp",
    "py": "Liánshǒu dǎjī"
   },
   {
    "zh": "联手打造",
    "vn": "cùng nhau xây dựng",
    "py": "Liánshǒu dǎzào"
   },
   {
    "zh": "强强联手",
    "vn": "mạnh bắt tay mạnh",
    "py": "Qiángqiáng liánshǒu"
   },
   {
    "zh": "和……联手",
    "vn": "bắt tay với …",
    "py": "Hé…… liánshǒu"
   }
  ],
  "patterns": [
   {
    "s": "A 和 B 联手 + V",
    "m": "A và B bắt tay nhau làm …"
   },
   {
    "s": "A 与 B 强强联手",
    "m": "Hai bên mạnh liên kết"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hai công ty bắt tay nhau tung ra một chiếc điện thoại mới.",
    "answer": "两家公司联手推出了一款新手机。",
    "note": "联手 + V (推出); lượng từ 款 cho mẫu sản phẩm.",
    "pair": "联手 + V",
    "answerPy": "Liǎng jiā gōngsī liánshǒu tuīchū le yì kuǎn xīn shǒujī."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhà trường và phụ huynh nên chung tay, chứ không phải đổ trách nhiệm cho nhau.",
    "answer": "学校和家长应该联手，而不是互相推卸责任。",
    "note": "……，而不是…… = chứ không phải; 推卸责任 = đùn đẩy trách nhiệm.",
    "pair": "而不是",
    "answerPy": "Xuéxiào hé jiāzhǎng yīnggāi liánshǒu, ér bú shì hùxiāng tuī xiè zérèn."
   }
  ],
  "n": 6,
  "lesson": 1,
  "ex_zh": "那个时候它们的教育集团和房地产机构强强联手打造了一个又一个学区。",
  "ex_py": "Nàge shíhou tāmen de jiàoyù jí tuán hé fángdìchǎn jīgòu qiángqiáng liánshǒu dǎzào le yí ge yòu yí ge xuéqū.",
  "ex_vn": "Khi đó các tập đoàn giáo dục và các công ty bất động sản của họ “mạnh bắt tay mạnh”, dựng lên hết khu trường này đến khu trường khác."
 },
 {
  "zh": "房地产",
  "py": "fángdìchǎn",
  "pos": "Danh từ",
  "vn": "bất động sản (nhà đất)",
  "hv": "phòng địa sản",
  "em": "🏢",
  "explain": [
   "Tên gọi chung của 房产 (nhà cửa) và 地产 (đất đai), do công trình xây dựng và đất cùng hợp thành (房产和地产的总称).",
   "Tiếng Việt nói “bất động sản”, không nói “phòng địa sản”. Hay đi với 投资, 管理, 市场, 开发商, 行业, 公司."
  ],
  "usage": "投资房地产, 房地产管理, 房地产市场, 房地产开发商, 房地产机构.",
  "collo": [
   "投资房地产",
   "房地产管理",
   "房地产市场",
   "房地产机构"
  ],
  "exList": [
   {
    "zh": "那个时候它们的教育集团和房地产机构强强联手打造了一个又一个学区。",
    "vn": "Khi đó các tập đoàn giáo dục và các công ty bất động sản của họ bắt tay nhau dựng lên hết khu trường này đến khu trường khác.",
    "py": "Nàge shíhou tāmen de jiàoyù jí tuán hé fángdìchǎn jīgòu qiángqiáng liánshǒu dǎzào le yí ge yòu yí ge xuéqū."
   },
   {
    "zh": "他前几年把钱全投在房地产上，现在房价一跌，亏得厉害。",
    "vn": "Mấy năm trước anh ấy dồn hết tiền vào bất động sản, giờ giá nhà giảm, lỗ nặng.",
    "py": "Tā qián jǐ nián bǎ qián quán tóu zài fángdìchǎn shàng, xiànzài fángjià yì diē, kuī de lìhai."
   },
   {
    "zh": "这几年房地产市场不太景气，很多开发商都在降价卖房。",
    "vn": "Mấy năm nay thị trường bất động sản khá ảm đạm, nhiều chủ đầu tư đang hạ giá bán nhà.",
    "py": "Zhè jǐ nián fángdìchǎn shìchǎng bú tài jǐngqì, hěn duō kāifā shāng dōu zài jiàngjià mài fáng."
   }
  ],
  "colloFull": [
   {
    "zh": "投资房地产",
    "vn": "đầu tư bất động sản",
    "py": "Tóuzī fángdìchǎn"
   },
   {
    "zh": "房地产管理",
    "vn": "quản lý bất động sản",
    "py": "Fángdìchǎn guǎnlǐ"
   },
   {
    "zh": "房地产市场",
    "vn": "thị trường bất động sản",
    "py": "Fángdìchǎn shìchǎng"
   },
   {
    "zh": "房地产机构",
    "vn": "công ty / tổ chức bất động sản",
    "py": "Fángdìchǎn jīgòu"
   },
   {
    "zh": "房地产开发商",
    "vn": "chủ đầu tư bất động sản",
    "py": "Fángdìchǎn kāifā shāng"
   }
  ],
  "patterns": [
   {
    "s": "房地产 + 市场 / 行业 / 公司 / 开发商",
    "m": "Làm định ngữ cho danh từ khác"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhiều người coi bất động sản là cách giữ tiền an toàn nhất, thật ra không hẳn vậy.",
    "answer": "很多人把房地产看作最安全的保值方式，其实不尽然。",
    "note": "把 A 看作 B = coi A là B; 其实不尽然 (điểm 1 của bài).",
    "pair": "不尽然",
    "answerPy": "Hěn duō rén bǎ fángdìchǎn kànzuò zuì ānquán de bǎo zhí fāngshì, qíshí bú jìnrán."
   },
   {
    "promptLang": "vi",
    "prompt": "Giá nhà tăng không ngừng, ngành bất động sản trở nên rất được ưa chuộng.",
    "answer": "房价不断上涨，房地产行业变得非常吃香。",
    "note": "吃香 = được ưa chuộng (từ 17 của bài); 行业 đọc hángyè.",
    "pair": "吃香",
    "answerPy": "Fángjià búduàn shàngzhǎng, fángdìchǎn hángyè biànde fēicháng chīxiāng."
   }
  ],
  "n": 7,
  "lesson": 1,
  "ex_zh": "那个时候它们的教育集团和房地产机构强强联手打造了一个又一个学区。",
  "ex_py": "Nàge shíhou tāmen de jiàoyù jí tuán hé fángdìchǎn jīgòu qiángqiáng liánshǒu dǎzào le yí ge yòu yí ge xuéqū.",
  "ex_vn": "Khi đó các tập đoàn giáo dục và các công ty bất động sản của họ bắt tay nhau dựng lên hết khu trường này đến khu trường khác."
 },
 {
  "zh": "净值",
  "py": "jìngzhí",
  "pos": "Danh từ",
  "vn": "giá trị ròng (tài sản trừ nợ)",
  "hv": "tịnh trị",
  "em": "💰",
  "explain": [
   "Con số có được khi lấy tổng tài sản trừ đi tổng nợ (总资产减去总负债得到的数值). 净 = sạch, ròng (như 净收入 thu nhập ròng, 净重 trọng lượng tịnh).",
   "Trong bài: 高净值人群 = nhóm người có tài sản ròng cao (ở Trung Quốc thường chỉ người có từ 10 triệu NDT tài sản trở lên — chú thích 3 của sách)."
  ],
  "usage": "资产净值, 净值高, 高净值人群, 净值增长.",
  "collo": [
   "资产净值",
   "高净值",
   "高净值人群",
   "净值增长"
  ],
  "exList": [
   {
    "zh": "吸引了很多高净值人群入住。",
    "vn": "Đã thu hút rất nhiều người có tài sản ròng cao dọn đến ở.",
    "py": "Xīyǐn le hěn duō gāo jìngzhí rénqún rùzhù."
   },
   {
    "zh": "这家公司的资产看起来很多，可扣除债务以后，净值并不高。",
    "vn": "Tài sản của công ty này trông thì nhiều, nhưng trừ nợ đi rồi giá trị ròng chẳng cao.",
    "py": "Zhè jiā gōngsī de zīchǎn kànqǐlai hěn duō, kě kòuchú zhài wù yǐhòu, jìngzhí bìng bù gāo."
   },
   {
    "zh": "理财专家建议，每年都要算一算自己家庭的资产净值。",
    "vn": "Chuyên gia tài chính khuyên mỗi năm nên tính thử giá trị tài sản ròng của gia đình mình.",
    "py": "Lǐ cái zhuānjiā jiànyì, měinián dōu yào suàn yi suàn zìjǐ jiātíng de zīchǎn jìngzhí."
   }
  ],
  "colloFull": [
   {
    "zh": "资产净值",
    "vn": "giá trị tài sản ròng",
    "py": "Zīchǎn jìngzhí"
   },
   {
    "zh": "高净值",
    "vn": "giá trị ròng cao",
    "py": "Gāo jìngzhí"
   },
   {
    "zh": "高净值人群",
    "vn": "nhóm người giàu (tài sản ròng cao)",
    "py": "Gāo jìngzhí rénqún"
   },
   {
    "zh": "净值增长",
    "vn": "giá trị ròng tăng",
    "py": "Jìngzhí zēngzhǎng"
   },
   {
    "zh": "基金净值",
    "vn": "giá trị ròng của quỹ",
    "py": "Jījīn jìngzhí"
   }
  ],
  "patterns": [
   {
    "s": "总资产 − 总负债 = 净值",
    "m": "Tài sản trừ nợ = giá trị ròng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhà anh ấy trông giàu, nhưng giá trị tài sản ròng thật ra không cao, vì còn nợ ngân hàng rất nhiều tiền.",
    "answer": "他家看起来很有钱，资产净值其实并不高，因为还欠银行很多钱。",
    "note": "并不 + tính từ = hoàn toàn không (nhấn mạnh phủ định); 欠 = nợ.",
    "pair": "并不",
    "answerPy": "Tā jiā kànqǐlai hěn yǒu qián, zīchǎn jìngzhí qíshí bìng bù gāo, yīnwèi hái qiàn yínháng hěn duō qián."
   },
   {
    "promptLang": "vi",
    "prompt": "Ngân hàng này chuyên phục vụ nhóm khách hàng có tài sản ròng cao.",
    "answer": "这家银行专门为高净值人群提供服务。",
    "note": "为 + đối tượng + 提供服务 = phục vụ ai.",
    "pair": "为……提供服务",
    "answerPy": "Zhè jiā yínháng zhuānmén wèi gāo jìngzhí rénqún tígōng fúwù."
   }
  ],
  "n": 8,
  "lesson": 1,
  "ex_zh": "吸引了很多高净值人群入住。",
  "ex_py": "Xīyǐn le hěn duō gāo jìngzhí rénqún rùzhù.",
  "ex_vn": "Đã thu hút rất nhiều người có tài sản ròng cao dọn đến ở."
 },
 {
  "zh": "入住",
  "py": "rùzhù",
  "pos": "Động từ",
  "vn": "dọn vào ở; nhận phòng",
  "hv": "nhập trú",
  "em": "🔑",
  "explain": [
   "Vào ở (住进去) — dọn vào nhà mới, khu dân cư mới, hoặc nhận phòng khách sạn: 我们到达北京之后，入住了北京饭店.",
   "Sắc thái văn viết, hay gặp trong tin tức, thông báo khách sạn. Khẩu ngữ nói 搬进去住 / 住进."
  ],
  "usage": "入住 + nơi ở; ……开始入住; 入住率 (tỉ lệ lấp đầy). (từ mở rộng *)",
  "collo": [
   "入住酒店",
   "入住新房",
   "办理入住",
   "入住率"
  ],
  "exList": [
   {
    "zh": "吸引了很多高净值人群入住。",
    "vn": "Đã thu hút rất nhiều người có tài sản ròng cao dọn đến ở.",
    "py": "Xīyǐn le hěn duō gāo jìngzhí rénqún rùzhù."
   },
   {
    "zh": "客人可以从下午两点开始办理入住。",
    "vn": "Quý khách có thể làm thủ tục nhận phòng từ hai giờ chiều.",
    "py": "Kèrén kěyǐ cóng xiàwǔ liǎng diǎn kāishǐ bànlǐ rùzhù."
   },
   {
    "zh": "新小区刚建好，入住的居民还不到一半。",
    "vn": "Khu nhà mới vừa xây xong, số cư dân dọn vào ở còn chưa được một nửa.",
    "py": "Xīn xiǎoqū gāng jiànhǎo, rùzhù de jūmín hái bù dào yíbàn."
   }
  ],
  "colloFull": [
   {
    "zh": "入住酒店",
    "vn": "nhận phòng khách sạn",
    "py": "Rùzhù jiǔdiàn"
   },
   {
    "zh": "入住新房",
    "vn": "dọn vào nhà mới",
    "py": "Rùzhù xīnfáng"
   },
   {
    "zh": "办理入住",
    "vn": "làm thủ tục nhận phòng",
    "py": "Bànlǐ rùzhù"
   },
   {
    "zh": "入住率",
    "vn": "tỉ lệ lấp đầy (phòng)",
    "py": "Rùzhù lǜ"
   },
   {
    "zh": "正式入住",
    "vn": "chính thức vào ở",
    "py": "Zhèngshì rùzhù"
   }
  ],
  "patterns": [
   {
    "s": "入住 + 地点",
    "m": "Vào ở tại …"
   },
   {
    "s": "办理入住 / 退房",
    "m": "Làm thủ tục nhận phòng / trả phòng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chúng tôi vừa đến Hà Nội là nhận phòng khách sạn gần Hồ Gươm.",
    "answer": "我们一到河内，就入住了还剑湖附近的酒店。",
    "note": "一……就…… = vừa… là…; 入住 + nơi ở.",
    "pair": "一……就……",
    "answerPy": "Wǒmen yí dào Hénèi, jiù rùzhù le Huánjiàn Hú fùjìn de jiǔdiàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Ngôi nhà này đã sửa xong, cuối tháng là có thể chính thức dọn vào ở.",
    "answer": "这套房子已经装修好了，月底就可以正式入住。",
    "note": "套 là lượng từ của căn hộ; 正式入住 = chính thức vào ở.",
    "pair": "套",
    "answerPy": "Zhè tào fángzi yǐjīng zhuāngxiū hǎo le, yuèdǐ jiù kěyǐ zhèngshì rùzhù."
   }
  ],
  "n": 9,
  "lesson": 1,
  "ex_zh": "吸引了很多高净值人群入住。",
  "ex_py": "Xīyǐn le hěn duō gāo jìngzhí rénqún rùzhù.",
  "ex_vn": "Đã thu hút rất nhiều người có tài sản ròng cao dọn đến ở."
 },
 {
  "zh": "原本",
  "py": "yuánběn",
  "pos": "Phó từ",
  "vn": "vốn dĩ, ban đầu",
  "hv": "nguyên bản",
  "em": "⏪",
  "explain": [
   "Nguyên lai, vốn dĩ, ban đầu (原来，本来): 他原本是学医的，后来改学了戏剧. Dùng khi tình hình ban đầu đã THAY ĐỔI về sau.",
   "BẪY Hán Việt: “nguyên bản” tiếng Việt là danh từ (bản gốc), còn 原本 trong bài là PHÓ TỪ đứng trước động từ / tính từ: 原本很普通 = vốn dĩ rất bình thường. Gần nghĩa 本来, 原来; văn viết hơn một chút."
  ],
  "usage": "Chủ ngữ + 原本 + V / Adj, 后来 / 现在…… Cũng đứng đầu câu: 原本……, 没想到…….",
  "collo": [
   "原本很普通",
   "原本打算",
   "原本以为",
   "原本是"
  ],
  "exList": [
   {
    "zh": "于是把一块块原本很普通的住宅用地变成了教育圣地。",
    "vn": "Thế là biến từng mảnh đất ở vốn dĩ rất bình thường thành “thánh địa giáo dục”.",
    "py": "Yúshì bǎ yí kuàikuài yuánběn hěn pǔtōng de zhùzhái yòngdì biànchéng le jiàoyù shèngdì."
   },
   {
    "zh": "我原本打算周末去爬山，结果下了一整天的雨。",
    "vn": "Tôi vốn định cuối tuần đi leo núi, kết quả mưa suốt cả ngày.",
    "py": "Wǒ yuánběn dǎsuàn zhōumò qù páshān, jiéguǒ xià le yì zhěngtiān de yǔ."
   },
   {
    "zh": "这条街原本很安静，自从开了几家酒吧，晚上就热闹起来了。",
    "vn": "Con phố này vốn rất yên tĩnh, từ khi mở mấy quán bar thì buổi tối náo nhiệt hẳn lên.",
    "py": "Zhè tiáo jiē yuánběn hěn ānjìng, zìcóng kāi le jǐ jiā jiǔbā, wǎnshang jiù rènao qǐlai le."
   }
  ],
  "colloFull": [
   {
    "zh": "原本很普通",
    "vn": "vốn rất bình thường",
    "py": "Yuánběn hěn pǔtōng"
   },
   {
    "zh": "原本打算",
    "vn": "vốn định",
    "py": "Yuánběn dǎsuàn"
   },
   {
    "zh": "原本以为",
    "vn": "ban đầu cứ tưởng",
    "py": "Yuánběn yǐwéi"
   },
   {
    "zh": "原本是",
    "vn": "vốn là",
    "py": "Yuánběn shì"
   },
   {
    "zh": "原本的计划",
    "vn": "kế hoạch ban đầu",
    "py": "Yuánběn de jìhuà"
   }
  ],
  "patterns": [
   {
    "s": "原本……，后来 / 现在 / 结果……",
    "m": "Vốn dĩ …, về sau / bây giờ / kết quả …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Anh ấy vốn là kỹ sư, về sau lại đổi nghề làm giáo viên.",
    "answer": "他原本是工程师，后来改行当了老师。",
    "note": "原本……后来…… cho thấy sự thay đổi; 改行 = đổi nghề.",
    "pair": "原本……后来……",
    "answerPy": "Tā yuánběn shì gōngchéngshī, hòulái gǎi háng dāng le lǎoshī."
   },
   {
    "promptLang": "vi",
    "prompt": "Tôi cứ tưởng mua nhà khu trường điểm là xong chuyện, không ngờ ngược lại còn thêm nhiều phiền phức.",
    "answer": "我原本以为买了学区房就万事大吉了，没想到反倒多了不少麻烦。",
    "note": "Ôn 反倒 (顶石 Bài 1) = ngược lại còn; 万事大吉 = mọi việc ổn thoả.",
    "pair": "反倒",
    "answerPy": "Wǒ yuánběn yǐwéi mǎi le xuéqūfáng jiù wànshì dà jí le, méi xiǎngdào fǎndào duō le bùshǎo máfan."
   }
  ],
  "n": 10,
  "lesson": 1,
  "ex_zh": "于是把一块块原本很普通的住宅用地变成了教育圣地。",
  "ex_py": "Yúshì bǎ yí kuàikuài yuánběn hěn pǔtōng de zhùzhái yòngdì biànchéng le jiàoyù shèngdì.",
  "ex_vn": "Thế là biến từng mảnh đất ở vốn dĩ rất bình thường thành “thánh địa giáo dục”."
 },
 {
  "zh": "圣地",
  "py": "shèngdì",
  "pos": "Danh từ",
  "vn": "thánh địa, nơi có ý nghĩa đặc biệt",
  "hv": "thánh địa",
  "em": "⛩️",
  "explain": [
   "Ở đây chỉ nơi có ý nghĩa và vai trò lịch sử to lớn (这里指具有重大历史意义和作用的地方): 佛教圣地, 旅游圣地. Nghĩa gốc là nơi linh thiêng của tôn giáo.",
   "Theo sách (词语搭配): N + 圣地 — 教育圣地, 佛教圣地, 艺术圣地, 旅行圣地. Trong bài, 教育圣地 có chút hài hước: mảnh đất bình thường được “thần thánh hoá” vì gần trường tốt."
  ],
  "usage": "N + 圣地; 打造……圣地; 成为……圣地. (từ mở rộng *)",
  "collo": [
   "教育圣地",
   "佛教圣地",
   "艺术圣地",
   "旅行圣地"
  ],
  "exList": [
   {
    "zh": "于是把一块块原本很普通的住宅用地变成了教育圣地。",
    "vn": "Thế là biến từng mảnh đất ở vốn dĩ rất bình thường thành “thánh địa giáo dục”.",
    "py": "Yúshì bǎ yí kuàikuài yuánběn hěn pǔtōng de zhùzhái yòngdì biànchéng le jiàoyù shèngdì."
   },
   {
    "zh": "随着北京798创意街区走红，国内许多地方纷纷改造老工厂，打造当地的艺术圣地。",
    "vn": "Khi khu phố sáng tạo 798 ở Bắc Kinh nổi tiếng, nhiều nơi trong nước lần lượt cải tạo nhà máy cũ, xây dựng “thánh địa nghệ thuật” của địa phương mình.",
    "py": "Suízhe Běijīng 798 chuàngyì jiēqū zǒu hóng, guónèi xǔduō dìfang fēnfēn gǎizào lǎo gōngchǎng, dǎzào dāngdì de yìshù shèngdì."
   },
   {
    "zh": "峨眉山位于中国四川省境内，是中外著名的旅游风景区和佛教圣地。",
    "vn": "Núi Nga Mi nằm trong địa phận tỉnh Tứ Xuyên, là khu du lịch và thánh địa Phật giáo nổi tiếng trong và ngoài nước.",
    "py": "Éméi Shān wèiyú Zhōngguó Sìchuān shěng jìng nèi, shì zhōng wài zhùmíng de lǚyóu fēngjǐngqū hé Fójiào shèngdì."
   }
  ],
  "colloFull": [
   {
    "zh": "教育圣地",
    "vn": "thánh địa giáo dục",
    "py": "Jiàoyù shèngdì"
   },
   {
    "zh": "佛教圣地",
    "vn": "thánh địa Phật giáo",
    "py": "Fójiào shèngdì"
   },
   {
    "zh": "艺术圣地",
    "vn": "thánh địa nghệ thuật",
    "py": "Yìshù shèngdì"
   },
   {
    "zh": "旅行圣地",
    "vn": "điểm du lịch “phải đến”",
    "py": "Lǚxíng shèngdì"
   },
   {
    "zh": "打造圣地",
    "vn": "xây dựng thành thánh địa",
    "py": "Dǎ zào shèngdì"
   }
  ],
  "patterns": [
   {
    "s": "N + 圣地",
    "m": "Thánh địa / nơi nổi tiếng nhất về N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đà Lạt từ lâu đã là thánh địa du lịch của các cặp đôi trẻ.",
    "answer": "大叻早就是年轻情侣的旅行圣地了。",
    "note": "早就……了 = từ lâu đã…; N + 圣地.",
    "pair": "早就……了",
    "answerPy": "Dàlè zǎojiù shì niánqīng qínglǚ de lǚxíng shèngdì le."
   },
   {
    "promptLang": "vi",
    "prompt": "Khu này không chỉ là thánh địa giáo dục mà còn là nơi tập trung các công ty công nghệ.",
    "answer": "这一带不只是教育圣地，更是科技公司的集中地。",
    "note": "Ôn 不只是……，更是…… (顶石 Bài 1): không chỉ… mà hơn thế còn là…",
    "pair": "不只是……，更是……",
    "answerPy": "Zhè yídài bù zhǐshì jiàoyù shèngdì, gèng shì kējì gōngsī de jízhōngdì."
   }
  ],
  "n": 11,
  "lesson": 1,
  "ex_zh": "于是把一块块原本很普通的住宅用地变成了教育圣地。",
  "ex_py": "Yúshì bǎ yí kuàikuài yuánběn hěn pǔtōng de zhùzhái yòngdì biànchéng le jiàoyù shèngdì.",
  "ex_vn": "Thế là biến từng mảnh đất ở vốn dĩ rất bình thường thành “thánh địa giáo dục”."
 },
 {
  "zh": "乃至",
  "py": "nǎizhì",
  "pos": "Liên từ",
  "vn": "thậm chí, cho đến cả",
  "hv": "nãi chí",
  "em": "📈",
  "explain": [
   "Bằng 甚至 (thậm chí): nối thành phần cuối cùng có mức độ / phạm vi CAO NHẤT trong một chuỗi: 全国乃至国际 (cả nước, thậm chí quốc tế).",
   "Văn viết, trang trọng. Có thể nói 乃至于. Đây là điểm ngữ pháp 3 của bài (câu phức tăng tiến)."
  ],
  "usage": "A、B，乃至 C; 全国乃至全世界. Thành phần sau 乃至 phải “nặng” hơn thành phần trước.",
  "collo": [
   "全国乃至世界",
   "乃至一生",
   "乃至整个社会",
   "乃至于"
  ],
  "exList": [
   {
    "zh": "这些学校可能十几年前乃至一百年前就有了。",
    "vn": "Những trường này có lẽ đã có từ hơn chục năm, thậm chí cả trăm năm trước.",
    "py": "Zhèxiē xuéxiào kěnéng shíjǐ nián qián nǎizhì yìbǎi nián qián jiù yǒu le."
   },
   {
    "zh": "他的发明引起了全国乃至国际上的重视。",
    "vn": "Phát minh của ông ấy được cả nước, thậm chí cả quốc tế coi trọng.",
    "py": "Tā de fāmíng yǐnqǐ le quánguó nǎizhì guójì shàng de zhòngshì."
   },
   {
    "zh": "一次失败的选择，可能会影响一个人的工作乃至一生。",
    "vn": "Một lựa chọn sai lầm có thể ảnh hưởng đến công việc, thậm chí cả cuộc đời một con người.",
    "py": "Yí cì shībài de xuǎnzé, kěnéng huì yǐngxiǎng yí ge rén de gōngzuò nǎizhì yìshēng."
   }
  ],
  "colloFull": [
   {
    "zh": "全国乃至世界",
    "vn": "cả nước, thậm chí thế giới",
    "py": "Quánguó nǎizhì shìjiè"
   },
   {
    "zh": "乃至一生",
    "vn": "thậm chí cả đời",
    "py": "Nǎizhì yìshēng"
   },
   {
    "zh": "乃至整个社会",
    "vn": "thậm chí toàn xã hội",
    "py": "Nǎizhì zhěnggè shèhuì"
   },
   {
    "zh": "乃至于",
    "vn": "thậm chí đến mức",
    "py": "Nǎizhìyú"
   },
   {
    "zh": "几年乃至几十年",
    "vn": "vài năm thậm chí vài chục năm",
    "py": "Jǐ nián nǎizhì jǐshí nián"
   }
  ],
  "patterns": [
   {
    "s": "A（、B），乃至 C",
    "m": "A, B, thậm chí cả C (C nặng nhất)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ô nhiễm không khí ảnh hưởng đến sức khoẻ của người già, trẻ em, thậm chí cả thanh niên khoẻ mạnh.",
    "answer": "空气污染影响老人、孩子乃至健康年轻人的身体。",
    "note": "乃至 nối thành phần cuối, mức độ cao nhất (người khoẻ cũng bị ảnh hưởng).",
    "pair": "乃至",
    "answerPy": "Kōngqì wūrǎn yǐngxiǎng lǎorén, háizi nǎizhì jiànkāng niánqīngrén de shēntǐ."
   },
   {
    "promptLang": "vi",
    "prompt": "Sở dĩ cuốn sách này nổi tiếng là vì nó ảnh hưởng đến cả một thế hệ, thậm chí cả xã hội.",
    "answer": "这本书之所以出名，是因为它影响了一代人乃至整个社会。",
    "note": "之所以……是因为…… (HSK 5) + 乃至.",
    "pair": "之所以……是因为……",
    "answerPy": "Zhè běn shū zhīsuǒyǐ chūmíng, shì yīnwèi tā yǐngxiǎng le yí dài rén nǎizhì zhěnggè shèhuì."
   }
  ],
  "n": 12,
  "lesson": 1,
  "ex_zh": "这些学校可能十几年前乃至一百年前就有了。",
  "ex_py": "Zhèxiē xuéxiào kěnéng shíjǐ nián qián nǎizhì yìbǎi nián qián jiù yǒu le.",
  "ex_vn": "Những trường này có lẽ đã có từ hơn chục năm, thậm chí cả trăm năm trước."
 },
 {
  "zh": "师资",
  "py": "shīzī",
  "pos": "Danh từ",
  "vn": "đội ngũ giáo viên, nguồn giáo viên",
  "hv": "sư tư",
  "em": "👩‍🏫",
  "explain": [
   "Chỉ những người có thể làm giáo viên, nhân tài giảng dạy (指可以当教师的人才). Không đếm từng người, mà nói về đội ngũ nói chung.",
   "Cụm hay gặp nhất: 师资力量 (lực lượng giáo viên, chất lượng đội ngũ dạy) — 师资力量雄厚 / 薄弱; 培养师资, 师资不足."
  ],
  "usage": "师资力量 + 雄厚 / 强 / 薄弱; 培养师资; 师资不足 / 短缺.",
  "collo": [
   "师资力量",
   "培养师资",
   "师资不足",
   "师资队伍"
  ],
  "exList": [
   {
    "zh": "就因为师资力量雄厚，使周边的房子越发吃香。",
    "vn": "Chỉ vì đội ngũ giáo viên hùng hậu mà nhà cửa xung quanh ngày càng đắt khách.",
    "py": "Jiù yīnwèi shīzī lìliang xiónghòu, shǐ zhōubiān de fángzi yuèfā chīxiāng."
   },
   {
    "zh": "山区学校师资不足，一个老师常常要教好几门课。",
    "vn": "Trường vùng núi thiếu giáo viên, một thầy cô thường phải dạy mấy môn.",
    "py": "Shānqū xuéxiào shīzī bùzú, yí ge lǎoshī chángcháng yào jiāo hǎojǐ mén kè."
   },
   {
    "zh": "这所大学每年都派年轻老师出国进修，重视培养师资。",
    "vn": "Trường đại học này năm nào cũng cử giáo viên trẻ ra nước ngoài bồi dưỡng, rất coi trọng việc đào tạo đội ngũ giảng dạy.",
    "py": "Zhè suǒ dàxué měinián dōu pài niánqīng lǎoshī chūguó jìn xiū, zhòngshì péiyǎng shīzī."
   }
  ],
  "colloFull": [
   {
    "zh": "师资力量",
    "vn": "lực lượng giáo viên",
    "py": "Shīzī lìliang"
   },
   {
    "zh": "培养师资",
    "vn": "đào tạo đội ngũ giáo viên",
    "py": "Péiyǎng shīzī"
   },
   {
    "zh": "师资不足",
    "vn": "thiếu giáo viên",
    "py": "Shīzī bùzú"
   },
   {
    "zh": "师资队伍",
    "vn": "đội ngũ giáo viên",
    "py": "Shīzī duìwu"
   },
   {
    "zh": "优秀师资",
    "vn": "giáo viên giỏi",
    "py": "Yōuxiù shīzī"
   }
  ],
  "patterns": [
   {
    "s": "……的师资力量 + 雄厚 / 薄弱",
    "m": "Đội ngũ giáo viên của … hùng hậu / yếu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chọn trường cho con, nhiều phụ huynh quan tâm nhất là đội ngũ giáo viên.",
    "answer": "给孩子选学校，很多家长最关心的是师资力量。",
    "note": "Câu chẻ ……的是…… nhấn mạnh điều quan tâm nhất.",
    "pair": "……的是……",
    "answerPy": "Gěi háizi xuǎn xuéxiào, hěn duō jiāzhǎng zuì guānxīn de shì shīzī lìliang."
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn rút ngắn khoảng cách giữa trường thành thị và nông thôn, trước hết phải giải quyết vấn đề thiếu giáo viên.",
    "answer": "要缩小城乡学校之间的差距，首先要解决师资不足的问题。",
    "note": "缩小差距 = rút ngắn khoảng cách; 首先要 = trước hết phải.",
    "pair": "缩小差距",
    "answerPy": "Yào suōxiǎo chéngxiāng xuéxiào zhījiān de chājù, shǒuxiān yào jiějué shīzī bùzú de wèntí."
   }
  ],
  "n": 13,
  "lesson": 1,
  "ex_zh": "就因为师资力量雄厚，使周边的房子越发吃香。",
  "ex_py": "Jiù yīnwèi shīzī lìliang xiónghòu, shǐ zhōubiān de fángzi yuèfā chīxiāng.",
  "ex_vn": "Chỉ vì đội ngũ giáo viên hùng hậu mà nhà cửa xung quanh ngày càng đắt khách."
 },
 {
  "zh": "雄厚",
  "py": "xiónghòu",
  "pos": "Tính từ",
  "vn": "hùng hậu, dồi dào",
  "hv": "hùng hậu",
  "em": "💪",
  "explain": [
   "(Nhân lực, vật lực…) đầy đủ, dồi dào ((人力、物力等) 充足). Nói về sức mạnh, tiền vốn, lực lượng — KHÔNG dùng tả người cụ thể hay đồ vật nhỏ.",
   "Theo sách (词语搭配): 实力雄厚, 资金雄厚, 国力雄厚, 警力雄厚. Trùng với Hán Việt “hùng hậu” — dễ nhớ, nhưng tiếng Trung dùng rộng hơn cho tiền vốn (资金雄厚 = vốn dồi dào)."
  ],
  "usage": "N + 雄厚 / 雄厚的 + N: 实力, 资金, 国力, 警力, 师资力量, 财力.",
  "collo": [
   "实力雄厚",
   "资金雄厚",
   "国力雄厚",
   "警力雄厚"
  ],
  "exList": [
   {
    "zh": "一开始这些学校旁边是没有那么多房子的，就因为师资力量雄厚，使周边的房子越发吃香。",
    "vn": "Lúc đầu cạnh những trường này không có nhiều nhà như vậy, chỉ vì đội ngũ giáo viên hùng hậu mà nhà cửa xung quanh ngày càng đắt khách.",
    "py": "Yì kāishǐ zhèxiē xuéxiào pángbiān shì méiyǒu nàme duō fángzi de, jiù yīnwèi shīzī lìliang xiónghòu, shǐ zhōubiān de fángzi yuèfā chīxiāng."
   },
   {
    "zh": "亚运会工程的完工显示了首都建筑业的雄厚实力。",
    "vn": "Việc hoàn thành các công trình Á vận hội cho thấy thực lực hùng hậu của ngành xây dựng thủ đô.",
    "py": "Yàyùnhuì gōngchéng de wángōng xiǎnshì le shǒudū jiànzhù yè de xiónghòu shílì."
   },
   {
    "zh": "他们公司既有雄厚的资金，又拥有充足的货源，自然市场竞争力强。",
    "vn": "Công ty họ vừa có vốn dồi dào, lại có nguồn hàng đầy đủ, đương nhiên sức cạnh tranh trên thị trường mạnh.",
    "py": "Tāmen gōngsī jì yǒu xiónghòu de zījīn, yòu yōngyǒu chōngzú de huòyuán, zìrán shìchǎng jìngzhēnglì qiáng."
   }
  ],
  "colloFull": [
   {
    "zh": "实力雄厚",
    "vn": "thực lực hùng hậu",
    "py": "Shílì xiónghòu"
   },
   {
    "zh": "资金雄厚",
    "vn": "vốn dồi dào",
    "py": "Zījīn xiónghòu"
   },
   {
    "zh": "国力雄厚",
    "vn": "sức mạnh quốc gia hùng hậu",
    "py": "Guólì xiónghòu"
   },
   {
    "zh": "警力雄厚",
    "vn": "lực lượng cảnh sát hùng hậu",
    "py": "Jǐng lì xiónghòu"
   },
   {
    "zh": "雄厚的基础",
    "vn": "nền tảng vững chắc",
    "py": "Xiónghòu de jīchǔ"
   }
  ],
  "patterns": [
   {
    "s": "N + 雄厚",
    "m": "(Vốn / thực lực / lực lượng) hùng hậu"
   },
   {
    "s": "雄厚的 + N",
    "m": "… dồi dào, hùng hậu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tuy công ty ấy vốn rất dồi dào, nhưng quản lý không tốt nên vẫn thua lỗ.",
    "answer": "那家公司虽然资金雄厚，但是管理不好，还是亏本了。",
    "note": "虽然……但是……; 亏本 = lỗ vốn.",
    "pair": "虽然……但是……",
    "answerPy": "Nà jiā gōngsī suīrán zījīn xiónghòu, dànshì guǎnlǐ bù hǎo, háishi kuī běn le."
   },
   {
    "promptLang": "vi",
    "prompt": "Nói theo lý thì trường có đội ngũ giáo viên hùng hậu sẽ dạy ra học sinh giỏi, nhưng cũng không hẳn vậy.",
    "answer": "按说师资力量雄厚的学校能教出好学生，但也不尽然。",
    "note": "Ôn 按说 (顶石 Bài 1) + 不尽然.",
    "pair": "按说……但也不尽然",
    "answerPy": "Ànshuō shīzī lìliang xiónghòu de xuéxiào néng jiāo chū hǎo xuésheng, dàn yě bú jìnrán."
   }
  ],
  "n": 14,
  "lesson": 1,
  "ex_zh": "一开始这些学校旁边是没有那么多房子的，就因为师资力量雄厚，使周边的房子越发吃香。",
  "ex_py": "Yì kāishǐ zhèxiē xuéxiào pángbiān shì méiyǒu nàme duō fángzi de, jiù yīnwèi shīzī lìliang xiónghòu, shǐ zhōubiān de fángzi yuèfā chīxiāng.",
  "ex_vn": "Lúc đầu cạnh những trường này không có nhiều nhà như vậy, chỉ vì đội ngũ giáo viên hùng hậu mà nhà cửa xung quanh ngày càng đắt khách."
 },
 {
  "zh": "周边",
  "py": "zhōubiān",
  "pos": "Danh từ",
  "vn": "xung quanh, lân cận",
  "hv": "chu biên",
  "em": "📍",
  "explain": [
   "Xung quanh (周围): 周边地区, 周边国家. Văn viết, hay gặp trong tin tức, quy hoạch.",
   "So với 周围: 周围 dùng được cả khẩu ngữ, cho cả không gian nhỏ (他周围的人); 周边 thiên về khu vực, địa lý (学校周边, 城市周边). Ngoài ra 周边产品 = đồ lưu niệm, sản phẩm ăn theo (merch)."
  ],
  "usage": "……周边 / 周边 + N: 周边地区, 周边国家, 周边环境, 学校周边.",
  "collo": [
   "周边地区",
   "周边国家",
   "学校周边",
   "周边环境"
  ],
  "exList": [
   {
    "zh": "于是名牌大学周边的房价便相应上涨。",
    "vn": "Thế là giá nhà quanh các trường đại học danh tiếng cũng tăng theo.",
    "py": "Yúshì míngpái dàxué zhōubiān de fángjià biàn xiāngyìng shàngzhǎng."
   },
   {
    "zh": "周末很多城里人开车去周边的农村度假。",
    "vn": "Cuối tuần nhiều người thành phố lái xe về vùng nông thôn lân cận nghỉ ngơi.",
    "py": "Zhōumò hěn duō chéng lǐ rén kāichē qù zhōubiān de nóngcūn dùjià."
   },
   {
    "zh": "为了孩子的安全，学校周边不允许开网吧。",
    "vn": "Vì an toàn của trẻ em, khu vực quanh trường không được phép mở quán net.",
    "py": "Wèile háizi de ānquán, xuéxiào zhōubiān bù yǔnxǔ kāi wǎng ba."
   }
  ],
  "colloFull": [
   {
    "zh": "周边地区",
    "vn": "khu vực lân cận",
    "py": "Zhōubiān dìqū"
   },
   {
    "zh": "周边国家",
    "vn": "các nước láng giềng",
    "py": "Zhōubiān guójiā"
   },
   {
    "zh": "学校周边",
    "vn": "xung quanh trường",
    "py": "Xuéxiào zhōubiān"
   },
   {
    "zh": "周边环境",
    "vn": "môi trường xung quanh",
    "py": "Zhōubiān huánjìng"
   },
   {
    "zh": "周边产品",
    "vn": "sản phẩm ăn theo, đồ lưu niệm",
    "py": "Zhōubiān chǎnpǐn"
   }
  ],
  "patterns": [
   {
    "s": "地点 + 周边",
    "m": "Xung quanh địa điểm …"
   },
   {
    "s": "周边 + 地区 / 国家 / 城市",
    "m": "Khu vực / nước / thành phố lân cận"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Từ khi khu này xây ga tàu điện ngầm, giá nhà xung quanh càng ngày càng cao.",
    "answer": "自从这一带建了地铁站，周边的房价就越来越高了。",
    "note": "自从……就…… = từ khi… thì…; 越来越 + tính từ.",
    "pair": "自从……就……",
    "answerPy": "Zìcóng zhè yídài jiàn le dìtiězhàn, zhōubiān de fángjià jiù yuèláiyuè gāo le."
   },
   {
    "promptLang": "vi",
    "prompt": "Môi trường quanh trường này không tốt lắm, quán xá ồn ào quá.",
    "answer": "这所学校的周边环境不太好，小店太吵了。",
    "note": "所 là lượng từ cho trường học; 周边环境.",
    "pair": "所",
    "answerPy": "Zhè suǒ xuéxiào de zhōubiān huánjìng bú tài hǎo, xiǎodiàn tài chǎo le."
   }
  ],
  "n": 15,
  "lesson": 1,
  "ex_zh": "于是名牌大学周边的房价便相应上涨。",
  "ex_py": "Yúshì míngpái dàxué zhōubiān de fángjià biàn xiāngyìng shàngzhǎng.",
  "ex_vn": "Thế là giá nhà quanh các trường đại học danh tiếng cũng tăng theo."
 },
 {
  "zh": "越发",
  "py": "yuèfā",
  "pos": "Phó từ",
  "vn": "càng thêm, ngày càng",
  "hv": "việt phát",
  "em": "⬆️",
  "explain": [
   "Phó từ chỉ mức độ: so với trước kia, mức độ sâu thêm (表示与过去相比，程度加深) = 更加. Tác dụng giống 越……越……, nhưng chỉ cần MỘT vế.",
   "Đứng trước tính từ / động từ tâm lý: 越发吃香, 越发有干劲, 越发感到焦虑. Văn viết hơn 越来越. Đây là điểm ngữ pháp 4 của bài. Đừng hiểu theo Hán Việt “việt phát” (vượt lên phát triển)."
  ],
  "usage": "(Nguyên nhân / thời gian), Chủ ngữ + 越发 + Adj / V tâm lý. Không dùng 很 sau 越发.",
  "collo": [
   "越发吃香",
   "越发严重",
   "越发重要",
   "越发感到"
  ],
  "exList": [
   {
    "zh": "就因为师资力量雄厚，使周边的房子越发吃香。",
    "vn": "Chỉ vì đội ngũ giáo viên hùng hậu mà nhà cửa xung quanh ngày càng đắt khách.",
    "py": "Jiù yīnwèi shīzī lìliang xiónghòu, shǐ zhōubiān de fángzi yuèfā chīxiāng."
   },
   {
    "zh": "几年不见，她越发成熟稳重了。",
    "vn": "Mấy năm không gặp, cô ấy càng thêm chín chắn, điềm đạm.",
    "py": "Jǐ nián bujiàn, tā yuèfā chéngshú wěn zhòng le."
   },
   {
    "zh": "雨越下越大，山路也变得越发难走。",
    "vn": "Mưa càng lúc càng to, đường núi cũng càng thêm khó đi.",
    "py": "Yǔ yuè xià yuè dà, shānlù yě biànde yuèfā nán zǒu."
   }
  ],
  "colloFull": [
   {
    "zh": "越发吃香",
    "vn": "càng được ưa chuộng",
    "py": "Yuèfā chīxiāng"
   },
   {
    "zh": "越发严重",
    "vn": "càng nghiêm trọng",
    "py": "Yuèfā yánzhòng"
   },
   {
    "zh": "越发重要",
    "vn": "càng quan trọng",
    "py": "Yuèfā zhòngyào"
   },
   {
    "zh": "越发感到",
    "vn": "càng cảm thấy",
    "py": "Yuèfā gǎndào"
   },
   {
    "zh": "越发有干劲",
    "vn": "càng hăng hái",
    "py": "Yuèfā yǒu gànjìn"
   }
  ],
  "patterns": [
   {
    "s": "……，A 越发 + Adj 了",
    "m": "… nên A càng thêm …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sau khi được thầy khen, cậu ấy học càng thêm chăm chỉ.",
    "answer": "受到老师表扬以后，他学习越发努力了。",
    "note": "越发 + tính từ + 了 (thay đổi so với trước).",
    "pair": "越发……了",
    "answerPy": "Shòudào lǎoshī biǎoyáng yǐhòu, tā xuéxí yuèfā nǔlì le."
   },
   {
    "promptLang": "vi",
    "prompt": "Con càng lớn, bố mẹ càng thấy chuyện chọn trường quan trọng.",
    "answer": "孩子年龄越大，父母越发觉得选学校重要。",
    "note": "Vế trước dùng 越 + Adj, vế sau dùng 越发: tương đương 越……越…….",
    "pair": "越……越发……",
    "answerPy": "Háizi niánlíng yuè dà, fùmǔ yuèfā juéde xuǎn xuéxiào zhòngyào."
   }
  ],
  "n": 16,
  "lesson": 1,
  "ex_zh": "就因为师资力量雄厚，使周边的房子越发吃香。",
  "ex_py": "Jiù yīnwèi shīzī lìliang xiónghòu, shǐ zhōubiān de fángzi yuèfā chīxiāng.",
  "ex_vn": "Chỉ vì đội ngũ giáo viên hùng hậu mà nhà cửa xung quanh ngày càng đắt khách."
 },
 {
  "zh": "吃香",
  "py": "chīxiāng",
  "pos": "Tính từ",
  "vn": "được ưa chuộng, “đắt khách”",
  "hv": "cật hương",
  "em": "🔥",
  "explain": [
   "Được hoan nghênh, được coi trọng (受欢迎；受重视): 这种产品在市场上很吃香. Khẩu ngữ, sinh động.",
   "BẪY: không phải “ăn thơm”. Dùng cho người, nghề, hàng hoá, nhà cửa: 这个专业很吃香 (ngành này đang hot), 有经验的人在哪儿都吃香."
  ],
  "usage": "A + (很 / 越发 / 特别) 吃香; 在……很吃香; 吃得开 (gần nghĩa, khẩu ngữ). (từ mở rộng *)",
  "collo": [
   "很吃香",
   "越发吃香",
   "在市场上吃香",
   "吃香的专业"
  ],
  "exList": [
   {
    "zh": "就因为师资力量雄厚，使周边的房子越发吃香。",
    "vn": "Chỉ vì đội ngũ giáo viên hùng hậu mà nhà cửa xung quanh ngày càng đắt khách.",
    "py": "Jiù yīnwèi shīzī lìliang xiónghòu, shǐ zhōubiān de fángzi yuèfā chīxiāng."
   },
   {
    "zh": "这种产品在市场上很吃香，一上架就卖光了。",
    "vn": "Sản phẩm này rất được ưa chuộng trên thị trường, vừa lên kệ đã bán hết.",
    "py": "Zhè zhǒng chǎnpǐn zài shìchǎng shàng hěn chīxiāng, yí shàng jià jiù màiguāng le."
   },
   {
    "zh": "现在会说两三门外语的人在外企特别吃香。",
    "vn": "Bây giờ người biết hai ba ngoại ngữ cực kỳ được săn đón ở công ty nước ngoài.",
    "py": "Xiànzài huì shuō liǎng sān mén wàiyǔ de rén zài wài qǐ tèbié chīxiāng."
   }
  ],
  "colloFull": [
   {
    "zh": "很吃香",
    "vn": "rất được ưa chuộng",
    "py": "Hěn chīxiāng"
   },
   {
    "zh": "越发吃香",
    "vn": "càng lúc càng đắt khách",
    "py": "Yuèfā chīxiāng"
   },
   {
    "zh": "在市场上吃香",
    "vn": "được thị trường ưa chuộng",
    "py": "Zài shìchǎng shàng chīxiāng"
   },
   {
    "zh": "吃香的专业",
    "vn": "ngành học đang hot",
    "py": "Chīxiāng de zhuānyè"
   },
   {
    "zh": "不再吃香",
    "vn": "không còn được chuộng",
    "py": "Bú zài chīxiāng"
   }
  ],
  "patterns": [
   {
    "s": "A 在 + nơi / nhóm người + 很吃香",
    "m": "A rất được ưa chuộng ở …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mấy năm trước ngành này rất hot, bây giờ thì không còn được chuộng nữa.",
    "answer": "这个专业前几年很吃香，现在已经不再吃香了。",
    "note": "不再……了 = không còn… nữa.",
    "pair": "不再……了",
    "answerPy": "Zhège zhuānyè qián jǐ nián hěn chīxiāng, xiànzài yǐjīng bú zài chīxiāng le."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhà gần trường điểm xưa nay luôn đắt khách.",
    "answer": "重点学校附近的房子历来都很吃香。",
    "note": "Ôn 历来 (顶石 Bài 1) = xưa nay vẫn.",
    "pair": "历来",
    "answerPy": "Zhòngdiǎn xuéxiào fùjìn de fángzi lìlái dōu hěn chīxiāng."
   }
  ],
  "n": 17,
  "lesson": 1,
  "ex_zh": "就因为师资力量雄厚，使周边的房子越发吃香。",
  "ex_py": "Jiù yīnwèi shīzī lìliang xiónghòu, shǐ zhōubiān de fángzi yuèfā chīxiāng.",
  "ex_vn": "Chỉ vì đội ngũ giáo viên hùng hậu mà nhà cửa xung quanh ngày càng đắt khách."
 },
 {
  "zh": "不妨",
  "py": "bùfáng",
  "pos": "Phó từ",
  "vn": "cứ thử…, không ngại gì mà không…",
  "hv": "bất phương",
  "em": "👍",
  "explain": [
   "Phó từ ngữ khí: có thể thử làm, sai cũng không sao (表示可以试试去做，错了也不要紧). Dùng để GỢI Ý nhẹ nhàng, lịch sự.",
   "Đứng trước động từ: 你不妨试一试, 我们不妨来看看. 妨 = trở ngại → “không có trở ngại gì”. Đây là điểm ngữ pháp 6. Phân biệt: 何必 = cần gì phải (khuyên đừng làm); 未免 = khó tránh khỏi hơi… (chê)."
  ],
  "usage": "Chủ ngữ + 不妨 + V (一V / V一V / V看). Không có dạng khẳng định 妨.",
  "collo": [
   "不妨试试",
   "不妨想一想",
   "不妨来看看",
   "不妨直说"
  ],
  "exList": [
   {
    "zh": "我们不妨来看看这些学区房的来历。",
    "vn": "Chúng ta cứ thử xem qua lai lịch của những căn nhà khu trường điểm này.",
    "py": "Wǒmen bùfáng lái kànkan zhèxiē xuéqūfáng de láilì."
   },
   {
    "zh": "你要是拿不定主意，不妨先问问父母的看法。",
    "vn": "Nếu bạn chưa quyết được thì cứ thử hỏi ý kiến bố mẹ trước xem.",
    "py": "Nǐ yàoshi ná bú dìng zhǔyi, bùfáng xiān wènwen fùmǔ de kànfǎ."
   },
   {
    "zh": "这个问题一时想不出答案，不妨换个时间再考虑。",
    "vn": "Vấn đề này nhất thời chưa nghĩ ra lời giải, cứ để lúc khác suy nghĩ lại.",
    "py": "Zhège wèntí yìshí xiǎng bu chū dá'àn, bùfáng huàn ge shíjiān zài kǎolǜ."
   }
  ],
  "colloFull": [
   {
    "zh": "不妨试试",
    "vn": "cứ thử xem",
    "py": "Bùfáng shìshi"
   },
   {
    "zh": "不妨想一想",
    "vn": "thử nghĩ xem",
    "py": "Bùfáng xiǎng yi xiǎng"
   },
   {
    "zh": "不妨来看看",
    "vn": "thử xem qua",
    "py": "Bùfáng lái kànkan"
   },
   {
    "zh": "不妨直说",
    "vn": "cứ nói thẳng",
    "py": "Bùfáng zhí shuō"
   },
   {
    "zh": "不妨一试",
    "vn": "không ngại thử một lần",
    "py": "Bùfáng yí shì"
   }
  ],
  "patterns": [
   {
    "s": "（你 / 我们）不妨 + V 一 V / V 看",
    "m": "Cứ thử … xem"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có ý kiến gì thì cứ nói thẳng, đừng giữ trong lòng.",
    "answer": "有什么意见不妨直说，别憋在心里。",
    "note": "不妨 + V: gợi ý nhẹ nhàng; 憋 = nén, giữ trong lòng.",
    "pair": "不妨",
    "answerPy": "Yǒu shénme yìjiàn bùfáng zhí shuō, bié biē zài xīnli."
   },
   {
    "promptLang": "vi",
    "prompt": "Đừng tốn công tâm cơ mua nhà khu trường điểm nữa, cứ thử dành nhiều thời gian bên con hơn xem.",
    "answer": "别再费尽心机买学区房了，不妨多花点时间陪陪孩子。",
    "note": "Ôn 费尽心机 (顶石 Bài 1) = vắt óc tìm mọi cách; 不妨 + V = cứ thử.",
    "pair": "费尽心机",
    "answerPy": "Bié zài fèijìn-xīnjī mǎi xuéqūfáng le, bùfáng duō huā diǎn shíjiān péipei háizi."
   }
  ],
  "n": 18,
  "lesson": 1,
  "ex_zh": "我们不妨来看看这些学区房的来历。",
  "ex_py": "Wǒmen bùfáng lái kànkan zhèxiē xuéqūfáng de láilì.",
  "ex_vn": "Chúng ta cứ thử xem qua lai lịch của những căn nhà khu trường điểm này."
 },
 {
  "zh": "来历",
  "py": "láilì",
  "pos": "Danh từ",
  "vn": "lai lịch, nguồn gốc",
  "hv": "lai lịch",
  "em": "📜",
  "explain": [
   "Bối cảnh lịch sử của người hoặc sự vật (人或事物的历史背景): 查明来历, 来历不明.",
   "Trùng Hán Việt “lai lịch”. Nói về người thì hơi trang trọng / có ý nghi ngờ (来历不明的人 = người không rõ lai lịch); nói về sự vật thì là “nguồn gốc ra đời” (春节的来历)."
  ],
  "usage": "……的来历; 查明来历; 来历不明; 有来历 (có nguồn gốc, không tầm thường).",
  "collo": [
   "查明来历",
   "来历不明",
   "节日的来历",
   "有来历"
  ],
  "exList": [
   {
    "zh": "我们不妨来看看这些学区房的来历。",
    "vn": "Chúng ta cứ thử xem qua lai lịch của những căn nhà khu trường điểm này.",
    "py": "Wǒmen bùfáng lái kànkan zhèxiē xuéqūfáng de láilì."
   },
   {
    "zh": "警察正在查明这笔来历不明的钱是从哪儿来的。",
    "vn": "Cảnh sát đang điều tra làm rõ khoản tiền không rõ nguồn gốc này từ đâu ra.",
    "py": "Jǐngchá zhèngzài chámíng zhè bǐ láilì bù míng de qián shì cóng nǎr lái de."
   },
   {
    "zh": "老师给我们讲了中秋节的来历和传说。",
    "vn": "Cô giáo kể cho chúng tôi nghe về nguồn gốc và truyền thuyết của Tết Trung thu.",
    "py": "Lǎoshī gěi wǒmen jiǎng le zhōngqiūjié de láilì hé chuánshuō."
   }
  ],
  "colloFull": [
   {
    "zh": "查明来历",
    "vn": "làm rõ lai lịch",
    "py": "Chámíng láilì"
   },
   {
    "zh": "来历不明",
    "vn": "không rõ lai lịch",
    "py": "Láilì bù míng"
   },
   {
    "zh": "节日的来历",
    "vn": "nguồn gốc ngày lễ",
    "py": "Jiérì de láilì"
   },
   {
    "zh": "有来历",
    "vn": "có lai lịch (không tầm thường)",
    "py": "Yǒu láilì"
   },
   {
    "zh": "名字的来历",
    "vn": "nguồn gốc cái tên",
    "py": "Míngzi de láilì"
   }
  ],
  "patterns": [
   {
    "s": "A 的来历",
    "m": "Nguồn gốc / lai lịch của A"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cái tên của con phố này có nguồn gốc khá thú vị.",
    "answer": "这条街的名字很有来历。",
    "note": "很有来历 = có lai lịch, có tích (đáng kể).",
    "pair": "有来历",
    "answerPy": "Zhè tiáo jiē de míngzi hěn yǒu láilì."
   },
   {
    "promptLang": "vi",
    "prompt": "Đừng tuỳ tiện mua đồ không rõ nguồn gốc trên mạng.",
    "answer": "不要随便在网上买来历不明的东西。",
    "note": "来历不明 làm định ngữ + 的 + danh từ.",
    "pair": "来历不明",
    "answerPy": "Búyào suíbiàn zài wǎngshang mǎi láilì bù míng de dōngxi."
   }
  ],
  "n": 19,
  "lesson": 1,
  "ex_zh": "我们不妨来看看这些学区房的来历。",
  "ex_py": "Wǒmen bùfáng lái kànkan zhèxiē xuéqūfáng de láilì.",
  "ex_vn": "Chúng ta cứ thử xem qua lai lịch của những căn nhà khu trường điểm này."
 },
 {
  "zh": "起跑线",
  "py": "qǐpǎoxiàn",
  "pos": "Danh từ",
  "vn": "vạch xuất phát",
  "hv": "khởi bào tuyến",
  "em": "🏁",
  "explain": [
   "Vạch đánh dấu điểm bắt đầu khi chạy thi (赛跑时起点的标志线): 在同一起跑线上展开公平竞争.",
   "Nghĩa bóng rất hay gặp trong chủ đề giáo dục: 赢在起跑线上 (thắng ngay từ vạch xuất phát) — khẩu hiệu khiến phụ huynh cho con học thêm từ rất sớm; 输在起跑线上 (thua ngay từ đầu)."
  ],
  "usage": "赢 / 输 + 在起跑线上; 站在同一起跑线上.",
  "collo": [
   "赢在起跑线上",
   "输在起跑线上",
   "同一起跑线",
   "人生的起跑线"
  ],
  "exList": [
   {
    "zh": "众所周知现在太多人想让孩子赢在起跑线上。",
    "vn": "Ai cũng biết bây giờ quá nhiều người muốn con mình “thắng ngay từ vạch xuất phát”.",
    "py": "Zhòngsuǒzhōuzhī xiànzài tài duō rén xiǎng ràng háizi yíng zài qǐpǎoxiàn shàng."
   },
   {
    "zh": "比赛开始前，运动员们都站在起跑线上做准备。",
    "vn": "Trước khi thi đấu, các vận động viên đều đứng ở vạch xuất phát chuẩn bị.",
    "py": "Bǐsài kāishǐ qián, yùndòngyuánmen dōu zhàn zài qǐpǎoxiàn shàng zuò zhǔnbèi."
   },
   {
    "zh": "人生是一场马拉松，暂时落后不等于输在了起跑线上。",
    "vn": "Cuộc đời là một cuộc marathon, tạm thời tụt lại không có nghĩa là đã thua từ vạch xuất phát.",
    "py": "Rénshēng shì yì chǎng mǎlāsōng, zànshí luòhòu bù děngyú shū zài le qǐpǎoxiàn shàng."
   }
  ],
  "colloFull": [
   {
    "zh": "赢在起跑线上",
    "vn": "thắng từ vạch xuất phát",
    "py": "Yíng zài qǐpǎoxiàn shàng"
   },
   {
    "zh": "输在起跑线上",
    "vn": "thua ngay từ đầu",
    "py": "Shū zài qǐpǎoxiàn shàng"
   },
   {
    "zh": "同一起跑线",
    "vn": "cùng vạch xuất phát",
    "py": "Tóngyī qǐpǎoxiàn"
   },
   {
    "zh": "人生的起跑线",
    "vn": "vạch xuất phát của cuộc đời",
    "py": "Rénshēng de qǐpǎoxiàn"
   },
   {
    "zh": "站在起跑线上",
    "vn": "đứng ở vạch xuất phát",
    "py": "Zhàn zài qǐpǎoxiàn shàng"
   }
  ],
  "patterns": [
   {
    "s": "让孩子赢在起跑线上",
    "m": "Cho con “thắng từ vạch xuất phát”"
   },
   {
    "s": "站在同一起跑线上竞争",
    "m": "Cạnh tranh công bằng từ cùng một điểm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Để con không thua từ vạch xuất phát, chị ấy cho con đi học thêm từ năm ba tuổi.",
    "answer": "为了不让孩子输在起跑线上，她从孩子三岁起就让他上补习班。",
    "note": "为了不让…… = để không để …; 从……起 = từ … trở đi.",
    "pair": "为了……",
    "answerPy": "Wèile bú ràng háizi shū zài qǐpǎoxiàn shàng, tā cóng háizi sān suì qǐ jiù ràng tā shàng bǔxíbān."
   },
   {
    "promptLang": "vi",
    "prompt": "Giáo dục công bằng chính là để mọi đứa trẻ đứng trên cùng một vạch xuất phát.",
    "answer": "教育公平就是让每个孩子站在同一起跑线上。",
    "note": "让 + người + V; 同一起跑线 (cùng một vạch).",
    "pair": "让",
    "answerPy": "Jiàoyù gōngpíng jiùshì ràng měi ge háizi zhàn zài tóngyī qǐpǎoxiàn shàng."
   }
  ],
  "n": 20,
  "lesson": 1,
  "ex_zh": "众所周知现在太多人想让孩子赢在起跑线上。",
  "ex_py": "Zhòngsuǒzhōuzhī xiànzài tài duō rén xiǎng ràng háizi yíng zài qǐpǎoxiàn shàng.",
  "ex_vn": "Ai cũng biết bây giờ quá nhiều người muốn con mình “thắng ngay từ vạch xuất phát”."
 },
 {
  "zh": "所属",
  "py": "suǒshǔ",
  "pos": "Tính từ",
  "vn": "mình thuộc về, trực thuộc",
  "hv": "sở thuộc",
  "em": "🏷️",
  "explain": [
   "Thuộc về (属于的): 所属学校 (trường mà mình thuộc về), 所属机构 (cơ quan trực thuộc). Luôn đứng trước danh từ làm định ngữ.",
   "Văn viết, hành chính. 所 + động từ tạo cụm “cái mà…”: 所属 = cái mà (mình) thuộc về. Trong bài: 所属学区 = khu tuyển sinh mà ngôi trường đó thuộc về."
  ],
  "usage": "所属 + N: 所属学校, 所属机构, 所属单位, 所属学区; ……及其所属…….",
  "collo": [
   "所属学校",
   "所属机构",
   "所属单位",
   "所属学区"
  ],
  "exList": [
   {
    "zh": "于是不停地在所属学区买买买，房价便自然水涨船高了。",
    "vn": "Thế là cứ mua, mua, mua không ngừng trong khu tuyển sinh của trường đó, giá nhà đương nhiên “nước lên thuyền lên”.",
    "py": "Yúshì bù tíng de zài suǒshǔ xuéqū mǎi mǎi mǎi, fángjià biàn zìrán shuǐzhǎng-chuángāo le."
   },
   {
    "zh": "请在表格上写清楚你的姓名和所属单位。",
    "vn": "Xin ghi rõ họ tên và đơn vị công tác của bạn vào bảng.",
    "py": "Qǐng zài biǎogé shàng xiě qīngchu nǐ de xìngmíng hé suǒshǔ dānwèi."
   },
   {
    "zh": "这家医院和它所属的几个社区诊所共用一套系统。",
    "vn": "Bệnh viện này dùng chung một hệ thống với mấy phòng khám cộng đồng trực thuộc nó.",
    "py": "Zhè jiā yīyuàn hé tā suǒshǔ de jǐ ge shèqū zhěn suǒ gòng yòng yí tào xìtǒng."
   }
  ],
  "colloFull": [
   {
    "zh": "所属学校",
    "vn": "trường mình thuộc về",
    "py": "Suǒshǔ xuéxiào"
   },
   {
    "zh": "所属机构",
    "vn": "cơ quan trực thuộc",
    "py": "Suǒshǔ jīgòu"
   },
   {
    "zh": "所属单位",
    "vn": "đơn vị công tác",
    "py": "Suǒshǔ dānwèi"
   },
   {
    "zh": "所属学区",
    "vn": "khu tuyển sinh tương ứng",
    "py": "Suǒshǔ xuéqū"
   },
   {
    "zh": "所属部门",
    "vn": "bộ phận trực thuộc",
    "py": "Suǒshǔ bùmén"
   }
  ],
  "patterns": [
   {
    "s": "所属 + N",
    "m": "N mà (ai / cái gì) thuộc về"
   },
   {
    "s": "A 及其所属 B",
    "m": "A và các B trực thuộc A"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mỗi học sinh chỉ có thể đăng ký vào trường thuộc khu tuyển sinh của mình.",
    "answer": "每个学生只能报名所属学区的学校。",
    "note": "所属 + N làm định ngữ; 只能 = chỉ có thể.",
    "pair": "所属",
    "answerPy": "Měi ge xuésheng zhǐnéng bàomíng suǒshǔ xuéqū de xuéxiào."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhân viên mới trước tiên phải tìm hiểu tình hình của bộ phận mình trực thuộc.",
    "answer": "新员工首先要了解自己所属部门的情况。",
    "note": "自己所属部门 = bộ phận mình trực thuộc.",
    "pair": "自己所属……",
    "answerPy": "Xīn yuángōng shǒuxiān yào liǎojiě zìjǐ suǒshǔ bùmén de qíngkuàng."
   }
  ],
  "n": 21,
  "lesson": 1,
  "ex_zh": "于是不停地在所属学区买买买，房价便自然水涨船高了。",
  "ex_py": "Yúshì bù tíng de zài suǒshǔ xuéqū mǎi mǎi mǎi, fángjià biàn zìrán shuǐzhǎng-chuángāo le.",
  "ex_vn": "Thế là cứ mua, mua, mua không ngừng trong khu tuyển sinh của trường đó, giá nhà đương nhiên “nước lên thuyền lên”."
 },
 {
  "zh": "公立",
  "py": "gōnglì",
  "pos": "Tính từ",
  "vn": "công lập (do nhà nước lập)",
  "hv": "công lập",
  "em": "🏫",
  "explain": [
   "Do chính phủ thành lập (政府设立的): 公立学校, 公立医院. Chỉ làm định ngữ, không dùng 很 phía trước.",
   "Trùng khít Hán Việt “công lập”. Đối lập với 私立 (tư thục, từ 32) và 民办 (dân lập)."
  ],
  "usage": "公立 + 学校 / 医院 / 大学 / 教育. Không nói 很公立.",
  "collo": [
   "公立学校",
   "公立医院",
   "公立大学",
   "公立教育"
  ],
  "exList": [
   {
    "zh": "外国的公立学校区别在于地理位置。",
    "vn": "Các trường công lập ở nước ngoài khác nhau ở vị trí địa lý.",
    "py": "Wàiguó de gōnglì xuéxiào qūbié zàiyú dìlǐ wèizhi."
   },
   {
    "zh": "公立医院的收费比私立医院低，所以病人也多得多。",
    "vn": "Bệnh viện công lập thu phí thấp hơn bệnh viện tư, nên bệnh nhân cũng đông hơn nhiều.",
    "py": "Gōnglì yīyuàn de shōufèi bǐ sīlì yīyuàn dī, suǒyǐ bìngrén yě duōdé duō."
   },
   {
    "zh": "她从小学到大学读的都是公立学校。",
    "vn": "Từ tiểu học đến đại học, cô ấy đều học trường công lập.",
    "py": "Tā cóng xiǎoxué dào dàxué dú de dōu shì gōnglì xuéxiào."
   }
  ],
  "colloFull": [
   {
    "zh": "公立学校",
    "vn": "trường công lập",
    "py": "Gōnglì xuéxiào"
   },
   {
    "zh": "公立医院",
    "vn": "bệnh viện công",
    "py": "Gōnglì yīyuàn"
   },
   {
    "zh": "公立大学",
    "vn": "đại học công lập",
    "py": "Gōnglì dàxué"
   },
   {
    "zh": "公立教育",
    "vn": "giáo dục công lập",
    "py": "Gōnglì jiàoyù"
   },
   {
    "zh": "公立高中",
    "vn": "trường THPT công lập",
    "py": "Gōnglì gāozhōng"
   }
  ],
  "patterns": [
   {
    "s": "公立 ↔ 私立",
    "m": "Công lập ↔ tư thục"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ở Việt Nam, đỗ vào trường THPT công lập tốt không hề dễ.",
    "answer": "在越南，考上好的公立高中可不容易。",
    "note": "可 + 不 + Adj nhấn mạnh (khẩu ngữ); 考上 = thi đỗ.",
    "pair": "可不……",
    "answerPy": "Zài Yuènán, kǎoshàng hǎo de gōnglì gāozhōng kě bù róngyì."
   },
   {
    "promptLang": "vi",
    "prompt": "Trường công lập học phí rẻ, ngược lại cơ sở vật chất lại không kém trường tư.",
    "answer": "公立学校学费便宜，设施反倒不比私立学校差。",
    "note": "Ôn 反倒 (顶石 Bài 1); A 不比 B + Adj = A không kém B.",
    "pair": "反倒",
    "answerPy": "Gōnglì xuéxiào xuéfèi piányi, shèshī fǎndào bù bǐ sīlì xuéxiào chà."
   }
  ],
  "n": 22,
  "lesson": 1,
  "ex_zh": "外国的公立学校区别在于地理位置。",
  "ex_py": "Wàiguó de gōnglì xuéxiào qūbié zàiyú dìlǐ wèizhi.",
  "ex_vn": "Các trường công lập ở nước ngoài khác nhau ở vị trí địa lý."
 },
 {
  "zh": "地理",
  "py": "dìlǐ",
  "pos": "Danh từ",
  "vn": "(vị trí, điều kiện) địa lý",
  "hv": "địa lý",
  "em": "🌏",
  "explain": [
   "Tình hình chung về môi trường tự nhiên, giao thông, khu dân cư và các yếu tố kinh tế – xã hội (自然环境、交通、居民点等社会经济因素等总的情况): 自然地理, 经济地理.",
   "Trùng Hán Việt, nhưng chú ý: trong bài 地理位置 = vị trí (nằm ở đâu), không phải “môn địa lý”. Môn học địa lý cũng gọi 地理 (地理课)."
  ],
  "usage": "地理位置, 地理环境, 自然地理, 经济地理, 地理条件.",
  "collo": [
   "地理位置",
   "地理环境",
   "自然地理",
   "经济地理"
  ],
  "exList": [
   {
    "zh": "外国的公立学校区别在于地理位置。",
    "vn": "Các trường công lập ở nước ngoài khác nhau ở vị trí địa lý.",
    "py": "Wàiguó de gōnglì xuéxiào qūbié zàiyú dìlǐ wèizhi."
   },
   {
    "zh": "这座城市地理位置优越，自古就是重要的交通中心。",
    "vn": "Thành phố này có vị trí địa lý thuận lợi, từ xưa đã là trung tâm giao thông quan trọng.",
    "py": "Zhè zuò chéngshì dìlǐ wèizhi yōuyuè, zìgǔ jiùshì zhòngyào de jiāotōng zhōngxīn."
   },
   {
    "zh": "山区的地理条件比较差，修路的成本特别高。",
    "vn": "Điều kiện địa lý vùng núi khá kém, chi phí làm đường cực kỳ cao.",
    "py": "Shānqū de dìlǐ tiáojiàn bǐjiào chà, xiū lù de chéngběn tèbié gāo."
   }
  ],
  "colloFull": [
   {
    "zh": "地理位置",
    "vn": "vị trí địa lý",
    "py": "Dìlǐ wèizhi"
   },
   {
    "zh": "地理环境",
    "vn": "môi trường địa lý",
    "py": "Dìlǐ huánjìng"
   },
   {
    "zh": "自然地理",
    "vn": "địa lý tự nhiên",
    "py": "Zìrán dìlǐ"
   },
   {
    "zh": "经济地理",
    "vn": "địa lý kinh tế",
    "py": "Jīngjì dìlǐ"
   },
   {
    "zh": "地理条件",
    "vn": "điều kiện địa lý",
    "py": "Dìlǐ tiáojiàn"
   }
  ],
  "patterns": [
   {
    "s": "A 的地理位置 + 优越 / 偏僻",
    "m": "Vị trí của A thuận lợi / hẻo lánh"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hai ngôi trường này khác nhau chủ yếu ở vị trí địa lý.",
    "answer": "这两所学校的区别主要在于地理位置。",
    "note": "区别在于 + N (điểm ngữ pháp 8).",
    "pair": "区别在于",
    "answerPy": "Zhè liǎng suǒ xuéxiào de qūbié zhǔyào zàiyú dìlǐ wèizhi."
   },
   {
    "promptLang": "vi",
    "prompt": "Vì vị trí địa lý thuận lợi, khu này phát triển rất nhanh.",
    "answer": "由于地理位置优越，这一带发展得很快。",
    "note": "由于…… = do, vì (văn viết); 优越 = ưu việt, thuận lợi.",
    "pair": "由于",
    "answerPy": "Yóuyú dìlǐ wèizhi yōuyuè, zhè yídài fāzhǎn de hěn kuài."
   }
  ],
  "n": 23,
  "lesson": 1,
  "ex_zh": "外国的公立学校区别在于地理位置。",
  "ex_py": "Wàiguó de gōnglì xuéxiào qūbié zàiyú dìlǐ wèizhi.",
  "ex_vn": "Các trường công lập ở nước ngoài khác nhau ở vị trí địa lý."
 },
 {
  "zh": "地处",
  "py": "dìchǔ",
  "pos": "Động từ",
  "vn": "nằm ở, toạ lạc ở",
  "hv": "địa xứ",
  "em": "📌",
  "explain": [
   "Về mặt địa lý nằm ở một vị trí nào đó (地理上在某个位置): 地处市中心, 地处闹市. Phải có tân ngữ chỉ nơi chốn.",
   "Văn viết, giới thiệu địa điểm. Chú ý đọc dìchǔ (处 thanh 3 khi là động từ “ở”), không đọc dìchù. Khẩu ngữ nói 在 / 位于."
  ],
  "usage": "A + 地处 + nơi chốn (郊区 / 市中心 / 山区 / 交通要道). (từ mở rộng *)",
  "collo": [
   "地处郊区",
   "地处市中心",
   "地处闹市",
   "地处山区"
  ],
  "exList": [
   {
    "zh": "一些学校地处郊区，另一些学校在市区。",
    "vn": "Một số trường nằm ở ngoại ô, một số khác ở nội thành.",
    "py": "Yìxiē xuéxiào dìchǔ jiāoqū, lìng yìxiē xuéxiào zài shìqū."
   },
   {
    "zh": "这家酒店地处市中心，交通十分方便。",
    "vn": "Khách sạn này toạ lạc ở trung tâm thành phố, giao thông rất thuận tiện.",
    "py": "Zhè jiā jiǔdiàn dìchǔ shì zhōngxīn, jiāotōng shífēn fāngbiàn."
   },
   {
    "zh": "我们学校地处山区，冬天特别冷。",
    "vn": "Trường chúng tôi nằm ở vùng núi, mùa đông cực kỳ lạnh.",
    "py": "Wǒmen xuéxiào dìchǔ shānqū, dōngtiān tèbié lěng."
   }
  ],
  "colloFull": [
   {
    "zh": "地处郊区",
    "vn": "nằm ở ngoại ô",
    "py": "Dìchǔ jiāoqū"
   },
   {
    "zh": "地处市中心",
    "vn": "nằm ở trung tâm",
    "py": "Dìchǔ shì zhōngxīn"
   },
   {
    "zh": "地处闹市",
    "vn": "nằm giữa phố đông",
    "py": "Dìchǔ nào shì"
   },
   {
    "zh": "地处山区",
    "vn": "nằm ở vùng núi",
    "py": "Dìchǔ shānqū"
   },
   {
    "zh": "地处偏远",
    "vn": "nằm ở nơi xa xôi",
    "py": "Dìchǔ piānyuǎn"
   }
  ],
  "patterns": [
   {
    "s": "A 地处 + nơi chốn，……",
    "m": "A nằm ở …, (nên) …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ngôi làng này nằm ở vùng xa xôi, nên trẻ con đi học rất bất tiện.",
    "answer": "这个村子地处偏远，所以孩子们上学很不方便。",
    "note": "地处 + nơi chốn; 所以 nối kết quả.",
    "pair": "地处……，所以……",
    "answerPy": "Zhège cūnzi dìchǔ piānyuǎn, suǒyǐ háizimen shàngxué hěn bù fāngbiàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Tuy trường nằm giữa phố đông đúc, nhưng trong khuôn viên lại rất yên tĩnh.",
    "answer": "学校虽然地处闹市，校园里却很安静。",
    "note": "虽然……却…… — 却 đứng sau chủ ngữ vế sau.",
    "pair": "虽然……却……",
    "answerPy": "Xuéxiào suīrán dìchǔ nào shì, xiàoyuán lǐ què hěn ānjìng."
   }
  ],
  "n": 24,
  "lesson": 1,
  "ex_zh": "一些学校地处郊区，另一些学校在市区。",
  "ex_py": "Yìxiē xuéxiào dìchǔ jiāoqū, lìng yìxiē xuéxiào zài shìqū.",
  "ex_vn": "Một số trường nằm ở ngoại ô, một số khác ở nội thành."
 },
 {
  "zh": "轮换",
  "py": "lúnhuàn",
  "pos": "Động từ",
  "vn": "luân phiên, thay phiên nhau",
  "hv": "luân hoán",
  "em": "🔄",
  "explain": [
   "Lần lượt thay thế nhau (依次替换): 轮换休息, 轮换演出. 轮 = lượt, vòng; 换 = đổi.",
   "Theo sách (词语搭配): 轮换 + N — 轮换休息, 轮换演出, 定期轮换, 轮换岗位; 轮换制度 = chế độ luân chuyển (giáo viên luân chuyển giữa các trường nên chất lượng đều nhau)."
  ],
  "usage": "轮换 + V / N; 定期轮换; 轮换着 + V; 教师轮换制度.",
  "collo": [
   "轮换休息",
   "轮换演出",
   "定期轮换",
   "轮换岗位"
  ],
  "exList": [
   {
    "zh": "至于师资力量，因为有教师轮换制度，所以相差无几。",
    "vn": "Còn về đội ngũ giáo viên, vì có chế độ luân chuyển giáo viên nên chênh lệch không đáng kể.",
    "py": "Zhìyú shīzī lìliang, yīnwèi yǒu jiàoshī lúnhuàn zhìdù, suǒyǐ xiāngchà wújǐ."
   },
   {
    "zh": "组里的同学轮换着去参加学习。",
    "vn": "Các bạn trong tổ thay phiên nhau đi học tập.",
    "py": "Zǔ lǐ de tóngxué lúnhuàn zhe qù cānjiā xuéxí."
   },
   {
    "zh": "新员工入职后，有一年的岗位轮换期。",
    "vn": "Nhân viên mới sau khi vào làm có một năm luân chuyển vị trí công việc.",
    "py": "Xīn yuángōng rùzhí hòu, yǒu yì nián de gǎngwèi lúnhuàn qī."
   }
  ],
  "colloFull": [
   {
    "zh": "轮换休息",
    "vn": "thay phiên nghỉ",
    "py": "Lúnhuàn xiūxi"
   },
   {
    "zh": "轮换演出",
    "vn": "luân phiên biểu diễn",
    "py": "Lúnhuàn yǎnchū"
   },
   {
    "zh": "定期轮换",
    "vn": "luân chuyển định kỳ",
    "py": "Dìngqī lúnhuàn"
   },
   {
    "zh": "轮换岗位",
    "vn": "luân chuyển vị trí",
    "py": "Lúnhuàn gǎngwèi"
   },
   {
    "zh": "教师轮换制度",
    "vn": "chế độ luân chuyển giáo viên",
    "py": "Jiàoshī lúnhuàn zhìdù"
   }
  ],
  "patterns": [
   {
    "s": "A（们）轮换着 + V",
    "m": "A thay phiên nhau làm …"
   },
   {
    "s": "定期轮换 + N",
    "m": "Định kỳ luân chuyển …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bệnh viện này yêu cầu bác sĩ định kỳ luân chuyển giữa các khoa.",
    "answer": "这家医院要求医生在各科室之间定期轮换。",
    "note": "在 A 之间 + V = (làm gì) giữa các A.",
    "pair": "定期轮换",
    "answerPy": "Zhè jiā yīyuàn yāoqiú yīshēng zài gè kē shì zhījiān dìngqī lúnhuàn."
   },
   {
    "promptLang": "vi",
    "prompt": "Ba anh em thay phiên nhau chăm sóc mẹ ốm, không ai kêu mệt.",
    "answer": "兄弟三个轮换着照顾生病的妈妈，谁也不喊累。",
    "note": "轮换着 + V; 谁也不…… = không ai….",
    "pair": "轮换着",
    "answerPy": "Xiōngdì sān ge lúnhuàn zhe zhàogu shēngbìng de māma, shuí yě bù hǎn lèi."
   }
  ],
  "n": 25,
  "lesson": 1,
  "ex_zh": "至于师资力量，因为有教师轮换制度，所以相差无几。",
  "ex_py": "Zhìyú shīzī lìliang, yīnwèi yǒu jiàoshī lúnhuàn zhìdù, suǒyǐ xiāngchà wújǐ.",
  "ex_vn": "Còn về đội ngũ giáo viên, vì có chế độ luân chuyển giáo viên nên chênh lệch không đáng kể."
 },
 {
  "zh": "区分",
  "py": "qūfēn",
  "pos": "Động từ",
  "vn": "phân biệt, phân định",
  "hv": "khu phân",
  "em": "⚖️",
  "explain": [
   "Phân biệt (区别): 区分优劣. Nhấn mạnh hành động TÁCH RA, nhận ra cái nào là cái nào.",
   "Theo sách (词语搭配): 区分优劣, 难以区分, 区分不同, 区分等级. So với 区别: 区别 vừa là động từ vừa là DANH TỪ (有区别, 区别在于); 区分 chủ yếu là động từ (xem phần Phân biệt từ gần nghĩa)."
  ],
  "usage": "区分 A 和 B / A 与 B; 区分 + 优劣 / 等级 / 真假; 难以区分.",
  "collo": [
   "区分优劣",
   "难以区分",
   "区分不同",
   "区分等级"
  ],
  "exList": [
   {
    "zh": "那如何区分好学区和坏学区呢？",
    "vn": "Vậy làm sao phân biệt khu trường tốt và khu trường kém?",
    "py": "Nà rúhé qūfēn hǎo xuéqū hé huài xuéqū ne?"
   },
   {
    "zh": "我们不能只凭考试结果来区分学生优秀与否。",
    "vn": "Chúng ta không thể chỉ dựa vào kết quả thi để phân định học sinh có giỏi hay không.",
    "py": "Wǒmen bù néng zhǐ píng kǎoshì jiéguǒ lái qūfēn xuésheng yōuxiù yǔ fǒu."
   },
   {
    "zh": "这两种植物的外形极其相似，一般人难以区分。",
    "vn": "Hình dáng hai loài cây này cực kỳ giống nhau, người bình thường khó mà phân biệt.",
    "py": "Zhè liǎng zhǒng zhíwù de wàixíng jíqí xiāngsì, yìbān rén nányǐ qūfēn."
   }
  ],
  "colloFull": [
   {
    "zh": "区分优劣",
    "vn": "phân định tốt xấu",
    "py": "Qūfēn yōu liè"
   },
   {
    "zh": "难以区分",
    "vn": "khó phân biệt",
    "py": "Nányǐ qūfēn"
   },
   {
    "zh": "区分不同",
    "vn": "phân biệt chỗ khác nhau",
    "py": "Qūfēn bùtóng"
   },
   {
    "zh": "区分等级",
    "vn": "phân cấp bậc",
    "py": "Qūfēn děngjí"
   },
   {
    "zh": "区分真假",
    "vn": "phân biệt thật giả",
    "py": "Qūfēn zhēnjiǎ"
   }
  ],
  "patterns": [
   {
    "s": "区分 A 和 B",
    "m": "Phân biệt A với B"
   },
   {
    "s": "A 和 B 难以区分",
    "m": "A và B khó phân biệt"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trẻ nhỏ thường không phân biệt được thật giả trên mạng.",
    "answer": "小孩子往往区分不了网上信息的真假。",
    "note": "区分不了 = không phân biệt được (bổ ngữ khả năng).",
    "pair": "区分不了",
    "answerPy": "Xiǎoháizi wǎngwǎng qūfēn bù le wǎngshang xìnxī de zhēnjiǎ."
   },
   {
    "promptLang": "vi",
    "prompt": "Chỉ dựa vào giá nhà để phân định trường tốt trường kém thì khó tránh khỏi hơi phiến diện.",
    "answer": "只凭房价来区分学校好坏，未免有点儿片面。",
    "note": "Ôn 未免 (顶石 Bài 1) = khó tránh khỏi (chê nhẹ).",
    "pair": "未免",
    "answerPy": "Zhǐ píng fángjià lái qūfēn xuéxiào hǎohuài, wèimiǎn yǒudiǎnr piànmiàn."
   }
  ],
  "n": 26,
  "lesson": 1,
  "ex_zh": "那如何区分好学区和坏学区呢？",
  "ex_py": "Nà rúhé qūfēn hǎo xuéqū hé huài xuéqū ne?",
  "ex_vn": "Vậy làm sao phân biệt khu trường tốt và khu trường kém?"
 },
 {
  "zh": "生源",
  "py": "shēngyuán",
  "pos": "Danh từ",
  "vn": "nguồn tuyển sinh, chất lượng đầu vào",
  "hv": "sinh nguyên",
  "em": "🎓",
  "explain": [
   "Nguồn học sinh (学生的来源), phần lớn nói về việc tuyển sinh (多就招生而言): 生源地 (nơi học sinh xuất thân), 争夺生源 (giành giật học sinh).",
   "BẪY: 生 ở đây là 学生, không phải “sinh sống”; 生源好 = học sinh đầu vào giỏi, gia cảnh tốt. Trong bài, đây là “hạt nhân” phân biệt trường tốt ở nước ngoài."
  ],
  "usage": "生源好 / 差; 生源地; 争夺生源; 优质生源. (từ mở rộng *)",
  "collo": [
   "生源好",
   "生源地",
   "争夺生源",
   "优质生源"
  ],
  "exList": [
   {
    "zh": "那怎么判断生源好不好呢？",
    "vn": "Vậy làm sao đánh giá nguồn học sinh tốt hay không?",
    "py": "Nà zěnme pànduàn shēngyuán hǎo bu hǎo ne?"
   },
   {
    "zh": "为了争夺生源，有些学校每年都给高分考生发奖学金。",
    "vn": "Để giành học sinh giỏi, có trường năm nào cũng phát học bổng cho thí sinh điểm cao.",
    "py": "Wèile zhēngduó shēngyuán, yǒuxiē xuéxiào měinián dōu gěi gāofēn kǎoshēng fā jiǎngxuéjīn."
   },
   {
    "zh": "这所大学的学生来自全国各地，生源地多达三十个省市。",
    "vn": "Sinh viên trường này đến từ khắp cả nước, quê quán trải rộng tới ba mươi tỉnh thành.",
    "py": "Zhè suǒ dàxué de xuésheng láizì quánguó gèdì, shēngyuándì duō dá sānshí ge shěng shì."
   }
  ],
  "colloFull": [
   {
    "zh": "生源好",
    "vn": "đầu vào tốt",
    "py": "Shēngyuán hǎo"
   },
   {
    "zh": "生源地",
    "vn": "nơi xuất thân của học sinh",
    "py": "Shēngyuán de"
   },
   {
    "zh": "争夺生源",
    "vn": "giành giật học sinh",
    "py": "Zhēngduó shēngyuán"
   },
   {
    "zh": "优质生源",
    "vn": "nguồn học sinh chất lượng cao",
    "py": "Yōuzhì shēngyuán"
   },
   {
    "zh": "生源不足",
    "vn": "thiếu học sinh",
    "py": "Shēngyuán bùzú"
   }
  ],
  "patterns": [
   {
    "s": "学校的生源 + 好 / 差 / 不足",
    "m": "Đầu vào của trường tốt / kém / thiếu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trường ở nông thôn ngày càng ít học sinh, có trường thậm chí sắp phải đóng cửa.",
    "answer": "农村学校的生源越来越少，有的学校甚至快要关门了。",
    "note": "越来越 + Adj; 快要……了 = sắp….",
    "pair": "快要……了",
    "answerPy": "Nóngcūn xuéxiào de shēngyuán yuèláiyuè shǎo, yǒude xuéxiào shènzhì kuàiyào guānmén le."
   },
   {
    "promptLang": "vi",
    "prompt": "Trường này sở dĩ thành tích tốt chủ yếu là vì đầu vào tốt.",
    "answer": "这所学校之所以成绩好，主要是因为生源好。",
    "note": "之所以……是因为…….",
    "pair": "之所以……是因为……",
    "answerPy": "Zhè suǒ xuéxiào zhīsuǒyǐ chéngjì hǎo, zhǔyào shì yīnwèi shēngyuán hǎo."
   }
  ],
  "n": 27,
  "lesson": 1,
  "ex_zh": "那怎么判断生源好不好呢？",
  "ex_py": "Nà zěnme pànduàn shēngyuán hǎo bu hǎo ne?",
  "ex_vn": "Vậy làm sao đánh giá nguồn học sinh tốt hay không?"
 },
 {
  "zh": "深信",
  "py": "shēnxìn",
  "pos": "Động từ",
  "vn": "tin chắc, tin tưởng sâu sắc",
  "hv": "thâm tín",
  "em": "🙏",
  "explain": [
   "Rất tin (非常相信): 深信不疑 (tin không chút nghi ngờ), 深信这种有理有据的说法.",
   "Mạnh và trang trọng hơn 相信. Tân ngữ thường là cả một mệnh đề: 深信如果……就……."
  ],
  "usage": "深信 + mệnh đề; 深信不疑; 对……深信不疑.",
  "collo": [
   "深信不疑",
   "深信这一点",
   "对此深信",
   "深信自己"
  ],
  "exList": [
   {
    "zh": "很多人都深信如果他们的孩子成长在富人堆里，就会比成长在穷人堆里的孩子未来发展好很多。",
    "vn": "Nhiều người tin chắc rằng nếu con họ lớn lên giữa đám nhà giàu thì tương lai sẽ phát triển tốt hơn nhiều so với đứa trẻ lớn lên giữa đám nhà nghèo.",
    "py": "Hěn duō rén dōu shēnxìn rúguǒ tāmen de háizi chéngzhǎng zài fùrén duī lǐ, jiù huì bǐ chéngzhǎng zài qióngrén duī lǐ de háizi wèilái fāzhǎn hǎo hěn duō."
   },
   {
    "zh": "他深信只要坚持下去，总有一天会成功。",
    "vn": "Anh ấy tin chắc chỉ cần kiên trì thì sẽ có ngày thành công.",
    "py": "Tā shēnxìn zhǐyào jiānchí xiàqu, zǒng yǒu yì tiān huì chénggōng."
   },
   {
    "zh": "对于这种有理有据的说法，大家都深信不疑。",
    "vn": "Với cách nói có lý có cứ như vậy, ai cũng tin không chút nghi ngờ.",
    "py": "Duìyú zhè zhǒng yǒu lǐ yǒu jù de shuōfǎ, dàjiā dōu shēnxìn bù yí."
   }
  ],
  "colloFull": [
   {
    "zh": "深信不疑",
    "vn": "tin không chút nghi ngờ",
    "py": "Shēnxìn bù yí"
   },
   {
    "zh": "深信这一点",
    "vn": "tin chắc điều này",
    "py": "Shēnxìn zhè yìdiǎn"
   },
   {
    "zh": "对此深信",
    "vn": "tin chắc điều đó",
    "py": "Duì cǐ shēnxìn"
   },
   {
    "zh": "深信自己",
    "vn": "tin chắc bản thân",
    "py": "Shēnxìn zìjǐ"
   },
   {
    "zh": "深信不移",
    "vn": "tin không lay chuyển",
    "py": "Shēnxìn bù yí"
   }
  ],
  "patterns": [
   {
    "s": "A 深信 + mệnh đề",
    "m": "A tin chắc rằng …"
   },
   {
    "s": "对 + N + 深信不疑",
    "m": "Tin tuyệt đối vào N"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bà nội tin chắc rằng đọc sách có thể thay đổi số phận.",
    "answer": "奶奶深信读书可以改变命运。",
    "note": "深信 + mệnh đề (读书可以改变命运).",
    "pair": "深信",
    "answerPy": "Nǎinai shēnxìn dúshū kěyǐ gǎibiàn mìngyùn."
   },
   {
    "promptLang": "vi",
    "prompt": "Dù người khác nói thế nào, cô ấy vẫn tin không chút nghi ngờ vào lựa chọn của mình.",
    "answer": "无论别人怎么说，她都对自己的选择深信不疑。",
    "note": "Ôn 无论……都…… (顶石 Bài 1: 无论如何……都).",
    "pair": "无论……都……",
    "answerPy": "Wúlùn biérén zěnme shuō, tā dōu duì zìjǐ de xuǎnzé shēnxìn bù yí."
   }
  ],
  "n": 28,
  "lesson": 1,
  "ex_zh": "很多人都深信如果他们的孩子成长在富人堆里，就会比成长在穷人堆里的孩子未来发展好很多。",
  "ex_py": "Hěn duō rén dōu shēnxìn rúguǒ tāmen de háizi chéngzhǎng zài fùrén duī lǐ, jiù huì bǐ chéngzhǎng zài qióngrén duī lǐ de háizi wèilái fāzhǎn hǎo hěn duō.",
  "ex_vn": "Nhiều người tin chắc rằng nếu con họ lớn lên giữa đám nhà giàu thì tương lai sẽ phát triển tốt hơn nhiều so với đứa trẻ lớn lên giữa đám nhà nghèo."
 },
 {
  "zh": "户口",
  "py": "hùkǒu",
  "pos": "Danh từ",
  "vn": "hộ khẩu",
  "hv": "hộ khẩu",
  "em": "📗",
  "explain": [
   "Hộ tịch (户籍): 报户口 (đăng ký hộ khẩu), 迁户口 (chuyển hộ khẩu). Ở Trung Quốc, hộ khẩu gắn với quyền đi học, khám bệnh… ở địa phương.",
   "Trùng khít Hán Việt. Trong bài: nước ngoài không có khái niệm hộ khẩu nên chỉ cần thuê nhà là con được học trường công lập khu đó."
  ],
  "usage": "报户口, 迁户口, 落户口, 本地户口, 户口本. (từ mở rộng *)",
  "collo": [
   "报户口",
   "迁户口",
   "本地户口",
   "户口本"
  ],
  "exList": [
   {
    "zh": "因为国外是没有户口户籍这个概念的，所以很多人不用在那里买房。",
    "vn": "Vì ở nước ngoài không có khái niệm hộ khẩu, hộ tịch nên nhiều người không cần mua nhà ở đó.",
    "py": "Yīnwèi guówài shì méiyǒu hùkǒu hùjí zhège gàiniàn de, suǒyǐ hěn duō rén búyòng zài nàli mǎi fáng."
   },
   {
    "zh": "孩子出生以后，父母要尽快去给他报户口。",
    "vn": "Đứa trẻ sinh ra rồi thì bố mẹ phải nhanh chóng đi đăng ký hộ khẩu cho bé.",
    "py": "Háizi chūshēng yǐhòu, fùmǔ yào jǐnkuài qù gěi tā bào hùkǒu."
   },
   {
    "zh": "为了让孩子上这所小学，他们把户口迁到了外婆家。",
    "vn": "Để con được vào trường tiểu học này, họ chuyển hộ khẩu sang nhà bà ngoại.",
    "py": "Wèile ràng háizi shàng zhè suǒ xiǎoxué, tāmen bǎ hùkǒu qiān dào le wàipó jia."
   }
  ],
  "colloFull": [
   {
    "zh": "报户口",
    "vn": "đăng ký hộ khẩu",
    "py": "Bào hùkǒu"
   },
   {
    "zh": "迁户口",
    "vn": "chuyển hộ khẩu",
    "py": "Qiān hùkǒu"
   },
   {
    "zh": "本地户口",
    "vn": "hộ khẩu địa phương",
    "py": "Běndì hùkǒu"
   },
   {
    "zh": "户口本",
    "vn": "sổ hộ khẩu",
    "py": "Hùkǒu běn"
   },
   {
    "zh": "落户口",
    "vn": "nhập hộ khẩu",
    "py": "Luò hùkǒu"
   }
  ],
  "patterns": [
   {
    "s": "把户口迁到 + nơi",
    "m": "Chuyển hộ khẩu đến …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Không có hộ khẩu ở đây thì con không được học trường công lập gần nhà.",
    "answer": "没有本地户口，孩子就不能在附近的公立学校上学。",
    "note": "没有……就不能…… = không có… thì không thể….",
    "pair": "没有……就……",
    "answerPy": "Méiyǒu běndì hùkǒu, háizi jiù bù néng zài fùjìn de gōnglì xuéxiào shàngxué."
   },
   {
    "promptLang": "vi",
    "prompt": "Nghe nói có người còn vì chuyện chuyển hộ khẩu mà tốn công tâm cơ.",
    "answer": "听说有人为了迁户口还费尽心机。",
    "note": "Ôn 费尽心机 (顶石 Bài 1).",
    "pair": "费尽心机",
    "answerPy": "Tīngshuō yǒurén wèile qiān hùkǒu hái fèijìn-xīnjī."
   }
  ],
  "n": 29,
  "lesson": 1,
  "ex_zh": "因为国外是没有户口户籍这个概念的，所以很多人不用在那里买房。",
  "ex_py": "Yīnwèi guówài shì méiyǒu hùkǒu hùjí zhège gàiniàn de, suǒyǐ hěn duō rén búyòng zài nàli mǎi fáng.",
  "ex_vn": "Vì ở nước ngoài không có khái niệm hộ khẩu, hộ tịch nên nhiều người không cần mua nhà ở đó."
 },
 {
  "zh": "户籍",
  "py": "hùjí",
  "pos": "Danh từ",
  "vn": "hộ tịch; thân phận cư dân (theo hộ khẩu)",
  "hv": "hộ tịch",
  "em": "📇",
  "explain": [
   "Ban đầu là cuốn sổ cơ quan công an lập theo từng hộ để ghi tên cư dân địa phương; về sau chỉ thân phận là cư dân của địa phương đó (公安部门以户为单位登记本地区居民的册子，后指作为本地区居民的身份).",
   "Văn viết, pháp lý hơn 户口. Hay gặp: 户籍制度 (chế độ hộ tịch), 户籍所在地 (nơi đăng ký hộ khẩu), 本地户籍."
  ],
  "usage": "户籍制度, 户籍所在地, 户籍人口, 本地户籍, 不区分户籍. (từ mở rộng *)",
  "collo": [
   "户籍制度",
   "户籍所在地",
   "本地户籍",
   "户籍人口"
  ],
  "exList": [
   {
    "zh": "因为国外是没有户口户籍这个概念的，所以很多人不用在那里买房。",
    "vn": "Vì ở nước ngoài không có khái niệm hộ khẩu, hộ tịch nên nhiều người không cần mua nhà ở đó.",
    "py": "Yīnwèi guówài shì méiyǒu hùkǒu hùjí zhège gàiniàn de, suǒyǐ hěn duō rén búyòng zài nàli mǎi fáng."
   },
   {
    "zh": "考生必须回户籍所在地参加高考。",
    "vn": "Thí sinh phải về nơi đăng ký hộ khẩu để dự thi đại học.",
    "py": "Kǎoshēng bìxū huí hùjí suǒzài dì cānjiā gāokǎo."
   },
   {
    "zh": "这几年，不少城市放宽了户籍制度，外地人落户容易多了。",
    "vn": "Mấy năm nay nhiều thành phố nới lỏng chế độ hộ tịch, người nơi khác nhập hộ khẩu dễ hơn nhiều.",
    "py": "Zhè jǐ nián, bùshǎo chéngshì fàng kuān le hùjí zhìdù, wàidìrén luòhù róngyì duō le."
   }
  ],
  "colloFull": [
   {
    "zh": "户籍制度",
    "vn": "chế độ hộ tịch",
    "py": "Hùjí zhìdù"
   },
   {
    "zh": "户籍所在地",
    "vn": "nơi đăng ký hộ khẩu",
    "py": "Hùjí suǒzài dì"
   },
   {
    "zh": "本地户籍",
    "vn": "hộ tịch địa phương",
    "py": "Běndì hùjí"
   },
   {
    "zh": "户籍人口",
    "vn": "dân số có hộ khẩu",
    "py": "Hùjí rénkǒu"
   },
   {
    "zh": "区分户籍",
    "vn": "phân biệt hộ tịch",
    "py": "Qūfēn hùjí"
   }
  ],
  "patterns": [
   {
    "s": "户籍 (văn viết, pháp lý) ↔ 户口 (thường ngày)",
    "m": "Cùng nghĩa, khác phong cách"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chế độ hộ tịch ảnh hưởng đến cơ hội học hành của nhiều trẻ em đến từ nơi khác.",
    "answer": "户籍制度影响着很多外地孩子的上学机会。",
    "note": "影响着 = đang ảnh hưởng (着 chỉ trạng thái kéo dài).",
    "pair": "影响着",
    "answerPy": "Hùjí zhìdù yǐngxiǎng zhe hěn duō wàidì háizi de shàngxué jīhuì."
   },
   {
    "promptLang": "vi",
    "prompt": "Chính sách mới không còn phân biệt hộ tịch, con em người thuê nhà cũng được đi học gần nhà.",
    "answer": "新政策不再区分户籍，租房人的子女也可以就近上学。",
    "note": "不再 + V = không còn…; 就近 = gần nơi ở.",
    "pair": "不再",
    "answerPy": "Xīn zhèngcè bú zài qūfēn hùjí, zū fáng rén de zǐnǚ yě kěyǐ jiùjìn shàngxué."
   }
  ],
  "n": 30,
  "lesson": 1,
  "ex_zh": "因为国外是没有户口户籍这个概念的，所以很多人不用在那里买房。",
  "ex_py": "Yīnwèi guówài shì méiyǒu hùkǒu hùjí zhège gàiniàn de, suǒyǐ hěn duō rén búyòng zài nàli mǎi fáng.",
  "ex_vn": "Vì ở nước ngoài không có khái niệm hộ khẩu, hộ tịch nên nhiều người không cần mua nhà ở đó."
 },
 {
  "zh": "就读",
  "py": "jiùdú",
  "pos": "Động từ",
  "vn": "theo học (tại trường)",
  "hv": "tựu độc",
  "em": "📚",
  "explain": [
   "Học ở một ngôi trường nào đó (在某个学校读书): 就读于南京大学.",
   "Văn viết, trang trọng (hồ sơ, tin tức). Cấu trúc: 在 + trường + 就读, hoặc 就读于 + trường. Không mang tân ngữ trực tiếp (không nói 就读南京大学 trong văn chuẩn). Khẩu ngữ nói 在……上学 / 读书."
  ],
  "usage": "在 + trường + 就读 / 就读于 + trường; 就读期间 (trong thời gian theo học).",
  "collo": [
   "就读于",
   "在……就读",
   "就读期间",
   "就读的学校"
  ],
  "exList": [
   {
    "zh": "只要租房就可以让孩子在这所公立学校就读。",
    "vn": "Chỉ cần thuê nhà là có thể cho con theo học ở trường công lập này.",
    "py": "Zhǐyào zū fáng jiù kěyǐ ràng háizi zài zhè suǒ gōnglì xuéxiào jiùdú."
   },
   {
    "zh": "他目前就读于南京大学中文系。",
    "vn": "Hiện anh ấy đang theo học khoa Trung văn Đại học Nam Kinh.",
    "py": "Tā mùqián jiùdú yú Nánjīng dàxué Zhōngwén xì."
   },
   {
    "zh": "就读期间，她多次获得了学校的奖学金。",
    "vn": "Trong thời gian theo học, cô ấy nhiều lần nhận học bổng của trường.",
    "py": "Jiùdú qījiān, tā duō cì huòdé le xuéxiào de jiǎngxuéjīn."
   }
  ],
  "colloFull": [
   {
    "zh": "就读于",
    "vn": "theo học tại",
    "py": "Jiùdú yú"
   },
   {
    "zh": "在……就读",
    "vn": "học ở …",
    "py": "Zài…… jiùdú"
   },
   {
    "zh": "就读期间",
    "vn": "thời gian theo học",
    "py": "Jiùdú qījiān"
   },
   {
    "zh": "就读的学校",
    "vn": "trường đang học",
    "py": "Jiùdú de xuéxiào"
   },
   {
    "zh": "就读专业",
    "vn": "chuyên ngành theo học",
    "py": "Jiùdú zhuānyè"
   }
  ],
  "patterns": [
   {
    "s": "A 就读于 + trường",
    "m": "A theo học tại …"
   },
   {
    "s": "A 在 + trường + 就读",
    "m": "A học ở …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Em gái tôi hiện đang theo học tại một trường đại học tư thục ở Thành phố Hồ Chí Minh.",
    "answer": "我妹妹目前就读于胡志明市的一所私立大学。",
    "note": "就读于 + trường (văn viết); 目前 = hiện nay.",
    "pair": "就读于",
    "answerPy": "Wǒ mèimei mùqián jiùdú yú Húzhìmíng Shì de yì suǒ sīlì dàxué."
   },
   {
    "promptLang": "vi",
    "prompt": "Trong thời gian theo học, anh ấy không chỉ học tốt mà còn tích cực tham gia hoạt động tình nguyện.",
    "answer": "就读期间，他不但学习好，而且积极参加志愿活动。",
    "note": "不但……而且……; 志愿活动 = hoạt động tình nguyện.",
    "pair": "不但……而且……",
    "answerPy": "Jiùdú qījiān, tā búdàn xuéxí hǎo, érqiě jījí cānjiā zhìyuàn huódòng."
   }
  ],
  "n": 31,
  "lesson": 1,
  "ex_zh": "只要租房就可以让孩子在这所公立学校就读。",
  "ex_py": "Zhǐyào zū fáng jiù kěyǐ ràng háizi zài zhè suǒ gōnglì xuéxiào jiùdú.",
  "ex_vn": "Chỉ cần thuê nhà là có thể cho con theo học ở trường công lập này."
 },
 {
  "zh": "私立",
  "py": "sīlì",
  "pos": "Tính từ",
  "vn": "tư thục, tư lập",
  "hv": "tư lập",
  "em": "🏛️",
  "explain": [
   "Do tư nhân tự lập, dùng kinh phí của tư nhân (私自设立，由私人经费设立的事业): 私立学校, 私立医院.",
   "Trùng Hán Việt “tư lập” (thường nói “tư thục”). Chỉ làm định ngữ. Trái nghĩa 公立. Trong bài: ở nước ngoài tài nguyên giáo dục tốt tập trung ở trường tư."
  ],
  "usage": "私立 + 学校 / 医院 / 大学 / 幼儿园.",
  "collo": [
   "私立学校",
   "私立医院",
   "私立大学",
   "私立幼儿园"
  ],
  "exList": [
   {
    "zh": "第二个区别在于私立学校。",
    "vn": "Điểm khác thứ hai nằm ở trường tư thục.",
    "py": "Dì-èr ge qūbié zàiyú sīlì xuéxiào."
   },
   {
    "zh": "这所私立幼儿园一个月的学费比我一个月的工资还高。",
    "vn": "Học phí một tháng của trường mầm non tư này còn cao hơn lương một tháng của tôi.",
    "py": "Zhè suǒ sīlì yòu'éryuán yí ge yuè de xuéfèi bǐ wǒ yí ge yuè de gōngzī hái gāo."
   },
   {
    "zh": "她生病时选择了私立医院，因为不用排长队。",
    "vn": "Khi ốm cô ấy chọn bệnh viện tư, vì không phải xếp hàng dài.",
    "py": "Tā shēngbìng shí xuǎnzé le sīlì yīyuàn, yīnwèi búyòng pái zhǎng duì."
   }
  ],
  "colloFull": [
   {
    "zh": "私立学校",
    "vn": "trường tư thục",
    "py": "Sīlì xuéxiào"
   },
   {
    "zh": "私立医院",
    "vn": "bệnh viện tư",
    "py": "Sīlì yīyuàn"
   },
   {
    "zh": "私立大学",
    "vn": "đại học tư thục",
    "py": "Sīlì dàxué"
   },
   {
    "zh": "私立幼儿园",
    "vn": "trường mầm non tư",
    "py": "Sīlì yòu'éryuán"
   },
   {
    "zh": "私立教育",
    "vn": "giáo dục tư thục",
    "py": "Sīlì jiàoyù"
   }
  ],
  "patterns": [
   {
    "s": "私立 ↔ 公立",
    "m": "Tư thục ↔ công lập"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trường tư học phí cao, nhưng lớp ít người, thầy cô quan tâm từng em.",
    "answer": "私立学校学费高，但是班级人数少，老师能照顾到每个学生。",
    "note": "照顾到 = quan tâm tới được (到 chỉ đạt tới).",
    "pair": "照顾到",
    "answerPy": "Sīlì xuéxiào xuéfèi gāo, dànshì bānjí rénshù shǎo, lǎoshī néng zhàogu dào měi ge xuésheng."
   },
   {
    "promptLang": "vi",
    "prompt": "Không phải trường tư nào cũng tốt hơn trường công.",
    "answer": "并非所有的私立学校都比公立学校好。",
    "note": "Ôn 并非 (顶石 Bài 1) = không phải; 并非所有……都…….",
    "pair": "并非",
    "answerPy": "Bìngfēi suǒyǒu de sīlì xuéxiào dōu bǐ gōnglì xuéxiào hǎo."
   }
  ],
  "n": 32,
  "lesson": 1,
  "ex_zh": "第二个区别在于私立学校。",
  "ex_py": "Dì-èr ge qūbié zàiyú sīlì xuéxiào.",
  "ex_vn": "Điểm khác thứ hai nằm ở trường tư thục."
 },
 {
  "zh": "脱胎",
  "py": "tuōtāi",
  "pos": "Động từ",
  "vn": "thoát thai, ra đời từ (cái khác)",
  "hv": "thoát thai",
  "em": "🐣",
  "explain": [
   "Chỉ một sự vật được “thai nghén”, biến đổi từ một sự vật khác mà sinh ra (指一事物由另一事物孕育变化而产生).",
   "Hầu như luôn dùng thành 脱胎于 + N (điểm ngữ pháp 9). Tiếng Việt cũng có “thoát thai từ” với nghĩa y hệt — dễ nhớ. Văn viết."
  ],
  "usage": "A 脱胎于 B; 由……脱胎而来. (từ mở rộng *)",
  "collo": [
   "脱胎于",
   "脱胎而来",
   "脱胎换骨",
   "由……脱胎"
  ],
  "exList": [
   {
    "zh": "而私立学校呢，又是脱胎于贵族学校的。",
    "vn": "Còn trường tư thục thì lại thoát thai từ trường quý tộc.",
    "py": "Ér sīlì xuéxiào ne, yòu shì tuōtāi yú guìzú xuéxiào de."
   },
   {
    "zh": "很多现代汉字都是由古代的图画慢慢脱胎而来的。",
    "vn": "Rất nhiều chữ Hán hiện đại dần dần thoát thai từ tranh vẽ thời cổ.",
    "py": "Hěn duō xiàndài hànzì dōu shì yóu gǔdài de túhuà mànmàn tuōtāi ér lái de."
   },
   {
    "zh": "经过三年的努力，他的英语水平简直是脱胎换骨了。",
    "vn": "Sau ba năm nỗ lực, trình độ tiếng Anh của anh ấy quả thật lột xác hoàn toàn.",
    "py": "Jīngguò sān nián de nǔlì, tā de Yīngyǔ shuǐpíng jiǎnzhí shì tuōtāi-huàngǔ le."
   }
  ],
  "colloFull": [
   {
    "zh": "脱胎于",
    "vn": "thoát thai từ",
    "py": "Tuōtāi yú"
   },
   {
    "zh": "脱胎而来",
    "vn": "ra đời từ … mà thành",
    "py": "Tuōtāi ér lái"
   },
   {
    "zh": "脱胎换骨",
    "vn": "lột xác hoàn toàn",
    "py": "Tuōtāi huàn gǔ"
   },
   {
    "zh": "由……脱胎",
    "vn": "bắt nguồn biến đổi từ …",
    "py": "Yóu…… tuōtāi"
   },
   {
    "zh": "脱胎于民间",
    "vn": "ra đời từ dân gian",
    "py": "Tuōtāi yú mínjiān"
   }
  ],
  "patterns": [
   {
    "s": "A 脱胎于 B",
    "m": "A ra đời, biến đổi từ B"
   },
   {
    "s": "A 是由 B 脱胎而来的",
    "m": "A biến đổi từ B mà thành"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Ứng dụng này ra đời từ một bài tập nhóm thời đại học.",
    "answer": "这个应用脱胎于大学时的一次小组作业。",
    "note": "脱胎于 + N (nguồn gốc).",
    "pair": "脱胎于",
    "answerPy": "Zhège yìngyòng tuōtāi yú dàxué shí de yí cì xiǎozǔ zuòyè."
   },
   {
    "promptLang": "vi",
    "prompt": "Sau một năm đi lính, cậu ấy như lột xác hoàn toàn.",
    "answer": "当了一年兵以后，他简直像脱胎换骨了一样。",
    "note": "脱胎换骨 (thành ngữ) = lột xác; 像……一样.",
    "pair": "像……一样",
    "answerPy": "Dāng le yì nián bīng yǐhòu, tā jiǎnzhí xiàng tuōtāi-huàngǔ le yíyàng."
   }
  ],
  "n": 33,
  "lesson": 1,
  "ex_zh": "而私立学校呢，又是脱胎于贵族学校的。",
  "ex_py": "Ér sīlì xuéxiào ne, yòu shì tuōtāi yú guìzú xuéxiào de.",
  "ex_vn": "Còn trường tư thục thì lại thoát thai từ trường quý tộc."
 },
 {
  "zh": "贵族",
  "py": "guìzú",
  "pos": "Danh từ",
  "vn": "quý tộc",
  "hv": "quý tộc",
  "em": "👑",
  "explain": [
   "Tầng lớp trên của giai cấp thống trị trong xã hội nô lệ, phong kiến và các nước quân chủ hiện đại, được hưởng đặc quyền (……统治阶级的上层，享有特权).",
   "Trùng Hán Việt. Ngày nay còn dùng như định ngữ chỉ “sang chảnh, dành cho nhà giàu”: 贵族学校 (trường quý tộc), 贵族气质."
  ],
  "usage": "贵族学校, 贵族家庭, 贵族出身, 贵族气质.",
  "collo": [
   "贵族学校",
   "贵族家庭",
   "贵族出身",
   "贵族气质"
  ],
  "exList": [
   {
    "zh": "所以很多富人是习惯直接把孩子送去贵族学校或者是私立学校读书的。",
    "vn": "Vì vậy nhiều người giàu có thói quen gửi thẳng con vào trường quý tộc hoặc trường tư thục.",
    "py": "Suǒyǐ hěn duō fùrén shì xíguàn zhíjiē bǎ háizi sòngqù guìzú xuéxiào huòzhě shì sīlì xuéxiào dúshū de."
   },
   {
    "zh": "在古代，只有贵族家庭的孩子才有机会读书识字。",
    "vn": "Thời xưa, chỉ con nhà quý tộc mới có cơ hội đi học, biết chữ.",
    "py": "Zài gǔdài, zhǐyǒu guìzú jiātíng de háizi cái yǒu jīhuì dúshū shí zì."
   },
   {
    "zh": "她虽然不是贵族出身，却有一种高贵的气质。",
    "vn": "Cô ấy tuy không xuất thân quý tộc nhưng lại có một khí chất cao sang.",
    "py": "Tā suīrán bú shì guìzú chūshēn, què yǒu yì zhǒng gāo guì de qìzhì."
   }
  ],
  "colloFull": [
   {
    "zh": "贵族学校",
    "vn": "trường quý tộc",
    "py": "Guìzú xuéxiào"
   },
   {
    "zh": "贵族家庭",
    "vn": "gia đình quý tộc",
    "py": "Guìzú jiātíng"
   },
   {
    "zh": "贵族出身",
    "vn": "xuất thân quý tộc",
    "py": "Guìzú chūshēn"
   },
   {
    "zh": "贵族气质",
    "vn": "khí chất quý tộc",
    "py": "Guìzú qìzhì"
   },
   {
    "zh": "欧洲贵族",
    "vn": "quý tộc châu Âu",
    "py": "Ōuzhōu guìzú"
   }
  ],
  "patterns": [
   {
    "s": "贵族 + 学校 / 家庭 / 气质",
    "m": "… quý tộc"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trường quý tộc này học phí cao đến mức người bình thường hoàn toàn không gánh nổi.",
    "answer": "这所贵族学校的学费高得普通人根本负担不起。",
    "note": "Adj + 得 + kết quả; 负担不起 = không gánh nổi.",
    "pair": "……得……",
    "answerPy": "Zhè suǒ guìzú xuéxiào de xuéfèi gāo de pǔtōngrén gēnběn fùdān bù qǐ."
   },
   {
    "promptLang": "vi",
    "prompt": "Hồi đó chỉ con nhà quý tộc mới được học đại học, ngày nay thì ai cũng có cơ hội.",
    "answer": "那时候只有贵族家庭的孩子才能上大学，如今人人都有机会。",
    "note": "只有……才…… = chỉ có… mới….",
    "pair": "只有……才……",
    "answerPy": "Nàshíhou zhǐyǒu guìzú jiātíng de háizi cáinéng shàng dàxué, rújīn rénrén dōu yǒu jīhuì."
   }
  ],
  "n": 34,
  "lesson": 1,
  "ex_zh": "所以很多富人是习惯直接把孩子送去贵族学校或者是私立学校读书的。",
  "ex_py": "Suǒyǐ hěn duō fùrén shì xíguàn zhíjiē bǎ háizi sòngqù guìzú xuéxiào huòzhě shì sīlì xuéxiào dúshū de.",
  "ex_vn": "Vì vậy nhiều người giàu có thói quen gửi thẳng con vào trường quý tộc hoặc trường tư thục."
 },
 {
  "zh": "寄宿",
  "py": "jìsù",
  "pos": "Động từ",
  "vn": "ở nội trú (ở ký túc xá của trường)",
  "hv": "ký túc",
  "em": "🛏️",
  "explain": [
   "(Học sinh) ở lại ký túc xá của trường (区别于“走读” — khác với 走读 là học ngoại trú, đi về hằng ngày): 寄宿生, 寄宿学校.",
   "Hán Việt “ký túc” — chính là “ký túc” trong “ký túc xá” (宿舍 lại là “túc xá”). Còn nghĩa “ở nhờ nhà người khác”: 寄宿在亲戚家."
  ],
  "usage": "寄宿生, 寄宿学校, 寄宿制度, 寄宿在 + nơi. (từ mở rộng *)",
  "collo": [
   "寄宿生",
   "寄宿学校",
   "寄宿制度",
   "寄宿在亲戚家"
  ],
  "exList": [
   {
    "zh": "学生也是习惯了这种寄宿制度。",
    "vn": "Học sinh cũng đã quen với chế độ nội trú này.",
    "py": "Xuésheng yě shì xíguàn le zhè zhǒng jìsù zhìdù."
   },
   {
    "zh": "他上的是一所寄宿学校，每个月只能回家一次。",
    "vn": "Cậu ấy học một trường nội trú, mỗi tháng chỉ được về nhà một lần.",
    "py": "Tā shàng de shì yì suǒ jìsù xuéxiào, měi ge yuè zhǐnéng huíjiā yí cì."
   },
   {
    "zh": "大学期间，她寄宿在姑姑家，省下了不少房租。",
    "vn": "Thời đại học, cô ấy ở nhờ nhà cô ruột, tiết kiệm được khá nhiều tiền thuê nhà.",
    "py": "Dàxué qījiān, tā jìsù zài gūgu jiā, shěng xià le bùshǎo fángzū."
   }
  ],
  "colloFull": [
   {
    "zh": "寄宿生",
    "vn": "học sinh nội trú",
    "py": "Jìsùshēng"
   },
   {
    "zh": "寄宿学校",
    "vn": "trường nội trú",
    "py": "Jìsù xuéxiào"
   },
   {
    "zh": "寄宿制度",
    "vn": "chế độ nội trú",
    "py": "Jìsù zhìdù"
   },
   {
    "zh": "寄宿在亲戚家",
    "vn": "ở nhờ nhà họ hàng",
    "py": "Jìsù zài qīnqi jiā"
   },
   {
    "zh": "寄宿 ↔ 走读",
    "vn": "nội trú ↔ ngoại trú",
    "py": "Jìsù ↔ zǒudú"
   }
  ],
  "patterns": [
   {
    "s": "寄宿 ↔ 走读",
    "m": "Nội trú ↔ ngoại trú"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Học sinh nội trú phải tự giặt quần áo, vì vậy tự lập hơn học sinh ngoại trú.",
    "answer": "寄宿生得自己洗衣服，所以比走读生更独立。",
    "note": "得 (děi) = phải; A 比 B 更 + Adj.",
    "pair": "比……更……",
    "answerPy": "Jìsùshēng děi zìjǐ xǐ yīfu, suǒyǐ bǐ zǒudú shēng gèng dúlì."
   },
   {
    "promptLang": "vi",
    "prompt": "Bố mẹ đi làm xa, cậu bé đành ở nhờ nhà ông bà.",
    "answer": "父母去外地打工，小男孩只好寄宿在爷爷奶奶家。",
    "note": "只好 = đành phải; 寄宿在 + nơi.",
    "pair": "只好",
    "answerPy": "Fùmǔ qù wàidì dǎgōng, xiǎo nánhái zhǐhǎo jìsù zài yéye nǎinai jiā."
   }
  ],
  "n": 35,
  "lesson": 1,
  "ex_zh": "学生也是习惯了这种寄宿制度。",
  "ex_py": "Xuésheng yě shì xíguàn le zhè zhǒng jìsù zhìdù.",
  "ex_vn": "Học sinh cũng đã quen với chế độ nội trú này."
 },
 {
  "zh": "享有",
  "py": "xiǎngyǒu",
  "pos": "Động từ",
  "vn": "được hưởng, có (quyền lợi, danh tiếng)",
  "hv": "hưởng hữu",
  "em": "🏅",
  "explain": [
   "Được có, được hưởng (得到，享受): 享有权利, 享有自由. Tân ngữ là thứ trừu tượng, tích cực: quyền lợi, danh tiếng, uy tín, đặc quyền.",
   "Theo sách (词语搭配): 享有盛名, 享有威望, 享有权利, 享有特权; trong bài: 享有盛誉. So với 享受: 享受 dùng cho vật chất, cảm giác (享受生活, 享受美食) — xem phần Phân biệt từ gần nghĩa."
  ],
  "usage": "享有 + 盛誉 / 盛名 / 威望 / 权利 / 特权 / 自由. Văn viết.",
  "collo": [
   "享有盛名",
   "享有威望",
   "享有权利",
   "享有特权"
  ],
  "exList": [
   {
    "zh": "二则是这些享有盛誉的大学，会吸引更多的企业去周边设立分支机构。",
    "vn": "Hai là những trường đại học danh tiếng lẫy lừng này sẽ thu hút thêm nhiều doanh nghiệp đến xung quanh đặt chi nhánh.",
    "py": "Èrzé shì zhèxiē xiǎngyǒu shèngyù de dàxué, huì xīyǐn gèng duō de qǐyè qù zhōubiān shèlì fēnzhī jīgòu."
   },
   {
    "zh": "在中国，法律规定男女享有同等的权利。",
    "vn": "Ở Trung Quốc, pháp luật quy định nam nữ được hưởng quyền bình đẳng như nhau.",
    "py": "Zài Zhōngguó, fǎlǜ guīdìng nánnǚ xiǎngyǒu tóngděng de quánlì."
   },
   {
    "zh": "他在文学界享有极高的威望。",
    "vn": "Ông ấy có uy tín cực cao trong giới văn học.",
    "py": "Tā zài wénxuéjiè xiǎngyǒu jí gāo de wēiwàng."
   }
  ],
  "colloFull": [
   {
    "zh": "享有盛名",
    "vn": "nổi tiếng lừng lẫy",
    "py": "Xiǎngyǒu shèng míng"
   },
   {
    "zh": "享有威望",
    "vn": "có uy tín",
    "py": "Xiǎngyǒu wēiwàng"
   },
   {
    "zh": "享有权利",
    "vn": "được hưởng quyền",
    "py": "Xiǎngyǒu quánlì"
   },
   {
    "zh": "享有特权",
    "vn": "được hưởng đặc quyền",
    "py": "Xiǎngyǒu tè quán"
   },
   {
    "zh": "享有盛誉",
    "vn": "danh tiếng vang dội",
    "py": "Xiǎngyǒu shèngyù"
   }
  ],
  "patterns": [
   {
    "s": "A 在 + lĩnh vực + 享有 + 盛誉 / 威望",
    "m": "A có danh tiếng / uy tín trong …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mọi trẻ em đều phải được hưởng quyền được giáo dục bình đẳng.",
    "answer": "每个孩子都应该享有平等的受教育权利。",
    "note": "享有 + 权利; 受教育 = được giáo dục.",
    "pair": "享有权利",
    "answerPy": "Měi ge háizi dōu yīnggāi xiǎngyǒu píngděng de shòu jiàoyù quánlì."
   },
   {
    "promptLang": "vi",
    "prompt": "Món phở của quán này xưa nay nổi tiếng khắp Hà Nội.",
    "answer": "这家店的河粉历来在河内享有盛名。",
    "note": "Ôn 历来 (顶石 Bài 1); 在 + nơi + 享有盛名.",
    "pair": "历来",
    "answerPy": "Zhè jiā diàn de héfěn lìlái zài Hénèi xiǎngyǒu shèng míng."
   }
  ],
  "n": 36,
  "lesson": 1,
  "ex_zh": "二则是这些享有盛誉的大学，会吸引更多的企业去周边设立分支机构。",
  "ex_py": "Èrzé shì zhèxiē xiǎngyǒu shèngyù de dàxué, huì xīyǐn gèng duō de qǐyè qù zhōubiān shèlì fēnzhī jīgòu.",
  "ex_vn": "Hai là những trường đại học danh tiếng lẫy lừng này sẽ thu hút thêm nhiều doanh nghiệp đến xung quanh đặt chi nhánh."
 },
 {
  "zh": "盛誉",
  "py": "shèngyù",
  "pos": "Danh từ",
  "vn": "danh tiếng lớn, tiếng tăm lừng lẫy",
  "hv": "thịnh dự",
  "em": "🌟",
  "explain": [
   "Vinh dự, danh tiếng rất cao (很高的荣誉): 享有盛誉的科学家.",
   "Văn viết trang trọng. Hay đi với 享有, 获得, 赢得: 享有盛誉, 赢得国际盛誉. 盛 = thịnh (lớn, nhiều) như trong 盛大, 盛名."
  ],
  "usage": "享有 / 获得 / 赢得 + 盛誉; 享有盛誉的 + N.",
  "collo": [
   "享有盛誉",
   "赢得盛誉",
   "国际盛誉",
   "久负盛誉"
  ],
  "exList": [
   {
    "zh": "二则是这些享有盛誉的大学，会吸引更多的企业去周边设立分支机构。",
    "vn": "Hai là những trường đại học danh tiếng lẫy lừng này sẽ thu hút thêm nhiều doanh nghiệp đến xung quanh đặt chi nhánh.",
    "py": "Èrzé shì zhèxiē xiǎngyǒu shèngyù de dàxué, huì xīyǐn gèng duō de qǐyè qù zhōubiān shèlì fēnzhī jīgòu."
   },
   {
    "zh": "这位享有盛誉的科学家一生都很简朴。",
    "vn": "Nhà khoa học lừng danh này cả đời sống rất giản dị.",
    "py": "Zhè wèi xiǎngyǒu shèngyù de kēxuéjiā yìshēng dōu hěn jiǎnpǔ."
   },
   {
    "zh": "这部电影在国际上赢得了很高的盛誉。",
    "vn": "Bộ phim này đã giành được danh tiếng rất lớn trên trường quốc tế.",
    "py": "Zhè bù diànyǐng zài guójì shàng yíngdé le hěn gāo de shèngyù."
   }
  ],
  "colloFull": [
   {
    "zh": "享有盛誉",
    "vn": "nổi tiếng lừng lẫy",
    "py": "Xiǎngyǒu shèngyù"
   },
   {
    "zh": "赢得盛誉",
    "vn": "giành được danh tiếng lớn",
    "py": "Yíngdé shèngyù"
   },
   {
    "zh": "国际盛誉",
    "vn": "danh tiếng quốc tế",
    "py": "Guójì shèngyù"
   },
   {
    "zh": "久负盛誉",
    "vn": "nổi tiếng từ lâu",
    "py": "Jiǔ fù shèngyù"
   },
   {
    "zh": "获得盛誉",
    "vn": "được tiếng khen lớn",
    "py": "Huòdé shèngyù"
   }
  ],
  "patterns": [
   {
    "s": "享有盛誉的 + N",
    "m": "N lừng danh"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Gốm Bát Tràng từ lâu đã nổi tiếng trong và ngoài nước.",
    "answer": "钵场陶瓷早就在国内外享有盛誉了。",
    "note": "早就……了 + 享有盛誉.",
    "pair": "享有盛誉",
    "answerPy": "Bō chǎng táocí zǎojiù zài guónèiwài xiǎngyǒu shèngyù le."
   },
   {
    "promptLang": "vi",
    "prompt": "Ngôi trường danh tiếng ấy không chỉ dạy kiến thức mà còn dạy cách làm người.",
    "answer": "那所享有盛誉的学校不只是教知识，更是教做人。",
    "note": "Ôn 不只是……，更是…… (顶石 Bài 1).",
    "pair": "不只是……，更是……",
    "answerPy": "Nà suǒ xiǎngyǒu shèngyù de xuéxiào bù zhǐshì jiāo zhīshi, gèng shì jiāo zuòrén."
   }
  ],
  "n": 37,
  "lesson": 1,
  "ex_zh": "二则是这些享有盛誉的大学，会吸引更多的企业去周边设立分支机构。",
  "ex_py": "Èrzé shì zhèxiē xiǎngyǒu shèngyù de dàxué, huì xīyǐn gèng duō de qǐyè qù zhōubiān shèlì fēnzhī jīgòu.",
  "ex_vn": "Hai là những trường đại học danh tiếng lẫy lừng này sẽ thu hút thêm nhiều doanh nghiệp đến xung quanh đặt chi nhánh."
 },
 {
  "zh": "分支",
  "py": "fēnzhī",
  "pos": "Danh từ",
  "vn": "nhánh, chi nhánh",
  "hv": "phân chi",
  "em": "🌿",
  "explain": [
   "Bộ phận tách ra từ một hệ thống hoặc chủ thể (从一个系统或主体中分出来的部分): 分支机构 (chi nhánh, văn phòng đại diện).",
   "Cũng dùng cho khoa học, sông ngòi, gia tộc: 学科分支 (chuyên ngành nhánh), 河流的分支. Tiếng Việt hay nói “chi nhánh” (tiếng Trung cũng nói 分公司, 分行)."
  ],
  "usage": "分支机构, 设立分支机构, 学科分支, ……的一个分支.",
  "collo": [
   "分支机构",
   "设立分支",
   "学科分支",
   "一个分支"
  ],
  "exList": [
   {
    "zh": "会吸引更多的企业去周边设立分支机构。",
    "vn": "Sẽ thu hút thêm nhiều doanh nghiệp đến xung quanh đặt chi nhánh.",
    "py": "Huì xīyǐn gèng duō de qǐyè qù zhōubiān shèlì fēnzhī jīgòu."
   },
   {
    "zh": "心理学有很多分支，教育心理学就是其中之一。",
    "vn": "Tâm lý học có nhiều nhánh, tâm lý học giáo dục là một trong số đó.",
    "py": "Xīnlǐxué yǒu hěn duō fēnzhī, jiàoyù xīnlǐxué jiùshì qízhōng zhīyī."
   },
   {
    "zh": "这家银行在全国设立了三百多个分支机构。",
    "vn": "Ngân hàng này đã lập hơn ba trăm chi nhánh trên toàn quốc.",
    "py": "Zhè jiā yínháng zài quánguó shèlì le sānbǎi duō ge fēnzhī jīgòu."
   }
  ],
  "colloFull": [
   {
    "zh": "分支机构",
    "vn": "chi nhánh",
    "py": "Fēnzhī jīgòu"
   },
   {
    "zh": "设立分支",
    "vn": "lập chi nhánh",
    "py": "Shèlì fēnzhī"
   },
   {
    "zh": "学科分支",
    "vn": "chuyên ngành nhánh",
    "py": "Xuékē fēnzhī"
   },
   {
    "zh": "一个分支",
    "vn": "một nhánh",
    "py": "Yí ge fēnzhī"
   },
   {
    "zh": "河流的分支",
    "vn": "nhánh sông",
    "py": "Héliú de fēnzhī"
   }
  ],
  "patterns": [
   {
    "s": "在 + nơi + 设立分支机构",
    "m": "Lập chi nhánh tại …"
   },
   {
    "s": "A 是 B 的一个分支",
    "m": "A là một nhánh của B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Công ty dự định năm sau lập chi nhánh ở Đà Nẵng.",
    "answer": "公司打算明年在岘港设立分支机构。",
    "note": "在 + nơi + 设立分支机构.",
    "pair": "设立分支机构",
    "answerPy": "Gōngsī dǎsuàn míngnián zài xiàngǎng shèlì fēnzhī jīgòu."
   },
   {
    "promptLang": "vi",
    "prompt": "Ngôn ngữ học là một nhánh rất quan trọng của khoa học xã hội.",
    "answer": "语言学是社会科学的一个重要分支。",
    "note": "A 是 B 的一个分支.",
    "pair": "……的一个分支",
    "answerPy": "Yǔyán xué shì shèhuì kēxué de yí ge zhòngyào fēnzhī."
   }
  ],
  "n": 38,
  "lesson": 1,
  "ex_zh": "会吸引更多的企业去周边设立分支机构。",
  "ex_py": "Huì xīyǐn gèng duō de qǐyè qù zhōubiān shèlì fēnzhī jīgòu.",
  "ex_vn": "Sẽ thu hút thêm nhiều doanh nghiệp đến xung quanh đặt chi nhánh."
 },
 {
  "zh": "精英",
  "py": "jīngyīng",
  "pos": "Danh từ",
  "vn": "tinh hoa, người ưu tú",
  "hv": "tinh anh",
  "em": "🧠",
  "explain": [
   "Nhân tài xuất chúng (卓越出众的人才): 商界精英 (tinh hoa giới kinh doanh), 当代青年的精英.",
   "精英群体 (chú thích 4 của sách) = tầng lớp thành công: có của cải, địa vị, được giáo dục bậc cao, có quan hệ và bối cảnh xã hội nhất định. 精英教育 = giáo dục tinh hoa (chỉ cho số ít). Hán Việt “tinh anh” ít dùng; tiếng Việt hay nói “tinh hoa”, “người ưu tú”."
  ],
  "usage": "商界精英, 社会精英, 精英群体, 精英教育, ……的精英.",
  "collo": [
   "商界精英",
   "社会精英",
   "精英群体",
   "精英教育"
  ],
  "exList": [
   {
    "zh": "有更多精英群体在那一带工作，所以很多人可能会在那里买房、租房。",
    "vn": "Có thêm nhiều người thuộc tầng lớp tinh hoa làm việc ở vùng đó, nên nhiều người có thể sẽ mua nhà, thuê nhà ở đấy.",
    "py": "Yǒu gèng duō jīngyīng qúntǐ zài nà yídài gōngzuò, suǒyǐ hěn duō rén kěnéng huì zài nàli mǎi fáng, zū fáng."
   },
   {
    "zh": "这次论坛请来了很多商界精英分享经验。",
    "vn": "Diễn đàn lần này mời nhiều doanh nhân ưu tú đến chia sẻ kinh nghiệm.",
    "py": "Zhè cì lùntán qǐnglái le hěn duō shāng jiè jīngyīng fēnxiǎng jīngyàn."
   },
   {
    "zh": "大学已经由过去的精英教育变成了大众化教育。",
    "vn": "Đại học đã chuyển từ giáo dục tinh hoa trước đây thành giáo dục đại chúng.",
    "py": "Dàxué yǐjīng yóu guòqu de jīngyīng jiàoyù biànchéng le dà zhòng huà jiàoyù."
   }
  ],
  "colloFull": [
   {
    "zh": "商界精英",
    "vn": "tinh hoa giới kinh doanh",
    "py": "Shāng jiè jīngyīng"
   },
   {
    "zh": "社会精英",
    "vn": "tầng lớp tinh hoa xã hội",
    "py": "Shèhuì jīngyīng"
   },
   {
    "zh": "精英群体",
    "vn": "nhóm người ưu tú",
    "py": "Jīngyīng qúntǐ"
   },
   {
    "zh": "精英教育",
    "vn": "giáo dục tinh hoa",
    "py": "Jīngyīng jiàoyù"
   },
   {
    "zh": "青年精英",
    "vn": "thanh niên ưu tú",
    "py": "Qīngnián jīngyīng"
   }
  ],
  "patterns": [
   {
    "s": "lĩnh vực + 精英",
    "m": "Người ưu tú trong lĩnh vực …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Không phải con nhà tinh hoa nào cũng thành công.",
    "answer": "并非每个精英家庭的孩子都能成功。",
    "note": "Ôn 并非 (顶石 Bài 1) + 每个……都…….",
    "pair": "并非",
    "answerPy": "Bìngfēi měi ge jīngyīng jiātíng de háizi dōu néng chénggōng."
   },
   {
    "promptLang": "vi",
    "prompt": "Thành phố này thu hút rất nhiều nhân tài ưu tú trẻ tuổi trong ngành công nghệ.",
    "answer": "这座城市吸引了大量科技行业的青年精英。",
    "note": "吸引 + 大量 + N; 行业 đọc hángyè.",
    "pair": "吸引",
    "answerPy": "Zhè zuò chéngshì xīyǐn le dàliàng kējì hángyè de qīngnián jīngyīng."
   }
  ],
  "n": 39,
  "lesson": 1,
  "ex_zh": "有更多精英群体在那一带工作，所以很多人可能会在那里买房、租房。",
  "ex_py": "Yǒu gèng duō jīngyīng qúntǐ zài nà yídài gōngzuò, suǒyǐ hěn duō rén kěnéng huì zài nàli mǎi fáng, zū fáng.",
  "ex_vn": "Có thêm nhiều người thuộc tầng lớp tinh hoa làm việc ở vùng đó, nên nhiều người có thể sẽ mua nhà, thuê nhà ở đấy."
 },
 {
  "zh": "相应",
  "py": "xiāngyìng",
  "pos": "Động từ",
  "vn": "tương ứng; (thay đổi) theo cho phù hợp",
  "hv": "tương ứng",
  "em": "↔️",
  "explain": [
   "Thích ứng với nhau, phù hợp với nhau (相适应): 相应的措施 (biện pháp tương ứng); 环境改变了，工作方法也要相应地改变.",
   "Trùng Hán Việt “tương ứng”. Hay đứng trước động từ làm trạng ngữ (相应上涨, 相应地改变) = “cũng thay đổi theo”; hoặc làm định ngữ 相应的 + N."
  ],
  "usage": "相应(地) + V; 相应的 + N (措施 / 规定 / 责任).",
  "collo": [
   "相应的措施",
   "相应地改变",
   "相应上涨",
   "相应的责任"
  ],
  "exList": [
   {
    "zh": "于是名牌大学周边的房价便相应上涨，这就是真正的学区房了。",
    "vn": "Thế là giá nhà quanh các trường đại học danh tiếng cũng tăng theo, đó mới là nhà khu trường điểm thực sự.",
    "py": "Yúshì míngpái dàxué zhōubiān de fángjià biàn xiāngyìng shàngzhǎng, zhè jiùshì zhēnzhèng de xuéqūfáng le."
   },
   {
    "zh": "环境改变了，工作方法也要相应地改变。",
    "vn": "Môi trường thay đổi thì phương pháp làm việc cũng phải thay đổi theo.",
    "py": "Huánjìng gǎibiàn le, gōngzuò fāngfǎ yě yào xiāngyìng de gǎibiàn."
   },
   {
    "zh": "谁违反了规定，谁就要承担相应的责任。",
    "vn": "Ai vi phạm quy định thì người đó phải chịu trách nhiệm tương ứng.",
    "py": "Shuí wéifǎn le guīdìng, shuí jiù yào chéngdān xiāngyìng de zérèn."
   }
  ],
  "colloFull": [
   {
    "zh": "相应的措施",
    "vn": "biện pháp tương ứng",
    "py": "Xiāngyìng de cuòshī"
   },
   {
    "zh": "相应地改变",
    "vn": "thay đổi theo cho phù hợp",
    "py": "Xiāngyìng de gǎibiàn"
   },
   {
    "zh": "相应上涨",
    "vn": "tăng theo",
    "py": "Xiāngyìng shàngzhǎng"
   },
   {
    "zh": "相应的责任",
    "vn": "trách nhiệm tương ứng",
    "py": "Xiāngyìng de zérèn"
   },
   {
    "zh": "相应的规定",
    "vn": "quy định tương ứng",
    "py": "Xiāngyìng de guīdìng"
   }
  ],
  "patterns": [
   {
    "s": "A 变了，B 也相应地 + V",
    "m": "A thay đổi, B cũng … theo"
   },
   {
    "s": "采取相应的措施",
    "m": "Áp dụng biện pháp tương ứng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lương tăng thì chi tiêu sinh hoạt cũng tăng theo.",
    "answer": "工资提高了，生活支出也相应增加了。",
    "note": "相应 + V làm trạng ngữ (tăng theo).",
    "pair": "相应 + V",
    "answerPy": "Gōngzī tígāo le, shēnghuó zhīchū yě xiāngyìng zēngjiā le."
   },
   {
    "promptLang": "vi",
    "prompt": "Chính phủ đã áp dụng biện pháp tương ứng để hạ nhiệt cơn sốt nhà khu trường điểm.",
    "answer": "政府已经采取了相应的措施来给学区房降温。",
    "note": "采取……措施; 给……降温 = hạ nhiệt.",
    "pair": "相应的措施",
    "answerPy": "Zhèngfǔ yǐjīng cǎiqǔ le xiāngyìng de cuòshī lái gěi xuéqūfáng jiàngwēn."
   }
  ],
  "n": 40,
  "lesson": 1,
  "ex_zh": "于是名牌大学周边的房价便相应上涨，这就是真正的学区房了。",
  "ex_py": "Yúshì míngpái dàxué zhōubiān de fángjià biàn xiāngyìng shàngzhǎng, zhè jiùshì zhēnzhèng de xuéqūfáng le.",
  "ex_vn": "Thế là giá nhà quanh các trường đại học danh tiếng cũng tăng theo, đó mới là nhà khu trường điểm thực sự."
 }
];

var dialogData = [
 {
  "scene": "课文2 · 学区房情结怎么破？ · Nguồn: Candice talk, video 《唯一的世界大同：学区房》 (sách có cải biên)",
  "preQuiz": [
   {
    "q": "每到什么时候，学区房就成了人们茶余饭后的谈资？",
    "opts": [
     "开学季",
     "春节前后",
     "高考以后"
    ],
    "ans": 0
   },
   {
    "q": "文中的“老破小”指的是什么？",
    "opts": [
     "主城区户型较小、年代久远的老房子",
     "郊区新盖的大房子",
     "学校里的老宿舍"
    ],
    "ans": 0
   },
   {
    "q": "作者认为学区房是不是中国特色？",
    "opts": [
     "完全是中国特色",
     "不尽然，学区房的概念发源于英美",
     "只有中国和英国有学区房"
    ],
    "ans": 1
   },
   {
    "q": "中国的学区房是怎么形成的？",
    "opts": [
     "高房价带动了好学区",
     "好学区带动了高房价",
     "政府规定的"
    ],
    "ans": 1
   },
   {
    "q": "为什么中国重点学校周边的房子越发吃香？",
    "opts": [
     "因为这些学校师资力量雄厚",
     "因为那里交通方便",
     "因为那里的房子很新"
    ],
    "ans": 0
   },
   {
    "q": "外国的公立学校主要区别在于什么？",
    "opts": [
     "师资力量",
     "地理位置",
     "学费高低"
    ],
    "ans": 1
   },
   {
    "q": "为什么外国公立学校的师资力量相差无几？",
    "opts": [
     "因为有教师轮换制度",
     "因为老师都是名校毕业的",
     "因为学校都在市区"
    ],
    "ans": 0
   },
   {
    "q": "在外国，区分好学区和坏学区的核心是什么？",
    "opts": [
     "学校的历史",
     "生源",
     "学校的大小"
    ],
    "ans": 1
   },
   {
    "q": "为什么国外没有那么多砸锅卖铁买房子的故事？",
    "opts": [
     "国外房价很低",
     "没有户口户籍的概念，租房就能让孩子在公立学校就读",
     "国外孩子都上私立学校"
    ],
    "ans": 1
   },
   {
    "q": "在国外，优质的教育资源往往集中在哪里？",
    "opts": [
     "公立学校",
     "私立学校",
     "郊区学校"
    ],
    "ans": 1
   },
   {
    "q": "很多富人为什么没有必要去买学区房？",
    "opts": [
     "孩子上的是有宿舍的贵族学校或私立学校",
     "他们不重视教育",
     "他们都住在郊区"
    ],
    "ans": 0
   },
   {
    "q": "作者认为国外真正的学区指的是什么？",
    "opts": [
     "重点中学",
     "名牌大学",
     "私立小学"
    ],
    "ans": 1
   },
   {
    "q": "名牌大学周边房价上涨的原因是什么？",
    "opts": [
     "学生要租房，企业来设立分支机构，工作机会增加",
     "政府规定要涨价",
     "大学自己卖房子"
    ],
    "ans": 0
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "一到开学季，学区房这三个字就变成了人们茶余饭后的谈资，关于学区房的新闻也层出不穷，比如某某学校旁边的“老破小”卖出了高出同地区房价不少的价钱。",
    "vn": "Cứ đến mùa tựu trường, ba chữ “nhà khu trường điểm” lại thành đề tài bàn tán lúc trà dư tửu hậu của mọi người, tin tức về nhà khu trường điểm cũng xuất hiện liên tục, chẳng hạn căn nhà “cũ, nát, chật” cạnh trường nọ trường kia được bán với giá cao hơn khá nhiều so với giá nhà cùng khu vực.",
    "py": "Yí dào kāixuéjì, xuéqūfáng zhè sān ge zì jiù biànchéng le rénmen cháyú-fànhòu de tánzī, guānyú xuéqūfáng de xīnwén yě céngchū-bùqióng, bǐrú mǒumǒu xuéxiào pángbiān de “lǎo-pò-xiǎo” màichū le gāo chū tóng dìqū fángjià bùshǎo de jiàqián."
   },
   {
    "sp": 0,
    "zh": "学区房到底是不是中国特色呢？其实不尽然，学区房这个概念在十几年前发源于英美，那个时候它们的教育集团和房地产机构强强联手打造了一个又一个学区，吸引了很多高净值人群入住，于是把一块块原本很普通的住宅用地变成了教育圣地，那中国的学区房和外国的学区房到底有何差别呢？",
    "vn": "Nhà khu trường điểm rốt cuộc có phải “đặc sản” của Trung Quốc không? Thật ra không hẳn vậy. Khái niệm này khởi nguồn từ Anh, Mỹ hơn chục năm trước. Khi đó các tập đoàn giáo dục và các công ty bất động sản của họ “mạnh bắt tay mạnh”, dựng lên hết khu trường này đến khu trường khác, thu hút rất nhiều người có tài sản ròng cao dọn đến ở, thế là biến từng mảnh đất ở vốn dĩ rất bình thường thành “thánh địa giáo dục”. Vậy nhà khu trường điểm của Trung Quốc và của nước ngoài rốt cuộc khác nhau ở chỗ nào?",
    "py": "Xuéqūfáng dàodǐ shì bu shì Zhōngguó tèsè ne? Qíshí bú jìnrán, xuéqūfáng zhège gàiniàn zài shíjǐ nián qián fāyuán yú Yīng-Měi, nàge shíhou tāmen de jiàoyù jí tuán hé fángdìchǎn jīgòu qiángqiáng liánshǒu dǎzào le yí ge yòu yí ge xuéqū, xīyǐn le hěn duō gāo jìngzhí rénqún rùzhù, yúshì bǎ yí kuàikuài yuánběn hěn pǔtōng de zhùzhái yòngdì biànchéng le jiàoyù shèngdì, nà Zhōngguó de xuéqūfáng hé wàiguó de xuéqūfáng dàodǐ yǒu hé chābié ne?"
   },
   {
    "sp": 0,
    "zh": "国内有省重点、市重点、区重点，这些学校可能十几年前乃至一百年前就有了，一开始这些学校旁边是没有那么多房子的，就因为师资力量雄厚，使周边的房子越发吃香。",
    "vn": "Trong nước có trường trọng điểm cấp tỉnh, cấp thành phố, cấp quận; những trường này có thể đã có từ hơn chục năm, thậm chí cả trăm năm trước. Lúc đầu cạnh những trường ấy không có nhiều nhà như vậy, chỉ vì đội ngũ giáo viên hùng hậu mà nhà cửa xung quanh ngày càng đắt khách.",
    "py": "Guónèi yǒu shěng zhòngdiǎn, shì zhòngdiǎn, qū zhòngdiǎn, zhèxiē xuéxiào kěnéng shíjǐ nián qián nǎizhì yìbǎi nián qián jiù yǒu le, yì kāishǐ zhèxiē xuéxiào pángbiān shì méiyǒu nàme duō fángzi de, jiù yīnwèi shīzī lìliang xiónghòu, shǐ zhōubiān de fángzi yuèfā chīxiāng."
   },
   {
    "sp": 0,
    "zh": "中国的学区房是好学区带动了高房价，而外国的学区房是高房价带动了好学区。何以见得呢？我们不妨来看看这些学区房的来历，众所周知现在太多人想让孩子赢在起跑线上，把孩子送进这些学校读书，于是不停地在所属学区买买买，房价便自然水涨船高了。",
    "vn": "Nhà khu trường điểm ở Trung Quốc là do khu trường tốt kéo giá nhà lên cao, còn ở nước ngoài là giá nhà cao kéo theo khu trường tốt. Dựa vào đâu mà nói vậy? Chúng ta cứ thử xem qua lai lịch của những căn nhà này. Ai cũng biết bây giờ quá nhiều người muốn con mình “thắng ngay từ vạch xuất phát”, muốn gửi con vào học những trường ấy, thế là cứ mua, mua, mua không ngừng trong khu tuyển sinh của trường, giá nhà đương nhiên “nước lên thuyền lên”.",
    "py": "Zhōngguó de xuéqūfáng shì hǎo xuéqū dàidòng le gāo fángjià, ér wàiguó de xuéqūfáng shì gāo fángjià dàidòng le hǎo xuéqū. Héyǐ jiàn de ne? Wǒmen bùfáng lái kànkan zhèxiē xuéqūfáng de láilì, zhòngsuǒzhōuzhī xiànzài tài duō rén xiǎng ràng háizi yíng zài qǐpǎoxiàn shàng, bǎ háizi sòngjìn zhèxiē xuéxiào dúshū, yúshì bù tíng de zài suǒshǔ xuéqū mǎi mǎi mǎi, fángjià biàn zìrán shuǐzhǎng-chuángāo le."
   },
   {
    "sp": 0,
    "zh": "那外国呢？外国的公立学校区别在于地理位置，一些学校地处郊区，另一些学校在市区，但其实几乎一模一样。至于师资力量，因为有教师轮换制度，所以相差无几。那如何区分好学区和坏学区呢？核心在于生源。",
    "vn": "Còn nước ngoài thì sao? Các trường công lập ở nước ngoài khác nhau ở vị trí địa lý: một số trường nằm ở ngoại ô, một số ở nội thành, nhưng thật ra gần như giống hệt nhau. Còn về đội ngũ giáo viên, vì có chế độ luân chuyển giáo viên nên chênh lệch không đáng kể. Vậy làm sao phân biệt khu trường tốt và khu trường kém? Mấu chốt nằm ở nguồn học sinh.",
    "py": "Nà wàiguó ne? Wàiguó de gōnglì xuéxiào qūbié zàiyú dìlǐ wèizhi, yìxiē xuéxiào dìchǔ jiāoqū, lìng yìxiē xuéxiào zài shìqū, dàn qíshí jīhū yìmú-yíyàng. Zhìyú shīzī lìliang, yīnwèi yǒu jiàoshī lúnhuàn zhìdù, suǒyǐ xiāngchà wújǐ. Nà rúhé qūfēn hǎo xuéqū hé huài xuéqū ne? Héxīn zàiyú shēngyuán."
   },
   {
    "sp": 0,
    "zh": "那怎么判断生源好不好呢？那就要看旁边是富人多还是穷人多。很多人都深信如果他们的孩子成长在富人堆里，就会比成长在穷人堆里的孩子未来发展好很多，这也就导致一个地区的房价高，富人就多；富人多，学校生源就好，这个学校自然而然就成了好学校了，这就是国外高房价带动了好学区的逻辑。",
    "vn": "Vậy làm sao đánh giá nguồn học sinh tốt hay không? Thì phải xem xung quanh nhà giàu nhiều hay nhà nghèo nhiều. Nhiều người tin chắc rằng nếu con họ lớn lên giữa đám nhà giàu thì tương lai sẽ phát triển tốt hơn nhiều so với đứa trẻ lớn lên giữa đám nhà nghèo. Điều đó dẫn đến: giá nhà ở một khu cao thì người giàu nhiều; người giàu nhiều thì nguồn học sinh của trường tốt, ngôi trường ấy tự nhiên trở thành trường tốt. Đó chính là logic “giá nhà cao kéo theo khu trường tốt” ở nước ngoài.",
    "py": "Nà zěnme pànduàn shēngyuán hǎo bu hǎo ne? Nà jiù yào kàn pángbiān shì fùrén duō háishi qióngrén duō. Hěn duō rén dōu shēnxìn rúguǒ tāmen de háizi chéngzhǎng zài fùrén duī lǐ, jiù huì bǐ chéngzhǎng zài qióngrén duī lǐ de háizi wèilái fāzhǎn hǎo hěn duō, zhè yě jiù dǎozhì yí ge dìqū de fángjià gāo, fùrén jiù duō; fùrén duō, xuéxiào shēngyuán jiù hǎo, zhège xuéxiào zìrán'érrán jiù chéng le hǎo xuéxiào le, zhè jiùshì guówài gāo fángjià dàidòng le hǎo xuéqū de luóji."
   },
   {
    "sp": 0,
    "zh": "话又说回来，因为国外是没有户口户籍这个概念的，所以很多人不用在那里买房，只要租房就可以让孩子在这所公立学校就读，所以国外就没有那么多砸锅卖铁要去买房子的故事了。",
    "vn": "Nhưng nói đi cũng phải nói lại, vì ở nước ngoài không có khái niệm hộ khẩu, hộ tịch nên nhiều người không cần mua nhà ở đó, chỉ cần thuê nhà là có thể cho con theo học trường công lập ấy. Vì vậy ở nước ngoài không có nhiều chuyện “đập nồi bán sắt” để mua nhà như thế.",
    "py": "Huà yòu shuō huilai, yīnwèi guówài shì méiyǒu hùkǒu hùjí zhège gàiniàn de, suǒyǐ hěn duō rén búyòng zài nàli mǎi fáng, zhǐyào zū fáng jiù kěyǐ ràng háizi zài zhè suǒ gōnglì xuéxiào jiùdú, suǒyǐ guówài jiù méiyǒu nàme duō záguō-màitiě yào qù mǎi fáng zi de gùshi le."
   },
   {
    "sp": 0,
    "zh": "那第二个区别在哪儿呢？第二个区别在于私立学校。",
    "vn": "Vậy điểm khác thứ hai nằm ở đâu? Điểm khác thứ hai nằm ở trường tư thục.",
    "py": "Nà dì-èr ge qūbié zài nǎr ne? Dì-èr ge qūbié zàiyú sīlì xuéxiào."
   },
   {
    "sp": 0,
    "zh": "在国外，优质的教育资源往往都是集中在私立学校的，而私立学校呢，又是脱胎于贵族学校的，所以很多富人是习惯直接把孩子送去贵族学校或者是私立学校读书的，这样的一些学校往往都是有宿舍的，学生也是习惯了这种寄宿制度，所以富人也没有必要去买学区房，只要能够负担学费就行了。",
    "vn": "Ở nước ngoài, tài nguyên giáo dục chất lượng cao thường tập trung ở trường tư, mà trường tư lại thoát thai từ trường quý tộc, cho nên nhiều người giàu có thói quen gửi thẳng con vào trường quý tộc hoặc trường tư. Những trường như vậy thường có ký túc xá, học sinh cũng đã quen với chế độ nội trú, nên người giàu chẳng cần mua nhà khu trường điểm, chỉ cần gánh được học phí là xong.",
    "py": "Zài guówài, yōuzhì de jiàoyù zīyuán wǎngwǎng dōu shì jízhōng zài sīlì xuéxiào de, ér sīlì xuéxiào ne, yòu shì tuōtāi yú guìzú xuéxiào de, suǒyǐ hěn duō fùrén shì xíguàn zhíjiē bǎ háizi sòngqù guìzú xuéxiào huòzhě shì sīlì xuéxiào dúshū de, zhèyàng de yìxiē xuéxiào wǎngwǎng dōu shì yǒu sùshè de, xuésheng yě shì xíguàn le zhè zhǒng jìsù zhìdù, suǒyǐ fùrén yě méiyǒu bìyào qù mǎi xuéqūfáng, zhǐyào nénggòu fùdān xuéfèi jiù xíng le."
   },
   {
    "sp": 0,
    "zh": "那么国外到底有没有学区房呢？其实也是有的，国外的学区房，真正的学区指的是大学。",
    "vn": "Vậy rốt cuộc nước ngoài có nhà khu trường điểm không? Thật ra cũng có — ở nước ngoài, “khu trường” thực sự là chỉ các trường đại học.",
    "py": "Nàme guówài dàodǐ yǒu méiyǒu xuéqūfáng ne? Qíshí yě shì yǒude, guówài de xuéqūfáng, zhēnzhèng de xuéqū zhǐ de shì dàxué."
   },
   {
    "sp": 0,
    "zh": "名牌大学旁边的房子总是不断有人购入，一则是因为优质的大学，往往会吸引更多的优秀学生，然而这些大学没有那么多宿舍，所以很多大学生可能大二就出去租房子了；二则是这些享有盛誉的大学，会吸引更多的企业去周边设立分支机构。",
    "vn": "Nhà cạnh các trường đại học danh tiếng lúc nào cũng có người mua vào. Một là vì trường đại học chất lượng cao thường thu hút nhiều sinh viên giỏi hơn, nhưng các trường này lại không có nhiều ký túc xá như thế, nên nhiều sinh viên có khi lên năm hai đã ra ngoài thuê nhà; hai là những trường đại học lừng danh ấy sẽ thu hút thêm nhiều doanh nghiệp đến xung quanh đặt chi nhánh.",
    "py": "Míngpái dàxué pángbiān de fángzi zǒngshì búduàn yǒurén gòu rù, yìzé shì yīnwèi yōuzhì de dàxué, wǎngwǎng huì xīyǐn gèng duō de yōuxiù xuésheng, rán'ér zhèxiē dàxué méiyǒu nàme duō sùshè, suǒyǐ hěn duō dàxuéshēng kěnéng dà'èr jiù chūqu zū fáng zi le; èrzé shì zhèxiē xiǎngyǒu shèngyù de dàxué, huì xīyǐn gèng duō de qǐyè qù zhōubiān shèlì fēnzhī jīgòu."
   },
   {
    "sp": 0,
    "zh": "如此一来，工作机会也就增加了，有更多精英群体在那一带工作，所以很多人可能会在那里买房、租房，于是名牌大学周边的房价便相应上涨，这就是真正的学区房了。",
    "vn": "Như vậy, cơ hội việc làm cũng tăng lên, có thêm nhiều người thuộc tầng lớp tinh hoa làm việc ở vùng đó, nên nhiều người có thể sẽ mua nhà, thuê nhà ở đấy, thế là giá nhà quanh các trường đại học danh tiếng cũng tăng theo. Đó mới là nhà khu trường điểm thực sự.",
    "py": "Rúcǐ yì lái, gōngzuò jīhuì yě jiù zēngjiā le, yǒu gèng duō jīngyīng qúntǐ zài nà yídài gōngzuò, suǒyǐ hěn duō rén kěnéng huì zài nàli mǎi fáng, zū fáng, yúshì míngpái dàxué zhōubiān de fángjià biàn xiāngyìng shàngzhǎng, zhè jiùshì zhēnzhèng de xuéqūfáng le."
   }
  ]
 }
];

// ══════════════════════════════════════════
// PHÂN BIỆT TỪ GẦN NGHĨA — sách không có 词语辨析: 3 cặp rút từ bài (越发 — 越来越 theo lời giải của sách; 区分 — 区别, 享有 — 享受 theo lời giải nghĩa 生词表)
// ══════════════════════════════════════════
var synonymData = [
 {
  "pair": "越发 — 越来越",
  "same": "Đều là trạng ngữ chỉ mức độ TĂNG LÊN, đứng trước tính từ / động từ tâm lý; nhiều câu thay nhau được: 天气越发冷了 / 天气越来越冷了.",
  "sameEx": {
   "zh": "到了年底，大家越发 / 越来越忙了。",
   "vn": "Đến cuối năm, mọi người càng lúc càng bận."
  },
  "items": [
   {
    "word": "越发",
    "points": [
     "So với TRƯỚC KIA thì mức độ sâu hơn; thường có nguyên nhân hoặc mốc thời gian nêu ở trước.",
     "Dùng được trong khung 越 A，越发 B.",
     "Sắc thái văn viết."
    ],
    "ex": [
     {
      "zh": "听了医生的话，他越发担心了。",
      "vn": "Nghe lời bác sĩ, anh ấy càng thêm lo."
     },
     {
      "zh": "他越解释，大家越发不相信他。",
      "vn": "Anh ta càng giải thích, mọi người càng không tin."
     }
    ]
   },
   {
    "word": "越来越",
    "points": [
     "Tả sự thay đổi LIÊN TỤC theo thời gian, không cần nguyên nhân.",
     "Không đứng sau 越 (không nói 越 A 越来越 B).",
     "Dùng nhiều cả khẩu ngữ lẫn văn viết."
    ],
    "ex": [
     {
      "zh": "城市的房子越来越贵。",
      "vn": "Nhà ở thành phố ngày càng đắt."
     },
     {
      "zh": "他的汉语说得越来越流利了。",
      "vn": "Tiếng Trung của anh ấy ngày càng lưu loát."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "春天来了，天气＿＿暖和。",
    "options": [
     "越发",
     "越来越"
    ],
    "answer": 1,
    "why": "Thay đổi liên tục theo thời gian, khẩu ngữ → 越来越 tự nhiên hơn (越发 cũng không sai nhưng ít dùng ở đây)."
   },
   {
    "sentence": "他越想越生气，说话的声音也＿＿大了。",
    "options": [
     "越发",
     "越来越"
    ],
    "answer": 0,
    "why": "Đã có 越想越……, vế sau tiếp tục tăng mức độ do nguyên nhân trước → 越发."
   },
   {
    "sentence": "读了你的信，我＿＿想念家乡了。",
    "options": [
     "越发",
     "越来越"
    ],
    "answer": 0,
    "both": true,
    "why": "Có nguyên nhân cụ thể (读了你的信) → 越发 hay hơn; 越来越 cũng chấp nhận được."
   },
   {
    "sentence": "学汉语的越南人＿＿多。",
    "options": [
     "越发",
     "越来越"
    ],
    "answer": 1,
    "why": "Xu hướng thay đổi theo thời gian, không có nguyên nhân cụ thể → 越来越."
   }
  ]
 },
 {
  "pair": "区分 — 区别",
  "same": "Đều là động từ, nghĩa “phân biệt”; ở nhiều chỗ thay nhau được: 区分 / 区别好坏.",
  "sameEx": {
   "zh": "我们要学会区分 / 区别真假信息。",
   "vn": "Chúng ta phải học cách phân biệt thông tin thật giả."
  },
  "items": [
   {
    "word": "区分",
    "points": [
     "Chỉ là ĐỘNG TỪ.",
     "Nhấn mạnh việc tách ra, phân thành từng loại: 区分等级, 区分优劣.",
     "Hay đi với 难以 / 无法: 难以区分."
    ],
    "ex": [
     {
      "zh": "这两种蘑菇很难区分，千万别乱吃。",
      "vn": "Hai loại nấm này rất khó phân biệt, tuyệt đối đừng ăn bừa."
     },
     {
      "zh": "图书馆按照内容区分图书的种类。",
      "vn": "Thư viện phân loại sách theo nội dung."
     }
    ]
   },
   {
    "word": "区别",
    "points": [
     "Vừa là động từ vừa là DANH TỪ: 有区别, 没什么区别, 区别在于.",
     "区别对待 = đối xử khác nhau.",
     "区分 không làm danh từ được."
    ],
    "ex": [
     {
      "zh": "这两个词的意思有什么区别？",
      "vn": "Nghĩa của hai từ này khác nhau ở đâu?"
     },
     {
      "zh": "老师对学生不应该区别对待。",
      "vn": "Thầy cô không nên đối xử phân biệt với học sinh."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "公立学校和私立学校最大的＿＿是什么？",
    "options": [
     "区分",
     "区别"
    ],
    "answer": 1,
    "why": "Làm danh từ (最大的……) → chỉ 区别."
   },
   {
    "sentence": "这对双胞胎长得太像了，我根本无法＿＿。",
    "options": [
     "区分",
     "区别"
    ],
    "answer": 0,
    "why": "无法 / 难以 + 区分 là kết hợp quen dùng nhất."
   },
   {
    "sentence": "我们应该把工作和生活＿＿开来。",
    "options": [
     "区分",
     "区别"
    ],
    "answer": 0,
    "both": true,
    "why": "Làm động từ “tách ra” — cả hai đều được, 区分开来 phổ biến hơn."
   },
   {
    "sentence": "换不换手机，对我来说没什么＿＿。",
    "options": [
     "区分",
     "区别"
    ],
    "answer": 1,
    "why": "没什么 + danh từ → 区别."
   }
  ]
 },
 {
  "pair": "享有 — 享受",
  "same": "Đều là động từ, nghĩa “được hưởng”; đều nói được 享有 / 享受 + 权利 / 待遇.",
  "sameEx": {
   "zh": "退休老人享有 / 享受免费乘车的待遇。",
   "vn": "Người già nghỉ hưu được hưởng chế độ đi xe miễn phí."
  },
  "items": [
   {
    "word": "享有",
    "points": [
     "Tân ngữ TRỪU TƯỢNG, mang tính xã hội: 权利, 特权, 盛誉, 威望, 自由.",
     "Nhấn mạnh “có, được trao” (về mặt pháp lý, danh tiếng).",
     "Văn viết, trang trọng; không làm danh từ."
    ],
    "ex": [
     {
      "zh": "公民享有受教育的权利。",
      "vn": "Công dân có quyền được học tập."
     },
     {
      "zh": "这所大学在国际上享有盛名。",
      "vn": "Trường đại học này nổi tiếng trên thế giới."
     }
    ]
   },
   {
    "word": "享受",
    "points": [
     "Tân ngữ là thứ đem lại sự THOẢI MÁI, vui sướng: 生活, 美食, 阳光, 假期.",
     "Nhấn mạnh cảm giác tận hưởng.",
     "Còn làm danh từ: 一种享受 (một sự tận hưởng)."
    ],
    "ex": [
     {
      "zh": "周末我喜欢在家享受安静的时光。",
      "vn": "Cuối tuần tôi thích ở nhà tận hưởng khoảng thời gian yên tĩnh."
     },
     {
      "zh": "听音乐对我来说是一种享受。",
      "vn": "Nghe nhạc với tôi là một sự tận hưởng."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "这位老科学家在学术界＿＿很高的威望。",
    "options": [
     "享有",
     "享受"
    ],
    "answer": 0,
    "why": "Uy tín, danh tiếng (trừu tượng, xã hội) → 享有."
   },
   {
    "sentence": "忙了一年，终于可以好好＿＿假期了。",
    "options": [
     "享有",
     "享受"
    ],
    "answer": 1,
    "why": "Tận hưởng kỳ nghỉ (cảm giác thoải mái) → 享受."
   },
   {
    "sentence": "租房家庭的孩子也应该＿＿同等的受教育权利。",
    "options": [
     "享有",
     "享受"
    ],
    "answer": 0,
    "both": true,
    "why": "Với 权利 cả hai đều được; văn bản pháp lý hay dùng 享有."
   },
   {
    "sentence": "在海边吃海鲜，真是一种＿＿！",
    "options": [
     "享有",
     "享受"
    ],
    "answer": 1,
    "why": "Làm danh từ (一种……) → chỉ 享受."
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
   "zh": "户口",
   "hv": "hộ khẩu",
   "vn": "hộ khẩu",
   "note": "Trùng khít — Việt Nam cũng có sổ hộ khẩu."
  },
  {
   "zh": "户籍",
   "hv": "hộ tịch",
   "vn": "hộ tịch",
   "note": "Trùng khít; văn bản pháp lý hơn 户口."
  },
  {
   "zh": "公立",
   "hv": "công lập",
   "vn": "công lập",
   "note": "Trùng khít: 公立学校 = trường công lập."
  },
  {
   "zh": "私立",
   "hv": "tư lập",
   "vn": "tư thục",
   "note": "Tiếng Việt hay nói “tư thục”, nhưng “tư lập” vẫn hiểu được."
  },
  {
   "zh": "贵族",
   "hv": "quý tộc",
   "vn": "quý tộc",
   "note": "Trùng khít; 贵族学校 = trường quý tộc."
  },
  {
   "zh": "寄宿",
   "hv": "ký túc",
   "vn": "ở nội trú",
   "note": "Chính là “ký túc” trong “ký túc xá” (宿舍 = túc xá)."
  },
  {
   "zh": "雄厚",
   "hv": "hùng hậu",
   "vn": "hùng hậu, dồi dào",
   "note": "Trùng khít; tiếng Trung dùng cả cho tiền vốn: 资金雄厚."
  },
  {
   "zh": "圣地",
   "hv": "thánh địa",
   "vn": "thánh địa",
   "note": "Trùng khít; 教育圣地 = thánh địa giáo dục."
  },
  {
   "zh": "来历",
   "hv": "lai lịch",
   "vn": "lai lịch, nguồn gốc",
   "note": "Trùng khít; 来历不明 = không rõ lai lịch."
  },
  {
   "zh": "相应",
   "hv": "tương ứng",
   "vn": "tương ứng; theo đó",
   "note": "Trùng khít; 相应上涨 = tăng theo."
  },
  {
   "zh": "脱胎",
   "hv": "thoát thai",
   "vn": "thoát thai, ra đời từ",
   "note": "Tiếng Việt cũng nói “thoát thai từ…” y hệt 脱胎于."
  },
  {
   "zh": "发源",
   "hv": "phát nguyên",
   "vn": "bắt nguồn",
   "note": "“Nguyên” = nguồn → 发源地 = nơi phát nguyên, cái nôi."
  }
 ],
 "idiom": [
  {
   "zh": "茶余饭后",
   "hv": "trà dư phạn hậu",
   "vn": "lúc trà dư tửu hậu, lúc rảnh",
   "note": "Tiếng Việt nói “trà dư TỬU hậu” (rượu), tiếng Trung là 饭 (cơm) — đừng viết nhầm 酒."
  },
  {
   "zh": "层出不穷",
   "hv": "tầng xuất bất cùng",
   "vn": "liên tục xuất hiện, nhiều vô kể",
   "note": "“Bất cùng” = không hết (như “vô cùng”)."
  },
  {
   "zh": "众所周知",
   "hv": "chúng sở chu tri",
   "vn": "ai cũng biết",
   "note": "“Chúng” = mọi người, “chu” = khắp, “tri” = biết."
  },
  {
   "zh": "水涨船高",
   "hv": "thuỷ trướng thuyền cao",
   "vn": "nước lên thuyền lên",
   "note": "Tiếng Việt có câu tục ngữ y hệt."
  },
  {
   "zh": "相差无几",
   "hv": "tương sai vô kỷ",
   "vn": "chênh lệch không đáng kể",
   "note": "“Vô kỷ” = chẳng bao nhiêu (几 = mấy)."
  },
  {
   "zh": "自然而然",
   "hv": "tự nhiên nhi nhiên",
   "vn": "tự nhiên mà thành",
   "note": "Không phải “thiên nhiên”: chỉ sự việc tự diễn ra."
  },
  {
   "zh": "砸锅卖铁",
   "hv": "tạp oa mại thiết",
   "vn": "đập nồi bán sắt, dốc hết gia tài",
   "note": "Gần với “bán nhà bán cửa”, “bán cả nồi niêu”."
  }
 ],
 "trap": [
  {
   "zh": "原本",
   "hv": "nguyên bản",
   "vn": "vốn dĩ, ban đầu",
   "warn": "BẪY: “nguyên bản” tiếng Việt là danh từ (bản gốc — tiếng Trung là 原件 / 原版). 原本 trong bài là PHÓ TỪ = vốn dĩ: 原本很普通."
  },
  {
   "zh": "吃香",
   "hv": "cật hương",
   "vn": "được ưa chuộng",
   "warn": "Không phải “ăn thơm”. 很吃香 = rất được chuộng, đắt khách (người, nghề, hàng hoá)."
  },
  {
   "zh": "生源",
   "hv": "sinh nguyên",
   "vn": "nguồn học sinh",
   "warn": "生 ở đây là 学生, không phải “sinh sống / sinh ra”. 生源好 = đầu vào học sinh tốt."
  },
  {
   "zh": "谈资",
   "hv": "đàm tư",
   "vn": "đề tài bàn tán",
   "warn": "资 = 资料 (tư liệu), không phải “tư bản, tiền vốn”."
  },
  {
   "zh": "地理",
   "hv": "địa lý",
   "vn": "vị trí / điều kiện địa lý",
   "warn": "Không chỉ là “môn địa lý”: 地理位置 = vị trí (nằm ở đâu), 地理条件 = điều kiện địa hình."
  },
  {
   "zh": "净值",
   "hv": "tịnh trị",
   "vn": "giá trị ròng",
   "warn": "净 = ròng (sau khi trừ), không phải “tịnh = yên tĩnh”. 高净值人群 = người có tài sản ròng cao."
  },
  {
   "zh": "越发",
   "hv": "việt phát",
   "vn": "càng thêm",
   "warn": "Không phải “vượt lên phát triển”; là phó từ = 更加."
  },
  {
   "zh": "不妨",
   "hv": "bất phương",
   "vn": "cứ thử, không ngại gì",
   "warn": "妨 = trở ngại (như 妨碍) → “không trở ngại gì” = cứ thử làm đi."
  },
  {
   "zh": "情结",
   "hv": "tình kết",
   "vn": "nỗi niềm, sự ám ảnh",
   "warn": "Tiếng Việt không dùng “tình kết”; dịch theo ngữ cảnh: 思乡情结 = nỗi nhớ quê, 学区房情结 = cơn sốt nhà khu trường điểm."
  }
 ]
};

// ══════════════════════════════════════════
// GHÉP TỪ — cụm trong bài khoá + 词语搭配 của sách (联手, 圣地, 雄厚, 轮换, 区分, 享有)
// ══════════════════════════════════════════
var matchData = [
 {
  "left": "强强联手",
  "right": "打造学区"
 },
 {
  "left": "茶余饭后的",
  "right": "谈资"
 },
 {
  "left": "享有",
  "right": "盛誉"
 },
 {
  "left": "师资力量",
  "right": "雄厚"
 },
 {
  "left": "定期",
  "right": "轮换"
 },
 {
  "left": "区分",
  "right": "优劣"
 },
 {
  "left": "设立",
  "right": "分支机构"
 },
 {
  "left": "赢在",
  "right": "起跑线上"
 },
 {
  "left": "深信",
  "right": "不疑"
 },
 {
  "left": "查明",
  "right": "来历"
 },
 {
  "left": "佛教",
  "right": "圣地"
 },
 {
  "left": "浓重的思乡",
  "right": "情结"
 }
];

// ══════════════════════════════════════════
// ĐIỀN TỪ — câu mới, ôn xoáy ốc ngữ pháp 顶石 Bài 1
// ══════════════════════════════════════════
var fillData = [
 {
  "pre": "不少年轻人都有大城市",
  "blank": "情结",
  "post": "，宁可住得差一点，也不愿意回老家。",
  "hint": "(nỗi canh cánh, sự ám ảnh)",
  "ans": "情结",
  "exp": "N + 情结 = sự gắn bó / ám ảnh khó dứt với N; 宁可……也不…… = thà… chứ không…."
 },
 {
  "pre": "学校和医院",
  "blank": "联手",
  "post": "，给每个学生都做了一次免费体检。",
  "hint": "(bắt tay hợp tác)",
  "ans": "联手",
  "exp": "A 和 B 联手 + V: hai bên cùng hợp tác làm việc gì."
 },
 {
  "pre": "这几年",
  "blank": "房地产",
  "post": "市场起起落落，买房的人越发小心了。",
  "hint": "(bất động sản)",
  "ans": "房地产",
  "exp": "房地产市场 = thị trường bất động sản; ôn 越发 (điểm 4)."
 },
 {
  "pre": "我",
  "blank": "原本",
  "post": "以为这次考试很简单，没想到题目难得要命。",
  "hint": "(vốn dĩ, ban đầu)",
  "ans": "原本",
  "exp": "原本以为……，没想到…… = cứ tưởng…, không ngờ…."
 },
 {
  "pre": "这所乡村小学",
  "blank": "师资",
  "post": "短缺，一位老师要同时教三个年级。",
  "hint": "(đội ngũ giáo viên)",
  "ans": "师资",
  "exp": "师资短缺 / 不足 = thiếu giáo viên."
 },
 {
  "pre": "地铁站开通以后，",
  "blank": "周边",
  "post": "的小饭馆生意一下子好了起来。",
  "hint": "(xung quanh)",
  "ans": "周边",
  "exp": "周边 + 的 + N: … ở xung quanh."
 },
 {
  "pre": "这件古董的",
  "blank": "来历",
  "post": "很不简单，据说曾经是皇帝用过的。",
  "hint": "(lai lịch, nguồn gốc)",
  "ans": "来历",
  "exp": "……的来历 = nguồn gốc của …."
 },
 {
  "pre": "很多家长怕孩子输在",
  "blank": "起跑线",
  "post": "上，三四岁就送他们去学英语。",
  "hint": "(vạch xuất phát)",
  "ans": "起跑线",
  "exp": "输在起跑线上 = thua ngay từ đầu."
 },
 {
  "pre": "我们的新校区",
  "blank": "地处",
  "post": "城市东郊，环境安静，空气也好。",
  "hint": "(nằm ở)",
  "ans": "地处",
  "exp": "地处 + nơi chốn (văn viết)."
 },
 {
  "pre": "这所学校这几年",
  "blank": "生源",
  "post": "越来越好，考上名牌大学的学生也多了。",
  "hint": "(nguồn học sinh)",
  "ans": "生源",
  "exp": "生源好 = đầu vào học sinh tốt."
 },
 {
  "pre": "按照新规定，考生可以不回",
  "blank": "户籍",
  "post": "所在地，在居住地参加考试。",
  "hint": "(hộ tịch)",
  "ans": "户籍",
  "exp": "户籍所在地 = nơi đăng ký hộ khẩu."
 },
 {
  "pre": "他大学毕业后，又去英国一所名校",
  "blank": "就读",
  "post": "，攻读硕士学位。",
  "hint": "(theo học)",
  "ans": "就读",
  "exp": "去 + trường + 就读 = đến … theo học (văn viết)."
 },
 {
  "pre": "孩子第一次",
  "blank": "寄宿",
  "post": "，妈妈担心得一个星期都没睡好。",
  "hint": "(ở nội trú)",
  "ans": "寄宿",
  "exp": "寄宿 = ở ký túc xá trường, khác 走读 (đi về hằng ngày)."
 },
 {
  "pre": "这次活动吸引了许多来自商界的",
  "blank": "精英",
  "post": "，大家一起讨论教育公平的问题。",
  "hint": "(người ưu tú)",
  "ans": "精英",
  "exp": "商界精英 = tinh hoa giới kinh doanh."
 },
 {
  "pre": "学生人数增加了，学校的老师也应该",
  "blank": "相应",
  "post": "地增加。",
  "hint": "(tương ứng, theo đó)",
  "ans": "相应",
  "exp": "相应地 + V = … theo cho phù hợp."
 }
];

var sortData = [
 {
  "words": [
   "这个",
   "说法",
   "其实",
   "不尽然",
   "。"
  ],
  "ans": "这个说法其实不尽然。",
  "audio": "这个说法其实不尽然。"
 },
 {
  "words": [
   "两家公司",
   "联手",
   "推出了",
   "一种",
   "新产品",
   "。"
  ],
  "ans": "两家公司联手推出了一种新产品。",
  "audio": "两家公司联手推出了一种新产品。"
 },
 {
  "words": [
   "我们",
   "不妨",
   "先",
   "听听",
   "孩子的",
   "想法",
   "。"
  ],
  "ans": "我们不妨先听听孩子的想法。",
  "audio": "我们不妨先听听孩子的想法。"
 },
 {
  "words": [
   "他",
   "目前",
   "就读于",
   "一所",
   "私立",
   "高中",
   "。"
  ],
  "ans": "他目前就读于一所私立高中。",
  "audio": "他目前就读于一所私立高中。"
 },
 {
  "words": [
   "这家",
   "网红店",
   "附近的",
   "房租",
   "也",
   "水涨船高",
   "。"
  ],
  "ans": "这家网红店附近的房租也水涨船高。",
  "audio": "这家网红店附近的房租也水涨船高。"
 },
 {
  "words": [
   "这所",
   "大学",
   "在",
   "亚洲",
   "享有",
   "盛誉",
   "。"
  ],
  "ans": "这所大学在亚洲享有盛誉。",
  "audio": "这所大学在亚洲享有盛誉。"
 },
 {
  "words": [
   "城里",
   "和",
   "乡下的",
   "学费",
   "相差无几",
   "。"
  ],
  "ans": "城里和乡下的学费相差无几。",
  "audio": "城里和乡下的学费相差无几。"
 },
 {
  "words": [
   "那里",
   "地处",
   "山区",
   "，",
   "交通",
   "很不方便",
   "。"
  ],
  "ans": "那里地处山区，交通很不方便。",
  "audio": "那里地处山区，交通很不方便。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "他是学音乐的，后来才改学了法律，＿＿＿想当歌手。",
  "opts": [
   "原本",
   "原来的",
   "原因",
   "原则"
  ],
  "ans": 0,
  "exp": "Phó từ đứng trước động từ, chỉ ý định ban đầu → 原本. 原来的 là định ngữ; 原因 = nguyên nhân; 原则 = nguyên tắc."
 },
 {
  "wrong": "这家公司资金＿＿＿，在全国开了上百家分店。",
  "opts": [
   "雄厚",
   "厚重",
   "雄伟",
   "深厚"
  ],
  "ans": 0,
  "exp": "Vốn dồi dào → 资金雄厚. 雄伟 tả công trình hùng vĩ; 深厚 tả tình cảm, nền tảng sâu đậm; 厚重 = dày nặng."
 },
 {
  "wrong": "有经验的程序员在人才市场上特别＿＿＿。",
  "opts": [
   "吃香",
   "好吃",
   "香甜",
   "受到"
  ],
  "ans": 0,
  "exp": "Được ưa chuộng → 吃香. 受到 phải có tân ngữ (受到欢迎)."
 },
 {
  "wrong": "这么多复杂的问题，我们不妨＿＿＿一个一个地解决。",
  "opts": [
   "先",
   "了",
   "过",
   "着"
  ],
  "ans": 0,
  "exp": "不妨 + (先) + V — gợi ý, không đi với 了 / 过 / 着."
 },
 {
  "wrong": "很多年轻人愿意去大城市，因为那里工作机会多，发展空间也＿＿＿大。",
  "opts": [
   "越发",
   "越来",
   "愈来",
   "发越"
  ],
  "ans": 0,
  "exp": "Phó từ chỉ mức độ tăng → 越发 + tính từ. Ba phương án kia không phải từ."
 },
 {
  "wrong": "新校长上任后，各个班级的老师开始定期＿＿＿。",
  "opts": [
   "轮换",
   "转换",
   "交换",
   "变换"
  ],
  "ans": 0,
  "exp": "Thay phiên nhau theo thứ tự → 轮换. 交换 = trao đổi (đồ vật, ý kiến); 转换 / 变换 = chuyển đổi, thay đổi."
 },
 {
  "wrong": "中国人＿＿＿“读书改变命运”，所以很重视孩子的教育。",
  "opts": [
   "深信",
   "深刻",
   "深入",
   "信任"
  ],
  "ans": 0,
  "exp": "Tin chắc + mệnh đề → 深信. 深刻 / 深入 là tính từ; 信任 = tín nhiệm (thường + người)."
 },
 {
  "wrong": "这家公司在越南、泰国都设立了＿＿＿机构。",
  "opts": [
   "分支",
   "分别",
   "分开",
   "分配"
  ],
  "ans": 0,
  "exp": "Chi nhánh → 分支机构. 分别 / 分开 / 分配 là động từ, không ghép với 机构."
 },
 {
  "wrong": "只要坚持每天练习，你的发音会＿＿＿地变好。",
  "opts": [
   "自然而然",
   "众所周知",
   "层出不穷",
   "相差无几"
  ],
  "ans": 0,
  "exp": "Trạng ngữ chỉ quá trình tự nhiên → 自然而然地 + V."
 },
 {
  "wrong": "＿＿＿，越南是世界上重要的大米出口国之一。",
  "opts": [
   "众所周知",
   "自然而然",
   "茶余饭后",
   "砸锅卖铁"
  ],
  "ans": 0,
  "exp": "Đầu câu nêu điều ai cũng biết → 众所周知."
 },
 {
  "wrong": "随着游客越来越多，这个小镇的物价也＿＿＿。",
  "opts": [
   "水涨船高",
   "层出不穷",
   "相差无几",
   "自然而然"
  ],
  "ans": 0,
  "exp": "Giá tăng THEO lượng khách → 水涨船高."
 },
 {
  "wrong": "网上关于这件事的谣言＿＿＿，警方已经开始调查。",
  "opts": [
   "层出不穷",
   "水涨船高",
   "茶余饭后",
   "相差无几"
  ],
  "ans": 0,
  "exp": "Tin đồn liên tục xuất hiện → 层出不穷."
 },
 {
  "wrong": "＿＿＿，为了治好儿子的病，他们一家砸锅卖铁也愿意。",
  "opts": [
   "无论如何",
   "何以见得",
   "话又说回来",
   "如此一来"
  ],
  "ans": 0,
  "exp": "Ôn 无论如何……都 (顶石 Bài 1): bằng mọi giá. 何以见得 là câu hỏi vặn; 如此一来 dẫn kết quả — không hợp."
 },
 {
  "wrong": "这两种方案的区别＿＿＿成本不同。",
  "opts": [
   "在于",
   "关于",
   "对于",
   "由于"
  ],
  "ans": 0,
  "exp": "区别在于 + mệnh đề (điểm 8)."
 }
];

var translateData = [
 {
  "vi": "Thật ra không phải khu trường tốt nào cũng đắt, khu trường ở ngoại ô có khi giá nhà ngược lại còn rẻ hơn.",
  "zh": "其实并非所有的好学区都很贵，郊区的学区房价有时反倒更便宜。",
  "goiY": [
   "并非",
   "反倒",
   "郊区"
  ],
  "giai": "Ôn 并非, 反倒 (顶石 Bài 1): 并非所有……都…… = không phải… nào cũng…; 反倒 = ngược lại còn.",
  "py": "Qíshí bìngfēi suǒ yǒude hǎo xuéqū dōu hěn guì, jiāoqū de xuéqū fángjià yǒushí fǎndào gèng piányi."
 },
 {
  "vi": "Nhà khu trường điểm ngày càng đắt khách, một là vì trường tốt ít, hai là vì phụ huynh ai cũng muốn con thắng từ vạch xuất phát.",
  "zh": "学区房越发吃香，一则是因为好学校少，二则是因为家长都想让孩子赢在起跑线上。",
  "goiY": [
   "越发",
   "吃香",
   "一则……二则……",
   "起跑线"
  ],
  "giai": "越发 + 吃香; liệt kê nguyên nhân bằng 一则是因为……，二则是因为…….",
  "py": "Xuéqūfáng yuèfā chīxiāng, yìzé shì yīnwèi hǎo xuéxiào shǎo, èrzé shì yīnwèi jiāzhǎng dōu xiǎng ràng háizi yíng zài qǐpǎoxiàn shàng."
 },
 {
  "vi": "Nếu cho trẻ thuê nhà cũng được học trường công lập gần nhà, như vậy phụ huynh sẽ không cần dốc hết gia tài mua nhà nữa.",
  "zh": "如果租房的孩子也能就近在公立学校就读，如此一来，家长就不用砸锅卖铁去买房了。",
  "goiY": [
   "就读",
   "如此一来",
   "砸锅卖铁"
  ],
  "giai": "在 + trường + 就读; 如此一来 nối kết quả của giả định; 砸锅卖铁去 + V.",
  "py": "Rúguǒ zū fáng de háizi yě néng jiùjìn zài gōnglì xuéxiào jiùdú, rúcǐ yì lái, jiāzhǎng jiù búyòng záguō-màitiě qù mǎi fáng le."
 },
 {
  "vi": "Theo lý thì trường tư phải tốt hơn trường công, nhưng thật ra không hẳn vậy.",
  "zh": "按说私立学校应该比公立学校好，但其实不尽然。",
  "goiY": [
   "按说",
   "私立",
   "公立",
   "不尽然"
  ],
  "giai": "Ôn 按说 (顶石 Bài 1) nêu lẽ thường → 但其实不尽然 phản bác.",
  "py": "Ànshuō sīlì xuéxiào yīnggāi bǐ gōnglì xuéxiào hǎo, dàn qíshí bú jìnrán."
 },
 {
  "vi": "Trường này thoát thai từ một trường quý tộc trăm năm tuổi, xưa nay vẫn nổi tiếng lừng lẫy.",
  "zh": "这所学校脱胎于一所有百年历史的贵族学校，历来享有盛誉。",
  "goiY": [
   "脱胎于",
   "贵族",
   "历来",
   "享有盛誉"
  ],
  "giai": "脱胎于 + N; ôn 历来 (顶石 Bài 1) + 享有盛誉.",
  "py": "Zhè suǒ xuéxiào tuōtāi yú yì suǒyǒu bǎi nián lìshǐ de guìzú xuéxiào, lìlái xiǎngyǒu shèngyù."
 },
 {
  "vi": "Hai trường chênh nhau không đáng kể về giáo viên, điểm khác nhau nằm ở nguồn học sinh.",
  "zh": "两所学校的师资力量相差无几，区别在于生源。",
  "goiY": [
   "师资",
   "相差无几",
   "区别在于",
   "生源"
  ],
  "giai": "相差无几 làm vị ngữ; 区别在于 + N.",
  "py": "Liǎng suǒ xuéxiào de shīzī lìliang xiāngchà wújǐ, qūbié zàiyú shēngyuán."
 }
];

var translateDataRev = [
 {
  "vi": "Nhà ở khu này vốn dĩ rất bình thường, từ khi xây trường điểm, giá cả liền tăng vọt theo.",
  "zh": "这一带的房子原本很普通，自从建了重点学校，价格就跟着涨上去了。",
  "goiY": [
   "原本 = vốn dĩ",
   "自从……就…… = từ khi… thì…",
   "跟着 = theo"
  ],
  "giai": "原本 là phó từ “vốn dĩ”, không dịch “nguyên bản”.",
  "py": "Zhè yídài de fángzi yuánběn hěn pǔtōng, zìcóng jiàn le zhòngdiǎn xuéxiào, jiàgé jiù gēnzhe zhǎng shàngqu le."
 },
 {
  "vi": "Dựa vào đâu mà nói học thêm nhiều nhất định thi tốt? Theo tôi, cứ thử hỏi xem bọn trẻ có thật sự thích không.",
  "zh": "何以见得补课多就一定考得好？我看不妨问问孩子们是不是真的喜欢。",
  "goiY": [
   "何以见得 = dựa vào đâu mà nói",
   "不妨 = cứ thử"
  ],
  "giai": "何以见得 dịch là “dựa vào đâu mà nói”, giữ giọng hỏi vặn.",
  "py": "Héyǐ jiàn de bǔkè duō jiù yídìng kǎo de hǎo? Wǒ kàn bùfáng wènwen háizimen shì bu shì zhēn de xǐhuan."
 },
 {
  "vi": "Cuộc sống ở thành phố lớn rất tiện lợi, nhưng nói đi cũng phải nói lại, áp lực cạnh tranh cũng ngày càng lớn.",
  "zh": "大城市的生活很便利，可是话又说回来，竞争压力也越发大了。",
  "goiY": [
   "话又说回来 = nói đi cũng phải nói lại",
   "越发 = càng thêm"
  ],
  "giai": "话又说回来 có tương đương rất sát trong tiếng Việt: “nói đi cũng phải nói lại”.",
  "py": "Dà chéngshì de shēnghuó hěn biànlì, kěshì huà yòu shuō huilai, jìngzhēng yālì yě yuèfā dà le."
 },
 {
  "vi": "Thông tin quảng cáo trung tâm học thêm xuất hiện liên tục, phụ huynh khó mà phân biệt tốt xấu.",
  "zh": "补习班的广告层出不穷，家长们难以区分好坏。",
  "goiY": [
   "层出不穷 = liên tục xuất hiện",
   "难以区分 = khó phân biệt"
  ],
  "giai": "层出不穷 dịch tự nhiên là “xuất hiện liên tục / nhiều vô kể”, không dịch “tầng tầng không cùng”.",
  "py": "Bǔxíbān de guǎnggào céngchū-bùqióng, jiāzhǎng men nányǐ qūfēn hǎohuài."
 },
 {
  "vi": "Ai cũng biết, sinh viên các trường danh tiếng thường được doanh nghiệp săn đón hơn.",
  "zh": "众所周知，名校的毕业生往往更受企业欢迎。",
  "goiY": [
   "众所周知 = ai cũng biết",
   "往往 = thường"
  ],
  "giai": "众所周知 đầu câu → “Ai cũng biết / Như mọi người đều biết”.",
  "py": "Zhòngsuǒzhōuzhī, míngxiào de bìyèshēng wǎngwǎng gèng shòu qǐyè huānyíng."
 }
];

// ══════════════════════════════════════════
// LUYỆN VIẾT — 学以致用 · 四、妙笔生花 · 写作二 如何进行比较 (tr. PDF 41–43)
// ══════════════════════════════════════════
var writingData = {
 "kieu": "sgk",
 "capDo": "顶石中文 · cao cấp",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "soChu": 450,
 "de": "写作二　如何进行比较。在进行比较或对比时，我们常用到“中心句或领起句—比较具体内容（首先……其次……再者……最后……）—总结”的结构和表达方式。练习：（1）请比较一下你们国家和中国大学教育制度的异同。（2）课本中有一篇文章对比了美国和中国的高中教育，阅读后请将其缩写为一篇400-500字的文章。",
 "prompt": "Viết 2 · Cách viết bài so sánh. Khi so sánh hoặc đối chiếu, ta thường dùng bố cục “câu chủ đề / câu dẫn — nội dung so sánh cụ thể (首先……其次……再者……最后……) — tổng kết” cùng các khung câu sách cho. Bài tập: (1) Hãy so sánh điểm giống và khác nhau giữa chế độ giáo dục đại học của nước em (Việt Nam) và của Trung Quốc. (2) Tóm tắt bài văn mẫu so sánh trường cấp ba Mỹ – Trung thành bài 400–500 chữ. <b>Trên web em làm đề (1)</b>, độ dài lấy theo đề (2): khoảng <b>400–500 chữ Hán</b>. Đề (2) cần bài văn mẫu in trong sách, em làm trên giấy theo sách.",
 "dan": [
  {
   "hoi": "Mở bài: em định so sánh cái gì? Kết luận chung là giống nhiều hay khác nhiều?",
   "goiY": "越南和中国的大学教育制度有何异同？／ 两国的大学教育制度大同小异／同中有异，具体分析如下。"
  },
  {
   "hoi": "Điểm giống thứ nhất, thứ hai, thứ ba là gì?",
   "goiY": "其一、……为主体　其二、学制……　其三、家长都……（竞争相差无几）"
  },
  {
   "hoi": "Chuyển sang phần khác nhau bằng câu hỏi nào?",
   "goiY": "那么，二者的差异何在？"
  },
  {
   "hoi": "Khác nhau ở cách tuyển sinh như thế nào?",
   "goiY": "首先是招生方式：中国以高考成绩为标准；反观越南，……"
  },
  {
   "hoi": "Khác nhau ở chuyện ăn ở, quản lý, cách học ra sao?",
   "goiY": "其次是住宿：……；相比之下，……如此一来，……　最后是学习方式：……，换句话说，……"
  },
  {
   "hoi": "Kết bài: tóm lại thế nào? Em có đề xuất / nhận xét gì?",
   "goiY": "综上所述，……区别主要在于……；两国不妨……，取长补短。"
  }
 ],
 "tuNen": [
  "何",
  "乃至",
  "越发",
  "不妨",
  "区别在于",
  "一则……二则……",
  "如此一来",
  "相差无几",
  "水涨船高",
  "众所周知",
  "公立",
  "私立",
  "寄宿",
  "就读",
  "享有",
  "周边"
 ],
 "cauTruc": [
  {
   "ten": "Câu chủ đề nêu sự khác biệt",
   "nhan": "不同",
   "vd": "A和B的不同在以下几个方面。／A和B完全不同、截然相反、大相径庭、有天壤之别。",
   "khi": "第一部分 · 中心句或领起句: câu MỞ BÀI khi bài nhấn mạnh sự KHÁC nhau. Chọn mức độ cho đúng: 大相径庭, 天壤之别 = khác xa nhau."
  },
  {
   "ten": "Câu hỏi dẫn vào bài",
   "nhan": "何在",
   "vd": "两者之间的差异何在？／如何区别A和B？／A和B有哪些相同点与不同点呢？",
   "khi": "第一部分: tự đặt câu hỏi để dẫn người đọc vào phần so sánh (ôn 何 — điểm ngữ pháp 2)."
  },
  {
   "ten": "Nêu nhận định chung rồi phân tích",
   "nhan": "具体分析如下",
   "vd": "一般认为……，具体分析如下。",
   "khi": "第一部分: mở bài bằng quan niệm phổ biến, sau đó phân tích (có thể phản bác bằng 其实不尽然)."
  },
  {
   "ten": "Trình tự các ý",
   "nhan": "首先……其次……",
   "vd": "首先……其次……再者……最后……",
   "khi": "第二部分 · 典型结构: sắp các điểm so sánh theo thứ tự; bài mẫu của sách dùng 其一、其二、其三 cho điểm giống và 首先、其次、然后、最后 cho điểm khác."
  },
  {
   "ten": "Điểm KHÁC: đối lập hai vế",
   "nhan": "而……则",
   "vd": "A……，而B则……／A……。相比之下，B则……／反观B，A……／与A形成对比的是B",
   "khi": "不同点: đặt A và B ở hai vế để làm nổi sự đối lập. 反观 = quay sang nhìn (văn viết)."
  },
  {
   "ten": "Điểm KHÁC: so sánh mức độ",
   "nhan": "比起",
   "vd": "B没有A……／A比B（更）……／比起A，B更／愈加……／在……方面，A和B有所区别。／A和B存在着差异、同中有异。",
   "khi": "不同点: nói rõ khác ở phương diện nào (在……方面), mức độ hơn kém (更, 愈加)."
  },
  {
   "ten": "Điểm GIỐNG",
   "nhan": "大同小异",
   "vd": "A和B很接近。／在……方面，A和B差异不大、大同小异。／A与B并无区别、相差无几、并无二致。／A与B在某种程度上很相似。／A与B毫无差别。／相同之处可以归纳为以下几个方面：",
   "khi": "相同点: chọn mức độ giống — 毫无差别 / 并无二致 (giống hoàn toàn) > 相差无几 / 大同小异 (gần giống) > 在某种程度上很相似 (giống một phần)."
  },
  {
   "ten": "So sánh bằng số liệu",
   "nhan": "倍 · %",
   "vd": "A大约是B的……倍。／和B相比，A增长／下降了……%。／A不足B的一半。",
   "khi": "引用数据进行比较: chỉ dùng số liệu em chắc chắn đúng, ghi rõ năm."
  },
  {
   "ten": "Tổng kết",
   "nhan": "综上所述",
   "vd": "总之／总而言之／由此看来／综上所述，……",
   "khi": "总结: câu KẾT BÀI, gom lại điểm giống – khác chính và nêu nhận xét."
  }
 ],
 "checklist": [
  "Bài có đủ 3 phần: câu chủ đề (中心句) — so sánh cụ thể — tổng kết (综上所述 / 总之) chưa?",
  "Đã nêu cả điểm GIỐNG và điểm KHÁC, mỗi điểm có ví dụ / lý do cụ thể chưa?",
  "Các điểm có sắp theo trình tự rõ ràng (其一、其二…／首先、其次、最后) chưa?",
  "Đã dùng ít nhất 4 khung câu so sánh của sách (而……则, 相比之下, 反观, 大同小异, 相差无几, 何在…) chưa?",
  "Đã dùng ít nhất 4 từ / ngữ pháp của bài (区别在于, 如此一来, 乃至, 越发, 不妨, 水涨船高…) chưa?",
  "Độ dài khoảng 400–500 chữ Hán; số liệu (nếu có) chắc chắn đúng, không bịa?"
 ],
 "huongDan": {
  "tieuDe": "写作二 · 如何进行比较 — Cách viết bài so sánh",
  "gioiThieu": "Bài so sánh (比较文) là dạng văn nghị luận rất hay gặp ở trình độ cao cấp và trong đề HSK 6 – HSKK. Sách 顶石 hướng dẫn một bố cục ba phần cố định và cho sẵn một bảng khung câu. Kinh nghiệm của cô: học sinh Việt hay viết kiểu “A thế này… B thế kia…” rời rạc, thiếu câu chủ đề và thiếu từ nối, nên bài đọc như liệt kê. Hãy đi theo đúng 5 bước dưới đây.",
  "buoc": [
   "<b>Bước 1 — Chọn tiêu chí so sánh trước khi viết.</b> Liệt kê ra nháp: A và B giống nhau ở đâu, khác nhau ở đâu (chế độ, tuyển sinh, học phí, cách học, ăn ở…). Mỗi tiêu chí phải so được CẢ HAI bên. Chọn 2–3 điểm giống, 3–4 điểm khác là đủ cho bài 400–500 chữ.",
   "<b>Bước 2 — Viết câu chủ đề / câu dẫn (第一部分 中心句或领起句).</b> Một câu nêu thẳng đối tượng và kết luận chung: <i>A和B的不同在以下几个方面</i>, <i>A和B有哪些相同点与不同点呢？</i>, hoặc nêu quan niệm phổ biến <i>一般认为……，具体分析如下</i>. Người đọc biết ngay bài sẽ đi đâu.",
   "<b>Bước 3 — Viết phần so sánh cụ thể (第二部分) theo trình tự.</b> Dùng <i>首先……其次……再者……最后……</i>. Bài văn mẫu của sách làm rất rõ: phần GIỐNG đánh số <i>其一、其二、其三</i>, rồi chuyển bằng câu hỏi <i>那么二者差异何在？</i>, phần KHÁC đi theo <i>首先是……其次是……然后是……最后是……</i>. Mỗi điểm: câu nêu điểm → ví dụ / số liệu → câu nhận xét ngắn.",
   "<b>Bước 4 — Dùng đúng khung câu cho từng loại quan hệ.</b> KHÁC: <i>A……，而B则……</i>, <i>相比之下</i>, <i>反观B</i>, <i>比起A，B更……</i>. GIỐNG: <i>大同小异</i>, <i>相差无几</i>, <i>并无二致</i>, <i>在某种程度上很相似</i>. SỐ LIỆU: <i>A大约是B的……倍</i>, <i>和B相比，A增长了……%</i>, <i>A不足B的一半</i>. Đổi khung câu liên tục, đừng lặp mãi <i>A比B……</i>.",
   "<b>Bước 5 — Tổng kết (总结).</b> Mở đầu bằng <i>总之 / 总而言之 / 由此看来 / 综上所述</i>, gom lại điểm giống – khác quan trọng nhất (có thể dùng <i>区别主要在于……</i>), cuối cùng nêu nhận xét hoặc đề xuất của mình (<i>不妨……</i>, <i>取长补短</i>). Không đưa thêm ý mới ở kết bài."
  ]
 },
 "model": {
  "zh": "越南和中国的大学教育制度有何异同？一般认为两国差别不大，具体分析如下。\n两国的大学教育制度在很多方面大同小异。其一，两国都以公立大学为主体，近些年私立大学也越发多了起来。其二，本科学制基本相同，一般都是四年，医学等专业则更长一些。其三，两国的家长都深信“知识改变命运”，为了让孩子考上名校，不少家庭就是砸锅卖铁也愿意，升学竞争的激烈程度相差无几。\n那么，二者的差异何在？首先是招生方式。中国主要以高考成绩为录取标准；反观越南，除了全国统一的高中毕业考试成绩以外，很多大学还参考学生高中三年的学业成绩，有的名校乃至自己组织能力评估考试，学生的选择相对多一些。其次是住宿。中国的大学一般要求本科生住在校内宿舍，同班同学朝夕相处；相比之下，越南不少大学的宿舍远远不够，很多外地学生只能在学校周边租房，如此一来，大学附近的房租也就水涨船高了。最后是学习方式。中国的大学虽然也实行学分制，但有固定的班级和辅导员，管理比较严格；越南的大学则更强调学生自己选课、安排时间，换句话说，学生要学会自我负责。\n综上所述，越南和中国的大学教育制度同中有异，区别主要在于招生方式和管理方式。两种制度各有所长，并没有绝对的好坏之分。我认为两国不妨互相借鉴，取长补短。",
  "vn": "Chế độ giáo dục đại học của Việt Nam và Trung Quốc giống và khác nhau ra sao? Người ta thường cho rằng hai nước khác nhau không nhiều, dưới đây xin phân tích cụ thể.\nVề nhiều mặt, chế độ giáo dục đại học hai nước đại đồng tiểu dị. Thứ nhất, cả hai nước đều lấy đại học công lập làm chủ thể, mấy năm gần đây đại học tư thục cũng ngày càng nhiều. Thứ hai, thời gian đào tạo cử nhân về cơ bản giống nhau, thường là bốn năm, các ngành như y khoa thì dài hơn. Thứ ba, phụ huynh hai nước đều tin chắc “tri thức thay đổi số phận”; để con đỗ trường danh tiếng, không ít gia đình dù có phải bán hết gia tài cũng cam lòng, mức độ khốc liệt của cuộc đua vào đại học không chênh nhau là mấy.\nVậy, chỗ khác nhau giữa hai bên nằm ở đâu? Trước hết là cách tuyển sinh. Trung Quốc chủ yếu lấy điểm thi đại học (gaokao) làm tiêu chuẩn tuyển; nhìn sang Việt Nam, ngoài điểm thi tốt nghiệp THPT quốc gia, nhiều trường đại học còn xét học bạ ba năm cấp ba, có trường danh tiếng thậm chí tự tổ chức kỳ thi đánh giá năng lực, thí sinh có tương đối nhiều lựa chọn hơn. Thứ hai là chuyện ăn ở. Đại học Trung Quốc thường yêu cầu sinh viên hệ cử nhân ở ký túc xá trong trường, bạn cùng lớp sớm tối bên nhau; trái lại, ký túc xá của không ít trường đại học Việt Nam thiếu trầm trọng, nhiều sinh viên tỉnh lẻ chỉ có thể thuê trọ quanh trường, như vậy tiền thuê nhà gần các trường đại học cũng “nước lên thuyền lên”. Cuối cùng là cách học. Đại học Trung Quốc tuy cũng áp dụng tín chỉ nhưng có lớp cố định và cố vấn học tập, quản lý khá chặt; còn đại học Việt Nam thì đề cao việc sinh viên tự chọn môn, tự sắp xếp thời gian, nói cách khác, sinh viên phải học cách tự chịu trách nhiệm.\nTóm lại, chế độ giáo dục đại học Việt Nam và Trung Quốc giống nhau nhưng vẫn có điểm khác, khác biệt chủ yếu nằm ở cách tuyển sinh và cách quản lý. Mỗi chế độ có cái hay riêng, không có tốt xấu tuyệt đối. Tôi cho rằng hai nước có thể học hỏi lẫn nhau, lấy dài bù ngắn.",
  "py": "Yuènán hé Zhōngguó de dàxué jiàoyù zhìdù yǒu hé yì tóng? Yìbān rènwéi liǎng guó chābié bú dà, jùtǐ fēnxī rú xià. Liǎng guó de dàxué jiàoyù zhìdù zài hěn duō fāngmiàn dàtóng-xiǎoyì. Qí yī, liǎng guó dōu yǐ gōnglì dàxué wéi zhǔtǐ, jìn xiē nián sīlì dàxué yě yuèfā duō le qǐlai. Qí èr, běnkē xué zhì jīběn xiāngtóng, yìbān dōu shì sì nián, yīxué děng zhuānyè zé gèng cháng yìxiē. Qísān, liǎng guó de jiāzhǎng dōu shēnxìn “zhīshi gǎibiàn mìngyùn”, wèile ràng háizi kǎoshàng míngxiào, bùshǎo jiātíng jiùshì záguō-màitiě yě yuànyì, shēng xué jìngzhēng de jīliè chéngdù xiāngchà wújǐ. Nàme, èrzhě de chāyì hézài? Shǒuxiān shì zhāo shēng fāngshì. Zhōngguó zhǔyào yǐ gāokǎo chéngjì wéi lùqǔ biāozhǔn; fǎnguān Yuènán, chúle quánguó tǒngyī de gāozhōng bìyè kǎoshì chéngjì yǐwài, hěn duō dàxué hái cānkǎo xuésheng gāozhōng sān nián de xuéyè chéngjì, yǒude míngxiào nǎizhì zìjǐ zǔzhī nénglì pínggū kǎoshì, xuésheng de xuǎnzé xiāngduì duō yìxiē. Qícì shì zhùsù. Zhōngguó de dàxué yìbān yāoqiú běnkēshēng zhù zài xiào nèi sùshè, tóngbān tóngxué zhāoxī xiāngchǔ; xiāngbǐ zhī xià, Yuènán bùshǎo dàxué de sùshè yuǎnyuǎn bú gòu, hěn duō wàidì xuésheng zhǐnéng zài xuéxiào zhōubiān zū fáng, rúcǐ yì lái, dàxué fùjìn de fángzū yě jiù shuǐzhǎng-chuángāo le. Zuìhòu shì xuéxí fāngshì. Zhōngguó de dàxué suīrán yě shíxíng xuéfēnzhì, dàn yǒu gùdìng de bānjí hé fǔdǎoyuán, guǎnlǐ bǐjiào yángé; Yuènán de dàxué zé gèng qiángdiào xuésheng zìjǐ xuǎnkè, ānpái shíjiān, huàn jù huà shuō, xuésheng yào xuéhuì zìwǒ fùzé. Zōngshàng-suǒshù, Yuènán hé Zhōngguó de dàxué jiàoyù zhìdù tóng zhōng yǒu yì, qūbié zhǔyào zàiyú zhāo shēng fāngshì hé guǎnlǐ fāngshì. Liǎng zhǒng zhìdù gè yǒusuǒ cháng, bìng méiyǒu juéduì de hǎohuài zhī fēn. Wǒ rènwéi liǎng guó bùfáng hùxiāng jièjiàn, qǔcháng-bǔduǎn."
 }
};

// ══════════════════════════════════════════
// LUYỆN NÓI — 课前思考 (tr. 14) + 学以致用 · 二、众说纷纭 · 话题二 (tr. 39)
// ══════════════════════════════════════════
var speakingData = {
 "intro": "Phần nói gồm <b>3 câu 课前思考</b> (suy nghĩ trước bài, tr. 14) và <b>话题二</b> của mục 学以致用 · 众说纷纭 (tr. 39): bàn về ý kiến “con nhà nghèo thua ngay từ vạch xuất phát giáo dục” và phản hồi 3 bình luận của cư dân mạng. Bấm loa nghe câu hỏi, đọc gợi ý, rồi <b>tự ghi âm câu trả lời của mình trước</b>, nói 1–2 phút — đừng đọc theo câu mẫu. Cố gắng dùng: 不尽然 · 话又说回来 · 区别在于 · 一则……二则…… · 如此一来 · 乃至 · 越发 · 不妨 · 起跑线 · 砸锅卖铁.",
 "questions": [
  {
   "q_zh": "你们国家也有学区房吗？",
   "q_vn": "Nước em cũng có “nhà khu trường điểm” không?",
   "hint": "Có hay không → ví dụ cụ thể (thành phố, trường nào) → giống / khác Trung Quốc ở đâu (区别在于……)",
   "sample": "越南也有类似的情况，不过没有中国那么严重。在河内、胡志明市，好的公立小学和初中周边的房子往往比较吃香，有的家长为了让孩子就近入学，会把户口迁到学校附近。和中国的区别在于，越南人一般不说“学区房”这个词，房价也没有因为学校而高得那么离谱。",
   "sample_vn": "Việt Nam cũng có tình trạng tương tự nhưng không nghiêm trọng như Trung Quốc. Ở Hà Nội, TP. Hồ Chí Minh, nhà quanh các trường tiểu học, THCS công lập tốt thường khá đắt khách; có phụ huynh để con được học đúng tuyến đã chuyển hộ khẩu đến gần trường. Khác Trung Quốc ở chỗ người Việt thường không dùng hẳn một từ như “学区房”, giá nhà cũng không vì trường học mà cao đến mức phi lý như vậy.",
   "note": "Câu hỏi mở — trả lời theo hiểu biết của em. Dùng 区别在于 để so sánh, 吃香 để nói “đắt khách”."
  },
  {
   "q_zh": "你们觉得高价买学区房值不值？",
   "q_vn": "Các em thấy bỏ giá cao mua nhà khu trường điểm có đáng không?",
   "hint": "Nêu quan điểm (值 / 不值 / 看情况) → 一则……二则…… nêu lý do → 话又说回来 nhìn mặt ngược lại",
   "sample": "我觉得不太值。一则学区房又老又小，价格却高得离谱，很多家庭砸锅卖铁才买得起，压力太大；二则孩子成绩好不好，关键还在于自己努不努力。不过话又说回来，如果家里经济条件好，又正好住在附近，买学区房也无可厚非。",
   "sample_vn": "Em thấy không đáng lắm. Một là nhà khu trường điểm vừa cũ vừa nhỏ mà giá cao phi lý, nhiều nhà phải dốc hết gia tài mới mua nổi, áp lực quá lớn; hai là con học giỏi hay không, quan trọng vẫn là bản thân có cố gắng hay không. Nhưng nói đi cũng phải nói lại, nếu kinh tế gia đình khá giả, lại vừa ở gần đó, thì mua nhà khu trường điểm cũng chẳng có gì đáng trách.",
   "note": "Một câu trả lời thuyết phục luôn có cả “mặt kia” — 话又说回来 giúp em nói điều đó tự nhiên."
  },
  {
   "q_zh": "学区房存在有合理性吗？政府有无必要出台政策限制学区房？",
   "q_vn": "Nhà khu trường điểm tồn tại có hợp lý không? Chính phủ có cần ban hành chính sách hạn chế nó không?",
   "hint": "有一定合理性 (vì sao) → 但是…… (vấn đề công bằng) → 政府不妨…… (đề xuất: 就近入学, 教师轮换, 不再区分户籍) → 如此一来……",
   "sample": "学区房的存在有一定的合理性，因为好的教育资源本来就有限，大家都想要，价格自然而然就上去了。但是如果房价决定了孩子上什么学校，这对普通家庭乃至整个社会都不公平。我认为政府不妨多管齐下，比如实行教师轮换，让租房的孩子也能就近入学。如此一来，学校之间的差距会缩小，学区房也就没那么吃香了。",
   "sample_vn": "Nhà khu trường điểm tồn tại cũng có lý ở chừng mực nào đó, vì nguồn lực giáo dục tốt vốn có hạn, ai cũng muốn nên giá tự nhiên tăng lên. Nhưng nếu giá nhà quyết định con được học trường nào thì điều đó không công bằng với các gia đình bình thường, thậm chí với cả xã hội. Em cho rằng nhà nước có thể kết hợp nhiều biện pháp, như luân chuyển giáo viên, cho con nhà thuê trọ cũng được học gần nhà. Như vậy khoảng cách giữa các trường sẽ thu hẹp, nhà khu trường điểm cũng không còn đắt khách như thế.",
   "note": "Câu hỏi về chính sách: trình bày cân bằng cả lý do tồn tại và vấn đề công bằng, đề xuất cụ thể. 有无必要 = có cần hay không (văn viết)."
  },
  {
   "q_zh": "常有人说寒门学子输在了教育起跑线上，现在高考成绩好的孩子越来越多出身于富裕家庭。基层的乡村学校的办学条件和城市相比差距大，教育资源不均衡，教学效果存在差距，家庭能提供的帮助也很有限。这种观点得到了众多网友的支持。但也激起了某些人的不同意见，对此你是怎么看的？",
   "q_vn": "Người ta thường nói con nhà nghèo đã thua ngay từ vạch xuất phát giáo dục; ngày nay trẻ đạt điểm thi đại học cao ngày càng nhiều em xuất thân từ gia đình khá giả. Điều kiện dạy học của trường nông thôn cơ sở chênh lệch lớn so với thành phố, nguồn lực giáo dục không đồng đều, hiệu quả dạy học có khoảng cách, sự hỗ trợ gia đình có thể cho cũng rất hạn chế. Quan điểm này được nhiều cư dân mạng ủng hộ, nhưng cũng gây ra ý kiến khác. Em nghĩ thế nào?",
   "hint": "Đồng ý một phần? → 一则 (điều kiện trường) 二则 (gia đình) → 不过话又说回来 (vai trò cố gắng cá nhân, ví dụ) → kết luận + đề xuất",
   "sample": "我认为这种说法有道理，但也不尽然。一则乡村学校师资和设备确实比不上城市，二则富裕家庭能给孩子报各种兴趣班、请家教，寒门学子在起点上的确吃亏。不过话又说回来，起跑线只是开始，并不能决定终点。很多农村孩子靠自己的努力考上了名校。所以我觉得，社会应该越发重视教育公平，同时寒门学子自己也不能放弃。",
   "sample_vn": "Em thấy ý kiến này có lý nhưng cũng không hẳn đúng hoàn toàn. Một là giáo viên và thiết bị của trường nông thôn quả thật không bằng thành phố, hai là gia đình khá giả có thể cho con học đủ lớp năng khiếu, mời gia sư, nên con nhà nghèo đúng là chịu thiệt ở điểm xuất phát. Nhưng nói đi cũng phải nói lại, vạch xuất phát chỉ là bắt đầu, không quyết định đích đến. Nhiều trẻ nông thôn dựa vào nỗ lực của mình đã đỗ trường danh tiếng. Vì vậy em nghĩ xã hội càng phải coi trọng công bằng giáo dục, đồng thời bản thân các em nhà nghèo cũng không được bỏ cuộc.",
   "note": "Đây là câu hỏi chính của 话题二. Cấu trúc gợi ý: thừa nhận → lý do (一则……二则……) → mặt ngược lại (话又说回来) → kết luận."
  },
  {
   "q_zh": "网友A说：“良好的教育确实需要大量金钱，胎教要钱，早教班要钱，各种兴趣班要钱。我亲戚家的孩子才五岁，在教育上已经投入六位数了，学了钢琴、芭蕾、绘画、英语等。”你同意他的看法吗？",
   "q_vn": "Cư dân mạng A viết: “Giáo dục tốt quả thật cần rất nhiều tiền: thai giáo tốn tiền, lớp giáo dục sớm tốn tiền, đủ thứ lớp năng khiếu tốn tiền. Con nhà họ hàng tôi mới năm tuổi mà đã đầu tư vào giáo dục sáu con số rồi, học piano, ba lê, vẽ, tiếng Anh…” Em có đồng ý không?",
   "hint": "Tiền có giúp ích không? → nhưng “giáo dục tốt” có bằng “tốn nhiều tiền”? → 不尽然 / 何以见得 → ví dụ: đọc sách, bố mẹ đồng hành",
   "sample": "钱确实能买到更多的学习机会，这一点我不否认。但是说良好的教育一定要花大钱，我觉得不尽然。五岁的孩子同时学钢琴、芭蕾、绘画、英语，未免太累了。父母多陪孩子读书、聊天，不花多少钱，效果也许更好。",
   "sample_vn": "Tiền quả thật mua được nhiều cơ hội học hơn, điểm này em không phủ nhận. Nhưng nói giáo dục tốt nhất định phải tốn nhiều tiền thì em thấy không hẳn. Đứa trẻ năm tuổi cùng lúc học piano, ba lê, vẽ, tiếng Anh thì khó tránh khỏi quá mệt. Bố mẹ dành nhiều thời gian đọc sách, trò chuyện cùng con, không tốn bao nhiêu tiền mà có khi hiệu quả hơn.",
   "note": "六位数 = sáu con số (từ 100.000 tệ trở lên). Ôn 未免 (顶石 Bài 1) để chê nhẹ."
  },
  {
   "q_zh": "网友“小洋很忙”说，某重点高中一个班62个人，全部上了重点线，家庭一个比一个好，从政的、经商的，乃至高级知识分子家庭，农民、打工家庭的只有一两个。这个例子能说明什么？",
   "q_vn": "Cư dân mạng “Tiểu Dương rất bận” kể: một lớp 62 người của trường cấp ba trọng điểm nọ đều đỗ điểm chuẩn trọng điểm, gia đình em sau khá hơn em trước — làm chính quyền, kinh doanh, thậm chí trí thức cao cấp; con nhà nông dân, lao động làm thuê chỉ một hai em. Ví dụ này nói lên điều gì?",
   "hint": "Ví dụ cho thấy gì (gia đình ảnh hưởng lớn) → nhưng một ví dụ có đủ không? → 一两个 cũng chứng tỏ… (gia đình rất có trách nhiệm)",
   "sample": "这个例子说明家庭背景对孩子的升学影响越发明显了。不过一个班的情况能不能代表全部，还很难说。另外，他也提到，那一两个农民、打工家庭的孩子，父母都对孩子超级负责。可见区别不仅在于家里有没有钱，还在于父母重不重视教育。",
   "sample_vn": "Ví dụ này cho thấy ảnh hưởng của hoàn cảnh gia đình đến việc học lên ngày càng rõ. Có điều, tình hình của một lớp có đại diện được toàn bộ hay không thì còn khó nói. Ngoài ra anh ấy cũng nhắc đến một hai em con nhà nông dân, lao động làm thuê đều có bố mẹ cực kỳ có trách nhiệm với con. Có thể thấy khác biệt không chỉ ở chỗ nhà có tiền hay không, mà còn ở chỗ bố mẹ có coi trọng giáo dục hay không.",
   "note": "Phân tích dẫn chứng: thừa nhận điều nó cho thấy, rồi chỉ ra giới hạn (một ví dụ ≠ tất cả). 区别不仅在于……还在于……."
  },
  {
   "q_zh": "网友“青青木瓜香”说：“我绝对相信穷人家的孩子也能够出高考状元，能够上名校，但是他们所付出的精力，所吃的苦头，真的比家境优越的孩子要多得多。”你怎么看？",
   "q_vn": "Cư dân mạng “Thanh Thanh Mộc Qua Hương” viết: “Tôi tuyệt đối tin con nhà nghèo cũng có thể đỗ thủ khoa, vào trường danh tiếng, nhưng công sức họ bỏ ra, khổ cực họ phải chịu thật sự nhiều hơn rất nhiều so với con nhà khá giả.” Em thấy thế nào?",
   "hint": "Đồng ý (vì sao) → kể một ví dụ (bạn bè, người nổi tiếng, chuyện ở Việt Nam) → xã hội nên làm gì (如此一来……)",
   "sample": "我很同意这位网友的看法。我的一个高中同学家在山区，每天要走一个多小时才能到学校，晚上还得帮父母干活，可他最后考上了河内国家大学。他付出的努力确实比别人多得多。所以我觉得，社会应该给这些孩子更多的帮助，比如提供奖学金和免费的网课，如此一来，他们的路就不会那么难走了。",
   "sample_vn": "Em rất đồng ý với ý kiến này. Một bạn cấp ba của em nhà ở vùng núi, mỗi ngày phải đi bộ hơn một tiếng mới đến trường, tối còn phải giúp bố mẹ làm việc, vậy mà cuối cùng bạn ấy đỗ Đại học Quốc gia Hà Nội. Công sức bạn ấy bỏ ra quả thật nhiều hơn người khác rất nhiều. Vì vậy em nghĩ xã hội nên giúp đỡ các bạn ấy nhiều hơn, như cấp học bổng và các khoá học trực tuyến miễn phí; như vậy con đường của các bạn sẽ không còn quá gian nan.",
   "note": "Kể một ví dụ thật (hoặc hợp lý) làm câu trả lời sinh động. 高考状元 = thủ khoa kỳ thi đại học; 吃苦头 = chịu khổ."
  }
 ]
};

var listenExamData = {
 "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Sách 顶石 không có file nghe nên máy đọc thay: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 2 (学区房)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "听说你把老房子卖了，买了套学区房？"
    },
    {
     "sp": "男",
     "zh": "是啊，面积小了一半，可孩子上学方便了，我觉得值。"
    }
   ],
   "q": "男的为什么买学区房？",
   "qvn": "Vì sao người đàn ông mua nhà khu trường điểm?",
   "opts": [
    "房子面积更大",
    "为了孩子上学",
    "房价比较便宜",
    "离公司更近"
   ],
   "ans": 1,
   "why": "孩子上学方便了 — vì con đi học. Diện tích ngược lại nhỏ đi một nửa.",
   "words": [
    "学区房"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "都说名校的老师一定比普通学校好，你觉得呢？"
    },
    {
     "sp": "女",
     "zh": "其实不尽然，我们学校老师是轮换的，水平相差无几。"
    }
   ],
   "q": "女的是什么看法？",
   "qvn": "Người phụ nữ có quan điểm gì?",
   "opts": [
    "名校老师一定更好",
    "普通学校老师更好",
    "两种学校老师水平差不多",
    "老师不需要轮换"
   ],
   "ans": 2,
   "why": "不尽然 + 相差无几 → trình độ giáo viên xêm xêm nhau.",
   "words": [
    "不尽然",
    "轮换",
    "相差无几"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "这个小区的房子怎么这么贵？"
    },
    {
     "sp": "男",
     "zh": "旁边那所大学享有盛誉，好几家大公司都在周边设立了分支机构。"
    }
   ],
   "q": "这个小区房子贵的原因是什么？",
   "qvn": "Vì sao nhà ở khu này đắt?",
   "opts": [
    "小区很新",
    "附近有名校和大公司",
    "交通特别方便",
    "小区环境很好"
   ],
   "ans": 1,
   "why": "享有盛誉的大学 + 大公司设立分支机构 → giống đoạn cuối bài khoá.",
   "words": [
    "享有",
    "盛誉",
    "周边",
    "分支"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "你儿子上的那所学校是寄宿制的吗？"
    },
    {
     "sp": "女",
     "zh": "对，周一到周五住在学校，周末才回家。"
    }
   ],
   "q": "女的儿子平时住在哪儿？",
   "qvn": "Con trai người phụ nữ ngày thường ở đâu?",
   "opts": [
    "家里",
    "亲戚家",
    "学校宿舍",
    "租的房子"
   ],
   "ans": 2,
   "why": "寄宿制: thứ Hai đến thứ Sáu ở trường, cuối tuần mới về.",
   "words": [
    "寄宿"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "政府要求学生就近入学，还不再区分户籍。"
    },
    {
     "sp": "男",
     "zh": "如此一来，租房的家庭也能享受好学校了，学区房应该会降温吧。"
    }
   ],
   "q": "男的认为新政策会带来什么结果？",
   "qvn": "Người đàn ông cho rằng chính sách mới sẽ dẫn đến kết quả gì?",
   "opts": [
    "学区房价格会上涨",
    "学区房会降温",
    "租房会更难",
    "学生要去更远的学校"
   ],
   "ans": 1,
   "why": "如此一来 dẫn kết quả: 学区房应该会降温.",
   "words": [
    "区分",
    "户籍",
    "如此一来"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "小王家为了买学区房，几乎砸锅卖铁了。"
    },
    {
     "sp": "女",
     "zh": "值得吗？孩子能不能成才，关键还在于自己努力啊。"
    }
   ],
   "q": "女的是什么态度？",
   "qvn": "Người phụ nữ có thái độ gì?",
   "opts": [
    "很支持",
    "很羡慕",
    "不太赞成",
    "无所谓"
   ],
   "ans": 2,
   "why": "值得吗？ là câu hỏi nghi ngờ; 关键在于自己努力 → không mấy tán thành.",
   "words": [
    "砸锅卖铁",
    "在于"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói.",
 "items": [
  {
   "scene": "Đồng nghiệp hỏi em có nên vay ngân hàng để mua nhà khu trường điểm không.",
   "a": {
    "sp": "Đồng nghiệp",
    "zh": "我想贷款买一套学区房，你觉得值不值？",
    "vn": "Tôi định vay ngân hàng mua một căn nhà khu trường điểm, anh thấy có đáng không?"
   },
   "need": [
    "Dùng 不妨",
    "Đưa một lời khuyên cụ thể"
   ],
   "sample": "买房是大事，你不妨先算算每个月要还多少钱，再做决定。",
   "sampleVn": "Mua nhà là chuyện lớn, anh cứ thử tính xem mỗi tháng phải trả bao nhiêu rồi hãy quyết.",
   "tip": "不妨 + 先 + V: gợi ý lịch sự, không áp đặt.",
   "samplePy": "Mǎi fáng shì dàshì, nǐ bùfáng xiān suànsuan měi ge yuè yào hái duōshao qián, zài zuò juédìng."
  },
  {
   "scene": "Bạn khẳng định: học trường danh tiếng thì chắc chắn thành công.",
   "a": {
    "sp": "Bạn",
    "zh": "只要上了名校，以后肯定能成功。",
    "vn": "Cứ vào được trường danh tiếng là sau này chắc chắn thành công."
   },
   "need": [
    "Dùng 不尽然 hoặc 何以见得",
    "Đưa lý do / phản ví dụ"
   ],
   "sample": "这也不尽然吧，很多成功的人并没有上过名校，关键在于自己努不努力。",
   "sampleVn": "Cũng không hẳn đâu, nhiều người thành công đâu có học trường danh tiếng, quan trọng là mình có cố gắng hay không.",
   "tip": "不尽然 phản bác nhẹ, rồi đưa phản ví dụ; ôn 并非 / 在于.",
   "samplePy": "Zhè yě bú jìnrán ba, hěn duō chénggōng de rén bìng méiyǒu shàng guò míngxiào, guānjiàn zàiyú zìjǐ nǔ bu nǔlì."
  },
  {
   "scene": "Bố mẹ em định bán nhà ở quê để mua nhà khu trường điểm cho em trai.",
   "a": {
    "sp": "Mẹ",
    "zh": "为了你弟弟上好学校，我们打算把老家的房子卖了。",
    "vn": "Để em con vào được trường tốt, bố mẹ định bán căn nhà ở quê."
   },
   "need": [
    "Dùng 话又说回来 hoặc 砸锅卖铁",
    "Bày tỏ ý kiến nhẹ nhàng với bố mẹ"
   ],
   "sample": "我知道你们是为了弟弟好，可话又说回来，砸锅卖铁买学区房压力太大了，我们再好好商量商量吧。",
   "sampleVn": "Con biết bố mẹ muốn tốt cho em, nhưng nói đi cũng phải nói lại, bán hết gia tài để mua nhà khu trường điểm thì áp lực quá lớn, mình bàn bạc thêm đã nhé.",
   "tip": "Nói với bố mẹ: thừa nhận ý tốt trước, rồi mới 话又说回来.",
   "samplePy": "Wǒ zhīdao nǐmen shì wèile dìdi hǎo, kě huà yòu shuō huilai, záguō-màitiě mǎi xuéqūfáng yālì tài dà le, wǒmen zài hǎohāo shāngliang shāngliang ba."
  },
  {
   "scene": "Một bạn người Trung Quốc hỏi em ở Việt Nam có nhà khu trường điểm không.",
   "a": {
    "sp": "Bạn Trung Quốc",
    "zh": "你们越南也有学区房吗？",
    "vn": "Ở Việt Nam các cậu cũng có nhà khu trường điểm à?"
   },
   "need": [
    "Dùng 区别在于 hoặc 相差无几",
    "So sánh với Trung Quốc"
   ],
   "sample": "也有，不过跟中国的区别在于，越南没那么严格，很多家长会想办法让孩子跨区上学。",
   "sampleVn": "Cũng có, nhưng khác Trung Quốc ở chỗ Việt Nam không chặt chẽ bằng, nhiều phụ huynh tìm cách cho con học trái tuyến.",
   "tip": "区别在于 + mệnh đề — câu so sánh ngắn gọn.",
   "samplePy": "Yě yǒu, búguò gēn Zhōngguó de qūbié zàiyú, Yuènán méi nàme yángé, hěn duō jiāzhǎng huì xiǎng bànfǎ ràng háizi kuà qū shàngxué."
  },
  {
   "scene": "Bạn cùng phòng hỏi vì sao em chọn ở ký túc xá chứ không thuê nhà.",
   "a": {
    "sp": "Bạn cùng phòng",
    "zh": "你为什么不在外面租房，非要住宿舍？",
    "vn": "Sao cậu không thuê nhà bên ngoài mà cứ phải ở ký túc xá?"
   },
   "need": [
    "Dùng 一则……二则……",
    "Nêu hai lý do"
   ],
   "sample": "一则宿舍离教室近，二则房租比外面便宜多了，我觉得挺划算的。",
   "sampleVn": "Một là ký túc xá gần lớp học, hai là tiền phòng rẻ hơn bên ngoài nhiều, tớ thấy khá hời.",
   "tip": "一则……二则…… liệt kê lý do gọn gàng.",
   "samplePy": "Yìzé sùshè lí jiàoshì jìn, èrzé fángzū bǐ wàimian piányi duō le, wǒ juéde tǐng huá suàn de."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài khoá này là văn chuyển thể từ video nói, nên trộn cả khẩu ngữ (买买买, 话又说回来, 那……呢) và văn viết (何以见得, 乃至, 如此一来, 有何). Học cách chọn từ theo hoàn cảnh nhé.",
 "items": [
  {
   "scene": "Em viết bài báo cáo khoa học về giáo dục.",
   "a": "中国和外国的学区房有何差别？",
   "b": "中国和外国的学区房有啥不一样？",
   "better": "a",
   "why": "Báo cáo khoa học dùng 有何差别 (văn viết). 啥 là khẩu ngữ phương Bắc, rất thân mật."
  },
  {
   "scene": "Em nhắn tin than với bạn thân về giá nhà.",
   "a": "房价越来越贵，真受不了！",
   "b": "房价越发高涨，令人难以承受。",
   "better": "a",
   "why": "Tin nhắn với bạn dùng khẩu ngữ 越来越, 受不了. Câu b giống văn xã luận."
  },
  {
   "scene": "Em là MC giới thiệu chương trình thảo luận trên truyền hình.",
   "a": "今天我们不妨来看看学区房的来历。",
   "b": "今天咱们随便聊聊学区房是咋来的。",
   "better": "a",
   "why": "MC truyền hình cần lịch sự, trang trọng vừa phải: 不妨来看看, 来历. 咱们随便聊聊, 咋 quá suồng sã."
  },
  {
   "scene": "Em kể với mẹ chuyện bạn cùng lớp chuyển nhà.",
   "a": "小明家把房子卖了，搬到学校旁边去了。",
   "b": "小明一家出售现有住房，迁至学校周边。",
   "better": "a",
   "why": "Kể chuyện với mẹ dùng khẩu ngữ: 卖了, 搬到……旁边. 出售, 迁至, 周边 là văn viết, nghe như thông báo."
  },
  {
   "scene": "Em viết đoạn kết bài văn nghị luận so sánh.",
   "a": "综上所述，两国教育制度同中有异，各有所长。",
   "b": "反正说来说去，两个国家的教育差不多，也有点儿不一样。",
   "better": "a",
   "why": "Kết bài văn nghị luận dùng 综上所述 (khung câu 总结 của 写作二). Câu b là lời nói, lỏng lẻo."
  },
  {
   "scene": "Em nói chuyện với bạn khi uống trà sữa.",
   "a": "众所周知，学区房的价格水涨船高。",
   "b": "你也知道，学区房的价钱是越涨越高。",
   "better": "b",
   "why": "Nói chuyện với bạn dùng 你也知道, 越涨越高 tự nhiên hơn. 众所周知 và thành ngữ hợp với bài viết, bài phát biểu."
  }
 ]
};

var retellData = {
 "intro": "Kể lại nội dung bài khoá bằng lời của em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý, bấm ghi âm rồi nói liền một mạch khoảng 2–3 phút, dùng các từ gợi ý.",
 "outline": [
  {
   "step": "学区房为什么成了人们的热门话题？",
   "cue": "开学季 · 茶余饭后的谈资 · 新闻层出不穷 · “老破小”卖高价",
   "words": [
    "学区",
    "情结",
    "谈资",
    "茶余饭后",
    "层出不穷"
   ]
  },
  {
   "step": "学区房是不是中国特色？它是怎么来的？",
   "cue": "其实不尽然 · 发源于英美 · 教育集团和房地产机构联手 · 普通住宅用地 → 教育圣地",
   "words": [
    "不尽然",
    "发源",
    "联手",
    "房地产",
    "净值",
    "入住",
    "原本",
    "圣地"
   ]
  },
  {
   "step": "中国的学区房是怎么形成的？",
   "cue": "重点学校历史长 · 师资力量雄厚 · 好学区带动高房价 · 赢在起跑线上 · 水涨船高",
   "words": [
    "乃至",
    "师资",
    "雄厚",
    "周边",
    "越发",
    "吃香",
    "不妨",
    "来历",
    "起跑线",
    "所属",
    "水涨船高"
   ]
  },
  {
   "step": "外国区分好学区和坏学区靠什么？",
   "cue": "地理位置不同 · 教师轮换，相差无几 · 核心在于生源 · 富人多 → 生源好 → 自然而然成了好学校 · 没有户口户籍，租房就能就读",
   "words": [
    "公立",
    "地理",
    "地处",
    "轮换",
    "相差无几",
    "区分",
    "生源",
    "深信",
    "自然而然",
    "户口",
    "户籍",
    "就读",
    "砸锅卖铁"
   ]
  },
  {
   "step": "第二个区别是什么？",
   "cue": "优质资源集中在私立学校 · 脱胎于贵族学校 · 有宿舍，寄宿制度 · 富人只要负担学费",
   "words": [
    "私立",
    "脱胎",
    "贵族",
    "寄宿"
   ]
  },
  {
   "step": "国外真正的学区房在哪里？为什么？",
   "cue": "指的是大学 · 一则学生多、宿舍少，要租房 · 二则企业设立分支机构 · 如此一来，精英群体多，房价相应上涨",
   "words": [
    "享有",
    "盛誉",
    "分支",
    "精英",
    "相应"
   ]
  }
 ],
 "checklist": [
  "Kể đủ 6 phần theo đúng thứ tự lập luận của bài chưa?",
  "Đã nói rõ hai chiều nhân quả: Trung Quốc “trường tốt → giá nhà cao”, nước ngoài “giá nhà cao → trường tốt” chưa?",
  "Có dùng được 不尽然, 何以见得 / 不妨, 话又说回来, 区别在于, 一则……二则……, 如此一来 không?",
  "Có dùng ít nhất 3 thành ngữ (茶余饭后, 层出不穷, 水涨船高, 相差无几, 自然而然, 砸锅卖铁…) không?",
  "Có kể bằng LỜI MÌNH, nói liền mạch, không đọc thuộc lòng không?"
 ]
};

// ══════════════════════════════════════════
// SGK · 趁热打铁 (tr. PDF 23–24) — sách KHÔNG có đáp án: đáp án tự giải, cô giáo duyệt
// ══════════════════════════════════════════
var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 一）",
  "vn": "Dùng các từ cho sẵn điền vào chỗ trống. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo đã duyệt lại.",
  "tu": [
   "层出不穷",
   "水涨船高",
   "茶余饭后",
   "雄厚",
   "发源于",
   "相差无几"
  ],
  "cau": [
   {
    "s": "长江＿＿青藏高原，一路向东，最终流入东海。",
    "dap": [
     "发源于"
    ],
    "giai": "Sông bắt nguồn từ đâu → 发源于 + nơi chốn."
   },
   {
    "s": "最新调查显示，新政府支持率与上一届＿＿。",
    "dap": [
     "相差无几"
    ],
    "giai": "A 与 B + 相差无几: hai tỉ lệ chênh nhau không đáng kể."
   },
   {
    "s": "眼下的电视节目新创意＿＿，这样才有看头。",
    "dap": [
     "层出不穷"
    ],
    "giai": "Chủ ngữ 新创意 (số nhiều) + 层出不穷: liên tục xuất hiện."
   },
   {
    "s": "中国乒乓球队凭借其＿＿的整体实力，取得了优异的成绩。",
    "dap": [
     "雄厚"
    ],
    "giai": "雄厚的实力 — 词语搭配 của sách (实力雄厚)."
   },
   {
    "s": "人们经常把演员们的八卦，当作＿＿的谈资。",
    "dap": [
     "茶余饭后"
    ],
    "giai": "Cụm cố định 茶余饭后的谈资."
   },
   {
    "s": "由于一线城市房价飙升，周边二线城市的商品房价格也跟着＿＿。",
    "dap": [
     "水涨船高"
    ],
    "giai": "Giá nhà xung quanh tăng THEO giá nhà thành phố lớn → 跟着水涨船高."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "单项选择（趁热打铁 二）",
  "vn": "Chọn một đáp án đúng. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "cau": [
   {
    "s": "小敏的病已经完全康复了，人也稍稍胖了一点，与生病以前（　）。",
    "opts": [
     "相差无几",
     "天差地别",
     "一模一样",
     "天壤之别"
    ],
    "ans": 0,
    "giai": "Đã khỏi hẳn và chỉ “hơi” béo lên một chút → gần như không khác trước: 相差无几. 一模一样 (giống hệt) quá tuyệt đối vì vẫn có thay đổi nhỏ; 天差地别 / 天壤之别 = khác một trời một vực, ngược nghĩa."
   },
   {
    "s": "导师对学生的批评是严厉了些，但（　），他的论文中确实有许多错误，批评也是为了帮助他进步。",
    "opts": [
     "说来话长",
     "二话不说",
     "话又说回来",
     "换句话说"
    ],
    "ans": 2,
    "giai": "Trước 但 nói thầy hơi nghiêm khắc, sau đó xét từ mặt ngược lại (bài có nhiều lỗi thật) → 话又说回来. 说来话长 = chuyện dài lắm; 二话不说 = không nói hai lời; 换句话说 = nói cách khác (diễn đạt lại cùng ý)."
   },
   {
    "s": "中亚地区是古文明（　）地之一，对世界文明发展影响巨大。",
    "opts": [
     "源头",
     "发源",
     "源于",
     "来源"
    ],
    "ans": 1,
    "giai": "Ghép thành từ 发源地 (cái nôi, nơi phát nguyên). 源头 = đầu nguồn (danh từ, không ghép với 地); 源于 = bắt nguồn từ (cần tân ngữ); 来源 = nguồn (thông tin, thu nhập)."
   },
   {
    "s": "他最近没有时间，你（　）派别人去出差。",
    "opts": [
     "何",
     "何必",
     "不妨",
     "未免"
    ],
    "ans": 2,
    "giai": "Gợi ý nên thử làm việc khác → 不妨 + V. 何 là đại từ nghi vấn; 何必 = cần gì phải (khuyên đừng làm, thường có 呢); 未免 = khó tránh hơi… (chê nhẹ)."
   }
  ]
 },
 {
  "kieu": "gx",
  "de": "用所给的词语和句型回答问题（趁热打铁 三）",
  "vn": "Dùng từ ngữ và mẫu câu cho sẵn trả lời câu hỏi (dựa vào nội dung bài khoá). Sách không in đáp án — dưới đây là câu trả lời mẫu, em diễn đạt khác vẫn được nếu dùng đúng cấu trúc và đúng nội dung.",
  "cau": [
   {
    "s": "中国的学区房是怎么涨价的？",
    "tu": "……如此一来",
    "dap": "中国的重点学校大多历史悠久，师资力量雄厚，很多家长都想让孩子赢在起跑线上，于是不停地在所属学区买房，如此一来，学校周边的房价便水涨船高了。",
    "giai": "Nội dung đoạn 3 bài khoá: trường tốt có trước → phụ huynh mua nhà → giá nhà tăng. 如此一来 đứng ở vế kết quả."
   },
   {
    "s": "中国和外国的学区房有何区别？",
    "tu": "区别在于……",
    "dap": "区别在于中国的学区房是好学区带动了高房价，而外国的学区房是高房价带动了好学区。",
    "giai": "Ý chính đoạn 2–3: chiều nhân quả ngược nhau. 区别在于 + mệnh đề, vế sau dùng 而 đối lập."
   },
   {
    "s": "为何国外的学区指的是大学？",
    "tu": "一则……二则……",
    "dap": "一则名牌大学会吸引很多优秀学生，可是学校宿舍不够，很多学生要在周边租房子；二则这些享有盛誉的大学会吸引企业去周边设立分支机构，工作机会多了，房价也就相应上涨了。",
    "giai": "Đoạn cuối bài khoá nêu đúng hai lý do, liệt kê bằng 一则……二则……."
   },
   {
    "s": "你能解释一下私立学校的历史吗？",
    "tu": "脱胎于……",
    "dap": "国外的私立学校是脱胎于贵族学校的，原本只招收贵族和富人的孩子，很多私立学校都有宿舍，实行寄宿制度。",
    "giai": "Đoạn 5 bài khoá: 私立学校脱胎于贵族学校, có ký túc xá. 脱胎于 + nguồn gốc."
   },
   {
    "s": "好学区和学生成绩之间有必然联系吗？",
    "tu": "不尽然",
    "dap": "不尽然。好学区一般师资好、生源好，能给孩子提供更好的学习环境，但成绩好不好，关键还在于孩子自己是否努力，以及家庭教育怎么样。",
    "giai": "Câu hỏi mở, cần nêu quan điểm: 不尽然 phản bác nhẹ ý “học khu tốt = điểm tốt”, rồi giải thích lý do (ôn 在于)."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 四）",
  "vn": "Dùng các từ cho sẵn điền vào đoạn văn. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "tu": [
   "就读",
   "越发",
   "区分",
   "如此一来",
   "周边",
   "享有",
   "所属"
  ],
  "cau": [
   {
    "s": "面对＿＿严峻的学区房问题，部分地区政府及时出手，将对学区房进行大调整。首先是学生改为就近入学，在以往，有的小区距离学校仅有一路之隔，但因为不在＿＿学区而不能入学，新政策实行后，将以学校为单位，＿＿多个小区的学生，都可以在此读书，＿＿，学生就无须到更远的学校读书。二是尝试不再＿＿户籍，租房与买房居民＿＿同等的权利，租房人子女也可以＿＿于区域内的公立学校，享受高质量的教育资源。",
    "dap": [
     "越发",
     "所属",
     "周边",
     "如此一来",
     "区分",
     "享有",
     "就读"
    ],
    "giai": "① 越发严峻: phó từ + tính từ (vấn đề ngày càng nghiêm trọng). ② 所属学区: khu tuyển sinh mà mình thuộc về. ③ 周边多个小区: các khu dân cư xung quanh trường. ④ 如此一来: dẫn kết quả của chính sách mới. ⑤ 区分户籍: phân biệt hộ tịch (tân ngữ của 区分). ⑥ 享有同等的权利: 享有 + quyền lợi. ⑦ 就读于 + trường: theo học tại."
   }
  ]
 }
];

