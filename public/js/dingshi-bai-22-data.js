// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 22: “大头条”对簿“小油条” (“Ông lớn Tin nóng” ra toà với “chú Quẩy nhỏ”)
// 第8单元 法律篇 · 课文一 · Nguồn: 顶石中文 (tr. PDF 325–336) + 学以致用 đơn vị 8 (tr. 363–364: 众说纷纭 话题一 敬汉卿商标维权事件 + 话题二 山寨产品; 写作 = đề tự soạn vì 妙笔生花 duy nhất thuộc Bài 24)
// 50 từ mới (* = từ mở rộng) · 23 điểm ngữ pháp (11 重点句型与词汇 + 12 成语/惯用语; 3 词语搭配 蹭/经受/恶意 nằm ở thẻ từ) · 4 phần 趁热打铁
// Ôn xoáy ốc: ví dụ và bài tập lồng ngữ pháp 顶石 Bài 1–21 (未免, 何必, 并非……而是, 谈何容易, 心安理得, 忍气吞声, 长此以往, 令人……的是, 有案可稽, 一来……二来…)
// SINH bằng script từ bản soạn — sách không có đáp án: mọi đáp án là đáp án tự giải
// ══════════════════════════════════════════

var vocabData = [
 {
  "n": 1,
  "zh": "对簿",
  "py": "duìbù",
  "pos": "Động từ",
  "vn": "ra toà, đối chất trước toà",
  "hv": "đối bạ",
  "em": "⚖️",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 上法庭打官司 — ra toà kiện tụng. 对 = đối chất, 簿 = sổ sách (ngày xưa quan lấy sổ ghi lời khai ra đối chiếu). Gần như chỉ dùng trong cụm cố định 对簿公堂 (ra công đường đối chất) — sách cho đúng ví dụ ～公堂. Nhan đề bài “大头条”对簿“小油条” là cách chơi chữ của báo: bỏ 公堂 đi, ý là “ông lớn Tin nóng” và “chú Quẩy nhỏ” ra toà với nhau.",
   "Văn viết, sắc thái báo chí; khẩu ngữ nói 打官司 (kiện tụng), 上法庭 (ra toà). Chủ ngữ thường là HAI BÊN: 双方对簿公堂, A与B对簿公堂. Lưu ý chữ 簿 (bù, bộ 竹) dễ nhầm với 薄 (báo/bó, mỏng — bộ 艹)."
  ],
  "usage": "Hay gặp: 对簿公堂, 双方对簿公堂, 与……对簿公堂, 不惜对簿公堂. (từ mở rộng *)",
  "collo": [
   "对簿公堂",
   "双方对簿公堂",
   "与前东家对簿公堂",
   "不惜对簿公堂"
  ],
  "ex_zh": "“大头条”对簿“小油条”",
  "ex_py": "“Dà tóutiáo” duìbù “xiǎo yóutiáo”",
  "ex_vn": "“Ông lớn Tin nóng” ra toà với “chú Quẩy nhỏ”",
  "exList": [
   {
    "zh": "“大头条”对簿“小油条”",
    "py": "“Dà tóutiáo” duìbù “xiǎo yóutiáo”",
    "vn": "“Ông lớn Tin nóng” ra toà với “chú Quẩy nhỏ”"
   },
   {
    "zh": "两家公司为了一个商标争了三年，最后还是对簿公堂。",
    "py": "Liǎng jiā gōngsī wèile yí ge shāngbiāo zhēng le sān nián, zuìhòu háishi duìbù gōngtáng.",
    "vn": "Hai công ty tranh nhau một nhãn hiệu suốt ba năm, cuối cùng vẫn phải đưa nhau ra toà."
   },
   {
    "zh": "为了一点儿遗产，亲兄弟竟然对簿公堂，真让人心寒。",
    "py": "Wèile yìdiǎnr yíchǎn, qīn xiōngdì jìngrán duìbù gōngtáng, zhēn ràng rén xīnhán.",
    "vn": "Chỉ vì chút di sản mà anh em ruột lại kéo nhau ra toà, thật khiến người ta lạnh lòng."
   }
  ],
  "colloFull": [
   {
    "zh": "对簿公堂",
    "py": "duìbù gōngtáng",
    "vn": "ra toà đối chất"
   },
   {
    "zh": "双方对簿公堂",
    "py": "shuāngfāng duìbù gōngtáng",
    "vn": "hai bên đưa nhau ra toà"
   },
   {
    "zh": "与前东家对簿公堂",
    "py": "yǔ qián dōngjia duìbù gōngtáng",
    "vn": "kiện công ty cũ ra toà"
   },
   {
    "zh": "不惜对簿公堂",
    "py": "bùxī duìbù gōngtáng",
    "vn": "không ngại ra toà"
   },
   {
    "zh": "最终对簿公堂",
    "py": "zuìzhōng duìbù gōngtáng",
    "vn": "cuối cùng phải ra toà"
   }
  ],
  "patterns": [
   {
    "s": "A + 与 / 和 + B + 对簿公堂",
    "m": "A và B đưa nhau ra toà"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hai bên vốn có thể ngồi lại thương lượng, hà tất phải đưa nhau ra toà?",
    "answer": "双方本来可以坐下来商量，何必对簿公堂呢？",
    "answerPy": "Shuāngfāng běnlái kěyǐ zuò xiàlai shāngliang, hébì duìbù gōngtáng ne?",
    "note": "Ôn 何必 (顶石 Bài 8).",
    "pair": "对簿公堂"
   },
   {
    "promptLang": "vi",
    "prompt": "Vì không chịu trả lương tăng ca, công ty bị chính nhân viên của mình kiện ra toà.",
    "answer": "因为不肯支付加班费，公司被自己的员工告上法庭，双方对簿公堂。",
    "answerPy": "Yīnwèi bù kěn zhīfù jiābānfèi, gōngsī bèi zìjǐ de yuángōng gàoshàng fǎtíng, shuāngfāng duìbù gōngtáng.",
    "note": "告上法庭 / 对簿公堂 — hai cách nói “kiện ra toà”; 加班费 ôn chủ đề 996 (顶石 Bài 16).",
    "pair": "对簿公堂"
   }
  ]
 },
 {
  "n": 2,
  "zh": "跨界",
  "py": "kuàjiè",
  "pos": "Động từ",
  "vn": "lấn sân, vượt ranh giới ngành nghề",
  "hv": "khoá giới",
  "em": "🦘",
  "lesson": 1,
  "explain": [
   "Sách: 跨领域 — vượt qua lĩnh vực của mình, bước sang lĩnh vực khác. 跨 = bước qua, 界 = ranh giới, giới (giới văn nghệ, giới kinh doanh). Trong bài: 《今日头条》跨界卖油条了？ — câu hỏi đùa: một ứng dụng tin tức mà lại “lấn sân” sang bán quẩy?",
   "Từ thời thượng trong kinh doanh, giải trí: 跨界合作 (hợp tác xuyên ngành, “collab”), 跨界营销, 跨界明星 (ngôi sao đa năng). Có thể làm định ngữ, trạng ngữ (跨界卖油条) hoặc vị ngữ (他跨界了). Tiếng Việt tự nhiên: “lấn sân”, “bắt tay xuyên ngành”, “sang ngang”. Gần nghĩa với 跨行业 (xuyên ngành — dùng ở đoạn 3 bài khoá)."
  ],
  "usage": "Hay gặp: 跨界合作, 跨界营销, 跨界经营, 跨界发展, 影响力是跨界的. (từ mở rộng *)",
  "collo": [
   "跨界合作",
   "跨界营销",
   "跨界经营",
   "跨界发展"
  ],
  "ex_zh": "《今日头条》跨界卖油条了？",
  "ex_py": "«Jīnrì Tóutiáo» kuàjiè mài yóutiáo le?",
  "ex_vn": "《今日头条》 lấn sân sang bán quẩy rồi sao?",
  "exList": [
   {
    "zh": "《今日头条》跨界卖油条了？",
    "py": "«Jīnrì Tóutiáo» kuàjiè mài yóutiáo le?",
    "vn": "《今日头条》 lấn sân sang bán quẩy rồi sao?"
   },
   {
    "zh": "这家老字号药店和咖啡品牌跨界合作，推出了一款“中药咖啡”。",
    "py": "Zhè jiā lǎozìhao yàodiàn hé kāfēi pǐnpái kuàjiè hézuò, tuīchū le yì kuǎn “zhōngyào kāfēi”.",
    "vn": "Hiệu thuốc lâu đời này bắt tay với một thương hiệu cà phê, tung ra món “cà phê thuốc bắc”."
   },
   {
    "zh": "不少歌手跨界当演员，可真正演得好的并不多。",
    "py": "Bùshǎo gēshǒu kuàjiè dāng yǎnyuán, kě zhēnzhèng yǎn de hǎo de bìng bù duō.",
    "vn": "Không ít ca sĩ lấn sân sang làm diễn viên, nhưng người diễn thật sự hay thì chẳng nhiều."
   }
  ],
  "colloFull": [
   {
    "zh": "跨界合作",
    "py": "kuàjiè hézuò",
    "vn": "hợp tác xuyên ngành"
   },
   {
    "zh": "跨界营销",
    "py": "kuàjiè yíngxiāo",
    "vn": "tiếp thị xuyên ngành"
   },
   {
    "zh": "跨界经营",
    "py": "kuàjiè jīngyíng",
    "vn": "kinh doanh lấn sân"
   },
   {
    "zh": "跨界发展",
    "py": "kuàjiè fāzhǎn",
    "vn": "phát triển sang lĩnh vực khác"
   },
   {
    "zh": "跨界明星",
    "py": "kuàjiè míngxīng",
    "vn": "ngôi sao đa lĩnh vực"
   }
  ],
  "patterns": [
   {
    "s": "跨界 + V (卖 / 做 / 拍…)",
    "m": "lấn sân sang làm …"
   },
   {
    "s": "A + 与 + B + 跨界合作",
    "m": "A bắt tay xuyên ngành với B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hãng xe hơi lấn sân sang làm điện thoại, nghe thì lạ nhưng thật ra cũng có lý.",
    "answer": "汽车公司跨界做手机，听起来奇怪，其实也不无道理。",
    "answerPy": "Qìchē gōngsī kuàjiè zuò shǒujī, tīng qǐlai qíguài, qíshí yě bù wú dàolǐ.",
    "note": "不无道理 = cũng có lý (cách nói phủ định kép).",
    "pair": "跨界"
   },
   {
    "promptLang": "vi",
    "prompt": "Lấn sân tuy có thể thu hút sự chú ý, nhưng chưa chắc đã kiếm được tiền.",
    "answer": "跨界固然能吸引眼球，但不一定能赚到钱。",
    "answerPy": "Kuàjiè gùrán néng xīyǐn yǎnqiú, dàn bù yídìng néng zhuàn dào qián.",
    "note": "Ôn ……固然……，但…… (顶石 Bài 4, 16).",
    "pair": "跨界"
   }
  ]
 },
 {
  "n": 3,
  "zh": "调侃",
  "py": "tiáokǎn",
  "pos": "Động từ",
  "vn": "trêu chọc, giễu cợt",
  "hv": "điều khản",
  "em": "😜",
  "lesson": 1,
  "explain": [
   "Sách: 用言语戏弄；嘲笑 — dùng lời nói để trêu đùa; chế giễu. 调 ở đây đọc tiáo (như 调皮 — nghịch ngợm), KHÔNG đọc diào. Trong bài: 有网友调侃 — có cư dân mạng trêu: vừa lướt “Tin nóng hôm nay” vừa ăn “Quẩy hôm nay”.",
   "Sắc thái nhẹ hơn 嘲笑 (cười nhạo): 调侃 thường là đùa vui, châm biếm nhẹ, có khi tự giễu (自我调侃 / 自嘲). Hay đi với 网友调侃, 调侃道, 半开玩笑地调侃, 被人调侃. Tiếng Việt: “trêu”, “chọc”, “nói đùa”, “cà khịa” (khẩu ngữ mạng)."
  ],
  "usage": "Hay gặp: 网友调侃, 调侃道, 自我调侃, 互相调侃, 被……调侃. Đọc tiáokǎn.",
  "collo": [
   "网友调侃",
   "自我调侃",
   "互相调侃",
   "半开玩笑地调侃"
  ],
  "ex_zh": "有网友调侃，上班早高峰一边刷着“《今日头条》”，一边吃着“今日油条”，亦庄亦谐，颇为搞笑。",
  "ex_py": "Yǒu wǎngyǒu tiáokǎn, shàngbān zǎo gāofēng yìbiān shuā zhe “«Jīnrì Tóutiáo»”, yìbiān chī zhe “Jīnrì Yóutiáo”, yìzhuāng-yìxié, pōwéi gǎoxiào.",
  "ex_vn": "Có cư dân mạng trêu: giờ cao điểm sáng đi làm, tay lướt “《今日头条》”, miệng ăn “今日油条”, vừa nghiêm vừa hài, buồn cười hết sức.",
  "exList": [
   {
    "zh": "有网友调侃，上班早高峰一边刷着“《今日头条》”，一边吃着“今日油条”，亦庄亦谐，颇为搞笑。",
    "py": "Yǒu wǎngyǒu tiáokǎn, shàngbān zǎo gāofēng yìbiān shuā zhe “«Jīnrì Tóutiáo»”, yìbiān chī zhe “Jīnrì Yóutiáo”, yìzhuāng-yìxié, pōwéi gǎoxiào.",
    "vn": "Có cư dân mạng trêu: giờ cao điểm sáng đi làm, tay lướt “《今日头条》”, miệng ăn “今日油条”, vừa nghiêm vừa hài, buồn cười hết sức."
   },
   {
    "zh": "他总爱拿自己的身高自我调侃，大家反倒觉得他很可爱。",
    "py": "Tā zǒng ài ná zìjǐ de shēngāo zìwǒ tiáokǎn, dàjiā fǎndào juéde tā hěn kě'ài.",
    "vn": "Anh ấy hay lấy chiều cao của mình ra tự trêu, mọi người lại càng thấy anh ấy dễ thương. (Ôn 反倒 — 顶石 Bài 1)"
   },
   {
    "zh": "老同学见面，难免互相调侃几句当年的糗事。",
    "py": "Lǎo tóngxué jiànmiàn, nánmiǎn hùxiāng tiáokǎn jǐ jù dāngnián de qiǔshì.",
    "vn": "Bạn cũ gặp nhau, khó tránh trêu nhau vài câu về những chuyện xấu hổ năm xưa."
   }
  ],
  "colloFull": [
   {
    "zh": "网友调侃",
    "py": "wǎngyǒu tiáokǎn",
    "vn": "cư dân mạng trêu"
   },
   {
    "zh": "自我调侃",
    "py": "zìwǒ tiáokǎn",
    "vn": "tự giễu mình"
   },
   {
    "zh": "互相调侃",
    "py": "hùxiāng tiáokǎn",
    "vn": "trêu chọc lẫn nhau"
   },
   {
    "zh": "半开玩笑地调侃",
    "py": "bàn kāiwánxiào de tiáokǎn",
    "vn": "nửa đùa nửa thật trêu"
   },
   {
    "zh": "调侃的语气",
    "py": "tiáokǎn de yǔqì",
    "vn": "giọng đùa cợt"
   }
  ],
  "patterns": [
   {
    "s": "有网友调侃（说），……",
    "m": "có cư dân mạng trêu rằng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người đùa rằng: lương tăng chậm hơn giá nhà, cái tăng nhanh nhất là tuổi tác.",
    "answer": "有人调侃说：工资涨得比房价慢，涨得最快的是年龄。",
    "answerPy": "Yǒurén tiáokǎn shuō: gōngzī zhǎng de bǐ fángjià màn, zhǎng de zuì kuài de shì niánlíng.",
    "note": "调侃说 + nội dung câu đùa; so sánh 比 ... 慢.",
    "pair": "调侃"
   },
   {
    "promptLang": "vi",
    "prompt": "Đừng lấy khuyết điểm của người khác ra trêu, chưa chắc người ta đã thấy buồn cười đâu.",
    "answer": "别拿别人的缺点来调侃，人家未必觉得好笑。",
    "answerPy": "Bié ná biérén de quēdiǎn lái tiáokǎn, rénjiā wèibì juéde hǎoxiào.",
    "note": "Ôn 未必 (HSK 6); 拿……来调侃 = lấy … ra trêu.",
    "pair": "调侃"
   }
  ]
 },
 {
  "n": 4,
  "zh": "连锁",
  "py": "liánsuǒ",
  "pos": "Tính từ",
  "vn": "dây chuyền; (theo) chuỗi",
  "hv": "liên toả",
  "em": "🔗",
  "lesson": 1,
  "explain": [
   "Sách: 一环扣一环，像锁链一样连续不断的 — vòng này móc vòng kia, nối tiếp không dứt như sợi xích. Sách cho hai cụm: 连锁反应 (phản ứng dây chuyền) và 连锁商店 (cửa hàng chuỗi). Trong bài: 餐饮连锁店 — chuỗi cửa hàng ăn uống (今日油条 mở theo mô hình nhượng quyền: 连锁加盟).",
   "Thường làm định ngữ đứng ngay trước danh từ, không thêm 的: 连锁店, 连锁超市, 连锁酒店, 连锁品牌, 连锁反应. Hán Việt “liên toả” không dùng; tiếng Việt nói “chuỗi” (chuỗi cửa hàng) hoặc “dây chuyền” (phản ứng dây chuyền). Ôn: 一环扣一环 — thành ngữ ở 顶石 Bài 8, chính là lời giải nghĩa của từ này."
  ],
  "usage": "Hay gặp: 连锁店, 连锁超市, 连锁酒店, 连锁经营, 连锁反应, 引发连锁反应.",
  "collo": [
   "连锁店",
   "连锁反应",
   "连锁经营",
   "连锁超市"
  ],
  "ex_zh": "当互联网公司遇上餐饮连锁店，到底是喜剧还是闹剧？",
  "ex_py": "Dāng hùliánwǎng gōngsī yùshàng cānyǐn liánsuǒdiàn, dàodǐ shì xǐjù háishi nàojù?",
  "ex_vn": "Khi công ty Internet đụng phải chuỗi cửa hàng ăn uống, rốt cuộc đây là hài kịch hay trò hề?",
  "exList": [
   {
    "zh": "当互联网公司遇上餐饮连锁店，到底是喜剧还是闹剧？",
    "py": "Dāng hùliánwǎng gōngsī yùshàng cānyǐn liánsuǒdiàn, dàodǐ shì xǐjù háishi nàojù?",
    "vn": "Khi công ty Internet đụng phải chuỗi cửa hàng ăn uống, rốt cuộc đây là hài kịch hay trò hề?"
   },
   {
    "zh": "一家银行倒闭，很可能引发整个金融市场的连锁反应。",
    "py": "Yì jiā yínháng dǎobì, hěn kěnéng yǐnfā zhěnggè jīnróng shìchǎng de liánsuǒfǎnyìng.",
    "vn": "Một ngân hàng sụp đổ rất có thể gây ra phản ứng dây chuyền cho cả thị trường tài chính."
   },
   {
    "zh": "这家奶茶店开业不到两年，就在全国开了三百多家连锁店。",
    "py": "Zhè jiā nǎichádiàn kāiyè bú dào liǎng nián, jiù zài quánguó kāi le sānbǎi duō jiā liánsuǒdiàn.",
    "vn": "Tiệm trà sữa này mở chưa tới hai năm đã có hơn ba trăm cửa hàng chuỗi khắp cả nước."
   }
  ],
  "colloFull": [
   {
    "zh": "连锁店",
    "py": "liánsuǒdiàn",
    "vn": "cửa hàng chuỗi"
   },
   {
    "zh": "连锁反应",
    "py": "liánsuǒfǎnyìng",
    "vn": "phản ứng dây chuyền"
   },
   {
    "zh": "连锁经营",
    "py": "liánsuǒ jīngyíng",
    "vn": "kinh doanh theo chuỗi"
   },
   {
    "zh": "连锁超市",
    "py": "liánsuǒ chāoshì",
    "vn": "chuỗi siêu thị"
   },
   {
    "zh": "引发连锁反应",
    "py": "yǐnfā liánsuǒfǎnyìng",
    "vn": "gây ra phản ứng dây chuyền"
   }
  ],
  "patterns": [
   {
    "s": "连锁 + 店 / 超市 / 酒店 / 品牌",
    "m": "chuỗi …"
   },
   {
    "s": "引发 / 产生 + 连锁反应",
    "m": "gây ra phản ứng dây chuyền"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Giá xăng tăng kéo theo phản ứng dây chuyền, giá rau cũng tăng theo.",
    "answer": "油价上涨引发了连锁反应，连菜价也跟着涨了。",
    "answerPy": "Yóujià shàngzhǎng yǐnfā le liánsuǒfǎnyìng, lián càijià yě gēnzhe zhǎng le.",
    "note": "连……也…… nhấn mạnh; 跟着涨 = tăng theo.",
    "pair": "连锁反应"
   },
   {
    "promptLang": "vi",
    "prompt": "Mở chuỗi cửa hàng chẳng qua là muốn nhanh chóng mở rộng thị trường.",
    "answer": "开连锁店无非是想尽快扩大市场。",
    "answerPy": "Kāi liánsuǒdiàn wúfēi shì xiǎng jǐnkuài kuòdà shìchǎng.",
    "note": "Ôn 无非 (顶石 Bài 3, 15).",
    "pair": "连锁店"
   }
  ]
 },
 {
  "n": 5,
  "zh": "闹剧",
  "py": "nàojù",
  "pos": "Danh từ",
  "vn": "trò hề, màn kịch lố bịch",
  "hv": "náo kịch",
  "em": "🤡",
  "lesson": 1,
  "explain": [
   "Sách: 比喻滑稽、荒谬的事情 — ví sự việc buồn cười, phi lý. Nghĩa gốc: thể loại hài kịch ồn ào, cường điệu (farce); nghĩa bóng phổ biến hơn: một sự việc lố bịch, vô lý. Trong bài: 到底是喜剧还是闹剧？ — đặt cạnh 喜剧 (hài kịch: vui vẻ, có ý nghĩa) để hỏi: chuyện này đáng cười vui hay chỉ là trò hề?",
   "Mang nghĩa chê. Lượng từ: 一场闹剧 (một màn kịch hề). Hay đi với 上演 (diễn ra), 收场 (hạ màn), 结束: 一场闹剧终于收场. Tiếng Việt: “trò hề”, “màn kịch lố”, “trò cười”. Đừng nhầm với 喜剧 (hài kịch, nghĩa trung tính / tốt)."
  ],
  "usage": "Hay gặp: 一场闹剧, 上演闹剧, 闹剧收场, 变成一场闹剧. (từ mở rộng *)",
  "collo": [
   "一场闹剧",
   "上演闹剧",
   "闹剧收场",
   "变成闹剧"
  ],
  "ex_zh": "当互联网公司遇上餐饮连锁店，到底是喜剧还是闹剧？",
  "ex_py": "Dāng hùliánwǎng gōngsī yùshàng cānyǐn liánsuǒdiàn, dàodǐ shì xǐjù háishi nàojù?",
  "ex_vn": "Khi công ty Internet đụng phải chuỗi cửa hàng ăn uống, rốt cuộc đây là hài kịch hay trò hề?",
  "exList": [
   {
    "zh": "当互联网公司遇上餐饮连锁店，到底是喜剧还是闹剧？",
    "py": "Dāng hùliánwǎng gōngsī yùshàng cānyǐn liánsuǒdiàn, dàodǐ shì xǐjù háishi nàojù?",
    "vn": "Khi công ty Internet đụng phải chuỗi cửa hàng ăn uống, rốt cuộc đây là hài kịch hay trò hề?"
   },
   {
    "zh": "一场好好的婚礼，因为两家人争彩礼，最后变成了一场闹剧。",
    "py": "Yì chǎng hǎohǎo de hūnlǐ, yīnwèi liǎng jiārén zhēng cǎi lǐ, zuìhòu biànchéng le yì chǎng nàojù.",
    "vn": "Một đám cưới đang yên đang lành, vì hai nhà tranh nhau tiền thách cưới mà rốt cuộc thành một màn kịch hề."
   },
   {
    "zh": "这场持续了半个月的“假新闻”闹剧，终于以当事人公开道歉收场。",
    "py": "Zhè chǎng chíxù le bàn gè yuè de “jiǎ xīnwén” nàojù, zhōngyú yǐ dāngshìrén gōngkāi dàoqiàn shōuchǎng.",
    "vn": "Trò hề “tin giả” kéo dài nửa tháng này cuối cùng cũng hạ màn bằng lời xin lỗi công khai của người trong cuộc."
   }
  ],
  "colloFull": [
   {
    "zh": "一场闹剧",
    "py": "yì chǎng nàojù",
    "vn": "một màn kịch hề"
   },
   {
    "zh": "上演闹剧",
    "py": "shàng yǎn nàojù",
    "vn": "diễn trò hề"
   },
   {
    "zh": "闹剧收场",
    "py": "nàojù shōuchǎng",
    "vn": "trò hề hạ màn"
   },
   {
    "zh": "变成闹剧",
    "py": "biànchéng nàojù",
    "vn": "biến thành trò cười"
   },
   {
    "zh": "结束这场闹剧",
    "py": "jiéshù zhè chǎng nàojù",
    "vn": "chấm dứt trò hề này"
   }
  ],
  "patterns": [
   {
    "s": "……变成 / 成了 + 一场闹剧",
    "m": "… thành một trò hề"
   },
   {
    "s": "这场闹剧 + 以 + N + 收场",
    "m": "trò hề kết thúc bằng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cái gọi là “cuộc thi tài năng” ấy, nói trắng ra chỉ là một màn kịch hề để bán vé.",
    "answer": "所谓的“才艺大赛”，说白了只是一场卖门票的闹剧。",
    "answerPy": "Suǒwèi de “cáiyì dàsài”, shuōbái le zhǐshì yì chǎng mài ménpiào de nàojù.",
    "note": "Ôn 说白了 (顶石 Bài 6), 所谓 (顶石 Bài 14).",
    "pair": "闹剧"
   },
   {
    "promptLang": "vi",
    "prompt": "Cuộc họp biến thành trò hề, mọi người cãi nhau ầm ĩ, chẳng ai nghe ai.",
    "answer": "会议变成了一场闹剧，大家吵成一团，谁也不听谁的。",
    "answerPy": "Huìyì biànchéng le yì chǎng nàojù, dàjiā chǎo chéng yì tuán, shéi yě bù tīng shéi de.",
    "note": "吵成一团 = cãi nhau loạn xạ; 谁也不……谁 = chẳng ai … ai.",
    "pair": "闹剧"
   }
  ]
 },
 {
  "n": 6,
  "zh": "火爆",
  "py": "huǒbào",
  "pos": "Tính từ",
  "vn": "đắt hàng, nổi rần rần, sôi động",
  "hv": "hoả bộc",
  "em": "🔥",
  "lesson": 1,
  "explain": [
   "Sách: 旺盛；热闹；红火 — thịnh vượng; náo nhiệt; làm ăn phát đạt. 火 = lửa (cũng là “hot” trong khẩu ngữ: 很火 = rất hot), 爆 = nổ. Trong bài: “今日油条”早餐店的火爆 — tính từ dùng như danh từ sau 的: “sự đắt khách, nổi đình nổi đám” của tiệm ăn sáng.",
   "Dùng cho cửa hàng, thị trường, mặt hàng, sự kiện, bộ phim: 生意火爆, 销售火爆, 场面火爆, 门票十分火爆 (vé cháy hàng). Còn nghĩa khẩu ngữ: tính nóng nảy (脾气火爆). Tiếng Việt: “đắt như tôm tươi”, “cháy hàng”, “nổi rần rần”, “sôi động”. Gần nghĩa 红火 (phát đạt, lâu dài) — 火爆 mạnh, bùng nổ hơn."
  ],
  "usage": "Hay gặp: 生意火爆, 销售火爆, 场面火爆, 火爆全网, 脾气火爆 (nóng tính). (từ mở rộng *)",
  "collo": [
   "生意火爆",
   "场面火爆",
   "火爆全网",
   "销售火爆"
  ],
  "ex_zh": "“今日油条”早餐店的火爆，起因是这家店从商标到海报，都酷似手机资讯软件《今日头条》。",
  "ex_py": "“Jīnrì Yóutiáo” zǎocān diàn de huǒbào, qǐyīn shì zhè jiā diàn cóng shāngbiāo dào hǎibào, dōu kùsì shǒujī zīxùn ruǎnjiàn «Jīnrì Tóutiáo».",
  "ex_vn": "Tiệm ăn sáng “今日油条” nổi rần rần là vì từ nhãn hiệu đến áp phích đều giống hệt ứng dụng tin tức 《今日头条》.",
  "exList": [
   {
    "zh": "“今日油条”早餐店的火爆，起因是这家店从商标到海报，都酷似手机资讯软件《今日头条》。",
    "py": "“Jīnrì Yóutiáo” zǎocān diàn de huǒbào, qǐyīn shì zhè jiā diàn cóng shāngbiāo dào hǎibào, dōu kùsì shǒujī zīxùn ruǎnjiàn «Jīnrì Tóutiáo».",
    "vn": "Tiệm ăn sáng “今日油条” nổi rần rần là vì từ nhãn hiệu đến áp phích đều giống hệt ứng dụng tin tức 《今日头条》."
   },
   {
    "zh": "这部电影上映第一天就一票难求，场面十分火爆。",
    "py": "Zhè bù diànyǐng shàngyìng dì yì tiān jiù yí piào nán qiú, chǎngmiàn shífēn huǒbào.",
    "vn": "Bộ phim này ngày đầu công chiếu đã khó kiếm được vé, cảnh tượng vô cùng sôi động."
   },
   {
    "zh": "自从被一位美食博主推荐以后，这家小面馆的生意一下子火爆起来。",
    "py": "Zìcóng bèi yí wèi měishí bózhǔ tuījiàn yǐhòu, zhè jiā xiǎo miànguǎn de shēngyi yíxiàzi huǒbào qǐlai.",
    "vn": "Từ khi được một blogger ẩm thực giới thiệu, quán mì nhỏ này bỗng chốc đắt khách hẳn lên."
   }
  ],
  "colloFull": [
   {
    "zh": "生意火爆",
    "py": "shēngyi huǒbào",
    "vn": "buôn bán đắt hàng"
   },
   {
    "zh": "场面火爆",
    "py": "chǎngmiàn huǒbào",
    "vn": "cảnh tượng sôi động"
   },
   {
    "zh": "火爆全网",
    "py": "huǒbào quán wǎng",
    "vn": "nổi khắp cõi mạng"
   },
   {
    "zh": "销售火爆",
    "py": "xiāoshòu huǒbào",
    "vn": "bán chạy"
   },
   {
    "zh": "脾气火爆",
    "py": "píqi huǒbào",
    "vn": "tính khí nóng nảy"
   }
  ],
  "patterns": [
   {
    "s": "生意 / 销售 / 场面 + 火爆",
    "m": "đắt hàng / bán chạy / sôi động"
   },
   {
    "s": "N + 火爆起来",
    "m": "… bỗng trở nên hot"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Món ăn vặt này nổi khắp mạng, nhưng không biết có thể hot được bao lâu.",
    "answer": "这款小吃火爆全网，可不知道能火多久。",
    "answerPy": "Zhè kuǎn xiǎochī huǒbào quán wǎng, kě bù zhīdao néng huǒ duōjiǔ.",
    "note": "火爆全网 — cụm báo mạng; 火 dùng như động từ “hot”.",
    "pair": "火爆全网"
   },
   {
    "promptLang": "vi",
    "prompt": "Bán hàng đắt đến mức chỉ hai tiếng đã hết sạch.",
    "answer": "销售火爆到了两个小时就卖光的地步。",
    "answerPy": "Xiāoshòu huǒbào dào le liǎng ge xiǎoshí jiù màiguāng de dìbù.",
    "note": "Ôn V到……的地步 (顶石 Bài 10).",
    "pair": "销售火爆"
   }
  ]
 },
 {
  "n": 7,
  "zh": "酷似",
  "py": "kùsì",
  "pos": "Động từ",
  "vn": "giống hệt, giống y đúc",
  "hv": "khốc tự",
  "em": "👯",
  "lesson": 1,
  "explain": [
   "Sách: 极像 — cực kỳ giống. 酷 ở đây là phó từ văn ngôn = 极, 很 (như 酷爱 — rất mê, 酷热 — nóng gắt), KHÔNG phải “cool” (酷 = ngầu trong khẩu ngữ hiện đại). 似 = giống. Trong bài: 都酷似手机资讯软件《今日头条》 — từ nhãn hiệu đến áp phích đều giống hệt ứng dụng Toutiao.",
   "Văn viết; 酷似 + tân ngữ trực tiếp (không cần 于 / 和): 酷似他父亲, 形状酷似一顶帽子. Khẩu ngữ: 特别像, 像极了, 一模一样. Đây cũng là điểm ngữ pháp 1 của bài (……酷似……). Bẫy: không nói ×很酷似 (酷 đã là “rất”)."
  ],
  "usage": "Hay gặp: 酷似 + người / vật; 外形酷似, 长相酷似, 形状酷似. Không thêm 很.",
  "collo": [
   "外形酷似",
   "长相酷似",
   "形状酷似",
   "酷似真品"
  ],
  "ex_zh": "“今日油条”早餐店的火爆，起因是这家店从商标到海报，都酷似手机资讯软件《今日头条》。",
  "ex_py": "“Jīnrì Yóutiáo” zǎocān diàn de huǒbào, qǐyīn shì zhè jiā diàn cóng shāngbiāo dào hǎibào, dōu kùsì shǒujī zīxùn ruǎnjiàn «Jīnrì Tóutiáo».",
  "ex_vn": "Tiệm ăn sáng “今日油条” nổi rần rần là vì từ nhãn hiệu đến áp phích đều giống hệt ứng dụng tin tức 《今日头条》.",
  "exList": [
   {
    "zh": "“今日油条”早餐店的火爆，起因是这家店从商标到海报，都酷似手机资讯软件《今日头条》。",
    "py": "“Jīnrì Yóutiáo” zǎocān diàn de huǒbào, qǐyīn shì zhè jiā diàn cóng shāngbiāo dào hǎibào, dōu kùsì shǒujī zīxùn ruǎnjiàn «Jīnrì Tóutiáo».",
    "vn": "Tiệm ăn sáng “今日油条” nổi rần rần là vì từ nhãn hiệu đến áp phích đều giống hệt ứng dụng tin tức 《今日头条》."
   },
   {
    "zh": "这块石头的形状酷似一只趴着的老虎，成了景区的“网红”。",
    "py": "Zhè kuài shítou de xíngzhuàng kùsì yì zhī pā zhe de lǎohǔ, chéng le jǐngqū de “wǎnghóng”.",
    "vn": "Hòn đá này có hình dạng giống hệt một con hổ đang nằm phục, thành “người nổi tiếng” của khu du lịch."
   },
   {
    "zh": "这款山寨手表酷似名牌，不仔细看根本分不出真假。",
    "py": "Zhè kuǎn shānzhài shǒubiǎo kùsì míngpái, bù zǐxì kàn gēn běnfèn bù chū zhēnjiǎ.",
    "vn": "Chiếc đồng hồ nhái này giống hệt hàng hiệu, không nhìn kỹ thì hoàn toàn không phân biệt được thật giả."
   }
  ],
  "colloFull": [
   {
    "zh": "外形酷似",
    "py": "wàixíng kùsì",
    "vn": "hình dáng giống hệt"
   },
   {
    "zh": "长相酷似",
    "py": "zhǎngxiàng kùsì",
    "vn": "tướng mạo giống y đúc"
   },
   {
    "zh": "形状酷似",
    "py": "xíngzhuàng kùsì",
    "vn": "hình dạng giống hệt"
   },
   {
    "zh": "酷似真品",
    "py": "kùsì zhēnpǐn",
    "vn": "giống hệt hàng thật"
   },
   {
    "zh": "酷似父亲",
    "py": "kùsì fùqīn",
    "vn": "giống bố như đúc"
   }
  ],
  "patterns": [
   {
    "s": "A + 酷似 + B",
    "m": "A giống hệt B"
   },
   {
    "s": "外形 / 长相 / 形状 + 酷似 + N",
    "m": "hình dáng / tướng mạo giống hệt …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cậu bé này tướng mạo giống bố y đúc, vừa nhìn là biết hai bố con.",
    "answer": "这个小男孩长相酷似他爸爸，一看就知道是父子俩。",
    "answerPy": "Zhège xiǎo nánhái zhǎngxiàng kùsì tā bàba, yí kàn jiù zhīdao shì fù zǐ liǎ.",
    "note": "酷似 + tân ngữ trực tiếp; 一看就知道.",
    "pair": "长相酷似"
   },
   {
    "promptLang": "vi",
    "prompt": "Nhãn hiệu của họ giống hệt nhãn hiệu của chúng tôi, người tiêu dùng khó tránh khỏi nhầm lẫn.",
    "answer": "他们的商标酷似我们的商标，消费者难免会混淆。",
    "answerPy": "Tāmen de shāngbiāo kùsì wǒmen de shāngbiāo, xiāofèizhě nánmiǎn huì hùnxiáo.",
    "note": "难免 + 会 + V; 混淆 (từ 33).",
    "pair": "酷似"
   }
  ]
 },
 {
  "n": 8,
  "zh": "起因",
  "py": "qǐyīn",
  "pos": "Danh từ",
  "vn": "nguyên nhân dẫn đến, nguồn cơn",
  "hv": "khởi nhân",
  "em": "🧨",
  "lesson": 1,
  "explain": [
   "Sách: （事件）发生的原因 — nguyên nhân khiến (một sự việc) xảy ra. 起 = khởi phát, 因 = nguyên nhân. Trong bài: ……的火爆，起因是…… — nguồn cơn của việc tiệm nổi đình nổi đám là …",
   "So với 原因 (nguyên nhân nói chung): 起因 nhấn cái “ngòi nổ” làm nổ ra một SỰ VIỆC cụ thể (vụ cãi nhau, vụ án, cuộc tranh cãi), hay dùng trong tin tức: 事件的起因, 纠纷的起因, 起因是…… / 起因于……. Tiếng Việt: “nguồn cơn”, “ngòi nổ”, “khởi nguồn”. Không dùng 起因 cho nguyên nhân khoa học chung chung (×感冒的起因 — nói 原因)."
  ],
  "usage": "Hay gặp: 事件的起因, 纠纷的起因, 起因是……, 起因于……, 查明起因. (từ mở rộng *)",
  "collo": [
   "事件的起因",
   "纠纷的起因",
   "起因于一句玩笑",
   "查明起因"
  ],
  "ex_zh": "“今日油条”早餐店的火爆，起因是这家店从商标到海报，都酷似手机资讯软件《今日头条》。",
  "ex_py": "“Jīnrì Yóutiáo” zǎocān diàn de huǒbào, qǐyīn shì zhè jiā diàn cóng shāngbiāo dào hǎibào, dōu kùsì shǒujī zīxùn ruǎnjiàn «Jīnrì Tóutiáo».",
  "ex_vn": "Tiệm ăn sáng “今日油条” nổi rần rần là vì từ nhãn hiệu đến áp phích đều giống hệt ứng dụng tin tức 《今日头条》.",
  "exList": [
   {
    "zh": "“今日油条”早餐店的火爆，起因是这家店从商标到海报，都酷似手机资讯软件《今日头条》。",
    "py": "“Jīnrì Yóutiáo” zǎocān diàn de huǒbào, qǐyīn shì zhè jiā diàn cóng shāngbiāo dào hǎibào, dōu kùsì shǒujī zīxùn ruǎnjiàn «Jīnrì Tóutiáo».",
    "vn": "Tiệm ăn sáng “今日油条” nổi rần rần là vì từ nhãn hiệu đến áp phích đều giống hệt ứng dụng tin tức 《今日头条》."
   },
   {
    "zh": "这场邻里纠纷的起因，不过是一棵长过了院墙的树。",
    "py": "Zhè chǎng línlǐ jiūfēn de qǐyīn, búguò shì yì kē cháng guò le yuàn qiáng de shù.",
    "vn": "Nguồn cơn của vụ tranh chấp hàng xóm này chẳng qua chỉ là một cái cây mọc vượt qua tường rào."
   },
   {
    "zh": "警方正在调查，尽快查明事故的起因。",
    "py": "Jǐngfāng zhèngzài diàochá, jǐnkuài chámíng shìgù de qǐyīn.",
    "vn": "Cảnh sát đang điều tra để sớm làm rõ nguyên nhân dẫn đến tai nạn."
   }
  ],
  "colloFull": [
   {
    "zh": "事件的起因",
    "py": "shìjiàn de qǐyīn",
    "vn": "nguồn cơn sự việc"
   },
   {
    "zh": "纠纷的起因",
    "py": "jiūfēn de qǐyīn",
    "vn": "nguyên nhân tranh chấp"
   },
   {
    "zh": "起因于一句玩笑",
    "py": "qǐyīn yú yí jù wánxiào",
    "vn": "bắt nguồn từ một câu đùa"
   },
   {
    "zh": "查明起因",
    "py": "chámíng qǐyīn",
    "vn": "làm rõ nguyên nhân"
   },
   {
    "zh": "起因很简单",
    "py": "qǐyīn hěn jiǎndān",
    "vn": "nguồn cơn rất đơn giản"
   }
  ],
  "patterns": [
   {
    "s": "事件 / 纠纷 + 的起因 + 是……",
    "m": "nguồn cơn của … là …"
   },
   {
    "s": "……起因于……",
    "m": "… bắt nguồn từ …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cuộc cãi vã của hai người bắt nguồn từ một câu đùa, thật khiến người ta dở khóc dở cười.",
    "answer": "两个人的争吵起因于一句玩笑，真让人哭笑不得。",
    "answerPy": "Liǎng ge rén de zhēngchǎo qǐyīn yú yí jù wánxiào, zhēn ràng rén kūxiào-bùdé.",
    "note": "Ôn 哭笑不得 (顶石 Bài 15); 起因于 + N.",
    "pair": "起因于"
   },
   {
    "promptLang": "vi",
    "prompt": "Phóng viên đi khắp nơi tìm hiểu, cuối cùng cũng làm rõ được nguồn cơn sự việc.",
    "answer": "记者四处打听，终于弄清楚了事件的起因。",
    "answerPy": "Jìzhě sìchù dǎting, zhōngyú nòng qīngchu le shìjiàn de qǐyīn.",
    "note": "弄清楚 = làm rõ; 四处 = khắp nơi.",
    "pair": "事件的起因"
   }
  ]
 },
 {
  "n": 9,
  "zh": "资讯",
  "py": "zīxùn",
  "pos": "Danh từ",
  "vn": "thông tin, tin tức",
  "hv": "tư tấn",
  "em": "📰",
  "lesson": 1,
  "explain": [
   "Sách: 信息 — thông tin. 资 = tư liệu, 讯 = tin tức (như 通讯, 简讯). Trong bài: 手机资讯软件 — ứng dụng tin tức trên điện thoại (Toutiao là ứng dụng tổng hợp tin tức).",
   "So với 信息: 资讯 hơi trang trọng, hay dùng trong lĩnh vực truyền thông, kinh doanh: 资讯平台, 财经资讯, 最新资讯, 资讯类APP. 信息 rộng hơn (信息技术, 个人信息, 发信息 — nhắn tin). Không nói ×发资讯 khi nhắn tin. Tiếng Việt: “tin tức, thông tin”; 资讯软件 = “app tin tức”."
  ],
  "usage": "Hay gặp: 资讯软件, 资讯平台, 最新资讯, 财经资讯, 获取资讯.",
  "collo": [
   "资讯软件",
   "最新资讯",
   "财经资讯",
   "获取资讯"
  ],
  "ex_zh": "“今日油条”早餐店的火爆，起因是这家店从商标到海报，都酷似手机资讯软件《今日头条》。",
  "ex_py": "“Jīnrì Yóutiáo” zǎocān diàn de huǒbào, qǐyīn shì zhè jiā diàn cóng shāngbiāo dào hǎibào, dōu kùsì shǒujī zīxùn ruǎnjiàn «Jīnrì Tóutiáo».",
  "ex_vn": "Tiệm ăn sáng “今日油条” nổi rần rần là vì từ nhãn hiệu đến áp phích đều giống hệt ứng dụng tin tức 《今日头条》.",
  "exList": [
   {
    "zh": "“今日油条”早餐店的火爆，起因是这家店从商标到海报，都酷似手机资讯软件《今日头条》。",
    "py": "“Jīnrì Yóutiáo” zǎocān diàn de huǒbào, qǐyīn shì zhè jiā diàn cóng shāngbiāo dào hǎibào, dōu kùsì shǒujī zīxùn ruǎnjiàn «Jīnrì Tóutiáo».",
    "vn": "Tiệm ăn sáng “今日油条” nổi rần rần là vì từ nhãn hiệu đến áp phích đều giống hệt ứng dụng tin tức 《今日头条》."
   },
   {
    "zh": "如今，年轻人获取资讯的主要渠道已经从报纸变成了手机。",
    "py": "Rújīn, niánqīngrén huòqǔ zīxùn de zhǔyào qúdào yǐjīng cóng bàozhǐ biànchéng le shǒujī.",
    "vn": "Ngày nay, kênh tiếp nhận tin tức chủ yếu của người trẻ đã chuyển từ báo giấy sang điện thoại."
   },
   {
    "zh": "这个平台每天推送大量财经资讯，可真正有用的并不多。",
    "py": "Zhège píngtái měitiān tuīsòng dàliàng cáijīng zīxùn, kě zhēnzhèng yǒuyòng de bìng bù duō.",
    "vn": "Nền tảng này mỗi ngày đẩy rất nhiều tin tài chính, nhưng thứ thật sự hữu ích thì không nhiều."
   }
  ],
  "colloFull": [
   {
    "zh": "资讯软件",
    "py": "zīxùn ruǎnjiàn",
    "vn": "ứng dụng tin tức"
   },
   {
    "zh": "最新资讯",
    "py": "zuìxīn zīxùn",
    "vn": "tin tức mới nhất"
   },
   {
    "zh": "财经资讯",
    "py": "cáijīng zīxùn",
    "vn": "tin tài chính"
   },
   {
    "zh": "获取资讯",
    "py": "huòqǔ zīxùn",
    "vn": "tiếp nhận thông tin"
   },
   {
    "zh": "资讯平台",
    "py": "zīxùn píngtái",
    "vn": "nền tảng tin tức"
   }
  ],
  "patterns": [
   {
    "s": "获取 / 推送 / 浏览 + 资讯",
    "m": "tiếp nhận / đẩy / xem tin tức"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thời đại bùng nổ thông tin, tin tức thật giả lẫn lộn, cần biết phân biệt.",
    "answer": "在信息爆炸的时代，资讯真假难辨，需要学会分辨。",
    "answerPy": "Zài xìnxī bàozhà de shídài, zīxùn zhēnjiǎ nán biàn, xūyào xuéhuì fēnbiàn.",
    "note": "信息 (nghĩa rộng) và 资讯 (tin tức) cùng xuất hiện; 真假难辨.",
    "pair": "资讯"
   },
   {
    "promptLang": "vi",
    "prompt": "Đọc tin tức mới nhất mỗi sáng đã thành thói quen của bố tôi.",
    "answer": "每天早上浏览最新资讯，已经成了我爸爸的习惯。",
    "answerPy": "Měitiān zǎoshang liúlǎn zuìxīn zīxùn, yǐjīng chéng le wǒ bàba de xíguàn.",
    "note": "浏览 + 资讯; câu chủ ngữ là cụm động từ.",
    "pair": "最新资讯"
   }
  ]
 },
 {
  "n": 10,
  "zh": "扑面而来",
  "py": "pūmiàn-érlái",
  "pos": "Thành ngữ",
  "vn": "ập thẳng vào mặt, ùa tới",
  "hv": "phác diện nhi lai",
  "em": "🌬️",
  "lesson": 1,
  "explain": [
   "Sách: 朝着你的方向过来 — hướng thẳng về phía bạn mà tới. 扑 = lao tới, ập vào; 面 = mặt. Nghĩa đen: gió, hương thơm, hơi nóng ập vào mặt (热浪扑面而来). Nghĩa bóng: một cảm giác, bầu không khí ùa tới mãnh liệt. Trong bài: 这扑面而来的熟悉感 — cảm giác quen thuộc ập thẳng vào mặt (vì tiệm quẩy quá giống Toutiao).",
   "Thường làm vị ngữ (一股香味扑面而来) hoặc định ngữ có 的 (扑面而来的春风 / 熟悉感). Chủ thể: 气息, 香味, 热浪, 冷风, 春风, 熟悉感, 压力. Văn viết, giàu hình ảnh. Tiếng Việt: “phả vào mặt”, “ùa tới”, “ập đến”."
  ],
  "usage": "Hay gặp: 一股……扑面而来, 扑面而来的 + 气息 / 香味 / 热浪 / 熟悉感.",
  "collo": [
   "热浪扑面而来",
   "香味扑面而来",
   "扑面而来的春风",
   "扑面而来的熟悉感"
  ],
  "ex_zh": "这扑面而来的熟悉感让人直呼：不管是口号还是菜单设计都有一股浓浓的“头条味儿”。",
  "ex_py": "Zhè pūmiàn'érlái de shúxīgǎn ràng rén zhíhū: bùguǎn shì kǒuhào háishi càidān shèjì dōu yǒu yì gǔ nóngnóng de “tóutiáo wèir”.",
  "ex_vn": "Cảm giác quen thuộc ập thẳng vào mặt ấy khiến người ta phải thốt lên: từ khẩu hiệu đến thiết kế thực đơn đều nồng nặc “mùi Toutiao”.",
  "exList": [
   {
    "zh": "这扑面而来的熟悉感让人直呼：不管是口号还是菜单设计都有一股浓浓的“头条味儿”。",
    "py": "Zhè pūmiàn'érlái de shúxīgǎn ràng rén zhíhū: bùguǎn shì kǒuhào háishi càidān shèjì dōu yǒu yì gǔ nóngnóng de “tóutiáo wèir”.",
    "vn": "Cảm giác quen thuộc ập thẳng vào mặt ấy khiến người ta phải thốt lên: từ khẩu hiệu đến thiết kế thực đơn đều nồng nặc “mùi Toutiao”."
   },
   {
    "zh": "一走出机场，一股热浪扑面而来，我这才意识到自己真的到了南方。",
    "py": "Yì zǒuchū jīchǎng, yì gǔ rèlàng pūmiàn'érlái, wǒ zhè cái yìshí dào zìjǐ zhēn de dào le nánfāng.",
    "vn": "Vừa bước ra khỏi sân bay, một luồng hơi nóng phả thẳng vào mặt, tôi mới nhận ra mình thật sự đã đến phương Nam."
   },
   {
    "zh": "走进这条老街，浓浓的历史气息扑面而来。",
    "py": "Zǒujìn zhè tiáo lǎojiē, nóngnóng de lìshǐ qìxī pūmiàn'érlái.",
    "vn": "Bước vào con phố cổ này, hơi thở lịch sử đậm đặc ùa tới."
   }
  ],
  "colloFull": [
   {
    "zh": "热浪扑面而来",
    "py": "rèlàng pūmiàn'érlái",
    "vn": "hơi nóng phả vào mặt"
   },
   {
    "zh": "香味扑面而来",
    "py": "xiāngwèi pūmiàn'érlái",
    "vn": "mùi thơm ùa tới"
   },
   {
    "zh": "扑面而来的春风",
    "py": "pūmiàn'érlái de chūnfēng",
    "vn": "gió xuân phả vào mặt"
   },
   {
    "zh": "扑面而来的熟悉感",
    "py": "pūmiàn'érlái de shúxīgǎn",
    "vn": "cảm giác quen thuộc ập tới"
   },
   {
    "zh": "历史气息扑面而来",
    "py": "lìshǐ qìxī pūmiàn'érlái",
    "vn": "hơi thở lịch sử ùa về"
   }
  ],
  "patterns": [
   {
    "s": "一股 + N + 扑面而来",
    "m": "một luồng … ập tới"
   },
   {
    "s": "扑面而来 + 的 + N",
    "m": "… ập thẳng vào mặt"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Vừa mở cửa bếp, mùi thơm của phở ùa tới, khiến người ta không nhịn được nuốt nước bọt.",
    "answer": "一打开厨房的门，河粉的香味就扑面而来，让人忍不住咽口水。",
    "answerPy": "Yì dǎkāi chúfáng de mén, héfěn de xiāngwèi jiù pūmiàn'érlái, ràng rén rěnbuzhù yàn kǒushuǐ.",
    "note": "一……就……; 忍不住 + V.",
    "pair": "扑面而来"
   },
   {
    "promptLang": "vi",
    "prompt": "Vừa mở bức thư cũ, những kỷ niệm thời sinh viên liền ùa về.",
    "answer": "刚打开那封旧信，大学时代的回忆就扑面而来。",
    "answerPy": "Gāng dǎkāi nà fēng jiù xìn, dàxué shídài de huíyì jiù pūmiàn'érlái.",
    "note": "Dùng nghĩa bóng: kỷ niệm ùa về.",
    "pair": "扑面而来"
   }
  ]
 },
 {
  "n": 11,
  "zh": "直呼",
  "py": "zhíhū",
  "pos": "Động từ",
  "vn": "thốt lên, kêu lên (thẳng)",
  "hv": "trực hô",
  "em": "📣",
  "lesson": 1,
  "explain": [
   "Sách giải nghĩa: 直接地说 — nói thẳng ra. Bảng từ của sách ghi 形 (tính từ), nhưng theo chính lời giải nghĩa và cách dùng (直呼过瘾, 直呼：……) thì đây là động từ — ở đây ghi “Động từ” cho học sinh dễ dùng đúng. Trong bài: 让人直呼：…… — khiến người ta phải thốt lên rằng … Đây cũng là điểm ngữ pháp 2 (直呼……).",
   "Nghĩa trong bài là cách nói báo mạng: phản ứng tự phát, bật ra ngay — hay đi với cảm thán: 直呼过瘾 (kêu đã quá), 直呼太难了, 直呼“看不懂”. Nghĩa cũ khác: 直呼其名 = gọi thẳng tên (không kèm chức danh — ở Trung Quốc như vậy là thiếu lễ phép với người trên). Tiếng Việt: “thốt lên”, “kêu trời”, “phải buột miệng”."
  ],
  "usage": "Hay gặp: 让人直呼……, 网友直呼……, 直呼过瘾, 直呼其名. (từ mở rộng *; sách ghi 形 — thực chất là động từ)",
  "collo": [
   "让人直呼",
   "网友直呼",
   "直呼过瘾",
   "直呼看不懂"
  ],
  "ex_zh": "这扑面而来的熟悉感让人直呼：不管是口号还是菜单设计都有一股浓浓的“头条味儿”。",
  "ex_py": "Zhè pūmiàn'érlái de shúxīgǎn ràng rén zhíhū: bùguǎn shì kǒuhào háishi càidān shèjì dōu yǒu yì gǔ nóngnóng de “tóutiáo wèir”.",
  "ex_vn": "Cảm giác quen thuộc ập thẳng vào mặt ấy khiến người ta phải thốt lên: từ khẩu hiệu đến thiết kế thực đơn đều nồng nặc “mùi Toutiao”.",
  "exList": [
   {
    "zh": "这扑面而来的熟悉感让人直呼：不管是口号还是菜单设计都有一股浓浓的“头条味儿”。",
    "py": "Zhè pūmiàn'érlái de shúxīgǎn ràng rén zhíhū: bùguǎn shì kǒuhào háishi càidān shèjì dōu yǒu yì gǔ nóngnóng de “tóutiáo wèir”.",
    "vn": "Cảm giác quen thuộc ập thẳng vào mặt ấy khiến người ta phải thốt lên: từ khẩu hiệu đến thiết kế thực đơn đều nồng nặc “mùi Toutiao”."
   },
   {
    "zh": "看到这份年终奖名单，不少员工直呼“不公平”。",
    "py": "Kàndào zhè fèn niánzhōngjiǎng míngdān, bùshǎo yuángōng zhíhū “bù gōngpíng”.",
    "vn": "Thấy danh sách thưởng cuối năm này, không ít nhân viên kêu lên “không công bằng”."
   },
   {
    "zh": "在中国，学生一般不会对老师直呼其名。",
    "py": "Zài Zhōngguó, xuésheng yìbān bú huì duì lǎoshī zhíhū qí míng.",
    "vn": "Ở Trung Quốc, học sinh thường không gọi thẳng tên thầy cô."
   }
  ],
  "colloFull": [
   {
    "zh": "让人直呼",
    "py": "ràng rén zhíhū",
    "vn": "khiến người ta thốt lên"
   },
   {
    "zh": "网友直呼",
    "py": "wǎngyǒu zhíhū",
    "vn": "cư dân mạng kêu lên"
   },
   {
    "zh": "直呼过瘾",
    "py": "zhíhū guòyǐn",
    "vn": "kêu đã quá"
   },
   {
    "zh": "直呼看不懂",
    "py": "zhíhū kàn bu dǒng",
    "vn": "kêu “không hiểu nổi”"
   },
   {
    "zh": "直呼其名",
    "py": "zhíhū qí míng",
    "vn": "gọi thẳng tên"
   }
  ],
  "patterns": [
   {
    "s": "让人 / 网友 + 直呼 + “……”",
    "m": "khiến người ta / cư dân mạng thốt lên “…”"
   },
   {
    "s": "直呼其名",
    "m": "gọi thẳng tên"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Món này cay đến mức khách ăn xong đều kêu lên “đã quá”.",
    "answer": "这道菜辣得客人吃完都直呼过瘾。",
    "answerPy": "Zhè dào cài là de kèrén chīwán dōu zhíhū guòyǐn.",
    "note": "V得 + bổ ngữ kết quả; 直呼过瘾.",
    "pair": "直呼过瘾"
   },
   {
    "promptLang": "vi",
    "prompt": "Xem xong giá nhà ở trung tâm, người trẻ chỉ biết thốt lên: mua không nổi!",
    "answer": "看完市中心的房价，年轻人只能直呼：买不起！",
    "answerPy": "Kànwán shì zhōngxīn de fángjià, niánqīngrén zhǐnéng zhíhū: mǎi bu qǐ!",
    "note": "直呼 + lời thốt ra; V不起.",
    "pair": "直呼"
   }
  ]
 },
 {
  "n": 12,
  "zh": "母公司",
  "py": "mǔgōngsī",
  "pos": "Danh từ",
  "vn": "công ty mẹ",
  "hv": "mẫu công ti",
  "em": "🏢",
  "lesson": 1,
  "explain": [
   "Sách: 有独立法人资格，拥有另一公司一定比例以上的股份并对其进行控股的公司 — công ty có tư cách pháp nhân độc lập, sở hữu cổ phần của một công ty khác trên một tỷ lệ nhất định và nắm quyền chi phối công ty đó. Trong bài: 《今日头条》的母公司字节跳动 — công ty mẹ của Toutiao là ByteDance.",
   "Trùng khít với tiếng Việt “công ty mẹ”; đối lập: 子公司 (công ty con). Cấu trúc: A + 是 + B + 的母公司 / B + 的母公司 + A. Thuật ngữ kinh tế – pháp luật, dùng trong văn viết và tin tức."
  ],
  "usage": "Hay gặp: ……的母公司, 母公司与子公司, 母公司控股. (từ mở rộng *)",
  "collo": [
   "……的母公司",
   "母公司与子公司",
   "母公司控股",
   "集团母公司"
  ],
  "ex_zh": "《今日头条》的母公司字节跳动作为中国第一梯队的互联网大厂，这种事情发生的概率可以说是微乎其微。",
  "ex_py": "«Jīnrì Tóutiáo» de mǔgōngsī Zìjié Tiàodòng zuòwéi Zhōngguó dì yì tīduì de hùliánwǎng dàchǎng, zhè zhǒng shìqing fāshēng de gàilǜ kěyǐ shuō shì wēihūqíwēi.",
  "ex_vn": "Công ty mẹ của 《今日头条》 là ByteDance — một “ông lớn” Internet thuộc nhóm hàng đầu Trung Quốc — chuyện như thế này xảy ra với họ có thể nói là cực kỳ hiếm.",
  "exList": [
   {
    "zh": "《今日头条》的母公司字节跳动作为中国第一梯队的互联网大厂，这种事情发生的概率可以说是微乎其微。",
    "py": "«Jīnrì Tóutiáo» de mǔgōngsī Zìjié Tiàodòng zuòwéi Zhōngguó dì yì tīduì de hùliánwǎng dàchǎng, zhè zhǒng shìqing fāshēng de gàilǜ kěyǐ shuō shì wēihūqíwēi.",
    "vn": "Công ty mẹ của 《今日头条》 là ByteDance — một “ông lớn” Internet thuộc nhóm hàng đầu Trung Quốc — chuyện như thế này xảy ra với họ có thể nói là cực kỳ hiếm."
   },
   {
    "zh": "子公司出了质量问题，母公司也难逃责任。",
    "py": "Zǐgōngsī chū le zhìliàng wèntí, mǔgōngsī yě nán táo zérèn.",
    "vn": "Công ty con có vấn đề chất lượng, công ty mẹ cũng khó thoát trách nhiệm."
   },
   {
    "zh": "很多消费者并不知道，这几个看似互相竞争的品牌其实属于同一家母公司。",
    "py": "Hěn duō xiāofèizhě bìng bù zhīdao, zhè jǐ ge kànsì hùxiāng jìngzhēng de pǐnpái qíshí shǔyú tóngyī jiā mǔgōngsī.",
    "vn": "Nhiều người tiêu dùng không hề biết mấy thương hiệu tưởng như cạnh tranh nhau này thật ra thuộc cùng một công ty mẹ. (Ôn 看似 — 顶石 Bài 12, 15)"
   }
  ],
  "colloFull": [
   {
    "zh": "……的母公司",
    "py": "…… de mǔgōngsī",
    "vn": "công ty mẹ của …"
   },
   {
    "zh": "母公司与子公司",
    "py": "mǔgōngsī yǔ zǐgōngsī",
    "vn": "công ty mẹ và công ty con"
   },
   {
    "zh": "母公司控股",
    "py": "mǔgōngsī kònggǔ",
    "vn": "công ty mẹ nắm cổ phần chi phối"
   },
   {
    "zh": "集团母公司",
    "py": "jítuán mǔgōngsī",
    "vn": "công ty mẹ của tập đoàn"
   },
   {
    "zh": "海外母公司",
    "py": "hǎiwài mǔgōngsī",
    "vn": "công ty mẹ ở nước ngoài"
   }
  ],
  "patterns": [
   {
    "s": "A + 是 + B + 的母公司",
    "m": "A là công ty mẹ của B"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Công ty mẹ đặt ở Singapore, còn công ty con phụ trách thị trường Việt Nam.",
    "answer": "母公司设在新加坡，子公司则负责越南市场。",
    "answerPy": "Mǔgōngsī shè zài Xīnjiāpō, zǐgōngsī zé fùzé Yuènán shìchǎng.",
    "note": "则 (văn viết) nối hai vế đối nhau; 设在 = đặt tại.",
    "pair": "母公司"
   },
   {
    "promptLang": "vi",
    "prompt": "Đã là công ty mẹ thì lẽ ra phải chịu trách nhiệm đến cùng.",
    "answer": "既然是母公司，就理应负责到底。",
    "answerPy": "Jìrán shì mǔgōngsī, jiù lǐyīng fùzé dàodǐ.",
    "note": "既然……就……; 理应 (từ 45).",
    "pair": "母公司"
   }
  ]
 },
 {
  "n": 13,
  "zh": "梯队",
  "py": "tīduì",
  "pos": "Danh từ",
  "vn": "nhóm, tốp (theo thứ bậc); lứa kế cận",
  "hv": "thê đội",
  "em": "🪜",
  "lesson": 1,
  "explain": [
   "Sách: 不同层级的阵营团队 — các nhóm, đội ngũ ở những tầng bậc khác nhau. 梯 = cái thang (bậc thang), 队 = đội. Gốc là thuật ngữ quân sự (thê đội); nay dùng để xếp hạng: 第一梯队 = nhóm dẫn đầu, tốp đầu. Trong bài: 中国第一梯队的互联网大厂 — ông lớn Internet thuộc tốp đầu Trung Quốc.",
   "Hay dùng trong kinh tế, thể thao: 第一 / 第二梯队, 人才梯队 (đội ngũ kế cận nhiều lứa), 进入第一梯队. Tiếng Việt: “tốp đầu”, “nhóm dẫn đầu”, “lứa”. Hán Việt “thê đội” chỉ còn dùng trong quân sự."
  ],
  "usage": "Hay gặp: 第一梯队, 进入第一梯队, 人才梯队, 梯队建设. (từ mở rộng *)",
  "collo": [
   "第一梯队",
   "进入第一梯队",
   "人才梯队",
   "第二梯队"
  ],
  "ex_zh": "《今日头条》的母公司字节跳动作为中国第一梯队的互联网大厂，这种事情发生的概率可以说是微乎其微。",
  "ex_py": "«Jīnrì Tóutiáo» de mǔgōngsī Zìjié Tiàodòng zuòwéi Zhōngguó dì yì tīduì de hùliánwǎng dàchǎng, zhè zhǒng shìqing fāshēng de gàilǜ kěyǐ shuō shì wēihūqíwēi.",
  "ex_vn": "Công ty mẹ của 《今日头条》 là ByteDance — một “ông lớn” Internet thuộc nhóm hàng đầu Trung Quốc — chuyện như thế này xảy ra với họ có thể nói là cực kỳ hiếm.",
  "exList": [
   {
    "zh": "《今日头条》的母公司字节跳动作为中国第一梯队的互联网大厂，这种事情发生的概率可以说是微乎其微。",
    "py": "«Jīnrì Tóutiáo» de mǔgōngsī Zìjié Tiàodòng zuòwéi Zhōngguó dì yì tīduì de hùliánwǎng dàchǎng, zhè zhǒng shìqing fāshēng de gàilǜ kěyǐ shuō shì wēihūqíwēi.",
    "vn": "Công ty mẹ của 《今日头条》 là ByteDance — một “ông lớn” Internet thuộc nhóm hàng đầu Trung Quốc — chuyện như thế này xảy ra với họ có thể nói là cực kỳ hiếm."
   },
   {
    "zh": "经过十年的努力，这所大学终于进入了全国高校的第一梯队。",
    "py": "Jīngguò shí nián de nǔlì, zhè suǒ dàxué zhōngyú jìnrù le quánguó gāoxiào de dì yì tīduì.",
    "vn": "Sau mười năm nỗ lực, trường đại học này cuối cùng đã lọt vào tốp đầu các trường đại học cả nước."
   },
   {
    "zh": "一个企业要长久发展，就得重视人才梯队的建设。",
    "py": "Yí ge qǐyè yào chángjiǔ fāzhǎn, jiù děi zhòngshì réncái tīduì de jiànshè.",
    "vn": "Một doanh nghiệp muốn phát triển lâu dài thì phải coi trọng việc xây dựng đội ngũ nhân tài kế cận."
   }
  ],
  "colloFull": [
   {
    "zh": "第一梯队",
    "py": "dì yì tīduì",
    "vn": "tốp dẫn đầu"
   },
   {
    "zh": "进入第一梯队",
    "py": "jìnrù dì yì tīduì",
    "vn": "lọt vào tốp đầu"
   },
   {
    "zh": "人才梯队",
    "py": "réncái tīduì",
    "vn": "đội ngũ nhân tài kế cận"
   },
   {
    "zh": "第二梯队",
    "py": "dì èr tīduì",
    "vn": "nhóm thứ hai"
   },
   {
    "zh": "梯队建设",
    "py": "tīduì jiànshè",
    "vn": "xây dựng lực lượng kế cận"
   }
  ],
  "patterns": [
   {
    "s": "第一 / 第二 + 梯队",
    "m": "tốp đầu / tốp hai"
   },
   {
    "s": "进入 / 跻身 + 第一梯队",
    "m": "lọt vào tốp đầu"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đội tuyển nữ của họ thuộc tốp đầu thế giới, giành huy chương là chuyện bình thường.",
    "answer": "她们的女队属于世界第一梯队，拿奖牌是常有的事。",
    "answerPy": "Tāmen de nǚ duì shǔyú shìjiè dì yì tīduì, ná jiǎngpái shì cháng yǒude shì.",
    "note": "常有的事 = chuyện thường; 属于 + nhóm.",
    "pair": "第一梯队"
   },
   {
    "promptLang": "vi",
    "prompt": "Muốn lọt vào tốp đầu, chỉ dựa vào bắt chước là không đủ.",
    "answer": "想进入第一梯队，光靠模仿是不够的。",
    "answerPy": "Xiǎng jìnrù dì yì tīduì, guāng kào mófǎng shì bú gòu de.",
    "note": "光靠……是不够的 = chỉ dựa vào … thì không đủ.",
    "pair": "进入第一梯队"
   }
  ]
 },
 {
  "n": 14,
  "zh": "概率",
  "py": "gàilǜ",
  "pos": "Danh từ",
  "vn": "xác suất, khả năng xảy ra",
  "hv": "khái suất",
  "em": "🎲",
  "lesson": 1,
  "explain": [
   "Sách: 发生的可能性 — khả năng xảy ra. Thuật ngữ toán học (xác suất), nay dùng rộng trong đời sống: 概率很大 / 很小. Trong bài: 这种事情发生的概率可以说是微乎其微 — xác suất chuyện này xảy ra gần như bằng không.",
   "Chú ý đọc lǜ (率 trong 效率, 概率, 频率 đọc lǜ; trong 率领, 坦率 đọc shuài). Hay đi với: 概率 + 大 / 小 / 高 / 低, 发生的概率, 中奖概率, 大概率 (khẩu ngữ mạng: “nhiều khả năng”). Tiếng Việt: “xác suất”, “khả năng”. Đừng nhầm với 大概 (có lẽ)."
  ],
  "usage": "Hay gặp: 概率很大 / 很小, 发生的概率, 中奖概率, 小概率事件, 大概率会…….",
  "collo": [
   "发生的概率",
   "中奖概率",
   "小概率事件",
   "概率极低"
  ],
  "ex_zh": "《今日头条》的母公司字节跳动作为中国第一梯队的互联网大厂，这种事情发生的概率可以说是微乎其微。",
  "ex_py": "«Jīnrì Tóutiáo» de mǔgōngsī Zìjié Tiàodòng zuòwéi Zhōngguó dì yì tīduì de hùliánwǎng dàchǎng, zhè zhǒng shìqing fāshēng de gàilǜ kěyǐ shuō shì wēihūqíwēi.",
  "ex_vn": "Công ty mẹ của 《今日头条》 là ByteDance — một “ông lớn” Internet thuộc nhóm hàng đầu Trung Quốc — chuyện như thế này xảy ra với họ có thể nói là cực kỳ hiếm.",
  "exList": [
   {
    "zh": "《今日头条》的母公司字节跳动作为中国第一梯队的互联网大厂，这种事情发生的概率可以说是微乎其微。",
    "py": "«Jīnrì Tóutiáo» de mǔgōngsī Zìjié Tiàodòng zuòwéi Zhōngguó dì yì tīduì de hùliánwǎng dàchǎng, zhè zhǒng shìqing fāshēng de gàilǜ kěyǐ shuō shì wēihūqíwēi.",
    "vn": "Công ty mẹ của 《今日头条》 là ByteDance — một “ông lớn” Internet thuộc nhóm hàng đầu Trung Quốc — chuyện như thế này xảy ra với họ có thể nói là cực kỳ hiếm."
   },
   {
    "zh": "彩票的中奖概率那么低，你天天买也白白浪费钱。",
    "py": "Cǎipiào de zhòngjiǎng gàilǜ nàme dī, nǐ tiāntiān mǎi yě báibái làngfèi qián.",
    "vn": "Xác suất trúng xổ số thấp như vậy, cậu ngày nào cũng mua cũng chỉ phí tiền vô ích. (Ôn 白白 — 顶石 Bài 6)"
   },
   {
    "zh": "坐飞机出事的概率，其实比坐汽车小得多。",
    "py": "Zuò fēijī chū shì de gàilǜ, qíshí bǐ zuò qìchē xiǎo de duō.",
    "vn": "Xác suất gặp nạn khi đi máy bay thật ra nhỏ hơn đi ô tô nhiều."
   }
  ],
  "colloFull": [
   {
    "zh": "发生的概率",
    "py": "fāshēng de gàilǜ",
    "vn": "xác suất xảy ra"
   },
   {
    "zh": "中奖概率",
    "py": "zhòngjiǎng gàilǜ",
    "vn": "xác suất trúng thưởng"
   },
   {
    "zh": "小概率事件",
    "py": "xiǎo gàilǜ shìjiàn",
    "vn": "sự kiện xác suất thấp"
   },
   {
    "zh": "概率极低",
    "py": "gàilǜ jí dī",
    "vn": "khả năng cực thấp"
   },
   {
    "zh": "大概率会下雨",
    "py": "dà gàilǜ huì xiàyǔ",
    "vn": "nhiều khả năng sẽ mưa"
   }
  ],
  "patterns": [
   {
    "s": "……的概率 + 很大 / 很小 / 极低",
    "m": "khả năng … lớn / nhỏ / cực thấp"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Một cửa hàng nhỏ thắng kiện công ty lớn, khả năng ấy tuy nhỏ nhưng không phải không có.",
    "answer": "小店打赢大公司的官司，这种概率虽然小，但也不是没有。",
    "answerPy": "Xiǎodiàn dǎyíng dà gōngsī de guānsi, zhè zhǒng gàilǜ suīrán xiǎo, dàn yě bú shì méiyǒu.",
    "note": "打赢官司 = thắng kiện; 不是没有 = không phải là không có.",
    "pair": "概率"
   },
   {
    "promptLang": "vi",
    "prompt": "Theo dự báo, chiều nay nhiều khả năng sẽ có mưa to, ra ngoài nhớ mang ô.",
    "answer": "根据预报，今天下午大概率会下大雨，出门记得带伞。",
    "answerPy": "Gēnjù yùbào, jīntiān xiàwǔ dà gàilǜ huì xià dàyǔ, chūmén jìde dài sǎn.",
    "note": "大概率 + 会 + V (khẩu ngữ hiện đại).",
    "pair": "大概率"
   }
  ]
 },
 {
  "n": 15,
  "zh": "任",
  "py": "rèn",
  "pos": "Liên từ",
  "vn": "bất kể, dù (ai / gì / thế nào)",
  "hv": "nhậm",
  "em": "🔁",
  "lesson": 1,
  "explain": [
   "Sách: 不论；无论 — bất kể. Sách cho ví dụ: 东西放在这里，任什么也短不了 (đồ để ở đây, bất kể thứ gì cũng không mất được) | 任谁也不准乱动这里的东西 (bất kể ai cũng không được động lung tung vào đồ ở đây). Trong bài: 任谁也不会这么明目张胆地模仿和盗版 — bất kể là ai cũng không dám nhái trắng trợn đến thế.",
   "Dùng trong khung 任 + đại từ nghi vấn (谁 / 什么 / 怎么 / 多…) + 也 / 都 — đây là điểm ngữ pháp 3 (任……也). Sắc thái hơi khẩu ngữ, mạnh và dứt khoát hơn 无论……都. 任 còn là động từ “mặc cho, để mặc” (任人宰割 — 顶石 Bài 10; 任其发展) — đừng lẫn hai nghĩa. Hán Việt “nhậm” (nhậm chức) không giúp gì ở nghĩa này."
  ],
  "usage": "Hay gặp: 任谁也……, 任什么也……, 任你怎么说也……, 任凭…….",
  "collo": [
   "任谁也不信",
   "任什么也不怕",
   "任你怎么劝",
   "任他多聪明"
  ],
  "ex_zh": "一来《今日头条》早已声名在外，任谁也不会这么明目张胆地模仿和盗版。",
  "ex_py": "Yìlái «Jīnrì Tóutiáo» zǎoyǐ shēngmíng-zàiwài, rèn shéi yě bú huì zhème míngmù-zhāngdǎn de mófǎng hé dàobǎn.",
  "ex_vn": "Một là 《今日头条》 đã nổi tiếng từ lâu, ai cũng không dám nhái và sao chép trắng trợn đến thế.",
  "exList": [
   {
    "zh": "一来《今日头条》早已声名在外，任谁也不会这么明目张胆地模仿和盗版。",
    "py": "Yìlái «Jīnrì Tóutiáo» zǎoyǐ shēngmíng-zàiwài, rèn shéi yě bú huì zhème míngmù-zhāngdǎn de mófǎng hé dàobǎn.",
    "vn": "Một là 《今日头条》 đã nổi tiếng từ lâu, ai cũng không dám nhái và sao chép trắng trợn đến thế."
   },
   {
    "zh": "东西放在这里，任什么也短不了。",
    "py": "Dōngxi fàngzài zhèli, rèn shénme yě duǎn bu liǎo.",
    "vn": "Đồ để ở đây thì thứ gì cũng không mất được. (ví dụ trong bảng từ của sách)"
   },
   {
    "zh": "这么大的雨，任谁也不想出门。",
    "py": "Zhème dà de yǔ, rèn shéi yě bù xiǎng chūmén.",
    "vn": "Mưa to thế này, ai cũng chẳng muốn ra khỏi nhà."
   }
  ],
  "colloFull": [
   {
    "zh": "任谁也不信",
    "py": "rèn shéi yě bú xìn",
    "vn": "ai cũng không tin"
   },
   {
    "zh": "任什么也不怕",
    "py": "rèn shénme yě bú pà",
    "vn": "chẳng sợ gì cả"
   },
   {
    "zh": "任你怎么劝",
    "py": "rèn nǐ zěnme quàn",
    "vn": "dù cậu khuyên thế nào"
   },
   {
    "zh": "任他多聪明",
    "py": "rèn tā duō cōngming",
    "vn": "dù nó thông minh đến đâu"
   },
   {
    "zh": "任谁都知道",
    "py": "rèn shéi dōu zhīdao",
    "vn": "ai cũng biết"
   }
  ],
  "patterns": [
   {
    "s": "任 + 谁 / 什么 / 怎么 + 也 / 都 + V",
    "m": "bất kể ai / gì / thế nào … cũng …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chứng cứ đã rành rành ra đó, dù anh ta có khéo nói đến đâu cũng không cãi được.",
    "answer": "证据都明摆着，任他再会说也狡辩不了。",
    "answerPy": "Zhèngjù dōu míngbǎizhe, rèn tā zài huì shuō yě jiǎobiàn bù liǎo.",
    "note": "任 + S + 再 + Adj + 也……; 明摆着 (từ 32).",
    "pair": "任"
   },
   {
    "promptLang": "vi",
    "prompt": "Một lời hứa suông như vậy, ai nghe cũng thấy khó tin.",
    "answer": "这样空口无凭的承诺，任谁听了都觉得难以相信。",
    "answerPy": "Zhèyàng kōngkǒu-wúpíng de chéngnuò, rèn shéi tīng le dōu juéde nányǐ xiāngxìn.",
    "note": "任谁 + V了 + 都……; 空口无凭 = hứa suông không bằng chứng.",
    "pair": "任谁"
   }
  ]
 },
 {
  "n": 16,
  "zh": "万万",
  "py": "wànwàn",
  "pos": "Phó từ",
  "vn": "tuyệt đối (không); không thể nào",
  "hv": "vạn vạn",
  "em": "🚫",
  "lesson": 1,
  "explain": [
   "Sách: 绝对；无论如何（用于否定式）— tuyệt đối; dù thế nào (dùng trong câu PHỦ ĐỊNH). Sách cho hai cụm: 万万没有想到 (có nằm mơ cũng không ngờ) | 万万不可粗心大意 (tuyệt đối không được cẩu thả). Trong bài: 万万没想到一家餐饮连锁店居然“碰瓷营销”到互联网企业的头上 — không thể ngờ nổi.",
   "Luôn đứng trước 不 / 没: 万万不可 / 万万不能 / 万万没想到. Phân biệt với 千万: 千万 dùng cho lời DẶN DÒ, cầu khiến (千万别忘了 — nhớ đừng quên nhé), không dùng với 没想到; 万万 mạnh hơn, trang trọng hơn và dùng được cho cả nhận định (万万没想到, 万万不能). Câu trong 趁热打铁 二: 没有钱是万万不能的. (Xem bài phân biệt 万万 — 千万.)"
  ],
  "usage": "Hay gặp: 万万没想到, 万万不可, 万万不能, 万万使不得.",
  "collo": [
   "万万没想到",
   "万万不可",
   "万万不能",
   "万万使不得"
  ],
  "ex_zh": "二来这样的跨行业模仿，《今日头条》也是被打了个措手不及，万万没想到一家餐饮连锁店居然“碰瓷营销”到互联网企业的头上！",
  "ex_py": "Èrlái zhèyàng de kuà hángyè mófǎng, «Jīnrì Tóutiáo» yě shì bèi dǎ le gè cuòshǒu-bùjí, wànwàn méi xiǎngdào yì jiā cānyǐn liánsuǒdiàn jūrán “pèngcí yíngxiāo” dào hùliánwǎng qǐyè de tóu shàng!",
  "ex_vn": "Hai là kiểu bắt chước xuyên ngành này khiến 《今日头条》 trở tay không kịp — không thể ngờ một chuỗi cửa hàng ăn uống lại dám “ăn vạ để tiếp thị” lên đầu một doanh nghiệp Internet!",
  "exList": [
   {
    "zh": "二来这样的跨行业模仿，《今日头条》也是被打了个措手不及，万万没想到一家餐饮连锁店居然“碰瓷营销”到互联网企业的头上！",
    "py": "Èrlái zhèyàng de kuà hángyè mófǎng, «Jīnrì Tóutiáo» yě shì bèi dǎ le gè cuòshǒu-bùjí, wànwàn méi xiǎngdào yì jiā cānyǐn liánsuǒdiàn jūrán “pèngcí yíngxiāo” dào hùliánwǎng qǐyè de tóu shàng!",
    "vn": "Hai là kiểu bắt chước xuyên ngành này khiến 《今日头条》 trở tay không kịp — không thể ngờ một chuỗi cửa hàng ăn uống lại dám “ăn vạ để tiếp thị” lên đầu một doanh nghiệp Internet!"
   },
   {
    "zh": "开车时万万不可看手机，一秒钟的分心就可能酿成大祸。",
    "py": "Kāichē shí wànwàn bùkě kàn shǒujī, yì miǎozhōng de fēnxīn jiù kěnéng niàng chéng dà huò.",
    "vn": "Lái xe tuyệt đối không được xem điện thoại, một giây lơ đễnh cũng có thể gây ra hoạ lớn."
   },
   {
    "zh": "我万万没想到，当年那个最调皮的学生，如今成了一名大学教授。",
    "py": "Wǒ wànwàn méi xiǎngdào, dāngnián nàge zuì tiáopí de xuésheng, rújīn chéng le yì míng dàxué jiàoshòu.",
    "vn": "Tôi không thể ngờ cậu học trò nghịch nhất năm ấy nay đã thành giáo sư đại học."
   }
  ],
  "colloFull": [
   {
    "zh": "万万没想到",
    "py": "wànwàn méi xiǎngdào",
    "vn": "không thể ngờ được"
   },
   {
    "zh": "万万不可",
    "py": "wànwàn bùkě",
    "vn": "tuyệt đối không được"
   },
   {
    "zh": "万万不能",
    "py": "wànwàn bù néng",
    "vn": "tuyệt đối không thể"
   },
   {
    "zh": "万万使不得",
    "py": "wànwàn shǐ bù de",
    "vn": "tuyệt đối không được làm thế"
   },
   {
    "zh": "万万不敢",
    "py": "wànwàn bù gǎn",
    "vn": "tuyệt đối không dám"
   }
  ],
  "patterns": [
   {
    "s": "万万 + 没想到 / 不可 / 不能 + V",
    "m": "không ngờ / tuyệt đối không được …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hợp đồng chưa đọc kỹ thì tuyệt đối không được ký.",
    "answer": "合同没看清楚之前，万万不能签字。",
    "answerPy": "Hétong méi kàn qīngchu zhīqián, wànwàn bù néng qiānzì.",
    "note": "万万不能 + V; ……之前.",
    "pair": "万万不能"
   },
   {
    "promptLang": "vi",
    "prompt": "Không ngờ tôi chỉ đặt tên cho vui mà lại bị người ta kiện ra toà.",
    "answer": "万万没想到，我起个名字只是为了好玩，却被人告上了法庭。",
    "answerPy": "Wànwàn méi xiǎngdào, wǒ qǐ gè míngzi zhǐshì wèile hǎowán, què bèi rén gàoshàng le fǎtíng.",
    "note": "万万没想到 + sự việc ngoài ý muốn; 起名字.",
    "pair": "万万没想到"
   }
  ]
 },
 {
  "n": 17,
  "zh": "碰瓷",
  "py": "pèngcí",
  "pos": "Động từ",
  "vn": "ăn vạ (để tống tiền); “ké” danh tiếng",
  "hv": "bính từ",
  "em": "🏺",
  "lesson": 1,
  "explain": [
   "Sách: 指故意让人弄坏自己的东西或伤到自己，借机讹诈 — cố tình để người khác làm hỏng đồ của mình hoặc va vào mình, rồi nhân cơ hội tống tiền. Gốc: kẻ gian ôm đồ sứ (瓷) rởm đi đường, cố tình va (碰) vào người khác cho vỡ rồi bắt đền. Ngày nay hay gặp: lao vào xe ô tô rồi nằm ăn vạ.",
   "Nghĩa mở rộng trên mạng: cố tình gắn tên mình với người / thương hiệu nổi tiếng để được chú ý. Trong bài: “碰瓷营销”到互联网企业的头上 — “tiếp thị kiểu ăn vạ”, tức cố ý dính vào thương hiệu lớn để nổi. Tiếng Việt: “ăn vạ”, “giả va chạm để tống tiền”; nghĩa mạng ≈ “ké fame”. Hán Việt “bính từ” không dùng."
  ],
  "usage": "Hay gặp: 碰瓷党 (bọn ăn vạ), 碰瓷营销, 被人碰瓷, 碰瓷名人. (từ mở rộng *)",
  "collo": [
   "碰瓷营销",
   "被人碰瓷",
   "碰瓷党",
   "故意碰瓷"
  ],
  "ex_zh": "二来这样的跨行业模仿，《今日头条》也是被打了个措手不及，万万没想到一家餐饮连锁店居然“碰瓷营销”到互联网企业的头上！",
  "ex_py": "Èrlái zhèyàng de kuà hángyè mófǎng, «Jīnrì Tóutiáo» yě shì bèi dǎ le gè cuòshǒu-bùjí, wànwàn méi xiǎngdào yì jiā cānyǐn liánsuǒdiàn jūrán “pèngcí yíngxiāo” dào hùliánwǎng qǐyè de tóu shàng!",
  "ex_vn": "Hai là kiểu bắt chước xuyên ngành này khiến 《今日头条》 trở tay không kịp — không thể ngờ một chuỗi cửa hàng ăn uống lại dám “ăn vạ để tiếp thị” lên đầu một doanh nghiệp Internet!",
  "exList": [
   {
    "zh": "二来这样的跨行业模仿，《今日头条》也是被打了个措手不及，万万没想到一家餐饮连锁店居然“碰瓷营销”到互联网企业的头上！",
    "py": "Èrlái zhèyàng de kuà hángyè mófǎng, «Jīnrì Tóutiáo» yě shì bèi dǎ le gè cuòshǒu-bùjí, wànwàn méi xiǎngdào yì jiā cānyǐn liánsuǒdiàn jūrán “pèngcí yíngxiāo” dào hùliánwǎng qǐyè de tóu shàng!",
    "vn": "Hai là kiểu bắt chước xuyên ngành này khiến 《今日头条》 trở tay không kịp — không thể ngờ một chuỗi cửa hàng ăn uống lại dám “ăn vạ để tiếp thị” lên đầu một doanh nghiệp Internet!"
   },
   {
    "zh": "幸亏车上装了行车记录仪，那个故意碰瓷的人才没能得逞。",
    "py": "Xìngkuī chē shàng zhuāng le xíngchē jìlùyí, nàge gùyì pèngcí de réncái méi néng déchěng.",
    "vn": "May mà xe có lắp camera hành trình, kẻ cố tình ăn vạ kia mới không thực hiện được trò bẩn."
   },
   {
    "zh": "有些小网红专门碰瓷明星，靠制造话题来吸引粉丝。",
    "py": "Yǒuxiē xiǎo wǎnghóng zhuānmén pèngcí míngxīng, kào zhìzào huàtí lái xīyǐn fěnsī.",
    "vn": "Có những “người nổi tiếng mạng” cỡ nhỏ chuyên ké tên ngôi sao, tạo chủ đề để hút người theo dõi."
   }
  ],
  "colloFull": [
   {
    "zh": "碰瓷营销",
    "py": "pèngcí yíngxiāo",
    "vn": "tiếp thị kiểu ăn vạ, ké danh"
   },
   {
    "zh": "被人碰瓷",
    "py": "bèi rén pèngcí",
    "vn": "bị người ta ăn vạ"
   },
   {
    "zh": "碰瓷党",
    "py": "pèngcí dǎng",
    "vn": "bọn chuyên ăn vạ"
   },
   {
    "zh": "故意碰瓷",
    "py": "gùyì pèngcí",
    "vn": "cố tình ăn vạ"
   },
   {
    "zh": "碰瓷大牌",
    "py": "pèngcí dàpái",
    "vn": "ké tên thương hiệu lớn"
   }
  ],
  "patterns": [
   {
    "s": "被（人）碰瓷",
    "m": "bị ăn vạ"
   },
   {
    "s": "碰瓷 + 名人 / 大牌",
    "m": "ké tên người nổi tiếng / thương hiệu lớn"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bị ăn vạ thì đừng hoảng, trước hết hãy báo cảnh sát và giữ lại chứng cứ.",
    "answer": "遇到被人碰瓷，先别慌，首先要报警并保留证据。",
    "answerPy": "Yùdào bèi rén pèngcí, xiān bié huāng, shǒuxiān yào bàojǐng bìng bǎoliú zhèngjù.",
    "note": "首先 + V; 保留证据 = giữ chứng cứ.",
    "pair": "被人碰瓷"
   },
   {
    "promptLang": "vi",
    "prompt": "Kiểu “ké danh” này tuy có thể nổi nhất thời nhưng hậu hoạ khôn lường.",
    "answer": "这种碰瓷式的营销虽然能火一时，却后患无穷。",
    "answerPy": "Zhè zhǒng pèngcí shì de yíngxiāo suīrán néng huǒ yìshí, què hòuhuàn wúqióng.",
    "note": "Ôn 后患无穷 (顶石 Bài 13); 火一时 = nổi nhất thời.",
    "pair": "碰瓷"
   }
  ]
 },
 {
  "n": 18,
  "zh": "营销",
  "py": "yíngxiāo",
  "pos": "Động từ",
  "vn": "tiếp thị, marketing",
  "hv": "doanh tiêu",
  "em": "📢",
  "lesson": 1,
  "explain": [
   "Sách: 经营销售 — kinh doanh và tiêu thụ. Lưu ý: bảng từ của sách in nhầm pinyin thành xiāoshòu (là pinyin của 销售); đúng phải là yíngxiāo. Trong bài: “碰瓷营销” — kiểu tiếp thị ăn vạ, cố tình bám vào thương hiệu lớn.",
   "Thường làm danh từ / định ngữ: 营销策略, 营销手段, 网络营销, 饥饿营销 (tiếp thị “gây đói” — cố tình khan hàng), 事件营销. Phân biệt: 销售 = bán hàng (hành động bán); 营销 = toàn bộ hoạt động quảng bá, định vị, bán sản phẩm — tức “marketing”. Hán Việt “doanh tiêu” không dùng."
  ],
  "usage": "Hay gặp: 营销策略, 营销手段, 网络营销, 饥饿营销, 碰瓷营销. Đọc yíngxiāo (sách in nhầm xiāoshòu). (từ mở rộng *)",
  "collo": [
   "营销策略",
   "网络营销",
   "饥饿营销",
   "营销手段"
  ],
  "ex_zh": "二来这样的跨行业模仿，《今日头条》也是被打了个措手不及，万万没想到一家餐饮连锁店居然“碰瓷营销”到互联网企业的头上！",
  "ex_py": "Èrlái zhèyàng de kuà hángyè mófǎng, «Jīnrì Tóutiáo» yě shì bèi dǎ le gè cuòshǒu-bùjí, wànwàn méi xiǎngdào yì jiā cānyǐn liánsuǒdiàn jūrán “pèngcí yíngxiāo” dào hùliánwǎng qǐyè de tóu shàng!",
  "ex_vn": "Hai là kiểu bắt chước xuyên ngành này khiến 《今日头条》 trở tay không kịp — không thể ngờ một chuỗi cửa hàng ăn uống lại dám “ăn vạ để tiếp thị” lên đầu một doanh nghiệp Internet!",
  "exList": [
   {
    "zh": "二来这样的跨行业模仿，《今日头条》也是被打了个措手不及，万万没想到一家餐饮连锁店居然“碰瓷营销”到互联网企业的头上！",
    "py": "Èrlái zhèyàng de kuà hángyè mófǎng, «Jīnrì Tóutiáo» yě shì bèi dǎ le gè cuòshǒu-bùjí, wànwàn méi xiǎngdào yì jiā cānyǐn liánsuǒdiàn jūrán “pèngcí yíngxiāo” dào hùliánwǎng qǐyè de tóu shàng!",
    "vn": "Hai là kiểu bắt chước xuyên ngành này khiến 《今日头条》 trở tay không kịp — không thể ngờ một chuỗi cửa hàng ăn uống lại dám “ăn vạ để tiếp thị” lên đầu một doanh nghiệp Internet!"
   },
   {
    "zh": "这款手机故意限量发售，明显是饥饿营销的手段。",
    "py": "Zhè kuǎn shǒujī gùyì xiànliàng fāshòu, míngxiǎn shì jī'è yíngxiāo de shǒuduàn.",
    "vn": "Mẫu điện thoại này cố tình bán giới hạn, rõ ràng là chiêu tiếp thị khan hàng."
   },
   {
    "zh": "产品质量不过关，营销做得再好也没用。",
    "py": "Chǎnpǐn zhìliàng búguò guān, yíngxiāo zuò de zài hǎo yě méiyòng.",
    "vn": "Chất lượng sản phẩm không đạt thì tiếp thị giỏi đến đâu cũng vô ích."
   }
  ],
  "colloFull": [
   {
    "zh": "营销策略",
    "py": "yíngxiāo cèlüè",
    "vn": "chiến lược tiếp thị"
   },
   {
    "zh": "网络营销",
    "py": "wǎngluò yíngxiāo",
    "vn": "tiếp thị trực tuyến"
   },
   {
    "zh": "饥饿营销",
    "py": "jī'è yíngxiāo",
    "vn": "tiếp thị khan hàng"
   },
   {
    "zh": "营销手段",
    "py": "yíngxiāo shǒuduàn",
    "vn": "chiêu tiếp thị"
   },
   {
    "zh": "过度营销",
    "py": "guòdù yíngxiāo",
    "vn": "tiếp thị quá đà"
   }
  ],
  "patterns": [
   {
    "s": "N + 营销 (网络 / 饥饿 / 事件)",
    "m": "tiếp thị kiểu …"
   },
   {
    "s": "营销 + 策略 / 手段 / 团队",
    "m": "chiến lược / chiêu / đội ngũ tiếp thị"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chiêu tiếp thị của họ chẳng qua là dựa vào việc tạo tranh cãi để thu hút sự chú ý.",
    "answer": "他们的营销手段无非是靠制造争议来吸引眼球。",
    "answerPy": "Tāmen de yíngxiāo shǒuduàn wúfēi shì kào zhìzào zhēngyì lái xīyǐn yǎnqiú.",
    "note": "Ôn 无非 (顶石 Bài 3); 吸引眼球 = hút sự chú ý.",
    "pair": "营销手段"
   },
   {
    "promptLang": "vi",
    "prompt": "Thời đại Internet, tiếp thị trực tuyến đã trở thành con đường mà doanh nghiệp nhỏ không thể không đi.",
    "answer": "在互联网时代，网络营销已经成了小企业不得不走的路。",
    "answerPy": "Zài hùliánwǎng shídài, wǎngluò yíngxiāo yǐjīng chéng le xiǎo qǐyè bùdébù zǒu de lù.",
    "note": "不得不 + V; 网络营销.",
    "pair": "网络营销"
   }
  ]
 },
 {
  "n": 19,
  "zh": "直言",
  "py": "zhíyán",
  "pos": "Động từ",
  "vn": "nói thẳng",
  "hv": "trực ngôn",
  "em": "🗣️",
  "lesson": 1,
  "explain": [
   "Sách: 直接说出自己的看法 — nói thẳng ra ý kiến của mình. Sách cho thành ngữ 直言不讳 (nói thẳng không kiêng nể). Trong bài: 直言自己不知道哪个字不能用 — nói thẳng là mình không biết chữ nào không được dùng (thật ra là “giả ngây”).",
   "Văn viết, hay gặp trong tin tức: 直言 + nội dung (直言……), 坦率直言, 直言相告, 恕我直言 (xin lỗi cho tôi nói thẳng — câu mở đầu lịch sự trước khi phê bình). Tiếng Việt có “trực ngôn” (bậc trung thần dám trực ngôn) nhưng ít dùng; dịch tự nhiên: “nói thẳng”."
  ],
  "usage": "Hay gặp: 直言……, 直言不讳, 恕我直言, 直言相告. (từ mở rộng *)",
  "collo": [
   "直言不讳",
   "恕我直言",
   "直言相告",
   "坦率直言"
  ],
  "ex_zh": "网友对于这种“抱大腿”行为也发出质疑，对此今日油条相关负责人揣着明白装糊涂，直言自己不知道哪个字不能用。",
  "ex_py": "Wǎngyǒu duìyú zhè zhǒng “bào dàtuǐ” xíngwéi yě fāchū zhìyí, duì cǐ Jīnrì Yóutiáo xiāngguān fùzérén chuāizhe míngbai zhuāng hútu, zhíyán zìjǐ bù zhīdao nǎge zì bù néng yòng.",
  "ex_vn": "Cư dân mạng cũng đặt dấu hỏi về hành vi “bám đùi” này; người phụ trách của 今日油条 thì biết mà giả ngây, nói thẳng rằng mình không biết chữ nào không được dùng.",
  "exList": [
   {
    "zh": "网友对于这种“抱大腿”行为也发出质疑，对此今日油条相关负责人揣着明白装糊涂，直言自己不知道哪个字不能用。",
    "py": "Wǎngyǒu duìyú zhè zhǒng “bào dàtuǐ” xíngwéi yě fāchū zhìyí, duì cǐ Jīnrì Yóutiáo xiāngguān fùzérén chuāizhe míngbai zhuāng hútu, zhíyán zìjǐ bù zhīdao nǎge zì bù néng yòng.",
    "vn": "Cư dân mạng cũng đặt dấu hỏi về hành vi “bám đùi” này; người phụ trách của 今日油条 thì biết mà giả ngây, nói thẳng rằng mình không biết chữ nào không được dùng."
   },
   {
    "zh": "恕我直言，您这个方案看似完美，实则很难落地。",
    "py": "Shù wǒ zhíyán, nín zhège fāng'àn kànsì wánměi, shízé hěn nán luòdì.",
    "vn": "Xin phép nói thẳng, phương án của anh trông thì hoàn hảo nhưng thực ra rất khó triển khai. (Ôn 看似……实则…… — 顶石 Bài 15)"
   },
   {
    "zh": "这位老专家敢于直言，经常在会上指出政策的问题。",
    "py": "Zhè wèi lǎo zhuānjiā gǎnyú zhíyán, jīngcháng zài huì shàng zhǐchū zhèngcè de wèntí.",
    "vn": "Vị chuyên gia lão thành này dám nói thẳng, thường chỉ ra vấn đề của chính sách ngay tại cuộc họp."
   }
  ],
  "colloFull": [
   {
    "zh": "直言不讳",
    "py": "zhíyán-búhuì",
    "vn": "nói thẳng không kiêng nể"
   },
   {
    "zh": "恕我直言",
    "py": "shù wǒ zhíyán",
    "vn": "xin phép nói thẳng"
   },
   {
    "zh": "直言相告",
    "py": "zhíyán xiāng gào",
    "vn": "nói thật cho biết"
   },
   {
    "zh": "坦率直言",
    "py": "tǎnshuài zhíyán",
    "vn": "thẳng thắn nói ra"
   },
   {
    "zh": "敢于直言",
    "py": "gǎnyú zhíyán",
    "vn": "dám nói thẳng"
   }
  ],
  "patterns": [
   {
    "s": "直言 + （自己）……",
    "m": "nói thẳng rằng …"
   },
   {
    "s": "恕我直言，……",
    "m": "xin phép nói thẳng, …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Huấn luyện viên nói thẳng không kiêng nể rằng trận này thua là do chính đội mình.",
    "answer": "教练直言不讳地说，这场比赛输就输在自己队身上。",
    "answerPy": "Jiàoliàn zhíyán-búhuì de shuō, zhè chǎng bǐsài shū jiù shū zài zìjǐ duì shēnshang.",
    "note": "直言不讳地 + 说; 输就输在…… = thua chính là thua ở ….",
    "pair": "直言不讳"
   },
   {
    "promptLang": "vi",
    "prompt": "Cô ấy nói thẳng là mình không thích làm thêm giờ, ông chủ trái lại còn khen cô ấy thật thà.",
    "answer": "她直言自己不喜欢加班，老板反倒夸她诚实。",
    "answerPy": "Tā zhíyán zìjǐ bù xǐhuan jiābān, lǎobǎn fǎndào kuā tā chéngshí.",
    "note": "Ôn 反倒 (顶石 Bài 1).",
    "pair": "直言"
   }
  ]
 },
 {
  "n": 20,
  "zh": "不解",
  "py": "bùjiě",
  "pos": "Động từ",
  "vn": "không hiểu, khó hiểu",
  "hv": "bất giải",
  "em": "❓",
  "lesson": 1,
  "explain": [
   "Sách: 不明白 — không hiểu. Trong bài: 这也令他不解 — điều đó cũng khiến anh ta không hiểu nổi. Đây là điểm ngữ pháp 5 (令……不解).",
   "Văn viết; hay đi với 令人 / 让人 (令人不解), 感到不解, 大惑不解 (hết sức khó hiểu), 百思不解 / 百思不得其解 (nghĩ mãi không ra), 一脸不解 (mặt ngơ ngác). Khẩu ngữ: 想不通, 搞不懂, 不明白. Tiếng Việt “bất giải” không dùng — nói “khó hiểu”, “không hiểu nổi”."
  ],
  "usage": "Hay gặp: 令人不解, 感到不解, 大惑不解, 百思不得其解, 一脸不解.",
  "collo": [
   "令人不解",
   "感到不解",
   "大惑不解",
   "百思不得其解"
  ],
  "ex_zh": "大公司《今日头条》起诉卖油条的小公司今日油条，这也令他不解。",
  "ex_py": "Dà gōngsī «Jīnrì Tóutiáo» qǐsù mài yóutiáo de xiǎo gōngsī Jīnrì Yóutiáo, zhè yě lìng tā bùjiě.",
  "ex_vn": "Một công ty lớn như 《今日头条》 lại đi kiện một công ty nhỏ bán quẩy như 今日油条, điều này cũng khiến anh ta không hiểu nổi.",
  "exList": [
   {
    "zh": "大公司《今日头条》起诉卖油条的小公司今日油条，这也令他不解。",
    "py": "Dà gōngsī «Jīnrì Tóutiáo» qǐsù mài yóutiáo de xiǎo gōngsī Jīnrì Yóutiáo, zhè yě lìng tā bùjiě.",
    "vn": "Một công ty lớn như 《今日头条》 lại đi kiện một công ty nhỏ bán quẩy như 今日油条, điều này cũng khiến anh ta không hiểu nổi."
   },
   {
    "zh": "听到这个决定，大家都一脸不解地看着经理。",
    "py": "Tīngdào zhège juédìng, dàjiā dōu yì liǎn bùjiě de kànzhe jīnglǐ.",
    "vn": "Nghe quyết định này, mọi người đều ngơ ngác nhìn giám đốc."
   },
   {
    "zh": "一个从来不迟到的人，今天却一声不吭地没来上班，我百思不得其解。",
    "py": "Yí ge cónglái bù chídào de rén, jīntiān què yì shēng bù kēng de méi lái shàngbān, wǒ bǎisī bù dé qí jiě.",
    "vn": "Một người chưa bao giờ đi muộn, hôm nay lại im lặng không đi làm, tôi nghĩ mãi không ra."
   }
  ],
  "colloFull": [
   {
    "zh": "令人不解",
    "py": "lìng rén bùjiě",
    "vn": "khiến người ta khó hiểu"
   },
   {
    "zh": "感到不解",
    "py": "gǎndào bùjiě",
    "vn": "cảm thấy khó hiểu"
   },
   {
    "zh": "大惑不解",
    "py": "dà huò bùjiě",
    "vn": "hết sức khó hiểu"
   },
   {
    "zh": "百思不得其解",
    "py": "bǎisī bù dé qí jiě",
    "vn": "nghĩ mãi không ra"
   },
   {
    "zh": "一脸不解",
    "py": "yì liǎn bùjiě",
    "vn": "mặt ngơ ngác"
   }
  ],
  "patterns": [
   {
    "s": "令人 / 让人 + 不解",
    "m": "khiến người ta khó hiểu"
   },
   {
    "s": "对 + N + 感到不解",
    "m": "thấy khó hiểu về …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhiều người thấy khó hiểu vì sao cậu ấy bỏ công việc lương cao để về quê trồng rau.",
    "answer": "很多人对他辞掉高薪工作回老家种菜感到不解。",
    "answerPy": "Hěn duō rén duì tā cí diào gāoxīn gōngzuò huí lǎojiā zhòng cài gǎndào bùjiě.",
    "note": "对……感到不解; 辞掉 = bỏ (việc).",
    "pair": "感到不解"
   },
   {
    "promptLang": "vi",
    "prompt": "Một sản phẩm kém như vậy mà bán chạy, quả là chuyện khó hiểu.",
    "answer": "这么差的产品却卖得这么火，实在是令人不解。",
    "answerPy": "Zhème chà de chǎnpǐn què mài de zhème huǒ, shízai shì lìng rén bùjiě.",
    "note": "令人不解; 火 = hot, chạy.",
    "pair": "令人不解"
   }
  ]
 },
 {
  "n": 21,
  "zh": "忠实",
  "py": "zhōngshí",
  "pos": "Tính từ",
  "vn": "trung thành, trung thực",
  "hv": "trung thực",
  "em": "🤝",
  "lesson": 1,
  "explain": [
   "Sách: 忠诚可靠 — trung thành, đáng tin cậy. Trong bài: 是忠实用户 — là người dùng trung thành (ông chủ tiệm quẩy tự nhận ngày nào cũng lướt Toutiao).",
   "BẪY Hán Việt: 忠实 đọc “trung thực”, nhưng nghĩa chính trong tiếng Trung là “TRUNG THÀNH” (忠实用户 / 观众 / 读者 / 粉丝 — khách hàng, khán giả, độc giả, fan trung thành); nghĩa “trung thực, đúng với sự thật” chỉ dùng khi nói về bản dịch, ghi chép: 忠实于原文 (sát nguyên văn), 忠实地记录. Còn “trung thực” (không gian dối) của tiếng Việt thì tiếng Trung là 诚实."
  ],
  "usage": "Hay gặp: 忠实用户, 忠实观众, 忠实读者, 忠实粉丝, 忠实于原文.",
  "collo": [
   "忠实用户",
   "忠实观众",
   "忠实粉丝",
   "忠实于原文"
  ],
  "ex_zh": "“我天天刷《今日头条》，是忠实用户，‘傍大牌’只是觉得好玩而已，没想到被告侵权了。”",
  "ex_py": "“Wǒ tiāntiān shuā «Jīnrì Tóutiáo», shì zhōngshí yònghù, ‘ bàng dàpái ’ zhǐshì juéde hǎowán éryǐ, méi xiǎngdào bèi gào qīnquán le.”",
  "ex_vn": "“Ngày nào tôi cũng lướt 《今日头条》, là người dùng trung thành; ‘ăn theo thương hiệu lớn’ chỉ là thấy vui thôi, không ngờ lại bị kiện xâm phạm quyền.”",
  "exList": [
   {
    "zh": "“我天天刷《今日头条》，是忠实用户，‘傍大牌’只是觉得好玩而已，没想到被告侵权了。”",
    "py": "“Wǒ tiāntiān shuā «Jīnrì Tóutiáo», shì zhōngshí yònghù, ‘ bàng dàpái ’ zhǐshì juéde hǎowán éryǐ, méi xiǎngdào bèi gào qīnquán le.”",
    "vn": "“Ngày nào tôi cũng lướt 《今日头条》, là người dùng trung thành; ‘ăn theo thương hiệu lớn’ chỉ là thấy vui thôi, không ngờ lại bị kiện xâm phạm quyền.”"
   },
   {
    "zh": "这档节目播了二十年，积累了一大批忠实观众。",
    "py": "Zhè dàng jiémù bō le èrshí nián, jīlěi le yí dàpī zhōngshí guānzhòng.",
    "vn": "Chương trình này phát sóng hai mươi năm, tích luỹ được một lượng lớn khán giả trung thành."
   },
   {
    "zh": "好的翻译既要忠实于原文，又要让读者读起来自然。",
    "py": "Hǎo de fānyì jì yào zhōngshí yú yuánwén, yòu yào ràng dúzhě dú qǐlai zìrán.",
    "vn": "Bản dịch tốt vừa phải sát nguyên văn, vừa phải để người đọc thấy tự nhiên."
   }
  ],
  "colloFull": [
   {
    "zh": "忠实用户",
    "py": "zhōngshí yònghù",
    "vn": "người dùng trung thành"
   },
   {
    "zh": "忠实观众",
    "py": "zhōngshí guānzhòng",
    "vn": "khán giả trung thành"
   },
   {
    "zh": "忠实粉丝",
    "py": "zhōngshí fěnsī",
    "vn": "fan trung thành"
   },
   {
    "zh": "忠实于原文",
    "py": "zhōngshí yú yuánwén",
    "vn": "sát nguyên văn"
   },
   {
    "zh": "忠实地记录",
    "py": "zhōngshí de jìlù",
    "vn": "ghi chép trung thực"
   }
  ],
  "patterns": [
   {
    "s": "忠实 + 用户 / 观众 / 读者 / 粉丝",
    "m": "… trung thành"
   },
   {
    "s": "忠实于 + 原文 / 事实",
    "m": "trung thành với nguyên văn / sự thật"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Là fan trung thành của đội bóng này, trận nào anh ấy cũng không bỏ lỡ.",
    "answer": "作为这支球队的忠实粉丝，他一场比赛也不错过。",
    "answerPy": "Zuòwéi zhè zhī qiúduì de zhōngshí fěnsī, tā yì chǎng bǐsài yě bú cuòguò.",
    "note": "作为 + thân phận; 一……也不…… nhấn mạnh phủ định.",
    "pair": "忠实粉丝"
   },
   {
    "promptLang": "vi",
    "prompt": "Một cửa hàng muốn giữ được khách trung thành thì dựa vào chất lượng chứ không dựa vào quảng cáo.",
    "answer": "一家店想留住忠实顾客，靠的是质量，而不是广告。",
    "answerPy": "Yì jiā diàn xiǎng liúzhù zhōngshí gùkè, kào de shì zhìliàng, ér bú shì guǎnggào.",
    "note": "靠的是……而不是…… (câu nhấn mạnh).",
    "pair": "忠实顾客"
   }
  ]
 },
 {
  "n": 22,
  "zh": "傍",
  "py": "bàng",
  "pos": "Động từ",
  "vn": "dựa vào, bám vào (người / thương hiệu có thế)",
  "hv": "bạng",
  "em": "🧲",
  "lesson": 1,
  "explain": [
   "Sách: 依靠、依附 — dựa dẫm, bám vào. Sách cho ví dụ: 傍大款 (bám đại gia) | 傍人门户 (sống nương nhờ cửa nhà người khác — thành ngữ, ý chê không tự lập). Trong bài: ‘傍大牌’ — bám vào thương hiệu lớn, tức đặt tên / thiết kế ăn theo nhãn hàng nổi tiếng để hưởng lợi.",
   "Sắc thái chê, khẩu ngữ – báo mạng: 傍大款 (cặp đại gia), 傍名牌 / 傍大牌 (ăn theo thương hiệu nổi tiếng — thuật ngữ trong các vụ kiện nhãn hiệu). Chữ 傍 (bộ nhân 亻) đọc bàng, khác 旁 (páng, bên cạnh) và 榜 (bǎng, bảng). Tiếng Việt: “bám”, “ăn theo”, “dựa hơi”."
  ],
  "usage": "Hay gặp: 傍大牌, 傍名牌, 傍大款, 傍人门户.",
  "collo": [
   "傍大牌",
   "傍名牌",
   "傍大款",
   "傍人门户"
  ],
  "ex_zh": "“我天天刷《今日头条》，是忠实用户，‘傍大牌’只是觉得好玩而已，没想到被告侵权了。”",
  "ex_py": "“Wǒ tiāntiān shuā «Jīnrì Tóutiáo», shì zhōngshí yònghù, ‘ bàng dàpái ’ zhǐshì juéde hǎowán éryǐ, méi xiǎngdào bèi gào qīnquán le.”",
  "ex_vn": "“Ngày nào tôi cũng lướt 《今日头条》, là người dùng trung thành; ‘ăn theo thương hiệu lớn’ chỉ là thấy vui thôi, không ngờ lại bị kiện xâm phạm quyền.”",
  "exList": [
   {
    "zh": "“我天天刷《今日头条》，是忠实用户，‘傍大牌’只是觉得好玩而已，没想到被告侵权了。”",
    "py": "“Wǒ tiāntiān shuā «Jīnrì Tóutiáo», shì zhōngshí yònghù, ‘ bàng dàpái ’ zhǐshì juéde hǎowán éryǐ, méi xiǎngdào bèi gào qīnquán le.”",
    "vn": "“Ngày nào tôi cũng lướt 《今日头条》, là người dùng trung thành; ‘ăn theo thương hiệu lớn’ chỉ là thấy vui thôi, không ngờ lại bị kiện xâm phạm quyền.”"
   },
   {
    "zh": "这家小厂的饮料叫“雪碧可乐”，明显是在傍名牌。",
    "py": "Zhè jiā xiǎo chǎng de yǐnliào jiào “Xuěbì kělè”, míngxiǎn shì zài bàng míngpái.",
    "vn": "Nước ngọt của xưởng nhỏ này tên là “Sprite Cola”, rõ ràng là đang dựa hơi hàng hiệu."
   },
   {
    "zh": "与其傍人门户，不如靠自己的双手闯出一条路。",
    "py": "Yǔqí bàng rén ménhù, bùrú kào zìjǐ de shuāngshǒu chuǎng chū yì tiáo lù.",
    "vn": "Thay vì sống nương nhờ người khác, chi bằng dựa vào đôi tay mình mở ra một con đường."
   }
  ],
  "colloFull": [
   {
    "zh": "傍大牌",
    "py": "bàng dàpái",
    "vn": "ăn theo thương hiệu lớn"
   },
   {
    "zh": "傍名牌",
    "py": "bàng míngpái",
    "vn": "dựa hơi hàng hiệu"
   },
   {
    "zh": "傍大款",
    "py": "bàng dàkuǎn",
    "vn": "cặp đại gia"
   },
   {
    "zh": "傍人门户",
    "py": "bàng rén ménhù",
    "vn": "sống nương nhờ người khác"
   },
   {
    "zh": "傍上靠山",
    "py": "bàng shàng kàoshān",
    "vn": "bám được chỗ dựa"
   }
  ],
  "patterns": [
   {
    "s": "傍 + 大牌 / 名牌 / 大款",
    "m": "dựa hơi thương hiệu lớn / hàng hiệu / đại gia"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thương hiệu nội địa muốn đứng vững thì phải dựa vào sáng tạo, chứ không thể chỉ ăn theo thương hiệu lớn.",
    "answer": "国产品牌想站稳脚跟，得靠创新，不能光傍大牌。",
    "answerPy": "Guóchǎn pǐnpái xiǎng zhànwěn jiǎogēn, de kào chuàngxīn, bù néng guāng bàng dàpái.",
    "note": "站稳脚跟 = đứng vững; 光 = chỉ (khẩu ngữ).",
    "pair": "傍大牌"
   },
   {
    "promptLang": "vi",
    "prompt": "Dựa hơi hàng hiệu có thể kiếm được tiền nhất thời, nhưng sớm muộn cũng phải trả giá.",
    "answer": "傍名牌也许能赚一时的钱，可迟早要付出代价。",
    "answerPy": "Bàng míngpái yěxǔ néng zhuàn yìshí de qián, kě chízǎo yào fùchū dàijià.",
    "note": "迟早 = sớm muộn; 付出代价.",
    "pair": "傍名牌"
   }
  ]
 },
 {
  "n": 23,
  "zh": "告",
  "py": "gào",
  "pos": "Động từ",
  "vn": "kiện, tố cáo",
  "hv": "cáo",
  "em": "📜",
  "lesson": 1,
  "explain": [
   "Sách: 向国家行政司法机关检举、控诉 — tố giác, khởi kiện với cơ quan hành chính, tư pháp của nhà nước. Trong bài: 没想到被告侵权了 — không ngờ lại bị (người ta) kiện là xâm phạm quyền. Lưu ý: 被告 ở đây là 被 + 告 (bị kiện), khác danh từ 被告 (bị cáo / bị đơn) dù viết giống nhau.",
   "Cách dùng: 告 + người (+ 罪名): 告他诈骗, 把……告上法庭 (kiện … ra toà), 状告 (văn báo chí: kiện), 原告 (nguyên đơn) / 被告 (bị đơn). Tiếng Việt có “cáo” trong “tố cáo, cáo trạng, nguyên cáo, bị cáo”. Khẩu ngữ: 去法院告他 = ra toà kiện hắn."
  ],
  "usage": "Hay gặp: 告 + 某人, 被告侵权, 把……告上法庭, 状告, 原告 / 被告.",
  "collo": [
   "告上法庭",
   "被告侵权",
   "状告",
   "原告"
  ],
  "ex_zh": "“我天天刷《今日头条》，是忠实用户，‘傍大牌’只是觉得好玩而已，没想到被告侵权了。”",
  "ex_py": "“Wǒ tiāntiān shuā «Jīnrì Tóutiáo», shì zhōngshí yònghù, ‘ bàng dàpái ’ zhǐshì juéde hǎowán éryǐ, méi xiǎngdào bèi gào qīnquán le.”",
  "ex_vn": "“Ngày nào tôi cũng lướt 《今日头条》, là người dùng trung thành; ‘ăn theo thương hiệu lớn’ chỉ là thấy vui thôi, không ngờ lại bị kiện xâm phạm quyền.”",
  "exList": [
   {
    "zh": "“我天天刷《今日头条》，是忠实用户，‘傍大牌’只是觉得好玩而已，没想到被告侵权了。”",
    "py": "“Wǒ tiāntiān shuā «Jīnrì Tóutiáo», shì zhōngshí yònghù, ‘ bàng dàpái ’ zhǐshì juéde hǎowán éryǐ, méi xiǎngdào bèi gào qīnquán le.”",
    "vn": "“Ngày nào tôi cũng lướt 《今日头条》, là người dùng trung thành; ‘ăn theo thương hiệu lớn’ chỉ là thấy vui thôi, không ngờ lại bị kiện xâm phạm quyền.”"
   },
   {
    "zh": "房东一直不退押金，他一气之下把房东告上了法庭。",
    "py": "Fángdōng yìzhí bú tuì yājīn, tā yí qì zhī xià bǎ fángdōng gàoshàng le fǎtíng.",
    "vn": "Chủ nhà mãi không trả tiền cọc, anh ấy tức quá kiện chủ nhà ra toà."
   },
   {
    "zh": "要是他再造谣，我就去法院告他诽谤。",
    "py": "Yàoshi tā zài zàoyáo, wǒ jiù qù fǎyuàn gào tā fěibàng.",
    "vn": "Nếu hắn còn bịa chuyện nữa, tôi sẽ ra toà kiện hắn tội phỉ báng."
   }
  ],
  "colloFull": [
   {
    "zh": "告上法庭",
    "py": "gàoshàng fǎtíng",
    "vn": "kiện ra toà"
   },
   {
    "zh": "被告侵权",
    "py": "bèi gào qīnquán",
    "vn": "bị kiện xâm phạm quyền"
   },
   {
    "zh": "状告",
    "py": "zhuànggào",
    "vn": "đâm đơn kiện"
   },
   {
    "zh": "原告",
    "py": "yuángào",
    "vn": "nguyên đơn"
   },
   {
    "zh": "去法院告他",
    "py": "qù fǎyuàn gào tā",
    "vn": "ra toà kiện anh ta"
   }
  ],
  "patterns": [
   {
    "s": "把 + 某人 + 告上法庭",
    "m": "kiện ai ra toà"
   },
   {
    "s": "告 + 某人 + 罪名",
    "m": "kiện ai tội …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chưa đăng ký nhãn hiệu mà đã đi kiện người khác, rất khó thắng.",
    "answer": "自己都没注册商标就去告别人，很难打赢官司。",
    "answerPy": "Zìjǐ dōu méi zhùcè shāngbiāo jiù qù gào biérén, hěn nán dǎyíng guānsi.",
    "note": "都……就…… (còn chưa … đã …); 打赢官司.",
    "pair": "告"
   },
   {
    "promptLang": "vi",
    "prompt": "Bị người tiêu dùng kiện ra toà, công ty cuối cùng phải xin lỗi công khai.",
    "answer": "被消费者告上法庭后，公司最终不得不公开道歉。",
    "answerPy": "Bèi xiāofèizhě gàoshàng fǎtíng hòu, gōngsī zuìzhōng bùdébù gōngkāi dàoqiàn.",
    "note": "被 + 告上法庭; 不得不.",
    "pair": "告上法庭"
   }
  ]
 },
 {
  "n": 24,
  "zh": "侵权",
  "py": "qīnquán",
  "pos": "Động từ",
  "vn": "xâm phạm quyền (lợi hợp pháp)",
  "hv": "xâm quyền",
  "em": "🛑",
  "lesson": 1,
  "explain": [
   "Sách: 侵犯、损害他人的合法权益 — xâm phạm, làm tổn hại quyền lợi hợp pháp của người khác. Là động từ li hợp (侵 + 权): 侵了他的权 hiếm gặp; thường dùng nguyên khối: 构成侵权, 涉嫌侵权, 侵权行为. Trong bài: “今日油条”是否构成侵权 — có cấu thành xâm phạm quyền hay không.",
   "Thuật ngữ pháp lý: 侵权行为 (hành vi xâm phạm), 侵权责任 (trách nhiệm do xâm phạm), 商标侵权, 版权侵权. Vì bản thân là “động + tân” nên KHÔNG mang thêm tân ngữ: ×侵权他人的商标 → 侵犯他人的商标权. (Xem bài phân biệt 侵犯 — 侵害.)"
  ],
  "usage": "Hay gặp: 构成侵权, 涉嫌侵权, 商标侵权, 侵权行为, 侵权责任. Không mang tân ngữ.",
  "collo": [
   "构成侵权",
   "涉嫌侵权",
   "商标侵权",
   "侵权行为"
  ],
  "ex_zh": "就此事而言，“今日油条”是否构成侵权，确需法律层面的定性。",
  "ex_py": "Jiù cǐ shì ér yán, “Jīnrì Yóutiáo” shìfǒu gòuchéng qīnquán, què xū fǎlǜ céngmiàn de dìngxìng.",
  "ex_vn": "Riêng về việc này, “今日油条” có cấu thành xâm phạm quyền hay không thì quả thật cần pháp luật kết luận về tính chất.",
  "exList": [
   {
    "zh": "就此事而言，“今日油条”是否构成侵权，确需法律层面的定性。",
    "py": "Jiù cǐ shì ér yán, “Jīnrì Yóutiáo” shìfǒu gòuchéng qīnquán, què xū fǎlǜ céngmiàn de dìngxìng.",
    "vn": "Riêng về việc này, “今日油条” có cấu thành xâm phạm quyền hay không thì quả thật cần pháp luật kết luận về tính chất."
   },
   {
    "zh": "未经作者同意就把小说改编成电影，这显然属于侵权行为。",
    "py": "Wèi jīng zuòzhě tóngyì jiù bǎ xiǎoshuō gǎibiān chéng diànyǐng, zhè xiǎnrán shǔyú qīnquán xíngwéi.",
    "vn": "Chưa được tác giả đồng ý mà đã chuyển thể tiểu thuyết thành phim, rõ ràng thuộc hành vi xâm phạm quyền."
   },
   {
    "zh": "这家网站因涉嫌侵权，被要求立即删除相关视频。",
    "py": "Zhè jiā wǎngzhàn yīn shèxián qīnquán, bèi yāoqiú lìjí shānchú xiāngguān shìpín.",
    "vn": "Trang web này vì bị nghi xâm phạm quyền nên bị yêu cầu gỡ ngay các video liên quan."
   }
  ],
  "colloFull": [
   {
    "zh": "构成侵权",
    "py": "gòuchéng qīnquán",
    "vn": "cấu thành xâm phạm quyền"
   },
   {
    "zh": "涉嫌侵权",
    "py": "shèxián qīnquán",
    "vn": "bị nghi xâm phạm quyền"
   },
   {
    "zh": "商标侵权",
    "py": "shāngbiāo qīnquán",
    "vn": "xâm phạm nhãn hiệu"
   },
   {
    "zh": "侵权行为",
    "py": "qīnquán xíngwéi",
    "vn": "hành vi xâm phạm"
   },
   {
    "zh": "承担侵权责任",
    "py": "chéngdān qīnquán zérèn",
    "vn": "chịu trách nhiệm do xâm phạm"
   }
  ],
  "patterns": [
   {
    "s": "构成 / 涉嫌 + 侵权",
    "m": "cấu thành / bị nghi xâm phạm quyền"
   },
   {
    "s": "侵权 + 行为 / 责任",
    "m": "hành vi / trách nhiệm xâm phạm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Dùng ảnh trên mạng làm quảng cáo mà chưa xin phép thì rất có thể cấu thành xâm phạm quyền.",
    "answer": "未经允许就用网上的图片做广告，很可能构成侵权。",
    "answerPy": "Wèi jīng yǔnxǔ jiù yòng wǎngshang de túpiàn zuò guǎnggào, hěn kěnéng gòuchéng qīnquán.",
    "note": "未经允许 = chưa được phép; 构成侵权.",
    "pair": "构成侵权"
   },
   {
    "promptLang": "vi",
    "prompt": "Chẳng qua là chép vài câu mà bị nói là xâm phạm quyền, anh ta cảm thấy hết sức khó hiểu.",
    "answer": "不过抄了几句话就被说成侵权，他感到大惑不解。",
    "answerPy": "Búguò chāo le jǐ jù huà jiù bèi shuōchéng qīnquán, tā gǎndào dà huò bùjiě.",
    "note": "大惑不解 (xem từ 不解); 被说成 = bị nói thành.",
    "pair": "侵权"
   }
  ]
 },
 {
  "n": 25,
  "zh": "判定",
  "py": "pàndìng",
  "pos": "Động từ",
  "vn": "phán định, xác định, kết luận",
  "hv": "phán định",
  "em": "🔍",
  "lesson": 1,
  "explain": [
   "Sách: 分辨断定 — phân biệt rồi đưa ra kết luận. Sách cho ví dụ: 判定去向 (xác định hướng đi) | 从一句话很难判定他的看法 (chỉ qua một câu nói khó mà xác định quan điểm của anh ta). Trong bài: 要是非要判定我输 (nếu nhất định phải phán tôi thua) và 能否被判定为中国驰名商标 (có được xác định là nhãn hiệu nổi tiếng hay không).",
   "Khung hay gặp: 判定 + 为 / 是 + kết luận (被判定为侵权), 判定 + 胜负 / 真伪. Phân biệt với 判决 (phán quyết của TOÀ ÁN sau khi xét xử: 法院判决被告赔偿) — 判定 rộng hơn: trọng tài, chuyên gia, máy móc, toà án đều có thể 判定; nhấn việc XÁC ĐỊNH tính chất. Câu 趁热打铁 二.4 (被法院判定为侵权) là chỗ phân biệt. (Xem bài phân biệt 判定 — 判决.)"
  ],
  "usage": "Hay gặp: 被判定为……, 判定胜负, 判定真伪, 很难判定.",
  "collo": [
   "被判定为侵权",
   "判定胜负",
   "判定真伪",
   "很难判定"
  ],
  "ex_zh": "要是非要判定我输，我也只好面对。",
  "ex_py": "Yàoshi fēi yào pàndìng wǒ shū, wǒ yě zhǐhǎo miànduì.",
  "ex_vn": "Nếu nhất định phải xử tôi thua thì tôi cũng đành chấp nhận.",
  "exList": [
   {
    "zh": "要是非要判定我输，我也只好面对。",
    "py": "Yàoshi fēi yào pàndìng wǒ shū, wǒ yě zhǐhǎo miànduì.",
    "vn": "Nếu nhất định phải xử tôi thua thì tôi cũng đành chấp nhận."
   },
   {
    "zh": "从一句话很难判定他的看法。",
    "py": "Cóng yí jù huà hěn nán pàndìng tā de kànfǎ.",
    "vn": "Chỉ qua một câu nói thì khó mà xác định quan điểm của anh ta. (ví dụ trong bảng từ của sách)"
   },
   {
    "zh": "这幅画是真是假，得请专家来判定。",
    "py": "Zhè fú huà shì zhēn shì jiǎ, děi qǐng zhuānjiā lái pàndìng.",
    "vn": "Bức tranh này thật hay giả, phải mời chuyên gia đến xác định."
   }
  ],
  "colloFull": [
   {
    "zh": "被判定为侵权",
    "py": "bèi pàndìng wéi qīnquán",
    "vn": "bị xác định là xâm phạm quyền"
   },
   {
    "zh": "判定胜负",
    "py": "pàndìng shèngfù",
    "vn": "phân định thắng thua"
   },
   {
    "zh": "判定真伪",
    "py": "pàndìng zhēnwěi",
    "vn": "xác định thật giả"
   },
   {
    "zh": "很难判定",
    "py": "hěn nán pàndìng",
    "vn": "khó xác định"
   },
   {
    "zh": "判定去向",
    "py": "pàndìng qùxiàng",
    "vn": "xác định hướng đi"
   }
  ],
  "patterns": [
   {
    "s": "（被）判定为 + kết luận",
    "m": "(bị) xác định là …"
   },
   {
    "s": "判定 + 胜负 / 真伪 / 责任",
    "m": "phân định thắng thua / thật giả / trách nhiệm"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trọng tài xác định quả bóng này không vào, cổ động viên đội nhà lập tức phản đối.",
    "answer": "裁判判定这个球无效，主队球迷立刻表示抗议。",
    "answerPy": "Cáipàn pàndìng zhège qiú wúxiào, zhǔduì qiúmí lìkè biǎoshì kàngyì.",
    "note": "判定 + kết luận; 表示抗议.",
    "pair": "判定"
   },
   {
    "promptLang": "vi",
    "prompt": "Việc ai đúng ai sai không thể chỉ nghe một phía mà kết luận.",
    "answer": "谁对谁错，不能只听一面之词就判定。",
    "answerPy": "Shéi duì shéi cuò, bù néng zhǐ tīng yímiànzhīcí jiù pàndìng.",
    "note": "一面之词 = lời một phía.",
    "pair": "判定"
   }
  ]
 },
 {
  "n": 26,
  "zh": "脑洞",
  "py": "nǎodòng",
  "pos": "Danh từ",
  "vn": "trí tưởng tượng (bay bổng)",
  "hv": "não động",
  "em": "🧠",
  "lesson": 1,
  "explain": [
   "Sách: 形容想象力丰富 — chỉ trí tưởng tượng phong phú; ví dụ: 脑洞很大 (trí tưởng tượng rất bay bổng). Từ mạng, nghĩa đen là “lỗ hổng trong não” — như thể đầu óc có một cái lỗ để ý tưởng lạ chui ra. Trong bài: 起名者脑洞大开 — người đặt tên tưởng tượng bay xa (xem thành ngữ 脑洞大开).",
   "Khẩu ngữ mạng, thường mang ý khen hoặc trêu: 脑洞大, 脑洞清奇 (ý tưởng kỳ lạ), 开脑洞 (nghĩ ra ý tưởng lạ), 补脑洞 (tự tưởng tượng thêm phần còn thiếu). Tiếng Việt mạng gần nghĩa: “não bay xa”, “trí tưởng tượng phong phú”, “ý tưởng bá đạo”. Không dùng trong văn bản trang trọng."
  ],
  "usage": "Hay gặp: 脑洞很大, 脑洞大开, 脑洞清奇, 开脑洞. (từ mở rộng *)",
  "collo": [
   "脑洞很大",
   "脑洞大开",
   "脑洞清奇",
   "开脑洞"
  ],
  "ex_zh": "乍听起来，“今日油条”抖得一手好机灵，起名者脑洞大开，着实让人佩服。",
  "ex_py": "Zhà tīng qǐlai, “Jīnrì Yóutiáo” dǒu de yìshǒu hǎo jīling, qǐmíngzhě nǎodòng dàkāi, zhuóshí ràng rén pèifú.",
  "ex_vn": "Mới nghe qua thì “今日油条” đúng là khéo “làm trò lanh”, người đặt tên trí tưởng tượng bay xa, thật khiến người ta phục.",
  "exList": [
   {
    "zh": "乍听起来，“今日油条”抖得一手好机灵，起名者脑洞大开，着实让人佩服。",
    "py": "Zhà tīng qǐlai, “Jīnrì Yóutiáo” dǒu de yìshǒu hǎo jīling, qǐmíngzhě nǎodòng dàkāi, zhuóshí ràng rén pèifú.",
    "vn": "Mới nghe qua thì “今日油条” đúng là khéo “làm trò lanh”, người đặt tên trí tưởng tượng bay xa, thật khiến người ta phục."
   },
   {
    "zh": "这个导演的脑洞很大，把古代神话拍成了一部科幻片。",
    "py": "Zhège dǎoyǎn de nǎodòng hěn dà, bǎ gǔdài shénhuà pāi chéng le yí bù kēhuàn piàn.",
    "vn": "Đạo diễn này trí tưởng tượng rất bay bổng, biến thần thoại cổ thành một bộ phim khoa học viễn tưởng."
   },
   {
    "zh": "小朋友们的画脑洞清奇，大人根本想不到。",
    "py": "Xiǎopéngyoumen de huà nǎodòng qīngqí, dàrén gēnběn xiǎngbudào.",
    "vn": "Tranh của các bạn nhỏ ý tưởng kỳ lạ, người lớn hoàn toàn không nghĩ ra được."
   }
  ],
  "colloFull": [
   {
    "zh": "脑洞很大",
    "py": "nǎodòng hěn dà",
    "vn": "trí tưởng tượng bay bổng"
   },
   {
    "zh": "脑洞大开",
    "py": "nǎodòng dàkāi",
    "vn": "tưởng tượng bay xa"
   },
   {
    "zh": "脑洞清奇",
    "py": "nǎodòng qīngqí",
    "vn": "ý tưởng kỳ lạ"
   },
   {
    "zh": "开脑洞",
    "py": "kāi nǎodòng",
    "vn": "nghĩ ra ý tưởng lạ"
   },
   {
    "zh": "脑洞广告",
    "py": "nǎodòng guǎnggào",
    "vn": "quảng cáo ý tưởng độc đáo"
   }
  ],
  "patterns": [
   {
    "s": "某人 + 脑洞很大 / 脑洞清奇",
    "m": "ai đó trí tưởng tượng bay bổng / kỳ lạ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Quảng cáo này ý tưởng độc đáo quá, xem xong ai cũng nhớ tên sản phẩm.",
    "answer": "这个广告的脑洞太大了，看完以后谁都记住了产品的名字。",
    "answerPy": "Zhège guǎnggào de nǎodòng tài dà le, kànwán yǐhòu shéi dōu jìzhù le chǎnpǐn de míngzi.",
    "note": "脑洞太大了 (khen); 谁都 + V.",
    "pair": "脑洞"
   },
   {
    "promptLang": "vi",
    "prompt": "Viết truyện khoa học viễn tưởng không chỉ cần trí tưởng tượng mà còn cần kiến thức khoa học.",
    "answer": "写科幻小说不仅需要脑洞，还需要科学知识。",
    "answerPy": "Xiě kēhuàn xiǎoshuō bùjǐn xūyào nǎodòng, hái xūyào kēxué zhīshi.",
    "note": "不仅……还…….",
    "pair": "脑洞"
   }
  ]
 },
 {
  "n": 27,
  "zh": "佩服",
  "py": "pèifú",
  "pos": "Động từ",
  "vn": "khâm phục, nể phục",
  "hv": "bội phục",
  "em": "👏",
  "lesson": 1,
  "explain": [
   "Sách: 感到可敬而心服 — thấy đáng kính nên phục từ đáy lòng. (Bảng từ in “pei · fú”, thiếu dấu thanh ở pei; đọc đúng: pèifú — từ điển còn ghi pèi·fu với fú đọc nhẹ.) Trong bài: 着实让人佩服 — thật khiến người ta nể phục (giọng hơi mỉa: phục cái sự “lanh” khi đặt tên).",
   "Cấu trúc: 佩服 + người (我很佩服他), 对……很佩服, 让人 / 令人佩服, 佩服得五体投地 (phục sát đất — câu 趁热打铁 二.2). Hán Việt “bội phục” có dùng nhưng cổ; tiếng Việt thường nói “khâm phục, nể phục, phục”. Phân biệt: 佩服 (phục người / năng lực) ≠ 征服 (chinh phục) ≠ 说服 (thuyết phục) ≠ 克服 (khắc phục)."
  ],
  "usage": "Hay gặp: 佩服 + 某人, 让人佩服, 对……佩服, 佩服得五体投地.",
  "collo": [
   "让人佩服",
   "佩服得五体投地",
   "打心底里佩服",
   "佩服他的勇气"
  ],
  "ex_zh": "乍听起来，“今日油条”抖得一手好机灵，起名者脑洞大开，着实让人佩服。",
  "ex_py": "Zhà tīng qǐlai, “Jīnrì Yóutiáo” dǒu de yìshǒu hǎo jīling, qǐmíngzhě nǎodòng dàkāi, zhuóshí ràng rén pèifú.",
  "ex_vn": "Mới nghe qua thì “今日油条” đúng là khéo “làm trò lanh”, người đặt tên trí tưởng tượng bay xa, thật khiến người ta phục.",
  "exList": [
   {
    "zh": "乍听起来，“今日油条”抖得一手好机灵，起名者脑洞大开，着实让人佩服。",
    "py": "Zhà tīng qǐlai, “Jīnrì Yóutiáo” dǒu de yìshǒu hǎo jīling, qǐmíngzhě nǎodòng dàkāi, zhuóshí ràng rén pèifú.",
    "vn": "Mới nghe qua thì “今日油条” đúng là khéo “làm trò lanh”, người đặt tên trí tưởng tượng bay xa, thật khiến người ta phục."
   },
   {
    "zh": "她一边照顾生病的父母，一边读完了博士，我打心底里佩服她。",
    "py": "Tā yìbiān zhàogu shēngbìng de fùmǔ, yìbiān dúwán le bóshì, wǒ dǎ xīndǐ lǐ pèifú tā.",
    "vn": "Cô ấy vừa chăm bố mẹ ốm vừa học xong tiến sĩ, tôi phục cô ấy từ tận đáy lòng."
   },
   {
    "zh": "不得不佩服商家的营销手段，一个普通的杯子竟然能卖出天价。",
    "py": "Bùdébù pèifú shāngjiā de yíngxiāo shǒuduàn, yí ge pǔtōng de bēizi jìngrán néng màichū tiān jià.",
    "vn": "Không thể không phục chiêu tiếp thị của người bán: một cái cốc bình thường mà bán được giá trên trời."
   }
  ],
  "colloFull": [
   {
    "zh": "让人佩服",
    "py": "ràng rén pèifú",
    "vn": "khiến người ta nể phục"
   },
   {
    "zh": "佩服得五体投地",
    "py": "pèifú de wǔtǐ-tóudì",
    "vn": "phục sát đất"
   },
   {
    "zh": "打心底里佩服",
    "py": "dǎ xīndǐ lǐ pèifú",
    "vn": "phục từ đáy lòng"
   },
   {
    "zh": "佩服他的勇气",
    "py": "pèifú tā de yǒngqì",
    "vn": "phục lòng dũng cảm của anh ấy"
   },
   {
    "zh": "不得不佩服",
    "py": "bùdébù pèifú",
    "vn": "không thể không phục"
   }
  ],
  "patterns": [
   {
    "s": "让人 / 令人 + 佩服",
    "m": "khiến người ta nể phục"
   },
   {
    "s": "佩服 + 某人 + 的 + 品质",
    "m": "phục (phẩm chất) của ai"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tuy không đồng ý với quan điểm của anh ta, nhưng tôi phục sự kiên trì của anh ta.",
    "answer": "虽然我不同意他的观点，但是很佩服他的坚持。",
    "answerPy": "Suīrán wǒ bù tóngyì tā de guāndiǎn, dànshì hěn pèifú tā de jiānchí.",
    "note": "虽然……但是……; 佩服 + 的 + danh từ.",
    "pair": "佩服"
   },
   {
    "promptLang": "vi",
    "prompt": "Một mình cô ấy chống đỡ cả công ty, ai cũng phải nể.",
    "answer": "她一个人撑起了整个公司，任谁都不得不佩服。",
    "answerPy": "Tā yí ge rén chēng qǐ le zhěnggè gōngsī, rèn shéi dōu bùdébù pèifú.",
    "note": "Ôn 任谁都 (từ 15) + 不得不.",
    "pair": "不得不佩服"
   }
  ]
 },
 {
  "n": 28,
  "zh": "蹭",
  "py": "cèng",
  "pos": "Động từ",
  "vn": "ké, ăn chực, dùng chùa",
  "hv": "thặng",
  "em": "🐾",
  "lesson": 1,
  "explain": [
   "Sách: 就着某种机会不出代价而跟着得到好处；揩油 — nhân một dịp nào đó, không bỏ ra gì mà vẫn được hưởng lợi theo; kiếm chác. Sách cho ví dụ: 蹭他的车上班 (đi nhờ xe anh ấy đi làm) | 蹭吃蹭喝 (ăn chực uống chực). Nghĩa gốc: cọ, chà (蹭破了皮 — cọ trầy da).",
   "词语搭配 của sách: 蹭饭 (ăn ké), 蹭网 (dùng chùa wifi), 蹭课 (học ké — dự giờ lớp không đăng ký), 蹭热度 (ké độ hot). Trong bài: 蹭IP, 想蹭就可以蹭, 跨界蹭个热度. Khẩu ngữ, sắc thái từ trêu đùa đến chê. Tiếng Việt rất khớp: “ké”, “chực”, “chùa”."
  ],
  "usage": "Hay gặp: 蹭饭, 蹭网, 蹭课, 蹭车, 蹭热度, 蹭IP, 蹭吃蹭喝 (词语搭配 của sách: ～饭 | ～网 | ～课 | ～热度).",
  "collo": [
   "蹭饭",
   "蹭网",
   "蹭课",
   "蹭热度"
  ],
  "ex_zh": "在保护知识产权力度不断强化的背景下，有些名字或商标不是想模仿就能模仿、想蹭就可以蹭的。",
  "ex_py": "Zài bǎohù zhīshi chǎnquán lìdù búduàn qiánghuà de bèijǐng xià, yǒuxiē míngzi huò shāngbiāo bú shì xiǎng mófǎng jiù néng mófǎng, xiǎng cèng jiù kěyǐ cèng de.",
  "ex_vn": "Trong bối cảnh việc bảo vệ sở hữu trí tuệ ngày càng được siết chặt, có những cái tên hay nhãn hiệu đâu phải muốn nhái là nhái, muốn ké là ké.",
  "exList": [
   {
    "zh": "在保护知识产权力度不断强化的背景下，有些名字或商标不是想模仿就能模仿、想蹭就可以蹭的。",
    "py": "Zài bǎohù zhīshi chǎnquán lìdù búduàn qiánghuà de bèijǐng xià, yǒuxiē míngzi huò shāngbiāo bú shì xiǎng mófǎng jiù néng mófǎng, xiǎng cèng jiù kěyǐ cèng de.",
    "vn": "Trong bối cảnh việc bảo vệ sở hữu trí tuệ ngày càng được siết chặt, có những cái tên hay nhãn hiệu đâu phải muốn nhái là nhái, muốn ké là ké."
   },
   {
    "zh": "弟弟回家一开冰箱，发现只剩鸡蛋，便决定去朋友家蹭一顿饭。",
    "py": "Dìdi huíjiā yì kāi bīngxiāng, fāxiàn zhǐ shèng jīdàn, biàn juédìng qù péngyou jiā cèng yí dùn fàn.",
    "vn": "Em trai về nhà mở tủ lạnh thấy chỉ còn trứng, bèn quyết định sang nhà bạn ăn ké một bữa. (Ví dụ 词语搭配 của sách)"
   },
   {
    "zh": "早年间，大多数名人明星主要作用就是个“靶子”，对别人“蹭热度”的行为都躲得远远的。",
    "py": "Zǎoniánjiān, dàduōshù míngrén míngxīng zhǔyào zuòyòng jiùshì gè “bǎzi”, duì biérén “cèng rèdù” de xíngwéi dōu duǒ de yuǎnyuǎn de.",
    "vn": "Những năm trước, phần lớn người nổi tiếng chủ yếu chỉ đóng vai “cái bia”, với hành vi “ké độ hot” của người khác thì đều tránh thật xa. (Ví dụ 词语搭配 của sách)"
   }
  ],
  "colloFull": [
   {
    "zh": "蹭饭",
    "py": "cèng fàn",
    "vn": "ăn ké, ăn chực"
   },
   {
    "zh": "蹭网",
    "py": "cèng wǎng",
    "vn": "dùng chùa wifi"
   },
   {
    "zh": "蹭课",
    "py": "cèng kè",
    "vn": "học ké"
   },
   {
    "zh": "蹭热度",
    "py": "cèng rèdù",
    "vn": "ké độ hot"
   },
   {
    "zh": "蹭吃蹭喝",
    "py": "cèng chī cèng hē",
    "vn": "ăn chực uống chực"
   }
  ],
  "patterns": [
   {
    "s": "蹭 + 饭 / 网 / 课 / 车 / 热度",
    "m": "ké cơm / wifi / lớp / xe / độ hot"
   },
   {
    "s": "蹭 + 某人 + 的 + N",
    "m": "ké … của ai"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Hồi đại học, tôi thường đi học ké lớp của khoa khác, cũng học được không ít thứ.",
    "answer": "上大学的时候，我常去别的系蹭课，也学到了不少东西。",
    "answerPy": "Shàng dàxué de shíhou, wǒ cháng qù biéde xì cèng kè, yě xuédào le bùshǎo dōngxi.",
    "note": "蹭课 (词语搭配 của sách).",
    "pair": "蹭课"
   },
   {
    "promptLang": "vi",
    "prompt": "Hàng xóm đặt mật khẩu wifi rồi, không dùng chùa được nữa.",
    "answer": "邻居给无线网设了密码，再也蹭不了网了。",
    "answerPy": "Línjū gěi wúxiàn wǎng shè le mìmǎ, zài yě cèng bu le wǎng le.",
    "note": "V不了 = không … được nữa; 蹭网 là động từ li hợp: 蹭不了网.",
    "pair": "蹭网"
   }
  ]
 },
 {
  "n": 29,
  "zh": "说得过去",
  "py": "shuō de guòqù",
  "pos": "Cụm từ",
  "vn": "tạm chấp nhận được, nói ra cũng hợp lý",
  "hv": "thuyết đắc quá khứ",
  "em": "👌",
  "lesson": 1,
  "explain": [
   "Sách: 对某种情况基本可以接受 — về cơ bản có thể chấp nhận một tình huống nào đó. (Sách phiên shuō·de guòqù: 得 đọc nhẹ.) Trong bài: 很多“蹭IP”的行为可不是“好玩”就能说得过去的 — nhiều hành vi ké IP đâu phải cứ bảo “cho vui” là xuôi.",
   "Dạng phủ định: 说不过去 (không thể chấp nhận, vô lý, khó coi): 这样做太说不过去了. Hay dùng sau 还 / 也: 还说得过去 (cũng tạm được). Khẩu ngữ. Tiếng Việt: “tạm được”, “coi được”, “nghe cũng xuôi”, “hợp tình hợp lý”; phủ định: “không coi được”, “nói không xuôi”."
  ],
  "usage": "Hay gặp: 还说得过去, 说不过去, 怎么也说不过去, 情理上说得过去. (từ mở rộng *)",
  "collo": [
   "还说得过去",
   "说不过去",
   "怎么也说不过去",
   "情理上说得过去"
  ],
  "ex_zh": "然而，很多“蹭IP”的行为可不是“好玩”就能说得过去的，还得经受法律的审视。",
  "ex_py": "Rán'ér, hěn duō “cèng IP” de xíngwéi kě bú shì “hǎowán” jiù néng shuō de guòqù de, hái děi jīngshòu fǎlǜ de shěnshì.",
  "ex_vn": "Thế nhưng, nhiều hành vi “ké IP” đâu phải cứ bảo “cho vui” là xong; chúng còn phải chịu sự xem xét của pháp luật.",
  "exList": [
   {
    "zh": "然而，很多“蹭IP”的行为可不是“好玩”就能说得过去的，还得经受法律的审视。",
    "py": "Rán'ér, hěn duō “cèng IP” de xíngwéi kě bú shì “hǎowán” jiù néng shuō de guòqù de, hái děi jīngshòu fǎlǜ de shěnshì.",
    "vn": "Thế nhưng, nhiều hành vi “ké IP” đâu phải cứ bảo “cho vui” là xong; chúng còn phải chịu sự xem xét của pháp luật."
   },
   {
    "zh": "这家饭店的菜味道还说得过去，就是价钱贵了点儿。",
    "py": "Zhè jiā fàndiàn de cài wèidào hái shuō de guòqù, jiùshì jiàqián guì le diǎnr.",
    "vn": "Đồ ăn của nhà hàng này vị cũng tạm được, chỉ có giá hơi đắt."
   },
   {
    "zh": "他迟到是因为路上出了车祸，这个理由倒也说得过去。",
    "py": "Tā chídào shì yīnwèi lùshang chū le chēhuò, zhège lǐyóu dǎo yě shuō de guòqù.",
    "vn": "Anh ấy đến muộn vì trên đường gặp tai nạn, lý do này nghe cũng xuôi."
   }
  ],
  "colloFull": [
   {
    "zh": "还说得过去",
    "py": "hái shuō de guòqù",
    "vn": "cũng tạm được"
   },
   {
    "zh": "说不过去",
    "py": "shuō bú guòqu",
    "vn": "không chấp nhận được"
   },
   {
    "zh": "怎么也说不过去",
    "py": "zěnme yě shuō bú guòqu",
    "vn": "thế nào cũng không xuôi"
   },
   {
    "zh": "情理上说得过去",
    "py": "qínglǐ shàng shuō de guòqù",
    "vn": "hợp tình hợp lý"
   },
   {
    "zh": "勉强说得过去",
    "py": "miǎnqiǎng shuō de guòqù",
    "vn": "tạm chấp nhận được"
   }
  ],
  "patterns": [
   {
    "s": "……还说得过去",
    "m": "… cũng tạm được"
   },
   {
    "s": "……（怎么也）说不过去",
    "m": "… (thế nào cũng) không chấp nhận được"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Bài luận của em nội dung tạm được, nhưng lỗi chữ hơi nhiều.",
    "answer": "你的作文内容还说得过去，可是错别字有点儿多。",
    "answerPy": "Nǐ de zuòwén nèiróng hái shuō de guòqù, kěshì cuòbiézì yǒudiǎnr duō.",
    "note": "还说得过去 + 可是…….",
    "pair": "还说得过去"
   },
   {
    "promptLang": "vi",
    "prompt": "Nhận tiền rồi mà không làm việc, về tình về lý đều không xuôi.",
    "answer": "拿了钱却不办事，于情于理都说不过去。",
    "answerPy": "Ná le qián què bú bànshì, yú qíng yú lǐ dōu shuō bú guòqu.",
    "note": "于情于理 = về tình về lý; 说不过去.",
    "pair": "说不过去"
   }
  ]
 },
 {
  "n": 30,
  "zh": "经受",
  "py": "jīngshòu",
  "pos": "Động từ",
  "vn": "chịu đựng, trải qua (thử thách)",
  "hv": "kinh thụ",
  "em": "🛡️",
  "lesson": 1,
  "explain": [
   "Sách: 受到 — chịu, gặp phải. Thực tế 经受 mang nghĩa “trải qua và chịu đựng” những thứ NẶNG NỀ: thử thách, giày vò, đả kích. Trong bài: 还得经受法律的审视 — còn phải chịu sự soi xét của pháp luật.",
   "词语搭配 của sách: 经受考验 (chịu thử thách), 经受折磨 (chịu giày vò), 经受打击 (chịu đả kích), 经受历练 / 磨炼 (trải qua rèn luyện). Hay kết hợp bổ ngữ: 经受住 (chịu được), 经受不住 / 经受不起 (không chịu nổi). Phân biệt: 受到 rộng (受到欢迎 — được hoan nghênh); 经受 chỉ đi với điều gian khổ, KHÔNG nói ×经受欢迎. Tiếng Việt: “chịu đựng”, “trải qua”, “vượt qua (thử thách)”."
  ],
  "usage": "Hay gặp: 经受考验 / 折磨 / 打击 / 历练 / 磨炼 (词语搭配 của sách), 经受住, 经受不住.",
  "collo": [
   "经受考验",
   "经受折磨",
   "经受打击",
   "经受历练"
  ],
  "ex_zh": "然而，很多“蹭IP”的行为可不是“好玩”就能说得过去的，还得经受法律的审视。",
  "ex_py": "Rán'ér, hěn duō “cèng IP” de xíngwéi kě bú shì “hǎowán” jiù néng shuō de guòqù de, hái děi jīngshòu fǎlǜ de shěnshì.",
  "ex_vn": "Thế nhưng, nhiều hành vi “ké IP” đâu phải cứ bảo “cho vui” là xong; chúng còn phải chịu sự xem xét của pháp luật.",
  "exList": [
   {
    "zh": "然而，很多“蹭IP”的行为可不是“好玩”就能说得过去的，还得经受法律的审视。",
    "py": "Rán'ér, hěn duō “cèng IP” de xíngwéi kě bú shì “hǎowán” jiù néng shuō de guòqù de, hái děi jīngshòu fǎlǜ de shěnshì.",
    "vn": "Thế nhưng, nhiều hành vi “ké IP” đâu phải cứ bảo “cho vui” là xong; chúng còn phải chịu sự xem xét của pháp luật."
   },
   {
    "zh": "地球一定能经受住全球变暖，经受不住的也许是我们人类。",
    "py": "Dìqiú yídìng néng jīngshòu zhù quánqiú biànnuǎn, jīngshòu bú zhù de yěxǔ shì wǒmen rénlèi.",
    "vn": "Trái Đất chắc chắn chịu được sự nóng lên toàn cầu; thứ không chịu nổi có lẽ là loài người chúng ta. (Ví dụ 词语搭配 của sách)"
   },
   {
    "zh": "哥哥大学毕业后参了军，在部队里经受了磨炼。",
    "py": "Gēge dàxué bìyè hòu cān le jūn, zài bùduì lǐ jīngshòu le móliàn.",
    "vn": "Anh trai tốt nghiệp đại học rồi đi bộ đội, được tôi luyện trong quân ngũ. (Ví dụ 词语搭配 của sách)"
   }
  ],
  "colloFull": [
   {
    "zh": "经受考验",
    "py": "jīngshòu kǎoyàn",
    "vn": "chịu thử thách"
   },
   {
    "zh": "经受折磨",
    "py": "jīngshòu zhémó",
    "vn": "chịu giày vò"
   },
   {
    "zh": "经受打击",
    "py": "jīngshòu dǎjī",
    "vn": "chịu đả kích"
   },
   {
    "zh": "经受历练",
    "py": "jīngshòu lìliàn",
    "vn": "trải qua rèn luyện"
   },
   {
    "zh": "经受磨炼",
    "py": "jīngshòu móliàn",
    "vn": "trải qua tôi luyện"
   }
  ],
  "patterns": [
   {
    "s": "经受 + 考验 / 折磨 / 打击 / 磨炼",
    "m": "chịu thử thách / giày vò / đả kích / tôi luyện"
   },
   {
    "s": "经受得住 / 经受不住 + N",
    "m": "chịu được / không chịu nổi …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Tình bạn chân chính có thể chịu được thử thách của thời gian.",
    "answer": "真正的友谊经受得住时间的考验。",
    "answerPy": "Zhēnzhèng de yǒuyì jīngshòu de zhù shíjiān de kǎoyàn.",
    "note": "经受得住 + 考验.",
    "pair": "经受考验"
   },
   {
    "promptLang": "vi",
    "prompt": "Liên tiếp thất bại mấy lần, anh ấy suýt nữa không chịu nổi đả kích.",
    "answer": "一连失败了好几次，他差点儿经受不住打击。",
    "answerPy": "Yìlián shībài le hǎojǐ cì, tā chàdiǎnr jīngshòu bú zhù dǎjī.",
    "note": "Ôn 一连 (顶石 Bài 19); 差点儿 + V.",
    "pair": "经受打击"
   }
  ]
 },
 {
  "n": 31,
  "zh": "力度",
  "py": "lìdù",
  "pos": "Danh từ",
  "vn": "mức độ mạnh, cường độ (của biện pháp)",
  "hv": "lực độ",
  "em": "💪",
  "lesson": 1,
  "explain": [
   "Sách: 力量大小的程度；力量的强度 — mức độ lớn nhỏ của sức lực; cường độ của lực. Trong bài: 在保护知识产权力度不断强化的背景下 — trong bối cảnh mức độ bảo vệ sở hữu trí tuệ không ngừng được tăng cường.",
   "Trong văn bản chính sách, báo chí, 力度 gần như luôn đi với các động từ 加大 / 加强 / 强化 (tăng cường) và danh từ chỉ biện pháp: 打击力度 (mức độ trấn áp), 监管力度 (mức độ giám sát), 执法力度, 改革力度, 保护力度. Tiếng Việt: thường không dịch thành danh từ mà chuyển thành động từ: 加大打击力度 = “mạnh tay trấn áp hơn”, “siết chặt”. Hán Việt “lực độ” không dùng."
  ],
  "usage": "Hay gặp: 加大力度, 打击力度, 监管力度, 执法力度, 保护力度不断强化.",
  "collo": [
   "加大力度",
   "打击力度",
   "监管力度",
   "执法力度"
  ],
  "ex_zh": "在保护知识产权力度不断强化的背景下，有些名字或商标不是想模仿就能模仿、想蹭就可以蹭的。",
  "ex_py": "Zài bǎohù zhīshi chǎnquán lìdù búduàn qiánghuà de bèijǐng xià, yǒuxiē míngzi huò shāngbiāo bú shì xiǎng mófǎng jiù néng mófǎng, xiǎng cèng jiù kěyǐ cèng de.",
  "ex_vn": "Trong bối cảnh việc bảo vệ sở hữu trí tuệ ngày càng được siết chặt, có những cái tên hay nhãn hiệu đâu phải muốn nhái là nhái, muốn ké là ké.",
  "exList": [
   {
    "zh": "在保护知识产权力度不断强化的背景下，有些名字或商标不是想模仿就能模仿、想蹭就可以蹭的。",
    "py": "Zài bǎohù zhīshi chǎnquán lìdù búduàn qiánghuà de bèijǐng xià, yǒuxiē míngzi huò shāngbiāo bú shì xiǎng mófǎng jiù néng mófǎng, xiǎng cèng jiù kěyǐ cèng de.",
    "vn": "Trong bối cảnh việc bảo vệ sở hữu trí tuệ ngày càng được siết chặt, có những cái tên hay nhãn hiệu đâu phải muốn nhái là nhái, muốn ké là ké."
   },
   {
    "zh": "近年来，有关部门加大了对假冒伪劣商品的打击力度。",
    "py": "Jìnnián lái, yǒuguān bùmén jiādà le duì jiǎmào-wěiliè shāngpǐn de dǎjī lìdù.",
    "vn": "Những năm gần đây, các cơ quan hữu quan đã mạnh tay hơn trong việc trấn áp hàng giả, hàng kém chất lượng."
   },
   {
    "zh": "这项政策方向是对的，只是执行的力度还不够。",
    "py": "Zhè xiàng zhèngcè fāngxiàng shì duì de, zhǐshì zhíxíng de lìdù hái bú gòu.",
    "vn": "Phương hướng của chính sách này là đúng, chỉ có điều mức độ thực thi còn chưa đủ mạnh."
   }
  ],
  "colloFull": [
   {
    "zh": "加大力度",
    "py": "jiādà lìdù",
    "vn": "tăng cường, mạnh tay hơn"
   },
   {
    "zh": "打击力度",
    "py": "dǎjī lìdù",
    "vn": "mức độ trấn áp"
   },
   {
    "zh": "监管力度",
    "py": "jiānguǎn lìdù",
    "vn": "mức độ giám sát"
   },
   {
    "zh": "执法力度",
    "py": "zhífǎ lìdù",
    "vn": "mức độ thực thi pháp luật"
   },
   {
    "zh": "保护力度",
    "py": "bǎohù lìdù",
    "vn": "mức độ bảo vệ"
   }
  ],
  "patterns": [
   {
    "s": "加大 / 加强 + 对……的 + 打击 / 监管 + 力度",
    "m": "mạnh tay hơn trong việc trấn áp / giám sát …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nhà trường cần siết chặt hơn việc quản lý gian lận trong thi cử.",
    "answer": "学校应该加大对考试作弊的管理力度。",
    "answerPy": "Xuéxiào yīnggāi jiādà duì kǎoshì zuòbì de guǎnlǐ lìdù.",
    "note": "加大对……的……力度 — khung câu văn bản chính sách.",
    "pair": "加大力度"
   },
   {
    "promptLang": "vi",
    "prompt": "Mức độ xử phạt quá nhẹ thì kẻ vi phạm chỉ càng không kiêng nể gì.",
    "answer": "处罚力度太轻，违法者只会越发肆无忌惮。",
    "answerPy": "Chǔfá lìdù tài qīng, wéifǎ zhě zhǐ huì yuèfā sìwújìdàn.",
    "note": "Ôn 越发 (顶石 Bài 2), 肆无忌惮 (顶石 Bài 16).",
    "pair": "力度"
   }
  ]
 },
 {
  "n": 32,
  "zh": "明摆着",
  "py": "míngbǎizhe",
  "pos": "Động từ",
  "vn": "rành rành, rõ như ban ngày",
  "hv": "minh bãi trước",
  "em": "👀",
  "lesson": 1,
  "explain": [
   "Sách: 明显地摆在眼前，容易看得清楚 — bày ra rõ ràng trước mắt, dễ nhìn thấy. Sách cho ví dụ: 道理明摆着，用不着解释 (lý lẽ rành rành, không cần giải thích) | 明摆着有困难，他还是硬把这活儿揽下来了 (rõ ràng là có khó khăn mà anh ấy vẫn cố nhận việc này). Trong bài: 明摆着是两种行业 — rõ rành rành là hai ngành khác nhau.",
   "Khẩu ngữ, giọng khẳng định mạnh, hay dùng trong câu hỏi tu từ: ……不是明摆着的吗？ Là điểm ngữ pháp 7 (明摆着……). Phân biệt: 明明 (rõ ràng là … vậy mà — nhấn mâu thuẫn); 明摆着 nhấn “ai cũng thấy”. Tiếng Việt: “rành rành”, “rõ mười mươi”, “sờ sờ ra đó”."
  ],
  "usage": "Hay gặp: 明摆着 + 是 / 有……, ……是明摆着的, 事实明摆着. (từ mở rộng *)",
  "collo": [
   "事实明摆着",
   "明摆着是",
   "明摆着的事",
   "道理明摆着"
  ],
  "ex_zh": "“明摆着是两种行业，消费者怎么可能混淆呢？”",
  "ex_py": "“Míngbǎizhe shì liǎng zhǒng hángyè, xiāofèizhě zěnme kěnéng hùnxiáo ne?”",
  "ex_vn": "“Rõ rành rành là hai ngành khác nhau, người tiêu dùng sao mà nhầm được?”",
  "exList": [
   {
    "zh": "“明摆着是两种行业，消费者怎么可能混淆呢？”",
    "py": "“Míngbǎizhe shì liǎng zhǒng hángyè, xiāofèizhě zěnme kěnéng hùnxiáo ne?”",
    "vn": "“Rõ rành rành là hai ngành khác nhau, người tiêu dùng sao mà nhầm được?”"
   },
   {
    "zh": "道理明摆着，用不着解释。",
    "py": "Dàolǐ míngbǎizhe, yòngbuzháo jiěshì.",
    "vn": "Lý lẽ rành rành ra đó, không cần giải thích. (ví dụ trong bảng từ của sách)"
   },
   {
    "zh": "他让新来的员工一个人干三个人的活，这明摆着是欺负人。",
    "py": "Tā ràng xīnlái de yuángōng yí ge rén gàn sān ge rén de huó, zhè míngbǎizhe shì qīfu rén.",
    "vn": "Hắn bắt nhân viên mới một mình làm việc của ba người, rõ ràng là bắt nạt người ta."
   }
  ],
  "colloFull": [
   {
    "zh": "事实明摆着",
    "py": "shìshí míngbǎizhe",
    "vn": "sự thật rành rành"
   },
   {
    "zh": "明摆着是",
    "py": "míngbǎizhe shì",
    "vn": "rõ ràng là"
   },
   {
    "zh": "明摆着的事",
    "py": "míngbǎizhe de shì",
    "vn": "chuyện rõ mười mươi"
   },
   {
    "zh": "道理明摆着",
    "py": "dàolǐ míngbǎizhe",
    "vn": "lý lẽ rành rành"
   },
   {
    "zh": "明摆着欺负人",
    "py": "míngbǎizhe qīfu rén",
    "vn": "rõ ràng là bắt nạt người ta"
   }
  ],
  "patterns": [
   {
    "s": "明摆着 + 是 / 有 + ……",
    "m": "rõ ràng là / có …"
   },
   {
    "s": "……是明摆着的",
    "m": "… là chuyện rành rành"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Kết quả rành rành ra đó, còn cần bàn cái gì nữa?",
    "answer": "结果是明摆着的，还有什么好讨论的？",
    "answerPy": "Jiéguǒ shì míngbǎizhe de, hái yǒu shénme hǎo tǎolùn de?",
    "note": "……是明摆着的; 有什么好 + V + 的 (câu hỏi tu từ).",
    "pair": "明摆着"
   },
   {
    "promptLang": "vi",
    "prompt": "Rõ ràng là đi ké độ hot, vậy mà còn nói là “trùng hợp”.",
    "answer": "明摆着是蹭热度，却还说是“巧合”。",
    "answerPy": "Míngbǎizhe shì cèng rèdù, què hái shuō shì “qiǎohé”.",
    "note": "明摆着 + 是; 却 chuyển ý.",
    "pair": "明摆着"
   }
  ]
 },
 {
  "n": 33,
  "zh": "混淆",
  "py": "hùnxiáo",
  "pos": "Động từ",
  "vn": "nhầm lẫn, lẫn lộn",
  "hv": "hỗn hào",
  "em": "🌀",
  "lesson": 1,
  "explain": [
   "Sách: 混杂；界限模糊（多用于抽象事物）— trộn lẫn; ranh giới mờ đi (phần nhiều dùng cho sự vật trừu tượng). Sách cho ví dụ: 混淆黑白 (đánh tráo trắng đen). Trong bài: 消费者怎么可能混淆呢？ — người tiêu dùng sao có thể nhầm lẫn được?",
   "Hai cách dùng: (1) tự động từ: 两个概念容易混淆 (hai khái niệm dễ lẫn); (2) động từ có tân ngữ, thường là CỐ Ý làm lẫn lộn: 混淆是非 / 黑白 (đảo lộn phải trái), 混淆视听 (làm rối mắt rối tai thiên hạ). Chú ý đọc xiáo (淆 không đọc yáo). Trong luật nhãn hiệu, 容易混淆 (dễ gây nhầm lẫn) chính là căn cứ để xét xâm phạm. Tiếng Việt: “nhầm lẫn”, “lẫn lộn”, “đánh lận”."
  ],
  "usage": "Hay gặp: 容易混淆, 混淆是非, 混淆黑白, 混淆视听, 把A和B混淆起来.",
  "collo": [
   "容易混淆",
   "混淆是非",
   "混淆黑白",
   "混淆视听"
  ],
  "ex_zh": "“明摆着是两种行业，消费者怎么可能混淆呢？”",
  "ex_py": "“Míngbǎizhe shì liǎng zhǒng hángyè, xiāofèizhě zěnme kěnéng hùnxiáo ne?”",
  "ex_vn": "“Rõ rành rành là hai ngành khác nhau, người tiêu dùng sao mà nhầm được?”",
  "exList": [
   {
    "zh": "“明摆着是两种行业，消费者怎么可能混淆呢？”",
    "py": "“Míngbǎizhe shì liǎng zhǒng hángyè, xiāofèizhě zěnme kěnéng hùnxiáo ne?”",
    "vn": "“Rõ rành rành là hai ngành khác nhau, người tiêu dùng sao mà nhầm được?”"
   },
   {
    "zh": "“己”和“已”长得很像，初学者特别容易混淆。",
    "py": "“Jǐ” hé “yǐ” zhǎng de hěn xiàng, chūxuézhě tèbié róngyì hùnxiáo.",
    "vn": "Chữ “己” và “已” trông rất giống nhau, người mới học đặc biệt dễ nhầm lẫn."
   },
   {
    "zh": "有些人故意散布谣言，企图混淆视听。",
    "py": "Yǒuxiē rén gùyì sànbù yáoyán, qǐtú hùnxiáo shìtīng.",
    "vn": "Có những kẻ cố tình tung tin đồn, mưu toan làm rối loạn nhận thức của dư luận."
   }
  ],
  "colloFull": [
   {
    "zh": "容易混淆",
    "py": "róngyì hùnxiáo",
    "vn": "dễ nhầm lẫn"
   },
   {
    "zh": "混淆是非",
    "py": "hùnxiáo shìfēi",
    "vn": "đảo lộn phải trái"
   },
   {
    "zh": "混淆黑白",
    "py": "hùnxiáo hēibái",
    "vn": "đánh tráo trắng đen"
   },
   {
    "zh": "混淆视听",
    "py": "hùnxiáo shìtīng",
    "vn": "gây rối nhận thức dư luận"
   },
   {
    "zh": "混淆概念",
    "py": "hùnxiáo gàiniàn",
    "vn": "lẫn lộn khái niệm"
   }
  ],
  "patterns": [
   {
    "s": "A和B + 容易混淆",
    "m": "A và B dễ lẫn"
   },
   {
    "s": "把A和B + 混淆（起来）",
    "m": "lẫn lộn A với B"
   },
   {
    "s": "混淆 + 是非 / 黑白 / 视听",
    "m": "đảo lộn phải trái / trắng đen / làm rối dư luận"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đừng lẫn lộn “tự do” với “muốn làm gì thì làm”.",
    "answer": "不要把“自由”和“为所欲为”混淆起来。",
    "answerPy": "Búyào bǎ “zìyóu” hé “wéisuǒyùwéi” hùnxiáo qǐlai.",
    "note": "把A和B混淆起来; 为所欲为 = muốn làm gì thì làm.",
    "pair": "混淆"
   },
   {
    "promptLang": "vi",
    "prompt": "Bao bì của hai nhãn hàng giống hệt nhau, người già đi chợ rất dễ nhầm.",
    "answer": "两个品牌的包装酷似，老人买东西时很容易混淆。",
    "answerPy": "Liǎng ge pǐnpái de bāozhuāng kùsì, lǎorén mǎi dōngxi shí hěn róngyì hùnxiáo.",
    "note": "酷似 (từ 7) + 容易混淆.",
    "pair": "容易混淆"
   }
  ]
 },
 {
  "n": 34,
  "zh": "败诉",
  "py": "bàisù",
  "pos": "Động từ",
  "vn": "thua kiện",
  "hv": "bại tố",
  "em": "📉",
  "lesson": 1,
  "explain": [
   "Sách: 诉讼中当事人的一方受到不利的判决 — trong vụ kiện, một bên đương sự nhận phán quyết bất lợi. 败 = thua, 诉 = tố tụng. Trong bài: 《今日头条》不仅有可能败诉 — 《今日头条》 không chỉ có thể thua kiện.",
   "Đối lập: 胜诉 (thắng kiện). Hay gặp: 一审败诉 (thua kiện ở sơ thẩm), 败诉方 (bên thua kiện), 被判败诉. Khẩu ngữ: 打输官司 / 输了官司. Hán Việt “bại tố” không dùng; tiếng Việt: “thua kiện”."
  ],
  "usage": "Hay gặp: 败诉, 胜诉, 一审败诉, 败诉方, 被判败诉. (từ mở rộng *)",
  "collo": [
   "一审败诉",
   "败诉方",
   "被判败诉",
   "胜诉"
  ],
  "ex_zh": "“《今日头条》不仅有可能败诉，还有可能为今日油条打了一波好广告。”",
  "ex_py": "“«Jīnrì Tóutiáo» bùjǐn yǒu kěnéng bàisù, hái yǒu kěnéng wèi Jīnrì Yóutiáo dǎ le yì bō hǎo guǎnggào.”",
  "ex_vn": "“《今日头条》 không chỉ có thể thua kiện, mà còn có thể vô tình quảng cáo không công một đợt cho 今日油条.”",
  "exList": [
   {
    "zh": "“《今日头条》不仅有可能败诉，还有可能为今日油条打了一波好广告。”",
    "py": "“«Jīnrì Tóutiáo» bùjǐn yǒu kěnéng bàisù, hái yǒu kěnéng wèi Jīnrì Yóutiáo dǎ le yì bō hǎo guǎnggào.”",
    "vn": "“《今日头条》 không chỉ có thể thua kiện, mà còn có thể vô tình quảng cáo không công một đợt cho 今日油条.”"
   },
   {
    "zh": "一审败诉后，这家公司表示不服，决定继续上诉。",
    "py": "Yìshěn bàisù hòu, zhè jiā gōngsī biǎoshì bùfú, juédìng jìxù shàngsù.",
    "vn": "Sau khi thua kiện ở sơ thẩm, công ty này tỏ ý không phục và quyết định tiếp tục kháng cáo."
   },
   {
    "zh": "按照规定，诉讼费一般由败诉方承担。",
    "py": "Ànzhào guīdìng, sùsòngfèi yìbān yóu bàisù fāng chéngdān.",
    "vn": "Theo quy định, án phí thường do bên thua kiện chịu."
   }
  ],
  "colloFull": [
   {
    "zh": "一审败诉",
    "py": "yìshěn bàisù",
    "vn": "thua kiện sơ thẩm"
   },
   {
    "zh": "败诉方",
    "py": "bàisù fāng",
    "vn": "bên thua kiện"
   },
   {
    "zh": "被判败诉",
    "py": "bèi pàn bàisù",
    "vn": "bị xử thua kiện"
   },
   {
    "zh": "胜诉",
    "py": "shèngsù",
    "vn": "thắng kiện"
   },
   {
    "zh": "担心败诉",
    "py": "dānxīn bàisù",
    "vn": "lo thua kiện"
   }
  ],
  "patterns": [
   {
    "s": "（一审 / 二审）+ 败诉",
    "m": "thua kiện (sơ thẩm / phúc thẩm)"
   },
   {
    "s": "败诉方 + 承担 + 费用",
    "m": "bên thua kiện chịu chi phí"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Biết rõ có thể thua kiện, ông ấy vẫn quyết ra toà để đòi lại công bằng.",
    "answer": "明知可能败诉，他还是决定打这场官司，讨个公道。",
    "answerPy": "Míng zhī kěnéng bàisù, tā háishi juédìng dǎ zhè chǎng guānsi, tǎo gè gōngdao.",
    "note": "明知……还是……; 讨个公道 = đòi lẽ công bằng.",
    "pair": "败诉"
   },
   {
    "promptLang": "vi",
    "prompt": "Thua kiện rồi thì phải bồi thường, đó là chuyện đương nhiên.",
    "answer": "败诉了就得赔偿，这是理所当然的。",
    "answerPy": "Bàisù le jiù děi péicháng, zhè shì lǐsuǒdāngrán de.",
    "note": "Ôn 理所当然 (顶石 Bài 14).",
    "pair": "败诉"
   }
  ]
 },
 {
  "n": 35,
  "zh": "操心",
  "py": "cāoxīn",
  "pos": "Động từ",
  "vn": "lo lắng, bận tâm, lo toan",
  "hv": "thao tâm",
  "em": "😟",
  "lesson": 1,
  "explain": [
   "Sách: 费心考虑和料理 — hao tâm suy nghĩ và lo liệu. Là động từ li hợp: 操了不少心, 操碎了心 (lo đến nát lòng). Trong bài: 爱操心的网友 — những cư dân mạng hay lo chuyện (lo thay cho công ty lớn).",
   "Cấu trúc: 为 / 替 + người / việc + 操心; 别操心了 (đừng lo nữa); 让人操心 / 不让人操心 (khiến người ta phải lo / không phải lo). Sắc thái ấm áp, khẩu ngữ (cha mẹ lo cho con). So sánh: 担心 = lo (sợ điều xấu xảy ra); 操心 = lo toan, bỏ công sức lo liệu. Tiếng Việt: “lo”, “bận tâm”, “lo toan”, “lo bò trắng răng” (爱操心 có khi mang ý trêu đó)."
  ],
  "usage": "Hay gặp: 为……操心, 替……操心, 操心事, 操碎了心, 爱操心, 不让人操心.",
  "collo": [
   "为孩子操心",
   "操碎了心",
   "爱操心",
   "不让人操心"
  ],
  "ex_zh": "也有爱操心的网友认为，“大公司花了几十上百万设计出来的商标，转眼就被抄过去，这种行为不被制止，将会有更多山寨。”",
  "ex_py": "Yě yǒu ài cāoxīn de wǎngyǒu rènwéi, “dà gōngsī huā le jǐshí shàng bǎi wàn shèjì chūlai de shāngbiāo, zhuǎnyǎn jiù bèi chāo guòqu, zhè zhǒng xíngwéi bú bèi zhìzhǐ, jiāng huì yǒu gèng duō shānzhài.”",
  "ex_vn": "Cũng có những cư dân mạng hay lo xa cho rằng: “Nhãn hiệu công ty lớn bỏ ra mấy chục, cả trăm vạn để thiết kế, chớp mắt đã bị chép mất; hành vi này mà không bị ngăn chặn thì sẽ còn nhiều hàng nhái nữa.”",
  "exList": [
   {
    "zh": "也有爱操心的网友认为，“大公司花了几十上百万设计出来的商标，转眼就被抄过去，这种行为不被制止，将会有更多山寨。”",
    "py": "Yě yǒu ài cāoxīn de wǎngyǒu rènwéi, “dà gōngsī huā le jǐshí shàng bǎi wàn shèjì chūlai de shāngbiāo, zhuǎnyǎn jiù bèi chāo guòqu, zhè zhǒng xíngwéi bú bèi zhìzhǐ, jiāng huì yǒu gèng duō shānzhài.”",
    "vn": "Cũng có những cư dân mạng hay lo xa cho rằng: “Nhãn hiệu công ty lớn bỏ ra mấy chục, cả trăm vạn để thiết kế, chớp mắt đã bị chép mất; hành vi này mà không bị ngăn chặn thì sẽ còn nhiều hàng nhái nữa.”"
   },
   {
    "zh": "父母为我的婚事操碎了心，可我一点儿也不着急。",
    "py": "Fùmǔ wèi wǒ de hūnshì cāo suì le xīn, kě wǒ yìdiǎnr yě bù zháojí.",
    "vn": "Bố mẹ lo chuyện cưới xin của tôi đến nát lòng, còn tôi thì chẳng sốt ruột chút nào."
   },
   {
    "zh": "这孩子从小就懂事，学习、生活都不让人操心。",
    "py": "Zhè háizi cóng xiǎo jiù dǒngshì, xuéxí, shēnghuó dōu bú ràng rén cāoxīn.",
    "vn": "Đứa bé này từ nhỏ đã hiểu chuyện, học hành, sinh hoạt đều không khiến ai phải lo."
   }
  ],
  "colloFull": [
   {
    "zh": "为孩子操心",
    "py": "wèi háizi cāoxīn",
    "vn": "lo cho con cái"
   },
   {
    "zh": "操碎了心",
    "py": "cāo suì le xīn",
    "vn": "lo đến nát lòng"
   },
   {
    "zh": "爱操心",
    "py": "ài cāoxīn",
    "vn": "hay lo chuyện"
   },
   {
    "zh": "不让人操心",
    "py": "bú ràng rén cāoxīn",
    "vn": "không khiến ai phải lo"
   },
   {
    "zh": "别瞎操心",
    "py": "bié xiā cāoxīn",
    "vn": "đừng lo vớ vẩn"
   }
  ],
  "patterns": [
   {
    "s": "为 / 替 + 某人 / 某事 + 操心",
    "m": "lo cho ai / việc gì"
   },
   {
    "s": "操 + 了 / 碎了 + 心",
    "m": "lo nhiều / lo đến nát lòng"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chuyện của công ty lớn có luật sư lo rồi, cậu hà tất phải bận tâm thay họ?",
    "answer": "大公司的事自有律师处理，你何苦替他们操心呢？",
    "answerPy": "Dà gōngsī de shì zì yǒu lǜshī chǔlǐ, nǐ hékǔ tì tāmen cāoxīn ne?",
    "note": "Ôn 何苦 (顶石 Bài 3); 自有 = tự khắc có.",
    "pair": "替……操心"
   },
   {
    "promptLang": "vi",
    "prompt": "Từ khi mẹ nghỉ hưu, việc lớn việc nhỏ trong nhà đều do mẹ lo toan.",
    "answer": "妈妈退休以后，家里大事小事都由她来操心。",
    "answerPy": "Māma tuìxiū yǐhòu, jiāli dàshì xiǎoshì dōu yóu tā lái cāoxīn.",
    "note": "由 + người + 来 + V.",
    "pair": "操心"
   }
  ]
 },
 {
  "n": 36,
  "zh": "转眼",
  "py": "zhuǎnyǎn",
  "pos": "Động từ",
  "vn": "chớp mắt, thoắt cái",
  "hv": "chuyển nhãn",
  "em": "⏱️",
  "lesson": 1,
  "explain": [
   "Sách: 形容时间极短 — tả thời gian cực ngắn. Sách cho ví dụ: 冬天过去，转眼又是春天了 (mùa đông qua đi, thoắt cái lại sang xuân). Trong bài: 转眼就被抄过去 — chớp mắt đã bị chép mất.",
   "Hay đi với 就 / 又 / 间: 转眼就……, 转眼间 (trong chớp mắt), 一转眼. Dùng cho cả hai nghĩa: việc xảy ra rất nhanh (转眼就卖光了) và thời gian trôi nhanh (转眼十年过去了). Tiếng Việt: “chớp mắt”, “thoắt cái”, “thấm thoắt”. Gần nghĩa 眨眼 (chớp mắt — khẩu ngữ hơn), 瞬间 (khoảnh khắc)."
  ],
  "usage": "Hay gặp: 转眼就……, 转眼间, 一转眼, 转眼又……了.",
  "collo": [
   "转眼间",
   "一转眼",
   "转眼就卖光了",
   "转眼十年"
  ],
  "ex_zh": "也有爱操心的网友认为，“大公司花了几十上百万设计出来的商标，转眼就被抄过去，这种行为不被制止，将会有更多山寨。”",
  "ex_py": "Yě yǒu ài cāoxīn de wǎngyǒu rènwéi, “dà gōngsī huā le jǐshí shàng bǎi wàn shèjì chūlai de shāngbiāo, zhuǎnyǎn jiù bèi chāo guòqu, zhè zhǒng xíngwéi bú bèi zhìzhǐ, jiāng huì yǒu gèng duō shānzhài.”",
  "ex_vn": "Cũng có những cư dân mạng hay lo xa cho rằng: “Nhãn hiệu công ty lớn bỏ ra mấy chục, cả trăm vạn để thiết kế, chớp mắt đã bị chép mất; hành vi này mà không bị ngăn chặn thì sẽ còn nhiều hàng nhái nữa.”",
  "exList": [
   {
    "zh": "也有爱操心的网友认为，“大公司花了几十上百万设计出来的商标，转眼就被抄过去，这种行为不被制止，将会有更多山寨。”",
    "py": "Yě yǒu ài cāoxīn de wǎngyǒu rènwéi, “dà gōngsī huā le jǐshí shàng bǎi wàn shèjì chūlai de shāngbiāo, zhuǎnyǎn jiù bèi chāo guòqu, zhè zhǒng xíngwéi bú bèi zhìzhǐ, jiāng huì yǒu gèng duō shānzhài.”",
    "vn": "Cũng có những cư dân mạng hay lo xa cho rằng: “Nhãn hiệu công ty lớn bỏ ra mấy chục, cả trăm vạn để thiết kế, chớp mắt đã bị chép mất; hành vi này mà không bị ngăn chặn thì sẽ còn nhiều hàng nhái nữa.”"
   },
   {
    "zh": "冬天过去，转眼又是春天了。",
    "py": "Dōngtiān guòqu, zhuǎnyǎn yòu shì chūntiān le.",
    "vn": "Mùa đông qua đi, thoắt cái lại sang xuân. (ví dụ trong bảng từ của sách)"
   },
   {
    "zh": "我们大学毕业，一转眼已经十年了。",
    "py": "Wǒmen dàxué bìyè, yì zhuǎnyǎn yǐjīng shí nián le.",
    "vn": "Chúng tôi tốt nghiệp đại học, thấm thoắt đã mười năm rồi."
   }
  ],
  "colloFull": [
   {
    "zh": "转眼间",
    "py": "zhuǎnyǎn jiān",
    "vn": "trong chớp mắt"
   },
   {
    "zh": "一转眼",
    "py": "yì zhuǎnyǎn",
    "vn": "thoắt cái"
   },
   {
    "zh": "转眼就卖光了",
    "py": "zhuǎnyǎn jiù màiguāng le",
    "vn": "chớp mắt đã bán hết"
   },
   {
    "zh": "转眼十年",
    "py": "zhuǎnyǎn shí nián",
    "vn": "thấm thoắt mười năm"
   },
   {
    "zh": "转眼又是春天",
    "py": "zhuǎnyǎn yòu shì chūntiān",
    "vn": "thoắt cái lại sang xuân"
   }
  ],
  "patterns": [
   {
    "s": "转眼（间）+ 就 / 又 + ……",
    "m": "chớp mắt đã / lại …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chiếc bánh vừa bưng ra, chớp mắt đã bị bọn trẻ ăn sạch.",
    "answer": "蛋糕刚端上来，转眼就被孩子们吃光了。",
    "answerPy": "Dàngāo gāng duānshang lái, zhuǎnyǎn jiù bèi háizimen chīguāng le.",
    "note": "刚……转眼就……; 被 + V光了.",
    "pair": "转眼就"
   },
   {
    "promptLang": "vi",
    "prompt": "Thấm thoắt đã đến cuối năm, kế hoạch đầu năm mới hoàn thành được một nửa.",
    "answer": "转眼间又到了年底，年初的计划才完成了一半。",
    "answerPy": "Zhuǎnyǎn jiān yòu dào le niándǐ, niánchū de jìhuà cái wánchéng le yíbàn.",
    "note": "转眼间; 才 nhấn “mới có”.",
    "pair": "转眼间"
   }
  ]
 },
 {
  "n": 37,
  "zh": "制止",
  "py": "zhìzhǐ",
  "pos": "Động từ",
  "vn": "ngăn chặn, ngăn lại",
  "hv": "chế chỉ",
  "em": "✋",
  "lesson": 1,
  "explain": [
   "Sách: 强迫使停止，不允许继续（行动）— buộc dừng lại, không cho tiếp tục (hành động). Sách cho ví dụ: 制止侵略 (ngăn chặn xâm lược) | 我做了一个手势，制止他再说下去 (tôi ra hiệu ngăn anh ta nói tiếp). Trong bài: 这种行为不被制止 — hành vi này mà không bị ngăn chặn.",
   "Đối tượng là HÀNH VI đang diễn ra, thường là xấu: 制止暴力 / 违法行为 / 打架. Phân biệt: 阻止 (ngăn không cho làm — cả trước khi bắt đầu: 阻止他出国); 制止 mạnh hơn, mang tính cưỡng chế, nhắm vào việc ĐANG diễn ra; 禁止 = cấm (quy định chung: 禁止吸烟). Tiếng Việt: “ngăn chặn”, “can ngăn”, “dẹp”."
  ],
  "usage": "Hay gặp: 制止 + 行为 / 暴力 / 打架, 及时制止, 加以制止, 被……制止.",
  "collo": [
   "及时制止",
   "制止违法行为",
   "制止暴力",
   "加以制止"
  ],
  "ex_zh": "这种行为不被制止，将会有更多山寨。",
  "ex_py": "Zhè zhǒng xíngwéi bú bèi zhìzhǐ, jiāng huì yǒu gèng duō shānzhài.",
  "ex_vn": "Hành vi này mà không bị ngăn chặn thì sẽ còn nhiều hàng nhái nữa.",
  "exList": [
   {
    "zh": "这种行为不被制止，将会有更多山寨。",
    "py": "Zhè zhǒng xíngwéi bú bèi zhìzhǐ, jiāng huì yǒu gèng duō shānzhài.",
    "vn": "Hành vi này mà không bị ngăn chặn thì sẽ còn nhiều hàng nhái nữa."
   },
   {
    "zh": "我做了一个手势，制止他再说下去。",
    "py": "Wǒ zuò le yí ge shǒushì, zhìzhǐ tā zài shuō xiàqu.",
    "vn": "Tôi ra hiệu ngăn anh ta nói tiếp. (ví dụ trong bảng từ của sách)"
   },
   {
    "zh": "看到有人在地铁上抽烟，乘务员立刻上前制止。",
    "py": "Kàndào yǒurén zài dìtiě shàng chōuyān, chéngwùyuán lìkè shàngqián zhìzhǐ.",
    "vn": "Thấy có người hút thuốc trên tàu điện ngầm, nhân viên lập tức tiến tới ngăn lại."
   }
  ],
  "colloFull": [
   {
    "zh": "及时制止",
    "py": "jíshí zhìzhǐ",
    "vn": "kịp thời ngăn chặn"
   },
   {
    "zh": "制止违法行为",
    "py": "zhìzhǐ wéifǎ xíngwéi",
    "vn": "ngăn chặn hành vi phạm pháp"
   },
   {
    "zh": "制止暴力",
    "py": "zhìzhǐ bàolì",
    "vn": "ngăn chặn bạo lực"
   },
   {
    "zh": "加以制止",
    "py": "jiāyǐ zhìzhǐ",
    "vn": "tiến hành ngăn chặn"
   },
   {
    "zh": "出面制止",
    "py": "chūmiàn zhìzhǐ",
    "vn": "đứng ra can ngăn"
   }
  ],
  "patterns": [
   {
    "s": "（及时 / 立刻）制止 + 行为",
    "m": "(kịp thời) ngăn chặn hành vi"
   },
   {
    "s": "对……加以制止",
    "m": "ngăn chặn …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Thấy bạn học bị bắt nạt, cậu ấy đã kịp thời đứng ra can ngăn.",
    "answer": "看到同学被欺负，他及时站出来制止。",
    "answerPy": "Kàndào tóngxué bèi qīfu, tā jíshí zhàn chūlai zhìzhǐ.",
    "note": "站出来 = đứng ra; 及时制止.",
    "pair": "制止"
   },
   {
    "promptLang": "vi",
    "prompt": "Những hành vi ác ý đăng ký chặn nhãn hiệu như vậy cần phải được ngăn chặn kịp thời.",
    "answer": "这种恶意抢注商标的行为必须及时加以制止。",
    "answerPy": "Zhè zhǒng èyì qiǎngzhù shāngbiāo de xíngwéi bìxū jíshí jiāyǐ zhìzhǐ.",
    "note": "加以 + V hai âm tiết (văn viết).",
    "pair": "加以制止"
   }
  ]
 },
 {
  "n": 38,
  "zh": "山寨",
  "py": "shānzhài",
  "pos": "Danh từ",
  "vn": "(hàng) nhái, hàng “fake”",
  "hv": "sơn trại",
  "em": "🏚️",
  "lesson": 1,
  "explain": [
   "Sách: 仿造的；非正牌的 — làm giả, không phải hàng chính hiệu. Sách cho ví dụ: 山寨货 (hàng nhái) | 山寨手机 (điện thoại nhái). Nghĩa gốc: trại trên núi của thảo khấu (như Lương Sơn Bạc) — nơi “ngoài vòng pháp luật”; từ khoảng 2008 thành từ chỉ hàng nhái giá rẻ. Trong bài: 将会有更多山寨 — sẽ còn nhiều hàng nhái hơn (ở đây dùng như danh từ).",
   "Vừa làm danh từ, vừa làm định ngữ (山寨手机, 山寨版), có khi làm động từ khẩu ngữ (山寨了一个品牌 — nhái một thương hiệu). Phần 学以致用 của đơn vị có hẳn chủ đề 山寨产品 (康帅傅 nhái 康师傅, abidas nhái adidas). BẪY Hán Việt: “sơn trại” trong tiếng Việt chỉ còn nghĩa đen “trại trên núi”; muốn nói hàng nhái thì dịch “hàng nhái, hàng fake”."
  ],
  "usage": "Hay gặp: 山寨货, 山寨手机, 山寨版, 山寨品牌, 山寨产品.",
  "collo": [
   "山寨货",
   "山寨手机",
   "山寨版",
   "山寨品牌"
  ],
  "ex_zh": "这种行为不被制止，将会有更多山寨。",
  "ex_py": "Zhè zhǒng xíngwéi bú bèi zhìzhǐ, jiāng huì yǒu gèng duō shānzhài.",
  "ex_vn": "Hành vi này mà không bị ngăn chặn thì sẽ còn nhiều hàng nhái nữa.",
  "exList": [
   {
    "zh": "这种行为不被制止，将会有更多山寨。",
    "py": "Zhè zhǒng xíngwéi bú bèi zhìzhǐ, jiāng huì yǒu gèng duō shānzhài.",
    "vn": "Hành vi này mà không bị ngăn chặn thì sẽ còn nhiều hàng nhái nữa."
   },
   {
    "zh": "这款山寨手机外形跟正品一模一样，价格却只有十分之一。",
    "py": "Zhè kuǎn shānzhài shǒujī wàixíng gēn zhèngpǐn yì mú yí yàng, jiàgé què zhǐyǒu shífēn zhīyī.",
    "vn": "Chiếc điện thoại nhái này hình dáng y hệt hàng chính hãng, giá thì chỉ bằng một phần mười."
   },
   {
    "zh": "景区门口卖的“熊猫玩偶”大多是山寨货，质量很差。",
    "py": "Jǐngqū ménkǒu mài de “xióngmāo wán'ǒu” dàduō shì shānzhàihuò, zhìliàng hěn chà.",
    "vn": "“Gấu trúc bông” bán ở cổng khu du lịch phần lớn là hàng nhái, chất lượng rất kém."
   }
  ],
  "colloFull": [
   {
    "zh": "山寨货",
    "py": "shānzhàihuò",
    "vn": "hàng nhái"
   },
   {
    "zh": "山寨手机",
    "py": "shānzhài shǒujī",
    "vn": "điện thoại nhái"
   },
   {
    "zh": "山寨版",
    "py": "shānzhài bǎn",
    "vn": "bản nhái"
   },
   {
    "zh": "山寨品牌",
    "py": "shānzhài pǐnpái",
    "vn": "thương hiệu nhái"
   },
   {
    "zh": "打击山寨",
    "py": "dǎjī shānzhài",
    "vn": "trấn áp hàng nhái"
   }
  ],
  "patterns": [
   {
    "s": "山寨 + 货 / 手机 / 版 / 品牌",
    "m": "hàng / điện thoại / bản / thương hiệu nhái"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mua hàng nhái tuy rẻ, nhưng về lâu dài thì tổn hại chính là sáng tạo.",
    "answer": "买山寨货固然便宜，但从长远来看，伤害的是创新。",
    "answerPy": "Mǎi shānzhàihuò gùrán piányi, dàn cóng chángyuǎn lái kàn, shānghài de shì chuàngxīn.",
    "note": "Ôn 固然 (顶石 Bài 4); 从长远来看 = về lâu dài.",
    "pair": "山寨货"
   },
   {
    "promptLang": "vi",
    "prompt": "Bộ phim này vừa hot, trên mạng lập tức xuất hiện đủ loại bản nhái.",
    "answer": "这部电影一火，网上马上就出现了各种山寨版。",
    "answerPy": "Zhè bù diànyǐng yì huǒ, wǎngshang mǎshàng jiù chūxiàn le gèzhǒng shānzhài bǎn.",
    "note": "一……就……; 山寨版.",
    "pair": "山寨版"
   }
  ]
 },
 {
  "n": 39,
  "zh": "要不是",
  "py": "yàobúshì",
  "pos": "Liên từ",
  "vn": "nếu không phải (nhờ / tại), nếu không có",
  "hv": "yếu bất thị",
  "em": "↩️",
  "lesson": 1,
  "explain": [
   "Sách: 如果不是 — nếu không phải. Sách cho ví dụ: 要不是你提醒我，这件事我早就忘了 (nếu không nhờ cậu nhắc thì tôi quên việc này từ lâu rồi). Trong bài: 要不是这一波炒作造势，谁知道有个‘今日油条’！ — nếu không có đợt thổi phồng này, ai mà biết có cái tên 今日油条!",
   "Nêu một ĐIỀU KIỆN TRÁI VỚI THỰC TẾ (thực tế là có X), vế sau nói kết quả giả định, hay đi với 早就……了 / 就……了 / 谁知道 / 哪儿能. Ý ngầm: nhờ / tại X mà … Đọc yào·bú·shì (不 biến thanh trước 是). Khẩu ngữ; văn viết dùng 若不是 / 如果不是. Lỗi hay gặp: dùng 要不是 cho điều kiện bình thường (×要不是下雨，我们就去 — khi chưa biết trời có mưa không thì nói 如果不下雨)."
  ],
  "usage": "Hay gặp: 要不是……，（早就）……了; 要不是……，谁知道……; 要不是……，哪儿能…….",
  "collo": [
   "要不是你提醒我",
   "要不是堵车",
   "要不是他帮忙",
   "要不是亲眼看见"
  ],
  "ex_zh": "“要不是这一波炒作造势，谁知道有个‘今日油条’！”",
  "ex_py": "“Yàobúshì zhè yì bō chǎozuò zàoshì, shéi zhīdao yǒu gè ‘ Jīnrì Yóutiáo ’!”",
  "ex_vn": "“Nếu không có đợt thổi phồng gây tiếng vang này thì ai biết đến cái tên ‘今日油条’!”",
  "exList": [
   {
    "zh": "“要不是这一波炒作造势，谁知道有个‘今日油条’！”",
    "py": "“Yàobúshì zhè yì bō chǎozuò zàoshì, shéi zhīdao yǒu gè ‘ Jīnrì Yóutiáo ’!”",
    "vn": "“Nếu không có đợt thổi phồng gây tiếng vang này thì ai biết đến cái tên ‘今日油条’!”"
   },
   {
    "zh": "要不是你提醒我，这件事我早就忘了。",
    "py": "Yàobúshì nǐ tíxǐng wǒ, zhè jiàn shì wǒ zǎojiù wàng le.",
    "vn": "Nếu không nhờ cậu nhắc thì tôi quên việc này từ lâu rồi. (ví dụ trong bảng từ của sách)"
   },
   {
    "zh": "要不是路上堵车，我们半个小时前就到了。",
    "py": "Yàobúshì lùshang dǔchē, wǒmen bàn gè xiǎoshí qián jiù dào le.",
    "vn": "Nếu không vì tắc đường thì nửa tiếng trước chúng tôi đã tới rồi."
   }
  ],
  "colloFull": [
   {
    "zh": "要不是你提醒我",
    "py": "yàobúshì nǐ tíxǐng wǒ",
    "vn": "nếu không nhờ cậu nhắc"
   },
   {
    "zh": "要不是堵车",
    "py": "yàobúshì dǔchē",
    "vn": "nếu không vì tắc đường"
   },
   {
    "zh": "要不是他帮忙",
    "py": "yàobúshì tā bāngmáng",
    "vn": "nếu không có anh ấy giúp"
   },
   {
    "zh": "要不是亲眼看见",
    "py": "yàobúshì qīnyǎn kànjiàn",
    "vn": "nếu không tận mắt thấy"
   },
   {
    "zh": "要不是这场雨",
    "py": "yàobúshì zhè chǎng yǔ",
    "vn": "nếu không có trận mưa này"
   }
  ],
  "patterns": [
   {
    "s": "要不是 + X，（早）就 + Y + 了",
    "m": "nếu không vì X thì đã Y rồi (thực tế: có X nên không Y)"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Nếu không tận mắt nhìn thấy, tôi sẽ không tin một chiếc cốc nhái lại có thể bán được giá như thế.",
    "answer": "要不是亲眼看见，我真不敢相信一个山寨杯子能卖到这个价钱。",
    "answerPy": "Yàobúshì qīnyǎn kànjiàn, wǒ zhēn bù gǎn xiāngxìn yí ge shānzhài bēizi néng mài dào zhège jiàqián.",
    "note": "要不是 + điều kiện trái thực tế.",
    "pair": "要不是"
   },
   {
    "promptLang": "vi",
    "prompt": "Nếu không nhờ thầy cô kiên nhẫn giúp đỡ, tôi đã bỏ học tiếng Trung từ lâu rồi.",
    "answer": "要不是老师耐心地帮助我，我早就放弃学汉语了。",
    "answerPy": "Yàobúshì lǎoshī nàixīn de bāngzhù wǒ, wǒ zǎojiù fàngqì xué Hànyǔ le.",
    "note": "要不是……，早就……了.",
    "pair": "要不是"
   }
  ]
 },
 {
  "n": 40,
  "zh": "造势",
  "py": "zàoshì",
  "pos": "Động từ",
  "vn": "tạo thanh thế, gây tiếng vang",
  "hv": "tạo thế",
  "em": "📣",
  "lesson": 1,
  "explain": [
   "Sách: 制造声势 — tạo ra thanh thế, gây tiếng vang. Trong bài: 炒作造势 — thổi phồng, làm ầm lên để gây chú ý (炒作 = “xào nấu” tin tức).",
   "Hay dùng trong kinh doanh, giải trí, bầu cử: 为……造势 (tạo thanh thế cho …), 造势活动, 宣传造势, 炒作造势. Sắc thái thường trung tính hoặc hơi chê (làm màu). Tiếng Việt: “lăng xê”, “tạo tiếng vang”, “PR rầm rộ”, “đánh bóng tên tuổi”."
  ],
  "usage": "Hay gặp: 为……造势, 宣传造势, 炒作造势, 造势活动. (từ mở rộng *)",
  "collo": [
   "为新片造势",
   "宣传造势",
   "炒作造势",
   "造势活动"
  ],
  "ex_zh": "“要不是这一波炒作造势，谁知道有个‘今日油条’！”",
  "ex_py": "“Yàobúshì zhè yì bō chǎozuò zàoshì, shéi zhīdao yǒu gè ‘ Jīnrì Yóutiáo ’!”",
  "ex_vn": "“Nếu không có đợt thổi phồng gây tiếng vang này thì ai biết đến cái tên ‘今日油条’!”",
  "exList": [
   {
    "zh": "“要不是这一波炒作造势，谁知道有个‘今日油条’！”",
    "py": "“Yàobúshì zhè yì bō chǎozuò zàoshì, shéi zhīdao yǒu gè ‘ Jīnrì Yóutiáo ’!”",
    "vn": "“Nếu không có đợt thổi phồng gây tiếng vang này thì ai biết đến cái tên ‘今日油条’!”"
   },
   {
    "zh": "新手机发布前一个月，公司就开始在各大平台为它造势。",
    "py": "Xīn shǒujī fābù qián yí ge yuè, gōngsī jiù kāishǐ zài gè dà píngtái wèi tā zàoshì.",
    "vn": "Một tháng trước khi ra mắt điện thoại mới, công ty đã bắt đầu tạo tiếng vang cho nó trên các nền tảng lớn."
   },
   {
    "zh": "这场所谓的“偶遇”，说白了就是为新片造势的炒作。",
    "py": "Zhè chǎng suǒwèi de “ǒuyù”, shuōbái le jiùshì wèi xīn piàn zàoshì de chǎozuò.",
    "vn": "Cái gọi là “tình cờ gặp” này, nói trắng ra là chiêu thổi phồng để PR cho phim mới. (Ôn 说白了 — 顶石 Bài 6)"
   }
  ],
  "colloFull": [
   {
    "zh": "为新片造势",
    "py": "wèi xīn piàn zàoshì",
    "vn": "tạo tiếng vang cho phim mới"
   },
   {
    "zh": "宣传造势",
    "py": "xuānchuán zàoshì",
    "vn": "quảng bá rầm rộ"
   },
   {
    "zh": "炒作造势",
    "py": "chǎozuò zàoshì",
    "vn": "thổi phồng gây chú ý"
   },
   {
    "zh": "造势活动",
    "py": "zàoshì huódòng",
    "vn": "sự kiện lăng xê"
   },
   {
    "zh": "提前造势",
    "py": "tíqián zàoshì",
    "vn": "PR từ trước"
   }
  ],
  "patterns": [
   {
    "s": "为 + N + 造势",
    "m": "tạo thanh thế cho …"
   },
   {
    "s": "炒作 / 宣传 + 造势",
    "m": "thổi phồng / quảng bá rầm rộ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Sản phẩm tốt thì không cần quá nhiều lăng xê, người tiêu dùng tự khắc sẽ biết.",
    "answer": "好产品用不着太多的造势，消费者自然会知道。",
    "answerPy": "Hǎo chǎnpǐn yòngbuzháo tài duō de zàoshì, xiāofèizhě zìrán huì zhīdao.",
    "note": "用不着 = không cần; 自然 = tự khắc.",
    "pair": "造势"
   },
   {
    "promptLang": "vi",
    "prompt": "Họ cố tình tạo tranh cãi trên mạng, chẳng qua là muốn tạo tiếng vang cho buổi hoà nhạc.",
    "answer": "他们故意在网上制造争议，无非是想为演唱会造势。",
    "answerPy": "Tāmen gùyì zài wǎngshang zhìzào zhēngyì, wúfēi shì xiǎng wèi yǎnchànghuì zàoshì.",
    "note": "Ôn 无非 (顶石 Bài 3); 为……造势.",
    "pair": "为……造势"
   }
  ]
 },
 {
  "n": 41,
  "zh": "定性",
  "py": "dìngxìng",
  "pos": "Động từ",
  "vn": "xác định tính chất, định tính",
  "hv": "định tính",
  "em": "🏷️",
  "lesson": 1,
  "explain": [
   "Sách: 对犯有错误或罪行的人，确定其问题的性质 — đối với người phạm lỗi hoặc tội, xác định tính chất của vấn đề. Nghĩa rộng: xác định một việc thuộc loại gì (có vi phạm không, nặng hay nhẹ). Trong bài: 确需法律层面的定性 — quả thật cần pháp luật xác định tính chất (có xâm phạm quyền hay không). Ở đây 定性 dùng như danh từ.",
   "Hay gặp: 对……定性, 定性为……(被定性为诈骗), 定性问题, 法律定性. Tiếng Việt có “định tính” nhưng thường là thuật ngữ khoa học (phân tích định tính ↔ định lượng); trong pháp luật nên dịch “xác định tính chất”, “kết luận về bản chất (sự việc)”. Phần 模拟法庭 của đơn vị cũng dùng: “安乐死”的定性问题有待立法解决."
  ],
  "usage": "Hay gặp: 定性为……, 对……定性, 法律定性, 定性问题. (từ mở rộng *)",
  "collo": [
   "定性为诈骗",
   "法律定性",
   "对事件定性",
   "定性问题"
  ],
  "ex_zh": "就此事而言，“今日油条”是否构成侵权，确需法律层面的定性。",
  "ex_py": "Jiù cǐ shì ér yán, “Jīnrì Yóutiáo” shìfǒu gòuchéng qīnquán, què xū fǎlǜ céngmiàn de dìngxìng.",
  "ex_vn": "Riêng về việc này, “今日油条” có cấu thành xâm phạm quyền hay không thì quả thật cần pháp luật kết luận về tính chất.",
  "exList": [
   {
    "zh": "就此事而言，“今日油条”是否构成侵权，确需法律层面的定性。",
    "py": "Jiù cǐ shì ér yán, “Jīnrì Yóutiáo” shìfǒu gòuchéng qīnquán, què xū fǎlǜ céngmiàn de dìngxìng.",
    "vn": "Riêng về việc này, “今日油条” có cấu thành xâm phạm quyền hay không thì quả thật cần pháp luật kết luận về tính chất."
   },
   {
    "zh": "经过调查，警方将这起事件定性为一起有组织的网络诈骗。",
    "py": "Jīngguò diàochá, jǐngfāng jiāng zhè qǐ shìjiàn dìngxìng wéi yìqǐ yǒu zǔzhī de wǎngluò zhàpiàn.",
    "vn": "Sau điều tra, cảnh sát xác định vụ việc này là một vụ lừa đảo qua mạng có tổ chức."
   },
   {
    "zh": "在事实没有查清以前，媒体不应该急于给当事人定性。",
    "py": "Zài shìshí méiyǒu cháqīng yǐqián, méitǐ bú yīnggāi jíyú gěi dāngshìrén dìngxìng.",
    "vn": "Khi sự thật chưa được làm rõ, báo chí không nên vội vàng “dán nhãn” cho người trong cuộc."
   }
  ],
  "colloFull": [
   {
    "zh": "定性为诈骗",
    "py": "dìngxìng wéi zhàpiàn",
    "vn": "xác định là lừa đảo"
   },
   {
    "zh": "法律定性",
    "py": "fǎlǜ dìngxìng",
    "vn": "kết luận về mặt pháp lý"
   },
   {
    "zh": "对事件定性",
    "py": "duì shìjiàn dìngxìng",
    "vn": "xác định tính chất sự việc"
   },
   {
    "zh": "定性问题",
    "py": "dìngxìng wèntí",
    "vn": "vấn đề xác định tính chất"
   },
   {
    "zh": "准确定性",
    "py": "zhǔnquè dìngxìng",
    "vn": "xác định đúng bản chất"
   }
  ],
  "patterns": [
   {
    "s": "把 / 将 + N + 定性为 + ……",
    "m": "xác định … là …"
   },
   {
    "s": "给 + 某人 / 某事 + 定性",
    "m": "kết luận bản chất cho …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Trước khi toà án xác định tính chất, ai cũng không nên vội kết luận.",
    "answer": "在法院定性之前，任谁也不应该急着下结论。",
    "answerPy": "Zài fǎyuàn dìngxìng zhīqián, rèn shéi yě bú yīnggāi jí zhe xià jiélùn.",
    "note": "Ôn 任谁也 (từ 15); 下结论 = kết luận.",
    "pair": "定性"
   },
   {
    "promptLang": "vi",
    "prompt": "Hành vi này bị xác định là cạnh tranh không lành mạnh.",
    "answer": "这种行为被定性为不正当竞争。",
    "answerPy": "Zhè zhǒng xíngwéi bèi dìngxìng wéi bú zhèngdàng jìngzhēng.",
    "note": "被定性为 + tội / loại hành vi.",
    "pair": "定性为"
   }
  ]
 },
 {
  "n": 42,
  "zh": "近乎",
  "py": "jìnhū",
  "pos": "Động từ",
  "vn": "gần như, gần với",
  "hv": "cận hồ",
  "em": "≈",
  "lesson": 1,
  "explain": [
   "Sách: 接近于 — gần với. 乎 ở đây = 于 (giới từ văn ngôn, như trong 合乎, 在乎, 超乎 — 顶石 Bài 19). Trong bài: 名字近乎“高仿” — cái tên gần như là “hàng nhái cao cấp”. Đây là điểm ngữ pháp 9 (近乎……).",
   "Văn viết; 近乎 + danh từ / tính từ / cụm từ chỉ mức độ cực đoan: 近乎疯狂, 近乎绝望, 近乎完美, 近乎零. Khẩu ngữ: 差不多, 几乎. Phân biệt: 几乎 là phó từ đứng trước động từ (几乎没人来); 近乎 là động từ, đứng trước trạng thái / danh từ (近乎为零). Lưu ý: 套近乎 / 拉近乎 (jìnhu — làm thân, thân mật giả tạo) là nghĩa khác, đọc nhẹ."
  ],
  "usage": "Hay gặp: 近乎 + 疯狂 / 绝望 / 完美 / 苛刻 / 零. (từ mở rộng *)",
  "collo": [
   "近乎疯狂",
   "近乎完美",
   "近乎绝望",
   "近乎苛刻"
  ],
  "ex_zh": "可名字近乎“高仿”，商标标识跟字体也高度相似，这很难不受到质疑。",
  "ex_py": "Kě míngzi jìnhū “gāofǎng”, shāngbiāo biāozhì gēn zìtǐ yě gāodù xiāngsì, zhè hěn nán bú shòudào zhìyí.",
  "ex_vn": "Nhưng cái tên gần như “hàng nhái loại một”, logo nhãn hiệu và kiểu chữ cũng giống nhau đến mức cao, thì khó mà không bị nghi vấn.",
  "exList": [
   {
    "zh": "可名字近乎“高仿”，商标标识跟字体也高度相似，这很难不受到质疑。",
    "py": "Kě míngzi jìnhū “gāofǎng”, shāngbiāo biāozhì gēn zìtǐ yě gāodù xiāngsì, zhè hěn nán bú shòudào zhìyí.",
    "vn": "Nhưng cái tên gần như “hàng nhái loại một”, logo nhãn hiệu và kiểu chữ cũng giống nhau đến mức cao, thì khó mà không bị nghi vấn."
   },
   {
    "zh": "这位钢琴家对自己的要求近乎苛刻，每个音都要练上百遍。",
    "py": "Zhè wèi gāngqín jiā duì zìjǐ de yāoqiú jìnhū kēkè, měi ge yīn dōu yào liàn shàng bǎi biàn.",
    "vn": "Nghệ sĩ dương cầm này yêu cầu với bản thân gần như khắt khe, mỗi nốt đều phải tập cả trăm lần."
   },
   {
    "zh": "在沙漠里迷路三天后，他的体力已经近乎耗尽。",
    "py": "Zài shāmò lǐ mílù sān tiān hòu, tā de tǐlì yǐjīng jìnhū hàojìn.",
    "vn": "Sau ba ngày lạc trong sa mạc, thể lực của anh ấy đã gần như cạn kiệt."
   }
  ],
  "colloFull": [
   {
    "zh": "近乎疯狂",
    "py": "jìnhū fēngkuáng",
    "vn": "gần như điên cuồng"
   },
   {
    "zh": "近乎完美",
    "py": "jìnhū wánměi",
    "vn": "gần như hoàn hảo"
   },
   {
    "zh": "近乎绝望",
    "py": "jìnhū juéwàng",
    "vn": "gần như tuyệt vọng"
   },
   {
    "zh": "近乎苛刻",
    "py": "jìnhū kēkè",
    "vn": "gần như khắt khe"
   },
   {
    "zh": "近乎为零",
    "py": "jìnhū wéi líng",
    "vn": "gần như bằng không"
   }
  ],
  "patterns": [
   {
    "s": "近乎 + Adj / N（mức độ cực đoan）",
    "m": "gần như …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Chất lượng sản phẩm này gần như hoàn hảo, khó trách khách hàng trung thành nhiều như vậy.",
    "answer": "这款产品的质量近乎完美，难怪忠实顾客这么多。",
    "answerPy": "Zhè kuǎn chǎnpǐn de zhìliàng jìnhū wánměi, nánguài zhōngshí gùkè zhème duō.",
    "note": "难怪 (trình độ HSK 5); 近乎完美.",
    "pair": "近乎完美"
   },
   {
    "promptLang": "vi",
    "prompt": "Trong mùa thi, lượng học của cậu ấy gần như điên cuồng, mỗi ngày chỉ ngủ bốn tiếng.",
    "answer": "考试期间，他的学习量近乎疯狂，每天只睡四个小时。",
    "answerPy": "Kǎoshì qījiān, tā de xuéxíliàng jìnhū fēngkuáng, měitiān zhǐ shuì sì ge xiǎoshí.",
    "note": "近乎疯狂 + câu giải thích cụ thể.",
    "pair": "近乎疯狂"
   }
  ]
 },
 {
  "n": 43,
  "zh": "高仿",
  "py": "gāofǎng",
  "pos": "Tính từ",
  "vn": "nhái cao cấp, fake loại một",
  "hv": "cao phỏng",
  "em": "🎭",
  "lesson": 1,
  "explain": [
   "Sách: 模仿水平相当高的 — trình độ bắt chước khá cao. Trong bài: 名字近乎“高仿” — cái tên giống đến mức như hàng nhái loại một (chỉ khác đúng một chữ 头 → 油).",
   "Hay làm định ngữ: 高仿包 (túi nhái cao cấp), 高仿手表, 高仿品; cũng làm danh từ: 这是高仿. Đối lập: 正品 (hàng chính hãng), 原版. Tiếng Việt mạng: “hàng fake loại 1”, “hàng super fake”, “nhái chuẩn”. Gần nghĩa 山寨 nhưng 山寨 thường rẻ, thô; 高仿 nhấn “nhái giống y”."
  ],
  "usage": "Hay gặp: 高仿 + 包 / 手表 / 品, 高仿商品, 近乎高仿. (từ mở rộng *)",
  "collo": [
   "高仿包",
   "高仿手表",
   "高仿商品",
   "高仿品"
  ],
  "ex_zh": "可名字近乎“高仿”，商标标识跟字体也高度相似，这很难不受到质疑。",
  "ex_py": "Kě míngzi jìnhū “gāofǎng”, shāngbiāo biāozhì gēn zìtǐ yě gāodù xiāngsì, zhè hěn nán bú shòudào zhìyí.",
  "ex_vn": "Nhưng cái tên gần như “hàng nhái loại một”, logo nhãn hiệu và kiểu chữ cũng giống nhau đến mức cao, thì khó mà không bị nghi vấn.",
  "exList": [
   {
    "zh": "可名字近乎“高仿”，商标标识跟字体也高度相似，这很难不受到质疑。",
    "py": "Kě míngzi jìnhū “gāofǎng”, shāngbiāo biāozhì gēn zìtǐ yě gāodù xiāngsì, zhè hěn nán bú shòudào zhìyí.",
    "vn": "Nhưng cái tên gần như “hàng nhái loại một”, logo nhãn hiệu và kiểu chữ cũng giống nhau đến mức cao, thì khó mà không bị nghi vấn."
   },
   {
    "zh": "这个高仿包做得跟真的一模一样，连专柜店员都差点儿看走眼。",
    "py": "Zhège gāofǎng bāo zuò de gēn zhēn de yì mú yí yàng, lián zhuānguì diànyuán dōu chàdiǎnr kànzǒuyǎn.",
    "vn": "Cái túi nhái này làm y hệt hàng thật, đến nhân viên quầy chính hãng cũng suýt nhìn nhầm."
   },
   {
    "zh": "网上卖的“名牌手表”只要几百块，十有八九是高仿。",
    "py": "Wǎngshang mài de “míngpái shǒubiǎo” zhǐyào jǐ bǎi kuài, shí yǒu bā jiǔ shì gāofǎng.",
    "vn": "“Đồng hồ hàng hiệu” bán trên mạng chỉ vài trăm tệ, mười phần thì tám chín là hàng fake."
   }
  ],
  "colloFull": [
   {
    "zh": "高仿包",
    "py": "gāofǎng bāo",
    "vn": "túi nhái cao cấp"
   },
   {
    "zh": "高仿手表",
    "py": "gāofǎng shǒubiǎo",
    "vn": "đồng hồ fake loại một"
   },
   {
    "zh": "高仿商品",
    "py": "gāofǎng shāngpǐn",
    "vn": "hàng nhái cao cấp"
   },
   {
    "zh": "高仿品",
    "py": "gāofǎng pǐn",
    "vn": "đồ nhái loại một"
   },
   {
    "zh": "近乎高仿",
    "py": "jìnhū gāofǎng",
    "vn": "gần như hàng nhái chuẩn"
   }
  ],
  "patterns": [
   {
    "s": "高仿 + N（包 / 手表 / 品）",
    "m": "… nhái cao cấp"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Mua hàng nhái cao cấp tuy tiết kiệm được tiền, nhưng cũng là đang tiếp tay cho xâm phạm quyền.",
    "answer": "买高仿虽然省了钱，但也是在为侵权行为“买单”。",
    "answerPy": "Mǎi gāofǎng suīrán shěng le qián, dàn yě shì zài wèi qīnquán xíngwéi “mǎi dān”.",
    "note": "为……买单 = trả tiền cho, tiếp tay; 侵权行为.",
    "pair": "高仿"
   },
   {
    "promptLang": "vi",
    "prompt": "Bức tranh này là bản nhái cao cấp, giá trị chẳng bằng một phần trăm bản gốc.",
    "answer": "这幅画是高仿品，价值还不到原作的百分之一。",
    "answerPy": "Zhè fú huà shì gāofǎng pǐn, jiàzhí hái bú dào yuánzuò de bǎifēnzhī yī.",
    "note": "高仿品 ↔ 原作.",
    "pair": "高仿品"
   }
  ]
 },
 {
  "n": 44,
  "zh": "驰名",
  "py": "chímíng",
  "pos": "Động từ",
  "vn": "nổi tiếng, lừng danh",
  "hv": "trì danh",
  "em": "🌏",
  "lesson": 1,
  "explain": [
   "Sách: 声名传播很远 — tiếng tăm lan truyền rất xa. Sách cho ví dụ: 驰名中外 (nổi tiếng trong và ngoài nước). 驰 = phi (ngựa), lan nhanh. Trong bài: 中国驰名商标 — nhãn hiệu nổi tiếng của Trung Quốc (thuật ngữ pháp lý: nhãn hiệu được cơ quan có thẩm quyền công nhận là nổi tiếng, được bảo vệ vượt ra ngoài nhóm hàng đã đăng ký).",
   "Văn viết; hay gặp: 驰名中外, 驰名世界, 驰名商标, 以……驰名 (nổi tiếng nhờ …). Tiếng Việt có “trì danh” nhưng hiếm; dịch “nổi tiếng, lừng danh”. Thuật ngữ luật Việt Nam tương ứng với 驰名商标 thường gọi là “nhãn hiệu nổi tiếng”."
  ],
  "usage": "Hay gặp: 驰名中外, 驰名世界, 驰名商标, 以……驰名.",
  "collo": [
   "驰名中外",
   "驰名商标",
   "驰名世界",
   "以美食驰名"
  ],
  "ex_zh": "“如果《今日头条》是中国驰名商标的话，那么无论是否在食品、餐饮方面申请商标，‘今日油条’都会构成侵权。”",
  "ex_py": "“Rúguǒ «Jīnrì Tóutiáo» shì Zhōngguó chímíng shāngbiāo dehuà, nàme wúlùn shìfǒu zài shípǐn, cānyǐn fāngmiàn shēnqǐng shāngbiāo, ‘ Jīnrì Yóutiáo ’ dōu huì gòuchéng qīnquán.”",
  "ex_vn": "“Nếu 《今日头条》 là nhãn hiệu nổi tiếng của Trung Quốc thì dù có đăng ký nhãn hiệu ở lĩnh vực thực phẩm, ăn uống hay không, ‘今日油条’ vẫn cấu thành xâm phạm quyền.”",
  "exList": [
   {
    "zh": "“如果《今日头条》是中国驰名商标的话，那么无论是否在食品、餐饮方面申请商标，‘今日油条’都会构成侵权。”",
    "py": "“Rúguǒ «Jīnrì Tóutiáo» shì Zhōngguó chímíng shāngbiāo dehuà, nàme wúlùn shìfǒu zài shípǐn, cānyǐn fāngmiàn shēnqǐng shāngbiāo, ‘ Jīnrì Yóutiáo ’ dōu huì gòuchéng qīnquán.”",
    "vn": "“Nếu 《今日头条》 là nhãn hiệu nổi tiếng của Trung Quốc thì dù có đăng ký nhãn hiệu ở lĩnh vực thực phẩm, ăn uống hay không, ‘今日油条’ vẫn cấu thành xâm phạm quyền.”"
   },
   {
    "zh": "景德镇的瓷器自古以来就驰名中外。",
    "py": "Jǐngdézhèn de cíqì zìgǔ yǐlái jiù chímíng zhōngwài.",
    "vn": "Đồ sứ Cảnh Đức Trấn từ xưa đã nổi tiếng trong và ngoài nước."
   },
   {
    "zh": "这座小城以温泉驰名，每年冬天都吸引大批游客。",
    "py": "Zhè zuò xiǎochéng yǐ wēnquán chímíng, měinián dōngtiān dōu xīyǐn dàpī yóukè.",
    "vn": "Thị trấn nhỏ này nổi tiếng nhờ suối nước nóng, mùa đông nào cũng thu hút rất nhiều du khách."
   }
  ],
  "colloFull": [
   {
    "zh": "驰名中外",
    "py": "chímíng zhōngwài",
    "vn": "nổi tiếng trong và ngoài nước"
   },
   {
    "zh": "驰名商标",
    "py": "chímíng shāngbiāo",
    "vn": "nhãn hiệu nổi tiếng"
   },
   {
    "zh": "驰名世界",
    "py": "chímíng shìjiè",
    "vn": "lừng danh thế giới"
   },
   {
    "zh": "以美食驰名",
    "py": "yǐ měishí chímíng",
    "vn": "nổi tiếng nhờ ẩm thực"
   },
   {
    "zh": "被认定为驰名商标",
    "py": "bèi rèndìng wéi chímíng shāngbiāo",
    "vn": "được công nhận là nhãn hiệu nổi tiếng"
   }
  ],
  "patterns": [
   {
    "s": "驰名 + 中外 / 世界",
    "m": "nổi tiếng trong ngoài nước / thế giới"
   },
   {
    "s": "以 + N + 驰名",
    "m": "nổi tiếng nhờ …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cà phê Buôn Ma Thuột nổi tiếng trong và ngoài nước.",
    "answer": "邦美蜀咖啡驰名中外。",
    "answerPy": "Bāngměishǔ kāfēi chímíng zhōngwài.",
    "note": "驰名中外 — cụm cố định; tên riêng: 邦美蜀.",
    "pair": "驰名中外"
   },
   {
    "promptLang": "vi",
    "prompt": "Được công nhận là nhãn hiệu nổi tiếng, nghĩa là sức ảnh hưởng của nhãn hiệu có thể vượt ra ngoài ngành của mình.",
    "answer": "被认定为驰名商标，意味着商标的影响力可以“跨界”。",
    "answerPy": "Bèi rèndìng wéi chímíng shāngbiāo, yìwèizhe shāngbiāo de yǐngxiǎnglì kěyǐ “kuàjiè”.",
    "note": "Ôn 意味着 (顶石 Bài 3); 跨界 (từ 2).",
    "pair": "驰名商标"
   }
  ]
 },
 {
  "n": 45,
  "zh": "理应",
  "py": "lǐyīng",
  "pos": "Động từ",
  "vn": "lẽ ra phải, đương nhiên nên",
  "hv": "lý ưng",
  "em": "📏",
  "lesson": 1,
  "explain": [
   "Sách: 照理应该 — theo lẽ thì nên. Sách cho ví dụ: 灾区有困难，我们理应帮助 (vùng thiên tai gặp khó khăn, chúng ta lẽ ra phải giúp). Trong bài: 知名商标持有人的合法权益理应得到保护 — quyền lợi hợp pháp của người sở hữu nhãn hiệu nổi tiếng đương nhiên phải được bảo vệ.",
   "Văn viết, giọng lập luận: 理应 + động từ (理应得到, 理应承担, 理应受到). 应 đọc yīng (không phải yìng). Khẩu ngữ: 按理说应该. Gần nghĩa: 理当, 理所应当. Ôn: 按说 (顶石 Bài 1) — “theo lẽ thường thì …”, hay dùng khi thực tế trái với lẽ; 理应 khẳng định điều phải làm."
  ],
  "usage": "Hay gặp: 理应 + 得到 / 受到 / 承担 / 负责; 理应如此.",
  "collo": [
   "理应得到保护",
   "理应承担责任",
   "理应如此",
   "理应受到尊重"
  ],
  "ex_zh": "因此，知名商标持有人的合法权益理应得到保护。",
  "ex_py": "Yīncǐ, zhīmíng shāngbiāo chíyǒurén de héfǎ quányì lǐyīng dédào bǎohù.",
  "ex_vn": "Vì vậy, quyền lợi hợp pháp của người sở hữu nhãn hiệu nổi tiếng lẽ ra phải được bảo vệ.",
  "exList": [
   {
    "zh": "因此，知名商标持有人的合法权益理应得到保护。",
    "py": "Yīncǐ, zhīmíng shāngbiāo chíyǒurén de héfǎ quányì lǐyīng dédào bǎohù.",
    "vn": "Vì vậy, quyền lợi hợp pháp của người sở hữu nhãn hiệu nổi tiếng lẽ ra phải được bảo vệ."
   },
   {
    "zh": "灾区有困难，我们理应帮助。",
    "py": "Zāiqū yǒu kùnnan, wǒmen lǐyīng bāngzhù.",
    "vn": "Vùng thiên tai gặp khó khăn, chúng ta lẽ ra phải giúp. (ví dụ trong bảng từ của sách)"
   },
   {
    "zh": "作为成年人，你理应为自己的选择负责。",
    "py": "Zuòwéi chéngniánrén, nǐ lǐyīng wèi zìjǐ de xuǎnzé fùzé.",
    "vn": "Là người trưởng thành, cậu lẽ ra phải chịu trách nhiệm về lựa chọn của mình."
   }
  ],
  "colloFull": [
   {
    "zh": "理应得到保护",
    "py": "lǐyīng dédào bǎohù",
    "vn": "đương nhiên phải được bảo vệ"
   },
   {
    "zh": "理应承担责任",
    "py": "lǐyīng chéngdān zérèn",
    "vn": "lẽ ra phải chịu trách nhiệm"
   },
   {
    "zh": "理应如此",
    "py": "lǐyīng rúcǐ",
    "vn": "lẽ dĩ nhiên phải thế"
   },
   {
    "zh": "理应受到尊重",
    "py": "lǐyīng shòudào zūnzhòng",
    "vn": "đáng được tôn trọng"
   },
   {
    "zh": "理应帮助",
    "py": "lǐyīng bāngzhù",
    "vn": "lẽ ra phải giúp"
   }
  ],
  "patterns": [
   {
    "s": "S + 理应 + V（得到 / 承担 / 负责）",
    "m": "S lẽ ra phải …"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Người lao động làm thêm giờ thì lẽ ra phải được trả tiền tăng ca.",
    "answer": "劳动者加班理应得到加班费。",
    "answerPy": "Láodòng zhě jiābān lǐyīng dédào jiābānfèi.",
    "note": "理应 + 得到; ôn chủ đề 996 (顶石 Bài 16).",
    "pair": "理应得到"
   },
   {
    "promptLang": "vi",
    "prompt": "Công ty mắc lỗi thì lẽ ra phải xin lỗi người tiêu dùng, chứ không phải giả vờ ngây ngô.",
    "answer": "公司犯了错，理应向消费者道歉，而不是揣着明白装糊涂。",
    "answerPy": "Gōngsī fàn le cuò, lǐyīng xiàng xiāofèizhě dàoqiàn, ér bú shì chuāizhe míngbai zhuāng hútu.",
    "note": "理应……，而不是……; 揣着明白装糊涂 (điểm 4).",
    "pair": "理应"
   }
  ]
 },
 {
  "n": 46,
  "zh": "否决",
  "py": "fǒujué",
  "pos": "Động từ",
  "vn": "bác bỏ, phủ quyết",
  "hv": "phủ quyết",
  "em": "❌",
  "lesson": 1,
  "explain": [
   "Sách: 否定（议案）— phủ định (một đề án, kiến nghị). Nghĩa gốc: biểu quyết không thông qua: 提案被否决 (đề án bị bác), 一票否决 (phủ quyết một phiếu — một tiêu chí không đạt là loại). Trong bài: 被法律“否决” — bị pháp luật “bác bỏ” (dùng ngoặc kép vì là cách nói ví von).",
   "Trùng khít Hán Việt “phủ quyết” (quyền phủ quyết = 否决权). Đối tượng: 提案, 议案, 计划, 方案, 申请. Phân biệt: 否定 (phủ định — nói chung về quan điểm, thành tích: 否定他的成绩); 否决 nhấn quyết định chính thức không chấp thuận. Chú ý: 否 đọc fǒu (không phải pǐ như trong 否极泰来)."
  ],
  "usage": "Hay gặp: 被否决, 否决提案 / 议案 / 方案, 一票否决, 否决权.",
  "collo": [
   "提案被否决",
   "一票否决",
   "否决权",
   "否决方案"
  ],
  "ex_zh": "而恶意抢注商标、傍名牌搭便车行为，被法律“否决”则是理所当然的。",
  "ex_py": "Ér èyì qiǎngzhù shāngbiāo, bàng míngpái dā biànchē xíngwéi, bèi fǎlǜ “fǒujué” zé shì lǐsuǒdāngrán de.",
  "ex_vn": "Còn những hành vi ác ý đăng ký chặn trước nhãn hiệu, bám danh thương hiệu để “đi nhờ xe”, bị pháp luật “bác bỏ” là chuyện đương nhiên.",
  "exList": [
   {
    "zh": "而恶意抢注商标、傍名牌搭便车行为，被法律“否决”则是理所当然的。",
    "py": "Ér èyì qiǎngzhù shāngbiāo, bàng míngpái dā biànchē xíngwéi, bèi fǎlǜ “fǒujué” zé shì lǐsuǒdāngrán de.",
    "vn": "Còn những hành vi ác ý đăng ký chặn trước nhãn hiệu, bám danh thương hiệu để “đi nhờ xe”, bị pháp luật “bác bỏ” là chuyện đương nhiên."
   },
   {
    "zh": "他提出的改革方案在董事会上被否决了。",
    "py": "Tā tíchū de gǎigé fāng'àn zài dǒng shì huì shàng bèi fǒujué le.",
    "vn": "Phương án cải cách anh ấy đưa ra đã bị hội đồng quản trị bác bỏ."
   },
   {
    "zh": "在安全问题上，我们实行“一票否决”：只要有一项不合格，就不能通过。",
    "py": "Zài ānquán wèntí shàng, wǒmen shíxíng “yí piào fǒujué”: zhǐyào yǒu yí xiàng bù hégé, jiù bù néng tōngguò.",
    "vn": "Về an toàn, chúng tôi áp dụng “phủ quyết một phiếu”: chỉ cần một hạng mục không đạt là không được thông qua."
   }
  ],
  "colloFull": [
   {
    "zh": "提案被否决",
    "py": "tí àn bèi fǒujué",
    "vn": "đề án bị bác bỏ"
   },
   {
    "zh": "一票否决",
    "py": "yí piào fǒujué",
    "vn": "phủ quyết một phiếu"
   },
   {
    "zh": "否决权",
    "py": "fǒujuéquán",
    "vn": "quyền phủ quyết"
   },
   {
    "zh": "否决方案",
    "py": "fǒujué fāng'àn",
    "vn": "bác phương án"
   },
   {
    "zh": "当场否决",
    "py": "dāngchǎng fǒujué",
    "vn": "bác ngay tại chỗ"
   }
  ],
  "patterns": [
   {
    "s": "N（方案 / 提案 / 申请）+ 被否决",
    "m": "… bị bác bỏ"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Đơn đăng ký nhãn hiệu của họ bị bác vì quá giống một nhãn hiệu nổi tiếng.",
    "answer": "他们的商标申请因为酷似一个驰名商标而被否决了。",
    "answerPy": "Tāmen de shāngbiāo shēnqǐng yīnwèi kùsì yí ge chímíng shāngbiāo ér bèi fǒujué le.",
    "note": "因为……而……; 酷似, 驰名商标.",
    "pair": "被否决"
   },
   {
    "promptLang": "vi",
    "prompt": "Ý kiến của số đông chưa chắc đã đúng, nhưng không thể tuỳ tiện bác bỏ.",
    "answer": "多数人的意见未必正确，但也不能随便否决。",
    "answerPy": "Duōshù rén de yìjiàn wèibì zhèngquè, dàn yě bù néng suíbiàn fǒujué.",
    "note": "未必; 随便 + V.",
    "pair": "否决"
   }
  ]
 },
 {
  "n": 47,
  "zh": "严惩",
  "py": "yánchéng",
  "pos": "Động từ",
  "vn": "trừng trị nghiêm khắc",
  "hv": "nghiêm trừng",
  "em": "🔨",
  "lesson": 1,
  "explain": [
   "Sách: 严厉处罚 — xử phạt nghiêm khắc. 惩 = trừng phạt (惩罚, 惩处). Trong bài: 将受到法律严惩 — sẽ bị pháp luật trừng trị nghiêm khắc.",
   "Văn viết, giọng văn bản pháp luật / tuyên truyền: 依法严惩, 受到严惩, 严惩不贷 (trừng trị nghiêm không tha). Đối tượng: tội phạm, kẻ vi phạm. Chú ý chữ 惩 (chéng) — dễ viết nhầm với 征 (zhēng). Tiếng Việt: “nghiêm trị”, “trừng trị nghiêm khắc”, “xử lý nghiêm”."
  ],
  "usage": "Hay gặp: 受到严惩, 依法严惩, 严惩不贷, 严惩罪犯. (từ mở rộng *)",
  "collo": [
   "受到严惩",
   "依法严惩",
   "严惩不贷",
   "严惩罪犯"
  ],
  "ex_zh": "恶意侵犯他人注册商标专用权的行为将受到法律严惩。",
  "ex_py": "Èyì qīnfàn tārén zhùcè shāngbiāo zhuānyòngquán de xíngwéi jiāng shòudào fǎlǜ yánchéng.",
  "ex_vn": "Hành vi ác ý xâm phạm quyền sử dụng độc quyền nhãn hiệu đã đăng ký của người khác sẽ bị pháp luật trừng phạt nghiêm khắc.",
  "exList": [
   {
    "zh": "恶意侵犯他人注册商标专用权的行为将受到法律严惩。",
    "py": "Èyì qīnfàn tārén zhùcè shāngbiāo zhuānyòngquán de xíngwéi jiāng shòudào fǎlǜ yánchéng.",
    "vn": "Hành vi ác ý xâm phạm quyền sử dụng độc quyền nhãn hiệu đã đăng ký của người khác sẽ bị pháp luật trừng phạt nghiêm khắc."
   },
   {
    "zh": "对于酒后驾车的行为，交警部门表示将依法严惩。",
    "py": "Duìyú jiǔ hòu jiàchē de xíngwéi, jiāojǐng bùmén biǎoshì jiāng yīfǎ yánchéng.",
    "vn": "Với hành vi lái xe sau khi uống rượu, cảnh sát giao thông cho biết sẽ xử lý nghiêm theo pháp luật."
   },
   {
    "zh": "公司内部有人泄露客户信息，一经查实，严惩不贷。",
    "py": "Gōngsī nèibù yǒurén xièlòu kèhùxìnxī, yìjīng cháshí, yánchéng bú dài.",
    "vn": "Trong công ty nếu có người làm lộ thông tin khách hàng, một khi xác minh được sẽ nghiêm trị không tha."
   }
  ],
  "colloFull": [
   {
    "zh": "受到严惩",
    "py": "shòudào yánchéng",
    "vn": "bị trừng trị nghiêm"
   },
   {
    "zh": "依法严惩",
    "py": "yīfǎ yánchéng",
    "vn": "nghiêm trị theo pháp luật"
   },
   {
    "zh": "严惩不贷",
    "py": "yánchéng bú dài",
    "vn": "nghiêm trị không tha"
   },
   {
    "zh": "严惩罪犯",
    "py": "yánchéng zuìfàn",
    "vn": "trừng trị tội phạm"
   },
   {
    "zh": "严惩肇事者",
    "py": "yánchéng zhào shì zhě",
    "vn": "xử nghiêm kẻ gây chuyện"
   }
  ],
  "patterns": [
   {
    "s": "（将）受到 + （法律）严惩",
    "m": "bị (pháp luật) trừng trị nghiêm"
   },
   {
    "s": "一经查实，严惩不贷",
    "m": "hễ xác minh là nghiêm trị không tha"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Kẻ bán hàng giả nếu không bị trừng trị nghiêm thì chỉ càng ngày càng ngang nhiên.",
    "answer": "卖假货的人如果不受到严惩，只会越来越明目张胆。",
    "answerPy": "Mài jiǎhuò de rén rúguǒ bú shòudào yánchéng, zhǐ huì yuèláiyuè míngmù-zhāngdǎn.",
    "note": "明目张胆 (thành ngữ 4); 越来越.",
    "pair": "受到严惩"
   },
   {
    "promptLang": "vi",
    "prompt": "Pháp luật nghiêm trị kẻ vi phạm, cũng là đang bảo vệ người kinh doanh lương thiện.",
    "answer": "法律严惩违法者，也是在保护守法的经营者。",
    "answerPy": "Fǎlǜ yánchéng wéifǎ zhě, yě shì zài bǎohù shǒufǎ de jīngyíngzhě.",
    "note": "也是在 + V = cũng chính là đang ….",
    "pair": "严惩"
   }
  ]
 },
 {
  "n": 48,
  "zh": "恶意",
  "py": "èyì",
  "pos": "Danh từ",
  "vn": "ác ý",
  "hv": "ác ý",
  "em": "😈",
  "lesson": 1,
  "explain": [
   "Sách: 不良的居心；坏的用意 — lòng dạ không tốt; dụng ý xấu. Trùng khít Hán Việt “ác ý”. Trong bài xuất hiện ba lần: 恶意抢注商标 (ác ý đăng ký chặn nhãn hiệu), 恶意侵犯 (ác ý xâm phạm), 对恶意抢注行为果断说“不”.",
   "词语搭配 của sách: 恶意中伤 (ác ý bôi nhọ), 恶意冲撞 (ác ý va chạm, xúc phạm), 恶意打压 (ác ý chèn ép), 恶意蛊惑 (ác ý kích động, mê hoặc). Hay làm trạng ngữ trực tiếp trước động từ (恶意抢注 — không cần 地) hoặc định ngữ (恶意的攻击). Đối lập: 善意 (thiện ý). Ôn: 居心不良 (顶石 Bài 10) — có lòng dạ xấu, gần nghĩa."
  ],
  "usage": "Hay gặp: 恶意中伤 / 冲撞 / 打压 / 蛊惑 (词语搭配 của sách), 恶意抢注, 恶意攻击, 恶意差评, 没有恶意.",
  "collo": [
   "恶意中伤",
   "恶意冲撞",
   "恶意打压",
   "恶意蛊惑"
  ],
  "ex_zh": "而恶意抢注商标、傍名牌搭便车行为，被法律“否决”则是理所当然的。",
  "ex_py": "Ér èyì qiǎngzhù shāngbiāo, bàng míngpái dā biànchē xíngwéi, bèi fǎlǜ “fǒujué” zé shì lǐsuǒdāngrán de.",
  "ex_vn": "Còn những hành vi ác ý đăng ký chặn trước nhãn hiệu, bám danh thương hiệu để “đi nhờ xe”, bị pháp luật “bác bỏ” là chuyện đương nhiên.",
  "exList": [
   {
    "zh": "而恶意抢注商标、傍名牌搭便车行为，被法律“否决”则是理所当然的。",
    "py": "Ér èyì qiǎngzhù shāngbiāo, bàng míngpái dā biànchē xíngwéi, bèi fǎlǜ “fǒujué” zé shì lǐsuǒdāngrán de.",
    "vn": "Còn những hành vi ác ý đăng ký chặn trước nhãn hiệu, bám danh thương hiệu để “đi nhờ xe”, bị pháp luật “bác bỏ” là chuyện đương nhiên."
   },
   {
    "zh": "恶意的非难和嘲笑阻挡不了哥白尼探索真理的脚步。",
    "py": "Èyì de fēinàn hé cháoxiào zǔdǎng bù le Gēbáiní tànsuǒ zhēnlǐ de jiǎobù.",
    "vn": "Những lời chỉ trích, chế giễu đầy ác ý không ngăn nổi bước chân tìm kiếm chân lý của Copernicus. (Ví dụ 词语搭配 của sách)"
   },
   {
    "zh": "他的这些罪名都是子虚乌有的，完全是背后有人恶意抹黑。",
    "py": "Tā de zhèxiē zuì míng dōu shì zǐxū-wūyǒu de, wánquán shì bèihòu yǒurén èyì mǒhēi.",
    "vn": "Những tội danh ấy của anh ta đều là bịa đặt, hoàn toàn do có kẻ đứng sau ác ý bôi nhọ. (Ví dụ 词语搭配 của sách)"
   }
  ],
  "colloFull": [
   {
    "zh": "恶意中伤",
    "py": "èyì zhòngshāng",
    "vn": "ác ý bôi nhọ"
   },
   {
    "zh": "恶意冲撞",
    "py": "èyì chōngzhuàng",
    "vn": "ác ý xúc phạm, va chạm"
   },
   {
    "zh": "恶意打压",
    "py": "èyì dǎyā",
    "vn": "ác ý chèn ép"
   },
   {
    "zh": "恶意蛊惑",
    "py": "èyì gǔhuò",
    "vn": "ác ý kích động"
   },
   {
    "zh": "恶意抢注",
    "py": "èyì qiǎngzhù",
    "vn": "ác ý đăng ký chặn"
   }
  ],
  "patterns": [
   {
    "s": "恶意 + V（中伤 / 打压 / 抢注 / 攻击）",
    "m": "ác ý …"
   },
   {
    "s": "没有恶意 / 出于恶意",
    "m": "không có ác ý / xuất phát từ ác ý"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Cậu ấy nói vậy chỉ là đùa thôi, không hề có ác ý.",
    "answer": "他那么说只是开个玩笑，并没有恶意。",
    "answerPy": "Tā nàme shuō zhǐshì kāi gè wánxiào, bìng méiyǒu èyì.",
    "note": "并没有 nhấn mạnh phủ định; 开个玩笑.",
    "pair": "没有恶意"
   },
   {
    "promptLang": "vi",
    "prompt": "Một số cửa hàng thuê người để lại đánh giá xấu ác ý cho đối thủ cạnh tranh.",
    "answer": "有些商家雇人给竞争对手恶意刷差评。",
    "answerPy": "Yǒuxiē shāngjiā gùrén gěi jìngzhēng duìshǒu èyì shuā chàpíng.",
    "note": "恶意 + V trực tiếp; 刷差评 = cày đánh giá xấu.",
    "pair": "恶意"
   }
  ]
 },
 {
  "n": 49,
  "zh": "抢注",
  "py": "qiǎngzhù",
  "pos": "Động từ",
  "vn": "đăng ký chặn trước, chiếm trước (nhãn hiệu, tên miền)",
  "hv": "thưởng chú",
  "em": "🏃",
  "lesson": 1,
  "explain": [
   "Sách: 抢先注册（商标、域名等）— giành đăng ký trước (nhãn hiệu, tên miền…). 抢 = giành, 注 = 注册 (đăng ký). Trong bài: 恶意抢注商标 — ác ý đăng ký chặn nhãn hiệu, tức đem tên / nhãn mà người khác đang dùng hoặc đã nổi tiếng đi đăng ký trước để đòi tiền, gây khó dễ.",
   "Thuật ngữ sở hữu trí tuệ: 商标被抢注 (nhãn hiệu bị người khác đăng ký mất), 恶意抢注, 抢注域名. Phần 学以致用 của đơn vị kể vụ 敬汉卿: tên thật của một up chủ trên Bilibili bị một công ty đăng ký làm nhãn hiệu. Tiếng Việt: “đăng ký chặn”, “chiếm trước nhãn hiệu”, “cướp đăng ký”."
  ],
  "usage": "Hay gặp: 恶意抢注, 商标被抢注, 抢注商标 / 域名. (từ mở rộng *)",
  "collo": [
   "恶意抢注",
   "抢注商标",
   "商标被抢注",
   "抢注域名"
  ],
  "ex_zh": "说到底，只有对恶意抢注行为果断说“不”，正常的营商环境才会更有保障。",
  "ex_py": "Shuō dào dǐ, zhǐyǒu duì èyì qiǎngzhù xíngwéi guǒduàn shuō “bù”, zhèngcháng de yíngshāng huánjìng cái huì gèng yǒu bǎozhàng.",
  "ex_vn": "Nói cho cùng, chỉ khi dứt khoát nói “không” với hành vi ác ý đăng ký chặn nhãn hiệu, môi trường kinh doanh bình thường mới được bảo đảm hơn.",
  "exList": [
   {
    "zh": "说到底，只有对恶意抢注行为果断说“不”，正常的营商环境才会更有保障。",
    "py": "Shuō dào dǐ, zhǐyǒu duì èyì qiǎngzhù xíngwéi guǒduàn shuō “bù”, zhèngcháng de yíngshāng huánjìng cái huì gèng yǒu bǎozhàng.",
    "vn": "Nói cho cùng, chỉ khi dứt khoát nói “không” với hành vi ác ý đăng ký chặn nhãn hiệu, môi trường kinh doanh bình thường mới được bảo đảm hơn."
   },
   {
    "zh": "这家老字号在国外的商标被人抢注了，只好花高价买回来。",
    "py": "Zhè jiā lǎozìhao zài guówài de shāngbiāo bèi rén qiǎngzhù le, zhǐhǎo huā gāojià mǎi huílai.",
    "vn": "Nhãn hiệu của cửa hàng lâu đời này ở nước ngoài bị người khác đăng ký mất, đành phải bỏ giá cao mua lại."
   },
   {
    "zh": "为了防止被抢注，企业最好在产品上市以前就把商标注册好。",
    "py": "Wèile fángzhǐ bèi qiǎngzhù, qǐyè zuìhǎo zài chǎnpǐn shàngshì yǐqián jiù bǎ shāngbiāo zhùcè hǎo.",
    "vn": "Để tránh bị đăng ký chặn, doanh nghiệp tốt nhất nên đăng ký xong nhãn hiệu trước khi sản phẩm ra thị trường."
   }
  ],
  "colloFull": [
   {
    "zh": "恶意抢注",
    "py": "èyì qiǎngzhù",
    "vn": "ác ý đăng ký chặn"
   },
   {
    "zh": "抢注商标",
    "py": "qiǎngzhù shāngbiāo",
    "vn": "đăng ký chặn nhãn hiệu"
   },
   {
    "zh": "商标被抢注",
    "py": "shāngbiāo bèi qiǎngzhù",
    "vn": "nhãn hiệu bị đăng ký mất"
   },
   {
    "zh": "抢注域名",
    "py": "qiǎngzhù yùmíng",
    "vn": "chiếm trước tên miền"
   },
   {
    "zh": "防止抢注",
    "py": "fángzhǐ qiǎngzhù",
    "vn": "phòng bị đăng ký chặn"
   }
  ],
  "patterns": [
   {
    "s": "N（商标 / 域名）+ 被（人）抢注",
    "m": "… bị người khác đăng ký mất"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Có người chuyên đăng ký chặn tên của người nổi tiếng, chẳng qua là muốn bán lại kiếm lời.",
    "answer": "有人专门抢注名人的名字，无非是想转手卖个好价钱。",
    "answerPy": "Yǒurén zhuānmén qiǎngzhù míngrén de míngzi, wúfēi shì xiǎng zhuǎnshǒu mài ge hǎo jiàqián.",
    "note": "Ôn 无非 (顶石 Bài 3); 转手 = sang tay.",
    "pair": "抢注"
   },
   {
    "promptLang": "vi",
    "prompt": "Nhãn hiệu đã bị đăng ký chặn rồi mới nghĩ đến bảo vệ, thì muộn mất rồi.",
    "answer": "等商标被抢注了才想起保护，就来不及了。",
    "answerPy": "Děng shāngbiāo bèi qiǎngzhù le cái xiǎngqǐ bǎohù, jiù láibují le.",
    "note": "等……才……; 来不及了.",
    "pair": "被抢注"
   }
  ]
 },
 {
  "n": 50,
  "zh": "营商",
  "py": "yíngshāng",
  "pos": "Danh từ",
  "vn": "kinh doanh, buôn bán (môi trường kinh doanh)",
  "hv": "doanh thương",
  "em": "🏪",
  "lesson": 1,
  "explain": [
   "Sách: 商业经营 — hoạt động kinh doanh thương mại. Trong bài: 正常的营商环境 — môi trường kinh doanh bình thường, lành mạnh.",
   "Gần như chỉ gặp trong cụm 营商环境 (môi trường kinh doanh) — thuật ngữ chính sách rất phổ biến: 优化营商环境 (tối ưu hoá môi trường kinh doanh), 营商环境排名. Tiếng Việt tương ứng đúng: “môi trường kinh doanh”. Văn viết, báo chí – chính sách."
  ],
  "usage": "Hay gặp: 营商环境, 优化营商环境, 改善营商环境, 营商环境排名. (từ mở rộng *)",
  "collo": [
   "营商环境",
   "优化营商环境",
   "改善营商环境",
   "营商环境排名"
  ],
  "ex_zh": "说到底，只有对恶意抢注行为果断说“不”，正常的营商环境才会更有保障。",
  "ex_py": "Shuō dào dǐ, zhǐyǒu duì èyì qiǎngzhù xíngwéi guǒduàn shuō “bù”, zhèngcháng de yíngshāng huánjìng cái huì gèng yǒu bǎozhàng.",
  "ex_vn": "Nói cho cùng, chỉ khi dứt khoát nói “không” với hành vi ác ý đăng ký chặn nhãn hiệu, môi trường kinh doanh bình thường mới được bảo đảm hơn.",
  "exList": [
   {
    "zh": "说到底，只有对恶意抢注行为果断说“不”，正常的营商环境才会更有保障。",
    "py": "Shuō dào dǐ, zhǐyǒu duì èyì qiǎngzhù xíngwéi guǒduàn shuō “bù”, zhèngcháng de yíngshāng huánjìng cái huì gèng yǒu bǎozhàng.",
    "vn": "Nói cho cùng, chỉ khi dứt khoát nói “không” với hành vi ác ý đăng ký chặn nhãn hiệu, môi trường kinh doanh bình thường mới được bảo đảm hơn."
   },
   {
    "zh": "为了吸引外资，这座城市不断优化营商环境，简化了各种审批手续。",
    "py": "Wèile xīyǐn wàizī, zhè zuò chéngshì búduàn yōuhuà yíngshāng huánjìng, jiǎnhuà le gèzhǒng shěnpī shǒuxù.",
    "vn": "Để thu hút vốn nước ngoài, thành phố này không ngừng cải thiện môi trường kinh doanh, đơn giản hoá đủ loại thủ tục xét duyệt."
   },
   {
    "zh": "良好的营商环境，离不开公平的法律保护。",
    "py": "Liánghǎo de yíngshāng huánjìng, lí bu kāi gōngpíng de fǎlǜ bǎohù.",
    "vn": "Môi trường kinh doanh tốt không thể thiếu sự bảo vệ công bằng của pháp luật."
   }
  ],
  "colloFull": [
   {
    "zh": "营商环境",
    "py": "yíngshāng huánjìng",
    "vn": "môi trường kinh doanh"
   },
   {
    "zh": "优化营商环境",
    "py": "yōuhuà yíngshāng huánjìng",
    "vn": "tối ưu hoá môi trường kinh doanh"
   },
   {
    "zh": "改善营商环境",
    "py": "gǎishàn yíngshāng huánjìng",
    "vn": "cải thiện môi trường kinh doanh"
   },
   {
    "zh": "营商环境排名",
    "py": "yíngshāng huánjìng páimíng",
    "vn": "xếp hạng môi trường kinh doanh"
   },
   {
    "zh": "良好的营商环境",
    "py": "liánghǎo de yíngshāng huánjìng",
    "vn": "môi trường kinh doanh tốt"
   }
  ],
  "patterns": [
   {
    "s": "优化 / 改善 + 营商环境",
    "m": "cải thiện môi trường kinh doanh"
   }
  ],
  "checkList": [
   {
    "promptLang": "vi",
    "prompt": "Những năm gần đây Việt Nam cũng đang không ngừng cải thiện môi trường kinh doanh để thu hút đầu tư.",
    "answer": "近年来，越南也在不断改善营商环境，以吸引投资。",
    "answerPy": "Jìnnián lái, Yuènán yě zài búduàn gǎishàn yíngshāng huánjìng, yǐ xīyǐn tóuzī.",
    "note": "Ôn ……，以…… (顶石 Bài 14) — mục đích.",
    "pair": "改善营商环境"
   },
   {
    "promptLang": "vi",
    "prompt": "Nếu hàng nhái tràn lan thì môi trường kinh doanh khó mà công bằng được.",
    "answer": "如果山寨泛滥，营商环境就很难公平。",
    "answerPy": "Rúguǒ shānzhài fànlàn, yíngshāng huánjìng jiù hěn nán gōngpíng.",
    "note": "Ôn 泛滥成灾 (顶石 Bài 9) — ở đây dùng 泛滥.",
    "pair": "营商环境"
   }
  ]
 }
];

var dialogData = [
 {
  "scene": "课文1 · “大头条”对簿“小油条” · Nguồn: 改编自《国事说法》(16/10/2020)、《电商报》(20/10/2020)、《新京报》(15/10/2020)",
  "preQuiz": [
   {
    "q": "“今日油条”是一家什么店？",
    "opts": [
     "手机资讯软件公司",
     "早餐店",
     "律师事务所"
    ],
    "ans": 1
   },
   {
    "q": "“今日油条”为什么会火爆？",
    "opts": [
     "油条特别好吃，价格便宜",
     "从商标到海报都酷似《今日头条》",
     "字节跳动为它做了广告"
    ],
    "ans": 1
   },
   {
    "q": "今日油条的口号是什么？",
    "opts": [
     "你关心的，才是头条",
     "关心你的，才是好油条",
     "今天放过了你，明天就会有阿外巴巴"
    ],
    "ans": 1
   },
   {
    "q": "作者认为，《今日头条》为什么被打了个措手不及？",
    "opts": [
     "没想到一家餐饮连锁店会“碰瓷营销”到互联网企业头上",
     "没想到别的互联网公司会抄袭它",
     "没想到自己的用户会这么少"
    ],
    "ans": 0
   },
   {
    "q": "面对网友的质疑，今日油条负责人是怎么说的？",
    "opts": [
     "承认自己是故意抄袭的",
     "说自己不知道哪个字不能用",
     "说马上就改名"
    ],
    "ans": 1
   },
   {
    "q": "今日油条负责人说自己“傍大牌”是因为什么？",
    "opts": [
     "想赚更多的钱",
     "只是觉得好玩而已",
     "朋友让他这么做的"
    ],
    "ans": 1
   },
   {
    "q": "下面哪一种不是文中网友的看法？",
    "opts": [
     "两种行业不同，消费者不会混淆",
     "这种行为不被制止，会有更多山寨",
     "今日油条的油条比别家的好吃"
    ],
    "ans": 2
   },
   {
    "q": "“要不是这一波炒作造势，谁知道有个‘今日油条’！”这句话的意思是：",
    "opts": [
     "今日油条本来就很有名",
     "正是这次风波让大家知道了今日油条",
     "大家都不喜欢今日油条"
    ],
    "ans": 1
   },
   {
    "q": "律师刘棒认为，一般情况下，“今日油条”在什么条件下不构成侵权？",
    "opts": [
     "《今日头条》没有在食品类或餐饮类注册商标",
     "今日油条的店很小",
     "今日油条已经改了名字"
    ],
    "ans": 0
   },
   {
    "q": "如果《今日头条》是中国驰名商标，结果会怎样？",
    "opts": [
     "今日油条一定不构成侵权",
     "无论是否在餐饮方面申请商标，今日油条都会构成侵权",
     "两家公司井水不犯河水"
    ],
    "ans": 1
   },
   {
    "q": "为什么说知名商标持有人的合法权益理应得到保护？",
    "opts": [
     "因为知名品牌往往是经过多年打造而成的，投入了大量精力和资金",
     "因为知名公司都是大公司",
     "因为消费者更喜欢知名品牌"
    ],
    "ans": 0
   },
   {
    "q": "“‘傍大牌’一时爽，算后账泪两行”是什么意思？",
    "opts": [
     "傍大牌能让人一直很开心",
     "傍大牌一时得利，以后会受到法律惩罚而后悔",
     "傍大牌的人都爱哭"
    ],
    "ans": 1
   },
   {
    "q": "文章最后认为，怎样才能让正常的营商环境更有保障？",
    "opts": [
     "让大公司放过小公司",
     "对恶意抢注行为果断说“不”",
     "取消商标注册制度"
    ],
    "ans": 1
   }
  ],
  "lines": [
   {
    "sp": 0,
    "zh": "《今日头条》跨界卖油条了？一家名为“今日油条”的早餐店出现在大众的视野中。",
    "py": "«Jīnrì Tóutiáo» kuàjiè mài yóutiáo le? Yì jiā míng wéi “Jīnrì Yóutiáo” de zǎocān diàn chūxiàn zài dàzhòng de shìyě zhōng.",
    "vn": "《今日头条》 (Toutiao) lấn sân sang bán quẩy rồi sao? Một tiệm ăn sáng tên là “今日油条” (Quẩy Hôm Nay) vừa lọt vào tầm mắt công chúng."
   },
   {
    "sp": 0,
    "zh": "有网友调侃，上班早高峰一边刷着“《今日头条》”，一边吃着“今日油条”，亦庄亦谐，颇为搞笑。",
    "py": "Yǒu wǎngyǒu tiáokǎn, shàngbān zǎo gāofēng yìbiān shuā zhe “«Jīnrì Tóutiáo»”, yìbiān chī zhe “Jīnrì Yóutiáo”, yìzhuāng-yìxié, pōwéi gǎoxiào.",
    "vn": "Có cư dân mạng trêu: giờ cao điểm sáng đi làm, tay lướt “《今日头条》”, miệng ăn “今日油条”, vừa nghiêm vừa hài, buồn cười hết sức."
   },
   {
    "sp": 0,
    "zh": "当互联网公司遇上餐饮连锁店，到底是喜剧还是闹剧？",
    "py": "Dāng hùliánwǎng gōngsī yùshàng cānyǐn liánsuǒdiàn, dàodǐ shì xǐjù háishi nàojù?",
    "vn": "Khi công ty Internet đụng phải chuỗi cửa hàng ăn uống, rốt cuộc đây là hài kịch hay trò hề?"
   },
   {
    "sp": 0,
    "zh": "“油条”抱“头条”大腿？",
    "py": "“Yóutiáo” bào “tóutiáo” dàtuǐ?",
    "vn": "“Quẩy” bám đùi “Tin nóng”?"
   },
   {
    "sp": 0,
    "zh": "“今日油条”早餐店的火爆，起因是这家店从商标到海报，都酷似手机资讯软件《今日头条》，其中，《今日头条》的口号是“你关心的，才是头条”，而今日油条的口号是“关心你的，才是好油条”。",
    "py": "“Jīnrì Yóutiáo” zǎocān diàn de huǒbào, qǐyīn shì zhè jiā diàn cóng shāngbiāo dào hǎibào, dōu kùsì shǒujī zīxùn ruǎnjiàn «Jīnrì Tóutiáo», qízhōng, «Jīnrì Tóutiáo» de kǒuhào shì “nǐ guānxīn de, cái shì tóutiáo”, ér Jīnrì Yóutiáo de kǒuhào shì “guānxīn nǐ de, cái shì hǎo yóutiáo”.",
    "vn": "Tiệm ăn sáng “今日油条” nổi rần rần là vì từ nhãn hiệu đến áp phích đều giống hệt ứng dụng tin tức trên điện thoại 《今日头条》. Trong đó, khẩu hiệu của 《今日头条》 là “Điều bạn quan tâm mới là tin nóng”, còn khẩu hiệu của 今日油条 là “Thứ quan tâm đến bạn mới là quẩy ngon”."
   },
   {
    "sp": 0,
    "zh": "这扑面而来的熟悉感让人直呼：不管是口号还是菜单设计都有一股浓浓的“头条味儿”。",
    "py": "Zhè pūmiàn'érlái de shúxīgǎn ràng rén zhíhū: bùguǎn shì kǒuhào háishi càidān shèjì dōu yǒu yì gǔ nóngnóng de “tóutiáo wèir”.",
    "vn": "Cảm giác quen thuộc ập thẳng vào mặt ấy khiến người ta phải thốt lên: từ khẩu hiệu đến cách thiết kế thực đơn đều nồng nặc “mùi Toutiao”."
   },
   {
    "sp": 0,
    "zh": "《今日头条》的母公司字节跳动作为中国第一梯队的互联网大厂，这种事情发生的概率可以说是微乎其微。",
    "py": "«Jīnrì Tóutiáo» de mǔgōngsī Zìjié Tiàodòng zuòwéi Zhōngguó dì yì tīduì de hùliánwǎng dàchǎng, zhè zhǒng shìqing fāshēng de gàilǜ kěyǐ shuō shì wēihūqíwēi.",
    "vn": "Công ty mẹ của 《今日头条》 là ByteDance (字节跳动) — một “ông lớn” Internet thuộc nhóm hàng đầu Trung Quốc — chuyện như thế này xảy ra với họ có thể nói là cực kỳ hiếm."
   },
   {
    "sp": 0,
    "zh": "一来《今日头条》早已声名在外，任谁也不会这么明目张胆地模仿和盗版；二来这样的跨行业模仿，《今日头条》也是被打了个措手不及，万万没想到一家餐饮连锁店居然“碰瓷营销”到互联网企业的头上！",
    "py": "Yìlái «Jīnrì Tóutiáo» zǎoyǐ shēngmíng-zàiwài, rèn shéi yě bú huì zhème míngmù-zhāngdǎn de mófǎng hé dàobǎn; èrlái zhèyàng de kuà hángyè mófǎng, «Jīnrì Tóutiáo» yě shì bèi dǎ le gè cuòshǒu-bùjí, wànwàn méi xiǎngdào yì jiā cānyǐn liánsuǒdiàn jūrán “pèngcí yíngxiāo” dào hùliánwǎng qǐyè de tóu shàng!",
    "vn": "Một là 《今日头条》 đã nổi tiếng từ lâu, ai cũng không dám nhái và sao chép trắng trợn đến thế; hai là kiểu bắt chước xuyên ngành này cũng khiến 《今日头条》 trở tay không kịp — có nằm mơ cũng không ngờ một chuỗi cửa hàng ăn uống lại dám “ăn vạ để tiếp thị” lên đầu một doanh nghiệp Internet!"
   },
   {
    "sp": 0,
    "zh": "网友对于这种“抱大腿”行为也发出质疑，对此今日油条相关负责人揣着明白装糊涂，直言自己不知道哪个字不能用。",
    "py": "Wǎngyǒu duìyú zhè zhǒng “bào dàtuǐ” xíngwéi yě fāchū zhìyí, duì cǐ Jīnrì Yóutiáo xiāngguān fùzérén chuāizhe míngbai zhuāng hútu, zhíyán zìjǐ bù zhīdao nǎge zì bù néng yòng.",
    "vn": "Cư dân mạng cũng đặt dấu hỏi về hành vi “bám đùi” này; về việc đó, người phụ trách của 今日油条 thì biết mà giả vờ ngây ngô, nói thẳng rằng mình không biết chữ nào thì không được dùng."
   },
   {
    "sp": 0,
    "zh": "大公司《今日头条》起诉卖油条的小公司今日油条，这也令他不解。",
    "py": "Dà gōngsī «Jīnrì Tóutiáo» qǐsù mài yóutiáo de xiǎo gōngsī Jīnrì Yóutiáo, zhè yě lìng tā bùjiě.",
    "vn": "Một công ty lớn như 《今日头条》 lại đi kiện một công ty nhỏ bán quẩy như 今日油条, điều này cũng khiến anh ta không hiểu nổi."
   },
   {
    "sp": 0,
    "zh": "“我天天刷《今日头条》，是忠实用户，‘傍大牌’只是觉得好玩而已，没想到被告侵权了。要是非要判定我输，我也只好面对。”",
    "py": "“Wǒ tiāntiān shuā «Jīnrì Tóutiáo», shì zhōngshí yònghù, ‘ bàng dàpái ’ zhǐshì juéde hǎowán éryǐ, méi xiǎngdào bèi gào qīnquán le. Yàoshi fēi yào pàndìng wǒ shū, wǒ yě zhǐhǎo miànduì.”",
    "vn": "“Ngày nào tôi cũng lướt 《今日头条》, là người dùng trung thành; ‘ăn theo thương hiệu lớn’ chỉ là thấy vui thôi, không ngờ lại bị kiện xâm phạm quyền. Nếu nhất định phải xử tôi thua thì tôi cũng đành chấp nhận.”"
   },
   {
    "sp": 0,
    "zh": "今日油条是否侵权？",
    "py": "Jīnrì Yóutiáo shìfǒu qīnquán?",
    "vn": "今日油条 có xâm phạm quyền hay không?"
   },
   {
    "sp": 0,
    "zh": "乍听起来，“今日油条”抖得一手好机灵，起名者脑洞大开，着实让人佩服。",
    "py": "Zhà tīng qǐlai, “Jīnrì Yóutiáo” dǒu de yìshǒu hǎo jīling, qǐmíngzhě nǎodòng dàkāi, zhuóshí ràng rén pèifú.",
    "vn": "Mới nghe qua thì “今日油条” đúng là khéo “làm trò lanh”, người đặt tên trí tưởng tượng bay xa, thật khiến người ta phục."
   },
   {
    "sp": 0,
    "zh": "然而，很多“蹭IP”的行为可不是“好玩”就能说得过去的，还得经受法律的审视——在保护知识产权力度不断强化的背景下，有些名字或商标不是想模仿就能模仿、想蹭就可以蹭的。",
    "py": "Rán'ér, hěn duō “cèng IP” de xíngwéi kě bú shì “hǎowán” jiù néng shuō de guòqù de, hái děi jīngshòu fǎlǜ de shěnshì — zài bǎohù zhīshi chǎnquán lìdù búduàn qiánghuà de bèijǐng xià, yǒuxiē míngzi huò shāngbiāo bú shì xiǎng mófǎng jiù néng mófǎng, xiǎng cèng jiù kěyǐ cèng de.",
    "vn": "Thế nhưng, nhiều hành vi “ké IP” đâu phải cứ bảo “cho vui” là xong; chúng còn phải chịu sự xem xét của pháp luật — trong bối cảnh việc bảo vệ sở hữu trí tuệ ngày càng được siết chặt, có những cái tên hay nhãn hiệu đâu phải muốn nhái là nhái, muốn ké là ké."
   },
   {
    "sp": 0,
    "zh": "对此事件，网友看法不一。有网友认为“小商家跨界蹭个热度而已。”“明摆着是两种行业，消费者怎么可能混淆呢？”“《今日头条》不仅有可能败诉，还有可能为今日油条打了一波好广告。”",
    "py": "Duì cǐ shìjiàn, wǎngyǒu kànfǎ bù yī. Yǒu wǎngyǒu rènwéi “xiǎo shāngjiā kuàjiè cèng gè rèdù éryǐ.” “Míngbǎizhe shì liǎng zhǒng hángyè, xiāofèizhě zěnme kěnéng hùnxiáo ne?” “«Jīnrì Tóutiáo» bùjǐn yǒu kěnéng bàisù, hái yǒu kěnéng wèi Jīnrì Yóutiáo dǎ le yì bō hǎo guǎnggào.”",
    "vn": "Về sự việc này, cư dân mạng mỗi người một ý. Có người cho rằng: “Tiệm nhỏ lấn sân ké chút độ hot thôi mà.” “Rõ rành rành là hai ngành khác nhau, người tiêu dùng sao mà nhầm được?” “《今日头条》 không chỉ có thể thua kiện, mà còn có thể vô tình quảng cáo không công một đợt cho 今日油条.”"
   },
   {
    "sp": 0,
    "zh": "也有爱操心的网友认为，“大公司花了几十上百万设计出来的商标，转眼就被抄过去，这种行为不被制止，将会有更多山寨。”“今天放过了你，明天就会有阿外巴巴。”“要不是这一波炒作造势，谁知道有个‘今日油条’！”",
    "py": "Yě yǒu ài cāoxīn de wǎngyǒu rènwéi, “dà gōngsī huā le jǐshí shàng bǎi wàn shèjì chūlai de shāngbiāo, zhuǎnyǎn jiù bèi chāo guòqu, zhè zhǒng xíngwéi bú bèi zhìzhǐ, jiāng huì yǒu gèng duō shānzhài.” “Jīntiān fàngguò le nǐ, míngtiān jiù huì yǒu Āwài Bābā.” “Yàobúshì zhè yì bō chǎozuò zàoshì, shéi zhīdao yǒu gè ‘ Jīnrì Yóutiáo ’!”",
    "vn": "Cũng có những cư dân mạng hay lo xa cho rằng: “Nhãn hiệu công ty lớn bỏ ra mấy chục, cả trăm vạn để thiết kế, chớp mắt đã bị chép mất; hành vi này mà không bị ngăn chặn thì sẽ còn nhiều hàng nhái nữa.” “Hôm nay tha cho anh, ngày mai sẽ có ‘阿外巴巴’ (nhái Alibaba).” “Nếu không có đợt thổi phồng gây tiếng vang này thì ai biết đến cái tên ‘今日油条’!”"
   },
   {
    "sp": 0,
    "zh": "就此事而言，“今日油条”是否构成侵权，确需法律层面的定性，可名字近乎“高仿”，商标标识跟字体也高度相似，这很难不受到质疑。",
    "py": "Jiù cǐ shì ér yán, “Jīnrì Yóutiáo” shìfǒu gòuchéng qīnquán, què xū fǎlǜ céngmiàn de dìngxìng, kě míngzi jìnhū “gāofǎng”, shāngbiāo biāozhì gēn zìtǐ yě gāodù xiāngsì, zhè hěn nán bú shòudào zhìyí.",
    "vn": "Riêng về việc này, “今日油条” có cấu thành xâm phạm quyền hay không thì quả thật cần pháp luật kết luận về tính chất; nhưng cái tên gần như “hàng nhái loại một”, logo nhãn hiệu và kiểu chữ cũng giống nhau đến mức cao, thì khó mà không bị nghi vấn."
   },
   {
    "sp": 0,
    "zh": "上海协力（郑州）律师事务所律师刘棒认为，一般情况下，如果《今日头条》没有在食品类或餐饮类注册商标，“今日油条”是不构成对《今日头条》商标侵权的。",
    "py": "Shànghǎi Xiélì (Zhèngzhōu) lǜshī shìwùsuǒ lǜshī Liú Bàng rènwéi, yìbān qíngkuàng xià, rúguǒ «Jīnrì Tóutiáo» méiyǒu zài shípǐnlèi huò cānyǐnlèi zhùcè shāngbiāo, “Jīnrì Yóutiáo” shì bú gòuchéng duì «Jīnrì Tóutiáo» shāngbiāo qīnquán de.",
    "vn": "Luật sư Lưu Bổng của Văn phòng luật sư Thượng Hải Hiệp Lực (chi nhánh Trịnh Châu) cho rằng: thông thường, nếu 《今日头条》 chưa đăng ký nhãn hiệu ở nhóm thực phẩm hoặc dịch vụ ăn uống thì “今日油条” không cấu thành xâm phạm nhãn hiệu của 《今日头条》."
   },
   {
    "sp": 0,
    "zh": "“如果《今日头条》是中国驰名商标的话，那么无论是否在食品、餐饮方面申请商标，‘今日油条’都会构成侵权。”刘棒解释，驰名商标知名度通常比较大，影响力是“跨界”的。",
    "py": "“Rúguǒ «Jīnrì Tóutiáo» shì Zhōngguó chímíng shāngbiāo dehuà, nàme wúlùn shìfǒu zài shípǐn, cānyǐn fāngmiàn shēnqǐng shāngbiāo, ‘ Jīnrì Yóutiáo ’ dōu huì gòuchéng qīnquán.” Liú Bàng jiěshì, chímíng shāngbiāo zhīmíngdù tōngcháng bǐjiào dà, yǐngxiǎnglì shì “kuàjiè” de.",
    "vn": "“Nếu 《今日头条》 là nhãn hiệu nổi tiếng của Trung Quốc thì dù có đăng ký nhãn hiệu ở lĩnh vực thực phẩm, ăn uống hay không, ‘今日油条’ vẫn cấu thành xâm phạm quyền.” Luật sư Lưu Bổng giải thích: nhãn hiệu nổi tiếng thường có độ nhận biết khá lớn, sức ảnh hưởng của nó vượt ra ngoài ngành của mình."
   },
   {
    "sp": 0,
    "zh": "“还得看《今日头条》能否被判定为中国驰名商标，可以的话，他就能顺利追究模仿企业的责任。否则两者只能是井水不犯河水的关系。”",
    "py": "“Hái děi kàn «Jīnrì Tóutiáo» néngfǒu bèi pàndìng wéi Zhōngguó chímíng shāngbiāo, kěyǐ de huà, tā jiù néng shùnlì zhuījiū mófǎng qǐyè de zérèn. Fǒuzé liǎngzhě zhǐnéng shì jǐngshuǐ bú fàn héshuǐ de guānxi.”",
    "vn": "“Còn phải xem 《今日头条》 có được công nhận là nhãn hiệu nổi tiếng của Trung Quốc hay không; nếu được thì họ có thể thuận lợi truy cứu trách nhiệm của doanh nghiệp bắt chước. Nếu không thì hai bên chỉ có thể là quan hệ nước giếng không phạm nước sông.”"
   },
   {
    "sp": 0,
    "zh": "屡屡被打擦边球，企业应如何保护商标？",
    "py": "Lǚlǚ bèi dǎ cābiānqiú, qǐyè yīng rúhé bǎohù shāngbiāo?",
    "vn": "Liên tục bị “đánh bóng chạm mép”, doanh nghiệp nên bảo vệ nhãn hiệu thế nào?"
   },
   {
    "sp": 0,
    "zh": "通常知名品牌往往是经过多年打造而成的。无论是当初注册商标，还是之后的宣传、维护，都需要投入相应的精力、资金等。",
    "py": "Tōngcháng zhīmíng pǐnpái wǎngwǎng shì jīngguò duō nián dǎzào ér chéng de. Wúlùn shì dāngchū zhùcè shāngbiāo, háishi zhīhòu de xuānchuán, wéihù, dōu xūyào tóurù xiāngyìng de jīnglì, zījīn děng.",
    "vn": "Thường thì một thương hiệu nổi tiếng phải qua nhiều năm gây dựng mới thành. Từ lúc đăng ký nhãn hiệu ban đầu cho đến việc quảng bá, giữ gìn về sau, đều cần bỏ ra công sức, tiền vốn… tương ứng."
   },
   {
    "sp": 0,
    "zh": "因此，知名商标持有人的合法权益理应得到保护。而恶意抢注商标、傍名牌搭便车行为，被法律“否决”则是理所当然的。",
    "py": "Yīncǐ, zhīmíng shāngbiāo chíyǒurén de héfǎ quányì lǐyīng dédào bǎohù. Ér èyì qiǎngzhù shāngbiāo, bàng míngpái dā biànchē xíngwéi, bèi fǎlǜ “fǒujué” zé shì lǐsuǒdāngrán de.",
    "vn": "Vì vậy, quyền lợi hợp pháp của người sở hữu nhãn hiệu nổi tiếng lẽ ra phải được bảo vệ. Còn những hành vi ác ý đăng ký chặn trước nhãn hiệu, bám danh thương hiệu để “đi nhờ xe”, bị pháp luật “bác bỏ” là chuyện đương nhiên."
   },
   {
    "sp": 0,
    "zh": "“经营者必须增强知识产权意识，尊重他人商标权益。‘傍大牌’一时爽，算后账泪两行，恶意侵犯他人注册商标专用权的行为将受到法律严惩。”",
    "py": "“Jīngyíngzhě bìxū zēngqiáng zhīshi chǎnquán yìshí, zūnzhòng tārén shāngbiāo quányì. ‘ Bàng dàpái ’ yìshí shuǎng, suàn hòuzhàng lèi liǎng háng, èyì qīnfàn tārén zhùcè shāngbiāo zhuānyòngquán de xíngwéi jiāng shòudào fǎlǜ yánchéng.”",
    "vn": "“Người kinh doanh phải nâng cao ý thức về sở hữu trí tuệ, tôn trọng quyền lợi nhãn hiệu của người khác. ‘Ăn theo thương hiệu lớn’ sướng nhất thời, đến lúc tính sổ thì hai hàng nước mắt; hành vi ác ý xâm phạm quyền sử dụng độc quyền nhãn hiệu đã đăng ký của người khác sẽ bị pháp luật trừng phạt nghiêm khắc.”"
   },
   {
    "sp": 0,
    "zh": "说到底，只有对恶意抢注行为果断说“不”，正常的营商环境才会更有保障，也才能将知识产权的保护更好地落到实处。",
    "py": "Shuō dào dǐ, zhǐyǒu duì èyì qiǎngzhù xíngwéi guǒduàn shuō “bù”, zhèngcháng de yíngshāng huánjìng cái huì gèng yǒu bǎozhàng, yě cáinéng jiāng zhīshi chǎnquán de bǎohù gèng hǎo de luòdào shíchù.",
    "vn": "Nói cho cùng, chỉ khi dứt khoát nói “không” với hành vi ác ý đăng ký chặn nhãn hiệu, môi trường kinh doanh bình thường mới được bảo đảm hơn, và việc bảo vệ sở hữu trí tuệ mới thật sự đi vào thực chất."
   }
  ]
 }
];

var synonymData = [
 {
  "pair": "判定 — 判决",
  "same": "Đều là đưa ra kết luận ai đúng ai sai, có hay không; trong tin pháp luật đều gặp sau chủ ngữ 法院: 法院判定…… / 法院判决…….",
  "sameEx": {
   "zh": "官司打了两年，法院最终判定／判决被告败诉。",
   "vn": "Vụ kiện kéo dài hai năm, cuối cùng toà tuyên bị đơn thua kiện."
  },
  "items": [
   {
    "word": "判定 pàndìng",
    "points": [
     "Sách: 分辨断定 — phân tích, phân biệt rồi KẾT LUẬN. Chủ thể rất rộng: toà án, trọng tài, chuyên gia, máy móc, cả người thường.",
     "Đối tượng là tính chất, thắng thua, thật giả: 判定胜负, 判定真伪, 判定去向; mẫu rất hay gặp: (被) 判定为 + kết luận (被判定为侵权, 被判定为驰名商标).",
     "Chỉ là động từ, không làm danh từ “bản án”; hay đi với 很难判定, 无法判定, 初步判定."
    ],
    "ex": [
     {
      "zh": "仅凭一张照片，很难判定这个包是不是正品。",
      "vn": "Chỉ dựa vào một tấm ảnh thì rất khó xác định cái túi này có phải hàng chính hãng không."
     },
     {
      "zh": "系统判定他起跑犯规，这一轮成绩无效。",
      "vn": "Hệ thống xác định anh ấy xuất phát phạm quy, thành tích lượt này không được tính."
     }
    ]
   },
   {
    "word": "判决 pànjué",
    "points": [
     "CHỈ dùng cho toà án (cơ quan xét xử) ra phán quyết theo pháp luật — mang tính bắt buộc thi hành.",
     "Vừa là động từ vừa là danh từ: 一审判决, 二审判决, 判决书, 不服判决, 作出判决, 维持原判.",
     "Mẫu động từ: 法院判决 + S + V (判决被告赔偿……, 判决离婚); không nói ×判决为侵权 (phải dùng 判定为 / 认定为)."
    ],
    "ex": [
     {
      "zh": "被告对一审判决不服，向上级法院提出了上诉。",
      "vn": "Bị đơn không phục bản án sơ thẩm nên đã kháng cáo lên toà cấp trên."
     },
     {
      "zh": "法院判决这家公司停止使用该商标，并赔偿对方的经济损失。",
      "vn": "Toà tuyên công ty này phải ngừng sử dụng nhãn hiệu đó và bồi thường thiệt hại kinh tế cho bên kia."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "这场比赛谁输谁赢，由三位裁判共同＿＿。",
    "options": [
     "判定",
     "判决"
    ],
    "answer": 0,
    "why": "Trọng tài phân xử thắng thua, không phải toà án → 判定胜负."
   },
   {
    "sentence": "法院＿＿被告在十日内赔偿原告五万元。",
    "options": [
     "判定",
     "判决"
    ],
    "answer": 1,
    "why": "Toà ra phán quyết buộc thi hành, mẫu 判决 + S + V → 判决."
   },
   {
    "sentence": "他对二审＿＿仍然不服，表示还要继续申诉。",
    "options": [
     "判定",
     "判决"
    ],
    "answer": 1,
    "why": "Cần danh từ “bản án” sau 二审 → 判决; 判定 không làm danh từ."
   },
   {
    "sentence": "从脚印的大小来看，警方初步＿＿嫌疑人是一名成年男性。",
    "options": [
     "判定",
     "判决"
    ],
    "answer": 0,
    "why": "Phân tích dấu vết rồi kết luận, chưa phải xét xử → 初步判定."
   }
  ]
 },
 {
  "pair": "制止 — 阻止",
  "same": "Đều là làm cho một hành động không tiếp tục được; đều có thể dùng bị động: 被制止 / 被阻止.",
  "sameEx": {
   "zh": "幸亏保安及时制止／阻止，这场争吵才没有变成打架。",
   "vn": "May mà bảo vệ ngăn kịp, trận cãi vã mới không biến thành đánh nhau."
  },
  "items": [
   {
    "word": "制止 zhìzhǐ",
    "points": [
     "Sách: 强迫使停止，不允许继续 — dùng sức mạnh, quyền lực BUỘC một hành động ĐANG diễn ra phải dừng.",
     "Đối tượng hầu như luôn là hành vi xấu, sai trái: 制止侵权, 制止暴力, 制止侵略, 制止不文明行为; sắc thái mạnh, trang trọng.",
     "Thường đi với 及时, 当场, 依法, 上前: 上前制止, 及时制止."
    ],
    "ex": [
     {
      "zh": "看到有人往河里倒垃圾，他立刻上前制止。",
      "vn": "Thấy có người đổ rác xuống sông, anh ấy lập tức bước tới ngăn lại."
     },
     {
      "zh": "对于明目张胆的侵权行为，监管部门必须果断制止。",
      "vn": "Với những hành vi xâm phạm trắng trợn, cơ quan quản lý phải kiên quyết chặn đứng."
     }
    ]
   },
   {
    "word": "阻止 zǔzhǐ",
    "points": [
     "Ngăn không cho việc gì xảy ra hoặc tiếp diễn — có thể ngăn TỪ TRƯỚC khi việc bắt đầu.",
     "Đối tượng trung tính, không nhất thiết là việc xấu: 阻止他出国, 阻止孩子早恋, 阻止病情恶化; mẫu hay gặp 阻止 + người + V.",
     "Chủ ngữ có thể là sự vật, hoàn cảnh: 大雪阻止不了……; 制止 thì chủ ngữ gần như luôn là người / cơ quan."
    ],
    "ex": [
     {
      "zh": "父母极力阻止她辞职去创业，可她还是走了。",
      "vn": "Bố mẹ hết sức ngăn cản cô ấy nghỉ việc để khởi nghiệp, nhưng cô ấy vẫn đi."
     },
     {
      "zh": "一场大雪也没能阻止球迷们赶往球场。",
      "vn": "Một trận tuyết lớn cũng không cản được cổ động viên kéo tới sân bóng."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "国际社会应当共同＿＿一切侵略行为。",
    "options": [
     "制止",
     "阻止"
    ],
    "answer": 0,
    "why": "Hành vi sai trái đang diễn ra, cần sức mạnh buộc dừng; 制止侵略 là cụm sách cho."
   },
   {
    "sentence": "没有人能＿＿时间的流逝。",
    "options": [
     "制止",
     "阻止"
    ],
    "answer": 1,
    "why": "Đối tượng không phải hành vi xấu của con người → 阻止."
   },
   {
    "sentence": "看到有人在景区的墙上刻字，他马上上前＿＿这种不文明行为。",
    "options": [
     "制止",
     "阻止"
    ],
    "answer": 0,
    "why": "上前 + 制止 + 不文明行为: buộc dừng một hành vi sai đang diễn ra."
   },
   {
    "sentence": "医生决定马上手术，以＿＿病情继续恶化。",
    "options": [
     "制止",
     "阻止"
    ],
    "answer": 1,
    "why": "Ngăn bệnh trở nặng — sự việc không phải hành vi của người → 阻止."
   }
  ]
 },
 {
  "pair": "万万 — 千万",
  "same": "Đều nhấn mạnh rất mạnh trong lời dặn ở dạng phủ định: 万万不可 ≈ 千万不可 (tuyệt đối không được).",
  "sameEx": {
   "zh": "这件事你千万／万万不能告诉别人。",
   "vn": "Chuyện này em tuyệt đối không được nói với ai."
  },
  "items": [
   {
    "word": "万万 wànwàn",
    "points": [
     "Sách: 绝对；无论如何（用于否定式）— CHỈ dùng với phủ định: 万万没想到, 万万不可, 万万不能, 万万使不得.",
     "Dùng được trong câu KỂ, tường thuật (我万万没想到……), không chỉ câu khuyên.",
     "Không bao giờ đi với khẳng định: không nói ×万万要."
    ],
    "ex": [
     {
      "zh": "我万万没想到，小时候的同桌竟然成了我的老板。",
      "vn": "Tôi không thể ngờ cậu bạn cùng bàn hồi nhỏ lại thành sếp của mình."
     },
     {
      "zh": "人命关天，这样的玩笑万万开不得。",
      "vn": "Mạng người là chuyện hệ trọng, đùa kiểu này tuyệt đối không được."
     }
    ]
   },
   {
    "word": "千万 qiānwàn",
    "points": [
     "Dùng trong lời DẶN DÒ, khuyên nhủ (câu cầu khiến), cả khẳng định lẫn phủ định: 千万要……, 千万别……, 千万不要…….",
     "Không dùng trong câu kể chuyện đã xảy ra: không nói ×我千万没想到.",
     "Lưu ý: 千万 còn là số từ “mười triệu” (几千万元) — khác hẳn nghĩa phó từ."
    ],
    "ex": [
     {
      "zh": "你一个人在外地，千万要照顾好自己。",
      "vn": "Con ở xa một mình, nhất định phải tự chăm sóc mình cho tốt."
     },
     {
      "zh": "合同上的条款千万看清楚了再签字。",
      "vn": "Các điều khoản trong hợp đồng nhất định phải đọc kỹ rồi hãy ký."
     }
    ]
   }
  ],
  "quiz": [
   {
    "sentence": "出门前一定要关好门窗，＿＿要记住！",
    "options": [
     "万万",
     "千万"
    ],
    "answer": 1,
    "why": "Lời dặn dạng KHẲNG ĐỊNH (要记住) → chỉ dùng 千万."
   },
   {
    "sentence": "这次失败是他＿＿没有料到的。",
    "options": [
     "万万",
     "千万"
    ],
    "answer": 0,
    "why": "Câu kể sự việc đã xảy ra + phủ định → 万万没有料到; 千万 không dùng trong câu kể."
   },
   {
    "sentence": "到了那边，你＿＿给家里打个电话报平安。",
    "options": [
     "万万",
     "千万"
    ],
    "answer": 1,
    "why": "Lời dặn khẳng định → 千万."
   },
   {
    "sentence": "＿＿想不到，这家小店的老板原来是个博士。",
    "options": [
     "万万",
     "千万"
    ],
    "answer": 0,
    "why": "Câu cảm thán – kể, phủ định 想不到 → 万万."
   }
  ]
 }
];

var hvBridgeData = {
 "easy": [
  {
   "zh": "恶意",
   "hv": "ác ý",
   "vn": "ác ý",
   "note": "Trùng khít: 恶意抢注 = ác ý đăng ký chặn trước; trái nghĩa 善意 (thiện ý)."
  },
  {
   "zh": "否决",
   "hv": "phủ quyết",
   "vn": "phủ quyết, bác bỏ",
   "note": "Như “quyền phủ quyết” (否决权)."
  },
  {
   "zh": "母公司",
   "hv": "mẫu công ty",
   "vn": "công ty mẹ",
   "note": "Tiếng Việt dịch sát: công ty mẹ — công ty con (子公司)."
  },
  {
   "zh": "严惩",
   "hv": "nghiêm trừng",
   "vn": "nghiêm trị",
   "note": "Tiếng Việt nói “nghiêm trị” (严治), nghĩa như nhau."
  },
  {
   "zh": "败诉",
   "hv": "bại tố",
   "vn": "thua kiện",
   "note": "诉 = kiện (tố tụng); thắng kiện là 胜诉."
  },
  {
   "zh": "喜剧",
   "hv": "hỉ kịch",
   "vn": "hài kịch",
   "note": "Tiếng Việt dùng “hài kịch”; bi kịch = 悲剧."
  },
  {
   "zh": "闹剧",
   "hv": "náo kịch",
   "vn": "trò hề, màn kịch lố",
   "note": "Âm Hán Việt không dùng; nghĩa bóng: chuyện lố bịch, vô lý."
  },
  {
   "zh": "概率",
   "hv": "khái suất",
   "vn": "xác suất",
   "note": "Tiếng Việt nói “xác suất” (确率); nghĩa trùng."
  },
  {
   "zh": "连锁",
   "hv": "liên toả",
   "vn": "chuỗi; dây chuyền",
   "note": "连锁店 = chuỗi cửa hàng; 连锁反应 = phản ứng dây chuyền."
  },
  {
   "zh": "侵权",
   "hv": "xâm quyền",
   "vn": "xâm phạm quyền",
   "note": "Tiếng Việt nói đầy đủ “xâm phạm quyền”; 侵 = xâm."
  },
  {
   "zh": "驰名",
   "hv": "trì danh",
   "vn": "nổi danh, lừng danh",
   "note": "驰名商标 = nhãn hiệu nổi tiếng (thuật ngữ pháp lý)."
  },
  {
   "zh": "梯队",
   "hv": "thê đội",
   "vn": "nhóm, tốp (theo cấp bậc)",
   "note": "Tiếng Việt quân sự có “thê đội 1, thê đội 2”; 第一梯队 = tốp đầu."
  }
 ],
 "idiom": [
  {
   "zh": "亦庄亦谐",
   "hv": "diệc trang diệc hài",
   "vn": "vừa nghiêm vừa hài",
   "note": "亦 = cũng; 庄 = trang nghiêm; 谐 = hài hước."
  },
  {
   "zh": "微乎其微",
   "hv": "vi hồ kỳ vi",
   "vn": "nhỏ nhoi không đáng kể",
   "note": "微 = nhỏ; lặp lại để nhấn mạnh: nhỏ lại càng nhỏ."
  },
  {
   "zh": "声名在外",
   "hv": "thanh danh tại ngoại",
   "vn": "tiếng tăm vang xa",
   "note": "Nổi tiếng khắp bên ngoài."
  },
  {
   "zh": "明目张胆",
   "hv": "minh mục trương đảm",
   "vn": "trắng trợn, công khai không kiêng nể",
   "note": "Mở to mắt, căng gan — làm việc xấu mà không sợ ai."
  },
  {
   "zh": "措手不及",
   "hv": "thố thủ bất cập",
   "vn": "trở tay không kịp",
   "note": "Tiếng Việt có hình ảnh “trở tay” gần như khít."
  },
  {
   "zh": "扑面而来",
   "hv": "phác diện nhi lai",
   "vn": "ập thẳng vào mặt",
   "note": "扑 = lao tới, 面 = mặt."
  },
  {
   "zh": "直言不讳",
   "hv": "trực ngôn bất huý",
   "vn": "nói thẳng không kiêng dè",
   "note": "Tiếng Việt cũng dùng “trực ngôn”; 讳 = kiêng (huý)."
  },
  {
   "zh": "井水不犯河水",
   "hv": "tỉnh thuỷ bất phạm hà thuỷ",
   "vn": "nước sông không phạm nước giếng",
   "note": "Tiếng Việt có câu gần như y hệt, chỉ đảo vị trí sông – giếng."
  }
 ],
 "trap": [
  {
   "zh": "忠实",
   "hv": "trung thực",
   "vn": "trung thành",
   "warn": "BẪY: “trung thực” tiếng Việt = thật thà (诚实). 忠实 là TRUNG THÀNH, tin cậy: 忠实用户 = người dùng trung thành, 忠实粉丝 = fan ruột."
  },
  {
   "zh": "山寨",
   "hv": "sơn trại",
   "vn": "hàng nhái",
   "warn": "BẪY: nghĩa gốc là trại trên núi, sào huyệt; nghĩa hiện đại 山寨 = hàng nhái, đồ “fake”: 山寨货, 山寨手机."
  },
  {
   "zh": "告",
   "hv": "cáo",
   "vn": "kiện",
   "warn": "BẪY: “cáo” tiếng Việt gợi “báo cáo, cáo từ”. Trong bài 告 = kiện ra toà: 被告侵权 = bị kiện xâm phạm; 被告 = bị đơn."
  },
  {
   "zh": "火爆",
   "hv": "hoả bạo",
   "vn": "đắt hàng, nổi rần rần",
   "warn": "BẪY: nghe như “nóng nảy, bạo lực”. 生意火爆 = buôn bán đắt như tôm tươi; chỉ khi nói 脾气火爆 mới là tính nóng nảy."
  },
  {
   "zh": "定性",
   "hv": "định tính",
   "vn": "xác định tính chất (vụ việc)",
   "warn": "BẪY: “định tính” tiếng Việt là phân tích định tính (đối lập định lượng). Trong bài 定性 = xác định bản chất, tội danh của vụ việc: 法律层面的定性."
  },
  {
   "zh": "操心",
   "hv": "thao tâm",
   "vn": "lo lắng, bận lòng",
   "warn": "BẪY: không phải “thao túng”; 操心 = lo toan, bận tâm: 爱操心的网友, 为孩子操心."
  },
  {
   "zh": "碰瓷",
   "hv": "bính từ",
   "vn": "ăn vạ",
   "warn": "BẪY: nghĩa đen “chạm đồ sứ”; thực tế = cố tình va vào để vòi tiền (ăn vạ); 碰瓷营销 = tiếp thị kiểu bám thương hiệu lớn."
  },
  {
   "zh": "直呼",
   "hv": "trực hô",
   "vn": "thốt lên",
   "warn": "BẪY: không phải “gọi thẳng tên” (đó là 直呼其名). Trong bài 让人直呼 = khiến người ta phải thốt lên."
  },
  {
   "zh": "造势",
   "hv": "tạo thế",
   "vn": "tạo thanh thế, đánh bóng rầm rộ",
   "warn": "BẪY: “tạo thế” tiếng Việt = tạo vị thế, lợi thế. 造势 là làm ồn ào, PR rầm rộ cho có tiếng: 炒作造势."
  }
 ]
};

var matchData = [
 {
  "left": "注册",
  "right": "商标"
 },
 {
  "left": "追究",
  "right": "法律责任"
 },
 {
  "left": "侵犯",
  "right": "合法权益"
 },
 {
  "left": "提起",
  "right": "诉讼"
 },
 {
  "left": "构成",
  "right": "侵权"
 },
 {
  "left": "混淆",
  "right": "黑白"
 },
 {
  "left": "经受",
  "right": "考验"
 },
 {
  "left": "打造",
  "right": "知名品牌"
 },
 {
  "left": "改善",
  "right": "营商环境"
 },
 {
  "left": "增强",
  "right": "知识产权意识"
 },
 {
  "left": "打击",
  "right": "盗版"
 },
 {
  "left": "不服",
  "right": "一审判决"
 }
];

var fillData = [
 {
  "pre": "主持人用几句话",
  "blank": "调侃",
  "post": "了一下自己的口音，台下观众都笑了。",
  "hint": "(trêu, tự giễu)",
  "ans": "调侃",
  "exp": "调侃 + đối tượng (kể cả chính mình) — trêu đùa bằng lời."
 },
 {
  "pre": "这家网红奶茶店开业以来生意一直很",
  "blank": "火爆",
  "post": "，门口每天都排着长队。",
  "hint": "(đắt khách, nổi rần rần)",
  "ans": "火爆",
  "exp": "生意火爆 — buôn bán đắt như tôm tươi."
 },
 {
  "pre": "警方调查发现，这起冲突的",
  "blank": "起因",
  "post": "只是一个停车位。",
  "hint": "(nguyên nhân khởi phát)",
  "ans": "起因",
  "exp": "冲突 / 事件的起因 — nguyên do làm sự việc bùng ra."
 },
 {
  "pre": "专家指出，坐飞机发生事故的",
  "blank": "概率",
  "post": "其实比开车低得多。",
  "hint": "(xác suất)",
  "ans": "概率",
  "exp": "……发生的概率 + 高 / 低."
 },
 {
  "pre": "他是这支球队二十年的",
  "blank": "忠实",
  "post": "球迷，几乎每场比赛都到现场加油。",
  "hint": "(trung thành)",
  "ans": "忠实",
  "exp": "忠实球迷 / 用户 — trung thành; đừng nhầm với 诚实 (thật thà)."
 },
 {
  "pre": "未经作者同意就把别人的文章发到自己的公众号上，这是典型的",
  "blank": "侵权",
  "post": "行为。",
  "hint": "(xâm phạm quyền)",
  "ans": "侵权",
  "exp": "侵权行为 — 侵权 là động – tân, làm định ngữ trực tiếp."
 },
 {
  "pre": "近年来，各地不断加大打击盗版的",
  "blank": "力度",
  "post": "，网上的盗版电影明显少了。",
  "hint": "(mức độ mạnh)",
  "ans": "力度",
  "exp": "加大 + ……的力度 — tăng cường mức độ."
 },
 {
  "pre": "这两种药的包装很像，老人很容易",
  "blank": "混淆",
  "post": "，一定要分开放。",
  "hint": "(nhầm lẫn)",
  "ans": "混淆",
  "exp": "容易混淆 — lẫn lộn hai thứ giống nhau."
 },
 {
  "pre": "由于证据不足，原告最终",
  "blank": "败诉",
  "post": "，还得承担全部诉讼费。",
  "hint": "(thua kiện)",
  "ans": "败诉",
  "exp": "败诉 + 承担诉讼费 — bên thua kiện thường chịu án phí."
 },
 {
  "pre": "刚上大学的情景还历历在目，",
  "blank": "转眼",
  "post": "就要毕业了。",
  "hint": "(chớp mắt, thoáng chốc)",
  "ans": "转眼",
  "exp": "转眼 + 就 / 又 — thời gian trôi rất nhanh."
 },
 {
  "pre": "孩子已经成年了，",
  "blank": "理应",
  "post": "为自己的选择负责。",
  "hint": "(lẽ ra phải)",
  "ans": "理应",
  "exp": "理应 + V — theo lẽ phải nên làm."
 },
 {
  "pre": "妈妈一辈子为这个家",
  "blank": "操心",
  "post": "受累，从来没享过什么福。",
  "hint": "(lo toan, bận lòng)",
  "ans": "操心",
  "exp": "操心受累 — lo toan vất vả (cụm cố định)."
 },
 {
  "pre": "地摊上那些几十块钱的“名牌”手表，大多是",
  "blank": "山寨",
  "post": "货。",
  "hint": "(hàng nhái)",
  "ans": "山寨",
  "exp": "山寨货 — hàng nhái."
 },
 {
  "pre": "这个装修方案在业主大会上被",
  "blank": "否决",
  "post": "了，设计师只好重新画图。",
  "hint": "(bác bỏ, phủ quyết)",
  "ans": "否决",
  "exp": "方案 / 议案 + 被否决 — bị biểu quyết bác bỏ."
 }
];

var sortData = [
 {
  "words": [
   "这家店的",
   "商标",
   "酷似",
   "一个",
   "知名品牌",
   "。"
  ],
  "ans": "这家店的商标酷似一个知名品牌。",
  "audio": "这家店的商标酷似一个知名品牌。"
 },
 {
  "words": [
   "要不是",
   "朋友",
   "及时",
   "提醒",
   "，",
   "我",
   "差点儿",
   "上当了",
   "。"
  ],
  "ans": "要不是朋友及时提醒，我差点儿上当了。",
  "audio": "要不是朋友及时提醒，我差点儿上当了。"
 },
 {
  "words": [
   "任谁",
   "也",
   "想不到",
   "他",
   "会",
   "突然",
   "辞职",
   "。"
  ],
  "ans": "任谁也想不到他会突然辞职。",
  "audio": "任谁也想不到他会突然辞职。"
 },
 {
  "words": [
   "他的",
   "这番",
   "说法",
   "近乎",
   "狡辩",
   "。"
  ],
  "ans": "他的这番说法近乎狡辩。",
  "audio": "他的这番说法近乎狡辩。"
 },
 {
  "words": [
   "企业",
   "应该",
   "不断",
   "增强",
   "知识产权",
   "意识",
   "。"
  ],
  "ans": "企业应该不断增强知识产权意识。",
  "audio": "企业应该不断增强知识产权意识。"
 },
 {
  "words": [
   "突如其来的",
   "大雨",
   "让",
   "游客们",
   "措手不及",
   "。"
  ],
  "ans": "突如其来的大雨让游客们措手不及。",
  "audio": "突如其来的大雨让游客们措手不及。"
 },
 {
  "words": [
   "就",
   "这次",
   "比赛",
   "而言",
   "，",
   "我们",
   "已经",
   "尽力了",
   "。"
  ],
  "ans": "就这次比赛而言，我们已经尽力了。",
  "audio": "就这次比赛而言，我们已经尽力了。"
 },
 {
  "words": [
   "恶意",
   "抢注",
   "商标",
   "的",
   "企业",
   "必将",
   "受到",
   "严惩",
   "。"
  ],
  "ans": "恶意抢注商标的企业必将受到严惩。",
  "audio": "恶意抢注商标的企业必将受到严惩。"
 }
];

var errorFixMode = "wordchoice";

var errorFixData = [
 {
  "wrong": "他是我们店的＿＿＿顾客，十年来几乎每周都来。",
  "opts": [
   "忠实",
   "诚实",
   "老实",
   "真实"
  ],
  "ans": 0,
  "exp": "Khách TRUNG THÀNH → 忠实顾客. 诚实 / 老实 = thật thà (tính cách); 真实 = chân thực (sự việc)."
 },
 {
  "wrong": "这两个概念很容易＿＿＿，请大家注意区分。",
  "opts": [
   "混淆",
   "混乱",
   "混合",
   "糊涂"
  ],
  "ans": 0,
  "exp": "Lẫn lộn hai thứ với nhau → 混淆 (sách: 界限模糊). 混乱 = hỗn loạn; 混合 = trộn lẫn (vật chất); 糊涂 = hồ đồ (chỉ người)."
 },
 {
  "wrong": "公司决定向法院＿＿＿那家盗用商标的企业。",
  "opts": [
   "起诉",
   "告诉",
   "诉说",
   "投诉"
  ],
  "ans": 0,
  "exp": "向法院 + 起诉 + bị đơn. 投诉 = khiếu nại tới cơ quan quản lý / chăm sóc khách hàng, không phải kiện ra toà; 告诉 = nói cho biết; 诉说 = kể lể."
 },
 {
  "wrong": "当地政府不断加大执法＿＿＿，严厉打击制假售假。",
  "opts": [
   "力度",
   "力量",
   "能力",
   "程度"
  ],
  "ans": 0,
  "exp": "加大 + ……力度 là kết hợp cố định. 力量 = sức mạnh (加强力量); 程度 không đi với 加大."
 },
 {
  "wrong": "他＿＿＿不讳地指出了方案中的几个漏洞。",
  "opts": [
   "直言",
   "直呼",
   "直接",
   "一直"
  ],
  "ans": 0,
  "exp": "Thành ngữ 直言不讳 — nói thẳng không kiêng dè; 直呼 = thốt lên."
 },
 {
  "wrong": "刚才还是大晴天，＿＿＿就下起了大雨。",
  "opts": [
   "转眼",
   "转变",
   "转换",
   "转达"
  ],
  "ans": 0,
  "exp": "转眼 + 就 — chỉ trong chớp mắt. 转变 / 转换 = thay đổi; 转达 = chuyển lời."
 },
 {
  "wrong": "老师及时＿＿＿了两个学生之间的打架。",
  "opts": [
   "制止",
   "禁止",
   "防止",
   "停止"
  ],
  "ans": 0,
  "exp": "Buộc một hành vi xấu ĐANG diễn ra phải dừng → 制止. 禁止 = cấm (bằng quy định); 防止 = phòng ngừa từ trước; 停止 = tự dừng, không mang nghĩa người khác can thiệp."
 },
 {
  "wrong": "这项议案在投票中被＿＿＿了。",
  "opts": [
   "否决",
   "否认",
   "反对",
   "拒绝"
  ],
  "ans": 0,
  "exp": "议案 bị biểu quyết bác bỏ → 否决 (sách: 否定议案). 否认 = phủ nhận sự thật; 反对 / 拒绝 không dùng cho kết quả biểu quyết."
 },
 {
  "wrong": "未经许可就使用他人的照片做广告，＿＿＿了别人的肖像权。",
  "opts": [
   "侵犯",
   "侵权",
   "侵略",
   "侵入"
  ],
  "ans": 0,
  "exp": "Cần động từ mang tân ngữ 肖像权 → 侵犯. 侵权 đã chứa tân ngữ (侵犯权益) nên không mang thêm tân ngữ; 侵略 = xâm lược (quốc gia); 侵入 = xâm nhập (không gian)."
 },
 {
  "wrong": "妈妈一辈子为家里的事＿＿＿受累，现在该好好休息了。",
  "opts": [
   "操心",
   "担心",
   "关心",
   "放心"
  ],
  "ans": 0,
  "exp": "操心受累 — lo toan vất vả (cụm cố định). 担心 = lo sợ việc xấu xảy ra; 关心 = quan tâm."
 },
 {
  "wrong": "由于证据不足，原告最终＿＿＿了。",
  "opts": [
   "败诉",
   "失败",
   "败坏",
   "打败"
  ],
  "ans": 0,
  "exp": "Thua kiện trong tố tụng → 败诉. 失败 quá chung; 败坏 = làm bại hoại (败坏名声); 打败 cần tân ngữ."
 },
 {
  "wrong": "这家餐厅的生意非常＿＿＿，不提前订位根本吃不上。",
  "opts": [
   "火爆",
   "暴躁",
   "爆炸",
   "激烈"
  ],
  "ans": 0,
  "exp": "生意火爆 — đắt khách. 暴躁 = nóng nảy (tính người); 爆炸 = nổ; 激烈 = gay gắt (竞争激烈)."
 },
 {
  "wrong": "这个问题我百思＿＿＿，只好去请教老师。",
  "opts": [
   "不解",
   "不知",
   "不懂",
   "不明"
  ],
  "ans": 0,
  "exp": "Thành ngữ 百思不解 (= 百思不得其解) — nghĩ mãi không hiểu; 不解 là từ mới của bài."
 },
 {
  "wrong": "在知名品牌面前，小企业更＿＿＿遵守规则，不能想着走捷径。",
  "opts": [
   "理应",
   "应付",
   "答应",
   "反应"
  ],
  "ans": 0,
  "exp": "理应 + V — theo lẽ phải nên làm. 应付 = đối phó; 答应 = đồng ý; 反应 = phản ứng."
 },
 {
  "wrong": "双方各执一词，谁是谁非还需要法院进一步＿＿＿。",
  "opts": [
   "判定",
   "判处",
   "判刑",
   "鉴别"
  ],
  "ans": 0,
  "exp": "Phân định đúng sai → 判定. 判处 / 判刑 = tuyên án phạt (判处有期徒刑), chỉ dùng trong hình sự; 鉴别 = giám định thật giả (đồ vật)."
 }
];

var translateData = [
 {
  "vi": "Bất kể là ai cũng không ngờ một tiệm quẩy nhỏ lại dám đặt cái tên gần như giống hệt một thương hiệu lớn.",
  "zh": "任谁也没想到，一家小小的油条店竟敢起一个近乎和大品牌一模一样的名字。",
  "py": "Rèn shéi yě méi xiǎngdào, yì jiā xiǎoxiǎo de yóutiáo diàn jìng gǎn qǐ yí ge jìnhū hé dà pǐnpái yì mú yí yàng de míngzi.",
  "goiY": [
   "任谁也",
   "近乎",
   "竟敢"
  ],
  "giai": "任谁也 + 没想到 (điểm 3); 近乎 + cụm từ (điểm 9). “dám” = 敢, thêm 竟 để nhấn sự bất ngờ."
 },
 {
  "vi": "Riêng chuyện này mà nói, có cấu thành xâm phạm hay không vẫn phải để toà án phán định.",
  "zh": "就这件事而言，是否构成侵权，还得由法院来判定。",
  "py": "Jiù zhè jiàn shì éryán, shìfǒu gòuchéng qīnquán, hái děi yóu fǎyuàn lái pàndìng.",
  "goiY": [
   "就……而言",
   "构成侵权",
   "判定"
  ],
  "giai": "就……而言 mở đầu câu (điểm 8); “để toà án phán định” = 由法院来判定 — 由 + chủ thể thực hiện."
 },
 {
  "vi": "Rõ ràng là anh ta biết mà giả vờ không biết, ai mà chẳng nhìn ra.",
  "zh": "他明摆着是揣着明白装糊涂，谁看不出来？",
  "py": "Tā míngbǎizhe shì chuāizhe míngbai zhuāng hútu, shéi kàn bu chūlai?",
  "goiY": [
   "明摆着",
   "揣着明白装糊涂"
  ],
  "giai": "明摆着 + 是…… (điểm 7); câu hỏi tu từ 谁看不出来？ = ai cũng nhìn ra."
 },
 {
  "vi": "Mới nghe qua thì ý tưởng này rất hay, nhưng muốn thật sự đưa nó vào thực tế thì nói dễ hơn làm.",
  "zh": "乍听起来，这个主意很不错，可要真正落到实处，谈何容易。",
  "py": "Zhà tīng qǐlai, zhège zhǔyi hěn búcuò, kě yào zhēnzhèng luòdào shíchù, tánhé róngyì.",
  "goiY": [
   "乍听起来",
   "落到实处",
   "谈何容易"
  ],
  "giai": "乍听起来 (điểm 6) + 落到实处 (điểm 11). Ôn 谈何容易 (顶石 Bài 9) cho “nói dễ hơn làm”."
 },
 {
  "vi": "Nói cho cùng, ké độ hot của người khác chỉ nổi được nhất thời; muốn đi đường dài thì vẫn phải dựa vào chất lượng sản phẩm.",
  "zh": "说到底，蹭别人的热度只能风光一时，想要走得长远，还得靠产品质量。",
  "py": "Shuō dào dǐ, cèng biérén de rèdù zhǐnéng fēngguāng yìshí, xiǎngyào zǒu de chángyuǎn, hái děi kào chǎnpǐn zhìliàng.",
  "goiY": [
   "说到底",
   "蹭热度",
   "还得靠"
  ],
  "giai": "说到底 đứng đầu câu nêu bản chất (điểm 10); 蹭热度 (từ 28); “nổi được nhất thời” = 风光一时."
 },
 {
  "vi": "Doanh nghiệp nên đăng ký nhãn hiệu càng sớm càng tốt, kẻo bị người khác đăng ký chặn trước mà trở tay không kịp.",
  "zh": "企业应该尽早注册商标，以免被别人抢注，弄得措手不及。",
  "py": "Qǐyè yīnggāi jǐnzǎo zhùcè shāngbiāo, yǐmiǎn bèi biérén qiǎngzhù, nòng de cuòshǒu-bùjí.",
  "goiY": [
   "尽早",
   "以免",
   "抢注",
   "措手不及"
  ],
  "giai": "以免 = kẻo, để tránh; 抢注 (từ 49); 弄得 + kết quả xấu: 弄得措手不及."
 }
];

var translateDataRev = [
 {
  "vi": "Công ty này nhiều lần lách luật, cuối cùng cũng bị cơ quan quản lý để mắt tới.",
  "zh": "这家公司屡屡打擦边球，终于被监管部门盯上了。",
  "py": "Zhè jiā gōngsī lǚlǚ dǎ cābiānqiú, zhōngyú bèi jiānguǎn bùmén dīng shàng le.",
  "goiY": [
   "屡屡",
   "打擦边球",
   "盯上"
  ],
  "giai": "打擦边球 = làm sát mép quy định — tiếng Việt tự nhiên là “lách luật”; 盯上 = để mắt tới, nhắm vào."
 },
 {
  "vi": "Bám danh thương hiệu lớn có thể nổi rần rần một thời, nhưng cứ kéo dài như vậy thì chắc chắn sẽ mất lòng tin của người tiêu dùng.",
  "zh": "傍名牌也许能火爆一时，但长此以往，必然会失去消费者的信任。",
  "py": "Bàng míngpái yěxǔ néng huǒbào yìshí, dàn cháng cǐ yǐwǎng, bìrán huì shīqù xiāofèizhě de xìnrèn.",
  "goiY": [
   "傍名牌",
   "火爆一时",
   "长此以往"
  ],
  "giai": "Ôn 长此以往 (顶石 Bài 18, 20): cứ thế mãi thì…; 火爆一时 = nổi đình nổi đám một thời."
 },
 {
  "vi": "Điều khó hiểu là hàng nhái lộ liễu đến thế mà vẫn có người cam tâm tình nguyện mua.",
  "zh": "令人不解的是，这么明显的山寨货，居然还有人心甘情愿地买。",
  "py": "Lìng rén bùjiě de shì, zhème míngxiǎn de shānzhàihuò, jūrán hái yǒurén xīngānqíngyuàn de mǎi.",
  "goiY": [
   "令人不解的是",
   "山寨货",
   "心甘情愿"
  ],
  "giai": "令人不解 (điểm 5) dùng thành khung 令人……的是 (ôn 顶石 Bài 18)."
 },
 {
  "vi": "Bảo vệ quyền sở hữu trí tuệ không phải là chuyện riêng của các công ty lớn, mà liên quan tới lợi ích thiết thân của mỗi người sáng tạo.",
  "zh": "保护知识产权，并非大公司的事，而是关系到每一个创作者的切身利益。",
  "py": "Bǎohù zhīshi chǎnquán, bìngfēi dà gōngsī de shì, érshì guānxì dào měi yí ge chuàngzuòzhě de qièshēn lìyì.",
  "goiY": [
   "并非……而是……",
   "切身利益"
  ],
  "giai": "Ôn 并非……而是…… (顶石 Bài 8); 切身利益 = lợi ích thiết thân."
 },
 {
  "vi": "Với hành vi ác ý đăng ký chặn trước, pháp luật lẽ ra phải nghiêm trị, tuyệt đối không thể để kẻ xâm phạm thản nhiên trục lợi.",
  "zh": "对于恶意抢注的行为，法律理应严惩，绝不能让侵权者心安理得地获利。",
  "py": "Duìyú èyì qiǎngzhù de xíngwéi, fǎlǜ lǐyīng yánchéng, jué bù néng ràng qīnquán zhě xīn'ān-lǐdé de huòlì.",
  "goiY": [
   "恶意抢注",
   "理应",
   "严惩",
   "心安理得"
  ],
  "giai": "理应 (từ 45) + 严惩 (từ 47); ôn 心安理得 (顶石 Bài 14) — ở đây dịch “thản nhiên”."
 }
];

var writingData = {
 "kieu": "sgk",
 "soChu": 500,
 "capDo": "顶石中文 · cao cấp",
 "tieuDe": "写作 · 自拟题（Đề tự soạn theo chủ đề bài）· 傍名牌：聪明的营销还是侵权？",
 "nhanDe": "写作",
 "nhanDan": "Dàn ý gợi ý",
 "theLoai": "nghi-luan",
 "huongDan": {
  "tieuDe": "Cách viết bài nghị luận “nhượng bộ rồi phản bác” (先让步，后反驳)",
  "gioiThieu": "Phần 学以致用 của đơn vị 8 chỉ có một bài 写作 (妙笔生花 「我的死亡谁做主」), lại thuộc chủ đề “an tử” của 课文三 nên dành cho 顶石 Bài 24. Bài 22 vì vậy dùng một đề tự soạn theo đúng chủ đề bài khoá: hiện tượng “傍名牌, 蹭热度”. Đơn vị 8 cũng không có mục hướng dẫn kỹ năng viết riêng, nên cô chọn một kỹ năng rất hợp với đề tranh luận này và với chính cách viết của bài khoá: NHƯỢNG BỘ RỒI PHẢN BÁC. Bài khoá làm đúng như vậy: 乍听起来，“今日油条”抖得一手好机灵……着实让人佩服。然而，很多“蹭IP”的行为可不是“好玩”就能说得过去的 — trước thừa nhận cái “khéo” của người đặt tên, sau đó dùng 然而 quay sang phản bác. Thừa nhận một phần ý kiến trái chiều khiến bài viết khách quan, người đọc dễ tin hơn là chỉ khăng khăng một phía.",
  "buoc": [
   "Đọc đề, chọn lập trường RÕ RÀNG: phản đối (傍名牌 là xâm phạm, cần nghiêm trị) hay có điều kiện (mô phỏng sáng tạo thì được, gây nhầm lẫn thì không). Đầu đề nêu luôn quan điểm: 傍名牌，傍不出真品牌 / 蹭来的热度不长久.",
   "Mở bài (khoảng 80 chữ): dẫn từ hiện tượng trong bài khoá (今日油条 酷似《今日头条》, 阿外巴巴) hoặc ví dụ em biết, rồi nêu luận điểm. Có thể dùng 近年来……屡见不鲜.",
   "Đoạn nhượng bộ (khoảng 70 chữ): thừa nhận phần hợp lý của phía bên kia bằng khung 乍听起来……似乎有几分道理 / 诚然…… / 当然，我也承认…… (vd: tiểu thương ít vốn, muốn được chú ý). Không viết quá dài kẻo lạc lập trường.",
   "Đoạn phản bác – lập luận (khoảng 250 chữ, 2–3 lý do, mỗi lý do một câu chủ đề): (a) không công bằng với chủ thương hiệu — 明摆着是在搭便车; (b) gây hại người tiêu dùng — 容易混淆; (c) phá hoại môi trường kinh doanh — 就整个市场而言……. Nối bằng 首先 / 其次 / 再说 / 然而.",
   "Liên hệ và kết bài (khoảng 100 chữ): liên hệ Việt Nam một cách chừng mực (据我了解, 在一些地方…), không nêu điều luật hay số liệu không chắc; kết bằng 说到底…… + đề xuất 将……落到实处. Tự soát: 400–500 chữ, có đầu đề, có đoạn nhượng bộ, dùng ít nhất 5 cấu trúc và 8 từ mới của bài."
  ]
 },
 "de": "（自拟题）课文讲述了“今日油条”因名字、商标酷似《今日头条》而引发争议的事件。生活中，“傍名牌”“蹭热度”的现象并不少见：有人认为这只是小商家聪明的营销手段，无伤大雅；也有人认为这是不劳而获的侵权行为，理应严惩。请结合课文内容和你们国家的情况，写一篇400～500字的议论文，谈谈你对“傍名牌”现象的看法。题目自拟。",
 "prompt": "(Đề tự soạn theo chủ đề bài — 学以致用 đơn vị 8 chỉ có một bài 写作 「我的死亡谁做主」, thuộc chủ đề an tử nên dùng cho 顶石 Bài 24.) Bài khoá kể về vụ “今日油条” gây tranh cãi vì tên và nhãn hiệu giống hệt 《今日头条》. Trong cuộc sống, hiện tượng “bám danh thương hiệu lớn”, “ké độ hot” không hiếm: có người cho rằng đó chỉ là chiêu tiếp thị khôn khéo của tiểu thương, chẳng hại gì; cũng có người cho rằng đó là hành vi xâm phạm quyền, không làm mà muốn hưởng, lẽ ra phải bị nghiêm trị. Hãy kết hợp nội dung bài khoá và tình hình ở nước em, viết một bài nghị luận 400–500 chữ nêu quan điểm của em về hiện tượng “傍名牌”. Tự đặt đầu đề.",
 "dan": [
  {
   "hoi": "你怎么看“傍名牌”？你的基本立场是什么？",
   "goiY": "近年来，……屡见不鲜；在我看来，傍名牌说到底是……"
  },
  {
   "hoi": "支持“傍名牌”的人有什么理由？哪些地方可以理解？",
   "goiY": "乍听起来……似乎有几分道理；当然，我也承认……"
  },
  {
   "hoi": "“傍名牌”对品牌持有人、消费者分别有什么危害？",
   "goiY": "明摆着是在搭便车；多年打造……；容易混淆；山寨货……"
  },
  {
   "hoi": "从整个市场来看，如果不制止这种行为，会怎么样？",
   "goiY": "就整个市场而言，……；任谁也不愿意……；营商环境……"
  },
  {
   "hoi": "在你的国家有没有类似的现象？你有什么建议？",
   "goiY": "据我了解，在越南……；说到底……；只有……才能把……落到实处"
  }
 ],
 "tuNen": [
  "酷似",
  "傍",
  "蹭",
  "侵权",
  "山寨",
  "高仿",
  "混淆",
  "制止",
  "理应",
  "严惩",
  "恶意",
  "力度",
  "营商",
  "打造",
  "明摆着",
  "就……而言",
  "说到底",
  "落到实处",
  "搭便车",
  "乍听起来"
 ],
 "cauTruc": [
  {
   "ten": "乍听起来，……似乎……，然而……",
   "nhan": "乍听起来",
   "vd": "乍听起来，傍名牌只是小商家的一点儿小聪明，然而它损害的却是整个市场的公平。",
   "khi": "Đoạn nhượng bộ → chuyển sang phản bác (đúng cách viết của bài khoá)."
  },
  {
   "ten": "……明摆着是……",
   "nhan": "明摆着",
   "vd": "只改一个字就照搬别人的商标，这明摆着是在搭便车。",
   "khi": "Khẳng định một sự thật hiển nhiên, giọng dứt khoát."
  },
  {
   "ten": "就……而言，……",
   "nhan": "就……而言",
   "vd": "就消费者而言，最大的风险是把山寨货当成了正品。",
   "khi": "Phân tích theo từng góc độ: chủ thương hiệu / người tiêu dùng / thị trường."
  },
  {
   "ten": "任谁也……",
   "nhan": "任谁",
   "vd": "如果抄袭不用付出代价，任谁也不愿意再花心思去创新了。",
   "khi": "Lập luận giả định hệ quả chung cho mọi người."
  },
  {
   "ten": "……近乎……",
   "nhan": "近乎",
   "vd": "有些店铺的招牌近乎照抄，连颜色和字体都一模一样。",
   "khi": "Mô tả mức độ giống nhau, có sắc thái phê phán."
  },
  {
   "ten": "说到底，……",
   "nhan": "说到底",
   "vd": "说到底，品牌要靠自己打造，傍来的名气长久不了。",
   "khi": "Kết luận, rút ra bản chất ở cuối bài."
  },
  {
   "ten": "只有……，才能将（把）……落到实处",
   "nhan": "落到实处",
   "vd": "只有执法部门、企业和消费者共同努力，才能将知识产权保护落到实处。",
   "khi": "Câu đề xuất ở kết bài."
  }
 ],
 "checklist": [
  "Bài viết có đầu đề tự đặt nêu rõ quan điểm và dài 400–500 chữ chưa?",
  "Mở bài có dẫn từ hiện tượng cụ thể (今日油条, 阿外巴巴 hoặc ví dụ em biết) và nêu luận điểm chưa?",
  "Có một đoạn NHƯỢNG BỘ (乍听起来 / 当然，我也承认…) rồi quay lại phản bác bằng 然而 / 可是 chưa?",
  "Phần lập luận có ít nhất 2 lý do, mỗi lý do một câu chủ đề, có liên hệ bài khoá chưa?",
  "Đã dùng ít nhất 5 cấu trúc của bài (就……而言, 说到底, 明摆着, 乍听起来, 近乎, 落到实处, 任谁也…) và 8 từ mới chưa?",
  "Phần liên hệ Việt Nam có nói chừng mực (据我了解, 在一些地方…), không đưa điều luật hay số liệu không chắc chắn chưa?"
 ],
 "model": {
  "zh": "傍名牌，傍不出真品牌\n“今日油条”酷似《今日头条》，“阿外巴巴”模仿阿里巴巴……近年来，“傍名牌”“蹭热度”的现象屡见不鲜。有人说，这不过是小商家抖个机灵，无伤大雅。在我看来，傍名牌说到底是一种侵权行为，理应受到制止。\n乍听起来，替小商家说话的人似乎也有几分道理：他们资金有限，想借名牌的名气吸引顾客，这种心情可以理解。然而，心情可以理解，并不等于做法可以接受。何况，真正有创意的小商家，完全可以靠自己的特色赢得顾客，何必去傍别人？\n首先，傍名牌明摆着是在搭别人的便车。一个知名品牌往往要经过多年打造，投入大量的资金和精力，小商家只改一两个字，就想分一杯羹，这对品牌持有人显然不公平。其次，就消费者而言，傍名牌带来的是实实在在的损失。很多老人和孩子分不清真假，很容易把山寨货和正品混淆，花了钱却买不到应有的质量。再说，如果抄袭不用付出任何代价，任谁也不愿意再花心思去创新，整个营商环境只会越来越差。\n在越南，这类现象也并不少见，街头常常能看到名字近乎照抄的店铺。据我了解，有关部门近年来也在加大打击假冒商品的力度。我认为，除了法律层面的严惩以外，企业更应增强知识产权意识，消费者也要擦亮眼睛，对山寨货说“不”。说到底，品牌要靠自己打造，傍来的名气长久不了。只有大家共同努力，才能把知识产权保护真正落到实处。",
  "py": "Bàng míngpái, bàng bu chū zhēn pǐnpái\n“Jīnrì Yóutiáo” kùsì «Jīnrì Tóutiáo», “Āwài Bābā” mófǎng Ālǐ Bābā…… jìnnián lái, “bàng míngpái” “cèng rèdù” de xiànxiàng lǚjiàn-bùxiān. Yǒurén shuō, zhè búguò shì xiǎo shāngjiā dǒu gè jīling, wúshāng-dàyǎ. Zài wǒ kànlái, bàng míngpái shuō dào dǐ shì yì zhǒng qīnquán xíngwéi, lǐyīng shòudào zhìzhǐ.\nZhà tīng qǐlai, tì xiǎo shāngjiā shuōhuà de rén sìhū yě yǒu jǐ fēn dàolǐ: tāmen zījīn yǒuxiàn, xiǎng jiè míngpái de míngqì xīyǐn gùkè, zhè zhǒng xīnqíng kěyǐ lǐjiě. Rán'ér, xīnqíng kěyǐ lǐjiě, bìng bù děngyú zuòfǎ kěyǐ jiēshòu. Hékuàng, zhēnzhèng yǒu chuàngyì de xiǎo shāngjiā, wánquán kěyǐ kào zìjǐ de tèsè yíngdé gùkè, hébì qù bàng biérén?\nShǒuxiān, bàng míngpái míngbǎizhe shì zài dā biérén de biànchē. Yí ge zhīmíng pǐnpái wǎngwǎng yào jīngguò duō nián dǎzào, tóurù dàliàng de zījīn hé jīnglì, xiǎo shāngjiā zhǐ gǎi yì liǎng ge zì, jiù xiǎng fēn yì bēi gēng, zhè duì pǐnpái chíyǒurén xiǎnrán bù gōngpíng. Qícì, jiù xiāofèizhě éryán, bàng míngpái dàilái de shì shíshí-zàizài de sǔnshī. Hěn duō lǎorén hé háizi fēn bu qīng zhēnjiǎ, hěn róngyì bǎ shānzhàihuò hé zhèngpǐn hùnxiáo, huā le qián què mǎi bu dào yīngyǒu de zhìliàng. Zàishuō, rúguǒ chāoxí búyòng fùchū rènhé dàijià, rèn shéi yě bú yuànyì zài huā xīnsi qù chuàngxīn, zhěnggè yíngshāng huánjìng zhǐ huì yuèláiyuè chà.\nZài Yuènán, zhè lèi xiànxiàng yě bìng bù shǎojiàn, jiētóu chángcháng néng kàndào míngzi jìnhū zhàochāo de diànpù. Jù wǒ liǎojiě, yǒuguān bùmén jìnnián lái yě zài jiādà dǎjī jiǎmào shāngpǐn de lìdù. Wǒ rènwéi, chúle fǎlǜ céngmiàn de yánchéng yǐwài, qǐyè gèng yīng zēngqiáng zhīshi chǎnquán yìshí, xiāofèizhě yě yào cāliàng yǎnjing, duì shānzhàihuò shuō “bù”. Shuō dào dǐ, pǐnpái yào kào zìjǐ dǎzào, bàng lái de míngqì chángjiǔ bù liǎo. Zhǐyǒu dàjiā gòngtóng nǔlì, cáinéng bǎ zhīshi chǎnquán bǎohù zhēnzhèng luòdào shíchù.",
  "vn": "Bám danh thương hiệu lớn thì không làm nên thương hiệu thật\n“今日油条” giống hệt 《今日头条》, “阿外巴巴” nhái Alibaba… Mấy năm gần đây, chuyện “bám danh thương hiệu lớn”, “ké độ hot” chẳng còn hiếm. Có người bảo đó chỉ là tiểu thương khéo “làm trò lanh”, chẳng hại gì. Theo tôi, nói cho cùng, bám danh thương hiệu là một hành vi xâm phạm quyền, lẽ ra phải bị ngăn chặn.\nMới nghe qua thì những người bênh tiểu thương cũng có vài phần lý lẽ: họ ít vốn, muốn mượn tiếng thương hiệu lớn để hút khách, tâm lý ấy có thể hiểu được. Thế nhưng hiểu được tâm lý không có nghĩa là chấp nhận được cách làm. Huống hồ, tiểu thương thật sự có ý tưởng hoàn toàn có thể dựa vào nét riêng của mình để thu hút khách, cần gì phải bám người khác?\nTrước hết, bám danh thương hiệu rõ ràng là đi nhờ xe của người khác. Một thương hiệu nổi tiếng thường phải gây dựng nhiều năm, bỏ ra rất nhiều tiền bạc và công sức; tiểu thương chỉ sửa một hai chữ đã muốn chia phần, như vậy rõ là bất công với chủ thương hiệu. Thứ hai, với người tiêu dùng, bám danh thương hiệu gây thiệt hại thật sự. Nhiều người già và trẻ nhỏ không phân biệt được thật giả, rất dễ nhầm hàng nhái với hàng chính hãng, mất tiền mà không mua được chất lượng xứng đáng. Hơn nữa, nếu sao chép mà chẳng phải trả giá gì, thì ai còn muốn bỏ tâm sức ra sáng tạo nữa, môi trường kinh doanh chỉ ngày càng tệ đi.\nỞ Việt Nam, hiện tượng này cũng không hiếm, ngoài phố thường thấy những cửa hàng có tên gần như chép nguyên. Theo tôi được biết, mấy năm gần đây các cơ quan chức năng cũng đang tăng cường đấu tranh với hàng giả. Tôi cho rằng, ngoài việc pháp luật nghiêm trị, doanh nghiệp càng phải nâng cao ý thức sở hữu trí tuệ, người tiêu dùng cũng phải tỉnh táo, nói “không” với hàng nhái. Nói cho cùng, thương hiệu phải tự mình gây dựng, tiếng tăm đi bám thì không lâu bền được. Chỉ khi mọi người cùng chung sức, việc bảo vệ sở hữu trí tuệ mới thật sự đi vào thực tế."
 }
};

var speakingData = {
 "intro": "Phần nói gồm <b>3 câu 课前思考</b> (suy nghĩ trước bài, tr. 325) và hai đề thảo luận của mục 学以致用 đơn vị 8 khớp với chủ đề bài khoá (nhãn hiệu, hàng nhái): <b>众说纷纭 · 话题一 敬汉卿商标维权事件</b> (tr. 363–364, ba câu) và <b>众说纷纭 · 话题二 山寨产品</b> (tr. 364, ba câu). (对簿公堂 và 针锋相对 về bằng sáng chế dành cho 顶石 Bài 23; 明察暗访, 模拟法庭 dành cho Bài 24.) Bấm loa nghe câu hỏi, đọc gợi ý, rồi <b>tự ghi âm câu trả lời của mình trước</b>, nói 1–2 phút — đừng đọc theo câu mẫu. Cố gắng dùng: 酷似 · 直呼 · 任……也 · 揣着明白装糊涂 · 令……不解 · 乍听起来 · 明摆着 · 就……而言 · 近乎 · 说到底 · 落到实处 · 微乎其微 · 措手不及 · 井水不犯河水 · 搭便车.",
 "questions": [
  {
   "q_zh": "你周围的人有没有买到过假货的经历？",
   "q_vn": "Những người xung quanh em đã từng mua phải hàng giả chưa?",
   "hint": "谁？买了什么？怎么发现是假的？后来怎么处理的？　用：高仿、山寨、混淆、万万没想到",
   "sample": "有。去年我表姐在网上买了一瓶“进口”香水，价格比专柜便宜一半。收到以后，包装跟正品几乎一模一样，她万万没想到，用了两天皮肤就过敏了。后来一查，原来是高仿货。她找卖家退款，卖家却揣着明白装糊涂，说自己也不知道。从那以后，她买东西只去官方旗舰店。",
   "sample_vn": "Có. Năm ngoái chị họ tôi mua trên mạng một lọ nước hoa “nhập khẩu”, giá rẻ hơn ở quầy chính hãng một nửa. Nhận hàng thì bao bì gần như y hệt hàng thật, chị ấy không ngờ dùng hai hôm đã bị dị ứng da. Tra ra mới biết là hàng nhái loại một. Chị đòi người bán hoàn tiền, người bán lại giả ngây giả ngô, bảo mình cũng không biết. Từ đó, chị chỉ mua ở cửa hàng chính hãng.",
   "note": "Kể một trường hợp cụ thể theo trình tự: mua → phát hiện → xử lý → bài học. Lồng 万万没想到, 揣着明白装糊涂."
  },
  {
   "q_zh": "有的人会知假买假，你认为是出于什么心理呢？",
   "q_vn": "Có người biết là hàng giả mà vẫn mua, theo em là xuất phát từ tâm lý gì?",
   "hint": "便宜 / 面子 / 从众 / 觉得无所谓……　用：说到底、就……而言、近乎、虚荣",
   "sample": "我觉得主要有两种心理。一种是贪便宜：正品太贵，高仿的看起来近乎一样，价格却只有十分之一。另一种是爱面子：有的人买不起名牌，又想让别人觉得自己有品位。就我而言，我不太赞成知假买假，说到底，这等于在支持侵权，也让真正用心做品牌的企业吃亏。",
   "sample_vn": "Tôi nghĩ chủ yếu có hai kiểu tâm lý. Một là ham rẻ: hàng thật quá đắt, hàng nhái cao cấp nhìn gần như y hệt mà giá chỉ bằng một phần mười. Hai là sĩ diện: có người không mua nổi hàng hiệu nhưng lại muốn người khác thấy mình sành điệu. Riêng tôi thì không tán thành biết giả vẫn mua; nói cho cùng, làm vậy chẳng khác gì ủng hộ hành vi xâm phạm, khiến những doanh nghiệp thật lòng gây dựng thương hiệu bị thiệt.",
   "note": "Phân loại tâm lý (一种是……，另一种是……) rồi nêu ý kiến riêng bằng 就我而言 + 说到底."
  },
  {
   "q_zh": "在你们国家有哪些打击盗版侵权的法律？",
   "q_vn": "Ở nước em có những luật nào để chống vi phạm bản quyền, xâm phạm quyền?",
   "hint": "Nói chung, không cần số điều luật: 知识产权法、保护消费者权益的法律、刑事责任……　用：据我所知、力度、追究",
   "sample": "据我所知，越南有专门的《知识产权法》，对商标、专利、著作权等都有保护规定；情节严重的侵权行为，还有可能被追究刑事责任。另外，保护消费者权益的法律也对卖假货的商家有约束。近年来，越南打击网上盗版和假冒商品的力度越来越大，不过要真正落到实处，还需要每个人增强意识。",
   "sample_vn": "Theo tôi được biết, Việt Nam có Luật Sở hữu trí tuệ riêng, có quy định bảo hộ nhãn hiệu, sáng chế, quyền tác giả…; hành vi xâm phạm nghiêm trọng còn có thể bị truy cứu trách nhiệm hình sự. Ngoài ra, luật bảo vệ quyền lợi người tiêu dùng cũng ràng buộc những người bán hàng giả. Mấy năm gần đây, Việt Nam ngày càng mạnh tay với nạn vi phạm bản quyền trên mạng và hàng giả, nhưng muốn thật sự hiệu quả thì mỗi người còn phải nâng cao ý thức.",
   "note": "Nói về luật Việt Nam ở mức khái quát, dùng 据我所知; không cần (và không nên) nêu số điều luật nếu không chắc chắn."
  },
  {
   "q_zh": "众说纷纭 · 话题一 敬汉卿商标维权事件：“大家好，我是敬汉卿。前天我被告知我不能用我的名字了。”2019年8月2号，B站知名up主敬汉卿发布了一条动态，他发现自己的名字被抢注成商标，由此引发网友关注。此后，事件愈演愈烈，知桥公司请求他删帖并发布和解声明，但是令知桥公司意想不到的是国资委、共青团中央也为敬汉卿商标被抢注事件发声。B站官方发布声明，愿为敬汉卿提供法律援助，并将在不久后上线“up主权益保护计划”，为所有的up主提供专业、立体的法律支持。至此，以B站为中心战场，支持敬汉卿维权的声音迅速席卷其他网络平台。（参考视频：《敬汉卿维权纪录片》；《我被告知自己用了22年的名字不能再用，必须改名，我是如何维权的》）（1）谈谈你对敬汉卿商标维权事件的认识。",
   "q_vn": "Mỗi người một ý · Chủ đề 1: Vụ Kính Hán Khanh đòi quyền nhãn hiệu. “Chào mọi người, tôi là Kính Hán Khanh. Hôm kia tôi được thông báo là tôi không được dùng tên của mình nữa.” Ngày 2/8/2019, up chủ nổi tiếng trên Bilibili (trạm B) Kính Hán Khanh đăng một trạng thái: anh phát hiện tên mình bị người khác đăng ký chặn trước thành nhãn hiệu, từ đó khiến cư dân mạng chú ý. Sau đó sự việc ngày càng căng; công ty Tri Kiều yêu cầu anh xoá bài và đăng tuyên bố hoà giải, nhưng điều công ty này không ngờ tới là Uỷ ban quản lý tài sản nhà nước và Trung ương Đoàn Thanh niên cũng lên tiếng về vụ việc. Bilibili ra tuyên bố chính thức, sẵn sàng hỗ trợ pháp lý cho anh, và sắp ra mắt “Kế hoạch bảo vệ quyền lợi up chủ”, hỗ trợ pháp lý chuyên nghiệp, toàn diện cho mọi up chủ. Đến đây, lấy Bilibili làm “chiến trường” trung tâm, làn sóng ủng hộ anh đòi quyền lợi nhanh chóng lan khắp các nền tảng mạng khác. (1) Hãy nói nhận thức của em về sự việc này.",
   "hint": "Sự việc là gì? Vì sao gây chú ý? Em rút ra điều gì?　用：恶意抢注、令……不解、明摆着、措手不及、说到底",
   "sample": "我觉得这件事很有代表性。一个人用了二十多年的名字，突然被别人抢注成商标，还被要求改名，这明摆着不合理，难怪他会被打了个措手不及，也令很多网友不解。好在平台和社会各界都站了出来，支持他维权。说到底，这件事提醒我们：不只是企业，个人，尤其是有一定知名度的人，也要有商标意识；同时，对恶意抢注的行为，法律理应果断说“不”。",
   "sample_vn": "Tôi thấy sự việc này rất điển hình. Một người dùng cái tên của mình hơn hai mươi năm, bỗng dưng bị người khác đăng ký chặn thành nhãn hiệu, còn bị yêu cầu đổi tên — rõ ràng là vô lý, chẳng trách anh ấy trở tay không kịp, cũng khiến nhiều cư dân mạng khó hiểu. May mà nền tảng và các bên trong xã hội đều lên tiếng ủng hộ anh đòi quyền lợi. Nói cho cùng, việc này nhắc chúng ta: không chỉ doanh nghiệp, mà cá nhân, nhất là người có chút tiếng tăm, cũng cần có ý thức về nhãn hiệu; đồng thời, với hành vi ác ý đăng ký chặn trước, pháp luật lẽ ra phải kiên quyết nói “không”.",
   "note": "Tóm tắt sự việc 1–2 câu, nêu nhận xét (明摆着不合理), rồi rút ra bài học bằng 说到底. Tránh bình luận chính trị về các cơ quan nêu trong tư liệu."
  },
  {
   "q_zh": "话题一（2）：维权是一件既耗时又耗财的事情，当你遭遇这种事情，你会选择隐忍沉默还是选择站出来？理由是什么？",
   "q_vn": "Chủ đề 1 (2): Đòi quyền lợi là việc vừa tốn thời gian vừa tốn tiền. Nếu gặp chuyện như vậy, em sẽ chọn nhẫn nhịn im lặng hay đứng ra lên tiếng? Vì sao?",
   "hint": "Chọn một phía, nêu 2 lý do; có thể nhượng bộ trước.　用：乍听起来、任……也、何苦、忍气吞声、就……而言",
   "sample": "我会选择站出来。乍听起来，隐忍沉默可以省时省钱，可如果人人都忍气吞声，侵权者只会越来越明目张胆。就我而言，自己的合法权益受到侵害，就应该拿起法律的武器保护自己。当然，维权也要讲方法：先保留好证据，再找平台、找律师。任对方再有钱有势，只要证据充分，我也不怕。",
   "sample_vn": "Tôi sẽ chọn đứng ra. Mới nghe thì im lặng nhẫn nhịn đỡ tốn thời gian tiền bạc, nhưng nếu ai cũng nuốt giận làm thinh thì kẻ xâm phạm sẽ ngày càng trắng trợn. Riêng tôi, khi quyền lợi hợp pháp của mình bị xâm hại thì phải cầm vũ khí pháp luật để tự bảo vệ. Tất nhiên đòi quyền cũng phải có cách: trước hết giữ kỹ chứng cứ, sau đó tìm nền tảng, tìm luật sư. Dù bên kia có tiền có thế đến đâu, chỉ cần chứng cứ đầy đủ, tôi cũng không sợ.",
   "note": "Ôn 忍气吞声 (顶石 Bài 13). Cấu trúc 乍听起来……可…… giúp nhượng bộ trước khi nêu lập trường."
  },
  {
   "q_zh": "话题一（3）话题讨论：以下有若干场景，请你从中选择一个，谈谈如果遇到这种情况，我们该如何维权？场景一：在消费者办理消费卡后，发生经营场所突然关闭或经营主体变更等情形，导致消费者的预付卡无法继续使用，也找不到商家退卡。场景二：网购后，发现商品与商家描述不符。场景三：游戏账号或者微信号被盗用。",
   "q_vn": "Chủ đề 1 (3) Thảo luận: Dưới đây có vài tình huống, em hãy chọn một và nói xem nếu gặp phải thì chúng ta nên đòi quyền lợi thế nào. Tình huống 1: Sau khi người tiêu dùng làm thẻ trả trước, cửa hàng bỗng đóng cửa hoặc đổi chủ, khiến thẻ không dùng được nữa mà cũng không tìm được ai để trả thẻ. Tình huống 2: Mua hàng online xong thấy hàng không giống mô tả của người bán. Tình huống 3: Tài khoản game hoặc WeChat bị người khác chiếm dùng.",
   "hint": "Chọn một cảnh, nói theo các bước: 保留证据 → 联系商家 / 平台 → 投诉 → 起诉.　用：首先……其次……最后、理应、追究",
   "sample": "我选场景二。如果网购后发现商品与描述不符，首先，要马上拍照、录视频，把聊天记录、订单都保存好，这些都是证据。其次，联系商家要求退货或者赔偿；商家理应按照承诺处理。如果商家不理，就向购物平台投诉，平台一般都有专门的纠纷处理机制。最后，如果损失比较大，还可以向消费者协会求助，甚至向法院起诉，追究商家的责任。",
   "sample_vn": "Tôi chọn tình huống 2. Nếu mua online mà thấy hàng không đúng mô tả, trước tiên phải chụp ảnh, quay video ngay, lưu lại tin nhắn, đơn hàng — đó đều là chứng cứ. Tiếp theo, liên hệ người bán đòi trả hàng hoặc bồi thường; người bán lẽ ra phải xử lý theo cam kết. Nếu người bán phớt lờ thì khiếu nại lên sàn mua sắm, các sàn thường có cơ chế xử lý tranh chấp riêng. Cuối cùng, nếu thiệt hại khá lớn thì còn có thể nhờ hội bảo vệ người tiêu dùng, thậm chí kiện ra toà, truy cứu trách nhiệm người bán.",
   "note": "Trình bày theo trình tự 首先 → 其次 → 最后; phân biệt 投诉 (khiếu nại) và 起诉 (kiện ra toà)."
  },
  {
   "q_zh": "众说纷纭 · 话题二 山寨产品：某网站是这样解读“山寨产品”的：“山寨产品”源自市场培育期的发展中国家，由一些有智慧头脑型的民间人士，为满足那些受消费能力限制的群体对某种欣赏的产品（包括文化产品）的消费欲望；或者因为市场存在着的一种固有的产品因为长久没有创新和换代，而通过“复制、模仿、学习、借鉴和创新改良”的方法，推向市场的一种“快速、满足平民、适销对路、具有多功能性低价位”的品牌产品。（书中配图：“康师傅”方便面和仿冒的“康帅傅”，adidas 和仿冒的“abidas”）（1）你同意上述对“山寨产品”的解释吗？",
   "q_vn": "Mỗi người một ý · Chủ đề 2: Hàng nhái. Một trang web lý giải “hàng nhái” (山寨产品) như sau: “Hàng nhái” bắt nguồn từ các nước đang phát triển trong giai đoạn thị trường mới hình thành; do một số người dân có đầu óc nhạy bén làm ra để thoả mãn mong muốn tiêu dùng của những nhóm người bị hạn chế về sức mua đối với một sản phẩm họ yêu thích (kể cả sản phẩm văn hoá); hoặc vì một sản phẩm vốn có trên thị trường lâu ngày không đổi mới, nâng cấp, nên người ta dùng cách “sao chép, mô phỏng, học hỏi, tham khảo và cải tiến sáng tạo” để tung ra thị trường một loại sản phẩm có thương hiệu “nhanh, hợp với bình dân, đúng nhu cầu bán chạy, nhiều chức năng, giá thấp”. (Ảnh trong sách: mì “康师傅” và hàng nhái “康帅傅”, adidas và hàng nhái “abidas”.) (1) Em có đồng ý với cách lý giải trên về “hàng nhái” không?",
   "hint": "Đồng ý một phần / không đồng ý; chỉ ra chỗ “tô hồng” của định nghĩa.　用：乍听起来、明摆着、说到底、近乎、侵权",
   "sample": "我只同意一部分。乍听起来，这个解释很有道理：山寨产品确实满足了一部分消费者的需要，有的还有一些小改良。可是它把“复制、模仿”和“创新”放在一起说，近乎在给山寨产品说好话。像书里的“康帅傅”“abidas”，明摆着是在模仿名牌的商标，让消费者混淆，这已经不是借鉴，而是侵权了。说到底，真正的创新不需要傍别人的名字。",
   "sample_vn": "Tôi chỉ đồng ý một phần. Mới nghe thì cách giải thích này rất có lý: hàng nhái quả thật đáp ứng nhu cầu của một bộ phận người tiêu dùng, có loại còn cải tiến chút ít. Nhưng nó đặt “sao chép, mô phỏng” chung với “sáng tạo”, gần như là đang nói đỡ cho hàng nhái. Như “康帅傅”, “abidas” trong sách, rõ ràng là nhái nhãn hiệu của hàng hiệu để người tiêu dùng nhầm lẫn — đó không còn là tham khảo nữa mà là xâm phạm quyền rồi. Nói cho cùng, sáng tạo thật sự không cần bám tên người khác.",
   "note": "Nhượng bộ trước (乍听起来……很有道理) rồi phản bác (可是……) — đúng kỹ năng viết của bài. Phân biệt 借鉴 (tham khảo hợp pháp) với 侵权 (xâm phạm)."
  },
  {
   "q_zh": "话题二（2）：消费者为什么会买山寨产品，山寨产品为什么会有市场？",
   "q_vn": "Chủ đề 2 (2): Vì sao người tiêu dùng mua hàng nhái, vì sao hàng nhái lại có thị trường?",
   "hint": "Từ phía người mua (rẻ, sĩ diện, không phân biệt được) và phía thị trường (lợi nhuận cao, phạt nhẹ, hàng thật quá đắt).　用：一来……二来……、就……而言、力度、微乎其微",
   "sample": "我觉得原因有好几个。就消费者而言，一来山寨产品便宜，价格往往只有正品的几分之一；二来有的人想要名牌的样子，又不愿意花大钱；还有一些老人和孩子根本分不清真假。就市场而言，做山寨的成本低、利润高，而且在一些地方，打击的力度还不够，造假者被抓住的概率微乎其微。只要有人买，就会有人做。",
   "sample_vn": "Tôi nghĩ có nhiều nguyên nhân. Về phía người tiêu dùng, một là hàng nhái rẻ, giá thường chỉ bằng một phần mấy hàng thật; hai là có người muốn có vẻ ngoài hàng hiệu mà lại không muốn bỏ nhiều tiền; còn có người già, trẻ nhỏ hoàn toàn không phân biệt được thật giả. Về phía thị trường, làm hàng nhái chi phí thấp, lợi nhuận cao, mà ở một số nơi việc trấn áp còn chưa đủ mạnh, xác suất kẻ làm giả bị bắt rất nhỏ. Hễ còn người mua thì sẽ còn người làm.",
   "note": "Chia hai góc độ bằng 就……而言 (điểm 8); ôn 一来……二来…… (bài khoá) và 微乎其微."
  },
  {
   "q_zh": "话题二（3）：请结合日常实际，谈谈“消费者购买山寨产品的行为是一种面子文化心理还是一种佛系心理”。",
   "q_vn": "Chủ đề 2 (3): Kết hợp thực tế hằng ngày, hãy bàn xem hành vi mua hàng nhái của người tiêu dùng là tâm lý “sĩ diện” hay tâm lý “Phật hệ” (sao cũng được, không câu nệ).",
   "hint": "面子文化 = sĩ diện, muốn người khác thấy mình sang; 佛系 = “Phật hệ”, sao cũng được, dùng được là ổn. Chọn một bên hoặc nói “cả hai, tuỳ món đồ”.　用：明摆着、令人不解、说到底、乍听起来",
   "sample": "我认为两种心理都有，要看买的是什么。买山寨名牌包、名牌鞋的人，多半是出于面子心理：明摆着买不起正品，却希望别人以为自己用的是名牌。而买山寨充电线、山寨手机壳的人，往往是佛系心理：能用就行，牌子无所谓。令人不解的是，有的人宁愿背一个一看就是假的名牌包，也不愿意用一个质量好的普通牌子。说到底，真正的面子不是靠名牌撑起来的。",
   "sample_vn": "Tôi cho rằng cả hai tâm lý đều có, tuỳ mua món gì. Người mua túi, giày hàng hiệu nhái phần lớn là vì sĩ diện: rõ ràng không mua nổi hàng thật nhưng lại mong người khác tưởng mình dùng hàng hiệu. Còn người mua dây sạc nhái, ốp điện thoại nhái thường là tâm lý “Phật hệ”: dùng được là được, nhãn hiệu gì cũng xong. Điều khó hiểu là có người thà đeo một chiếc túi hiệu nhìn là biết giả, chứ không chịu dùng một thương hiệu bình thường mà chất lượng tốt. Nói cho cùng, sĩ diện thật sự không phải dựa vào hàng hiệu mà có.",
   "note": "Đề “là A hay B” thì có thể trả lời “cả hai, tuỳ trường hợp” nhưng phải phân loại rõ ràng. Ôn 宁愿……也不…… (顶石 Bài 13)."
  }
 ]
};

var listenExamData = {
 "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Ở đây cũng vậy: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu. Sách không có file nghe — máy sẽ đọc.",
 "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 22 (nhãn hiệu, hàng nhái, xâm phạm quyền, kiện tụng)",
 "items": [
  {
   "n": 1,
   "lines": [
    {
     "sp": "女",
     "zh": "你这双鞋是正品吗？看着跟专柜卖的一模一样。"
    },
    {
     "sp": "男",
     "zh": "哪儿啊，高仿的，才两百块。不过穿了一个月就开胶了，真是便宜没好货。"
    }
   ],
   "q": "关于男的的鞋，可以知道什么？",
   "qvn": "Về đôi giày của người đàn ông, có thể biết điều gì?",
   "opts": [
    "是在专柜买的正品",
    "是高仿的，质量不好",
    "是朋友送的礼物",
    "价格非常贵"
   ],
   "ans": 1,
   "why": "高仿的 + 穿了一个月就开胶了 → hàng nhái, chất lượng kém.",
   "words": [
    "高仿"
   ]
  },
  {
   "n": 2,
   "lines": [
    {
     "sp": "男",
     "zh": "听说楼下那家奶茶店被人告了？"
    },
    {
     "sp": "女",
     "zh": "是啊，店名和一个连锁品牌只差一个字，人家告它侵权。它要是早点儿改名，也不至于闹到对簿公堂的地步。"
    }
   ],
   "q": "奶茶店为什么被告？",
   "qvn": "Vì sao tiệm trà sữa bị kiện?",
   "opts": [
    "奶茶有质量问题",
    "店名跟一个连锁品牌太像了",
    "没有按时交房租",
    "抄袭了别人的配方"
   ],
   "ans": 1,
   "why": "店名和一个连锁品牌只差一个字 → tên quá giống thương hiệu chuỗi.",
   "words": [
    "连锁",
    "侵权",
    "对簿"
   ]
  },
  {
   "n": 3,
   "lines": [
    {
     "sp": "女",
     "zh": "你怎么又跑到隔壁宿舍去了？"
    },
    {
     "sp": "男",
     "zh": "我们宿舍的网坏了，我去蹭会儿网，把作业交了就回来。"
    }
   ],
   "q": "男的去隔壁宿舍做什么？",
   "qvn": "Người đàn ông sang phòng bên cạnh làm gì?",
   "opts": [
    "借书",
    "上网交作业",
    "吃饭",
    "看电影"
   ],
   "ans": 1,
   "why": "蹭会儿网 + 把作业交了 → dùng ké mạng để nộp bài.",
   "words": [
    "蹭"
   ]
  },
  {
   "n": 4,
   "lines": [
    {
     "sp": "男",
     "zh": "你们公司那个官司打赢了吗？"
    },
    {
     "sp": "女",
     "zh": "一审输了。法院认为我们的证据不足，判定对方不构成侵权。不过我们不服，正在准备上诉。"
    }
   ],
   "q": "关于这个官司，下列哪项正确？",
   "qvn": "Về vụ kiện này, câu nào đúng?",
   "opts": [
    "女的公司胜诉了",
    "女的公司准备上诉",
    "对方构成了侵权",
    "双方已经和解了"
   ],
   "ans": 1,
   "why": "一审输了……不服，正在准备上诉 → đang chuẩn bị kháng cáo.",
   "words": [
    "判定",
    "败诉"
   ]
  },
  {
   "n": 5,
   "lines": [
    {
     "sp": "女",
     "zh": "这件事明摆着是他的错，他为什么就是不承认呢？"
    },
    {
     "sp": "男",
     "zh": "他心里清楚得很，就是揣着明白装糊涂，怕承担责任罢了。"
    }
   ],
   "q": "男的认为“他”为什么不承认？",
   "qvn": "Người đàn ông cho rằng “anh ta” vì sao không thừa nhận?",
   "opts": [
    "他真的不知道",
    "他怕承担责任",
    "他忘了这件事",
    "他认为是别人的错"
   ],
   "ans": 1,
   "why": "揣着明白装糊涂，怕承担责任罢了 → sợ chịu trách nhiệm.",
   "words": [
    "明摆着",
    "揣着明白装糊涂"
   ]
  },
  {
   "n": 6,
   "lines": [
    {
     "sp": "男",
     "zh": "很多人以为，只要不是一模一样，模仿别人的商标就不算侵权。其实不然。如果一个商标容易让消费者混淆，即使只改了一个字，也有可能构成侵权。所以，企业在起名之前，最好先查一查，以免惹上官司。"
    }
   ],
   "q": "这段话主要想告诉我们什么？",
   "qvn": "Đoạn này chủ yếu muốn nói với chúng ta điều gì?",
   "opts": [
    "商标只要不一样就不算侵权",
    "起名前最好先查一查，以免侵权",
    "消费者很容易买到假货",
    "打官司要花很多钱"
   ],
   "ans": 1,
   "why": "Câu kết 所以……最好先查一查，以免惹上官司 là ý chính.",
   "words": [
    "混淆",
    "侵权"
   ]
  }
 ]
};

var situationData = {
 "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói, em nói khác mà đúng yêu cầu vẫn được.",
 "items": [
  {
   "scene": "Bạn thân rủ em cùng mua túi “hàng hiệu” giá rẻ ở một gian hàng online, bảo là “y như thật”.",
   "a": {
    "sp": "Bạn thân",
    "zh": "你看这个包，跟名牌的一模一样，才三百块，咱俩一人买一个吧！",
    "vn": "Cậu xem cái túi này, giống y hàng hiệu, có ba trăm tệ thôi, mỗi đứa mua một cái đi!"
   },
   "need": [
    "Dùng 明摆着",
    "Từ chối khéo và nêu một lý do"
   ],
   "sample": "三百块的名牌包？这明摆着是高仿货啊。我就不买了，一来质量没保证，二来买山寨货等于在支持侵权。咱们要是真喜欢，不如攒点钱买个国产的好牌子。",
   "samplePy": "Sānbǎi kuài de míngpái bāo? Zhè míngbǎizhe shì gāofǎng huò a. Wǒ jiù bù mǎi le, yìlái zhìliàng méi bǎozhèng, èrlái mǎi shānzhàihuò děngyú zài zhīchí qīnquán. Zánmen yàoshi zhēn xǐhuan, bùrú zǎn diǎn qián mǎi ge guóchǎn de hǎo páizi.",
   "sampleVn": "Túi hiệu mà ba trăm tệ? Rõ ràng là hàng nhái rồi còn gì. Tớ không mua đâu, một là chất lượng không đảm bảo, hai là mua hàng nhái chẳng khác gì ủng hộ xâm phạm quyền. Nếu thích thật thì mình để dành tiền mua một thương hiệu nội địa tốt còn hơn.",
   "tip": "Từ chối bạn thân nên nhẹ nhàng, đưa phương án khác (不如……) để bạn không mất hứng. Ôn 一则/一来……二来…… (顶石 Bài 2)."
  },
  {
   "scene": "Đồng nghiệp đề xuất đặt tên cho quán cà phê mới của nhóm gần giống một chuỗi cà phê nổi tiếng để “dễ nổi”.",
   "a": {
    "sp": "Đồng nghiệp",
    "zh": "咱们的新店就叫“星巴巴”吧，顾客一看就有熟悉感，肯定火！",
    "vn": "Quán mới của mình đặt tên là “星巴巴” đi, khách nhìn là thấy quen, chắc chắn đắt hàng!"
   },
   "need": [
    "Dùng 乍听起来",
    "Dùng 侵权 hoặc 蹭"
   ],
   "sample": "乍听起来，这个名字确实挺有脑洞的，可它跟星巴克太像了，很可能被告侵权。到时候不但要改名，还要赔钱，太不划算了。我们还是起一个属于自己的名字吧。",
   "samplePy": "Zhà tīng qǐlai, zhège míngzi quèshí tǐng yǒu nǎodòng de, kě tā gēn Xīngbākè tài xiàng le, hěn kěnéng bèi gào qīnquán. Dào shíhou búdàn yào gǎi míng, hái yào péi qián, tài bú huásuàn le. Wǒmen háishi qǐ yí ge shǔyú zìjǐ de míngzi ba.",
   "sampleVn": "Mới nghe thì cái tên này đúng là sáng tạo thật, nhưng nó giống Starbucks quá, rất có thể bị kiện xâm phạm. Đến lúc đó không chỉ phải đổi tên mà còn phải bồi thường, quá thiệt. Mình cứ đặt một cái tên của riêng mình đi.",
   "tip": "Ghi nhận ý tưởng trước (乍听起来……) rồi mới phản bác — cách góp ý lịch sự nơi công sở."
  },
  {
   "scene": "Bức tranh em vẽ bị một tài khoản mạng xã hội lấy đăng lại không ghi tên. Bạn khuyên em bỏ qua.",
   "a": {
    "sp": "Bạn",
    "zh": "算了吧，一张图而已，维权太麻烦了，何必呢？",
    "vn": "Thôi bỏ đi, có một bức tranh thôi mà, đòi quyền lợi phiền lắm, cần gì chứ?"
   },
   "need": [
    "Dùng 说到底",
    "Nói em định làm gì cụ thể"
   ],
   "sample": "说到底，这是我的作品，被人拿去用连名字都不署，我心里过不去。我也不想打官司，先保留截图，再联系对方，要求删除或者注明作者。要是对方不理，我就向平台投诉。",
   "samplePy": "Shuō dào dǐ, zhè shì wǒ de zuòpǐn, bèi rén náqù yòng lián míngzi dōu bù shǔ, wǒ xīnli guò bu qù. Wǒ yě bù xiǎng dǎ guānsi, xiān bǎoliú jiétú, zài liánxì duìfāng, yāoqiú shānchú huòzhě zhùmíng zuòzhě. Yàoshi duìfāng bù lǐ, wǒ jiù xiàng píngtái tóusù.",
   "sampleVn": "Nói cho cùng, đây là tác phẩm của tớ, bị người ta lấy dùng mà tên cũng không ghi, tớ thấy không thể cho qua. Tớ cũng chẳng định kiện tụng đâu, trước hết lưu ảnh chụp màn hình, rồi liên hệ bên kia yêu cầu xoá hoặc ghi rõ tác giả. Nếu họ phớt lờ thì tớ khiếu nại lên nền tảng.",
   "tip": "Đáp lại 何必 (ôn 顶石 Bài 8) bằng lý do + kế hoạch từng bước — có lý có tình."
  },
  {
   "scene": "Hai đồng nghiệp ở hai bộ phận cãi nhau vì một bên hay chen vào việc của bên kia. Em được nhờ khuyên giải.",
   "a": {
    "sp": "Đồng nghiệp A",
    "zh": "他们部门的事，凭什么总让我们来管？我们可不想再背锅了。",
    "vn": "Việc của bộ phận họ, sao cứ bắt bọn tôi lo? Bọn tôi không muốn gánh tội thay nữa đâu."
   },
   "need": [
    "Dùng 井水不犯河水",
    "Đưa ra một đề xuất"
   ],
   "sample": "我明白你的意思。我看不如把分工写清楚，各管各的事，大家井水不犯河水，有需要合作的地方再提前商量，这样谁也不用背锅。",
   "samplePy": "Wǒ míngbai nǐ de yìsi. Wǒ kàn bùrú bǎ fēngōng xiě qīngchu, gè guǎn gè de shì, dàjiā jǐngshuǐ bú fàn héshuǐ, yǒu xūyào hézuò de dìfang zài tíqián shāngliang, zhèyàng shéi yě búyòng bēiguō.",
   "sampleVn": "Tôi hiểu ý anh. Tôi nghĩ hay là ghi rõ phân công, ai lo việc nấy, nước sông không phạm nước giếng; chỗ nào cần phối hợp thì bàn trước, như vậy chẳng ai phải gánh tội thay.",
   "tip": "井水不犯河水 ở đây mang nghĩa tích cực: ranh giới rõ ràng, không can thiệp nhau."
  },
  {
   "scene": "Em mua online một chiếc áo, nhận hàng thấy màu và chất liệu khác hẳn mô tả. Em nhắn cho người bán.",
   "a": {
    "sp": "Người bán",
    "zh": "亲，图片仅供参考哦，颜色有点儿色差很正常的。",
    "vn": "Bạn ơi, hình ảnh chỉ mang tính tham khảo thôi, màu lệch chút xíu là bình thường mà."
   },
   "need": [
    "Dùng 与描述不符",
    "Dùng 理应"
   ],
   "sample": "不好意思，这不是一点儿色差的问题。衣服的颜色和面料都与描述不符，我这儿有照片为证。按照平台规定，商家理应给我退货退款，如果您不处理，我只好向平台投诉了。",
   "samplePy": "Bù hǎoyìsi, zhè bú shì yìdiǎnr sèchā de wèntí. Yīfu de yánsè hé miànliào dōu yǔ miáoshù bùfú, wǒ zhèr yǒu zhàopiàn wéi zhèng. Ànzhào píngtái guīdìng, shāngjiā lǐyīng gěi wǒ tuìhuò tuìkuǎn, rúguǒ nín bú chǔlǐ, wǒ zhǐhǎo xiàng píngtái tóusù le.",
   "sampleVn": "Xin lỗi, đây không phải chuyện lệch màu chút xíu. Màu sắc và chất liệu áo đều không đúng mô tả, tôi có ảnh làm chứng. Theo quy định của sàn, cửa hàng lẽ ra phải cho tôi trả hàng hoàn tiền; nếu anh/chị không xử lý, tôi đành khiếu nại lên sàn.",
   "tip": "Giữ giọng lịch sự (不好意思, 您) nhưng chắc chắn: nêu sự thật + chứng cứ + bước tiếp theo."
  }
 ]
};

var registerData = {
 "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Bài 22 là bài báo pháp luật nên trộn hai giọng: thuật ngữ pháp lý trang trọng (构成侵权, 法律层面的定性, 驰名商标, 恶意抢注, 严惩) và tiếng lóng mạng của cư dân mạng (抱大腿, 抖机灵, 脑洞大开, 蹭IP, 碰瓷营销). Viết văn bản, phát biểu ở toà thì dùng giọng thứ nhất; trò chuyện, bình luận mạng thì dùng giọng thứ hai.",
 "items": [
  {
   "scene": "Em viết tin cho chuyên mục pháp luật của báo trường.",
   "a": "该公司涉嫌侵犯他人注册商标专用权，已被对方依法起诉。",
   "b": "这家公司抄了人家的商标，被告了。",
   "better": "a",
   "why": "Tin pháp luật cần thuật ngữ chính xác: 涉嫌, 注册商标专用权, 依法起诉. Câu b là khẩu ngữ (抄, 人家, 被告了) và mơ hồ."
  },
  {
   "scene": "Em nhắn tin than với bạn thân về đôi giày nhái vừa mua.",
   "a": "此鞋系高仿产品，质量欠佳，本人深感后悔。",
   "b": "这鞋是高仿的，穿俩月就开胶了，坑死我了！",
   "better": "b",
   "why": "Nhắn tin bạn thân: 俩月, 开胶, 坑死我了 tự nhiên, sinh động. Câu a như biên bản, nghe rất buồn cười."
  },
  {
   "scene": "Luật sư phát biểu trước toà.",
   "a": "被告的行为已构成侵权，理应承担相应的法律责任。",
   "b": "他明摆着就是抄的，得赔钱！",
   "better": "a",
   "why": "Trước toà phải dùng ngôn ngữ pháp lý: 构成侵权, 理应, 承担法律责任. Câu b là lời nói bực bội ngoài đời."
  },
  {
   "scene": "Em bình luận dạo dưới một bài đăng về tiệm “今日油条”.",
   "a": "大头条碰上小油条，这名字起得也太有脑洞了吧！",
   "b": "该名称与知名品牌高度相似，具有一定的创意性。",
   "better": "a",
   "why": "Bình luận mạng: chơi chữ 大头条 / 小油条 + 脑洞 vui, hợp không khí. Câu b quá cứng, như nhận xét của cơ quan chức năng."
  },
  {
   "scene": "Em viết đoạn kết cho bài luận về bảo vệ sở hữu trí tuệ.",
   "a": "说到底，只有将知识产权保护落到实处，营商环境才会更有保障。",
   "b": "反正大家别再抄了，抄来抄去真没意思。",
   "better": "a",
   "why": "Bài luận cần kết luận khái quát, trang trọng: 说到底, 落到实处, 营商环境. Câu b đúng ý nhưng quá khẩu ngữ, thiếu sức nặng."
  },
  {
   "scene": "Em giải thích cho bà nghe “碰瓷营销” là gì.",
   "a": "奶奶，就是小店故意起个跟大牌差不多的名字，想沾人家的光。",
   "b": "此类行为属于借助知名品牌进行的碰瓷式营销。",
   "better": "a",
   "why": "Giải thích cho người lớn tuổi phải dễ hiểu, gần gũi: 故意起个……名字, 沾人家的光. Câu b dùng thuật ngữ, bà khó hiểu."
  }
 ]
};

var retellData = {
 "intro": "Kể lại nội dung bài khoá bằng lời của chính em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý từng bước, bấm ghi âm rồi kể liền một mạch khoảng 2–3 phút, như thể em là phóng viên mảng pháp luật đang kể lại vụ “大头条” kiện “小油条” trên một chương trình thời sự.",
 "outline": [
  {
   "step": "“今日油条”是一家什么样的店？它为什么会突然火起来？",
   "cue": "《今日头条》跨界卖油条？……出现在大众的视野中；网友调侃……亦庄亦谐；从商标到海报都酷似……；口号“关心你的，才是好油条”；扑面而来的熟悉感让人直呼……头条味儿",
   "words": [
    "跨界",
    "调侃",
    "亦庄亦谐",
    "火爆",
    "起因",
    "酷似",
    "资讯",
    "扑面而来",
    "直呼"
   ]
  },
  {
   "step": "为什么说这种事情发生的概率微乎其微？",
   "cue": "母公司字节跳动……第一梯队的互联网大厂；一来……声名在外，任谁也不会……明目张胆；二来……措手不及，万万没想到……碰瓷营销",
   "words": [
    "母公司",
    "梯队",
    "概率",
    "微乎其微",
    "声名在外",
    "任",
    "明目张胆",
    "措手不及",
    "万万",
    "碰瓷",
    "营销"
   ]
  },
  {
   "step": "面对质疑，今日油条的负责人是怎么回应的？",
   "cue": "抱大腿……发出质疑；揣着明白装糊涂，直言……不知道哪个字不能用；令他不解；天天刷……忠实用户；傍大牌只是觉得好玩而已；被告侵权……要是非要判定我输……",
   "words": [
    "抱大腿",
    "直言",
    "不解",
    "忠实",
    "傍",
    "告",
    "侵权",
    "判定"
   ]
  },
  {
   "step": "网友对这件事有哪些不同的看法？",
   "cue": "乍听起来……抖机灵……脑洞大开……佩服；然而蹭IP……说得过去……经受法律的审视……力度；看法不一：蹭个热度而已／明摆着是两种行业……混淆／可能败诉；爱操心的网友：转眼就被抄过去……制止……山寨；阿外巴巴；要不是……炒作造势",
   "words": [
    "脑洞",
    "佩服",
    "蹭",
    "说得过去",
    "经受",
    "力度",
    "明摆着",
    "混淆",
    "败诉",
    "操心",
    "转眼",
    "制止",
    "山寨",
    "要不是",
    "造势"
   ]
  },
  {
   "step": "律师是怎么分析“今日油条”是否侵权的？",
   "cue": "就此事而言……法律层面的定性；名字近乎高仿……很难不受到质疑；律师刘棒：没有在食品类或餐饮类注册……不构成侵权；驰名商标……影响力是“跨界”的；能否被判定为驰名商标……否则井水不犯河水",
   "words": [
    "定性",
    "近乎",
    "高仿",
    "驰名",
    "井水不犯河水"
   ]
  },
  {
   "step": "企业应该怎样保护商标？文章最后得出了什么结论？",
   "cue": "屡屡被打擦边球；知名品牌……多年打造……合法权益理应得到保护；恶意抢注、傍名牌搭便车……被法律“否决”；傍大牌一时爽，算后账泪两行……严惩；说到底……营商环境……落到实处",
   "words": [
    "打擦边球",
    "理应",
    "恶意",
    "抢注",
    "搭便车",
    "否决",
    "严惩",
    "营商",
    "说到底",
    "落到实处"
   ]
  }
 ]
};

var sgkData = [
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "选词填空（趁热打铁 一）",
  "vn": "Chọn từ điền vào chỗ trống. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải, cô giáo duyệt lại.",
  "tu": [
   "刷",
   "微乎其微",
   "蹭",
   "屡屡",
   "措手不及",
   "追究"
  ],
  "cau": [
   {
    "s": "有乘客到站了都没有要下车的意思，要继续＿＿网看电影。",
    "dap": [
     "蹭"
    ],
    "giai": "蹭网 = dùng ké wifi (词语搭配 của sách: ～网). Hành khách tới bến vẫn không xuống, muốn ngồi lại dùng ké mạng trên xe để xem phim."
   },
   {
    "s": "对于过去的事情，如果你能改过自新，我们就不再＿＿你的责任了。",
    "dap": [
     "追究"
    ],
    "giai": "追究 + 责任 là kết hợp cố định: truy cứu trách nhiệm (bài khoá: 追究模仿企业的责任)."
   },
   {
    "s": "前一阵子领导突然来检查，搞得我们＿＿。",
    "dap": [
     "措手不及"
    ],
    "giai": "Lãnh đạo bất ngờ tới kiểm tra → trở tay không kịp; 搞得 + kết quả: 搞得我们措手不及."
   },
   {
    "s": "这种病目前还没有特效药可以医治，要康复的概率可以说是＿＿。",
    "dap": [
     "微乎其微"
    ],
    "giai": "概率 / 希望 + 可以说是 + 微乎其微 — y như câu bài khoá (这种事情发生的概率可以说是微乎其微)."
   },
   {
    "s": "无聊的时候＿＿微博、看视频，很容易打发时间。",
    "dap": [
     "刷"
    ],
    "giai": "刷微博 / 刷手机 / 刷视频 — lướt mạng (bài khoá: 刷着《今日头条》)."
   },
   {
    "s": "尽管我＿＿劝告他，但是他还是不听劝，执意要按照自己的想法来做。",
    "dap": [
     "屡屡"
    ],
    "giai": "屡屡 = nhiều lần, hết lần này đến lần khác (phó từ, văn viết), đứng trước động từ 劝告; khớp với 尽管……还是…… (khuyên mãi mà vẫn không nghe)."
   }
  ]
 },
 {
  "kieu": "ab",
  "de": "单项选择（趁热打铁 二）",
  "vn": "Chọn đáp án đúng. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "cau": [
   {
    "s": "他这次的演唱会重金（　），登峰造极，让他的演艺生涯又达到巅峰。",
    "opts": [
     "创造",
     "打造",
     "制造",
     "构造"
    ],
    "ans": 1,
    "giai": "重金打造 = bỏ nhiều tiền ra dày công xây dựng, chăm chút (một chương trình, thương hiệu, sản phẩm…) — bài khoá: 知名品牌往往是经过多年打造而成的. 创造 = tạo ra cái mới chưa từng có (创造奇迹, 创造纪录), không đi với 重金; 制造 = chế tạo hàng hoá hoặc gây ra (制造麻烦); 构造 = cấu tạo (danh từ)."
   },
   {
    "s": "在赛场上，他优异的表现让人（　）得五体投地。",
    "opts": [
     "克服",
     "佩服",
     "说服",
     "征服"
    ],
    "ans": 1,
    "giai": "佩服得五体投地 = phục sát đất (cụm cố định); 让人佩服 — bài khoá: 着实让人佩服. 克服 = khắc phục khó khăn; 说服 = thuyết phục; 征服 = chinh phục (征服观众 cũng có, nhưng không đi với 得五体投地)."
   },
   {
    "s": "当我们的合法权益受到（　）时，我们应该拿起法律的武器保护自己。",
    "opts": [
     "侵权",
     "危害",
     "侵害",
     "伤害"
    ],
    "ans": 2,
    "giai": "合法权益受到侵害 là kết hợp chuẩn trong văn bản pháp luật. 侵权 là động – tân (侵犯权益), không làm tân ngữ của 受到 khi chủ ngữ đã là 权益 (lặp nghĩa); 危害 hay đi với sức khoẻ, an ninh, xã hội (危害健康); 伤害 thiên về thân thể, tình cảm (伤害自尊心)."
   },
   {
    "s": "这一起知识产权纠纷案，最终被秦淮区法院（　）为侵权。",
    "opts": [
     "判定",
     "判决",
     "决断",
     "鉴定"
    ],
    "ans": 0,
    "giai": "被 + 法院 + 判定为 + kết luận (bài khoá: 能否被判定为中国驰名商标). 判决 = toà tuyên án, mẫu 判决 + S + V, không đi với 为 + kết luận; 决断 = quyết đoán; 鉴定 = giám định của chuyên gia, không phải việc của toà. (Xem thêm cặp 判定 — 判决 ở mục Từ gần nghĩa.)"
   },
   {
    "s": "钱不是万能的，没有钱是（　）不能的。",
    "opts": [
     "万万",
     "万一",
     "一旦",
     "千万"
    ],
    "ans": 0,
    "giai": "Câu nói quen thuộc 钱不是万能的，但没有钱是万万不能的 — chơi chữ 万能 / 万万不能. 万万 dùng trong câu khẳng định – phủ định tường thuật (绝对不能). 千万 chỉ dùng trong lời dặn (千万不能告诉别人), không dùng để nhận định; 万一 = lỡ như; 一旦 = một khi."
   }
  ]
 },
 {
  "kieu": "gx",
  "de": "用所给的词语和句型回答问题（趁热打铁 三）",
  "vn": "Dùng từ ngữ và mẫu câu cho sẵn trả lời câu hỏi (dựa vào nội dung bài khoá). Sách không in đáp án — dưới đây là câu trả lời mẫu, em diễn đạt khác vẫn được nếu dùng đúng cấu trúc và đúng nội dung.",
  "cau": [
   {
    "s": "“今日油条”负责人因什么而困惑，他的理由是什么？",
    "tu": "令……不解",
    "dap": "大公司《今日头条》起诉卖油条的小公司今日油条，这件事令他十分不解。他的理由是：自己天天刷《今日头条》，是忠实用户，“傍大牌”只是觉得好玩而已，没想到会被告侵权。",
    "giai": "Ý đoạn 网友对于这种“抱大腿”行为也发出质疑……; khung 令 + người + 不解 (điểm 5)."
   },
   {
    "s": "在名字上，为什么“今日油条”容易遭受质疑？",
    "tu": "近乎……",
    "dap": "因为“今日油条”这个名字近乎“高仿”，跟《今日头条》只差一个字，而且商标标识跟字体也高度相似，所以很难不受到质疑。",
    "giai": "Ý đoạn 就此事而言……可名字近乎“高仿”……这很难不受到质疑; 近乎 + 高仿 (điểm 9)."
   },
   {
    "s": "为什么要对恶意抢注商标行为果断说“不”？",
    "tu": "把 / 将……落到实处",
    "dap": "因为知名品牌往往是经过多年打造而成的，品牌持有人的合法权益理应得到保护。只有对恶意抢注行为果断说“不”，正常的营商环境才会更有保障，也才能将知识产权的保护更好地落到实处。",
    "giai": "Kết hợp hai đoạn cuối bài khoá; khung 只有……才能将……落到实处 (điểm 11)."
   },
   {
    "s": "面对网友的质疑，今日油条相关负责人的表现是什么？",
    "tu": "揣着明白装糊涂",
    "dap": "面对网友的质疑，今日油条相关负责人揣着明白装糊涂，直言自己不知道哪个字不能用，还说“傍大牌”只是觉得好玩而已。",
    "giai": "Câu bài khoá: 对此今日油条相关负责人揣着明白装糊涂，直言自己不知道哪个字不能用 (điểm 4)."
   }
  ]
 },
 {
  "kieu": "kho",
  "dapSgk": false,
  "de": "用所给的词语填空（趁热打铁 四）",
  "vn": "Dùng các từ cho sẵn điền vào đoạn văn. Mỗi từ dùng một lần. Sách không in đáp án — dưới đây là đáp án tự giải.",
  "tu": [
   "碰瓷",
   "母公司",
   "微乎其微",
   "明目张胆",
   "梯队",
   "措手不及",
   "声名在外"
  ],
  "cau": [
   {
    "s": "“《今日头条》”的＿＿字节跳动作为中国第一＿＿的互联网大厂，这种事情发生的概率可以说是＿＿。一来《今日头条》早已＿＿，哪怕是模仿和盗版，任谁也不会这么＿＿；二来这样的跨行业模仿，《今日头条》也是被打了个＿＿，万万没想到一家餐饮连锁店居然“＿＿营销”到互联网企业的头上！",
    "dap": [
     "母公司",
     "梯队",
     "微乎其微",
     "声名在外",
     "明目张胆",
     "措手不及",
     "碰瓷"
    ],
    "giai": "① 字节跳动 là công ty mẹ của 《今日头条》 → 母公司. ② 第一梯队 = tốp đầu. ③ 概率 + 可以说是微乎其微. ④ 早已 + 声名在外 (nổi tiếng từ lâu). ⑤ 这么 + 明目张胆 (trắng trợn đến thế). ⑥ 被打了个措手不及. ⑦ “碰瓷营销” — tiếp thị kiểu ăn vạ. Đoạn văn chính là đoạn 3 của bài khoá (sách thêm 哪怕是 — xem ví dụ 1 của thành ngữ 明目张胆)."
   }
  ]
 }
];

