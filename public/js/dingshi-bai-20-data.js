// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 20: 天下没有永远免费的午餐 (Trên đời không có bữa trưa nào miễn phí mãi mãi)
// 第7单元 经济篇 · 课文二 · Nguồn: 顶石中文 高级汉语综合教程 (tr. PDF 287–298; 学以致用 tr. 312–322: 讨论二, 对簿公堂 案例二, 辩论（二）, 写作（二）)
// 51 từ mới (* = từ mở rộng) · 6 điểm 重点句型与词汇 + 9 成语／惯用语 · 4 phần 趁热打铁
// Ôn xoáy ốc: ví dụ và bài tập lồng ngữ pháp 顶石 Bài 1–19 (按说, 偏偏, 不妨, 越发, 可谓, 得益于, 说到底, 说白了, 简单一句话, 终究, 被誉为, 殊不知, 看似, 即便, 起初, 乍一看, 必将, 自A自B…)
// SINH bằng script từ bản soạn — sách không có đáp án: mọi đáp án là đáp án tự giải
// ══════════════════════════════════════════

var vocabData = [
 {
  "n": 1,
  "zh": "时段",
  "py": "shíduàn",
  "pos": "Danh từ",
  "vn": "khung giờ, khoảng thời gian",
  "hv": "thời đoạn",
  "em": "⏱️",
  "lesson": 1,
  "explain": [
   "Một khoảng thời gian nhất định (指某一段时间), thường là khoảng có mốc đầu – mốc cuối rõ ràng: 免费时段 (khung giờ miễn phí), 高峰时段 (giờ cao điểm), 黄金时段 (giờ vàng). Trong bài: 十二小时免费时段之外 — ngoài khung 12 tiếng miễn phí thì bắt đầu tính tiền.",
   "Hán Việt “thời đoạn” nhưng tiếng Việt hầu như không dùng; nên dịch “khung giờ”, “khoảng thời gian”. Phân biệt: 时段 là một quãng (từ … đến …); 时限 là hạn chót phải xong (xem từ 5); 时间 là từ chung nhất."
  ],
  "usage": "Hay gặp: 免费时段, 高峰时段, 黄金时段, 夜间时段, 在……时段内.",
  "collo": [
   "免费时段",
   "高峰时段",
   "黄金时段",
   "夜间时段"
  ],
  "ex_zh": "丰巢收取超时费，十二小时免费时段之外，每小时收取0.5元，封顶3元。",
  "ex_py": "Fēngcháo shōuqǔ chāoshífèi, shí'èr xiǎoshí miǎnfèi shíduàn zhīwài, měi xiǎoshí shōuqǔ 0.5 yuán, fēngdǐng 3 yuán.",
  "ex_vn": "Phong Sào thu phí quá giờ: ngoài khung 12 tiếng miễn phí, mỗi giờ thu 0,5 tệ, tối đa 3 tệ.",
  "exList": [
   {
    "zh": "丰巢收取超时费，十二小时免费时段之外，每小时收取0.5元，封顶3元。",
    "vn": "Phong Sào thu phí quá giờ: ngoài khung 12 tiếng miễn phí, mỗi giờ thu 0,5 tệ, tối đa 3 tệ.",
    "py": "Fēngcháo shōuqǔ chāoshífèi, shí'èr xiǎoshí miǎnfèi shíduàn zhīwài, měi xiǎoshí shōuqǔ 0.5 yuán, fēngdǐng 3 yuán."
   },
   {
    "zh": "电视台把这部新剧安排在晚上八点的黄金时段播出。",
    "vn": "Đài truyền hình xếp bộ phim mới này phát vào giờ vàng tám giờ tối.",
    "py": "Diànshìtái bǎ zhè bù xīn jù ānpái zài wǎnshang bā diǎn de huángjīn shíduàn bōchū."
   },
   {
    "zh": "为了避开高峰时段，他每天早上六点半就出门了。",
    "vn": "Để tránh giờ cao điểm, sáng nào anh ấy cũng ra khỏi nhà từ sáu rưỡi.",
    "py": "Wèile bìkāi gāofēng shíduàn, tā měitiān zǎoshang liù diǎn bàn jiù chūmén le."
   }
  ],
  "colloFull": [
   {
    "zh": "免费时段",
    "vn": "khung giờ miễn phí",
    "py": "Miǎnfèi shíduàn"
   },
   {
    "zh": "高峰时段",
    "vn": "giờ cao điểm",
    "py": "Gāofēng shíduàn"
   },
   {
    "zh": "黄金时段",
    "vn": "giờ vàng (phát sóng)",
    "py": "Huángjīn shíduàn"
   },
   {
    "zh": "夜间时段",
    "vn": "khung giờ ban đêm",
    "py": "Yèjiān shíduàn"
   },
   {
    "zh": "错开时段",
    "vn": "tránh khung giờ, lệch giờ",
    "py": "Cuòkāi shíduàn"
   }
  ],
  "patterns": [
   {
    "s": "在……时段（内）+ V",
    "m": "trong khung giờ …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đi siêu thị vào khung giờ ban đêm thì đồ tươi thường được giảm giá; có điều chưa chắc lúc nào cũng mua được thứ mình cần.",
    "answer": "晚上这个时段去超市，生鲜往往会打折；话又说回来，也不一定总能买到自己想要的东西。",
    "note": "Ôn 话又说回来 (顶石 Bài 2).",
    "pair": "话又说回来",
    "answerPy": "Wǎnshang zhège shíduàn qù chāoshì, shēngxiān wǎngwǎng huì dǎzhé; huà yòu shuō huílai, yě bù yídìng zǒng néng mǎidào zìjǐ xiǎng yào de dōngxi."
   },
   {
    "promptLang": "vi",
    "prompt": "Khung giờ này đường tắc quá, chi bằng em đi tàu điện ngầm thử xem.",
    "answer": "这个时段路上太堵了，你不妨坐地铁试试。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨",
    "answerPy": "Zhège shíduàn lùshang tài dǔ le, nǐ bùfáng zuò dìtiě shìshi."
   }
  ]
 },
 {
  "n": 2,
  "zh": "封顶",
  "py": "fēngdǐng",
  "pos": "Động từ",
  "vn": "đặt mức trần, tối đa (không vượt quá)",
  "hv": "phong đính",
  "em": "🔝",
  "lesson": 1,
  "explain": [
   "Quy định mức cao nhất của một thứ gì đó (规定某一事物的最高限度): giá, phí, lương, tiền phạt… đến đó là dừng, không tăng nữa. Trong bài: 每小时收取0.5元，封顶3元 — mỗi giờ 5 hào, tối đa 3 tệ.",
   "Cấu trúc hay gặp: 数字 + 封顶 (3元封顶 / 封顶3元), 上不封顶 (không giới hạn trên — thưởng, hoa hồng). Nghĩa gốc trong xây dựng: 大楼封顶 = cất nóc, xong phần mái. Tiếng Việt thường dịch “tối đa”, “mức trần”."
  ],
  "usage": "Hay gặp: 封顶 + số tiền, ……元封顶, 上不封顶, 大楼封顶 (cất nóc).",
  "collo": [
   "3元封顶",
   "上不封顶",
   "收费封顶",
   "大楼封顶"
  ],
  "ex_zh": "丰巢收取超时费，十二小时免费时段之外，每小时收取0.5元，封顶3元。",
  "ex_py": "Fēngcháo shōuqǔ chāoshífèi, shí'èr xiǎoshí miǎnfèi shíduàn zhīwài, měi xiǎoshí shōuqǔ 0.5 yuán, fēngdǐng 3 yuán.",
  "ex_vn": "Phong Sào thu phí quá giờ: ngoài khung 12 tiếng miễn phí, mỗi giờ thu 0,5 tệ, tối đa 3 tệ.",
  "exList": [
   {
    "zh": "丰巢收取超时费，十二小时免费时段之外，每小时收取0.5元，封顶3元。",
    "vn": "Phong Sào thu phí quá giờ: ngoài khung 12 tiếng miễn phí, mỗi giờ thu 0,5 tệ, tối đa 3 tệ.",
    "py": "Fēngcháo shōuqǔ chāoshífèi, shí'èr xiǎoshí miǎnfèi shíduàn zhīwài, měi xiǎoshí shōuqǔ 0.5 yuán, fēngdǐng 3 yuán."
   },
   {
    "zh": "这家停车场每小时五块钱，全天四十块封顶。",
    "vn": "Bãi đỗ xe này năm tệ một giờ, cả ngày tối đa bốn mươi tệ.",
    "py": "Zhè jiā tíngchēchǎng měi xiǎoshí wǔ kuài qián, quán tiān sìshí kuài fēngdǐng."
   },
   {
    "zh": "销售员的奖金上不封顶，卖得越多，拿得越多。",
    "vn": "Tiền thưởng của nhân viên bán hàng không có mức trần, bán càng nhiều nhận càng nhiều.",
    "py": "Xiāoshòuyuán de jiǎngjīn shàng bù fēngdǐng, mài de yuè duō, ná de yuè duō."
   }
  ],
  "colloFull": [
   {
    "zh": "3元封顶",
    "vn": "tối đa 3 tệ",
    "py": "3 yuán fēngdǐng"
   },
   {
    "zh": "上不封顶",
    "vn": "không giới hạn trên",
    "py": "Shàng bù fēngdǐng"
   },
   {
    "zh": "收费封顶",
    "vn": "phí có mức trần",
    "py": "Shōufèi fēngdǐng"
   },
   {
    "zh": "大楼封顶",
    "vn": "toà nhà cất nóc",
    "py": "Dàlóu fēngdǐng"
   },
   {
    "zh": "设定封顶价",
    "vn": "đặt giá trần",
    "py": "Shèdìng fēngdǐng jià"
   }
  ],
  "patterns": [
   {
    "s": "……元封顶 / 封顶……元",
    "m": "tối đa … tệ"
   },
   {
    "s": "上不封顶",
    "m": "không giới hạn trên"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Phí trả chậm tối đa là năm mươi tệ; huống hồ lần đầu quá hạn còn có thể xin miễn.",
    "answer": "逾期费五十元封顶，何况第一次逾期还可以申请免除。",
    "note": "Ôn 何况 (顶石 Bài 12).",
    "pair": "何况",
    "answerPy": "Yúqī fèi wǔshí yuán fēngdǐng, hékuàng dì yī cì yúqī hái kěyǐ shēnqǐng miǎnchú."
   },
   {
    "promptLang": "vi",
    "prompt": "Tòa nhà mới cất nóc có mấy tháng, giá nhà xung quanh đã tăng theo.",
    "answer": "新大楼封顶才短短几个月，周围的房价就跟着涨了。",
    "note": "Ôn 短短 (顶石 Bài 11).",
    "pair": "短短",
    "answerPy": "Xīn dàlóu fēngdǐng cái duǎnduǎn jǐ ge yuè, zhōuwéi de fángjià jiù gēnzhe zhǎng le."
   }
  ]
 },
 {
  "n": 3,
  "zh": "妥协",
  "py": "tuǒxié",
  "pos": "Động từ",
  "vn": "thoả hiệp, nhượng bộ",
  "hv": "thoả hiệp",
  "em": "🤝",
  "lesson": 1,
  "explain": [
   "Nhượng bộ để tránh xung đột hay tranh cãi (为了避免冲突或争执而让步). Trong bài: 最终以企业妥协、放宽免费时限告终 — cuối cùng kết thúc bằng việc doanh nghiệp nhượng bộ, nới rộng khung miễn phí.",
   "Hán Việt “thoả hiệp” — trùng nghĩa, nhưng tiếng Việt “thoả hiệp” hay mang sắc thái xấu (thoả hiệp với cái sai); 妥协 trung tính hơn, nhiều khi là cách giải quyết khôn ngoan. Hay đi với 向 / 对 + 某人 + 妥协, 作出妥协, 绝不妥协."
  ],
  "usage": "Hay gặp: 向……妥协, 作出妥协, 互相妥协, 绝不妥协, 以……妥协告终.",
  "collo": [
   "向现实妥协",
   "作出妥协",
   "互相妥协",
   "绝不妥协"
  ],
  "ex_zh": "这一变动瞬间引发了网民们的热议，最终以企业妥协、放宽免费时限告终。",
  "ex_py": "Zhè yí biàndòng shùnjiān yǐnfā le wǎngmín men de rèyì, zuìzhōng yǐ qǐyè tuǒxié, fàngkuān miǎnfèi shíxiàn gàozhōng.",
  "ex_vn": "Thay đổi này lập tức gây bàn tán sôi nổi trong cư dân mạng, cuối cùng kết thúc bằng việc doanh nghiệp nhượng bộ, nới rộng thời hạn miễn phí.",
  "exList": [
   {
    "zh": "这一变动瞬间引发了网民们的热议，最终以企业妥协、放宽免费时限告终。",
    "vn": "Thay đổi này lập tức gây bàn tán sôi nổi trong cư dân mạng, cuối cùng kết thúc bằng việc doanh nghiệp nhượng bộ, nới rộng thời hạn miễn phí.",
    "py": "Zhè yí biàndòng shùnjiān yǐnfā le wǎngmín men de rèyì, zuìzhōng yǐ qǐyè tuǒxié, fàngkuān miǎnfèi shíxiàn gàozhōng."
   },
   {
    "zh": "谈了三个月，双方终于各让一步，互相妥协了。",
    "vn": "Đàm phán ba tháng, cuối cùng hai bên mỗi bên lùi một bước, nhượng bộ lẫn nhau.",
    "py": "Tán le sān ge yuè, shuāngfāng zhōngyú gè ràng yí bù, hùxiāng tuǒxié le."
   },
   {
    "zh": "在原则问题上，我们绝不能向对方妥协。",
    "vn": "Trong vấn đề nguyên tắc, chúng ta tuyệt đối không thể thoả hiệp với đối phương.",
    "py": "Zài yuánzé wèntí shàng, wǒmen jué bù néng xiàng duìfāng tuǒxié."
   }
  ],
  "colloFull": [
   {
    "zh": "向现实妥协",
    "vn": "thoả hiệp với hiện thực",
    "py": "Xiàng xiànshí tuǒxié"
   },
   {
    "zh": "作出妥协",
    "vn": "đưa ra nhượng bộ",
    "py": "Zuòchū tuǒxié"
   },
   {
    "zh": "互相妥协",
    "vn": "nhượng bộ lẫn nhau",
    "py": "Hùxiāng tuǒxié"
   },
   {
    "zh": "绝不妥协",
    "vn": "quyết không thoả hiệp",
    "py": "Jué bù tuǒxié"
   },
   {
    "zh": "被迫妥协",
    "vn": "buộc phải nhượng bộ",
    "py": "Bèipò tuǒxié"
   }
  ],
  "patterns": [
   {
    "s": "向 / 对 + 人 + 妥协",
    "m": "nhượng bộ ai"
   },
   {
    "s": "以……妥协告终",
    "m": "kết thúc bằng sự nhượng bộ của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bố mẹ phản đối cậu ấy đi học nghệ thuật, nhưng cuối cùng chẳng phải vẫn nhượng bộ đó sao?",
    "answer": "父母反对他学艺术，可最后还不是妥协了？",
    "note": "Câu hỏi tu từ 还不是……吗/了 — nhấn mạnh kết quả.",
    "pair": "还不是",
    "answerPy": "Fùmǔ fǎnduì tā xué yìshù, kě zuìhòu hái bú shì tuǒxié le?"
   },
   {
    "promptLang": "vi",
    "prompt": "Thoả hiệp không có nghĩa là thua; nói trắng ra, là để giải quyết vấn đề.",
    "answer": "妥协并非认输，说白了，是为了解决问题。",
    "note": "Ôn 并非 (顶石 Bài 1) + 说白了 (顶石 Bài 6).",
    "pair": "说白了",
    "answerPy": "Tuǒxié bìngfēi rènshū, shuōbái le, shì wèile jiějué wèntí."
   }
  ]
 },
 {
  "n": 4,
  "zh": "放宽",
  "py": "fàngkuān",
  "pos": "Động từ",
  "vn": "nới lỏng, nới rộng (yêu cầu, tiêu chuẩn)",
  "hv": "phóng khoan",
  "em": "↔️",
  "lesson": 1,
  "explain": [
   "Làm cho yêu cầu, tiêu chuẩn… từ nghiêm chuyển sang rộng hơn (使要求、标准等由严变宽). Ví dụ sách: 放宽尺度 (nới thước đo), 入学年龄限制适当放宽 (giới hạn tuổi nhập học được nới ra một chút). Trong bài: 放宽免费时限 — kéo dài thời hạn miễn phí.",
   "Tân ngữ là thứ trừu tượng: 标准, 要求, 尺度, 管制, 条件, 限制, 政策 (theo 词语搭配 của sách). Trái nghĩa: 收紧 (siết lại), 从严. Đừng dùng cho vật cụ thể (×放宽马路 → 拓宽马路 mở rộng đường)."
  ],
  "usage": "Hay gặp: 放宽标准 / 要求 / 尺度 / 管制 / 条件 / 限制. (từ mở rộng *)",
  "collo": [
   "放宽标准",
   "放宽要求",
   "放宽尺度",
   "放宽管制"
  ],
  "ex_zh": "这一变动瞬间引发了网民们的热议，最终以企业妥协、放宽免费时限告终。",
  "ex_py": "Zhè yí biàndòng shùnjiān yǐnfā le wǎngmín men de rèyì, zuìzhōng yǐ qǐyè tuǒxié, fàngkuān miǎnfèi shíxiàn gàozhōng.",
  "ex_vn": "Thay đổi này lập tức gây bàn tán sôi nổi trong cư dân mạng, cuối cùng kết thúc bằng việc doanh nghiệp nhượng bộ, nới rộng thời hạn miễn phí.",
  "exList": [
   {
    "zh": "这一变动瞬间引发了网民们的热议，最终以企业妥协、放宽免费时限告终。",
    "vn": "Thay đổi này lập tức gây bàn tán sôi nổi trong cư dân mạng, cuối cùng kết thúc bằng việc doanh nghiệp nhượng bộ, nới rộng thời hạn miễn phí.",
    "py": "Zhè yí biàndòng shùnjiān yǐnfā le wǎngmín men de rèyì, zuìzhōng yǐ qǐyè tuǒxié, fàngkuān miǎnfèi shíxiàn gàozhōng."
   },
   {
    "zh": "招聘人才要严格掌握标准，不能任意放宽尺度。",
    "vn": "Tuyển người tài phải giữ tiêu chuẩn nghiêm ngặt, không được tuỳ tiện nới thước đo.",
    "py": "Zhāopìn réncái yào yángé zhǎngwò biāozhǔn, bù néng rènyì fàngkuān chǐdù."
   },
   {
    "zh": "外贸体制改革的方向是放宽管制，与国际贸易惯例接轨。",
    "vn": "Hướng cải cách thể chế ngoại thương là nới lỏng quản chế, bắt nhịp với thông lệ thương mại quốc tế.",
    "py": "Wàimào tǐzhì gǎigé de fāngxiàng shì fàngkuān guǎnzhì, yǔ guójì màoyì guànlì jiēguǐ."
   }
  ],
  "colloFull": [
   {
    "zh": "放宽标准",
    "vn": "nới tiêu chuẩn",
    "py": "Fàngkuān biāozhǔn"
   },
   {
    "zh": "放宽要求",
    "vn": "hạ bớt yêu cầu",
    "py": "Fàngkuān yāoqiú"
   },
   {
    "zh": "放宽尺度",
    "vn": "nới thước đo",
    "py": "Fàngkuān chǐdù"
   },
   {
    "zh": "放宽管制",
    "vn": "nới lỏng quản chế",
    "py": "Fàngkuān guǎnzhì"
   },
   {
    "zh": "放宽条件",
    "vn": "nới điều kiện",
    "py": "Fàngkuān tiáojiàn"
   }
  ],
  "patterns": [
   {
    "s": "放宽 + 标准 / 要求 / 限制 / 条件",
    "m": "nới lỏng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Năm nay thành phố nới điều kiện nhập hộ khẩu, kéo theo đó số người đến làm việc ngày càng nhiều.",
    "answer": "今年这座城市放宽了落户条件，进而吸引了越来越多的人来工作。",
    "note": "Ôn 进而 (顶石 Bài 13).",
    "pair": "进而",
    "answerPy": "Jīnnián zhè zuò chéngshì fàngkuān le luòhù tiáojiàn, jìn'ér xīyǐn le yuèláiyuè duō de rén lái gōngzuò."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhà trường nới yêu cầu không có nghĩa là học sinh có thể muốn làm gì thì làm.",
    "answer": "学校放宽要求并非意味着学生可以为所欲为。",
    "note": "Ôn 并非 (顶石 Bài 1) + 意味着 (顶石 Bài 3).",
    "pair": "意味着",
    "answerPy": "Xuéxiào fàngkuān yāoqiú bìngfēi yìwèizhe xuésheng kěyǐ wéisuǒyùwéi."
   }
  ]
 },
 {
  "n": 5,
  "zh": "时限",
  "py": "shíxiàn",
  "pos": "Danh từ",
  "vn": "thời hạn, hạn chót",
  "hv": "thời hạn",
  "em": "⏳",
  "lesson": 1,
  "explain": [
   "Kỳ hạn phải hoàn thành một việc (完成某项工作的期限). Trong bài: 放宽免费时限 — nới thời hạn được miễn phí (từ 12 giờ lên dài hơn).",
   "Hán Việt “thời hạn” — trùng khít, dễ nhớ. Phân biệt với 时段 (khung giờ, một quãng thời gian) và 期限 (kỳ hạn, dùng nhiều trong hợp đồng). Hay đi với 规定时限, 超过时限, 在……时限内完成."
  ],
  "usage": "Hay gặp: 规定时限, 超过时限, 放宽时限, 在时限内完成, 有时限. (từ mở rộng *)",
  "collo": [
   "规定时限",
   "超过时限",
   "放宽时限",
   "在时限内完成"
  ],
  "ex_zh": "这一变动瞬间引发了网民们的热议，最终以企业妥协、放宽免费时限告终。",
  "ex_py": "Zhè yí biàndòng shùnjiān yǐnfā le wǎngmín men de rèyì, zuìzhōng yǐ qǐyè tuǒxié, fàngkuān miǎnfèi shíxiàn gàozhōng.",
  "ex_vn": "Thay đổi này lập tức gây bàn tán sôi nổi trong cư dân mạng, cuối cùng kết thúc bằng việc doanh nghiệp nhượng bộ, nới rộng thời hạn miễn phí.",
  "exList": [
   {
    "zh": "这一变动瞬间引发了网民们的热议，最终以企业妥协、放宽免费时限告终。",
    "vn": "Thay đổi này lập tức gây bàn tán sôi nổi trong cư dân mạng, cuối cùng kết thúc bằng việc doanh nghiệp nhượng bộ, nới rộng thời hạn miễn phí.",
    "py": "Zhè yí biàndòng shùnjiān yǐnfā le wǎngmín men de rèyì, zuìzhōng yǐ qǐyè tuǒxié, fàngkuān miǎnfèi shíxiàn gàozhōng."
   },
   {
    "zh": "申请材料必须在规定时限内提交，逾期不予受理。",
    "vn": "Hồ sơ phải nộp trong thời hạn quy định, quá hạn sẽ không được tiếp nhận.",
    "py": "Shēnqǐng cáiliào bìxū zài guīdìng shíxiàn nèi tíjiāo, yúqī bùyǔ shòulǐ."
   },
   {
    "zh": "这次考试每道题都有答题时限，超时就自动跳到下一题。",
    "vn": "Kỳ thi lần này câu nào cũng có thời hạn làm bài, quá giờ là tự động chuyển sang câu sau.",
    "py": "Zhè cì kǎoshì měi dào tí dōu yǒu dátí shíxiàn, chāoshí jiù zìdòng tiàodào xià yì tí."
   }
  ],
  "colloFull": [
   {
    "zh": "规定时限",
    "vn": "thời hạn quy định",
    "py": "Guīdìng shíxiàn"
   },
   {
    "zh": "超过时限",
    "vn": "quá thời hạn",
    "py": "Chāoguò shíxiàn"
   },
   {
    "zh": "放宽时限",
    "vn": "nới thời hạn",
    "py": "Fàngkuān shíxiàn"
   },
   {
    "zh": "在时限内完成",
    "vn": "hoàn thành trong thời hạn",
    "py": "Zài shíxiàn nèi wánchéng"
   },
   {
    "zh": "没有时限",
    "vn": "không có thời hạn",
    "py": "Méiyǒu shíxiàn"
   }
  ],
  "patterns": [
   {
    "s": "在……时限内 + V",
    "m": "trong thời hạn …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thời hạn hoàn trả hàng là bảy ngày; quá hạn thì người bán có quyền từ chối.",
    "answer": "退货的时限是七天，超过时限，卖家有权拒绝。",
    "note": "Câu luật lệ: 有权 + V.",
    "pair": "有权",
    "answerPy": "Tuìhuò de shíxiàn shì qī tiān, chāoguò shíxiàn, màijiā yǒu quán jùjué."
   },
   {
    "promptLang": "vi",
    "prompt": "Dự án có thời hạn chặt như vậy, việc tăng ca e là khó tránh.",
    "answer": "项目的时限这么紧，加班恐怕在所难免。",
    "note": "在所难免 = khó tránh khỏi (HSK 6).",
    "pair": "在所难免",
    "answerPy": "Xiàngmù de shíxiàn zhème jǐn, jiābān kǒngpà zài suǒ nánmiǎn."
   }
  ]
 },
 {
  "n": 6,
  "zh": "告终",
  "py": "gàozhōng",
  "pos": "Động từ",
  "vn": "kết thúc (bằng …), cáo chung",
  "hv": "cáo chung",
  "em": "🏁",
  "lesson": 1,
  "explain": [
   "Tuyên bố kết thúc (宣告结束). Văn viết. Khung cố định nhất: 以……告终 — kết thúc bằng … (以失败告终, 以和解告终). Trong bài: 最终以企业妥协、放宽免费时限告终.",
   "Hán Việt “cáo chung” — tiếng Việt cũng có (“chế độ cũ đã cáo chung”), nhưng hằng ngày nói “kết thúc”. Lưu ý trật tự: 以 + kết cục + 告终, kết cục đặt TRƯỚC động từ, khác tiếng Việt “kết thúc bằng …”."
  ],
  "usage": "Hay gặp: 以失败告终, 以……告终, 宣告终结 (khác 告终 một chữ). Văn viết, báo chí. (từ mở rộng *)",
  "collo": [
   "以失败告终",
   "以和解告终",
   "以平局告终",
   "以分手告终"
  ],
  "ex_zh": "这一变动瞬间引发了网民们的热议，最终以企业妥协、放宽免费时限告终。",
  "ex_py": "Zhè yí biàndòng shùnjiān yǐnfā le wǎngmín men de rèyì, zuìzhōng yǐ qǐyè tuǒxié, fàngkuān miǎnfèi shíxiàn gàozhōng.",
  "ex_vn": "Thay đổi này lập tức gây bàn tán sôi nổi trong cư dân mạng, cuối cùng kết thúc bằng việc doanh nghiệp nhượng bộ, nới rộng thời hạn miễn phí.",
  "exList": [
   {
    "zh": "这一变动瞬间引发了网民们的热议，最终以企业妥协、放宽免费时限告终。",
    "vn": "Thay đổi này lập tức gây bàn tán sôi nổi trong cư dân mạng, cuối cùng kết thúc bằng việc doanh nghiệp nhượng bộ, nới rộng thời hạn miễn phí.",
    "py": "Zhè yí biàndòng shùnjiān yǐnfā le wǎngmín men de rèyì, zuìzhōng yǐ qǐyè tuǒxié, fàngkuān miǎnfèi shíxiàn gàozhōng."
   },
   {
    "zh": "这场持续了九十分钟的比赛最终以零比零告终。",
    "vn": "Trận đấu kéo dài chín mươi phút cuối cùng kết thúc với tỉ số 0–0.",
    "py": "Zhè chǎng chíxù le jiǔshí fēnzhōng de bǐsài zuìzhōng yǐ líng bǐ líng gàozhōng."
   },
   {
    "zh": "他第一次创业因为资金不足，以失败告终。",
    "vn": "Lần khởi nghiệp đầu tiên của anh ấy vì thiếu vốn mà kết thúc bằng thất bại.",
    "py": "Tā dì yī cì chuàngyè yīnwèi zījīn bùzú, yǐ shībài gàozhōng."
   }
  ],
  "colloFull": [
   {
    "zh": "以失败告终",
    "vn": "kết thúc bằng thất bại",
    "py": "Yǐ shībài gàozhōng"
   },
   {
    "zh": "以和解告终",
    "vn": "kết thúc bằng hoà giải",
    "py": "Yǐ héjiě gàozhōng"
   },
   {
    "zh": "以平局告终",
    "vn": "kết thúc với tỉ số hoà",
    "py": "Yǐ píngjú gàozhōng"
   },
   {
    "zh": "以分手告终",
    "vn": "kết thúc bằng chia tay",
    "py": "Yǐ fēnshǒu gàozhōng"
   },
   {
    "zh": "最终以……告终",
    "vn": "rốt cuộc kết thúc bằng …",
    "py": "Zuìzhōng yǐ…… gàozhōng"
   }
  ],
  "patterns": [
   {
    "s": "以 + kết cục + 告终",
    "m": "kết thúc bằng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cuộc tranh cãi ấy kết thúc bằng việc hai bên cùng nhượng bộ; nói đến cùng, ai cũng không muốn mất khách.",
    "answer": "那场争论以双方互相妥协告终，说到底，谁也不想失去客户。",
    "note": "Ôn 说到底 (顶石 Bài 6).",
    "pair": "说到底",
    "answerPy": "Nà chǎng zhēnglùn yǐ shuāngfāng hùxiāng tuǒxié gàozhōng, shuō dàodǐ, shuí yě bù xiǎng shīqù kèhù."
   },
   {
    "promptLang": "vi",
    "prompt": "Chuyện tình bảy năm kết thúc bằng chia tay, khó trách cô ấy buồn đến vậy.",
    "answer": "七年的感情以分手告终，难怪她这么难过。",
    "note": "Ôn 难怪 (điểm 6 bài này).",
    "pair": "难怪",
    "answerPy": "Qī nián de gǎnqíng yǐ fēnshǒu gàozhōng, nánguài tā zhème nánguò."
   }
  ]
 },
 {
  "n": 7,
  "zh": "若干",
  "py": "ruògān",
  "pos": "Đại từ",
  "vn": "một số, bao nhiêu (số lượng không xác định)",
  "hv": "nhược can",
  "em": "🔢",
  "lesson": 1,
  "explain": [
   "Đại từ chỉ số lượng: hỏi “bao nhiêu” hoặc chỉ một số lượng không xác định (多少（问数量或指不定量）). Trong bài: 相信若干年以后的经济史中…… — tin rằng vài năm / nhiều năm sau, trong lịch sử kinh tế sẽ …",
   "Văn viết, trang trọng; khẩu ngữ nói 几, 一些. Đứng trước lượng từ / danh từ: 若干年, 若干个问题, 若干意见. Bẫy Hán Việt: “nhược can” chẳng liên quan đến “yếu đuối”; đây là từ cổ nghĩa “bao nhiêu”."
  ],
  "usage": "Hay gặp: 若干年后, 若干问题, 若干意见, 若干规定 (văn bản hành chính).",
  "collo": [
   "若干年后",
   "若干问题",
   "若干意见",
   "若干规定"
  ],
  "ex_zh": "相信若干年以后的经济史中会浓墨重彩地记录这一“五毛钱”事件。",
  "ex_py": "Xiāngxìn ruògān nián yǐhòu de jīngjìshǐ zhōng huì nóngmò-zhòngcǎi de jìlù zhè yì “wǔ máo qián” shìjiàn.",
  "ex_vn": "Tin rằng nhiều năm sau, lịch sử kinh tế sẽ ghi lại đậm nét sự kiện “năm hào” này.",
  "exList": [
   {
    "zh": "相信若干年以后的经济史中会浓墨重彩地记录这一“五毛钱”事件。",
    "vn": "Tin rằng nhiều năm sau, lịch sử kinh tế sẽ ghi lại đậm nét sự kiện “năm hào” này.",
    "py": "Xiāngxìn ruògān nián yǐhòu de jīngjìshǐ zhōng huì nóngmò-zhòngcǎi de jìlù zhè yì “wǔ máo qián” shìjiàn."
   },
   {
    "zh": "老师把全班分成若干小组，每组讨论一个题目。",
    "vn": "Thầy giáo chia cả lớp thành một số nhóm nhỏ, mỗi nhóm thảo luận một đề tài.",
    "py": "Lǎoshī bǎ quán bān fēnchéng ruògān xiǎozǔ, měi zǔ tǎolùn yí ge tímù."
   },
   {
    "zh": "关于这个方案，我想提出若干意见，供大家参考。",
    "vn": "Về phương án này, tôi muốn nêu một số ý kiến để mọi người tham khảo.",
    "py": "Guānyú zhège fāng'àn, wǒ xiǎng tíchū ruògān yìjiàn, gòng dàjiā cānkǎo."
   }
  ],
  "colloFull": [
   {
    "zh": "若干年后",
    "vn": "nhiều năm sau, vài năm sau",
    "py": "Ruògān nián hòu"
   },
   {
    "zh": "若干问题",
    "vn": "một số vấn đề",
    "py": "Ruògān wèntí"
   },
   {
    "zh": "若干意见",
    "vn": "một số ý kiến",
    "py": "Ruògān yìjiàn"
   },
   {
    "zh": "若干规定",
    "vn": "một số quy định",
    "py": "Ruògān guīdìng"
   },
   {
    "zh": "分成若干组",
    "vn": "chia thành một số nhóm",
    "py": "Fēnchéng ruògān zǔ"
   }
  ],
  "patterns": [
   {
    "s": "若干 + (lượng từ) + N",
    "m": "một số …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mấy năm sau nhìn lại, những nỗi phiền muộn hôm nay chẳng qua chỉ là chuyện nhỏ.",
    "answer": "若干年后再回头看，今天的烦恼无非是些小事。",
    "note": "Ôn 无非 (顶石 Bài 3).",
    "pair": "无非",
    "answerPy": "Ruògān nián hòu zài huítóu kàn, jīntiān de fánnǎo wúfēi shì xiē xiǎoshì."
   },
   {
    "promptLang": "vi",
    "prompt": "Văn bản này nêu một số quy định, trong đó quan trọng nhất là quy định về phí.",
    "answer": "这份文件提出了若干规定，其中尤以收费的规定为最重要。",
    "note": "Ôn 尤以……为最 (顶石 Bài 17).",
    "pair": "尤以……为最",
    "answerPy": "Zhè fèn wénjiàn tíchū le ruògān guīdìng, qízhōng yóu yǐ shōufèi de guīdìng wéi zuì zhòngyào."
   }
  ]
 },
 {
  "n": 8,
  "zh": "兴起",
  "py": "xīngqǐ",
  "pos": "Động từ",
  "vn": "nổi lên, rộ lên, hình thành và phát triển",
  "hv": "hưng khởi",
  "em": "🌱",
  "lesson": 1,
  "explain": [
   "Bắt đầu xuất hiện và phát triển lên (开始出现并发展起来). Chủ thể là trào lưu, phong trào, ngành nghề, công nghệ: 互联网兴起, 兴起一股……热. Trong bài: 互联网兴起后 — sau khi Internet ra đời và phát triển.",
   "Chú ý pinyin: 兴 ở đây đọc xīng (hưng thịnh), KHÁC 一时兴起 yìshí xìngqǐ (hứng lên nhất thời — 顶石 Bài 8). Phân biệt với 崛起 (trỗi dậy — quốc gia, thế lực lớn) và 引起 (gây ra, cần nguyên nhân làm chủ ngữ) — xem 趁热打铁 二, câu 4."
  ],
  "usage": "Hay gặp: ……兴起后, 兴起一股……热, 新兴起的行业, 在……中兴起.",
  "collo": [
   "互联网兴起",
   "兴起一股热潮",
   "新兴起的行业",
   "在年轻人中兴起"
  ],
  "ex_zh": "互联网兴起后，“免费服务”作为绝对主流，成了默认模式。",
  "ex_py": "Hùliánwǎng xīngqǐ hòu, “miǎnfèi fúwù” zuòwéi juéduì zhǔliú, chéng le mòrèn móshì.",
  "ex_vn": "Sau khi Internet ra đời và phát triển, “dịch vụ miễn phí” là xu hướng chủ đạo tuyệt đối, trở thành mô thức mặc định.",
  "exList": [
   {
    "zh": "互联网兴起后，“免费服务”作为绝对主流，成了默认模式。",
    "vn": "Sau khi Internet ra đời và phát triển, “dịch vụ miễn phí” là xu hướng chủ đạo tuyệt đối, trở thành mô thức mặc định.",
    "py": "Hùliánwǎng xīngqǐ hòu, “miǎnfèi fúwù” zuòwéi juéduì zhǔliú, chéng le mòrèn móshì."
   },
   {
    "zh": "近几年，城市里兴起了一股露营热。",
    "vn": "Mấy năm gần đây, ở thành phố rộ lên một cơn sốt cắm trại.",
    "py": "Jìn jǐ nián, chéngshì lǐ xīngqǐ le yì gǔ lùyíng rè."
   },
   {
    "zh": "随着网购的兴起，不少实体书店不得不关门。",
    "vn": "Theo đà phát triển của mua sắm trực tuyến, không ít hiệu sách truyền thống phải đóng cửa.",
    "py": "Suízhe wǎnggòu de xīngqǐ, bùshǎo shítǐ shūdiàn bùdébù guānmén."
   }
  ],
  "colloFull": [
   {
    "zh": "互联网兴起",
    "vn": "Internet nổi lên",
    "py": "Hùliánwǎng xīngqǐ"
   },
   {
    "zh": "兴起一股热潮",
    "vn": "rộ lên một cơn sốt",
    "py": "Xīngqǐ yì gǔ rècháo"
   },
   {
    "zh": "新兴起的行业",
    "vn": "ngành mới nổi",
    "py": "Xīn xīngqǐ de hángyè"
   },
   {
    "zh": "在年轻人中兴起",
    "vn": "rộ lên trong giới trẻ",
    "py": "Zài niánqīngrén zhōng xīngqǐ"
   },
   {
    "zh": "逐渐兴起",
    "vn": "dần dần hình thành",
    "py": "Zhújiàn xīngqǐ"
   }
  ],
  "patterns": [
   {
    "s": "（在……中）兴起一股……热",
    "m": "rộ lên cơn sốt …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Livestream bán hàng rộ lên mới mấy năm mà đã dần thành trào lưu.",
    "answer": "直播带货兴起才几年，就渐成风气了。",
    "note": "Ôn 渐成风气 (顶石 Bài 17).",
    "pair": "渐成风气",
    "answerPy": "Zhíbō dài huò xīngqǐ cái jǐ nián, jiù jiàn chéng fēngqì le."
   },
   {
    "promptLang": "vi",
    "prompt": "Ngành mới nổi nhiều cơ hội, nhưng rủi ro cũng chẳng thiếu.",
    "answer": "新兴起的行业机会多，可风险也有的是。",
    "note": "Ôn 有的是 (顶石 Bài 7).",
    "pair": "有的是",
    "answerPy": "Xīn xīngqǐ de hángyè jīhuì duō, kě fēngxiǎn yě yǒudeshì."
   }
  ]
 },
 {
  "n": 9,
  "zh": "默认",
  "py": "mòrèn",
  "pos": "Động từ",
  "vn": "ngầm thừa nhận; mặc định",
  "hv": "mặc nhận",
  "em": "⚙️",
  "lesson": 1,
  "explain": [
   "Nghĩa sách: trong lòng thừa nhận nhưng không nói ra (心里承认，但不表示出来): 他没说话，等于默认了 — anh ta im lặng tức là ngầm thừa nhận. Nghĩa thứ hai rất phổ biến (máy tính, dịch vụ): mặc định — 默认设置, 默认模式.",
   "Trong bài: 成了默认模式 — trở thành mô thức “mặc định”, ai cũng coi là đương nhiên. Hán Việt “mặc nhận” = ngầm nhận (nghĩa 1); tiếng Việt CNTT nói “mặc định” (nghĩa 2) — cùng một chữ Trung."
  ],
  "usage": "Hay gặp: 默认设置, 默认模式, 默认同意, 等于默认, 被默认为……. (từ mở rộng *)",
  "collo": [
   "默认设置",
   "默认模式",
   "默认同意",
   "等于默认"
  ],
  "ex_zh": "互联网兴起后，“免费服务”作为绝对主流，成了默认模式。",
  "ex_py": "Hùliánwǎng xīngqǐ hòu, “miǎnfèi fúwù” zuòwéi juéduì zhǔliú, chéng le mòrèn móshì.",
  "ex_vn": "Sau khi Internet ra đời và phát triển, “dịch vụ miễn phí” là xu hướng chủ đạo tuyệt đối, trở thành mô thức mặc định.",
  "exList": [
   {
    "zh": "互联网兴起后，“免费服务”作为绝对主流，成了默认模式。",
    "vn": "Sau khi Internet ra đời và phát triển, “dịch vụ miễn phí” là xu hướng chủ đạo tuyệt đối, trở thành mô thức mặc định.",
    "py": "Hùliánwǎng xīngqǐ hòu, “miǎnfèi fúwù” zuòwéi juéduì zhǔliú, chéng le mòrèn móshì."
   },
   {
    "zh": "问他是不是他拿的，他一句话也不说，等于默认了。",
    "vn": "Hỏi có phải nó lấy không, nó chẳng nói câu nào — coi như ngầm thừa nhận.",
    "py": "Wèn tā shì bu shì tā ná de, tā yí jù huà yě bù shuō, děngyú mòrèn le."
   },
   {
    "zh": "很多软件默认勾选“自动续费”，一不小心就被扣了钱。",
    "vn": "Nhiều phần mềm mặc định tích sẵn “tự động gia hạn”, sơ ý một chút là bị trừ tiền.",
    "py": "Hěn duō ruǎnjiàn mòrèn gōuxuǎn “zìdòng xùfèi”, yí bù xiǎoxīn jiù bèi kòu le qián."
   }
  ],
  "colloFull": [
   {
    "zh": "默认设置",
    "vn": "cài đặt mặc định",
    "py": "Mòrèn shèzhì"
   },
   {
    "zh": "默认模式",
    "vn": "chế độ mặc định",
    "py": "Mòrèn móshì"
   },
   {
    "zh": "默认同意",
    "vn": "mặc nhiên đồng ý",
    "py": "Mòrèn tóngyì"
   },
   {
    "zh": "等于默认",
    "vn": "coi như ngầm thừa nhận",
    "py": "Děngyú mòrèn"
   },
   {
    "zh": "被默认为",
    "vn": "bị mặc nhiên coi là",
    "py": "Bèi mòrèn wéi"
   }
  ],
  "patterns": [
   {
    "s": "……，等于默认了",
    "m": "… coi như ngầm thừa nhận"
   },
   {
    "s": "默认 + 设置 / 模式",
    "m": "mặc định"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đừng tưởng không lên tiếng là không sao — đâu ngờ đối phương sẽ coi đó là ngầm đồng ý.",
    "answer": "别以为不说话就没事，殊不知对方会把这当成默认。",
    "note": "Ôn 殊不知 (顶石 Bài 10).",
    "pair": "殊不知",
    "answerPy": "Bié yǐwéi bù shuōhuà jiù méishì, shūbùzhī duìfāng huì bǎ zhè dàngchéng mòrèn."
   },
   {
    "promptLang": "vi",
    "prompt": "Mật khẩu mặc định chẳng khác nào không có mật khẩu, nhất định phải đổi.",
    "answer": "默认密码无异于没有密码，一定要改。",
    "note": "Ôn 无异于 (顶石 Bài 10).",
    "pair": "无异于",
    "answerPy": "Mòrèn mìmǎ wúyìyú méiyǒu mìmǎ, yídìng yào gǎi."
   }
  ]
 },
 {
  "n": 10,
  "zh": "颇",
  "py": "pō",
  "pos": "Phó từ",
  "vn": "khá, rất, tương đối",
  "hv": "phả",
  "em": "📈",
  "lesson": 1,
  "explain": [
   "Phó từ văn viết = 很, 相当地 (rất, khá). Ví dụ sách: 颇佳, 颇为费解, 颇感兴趣, 颇具影响, 颇不以为然. Trong bài: 其中的原因颇为复杂 — nguyên nhân trong đó khá phức tạp.",
   "Hai khung chính (theo 词语搭配 của sách): 颇为 + tính từ hai âm tiết (颇为复杂 / 醒目 / 困难 / 平静 / 流行); 颇 + động từ hoặc tính từ một âm tiết (颇佳, 颇具, 颇感, 颇有). Khẩu ngữ không dùng: nói 挺复杂的 chứ không nói ×颇复杂的. Đọc pō (thanh 1), đừng đọc pǒ."
  ],
  "usage": "Hay gặp: 颇为 + Adj (2 âm tiết), 颇具 / 颇有 / 颇感 / 颇受 + N, 颇佳. Văn viết.",
  "collo": [
   "颇为复杂",
   "颇具影响",
   "颇感兴趣",
   "颇不以为然"
  ],
  "ex_zh": "互联网兴起后，“免费服务”作为绝对主流，成了默认模式。其中的原因颇为复杂。",
  "ex_py": "Hùliánwǎng xīngqǐ hòu, “miǎnfèi fúwù” zuòwéi juéduì zhǔliú, chéng le mòrèn móshì. Qízhōng de yuányīn pōwéi fùzá.",
  "ex_vn": "Sau khi Internet ra đời, “dịch vụ miễn phí” là xu hướng chủ đạo tuyệt đối, trở thành mô thức mặc định. Nguyên nhân trong đó khá phức tạp.",
  "exList": [
   {
    "zh": "互联网兴起后，“免费服务”作为绝对主流，成了默认模式。其中的原因颇为复杂。",
    "vn": "Sau khi Internet ra đời, “dịch vụ miễn phí” là xu hướng chủ đạo tuyệt đối, trở thành mô thức mặc định. Nguyên nhân trong đó khá phức tạp.",
    "py": "Hùliánwǎng xīngqǐ hòu, “miǎnfèi fúwù” zuòwéi juéduì zhǔliú, chéng le mòrèn móshì. Qízhōng de yuányīn pōwéi fùzá."
   },
   {
    "zh": "近几年，在网络中，大量以“玄幻小说”为名的幻想类作品不断地涌现出来，成为了一个颇为醒目的文学现象。",
    "vn": "Mấy năm gần đây, trên mạng liên tục xuất hiện rất nhiều tác phẩm giả tưởng mang danh “tiểu thuyết huyền huyễn”, trở thành một hiện tượng văn học khá nổi bật.",
    "py": "Jìn jǐ nián, zài wǎngluò zhōng, dàliàng yǐ “xuánhuàn xiǎoshuō” wéi míng de huànxiǎng lèi zuòpǐn búduàn de yǒngxiàn chūlai, chéngwéi le yí ge pōwéi xǐngmù de wénxué xiànxiàng."
   },
   {
    "zh": "南京大学在国内高校中颇具影响力。",
    "vn": "Đại học Nam Kinh có sức ảnh hưởng khá lớn trong các trường đại học trong nước.",
    "py": "Nánjīng dàxué zài guónèi gāoxiào zhōng pō jù yǐngxiǎnglì."
   }
  ],
  "colloFull": [
   {
    "zh": "颇为复杂",
    "vn": "khá phức tạp",
    "py": "Pōwéi fùzá"
   },
   {
    "zh": "颇具影响",
    "vn": "có ảnh hưởng khá lớn",
    "py": "Pō jù yǐngxiǎng"
   },
   {
    "zh": "颇感兴趣",
    "vn": "khá hứng thú",
    "py": "Pō gǎn xìngqù"
   },
   {
    "zh": "颇不以为然",
    "vn": "rất không tán thành",
    "py": "Pō bùyǐwéirán"
   },
   {
    "zh": "颇受欢迎",
    "vn": "khá được ưa chuộng",
    "py": "Pō shòu huānyíng"
   }
  ],
  "patterns": [
   {
    "s": "颇为 + Adj (2 âm tiết)",
    "m": "khá …"
   },
   {
    "s": "颇 + 具 / 有 / 感 / 受 + N",
    "m": "khá có / khá được …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Với cách nói “miễn phí là đương nhiên”, chuyên gia này khá không tán thành.",
    "answer": "对于“免费理所当然”的说法，这位专家颇不以为然。",
    "note": "Ôn 理所当然 (顶石 Bài 14).",
    "pair": "理所当然",
    "answerPy": "Duìyú “miǎnfèi lǐsuǒdāngrán” de shuōfǎ, zhè wèi zhuānjiā pō bùyǐwéirán."
   },
   {
    "promptLang": "vi",
    "prompt": "Món ăn đường phố Việt Nam khá được du khách nước ngoài ưa chuộng, nhất là phở và bánh mì.",
    "answer": "越南的街头小吃颇受外国游客欢迎，尤以河粉和法棍面包为最。",
    "note": "Ôn 尤以……为最 (顶石 Bài 17).",
    "pair": "尤以……为最",
    "answerPy": "Yuènán de jiētóu xiǎochī pō shòu wàiguó yóukè huānyíng, yóu yǐ héfěn hé fǎgùn miànbāo wéi zuì."
   }
  ]
 },
 {
  "n": 11,
  "zh": "小众",
  "py": "xiǎozhòng",
  "pos": "Danh từ",
  "vn": "nhóm nhỏ, (thuộc) số ít, “ngách”",
  "hv": "tiểu chúng",
  "em": "🎧",
  "lesson": 1,
  "explain": [
   "Nhóm người ít ỏi, đối lập với 大众 (人数少的群体，与大众相对). Trong bài: 属于边缘小众群体 — thuộc một nhóm nhỏ bên lề xã hội (người dùng Internet thời đầu).",
   "Hay làm định ngữ: 小众音乐, 小众品牌, 小众景点 — tiếng Việt trẻ hay nói “nhạc indie”, “thương hiệu ngách”, “điểm đến ít người biết”. Trái nghĩa: 大众 (đại chúng), 大众化."
  ],
  "usage": "Hay gặp: 小众群体, 小众市场, 小众品牌, 小众爱好, 小众景点. (từ mở rộng *)",
  "collo": [
   "小众群体",
   "小众市场",
   "小众品牌",
   "小众爱好"
  ],
  "ex_zh": "这一时期，互联网参与者的社会比重不高，属于边缘小众群体。",
  "ex_py": "Zhè yì shíqī, hùliánwǎng cānyùzhě de shèhuì bǐzhòng bù gāo, shǔyú biānyuán xiǎozhòng qúntǐ.",
  "ex_vn": "Thời kỳ này, những người tham gia Internet chiếm tỉ trọng thấp trong xã hội, thuộc về một nhóm nhỏ bên lề.",
  "exList": [
   {
    "zh": "这一时期，互联网参与者的社会比重不高，属于边缘小众群体。",
    "vn": "Thời kỳ này, những người tham gia Internet chiếm tỉ trọng thấp trong xã hội, thuộc về một nhóm nhỏ bên lề.",
    "py": "Zhè yì shíqī, hùliánwǎng cānyùzhě de shèhuì bǐzhòng bù gāo, shǔyú biānyuán xiǎozhòng qúntǐ."
   },
   {
    "zh": "比起热门景点，她更喜欢去一些人少的小众景点。",
    "vn": "So với điểm du lịch nổi tiếng, cô ấy thích đến những nơi ít người biết hơn.",
    "py": "Bǐqǐ rèmén jǐngdiǎn, tā gèng xǐhuan qù yìxiē rén shǎo de xiǎozhòng jǐngdiǎn."
   },
   {
    "zh": "这个小众品牌靠口碑慢慢打开了市场。",
    "vn": "Thương hiệu ngách này nhờ tiếng lành đồn xa mà dần mở được thị trường.",
    "py": "Zhège xiǎozhòng pǐnpái kào kǒubēi mànmàn dǎkāi le shìchǎng."
   }
  ],
  "colloFull": [
   {
    "zh": "小众群体",
    "vn": "nhóm thiểu số",
    "py": "Xiǎozhòng qúntǐ"
   },
   {
    "zh": "小众市场",
    "vn": "thị trường ngách",
    "py": "Xiǎozhòng shìchǎng"
   },
   {
    "zh": "小众品牌",
    "vn": "thương hiệu ngách",
    "py": "Xiǎozhòng pǐnpái"
   },
   {
    "zh": "小众爱好",
    "vn": "sở thích ít người chơi",
    "py": "Xiǎozhòng àihào"
   },
   {
    "zh": "小众景点",
    "vn": "điểm đến ít người biết",
    "py": "Xiǎozhòng jǐngdiǎn"
   }
  ],
  "patterns": [
   {
    "s": "小众 + N",
    "m": "… ngách, … ít người biết"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sở thích ngách chưa hẳn là xấu; trái lại, vì ít người chơi nên càng dễ tìm được tri kỷ.",
    "answer": "小众爱好不见得是坏事，反倒因为玩的人少，更容易找到知音。",
    "note": "Ôn 反倒 (顶石 Bài 1).",
    "pair": "反倒",
    "answerPy": "Xiǎozhòng àihào bújiàndé shì huàishì, fǎndào yīnwèi wán de rén shǎo, gèng róngyì zhǎodào zhīyīn."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhạc vốn ngách, giờ đã thành đại chúng — có thể nói Internet đã thay đổi mọi thứ.",
    "answer": "原本小众的音乐如今成了大众的音乐，可谓是互联网改变了一切。",
    "note": "Ôn 可谓是 (顶石 Bài 3).",
    "pair": "可谓是",
    "answerPy": "Yuánběn xiǎozhòng de yīnyuè rújīn chéng le dàzhòng de yīnyuè, kěwèi shì hùliánwǎng gǎibiàn le yíqiè."
   }
  ]
 },
 {
  "n": 12,
  "zh": "浓厚",
  "py": "nónghòu",
  "pos": "Tính từ",
  "vn": "đậm, nồng hậu, sâu đậm (bầu không khí, hứng thú, màu sắc)",
  "hv": "nồng hậu",
  "em": "🎨",
  "lesson": 1,
  "explain": [
   "Mạnh, mức độ sâu; dùng cho màu sắc, ý thức, bầu không khí, hứng thú (强烈的，表示程度深，用于色彩、意识、气氛、兴趣等). Trong bài: 自娱自乐的氛围浓厚 — bầu không khí tự chơi tự vui rất đậm.",
   "Bẫy Hán Việt: “nồng hậu” tiếng Việt chỉ dùng cho tình cảm đón tiếp (tiếp đón nồng hậu); 浓厚 lại hay dùng cho 兴趣, 氛围, 色彩, 文化底蕴 — đừng dịch “nồng hậu” mà dịch “đậm”, “sâu sắc”, “rất lớn”. Theo 词语搭配: 兴趣浓厚, 底蕴浓厚, 浓厚的文化, 浓厚的色彩."
  ],
  "usage": "Hay gặp: 浓厚的兴趣, 氛围 / 气氛浓厚, 浓厚的色彩, 底蕴浓厚, 学术风气浓厚.",
  "collo": [
   "浓厚的兴趣",
   "氛围浓厚",
   "浓厚的色彩",
   "文化底蕴浓厚"
  ],
  "ex_zh": "这一时期，互联网参与者的社会比重不高，属于边缘小众群体，自娱自乐的氛围浓厚。",
  "ex_py": "Zhè yì shíqī, hùliánwǎng cānyùzhě de shèhuì bǐzhòng bù gāo, shǔyú biānyuán xiǎozhòng qúntǐ, zìyú-zìlè de fēnwéi nónghòu.",
  "ex_vn": "Thời kỳ này, người tham gia Internet chiếm tỉ trọng thấp trong xã hội, thuộc nhóm nhỏ bên lề, bầu không khí tự chơi tự vui rất đậm.",
  "exList": [
   {
    "zh": "这一时期，互联网参与者的社会比重不高，属于边缘小众群体，自娱自乐的氛围浓厚。",
    "vn": "Thời kỳ này, người tham gia Internet chiếm tỉ trọng thấp trong xã hội, thuộc nhóm nhỏ bên lề, bầu không khí tự chơi tự vui rất đậm.",
    "py": "Zhè yì shíqī, hùliánwǎng cānyùzhě de shèhuì bǐzhòng bù gāo, shǔyú biānyuán xiǎozhòng qúntǐ, zìyú-zìlè de fēnwéi nónghòu."
   },
   {
    "zh": "也许是受父母熏陶吧，表哥从小就对绘画产生了浓厚的兴趣。",
    "vn": "Có lẽ do được bố mẹ un đúc, anh họ tôi từ nhỏ đã rất say mê hội hoạ.",
    "py": "Yěxǔ shì shòu fùmǔ xūntáo ba, biǎogē cóng xiǎo jiù duì huìhuà chǎnshēng le nónghòu de xìngqù."
   },
   {
    "zh": "春秋战国时期，百家争鸣的学术风气十分浓厚。",
    "vn": "Thời Xuân Thu Chiến Quốc, không khí học thuật trăm nhà đua tiếng vô cùng sôi nổi.",
    "py": "Chūnqiū Zhànguó shíqī, bǎijiā-zhēngmíng de xuéshù fēngqì shífēn nónghòu."
   }
  ],
  "colloFull": [
   {
    "zh": "浓厚的兴趣",
    "vn": "niềm hứng thú lớn",
    "py": "Nónghòu de xìngqù"
   },
   {
    "zh": "氛围浓厚",
    "vn": "bầu không khí đậm đà",
    "py": "Fēnwéi nónghòu"
   },
   {
    "zh": "浓厚的色彩",
    "vn": "màu sắc đậm",
    "py": "Nónghòu de sècǎi"
   },
   {
    "zh": "文化底蕴浓厚",
    "vn": "bề dày văn hoá sâu sắc",
    "py": "Wénhuà dǐyùn nónghòu"
   },
   {
    "zh": "浓厚的乡土气息",
    "vn": "hơi thở quê hương đậm đà",
    "py": "Nónghòu de xiāngtǔ qìxī"
   }
  ],
  "patterns": [
   {
    "s": "对……产生浓厚的兴趣",
    "m": "nảy sinh hứng thú lớn với …"
   },
   {
    "s": "……的氛围 / 色彩 + 浓厚",
    "m": "… rất đậm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Không khí Tết ở Hà Nội rất đậm, nhất là ở khu phố cổ.",
    "answer": "河内的春节气氛十分浓厚，尤以老城区为最。",
    "note": "Ôn 尤以……为最 (顶石 Bài 17).",
    "pair": "尤以……为最",
    "answerPy": "Hénèi de Chūnjié qìfēn shífēn nónghòu, yóu yǐ lǎochéngqū wéi zuì."
   },
   {
    "promptLang": "vi",
    "prompt": "Từ khi đi Trung Quốc về, em ấy ngày càng hứng thú với văn hoá Trung Quốc.",
    "answer": "从中国回来以后，她对中国文化的兴趣越发浓厚了。",
    "note": "Ôn 越发 (顶石 Bài 2).",
    "pair": "越发",
    "answerPy": "Cóng Zhōngguó huílai yǐhòu, tā duì Zhōngguó wénhuà de xìngqù yuèfā nónghòu le."
   }
  ]
 },
 {
  "n": 13,
  "zh": "乌托邦",
  "py": "wūtuōbāng",
  "pos": "Danh từ",
  "vn": "Utopia, xứ sở không tưởng",
  "hv": "(phiên âm) Ô Thác Bang",
  "em": "🏝️",
  "lesson": 1,
  "explain": [
   "Quốc gia lý tưởng (理想国), phiên âm từ Utopia — tên cuốn sách của Thomas More (1516) về một hòn đảo hoàn hảo. Nghĩa bóng: lý tưởng đẹp nhưng không thực hiện được. Trong bài: 互联网乌托邦 — “thiên đường Internet” thời đầu, ai cũng chia sẻ miễn phí.",
   "Tiếng Việt: “xứ sở không tưởng”, “thiên đường lý tưởng”; tính từ 乌托邦式的 = mang tính không tưởng. Hay đi với 理想 / 幻想 / 梦: 乌托邦理想, 乌托邦式的幻想."
  ],
  "usage": "Hay gặp: 乌托邦理想, 乌托邦式的幻想, 心中的乌托邦, 互联网乌托邦. (từ mở rộng *)",
  "collo": [
   "乌托邦理想",
   "乌托邦式的幻想",
   "心中的乌托邦",
   "互联网乌托邦"
  ],
  "ex_zh": "而且，年龄也偏低，“公开共享”是互联网乌托邦的主流意识形态。",
  "ex_py": "Érqiě, niánlíng yě piān dī, “gōngkāi gòngxiǎng” shì hùliánwǎng wūtuōbāng de zhǔliú yìshí xíngtài.",
  "ex_vn": "Hơn nữa, tuổi tác cũng khá thấp, “công khai, chia sẻ” là hệ tư tưởng chủ đạo của “thiên đường Internet”.",
  "exList": [
   {
    "zh": "而且，年龄也偏低，“公开共享”是互联网乌托邦的主流意识形态。",
    "vn": "Hơn nữa, tuổi tác cũng khá thấp, “công khai, chia sẻ” là hệ tư tưởng chủ đạo của “thiên đường Internet”.",
    "py": "Érqiě, niánlíng yě piān dī, “gōngkāi gòngxiǎng” shì hùliánwǎng wūtuōbāng de zhǔliú yìshí xíngtài."
   },
   {
    "zh": "人人平等、没有烦恼的社会，只存在于乌托邦里。",
    "vn": "Xã hội ai cũng bình đẳng, không có muộn phiền chỉ tồn tại ở xứ sở không tưởng.",
    "py": "Rénrén píngděng, méiyǒu fánnǎo de shèhuì, zhǐ cúnzài yú wūtuōbāng lǐ."
   },
   {
    "zh": "他把乡村生活想象成乌托邦，真搬过去才发现处处不方便。",
    "vn": "Anh ấy tưởng tượng cuộc sống nông thôn là thiên đường, dọn về thật mới thấy chỗ nào cũng bất tiện.",
    "py": "Tā bǎ xiāngcūn shēnghuó xiǎngxiàng chéng wūtuōbāng, zhēn bān guòqu cái fāxiàn chùchù bù fāngbiàn."
   }
  ],
  "colloFull": [
   {
    "zh": "乌托邦理想",
    "vn": "lý tưởng không tưởng",
    "py": "Wūtuōbāng lǐxiǎng"
   },
   {
    "zh": "乌托邦式的幻想",
    "vn": "ảo tưởng kiểu Utopia",
    "py": "Wūtuōbāng shì de huànxiǎng"
   },
   {
    "zh": "心中的乌托邦",
    "vn": "thiên đường trong lòng",
    "py": "Xīnzhōng de wūtuōbāng"
   },
   {
    "zh": "互联网乌托邦",
    "vn": "thiên đường Internet",
    "py": "Hùliánwǎng wūtuōbāng"
   },
   {
    "zh": "打破乌托邦",
    "vn": "phá vỡ ảo tưởng",
    "py": "Dǎpò wūtuōbāng"
   }
  ],
  "patterns": [
   {
    "s": "乌托邦式的 + N",
    "m": "… mang tính không tưởng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cậu nói “chẳng cần tiền cũng sống tốt”, nói trắng ra chỉ là ảo tưởng kiểu Utopia.",
    "answer": "你说“不要钱也能过得好”，说白了只是乌托邦式的幻想。",
    "note": "Ôn 说白了 (顶石 Bài 6).",
    "pair": "说白了",
    "answerPy": "Nǐ shuō “búyào qián yě néng guò de hǎo”, shuōbái le zhǐshì wūtuōbāng shì de huànxiǎng."
   },
   {
    "promptLang": "vi",
    "prompt": "Mỗi người đều có một thiên đường trong lòng, chỉ là không ai tìm thấy được ngoài đời thực.",
    "answer": "每个人心中都有一个乌托邦，只不过现实中谁也找不到而已。",
    "note": "Ôn 而已 (顶石 Bài 16).",
    "pair": "而已",
    "answerPy": "Měi ge rén xīnzhōng dōu yǒu yí ge wūtuōbāng, zhǐ búguò xiànshí zhōng shuí yě zhǎobudào éryǐ."
   }
  ]
 },
 {
  "n": 14,
  "zh": "意识形态",
  "py": "yìshí xíngtài",
  "pos": "Danh từ",
  "vn": "hệ tư tưởng, ý thức hệ",
  "hv": "ý thức hình thái",
  "em": "🧠",
  "lesson": 1,
  "explain": [
   "Sách: trên một nền tảng kinh tế nhất định, con người hình thành cách nhìn, kiến giải có hệ thống về thế giới và xã hội; triết học, chính trị, pháp luật, nghệ thuật, tôn giáo, đạo đức… là những biểu hiện cụ thể của nó. Trong bài dùng nghĩa rộng: 主流意识形态 — “hệ giá trị chủ đạo” của cộng đồng Internet thời đầu (công khai, chia sẻ).",
   "Tiếng Việt quen dùng “ý thức hệ” hoặc “hệ tư tưởng”, không nói “ý thức hình thái”. Sách không ghi từ loại; đây là danh từ. Pinyin đọc yìshí xíngtài (识 = shí, có từ điển ghi yìshi)."
  ],
  "usage": "Hay gặp: 主流意识形态, 意识形态领域, 意识形态的差异. Văn viết, học thuật. (từ mở rộng *)",
  "collo": [
   "主流意识形态",
   "意识形态领域",
   "意识形态的差异",
   "不同的意识形态"
  ],
  "ex_zh": "而且，年龄也偏低，“公开共享”是互联网乌托邦的主流意识形态。",
  "ex_py": "Érqiě, niánlíng yě piān dī, “gōngkāi gòngxiǎng” shì hùliánwǎng wūtuōbāng de zhǔliú yìshí xíngtài.",
  "ex_vn": "Hơn nữa, tuổi tác cũng khá thấp, “công khai, chia sẻ” là hệ tư tưởng chủ đạo của “thiên đường Internet”.",
  "exList": [
   {
    "zh": "而且，年龄也偏低，“公开共享”是互联网乌托邦的主流意识形态。",
    "vn": "Hơn nữa, tuổi tác cũng khá thấp, “công khai, chia sẻ” là hệ tư tưởng chủ đạo của “thiên đường Internet”.",
    "py": "Érqiě, niánlíng yě piān dī, “gōngkāi gòngxiǎng” shì hùliánwǎng wūtuōbāng de zhǔliú yìshí xíngtài."
   },
   {
    "zh": "文学、艺术和宗教，都是意识形态的具体表现。",
    "vn": "Văn học, nghệ thuật và tôn giáo đều là biểu hiện cụ thể của hệ tư tưởng.",
    "py": "Wénxué, yìshù hé zōngjiào, dōu shì yìshí xíngtài de jùtǐ biǎoxiàn."
   },
   {
    "zh": "两国虽然意识形态不同，但在经济上合作得很好。",
    "vn": "Hai nước tuy ý thức hệ khác nhau nhưng hợp tác kinh tế rất tốt.",
    "py": "Liǎng guó suīrán yìshí xíngtài bùtóng, dàn zài jīngjì shàng hézuò de hěn hǎo."
   }
  ],
  "colloFull": [
   {
    "zh": "主流意识形态",
    "vn": "hệ tư tưởng chủ đạo",
    "py": "Zhǔliú yìshí xíngtài"
   },
   {
    "zh": "意识形态领域",
    "vn": "lĩnh vực tư tưởng",
    "py": "Yìshí xíngtài lǐngyù"
   },
   {
    "zh": "意识形态的差异",
    "vn": "khác biệt ý thức hệ",
    "py": "Yìshí xíngtài de chāyì"
   },
   {
    "zh": "不同的意识形态",
    "vn": "những ý thức hệ khác nhau",
    "py": "Bùtóng de yìshí xíngtài"
   },
   {
    "zh": "社会意识形态",
    "vn": "ý thức xã hội",
    "py": "Shèhuì yìshí xíngtài"
   }
  ],
  "patterns": [
   {
    "s": "……的主流意识形态",
    "m": "hệ tư tưởng chủ đạo của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Khác biệt về ý thức hệ không nhất thiết là trở ngại cho hợp tác kinh tế.",
    "answer": "意识形态的差异并不一定是经济合作的障碍。",
    "note": "Câu nghị luận trung tính.",
    "pair": "并不一定",
    "answerPy": "Yìshí xíngtài de chāyì bìng bù yídìng shì jīngjì hézuò de zhàng'ài."
   },
   {
    "promptLang": "vi",
    "prompt": "Bàn về hệ tư tưởng, chúng ta nên khách quan, đừng dán nhãn cho người khác.",
    "answer": "谈到意识形态，我们应该客观一些，不要给别人贴标签。",
    "note": "Ôn 给……贴标签 (顶石 Bài 9).",
    "pair": "贴标签",
    "answerPy": "Tándào yìshí xíngtài, wǒmen yīnggāi kèguān yìxiē, búyào gěi biérén tiē biāoqiān."
   }
  ]
 },
 {
  "n": 15,
  "zh": "排斥",
  "py": "páichì",
  "pos": "Động từ",
  "vn": "bài xích, gạt bỏ, không chấp nhận",
  "hv": "bài xích",
  "em": "🚫",
  "lesson": 1,
  "explain": [
   "Làm cho người hay sự vật khác rời khỏi phía mình (使别的人或事物离开自己这方面) — tức là không chấp nhận, đẩy ra. Trong bài: 商业化受到普遍的排斥 — thương mại hoá bị mọi người bài xích.",
   "Hán Việt “bài xích” — trùng nghĩa. Theo 词语搭配: 受到排斥, 出现排斥 (反应), 排斥外援, 排斥他人. Phân biệt: 排斥 thiên về thái độ chủ quan không chấp nhận; 排除 = loại trừ (khả năng, chướng ngại) — ×排斥可能性 → 排除可能性."
  ],
  "usage": "Hay gặp: 受到排斥, 遭到排斥, 排斥外来文化, 互相排斥, 排斥反应.",
  "collo": [
   "受到排斥",
   "排斥他人",
   "排斥外援",
   "出现排斥反应"
  ],
  "ex_zh": "日常运营维护依靠热心玩家的业余支持，商业化受到普遍的排斥。",
  "ex_py": "Rìcháng yùnyíng wéihù yīkào rèxīn wánjiā de yèyú zhīchí, shāngyèhuà shòudào pǔbiàn de páichì.",
  "ex_vn": "Việc vận hành, bảo trì hằng ngày dựa vào sự hỗ trợ ngoài giờ của những người chơi nhiệt tình; thương mại hoá bị bài xích rộng rãi.",
  "exList": [
   {
    "zh": "日常运营维护依靠热心玩家的业余支持，商业化受到普遍的排斥。",
    "vn": "Việc vận hành, bảo trì hằng ngày dựa vào sự hỗ trợ ngoài giờ của những người chơi nhiệt tình; thương mại hoá bị bài xích rộng rãi.",
    "py": "Rìcháng yùnyíng wéihù yīkào rèxīn wánjiā de yèyú zhīchí, shāngyèhuà shòudào pǔbiàn de páichì."
   },
   {
    "zh": "他性格内向，习惯独来独往，所以排斥所有聚会活动。",
    "vn": "Anh ấy hướng nội, quen đi về một mình, nên gạt bỏ mọi buổi tụ tập.",
    "py": "Tā xìnggé nèixiàng, xíguàn dúlái-dúwǎng, suǒyǐ páichì suǒyǒu jùhuì huódòng."
   },
   {
    "zh": "他的不诚实使他受到了全班同学的排斥。",
    "vn": "Sự thiếu trung thực khiến cậu ấy bị cả lớp xa lánh.",
    "py": "Tā de bù chéngshí shǐ tā shòudào le quán bān tóngxué de páichì."
   }
  ],
  "colloFull": [
   {
    "zh": "受到排斥",
    "vn": "bị bài xích",
    "py": "Shòudào páichì"
   },
   {
    "zh": "排斥他人",
    "vn": "gạt bỏ người khác",
    "py": "Páichì tārén"
   },
   {
    "zh": "排斥外援",
    "vn": "khước từ viện trợ bên ngoài",
    "py": "Páichì wàiyuán"
   },
   {
    "zh": "出现排斥反应",
    "vn": "xuất hiện phản ứng đào thải",
    "py": "Chūxiàn páichì fǎnyìng"
   },
   {
    "zh": "互相排斥",
    "vn": "đẩy nhau, loại trừ nhau",
    "py": "Hùxiāng páichì"
   }
  ],
  "patterns": [
   {
    "s": "受到 / 遭到 + (普遍的) + 排斥",
    "m": "bị bài xích"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lúc đầu nhiều người già bài xích thanh toán bằng điện thoại; về sau thấy tiện lợi, ngược lại chẳng muốn dùng tiền mặt nữa.",
    "answer": "起初，不少老人排斥手机支付，后来觉得方便，反倒不想用现金了。",
    "note": "Ôn 起初 (顶石 Bài 12) + 反倒 (顶石 Bài 1).",
    "pair": "起初",
    "answerPy": "Qǐchū, bùshǎo lǎorén páichì shǒujī zhīfù, hòulái juéde fāngbiàn, fǎndào bù xiǎng yòng xiànjīn le."
   },
   {
    "promptLang": "vi",
    "prompt": "Bài xích cái mới chỉ khiến chúng ta ngày càng tụt hậu.",
    "answer": "排斥新事物只会让我们越发落后。",
    "note": "Ôn 越发 (顶石 Bài 2).",
    "pair": "越发",
    "answerPy": "Páichì xīn shìwù zhǐ huì ràng wǒmen yuèfā luòhòu."
   }
  ]
 },
 {
  "n": 16,
  "zh": "趋近",
  "py": "qūjìn",
  "pos": "Động từ",
  "vn": "tiến gần đến, xích lại gần",
  "hv": "xu cận",
  "em": "🎯",
  "lesson": 1,
  "explain": [
   "Định nghĩa của sách (thuật ngữ tâm lý): khuynh hướng tiến gần hoặc chấp nhận một vật kích thích hay tình huống kích thích (接近或接受一种刺激物或刺激情境的倾向). Nghĩa dùng chung: ngày càng tiến gần tới (một trạng thái, một con số). Trong bài: 大众化的互联网生态趋近现实社会 — hệ sinh thái Internet ngày càng giống xã hội thực.",
   "Văn viết. Tân ngữ là trạng thái / giá trị đích: 趋近现实, 趋近于零, 趋近饱和. Gần nghĩa 接近, 趋于 (顶石 Bài 19: 趋于理性) nhưng 趋近 nhấn mạnh quá trình dần dần áp sát."
  ],
  "usage": "Hay gặp: 趋近于零, 趋近现实, 趋近饱和, 无限趋近. Văn viết. (từ mở rộng *)",
  "collo": [
   "趋近于零",
   "趋近现实社会",
   "趋近饱和",
   "无限趋近"
  ],
  "ex_zh": "随着互联网应用的普及，大众化的互联网生态趋近现实社会。",
  "ex_py": "Suízhe hùliánwǎng yìngyòng de pǔjí, dàzhònghuà de hùliánwǎng shēngtài qūjìn xiànshí shèhuì.",
  "ex_vn": "Cùng với sự phổ cập của các ứng dụng Internet, hệ sinh thái Internet đại chúng hoá ngày càng tiến gần xã hội thực.",
  "exList": [
   {
    "zh": "随着互联网应用的普及，大众化的互联网生态趋近现实社会。",
    "vn": "Cùng với sự phổ cập của các ứng dụng Internet, hệ sinh thái Internet đại chúng hoá ngày càng tiến gần xã hội thực.",
    "py": "Suízhe hùliánwǎng yìngyòng de pǔjí, dàzhònghuà de hùliánwǎng shēngtài qūjìn xiànshí shèhuì."
   },
   {
    "zh": "一线城市的手机用户数量已经趋近饱和。",
    "vn": "Số người dùng điện thoại ở các thành phố hạng nhất đã gần bão hoà.",
    "py": "Yīxiàn chéngshì de shǒujī yònghù shùliàng yǐjīng qūjìn bǎohé."
   },
   {
    "zh": "随着时间的推移，这种影响会逐渐趋近于零。",
    "vn": "Theo thời gian, ảnh hưởng này sẽ dần dần tiến gần về không.",
    "py": "Suízhe shíjiān de tuīyí, zhè zhǒng yǐngxiǎng huì zhújiàn qūjìn yú líng."
   }
  ],
  "colloFull": [
   {
    "zh": "趋近于零",
    "vn": "tiến gần về không",
    "py": "Qūjìn yú líng"
   },
   {
    "zh": "趋近现实社会",
    "vn": "tiến gần xã hội thực",
    "py": "Qūjìn xiànshí shèhuì"
   },
   {
    "zh": "趋近饱和",
    "vn": "gần bão hoà",
    "py": "Qūjìn bǎohé"
   },
   {
    "zh": "无限趋近",
    "vn": "tiến gần vô hạn",
    "py": "Wúxiàn qūjìn"
   },
   {
    "zh": "逐渐趋近",
    "vn": "dần dần tiến gần",
    "py": "Zhújiàn qūjìn"
   }
  ],
  "patterns": [
   {
    "s": "趋近（于）+ trạng thái / con số",
    "m": "tiến gần đến …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhiều năm sau, đời sống trên mạng và ngoài đời ngày càng gần nhau, ranh giới giữa hai bên dần mờ đi.",
    "answer": "若干年后，网上的生活与现实生活越来越趋近，两者的界限渐渐模糊了。",
    "note": "Ôn 若干 (từ 7 bài này).",
    "pair": "若干",
    "answerPy": "Ruògān nián hòu, wǎngshang de shēnghuó yǔ xiànshí shēnghuó yuèláiyuè qūjìn, liǎngzhě de jièxiàn jiànjiàn móhu le."
   },
   {
    "promptLang": "vi",
    "prompt": "Thị trường đã gần bão hoà; còn muốn tăng trưởng nhanh nữa thì nói dễ hơn làm.",
    "answer": "市场已经趋近饱和，还想快速增长，谈何容易？",
    "note": "Ôn 谈何容易 (顶石 Bài 9).",
    "pair": "谈何容易",
    "answerPy": "Shìchǎng yǐjīng qūjìn bǎohé, hái xiǎng kuàisù zēngzhǎng, tánhé róngyì?"
   }
  ]
 },
 {
  "n": 17,
  "zh": "驱动",
  "py": "qūdòng",
  "pos": "Động từ",
  "vn": "thúc đẩy, dẫn động; động lực",
  "hv": "khu động",
  "em": "⚙️",
  "lesson": 1,
  "explain": [
   "Dùng ngoại lực tác động làm cho chuyển động (施加外力，使动起来). Nghĩa kỹ thuật: 驱动 (máy móc, phần mềm điều khiển — driver). Nghĩa bóng hay gặp: 利益驱动, 创新驱动. Trong bài: 驱动力已然不同 — động lực (thúc đẩy “miễn phí”) đã khác rồi.",
   "Dạng danh từ: 驱动力 (động lực). Hay đi: 由……驱动, 受……驱动, ……驱动型 (经济 / 增长). Phân biệt: 推动 = thúc đẩy (cho tiến lên, dùng rộng); 驱动 nhấn mạnh nguồn lực bên trong / phía sau làm sự việc vận hành."
  ],
  "usage": "Hay gặp: 驱动力, 利益驱动, 创新驱动, 受……驱动, 驱动程序.",
  "collo": [
   "驱动力",
   "利益驱动",
   "创新驱动",
   "受好奇心驱动"
  ],
  "ex_zh": "免费模式还在继续，但驱动力已然不同。",
  "ex_py": "Miǎnfèi móshì hái zài jìxù, dàn qūdònglì yǐrán bùtóng.",
  "ex_vn": "Mô thức miễn phí vẫn đang tiếp tục, nhưng động lực đằng sau thì đã khác rồi.",
  "exList": [
   {
    "zh": "免费模式还在继续，但驱动力已然不同。",
    "vn": "Mô thức miễn phí vẫn đang tiếp tục, nhưng động lực đằng sau thì đã khác rồi.",
    "py": "Miǎnfèi móshì hái zài jìxù, dàn qūdònglì yǐrán bùtóng."
   },
   {
    "zh": "在利益驱动下，有些商家不惜弄虚作假。",
    "vn": "Bị lợi ích chi phối, có những thương nhân không tiếc gian dối.",
    "py": "Zài lìyì qūdòng xià, yǒuxiē shāngjiā bùxī nòngxū-zuòjiǎ."
   },
   {
    "zh": "这款新车完全由电力驱动，没有任何尾气排放。",
    "vn": "Mẫu xe mới này chạy hoàn toàn bằng điện, không thải ra khí xả nào.",
    "py": "Zhè kuǎn xīn chē wánquán yóu diànlì qūdòng, méiyǒu rènhé wěiqì páifàng."
   }
  ],
  "colloFull": [
   {
    "zh": "驱动力",
    "vn": "động lực",
    "py": "Qūdònglì"
   },
   {
    "zh": "利益驱动",
    "vn": "bị lợi ích chi phối",
    "py": "Lìyì qūdòng"
   },
   {
    "zh": "创新驱动",
    "vn": "lấy đổi mới sáng tạo làm động lực",
    "py": "Chuàngxīn qūdòng"
   },
   {
    "zh": "受好奇心驱动",
    "vn": "bị thôi thúc bởi tò mò",
    "py": "Shòu hàoqíxīn qūdòng"
   },
   {
    "zh": "驱动程序",
    "vn": "trình điều khiển (driver)",
    "py": "Qūdòng chéngxù"
   }
  ],
  "patterns": [
   {
    "s": "由 / 受 + N + 驱动",
    "m": "được / bị … thúc đẩy"
   },
   {
    "s": "……的驱动力",
    "m": "động lực của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nói đến cùng, động lực của mọi “miễn phí” chẳng qua là muốn giữ chân người dùng.",
    "answer": "说到底，一切“免费”的驱动力无非是想留住用户。",
    "note": "Ôn 说到底 (顶石 Bài 6) + 无非 (顶石 Bài 3).",
    "pair": "无非",
    "answerPy": "Shuō dàodǐ, yíqiè “miǎnfèi” de qūdònglì wúfēi shì xiǎng liúzhù yònghù."
   },
   {
    "promptLang": "vi",
    "prompt": "Học tập do hứng thú thúc đẩy thường bền bỉ hơn học tập do áp lực thúc đẩy.",
    "answer": "由兴趣驱动的学习，往往比由压力驱动的学习更持久。",
    "note": "So sánh 由A驱动 / 由B驱动.",
    "pair": "由……驱动",
    "answerPy": "Yóu xìngqù qūdòng de xuéxí, wǎngwǎng bǐ yóu yālì qūdòng de xuéxí gèng chíjiǔ."
   }
  ]
 },
 {
  "n": 18,
  "zh": "取代",
  "py": "qǔdài",
  "pos": "Động từ",
  "vn": "thay thế, thế chỗ",
  "hv": "thủ đại",
  "em": "🔁",
  "lesson": 1,
  "explain": [
   "Lật đổ người khác hoặc loại bỏ sự vật cùng loại để tự mình chiếm vị trí đó (推翻他人或排除同类的事物而自己代替其位置). Trong bài: 所谓“互联网营销”取代了原来的乌托邦理想 — cái gọi là “marketing Internet” đã thay thế lý tưởng không tưởng ban đầu.",
   "Phân biệt: 取代 = cái mới chiếm hẳn vị trí của cái cũ (thường lâu dài, không thể đảo ngược); 代替 = làm thay (có thể tạm thời: 我代替他去开会); 替换 = thay (bộ phận, người) bằng cái khác. 取代……的位置 / 地位 là cụm cố định (xem 趁热打铁 二, câu 5). Thành ngữ: 取而代之 (顶石 Bài 11)."
  ],
  "usage": "Hay gặp: 取代……的位置 / 地位, 被……取代, 无法取代, 难以取代.",
  "collo": [
   "取代人工",
   "无法取代",
   "被机器取代",
   "取代……的地位"
  ],
  "ex_zh": "所谓“互联网营销”取代了原来的乌托邦理想，从营销角度维持“免费”的形式。",
  "ex_py": "Suǒwèi “hùliánwǎng yíngxiāo” qǔdài le yuánlái de wūtuōbāng lǐxiǎng, cóng yíngxiāo jiǎodù wéichí “miǎnfèi” de xíngshì.",
  "ex_vn": "Cái gọi là “marketing Internet” đã thay thế lý tưởng không tưởng ban đầu, duy trì hình thức “miễn phí” từ góc độ tiếp thị.",
  "exList": [
   {
    "zh": "所谓“互联网营销”取代了原来的乌托邦理想，从营销角度维持“免费”的形式。",
    "vn": "Cái gọi là “marketing Internet” đã thay thế lý tưởng không tưởng ban đầu, duy trì hình thức “miễn phí” từ góc độ tiếp thị.",
    "py": "Suǒwèi “hùliánwǎng yíngxiāo” qǔdài le yuánlái de wūtuōbāng lǐxiǎng, cóng yíngxiāo jiǎodù wéichí “miǎnfèi” de xíngshì."
   },
   {
    "zh": "很多人担心，自己的工作迟早会被人工智能取代。",
    "vn": "Nhiều người lo sớm muộn công việc của mình sẽ bị trí tuệ nhân tạo thay thế.",
    "py": "Hěn duō rén dānxīn, zìjǐ de gōngzuò chízǎo huì bèi réngōng zhìnéng qǔdài."
   },
   {
    "zh": "在她心里，老家的味道是任何美食都无法取代的。",
    "vn": "Trong lòng cô ấy, hương vị quê nhà là thứ mà bất kỳ món ngon nào cũng không thay thế được.",
    "py": "Zài tā xīnli, lǎojiā de wèidào shì rènhé měishí dōu wúfǎ qǔdài de."
   }
  ],
  "colloFull": [
   {
    "zh": "取代人工",
    "vn": "thay thế lao động người",
    "py": "Qǔdài réngōng"
   },
   {
    "zh": "无法取代",
    "vn": "không thể thay thế",
    "py": "Wúfǎ qǔdài"
   },
   {
    "zh": "被机器取代",
    "vn": "bị máy móc thay thế",
    "py": "Bèi jīqì qǔdài"
   },
   {
    "zh": "取代……的地位",
    "vn": "chiếm chỗ của …",
    "py": "Qǔdài…… de dìwèi"
   },
   {
    "zh": "逐渐取代",
    "vn": "dần dần thay thế",
    "py": "Zhújiàn qǔdài"
   }
  ],
  "patterns": [
   {
    "s": "A 取代（了）B",
    "m": "A thay thế B"
   },
   {
    "s": "被……取代",
    "m": "bị … thay thế"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Điện thoại thông minh gần như đã thay thế máy ảnh, đồng hồ báo thức và cả bản đồ giấy.",
    "answer": "智能手机几乎取代了相机、闹钟乃至纸质地图。",
    "note": "Ôn 乃至 (顶石 Bài 2).",
    "pair": "乃至",
    "answerPy": "Zhìnéng shǒujī jīhū qǔdài le xiàngjī, nàozhōng nǎizhì zhǐzhì dìtú."
   },
   {
    "promptLang": "vi",
    "prompt": "Máy móc có thể thay thế sức lao động, nhưng thay thế được trái tim con người thì nói dễ hơn làm.",
    "answer": "机器可以取代人力，可要取代人心，谈何容易。",
    "note": "Ôn 谈何容易 (顶石 Bài 9).",
    "pair": "谈何容易",
    "answerPy": "Jīqì kěyǐ qǔdài rénlì, kě yào qǔdài rénxīn, tánhé róngyì."
   }
  ]
 },
 {
  "n": 19,
  "zh": "标配",
  "py": "biāopèi",
  "pos": "Danh từ",
  "vn": "cấu hình tiêu chuẩn; thứ “phải có”",
  "hv": "tiêu phối",
  "em": "📦",
  "lesson": 1,
  "explain": [
   "Viết tắt của 标准配置. Sách: trang bị chung, cơ bản, đạt chuẩn tối thiểu; cũng chỉ cấu hình tiêu chuẩn. Nghĩa mở rộng rất hay gặp trên báo: thứ ai/cái gì cũng có, coi là đương nhiên. Trong bài: 广告收入成为了互联网企业的标配 — thu nhập quảng cáo trở thành thứ “doanh nghiệp Internet nào cũng có”.",
   "Đối lập: 高配 (cấu hình cao), 低配, 选配 (tuỳ chọn). Khẩu ngữ mạng: ……是……的标配 — X là “đồ không thể thiếu” của Y (手机是年轻人的标配). Tiếng Việt: “trang bị tiêu chuẩn”, “thứ phải có”, “combo mặc định”."
  ],
  "usage": "Hay gặp: ……成为……的标配, 标配 + 设备, 标配 / 高配 / 低配. (từ mở rộng *)",
  "collo": [
   "成为标配",
   "年轻人的标配",
   "标配版本",
   "行业标配"
  ],
  "ex_zh": "而此时的“免费”已经不是愤世嫉俗的反商业化，广告收入成为了互联网企业的标配。",
  "ex_py": "Ér cǐshí de “miǎnfèi” yǐjīng bú shì fènshì-jísú de fǎn shāngyèhuà, guǎnggào shōurù chéngwéi le hùliánwǎng qǐyè de biāopèi.",
  "ex_vn": "Mà “miễn phí” lúc này không còn là sự chống thương mại hoá đầy phẫn uất nữa; thu nhập quảng cáo đã trở thành trang bị tiêu chuẩn của doanh nghiệp Internet.",
  "exList": [
   {
    "zh": "而此时的“免费”已经不是愤世嫉俗的反商业化，广告收入成为了互联网企业的标配。",
    "vn": "Mà “miễn phí” lúc này không còn là sự chống thương mại hoá đầy phẫn uất nữa; thu nhập quảng cáo đã trở thành trang bị tiêu chuẩn của doanh nghiệp Internet.",
    "py": "Ér cǐshí de “miǎnfèi” yǐjīng bú shì fènshì-jísú de fǎn shāngyèhuà, guǎnggào shōurù chéngwéi le hùliánwǎng qǐyè de biāopèi."
   },
   {
    "zh": "如今，无线网络几乎成了咖啡馆的标配。",
    "vn": "Ngày nay, wifi gần như đã thành thứ quán cà phê nào cũng phải có.",
    "py": "Rújīn, wúxiàn wǎngluò jīhū chéng le kāfēiguǎn de biāopèi."
   },
   {
    "zh": "这款车的标配版本就有倒车影像，不用另外加钱。",
    "vn": "Bản tiêu chuẩn của mẫu xe này đã có camera lùi, không phải trả thêm.",
    "py": "Zhè kuǎn chē de biāopèi bǎnběn jiù yǒu dàochē yǐngxiàng, búyòng lìngwài jiā qián."
   }
  ],
  "colloFull": [
   {
    "zh": "成为标配",
    "vn": "trở thành thứ phải có",
    "py": "Chéngwéi biāopèi"
   },
   {
    "zh": "年轻人的标配",
    "vn": "đồ “phải có” của giới trẻ",
    "py": "Niánqīngrén de biāopèi"
   },
   {
    "zh": "标配版本",
    "vn": "phiên bản tiêu chuẩn",
    "py": "Biāopèi bǎnběn"
   },
   {
    "zh": "行业标配",
    "vn": "chuẩn chung của ngành",
    "py": "Hángyè biāopèi"
   },
   {
    "zh": "高配与标配",
    "vn": "bản cao cấp và bản tiêu chuẩn",
    "py": "Gāopèi yǔ biāopèi"
   }
  ],
  "patterns": [
   {
    "s": "A 成为（了）B 的标配",
    "m": "A trở thành thứ B nào cũng có"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đối với dân văn phòng, cà phê buổi sáng gần như đã là “đồ phải có”, khó trách tiệm cà phê mở khắp phố.",
    "answer": "对上班族来说，早上一杯咖啡几乎成了标配，难怪咖啡店开得满街都是。",
    "note": "Ôn 难怪 (điểm 6 bài này).",
    "pair": "难怪",
    "answerPy": "Duì shàngbānzú láishuō, zǎoshang yì bēi kāfēi jīhū chéng le biāopèi, nánguài kāfēidiàn kāi de mǎn jiē dōu shì."
   },
   {
    "promptLang": "vi",
    "prompt": "Đồ được gọi là “phải có”, có khi chẳng qua là chiêu quảng cáo của nhà buôn mà thôi.",
    "answer": "所谓的“标配”，有时只是商家的广告手段而已。",
    "note": "Ôn 所谓的……只是……而已 (顶石 Bài 17).",
    "pair": "所谓的……而已",
    "answerPy": "Suǒwèi de “biāopèi”, yǒushí zhǐshì shāngjiā de guǎnggào shǒuduàn éryǐ."
   }
  ]
 },
 {
  "n": 20,
  "zh": "涉足",
  "py": "shèzú",
  "pos": "Động từ",
  "vn": "đặt chân vào, dấn thân vào (lĩnh vực)",
  "hv": "thiệp túc",
  "em": "👣",
  "lesson": 1,
  "explain": [
   "Bước vào một môi trường hay phạm vi nào đó (指进入某种环境或范围). Nghĩa đen: lội chân (涉 = lội). Trong bài: 无需深度涉足互联网企业的业务 — (nhà quảng cáo) không cần can dự sâu vào nghiệp vụ của doanh nghiệp Internet.",
   "Lưu ý sách in thiếu pinyin (chỉ in “shè”) — đọc đúng: shèzú. Tân ngữ là lĩnh vực / ngành / chốn: 涉足房地产, 涉足影视圈, 很少涉足. Văn viết; khẩu ngữ nói 进入, 做. (Ví dụ điểm ngữ pháp 2 của sách viết 涉入 — nghĩa tương tự.)"
  ],
  "usage": "Hay gặp: 涉足 + 领域 / 行业 / 市场, 首次涉足, 很少涉足, 深度涉足. (từ mở rộng *)",
  "collo": [
   "涉足房地产",
   "涉足影视圈",
   "首次涉足",
   "很少涉足"
  ],
  "ex_zh": "广告收入的优势在于，无需深度涉足互联网企业的业务，可以单纯从流量中产生收益。",
  "ex_py": "Guǎnggào shōurù de yōushì zàiyú, wúxū shēndù shèzú hùliánwǎng qǐyè de yèwù, kěyǐ dānchún cóng liúliàng zhōng chǎnshēng shōuyì.",
  "ex_vn": "Ưu thế của thu nhập quảng cáo là không cần can dự sâu vào nghiệp vụ của doanh nghiệp Internet, có thể thu lợi đơn thuần từ lưu lượng truy cập.",
  "exList": [
   {
    "zh": "广告收入的优势在于，无需深度涉足互联网企业的业务，可以单纯从流量中产生收益。",
    "vn": "Ưu thế của thu nhập quảng cáo là không cần can dự sâu vào nghiệp vụ của doanh nghiệp Internet, có thể thu lợi đơn thuần từ lưu lượng truy cập.",
    "py": "Guǎnggào shōurù de yōushì zàiyú, wúxū shēndù shèzú hùliánwǎng qǐyè de yèwù, kěyǐ dānchún cóng liúliàng zhōng chǎnshēng shōuyì."
   },
   {
    "zh": "这家手机公司近年来开始涉足汽车行业。",
    "vn": "Mấy năm gần đây công ty điện thoại này bắt đầu lấn sân sang ngành ô tô.",
    "py": "Zhè jiā shǒujī gōngsī jìnnián lái kāishǐ shèzú qìchē hángyè."
   },
   {
    "zh": "这片原始森林很少有人涉足。",
    "vn": "Cánh rừng nguyên sinh này rất ít người đặt chân đến.",
    "py": "Zhè piàn yuánshǐ sēnlín hěn shǎo yǒu rén shèzú."
   }
  ],
  "colloFull": [
   {
    "zh": "涉足房地产",
    "vn": "lấn sân sang bất động sản",
    "py": "Shèzú fángdìchǎn"
   },
   {
    "zh": "涉足影视圈",
    "vn": "bước chân vào làng phim",
    "py": "Shèzú yǐngshìquān"
   },
   {
    "zh": "首次涉足",
    "vn": "lần đầu đặt chân vào",
    "py": "Shǒucì shèzú"
   },
   {
    "zh": "很少涉足",
    "vn": "ít khi lui tới",
    "py": "Hěn shǎo shèzú"
   },
   {
    "zh": "深度涉足",
    "vn": "can dự sâu",
    "py": "Shēndù shèzú"
   }
  ],
  "patterns": [
   {
    "s": "涉足 + lĩnh vực / ngành",
    "m": "dấn chân vào …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lần đầu đặt chân vào lĩnh vực đầu tư, chi bằng cứ bắt đầu từ số tiền nhỏ.",
    "answer": "第一次涉足投资领域，不妨先从小钱开始。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨",
    "answerPy": "Dì yī cì shèzú tóuzī lǐngyù, bùfáng xiān cóng xiǎoqián kāishǐ."
   },
   {
    "promptLang": "vi",
    "prompt": "Công ty này lấn sân quá nhiều ngành, đến mức ngành chính cũng không lo nổi.",
    "answer": "这家公司涉足的行业太多，以致连主业都顾不上了。",
    "note": "Ôn 以致 (顶石 Bài 5).",
    "pair": "以致",
    "answerPy": "Zhè jiā gōngsī shèzú de hángyè tài duō, yǐzhì lián zhǔyè dōu gùbushàng le."
   }
  ]
 },
 {
  "n": 21,
  "zh": "微薄",
  "py": "wēibó",
  "pos": "Tính từ",
  "vn": "ít ỏi, nhỏ nhoi, còm cõi",
  "hv": "vi bạc",
  "em": "🪙",
  "lesson": 1,
  "explain": [
   "Nhỏ bé, mỏng manh; số lượng ít (微小单薄；数量少). Thường nói về thu nhập, lợi nhuận, sức lực: 微薄的收入, 微薄的利润, 尽一份微薄之力. Trong bài: 靠微薄的广告收益维持经营 — dựa vào khoản thu quảng cáo ít ỏi để duy trì kinh doanh.",
   "Bẫy Hán Việt: “bạc” ở đây là 薄 (mỏng), không phải tiền bạc, cũng không phải “bạc bẽo”. 微薄之力 là cách nói khiêm tốn về đóng góp của mình (chút sức mọn). Pinyin: 薄 trong từ ghép văn viết đọc bó, không đọc báo."
  ],
  "usage": "Hay gặp: 微薄的收入 / 工资 / 利润, 尽一份微薄之力 (khiêm tốn). (từ mở rộng *)",
  "collo": [
   "微薄的收入",
   "微薄的利润",
   "微薄之力",
   "工资微薄"
  ],
  "ex_zh": "然而绝大部分互联网企业都不能靠微薄的广告收益维持经营。",
  "ex_py": "Rán'ér jué dà bùfen hùliánwǎng qǐyè dōu bù néng kào wēibó de guǎnggào shōuyì wéichí jīngyíng.",
  "ex_vn": "Thế nhưng tuyệt đại đa số doanh nghiệp Internet không thể dựa vào khoản thu quảng cáo ít ỏi để duy trì kinh doanh.",
  "exList": [
   {
    "zh": "然而绝大部分互联网企业都不能靠微薄的广告收益维持经营。",
    "vn": "Thế nhưng tuyệt đại đa số doanh nghiệp Internet không thể dựa vào khoản thu quảng cáo ít ỏi để duy trì kinh doanh.",
    "py": "Rán'ér jué dà bùfen hùliánwǎng qǐyè dōu bù néng kào wēibó de guǎnggào shōuyì wéichí jīngyíng."
   },
   {
    "zh": "她靠微薄的工资，供两个弟弟读完了大学。",
    "vn": "Chị ấy dựa vào đồng lương còm, nuôi hai em trai học hết đại học.",
    "py": "Tā kào wēibó de gōngzī, gòng liǎng ge dìdi dúwán le dàxué."
   },
   {
    "zh": "能为家乡的建设尽一份微薄之力，我感到很荣幸。",
    "vn": "Được góp chút sức mọn cho việc xây dựng quê hương, tôi thấy rất vinh dự.",
    "py": "Néng wèi jiāxiāng de jiànshè jìn yí fèn wēibó zhī lì, wǒ gǎndào hěn róngxìng."
   }
  ],
  "colloFull": [
   {
    "zh": "微薄的收入",
    "vn": "thu nhập ít ỏi",
    "py": "Wēibó de shōurù"
   },
   {
    "zh": "微薄的利润",
    "vn": "lợi nhuận mỏng",
    "py": "Wēibó de lìrùn"
   },
   {
    "zh": "微薄之力",
    "vn": "chút sức mọn",
    "py": "Wēibó zhī lì"
   },
   {
    "zh": "工资微薄",
    "vn": "lương còm",
    "py": "Gōngzī wēibó"
   },
   {
    "zh": "收益微薄",
    "vn": "thu được chẳng bao nhiêu",
    "py": "Shōuyì wēibó"
   }
  ],
  "patterns": [
   {
    "s": "靠微薄的 + 收入 / 工资 + V",
    "m": "dựa vào đồng thu nhập ít ỏi …"
   },
   {
    "s": "尽一份微薄之力",
    "m": "góp chút sức mọn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lợi nhuận mỏng như vậy mà vẫn kiên trì mở quán, có thể nói ông chủ thật sự yêu nghề.",
    "answer": "利润这么微薄还坚持开店，老板可谓是真爱这一行。",
    "note": "Ôn 可谓是 (顶石 Bài 3).",
    "pair": "可谓是",
    "answerPy": "Lìrùn zhème wēibó hái jiānchí kāi diàn, lǎobǎn kěwèi shì zhēn ài zhè yì háng."
   },
   {
    "promptLang": "vi",
    "prompt": "Dù đồng lương ít ỏi, bà vẫn đều đặn quyên góp cho trẻ em vùng núi mỗi tháng.",
    "answer": "纵然工资微薄，她也每个月给山区的孩子捐款。",
    "note": "Ôn 纵然……也…… (顶石 Bài 4).",
    "pair": "纵然",
    "answerPy": "Zòngrán gōngzī wēibó, tā yě měi ge yuè gěi shānqū de háizi juānkuǎn."
   }
  ]
 },
 {
  "n": 22,
  "zh": "亏损",
  "py": "kuīsǔn",
  "pos": "Động từ",
  "vn": "thua lỗ, lỗ vốn",
  "hv": "khuy tổn",
  "em": "📉",
  "lesson": 1,
  "explain": [
   "Chi vượt quá thu; lỗ (支出超过收入；亏折). Trong bài: 大规模亏损却又欣欣向荣的企业群体 — cả một nhóm doanh nghiệp lỗ quy mô lớn mà vẫn phát đạt.",
   "Vừa là động từ (公司亏损了三亿) vừa là danh từ (扭转亏损 — xoay chuyển tình trạng lỗ). Trái nghĩa: 盈利 (có lãi). Tiếng Việt: “thua lỗ”, “làm ăn lỗ”; “khuy tổn” không dùng."
  ],
  "usage": "Hay gặp: 连年亏损, 严重亏损, 亏损……元, 扭亏为盈 (chuyển lỗ thành lãi).",
  "collo": [
   "连年亏损",
   "严重亏损",
   "扭转亏损",
   "亏损上亿"
  ],
  "ex_zh": "人类经济活动中首次出现了大规模亏损却又欣欣向荣的企业群体。",
  "ex_py": "Rénlèi jīngjì huódòng zhōng shǒucì chūxiàn le dà guīmó kuīsǔn què yòu xīnxīn-xiàngróng de qǐyè qúntǐ.",
  "ex_vn": "Trong hoạt động kinh tế của loài người, lần đầu tiên xuất hiện một nhóm doanh nghiệp lỗ quy mô lớn mà vẫn phát triển rực rỡ.",
  "exList": [
   {
    "zh": "人类经济活动中首次出现了大规模亏损却又欣欣向荣的企业群体。",
    "vn": "Trong hoạt động kinh tế của loài người, lần đầu tiên xuất hiện một nhóm doanh nghiệp lỗ quy mô lớn mà vẫn phát triển rực rỡ.",
    "py": "Rénlèi jīngjì huódòng zhōng shǒucì chūxiàn le dà guīmó kuīsǔn què yòu xīnxīn-xiàngróng de qǐyè qúntǐ."
   },
   {
    "zh": "这家工厂连年亏损，最后只好宣布破产。",
    "vn": "Nhà máy này lỗ nhiều năm liền, cuối cùng đành tuyên bố phá sản.",
    "py": "Zhè jiā gōngchǎng liánnián kuīsǔn, zuìhòu zhǐhǎo xuānbù pòchǎn."
   },
   {
    "zh": "由于原材料涨价，不少小厂今年都出现了亏损。",
    "vn": "Do nguyên liệu tăng giá, năm nay không ít xưởng nhỏ đều bị lỗ.",
    "py": "Yóuyú yuáncáiliào zhǎngjià, bùshǎo xiǎo chǎng jīnnián dōu chūxiàn le kuīsǔn."
   }
  ],
  "colloFull": [
   {
    "zh": "连年亏损",
    "vn": "lỗ liên tục nhiều năm",
    "py": "Liánnián kuīsǔn"
   },
   {
    "zh": "严重亏损",
    "vn": "lỗ nặng",
    "py": "Yánzhòng kuīsǔn"
   },
   {
    "zh": "扭转亏损",
    "vn": "xoay chuyển tình trạng lỗ",
    "py": "Niǔzhuǎn kuīsǔn"
   },
   {
    "zh": "亏损上亿",
    "vn": "lỗ hơn trăm triệu",
    "py": "Kuīsǔn shàng yì"
   },
   {
    "zh": "扭亏为盈",
    "vn": "chuyển lỗ thành lãi",
    "py": "Niǔkuī-wéiyíng"
   }
  ],
  "patterns": [
   {
    "s": "（连年 / 严重）亏损",
    "m": "lỗ (liên tục / nặng)"
   },
   {
    "s": "扭亏为盈",
    "m": "chuyển lỗ thành lãi"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lỗ liên tục ba năm mà còn muốn mở rộng quy mô, việc gì phải khổ thế?",
    "answer": "连续三年亏损还想扩大规模，何苦呢？",
    "note": "Ôn 何苦 (顶石 Bài 3).",
    "pair": "何苦",
    "answerPy": "Liánxù sān nián kuīsǔn hái xiǎng kuòdà guīmó, hékǔ ne?"
   },
   {
    "promptLang": "vi",
    "prompt": "Công ty lỗ nặng, đến lương nhân viên còn không trả nổi, chứ đừng nói tiền thưởng.",
    "answer": "公司严重亏损，连员工工资都发不出来，更不用说奖金了。",
    "note": "Ôn 连……也/都……，更不用说…… (顶石 Bài 5).",
    "pair": "更不用说",
    "answerPy": "Gōngsī yánzhòng kuīsǔn, lián yuángōng gōngzī dōu fā bu chūlai, gèng búyòng shuō jiǎngjīn le."
   }
  ]
 },
 {
  "n": 23,
  "zh": "烧钱",
  "py": "shāo qián",
  "pos": "Động từ",
  "vn": "“đốt tiền”, vung tiền",
  "hv": "thiêu tiền",
  "em": "🔥",
  "lesson": 1,
  "explain": [
   "Sách: tiêu tiền nhiều và nhanh như đốt bằng lửa; cũng chỉ bỏ ra lượng vốn lớn bất kể lợi nhuận thu về. Ví dụ sách: 他拍这部电影，可烧了不少钱 — làm bộ phim này anh ấy “đốt” không ít tiền. Trong bài: 烧钱获客 — đốt tiền để giành khách.",
   "Là cụm động – tân (离合): có thể chen vào giữa — 烧了不少钱, 烧掉几个亿. Khẩu ngữ, báo kinh tế rất hay dùng: 烧钱模式, 烧钱大战, 烧不起. Tiếng Việt kinh tế cũng nói “đốt tiền” — khớp nghĩa."
  ],
  "usage": "Hay gặp: 烧钱获客, 烧钱大战, 烧钱模式, 烧了不少钱, 烧不起. Khẩu ngữ / báo chí. (từ mở rộng *)",
  "collo": [
   "烧钱获客",
   "烧钱大战",
   "烧钱模式",
   "烧了不少钱"
  ],
  "ex_zh": "以金钱换时间，以时间换规模，烧钱获客、规模为王。",
  "ex_py": "Yǐ jīnqián huàn shíjiān, yǐ shíjiān huàn guīmó, shāo qián huòkè, guīmó wéi wáng.",
  "ex_vn": "Lấy tiền đổi thời gian, lấy thời gian đổi quy mô — đốt tiền giành khách, quy mô là vua.",
  "exList": [
   {
    "zh": "以金钱换时间，以时间换规模，烧钱获客、规模为王。",
    "vn": "Lấy tiền đổi thời gian, lấy thời gian đổi quy mô — đốt tiền giành khách, quy mô là vua.",
    "py": "Yǐ jīnqián huàn shíjiān, yǐ shíjiān huàn guīmó, shāo qián huòkè, guīmó wéi wáng."
   },
   {
    "zh": "他拍这部电影，可烧了不少钱。",
    "vn": "Làm bộ phim này, anh ấy đã “đốt” không ít tiền.",
    "py": "Tā pāi zhè bù diànyǐng, kě shāo le bùshǎo qián."
   },
   {
    "zh": "几家打车软件打起了烧钱大战，乘客一时间享受到了不少优惠。",
    "vn": "Mấy ứng dụng gọi xe lao vào cuộc chiến đốt tiền, hành khách trong một thời gian được hưởng không ít ưu đãi.",
    "py": "Jǐ jiā dǎchē ruǎnjiàn dǎqǐ le shāo qián dàzhàn, chéngkè yìshíjiān xiǎngshòu dào le bùshǎo yōuhuì."
   }
  ],
  "colloFull": [
   {
    "zh": "烧钱获客",
    "vn": "đốt tiền giành khách",
    "py": "Shāo qián huòkè"
   },
   {
    "zh": "烧钱大战",
    "vn": "cuộc chiến đốt tiền",
    "py": "Shāo qián dàzhàn"
   },
   {
    "zh": "烧钱模式",
    "vn": "mô hình đốt tiền",
    "py": "Shāo qián móshì"
   },
   {
    "zh": "烧了不少钱",
    "vn": "tốn không ít tiền",
    "py": "Shāo le bùshǎo qián"
   },
   {
    "zh": "烧不起",
    "vn": "không đủ tiền để đốt",
    "py": "Shāo bu qǐ"
   }
  ],
  "patterns": [
   {
    "s": "烧了 + (不少 / 几个亿) + 钱",
    "m": "đốt bao nhiêu tiền"
   },
   {
    "s": "烧钱 + V (获客 / 抢市场)",
    "m": "đốt tiền để …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Công ty nhỏ không đủ tiền để đốt; một khi dòng vốn đứt là chỉ có đóng cửa.",
    "answer": "小公司烧不起钱，资金链一断，只能关门了。",
    "note": "Bổ ngữ khả năng 烧不起.",
    "pair": "烧不起",
    "answerPy": "Xiǎo gōngsī shāo bu qǐ qián, zījīnliàn yí duàn, zhǐnéng guānmén le."
   },
   {
    "promptLang": "vi",
    "prompt": "Cuộc chiến đốt tiền ấy nhìn thì náo nhiệt, thực ra cuối cùng ai trả tiền?",
    "answer": "那场烧钱大战看似热闹，实则最后谁来买单？",
    "note": "Ôn 看似 (顶石 Bài 12).",
    "pair": "看似",
    "answerPy": "Nà chǎng shāo qián dàzhàn kànsì rènao, shízé zuìhòu shuí lái mǎidān?"
   }
  ]
 },
 {
  "n": 24,
  "zh": "反常",
  "py": "fǎncháng",
  "pos": "Tính từ",
  "vn": "khác thường, bất thường",
  "hv": "phản thường",
  "em": "❗",
  "lesson": 1,
  "explain": [
   "Khác với tình hình bình thường (跟正常的情况不同). Trong bài: 此时的互联网免费，是“资本请客”的白吃白喝，着实有点反常 — “miễn phí” lúc này là ăn uống chùa do tư bản bao, quả thật hơi bất thường.",
   "Theo 词语搭配: 表现反常, 举动反常, 情绪反常, 态度反常, 反常的反应; thời tiết: 气候反常. Tiếng Việt “phản thường” ít dùng — dịch “bất thường”, “khác thường”. Phân biệt: 异常 = hết sức, khác thường (còn làm phó từ: 异常激动); 反常 chỉ là tính từ / vị ngữ."
  ],
  "usage": "Hay gặp: 举动 / 表现 / 情绪 / 态度 + 反常, 气候反常, 反常现象.",
  "collo": [
   "举动反常",
   "情绪反常",
   "态度反常",
   "气候反常"
  ],
  "ex_zh": "此时的互联网免费，是“资本请客”的白吃白喝，着实有点反常。",
  "ex_py": "Cǐshí de hùliánwǎng miǎnfèi, shì “zīběn qǐngkè” de báichī-báihē, zhuóshí yǒudiǎn fǎncháng.",
  "ex_vn": "“Miễn phí” trên Internet lúc này là ăn uống chùa do “tư bản mời khách”, quả thật có phần bất thường.",
  "exList": [
   {
    "zh": "此时的互联网免费，是“资本请客”的白吃白喝，着实有点反常。",
    "vn": "“Miễn phí” trên Internet lúc này là ăn uống chùa do “tư bản mời khách”, quả thật có phần bất thường.",
    "py": "Cǐshí de hùliánwǎng miǎnfèi, shì “zīběn qǐngkè” de báichī-báihē, zhuóshí yǒudiǎn fǎncháng."
   },
   {
    "zh": "这几天他的举动很反常。",
    "vn": "Mấy hôm nay hành động của anh ấy rất khác thường.",
    "py": "Zhè jǐ tiān tā de jǔdòng hěn fǎncháng."
   },
   {
    "zh": "今年气候反常，南方大旱，北方大涝。",
    "vn": "Năm nay thời tiết thất thường, miền Nam hạn nặng, miền Bắc úng lụt.",
    "py": "Jīnnián qìhòu fǎncháng, nánfāng dà hàn, běifāng dà lào."
   }
  ],
  "colloFull": [
   {
    "zh": "举动反常",
    "vn": "hành động khác thường",
    "py": "Jǔdòng fǎncháng"
   },
   {
    "zh": "情绪反常",
    "vn": "tâm trạng bất thường",
    "py": "Qíngxù fǎncháng"
   },
   {
    "zh": "态度反常",
    "vn": "thái độ khác lạ",
    "py": "Tàidu fǎncháng"
   },
   {
    "zh": "气候反常",
    "vn": "thời tiết thất thường",
    "py": "Qìhòu fǎncháng"
   },
   {
    "zh": "反常的反应",
    "vn": "phản ứng bất thường",
    "py": "Fǎncháng de fǎnyìng"
   }
  ],
  "patterns": [
   {
    "s": "……（着实）有点反常",
    "m": "… quả thật hơi bất thường"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thằng bé vốn nghịch ngợm, hôm nay lại ngồi yên đọc sách — khác thường quá, chắc là có chuyện gì rồi.",
    "answer": "这孩子平时那么调皮，今天却安安静静地看书，太反常了，八成是出了什么事。",
    "note": "八成 = tám phần, chắc là (khẩu ngữ).",
    "pair": "八成",
    "answerPy": "Zhè háizi píngshí nàme tiáopí, jīntiān què ān'ān-jìngjìng de kànshū, tài fǎncháng le, bāchéng shì chū le shénme shì."
   },
   {
    "promptLang": "vi",
    "prompt": "Theo lẽ thường, sản phẩm tốt thì không cần quảng cáo rầm rộ; quảng cáo quá đà ngược lại có hơi bất thường.",
    "answer": "按说好产品用不着大做广告，广告做得太过分，反倒有点反常。",
    "note": "Ôn 按说 + 反倒 (顶石 Bài 1).",
    "pair": "按说",
    "answerPy": "Ànshuō hǎo chǎnpǐn yòngbuzháo dà zuò guǎnggào, guǎnggào zuò de tài guòfèn, fǎndào yǒudiǎn fǎncháng."
   }
  ]
 },
 {
  "n": 25,
  "zh": "幸运儿",
  "py": "xìngyùn'ér",
  "pos": "Danh từ",
  "vn": "người may mắn, đứa con cưng của số phận",
  "hv": "hạnh vận nhi",
  "em": "🍀",
  "lesson": 1,
  "explain": [
   "Người may mắn (幸运的人). Trong bài dùng nhân hoá: 互联网是时代的幸运儿 — Internet là “đứa con may mắn” của thời đại (gặp đúng lúc tiền rẻ, vốn dồi dào).",
   "儿 ở đây là âm tiết độc lập (ér), không phải 儿化: đọc xìngyùn'ér. Hay gặp: 时代的幸运儿, 命运的幸运儿, 成为幸运儿 (trúng thưởng)."
  ],
  "usage": "Hay gặp: 时代的幸运儿, 成为幸运儿, 少数幸运儿. (từ mở rộng *)",
  "collo": [
   "时代的幸运儿",
   "成为幸运儿",
   "少数幸运儿",
   "抽中的幸运儿"
  ],
  "ex_zh": "互联网是时代的幸运儿，赶上了各国政府超发货币的饕餮盛宴。",
  "ex_py": "Hùliánwǎng shì shídài de xìngyùn'ér, gǎnshang le ge guó zhèngfǔ chāofā huòbì de tāotiè shèngyàn.",
  "ex_vn": "Internet là đứa con may mắn của thời đại, bắt kịp “bữa đại tiệc” in tiền quá mức của chính phủ các nước.",
  "exList": [
   {
    "zh": "互联网是时代的幸运儿，赶上了各国政府超发货币的饕餮盛宴。",
    "vn": "Internet là đứa con may mắn của thời đại, bắt kịp “bữa đại tiệc” in tiền quá mức của chính phủ các nước.",
    "py": "Hùliánwǎng shì shídài de xìngyùn'ér, gǎnshang le ge guó zhèngfǔ chāofā huòbì de tāotiè shèngyàn."
   },
   {
    "zh": "主持人宣布，今晚的幸运儿将获得一部新手机。",
    "vn": "Người dẫn chương trình tuyên bố người may mắn tối nay sẽ nhận một chiếc điện thoại mới.",
    "py": "Zhǔchírén xuānbù, jīnwǎn de xìngyùn'ér jiāng huòdé yí bù xīn shǒujī."
   },
   {
    "zh": "能在毕业前就找到理想的工作，他觉得自己是个幸运儿。",
    "vn": "Tìm được công việc như ý ngay trước khi tốt nghiệp, anh ấy thấy mình là người may mắn.",
    "py": "Néng zài bìyè qián jiù zhǎodào lǐxiǎng de gōngzuò, tā juéde zìjǐ shì ge xìngyùn'ér."
   }
  ],
  "colloFull": [
   {
    "zh": "时代的幸运儿",
    "vn": "đứa con may mắn của thời đại",
    "py": "Shídài de xìngyùn'ér"
   },
   {
    "zh": "成为幸运儿",
    "vn": "trở thành người may mắn",
    "py": "Chéngwéi xìngyùn'ér"
   },
   {
    "zh": "少数幸运儿",
    "vn": "số ít người may mắn",
    "py": "Shǎoshù xìngyùn'ér"
   },
   {
    "zh": "抽中的幸运儿",
    "vn": "người may mắn trúng thăm",
    "py": "Chōuzhòng de xìngyùn'ér"
   },
   {
    "zh": "天生的幸运儿",
    "vn": "kẻ may mắn bẩm sinh",
    "py": "Tiānshēng de xìngyùn'ér"
   }
  ],
  "patterns": [
   {
    "s": "……是……的幸运儿",
    "m": "… là người may mắn của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người may mắn trúng số chung quy chỉ là số ít; dựa vào vận may thì không làm giàu được.",
    "answer": "中奖的幸运儿终究是少数，靠运气是发不了财的。",
    "note": "Ôn 终究 (顶石 Bài 8).",
    "pair": "终究",
    "answerPy": "Zhòngjiǎng de xìngyùn'ér zhōngjiū shì shǎoshù, kào yùnqi shì fā bu le cái de."
   },
   {
    "promptLang": "vi",
    "prompt": "Người ta đều nói anh ấy là kẻ may mắn, thực ra anh ấy đã bỏ ra bao công sức mà người khác không thấy.",
    "answer": "人们都说他是个幸运儿，其实他付出了别人看不到的努力。",
    "note": "Đối lập 都说……其实…….",
    "pair": "其实",
    "answerPy": "Rénmen dōu shuō tā shì ge xìngyùn'ér, qíshí tā fùchū le biérén kàn bu dào de nǔlì."
   }
  ]
 },
 {
  "n": 26,
  "zh": "热钱",
  "py": "rèqián",
  "pos": "Danh từ",
  "vn": "tiền nóng, dòng vốn đầu cơ ngắn hạn",
  "hv": "nhiệt tiền",
  "em": "💸",
  "lesson": 1,
  "explain": [
   "Sách: còn gọi là 游资 hay 流资 — dòng vốn lưu động tìm kiếm lợi nhuận ngắn hạn (寻求短期回报的流动资金). Trong bài: 大量热钱流入金融资本市场 — lượng lớn “tiền nóng” đổ vào thị trường tài chính.",
   "Sách in nhầm từ loại là 动 — thực chất là DANH TỪ (cô đã sửa). Tiếng Việt tài chính cũng nói “dòng tiền nóng”, “vốn nóng” — khớp nghĩa. Hay đi với 流入 / 涌入 / 撤离 (rút đi)."
  ],
  "usage": "Hay gặp: 热钱流入 / 涌入, 热钱撤离, 大量热钱. Thuật ngữ kinh tế. (từ mở rộng *)",
  "collo": [
   "热钱流入",
   "热钱涌入",
   "热钱撤离",
   "大量热钱"
  ],
  "ex_zh": "大量热钱流入金融资本市场，为互联网烧钱提供了充足的燃料。",
  "ex_py": "Dàliàng rèqián liúrù jīnróng zīběn shìchǎng, wèi hùliánwǎng shāo qián tígōng le chōngzú de ránliào.",
  "ex_vn": "Lượng lớn tiền nóng đổ vào thị trường vốn tài chính, cung cấp nhiên liệu dồi dào cho việc đốt tiền của Internet.",
  "exList": [
   {
    "zh": "大量热钱流入金融资本市场，为互联网烧钱提供了充足的燃料。",
    "vn": "Lượng lớn tiền nóng đổ vào thị trường vốn tài chính, cung cấp nhiên liệu dồi dào cho việc đốt tiền của Internet.",
    "py": "Dàliàng rèqián liúrù jīnróng zīběn shìchǎng, wèi hùliánwǎng shāo qián tígōng le chōngzú de ránliào."
   },
   {
    "zh": "一旦市场出现风吹草动，热钱就会迅速撤离。",
    "vn": "Thị trường hễ có chút động tĩnh là tiền nóng sẽ rút đi rất nhanh.",
    "py": "Yídàn shìchǎng chūxiàn fēngchuī-cǎodòng, rèqián jiù huì xùnsù chèlí."
   },
   {
    "zh": "热钱涌入楼市，房价在半年内涨了三成。",
    "vn": "Tiền nóng ồ ạt đổ vào thị trường nhà đất, giá nhà tăng ba mươi phần trăm trong nửa năm.",
    "py": "Rèqián yǒngrù lóushì, fángjià zài bàn nián nèi zhǎng le sān chéng."
   }
  ],
  "colloFull": [
   {
    "zh": "热钱流入",
    "vn": "tiền nóng chảy vào",
    "py": "Rèqián liúrù"
   },
   {
    "zh": "热钱涌入",
    "vn": "tiền nóng ồ ạt đổ vào",
    "py": "Rèqián yǒngrù"
   },
   {
    "zh": "热钱撤离",
    "vn": "tiền nóng rút đi",
    "py": "Rèqián chèlí"
   },
   {
    "zh": "大量热钱",
    "vn": "lượng lớn tiền nóng",
    "py": "Dàliàng rèqián"
   },
   {
    "zh": "炒作热钱",
    "vn": "tiền nóng đầu cơ",
    "py": "Chǎozuò rèqián"
   }
  ],
  "patterns": [
   {
    "s": "热钱 + 流入 / 涌入 / 撤离 + nơi chốn",
    "m": "tiền nóng chảy vào / rút khỏi …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tiền nóng đến nhanh đi cũng nhanh; dựa vào nó để phát triển, chung quy không phải kế lâu dài.",
    "answer": "热钱来得快，去得也快，靠它发展终究不是长久之计。",
    "note": "Ôn 终究 (顶石 Bài 8).",
    "pair": "终究",
    "answerPy": "Rèqián lái de kuài, qù de yě kuài, kào tā fāzhǎn zhōngjiū bú shì chángjiǔ zhī jì."
   },
   {
    "promptLang": "vi",
    "prompt": "Tiền nóng rút đi, cổ phiếu mấy ngày liền đều giảm.",
    "answer": "热钱撤离之后，股票一连几天都在下跌。",
    "note": "Ôn 一连 (顶石 Bài 19).",
    "pair": "一连",
    "answerPy": "Rèqián chèlí zhīhòu, gǔpiào yìlián jǐ tiān dōu zài xiàdiē."
   }
  ]
 },
 {
  "n": 27,
  "zh": "流入",
  "py": "liúrù",
  "pos": "Động từ",
  "vn": "chảy vào, đổ vào",
  "hv": "lưu nhập",
  "em": "🌊",
  "lesson": 1,
  "explain": [
   "Đi vào, chảy vào (进入). Dùng cho nước, tiền vốn, hàng hoá, nhân lực: 资金流入, 人才流入, 流入市场. Trong bài: 大量热钱流入金融资本市场.",
   "Sách in nhầm từ loại là 形 — đây là ĐỘNG TỪ (cô đã sửa). Trái nghĩa: 流出 (chảy ra). Hay gặp cụm danh từ hoá: 资金的流入, 人才净流入 (thu hút ròng)."
  ],
  "usage": "Hay gặp: 资金流入, 流入市场, 流入城市, 人才流入, 流入大海.",
  "collo": [
   "资金流入",
   "流入市场",
   "人才流入",
   "流入大海"
  ],
  "ex_zh": "大量热钱流入金融资本市场，为互联网烧钱提供了充足的燃料。",
  "ex_py": "Dàliàng rèqián liúrù jīnróng zīběn shìchǎng, wèi hùliánwǎng shāo qián tígōng le chōngzú de ránliào.",
  "ex_vn": "Lượng lớn tiền nóng đổ vào thị trường vốn tài chính, cung cấp nhiên liệu dồi dào cho việc đốt tiền của Internet.",
  "exList": [
   {
    "zh": "大量热钱流入金融资本市场，为互联网烧钱提供了充足的燃料。",
    "vn": "Lượng lớn tiền nóng đổ vào thị trường vốn tài chính, cung cấp nhiên liệu dồi dào cho việc đốt tiền của Internet.",
    "py": "Dàliàng rèqián liúrù jīnróng zīběn shìchǎng, wèi hùliánwǎng shāo qián tígōng le chōngzú de ránliào."
   },
   {
    "zh": "长江最终流入东海。",
    "vn": "Sông Trường Giang cuối cùng đổ ra biển Hoa Đông.",
    "py": "Cháng Jiāng zuìzhōng liúrù Dōnghǎi."
   },
   {
    "zh": "一批不合格的奶粉流入了市场，引起了家长们的恐慌。",
    "vn": "Một lô sữa bột không đạt chuẩn đã tuồn ra thị trường, khiến các bậc phụ huynh hoang mang.",
    "py": "Yì pī bù hégé de nǎifěn liúrù le shìchǎng, yǐnqǐ le jiāzhǎng men de kǒnghuāng."
   }
  ],
  "colloFull": [
   {
    "zh": "资金流入",
    "vn": "dòng vốn chảy vào",
    "py": "Zījīn liúrù"
   },
   {
    "zh": "流入市场",
    "vn": "đổ vào thị trường",
    "py": "Liúrù shìchǎng"
   },
   {
    "zh": "人才流入",
    "vn": "nhân tài đổ về",
    "py": "Réncái liúrù"
   },
   {
    "zh": "流入大海",
    "vn": "chảy ra biển",
    "py": "Liúrù dàhǎi"
   },
   {
    "zh": "非法流入",
    "vn": "chảy vào bất hợp pháp",
    "py": "Fēifǎ liúrù"
   }
  ],
  "patterns": [
   {
    "s": "N + 流入 + nơi chốn",
    "m": "… chảy vào / đổ vào …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những năm gần đây, nhân tài đổ về các thành phố hạng hai ngày càng nhiều; nói trắng ra, là vì giá nhà rẻ hơn.",
    "answer": "近年来，流入二线城市的人才越来越多，说白了，是因为房价便宜一些。",
    "note": "Ôn 说白了 (顶石 Bài 6).",
    "pair": "说白了",
    "answerPy": "Jìnnián lái, liúrù èrxiàn chéngshì de réncái yuèláiyuè duō, shuōbái le, shì yīnwèi fángjià piányi yìxiē."
   },
   {
    "promptLang": "vi",
    "prompt": "Hàng giả một khi tuồn ra thị trường thì người chịu thiệt chung quy vẫn là người tiêu dùng.",
    "answer": "假货一旦流入市场，吃亏的终究还是消费者。",
    "note": "Ôn 终究 (顶石 Bài 8).",
    "pair": "终究",
    "answerPy": "Jiǎhuò yídàn liúrù shìchǎng, chīkuī de zhōngjiū háishi xiāofèizhě."
   }
  ]
 },
 {
  "n": 28,
  "zh": "难怪",
  "py": "nánguài",
  "pos": "Phó từ",
  "vn": "thảo nào, hèn gì, chẳng trách",
  "hv": "nan quái",
  "em": "💡",
  "lesson": 1,
  "explain": [
   "= 怪不得: hiểu ra nguyên nhân rồi thì không thấy lạ nữa (sách: 表示明白原因后不再奇怪). Trong bài: 这就难怪在金融资本市场中互联网成为仅次于房地产的第二大受益者 — thảo nào Internet trở thành bên hưởng lợi lớn thứ hai.",
   "Xem điểm ngữ pháp 6 (难怪 + kết quả, 原来 + nguyên nhân). Ngoài nghĩa phó từ còn có nghĩa động từ “không thể trách” (这也难怪他，他刚来 — cũng không trách anh ấy được, anh ấy mới đến). Tiếng Việt: “thảo nào”, “hèn chi” (miền Nam), “chẳng trách”."
  ],
  "usage": "Hay gặp: 难怪……，原来……; 这就难怪……; 也难怪 (khó trách được).",
  "collo": [
   "难怪他生气",
   "这就难怪了",
   "也难怪",
   "难怪……原来……"
  ],
  "ex_zh": "这就难怪在金融资本市场中互联网成为仅次于房地产的第二大受益者。",
  "ex_py": "Zhè jiù nánguài zài jīnróng zīběn shìchǎng zhōng hùliánwǎng chéngwéi jǐn cìyú fángdìchǎn de dì èr dà shòuyìzhě.",
  "ex_vn": "Thảo nào trên thị trường vốn tài chính, Internet trở thành bên hưởng lợi lớn thứ hai chỉ sau bất động sản.",
  "exList": [
   {
    "zh": "这就难怪在金融资本市场中互联网成为仅次于房地产的第二大受益者。",
    "vn": "Thảo nào trên thị trường vốn tài chính, Internet trở thành bên hưởng lợi lớn thứ hai chỉ sau bất động sản.",
    "py": "Zhè jiù nánguài zài jīnróng zīběn shìchǎng zhōng hùliánwǎng chéngwéi jǐn cìyú fángdìchǎn de dì èr dà shòuyìzhě."
   },
   {
    "zh": "外面下大雪了？难怪这么冷。",
    "vn": "Bên ngoài đang tuyết rơi dày à? Thảo nào lạnh thế.",
    "py": "Wàimian xià dàxuě le? Nánguài zhème lěng."
   },
   {
    "zh": "他第一次出国，听不懂当地话也难怪。",
    "vn": "Lần đầu cậu ấy ra nước ngoài, nghe không hiểu tiếng địa phương cũng khó trách.",
    "py": "Tā dì yī cì chūguó, tīngbudǒng dāngdì huà yě nánguài."
   }
  ],
  "colloFull": [
   {
    "zh": "难怪他生气",
    "vn": "thảo nào anh ấy giận",
    "py": "Nánguài tā shēngqì"
   },
   {
    "zh": "这就难怪了",
    "vn": "thế thì chẳng lạ gì",
    "py": "Zhè jiù nánguài le"
   },
   {
    "zh": "也难怪",
    "vn": "cũng khó trách",
    "py": "Yě nánguài"
   },
   {
    "zh": "难怪……原来……",
    "vn": "thảo nào… hoá ra…",
    "py": "Nánguài…… yuánlái……"
   },
   {
    "zh": "难怪人缘不好",
    "vn": "hèn gì không được lòng ai",
    "py": "Nánguài rényuán bù hǎo"
   }
  ],
  "patterns": [
   {
    "s": "难怪 + kết quả，原来 + nguyên nhân",
    "m": "thảo nào …, hoá ra …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hoá ra cửa hàng này dùng nguyên liệu nhập khẩu, thảo nào bán đắt thế.",
    "answer": "原来这家店用的是进口原料，难怪卖得这么贵。",
    "note": "Đảo vế: 原来 trước, 难怪 sau.",
    "pair": "原来",
    "answerPy": "Yuánlái zhè jiā diàn yòng de shì jìnkǒu yuánliào, nánguài mài de zhème guì."
   },
   {
    "promptLang": "vi",
    "prompt": "Cậu ấy thức đêm liền mấy hôm, hèn gì sáng nay đi học mà mắt cứ díp lại.",
    "answer": "他一连熬了好几个夜，难怪今天上课眼睛都睁不开。",
    "note": "Ôn 一连 (顶石 Bài 19).",
    "pair": "一连",
    "answerPy": "Tā yìlián áo le hǎo jǐ ge yè, nánguài jīntiān shàngkè yǎnjing dōu zhēng bu kāi."
   }
  ]
 },
 {
  "n": 29,
  "zh": "次于",
  "py": "cìyú",
  "pos": "Động từ",
  "vn": "đứng sau, kém hơn (một bậc)",
  "hv": "thứ ư",
  "em": "🥈",
  "lesson": 1,
  "explain": [
   "Kém hơn …, đứng sau … (比……差). Văn viết. Cụm cố định nhất: 仅次于 — chỉ đứng sau. Trong bài: 成为仅次于房地产的第二大受益者 — thành bên hưởng lợi lớn thứ hai, chỉ sau bất động sản.",
   "Trật tự: A + (仅)次于 + B = A đứng sau B (B hơn A). Học sinh Việt hay đảo ngược nghĩa: “仅次于X的第二大……” nghĩa là X đứng NHẤT. Gần nghĩa: 低于, 不如; trái nghĩa: 高于 / 优于."
  ],
  "usage": "Hay gặp: 仅次于, 不次于 (không kém), 仅次于……的第二大……. (từ mở rộng *)",
  "collo": [
   "仅次于",
   "仅次于美国",
   "第二大……，仅次于……",
   "不次于"
  ],
  "ex_zh": "这就难怪在金融资本市场中互联网成为仅次于房地产的第二大受益者。",
  "ex_py": "Zhè jiù nánguài zài jīnróng zīběn shìchǎng zhōng hùliánwǎng chéngwéi jǐn cìyú fángdìchǎn de dì èr dà shòuyìzhě.",
  "ex_vn": "Thảo nào trên thị trường vốn tài chính, Internet trở thành bên hưởng lợi lớn thứ hai chỉ sau bất động sản.",
  "exList": [
   {
    "zh": "这就难怪在金融资本市场中互联网成为仅次于房地产的第二大受益者。",
    "vn": "Thảo nào trên thị trường vốn tài chính, Internet trở thành bên hưởng lợi lớn thứ hai chỉ sau bất động sản.",
    "py": "Zhè jiù nánguài zài jīnróng zīběn shìchǎng zhōng hùliánwǎng chéngwéi jǐn cìyú fángdìchǎn de dì èr dà shòuyìzhě."
   },
   {
    "zh": "长江是中国第一长河，黄河的长度仅次于长江。",
    "vn": "Trường Giang là sông dài nhất Trung Quốc, chiều dài sông Hoàng Hà chỉ đứng sau Trường Giang.",
    "py": "Cháng Jiāng shì Zhōngguó dì yī cháng hé, Huáng Hé de chángdù jǐn cìyú Cháng Jiāng."
   },
   {
    "zh": "这款国产手机的质量一点儿也不次于进口的。",
    "vn": "Chất lượng chiếc điện thoại nội địa này chẳng kém gì hàng nhập khẩu.",
    "py": "Zhè kuǎn guóchǎn shǒujī de zhìliàng yìdiǎnr yě bú cìyú jìnkǒu de."
   }
  ],
  "colloFull": [
   {
    "zh": "仅次于",
    "vn": "chỉ đứng sau",
    "py": "Jǐn cìyú"
   },
   {
    "zh": "仅次于美国",
    "vn": "chỉ sau nước Mỹ",
    "py": "Jǐn cìyú Měiguó"
   },
   {
    "zh": "第二大……，仅次于……",
    "vn": "lớn thứ hai, chỉ sau …",
    "py": "Dì èr dà……, jǐn cìyú……"
   },
   {
    "zh": "不次于",
    "vn": "không kém",
    "py": "Bú cìyú"
   },
   {
    "zh": "质量不次于进口货",
    "vn": "chất lượng không thua hàng nhập",
    "py": "Zhìliàng bú cìyú jìnkǒu huò"
   }
  ],
  "patterns": [
   {
    "s": "A 仅次于 B",
    "m": "A chỉ đứng sau B"
   },
   {
    "s": "A 不次于 B",
    "m": "A không kém B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sau khi tốt nghiệp, mức độ cô ấy quan tâm đến thu nhập chỉ đứng sau quan tâm đến sức khoẻ.",
    "answer": "毕业以后，她对收入的关心仅次于对健康的关心。",
    "note": "Khung A 仅次于 B.",
    "pair": "仅次于",
    "answerPy": "Bìyè yǐhòu, tā duì shōurù de guānxīn jǐn cìyú duì jiànkāng de guānxīn."
   },
   {
    "promptLang": "vi",
    "prompt": "Theo tôi biết, xuất khẩu cà phê của Việt Nam từ lâu đứng hàng đầu thế giới, chỉ sau Brazil.",
    "answer": "据我所知，越南的咖啡出口量向来位居世界前列，仅次于巴西。",
    "note": "Ôn 向来 (顶石 Bài 19) + 位居前列 (顶石 Bài 18). Nói về Việt Nam có rào đón.",
    "pair": "向来",
    "answerPy": "Jù wǒ suǒ zhī, Yuènán de kāfēi chūkǒuliàng xiànglái wèijū shìjiè qiánliè, jǐn cìyú Bāxī."
   }
  ]
 },
 {
  "n": 30,
  "zh": "受益",
  "py": "shòuyì",
  "pos": "Động từ",
  "vn": "được lợi, hưởng lợi",
  "hv": "thụ ích",
  "em": "🎁",
  "lesson": 1,
  "explain": [
   "Nhận được điều tốt, được lợi (得到好处；受到利益). Trong bài: 第二大受益者 — bên hưởng lợi lớn thứ hai. 受益者 = người / bên hưởng lợi.",
   "Hay gặp: 从中受益 (hưởng lợi từ đó), 受益匪浅 (được lợi không ít — thành ngữ rất hay dùng khi cảm ơn), 受益于…… (được lợi nhờ …, văn viết; gần nghĩa 得益于 — 顶石 Bài 5). Hán Việt “thụ ích” không dùng; dịch “hưởng lợi”, “được lợi”."
  ],
  "usage": "Hay gặp: 受益者, 从中受益, 受益匪浅, 受益于……, 直接受益.",
  "collo": [
   "受益者",
   "从中受益",
   "受益匪浅",
   "直接受益"
  ],
  "ex_zh": "这就难怪在金融资本市场中互联网成为仅次于房地产的第二大受益者。",
  "ex_py": "Zhè jiù nánguài zài jīnróng zīběn shìchǎng zhōng hùliánwǎng chéngwéi jǐn cìyú fángdìchǎn de dì èr dà shòuyìzhě.",
  "ex_vn": "Thảo nào trên thị trường vốn tài chính, Internet trở thành bên hưởng lợi lớn thứ hai chỉ sau bất động sản.",
  "exList": [
   {
    "zh": "这就难怪在金融资本市场中互联网成为仅次于房地产的第二大受益者。",
    "vn": "Thảo nào trên thị trường vốn tài chính, Internet trở thành bên hưởng lợi lớn thứ hai chỉ sau bất động sản.",
    "py": "Zhè jiù nánguài zài jīnróng zīběn shìchǎng zhōng hùliánwǎng chéngwéi jǐn cìyú fángdìchǎn de dì èr dà shòuyìzhě."
   },
   {
    "zh": "听了王教授的讲座，我受益匪浅。",
    "vn": "Nghe bài giảng của giáo sư Vương, tôi thu hoạch được rất nhiều.",
    "py": "Tīng le Wáng jiàoshòu de jiǎngzuò, wǒ shòuyì-fěiqiǎn."
   },
   {
    "zh": "修了这条高速公路，沿线的农民都从中受益。",
    "vn": "Làm con đường cao tốc này, nông dân dọc tuyến đều được hưởng lợi.",
    "py": "Xiū le zhè tiáo gāosùgōnglù, yánxiàn de nóngmín dōu cóngzhōng shòuyì."
   }
  ],
  "colloFull": [
   {
    "zh": "受益者",
    "vn": "người hưởng lợi",
    "py": "Shòuyìzhě"
   },
   {
    "zh": "从中受益",
    "vn": "hưởng lợi từ đó",
    "py": "Cóngzhōng shòuyì"
   },
   {
    "zh": "受益匪浅",
    "vn": "được lợi không ít",
    "py": "Shòuyì-fěiqiǎn"
   },
   {
    "zh": "直接受益",
    "vn": "hưởng lợi trực tiếp",
    "py": "Zhíjiē shòuyì"
   },
   {
    "zh": "受益于新政策",
    "vn": "được lợi nhờ chính sách mới",
    "py": "Shòuyì yú xīn zhèngcè"
   }
  ],
  "patterns": [
   {
    "s": "从中受益",
    "m": "hưởng lợi từ đó"
   },
   {
    "s": "受益于 + N",
    "m": "được lợi nhờ …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chính sách miễn học phí, người hưởng lợi trực tiếp nhất chính là các gia đình nông thôn.",
    "answer": "免学费的政策，最直接的受益者正是农村家庭。",
    "note": "正是 nhấn mạnh.",
    "pair": "正是",
    "answerPy": "Miǎn xuéfèi de zhèngcè, zuì zhíjiē de shòuyìzhě zhèngshì nóngcūn jiātíng."
   },
   {
    "promptLang": "vi",
    "prompt": "Câu nói ấy của thầy, tôi hưởng lợi cả đời; tiếc là hồi đó tôi lại không nhận ra.",
    "answer": "老师的那句话让我受益一生，可惜的是，当时我却没有意识到。",
    "note": "Ôn 可 + Adj + 的是 (顶石 Bài 9).",
    "pair": "可惜的是",
    "answerPy": "Lǎoshī de nà jù huà ràng wǒ shòuyì yìshēng, kěxī de shì, dāngshí wǒ què méiyǒu yìshí dào."
   }
  ]
 },
 {
  "n": 31,
  "zh": "造就",
  "py": "zàojiù",
  "pos": "Động từ",
  "vn": "tạo nên, hun đúc nên (con người, thời thế)",
  "hv": "tạo tựu",
  "em": "🏗️",
  "lesson": 1,
  "explain": [
   "Bồi dưỡng cho có thành tựu (培养使有成就). Tân ngữ thường là NGƯỜI / lớp người / thời đại tích cực: 造就人才, 造就了一批企业家, 时势造就英雄. Trong bài dùng mở rộng: “不差钱”的时代造就了烧钱的“互联网营销” — thời đại “không thiếu tiền” đã sinh ra lối marketing đốt tiền.",
   "Phân biệt quan trọng (xem phần Phân biệt từ): 造就 → kết quả tốt, thường là người; 造成 → hậu quả xấu (造成损失 / 影响 / 冬季). Cả hai đều có trong bài: 造就了……营销 / 造成了资本的冬季. 成就 làm động từ = giúp làm nên (成就事业), làm danh từ = thành tựu."
  ],
  "usage": "Hay gặp: 造就人才, 造就了一代……, 时势造就英雄, 是……造就的.",
  "collo": [
   "造就人才",
   "造就了一批企业家",
   "时势造就英雄",
   "苦难造就了他"
  ],
  "ex_zh": "“不差钱”的时代造就了烧钱的“互联网营销”。",
  "ex_py": "“Bú chà qián” de shídài zàojiù le shāo qián de “hùliánwǎng yíngxiāo”.",
  "ex_vn": "Thời đại “không thiếu tiền” đã tạo nên lối “marketing Internet” đốt tiền.",
  "exList": [
   {
    "zh": "“不差钱”的时代造就了烧钱的“互联网营销”。",
    "vn": "Thời đại “không thiếu tiền” đã tạo nên lối “marketing Internet” đốt tiền.",
    "py": "“Bú chà qián” de shídài zàojiù le shāo qián de “hùliánwǎng yíngxiāo”."
   },
   {
    "zh": "艰苦的童年造就了他坚强的性格。",
    "vn": "Tuổi thơ gian khổ đã hun đúc nên tính cách kiên cường của anh ấy.",
    "py": "Jiānkǔ de tóngnián zàojiù le tā jiānqiáng de xìnggé."
   },
   {
    "zh": "一所好大学的使命是造就对社会有用的人才。",
    "vn": "Sứ mệnh của một trường đại học tốt là đào tạo nên những nhân tài có ích cho xã hội.",
    "py": "Yì suǒ hǎo dàxué de shǐmìng shì zàojiù duì shèhuì yǒuyòng de réncái."
   }
  ],
  "colloFull": [
   {
    "zh": "造就人才",
    "vn": "đào tạo nên nhân tài",
    "py": "Zàojiù réncái"
   },
   {
    "zh": "造就了一批企业家",
    "vn": "tạo nên một lớp doanh nhân",
    "py": "Zàojiù le yì pī qǐyèjiā"
   },
   {
    "zh": "时势造就英雄",
    "vn": "thời thế tạo anh hùng",
    "py": "Shíshì zàojiù yīngxióng"
   },
   {
    "zh": "苦难造就了他",
    "vn": "gian khổ đã hun đúc nên anh ấy",
    "py": "Kǔnàn zàojiù le tā"
   },
   {
    "zh": "造就辉煌",
    "vn": "làm nên huy hoàng",
    "py": "Zàojiù huīhuáng"
   }
  ],
  "patterns": [
   {
    "s": "A 造就（了）B",
    "m": "A tạo nên / hun đúc nên B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thời thế tạo anh hùng, nhưng anh hùng cũng nhờ nỗ lực của chính mình mà thành; hai cái chẳng thể thiếu cái nào.",
    "answer": "时势造就英雄，可英雄也得益于自身的努力，两者缺一不可。",
    "note": "Ôn 得益于 (顶石 Bài 5).",
    "pair": "得益于",
    "answerPy": "Shíshì zàojiù yīngxióng, kě yīngxióng yě déyì yú zìshēn de nǔlì, liǎngzhě quēyī-bùkě."
   },
   {
    "promptLang": "vi",
    "prompt": "Chính sách cải cách mở cửa đã tạo nên vô số doanh nghiệp tư nhân, có thể nói thay đổi vận mệnh của cả một thế hệ.",
    "answer": "改革开放的政策造就了无数民营企业，可谓改变了一代人的命运。",
    "note": "Ôn 可谓 (顶石 Bài 3).",
    "pair": "可谓",
    "answerPy": "Gǎigé kāifàng de zhèngcè zàojiù le wúshù mínyíng qǐyè, kěwèi gǎibiàn le yí dài rén de mìngyùn."
   }
  ]
 },
 {
  "n": 32,
  "zh": "副作用",
  "py": "fùzuòyòng",
  "pos": "Danh từ",
  "vn": "tác dụng phụ",
  "hv": "phó tác dụng",
  "em": "💊",
  "lesson": 1,
  "explain": [
   "Tác dụng xấu đi kèm ngoài tác dụng chính (在主要作用以外附带产生的不好的作用). Nghĩa gốc trong y học (thuốc), nghĩa bóng cho chính sách, phương pháp. Trong bài: 掩盖了货币超发的副作用 — che lấp tác dụng phụ của việc in tiền quá mức.",
   "Hán Việt “phó tác dụng” — tiếng Việt đảo thành “tác dụng phụ” (danh từ chính đứng trước). Hay đi với 产生 / 带来 / 有 + 副作用, 副作用很大, 没有副作用."
  ],
  "usage": "Hay gặp: 产生副作用, 副作用很大, 有一定的副作用, 掩盖副作用.",
  "collo": [
   "产生副作用",
   "副作用很大",
   "没有副作用",
   "药物的副作用"
  ],
  "ex_zh": "换一个角度看，互联网的烧钱高潮掩盖了货币超发的副作用。",
  "ex_py": "Huàn yí ge jiǎodù kàn, hùliánwǎng de shāo qián gāocháo yǎngài le huòbì chāofā de fùzuòyòng.",
  "ex_vn": "Nhìn từ một góc độ khác, cao trào đốt tiền của Internet đã che lấp tác dụng phụ của việc phát hành tiền quá mức.",
  "exList": [
   {
    "zh": "换一个角度看，互联网的烧钱高潮掩盖了货币超发的副作用。",
    "vn": "Nhìn từ một góc độ khác, cao trào đốt tiền của Internet đã che lấp tác dụng phụ của việc phát hành tiền quá mức.",
    "py": "Huàn yí ge jiǎodù kàn, hùliánwǎng de shāo qián gāocháo yǎngài le huòbì chāofā de fùzuòyòng."
   },
   {
    "zh": "这种药效果很好，可是副作用也不小。",
    "vn": "Thuốc này hiệu quả rất tốt, nhưng tác dụng phụ cũng không nhỏ.",
    "py": "Zhè zhǒng yào xiàoguǒ hěn hǎo, kěshì fùzuòyòng yě bù xiǎo."
   },
   {
    "zh": "一味地降价促销，会带来压低品牌形象的副作用。",
    "vn": "Cứ mải giảm giá khuyến mãi sẽ kéo theo hệ quả phụ là hạ thấp hình ảnh thương hiệu.",
    "py": "Yíwèi de jiàngjià cùxiāo, huì dàilái yādī pǐnpái xíngxiàng de fùzuòyòng."
   }
  ],
  "colloFull": [
   {
    "zh": "产生副作用",
    "vn": "sinh ra tác dụng phụ",
    "py": "Chǎnshēng fùzuòyòng"
   },
   {
    "zh": "副作用很大",
    "vn": "tác dụng phụ lớn",
    "py": "Fùzuòyòng hěn dà"
   },
   {
    "zh": "没有副作用",
    "vn": "không có tác dụng phụ",
    "py": "Méiyǒu fùzuòyòng"
   },
   {
    "zh": "药物的副作用",
    "vn": "tác dụng phụ của thuốc",
    "py": "Yàowù de fùzuòyòng"
   },
   {
    "zh": "政策的副作用",
    "vn": "hệ quả phụ của chính sách",
    "py": "Zhèngcè de fùzuòyòng"
   }
  ],
  "patterns": [
   {
    "s": "……的副作用",
    "m": "tác dụng phụ của …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thuốc giảm cân này nhìn thì hiệu quả nhanh, thực ra tác dụng phụ rất lớn.",
    "answer": "这种减肥药看似见效快，实则副作用很大。",
    "note": "Ôn 看似……实则…… (顶石 Bài 12).",
    "pair": "看似",
    "answerPy": "Zhè zhǒng jiǎnféi yào kànsì jiànxiào kuài, shízé fùzuòyòng hěn dà."
   },
   {
    "promptLang": "vi",
    "prompt": "Mọi biện pháp đều có tác dụng phụ; mấu chốt ở chỗ lợi có lớn hơn hại hay không.",
    "answer": "任何措施都有副作用，关键在于利是不是大于弊。",
    "note": "Ôn 关键在于 (顶石 Bài 6).",
    "pair": "关键在于",
    "answerPy": "Rènhé cuòshī dōu yǒu fùzuòyòng, guānjiàn zàiyú lì shì bu shì dàyú bì."
   }
  ]
 },
 {
  "n": 33,
  "zh": "超发",
  "py": "chāofā",
  "pos": "Động từ",
  "vn": "phát hành (tiền) quá mức",
  "hv": "siêu phát",
  "em": "🖨️",
  "lesson": 1,
  "explain": [
   "Sách: 货币超发 — hiện tượng tổng mệnh giá tiền tệ phát hành lớn hơn tổng giá trị kinh tế (指发行的货币面值总额大于经济价值总量的现象). Trong bài: 各国政府超发货币的饕餮盛宴, 掩盖了货币超发的副作用.",
   "Thuật ngữ kinh tế; tiếng Việt nói “in tiền quá mức”, “phát hành tiền vượt mức”, “bơm tiền”. Hậu quả thường được nói tới: 通货膨胀 (lạm phát), 资产泡沫. Hai trật tự đều gặp: 超发货币 (động – tân) và 货币超发 (chủ – vị, danh hoá)."
  ],
  "usage": "Hay gặp: 超发货币, 货币超发, 超发导致通胀. Thuật ngữ kinh tế. (từ mở rộng *)",
  "collo": [
   "超发货币",
   "货币超发",
   "超发的副作用",
   "严重超发"
  ],
  "ex_zh": "互联网是时代的幸运儿，赶上了各国政府超发货币的饕餮盛宴。",
  "ex_py": "Hùliánwǎng shì shídài de xìngyùn'ér, gǎnshang le ge guó zhèngfǔ chāofā huòbì de tāotiè shèngyàn.",
  "ex_vn": "Internet là đứa con may mắn của thời đại, bắt kịp “bữa đại tiệc” in tiền quá mức của chính phủ các nước.",
  "exList": [
   {
    "zh": "互联网是时代的幸运儿，赶上了各国政府超发货币的饕餮盛宴。",
    "vn": "Internet là đứa con may mắn của thời đại, bắt kịp “bữa đại tiệc” in tiền quá mức của chính phủ các nước.",
    "py": "Hùliánwǎng shì shídài de xìngyùn'ér, gǎnshang le ge guó zhèngfǔ chāofā huòbì de tāotiè shèngyàn."
   },
   {
    "zh": "经济学家提醒，货币长期超发很可能引发通货膨胀。",
    "vn": "Các nhà kinh tế học cảnh báo, in tiền quá mức lâu dài rất có thể gây lạm phát.",
    "py": "Jīngjì xuéjiā tíxǐng, huòbì chángqī chāofā hěn kěnéng yǐnfā tōnghuòpéngzhàng."
   },
   {
    "zh": "物价涨得这么快，有人认为跟货币超发脱不了关系。",
    "vn": "Vật giá tăng nhanh thế này, có người cho rằng không thể tách khỏi việc in tiền quá mức.",
    "py": "Wùjià zhǎng de zhème kuài, yǒurén rènwéi gēn huòbì chāofā tuō bu le guānxi."
   }
  ],
  "colloFull": [
   {
    "zh": "超发货币",
    "vn": "phát hành tiền quá mức",
    "py": "Chāofā huòbì"
   },
   {
    "zh": "货币超发",
    "vn": "tiền tệ phát hành vượt mức",
    "py": "Huòbì chāofā"
   },
   {
    "zh": "超发的副作用",
    "vn": "tác dụng phụ của in tiền",
    "py": "Chāofā de fùzuòyòng"
   },
   {
    "zh": "严重超发",
    "vn": "in tiền quá mức nghiêm trọng",
    "py": "Yánzhòng chāofā"
   },
   {
    "zh": "超发导致通胀",
    "vn": "in tiền quá mức gây lạm phát",
    "py": "Chāofā dǎozhì tōngzhàng"
   }
  ],
  "patterns": [
   {
    "s": "货币超发 / 超发货币",
    "m": "in tiền quá mức"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "In tiền quá mức nhìn thì kích thích được kinh tế; có điều về lâu dài, cái giá phải trả có khi còn lớn hơn.",
    "answer": "超发货币看似能刺激经济，话又说回来，长期来看付出的代价可能更大。",
    "note": "Ôn 看似 (顶石 Bài 12) + 话又说回来 (顶石 Bài 2).",
    "pair": "话又说回来",
    "answerPy": "Chāofā huòbì kànsì néng cìjī jīngjì, huà yòu shuō huílai, chángqī lái kàn fùchū de dàijià kěnéng gèng dà."
   },
   {
    "promptLang": "vi",
    "prompt": "Một khi tiền in ra quá mức đều chảy vào thị trường nhà đất, giá nhà tăng là điều hiển nhiên.",
    "answer": "超发的货币一旦都流入楼市，房价上涨是显而易见的。",
    "note": "Ôn 显而易见 (顶石 Bài 3/19).",
    "pair": "显而易见",
    "answerPy": "Chāofā de huòbì yídàn dōu liúrù lóushì, fángjià shàngzhǎng shì xiǎn'éryìjiàn de."
   }
  ]
 },
 {
  "n": 34,
  "zh": "沉淀",
  "py": "chéndiàn",
  "pos": "Động từ",
  "vn": "lắng đọng, đọng lại, tích tụ",
  "hv": "trầm điến",
  "em": "🫙",
  "lesson": 1,
  "explain": [
   "Nghĩa sách: lắng xuống, dần dần tích tụ lại (沉静下来，逐渐积累). Nghĩa gốc: cặn lắng xuống đáy nước. Nghĩa bóng: vốn, kinh nghiệm, cảm xúc, văn hoá đọng lại qua thời gian. Trong bài: 超发货币在互联网领域的新兴产业沉淀 — tiền in thừa đọng lại trong các ngành mới nổi của lĩnh vực Internet.",
   "Tiếng Việt “lắng đọng” khớp khá sát (cảm xúc lắng đọng). Cụm hay gặp: 沉淀下来, 时间的沉淀, 资金沉淀 (vốn bị đọng, nằm yên). Còn làm danh từ: 文化沉淀 (lớp trầm tích văn hoá)."
  ],
  "usage": "Hay gặp: 沉淀下来, 经过时间的沉淀, 资金沉淀, 文化沉淀, 让心情沉淀一下.",
  "collo": [
   "沉淀下来",
   "时间的沉淀",
   "资金沉淀",
   "文化沉淀"
  ],
  "ex_zh": "超发货币在互联网领域的新兴产业沉淀，一部分以“请客吃饭”的形式转为商品消费。",
  "ex_py": "Chāofā huòbì zài hùliánwǎng lǐngyù de xīnxīng chǎnyè chéndiàn, yí bùfen yǐ “qǐngkè chīfàn” de xíngshì zhuǎnwéi shāngpǐn xiāofèi.",
  "ex_vn": "Tiền in quá mức lắng đọng trong các ngành mới nổi của lĩnh vực Internet, một phần chuyển thành tiêu dùng hàng hoá dưới hình thức “mời khách ăn uống”.",
  "exList": [
   {
    "zh": "超发货币在互联网领域的新兴产业沉淀，一部分以“请客吃饭”的形式转为商品消费。",
    "vn": "Tiền in quá mức lắng đọng trong các ngành mới nổi của lĩnh vực Internet, một phần chuyển thành tiêu dùng hàng hoá dưới hình thức “mời khách ăn uống”.",
    "py": "Chāofā huòbì zài hùliánwǎng lǐngyù de xīnxīng chǎnyè chéndiàn, yí bùfen yǐ “qǐngkè chīfàn” de xíngshì zhuǎnwéi shāngpǐn xiāofèi."
   },
   {
    "zh": "水放了一夜，杯底沉淀了一层白色的东西。",
    "vn": "Nước để qua một đêm, đáy cốc lắng một lớp gì đó màu trắng.",
    "py": "Shuǐ fàng le yí yè, bēidǐ chéndiàn le yì céng báisè de dōngxi."
   },
   {
    "zh": "经过十年的沉淀，他的作品越发成熟了。",
    "vn": "Qua mười năm lắng đọng, tác phẩm của anh ấy càng ngày càng chín chắn.",
    "py": "Jīngguò shí nián de chéndiàn, tā de zuòpǐn yuèfā chéngshú le."
   }
  ],
  "colloFull": [
   {
    "zh": "沉淀下来",
    "vn": "lắng đọng lại",
    "py": "Chéndiàn xiàlai"
   },
   {
    "zh": "时间的沉淀",
    "vn": "sự lắng đọng của thời gian",
    "py": "Shíjiān de chéndiàn"
   },
   {
    "zh": "资金沉淀",
    "vn": "vốn bị đọng",
    "py": "Zījīn chéndiàn"
   },
   {
    "zh": "文化沉淀",
    "vn": "lớp trầm tích văn hoá",
    "py": "Wénhuà chéndiàn"
   },
   {
    "zh": "沉淀经验",
    "vn": "tích luỹ kinh nghiệm",
    "py": "Chéndiàn jīngyàn"
   }
  ],
  "patterns": [
   {
    "s": "经过（时间）的沉淀",
    "m": "qua sự lắng đọng của thời gian"
   },
   {
    "s": "……沉淀下来",
    "m": "… lắng xuống"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lúc cáu giận đừng vội quyết định; chi bằng để cảm xúc lắng xuống rồi hãy nói.",
    "answer": "生气的时候先别急着做决定，不妨让情绪沉淀下来再说。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨",
    "answerPy": "Shēngqì de shíhou xiān bié jízhe zuò juédìng, bùfáng ràng qíngxù chéndiàn xiàlai zàishuō."
   },
   {
    "promptLang": "vi",
    "prompt": "Một thành phố có hấp dẫn hay không, chủ yếu tuỳ vào lớp trầm tích văn hoá của nó.",
    "answer": "一座城市有没有魅力，主要取决于它的文化沉淀。",
    "note": "Ôn 取决于 (顶石 Bài 7).",
    "pair": "取决于",
    "answerPy": "Yí zuò chéngshì yǒu méiyǒu mèilì, zhǔyào qǔjué yú tā de wénhuà chéndiàn."
   }
  ]
 },
 {
  "n": 35,
  "zh": "泡沫",
  "py": "pàomò",
  "pos": "Danh từ",
  "vn": "bọt; bong bóng (kinh tế)",
  "hv": "bào mạt",
  "em": "🫧",
  "lesson": 1,
  "explain": [
   "Sách: bọt khí tụ trong chất lỏng (聚集在液体中的气泡); cũng dùng ví sự hư không, ảo tưởng. Trong kinh tế: giá trị bị thổi phồng vượt xa giá trị thật — “bong bóng”. Trong bài: 积累了不少的泡沫 — tích tụ không ít bong bóng.",
   "Sách in nhầm từ loại là 动 — đây là DANH TỪ (cô đã sửa). Theo 词语搭配: 形成泡沫, 泡沫经济, 泡沫化, 房地产泡沫. Động từ đi kèm: 泡沫破裂 / 破灭 (bong bóng vỡ). Tiếng Việt kinh tế dùng “bong bóng” (bong bóng bất động sản), không dịch “bọt”."
  ],
  "usage": "Hay gặp: 形成泡沫, 泡沫经济, 房地产泡沫, 泡沫破裂 / 破灭, 挤泡沫.",
  "collo": [
   "形成泡沫",
   "泡沫经济",
   "房地产泡沫",
   "泡沫破灭"
  ],
  "ex_zh": "其中确实产生了真金白银的社会效益，但也积累了不少的泡沫。",
  "ex_py": "Qízhōng quèshí chǎnshēng le zhēnjīn-báiyín de shèhuì xiàoyì, dàn yě jīlěi le bùshǎo de pàomò.",
  "ex_vn": "Trong đó quả thật đã tạo ra hiệu quả xã hội bằng tiền thật bạc thật, nhưng cũng tích tụ không ít bong bóng.",
  "exList": [
   {
    "zh": "其中确实产生了真金白银的社会效益，但也积累了不少的泡沫。",
    "vn": "Trong đó quả thật đã tạo ra hiệu quả xã hội bằng tiền thật bạc thật, nhưng cũng tích tụ không ít bong bóng.",
    "py": "Qízhōng quèshí chǎnshēng le zhēnjīn-báiyín de shèhuì xiàoyì, dàn yě jīlěi le bùshǎo de pàomò."
   },
   {
    "zh": "股市的萧条令人心寒，泡沫经济是否会破裂也让人担忧。",
    "vn": "Thị trường chứng khoán ảm đạm khiến người ta nản lòng, liệu kinh tế bong bóng có vỡ hay không cũng khiến người ta lo lắng.",
    "py": "Gǔshì de xiāotiáo lìng rén xīnhán, pàomò jīngjì shìfǒu huì pòliè yě ràng rén dānyōu."
   },
   {
    "zh": "房地产市场泡沫破灭的后果不堪设想。",
    "vn": "Hậu quả của việc bong bóng thị trường bất động sản vỡ thật không dám nghĩ tới.",
    "py": "Fángdìchǎn shìchǎng pàomò pòmiè de hòuguǒ bùkān shèxiǎng."
   }
  ],
  "colloFull": [
   {
    "zh": "形成泡沫",
    "vn": "hình thành bong bóng",
    "py": "Xíngchéng pàomò"
   },
   {
    "zh": "泡沫经济",
    "vn": "kinh tế bong bóng",
    "py": "Pàomò jīngjì"
   },
   {
    "zh": "房地产泡沫",
    "vn": "bong bóng bất động sản",
    "py": "Fángdìchǎn pàomò"
   },
   {
    "zh": "泡沫破灭",
    "vn": "bong bóng vỡ",
    "py": "Pàomò pòmiè"
   },
   {
    "zh": "泡沫化",
    "vn": "bị bong bóng hoá",
    "py": "Pàomòhuà"
   }
  ],
  "patterns": [
   {
    "s": "……泡沫 + 破裂 / 破灭",
    "m": "bong bóng … vỡ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Giá đất mấy năm nay tăng gấp ba; nói trắng ra, phần lớn là bong bóng.",
    "answer": "这几年地价涨了三倍，说白了，大部分都是泡沫。",
    "note": "Ôn 说白了 (顶石 Bài 6).",
    "pair": "说白了",
    "answerPy": "Zhè jǐ nián dìjià zhǎng le sān bèi, shuōbái le, dà bùfen dōu shì pàomò."
   },
   {
    "promptLang": "vi",
    "prompt": "Bong bóng một khi vỡ, người chịu thiệt nhiều nhất thường là nhà đầu tư nhỏ lẻ vào sau cùng.",
    "answer": "泡沫一旦破灭，吃亏最多的往往是最后进场的散户。",
    "note": "散户 = nhà đầu tư nhỏ lẻ.",
    "pair": "一旦",
    "answerPy": "Pàomò yídàn pòmiè, chīkuī zuì duō de wǎngwǎng shì zuìhòu jìnchǎng de sǎnhù."
   }
  ]
 },
 {
  "n": 36,
  "zh": "遵循",
  "py": "zūnxún",
  "pos": "Động từ",
  "vn": "tuân theo, làm theo (quy luật, nguyên tắc)",
  "hv": "tuân tuần",
  "em": "🧭",
  "lesson": 1,
  "explain": [
   "Làm theo (遵照). Văn viết, tân ngữ trừu tượng: 规律, 逻辑, 法度, 原则, 内心 (theo 词语搭配 của sách). Trong bài: 任何投资最终都要遵循基本的商业逻辑 — mọi khoản đầu tư rốt cuộc đều phải tuân theo logic kinh doanh cơ bản.",
   "Phân biệt: 遵循 + quy luật, nguyên tắc (trừu tượng, mang tính lâu dài); 遵守 + 纪律 / 法律 / 时间 / 规则 (quy định cụ thể, có thể vi phạm); 遵照 + 指示 (làm theo chỉ thị). ×遵循交通规则 → 遵守交通规则."
  ],
  "usage": "Hay gặp: 遵循规律 / 逻辑 / 原则 / 法度 / 内心. Văn viết.",
  "collo": [
   "遵循规律",
   "遵循逻辑",
   "遵循原则",
   "遵循法度"
  ],
  "ex_zh": "任何投资最终都要遵循基本的商业逻辑，天下没有永远免费的午餐。",
  "ex_py": "Rènhé tóuzī zuìzhōng dōu yào zūnxún jīběn de shāngyè luójí, tiānxià méiyǒu yǒngyuǎn miǎnfèi de wǔcān.",
  "ex_vn": "Mọi khoản đầu tư rốt cuộc đều phải tuân theo logic kinh doanh cơ bản; trên đời không có bữa trưa nào miễn phí mãi mãi.",
  "exList": [
   {
    "zh": "任何投资最终都要遵循基本的商业逻辑，天下没有永远免费的午餐。",
    "vn": "Mọi khoản đầu tư rốt cuộc đều phải tuân theo logic kinh doanh cơ bản; trên đời không có bữa trưa nào miễn phí mãi mãi.",
    "py": "Rènhé tóuzī zuìzhōng dōu yào zūnxún jīběn de shāngyè luójí, tiānxià méiyǒu yǒngyuǎn miǎnfèi de wǔcān."
   },
   {
    "zh": "人类必须遵循自然规律，这样才能与自然和谐相处。",
    "vn": "Loài người phải tuân theo quy luật tự nhiên, như vậy mới có thể chung sống hài hoà với tự nhiên.",
    "py": "Rénlèi bìxū zūnxún zìrán guīlǜ, zhèyàng cáinéng yǔ zìrán héxié xiāngchǔ."
   },
   {
    "zh": "真正的自由不是为所欲为，而是在遵循内心的同时，也符合法度的要求。",
    "vn": "Tự do thật sự không phải là muốn làm gì thì làm, mà là vừa làm theo tiếng nói trái tim, vừa phù hợp yêu cầu của phép tắc.",
    "py": "Zhēnzhèng de zìyóu bú shì wéisuǒyùwéi, érshì zài zūnxún nèixīn de tóngshí, yě fúhé fǎdù de yāoqiú."
   }
  ],
  "colloFull": [
   {
    "zh": "遵循规律",
    "vn": "tuân theo quy luật",
    "py": "Zūnxún guīlǜ"
   },
   {
    "zh": "遵循逻辑",
    "vn": "theo đúng logic",
    "py": "Zūnxún luójí"
   },
   {
    "zh": "遵循原则",
    "vn": "tuân thủ nguyên tắc",
    "py": "Zūnxún yuánzé"
   },
   {
    "zh": "遵循法度",
    "vn": "tuân theo phép tắc",
    "py": "Zūnxún fǎdù"
   },
   {
    "zh": "遵循内心",
    "vn": "làm theo tiếng nói trái tim",
    "py": "Zūnxún nèixīn"
   }
  ],
  "patterns": [
   {
    "s": "遵循 + 规律 / 原则 / 逻辑",
    "m": "tuân theo …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Học ngoại ngữ phải tuân theo quy luật tuần tự tiến dần, đâu có chuyện một bước là thành.",
    "answer": "学外语要遵循循序渐进的规律，哪能一蹴而就呢？",
    "note": "Ôn 循序渐进 + 一蹴而就 (顶石 Bài 8).",
    "pair": "一蹴而就",
    "answerPy": "Xué wàiyǔ yào zūnxún xúnxùjiànjìn de guīlǜ, nǎ néng yícù'érjiù ne?"
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn hưởng lợi lâu dài, doanh nghiệp bắt buộc phải tuân theo quy luật thị trường; nếu không, chung quy sẽ bị thị trường đào thải.",
    "answer": "企业要想长期受益，就必须遵循市场规律，否则终究会被市场淘汰。",
    "note": "Ôn 终究 (顶石 Bài 8).",
    "pair": "终究",
    "answerPy": "Qǐyè yào xiǎng chángqī shòuyì, jiù bìxū zūnxún shìchǎng guīlǜ, fǒuzé zhōngjiū huì bèi shìchǎng táotài."
   }
  ]
 },
 {
  "n": 37,
  "zh": "悬念",
  "py": "xuánniàn",
  "pos": "Danh từ",
  "vn": "sự hồi hộp, điều chưa ngã ngũ; (毫无悬念) chắc chắn",
  "hv": "huyền niệm",
  "em": "❓",
  "lesson": 1,
  "explain": [
   "Sách: tâm lý quan tâm, chờ đợi của khán giả, độc giả khi thưởng thức kịch, phim hay tác phẩm văn nghệ — rất muốn biết diễn biến câu chuyện, số phận nhân vật mà không đoán trước được. Nghĩa rộng: điều còn bỏ ngỏ, chưa ngã ngũ. Trong bài: 免费时代的终结已经毫无悬念 — sự cáo chung của thời đại miễn phí đã chắc chắn, chẳng còn gì phải đoán.",
   "Cụm 毫无悬念 = không còn chút nghi vấn nào, kết quả đã rõ (thắng dễ dàng, chắc chắn) — có trong 趁热打铁 一. Khác: 设置悬念 (tạo tình tiết gây tò mò), 充满悬念 (đầy kịch tính). “Huyền niệm” không dùng trong tiếng Việt; phim “悬念片” = phim ly kỳ, hồi hộp."
  ],
  "usage": "Hay gặp: 毫无悬念, 没有悬念, 充满悬念, 设置悬念, 留下悬念.",
  "collo": [
   "毫无悬念",
   "充满悬念",
   "设置悬念",
   "留下悬念"
  ],
  "ex_zh": "免费时代的终结已经毫无悬念。",
  "ex_py": "Miǎnfèi shídài de zhōngjié yǐjīng háowú xuánniàn.",
  "ex_vn": "Sự cáo chung của thời đại miễn phí đã chẳng còn gì phải bàn cãi.",
  "exList": [
   {
    "zh": "免费时代的终结已经毫无悬念。",
    "vn": "Sự cáo chung của thời đại miễn phí đã chẳng còn gì phải bàn cãi.",
    "py": "Miǎnfèi shídài de zhōngjié yǐjīng háowú xuánniàn."
   },
   {
    "zh": "这部小说每一章的结尾都会留下一个悬念，让人忍不住往下看。",
    "vn": "Cuối mỗi chương tiểu thuyết này đều bỏ ngỏ một ẩn số, khiến người ta không nhịn được phải đọc tiếp.",
    "py": "Zhè bù xiǎoshuō měi yì zhāng de jiéwěi dōu huì liúxià yí ge xuánniàn, ràng rén rěnbuzhù wǎng xià kàn."
   },
   {
    "zh": "比赛还剩最后一分钟，比分仍然充满悬念。",
    "vn": "Trận đấu chỉ còn một phút cuối, tỉ số vẫn đầy kịch tính.",
    "py": "Bǐsài hái shèng zuìhòu yì fēnzhōng, bǐfēn réngrán chōngmǎn xuánniàn."
   }
  ],
  "colloFull": [
   {
    "zh": "毫无悬念",
    "vn": "chẳng còn gì phải đoán",
    "py": "Háowú xuánniàn"
   },
   {
    "zh": "充满悬念",
    "vn": "đầy kịch tính",
    "py": "Chōngmǎn xuánniàn"
   },
   {
    "zh": "设置悬念",
    "vn": "tạo tình tiết gây tò mò",
    "py": "Shèzhì xuánniàn"
   },
   {
    "zh": "留下悬念",
    "vn": "bỏ ngỏ, để lại ẩn số",
    "py": "Liúxià xuánniàn"
   },
   {
    "zh": "悬念迭起",
    "vn": "kịch tính dồn dập",
    "py": "Xuánniàn diéqǐ"
   }
  ],
  "patterns": [
   {
    "s": "毫无悬念地 + V",
    "m": "… một cách chắc chắn, không chút bất ngờ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trận chung kết này chẳng có gì kịch tính; đội chủ nhà thắng 5–0, khó trách khán giả về sớm.",
    "answer": "这场决赛毫无悬念，主队五比零获胜，难怪观众早早就走了。",
    "note": "Ôn 难怪 (điểm 6 bài này).",
    "pair": "难怪",
    "answerPy": "Zhè chǎng juésài háowú xuánniàn, zhǔduì wǔ bǐ líng huòshèng, nánguài guānzhòng zǎozǎo jiù zǒu le."
   },
   {
    "promptLang": "vi",
    "prompt": "Tác giả cố ý bỏ ngỏ ở đoạn kết; hoá ra là vì định viết phần hai.",
    "answer": "作者故意在结尾留下悬念，原来是打算写第二部。",
    "note": "难怪/原来 — hiểu ra nguyên nhân.",
    "pair": "原来",
    "answerPy": "Zuòzhě gùyì zài jiéwěi liúxià xuánniàn, yuánlái shì dǎsuàn xiě dì èr bù."
   }
  ]
 },
 {
  "n": 38,
  "zh": "注定",
  "py": "zhùdìng",
  "pos": "Động từ",
  "vn": "định sẵn, (số) đã định",
  "hv": "chú định",
  "em": "🔮",
  "lesson": 1,
  "explain": [
   "(Quy luật khách quan hay cái gọi là số phận) quyết định trước (（某种客观规律或所谓命运）预先决定). Trong bài: 走出免费的舒适区，注定伴随着痛苦指数的上升 — bước ra khỏi “vùng an toàn miễn phí” chắc chắn kéo theo chỉ số đau đớn tăng lên.",
   "Hay làm trạng ngữ trước động từ: 注定 + V / 注定要 / 注定会 (chắc chắn sẽ, định sẵn là). Cụm: 命中注定 (số trời đã định). Tiếng Việt: “định sẵn”, “ắt sẽ”, “số phận đã an bài”."
  ],
  "usage": "Hay gặp: 注定 + V, 注定要 / 会, 注定失败, 命中注定, 早已注定.",
  "collo": [
   "注定失败",
   "注定要吃亏",
   "命中注定",
   "早已注定"
  ],
  "ex_zh": "走出免费的舒适区，注定伴随着痛苦指数的上升。",
  "ex_py": "Zǒuchū miǎnfèi de shūshìqū, zhùdìng bànsuí zhe tòngkǔ zhǐshù de shàngshēng.",
  "ex_vn": "Bước ra khỏi vùng an toàn của sự miễn phí ắt sẽ kéo theo chỉ số đau đớn tăng lên.",
  "exList": [
   {
    "zh": "走出免费的舒适区，注定伴随着痛苦指数的上升。",
    "vn": "Bước ra khỏi vùng an toàn của sự miễn phí ắt sẽ kéo theo chỉ số đau đớn tăng lên.",
    "py": "Zǒuchū miǎnfèi de shūshìqū, zhùdìng bànsuí zhe tòngkǔ zhǐshù de shàngshēng."
   },
   {
    "zh": "没有准备的冒险，注定要失败。",
    "vn": "Mạo hiểm mà không chuẩn bị thì định sẵn là thất bại.",
    "py": "Méiyǒu zhǔnbèi de màoxiǎn, zhùdìng yào shībài."
   },
   {
    "zh": "他们俩在异国他乡相遇，好像是命中注定的。",
    "vn": "Hai người họ gặp nhau nơi đất khách, cứ như là số trời đã định.",
    "py": "Tāmen liǎ zài yìguó tāxiāng xiāngyù, hǎoxiàng shì mìngzhōng zhùdìng de."
   }
  ],
  "colloFull": [
   {
    "zh": "注定失败",
    "vn": "định sẵn thất bại",
    "py": "Zhùdìng shībài"
   },
   {
    "zh": "注定要吃亏",
    "vn": "ắt sẽ chịu thiệt",
    "py": "Zhùdìng yào chīkuī"
   },
   {
    "zh": "命中注定",
    "vn": "số trời đã định",
    "py": "Mìngzhōng zhùdìng"
   },
   {
    "zh": "早已注定",
    "vn": "đã định từ lâu",
    "py": "Zǎoyǐ zhùdìng"
   },
   {
    "zh": "注定不平凡",
    "vn": "định sẵn không tầm thường",
    "py": "Zhùdìng bù píngfán"
   }
  ],
  "patterns": [
   {
    "s": "注定 + (要 / 会) + V",
    "m": "định sẵn là …, ắt sẽ …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Một doanh nghiệp vi phạm lẽ thường mà đốt tiền thì đã định sẵn khó đi được xa.",
    "answer": "违背常理烧钱的企业，注定走不远。",
    "note": "Dùng từ 41, 42 bài này.",
    "pair": "违背常理",
    "answerPy": "Wéibèi chánglǐ shāo qián de qǐyè, zhùdìng zǒu bù yuǎn."
   },
   {
    "promptLang": "vi",
    "prompt": "Không ai sinh ra đã định sẵn nghèo khổ; số phận chung quy nằm trong tay chính mình.",
    "answer": "没有谁生来就注定贫穷，命运终究掌握在自己手里。",
    "note": "Ôn 终究 (顶石 Bài 8).",
    "pair": "终究",
    "answerPy": "Méiyǒu shuí shēnglái jiù zhùdìng pínqióng, mìngyùn zhōngjiū zhǎngwò zài zìjǐ shǒu li."
   }
  ]
 },
 {
  "n": 39,
  "zh": "迈",
  "py": "mài",
  "pos": "Động từ",
  "vn": "bước, sải bước; tiến tới",
  "hv": "mại",
  "em": "🚶",
  "lesson": 1,
  "explain": [
   "Nhấc chân bước về phía trước; bước qua (提脚向前走；跨). Nghĩa bóng rất hay dùng trong văn chính luận: 迈向成熟 (tiến tới trưởng thành), 迈出第一步, 迈上新台阶. Trong bài: 进入收费时代是互联网经济迈向成熟的标志.",
   "Động từ một âm tiết, thường đi với bổ ngữ: 迈出, 迈进, 迈过, 迈向, 迈上. Còn có nghĩa “già” trong 年迈 (tuổi cao). Tiếng Việt: “bước”, “sải bước”, “tiến tới”."
  ],
  "usage": "Hay gặp: 迈出第一步, 迈向成熟 / 未来, 迈进……的大门, 迈上新台阶, 年迈.",
  "collo": [
   "迈出第一步",
   "迈向成熟",
   "迈进大学校门",
   "迈上新台阶"
  ],
  "ex_zh": "还是应该承认进入收费时代是互联网经济迈向成熟的标志。",
  "ex_py": "Háishi yīnggāi chéngrèn jìnrù shōufèi shídài shì hùliánwǎng jīngjì màixiàng chéngshú de biāozhì.",
  "ex_vn": "Vẫn nên thừa nhận việc bước vào thời đại thu phí là dấu hiệu kinh tế Internet tiến tới trưởng thành.",
  "exList": [
   {
    "zh": "还是应该承认进入收费时代是互联网经济迈向成熟的标志。",
    "vn": "Vẫn nên thừa nhận việc bước vào thời đại thu phí là dấu hiệu kinh tế Internet tiến tới trưởng thành.",
    "py": "Háishi yīnggāi chéngrèn jìnrù shōufèi shídài shì hùliánwǎng jīngjì màixiàng chéngshú de biāozhì."
   },
   {
    "zh": "创业最难的是迈出第一步。",
    "vn": "Khởi nghiệp khó nhất là bước bước đầu tiên.",
    "py": "Chuàngyè zuì nán de shì màichū dì yī bù."
   },
   {
    "zh": "爬了一整天山，我累得连腿都迈不开了。",
    "vn": "Leo núi cả ngày, tôi mệt đến mức không nhấc nổi chân.",
    "py": "Pá le yì zhěngtiān shān, wǒ lèi de lián tuǐ dōu mài bu kāi le."
   }
  ],
  "colloFull": [
   {
    "zh": "迈出第一步",
    "vn": "bước bước đầu tiên",
    "py": "Màichū dì yī bù"
   },
   {
    "zh": "迈向成熟",
    "vn": "tiến tới trưởng thành",
    "py": "Màixiàng chéngshú"
   },
   {
    "zh": "迈进大学校门",
    "vn": "bước vào cổng trường đại học",
    "py": "Màijìn dàxué xiàomén"
   },
   {
    "zh": "迈上新台阶",
    "vn": "bước lên nấc thang mới",
    "py": "Màishang xīn táijiē"
   },
   {
    "zh": "迈不开腿",
    "vn": "không nhấc nổi chân",
    "py": "Mài bu kāi tuǐ"
   }
  ],
  "patterns": [
   {
    "s": "迈出 / 迈向 / 迈进 / 迈上 + N",
    "m": "bước ra / tiến tới / bước vào / bước lên …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Dám bước bước đầu tiên đã là không dễ; còn muốn một bước là thành công thì nói dễ hơn làm.",
    "answer": "敢迈出第一步已经不容易了，还想一步登天，谈何容易？",
    "note": "Ôn 谈何容易 (顶石 Bài 9).",
    "pair": "谈何容易",
    "answerPy": "Gǎn màichū dì yī bù yǐjīng bù róngyì le, hái xiǎng yíbù-dēngtiān, tánhé róngyì?"
   },
   {
    "promptLang": "vi",
    "prompt": "Bước vào cổng trường đại học không có nghĩa là có thể buông thả bản thân.",
    "answer": "迈进大学校门并不意味着可以放纵自己。",
    "note": "Ôn 意味着 (顶石 Bài 3).",
    "pair": "意味着",
    "answerPy": "Màijìn dàxué xiàomén bìng bú yìwèizhe kěyǐ fàngzòng zìjǐ."
   }
  ]
 },
 {
  "n": 40,
  "zh": "轻狂",
  "py": "qīngkuáng",
  "pos": "Tính từ",
  "vn": "bồng bột, ngông cuồng",
  "hv": "khinh cuồng",
  "em": "🎸",
  "lesson": 1,
  "explain": [
   "Nhẹ dạ, ngông cuồng (轻浮、狂妄). Cụm cố định: 年少轻狂 — tuổi trẻ bồng bột, ngông nghênh (thường nói với chút hoài niệm, không quá chê). Trong bài: 年少轻狂的乌托邦理想 — lý tưởng không tưởng bồng bột của tuổi trẻ (Internet thời đầu như một người trẻ ngông).",
   "Sắc thái: dùng một mình (为人轻狂) là chê, nặng; trong 年少轻狂 thì nhẹ, có khi tự giễu. Tiếng Việt: “bồng bột”, “ngông”, “xốc nổi”."
  ],
  "usage": "Hay gặp: 年少轻狂, 为人轻狂, 轻狂的举动. (từ mở rộng *)",
  "collo": [
   "年少轻狂",
   "为人轻狂",
   "轻狂的举动",
   "一时轻狂"
  ],
  "ex_zh": "年少轻狂的乌托邦理想不能支撑产业的持续健康发展。",
  "ex_py": "Niánshào qīngkuáng de wūtuōbāng lǐxiǎng bù néng zhīchēng chǎnyè de chíxù jiànkāng fāzhǎn.",
  "ex_vn": "Lý tưởng không tưởng bồng bột của tuổi trẻ không thể chống đỡ cho sự phát triển lành mạnh, bền vững của ngành.",
  "exList": [
   {
    "zh": "年少轻狂的乌托邦理想不能支撑产业的持续健康发展。",
    "vn": "Lý tưởng không tưởng bồng bột của tuổi trẻ không thể chống đỡ cho sự phát triển lành mạnh, bền vững của ngành.",
    "py": "Niánshào qīngkuáng de wūtuōbāng lǐxiǎng bù néng zhīchēng chǎnyè de chíxù jiànkāng fāzhǎn."
   },
   {
    "zh": "谁没有过年少轻狂的时候呢？",
    "vn": "Ai mà chẳng từng có thời tuổi trẻ bồng bột?",
    "py": "Shuí méiyǒu guo niánshào qīngkuáng de shíhou ne?"
   },
   {
    "zh": "他为人轻狂，说话从来不考虑别人的感受。",
    "vn": "Anh ta tính tình ngông cuồng, nói năng chẳng bao giờ nghĩ đến cảm nhận của người khác.",
    "py": "Tā wéirén qīngkuáng, shuōhuà cónglái bù kǎolǜ biérén de gǎnshòu."
   }
  ],
  "colloFull": [
   {
    "zh": "年少轻狂",
    "vn": "tuổi trẻ bồng bột",
    "py": "Niánshào qīngkuáng"
   },
   {
    "zh": "为人轻狂",
    "vn": "tính tình ngông cuồng",
    "py": "Wéirén qīngkuáng"
   },
   {
    "zh": "轻狂的举动",
    "vn": "hành động xốc nổi",
    "py": "Qīngkuáng de jǔdòng"
   },
   {
    "zh": "一时轻狂",
    "vn": "nhất thời bồng bột",
    "py": "Yìshí qīngkuáng"
   },
   {
    "zh": "轻狂自大",
    "vn": "ngông cuồng tự cao",
    "py": "Qīngkuáng zìdà"
   }
  ],
  "patterns": [
   {
    "s": "年少轻狂",
    "m": "tuổi trẻ bồng bột"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hồi trẻ bồng bột mà bỏ học thì khó trách; có điều bây giờ hối hận cũng chưa muộn.",
    "answer": "年少轻狂时退学也难怪，不过现在后悔也还来得及。",
    "note": "也难怪 = cũng khó trách (难怪 nghĩa động từ).",
    "pair": "也难怪",
    "answerPy": "Niánshào qīngkuáng shí tuìxué yě nánguài, búguò xiànzài hòuhuǐ yě hái láidejí."
   },
   {
    "promptLang": "vi",
    "prompt": "Nhìn lại những năm tháng bồng bột ấy, anh không khỏi bật cười.",
    "answer": "回想起那段年少轻狂的日子，他不由得笑了。",
    "note": "Ôn 不由得 (顶石 Bài 15).",
    "pair": "不由得",
    "answerPy": "Huíxiǎng qǐ nà duàn niánshào qīngkuáng de rìzi, tā bùyóude xiào le."
   }
  ]
 },
 {
  "n": 41,
  "zh": "违背",
  "py": "wéibèi",
  "pos": "Động từ",
  "vn": "đi ngược, làm trái, vi phạm",
  "hv": "vi bội",
  "em": "↩️",
  "lesson": 1,
  "explain": [
   "Làm trái, không tuân theo (违反；不遵守). Tân ngữ: 常理, 规律, 原则, 意愿, 诺言, 良心. Trong bài: 违背常理的烧钱狂欢 — cuộc “cuồng hoan đốt tiền” đi ngược lẽ thường.",
   "Phân biệt: 违背 + quy luật, ý nguyện, lời hứa, lương tâm (trừu tượng, đạo lý); 违反 + 法律 / 纪律 / 规定 (văn bản có điều khoản). Trái nghĩa: 遵循 (từ 36). ×违背交通规则 → 违反交通规则."
  ],
  "usage": "Hay gặp: 违背常理 / 规律 / 原则 / 诺言 / 意愿 / 良心.",
  "collo": [
   "违背常理",
   "违背规律",
   "违背诺言",
   "违背意愿"
  ],
  "ex_zh": "违背常理的烧钱狂欢只能是一场高风险的游戏。",
  "ex_py": "Wéibèi chánglǐ de shāo qián kuánghuān zhǐnéng shì yì chǎng gāo fēngxiǎn de yóuxì.",
  "ex_vn": "Cuộc cuồng hoan đốt tiền đi ngược lẽ thường chỉ có thể là một trò chơi rủi ro cao.",
  "exList": [
   {
    "zh": "违背常理的烧钱狂欢只能是一场高风险的游戏。",
    "vn": "Cuộc cuồng hoan đốt tiền đi ngược lẽ thường chỉ có thể là một trò chơi rủi ro cao.",
    "py": "Wéibèi chánglǐ de shāo qián kuánghuān zhǐnéng shì yì chǎng gāo fēngxiǎn de yóuxì."
   },
   {
    "zh": "我不能做违背良心的事。",
    "vn": "Tôi không thể làm chuyện trái lương tâm.",
    "py": "Wǒ bù néng zuò wéibèi liángxīn de shì."
   },
   {
    "zh": "他违背了自己的诺言，朋友们都很失望。",
    "vn": "Anh ấy đã nuốt lời, bạn bè ai cũng thất vọng.",
    "py": "Tā wéibèi le zìjǐ de nuòyán, péngyoumen dōu hěn shīwàng."
   }
  ],
  "colloFull": [
   {
    "zh": "违背常理",
    "vn": "trái lẽ thường",
    "py": "Wéibèi chánglǐ"
   },
   {
    "zh": "违背规律",
    "vn": "đi ngược quy luật",
    "py": "Wéibèi guīlǜ"
   },
   {
    "zh": "违背诺言",
    "vn": "nuốt lời",
    "py": "Wéibèi nuòyán"
   },
   {
    "zh": "违背意愿",
    "vn": "trái ý nguyện",
    "py": "Wéibèi yìyuàn"
   },
   {
    "zh": "违背良心",
    "vn": "trái lương tâm",
    "py": "Wéibèi liángxīn"
   }
  ],
  "patterns": [
   {
    "s": "违背 + 常理 / 规律 / 诺言",
    "m": "làm trái …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bắt trẻ con học trước chương trình là đi ngược quy luật trưởng thành, chẳng khác nào kéo cây cho mau lớn.",
    "answer": "让孩子提前学太多，是违背成长规律的，无异于揠苗助长。",
    "note": "Ôn 无异于 (顶石 Bài 10) + 揠苗助长 (顶石 Bài 15).",
    "pair": "无异于",
    "answerPy": "Ràng háizi tíqián xué tài duō, shì wéibèi chéngzhǎng guīlǜ de, wúyìyú yàmiáo-zhùzhǎng."
   },
   {
    "promptLang": "vi",
    "prompt": "Ép người khác làm việc trái ý nguyện, nói đến cùng là không tôn trọng người ta.",
    "answer": "逼别人做违背意愿的事，说到底是不尊重人。",
    "note": "Ôn 说到底 (顶石 Bài 6).",
    "pair": "说到底",
    "answerPy": "Bī biérén zuò wéibèi yìyuàn de shì, shuō dàodǐ shì bù zūnzhòng rén."
   }
  ]
 },
 {
  "n": 42,
  "zh": "常理",
  "py": "chánglǐ",
  "pos": "Danh từ",
  "vn": "lẽ thường, đạo lý thông thường",
  "hv": "thường lý",
  "em": "📏",
  "lesson": 1,
  "explain": [
   "Đạo lý thông thường (通常的道理). Cụm hay gặp: 违背常理 (trái lẽ thường), 按常理 / 照常理（说）(theo lẽ thường mà nói), 不合常理, 出乎常理. Trong bài: 违背常理的烧钱狂欢.",
   "按常理说 gần nghĩa 按说 (顶石 Bài 1): theo lý mà nói … (nhưng thực tế lại khác). Tiếng Việt: “lẽ thường”, “lý thường tình”."
  ],
  "usage": "Hay gặp: 违背常理, 不合常理, 按常理（说）, 出乎常理, 人之常理.",
  "collo": [
   "违背常理",
   "不合常理",
   "按常理说",
   "出乎常理"
  ],
  "ex_zh": "违背常理的烧钱狂欢只能是一场高风险的游戏。",
  "ex_py": "Wéibèi chánglǐ de shāo qián kuánghuān zhǐnéng shì yì chǎng gāo fēngxiǎn de yóuxì.",
  "ex_vn": "Cuộc cuồng hoan đốt tiền đi ngược lẽ thường chỉ có thể là một trò chơi rủi ro cao.",
  "exList": [
   {
    "zh": "违背常理的烧钱狂欢只能是一场高风险的游戏。",
    "vn": "Cuộc cuồng hoan đốt tiền đi ngược lẽ thường chỉ có thể là một trò chơi rủi ro cao.",
    "py": "Wéibèi chánglǐ de shāo qián kuánghuān zhǐnéng shì yì chǎng gāo fēngxiǎn de yóuxì."
   },
   {
    "zh": "按常理说，商家不会做赔本的买卖。",
    "vn": "Theo lẽ thường, người buôn sẽ không làm chuyện buôn bán lỗ vốn.",
    "py": "Àn chánglǐ shuō, shāngjiā bú huì zuò péiběn de mǎimai."
   },
   {
    "zh": "他的解释不合常理，谁都不会相信。",
    "vn": "Lời giải thích của anh ta không hợp lẽ thường, chẳng ai tin cả.",
    "py": "Tā de jiěshì bù hé chánglǐ, shuí dōu bú huì xiāngxìn."
   }
  ],
  "colloFull": [
   {
    "zh": "违背常理",
    "vn": "trái lẽ thường",
    "py": "Wéibèi chánglǐ"
   },
   {
    "zh": "不合常理",
    "vn": "không hợp lẽ thường",
    "py": "Bù hé chánglǐ"
   },
   {
    "zh": "按常理说",
    "vn": "theo lẽ thường mà nói",
    "py": "Àn chánglǐ shuō"
   },
   {
    "zh": "出乎常理",
    "vn": "vượt ngoài lẽ thường",
    "py": "Chūhū chánglǐ"
   },
   {
    "zh": "人之常理",
    "vn": "lẽ thường tình của con người",
    "py": "Rén zhī chánglǐ"
   }
  ],
  "patterns": [
   {
    "s": "按 / 照常理（说），……",
    "m": "theo lẽ thường mà nói …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Theo lẽ thường, hàng rẻ đến mức này thì nhà buôn chắc chắn lỗ; khó trách người ta nghi là hàng giả.",
    "answer": "按常理，东西便宜到这种地步，商家肯定亏本，难怪大家怀疑是假货。",
    "note": "Ôn 到……地步 (顶石 Bài 10).",
    "pair": "到……地步",
    "answerPy": "Àn chánglǐ, dōngxi piányi dào zhè zhǒng dìbù, shāngjiā kěndìng kuīběn, nánguài dàjiā huáiyí shì jiǎhuò."
   },
   {
    "promptLang": "vi",
    "prompt": "Việc trái lẽ thường thì đằng sau thường có lý do khác; chi bằng hỏi thêm một câu.",
    "answer": "违背常理的事背后往往另有原因，不妨多问一句。",
    "note": "Ôn 不妨 (顶石 Bài 2).",
    "pair": "不妨",
    "answerPy": "Wéibèi chánglǐ de shì bèihòu wǎngwǎng lìng yǒu yuányīn, bùfáng duō wèn yí jù."
   }
  ]
 },
 {
  "n": 43,
  "zh": "狂欢",
  "py": "kuánghuān",
  "pos": "Động từ",
  "vn": "vui chơi cuồng nhiệt, cuồng hoan",
  "hv": "cuồng hoan",
  "em": "🎉",
  "lesson": 1,
  "explain": [
   "Vui chơi thả cửa (纵情欢乐). Danh từ hoá: 一场狂欢 (một cuộc vui điên cuồng), 狂欢节 (lễ hội carnival). Trong bài dùng nghĩa bóng chê: 违背常理的烧钱狂欢 — “bữa tiệc” đốt tiền điên cuồng.",
   "Tiếng Việt có “cuồng hoan” nhưng ít dùng; nói “vui chơi cuồng nhiệt”, “quẩy”, “lễ hội”. 购物狂欢节 = lễ hội mua sắm (như ngày 11/11). Khi đi với tiền, đầu tư → hàm ý phê phán: chơi quá trớn, không nghĩ hậu quả."
  ],
  "usage": "Hay gặp: 一场狂欢, 狂欢节, 通宵狂欢, 购物狂欢, 资本狂欢 (phê phán).",
  "collo": [
   "一场狂欢",
   "狂欢节",
   "通宵狂欢",
   "购物狂欢"
  ],
  "ex_zh": "违背常理的烧钱狂欢只能是一场高风险的游戏。",
  "ex_py": "Wéibèi chánglǐ de shāo qián kuánghuān zhǐnéng shì yì chǎng gāo fēngxiǎn de yóuxì.",
  "ex_vn": "Cuộc cuồng hoan đốt tiền đi ngược lẽ thường chỉ có thể là một trò chơi rủi ro cao.",
  "exList": [
   {
    "zh": "违背常理的烧钱狂欢只能是一场高风险的游戏。",
    "vn": "Cuộc cuồng hoan đốt tiền đi ngược lẽ thường chỉ có thể là một trò chơi rủi ro cao.",
    "py": "Wéibèi chánglǐ de shāo qián kuánghuān zhǐnéng shì yì chǎng gāo fēngxiǎn de yóuxì."
   },
   {
    "zh": "夺冠的那天晚上，全城的球迷在街上狂欢到天亮。",
    "vn": "Tối hôm giành chức vô địch, người hâm mộ cả thành phố vui chơi trên phố đến sáng.",
    "py": "Duóguàn de nàtiān wǎnshang, quán chéng de qiúmí zài jiē shang kuánghuān dào tiānliàng."
   },
   {
    "zh": "“双十一”购物狂欢过后，很多人看着账单后悔了。",
    "vn": "Sau đại tiệc mua sắm “11/11”, nhiều người nhìn hoá đơn mà hối hận.",
    "py": "“Shuāng Shíyī” gòuwù kuánghuān guòhòu, hěn duō rén kànzhe zhàngdān hòuhuǐ le."
   }
  ],
  "colloFull": [
   {
    "zh": "一场狂欢",
    "vn": "một cuộc cuồng hoan",
    "py": "Yì chǎng kuánghuān"
   },
   {
    "zh": "狂欢节",
    "vn": "lễ hội carnival",
    "py": "Kuánghuānjié"
   },
   {
    "zh": "通宵狂欢",
    "vn": "vui chơi thâu đêm",
    "py": "Tōngxiāo kuánghuān"
   },
   {
    "zh": "购物狂欢",
    "vn": "đại tiệc mua sắm",
    "py": "Gòuwù kuánghuān"
   },
   {
    "zh": "资本的狂欢",
    "vn": "cuộc vui của tư bản",
    "py": "Zīběn de kuánghuān"
   }
  ],
  "patterns": [
   {
    "s": "一场……的狂欢",
    "m": "một cuộc cuồng hoan …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cuộc vui chơi qua đi, thứ còn lại cho thành phố là cả phố rác.",
    "answer": "狂欢过后，留给城市的是满街的垃圾。",
    "note": "Câu tả cảnh, 留给……的是…….",
    "pair": "留给……的是",
    "answerPy": "Kuánghuān guòhòu, liú gěi chéngshì de shì mǎn jiē de lājī."
   },
   {
    "promptLang": "vi",
    "prompt": "Đại tiệc mua sắm nhìn thì có lợi, thực ra không ít hàng hoá trước đó đã tăng giá rồi.",
    "answer": "购物狂欢看似划算，实则不少商品事先就涨了价。",
    "note": "Ôn 看似……实则…… (顶石 Bài 12).",
    "pair": "看似",
    "answerPy": "Gòuwù kuánghuān kànsì huásuàn, shízé bùshǎo shāngpǐn shìxiān jiù zhǎng le jià."
   }
  ]
 },
 {
  "n": 44,
  "zh": "管控",
  "py": "guǎnkòng",
  "pos": "Động từ",
  "vn": "quản lý và kiểm soát",
  "hv": "quản khống",
  "em": "🎛️",
  "lesson": 1,
  "explain": [
   "Quản lý, khống chế; quản chế (管理控制；管制). Văn bản hành chính, kinh tế: 风险管控, 加强管控, 严格管控. Trong bài: 进行有效的风险管控 — tiến hành kiểm soát rủi ro hiệu quả.",
   "Tiếng Việt: “kiểm soát”, “quản lý chặt”. Hay đi với 进行 / 加强 / 放松 + 管控. Gần nghĩa: 管制 (có tính bắt buộc của nhà nước: 交通管制), 控制."
  ],
  "usage": "Hay gặp: 风险管控, 加强管控, 严格管控, 进行管控, 成本管控. (từ mở rộng *)",
  "collo": [
   "风险管控",
   "加强管控",
   "严格管控",
   "成本管控"
  ],
  "ex_zh": "以合理的利润预期为前提进行有效的风险管控，金融投资才会有长期的社会效益。",
  "ex_py": "Yǐ hélǐ de lìrùn yùqī wéi qiántí jìnxíng yǒuxiào de fēngxiǎn guǎnkòng, jīnróng tóuzī cái huì yǒu chángqī de shèhuì xiàoyì.",
  "ex_vn": "Lấy kỳ vọng lợi nhuận hợp lý làm tiền đề để kiểm soát rủi ro hiệu quả, đầu tư tài chính mới có hiệu quả xã hội lâu dài.",
  "exList": [
   {
    "zh": "以合理的利润预期为前提进行有效的风险管控，金融投资才会有长期的社会效益。",
    "vn": "Lấy kỳ vọng lợi nhuận hợp lý làm tiền đề để kiểm soát rủi ro hiệu quả, đầu tư tài chính mới có hiệu quả xã hội lâu dài.",
    "py": "Yǐ hélǐ de lìrùn yùqī wéi qiántí jìnxíng yǒuxiào de fēngxiǎn guǎnkòng, jīnróng tóuzī cái huì yǒu chángqī de shèhuì xiàoyì."
   },
   {
    "zh": "公司对成本进行严格管控，一年下来省了不少钱。",
    "vn": "Công ty kiểm soát chặt chi phí, một năm tiết kiệm được khá nhiều.",
    "py": "Gōngsī duì chéngběn jìnxíng yángé guǎnkòng, yì nián xiàlai shěng le bùshǎo qián."
   },
   {
    "zh": "节假日期间，景区对游客人数进行了管控。",
    "vn": "Trong dịp lễ, khu thắng cảnh đã kiểm soát số lượng du khách.",
    "py": "Jiéjiàrì qījiān, jǐngqū duì yóukè rénshù jìnxíng le guǎnkòng."
   }
  ],
  "colloFull": [
   {
    "zh": "风险管控",
    "vn": "kiểm soát rủi ro",
    "py": "Fēngxiǎn guǎnkòng"
   },
   {
    "zh": "加强管控",
    "vn": "tăng cường kiểm soát",
    "py": "Jiāqiáng guǎnkòng"
   },
   {
    "zh": "严格管控",
    "vn": "kiểm soát nghiêm ngặt",
    "py": "Yángé guǎnkòng"
   },
   {
    "zh": "成本管控",
    "vn": "kiểm soát chi phí",
    "py": "Chéngběn guǎnkòng"
   },
   {
    "zh": "放松管控",
    "vn": "nới lỏng kiểm soát",
    "py": "Fàngsōng guǎnkòng"
   }
  ],
  "patterns": [
   {
    "s": "对 + N + 进行管控",
    "m": "kiểm soát …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Kiểm soát rủi ro tưởng là việc của ngân hàng, thực ra mỗi người cũng nên học cách quản lý tiền của mình.",
    "answer": "风险管控看似是银行的事，其实每个人也应该学会管好自己的钱。",
    "note": "Ôn 看似 (顶石 Bài 12).",
    "pair": "看似",
    "answerPy": "Fēngxiǎn guǎnkòng kànsì shì yínháng de shì, qíshí měi ge rén yě yīnggāi xuéhuì guǎn hǎo zìjǐ de qián."
   },
   {
    "promptLang": "vi",
    "prompt": "Ngay cả công ty lớn còn kiểm soát không xuể, huống hồ là công ty nhỏ mới thành lập.",
    "answer": "大公司都管控不过来，何况刚成立的小公司呢？",
    "note": "Ôn 何况 (顶石 Bài 12).",
    "pair": "何况",
    "answerPy": "Dà gōngsī dōu guǎnkòng bú guòlai, hékuàng gāng chénglì de xiǎo gōngsī ne?"
   }
  ]
 },
 {
  "n": 45,
  "zh": "留恋",
  "py": "liúliàn",
  "pos": "Động từ",
  "vn": "lưu luyến, quyến luyến, tiếc nuối không muốn rời",
  "hv": "lưu luyến",
  "em": "🥀",
  "lesson": 1,
  "explain": [
   "Không nỡ rời bỏ hay xa (不忍舍弃或离开). Theo 词语搭配: 留恋往事, 留恋过去, 值得留恋, 毫不留恋. Trong bài: 或许可以怀念却不值得留恋 — có lẽ có thể hoài niệm, nhưng không đáng để luyến tiếc (níu kéo).",
   "Hán Việt “lưu luyến” — trùng khít. Phân biệt với 怀念 (nhớ về cái đã qua, chỉ là tình cảm) — 留恋 còn hàm ý muốn níu giữ, không muốn buông; xem phần Phân biệt từ. Bài khoá dùng chính cặp này để tạo đối lập."
  ],
  "usage": "Hay gặp: 留恋过去 / 往事 / 家乡, 值得留恋, 毫不留恋, 恋恋不舍 (gần nghĩa).",
  "collo": [
   "留恋过去",
   "留恋往事",
   "值得留恋",
   "毫不留恋"
  ],
  "ex_zh": "热钱烧出来的免费时代或许可以怀念却不值得留恋，免费午餐可以休矣！",
  "ex_py": "Rèqián shāo chūlai de miǎnfèi shídài huòxǔ kěyǐ huáiniàn què bù zhíde liúliàn, miǎnfèi wǔcān kěyǐ xiū yǐ!",
  "ex_vn": "Thời đại miễn phí do tiền nóng đốt ra có lẽ có thể hoài niệm, nhưng chẳng đáng để luyến tiếc — bữa trưa miễn phí nên dừng lại thôi!",
  "exList": [
   {
    "zh": "热钱烧出来的免费时代或许可以怀念却不值得留恋，免费午餐可以休矣！",
    "vn": "Thời đại miễn phí do tiền nóng đốt ra có lẽ có thể hoài niệm, nhưng chẳng đáng để luyến tiếc — bữa trưa miễn phí nên dừng lại thôi!",
    "py": "Rèqián shāo chūlai de miǎnfèi shídài huòxǔ kěyǐ huáiniàn què bù zhíde liúliàn, miǎnfèi wǔcān kěyǐ xiū yǐ!"
   },
   {
    "zh": "我们不应总留恋过去，而应该多多展望未来。",
    "vn": "Chúng ta không nên cứ luyến tiếc quá khứ, mà nên hướng về tương lai nhiều hơn.",
    "py": "Wǒmen bù yīng zǒng liúliàn guòqu, ér yīnggāi duōduō zhǎnwàng wèilái."
   },
   {
    "zh": "毕业这么多年了，大家仍然十分留恋自己的母校。",
    "vn": "Tốt nghiệp bao nhiêu năm rồi, mọi người vẫn rất lưu luyến ngôi trường cũ.",
    "py": "Bìyè zhème duō nián le, dàjiā réngrán shífēn liúliàn zìjǐ de mǔxiào."
   }
  ],
  "colloFull": [
   {
    "zh": "留恋过去",
    "vn": "luyến tiếc quá khứ",
    "py": "Liúliàn guòqu"
   },
   {
    "zh": "留恋往事",
    "vn": "lưu luyến chuyện cũ",
    "py": "Liúliàn wǎngshì"
   },
   {
    "zh": "值得留恋",
    "vn": "đáng lưu luyến",
    "py": "Zhíde liúliàn"
   },
   {
    "zh": "毫不留恋",
    "vn": "chẳng chút luyến tiếc",
    "py": "Háobù liúliàn"
   },
   {
    "zh": "留恋校园生活",
    "vn": "lưu luyến đời sinh viên",
    "py": "Liúliàn xiàoyuán shēnghuó"
   }
  ],
  "patterns": [
   {
    "s": "（不）值得留恋",
    "m": "(không) đáng lưu luyến"
   },
   {
    "s": "毫不留恋地 + V",
    "m": "dứt khoát …, chẳng chút luyến tiếc"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Anh ấy dứt khoát rời công ty cũ, chẳng chút luyến tiếc; nói đến cùng, ở đó anh ấy đã chịu quá nhiều ấm ức.",
    "answer": "他毫不留恋地离开了老公司，说到底，他在那里受了太多委屈。",
    "note": "Ôn 说到底 (顶石 Bài 6).",
    "pair": "说到底",
    "answerPy": "Tā háobù liúliàn de líkāi le lǎo gōngsī, shuō dàodǐ, tā zài nàli shòu le tài duō wěiqu."
   },
   {
    "promptLang": "vi",
    "prompt": "Thời học sinh tuy vất vả nhưng đáng lưu luyến; dù sao cũng chẳng bao giờ quay lại được nữa.",
    "answer": "学生时代虽然辛苦，却值得留恋，毕竟再也回不去了。",
    "note": "毕竟 = dù sao, rốt cuộc.",
    "pair": "毕竟",
    "answerPy": "Xuésheng shídài suīrán xīnkǔ, què zhíde liúliàn, bìjìng zài yě huí bu qù le."
   }
  ]
 },
 {
  "n": 46,
  "zh": "休",
  "py": "xiū",
  "pos": "Động từ",
  "vn": "thôi, dừng lại, chấm dứt",
  "hv": "hưu",
  "em": "✋",
  "lesson": 1,
  "explain": [
   "Dừng lại; thôi (停止；罢休). Nghĩa văn ngôn, khác 休息 (nghỉ ngơi). Trong bài chỉ dùng trong khung ……可以休矣 — (cái gì đó) nên dừng được rồi (xem điểm ngữ pháp 5). Ngoài ra còn gặp: 争论不休 (cãi nhau không dứt), 不肯罢休 (không chịu thôi), 喋喋不休 (nói luôn mồm).",
   "Hán Việt “hưu” (nghỉ hưu = 退休): cùng gốc “thôi, nghỉ”. Lưu ý: 休 trong nghĩa này hầu như không đứng một mình trong khẩu ngữ hiện đại; chỉ gặp trong cụm cố định, văn viết."
  ],
  "usage": "Hay gặp: ……可以休矣, 争论不休, 不肯罢休, 喋喋不休, 万事皆休. (từ mở rộng *)",
  "collo": [
   "可以休矣",
   "争论不休",
   "不肯罢休",
   "喋喋不休"
  ],
  "ex_zh": "热钱烧出来的免费时代或许可以怀念却不值得留恋，免费午餐可以休矣！",
  "ex_py": "Rèqián shāo chūlai de miǎnfèi shídài huòxǔ kěyǐ huáiniàn què bù zhíde liúliàn, miǎnfèi wǔcān kěyǐ xiū yǐ!",
  "ex_vn": "Thời đại miễn phí do tiền nóng đốt ra có lẽ có thể hoài niệm, nhưng chẳng đáng để luyến tiếc — bữa trưa miễn phí nên dừng lại thôi!",
  "exList": [
   {
    "zh": "热钱烧出来的免费时代或许可以怀念却不值得留恋，免费午餐可以休矣！",
    "vn": "Thời đại miễn phí do tiền nóng đốt ra có lẽ có thể hoài niệm, nhưng chẳng đáng để luyến tiếc — bữa trưa miễn phí nên dừng lại thôi!",
    "py": "Rèqián shāo chūlai de miǎnfèi shídài huòxǔ kěyǐ huáiniàn què bù zhíde liúliàn, miǎnfèi wǔcān kěyǐ xiū yǐ!"
   },
   {
    "zh": "两个人为了一件小事争论不休，谁也不让谁。",
    "vn": "Hai người tranh cãi không dứt vì một chuyện nhỏ, chẳng ai nhường ai.",
    "py": "Liǎng gè rén wèile yí jiàn xiǎoshì zhēnglùn-bùxiū, shuí yě bú ràng shuí."
   },
   {
    "zh": "没拿到赔偿，他是不会善罢甘休的。",
    "vn": "Chưa nhận được bồi thường, anh ta sẽ không chịu bỏ qua đâu.",
    "py": "Méi nádào péicháng, tā shì bú huì shànbà-gānxiū de."
   }
  ],
  "colloFull": [
   {
    "zh": "可以休矣",
    "vn": "nên dừng được rồi",
    "py": "Kěyǐ xiū yǐ"
   },
   {
    "zh": "争论不休",
    "vn": "tranh cãi không dứt",
    "py": "Zhēnglùn-bùxiū"
   },
   {
    "zh": "不肯罢休",
    "vn": "không chịu thôi",
    "py": "Bù kěn bàxiū"
   },
   {
    "zh": "喋喋不休",
    "vn": "nói luôn mồm",
    "py": "Diédié-bùxiū"
   },
   {
    "zh": "一刻不休",
    "vn": "không ngừng một khắc",
    "py": "Yíkè-bùxiū"
   }
  ],
  "patterns": [
   {
    "s": "……可以休矣",
    "m": "… nên dừng lại được rồi"
   },
   {
    "s": "V + 不休",
    "m": "… không dứt"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bàn đi bàn lại cả buổi sáng, mọi người vẫn tranh luận không dứt; xem ra hôm nay khó có kết quả.",
    "answer": "讨论了一上午，大家还是争论不休，看来今天难有结果。",
    "note": "Cụm 争论不休.",
    "pair": "争论不休",
    "answerPy": "Tǎolùn le yí shàngwǔ, dàjiā háishi zhēnglùn-bùxiū, kànlái jīntiān nán yǒu jiéguǒ."
   },
   {
    "promptLang": "vi",
    "prompt": "Cô ấy cằn nhằn mãi không thôi, đến chú chó cũng trốn vào phòng.",
    "answer": "她喋喋不休地抱怨，连小狗都躲进了房间。",
    "note": "喋喋不休 (thành ngữ HSK 6).",
    "pair": "喋喋不休",
    "answerPy": "Tā diédié-bùxiū de bàoyuàn, lián xiǎogǒu dōu duǒ jìn le fángjiān."
   }
  ]
 },
 {
  "n": 47,
  "zh": "矣",
  "py": "yǐ",
  "pos": "Trợ từ",
  "vn": "(trợ từ văn ngôn cuối câu) rồi",
  "hv": "hĩ",
  "em": "📜",
  "lesson": 1,
  "explain": [
   "Trợ từ văn ngôn đặt cuối câu, tương đương 了 (用在句末，跟“了”相同). Trong bài: 免费午餐可以休矣！— bữa trưa miễn phí nên thôi được rồi! Dùng 矣 làm câu văn trang trọng, có hơi hướm cổ, đôi khi pha chút châm biếm.",
   "Chỉ gặp trong văn viết hoặc cụm cổ: 足矣 (đủ rồi), 久矣 (lâu rồi), 晚矣 (muộn rồi), 悔之晚矣 (hối thì đã muộn), 可以休矣. Hán Việt “hĩ” — học sinh đọc Hán văn sẽ quen (thường đặt cuối câu cảm thán). Khẩu ngữ tuyệt đối không dùng thay 了."
  ],
  "usage": "Hay gặp: 足矣, 久矣, 悔之晚矣, 可以休矣, 由来久矣. Chỉ văn viết.",
  "collo": [
   "足矣",
   "悔之晚矣",
   "由来久矣",
   "可以休矣"
  ],
  "ex_zh": "热钱烧出来的免费时代或许可以怀念却不值得留恋，免费午餐可以休矣！",
  "ex_py": "Rèqián shāo chūlai de miǎnfèi shídài huòxǔ kěyǐ huáiniàn què bù zhíde liúliàn, miǎnfèi wǔcān kěyǐ xiū yǐ!",
  "ex_vn": "Thời đại miễn phí do tiền nóng đốt ra có lẽ có thể hoài niệm, nhưng chẳng đáng để luyến tiếc — bữa trưa miễn phí nên dừng lại thôi!",
  "exList": [
   {
    "zh": "热钱烧出来的免费时代或许可以怀念却不值得留恋，免费午餐可以休矣！",
    "vn": "Thời đại miễn phí do tiền nóng đốt ra có lẽ có thể hoài niệm, nhưng chẳng đáng để luyến tiếc — bữa trưa miễn phí nên dừng lại thôi!",
    "py": "Rèqián shāo chūlai de miǎnfèi shídài huòxǔ kěyǐ huáiniàn què bù zhíde liúliàn, miǎnfèi wǔcān kěyǐ xiū yǐ!"
   },
   {
    "zh": "能有一个知心朋友，此生足矣。",
    "vn": "Có được một người bạn tri kỷ, đời này thế là đủ.",
    "py": "Néng yǒu yí ge zhīxīn péngyou, cǐshēng zú yǐ."
   },
   {
    "zh": "年轻时不好好学习，等到老了，悔之晚矣。",
    "vn": "Lúc trẻ không chăm học, đến khi già rồi, hối thì đã muộn.",
    "py": "Niánqīng shí bù hǎohāo xuéxí, děngdào lǎo le, huǐ zhī wǎn yǐ."
   }
  ],
  "colloFull": [
   {
    "zh": "足矣",
    "vn": "đủ rồi",
    "py": "Zú yǐ"
   },
   {
    "zh": "悔之晚矣",
    "vn": "hối thì đã muộn",
    "py": "Huǐ zhī wǎn yǐ"
   },
   {
    "zh": "由来久矣",
    "vn": "có từ lâu rồi",
    "py": "Yóulái jiǔ yǐ"
   },
   {
    "zh": "可以休矣",
    "vn": "nên dừng rồi",
    "py": "Kěyǐ xiū yǐ"
   },
   {
    "zh": "此生足矣",
    "vn": "đời này thế là đủ",
    "py": "Cǐshēng zú yǐ"
   }
  ],
  "patterns": [
   {
    "s": "……矣 (= ……了, văn viết)",
    "m": "… rồi"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thói quen “cái gì cũng muốn miễn phí” đã có từ lâu; muốn thay đổi một sớm một chiều thì nói dễ hơn làm.",
    "answer": "“什么都想免费”的习惯由来久矣，想一朝一夕改变，谈何容易。",
    "note": "Ôn 一朝一夕 + 谈何容易 (顶石 Bài 9).",
    "pair": "谈何容易",
    "answerPy": "“Shénme dōu xiǎng miǎnfèi” de xíguàn yóulái jiǔ yǐ, xiǎng yìzhāo-yìxī gǎibiàn, tánhé róngyì."
   },
   {
    "promptLang": "vi",
    "prompt": "Đợi đến khi tiền nóng rút hết mới tỉnh ra thì hối đã muộn.",
    "answer": "等到热钱都撤离了才醒悟，悔之晚矣。",
    "note": "Cụm 悔之晚矣 (văn viết).",
    "pair": "悔之晚矣",
    "answerPy": "Děngdào rèqián dōu chèlí le cái xǐngwù, huǐ zhī wǎn yǐ."
   }
  ]
 },
 {
  "n": 48,
  "zh": "逐一",
  "py": "zhúyī",
  "pos": "Phó từ",
  "vn": "lần lượt từng cái một",
  "hv": "trục nhất",
  "em": "🔢",
  "lesson": 1,
  "explain": [
   "Một cái nối tiếp một cái; từng cái một (一个接一个地；逐个). Văn viết, đứng trước động từ: 逐一检查, 逐一核对, 逐一解答. Trong bài: 当年埋下的雷会逐一引爆 — những quả mìn chôn năm xưa sẽ lần lượt phát nổ.",
   "Đồng nghĩa: 逐个, 一一 (一一介绍). Lưu ý pinyin: zhúyī — 一 ở đây đứng cuối từ nên giữ thanh 1, không biến điệu. Khẩu ngữ hay nói 一个一个地."
  ],
  "usage": "Hay gặp: 逐一 + 检查 / 核对 / 解答 / 落实 / 引爆. Văn viết. (từ mở rộng *)",
  "collo": [
   "逐一检查",
   "逐一核对",
   "逐一解答",
   "逐一落实"
  ],
  "ex_zh": "当年埋下的雷会逐一引爆——没有侥幸，只有瑞幸。",
  "ex_py": "Dāngnián máixià de léi huì zhúyī yǐnbào — méiyǒu jiǎoxìng, zhǐyǒu Ruìxìng.",
  "ex_vn": "Những quả mìn chôn năm xưa sẽ lần lượt phát nổ — không có may mắn nào, chỉ có “Luckin”.",
  "exList": [
   {
    "zh": "当年埋下的雷会逐一引爆——没有侥幸，只有瑞幸。",
    "vn": "Những quả mìn chôn năm xưa sẽ lần lượt phát nổ — không có may mắn nào, chỉ có “Luckin”.",
    "py": "Dāngnián máixià de léi huì zhúyī yǐnbào — méiyǒu jiǎoxìng, zhǐyǒu Ruìxìng."
   },
   {
    "zh": "老师把同学们的问题逐一记下来，下课后逐一解答。",
    "vn": "Thầy ghi lại từng câu hỏi của học sinh, sau giờ học giải đáp lần lượt từng câu.",
    "py": "Lǎoshī bǎ tóngxuémen de wèntí zhúyī jì xiàlai, xiàkè hòu zhúyī jiědá."
   },
   {
    "zh": "出发前，导游逐一核对了每位游客的护照。",
    "vn": "Trước khi xuất phát, hướng dẫn viên đối chiếu hộ chiếu của từng du khách.",
    "py": "Chūfā qián, dǎoyóu zhúyī héduì le měi wèi yóukè de hùzhào."
   }
  ],
  "colloFull": [
   {
    "zh": "逐一检查",
    "vn": "kiểm tra từng cái",
    "py": "Zhúyī jiǎnchá"
   },
   {
    "zh": "逐一核对",
    "vn": "đối chiếu từng mục",
    "py": "Zhúyī héduì"
   },
   {
    "zh": "逐一解答",
    "vn": "giải đáp lần lượt",
    "py": "Zhúyī jiědá"
   },
   {
    "zh": "逐一落实",
    "vn": "triển khai từng việc",
    "py": "Zhúyī luòshí"
   },
   {
    "zh": "逐一引爆",
    "vn": "lần lượt phát nổ",
    "py": "Zhúyī yǐnbào"
   }
  ],
  "patterns": [
   {
    "s": "逐一 + V",
    "m": "lần lượt … từng cái"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những vấn đề tồn đọng của công ty được lần lượt phơi bày; khó trách cổ phiếu giảm mạnh như vậy.",
    "answer": "公司积累的问题被逐一曝光，难怪股价跌得这么厉害。",
    "note": "Ôn 难怪 (điểm 6 bài này).",
    "pair": "难怪",
    "answerPy": "Gōngsī jīlěi de wèntí bèi zhúyī bàoguāng, nánguài gǔjià diē de zhème lìhai."
   },
   {
    "promptLang": "vi",
    "prompt": "Bản kế hoạch có mười điều, chúng ta phải triển khai từng điều một, chứ không thể một bước là xong.",
    "answer": "计划一共十条，我们要逐一落实，不可能一蹴而就。",
    "note": "Ôn 一蹴而就 (顶石 Bài 8).",
    "pair": "一蹴而就",
    "answerPy": "Jìhuà yígòng shí tiáo, wǒmen yào zhúyī luòshí, bù kěnéng yícù'érjiù."
   }
  ]
 },
 {
  "n": 49,
  "zh": "雷",
  "py": "léi",
  "pos": "Danh từ",
  "vn": "mìn (địa lôi); (bóng) quả bom nổ chậm, rủi ro tiềm ẩn",
  "hv": "lôi",
  "em": "💣",
  "lesson": 1,
  "explain": [
   "Sách: mìn — vũ khí, một loại vật nổ chôn dưới đất (地雷，武器，埋入地下的一种爆炸物). Nghĩa thường ngày khác: sấm (打雷). Trong bài nghĩa bóng: 当年埋下的雷 — những “quả mìn” (rủi ro, gian dối) chôn từ năm xưa.",
   "Tiếng mạng Trung rất hay dùng: 踩雷 (giẫm mìn = mua phải hàng tệ, gặp chuyện xấu), 排雷 (gỡ mìn = loại bỏ rủi ro), 爆雷 (nổ mìn = công ty / sàn P2P vỡ nợ đột ngột). Tiếng Việt: “quả bom nổ chậm”, “rủi ro tiềm ẩn”, “dính phốt”."
  ],
  "usage": "Hay gặp: 埋雷, 踩雷, 排雷, 爆雷, 地雷. Nghĩa bóng phổ biến trên mạng.",
  "collo": [
   "埋下的雷",
   "踩雷",
   "排雷",
   "爆雷"
  ],
  "ex_zh": "当年埋下的雷会逐一引爆——没有侥幸，只有瑞幸。",
  "ex_py": "Dāngnián máixià de léi huì zhúyī yǐnbào — méiyǒu jiǎoxìng, zhǐyǒu Ruìxìng.",
  "ex_vn": "Những quả mìn chôn năm xưa sẽ lần lượt phát nổ — không có may mắn nào, chỉ có “Luckin”.",
  "exList": [
   {
    "zh": "当年埋下的雷会逐一引爆——没有侥幸，只有瑞幸。",
    "vn": "Những quả mìn chôn năm xưa sẽ lần lượt phát nổ — không có may mắn nào, chỉ có “Luckin”.",
    "py": "Dāngnián máixià de léi huì zhúyī yǐnbào — méiyǒu jiǎoxìng, zhǐyǒu Ruìxìng."
   },
   {
    "zh": "我在网上买的这件衣服又踩雷了，质量差得要命。",
    "vn": "Chiếc áo tôi mua trên mạng lại “dính phốt” rồi, chất lượng tệ kinh khủng.",
    "py": "Wǒ zài wǎngshang mǎi de zhè jiàn yīfu yòu cǎiléi le, zhìliàng chà de yàomìng."
   },
   {
    "zh": "投资之前，一定要先帮自己排排雷。",
    "vn": "Trước khi đầu tư, nhất định phải tự “gỡ mìn” cho mình trước.",
    "py": "Tóuzī zhīqián, yídìng yào xiān bāng zìjǐ páipai léi."
   }
  ],
  "colloFull": [
   {
    "zh": "埋下的雷",
    "vn": "quả mìn đã chôn",
    "py": "Máixià de léi"
   },
   {
    "zh": "踩雷",
    "vn": "giẫm mìn, mua phải hàng tệ",
    "py": "Cǎiléi"
   },
   {
    "zh": "排雷",
    "vn": "gỡ mìn, loại bỏ rủi ro",
    "py": "Páiléi"
   },
   {
    "zh": "爆雷",
    "vn": "vỡ nợ đột ngột, nổ phốt",
    "py": "Bàoléi"
   },
   {
    "zh": "地雷",
    "vn": "mìn",
    "py": "Dìléi"
   }
  ],
  "patterns": [
   {
    "s": "埋雷 / 踩雷 / 排雷 / 爆雷",
    "m": "chôn / giẫm / gỡ / nổ mìn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đọc kỹ đánh giá trước khi mua sắm trên mạng, tuy không tránh được hết mọi “quả mìn” nhưng ít nhất bớt bị lừa.",
    "answer": "网购前仔细看评价，固然不能避开所有的雷，但至少能少上当。",
    "note": "Ôn 固然……但…… (顶石 Bài 4/16).",
    "pair": "固然",
    "answerPy": "Wǎnggòu qián zǐxì kàn píngjià, gùrán bù néng bìkāi suǒyǒu de léi, dàn zhìshǎo néng shǎo shàngdàng."
   },
   {
    "promptLang": "vi",
    "prompt": "Công ty dùng thủ đoạn gian lận để che giấu thua lỗ, chẳng khác nào tự chôn mìn cho mình.",
    "answer": "公司用造假的手段掩盖亏损，无异于给自己埋雷。",
    "note": "Ôn 无异于 (顶石 Bài 10).",
    "pair": "无异于",
    "answerPy": "Gōngsī yòng zàojiǎ de shǒuduàn yǎngài kuīsǔn, wúyìyú gěi zìjǐ mái léi."
   }
  ]
 },
 {
  "n": 50,
  "zh": "引爆",
  "py": "yǐnbào",
  "pos": "Động từ",
  "vn": "kích nổ, làm bùng nổ",
  "hv": "dẫn bạo",
  "em": "💥",
  "lesson": 1,
  "explain": [
   "Dùng thiết bị phát hoả làm vật nổ phát nổ (用发火装置使爆炸物爆炸). Ví dụ sách: 引爆装置 (thiết bị kích nổ), 引爆了一颗炸弹. Trong bài nghĩa bóng: 当年埋下的雷会逐一引爆 — rủi ro chôn giấu sẽ lần lượt bùng phát.",
   "Nghĩa bóng rất hay dùng trên báo mạng: 引爆话题 / 舆论 / 热搜 (làm bùng nổ dư luận, lên top tìm kiếm), 引爆市场. Tiếng Việt: “gây bùng nổ”, “châm ngòi”."
  ],
  "usage": "Hay gặp: 引爆炸弹, 引爆装置, 引爆话题 / 舆论 / 热搜, 引爆市场.",
  "collo": [
   "引爆炸弹",
   "引爆装置",
   "引爆舆论",
   "引爆热搜"
  ],
  "ex_zh": "当年埋下的雷会逐一引爆——没有侥幸，只有瑞幸。",
  "ex_py": "Dāngnián máixià de léi huì zhúyī yǐnbào — méiyǒu jiǎoxìng, zhǐyǒu Ruìxìng.",
  "ex_vn": "Những quả mìn chôn năm xưa sẽ lần lượt phát nổ — không có may mắn nào, chỉ có “Luckin”.",
  "exList": [
   {
    "zh": "当年埋下的雷会逐一引爆——没有侥幸，只有瑞幸。",
    "vn": "Những quả mìn chôn năm xưa sẽ lần lượt phát nổ — không có may mắn nào, chỉ có “Luckin”.",
    "py": "Dāngnián máixià de léi huì zhúyī yǐnbào — méiyǒu jiǎoxìng, zhǐyǒu Ruìxìng."
   },
   {
    "zh": "警方远程引爆了那颗炸弹，没有造成人员伤亡。",
    "vn": "Cảnh sát kích nổ quả bom từ xa, không gây thương vong.",
    "py": "Jǐngfāng yuǎnchéng yǐnbào le nà kē zhàdàn, méiyǒu zàochéng rényuán shāngwáng."
   },
   {
    "zh": "一条五毛钱的收费通知，竟然引爆了全网的讨论。",
    "vn": "Một thông báo thu phí năm hào mà lại khiến cả cõi mạng bàn tán bùng nổ.",
    "py": "Yì tiáo wǔ máo qián de shōufèi tōngzhī, jìngrán yǐnbào le quánwǎng de tǎolùn."
   }
  ],
  "colloFull": [
   {
    "zh": "引爆炸弹",
    "vn": "kích nổ bom",
    "py": "Yǐnbào zhàdàn"
   },
   {
    "zh": "引爆装置",
    "vn": "thiết bị kích nổ",
    "py": "Yǐnbào zhuāngzhì"
   },
   {
    "zh": "引爆舆论",
    "vn": "gây bùng nổ dư luận",
    "py": "Yǐnbào yúlùn"
   },
   {
    "zh": "引爆热搜",
    "vn": "lên top tìm kiếm",
    "py": "Yǐnbào rèsōu"
   },
   {
    "zh": "一触即引爆",
    "vn": "chạm vào là nổ",
    "py": "Yí chù jí yǐnbào"
   }
  ],
  "patterns": [
   {
    "s": "引爆 + 话题 / 舆论 / 热搜",
    "m": "gây bùng nổ …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Một bài đăng nhỏ lại làm bùng nổ dư luận; có thể thấy người dùng nhạy cảm đến mức nào với chuyện thu phí.",
    "answer": "一篇小小的帖子就引爆了舆论，由此可见，用户对收费有多么敏感。",
    "note": "Ôn 由此可见 (顶石 Bài 5).",
    "pair": "由此可见",
    "answerPy": "Yì piān xiǎoxiǎo de tiězi jiù yǐnbào le yúlùn, yóucǐ kějiàn, yònghù duì shōufèi yǒu duōme mǐngǎn."
   },
   {
    "promptLang": "vi",
    "prompt": "Mâu thuẫn tích tụ bao năm, chỉ cần một chuyện nhỏ là có thể bùng nổ.",
    "answer": "积累多年的矛盾，只要一件小事就可能被引爆。",
    "note": "Câu bị động 被引爆.",
    "pair": "被引爆",
    "answerPy": "Jīlěi duō nián de máodùn, zhǐyào yí jiàn xiǎoshì jiù kěnéng bèi yǐnbào."
   }
  ]
 },
 {
  "n": 51,
  "zh": "侥幸",
  "py": "jiǎoxìng",
  "pos": "Tính từ",
  "vn": "may mắn (ngẫu nhiên), cầu may",
  "hv": "kiểu hạnh",
  "em": "🎲",
  "lesson": 1,
  "explain": [
   "Nhờ nguyên nhân ngẫu nhiên mà thành công hoặc thoát nạn (由于偶然的原因而得到成功或免去灾害). Hay gặp: 侥幸心理 (tâm lý cầu may), 心存侥幸 (trong lòng còn hy vọng may rủi), 侥幸逃过一劫. Trong bài: 没有侥幸，只有瑞幸 — chơi chữ: 侥幸 (jiǎoxìng) và 瑞幸 (Ruìxìng = Luckin Coffee) cùng chữ 幸.",
   "Phân biệt: 幸运 = may mắn (nghĩa tốt, trung tính); 侥幸 = may nhờ ăn may, thường kèm ý “lẽ ra không được” hoặc phê phán tâm lý cầu may. ×他很侥幸地找到了好工作 (nghe như không xứng) → 他很幸运地……"
  ],
  "usage": "Hay gặp: 侥幸心理, 心存侥幸, 侥幸逃过, 侥幸过关, 抱着侥幸心理. (từ mở rộng *)",
  "collo": [
   "侥幸心理",
   "心存侥幸",
   "侥幸逃过一劫",
   "侥幸过关"
  ],
  "ex_zh": "当年埋下的雷会逐一引爆——没有侥幸，只有瑞幸。",
  "ex_py": "Dāngnián máixià de léi huì zhúyī yǐnbào — méiyǒu jiǎoxìng, zhǐyǒu Ruìxìng.",
  "ex_vn": "Những quả mìn chôn năm xưa sẽ lần lượt phát nổ — không có may mắn nào, chỉ có “Luckin”.",
  "exList": [
   {
    "zh": "当年埋下的雷会逐一引爆——没有侥幸，只有瑞幸。",
    "vn": "Những quả mìn chôn năm xưa sẽ lần lượt phát nổ — không có may mắn nào, chỉ có “Luckin”.",
    "py": "Dāngnián máixià de léi huì zhúyī yǐnbào — méiyǒu jiǎoxìng, zhǐyǒu Ruìxìng."
   },
   {
    "zh": "酒后开车千万不能抱着侥幸心理。",
    "vn": "Uống rượu lái xe thì tuyệt đối đừng ôm tâm lý cầu may.",
    "py": "Jiǔ hòu kāichē qiānwàn bù néng bàozhe jiǎoxìng xīnlǐ."
   },
   {
    "zh": "这次考试他没怎么复习，侥幸及格了。",
    "vn": "Kỳ thi lần này cậu ấy chẳng ôn mấy, ăn may mà qua.",
    "py": "Zhè cì kǎoshì tā méi zěnme fùxí, jiǎoxìng jígé le."
   }
  ],
  "colloFull": [
   {
    "zh": "侥幸心理",
    "vn": "tâm lý cầu may",
    "py": "Jiǎoxìng xīnlǐ"
   },
   {
    "zh": "心存侥幸",
    "vn": "trong lòng còn cầu may",
    "py": "Xīncún jiǎoxìng"
   },
   {
    "zh": "侥幸逃过一劫",
    "vn": "may mắn thoát nạn",
    "py": "Jiǎoxìng táoguò yì jié"
   },
   {
    "zh": "侥幸过关",
    "vn": "ăn may qua ải",
    "py": "Jiǎoxìng guòguān"
   },
   {
    "zh": "不能存有侥幸",
    "vn": "không được ôm tâm lý may rủi",
    "py": "Bù néng cúnyǒu jiǎoxìng"
   }
  ],
  "patterns": [
   {
    "s": "抱着 / 心存 + 侥幸（心理）",
    "m": "ôm tâm lý cầu may"
   },
   {
    "s": "侥幸 + V (逃过 / 过关)",
    "m": "may mà …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Lần trước ăn may qua được, đâu ngờ lần này bị bắt tại trận.",
    "answer": "上次侥幸过关，殊不知这次被抓了个正着。",
    "note": "Ôn 殊不知 (顶石 Bài 10).",
    "pair": "殊不知",
    "answerPy": "Shàng cì jiǎoxìng guòguān, shūbùzhī zhè cì bèi zhuā le ge zhèngzháo."
   },
   {
    "promptLang": "vi",
    "prompt": "Đối với an toàn phòng cháy, bất kỳ tâm lý cầu may nào cũng có thể gây hậu quả không dám nghĩ tới.",
    "answer": "对于消防安全，任何侥幸心理都可能造成不堪设想的后果。",
    "note": "不堪设想 (HSK 6).",
    "pair": "不堪设想",
    "answerPy": "Duìyú xiāofáng ānquán, rènhé jiǎoxìng xīnlǐ dōu kěnéng zàochéng bùkān shèxiǎng de hòuguǒ."
   }
  ]
 }
];

var dialogData = [
 {
  "scene": "课文2 · 天下没有永远免费的午餐 · Nguồn: 江东瑜, 《南方周末》 (2020年5月26日, bài gốc 《互联网经济正在告别免费时代》, sách có cải biên)",
  "preQuiz": [
   {
    "q": "“五毛钱”事件指的是什么？",
    "opts": [
     "丰巢对超时取件开始收费",
     "丰巢降低了快递价格",
     "网民给丰巢捐了五毛钱"
    ],
    "ans": 0
   },
   {
    "q": "丰巢最初的收费规定是怎样的？",
    "opts": [
     "每件快递一律收0.5元",
     "十二小时内免费，之后每小时0.5元，最多3元",
     "每天收3元，不限时间"
    ],
    "ans": 1
   },
   {
    "q": "这次收费风波最后是怎么结束的？",
    "opts": [
     "企业完全取消了收费",
     "网民最终全部接受了原来的规定",
     "企业让了步，放宽了免费时限"
    ],
    "ans": 2
   },
   {
    "q": "互联网早期“理想主义时期”有什么特点？",
    "opts": [
     "参与者少，年龄偏低，排斥商业化",
     "参与者很多，广告收入很高",
     "政府投入大量资金运营"
    ],
    "ans": 0
   },
   {
    "q": "“理想主义时期”结束后，“免费”靠什么来维持？",
    "opts": [
     "热心玩家的业余支持",
     "广告收入等互联网营销手段",
     "用户自愿捐款"
    ],
    "ans": 1
   },
   {
    "q": "作者认为广告收入的优势是什么？",
    "opts": [
     "可以让企业马上赚大钱",
     "能完全取代用户付费",
     "不用深度涉足业务，靠流量就能产生收益"
    ],
    "ans": 2
   },
   {
    "q": "“以金钱换时间，以时间换规模”说的是什么做法？",
    "opts": [
     "烧钱获客，先把规模做大",
     "节约成本，慢慢发展",
     "用时间换取更多的广告"
    ],
    "ans": 0
   },
   {
    "q": "作者为什么提到相声《卖布头》？",
    "opts": [
     "说明相声演员也开网店",
     "说明“赔本赚吆喝”早就有了，并不新鲜",
     "说明传统企业比互联网企业更会烧钱"
    ],
    "ans": 1
   },
   {
    "q": "互联网为什么能长期烧钱？",
    "opts": [
     "互联网企业的利润一直很高",
     "用户愿意为所有服务付费",
     "各国超发货币，大量热钱流入资本市场"
    ],
    "ans": 2
   },
   {
    "q": "在金融资本市场中，最大的受益者是谁？",
    "opts": [
     "房地产",
     "互联网",
     "传统制造业"
    ],
    "ans": 0
   },
   {
    "q": "新冠来袭之前，互联网企业面对的主要问题是什么？",
    "opts": [
     "要不要开始免费",
     "怎么收费才合适",
     "怎样增加更多免费服务"
    ],
    "ans": 1
   },
   {
    "q": "作者怎样看待“进入收费时代”？",
    "opts": [
     "是互联网经济的倒退",
     "对用户和企业都没有任何影响",
     "是互联网经济走向成熟的标志"
    ],
    "ans": 2
   },
   {
    "q": "“没有侥幸，只有瑞幸”想说明什么？",
    "opts": [
     "违背商业逻辑的做法迟早会出问题",
     "瑞幸咖啡的运气特别好",
     "投资只要运气好就能成功"
    ],
    "ans": 0
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "“丰巢收取超时费，十二小时免费时段之外，每小时收取0.5元，封顶3元。”",
    "py": "“Fēngcháo shōuqǔ chāoshífèi, shí'èr xiǎoshí miǎnfèi shíduàn zhīwài, měi xiǎoshí shōuqǔ 0.5 yuán, fēngdǐng 3 yuán.”",
    "vn": "“Phong Sào thu phí quá giờ: ngoài khung 12 tiếng miễn phí, mỗi giờ thu 0,5 tệ, tối đa 3 tệ.”"
   },
   {
    "sp": 0,
    "zh": "这一变动瞬间引发了网民们的热议，最终以企业妥协、放宽免费时限告终，好在收费的目的还是达到了，相信若干年以后的经济史中会浓墨重彩地记录这一“五毛钱”事件，它标志着互联网经济“免费时代”的终结。",
    "py": "Zhè yí biàndòng shùnjiān yǐnfā le wǎngmín men de rèyì, zuìzhōng yǐ qǐyè tuǒxié, fàngkuān miǎnfèi shíxiàn gàozhōng, hǎozài shōufèi de mùdì háishi dádào le, xiāngxìn ruògān nián yǐhòu de jīngjìshǐ zhōng huì nóngmò-zhòngcǎi de jìlù zhè yì “wǔ máo qián” shìjiàn, tā biāozhì zhe hùliánwǎng jīngjì “miǎnfèi shídài” de zhōngjié.",
    "vn": "Thay đổi này lập tức khiến cư dân mạng bàn tán sôi nổi, cuối cùng kết thúc bằng việc doanh nghiệp nhượng bộ, nới rộng thời hạn miễn phí; may mà mục đích thu phí vẫn đạt được. Tin rằng nhiều năm sau, lịch sử kinh tế sẽ ghi đậm nét sự kiện “năm hào” này — nó đánh dấu sự cáo chung của “thời đại miễn phí” trong kinh tế Internet."
   },
   {
    "sp": 0,
    "zh": "互联网兴起后，“免费服务”作为绝对主流，成了默认模式。其中的原因颇为复杂。",
    "py": "Hùliánwǎng xīngqǐ hòu, “miǎnfèi fúwù” zuòwéi juéduì zhǔliú, chéng le mòrèn móshì. Qízhōng de yuányīn pōwéi fùzá.",
    "vn": "Sau khi Internet ra đời và phát triển, “dịch vụ miễn phí” là xu hướng chủ đạo tuyệt đối, trở thành mô thức mặc định. Nguyên nhân trong đó khá phức tạp."
   },
   {
    "sp": 0,
    "zh": "互联网早期，是一个“理想主义时期”，这一时期，互联网参与者的社会比重不高，属于边缘小众群体，自娱自乐的氛围浓厚。",
    "py": "Hùliánwǎng zǎoqī, shì yí ge “lǐxiǎng zhǔyì shíqī”, zhè yì shíqī, hùliánwǎng cānyùzhě de shèhuì bǐzhòng bù gāo, shǔyú biānyuán xiǎozhòng qúntǐ, zìyú-zìlè de fēnwéi nónghòu.",
    "vn": "Thời kỳ đầu, Internet là một “thời kỳ lý tưởng chủ nghĩa”. Khi ấy, những người tham gia Internet chiếm tỉ trọng thấp trong xã hội, thuộc về một nhóm nhỏ bên lề, không khí “tự chơi tự vui” rất đậm."
   },
   {
    "sp": 0,
    "zh": "而且，年龄也偏低，“公开共享”是互联网乌托邦的主流意识形态。日常运营维护依靠热心玩家的业余支持，商业化受到普遍的排斥。",
    "py": "Érqiě, niánlíng yě piān dī, “gōngkāi gòngxiǎng” shì hùliánwǎng wūtuōbāng de zhǔliú yìshí xíngtài. Rìcháng yùnyíng wéihù yīkào rèxīn wánjiā de yèyú zhīchí, shāngyèhuà shòudào pǔbiàn de páichì.",
    "vn": "Hơn nữa, tuổi của họ cũng khá trẻ; “công khai, chia sẻ” là hệ tư tưởng chủ đạo của “xứ sở lý tưởng” Internet. Việc vận hành, bảo trì hằng ngày dựa vào sự hỗ trợ ngoài giờ của những người chơi nhiệt tình; thương mại hoá bị bài xích ở khắp nơi."
   },
   {
    "sp": 0,
    "zh": "“理想主义时期”持续的时间并不长，随着互联网应用的普及，大众化的互联网生态趋近现实社会。免费模式还在继续，但驱动力已然不同。",
    "py": "“Lǐxiǎng zhǔyì shíqī” chíxù de shíjiān bìng bù cháng, suízhe hùliánwǎng yìngyòng de pǔjí, dàzhònghuà de hùliánwǎng shēngtài qūjìn xiànshí shèhuì. Miǎnfèi móshì hái zài jìxù, dàn qūdònglì yǐrán bùtóng.",
    "vn": "“Thời kỳ lý tưởng chủ nghĩa” kéo dài không lâu. Cùng với sự phổ cập của các ứng dụng Internet, hệ sinh thái Internet đại chúng hoá ngày càng tiến gần xã hội thực. Mô thức miễn phí vẫn tiếp tục, nhưng động lực đằng sau thì đã khác."
   },
   {
    "sp": 0,
    "zh": "所谓“互联网营销”取代了原来的乌托邦理想，从营销角度维持“免费”的形式。而此时的“免费”已经不是愤世嫉俗的反商业化，广告收入成为了互联网企业的标配。",
    "py": "Suǒwèi “hùliánwǎng yíngxiāo” qǔdài le yuánlái de wūtuōbāng lǐxiǎng, cóng yíngxiāo jiǎodù wéichí “miǎnfèi” de xíngshì. Ér cǐshí de “miǎnfèi” yǐjīng bú shì fènshì-jísú de fǎn shāngyèhuà, guǎnggào shōurù chéngwéi le hùliánwǎng qǐyè de biāopèi.",
    "vn": "Cái gọi là “marketing Internet” đã thay thế lý tưởng không tưởng ban đầu, duy trì hình thức “miễn phí” từ góc độ tiếp thị. Mà “miễn phí” lúc này không còn là kiểu chống thương mại hoá đầy phẫn uất nữa — thu nhập quảng cáo đã trở thành “trang bị tiêu chuẩn” của doanh nghiệp Internet."
   },
   {
    "sp": 0,
    "zh": "广告收入的优势在于，无需深度涉足互联网企业的业务，可以单纯从流量中产生收益，第三方买单在形式上维护了用户免费的舒适感。",
    "py": "Guǎnggào shōurù de yōushì zàiyú, wúxū shēndù shèzú hùliánwǎng qǐyè de yèwù, kěyǐ dānchún cóng liúliàng zhōng chǎnshēng shōuyì, dì sān fāng mǎidān zài xíngshì shàng wéihù le yònghù miǎnfèi de shūshìgǎn.",
    "vn": "Ưu thế của thu nhập quảng cáo là không cần can dự sâu vào nghiệp vụ của doanh nghiệp Internet, có thể thu lợi đơn thuần từ lưu lượng truy cập; bên thứ ba trả tiền, nên về hình thức vẫn giữ được cảm giác dễ chịu “được miễn phí” cho người dùng."
   },
   {
    "sp": 0,
    "zh": "然而绝大部分互联网企业都不能靠微薄的广告收益维持经营，人类经济活动中首次出现了大规模亏损却又欣欣向荣的企业群体，这就是“互联网营销”的奇妙之处。",
    "py": "Rán'ér jué dà bùfen hùliánwǎng qǐyè dōu bù néng kào wēibó de guǎnggào shōuyì wéichí jīngyíng, rénlèi jīngjì huódòng zhōng shǒucì chūxiàn le dà guīmó kuīsǔn què yòu xīnxīn-xiàngróng de qǐyè qúntǐ, zhè jiùshì “hùliánwǎng yíngxiāo” de qímiào zhī chù.",
    "vn": "Thế nhưng tuyệt đại đa số doanh nghiệp Internet không thể dựa vào khoản thu quảng cáo ít ỏi để duy trì kinh doanh. Lần đầu tiên trong hoạt động kinh tế của loài người xuất hiện cả một nhóm doanh nghiệp lỗ quy mô lớn mà vẫn phát triển rực rỡ — đó chính là chỗ kỳ diệu của “marketing Internet”."
   },
   {
    "sp": 0,
    "zh": "以金钱换时间，以时间换规模，烧钱获客、规模为王。此时的互联网免费，是“资本请客”的白吃白喝，着实有点反常。",
    "py": "Yǐ jīnqián huàn shíjiān, yǐ shíjiān huàn guīmó, shāo qián huòkè, guīmó wéi wáng. Cǐshí de hùliánwǎng miǎnfèi, shì “zīběn qǐngkè” de báichī-báihē, zhuóshí yǒudiǎn fǎncháng.",
    "vn": "Lấy tiền đổi thời gian, lấy thời gian đổi quy mô — đốt tiền giành khách, quy mô là vua. “Miễn phí” trên Internet lúc này là ăn uống chùa do “tư bản mời khách”, quả thật có phần bất thường."
   },
   {
    "sp": 0,
    "zh": "其实，“赔本赚吆喝”不是创新，连传统相声《卖布头》都会反复讲“先赔后赚”的道理。“获客成本”和此前企业的营销成本、广告成本没有本质的区别。只不过，传统企业哪有持续烧钱几个月、几年的能力？",
    "py": "Qíshí, “péiběn zhuàn yāohe” bú shì chuàngxīn, lián chuántǒng xiàngsheng «Mài Bùtóu» dōu huì fǎnfù jiǎng “xiān péi hòu zhuàn” de dàolǐ. “Huòkè chéngběn” hé cǐ qián qǐyè de yíngxiāo chéngběn, guǎnggào chéngběn méiyǒu běnzhì de qūbié. Zhǐ búguò, chuántǒng qǐyè nǎ yǒu chíxù shāo qián jǐ ge yuè, jǐ nián de nénglì?",
    "vn": "Thật ra “bán lỗ lấy tiếng” chẳng phải sáng tạo gì mới; ngay cả tiết mục tấu hài truyền thống 《卖布头》 (Bán vải vụn) cũng nhắc đi nhắc lại đạo lý “lỗ trước lãi sau”. “Chi phí giành khách” về bản chất chẳng khác gì chi phí tiếp thị, chi phí quảng cáo của doanh nghiệp trước đây. Chỉ có điều, doanh nghiệp truyền thống làm gì có sức đốt tiền liên tục mấy tháng, mấy năm?"
   },
   {
    "sp": 0,
    "zh": "互联网是时代的幸运儿，赶上了各国政府超发货币的饕餮盛宴。大量热钱流入金融资本市场，为互联网烧钱提供了充足的燃料。",
    "py": "Hùliánwǎng shì shídài de xìngyùn'ér, gǎnshang le ge guó zhèngfǔ chāofā huòbì de tāotiè shèngyàn. Dàliàng rèqián liúrù jīnróng zīběn shìchǎng, wèi hùliánwǎng shāo qián tígōng le chōngzú de ránliào.",
    "vn": "Internet là đứa con may mắn của thời đại, bắt kịp “bữa đại tiệc” in tiền quá mức của chính phủ các nước. Lượng lớn tiền nóng đổ vào thị trường vốn tài chính, cung cấp nhiên liệu dồi dào cho Internet đốt tiền."
   },
   {
    "sp": 0,
    "zh": "这就难怪在金融资本市场中互联网成为仅次于房地产的第二大受益者，“不差钱”的时代造就了烧钱的“互联网营销”。",
    "py": "Zhè jiù nánguài zài jīnróng zīběn shìchǎng zhōng hùliánwǎng chéngwéi jǐn cìyú fángdìchǎn de dì èr dà shòuyìzhě, “bú chà qián” de shídài zàojiù le shāo qián de “hùliánwǎng yíngxiāo”.",
    "vn": "Thảo nào trên thị trường vốn tài chính, Internet trở thành bên hưởng lợi lớn thứ hai, chỉ sau bất động sản; thời đại “không thiếu tiền” đã sinh ra lối “marketing Internet” đốt tiền."
   },
   {
    "sp": 0,
    "zh": "换一个角度看，互联网的烧钱高潮掩盖了货币超发的副作用，多少有点“瞎猫撞到死耗子”的喜剧氛围。",
    "py": "Huàn yí ge jiǎodù kàn, hùliánwǎng de shāo qián gāocháo yǎngài le huòbì chāofā de fùzuòyòng, duōshao yǒudiǎn “xiā māo zhuàngdào sǐ hàozi” de xǐjù fēnwéi.",
    "vn": "Nhìn từ một góc độ khác, cao trào đốt tiền của Internet lại che lấp tác dụng phụ của việc in tiền quá mức — ít nhiều mang không khí hài kiểu “mèo mù vớ cá rán”."
   },
   {
    "sp": 0,
    "zh": "超发货币在互联网领域的新兴产业沉淀，一部分以“请客吃饭”的形式转为商品消费，其中确实产生了真金白银的社会效益，但也积累了不少的泡沫。长此以往，难以为继。",
    "py": "Chāofā huòbì zài hùliánwǎng lǐngyù de xīnxīng chǎnyè chéndiàn, yí bùfen yǐ “qǐngkè chīfàn” de xíngshì zhuǎnwéi shāngpǐn xiāofèi, qízhōng quèshí chǎnshēng le zhēnjīn-báiyín de shèhuì xiàoyì, dàn yě jīlěi le bùshǎo de pàomò. Chángcǐ-yǐwǎng, nányǐwéijì.",
    "vn": "Tiền in thừa lắng đọng trong các ngành mới nổi của lĩnh vực Internet, một phần chuyển thành tiêu dùng hàng hoá dưới hình thức “mời khách ăn uống”; trong đó quả thật đã sinh ra hiệu quả xã hội bằng tiền thật bạc thật, nhưng cũng tích tụ không ít bong bóng. Cứ đà này thì khó mà duy trì."
   },
   {
    "sp": 0,
    "zh": "任何投资最终都要遵循基本的商业逻辑，天下没有永远免费的午餐。新冠来袭之前，摆在大部分互联网企业面前的已经不是收不收费的问题，而是怎么收费合适。",
    "py": "Rènhé tóuzī zuìzhōng dōu yào zūnxún jīběn de shāngyè luójí, tiānxià méiyǒu yǒngyuǎn miǎnfèi de wǔcān. Xīnguān láixí zhīqián, bǎi zài dà bùfen hùliánwǎng qǐyè miànqián de yǐjīng bú shì shōu bu shōufèi de wèntí, érshì zěnme shōufèi héshì.",
    "vn": "Mọi khoản đầu tư rốt cuộc đều phải tuân theo logic kinh doanh cơ bản — trên đời không có bữa trưa nào miễn phí mãi mãi. Trước khi Covid-19 ập đến, vấn đề đặt ra trước phần lớn doanh nghiệp Internet đã không còn là có thu phí hay không, mà là thu phí thế nào cho hợp lý."
   },
   {
    "sp": 0,
    "zh": "新冠对经济的冲击更造成了资本的冬季。丰巢不是第一家终结免费的互联网企业，也不会是最后一家。",
    "py": "Xīnguān duì jīngjì de chōngjī gèng zàochéng le zīběn de dōngjì. Fēngcháo bú shì dì yī jiā zhōngjié miǎnfèi de hùliánwǎng qǐyè, yě bú huì shì zuìhòu yì jiā.",
    "vn": "Cú sốc của Covid-19 đối với kinh tế càng gây ra “mùa đông” của dòng vốn. Phong Sào không phải doanh nghiệp Internet đầu tiên chấm dứt miễn phí, và cũng sẽ không phải là doanh nghiệp cuối cùng."
   },
   {
    "sp": 0,
    "zh": "免费时代的终结已经毫无悬念。走出免费的舒适区，注定伴随着痛苦指数的上升，企业要面对失去客户的风险，客户要承担支出的成本。",
    "py": "Miǎnfèi shídài de zhōngjié yǐjīng háowú xuánniàn. Zǒuchū miǎnfèi de shūshìqū, zhùdìng bànsuí zhe tòngkǔ zhǐshù de shàngshēng, qǐyè yào miànduì shīqù kèhù de fēngxiǎn, kèhù yào chéngdān zhīchū de chéngběn.",
    "vn": "Sự cáo chung của thời đại miễn phí đã chẳng còn gì phải bàn. Bước ra khỏi “vùng an toàn” của miễn phí ắt sẽ kéo theo “chỉ số đau đớn” tăng lên: doanh nghiệp phải đối mặt với nguy cơ mất khách, khách hàng phải gánh khoản chi."
   },
   {
    "sp": 0,
    "zh": "可冷静思考，还是应该承认进入收费时代是互联网经济迈向成熟的标志。年少轻狂的乌托邦理想不能支撑产业的持续健康发展，违背常理的烧钱狂欢只能是一场高风险的游戏。",
    "py": "Kě lěngjìng sīkǎo, háishi yīnggāi chéngrèn jìnrù shōufèi shídài shì hùliánwǎng jīngjì màixiàng chéngshú de biāozhì. Niánshào qīngkuáng de wūtuōbāng lǐxiǎng bù néng zhīchēng chǎnyè de chíxù jiànkāng fāzhǎn, wéibèi chánglǐ de shāo qián kuánghuān zhǐnéng shì yì chǎng gāo fēngxiǎn de yóuxì.",
    "vn": "Nhưng suy nghĩ bình tĩnh thì vẫn nên thừa nhận: bước vào thời đại thu phí là dấu hiệu kinh tế Internet tiến tới trưởng thành. Lý tưởng không tưởng bồng bột của tuổi trẻ không thể chống đỡ cho sự phát triển lành mạnh, bền vững của cả một ngành; cuộc “cuồng hoan đốt tiền” trái lẽ thường chỉ có thể là một trò chơi rủi ro cao."
   },
   {
    "sp": 0,
    "zh": "以合理的利润预期为前提进行有效的风险管控，金融投资才会有长期的社会效益。",
    "py": "Yǐ hélǐ de lìrùn yùqī wéi qiántí jìnxíng yǒuxiào de fēngxiǎn guǎnkòng, jīnróng tóuzī cái huì yǒu chángqī de shèhuì xiàoyì.",
    "vn": "Lấy kỳ vọng lợi nhuận hợp lý làm tiền đề để kiểm soát rủi ro hiệu quả, đầu tư tài chính mới mang lại hiệu quả xã hội lâu dài."
   },
   {
    "sp": 0,
    "zh": "热钱烧出来的免费时代或许可以怀念却不值得留恋，免费午餐可以休矣！当年埋下的雷会逐一引爆——没有侥幸，只有瑞幸。",
    "py": "Rèqián shāo chūlai de miǎnfèi shídài huòxǔ kěyǐ huáiniàn què bù zhíde liúliàn, miǎnfèi wǔcān kěyǐ xiū yǐ! Dāngnián máixià de léi huì zhúyī yǐnbào — méiyǒu jiǎoxìng, zhǐyǒu Ruìxìng.",
    "vn": "Thời đại miễn phí do tiền nóng đốt ra có lẽ có thể hoài niệm, nhưng không đáng để luyến tiếc — bữa trưa miễn phí nên chấm dứt được rồi! Những “quả mìn” chôn năm xưa sẽ lần lượt phát nổ — không có may mắn ăn may nào, chỉ có “Luckin” (瑞幸, chơi chữ với 侥幸)."
   }
  ]
 }
];

var synonymData = [
 {
  "pair": "留恋 — 怀念",
  "same": "Đều là động từ chỉ tình cảm với người, nơi chốn, thời gian đã qua hoặc sắp phải rời xa: 留恋母校 / 怀念母校 đều nói được.",
  "sameEx": {
   "zh": "离开家乡十年了，他还常常怀念／留恋小时候住过的那条小巷。",
   "vn": "Xa quê mười năm rồi, anh ấy vẫn thường nhớ / lưu luyến con ngõ nhỏ hồi bé từng ở."
  },
  "items": [
   {
    "word": "留恋",
    "points": [
     "Nhấn mạnh KHÔNG NỠ RỜI, muốn níu giữ (不忍舍弃或离开) — thường là thứ đang ở bên mình hoặc sắp phải xa.",
     "Hay đi với 值得 / 不值得 / 毫不 + 留恋; 留恋过去 có thể hàm ý chê (cứ níu kéo quá khứ, không chịu bước tiếp).",
     "Bài khoá: 可以怀念却不值得留恋 — nhớ thì được, nhưng đừng níu kéo."
    ],
    "ex": [
     {
      "zh": "假期快结束了，孩子们留恋地看着海边的小木屋，迟迟不肯上车。",
      "vn": "Kỳ nghỉ sắp hết, bọn trẻ lưu luyến nhìn căn nhà gỗ bên biển, mãi không chịu lên xe."
     },
     {
      "zh": "既然已经分手了，就别再留恋了，往前看吧。",
      "vn": "Đã chia tay rồi thì đừng níu kéo nữa, hãy nhìn về phía trước."
     }
    ]
   },
   {
    "word": "怀念",
    "points": [
     "Nhấn mạnh NHỚ VỀ, nghĩ đến với tình cảm — đối tượng thường đã qua hẳn, đã mất (người đã khuất, tuổi thơ, thời đại cũ).",
     "Chỉ là tình cảm trong lòng, không có ý muốn giữ lại; dùng được cả trong văn trang trọng: 怀念先烈, 深切怀念.",
     "Danh từ hoá: 对……的怀念 (nỗi nhớ về …)."
    ],
    "ex": [
     {
      "zh": "每到清明节，我们都会去墓地怀念去世的爷爷。",
      "vn": "Mỗi dịp Thanh minh, chúng tôi đều ra nghĩa trang tưởng nhớ ông nội đã mất."
     },
     {
      "zh": "很多人怀念没有智能手机的年代，那时候朋友们见面聊天更多。",
      "vn": "Nhiều người hoài niệm thời chưa có điện thoại thông minh, hồi ấy bạn bè gặp nhau trò chuyện nhiều hơn."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "我们永远＿＿为国牺牲的英雄。",
    "options": [
     "留恋",
     "怀念"
    ],
    "answer": 1,
    "why": "Tưởng nhớ người đã khuất, trang trọng → 怀念."
   },
   {
    "sentence": "他在国外住了半年，却对那里毫不＿＿，一毕业就回国了。",
    "options": [
     "留恋",
     "怀念"
    ],
    "answer": 0,
    "why": "毫不留恋 = chẳng chút muốn ở lại — cụm cố định."
   },
   {
    "sentence": "老人常常＿＿年轻时在部队的日子。",
    "options": [
     "留恋",
     "怀念"
    ],
    "answer": 1,
    "why": "Nhớ về quãng thời gian đã qua hẳn → 怀念."
   },
   {
    "sentence": "这种靠补贴维持的繁荣并不值得＿＿，我们应该寻找新的增长方式。",
    "options": [
     "留恋",
     "怀念"
    ],
    "answer": 0,
    "why": "不值得留恋 = không đáng níu kéo (như bài khoá)."
   }
  ]
 },
 {
  "pair": "造就 — 造成",
  "same": "Đều là động từ có 造, nghĩa “tạo nên, gây nên một kết quả”; đều có trong bài khoá: 造就了烧钱的“互联网营销” / 造成了资本的冬季.",
  "sameEx": {
   "zh": "“不差钱”的时代造就了烧钱的营销，新冠的冲击则造成了资本的冬季。",
   "vn": "Thời đại “không thiếu tiền” đã sinh ra lối marketing đốt tiền, còn cú sốc Covid lại gây ra mùa đông của dòng vốn."
  },
  "items": [
   {
    "word": "造就",
    "points": [
     "Kết quả TÍCH CỰC, tân ngữ thường là NGƯỜI, lớp người, sự nghiệp: 造就人才, 造就了一批企业家.",
     "Nghĩa sách: 培养使有成就 — bồi dưỡng cho thành tài; hàm ý quá trình lâu dài.",
     "Có thể dùng trung tính khi nói thời thế sinh ra một hiện tượng (bài khoá), nhưng không dùng cho tổn thất."
    ],
    "ex": [
     {
      "zh": "这所学校一百年来造就了无数优秀的教师。",
      "vn": "Một trăm năm qua, ngôi trường này đã đào tạo nên vô số giáo viên giỏi."
     },
     {
      "zh": "是贫穷造就了他吃苦耐劳的性格。",
      "vn": "Chính cái nghèo đã hun đúc nên tính chịu thương chịu khó của anh ấy."
     }
    ]
   },
   {
    "word": "造成",
    "points": [
     "Kết quả thường TIÊU CỰC: 造成损失 / 影响 / 伤亡 / 浪费 / 误会 / 污染.",
     "Chủ ngữ là nguyên nhân (sự việc), tân ngữ là hậu quả.",
     "Không dùng với tân ngữ là người được bồi dưỡng (×造成人才)."
    ],
    "ex": [
     {
      "zh": "这场大雨造成了严重的交通堵塞。",
      "vn": "Trận mưa lớn gây ách tắc giao thông nghiêm trọng."
     },
     {
      "zh": "他的一句玩笑造成了很大的误会。",
      "vn": "Một câu đùa của anh ấy đã gây ra hiểu lầm lớn."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "工厂排放的污水＿＿了河水污染。",
    "options": [
     "造就",
     "造成"
    ],
    "answer": 1,
    "why": "Hậu quả xấu (污染) → 造成."
   },
   {
    "sentence": "艰苦的环境＿＿了一代优秀的科学家。",
    "options": [
     "造就",
     "造成"
    ],
    "answer": 0,
    "why": "Tân ngữ là người, kết quả tốt → 造就."
   },
   {
    "sentence": "这次事故＿＿了上百万元的经济损失。",
    "options": [
     "造就",
     "造成"
    ],
    "answer": 1,
    "why": "造成损失 — cụm cố định."
   },
   {
    "sentence": "是时代＿＿了英雄，也是英雄改变了时代。",
    "options": [
     "造就",
     "造成"
    ],
    "answer": 0,
    "why": "时势造就英雄 — kết quả tích cực, tân ngữ là người."
   }
  ]
 },
 {
  "pair": "维持 — 维护",
  "same": "Đều có 维 (giữ), đều là động từ nghĩa “giữ cho … còn / không bị mất”; đều có trong bài khoá: 维持“免费”的形式, 维持经营 / 维护了用户免费的舒适感.",
  "sameEx": {
   "zh": "警察在现场维持秩序；法律的作用是维护社会秩序。",
   "vn": "Cảnh sát giữ trật tự tại hiện trường; tác dụng của pháp luật là bảo vệ trật tự xã hội."
  },
  "items": [
   {
    "word": "维持",
    "points": [
     "Giữ cho một TRẠNG THÁI tiếp tục, không bị gián đoạn: 维持生活 / 经营 / 现状 / 原判 / 秩序 (tại chỗ).",
     "Hay hàm ý “cố gắng gượng”, chỉ đủ giữ ở mức hiện tại: 勉强维持.",
     "Chủ ngữ thường là người trực tiếp làm việc giữ gìn (保安维持现场秩序)."
    ],
    "ex": [
     {
      "zh": "他靠打零工维持一家人的生活。",
      "vn": "Anh ấy làm việc vặt để duy trì cuộc sống cả nhà."
     },
     {
      "zh": "双方同意暂时维持现状，下个月再谈。",
      "vn": "Hai bên đồng ý tạm giữ nguyên hiện trạng, tháng sau bàn tiếp."
     }
    ]
   },
   {
    "word": "维护",
    "points": [
     "BẢO VỆ cho khỏi bị xâm hại, tổn hại: 维护权益 / 利益 / 和平 / 尊严 / 形象 / 团结.",
     "Còn có nghĩa bảo trì, bảo dưỡng: 维护设备, 日常运营维护 (bài khoá).",
     "Thường mang tính chủ động chống lại sự xâm phạm; tân ngữ trừu tượng, có giá trị."
    ],
    "ex": [
     {
      "zh": "消费者要学会用法律维护自己的合法权益。",
      "vn": "Người tiêu dùng phải học cách dùng pháp luật bảo vệ quyền lợi hợp pháp của mình."
     },
     {
      "zh": "这台机器需要定期维护，否则很容易出故障。",
      "vn": "Chiếc máy này cần bảo trì định kỳ, nếu không rất dễ hỏng."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "病人现在只能靠呼吸机＿＿生命。",
    "options": [
     "维持",
     "维护"
    ],
    "answer": 0,
    "why": "Giữ cho sự sống tiếp tục → 维持生命 (cụm cố định)."
   },
   {
    "sentence": "我们要坚决＿＿国家的主权和尊严。",
    "options": [
     "维持",
     "维护"
    ],
    "answer": 1,
    "why": "Bảo vệ khỏi bị xâm phạm: 维护主权 / 尊严."
   },
   {
    "sentence": "工资太低，只能勉强＿＿生活。",
    "options": [
     "维持",
     "维护"
    ],
    "answer": 0,
    "why": "勉强维持生活 — gượng giữ cuộc sống."
   },
   {
    "sentence": "这个网站需要专门的技术人员负责日常＿＿。",
    "options": [
     "维持",
     "维护"
    ],
    "answer": 1,
    "why": "Bảo trì hệ thống → 维护."
   }
  ]
 }
];

var hvBridgeData = {
 "easy": [
  {
   "zh": "妥协",
   "hv": "thoả hiệp",
   "vn": "nhượng bộ, thoả hiệp",
   "note": "Trùng nghĩa; nhưng tiếng Việt “thoả hiệp” hay mang ý xấu, 妥协 trung tính hơn."
  },
  {
   "zh": "告终",
   "hv": "cáo chung",
   "vn": "kết thúc",
   "note": "Tiếng Việt có “cáo chung” (văn trang trọng); khung 以……告终."
  },
  {
   "zh": "排斥",
   "hv": "bài xích",
   "vn": "bài xích, gạt bỏ",
   "note": "Trùng khít; 受到排斥 = bị bài xích."
  },
  {
   "zh": "时限",
   "hv": "thời hạn",
   "vn": "thời hạn",
   "note": "Trùng khít; 规定时限 = thời hạn quy định."
  },
  {
   "zh": "亏损",
   "hv": "khuy tổn",
   "vn": "thua lỗ",
   "note": "Khuy = thiếu hụt, tổn = mất; tiếng Việt nói “thua lỗ”."
  },
  {
   "zh": "副作用",
   "hv": "phó tác dụng",
   "vn": "tác dụng phụ",
   "note": "Đảo trật tự: tiếng Việt danh từ chính đứng trước — “tác dụng phụ”."
  },
  {
   "zh": "沉淀",
   "hv": "trầm điến",
   "vn": "lắng đọng",
   "note": "Trầm = chìm; 时间的沉淀 = sự lắng đọng của thời gian."
  },
  {
   "zh": "遵循",
   "hv": "tuân tuần",
   "vn": "tuân theo",
   "note": "Tuân = theo (tuân thủ), tuần = noi theo."
  },
  {
   "zh": "违背",
   "hv": "vi bội",
   "vn": "làm trái, đi ngược",
   "note": "Vi = trái (vi phạm), bội = quay lưng (bội ước)."
  },
  {
   "zh": "狂欢",
   "hv": "cuồng hoan",
   "vn": "vui chơi cuồng nhiệt",
   "note": "Có trong tiếng Việt văn chương; 狂欢节 = lễ hội carnival."
  },
  {
   "zh": "留恋",
   "hv": "lưu luyến",
   "vn": "lưu luyến, quyến luyến",
   "note": "Trùng khít; xem phân biệt 留恋 — 怀念."
  }
 ],
 "idiom": [
  {
   "zh": "浓墨重彩",
   "hv": "nùng mặc trọng thái",
   "vn": "ghi đậm nét, nét son",
   "note": "Nùng = đậm (nồng), mặc = mực, thái = màu; 浓墨重彩的一笔 = một nét son đậm."
  },
  {
   "zh": "自娱自乐",
   "hv": "tự ngu tự lạc",
   "vn": "tự mua vui",
   "note": "Ngu = vui (như 娱乐 “ngu lạc” = giải trí), không phải “ngu dốt”."
  },
  {
   "zh": "愤世嫉俗",
   "hv": "phẫn thế tật tục",
   "vn": "phẫn đời, căm ghét thói đời",
   "note": "Phẫn = căm giận, tật = ghét; 愤青 = thanh niên phẫn đời."
  },
  {
   "zh": "欣欣向荣",
   "hv": "hân hân hướng vinh",
   "vn": "phát triển rực rỡ, phồn vinh",
   "note": "Hân hân = tươi tốt; vinh = tươi (như “vinh hoa”)."
  },
  {
   "zh": "饕餮盛宴",
   "hv": "thao thiết thịnh yến",
   "vn": "đại tiệc thịnh soạn",
   "note": "Thao thiết: con thú tham ăn trong truyền thuyết (hay chạm trên đồ đồng); thịnh yến = tiệc lớn."
  },
  {
   "zh": "长此以往",
   "hv": "trường thử dĩ vãng",
   "vn": "cứ đà này, cứ thế mãi",
   "note": "Dĩ vãng ở đây = cứ thế đi tiếp, KHÔNG phải “dĩ vãng” (quá khứ) của tiếng Việt."
  },
  {
   "zh": "难以为继",
   "hv": "nan dĩ vi kế",
   "vn": "khó mà duy trì",
   "note": "Kế = nối tiếp (继续 kế tục)."
  }
 ],
 "trap": [
  {
   "zh": "颇",
   "hv": "phả",
   "vn": "khá, rất",
   "warn": "BẪY: không đọc / hiểu là “phá”; 颇 là phó từ văn viết = 很. 颇为复杂 = khá phức tạp."
  },
  {
   "zh": "默认",
   "hv": "mặc nhận",
   "vn": "ngầm thừa nhận; mặc định",
   "warn": "BẪY: Hán Việt “mặc nhận” = ngầm nhận, nhưng trong máy tính tiếng Việt nói “mặc định” — 默认设置 = cài đặt mặc định, không phải “cài đặt ngầm nhận”."
  },
  {
   "zh": "浓厚",
   "hv": "nồng hậu",
   "vn": "đậm, sâu sắc",
   "warn": "BẪY: “nồng hậu” tiếng Việt chỉ dùng cho sự đón tiếp; 浓厚的兴趣 = hứng thú lớn, 氛围浓厚 = không khí đậm — đừng dịch “nồng hậu”."
  },
  {
   "zh": "若干",
   "hv": "nhược can",
   "vn": "một số, bao nhiêu",
   "warn": "BẪY: “nhược” không phải yếu (nhược điểm); 若干 = một số lượng không xác định. 若干年后 = nhiều năm sau."
  },
  {
   "zh": "意识形态",
   "hv": "ý thức hình thái",
   "vn": "hệ tư tưởng, ý thức hệ",
   "warn": "BẪY: tiếng Việt không nói “ý thức hình thái” mà nói “ý thức hệ” / “hệ tư tưởng”."
  },
  {
   "zh": "标配",
   "hv": "tiêu phối",
   "vn": "cấu hình tiêu chuẩn, thứ phải có",
   "warn": "BẪY: không phải “tiêu chuẩn phân phối”; là viết tắt 标准配置."
  },
  {
   "zh": "微薄",
   "hv": "vi bạc",
   "vn": "ít ỏi, còm",
   "warn": "BẪY: “bạc” = mỏng (薄), không phải tiền bạc hay “bạc bẽo”. 微薄的收入 = thu nhập còm."
  },
  {
   "zh": "侥幸",
   "hv": "kiểu hạnh",
   "vn": "may mắn (ăn may), cầu may",
   "warn": "BẪY: không đơn thuần là “may mắn” (幸运); 侥幸 hàm ý ăn may, cầu may: 侥幸心理 = tâm lý cầu may."
  },
  {
   "zh": "造就",
   "hv": "tạo tựu",
   "vn": "đào tạo nên, hun đúc nên",
   "warn": "BẪY: đừng nhầm với 造成 (gây ra hậu quả xấu). 造就人才 = đào tạo nhân tài."
  }
 ]
};

var matchData = [
 {
  "left": "放宽",
  "right": "管制"
 },
 {
  "left": "遵循",
  "right": "规律"
 },
 {
  "left": "违背",
  "right": "常理"
 },
 {
  "left": "造就",
  "right": "人才"
 },
 {
  "left": "作出",
  "right": "妥协"
 },
 {
  "left": "迈出",
  "right": "第一步"
 },
 {
  "left": "引爆",
  "right": "舆论"
 },
 {
  "left": "风险",
  "right": "管控"
 },
 {
  "left": "形成",
  "right": "泡沫"
 },
 {
  "left": "受到",
  "right": "排斥"
 },
 {
  "left": "产生",
  "right": "副作用"
 },
 {
  "left": "流入",
  "right": "市场"
 }
];

var fillData = [
 {
  "pre": "这家电影院工作日上午的票特别便宜，很多老人专门挑这个",
  "blank": "时段",
  "post": "来看电影。",
  "hint": "(khung giờ)",
  "ans": "时段",
  "exp": "时段 = một khoảng thời gian nhất định (这个时段, 高峰时段)."
 },
 {
  "pre": "谈判进行到最后，双方都作出了一些",
  "blank": "妥协",
  "post": "，合同终于签下来了。",
  "hint": "(nhượng bộ)",
  "ans": "妥协",
  "exp": "作出妥协 = đưa ra nhượng bộ; tránh xung đột để đạt thoả thuận."
 },
 {
  "pre": "为了吸引更多留学生，这所大学适当",
  "blank": "放宽",
  "post": "了入学的语言要求。",
  "hint": "(nới lỏng)",
  "ans": "放宽",
  "exp": "放宽 + 要求 / 标准 / 条件: từ nghiêm chuyển sang rộng."
 },
 {
  "pre": "这次谈判拖了半年，最终以失败",
  "blank": "告终",
  "post": "。",
  "hint": "(kết thúc)",
  "ans": "告终",
  "exp": "以……告终 — khung cố định, văn viết."
 },
 {
  "pre": "新的手机系统",
  "blank": "默认",
  "post": "打开定位功能，想保护隐私的话最好手动关掉。",
  "hint": "(mặc định)",
  "ans": "默认",
  "exp": "默认 = mặc định (máy tính, dịch vụ)."
 },
 {
  "pre": "听了专家的讲解，大家对这个项目",
  "blank": "颇",
  "post": "感兴趣。",
  "hint": "(khá, rất)",
  "ans": "颇",
  "exp": "颇 + 感兴趣 / 具影响 — phó từ văn viết = 很."
 },
 {
  "pre": "近年来，人工智能逐渐",
  "blank": "取代",
  "post": "了一些简单重复的工作。",
  "hint": "(thay thế)",
  "ans": "取代",
  "exp": "取代 = chiếm hẳn vị trí của cái cũ."
 },
 {
  "pre": "这家书店的利润十分",
  "blank": "微薄",
  "post": "，老板开店更多是出于对书的热爱。",
  "hint": "(ít ỏi)",
  "ans": "微薄",
  "exp": "利润微薄 = lợi nhuận mỏng, ít ỏi."
 },
 {
  "pre": "他一向节俭，最近却突然买了好几件名牌衣服，举动有些",
  "blank": "反常",
  "post": "。",
  "hint": "(khác thường)",
  "ans": "反常",
  "exp": "举动反常 = hành động bất thường (theo 词语搭配)."
 },
 {
  "pre": "这次降息，最大的",
  "blank": "受益",
  "post": "者是贷款买房的人。",
  "hint": "(hưởng lợi)",
  "ans": "受益",
  "exp": "受益者 = người hưởng lợi."
 },
 {
  "pre": "学习一门语言，要",
  "blank": "遵循",
  "post": "先听说、后读写的规律。",
  "hint": "(tuân theo)",
  "ans": "遵循",
  "exp": "遵循 + 规律 / 原则 (trừu tượng)."
 },
 {
  "pre": "他不顾大家的反对，",
  "blank": "违背",
  "post": "了当初的承诺。",
  "hint": "(làm trái)",
  "ans": "违背",
  "exp": "违背 + 承诺 / 诺言 / 常理."
 },
 {
  "pre": "不管遇到什么困难，只要敢",
  "blank": "迈",
  "post": "出第一步，就成功了一半。",
  "hint": "(bước)",
  "ans": "迈",
  "exp": "迈出第一步 = bước bước đầu tiên."
 },
 {
  "pre": "出门前，妈妈把门窗",
  "blank": "逐一",
  "post": "检查了一遍才放心。",
  "hint": "(lần lượt từng cái)",
  "ans": "逐一",
  "exp": "逐一 + V = lần lượt từng cái một."
 }
];

var sortData = [
 {
  "words": [
   "随着",
   "网购的普及，",
   "快递柜",
   "成了",
   "小区的标配",
   "。"
  ],
  "ans": "随着网购的普及，快递柜成了小区的标配。",
  "audio": "随着网购的普及，快递柜成了小区的标配。"
 },
 {
  "words": [
   "这家公司",
   "连续三年",
   "亏损，",
   "却仍然",
   "不断扩大规模",
   "。"
  ],
  "ans": "这家公司连续三年亏损，却仍然不断扩大规模。",
  "audio": "这家公司连续三年亏损，却仍然不断扩大规模。"
 },
 {
  "words": [
   "大量热钱",
   "流入",
   "房地产市场，",
   "形成了",
   "严重的泡沫",
   "。"
  ],
  "ans": "大量热钱流入房地产市场，形成了严重的泡沫。",
  "audio": "大量热钱流入房地产市场，形成了严重的泡沫。"
 },
 {
  "words": [
   "作为",
   "一名新员工，",
   "他",
   "很快",
   "融入了团队",
   "。"
  ],
  "ans": "作为一名新员工，他很快融入了团队。",
  "audio": "作为一名新员工，他很快融入了团队。"
 },
 {
  "words": [
   "任何企业",
   "都必须",
   "遵循",
   "基本的",
   "商业逻辑",
   "。"
  ],
  "ans": "任何企业都必须遵循基本的商业逻辑。",
  "audio": "任何企业都必须遵循基本的商业逻辑。"
 },
 {
  "words": [
   "这次",
   "免费时限",
   "被延长到了",
   "二十四小时",
   "。"
  ],
  "ans": "这次免费时限被延长到了二十四小时。",
  "audio": "这次免费时限被延长到了二十四小时。"
 },
 {
  "words": [
   "她",
   "对这份",
   "来之不易的工作",
   "十分",
   "留恋",
   "。"
  ],
  "ans": "她对这份来之不易的工作十分留恋。",
  "audio": "她对这份来之不易的工作十分留恋。"
 },
 {
  "words": [
   "警方",
   "对现场的",
   "可疑物品",
   "逐一",
   "进行了检查",
   "。"
  ],
  "ans": "警方对现场的可疑物品逐一进行了检查。",
  "audio": "警方对现场的可疑物品逐一进行了检查。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "面对对方的无理要求，我们决不＿＿＿。",
  "opts": [
   "妥协",
   "协商",
   "商量",
   "让位"
  ],
  "ans": 0,
  "exp": "决不妥协 = quyết không nhượng bộ. 协商 / 商量 = bàn bạc (không mang nghĩa nhượng bộ); 让位 = nhường chức vị."
 },
 {
  "wrong": "这次比赛，我们队最终以一比二＿＿＿。",
  "opts": [
   "终结",
   "告终",
   "完结",
   "结束了"
  ],
  "ans": 1,
  "exp": "以……告终 là khung cố định. 终结 cần tân ngữ hoặc làm danh từ (……的终结); 结束 không đi với 以……."
 },
 {
  "wrong": "这位作家的小说在年轻人中＿＿＿受欢迎。",
  "opts": [
   "颇为的",
   "很多",
   "颇",
   "非常地"
  ],
  "ans": 2,
  "exp": "颇 + 受欢迎 (= khá được ưa chuộng). 很多 không bổ nghĩa cho động từ như vậy; 颇为的 / 非常地 sai cấu trúc."
 },
 {
  "wrong": "随着网络的普及，越来越多的人对编程产生了＿＿＿的兴趣。",
  "opts": [
   "浓重",
   "深厚",
   "厚重",
   "浓厚"
  ],
  "ans": 3,
  "exp": "浓厚的兴趣 — cụm cố định. 浓重 nói mùi, màu, giọng (浓重的口音); 深厚 nói tình cảm, nền tảng (深厚的友谊); 厚重 nói vật nặng, dày."
 },
 {
  "wrong": "这个城市的人口已经＿＿＿饱和，再也容纳不了更多的人了。",
  "opts": [
   "趋近",
   "接触",
   "靠近",
   "走近"
  ],
  "ans": 0,
  "exp": "趋近饱和 = dần tiến tới mức bão hoà (văn viết, trừu tượng). 靠近 / 走近 chỉ di chuyển lại gần về không gian; 接触 = tiếp xúc."
 },
 {
  "wrong": "是利益在背后＿＿＿着这些商家不断降价。",
  "opts": [
   "驾驶",
   "驱动",
   "开动",
   "推广"
  ],
  "ans": 1,
  "exp": "驱动 = thúc đẩy từ phía sau (利益驱动). 驾驶 = lái xe; 开动 = khởi động máy; 推广 = phổ biến rộng."
 },
 {
  "wrong": "网络课程永远无法完全＿＿＿老师在课堂上的作用。",
  "opts": [
   "代表",
   "交换",
   "取代",
   "替身"
  ],
  "ans": 2,
  "exp": "取代……的作用 / 位置 = thay thế hẳn. 代表 = đại diện; 交换 = trao đổi; 替身 là danh từ (diễn viên đóng thế)."
 },
 {
  "wrong": "这家公司去年＿＿＿了五千万元，今年终于扭亏为盈。",
  "opts": [
   "损失",
   "亏待",
   "缺少",
   "亏损"
  ],
  "ans": 3,
  "exp": "亏损 + số tiền = lỗ bao nhiêu (kinh doanh). 损失 là tổn thất nói chung (danh từ / động từ ít đi với số tiền kinh doanh như vậy); 亏待 = bạc đãi; 缺少 = thiếu."
 },
 {
  "wrong": "这种药效果很好，但长期服用会产生一定的＿＿＿。",
  "opts": [
   "副作用",
   "反作用",
   "作用力",
   "负作用"
  ],
  "ans": 0,
  "exp": "Tác dụng phụ của thuốc → 副作用. 反作用 = phản tác dụng (làm ngược mục đích); 作用力 là thuật ngữ vật lý; 负作用 không phải từ chuẩn."
 },
 {
  "wrong": "我们必须＿＿＿自然规律，不能只顾眼前利益。",
  "opts": [
   "遵守",
   "遵循",
   "遵照",
   "遵命"
  ],
  "ans": 1,
  "exp": "遵循 + 规律 (trừu tượng, quy luật). 遵守 + 法律 / 纪律 / 规则; 遵照 + 指示; 遵命 = tuân lệnh (khẩu ngữ, đứng một mình)."
 },
 {
  "wrong": "他说好今天还钱，结果又＿＿＿了自己的诺言。",
  "opts": [
   "违反",
   "违法",
   "违背",
   "违规"
  ],
  "ans": 2,
  "exp": "违背诺言 = nuốt lời. 违反 + 法律 / 规定; 违法 / 违规 là động – tân, không mang tân ngữ."
 },
 {
  "wrong": "比赛进行到一半，主队已经领先五个球，结果已经毫无＿＿＿了。",
  "opts": [
   "想念",
   "观念",
   "纪念",
   "悬念"
  ],
  "ans": 3,
  "exp": "毫无悬念 = chẳng còn gì phải đoán. 想念 = nhớ; 观念 = quan niệm; 纪念 = kỷ niệm."
 },
 {
  "wrong": "只要有一点＿＿＿心理，安全事故就可能发生。",
  "opts": [
   "侥幸",
   "幸运",
   "幸福",
   "荣幸"
  ],
  "ans": 0,
  "exp": "侥幸心理 = tâm lý cầu may — cụm cố định. 幸运 / 幸福 / 荣幸 không đi với 心理 theo nghĩa này."
 }
];

var translateData = [
 {
  "vi": "Cùng với sự phổ biến của thanh toán di động, ngày càng nhiều người ra ngoài không mang ví nữa.",
  "zh": "随着移动支付的普及，越来越多的人出门不带钱包了。",
  "goiY": [
   "随着……的普及",
   "越来越多的"
  ],
  "giai": "随着……的普及 đặt đầu câu (điểm 1); vế sau có 越来越 chỉ thay đổi.",
  "py": "Suízhe yídòng zhīfù de pǔjí, yuèláiyuè duō de rén chūmén bú dài qiánbāo le."
 },
 {
  "vi": "Ưu thế của mua sắm online là tiết kiệm thời gian, còn ưu thế của cửa hàng truyền thống là được nhìn tận mắt, sờ tận tay.",
  "zh": "网购的优势在于节省时间，而实体店的优势在于可以亲眼看、亲手摸。",
  "goiY": [
   "……的优势在于……",
   "而"
  ],
  "giai": "Hai vế song song A的优势在于……，而B的优势在于…… (điểm 2).",
  "py": "Wǎnggòu de yōushì zàiyú jiéshěng shíjiān, ér shítǐdiàn de yōushì zàiyú kěyǐ qīnyǎn kàn, qīnshǒu mō."
 },
 {
  "vi": "Rất nhiều nền tảng lấy “miễn phí” đổi lấy người dùng, rồi lại lấy người dùng đổi lấy tiền quảng cáo.",
  "zh": "很多平台以“免费”换用户，再以用户换广告收入。",
  "goiY": [
   "以……换……",
   "再"
  ],
  "giai": "Chuỗi 以 A 换 B，再以 B 换 C (điểm 3) — giống câu bài khoá 以金钱换时间，以时间换规模.",
  "py": "Hěn duō píngtái yǐ “miǎnfèi” huàn yònghù, zài yǐ yònghù huàn guǎnggào shōurù."
 },
 {
  "vi": "Hoá ra phí giao hàng đã được tính vào giá sản phẩm từ lâu, thảo nào “miễn phí giao hàng” vẫn có lãi.",
  "zh": "原来运费早就算进商品价格里了，难怪“包邮”也能赚钱。",
  "goiY": [
   "原来……，难怪……",
   "包邮"
  ],
  "giai": "原来 + nguyên nhân，难怪 + kết quả (điểm 6); 包邮 = bao phí ship (từ trong 课前思考).",
  "py": "Yuánlái yùnfèi zǎojiù suànjìn shāngpǐn jiàgé lǐ le, nánguài “bāoyóu” yě néng zhuànqián."
 },
 {
  "vi": "Doanh nghiệp này cứ dựa vào đốt tiền để giành khách; cứ đà này, e rằng khó mà duy trì.",
  "zh": "这家企业一直靠烧钱获客，长此以往，恐怕难以为继。",
  "goiY": [
   "烧钱获客",
   "长此以往",
   "难以为继"
  ],
  "giai": "Ghép đúng cặp của bài khoá 长此以往，难以为继; 恐怕 làm mềm lời dự đoán.",
  "py": "Zhè jiā qǐyè yìzhí kào shāo qián huòkè, chángcǐ-yǐwǎng, kǒngpà nányǐwéijì."
 },
 {
  "vi": "Giấc mộng “không làm mà vẫn có ăn” nên dẹp đi thôi; trên đời không có bữa trưa nào miễn phí.",
  "zh": "“不劳而获”的美梦可以休矣，天下没有免费的午餐。",
  "goiY": [
   "可以休矣",
   "天下没有免费的午餐"
  ],
  "giai": "……的美梦可以休矣 (điểm 5); câu tục ngữ chính là nhan đề bài.",
  "py": "“Bùláo'érhuò” de měimèng kěyǐ xiū yǐ, tiānxià méiyǒu miǎnfèi de wǔcān."
 }
];

var translateDataRev = [
 {
  "vi": "Bộ phim đầu tay của đạo diễn này đã đoạt giải lớn; có người bảo anh ta là mèo mù vớ cá rán, nhưng bộ phim thứ hai của anh còn đặc sắc hơn.",
  "zh": "这位导演的第一部电影就拿了大奖，有人说他是瞎猫撞到死耗子，可他的第二部电影更精彩。",
  "goiY": [
   "瞎猫撞到死耗子 → mèo mù vớ cá rán / chó ngáp phải ruồi",
   "可 → nhưng (đảo ý)"
  ],
  "giai": "Dịch thành ngữ bằng thành ngữ Việt tương đương; 可 ở đầu vế sau mang ý phản bác.",
  "py": "Zhè wèi dǎoyǎn de dì yī bù diànyǐng jiù ná le dàjiǎng, yǒurén shuō tā shì xiā māo zhuàngdào sǐ hàozi, kě tā de dì èr bù diànyǐng gèng jīngcǎi."
 },
 {
  "vi": "Mấy năm ấy giá nhà tăng một mạch, ai mua nhà cũng tưởng mình là người may mắn, đâu ngờ bong bóng sớm muộn gì cũng vỡ.",
  "zh": "那几年房价一路上涨，买房的人个个以为自己是幸运儿，殊不知泡沫迟早会破。",
  "goiY": [
   "一路上涨 → tăng một mạch",
   "殊不知 → đâu ngờ (ôn 顶石 Bài 10)"
  ],
  "giai": "个个 = ai nấy; 泡沫 trong kinh tế dịch “bong bóng”.",
  "py": "Nà jǐ nián fángjià yílù shàngzhǎng, mǎi fáng de rén gègè yǐwéi zìjǐ shì xìngyùn'ér, shūbùzhī pàomò chízǎo huì pò."
 },
 {
  "vi": "Hôm khai trương, ông chủ hạ giá món ăn rất thấp; biết rõ là bán lỗ lấy tiếng nhưng vẫn muốn bà con trong phố nếm thử trước đã.",
  "zh": "开业那天，老板把菜价压得很低，明知道是赔本赚吆喝，却还是想让街坊们先尝尝。",
  "goiY": [
   "赔本赚吆喝 → bán lỗ lấy tiếng / bán lỗ kéo khách",
   "街坊 → bà con hàng xóm, bà con trong phố"
  ],
  "giai": "明知道……却还是…… = biết rõ … nhưng vẫn …",
  "py": "Kāiyè nàtiān, lǎobǎn bǎ càijià yā de hěn dī, míng zhīdao shì péiběn zhuàn yāohe, què háishi xiǎng ràng jiēfang men xiān chángchang."
 },
 {
  "vi": "Với nhiều người Hoa ở nước ngoài, Gala chào Xuân không chỉ là một bữa đại tiệc, mà hơn thế còn là nỗi nhớ quê hương.",
  "zh": "春节联欢晚会对很多海外华人来说，不只是一场饕餮盛宴，更是一份对家乡的怀念。",
  "goiY": [
   "饕餮盛宴 → bữa đại tiệc",
   "不只是……，更是…… (ôn 顶石 Bài 1)"
  ],
  "giai": "更是 dịch “mà hơn thế còn là”; 怀念 ở đây là nỗi nhớ (danh từ hoá).",
  "py": "Chūnjié liánhuān wǎnhuì duì hěn duō hǎiwài huárén láishuō, bù zhǐshì yì chǎng tāotiè shèngyàn, gèng shì yí fèn duì jiāxiāng de huáiniàn."
 },
 {
  "vi": "Lấy lợi nhuận hợp lý làm tiền đề, doanh nghiệp mới đi được đường dài; cuộc vui trái lẽ thường định sẵn chỉ là phù du chốc lát.",
  "zh": "以合理的利润为前提，企业才能走得长远；违背常理的狂欢，注定只是昙花一现。",
  "goiY": [
   "以……为前提 → lấy … làm tiền đề",
   "昙花一现 → sớm nở tối tàn, phù du chốc lát"
  ],
  "giai": "Câu văn viết hai vế đối nhau; 注定 = định sẵn, ắt sẽ.",
  "py": "Yǐ hélǐ de lìrùn wéi qiántí, qǐyè cáinéng zǒu de chángyuǎn; wéibèi chánglǐ de kuánghuān, zhùdìng zhǐshì tánhuā-yíxiàn."
 }
];

var writingData = {
 "kieu": "sgk",
 "capDo": "顶石中文 · cao cấp",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "soChu": 800,
 "tieuDe": "政府应该如何扶贫？",
 "huongDan": {
  "tieuDe": "妙笔生花 · 写作（二）— Bàn về cách chính phủ xoá đói giảm nghèo",
  "gioiThieu": "Đây là đề 写作（二） trong phần 学以致用 · 妙笔生花 của đơn vị 7 (经济篇). Đề có hai yêu cầu đi liền nhau: ① nêu cảm nghĩ về LỜI CỦA DƯƠNG TUẦN trong đoạn phim; ② bàn chính phủ nên giảm nghèo thế nào. Vì vậy em PHẢI xem video và trích đúng câu nói của nhân vật (bài mẫu dưới đây không trích nguyên văn vì cô không muốn đoán sai lời thoại — em hãy thay bằng câu em nghe được). Kỹ năng trọng tâm của bài này lấy từ mục <b>研究报告 · 政策介绍</b> của đơn vị (tr. 317–318): bảng câu nói <b>mục đích</b> (针对……, 为了应对……, ……旨在……) và <b>ảnh hưởng – đánh giá</b> (起到了……的作用, 具有……意义, 实践证明, 在……看来) cùng nhóm từ 立足于 / 着眼于 / 重视 / 强调. Đề bài này hỏi “chính phủ nên làm gì” — tức là em đang ĐỀ XUẤT CHÍNH SÁCH, nên đúng là chỗ dùng các khung đó. (Từ nối thời gian của 从句段到篇章 đã luyện ở bài 19; ở đây chỉ cần 1–2 câu kể nhân vật.) Đề 辩论 “扶贫与扶智哪个更重要” cùng đơn vị cũng cho em sẵn lý lẽ. Lỗi hay gặp: kể lại phim quá dài, hoặc chỉ hô khẩu hiệu “chính phủ phải quan tâm người nghèo” mà không có giải pháp cụ thể.",
  "buoc": [
   "<b>Bước 1 — Xem phim, chép lại lời Dương Tuần.</b> Ghi chính xác câu nói của nhân vật (có thể chỉ một hai câu), rồi tóm tắt bằng một câu: ông ấy muốn nói gì về nghèo khó và cơ hội? Đây là “cái móc” của cả bài.",
   "<b>Bước 2 — Mở bài: từ nhân vật đến luận điểm.</b> Kể RẤT NGẮN số phận nhân vật (1–2 câu), trích lời anh ấy, rồi nêu luận điểm: <i>政府扶贫，归根到底是要……</i>",
   "<b>Bước 3 — Thân bài: hai mặt của giảm nghèo.</b> Một đoạn khẳng định hỗ trợ vật chất là cần (dẫn <i>仓廪实而知礼节</i> từ đề 辩论); một đoạn chỉ ra chỉ phát tiền thì <i>长此以往，难以为继</i> — có thể so sánh với lối “đốt tiền” trong bài khoá 20: <i>天下没有永远免费的午餐</i>.",
   "<b>Bước 4 — Thân bài: giải pháp cụ thể.</b> Mỗi đoạn một giải pháp, viết theo khung “chính sách” của 研究报告: <b>nhắm vào ai / nhằm mục đích gì</b> (<i>针对……，……旨在……</i>) → <b>làm thế nào</b> (<i>立足于……，着眼于……</i>) → <b>tác dụng</b> (<i>对……起到……的作用 / 实践证明，……</i>). Ba giải pháp gợi ý: giáo dục, dạy nghề (<i>授人以鱼不如授人以渔</i>); phát huy thế mạnh địa phương (<i>……的优势在于……</i>); chế độ bảo đảm chống tái nghèo. Mở đoạn bằng <i>首先／其次／最后</i>.",
   "<b>Bước 5 — Kết bài quay về nhân vật.</b> Tóm lại bằng <i>总而言之 / 综上所述</i>, hình ảnh “truyền máu” (输血) và “tạo máu” (造血), rồi nhắc lại nhân vật: người nghèo cần cơ hội để tự thay đổi số phận như Dương Tuần.",
   "<b>Bước 6 — Soát độ dài và ngữ pháp bài 20.</b> Viết 850–1000 chữ; dùng ít nhất 3 khung của 研究报告 (针对, 旨在, 立足于, 着眼于, 起到……的作用, 实践证明, 在……看来) và ít nhất 5 mẫu của bài 20: 随着……的普及, ……的优势在于, 以……换……, 长此以往, 难以为继, 欣欣向荣…"
  ]
 },
 "de": "2018年热播的电视剧《大江大河》讲述了中国农村在改革开放中不同人物探索突围、改变命运的故事，打动了无数观众。请观看视频，就杨巡的话发表自己的看法，谈谈政府应该如何扶贫？（不少于800字）",
 "prompt": "Chính phủ nên xoá đói giảm nghèo như thế nào? Bộ phim truyền hình 《大江大河》 (Đại giang đại hà) phát sóng năm 2018 kể câu chuyện những con người khác nhau ở nông thôn Trung Quốc tìm đường thoát nghèo, thay đổi số phận trong thời kỳ cải cách mở cửa, làm xúc động vô số khán giả. Hãy xem đoạn video, nêu suy nghĩ của em về lời của nhân vật Dương Tuần (杨巡), và bàn xem chính phủ nên xoá đói giảm nghèo như thế nào. KHÔNG DƯỚI 800 CHỮ. (Sách có in đường link video trên Youku; cô giáo sẽ gửi đoạn phim cho lớp.)",
 "dan": [
  {
   "hoi": "Mở bài: nhân vật Dương Tuần + lời của anh ấy + luận điểm.",
   "goiY": "剧中的杨巡原本只是……，却……／他说：“……（em chép từ video）”／在我看来，政府扶贫，归根到底是要给穷人改变命运的机会和能力。"
  },
  {
   "hoi": "Đoạn 2: hỗ trợ vật chất là bước đầu không thể thiếu.",
   "goiY": "扶贫首先要解决燃眉之急……／针对……，物质帮助是不可或缺的／这些措施旨在……／古人说“仓廪实而知礼节”……／修路、通电、建学校……这一步绝不能省。"
  },
  {
   "hoi": "Đoạn 3: chỉ “phát tiền” thì không bền.",
   "goiY": "但是，只送钱送物的扶贫难以为继……／长此以往，……／天下没有永远免费的午餐。"
  },
  {
   "hoi": "Đoạn 4–5: giải pháp — giáo dục, dạy nghề, thế mạnh địa phương.",
   "goiY": "授人以鱼不如授人以渔……／随着互联网的普及，……／实践证明，……／有的地方的优势在于……／扶贫政策应该立足于……，着眼于……"
  },
  {
   "hoi": "Đoạn 6: bảo đảm lâu dài, chống tái nghèo.",
   "goiY": "脱贫不等于不再返贫……／医疗保险、教育资助等制度……对防止返贫能起到……的作用"
  },
  {
   "hoi": "Kết bài: tổng kết + quay lại nhân vật.",
   "goiY": "总而言之，扶贫既要“输血”，更要“造血”……／只有……，贫困群众才能像杨巡那样……"
  }
 ],
 "tuNen": [
  "随着……的普及",
  "……的优势在于",
  "以……换……",
  "换一个角度看",
  "难怪",
  "长此以往",
  "难以为继",
  "欣欣向荣",
  "赔本赚吆喝",
  "天下没有免费的午餐",
  "授人以鱼不如授人以渔",
  "燃眉之急",
  "不可或缺",
  "因地制宜",
  "造就",
  "遵循",
  "违背",
  "注定",
  "针对",
  "旨在",
  "立足于",
  "着眼于",
  "起到……的作用",
  "实践证明",
  "在……看来",
  "总而言之"
 ],
 "cauTruc": [
  {
   "ten": "针对……，……旨在……",
   "nhan": "Nêu đối tượng và mục đích của một biện pháp (研究报告 · 说明目的)",
   "vd": "针对贫困家庭的孩子，政府设立了教育资助，旨在让他们都上得起学。",
   "khi": "Câu mở mỗi đoạn giải pháp: nói rõ nhắm vào ai, để làm gì."
  },
  {
   "ten": "立足于……，着眼于……",
   "nhan": "Nêu nguyên tắc: dựa trên thực tế, hướng tới lâu dài",
   "vd": "扶贫政策应该立足于当地的实际情况，着眼于长远发展。",
   "khi": "Đoạn “因地制宜”; hai cụm văn viết đi thành cặp rất gọn."
  },
  {
   "ten": "对……起到……的作用／实践证明，……",
   "nhan": "Đánh giá tác dụng của biện pháp (说明影响与评价)",
   "vd": "不少地方的实践证明，职业培训对脱贫起到了关键的作用。",
   "khi": "Câu chốt cuối mỗi đoạn; nói “không ít nơi” để giữ chừng mực, không bịa số liệu."
  },
  {
   "ten": "只……的……难以为继；长此以往，……",
   "nhan": "Chỉ ra cách làm không bền vững",
   "vd": "只发钱的扶贫难以为继；长此以往，财政负担越来越重。",
   "khi": "Đoạn phản biện — dùng ngay hai thành ngữ của bài."
  },
  {
   "ten": "与其……不如……／授人以鱼不如授人以渔",
   "nhan": "So sánh, chọn giải pháp tốt hơn",
   "vd": "与其年年发补贴，不如花钱办好职业培训。",
   "khi": "Đoạn giải pháp; dẫn câu của Lão Tử trong đề 辩论."
  },
  {
   "ten": "A的优势在于……，B的优势在于……",
   "nhan": "Phân tích thế mạnh từng địa phương",
   "vd": "有的地方的优势在于风景，有的地方的优势在于气候和土地。",
   "khi": "Đoạn “因地制宜” — làm bài cụ thể, có sức thuyết phục."
  },
  {
   "ten": "由此可见／总而言之，……",
   "nhan": "Rút kết luận, tổng kết",
   "vd": "不少地方的实践证明，一个人学会了一门手艺，往往能带动一家人脱贫。由此可见，激发人的主动性，比单纯给钱重要得多。",
   "khi": "Ôn 由此可见 (顶石 Bài 5); 总而言之 dùng cho kết bài."
  }
 ],
 "checklist": [
  "Có trích đúng (hoặc tóm tắt trung thực) lời của Dương Tuần trong video và nêu cảm nghĩ của em về câu đó không?",
  "Có trả lời thẳng câu hỏi “政府应该如何扶贫” bằng ít nhất 2–3 giải pháp cụ thể không?",
  "Có cả hai mặt: hỗ trợ vật chất là cần, nhưng chỉ phát tiền thì 难以为继 không?",
  "Mỗi đoạn giải pháp có đủ: nhắm vào ai / mục đích (针对, 旨在) → cách làm (立足于, 着眼于) → tác dụng (起到……的作用, 实践证明) không? Có dùng ít nhất 5 mẫu câu / thành ngữ của bài 20 không?",
  "Độ dài ≥ 800 chữ, phần kể phim không quá 1/5 bài; mọi nhận định về Việt Nam (nếu có) đều nói chung chung, có chừng mực?"
 ],
 "model": {
  "zh": "扶贫，要扶到“根”上\n2018年热播的电视剧《大江大河》里，杨巡是一个让人印象很深的人物。他原本只是一个走街串巷的小商贩，家境贫寒，日子过得十分艰难，却凭着一股不服输的闯劲儿，抓住了改革开放带来的机会，改变了自己和家人的命运。看完他的故事，再听他说的那番话，我最大的感受是：贫困并不可怕，可怕的是没有改变的机会和能力。在我看来，政府扶贫，归根到底就是要给贫困群众这样的机会和能力。\n扶贫首先要解决燃眉之急。针对连吃饭穿衣都成问题的家庭，物质帮助是不可或缺的。古人说“仓廪实而知礼节”，一个人连温饱都顾不上，又何谈发展？因此，政府发放生活补贴，在贫困地区修路、通电、建学校和医院，这些措施旨在帮助当地打好基础，这一步绝不能省。\n但是，只靠“送钱送物”的扶贫难以为继。如果长期把补贴当成唯一的手段，一部分人可能会产生依赖心理，觉得反正有人管，何必那么辛苦？长此以往，不但财政负担越来越重，贫困地区也很难真正站起来。这让我想起本课讲的互联网“烧钱”模式：以金钱换时间，以时间换规模，看上去欣欣向荣，可一旦钱烧完了，一切又回到原点。天下没有永远免费的午餐，扶贫也不能只靠“请客吃饭”。\n所以，扶贫更要扶智、扶志。老子说：“授人以鱼不如授人以渔。”政府应该把更多的资源投入到教育和职业培训上，让孩子们上得起学，让成年人学会一门手艺。随着互联网的普及，政府还可以组织培训，教农民开网店、做直播，把家乡的特产卖到全国各地。杨巡要是没有那股闯劲儿，没有时代提供的机会，恐怕也只能一辈子在原地打转。不少地方的实践证明，一个人学会了一门手艺，往往能带动一家人脱贫。由此可见，激发人的主动性，比单纯给钱重要得多。\n其次，扶贫要因地制宜。每个地方的条件不同，优势也不同：有的地方的优势在于风景，可以发展乡村旅游；有的地方的优势在于土地和气候，可以种植特色农产品。扶贫政策应该立足于当地的实际情况，着眼于长远发展，帮助当地找到适合自己的产业，而不是一刀切地照搬别处的做法。否则，投入再多，也可能白白浪费。\n最后，扶贫还需要长期的制度保障。脱贫不等于不会再返贫，一场大病、一次天灾，就可能让一个家庭重新陷入困境。因此，医疗保险、教育资助等制度要跟上。这些制度能对防止返贫起到重要的作用，让刚刚脱贫的人家有底气继续往前走。\n总而言之，政府扶贫，既要“输血”，更要“造血”。物质帮助是起点，教育和产业是关键，制度保障是底线。只有把扶贫扶到“根”上，贫困群众才能像杨巡那样，用自己的双手改变命运；而一个个家庭命运的改变，最终也会造就一个更加欣欣向荣的社会。",
  "py": "Fúpín, yào fú dào “gēn” shàng\n2018 nián rèbō de diànshìjù «Dàjiāng Dàhé» lǐ, Yáng Xún shì yí ge ràng rén yìnxiàng hěn shēn de rénwù. Tā yuánběn zhǐshì yí ge zǒujiē-chuànxiàng de xiǎo shāngfàn, jiājìng pínhán, rìzi guò de shífēn jiānnán, què píngzhe yì gǔ bù fúshū de chuǎngjìnr, zhuāzhù le gǎigé kāifàng dàilái de jīhuì, gǎibiàn le zìjǐ hé jiārén de mìngyùn. Kànwán tā de gùshi, zài tīng tā shuō de nà fān huà, wǒ zuìdà de gǎnshòu shì: pínkùn bìng bù kěpà, kěpà de shì méiyǒu gǎibiàn de jīhuì hé nénglì. Zài wǒ kànlái, zhèngfǔ fúpín, guīgēn-dàodǐ jiùshì yào gěi pínkùn qúnzhòng zhèyàng de jīhuì hé nénglì.\nFúpín shǒuxiān yào jiějué ránméizhījí. Zhēnduì lián chīfàn chuān yī dōu chéng wèntí de jiātíng, wùzhì bāngzhù shì bùkě-huòquē de. Gǔrén shuō “cānglǐn shí ér zhī lǐjié”, yí ge rén lián wēnbǎo dōu gùbushàng, yòu hétán fāzhǎn? Yīncǐ, zhèngfǔ fāfàng shēnghuó bǔtiē, zài pínkùn dìqū xiū lù, tōng diàn, jiàn xuéxiào hé yīyuàn, zhèxiē cuòshī zhǐzài bāngzhù dāngdì dǎhǎo jīchǔ, zhè yí bù jué bù néng shěng.\nDànshì, zhǐ kào “sòng qián sòng wù” de fúpín nányǐwéijì. Rúguǒ chángqī bǎ bǔtiē dàngchéng wéiyī de shǒuduàn, yí bùfen rén kěnéng huì chǎnshēng yīlài xīnlǐ, juéde fǎnzhèng yǒurén guǎn, hébì nàme xīnkǔ? Chángcǐ-yǐwǎng, búdàn cáizhèng fùdān yuèláiyuè zhòng, pínkùn dìqū yě hěn nán zhēnzhèng zhàn qǐlai. Zhè ràng wǒ xiǎngqǐ běn kè jiǎng de hùliánwǎng “shāo qián” móshì: yǐ jīnqián huàn shíjiān, yǐ shíjiān huàn guīmó, kàn shangqu xīnxīn-xiàngróng, kě yídàn qián shāowán le, yíqiè yòu huídào yuándiǎn. Tiānxià méiyǒu yǒngyuǎn miǎnfèi de wǔcān, fúpín yě bù néng zhǐ kào “qǐngkè chīfàn”.\nSuǒyǐ, fúpín gèng yào fúzhì, fúzhì. Lǎozǐ shuō: “Shòu rén yǐ yú bùrú shòu rén yǐ yú.” Zhèngfǔ yīnggāi bǎ gèng duō de zīyuán tóurù dào jiàoyù hé zhíyè péixùn shàng, ràng háizimen shàng de qǐ xué, ràng chéngniánrén xuéhuì yì mén shǒuyì. Suízhe hùliánwǎng de pǔjí, zhèngfǔ hái kěyǐ zǔzhī péixùn, jiāo nóngmín kāi wǎngdiàn, zuò zhíbō, bǎ jiāxiāng de tèchǎn mài dào quánguó gèdì. Yáng Xún yàoshi méiyǒu nà gǔ chuǎngjìnr, méiyǒu shídài tígōng de jīhuì, kǒngpà yě zhǐnéng yíbèizi zài yuándì dǎzhuàn. Bùshǎo dìfang de shíjiàn zhèngmíng, yí ge rén xuéhuì le yì mén shǒuyì, wǎngwǎng néng dàidòng yì jiārén tuōpín. Yóucǐ kějiàn, jīfā rén de zhǔdòngxìng, bǐ dānchún gěi qián zhòngyào de duō.\nQícì, fúpín yào yīndì-zhìyí. Měi ge dìfang de tiáojiàn bùtóng, yōushì yě bùtóng: yǒu de dìfang de yōushì zàiyú fēngjǐng, kěyǐ fāzhǎn xiāngcūn lǚyóu; yǒu de dìfang de yōushì zàiyú tǔdì hé qìhòu, kěyǐ zhòngzhí tèsè nóngchǎnpǐn. Fúpín zhèngcè yīnggāi lìzú yú dāngdì de shíjì qíngkuàng, zhuóyǎn yú chángyuǎn fāzhǎn, bāngzhù dāngdì zhǎodào shìhé zìjǐ de chǎnyè, ér bú shì yìdāoqiē de zhàobān biéchù de zuòfǎ. Fǒuzé, tóurù zài duō, yě kěnéng báibái làngfèi.\nZuìhòu, fúpín hái xūyào chángqī de zhìdù bǎozhàng. Tuōpín bù děngyú bú huì zài fǎnpín, yì chǎng dà bìng, yí cì tiānzāi, jiù kěnéng ràng yí ge jiātíng chóngxīn xiànrù kùnjìng. Yīncǐ, yīliáo bǎoxiǎn, jiàoyù zīzhù děng zhìdù yào gēnshang. Zhèxiē zhìdù néng duì fángzhǐ fǎnpín qǐdào zhòngyào de zuòyòng, ràng gānggāng tuōpín de rénjiā yǒu dǐqì jìxù wǎng qián zǒu.\nZǒng'éryánzhī, zhèngfǔ fúpín, jì yào “shūxuè”, gèng yào “zàoxuè”. Wùzhì bāngzhù shì qǐdiǎn, jiàoyù hé chǎnyè shì guānjiàn, zhìdù bǎozhàng shì dǐxiàn. Zhǐyǒu bǎ fúpín fú dào “gēn” shàng, pínkùn qúnzhòng cáinéng xiàng Yáng Xún nàyàng, yòng zìjǐ de shuāngshǒu gǎibiàn mìngyùn; ér yí gègè jiātíng mìngyùn de gǎibiàn, zuìzhōng yě huì zàojiù yí ge gèngjiā xīnxīn-xiàngróng de shèhuì.",
  "vn": "Giảm nghèo phải giảm đến tận “gốc”\nTrong bộ phim truyền hình 《大江大河》 phát sóng năm 2018, Dương Tuần là một nhân vật để lại ấn tượng sâu đậm. Anh vốn chỉ là một người buôn bán nhỏ đi khắp hang cùng ngõ hẻm, nhà nghèo, cuộc sống vô cùng chật vật, nhưng nhờ tính xông xáo không chịu thua, anh đã nắm lấy cơ hội cải cách mở cửa mang lại và thay đổi số phận của mình cùng gia đình. Xem xong câu chuyện của anh, nghe lại những lời anh nói, cảm nhận lớn nhất của tôi là: nghèo khó không đáng sợ, đáng sợ là không có cơ hội và năng lực để thay đổi. Theo tôi, chính phủ giảm nghèo, suy cho cùng chính là trao cho người nghèo cơ hội và năng lực như thế.\nGiảm nghèo trước hết phải giải quyết cái cấp bách trước mắt. Đối với những gia đình đến cơm ăn áo mặc còn là vấn đề, hỗ trợ vật chất là điều không thể thiếu. Người xưa nói “kho lúa đầy thì mới biết lễ tiết”; một người đến ăn no mặc ấm còn chưa lo nổi thì nói gì đến phát triển? Vì vậy, chính phủ cấp trợ cấp sinh hoạt, làm đường, kéo điện, xây trường học và bệnh viện ở vùng nghèo — những biện pháp này nhằm giúp địa phương đặt nền móng; bước này tuyệt đối không thể bỏ qua.\nNhưng giảm nghèo chỉ dựa vào “cho tiền cho của” thì khó mà bền. Nếu lâu dài coi trợ cấp là biện pháp duy nhất, một bộ phận người dân có thể nảy sinh tâm lý ỷ lại, nghĩ rằng đằng nào cũng có người lo, cần gì vất vả thế? Cứ đà này, không chỉ gánh nặng ngân sách ngày càng lớn, vùng nghèo cũng khó thực sự đứng dậy. Điều đó khiến tôi nhớ đến mô hình “đốt tiền” của Internet trong bài học: lấy tiền đổi thời gian, lấy thời gian đổi quy mô, trông thì phồn thịnh, nhưng tiền đốt hết thì mọi thứ lại về vạch xuất phát. Trên đời không có bữa trưa nào miễn phí mãi mãi, giảm nghèo cũng không thể chỉ dựa vào “mời khách ăn uống”.\nCho nên, giảm nghèo càng phải nâng trí tuệ, nâng ý chí. Lão Tử nói: “Cho người con cá không bằng dạy người cách câu cá.” Chính phủ nên dồn nhiều nguồn lực hơn cho giáo dục và đào tạo nghề, để trẻ em được đi học, để người lớn học được một nghề. Cùng với sự phổ biến của Internet, chính phủ còn có thể tổ chức các lớp đào tạo, dạy nông dân mở cửa hàng online, livestream bán hàng, đưa đặc sản quê nhà đến khắp cả nước. Nếu Dương Tuần không có tính xông xáo ấy, không có cơ hội thời đại trao cho, e rằng cả đời anh cũng chỉ quanh quẩn tại chỗ. Thực tiễn ở không ít nơi đã chứng minh: một người học được một nghề thường có thể kéo cả nhà thoát nghèo. Từ đó có thể thấy, khơi dậy tính chủ động của con người quan trọng hơn nhiều so với đơn thuần cho tiền.\nTiếp theo, giảm nghèo phải tuỳ nơi mà làm. Điều kiện mỗi nơi một khác, thế mạnh cũng khác: có nơi thế mạnh là cảnh đẹp, có thể phát triển du lịch nông thôn; có nơi thế mạnh là đất đai và khí hậu, có thể trồng nông sản đặc sắc. Chính sách giảm nghèo nên đặt nền trên tình hình thực tế của địa phương, hướng tới phát triển lâu dài, giúp địa phương tìm ra ngành nghề hợp với mình, chứ không phải rập khuôn máy móc cách làm của nơi khác. Nếu không, đầu tư bao nhiêu cũng có thể đổ sông đổ biển.\nCuối cùng, giảm nghèo còn cần chế độ bảo đảm lâu dài. Thoát nghèo không có nghĩa là sẽ không tái nghèo; một trận ốm nặng, một lần thiên tai cũng có thể khiến một gia đình rơi lại vào cảnh khó khăn. Vì vậy, các chế độ như bảo hiểm y tế, hỗ trợ học phí phải theo kịp. Những chế độ này có thể đóng vai trò quan trọng trong việc ngăn tái nghèo, để những gia đình vừa thoát nghèo có chỗ dựa mà tiếp tục bước lên.\nTóm lại, chính phủ giảm nghèo vừa phải “truyền máu”, càng phải “tạo máu”. Hỗ trợ vật chất là điểm khởi đầu, giáo dục và ngành nghề là then chốt, chế độ bảo đảm là lằn ranh cuối cùng. Chỉ khi giảm nghèo đến tận “gốc”, người nghèo mới có thể như Dương Tuần, dùng đôi tay mình thay đổi số phận; và sự đổi đời của từng gia đình, rốt cuộc cũng sẽ hun đúc nên một xã hội phồn vinh hơn."
 }
};

var speakingData = {
 "intro": "Phần nói gồm <b>3 câu 课前思考</b> (suy nghĩ trước bài, tr. 287) và ba đề của mục 学以致用 đơn vị 7: <b>众说纷纭 · 讨论二</b> (từ “kinh tế nàng” đến “kinh tế chàng”), <b>对簿公堂 · 案例二</b> (tai nghe giả trên Xianyu) và <b>针锋相对 · 辩论（二）</b> (giảm nghèo hay nâng trí, cái nào quan trọng hơn). Bấm loa nghe câu hỏi, đọc gợi ý, rồi <b>tự ghi âm câu trả lời của mình trước</b>, nói 1–2 phút — đừng đọc theo câu mẫu. Cố gắng dùng: 随着……的普及 · ……的优势在于 · 以……换…… · 换一个角度看 · 难怪 · 长此以往 · 难以为继 · 赔本赚吆喝 · 天下没有免费的午餐.",
 "questions": [
  {
   "q_zh": "你们国家网购包邮吗？",
   "q_vn": "Ở nước em, mua hàng online có được miễn phí vận chuyển không?",
   "hint": "Nói chung chung, có chừng mực: nhiều sàn hay có mã miễn phí ship → điều kiện kèm theo (đơn tối thiểu, gói hội viên) → ai thật sự trả phí ship → ý kiến của em",
   "sample": "据我所知，在越南，很多电商平台经常推出免运费的活动，不过一般都有条件，比如订单要满一定的金额，或者要先成为会员。说是包邮，其实运费不会凭空消失：有的算进了商品价格里，有的由商家承担，有的由平台补贴。随着网购的普及，平台之间的竞争越来越激烈，包邮差不多成了标配。可换一个角度看，这也是一种赔本赚吆喝的营销手段。",
   "sample_vn": "Theo tôi biết, ở Việt Nam nhiều sàn thương mại điện tử thường có chương trình miễn phí vận chuyển, nhưng thường kèm điều kiện, chẳng hạn đơn phải đủ một số tiền nhất định, hoặc phải là hội viên trước. Nói là bao ship, nhưng phí vận chuyển không tự dưng biến mất: có khi được tính vào giá hàng, có khi người bán chịu, có khi sàn trợ giá. Cùng với sự phổ biến của mua sắm online, cạnh tranh giữa các sàn ngày càng gay gắt, bao ship gần như thành trang bị tiêu chuẩn. Nhưng nhìn từ góc khác, đó cũng là một chiêu tiếp thị bán lỗ lấy tiếng.",
   "note": "Câu hỏi về Việt Nam — nói chung, dùng 据我所知 / 一般 để giữ chừng mực; không đưa số liệu hay tên công ty mà em không chắc."
  },
  {
   "q_zh": "你有过被收取高额服务费的经历吗？",
   "q_vn": "Em đã bao giờ bị thu một khoản phí dịch vụ cao chưa?",
   "hint": "Kể một trải nghiệm (thật hoặc của người quen): ở đâu → phí gì, bao nhiêu → cảm xúc → em đã làm gì / rút ra gì",
   "sample": "有一次我在机场附近的餐厅吃饭，结账的时候才发现账单上多了一笔不低的服务费，菜单上的字特别小，我根本没注意到。当时我挺生气的，可仔细一看，规定确实写在上面，也只好认了。难怪朋友常说，在机场、景区消费要格外小心。从那以后，我点菜之前一定先看清楚有没有服务费、怎么收。",
   "sample_vn": "Có lần tôi ăn ở một nhà hàng gần sân bay, lúc thanh toán mới phát hiện hoá đơn có thêm một khoản phí dịch vụ không nhỏ; chữ trên thực đơn rất bé, tôi hoàn toàn không để ý. Lúc ấy tôi khá bực, nhưng nhìn kỹ thì quy định đúng là có ghi, nên đành chấp nhận. Thảo nào bạn bè hay nói tiêu tiền ở sân bay, khu du lịch phải hết sức cẩn thận. Từ đó về sau, trước khi gọi món tôi luôn xem rõ có phí dịch vụ không, thu thế nào.",
   "note": "Câu kể chuyện: dùng 有一次 — 当时 — 从那以后 (từ nối thời gian của 从句段到篇章) và 难怪."
  },
  {
   "q_zh": "你怎么看免费包邮？",
   "q_vn": "Em nhìn nhận thế nào về việc miễn phí vận chuyển?",
   "hint": "Nêu quan điểm → ưu điểm với người mua → mặt trái (phí ẩn trong giá, người bán / shipper chịu thiệt, mua thừa) → kết luận bằng nhan đề bài",
   "sample": "我觉得免费包邮对消费者来说确实很有吸引力，它的优势在于让人下单的时候没有心理负担。可是天下没有永远免费的午餐，运费总得有人出：要么算进了商品价格里，要么压低了快递员的收入。有些人为了凑够包邮的金额，还会买一堆用不着的东西，反而花了更多的钱。所以，包邮可以享受，但别被它牵着鼻子走。",
   "sample_vn": "Tôi thấy miễn phí vận chuyển với người tiêu dùng quả là rất hấp dẫn, ưu thế của nó là khiến người ta đặt hàng không chút áp lực tâm lý. Nhưng trên đời không có bữa trưa nào miễn phí mãi mãi, phí ship thế nào cũng phải có người trả: hoặc đã cộng vào giá hàng, hoặc ép thấp thu nhập của shipper. Có người để gom đủ tiền được miễn ship còn mua cả đống thứ không dùng đến, rốt cuộc lại tiêu nhiều hơn. Vì thế, bao ship thì cứ hưởng, nhưng đừng để nó dắt mũi.",
   "note": "Câu nghị luận ngắn: quan điểm → 的优势在于 → 可是 + nhan đề bài → hệ quả → kết luận."
  },
  {
   "q_zh": "讨论二：很多人认为“谁抓住了女性，就抓住了消费”，可如今男性在形象管理、审美、奢侈品、收藏等方面的消费也越来越多。你觉得为什么会出现男性消费能力增强的现象？",
   "q_vn": "Thảo luận 2: Nhiều người cho rằng “ai nắm được phụ nữ thì nắm được tiêu dùng”, nhưng nay nam giới cũng chi tiêu ngày càng nhiều cho chăm sóc hình ảnh, thẩm mỹ, hàng xa xỉ, sưu tầm… Theo em vì sao sức tiêu dùng của nam giới tăng lên?",
   "hint": "Nêu 2–3 nguyên nhân: quan niệm thay đổi (đàn ông chăm chút bản thân không còn bị chê) → mạng xã hội, áp lực hình ảnh trong công việc → mua sắm online tiện, sản phẩm dành cho nam nhiều hơn → kết luận + giữ chừng mực (không vơ đũa cả nắm)",
   "sample": "我觉得原因主要有三个。第一，观念变了。以前人们觉得男人打扮自己是不务正业，现在大家普遍认为注重形象是对别人的尊重。第二，随着社交媒体的普及，人人都在“晒”生活，男性也越来越在意自己在别人眼中的样子，工作中形象好也是一种优势。第三，商家看到了这块市场，推出了大量专门为男性设计的产品，网购又让买东西变得非常方便。当然，这并不是说所有男性都爱消费，只能说，“他经济”这块金矿确实越来越值得重视了。",
   "sample_vn": "Tôi thấy nguyên nhân chủ yếu có ba. Thứ nhất, quan niệm đã đổi. Trước kia người ta cho rằng đàn ông chưng diện là không lo việc chính, nay mọi người phổ biến cho rằng chú trọng hình ảnh là tôn trọng người khác. Thứ hai, cùng với sự phổ biến của mạng xã hội, ai cũng “khoe” cuộc sống, nam giới cũng ngày càng để ý mình trông thế nào trong mắt người khác; trong công việc, hình ảnh tốt cũng là một ưu thế. Thứ ba, người bán đã thấy mảng thị trường này, tung ra rất nhiều sản phẩm thiết kế riêng cho nam, mua sắm online lại khiến việc mua bán cực kỳ tiện. Đương nhiên, không phải nói mọi đàn ông đều thích tiêu tiền, chỉ có thể nói “mỏ vàng” của “kinh tế chàng” quả thật ngày càng đáng coi trọng.",
   "note": "Câu thảo luận nguyên nhân — 第一……第二……第三……; câu cuối 当然，这并不是说…… để lời nói khách quan, không vơ đũa cả nắm."
  },
  {
   "q_zh": "对簿公堂 · 案例二：小林在闲鱼上买到了高仿的二手降噪耳机，卖家拒绝退货。他向“小法庭”提交了保修卡和发票的图片，可很多小法官没认真看证据就匆匆投了票。你觉得小法官如何才能在二手交易纠纷中做到公平公正？",
   "q_vn": "Án lệ 2: Tiểu Lâm mua phải tai nghe chống ồn cũ là hàng nhái trên Xianyu, người bán không chịu trả hàng. Cậu nộp ảnh phiếu bảo hành và hoá đơn lên “toà án nhỏ”, nhưng nhiều “thẩm phán nhỏ” bỏ phiếu vội vàng mà không xem kỹ chứng cứ. Theo em, “thẩm phán nhỏ” làm thế nào mới công bằng, khách quan trong tranh chấp mua bán đồ cũ?",
   "hint": "Bối cảnh: hệ thống chọn ngẫu nhiên 17 người dùng làm “thẩm phán nhỏ”, bên nào được 9 phiếu trước thì thắng, thường chưa tới 24 giờ. Gợi ý: nói từ hai phía — bản thân người bỏ phiếu (xem hết chứng cứ, không vội) và cơ chế nền tảng (thời gian xem tối thiểu, điều kiện chọn người, có người hiểu chuyên môn)",
   "sample": "我觉得要做到公平公正，可以从两个方面入手。从小法官自己来说，既然接受了这份“工作”，就应该把双方的证据逐一看完，再作判断，而不是看个标题就匆匆投票。从平台来说，可以规定每个案件必须看完全部证据才能投票，还可以优先挑选懂这类商品的用户来当小法官。小法庭的优势在于快，可快不能以牺牲公平为代价；如果长此以往，大家对它的信任就会越来越少。",
   "sample_vn": "Tôi thấy để công bằng, khách quan có thể bắt tay từ hai phía. Về phía “thẩm phán nhỏ”, đã nhận “công việc” này thì nên xem lần lượt hết chứng cứ của hai bên rồi mới phán đoán, chứ không phải xem cái tiêu đề rồi vội vàng bỏ phiếu. Về phía nền tảng, có thể quy định mỗi vụ phải xem hết chứng cứ mới được bỏ phiếu, còn có thể ưu tiên chọn người dùng am hiểu loại hàng đó làm “thẩm phán nhỏ”. Ưu thế của “toà án nhỏ” là nhanh, nhưng nhanh không thể lấy sự công bằng làm cái giá phải trả; nếu cứ đà này, lòng tin của mọi người với nó sẽ ngày càng ít.",
   "note": "Câu xử lý tình huống: 从……来说 chia hai phía; dùng 逐一 (từ 49), ……的优势在于, 长此以往."
  },
  {
   "q_zh": "辩论（二）：有人说“仓廪实而知礼节”，物质脱贫不可或缺；也有人引用老子的话“授人以鱼不如授人以渔”，认为扶智更重要。扶贫与扶智哪个更重要？",
   "q_vn": "Tranh luận (2): Có người nói “kho lúa đầy thì mới biết lễ tiết”, thoát nghèo về vật chất là không thể thiếu; cũng có người dẫn lời Lão Tử “cho cá không bằng dạy câu cá”, cho rằng nâng trí tuệ quan trọng hơn. Giảm nghèo (vật chất) và nâng trí, cái nào quan trọng hơn?",
   "hint": "Chọn phe rõ ràng → 2 lý lẽ → thừa nhận lý của phe kia (换一个角度看) → khẳng định lại. Có thể dùng 长此以往，难以为继 / 以……换……",
   "sample": "我方认为扶智更重要。第一，物质帮助只能解一时的燃眉之急，如果只发钱、发东西，长此以往，不但难以为继，还容易让人产生依赖。第二，知识和技能是别人拿不走的，一个人学会了一门手艺，就能以自己的劳动换来稳定的收入，甚至带动一家人、一个村子脱贫。当然，换一个角度看，对方说的“仓廪实而知礼节”也有道理，连饭都吃不饱，确实谈不上学习。但物质帮助应该是起点，而不是终点。所以我方坚持：授人以鱼，不如授人以渔。",
   "sample_vn": "Phe chúng tôi cho rằng nâng trí quan trọng hơn. Thứ nhất, hỗ trợ vật chất chỉ giải quyết cái cấp bách nhất thời; nếu chỉ phát tiền, phát đồ, cứ đà này không những khó duy trì mà còn dễ khiến người ta ỷ lại. Thứ hai, tri thức và kỹ năng là thứ người khác không lấy đi được; một người học được một nghề thì có thể lấy sức lao động của mình đổi lấy thu nhập ổn định, thậm chí kéo cả nhà, cả làng thoát nghèo. Đương nhiên, nhìn từ góc khác, câu “kho lúa đầy thì mới biết lễ tiết” mà phe bạn nêu cũng có lý: đến cơm còn không đủ no thì quả thật chẳng nói gì đến học hành. Nhưng hỗ trợ vật chất nên là điểm khởi đầu chứ không phải điểm kết thúc. Vì vậy phe chúng tôi giữ quan điểm: cho cá không bằng dạy câu cá.",
   "note": "Câu tranh luận: 我方认为 → 第一/第二 → 当然，换一个角度看 (nhượng bộ) → 但…… → 所以我方坚持. Phe ngược lại cũng được, miễn lập luận chặt."
  }
 ]
};

var listenExamData = {
 "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Sách 顶石 không có file nghe nên máy đọc thay: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 20 (免费与收费、烧钱营销、会员付费)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "这个快递柜以前不是免费的吗？怎么现在要交钱了？"
    },
    {
     "sp": "男",
     "zh": "十二个小时之内还是免费的，超时了才收费，每小时五毛，最多也就三块钱。"
    }
   ],
   "q": "关于快递柜，可以知道什么？",
   "qvn": "Về tủ nhận hàng, có thể biết điều gì?",
   "opts": [
    "现在完全不能免费使用了",
    "超时以后才开始收费",
    "每小时收费三块钱",
    "只有会员才能使用"
   ],
   "ans": 1,
   "why": "Trong 12 tiếng vẫn miễn phí, quá giờ mới thu (超时了才收费), 5 hào/giờ, tối đa 3 tệ — đúng sự kiện “năm hào” trong bài.",
   "words": [
    "超时",
    "封顶"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "你怎么又开了一个视频网站的会员？"
    },
    {
     "sp": "女",
     "zh": "没办法，现在好看的剧都要会员才能看，广告还特别长。说到底，免费的东西越来越少了。"
    }
   ],
   "q": "女的为什么开会员？",
   "qvn": "Vì sao người phụ nữ mua gói hội viên?",
   "opts": [
    "会员费比以前便宜了",
    "她想支持网站发展",
    "好看的剧只有会员能看",
    "朋友送了她一张会员卡"
   ],
   "ans": 2,
   "why": "Phim hay phải là hội viên mới xem được, quảng cáo lại dài. 说到底 (ôn 顶石 Bài 6) dẫn tới ý chính: đồ miễn phí ngày càng ít.",
   "words": [
    "会员",
    "说到底"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "这家新开的咖啡店一杯咖啡才卖五块钱，他们能赚钱吗？"
    },
    {
     "sp": "男",
     "zh": "肯定不赚钱，就是赔本赚吆喝，先把顾客吸引过来，等大家习惯了，价格自然就涨上去了。"
    }
   ],
   "q": "男的认为咖啡店为什么卖得这么便宜？",
   "qvn": "Người đàn ông cho rằng vì sao quán cà phê bán rẻ như vậy?",
   "opts": [
    "咖啡的成本本来就很低",
    "老板不在乎赚不赚钱",
    "政府给了咖啡店补贴",
    "想先吸引顾客，以后再涨价"
   ],
   "ans": 3,
   "why": "赔本赚吆喝: chịu lỗ để kéo khách trước, đợi quen rồi tăng giá.",
   "words": [
    "赔本赚吆喝",
    "吸引"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "听说那家共享单车公司倒闭了，押金都退不回来了。"
    },
    {
     "sp": "女",
     "zh": "我早就觉得不对劲儿了，一直靠烧钱抢市场，从来没见它赚过钱，长此以往，怎么可能撑得下去？"
    }
   ],
   "q": "女的是什么看法？",
   "qvn": "Người phụ nữ có quan điểm gì?",
   "opts": [
    "只靠烧钱的公司难以为继",
    "共享单车不应该收押金",
    "这家公司倒闭是运气不好",
    "她还想继续骑这家的单车"
   ],
   "ans": 0,
   "why": "Chỉ đốt tiền giành thị trường, chưa từng có lãi, 长此以往，怎么可能撑得下去 = khó mà trụ nổi (难以为继).",
   "words": [
    "烧钱",
    "长此以往",
    "撑"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "网上那么多免费的课程，你为什么还要花钱报班？"
    },
    {
     "sp": "男",
     "zh": "免费的课东一块西一块，不成系统；付费课的优势在于有老师答疑，还有人督促你按时完成作业。"
    }
   ],
   "q": "男的认为付费课程有什么优势？",
   "qvn": "Người đàn ông cho rằng khoá học trả phí có ưu thế gì?",
   "opts": [
    "内容比免费课多得多",
    "有老师答疑和督促",
    "价格比线下班便宜",
    "可以拿到正式文凭"
   ],
   "ans": 1,
   "why": "付费课的优势在于有老师答疑，还有人督促 — đúng khung ……的优势在于.",
   "words": [
    "优势在于",
    "答疑",
    "督促"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "你看这篇文章，说进入收费时代是互联网经济走向成熟的标志。"
    },
    {
     "sp": "女",
     "zh": "我同意。免费的时候大家都觉得理所当然，可企业总要遵循商业规律。合理收费，服务才能做得更好。"
    }
   ],
   "q": "女的对互联网收费是什么态度？",
   "qvn": "Người phụ nữ có thái độ gì với việc Internet thu phí?",
   "opts": [
    "认为收费是时代的退步",
    "认为企业应该永远免费",
    "认为合理收费是正常的",
    "认为用户不应该付任何费用"
   ],
   "ans": 2,
   "why": "Cô ấy đồng ý: doanh nghiệp phải tuân theo quy luật kinh doanh (遵循商业规律), thu phí hợp lý thì dịch vụ mới tốt. 理所当然 — ôn 顶石 Bài 14.",
   "words": [
    "遵循",
    "理所当然",
    "成熟"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói.",
 "items": [
  {
   "scene": "Bạn em than phiền tủ nhận hàng ở khu nhà bắt đầu thu phí quá giờ.",
   "a": {
    "sp": "Bạn",
    "zh": "真是的，取个快递还要交钱，以前明明是免费的！",
    "vn": "Thật là, lấy hàng mà cũng phải nộp tiền, trước rõ ràng là miễn phí!"
   },
   "need": [
    "Dùng 换一个角度看",
    "Nêu được một lý do thu phí là hợp lý"
   ],
   "sample": "超时才收费，其实也不算贵。换一个角度看，有人把快递放好几天都不取，别人就没法用了，收点钱反而能让柜子周转得更快。",
   "samplePy": "Chāoshí cái shōufèi, qíshí yě bú suàn guì. Huàn yí ge jiǎodù kàn, yǒurén bǎ kuàidì fàng hǎo jǐ tiān dōu bù qǔ, biérén jiù méifǎ yòng le, shōu diǎn qián fǎn'ér néng ràng guìzi zhōuzhuǎn de gèng kuài.",
   "sampleVn": "Quá giờ mới thu, thật ra cũng không đắt. Nhìn từ góc khác, có người để hàng mấy ngày không lấy, người khác chẳng dùng được tủ; thu chút tiền lại khiến tủ quay vòng nhanh hơn.",
   "tip": "换一个角度看 dùng để lật sang mặt khác của vấn đề, đứng đầu vế, sau là lý do cụ thể."
  },
  {
   "scene": "Em trai em định mua gói hội viên ứng dụng học tiếng Anh, em được hỏi ý kiến.",
   "a": {
    "sp": "Em trai",
    "zh": "姐，这个学英语的软件免费版也挺好用的，你说我还要不要买会员？",
    "vn": "Chị ơi, ứng dụng học tiếng Anh này bản miễn phí cũng dùng tốt, chị bảo em có nên mua hội viên không?"
   },
   "need": [
    "Dùng ……的优势在于",
    "Đưa ra lời khuyên rõ ràng"
   ],
   "sample": "先把免费版用一个月再说。会员的优势在于没有广告、内容更全，可要是你根本坚持不下来，买了也是白白浪费钱。",
   "samplePy": "Xiān bǎ miǎnfèibǎn yòng yí ge yuè zàishuō. Huìyuán de yōushì zàiyú méiyǒu guǎnggào, nèiróng gèng quán, kě yàoshi nǐ gēnběn jiānchí bu xiàlái, mǎi le yě shì báibái làngfèi qián.",
   "sampleVn": "Cứ dùng bản miễn phí một tháng đã. Ưu thế của hội viên là không có quảng cáo, nội dung đầy đủ hơn, nhưng nếu em chẳng kiên trì nổi thì mua cũng chỉ phí tiền thôi.",
   "tip": "……的优势在于 nêu điểm mạnh, rồi 可要是…… nêu điều kiện — lời khuyên có cân nhắc. Ôn 白白 (顶石 Bài 6)."
  },
  {
   "scene": "Đồng nghiệp ngạc nhiên vì một ứng dụng giao đồ ăn bỗng tăng phí giao hàng.",
   "a": {
    "sp": "Đồng nghiệp",
    "zh": "这个外卖软件以前天天发红包，现在配送费怎么涨了这么多？",
    "vn": "Ứng dụng giao đồ ăn này trước ngày nào cũng phát mã giảm giá, giờ sao phí giao tăng nhiều thế?"
   },
   "need": [
    "Dùng 难怪 hoặc 原来……难怪……",
    "Nhắc đến chuyện đốt tiền / trợ giá"
   ],
   "sample": "听说他们前几年一直在烧钱抢用户，现在投资人要看利润了，难怪红包少了，配送费也涨了。",
   "samplePy": "Tīngshuō tāmen qián jǐ nián yìzhí zài shāo qián qiǎng yònghù, xiànzài tóuzīrén yào kàn lìrùn le, nánguài hóngbāo shǎo le, pèisòngfèi yě zhǎng le.",
   "sampleVn": "Nghe nói mấy năm trước họ cứ đốt tiền giành người dùng, giờ nhà đầu tư đòi xem lợi nhuận, thảo nào mã giảm giá ít đi, phí giao cũng tăng.",
   "tip": "Nguyên nhân trước + 难怪 + kết quả (điều khiến người kia thắc mắc)."
  },
  {
   "scene": "Em là trưởng nhóm, một thành viên muốn tiếp tục mời khách dùng thử sản phẩm miễn phí thêm nửa năm.",
   "a": {
    "sp": "Thành viên",
    "zh": "我觉得再免费送半年，用户肯定会更多，到时候再收费也不迟。",
    "vn": "Tôi thấy tặng miễn phí thêm nửa năm, người dùng chắc chắn sẽ nhiều hơn, lúc đó thu phí cũng chưa muộn."
   },
   "need": [
    "Dùng 长此以往 và 难以为继",
    "Lời từ chối lịch sự, có đề xuất khác"
   ],
   "sample": "你的想法我理解，可我们已经亏了一年了，长此以往，公司肯定难以为继。不如先推出一个低价的基础版，看看用户愿不愿意买单。",
   "samplePy": "Nǐ de xiǎngfǎ wǒ lǐjiě, kě wǒmen yǐjīng kuī le yì nián le, chángcǐ-yǐwǎng, gōngsī kěndìng nányǐwéijì. Bùrú xiān tuīchū yí ge dījià de jīchǔbǎn, kànkan yònghù yuàn bu yuànyì mǎidān.",
   "sampleVn": "Tôi hiểu ý cậu, nhưng chúng ta đã lỗ một năm rồi; cứ đà này công ty chắc chắn khó trụ nổi. Chi bằng tung ra một bản cơ bản giá thấp trước, xem người dùng có chịu trả tiền không.",
   "tip": "Thừa nhận ý kiến (我理解) → 长此以往，难以为继 → đề xuất 不如…… để lời từ chối mềm mà rõ."
  },
  {
   "scene": "Một người bạn kể hồi trước đầu tư theo phong trào kiếm được tiền nên giờ định vay tiền đầu tư tiếp.",
   "a": {
    "sp": "Bạn",
    "zh": "上次我随便买的那只股票涨了一倍，这次我打算借点钱多投一些！",
    "vn": "Lần trước tớ mua bừa cổ phiếu ấy mà tăng gấp đôi, lần này tớ định vay thêm ít tiền đầu tư nhiều hơn!"
   },
   "need": [
    "Dùng 瞎猫撞到死耗子 hoặc 侥幸",
    "Khuyên bạn thận trọng"
   ],
   "sample": "上次说不定只是瞎猫撞到死耗子，你可别抱着侥幸心理借钱投资，万一亏了，连本带利都得自己还。",
   "samplePy": "Shàng cì shuōbudìng zhǐshì xiā māo zhuàngdào sǐ hàozi, nǐ kě bié bàozhe jiǎoxìng xīnlǐ jièqián tóuzī, wànyī kuī le, liánběn-dàilì dōu děi zìjǐ huán.",
   "sampleVn": "Lần trước có khi chỉ là mèo mù vớ cá rán thôi; cậu đừng ôm tâm lý cầu may mà vay tiền đầu tư, lỡ lỗ thì cả gốc lẫn lãi đều phải tự trả.",
   "tip": "瞎猫撞到死耗子 chỉ thành công nhờ may; 侥幸心理 = tâm lý cầu may (từ 51). Giọng bạn bè: 可别……, 万一……."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài khoá là bài bình luận kinh tế nên trộn văn ngôn, văn viết (矣, 休, 颇为, 若干, 已然, 着实, 无需) với khẩu ngữ, tiếng lóng (白吃白喝, 不差钱, 烧钱, 赔本赚吆喝, 瞎猫撞到死耗子). Học cách chọn từ theo hoàn cảnh như vậy mới viết và nói tự nhiên.",
 "items": [
  {
   "scene": "Em viết bài bình luận kinh tế cho tạp chí của trường.",
   "a": "互联网企业长期依靠资本补贴维持免费模式，长此以往，难以为继。",
   "b": "那些网站老是烧钱请客，迟早得完蛋。",
   "better": "a",
   "why": "Văn viết bình luận cần câu trang trọng (依靠, 维持, 长此以往, 难以为继). Câu b khẩu ngữ (老是, 完蛋) hợp lúc nói chuyện phiếm."
  },
  {
   "scene": "Ngồi quán cà phê, em kể với bạn thân về một người quen làm ăn gặp may.",
   "a": "他那次赚钱，纯属侥幸，不具有可复制性。",
   "b": "他那次赚钱，完全是瞎猫撞到死耗子。",
   "better": "b",
   "why": "Nói chuyện với bạn thân dùng quán ngữ sinh động (瞎猫撞到死耗子) thì tự nhiên; câu a (纯属侥幸, 不具有可复制性) như báo cáo phân tích."
  },
  {
   "scene": "Câu kết bài xã luận trên báo, kêu gọi chấm dứt lối kinh doanh lừa người tiêu dùng.",
   "a": "这种欺骗消费者的做法，可以休矣！",
   "b": "这种骗人的做法，别再搞了行不行？",
   "better": "a",
   "why": "Kết xã luận dùng 可以休矣 (văn ngôn, dứt khoát, đúng giọng bài khoá). Câu b là lời than kiểu nói chuyện, mất trang trọng."
  },
  {
   "scene": "Em giải thích với bà vì sao ứng dụng xem phim giờ bắt trả tiền.",
   "a": "奶奶，以前那是老板自己掏钱请大家看，现在老板不想白请了，就得咱们自己买单啦。",
   "b": "奶奶，此前的免费模式系资本驱动所致，现已进入收费时代。",
   "better": "a",
   "why": "Với người lớn tuổi trong nhà, giải thích bằng hình ảnh gần gũi (老板请客, 买单) dễ hiểu hơn. Câu b dùng văn viết (系……所致, 资本驱动) — đúng nhưng xa cách, khó hiểu."
  },
  {
   "scene": "Em phát biểu trong hội thảo của khoa về kinh tế số.",
   "a": "进入收费时代，可以说是互联网经济迈向成熟的标志。",
   "b": "收费了也挺好的，说明互联网长大了嘛。",
   "better": "a",
   "why": "Hội thảo cần câu chặt chẽ, có thuật ngữ (迈向成熟的标志). Câu b khẩu ngữ (挺好的, 嘛) chỉ hợp khi trò chuyện."
  },
  {
   "scene": "Nhắn tin nhóm bạn: cửa hàng mới khai trương bán giá cực rẻ, rủ nhau đi.",
   "a": "新店开业期间实行低价促销策略，以扩大品牌知名度。",
   "b": "新店开业搞活动，赔本赚吆喝呢，快去抢！",
   "better": "b",
   "why": "Tin nhắn rủ bạn cần ngắn, sinh động: 赔本赚吆喝, 快去抢. Câu a là giọng thông cáo của doanh nghiệp."
  }
 ]
};

var retellData = {
 "intro": "Kể lại nội dung bài khoá bằng lời của em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý, bấm ghi âm rồi nói liền một mạch khoảng 2–3 phút, dùng các từ gợi ý.",
 "outline": [
  {
   "step": "“五毛钱”事件是怎么回事？作者认为它有什么意义？",
   "cue": "丰巢收取超时费 · 十二小时免费时段 · 每小时0.5元 · 封顶3元 · 热议 · 企业妥协、放宽时限告终 · 浓墨重彩地记录 · 免费时代的终结",
   "words": [
    "时段",
    "封顶",
    "妥协",
    "放宽",
    "告终",
    "若干"
   ]
  },
  {
   "step": "互联网早期为什么是免费的？",
   "cue": "兴起 · 默认模式 · 理想主义时期 · 边缘小众群体 · 自娱自乐 · 年龄偏低 · 公开共享 · 乌托邦 · 意识形态 · 热心玩家 · 排斥商业化",
   "words": [
    "兴起",
    "默认",
    "颇",
    "小众",
    "浓厚",
    "乌托邦",
    "意识形态",
    "排斥"
   ]
  },
  {
   "step": "后来“免费”的驱动力有什么变化？",
   "cue": "随着……的普及 · 趋近现实社会 · 驱动力不同 · 互联网营销取代乌托邦理想 · 广告收入成为标配 · 优势在于无需深度涉足 · 第三方买单",
   "words": [
    "趋近",
    "驱动",
    "取代",
    "标配",
    "涉足"
   ]
  },
  {
   "step": "为什么说“互联网营销”很奇妙？",
   "cue": "微薄的广告收益 · 大规模亏损却欣欣向荣 · 以金钱换时间，以时间换规模 · 烧钱获客 · 资本请客 · 反常 · 赔本赚吆喝 · 《卖布头》",
   "words": [
    "微薄",
    "亏损",
    "烧钱",
    "反常"
   ]
  },
  {
   "step": "互联网的钱是从哪里来的？带来了什么后果？",
   "cue": "时代的幸运儿 · 超发货币的饕餮盛宴 · 热钱流入 · 难怪 · 仅次于房地产 · 造就 · 换一个角度看 · 掩盖副作用 · 瞎猫撞到死耗子 · 沉淀 · 泡沫 · 长此以往，难以为继",
   "words": [
    "幸运儿",
    "热钱",
    "流入",
    "次于",
    "受益",
    "造就",
    "副作用",
    "超发",
    "沉淀",
    "泡沫"
   ]
  },
  {
   "step": "作者的结论是什么？",
   "cue": "遵循商业逻辑 · 天下没有永远免费的午餐 · 新冠 · 资本的冬季 · 毫无悬念 · 注定 · 迈向成熟 · 年少轻狂 · 违背常理的狂欢 · 风险管控 · 不值得留恋 · 可以休矣 · 逐一引爆 · 没有侥幸，只有瑞幸",
   "words": [
    "遵循",
    "悬念",
    "注定",
    "迈",
    "轻狂",
    "违背",
    "常理",
    "狂欢",
    "管控",
    "留恋",
    "休",
    "矣",
    "逐一",
    "雷",
    "引爆",
    "侥幸"
   ]
  }
 ],
 "checklist": [
  "Kể đủ 6 phần theo đúng thứ tự bài khoá chưa (sự kiện năm hào → thời kỳ lý tưởng → quảng cáo thay lý tưởng → đốt tiền → tiền nóng và bong bóng → kết luận)?",
  "Phần 1 có nói đúng quy định thu phí (12 tiếng miễn phí, 5 hào/giờ, tối đa 3 tệ) và kết cục (doanh nghiệp nhượng bộ, nới thời hạn) không?",
  "Phần 3–4 có dùng 随着……的普及, ……的优势在于, 以……换……, 赔本赚吆喝 không?",
  "Phần 5 có dùng 难怪, 换一个角度看, 长此以往，难以为继 và giải thích được vì sao Internet “đốt” được nhiều tiền như vậy không?",
  "Câu kết có nêu ý “tiến vào thời đại thu phí là dấu hiệu trưởng thành”, câu 免费午餐可以休矣 và lối chơi chữ 侥幸 / 瑞幸 — và em kể bằng LỜI MÌNH chứ không đọc thuộc?"
 ]
};

var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "选择最合适的词语填空（趁热打铁 一）",
  "vn": "Chọn từ thích hợp nhất điền vào chỗ trống. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "tu": [
   "毫无悬念",
   "欣欣向荣",
   "自娱自乐",
   "难以为继",
   "饕餮盛宴",
   "浓墨重彩",
   "瞎猫撞到死耗子",
   "愤世嫉俗"
  ],
  "cau": [
   {
    "s": "愤青指的是＿＿的青年。",
    "dap": [
     "愤世嫉俗"
    ],
    "giai": "愤青 là cách gọi tắt của 愤世嫉俗的青年 (thanh niên phẫn đời) — thành ngữ 3."
   },
   {
    "s": "即使生活＿＿，我们也不能轻言放弃。",
    "dap": [
     "难以为继"
    ],
    "giai": "Cuộc sống khó mà duy trì nhưng không được dễ dàng bỏ cuộc: 难以为继 (thành ngữ 8). Khung 即使……也…… nhượng bộ."
   },
   {
    "s": "牧羊人花了35年的时间在荒漠上种树，付出终有回报，这片荒漠变成了一片＿＿的森林。",
    "dap": [
     "欣欣向荣"
    ],
    "giai": "Nghĩa đen: cây cối tươi tốt — 一片欣欣向荣的森林 (thành ngữ 4)."
   },
   {
    "s": "作为一号种子选手，他＿＿地进入了最后的决赛。",
    "dap": [
     "毫无悬念"
    ],
    "giai": "Hạt giống số 1 vào chung kết là điều chẳng có gì phải đoán: 毫无悬念地 + V (từ 37 悬念)."
   },
   {
    "s": "他是一个不太合群的人，喜欢＿＿。",
    "dap": [
     "自娱自乐"
    ],
    "giai": "Người không hợp đám đông → thích tự chơi tự vui: 自娱自乐 (thành ngữ 2)."
   },
   {
    "s": "对足球迷来说，世界杯完全就是一场＿＿。",
    "dap": [
     "饕餮盛宴"
    ],
    "giai": "一场 + 饕餮盛宴: bữa đại tiệc cho người hâm mộ (thành ngữ 5)."
   },
   {
    "s": "诸葛亮借东风大败曹操，这在三国故事里面留下了＿＿的一笔。",
    "dap": [
     "浓墨重彩"
    ],
    "giai": "留下了浓墨重彩的一笔 — khung cố định (thành ngữ 1)."
   },
   {
    "s": "不要总是觉得别人的成功只是＿＿，没有付出，哪来的成功？",
    "dap": [
     "瞎猫撞到死耗子"
    ],
    "giai": "Coi thành công của người khác chỉ là ăn may → 瞎猫撞到死耗子 (quán ngữ 6); vế sau phản bác bằng câu hỏi tu từ."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "单项选择（趁热打铁 二）",
  "vn": "Chọn một đáp án đúng. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "cau": [
   {
    "s": "大明星的签售会现场人山人海，需要大量的保安（　）现场秩序。",
    "opts": [
     "维持",
     "维护",
     "维系",
     "维稳"
    ],
    "ans": 0,
    "giai": "Giữ trật tự tại chỗ cho khỏi rối → 维持现场秩序 là kết hợp quen thuộc nhất (sách chọn A). 维护 nghiêng về bảo vệ quyền lợi, hình ảnh, an ninh nói chung (维护社会秩序 rất hay gặp; trên báo đôi khi cũng thấy 维护现场秩序, nhưng giữ cho hiện trường khỏi lộn xộn thì 维持 là lựa chọn tự nhiên nhất); 维系 = gắn kết (维系感情); 维稳 = giữ ổn định (xã hội), không mang tân ngữ. Xem bài phân biệt 维持 — 维护."
   },
   {
    "s": "很多事情都是有（　）的，错过了对的时间，结果就不一样了。",
    "opts": [
     "时间",
     "时段",
     "时限",
     "时速"
    ],
    "ans": 2,
    "giai": "Có thời hạn, quá hạn là khác → 时限 (từ 5). 时段 = khung giờ; 时速 = tốc độ giờ; 时间 quá chung, câu 有时间的 không nói lên ý “hạn”."
   },
   {
    "s": "面对命运不（　），面对困难不退缩，这样才能做自己的英雄。",
    "opts": [
     "忍受",
     "退步",
     "协商",
     "妥协"
    ],
    "ans": 3,
    "giai": "Không chịu khuất phục số phận → 不妥协 (từ 3). 忍受 = chịu đựng (không phù hợp với 不…… ở đây theo ý “anh hùng”); 退步 = thụt lùi (thành tích); 协商 = bàn bạc."
   },
   {
    "s": "最近在一部分年轻人中，（　）一股汉服热。",
    "opts": [
     "兴起",
     "崛起",
     "激起",
     "引起"
    ],
    "ans": 0,
    "giai": "兴起 + 一股……热 = dấy lên một làn sóng (từ 8). 崛起 = vươn lên (quốc gia, thế lực); 激起 / 引起 cần chủ ngữ là nguyên nhân (这件事引起了……), không đi với 在……中 như câu này."
   },
   {
    "s": "继父虽然对我非常好，但他终究无法（　）父亲在我心中的位置。",
    "opts": [
     "取代",
     "代表",
     "替换",
     "交换"
    ],
    "ans": 0,
    "giai": "取代……的位置 = thay thế hẳn vị trí (từ 18). 替换 thiên về thay đồ vật, người cụ thể (替换零件); 代表 = đại diện; 交换 = trao đổi. Ôn 终究 (顶石 Bài 8)."
   },
   {
    "s": "互联网时代（　）了一批年轻的CEO。",
    "opts": [
     "造就",
     "造成",
     "成就",
     "制造"
    ],
    "ans": 0,
    "giai": "Tân ngữ là người, kết quả tích cực → 造就 (từ 31). 造成 đi với hậu quả xấu; 成就 thường làm danh từ hoặc 成就+事业; 制造 dùng cho sản phẩm. Xem bài phân biệt 造就 — 造成."
   }
  ]
 },
 {
  "kieu": "gx",
  "de": "用所给的词语和句型回答问题（趁热打铁 三）",
  "vn": "Dùng từ ngữ và mẫu câu cho sẵn trả lời câu hỏi (dựa vào nội dung bài khoá). Sách không in đáp án — dưới đây là câu trả lời mẫu, em diễn đạt khác vẫn được nếu dùng đúng cấu trúc và đúng nội dung.",
  "cau": [
   {
    "s": "互联网对现代社会的影响？",
    "tu": "随着……的普及",
    "dap": "随着互联网应用的普及，大众化的互联网生态越来越趋近现实社会，人们购物、娱乐、学习的方式都发生了很大的变化；互联网也从早期自娱自乐的“理想主义时期”，走向了全面商业化。",
    "giai": "Đoạn 3 bài khoá: 随着互联网应用的普及 + thay đổi (趋近现实社会); bổ sung ý thay đổi trong đời sống và sự chuyển từ lý tưởng sang thương mại."
   },
   {
    "s": "广告收入有何优势？",
    "tu": "……的优势在于",
    "dap": "广告收入的优势在于，企业无需深度涉足互联网企业的业务，可以单纯从流量中产生收益；而且由第三方买单，在形式上维护了用户免费的舒适感。",
    "giai": "Đoạn 3: nhắc lại ý bài khoá bằng khung ……的优势在于 (điểm 2); nêu hai ý: không cần can dự sâu, thu lợi từ lưu lượng — bên thứ ba trả tiền."
   },
   {
    "s": "文中如何看待金钱与时间的关系？",
    "tu": "以……换",
    "dap": "文中认为，互联网企业以金钱换时间，以时间换规模，烧钱获客、规模为王。但作者觉得这种“资本请客”的做法着实有点反常，长此以往，难以为继。",
    "giai": "Đoạn 4: chuỗi 以金钱换时间，以时间换规模 (điểm 3); nêu thêm thái độ của tác giả (反常, 难以为继) cho trọn ý “如何看待”."
   },
   {
    "s": "互联网投资应该以何种方式进行？",
    "tu": "遵循",
    "dap": "互联网投资应该遵循基本的商业逻辑，以合理的利润预期为前提，进行有效的风险管控，而不能靠违背常理的烧钱狂欢。只有这样，金融投资才会有长期的社会效益。",
    "giai": "Đoạn 6–7: 遵循 + 商业逻辑 (từ 36); 以……为前提 + 风险管控 + 才会有长期的社会效益."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 四）",
  "vn": "Dùng các từ cho sẵn điền vào đoạn văn. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "tu": [
   "趋近",
   "乌托邦",
   "舒适感",
   "愤世嫉俗",
   "标配",
   "驱动",
   "取代",
   "无需"
  ],
  "cau": [
   {
    "s": "“理想主义时期”持续的时间并不长，随着互联网应用的普及，大众化的互联网生态＿＿现实社会。免费模式还在继续，但＿＿力已然不同。所谓“互联网营销”＿＿了原来的＿＿理想，从营销角度维持“免费”的形式。而此时的“免费”已经不是＿＿的反商业化，广告收入成为了互联网企业的＿＿。广告收入的优势在于，＿＿深度涉入互联网企业的业务，可以单纯从流量中产生收益，第三方买单在形式上维护了用户免费的＿＿。",
    "dap": [
     "趋近",
     "驱动",
     "取代",
     "乌托邦",
     "愤世嫉俗",
     "标配",
     "无需",
     "舒适感"
    ],
    "giai": "Đoạn văn chính là đoạn 3 bài khoá. ① 趋近现实社会 = tiến gần xã hội thực. ② 驱动力 = động lực. ③ 取代了……理想 = thay thế lý tưởng. ④ 乌托邦理想 = lý tưởng không tưởng (nối với đoạn 2: 互联网乌托邦). ⑤ 愤世嫉俗的反商业化. ⑥ 成为了……的标配 = thành trang bị tiêu chuẩn. ⑦ 无需 + V = không cần (văn viết). ⑧ 免费的舒适感 = cảm giác dễ chịu. Sách in 涉入 ở đây (bài khoá in 涉足) — hai từ cùng nghĩa “can dự vào”, giữ nguyên như sách."
   }
  ]
 }
];

