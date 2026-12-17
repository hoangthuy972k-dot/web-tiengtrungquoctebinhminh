// ══════════════════════════════════════════
// DATA — HSK1 Bài 3: 你叫什么名字?
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "叫",
    "py": "jiào",
    "pos": "Động từ",
    "vn": "tên là, gọi là",
    "hv": "khiếu",
    "em": "📛",
    "lesson": 1,
    "ex_zh": "你叫什么名字？",
    "ex_py": "Nǐ jiào shénme míngzi?",
    "ex_vn": "Bạn tên là gì?",
    "exList": [
      {
        "zh": "你叫什么名字？",
        "py": "Nǐ jiào shénme míngzi?",
        "vn": "Bạn tên là gì?"
      },
      {
        "zh": "我叫王芳。",
        "py": "Wǒ jiào Wáng Fāng.",
        "vn": "Tôi tên là Vương Phương."
      }
    ],
    "hanzi": [
      {
        "c": "叫",
        "p": "jiào",
        "type": "左右结构 · Trái-phải",
        "st": 5,
        "ord": "口(khẩu) trái → 니(biến thể) phải",
        "rad": "口 (khẩu – miệng)",
        "mean": "gọi, tên là",
        "tip": "口(miệng) dùng để GỌI TÊN ai đó.",
        "cf": "纠 (jiū – \"vướng, rối\")",
        "w": "你叫什么名字"
      }
    ],
    "colloFull": [
      {
        "zh": "叫什么",
        "py": "jiào shénme",
        "vn": "gọi là gì"
      },
      {
        "zh": "叫什么名字",
        "py": "jiào shénme míngzi",
        "vn": "tên là gì"
      },
      {
        "zh": "我叫",
        "py": "wǒ jiào",
        "vn": "tôi tên là"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 叫 + tên",
        "m": "Ai đó tên là gì: 我叫……"
      },
      {
        "s": "叫 + 什么名字",
        "m": "Khung hỏi tên: 你叫什么名字？"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn tên là gì?",
        "answer": "你叫什么名字？",
        "answerPy": "Nǐ jiào shénme míngzi?",
        "note": "Câu hỏi đã có 什么 nên không thêm 吗 nữa.",
        "pair": "叫什么名字？"
      },
      {
        "promptLang": "vi",
        "prompt": "Thưa thầy, thầy tên là gì ạ?",
        "answer": "老师，您叫什么名字？",
        "answerPy": "Lǎoshī, nín jiào shénme míngzi?",
        "note": "Gọi thầy cô thì dùng 您 cho lễ phép.",
        "pair": "叫什么名字？"
      }
    ]
  },
  {
    "n": 2,
    "zh": "什么",
    "py": "shénme",
    "pos": "Đại từ",
    "vn": "cái gì, gì",
    "hv": "thập ma",
    "em": "❓",
    "lesson": 1,
    "ex_zh": "你叫什么名字？",
    "ex_py": "Nǐ jiào shénme míngzi?",
    "ex_vn": "Bạn tên là gì?",
    "exList": [
      {
        "zh": "你叫什么名字？",
        "py": "Nǐ jiào shénme míngzi?",
        "vn": "Bạn tên là gì?"
      },
      {
        "zh": "什么？你叫李月？",
        "py": "Shénme? Nǐ jiào Lǐ Yuè?",
        "vn": "Gì cơ? Bạn tên là Lý Nguyệt à?"
      }
    ],
    "hanzi": [
      {
        "c": "什",
        "p": "shén",
        "type": "左右结构 · Trái-phải",
        "st": 4,
        "ord": "亻(nhân) trái → 十(thập) phải",
        "rad": "亻 (nhân – người)",
        "mean": "gì (trong 什么)",
        "tip": "亻(người) + 十(số mười, chỉ nhiều loại) → hỏi về NHIỀU THỨ liên quan tới người, vật.",
        "cf": "汁 (zhī – \"nước ép\")",
        "w": "什么"
      },
      {
        "c": "么",
        "p": "me",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "ノ→𠃌→ㄥ",
        "rad": "丿 (phẩy, biến thể)",
        "mean": "trợ từ nghi vấn (trong 什么)",
        "tip": "Thường ghép sau 什 để tạo thành từ hỏi CÁI GÌ.",
        "cf": "幺 (yāo – \"nhỏ, non\")",
        "w": "什么 / 怎么"
      }
    ],
    "colloFull": [
      {
        "zh": "什么名字",
        "py": "shénme míngzi",
        "vn": "tên gì"
      },
      {
        "zh": "叫什么",
        "py": "jiào shénme",
        "vn": "gọi là gì"
      },
      {
        "zh": "是什么",
        "py": "shì shénme",
        "vn": "là cái gì"
      }
    ],
    "patterns": [
      {
        "s": "什么 + danh từ",
        "m": "什么名字 — 什么 đứng trước danh từ"
      },
      {
        "s": "Câu đã có 什么 thì KHÔNG thêm 吗: ✗ 你叫什么吗？"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn tên gì?",
        "answer": "你叫什么？",
        "answerPy": "Nǐ jiào shénme?",
        "note": "Nói nhanh thì bỏ 名字, chỉ còn 叫什么.",
        "pair": "叫什么？"
      },
      {
        "promptLang": "vi",
        "prompt": "Các bạn tên là gì?",
        "answer": "你们叫什么名字？",
        "answerPy": "Nǐmen jiào shénme míngzi?",
        "note": "Hỏi nhiều người thì dùng 你们.",
        "pair": "叫什么名字？"
      }
    ]
  },
  {
    "n": 3,
    "zh": "名字",
    "py": "míngzi",
    "pos": "Danh từ",
    "vn": "tên",
    "hv": "danh tự",
    "em": "🏷️",
    "lesson": 1,
    "ex_zh": "你叫什么名字？",
    "ex_py": "Nǐ jiào shénme míngzi?",
    "ex_vn": "Bạn tên là gì?",
    "exList": [
      {
        "zh": "你叫什么名字？",
        "py": "Nǐ jiào shénme míngzi?",
        "vn": "Bạn tên là gì?"
      },
      {
        "zh": "老师叫什么名字？",
        "py": "Lǎoshī jiào shénme míngzi?",
        "vn": "Thầy giáo tên là gì?"
      }
    ],
    "hanzi": [
      {
        "c": "名",
        "p": "míng",
        "type": "上下结构 · Trên-dưới",
        "st": 6,
        "ord": "夕(tịch) trên → 口(khẩu) dưới",
        "rad": "夕 (tịch – buổi tối)",
        "mean": "tên",
        "tip": "夕(trời tối, không nhìn rõ mặt) + 口(miệng gọi) → phải GỌI TÊN mới biết là ai.",
        "cf": "各 (gè – \"mỗi\")",
        "w": "名字"
      },
      {
        "c": "字",
        "p": "zì",
        "type": "上下结构 · Trên-dưới",
        "st": 6,
        "ord": "宀(miên) trên → 子(tử) dưới",
        "rad": "宀 (miên – mái nhà)",
        "mean": "chữ, tên",
        "tip": "宀(mái nhà) + 子(con) → con cái sinh ra trong nhà được đặt CHỮ, TÊN.",
        "cf": "子 (zǐ – \"con\")",
        "w": "名字 / 汉字"
      }
    ],
    "colloFull": [
      {
        "zh": "什么名字",
        "py": "shénme míngzi",
        "vn": "tên gì"
      },
      {
        "zh": "叫什么名字",
        "py": "jiào shénme míngzi",
        "vn": "tên là gì"
      }
    ],
    "patterns": [
      {
        "s": "叫 + 什么 + 名字",
        "m": "Khung hỏi tên đầy đủ"
      },
      {
        "s": "名 + 字",
        "m": "Cả hai chữ đều mang nghĩa tên gọi"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi tên là Vương Mỹ.",
        "answer": "我叫王美。",
        "answerPy": "Wǒ jiào Wáng Měi.",
        "note": "我叫 + tên — cách tự giới thiệu ngắn gọn nhất.",
        "pair": "我叫……"
      },
      {
        "promptLang": "vi",
        "prompt": "Thầy tên là gì?",
        "answer": "老师叫什么名字？",
        "answerPy": "Lǎoshī jiào shénme míngzi?",
        "note": "Chủ ngữ có thể là người thứ ba: 老师叫……",
        "pair": "叫什么名字？"
      }
    ]
  },
  {
    "n": 4,
    "zh": "我",
    "py": "wǒ",
    "pos": "Đại từ",
    "vn": "tôi, ta, mình",
    "hv": "ngã",
    "em": "👤",
    "lesson": 1,
    "ex_zh": "我叫王芳。",
    "ex_py": "Wǒ jiào Wáng Fāng.",
    "ex_vn": "Tôi tên là Vương Phương.",
    "exList": [
      {
        "zh": "我叫王芳。",
        "py": "Wǒ jiào Wáng Fāng.",
        "vn": "Tôi tên là Vương Phương."
      },
      {
        "zh": "我是学生。",
        "py": "Wǒ shì xuésheng.",
        "vn": "Tôi là học sinh."
      }
    ],
    "hanzi": [
      {
        "c": "我",
        "p": "wǒ",
        "type": "独体字 · Chữ đơn",
        "st": 7,
        "ord": "丿→𠄌→一→一→丿→㇂→戈",
        "rad": "戈 (qua – cây giáo, biến thể)",
        "mean": "tôi, ta, mình",
        "tip": "Chữ cổ vốn là hình vũ khí có răng cưa, người cầm nó tự XƯNG mình là chủ → TÔI.",
        "cf": "找 (zhǎo – \"tìm\")",
        "w": "我 / 我们 / 我是"
      }
    ],
    "colloFull": [
      {
        "zh": "我是",
        "py": "wǒ shì",
        "vn": "tôi là"
      },
      {
        "zh": "我叫",
        "py": "wǒ jiào",
        "vn": "tôi tên là"
      },
      {
        "zh": "我不是",
        "py": "wǒ bú shì",
        "vn": "tôi không phải là"
      }
    ],
    "patterns": [
      {
        "s": "我 + 是 + danh từ",
        "m": "Tôi là …: 我是学生"
      },
      {
        "s": "我 (tôi) ↔ 你 (bạn) — cặp đại từ cơ bản nhất"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi là học sinh.",
        "answer": "我是学生。",
        "answerPy": "Wǒ shì xuésheng.",
        "note": "Khung 我 + 是 + danh từ dùng để tự giới thiệu.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi không phải người Mỹ.",
        "answer": "我不是美国人。",
        "answerPy": "Wǒ bú shì Měiguó rén.",
        "note": "Phủ định của 是 luôn là 不是.",
        "pair": "不是……"
      }
    ]
  },
  {
    "n": 5,
    "zh": "是",
    "py": "shì",
    "pos": "Động từ",
    "vn": "là",
    "hv": "thị",
    "em": "✅",
    "lesson": 2,
    "ex_zh": "我是学生。",
    "ex_py": "Wǒ shì xuésheng.",
    "ex_vn": "Tôi là học sinh.",
    "exList": [
      {
        "zh": "我是学生。",
        "py": "Wǒ shì xuésheng.",
        "vn": "Tôi là học sinh."
      },
      {
        "zh": "我不是老师，我是学生。",
        "py": "Wǒ bú shì lǎoshī, wǒ shì xuésheng.",
        "vn": "Tôi không phải giáo viên, tôi là học sinh."
      }
    ],
    "hanzi": [
      {
        "c": "是",
        "p": "shì",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "日(nhật) trên → 正(biến thể) dưới",
        "rad": "日 (nhật – mặt trời)",
        "mean": "là, đúng",
        "tip": "日(mặt trời) đứng CHÍNH GIỮA bầu trời → biểu thị điều ĐÚNG, khẳng định LÀ.",
        "cf": "量 (liàng – \"đo lường\")",
        "w": "我是 / 不是 / 是吗"
      }
    ],
    "colloFull": [
      {
        "zh": "是学生",
        "py": "shì xuésheng",
        "vn": "là học sinh"
      },
      {
        "zh": "是老师",
        "py": "shì lǎoshī",
        "vn": "là giáo viên"
      },
      {
        "zh": "是中国人",
        "py": "shì Zhōngguó rén",
        "vn": "là người Trung Quốc"
      },
      {
        "zh": "不是",
        "py": "bú shì",
        "vn": "không phải"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 是 + danh từ",
        "m": "Câu chữ 是: 我是学生"
      },
      {
        "s": "Phủ định là 不是, KHÔNG nói 没是"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn là học sinh.",
        "answer": "你是学生。",
        "answerPy": "Nǐ shì xuésheng.",
        "note": "Câu chữ 是 nối chủ ngữ với danh từ chỉ thân phận.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi không phải giáo viên.",
        "answer": "我不是老师。",
        "answerPy": "Wǒ bú shì lǎoshī.",
        "note": "不 đọc bú vì 是 mang thanh 4.",
        "pair": "不是……"
      }
    ]
  },
  {
    "n": 6,
    "zh": "老师",
    "py": "lǎoshī",
    "pos": "Danh từ",
    "vn": "thầy cô giáo",
    "hv": "lão sư",
    "em": "👩‍🏫",
    "lesson": 2,
    "ex_zh": "你是老师吗？",
    "ex_py": "Nǐ shì lǎoshī ma?",
    "ex_vn": "Bạn là giáo viên phải không?",
    "exList": [
      {
        "zh": "你是老师吗？",
        "py": "Nǐ shì lǎoshī ma?",
        "vn": "Bạn là giáo viên phải không?"
      },
      {
        "zh": "我是老师，你是学生吗？",
        "py": "Wǒ shì lǎoshī, nǐ shì xuésheng ma?",
        "vn": "Tôi là giáo viên, bạn là học sinh à?"
      }
    ],
    "hanzi": [
      {
        "c": "老",
        "p": "lǎo",
        "type": "独体字 · Chữ đơn",
        "st": 6,
        "ord": "土→耂→匕(biến thể)",
        "rad": "老 (lão – tự thành bộ)",
        "mean": "già, lão",
        "tip": "Hình dáng người già chống gậy, tóc dài → GIÀ; 老师 nghĩa là người thầy đáng kính trọng.",
        "cf": "考 (kǎo – \"thi cử\")",
        "w": "老师"
      },
      {
        "c": "师",
        "p": "shī",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "丿→𠂉→帀(biến thể)",
        "rad": "巾 (cân – khăn, biến thể)",
        "mean": "thầy, sư phụ",
        "tip": "Người dẫn dắt, chỉ dạy người khác → THẦY, hợp với 老 thành \"người thầy đáng kính\".",
        "cf": "帅 (shuài – \"soái, chỉ huy\")",
        "w": "老师"
      }
    ],
    "colloFull": [
      {
        "zh": "中国老师",
        "py": "Zhōngguó lǎoshī",
        "vn": "giáo viên Trung Quốc"
      },
      {
        "zh": "美国老师",
        "py": "Měiguó lǎoshī",
        "vn": "giáo viên Mỹ"
      },
      {
        "zh": "是老师",
        "py": "shì lǎoshī",
        "vn": "là giáo viên"
      },
      {
        "zh": "老师好",
        "py": "lǎoshī hǎo",
        "vn": "chào thầy cô"
      }
    ],
    "patterns": [
      {
        "s": "老师 + 好",
        "m": "Lời chào thầy cô: 老师好！"
      },
      {
        "s": "老 + 师",
        "m": "老 ở đây không mang nghĩa già, chỉ là tiếng đệm kính trọng"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chào thầy ạ!",
        "answer": "老师好！",
        "answerPy": "Lǎoshī hǎo!",
        "note": "Học sinh Trung Quốc chào thầy cô bằng 老师好.",
        "pair": "……好！"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn là giáo viên phải không?",
        "answer": "你是老师吗？",
        "answerPy": "Nǐ shì lǎoshī ma?",
        "note": "Thêm 吗 vào cuối câu kể là thành câu hỏi.",
        "pair": "……吗？"
      }
    ]
  },
  {
    "n": 7,
    "zh": "吗",
    "py": "ma",
    "pos": "Trợ từ",
    "vn": "đặt cuối câu tạo câu hỏi Có/Không",
    "hv": "ma",
    "em": "❔",
    "lesson": 2,
    "ex_zh": "你是老师吗？",
    "ex_py": "Nǐ shì lǎoshī ma?",
    "ex_vn": "Bạn là giáo viên phải không?",
    "exList": [
      {
        "zh": "你是老师吗？",
        "py": "Nǐ shì lǎoshī ma?",
        "vn": "Bạn là giáo viên phải không?"
      },
      {
        "zh": "你是中国人吗？",
        "py": "Nǐ shì Zhōngguó rén ma?",
        "vn": "Bạn là người Trung Quốc phải không?"
      }
    ],
    "hanzi": [
      {
        "c": "吗",
        "p": "ma",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "口(khẩu) trái → 马(mã) phải",
        "rad": "口 (khẩu – miệng)",
        "mean": "trợ từ tạo câu hỏi",
        "tip": "口(miệng) phát ra âm hỏi, mượn âm của 马(ngựa) làm ký hiệu ngữ âm — không liên quan tới nghĩa \"ngựa\".",
        "cf": "妈 (mā – \"mẹ\", cũng mượn âm 马\")",
        "w": "是吗 / 你好吗"
      }
    ],
    "colloFull": [
      {
        "zh": "是吗",
        "py": "shì ma",
        "vn": "phải không"
      },
      {
        "zh": "好吗",
        "py": "hǎo ma",
        "vn": "có khoẻ không"
      },
      {
        "zh": "是学生吗",
        "py": "shì xuésheng ma",
        "vn": "là học sinh phải không"
      }
    ],
    "patterns": [
      {
        "s": "câu kể + 吗？",
        "m": "Biến câu kể thành câu hỏi: 你是学生吗？"
      },
      {
        "s": "吗 luôn đứng CUỐI câu, không đứng giữa"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn là học sinh phải không?",
        "answer": "你是学生吗？",
        "answerPy": "Nǐ shì xuésheng ma?",
        "note": "吗 luôn đứng ở cuối câu.",
        "pair": "……吗？"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn khoẻ không?",
        "answer": "你好吗？",
        "answerPy": "Nǐ hǎo ma?",
        "note": "你好吗 là câu hỏi thăm, khác với lời chào 你好.",
        "pair": "……吗？"
      }
    ]
  },
  {
    "n": 8,
    "zh": "学生",
    "py": "xuésheng",
    "pos": "Danh từ",
    "vn": "học sinh",
    "hv": "học sinh",
    "em": "🎒",
    "lesson": 2,
    "ex_zh": "我不是老师，我是学生。",
    "ex_py": "Wǒ bú shì lǎoshī, wǒ shì xuésheng.",
    "ex_vn": "Tôi không phải giáo viên, tôi là học sinh.",
    "exList": [
      {
        "zh": "我不是老师，我是学生。",
        "py": "Wǒ bú shì lǎoshī, wǒ shì xuésheng.",
        "vn": "Tôi không phải giáo viên, tôi là học sinh."
      },
      {
        "zh": "你是学生吗？",
        "py": "Nǐ shì xuésheng ma?",
        "vn": "Bạn là học sinh à?"
      }
    ],
    "hanzi": [
      {
        "c": "学",
        "p": "xué",
        "type": "上下结构 · Trên-dưới",
        "st": 8,
        "ord": "⺍(biến thể) trên → 冖 → 子 dưới",
        "rad": "子 (tử – con, phần dưới)",
        "mean": "học",
        "tip": "Hình hai bàn tay che chở đứa trẻ 子(con) đang HỌC dưới mái nhà.",
        "cf": "觉 (jué – \"cảm thấy\")",
        "w": "学生 / 学校 / 学习"
      },
      {
        "c": "生",
        "p": "shēng",
        "type": "独体字 · Chữ đơn",
        "st": 5,
        "ord": "丿→𠂉→⼀→土(biến thể)",
        "rad": "生 (sinh – tự thành bộ)",
        "mean": "sinh ra, sống",
        "tip": "Hình cây cỏ mọc lên khỏi mặt đất → SINH RA, SỐNG; 学生 nghĩa là người đang \"sinh trưởng\" tri thức.",
        "cf": "姓 (xìng – \"họ\")",
        "w": "学生 / 医生 / 先生"
      }
    ],
    "colloFull": [
      {
        "zh": "中国学生",
        "py": "Zhōngguó xuésheng",
        "vn": "học sinh Trung Quốc"
      },
      {
        "zh": "美国学生",
        "py": "Měiguó xuésheng",
        "vn": "học sinh Mỹ"
      },
      {
        "zh": "是学生",
        "py": "shì xuésheng",
        "vn": "là học sinh"
      },
      {
        "zh": "学生们",
        "py": "xuésheng men",
        "vn": "các học sinh"
      }
    ],
    "patterns": [
      {
        "s": "是 + 学生",
        "m": "Là học sinh"
      },
      {
        "s": "学 + 生",
        "m": "Người (生) đi học (学)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi là học sinh Trung Quốc.",
        "answer": "我是中国学生。",
        "answerPy": "Wǒ shì Zhōngguó xuésheng.",
        "note": "中国 ghép thẳng trước 学生, không cần 的.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Các bạn là học sinh phải không?",
        "answer": "你们是学生吗？",
        "answerPy": "Nǐmen shì xuésheng ma?",
        "note": "Chủ ngữ số nhiều vẫn dùng 是 như thường.",
        "pair": "……吗？"
      }
    ]
  },
  {
    "n": 9,
    "zh": "人",
    "py": "rén",
    "pos": "Danh từ",
    "vn": "người",
    "hv": "nhân",
    "em": "🧍",
    "lesson": 2,
    "ex_zh": "我不是中国人，我是美国人。",
    "ex_py": "Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén.",
    "ex_vn": "Tôi không phải người Trung Quốc, tôi là người Mỹ.",
    "exList": [
      {
        "zh": "我不是中国人，我是美国人。",
        "py": "Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén.",
        "vn": "Tôi không phải người Trung Quốc, tôi là người Mỹ."
      },
      {
        "zh": "你是美国人吗？",
        "py": "Nǐ shì Měiguó rén ma?",
        "vn": "Bạn là người Mỹ à?"
      }
    ],
    "hanzi": [
      {
        "c": "人",
        "p": "rén",
        "type": "独体字 · Chữ đơn",
        "st": 2,
        "ord": "丿→㇏",
        "rad": "人 (nhân – tự thành bộ)",
        "mean": "người",
        "tip": "Hình dáng một người đang đứng nghiêng, hai chân chống đỡ → NGƯỜI.",
        "cf": "入 (rù – \"vào\")",
        "w": "中国人 / 美国人 / 学生"
      }
    ],
    "colloFull": [
      {
        "zh": "中国人",
        "py": "Zhōngguó rén",
        "vn": "người Trung Quốc"
      },
      {
        "zh": "美国人",
        "py": "Měiguó rén",
        "vn": "người Mỹ"
      },
      {
        "zh": "是中国人",
        "py": "shì Zhōngguó rén",
        "vn": "là người Trung Quốc"
      }
    ],
    "patterns": [
      {
        "s": "tên nước + 人",
        "m": "Người nước nào: 中国人 · 美国人"
      },
      {
        "s": "人 là chữ tượng hình — hai nét là hai chân người đang bước"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi là người Trung Quốc.",
        "answer": "我是中国人。",
        "answerPy": "Wǒ shì Zhōngguó rén.",
        "note": "Tên nước + 人 là cách nói quốc tịch.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn là người Mỹ phải không?",
        "answer": "你是美国人吗？",
        "answerPy": "Nǐ shì Měiguó rén ma?",
        "note": "Muốn hỏi quốc tịch của ai thì thêm 吗 vào cuối.",
        "pair": "……吗？"
      }
    ]
  },
  {
    "n": 10,
    "zh": "中国",
    "py": "Zhōngguó",
    "pos": "Danh từ riêng",
    "vn": "Trung Quốc",
    "hv": "Trung Quốc",
    "em": "🇨🇳",
    "lesson": 2,
    "ex_zh": "你是中国人吗？",
    "ex_py": "Nǐ shì Zhōngguó rén ma?",
    "ex_vn": "Bạn là người Trung Quốc phải không?",
    "exList": [
      {
        "zh": "你是中国人吗？",
        "py": "Nǐ shì Zhōngguó rén ma?",
        "vn": "Bạn là người Trung Quốc phải không?"
      },
      {
        "zh": "我是中国人，我叫李月。",
        "py": "Wǒ shì Zhōngguó rén, wǒ jiào Lǐ Yuè.",
        "vn": "Tôi là người Trung Quốc, tôi tên là Lý Nguyệt."
      }
    ],
    "hanzi": [
      {
        "c": "中",
        "p": "zhōng",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "丨(cổn) xuyên qua giữa 口(khẩu)",
        "rad": "丨 (cổn – nét sổ)",
        "mean": "giữa, trung tâm",
        "tip": "Một nét thẳng xuyên qua giữa ô vuông → chỉ vị trí TRUNG TÂM, Ở GIỮA.",
        "cf": "冲 (chōng – \"xông tới\")",
        "w": "中国 / 中午"
      },
      {
        "c": "国",
        "p": "guó",
        "type": "全包围结构 · Bao vây hoàn toàn",
        "st": 8,
        "ord": "囗(vi) bao ngoài → 玉(biến thể) bên trong",
        "rad": "囗 (vi – vây quanh)",
        "mean": "nước, quốc gia",
        "tip": "囗(tường thành bao quanh) + 玉(ngọc quý bên trong) → lãnh thổ có biên giới bảo vệ báu vật = ĐẤT NƯỚC.",
        "cf": "固 (gù – \"vững chắc\")",
        "w": "中国 / 美国 / 哪国"
      }
    ],
    "colloFull": [
      {
        "zh": "中国人",
        "py": "Zhōngguó rén",
        "vn": "người Trung Quốc"
      },
      {
        "zh": "中国学生",
        "py": "Zhōngguó xuésheng",
        "vn": "học sinh Trung Quốc"
      },
      {
        "zh": "中国老师",
        "py": "Zhōngguó lǎoshī",
        "vn": "giáo viên Trung Quốc"
      }
    ],
    "patterns": [
      {
        "s": "中国 + 人 / 学生 / 老师",
        "m": "Ghép thẳng với danh từ chỉ người"
      },
      {
        "s": "中 + 国",
        "m": "Nước (国) ở giữa (中) — cách người Trung Quốc tự gọi"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Các bạn là người Trung Quốc.",
        "answer": "你们是中国人。",
        "answerPy": "Nǐmen shì Zhōngguó rén.",
        "note": "中国人 — người Trung Quốc.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Thầy không phải giáo viên người Trung Quốc.",
        "answer": "老师不是中国老师。",
        "answerPy": "Lǎoshī bú shì Zhōngguó lǎoshī.",
        "note": "中国老师 — giáo viên người Trung Quốc.",
        "pair": "不是……"
      }
    ]
  },
  {
    "n": 11,
    "zh": "美国",
    "py": "Měiguó",
    "pos": "Danh từ riêng",
    "vn": "nước Mỹ",
    "hv": "Mỹ Quốc",
    "em": "🇺🇸",
    "lesson": 2,
    "ex_zh": "我不是中国人，我是美国人。",
    "ex_py": "Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén.",
    "ex_vn": "Tôi không phải người Trung Quốc, tôi là người Mỹ.",
    "exList": [
      {
        "zh": "我不是中国人，我是美国人。",
        "py": "Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén.",
        "vn": "Tôi không phải người Trung Quốc, tôi là người Mỹ."
      },
      {
        "zh": "老师是美国人吗？",
        "py": "Lǎoshī shì Měiguó rén ma?",
        "vn": "Thầy giáo là người Mỹ à?"
      }
    ],
    "hanzi": [
      {
        "c": "美",
        "p": "měi",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "⺷(biến thể 羊) trên → 大(đại) dưới",
        "rad": "羊 (dương – con dê, biến thể)",
        "mean": "đẹp, hay",
        "tip": "羊(con dê, biểu tượng no đủ) to 大(lớn) → coi là ĐẸP, TỐT LÀNH; dùng làm âm phiên dịch tên nước Mỹ (美国).",
        "cf": "羔 (gāo – \"cừu con\")",
        "w": "美国 / 很美"
      }
    ],
    "colloFull": [
      {
        "zh": "美国人",
        "py": "Měiguó rén",
        "vn": "người Mỹ"
      },
      {
        "zh": "美国学生",
        "py": "Měiguó xuésheng",
        "vn": "học sinh Mỹ"
      },
      {
        "zh": "美国老师",
        "py": "Měiguó lǎoshī",
        "vn": "giáo viên Mỹ"
      }
    ],
    "patterns": [
      {
        "s": "美国 + 人 / 学生 / 老师",
        "m": "Ghép thẳng với danh từ chỉ người"
      },
      {
        "s": "美 + 国",
        "m": "Nước (国) đẹp (美) — phiên âm từ America"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi là người Mỹ.",
        "answer": "我是美国人。",
        "answerPy": "Wǒ shì Měiguó rén.",
        "note": "美国人 — người Mỹ.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Thưa thầy, thầy là giáo viên người Mỹ phải không ạ?",
        "answer": "老师，您是美国老师吗？",
        "answerPy": "Lǎoshī, nín shì Měiguó lǎoshī ma?",
        "note": "Gọi người ta trước, rồi mới đặt câu hỏi.",
        "pair": "……吗？"
      }
    ]
  }
];

const wuData = [
  {img:'📛',label:'叫',py:'jiào',letter:'A'},
  {img:'👤',label:'我',py:'wǒ',letter:'B'},
  {img:'👩‍🏫',label:'老师',py:'lǎoshī',letter:'C'},
  {img:'🎒',label:'学生',py:'xuésheng',letter:'D'},
  {img:'🇨🇳',label:'中国',py:'Zhōngguó',letter:'E'},
  {img:'🇺🇸',label:'美国',py:'Měiguó',letter:'F'},
];

var dialogData = [
  {scene:'Ở trường · Hỏi tên',
   lines:[
     {sp:0,zh:'你叫什么名字？',py:'Nǐ jiào shénme míngzi?',vn:'Bạn tên là gì?'},
     {sp:1,zh:'我叫李月。',py:'Wǒ jiào Lǐ Yuè.',vn:'Tôi tên là Lý Nguyệt.'},
   ]},
  {scene:'Trong lớp học · Hỏi nghề nghiệp',
   lines:[
     {sp:0,zh:'你是老师吗？',py:'Nǐ shì lǎoshī ma?',vn:'Bạn là giáo viên phải không?'},
     {sp:1,zh:'我不是老师，我是学生。',py:'Wǒ bú shì lǎoshī, wǒ shì xuésheng.',vn:'Không phải, tôi là học sinh.'},
   ]},
  {scene:'Ở trường · Hỏi quốc tịch',
   lines:[
     {sp:0,zh:'你是中国人吗？',py:'Nǐ shì Zhōngguó rén ma?',vn:'Bạn là người Trung Quốc phải không?'},
     {sp:1,zh:'我不是中国人，我是美国人。',py:'Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén.',vn:'Không phải, mình là người Mỹ.'},
   ]},
];

// Điền từ — mỗi câu một tình huống: hỏi tên (什么), câu 是 / 不是, câu hỏi 吗; ôn 您/你们/对不起 bài 1–2
var fillData = [
  {pre:'Ở sân chơi, một em bé nhìn bạn tò mò. Bạn cúi xuống hỏi tên bé: “你好！你叫',blank:'什么',post:'？”',hint:'(gì)',ans:'什么',exp:'Hỏi tên: 你叫什么？ — 什么 đứng đúng chỗ thông tin cần hỏi, cuối câu không thêm 吗.'},
  {pre:'Bạn thấy một cô giáo trông giống cô Lý nhưng chưa chắc. Bạn hỏi: “对不起，您是李老师',blank:'吗',post:'？”',hint:'(trợ từ hỏi Có / Không)',ans:'吗',exp:'Câu hỏi Có / Không: thêm 吗 vào cuối câu trần thuật.'},
  {pre:'Bạn mới tưởng thầy Lý là giáo viên người Mỹ. Bạn giải thích: “李老师',blank:'不',post:'是美国老师。”',hint:'(không)',ans:'不',exp:'Phủ định câu có 是: đặt 不 trước 是 thành 不是.'},
  {pre:'Bác bảo vệ hỏi hai bạn đứng ở cổng trường: “你们是',blank:'学生',post:'吗？”',hint:'(học sinh)',ans:'学生',exp:'学生 = học sinh; 你们 = các bạn (từ hai người trở lên).'},
  {pre:'Thầy giáo mới bước vào lớp, chào cả lớp: “你们好！我',blank:'是',post:'李老师。”',hint:'(là)',ans:'是',exp:'Giới thiệu mình là ai: 我是 + danh từ.'},
];

// Sắp xếp — câu mới, không chép bài khoá
var sortData = [
  {words:['李','老师','是','中国','人','。'],ans:'李老师是中国人。',audio:'李老师是中国人。'},
  {words:['李月','不','是','美国','人','。'],ans:'李月不是美国人。',audio:'李月不是美国人。'},
  {words:['你','叫','李月','吗','？'],ans:'你叫李月吗？',audio:'你叫李月吗？'},
];

// Nối — câu hỏi ↔ câu trả lời
var matchData = [
  {left:'你是学生吗？',right:'不是，我是老师。'},
  {left:'李月是美国人吗？',right:'不是，是中国人。'},
  {left:'你叫什么名字？',right:'我叫李月。'},
  {left:'谢谢老师！',right:'不客气！'},
  {left:'对不起，我不是李月。',right:'没关系！'},
];

// Trắc nghiệm — chọn câu đúng tình huống, chọn câu đáp, tìm câu sai
var mcData = [
  {q:'Bạn muốn hỏi bạn cùng lớp: “Thầy Lý tên là gì?”',opts:['李老师叫什么？','李老师叫什么吗？','李老师什么叫？','什么李老师叫？'],ans:0,exp:'什么 đứng ở đúng chỗ thông tin cần hỏi (sau 叫); câu đã có 什么 thì không thêm 吗.'},
  {q:'A: “李老师是美国老师吗？” — B biết thầy là giáo viên người Trung Quốc, đáp:',opts:['不是，中国老师。','不是，老师中国。','是，中国老师。','不是，中国人老师。'],ans:0,exp:'Từ chỉ nước đứng TRƯỚC: 中国老师 (ngược với tiếng Việt “giáo viên Trung Quốc”), không chen 人; đoán sai thì đáp 不是.'},
  {q:'Một người hỏi bạn có phải giáo viên không. Bạn không phải. Bạn đáp ngắn:',opts:['不是。','不。','是，我不是。','我不是吗？'],ans:0,exp:'Câu hỏi có 是 thì trả lời phủ định bằng 不是, không nói 不 trơn như “không” của tiếng Việt.'},
  {q:'Câu nào SAI?',opts:['你叫什么名字吗？','老师好！','对不起，老师！','不客气！'],ans:0,exp:'Câu đã có 什么 thì không thêm 吗 nữa: 你叫什么名字？'},
  {q:'Ba vị khách nước ngoài đến thăm lớp. Bạn muốn hỏi họ có phải giáo viên người Trung Quốc không:',opts:['你们是中国老师吗？','你们是老师中国吗？','你们中国老师是吗？','你们是中国老师什么？'],ans:0,exp:'中国老师 (nước đứng trước); 是 đứng sau chủ ngữ; 吗 ở cuối câu.'},
  {q:'Bạn muốn nói: “Tôi không phải người Trung Quốc.”',opts:['我不是中国人。','我是不中国人。','我不中国人。','我不是人中国。'],ans:0,exp:'不 đứng trước 是, không bỏ 是; 中国人 viết tên nước trước 人.'},
  {q:'Bạn mới hỏi: “Bạn là người Mỹ à?” Bạn đúng là người Mỹ. Bạn đáp:',opts:['是，我是。','是，我美国人。','是，我是人美国。','是，我是美国人吗？'],ans:0,exp:'Trả lời khẳng định: 是，我是 (hoặc nói đủ 我是美国人); câu trả lời không thêm 吗, không bỏ 是.'},
];

var speakingData = {
  t1:{
    intro:'Nhấn nút loa nghe từng câu mẫu, đọc to theo cho tới khi trôi chảy. Chú ý 不是 đọc “bú shì” (不 đứng trước thanh 4 đổi thành thanh 2); 吗 đọc nhẹ, ngắn.',
    models:[
      {zh:'你叫什么名字？',py:'Nǐ jiào shénme míngzi?',vn:'Bạn tên là gì?'},
      {zh:'对不起，我不是李老师。',py:'Duìbuqǐ, wǒ bú shì Lǐ lǎoshī.',vn:'Xin lỗi, tôi không phải thầy Lý.'},
      {zh:'老师您好！',py:'Lǎoshī nín hǎo!',vn:'Em chào thầy ạ!'},
      {zh:'老师，再见！',py:'Lǎoshī, zàijiàn!',vn:'Em chào cô, em về ạ!'},
    ],
  },
  t2:{
    intro:'Thay phần gạch chân bằng từ trong ô gợi ý để hỏi Có / Không bằng 吗. Nhấn nút loa để nghe rồi nói to mỗi câu bạn tạo được.',
    drills:[
      {frame:'你是＿＿吗？',frame_py:'Nǐ shì ___ ma?',vn:'Bạn là ＿＿ phải không?',options:['老师','中国人','美国学生'],samples:['你是老师吗？','你是中国人吗？','你是美国学生吗？']},
    ],
  },
  t3:{
    intro:'Không nhìn câu mẫu, hãy tưởng tượng bạn đang ở trong tình huống thực tế và tự nói ra câu phù hợp về chính bạn.',
    tasks:[
      {role:'👋 Tình huống 1 — Ngày đầu ở lớp tiếng Trung',
       guide:'Cô giáo bảo từng bạn đứng lên chào cả lớp và nói tên mình.',
       structure:['你们好！','我叫＿＿。'],
       sample:'你们好！我叫李月。',
       sample_vn:'Chào các bạn! Mình tên là Lý Nguyệt.',
       note:'Người Việt hay nói “我是叫…” vì tiếng Việt nói “tôi là… tên là…”. Đã có 叫 thì bỏ 是: 我叫…'},
      {role:'🙅 Tình huống 2 — Bị nhận nhầm',
       guide:'Ở hội trường, một người hỏi bạn có phải học sinh người Mỹ không. Bạn không phải — hãy trả lời lịch sự.',
       structure:['对不起，','我不是＿＿。'],
       sample:'对不起，我不是美国学生。',
       sample_vn:'Xin lỗi, tôi không phải học sinh người Mỹ.',
       note:'Phủ định câu có 是 luôn là 不是 + danh từ. Đừng bỏ 是 (我不学生) theo kiểu nói “tôi không học sinh”.'},
      {role:'🌏 Tình huống 3 — Gặp khách nước ngoài',
       guide:'Ở quán cà phê, bạn gặp một vị khách lớn tuổi nói tiếng Trung. Hãy chào lễ phép và hỏi ông có phải người Mỹ không.',
       structure:['您好！','您是＿＿吗？'],
       sample:'您好！您是美国人吗？',
       sample_vn:'Cháu chào ông ạ! Ông là người Mỹ phải không ạ?',
       note:'Câu hỏi Có / Không chỉ cần thêm 吗 ở cuối, giữ nguyên trật tự câu. Câu đã có 什么 thì không thêm 吗.'},
    ],
  },
};

// ══════════════════════════════════════════
// LUYỆN DỊCH — dùng từ bài 3 + ôn lại từ bài 1-2
// ══════════════════════════════════════════
var translateData = [
  {vi:'Các bạn là người Trung Quốc, tôi là người Mỹ.', zh:'你们是中国人，我是美国人。', py:'Nǐmen shì Zhōngguó rén, wǒ shì Měiguó rén.'},
  {vi:'Tôi là học sinh, không phải giáo viên.', zh:'我是学生，不是老师。', py:'Wǒ shì xuésheng, bú shì lǎoshī.'},
  {vi:'Thầy Lý ơi, em cảm ơn thầy!', zh:'李老师，谢谢您！', py:'Lǐ lǎoshī, xièxie nín!'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (chiều Trung→Việt) — noi dung KHAC voi chieu Viet->Trung o tren
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Em chào thầy ạ! Em là học sinh Trung Quốc.', zh:'老师好！我是中国学生。', py:'Lǎoshī hǎo! Wǒ shì Zhōngguó xuésheng.'},
  {vi:'Em cảm ơn cô! Em chào cô ạ!', zh:'谢谢老师！老师再见！', py:'Xièxie lǎoshī! Lǎoshī zàijiàn!'},
];

// ══════════════════════════════════════════
// LUYỆN NGHE — nghe câu → chọn đáp án (đọc bằng giọng máy), chỉ dùng từ đã học
// ══════════════════════════════════════════
var listenData = [
  {audio:'你们好！我是老师。',
   questions:[
     {q:'Người nói là ai?',opts:['Một học sinh','Giáo viên của lớp','Một người Mỹ'],ans:1,exp:'我是老师 = tôi là giáo viên; 你们好 là chào cả lớp.'},
   ]},
  {audio:'李月是中国学生吗？——不是，美国学生。',
   questions:[
     {q:'Lý Nguyệt là ai?',opts:['Học sinh người Trung Quốc','Giáo viên người Mỹ','Học sinh người Mỹ'],ans:2,exp:'不是 = không phải (học sinh Trung Quốc); 美国学生 = học sinh người Mỹ.'},
   ]},
  {audio:'你好！什么名字？——李月。',
   questions:[
     {q:'Người thứ nhất muốn biết điều gì?',opts:['Tên','Quốc tịch','Nghề nghiệp'],ans:0,exp:'什么名字？ = tên là gì? (cách hỏi ngắn).'},
     {q:'Người thứ hai tên là gì?',opts:['Thầy Lý','Lý Nguyệt','Không nói tên'],ans:1,exp:'Người thứ hai đáp 李月 = Lý Nguyệt.'},
   ]},
  {audio:'你是李月？——不是，我不是。',
   questions:[
     {q:'Người thứ hai có phải Lý Nguyệt không?',opts:['Đúng là Lý Nguyệt','Không phải','Không trả lời'],ans:1,exp:'不是，我不是 = không phải, tôi không phải.'},
   ]},
];

// Sach bai tap bai 3 (Doc + Chu Han, khong pinyin)
var wbData = { sections: [
  { title: 'Sách bài tập · Đọc & Chữ Hán', blocks: [
    { type: 'mocktest',
      note: 'Phần Nghe và Ngữ âm của sách cần file nghe nên chưa có ở đây. Bài viết chữ theo thứ tự nét (Chữ Hán – Phần 2) không chấm được trên máy, hãy luyện viết vào vở.',
      listening: [],
      reading: [
        { n: 13, part: 'Phần 1 · Nhìn tranh: từ dưới tranh đúng hay sai?', img: '/images/hsk1-bai-3-wb/q13.jpg', prompt: '中国人', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'B', vn: '中国人: người Trung Quốc. Tranh là hai người phụ nữ phương Tây đang uống trà trò chuyện → Sai.' },
        { n: 14, img: '/images/hsk1-bai-3-wb/q14.jpg', prompt: '老师', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'B', vn: '老师: giáo viên. Tranh là các em học sinh ngồi trong lớp (学生) → Sai.' },
        { n: 15, img: '/images/hsk1-bai-3-wb/q15.jpg', prompt: '你好', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'A', vn: '你好: xin chào. Tranh hai người bắt tay chào nhau → Đúng.' },
        { n: 16, img: '/images/hsk1-bai-3-wb/q16.jpg', prompt: '再见', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'A', vn: '再见: tạm biệt. Tranh cậu bé đeo ba lô quay lại vẫy tay chào ra về → Đúng.' },
        { n: 17, img: '/images/hsk1-bai-3-wb/q17.jpg', prompt: '学生', options: [{ key: 'A', text: '✓ Đúng' }, { key: 'B', text: '✗ Sai' }], answer: 'B', vn: '学生: học sinh. Tranh cô giáo đang viết lên bảng, dạy học (老师) → Sai.' },
        { n: 18, part: 'Phần 2 · Đọc câu hỏi, chọn câu trả lời đúng', bank: [
          { key: 'A', text: '不是，我是中国人。' },
          { key: 'B', text: '我不是学生，我是老师。' },
          { key: 'C', text: '你好，我叫大卫。' },
          { key: 'D', text: '是，我是老师。' },
          { key: 'E', text: '我叫李心。' },
          { key: 'F', text: '好的，谢谢！' }
        ], letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你叫什么名字？', answer: 'E', vn: 'Bạn tên là gì? — E: Tôi tên là Lý Tâm. (Hỏi tên bằng 叫什么名字 → trả lời 我叫…)' },
        { n: 19, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '您是老师吗？', answer: 'D', vn: 'Ông/bà là giáo viên phải không? — D: Vâng, tôi là giáo viên. (Câu hỏi 是…吗 → trả lời 是 hoặc 不是)' },
        { n: 20, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你好，我叫李月。', answer: 'C', vn: 'Xin chào, tôi tên là Lý Nguyệt. — C: Xin chào, tôi tên là David. (Chào lại 你好 và giới thiệu tên mình)' },
        { n: 21, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你是美国人吗？', answer: 'A', vn: 'Bạn là người Mỹ phải không? — A: Không phải, tôi là người Trung Quốc.' },
        { n: 22, letters: ['A', 'B', 'C', 'D', 'E', 'F'], prompt: '你是学生吗？', answer: 'B', vn: 'Bạn là học sinh phải không? — B: Tôi không phải học sinh, tôi là giáo viên.' },
        { n: 23, part: 'Phần 3 · Chọn từ điền vào chỗ trống', bank: [
          { key: 'A', text: '什么' },
          { key: 'B', text: '是' },
          { key: 'C', text: '不' },
          { key: 'D', text: '名字' },
          { key: 'E', text: '吗' }
        ], letters: ['A', 'B', 'C', 'D', 'E'], prompt: '我（　）是中国人，我是美国人。', answer: 'C', vn: 'Tôi không phải người Trung Quốc, tôi là người Mỹ. — Phủ định 是 bằng 不: 不是.' },
        { n: 24, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '您是老师（　）？', answer: 'E', vn: 'Ông/bà là giáo viên phải không? — Câu hỏi có/không → thêm 吗 cuối câu.' },
        { n: 25, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '他叫（　）？', answer: 'A', vn: 'Anh ấy tên là gì? — 叫什么: tên là gì (giống 你叫什么名字？).' },
        { n: 26, letters: ['A', 'B', 'C', 'D', 'E'], prompt: '李月（　）中国人，她是老师。', answer: 'B', vn: 'Lý Nguyệt là người Trung Quốc, cô ấy là giáo viên. — A 是 B: A là B.' },
        { n: 27, bank: [
          { key: 'F', text: '老师' },
          { key: 'G', text: '学生' },
          { key: 'H', text: '中国' },
          { key: 'I', text: '美国' }
        ], letters: ['F', 'G', 'H', 'I'], prompt: '大卫不是老师，他是（　）。', answer: 'G', vn: 'David không phải giáo viên, anh ấy là học sinh. — Không phải 老师 thì là 学生.' },
        { n: 28, letters: ['F', 'G', 'H', 'I'], prompt: '（　），谢谢您！', answer: 'F', vn: 'Thưa thầy/cô, cảm ơn thầy/cô! — Gọi 老师 ở đầu câu; dùng 您 để tỏ sự kính trọng.' },
        { n: 29, letters: ['F', 'G', 'H', 'I'], prompt: '我不是中国人，我是（　）人。', answer: 'I', vn: 'Tôi không phải người Trung Quốc, tôi là người Mỹ. — Đã nói “không phải 中国人” nên chọn 美国 (美国人: người Mỹ).' },
        { n: 30, letters: ['F', 'G', 'H', 'I'], prompt: '你们好，你们是（　）学生吗？', answer: 'H', vn: 'Chào các bạn, các bạn là học sinh Trung Quốc phải không? — 中国学生: học sinh Trung Quốc (美国 đã dùng ở câu 29).' }
      ],
      writing: [
        { n: '1a', part: 'Chữ Hán · Phần 1 · Chữ nào có nét cho sẵn?', prompt: 'Chữ nào dưới đây có nét ngang gập móc 横折钩 (㇆)?', options: [{ key: 'A', text: '人' }, { key: 'B', text: '门' }, { key: 'C', text: '心' }, { key: 'D', text: '中' }], answer: 'B', vn: '门: nét thứ ba là nét ngang gập móc (㇆) bên phải. 人, 心 không có nét này; 中 chỉ có nét ngang gập 横折, không có móc.' },
        { n: '1b', prompt: 'Chữ nào dưới đây có nét ngang gập móc 横折钩 (㇆)?', options: [{ key: 'A', text: '月' }, { key: 'B', text: '人' }, { key: 'C', text: '中' }, { key: 'D', text: '心' }], answer: 'A', vn: '月: nét thứ hai là nét ngang gập móc (㇆). 人, 中, 心 không có nét này.' },
        { n: '2a', prompt: 'Chữ nào dưới đây có nét móc nằm 卧钩 (㇃)?', options: [{ key: 'A', text: '门' }, { key: 'B', text: '人' }, { key: 'C', text: '心' }, { key: 'D', text: '月' }], answer: 'C', vn: '心: nét thứ hai là nét móc nằm (㇃), cong như cái chảo rồi móc lên. 门, 人, 月 không có nét này.' },
        { n: '2b', prompt: 'Chữ nào dưới đây có nét móc nằm 卧钩 (㇃)?', options: [{ key: 'A', text: '你' }, { key: 'B', text: '们' }, { key: 'C', text: '中' }, { key: 'D', text: '您' }], answer: 'D', vn: '您 = 你 + 心; bộ 心 ở dưới có nét móc nằm (㇃). 你, 们, 中 không có nét này.' }
      ]
    }
  ]}
] };

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk1/bai-3.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ hợp với ảnh đó.","goiY":"chọn từ đúng cho mỗi ảnh","nhanTen":"Từ","khen":"🎉 Đúng hết! Thầy cô, tên, Trung Quốc, nước Mỹ — em nhớ hết rồi!","mon":[{"src":"/images/truc-quan/hsk1v3/bai-1/bang-den.webp","w":720,"h":540,"chu":"","ten":"老师","py":"lǎoshī","vn":"thầy cô giáo","giai":"Tấm bảng đen viết đầy bài giảng — người đứng viết bảng là 老师 lǎoshī: thầy giáo, cô giáo."},{"src":"/images/truc-quan/hsk1/bai-3/mingzi.webp","w":720,"h":540,"chu":"","ten":"名字","py":"míngzi","vn":"tên","giai":"Thẻ đeo ghi tên “Glenda” — chữ to trên thẻ là 名字 míngzi: tên. Hỏi tên: 你叫什么名字？"},{"src":"/images/truc-quan/hsk1/bai-3/zhongguo.webp","w":600,"h":450,"chu":"","ten":"中国","py":"Zhōngguó","vn":"Trung Quốc","giai":"Vạn Lý Trường Thành ở Bắc Kinh — biểu tượng của 中国 Zhōngguó: Trung Quốc."},{"src":"/images/truc-quan/hsk1/bai-3/meiguo.webp","w":720,"h":540,"chu":"","ten":"美国","py":"Měiguó","vn":"nước Mỹ","giai":"Tượng Nữ thần Tự do ở New York — biểu tượng của 美国 Měiguó: nước Mỹ."}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-1/bang-den.webp","w":720,"h":540,"chu":"老师"},{"src":"/images/truc-quan/hsk1v3/bai-1/lop-trong.webp","w":720,"h":540,"chu":"学生"}],"tu":[{"i":5,"zh":"老师","py":"lǎoshī","pos":"Danh từ","vn":"thầy cô giáo","hv":"lão sư","cum":[{"zh":"中国老师","py":"Zhōngguó lǎoshī","vn":"giáo viên Trung Quốc"},{"zh":"美国老师","py":"Měiguó lǎoshī","vn":"giáo viên Mỹ"}],"vd":[{"zh":"你是老师吗？","py":"Nǐ shì lǎoshī ma?","vn":"Bạn là giáo viên phải không?"}]},{"i":7,"zh":"学生","py":"xuésheng","pos":"Danh từ","vn":"học sinh","hv":"học sinh","cum":[{"zh":"中国学生","py":"Zhōngguó xuésheng","vn":"học sinh Trung Quốc"},{"zh":"学生们","py":"xuésheng men","vn":"các học sinh"}],"vd":[{"zh":"我不是老师，我是学生。","py":"Wǒ bú shì lǎoshī, wǒ shì xuésheng.","vn":"Tôi không phải giáo viên, tôi là học sinh."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-3/mingzi.webp","w":720,"h":540,"chu":"名字"}],"tu":[{"i":0,"zh":"叫","py":"jiào","pos":"Động từ","vn":"tên là, gọi là","hv":"khiếu","cum":[{"zh":"叫什么名字","py":"jiào shénme míngzi","vn":"tên là gì"}],"vd":[{"zh":"我叫李月，我是学生。","py":"Wǒ jiào lǐ yuè, wǒ shì xuésheng.","vn":"Mình tên là Lý Nguyệt, mình là học sinh."}]},{"i":2,"zh":"名字","py":"míngzi","pos":"Danh từ","vn":"tên","hv":"danh tự","cum":[],"vd":[{"zh":"老师叫什么名字？","py":"Lǎoshī jiào shénme míngzi?","vn":"Thầy giáo tên là gì?"}]}]},{"anh":[],"tu":[{"i":3,"zh":"我","py":"wǒ","pos":"Đại từ","vn":"tôi, ta, mình","hv":"ngã","cum":[],"vd":[{"zh":"我是学生。","py":"Wǒ shì xuésheng.","vn":"Tôi là học sinh."}]},{"i":4,"zh":"是","py":"shì","pos":"Động từ","vn":"là","hv":"thị","cum":[{"zh":"是中国人","py":"shì Zhōngguó rén","vn":"là người Trung Quốc"},{"zh":"不是","py":"bú shì","vn":"không phải"}],"vd":[{"zh":"李月是中国人。","py":"Lǐ yuè shì Zhōngguórén.","vn":"Lý Nguyệt là người Trung Quốc."}]}]},{"anh":[],"tu":[{"i":1,"zh":"什么","py":"shénme","pos":"Đại từ","vn":"cái gì, gì","hv":"thập ma","cum":[{"zh":"是什么","py":"shì shénme","vn":"là cái gì"}],"vd":[{"zh":"什么？你叫李月？","py":"Shénme? Nǐ jiào Lǐ Yuè?","vn":"Gì cơ? Bạn tên là Lý Nguyệt à?"}]},{"i":6,"zh":"吗","py":"ma","pos":"Trợ từ","vn":"đặt cuối câu tạo câu hỏi Có/Không","hv":"ma","cum":[{"zh":"是吗","py":"shì ma","vn":"phải không"}],"vd":[{"zh":"你是中国人吗？","py":"Nǐ shì Zhōngguó rén ma?","vn":"Bạn là người Trung Quốc phải không?"}]}]},{"anh":[],"tu":[{"i":8,"zh":"人","py":"rén","pos":"Danh từ","vn":"người","hv":"nhân","cum":[{"zh":"中国人","py":"Zhōngguó rén","vn":"người Trung Quốc"},{"zh":"美国人","py":"Měiguó rén","vn":"người Mỹ"}],"vd":[{"zh":"我不是中国人，我是美国人。","py":"Wǒ bú shì Zhōngguó rén, wǒ shì Měiguó rén.","vn":"Tôi không phải người Trung Quốc, tôi là người Mỹ."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1/bai-3/zhongguo.webp","w":600,"h":450,"chu":"中国 — Vạn Lý Trường Thành"},{"src":"/images/truc-quan/hsk1/bai-3/meiguo.webp","w":720,"h":540,"chu":"美国 — tượng Nữ thần Tự do"}],"tu":[{"i":9,"zh":"中国","py":"Zhōngguó","pos":"Danh từ riêng","vn":"Trung Quốc","hv":"Trung Quốc","cum":[],"vd":[{"zh":"我是中国人，我叫李月。","py":"Wǒ shì Zhōngguó rén, wǒ jiào Lǐ Yuè.","vn":"Tôi là người Trung Quốc, tôi tên là Lý Nguyệt."}]},{"i":10,"zh":"美国","py":"Měiguó","pos":"Danh từ riêng","vn":"nước Mỹ","hv":"Mỹ Quốc","cum":[],"vd":[{"zh":"老师是美国人吗？","py":"Lǎoshī shì Měiguó rén ma?","vn":"Thầy giáo là người Mỹ à?"}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"老师","anh":"/images/nhan-vat/vai-co-giao.svg"},{"ten":"李月","anh":"/images/nhan-vat/liyue.svg"}],[{"ten":"朋友","anh":"/images/nhan-vat/vai-ban-nam.svg"},{"ten":"学生","anh":"/images/nhan-vat/vai-hoc-sinh.svg"}],[{"ten":"学生","anh":"/images/nhan-vat/vai-hoc-sinh.svg"},{"ten":"朋友","anh":"/images/nhan-vat/vai-ban-nam.svg"}]]},"nguonAnh":[{"anh":"/images/truc-quan/hsk1v3/bai-1/bang-den.webp","tacPham":"Mathematics (cryptography) on a blackboard","tacGia":"David Malone","giayPhep":"CC BY 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=74912011"},{"anh":"/images/truc-quan/hsk1/bai-3/mingzi.webp","tacPham":"Name Tag","tacGia":"Daragang Nagueña","giayPhep":"CC BY 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=175527590"},{"anh":"/images/truc-quan/hsk1/bai-3/zhongguo.webp","tacPham":"67058-The-Great-Wall, Mutianyu","tacGia":"xiquinhosilva","giayPhep":"CC BY 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=147289167"},{"anh":"/images/truc-quan/hsk1/bai-3/meiguo.webp","tacPham":"Statue of Liberty, NY","tacGia":"William Warby","giayPhep":"CC BY 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=4800579"},{"anh":"/images/truc-quan/hsk1v3/bai-1/lop-trong.webp","tacPham":"Empty classroom views","tacGia":"Shanmughapriya200410","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=194273588"}]};
// ==== hết trucQuanData ====
