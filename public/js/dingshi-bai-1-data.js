// ══════════════════════════════════════════
// DATA — 顶石中文 Bài 1: 没有高考，你怎么拼得过富二代？ (Không có thi đại học, bạn làm sao đọ nổi “phú nhị đại”?)
// 第1单元 教育篇 · 课文1 · Nguồn: 顶石中文 (Capstone Chinese, tr. 3–13) + 学以致用 đơn vị 1 (tr. 37–44)
// Bài khoá 963 chữ · 41 từ mới (* = từ mở rộng) · 14 điểm ngữ pháp
// Ôn xoáy ốc: ví dụ và bài tập lồng từ + ngữ pháp HSK 5–6
// ══════════════════════════════════════════

var vocabData = [
  {
    "n": 1,
    "zh": "富二代",
    "py": "fù'èrdài",
    "pos": "Danh từ",
    "vn": "con nhà giàu đời thứ hai, “phú nhị đại”",
    "hv": "phú nhị đại",
    "em": "💰",
    "lesson": 1,
    "explain": [
      "Con cái của những gia đình rất giàu (父母拥有大量财富的子女) — chủ yếu chỉ thế hệ con của lớp doanh nhân làm giàu đầu tiên sau cải cách mở cửa (富一代). Báo chí Việt hay để nguyên “phú nhị đại”, hoặc nói “cậu ấm cô chiêu”, “con nhà đại gia”.",
      "Từ mới của thời đại, sắc thái trung tính hoặc hơi mỉa (gợi ý được hưởng sẵn của cải, không phải tự lực). Cùng họ: 富一代 (thế hệ làm giàu đầu tiên), 官二代 (con nhà quan). Chữ 拼 trong 拼得过 / 拼不过 = liều sức ganh đua → “đọ nổi / đọ không lại”."
    ],
    "usage": "Hay gặp: 拼不过富二代, 富二代和官二代, 他是个富二代. (từ mở rộng *)",
    "collo": [
      "拼不过富二代",
      "富二代和官二代",
      "典型的富二代",
      "富一代"
    ],
    "ex_zh": "没有高考你拼得过富二代吗？",
    "ex_py": "Méiyǒu gāokǎo nǐ pīn de guò fù'èrdài ma?",
    "ex_vn": "Không có thi đại học thì bạn đọ nổi với con nhà giàu sao?",
    "exList": [
      {
        "zh": "没有高考你拼得过富二代吗？",
        "py": "Méiyǒu gāokǎo nǐ pīn de guò fù'èrdài ma?",
        "vn": "Không có thi đại học thì bạn đọ nổi với con nhà giàu sao?"
      },
      {
        "zh": "他虽然是富二代，却从来不靠父母，大学一毕业就自己创业了。",
        "py": "Tā suīrán shì fù'èrdài, què cónglái bú kào fùmǔ, dàxué yí bìyè jiù zìjǐ chuàngyè le.",
        "vn": "Tuy là con nhà giàu, anh ấy chưa bao giờ dựa dẫm bố mẹ, vừa tốt nghiệp đại học đã tự khởi nghiệp."
      },
      {
        "zh": "有人说，富二代的起点虽然高，但未必每个人都守得住家业。",
        "py": "Yǒurén shuō, fù'èrdài de qǐdiǎn suīrán gāo, dàn wèibì měi ge rén dōu shǒu de zhù jiāyè.",
        "vn": "Có người nói con nhà giàu tuy xuất phát điểm cao, nhưng chưa chắc ai cũng giữ nổi cơ nghiệp."
      }
    ],
    "colloFull": [
      {
        "zh": "拼不过富二代",
        "py": "pīn bu guò fù'èrdài",
        "vn": "đọ không lại con nhà giàu"
      },
      {
        "zh": "富二代和官二代",
        "py": "fù'èrdài hé guān'èrdài",
        "vn": "con nhà giàu và con nhà quan"
      },
      {
        "zh": "典型的富二代",
        "py": "diǎnxíng de fù'èrdài",
        "vn": "một “phú nhị đại” điển hình"
      },
      {
        "zh": "富一代",
        "py": "fùyīdài",
        "vn": "thế hệ làm giàu đầu tiên"
      }
    ],
    "patterns": [
      {
        "s": "A 拼得过 / 拼不过 B",
        "m": "A đọ nổi / không đọ nổi với B"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Dù không phải con nhà giàu, chỉ cần chịu cố gắng thì bạn vẫn có thể thay đổi số phận mình.",
        "answer": "即使不是富二代，只要肯努力，你也能改变自己的命运。",
        "answerPy": "Jíshǐ bú shì fù'èrdài, zhǐyào kěn nǔlì, nǐ yě néng gǎibiàn zìjǐ de mìngyùn.",
        "note": "即使……也…… (HSK 5) nêu giả thiết nhượng bộ; 只要肯努力 = chỉ cần chịu cố gắng.",
        "pair": "即使……也……"
      },
      {
        "promptLang": "vi",
        "prompt": "Anh ta cứ tưởng mình là con nhà giàu thì muốn làm gì cũng được.",
        "answer": "他以为自己是富二代，就可以想干什么就干什么。",
        "answerPy": "Tā yǐwéi zìjǐ shì fù'èrdài, jiù kěyǐ xiǎng gàn shénme jiù gàn shénme.",
        "note": "以为 = tưởng (thường là tưởng sai); 想干什么就干什么 = muốn làm gì thì làm.",
        "pair": "以为"
      }
    ]
  },
  {
    "n": 2,
    "zh": "按说",
    "py": "ànshuō",
    "pos": "Phó từ",
    "vn": "lẽ ra, theo lẽ thường mà nói",
    "hv": "án thuyết",
    "em": "⚖️",
    "lesson": 1,
    "explain": [
      "Theo sự thật và lẽ thường mà nói (依照事实和情理来说): người nói nêu điều “đáng lẽ phải thế”, và vế sau thường quay ngoắt — thực tế lại không như vậy (可是 / 却 / 但是).",
      "Đồng nghĩa: 按理, 按理说 (khẩu ngữ: 照理说). Tiếng Việt: “lẽ ra”, “theo lý thì”, “đáng lẽ”. Đứng đầu câu hoặc sau chủ ngữ, hay đi với 应该 / 不会."
    ],
    "usage": "按说……，可是／却……；按说应该……；按说不会……",
    "collo": [
      "按说应该",
      "按说不会",
      "按理说",
      "按说也该"
    ],
    "ex_zh": "按说这样的说法未免过于绝对，却是非常现实的话题。",
    "ex_py": "Ànshuō zhèyàng de shuōfǎ wèimiǎn guòyú juéduì, què shì fēicháng xiànshí de huàtí.",
    "ex_vn": "Theo lẽ thường thì cách nói này hơi quá tuyệt đối, nhưng lại là một chủ đề rất thực tế.",
    "exList": [
      {
        "zh": "按说这样的说法未免过于绝对，却是非常现实的话题。",
        "py": "Ànshuō zhèyàng de shuōfǎ wèimiǎn guòyú juéduì, què shì fēicháng xiànshí de huàtí.",
        "vn": "Theo lẽ thường thì cách nói này hơi quá tuyệt đối, nhưng lại là một chủ đề rất thực tế."
      },
      {
        "zh": "他学了五年汉语，按说看懂这篇文章不成问题，可他还是查了很多生词。",
        "py": "Tā xué le wǔ nián Hànyǔ, ànshuō kàndǒng zhè piān wénzhāng bù chéng wèntí, kě tā háishi chá le hěn duō shēngcí.",
        "vn": "Anh ấy học tiếng Trung năm năm rồi, lẽ ra đọc hiểu bài này chẳng thành vấn đề, vậy mà vẫn phải tra rất nhiều từ mới."
      },
      {
        "zh": "这台电脑才买了半年，按说不会这么快就坏了。",
        "py": "Zhè tái diànnǎo cái mǎi le bàn nián, ànshuō bú huì zhème kuài jiù huài le.",
        "vn": "Cái máy tính này mới mua nửa năm, lẽ ra không hỏng nhanh thế được."
      }
    ],
    "colloFull": [
      {
        "zh": "按说应该",
        "py": "ànshuō yīnggāi",
        "vn": "lẽ ra phải"
      },
      {
        "zh": "按说不会",
        "py": "ànshuō bú huì",
        "vn": "lẽ ra không đến mức"
      },
      {
        "zh": "按理说",
        "py": "ànlǐ shuō",
        "vn": "theo lý mà nói"
      },
      {
        "zh": "按说也该",
        "py": "ànshuō yě gāi",
        "vn": "lẽ ra cũng nên"
      }
    ],
    "patterns": [
      {
        "s": "按说 + điều lẽ ra，可是／却 + thực tế ngược lại",
        "m": "Lẽ ra…, vậy mà…"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Lẽ ra giờ này anh ấy đã tan làm rồi, vậy mà gọi điện vẫn không ai nghe máy.",
        "answer": "按说这个时候他已经下班了，可是打电话还是没人接。",
        "answerPy": "Ànshuō zhège shíhou tā yǐjīng xiàbān le, kěshì dǎdiànhuà háishi méi rén jiē.",
        "note": "按说 nêu điều lẽ ra, 可是 lật lại thực tế.",
        "pair": "按说……可是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Theo lý thì kỳ thi lần này không khó, sao nhiều bạn trượt thế?",
        "answer": "按理说这次考试并不难，怎么这么多同学没考过？",
        "answerPy": "Ànlǐ shuō zhè cì kǎoshì bìng bù nán, zěnme zhème duō tóngxué méi kǎo guò?",
        "note": "按理说 = 按说; 并不 nhấn mạnh phủ định (HSK 5).",
        "pair": "按理说"
      }
    ]
  },
  {
    "n": 3,
    "zh": "未免",
    "py": "wèimiǎn",
    "pos": "Phó từ",
    "vn": "thật là (hơi quá), không thể không nói là",
    "hv": "vị miễn",
    "em": "🙄",
    "lesson": 1,
    "explain": [
      "“Không thể không nói là…” (不能不说是) — dùng để nhận xét một việc là KHÔNG THỎA ĐÁNG, hơi quá mức; giọng nhẹ nhàng, khéo hơn phê bình thẳng.",
      "Hay đi với 太 / 过于 / 有点儿 / 过分: 未免太……了, 未免过于……. Đừng nhầm với 难免 / 不免 (khó tránh khỏi — nói về kết quả tất yếu sẽ xảy ra)."
    ],
    "usage": "未免 + 太／过于／有点儿 + tính từ mang nghĩa tiêu cực: 未免太过分了, 未免过于绝对.",
    "collo": [
      "未免太过分",
      "未免过于绝对",
      "未免有点儿早",
      "未免太着急了"
    ],
    "ex_zh": "这样的说法未免过于绝对。",
    "ex_py": "Zhèyàng de shuōfǎ wèimiǎn guòyú juéduì.",
    "ex_vn": "Cách nói như vậy thì hơi quá tuyệt đối.",
    "exList": [
      {
        "zh": "这样的说法未免过于绝对。",
        "py": "Zhèyàng de shuōfǎ wèimiǎn guòyú juéduì.",
        "vn": "Cách nói như vậy thì hơi quá tuyệt đối."
      },
      {
        "zh": "才学了一个月就想参加HSK六级考试，你未免太着急了吧？",
        "py": "Cái xué le yí ge yuè jiù xiǎng cānjiā HSK liù jí kǎoshì, nǐ wèimiǎn tài zháojí le ba?",
        "vn": "Mới học được một tháng đã muốn thi HSK 6, cậu vội vàng quá rồi đấy?"
      },
      {
        "zh": "只听一面之词就下结论，未免有些草率。",
        "py": "Zhǐ tīng yímiànzhīcí jiù xià jiélùn, wèimiǎn yǒuxiē cǎoshuài.",
        "vn": "Mới nghe một phía đã kết luận thì e là hơi hấp tấp."
      }
    ],
    "colloFull": [
      {
        "zh": "未免太过分了",
        "py": "wèimiǎn tài guòfèn le",
        "vn": "thật là quá đáng"
      },
      {
        "zh": "未免过于绝对",
        "py": "wèimiǎn guòyú juéduì",
        "vn": "hơi quá tuyệt đối"
      },
      {
        "zh": "未免有点儿早",
        "py": "wèimiǎn yǒudiǎnr zǎo",
        "vn": "hơi sớm thì phải"
      },
      {
        "zh": "未免太着急了",
        "py": "wèimiǎn tài zháojí le",
        "vn": "vội vàng quá"
      },
      {
        "zh": "未免可惜",
        "py": "wèimiǎn kěxī",
        "vn": "thật đáng tiếc"
      }
    ],
    "patterns": [
      {
        "s": "(这样做／这么说) 未免 + 太／过于 + Adj + (了)",
        "m": "Nhận xét nhẹ: làm / nói vậy thì hơi… quá"
      },
      {
        "s": "未免 ≠ 难免",
        "m": "未免: đánh giá “hơi quá”; 难免: khó tránh khỏi xảy ra"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì một chuyện nhỏ như vậy mà chia tay thì cũng đáng tiếc quá.",
        "answer": "为了这么一点儿小事就分手，未免太可惜了。",
        "answerPy": "Wèile zhème yìdiǎnr xiǎoshì jiù fēnshǒu, wèimiǎn tài kěxī le.",
        "note": "为了…… chỉ nguyên nhân; 未免太……了 nhận xét nhẹ nhàng.",
        "pair": "未免太……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Mới gặp một lần đã nói anh ta là người xấu, e là kết luận hơi sớm.",
        "answer": "才见过一次面就说他是坏人，结论未免下得太早了。",
        "answerPy": "Cái jiàn guò yí cì miàn jiù shuō tā shì huàirén, jiélùn wèimiǎn xià de tài zǎo le.",
        "note": "才……就…… = mới… đã…; 结论下得太早 = kết luận quá sớm.",
        "pair": "才……就……"
      }
    ]
  },
  {
    "n": 4,
    "zh": "尊严",
    "py": "zūnyán",
    "pos": "Danh từ",
    "vn": "phẩm giá, lòng tự trọng",
    "hv": "tôn nghiêm",
    "em": "🛡️",
    "lesson": 1,
    "explain": [
      "Địa vị, thân phận đáng được tôn trọng (可尊敬的地位和身份): 人格尊严 (phẩm giá con người), 国家尊严 (thể diện, phẩm giá quốc gia).",
      "BẪY Hán Việt: “tôn nghiêm” tiếng Việt là tính từ (nơi tôn nghiêm = trang nghiêm); 尊严 tiếng Trung chủ yếu là DANH TỪ = phẩm giá, lòng tự trọng: 维护尊严 (giữ phẩm giá), 失去尊严 (mất thể diện)."
    ],
    "usage": "有尊严, 维护／伤害尊严, 失去尊严, 人格尊严, 对于公平、尊严的梦想",
    "collo": [
      "人格尊严",
      "国家尊严",
      "维护尊严",
      "有尊严地生活"
    ],
    "ex_zh": "这恢复的不只是高考，更是几代中国人对于公平、尊严的梦想。",
    "ex_py": "Zhè huīfù de bù zhǐshì gāokǎo, gèng shì jǐ dài Zhōngguórén duìyú gōngpíng, zūnyán de mèngxiǎng.",
    "ex_vn": "Thứ được khôi phục không chỉ là kỳ thi đại học, mà còn là giấc mơ về công bằng và phẩm giá của bao thế hệ người Trung Quốc.",
    "exList": [
      {
        "zh": "这恢复的不只是高考，更是几代中国人对于公平、尊严的梦想。",
        "py": "Zhè huīfù de bù zhǐshì gāokǎo, gèng shì jǐ dài Zhōngguórén duìyú gōngpíng, zūnyán de mèngxiǎng.",
        "vn": "Thứ được khôi phục không chỉ là kỳ thi đại học, mà còn là giấc mơ về công bằng và phẩm giá của bao thế hệ người Trung Quốc."
      },
      {
        "zh": "每个人都希望有尊严地工作和生活。",
        "py": "Měi ge rén dōu xīwàng yǒu zūnyán de gōngzuò hé shēnghuó.",
        "vn": "Ai cũng mong được làm việc và sống một cách có phẩm giá."
      },
      {
        "zh": "他宁可饿着肚子，也不愿意放下尊严去求人。",
        "py": "Tā nìngkě è zhe dùzi, yě bú yuànyì fàngxià zūnyán qù qiú rén.",
        "vn": "Anh ấy thà nhịn đói chứ không chịu gạt bỏ lòng tự trọng đi cầu xin người khác."
      }
    ],
    "colloFull": [
      {
        "zh": "人格尊严",
        "py": "réngé zūnyán",
        "vn": "phẩm giá con người"
      },
      {
        "zh": "国家尊严",
        "py": "guójiā zūnyán",
        "vn": "phẩm giá quốc gia"
      },
      {
        "zh": "维护尊严",
        "py": "wéihù zūnyán",
        "vn": "giữ gìn phẩm giá"
      },
      {
        "zh": "失去尊严",
        "py": "shīqù zūnyán",
        "vn": "mất thể diện, mất phẩm giá"
      },
      {
        "zh": "有尊严地生活",
        "py": "yǒu zūnyán de shēnghuó",
        "vn": "sống có phẩm giá"
      }
    ],
    "patterns": [
      {
        "s": "维护／伤害 + (某人的) 尊严",
        "m": "giữ gìn / làm tổn thương phẩm giá của ai"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Dù nghèo đến đâu cũng không thể đánh mất lòng tự trọng.",
        "answer": "再穷也不能失去尊严。",
        "answerPy": "Zài qióng yě bù néng shīqù zūnyán.",
        "note": "再……也…… = dù… đến đâu cũng… (HSK 5).",
        "pair": "再……也……"
      },
      {
        "promptLang": "vi",
        "prompt": "Phê bình học sinh trước mặt cả lớp rất dễ làm tổn thương lòng tự trọng của các em.",
        "answer": "当着全班同学的面批评学生，很容易伤害他们的尊严。",
        "answerPy": "Dāng zhe quán bān tóngxué de miàn pīpíng xuésheng, hěn róngyì shānghài tāmen de zūnyán.",
        "note": "当着……的面 = ngay trước mặt…; nói 伤害尊严, không nói 伤心尊严.",
        "pair": "当着……的面"
      }
    ]
  },
  {
    "n": 5,
    "zh": "历来",
    "py": "lìlái",
    "pos": "Phó từ",
    "vn": "xưa nay, từ trước đến nay",
    "hv": "lịch lai",
    "em": "📜",
    "lesson": 1,
    "explain": [
      "Phó từ thời gian: suốt nhiều năm (nhiều lần) trong quá khứ đến nay vẫn thế (过去多年（次）以来；从来). Nhấn mạnh tính nhất quán lâu dài của truyền thống, thói quen, thái độ.",
      "Sắc thái VĂN VIẾT, trang trọng hơn 从来. Hay đi với 如此, 重视, 主张, 是……的. 从来 hay đi với phủ định (从来不 / 没), còn 历来 chủ yếu dùng trong câu khẳng định."
    ],
    "usage": "历来如此, 历来重视……, 历来主张……, 历来是……",
    "collo": [
      "历来如此",
      "历来重视",
      "历来主张",
      "历来流传"
    ],
    "ex_zh": "中国历来流传着一句话：“国家兴亡，匹夫有责。”",
    "ex_py": "Zhōngguó lìlái liúchuán zhe yí jù huà: “guójiā xīngwáng, pǐfū yǒuzé.”",
    "ex_vn": "Trung Quốc xưa nay vẫn lưu truyền một câu: “Nước nhà thịnh suy, kẻ thất phu cũng có trách nhiệm.”",
    "exList": [
      {
        "zh": "中国历来流传着一句话：“国家兴亡，匹夫有责。”",
        "py": "Zhōngguó lìlái liúchuán zhe yí jù huà: “guójiā xīngwáng, pǐfū yǒuzé.”",
        "vn": "Trung Quốc xưa nay vẫn lưu truyền một câu: “Nước nhà thịnh suy, kẻ thất phu cũng có trách nhiệm.”"
      },
      {
        "zh": "我们公司历来主张“顾客第一”，从不拿质量开玩笑。",
        "py": "Wǒmen gōngsī lìlái zhǔzhāng “gùkè dì yī”, cóng bù ná zhìliàng kāiwánxiào.",
        "vn": "Công ty chúng tôi xưa nay chủ trương “khách hàng là trên hết”, không bao giờ đem chất lượng ra làm trò đùa."
      },
      {
        "zh": "春节历来是中国人最重视的节日。",
        "py": "Chūnjié lìlái shì Zhōngguórén zuì zhòngshì de jiérì.",
        "vn": "Tết Nguyên đán xưa nay vẫn là ngày lễ người Trung Quốc coi trọng nhất."
      }
    ],
    "colloFull": [
      {
        "zh": "历来如此",
        "py": "lìlái rúcǐ",
        "vn": "xưa nay vẫn vậy"
      },
      {
        "zh": "历来重视",
        "py": "lìlái zhòngshì",
        "vn": "xưa nay luôn coi trọng"
      },
      {
        "zh": "历来主张",
        "py": "lìlái zhǔzhāng",
        "vn": "xưa nay chủ trương"
      },
      {
        "zh": "历来流传",
        "py": "lìlái liúchuán",
        "vn": "xưa nay lưu truyền"
      }
    ],
    "patterns": [
      {
        "s": "Chủ ngữ + 历来 + V／是……",
        "m": "Xưa nay vẫn luôn… (khẳng định, văn viết)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vùng này xưa nay nổi tiếng là quê hương của trà.",
        "answer": "这个地区历来以“茶乡”闻名。",
        "answerPy": "Zhège dìqū lìlái yǐ “chá xiāng” wénmíng.",
        "note": "以……闻名 = nổi tiếng nhờ / là… (HSK 6).",
        "pair": "以……闻名"
      },
      {
        "promptLang": "vi",
        "prompt": "Nhà tôi xưa nay coi trọng việc học của con cái, khó khăn mấy cũng không để con bỏ học.",
        "answer": "我们家历来重视孩子的教育，再困难也不让孩子退学。",
        "answerPy": "Wǒmen jiā lìlái zhòngshì háizi de jiàoyù, zài kùnnan yě bú ràng háizi tuìxué.",
        "note": "历来 + 重视; 再……也…… (HSK 5).",
        "pair": "再……也……"
      }
    ]
  },
  {
    "n": 6,
    "zh": "流传",
    "py": "liúchuán",
    "pos": "Động từ",
    "vn": "lưu truyền, truyền lại",
    "hv": "lưu truyền",
    "em": "📢",
    "lesson": 1,
    "explain": [
      "Truyền lại từ đời trước hoặc lan truyền rộng ra (传下来或传播开): câu nói, câu chuyện, bài hát, phong tục… truyền qua nhiều đời, lan khắp nơi.",
      "Hay đi với 着 (流传着一句话) và bổ ngữ: 流传下来, 流传至今, 流传很广, 广为流传. Chủ ngữ thường là sự vật mang tính văn hoá (truyền thuyết, câu nói), không dùng cho tin đồn vặt hằng ngày (dùng 传)."
    ],
    "usage": "流传着一句话／一个故事, 长期流传, 流传很广, 流传至今, 广为流传",
    "collo": [
      "流传着一句话",
      "流传至今",
      "广为流传",
      "流传下来"
    ],
    "ex_zh": "中国历来流传着一句话。",
    "ex_py": "Zhōngguó lìlái liúchuán zhe yí jù huà.",
    "ex_vn": "Trung Quốc xưa nay vẫn lưu truyền một câu nói.",
    "exList": [
      {
        "zh": "中国历来流传着一句话。",
        "py": "Zhōngguó lìlái liúchuán zhe yí jù huà.",
        "vn": "Trung Quốc xưa nay vẫn lưu truyền một câu nói."
      },
      {
        "zh": "这首民歌已经流传了几百年，至今还有很多人会唱。",
        "py": "Zhè shǒu míngē yǐjīng liúchuán le jǐ bǎi nián, zhìjīn hái yǒu hěn duō rén huì chàng.",
        "vn": "Bài dân ca này đã lưu truyền mấy trăm năm, đến nay vẫn còn nhiều người biết hát."
      },
      {
        "zh": "关于这座古桥，当地流传着一个美丽的传说。",
        "py": "Guānyú zhè zuò gǔ qiáo, dāngdì liúchuán zhe yí ge měilì de chuánshuō.",
        "vn": "Về cây cầu cổ này, ở địa phương lưu truyền một truyền thuyết rất đẹp."
      }
    ],
    "colloFull": [
      {
        "zh": "流传着一句话",
        "py": "liúchuán zhe yí jù huà",
        "vn": "lưu truyền một câu nói"
      },
      {
        "zh": "流传至今",
        "py": "liúchuán zhìjīn",
        "vn": "truyền đến ngày nay"
      },
      {
        "zh": "广为流传",
        "py": "guǎng wèi liúchuán",
        "vn": "được lưu truyền rộng rãi"
      },
      {
        "zh": "流传下来",
        "py": "liúchuán xiàlai",
        "vn": "truyền lại (cho đời sau)"
      },
      {
        "zh": "长期流传",
        "py": "chángqī liúchuán",
        "vn": "lưu truyền lâu đời"
      }
    ],
    "patterns": [
      {
        "s": "(地方／民间) 流传着 + 一句话／一个故事",
        "m": "(ở đâu đó) lưu truyền một câu / một câu chuyện"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Câu chuyện này được lưu truyền đến tận ngày nay, thế hệ nào cũng biết.",
        "answer": "这个故事一直流传至今，一代又一代的人都知道。",
        "answerPy": "Zhège gùshi yìzhí liúchuán zhìjīn, yí dài yòu yí dài de rén dōu zhīdao.",
        "note": "流传至今 (văn viết) = truyền đến nay; 一代又一代 = hết thế hệ này đến thế hệ khác.",
        "pair": "流传至今"
      },
      {
        "promptLang": "vi",
        "prompt": "Ở Việt Nam lưu truyền một câu rất nổi tiếng: “Uống nước nhớ nguồn”.",
        "answer": "越南流传着一句很有名的话：“饮水思源”。",
        "answerPy": "Yuènán liúchuán zhe yí jù hěn yǒumíng de huà: “yǐnshuǐ-sīyuán”.",
        "note": "流传着 + 一句话; 饮水思源 = uống nước nhớ nguồn.",
        "pair": "流传着"
      }
    ]
  },
  {
    "n": 7,
    "zh": "稍稍",
    "py": "shāoshāo",
    "pos": "Phó từ",
    "vn": "hơi, một chút",
    "hv": "sảo sảo",
    "em": "🤏",
    "lesson": 1,
    "explain": [
      "Phó từ chỉ mức độ: hơi, một chút (稍微、略微) — số lượng ít hoặc mức độ nhẹ.",
      "Hay đi với 一点儿 / 一下 / 一些 hoặc động từ có bổ ngữ: 稍稍休息一下, 稍稍改动, 稍稍松了一口气. Sắc thái hơi văn viết hơn 稍微; khẩu ngữ hay nói 稍微 / 有点儿."
    ],
    "usage": "稍稍 + V (+ 一下／一点儿)；稍稍 + Adj + 一点儿／一些；稍稍一 + V 就……",
    "collo": [
      "稍稍改动",
      "稍稍休息一下",
      "稍稍松了一口气",
      "稍稍一动"
    ],
    "ex_zh": "应该稍稍对前面的话加以改动。",
    "ex_py": "Yīnggāi shāoshāo duì qiánmian de huà jiāyǐ gǎidòng.",
    "ex_vn": "Nên sửa câu nói trên một chút.",
    "exList": [
      {
        "zh": "应该稍稍对前面的话加以改动。",
        "py": "Yīnggāi shāoshāo duì qiánmian de huà jiāyǐ gǎidòng.",
        "vn": "Nên sửa câu nói trên một chút."
      },
      {
        "zh": "这道菜稍稍有点儿咸，下次少放一点儿盐吧。",
        "py": "Zhè dào cài shāoshāo yǒudiǎnr xián, xià cì shǎo fàng yìdiǎnr yán ba.",
        "vn": "Món này hơi mặn một chút, lần sau cho ít muối thôi nhé."
      },
      {
        "zh": "会议稍稍推迟了十分钟，大家都在门口等着。",
        "py": "Huìyì shāoshāo tuīchí le shí fēnzhōng, dàjiā dōu zài ménkǒu děng zhe.",
        "vn": "Cuộc họp lùi lại mười phút, mọi người đều đứng chờ ở cửa."
      }
    ],
    "colloFull": [
      {
        "zh": "稍稍改动",
        "py": "shāoshāo gǎidòng",
        "vn": "sửa đổi chút ít"
      },
      {
        "zh": "稍稍休息一下",
        "py": "shāoshāo xiūxi yíxià",
        "vn": "nghỉ một lát"
      },
      {
        "zh": "稍稍松了一口气",
        "py": "shāoshāo sōng le yìkǒuqì",
        "vn": "thở phào được một chút"
      },
      {
        "zh": "稍稍推迟",
        "py": "shāoshāo tuīchí",
        "vn": "lùi lại một chút"
      }
    ],
    "patterns": [
      {
        "s": "稍稍 + V + 一下／一点儿",
        "m": "làm gì đó một chút"
      },
      {
        "s": "稍稍一 + V，就……",
        "m": "chỉ cần hơi… là đã…"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cậu nói chậm lại một chút được không? Tớ theo không kịp.",
        "answer": "你说得稍稍慢一点儿好吗？我跟不上。",
        "answerPy": "Nǐ shuō de shāoshāo màn yìdiǎnr hǎo ma? Wǒ gēn bu shàng.",
        "note": "V 得 + 稍稍 + Adj + 一点儿 = làm… hơn một chút; 跟不上 = theo không kịp.",
        "pair": "……一点儿"
      },
      {
        "promptLang": "vi",
        "prompt": "Uống thuốc xong, cơn đau đầu của tôi đỡ đi một chút.",
        "answer": "吃了药以后，我的头疼稍稍好了一些。",
        "answerPy": "Chī le yào yǐhòu, wǒ de tóuténg shāoshāo hǎo le yìxiē.",
        "note": "稍稍 + Adj + 了一些.",
        "pair": "……了一些"
      }
    ]
  },
  {
    "n": 8,
    "zh": "改动",
    "py": "gǎidòng",
    "pos": "Động từ",
    "vn": "sửa đổi, thay đổi (chữ, mục, thứ tự)",
    "hv": "cải động",
    "em": "✏️",
    "lesson": 1,
    "explain": [
      "Thay đổi văn bản, hạng mục, thứ tự… (变动文字、项目、次序等): sửa chữ, đổi mục, đổi thứ tự trong văn bản, kế hoạch, lịch trình. Phạm vi hẹp và cụ thể hơn 改变 (thay đổi nói chung).",
      "Còn làm danh từ: 有大改动, 做了一些改动. Văn viết hay dùng khung 对……加以改动. 词语搭配 của sách: 改动内容 / 词句 / 文字 / 顺序."
    ],
    "usage": "改动 + 内容／词句／文字／顺序；对……加以改动；做（了）改动；有大改动",
    "collo": [
      "改动内容",
      "改动词句",
      "改动顺序",
      "做了改动"
    ],
    "ex_zh": "我觉得有了“恢复高考”这事，应该稍稍对前面的话加以改动。",
    "ex_py": "Wǒ juéde yǒu le “huīfù gāokǎo” zhè shì, yīnggāi shāoshāo duì qiánmian de huà jiāyǐ gǎidòng.",
    "ex_vn": "Tôi nghĩ có chuyện “khôi phục thi đại học” rồi thì nên sửa câu nói trên đi một chút.",
    "exList": [
      {
        "zh": "我觉得有了“恢复高考”这事，应该稍稍对前面的话加以改动。",
        "py": "Wǒ juéde yǒu le “huīfù gāokǎo” zhè shì, yīnggāi shāoshāo duì qiánmian de huà jiāyǐ gǎidòng.",
        "vn": "Tôi nghĩ có chuyện “khôi phục thi đại học” rồi thì nên sửa câu nói trên đi một chút."
      },
      {
        "zh": "你的这篇文章我只改动了个别词句。",
        "py": "Nǐ de zhè piān wénzhāng wǒ zhǐ gǎidòng le gèbié cíjù.",
        "vn": "Bài viết này của cậu tôi chỉ sửa vài câu chữ."
      },
      {
        "zh": "这学期的课程安排会有大改动，我们又开发了很多新课程。",
        "py": "Zhè xuéqī de kèchéng ānpái huì yǒu dà gǎidòng, wǒmen yòu kāifā le hěn duō xīn kèchéng.",
        "vn": "Lịch học kỳ này sẽ thay đổi lớn, chúng tôi lại xây dựng thêm nhiều môn học mới."
      }
    ],
    "colloFull": [
      {
        "zh": "改动内容",
        "py": "gǎidòng nèiróng",
        "vn": "sửa nội dung"
      },
      {
        "zh": "改动词句",
        "py": "gǎidòng cíjù",
        "vn": "sửa câu chữ"
      },
      {
        "zh": "改动文字",
        "py": "gǎidòng wénzì",
        "vn": "sửa câu chữ, văn bản"
      },
      {
        "zh": "改动顺序",
        "py": "gǎidòng shùnxù",
        "vn": "đổi thứ tự"
      },
      {
        "zh": "有大改动",
        "py": "yǒu dà gǎidòng",
        "vn": "có thay đổi lớn"
      }
    ],
    "patterns": [
      {
        "s": "对 + N + 加以改动",
        "m": "(văn viết) tiến hành sửa đổi N"
      },
      {
        "s": "改动 vs 改变",
        "m": "改动: sửa chỗ cụ thể (chữ, mục, thứ tự); 改变: thay đổi nói chung (命运, 态度)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Kế hoạch đã gửi đi rồi, nếu còn muốn sửa thì phải báo trước cho mọi người.",
        "answer": "计划已经发出去了，如果还要改动，就得提前通知大家。",
        "answerPy": "Jìhuà yǐjīng fāchū qù le, rúguǒ hái yào gǎidòng, jiù děi tíqián tōngzhī dàjiā.",
        "note": "如果……就……; 得 (děi) = phải; 提前 = trước.",
        "pair": "如果……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bản hợp đồng này hai bên đã xác nhận, bất cứ ai cũng không được tuỳ tiện sửa.",
        "answer": "这份合同双方已经确认了，任何人都不能随便改动。",
        "answerPy": "Zhè fèn hétong shuāngfāng yǐjīng quèrèn le, rènhé rén dōu bù néng suíbiàn gǎidòng.",
        "note": "任何……都不…… phủ định toàn bộ.",
        "pair": "任何……都……"
      }
    ]
  },
  {
    "n": 9,
    "zh": "学子",
    "py": "xuézǐ",
    "pos": "Danh từ",
    "vn": "(văn viết) học trò, sĩ tử",
    "hv": "học tử",
    "em": "🎓",
    "lesson": 1,
    "explain": [
      "[书] Từ văn viết chỉ người đi học (学生): 青年学子, 莘莘学子 (shēnshēn xuézǐ — đông đảo học trò). Tiếng Việt gần với “sĩ tử”, “học trò”.",
      "Hay dùng trên báo chí, diễn văn, nhất là mùa thi: 高考学子 (sĩ tử thi đại học), 寒门学子 (học trò nhà nghèo), 海外学子 (du học sinh). Nói chuyện hằng ngày dùng 学生."
    ],
    "usage": "莘莘学子, 青年学子, 寒门学子, 广大学子, 高考学子 (từ mở rộng *)",
    "collo": [
      "莘莘学子",
      "寒门学子",
      "广大学子",
      "高考学子"
    ],
    "ex_zh": "“国家兴亡，学子有路，匹夫有责”。",
    "ex_py": "“Guójiā xīngwáng, xuézǐ yǒu lù, pǐfū yǒuzé”.",
    "ex_vn": "“Nước nhà thịnh suy — sĩ tử có đường tiến thân, kẻ thất phu có trách nhiệm.”",
    "exList": [
      {
        "zh": "“国家兴亡，学子有路，匹夫有责”。",
        "py": "“Guójiā xīngwáng, xuézǐ yǒu lù, pǐfū yǒuzé”.",
        "vn": "“Nước nhà thịnh suy — sĩ tử có đường tiến thân, kẻ thất phu có trách nhiệm.”"
      },
      {
        "zh": "每年六月，全国上千万学子走进高考考场。",
        "py": "Měinián liùyuè, quánguó shàng qiānwàn xuézǐ zǒujìn gāokǎo kǎochǎng.",
        "vn": "Tháng Sáu hằng năm, hơn chục triệu sĩ tử cả nước bước vào phòng thi đại học."
      },
      {
        "zh": "这所大学设立了专项奖学金，帮助寒门学子完成学业。",
        "py": "Zhè suǒ dàxué shèlì le zhuānxiàng jiǎngxuéjīn, bāngzhù hánmén xuézǐ wánchéng xuéyè.",
        "vn": "Trường đại học này lập quỹ học bổng riêng để giúp học trò nhà nghèo học xong đại học."
      }
    ],
    "colloFull": [
      {
        "zh": "莘莘学子",
        "py": "shēnshen xuézǐ",
        "vn": "đông đảo học trò"
      },
      {
        "zh": "寒门学子",
        "py": "hánmén xuézǐ",
        "vn": "học trò nhà nghèo"
      },
      {
        "zh": "广大学子",
        "py": "guǎngdà xuézǐ",
        "vn": "đông đảo sĩ tử"
      },
      {
        "zh": "青年学子",
        "py": "qīngnián xuézǐ",
        "vn": "thanh niên học sinh"
      }
    ],
    "patterns": [
      {
        "s": "学子 (văn viết) ↔ 学生 (khẩu ngữ)",
        "m": "Chọn theo phong cách văn bản"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Kỳ thi đại học đã thay đổi số phận của vô số sĩ tử.",
        "answer": "高考改变了无数学子的命运。",
        "answerPy": "Gāokǎo gǎibiàn le wúshù xuézǐ de mìngyùn.",
        "note": "无数 = vô số; văn viết nên dùng 学子.",
        "pair": "改变……的命运"
      },
      {
        "promptLang": "vi",
        "prompt": "Thư viện mở cửa đến 11 giờ đêm, đối với đông đảo học trò thật là tin vui.",
        "answer": "图书馆开到晚上十一点，对广大学子来说真是个好消息。",
        "answerPy": "Túshūguǎn kāidào wǎnshang shí yìdiǎn, duì guǎngdà xuézǐ láishuō zhēnshì ge hǎo xiāoxi.",
        "note": "对……来说 = đối với… mà nói.",
        "pair": "对……来说"
      }
    ]
  },
  {
    "n": 10,
    "zh": "科目",
    "py": "kēmù",
    "pos": "Danh từ",
    "vn": "môn học, môn thi",
    "hv": "khoa mục",
    "em": "📚",
    "lesson": 1,
    "explain": [
      "Tên các môn học trong nhà trường (学校教学中指课程名目): 考试科目 (môn thi), 必考科目, 选考科目.",
      "Lượng từ: 门 (三门科目). Khác 课程 (chương trình, khoá học nói chung) và 专业 (chuyên ngành ở đại học)."
    ],
    "usage": "考试科目, 所有的科目, 必考科目, 选考科目, 一门科目",
    "collo": [
      "考试科目",
      "所有科目",
      "必考科目",
      "选考科目"
    ],
    "ex_zh": "当年我所有的科目都是满分。",
    "ex_py": "Dāngnián wǒ suǒyǒu de kēmù dōu shì mǎnfēn.",
    "ex_vn": "Năm ấy môn nào tôi cũng được điểm tuyệt đối.",
    "exList": [
      {
        "zh": "当年我所有的科目都是满分。",
        "py": "Dāngnián wǒ suǒyǒu de kēmù dōu shì mǎnfēn.",
        "vn": "Năm ấy môn nào tôi cũng được điểm tuyệt đối."
      },
      {
        "zh": "今年高考一共考四门科目，其中语文、数学、外语是必考科目。",
        "py": "Jīnnián gāokǎo yígòng kǎo sì mén kēmù, qízhōng yǔwén, shùxué, wàiyǔ shì bìkǎo kēmù.",
        "vn": "Kỳ thi đại học năm nay thi tất cả bốn môn, trong đó Ngữ văn, Toán, Ngoại ngữ là môn bắt buộc."
      },
      {
        "zh": "他各个科目的成绩都很平均，没有特别差的。",
        "py": "Tā gègè kēmù de chéngjì dōu hěn píngjūn, méiyǒu tèbié chà de.",
        "vn": "Điểm các môn của cậu ấy đều khá đồng đều, không có môn nào quá kém."
      }
    ],
    "colloFull": [
      {
        "zh": "考试科目",
        "py": "kǎoshì kēmù",
        "vn": "môn thi"
      },
      {
        "zh": "必考科目",
        "py": "bìkǎo kēmù",
        "vn": "môn thi bắt buộc"
      },
      {
        "zh": "选考科目",
        "py": "xuǎn kǎo kēmù",
        "vn": "môn thi tự chọn"
      },
      {
        "zh": "所有的科目",
        "py": "suǒyǒu de kēmù",
        "vn": "tất cả các môn"
      },
      {
        "zh": "一门科目",
        "py": "yì mén kēmù",
        "vn": "một môn"
      }
    ],
    "patterns": [
      {
        "s": "Số + 门 + 科目",
        "m": "đếm môn học dùng 门"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trong tất cả các môn, tôi thích nhất là Lịch sử.",
        "answer": "在所有科目中，我最喜欢的是历史。",
        "answerPy": "Zài suǒyǒu kēmù zhōng, wǒ zuì xǐhuan de shì lìshǐ.",
        "note": "在……中 = trong số…",
        "pair": "在……中"
      },
      {
        "promptLang": "vi",
        "prompt": "Môn này tuy khó nhưng chỉ cần chịu luyện tập thì không đến nỗi trượt.",
        "answer": "这门科目虽然难，但只要肯多练习，就不至于不及格。",
        "answerPy": "Zhè mén kēmù suīrán nán, dàn zhǐyào kěn duō liànxí, jiù bú zhìyú bù jígé.",
        "note": "不至于 (HSK 6) = không đến mức; 只要……就…….",
        "pair": "不至于"
      }
    ]
  },
  {
    "n": 11,
    "zh": "满分",
    "py": "mǎnfēn",
    "pos": "Danh từ",
    "vn": "điểm tối đa, điểm tuyệt đối",
    "hv": "mãn phân",
    "em": "💯",
    "lesson": 1,
    "explain": [
      "Số điểm cao nhất theo quy định (规定的最高分数): bài thi thang 100 thì 满分 là 100. Tiếng Việt: điểm tối đa, điểm tuyệt đối.",
      "Đi với 得 / 考 / 拿 / 打: 得满分, 考了满分, 打满分 (chấm điểm tối đa — cũng dùng bóng: 给服务打满分 = khen hết lời)."
    ],
    "usage": "得满分, 考满分, 拿满分, 打满分, 满分是一百分",
    "collo": [
      "考了满分",
      "得满分",
      "打满分",
      "满分作文"
    ],
    "ex_zh": "当年我所有的科目都是满分。",
    "ex_py": "Dāngnián wǒ suǒyǒu de kēmù dōu shì mǎnfēn.",
    "ex_vn": "Năm ấy môn nào tôi cũng đạt điểm tối đa.",
    "exList": [
      {
        "zh": "当年我所有的科目都是满分。",
        "py": "Dāngnián wǒ suǒyǒu de kēmù dōu shì mǎnfēn.",
        "vn": "Năm ấy môn nào tôi cũng đạt điểm tối đa."
      },
      {
        "zh": "这次数学考试满分是一百五十分，全班只有一个人考了满分。",
        "py": "Zhè cì shùxué kǎoshì mǎnfēn shì yìbǎi wǔshí fēn, quán bān zhǐyǒu yí ge rén kǎo le mǎnfēn.",
        "vn": "Bài thi Toán lần này điểm tối đa là 150, cả lớp chỉ có một người đạt điểm tuyệt đối."
      },
      {
        "zh": "这家饭店的服务真不错，我给它打满分。",
        "py": "Zhè jiā fàndiàn de fúwù zhēn búcuò, wǒ gěi tā dǎ mǎnfēn.",
        "vn": "Phục vụ ở quán này tuyệt thật, tôi chấm điểm tối đa."
      }
    ],
    "colloFull": [
      {
        "zh": "考了满分",
        "py": "kǎo le mǎnfēn",
        "vn": "thi được điểm tuyệt đối"
      },
      {
        "zh": "得满分",
        "py": "de mǎnfēn",
        "vn": "đạt điểm tối đa"
      },
      {
        "zh": "打满分",
        "py": "dǎ mǎnfēn",
        "vn": "chấm điểm tối đa"
      },
      {
        "zh": "满分作文",
        "py": "mǎnfēn zuòwén",
        "vn": "bài văn điểm tối đa"
      }
    ],
    "patterns": [
      {
        "s": "(给……) 打满分",
        "m": "chấm điểm tối đa (cả nghĩa bóng: khen hết lời)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cậu ấy học không giỏi lắm, vậy mà lần này lại được điểm tuyệt đối, ai cũng ngạc nhiên.",
        "answer": "他学习不怎么好，这次居然考了满分，大家都很吃惊。",
        "answerPy": "Tā xuéxí bù zěnme hǎo, zhè cì jūrán kǎo le mǎnfēn, dàjiā dōu hěn chījīng.",
        "note": "居然 = vậy mà, không ngờ (HSK 5).",
        "pair": "居然"
      },
      {
        "promptLang": "vi",
        "prompt": "Không cần lần nào cũng phải điểm tối đa, quan trọng là con thật sự hiểu bài.",
        "answer": "不必每次都考满分，重要的是你真的懂了。",
        "answerPy": "Búbì měi cì dōu kǎo mǎnfēn, zhòngyào de shì nǐ zhēn de dǒng le.",
        "note": "不必 = không cần; 重要的是…… nêu điều then chốt.",
        "pair": "重要的是"
      }
    ]
  },
  {
    "n": 12,
    "zh": "文科",
    "py": "wénkē",
    "pos": "Danh từ",
    "vn": "khối xã hội (văn, sử, triết, kinh tế…)",
    "hv": "văn khoa",
    "em": "📖",
    "lesson": 1,
    "explain": [
      "Tên gọi chung các ngành văn học, lịch sử, triết học, kinh tế… trong giáo dục (教学上对文学、历史、哲学、经济等学科的总称). Đối lại là 理科 (khối tự nhiên: toán, lý, hoá, sinh).",
      "Cấp ba Trung Quốc trước đây chia ban 文科 / 理科; 文科状元 = thủ khoa khối xã hội. Đừng hiểu 文科 là “môn Văn” — môn Ngữ văn là 语文."
    ],
    "usage": "学文科, 文科生, 文科状元, 文科和理科, 文科专业",
    "collo": [
      "文科状元",
      "学文科",
      "文科生",
      "文理分科"
    ],
    "ex_zh": "她是镇江文科状元。",
    "ex_py": "Tā shì Zhènjiāng wénkē zhuàngyuán.",
    "ex_vn": "Cô ấy là thủ khoa khối xã hội của Trấn Giang.",
    "exList": [
      {
        "zh": "她是镇江文科状元。",
        "py": "Tā shì Zhènjiāng wénkē zhuàngyuán.",
        "vn": "Cô ấy là thủ khoa khối xã hội của Trấn Giang."
      },
      {
        "zh": "我数学不好，所以高中选了文科。",
        "py": "Wǒ shùxué bù hǎo, suǒyǐ gāozhōng xuǎn le wénkē.",
        "vn": "Tôi kém Toán nên lên cấp ba chọn ban xã hội."
      },
      {
        "zh": "很多人以为文科生找工作难，其实并不见得。",
        "py": "Hěn duō rén yǐwéi wénkēshēng zhǎo gōngzuò nán, qíshí bìng bújiàndé.",
        "vn": "Nhiều người tưởng sinh viên khối xã hội khó xin việc, thật ra chưa chắc đã vậy."
      }
    ],
    "colloFull": [
      {
        "zh": "文科状元",
        "py": "wénkē zhuàngyuán",
        "vn": "thủ khoa khối xã hội"
      },
      {
        "zh": "学文科",
        "py": "xué wénkē",
        "vn": "học ban xã hội"
      },
      {
        "zh": "文科生",
        "py": "wénkēshēng",
        "vn": "học sinh, sinh viên khối xã hội"
      },
      {
        "zh": "文理分科",
        "py": "wén lǐ fēn kē",
        "vn": "phân ban tự nhiên – xã hội"
      },
      {
        "zh": "文科专业",
        "py": "wénkē zhuānyè",
        "vn": "ngành khối xã hội"
      }
    ],
    "patterns": [
      {
        "s": "文科 ↔ 理科",
        "m": "khối xã hội ↔ khối tự nhiên"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Ngày trước bố mẹ muốn tôi học ban tự nhiên, nhưng tôi vẫn chọn ban xã hội.",
        "answer": "以前父母希望我学理科，可我还是选了文科。",
        "answerPy": "Yǐqián fùmǔ xīwàng wǒ xué lǐkē, kě wǒ háishi xuǎn le wénkē.",
        "note": "还是 = rốt cuộc vẫn (làm khác ý người khác).",
        "pair": "还是"
      },
      {
        "promptLang": "vi",
        "prompt": "Học khối xã hội không có nghĩa là không cần học Toán.",
        "answer": "学文科并不等于不用学数学。",
        "answerPy": "Xué wénkē bìng bù děngyú búyòng xué shùxué.",
        "note": "并不等于 = không có nghĩa là.",
        "pair": "并不等于"
      }
    ]
  },
  {
    "n": 13,
    "zh": "状元",
    "py": "zhuàngyuán",
    "pos": "Danh từ",
    "vn": "trạng nguyên; thủ khoa",
    "hv": "trạng nguyên",
    "em": "🏆",
    "lesson": 1,
    "explain": [
      "Thời khoa cử: danh hiệu người đỗ đầu kỳ thi Đình (từ đời Nguyên về sau) — chính là “trạng nguyên” của tiếng Việt.",
      "Nghĩa ngày nay: người đứng ĐẦU một kỳ thi — 高考状元 = thủ khoa thi đại học, 文科状元 = thủ khoa khối xã hội. Nghĩa bóng: người giỏi nhất một nghề (行行出状元 = nghề nào cũng có người xuất sắc)."
    ],
    "usage": "高考状元, 文科／理科状元, 行行出状元",
    "collo": [
      "高考状元",
      "文科状元",
      "理科状元",
      "行行出状元"
    ],
    "ex_zh": "她是镇江文科状元，明明能够去中国所有的名牌学校。",
    "ex_py": "Tā shì Zhènjiāng wénkē zhuàngyuán, míngmíng nénggòu qù Zhōngguó suǒyǒu de míngpái xuéxiào.",
    "ex_vn": "Cô ấy là thủ khoa khối xã hội Trấn Giang, rõ ràng có thể vào bất cứ trường danh tiếng nào của Trung Quốc.",
    "exList": [
      {
        "zh": "她是镇江文科状元，明明能够去中国所有的名牌学校。",
        "py": "Tā shì Zhènjiāng wénkē zhuàngyuán, míngmíng nénggòu qù Zhōngguó suǒyǒu de míngpái xuéxiào.",
        "vn": "Cô ấy là thủ khoa khối xã hội Trấn Giang, rõ ràng có thể vào bất cứ trường danh tiếng nào của Trung Quốc."
      },
      {
        "zh": "每年高考成绩一公布，各地的状元就成了媒体关注的焦点。",
        "py": "Měinián gāokǎo chéngjì yì gōngbù, gèdì de zhuàngyuán jiù chéng le méitǐ guānzhù de jiāodiǎn.",
        "vn": "Năm nào điểm thi đại học vừa công bố, thủ khoa các nơi lại thành tâm điểm chú ý của báo chí."
      },
      {
        "zh": "俗话说“行行出状元”，只要用心，做什么工作都能做出成绩。",
        "py": "Súhuà shuō “hángháng chū zhuàngyuán”, zhǐyào yòngxīn, zuò shénme gōngzuò dōu néng zuòchū chéngjì.",
        "vn": "Tục ngữ nói “nghề nào cũng có trạng nguyên”, chỉ cần tận tâm thì làm việc gì cũng có thể làm nên thành tích."
      }
    ],
    "colloFull": [
      {
        "zh": "高考状元",
        "py": "gāokǎo zhuàngyuán",
        "vn": "thủ khoa thi đại học"
      },
      {
        "zh": "文科状元",
        "py": "wénkē zhuàngyuán",
        "vn": "thủ khoa khối xã hội"
      },
      {
        "zh": "理科状元",
        "py": "lǐkē zhuàngyuán",
        "vn": "thủ khoa khối tự nhiên"
      },
      {
        "zh": "行行出状元",
        "py": "hángháng chū zhuàngyuán",
        "vn": "nghề nào cũng có người giỏi nhất"
      }
    ],
    "patterns": [
      {
        "s": "(nơi) + (文科／理科) + 状元",
        "m": "thủ khoa (khối…) của (nơi nào)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Thủ khoa chưa chắc đã là người thành công nhất sau này.",
        "answer": "状元不一定是将来最成功的人。",
        "answerPy": "Zhuàngyuán bù yídìng shì jiānglái zuì chénggōng de rén.",
        "note": "不一定 = chưa chắc, không nhất định.",
        "pair": "不一定"
      },
      {
        "promptLang": "vi",
        "prompt": "Anh ấy từng là thủ khoa khối tự nhiên của tỉnh, nhưng chưa bao giờ đem chuyện này ra khoe.",
        "answer": "他曾经是全省的理科状元，但从来不拿这件事炫耀。",
        "answerPy": "Tā céngjīng shì quánshěng de lǐkē zhuàngyuán, dàn cónglái bù ná zhè jiàn shì xuànyào.",
        "note": "曾经 = từng; 拿……炫耀 = đem… ra khoe.",
        "pair": "曾经"
      }
    ]
  },
  {
    "n": 14,
    "zh": "偏偏",
    "py": "piānpiān",
    "pos": "Phó từ",
    "vn": "lại cứ, cố tình; khổ nỗi, trớ trêu thay",
    "hv": "thiên thiên",
    "em": "😤",
    "lesson": 1,
    "explain": [
      "Biểu thị cố ý làm NGƯỢC với yêu cầu khách quan hoặc thực tế (表示故意跟客观要求或现实情况相反): người ta bảo đừng, lại cứ làm. Tiếng Việt: “lại cứ”, “cứ nhất định”, “cố tình”.",
      "Nghĩa thứ hai: sự việc trái với mong muốn — “khổ nỗi”, “trớ trêu thay” (我想找他，偏偏他不在). Hay đi cặp với 明明 (rõ ràng): 明明……，(却／但是) 偏偏……"
    ],
    "usage": "偏偏 + V (sau chủ ngữ, trước động từ); 明明……却偏偏……；偏偏不……",
    "collo": [
      "偏偏不听",
      "偏偏要去",
      "偏偏这时候",
      "明明……却偏偏……"
    ],
    "ex_zh": "明明能够去中国所有的名牌学校，但是偏偏莫名其妙地报考了北京广播学院。",
    "ex_py": "Míngmíng nénggòu qù Zhōngguó suǒyǒu de míngpái xuéxiào, dànshì piānpiān mòmíngqímiào de bàokǎo le Běijīng Guǎngbō Xuéyuàn.",
    "ex_vn": "Rõ ràng có thể vào mọi trường danh tiếng của Trung Quốc, vậy mà lại cứ chẳng hiểu sao đăng ký thi vào Học viện Phát thanh Bắc Kinh.",
    "exList": [
      {
        "zh": "明明能够去中国所有的名牌学校，但是偏偏莫名其妙地报考了北京广播学院。",
        "py": "Míngmíng nénggòu qù Zhōngguó suǒyǒu de míngpái xuéxiào, dànshì piānpiān mòmíngqímiào de bàokǎo le Běijīng Guǎngbō Xuéyuàn.",
        "vn": "Rõ ràng có thể vào mọi trường danh tiếng của Trung Quốc, vậy mà lại cứ chẳng hiểu sao đăng ký thi vào Học viện Phát thanh Bắc Kinh."
      },
      {
        "zh": "大家都劝他别去，他偏偏要去。",
        "py": "Dàjiā dōu quàn tā bié qù, tā piānpiān yào qù.",
        "vn": "Ai cũng khuyên anh ấy đừng đi, anh ấy lại cứ nhất định đi."
      },
      {
        "zh": "我出门的时候天气还好好的，偏偏一到车站就下起了大雨。",
        "py": "Wǒ chūmén de shíhou tiānqì hái hǎohāo de, piānpiān yí dào chēzhàn jiù xiàqǐ le dàyǔ.",
        "vn": "Lúc tôi ra khỏi nhà trời vẫn đẹp, trớ trêu thay vừa đến bến xe thì trời đổ mưa to."
      }
    ],
    "colloFull": [
      {
        "zh": "偏偏不听",
        "py": "piānpiān bù tīng",
        "vn": "cứ không chịu nghe"
      },
      {
        "zh": "偏偏要去",
        "py": "piānpiān yào qù",
        "vn": "cứ nhất định đi"
      },
      {
        "zh": "偏偏这时候",
        "py": "piānpiān zhè shíhou",
        "vn": "khổ nỗi đúng lúc này"
      },
      {
        "zh": "偏偏是他",
        "py": "piānpiān shì tā",
        "vn": "lại đúng là anh ta"
      }
    ],
    "patterns": [
      {
        "s": "(người khác khuyên A)，主语 + 偏偏 + 不 A／做 B",
        "m": "cố tình làm ngược lại"
      },
      {
        "s": "明明……，却／但是偏偏……",
        "m": "rõ ràng…, vậy mà lại cứ…"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mẹ bảo trời lạnh phải mặc thêm áo, con bé lại cứ không nghe.",
        "answer": "妈妈说天冷要多穿点儿衣服，她偏偏不听。",
        "answerPy": "Māma shuō tiān lěng yào duō chuān diǎnr yīfu, tā piānpiān bù tīng.",
        "note": "偏偏不听 = cố tình không nghe.",
        "pair": "偏偏不……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi đang vội đi phỏng vấn, khổ nỗi xe buýt mãi không đến.",
        "answer": "我正急着去面试，公交车偏偏迟迟不来。",
        "answerPy": "Wǒ zhèng jí zhe qù miànshì, gōngjiāochē piānpiān chíchí bù lái.",
        "note": "正急着 = đang vội; 迟迟 = mãi mà (văn viết).",
        "pair": "正……"
      }
    ]
  },
  {
    "n": 15,
    "zh": "反倒",
    "py": "fǎndào",
    "pos": "Phó từ",
    "vn": "trái lại, ngược lại còn",
    "hv": "phản đảo",
    "em": "🔄",
    "lesson": 1,
    "explain": [
      "Nghĩa như 反而: kết quả NGƯỢC với lẽ thường hoặc điều ta dự đoán (跟通常情况或预想的相反). Tiếng Việt: “trái lại”, “ngược lại còn”, “thế mà lại”.",
      "反倒 đứng sau chủ ngữ, trước động từ / tính từ (他反倒……); sắc thái khẩu ngữ hơn 反而 một chút. Vế trước thường có 不但不／没…… hoặc nêu điều lẽ ra phải xảy ra. Đừng hiểu theo Hán Việt “phản đảo” (đảo chính, lật đổ)!"
    ],
    "usage": "(不但) 不／没……，反倒……；本来以为……，反倒……；反倒 + V／Adj",
    "collo": [
      "反倒说明",
      "反倒更好",
      "反倒放心了",
      "反倒笑了"
    ],
    "ex_zh": "这反倒说明，那个时候大家更多的是挑选自己想去的学校和专业。",
    "ex_py": "Zhè fǎndào shuōmíng, nàge shíhou dàjiā gèng duō de shì tiāoxuǎn zìjǐ xiǎng qù de xuéxiào hé zhuānyè.",
    "ex_vn": "Điều này trái lại cho thấy, thời đó mọi người chủ yếu chọn ngôi trường và chuyên ngành mình muốn học.",
    "exList": [
      {
        "zh": "这反倒说明，那个时候大家更多的是挑选自己想去的学校和专业。",
        "py": "Zhè fǎndào shuōmíng, nàge shíhou dàjiā gèng duō de shì tiāoxuǎn zìjǐ xiǎng qù de xuéxiào hé zhuānyè.",
        "vn": "Điều này trái lại cho thấy, thời đó mọi người chủ yếu chọn ngôi trường và chuyên ngành mình muốn học."
      },
      {
        "zh": "风不但没停，反倒越刮越大了。",
        "py": "Fēng búdàn méi tíng, fǎndào yuè guā yuè dà le.",
        "vn": "Gió chẳng những không ngừng mà trái lại càng thổi càng mạnh."
      },
      {
        "zh": "我本来以为他会生气，没想到他反倒笑了。",
        "py": "Wǒ běnlái yǐwéi tā huì shēngqì, méi xiǎngdào tā fǎndào xiào le.",
        "vn": "Tôi cứ tưởng anh ấy sẽ giận, không ngờ anh ấy lại bật cười."
      }
    ],
    "colloFull": [
      {
        "zh": "反倒说明",
        "py": "fǎndào shuōmíng",
        "vn": "trái lại cho thấy"
      },
      {
        "zh": "反倒更好",
        "py": "fǎndào gèng hǎo",
        "vn": "trái lại còn tốt hơn"
      },
      {
        "zh": "反倒放心了",
        "py": "fǎndào fàngxīn le",
        "vn": "trái lại thấy yên tâm"
      },
      {
        "zh": "反倒笑了",
        "py": "fǎndào xiào le",
        "vn": "thế mà lại cười"
      }
    ],
    "patterns": [
      {
        "s": "不但不／没 A，反倒 B",
        "m": "chẳng những không A mà trái lại còn B"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Uống thuốc xong bệnh chẳng những không đỡ mà trái lại còn nặng thêm.",
        "answer": "吃了药，病不但没好，反倒更重了。",
        "answerPy": "Chī le yào, bìng búdàn méi hǎo, fǎndào gèng zhòng le.",
        "note": "Khung 不但没……，反倒…….",
        "pair": "不但没……，反倒……"
      },
      {
        "promptLang": "vi",
        "prompt": "Mọi người đều lo cho cô ấy, cô ấy trái lại quay sang an ủi mọi người.",
        "answer": "大家都在为她担心，她反倒安慰起大家来了。",
        "answerPy": "Dàjiā dōu zài wèi tā dānxīn, tā fǎndào ānwèi qǐ dàjiā lái le.",
        "note": "V + 起 + tân ngữ + 来 = bắt đầu làm gì (HSK 5).",
        "pair": "V起……来"
      }
    ]
  },
  {
    "n": 16,
    "zh": "持",
    "py": "chí",
    "pos": "Động từ",
    "vn": "giữ, mang (quan điểm, thái độ)",
    "hv": "trì",
    "em": "🤝",
    "lesson": 1,
    "explain": [
      "Nghĩa trong bài: giữ, mang một kiến giải, thái độ nào đó (持有某种见解、态度等): 持中立态度 = giữ thái độ trung lập.",
      "VĂN VIẾT, rất hay gặp trên báo chí, báo cáo khảo sát: 持……态度／观点／立场. Khẩu ngữ thì nói 我对……的看法是……, 我同意／不同意. Hán Việt “trì” như trong 坚持 (kiên trì), 维持 (duy trì)."
    ],
    "usage": "持 + 态度／观点／立场：持反对态度, 持相反观点, 持一致立场, 持怀疑态度, 持不同政见者",
    "collo": [
      "持中立态度",
      "持反对态度",
      "持相反观点",
      "持怀疑态度"
    ],
    "ex_zh": "对于部分高考名校，我持中立态度。",
    "ex_py": "Duìyú bùfen gāokǎo míngxiào, wǒ chí zhōnglì tàidu.",
    "ex_vn": "Đối với một số trường cấp ba “lò luyện thi” danh tiếng, tôi giữ thái độ trung lập.",
    "exList": [
      {
        "zh": "对于部分高考名校，我持中立态度。",
        "py": "Duìyú bùfen gāokǎo míngxiào, wǒ chí zhōnglì tàidu.",
        "vn": "Đối với một số trường cấp ba “lò luyện thi” danh tiếng, tôi giữ thái độ trung lập."
      },
      {
        "zh": "调查显示，44%的受访者认为数字货币利大于弊，其他人持相反观点。",
        "py": "Diàochá xiǎnshì, 44% de shòufǎngzhě rènwéi shùzì huòbì lì dàyú bì, qítā rén chí xiāngfǎn guāndiǎn.",
        "vn": "Khảo sát cho thấy 44% người được hỏi cho rằng tiền kỹ thuật số lợi nhiều hơn hại, những người còn lại có quan điểm ngược lại."
      },
      {
        "zh": "老板答应下月给我们双倍的薪水，可我们对他的承诺持怀疑态度。",
        "py": "Lǎobǎn dāying xià yuè gěi wǒmen shuāngbèi de xīnshui, kě wǒmen duì tā de chéngnuò chí huáiyí tàidu.",
        "vn": "Sếp hứa tháng sau trả lương gấp đôi, nhưng chúng tôi vẫn hoài nghi về lời hứa của ông ấy."
      }
    ],
    "colloFull": [
      {
        "zh": "持中立态度",
        "py": "chí zhōnglì tàidu",
        "vn": "giữ thái độ trung lập"
      },
      {
        "zh": "持反对态度",
        "py": "chí fǎnduì tàidu",
        "vn": "giữ thái độ phản đối"
      },
      {
        "zh": "持相反观点",
        "py": "chí xiāngfǎn guāndiǎn",
        "vn": "có quan điểm ngược lại"
      },
      {
        "zh": "持一致立场",
        "py": "chí yízhì lìchǎng",
        "vn": "giữ lập trường thống nhất"
      },
      {
        "zh": "持不同政见者",
        "py": "chí bùtóng zhèng jiàn zhě",
        "vn": "người có chính kiến khác"
      }
    ],
    "patterns": [
      {
        "s": "(对 + N) + 持 + ……态度／观点／立场",
        "m": "giữ thái độ / quan điểm … (đối với N) — văn viết"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Về việc bỏ kỳ thi đại học, phần lớn phụ huynh có thái độ phản đối.",
        "answer": "对于取消高考，大多数家长持反对态度。",
        "answerPy": "Duìyú qǔxiāo gāokǎo, dàduōshù jiāzhǎng chí fǎnduì tàidu.",
        "note": "对于…… đặt đầu câu nêu đối tượng; 持反对态度.",
        "pair": "对于……"
      },
      {
        "promptLang": "vi",
        "prompt": "Về vấn đề này, hai công ty giữ lập trường thống nhất.",
        "answer": "在这个问题上，两家公司持一致立场。",
        "answerPy": "Zài zhège wèntí shàng, liǎng jiā gōngsī chí yízhì lìchǎng.",
        "note": "在……问题上 = về vấn đề…",
        "pair": "在……上"
      }
    ]
  },
  {
    "n": 17,
    "zh": "中立",
    "py": "zhōnglì",
    "pos": "Tính từ",
    "vn": "trung lập",
    "hv": "trung lập",
    "em": "🏳️",
    "lesson": 1,
    "explain": [
      "Đứng giữa hai bên đối lập, không nghiêng về bên nào (处于对立的双方中间，不倾向于任何一方): 中立国 (nước trung lập), 保持中立.",
      "Trùng Hán Việt “trung lập” — dễ nhớ. Hay đi: 持／保持中立, 中立态度, 中立的立场."
    ],
    "usage": "保持中立, 中立态度, 中立立场, 中立国",
    "collo": [
      "保持中立",
      "中立态度",
      "中立国",
      "中立立场"
    ],
    "ex_zh": "我持中立态度，不一定赞赏，但是也不便于直接批评。",
    "ex_py": "Wǒ chí zhōnglì tàidu, bù yídìng zànshǎng, dànshì yě bú biànyú zhíjiē pīpíng.",
    "ex_vn": "Tôi giữ thái độ trung lập, không hẳn là khen, nhưng cũng không tiện phê bình thẳng.",
    "exList": [
      {
        "zh": "我持中立态度，不一定赞赏，但是也不便于直接批评。",
        "py": "Wǒ chí zhōnglì tàidu, bù yídìng zànshǎng, dànshì yě bú biànyú zhíjiē pīpíng.",
        "vn": "Tôi giữ thái độ trung lập, không hẳn là khen, nhưng cũng không tiện phê bình thẳng."
      },
      {
        "zh": "两个朋友吵架时，我最好保持中立，谁也不帮。",
        "py": "Liǎng ge péngyou chǎojià shí, wǒ zuìhǎo bǎochí zhōnglì, shuí yě bù bāng.",
        "vn": "Khi hai người bạn cãi nhau, tốt nhất là tôi giữ trung lập, không bênh ai cả."
      },
      {
        "zh": "作为裁判，他必须站在中立的立场上。",
        "py": "Zuòwéi cáipàn, tā bìxū zhàn zài zhōnglì de lìchǎng shàng.",
        "vn": "Là trọng tài, anh ấy bắt buộc phải đứng ở lập trường trung lập."
      }
    ],
    "colloFull": [
      {
        "zh": "保持中立",
        "py": "bǎochí zhōnglì",
        "vn": "giữ trung lập"
      },
      {
        "zh": "中立态度",
        "py": "zhōnglì tàidu",
        "vn": "thái độ trung lập"
      },
      {
        "zh": "中立国",
        "py": "zhōnglì guó",
        "vn": "nước trung lập"
      },
      {
        "zh": "中立立场",
        "py": "zhōnglì lìchǎng",
        "vn": "lập trường trung lập"
      }
    ],
    "patterns": [
      {
        "s": "(在……问题上) 保持中立",
        "m": "giữ trung lập (về vấn đề…)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chuyện riêng giữa hai vợ chồng họ, người ngoài tốt nhất nên giữ trung lập.",
        "answer": "对于他们夫妻之间的事，外人最好保持中立。",
        "answerPy": "Duìyú tāmen fūqī zhījiān de shì, wài rén zuìhǎo bǎochí zhōnglì.",
        "note": "之间 = giữa; 最好 = tốt nhất là.",
        "pair": "最好"
      },
      {
        "promptLang": "vi",
        "prompt": "Bài báo này viết rất khách quan, lập trường của tác giả khá trung lập.",
        "answer": "这篇报道写得很客观，作者的立场比较中立。",
        "answerPy": "Zhè piān bàodào xiě de hěn kèguān, zuòzhě de lìchǎng bǐjiào zhōnglì.",
        "note": "写得很客观: bổ ngữ trạng thái.",
        "pair": "V得……"
      }
    ]
  },
  {
    "n": 18,
    "zh": "赞赏",
    "py": "zànshǎng",
    "pos": "Động từ",
    "vn": "tán thưởng, khen ngợi, đánh giá cao",
    "hv": "tán thưởng",
    "em": "👏",
    "lesson": 1,
    "explain": [
      "Khen ngợi và thưởng thức (赞美欣赏) — mạnh và trang trọng hơn 夸 / 表扬; thường dùng khi người trên đánh giá cao người dưới, hoặc khán giả đánh giá cao tác phẩm.",
      "Còn làm danh từ: 得到赞赏, 赢得一致赞赏, 赞赏的目光. Trùng Hán Việt “tán thưởng”."
    ],
    "usage": "得到／赢得赞赏, 赞赏的目光, 对……表示赞赏, 很赞赏他的做法",
    "collo": [
      "得到赞赏",
      "赢得赞赏",
      "赞赏的目光",
      "表示赞赏"
    ],
    "ex_zh": "不一定赞赏，但是也不便于直接批评。",
    "ex_py": "Bù yídìng zànshǎng, dànshì yě bú biànyú zhíjiē pīpíng.",
    "ex_vn": "không hẳn là khen ngợi, nhưng cũng không tiện phê bình thẳng.",
    "exList": [
      {
        "zh": "不一定赞赏，但是也不便于直接批评。",
        "py": "Bù yídìng zànshǎng, dànshì yě bú biànyú zhíjiē pīpíng.",
        "vn": "không hẳn là khen ngợi, nhưng cũng không tiện phê bình thẳng."
      },
      {
        "zh": "老师用赞赏的目光看着他，他心里别提多高兴了。",
        "py": "Lǎoshī yòng zànshǎng de mùguāng kànzhe tā, tā xīnli biétí duō gāoxìng le.",
        "vn": "Thầy giáo nhìn cậu bằng ánh mắt tán thưởng, trong lòng cậu vui khỏi phải nói."
      },
      {
        "zh": "经理很赞赏她解决问题的能力，决定让她负责这个项目。",
        "py": "Jīnglǐ hěn zànshǎng tā jiějué wèntí de nénglì, juédìng ràng tā fùzé zhège xiàngmù.",
        "vn": "Giám đốc rất đánh giá cao khả năng giải quyết vấn đề của cô ấy, quyết định giao cho cô phụ trách dự án này."
      }
    ],
    "colloFull": [
      {
        "zh": "得到赞赏",
        "py": "dédào zànshǎng",
        "vn": "được khen ngợi"
      },
      {
        "zh": "赢得一致赞赏",
        "py": "yíngdé yízhì zànshǎng",
        "vn": "được mọi người tán thưởng"
      },
      {
        "zh": "赞赏的目光",
        "py": "zànshǎng de mùguāng",
        "vn": "ánh mắt tán thưởng"
      },
      {
        "zh": "对……表示赞赏",
        "py": "duì…… biǎoshì zànshǎng",
        "vn": "bày tỏ sự đánh giá cao với…"
      }
    ],
    "patterns": [
      {
        "s": "A 赢得／得到 + B 的赞赏",
        "m": "A được B đánh giá cao"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cách làm dũng cảm của anh ấy được mọi người đánh giá cao.",
        "answer": "他勇敢的做法得到了大家的赞赏。",
        "answerPy": "Tā yǒnggǎn de zuòfǎ dédào le dàjiā de zànshǎng.",
        "note": "得到 + ……的赞赏.",
        "pair": "得到……的赞赏"
      },
      {
        "promptLang": "vi",
        "prompt": "Tuy không đồng ý với quan điểm của cô ấy, nhưng tôi rất quý sự thẳng thắn của cô.",
        "answer": "虽然不同意她的观点，但我很赞赏她的坦率。",
        "answerPy": "Suīrán bù tóngyì tā de guāndiǎn, dàn wǒ hěn zànshǎng tā de tǎnshuài.",
        "note": "虽然……但……; 坦率 = thẳng thắn.",
        "pair": "虽然……但……"
      }
    ]
  },
  {
    "n": 19,
    "zh": "官家子弟",
    "py": "guānjiā zǐdì",
    "pos": "Cụm danh từ",
    "vn": "con nhà quan",
    "hv": "quan gia tử đệ",
    "em": "🏛️",
    "lesson": 1,
    "explain": [
      "Con cái của những người làm quan to, nắm nhiều quyền lực (父母官职高、权力较大的子女). Còn gọi 官二代.",
      "Cách nói hơi văn vẻ, gặp trong văn bình luận xã hội, thường hàm ý phê phán việc dựa vào quyền thế của cha mẹ. Cấu tạo: 官家 (nhà quan) + 子弟 (con em)."
    ],
    "usage": "官家子弟、富家子弟 hay đi thành cặp; 官家子弟 = 官二代 (từ mở rộng *)",
    "collo": [
      "官家子弟",
      "官二代",
      "出身官家",
      "官家子弟和富家子弟"
    ],
    "ex_zh": "很多官家子弟、富家子弟费尽心机找人把孩子送到竞争门槛较高的高考名校。",
    "ex_py": "Hěn duō guānjiā zǐdì, fùjiā zǐdì fèijìn-xīnjī zhǎo rén bǎ háizi sòngdào jìngzhēng ménkǎn jiào gāo de gāokǎo míngxiào.",
    "ex_vn": "Nhiều người con nhà quan, con nhà giàu tìm mọi cách nhờ vả để đưa con mình vào những trường cấp ba danh tiếng có ngưỡng cạnh tranh cao.",
    "exList": [
      {
        "zh": "很多官家子弟、富家子弟费尽心机找人把孩子送到竞争门槛较高的高考名校。",
        "py": "Hěn duō guānjiā zǐdì, fùjiā zǐdì fèijìn-xīnjī zhǎo rén bǎ háizi sòngdào jìngzhēng ménkǎn jiào gāo de gāokǎo míngxiào.",
        "vn": "Nhiều người con nhà quan, con nhà giàu tìm mọi cách nhờ vả để đưa con mình vào những trường cấp ba danh tiếng có ngưỡng cạnh tranh cao."
      },
      {
        "zh": "在古代，能读书的大多是官家子弟。",
        "py": "Zài gǔdài, néng dúshū de dàduō shì guānjiā zǐdì.",
        "vn": "Thời xưa, người được đi học phần lớn là con nhà quan."
      },
      {
        "zh": "那所学校里官家子弟不少，可校长对谁都一视同仁。",
        "py": "Nà suǒ xuéxiào lǐ guānjiā zǐdì bùshǎo, kě xiàozhǎng duì shuí dōu yíshì-tóngrén.",
        "vn": "Trường đó có không ít con nhà quan, nhưng thầy hiệu trưởng đối xử với ai cũng như nhau."
      }
    ],
    "colloFull": [
      {
        "zh": "官家子弟",
        "py": "guānjiā zǐdì",
        "vn": "con nhà quan"
      },
      {
        "zh": "官二代",
        "py": "guān'èrdài",
        "vn": "con nhà quan (cách nói báo chí)"
      },
      {
        "zh": "出身官家",
        "py": "chūshēn guān jiā",
        "vn": "xuất thân nhà quan"
      },
      {
        "zh": "官家子弟和富家子弟",
        "py": "guānjiā zǐdì hé fùjiā zǐdì",
        "vn": "con nhà quan và con nhà giàu"
      }
    ],
    "patterns": [
      {
        "s": "官家子弟 = 官二代; 富家子弟 = 富二代",
        "m": "cách nói văn vẻ ↔ cách nói báo chí hiện đại"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Không phải con nhà quan nào cũng dựa vào bố mẹ.",
        "answer": "并不是所有的官家子弟都靠父母。",
        "answerPy": "Bìng bú shì suǒyǒu de guānjiā zǐdì dōu kào fùmǔ.",
        "note": "并不是所有的……都…… = không phải… nào cũng….",
        "pair": "并不是所有的……都……"
      },
      {
        "promptLang": "vi",
        "prompt": "Cậu ta lúc nào cũng sợ người khác biết mình là con nhà quan.",
        "answer": "他总是怕别人知道自己是官家子弟。",
        "answerPy": "Tā zǒngshì pà biérén zhīdao zìjǐ shì guānjiā zǐdì.",
        "note": "怕 + mệnh đề = sợ (rằng)….",
        "pair": "怕……"
      }
    ]
  },
  {
    "n": 20,
    "zh": "富家子弟",
    "py": "fùjiā zǐdì",
    "pos": "Cụm danh từ",
    "vn": "con nhà giàu",
    "hv": "phú gia tử đệ",
    "em": "💎",
    "lesson": 1,
    "explain": [
      "Con cái của gia đình có nhiều của cải (父母拥有大量财富的子女) — nghĩa như 富二代 nhưng là cách nói truyền thống, văn vẻ hơn.",
      "Đối nghĩa: 寒门子弟 (con nhà nghèo). Văn bình luận hay đặt 富家子弟 cạnh 寒门子弟 để so sánh cơ hội giáo dục."
    ],
    "usage": "富家子弟 ↔ 寒门子弟; 一个富家子弟 (từ mở rộng *)",
    "collo": [
      "富家子弟",
      "寒门子弟",
      "富家子弟出身",
      "不像富家子弟"
    ],
    "ex_zh": "很多官家子弟、富家子弟费尽心机找人把孩子送到竞争门槛较高的高考名校。",
    "ex_py": "Hěn duō guānjiā zǐdì, fùjiā zǐdì fèijìn-xīnjī zhǎo rén bǎ háizi sòngdào jìngzhēng ménkǎn jiào gāo de gāokǎo míngxiào.",
    "ex_vn": "Nhiều người con nhà quan, con nhà giàu tìm mọi cách nhờ vả để đưa con vào những trường cấp ba danh tiếng có ngưỡng cạnh tranh cao.",
    "exList": [
      {
        "zh": "很多官家子弟、富家子弟费尽心机找人把孩子送到竞争门槛较高的高考名校。",
        "py": "Hěn duō guānjiā zǐdì, fùjiā zǐdì fèijìn-xīnjī zhǎo rén bǎ háizi sòngdào jìngzhēng ménkǎn jiào gāo de gāokǎo míngxiào.",
        "vn": "Nhiều người con nhà quan, con nhà giàu tìm mọi cách nhờ vả để đưa con vào những trường cấp ba danh tiếng có ngưỡng cạnh tranh cao."
      },
      {
        "zh": "他虽是富家子弟，生活却十分节俭。",
        "py": "Tā suī shì fùjiā zǐdì, shēnghuó què shífēn jiéjiǎn.",
        "vn": "Anh ấy tuy là con nhà giàu nhưng sống rất tiết kiệm."
      },
      {
        "zh": "在这部小说里，一个富家子弟爱上了一个穷人家的女孩。",
        "py": "Zài zhè bù xiǎoshuō lǐ, yí ge fùjiā zǐdì àishàng le yí ge qióng rénjiā de nǚhái.",
        "vn": "Trong cuốn tiểu thuyết này, một cậu ấm nhà giàu đem lòng yêu cô gái nhà nghèo."
      }
    ],
    "colloFull": [
      {
        "zh": "富家子弟",
        "py": "fùjiā zǐdì",
        "vn": "con nhà giàu"
      },
      {
        "zh": "寒门子弟",
        "py": "hánmén zǐdì",
        "vn": "con nhà nghèo"
      },
      {
        "zh": "富家子弟出身",
        "py": "fùjiā zǐdì chūshēn",
        "vn": "xuất thân con nhà giàu"
      },
      {
        "zh": "不像富家子弟",
        "py": "bú xiàng fùjiā zǐdì",
        "vn": "không giống con nhà giàu"
      }
    ],
    "patterns": [
      {
        "s": "富家子弟 ↔ 寒门子弟",
        "m": "cặp đối lập giàu – nghèo"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nhìn cách ăn mặc giản dị của cậu ấy, chẳng ai nghĩ cậu là con nhà giàu.",
        "answer": "看他穿得那么朴素，谁也想不到他是富家子弟。",
        "answerPy": "Kàn tā chuān de nàme pǔsù, shuí yě xiǎngbudào tā shì fùjiā zǐdì.",
        "note": "谁也想不到 = chẳng ai ngờ.",
        "pair": "谁也……"
      },
      {
        "promptLang": "vi",
        "prompt": "Con nhà giàu cũng có nỗi phiền muộn riêng.",
        "answer": "富家子弟也有自己的烦恼。",
        "answerPy": "Fùjiā zǐdì yě yǒu zìjǐ de fánnǎo.",
        "note": "也有自己的…… = cũng có… riêng.",
        "pair": "也有……"
      }
    ]
  },
  {
    "n": 21,
    "zh": "子弟",
    "py": "zǐdì",
    "pos": "Danh từ",
    "vn": "con em; lớp hậu bối",
    "hv": "tử đệ",
    "em": "👦",
    "lesson": 1,
    "explain": [
      "Lớp hậu bối trẻ tuổi (年轻的后辈): con em của một nhóm người — 职工子弟 (con em công nhân viên), 干部子弟 (con em cán bộ), 农家子弟 (con nhà nông).",
      "Thường đứng sau danh từ chỉ nhóm người / gia đình để nói “con em của…”. Tiếng Việt có đúng cụm “con em” (con em cán bộ, con em công nhân)."
    ],
    "usage": "N + 子弟: 职工子弟, 干部子弟, 农家子弟, 寒门子弟",
    "collo": [
      "职工子弟",
      "干部子弟",
      "农家子弟",
      "寒门子弟"
    ],
    "ex_zh": "很多官家子弟、富家子弟费尽心机找人把孩子送到竞争门槛较高的高考名校。",
    "ex_py": "Hěn duō guānjiā zǐdì, fùjiā zǐdì fèijìn-xīnjī zhǎo rén bǎ háizi sòngdào jìngzhēng ménkǎn jiào gāo de gāokǎo míngxiào.",
    "ex_vn": "Nhiều người con nhà quan, con nhà giàu tìm mọi cách đưa con vào những trường danh tiếng có ngưỡng cạnh tranh cao.",
    "exList": [
      {
        "zh": "很多官家子弟、富家子弟费尽心机找人把孩子送到竞争门槛较高的高考名校。",
        "py": "Hěn duō guānjiā zǐdì, fùjiā zǐdì fèijìn-xīnjī zhǎo rén bǎ háizi sòngdào jìngzhēng ménkǎn jiào gāo de gāokǎo míngxiào.",
        "vn": "Nhiều người con nhà quan, con nhà giàu tìm mọi cách đưa con vào những trường danh tiếng có ngưỡng cạnh tranh cao."
      },
      {
        "zh": "这所学校最早是为铁路职工子弟开办的。",
        "py": "Zhè suǒ xuéxiào zuì zǎo shì wèi tiělù zhígōng zǐdì kāibàn de.",
        "vn": "Ngôi trường này ban đầu được mở cho con em công nhân viên ngành đường sắt."
      },
      {
        "zh": "作为农家子弟，他比谁都明白读书的不容易。",
        "py": "Zuòwéi nóngjiā zǐdì, tā bǐ shuí dōu míngbai dúshū de bù róngyì.",
        "vn": "Là con nhà nông, anh ấy hiểu hơn ai hết việc học hành chẳng dễ dàng gì."
      }
    ],
    "colloFull": [
      {
        "zh": "职工子弟",
        "py": "zhígōng zǐdì",
        "vn": "con em công nhân viên"
      },
      {
        "zh": "干部子弟",
        "py": "gànbù zǐdì",
        "vn": "con em cán bộ"
      },
      {
        "zh": "农家子弟",
        "py": "nóngjiā zǐdì",
        "vn": "con nhà nông"
      },
      {
        "zh": "寒门子弟",
        "py": "hánmén zǐdì",
        "vn": "con em nhà nghèo"
      }
    ],
    "patterns": [
      {
        "s": "N (nhóm người) + 子弟",
        "m": "con em của nhóm người đó"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trường này ưu tiên nhận con em nhân viên của công ty.",
        "answer": "这所学校优先招收本公司的职工子弟。",
        "answerPy": "Zhè suǒ xuéxiào yōuxiān zhāoshōu běn gōngsī de zhígōng zǐdì.",
        "note": "优先 + V = ưu tiên làm gì.",
        "pair": "优先"
      },
      {
        "promptLang": "vi",
        "prompt": "Nhiều con em nhà nông nhờ thi đại học mà ra được thành phố.",
        "answer": "很多农家子弟靠高考走进了城市。",
        "answerPy": "Hěn duō nóngjiā zǐdì kào gāokǎo zǒujìn le chéngshì.",
        "note": "靠 + N = nhờ vào.",
        "pair": "靠……"
      }
    ]
  },
  {
    "n": 22,
    "zh": "门槛",
    "py": "ménkǎn",
    "pos": "Danh từ",
    "vn": "ngưỡng cửa; (bóng) ngưỡng, điều kiện đầu vào",
    "hv": "môn hạm",
    "em": "🚪",
    "lesson": 1,
    "explain": [
      "Nghĩa gốc: thanh ngang ở chân cửa (ngưỡng cửa). Nghĩa bóng trong bài: tiêu chuẩn, điều kiện để bước vào một phạm vi nào đó (比喻进入某范围的标准或条件).",
      "Đi với 高 / 低 / 设置 / 降低 / 没有: 门槛高 (khó vào), 降低门槛 (hạ tiêu chuẩn đầu vào). Tiếng Việt cũng nói “ngưỡng”, “rào cản gia nhập”."
    ],
    "usage": "门槛高／低, 设置门槛, 降低门槛, 没有门槛, 入学门槛, 竞争门槛",
    "collo": [
      "门槛高",
      "降低门槛",
      "设置门槛",
      "没有门槛"
    ],
    "ex_zh": "很多官家子弟、富家子弟费尽心机找人把孩子送到竞争门槛较高的高考名校。",
    "ex_py": "Hěn duō guānjiā zǐdì, fùjiā zǐdì fèijìn-xīnjī zhǎo rén bǎ háizi sòngdào jìngzhēng ménkǎn jiào gāo de gāokǎo míngxiào.",
    "ex_vn": "Nhiều người con nhà quan, con nhà giàu tìm mọi cách đưa con vào những trường danh tiếng có ngưỡng cạnh tranh khá cao.",
    "exList": [
      {
        "zh": "很多官家子弟、富家子弟费尽心机找人把孩子送到竞争门槛较高的高考名校。",
        "py": "Hěn duō guānjiā zǐdì, fùjiā zǐdì fèijìn-xīnjī zhǎo rén bǎ háizi sòngdào jìngzhēng ménkǎn jiào gāo de gāokǎo míngxiào.",
        "vn": "Nhiều người con nhà quan, con nhà giàu tìm mọi cách đưa con vào những trường danh tiếng có ngưỡng cạnh tranh khá cao."
      },
      {
        "zh": "这个专业的门槛还是比较高的，报名考生需具备HSK六级考试成绩合格证书。",
        "py": "Zhège zhuānyè de ménkǎn háishi bǐjiào gāo de, bàomíng kǎoshēng xū jùbèi HSK liù jí kǎoshì chéngjì hégé zhèngshū.",
        "vn": "Ngưỡng đầu vào của ngành này khá cao, thí sinh đăng ký phải có chứng chỉ HSK 6 đạt yêu cầu."
      },
      {
        "zh": "政府为了鼓励毕业生创业，降低了中小企业注册的门槛。",
        "py": "Zhèngfǔ wèile gǔlì bìyèshēng chuàngyè, jiàngdī le zhōng xiǎo qǐyè zhùcè de ménkǎn.",
        "vn": "Để khuyến khích sinh viên tốt nghiệp khởi nghiệp, chính phủ đã hạ thấp điều kiện đăng ký doanh nghiệp vừa và nhỏ."
      }
    ],
    "colloFull": [
      {
        "zh": "门槛高",
        "py": "ménkǎn gāo",
        "vn": "ngưỡng cao, khó vào"
      },
      {
        "zh": "门槛低",
        "py": "ménkǎn dī",
        "vn": "ngưỡng thấp, dễ vào"
      },
      {
        "zh": "降低门槛",
        "py": "jiàngdī ménkǎn",
        "vn": "hạ ngưỡng"
      },
      {
        "zh": "设置门槛",
        "py": "shèzhì ménkǎn",
        "vn": "đặt ra rào cản"
      },
      {
        "zh": "没有门槛",
        "py": "méiyǒu ménkǎn",
        "vn": "không có điều kiện đầu vào"
      }
    ],
    "patterns": [
      {
        "s": "(行业／学校／专业) 的门槛 + 高／低",
        "m": "ngưỡng gia nhập của… cao / thấp"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nghề này trông thì không có ngưỡng gia nhập, thật ra muốn làm giỏi rất khó.",
        "answer": "这个行业看起来没有门槛，其实想做好很难。",
        "answerPy": "Zhège hángyè kànqǐlai méiyǒu ménkǎn, qíshí xiǎng zuòhǎo hěn nán.",
        "note": "看起来……，其实…… = trông thì…, thật ra….",
        "pair": "看起来……，其实……"
      },
      {
        "promptLang": "vi",
        "prompt": "Có người cho rằng ngưỡng của trường danh tiếng quá cao, con nhà nghèo khó mà vào được.",
        "answer": "有人认为名校的门槛太高，寒门孩子很难进去。",
        "answerPy": "Yǒurén rènwéi míngxiào de ménkǎn tài gāo, hánmén háizi hěn nán jìnqu.",
        "note": "很难 + V = khó mà.",
        "pair": "很难……"
      }
    ]
  },
  {
    "n": 23,
    "zh": "并非",
    "py": "bìngfēi",
    "pos": "Động từ",
    "vn": "hoàn toàn không phải, đâu phải",
    "hv": "tịnh phi",
    "em": "❌",
    "lesson": 1,
    "explain": [
      "= 并不是: “hoàn toàn không phải, thật ra không phải”. 并 nhấn mạnh phủ định, dùng để bác bỏ một suy nghĩ, cách hiểu thông thường. Sắc thái VĂN VIẾT.",
      "Sau 并非 là danh từ, cụm từ hoặc mệnh đề: 并非如此 (không hẳn như vậy), 并非易事 (không phải việc dễ), 并非人人都……. Khẩu ngữ nói 并不是 / 不是."
    ],
    "usage": "并非如此, 并非易事, 并非偶然, 并非人人都……, A 并非 B，而是 C",
    "collo": [
      "并非如此",
      "并非易事",
      "并非偶然",
      "并非人人"
    ],
    "ex_zh": "然而毛坦厂中学并非如此。",
    "ex_py": "Rán'ér Máotǎnchǎng zhōngxué bìngfēi rúcǐ.",
    "ex_vn": "Thế nhưng trường trung học Mao Thản Xưởng hoàn toàn không như vậy.",
    "exList": [
      {
        "zh": "然而毛坦厂中学并非如此。",
        "py": "Rán'ér Máotǎnchǎng zhōngxué bìngfēi rúcǐ.",
        "vn": "Thế nhưng trường trung học Mao Thản Xưởng hoàn toàn không như vậy."
      },
      {
        "zh": "学好一门外语并非易事，需要长期坚持。",
        "py": "Xuéhǎo yì mén wàiyǔ bìngfēi yìshì, xūyào chángqī jiānchí.",
        "vn": "Học giỏi một ngoại ngữ không phải chuyện dễ, cần kiên trì lâu dài."
      },
      {
        "zh": "他能取得今天的成绩并非偶然，而是多年努力的结果。",
        "py": "Tā néng qǔdé jīntiān de chéngjì bìngfēi ǒurán, érshì duō nián nǔlì de jiéguǒ.",
        "vn": "Anh ấy có được thành tích hôm nay không phải ngẫu nhiên, mà là kết quả của bao năm nỗ lực."
      }
    ],
    "colloFull": [
      {
        "zh": "并非如此",
        "py": "bìngfēi rúcǐ",
        "vn": "hoàn toàn không như vậy"
      },
      {
        "zh": "并非易事",
        "py": "bìngfēi yìshì",
        "vn": "không phải chuyện dễ"
      },
      {
        "zh": "并非偶然",
        "py": "bìngfēi ǒurán",
        "vn": "không phải ngẫu nhiên"
      },
      {
        "zh": "并非人人都……",
        "py": "bìngfēi rénrén dōu……",
        "vn": "không phải ai cũng…"
      }
    ],
    "patterns": [
      {
        "s": "A 并非 B，而是 C",
        "m": "A không phải là B, mà là C"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tiền không phải là tất cả, sức khoẻ mới là quan trọng nhất.",
        "answer": "金钱并非一切，健康才是最重要的。",
        "answerPy": "Jīnqián bìngfēi yíqiè, jiànkāng cái shì zuì zhòngyào de.",
        "note": "……才是…… nhấn mạnh cái mới thật sự quan trọng.",
        "pair": "……才是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Không phải ai cũng hợp với việc đi du học.",
        "answer": "并非人人都适合出国留学。",
        "answerPy": "Bìngfēi rénrén dōu shìhé chūguó liúxué.",
        "note": "并非人人都 + V.",
        "pair": "并非人人都……"
      }
    ]
  },
  {
    "n": 24,
    "zh": "柳树",
    "py": "liǔshù",
    "pos": "Danh từ",
    "vn": "cây liễu",
    "hv": "liễu thụ",
    "em": "🌳",
    "lesson": 1,
    "explain": [
      "Tên một loài cây (一种树木的名称): cây liễu, cành mềm rủ xuống, hay trồng ven hồ, ven sông.",
      "Trong bài, cây liễu trăm tuổi ngoài tường trường Mao Thản Xưởng được phụ huynh coi là “cây thần” (神树), thắp hương cầu con thi đỗ. Thơ văn Trung Quốc hay dùng 柳 để nói chuyện chia ly, lưu luyến."
    ],
    "usage": "一棵柳树, 柳树发芽, 柳树枝, 河边的柳树",
    "collo": [
      "一棵柳树",
      "河边的柳树",
      "柳树发芽",
      "柳树枝"
    ],
    "ex_zh": "把院墙外柳树当神树祭拜的，都不是富裕的父母。",
    "ex_py": "Bǎ yuànqiáng wài liǔshù dāng shénshù jìbài de, dōu bú shì fùyù de fùmǔ.",
    "ex_vn": "Những người coi cây liễu ngoài tường trường là cây thần mà vái lạy, đều không phải những bậc cha mẹ giàu có.",
    "exList": [
      {
        "zh": "把院墙外柳树当神树祭拜的，都不是富裕的父母。",
        "py": "Bǎ yuànqiáng wài liǔshù dāng shénshù jìbài de, dōu bú shì fùyù de fùmǔ.",
        "vn": "Những người coi cây liễu ngoài tường trường là cây thần mà vái lạy, đều không phải những bậc cha mẹ giàu có."
      },
      {
        "zh": "春天到了，河边的柳树都发芽了。",
        "py": "Chūntiān dào le, hébiān de liǔshù dōu fāyá le.",
        "vn": "Mùa xuân đến, những cây liễu bên bờ sông đều đã nảy mầm."
      },
      {
        "zh": "这棵柳树据说已经有一百多年了。",
        "py": "Zhè kē liǔshù jùshuō yǐjīng yǒu yìbǎi duō nián le.",
        "vn": "Nghe nói cây liễu này đã hơn trăm tuổi."
      }
    ],
    "colloFull": [
      {
        "zh": "一棵柳树",
        "py": "yì kē liǔshù",
        "vn": "một cây liễu"
      },
      {
        "zh": "河边的柳树",
        "py": "hébiān de liǔshù",
        "vn": "liễu ven sông"
      },
      {
        "zh": "柳树发芽",
        "py": "liǔshù fāyá",
        "vn": "liễu đâm chồi"
      },
      {
        "zh": "柳树枝",
        "py": "liǔshù zhī",
        "vn": "cành liễu"
      }
    ],
    "patterns": [
      {
        "s": "一棵 + 树",
        "m": "lượng từ của cây là 棵"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trước cửa nhà ông bà tôi có hai cây liễu, mùa hè tụi nhỏ hay hóng mát dưới gốc.",
        "answer": "爷爷奶奶家门前有两棵柳树，夏天孩子们常在树下乘凉。",
        "answerPy": "Yéye nǎinai jiā mén qián yǒu liǎng kē liǔshù, xiàtiān háizimen cháng zài shù xià chéngliáng.",
        "note": "乘凉 = hóng mát.",
        "pair": "……有……"
      },
      {
        "promptLang": "vi",
        "prompt": "Cây liễu này bị phụ huynh coi như “cây thần”.",
        "answer": "这棵柳树被家长们当成了“神树”。",
        "answerPy": "Zhè kē liǔshù bèi jiāzhǎng men dàngchéng le “shénshù”.",
        "note": "被……当成…… = bị / được… coi như….",
        "pair": "被……当成……"
      }
    ]
  },
  {
    "n": 25,
    "zh": "祭拜",
    "py": "jìbài",
    "pos": "Động từ",
    "vn": "cúng bái, tế lễ",
    "hv": "tế bái",
    "em": "🕯️",
    "lesson": 1,
    "explain": [
      "Cúng tế và lễ bái (祭祀礼拜) — thắp hương, dâng lễ trước tổ tiên, thần linh để tưởng nhớ hoặc cầu xin.",
      "Hay đi: 祭拜祖先 (cúng tổ tiên), 烧香祭拜 (thắp hương cúng bái). Từ văn viết, trang trọng."
    ],
    "usage": "祭拜祖先, 烧香祭拜, 把……当……祭拜 (từ mở rộng *)",
    "collo": [
      "祭拜祖先",
      "烧香祭拜",
      "祭拜神树",
      "前来祭拜"
    ],
    "ex_zh": "把院墙外柳树当神树祭拜的，都不是富裕的父母。",
    "ex_py": "Bǎ yuànqiáng wài liǔshù dāng shénshù jìbài de, dōu bú shì fùyù de fùmǔ.",
    "ex_vn": "Những người coi cây liễu ngoài tường trường là cây thần mà cúng bái, đều không phải những bậc cha mẹ giàu có.",
    "exList": [
      {
        "zh": "把院墙外柳树当神树祭拜的，都不是富裕的父母。",
        "py": "Bǎ yuànqiáng wài liǔshù dāng shénshù jìbài de, dōu bú shì fùyù de fùmǔ.",
        "vn": "Những người coi cây liễu ngoài tường trường là cây thần mà cúng bái, đều không phải những bậc cha mẹ giàu có."
      },
      {
        "zh": "清明节那天，很多人回老家祭拜祖先。",
        "py": "Qīngmíng jié nàtiān, hěn duō rén huí lǎojiā jìbài zǔxiān.",
        "vn": "Vào ngày Thanh minh, rất nhiều người về quê cúng bái tổ tiên."
      },
      {
        "zh": "每到高考前，总有家长隔着围墙烧香祭拜。",
        "py": "Měi dào gāokǎo qián, zǒng yǒu jiāzhǎng gé zhe wéiqiáng shāoxiāng jìbài.",
        "vn": "Cứ đến trước kỳ thi đại học, lại có phụ huynh đứng ngoài tường rào thắp hương vái lạy."
      }
    ],
    "colloFull": [
      {
        "zh": "祭拜祖先",
        "py": "jìbài zǔxiān",
        "vn": "cúng tổ tiên"
      },
      {
        "zh": "烧香祭拜",
        "py": "shāoxiāng jìbài",
        "vn": "thắp hương cúng bái"
      },
      {
        "zh": "祭拜神树",
        "py": "jìbài shénshù",
        "vn": "cúng cây thần"
      },
      {
        "zh": "前来祭拜",
        "py": "qiánlái jìbài",
        "vn": "đến viếng, cúng bái"
      }
    ],
    "patterns": [
      {
        "s": "把 A 当 B 祭拜",
        "m": "coi A là B mà cúng bái"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Ở Việt Nam, cứ đến Tết là nhà nhà đều cúng tổ tiên.",
        "answer": "在越南，每到春节家家户户都要祭拜祖先。",
        "answerPy": "Zài Yuènán, měi dào Chūnjié jiājiāhùhù dōu yào jìbài zǔxiān.",
        "note": "每到……都要……; 家家户户 = nhà nhà.",
        "pair": "每到……都……"
      },
      {
        "promptLang": "vi",
        "prompt": "Họ tin rằng cúng cây cổ thụ này có thể giúp con thi đỗ đại học.",
        "answer": "他们相信祭拜这棵老树能让孩子考上大学。",
        "answerPy": "Tāmen xiāngxìn jìbài zhè kē lǎo shù néng ràng háizi kǎoshàng dàxué.",
        "note": "相信 + mệnh đề; 让 + người + V.",
        "pair": "让……"
      }
    ]
  },
  {
    "n": 26,
    "zh": "富裕",
    "py": "fùyù",
    "pos": "Tính từ",
    "vn": "giàu có, sung túc",
    "hv": "phú dụ",
    "em": "🏡",
    "lesson": 1,
    "explain": [
      "Điều kiện kinh tế khá tốt, tiền của đầy đủ (经济条件较好，钱财充足). Dùng cho gia đình, người dân, địa phương, đất nước: 富裕人家, 生活富裕, 富裕地区.",
      "Khác 富有: 富有 thiên về “có nhiều” (cả nghĩa trừu tượng: 富有经验); 富裕 nói về mức sống sung túc. Khẩu ngữ: 有钱. Đối nghĩa: 贫穷, 贫困."
    ],
    "usage": "富裕人家, 生活富裕, 富裕起来, 走向富裕, 富裕地区",
    "collo": [
      "富裕人家",
      "生活富裕",
      "富裕起来",
      "富裕地区"
    ],
    "ex_zh": "都不是富裕的父母。",
    "ex_py": "Dōu bú shì fùyù de fùmǔ.",
    "ex_vn": "đều không phải những bậc cha mẹ giàu có.",
    "exList": [
      {
        "zh": "都不是富裕的父母。",
        "py": "Dōu bú shì fùyù de fùmǔ.",
        "vn": "đều không phải những bậc cha mẹ giàu có."
      },
      {
        "zh": "这些年村里的人渐渐富裕起来了，家家都盖了新房。",
        "py": "Zhèxiē nián cūnli de rén jiànjiàn fùyù qǐlai le, jiājiā dōu gài le xīnfáng.",
        "vn": "Mấy năm nay người trong làng dần dần khá giả lên, nhà nào cũng xây nhà mới."
      },
      {
        "zh": "他出生在一个富裕的家庭，从小什么都不缺。",
        "py": "Tā chūshēng zài yí ge fùyù de jiātíng, cóng xiǎo shénme dōu bù quē.",
        "vn": "Anh ấy sinh ra trong một gia đình giàu có, từ nhỏ chẳng thiếu thứ gì."
      }
    ],
    "colloFull": [
      {
        "zh": "富裕人家",
        "py": "fùyù rénjiā",
        "vn": "nhà khá giả"
      },
      {
        "zh": "生活富裕",
        "py": "shēnghuó fùyù",
        "vn": "cuộc sống sung túc"
      },
      {
        "zh": "富裕起来",
        "py": "fùyù qǐlai",
        "vn": "giàu lên"
      },
      {
        "zh": "富裕地区",
        "py": "fùyù dìqū",
        "vn": "vùng giàu có"
      },
      {
        "zh": "走向富裕",
        "py": "zǒuxiàng fùyù",
        "vn": "đi tới sung túc"
      }
    ],
    "patterns": [
      {
        "s": "(Chủ ngữ) + 富裕起来",
        "m": "giàu lên, khá giả dần"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nhà không giàu, nhưng bố mẹ chưa bao giờ để tôi thiếu tiền học.",
        "answer": "家里并不富裕，可父母从来没让我缺过学费。",
        "answerPy": "Jiāli bìng bú fùyù, kě fùmǔ cónglái méi ràng wǒ quē guò xuéfèi.",
        "note": "并不 + Adj: phủ định nhấn mạnh; 没让我缺过 = chưa từng để tôi thiếu.",
        "pair": "并不……"
      },
      {
        "promptLang": "vi",
        "prompt": "Muốn người dân cả nước cùng khá giả lên, trước hết phải phát triển giáo dục.",
        "answer": "要想让全国人民都富裕起来，首先要发展教育。",
        "answerPy": "Yào xiǎng ràng quánguó rénmín dōu fùyù qǐlai, shǒuxiān yào fāzhǎn jiàoyù.",
        "note": "要想……，首先要…… = muốn… thì trước hết phải….",
        "pair": "要想……，首先要……"
      }
    ]
  },
  {
    "n": 27,
    "zh": "卑微",
    "py": "bēiwēi",
    "pos": "Tính từ",
    "vn": "thấp kém, nhỏ bé (địa vị)",
    "hv": "ti vi",
    "em": "🌾",
    "lesson": 1,
    "explain": [
      "Địa vị thấp kém (地位低下): 身份卑微, 卑微的态度, 卑微的家庭 — nhấn mạnh thân phận nhỏ bé, không có tiếng nói trong xã hội.",
      "Văn viết, sắc thái cảm xúc mạnh. Trong bài tác giả dùng 卑微 với sự cảm thông chứ không coi thường: 非常普通甚至卑微的家庭梦想. Hán Việt “ti vi” — chẳng liên quan gì đến cái TV! (từ mở rộng *)"
    ],
    "usage": "身份卑微, 出身卑微, 卑微的家庭, 卑微的梦想, 卑微的态度",
    "collo": [
      "出身卑微",
      "身份卑微",
      "卑微的家庭",
      "卑微的梦想"
    ],
    "ex_zh": "毛坦厂中学的背后是非常卑微的家庭。",
    "ex_py": "Máotǎnchǎng zhōngxué de bèihòu shì fēicháng bēiwēi de jiātíng.",
    "ex_vn": "Phía sau trường trung học Mao Thản Xưởng là những gia đình vô cùng nghèo khó, nhỏ bé.",
    "exList": [
      {
        "zh": "毛坦厂中学的背后是非常卑微的家庭。",
        "py": "Máotǎnchǎng zhōngxué de bèihòu shì fēicháng bēiwēi de jiātíng.",
        "vn": "Phía sau trường trung học Mao Thản Xưởng là những gia đình vô cùng nghèo khó, nhỏ bé."
      },
      {
        "zh": "他出身卑微，却从不因此看不起自己。",
        "py": "Tā chūshēn bēiwēi, què cóng bù yīncǐ kànbuqǐ zìjǐ.",
        "vn": "Anh ấy xuất thân thấp kém nhưng chưa bao giờ vì thế mà coi thường chính mình."
      },
      {
        "zh": "在爱情面前，她不想变得那么卑微。",
        "py": "Zài àiqíng miànqián, tā bù xiǎng biànde nàme bēiwēi.",
        "vn": "Trước tình yêu, cô ấy không muốn trở nên hèn mọn đến thế."
      }
    ],
    "colloFull": [
      {
        "zh": "出身卑微",
        "py": "chūshēn bēiwēi",
        "vn": "xuất thân thấp kém"
      },
      {
        "zh": "身份卑微",
        "py": "shēnfèn bēiwēi",
        "vn": "thân phận nhỏ bé"
      },
      {
        "zh": "卑微的家庭",
        "py": "bēiwēi de jiātíng",
        "vn": "gia đình nghèo hèn"
      },
      {
        "zh": "卑微的梦想",
        "py": "bēiwēi de mèngxiǎng",
        "vn": "giấc mơ nhỏ nhoi"
      }
    ],
    "patterns": [
      {
        "s": "出身 + 卑微／寒门",
        "m": "xuất thân nghèo khó"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Dù thân phận nhỏ bé đến đâu, mỗi người đều đáng được tôn trọng.",
        "answer": "无论身份多么卑微，每个人都应该得到尊重。",
        "answerPy": "Wúlùn shēnfèn duōme bēiwēi, měi ge rén dōu yīnggāi dédào zūnzhòng.",
        "note": "无论……都…… (HSK 5); 多么 + Adj.",
        "pair": "无论……都……"
      },
      {
        "promptLang": "vi",
        "prompt": "Giấc mơ của bố mẹ tôi rất nhỏ nhoi: chỉ mong con cái được học đại học.",
        "answer": "我父母的梦想很卑微：只希望孩子能上大学。",
        "answerPy": "Wǒ fùmǔ de mèngxiǎng hěn bēiwēi: zhǐ xīwàng háizi néng shàng dàxué.",
        "note": "Dấu hai chấm giải thích nội dung giấc mơ.",
        "pair": "只希望……"
      }
    ]
  },
  {
    "n": 28,
    "zh": "轮流",
    "py": "lúnliú",
    "pos": "Động từ",
    "vn": "luân phiên, thay phiên nhau",
    "hv": "luân lưu",
    "em": "🔁",
    "lesson": 1,
    "explain": [
      "Theo thứ tự, người này tiếp người kia (依照次序一个接替一个). Thường đứng trước động từ: 轮流 + V (轮流做饭, 轮流开车, 轮流值班).",
      "Chủ ngữ thường là NHIỀU người (我们, 大家, 四个人). Tiếng Việt: “thay phiên nhau”, “luân phiên”. Câu trong bài 母亲轮流给三四个孩子做饭 = người mẹ lần lượt nấu cơm cho ba bốn đứa con."
    ],
    "usage": "轮流 + V: 轮流做饭, 轮流休息, 轮流开车, 轮流值班, 轮流发言",
    "collo": [
      "轮流做饭",
      "轮流值班",
      "轮流开车",
      "轮流发言"
    ],
    "ex_zh": "父亲在外打工，母亲轮流给三四个孩子做饭。",
    "ex_py": "Fùqīn zài wài dǎgōng, mǔqīn lúnliú gěi sān sì ge háizi zuòfàn.",
    "ex_vn": "Bố đi làm thuê nơi xa, mẹ lần lượt nấu cơm cho ba bốn đứa con.",
    "exList": [
      {
        "zh": "父亲在外打工，母亲轮流给三四个孩子做饭。",
        "py": "Fùqīn zài wài dǎgōng, mǔqīn lúnliú gěi sān sì ge háizi zuòfàn.",
        "vn": "Bố đi làm thuê nơi xa, mẹ lần lượt nấu cơm cho ba bốn đứa con."
      },
      {
        "zh": "暑假期间，有的城市流行起了“集体养娃”，孩子有伴玩得更尽兴，家长也能轮流休息，一举两得。",
        "py": "Shǔjià qījiān, yǒude chéngshì liúxíng qǐ le “jítǐ yǎng wá”, háizi yǒu bàn wán de gèng jìnxìng, jiāzhǎng yě néng lúnliú xiūxi, yìjǔ-liǎngdé.",
        "vn": "Trong kỳ nghỉ hè, ở một số thành phố rộ lên mô hình “nuôi con tập thể”: trẻ có bạn chơi vui hơn, phụ huynh cũng được thay phiên nhau nghỉ ngơi — một công đôi việc."
      },
      {
        "zh": "我们总行程约有近一千公里，四个人轮流开车，饿了就在高速公路服务站吃点东西，困了就在车上睡会。",
        "py": "Wǒmen zǒng xíngchéng yuē yǒu jìn yìqiān gōnglǐ, sì ge rén lúnliú kāichē, è le jiù zài gāosù gōnglù fúwùzhàn chī diǎn dōngxi, kùn le jiù zài chē shàng shuì huì.",
        "vn": "Tổng hành trình của chúng tôi gần một nghìn cây số, bốn người thay phiên nhau lái xe, đói thì ăn chút gì ở trạm dừng cao tốc, buồn ngủ thì chợp mắt trên xe."
      }
    ],
    "colloFull": [
      {
        "zh": "轮流做饭",
        "py": "lúnliú zuòfàn",
        "vn": "thay phiên nấu cơm"
      },
      {
        "zh": "轮流休息",
        "py": "lúnliú xiūxi",
        "vn": "thay phiên nghỉ"
      },
      {
        "zh": "轮流开车",
        "py": "lúnliú kāichē",
        "vn": "thay phiên lái xe"
      },
      {
        "zh": "轮流值班",
        "py": "lúnliú zhíbān",
        "vn": "thay phiên trực"
      },
      {
        "zh": "轮流发言",
        "py": "lúnliú fāyán",
        "vn": "lần lượt phát biểu"
      }
    ],
    "patterns": [
      {
        "s": "(nhiều người) + 轮流 + V",
        "m": "thay phiên nhau làm gì"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hai vợ chồng thay phiên nhau đưa đón con đi học.",
        "answer": "夫妻俩轮流接送孩子上学。",
        "answerPy": "Fūqī liǎ lúnliú jiēsòng háizi shàngxué.",
        "note": "夫妻俩 = hai vợ chồng; 轮流 + 接送.",
        "pair": "轮流 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Lúc thảo luận, mọi người lần lượt phát biểu, không ai được ngắt lời người khác.",
        "answer": "讨论的时候，大家轮流发言，谁也不能打断别人。",
        "answerPy": "Tǎolùn de shíhou, dàjiā lúnliú fāyán, shuí yě bù néng dǎduàn biérén.",
        "note": "谁也不能 = không ai được.",
        "pair": "谁也不……"
      }
    ]
  },
  {
    "n": 29,
    "zh": "寄托",
    "py": "jìtuō",
    "pos": "Động từ",
    "vn": "gửi gắm, ký thác (hy vọng, tình cảm)",
    "hv": "ký thác",
    "em": "💌",
    "lesson": 1,
    "explain": [
      "Đặt lý tưởng, hy vọng, tình cảm… vào một người hay một sự vật (把理想、希望、感情等放在某人身上或某种事物上). Tiếng Việt: “gửi gắm”, “ký thác”, “đặt (hy vọng) vào”.",
      "Khung hay gặp: 把希望寄托在……身上; ……身上寄托着…… (trong bài). Danh từ: 精神寄托 (chỗ dựa tinh thần). 寄托哀思 = tỏ lòng thương tiếc người đã khuất."
    ],
    "usage": "寄托 + 梦想／希望／感情／哀思；把……寄托在……身上；精神寄托",
    "collo": [
      "寄托希望",
      "寄托哀思",
      "寄托感情",
      "精神寄托"
    ],
    "ex_zh": "这些孩子身上寄托着一个又一个非常普通甚至卑微的家庭梦想。",
    "ex_py": "Zhèxiē háizi shēnshang jìtuō zhe yí ge yòu yí ge fēicháng pǔtōng shènzhì bēiwēi de jiātíng mèngxiǎng.",
    "ex_vn": "Trên vai những đứa trẻ này gửi gắm biết bao giấc mơ của những gia đình hết sức bình thường, thậm chí nhỏ bé.",
    "exList": [
      {
        "zh": "这些孩子身上寄托着一个又一个非常普通甚至卑微的家庭梦想。",
        "py": "Zhèxiē háizi shēnshang jìtuō zhe yí ge yòu yí ge fēicháng pǔtōng shènzhì bēiwēi de jiātíng mèngxiǎng.",
        "vn": "Trên vai những đứa trẻ này gửi gắm biết bao giấc mơ của những gia đình hết sức bình thường, thậm chí nhỏ bé."
      },
      {
        "zh": "赏月是中国自古以来的中秋节习俗，寄托着人们对“天上月儿圆，世间人团圆”的美好心愿。",
        "py": "Shǎng yuè shì Zhōngguó zìgǔ yǐlái de zhōngqiūjié xísú, jìtuō zhe rénmen duì “tiānshang yuèr yuán, shìjiān rén tuányuán” de měihǎo xīnyuàn.",
        "vn": "Ngắm trăng là phong tục Trung thu có từ xưa của người Trung Quốc, gửi gắm ước nguyện tốt đẹp “trăng trên trời tròn, người dưới đất sum vầy”."
      },
      {
        "zh": "在庄严的纪念日到来之际，我们建立这座纪念园，寄托我们对受害者的哀思。",
        "py": "Zài zhuāngyán de jìniànrì dàolái zhījì, wǒmen jiànlì zhè zuò jìniàn yuán, jìtuō wǒmen duì shòuhàizhě de āisī.",
        "vn": "Nhân dịp ngày tưởng niệm trang nghiêm, chúng tôi xây khu tưởng niệm này để gửi gắm lòng thương tiếc đối với các nạn nhân."
      }
    ],
    "colloFull": [
      {
        "zh": "寄托希望",
        "py": "jìtuō xīwàng",
        "vn": "gửi gắm hy vọng"
      },
      {
        "zh": "寄托梦想",
        "py": "jìtuō mèngxiǎng",
        "vn": "gửi gắm ước mơ"
      },
      {
        "zh": "寄托哀思",
        "py": "jìtuō āisī",
        "vn": "tỏ lòng thương tiếc"
      },
      {
        "zh": "寄托感情",
        "py": "jìtuō gǎnqíng",
        "vn": "gửi gắm tình cảm"
      },
      {
        "zh": "精神寄托",
        "py": "jīngshén jìtuō",
        "vn": "chỗ dựa tinh thần"
      }
    ],
    "patterns": [
      {
        "s": "把 + 希望 + 寄托在 + 某人身上",
        "m": "đặt hy vọng vào ai"
      },
      {
        "s": "某人身上寄托着 + ……",
        "m": "trên người ai gửi gắm…"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bố mẹ đặt mọi hy vọng vào đứa con trai duy nhất.",
        "answer": "父母把所有的希望都寄托在唯一的儿子身上。",
        "answerPy": "Fùmǔ bǎ suǒyǒu de xīwàng dōu jìtuō zài wéiyī de érzi shēnshang.",
        "note": "把……寄托在……身上.",
        "pair": "把……寄托在……身上"
      },
      {
        "promptLang": "vi",
        "prompt": "Từ khi về hưu, trồng hoa trở thành chỗ dựa tinh thần của ông.",
        "answer": "退休以后，养花成了爷爷的精神寄托。",
        "answerPy": "Tuìxiū yǐhòu, yǎng huā chéng le yéye de jīngshén jìtuō.",
        "note": "精神寄托 làm tân ngữ cho 成了.",
        "pair": "成了……"
      }
    ]
  },
  {
    "n": 30,
    "zh": "可喜",
    "py": "kěxǐ",
    "pos": "Tính từ",
    "vn": "đáng mừng",
    "hv": "khả hỉ",
    "em": "🎉",
    "lesson": 1,
    "explain": [
      "Khiến người ta vui mừng (令人高兴的): 可喜的成绩, 可喜的收获, 可喜的变化. Văn viết, hay gặp trong báo cáo, bài phát biểu.",
      "Cấu tạo 可 + động từ tâm lý = “đáng…”: 可喜 (đáng mừng), 可爱 (đáng yêu), 可怕 (đáng sợ), 可惜 (đáng tiếc). Hay dùng thành câu 可喜的是，…… (điều đáng mừng là…). (từ mở rộng *)"
    ],
    "usage": "可喜的成绩／收获／变化／进步；可喜可贺；可喜的是……",
    "collo": [
      "可喜的成绩",
      "可喜的变化",
      "可喜的是",
      "可喜可贺"
    ],
    "ex_zh": "把高考作为人生梦想是可喜和值得鼓励的。",
    "ex_py": "Bǎ gāokǎo zuòwéi rénshēng mèngxiǎng shì kěxǐ hé zhíde gǔlì de.",
    "ex_vn": "Coi kỳ thi đại học là ước mơ của đời mình là điều đáng mừng và đáng được khích lệ.",
    "exList": [
      {
        "zh": "把高考作为人生梦想是可喜和值得鼓励的。",
        "py": "Bǎ gāokǎo zuòwéi rénshēng mèngxiǎng shì kěxǐ hé zhíde gǔlì de.",
        "vn": "Coi kỳ thi đại học là ước mơ của đời mình là điều đáng mừng và đáng được khích lệ."
      },
      {
        "zh": "经过一年的努力，学校的教学质量有了可喜的进步。",
        "py": "Jīngguò yì nián de nǔlì, xuéxiào de jiàoxué zhìliàng yǒu le kěxǐ de jìnbù.",
        "vn": "Sau một năm nỗ lực, chất lượng dạy học của trường đã có tiến bộ đáng mừng."
      },
      {
        "zh": "可喜的是，越来越多的年轻人开始关心环保问题。",
        "py": "Kěxǐ de shì, yuèláiyuè duō de niánqīngrén kāishǐ guānxīn huánbǎo wèntí.",
        "vn": "Điều đáng mừng là ngày càng nhiều bạn trẻ bắt đầu quan tâm đến vấn đề bảo vệ môi trường."
      }
    ],
    "colloFull": [
      {
        "zh": "可喜的成绩",
        "py": "kěxǐ de chéngjì",
        "vn": "thành tích đáng mừng"
      },
      {
        "zh": "可喜的收获",
        "py": "kěxǐ de shōuhuò",
        "vn": "thu hoạch đáng mừng"
      },
      {
        "zh": "可喜的变化",
        "py": "kěxǐ de biànhuà",
        "vn": "thay đổi đáng mừng"
      },
      {
        "zh": "可喜的是",
        "py": "kěxǐ de shì",
        "vn": "điều đáng mừng là"
      },
      {
        "zh": "可喜可贺",
        "py": "kěxǐ kě hè",
        "vn": "đáng mừng đáng chúc"
      }
    ],
    "patterns": [
      {
        "s": "可喜的是，……",
        "m": "Điều đáng mừng là…"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Điều đáng mừng là năm nay số học sinh nghèo đỗ đại học đã tăng lên.",
        "answer": "可喜的是，今年考上大学的贫困学生增加了。",
        "answerPy": "Kěxǐ de shì, jīnnián kǎoshàng dàxué de pínkùn xuésheng zēngjiā le.",
        "note": "Đặt 可喜的是 đầu câu, sau là dấu phẩy.",
        "pair": "可喜的是"
      },
      {
        "promptLang": "vi",
        "prompt": "Tuy không giành hạng nhất, nhưng con được hạng ba cũng là kết quả đáng mừng rồi.",
        "answer": "虽然没拿到第一名，但你得了第三名，也是可喜的成绩了。",
        "answerPy": "Suīrán méi nádào dì yì míng, dàn nǐ dé le dì sān míng, yě shì kěxǐ de chéngjì le.",
        "note": "也是……了 = cũng đã là… rồi (giọng an ủi).",
        "pair": "虽然……但……"
      }
    ]
  },
  {
    "n": 31,
    "zh": "嘲讽",
    "py": "cháofěng",
    "pos": "Động từ",
    "vn": "chế giễu, mỉa mai",
    "hv": "trào phúng",
    "em": "😏",
    "lesson": 1,
    "explain": [
      "Chế nhạo và châm chọc (嘲笑讽刺) — vừa cười cợt vừa nói mỉa để hạ thấp người khác. Nặng hơn 嘲笑 vì có thêm ý mỉa mai, châm chích.",
      "BẪY Hán Việt: “trào phúng” tiếng Việt thường chỉ thể loại văn châm biếm (thơ trào phúng), nghĩa trung tính; 嘲讽 tiếng Trung là HÀNH VI chế giễu, mang nghĩa xấu: 受到嘲讽, 嘲讽对方, 嘲讽的语气. (từ mở rộng *)"
    ],
    "usage": "嘲讽 + 别人／对方；受到嘲讽；嘲讽的语气／眼神",
    "collo": [
      "嘲讽别人",
      "受到嘲讽",
      "嘲讽的语气",
      "嘲讽对方"
    ],
    "ex_zh": "无论如何我都做不出任何嘲讽毛坦厂中学的事情。",
    "ex_py": "Wúlùn rúhé wǒ dōu zuò bu chū rènhé cháofěng Máotǎnchǎng zhōngxué de shìqing.",
    "ex_vn": "Dù thế nào đi nữa, tôi cũng không thể làm bất cứ điều gì chế giễu trường Mao Thản Xưởng.",
    "exList": [
      {
        "zh": "无论如何我都做不出任何嘲讽毛坦厂中学的事情。",
        "py": "Wúlùn rúhé wǒ dōu zuò bu chū rènhé cháofěng Máotǎnchǎng zhōngxué de shìqing.",
        "vn": "Dù thế nào đi nữa, tôi cũng không thể làm bất cứ điều gì chế giễu trường Mao Thản Xưởng."
      },
      {
        "zh": "他说话总带着嘲讽的语气，让人很不舒服。",
        "py": "Tā shuōhuà zǒng dài zhe cháofěng de yǔqì, ràng rén hěn bù shūfu.",
        "vn": "Anh ta nói chuyện lúc nào cũng mang giọng mỉa mai, khiến người ta rất khó chịu."
      },
      {
        "zh": "她第一次上台演讲时说错了几句话，受到了一些同学的嘲讽。",
        "py": "Tā dì yí cì shàngtái yǎnjiǎng shí shuōcuò le jǐ jù huà, shòudào le yìxiē tóngxué de cháofěng.",
        "vn": "Lần đầu lên thuyết trình cô ấy nói sai mấy câu, bị vài bạn chế giễu."
      }
    ],
    "colloFull": [
      {
        "zh": "嘲讽别人",
        "py": "cháofěng biérén",
        "vn": "chế giễu người khác"
      },
      {
        "zh": "受到嘲讽",
        "py": "shòudào cháofěng",
        "vn": "bị chế giễu"
      },
      {
        "zh": "嘲讽的语气",
        "py": "cháofěng de yǔqì",
        "vn": "giọng mỉa mai"
      },
      {
        "zh": "嘲讽对方",
        "py": "cháofěng duìfāng",
        "vn": "mỉa mai đối phương"
      }
    ],
    "patterns": [
      {
        "s": "受到 (某人的) 嘲讽",
        "m": "bị (ai) chế giễu"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Đừng chế giễu ước mơ của người khác, dù nó nhỏ bé đến đâu.",
        "answer": "不要嘲讽别人的梦想，哪怕它再卑微。",
        "answerPy": "Búyào cháofěng biérén de mèngxiǎng, nǎpà tā zài bēiwēi.",
        "note": "哪怕……再…… = cho dù… đến đâu (HSK 6).",
        "pair": "哪怕"
      },
      {
        "promptLang": "vi",
        "prompt": "Đối mặt với lời chế giễu của người khác, anh ấy chỉ cười cười, chẳng nói gì.",
        "answer": "面对别人的嘲讽，他只是笑了笑，什么也没说。",
        "answerPy": "Miànduì biérén de cháofěng, tā zhǐshì xiào le xiào, shénme yě méi shuō.",
        "note": "面对 + N; V了V = làm thoáng qua.",
        "pair": "面对……"
      }
    ]
  },
  {
    "n": 32,
    "zh": "体制",
    "py": "tǐzhì",
    "pos": "Danh từ",
    "vn": "thể chế, cơ chế tổ chức",
    "hv": "thể chế",
    "em": "🏗️",
    "lesson": 1,
    "explain": [
      "Chế độ tổ chức của nhà nước, cơ quan, doanh nghiệp, đơn vị sự nghiệp (国家、国家机关、企业、事业单位等的组织制度): 政治体制, 教育体制, 管理体制.",
      "Hay đi với 改革 (体制改革 = cải cách thể chế), 涉及 (涉及到教育体制). Khác 制度: 制度 là quy định, luật lệ cụ thể (考试制度); 体制 là cả hệ thống tổ chức lớn."
    ],
    "usage": "教育体制, 管理体制, 体制改革, 涉及（到）体制",
    "collo": [
      "教育体制",
      "体制改革",
      "管理体制",
      "经济体制"
    ],
    "ex_zh": "可能这里有很多我们不一定认同的涉及到教育体制、应试教育的东西。",
    "ex_py": "Kěnéng zhèli yǒu hěn duō wǒmen bù yídìng rèntóng de shèjí dào jiàoyù tǐzhì, yìngshì jiàoyù de dōngxi.",
    "ex_vn": "Có lẽ ở đây có nhiều điều liên quan đến thể chế giáo dục, đến lối học để thi mà chúng ta chưa chắc đã đồng tình.",
    "exList": [
      {
        "zh": "可能这里有很多我们不一定认同的涉及到教育体制、应试教育的东西。",
        "py": "Kěnéng zhèli yǒu hěn duō wǒmen bù yídìng rèntóng de shèjí dào jiàoyù tǐzhì, yìngshì jiàoyù de dōngxi.",
        "vn": "Có lẽ ở đây có nhiều điều liên quan đến thể chế giáo dục, đến lối học để thi mà chúng ta chưa chắc đã đồng tình."
      },
      {
        "zh": "教育体制改革不是一两年就能完成的事。",
        "py": "Jiàoyù tǐzhì gǎigé bú shì yì liǎng nián jiù néng wánchéng de shì.",
        "vn": "Cải cách thể chế giáo dục không phải việc một hai năm là xong."
      },
      {
        "zh": "这家公司的管理体制太死板，年轻人很难有发展的机会。",
        "py": "Zhè jiā gōngsī de guǎnlǐ tǐzhì tài sǐbǎn, niánqīngrén hěn nán yǒu fāzhǎn de jīhuì.",
        "vn": "Cơ chế quản lý của công ty này quá cứng nhắc, người trẻ rất khó có cơ hội phát triển."
      }
    ],
    "colloFull": [
      {
        "zh": "教育体制",
        "py": "jiàoyù tǐzhì",
        "vn": "thể chế giáo dục"
      },
      {
        "zh": "体制改革",
        "py": "tǐzhì gǎigé",
        "vn": "cải cách thể chế"
      },
      {
        "zh": "管理体制",
        "py": "guǎnlǐ tǐzhì",
        "vn": "cơ chế quản lý"
      },
      {
        "zh": "经济体制",
        "py": "jīngjì tǐzhì",
        "vn": "thể chế kinh tế"
      }
    ],
    "patterns": [
      {
        "s": "体制 (hệ thống tổ chức) vs 制度 (quy định cụ thể)",
        "m": "教育体制 / 考试制度"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Muốn thay đổi lối học để thi thì phải bắt đầu từ cải cách thể chế.",
        "answer": "要改变应试教育，就得从体制改革开始。",
        "answerPy": "Yào gǎibiàn yìngshì jiàoyù, jiù děi cóng tǐzhì gǎigé kāishǐ.",
        "note": "从……开始 = bắt đầu từ…; 得 (děi) = phải.",
        "pair": "从……开始"
      },
      {
        "promptLang": "vi",
        "prompt": "Thể chế giáo dục mỗi nước mỗi khác, không thể đem ra so sánh một cách đơn giản.",
        "answer": "每个国家的教育体制都不一样，不能简单地拿来比较。",
        "answerPy": "Měi ge guójiā de jiàoyù tǐzhì dōu bù yíyàng, bù néng jiǎndān de nálái bǐjiào.",
        "note": "简单地 + V; 拿来比较 = đem ra so sánh.",
        "pair": "不能……"
      }
    ]
  },
  {
    "n": 33,
    "zh": "应试教育",
    "py": "yìngshì jiàoyù",
    "pos": "Cụm danh từ",
    "vn": "giáo dục chạy theo thi cử, “học để thi”",
    "hv": "ứng thí giáo dục",
    "em": "📝",
    "lesson": 1,
    "explain": [
      "Kiểu giáo dục lấy việc rèn khả năng đối phó với thi cử làm mục đích chính (以单纯培养学生应对考试的能力为主要目的的教育). Tiếng Việt hay nói “học để thi”, “giáo dục chạy theo thi cử”.",
      "Đối lập: 素质教育 (giáo dục toàn diện, phát triển phẩm chất — gặp ở phần 学以致用). 应试 = ứng thí, dự thi; 应 đọc yìng (thanh 4), không đọc yīng. (từ mở rộng *)"
    ],
    "usage": "应试教育 ↔ 素质教育；摆脱应试教育；应试教育的弊端",
    "collo": [
      "应试教育",
      "素质教育",
      "应试能力",
      "应试技巧"
    ],
    "ex_zh": "涉及到教育体制、应试教育的东西。",
    "ex_py": "Shèjí dào jiàoyù tǐzhì, yìngshì jiàoyù de dōngxi.",
    "ex_vn": "những điều liên quan đến thể chế giáo dục, đến lối học để thi.",
    "exList": [
      {
        "zh": "涉及到教育体制、应试教育的东西。",
        "py": "Shèjí dào jiàoyù tǐzhì, yìngshì jiàoyù de dōngxi.",
        "vn": "những điều liên quan đến thể chế giáo dục, đến lối học để thi."
      },
      {
        "zh": "应试教育让很多学生只会做题，却不会独立思考。",
        "py": "Yìngshì jiàoyù ràng hěn duō xuésheng zhǐ huì zuò tí, què bú huì dúlì sīkǎo.",
        "vn": "Lối học để thi khiến nhiều học sinh chỉ biết giải đề mà không biết tư duy độc lập."
      },
      {
        "zh": "有人认为，在升学压力下，完全摆脱应试教育并不现实。",
        "py": "Yǒurén rènwéi, zài shēngxué yālì xià, wánquán bǎituō yìngshì jiàoyù bìng bú xiànshí.",
        "vn": "Có người cho rằng, dưới áp lực thi chuyển cấp, thoát hẳn khỏi lối học để thi là không thực tế."
      }
    ],
    "colloFull": [
      {
        "zh": "应试教育",
        "py": "yìngshì jiàoyù",
        "vn": "giáo dục chạy theo thi cử"
      },
      {
        "zh": "素质教育",
        "py": "sùzhì jiàoyù",
        "vn": "giáo dục toàn diện"
      },
      {
        "zh": "应试能力",
        "py": "yìng shì nénglì",
        "vn": "năng lực làm bài thi"
      },
      {
        "zh": "应试技巧",
        "py": "yìng shì jìqiǎo",
        "vn": "kỹ năng làm bài thi"
      },
      {
        "zh": "摆脱应试教育",
        "py": "bǎituō yìngshì jiàoyù",
        "vn": "thoát khỏi lối học để thi"
      }
    ],
    "patterns": [
      {
        "s": "应试教育 ↔ 素质教育",
        "m": "học để thi ↔ giáo dục phát triển toàn diện"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Lối học để thi có nhược điểm, nhưng cũng không hẳn là hoàn toàn vô dụng.",
        "answer": "应试教育有缺点，但也并非毫无用处。",
        "answerPy": "Yìngshì jiàoyù yǒu quēdiǎn, dàn yě bìngfēi háowú yòngchu.",
        "note": "并非 (từ của bài) + 毫无用处 = chẳng có ích gì.",
        "pair": "并非"
      },
      {
        "promptLang": "vi",
        "prompt": "Nhiều phụ huynh vừa phê phán lối học để thi, vừa bắt con đi học thêm.",
        "answer": "很多家长一边批评应试教育，一边让孩子上补习班。",
        "answerPy": "Hěn duō jiāzhǎng yìbiān pīpíng yìngshì jiàoyù, yìbiān ràng háizi shàng bǔxíbān.",
        "note": "一边……一边…… = vừa… vừa….",
        "pair": "一边……一边……"
      }
    ]
  },
  {
    "n": 34,
    "zh": "温情",
    "py": "wēnqíng",
    "pos": "Danh từ",
    "vn": "sự ấm áp, tình cảm dịu dàng",
    "hv": "ôn tình",
    "em": "🤗",
    "lesson": 1,
    "explain": [
      "Thái độ ôn hoà, ấm áp, đầy tình người (温和的态度): 充满温情, 温情的目光.",
      "Trong bài: 我愿意用温情去面对这样的事情 = tôi muốn nhìn những chuyện ấy bằng sự cảm thông, ấm áp (chứ không chế giễu). Văn viết. (từ mở rộng *)"
    ],
    "usage": "充满温情, 温情的目光, 用温情去面对, 一份温情",
    "collo": [
      "充满温情",
      "温情的目光",
      "用温情面对",
      "一份温情"
    ],
    "ex_zh": "但是我愿意用温情去面对这样的事情。",
    "ex_py": "Dànshì wǒ yuànyì yòng wēnqíng qù miànduì zhèyàng de shìqing.",
    "ex_vn": "Nhưng tôi sẵn lòng nhìn những chuyện như thế bằng sự ấm áp, cảm thông.",
    "exList": [
      {
        "zh": "但是我愿意用温情去面对这样的事情。",
        "py": "Dànshì wǒ yuànyì yòng wēnqíng qù miànduì zhèyàng de shìqing.",
        "vn": "Nhưng tôi sẵn lòng nhìn những chuyện như thế bằng sự ấm áp, cảm thông."
      },
      {
        "zh": "这部电影没有激烈的冲突，却处处充满温情。",
        "py": "Zhè bù diànyǐng méiyǒu jīliè de chōngtū, què chùchù chōngmǎn wēnqíng.",
        "vn": "Bộ phim không có xung đột gay gắt, nhưng chỗ nào cũng tràn ngập tình người ấm áp."
      },
      {
        "zh": "在陌生的城市里，邻居的一句问候让我感到了一份温情。",
        "py": "Zài mòshēng de chéngshì lǐ, línjū de yí jù wènhòu ràng wǒ gǎndào le yí fèn wēnqíng.",
        "vn": "Ở thành phố xa lạ, một lời hỏi thăm của hàng xóm khiến tôi thấy ấm lòng."
      }
    ],
    "colloFull": [
      {
        "zh": "充满温情",
        "py": "chōngmǎn wēnqíng",
        "vn": "tràn đầy ấm áp"
      },
      {
        "zh": "温情的目光",
        "py": "wēnqíng de mùguāng",
        "vn": "ánh mắt trìu mến"
      },
      {
        "zh": "用温情去面对",
        "py": "yòng wēnqíng qù miànduì",
        "vn": "đối diện bằng sự cảm thông"
      },
      {
        "zh": "一份温情",
        "py": "yí fèn wēnqíng",
        "vn": "một chút ấm áp"
      }
    ],
    "patterns": [
      {
        "s": "用温情去 + V",
        "m": "làm gì với thái độ ấm áp, cảm thông"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Thay vì phê bình, chi bằng dùng sự ấm áp để giúp đỡ các em.",
        "answer": "与其批评他们，不如用温情去帮助他们。",
        "answerPy": "Yǔqí pīpíng tāmen, bùrú yòng wēnqíng qù bāngzhù tāmen.",
        "note": "与其……不如…… (HSK 5).",
        "pair": "与其……不如……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bức thư ngắn của cô giáo chứa đầy tình thương ấm áp.",
        "answer": "老师的这封短信充满了温情。",
        "answerPy": "Lǎoshī de zhè fēng duǎnxìn chōngmǎn le wēnqíng.",
        "note": "充满了 + N.",
        "pair": "充满"
      }
    ]
  },
  {
    "n": 35,
    "zh": "回想",
    "py": "huíxiǎng",
    "pos": "Động từ",
    "vn": "nhớ lại, hồi tưởng",
    "hv": "hồi tưởng",
    "em": "💭",
    "lesson": 1,
    "explain": [
      "Nghĩ về chuyện đã qua (想过去的事): 回想起往事, 回想不起来, 回想当年. Tiếng Việt: “nhớ lại”, “hồi tưởng”.",
      "Hay đi với bổ ngữ 起(来): 回想起不少往事 / 回想不起来; hoặc làm câu mở đầu kể chuyện: 回想……的时候，……. Khác 回忆: 回忆 còn làm danh từ (美好的回忆), 回想 chủ yếu là động từ."
    ],
    "usage": "回想起来, 回想不起来, 回想当年, 回想起往事",
    "collo": [
      "回想起来",
      "回想不起来",
      "回想当年",
      "回想起往事"
    ],
    "ex_zh": "回想1985年的时候，我们班同学在高考留言板上的留言……",
    "ex_py": "Huíxiǎng 1985 nián de shíhou, wǒmen bān tóngxué zài gāokǎo liúyánbǎn shàng de liúyán……",
    "ex_vn": "Nhớ lại hồi năm 1985, những lời bạn bè lớp tôi viết trên bảng lưu bút mùa thi đại học…",
    "exList": [
      {
        "zh": "回想1985年的时候，我们班同学在高考留言板上的留言……",
        "py": "Huíxiǎng 1985 nián de shíhou, wǒmen bān tóngxué zài gāokǎo liúyánbǎn shàng de liúyán……",
        "vn": "Nhớ lại hồi năm 1985, những lời bạn bè lớp tôi viết trên bảng lưu bút mùa thi đại học…"
      },
      {
        "zh": "现在回想起来，那段一起复习的日子真是让人难忘。",
        "py": "Xiànzài huíxiǎng qǐlai, nà duàn yìqǐ fùxí de rìzi zhēnshì ràng rén nánwàng.",
        "vn": "Giờ nhớ lại, những ngày cùng nhau ôn thi ấy thật khó quên."
      },
      {
        "zh": "我怎么也回想不起来把钥匙放在哪儿了。",
        "py": "Wǒ zěnme yě huíxiǎng bù qǐlai bǎ yàoshi fàngzài nǎr le.",
        "vn": "Tôi nghĩ mãi mà không nhớ ra đã để chìa khoá ở đâu."
      }
    ],
    "colloFull": [
      {
        "zh": "回想起来",
        "py": "huíxiǎng qǐlai",
        "vn": "nhớ lại thì…"
      },
      {
        "zh": "回想不起来",
        "py": "huíxiǎng bù qǐlai",
        "vn": "không nhớ ra"
      },
      {
        "zh": "回想当年",
        "py": "huíxiǎng dāngnián",
        "vn": "nhớ lại năm ấy"
      },
      {
        "zh": "回想起往事",
        "py": "huíxiǎng qǐ wǎngshì",
        "vn": "nhớ lại chuyện xưa"
      }
    ],
    "patterns": [
      {
        "s": "现在回想起来，……",
        "m": "bây giờ nhớ lại thì… (mở đầu đoạn hồi tưởng)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Giờ nhớ lại, tôi mới hiểu vì sao hồi đó bố mẹ nghiêm khắc với tôi như vậy.",
        "answer": "现在回想起来，我才明白当年父母为什么对我那么严格。",
        "answerPy": "Xiànzài huíxiǎng qǐlai, wǒ cái míngbai dāngnián fùmǔ wèi shénme duì wǒ nàme yángé.",
        "note": "……才明白 = mới hiểu ra.",
        "pair": "现在回想起来"
      },
      {
        "promptLang": "vi",
        "prompt": "Ông nội tuổi đã cao, nhiều chuyện cũ không nhớ ra được nữa.",
        "answer": "爷爷年纪大了，很多往事都回想不起来了。",
        "answerPy": "Yéye niánjì dà le, hěn duō wǎngshì dōu huíxiǎng bù qǐlai le.",
        "note": "Bổ ngữ khả năng phủ định V不起来.",
        "pair": "V不起来"
      }
    ]
  },
  {
    "n": 36,
    "zh": "少之又少",
    "py": "shǎozhīyòushǎo",
    "pos": "Cụm từ cố định",
    "vn": "ít lại càng ít, hiếm hoi",
    "hv": "thiểu chi hựu thiểu",
    "em": "🔍",
    "lesson": 1,
    "explain": [
      "Rất rất ít, gần như không có (很少很少，几乎没有). Khung láy “A之又A” nhấn mạnh mức độ: 少之又少, 慎之又慎 (cẩn trọng hết mực).",
      "Thường làm vị ngữ, đứng cuối câu: ……只有一两个，少之又少. Văn viết. (từ mở rộng *)"
    ],
    "usage": "……少之又少；少之又少的……；cùng khung: 慎之又慎",
    "collo": [
      "少之又少",
      "机会少之又少",
      "人数少之又少",
      "慎之又慎"
    ],
    "ex_zh": "其中谈发财、物质只有一两个，少之又少。",
    "ex_py": "Qízhōng tán fācái, wùzhì zhǐyǒu yì liǎng ge, shǎozhīyòushǎo.",
    "ex_vn": "trong đó nói chuyện làm giàu, vật chất chỉ có một hai người, hiếm hoi vô cùng.",
    "exList": [
      {
        "zh": "其中谈发财、物质只有一两个，少之又少。",
        "py": "Qízhōng tán fācái, wùzhì zhǐyǒu yì liǎng ge, shǎozhīyòushǎo.",
        "vn": "trong đó nói chuyện làm giàu, vật chất chỉ có một hai người, hiếm hoi vô cùng."
      },
      {
        "zh": "在这个小山村，能考上大学的孩子少之又少。",
        "py": "Zài zhège xiǎo shāncūn, néng kǎoshàng dàxué de háizi shǎozhīyòushǎo.",
        "vn": "Ở bản làng nhỏ này, trẻ con thi đỗ đại học hiếm như lá mùa thu."
      },
      {
        "zh": "能把工作和爱好结合在一起的人少之又少。",
        "py": "Néng bǎ gōngzuò hé àihào jiéhé zài yìqǐ de rén shǎozhīyòushǎo.",
        "vn": "Người kết hợp được công việc với sở thích thì cực kỳ hiếm."
      }
    ],
    "colloFull": [
      {
        "zh": "少之又少",
        "py": "shǎozhīyòushǎo",
        "vn": "ít lại càng ít"
      },
      {
        "zh": "机会少之又少",
        "py": "jīhuì shǎozhīyòushǎo",
        "vn": "cơ hội vô cùng hiếm"
      },
      {
        "zh": "人数少之又少",
        "py": "rénshù shǎozhīyòushǎo",
        "vn": "số người hiếm hoi"
      },
      {
        "zh": "慎之又慎",
        "py": "shèn zhī yòu shèn",
        "vn": "cẩn trọng hết mực"
      }
    ],
    "patterns": [
      {
        "s": "N + 少之又少",
        "m": "… cực kỳ hiếm, gần như không có"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Thời đó, nhà nào có máy tính thì hiếm vô cùng.",
        "answer": "那个年代，家里有电脑的人少之又少。",
        "answerPy": "Nàge niándài, jiāli yǒu diànnǎo de rén shǎozhīyòushǎo.",
        "note": "Cụm 家里有电脑的人 + 少之又少 làm vị ngữ.",
        "pair": "……少之又少"
      },
      {
        "promptLang": "vi",
        "prompt": "Lời khen của thầy ấy hiếm hoi lắm, nên ai được khen cũng vui cả ngày.",
        "answer": "他的表扬少之又少，所以谁得到了都会高兴一整天。",
        "answerPy": "Tā de biǎoyáng shǎozhīyòushǎo, suǒyǐ shuí dédào le dōu huì gāoxìng yì zhěngtiān.",
        "note": "谁……都…… = ai… cũng….",
        "pair": "谁……都……"
      }
    ]
  },
  {
    "n": 37,
    "zh": "门路",
    "py": "ménlù",
    "pos": "Danh từ",
    "vn": "đường dây quan hệ; con đường, lối thoát",
    "hv": "môn lộ",
    "em": "🔑",
    "lesson": 1,
    "explain": [
      "Con đường để đạt mục đích cá nhân (特指能达到个人目的的途径), nhất là nhờ quan hệ quen biết: 找门路 (tìm đường dây), 走门路 (chạy chọt), 门路广 (quen biết rộng).",
      "Cũng có nghĩa trung tính “cách làm, lối thoát” (没有别的门路 = không còn đường nào khác). Tiếng Việt: “cửa”, “đường dây”, “chạy chọt” — sắc thái tuỳ ngữ cảnh. Đừng hiểu theo Hán Việt “môn lộ” là “đường đến cửa”."
    ],
    "usage": "找门路, 走门路, 跑门路, 门路多／广, 没有门路",
    "collo": [
      "找门路",
      "走门路",
      "门路广",
      "没有门路"
    ],
    "ex_zh": "我们没有任何的门路，我母亲就是一名普通的老师。",
    "ex_py": "Wǒmen méiyǒu rènhé de ménlù, wǒ mǔqīn jiùshì yì míng pǔtōng de lǎoshī.",
    "ex_vn": "Chúng tôi chẳng có đường dây quan hệ nào cả, mẹ tôi chỉ là một giáo viên bình thường.",
    "exList": [
      {
        "zh": "我们没有任何的门路，我母亲就是一名普通的老师。",
        "py": "Wǒmen méiyǒu rènhé de ménlù, wǒ mǔqīn jiùshì yì míng pǔtōng de lǎoshī.",
        "vn": "Chúng tôi chẳng có đường dây quan hệ nào cả, mẹ tôi chỉ là một giáo viên bình thường."
      },
      {
        "zh": "大山里的孩子没有别的门路，高考几乎是改变命运的唯一机会。",
        "py": "Dàshān lǐ de háizi méiyǒu biéde ménlù, gāokǎo jīhū shì gǎibiàn mìngyùn de wéiyī jīhuì.",
        "vn": "Trẻ em trong núi sâu chẳng có con đường nào khác, thi đại học gần như là cơ hội duy nhất để đổi đời."
      },
      {
        "zh": "当地生活贫困，就业机会少，老百姓只能纷纷跑到城市找门路。",
        "py": "Dāngdì shēnghuó pínkùn, jiùyè jīhuì shǎo, lǎobǎixìng zhǐnéng fēnfēn pǎodào chéngshì zhǎo ménlù.",
        "vn": "Đời sống ở đó nghèo khó, ít việc làm, người dân chỉ còn cách lũ lượt lên thành phố tìm kế sinh nhai."
      }
    ],
    "colloFull": [
      {
        "zh": "找门路",
        "py": "zhǎo ménlù",
        "vn": "tìm đường (xin việc, nhờ vả)"
      },
      {
        "zh": "走门路",
        "py": "zǒu ménlù",
        "vn": "chạy chọt"
      },
      {
        "zh": "门路广",
        "py": "ménlù guǎng",
        "vn": "quen biết rộng"
      },
      {
        "zh": "跑门路",
        "py": "pǎo ménlù",
        "vn": "chạy vạy"
      },
      {
        "zh": "没有门路",
        "py": "méiyǒu ménlù",
        "vn": "không có cửa"
      }
    ],
    "patterns": [
      {
        "s": "找／走 + 门路",
        "m": "tìm đường dây / chạy chọt"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Anh ta quen biết rộng, chuyện gì cũng tìm được người giúp.",
        "answer": "他门路广，什么事都能找到人帮忙。",
        "answerPy": "Tā ménlù guǎng, shénme shì dōu néng zhǎodào rén bāngmáng.",
        "note": "什么……都…… = gì cũng….",
        "pair": "什么……都……"
      },
      {
        "promptLang": "vi",
        "prompt": "Không có đường dây quan hệ thì chỉ còn cách dựa vào thực lực của chính mình.",
        "answer": "没有门路，就只能靠自己的实力。",
        "answerPy": "Méiyǒu ménlù, jiù zhǐnéng kào zìjǐ de shílì.",
        "note": "只能 = chỉ có thể; 靠 + N.",
        "pair": "只能靠……"
      }
    ]
  },
  {
    "n": 38,
    "zh": "人脉",
    "py": "rénmài",
    "pos": "Danh từ",
    "vn": "mạng lưới quan hệ, quen biết",
    "hv": "nhân mạch",
    "em": "🕸️",
    "lesson": 1,
    "explain": [
      "Các mối quan hệ xã hội của một người (指人各方面的社会关系) — “quan hệ”, “mạng lưới quen biết”. Từ mới, hay dùng trong kinh doanh, tìm việc.",
      "Hay đi: 人脉资源, 拓展人脉 (mở rộng quan hệ), 人脉广, 积累人脉. Khác 关系: 关系 rộng nghĩa hơn (cả nghĩa “mối liên hệ”), 人脉 chỉ mạng lưới người quen có ích. (từ mở rộng *)"
    ],
    "usage": "人脉资源, 拓展人脉, 积累人脉, 人脉广, 人脉关系",
    "collo": [
      "人脉资源",
      "拓展人脉",
      "人脉广",
      "积累人脉"
    ],
    "ex_zh": "当年在北京我没有亲戚和熟悉的人脉。",
    "ex_py": "Dāngnián zài Běijīng wǒ méiyǒu qīnqi hé shúxi de rénmài.",
    "ex_vn": "Hồi ấy ở Bắc Kinh tôi chẳng có họ hàng, cũng không có mối quen biết nào.",
    "exList": [
      {
        "zh": "当年在北京我没有亲戚和熟悉的人脉。",
        "py": "Dāngnián zài Běijīng wǒ méiyǒu qīnqi hé shúxi de rénmài.",
        "vn": "Hồi ấy ở Bắc Kinh tôi chẳng có họ hàng, cũng không có mối quen biết nào."
      },
      {
        "zh": "做销售工作，人脉资源非常重要。",
        "py": "Zuò xiāoshòu gōngzuò, rénmài zīyuán fēicháng zhòngyào.",
        "vn": "Làm nghề bán hàng, nguồn quan hệ là cực kỳ quan trọng."
      },
      {
        "zh": "参加行业交流会是拓展人脉的好机会。",
        "py": "Cānjiā hángyè jiāoliúhuì shì tuòzhǎn rénmài de hǎo jīhuì.",
        "vn": "Tham gia hội thảo trong ngành là cơ hội tốt để mở rộng quan hệ."
      }
    ],
    "colloFull": [
      {
        "zh": "人脉资源",
        "py": "rénmài zīyuán",
        "vn": "nguồn quan hệ"
      },
      {
        "zh": "拓展人脉",
        "py": "tuòzhǎn rénmài",
        "vn": "mở rộng mạng lưới quan hệ"
      },
      {
        "zh": "人脉广",
        "py": "rénmài guǎng",
        "vn": "quan hệ rộng"
      },
      {
        "zh": "积累人脉",
        "py": "jīlěi rénmài",
        "vn": "tích luỹ quan hệ"
      }
    ],
    "patterns": [
      {
        "s": "拓展／积累 + 人脉",
        "m": "mở rộng / tích luỹ quan hệ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Quan hệ rộng thì đúng là tốt, nhưng thực lực mới là gốc rễ.",
        "answer": "人脉广固然好，但实力才是根本。",
        "answerPy": "Rénmài guǎng gùrán hǎo, dàn shílì cái shì gēnběn.",
        "note": "固然……但…… (HSK 6) = đúng là… nhưng….",
        "pair": "固然……但……"
      },
      {
        "promptLang": "vi",
        "prompt": "Sinh viên mới ra trường chẳng có bao nhiêu quan hệ, chỉ có thể tích luỹ từ từ.",
        "answer": "刚毕业的大学生没有多少人脉，只能慢慢积累。",
        "answerPy": "Gāng bìyè de dàxuéshēng méiyǒu duōshao rénmài, zhǐnéng mànmàn jīlěi.",
        "note": "没有多少 = chẳng có bao nhiêu.",
        "pair": "没有多少……"
      }
    ]
  },
  {
    "n": 39,
    "zh": "调转",
    "py": "diàozhuǎn",
    "pos": "Động từ",
    "vn": "điều chuyển (công tác, vị trí); quay ngược lại",
    "hv": "điều chuyển",
    "em": "🔀",
    "lesson": 1,
    "explain": [
      "Điều động, chuyển đổi (调动转换): 调转工作 (chuyển công tác), 调转岗位 (chuyển vị trí làm việc). 调 ở đây đọc diào (điều động), không đọc tiáo (điều chỉnh).",
      "Văn viết, dùng trong ngữ cảnh cơ quan, nhân sự. Cũng có nghĩa “quay ngược lại” (调转方向, 调转车头). (từ mở rộng *)"
    ],
    "usage": "调转工作, 调转岗位, 调转方向, 调转到……",
    "collo": [
      "调转工作",
      "调转岗位",
      "调转方向",
      "调转车头"
    ],
    "ex_zh": "但我走到今天，却没有为找工作、调转岗位送过一次礼。",
    "ex_py": "Dàn wǒ zǒudào jīntiān, què méiyǒu wèi zhǎo gōngzuò, diàozhuǎn gǎngwèi sòng guò yí cì lǐ.",
    "ex_vn": "Nhưng tôi đi được đến hôm nay mà chưa từng biếu xén lần nào để xin việc hay chuyển vị trí công tác.",
    "exList": [
      {
        "zh": "但我走到今天，却没有为找工作、调转岗位送过一次礼。",
        "py": "Dàn wǒ zǒudào jīntiān, què méiyǒu wèi zhǎo gōngzuò, diàozhuǎn gǎngwèi sòng guò yí cì lǐ.",
        "vn": "Nhưng tôi đi được đến hôm nay mà chưa từng biếu xén lần nào để xin việc hay chuyển vị trí công tác."
      },
      {
        "zh": "她想调转到离家近一点儿的部门工作。",
        "py": "Tā xiǎng diàozhuǎn dào lí jiā jìn yìdiǎnr de bùmén gōngzuò.",
        "vn": "Cô ấy muốn chuyển sang làm ở một bộ phận gần nhà hơn."
      },
      {
        "zh": "听到身后有人叫他，他马上调转方向走了回来。",
        "py": "Tīngdào shēn hòu yǒurén jiào tā, tā mǎshàng diàozhuǎn fāngxiàng zǒu le huílai.",
        "vn": "Nghe phía sau có người gọi, anh ấy lập tức quay ngược lại đi về."
      }
    ],
    "colloFull": [
      {
        "zh": "调转工作",
        "py": "diàozhuǎn gōngzuò",
        "vn": "chuyển công tác"
      },
      {
        "zh": "调转岗位",
        "py": "diàozhuǎn gǎngwèi",
        "vn": "chuyển vị trí làm việc"
      },
      {
        "zh": "调转方向",
        "py": "diàozhuǎn fāngxiàng",
        "vn": "đổi hướng, quay lại"
      },
      {
        "zh": "调转车头",
        "py": "diàozhuǎn chē tóu",
        "vn": "quay đầu xe"
      }
    ],
    "patterns": [
      {
        "s": "调转 + 到 + nơi／bộ phận",
        "m": "chuyển (công tác) sang…"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Làm ở phòng kỹ thuật ba năm, anh ấy được chuyển sang phòng kinh doanh.",
        "answer": "在技术部干了三年以后，他被调转到了销售部。",
        "answerPy": "Zài jìshù bù gān le sān nián yǐhòu, tā bèi diàozhuǎn dào le xiāoshòu bù.",
        "note": "被调转到 = được điều chuyển sang.",
        "pair": "被……"
      },
      {
        "promptLang": "vi",
        "prompt": "Muốn chuyển công tác thì phải nộp đơn trước một tháng.",
        "answer": "要想调转工作，得提前一个月提出申请。",
        "answerPy": "Yào xiǎng diàozhuǎn gōngzuò, děi tíqián yí ge yuè tíchū shēnqǐng.",
        "note": "提出申请 = nộp đơn; 得 (děi) = phải.",
        "pair": "要想……，得……"
      }
    ]
  },
  {
    "n": 40,
    "zh": "渺茫",
    "py": "miǎománg",
    "pos": "Tính từ",
    "vn": "mờ mịt, mong manh, xa vời",
    "hv": "diểu mang",
    "em": "🌫️",
    "lesson": 1,
    "explain": [
      "Không nắm chắc nên khó mà trông đợi (因没有把握而难以预期): 希望渺茫 (hy vọng mong manh), 前途渺茫 (tương lai mờ mịt), 机会渺茫.",
      "Nghĩa gốc: xa xôi mờ mịt, nhìn không rõ. Văn viết. Tiếng Việt: “mong manh”, “mờ mịt”, “xa vời”. (từ mở rộng *)"
    ],
    "usage": "希望渺茫, 前途渺茫, 机会渺茫, 感觉很渺茫",
    "collo": [
      "希望渺茫",
      "前途渺茫",
      "机会渺茫",
      "感觉很渺茫"
    ],
    "ex_zh": "家里头帮助你进入名校的机会真的很渺茫。",
    "ex_py": "Jiā lǐtou bāngzhù nǐ jìnrù míngxiào de jīhuì zhēn de hěn miǎománg.",
    "ex_vn": "Cơ hội gia đình giúp bạn vào trường danh tiếng thật sự rất mong manh.",
    "exList": [
      {
        "zh": "家里头帮助你进入名校的机会真的很渺茫。",
        "py": "Jiā lǐtou bāngzhù nǐ jìnrù míngxiào de jīhuì zhēn de hěn miǎománg.",
        "vn": "Cơ hội gia đình giúp bạn vào trường danh tiếng thật sự rất mong manh."
      },
      {
        "zh": "地震后，由于天气情况恶劣，气温太低，找到受伤孩子的希望非常渺茫。",
        "py": "Dìzhèn hòu, yóuyú tiānqì qíngkuàng èliè, qìwēn tài dī, zhǎodào shòushāng háizi de xīwàng fēicháng miǎománg.",
        "vn": "Sau trận động đất, do thời tiết khắc nghiệt, nhiệt độ quá thấp, hy vọng tìm thấy những đứa trẻ bị thương vô cùng mong manh."
      },
      {
        "zh": "马上就要毕业了，我还没有找到合适的工作，难免会觉得前途渺茫。",
        "py": "Mǎshàng jiù yào bìyè le, wǒ hái méiyǒu zhǎodào héshì de gōngzuò, nánmiǎn huì juéde qiántú miǎománg.",
        "vn": "Sắp tốt nghiệp đến nơi mà tôi vẫn chưa tìm được việc phù hợp, khó tránh khỏi cảm thấy tương lai mờ mịt."
      }
    ],
    "colloFull": [
      {
        "zh": "希望渺茫",
        "py": "xīwàng miǎománg",
        "vn": "hy vọng mong manh"
      },
      {
        "zh": "前途渺茫",
        "py": "qiántú miǎománg",
        "vn": "tương lai mờ mịt"
      },
      {
        "zh": "机会渺茫",
        "py": "jīhuì miǎománg",
        "vn": "cơ hội xa vời"
      },
      {
        "zh": "感觉很渺茫",
        "py": "gǎnjué hěn miǎománg",
        "vn": "cảm thấy mờ mịt"
      }
    ],
    "patterns": [
      {
        "s": "(希望／机会／前途) + 很／非常 + 渺茫",
        "m": "(hy vọng / cơ hội / tương lai) rất mong manh"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Dù hy vọng mong manh, chúng tôi vẫn không bỏ cuộc.",
        "answer": "尽管希望渺茫，我们还是没有放弃。",
        "answerPy": "Jǐnguǎn xīwàng miǎománg, wǒmen háishi méiyǒu fàngqì.",
        "note": "尽管……还是…… (HSK 5).",
        "pair": "尽管……还是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Đội bóng thua liền hai trận, cơ hội vào chung kết càng mong manh hơn.",
        "answer": "球队连输两场，进入决赛的机会更加渺茫了。",
        "answerPy": "Qiúduì lián shū liǎng chǎng, jìnrù juésài de jīhuì gèngjiā miǎománg le.",
        "note": "连 + V + số lượng = liên tiếp.",
        "pair": "更加……了"
      }
    ]
  },
  {
    "n": 41,
    "zh": "寒门",
    "py": "hánmén",
    "pos": "Danh từ",
    "vn": "nhà nghèo, hàn môn",
    "hv": "hàn môn",
    "em": "🏚️",
    "lesson": 1,
    "explain": [
      "Gia đình nghèo khó (贫困的家庭): 出身寒门, 寒门子弟, 寒门学子. Tiếng Việt có “hàn vi”, “nhà hàn môn”.",
      "Tục ngữ 寒门出贵子: nhà nghèo sinh con quý (con nhà nghèo mà thành đạt). Văn viết, sắc thái trang trọng, cảm thông. (từ mở rộng *)"
    ],
    "usage": "出身寒门, 寒门子弟, 寒门学子, 寒门出贵子",
    "collo": [
      "出身寒门",
      "寒门学子",
      "寒门子弟",
      "寒门出贵子"
    ],
    "ex_zh": "我希望高考能使很多寒门孩子有成为富一代的可能。",
    "ex_py": "Wǒ xīwàng gāokǎo néng shǐ hěn duō hánmén háizi yǒu chéngwéi fùyīdài de kěnéng.",
    "ex_vn": "Tôi mong kỳ thi đại học cho nhiều đứa trẻ nhà nghèo cơ hội trở thành thế hệ làm giàu đầu tiên.",
    "exList": [
      {
        "zh": "我希望高考能使很多寒门孩子有成为富一代的可能。",
        "py": "Wǒ xīwàng gāokǎo néng shǐ hěn duō hánmén háizi yǒu chéngwéi fùyīdài de kěnéng.",
        "vn": "Tôi mong kỳ thi đại học cho nhiều đứa trẻ nhà nghèo cơ hội trở thành thế hệ làm giàu đầu tiên."
      },
      {
        "zh": "很多优秀的运动员出身寒门，他们通过努力成为世界冠军。",
        "py": "Hěn duō yōuxiù de yùndòngyuán chūshēn hánmén, tāmen tōngguò nǔlì chéngwéi shìjiè guànjūn.",
        "vn": "Nhiều vận động viên xuất sắc xuất thân nhà nghèo, họ đã trở thành nhà vô địch thế giới nhờ nỗ lực."
      },
      {
        "zh": "过去我们常说寒门出贵子，是因为他们有压力，也迫切需要改变自己和家人的生活。",
        "py": "Guòqu wǒmen cháng shuō hánmén chū guìzǐ, shì yīnwèi tāmen yǒu yālì, yě pòqiè xūyào gǎibiàn zìjǐ hé jiārén de shēnghuó.",
        "vn": "Ngày trước người ta hay nói nhà nghèo sinh con quý, vì những đứa trẻ ấy có áp lực và rất khát khao thay đổi cuộc sống của bản thân và gia đình."
      }
    ],
    "colloFull": [
      {
        "zh": "出身寒门",
        "py": "chūshēn hánmén",
        "vn": "xuất thân nhà nghèo"
      },
      {
        "zh": "寒门学子",
        "py": "hánmén xuézǐ",
        "vn": "học trò nhà nghèo"
      },
      {
        "zh": "寒门子弟",
        "py": "hánmén zǐdì",
        "vn": "con em nhà nghèo"
      },
      {
        "zh": "寒门出贵子",
        "py": "hánmén chū guìzǐ",
        "vn": "nhà nghèo sinh con quý"
      }
    ],
    "patterns": [
      {
        "s": "出身 + 寒门",
        "m": "xuất thân nhà nghèo"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nhiều người xuất thân nhà nghèo đã thay đổi số phận nhờ học hành.",
        "answer": "很多出身寒门的人通过读书改变了命运。",
        "answerPy": "Hěn duō chūshēn hánmén de rén tōngguò dúshū gǎibiàn le mìngyùn.",
        "note": "通过 + cách thức = nhờ, thông qua.",
        "pair": "通过……"
      },
      {
        "promptLang": "vi",
        "prompt": "Có người nói bây giờ nhà nghèo khó sinh con quý, bạn có đồng ý không?",
        "answer": "有人说现在寒门难出贵子，你同意吗？",
        "answerPy": "Yǒurén shuō xiànzài hánmén nán chū guìzǐ, nǐ tóngyì ma?",
        "note": "难 + V = khó mà.",
        "pair": "难……"
      }
    ]
  }
];

var dialogData = [
  {
    "scene": "课文1 · 没有高考，你怎么拼得过富二代？ · Nguồn: 白岩松, 访谈节目《我们》",
    "preQuiz": [
      {
        "q": "中国是哪一年恢复高考的？",
        "opts": [
          "1976年",
          "1977年",
          "1985年"
        ],
        "ans": 1
      },
      {
        "q": "作者认为，恢复高考恢复的“更是”什么？",
        "opts": [
          "几代人对公平、尊严的梦想",
          "大学的招生人数",
          "学生的考试成绩"
        ],
        "ans": 0
      },
      {
        "q": "作者把“国家兴亡，匹夫有责”改成了什么？",
        "opts": [
          "国家兴亡，学子有责",
          "国家兴亡，学子有路，匹夫有责",
          "国家兴亡，人人有路"
        ],
        "ans": 1
      },
      {
        "q": "作者高考时的第一志愿是哪所学校？",
        "opts": [
          "北京大学",
          "武汉大学",
          "北京广播学院"
        ],
        "ans": 2
      },
      {
        "q": "作者的爱人当年是什么情况？",
        "opts": [
          "镇江文科状元",
          "北京大学的老师",
          "没有考上大学"
        ],
        "ans": 0
      },
      {
        "q": "作者认为，80年代的学生选学校和今天有什么不同？",
        "opts": [
          "更看重学校的名气",
          "更多挑选自己想去的学校和专业",
          "完全由父母决定"
        ],
        "ans": 1
      },
      {
        "q": "对于部分高考名校，作者原来持什么态度？",
        "opts": [
          "非常赞赏",
          "坚决反对",
          "中立"
        ],
        "ans": 2
      },
      {
        "q": "毛坦厂中学的学生大多来自什么样的家庭？",
        "opts": [
          "打工者的家庭",
          "官员的家庭",
          "富裕的家庭"
        ],
        "ans": 0
      },
      {
        "q": "孩子们出发去参加高考时，出现了什么场面？",
        "opts": [
          "学校放假三天",
          "上万人守着大客车",
          "家长都去北京送考"
        ],
        "ans": 1
      },
      {
        "q": "作者愿意用什么态度面对毛坦厂中学？",
        "opts": [
          "嘲讽",
          "温情",
          "批评"
        ],
        "ans": 1
      },
      {
        "q": "1985年作者班上的同学留言更多谈的是什么？",
        "opts": [
          "人生",
          "发财",
          "物质"
        ],
        "ans": 0
      },
      {
        "q": "作者说自己“没有任何的门路”，主要是想说明什么？",
        "opts": [
          "他找工作送过很多礼",
          "没有关系也能靠自己走到今天",
          "北京的亲戚帮了他很多"
        ],
        "ans": 1
      },
      {
        "q": "作者希望高考能给寒门孩子带来什么？",
        "opts": [
          "一定拼得过富二代",
          "马上成为富二代",
          "成为富一代、改变家庭生活的可能"
        ],
        "ans": 2
      }
    ],
    "lines": [
      {
        "sp": 0,
        "zh": "没有高考你拼得过富二代吗？按说这样的说法未免过于绝对，却是非常现实的话题，可换一个角度，你说我能不知道高考有多少毛病和问题吗？",
        "py": "Méiyǒu gāokǎo nǐ pīn de guò fù'èrdài ma? Ànshuō zhèyàng de shuōfǎ wèimiǎn guòyú juéduì, què shì fēicháng xiànshí de huàtí, kě huàn yí ge jiǎodù, nǐ shuō wǒ néng bù zhīdao gāokǎo yǒu duōshao máobing hé wèntí ma?",
        "vn": "Không có thi đại học thì bạn đọ nổi với “phú nhị đại” sao? Lẽ ra cách nói này hơi quá tuyệt đối, nhưng đó lại là một chủ đề rất thực tế. Có điều nhìn từ góc độ khác, bạn bảo tôi lại không biết kỳ thi đại học có bao nhiêu khuyết điểm, bao nhiêu vấn đề hay sao?"
      },
      {
        "sp": 0,
        "zh": "1977年9月，中国教育部决定恢复停止了十余年的大学招生考试，这恢复的不只是高考，更是几代中国人对于公平、尊严的梦想。",
        "py": "1977 nián 9 yuè, Zhōngguó Jiàoyùbù juédìng huīfù tíngzhǐ le shí yú nián de dàxué zhāoshēng kǎoshì, zhè huīfù de bù zhǐshì gāokǎo, gèng shì jǐ dài Zhōngguórén duìyú gōngpíng, zūnyán de mèngxiǎng.",
        "vn": "Tháng 9 năm 1977, Bộ Giáo dục Trung Quốc quyết định khôi phục kỳ thi tuyển sinh đại học đã bị dừng hơn mười năm. Thứ được khôi phục không chỉ là kỳ thi đại học, mà còn là giấc mơ về công bằng và phẩm giá của mấy thế hệ người Trung Quốc."
      },
      {
        "sp": 0,
        "zh": "中国历来流传着一句话：“国家兴亡，匹夫有责。”我觉得有了“恢复高考”这事，应该稍稍对前面的话加以改动：“国家兴亡，学子有路，匹夫有责”。",
        "py": "Zhōngguó lìlái liúchuán zhe yí jù huà: “guójiā xīngwáng, pǐfū yǒuzé.” Wǒ juéde yǒu le “huīfù gāokǎo” zhè shì, yīnggāi shāoshāo duì qiánmian de huà jiāyǐ gǎidòng: “guójiā xīngwáng, xuézǐ yǒu lù, pǐfū yǒuzé”.",
        "vn": "Ở Trung Quốc xưa nay vẫn lưu truyền câu: “Quốc gia hưng vong, thất phu hữu trách” (nước nhà thịnh suy, người dân thường cũng có trách nhiệm). Tôi nghĩ đã có chuyện “khôi phục thi đại học” thì nên sửa câu ấy đi một chút: “Nước nhà thịnh suy — sĩ tử có đường tiến thân, người dân thường có trách nhiệm.”"
      },
      {
        "sp": 0,
        "zh": "80年代的高考和当代高考概念是不一样的，当年我所有的科目都是满分，我报考学校的第一志愿就是北京广播学院，第二志愿是武汉大学，第三志愿是北京大学。",
        "py": "80 niándài de gāokǎo hé dāngdài gāokǎo gàiniàn shì bù yíyàng de, dāngnián wǒ suǒyǒu de kēmù dōu shì mǎnfēn, wǒ bàokǎo xuéxiào de dì yí zhìyuàn jiùshì Běijīng Guǎngbō Xuéyuàn, dì èr zhìyuàn shì Wǔhàn Dàxué, dì sān zhìyuàn shì Běijīng Dàxué.",
        "vn": "Thi đại học những năm 80 và thi đại học thời nay là hai khái niệm khác nhau. Năm ấy tôi được điểm tối đa tất cả các môn; nguyện vọng 1 tôi đăng ký là Học viện Phát thanh Bắc Kinh, nguyện vọng 2 là Đại học Vũ Hán, nguyện vọng 3 mới là Đại học Bắc Kinh."
      },
      {
        "sp": 0,
        "zh": "后来我经常和我爱人开玩笑，她是镇江文科状元，明明能够去中国所有的名牌学校，但是偏偏莫名其妙地报考了北京广播学院。这反倒说明，那个时候大家更多的是挑选自己想去的学校和专业，不像今天已经变成了不管学生喜不喜欢，必须要去某所高校的现象。",
        "py": "Hòulái wǒ jīngcháng hé wǒ àiren kāiwánxiào, tā shì Zhènjiāng wénkē zhuàngyuán, míngmíng nénggòu qù Zhōngguó suǒyǒu de míngpái xuéxiào, dànshì piānpiān mòmíngqímiào de bàokǎo le Běijīng Guǎngbō Xuéyuàn. Zhè fǎndào shuōmíng, nàge shíhou dàjiā gèng duō de shì tiāoxuǎn zìjǐ xiǎng qù de xuéxiào hé zhuānyè, bú xiàng jīntiān yǐjīng biànchéng le bùguǎn xuésheng xǐ bu xǐhuan, bìxū yào qù mǒu suǒ gāoxiào de xiànxiàng.",
        "vn": "Sau này tôi hay đùa với vợ: cô ấy là thủ khoa khối xã hội của Trấn Giang, rõ ràng có thể vào bất cứ trường danh tiếng nào ở Trung Quốc, vậy mà chẳng hiểu sao lại cứ đăng ký thi vào Học viện Phát thanh Bắc Kinh. Điều đó trái lại cho thấy, hồi ấy mọi người chủ yếu chọn ngôi trường và chuyên ngành mình muốn học, chứ không như bây giờ, đã thành ra cái cảnh học sinh thích hay không cũng phải vào bằng được một trường nào đó."
      },
      {
        "sp": 0,
        "zh": "对于部分高考名校，我持中立态度，不一定赞赏，但是也不便于直接批评。毛坦厂我们做了两期的节目，回来改变了我的态度。",
        "py": "Duìyú bùfen gāokǎo míngxiào, wǒ chí zhōnglì tàidu, bù yídìng zànshǎng, dànshì yě bú biànyú zhíjiē pīpíng. Máotǎnchǎng wǒmen zuò le liǎng qī de jiémù, huílai gǎibiàn le wǒ de tàidu.",
        "vn": "Với một số “trường danh tiếng chuyên luyện thi đại học”, tôi giữ thái độ trung lập: không hẳn tán thưởng, nhưng cũng không tiện phê phán thẳng. Chúng tôi đã làm hai số chương trình về Mao Thản Xưởng, và chuyến đi ấy đã thay đổi thái độ của tôi."
      },
      {
        "sp": 0,
        "zh": "很多官家子弟、富家子弟费尽心机找人把孩子送到竞争门槛较高的高考名校，而那些没有一定的财富、权力的家庭根本进不去这些学校的大门。然而毛坦厂中学并非如此，毛坦厂相当多的学生是打工者的孩子，把院墙外柳树当神树祭拜的，都不是富裕的父母。",
        "py": "Hěn duō guānjiā zǐdì, fùjiā zǐdì fèijìn-xīnjī zhǎo rén bǎ háizi sòngdào jìngzhēng ménkǎn jiào gāo de gāokǎo míngxiào, ér nàxiē méiyǒu yídìng de cáifù, quánlì de jiātíng gēnběn jìn bu qù zhèxiē xuéxiào de dàmén. Rán'ér Máotǎnchǎng zhōngxué bìngfēi rúcǐ, Máotǎnchǎng xiāngdāng duō de xuésheng shì dǎgōngzhě de háizi, bǎ yuànqiáng wài liǔshù dāng shénshù jìbài de, dōu bú shì fùyù de fùmǔ.",
        "vn": "Nhiều nhà quan, nhà giàu tìm đủ mọi cách nhờ vả để đưa con vào những trường luyện thi danh tiếng có ngưỡng cạnh tranh cao, còn những gia đình không có chút của cải, quyền lực nào thì căn bản không bước qua nổi cánh cổng các trường ấy. Thế nhưng trường trung học Mao Thản Xưởng hoàn toàn không như vậy: rất nhiều học sinh ở đây là con của người đi làm thuê; những người coi cây liễu ngoài tường trường là cây thần để vái lạy đều không phải những bậc cha mẹ giàu có."
      },
      {
        "sp": 0,
        "zh": "毛坦厂中学的背后是非常卑微的家庭，父亲在外打工，母亲轮流给三四个孩子做饭。孩子出发去参加高考时，上万人守着大客车，这些孩子身上寄托着一个又一个非常普通甚至卑微的家庭梦想。",
        "py": "Máotǎnchǎng zhōngxué de bèihòu shì fēicháng bēiwēi de jiātíng, fùqīn zài wài dǎgōng, mǔqīn lúnliú gěi sān sì ge háizi zuòfàn. Háizi chūfā qù cānjiā gāokǎo shí, shàngwàn rén shǒu zhe dà kèchē, zhèxiē háizi shēnshang jìtuō zhe yí ge yòu yí ge fēicháng pǔtōng shènzhì bēiwēi de jiātíng mèngxiǎng.",
        "vn": "Đằng sau trường Mao Thản Xưởng là những gia đình vô cùng nhỏ bé: bố đi làm thuê nơi xa, các bà mẹ thay phiên nhau nấu cơm cho ba bốn đứa trẻ. Ngày các em lên đường đi thi đại học, hàng vạn người đứng canh quanh những chiếc xe khách; trên vai các em là giấc mơ của biết bao gia đình rất đỗi bình thường, thậm chí nhỏ bé."
      },
      {
        "sp": 0,
        "zh": "把高考作为人生梦想是可喜和值得鼓励的，无论如何我都做不出任何嘲讽毛坦厂中学的事情。可能这里有很多我们不一定认同的涉及到教育体制、应试教育的东西，但是我愿意用温情去面对这样的事情。更重要的是，我祝福这些普通的家庭，希望高考能改变他们的命运。",
        "py": "Bǎ gāokǎo zuòwéi rénshēng mèngxiǎng shì kěxǐ hé zhíde gǔlì de, wúlùn rúhé wǒ dōu zuò bu chū rènhé cháofěng Máotǎnchǎng zhōngxué de shìqing. Kěnéng zhèli yǒu hěn duō wǒmen bù yídìng rèntóng de shèjí dào jiàoyù tǐzhì, yìngshì jiàoyù de dōngxi, dànshì wǒ yuànyì yòng wēnqíng qù miànduì zhèyàng de shìqing. Gèng zhòngyào de shì, wǒ zhùfú zhèxiē pǔtōng de jiātíng, xīwàng gāokǎo néng gǎibiàn tāmen de mìngyùn.",
        "vn": "Coi thi đại học là ước mơ của đời mình là điều đáng mừng và đáng khích lệ; dù thế nào đi nữa, tôi cũng không thể làm bất cứ điều gì chế giễu trường Mao Thản Xưởng. Có thể ở đây có nhiều điều liên quan đến thể chế giáo dục, đến lối giáo dục thi cử mà chúng ta chưa chắc đã đồng tình, nhưng tôi muốn nhìn những chuyện như thế bằng sự ấm áp. Quan trọng hơn, tôi cầu chúc cho những gia đình bình thường ấy, mong kỳ thi đại học có thể thay đổi số phận của họ."
      },
      {
        "sp": 0,
        "zh": "回想1985年的时候，我们班同学在高考留言板上的留言，如果按现在的话来说，更多应该是谈高考、谈梦想，相反的是，那个时候更多谈人生，其中谈发财、物质只有一两个，少之又少。",
        "py": "Huíxiǎng 1985 nián de shíhou, wǒmen bān tóngxué zài gāokǎo liúyánbǎn shàng de liúyán, rúguǒ àn xiànzài de huà láishuō, gèng duō yīnggāi shì tán gāokǎo, tán mèngxiǎng, xiāngfǎn de shì, nàge shíhou gèng duō tán rénshēng, qízhōng tán fācái, wùzhì zhǐyǒu yì liǎng ge, shǎozhīyòushǎo.",
        "vn": "Nhớ lại năm 1985, những lời bạn bè lớp tôi viết trên bảng lưu bút trước kỳ thi đại học — nếu theo cách nghĩ bây giờ thì chắc phần nhiều sẽ nói về thi cử, về ước mơ; trái lại, hồi ấy mọi người nói nhiều hơn về cuộc đời, trong đó bàn chuyện làm giàu, chuyện vật chất chỉ có một hai người, hiếm hoi vô cùng."
      },
      {
        "sp": 0,
        "zh": "我们没有任何的门路，我母亲就是一名普通的老师，父亲在76年就去世了。当年在北京我没有亲戚和熟悉的人脉，但我走到今天，却没有为找工作、调转岗位送过一次礼，不也走到今天了吗？",
        "py": "Wǒmen méiyǒu rènhé de ménlù, wǒ mǔqīn jiùshì yì míng pǔtōng de lǎoshī, fùqīn zài 76 nián jiù qùshì le. Dāngnián zài Běijīng wǒ méiyǒu qīnqi hé shúxi de rénmài, dàn wǒ zǒudào jīntiān, què méiyǒu wèi zhǎo gōngzuò, diàozhuǎn gǎngwèi sòng guò yí cì lǐ, bù yě zǒudào jīntiān le ma?",
        "vn": "Chúng tôi chẳng có đường dây quan hệ nào: mẹ tôi chỉ là một giáo viên bình thường, bố tôi mất từ năm 76. Hồi ấy ở Bắc Kinh tôi không có họ hàng, cũng chẳng có mối quen biết nào; vậy mà tôi đi được đến hôm nay, chưa từng biếu quà lần nào để xin việc hay để chuyển vị trí công tác — chẳng phải vẫn đi được đến hôm nay đó sao?"
      },
      {
        "sp": 0,
        "zh": "如果现在的年轻人说生活中有很多糟糕的东西，当然有。但是要去相信还有另外一种方式能够改变命运，那就是高考。如果你不用分数考出去，家里头帮助你进入名校的机会真的很渺茫。",
        "py": "Rúguǒ xiànzài de niánqīngrén shuō shēnghuó zhōng yǒu hěn duō zāogāo de dōngxi, dāngrán yǒu. Dànshì yào qù xiāngxìn hái yǒu lìngwài yì zhǒng fāngshì nénggòu gǎibiàn mìngyùn, nà jiùshì gāokǎo. Rúguǒ nǐ búyòng fēnshù kǎo chūqu, jiā lǐtou bāngzhù nǐ jìnrù míngxiào de jīhuì zhēn de hěn miǎománg.",
        "vn": "Nếu người trẻ bây giờ nói cuộc sống có nhiều điều tệ hại, thì đúng là có thật. Nhưng phải tin rằng vẫn còn một cách khác có thể thay đổi số phận, đó chính là thi đại học. Nếu bạn không dùng điểm số để thi thoát ra ngoài, thì cơ hội gia đình giúp bạn vào trường danh tiếng thật sự rất mong manh."
      },
      {
        "sp": 0,
        "zh": "我希望高考能使很多寒门孩子有成为富一代的可能，一个人上了大学，改变了这个家庭。也许最终你依然拼不过富二代，但是你可能改变自己家庭的生活。",
        "py": "Wǒ xīwàng gāokǎo néng shǐ hěn duō hánmén háizi yǒu chéngwéi fùyīdài de kěnéng, yí ge rén shàng le dàxué, gǎibiàn le zhège jiātíng. Yěxǔ zuìzhōng nǐ yīrán pīn bu guò fù'èrdài, dànshì nǐ kěnéng gǎibiàn zìjǐ jiātíng de shēnghuó.",
        "vn": "Tôi mong kỳ thi đại học cho thật nhiều đứa trẻ nhà nghèo cơ hội trở thành “thế hệ giàu đầu tiên”: một người vào được đại học là thay đổi cả một gia đình. Có lẽ rốt cuộc bạn vẫn không đọ nổi với “phú nhị đại”, nhưng bạn có thể thay đổi cuộc sống của chính gia đình mình."
      }
    ]
  }
];

var synonymData = [
  {
    "pair": "偏偏 — 明明",
    "same": "Đều là PHÓ TỪ, đều xuất hiện trong câu có ý TRÁI NGƯỢC, mang cảm xúc ngạc nhiên hoặc bực bội; rất hay đi chung với nhau: 明明 A，却偏偏 B.",
    "sameEx": {
      "zh": "他明明知道我在等他，却偏偏不打电话。",
      "vn": "Anh ấy rõ ràng biết tôi đang đợi, vậy mà lại cứ không gọi điện."
    },
    "items": [
      {
        "word": "偏偏",
        "points": [
          "Nhấn vào HÀNH ĐỘNG cố tình làm ngược yêu cầu, lời khuyên (他偏偏要去) — “lại cứ, cứ nhất quyết”.",
          "Hoặc nói sự việc xảy ra trái mong muốn — “khổ nỗi, trớ trêu thay” (我要出门，偏偏下雨了).",
          "Thường đứng ở VẾ SAU, sau 却 / 但是; có thể đứng trước chủ ngữ (偏偏他不在)."
        ],
        "ex": [
          {
            "zh": "我让他早点儿睡，他偏偏要看完这部电影。",
            "vn": "Tôi bảo cậu ấy ngủ sớm, cậu ấy lại cứ đòi xem hết bộ phim."
          },
          {
            "zh": "我急着找他商量事情，偏偏他出差了。",
            "vn": "Tôi đang gấp tìm anh ấy bàn việc, khổ nỗi anh ấy lại đi công tác."
          }
        ]
      },
      {
        "word": "明明",
        "points": [
          "Nhấn vào SỰ THẬT rõ ràng, hiển nhiên — “rõ ràng, rành rành”.",
          "Thường đứng ở VẾ TRƯỚC, vế sau có 却 / 可是 / 还 nêu điều trái với sự thật ấy.",
          "Không có nghĩa “cố tình làm ngược” hay “khổ nỗi”; hay dùng trong câu trách móc, chất vấn."
        ],
        "ex": [
          {
            "zh": "你明明看见我了，为什么不打招呼？",
            "vn": "Cậu rõ ràng đã nhìn thấy tớ, sao không chào?"
          },
          {
            "zh": "这道题明明不难，可我考试时就是想不起来。",
            "vn": "Câu này rõ ràng không khó, vậy mà lúc thi tôi cứ không nhớ ra."
          }
        ]
      }
    ],
    "quiz": [
      {
        "sentence": "大家都劝他休息，他＿＿要把工作做完再走。",
        "options": [
          "偏偏",
          "明明"
        ],
        "answer": "偏偏",
        "why": "Cố tình làm ngược lời khuyên → 偏偏."
      },
      {
        "sentence": "这件事＿＿是你做的，你还不承认？",
        "options": [
          "偏偏",
          "明明"
        ],
        "answer": "明明",
        "why": "Nhấn sự thật rành rành để trách → 明明."
      },
      {
        "sentence": "我想安安静静看会儿书，楼上＿＿开始装修了。",
        "options": [
          "偏偏",
          "明明"
        ],
        "answer": "偏偏",
        "why": "Sự việc trái mong muốn (khổ nỗi) → 偏偏."
      },
      {
        "sentence": "他＿＿有能力考上名校，却选择了离家近的大学。",
        "options": [
          "偏偏",
          "明明"
        ],
        "answer": "明明",
        "why": "Vế trước nêu sự thật rõ ràng, vế sau có 却 → 明明."
      }
    ]
  },
  {
    "pair": "反倒 — 反而",
    "same": "Đều là PHÓ TỪ, nghĩa như nhau: kết quả trái ngược với lẽ thường hoặc dự đoán; đều đứng sau chủ ngữ, trước động từ. Phần lớn trường hợp thay nhau được.",
    "sameEx": {
      "zh": "吃了药，他的病不但没好，反倒／反而更重了。",
      "vn": "Uống thuốc xong, bệnh anh ấy chẳng những không đỡ mà trái lại còn nặng hơn."
    },
    "items": [
      {
        "word": "反倒",
        "points": [
          "Nghĩa = 反而, nhưng sắc thái KHẨU NGỮ hơn một chút.",
          "Hay gặp trong lời kể, lời nói hằng ngày (như bài khoá của Bạch Nham Tùng — vốn là một buổi trò chuyện).",
          "Ít dùng trong văn bản rất trang trọng (công văn, luận văn)."
        ],
        "ex": [
          {
            "zh": "我好心提醒他，他反倒怪我多管闲事。",
            "vn": "Tôi có ý tốt nhắc anh ấy, anh ấy lại trách tôi lo chuyện bao đồng."
          },
          {
            "zh": "雨下得这么大，路上的车反倒比平时少。",
            "vn": "Mưa to thế này mà xe trên đường trái lại còn ít hơn mọi ngày."
          }
        ]
      },
      {
        "word": "反而",
        "points": [
          "Dùng được cả khẩu ngữ lẫn VĂN VIẾT, phổ biến hơn 反倒.",
          "Thường gặp trong văn nghị luận: 不但不……，反而……; 非但没有……，反而…….",
          "Trong bài viết (写作) nên ưu tiên 反而."
        ],
        "ex": [
          {
            "zh": "过度保护孩子，非但不能帮助他们成长，反而会让他们失去独立能力。",
            "vn": "Bảo bọc con quá mức chẳng những không giúp con trưởng thành, trái lại còn khiến con mất khả năng tự lập."
          },
          {
            "zh": "价格降低以后，产品的销量反而下降了。",
            "vn": "Sau khi hạ giá, doanh số sản phẩm trái lại còn giảm."
          }
        ]
      }
    ],
    "quiz": [
      {
        "sentence": "减少作业以后，学生的成绩＿＿提高了。",
        "options": [
          "反倒",
          "反而"
        ],
        "answer": "反而",
        "both": true,
        "why": "Cả hai đều đúng; trong văn viết nghiêng về 反而, lời nói thường dùng 反倒 cũng được."
      },
      {
        "sentence": "学术论文：这一政策非但没有缓解交通压力，＿＿加重了城市拥堵。",
        "options": [
          "反倒",
          "反而"
        ],
        "answer": "反而",
        "why": "Văn bản học thuật, trang trọng → 反而 tự nhiên hơn."
      },
      {
        "sentence": "嗨，你说怪不怪？我越想睡，＿＿越睡不着。",
        "options": [
          "反倒",
          "反而"
        ],
        "answer": "反倒",
        "both": true,
        "why": "Lời nói thân mật: cả hai đều được, 反倒 nghe khẩu ngữ, tự nhiên hơn."
      },
      {
        "sentence": "他犯了错不但不道歉，＿＿说别人的不是。",
        "options": [
          "反倒",
          "反而"
        ],
        "answer": "反倒",
        "both": true,
        "why": "Khung 不但不……，反倒／反而……: cả hai đều đúng."
      }
    ]
  },
  {
    "pair": "历来 — 从来",
    "same": "Đều là PHÓ TỪ THỜI GIAN, nghĩa “từ trước đến nay”, nói về một tình trạng kéo dài từ quá khứ đến hiện tại; đều đứng trước động từ.",
    "sameEx": {
      "zh": "这家公司历来／从来重视产品质量。",
      "vn": "Công ty này từ trước đến nay luôn coi trọng chất lượng sản phẩm."
    },
    "items": [
      {
        "word": "历来",
        "points": [
          "Chủ yếu dùng trong câu KHẲNG ĐỊNH.",
          "Hay nói về truyền thống, nguyên tắc, đặc điểm lâu dài của một tập thể, một vùng, một quốc gia.",
          "Sắc thái VĂN VIẾT, trang trọng; còn làm được định ngữ: 历来的传统."
        ],
        "ex": [
          {
            "zh": "这个民族历来能歌善舞。",
            "vn": "Dân tộc này xưa nay vốn giỏi múa hát."
          },
          {
            "zh": "中国历来的科举制度对东亚各国都有很大影响。",
            "vn": "Chế độ khoa cử bao đời nay của Trung Quốc đã ảnh hưởng lớn tới các nước Đông Á."
          }
        ]
      },
      {
        "word": "从来",
        "points": [
          "Chủ yếu dùng trong câu PHỦ ĐỊNH: 从来不……, 从来没（有）……过.",
          "Hay nói về thói quen, trải nghiệm CÁ NHÂN.",
          "Khẩu ngữ lẫn văn viết đều dùng; không làm định ngữ."
        ],
        "ex": [
          {
            "zh": "我从来没见过这么大的雪。",
            "vn": "Tôi chưa bao giờ thấy tuyết lớn như thế này."
          },
          {
            "zh": "他从来不在别人背后说坏话。",
            "vn": "Anh ấy không bao giờ nói xấu sau lưng người khác."
          }
        ]
      }
    ],
    "quiz": [
      {
        "sentence": "我＿＿没坐过飞机，有点儿紧张。",
        "options": [
          "历来",
          "从来"
        ],
        "answer": "从来",
        "why": "Trải nghiệm cá nhân + 没……过 → 从来."
      },
      {
        "sentence": "这一带＿＿是重要的粮食产区。",
        "options": [
          "历来",
          "从来"
        ],
        "answer": "历来",
        "why": "Đặc điểm lâu dài của một vùng, câu khẳng định, văn viết → 历来."
      },
      {
        "sentence": "我们学校＿＿重视体育，每年都举办运动会。",
        "options": [
          "历来",
          "从来"
        ],
        "answer": "历来",
        "both": true,
        "why": "Câu khẳng định nói nguyên tắc của tập thể: cả hai được, 历来 trang trọng hơn."
      },
      {
        "sentence": "他做事认真，＿＿不迟到。",
        "options": [
          "历来",
          "从来"
        ],
        "answer": "从来",
        "why": "Phủ định 不 + thói quen cá nhân → 从来."
      }
    ]
  }
];

var hvBridgeData = {
  "easy": [
    {
      "zh": "尊严",
      "hv": "tôn nghiêm",
      "vn": "phẩm giá, lòng tự trọng",
      "note": "Gần nghĩa nhưng xem phần BẪY: tiếng Việt “tôn nghiêm” thiên về “trang nghiêm”."
    },
    {
      "zh": "流传",
      "hv": "lưu truyền",
      "vn": "lưu truyền",
      "note": "Trùng khít."
    },
    {
      "zh": "科目",
      "hv": "khoa mục",
      "vn": "môn thi, môn học",
      "note": "Tiếng Việt ít dùng “khoa mục”; nói “môn thi”, “môn học”."
    },
    {
      "zh": "中立",
      "hv": "trung lập",
      "vn": "trung lập",
      "note": "Trùng khít: 持中立态度 = giữ thái độ trung lập."
    },
    {
      "zh": "赞赏",
      "hv": "tán thưởng",
      "vn": "tán thưởng, khen ngợi",
      "note": "Trùng khít."
    },
    {
      "zh": "子弟",
      "hv": "tử đệ",
      "vn": "con em",
      "note": "Tiếng Việt quen nói “con em” (con em cán bộ = 干部子弟)."
    },
    {
      "zh": "富裕",
      "hv": "phú dụ",
      "vn": "giàu có, sung túc",
      "note": "“Phú” = giàu (như phú ông); “dụ” = dư dả."
    },
    {
      "zh": "体制",
      "hv": "thể chế",
      "vn": "thể chế, cơ chế",
      "note": "Trùng khít: 教育体制 = thể chế giáo dục."
    },
    {
      "zh": "温情",
      "hv": "ôn tình",
      "vn": "tình cảm ấm áp",
      "note": "“Ôn” = ấm (ôn hoà, ôn đới) → tình cảm ấm áp."
    },
    {
      "zh": "寄托",
      "hv": "ký thác",
      "vn": "gửi gắm, ký thác",
      "note": "Trùng khít: 寄托希望 = ký thác / gửi gắm hy vọng."
    },
    {
      "zh": "渺茫",
      "hv": "diểu mang",
      "vn": "mờ mịt, mong manh",
      "note": "Tiếng Việt có “mênh mang”, “mờ mịt” — gợi đúng nghĩa xa xăm, không rõ."
    }
  ],
  "idiom": [
    {
      "zh": "莫名其妙",
      "hv": "mạc danh kỳ diệu",
      "vn": "chẳng hiểu sao, khó hiểu",
      "note": "Tiếng Việt có dùng “mạc danh kỳ diệu” nhưng rất ít; 妙 ở đây không phải “hay, tuyệt”."
    },
    {
      "zh": "国家兴亡，匹夫有责",
      "hv": "quốc gia hưng vong, thất phu hữu trách",
      "vn": "nước nhà thịnh suy, ai cũng có trách nhiệm",
      "note": "Người Việt quen câu này qua âm Hán Việt — nghĩa y hệt."
    },
    {
      "zh": "费尽心机",
      "hv": "phí tận tâm cơ",
      "vn": "tìm mọi cách, vắt óc tính kế",
      "note": "“Tâm cơ” = mưu tính trong lòng — sắc thái hơi tiêu cực."
    },
    {
      "zh": "少之又少",
      "hv": "thiểu chi hựu thiểu",
      "vn": "ít lại càng ít, hiếm hoi",
      "note": "Kiểu lặp “A之又A” còn có 慎之又慎 (thận trọng lại càng thận trọng)."
    }
  ],
  "trap": [
    {
      "zh": "尊严",
      "hv": "tôn nghiêm",
      "vn": "phẩm giá, lòng tự trọng",
      "warn": "BẪY: tiếng Việt “tôn nghiêm” = trang nghiêm, uy nghiêm (nơi tôn nghiêm). 尊严 là PHẨM GIÁ con người: 有尊严地生活 = sống có phẩm giá. “Trang nghiêm” tiếng Trung là 庄严."
    },
    {
      "zh": "嘲讽",
      "hv": "trào phúng",
      "vn": "chế giễu, mỉa mai",
      "warn": "BẪY: “trào phúng” trong tiếng Việt là thể loại văn học gây cười (thơ trào phúng). 嘲讽 là chế nhạo, mỉa mai một người — mang tính công kích."
    },
    {
      "zh": "卑微",
      "hv": "ti vi",
      "vn": "thấp kém, nhỏ bé (thân phận)",
      "warn": "Đừng đọc lẫn với “ti vi” (TV)! 卑微 nói thân phận, địa vị thấp hèn, nhỏ bé; trong bài dùng với sự cảm thông, không mang ý coi thường."
    },
    {
      "zh": "反倒",
      "hv": "phản đảo",
      "vn": "trái lại, ngược lại còn",
      "warn": "Không phải “đảo ngược” (颠倒) hay “phản đảo”. 反倒 = 反而, là phó từ."
    },
    {
      "zh": "门路",
      "hv": "môn lộ",
      "vn": "đường dây quan hệ, cửa nhờ vả",
      "warn": "Không phải “cửa đi, lối đi” theo nghĩa đen. 门路 = mối quan hệ để nhờ vả, “cửa sau”; cũng có nghĩa “cách làm, bí quyết” (找到门路)."
    },
    {
      "zh": "文科",
      "hv": "văn khoa",
      "vn": "khối xã hội (ban C, D)",
      "warn": "Không chỉ là “môn Văn”: 文科 là cả khối khoa học xã hội – nhân văn (văn, sử, chính trị, ngoại ngữ…), đối lập 理科 (khối tự nhiên)."
    },
    {
      "zh": "调转",
      "hv": "điều chuyển",
      "vn": "điều chuyển (công tác); quay ngược (hướng)",
      "warn": "Đọc diào, không đọc tiáo. Hai nghĩa: 调转岗位 = chuyển vị trí công tác; 调转方向 = quay ngược hướng."
    },
    {
      "zh": "偏偏",
      "hv": "thiên thiên",
      "vn": "lại cứ, khổ nỗi",
      "warn": "Không liên quan tới “thiên vị” (偏心). 偏偏 là phó từ chỉ việc làm ngược / sự trớ trêu."
    }
  ]
};

var matchData = [
  {
    "left": "改动",
    "right": "几处词句"
  },
  {
    "left": "持",
    "right": "中立态度"
  },
  {
    "left": "竞争的",
    "right": "门槛"
  },
  {
    "left": "轮流",
    "right": "值班"
  },
  {
    "left": "寄托",
    "right": "哀思"
  },
  {
    "left": "找",
    "right": "门路"
  },
  {
    "left": "前途",
    "right": "渺茫"
  },
  {
    "left": "出身",
    "right": "寒门"
  },
  {
    "left": "赢得",
    "right": "一致赞赏"
  },
  {
    "left": "拓展",
    "right": "人脉"
  },
  {
    "left": "维护",
    "right": "尊严"
  }
];

var fillData = [
  {
    "pre": "这个故事在民间",
    "blank": "流传",
    "post": "了上千年，几乎人人都知道。",
    "hint": "(lưu truyền)",
    "ans": "流传",
    "exp": "流传 + thời lượng = được truyền tụng bao lâu; chủ ngữ là câu chuyện, bài hát, truyền thuyết."
  },
  {
    "pre": "这个月的工资",
    "blank": "稍稍",
    "post": "比上个月多了一点儿。",
    "hint": "(hơi, một chút)",
    "ans": "稍稍",
    "exp": "稍稍 + 比…… + Adj + 一点儿: chênh lệch nhỏ."
  },
  {
    "pre": "他高考语文考了",
    "blank": "满分",
    "post": "，作文还被选进了报纸。",
    "hint": "(điểm tuyệt đối)",
    "ans": "满分",
    "exp": "考了满分 = đạt điểm tối đa; 满分 là danh từ."
  },
  {
    "pre": "她是我们省今年的理科",
    "blank": "状元",
    "post": "，好几所名校都给她打了电话。",
    "hint": "(thủ khoa)",
    "ans": "状元",
    "exp": "理科状元 / 文科状元 = thủ khoa khối tự nhiên / khối xã hội."
  },
  {
    "pre": "对于这个新政策，我暂时持",
    "blank": "中立",
    "post": "态度，想先看看效果再说。",
    "hint": "(trung lập)",
    "ans": "中立",
    "exp": "持中立态度 là kết hợp cố định (ôn từ 持)."
  },
  {
    "pre": "奶奶家门口有一棵老",
    "blank": "柳树",
    "post": "，夏天我们常在树下乘凉。",
    "hint": "(cây liễu)",
    "ans": "柳树",
    "exp": "柳树 = cây liễu; lượng từ 棵."
  },
  {
    "pre": "那时候家里条件不好，几个孩子只能",
    "blank": "轮流",
    "post": "穿一件新衣服。",
    "hint": "(thay phiên)",
    "ans": "轮流",
    "exp": "轮流 + V = thay phiên nhau làm."
  },
  {
    "pre": "这次比赛我们输了，不过年轻队员的表现还是很",
    "blank": "可喜",
    "post": "的。",
    "hint": "(đáng mừng)",
    "ans": "可喜",
    "exp": "是……的 nhấn nhận xét; 可喜 = đáng mừng, văn viết."
  },
  {
    "pre": "",
    "blank": "回想",
    "post": "刚来中国的那一年，我连一句完整的汉语都说不出来。",
    "hint": "(nhớ lại)",
    "ans": "回想",
    "exp": "回想 + khoảng thời gian trong quá khứ = nhớ lại."
  },
  {
    "pre": "他靠自己的努力，从一个",
    "blank": "卑微",
    "post": "的打工者变成了公司老板。",
    "hint": "(thấp kém, nhỏ bé)",
    "ans": "卑微",
    "exp": "卑微 làm định ngữ chỉ thân phận thấp: 卑微的打工者."
  },
  {
    "pre": "公司想把他",
    "blank": "调转",
    "post": "到上海分公司，可他舍不得离开家人。",
    "hint": "(điều chuyển)",
    "ans": "调转",
    "exp": "把 + người + 调转到 + nơi mới = điều chuyển ai đi đâu (đọc diào)."
  },
  {
    "pre": "这本书写的是一位老教师和学生之间的",
    "blank": "温情",
    "post": "故事。",
    "hint": "(tình cảm ấm áp)",
    "ans": "温情",
    "exp": "温情 làm định ngữ: 温情故事 = câu chuyện ấm áp tình người."
  },
  {
    "pre": "老师在课堂上从不",
    "blank": "嘲讽",
    "post": "答错问题的学生，所以大家都敢发言。",
    "hint": "(chế giễu)",
    "ans": "嘲讽",
    "exp": "嘲讽 + người = chế giễu ai; 从不 = không bao giờ."
  },
  {
    "pre": "这次考试数学和英语两门",
    "blank": "科目",
    "post": "不及格的学生需要参加补考。",
    "hint": "(môn thi)",
    "ans": "科目",
    "exp": "两门科目 — lượng từ của 科目 là 门."
  }
];

var sortData = [
  {
    "words": [
      "他",
      "对这个结果",
      "持",
      "怀疑",
      "态度",
      "。"
    ],
    "ans": "他对这个结果持怀疑态度。",
    "audio": "他对这个结果持怀疑态度。"
  },
  {
    "words": [
      "这首诗",
      "在",
      "年轻人中",
      "广泛",
      "流传",
      "。"
    ],
    "ans": "这首诗在年轻人中广泛流传。",
    "audio": "这首诗在年轻人中广泛流传。"
  },
  {
    "words": [
      "我们",
      "三个人",
      "轮流",
      "照顾",
      "生病的妈妈",
      "。"
    ],
    "ans": "我们三个人轮流照顾生病的妈妈。",
    "audio": "我们三个人轮流照顾生病的妈妈。"
  },
  {
    "words": [
      "父母",
      "把",
      "全部的希望",
      "都",
      "寄托在",
      "孩子身上",
      "。"
    ],
    "ans": "父母把全部的希望都寄托在孩子身上。",
    "audio": "父母把全部的希望都寄托在孩子身上。"
  },
  {
    "words": [
      "她",
      "想",
      "调转",
      "到",
      "离家近的部门",
      "。"
    ],
    "ans": "她想调转到离家近的部门。",
    "audio": "她想调转到离家近的部门。"
  },
  {
    "words": [
      "这次",
      "偏偏",
      "是",
      "他",
      "没来",
      "。"
    ],
    "ans": "这次偏偏是他没来。",
    "audio": "这次偏偏是他没来。"
  },
  {
    "words": [
      "老师",
      "对",
      "我的回答",
      "十分",
      "赞赏",
      "。"
    ],
    "ans": "老师对我的回答十分赞赏。",
    "audio": "老师对我的回答十分赞赏。"
  },
  {
    "words": [
      "他",
      "出身",
      "寒门",
      "却",
      "从不",
      "自卑",
      "。"
    ],
    "ans": "他出身寒门，却从不自卑。",
    "audio": "他出身寒门，却从不自卑。"
  }
];

var errorFixMode = "wordchoice";

var errorFixData = [
  {
    "wrong": "一个人无论多穷，都应该有＿＿地活着。",
    "opts": [
      "尊严",
      "庄严",
      "严肃",
      "严格"
    ],
    "ans": 0,
    "exp": "Phẩm giá con người → 尊严 (有尊严地活着). 庄严 = trang nghiêm (nơi chốn, buổi lễ); 严肃 = nghiêm túc; 严格 = nghiêm ngặt."
  },
  {
    "wrong": "这份合同还没签字，有些条款可以再＿＿一下。",
    "opts": [
      "改动",
      "移动",
      "运动",
      "变动"
    ],
    "ans": 0,
    "exp": "Sửa câu chữ, nội dung văn bản → 改动. 移动 = di chuyển; 运动 = vận động; 变动 thường nói thay đổi lớn (nhân sự, tình hình), không đi với 一下."
  },
  {
    "wrong": "他出身农村，在城里没有任何＿＿，只能靠自己。",
    "opts": [
      "门路",
      "道路",
      "路线",
      "马路"
    ],
    "ans": 0,
    "exp": "Quan hệ để nhờ vả → 门路. 道路 = con đường (nghĩa rộng), 路线 = lộ trình, 马路 = đường phố."
  },
  {
    "wrong": "他在新闻发布会上始终＿＿中立，没有偏向任何一方。",
    "opts": [
      "保持",
      "持有",
      "支持",
      "坚持"
    ],
    "ans": 0,
    "exp": "保持中立 = giữ trung lập (持中立态度 cũng được, nhưng phải có 态度). 持有 = nắm giữ (cổ phiếu, giấy tờ); 支持 = ủng hộ; 坚持 = kiên trì."
  },
  {
    "wrong": "这家公司的入职＿＿很高，必须有硕士学位。",
    "opts": [
      "门槛",
      "门口",
      "门票",
      "门路"
    ],
    "ans": 0,
    "exp": "Điều kiện tối thiểu để vào → 门槛 (ngưỡng). 门口 = cửa ra vào; 门票 = vé vào cửa; 门路 = đường dây quan hệ."
  },
  {
    "wrong": "大雾天气，飞机能按时起飞的希望十分＿＿。",
    "opts": [
      "渺茫",
      "模糊",
      "茫然",
      "渺小"
    ],
    "ans": 0,
    "exp": "Hy vọng mong manh → 希望渺茫. 模糊 = mờ (hình ảnh, ký ức); 茫然 = ngơ ngác (trạng thái người); 渺小 = nhỏ bé (đối lập 伟大)."
  },
  {
    "wrong": "以前，农村孩子能读研究生的＿＿，现在越来越多了。",
    "opts": [
      "少之又少",
      "多种多样",
      "各种各样",
      "大大小小"
    ],
    "ans": 0,
    "exp": "Đối lập với 越来越多 → hiếm hoi: 少之又少."
  },
  {
    "wrong": "这件事和你无关，你最好保持＿＿，别卷进去。",
    "opts": [
      "中立",
      "独立",
      "成立",
      "站立"
    ],
    "ans": 0,
    "exp": "Không đứng về phe nào → 中立. 独立 = độc lập; 成立 = thành lập; 站立 = đứng."
  },
  {
    "wrong": "有的人一有钱就看不起别人，这种态度＿＿太让人失望了。",
    "opts": [
      "未免",
      "难免",
      "以免",
      "免得"
    ],
    "ans": 0,
    "exp": "Đánh giá “quá mức, chưa thỏa đáng” → 未免. 难免 = khó tránh; 以免 / 免得 = để tránh."
  },
  {
    "wrong": "按说这家店的东西很贵，可我买的这件衣服＿＿很便宜。",
    "opts": [
      "反倒",
      "反正",
      "反映",
      "相反"
    ],
    "ans": 0,
    "exp": "Trái với lẽ thường (đồ đắt) → 反倒. 反正 = đằng nào cũng; 反映 = phản ánh; 相反 đứng đầu vế, không đứng sau chủ ngữ + trước Adj như vậy."
  },
  {
    "wrong": "我＿＿没想过要离开这座城市。",
    "opts": [
      "从来",
      "历来",
      "向来",
      "一向"
    ],
    "ans": 0,
    "exp": "Trải nghiệm cá nhân + 没……过 → 从来. 历来 / 向来 / 一向 chủ yếu dùng cho câu khẳng định, thói quen lâu dài."
  },
  {
    "wrong": "他成功的原因＿＿运气好，而是比别人更努力。",
    "opts": [
      "并非",
      "不只",
      "未免",
      "莫非"
    ],
    "ans": 0,
    "exp": "Khung 并非 A，而是 B. 不只 đi với 更是 / 还; 莫非 = lẽ nào (câu hỏi đoán)."
  },
  {
    "wrong": "他从小在农村长大，家里并不＿＿，但父母一直支持他读书。",
    "opts": [
      "富裕",
      "丰富",
      "富有",
      "丰盛"
    ],
    "ans": 0,
    "exp": "Kinh tế gia đình sung túc → 富裕. 丰富 = phong phú (kiến thức, kinh nghiệm); 富有 + N (富有经验) hoặc chỉ người giàu; 丰盛 = thịnh soạn (bữa ăn)."
  },
  {
    "wrong": "他从小就把成为科学家的理想＿＿在读书上。",
    "opts": [
      "寄托",
      "托付",
      "依靠",
      "交付"
    ],
    "ans": 0,
    "exp": "Gửi gắm hy vọng, lý tưởng vào điều gì → 寄托在……上. 托付 = giao phó (người, việc) cho ai; 依靠 = dựa vào; 交付 = bàn giao."
  }
];

var translateData = [
  {
    "vi": "Lẽ ra học sinh giỏi như cậu ấy không cần đi học thêm, vậy mà ngày nào cậu ấy cũng học đến khuya.",
    "zh": "按说他这么好的学生不用上补习班，可他每天都学到很晚。",
    "py": "Ànshuō tā zhème hǎo de xuésheng búyòng shàng bǔxíbān, kě tā měitiān dōu xuédào hěn wǎn.",
    "goiY": [
      "按说……，可……",
      "补习班",
      "学到很晚"
    ],
    "giai": "“Lẽ ra…, vậy mà…” = 按说……，可……; “học đến khuya” = 学到很晚 (bổ ngữ kết quả 到 + thời điểm)."
  },
  {
    "vi": "Chỉ dựa vào điểm thi để đánh giá một học sinh thì e là quá phiến diện.",
    "zh": "只靠考试分数来评价一个学生，未免太片面了。",
    "py": "Zhǐ kào kǎoshì fēnshù lái píngjià yí ge xuésheng, wèimiǎn tài piànmiàn le.",
    "goiY": [
      "只靠……来……",
      "未免太……了",
      "片面"
    ],
    "giai": "未免太……了 nhận xét nhẹ nhàng nhưng rõ ý chê; 片面 = phiến diện."
  },
  {
    "vi": "Người trong làng thay phiên nhau đưa bọn trẻ đến trường, ai cũng gửi gắm hy vọng vào các em.",
    "zh": "村里的人轮流送孩子们上学，每个人都把希望寄托在他们身上。",
    "py": "Cūnli de rén lúnliú sòng háizimen shàngxué, měi ge rén dōu bǎ xīwàng jìtuō zài tāmen shēnshang.",
    "goiY": [
      "轮流",
      "寄托",
      "把……寄托在……身上"
    ],
    "giai": "“Gửi gắm hy vọng vào ai” = 把希望寄托在 + người + 身上 — phải có 身上."
  },
  {
    "vi": "Đối với chuyện học trường danh tiếng, tôi giữ thái độ trung lập: tốt thì tốt thật, nhưng không phải con đường duy nhất.",
    "zh": "对于上名校这件事，我持中立态度：好是好，但并非唯一的路。",
    "py": "Duìyú shàng míngxiào zhè jiàn shì, wǒ chí zhōnglì tàidu: hǎo shì hǎo, dàn bìngfēi wéiyī de lù.",
    "goiY": [
      "持中立态度",
      "A是A，但……",
      "并非"
    ],
    "giai": "Khung 好是好，但…… = tốt thì tốt thật nhưng…; 并非 + 唯一的路 = hoàn toàn không phải con đường duy nhất."
  },
  {
    "vi": "Nhớ lại những năm học cấp ba, điều tôi biết ơn nhất không phải điểm số, mà là những thầy cô đã tin tưởng tôi.",
    "zh": "回想高中那几年，我最感激的并非分数，而是那些相信我的老师。",
    "py": "Huíxiǎng gāozhōng nà jǐ nián, wǒ zuì gǎnjī de bìngfēi fēnshù, érshì nàxiē xiāngxìn wǒ de lǎoshī.",
    "goiY": [
      "回想",
      "并非……，而是……",
      "感激"
    ],
    "giai": "回想 + khoảng thời gian; khung 并非 A，而是 B; định ngữ dài 那些相信我的 đặt TRƯỚC 老师."
  },
  {
    "vi": "Ở thành phố lớn, người trẻ không có quan hệ thì cơ hội tìm được việc tốt quả thật rất mong manh.",
    "zh": "在大城市里，没有人脉的年轻人找到好工作的机会确实很渺茫。",
    "py": "Zài dà chéngshì lǐ, méiyǒu rénmài de niánqīngrén zhǎodào hǎo gōngzuò de jīhuì quèshí hěn miǎománg.",
    "goiY": [
      "人脉",
      "机会很渺茫",
      "确实"
    ],
    "giai": "Chủ ngữ dài: 没有人脉的年轻人找到好工作的机会 — định ngữ đứng trước danh từ 机会; vị ngữ 很渺茫."
  }
];

var translateDataRev = [
  {
    "vi": "Anh ấy xuất thân nhà nghèo, nhưng chưa từng thấy mình thấp kém hơn ai.",
    "zh": "他出身寒门，却从来没觉得自己比别人卑微。",
    "py": "Tā chūshēn hánmén, què cónglái méi juéde zìjǐ bǐ biérén bēiwēi.",
    "goiY": [
      "出身寒门 = xuất thân nhà nghèo",
      "卑微 = thấp kém, nhỏ bé"
    ],
    "giai": "出身寒门 dịch “xuất thân nhà nghèo / con nhà nghèo”, không dịch “hàn môn” cho học sinh hiện đại."
  },
  {
    "vi": "Trường này chuyên luyện thi, nghe nói ngưỡng đầu vào rất cao.",
    "zh": "这所学校专门培养考生，听说入学门槛很高。",
    "py": "Zhè suǒ xuéxiào zhuānmén péiyǎng kǎoshēng, tīngshuō rùxué ménkǎn hěn gāo.",
    "goiY": [
      "门槛 = ngưỡng (điều kiện tối thiểu)"
    ],
    "giai": "入学门槛很高 dịch “ngưỡng đầu vào cao / khó vào”, không dịch “ngạch cửa cao”."
  },
  {
    "vi": "Cách nói “học giỏi không bằng sinh ra trong nhà giàu” e là quá tuyệt đối.",
    "zh": "“学得好不如生得好”的说法未免过于绝对。",
    "py": "“Xué de hǎo bùrú shēng de hǎo” de shuōfǎ wèimiǎn guòyú juéduì.",
    "goiY": [
      "未免过于绝对 = e là quá tuyệt đối"
    ],
    "giai": "未免 dịch “e là / thì hơi… quá”: lời nhận xét có chừng mực, không phải “không khỏi”."
  },
  {
    "vi": "Mẹ tôi chỉ là một công nhân bình thường, nhưng bà dạy tôi phải sống có phẩm giá.",
    "zh": "我母亲只是一名普通的工人，但她教会我要有尊严地生活。",
    "py": "Wǒ mǔqīn zhǐshì yì míng pǔtōng de gōngrén, dàn tā jiāohuì wǒ yào yǒu zūnyán de shēnghuó.",
    "goiY": [
      "有尊严地生活 = sống có phẩm giá"
    ],
    "giai": "尊严 dịch “phẩm giá / lòng tự trọng”, không dịch “tôn nghiêm”."
  },
  {
    "vi": "Câu nói ấy tôi chỉ sửa đi một chút, ý nghĩa đã hoàn toàn khác.",
    "zh": "那句话我只稍稍改动了一下，意思就完全不同了。",
    "py": "Nà jù huà wǒ zhǐ shāoshāo gǎidòng le yíxià, yìsi jiù wánquán bùtóng le.",
    "goiY": [
      "稍稍改动 = sửa đi một chút"
    ],
    "giai": "稍稍 + V + 了一下 = làm nhẹ một chút; vế sau 就 nhấn kết quả xảy ra ngay."
  }
];

var writingData = {
  "kieu": "sgk",
  "soChu": 800,
  "capDo": "顶石中文 · cao cấp",
  "tieuDe": "教育，是否能改变阶层固化？",
  "nhanDe": "写作",
  "nhanDan": "Dàn ý gợi ý",
  "theLoai": "nghi-luan",
  "huongDan": {
    "tieuDe": "Viết bài nghị luận (议论文) — 写作一「教育，是否能改变阶层固化？」",
    "gioiThieu": "Đây là đề 写作一 trong phần 学以致用 · 妙笔生花 của đơn vị 1. Sách không in mục kỹ năng riêng cho đề này (kỹ năng 如何进行比较 thuộc 写作二), nhưng cho 4 câu hỏi “动笔之前，请思考并讨论” — đó chính là bộ khung để em lập luận. Bài nghị luận cao cấp cần: một luận điểm rõ ràng, lý lẽ có chiều sâu, dẫn chứng cụ thể và có cái nhìn nhiều mặt — không chỉ kể chuyện hay nêu cảm xúc.",
    "buoc": [
      "Đọc đề, xác định câu hỏi cốt lõi: “Số phận có phải đã định sẵn từ lúc sinh ra? Giáo dục có phá được 阶层固化 không?”. Chọn lập trường RÕ RÀNG ngay câu mở (có / không / có nhưng có giới hạn) — giám khảo chấm rất nặng việc có luận điểm hay không.",
      "Đoạn 1 (mở bài): dẫn từ bộ phim 《人生七年》 hoặc từ bài khoá (毛坦厂, Bạch Nham Tùng), rồi nêu luận điểm bằng một câu. Đừng chép lại cả đề.",
      "Đoạn 2: giải thích khái niệm (câu hỏi 1 — 阶层固化 là gì). Bài nghị luận tốt luôn “định nghĩa trước, bàn sau”: 所谓……，是指…….",
      "Đoạn 3–4: lý lẽ + dẫn chứng (câu hỏi 2, 3). Mỗi đoạn một ý, mở đoạn bằng câu chủ đề; dẫn chứng cụ thể (nhân vật Nick trong phim, học sinh 毛坦厂, người em quen). Bàn cả 机会公平 lẫn 结果公平, và so sánh với cách tuyển chọn của nước khác.",
      "Đoạn 5: nhìn từ góc độ khác (换一个角度来看) — thừa nhận giới hạn của giáo dục, rồi liên hệ chính sách ở nước em (câu hỏi 4). Đây là chỗ thể hiện tư duy nhiều chiều.",
      "Đoạn 6 (kết bài): quay lại luận điểm, nâng lên một tầng ý nghĩa; tự soát: đủ 800 chữ, có dùng từ và cấu trúc của bài (按说, 未免, 并非, 不只是……更是……, 相反的是…), không lỗi chữ Hán."
    ]
  },
  "de": "2019年，拍摄历时近55年的纪录片《人生七年》最后一季正式播出，也意味着14个不同阶层的孩子的少年、青年、中年、老年的生活历程几乎被完整地呈现在大众面前。精英阶层的孩子从私立中学到顶尖大学，最后取得了成功的事业，继而给其后代又带来了优质教育资源；中产阶层的孩子则花费了许多时间在迷茫徘徊、寻找人生的意义上；而工人阶层的孩子，基本也延续了父辈生活，进入循环圈中。当然，也有来自农村的尼克成功实现了阶层跨越，进入了顶尖大学，获得更高地位的工作。那么，人生的结局，在刚出生的时候就已经注定好了吗？请写一篇作文，题目自拟，不少于800字。",
  "prompt": "Năm 2019, mùa cuối của bộ phim tài liệu 《人生七年》 (Bảy năm một đời — “Up” series), quay suốt gần 55 năm, chính thức phát sóng; cuộc đời thiếu niên, thanh niên, trung niên, tuổi già của 14 đứa trẻ thuộc các tầng lớp khác nhau gần như được bày ra trọn vẹn trước công chúng. Con nhà tinh hoa đi từ trường tư thục đến đại học hàng đầu, rồi có sự nghiệp thành công, lại tiếp tục đem nguồn giáo dục tốt cho đời sau; con nhà trung lưu mất nhiều thời gian loay hoay, mông lung đi tìm ý nghĩa cuộc sống; còn con nhà công nhân phần lớn lặp lại cuộc đời cha mẹ, rơi vào một vòng luẩn quẩn. Tất nhiên cũng có Nick — cậu bé từ nông thôn — vượt được tầng lớp, vào đại học hàng đầu, có công việc địa vị cao hơn. Vậy kết cục của đời người đã được định sẵn ngay từ lúc mới sinh ra hay sao? Hãy viết một bài văn, tự đặt đầu đề, không dưới 800 chữ.",
  "dan": [
    {
      "hoi": "阶层固化的含义是什么？",
      "goiY": "所谓阶层固化，是指……；父母的财富、权力、人脉……；向上流动……"
    },
    {
      "hoi": "请举例说明教育是否能改变阶层固化？",
      "goiY": "正面例子：尼克 / 毛坦厂中学 / 身边的人……　反面例子：精英家庭的教育资源……"
    },
    {
      "hoi": "如何评价高考的公平性（机会公平、结果公平）？",
      "goiY": "就机会公平而言，……；就结果公平而言，……；换一个角度来看，……"
    },
    {
      "hoi": "与世界上其他国家和地区的选拔制度比较，高考公平性如何？",
      "goiY": "与……相比，高考……；相反的是，……；反倒……"
    },
    {
      "hoi": "在你们国家，有没有改善阶层固化的措施，情况是否有变化？",
      "goiY": "在我的国家，政府……（奖学金、贷款、加分……）；我身边就有这样的例子……"
    }
  ],
  "tuNen": [
    "富二代",
    "寒门",
    "门路",
    "人脉",
    "门槛",
    "渺茫",
    "卑微",
    "富裕",
    "寄托",
    "体制",
    "应试教育",
    "尊严",
    "按说",
    "未免",
    "并非",
    "反倒",
    "历来",
    "费尽心机"
  ],
  "cauTruc": [
    {
      "ten": "所谓……，是指……",
      "nhan": "所谓",
      "vd": "所谓阶层固化，是指社会各阶层之间的流动越来越困难。",
      "khi": "Đoạn 2: định nghĩa khái niệm trước khi bàn luận."
    },
    {
      "ten": "按说……，可现实偏偏……",
      "nhan": "按说",
      "vd": "按说每个人的未来应该由自己决定，可现实偏偏并非如此。",
      "khi": "Nêu mâu thuẫn giữa “lẽ ra” và thực tế — tạo vấn đề để bàn."
    },
    {
      "ten": "……未免过于绝对，可换一个角度来看，……",
      "nhan": "换一个角度",
      "vd": "说出身决定一切未免过于绝对，可换一个角度来看，出身确实决定了起点。",
      "khi": "Thừa nhận một phần, rồi lật sang mặt khác — thể hiện tư duy nhiều chiều."
    },
    {
      "ten": "……不只是……，更是……",
      "nhan": "不只是",
      "vd": "对寒门学子来说，高考不只是一场考试，更是走出大山的机会。",
      "khi": "Nâng ý nghĩa của luận cứ lên một tầng."
    },
    {
      "ten": "就……而言，……；就……而言，……",
      "nhan": "就……而言",
      "vd": "就机会公平而言，高考做得不错；就结果公平而言，还有很长的路要走。",
      "khi": "Phân tích từng mặt (机会公平 / 结果公平) — câu hỏi 3 của đề."
    },
    {
      "ten": "与……相比，……；相反的是，……",
      "nhan": "与……相比",
      "vd": "与综合评价的招生方式相比，高考看起来死板，相反的是，它最难被金钱左右。",
      "khi": "So sánh với chế độ tuyển chọn của nước khác."
    }
  ],
  "checklist": [
    "Bài viết có từ 800 chữ trở lên, có đầu đề tự đặt chưa?",
    "Câu mở bài đã nêu rõ lập trường (giáo dục có / không / có phần nào phá được 阶层固化) chưa?",
    "Đã trả lời đủ 4 câu hỏi gợi ý của sách (khái niệm, ví dụ, tính công bằng của 高考 + so sánh, tình hình nước em) chưa?",
    "Mỗi đoạn có câu chủ đề và ít nhất một dẫn chứng cụ thể chưa?",
    "Đã dùng ít nhất 5 điểm ngữ pháp của bài (按说, 未免, 换一个角度, 不只是……更是……, 并非, 反倒, 相反的是, 无论如何……都) và 8 từ mới chưa?",
    "Có đoạn nhìn vấn đề từ mặt ngược lại, và kết bài quay lại luận điểm chưa?"
  ],
  "model": {
    "zh": "教育，是打开命运之门的钥匙吗？\n纪录片《人生七年》跟踪拍摄了十四个孩子将近五十五年的人生：精英家庭的孩子沿着私立学校、名牌大学、体面职业一路走下去，工人家庭的孩子大多重复着父辈的生活。看完以后，很多人不禁要问：人生的结局，难道在出生的那一刻就已经注定了吗？我的回答是：出身决定的是起点，而不是终点。教育未必能让每个人都“拼得过富二代”，但它历来是普通人改变命运最可靠的一条路。\n所谓阶层固化，是指社会上不同阶层之间的流动越来越难，父母的财富、权力和人脉几乎原封不动地传给下一代，穷人的孩子很难往上走，富人的孩子也很少往下掉。按说在一个现代社会里，每个人的未来应该由自己的努力决定，可现实偏偏并非如此。有钱的家庭可以为孩子请最好的老师，买名校旁边的房子，甚至费尽心机找门路；而寒门家庭能给孩子的，往往只有一份朴素的期待。\n正因为如此，相对公平的考试制度才显得格外珍贵。以中国的高考为例，它当然有不少毛病：应试教育的压力过大，“一考定终身”的说法也未免过于绝对。可换一个角度来看，在分数面前，官家子弟和农民的孩子做的是同一张试卷。毛坦厂中学的学生大多是打工者的孩子，他们身上寄托着整个家庭的梦想。对于这些没有任何门路的家庭来说，高考不只是一场考试，更是孩子走出大山、走进城市的机会。《人生七年》里的尼克也是这样，他从农村考进了顶尖大学，最后成了大学教授。一个人考上大学，往往就改变了一个家庭的生活。\n当然，我们也不能把教育看成万能的。就机会公平而言，城乡之间的教育资源仍然很不平衡，大城市的学生从小就能参加各种比赛、学习外语，农村的孩子却可能连一个像样的图书馆都没有；就结果公平而言，即使考进了同一所大学，家庭背景不同的学生在找工作时仍然会面对不同的门槛。与一些国家和地区“综合评价”的招生方式相比，高考看起来不够灵活，相反的是，它规则清楚、标准统一，反倒最难被金钱和关系左右。所以，对普通家庭来说，这条看起来最“死板”的路，恰恰是最公平的一条路。\n在我的国家越南，政府也采取了不少措施，比如给偏远地区的考生加分，为贫困学生提供助学贷款和奖学金，让更多寒门学子有机会走进大学校园。我身边就有这样的例子：我的表哥出生在一个普通的农民家庭，他靠奖学金读完了大学，现在在城里当工程师，不但改变了自己的命运，还供弟弟妹妹继续上学。这些年，村里考上大学的孩子越来越多，情况确实在一点点变好。\n总而言之，教育不一定能彻底打破阶层固化，但它至少为普通人打开了一扇门。也许最终我们依然拼不过富二代，但只要还有公平的竞争，努力就有意义。对社会来说，最重要的是让这扇门永远开着，并且越开越大；对我们每个人来说，最重要的是无论如何都不要放弃走进这扇门的努力。",
    "py": "Jiàoyù, shì dǎkāi mìngyùn zhī mén de yàoshi ma?\nJìlùpiàn «Rénshēng Qī Nián» gēnzōng pāishè le shísì ge háizi jiāngjìn wǔshíwǔ nián de rénshēng: jīngyīng jiātíng de háizi yánzhe sīlì xuéxiào, míngpái dàxué, tǐmiàn zhíyè yílù zǒu xiàqu, gōngrén jiātíng de háizi dàduō chóngfù zhe fùbèi de shēnghuó. Kànwán yǐhòu, hěn duō rén bùjīn yào wèn: rénshēng de jiéjú, nándào zài chūshēng de nà yí kè jiù yǐjīng zhùdìng le ma? Wǒ de huídá shì: chūshēn juédìng de shì qǐdiǎn, ér bú shì zhōngdiǎn. Jiàoyù wèibì néng ràng měi ge rén dōu “pīn de guò fù'èrdài”, dàn tā lìlái shì pǔtōngrén gǎibiàn mìngyùn zuì kěkào de yì tiáo lù.\nSuǒwèi jiēcéng gùhuà, shì zhǐ shèhuì shàng bùtóng jiēcéng zhījiān de liúdòng yuèláiyuè nán, fùmǔ de cáifù, quánlì hé rénmài jīhū yuánfēng-búdòng de chuán gěi xià yí dài, qióngrén de háizi hěn nán wǎng shàng zǒu, fùrén de háizi yě hěn shǎo wǎng xià diào. Ànshuō zài yí ge xiàndài shèhuì lǐ, měi ge rén de wèilái yīnggāi yóu zìjǐ de nǔlì juédìng, kě xiànshí piānpiān bìngfēi rúcǐ. Yǒu qián de jiātíng kěyǐ wèi háizi qǐng zuìhǎo de lǎoshī, mǎi míngxiào pángbiān de fángzi, shènzhì fèijìn-xīnjī zhǎo ménlù; ér hánmén jiātíng néng gěi háizi de, wǎngwǎng zhǐyǒu yí fèn pǔsù de qīdài.\nZhèng yīnwèi rúcǐ, xiāngduì gōngpíng de kǎoshì zhìdù cái xiǎnde géwài zhēnguì. Yǐ Zhōngguó de gāokǎo wéi lì, tā dāngrán yǒu bùshǎo máobing: yìngshì jiàoyù de yālì guò dà, “yì kǎo dìng zhōngshēn” de shuōfǎ yě wèimiǎn guòyú juéduì. Kě huàn yí ge jiǎodù lái kàn, zài fēnshù miànqián, guānjiā zǐdì hé nóngmín de háizi zuò de shì tóngyī zhāng shìjuàn. Máotǎnchǎng zhōngxué de xuésheng dàduō shì dǎgōngzhě de háizi, tāmen shēnshang jìtuō zhe zhěnggè jiātíng de mèngxiǎng. Duìyú zhèxiē méiyǒu rènhé ménlù de jiātíng láishuō, gāokǎo bù zhǐshì yì chǎng kǎoshì, gèng shì háizi zǒuchū dàshān, zǒujìn chéngshì de jīhuì. «Rénshēng Qī Nián» lǐ de Níkè yě shì zhèyàng, tā cóng nóngcūn kǎojìn le dǐngjiān dàxué, zuìhòu chéng le dàxué jiàoshòu. Yí ge rén kǎoshàng dàxué, wǎngwǎng jiù gǎibiàn le yí ge jiātíng de shēnghuó.\nDāngrán, wǒmen yě bù néng bǎ jiàoyù kànchéng wànnéng de. Jiù jīhuì gōngpíng ér yán, chéngxiāng zhījiān de jiàoyù zīyuán réngrán hěn bù pínghéng, dà chéngshì de xuésheng cóng xiǎo jiù néng cānjiā gèzhǒng bǐsài, xuéxí wàiyǔ, nóngcūn de háizi què kěnéng lián yí ge xiàngyàng de túshūguǎn dōu méiyǒu; jiù jiéguǒ gōngpíng ér yán, jíshǐ kǎojìn le tóngyī suǒ dàxué, jiātíng bèijǐng bùtóng de xuésheng zài zhǎo gōngzuò shí réngrán huì miànduì bùtóng de ménkǎn. Yǔ yìxiē guójiā hé dìqū “zōnghé píngjià” de zhāoshēng fāngshì xiāngbǐ, gāokǎo kànqǐlai bú gòu línghuó, xiāngfǎn de shì, tā guīzé qīngchu, biāozhǔn tǒngyī, fǎndào zuì nán bèi jīnqián hé guānxi zuǒyòu. Suǒyǐ, duì pǔtōng jiātíng láishuō, zhè tiáo kànqǐlai zuì “sǐbǎn” de lù, qiàqià shì zuì gōngpíng de yì tiáo lù.\nZài wǒ de guójiā Yuènán, zhèngfǔ yě cǎiqǔ le bùshǎo cuòshī, bǐrú gěi piānyuǎn dìqū de kǎoshēng jiā fēn, wèi pínkùn xuésheng tígōng zhùxué dàikuǎn hé jiǎngxuéjīn, ràng gèng duō hánmén xuézǐ yǒu jīhuì zǒujìn dàxué xiàoyuán. Wǒ shēnbiān jiù yǒu zhèyàng de lìzi: wǒ de biǎogē chūshēng zài yí ge pǔtōng de nóngmín jiātíng, tā kào jiǎngxuéjīn dúwán le dàxué, xiànzài zài chéng lǐ dāng gōngchéngshī, búdàn gǎibiàn le zìjǐ de mìngyùn, hái gòng dìdi mèimei jìxù shàngxué. Zhèxiē nián, cūnli kǎoshàng dàxué de háizi yuèláiyuè duō, qíngkuàng quèshí zài yìdiǎndiǎn biànhǎo.\nZǒng'éryánzhī, jiàoyù bù yídìng néng chèdǐ dǎpò jiēcéng gùhuà, dàn tā zhìshǎo wèi pǔtōngrén dǎkāi le yí shàn mén. Yěxǔ zuìzhōng wǒmen yīrán pīn bu guò fù'èrdài, dàn zhǐyào hái yǒu gōngpíng de jìngzhēng, nǔlì jiù yǒu yìyì. Duì shèhuì láishuō, zuì zhòngyào de shì ràng zhè shàn mén yǒngyuǎn kāi zhe, bìngqiě yuè kāi yuè dà; duì wǒmen měi ge rén láishuō, zuì zhòngyào de shì wúlùn rúhé dōu búyào fàngqì zǒujìn zhè shàn mén de nǔlì.",
    "vn": "Giáo dục có phải chiếc chìa khoá mở cánh cửa số phận?\nBộ phim tài liệu 《人生七年》 theo chân cuộc đời mười bốn đứa trẻ suốt gần năm mươi lăm năm: con nhà tinh hoa cứ thế đi qua trường tư, đại học danh tiếng, nghề nghiệp đàng hoàng; con nhà công nhân phần lớn lặp lại cuộc đời cha mẹ. Xem xong, nhiều người không khỏi tự hỏi: lẽ nào kết cục đời người đã được định sẵn từ lúc chào đời? Câu trả lời của tôi là: xuất thân quyết định điểm xuất phát chứ không quyết định đích đến. Giáo dục chưa chắc giúp ai cũng “đọ nổi phú nhị đại”, nhưng xưa nay nó vẫn là con đường đáng tin cậy nhất để người bình thường đổi đời.\nCái gọi là “phân tầng xã hội cố định” là chỉ việc dịch chuyển giữa các tầng lớp ngày càng khó: của cải, quyền lực và quan hệ của cha mẹ gần như được chuyển nguyên vẹn cho đời sau; con nhà nghèo khó đi lên, con nhà giàu cũng hiếm khi rơi xuống. Lẽ ra trong một xã hội hiện đại, tương lai của mỗi người phải do nỗ lực của chính họ quyết định, vậy mà thực tế lại hoàn toàn không như thế. Nhà có tiền có thể mời thầy giỏi nhất cho con, mua nhà cạnh trường danh tiếng, thậm chí tìm đủ mọi cách chạy chọt; còn gia đình nghèo thứ có thể cho con thường chỉ là một niềm mong mỏi giản dị.\nChính vì thế, một chế độ thi cử tương đối công bằng càng trở nên quý giá. Lấy kỳ thi đại học của Trung Quốc làm ví dụ, đương nhiên nó có không ít khuyết điểm: áp lực của giáo dục thi cử quá lớn, câu “một kỳ thi định cả đời” cũng hơi quá tuyệt đối. Nhưng nhìn từ góc độ khác, trước điểm số, con nhà quan và con nhà nông làm cùng một đề thi. Học sinh trường Mao Thản Xưởng phần lớn là con người đi làm thuê, các em gánh trên vai giấc mơ của cả gia đình. Với những gia đình không có đường dây quan hệ nào, thi đại học không chỉ là một kỳ thi, mà còn là cơ hội để con cái ra khỏi núi, vào thành phố. Nick trong 《人生七年》 cũng vậy: từ nông thôn cậu thi vào đại học hàng đầu, cuối cùng trở thành giáo sư đại học. Một người đỗ đại học thường đã thay đổi được cuộc sống của cả một gia đình.\nTất nhiên, chúng ta cũng không thể coi giáo dục là vạn năng. Xét về công bằng cơ hội, nguồn lực giáo dục giữa thành thị và nông thôn vẫn rất chênh lệch: học sinh thành phố lớn từ nhỏ đã được dự đủ loại cuộc thi, học ngoại ngữ, còn trẻ em nông thôn có khi đến một thư viện tử tế cũng không có. Xét về công bằng kết quả, cho dù đỗ vào cùng một trường đại học, sinh viên khác hoàn cảnh gia đình khi đi tìm việc vẫn gặp những “ngưỡng” khác nhau. So với cách tuyển sinh “đánh giá tổng hợp” ở một số quốc gia và khu vực, kỳ thi đại học trông kém linh hoạt; ngược lại, luật lệ của nó rõ ràng, tiêu chuẩn thống nhất, nên trái lại khó bị tiền bạc và quan hệ chi phối nhất. Vì vậy, với gia đình bình thường, con đường trông “cứng nhắc” nhất này lại chính là con đường công bằng nhất.\nỞ đất nước tôi, Việt Nam, nhà nước cũng có nhiều biện pháp, như cộng điểm ưu tiên cho thí sinh vùng sâu vùng xa, cho học sinh nghèo vay vốn và cấp học bổng, để nhiều học trò nhà nghèo hơn được bước vào giảng đường. Bên cạnh tôi có một ví dụ như thế: anh họ tôi sinh ra trong một gia đình nông dân bình thường, nhờ học bổng mà học xong đại học, giờ làm kỹ sư trên thành phố, không chỉ đổi đời cho mình mà còn nuôi các em tiếp tục đi học. Mấy năm nay, số trẻ trong làng đỗ đại học ngày càng nhiều, tình hình quả thật đang tốt lên từng chút một.\nTóm lại, giáo dục chưa chắc phá bỏ được hoàn toàn sự phân tầng cố định, nhưng ít nhất nó đã mở cho người bình thường một cánh cửa. Có lẽ rốt cuộc chúng ta vẫn không đọ nổi “phú nhị đại”, nhưng chỉ cần còn cạnh tranh công bằng thì nỗ lực vẫn có ý nghĩa. Với xã hội, điều quan trọng nhất là giữ cho cánh cửa ấy luôn mở và ngày càng mở rộng; với mỗi chúng ta, điều quan trọng nhất là dù thế nào cũng đừng từ bỏ nỗ lực bước qua cánh cửa đó."
  }
};

var speakingData = {
  "intro": "Phần nói gồm 3 câu <b>课前思考</b> (suy nghĩ trước khi học), <b>话题一</b> (mục 众说纷纭 — thảo luận) và <b>辩论一</b> (mục 针锋相对 — tranh luận) trong phần 学以致用 của đơn vị 1. Bấm loa nghe câu hỏi, nhìn gợi ý, rồi <b>tự ghi âm câu trả lời trước</b> — nói ít nhất 1 phút mỗi câu; sau đó mới mở câu mẫu. Cố dùng: 按说 · 未免 · 换一个角度来看 · 不只是……更是…… · 并非 · 反倒 · 相反的是.",
  "questions": [
    {
      "q_zh": "你觉得考生选择大学、报考志愿时，会考虑哪些因素？",
      "q_vn": "Theo em, khi chọn trường đại học, đăng ký nguyện vọng, thí sinh sẽ cân nhắc những yếu tố nào?",
      "hint": "兴趣、专业、学校的名气、城市、学费、就业前景、父母的意见……　用：不只是……更是……",
      "sample": "我觉得考生首先会考虑自己的兴趣和成绩，其次是学校的名气、所在的城市和学费。很多家长还特别关心就业前景。可是在我看来，选大学不只是选一所学校，更是选一种生活方式，所以最重要的还是自己真正喜欢什么。",
      "sample_vn": "Tôi nghĩ trước hết thí sinh sẽ cân nhắc sở thích và điểm số của mình, sau đó là danh tiếng của trường, thành phố nơi trường đặt và học phí. Nhiều phụ huynh còn đặc biệt quan tâm triển vọng việc làm. Nhưng theo tôi, chọn đại học không chỉ là chọn một ngôi trường, mà còn là chọn một lối sống, nên quan trọng nhất vẫn là bản thân thật sự thích gì.",
      "note": "Liệt kê yếu tố theo thứ tự 首先……，其次……，还……, rồi kết bằng ý kiến riêng."
    },
    {
      "q_zh": "在你们国家，进入大学的途径有哪些？",
      "q_vn": "Ở nước em, có những con đường nào để vào đại học?",
      "hint": "高中毕业考试成绩、学校自己的考试、能力评估考试、学习成绩审核、保送、奖学金……",
      "sample": "在越南，进入大学的途径比以前多了。大部分学生用高中毕业考试的成绩报考，有的大学还看学生高中三年的学习成绩，或者组织自己的能力评估考试。成绩特别优秀、获得过国家级奖项的学生还可以直接被保送。",
      "sample_vn": "Ở Việt Nam, con đường vào đại học nhiều hơn trước. Phần lớn học sinh dùng điểm thi tốt nghiệp THPT để xét tuyển; có trường còn xét học bạ ba năm cấp ba, hoặc tổ chức kỳ thi đánh giá năng lực riêng. Học sinh đặc biệt xuất sắc, từng đoạt giải quốc gia còn được tuyển thẳng.",
      "note": "Học từ: 保送 = tuyển thẳng; 能力评估考试 = thi đánh giá năng lực; 学习成绩审核 / 看学习成绩 = xét học bạ."
    },
    {
      "q_zh": "你知道中国的大学考试曾中断过吗？原因是什么？后来又为什么恢复？",
      "q_vn": "Em có biết kỳ thi đại học của Trung Quốc từng bị gián đoạn không? Vì sao? Sau đó vì sao lại được khôi phục?",
      "hint": "1966年起中断十余年（文化大革命）→ 1977年恢复 → 选拔人才、公平",
      "sample": "我知道。从1966年开始，因为“文化大革命”，中国的高考中断了十多年。1977年，国家需要人才，教育部决定恢复高考，当年就有几百万人报名参加考试。对很多人来说，恢复高考不只是恢复了一种考试，更是重新得到了公平竞争的机会。",
      "sample_vn": "Tôi biết. Từ năm 1966, do “Cách mạng Văn hoá”, kỳ thi đại học của Trung Quốc bị gián đoạn hơn mười năm. Năm 1977, đất nước cần nhân tài, Bộ Giáo dục quyết định khôi phục thi đại học, ngay năm đó đã có mấy triệu người đăng ký dự thi. Với nhiều người, khôi phục thi đại học không chỉ là khôi phục một kỳ thi, mà còn là có lại cơ hội cạnh tranh công bằng.",
      "note": "Kể theo trình tự thời gian; trình bày sự kiện lịch sử khách quan, không cần bình luận chính trị."
    },
    {
      "q_zh": "话题一：中国人常说“本科选学校，硕士选专业，博士选导师”。你怎么看这个说法？",
      "q_vn": "Chủ đề 1: Người Trung Quốc hay nói “đại học chọn trường, thạc sĩ chọn ngành, tiến sĩ chọn thầy hướng dẫn”. Em nghĩ sao về cách nói này?",
      "hint": "本科阶段：综合能力、就业底线　硕士阶段：专业方向　博士阶段：导师的资源（学术交流、论文、就业）　用：按说……；未免……；换一个角度来看",
      "sample": "我基本同意这个说法。本科阶段培养的是综合能力，好学校的平台和环境确实更重要；到了硕士阶段，要在一个领域里深入下去，专业就成了关键；而博士的学术交流、论文和将来的工作，很大程度上取决于导师。不过，把它当成唯一的标准未免太绝对了。换一个角度来看，如果本科就选了自己最喜欢的专业，学得反倒更有动力。",
      "sample_vn": "Tôi cơ bản đồng ý với cách nói này. Bậc đại học rèn năng lực tổng hợp, nền tảng và môi trường của trường tốt thật sự quan trọng hơn; lên thạc sĩ phải đi sâu vào một lĩnh vực, ngành học trở thành then chốt; còn giao lưu học thuật, luận văn và việc làm sau này của tiến sĩ phụ thuộc rất nhiều vào thầy hướng dẫn. Tuy vậy, coi nó là tiêu chuẩn duy nhất thì hơi quá tuyệt đối. Nhìn từ góc độ khác, nếu ngay từ đại học đã chọn ngành mình thích nhất, thì trái lại học càng có động lực.",
      "note": "Cấu trúc trả lời 3 bước: đồng ý một phần → giải thích từng bậc → 换一个角度来看 nêu giới hạn."
    },
    {
      "q_zh": "辩论一：白岩松认为，大学已经由精英教育变成了大众化教育，高考不可能像过去那么深地改变命运。高考能不能改变命运？请选一方观点，说出你的理由。",
      "q_vn": "Tranh luận 1: Bạch Nham Tùng cho rằng đại học đã chuyển từ giáo dục tinh hoa sang giáo dục đại chúng, thi đại học không thể thay đổi số phận sâu sắc như trước. Thi đại học có thay đổi được số phận không? Hãy chọn một phe và nêu lý do.",
      "hint": "正方：能（公平的上升通道、寒门学子、毛坦厂）　反方：不能（大众化教育、家庭背景、人脉）　用：并非……，而是……；相反的是",
      "sample": "我是正方，我认为高考能改变命运。虽然现在上大学的人多了，一张文凭并非万能，但对没有门路的寒门学子来说，高考仍然是最公平的机会。相反的是，如果没有高考，有钱有人脉的家庭会更容易把孩子送进名校，普通家庭的希望反倒会更渺茫。所以高考改变的也许不是一夜之间的财富，而是一个家庭的未来。",
      "sample_vn": "Tôi ở phe ủng hộ, tôi cho rằng thi đại học thay đổi được số phận. Tuy bây giờ người vào đại học nhiều hơn, một tấm bằng không phải là vạn năng, nhưng với học trò nhà nghèo không có đường dây quan hệ, thi đại học vẫn là cơ hội công bằng nhất. Ngược lại, nếu không có thi đại học, những gia đình có tiền có quan hệ sẽ càng dễ đưa con vào trường danh tiếng, còn hy vọng của gia đình bình thường trái lại càng mong manh. Vì vậy, điều thi đại học thay đổi có lẽ không phải là của cải sau một đêm, mà là tương lai của một gia đình.",
      "note": "Tranh luận: nêu phe ngay câu đầu (我是正方／反方), thừa nhận ý đối phương rồi phản bác; kết bằng một câu khái quát."
    }
  ]
};

var listenExamData = {
  "intro": "Đề HSK 6 phần nghe chỉ phát <b>một lượt</b>. Ở đây cũng vậy: bấm loa nghe, trả lời ngay, rồi mới mở nguyên văn ra đối chiếu. Sách không có file nghe — máy sẽ đọc.",
  "source": "Tự soạn theo dạng đề HSK 6 · chủ đề bài 1 (thi đại học, giáo dục)",
  "items": [
    {
      "n": 1,
      "lines": [
        {
          "sp": "女",
          "zh": "听说你表妹考上北大了？"
        },
        {
          "sp": "男",
          "zh": "是啊，她还是全县的文科状元呢，可她偏偏选了一个冷门专业。"
        }
      ],
      "q": "关于男的的表妹，下列哪项正确？",
      "qvn": "Về em họ của người đàn ông, câu nào đúng?",
      "opts": [
        "没考上大学",
        "是全县文科第一名",
        "选了最热门的专业",
        "是理科状元"
      ],
      "ans": 1,
      "why": "文科状元 = thủ khoa khối xã hội → 全县文科第一名. 偏偏选了一个冷门专业 → không phải ngành “hot”.",
      "words": [
        "状元",
        "偏偏"
      ]
    },
    {
      "n": 2,
      "lines": [
        {
          "sp": "男",
          "zh": "你觉得这家公司的条件怎么样？"
        },
        {
          "sp": "女",
          "zh": "工资不低，可门槛太高了，要求至少五年工作经验，我的希望很渺茫。"
        }
      ],
      "q": "女的为什么觉得希望不大？",
      "qvn": "Vì sao người phụ nữ thấy hy vọng không lớn?",
      "opts": [
        "工资太低",
        "公司太远",
        "她工作经验不够",
        "她不喜欢这家公司"
      ],
      "ans": 2,
      "why": "门槛太高 + 要求至少五年工作经验 → cô ấy chưa đủ kinh nghiệm, nên 希望很渺茫.",
      "words": [
        "门槛",
        "渺茫"
      ]
    },
    {
      "n": 3,
      "lines": [
        {
          "sp": "女",
          "zh": "你对孩子们上补习班这件事怎么看？"
        },
        {
          "sp": "男",
          "zh": "我持中立态度。适当补习有好处，但天天补习，孩子反倒会失去学习的兴趣。"
        }
      ],
      "q": "男的对上补习班是什么态度？",
      "qvn": "Người đàn ông có thái độ thế nào với việc học thêm?",
      "opts": [
        "完全支持",
        "完全反对",
        "不完全支持也不完全反对",
        "从来不关心"
      ],
      "ans": 2,
      "why": "持中立态度 = trung lập: thấy có lợi nếu vừa phải, nhưng học thêm mỗi ngày thì phản tác dụng.",
      "words": [
        "持",
        "中立",
        "反倒"
      ]
    },
    {
      "n": 4,
      "lines": [
        {
          "sp": "男",
          "zh": "王老师，听说您当年考大学的时候，家里一点儿门路都没有？"
        },
        {
          "sp": "女",
          "zh": "对，我父母都是农民，全靠自己考出来。所以我历来跟学生说，分数虽然不是一切，但它是最公平的。"
        }
      ],
      "q": "女的经常对学生说什么？",
      "qvn": "Người phụ nữ thường nói gì với học sinh?",
      "opts": [
        "分数就是一切",
        "分数虽不是一切，但最公平",
        "找门路比考试重要",
        "农民的孩子考不上大学"
      ],
      "ans": 1,
      "why": "历来跟学生说 = xưa nay vẫn nói với học sinh: 分数虽然不是一切，但它是最公平的.",
      "words": [
        "门路",
        "历来"
      ]
    },
    {
      "n": 5,
      "lines": [
        {
          "sp": "女",
          "zh": "这篇报道写得怎么样？需要大改吗？"
        },
        {
          "sp": "男",
          "zh": "整体不错，只需要稍稍改动开头那一段，其他部分保持原样就行。"
        }
      ],
      "q": "男的认为这篇报道应该怎么办？",
      "qvn": "Người đàn ông cho rằng bài phóng sự này nên làm thế nào?",
      "opts": [
        "全部重写",
        "只稍微改一下开头",
        "删掉开头那一段",
        "不需要任何修改"
      ],
      "ans": 1,
      "why": "稍稍改动开头那一段 = chỉ sửa chút ít đoạn mở đầu.",
      "words": [
        "稍稍",
        "改动"
      ]
    },
    {
      "n": 6,
      "lines": [
        {
          "sp": "男",
          "zh": "回想起高考前那段日子，你最难忘的是什么？"
        },
        {
          "sp": "女",
          "zh": "并非熬夜做题，而是全班同学在留言板上写下的那些话，到现在我还记得。"
        }
      ],
      "q": "女的最难忘的是什么？",
      "qvn": "Điều người phụ nữ khó quên nhất là gì?",
      "opts": [
        "熬夜做题",
        "高考的分数",
        "同学们在留言板上写的话",
        "老师的批评"
      ],
      "ans": 2,
      "why": "Khung 并非 A，而是 B: không phải thức khuya làm bài, mà là những lời bạn bè viết trên bảng lưu bút.",
      "words": [
        "回想",
        "并非"
      ]
    }
  ]
};

var situationData = {
  "intro": "Mỗi tình huống cho sẵn lời của người kia. Em viết lời đáp của mình, <b>bắt buộc dùng đúng từ / cấu trúc ghi ở ô yêu cầu</b>. Viết xong mới mở câu mẫu — câu mẫu chỉ là MỘT cách nói, em nói khác mà đúng yêu cầu vẫn được.",
  "items": [
    {
      "scene": "Bạn em phàn nàn: thi đại học chẳng có ý nghĩa gì vì “con nhà giàu kiểu gì cũng thắng”.",
      "a": {
        "sp": "Bạn",
        "zh": "考得再好有什么用？反正我们拼不过富二代。",
        "vn": "Thi giỏi mấy thì được gì? Đằng nào bọn mình cũng chẳng đọ nổi với con nhà giàu."
      },
      "need": [
        "Dùng 未免",
        "Dùng 换一个角度来看"
      ],
      "sample": "你这么说未免太悲观了。换一个角度来看，正因为我们没有门路，高考才是最公平的机会啊。",
      "samplePy": "Nǐ zhème shuō wèimiǎn tài bēiguān le. Huàn yí ge jiǎodù lái kàn, zhèng yīnwèi wǒmen méiyǒu ménlù, gāokǎo cái shì zuì gōngpíng de jīhuì a.",
      "sampleVn": "Cậu nói thế thì bi quan quá đấy. Nhìn từ góc độ khác, chính vì bọn mình không có đường dây quan hệ nên thi đại học mới là cơ hội công bằng nhất chứ.",
      "tip": "未免 giúp phản bác nhẹ nhàng, không làm bạn mất lòng; sau đó đưa lý lẽ bằng 换一个角度来看."
    },
    {
      "scene": "Đồng nghiệp ngạc nhiên vì em từ chối một vị trí lương cao ở thành phố lớn.",
      "a": {
        "sp": "Đồng nghiệp",
        "zh": "那么好的机会，你怎么不去？",
        "vn": "Cơ hội tốt thế, sao cậu không đi?"
      },
      "need": [
        "Dùng 并非……，而是……"
      ],
      "sample": "我并非不想去，而是父母年纪大了，我想留在他们身边。",
      "samplePy": "Wǒ bìngfēi bù xiǎng qù, érshì fùmǔ niánjì dà le, wǒ xiǎng liú zài tāmen shēnbiān.",
      "sampleVn": "Không phải tôi không muốn đi, mà là bố mẹ đã lớn tuổi, tôi muốn ở bên cạnh họ.",
      "tip": "并非……，而是…… giải thích lý do thật một cách lịch sự, trang trọng hơn 不是……，是……."
    },
    {
      "scene": "Thầy chủ nhiệm hỏi ý kiến em về việc trường muốn tăng thêm giờ học buổi tối.",
      "a": {
        "sp": "Thầy chủ nhiệm",
        "zh": "学校想增加晚自习的时间，你觉得怎么样？",
        "vn": "Trường muốn tăng thời gian tự học buổi tối, em thấy thế nào?"
      },
      "need": [
        "Dùng 按说",
        "Dùng 反倒"
      ],
      "sample": "按说多学一会儿成绩应该更好，可是大家现在已经很累了，时间太长反倒会影响学习效率。",
      "samplePy": "Ànshuō duō xué yíhuìr chéngjì yīnggāi gèng hǎo, kěshì dàjiā xiànzài yǐjīng hěn lèi le, shíjiān tài cháng fǎndào huì yǐngxiǎng xuéxí xiàolǜ.",
      "sampleVn": "Lẽ ra học thêm một chút thì kết quả phải tốt hơn, nhưng giờ mọi người đã mệt lắm rồi, thời gian dài quá trái lại sẽ ảnh hưởng hiệu quả học.",
      "tip": "Nói với thầy cô: nêu lẽ thường bằng 按说 trước (tôn trọng ý của trường), rồi mới nêu ý ngược bằng 反倒."
    },
    {
      "scene": "Em gái hỏi vì sao bố mẹ luôn nhắc chuyện học hành.",
      "a": {
        "sp": "Em gái",
        "zh": "爸妈为什么老是让我好好学习？烦死了。",
        "vn": "Sao bố mẹ cứ bắt em học hành chăm chỉ thế? Phát mệt."
      },
      "need": [
        "Dùng 寄托",
        "Dùng 不只是……，更是……"
      ],
      "sample": "因为爸妈把很多希望都寄托在你身上。对他们来说，你考上大学不只是你自己的事，更是全家的梦想。",
      "samplePy": "Yīnwèi bàmā bǎ hěn duō xīwàng dōu jìtuō zài nǐ shēnshang. Duì tāmen láishuō, nǐ kǎoshàng dàxué bù zhǐshì nǐ zìjǐ de shì, gèng shì quánjiā de mèngxiǎng.",
      "sampleVn": "Vì bố mẹ gửi gắm rất nhiều hy vọng vào em. Với bố mẹ, em đỗ đại học không chỉ là chuyện của riêng em, mà còn là ước mơ của cả nhà.",
      "tip": "寄托 + 在……身上 là cách nói tự nhiên về kỳ vọng của gia đình."
    },
    {
      "scene": "Một người bạn nước ngoài hỏi em ở Việt Nam người ta có coi trọng việc học không.",
      "a": {
        "sp": "Bạn nước ngoài",
        "zh": "越南人重视教育吗？",
        "vn": "Người Việt có coi trọng giáo dục không?"
      },
      "need": [
        "Dùng 历来",
        "Dùng 少之又少 hoặc 无论如何……都"
      ],
      "sample": "越南人历来重视教育。很多父母自己再辛苦，也无论如何都要供孩子上学。",
      "samplePy": "Yuènánrén lìlái zhòngshì jiàoyù. Hěn duō fùmǔ zìjǐ zài xīnkǔ, yě wúlùn rúhé dōu yào gòng háizi shàngxué.",
      "sampleVn": "Người Việt xưa nay rất coi trọng giáo dục. Nhiều bậc cha mẹ dù vất vả đến đâu cũng nhất định phải cho con đi học.",
      "tip": "历来 hợp nói về truyền thống của cả một dân tộc; 无论如何都要 thể hiện quyết tâm."
    }
  ]
};

var registerData = {
  "intro": "Ở đây <b>cả hai câu đều đúng ngữ pháp</b>. Việc của em là chọn câu <b>PHÙ HỢP HƠN</b> với hoàn cảnh. Sách 顶石 dùng nhiều văn phong báo chí – văn viết (并非, 历来, 未免, 稍稍, 于是乎…), trong khi trò chuyện hằng ngày người ta nói 并不是, 一直, 有点儿太, 稍微.",
  "items": [
    {
      "scene": "Em viết bài nghị luận nộp cho thầy.",
      "a": "考试成绩并非衡量学生的唯一标准。",
      "b": "考试成绩不是看学生好不好的唯一办法。",
      "better": "a",
      "why": "Bài nghị luận cần văn viết: 并非 + 衡量……的标准 trang trọng, chặt chẽ. Câu b là khẩu ngữ, nghe như đang nói chuyện."
    },
    {
      "scene": "Em nhắn tin cho bạn thân về cái áo bạn vừa mua.",
      "a": "这件衣服的价格未免过于昂贵。",
      "b": "这件衣服也太贵了吧！",
      "better": "b",
      "why": "Tin nhắn bạn bè: 也太……了吧 tự nhiên, thân mật. Câu a đúng nhưng nghe như bài báo."
    },
    {
      "scene": "Phát thanh viên đọc bản tin về truyền thống của một vùng.",
      "a": "这个地区历来重视教育。",
      "b": "这个地方一直都挺重视教育的。",
      "better": "a",
      "why": "Bản tin: 历来 + 地区 trang trọng, ngắn gọn. Câu b có 挺……的 — khẩu ngữ."
    },
    {
      "scene": "Em nói với mẹ khi nếm canh.",
      "a": "汤稍微有点儿咸。",
      "b": "汤的咸度稍稍偏高。",
      "better": "a",
      "why": "Nói chuyện trong nhà: 稍微有点儿咸 tự nhiên. Câu b như báo cáo kiểm nghiệm thực phẩm."
    },
    {
      "scene": "Thông báo chính thức của trường về việc thay đổi lịch thi.",
      "a": "考试时间有点儿变化，大家注意一下哈。",
      "b": "考试时间稍有改动，请各位考生留意。",
      "better": "b",
      "why": "Thông báo chính thức: 稍有改动, 请各位考生留意 trang trọng. Câu a có 哈 — giọng nói miệng thân mật."
    },
    {
      "scene": "Em kể cho bạn cùng phòng chuyện lạ hôm nay ở lớp.",
      "a": "今天老师突然莫名其妙地生气了，吓死我了。",
      "b": "今日教师情绪出现异常变化，原因不明。",
      "better": "a",
      "why": "Kể chuyện với bạn: 莫名其妙地 + 吓死我了 sinh động, tự nhiên. Câu b như biên bản."
    }
  ]
};

var retellData = {
  "intro": "Kể lại nội dung bài khoá bằng lời của chính em, <b>KHÔNG đọc thuộc lòng</b>. Nhìn câu hỏi và gợi ý từng bước, bấm ghi âm rồi kể liền một mạch khoảng 2–3 phút, như thể em là Bạch Nham Tùng đang trả lời phỏng vấn.",
  "outline": [
    {
      "step": "作者怎么看“没有高考拼不过富二代”这个说法？",
      "cue": "按说……未免……，却是……；可换一个角度……",
      "words": [
        "富二代",
        "按说",
        "未免",
        "换一个角度"
      ]
    },
    {
      "step": "恢复高考有什么意义？作者怎样改动了那句老话？",
      "cue": "1977年……恢复的不只是……，更是……；国家兴亡，学子有路，匹夫有责",
      "words": [
        "尊严",
        "历来",
        "流传",
        "稍稍",
        "改动",
        "学子"
      ]
    },
    {
      "step": "80年代的高考和今天有什么不同？",
      "cue": "所有科目……；第一志愿……；爱人是……状元，偏偏……；这反倒说明……",
      "words": [
        "科目",
        "满分",
        "文科",
        "状元",
        "偏偏",
        "莫名其妙",
        "反倒"
      ]
    },
    {
      "step": "作者对高考名校和毛坦厂中学的态度怎样变化？",
      "cue": "持……态度；官家子弟、富家子弟费尽心机……；毛坦厂并非如此……",
      "words": [
        "持",
        "中立",
        "赞赏",
        "费尽心机",
        "门槛",
        "并非",
        "柳树",
        "祭拜"
      ]
    },
    {
      "step": "毛坦厂中学的学生来自什么样的家庭？作者对他们有什么感情？",
      "cue": "父亲……母亲轮流……；上万人……；寄托着……；无论如何……；用温情……",
      "words": [
        "卑微",
        "轮流",
        "寄托",
        "可喜",
        "嘲讽",
        "体制",
        "应试教育",
        "温情"
      ]
    },
    {
      "step": "作者用自己的经历说明了什么？他对年轻人有什么希望？",
      "cue": "回想1985年……少之又少；没有任何门路……；机会渺茫；寒门孩子……富一代",
      "words": [
        "回想",
        "少之又少",
        "门路",
        "人脉",
        "调转",
        "渺茫",
        "寒门"
      ]
    }
  ],
  "checklist": [
    "Kể đủ 6 phần theo đúng thứ tự bài khoá chưa?",
    "Phần 1–2 có dùng 按说, 未免, 换一个角度, 不只是……更是…… không?",
    "Phần 3 có kể được chi tiết vợ tác giả là 文科状元 mà 偏偏 chọn Học viện Phát thanh, và ý 这反倒说明…… không?",
    "Phần 4–5 có dùng 持中立态度, 费尽心机, 并非如此, 寄托, 温情 không?",
    "Câu kết có nêu được hy vọng: thi đại học giúp con nhà nghèo 成为富一代, thay đổi cả gia đình — và em kể bằng LỜI MÌNH chứ không đọc thuộc?"
  ]
};

var sgkData = [
  {
    "kieu": "kho",
    "dapSgk": false,
    "de": "用所给的词语填空（趁热打铁 一）",
    "vn": "Dùng từ cho sẵn điền vào chỗ trống (Luyện tập 1). Sách không in đáp án — dưới đây là đáp án gợi ý.",
    "tu": [
      "赞赏",
      "人脉",
      "莫名其妙",
      "费尽心机",
      "改动",
      "嘲讽"
    ],
    "cau": [
      {
        "s": "为了劝说客户在这个项目上投资，他真的是＿＿。",
        "dap": [
          "费尽心机"
        ],
        "giai": "Để thuyết phục khách đầu tư, anh ta “vắt óc tìm mọi cách” → 费尽心机; 真的是 + thành ngữ làm vị ngữ."
      },
      {
        "s": "我们只在文章的结尾处做了＿＿，其他部分仍然保持原样。",
        "dap": [
          "改动"
        ],
        "giai": "做了改动 = có sửa đổi; đối lập với 保持原样 (giữ nguyên)."
      },
      {
        "s": "对犯错误的人，我们不应该＿＿他们。",
        "dap": [
          "嘲讽"
        ],
        "giai": "Không nên chế giễu người mắc lỗi → 嘲讽 + tân ngữ 他们."
      },
      {
        "s": "中国人常说“一个好汉三个帮”，也就是说，人要想做成大事，背后的＿＿关系非常重要。",
        "dap": [
          "人脉"
        ],
        "giai": "“Một anh hùng cần ba người giúp” → mạng lưới quan hệ: 人脉关系."
      },
      {
        "s": "在学校举办的英语竞赛中，李明的演讲赢得现场评委和观众的一致＿＿。",
        "dap": [
          "赞赏"
        ],
        "giai": "赢得……的一致赞赏 = nhận được sự tán thưởng nhất trí của…."
      },
      {
        "s": "今天我刚一到家，妈妈就把我大骂一顿，真是＿＿。",
        "dap": [
          "莫名其妙"
        ],
        "giai": "Vừa về đã bị mắng mà không rõ lý do → 真是莫名其妙 (thật khó hiểu)."
      }
    ]
  },
  {
    "kieu": "ab",
    "dapSgk": false,
    "de": "单项选择（趁热打铁 二）",
    "vn": "Chọn một đáp án đúng (Luyện tập 2). Sách không in đáp án — dưới đây là đáp án gợi ý.",
    "cau": [
      {
        "s": "改变（　）教育的体制不等于放弃考试，而是老师要更多地开发学生的潜能。",
        "opts": [
          "A. 应考",
          "B. 笔试",
          "C. 面试",
          "D. 应试"
        ],
        "ans": 3,
        "giai": "应试教育 là cụm cố định (giáo dục thi cử) — từ mới của bài. 应考 là động từ “dự thi”; 笔试 / 面试 là thi viết / phỏng vấn, không đi với 教育的体制."
      },
      {
        "s": "并不是每个人都能自由（　）自己未来要走的路，许多孩子都因为家庭太贫穷而放弃了自己的梦想。",
        "opts": [
          "A. 挑选",
          "B. 采取",
          "C. 抉择",
          "D. 判断"
        ],
        "ans": 2,
        "giai": "抉择 = lựa chọn giữa những con đường quan trọng của đời người (văn viết): 抉择……要走的路. 挑选 là chọn đồ vật / người trong nhiều cái cụ thể; 采取 đi với 措施 / 方法; 判断 = phán đoán."
      },
      {
        "s": "世界上有很多（　）的事，我们还很难用科学的观点解释。",
        "opts": [
          "A. 莫名其妙",
          "B. 岂有此理",
          "C. 稀里糊涂",
          "D. 恍然大悟"
        ],
        "ans": 0,
        "giai": "“Khó dùng khoa học để giải thích” → kỳ lạ, không nói ra được lý do: 莫名其妙. 岂有此理 = vô lý hết sức (bực tức); 稀里糊涂 = hồ đồ, mơ hồ (tả người); 恍然大悟 = vỡ lẽ."
      },
      {
        "s": "这个观点（　）是错误的，真不明白为什么还有那么多支持者？",
        "opts": [
          "A. 渐渐",
          "B. 稍稍",
          "C. 偏偏",
          "D. 明明"
        ],
        "ans": 3,
        "giai": "Nhấn sự thật rành rành “rõ ràng là sai” → 明明. 偏偏 nói việc cố tình làm ngược, không đi với 是错误的 ở vế này."
      },
      {
        "s": "编辑帮他把已经写好的文章（　）作了修改，没过多久文章就发表了。",
        "opts": [
          "A. 悄悄",
          "B. 偷偷",
          "C. 渐渐",
          "D. 稍稍"
        ],
        "ans": 3,
        "giai": "Bài đã viết xong, chỉ sửa chút ít rồi đăng ngay → 稍稍 (mức độ nhẹ). 悄悄 / 偷偷 = lặng lẽ / lén lút — không hợp với việc biên tập viên giúp sửa bài; 渐渐 = dần dần, cần quá trình dài."
      },
      {
        "s": "“别让孩子输在起跑线上”是家长们挂在嘴边的一句话，孩子是家庭的未来，（　）了全家人的期望。",
        "opts": [
          "A. 期待",
          "B. 托付",
          "C. 寄托",
          "D. 依靠"
        ],
        "ans": 2,
        "giai": "寄托 + 期望 / 希望 = mang / gửi gắm kỳ vọng (từ mới của bài). 托付 = giao phó (việc, người) cho ai; 期待 không đi với 期望 (lặp nghĩa); 依靠 = dựa vào."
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
        "s": "学生在选择专业时要考虑哪些因素？（不只是……更是）",
        "tu": "不只是……更是",
        "dap": "选择专业不只是选择几年要学的课程，更是选择自己将来的人生道路，所以学生既要考虑自己的兴趣和能力，也要考虑社会的需要和就业前景。",
        "giai": "Ý nông (chọn môn học) đặt sau 不只是, ý sâu (chọn con đường đời) đặt sau 更是; rồi liệt kê yếu tố bằng 既……也……."
      },
      {
        "s": "80年代高考和当今高考有哪些异同点？（反倒）",
        "tu": "反倒",
        "dap": "相同的是，两者都是普通人改变命运的重要途径。不同的是，80年代的考生更多是按自己的兴趣挑选学校和专业；现在的考生选择多了，反倒更看重学校的名气，不管喜不喜欢，都想挤进名校。",
        "giai": "Lẽ ra có nhiều lựa chọn thì càng dễ chọn theo sở thích → thực tế trái lại chạy theo danh tiếng: đúng chỗ dùng 反倒 (giống câu 这反倒说明…… của bài)."
      },
      {
        "s": "有人说：“高考可以改变命运。”对此，你怎么看？（持）",
        "tu": "持",
        "dap": "对这种说法，我持肯定态度。高考确实给了很多寒门孩子改变命运的机会，不过，考上大学只是第一步，以后的路还要靠自己一步一步地走。",
        "giai": "持 + 肯定／否定／中立／怀疑 + 态度 = giữ thái độ…; sau đó nêu lý do và một ý bổ sung để câu trả lời có chiều sâu."
      },
      {
        "s": "对于出身寒门的学生，高考究竟能带给他们什么？（历来）",
        "tu": "历来",
        "dap": "高考历来是寒门学生走出大山的重要通道。它带给他们的不只是一张录取通知书，更是改变自己和家庭命运的希望。",
        "giai": "历来 + 是…… nêu một thực tế lâu dài; kết hợp ôn 不只是……，更是……."
      }
    ]
  },
  {
    "kieu": "kho",
    "dapSgk": false,
    "de": "用所给的词语填空（趁热打铁 四）",
    "vn": "Dùng từ cho sẵn điền vào đoạn văn (Luyện tập 4). Sách không in đáp án — dưới đây là đáp án gợi ý.",
    "tu": [
      "换一个角度",
      "涉及",
      "持",
      "可喜",
      "门槛",
      "渺茫"
    ],
    "cau": [
      {
        "s": "据报道，近日江苏省某高中一个班有20多名学生考取北大清华等著名高校，对此多数网友都＿＿积极态度，网络上一片惊叹之声。这样的成绩当然是＿＿的，可＿＿来说，中国的求学者多，名校少，大学的＿＿高，因此，每年高考，依然有不少的学子觉得希望＿＿。要让“残酷”的高考变成“温柔”的高考，需要国家增加对教育事业的投入，合理分配教育资源，这就＿＿到教育体制的改革，在这个方面，中国还有很长的路要走。",
        "dap": [
          "持",
          "可喜",
          "换一个角度",
          "门槛",
          "渺茫",
          "涉及"
        ],
        "giai": "① 持积极态度 (giữ thái độ tích cực); ② 是可喜的 (đáng mừng); ③ 可换一个角度来说 (lật sang mặt khác); ④ 大学的门槛高 (ngưỡng vào đại học cao); ⑤ 希望渺茫 (hy vọng mong manh); ⑥ 涉及到……改革 (liên quan đến cải cách)."
      }
    ]
  }
];

