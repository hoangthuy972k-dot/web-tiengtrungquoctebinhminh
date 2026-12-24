// ══════════════════════════════════════════
// DATA — HSK1 (3.0 Mới) Bài 2: 我叫李文
// Nguồn: Giáo trình New HSK 1 (chuẩn 3.0) - Trung Việt, NXB Dân Trí
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "请问",
    "py": "qǐngwèn",
    "pos": "Động từ",
    "vn": "xin hỏi",
    "hv": "thỉnh vấn",
    "em": "🙋",
    "lesson": 1,
    "ex_zh": "请问，你叫什么名字？",
    "ex_py": "Qǐngwèn, nǐ jiào shénme míngzi?",
    "ex_vn": "Xin hỏi, bạn tên là gì?",
    "exList": [
      {
        "zh": "请问，你叫什么名字？",
        "py": "Qǐngwèn, nǐ jiào shénme míngzi?",
        "vn": "Xin hỏi, bạn tên là gì?"
      }
    ],
    "hanzi": [
      {
        "c": "请",
        "p": "qǐng",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "讠(ngôn) trái → 青(thanh) phải",
        "rad": "讠 (ngôn – lời nói)",
        "mean": "xin, mời",
        "tip": "讠(lời nói) + 青(trong sáng) → lời nói TRONG SÁNG, lễ độ khi nhờ vả = XIN, MỜI.",
        "cf": "情 (qíng – \"tình cảm\", bộ 忄\")",
        "w": "请问 / 请坐"
      },
      {
        "c": "问",
        "p": "wèn",
        "type": "半包围结构 · Bán bao vây",
        "st": 6,
        "ord": "门(môn) bao ngoài → 口(khẩu) bên trong",
        "rad": "门 (môn – cửa)",
        "mean": "hỏi",
        "tip": "门(cửa) + 口(miệng) → đứng ở CỬA dùng MIỆNG để cất tiếng HỎI thăm.",
        "cf": "间 (jiān – \"khoảng, gian\", cũng bộ 门\")",
        "w": "请问 / 问题 / 问好"
      }
    ],
    "colloFull": [],
    "patterns": [
      {
        "s": "请问 + câu hỏi",
        "m": "Đặt ở ĐẦU câu hỏi cho lễ phép: 请问，你叫什么名字？"
      },
      {
        "s": "请 + 问",
        "m": "Xin (请) được hỏi (问) — dùng nguyên cụm"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Xin hỏi, bạn tên là gì ạ?",
        "answer": "请问，你叫什么名字？",
        "answerPy": "Qǐngwèn, nǐ jiào shénme míngzi?",
        "note": "请问 đặt ở đầu câu hỏi cho lễ phép.",
        "pair": "请问，……？"
      },
      {
        "promptLang": "vi",
        "prompt": "Xin hỏi, thầy tên là gì ạ?",
        "answer": "请问，老师叫什么名字？",
        "answerPy": "Qǐngwèn, lǎoshī jiào shénme míngzi?",
        "note": "Dùng nguyên cụm 请问, không tách.",
        "pair": "请问，……？"
      }
    ]
  },
  {
    "n": 2,
    "zh": "你",
    "py": "nǐ",
    "pos": "Đại từ",
    "vn": "bạn, anh, chị, em",
    "hv": "nhĩ",
    "em": "👉",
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
        "zh": "你好，安妮！",
        "py": "Nǐ hǎo, Ānnī!",
        "vn": "Chào Annie!"
      }
    ],
    "hanzi": [
      {
        "c": "你",
        "p": "nǐ",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "亻(nhân) trái → 尔(nhĩ, biến thể) phải",
        "rad": "亻 (nhân – người)",
        "mean": "bạn, anh, chị, em",
        "tip": "亻(người) + 尔(cách gọi thân mật thời cổ) → chỉ NGƯỜI đang nói chuyện đối diện mình = BẠN.",
        "cf": "您 (nín – \"ngài\", cách gọi kính trọng, cũng có 亻/尔\")",
        "w": "你好 / 你们 / 你是"
      }
    ],
    "colloFull": [
      {
        "zh": "你好",
        "py": "nǐ hǎo",
        "vn": "chào bạn"
      },
      {
        "zh": "你们",
        "py": "nǐmen",
        "vn": "các bạn"
      },
      {
        "zh": "谢谢你",
        "py": "xièxie nǐ",
        "vn": "cảm ơn bạn"
      },
      {
        "zh": "你叫什么",
        "py": "nǐ jiào shénme",
        "vn": "bạn tên là gì"
      }
    ],
    "patterns": [
      {
        "s": "你 + động từ",
        "m": "Chủ ngữ ngôi thứ hai: 你叫什么名字？"
      },
      {
        "s": "你 (ngang hàng) ≠ 您 (kính trọng)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bạn là học sinh phải không?",
        "answer": "你是学生？",
        "answerPy": "Nǐ shì xuésheng?",
        "note": "Ngữ điệu lên cao cũng thành câu hỏi.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Cảm ơn bạn, chào bạn nhé!",
        "answer": "谢谢你，你好！",
        "answerPy": "Xièxie nǐ, nǐ hǎo!",
        "note": "你 dùng với người ngang hàng.",
        "pair": "谢谢 + người"
      }
    ]
  },
  {
    "n": 3,
    "zh": "叫",
    "py": "jiào",
    "pos": "Động từ",
    "vn": "gọi là, tên là",
    "hv": "khiếu",
    "em": "📛",
    "lesson": 1,
    "ex_zh": "我叫陈天中。",
    "ex_py": "Wǒ jiào Chén Tiānzhōng.",
    "ex_vn": "Tôi tên là Trần Thiên Trung.",
    "exList": [
      {
        "zh": "我叫陈天中。",
        "py": "Wǒ jiào Chén Tiānzhōng.",
        "vn": "Tôi tên là Trần Thiên Trung."
      },
      {
        "zh": "我叫李文。",
        "py": "Wǒ jiào Lǐ Wén.",
        "vn": "Mình tên là Lý Văn."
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
        "mean": "gọi, kêu",
        "tip": "Bộ 口(miệng) → hành động phát ra tiếng để GỌI TÊN ai đó.",
        "cf": "叶 (yè – \"lá cây\", cũng bộ 口\")",
        "w": "叫什么 / 叫做"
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
      },
      {
        "zh": "你叫",
        "py": "nǐ jiào",
        "vn": "bạn tên là"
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
        "note": "Câu đã có 什么 nên không thêm 吗.",
        "pair": "叫什么名字？"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi tên là Vương Phương.",
        "answer": "我叫王方。",
        "answerPy": "Wǒ jiào Wáng Fāng.",
        "note": "我叫 + tên — cách tự giới thiệu ngắn gọn nhất.",
        "pair": "我叫……"
      }
    ]
  },
  {
    "n": 4,
    "zh": "什么",
    "py": "shénme",
    "pos": "Đại từ",
    "vn": "gì, cái gì",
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
        "mean": "gì (dùng trong 什么)",
        "tip": "亻(người) + 十(số mười, nhiều thứ) → hỏi về NGƯỜI/vật trong nhiều khả năng khác nhau = GÌ.",
        "cf": "付 (fù – \"trả tiền\", cũng bộ 亻\")",
        "w": "什么 / 为什么"
      },
      {
        "c": "么",
        "p": "me",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "viết liền 3 nét cong, không tách bộ phận",
        "rad": "丿 (phiệt – nét phẩy, tự thành bộ)",
        "mean": "(trợ từ, không mang nghĩa riêng)",
        "tip": "么 là chữ giản thể của 麼, nét viết đơn giản, ĐỨNG MỘT MÌNH không mang nghĩa riêng mà chỉ làm trợ từ nghi vấn trong 什么, 怎么.",
        "cf": "乡 (xiāng – \"quê hương\", hình dáng nét gần giống)",
        "w": "什么 / 怎么 / 那么"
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
        "m": "什么 đứng trước danh từ: 什么名字"
      },
      {
        "s": "Câu đã có 什么 thì KHÔNG thêm 吗"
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
        "prompt": "Các bạn học tên là gì?",
        "answer": "同学们叫什么名字？",
        "answerPy": "Tóngxuémen jiào shénme míngzi?",
        "note": "同学们 — các bạn cùng lớp.",
        "pair": "叫什么名字？"
      }
    ]
  },
  {
    "n": 5,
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
      }
    ],
    "hanzi": [
      {
        "c": "名",
        "p": "míng",
        "type": "上下结构 · Trên-dưới",
        "st": 6,
        "ord": "夕(tịch) trên → 口(khẩu) dưới",
        "rad": "口 (khẩu – miệng)",
        "mean": "tên",
        "tip": "夕(đêm tối) + 口(miệng) → trời tối không nhìn rõ mặt, phải dùng MIỆNG xưng TÊN để nhận ra nhau.",
        "cf": "各 (gè – \"mỗi\", cũng có 夕\")",
        "w": "名字 / 姓名"
      },
      {
        "c": "字",
        "p": "zì",
        "type": "上下结构 · Trên-dưới",
        "st": 6,
        "ord": "宀(miên) trên → 子(tử) dưới",
        "rad": "宀 (miên – mái nhà)",
        "mean": "chữ, tên",
        "tip": "宀(mái nhà) + 子(con) → đứa CON sinh ra trong nhà được đặt TÊN, nghĩa mở rộng thành CHỮ VIẾT.",
        "cf": "学 (xué – \"học\", phần trên cũng dễ nhầm với 宀\")",
        "w": "名字 / 汉字 / 写字"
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
        "prompt": "Thầy Vương tên là gì ạ?",
        "answer": "王老师叫什么名字？",
        "answerPy": "Wáng lǎoshī jiào shénme míngzi?",
        "note": "Chủ ngữ có thể là người thứ ba.",
        "pair": "叫什么名字？"
      },
      {
        "promptLang": "vi",
        "prompt": "Xin hỏi, các bạn tên là gì?",
        "answer": "请问，你们叫什么名字？",
        "answerPy": "Qǐngwèn, nǐmen jiào shénme míngzi?",
        "note": "Hỏi nhiều người thì dùng 你们.",
        "pair": "请问，……？"
      }
    ]
  },
  {
    "n": 6,
    "zh": "我",
    "py": "wǒ",
    "pos": "Đại từ",
    "vn": "tôi, mình",
    "hv": "ngã",
    "em": "🙋‍♂️",
    "lesson": 1,
    "ex_zh": "我叫陈天中。",
    "ex_py": "Wǒ jiào Chén Tiānzhōng.",
    "ex_vn": "Tôi tên là Trần Thiên Trung.",
    "exList": [
      {
        "zh": "我叫陈天中。",
        "py": "Wǒ jiào Chén Tiānzhōng.",
        "vn": "Tôi tên là Trần Thiên Trung."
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
        "ord": "手(biến thể, nét tay) trái → 戈(qua) phải, viết liền một khối",
        "rad": "戈 (qua – vũ khí, cây giáo)",
        "mean": "tôi, mình",
        "tip": "Chữ 我 vốn là hình người TỰ cầm 戈(vũ khí) bảo vệ bản thân → mở rộng thành đại từ ngôi thứ nhất TÔI, MÌNH.",
        "cf": "找 (zhǎo – \"tìm\", cũng có bộ 戈\")",
        "w": "我们 / 我是 / 我叫"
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
      },
      {
        "zh": "我也是",
        "py": "wǒ yě shì",
        "vn": "tôi cũng vậy"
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
        "prompt": "Tôi cũng rất vui.",
        "answer": "我也很高兴。",
        "answerPy": "Wǒ yě hěn gāoxìng.",
        "note": "也 đứng sau chủ ngữ, trước 很.",
        "pair": "也 + Adj"
      }
    ]
  },
  {
    "n": 7,
    "zh": "不",
    "py": "bù",
    "pos": "Phó từ",
    "vn": "không",
    "hv": "bất",
    "em": "🚫",
    "lesson": 2,
    "ex_zh": "我不是安妮。",
    "ex_py": "Wǒ bú shì Ānnī.",
    "ex_vn": "Tôi không phải là Annie.",
    "exList": [
      {
        "zh": "我不是安妮。",
        "py": "Wǒ bú shì Ānnī.",
        "vn": "Tôi không phải là Annie."
      }
    ],
    "hanzi": [
      {
        "c": "不",
        "p": "bù",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "一(ngang) trên → 丿㇏(hai nét chéo) dưới",
        "rad": "一 (nhất – nét ngang)",
        "mean": "không, chẳng",
        "tip": "Hình ảnh cành cây bị chặt NGỌN, chặn không cho mọc thêm lên trên → biểu thị sự PHỦ ĐỊNH, KHÔNG.",
        "cf": "木 (mù – \"cây gỗ\", hình dáng gần giống nhưng đủ 4 nét cân đối)",
        "w": "不是 / 不好 / 不对"
      }
    ],
    "colloFull": [
      {
        "zh": "不是",
        "py": "bú shì",
        "vn": "không phải"
      },
      {
        "zh": "不好",
        "py": "bù hǎo",
        "vn": "không tốt"
      },
      {
        "zh": "不客气",
        "py": "bú kèqi",
        "vn": "không có gì"
      },
      {
        "zh": "不认识",
        "py": "bú rènshi",
        "vn": "không quen"
      }
    ],
    "patterns": [
      {
        "s": "不 + động từ / tính từ",
        "m": "Phủ định đặt TRƯỚC: 不是 · 不好"
      },
      {
        "s": "不 đọc bú khi đứng trước thanh 4: 不是 (bú shì), 不客气 (bú kèqi)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi không phải giáo viên.",
        "answer": "我不是老师。",
        "answerPy": "Wǒ bú shì lǎoshī.",
        "note": "不 đọc bú vì 是 mang thanh 4.",
        "pair": "不是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi không quen thầy Vương.",
        "answer": "我不认识王老师。",
        "answerPy": "Wǒ bú rènshi Wáng lǎoshī.",
        "note": "不 đặt ngay trước động từ.",
        "pair": "不 + V"
      }
    ]
  },
  {
    "n": 8,
    "zh": "是",
    "py": "shì",
    "pos": "Động từ",
    "vn": "là",
    "hv": "thị",
    "em": "✅",
    "lesson": 2,
    "ex_zh": "我是白家月。",
    "ex_py": "Wǒ shì Bái Jiāyuè.",
    "ex_vn": "Tôi là Bạch Gia Nguyệt.",
    "exList": [
      {
        "zh": "我是白家月。",
        "py": "Wǒ shì Bái Jiāyuè.",
        "vn": "Tôi là Bạch Gia Nguyệt."
      },
      {
        "zh": "我是学生。",
        "py": "Wǒ shì xuésheng.",
        "vn": "Tôi là học sinh."
      }
    ],
    "hanzi": [
      {
        "c": "是",
        "p": "shì",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "日(nhật) trên → 疋(sơ biến thể) dưới",
        "rad": "日 (nhật – mặt trời)",
        "mean": "là, đúng",
        "tip": "日(mặt trời) luôn ĐÚNG giờ mọc → mở rộng thành nghĩa \"ĐÚNG, LÀ\".",
        "cf": "定 (dìng – \"quyết định\")",
        "w": "是学生 / 不是"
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
        "zh": "是同学",
        "py": "shì tóngxué",
        "vn": "là bạn cùng lớp"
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
        "prompt": "Vương Phương là bạn cùng lớp của tôi.",
        "answer": "王方是我同学。",
        "answerPy": "Wáng Fāng shì wǒ tóngxué.",
        "note": "我同学 — bạn cùng lớp của tôi.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Thầy Vương không phải học sinh.",
        "answer": "王老师不是学生。",
        "answerPy": "Wáng lǎoshī bú shì xuésheng.",
        "note": "Phủ định của 是 luôn là 不是.",
        "pair": "不是……"
      }
    ]
  },
  {
    "n": 9,
    "zh": "对不起",
    "py": "duìbuqǐ",
    "pos": "Động từ",
    "vn": "xin lỗi",
    "hv": "đối bất khởi",
    "em": "🙇",
    "lesson": 2,
    "ex_zh": "对不起！",
    "ex_py": "Duìbuqǐ!",
    "ex_vn": "Xin lỗi!",
    "exList": [
      {
        "zh": "对不起！",
        "py": "Duìbuqǐ!",
        "vn": "Xin lỗi!"
      }
    ],
    "hanzi": [
      {
        "c": "对",
        "p": "duì",
        "type": "左右结构 · Trái-phải (giản thể)",
        "st": 5,
        "ord": "又(hựu, biến thể) trái → 寸(thốn) phải",
        "rad": "寸 (thốn – tấc, đo lường)",
        "mean": "đúng, đối",
        "tip": "又(bàn tay) + 寸(tấc, chuẩn mực đo lường) → dùng tay đo cho ĐÚNG chuẩn, mở rộng thành ĐÚNG, ĐỐI DIỆN.",
        "cf": "双 (shuāng – \"đôi, cặp\", cũng có bộ 又\")",
        "w": "对不起 / 不对 / 对话"
      },
      {
        "c": "不",
        "p": "bu",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "一(ngang) trên → 丿㇏(hai nét chéo) dưới",
        "rad": "一 (nhất – nét ngang)",
        "mean": "không, chẳng",
        "tip": "Hình ảnh cành cây bị chặt NGỌN, chặn không cho mọc thêm lên trên → biểu thị sự PHỦ ĐỊNH, KHÔNG.",
        "cf": "木 (mù – \"cây gỗ\", hình dáng gần giống nhưng đủ 4 nét cân đối)",
        "w": "对不起 / 不是 / 不好"
      },
      {
        "c": "起",
        "p": "qǐ",
        "type": "半包围结构 · Bán bao vây",
        "st": 10,
        "ord": "走(tẩu) bao trái-dưới → 己(kỷ) phía trên-phải",
        "rad": "走 (tẩu – chạy, đi)",
        "mean": "dậy, khởi, bắt đầu",
        "tip": "走(đi, chạy) + 己(bản thân) → tự BẢN THÂN đứng DẬY để bước ĐI, mở rộng thành KHỞI ĐẦU.",
        "cf": "记 (jì – \"ghi nhớ\", cũng có phần 己\")",
        "w": "对不起 / 起来 / 一起"
      }
    ],
    "colloFull": [],
    "patterns": [
      {
        "s": "对不起 —— 没关系 / 没事",
        "m": "Xin lỗi — Không sao: cặp đối đáp"
      },
      {
        "s": "对不起 luôn dùng nguyên cụm ba chữ, không tách ra"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Xin lỗi thầy ạ!",
        "answer": "老师，对不起！",
        "answerPy": "Lǎoshī, duìbuqǐ!",
        "note": "Gọi người ta trước rồi mới xin lỗi.",
        "pair": "对不起！"
      },
      {
        "promptLang": "vi",
        "prompt": "— Xin lỗi! — Không sao đâu!",
        "answer": "对不起！——没关系！",
        "answerPy": "Duìbuqǐ! —— Méi guānxi!",
        "note": "Cặp đối đáp quen thuộc.",
        "pair": "对不起 —— 没关系"
      }
    ]
  },
  {
    "n": 10,
    "zh": "没关系",
    "py": "méi guānxi",
    "pos": "Cụm từ",
    "vn": "không sao, không có gì",
    "hv": "một quan hệ",
    "em": "🤝",
    "lesson": 2,
    "ex_zh": "没关系！",
    "ex_py": "Méi guānxi!",
    "ex_vn": "Không sao!",
    "exList": [
      {
        "zh": "没关系！",
        "py": "Méi guānxi!",
        "vn": "Không sao!"
      }
    ],
    "hanzi": [
      {
        "c": "没",
        "p": "méi",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "氵(thuỷ) trái → 殳(thù, biến thể) phải",
        "rad": "氵 (thuỷ – nước)",
        "mean": "không có, chìm",
        "tip": "氵(nước) + 殳(tay cầm gậy khuấy) → vật bị NƯỚC nhấn CHÌM mất dạng, mở rộng thành nghĩa KHÔNG CÓ.",
        "cf": "设 (shè – \"thiết lập, bày ra\", cũng có 殳\")",
        "w": "没关系 / 没有 / 没事"
      },
      {
        "c": "关",
        "p": "guān",
        "type": "上下结构 · Trên-dưới (giản thể)",
        "st": 6,
        "ord": "丷(hai chấm) trên → 天(biến thể, gốc là hình dây buộc) dưới",
        "rad": "八 (bát – chia tách)",
        "mean": "đóng, liên quan",
        "tip": "关 vốn là hình sợi dây buộc chặt then CỬA lại → nghĩa ĐÓNG, và những gì bị buộc chung với nhau thì LIÊN QUAN đến nhau.",
        "cf": "兰 (lán – \"hoa lan\", phần trên 丷 giống hệt 关 nhưng phần dưới khác)",
        "w": "没关系 / 关心 / 关门"
      },
      {
        "c": "系",
        "p": "xì",
        "type": "上下结构 · Trên-dưới",
        "st": 7,
        "ord": "丿(nét phẩy, tay) trên → 糸(mịch, sợi tơ) dưới",
        "rad": "糸 (mịch – tơ, sợi)",
        "mean": "hệ, liên quan, buộc",
        "tip": "Hình bàn tay (丿biến thể) nắm lấy các SỢI TƠ (糸) buộc chúng lại với nhau → LIÊN QUAN, HỆ THỐNG.",
        "cf": "紧 (jǐn – \"khẩn cấp, chặt\", cũng có 糸 ở dưới)",
        "w": "关系 / 系统 / 联系"
      }
    ],
    "colloFull": [],
    "patterns": [
      {
        "s": "—— 没关系",
        "m": "Câu đáp khi người khác nói 对不起"
      },
      {
        "s": "没关系 nghĩa đen: không (没) có liên quan (关系) gì"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Không sao đâu!",
        "answer": "没关系！",
        "answerPy": "Méi guānxi!",
        "note": "Câu đáp lịch sự khi người khác xin lỗi mình.",
        "pair": "没关系！"
      },
      {
        "promptLang": "vi",
        "prompt": "— Xin lỗi các bạn! — Không sao!",
        "answer": "同学们，对不起！——没关系！",
        "answerPy": "Tóngxuémen, duìbuqǐ! —— Méi guānxi!",
        "note": "没关系 nghe trang trọng hơn 没事.",
        "pair": "对不起 —— 没关系"
      }
    ]
  },
  {
    "n": 11,
    "zh": "没事",
    "py": "méishì",
    "pos": "Động từ",
    "vn": "không sao, không có gì",
    "hv": "một sự",
    "em": "👌",
    "lesson": 2,
    "ex_zh": "没事！没事！",
    "ex_py": "Méishì! Méishì!",
    "ex_vn": "Không sao đâu! Không sao đâu!",
    "exList": [
      {
        "zh": "没事！没事！",
        "py": "Méishì! Méishì!",
        "vn": "Không sao đâu! Không sao đâu!"
      }
    ],
    "hanzi": [
      {
        "c": "没",
        "p": "méi",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "氵(thuỷ) trái → 殳(thù, biến thể) phải",
        "rad": "氵 (thuỷ – nước)",
        "mean": "không có, chìm",
        "tip": "氵(nước) + 殳(tay cầm gậy khuấy) → vật bị NƯỚC nhấn CHÌM mất dạng, mở rộng thành nghĩa KHÔNG CÓ.",
        "cf": "设 (shè – \"thiết lập, bày ra\", cũng có 殳\")",
        "w": "没事 / 没有 / 没关系"
      },
      {
        "c": "事",
        "p": "shì",
        "type": "独体字 · Chữ đơn",
        "st": 8,
        "ord": "一(ngang) → 口(khẩu, biến thể) → 亅(nét móc xuyên dọc thân chữ)",
        "rad": "一 (nhất – nét ngang)",
        "mean": "việc, sự việc",
        "tip": "Hình ảnh bàn tay cầm cây bút/cờ hiệu ghi chép công VIỆC của quan lại thời xưa → mở rộng thành VIỆC, SỰ VIỆC.",
        "cf": "争 (zhēng – \"tranh giành\", phần trên hình dáng gần giống)",
        "w": "没事 / 事情 / 有事"
      }
    ],
    "colloFull": [],
    "patterns": [
      {
        "s": "—— 没事",
        "m": "Câu đáp nhẹ nhàng hơn 没关系, nghe rất thân mật"
      },
      {
        "s": "没 + 事",
        "m": "Không (没) có chuyện gì (事)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Không sao đâu!",
        "answer": "没事！",
        "answerPy": "Méi shì!",
        "note": "没事 nghe thân mật hơn 没关系.",
        "pair": "没事！"
      },
      {
        "promptLang": "vi",
        "prompt": "— Xin lỗi! — Không sao, không sao!",
        "answer": "对不起！——没事，没事！",
        "answerPy": "Duìbuqǐ! —— Méi shì, méi shì!",
        "note": "Nói hai lần cho nhẹ nhàng, rất tự nhiên.",
        "pair": "对不起 —— 没事"
      }
    ]
  },
  {
    "n": 12,
    "zh": "很",
    "py": "hěn",
    "pos": "Phó từ",
    "vn": "rất",
    "hv": "ngận",
    "em": "💯",
    "lesson": 3,
    "ex_zh": "很高兴认识你。",
    "ex_py": "Hěn gāoxìng rènshi nǐ.",
    "ex_vn": "Rất vui được làm quen với bạn.",
    "exList": [
      {
        "zh": "很高兴认识你。",
        "py": "Hěn gāoxìng rènshi nǐ.",
        "vn": "Rất vui được làm quen với bạn."
      }
    ],
    "hanzi": [
      {
        "c": "很",
        "p": "hěn",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "彳(xích) trái → 艮(cấn) phải",
        "rad": "彳 (xích – bước chân trái, đi chậm)",
        "mean": "rất",
        "tip": "彳(bước đi) + 艮(cứng, kiên định, khó lay chuyển) → đi theo mức độ KIÊN ĐỊNH cao, mở rộng thành RẤT.",
        "cf": "恨 (hèn – \"hận, ghét\", cũng có 艮 nhưng bộ 忄\")",
        "w": "很好 / 很高兴 / 非常"
      }
    ],
    "colloFull": [
      {
        "zh": "很好",
        "py": "hěn hǎo",
        "vn": "rất tốt"
      },
      {
        "zh": "很高兴",
        "py": "hěn gāoxìng",
        "vn": "rất vui"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 很 + tính từ",
        "m": "Câu vị ngữ tính từ: 我很高兴"
      },
      {
        "s": "Tính từ làm vị ngữ gần như luôn cần 很 đứng trước"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi rất vui.",
        "answer": "我很高兴。",
        "answerPy": "Wǒ hěn gāoxìng.",
        "note": "Tính từ làm vị ngữ gần như luôn cần 很.",
        "pair": "很 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Thầy Vương rất tốt.",
        "answer": "王老师很好。",
        "answerPy": "Wáng lǎoshī hěn hǎo.",
        "note": "Không nói 王老师好 trơ như vậy trong câu kể.",
        "pair": "很 + Adj"
      }
    ]
  },
  {
    "n": 13,
    "zh": "高兴",
    "py": "gāoxìng",
    "pos": "Tính từ",
    "vn": "vui, vui vẻ",
    "hv": "cao hứng",
    "em": "😄",
    "lesson": 3,
    "ex_zh": "很高兴认识你。",
    "ex_py": "Hěn gāoxìng rènshi nǐ.",
    "ex_vn": "Rất vui được làm quen với bạn.",
    "exList": [
      {
        "zh": "很高兴认识你。",
        "py": "Hěn gāoxìng rènshi nǐ.",
        "vn": "Rất vui được làm quen với bạn."
      }
    ],
    "hanzi": [
      {
        "c": "兴",
        "p": "xìng / xīng",
        "type": "独体字 · Chữ đơn (giản thể)",
        "st": 6,
        "ord": "⺍ → 八(biến thể)",
        "rad": "八 (bát)",
        "mean": "vui, hứng thú",
        "tip": "Hình ảnh đôi tay cùng nâng một vật lên trong niềm hân hoan → HỨNG KHỞI, VUI VẺ.",
        "cf": "共 (gòng – \"cùng nhau\")",
        "w": "高兴 / 兴趣"
      },
      {
        "c": "高",
        "p": "gāo",
        "type": "上下结构 · Trên-dưới",
        "st": 10,
        "ord": "亠 → 口 → 冋(biến thể) → 口, xếp từ trên xuống dưới",
        "rad": "高 (cao – tự thành bộ)",
        "mean": "cao",
        "tip": "Hình ảnh một tòa lầu nhiều tầng với mái, cửa sổ, nền móng xếp chồng lên nhau → biểu thị CAO.",
        "cf": "亮 (liàng – \"sáng\", cấu trúc trên-dưới gần giống)",
        "w": "高兴 / 高大 / 很高"
      }
    ],
    "colloFull": [
      {
        "zh": "很高兴",
        "py": "hěn gāoxìng",
        "vn": "rất vui"
      },
      {
        "zh": "不高兴",
        "py": "bù gāoxìng",
        "vn": "không vui"
      },
      {
        "zh": "很高兴认识你",
        "py": "hěn gāoxìng rènshi nǐ",
        "vn": "rất vui được làm quen"
      }
    ],
    "patterns": [
      {
        "s": "很高兴 + 认识你",
        "m": "Rất vui được làm quen — câu chào hỏi kinh điển"
      },
      {
        "s": "高 + 兴",
        "m": "Hứng (兴) lên cao (高)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Rất vui được làm quen với bạn!",
        "answer": "很高兴认识你！",
        "answerPy": "Hěn gāoxìng rènshi nǐ!",
        "note": "Câu làm quen kinh điển, học thuộc cả câu.",
        "pair": "很高兴认识你！"
      },
      {
        "promptLang": "vi",
        "prompt": "Các bạn học cũng rất vui.",
        "answer": "同学们也很高兴。",
        "answerPy": "Tóngxuémen yě hěn gāoxìng.",
        "note": "也很高兴 — cũng rất vui.",
        "pair": "也 + Adj"
      }
    ]
  },
  {
    "n": 14,
    "zh": "认识",
    "py": "rènshi",
    "pos": "Động từ",
    "vn": "quen, làm quen, nhận biết",
    "hv": "nhận thức",
    "em": "🤗",
    "lesson": 3,
    "ex_zh": "认识你我也很高兴。",
    "ex_py": "Rènshi nǐ wǒ yě hěn gāoxìng.",
    "ex_vn": "Quen biết bạn tôi cũng rất vui.",
    "exList": [
      {
        "zh": "认识你我也很高兴。",
        "py": "Rènshi nǐ wǒ yě hěn gāoxìng.",
        "vn": "Quen biết bạn tôi cũng rất vui."
      }
    ],
    "hanzi": [
      {
        "c": "认",
        "p": "rèn",
        "type": "左右结构 · Trái-phải (giản thể)",
        "st": 4,
        "ord": "讠(ngôn) trái → 人(nhân) phải",
        "rad": "讠 (ngôn – lời nói)",
        "mean": "nhận, biết",
        "tip": "讠(lời nói) + 人(người) → dùng lời để XÁC NHẬN một NGƯỜI mà mình biết.",
        "cf": "队 (duì – \"đội\")",
        "w": "认识 / 认为"
      },
      {
        "c": "识",
        "p": "shí",
        "type": "左右结构 · Trái-phải (giản thể)",
        "st": 7,
        "ord": "讠(ngôn) trái → 只(chỉ, biến thể) phải",
        "rad": "讠 (ngôn – lời nói)",
        "mean": "biết, nhận thức",
        "tip": "讠(lời nói) + 只(chỉ ra, duy nhất) → dùng LỜI để chỉ rõ, phân biệt sự vật → BIẾT, NHẬN THỨC.",
        "cf": "织 (zhī – \"dệt\", phần phải gần giống nhưng bộ 纟\")",
        "w": "认识 / 知识 / 常识"
      }
    ],
    "colloFull": [
      {
        "zh": "认识你",
        "py": "rènshi nǐ",
        "vn": "quen bạn"
      },
      {
        "zh": "不认识",
        "py": "bú rènshi",
        "vn": "không quen"
      },
      {
        "zh": "认识老师",
        "py": "rènshi lǎoshī",
        "vn": "quen thầy"
      },
      {
        "zh": "认识同学",
        "py": "rènshi tóngxué",
        "vn": "quen bạn cùng lớp"
      }
    ],
    "patterns": [
      {
        "s": "认识 + người",
        "m": "Quen ai, biết mặt ai"
      },
      {
        "s": "认 + 识",
        "m": "Nhận ra (认) và biết (识)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi quen thầy Vương.",
        "answer": "我认识王老师。",
        "answerPy": "Wǒ rènshi Wáng lǎoshī.",
        "note": "认识 + người — quen ai, biết mặt ai.",
        "pair": "认识 + người"
      },
      {
        "promptLang": "vi",
        "prompt": "Rất vui được làm quen với các bạn!",
        "answer": "很高兴认识你们！",
        "answerPy": "Hěn gāoxìng rènshi nǐmen!",
        "note": "Làm quen nhiều người thì dùng 你们.",
        "pair": "很高兴认识你们！"
      }
    ]
  },
  {
    "n": 15,
    "zh": "也",
    "py": "yě",
    "pos": "Phó từ",
    "vn": "cũng",
    "hv": "dã",
    "em": "➕",
    "lesson": 3,
    "ex_zh": "认识你我也很高兴。",
    "ex_py": "Rènshi nǐ wǒ yě hěn gāoxìng.",
    "ex_vn": "Quen biết bạn tôi cũng rất vui.",
    "exList": [
      {
        "zh": "认识你我也很高兴。",
        "py": "Rènshi nǐ wǒ yě hěn gāoxìng.",
        "vn": "Quen biết bạn tôi cũng rất vui."
      }
    ],
    "hanzi": [
      {
        "c": "也",
        "p": "yě",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "nét gập liền mạch 3 nét, không tách bộ phận",
        "rad": "乙 (ất – tự thành bộ)",
        "mean": "cũng",
        "tip": "也 là hình vẽ đơn giản với nét gập liền mạch, không tách rời → dùng làm phó từ CŨNG, tiếp nối ý đã nói trước đó.",
        "cf": "已 (yǐ – \"đã, rồi\", hình dáng rất gần giống 也\")",
        "w": "也是 / 也很 / 也好"
      }
    ],
    "colloFull": [
      {
        "zh": "也是",
        "py": "yě shì",
        "vn": "cũng là"
      },
      {
        "zh": "也不是",
        "py": "yě bú shì",
        "vn": "cũng không phải"
      },
      {
        "zh": "我也是",
        "py": "wǒ yě shì",
        "vn": "tôi cũng vậy"
      },
      {
        "zh": "也很高兴",
        "py": "yě hěn gāoxìng",
        "vn": "cũng rất vui"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 也 + động từ / tính từ",
        "m": "也 đứng SAU chủ ngữ, TRƯỚC động từ"
      },
      {
        "s": "✗ 也我是学生 → ✓ 我也是学生"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi cũng là học sinh.",
        "answer": "我也是学生。",
        "answerPy": "Wǒ yě shì xuésheng.",
        "note": "也 đứng sau chủ ngữ, trước động từ.",
        "pair": "也 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Các bạn học cũng không quen thầy Vương.",
        "answer": "同学们也不认识王老师。",
        "answerPy": "Tóngxuémen yě bú rènshi Wáng lǎoshī.",
        "note": "也 đứng trước 不, không nói 不也.",
        "pair": "也不……"
      }
    ]
  }
];

var wuData = [
  {img:'🙋',label:'请问',py:'qǐngwèn',letter:'A'},
  {img:'📛',label:'叫',py:'jiào',letter:'B'},
  {img:'🏷️',label:'名字',py:'míngzi',letter:'C'},
  {img:'🙇',label:'对不起',py:'duìbuqǐ',letter:'D'},
  {img:'🤝',label:'没关系',py:'méi guānxi',letter:'E'},
  {img:'😄',label:'高兴',py:'gāoxìng',letter:'F'},
];

// ══════════════════════════════════════════
// LUYỆN TẬP SÁCH BÀI TẬP (New HSK Course 1 Workbook, Bài 2: Ngữ âm)
// ══════════════════════════════════════════
var wbData = {
  sections: [
    {
      title: 'Ngữ âm',
      audio: '/audio/hsk1v3-bai-2/wb-yuyin.mp3',
      blocks: [
        { type: 'table', caption: 'Thanh mẫu và vận mẫu (2)',
          headers: ['Thanh mẫu (声母)', 'Vận mẫu ghép được (韵母)'],
          rows: [
            ['j, q, x', 'i [i], ü'],
            ['', 'ia, ie, iao, iou (iu)'],
            ['', 'ian, in'],
            ['', 'iang, ing, iong'],
            ['', 'üe, üan, ün']
          ],
          note: 'j, q, x chỉ ghép được với vận mẫu bắt đầu bằng "i" hoặc "ü" — không ghép trực tiếp với "a" hay "u".' },
        { type: 'table', caption: 'Luyện đọc âm tiết j, q, x',
          headers: ['1', '2', '3', '4'],
          rows: [
            ['jī', 'jí', 'jǐ', 'jì'],
            ['qū', 'qú', 'qǔ', 'qù'],
            ['xū', 'xú', 'xǔ', 'xù']
          ],
          note: 'Ví dụ thêm: jiā, jiàn, quán, qǐng, xiǎng, xīn.' },
        { type: 'photos', items: [
          {img:'/images/hsk1v3-bai-2-wb/ji.jpg', py:'jī', hz:'鸡'},
          {img:'/images/hsk1v3-bai-2-wb/qi.jpg', py:'qī', hz:'七'},
          {img:'/images/hsk1v3-bai-2-wb/xie.jpg', py:'xiě', hz:'写'},
          {img:'/images/hsk1v3-bai-2-wb/qing.jpg', py:'qǐng', hz:'请'},
          {img:'/images/hsk1v3-bai-2-wb/zaijian.jpg', py:'zàijiàn', hz:'再见'},
          {img:'/images/hsk1v3-bai-2-wb/xiexie.jpg', py:'xièxie', hz:'谢谢'},
          {img:'/images/hsk1v3-bai-2-wb/xingqi.jpg', py:'xīngqī', hz:'星期'},
          {img:'/images/hsk1v3-bai-2-wb/gaoxing.jpg', py:'gāoxìng', hz:'高兴'}
        ] },
        { type: 'table', caption: 'Quy tắc chính tả — "i, u, ü" đứng một mình',
          headers: ['1', '2', '3', '4'],
          rows: [
            ['yī', 'yí', 'yǐ', 'yì'],
            ['wū', 'wú', 'wǔ', 'wù'],
            ['yū', 'yú', 'yǔ', 'yù']
          ],
          note: 'Khi vận mẫu "i, u, ü" đứng một mình làm thành cả âm tiết (không có thanh mẫu phía trước), phải viết thành "yi, wu, yu".' },
        { type: 'photos', items: [
          {img:'/images/hsk1v3-bai-2-wb/yu.jpg', py:'yǔ', hz:'雨'},
          {img:'/images/hsk1v3-bai-2-wb/wu.jpg', py:'wǔ', hz:'五'},
          {img:'/images/hsk1v3-bai-2-wb/yi.jpg', py:'yī', hz:'一'},
          {img:'/images/hsk1v3-bai-2-wb/yizi.jpg', py:'yǐzi', hz:'椅子'}
        ] },
        { type: 'table', caption: 'Quy tắc chính tả — "j, q, x" ghép với "ü"',
          headers: ['1', '2', '3', '4'],
          rows: [
            ['jū', 'jú', 'jǔ', 'jù'],
            ['qū', 'qú', 'qǔ', 'qù'],
            ['xū', 'xú', 'xǔ', 'xù']
          ],
          note: 'Khi "j, q, x" ghép với vận mẫu "ü", bỏ hai chấm trên "ü" và viết thành "u" (bản chất vẫn đọc là "ü").' },
        { type: 'table', caption: 'Quy tắc chính tả — vận mẫu "iou" đứng một mình',
          headers: ['1', '2', '3', '4'],
          rows: [
            ['yōu', 'yóu', 'yǒu', 'yòu']
          ],
          note: 'Khi "iou" đứng một mình làm thành cả âm tiết, viết thành "you". Từ ví dụ: yóuyǒng (bơi lội), lǚyóu (du lịch), péngyou (bạn bè).' },
        { type: 'table', caption: 'Quy tắc chính tả — vận mẫu "iou" ghép với m, d, n, l, j, q, x',
          rows: [
            ['miù', 'diū', 'niú', 'liǔ'],
            ['jiù', 'qiū', 'qiú', 'xiǔ']
          ],
          note: 'Khi "iou" ghép với thanh mẫu m, d, n, l, j, q, x thì viết thành "iu", và dấu thanh luôn đánh trên chữ "u".' },
        { type: 'photos', items: [
          {img:'/images/hsk1v3-bai-2-wb/jiu9.jpg', py:'jiǔ', hz:'九'},
          {img:'/images/hsk1v3-bai-2-wb/pengyou.jpg', py:'péngyou', hz:'朋友'},
          {img:'/images/hsk1v3-bai-2-wb/niunai.jpg', py:'niúnǎi', hz:'牛奶'},
          {img:'/images/hsk1v3-bai-2-wb/xiuxi.jpg', py:'xiūxi', hz:'休息'}
        ] }
      ]
    },
    {
      title: 'Nghe và đọc luyện tập',
      audio: '/audio/hsk1v3-bai-2/wb-tingdu.mp3',
      blocks: [
        { type: 'blankdrill', caption: 'Nghe và điền thanh mẫu còn thiếu',
          items: [
            {before:'', after:' + ián', answer:'q'}, {before:'', after:' + īn', answer:'j'}, {before:'', after:' + iǎng', answer:'x'},
            {before:'', after:' + iào', answer:'j'}, {before:'', after:' + iè', answer:'x'}, {before:'', after:' + ǐng', answer:'q'},
            {before:'', after:' + ǐ', answer:'j'}, {before:'', after:' + ù', answer:'q'}, {before:'', after:' + ià', answer:'x'}
          ] },
        { type: 'tonemc', caption: 'Nghe và chọn vận mẫu đúng',
          items: [
            {before:'j + ', after:'', answer:'iàn', options:['iān','ián','iǎn','iàn']}, {before:'x + ', after:'', answer:'iě', options:['iē','ié','iě','iè']},
            {before:'q + ', after:'', answer:'ù', options:['ū','ú','ǔ','ù']}, {before:'j + ', after:'', answer:'iào', options:['iāo','iáo','iǎo','iào']},
            {before:'q + ', after:'', answer:'ǐng', options:['īng','íng','ǐng','ìng']}, {before:'x + ', after:'', answer:'ué', options:['uē','ué','uě','uè']},
            {before:'j + ', after:'', answer:'iǎo', options:['iāo','iáo','iǎo','iào']}, {before:'x + ', after:'', answer:'īng', options:['īng','íng','ǐng','ìng']},
            {before:'j + ', after:'', answer:'iě', options:['iē','ié','iě','iè']}, {before:'q + ', after:'', answer:'ián', options:['iān','ián','iǎn','iàn']},
            {before:'x + ', after:'', answer:'iàn', options:['iān','ián','iǎn','iàn']}, {before:'q + ', after:'', answer:'ǐ', options:['ī','í','ǐ','ì']},
            {before:'j + ', after:'', answer:'iū', options:['iū','iú','iǔ','iù']}, {before:'x + ', after:'', answer:'iū', options:['iū','iú','iǔ','iù']},
            {before:'q + ', after:'', answer:'uán', options:['uān','uán','uǎn','uàn']}
          ] },
        { type: 'tonemc', caption: 'Nghe và chọn thanh điệu đúng',
          items: [
            {before:'xue → ', after:'', answer:'xué', options:['xuē','xué','xuě','xuè']}, {before:'jiao → ', after:'', answer:'jiào', options:['jiāo','jiáo','jiǎo','jiào']},
            {before:'qun → ', after:'', answer:'qún', options:['qūn','qún','qǔn','qùn']}, {before:'jiu → ', after:'', answer:'jiǔ', options:['jiū','jiú','jiǔ','jiù']},
            {before:'xin → ', after:'', answer:'xīn', options:['xīn','xín','xǐn','xìn']}, {before:'qing → ', after:'', answer:'qǐng', options:['qīng','qíng','qǐng','qìng']},
            {before:'xia → ', after:'', answer:'xià', options:['xiā','xiá','xiǎ','xià']}, {before:'jia → ', after:'', answer:'jiā', options:['jiā','jiá','jiǎ','jià']},
            {before:'qu → ', after:'', answer:'qù', options:['qū','qú','qǔ','qù']}, {before:'ji → ', after:'', answer:'jī', options:['jī','jí','jǐ','jì']},
            {before:'xiao → ', after:'', answer:'xiǎo', options:['xiāo','xiáo','xiǎo','xiào']}, {before:'jie → ', after:'', answer:'jiě', options:['jiē','jié','jiě','jiè']}
          ] },
        { type: 'dialoguepics', caption: 'Xem hình, đọc đúng lời hội thoại',
          items: [
            {img:'/images/hsk1v3-bai-2-wb/dlg_handshake.jpg', lines:['A: 很高兴认识你。', 'B: 认识你我也很高兴。']},
            {img:'/images/hsk1v3-bai-2-wb/dlg_girls.jpg', lines:['A: 老师，再见！', 'B: 再见！']},
            {img:'/images/hsk1v3-bai-2-wb/dlg_blonde.jpg', lines:['A: 大家好，我叫白家月。', 'B: 白家月，你好。']},
            {img:'/images/hsk1v3-bai-2-wb/dlg_couple.jpg', lines:['A: 对不起。', 'B: 没关系。']}
          ] }
      ]
    }
  ]
};

var dialogData = [
  {scene:'王一飞认识学生 · Làm quen tên trong lớp',
   preQuiz:[
     {q:'学生叫什么名字？',opts:['陈天中','王一飞','李文'],ans:0,py:'Xuésheng jiào shénme míngzi?',vn:'Bạn học sinh tên là gì?',optsPy:['Chén Tiānzhōng','Wáng Yīfēi','Lǐ Wén'],optsVn:['Trần Thiên Trung','Vương Nhất Phi','Lý Văn']},
   ],
   lines:[
     {sp:0,zh:'请问，你叫什么名字？',py:'Qǐngwèn, nǐ jiào shénme míngzi?',vn:'Xin hỏi, em tên là gì?'},
     {sp:1,zh:'我叫陈天中。',py:'Wǒ jiào Chén Tiānzhōng.',vn:'Em tên là Trần Thiên Trung ạ.'},
   ]},
  {scene:'陈天中认错了人 · Chào nhầm người',
   preQuiz:[
     {q:'陈天中一开始把对方认成了谁？',opts:['安妮','白家月','李文'],ans:0,py:'Chén Tiānzhōng yì kāishǐ bǎ duìfāng rèn chéng le shéi?',vn:'Lúc đầu Trần Thiên Trung tưởng người đó là ai?',optsPy:['Ānní','Bái Jiāyuè','Lǐ Wén'],optsVn:['Annie','Bạch Gia Nguyệt','Lý Văn']},
     {q:'对方其实是谁？',opts:['白家月','安妮','陈天中的朋友'],ans:0,py:'Duìfāng qíshí shì shéi?',vn:'Thật ra người đó là ai?',optsPy:['Bái Jiāyuè','Ānní','Chén Tiānzhōng de péngyou'],optsVn:['Bạch Gia Nguyệt','Annie','bạn của Trần Thiên Trung']},
   ],
   lines:[
     {sp:0,zh:'你好，安妮！',py:'Nǐ hǎo, Ānnī!',vn:'Chào Annie!'},
     {sp:1,zh:'你好，陈天中！我不是安妮，我是白家月。',py:'Nǐ hǎo, Chén Tiānzhōng! Wǒ bú shì Ānnī, wǒ shì Bái Jiāyuè.',vn:'Chào Trần Thiên Trung! Mình không phải là Annie, mình là Bạch Gia Nguyệt.'},
     {sp:0,zh:'对不起！',py:'Duìbuqǐ!',vn:'Xin lỗi bạn!'},
     {sp:1,zh:'没关系！',py:'Méi guānxi!',vn:'Không sao đâu!'},
   ]},
  {scene:'李文和白家月第一次相遇 · Lần đầu gặp gỡ',
   preQuiz:[
     {q:'男的叫什么名字？',opts:['李文','王文','陈文'],ans:0,py:'Nán de jiào shénme míngzi?',vn:'Bạn nam tên là gì?',optsPy:['Lǐ Wén','Wáng Wén','Chén Wén'],optsVn:['Lý Văn','Vương Văn','Trần Văn']},
     {q:'两人认识后心情怎么样？',opts:['很高兴','不高兴','没有说'],ans:0,py:'Liǎng rén rènshi hòu xīnqíng zěnmeyàng?',vn:'Làm quen xong, hai người thấy thế nào?',optsPy:['Hěn gāoxìng','Bù gāoxìng','Méiyǒu shuō'],optsVn:['rất vui','không vui','không nói']},
   ],
   lines:[
     {sp:0,zh:'你好！我叫李文。',py:'Nǐ hǎo! Wǒ jiào Lǐ Wén.',vn:'Chào bạn! Mình tên là Lý Văn.'},
     {sp:1,zh:'你好！我叫白家月。',py:'Nǐ hǎo! Wǒ jiào Bái Jiāyuè.',vn:'Xin chào! Mình tên là Bạch Gia Nguyệt.'},
     {sp:0,zh:'很高兴认识你。',py:'Hěn gāoxìng rènshi nǐ.',vn:'Rất vui được làm quen với bạn.'},
     {sp:1,zh:'认识你我也很高兴。',py:'Rènshi nǐ wǒ yě hěn gāoxìng.',vn:'Mình cũng rất vui được làm quen với bạn.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 1 · GHÉP TỪ (Collocation)
// ══════════════════════════════════════════
var matchData = [
  {left:'请', right:'问'},
  {left:'什', right:'么'},
  {left:'名', right:'字'},
  {left:'对不', right:'起'},
  {left:'没', right:'关系'},
  {left:'高', right:'兴'},
  {left:'认', right:'识'},
  {left:'没', right:'事'},
];

// ══════════════════════════════════════════
// PHẦN 2 · NGHE — nghe câu (giọng đọc máy) → chọn đáp án
// ══════════════════════════════════════════
var listenData = [
  {audio:'王老师，对不起！——没事。',
   questions:[
     {q:'Người nói câu đầu tiên đang làm gì?', opts:['Xin lỗi cô Vương', 'Cảm ơn cô Vương', 'Chào cô Vương'], ans:0, exp:'对不起 = xin lỗi; cô Vương đáp 没事 = không sao.'},
   ]},
  {audio:'白家月是学生，不是老师。',
   questions:[
     {q:'Bạch Gia Nguyệt là ai?', opts:['Giáo viên', 'Cô Vương', 'Học sinh'], ans:2, exp:'白家月是学生 = Bạch Gia Nguyệt là học sinh; 不是老师 = không phải giáo viên.'},
   ]},
  {audio:'你好！我叫安妮，认识你很高兴。',
   questions:[
     {q:'Người nói tên là gì?', opts:['白家月', '安妮', '李文'], ans:1, exp:'我叫安妮 = tôi tên là An Ni.'},
     {q:'Người nói cảm thấy thế nào?', opts:['Rất vui được làm quen', 'Muốn xin lỗi', 'Không quen bạn'], ans:0, exp:'认识你很高兴 = quen bạn (tôi) rất vui.'},
   ]},
  {audio:'王老师认识小语，不认识白家月。',
   questions:[
     {q:'Cô Vương quen ai?', opts:['Bạch Gia Nguyệt', 'Tiểu Ngữ', 'Cả hai người'], ans:1, exp:'王老师认识小语 = cô Vương quen Tiểu Ngữ; 不认识白家月 = không quen Bạch Gia Nguyệt.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 3a · ĐIỀN TỪ
// ══════════════════════════════════════════
var fillData = [
  {pre:'Bạn mới hỏi tên, Trần Thiên Trung đáp: “你好，我', blank:'叫', post:'陈天中。”', hint:'(tên là)', ans:'叫', exp:'我叫 + tên; không nói 我叫名字陈天中 theo kiểu “tên tôi là”.'},
  {pre:'Có người gọi Tiểu Ngữ là Lý Văn. Tiểu Ngữ nói: “我', blank:'不', post:'叫李文，我叫小语。”', hint:'(không)', ans:'不', exp:'不 đứng TRƯỚC động từ: 不叫 = không tên là.'},
  {pre:'Bạn vô ý va vào cô giáo: “老师，', blank:'对不起', post:'！”', hint:'(xin lỗi)', ans:'对不起', exp:'Người làm sai nói 对不起; người kia đáp 没关系 / 没事.'},
  {pre:'Cô giáo làm rơi sách của bạn và xin lỗi. Bạn đáp lễ phép: “', blank:'没关系', post:'，老师！”', hint:'(không sao — 3 chữ)', ans:'没关系', exp:'Nghe 对不起 thì đáp 没关系, không nói lại 对不起 hay 不客气.'},
  {pre:'Nhất Phi giẫm phải chân bạn và xin lỗi. Bạn đáp thân mật: “', blank:'没事', post:'，一飞！”', hint:'(không sao — 2 chữ)', ans:'没事', exp:'没事 = không sao, dùng thân mật như 没关系 khi đáp lời xin lỗi.'},
  {pre:'Gặp cả lớp lần đầu, bạn nói: “认识大家，我', blank:'很', post:'高兴。”', hint:'(rất)', ans:'很', exp:'Tính từ làm vị ngữ thường có 很 đứng trước: 我很高兴; không nói 我是高兴.'},
  {pre:'“陈天中很高兴，白家月', blank:'也', post:'很高兴。”', hint:'(cũng)', ans:'也', exp:'也 đứng sau chủ ngữ, trước 很高兴; không đặt cuối câu như tiếng Việt.'},
  {pre:'Cô giáo mới vào lớp: “同学们好，我', blank:'是', post:'王老师。”', hint:'(là)', ans:'是', exp:'Chủ ngữ + 是 + danh từ chỉ người: 我是王老师.'},
];

// ══════════════════════════════════════════
// PHẦN 3b · SẮP XẾP
// ══════════════════════════════════════════
var sortData = [
  {words:['你好','，','我','叫','白家月','。'], ans:'你好，我叫白家月。', audio:'你好，我叫白家月。'},
  {words:['我','是','老师','，','不','是','学生','。'], ans:'我是老师，不是学生。', audio:'我是老师，不是学生。', alt:['我是学生，不是老师。']},
  {words:['我','也','认识','王老师','。'], ans:'我也认识王老师。', audio:'我也认识王老师。'},
  {words:['对不起','，','我','不','认识','你','。'], ans:'对不起，我不认识你。', audio:'对不起，我不认识你。'},
  {words:['请问','，','您','叫','什么','？'], ans:'请问，您叫什么？', audio:'请问，您叫什么？'},
];

// ══════════════════════════════════════════
// PHẦN 3c · TRẮC NGHIỆM
// ══════════════════════════════════════════
var mcData = [
  {q:'Muốn hỏi tên ai đó một cách lịch sự, câu đúng trật tự là:', opts:['请问，你叫什么名字？', '请问，什么你叫名字？', '请问，你什么叫名字？', '请问，你叫名字什么？'], ans:0, exp:'Từ để hỏi 什么 đứng đúng chỗ tân ngữ (什么名字), không đảo lên đầu câu theo thói quen tiếng Việt.'},
  {q:'Bạn muốn giới thiệu: “Tôi tên là Lý Văn.”', opts:['我叫李文。', '我叫名字李文。', '李文我叫。', '我是叫李文。'], ans:0, exp:'我 + 叫 + tên. Tiếng Việt nói “tên tôi là…” nên học sinh hay thêm 名字 hoặc 是 vào sau 叫 — đều sai.'},
  {q:'Bạn gọi nhầm tên bạn học. Bạn nói:', opts:['对不起！', '没关系！', '谢谢！', '不客气！'], ans:0, exp:'对不起 = xin lỗi (người làm sai nói); 没关系 = không sao (người kia đáp lại).'},
  {q:'Bạn học nói với bạn: “对不起！” Bạn đáp:', opts:['没关系！', '对不起！', '不客气！', '再见！'], ans:0, exp:'Người kia nói 对不起 thì ta đáp 没关系; 不客气 là để đáp lời cảm ơn, không phải lời xin lỗi.'},
  {q:'Có người gọi nhầm bạn là An Ni. Bạn nói: “Tôi không phải An Ni.”', opts:['我不是安妮。', '我是不安妮。', '不我是安妮。', '我不安妮。'], ans:0, exp:'不 đứng ngay TRƯỚC động từ 是: 我不是安妮; đặt 不 sau 是 theo kiểu “là không phải” là lỗi hay gặp.'},
  {q:'Lần đầu gặp Bạch Gia Nguyệt, chào xong bạn nói:', opts:['很高兴认识你。', '很认识你高兴。', '高兴很认识你。', '认识很高兴你。'], ans:0, exp:'很 đứng trước tính từ 高兴, rồi mới đến 认识你: 很高兴认识你.'},
  {q:'Câu nào SAI?', opts:['我是很高兴。', '你不是老师。', '陈天中是学生。', '安妮也是老师。'], ans:0, exp:'Tính từ (高兴) làm vị ngữ không dùng 是: 我很高兴. Thêm 是 theo kiểu “tôi thì vui” là lỗi rất hay gặp.'},
  {q:'Bạn muốn nói: “Tôi cũng không phải giáo viên.”', opts:['我也不是老师。', '我不也是老师。', '我不是也老师。', '也我不是老师。'], ans:0, exp:'Thứ tự: chủ ngữ + 也 + 不 + 是: 我也不是老师.'},
];

// ══════════════════════════════════════════
// PHẦN 4 · LUYỆN NÓI
// ══════════════════════════════════════════
var speakingData = {
  intro: 'Nhấn nút loa nghe câu người kia nói, rồi tự ghi âm câu trả lời của bạn (nói về chính bạn).',
  questions: [
    {q_zh: '你好！', q_vn: 'Một bạn mới trong lớp chào bạn. Hãy chào lại và nói tên của bạn.',
     hint: '你好！我叫……', sample: '你好！我叫一飞。', sample_vn: 'Chào bạn! Mình tên là Nhất Phi.',
     note: 'Cấu trúc "我叫 + tên" dùng để tự giới thiệu tên của mình.'},
    {q_zh: '我是学生。', q_vn: 'Bạn mới nói: “Mình là học sinh.” Hãy nói về bạn: bạn cũng là học sinh, hay bạn không phải học sinh?',
     hint: '我也是……／我不是……', sample: '我也是学生。', sample_vn: 'Mình cũng là học sinh.',
     note: '也 đứng sau chủ ngữ (我也是…); 不 đứng trước 是 (我不是…).'},
    {q_zh: '认识你，很高兴！', q_vn: 'Bạn mới nói rất vui được quen bạn. Hãy đáp lại: quen bạn ấy, bạn cũng rất vui.',
     hint: '认识你，我也……', sample: '认识你，我也很高兴。', sample_vn: 'Quen bạn, mình cũng rất vui.',
     note: '也 đứng sau chủ ngữ 我, trước 很高兴; không đặt cuối câu như tiếng Việt “… cũng vậy”.'},
  ],
};

// ══════════════════════════════════════════
// LUYỆN DỊCH (Việt → Trung)
// ══════════════════════════════════════════
var translateData = [
  {vi:'Cô Vương rất vui được làm quen với các em.', zh:'王老师很高兴认识你们。', py:'Wáng lǎoshī hěn gāoxìng rènshi nǐmen.'},
  {vi:'Chào mọi người! Mình tên là Vương Nhất Phi, là học sinh.', zh:'大家好！我叫王一飞，是学生。', py:'Dàjiā hǎo! Wǒ jiào Wáng Yīfēi, shì xuésheng.'},
  {vi:'Lý Văn quen tôi, cũng quen An Ni.', zh:'李文认识我，也认识安妮。', py:'Lǐ Wén rènshi wǒ, yě rènshi Ānnī.'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (Trung → Việt) — nội dung KHÁC với chiều Việt→Trung ở trên
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Chào Trần Thiên Trung! — Xin lỗi, mình không phải Trần Thiên Trung.', zh:'你好，陈天中！——对不起，我不是陈天中。', py:'Nǐ hǎo, Chén Tiānzhōng! — Duìbuqǐ, wǒ bú shì Chén Tiānzhōng.'},
  {vi:'Tôi không quen cô Vương, cô Vương cũng không quen tôi.', zh:'我不认识王老师，王老师也不认识我。', py:'Wǒ bú rènshi Wáng lǎoshī, Wáng lǎoshī yě bú rènshi wǒ.'},
];

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk1v3/bai-2.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ hợp với tình huống trong ảnh.","goiY":"chọn từ đúng cho mỗi ảnh","nhanTen":"Từ","khen":"🎉 Đúng hết! Em đã biết hỏi tên, xin lỗi và nói mình vui rồi!","mon":[{"src":"/images/truc-quan/hsk1v3/bai-1/bat-tay.webp","w":720,"h":540,"chu":"","ten":"认识","py":"rènshi","vn":"quen, làm quen, nhận biết","giai":"Hai bàn tay bắt nhau khi mới gặp — 认识 rènshi: quen, làm quen (很高兴认识你！)."},{"src":"/images/truc-quan/hsk1v3/bai-2/the-ten.webp","w":720,"h":540,"chu":"","ten":"名字","py":"míngzi","vn":"tên","giai":"Thẻ tên để ghi 名字 míngzi — tên của mình, để người khác biết mình tên là gì."},{"src":"/images/truc-quan/hsk1v3/bai-2/do-ca-phe.webp","w":720,"h":540,"chu":"","ten":"对不起","py":"duìbuqǐ","vn":"xin lỗi","giai":"Lỡ tay làm đổ cà phê của bạn — phải nói ngay 对不起 duìbuqǐ: xin lỗi."},{"src":"/images/truc-quan/hsk1v3/bai-2/nhay-vui.webp","w":720,"h":540,"chu":"","ten":"高兴","py":"gāoxìng","vn":"vui, vui vẻ","giai":"Nhảy cẫng lên vì vui quá — 高兴 gāoxìng: vui, vui vẻ."}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-2/the-ten.webp","w":720,"h":540,"chu":"名字 — thẻ ghi tên"}],"tu":[{"i":0,"zh":"请问","py":"qǐngwèn","pos":"Động từ","vn":"xin hỏi","hv":"thỉnh vấn","cum":[],"vd":[{"zh":"请问，你叫什么名字？","py":"Qǐngwèn, nǐ jiào shénme míngzi?","vn":"Xin hỏi, bạn tên là gì?"}]},{"i":4,"zh":"名字","py":"míngzi","pos":"Danh từ","vn":"tên","hv":"danh tự","cum":[{"zh":"中文名字","py":"zhōngwén míngzi","vn":"tên tiếng Trung"}],"vd":[{"zh":"你叫什么名字？","py":"Nǐ jiào shénme míngzi?","vn":"Bạn tên là gì?"}]}]},{"anh":[],"tu":[{"i":2,"zh":"叫","py":"jiào","pos":"Động từ","vn":"gọi là, tên là","hv":"khiếu","cum":[{"zh":"叫什么名字","py":"jiào shénme míngzi","vn":"tên là gì"}],"vd":[{"zh":"我叫李文。","py":"Wǒ jiào Lǐ Wén.","vn":"Mình tên là Lý Văn."}]},{"i":3,"zh":"什么","py":"shénme","pos":"Đại từ","vn":"gì, cái gì","hv":"thập ma","cum":[{"zh":"是什么","py":"shì shénme","vn":"là cái gì"}],"vd":[{"zh":"你叫什么？——我叫AI小语。","py":"Nǐ jiào shénme? — Wǒ jiào AI Xiǎoyǔ.","vn":"Bạn tên gì? — Mình tên là AI Tiểu Ngữ."}]}]},{"anh":[],"tu":[{"i":1,"zh":"你","py":"nǐ","pos":"Đại từ","vn":"bạn, anh, chị, em","hv":"nhĩ","cum":[{"zh":"谢谢你","py":"xièxie nǐ","vn":"cảm ơn bạn"}],"vd":[{"zh":"你好，安妮！","py":"Nǐ hǎo, Ānnī!","vn":"Chào Annie!"}]},{"i":5,"zh":"我","py":"wǒ","pos":"Đại từ","vn":"tôi, mình","hv":"ngã","cum":[],"vd":[{"zh":"我不是老师，我是学生。","py":"Wǒ bú shì lǎoshī, wǒ shì xuésheng.","vn":"Tôi không phải giáo viên, tôi là học sinh."}]}]},{"anh":[],"tu":[{"i":7,"zh":"是","py":"shì","pos":"Động từ","vn":"là","hv":"thị","cum":[{"zh":"是学生","py":"shì xuésheng","vn":"là học sinh"},{"zh":"是老师","py":"shì lǎoshī","vn":"là giáo viên"}],"vd":[{"zh":"我是白家月。","py":"Wǒ shì Bái Jiāyuè.","vn":"Tôi là Bạch Gia Nguyệt."}]},{"i":6,"zh":"不","py":"bù","pos":"Phó từ","vn":"không","hv":"bất","cum":[{"zh":"不客气","py":"bú kèqi","vn":"không có gì"},{"zh":"不认识","py":"bú rènshi","vn":"không quen"}],"vd":[{"zh":"我不是安妮。","py":"Wǒ bú shì Ānnī.","vn":"Tôi không phải là Annie."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-2/do-ca-phe.webp","w":720,"h":540,"chu":"对不起！— 没关系！"}],"tu":[{"i":8,"zh":"对不起","py":"duìbuqǐ","pos":"Động từ","vn":"xin lỗi","hv":"đối bất khởi","cum":[],"vd":[{"zh":"对不起，王老师！","py":"Duìbuqǐ, Wáng lǎoshī!","vn":"Em xin lỗi cô Vương ạ!"}]},{"i":9,"zh":"没关系","py":"méi guānxi","pos":"Cụm từ","vn":"không sao, không có gì","hv":"một quan hệ","cum":[],"vd":[{"zh":"没关系！","py":"Méi guānxi!","vn":"Không sao!"}]}]},{"anh":[],"tu":[{"i":10,"zh":"没事","py":"méishì","pos":"Động từ","vn":"không sao, không có gì","hv":"một sự","cum":[],"vd":[{"zh":"没事！没事！","py":"Méishì! Méishì!","vn":"Không sao đâu! Không sao đâu!"}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-2/nhay-vui.webp","w":720,"h":540,"chu":"很高兴！— vui quá!"}],"tu":[{"i":11,"zh":"很","py":"hěn","pos":"Phó từ","vn":"rất","hv":"ngận","cum":[{"zh":"很好","py":"hěn hǎo","vn":"rất tốt"},{"zh":"很高兴","py":"hěn gāoxìng","vn":"rất vui"}],"vd":[{"zh":"我很好，谢谢你！","py":"Wǒ hěn hǎo, xièxie nǐ!","vn":"Mình khỏe lắm, cảm ơn bạn!"}]},{"i":12,"zh":"高兴","py":"gāoxìng","pos":"Tính từ","vn":"vui, vui vẻ","hv":"cao hứng","cum":[{"zh":"不高兴","py":"bù gāoxìng","vn":"không vui"}],"vd":[{"zh":"很高兴认识你。","py":"Hěn gāoxìng rènshi nǐ.","vn":"Rất vui được làm quen với bạn."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-1/bat-tay.webp","w":720,"h":540,"chu":"认识你很高兴！— bắt tay làm quen"}],"tu":[{"i":13,"zh":"认识","py":"rènshi","pos":"Động từ","vn":"quen, làm quen, nhận biết","hv":"nhận thức","cum":[{"zh":"认识你","py":"rènshi nǐ","vn":"quen bạn"},{"zh":"认识老师","py":"rènshi lǎoshī","vn":"quen thầy"}],"vd":[{"zh":"我认识王老师。","py":"Wǒ rènshi Wáng lǎoshī.","vn":"Tôi quen cô Vương."}]},{"i":14,"zh":"也","py":"yě","pos":"Phó từ","vn":"cũng","hv":"dã","cum":[{"zh":"也是","py":"yě shì","vn":"cũng là"},{"zh":"也很高兴","py":"yě hěn gāoxìng","vn":"cũng rất vui"}],"vd":[{"zh":"认识你我也很高兴。","py":"Rènshi nǐ wǒ yě hěn gāoxìng.","vn":"Quen biết bạn tôi cũng rất vui."},{"zh":"王老师也很高兴。","py":"Wáng lǎoshī yě hěn gāoxìng.","vn":"Cô Vương cũng rất vui."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"王老师","anh":"/images/nhan-vat/yifei.svg"},{"ten":"陈天中","anh":"/images/nhan-vat/chen.svg"}],[{"ten":"陈天中","anh":"/images/nhan-vat/chen.svg"},{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"}],[{"ten":"李文","anh":"/images/nhan-vat/liwen.svg"},{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"}]],"anh":[null,null,{"src":"/images/truc-quan/hsk1v3/bai-1/bat-tay.webp","w":720,"h":540,"chu":"Lần đầu gặp nhau thường bắt tay."}]},"nguonAnh":[{"anh":"/images/truc-quan/hsk1v3/bai-1/bat-tay.webp","tacPham":"Handshake (Workshop Cologne '06)","tacGia":"Tobias Wolter","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=690035"},{"anh":"/images/truc-quan/hsk1v3/bai-2/the-ten.webp","tacPham":"Name Tag","tacGia":"Daragang Nagueña","giayPhep":"CC BY 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=175527590"},{"anh":"/images/truc-quan/hsk1v3/bai-2/do-ca-phe.webp","tacPham":"Coffee beans spilling out of a cup","tacGia":"Christoph","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=46261267"},{"anh":"/images/truc-quan/hsk1v3/bai-2/nhay-vui.webp","tacPham":"Sunset-1176695","tacGia":"j_nnesk_sser (Pixabay)","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=52643902"}]};
// ==== hết trucQuanData ====
