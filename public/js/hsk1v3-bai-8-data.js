// ══════════════════════════════════════════
// DATA — HSK1 (3.0 Mới) Bài 8: 我爸爸也在医院工作
// Nguồn: Giáo trình New HSK 1 (chuẩn 3.0) - Trung Việt, NXB Dân Trí
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "房间",
    "py": "fángjiān",
    "pos": "Danh từ",
    "vn": "căn phòng",
    "hv": "phòng gian",
    "em": "🚪",
    "lesson": 1,
    "ex_zh": "房间外有一只小猫。",
    "ex_py": "Fángjiān wài yǒu yì zhī xiǎo māo.",
    "ex_vn": "Ngoài phòng có một con mèo nhỏ.",
    "exList": [
      {
        "zh": "房间外有一只小猫。",
        "py": "Fángjiān wài yǒu yì zhī xiǎo māo.",
        "vn": "Ngoài phòng có một con mèo nhỏ."
      }
    ],
    "hanzi": [
      {
        "c": "房",
        "p": "fáng",
        "type": "上下结构 · Trên-dưới",
        "st": 8,
        "ord": "户 (hộ) trên → 方 (phương) dưới",
        "rad": "户 (hộ – cửa, nhà)",
        "mean": "phòng, nhà",
        "tip": "户(cửa nhà) + 方(phương hướng, âm đọc) → nơi có CỬA để bước vào, một PHÒNG riêng trong nhà → PHÒNG, NHÀ.",
        "cf": "防 (fáng – \"phòng ngừa\", bộ 阝)",
        "w": "房间 / 厨房 / 书房"
      },
      {
        "c": "间",
        "p": "jiān",
        "type": "半包围结构 · Bán bao vây",
        "st": 7,
        "ord": "门 (môn) bao ba mặt → 日 (nhật) ở giữa",
        "rad": "门 (môn – cửa lớn, cổng)",
        "mean": "gian, khoảng, giữa",
        "tip": "门(cánh cổng) bao quanh 日(mặt trời) → ánh sáng lọt qua KHE giữa hai cánh cửa → GIAN, KHOẢNG GIỮA.",
        "cf": "问 (wèn – \"hỏi\", cũng bộ 门 nhưng bên trong là 口)",
        "w": "房间 / 中间 / 时间"
      }
    ],
    "colloFull": [
      {
        "zh": "我的房间",
        "py": "wǒ de fángjiān",
        "vn": "phòng của tôi"
      },
      {
        "zh": "房间里",
        "py": "fángjiān li",
        "vn": "trong phòng"
      },
      {
        "zh": "一个房间",
        "py": "yí gè fángjiān",
        "vn": "một căn phòng"
      },
      {
        "zh": "漂亮的房间",
        "py": "piàoliang de fángjiān",
        "vn": "căn phòng đẹp"
      }
    ],
    "patterns": [
      {
        "s": "房间 + 里",
        "m": "Trong phòng — 里 đứng sau danh từ"
      },
      {
        "s": "房 + 间",
        "m": "Gian (间) nhà (房)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Phòng của tôi rất đẹp.",
        "answer": "我的房间很漂亮。",
        "answerPy": "Wǒ de fángjiān hěn piàoliang.",
        "note": "我的房间 — phòng của tôi.",
        "pair": "很 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Trong phòng có một cái bàn.",
        "answer": "房间里有一个桌子。",
        "answerPy": "Fángjiān li yǒu yí ge zhuōzi.",
        "note": "Câu tồn tại: nơi chốn đứng đầu, rồi mới đến 有.",
        "pair": "nơi chốn + 有 + N"
      }
    ]
  },
  {
    "n": 2,
    "zh": "外",
    "py": "wài",
    "pos": "Danh từ",
    "vn": "ngoài, bên ngoài",
    "hv": "ngoại",
    "em": "🌳",
    "lesson": 1,
    "ex_zh": "房间外有一只小猫。",
    "ex_py": "Fángjiān wài yǒu yì zhī xiǎo māo.",
    "ex_vn": "Ngoài phòng có một con mèo nhỏ.",
    "exList": [
      {
        "zh": "房间外有一只小猫。",
        "py": "Fángjiān wài yǒu yì zhī xiǎo māo.",
        "vn": "Ngoài phòng có một con mèo nhỏ."
      },
      {
        "zh": "我们去书店外吧。",
        "py": "Wǒmen qù shūdiàn wài ba.",
        "vn": "Chúng ta ra ngoài hiệu sách đi."
      }
    ],
    "hanzi": [
      {
        "c": "外",
        "p": "wài",
        "type": "左右结构 · Trái-phải",
        "st": 5,
        "ord": "夕 (tịch) trái → 卜 (bốc) phải",
        "rad": "夕 (tịch – buổi tối)",
        "mean": "ngoài, bên ngoài",
        "tip": "夕(buổi tối) + 卜(bói toán, đoán việc) → ngày xưa xem bói thường làm NGOÀI trời vào buổi tối → NGOÀI, BÊN NGOÀI.",
        "cf": "处 (chù – \"nơi, chỗ\")",
        "w": "房间外 / 外面"
      }
    ],
    "colloFull": [
      {
        "zh": "房间外",
        "py": "fángjiān wài",
        "vn": "ngoài phòng"
      },
      {
        "zh": "家外",
        "py": "jiā wài",
        "vn": "ngoài nhà"
      },
      {
        "zh": "门外",
        "py": "mén wài",
        "vn": "ngoài cửa"
      },
      {
        "zh": "在外",
        "py": "zài wài",
        "vn": "ở bên ngoài"
      }
    ],
    "patterns": [
      {
        "s": "danh từ + 外",
        "m": "Bên ngoài cái gì: 房间外"
      },
      {
        "s": "外 ↔ 里",
        "m": "Ngoài ↔ trong — cả hai đều đứng SAU danh từ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Con mèo ở ngoài phòng.",
        "answer": "猫在房间外。",
        "answerPy": "Māo zài fángjiān wài.",
        "note": "外 đứng SAU danh từ.",
        "pair": "在……外"
      },
      {
        "promptLang": "vi",
        "prompt": "Ngoài nhà có một con chó.",
        "answer": "家外有一只狗。",
        "answerPy": "Jiā wài yǒu yì zhī gǒu.",
        "note": "外 ↔ 里 — ngoài và trong.",
        "pair": "nơi chốn + 有 + N"
      }
    ]
  },
  {
    "n": 3,
    "zh": "只",
    "py": "zhī",
    "pos": "Lượng từ",
    "vn": "con (chim, chó, mèo...)",
    "hv": "chích",
    "em": "🐾",
    "lesson": 1,
    "ex_zh": "房间外有一只小猫。",
    "ex_py": "Fángjiān wài yǒu yì zhī xiǎo māo.",
    "ex_vn": "Ngoài phòng có một con mèo nhỏ.",
    "exList": [
      {
        "zh": "房间外有一只小猫。",
        "py": "Fángjiān wài yǒu yì zhī xiǎo māo.",
        "vn": "Ngoài phòng có một con mèo nhỏ."
      }
    ],
    "hanzi": [
      {
        "c": "只",
        "p": "zhī",
        "type": "上下结构 · Trên-dưới",
        "st": 5,
        "ord": "口 (khẩu) trên → 八 (bát, biến thể) dưới",
        "rad": "口 (khẩu – miệng)",
        "mean": "lượng từ đếm con vật, chiếc; chỉ (phó từ)",
        "tip": "口(miệng kêu) trên + 八(hình đôi cánh chia tách) dưới → hình con chim nhỏ đang đậu, dùng để đếm từng CON vật, CHIẾC đồ vật lẻ → CON, CHIẾC.",
        "cf": "兄 (xiōng – \"anh trai\", cũng có 口 trên nhưng dưới là 儿)",
        "w": "一只猫 / 只是 / 两只"
      }
    ],
    "colloFull": [
      {
        "zh": "一只猫",
        "py": "yì zhī māo",
        "vn": "một con mèo"
      },
      {
        "zh": "两只狗",
        "py": "liǎng zhī gǒu",
        "vn": "hai con chó"
      },
      {
        "zh": "三只小猫",
        "py": "sān zhī xiǎo māo",
        "vn": "ba con mèo con"
      },
      {
        "zh": "那只猫",
        "py": "nà zhī māo",
        "vn": "con mèo kia"
      }
    ],
    "patterns": [
      {
        "s": "số + 只 + con vật",
        "m": "Lượng từ 只 dùng cho chim, mèo, chó"
      },
      {
        "s": "Không nói 一个猫 — con vật nhỏ dùng 只"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nhà tôi có hai con chó.",
        "answer": "我家有两只狗。",
        "answerPy": "Wǒ jiā yǒu liǎng zhī gǒu.",
        "note": "Con vật nhỏ dùng lượng từ 只, không dùng 个.",
        "pair": "……有……"
      },
      {
        "promptLang": "vi",
        "prompt": "Con mèo kia rất nhỏ.",
        "answer": "那只猫很小。",
        "answerPy": "Nà zhī māo hěn xiǎo.",
        "note": "那只猫 — con mèo kia.",
        "pair": "很 + Adj"
      }
    ]
  },
  {
    "n": 4,
    "zh": "小",
    "py": "xiǎo",
    "pos": "Tính từ",
    "vn": "nhỏ, bé",
    "hv": "tiểu",
    "em": "🔹",
    "lesson": 1,
    "ex_zh": "房间外有一只小猫。",
    "ex_py": "Fángjiān wài yǒu yì zhī xiǎo māo.",
    "ex_vn": "Ngoài phòng có một con mèo nhỏ.",
    "exList": [
      {
        "zh": "房间外有一只小猫。",
        "py": "Fángjiān wài yǒu yì zhī xiǎo māo.",
        "vn": "Ngoài phòng có một con mèo nhỏ."
      }
    ],
    "hanzi": [
      {
        "c": "小",
        "p": "xiǎo",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "亅 (móc) giữa → 丶丶 (hai chấm) hai bên",
        "rad": "小 (tiểu – tự thành bộ)",
        "mean": "nhỏ, bé",
        "tip": "Nét móc ở giữa như một vật bị tách ra hai mảnh nhỏ hai bên → NHỎ, BÉ.",
        "cf": "少 (shǎo – \"ít\", thêm một nét phẩy so với 小)",
        "w": "小猫 / 小心 / 多小"
      }
    ],
    "colloFull": [
      {
        "zh": "小猫",
        "py": "xiǎo māo",
        "vn": "mèo con"
      },
      {
        "zh": "小狗",
        "py": "xiǎo gǒu",
        "vn": "chó con"
      },
      {
        "zh": "很小",
        "py": "hěn xiǎo",
        "vn": "rất nhỏ"
      },
      {
        "zh": "小房间",
        "py": "xiǎo fángjiān",
        "vn": "căn phòng nhỏ"
      }
    ],
    "patterns": [
      {
        "s": "小 + danh từ",
        "m": "Nhỏ, bé: 小猫 · 小房间"
      },
      {
        "s": "小 ↔ 大",
        "m": "Nhỏ ↔ lớn"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Con mèo con này cực kỳ đáng yêu.",
        "answer": "这只小猫非常漂亮。",
        "answerPy": "Zhè zhī xiǎo māo fēicháng piàoliang.",
        "note": "小 đứng trước danh từ làm định ngữ.",
        "pair": "非常 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Phòng của tôi không lớn.",
        "answer": "我的房间不大。",
        "answerPy": "Wǒ de fángjiān bú dà.",
        "note": "小 ↔ 大 — nhỏ và lớn.",
        "pair": "不 + Adj"
      }
    ]
  },
  {
    "n": 5,
    "zh": "猫",
    "py": "māo",
    "pos": "Danh từ",
    "vn": "con mèo",
    "hv": "miêu",
    "em": "🐱",
    "lesson": 1,
    "ex_zh": "这只小猫真漂亮！",
    "ex_py": "Zhè zhī xiǎo māo zhēn piàoliang!",
    "ex_vn": "Con mèo nhỏ này thật xinh đẹp!",
    "exList": [
      {
        "zh": "房间外有一只小猫。",
        "py": "Fángjiān wài yǒu yì zhī xiǎo māo.",
        "vn": "Ngoài phòng có một con mèo nhỏ."
      },
      {
        "zh": "这只小猫真漂亮！",
        "py": "Zhè zhī xiǎo māo zhēn piàoliang!",
        "vn": "Con mèo nhỏ này thật xinh đẹp!"
      }
    ],
    "hanzi": [
      {
        "c": "猫",
        "p": "māo",
        "type": "左右结构 · Trái-phải",
        "st": 11,
        "ord": "犭(khuyển) trái → 苗(miêu) phải",
        "rad": "犭 (khuyển – thú vật, biến thể)",
        "mean": "con mèo",
        "tip": "犭(loài thú) + 苗(mượn âm) → CON MÈO.",
        "cf": "描 (miáo – \"miêu tả\")",
        "w": "小猫"
      }
    ],
    "colloFull": [
      {
        "zh": "一只猫",
        "py": "yì zhī māo",
        "vn": "một con mèo"
      },
      {
        "zh": "小猫",
        "py": "xiǎo māo",
        "vn": "mèo con"
      },
      {
        "zh": "我的猫",
        "py": "wǒ de māo",
        "vn": "con mèo của tôi"
      },
      {
        "zh": "看见猫",
        "py": "kànjiàn māo",
        "vn": "nhìn thấy mèo"
      }
    ],
    "patterns": [
      {
        "s": "một + 只 + 猫",
        "m": "Lượng từ của 猫 là 只"
      },
      {
        "s": "猫 có bộ 犭 (thú) bên trái, giống chữ chỉ con vật khác"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Con mèo ở dưới bàn.",
        "answer": "猫在桌子下。",
        "answerPy": "Māo zài zhuōzi xià.",
        "note": "在 ở đây là động từ, nghĩa là ở.",
        "pair": "在……下"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi không nhìn thấy con mèo của bạn.",
        "answer": "我没看见你的猫。",
        "answerPy": "Wǒ méi kànjiàn nǐ de māo.",
        "note": "Việc đã qua mà không xảy ra thì dùng 没.",
        "pair": "没 + V"
      }
    ]
  },
  {
    "n": 6,
    "zh": "没",
    "py": "méi",
    "pos": "Phó từ",
    "vn": "không, chưa",
    "hv": "một",
    "em": "🚫",
    "lesson": 1,
    "ex_zh": "我没看见，它在哪儿呢？",
    "ex_py": "Wǒ méi kànjiàn, tā zài nǎr ne?",
    "ex_vn": "Mình không nhìn thấy, nó ở đâu nhỉ?",
    "exList": [
      {
        "zh": "我没看见，它在哪儿呢？",
        "py": "Wǒ méi kànjiàn, tā zài nǎr ne?",
        "vn": "Mình không nhìn thấy, nó ở đâu nhỉ?"
      }
    ],
    "hanzi": [
      {
        "c": "没",
        "p": "méi",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "氵(thuỷ) trái → 殳(biến thể) phải",
        "rad": "氵 (thuỷ – nước)",
        "mean": "không, không có",
        "tip": "氵(nước) + 殳(cây gậy khuấy) → nước bị khuấy tan biến mất → KHÔNG CÓ, CHƯA.",
        "cf": "汉 (hàn – \"Hán\")",
        "w": "没看见 / 没吃"
      }
    ],
    "colloFull": [
      {
        "zh": "没看见",
        "py": "méi kànjiàn",
        "vn": "không nhìn thấy"
      },
      {
        "zh": "没有",
        "py": "méiyǒu",
        "vn": "không có"
      },
      {
        "zh": "没事",
        "py": "méishì",
        "vn": "không có việc gì"
      },
      {
        "zh": "没去",
        "py": "méi qù",
        "vn": "không đi"
      }
    ],
    "patterns": [
      {
        "s": "没 + động từ",
        "m": "Phủ định việc ĐÃ QUA: 我没看见"
      },
      {
        "s": "没 (việc đã qua không xảy ra) ≠ 不 (không muốn, không phải)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi không nhìn thấy thầy.",
        "answer": "我没看见老师。",
        "answerPy": "Wǒ méi kànjiàn lǎoshī.",
        "note": "没 phủ định việc đã qua.",
        "pair": "没 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm nay tôi không đi hiệu sách.",
        "answer": "今天我没去书店。",
        "answerPy": "Jīntiān wǒ méi qù shūdiàn.",
        "note": "没去 — đã không đi; 不去 — không định đi.",
        "pair": "没 + V"
      }
    ]
  },
  {
    "n": 7,
    "zh": "看见",
    "py": "kànjiàn",
    "pos": "Động từ",
    "vn": "nhìn thấy, trông thấy",
    "hv": "khán kiến",
    "em": "👀",
    "lesson": 1,
    "ex_zh": "我没看见，它在哪儿呢？",
    "ex_py": "Wǒ méi kànjiàn, tā zài nǎr ne?",
    "ex_vn": "Mình không nhìn thấy, nó ở đâu nhỉ?",
    "exList": [
      {
        "zh": "我没看见，它在哪儿呢？",
        "py": "Wǒ méi kànjiàn, tā zài nǎr ne?",
        "vn": "Mình không nhìn thấy, nó ở đâu nhỉ?"
      }
    ],
    "hanzi": [
      {
        "c": "看",
        "p": "kàn",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "手 (thủ, biến thể) trên → 目 (mục) dưới",
        "rad": "目 (mục – mắt)",
        "mean": "xem, nhìn",
        "tip": "手(bàn tay) che phía trên 目(mắt) → dùng tay che nắng để NHÌN cho rõ → XEM, NHÌN.",
        "cf": "着 (zhe/zháo – trợ từ, cũng có 目 ở phía dưới)",
        "w": "看见 / 看书 / 好看"
      },
      {
        "c": "见",
        "p": "jiàn",
        "type": "上下结构 · Trên-dưới",
        "st": 4,
        "ord": "目 (biến thể, con mắt) trên → 儿 (nhi) dưới",
        "rad": "见 (kiến – tự thành bộ)",
        "mean": "nhìn thấy, gặp",
        "tip": "Trên là hình con MẮT (目 biến thể) mở to, dưới là 儿(người đang bước tới) → người mở mắt NHÌN THẤY sự vật, hoặc bước tới GẶP nhau.",
        "cf": "贝 (bèi – \"vỏ sò, tiền\", hình dáng khá giống 见)",
        "w": "看见 / 见面 / 再见"
      }
    ],
    "colloFull": [
      {
        "zh": "看见猫",
        "py": "kànjiàn māo",
        "vn": "nhìn thấy mèo"
      },
      {
        "zh": "没看见",
        "py": "méi kànjiàn",
        "vn": "không nhìn thấy"
      },
      {
        "zh": "看见老师",
        "py": "kànjiàn lǎoshī",
        "vn": "nhìn thấy thầy"
      },
      {
        "zh": "看见了",
        "py": "kànjiàn le",
        "vn": "thấy rồi"
      }
    ],
    "patterns": [
      {
        "s": "看见 + đối tượng",
        "m": "Nhìn và THẤY được — 见 là kết quả của 看"
      },
      {
        "s": "看 (nhìn) là hành động; 看见 (thấy) là kết quả"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi nhìn thấy con chó ở ngoài phòng.",
        "answer": "我在房间外看见狗了。",
        "answerPy": "Wǒ zài fángjiān wài kànjiàn gǒu le.",
        "note": "看见 là kết quả của 看.",
        "pair": "看见……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Bạn có nhìn thấy con mèo của tôi không?",
        "answer": "你看见我的猫了吗？",
        "answerPy": "Nǐ kànjiàn wǒ de māo le ma?",
        "note": "了 cho thấy việc vừa xảy ra.",
        "pair": "……吗？"
      }
    ]
  },
  {
    "n": 8,
    "zh": "桌子",
    "py": "zhuōzi",
    "pos": "Danh từ",
    "vn": "bàn, cái bàn",
    "hv": "trác tử",
    "em": "🪑",
    "lesson": 1,
    "ex_zh": "它在桌子下呢。",
    "ex_py": "Tā zài zhuōzi xià ne.",
    "ex_vn": "Nó ở dưới bàn kìa.",
    "exList": [
      {
        "zh": "它在桌子下呢。",
        "py": "Tā zài zhuōzi xià ne.",
        "vn": "Nó ở dưới bàn kìa."
      }
    ],
    "hanzi": [
      {
        "c": "桌",
        "p": "zhuō",
        "type": "上下结构 · Trên-dưới",
        "st": 10,
        "ord": "⺊ (biến thể, giống mặt bàn) trên → 木 (mộc) dưới",
        "rad": "木 (mộc – gỗ, cây)",
        "mean": "cái bàn",
        "tip": "Phần trên tượng trưng cho mặt bàn phẳng, phần dưới là 木(gỗ) → chiếc BÀN đóng bằng GỖ, có mặt phẳng để đặt đồ → BÀN.",
        "cf": "卓 (zhuó – \"xuất sắc, kiệt xuất\", phần trên giống nhau nhưng dưới là 十)",
        "w": "桌子 / 书桌"
      },
      {
        "c": "子",
        "p": "zi",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "了 (biến thể) → 一 (ngang)",
        "rad": "子 (tử – tự thành bộ)",
        "mean": "con, hậu tố danh từ",
        "tip": "Hình đứa TRẺ nhỏ với cái đầu to và hai tay dang rộng → CON, ĐỨA TRẺ; thường dùng làm hậu tố danh từ như 桌子, 房子.",
        "cf": "孑 (jié – \"cô độc, lẻ loi\", thiếu một nét ngang so với 子)",
        "w": "桌子 / 孩子 / 儿子"
      }
    ],
    "colloFull": [
      {
        "zh": "桌子下",
        "py": "zhuōzi xià",
        "vn": "dưới bàn"
      },
      {
        "zh": "一个桌子",
        "py": "yí gè zhuōzi",
        "vn": "một cái bàn"
      },
      {
        "zh": "桌子上",
        "py": "zhuōzi shàng",
        "vn": "trên bàn"
      },
      {
        "zh": "这个桌子",
        "py": "zhège zhuōzi",
        "vn": "cái bàn này"
      }
    ],
    "patterns": [
      {
        "s": "桌子 + 上 / 下",
        "m": "Từ chỉ vị trí đứng SAU danh từ"
      },
      {
        "s": "桌 + 子",
        "m": "子 là đuôi từ đọc nhẹ, giống 饺子 · 包子"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trên bàn có một cái máy tính.",
        "answer": "桌子上有一个电脑。",
        "answerPy": "Zhuōzi shang yǒu yí ge diànnǎo.",
        "note": "桌子上 — trên bàn.",
        "pair": "nơi chốn + 有 + N"
      },
      {
        "promptLang": "vi",
        "prompt": "Cái bàn này rất lớn.",
        "answer": "这个桌子很大。",
        "answerPy": "Zhège zhuōzi hěn dà.",
        "note": "这个桌子 — cái bàn này.",
        "pair": "很 + Adj"
      }
    ]
  },
  {
    "n": 9,
    "zh": "下",
    "py": "xià",
    "pos": "Danh từ",
    "vn": "dưới, bên dưới",
    "hv": "hạ",
    "em": "⬇️",
    "lesson": 1,
    "ex_zh": "它在桌子下呢。",
    "ex_py": "Tā zài zhuōzi xià ne.",
    "ex_vn": "Nó ở dưới bàn kìa.",
    "exList": [
      {
        "zh": "它在桌子下呢。",
        "py": "Tā zài zhuōzi xià ne.",
        "vn": "Nó ở dưới bàn kìa."
      }
    ],
    "hanzi": [
      {
        "c": "下",
        "p": "xià",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "一 (ngang, đường mốc) → 卜 (biến thể) dưới",
        "rad": "一 (nhất – một, tự thành bộ)",
        "mean": "dưới, bên dưới; xuống",
        "tip": "Một nét NGANG làm đường mốc, nét chấm/móc nằm phía DƯỚI đường mốc đó → DƯỚI, BÊN DƯỚI, XUỐNG.",
        "cf": "卡 (kǎ – \"thẻ, card\")",
        "w": "下面 / 桌子下 / 下午"
      }
    ],
    "colloFull": [
      {
        "zh": "桌子下",
        "py": "zhuōzi xià",
        "vn": "dưới bàn"
      },
      {
        "zh": "在桌子下",
        "py": "zài zhuōzi xià",
        "vn": "ở dưới bàn"
      },
      {
        "zh": "下面",
        "py": "xiàmiàn",
        "vn": "phía dưới"
      },
      {
        "zh": "下有",
        "py": "xià yǒu",
        "vn": "phía dưới có"
      }
    ],
    "patterns": [
      {
        "s": "danh từ + 下",
        "m": "Dưới cái gì: 桌子下"
      },
      {
        "s": "下 ↔ 上",
        "m": "Dưới ↔ trên — cả hai đều đứng SAU danh từ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Dưới bàn có gì?",
        "answer": "桌子下有什么？",
        "answerPy": "Zhuōzi xià yǒu shénme?",
        "note": "Câu hỏi có 什么 thì không thêm 吗.",
        "pair": "……有什么？"
      },
      {
        "promptLang": "vi",
        "prompt": "Con chó ở dưới bàn.",
        "answer": "狗在桌子下。",
        "answerPy": "Gǒu zài zhuōzi xià.",
        "note": "下 đứng SAU danh từ.",
        "pair": "在……下"
      }
    ]
  },
  {
    "n": 10,
    "zh": "漂亮",
    "py": "piàoliang",
    "pos": "Tính từ",
    "vn": "đẹp, xinh đẹp",
    "hv": "phiêu lượng",
    "em": "✨",
    "lesson": 1,
    "ex_zh": "这只小猫真漂亮！",
    "ex_py": "Zhè zhī xiǎo māo zhēn piàoliang!",
    "ex_vn": "Con mèo nhỏ này thật xinh đẹp!",
    "exList": [
      {
        "zh": "这只小猫真漂亮！",
        "py": "Zhè zhī xiǎo māo zhēn piàoliang!",
        "vn": "Con mèo nhỏ này thật xinh đẹp!"
      }
    ],
    "hanzi": [
      {
        "c": "漂",
        "p": "piào",
        "type": "左右结构 · Trái-phải",
        "st": 14,
        "ord": "氵 (thuỷ) trái → 票 (phiếu) phải",
        "rad": "氵 (thuỷ – nước)",
        "mean": "đẹp, xinh (trong 漂亮); trôi nổi",
        "tip": "氵(nước) + 票(nhẹ như tờ vé bay) → vật nhẹ TRÔI NỔI thanh thoát trên mặt nước, trông thanh nhã → ĐẸP, XINH ĐẸP.",
        "cf": "飘 (piāo – \"bay phất phơ\", cũng từ 票 nhưng đi với bộ 风)",
        "w": "漂亮 / 漂洗"
      },
      {
        "c": "亮",
        "p": "liàng",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "亠 (đầu) → 口 (khẩu) → 儿 (nhi) từ trên xuống",
        "rad": "亠 (đầu – nắp, mái)",
        "mean": "sáng, sáng rõ",
        "tip": "Trên là mái nhà và cửa sổ (亠, 口), dưới là 儿(người) đứng nhìn ra luồng ÁNH SÁNG → SÁNG, SÁNG RÕ, RẠNG RỠ.",
        "cf": "立 (lì – \"đứng\", phần trên có hình dáng gần giống 亮)",
        "w": "漂亮 / 明亮 / 天亮"
      }
    ],
    "colloFull": [
      {
        "zh": "很漂亮",
        "py": "hěn piàoliang",
        "vn": "rất đẹp"
      },
      {
        "zh": "非常漂亮",
        "py": "fēicháng piàoliang",
        "vn": "cực kỳ đẹp"
      },
      {
        "zh": "漂亮的房间",
        "py": "piàoliang de fángjiān",
        "vn": "căn phòng đẹp"
      },
      {
        "zh": "不漂亮",
        "py": "bú piàoliang",
        "vn": "không đẹp"
      }
    ],
    "patterns": [
      {
        "s": "很 / 非常 + 漂亮",
        "m": "Rất đẹp, cực kỳ đẹp"
      },
      {
        "s": "漂亮 nói về người và đồ vật; 好看 nói được cả phim và sách"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Căn phòng này cực kỳ đẹp!",
        "answer": "这个房间非常漂亮！",
        "answerPy": "Zhège fángjiān fēicháng piàoliang!",
        "note": "非常 nhấn mạnh hơn 很.",
        "pair": "非常 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Cái bàn này không đẹp.",
        "answer": "这个桌子不漂亮。",
        "answerPy": "Zhège zhuōzi bú piàoliang.",
        "note": "Phủ định tính từ thì bỏ 很, dùng 不.",
        "pair": "不 + Adj"
      }
    ]
  },
  {
    "n": 11,
    "zh": "在",
    "py": "zài",
    "pos": "Giới từ",
    "vn": "ở, tại",
    "hv": "tại",
    "em": "📍",
    "lesson": 2,
    "ex_zh": "在学校书店前见吧。",
    "ex_py": "Zài xuéxiào shūdiàn qián jiàn ba.",
    "ex_vn": "Gặp nhau ở trước hiệu sách của trường nhé.",
    "exList": [
      {
        "zh": "在学校书店前见吧。",
        "py": "Zài xuéxiào shūdiàn qián jiàn ba.",
        "vn": "Gặp nhau ở trước hiệu sách của trường nhé."
      },
      {
        "zh": "我爸爸也在医院工作。",
        "py": "Wǒ bàba yě zài yīyuàn gōngzuò.",
        "vn": "Bố tôi cũng làm việc ở bệnh viện."
      }
    ],
    "hanzi": [
      {
        "c": "在",
        "p": "zài",
        "type": "半包围结构 · Bán bao vây",
        "st": 6,
        "ord": "才 (biến thể) trên trái bao → 土 (thổ) dưới phải",
        "rad": "土 (thổ – đất)",
        "mean": "ở, tại, đang (tồn tại)",
        "tip": "才(mầm cây/bàn tay, biến thể) mọc che phía trên + 土(đất) → vật mọc lên và TỒN TẠI trên mặt ĐẤT → Ở, TẠI, ĐANG.",
        "cf": "再 (zài – \"lại, nữa\", đồng âm nhưng khác nghĩa và khác bộ thủ)",
        "w": "在家 / 在学校 / 现在"
      }
    ],
    "colloFull": [
      {
        "zh": "在房间里",
        "py": "zài fángjiān li",
        "vn": "ở trong phòng"
      },
      {
        "zh": "在桌子下",
        "py": "zài zhuōzi xià",
        "vn": "ở dưới bàn"
      },
      {
        "zh": "在书店",
        "py": "zài shūdiàn",
        "vn": "ở hiệu sách"
      },
      {
        "zh": "在哪儿",
        "py": "zài nǎr",
        "vn": "ở đâu"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 在 + nơi chốn",
        "m": "Ai, cái gì ở đâu: 猫在桌子下"
      },
      {
        "s": "Sau 在 phải là NƠI CHỐN, không phải đồ vật trơ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bây giờ tôi ở trong hiệu sách.",
        "answer": "现在我在书店里。",
        "answerPy": "Xiànzài wǒ zài shūdiàn li.",
        "note": "Không có động từ khác thì 在 tự làm vị ngữ.",
        "pair": "在……里"
      },
      {
        "promptLang": "vi",
        "prompt": "Con mèo của bạn ở đâu?",
        "answer": "你的猫在哪儿？",
        "answerPy": "Nǐ de māo zài nǎr?",
        "note": "Câu có 哪儿 thì không thêm 吗.",
        "pair": "在哪儿？"
      }
    ]
  },
  {
    "n": 12,
    "zh": "学校",
    "py": "xuéxiào",
    "pos": "Danh từ",
    "vn": "trường học",
    "hv": "học hiệu",
    "em": "🏫",
    "lesson": 2,
    "ex_zh": "在学校书店前见吧。",
    "ex_py": "Zài xuéxiào shūdiàn qián jiàn ba.",
    "ex_vn": "Gặp nhau ở trước hiệu sách của trường nhé.",
    "exList": [
      {
        "zh": "在学校书店前见吧。",
        "py": "Zài xuéxiào shūdiàn qián jiàn ba.",
        "vn": "Gặp nhau ở trước hiệu sách của trường nhé."
      }
    ],
    "hanzi": [
      {
        "c": "学",
        "p": "xué",
        "type": "上下结构 · Trên-dưới",
        "st": 8,
        "ord": "丷 (biến thể) → 冖 (mịch) → 子 (tử) từ trên xuống",
        "rad": "子 (tử – con, trẻ em)",
        "mean": "học",
        "tip": "丷(tri thức toả ra hai bên) trên + 冖(mái trường) + 子(đứa trẻ) dưới → đứa trẻ ngồi trong mái trường tiếp thu tri thức → HỌC.",
        "cf": "觉 (jué/jiào – \"cảm giác/ngủ\", phần trên có hình dáng gần giống)",
        "w": "学校 / 学生 / 学习"
      },
      {
        "c": "校",
        "p": "xiào",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "木 (mộc) trái → 交 (giao) phải",
        "rad": "木 (mộc – gỗ, cây)",
        "mean": "trường học",
        "tip": "木(gỗ, chỉ bàn ghế) + 交(giao lưu, gặp gỡ) → nơi học sinh GIAO LƯU, học tập bên bàn ghế GỖ → TRƯỜNG HỌC.",
        "cf": "较 (jiào – \"so sánh\", cũng có 交 bên phải nhưng bộ 车)",
        "w": "学校 / 校门"
      }
    ],
    "colloFull": [
      {
        "zh": "去学校",
        "py": "qù xuéxiào",
        "vn": "đến trường"
      },
      {
        "zh": "在学校",
        "py": "zài xuéxiào",
        "vn": "ở trường"
      },
      {
        "zh": "学校里",
        "py": "xuéxiào li",
        "vn": "trong trường"
      },
      {
        "zh": "学校前",
        "py": "xuéxiào qián",
        "vn": "trước trường"
      }
    ],
    "patterns": [
      {
        "s": "去 / 在 + 学校",
        "m": "Đi học, ở trường"
      },
      {
        "s": "学 + 校",
        "m": "Nơi (校) để học (学)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trước trường có một hiệu sách.",
        "answer": "学校前有一个书店。",
        "answerPy": "Xuéxiào qián yǒu yí ge shūdiàn.",
        "note": "学校前 — trước trường.",
        "pair": "nơi chốn + 有 + N"
      },
      {
        "promptLang": "vi",
        "prompt": "Sáng mai tôi đến trường.",
        "answer": "明天上午我到学校。",
        "answerPy": "Míngtiān shàngwǔ wǒ dào xuéxiào.",
        "note": "到 nhấn việc đến nơi.",
        "pair": "到 + nơi chốn"
      }
    ]
  },
  {
    "n": 13,
    "zh": "书店",
    "py": "shūdiàn",
    "pos": "Danh từ",
    "vn": "hiệu sách, nhà sách",
    "hv": "thư điếm",
    "em": "📚",
    "lesson": 2,
    "ex_zh": "在学校书店前见吧。",
    "ex_py": "Zài xuéxiào shūdiàn qián jiàn ba.",
    "ex_vn": "Gặp nhau ở trước hiệu sách của trường nhé.",
    "exList": [
      {
        "zh": "在学校书店前见吧。",
        "py": "Zài xuéxiào shūdiàn qián jiàn ba.",
        "vn": "Gặp nhau ở trước hiệu sách của trường nhé."
      }
    ],
    "hanzi": [
      {
        "c": "书",
        "p": "shū",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "𠃌 (biến thể) → 一 → 乙 nét cong móc",
        "rad": "乙 (ất – biến thể, nét uốn)",
        "mean": "sách; viết, thư",
        "tip": "Hình cuộn giấy có nét bút cong lượn ghi chép chữ nghĩa lên trên → SÁCH, VIẾT, THƯ.",
        "cf": "己 (jǐ – \"bản thân, mình\", nét cong có hình dáng gần giống)",
        "w": "书店 / 看书 / 书包"
      },
      {
        "c": "店",
        "p": "diàn",
        "type": "半包围结构 · Bán bao vây",
        "st": 8,
        "ord": "广 (nghiễm) bao trên trái → 占 (chiếm) bên trong",
        "rad": "广 (nghiễm – mái nhà, nhà rộng)",
        "mean": "cửa hàng, tiệm",
        "tip": "广(mái nhà rộng) bao che + 占(chiếm giữ một chỗ để buôn bán) → nơi CHIẾM một khoảng dưới MÁI NHÀ để bán hàng → CỬA HÀNG, TIỆM.",
        "cf": "占 (zhàn – \"chiếm giữ\", thiếu bộ 广 so với 店)",
        "w": "书店 / 饭店 / 商店"
      }
    ],
    "colloFull": [
      {
        "zh": "去书店",
        "py": "qù shūdiàn",
        "vn": "đi hiệu sách"
      },
      {
        "zh": "在书店",
        "py": "zài shūdiàn",
        "vn": "ở hiệu sách"
      },
      {
        "zh": "书店里",
        "py": "shūdiàn li",
        "vn": "trong hiệu sách"
      },
      {
        "zh": "学校前的书店",
        "py": "xuéxiào qián de shūdiàn",
        "vn": "hiệu sách trước trường"
      }
    ],
    "patterns": [
      {
        "s": "去 / 在 + 书店",
        "m": "Đi hiệu sách, ở hiệu sách"
      },
      {
        "s": "书 + 店",
        "m": "Tiệm (店) bán sách (书) — cùng kiểu với 饭店"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chiều nay tôi muốn đi hiệu sách.",
        "answer": "今天下午我想去书店。",
        "answerPy": "Jīntiān xiàwǔ wǒ xiǎng qù shūdiàn.",
        "note": "书 + 店 — tiệm bán sách.",
        "pair": "想 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Trong hiệu sách có rất nhiều người.",
        "answer": "书店里有很多人。",
        "answerPy": "Shūdiàn li yǒu hěn duō rén.",
        "note": "书店里 — trong hiệu sách.",
        "pair": "nơi chốn + 有 + N"
      }
    ]
  },
  {
    "n": 14,
    "zh": "前",
    "py": "qián",
    "pos": "Danh từ",
    "vn": "trước, phía trước",
    "hv": "tiền",
    "em": "👉",
    "lesson": 2,
    "ex_zh": "在学校书店前见吧。",
    "ex_py": "Zài xuéxiào shūdiàn qián jiàn ba.",
    "ex_vn": "Gặp nhau ở trước hiệu sách của trường nhé.",
    "exList": [
      {
        "zh": "在学校书店前见吧。",
        "py": "Zài xuéxiào shūdiàn qián jiàn ba.",
        "vn": "Gặp nhau ở trước hiệu sách của trường nhé."
      }
    ],
    "hanzi": [
      {
        "c": "前",
        "p": "qián",
        "type": "上下结构 · Trên-dưới",
        "st": 9,
        "ord": "㸚(biến thể) trên → 刖(biến thể) dưới",
        "rad": "⺈ (đao, biến thể)",
        "mean": "trước, phía trước",
        "tip": "Hình chiếc thuyền tiến về phía trước → TRƯỚC, PHÍA TRƯỚC.",
        "cf": "煎 (jiān – \"chiên, rán\")",
        "w": "前面 / 以前"
      }
    ],
    "colloFull": [
      {
        "zh": "学校前",
        "py": "xuéxiào qián",
        "vn": "trước trường"
      },
      {
        "zh": "房间前",
        "py": "fángjiān qián",
        "vn": "trước phòng"
      },
      {
        "zh": "在前",
        "py": "zài qián",
        "vn": "ở phía trước"
      },
      {
        "zh": "前有",
        "py": "qián yǒu",
        "vn": "phía trước có"
      }
    ],
    "patterns": [
      {
        "s": "danh từ + 前",
        "m": "Phía trước cái gì: 学校前"
      },
      {
        "s": "前 (nơi chốn) và 前 (trước khi, thời gian) — cùng chữ, hai cách dùng"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hiệu sách ở phía trước trường.",
        "answer": "书店在学校前。",
        "answerPy": "Shūdiàn zài xuéxiào qián.",
        "note": "Từ chỉ vị trí đứng sau danh từ.",
        "pair": "在……前"
      },
      {
        "promptLang": "vi",
        "prompt": "Trước phòng tôi có một con chó.",
        "answer": "我房间前有一只狗。",
        "answerPy": "Wǒ fángjiān qián yǒu yì zhī gǒu.",
        "note": "房间前 — trước phòng.",
        "pair": "nơi chốn + 有 + N"
      }
    ]
  },
  {
    "n": 15,
    "zh": "能",
    "py": "néng",
    "pos": "Động từ năng nguyện",
    "vn": "có thể",
    "hv": "năng",
    "em": "💪",
    "lesson": 2,
    "ex_zh": "下午两点你能到吗？",
    "ex_py": "Xiàwǔ liǎng diǎn nǐ néng dào ma?",
    "ex_vn": "2 giờ chiều bạn đến được không?",
    "exList": [
      {
        "zh": "下午两点你能到吗？",
        "py": "Xiàwǔ liǎng diǎn nǐ néng dào ma?",
        "vn": "2 giờ chiều bạn đến được không?"
      },
      {
        "zh": "我能到。",
        "py": "Wǒ néng dào.",
        "vn": "Mình đến được."
      }
    ],
    "hanzi": [
      {
        "c": "能",
        "p": "néng",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "厶+月 (trái) → 匕+匕 (phải)",
        "rad": "月 (nhục – thịt, biến thể)",
        "mean": "có thể, có năng lực",
        "tip": "Chữ gốc vẽ hình con gấu (熊) với 月(thân thịt) và hai chân 匕匕 chắc khoẻ → con vật CÓ NĂNG LỰC làm được nhiều việc → CÓ THỂ.",
        "cf": "熊 (xióng – \"con gấu\", chính là chữ gốc thêm bộ 灬)",
        "w": "能到 / 可能 / 不能"
      }
    ],
    "colloFull": [
      {
        "zh": "能去",
        "py": "néng qù",
        "vn": "có thể đi"
      },
      {
        "zh": "不能",
        "py": "bù néng",
        "vn": "không thể"
      },
      {
        "zh": "能看见",
        "py": "néng kànjiàn",
        "vn": "có thể nhìn thấy"
      },
      {
        "zh": "能上班",
        "py": "néng shàngbān",
        "vn": "có thể đi làm"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 能 + động từ",
        "m": "Có thể làm gì — do hoàn cảnh cho phép"
      },
      {
        "s": "能 (hoàn cảnh cho phép) ≠ 会 (học rồi nên biết làm)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chiều nay tôi không đi được, tôi có việc.",
        "answer": "今天下午我不能去，我有事。",
        "answerPy": "Jīntiān xiàwǔ wǒ bù néng qù, wǒ yǒu shì.",
        "note": "能 chỉ hoàn cảnh cho phép làm gì.",
        "pair": "不能 + V"
      },
      {
        "promptLang": "vi",
        "prompt": "Ngày mai bạn đến trường được không?",
        "answer": "明天你能到学校吗？",
        "answerPy": "Míngtiān nǐ néng dào xuéxiào ma?",
        "note": "能 + động từ — có thể làm gì.",
        "pair": "……吗？"
      }
    ]
  },
  {
    "n": 16,
    "zh": "到",
    "py": "dào",
    "pos": "Động từ",
    "vn": "đến",
    "hv": "đáo",
    "em": "🎯",
    "lesson": 2,
    "ex_zh": "我能到。",
    "ex_py": "Wǒ néng dào.",
    "ex_vn": "Mình đến được.",
    "exList": [
      {
        "zh": "我能到。",
        "py": "Wǒ néng dào.",
        "vn": "Mình đến được."
      }
    ],
    "hanzi": [
      {
        "c": "到",
        "p": "dào",
        "type": "左右结构 · Trái-phải",
        "st": 8,
        "ord": "至 (chí) trái → 刂 (đao, biến thể) phải",
        "rad": "刂 (đao – dao, biến thể)",
        "mean": "đến, tới",
        "tip": "至(đến tận nơi, tới cùng) + 刂(dứt khoát như một nhát dao) → đi thẳng một mạch, dứt khoát ĐẾN nơi → ĐẾN, TỚI.",
        "cf": "倒 (dào/dǎo – \"đổ, ngã\" hoặc \"ngược lại\", bộ 亻)",
        "w": "能到 / 到家 / 到学校"
      }
    ],
    "colloFull": [
      {
        "zh": "到学校",
        "py": "dào xuéxiào",
        "vn": "đến trường"
      },
      {
        "zh": "到家",
        "py": "dào jiā",
        "vn": "về đến nhà"
      },
      {
        "zh": "到书店",
        "py": "dào shūdiàn",
        "vn": "đến hiệu sách"
      },
      {
        "zh": "看到",
        "py": "kàn dào",
        "vn": "nhìn thấy"
      }
    ],
    "patterns": [
      {
        "s": "到 + nơi chốn",
        "m": "Đến nơi nào: 到学校"
      },
      {
        "s": "到 nhấn việc ĐẾN NƠI; 去 nhấn việc đi khỏi đây"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi về đến nhà rồi.",
        "answer": "我到家了。",
        "answerPy": "Wǒ dào jiā le.",
        "note": "到家 — về đến nhà.",
        "pair": "……了"
      },
      {
        "promptLang": "vi",
        "prompt": "Mấy giờ bạn đến hiệu sách?",
        "answer": "你几点到书店？",
        "answerPy": "Nǐ jǐ diǎn dào shūdiàn?",
        "note": "到 + nơi chốn — đến nơi nào.",
        "pair": "几点……？"
      }
    ]
  },
  {
    "n": 17,
    "zh": "午饭",
    "py": "wǔfàn",
    "pos": "Danh từ",
    "vn": "bữa trưa",
    "hv": "ngọ phạn",
    "em": "🍱",
    "lesson": 2,
    "ex_zh": "我在学校吃午饭。",
    "ex_py": "Wǒ zài xuéxiào chī wǔfàn.",
    "ex_vn": "Mình ăn trưa ở trường.",
    "exList": [
      {
        "zh": "我在学校吃午饭。",
        "py": "Wǒ zài xuéxiào chī wǔfàn.",
        "vn": "Mình ăn trưa ở trường."
      }
    ],
    "hanzi": [
      {
        "c": "午",
        "p": "wǔ",
        "type": "独体字 · Chữ đơn",
        "st": 4,
        "ord": "一 → 丿 → 十 (ngang, phẩy, sổ móc)",
        "rad": "十 (thập – mười)",
        "mean": "buổi trưa; ngôi Ngọ",
        "tip": "Hình cái chày giã gạo dựng thẳng đứng vào lúc mặt trời lên đỉnh đầu → BUỔI TRƯA.",
        "cf": "牛 (niú – \"con bò\", hình dáng gần giống 午 nhưng thêm một nét phẩy)",
        "w": "午饭 / 上午 / 下午"
      },
      {
        "c": "饭",
        "p": "fàn",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "饣 (thực, biến thể) trái → 反 (phản) phải",
        "rad": "饣 (thực – ăn uống, biến thể)",
        "mean": "cơm, bữa ăn",
        "tip": "饣(bộ ăn uống) + 反(lật qua lật lại, âm đọc) → thức ăn được xới lật trong bát → CƠM, BỮA ĂN.",
        "cf": "饮 (yǐn – \"uống\", cũng bộ 饣 nhưng bên phải là 欠)",
        "w": "午饭 / 吃饭 / 米饭"
      }
    ],
    "colloFull": [
      {
        "zh": "吃午饭",
        "py": "chī wǔfàn",
        "vn": "ăn cơm trưa"
      },
      {
        "zh": "做午饭",
        "py": "zuò wǔfàn",
        "vn": "nấu cơm trưa"
      },
      {
        "zh": "在家吃午饭",
        "py": "zài jiā chī wǔfàn",
        "vn": "ăn trưa ở nhà"
      },
      {
        "zh": "好吃的午饭",
        "py": "hǎochī de wǔfàn",
        "vn": "bữa trưa ngon"
      }
    ],
    "patterns": [
      {
        "s": "吃 / 做 + 午饭",
        "m": "Ăn cơm trưa, nấu cơm trưa"
      },
      {
        "s": "午饭 · 晚饭 — bữa trưa và bữa tối"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trưa nay tôi ăn cơm ở nhà.",
        "answer": "今天我在家吃午饭。",
        "answerPy": "Jīntiān wǒ zài jiā chī wǔfàn.",
        "note": "Nơi chốn đứng trước động từ.",
        "pair": "在……吃"
      },
      {
        "promptLang": "vi",
        "prompt": "Mẹ tôi nấu cơm trưa.",
        "answer": "我妈妈做午饭。",
        "answerPy": "Wǒ māma zuò wǔfàn.",
        "note": "午饭 · 晚饭 — bữa trưa và bữa tối.",
        "pair": "做 + N"
      }
    ]
  },
  {
    "n": 18,
    "zh": "饭",
    "py": "fàn",
    "pos": "Danh từ",
    "vn": "cơm",
    "hv": "phạn",
    "em": "🍚",
    "lesson": 3,
    "ex_zh": "小胡，还没吃饭呢？",
    "ex_py": "Xiǎo Hú, hái méi chī fàn ne?",
    "ex_vn": "Tiểu Hồ, em vẫn chưa ăn cơm à?",
    "exList": [
      {
        "zh": "小胡，还没吃饭呢？",
        "py": "Xiǎo Hú, hái méi chī fàn ne?",
        "vn": "Tiểu Hồ, em vẫn chưa ăn cơm à?"
      }
    ],
    "hanzi": [
      {
        "c": "饭",
        "p": "fàn",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "饣 (thực, biến thể) trái → 反 (phản) phải",
        "rad": "饣 (thực – ăn uống, biến thể)",
        "mean": "cơm, bữa ăn",
        "tip": "饣(bộ ăn uống) + 反(lật qua lật lại, âm đọc) → thức ăn được xới lật trong bát → CƠM, BỮA ĂN.",
        "cf": "饮 (yǐn – \"uống\", cũng bộ 饣 nhưng bên phải là 欠)",
        "w": "午饭 / 吃饭 / 米饭"
      }
    ],
    "colloFull": [
      {
        "zh": "吃饭",
        "py": "chī fàn",
        "vn": "ăn cơm"
      },
      {
        "zh": "做饭",
        "py": "zuò fàn",
        "vn": "nấu cơm"
      },
      {
        "zh": "午饭",
        "py": "wǔfàn",
        "vn": "cơm trưa"
      },
      {
        "zh": "晚饭",
        "py": "wǎnfàn",
        "vn": "cơm tối"
      }
    ],
    "patterns": [
      {
        "s": "吃 / 做 + 饭",
        "m": "Ăn cơm, nấu cơm"
      },
      {
        "s": "饭 vừa là cơm, vừa là bữa ăn nói chung"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chúng ta đi ăn cơm nhé.",
        "answer": "我们去吃饭吧。",
        "answerPy": "Wǒmen qù chī fàn ba.",
        "note": "吃饭 — ăn cơm nói chung.",
        "pair": "……吧"
      },
      {
        "promptLang": "vi",
        "prompt": "Chị tôi biết nấu cơm.",
        "answer": "我姐姐会做饭。",
        "answerPy": "Wǒ jiějie huì zuò fàn.",
        "note": "饭 vừa là cơm, vừa là bữa ăn.",
        "pair": "会 + V"
      }
    ]
  },
  {
    "n": 19,
    "zh": "大",
    "py": "dà",
    "pos": "Tính từ",
    "vn": "lớn, to",
    "hv": "đại",
    "em": "🐘",
    "lesson": 3,
    "ex_zh": "大医院病人多，医生非常忙。",
    "ex_py": "Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.",
    "ex_vn": "Ở bệnh viện lớn, bệnh nhân rất đông, bác sĩ cực kỳ bận.",
    "exList": [
      {
        "zh": "大医院病人多，医生非常忙。",
        "py": "Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.",
        "vn": "Ở bệnh viện lớn, bệnh nhân rất đông, bác sĩ cực kỳ bận."
      }
    ],
    "hanzi": [
      {
        "c": "大",
        "p": "dà",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "一→ノ→㇏",
        "rad": "大 (đại – tự thành bộ)",
        "mean": "to, lớn",
        "tip": "Hình người dang rộng tay chân → TO LỚN.",
        "cf": "太 (tài – \"quá\")",
        "w": "大医院 / 多大"
      }
    ],
    "colloFull": [
      {
        "zh": "很大",
        "py": "hěn dà",
        "vn": "rất lớn"
      },
      {
        "zh": "大房间",
        "py": "dà fángjiān",
        "vn": "căn phòng lớn"
      },
      {
        "zh": "不大",
        "py": "bú dà",
        "vn": "không lớn"
      },
      {
        "zh": "非常大",
        "py": "fēicháng dà",
        "vn": "cực kỳ lớn"
      }
    ],
    "patterns": [
      {
        "s": "很 / 非常 + 大",
        "m": "Rất lớn, cực kỳ lớn"
      },
      {
        "s": "大 ↔ 小",
        "m": "Lớn ↔ nhỏ"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bệnh viện này rất lớn.",
        "answer": "这个医院很大。",
        "answerPy": "Zhège yīyuàn hěn dà.",
        "note": "Tính từ làm vị ngữ cần có 很.",
        "pair": "很 + Adj"
      },
      {
        "promptLang": "vi",
        "prompt": "Phòng của tôi không lớn lắm, nhưng rất đẹp.",
        "answer": "我的房间不大，很漂亮。",
        "answerPy": "Wǒ de fángjiān bú dà, hěn piàoliang.",
        "note": "Hai vế đặt cạnh nhau, chưa cần liên từ.",
        "pair": "不 + Adj"
      }
    ]
  },
  {
    "n": 20,
    "zh": "病人",
    "py": "bìngrén",
    "pos": "Danh từ",
    "vn": "bệnh nhân",
    "hv": "bệnh nhân",
    "em": "🤒",
    "lesson": 3,
    "ex_zh": "大医院病人多，医生非常忙。",
    "ex_py": "Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.",
    "ex_vn": "Ở bệnh viện lớn, bệnh nhân rất đông, bác sĩ cực kỳ bận.",
    "exList": [
      {
        "zh": "大医院病人多，医生非常忙。",
        "py": "Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.",
        "vn": "Ở bệnh viện lớn, bệnh nhân rất đông, bác sĩ cực kỳ bận."
      }
    ],
    "hanzi": [
      {
        "c": "病",
        "p": "bìng",
        "type": "半包围结构 · Bán bao vây",
        "st": 10,
        "ord": "疒 (nạch) bao trên trái → 丙 (bính) bên trong",
        "rad": "疒 (nạch – bệnh tật, giường bệnh)",
        "mean": "bệnh, ốm",
        "tip": "疒(hình người nằm nghiêng trên giường vì mệt) + 丙(âm đọc) → người nằm liệt giường vì BỆNH → BỆNH, ỐM.",
        "cf": "疾 (jí – \"bệnh, nhanh\", cũng mang bộ 疒)",
        "w": "病人 / 生病 / 看病"
      },
      {
        "c": "人",
        "p": "rén",
        "type": "独体字 · Chữ đơn",
        "st": 2,
        "ord": "丿 (phẩy) → 乀 (mác)",
        "rad": "人 (nhân – tự thành bộ)",
        "mean": "người",
        "tip": "Hình người đứng nghiêng, dang hai chân vững vàng → NGƯỜI.",
        "cf": "入 (rù – \"vào\", nét phẩy đâm xuyên qua nét mác)",
        "w": "病人 / 大人 / 中国人"
      }
    ],
    "colloFull": [
      {
        "zh": "很多病人",
        "py": "hěn duō bìngrén",
        "vn": "rất nhiều bệnh nhân"
      },
      {
        "zh": "医院的病人",
        "py": "yīyuàn de bìngrén",
        "vn": "bệnh nhân của bệnh viện"
      },
      {
        "zh": "看病人",
        "py": "kànbìng rén",
        "vn": "thăm bệnh nhân"
      },
      {
        "zh": "一个病人",
        "py": "yí gè bìngrén",
        "vn": "một bệnh nhân"
      }
    ],
    "patterns": [
      {
        "s": "số lượng + 病人",
        "m": "Bao nhiêu bệnh nhân: 很多病人"
      },
      {
        "s": "病 + 人",
        "m": "Người (人) bị bệnh (病)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bệnh viện này có rất nhiều bệnh nhân.",
        "answer": "这个医院有很多病人。",
        "answerPy": "Zhège yīyuàn yǒu hěn duō bìngrén.",
        "note": "很多 + danh từ — rất nhiều cái gì.",
        "pair": "……有……"
      },
      {
        "promptLang": "vi",
        "prompt": "Chiều nay tôi đi bệnh viện thăm bệnh nhân.",
        "answer": "今天下午我去医院看病人。",
        "answerPy": "Jīntiān xiàwǔ wǒ qù yīyuàn kàn bìngrén.",
        "note": "去医院看病人 — hai động từ nối nhau.",
        "pair": "去 + V"
      }
    ]
  },
  {
    "n": 21,
    "zh": "多",
    "py": "duō",
    "pos": "Tính từ",
    "vn": "nhiều",
    "hv": "đa",
    "em": "➕",
    "lesson": 3,
    "ex_zh": "大医院病人多，医生非常忙。",
    "ex_py": "Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.",
    "ex_vn": "Ở bệnh viện lớn, bệnh nhân rất đông, bác sĩ cực kỳ bận.",
    "exList": [
      {
        "zh": "大医院病人多，医生非常忙。",
        "py": "Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.",
        "vn": "Ở bệnh viện lớn, bệnh nhân rất đông, bác sĩ cực kỳ bận."
      }
    ],
    "hanzi": [
      {
        "c": "多",
        "p": "duō",
        "type": "上下结构 · Trên-dưới",
        "st": 6,
        "ord": "夕 (tịch) trên → 夕 (tịch) dưới",
        "rad": "夕 (tịch – buổi tối)",
        "mean": "nhiều",
        "tip": "Hai chữ 夕(buổi tối) chồng lên nhau → đêm này qua đêm khác tích luỹ lại → NHIỀU.",
        "cf": "夕 (xī – \"buổi tối\", chỉ bằng một nửa của 多)",
        "w": "多少 / 很多 / 多大"
      }
    ],
    "colloFull": [
      {
        "zh": "很多",
        "py": "hěn duō",
        "vn": "rất nhiều"
      },
      {
        "zh": "多少",
        "py": "duōshao",
        "vn": "bao nhiêu"
      },
      {
        "zh": "不多",
        "py": "bù duō",
        "vn": "không nhiều"
      },
      {
        "zh": "多少病人",
        "py": "duōshao bìngrén",
        "vn": "bao nhiêu bệnh nhân"
      }
    ],
    "patterns": [
      {
        "s": "很 + 多 + danh từ",
        "m": "Rất nhiều cái gì: 很多病人"
      },
      {
        "s": "多 ↔ 少",
        "m": "Nhiều ↔ ít"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Trong hiệu sách có rất nhiều sách hay.",
        "answer": "书店里有很多好东西。",
        "answerPy": "Shūdiàn li yǒu hěn duō hǎo dōngxi.",
        "note": "很多 đứng trước danh từ.",
        "pair": "nơi chốn + 有 + N"
      },
      {
        "promptLang": "vi",
        "prompt": "Hôm nay bệnh nhân không nhiều.",
        "answer": "今天病人不多。",
        "answerPy": "Jīntiān bìngrén bù duō.",
        "note": "多 ↔ 少 — nhiều và ít.",
        "pair": "不 + Adj"
      }
    ]
  },
  {
    "n": 22,
    "zh": "医生",
    "py": "yīshēng",
    "pos": "Danh từ",
    "vn": "bác sĩ",
    "hv": "y sinh",
    "em": "🩺",
    "lesson": 3,
    "ex_zh": "你家有两个医生？",
    "ex_py": "Nǐ jiā yǒu liǎng gè yīshēng?",
    "ex_vn": "Nhà em có hai bác sĩ cơ à?",
    "exList": [
      {
        "zh": "你家有两个医生？",
        "py": "Nǐ jiā yǒu liǎng gè yīshēng?",
        "vn": "Nhà em có hai bác sĩ cơ à?"
      }
    ],
    "hanzi": [
      {
        "c": "医",
        "p": "yī",
        "type": "半包围结构 · Bán bao vây",
        "st": 7,
        "ord": "匚 (phương) bao trái/dưới → 矢 (thỉ) bên trong",
        "rad": "匚 (phương – hộp, khung hở)",
        "mean": "y, chữa bệnh, bác sĩ",
        "tip": "匚(chiếc hộp) đựng 矢(mũi tên, tượng trưng dụng cụ chữa bệnh thời xưa) → hộp đựng DỤNG CỤ CHỮA BỆNH → Y, BÁC SĨ.",
        "cf": "区 (qū – \"khu vực\", cũng mang bộ 匚)",
        "w": "医生 / 医院 / 中医"
      },
      {
        "c": "生",
        "p": "shēng",
        "type": "独体字 · Chữ đơn",
        "st": 5,
        "ord": "丿 (phẩy) → 一 → 一 → 土 (biến thể)",
        "rad": "生 (sinh – tự thành bộ)",
        "mean": "sinh ra, sống, học trò",
        "tip": "Hình cây non vừa nhú lên khỏi mặt đất → SINH RA, SỐNG.",
        "cf": "牛 (niú – \"con bò\", phần trên có hình dáng gần giống 生)",
        "w": "医生 / 学生 / 出生"
      }
    ],
    "colloFull": [
      {
        "zh": "是医生",
        "py": "shì yīshēng",
        "vn": "là bác sĩ"
      },
      {
        "zh": "好医生",
        "py": "hǎo yīshēng",
        "vn": "bác sĩ giỏi"
      },
      {
        "zh": "医院的医生",
        "py": "yīyuàn de yīshēng",
        "vn": "bác sĩ của bệnh viện"
      },
      {
        "zh": "中国医生",
        "py": "Zhōngguó yīshēng",
        "vn": "bác sĩ Trung Quốc"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 是 + 医生",
        "m": "Ai đó là bác sĩ"
      },
      {
        "s": "医生 (bác sĩ) và 医院 (bệnh viện) dùng chung chữ 医"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chị tôi là bác sĩ.",
        "answer": "我姐姐是医生。",
        "answerPy": "Wǒ jiějie shì yīshēng.",
        "note": "Câu chữ 是 nói nghề nghiệp.",
        "pair": "是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Bác sĩ của bệnh viện này rất giỏi.",
        "answer": "这个医院的医生很好。",
        "answerPy": "Zhège yīyuàn de yīshēng hěn hǎo.",
        "note": "医院的医生 — bác sĩ của bệnh viện.",
        "pair": "很 + Adj"
      }
    ]
  },
  {
    "n": 23,
    "zh": "工作",
    "py": "gōngzuò",
    "pos": "Động từ",
    "vn": "làm việc",
    "hv": "công tác",
    "em": "💼",
    "lesson": 3,
    "ex_zh": "我爸爸也在医院工作，他也非常忙。",
    "ex_py": "Wǒ bàba yě zài yīyuàn gōngzuò, tā yě fēicháng máng.",
    "ex_vn": "Bố em cũng làm việc ở bệnh viện, ông ấy cũng bận lắm.",
    "exList": [
      {
        "zh": "我爸爸也在医院工作，他也非常忙。",
        "py": "Wǒ bàba yě zài yīyuàn gōngzuò, tā yě fēicháng máng.",
        "vn": "Bố em cũng làm việc ở bệnh viện, ông ấy cũng bận lắm."
      }
    ],
    "hanzi": [
      {
        "c": "工",
        "p": "gōng",
        "type": "独体字 · Chữ đơn",
        "st": 3,
        "ord": "一 (ngang) → 丨 (sổ) → 一 (ngang)",
        "rad": "工 (công – tự thành bộ)",
        "mean": "công việc, thợ",
        "tip": "Hình cây thước thợ dùng để đo đạc, dựng nhà → CÔNG VIỆC, THỢ.",
        "cf": "土 (tǔ – \"đất\", nét ngang dưới dài hơn nét ngang trên)",
        "w": "工作 / 工人 / 做工"
      },
      {
        "c": "作",
        "p": "zuò",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "亻 (nhân) trái → 乍 (sạ) phải",
        "rad": "亻 (nhân – người, biến thể)",
        "mean": "làm, sáng tác",
        "tip": "亻(người) + 乍(vừa mới, đột nhiên) → người vừa bắt tay ngay vào LÀM việc → LÀM, SÁNG TÁC.",
        "cf": "昨 (zuó – \"hôm qua\", cũng có 乍 bên phải nhưng bộ 日)",
        "w": "工作 / 作业 / 写作"
      }
    ],
    "colloFull": [
      {
        "zh": "在医院工作",
        "py": "zài yīyuàn gōngzuò",
        "vn": "làm việc ở bệnh viện"
      },
      {
        "zh": "我的工作",
        "py": "wǒ de gōngzuò",
        "vn": "công việc của tôi"
      },
      {
        "zh": "姐姐的工作",
        "py": "jiějie de gōngzuò",
        "vn": "công việc của chị"
      },
      {
        "zh": "去工作",
        "py": "qù gōngzuò",
        "vn": "đi làm"
      }
    ],
    "patterns": [
      {
        "s": "在 + nơi chốn + 工作",
        "m": "Làm việc ở đâu — nơi chốn đứng TRƯỚC"
      },
      {
        "s": "工作 vừa là động từ (làm việc), vừa là danh từ (công việc)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bố tôi làm việc ở bệnh viện.",
        "answer": "我爸爸在医院工作。",
        "answerPy": "Wǒ bàba zài yīyuàn gōngzuò.",
        "note": "Nơi chốn đứng TRƯỚC động từ.",
        "pair": "在……工作"
      },
      {
        "promptLang": "vi",
        "prompt": "Công việc của chị tôi rất bận.",
        "answer": "我姐姐的工作很忙。",
        "answerPy": "Wǒ jiějie de gōngzuò hěn máng.",
        "note": "Ở đây 工作 là danh từ.",
        "pair": "很 + Adj"
      }
    ]
  }
];

var wuData = [
  {img:'/images/hsk1v3-bai-8/xiaomao.jpg',label:'小猫',py:'xiǎo māo',letter:'A'},
  {img:'/images/hsk1v3-bai-8/xuexiao.jpg',label:'学校',py:'xuéxiào',letter:'B'},
  {img:'/images/hsk1v3-bai-8/shudian.jpg',label:'书店',py:'shūdiàn',letter:'C'},
  {img:'/images/hsk1v3-bai-8/yisheng.jpg',label:'医生',py:'yīshēng',letter:'D'},
  {img:'/images/hsk1v3-bai-8/zhuozi.jpg',label:'桌子',py:'zhuōzi',letter:'E'},
  {img:'/images/hsk1v3-bai-8/fangjian.jpg',label:'房间',py:'fángjiān',letter:'F'},
];

// ══════════════════════════════════════════
// LUYỆN TẬP SÁCH BÀI TẬP (New HSK Course 1 Workbook, Bài 8: Ngữ âm + Hán tự + Mô phỏng đề thi)
// ══════════════════════════════════════════
var wbData = {
  sections: [
    {
      title: 'Ngữ âm',
      audio: '/audio/hsk1v3-bai-8/wb-yuyin.mp3',
      blocks: [
        { type: 'tonemc', caption: 'Phân biệt âm tiết (1) — nghe và chọn, đọc to',
          items: [
            {before:'', after:'', answer:'nián', options:['lián','nián']},
            {before:'', after:'', answer:'rěn', options:['rěn','shěn']},
            {before:'', after:'', answer:'tiē', options:['diē','tiē']},
            {before:'', after:'', answer:'chǎn', options:['chǎn','chǎng']},
            {before:'', after:'', answer:'lüè', options:['liè','lüè']},
            {before:'', after:'', answer:'hún', options:['hún','fén']},
            {before:'', after:'', answer:'bīng', options:['bīn','bīng']},
            {before:'', after:'', answer:'kǒng', options:['gǒng','kǒng']}
          ] },
        { type: 'tonemc', caption: 'Phân biệt âm tiết (2) — nghe và chọn song âm tiết KHÔNG phải điệp âm (láy)',
          items: [
            {before:'', after:'', answer:'jiějie', options:['tīngting','tīnglì','jiějie']},
            {before:'', after:'', answer:'gèkè', options:['gēge','gègè','gèkè']},
            {before:'', after:'', answer:'kànjiàn', options:['kànkan','kànjiàn','xiǎngxiang']},
            {before:'', after:'', answer:'xièxie', options:['méiyǒu','mèimei','xièxie']}
          ] },
        { type: 'table', caption: 'Chữ Hán (汉字) — Cấu tạo và bút thuận',
          rows: [
            ['Nét cơ bản', 'ngang (一), sổ (｜) — ví dụ: 十 = ngang trước, sổ sau'],
            ['Bộ phận từ', 'nét → bộ phận (部件) → chữ hoàn chỉnh (整字)'],
            ['2 loại chữ hoàn chỉnh', 'chữ độc thể (独体字, 1 bộ phận) và chữ hợp thể (合体字, ≥2 bộ phận)'],
            ['Ví dụ luyện viết', '二 → 二十; 工 → 工作']
          ],
          note: 'Chữ Hán gồm 3 yếu tố hình - âm - nghĩa. Cấu trúc: nét bút → bộ phận → chữ hoàn chỉnh. Phần luyện viết tay theo từng nét cần thực hành trực tiếp trên giấy/vở theo mẫu trong sách.' }
      ]
    },
    {
      title: 'Mô phỏng đề thi',
      audio: '/audio/hsk1v3-bai-8/wb-mocktest.mp3',
      blocks: [
        { type: 'mocktest',
          listening: [
            { n: 1, options: [
              {key:'A', img:'/images/hsk1v3-bai-8-wb/q1a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-8-wb/q1b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-8-wb/q1c.jpg'}
            ], answer: 'C' },
            { n: 2, options: [
              {key:'A', img:'/images/hsk1v3-bai-8-wb/q2a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-8-wb/q2b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-8-wb/q2c.jpg'}
            ], answer: 'B' },
            { n: 3, options: [
              {key:'A', img:'/images/hsk1v3-bai-8-wb/q3a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-8-wb/q3b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-8-wb/q3c.jpg'}
            ], answer: 'A' },
            { n: 4, options: [
              {key:'A', text:'去学校'},
              {key:'B', text:'房间外'},
              {key:'C', text:'在吃东西'}
            ], answer: 'B' },
            { n: 5, options: [
              {key:'A', text:'我能到'},
              {key:'B', text:'我吃午饭'},
              {key:'C', text:'我不能工作'}
            ], answer: 'A' },
            { n: 6, options: [
              {key:'A', img:'/images/hsk1v3-bai-8-wb/q6to8_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-8-wb/q6to8_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-8-wb/q6to8_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-8-wb/q6to8_d.jpg'}
            ], answer: 'D' },
            { n: 7, options: [
              {key:'A', img:'/images/hsk1v3-bai-8-wb/q6to8_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-8-wb/q6to8_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-8-wb/q6to8_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-8-wb/q6to8_d.jpg'}
            ], answer: 'C' },
            { n: 8, options: [
              {key:'A', img:'/images/hsk1v3-bai-8-wb/q6to8_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-8-wb/q6to8_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-8-wb/q6to8_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-8-wb/q6to8_d.jpg'}
            ], answer: 'B' },
            { n: 9, options: [
              {key:'A', text:'超市'},
              {key:'B', text:'饭店'},
              {key:'C', text:'学校书店'}
            ], answer: 'C' },
            { n: 10, options: [
              {key:'A', text:'去学校'},
              {key:'B', text:'看电影'},
              {key:'C', text:'去上班'}
            ], answer: 'B' }
          ],
          reading: [
            { n: 11, prompt: '你的手机在桌子上呢。', options: [
              {key:'A', img:'/images/hsk1v3-bai-8-wb/q11to13_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-8-wb/q11to13_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-8-wb/q11to13_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-8-wb/q11to13_d.jpg'}
            ], answer: 'B' },
            { n: 12, prompt: '我在学校吃午饭。', options: [
              {key:'A', img:'/images/hsk1v3-bai-8-wb/q11to13_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-8-wb/q11to13_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-8-wb/q11to13_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-8-wb/q11to13_d.jpg'}
            ], answer: 'D' },
            { n: 13, prompt: '这个医院里病人多，医生工作很忙。', options: [
              {key:'A', img:'/images/hsk1v3-bai-8-wb/q11to13_a.jpg'},
              {key:'B', img:'/images/hsk1v3-bai-8-wb/q11to13_b.jpg'},
              {key:'C', img:'/images/hsk1v3-bai-8-wb/q11to13_c.jpg'},
              {key:'D', img:'/images/hsk1v3-bai-8-wb/q11to13_d.jpg'}
            ], answer: 'C' },
            { n: 14, prompt: '桌子上有什么？', options: [
              {key:'A', text:'医院。'},
              {key:'B', text:'我老师。'},
              {key:'C', text:'饺子和面条儿。'},
              {key:'D', text:'好的，谢谢！'}
            ], answer: 'C' },
            { n: 15, prompt: '她是谁？', options: [
              {key:'A', text:'医院。'},
              {key:'B', text:'我老师。'},
              {key:'C', text:'饺子和面条儿。'},
              {key:'D', text:'好的，谢谢！'}
            ], answer: 'B' },
            { n: 16, prompt: '你爸爸在哪儿工作？', options: [
              {key:'A', text:'医院。'},
              {key:'B', text:'我老师。'},
              {key:'C', text:'饺子和面条儿。'},
              {key:'D', text:'好的，谢谢！'}
            ], answer: 'A' },
            { n: 17, prompt: '我的房间里（　）一只小猫。', options: [
              {key:'A', text:'能'},
              {key:'B', text:'有'},
              {key:'C', text:'名字'}
            ], answer: 'B' },
            { n: 18, prompt: '男：我们下午在书店见吧。\n女：好的，我7:00（　）到。', options: [
              {key:'A', text:'能'},
              {key:'B', text:'有'},
              {key:'C', text:'名字'}
            ], answer: 'A' },
            { n: 19, prompt: '昨天爸爸在医院工作，哥哥在家里休息，没去书店。\n★说话人的哥哥昨天：', options: [
              {key:'A', text:'在家里'},
              {key:'B', text:'在书店'},
              {key:'C', text:'在医院工作'}
            ], answer: 'A' },
            { n: 20, prompt: '我喜欢吃米饭，我女朋友不喜欢。\n★说话人的女朋友不喜欢吃：', options: [
              {key:'A', text:'米饭'},
              {key:'B', text:'包子'},
              {key:'C', text:'面条儿'}
            ], answer: 'A' }
          ]
        }
      ]
    }
  ]
};

var dialogData = [
  {scene:'白家月和陈天中在王一飞家做客 · Con mèo nhỏ',
   preQuiz:[
     {q:'房间外有一只什么？',opts:['小狗','小猫','小鸟'],ans:1,py:'Fángjiān wài yǒu yì zhī shénme?',vn:'Ngoài phòng có một con gì?',optsPy:['Xiǎogǒu','Xiǎomāo','Xiǎoniǎo'],optsVn:['chó con','mèo con','chim nhỏ']},
     {q:'小猫在哪儿？',opts:['桌子上','桌子下','房间里'],ans:1,py:'Xiǎomāo zài nǎr?',vn:'Mèo con ở đâu?',optsPy:['Zhuōzi shàng','Zhuōzi xià','Fángjiān lǐ'],optsVn:['trên bàn','dưới bàn','trong phòng']},
   ],
   lines:[
     {sp:0,zh:'房间外有一只小猫。',py:'Fángjiān wài yǒu yì zhī xiǎo māo.',vn:'Ngoài phòng có một con mèo nhỏ.'},
     {sp:1,zh:'我没看见，它在哪儿呢？',py:'Wǒ méi kànjiàn, tā zài nǎr ne?',vn:'Mình không nhìn thấy, nó ở đâu nhỉ?'},
     {sp:0,zh:'它在桌子下呢。',py:'Tā zài zhuōzi xià ne.',vn:'Nó ở dưới bàn kìa.'},
     {sp:1,zh:'这只小猫真漂亮！',py:'Zhè zhī xiǎo māo zhēn piàoliang!',vn:'Con mèo nhỏ này thật xinh đẹp!'},
   ]},
  {scene:'白家月给李文打电话 · Hẹn gặp ở hiệu sách',
   preQuiz:[
     {q:'白家月和李文在（　）见。',opts:['家里','书店里','书店前'],ans:2,py:'Bái Jiāyuè hé Lǐ Wén zài (  ) jiàn.',vn:'Bạch Gia Nguyệt và Lý Văn gặp nhau ở (...).',optsPy:['Jiāli','Shūdiàn lǐ','Shūdiàn qián'],optsVn:['ở nhà','trong hiệu sách','trước hiệu sách']},
     {q:'李文下午（　）能到。',opts:['两点','两点半','三点后'],ans:0,py:'Lǐ Wén xiàwǔ (  ) néng dào.',vn:'Buổi chiều Lý Văn (...) mới đến được.',optsPy:['Liǎng diǎn','Liǎng diǎn bàn','Sān diǎn hòu'],optsVn:['2 giờ','2 giờ rưỡi','sau 3 giờ']},
   ],
   lines:[
     {sp:0,zh:'我们在哪儿见呢？',py:'Wǒmen zài nǎr jiàn ne?',vn:'Chúng mình gặp nhau ở đâu nhỉ?'},
     {sp:1,zh:'在学校书店前见吧。',py:'Zài xuéxiào shūdiàn qián jiàn ba.',vn:'Ở trước cửa hiệu sách của trường nhé.'},
     {sp:0,zh:'好的。下午两点你能到吗？',py:'Hǎo de. Xiàwǔ liǎng diǎn nǐ néng dào ma?',vn:'Ừ. 2 giờ chiều bạn đến được không?'},
     {sp:1,zh:'我能到。我在学校吃午饭。',py:'Wǒ néng dào. Wǒ zài xuéxiào chī wǔfàn.',vn:'Mình đến được. Mình ăn trưa ở trường.'},
   ]},
  {scene:'刘明和胡医生在医院聊天儿 · Bố cũng là bác sĩ',
   preQuiz:[
     {q:'大医院里（　）。',opts:['人很少','病人多','医生不忙'],ans:1,py:'Dà yīyuàn lǐ (  ).',vn:'Trong bệnh viện lớn (...).',optsPy:['Rén hěn shǎo','Bìngrén duō','Yīshēng bù máng'],optsVn:['rất ít người','nhiều bệnh nhân','bác sĩ không bận']},
     {q:'胡医生家有（　）医生。',opts:['一个','两个','三个'],ans:1,py:'Hú yīshēng jiā yǒu (  ) yīshēng.',vn:'Nhà bác sĩ Hồ có (...) bác sĩ.',optsPy:['Yí gè','Liǎng gè','Sān gè'],optsVn:['1 người','2 người','3 người']},
   ],
   lines:[
     {sp:0,zh:'小胡，还没吃饭呢？',py:'Xiǎo Hú, hái méi chī fàn ne?',vn:'Tiểu Hồ, em vẫn chưa ăn cơm à?'},
     {sp:1,zh:'没吃呢。',py:'Méi chī ne.',vn:'Em chưa ăn ạ.'},
     {sp:0,zh:'大医院病人多，医生非常忙。',py:'Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.',vn:'Ở bệnh viện lớn, bệnh nhân rất đông, bác sĩ cực kỳ bận.'},
     {sp:1,zh:'是的。我爸爸也在医院工作，他也非常忙。',py:'Shì de. Wǒ bàba yě zài yīyuàn gōngzuò, tā yě fēicháng máng.',vn:'Vâng. Bố em cũng làm việc ở bệnh viện, ông ấy cũng bận lắm.'},
     {sp:0,zh:'你家有两个医生？',py:'Nǐ jiā yǒu liǎng gè yīshēng?',vn:'Nhà em có hai bác sĩ cơ à?'},
     {sp:1,zh:'对。',py:'Duì.',vn:'Vâng.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 1 · GHÉP TỪ (Collocation)
// ══════════════════════════════════════════
var matchData = [
  {left:'房', right:'间'},
  {left:'桌', right:'子'},
  {left:'书', right:'店'},
  {left:'病', right:'人'},
  {left:'漂', right:'亮'},
  {left:'看', right:'见'},
  {left:'午', right:'饭'},
  {left:'学', right:'校'},
];

// ══════════════════════════════════════════
// PHẦN 2 · NGHE — nghe câu (giọng đọc máy) → chọn đáp án
// ══════════════════════════════════════════
var listenData = [
  {audio:'我的手机不在房间里，也不在桌子下。',
   questions:[
     {q:'Điện thoại của người nói ở đâu?', opts:['Ở trong phòng', 'Ở dưới bàn', 'Không ở trong phòng, cũng không ở dưới bàn'], ans:2, exp:'不在房间里，也不在桌子下 = không ở trong phòng, cũng không ở dưới bàn.'},
   ]},
  {audio:'我妈妈是医生，她在大医院工作，非常忙。',
   questions:[
     {q:'Mẹ của người nói làm việc ở đâu?', opts:['Ở trường học', 'Ở hiệu sách', 'Ở bệnh viện lớn'], ans:2, exp:'在大医院工作 = làm việc ở bệnh viện lớn; 在 + nơi chốn đứng trước động từ.'},
   ]},
  {audio:'明天上午我有课，不能去医院看爸爸。',
   questions:[
     {q:'Sáng mai người nói thế nào?', opts:['Đi bệnh viện thăm bố', 'Có tiết học, không đi bệnh viện được', 'Ở nhà nghỉ ngơi'], ans:1, exp:'有课 = có tiết học; 不能去 = không đi được (vì điều kiện không cho phép).'},
   ]},
  {audio:'下午三点半我们在电影院前见，你能到吗？',
   questions:[
     {q:'Hai người hẹn gặp lúc mấy giờ?', opts:['3 giờ rưỡi chiều', '2 giờ chiều', '3 giờ sáng'], ans:0, exp:'下午三点半 = 3 giờ rưỡi chiều.'},
     {q:'Hai người hẹn gặp ở đâu?', opts:['Trong rạp chiếu phim', 'Trước hiệu sách', 'Trước rạp chiếu phim'], ans:2, exp:'电影院前 = trước rạp chiếu phim; 前 đứng sau danh từ.'},
   ]},
  {audio:'房间里的两只小猫很漂亮，桌子下还有一只。',
   questions:[
     {q:'Có tất cả mấy con mèo?', opts:['Hai con', 'Ba con', 'Một con'], ans:1, exp:'房间里的两只 + 桌子下还有一只 (còn một con nữa) = ba con.'},
   ]},
  {audio:'你在哪儿吃午饭？我在家里吃，妈妈做的饭很好吃。',
   questions:[
     {q:'Người thứ hai ăn trưa ở đâu?', opts:['Ở trường', 'Ở nhà', 'Ở siêu thị'], ans:1, exp:'我在家里吃 = tôi ăn ở nhà; 妈妈做的饭 = cơm mẹ nấu.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 3a · ĐIỀN TỪ
// ══════════════════════════════════════════
var fillData = [
  {pre:'Bố đang đợi bạn ở ngoài cổng trường: “我爸爸在学校', blank:'外', post:'。”', hint:'(ngoài)', ans:'外', exp:'外 = ngoài, đứng SAU danh từ: 学校外; nói 外学校 theo tiếng Việt là sai.'},
  {pre:'Em gái đang nghỉ trong phòng: “妹妹在房间', blank:'里', post:'休息。”', hint:'(trong)', ans:'里', exp:'里 = trong, đứng sau danh từ: 房间里; 在房间里 đứng trước động từ 休息.'},
  {pre:'Bạn hẹn bạn: “我们六点在超市', blank:'前', post:'见吧。”', hint:'(trước)', ans:'前', exp:'超市前 = trước siêu thị; 在 + nơi chốn đứng trước động từ 见.'},
  {pre:'Bạn hỏi bác sĩ: “医生，我明天', blank:'能', post:'上班吗？”', hint:'(có thể — điều kiện cho phép)', ans:'能', exp:'能 + động từ hỏi điều kiện có cho phép làm không: 能上班吗？'},
  {pre:'Hôm nay bạn có việc nên không đi xem phim được: “今天我有事，', blank:'不能', post:'去看电影。”', hint:'(không thể)', ans:'不能', exp:'Phủ định của 能 là 不能, 不 đứng trước 能.'},
  {pre:'“我妹妹在哪儿？” — “对不起，我', blank:'没', post:'看见她。”', hint:'(phủ định việc đã không xảy ra)', ans:'没', exp:'Việc đã không xảy ra (không nhìn thấy) dùng 没看见; nói 不看见 là sai.'},
  {pre:'Bạn thấy chiếc máy tính mới của bạn rất đẹp: “你的新电脑很', blank:'漂亮', post:'。”', hint:'(đẹp)', ans:'漂亮', exp:'Tính từ 漂亮 làm vị ngữ, có 很 phía trước, không thêm 是.'},
  {pre:'Con mèo này còn bé: “这只猫很', blank:'小', post:'。”', hint:'(nhỏ)', ans:'小', exp:'小 = nhỏ, trái nghĩa với 大; 这只猫 — con vật dùng lượng từ 只.'},
  {pre:'Bạn thấy bệnh viện rất đông: “医院里的', blank:'病人', post:'真多！”', hint:'(bệnh nhân)', ans:'病人', exp:'病人 = bệnh nhân; 真多 = đông thật (tính từ 多 làm vị ngữ).'},
  {pre:'“明天上午你在家吗？” — “不在，我', blank:'在', post:'学校。”', hint:'(ở)', ans:'在', exp:'在 + nơi chốn làm vị ngữ: 我在学校 = tôi ở trường.'},
];

// ══════════════════════════════════════════
// PHẦN 3b · SẮP XẾP
// ══════════════════════════════════════════
var sortData = [
  {words:['房间','外','有','一只','小猫','。'], ans:'房间外有一只小猫。', audio:'房间外有一只小猫。'},
  {words:['在','学校','书店','前','见','吧','。'], ans:'在学校书店前见吧。', audio:'在学校书店前见吧。'},
  {words:['我','爸爸','也','在','医院','工作','。'], ans:'我爸爸也在医院工作。', audio:'我爸爸也在医院工作。'},
  {words:['我','今天','很','忙','，','不能','去','书店','。'], ans:'我今天很忙，不能去书店。', audio:'我今天很忙，不能去书店。', alt:['今天我很忙，不能去书店。']},
  {words:['医生','，','我','能','吃','米饭','吗','？'], ans:'医生，我能吃米饭吗？', audio:'医生，我能吃米饭吗？'},
  {words:['你','在','学校','吃','午饭','吗','？'], ans:'你在学校吃午饭吗？', audio:'你在学校吃午饭吗？'},
  {words:['我','家','有','两只','猫','，','一只','大','，','一只','小','。'], ans:'我家有两只猫，一只大，一只小。', audio:'我家有两只猫，一只大，一只小。'},
];

// ══════════════════════════════════════════
// PHẦN 3c · TRẮC NGHIỆM
// ══════════════════════════════════════════
var mcData = [
  {q:'Con mèo đang ở ngoài phòng. Bạn nói với bạn:', opts:['它在房间外。', '它在外房间。', '它房间外在。', '它是房间外。'], ans:0, exp:'Phương vị từ đứng SAU danh từ (房间外); nói vị trí dùng 在, không dùng 是.'},
  {q:'Bạn hỏi bạn: “你有几＿＿小猫？”', opts:['只', '个', '口', '岁'], ans:0, exp:'Con vật dùng lượng từ 只; 口 đếm người trong nhà, 岁 là tuổi.'},
  {q:'Bác sĩ hỏi Tiểu Hồ đã ăn cơm chưa. Tiểu Hồ chưa ăn, đáp:', opts:['没吃呢。', '不吃呢。', '没吃吗。', '吃没呢。'], ans:0, exp:'Việc chưa xảy ra dùng 没 + động từ; 不吃 là “không (muốn) ăn”.'},
  {q:'Bạn muốn nói: “Buổi tối tôi xem phim ở nhà.”', opts:['我晚上在家里看电影。', '我晚上看电影在家里。', '我在家里看电影晚上。', '晚上我看电影在家里。'], ans:0, exp:'Thời gian → 在 + nơi chốn → động từ; đặt 在家里 cuối câu theo tiếng Việt là sai.'},
  {q:'Em gái biết làm sủi cảo, nhưng hôm nay bận nên không làm được: “妹妹会做饺子，今天很忙，＿＿做。”', opts:['不能', '不会', '没有', '不是'], ans:0, exp:'会 = biết (kỹ năng); không làm được vì bận (điều kiện) → 不能.'},
  {q:'Bạn muốn hỏi bạn: “Chiều nay bạn đến hiệu sách được không?”', opts:['你今天下午能到书店吗？', '你今天下午到书店能吗？', '你今天下午能不到书店吗？', '今天下午你到能书店吗？'], ans:0, exp:'能 đứng ngay trước động từ 到; 吗 ở cuối câu.'},
  {q:'Câu nào SAI?', opts:['猫在桌子。', '猫在桌子下。', '医生在医院里。', '妈妈在超市里。'], ans:0, exp:'Sau danh từ chỉ đồ vật phải có phương vị từ (下/里/外…) mới thành nơi chốn: 在桌子下.'},
  {q:'Bạn muốn nói: “Anh trai tôi làm việc ở hiệu sách.”', opts:['我哥哥在书店工作。', '我哥哥工作在书店。', '我哥哥在工作书店。', '书店在我哥哥工作。'], ans:0, exp:'在 + nơi làm việc đứng TRƯỚC động từ 工作.'},
  {q:'Thứ Bảy hiệu sách của trường rất đông người. Câu đúng là:', opts:['星期六学校书店人很多。', '星期六学校书店人是多。', '星期六学校书店多人。', '星期六学校书店很多是人。'], ans:0, exp:'Tính từ 多 làm vị ngữ, có 很 phía trước; không chen 是, không đặt 多 trước 人 theo tiếng Việt.'},
  {q:'A: “书店在哪儿？” — Hiệu sách ở trước bệnh viện. B đáp:', opts:['在医院前。', '在前医院。', '是医院前。', '医院前在。'], ans:0, exp:'在 + danh từ + phương vị từ: 在医院前; 前 không đứng trước danh từ.'},
  {q:'Bạn giới thiệu trường mình rất rộng:', opts:['我们学校很大。', '我们学校是大。', '我们学校大很。', '我们学校有大。'], ans:0, exp:'Tính từ 大 làm vị ngữ trực tiếp, 很 đứng trước; không dùng 是 hay 有.'},
];

// ══════════════════════════════════════════
// PHẦN 4 · LUYỆN NÓI
// ══════════════════════════════════════════
var speakingData = {
  intro: 'Nhấn nút loa nghe câu hỏi, rồi tự ghi âm câu trả lời của bạn — các câu cuối hãy nói về chính bạn.',
  questions: [
    {q_zh: '小猫在哪儿呢？', q_vn: 'Bạn của bạn hỏi con mèo ở đâu. Con mèo đang ở dưới bàn. Bạn trả lời thế nào?',
     hint: '它在……呢。', sample: '它在桌子下呢。', sample_vn: 'Nó ở dưới bàn kìa.',
     note: 'Nói vị trí: vật + 在 + danh từ + phương vị từ (下/里/外/前).'},
    {q_zh: '你看，这是我的小猫。', q_vn: 'Bạn của bạn khoe con mèo nhỏ của mình. Hãy khen nó.',
     hint: '这只小猫真……！', sample: '这只小猫真漂亮！', sample_vn: 'Con mèo nhỏ này thật xinh!',
     note: '真 + tính từ để khen; con vật dùng lượng từ 只.'},
    {q_zh: '下午两点你能到吗？', q_vn: 'Bạn của bạn hẹn 2 giờ chiều. Bạn có tiết lúc 2 giờ, 3 giờ mới đến được. Hãy trả lời.',
     hint: '对不起，我……，……能到。', sample: '对不起，我两点有课，三点能到。', sample_vn: 'Xin lỗi, 2 giờ mình có tiết, 3 giờ mình đến được.',
     note: '能 đứng trước động từ 到; thời gian (三点) đứng trước 能.'},
    {q_zh: '你们学校大吗？', q_vn: 'Có người hỏi trường của bạn có rộng không. Hãy trả lời thật.',
     hint: '我们学校很大／不太大……', sample: '我们学校不太大，学生也不多。', sample_vn: 'Trường mình không rộng lắm, học sinh cũng không đông.',
     note: 'Tính từ (大/多) làm vị ngữ, không dùng 是; 不太 + tính từ = không … lắm.'},
    {q_zh: '你爸爸妈妈在哪儿工作？', q_vn: 'Bố mẹ bạn làm việc ở đâu? Hãy nói thật về gia đình bạn.',
     hint: '我爸爸在……工作，我妈妈……', sample: '我妈妈在超市工作，我爸爸是老师。', sample_vn: 'Mẹ mình làm ở siêu thị, bố mình là giáo viên.',
     note: '在 + nơi chốn đứng trước động từ 工作.'},
  ],
};

// ══════════════════════════════════════════
// LUYỆN DỊCH (Việt → Trung)
// ══════════════════════════════════════════
var translateData = [
  {vi:'Tối nay mẹ không nấu cơm được, chúng ta ăn mì nhé.', zh:'今天晚上妈妈不能做饭，我们吃面条儿吧。', py:'Jīntiān wǎnshang māma bù néng zuò fàn, wǒmen chī miàntiáor ba.'},
  {vi:'Hôm nay bệnh viện không đông bệnh nhân, bác sĩ không bận lắm.', zh:'今天医院里病人不多，医生不太忙。', py:'Jīntiān yīyuàn li bìngrén bù duō, yīshēng bú tài máng.'},
  {vi:'Ở trường tôi không nhìn thấy cô Vương.', zh:'我在学校没看见王老师。', py:'Wǒ zài xuéxiào méi kànjiàn Wáng lǎoshī.'},
  {vi:'Thứ Bảy tôi không đi làm, có thể ở nhà nghỉ ngơi.', zh:'星期六我不上班，能在家里休息。', py:'Xīngqīliù wǒ bú shàngbān, néng zài jiā li xiūxi.'},
  {vi:'Phòng của tôi rất nhỏ, mà cũng rất đẹp.', zh:'我的房间很小，也很漂亮。', py:'Wǒ de fángjiān hěn xiǎo, yě hěn piàoliang.'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (Trung → Việt) — nội dung KHÁC với chiều Việt→Trung ở trên
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Mấy giờ các bạn đến rạp chiếu phim được?', zh:'你们几点能到电影院？', py:'Nǐmen jǐ diǎn néng dào diànyǐngyuàn?'},
  {vi:'Hôm nay em gái không ăn trưa ở nhà.', zh:'今天妹妹没在家里吃午饭。', py:'Jīntiān mèimei méi zài jiā li chī wǔfàn.'},
  {vi:'Con mèo dưới gầm bàn là của ai?', zh:'桌子下的猫是谁的？', py:'Zhuōzi xià de māo shì shéi de?'},
  {vi:'Chủ nhật bác sĩ cũng không được nghỉ à?', zh:'医生星期天也不能休息吗？', py:'Yīshēng xīngqītiān yě bù néng xiūxi ma?'},
];

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk1v3/bai-8.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ hợp với ảnh đó.","goiY":"chọn từ đúng cho mỗi ảnh","nhanTen":"Từ","khen":"🎉 Đúng hết! Em tìm ra hết rồi!","mon":[{"src":"/images/truc-quan/hsk1v3/bai-8/meo-ban.webp","w":720,"h":540,"chu":"","ten":"猫","py":"māo","vn":"con mèo","giai":"Chú mèo nấp dưới gầm bàn — 猫 māo: con mèo (一只小猫)."},{"src":"/images/truc-quan/hsk1v3/bai-8/hieu-sach.webp","w":720,"h":540,"chu":"","ten":"书店","py":"shūdiàn","vn":"hiệu sách, nhà sách","giai":"Kệ sách cao kín tường — 书店 shūdiàn: hiệu sách, nơi Bạch Gia Nguyệt hẹn Lý Văn."},{"src":"/images/truc-quan/hsk1v3/bai-8/truong.webp","w":720,"h":540,"chu":"","ten":"学校","py":"xuéxiào","vn":"trường học","giai":"Toà nhà và sân trường — 学校 xuéxiào: trường học."},{"src":"/images/truc-quan/hsk1v3/bai-8/ong-nghe.webp","w":720,"h":540,"chu":"","ten":"医生","py":"yīshēng","vn":"bác sĩ","giai":"Chiếc ống nghe — đồ nghề của 医生 yīshēng (bác sĩ)."}]},"capTu":[{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-8/meo-ban.webp","w":720,"h":540,"chu":"一只小猫 — một chú mèo nhỏ"}],"tu":[{"i":2,"zh":"只","py":"zhī","pos":"Lượng từ","vn":"con (chim, chó, mèo...)","hv":"chích","cum":[{"zh":"一只猫","py":"yì zhī māo","vn":"một con mèo"},{"zh":"那只猫","py":"nà zhī māo","vn":"con mèo kia"}],"vd":[{"zh":"房间外有一只小猫。","py":"Fángjiān wài yǒu yì zhī xiǎo māo.","vn":"Ngoài phòng có một con mèo nhỏ."}]},{"i":4,"zh":"猫","py":"māo","pos":"Danh từ","vn":"con mèo","hv":"miêu","cum":[{"zh":"小猫","py":"xiǎo māo","vn":"mèo con"},{"zh":"我的猫","py":"wǒ de māo","vn":"con mèo của tôi"}],"vd":[{"zh":"这只小猫真漂亮！","py":"Zhè zhī xiǎo māo zhēn piàoliang!","vn":"Con mèo nhỏ này thật xinh đẹp!"}]}]},{"anh":[],"tu":[{"i":7,"zh":"桌子","py":"zhuōzi","pos":"Danh từ","vn":"bàn, cái bàn","hv":"trác tử","cum":[{"zh":"桌子下","py":"zhuōzi xià","vn":"dưới bàn"},{"zh":"这个桌子","py":"zhège zhuōzi","vn":"cái bàn này"}],"vd":[{"zh":"这个桌子很大。","py":"Zhège zhuōzi hěn dà.","vn":"Cái bàn này rất to."}]},{"i":8,"zh":"下","py":"xià","pos":"Danh từ","vn":"dưới, bên dưới","hv":"hạ","cum":[{"zh":"在桌子下","py":"zài zhuōzi xià","vn":"ở dưới bàn"}],"vd":[{"zh":"它在桌子下呢。","py":"Tā zài zhuōzi xià ne.","vn":"Nó ở dưới bàn kìa."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-8/phong.webp","w":720,"h":540,"chu":"漂亮的房间 — căn phòng đẹp"}],"tu":[{"i":0,"zh":"房间","py":"fángjiān","pos":"Danh từ","vn":"căn phòng","hv":"phòng gian","cum":[{"zh":"我的房间","py":"wǒ de fángjiān","vn":"phòng của tôi"},{"zh":"房间里","py":"fángjiān li","vn":"trong phòng"}],"vd":[{"zh":"我的房间不大，很漂亮。","py":"Wǒ de fángjiān bú dà, hěn piàoliang.","vn":"Phòng tôi không lớn nhưng rất đẹp."}]},{"i":9,"zh":"漂亮","py":"piàoliang","pos":"Tính từ","vn":"đẹp, xinh đẹp","hv":"phiêu lượng","cum":[{"zh":"很漂亮","py":"hěn piàoliang","vn":"rất đẹp"},{"zh":"漂亮的房间","py":"piàoliang de fángjiān","vn":"căn phòng đẹp"}],"vd":[{"zh":"你女朋友真漂亮！","py":"Nǐ nǚpéngyou zhēn piàoliang!","vn":"Bạn gái cậu xinh thật!"}]}]},{"anh":[],"tu":[{"i":1,"zh":"外","py":"wài","pos":"Danh từ","vn":"ngoài, bên ngoài","hv":"ngoại","cum":[{"zh":"房间外","py":"fángjiān wài","vn":"ngoài phòng"},{"zh":"家外","py":"jiā wài","vn":"ngoài nhà"}],"vd":[{"zh":"医院外有很多出租车。","py":"Yīyuàn wài yǒu hěn duō chūzūchē.","vn":"Bên ngoài bệnh viện có rất nhiều taxi."}]},{"i":13,"zh":"前","py":"qián","pos":"Danh từ","vn":"trước, phía trước","hv":"tiền","cum":[{"zh":"学校前","py":"xuéxiào qián","vn":"trước trường"},{"zh":"房间前","py":"fángjiān qián","vn":"trước phòng"}],"vd":[{"zh":"在学校书店前见吧。","py":"Zài xuéxiào shūdiàn qián jiàn ba.","vn":"Gặp nhau ở trước hiệu sách của trường nhé."}]}]},{"anh":[],"tu":[{"i":5,"zh":"没","py":"méi","pos":"Phó từ","vn":"không, chưa","hv":"một","cum":[{"zh":"没看见","py":"méi kànjiàn","vn":"không nhìn thấy"},{"zh":"没去","py":"méi qù","vn":"không đi"}],"vd":[{"zh":"我今天没去学校。","py":"Wǒ jīntiān méi qù xuéxiào.","vn":"Hôm nay tôi không đến trường."}]},{"i":6,"zh":"看见","py":"kànjiàn","pos":"Động từ","vn":"nhìn thấy, trông thấy","hv":"khán kiến","cum":[{"zh":"看见猫","py":"kànjiàn māo","vn":"nhìn thấy mèo"},{"zh":"看见老师","py":"kànjiàn lǎoshī","vn":"nhìn thấy thầy"}],"vd":[{"zh":"我没看见，它在哪儿呢？","py":"Wǒ méi kànjiàn, tā zài nǎr ne?","vn":"Mình không nhìn thấy, nó ở đâu nhỉ?"}]}]},{"anh":[],"tu":[{"i":3,"zh":"小","py":"xiǎo","pos":"Tính từ","vn":"nhỏ, bé","hv":"tiểu","cum":[{"zh":"小猫","py":"xiǎo māo","vn":"mèo con"},{"zh":"小房间","py":"xiǎo fángjiān","vn":"căn phòng nhỏ"}],"vd":[{"zh":"我有一个小妹妹。","py":"Wǒ yǒu yí gè xiǎo mèimei.","vn":"Tôi có một đứa em gái nhỏ."}]},{"i":18,"zh":"大","py":"dà","pos":"Tính từ","vn":"lớn, to","hv":"đại","cum":[{"zh":"大房间","py":"dà fángjiān","vn":"căn phòng lớn"},{"zh":"很大","py":"hěn dà","vn":"rất lớn"}],"vd":[{"zh":"学校的书店很大。","py":"Xuéxiào de shūdiàn hěn dà.","vn":"Hiệu sách của trường rất lớn."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-8/truong.webp","w":720,"h":540,"chu":"学校 — trường học"},{"src":"/images/truc-quan/hsk1v3/bai-8/hieu-sach.webp","w":720,"h":540,"chu":"书店 — hiệu sách"}],"tu":[{"i":11,"zh":"学校","py":"xuéxiào","pos":"Danh từ","vn":"trường học","hv":"học hiệu","cum":[{"zh":"去学校","py":"qù xuéxiào","vn":"đến trường"},{"zh":"学校里","py":"xuéxiào li","vn":"trong trường"}],"vd":[{"zh":"你们学校有多少学生？","py":"Nǐmen xuéxiào yǒu duōshao xuésheng?","vn":"Trường các bạn có bao nhiêu học sinh?"}]},{"i":12,"zh":"书店","py":"shūdiàn","pos":"Danh từ","vn":"hiệu sách, nhà sách","hv":"thư điếm","cum":[{"zh":"去书店","py":"qù shūdiàn","vn":"đi hiệu sách"},{"zh":"书店里","py":"shūdiàn li","vn":"trong hiệu sách"}],"vd":[{"zh":"我们下午去书店吧。","py":"Wǒmen xiàwǔ qù shūdiàn ba.","vn":"Chiều nay chúng mình đi hiệu sách nhé."}]}]},{"anh":[],"tu":[{"i":14,"zh":"能","py":"néng","pos":"Động từ năng nguyện","vn":"có thể","hv":"năng","cum":[{"zh":"能去","py":"néng qù","vn":"có thể đi"},{"zh":"不能","py":"bù néng","vn":"không thể"}],"vd":[{"zh":"下午两点你能到吗？","py":"Xiàwǔ liǎng diǎn nǐ néng dào ma?","vn":"2 giờ chiều bạn đến được không?"}]},{"i":15,"zh":"到","py":"dào","pos":"Động từ","vn":"đến","hv":"đáo","cum":[{"zh":"到学校","py":"dào xuéxiào","vn":"đến trường"},{"zh":"到家","py":"dào jiā","vn":"về đến nhà"}],"vd":[{"zh":"你几点到家？","py":"Nǐ jǐ diǎndào jiā?","vn":"Mấy giờ bạn về đến nhà?"}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-8/com-trua.webp","w":600,"h":450,"chu":"午饭 — bữa trưa"}],"tu":[{"i":16,"zh":"午饭","py":"wǔfàn","pos":"Danh từ","vn":"bữa trưa","hv":"ngọ phạn","cum":[{"zh":"吃午饭","py":"chī wǔfàn","vn":"ăn cơm trưa"},{"zh":"做午饭","py":"zuò wǔfàn","vn":"nấu cơm trưa"}],"vd":[{"zh":"我在学校吃午饭。","py":"Wǒ zài xuéxiào chī wǔfàn.","vn":"Mình ăn trưa ở trường."}]},{"i":17,"zh":"饭","py":"fàn","pos":"Danh từ","vn":"cơm","hv":"phạn","cum":[{"zh":"吃饭","py":"chī fàn","vn":"ăn cơm"}],"vd":[{"zh":"小胡，还没吃饭呢？","py":"Xiǎo Hú, hái méi chī fàn ne?","vn":"Tiểu Hồ, em vẫn chưa ăn cơm à?"}]}]},{"anh":[],"tu":[{"i":19,"zh":"病人","py":"bìngrén","pos":"Danh từ","vn":"bệnh nhân","hv":"bệnh nhân","cum":[{"zh":"很多病人","py":"hěn duō bìngrén","vn":"rất nhiều bệnh nhân"},{"zh":"医院的病人","py":"yīyuàn de bìngrén","vn":"bệnh nhân của bệnh viện"}],"vd":[{"zh":"大医院病人多，医生非常忙。","py":"Dà yīyuàn bìngrén duō, yīshēng fēicháng máng.","vn":"Ở bệnh viện lớn, bệnh nhân rất đông, bác sĩ cực kỳ bận."}]},{"i":20,"zh":"多","py":"duō","pos":"Tính từ","vn":"nhiều","hv":"đa","cum":[{"zh":"很多","py":"hěn duō","vn":"rất nhiều"},{"zh":"不多","py":"bù duō","vn":"không nhiều"}],"vd":[{"zh":"你的中国朋友多吗？","py":"Nǐ de Zhōngguó péngyou duō ma?","vn":"Bạn có nhiều bạn người Trung Quốc không?"}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-8/ong-nghe.webp","w":720,"h":540,"chu":"医生 — ống nghe của bác sĩ"}],"tu":[{"i":21,"zh":"医生","py":"yīshēng","pos":"Danh từ","vn":"bác sĩ","hv":"y sinh","cum":[{"zh":"好医生","py":"hǎo yīshēng","vn":"bác sĩ giỏi"},{"zh":"医院的医生","py":"yīyuàn de yīshēng","vn":"bác sĩ của bệnh viện"}],"vd":[{"zh":"你家有两个医生？","py":"Nǐ jiā yǒu liǎng gè yīshēng?","vn":"Nhà em có hai bác sĩ cơ à?"}]},{"i":22,"zh":"工作","py":"gōngzuò","pos":"Động từ","vn":"làm việc","hv":"công tác","cum":[{"zh":"在医院工作","py":"zài yīyuàn gōngzuò","vn":"làm việc ở bệnh viện"},{"zh":"去工作","py":"qù gōngzuò","vn":"đi làm"}],"vd":[{"zh":"我爸爸也在医院工作，他也非常忙。","py":"Wǒ bàba yě zài yīyuàn gōngzuò, tā yě fēicháng máng.","vn":"Bố em cũng làm việc ở bệnh viện, ông ấy cũng bận lắm."}]}]},{"anh":[],"tu":[{"i":10,"zh":"在","py":"zài","pos":"Giới từ","vn":"ở, tại","hv":"tại","cum":[{"zh":"在房间里","py":"zài fángjiān li","vn":"ở trong phòng"},{"zh":"在书店","py":"zài shūdiàn","vn":"ở hiệu sách"}],"vd":[{"zh":"猫在房间里吗？","py":"Māo zài fángjiān lǐ ma?","vn":"Con mèo có ở trong phòng không?"}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"},{"ten":"陈天中","anh":"/images/nhan-vat/chen.svg"}],[{"ten":"白家月","anh":"/images/nhan-vat/bai.svg"},{"ten":"李文","anh":"/images/nhan-vat/liwen.svg"}],[{"ten":"刘明","anh":"/images/nhan-vat/liuming.svg"},{"ten":"医生","anh":"/images/nhan-vat/vai-bac-si.svg"}]],"anh":[null,null,null]},"nguonAnh":[{"anh":"/images/truc-quan/hsk1v3/bai-8/meo-ban.webp","tacPham":"Laura cat","tacGia":"Drink powered machine","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=152286253"},{"anh":"/images/truc-quan/hsk1v3/bai-8/hieu-sach.webp","tacPham":"Light Novel Bookstore in Macau","tacGia":"Jacklamf1d14","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=37601043"},{"anh":"/images/truc-quan/hsk1v3/bai-8/truong.webp","tacPham":"QsicHENGDUBldg","tacGia":"WhisperToMe","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=43894533"},{"anh":"/images/truc-quan/hsk1v3/bai-8/ong-nghe.webp","tacPham":"Doctors stethoscope 1","tacGia":"Stethoscopes","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=4540865"},{"anh":"/images/truc-quan/hsk1v3/bai-8/phong.webp","tacPham":"Bedroom Mitcham","tacGia":"Tim Collins","giayPhep":"CC BY-SA 3.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/3.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=19290123"},{"anh":"/images/truc-quan/hsk1v3/bai-8/com-trua.webp","tacPham":"0 series commemorative lunch box (2)","tacGia":"Shellparakeet","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=138631075"}]};
// ==== hết trucQuanData ====
