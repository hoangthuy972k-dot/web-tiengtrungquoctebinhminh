// ══════════════════════════════════════════
// DATA — HSK4 Bài 17: 人与自然 (Con người và thiên nhiên)
// Nguồn: HSK标准教程4下 (Giáo trình chuẩn HSK 4 Tập 2 — nhantriviet.com)
// ══════════════════════════════════════════
var vocabData = [
  {
    "n": 1,
    "zh": "凉快",
    "py": "liángkuai",
    "pos": "Tính từ",
    "vn": "mát mẻ",
    "hv": "lương khoái",
    "em": "🍃",
    "lesson": 1,
    "explain": [
      "Mát (thời tiết). 天气凉快, 凉快多了. So sánh 凉 (mát, lạnh): 凉茶 (Bài 13)."
    ],
    "usage": "天气凉快, 凉快多了, 越来越凉快.",
    "collo": [
      "越来越凉快",
      "凉快多了",
      "这儿很凉快"
    ],
    "ex_zh": "最近天气越来越凉快了，风一刮，草地上就会有一层厚厚的黄叶，看来秋天已经到了。",
    "ex_py": "Zuìjìn tiānqì yuè lái yuè liángkuai le, fēng yì guā, cǎodì shang jiù huì yǒu yì céng hòuhòu de huángyè, kànlái qiūtiān yǐjīng dào le.",
    "ex_vn": "Dạo này thời tiết ngày càng mát, gió vừa thổi, trên bãi cỏ đã có một lớp lá vàng dày, xem ra mùa thu đã đến.",
    "exList": [
      {
        "zh": "最近天气越来越凉快了，风一刮，草地上就会有一层厚厚的黄叶，看来秋天已经到了。",
        "py": "Zuìjìn tiānqì yuè lái yuè liángkuai le, fēng yì guā, cǎodì shang jiù huì yǒu yì céng hòuhòu de huángyè, kànlái qiūtiān yǐjīng dào le.",
        "vn": "Dạo này thời tiết ngày càng mát, gió vừa thổi, trên bãi cỏ đã có một lớp lá vàng dày, xem ra mùa thu đã đến."
      },
      {
        "zh": "A：下了雨，凉快多了，前几天实在是太热了。B：是啊，前两天晚上热得都睡不着，今天终于能睡个好觉了。",
        "py": "A: Xiàle yǔ, liángkuai duō le, qián jǐ tiān shízài shì tài rè le. B: Shì a, qián liǎng tiān wǎnshang rè de dōu shuìbuzháo, jīntiān zhōngyú néng shuì ge hǎo jiào le.",
        "vn": "A: Mưa xong mát hơn nhiều, mấy hôm trước thật sự quá nóng. B: Đúng, hai đêm trước nóng đến không ngủ được, hôm nay cuối cùng được ngủ ngon."
      },
      {
        "zh": "夏天去郊区住几天，那儿比城市凉快多了。",
        "py": "Xiàtiān qù jiāoqū zhù jǐ tiān, nàr bǐ chéngshì liángkuai duō le.",
        "vn": "Mùa hè ra ngoại ô ở vài ngày, ở đó mát hơn thành phố nhiều."
      }
    ],
    "hanzi": [
      {
        "c": "凉",
        "p": "liáng",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "冫 trái → 京 phải",
        "rad": "冫 (băng)",
        "mean": "mát",
        "tip": "Bộ băng 冫 (lạnh) + 京 → MÁT, LẠNH. 凉快 = mát mẻ; 凉茶 = trà mát (Bài 13).",
        "cf": "谅 (liàng – lượng thứ, Bài 16)",
        "w": "凉快 / 凉茶 / 凉水"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mưa xong thì mát hơn nhiều, vì mấy hôm trước thật sự quá nóng.",
        "answer": "下了雨，凉快多了，因为前几天实在是太热了。",
        "answerPy": "Xiàle yǔ, liángkuai duō le, yīnwèi qián jǐ tiān shízài shì tài rè le.",
        "note": "实在 là từ bài 5; Adj + 多了 — hơn hẳn.",
        "pair": "因为……"
      }
    ],
    "colloFull": [
      {
        "zh": "凉快多了",
        "py": "liángkuai duō le",
        "vn": "mát hơn nhiều"
      },
      {
        "zh": "越来越凉快",
        "py": "yuè lái yuè liángkuai",
        "vn": "ngày càng mát"
      },
      {
        "zh": "这儿很凉快",
        "py": "zhèr hěn liángkuai",
        "vn": "ở đây rất mát"
      },
      {
        "zh": "凉快一下",
        "py": "liángkuai yíxià",
        "vn": "hóng mát một chút"
      },
      {
        "zh": "凉快的地方",
        "py": "liángkuai de dìfang",
        "vn": "chỗ mát mẻ"
      }
    ],
    "patterns": [
      {
        "s": "Adj + 多了",
        "m": "Mát hơn nhiều — so sánh có mức độ"
      },
      {
        "s": "凉快 ↔ 热",
        "m": "Mát mẻ ↔ nóng; 暖和 là ấm áp"
      }
    ]
  },
  {
    "n": 2,
    "zh": "热闹",
    "py": "rènao",
    "pos": "Tính từ",
    "vn": "náo nhiệt",
    "hv": "nhiệt náo",
    "em": "🎉",
    "lesson": 1,
    "explain": [
      "Đông vui, nhộn nhịp. 热闹极了, 特别热闹, 不喜欢热闹."
    ],
    "usage": "特别热闹, 热闹极了, 喜欢热闹.",
    "collo": [
      "香山特别热闹",
      "动物园里热闹极了",
      "不太喜欢热闹"
    ],
    "ex_zh": "这几天香山特别热闹，随着气温的降低，那里许多植物的叶子都由绿变黄或者变红，吸引了很多游客参观。",
    "ex_py": "Zhè jǐ tiān Xiāng Shān tèbié rènao, suízhe qìwēn de jiàngdī, nàli xǔduō zhíwù de yèzi dōu yóu lǜ biàn huáng huòzhě biàn hóng, xīyǐnle hěn duō yóukè cānguān.",
    "ex_vn": "Mấy hôm nay Hương Sơn rất náo nhiệt, cùng với nhiệt độ giảm, lá nhiều cây ở đó chuyển từ xanh sang vàng hoặc đỏ, thu hút nhiều du khách tham quan.",
    "exList": [
      {
        "zh": "这几天香山特别热闹，随着气温的降低，那里许多植物的叶子都由绿变黄或者变红，吸引了很多游客参观。",
        "py": "Zhè jǐ tiān Xiāng Shān tèbié rènao, suízhe qìwēn de jiàngdī, nàli xǔduō zhíwù de yèzi dōu yóu lǜ biàn huáng huòzhě biàn hóng, xīyǐnle hěn duō yóukè cānguān.",
        "vn": "Mấy hôm nay Hương Sơn rất náo nhiệt, cùng với nhiệt độ giảm, lá nhiều cây ở đó chuyển từ xanh sang vàng hoặc đỏ, thu hút nhiều du khách tham quan."
      },
      {
        "zh": "入口处排队的人很多，动物园里热闹极了。",
        "py": "Rùkǒu chù pái duì de rén hěn duō, dòngwùyuán li rènao jíle.",
        "vn": "Ở cổng vào rất nhiều người xếp hàng, trong sở thú náo nhiệt vô cùng."
      },
      {
        "zh": "A：你经常参加学校举办的舞会吗？B：不，我从来没参加过，我不太喜欢热闹。",
        "py": "A: Nǐ jīngcháng cānjiā xuéxiào jǔbàn de wǔhuì ma? B: Bù, wǒ cónglái méi cānjiāguo, wǒ bú tài xǐhuan rènao.",
        "vn": "A: Bạn hay dự vũ hội trường tổ chức không? B: Không, tôi chưa từng dự, tôi không thích náo nhiệt lắm."
      }
    ],
    "hanzi": [
      {
        "c": "闹",
        "p": "nào",
        "type": "半包围结构 · Nửa bao quanh",
        "st": 8,
        "ord": "门 bao → 市 trong",
        "rad": "门 (môn)",
        "mean": "ồn ào",
        "tip": "Cửa 门 + chợ 市 → ỒN ÀO, NÁO. 热闹 = nóng và ồn = náo nhiệt; 闹钟 = báo thức (Bài 15).",
        "cf": "闻 (wén – nghe)",
        "w": "热闹 / 闹钟"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Không những cổng vào rất đông người xếp hàng, mà trong sở thú cũng náo nhiệt vô cùng.",
        "answer": "不但入口处排队的人很多，而且动物园里也热闹极了。",
        "answerPy": "Búdàn rùkǒu chù páiduì de rén hěn duō, érqiě dòngwùyuán li yě rènao jí le.",
        "note": "Adj + 极了 — mức độ cao nhất.",
        "pair": "不但……而且……"
      }
    ],
    "colloFull": [
      {
        "zh": "特别热闹",
        "py": "tèbié rènao",
        "vn": "cực kỳ náo nhiệt"
      },
      {
        "zh": "热闹极了",
        "py": "rènao jí le",
        "vn": "náo nhiệt vô cùng"
      },
      {
        "zh": "不喜欢热闹",
        "py": "bù xǐhuan rènao",
        "vn": "không thích ồn ào"
      },
      {
        "zh": "很热闹的地方",
        "py": "hěn rènao de dìfang",
        "vn": "nơi nhộn nhịp"
      },
      {
        "zh": "热闹起来",
        "py": "rènao qǐlai",
        "vn": "nhộn nhịp hẳn lên"
      }
    ],
    "patterns": [
      {
        "s": "Adj + 极了",
        "m": "Cực kỳ … — mức độ cao nhất"
      },
      {
        "s": "热闹 ≠ 吵",
        "m": "热闹 mang nghĩa tích cực, vui vẻ đông người"
      }
    ]
  },
  {
    "n": 3,
    "zh": "云",
    "py": "yún",
    "pos": "Danh từ",
    "vn": "mây",
    "hv": "vân",
    "em": "☁️",
    "lesson": 1,
    "explain": [
      "Mây trên trời. 天上的云, 一朵云, 白云."
    ],
    "usage": "天上的云, 白云, 云很多.",
    "collo": [
      "天上的云",
      "一朵白云",
      "云越来越厚"
    ],
    "ex_zh": "你看天上的云，今天肯定有大雨。",
    "ex_py": "Nǐ kàn tiānshang de yún, jīntiān kěndìng yǒu dà yǔ.",
    "ex_vn": "Bạn xem mây trên trời kìa, hôm nay chắc chắn có mưa to.",
    "exList": [
      {
        "zh": "你看天上的云，今天肯定有大雨。再说，香山上看红叶的人太多了。",
        "py": "Nǐ kàn tiānshang de yún, jīntiān kěndìng yǒu dà yǔ. Zàishuō, Xiāng Shān shang kàn hóngyè de rén tài duō le.",
        "vn": "Bạn xem mây trên trời kìa, hôm nay chắc chắn mưa to. Hơn nữa, người xem lá đỏ trên Hương Sơn đông quá."
      },
      {
        "zh": "今天天气真好，蓝蓝的天上一朵云也没有。",
        "py": "Jīntiān tiānqì zhēn hǎo, lánlán de tiānshang yì duǒ yún yě méiyǒu.",
        "vn": "Hôm nay trời đẹp thật, bầu trời xanh không một gợn mây."
      },
      {
        "zh": "云越来越厚，恐怕一会儿要下雨了。",
        "py": "Yún yuè lái yuè hòu, kǒngpà yíhuìr yào xià yǔ le.",
        "vn": "Mây ngày càng dày, e là lát nữa sẽ mưa."
      }
    ],
    "hanzi": [
      {
        "c": "云",
        "p": "yún",
        "type": "独体字 · Chữ đơn thể",
        "st": 4,
        "ord": "一 → 一 → 厶",
        "rad": "二 (nhị)",
        "mean": "mây",
        "tip": "Tượng hình đám MÂY cuộn (厶 là mây cuộn dưới trời 二). Giản thể của 雲.",
        "cf": "去 (qù – đi)",
        "w": "云 / 白云 / 云南"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Mây ngày càng dày, e là lát nữa sẽ mưa.",
        "answer": "云越来越厚，恐怕一会儿要下雨了。",
        "answerPy": "Yún yuè lái yuè hòu, kǒngpà yíhuìr yào xià yǔ le.",
        "note": "厚 (Bài 13), 恐怕 (Bài 16), 要……了.",
        "pair": "越……越……"
      }
    ],
    "colloFull": [
      {
        "zh": "天上的云",
        "py": "tiān shàng de yún",
        "vn": "mây trên trời"
      },
      {
        "zh": "一朵白云",
        "py": "yī duo bái yún",
        "vn": "một đám mây trắng"
      },
      {
        "zh": "云越来越厚",
        "py": "yún yuè lái yuè hòu",
        "vn": "mây ngày càng dày"
      },
      {
        "zh": "乌云",
        "py": "wūyún",
        "vn": "mây đen"
      },
      {
        "zh": "云很多",
        "py": "yún hěn duō",
        "vn": "nhiều mây"
      }
    ],
    "patterns": [
      {
        "s": "một + 朵 + 云",
        "m": "Lượng từ 朵 cho mây và hoa"
      },
      {
        "s": "云 + 厚 / 多",
        "m": "Mây dày / nhiều — 厚 là từ bài 13"
      }
    ]
  },
  {
    "n": 4,
    "zh": "广播",
    "py": "guǎngbō",
    "pos": "Danh từ",
    "vn": "chương trình phát thanh/truyền hình",
    "hv": "quảng bá",
    "em": "📻",
    "lesson": 1,
    "explain": [
      "Phát thanh, chương trình phát trên đài. 听广播, 广播里说, 广播说."
    ],
    "usage": "听广播, 广播里说, 广播说明天……",
    "collo": [
      "广播里说",
      "刚才听广播说",
      "学校广播"
    ],
    "ex_zh": "咱们改天去长城吧，广播里说那里也有不少专门看红叶的好地方。",
    "ex_py": "Zánmen gǎitiān qù Chángchéng ba, guǎngbō li shuō nàli yě yǒu bù shǎo zhuānmén kàn hóngyè de hǎo dìfang.",
    "ex_vn": "Chúng ta để hôm khác đi Trường Thành đi, đài nói ở đó cũng có nhiều chỗ ngắm lá đỏ rất đẹp.",
    "exList": [
      {
        "zh": "咱们改天去长城吧，广播里说那里也有不少专门看红叶的好地方。",
        "py": "Zánmen gǎitiān qù Chángchéng ba, guǎngbō li shuō nàli yě yǒu bù shǎo zhuānmén kàn hóngyè de hǎo dìfang.",
        "vn": "Chúng ta để hôm khác đi Trường Thành đi, đài nói ở đó cũng có nhiều chỗ ngắm lá đỏ rất đẹp."
      },
      {
        "zh": "刚才听广播说明天可能会下大雨，足球比赛恐怕要推迟了。",
        "py": "Gāngcái tīng guǎngbō shuō míngtiān kěnéng huì xià dà yǔ, zúqiú bǐsài kǒngpà yào tuīchí le.",
        "vn": "Vừa nghe đài nói mai có thể mưa to, trận bóng e là phải hoãn."
      },
      {
        "zh": "爷爷每天早上都一边喝茶一边听广播。",
        "py": "Yéye měi tiān zǎoshang dōu yìbiān hē chá yìbiān tīng guǎngbō.",
        "vn": "Ông ngày nào cũng vừa uống trà vừa nghe đài vào buổi sáng."
      }
    ],
    "hanzi": [
      {
        "c": "播",
        "p": "bō",
        "type": "左右结构 · Trái-phải",
        "st": 15,
        "ord": "扌 trái → 番 phải",
        "rad": "扌 (thủ)",
        "mean": "gieo, phát",
        "tip": "Tay 扌 + 番 → tay GIEO hạt → mở rộng thành PHÁT (sóng). 广播 = phát rộng = phát thanh; 播放 = phát.",
        "cf": "番 (fān – lượt)",
        "w": "广播 / 播放 / 直播"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vừa nghe đài nói mai có thể mưa to, nên trận bóng e là phải hoãn.",
        "answer": "刚才听广播说明天可能会下大雨，所以足球比赛恐怕要推迟了。",
        "answerPy": "Gāngcái tīng guǎngbō shuō míngtiān kěnéng huì xià dàyǔ, suǒyǐ zúqiú bǐsài kǒngpà yào tuīchí le.",
        "note": "恐怕 và 推 đều là từ bài 16.",
        "pair": "因为……所以……"
      }
    ],
    "colloFull": [
      {
        "zh": "听广播",
        "py": "tīng guǎngbō",
        "vn": "nghe đài"
      },
      {
        "zh": "广播里说",
        "py": "guǎngbō li shuō",
        "vn": "trên đài nói"
      },
      {
        "zh": "学校广播",
        "py": "xuéxiào guǎngbō",
        "vn": "loa phát thanh của trường"
      },
      {
        "zh": "广播节目",
        "py": "guǎngbō jiémù",
        "vn": "chương trình phát thanh"
      },
      {
        "zh": "刚才听广播说",
        "py": "gāngcái tīng guǎngbō shuō",
        "vn": "vừa nghe đài nói"
      }
    ],
    "patterns": [
      {
        "s": "听 + 广播",
        "m": "Nghe đài phát thanh"
      },
      {
        "s": "广播里 + 说 + mệnh đề",
        "m": "Trên đài nói rằng…"
      }
    ]
  },
  {
    "n": 5,
    "zh": "照",
    "py": "zhào",
    "pos": "Động từ",
    "vn": "chụp (ảnh); chiếu",
    "hv": "chiếu",
    "em": "📷",
    "lesson": 1,
    "explain": [
      "(1) Chụp ảnh: 照相, 照照片. (2) Chiếu sáng: 灯光照到, 阳光照在."
    ],
    "usage": "照照片, 照相, 照到.",
    "collo": [
      "多照点儿照片",
      "给它们照照片",
      "灯光照到"
    ],
    "ex_zh": "真可惜，我还想多照点儿香山的照片呢。",
    "ex_py": "Zhēn kěxī, wǒ hái xiǎng duō zhào diǎnr Xiāng Shān de zhàopiàn ne.",
    "ex_vn": "Tiếc thật, tôi còn muốn chụp thêm ảnh Hương Sơn.",
    "exList": [
      {
        "zh": "真可惜，我还想多照点儿香山的照片呢。",
        "py": "Zhēn kěxī, wǒ hái xiǎng duō zhào diǎnr Xiāng Shān de zhàopiàn ne.",
        "vn": "Tiếc thật, tôi còn muốn chụp thêm ảnh Hương Sơn."
      },
      {
        "zh": "熊猫们也变得特别活泼，我还给它们照了不少照片呢。",
        "py": "Xióngmāomen yě biànde tèbié huópō, wǒ hái gěi tāmen zhàole bù shǎo zhàopiàn ne.",
        "vn": "Gấu trúc cũng trở nên rất hoạt bát, tôi còn chụp cho chúng khá nhiều ảnh."
      },
      {
        "zh": "每当后面汽车的灯光照到它时，它就会反光，这样就能提醒司机前方有人。",
        "py": "Měi dāng hòumiàn qìchē de dēngguāng zhàodào tā shí, tā jiù huì fǎnguāng, zhèyàng jiù néng tíxǐng sījī qiánfāng yǒu rén.",
        "vn": "Mỗi khi đèn xe phía sau chiếu vào nó, nó sẽ phản quang, như vậy nhắc tài xế phía trước có người."
      }
    ],
    "hanzi": [
      {
        "c": "照",
        "p": "zhào",
        "type": "上下结构 · Trên-dưới",
        "st": 13,
        "ord": "昭 trên → 灬 dưới",
        "rad": "灬 (hỏa)",
        "mean": "chiếu",
        "tip": "昭(sáng) + 灬(lửa) → ánh sáng CHIẾU. 照片 = ảnh; 照顾 = chăm sóc (Bài 3); 护照 = hộ chiếu; 按照 = theo (Bài 4).",
        "cf": "昭 (zhāo – sáng)",
        "w": "照 / 照片 / 照顾 / 护照 / 按照"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tiếc thật, vì trời mưa nên tôi không chụp thêm được ảnh Hương Sơn.",
        "answer": "真可惜，因为下雨了，所以我没能多照点儿香山的照片。",
        "answerPy": "Zhēn kěxī, yīnwèi xiàyǔ le, suǒyǐ wǒ méi néng duō zhào diǎnr Xiāngshān de zhàopiàn.",
        "note": "可惜 là từ bài 12; 照照片 — 照 cũng dùng cho 照镜子 (bài 2).",
        "pair": "因为……所以……"
      }
    ],
    "colloFull": [
      {
        "zh": "照照片",
        "py": "zhào zhàopiàn",
        "vn": "chụp ảnh"
      },
      {
        "zh": "多照点儿",
        "py": "duō zhào diǎn ér",
        "vn": "chụp thêm chút"
      },
      {
        "zh": "给它们照照片",
        "py": "gěi tāmen zhào zhàopiàn",
        "vn": "chụp ảnh cho chúng"
      },
      {
        "zh": "照镜子",
        "py": "zhào jìngzi",
        "vn": "soi gương"
      },
      {
        "zh": "灯光照到",
        "py": "dēng guāng zhào dào",
        "vn": "ánh đèn chiếu tới"
      }
    ],
    "patterns": [
      {
        "s": "给 + ai / cái gì + 照照片",
        "m": "Chụp ảnh cho ai"
      },
      {
        "s": "照 vừa là \"chụp\" vừa là \"chiếu, soi\" — 照镜子 là từ bài 2"
      }
    ]
  },
  {
    "n": 6,
    "zh": "倒",
    "py": "dào",
    "pos": "Phó từ",
    "vn": "nhưng, lại (chỉ sự tương phản)",
    "hv": "đảo",
    "em": "🔄",
    "lesson": 1,
    "explain": [
      "Phó từ: trái với dự đoán, ngữ khí trách móc hoặc nhượng bộ (倒是). Động từ: đổ, rót (倒水, 倒茶). Ngữ pháp trọng tâm."
    ],
    "usage": "倒是……，就是……; 倒比……还……; 倒杯水.",
    "collo": [
      "倒是一个好主意",
      "倒比骑车还慢",
      "给我倒杯水"
    ],
    "ex_zh": "去长城倒是一个好主意，那我们明天去吧。",
    "ex_py": "Qù Chángchéng dào shì yí ge hǎo zhǔyi, nà wǒmen míngtiān qù ba.",
    "ex_vn": "Đi Trường Thành thì đúng là ý hay, vậy mai chúng ta đi nhé.",
    "exList": [
      {
        "zh": "去长城倒是一个好主意，那我们明天去吧。",
        "py": "Qù Chángchéng dào shì yí ge hǎo zhǔyi, nà wǒmen míngtiān qù ba.",
        "vn": "Đi Trường Thành thì đúng là ý hay, vậy mai chúng ta đi nhé."
      },
      {
        "zh": "我以为坐出租车会快些，没想到倒比骑车还慢。",
        "py": "Wǒ yǐwéi zuò chūzūchē huì kuài xiē, méi xiǎngdào dào bǐ qí chē hái màn.",
        "vn": "Tôi tưởng đi taxi nhanh hơn, không ngờ lại còn chậm hơn đi xe đạp."
      },
      {
        "zh": "麻烦你给我倒杯咖啡吧，困死我了。",
        "py": "Máfan nǐ gěi wǒ dào bēi kāfēi ba, kùn sǐ wǒ le.",
        "vn": "Làm phiền rót cho tôi cốc cà phê, tôi buồn ngủ chết mất."
      }
    ],
    "hanzi": [
      {
        "c": "倒",
        "p": "dào",
        "type": "左右结构 · Trái-phải",
        "st": 10,
        "ord": "亻 trái → 到 phải",
        "rad": "亻 (nhân)",
        "mean": "ngược; đổ",
        "tip": "Người 亻 + 到 → NGƯỢC LẠI, ĐỔ (dào). Đọc dǎo = ngã (摔倒). Phó từ 倒 = lại, trái dự đoán.",
        "cf": "到 (dào – đến)",
        "w": "倒 / 倒是 / 倒水 / 摔倒 (dǎo)"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi tưởng đi taxi nhanh hơn, không ngờ lại còn chậm hơn đi xe đạp.",
        "answer": "我以为坐出租车会快些，没想到倒比骑车还慢。",
        "answerPy": "Wǒ yǐwéi zuò chūzūchē huì kuài xiē, méi xiǎngdào dào bǐ qí chē hái màn.",
        "note": "以为 (Bài 4), 比……还 (Bài 5).",
        "pair": "比……还……"
      },
      {
        "promptLang": "vi",
        "prompt": "Phiền bạn rót cho tôi cốc cà phê, vì tôi buồn ngủ chết đi được.",
        "answer": "麻烦你给我倒杯咖啡吧，因为我困死了。",
        "answerPy": "Máfan nǐ gěi wǒ dào bēi kāfēi ba, yīnwèi wǒ kùn sǐ le.",
        "note": "困 là từ bài 10; 倒 ở đây là dào — rót, khác 倒 (lại).",
        "pair": "因为……"
      }
    ],
    "colloFull": [
      {
        "zh": "倒是一个好主意",
        "py": "dào shì yí gè hǎo zhǔyi",
        "vn": "lại là ý hay đấy"
      },
      {
        "zh": "倒比骑车还慢",
        "py": "dào bǐ qí chē hái màn",
        "vn": "lại còn chậm hơn đạp xe"
      },
      {
        "zh": "倒杯水",
        "py": "dào bēi shuǐ",
        "vn": "rót cốc nước"
      },
      {
        "zh": "倒垃圾",
        "py": "dào lājī",
        "vn": "đổ rác"
      },
      {
        "zh": "你说得倒容易",
        "py": "nǐ shuō de dào róngyì",
        "vn": "anh nói thì dễ"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 倒 + V / Adj (dào)",
        "m": "Lại … — trái với điều người ta tưởng"
      },
      {
        "s": "倒 (dào, lại) ≠ 倒 (dào, rót, đổ) — cùng âm, khác nghĩa"
      }
    ]
  },
  {
    "n": 7,
    "zh": "毛",
    "py": "máo",
    "pos": "Danh từ",
    "vn": "lông",
    "hv": "mao",
    "em": "🐕",
    "lesson": 2,
    "explain": [
      "Lông động vật, tóc (头发 = 毛发). 毛巾 (Bài 14) = khăn bông; 毛 cũng là đơn vị tiền (一毛钱)."
    ],
    "usage": "狗毛, 毛很漂亮, 动物的皮毛.",
    "collo": [
      "毛真漂亮",
      "狗毛",
      "用动物的皮毛做的衣服"
    ],
    "ex_zh": "你的这只大黑狗毛真漂亮，而且这么聪明，每次见了都想抱一抱它。",
    "ex_py": "Nǐ de zhè zhī dà hēi gǒu máo zhēn piàoliang, érqiě zhème cōngming, měi cì jiànle dōu xiǎng bào yi bào tā.",
    "ex_vn": "Con chó đen to của bạn lông đẹp thật, lại còn thông minh thế, lần nào gặp cũng muốn ôm nó.",
    "exList": [
      {
        "zh": "你的这只大黑狗毛真漂亮，而且这么聪明，每次见了都想抱一抱它。",
        "py": "Nǐ de zhè zhī dà hēi gǒu máo zhēn piàoliang, érqiě zhème cōngming, měi cì jiànle dōu xiǎng bào yi bào tā.",
        "vn": "Con chó đen to của bạn lông đẹp thật, lại còn thông minh thế, lần nào gặp cũng muốn ôm nó."
      },
      {
        "zh": "你会买用动物的皮毛做的衣服吗？为什么？",
        "py": "Nǐ huì mǎi yòng dòngwù de pímáo zuò de yīfu ma? Wèishénme?",
        "vn": "Bạn có mua quần áo làm từ lông thú không? Vì sao?"
      },
      {
        "zh": "这只猫的毛又白又长，摸起来很舒服。",
        "py": "Zhè zhī māo de máo yòu bái yòu cháng, mō qilai hěn shūfu.",
        "vn": "Lông con mèo này vừa trắng vừa dài, sờ vào rất thích."
      }
    ],
    "hanzi": [
      {
        "c": "毛",
        "p": "máo",
        "type": "独体字 · Chữ đơn thể",
        "st": 4,
        "ord": "丿 → 一 → 一 → 乚",
        "rad": "毛 (mao)",
        "mean": "lông",
        "tip": "Tượng hình túm LÔNG. 毛巾 (Bài 14), 毛衣 (áo len), 一毛钱 (hào), 毛病.",
        "cf": "手 (shǒu – tay)",
        "w": "毛 / 毛巾 / 毛衣 / 毛病"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Lông con mèo này vừa trắng vừa dài, sờ vào rất thích.",
        "answer": "这只猫的毛又白又长，摸起来很舒服。",
        "answerPy": "Zhè zhī māo de máo yòu bái yòu cháng, mō qilai hěn shūfu.",
        "note": "又……又 (Bài 1), 起来 (Bài 15).",
        "pair": "又……又……"
      }
    ],
    "colloFull": [
      {
        "zh": "毛很漂亮",
        "py": "máo hěn piàoliang",
        "vn": "lông rất đẹp"
      },
      {
        "zh": "狗毛",
        "py": "gǒu máo",
        "vn": "lông chó"
      },
      {
        "zh": "皮毛",
        "py": "pímáo",
        "vn": "da lông"
      },
      {
        "zh": "白色的毛",
        "py": "báisè de máo",
        "vn": "lông trắng"
      },
      {
        "zh": "毛衣",
        "py": "máoyī",
        "vn": "áo len"
      }
    ],
    "patterns": [
      {
        "s": "动物 + 的 + 毛",
        "m": "Lông của con vật nào"
      },
      {
        "s": "毛 + 衣",
        "m": "Áo (衣) làm bằng lông (毛) = áo len"
      }
    ]
  },
  {
    "n": 8,
    "zh": "抱",
    "py": "bào",
    "pos": "Động từ",
    "vn": "bế, bồng, ôm",
    "hv": "bão",
    "em": "🤗",
    "lesson": 2,
    "explain": [
      "Ôm vào lòng. 抱一抱, 抱着孩子, 抱歉 (Bài 14) = ôm nỗi áy náy."
    ],
    "usage": "抱一抱, 抱着, 抱孩子.",
    "collo": [
      "想抱一抱它",
      "抱着孩子",
      "紧紧地抱住"
    ],
    "ex_zh": "每次见了都想抱一抱它。",
    "ex_py": "Měi cì jiànle dōu xiǎng bào yi bào tā.",
    "ex_vn": "Lần nào gặp cũng muốn ôm nó.",
    "exList": [
      {
        "zh": "你的这只大黑狗毛真漂亮，而且这么聪明，每次见了都想抱一抱它。",
        "py": "Nǐ de zhè zhī dà hēi gǒu máo zhēn piàoliang, érqiě zhème cōngming, měi cì jiànle dōu xiǎng bào yi bào tā.",
        "vn": "Con chó đen to của bạn lông đẹp thật, lại còn thông minh thế, lần nào gặp cũng muốn ôm nó."
      },
      {
        "zh": "妈妈抱着孩子，一边走一边给他讲故事。",
        "py": "Māma bàozhe háizi, yìbiān zǒu yìbiān gěi tā jiǎng gùshi.",
        "vn": "Mẹ bế con, vừa đi vừa kể chuyện cho bé."
      },
      {
        "zh": "很久没见，两个老朋友激动地抱在了一起。",
        "py": "Hěn jiǔ méi jiàn, liǎng ge lǎo péngyou jīdòng de bào zài le yìqǐ.",
        "vn": "Lâu ngày không gặp, hai người bạn cũ xúc động ôm lấy nhau."
      }
    ],
    "hanzi": [
      {
        "c": "抱",
        "p": "bào",
        "type": "左右结构 · Trái-phải",
        "st": 8,
        "ord": "扌 trái → 包 phải",
        "rad": "扌 (thủ)",
        "mean": "ôm",
        "tip": "Tay 扌 + 包(bọc) → hai tay BỌC lấy → ÔM. 抱歉 (Bài 14) = ôm lỗi = xin lỗi.",
        "cf": "包 (bāo – bọc, túi)",
        "w": "抱 / 抱歉 / 拥抱"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hai người bạn cũ lâu ngày không gặp, vừa thấy nhau là xúc động ôm chầm lấy nhau.",
        "answer": "很久没见的两个老朋友，一见面就激动地抱在了一起。",
        "answerPy": "Hěn jiǔ méi jiàn de liǎng ge lǎo péngyou, yí jiànmiàn jiù jīdòng de bào zàile yìqǐ.",
        "note": "激动 là từ bài 16 — 激动地 + V.",
        "pair": "一……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "抱一抱它",
        "py": "bào yí bào tā",
        "vn": "ôm nó một cái"
      },
      {
        "zh": "抱着孩子",
        "py": "bào zhe háizi",
        "vn": "bế đứa bé"
      },
      {
        "zh": "紧紧地抱住",
        "py": "jǐnjǐn de bào zhù",
        "vn": "ôm chặt lấy"
      },
      {
        "zh": "抱在一起",
        "py": "bào zài yìqǐ",
        "vn": "ôm lấy nhau"
      },
      {
        "zh": "抱起来",
        "py": "bào qǐlai",
        "vn": "bế lên"
      }
    ],
    "patterns": [
      {
        "s": "抱 + 着 + ai",
        "m": "Đang bế, đang ôm ai"
      },
      {
        "s": "抱一抱",
        "m": "Ôm một cái — động từ lặp làm nhẹ đi"
      }
    ]
  },
  {
    "n": 9,
    "zh": "干",
    "py": "gàn",
    "pos": "Động từ",
    "vn": "làm",
    "hv": "cán",
    "em": "🛠️",
    "lesson": 2,
    "explain": [
      "Làm (việc, sự nghiệp) — khẩu ngữ. 干什么, 干工作, 好好儿干. Đọc gān = khô (擦干, 牛肉干). Ngữ pháp trọng tâm."
    ],
    "usage": "干什么, 好好儿干, 干活儿.",
    "collo": [
      "让它干什么",
      "好好儿干",
      "干工作"
    ],
    "ex_zh": "每次你让它干什么，它就像能听懂你的话一样去做。",
    "ex_py": "Měi cì nǐ ràng tā gàn shénme, tā jiù xiàng néng tīngdǒng nǐ de huà yíyàng qù zuò.",
    "ex_vn": "Mỗi lần bạn bảo nó làm gì, nó làm như thể hiểu lời bạn vậy.",
    "exList": [
      {
        "zh": "每次你让它干什么，它就像能听懂你的话一样去做。",
        "py": "Měi cì nǐ ràng tā gàn shénme, tā jiù xiàng néng tīngdǒng nǐ de huà yíyàng qù zuò.",
        "vn": "Mỗi lần bạn bảo nó làm gì, nó làm như thể hiểu lời bạn vậy."
      },
      {
        "zh": "A：你这篇报道写得很好，以后要继续努力。B：谢谢您，我一定会好好儿干的。",
        "py": "A: Nǐ zhè piān bàodào xiě de hěn hǎo, yǐhòu yào jìxù nǔlì. B: Xièxie nín, wǒ yídìng huì hǎohāor gàn de.",
        "vn": "A: Bài báo này bạn viết rất tốt, sau này tiếp tục cố gắng. B: Cảm ơn, tôi nhất định sẽ làm tốt."
      },
      {
        "zh": "干工作的时候一定要认真、仔细，要注意到计划上的每一个地方，否则就很容易出问题。",
        "py": "Gàn gōngzuò de shíhou yídìng yào rènzhēn, zǐxì, yào zhùyì dào jìhuà shang de měi yí ge dìfang, fǒuzé jiù hěn róngyì chū wèntí.",
        "vn": "Khi làm việc nhất định phải nghiêm túc, cẩn thận, chú ý từng chỗ trong kế hoạch, nếu không dễ xảy ra vấn đề."
      }
    ],
    "hanzi": [
      {
        "c": "干",
        "p": "gàn",
        "type": "独体字 · Chữ đơn thể",
        "st": 3,
        "ord": "一 → 一 → 丨",
        "rad": "干 (can)",
        "mean": "làm; khô",
        "tip": "Chữ 3 nét. Đọc gàn = LÀM (干活儿, 干杯); đọc gān = KHÔ (干净, 擦干, 饼干). Đa âm quan trọng!",
        "cf": "千 (qiān – nghìn)",
        "w": "干 (gàn) / 干净 (gān) / 饼干 / 干杯"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cảm ơn ngài, chỉ cần ngài tin tôi thì tôi nhất định sẽ làm cho tốt.",
        "answer": "谢谢您，只要您相信我，我就一定会好好儿干的。",
        "answerPy": "Xièxie nín, zhǐyào nín xiāngxìn wǒ, wǒ jiù yídìng huì hǎohāor gàn de.",
        "note": "干 (gàn) là làm, khác 干 (gān) là khô.",
        "pair": "只要……就……"
      },
      {
        "promptLang": "vi",
        "prompt": "Khi làm việc nhất định phải nghiêm túc, cẩn thận, nếu không dễ xảy ra vấn đề.",
        "answer": "干工作的时候一定要认真、仔细，否则就很容易出问题。",
        "answerPy": "Gàn gōngzuò de shíhou yídìng yào rènzhēn, zǐxì, fǒuzé jiù hěn róngyì chū wèntí.",
        "note": "仔细 (Bài 12), 否则 (Bài 11).",
        "pair": "一……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "好好儿干",
        "py": "hǎohǎo ér gàn",
        "vn": "làm cho tốt"
      },
      {
        "zh": "干工作",
        "py": "gàn gōngzuò",
        "vn": "làm việc"
      },
      {
        "zh": "干什么",
        "py": "gàn shénme",
        "vn": "làm gì"
      },
      {
        "zh": "干得不错",
        "py": "gàn de búcuò",
        "vn": "làm khá tốt"
      },
      {
        "zh": "让它干什么",
        "py": "ràng tā gàn shénme",
        "vn": "bắt nó làm gì"
      }
    ],
    "patterns": [
      {
        "s": "干 (gàn, làm) ≠ 干 (gān, khô)"
      },
      {
        "s": "干 ≈ 做",
        "m": "干 thiên khẩu ngữ, dùng cho việc chân tay"
      }
    ]
  },
  {
    "n": 10,
    "zh": "严格",
    "py": "yángé",
    "pos": "Tính từ",
    "vn": "nghiêm khắc, nghiêm ngặt",
    "hv": "nghiêm cách",
    "em": "📏",
    "lesson": 2,
    "explain": [
      "Yêu cầu chặt chẽ, không dễ dãi. 严格按照, 严格要求, 对……很严格."
    ],
    "usage": "严格按照要求, 严格要求自己, 对学生很严格.",
    "collo": [
      "严格按照你的要求",
      "严格要求自己",
      "老师很严格"
    ],
    "ex_zh": "然后它就会严格按照你的要求做了。",
    "ex_py": "Ránhòu tā jiù huì yángé ànzhào nǐ de yāoqiú zuò le.",
    "ex_vn": "Sau đó nó sẽ làm nghiêm ngặt theo yêu cầu của bạn.",
    "exList": [
      {
        "zh": "应该耐心地一遍一遍地教给它，使它熟悉，然后它就会严格按照你的要求做了。",
        "py": "Yīnggāi nàixīn de yí biàn yí biàn de jiāo gěi tā, shǐ tā shúxī, ránhòu tā jiù huì yángé ànzhào nǐ de yāoqiú zuò le.",
        "vn": "Nên kiên nhẫn dạy nó từng lần một, để nó quen, sau đó nó sẽ làm nghiêm ngặt theo yêu cầu của bạn."
      },
      {
        "zh": "只有以严格的标准来要求自己才会让自己变得更优秀。",
        "py": "Zhǐyǒu yǐ yángé de biāozhǔn lái yāoqiú zìjǐ cái huì ràng zìjǐ biànde gèng yōuxiù.",
        "vn": "Chỉ khi lấy tiêu chuẩn nghiêm khắc yêu cầu bản thân mới trở nên xuất sắc hơn."
      },
      {
        "zh": "我们老师对学生很严格，但是大家都很尊重他。",
        "py": "Wǒmen lǎoshī duì xuésheng hěn yángé, dànshì dàjiā dōu hěn zūnzhòng tā.",
        "vn": "Thầy chúng tôi rất nghiêm với học sinh, nhưng mọi người đều tôn trọng thầy."
      }
    ],
    "hanzi": [
      {
        "c": "严",
        "p": "yán",
        "type": "上下结构 · Trên-dưới",
        "st": 7,
        "ord": "一 → 业 → 厂",
        "rad": "一 (nhất)",
        "mean": "nghiêm",
        "tip": "Giản thể của 嚴 → NGHIÊM. 严格 = nghiêm ngặt; 严重 = nghiêm trọng (Bài 8).",
        "cf": "亚 (yà – Á)",
        "w": "严格 / 严重"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Thầy chúng tôi rất nghiêm với học sinh, nhưng mọi người đều tôn trọng thầy.",
        "answer": "我们老师对学生很严格，但是大家都很尊重他。",
        "answerPy": "Wǒmen lǎoshī duì xuésheng hěn yángé, dànshì dàjiā dōu hěn zūnzhòng tā.",
        "note": "对……严格, 尊重 (Bài 16).",
        "pair": "……，但是……"
      }
    ],
    "colloFull": [
      {
        "zh": "严格要求自己",
        "py": "yángé yāoqiú zìjǐ",
        "vn": "nghiêm khắc với bản thân"
      },
      {
        "zh": "老师很严格",
        "py": "lǎoshī hěn yángé",
        "vn": "thầy rất nghiêm"
      },
      {
        "zh": "严格按照要求",
        "py": "yángé ànzhào yāoqiú",
        "vn": "nghiêm ngặt theo yêu cầu"
      },
      {
        "zh": "严格的标准",
        "py": "yángé de biāozhǔn",
        "vn": "tiêu chuẩn nghiêm ngặt"
      },
      {
        "zh": "对他很严格",
        "py": "duì tā hěn yángé",
        "vn": "rất nghiêm với anh ấy"
      }
    ],
    "patterns": [
      {
        "s": "对 + ai + 严格",
        "m": "Nghiêm khắc với ai"
      },
      {
        "s": "严格 + 要求 + ai",
        "m": "Yêu cầu ai một cách nghiêm khắc"
      }
    ]
  },
  {
    "n": 11,
    "zh": "难受",
    "py": "nánshòu",
    "pos": "Tính từ",
    "vn": "bực bội, buồn rầu; khó chịu",
    "hv": "nan thụ",
    "em": "😣",
    "lesson": 2,
    "explain": [
      "(1) Trong lòng buồn, khó chịu: 心里难受. (2) Cơ thể khó chịu: 头疼得难受. Trái nghĩa: 舒服."
    ],
    "usage": "心里难受, 有些难受, 难受极了.",
    "collo": [
      "在你心里难受的时候",
      "坐久了有些难受",
      "难受得吃不下饭"
    ],
    "ex_zh": "狗是我们的好朋友，它能听懂人的话，明白人的心情。在你心里难受的时候，它会一直陪着你。",
    "ex_py": "Gǒu shì wǒmen de hǎo péngyou, tā néng tīngdǒng rén de huà, míngbai rén de xīnqíng. Zài nǐ xīnli nánshòu de shíhou, tā huì yìzhí péizhe nǐ.",
    "ex_vn": "Chó là bạn tốt của chúng ta, nó hiểu lời người, hiểu tâm trạng người. Khi bạn buồn, nó sẽ luôn ở bên bạn.",
    "exList": [
      {
        "zh": "狗是我们的好朋友，它能听懂人的话，明白人的心情。在你心里难受的时候，它会一直陪着你。",
        "py": "Gǒu shì wǒmen de hǎo péngyou, tā néng tīngdǒng rén de huà, míngbai rén de xīnqíng. Zài nǐ xīnli nánshòu de shíhou, tā huì yìzhí péizhe nǐ.",
        "vn": "Chó là bạn tốt của chúng ta, nó hiểu lời người, hiểu tâm trạng người. Khi bạn buồn, nó sẽ luôn ở bên bạn."
      },
      {
        "zh": "A：工作半天了，起来活动活动。B：好，坐久了确实有些难受。",
        "py": "A: Gōngzuò bàntiān le, qǐlai huódòng huódòng. B: Hǎo, zuò jiǔ le quèshí yǒuxiē nánshòu.",
        "vn": "A: Làm việc nửa ngày rồi, đứng dậy vận động đi. B: Ừ, ngồi lâu quả thật hơi khó chịu."
      },
      {
        "zh": "听到这个消息，她难受得一整天都没吃饭。",
        "py": "Tīngdào zhège xiāoxi, tā nánshòu de yì zhěng tiān dōu méi chī fàn.",
        "vn": "Nghe tin này, cô ấy buồn đến cả ngày không ăn cơm."
      }
    ],
    "hanzi": [
      {
        "c": "受",
        "p": "shòu",
        "type": "上下结构 · Trên-dưới",
        "st": 8,
        "ord": "爫 → 冖 → 又",
        "rad": "又 (hựu)",
        "mean": "chịu, nhận",
        "tip": "Tay trên 爫 đưa, tay dưới 又 NHẬN → CHỊU, NHẬN. 难受 = khó chịu; 受到 (Bài 8); 接受 (Bài 6).",
        "cf": "爱 (ài – yêu)",
        "w": "难受 / 受到 / 接受 / 受欢迎"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Ừ, ngồi lâu quả thật hơi khó chịu, chúng ta xuống đi bộ một lát đi.",
        "answer": "好，坐久了确实有些难受，咱们就下去走走吧。",
        "answerPy": "Hǎo, zuò jiǔ le quèshí yǒuxiē nánshòu, zánmen jiù xiàqu zǒuzou ba.",
        "note": "确实 là từ bài 10; 难受 thiên về thân thể, 难过 thiên tâm trạng.",
        "pair": "……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "心里难受",
        "py": "xīn li nánshòu",
        "vn": "trong lòng khó chịu"
      },
      {
        "zh": "有些难受",
        "py": "yǒuxiē nánshòu",
        "vn": "hơi khó chịu"
      },
      {
        "zh": "难受得吃不下饭",
        "py": "nánshòu de chī bú xià fàn",
        "vn": "khó chịu đến không ăn nổi"
      },
      {
        "zh": "很难受",
        "py": "hěn nánshòu",
        "vn": "rất khó chịu"
      },
      {
        "zh": "坐久了难受",
        "py": "zuò jiǔ le nánshòu",
        "vn": "ngồi lâu thấy mỏi"
      }
    ],
    "patterns": [
      {
        "s": "难受 + 得 + kết quả",
        "m": "Khó chịu đến mức nào"
      },
      {
        "s": "难受 ≠ 难过",
        "m": "难受 thiên về thân thể; 难过 thiên về tâm trạng"
      }
    ]
  },
  {
    "n": 12,
    "zh": "趟",
    "py": "tàng",
    "pos": "Lượng từ",
    "vn": "lần, chuyến (số lần đi lại)",
    "hv": "thảng",
    "em": "🚶",
    "lesson": 3,
    "explain": [
      "Lượng từ động lượng cho hành động đi–về: 去一趟, 回一趟家, 出趟差. Cũng dùng cho chuyến xe/tàu (好几趟公共汽车). Ngữ pháp trọng tâm: 趟 vs 次."
    ],
    "usage": "去了趟……, 回一趟家, 出趟差.",
    "collo": [
      "去了趟北京动物园",
      "回一趟家",
      "出趟差"
    ],
    "ex_zh": "上个月我去了趟北京动物园，那里约有500种动物。",
    "ex_py": "Shàng ge yuè wǒ qùle tàng Běijīng Dòngwùyuán, nàli yuē yǒu wǔbǎi zhǒng dòngwù.",
    "ex_vn": "Tháng trước tôi đi một chuyến sở thú Bắc Kinh, ở đó có khoảng 500 loài động vật.",
    "exList": [
      {
        "zh": "上个月我去了趟北京动物园，那里约有500种动物，听导游说北京动物园是亚洲最大的动物园之一。",
        "py": "Shàng ge yuè wǒ qùle tàng Běijīng Dòngwùyuán, nàli yuē yǒu wǔbǎi zhǒng dòngwù, tīng dǎoyóu shuō Běijīng Dòngwùyuán shì Yàzhōu zuì dà de dòngwùyuán zhī yī.",
        "vn": "Tháng trước tôi đi một chuyến sở thú Bắc Kinh, ở đó có khoảng 500 loài, nghe hướng dẫn viên nói đây là một trong những sở thú lớn nhất châu Á."
      },
      {
        "zh": "我要出趟差，你能帮我照顾一下我的小狗吗？",
        "py": "Wǒ yào chū tàng chāi, nǐ néng bāng wǒ zhàogù yíxià wǒ de xiǎo gǒu ma?",
        "vn": "Tôi phải đi công tác một chuyến, bạn giúp tôi chăm con chó nhỏ được không?"
      },
      {
        "zh": "A：马上就要放暑假了，你有什么安排吗？B：我打算先回一趟家，看看我奶奶，然后回学校准备研究生考试。",
        "py": "A: Mǎshàng jiù yào fàng shǔjià le, nǐ yǒu shénme ānpái ma? B: Wǒ dǎsuàn xiān huí yí tàng jiā, kànkan wǒ nǎinai, ránhòu huí xuéxiào zhǔnbèi yánjiūshēng kǎoshì.",
        "vn": "A: Sắp nghỉ hè rồi, bạn có sắp xếp gì không? B: Tôi định về nhà một chuyến thăm bà, rồi về trường ôn thi cao học."
      }
    ],
    "hanzi": [
      {
        "c": "趟",
        "p": "tàng",
        "type": "半包围结构 · Nửa bao quanh",
        "st": 15,
        "ord": "走 bao → 尚 trong",
        "rad": "走 (tẩu)",
        "mean": "chuyến",
        "tip": "Bộ chạy 走 + 尚 → CHUYẾN đi. Lượng từ cho hành động đi-về (去/来/回 + 一趟).",
        "cf": "尚 (shàng – còn)",
        "w": "一趟 / 去一趟 / 回一趟家"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Vì tôi phải đi công tác một chuyến, nên nhờ bạn trông giúp con chó nhỏ được không?",
        "answer": "因为我要出趟差，所以你能帮我照顾一下我的小狗吗？",
        "answerPy": "Yīnwèi wǒ yào chū tàng chāi, suǒyǐ nǐ néng bāng wǒ zhàogù yíxià wǒ de xiǎo gǒu ma?",
        "note": "出差 là từ bài 14 — 出趟差 là dạng chèn lượng từ vào từ ly hợp.",
        "pair": "因为……所以……"
      },
      {
        "promptLang": "vi",
        "prompt": "Tôi định về nhà một chuyến thăm bà, rồi về trường ôn thi cao học.",
        "answer": "我打算先回一趟家，看看我奶奶，然后回学校准备研究生考试。",
        "answerPy": "Wǒ dǎsuàn xiān huí yí tàng jiā, kànkan wǒ nǎinai, ránhòu huí xuéxiào zhǔnbèi yánjiūshēng kǎoshì.",
        "note": "先……然后 (Bài 3), 研究生 (Bài 9).",
        "pair": "先……然后……"
      }
    ],
    "colloFull": [
      {
        "zh": "去一趟",
        "py": "qù yí tàng",
        "vn": "đi một chuyến"
      },
      {
        "zh": "回一趟家",
        "py": "huí yí tàng jiā",
        "vn": "về nhà một chuyến"
      },
      {
        "zh": "出趟差",
        "py": "chū tàng chà",
        "vn": "đi công tác một chuyến"
      },
      {
        "zh": "去了趟北京",
        "py": "qù le tàng Běijīng",
        "vn": "đi Bắc Kinh một chuyến"
      },
      {
        "zh": "跑了三趟",
        "py": "pǎo le sān tàng",
        "vn": "chạy ba chuyến"
      }
    ],
    "patterns": [
      {
        "s": "V + 一趟 + nơi chốn",
        "m": "Đi đâu một chuyến"
      },
      {
        "s": "趟 ≠ 次",
        "m": "趟 dùng cho việc ĐI LẠI; 次 đếm mọi hành động"
      }
    ]
  },
  {
    "n": 13,
    "zh": "放暑假",
    "py": "fàng shǔjià",
    "pos": "Cụm động từ",
    "vn": "nghỉ hè",
    "hv": "phóng thử giá",
    "em": "🏖️",
    "lesson": 3,
    "explain": [
      "Được nghỉ hè. 暑假 = kỳ nghỉ hè (Bài 1); 放寒假 (Bài 15) = nghỉ đông."
    ],
    "usage": "放暑假的时候, 马上就要放暑假了, 放暑假了.",
    "collo": [
      "去年放暑假的时候",
      "马上就要放暑假了",
      "放暑假回家"
    ],
    "ex_zh": "去年放暑假的时候，我也去过一次，我在那儿看了马、熊猫、老虎等动物。",
    "ex_py": "Qùnián fàng shǔjià de shíhou, wǒ yě qùguo yí cì, wǒ zài nàr kànle mǎ, xióngmāo, lǎohǔ děng dòngwù.",
    "ex_vn": "Nghỉ hè năm ngoái tôi cũng đi một lần, ở đó tôi xem ngựa, gấu trúc, hổ và các động vật khác.",
    "exList": [
      {
        "zh": "去年放暑假的时候，我也去过一次，我在那儿看了马、熊猫、老虎等动物。",
        "py": "Qùnián fàng shǔjià de shíhou, wǒ yě qùguo yí cì, wǒ zài nàr kànle mǎ, xióngmāo, lǎohǔ děng dòngwù.",
        "vn": "Nghỉ hè năm ngoái tôi cũng đi một lần, ở đó tôi xem ngựa, gấu trúc, hổ và các động vật khác."
      },
      {
        "zh": "马上就要放暑假了，你有什么安排吗？",
        "py": "Mǎshàng jiù yào fàng shǔjià le, nǐ yǒu shénme ānpái ma?",
        "vn": "Sắp nghỉ hè rồi, bạn có sắp xếp gì không?"
      },
      {
        "zh": "去年放暑假的时候我去了一趟云南。现在回忆起来，我仍然觉得那是一次愉快的旅行。",
        "py": "Qùnián fàng shǔjià de shíhou wǒ qùle yí tàng Yúnnán. Xiànzài huíyì qilai, wǒ réngrán juéde nà shì yí cì yúkuài de lǚxíng.",
        "vn": "Nghỉ hè năm ngoái tôi đi Vân Nam một chuyến. Giờ nhớ lại, tôi vẫn thấy đó là chuyến đi vui vẻ."
      }
    ],
    "hanzi": [
      {
        "c": "暑",
        "p": "shǔ",
        "type": "上下结构 · Trên-dưới",
        "st": 12,
        "ord": "日 trên → 者 dưới",
        "rad": "日 (nhật)",
        "mean": "nóng, hè",
        "tip": "Mặt trời 日 + 者 → NÓNG BỨC → mùa hè. 暑假 = nghỉ hè; đối lập 寒假 (Bài 15).",
        "cf": "署 (shǔ – sở, cơ quan)",
        "w": "暑假 / 放暑假 / 暑期"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sắp nghỉ hè rồi, nếu bạn chưa có kế hoạch thì cùng đi du lịch với tôi nhé.",
        "answer": "马上就要放暑假了，要是你还没有安排，就跟我一起去旅行吧。",
        "answerPy": "Mǎshàng jiù yào fàng shǔjià le, yàoshi nǐ hái méiyǒu ānpái, jiù gēn wǒ yìqǐ qù lǚxíng ba.",
        "note": "安排 là từ bài 3; 马上就要……了 — sắp sửa.",
        "pair": "要是……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "放暑假",
        "py": "fàng shǔjià",
        "vn": "nghỉ hè"
      },
      {
        "zh": "去年放暑假的时候",
        "py": "qùnián fàng shǔjià de shíhou",
        "vn": "hồi nghỉ hè năm ngoái"
      },
      {
        "zh": "马上就要放暑假了",
        "py": "mǎshàng jiù yào fàng shǔjià le",
        "vn": "sắp nghỉ hè rồi"
      },
      {
        "zh": "放暑假回家",
        "py": "fàng shǔjià huí jiā",
        "vn": "nghỉ hè về nhà"
      },
      {
        "zh": "暑假作业",
        "py": "shǔjià zuòyè",
        "vn": "bài tập hè"
      }
    ],
    "patterns": [
      {
        "s": "放 + 暑假 / 寒假 (bài 15)",
        "m": "Nghỉ hè / nghỉ đông"
      },
      {
        "s": "马上就要……了",
        "m": "Sắp … rồi — 快要……了 cùng nghĩa"
      }
    ]
  },
  {
    "n": 14,
    "zh": "老虎",
    "py": "lǎohǔ",
    "pos": "Danh từ",
    "vn": "hổ, cọp",
    "hv": "lão hổ",
    "em": "🐯",
    "lesson": 3,
    "explain": [
      "Con hổ. Lượng từ: 只. 马虎 (Bài 16) có chữ 虎."
    ],
    "usage": "一只老虎, 看老虎, 老虎很厉害.",
    "collo": [
      "一只老虎",
      "动物园里的老虎",
      "老虎和熊猫"
    ],
    "ex_zh": "我在那儿看了马、熊猫、老虎等动物。",
    "ex_py": "Wǒ zài nàr kànle mǎ, xióngmāo, lǎohǔ děng dòngwù.",
    "ex_vn": "Ở đó tôi xem ngựa, gấu trúc, hổ và các động vật khác.",
    "exList": [
      {
        "zh": "我在那儿看了马、熊猫、老虎等动物。我特别喜欢熊猫，可惜它们当时大多在睡觉。",
        "py": "Wǒ zài nàr kànle mǎ, xióngmāo, lǎohǔ děng dòngwù. Wǒ tèbié xǐhuan xióngmāo, kěxī tāmen dāngshí dàduō zài shuì jiào.",
        "vn": "Ở đó tôi xem ngựa, gấu trúc, hổ. Tôi đặc biệt thích gấu trúc, tiếc là lúc đó chúng phần lớn đang ngủ."
      },
      {
        "zh": "老虎是森林里最厉害的动物之一。",
        "py": "Lǎohǔ shì sēnlín li zuì lìhai de dòngwù zhī yī.",
        "vn": "Hổ là một trong những động vật lợi hại nhất trong rừng."
      },
      {
        "zh": "孩子第一次看到老虎，害怕得抱住了妈妈。",
        "py": "Háizi dì-yī cì kàndào lǎohǔ, hàipà de bàozhùle māma.",
        "vn": "Đứa bé lần đầu thấy hổ, sợ đến ôm chặt lấy mẹ."
      }
    ],
    "hanzi": [
      {
        "c": "虎",
        "p": "hǔ",
        "type": "半包围结构 · Nửa bao quanh",
        "st": 8,
        "ord": "虍 bao → 几 trong",
        "rad": "虍 (hổ)",
        "mean": "hổ",
        "tip": "Tượng hình con HỔ há miệng. 老虎 (thêm 老 như 老鼠, 老师); 马虎 (Bài 16) = cẩu thả.",
        "cf": "虚 (xū – hư)",
        "w": "老虎 / 马虎"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hổ không những là một trong những loài lợi hại nhất trong rừng, mà còn chạy rất nhanh.",
        "answer": "老虎不但是森林里最厉害的动物之一，而且跑得非常快。",
        "answerPy": "Lǎohǔ búdàn shì sēnlín li zuì lìhai de dòngwù zhī yī, érqiě pǎo de fēicháng kuài.",
        "note": "……之一 — 之 là từ bài 11; 厉害 là từ bài 11.",
        "pair": "不但……而且……"
      }
    ],
    "colloFull": [
      {
        "zh": "一只老虎",
        "py": "yì zhī lǎohǔ",
        "vn": "một con hổ"
      },
      {
        "zh": "老虎和熊猫",
        "py": "lǎohǔ hé xióngmāo",
        "vn": "hổ và gấu trúc"
      },
      {
        "zh": "动物园里的老虎",
        "py": "dòngwù yuán li de lǎohǔ",
        "vn": "hổ trong sở thú"
      },
      {
        "zh": "怕老虎",
        "py": "pà lǎohǔ",
        "vn": "sợ hổ"
      },
      {
        "zh": "老虎很厉害",
        "py": "lǎohǔ hěn lìhai",
        "vn": "hổ rất lợi hại"
      }
    ],
    "patterns": [
      {
        "s": "một + 只 + 老虎",
        "m": "Lượng từ 只 cho con vật"
      },
      {
        "s": "老虎 + 厉害 (bài 11)",
        "m": "Hổ lợi hại"
      }
    ]
  },
  {
    "n": 15,
    "zh": "入口",
    "py": "rùkǒu",
    "pos": "Danh từ",
    "vn": "cổng vào, lối vào",
    "hv": "nhập khẩu",
    "em": "🚪",
    "lesson": 3,
    "explain": [
      "Lối vào. Trái nghĩa: 出口 (lối ra). 入口处 = chỗ cổng vào."
    ],
    "usage": "入口处, 在入口等你, 动物园的入口.",
    "collo": [
      "入口处排队",
      "在入口等",
      "找到入口"
    ],
    "ex_zh": "入口处排队的人很多，动物园里热闹极了。",
    "ex_py": "Rùkǒu chù pái duì de rén hěn duō, dòngwùyuán li rènao jíle.",
    "ex_vn": "Ở cổng vào rất nhiều người xếp hàng, trong sở thú náo nhiệt vô cùng.",
    "exList": [
      {
        "zh": "入口处排队的人很多，动物园里热闹极了。",
        "py": "Rùkǒu chù pái duì de rén hěn duō, dòngwùyuán li rènao jíle.",
        "vn": "Ở cổng vào rất nhiều người xếp hàng, trong sở thú náo nhiệt vô cùng."
      },
      {
        "zh": "我们十点在博物馆的入口见面吧。",
        "py": "Wǒmen shí diǎn zài bówùguǎn de rùkǒu jiànmiàn ba.",
        "vn": "Chúng ta 10 giờ gặp ở cổng vào bảo tàng nhé."
      },
      {
        "zh": "请问，地铁站的入口在哪儿？",
        "py": "Qǐngwèn, dìtiě zhàn de rùkǒu zài nǎr?",
        "vn": "Xin hỏi, lối vào ga tàu điện ngầm ở đâu?"
      }
    ],
    "hanzi": [
      {
        "c": "入",
        "p": "rù",
        "type": "独体字 · Chữ đơn thể",
        "st": 2,
        "ord": "丿 → 乀",
        "rad": "入 (nhập)",
        "mean": "vào",
        "tip": "Hình mũi tên đi VÀO. Phân biệt 入 (nét phải dài hơn) với 人 (nét trái dài). 入口 = cổng vào; 收入 = thu nhập (Bài 10).",
        "cf": "人 (rén – người)",
        "w": "入口 / 收入 / 进入"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chúng ta cứ gặp nhau ở cổng vào bảo tàng lúc 10 giờ, nếu tôi đến muộn thì bạn đợi một chút nhé.",
        "answer": "我们十点在博物馆的入口见面吧，要是我晚到了，你就等一会儿。",
        "answerPy": "Wǒmen shí diǎn zài bówùguǎn de rùkǒu jiànmiàn ba, yàoshi wǒ wǎn dào le, nǐ jiù děng yíhuìr.",
        "note": "入口 ↔ 出口.",
        "pair": "要是……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "在入口等",
        "py": "zài rùkǒu děng",
        "vn": "đợi ở cổng vào"
      },
      {
        "zh": "入口处",
        "py": "rùkǒu chù",
        "vn": "khu vực cổng vào"
      },
      {
        "zh": "找到入口",
        "py": "zhǎo dào rùkǒu",
        "vn": "tìm thấy lối vào"
      },
      {
        "zh": "博物馆的入口",
        "py": "bó wù guǎn de rùkǒu",
        "vn": "cổng vào bảo tàng"
      },
      {
        "zh": "入口排队",
        "py": "rùkǒu pái duì",
        "vn": "xếp hàng ở cổng vào"
      }
    ],
    "patterns": [
      {
        "s": "入口 ↔ 出口",
        "m": "Lối vào ↔ lối ra"
      },
      {
        "s": "在 + 入口 + 见面",
        "m": "Gặp nhau ở cổng vào"
      }
    ]
  },
  {
    "n": 16,
    "zh": "排队",
    "py": "pái duì",
    "pos": "Động từ",
    "vn": "xếp hàng",
    "hv": "bài đội",
    "em": "🧍‍♂️🧍‍♀️",
    "lesson": 3,
    "explain": [
      "Đứng thành hàng chờ. Động từ ly hợp: 排了很长的队, 排队买票."
    ],
    "usage": "排队买票, 排队的人很多, 排了很长时间的队.",
    "collo": [
      "排队的人很多",
      "排队买票",
      "排很长的队"
    ],
    "ex_zh": "入口处排队的人很多。",
    "ex_py": "Rùkǒu chù pái duì de rén hěn duō.",
    "ex_vn": "Ở cổng vào rất nhiều người xếp hàng.",
    "exList": [
      {
        "zh": "我去的那天正赶上六一儿童节，许多父母带着孩子去动物园。入口处排队的人很多，动物园里热闹极了。",
        "py": "Wǒ qù de nà tiān zhèng gǎnshang Liùyī Értóngjié, xǔduō fùmǔ dàizhe háizi qù dòngwùyuán. Rùkǒu chù pái duì de rén hěn duō, dòngwùyuán li rènao jíle.",
        "vn": "Hôm tôi đi đúng vào ngày Quốc tế thiếu nhi, nhiều cha mẹ đưa con đến sở thú. Ở cổng vào rất nhiều người xếp hàng, trong sở thú náo nhiệt vô cùng."
      },
      {
        "zh": "为了买到演出的票，我排了两个小时的队。",
        "py": "Wèile mǎidào yǎnchū de piào, wǒ páile liǎng ge xiǎoshí de duì.",
        "vn": "Để mua được vé buổi biểu diễn, tôi xếp hàng hai tiếng."
      },
      {
        "zh": "请大家排队上车，不要挤。",
        "py": "Qǐng dàjiā pái duì shàng chē, búyào jǐ.",
        "vn": "Mời mọi người xếp hàng lên xe, đừng chen."
      }
    ],
    "hanzi": [
      {
        "c": "排",
        "p": "pái",
        "type": "左右结构 · Trái-phải",
        "st": 11,
        "ord": "扌 trái → 非 phải",
        "rad": "扌 (thủ)",
        "mean": "xếp",
        "tip": "Tay 扌 + 非(hai hàng đối nhau) → XẾP thành hàng. 排队 = xếp hàng; 排列 = sắp xếp; 安排 = sắp đặt (Bài 6).",
        "cf": "非 (fēi – không)",
        "w": "排队 / 排列 / 安排"
      },
      {
        "c": "队",
        "p": "duì",
        "type": "左右结构 · Trái-phải",
        "st": 4,
        "ord": "阝 trái → 人 phải",
        "rad": "阝 (phụ)",
        "mean": "đội, hàng",
        "tip": "Giản thể của 隊 → ĐỘI, HÀNG. 排队, 队员 (thành viên đội), 足球队.",
        "cf": "认 (rèn – nhận)",
        "w": "排队 / 队员 / 球队"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Để mua được vé buổi biểu diễn, tôi xếp hàng hai tiếng.",
        "answer": "为了买到演出的票，我排了两个小时的队。",
        "answerPy": "Wèile mǎidào yǎnchū de piào, wǒ páile liǎng ge xiǎoshí de duì.",
        "note": "为了 (Bài 4), 演出 (Bài 13), ly hợp 排……队.",
        "pair": "为了……"
      }
    ],
    "colloFull": [
      {
        "zh": "排队买票",
        "py": "pái duì mǎi piào",
        "vn": "xếp hàng mua vé"
      },
      {
        "zh": "排队的人很多",
        "py": "pái duì de rén hěn duō",
        "vn": "nhiều người xếp hàng"
      },
      {
        "zh": "排很长的队",
        "py": "pái hěn zhǎng de duì",
        "vn": "xếp hàng rất dài"
      },
      {
        "zh": "排了半小时队",
        "py": "pái le bàn xiǎoshí duì",
        "vn": "xếp hàng nửa tiếng"
      },
      {
        "zh": "不用排队",
        "py": "bú yòng pái duì",
        "vn": "không phải xếp hàng"
      }
    ],
    "patterns": [
      {
        "s": "排 + 了 + thời lượng + 队",
        "m": "排队 là từ ly hợp: 排了半小时队 ✓"
      },
      {
        "s": "排队 + V",
        "m": "Xếp hàng để làm gì"
      }
    ]
  },
  {
    "n": 17,
    "zh": "活泼",
    "py": "huópō",
    "pos": "Tính từ",
    "vn": "hoạt bát, nhanh nhẹn",
    "hv": "hoạt bát",
    "em": "🐼",
    "lesson": 3,
    "explain": [
      "Nhanh nhẹn, sinh động (người, động vật, không khí). 活泼可爱, 性格活泼."
    ],
    "usage": "性格活泼, 活泼可爱, 变得活泼.",
    "collo": [
      "变得特别活泼",
      "活泼可爱的女孩子",
      "性格活泼"
    ],
    "ex_zh": "熊猫们也变得特别活泼，我还给它们照了不少照片呢。",
    "ex_py": "Xióngmāomen yě biànde tèbié huópō, wǒ hái gěi tāmen zhàole bù shǎo zhàopiàn ne.",
    "ex_vn": "Gấu trúc cũng trở nên rất hoạt bát, tôi còn chụp cho chúng khá nhiều ảnh.",
    "exList": [
      {
        "zh": "熊猫们也变得特别活泼，我还给它们照了不少照片呢。",
        "py": "Xióngmāomen yě biànde tèbié huópō, wǒ hái gěi tāmen zhàole bù shǎo zhàopiàn ne.",
        "vn": "Gấu trúc cũng trở nên rất hoạt bát, tôi còn chụp cho chúng khá nhiều ảnh."
      },
      {
        "zh": "A：小李，我给你介绍个女朋友吧，说说你有什么条件。B：我，我喜欢活泼可爱的女孩子。",
        "py": "A: Xiǎo Lǐ, wǒ gěi nǐ jièshào ge nǚ péngyou ba, shuōshuo nǐ yǒu shénme tiáojiàn. B: Wǒ, wǒ xǐhuan huópō kě'ài de nǚ háizi.",
        "vn": "A: Tiểu Lý, tôi giới thiệu bạn gái cho cậu nhé, nói xem cậu có điều kiện gì. B: Tôi, tôi thích cô gái hoạt bát đáng yêu."
      },
      {
        "zh": "七岁左右的儿童普遍活泼好动，坐不住。",
        "py": "Qī suì zuǒyòu de értóng pǔbiàn huópō hào dòng, zuòbuzhù.",
        "vn": "Trẻ khoảng bảy tuổi thường hoạt bát hiếu động, không ngồi yên."
      }
    ],
    "hanzi": [
      {
        "c": "泼",
        "p": "pō",
        "type": "左右结构 · Trái-phải",
        "st": 8,
        "ord": "氵 trái → 发 phải",
        "rad": "氵 (thủy)",
        "mean": "hắt nước",
        "tip": "Nước 氵 + 发 → HẮT nước tung tóe → sống động. 活泼 = hoạt bát; 泼水节 = Tết té nước.",
        "cf": "发 (fā – phát)",
        "w": "活泼 / 泼水"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Tôi thích cô gái hoạt bát đáng yêu, chứ không phải người quá rụt rè.",
        "answer": "我喜欢活泼可爱的女孩子，而不是太害羞的人。",
        "answerPy": "Wǒ xǐhuan huópō kě'ài de nǚháizi, ér bú shì tài hàixiū de rén.",
        "note": "害羞 là từ bài 15 — 活泼 ↔ 害羞.",
        "pair": "不是……而是……"
      }
    ],
    "colloFull": [
      {
        "zh": "性格活泼",
        "py": "xìnggé huópō",
        "vn": "tính cách hoạt bát"
      },
      {
        "zh": "活泼可爱",
        "py": "huópō kě'ài",
        "vn": "hoạt bát đáng yêu"
      },
      {
        "zh": "变得特别活泼",
        "py": "biàn de tèbié huópō",
        "vn": "trở nên rất lanh lợi"
      },
      {
        "zh": "活泼的孩子",
        "py": "huópō de háizi",
        "vn": "đứa trẻ hiếu động"
      },
      {
        "zh": "不太活泼",
        "py": "bú tài huópō",
        "vn": "không lanh lợi lắm"
      }
    ],
    "patterns": [
      {
        "s": "性格 + 活泼",
        "m": "Tính cách hoạt bát — 性格 là từ bài 1"
      },
      {
        "s": "活泼 ↔ 害羞 (bài 15)",
        "m": "Hoạt bát ↔ rụt rè"
      }
    ]
  },
  {
    "n": 18,
    "zh": "社会",
    "py": "shèhuì",
    "pos": "Danh từ",
    "vn": "xã hội",
    "hv": "xã hội",
    "em": "🏙️",
    "lesson": 4,
    "explain": [
      "Cộng đồng người. 社会上, 社会的发展, 进入社会."
    ],
    "usage": "社会上的人, 随着社会的发展, 社会问题.",
    "collo": [
      "社会上的人与人之间",
      "社会的发展",
      "进入社会"
    ],
    "ex_zh": "不仅社会上的人与人之间有竞争，森林里的各种植物之间也有竞争，这一点儿也不奇怪。",
    "ex_py": "Bùjǐn shèhuì shang de rén yǔ rén zhījiān yǒu jìngzhēng, sēnlín li de gè zhǒng zhíwù zhījiān yě yǒu jìngzhēng, zhè yìdiǎnr yě bù qíguài.",
    "ex_vn": "Không chỉ giữa người với người trong xã hội có cạnh tranh, giữa các loài cây trong rừng cũng có cạnh tranh, điều này chẳng có gì lạ.",
    "exList": [
      {
        "zh": "不仅社会上的人与人之间有竞争，森林里的各种植物之间也有竞争，这一点儿也不奇怪。",
        "py": "Bùjǐn shèhuì shang de rén yǔ rén zhījiān yǒu jìngzhēng, sēnlín li de gè zhǒng zhíwù zhījiān yě yǒu jìngzhēng, zhè yìdiǎnr yě bù qíguài.",
        "vn": "Không chỉ giữa người với người trong xã hội có cạnh tranh, giữa các loài cây trong rừng cũng có cạnh tranh, điều này chẳng có gì lạ."
      },
      {
        "zh": "随着社会的发展，京剧也在改变。",
        "py": "Suízhe shèhuì de fāzhǎn, jīngjù yě zài gǎibiàn.",
        "vn": "Cùng với sự phát triển của xã hội, Kinh kịch cũng đang thay đổi."
      },
      {
        "zh": "大学毕业后进入社会，才发现要学的东西还很多。",
        "py": "Dàxué bì yè hòu jìnrù shèhuì, cái fāxiàn yào xué de dōngxi hái hěn duō.",
        "vn": "Sau khi tốt nghiệp bước vào xã hội, mới phát hiện còn nhiều điều phải học."
      }
    ],
    "hanzi": [
      {
        "c": "社",
        "p": "shè",
        "type": "左右结构 · Trái-phải",
        "st": 7,
        "ord": "礻 trái → 土 phải",
        "rad": "礻 (thị)",
        "mean": "xã",
        "tip": "礻(thần) + 土(đất) → thần đất, nơi dân làng tụ họp → XÃ. 社会 = xã hội; 报社 = tòa soạn.",
        "cf": "土 (tǔ – đất)",
        "w": "社会 / 报社 / 社区"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Sau khi tốt nghiệp bước vào xã hội, mới phát hiện còn nhiều điều phải học.",
        "answer": "大学毕业后进入社会，才发现要学的东西还很多。",
        "answerPy": "Dàxué bì yè hòu jìnrù shèhuì, cái fāxiàn yào xué de dōngxi hái hěn duō.",
        "note": "毕业 (Bài 9), 才 (Bài 3).",
        "pair": "……，才……"
      }
    ],
    "colloFull": [
      {
        "zh": "社会的发展",
        "py": "shèhuì de fāzhǎn",
        "vn": "sự phát triển xã hội"
      },
      {
        "zh": "进入社会",
        "py": "jìn rù shèhuì",
        "vn": "bước vào xã hội"
      },
      {
        "zh": "社会上的人",
        "py": "shèhuì shàng de rén",
        "vn": "người trong xã hội"
      },
      {
        "zh": "社会问题",
        "py": "shèhuì wèntí",
        "vn": "vấn đề xã hội"
      },
      {
        "zh": "适应社会",
        "py": "shìyìng shèhuì",
        "vn": "thích nghi với xã hội"
      }
    ],
    "patterns": [
      {
        "s": "随着 + 社会 + 的发展",
        "m": "Cùng với sự phát triển xã hội — 随着 là từ bài 13"
      },
      {
        "s": "进入 + 社会",
        "m": "Bước vào đời"
      }
    ]
  },
  {
    "n": 19,
    "zh": "竞争",
    "py": "jìngzhēng",
    "pos": "Động từ",
    "vn": "cạnh tranh",
    "hv": "cạnh tranh",
    "em": "🏁",
    "lesson": 4,
    "explain": [
      "Ganh đua để giành phần hơn. Cũng làm danh từ: 有竞争, 竞争很激烈."
    ],
    "usage": "为了……而竞争, 有竞争, 竞争激烈.",
    "collo": [
      "为了阳光、空气和水而竞争",
      "人与人之间有竞争",
      "竞争很激烈"
    ],
    "ex_zh": "植物会为了阳光、空气和水而竞争。",
    "ex_py": "Zhíwù huì wèile yángguāng, kōngqì hé shuǐ ér jìngzhēng.",
    "ex_vn": "Cây cối sẽ cạnh tranh vì ánh nắng, không khí và nước.",
    "exList": [
      {
        "zh": "植物会为了阳光、空气和水而竞争。一些高大的植物往往能获得更多的阳光、空气和水。",
        "py": "Zhíwù huì wèile yángguāng, kōngqì hé shuǐ ér jìngzhēng. Yìxiē gāodà de zhíwù wǎngwǎng néng huòdé gèng duō de yángguāng, kōngqì hé shuǐ.",
        "vn": "Cây cối cạnh tranh vì ánh nắng, không khí và nước. Những cây cao lớn thường giành được nhiều nắng, không khí và nước hơn."
      },
      {
        "zh": "现在找工作的竞争越来越激烈，你一定要重视平时的积累。",
        "py": "Xiànzài zhǎo gōngzuò de jìngzhēng yuè lái yuè jīliè, nǐ yídìng yào zhòngshì píngshí de jīlěi.",
        "vn": "Bây giờ cạnh tranh tìm việc ngày càng gay gắt, bạn nhất định phải chú trọng tích lũy thường ngày."
      },
      {
        "zh": "有竞争才有进步，没有人会永远赢。",
        "py": "Yǒu jìngzhēng cái yǒu jìnbù, méiyǒu rén huì yǒngyuǎn yíng.",
        "vn": "Có cạnh tranh mới có tiến bộ, không ai thắng mãi."
      }
    ],
    "hanzi": [
      {
        "c": "竞",
        "p": "jìng",
        "type": "上下结构 · Trên-dưới",
        "st": 10,
        "ord": "立 trên → 兄 dưới",
        "rad": "立 (lập)",
        "mean": "thi đua",
        "tip": "Hai người đứng 立 cạnh nhau ganh đua → CẠNH (thi đua). 竞争 = cạnh tranh; 竞赛 = thi đấu.",
        "cf": "竟 (jìng – rốt cuộc, 竟然 Bài 6)",
        "w": "竞争 / 竞赛"
      },
      {
        "c": "争",
        "p": "zhēng",
        "type": "上下结构 · Trên-dưới",
        "st": 6,
        "ord": "⺈ trên → 尹 dưới",
        "rad": "刀 (đao)",
        "mean": "tranh giành",
        "tip": "Hai bàn tay giằng co một vật → TRANH. 竞争, 争取, 争论.",
        "cf": "净 (jìng – sạch)",
        "w": "竞争 / 争取 / 争论"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Bây giờ cạnh tranh tìm việc ngày càng gay gắt, bạn nhất định phải chú trọng tích lũy thường ngày.",
        "answer": "现在找工作的竞争越来越激烈，你一定要重视平时的积累。",
        "answerPy": "Xiànzài zhǎo gōngzuò de jìngzhēng yuè lái yuè jīliè, nǐ yídìng yào zhòngshì píngshí de jīlěi.",
        "note": "重视/积累 (Bài 16), 越来越 (Bài 1).",
        "pair": "越……越……"
      }
    ],
    "colloFull": [
      {
        "zh": "竞争很激烈",
        "py": "jìngzhēng hěn jīliè",
        "vn": "cạnh tranh gay gắt"
      },
      {
        "zh": "人与人之间有竞争",
        "py": "rén yǔ rén zhī jiān yǒu jìngzhēng",
        "vn": "người với người có cạnh tranh"
      },
      {
        "zh": "为……而竞争",
        "py": "wèi ér jìngzhēng",
        "vn": "cạnh tranh vì cái gì"
      },
      {
        "zh": "市场竞争",
        "py": "shì chǎng jìngzhēng",
        "vn": "cạnh tranh thị trường"
      },
      {
        "zh": "参加竞争",
        "py": "cānjiā jìngzhēng",
        "vn": "tham gia cạnh tranh"
      }
    ],
    "patterns": [
      {
        "s": "为了 + N + 而 + 竞争",
        "m": "Cạnh tranh vì cái gì"
      },
      {
        "s": "A 与 B 之间的竞争",
        "m": "Sự cạnh tranh giữa A và B — 之 là từ bài 11"
      }
    ]
  },
  {
    "n": 20,
    "zh": "森林",
    "py": "sēnlín",
    "pos": "Danh từ",
    "vn": "rừng rậm",
    "hv": "sâm lâm",
    "em": "🌲",
    "lesson": 4,
    "explain": [
      "Rừng lớn nhiều cây. 森林里的植物, 保护森林."
    ],
    "usage": "森林里, 保护森林, 一片森林.",
    "collo": [
      "森林里的各种植物",
      "保护森林",
      "如果没有森林"
    ],
    "ex_zh": "森林里的各种植物之间也有竞争。",
    "ex_py": "Sēnlín li de gè zhǒng zhíwù zhījiān yě yǒu jìngzhēng.",
    "ex_vn": "Giữa các loài cây trong rừng cũng có cạnh tranh.",
    "exList": [
      {
        "zh": "森林里的各种植物之间也有竞争，这一点儿也不奇怪。",
        "py": "Sēnlín li de gè zhǒng zhíwù zhījiān yě yǒu jìngzhēng, zhè yìdiǎnr yě bù qíguài.",
        "vn": "Giữa các loài cây trong rừng cũng có cạnh tranh, điều này chẳng có gì lạ."
      },
      {
        "zh": "如果没有森林，世界会变成什么样子？",
        "py": "Rúguǒ méiyǒu sēnlín, shìjiè huì biànchéng shénme yàngzi?",
        "vn": "Nếu không có rừng, thế giới sẽ thành ra thế nào?"
      },
      {
        "zh": "森林是地球的\"肺\"，我们每个人都有责任保护它。",
        "py": "Sēnlín shì dìqiú de \"fèi\", wǒmen měi ge rén dōu yǒu zérèn bǎohù tā.",
        "vn": "Rừng là \"lá phổi\" của Trái đất, mỗi người đều có trách nhiệm bảo vệ nó."
      }
    ],
    "hanzi": [
      {
        "c": "森",
        "p": "sēn",
        "type": "品字结构 · Ba chữ chồng",
        "st": 12,
        "ord": "木 trên → 木木 dưới",
        "rad": "木 (mộc)",
        "mean": "rừng rậm",
        "tip": "Ba cây 木 → RỪNG RẬM (nhiều hơn 林 = hai cây). 森林 = rừng rậm.",
        "cf": "林 (lín – rừng)",
        "w": "森林 / 森林公园"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Rừng là \"lá phổi\" của Trái đất, cho nên mỗi người đều có trách nhiệm bảo vệ nó.",
        "answer": "因为森林是地球的\"肺\"，所以我们每个人都有责任保护它。",
        "answerPy": "Yīnwèi sēnlín shì dìqiú de \"fèi\", suǒyǐ wǒmen měi ge rén dōu yǒu zérèn bǎohù tā.",
        "note": "地球 là từ bài 14, 责任 là từ bài 4.",
        "pair": "因为……所以……"
      }
    ],
    "colloFull": [
      {
        "zh": "保护森林",
        "py": "bǎohù sēnlín",
        "vn": "bảo vệ rừng"
      },
      {
        "zh": "森林里的植物",
        "py": "sēnlín li de zhíwù",
        "vn": "cây cối trong rừng"
      },
      {
        "zh": "一片森林",
        "py": "yí piàn sēnlín",
        "vn": "một khu rừng"
      },
      {
        "zh": "在森林里迷路",
        "py": "zài sēnlín li mí lù",
        "vn": "lạc trong rừng"
      },
      {
        "zh": "没有森林",
        "py": "méiyǒu sēnlín",
        "vn": "không có rừng"
      }
    ],
    "patterns": [
      {
        "s": "一 + 片 + 森林",
        "m": "Lượng từ 片 cho vùng rộng"
      },
      {
        "s": "保护 + 森林",
        "m": "Bảo vệ rừng — 保护 là từ bài 12"
      }
    ]
  },
  {
    "n": 21,
    "zh": "剩",
    "py": "shèng",
    "pos": "Động từ",
    "vn": "còn lại, thừa",
    "hv": "thặng",
    "em": "🍚",
    "lesson": 4,
    "explain": [
      "Còn dư lại sau khi dùng. 剩下, 剩下的, 还剩……"
    ],
    "usage": "剩下的植物, 还剩十几页, 剩了很多菜.",
    "collo": [
      "剩下的一些植物",
      "就剩十几页了",
      "剩了很多"
    ],
    "ex_zh": "而剩下的一些比较低矮的植物就只能长在这些高大植物的下面。",
    "ex_py": "Ér shèngxià de yìxiē bǐjiào dī'ǎi de zhíwù jiù zhǐ néng zhǎng zài zhèxiē gāodà zhíwù de xiàmiàn.",
    "ex_vn": "Còn những cây thấp bé còn lại chỉ có thể mọc dưới những cây cao lớn này.",
    "exList": [
      {
        "zh": "而剩下的一些比较低矮的植物就只能长在这些高大植物的下面。",
        "py": "Ér shèngxià de yìxiē bǐjiào dī'ǎi de zhíwù jiù zhǐ néng zhǎng zài zhèxiē gāodà zhíwù de xiàmiàn.",
        "vn": "Còn những cây thấp bé còn lại chỉ có thể mọc dưới những cây cao lớn này."
      },
      {
        "zh": "这本小说就剩十几页了，我想看看最后到底怎么样了。",
        "py": "Zhè běn xiǎoshuō jiù shèng shí jǐ yè le, wǒ xiǎng kànkan zuìhòu dàodǐ zěnmeyàng le.",
        "vn": "Cuốn tiểu thuyết này chỉ còn hơn chục trang, tôi muốn xem rốt cuộc kết thúc thế nào."
      },
      {
        "zh": "昨天的菜剩了不少，今天中午热一热再吃吧。",
        "py": "Zuótiān de cài shèngle bù shǎo, jīntiān zhōngwǔ rè yi rè zài chī ba.",
        "vn": "Đồ ăn hôm qua còn thừa nhiều, trưa nay hâm lại ăn nhé."
      }
    ],
    "hanzi": [
      {
        "c": "剩",
        "p": "shèng",
        "type": "左右结构 · Trái-phải",
        "st": 12,
        "ord": "乘 trái → 刂 phải",
        "rad": "刂 (đao)",
        "mean": "thừa",
        "tip": "乘 + 刂(dao) → cắt đi phần dùng, phần THỪA còn lại. 剩下 = còn lại.",
        "cf": "乘 (chéng – đi xe, Bài 14)",
        "w": "剩 / 剩下 / 剩菜"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Cuốn tiểu thuyết này chỉ còn hơn chục trang, tôi muốn xem rốt cuộc kết cục thế nào.",
        "answer": "这本小说就剩十几页了，我想看看到底最后怎么样。",
        "answerPy": "Zhè běn xiǎoshuō jiù shèng shí jǐ yè le, wǒ xiǎng kànkan dàodǐ zuìhòu zěnmeyàng.",
        "note": "小说 là từ bài 6, 页 là từ bài 11, 到底 là từ bài 16.",
        "pair": "到底……"
      }
    ],
    "colloFull": [
      {
        "zh": "剩下的",
        "py": "shèng xià de",
        "vn": "phần còn lại"
      },
      {
        "zh": "就剩十几页了",
        "py": "jiù shèng shí jǐ yè le",
        "vn": "chỉ còn hơn chục trang"
      },
      {
        "zh": "剩了很多",
        "py": "shèng le hěn duō",
        "vn": "thừa rất nhiều"
      },
      {
        "zh": "没剩多少",
        "py": "méi shèng duōshao",
        "vn": "chẳng còn bao nhiêu"
      },
      {
        "zh": "把剩的菜带走",
        "py": "bǎ shèng de cài dài zǒu",
        "vn": "mang đồ ăn thừa về"
      }
    ],
    "patterns": [
      {
        "s": "就 + 剩 + số lượng + 了",
        "m": "Chỉ còn lại bấy nhiêu"
      },
      {
        "s": "剩 + 下",
        "m": "Còn lại — 下 là bổ ngữ xu hướng"
      }
    ]
  },
  {
    "n": 22,
    "zh": "暖和",
    "py": "nuǎnhuo",
    "pos": "Tính từ",
    "vn": "ấm áp",
    "hv": "noãn hòa",
    "em": "🌤️",
    "lesson": 4,
    "explain": [
      "Ấm (thời tiết, nơi chốn, quần áo). 暖 (Bài 14) + 和. 天气暖和, 屋里很暖和."
    ],
    "usage": "天气暖和, 暖和的地方, 越来越暖和.",
    "collo": [
      "在暖和、水分比较多的地方",
      "那儿非常暖和",
      "越来越暖和"
    ],
    "ex_zh": "在暖和、水分比较多的地方，叶子往往长得又大又厚。",
    "ex_py": "Zài nuǎnhuo, shuǐfèn bǐjiào duō de dìfang, yèzi wǎngwǎng zhǎng de yòu dà yòu hòu.",
    "ex_vn": "Ở nơi ấm áp, nhiều nước, lá thường mọc vừa to vừa dày.",
    "exList": [
      {
        "zh": "在暖和、水分比较多的地方，叶子往往长得又大又厚；在阳光特别厉害、水分少的地方，叶子就会长得又细又长。",
        "py": "Zài nuǎnhuo, shuǐfèn bǐjiào duō de dìfang, yèzi wǎngwǎng zhǎng de yòu dà yòu hòu; zài yángguāng tèbié lìhai, shuǐfèn shǎo de dìfang, yèzi jiù huì zhǎng de yòu xì yòu cháng.",
        "vn": "Ở nơi ấm áp, nhiều nước, lá thường vừa to vừa dày; ở nơi nắng gắt, ít nước, lá sẽ vừa mảnh vừa dài."
      },
      {
        "zh": "今年寒假我去了一趟广东，那里的气候和北方不同，尽管现在是冬天，但那儿非常暖和。",
        "py": "Jīnnián hánjià wǒ qùle yí tàng Guǎngdōng, nàli de qìhòu hé běifāng bù tóng, jǐnguǎn xiànzài shì dōngtiān, dàn nàr fēicháng nuǎnhuo.",
        "vn": "Nghỉ đông năm nay tôi đi Quảng Đông một chuyến, khí hậu ở đó khác miền Bắc, dù đang mùa đông nhưng rất ấm."
      },
      {
        "zh": "A：今天很暖和，外面一点儿也不冷，你不用穿这么多衣服。B：好的，那我脱掉一件。",
        "py": "A: Jīntiān hěn nuǎnhuo, wàimiàn yìdiǎnr yě bù lěng, nǐ búyòng chuān zhème duō yīfu. B: Hǎo de, nà wǒ tuōdiào yí jiàn.",
        "vn": "A: Hôm nay rất ấm, ngoài trời không lạnh chút nào, bạn không cần mặc nhiều thế. B: Được, vậy tôi cởi bớt một cái."
      }
    ],
    "hanzi": [
      {
        "c": "暖",
        "p": "nuǎn",
        "type": "左右结构 · Trái-phải",
        "st": 13,
        "ord": "日 trái → 爰 phải",
        "rad": "日 (nhật)",
        "mean": "ấm",
        "tip": "Mặt trời 日 + 爰 → có nắng → ẤM (Bài 14). 暖和 = ấm áp; 温暖 = ấm áp (tình cảm).",
        "cf": "缓 (huǎn – chậm)",
        "w": "暖和 / 暖 / 温暖"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hôm nay rất ấm, ngoài trời không lạnh chút nào, bạn không cần mặc nhiều thế.",
        "answer": "今天很暖和，外面一点儿也不冷，你不用穿这么多衣服。",
        "answerPy": "Jīntiān hěn nuǎnhuo, wàimiàn yìdiǎnr yě bù lěng, nǐ búyòng chuān zhème duō yīfu.",
        "note": "一点儿也不 (Bài 6), 不用.",
        "pair": "一……也……"
      }
    ],
    "colloFull": [
      {
        "zh": "非常暖和",
        "py": "fēicháng nuǎnhuo",
        "vn": "rất ấm áp"
      },
      {
        "zh": "越来越暖和",
        "py": "yuè lái yuè nuǎnhuo",
        "vn": "ngày càng ấm"
      },
      {
        "zh": "暖和的地方",
        "py": "nuǎnhuo de dìfang",
        "vn": "nơi ấm áp"
      },
      {
        "zh": "天气暖和了",
        "py": "tiānqì nuǎnhuo le",
        "vn": "trời ấm lên rồi"
      },
      {
        "zh": "屋里很暖和",
        "py": "wū li hěn nuǎnhuo",
        "vn": "trong nhà rất ấm"
      }
    ],
    "patterns": [
      {
        "s": "暖和 ↔ 凉快 / 冷",
        "m": "Ấm áp ↔ mát mẻ, lạnh"
      },
      {
        "s": "暖 (bài 14) là gốc, 暖和 là dạng hai âm tiết hay dùng"
      }
    ]
  },
  {
    "n": 23,
    "zh": "海洋",
    "py": "hǎiyáng",
    "pos": "Danh từ",
    "vn": "biển, đại dương",
    "hv": "hải dương",
    "em": "🌊",
    "lesson": 5,
    "explain": [
      "Biển lớn, đại dương. 海洋底部, 蓝色的海洋, 海洋动物."
    ],
    "usage": "蓝色的海洋, 海洋底部, 保护海洋.",
    "collo": [
      "蓝色的海洋",
      "海洋底部",
      "海洋跟我们的生活"
    ],
    "ex_zh": "地球上大约71%的地方是蓝色的海洋，在美丽的海底世界里，生活着各种各样的植物和动物。",
    "ex_py": "Dìqiú shang dàyuē bǎifēnzhī qīshíyī de dìfang shì lánsè de hǎiyáng, zài měilì de hǎidǐ shìjiè li, shēnghuózhe gè zhǒng gè yàng de zhíwù hé dòngwù.",
    "ex_vn": "Khoảng 71% Trái đất là đại dương xanh, trong thế giới đáy biển xinh đẹp, sinh sống đủ loại thực vật và động vật.",
    "exList": [
      {
        "zh": "地球上大约71%的地方是蓝色的海洋，在美丽的海底世界里，生活着各种各样的植物和动物。",
        "py": "Dìqiú shang dàyuē bǎifēnzhī qīshíyī de dìfang shì lánsè de hǎiyáng, zài měilì de hǎidǐ shìjiè li, shēnghuózhe gè zhǒng gè yàng de zhíwù hé dòngwù.",
        "vn": "Khoảng 71% Trái đất là đại dương xanh, trong thế giới đáy biển xinh đẹp, sinh sống đủ loại thực vật và động vật."
      },
      {
        "zh": "科学研究发现，海洋底部看上去非常安静，然而却不是一点儿声音也没有。",
        "py": "Kēxué yánjiū fāxiàn, hǎiyáng dǐbù kàn shangqu fēicháng ānjìng, rán'ér què bú shì yìdiǎnr shēngyīn yě méiyǒu.",
        "vn": "Nghiên cứu khoa học phát hiện, đáy đại dương trông rất yên tĩnh, nhưng không phải không có chút âm thanh nào."
      },
      {
        "zh": "海洋跟我们的生活有什么关系？",
        "py": "Hǎiyáng gēn wǒmen de shēnghuó yǒu shénme guānxi?",
        "vn": "Đại dương có quan hệ gì với cuộc sống của chúng ta?"
      }
    ],
    "hanzi": [
      {
        "c": "洋",
        "p": "yáng",
        "type": "左右结构 · Trái-phải",
        "st": 9,
        "ord": "氵 trái → 羊 phải",
        "rad": "氵 (thủy)",
        "mean": "đại dương",
        "tip": "Nước 氵 + 羊(biểu âm) → nước mênh mông → DƯƠNG (biển lớn). 海洋, 太平洋, 洋葱.",
        "cf": "样 (yàng – dạng)",
        "w": "海洋 / 太平洋 / 洋葱"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Đáy đại dương trông rất yên tĩnh, nhưng không phải không có chút âm thanh nào.",
        "answer": "海洋底部看上去非常安静，然而却不是一点儿声音也没有。",
        "answerPy": "Hǎiyáng dǐbù kàn shangqu fēicháng ānjìng, rán'ér què bú shì yìdiǎnr shēngyīn yě méiyǒu.",
        "note": "然而 (Bài 11), 却 (Bài 2), 一点儿也没有.",
        "pair": "一……也……"
      }
    ],
    "colloFull": [
      {
        "zh": "蓝色的海洋",
        "py": "lán sè de hǎiyáng",
        "vn": "đại dương xanh"
      },
      {
        "zh": "海洋底部",
        "py": "hǎiyáng dǐ bù",
        "vn": "đáy đại dương"
      },
      {
        "zh": "保护海洋",
        "py": "bǎohù hǎiyáng",
        "vn": "bảo vệ biển"
      },
      {
        "zh": "海洋生物",
        "py": "hǎiyáng shēngwù",
        "vn": "sinh vật biển"
      },
      {
        "zh": "海洋跟生活",
        "py": "hǎiyáng gēn shēnghuó",
        "vn": "biển và cuộc sống"
      }
    ],
    "patterns": [
      {
        "s": "海洋 ≈ 海",
        "m": "海洋 trang trọng, dùng trong văn viết khoa học"
      },
      {
        "s": "海洋 + 底部",
        "m": "Đáy đại dương"
      }
    ]
  },
  {
    "n": 24,
    "zh": "底",
    "py": "dǐ",
    "pos": "Danh từ",
    "vn": "đáy",
    "hv": "để",
    "em": "⬇️",
    "lesson": 5,
    "explain": [
      "Phần thấp nhất. 海底, 底部, 底下; cũng là \"cuối\": 月底 (Bài 11), 年底; 到底 (Bài 16)."
    ],
    "usage": "海底, 底部, 年底.",
    "collo": [
      "海底世界",
      "海洋底部",
      "桌子底下"
    ],
    "ex_zh": "在美丽的海底世界里，生活着各种各样的植物和动物。",
    "ex_py": "Zài měilì de hǎidǐ shìjiè li, shēnghuózhe gè zhǒng gè yàng de zhíwù hé dòngwù.",
    "ex_vn": "Trong thế giới đáy biển xinh đẹp, sinh sống đủ loại thực vật và động vật.",
    "exList": [
      {
        "zh": "我们小时候都听过美人鱼的故事，其实真正的海底世界比故事里写的更美。",
        "py": "Wǒmen xiǎoshíhou dōu tīngguo Měirényú de gùshi, qíshí zhēnzhèng de hǎidǐ shìjiè bǐ gùshi li xiě de gèng měi.",
        "vn": "Hồi nhỏ chúng ta đều nghe chuyện Người cá, thực ra thế giới đáy biển thật còn đẹp hơn trong truyện."
      },
      {
        "zh": "很多自行车后面都有一个灯，每当后面汽车的灯光照到它时，它就会反光。——那个灯装在车的底部。",
        "py": "Hěn duō zìxíngchē hòumiàn dōu yǒu yí ge dēng, měi dāng hòumiàn qìchē de dēngguāng zhàodào tā shí, tā jiù huì fǎnguāng.",
        "vn": "Nhiều xe đạp phía sau có một đèn, mỗi khi đèn ô tô phía sau chiếu vào, nó sẽ phản quang."
      },
      {
        "zh": "钥匙可能掉到沙发底下了，你找找看。",
        "py": "Yàoshi kěnéng diàodào shāfā dǐxia le, nǐ zhǎozhao kàn.",
        "vn": "Chìa khóa có thể rơi xuống dưới gầm sofa, bạn tìm thử xem."
      }
    ],
    "hanzi": [
      {
        "c": "底",
        "p": "dǐ",
        "type": "半包围结构 · Nửa bao quanh",
        "st": 8,
        "ord": "广 bao → 氐 trong",
        "rad": "广 (nghiễm)",
        "mean": "đáy",
        "tip": "Mái 广 + 氐(thấp) → phần thấp nhất → ĐÁY. 海底, 月底 (Bài 11), 到底 (Bài 16), 底下.",
        "cf": "低 (dī – thấp)",
        "w": "底 / 海底 / 月底 / 到底 / 底下"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Chìa khoá có lẽ rơi xuống gầm sô pha rồi, nếu bạn rảnh thì tìm giúp mình nhé.",
        "answer": "钥匙可能掉到沙发底下了，要是你有空，就帮我找找看。",
        "answerPy": "Yàoshi kěnéng diào dào shāfā dǐxia le, yàoshi nǐ yǒu kòng, jiù bāng wǒ zhǎozhao kàn.",
        "note": "掉 là từ bài 7, 沙发 là từ bài 5.",
        "pair": "要是……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "海底",
        "py": "hǎi dǐ",
        "vn": "đáy biển"
      },
      {
        "zh": "桌子底下",
        "py": "zhuōzi dǐ xià",
        "vn": "dưới gầm bàn"
      },
      {
        "zh": "海洋底部",
        "py": "hǎiyáng dǐ bù",
        "vn": "đáy đại dương"
      },
      {
        "zh": "沙发底下",
        "py": "shāfā dǐ xià",
        "vn": "dưới gầm sô pha"
      },
      {
        "zh": "月底",
        "py": "yuèdǐ",
        "vn": "cuối tháng"
      }
    ],
    "patterns": [
      {
        "s": "N + 底下",
        "m": "Phía dưới cái gì"
      },
      {
        "s": "月 / 年 + 底",
        "m": "Cuối tháng, cuối năm"
      }
    ]
  },
  {
    "n": 25,
    "zh": "美人鱼",
    "py": "Měirényú",
    "pos": "Danh từ",
    "vn": "người cá",
    "hv": "Mỹ Nhân Ngư",
    "em": "🧜‍♀️",
    "lesson": 5,
    "explain": [
      "Nhân vật trong truyện cổ tích Andersen. 美人鱼的故事."
    ],
    "usage": "美人鱼的故事, 听过美人鱼.",
    "collo": [
      "美人鱼的故事",
      "听过美人鱼",
      "像美人鱼一样"
    ],
    "ex_zh": "我们小时候都听过美人鱼的故事。",
    "ex_py": "Wǒmen xiǎoshíhou dōu tīngguo Měirényú de gùshi.",
    "ex_vn": "Hồi nhỏ chúng ta đều nghe chuyện Người cá.",
    "exList": [
      {
        "zh": "我们小时候都听过美人鱼的故事，其实真正的海底世界比故事里写的更美。",
        "py": "Wǒmen xiǎoshíhou dōu tīngguo Měirényú de gùshi, qíshí zhēnzhèng de hǎidǐ shìjiè bǐ gùshi li xiě de gèng měi.",
        "vn": "Hồi nhỏ chúng ta đều nghe chuyện Người cá, thực ra thế giới đáy biển thật còn đẹp hơn trong truyện."
      },
      {
        "zh": "《美人鱼》是安徒生写的一个著名的童话故事。",
        "py": "\"Měirényú\" shì Āntúshēng xiě de yí ge zhùmíng de tónghuà gùshi.",
        "vn": "\"Nàng tiên cá\" là một truyện cổ tích nổi tiếng do Andersen viết."
      },
      {
        "zh": "女儿最喜欢听我给她讲美人鱼的故事。",
        "py": "Nǚ'ér zuì xǐhuan tīng wǒ gěi tā jiǎng Měirényú de gùshi.",
        "vn": "Con gái thích nhất nghe tôi kể chuyện Người cá."
      }
    ],
    "hanzi": [
      {
        "c": "鱼",
        "p": "yú",
        "type": "上下结构 · Trên-dưới",
        "st": 8,
        "ord": "⺈ → 田 → 一",
        "rad": "鱼 (ngư)",
        "mean": "cá",
        "tip": "Tượng hình con CÁ (đầu ⺈, thân 田, đuôi 一). 美人鱼 = người đẹp cá = người cá.",
        "cf": "渔 (yú – đánh cá)",
        "w": "鱼 / 美人鱼 / 鱼汤"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "\"Nàng tiên cá\" không những là truyện cổ tích nổi tiếng của Andersen, mà còn được dịch sang rất nhiều thứ tiếng.",
        "answer": "《美人鱼》不但是安徒生写的一个著名的童话故事，而且还被翻译成了很多种语言。",
        "answerPy": "《Měirényú》 búdàn shì Āntúshēng xiě de yí ge zhùmíng de tónghuà gùshi, érqiě hái bèi fānyì chéngle hěn duō zhǒng yǔyán.",
        "note": "著名 là từ bài 11, 翻译 là từ bài 10, 语言 là từ bài 12.",
        "pair": "不但……而且……"
      }
    ],
    "colloFull": [
      {
        "zh": "美人鱼的故事",
        "py": "Měirényú de gùshi",
        "vn": "câu chuyện nàng tiên cá"
      },
      {
        "zh": "听过美人鱼",
        "py": "tīng guo Měirényú",
        "vn": "từng nghe nàng tiên cá"
      },
      {
        "zh": "像美人鱼一样",
        "py": "xiàng Měirényú yíyàng",
        "vn": "giống như nàng tiên cá"
      },
      {
        "zh": "《美人鱼》",
        "py": "Měirényú",
        "vn": "truyện \"Nàng tiên cá\""
      },
      {
        "zh": "海里的美人鱼",
        "py": "hǎi li de Měirényú",
        "vn": "nàng tiên cá dưới biển"
      }
    ],
    "patterns": [
      {
        "s": "美人 + 鱼",
        "m": "Cá (鱼) người đẹp (美人)"
      },
      {
        "s": "像 + N + 一样",
        "m": "Giống như … — khung so sánh của bài 2"
      }
    ]
  },
  {
    "n": 26,
    "zh": "公里",
    "py": "gōnglǐ",
    "pos": "Lượng từ",
    "vn": "kilômét",
    "hv": "công lí",
    "em": "📏",
    "lesson": 5,
    "explain": [
      "Đơn vị chiều dài = 1000 mét. 几公里深, 三公里远, 每小时100公里."
    ],
    "usage": "几公里深, 离这儿三公里, 一万米 = 10公里.",
    "collo": [
      "几公里深的海底",
      "离学校两公里",
      "每小时120公里"
    ],
    "ex_zh": "就算在几公里深的海底也仍然能看到东西。",
    "ex_py": "Jiùsuàn zài jǐ gōnglǐ shēn de hǎidǐ yě réngrán néng kàndào dōngxi.",
    "ex_vn": "Cho dù ở đáy biển sâu mấy kilômét vẫn có thể nhìn thấy đồ vật.",
    "exList": [
      {
        "zh": "另外，就算在几公里深的海底也仍然能看到东西，许多鱼会发出各种颜色的亮光。",
        "py": "Lìngwài, jiùsuàn zài jǐ gōnglǐ shēn de hǎidǐ yě réngrán néng kàndào dōngxi, xǔduō yú huì fāchū gè zhǒng yánsè de liàngguāng.",
        "vn": "Ngoài ra, cho dù ở đáy biển sâu mấy kilômét vẫn nhìn thấy, nhiều cá phát ra ánh sáng đủ màu."
      },
      {
        "zh": "我家离公司大约五公里，骑车二十分钟左右就到。",
        "py": "Wǒ jiā lí gōngsī dàyuē wǔ gōnglǐ, qí chē èrshí fēnzhōng zuǒyòu jiù dào.",
        "vn": "Nhà tôi cách công ty khoảng 5 km, đạp xe khoảng 20 phút là đến."
      },
      {
        "zh": "高速公路上汽车的速度不能超过每小时120公里。",
        "py": "Gāosù gōnglù shang qìchē de sùdù bù néng chāoguò měi xiǎoshí yìbǎi èrshí gōnglǐ.",
        "vn": "Trên đường cao tốc tốc độ ô tô không được vượt quá 120 km/giờ."
      }
    ],
    "hanzi": [
      {
        "c": "里",
        "p": "lǐ",
        "type": "上下结构 · Trên-dưới",
        "st": 7,
        "ord": "日 trên → 土 dưới",
        "rad": "里 (lý)",
        "mean": "dặm; trong",
        "tip": "田(ruộng) + 土(đất) → thôn xóm → dặm LÝ (500m). 公里 = km. Cũng là \"bên trong\" (里面).",
        "cf": "理 (lǐ – lý lẽ)",
        "w": "公里 / 里面 / 这里"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Nhà tôi cách công ty khoảng năm cây số, chỉ cần đạp xe hai mươi phút là tới.",
        "answer": "我家离公司大约五公里，只要骑车二十分钟左右就到。",
        "answerPy": "Wǒ jiā lí gōngsī dàyuē wǔ gōnglǐ, zhǐyào qíchē èrshí fēnzhōng zuǒyòu jiù dào.",
        "note": "大约 là từ bài 13, 左右 là từ bài 15.",
        "pair": "只要……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "五公里",
        "py": "wǔ gōnglǐ",
        "vn": "năm ki-lô-mét"
      },
      {
        "zh": "离学校两公里",
        "py": "lí xuéxiào liǎng gōnglǐ",
        "vn": "cách trường hai cây số"
      },
      {
        "zh": "每小时120公里",
        "py": "měi xiǎoshí gōnglǐ",
        "vn": "120 km một giờ"
      },
      {
        "zh": "几公里深",
        "py": "jǐ gōnglǐ shēn",
        "vn": "sâu mấy cây số"
      },
      {
        "zh": "走了十公里",
        "py": "zǒu le shí gōnglǐ",
        "vn": "đi bộ mười cây"
      }
    ],
    "patterns": [
      {
        "s": "离 + nơi chốn + số + 公里",
        "m": "Cách nơi nào bao nhiêu km"
      },
      {
        "s": "公里 (km) / 米 (m) / 厘米 (cm)"
      }
    ]
  },
  {
    "n": 27,
    "zh": "仍然",
    "py": "réngrán",
    "pos": "Phó từ",
    "vn": "vẫn",
    "hv": "nhưng nhiên",
    "em": "♾️",
    "lesson": 5,
    "explain": [
      "Tình huống như cũ, không thay đổi (= 还是). Ngữ pháp trọng tâm. Cùng nhóm 然: 既然 (Bài 14), 竟然 (Bài 6), 突然 (Bài 8)."
    ],
    "usage": "仍然能……, 仍然是……, 仍然觉得.",
    "collo": [
      "仍然能看到东西",
      "仍然有很多值得学习的地方",
      "仍然是0比0"
    ],
    "ex_zh": "就算在几公里深的海底也仍然能看到东西。",
    "ex_py": "Jiùsuàn zài jǐ gōnglǐ shēn de hǎidǐ yě réngrán néng kàndào dōngxi.",
    "ex_vn": "Cho dù ở đáy biển sâu mấy kilômét vẫn có thể nhìn thấy đồ vật.",
    "exList": [
      {
        "zh": "就算在几公里深的海底也仍然能看到东西。",
        "py": "Jiùsuàn zài jǐ gōnglǐ shēn de hǎidǐ yě réngrán néng kàndào dōngxi.",
        "vn": "Cho dù ở đáy biển sâu mấy kilômét vẫn có thể nhìn thấy đồ vật."
      },
      {
        "zh": "人比动物聪明，但动物仍然有很多值得人学习的地方。",
        "py": "Rén bǐ dòngwù cōngming, dàn dòngwù réngrán yǒu hěn duō zhídé rén xuéxí de dìfang.",
        "vn": "Người thông minh hơn động vật, nhưng động vật vẫn có nhiều điểm đáng để người học."
      },
      {
        "zh": "足球决赛时，如果90分钟后仍然是0比0，按照规定，可以进行加时赛来决定输赢。",
        "py": "Zúqiú juésài shí, rúguǒ jiǔshí fēnzhōng hòu réngrán shì líng bǐ líng, ànzhào guīdìng, kěyǐ jìnxíng jiāshísài lái juédìng shū yíng.",
        "vn": "Chung kết bóng đá, nếu sau 90 phút vẫn 0-0, theo quy định có thể đá hiệp phụ để quyết định thắng thua."
      }
    ],
    "hanzi": [
      {
        "c": "仍",
        "p": "réng",
        "type": "左右结构 · Trái-phải",
        "st": 4,
        "ord": "亻 trái → 乃 phải",
        "rad": "亻 (nhân)",
        "mean": "vẫn",
        "tip": "Người 亻 + 乃 → VẪN, như cũ. Phân biệt với 扔 (rēng – vứt, Bài 14, bộ 扌).",
        "cf": "扔 (rēng – vứt)",
        "w": "仍然 / 仍"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Người tuy thông minh hơn động vật, nhưng động vật vẫn có nhiều điểm đáng để người học.",
        "answer": "人虽然比动物聪明，但是动物仍然有很多值得人学习的地方。",
        "answerPy": "Rén suīrán bǐ dòngwù cōngming, dànshì dòngwù réngrán yǒu hěn duō zhídé rén xuéxí de dìfang.",
        "note": "值得 là từ bài 6; 仍然 thiên văn viết hơn 还是.",
        "pair": "虽然……但是……"
      },
      {
        "promptLang": "vi",
        "prompt": "Nếu sau 90 phút vẫn 0-0, theo quy định có thể đá hiệp phụ để quyết định thắng thua.",
        "answer": "如果90分钟后仍然是0比0，按照规定，可以进行加时赛来决定输赢。",
        "answerPy": "Rúguǒ jiǔshí fēnzhōng hòu réngrán shì líng bǐ líng, ànzhào guīdìng, kěyǐ jìnxíng jiāshísài lái juédìng shū yíng.",
        "note": "按照 (Bài 4), 规定 (Bài 12), 进行 (Bài 13), 来 (Bài 15), 输/赢 (Bài 16, 9).",
        "pair": "如果……"
      }
    ],
    "colloFull": [
      {
        "zh": "仍然能看到",
        "py": "réngrán néng kàn dào",
        "vn": "vẫn nhìn thấy được"
      },
      {
        "zh": "仍然是0比0",
        "py": "réngrán shì bǐ",
        "vn": "vẫn là 0-0"
      },
      {
        "zh": "仍然有很多",
        "py": "réngrán yǒu hěn duō",
        "vn": "vẫn còn rất nhiều"
      },
      {
        "zh": "仍然不明白",
        "py": "réngrán bù míngbai",
        "vn": "vẫn không hiểu"
      },
      {
        "zh": "仍然没有变",
        "py": "réngrán méiyǒu biàn",
        "vn": "vẫn chưa đổi"
      }
    ],
    "patterns": [
      {
        "s": "Sub + 仍然 + V",
        "m": "Ai đó vẫn …"
      },
      {
        "s": "仍然 ≈ 还是",
        "m": "仍然 thiên văn viết hơn 还是"
      }
    ]
  },
  {
    "n": 28,
    "zh": "排列",
    "py": "páiliè",
    "pos": "Động từ",
    "vn": "sắp xếp (theo thứ tự)",
    "hv": "bài liệt",
    "em": "🔢",
    "lesson": 5,
    "explain": [
      "Xếp theo thứ tự, hàng lối. 排列起来, 按……排列, 排列整齐."
    ],
    "usage": "排列起来, 按大小排列, 排列得很整齐.",
    "collo": [
      "像一个个排列起来的灯",
      "按顺序排列",
      "排列整齐"
    ],
    "ex_zh": "许多鱼会发出各种颜色的亮光，像一个个排列起来的灯，美极了，就像在梦里一样。",
    "ex_py": "Xǔduō yú huì fāchū gè zhǒng yánsè de liàngguāng, xiàng yí gègè páiliè qilai de dēng, měi jíle, jiù xiàng zài mèng li yíyàng.",
    "ex_vn": "Nhiều cá phát ra ánh sáng đủ màu, như những ngọn đèn xếp thành hàng, đẹp vô cùng, như trong mơ vậy.",
    "exList": [
      {
        "zh": "许多鱼会发出各种颜色的亮光，像一个个排列起来的灯，美极了，就像在梦里一样。",
        "py": "Xǔduō yú huì fāchū gè zhǒng yánsè de liàngguāng, xiàng yí gègè páiliè qilai de dēng, měi jíle, jiù xiàng zài mèng li yíyàng.",
        "vn": "Nhiều cá phát ra ánh sáng đủ màu, như những ngọn đèn xếp thành hàng, đẹp vô cùng, như trong mơ vậy."
      },
      {
        "zh": "请把这些书按照大小排列好，放在书架上。",
        "py": "Qǐng bǎ zhèxiē shū ànzhào dàxiǎo páiliè hǎo, fàng zài shūjià shang.",
        "vn": "Hãy sắp xếp những cuốn sách này theo kích thước, đặt lên giá sách."
      },
      {
        "zh": "学生们排列得整整齐齐，等着老师来照相。",
        "py": "Xuéshengmen páiliè de zhěngzhěng qíqí, děngzhe lǎoshī lái zhào xiàng.",
        "vn": "Học sinh xếp hàng ngay ngắn, đợi thầy đến chụp ảnh."
      }
    ],
    "hanzi": [
      {
        "c": "列",
        "p": "liè",
        "type": "左右结构 · Trái-phải",
        "st": 6,
        "ord": "歹 trái → 刂 phải",
        "rad": "刂 (đao)",
        "mean": "hàng, liệt kê",
        "tip": "歹 + 刂(dao) → chia thành từng HÀNG → LIỆT. 排列 = sắp xếp; 列车 = đoàn tàu.",
        "cf": "例 (lì – ví dụ, Bài 10)",
        "w": "排列 / 列车 / 列"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Hãy sắp xếp những cuốn sách này theo kích thước, đặt lên giá sách.",
        "answer": "请把这些书按照大小排列好，放在书架上。",
        "answerPy": "Qǐng bǎ zhèxiē shū ànzhào dàxiǎo páiliè hǎo, fàng zài shūjià shang.",
        "note": "把 + 按照 (Bài 4) + bổ ngữ 好.",
        "pair": "按照……"
      }
    ],
    "colloFull": [
      {
        "zh": "按顺序排列",
        "py": "àn shùnxù páiliè",
        "vn": "xếp theo thứ tự"
      },
      {
        "zh": "排列整齐",
        "py": "páiliè zhěngqí",
        "vn": "xếp ngay ngắn"
      },
      {
        "zh": "排列起来",
        "py": "páiliè qǐlai",
        "vn": "xếp thành hàng"
      },
      {
        "zh": "像灯一样排列",
        "py": "xiàng dēng yíyàng páiliè",
        "vn": "xếp như những ngọn đèn"
      },
      {
        "zh": "重新排列",
        "py": "chóngxīn páiliè",
        "vn": "xếp lại"
      }
    ],
    "patterns": [
      {
        "s": "按照 + 顺序 + 排列",
        "m": "Xếp theo thứ tự — 顺序 là từ bài 11"
      },
      {
        "s": "排列 ≠ 排队",
        "m": "排列 là xếp đồ vật; 排队 là người xếp hàng"
      }
    ]
  },
  {
    "n": 29,
    "zh": "梦",
    "py": "mèng",
    "pos": "Danh từ",
    "vn": "giấc mơ",
    "hv": "mộng",
    "em": "💭",
    "lesson": 5,
    "explain": [
      "Giấc mơ khi ngủ; ước mơ. 做梦 = nằm mơ; 在梦里; 有梦的老人 = người có ước mơ."
    ],
    "usage": "做梦, 在梦里, 有梦.",
    "collo": [
      "就像在梦里一样",
      "做了一个梦",
      "有梦的老人"
    ],
    "ex_zh": "美极了，就像在梦里一样。",
    "ex_py": "Měi jíle, jiù xiàng zài mèng li yíyàng.",
    "ex_vn": "Đẹp vô cùng, như trong mơ vậy.",
    "exList": [
      {
        "zh": "许多鱼会发出各种颜色的亮光，像一个个排列起来的灯，美极了，就像在梦里一样。",
        "py": "Xǔduō yú huì fāchū gè zhǒng yánsè de liàngguāng, xiàng yí gègè páiliè qilai de dēng, měi jíle, jiù xiàng zài mèng li yíyàng.",
        "vn": "Nhiều cá phát ra ánh sáng đủ màu, như những ngọn đèn xếp hàng, đẹp vô cùng, như trong mơ vậy."
      },
      {
        "zh": "一个70岁还有梦的老人，仍然是年轻的；一个20岁就放弃了理想的人，心已经老了。",
        "py": "Yí ge qīshí suì hái yǒu mèng de lǎorén, réngrán shì niánqīng de; yí ge èrshí suì jiù fàngqìle lǐxiǎng de rén, xīn yǐjīng lǎo le.",
        "vn": "Người 70 tuổi còn có ước mơ vẫn trẻ; người 20 tuổi đã từ bỏ lý tưởng, tim đã già rồi."
      },
      {
        "zh": "昨晚我做了一个奇怪的梦，梦见自己在海底跟鱼说话。",
        "py": "Zuó wǎn wǒ zuòle yí ge qíguài de mèng, mèngjiàn zìjǐ zài hǎidǐ gēn yú shuō huà.",
        "vn": "Tối qua tôi mơ một giấc mơ kỳ lạ, mơ thấy mình nói chuyện với cá dưới đáy biển."
      }
    ],
    "hanzi": [
      {
        "c": "梦",
        "p": "mèng",
        "type": "上下结构 · Trên-dưới",
        "st": 11,
        "ord": "林 trên → 夕 dưới",
        "rad": "夕 (tịch)",
        "mean": "mơ",
        "tip": "Rừng 林 + đêm 夕 → ban đêm thấy cảnh rừng mờ ảo → MỘNG, MƠ. 做梦, 梦想.",
        "cf": "林 (lín – rừng)",
        "w": "梦 / 做梦 / 梦想 / 梦见"
      }
    ],
    "checkList": [
      {
        "promptLang": "vi",
        "prompt": "Người 70 tuổi còn có ước mơ vẫn trẻ; người 20 tuổi đã từ bỏ lý tưởng, tim đã già rồi.",
        "answer": "一个70岁还有梦的老人，仍然是年轻的；一个20岁就放弃了理想的人，心已经老了。",
        "answerPy": "Yí ge qīshí suì hái yǒu mèng de lǎorén, réngrán shì niánqīng de; yí ge èrshí suì jiù fàngqìle lǐxiǎng de rén, xīn yǐjīng lǎo le.",
        "note": "仍然 (ngữ pháp bài), 放弃/理想 (Bài 9).",
        "pair": "一……就……"
      }
    ],
    "colloFull": [
      {
        "zh": "做了一个梦",
        "py": "zuò le yí gè mèng",
        "vn": "nằm mơ một giấc"
      },
      {
        "zh": "像在梦里一样",
        "py": "xiàng zài mèng li yíyàng",
        "vn": "như trong mơ"
      },
      {
        "zh": "做梦",
        "py": "zuò mèng",
        "vn": "nằm mơ"
      },
      {
        "zh": "美好的梦",
        "py": "měi hǎo de mèng",
        "vn": "giấc mơ đẹp"
      },
      {
        "zh": "有梦的人",
        "py": "yǒu mèng de rén",
        "vn": "người có ước mơ"
      }
    ],
    "patterns": [
      {
        "s": "做 + 梦",
        "m": "Nằm mơ — dùng động từ 做"
      },
      {
        "s": "梦 vừa là \"giấc mơ\" khi ngủ, vừa là \"ước mơ\""
      }
    ]
  }
];

var wuData = [
  {img:'🎉',label:'热闹',py:'rènao',letter:'A'},
  {img:'🌲',label:'森林',py:'sēnlín',letter:'B'},
  {img:'☁️',label:'云',py:'yún',letter:'C'},
  {img:'🐶',label:'活泼',py:'huópō',letter:'D'},
  {img:'🐯',label:'老虎',py:'lǎohǔ',letter:'E'},
  {img:'🌊',label:'海洋',py:'hǎiyáng',letter:'F'},
];

var dialogData = [
  {scene:'课文1 · 小夏和安娜在聊天气',
   preQuiz:[{q:'小夏为什么不同意今天去香山？',opts:['因为太远','因为今天肯定有大雨，人也太多','因为明天是他爸的生日'],ans:1},{q:'香山这几天为什么特别热闹？',opts:['很多游客去看红叶','有音乐会','有比赛'],ans:0},{q:'小夏建议改天去哪儿？',opts:['长城','故宫','动物园'],ans:0}],
   lines:[
     {sp:0,zh:'最近天气越来越凉快了，风一刮，草地上就会有一层厚厚的黄叶，看来秋天已经到了。',py:'Zuìjìn tiānqì yuè lái yuè liángkuai le, fēng yì guā, cǎodì shang jiù huì yǒu yì céng hòuhòu de huángyè, kànlái qiūtiān yǐjīng dào le.',vn:'Dạo này thời tiết ngày càng mát, gió vừa thổi, trên bãi cỏ đã có một lớp lá vàng dày, xem ra mùa thu đã đến.'},
     {sp:1,zh:'这几天香山特别热闹，随着气温的降低，那里许多植物的叶子都由绿变黄或者变红，吸引了很多游客参观，咱们今天也去看看吧。',py:'Zhè jǐ tiān Xiāng Shān tèbié rènao, suízhe qìwēn de jiàngdī, nàli xǔduō zhíwù de yèzi dōu yóu lǜ biàn huáng huòzhě biàn hóng, xīyǐnle hěn duō yóukè cānguān, zánmen jīntiān yě qù kànkan ba.',vn:'Mấy hôm nay Hương Sơn rất náo nhiệt, cùng với nhiệt độ giảm, lá nhiều cây chuyển từ xanh sang vàng hoặc đỏ, thu hút nhiều du khách, hôm nay chúng ta cũng đi xem đi.'},
     {sp:0,zh:'你看天上的云，今天肯定有大雨。再说，香山上看红叶的人太多了。咱们改天去长城吧，广播里说那里也有不少专门看红叶的好地方。',py:'Nǐ kàn tiānshang de yún, jīntiān kěndìng yǒu dà yǔ. Zàishuō, Xiāng Shān shang kàn hóngyè de rén tài duō le. Zánmen gǎitiān qù Chángchéng ba, guǎngbō li shuō nàli yě yǒu bù shǎo zhuānmén kàn hóngyè de hǎo dìfang.',vn:'Bạn xem mây trên trời, hôm nay chắc chắn mưa to. Hơn nữa, người xem lá đỏ trên Hương Sơn đông quá. Hôm khác đi Trường Thành đi, đài nói ở đó cũng có nhiều chỗ ngắm lá đỏ đẹp.'},
     {sp:1,zh:'真可惜，我还想多照点儿香山的照片呢。去长城倒是一个好主意，那我们明天去吧。',py:'Zhēn kěxī, wǒ hái xiǎng duō zhào diǎnr Xiāng Shān de zhàopiàn ne. Qù Chángchéng dào shì yí ge hǎo zhǔyi, nà wǒmen míngtiān qù ba.',vn:'Tiếc thật, tôi còn muốn chụp thêm ảnh Hương Sơn. Đi Trường Thành thì đúng là ý hay, vậy mai đi nhé.'},
     {sp:0,zh:'明天恐怕也不行，明天是我爸的生日。',py:'Míngtiān kǒngpà yě bù xíng, míngtiān shì wǒ bà de shēngrì.',vn:'Mai e cũng không được, mai là sinh nhật bố tôi.'},
     {sp:1,zh:'没关系，那我们再约时间。',py:'Méi guānxi, nà wǒmen zài yuē shíjiān.',vn:'Không sao, vậy chúng ta hẹn lại sau.'},
   ]},
  {scene:'课文2 · 小林和小李在聊小李的狗',
   preQuiz:[{q:'教狗完成任务可以用什么方法？',opts:['只教一次','耐心地一遍一遍地教，使它熟悉','严格批评它'],ans:1},{q:'张远的狗是什么颜色的？',opts:['黑色','白色','黄色'],ans:0},{q:'张远说狗在什么时候会一直陪着你？',opts:['你心里难受的时候','你吃饭的时候','你工作的时候'],ans:0}],
   lines:[
     {sp:0,zh:'你的这只大黑狗毛真漂亮，而且这么聪明，每次见了都想抱一抱它。',py:'Nǐ de zhè zhī dà hēi gǒu máo zhēn piàoliang, érqiě zhème cōngming, měi cì jiànle dōu xiǎng bào yi bào tā.',vn:'Con chó đen to của bạn lông đẹp thật, lại còn thông minh thế, lần nào gặp cũng muốn ôm nó.'},
     {sp:1,zh:'狗是很聪明的动物，只要稍微花点儿时间教教它，它就能学会很多东西。',py:'Gǒu shì hěn cōngming de dòngwù, zhǐyào shāowēi huā diǎnr shíjiān jiāojiao tā, tā jiù néng xuéhuì hěn duō dōngxi.',vn:'Chó là động vật rất thông minh, chỉ cần bỏ chút thời gian dạy, nó có thể học được nhiều thứ.'},
     {sp:0,zh:'听你这么一说，我现在也想养一只狗了。每次你让它干什么，它就像能听懂你的话一样去做。你教它是不是用了什么特别的方法？',py:'Tīng nǐ zhème yì shuō, wǒ xiànzài yě xiǎng yǎng yì zhī gǒu le. Měi cì nǐ ràng tā gàn shénme, tā jiù xiàng néng tīngdǒng nǐ de huà yíyàng qù zuò. Nǐ jiāo tā shì bu shì yòngle shénme tèbié de fāngfǎ?',vn:'Nghe bạn nói vậy, giờ tôi cũng muốn nuôi một con. Mỗi lần bạn bảo nó làm gì, nó làm như hiểu lời bạn. Bạn dạy nó có dùng phương pháp đặc biệt gì không?'},
     {sp:1,zh:'要让它完成一些任务，只教一次是不够的，应该耐心地一遍一遍地教给它，使它熟悉，然后它就会严格按照你的要求做了。',py:'Yào ràng tā wánchéng yìxiē rènwu, zhǐ jiāo yí cì shì bú gòu de, yīnggāi nàixīn de yí biàn yí biàn de jiāo gěi tā, shǐ tā shúxī, ránhòu tā jiù huì yángé ànzhào nǐ de yāoqiú zuò le.',vn:'Muốn nó hoàn thành nhiệm vụ, chỉ dạy một lần không đủ, nên kiên nhẫn dạy từng lần một, để nó quen, sau đó nó sẽ làm nghiêm ngặt theo yêu cầu.'},
     {sp:0,zh:'看来没有想的那么容易。',py:'Kànlái méiyǒu xiǎng de nàme róngyì.',vn:'Xem ra không dễ như tưởng.'},
     {sp:1,zh:'狗是我们的好朋友，它能听懂人的话，明白人的心情。在你心里难受的时候，它会一直陪着你。',py:'Gǒu shì wǒmen de hǎo péngyou, tā néng tīngdǒng rén de huà, míngbai rén de xīnqíng. Zài nǐ xīnli nánshòu de shíhou, tā huì yìzhí péizhe nǐ.',vn:'Chó là bạn tốt của chúng ta, nó hiểu lời người, hiểu tâm trạng người. Khi bạn buồn, nó sẽ luôn ở bên bạn.'},
   ]},
  {scene:'课文3 · 马克和小夏在聊动物',
   preQuiz:[{q:'现在全世界一共有多少只大熊猫？',opts:['一百多只','一千多只','一万多只'],ans:1},{q:'北京动物园大约有多少种动物？',opts:['50种','500种','5000种'],ans:1},{q:'中国从哪一年开始把大熊猫作为礼物送给其他国家？',opts:['1957年','1975年','1997年'],ans:0}],
   lines:[
     {sp:0,zh:'上个月我去了趟北京动物园，那里约有500种动物，听导游说北京动物园是亚洲最大的动物园之一。',py:'Shàng ge yuè wǒ qùle tàng Běijīng Dòngwùyuán, nàli yuē yǒu wǔbǎi zhǒng dòngwù, tīng dǎoyóu shuō Běijīng Dòngwùyuán shì Yàzhōu zuì dà de dòngwùyuán zhī yī.',vn:'Tháng trước tôi đi sở thú Bắc Kinh một chuyến, ở đó có khoảng 500 loài, nghe hướng dẫn viên nói đây là một trong những sở thú lớn nhất châu Á.'},
     {sp:1,zh:'去年放暑假的时候，我也去过一次，我在那儿看了马、熊猫、老虎等动物。我特别喜欢熊猫，可惜它们当时大多在睡觉。',py:'Qùnián fàng shǔjià de shíhou, wǒ yě qùguo yí cì, wǒ zài nàr kànle mǎ, xióngmāo, lǎohǔ děng dòngwù. Wǒ tèbié xǐhuan xióngmāo, kěxī tāmen dāngshí dàduō zài shuì jiào.',vn:'Nghỉ hè năm ngoái tôi cũng đi một lần, xem ngựa, gấu trúc, hổ. Tôi đặc biệt thích gấu trúc, tiếc là lúc đó chúng phần lớn đang ngủ.'},
     {sp:0,zh:'我去的那天正赶上六一儿童节，许多父母带着孩子去动物园。入口处排队的人很多，动物园里热闹极了。熊猫们也变得特别活泼，我还给它们照了不少照片呢。',py:'Wǒ qù de nà tiān zhèng gǎnshang Liùyī Értóngjié, xǔduō fùmǔ dàizhe háizi qù dòngwùyuán. Rùkǒu chù pái duì de rén hěn duō, dòngwùyuán li rènao jíle. Xióngmāomen yě biànde tèbié huópō, wǒ hái gěi tāmen zhàole bù shǎo zhàopiàn ne.',vn:'Hôm tôi đi đúng ngày Quốc tế thiếu nhi, nhiều cha mẹ đưa con đến sở thú. Cổng vào rất đông người xếp hàng, sở thú náo nhiệt vô cùng. Gấu trúc cũng rất hoạt bát, tôi còn chụp cho chúng nhiều ảnh.'},
     {sp:1,zh:'大熊猫身子胖胖的，样子可爱极了。',py:'Dà xióngmāo shēnzi pàngpàng de, yàngzi kě\'ài jíle.',vn:'Gấu trúc lớn thân mập mạp, dáng vẻ đáng yêu vô cùng.'},
     {sp:0,zh:'不过，它们数量不多，现在全世界一共才有一千多只吧。',py:'Búguò, tāmen shùliàng bù duō, xiànzài quán shìjiè yígòng cái yǒu yìqiān duō zhī ba.',vn:'Nhưng số lượng chúng không nhiều, hiện cả thế giới chỉ có hơn một nghìn con.'},
     {sp:1,zh:'以前只有中国有大熊猫，为了表示友好，从1957年开始，中国把大熊猫作为礼物送给其他一些国家。现在，很多国家的人们在本国都能看到大熊猫了。',py:'Yǐqián zhǐyǒu Zhōngguó yǒu dà xióngmāo, wèile biǎoshì yǒuhǎo, cóng yī jiǔ wǔ qī nián kāishǐ, Zhōngguó bǎ dà xióngmāo zuòwéi lǐwù sònggěi qítā yìxiē guójiā. Xiànzài, hěn duō guójiā de rénmen zài běnguó dōu néng kàndào dà xióngmāo le.',vn:'Trước đây chỉ Trung Quốc có gấu trúc, để tỏ tình hữu nghị, từ 1957 Trung Quốc tặng gấu trúc làm quà cho một số nước. Nay người dân nhiều nước có thể xem gấu trúc ngay tại nước mình.'},
   ]},
  {scene:'课文4 · Cạnh tranh trong rừng',
   preQuiz:[{q:'植物为了什么而竞争？',opts:['阳光、空气和水','土地和肥料','位置'],ans:0},{q:'在暖和、水分多的地方，叶子往往长得怎么样？',opts:['又大又厚','又细又长','很小'],ans:0},{q:'比较低矮的植物只能长在哪儿？',opts:['高大植物的下面','山上','水里'],ans:0}],
   lines:[
     {sp:0,zh:'不仅社会上的人与人之间有竞争，森林里的各种植物之间也有竞争，这一点儿也不奇怪。植物会为了阳光、空气和水而竞争。',py:'Bùjǐn shèhuì shang de rén yǔ rén zhījiān yǒu jìngzhēng, sēnlín li de gè zhǒng zhíwù zhījiān yě yǒu jìngzhēng, zhè yìdiǎnr yě bù qíguài. Zhíwù huì wèile yángguāng, kōngqì hé shuǐ ér jìngzhēng.',vn:'Không chỉ giữa người với người trong xã hội có cạnh tranh, giữa các loài cây trong rừng cũng có, điều này chẳng lạ. Cây cối cạnh tranh vì ánh nắng, không khí và nước.'},
     {sp:0,zh:'一些高大的植物往往能获得更多的阳光、空气和水，而剩下的一些比较低矮的植物就只能长在这些高大植物的下面。',py:'Yìxiē gāodà de zhíwù wǎngwǎng néng huòdé gèng duō de yángguāng, kōngqì hé shuǐ, ér shèngxià de yìxiē bǐjiào dī\'ǎi de zhíwù jiù zhǐ néng zhǎng zài zhèxiē gāodà zhíwù de xiàmiàn.',vn:'Những cây cao lớn thường giành được nhiều nắng, không khí và nước hơn, còn những cây thấp bé còn lại chỉ có thể mọc dưới những cây cao lớn.'},
     {sp:0,zh:'由于气候条件不同，世界各地植物叶子的样子也很不相同。在暖和、水分比较多的地方，叶子往往长得又大又厚；在阳光特别厉害、水分少的地方，叶子就会长得又细又长。',py:'Yóuyú qìhòu tiáojiàn bù tóng, shìjiè gè dì zhíwù yèzi de yàngzi yě hěn bù xiāngtóng. Zài nuǎnhuo, shuǐfèn bǐjiào duō de dìfang, yèzi wǎngwǎng zhǎng de yòu dà yòu hòu; zài yángguāng tèbié lìhai, shuǐfèn shǎo de dìfang, yèzi jiù huì zhǎng de yòu xì yòu cháng.',vn:'Do điều kiện khí hậu khác nhau, hình dáng lá cây khắp nơi rất khác. Ở nơi ấm áp nhiều nước, lá thường vừa to vừa dày; ở nơi nắng gắt ít nước, lá vừa mảnh vừa dài.'},
   ]},
  {scene:'课文5 · Thế giới đáy biển',
   preQuiz:[{q:'地球上大约百分之多少的地方是海洋？',opts:['71%','51%','91%'],ans:0},{q:'海底真的一点儿声音也没有吗？',opts:['不是，海底的动物一直在“说话”，只是人听不到','是的，非常安静','只有鱼会说话'],ans:0},{q:'几公里深的海底为什么能看到东西？',opts:['许多鱼会发出各种颜色的亮光','有太阳光','有人放了灯'],ans:0}],
   lines:[
     {sp:0,zh:'地球上大约71%的地方是蓝色的海洋，在美丽的海底世界里，生活着各种各样的植物和动物。我们小时候都听过美人鱼的故事，其实真正的海底世界比故事里写的更美。',py:'Dìqiú shang dàyuē bǎifēnzhī qīshíyī de dìfang shì lánsè de hǎiyáng, zài měilì de hǎidǐ shìjiè li, shēnghuózhe gè zhǒng gè yàng de zhíwù hé dòngwù. Wǒmen xiǎoshíhou dōu tīngguo Měirényú de gùshi, qíshí zhēnzhèng de hǎidǐ shìjiè bǐ gùshi li xiě de gèng měi.',vn:'Khoảng 71% Trái đất là đại dương xanh, trong thế giới đáy biển xinh đẹp sinh sống đủ loại thực vật, động vật. Hồi nhỏ chúng ta đều nghe chuyện Người cá, thực ra đáy biển thật còn đẹp hơn trong truyện.'},
     {sp:0,zh:'科学研究发现，海洋底部看上去非常安静，然而却不是一点儿声音也没有，海底的动物们一直在"说话"，只不过人的耳朵是听不到的。',py:'Kēxué yánjiū fāxiàn, hǎiyáng dǐbù kàn shangqu fēicháng ānjìng, rán\'ér què bú shì yìdiǎnr shēngyīn yě méiyǒu, hǎidǐ de dòngwùmen yìzhí zài "shuō huà", zhǐ búguò rén de ěrduo shì tīngbudào de.',vn:'Nghiên cứu khoa học phát hiện, đáy đại dương trông rất yên tĩnh, nhưng không phải không có âm thanh, động vật đáy biển luôn "nói chuyện", chỉ là tai người không nghe được.'},
     {sp:0,zh:'另外，就算在几公里深的海底也仍然能看到东西，许多鱼会发出各种颜色的亮光，像一个个排列起来的灯，美极了，就像在梦里一样。',py:'Lìngwài, jiùsuàn zài jǐ gōnglǐ shēn de hǎidǐ yě réngrán néng kàndào dōngxi, xǔduō yú huì fāchū gè zhǒng yánsè de liàngguāng, xiàng yí gègè páiliè qilai de dēng, měi jíle, jiù xiàng zài mèng li yíyàng.',vn:'Ngoài ra, cho dù ở đáy biển sâu mấy km vẫn nhìn thấy, nhiều cá phát ra ánh sáng đủ màu, như những ngọn đèn xếp hàng, đẹp vô cùng, như trong mơ.'},
   ]},
];

// ══════════════════════════════════════════
// PHẦN 1 · GHÉP TỪ (Collocation)
// ══════════════════════════════════════════
var matchData = [
  {left:'排队',right:'买票'},
  {left:'妈妈抱着',right:'孩子'},
  {left:'这只小猫的',right:'毛很漂亮'},
  {left:'放暑假的时候',right:'去爷爷家住一个月'},
  {left:'鱼生活在',right:'海洋里'},
  {left:'天上一点儿',right:'云也没有'},
  {left:'把书按照大小',right:'排列好'},
  {left:'森林里有',right:'老虎'},
];

// ══════════════════════════════════════════
// PHẦN 3a · ĐIỀN TỪ
// ══════════════════════════════════════════
var fillData = [
  {pre:'这个房间不大，',blank:'倒',post:'很干净。',hint:'(thì lại — tương phản)',ans:'倒',exp:'倒 (dào, phó từ) = "thì lại": nêu mặt ngược lại với điều vừa nói; đứng sau chủ ngữ, trước tính từ/động từ.'},
  {pre:'A：听说那家饭馆很贵？ B：我去过，价格',blank:'倒',post:'不贵，就是人太多。',hint:'(lại — trái với điều nghĩ)',ans:'倒',exp:'倒 nêu sự thật trái với điều người kia nghĩ (tưởng đắt nhưng lại không đắt).'},
  {pre:'A：你刚才在',blank:'干',post:'什么？给你打电话也不接。 B：在洗澡，没听见。',hint:'(làm)',ans:'干',exp:'干 (gàn) = làm, khẩu ngữ, thay cho 做: 干什么, 不想干.'},
  {pre:'衣服还没',blank:'干',post:'，明天再穿吧。',hint:'(khô)',ans:'干',exp:'干 đọc gān = khô (衣服干了); đọc gàn = làm (干什么).'},
  {pre:'我下午要去一',blank:'趟',post:'银行，你有什么事要我帮忙吗？',hint:'(chuyến, lượt đi)',ans:'趟',exp:'趟 đếm số lượt đi–về: 去一趟银行; 次 đếm số lần sự việc xảy ra nói chung.'},
  {pre:'这个电影真不错，我已经看了三',blank:'次',post:'了。',hint:'(lần)',ans:'次',exp:'Xem phim không có đi–về → dùng 次, không dùng 趟.'},
  {pre:'很多年轻人为了更好的工作',blank:'而',post:'离开了老家。',hint:'(mà — nối mục đích với hành động)',ans:'而',exp:'为了 + mục đích + 而 + hành động (văn viết): vì … mà ….'},
  {pre:'A：你跟他说了吗？ B：说了好几次了，可是他',blank:'仍然',post:'不听。',hint:'(vẫn)',ans:'仍然',exp:'仍然 = vẫn (như cũ, không thay đổi), trang trọng hơn 还.'},
  {pre:'蛋糕只',blank:'剩',post:'一块了，给你吧。',hint:'(còn lại)',ans:'剩',exp:'剩 = còn lại, thừa: 只剩一块了, 剩下的钱.'},
  {pre:'那家饭馆特别有名，每天晚上门口都有很多人',blank:'排队',post:'。',hint:'(xếp hàng)',ans:'排队',exp:'排队 = xếp hàng: 排队买票, 在门口排队.'},
  {pre:'我昨天吃得太多了，今天肚子很',blank:'难受',post:'。',hint:'(khó chịu)',ans:'难受',exp:'难受 = khó chịu (cơ thể) hoặc buồn bực (tâm trạng): 听到这个消息，我很难受.'},
  {pre:'春节的时候，到处都很',blank:'热闹',post:'，大家都出来玩儿。',hint:'(náo nhiệt)',ans:'热闹',exp:'热闹 = náo nhiệt, đông vui (nơi chốn, không khí); trái nghĩa 安静.'},
  {pre:'我每天开车的时候都听',blank:'广播',post:'，可以知道哪儿堵车。',hint:'(chương trình phát thanh)',ans:'广播',exp:'听广播 = nghe đài; 广播里说…… = đài nói ….'},
];

// ══════════════════════════════════════════
// PHẦN 3b · SẮP XẾP
// ══════════════════════════════════════════
var sortData = [
  {words:['这个','周末','我','要','回','一','趟','老家','。'],ans:'这个周末我要回一趟老家。',audio:'这个周末我要回一趟老家。',alt:['我这个周末要回一趟老家。']},
  {words:['他','小时候','是','个','很','活泼','的','孩子','。'],ans:'他小时候是个很活泼的孩子。',audio:'他小时候是个很活泼的孩子。'},
  {words:['妈妈','对','我们','要求','很','严格','。'],ans:'妈妈对我们要求很严格。',audio:'妈妈对我们要求很严格。'},
  {words:['虽然','在','下雨','，','比赛','仍然','继续','进行','。'],ans:'虽然在下雨，比赛仍然继续进行。',audio:'虽然在下雨，比赛仍然继续进行。'},
  {words:['我','昨天','晚上','做','了','一个','奇怪','的','梦','。'],ans:'我昨天晚上做了一个奇怪的梦。',audio:'我昨天晚上做了一个奇怪的梦。',alt:['昨天晚上我做了一个奇怪的梦。']},
  {words:['从','这儿','到','机场','只有','十','公里','。'],ans:'从这儿到机场只有十公里。',audio:'从这儿到机场只有十公里。'},
  {words:['今天','比','昨天','暖和','多','了','，','不用','穿','那么','多','。'],ans:'今天比昨天暖和多了，不用穿那么多。',audio:'今天比昨天暖和多了，不用穿那么多。'},
  {words:['现在','社会','上','找','工作','的','竞争','越来越','大','。'],ans:'现在社会上找工作的竞争越来越大。',audio:'现在社会上找工作的竞争越来越大。'},
  {words:['小时候','我','最','喜欢','听','美人鱼','的','故事','。'],ans:'小时候我最喜欢听美人鱼的故事。',audio:'小时候我最喜欢听美人鱼的故事。',alt:['我小时候最喜欢听美人鱼的故事。']},
];

var errorFixMode = 'wordchoice';
var errorFixData = [
  {wrong:'这本小说就____十几页了，我想看看最后到底怎么样了。',
   opts:['广播','尊重','剩','照'],ans:2,
   exp:'剩 (còn lại) — 就剩十几页了. Câu có 页 (Bài 11), 到底 (Bài 16). Các từ còn lại không phù hợp nghĩa.'},
  {wrong:'刚才听____说明天可能会下大雨，足球比赛恐怕要推迟了。',
   opts:['广播','剩','照','底'],ans:0,
   exp:'广播 (đài phát thanh) — 听广播说. Câu có 恐怕 (Bài 16). Các từ còn lại không phù hợp nghĩa.'},
  {wrong:'您看这个沙发怎么样？我们年____有活动，正在打折，比平时便宜了一千块。',
   opts:['广播','尊重','照','底'],ans:3,
   exp:'底 (cuối) — 年底 = cuối năm. Câu có 打折 (Bài 5), 比. Các từ còn lại không phù hợp nghĩa.'},
  {wrong:'不管男人还是女人，只要能在自己的工作中取得好的成绩，都应该赢得____。',
   opts:['广播','尊重','剩','底'],ans:1,
   exp:'尊重 (tôn trọng) — 赢得尊重. Câu có 不管……都 (Bài 3), 只要 (Bài 8), 取得 (Bài 9), 尊重 (Bài 16). Các từ còn lại không phù hợp nghĩa.'},
  {wrong:'很多自行车后面都有一个灯，虽然小，但用处却很大。每当后面汽车的灯光____到它时，它就会反光，这样就能提醒司机前方有人。',
   opts:['尊重','剩','照','底'],ans:2,
   exp:'照 (chiếu) — 灯光照到. Câu có 却 (Bài 2), 提醒 (Bài 4), 司机. Các từ còn lại không phù hợp nghĩa.'},
  {wrong:'A：下了雨，____多了，前几天实在是太热了。B：是啊，前两天晚上热得都睡不着，今天终于能睡个好觉了。',
   opts:['活泼','暖和','凉快','热闹'],ans:2,
   exp:'凉快 (mát) — 下了雨凉快多了. Câu có 实在 (Bài 5), 终于, 睡不着. Các từ còn lại không phù hợp nghĩa.'},
  {wrong:'A：你经常参加学校举办的舞会吗？B：不，我从来没参加过，我不太喜欢____。',
   opts:['难受','活泼','凉快','热闹'],ans:3,
   exp:'热闹 (náo nhiệt) — 不喜欢热闹. Câu có 举办 (Bài 6), 从来 (Bài 1). Các từ còn lại không phù hợp nghĩa.'},
  {wrong:'A：工作半天了，起来活动活动。B：好，坐久了确实有些____。',
   opts:['难受','暖和','凉快','热闹'],ans:0,
   exp:'难受 (khó chịu) — 坐久了难受. Câu có 确实 (Bài 10), 有些, 起来 (Bài 15). Các từ còn lại không phù hợp nghĩa.'},
  {wrong:'A：小李，我给你介绍个女朋友吧，说说你有什么条件。B：我，我喜欢____可爱的女孩子。',
   opts:['难受','暖和','活泼','凉快'],ans:2,
   exp:'活泼 (hoạt bát) — 活泼可爱. Câu có 条件 (Bài 10), 可爱. Các từ còn lại không phù hợp nghĩa.'},
  {wrong:'A：今天很____，外面一点儿也不冷，你不用穿这么多衣服。B：好的，那我脱掉一件。',
   opts:['难受','暖和','活泼','热闹'],ans:1,
   exp:'暖和 (ấm) — 今天很暖和. Câu có 一点儿也不. Các từ còn lại không phù hợp nghĩa.'},
];

// ══════════════════════════════════════════
// LUYỆN NÓI
// ══════════════════════════════════════════
var speakingData = {
  mode: 'ai-speak',
  intro: 'Mỗi câu hỏi là một tình huống thật, nói về chính bạn bằng từ và mẫu câu của Bài 17. Bấm 🎙️ rồi trả lời bằng tiếng Trung — AI sẽ nghe, ghi lại câu bạn nói và chấm theo Nội dung · Mẫu câu · Từ vựng · Độ trôi chảy. Nên tự trả lời trước rồi mới mở “Câu mẫu” để đối chiếu.',
  tasks: [
    {
      situation: 'Một người bạn hỏi nơi bạn ở có gì tốt, gì chưa tốt.',
      q_zh: '你住的地方有什么好的和不好的？',
      q_py: 'Nǐ zhù de dìfang yǒu shénme hǎo de hé bù hǎo de?',
      q_vn: 'Nơi bạn ở có điểm gì tốt và chưa tốt?',
      grammar: { label: '倒 (thì lại — mặt tương phản)', any: ['倒'] },
      need: [
        { label: 'Dùng 倒 nêu mặt ngược lại', any: ['倒'] },
        { label: 'Nói một điểm chưa tốt', any: ['远', '小', '贵', '吵', '旧', '不方便'] }
      ],
      bonus: { label: 'Dùng 凉快 / 暖和 / 热闹', any: ['凉快', '暖和', '热闹'] },
      vocab: ['倒', '凉快', '热闹'],
      minLen: 20,
      sample: '我住的地方离公司比较远，每天要坐一个小时的车。不过那里很安静，夏天也很凉快，空气倒挺好的。',
      sample_py: 'Wǒ zhù de dìfang lí gōngsī bǐjiào yuǎn, měi tiān yào zuò yí ge xiǎoshí de chē. Búguò nàlǐ hěn ānjìng, xiàtiān yě hěn liángkuai, kōngqì dào tǐng hǎo de.',
      sample_vn: 'Chỗ tôi ở khá xa công ty, mỗi ngày phải ngồi xe một tiếng. Nhưng ở đó rất yên tĩnh, mùa hè cũng mát, không khí thì lại khá tốt.',
      tip: '倒 đứng sau chủ ngữ, trước vị ngữ: 空气倒挺好的 (không nói 倒空气挺好).'
    },
    {
      situation: 'Bạn kể về chuyến đi gần đây nhất của mình.',
      q_zh: '你最近去过什么地方？去了几次？',
      q_py: 'Nǐ zuìjìn qù guo shénme dìfang? Qù le jǐ cì?',
      q_vn: 'Gần đây bạn đã đi những đâu? Đi mấy lần?',
      grammar: { label: '趟 (lượt đi–về) / 次 (lần)', any: ['趟'] },
      need: [
        { label: 'Dùng 一趟', any: ['趟'] },
        { label: 'Dùng 次 cho số lần', any: ['次'] }
      ],
      bonus: { label: 'Dùng 照 (chụp ảnh)', any: ['照'] },
      vocab: ['趟', '次', '照'],
      minLen: 20,
      sample: '上个月我回了一趟老家，看了看爷爷奶奶。我每年都回去两三次，每次都照很多照片。',
      sample_py: 'Shàng ge yuè wǒ huí le yí tàng lǎojiā, kàn le kàn yéye nǎinai. Wǒ měi nián dōu huíqu liǎng sān cì, měi cì dōu zhào hěn duō zhàopiàn.',
      sample_vn: 'Tháng trước tôi về quê một chuyến, thăm ông bà. Mỗi năm tôi đều về hai ba lần, lần nào cũng chụp rất nhiều ảnh.',
      tip: '趟 nhấn mạnh một lượt đi rồi về (回了一趟老家); 次 dùng chung cho mọi việc lặp lại.'
    },
    {
      situation: 'Bạn bè hỏi động lực học tập của bạn.',
      q_zh: '你为了什么而学习汉语？',
      q_py: 'Nǐ wèile shénme ér xuéxí Hànyǔ?',
      q_vn: 'Bạn học tiếng Trung vì điều gì?',
      grammar: { label: '为了……而…… (vì … mà …)', any: ['而'] },
      need: [
        { label: 'Dùng 为了……而……', any: ['为了'] },
        { label: 'Nói việc bạn làm mỗi ngày', any: ['每天', '下班', '周末', '小时'] }
      ],
      bonus: { label: 'Dùng 竞争 hoặc 社会', any: ['竞争', '社会'] },
      vocab: ['为了……而……', '竞争'],
      minLen: 22,
      sample: '现在找工作的竞争很大，我为了以后能找到更好的工作而学习汉语。每天下班以后我都学一个小时，周末也不休息。',
      sample_py: 'Xiànzài zhǎo gōngzuò de jìngzhēng hěn dà, wǒ wèile yǐhòu néng zhǎodào gèng hǎo de gōngzuò ér xuéxí Hànyǔ. Měi tiān xiàbān yǐhòu wǒ dōu xué yí ge xiǎoshí, zhōumò yě bù xiūxi.',
      sample_vn: 'Bây giờ tìm việc cạnh tranh rất lớn, tôi vì sau này có thể tìm được công việc tốt hơn mà học tiếng Trung. Mỗi ngày tan làm tôi đều học một tiếng, cuối tuần cũng không nghỉ.',
      tip: '为了 + mục đích + 而 + hành động; trong khẩu ngữ có thể bỏ 而.'
    },
    {
      situation: 'Bạn kể về một thói quen từ nhỏ đến giờ không đổi.',
      q_zh: '有什么习惯你从小到现在都没变？',
      q_py: 'Yǒu shénme xíguàn nǐ cóng xiǎo dào xiànzài dōu méi biàn?',
      q_vn: 'Có thói quen nào từ nhỏ đến giờ bạn vẫn không thay đổi?',
      grammar: { label: '仍然 (vẫn)', any: ['仍然'] },
      need: [
        { label: 'Dùng 仍然', any: ['仍然'] },
        { label: 'Nói về bây giờ', any: ['现在', '每天', '工作'] }
      ],
      bonus: { label: 'Dùng 剩 hoặc 梦', any: ['剩', '梦'] },
      vocab: ['仍然', '剩'],
      minLen: 20,
      sample: '我从小就喜欢看书。现在工作很忙，每天剩下的时间不多，可是我仍然每天睡觉前看半个小时。',
      sample_py: 'Wǒ cóng xiǎo jiù xǐhuan kàn shū. Xiànzài gōngzuò hěn máng, měi tiān shèng xià de shíjiān bù duō, kěshì wǒ réngrán měi tiān shuìjiào qián kàn bàn ge xiǎoshí.',
      sample_vn: 'Từ nhỏ tôi đã thích đọc sách. Giờ công việc rất bận, thời gian còn lại mỗi ngày không nhiều, nhưng tôi vẫn đọc nửa tiếng trước khi ngủ mỗi ngày.',
      tip: '仍然 đứng trước động từ/phủ định: 仍然每天看, 仍然不听.'
    },
    {
      situation: 'Đồng nghiệp hỏi bạn thường làm gì vào kỳ nghỉ.',
      q_zh: '放假的时候你一般干什么？',
      q_py: 'Fàngjià de shíhou nǐ yìbān gàn shénme?',
      q_vn: 'Khi được nghỉ bạn thường làm gì?',
      grammar: { label: '干 (gàn — làm, khẩu ngữ)', any: ['干'] },
      need: [
        { label: 'Dùng 干', any: ['干'] },
        { label: 'Kể hoạt động', any: ['爬山', '看书', '睡觉', '旅游', '朋友', '老家'] }
      ],
      bonus: { label: 'Dùng 森林 / 海洋 / 老虎', any: ['森林', '海洋', '老虎', '动物'] },
      vocab: ['干', '森林', '排队'],
      minLen: 20,
      sample: '放假的时候我最不想干的事就是排队，所以我不去人多的地方。我一般和朋友去爬山，那里有很大的森林，空气特别好。',
      sample_py: 'Fàngjià de shíhou wǒ zuì bù xiǎng gàn de shì jiù shì páiduì, suǒyǐ wǒ bú qù rén duō de dìfang. Wǒ yìbān hé péngyou qù páshān, nàlǐ yǒu hěn dà de sēnlín, kōngqì tèbié hǎo.',
      sample_vn: 'Lúc được nghỉ, việc tôi ít muốn làm nhất là xếp hàng, nên tôi không đến chỗ đông người. Tôi thường đi leo núi với bạn bè, ở đó có rừng rất lớn, không khí rất trong lành.',
      tip: '干 = 做 trong khẩu ngữ: 干什么, 不想干的事.'
    }
  ]
};

// ══════════════════════════════════════════
// LUYỆN DỊCH (Việt → Trung)
// ══════════════════════════════════════════
var translateData = [
  {vi:'Tôi tưởng bài thi sẽ rất khó, không ngờ lại dễ hơn lần trước.', zh:'我以为考试会很难，没想到倒比上次容易。', py:'Wǒ yǐwéi kǎoshì huì hěn nán, méi xiǎngdào dào bǐ shàng cì róngyì.'},
  {vi:'Anh ấy vì kiếm tiền mà mỗi ngày làm việc đến mười một giờ đêm.', zh:'他为了赚钱而每天工作到晚上十一点。', py:'Tā wèile zhuàn qián ér měi tiān gōngzuò dào wǎnshang shíyī diǎn.'},
  {vi:'Bạn đang làm gì vậy? Sao lâu thế?', zh:'你在干什么呢？怎么这么久？', py:'Nǐ zài gàn shénme ne? Zěnme zhème jiǔ?'},
  {vi:'Mười năm đã trôi qua, tôi vẫn nhớ ngày hôm đó.', zh:'十年过去了，我仍然记得那一天。', py:'Shí nián guòqu le, wǒ réngrán jìde nà yì tiān.'},
  {vi:'Cô bé đó đang ôm một chú chó nhỏ.', zh:'那个小女孩抱着一只小狗。', py:'Nàge xiǎo nǚhái bào zhe yì zhī xiǎo gǒu.'},
];

// ══════════════════════════════════════════
// LUYỆN DỊCH (Trung → Việt) — nội dung KHÁC với chiều Việt→Trung ở trên
// ══════════════════════════════════════════
var translateDataRev = [
  {vi:'Thầy cô trường chúng tôi rất nghiêm khắc với học sinh, nhưng cũng rất quan tâm đến chúng tôi.', zh:'我们学校的老师对学生很严格，但是也很关心我们。', py:'Wǒmen xuéxiào de lǎoshī duì xuésheng hěn yángé, dànshì yě hěn guānxīn wǒmen.'},
  {vi:'Nhìn kìa, mây trên trời ngày càng nhiều, chúng ta mau về thôi.', zh:'你看，天上的云越来越多了，我们快回去吧。', py:'Nǐ kàn, tiān shang de yún yuè lái yuè duō le, wǒmen kuài huíqu ba.'},
  {vi:'Tôi luôn mong được nhìn xem dưới đáy đại dương trông thế nào.', zh:'我一直希望能看看海洋底下的样子。', py:'Wǒ yìzhí xīwàng néng kànkan hǎiyáng dǐxia de yàngzi.'},
  {vi:'Bức ảnh này chụp ở cổng vào công viên.', zh:'这张照片是在公园入口照的。', py:'Zhè zhāng zhàopiàn shì zài gōngyuán rùkǒu zhào de.'},
];

var listenData = {
  type: 'workbook',
  audioParts: [
    { src: '/audio/hsk4-bai-17/listen-1.mp3', from: 1, to: 5 },
    { src: '/audio/hsk4-bai-17/listen-2.mp3', from: 6, to: 12 },
    { src: '/audio/hsk4-bai-17/listen-3.mp3', from: 13, to: 22 }
  ],
  dictation: [
    {num:1, stmt:'秋季不适合去黄山。', judge:false, lines:[
      {pre:'', blank:'我觉得秋天是去黄山的最好季节', post:'，因为这时候天气不冷也不热，而且山上的树叶有很多种颜色，绿的、黄的、红的，漂亮极了。',
       py:'Wǒ juéde qiūtiān shì qù Huángshān de zuì hǎo jìjié, yīnwèi zhè shíhou tiānqì bù lěng yě bú rè, érqiě shān shang de shùyè yǒu hěn duō zhǒng yánsè, lǜ de, huáng de, hóng de, piàoliang jí le.',
       vn:'Tôi thấy mùa thu là mùa đẹp nhất để đi Hoàng Sơn, vì lúc này thời tiết không lạnh không nóng, hơn nữa lá cây trên núi có nhiều màu, xanh, vàng, đỏ, đẹp vô cùng.'}]},
    {num:2, stmt:'地图上蓝色表示海洋。', judge:true, lines:[
      {pre:'儿子，你看，地图上不同的颜色表示不同的地方，', blank:'绿色的是森林，蓝色的是海洋', post:'。这里是北京，那里是上海，你来找找我们现在在哪儿。',
       py:'Érzi, nǐ kàn, dìtú shang bùtóng de yánsè biǎoshì bùtóng de dìfang, lǜsè de shì sēnlín, lánsè de shì hǎiyáng. Zhèlǐ shì Běijīng, nàlǐ shì Shànghǎi, nǐ lái zhǎozhao wǒmen xiànzài zài nǎr.',
       vn:'Con trai, con xem, trên bản đồ màu khác nhau biểu thị nơi khác nhau, màu xanh lá là rừng, màu xanh lam là biển. Đây là Bắc Kinh, kia là Thượng Hải, con tìm xem giờ mình đang ở đâu.'}]},
    {num:3, stmt:'开车时听广播很不安全。', judge:false, lines:[
      {pre:'很多司机都喜欢开车时听广播，因为通过听广播，他们不但可以了解路上的堵车情况，', blank:'而且开车时也不会觉得太无聊', post:'。',
       py:'Hěn duō sījī dōu xǐhuan kāichē shí tīng guǎngbō, yīnwèi tōngguò tīng guǎngbō, tāmen búdàn kěyǐ liǎojiě lù shang de dǔchē qíngkuàng, érqiě kāichē shí yě bú huì juéde tài wúliáo.',
       vn:'Nhiều tài xế thích nghe đài khi lái xe, vì qua nghe đài họ không những biết tình hình tắc đường mà lúc lái xe cũng không thấy quá buồn chán.'}]},
    {num:4, stmt:'海洋里的植物很少。', judge:false, lines:[
      {pre:'和森林一样，', blank:'在海洋里也有很多种植物', post:'，它们与海洋里的动物，共同组成了一个美丽的海底世界。',
       py:'Hé sēnlín yíyàng, zài hǎiyáng li yě yǒu hěn duō zhǒng zhíwù, tāmen yǔ hǎiyáng li de dòngwù, gòngtóng zǔchéngle yí ge měilì de hǎidǐ shìjiè.',
       vn:'Giống như rừng, trong đại dương cũng có rất nhiều loài thực vật, chúng cùng với động vật biển tạo nên một thế giới đáy biển tuyệt đẹp.'}]},
    {num:5, stmt:'明天是中秋节。', judge:false, lines:[
      {pre:'', blank:'昨天是中秋节', post:'，这一天的月亮应该是一年中最大最亮的。但是让人失望的是，昨天的月亮一直在厚厚的云层后面睡觉，我们什么也看不见。',
       py:'Zuótiān shì Zhōngqiūjié, zhè yì tiān de yuèliang yīnggāi shì yì nián zhōng zuì dà zuì liàng de. Dànshì ràng rén shīwàng de shì, zuótiān de yuèliang yìzhí zài hòuhòu de yúncéng hòumian shuìjiào, wǒmen shénme yě kànbujiàn.',
       vn:'Hôm qua là Tết Trung thu, trăng ngày này đáng lẽ to nhất, sáng nhất trong năm. Nhưng đáng thất vọng là trăng hôm qua cứ ngủ sau tầng mây dày, chúng tôi chẳng nhìn thấy gì.'}]}
  ],
  mc: [
    {num:6, options:['入口很远','应该右拐','女的在问路','海洋馆很好'], ans:2, q:'根据对话，可以知道什么？',
     lines:[
       {speaker:'女', pre:'请问，', blank:'您知道海洋馆的入口在哪儿吗', post:'？', py:'Qǐngwèn, nín zhīdào hǎiyángguǎn de rùkǒu zài nǎr ma?', vn:'Xin hỏi, anh biết lối vào thuỷ cung ở đâu không?'},
       {speaker:'男', pre:'这条路直走，', blank:'大约再有两百米', post:'，你就能看到了。', py:'Zhè tiáo lù zhí zǒu, dàyuē zài yǒu liǎngbǎi mǐ, nǐ jiù néng kàndào le.', vn:'Đi thẳng đường này, khoảng hai trăm mét nữa là cô thấy.'}
     ],
     explain:'问：根据对话，可以知道什么？ "您知道…入口在哪儿吗" → C 女的在问路. B sai vì "直走" (đi thẳng).'},
    {num:7, options:['想请假','被表扬了','受到邀请了','要写计划书'], ans:3, q:'关于男的，可以知道什么？',
     lines:[
       {speaker:'女', pre:'这次文化节活动由你来负责，', blank:'一定要办得热闹点儿', post:'。', py:'Zhè cì wénhuàjié huódòng yóu nǐ lái fùzé, yídìng yào bàn de rènao diǎnr.', vn:'Hoạt động lễ hội văn hoá lần này do cậu phụ trách, nhất định phải tổ chức cho thật náo nhiệt.'},
       {speaker:'男', pre:'好，我们回去就开会讨论，', blank:'星期五之前把详细的计划书发给您', post:'。', py:'Hǎo, wǒmen huíqu jiù kāihuì tǎolùn, xīngqīwǔ zhīqián bǎ xiángxì de jìhuàshū fā gěi nín.', vn:'Vâng, chúng tôi về họp bàn ngay, trước thứ Sáu gửi bản kế hoạch chi tiết cho chị.'}
     ],
     explain:'问：关于男的，可以知道什么？ "把详细的计划书发给您" → D 要写计划书.'},
    {num:8, options:['没有精神','发烧了','适应环境','肚子饿了'], ans:0, q:'小狗怎么了？',
     lines:[
       {speaker:'男', pre:'小狗是不是生病了？毛的颜色不亮，', blank:'看上去精神也不太好', post:'。', py:'Xiǎo gǒu shì bu shì shēngbìng le? Máo de yánsè bú liàng, kàn shàngqu jīngshén yě bú tài hǎo.', vn:'Con chó nhỏ có phải bị ốm không? Lông không bóng, trông tinh thần cũng không tốt.'},
       {speaker:'女', pre:'我猜可能是它刚换了新环境，', blank:'还没有适应', post:'，熟悉了就好了。', py:'Wǒ cāi kěnéng shì tā gāng huànle xīn huánjìng, hái méiyǒu shìyìng, shúxi le jiù hǎo le.', vn:'Em đoán có lẽ nó vừa đổi môi trường mới, chưa thích nghi, quen rồi sẽ ổn.'}
     ],
     explain:'问：小狗怎么了？ "精神也不太好" → A 没有精神. C ngược nghĩa (还没有适应).'},
    {num:9, options:['地铁站','机场','公交车站','火车站'], ans:2, q:'女的现在最可能在哪儿？',
     lines:[
       {speaker:'男', pre:'', blank:'52路和407路都能到我这儿', post:'，你看看有没有这两趟车？', py:'Wǔshí\'èr lù hé sì líng qī lù dōu néng dào wǒ zhèr, nǐ kànkan yǒu méiyǒu zhè liǎng tàng chē?', vn:'Xe 52 và 407 đều đến chỗ anh, em xem có hai tuyến này không?'},
       {speaker:'女', pre:'', blank:'52路来了', post:'，我先挂了啊，一会儿见。', py:'Wǔshí\'èr lù lái le, wǒ xiān guà le a, yíhuìr jiàn.', vn:'Xe 52 đến rồi, em cúp máy đây, lát gặp.'}
     ],
     explain:'问：女的现在最可能在哪儿？ 52路, 407路 là xe buýt → C 公交车站.'},
    {num:10, options:['做生意很容易','比赛非常精彩','价格已经最低','竞争也有好处'], ans:3, q:'关于对话，下列哪个正确？',
     lines:[
       {speaker:'男', pre:'现在生意越来越不好做了，', blank:'咱们公司只能把价格再降低一些了', post:'。', py:'Xiànzài shēngyi yuè lái yuè bù hǎo zuò le, zánmen gōngsī zhǐ néng bǎ jiàgé zài jiàngdī yìxiē le.', vn:'Giờ kinh doanh ngày càng khó, công ty mình chỉ còn cách hạ giá thêm nữa.'},
       {speaker:'女', pre:'是啊，竞争压力确实是越来越大。', blank:'不过我觉得竞争对公司的发展有很大的好处', post:'，就好像一场体育比赛，有了竞争，比赛才会更精彩。', py:'Shì a, jìngzhēng yālì quèshí shì yuè lái yuè dà. Búguò wǒ juéde jìngzhēng duì gōngsī de fāzhǎn yǒu hěn dà de hǎochù, jiù hǎoxiàng yì chǎng tǐyù bǐsài, yǒule jìngzhēng, bǐsài cái huì gèng jīngcǎi.', vn:'Đúng vậy, áp lực cạnh tranh quả thật ngày càng lớn. Nhưng tôi thấy cạnh tranh có lợi lớn cho sự phát triển của công ty, giống như một trận thi đấu thể thao, có cạnh tranh trận đấu mới hấp dẫn.'}
     ],
     explain:'问：关于对话，下列哪个正确？ "竞争对公司的发展有很大的好处" → D 竞争也有好处. B chỉ là ví von.'},
    {num:11, options:['回趟家','去国外','看奶奶','准备考试'], ans:3, q:'女的暑假计划干什么？',
     lines:[
       {speaker:'男', pre:'马上就要放暑假了，我打算先回一趟家，看看我奶奶，然后去国外逛逛。', blank:'你有什么安排吗', post:'？', py:'Mǎshàng jiù yào fàng shǔjià le, wǒ dǎsuàn xiān huí yí tàng jiā, kànkan wǒ nǎinai, ránhòu qù guówài guàngguang. Nǐ yǒu shénme ānpái ma?', vn:'Sắp nghỉ hè rồi, tôi định về nhà một chuyến thăm bà, rồi đi nước ngoài chơi. Cậu có kế hoạch gì không?'},
       {speaker:'女', pre:'这个暑假你倒轻松，真羡慕你啊！', blank:'我计划在学校准备研究生考试', post:'。', py:'Zhège shǔjià nǐ dào qīngsōng, zhēn xiànmù nǐ a! Wǒ jìhuà zài xuéxiào zhǔnbèi yánjiūshēng kǎoshì.', vn:'Hè này cậu thảnh thơi thật, ngưỡng mộ quá! Tôi định ở trường ôn thi cao học.'}
     ],
     explain:'问：女的暑假计划干什么？ "在学校准备研究生考试" → D 准备考试. A, B, C là kế hoạch của người nam.'},
    {num:12, options:['电影票免费','票还没买','女的下午有事','电影很精彩'], ans:1, q:'根据对话，下列哪个正确？',
     lines:[
       {speaker:'男', pre:'我明天下午要去大使馆取签证，', blank:'电影票最好买五六点的', post:'。', py:'Wǒ míngtiān xiàwǔ yào qù dàshǐguǎn qǔ qiānzhèng, diànyǐngpiào zuì hǎo mǎi wǔ-liù diǎn de.', vn:'Chiều mai anh phải đến đại sứ quán lấy visa, vé xem phim tốt nhất mua suất năm sáu giờ.'},
       {speaker:'女', pre:'我刚上网看了一下，五点的已经卖光了，', blank:'只剩下六点半的了', post:'，我们看这个时间的怎么样？', py:'Wǒ gāng shàngwǎng kànle yíxià, wǔ diǎn de yǐjīng màiguāng le, zhǐ shèngxià liù diǎn bàn de le, wǒmen kàn zhège shíjiān de zěnmeyàng?', vn:'Em vừa lên mạng xem, suất năm giờ bán hết rồi, chỉ còn suất sáu giờ rưỡi, mình xem suất này nhé?'}
     ],
     explain:'问：根据对话，下列哪个正确？ Họ đang bàn mua vé suất nào → B 票还没买. C sai: người bận chiều mai là người nam.'},
    {num:13, options:['喜欢照相','五岁了','有个哥哥','个子不高'], ans:2, q:'关于男的，下列哪个正确？',
     lines:[
       {speaker:'女', pre:'我猜', blank:'照片中间这个男孩儿是你', post:'，对不对？', py:'Wǒ cāi zhàopiàn zhōngjiān zhège nánháir shì nǐ, duì bu duì?', vn:'Em đoán cậu bé ở giữa bức ảnh là anh, đúng không?'},
       {speaker:'男', pre:'对，这是我五岁时照的照片。', blank:'左边这个是我哥哥', post:'。', py:'Duì, zhè shì wǒ wǔ suì shí zhào de zhàopiàn. Zuǒbian zhège shì wǒ gēge.', vn:'Đúng, đây là ảnh chụp lúc anh năm tuổi. Người bên trái là anh trai anh.'},
       {speaker:'女', pre:'你们俩长得真像，', blank:'个子也差不多', post:'。', py:'Nǐmen liǎ zhǎng de zhēn xiàng, gèzi yě chàbuduō.', vn:'Hai anh em giống nhau thật, chiều cao cũng tương đương.'},
       {speaker:'男', pre:'是，', blank:'大家都这么说', post:'。', py:'Shì, dàjiā dōu zhème shuō.', vn:'Ừ, mọi người đều nói vậy.'}
     ],
     explain:'问：关于男的，下列哪个正确？ "左边这个是我哥哥" → C 有个哥哥. B sai: ảnh chụp lúc 5 tuổi, không phải hiện tại.'},
    {num:14, options:['公园','餐厅','超市','宾馆'], ans:0, q:'他们在哪儿？',
     lines:[
       {speaker:'男', pre:'', blank:'这里的景色确实很不错', post:'。', py:'Zhèlǐ de jǐngsè quèshí hěn búcuò.', vn:'Cảnh ở đây quả thật rất đẹp.'},
       {speaker:'女', pre:'那当然，', blank:'这是我最喜欢的一个森林公园', post:'。', py:'Nà dāngrán, zhè shì wǒ zuì xǐhuan de yí ge sēnlín gōngyuán.', vn:'Đương nhiên rồi, đây là công viên rừng em thích nhất.'},
       {speaker:'男', pre:'阳光好，空气新鲜，', blank:'来这儿散步真舒服', post:'。', py:'Yángguāng hǎo, kōngqì xīnxiān, lái zhèr sànbù zhēn shūfu.', vn:'Nắng đẹp, không khí trong lành, đến đây đi dạo thật dễ chịu.'},
       {speaker:'女', pre:'既然你喜欢，', blank:'以后我们可以常来', post:'。', py:'Jìrán nǐ xǐhuan, yǐhòu wǒmen kěyǐ cháng lái.', vn:'Anh đã thích thì sau này mình có thể đến thường xuyên.'}
     ],
     explain:'问：他们在哪儿？ "森林公园" → A 公园.'},
    {num:15, options:['下雨了','在下雪','很暖和','刮风了'], ans:1, q:'外面天气怎么样？',
     lines:[
       {speaker:'女', pre:'早，', blank:'我看外面下雪了', post:'，很冷吧？', py:'Zǎo, wǒ kàn wàimiàn xiàxuě le, hěn lěng ba?', vn:'Chào buổi sáng, em thấy ngoài trời có tuyết, lạnh lắm nhỉ?'},
       {speaker:'男', pre:'还行，', blank:'不是太冷', post:'。', py:'Hái xíng, bú shì tài lěng.', vn:'Cũng được, không lạnh lắm.'},
       {speaker:'女', pre:'我把空调打开了，', blank:'一会儿就暖和了', post:'。', py:'Wǒ bǎ kōngtiáo dǎkāi le, yíhuìr jiù nuǎnhuo le.', vn:'Em bật điều hoà rồi, lát nữa là ấm.'},
       {speaker:'男', pre:'其实不用开空调，我是走路过来的，', blank:'走得都有点儿热了', post:'。', py:'Qíshí búyòng kāi kōngtiáo, wǒ shì zǒulù guòlai de, zǒu de dōu yǒudiǎnr rè le.', vn:'Thực ra không cần bật điều hoà, anh đi bộ đến, đi đến hơi nóng rồi.'}
     ],
     explain:'问：外面天气怎么样？ "外面下雪了" → B 在下雪. C sai: ấm là do bật điều hoà/đi bộ, không phải thời tiết.'},
    {num:16, options:['地球大小','海水颜色','节约用水','空气污染'], ans:2, q:'女的对什么感到奇怪？',
     lines:[
       {speaker:'女', pre:'叔叔，', blank:'为什么说地球是蓝色的', post:'？', py:'Shūshu, wèishénme shuō dìqiú shì lánsè de?', vn:'Chú ơi, vì sao nói Trái Đất màu xanh lam?'},
       {speaker:'男', pre:'因为地球上百分之七十的地方都是海洋，', blank:'而海水是蓝色的', post:'。', py:'Yīnwèi dìqiú shang bǎi fēn zhī qīshí de dìfang dōu shì hǎiyáng, ér hǎishuǐ shì lánsè de.', vn:'Vì 70% bề mặt Trái Đất là đại dương, mà nước biển màu xanh lam.'},
       {speaker:'女', pre:'既然地球上有这么多的水，', blank:'为什么老师还让我们节约用水', post:'？', py:'Jìrán dìqiú shang yǒu zhème duō de shuǐ, wèishénme lǎoshī hái ràng wǒmen jiéyuē yòng shuǐ?', vn:'Trái Đất nhiều nước như vậy, sao cô giáo vẫn bảo chúng cháu tiết kiệm nước?'},
       {speaker:'男', pre:'因为海水是不能直接喝的，', blank:'人可以用的水实际上非常少', post:'。', py:'Yīnwèi hǎishuǐ shì bù néng zhíjiē hē de, rén kěyǐ yòng de shuǐ shíjìshang fēicháng shǎo.', vn:'Vì nước biển không uống trực tiếp được, nước con người dùng được thực ra rất ít.'}
     ],
     explain:'问：女的对什么感到奇怪？ "为什么老师还让我们节约用水" → C 节约用水.'},
    {num:17, options:['害怕失败','还没输过','不太会打','没有男的好'], ans:1, q:'小王的网球打得怎么样？',
     lines:[
       {speaker:'男', pre:'你换球鞋干什么啊？', blank:'又要出去啊', post:'？', py:'Nǐ huàn qiúxié gàn shénme a? Yòu yào chūqu a?', vn:'Em thay giày thể thao làm gì? Lại ra ngoài à?'},
       {speaker:'女', pre:'去打网球。我约了小王，', blank:'他打网球很厉害', post:'，你敢和他打吗？', py:'Qù dǎ wǎngqiú. Wǒ yuēle Xiǎo Wáng, tā dǎ wǎngqiú hěn lìhai, nǐ gǎn hé tā dǎ ma?', vn:'Đi chơi tennis. Em hẹn Tiểu Vương, cậu ấy chơi tennis giỏi lắm, anh dám đấu với cậu ấy không?'},
       {speaker:'男', pre:'当然敢。虽然你们和他打，', blank:'他从来没输过', post:'，可我倒不怕他。', py:'Dāngrán gǎn. Suīrán nǐmen hé tā dǎ, tā cónglái méi shūguo, kě wǒ dào bú pà tā.', vn:'Đương nhiên dám. Tuy các em đấu với cậu ấy chưa bao giờ thắng, nhưng anh không sợ.'},
       {speaker:'女', pre:'那一起去吧！', blank:'看看你到底能不能赢', post:'。', py:'Nà yìqǐ qù ba! Kànkan nǐ dàodǐ néng bu néng yíng.', vn:'Vậy đi cùng nhé! Xem anh rốt cuộc có thắng nổi không.'}
     ],
     explain:'问：小王的网球打得怎么样？ "他从来没输过" → B 还没输过.'},
    {num:18, options:['植物园','卧室','院子里','南方'], ans:2, q:'女的想把花儿放在哪儿？',
     lines:[
       {speaker:'男', pre:'奇怪，这花儿才买来几天，', blank:'怎么叶子就掉了', post:'？', py:'Qíguài, zhè huār cái mǎilái jǐ tiān, zěnme yèzi jiù diào le?', vn:'Lạ thật, hoa này mới mua mấy hôm, sao lá đã rụng?'},
       {speaker:'女', pre:'这种花儿在南方很常见，需要阳光。', blank:'你是不是一直把它放在阳光不好的地方了', post:'？', py:'Zhè zhǒng huār zài nánfāng hěn chángjiàn, xūyào yángguāng. Nǐ shì bu shì yìzhí bǎ tā fàng zài yángguāng bù hǎo de dìfang le?', vn:'Loại hoa này ở miền Nam rất phổ biến, cần ánh nắng. Có phải anh cứ để nó ở chỗ thiếu nắng không?'},
       {speaker:'男', pre:'是啊，', blank:'就放在卧室里了', post:'。', py:'Shì a, jiù fàng zài wòshì li le.', vn:'Ừ, để trong phòng ngủ.'},
       {speaker:'女', pre:'这种植物喜欢阳光，光不好很容易掉叶子。', blank:'咱们把它搬到院子里', post:'，可能会好些。', py:'Zhè zhǒng zhíwù xǐhuan yángguāng, guāng bù hǎo hěn róngyì diào yèzi. Zánmen bǎ tā bāndào yuànzi li, kěnéng huì hǎo xiē.', vn:'Loại cây này ưa nắng, thiếu sáng rất dễ rụng lá. Mình chuyển nó ra sân, có thể sẽ đỡ hơn.'}
     ],
     explain:'问：女的想把花儿放在哪儿？ "把它搬到院子里" → C 院子里. B 卧室 là chỗ hiện tại.'},
    {num:19, options:['植物学','医学','历史学','动物学'], ans:3, q:'王教授研究的是什么专业？',
     lines:[
       {speaker:'旁白', pre:'各位观众，大家晚上好。欢迎大家在星期六晚上，准时收看我们的《人与自然》节目。', blank:'在今天的节目里，我们主要向大家介绍亚洲虎', post:'。', py:'Gèwèi guānzhòng, dàjiā wǎnshang hǎo. Huānyíng dàjiā zài xīngqīliù wǎnshang, zhǔnshí shōukàn wǒmen de «Rén yǔ Zìrán» jiémù. Zài jīntiān de jiémù li, wǒmen zhǔyào xiàng dàjiā jièshào Yàzhōu hǔ.', vn:'Kính chào quý khán giả. Hoan nghênh quý vị đón xem đúng giờ chương trình «Con người và Thiên nhiên» tối thứ Bảy. Trong chương trình hôm nay, chúng tôi chủ yếu giới thiệu về hổ châu Á.'},
       {speaker:'旁白', pre:'今天我们还请来了', blank:'国内著名的动物学家王教授', post:'来给我们介绍这方面的知识。', py:'Jīntiān wǒmen hái qǐngláile guónèi zhùmíng de dòngwùxuéjiā Wáng jiàoshòu lái gěi wǒmen jièshào zhè fāngmiàn de zhīshi.', vn:'Hôm nay chúng tôi còn mời giáo sư Vương, nhà động vật học nổi tiếng trong nước, đến giới thiệu kiến thức về lĩnh vực này.'}
     ],
     explain:'问：王教授研究的是什么专业？ "动物学家王教授" → D 动物学.'},
    {num:20, options:['自然','节目','老虎','亚洲'], ans:2, q:'今天的节目主要介绍什么？',
     lines:[
       {speaker:'旁白', pre:'（同一段话）在今天的节目里，', blank:'我们主要向大家介绍亚洲虎', post:'。', py:'(Tóng yí duàn huà) Zài jīntiān de jiémù li, wǒmen zhǔyào xiàng dàjiā jièshào Yàzhōu hǔ.', vn:'(Cùng đoạn văn) Trong chương trình hôm nay, chúng tôi chủ yếu giới thiệu về hổ châu Á.'}
     ],
     explain:'问：今天的节目主要介绍什么？ "亚洲虎" = hổ châu Á → C 老虎. D 亚洲 chỉ là nơi sống của hổ.'},
    {num:21, options:['寒假','暑假','每天中午','每月15号'], ans:1, q:'什么时候参观人数较多？',
     lines:[
       {speaker:'旁白', pre:'', blank:'每年七八月份，也就是放暑假的时候', post:'，会有大量的游客来这儿参观，最多的时候会比平时多出三四倍。', py:'Měi nián qī-bā yuèfèn, yě jiù shì fàng shǔjià de shíhou, huì yǒu dàliàng de yóukè lái zhèr cānguān, zuì duō de shíhou huì bǐ píngshí duōchū sān-sì bèi.', vn:'Hằng năm vào tháng bảy, tháng tám, tức là kỳ nghỉ hè, sẽ có lượng lớn du khách đến tham quan, lúc đông nhất nhiều gấp ba bốn lần ngày thường.'},
       {speaker:'旁白', pre:'为了使参观能顺利进行，保证游客的安全，参观的人数如果超过一定的数量，', blank:'那我们会暂时关门', post:'，不让太多的游客进入。', py:'Wèile shǐ cānguān néng shùnlì jìnxíng, bǎozhèng yóukè de ānquán, cānguān de rénshù rúguǒ chāoguò yídìng de shùliàng, nà wǒmen huì zànshí guānmén, bú ràng tài duō de yóukè jìnrù.', vn:'Để việc tham quan diễn ra thuận lợi, đảm bảo an toàn cho du khách, nếu số người tham quan vượt quá một số lượng nhất định, chúng tôi sẽ tạm thời đóng cửa, không cho quá nhiều du khách vào.'}
     ],
     explain:'问：什么时候参观人数较多？ "七八月份，也就是放暑假的时候" → B 暑假.'},
    {num:22, options:['天气太热','地方太小','提前下班','保证安全'], ans:3, q:'为什么不让太多游客进入？',
     lines:[
       {speaker:'旁白', pre:'（同一段话）为了使参观能顺利进行，', blank:'保证游客的安全', post:'，…我们会暂时关门，不让太多的游客进入。', py:'(Tóng yí duàn huà) Wèile shǐ cānguān néng shùnlì jìnxíng, bǎozhèng yóukè de ānquán, … wǒmen huì zànshí guānmén, bú ràng tài duō de yóukè jìnrù.', vn:'(Cùng đoạn văn) Để tham quan thuận lợi, đảm bảo an toàn cho du khách, … chúng tôi sẽ tạm đóng cửa, không cho quá nhiều du khách vào.'}
     ],
     explain:'问：为什么不让太多游客进入？ "保证游客的安全" → D 保证安全.'}
  ]
};

// ==== trucQuanData — tools/truc-quan/gan.js từ tools/truc-quan/hsk4/bai-17.json (đừng sửa tay) ====
var trucQuanData = {"khoiDong":{"de":"Nhìn ảnh, chạm một ảnh rồi chạm từ mới hợp với ảnh đó.","goiY":"chọn từ mới đúng cho mỗi ảnh","nhanTen":"Từ mới","khen":"🎉 Đúng hết! Em đã nhớ từ mới bài 17 rồi.","mon":[{"src":"/images/hsk4v3/bai-13/anh/rung.webp","w":720,"h":540,"chu":"","ten":"森林","py":"sēnlín","vn":"rừng rậm","giai":"Rừng cây cao vút đầu xuân — 森林 sēnlín; trong rừng cây cối 竞争 (cạnh tranh) giành ánh nắng, không khí và nước."},{"src":"/images/truc-quan/hsk4/bai-17/may.webp","w":720,"h":540,"chu":"","ten":"云","py":"yún","vn":"mây","giai":"Những đám mây trắng bồng bềnh trên trời xanh — 云 yún. Tiểu Hạ nhìn mây đoán: 今天肯定有大雨。"},{"src":"/images/hsk4v3/bai-13/anh/ho.webp","w":720,"h":540,"chu":"","ten":"老虎","py":"lǎohǔ","vn":"hổ, cọp","giai":"Con hổ vằn đang bước tới — 老虎 lǎohǔ, một trong những con vật ở vườn thú Bắc Kinh."},{"src":"/images/truc-quan/hsk4/bai-17/dai-duong.webp","w":520,"h":390,"chu":"","ten":"海洋","py":"hǎiyáng","vn":"biển, đại dương","giai":"Rạn san hô và đàn cá dưới đáy biển — 海洋 hǎiyáng; 海底世界: thế giới đáy biển."}]},"capTu":[{"anh":[{"src":"/images/hsk4v3/bai-13/anh/rung.webp","w":720,"h":540,"chu":"森林"}],"tu":[{"i":19,"zh":"森林","py":"sēnlín","pos":"Danh từ","vn":"rừng rậm","hv":"sâm lâm","cum":[{"zh":"保护森林","py":"bǎohù sēnlín","vn":"bảo vệ rừng"},{"zh":"森林里的植物","py":"sēnlín li de zhíwù","vn":"cây cối trong rừng"}],"vd":[{"zh":"森林里的各种植物之间也有竞争。","py":"Sēnlín li de gè zhǒng zhíwù zhījiān yě yǒu jìngzhēng.","vn":"Giữa các loài cây trong rừng cũng có cạnh tranh."},{"zh":"森林里有许多植物和动物。","py":"Sēnlín lǐ yǒu xǔduō zhíwù hé dòngwù.","vn":"Trong rừng có rất nhiều thực vật và động vật."}]},{"i":20,"zh":"剩","py":"shèng","pos":"Động từ","vn":"còn lại, thừa","hv":"thặng","cum":[{"zh":"剩下的","py":"shèng xià de","vn":"phần còn lại"},{"zh":"就剩十几页了","py":"jiù shèng shí jǐ yè le","vn":"chỉ còn hơn chục trang"}],"vd":[{"zh":"昨天的菜剩了不少，今天中午热一热再吃吧。","py":"Zuótiān de cài shèngle bù shǎo, jīntiān zhōngwǔ rè yi rè zài chī ba.","vn":"Đồ ăn hôm qua còn thừa nhiều, trưa nay hâm lại ăn nhé."},{"zh":"这本小说就剩十几页了，我想看看最后到底怎么样了。","py":"Zhè běn xiǎoshuō jiù shèng shí jǐ yè le, wǒ xiǎng kànkan zuìhòu dàodǐ zěnmeyàng le.","vn":"Cuốn tiểu thuyết này chỉ còn hơn chục trang, tôi muốn xem rốt cuộc kết thúc thế nào."}]}]},{"anh":[{"src":"/images/truc-quan/hsk4/bai-17/may.webp","w":720,"h":540,"chu":"天上的云"}],"tu":[{"i":2,"zh":"云","py":"yún","pos":"Danh từ","vn":"mây","hv":"vân","cum":[{"zh":"天上的云","py":"tiān shàng de yún","vn":"mây trên trời"},{"zh":"一朵白云","py":"yī duo bái yún","vn":"một đám mây trắng"}],"vd":[{"zh":"你看天上的云，今天肯定有大雨。","py":"Nǐ kàn tiānshang de yún, jīntiān kěndìng yǒu dà yǔ.","vn":"Bạn xem mây trên trời kìa, hôm nay chắc chắn có mưa to."},{"zh":"天上的云越来越多，恐怕要下雨了。","py":"Tiānshang de yún yuèláiyuè duō, kǒngpà yào xiàyǔ le.","vn":"Mây trên trời mỗi lúc một nhiều, e là sắp mưa rồi."}]},{"i":0,"zh":"凉快","py":"liángkuai","pos":"Tính từ","vn":"mát mẻ","hv":"lương khoái","cum":[{"zh":"凉快多了","py":"liángkuai duō le","vn":"mát hơn nhiều"},{"zh":"越来越凉快","py":"yuè lái yuè liángkuai","vn":"ngày càng mát"}],"vd":[{"zh":"夏天去郊区住几天，那儿比城市凉快多了。","py":"Xiàtiān qù jiāoqū zhù jǐ tiān, nàr bǐ chéngshì liángkuai duō le.","vn":"Mùa hè ra ngoại ô ở vài ngày, ở đó mát hơn thành phố nhiều."},{"zh":"最近天气越来越凉快了，风一刮，草地上就会有一层厚厚的黄叶，看来秋天已经到了。","py":"Zuìjìn tiānqì yuè lái yuè liángkuai le, fēng yì guā, cǎodì shang jiù huì yǒu yì céng hòuhòu de huángyè, kànlái qiūtiān yǐjīng dào le.","vn":"Dạo này thời tiết ngày càng mát, gió vừa thổi, trên bãi cỏ đã có một lớp lá vàng dày, xem ra mùa thu đã đến."}]}]},{"anh":[{"src":"/images/hsk4v3/bai-13/anh/ho.webp","w":720,"h":540,"chu":"老虎"}],"tu":[{"i":13,"zh":"老虎","py":"lǎohǔ","pos":"Danh từ","vn":"hổ, cọp","hv":"lão hổ","cum":[{"zh":"一只老虎","py":"yì zhī lǎohǔ","vn":"một con hổ"},{"zh":"老虎和熊猫","py":"lǎohǔ hé xióngmāo","vn":"hổ và gấu trúc"}],"vd":[{"zh":"老虎是森林里最厉害的动物之一。","py":"Lǎohǔ shì sēnlín li zuì lìhai de dòngwù zhī yī.","vn":"Hổ là một trong những động vật lợi hại nhất trong rừng."},{"zh":"我第一次在动物园看到老虎的时候，吃惊极了。","py":"Wǒ dì yí cì zài dòngwùyuán kàndào lǎohǔ de shíhou, chījīng jí le.","vn":"Lần đầu thấy hổ ở vườn thú, tôi kinh ngạc vô cùng."}]},{"i":11,"zh":"趟","py":"tàng","pos":"Lượng từ","vn":"lần, chuyến (số lần đi lại)","hv":"thảng","cum":[{"zh":"去一趟","py":"qù yí tàng","vn":"đi một chuyến"},{"zh":"回一趟家","py":"huí yí tàng jiā","vn":"về nhà một chuyến"}],"vd":[{"zh":"我要出趟差，你能帮我照顾一下我的小狗吗？","py":"Wǒ yào chū tàng chāi, nǐ néng bāng wǒ zhàogù yíxià wǒ de xiǎo gǒu ma?","vn":"Tôi phải đi công tác một chuyến, bạn giúp tôi chăm con chó nhỏ được không?"},{"zh":"上个月我去了趟北京动物园，那里约有500种动物。","py":"Shàng ge yuè wǒ qùle tàng Běijīng Dòngwùyuán, nàli yuē yǒu wǔbǎi zhǒng dòngwù.","vn":"Tháng trước tôi đi một chuyến sở thú Bắc Kinh, ở đó có khoảng 500 loài động vật."}]}]},{"anh":[{"src":"/images/truc-quan/hsk4/bai-17/dai-duong.webp","w":520,"h":390,"chu":"海底"}],"tu":[{"i":22,"zh":"海洋","py":"hǎiyáng","pos":"Danh từ","vn":"biển, đại dương","hv":"hải dương","cum":[{"zh":"蓝色的海洋","py":"lán sè de hǎiyáng","vn":"đại dương xanh"},{"zh":"海洋底部","py":"hǎiyáng dǐ bù","vn":"đáy đại dương"}],"vd":[{"zh":"海洋跟我们的生活有什么关系？","py":"Hǎiyáng gēn wǒmen de shēnghuó yǒu shénme guānxi?","vn":"Đại dương có quan hệ gì với cuộc sống của chúng ta?"},{"zh":"为了保护海洋，我们应该少用塑料袋。","py":"Wèile bǎohù hǎiyáng, wǒmen yīnggāi shǎo yòng sùliàodài.","vn":"Để bảo vệ biển, chúng ta nên dùng ít túi ni lông."}]},{"i":23,"zh":"底","py":"dǐ","pos":"Danh từ","vn":"đáy","hv":"để","cum":[{"zh":"海底","py":"hǎi dǐ","vn":"đáy biển"},{"zh":"桌子底下","py":"zhuōzi dǐ xià","vn":"dưới gầm bàn"}],"vd":[{"zh":"钥匙可能掉到沙发底下了，你找找看。","py":"Yàoshi kěnéng diàodào shāfā dǐxia le, nǐ zhǎozhao kàn.","vn":"Chìa khóa có thể rơi xuống dưới gầm sofa, bạn tìm thử xem."},{"zh":"在美丽的海底世界里，生活着各种各样的植物和动物。","py":"Zài měilì de hǎidǐ shìjiè li, shēnghuózhe gè zhǒng gè yàng de zhíwù hé dòngwù.","vn":"Trong thế giới đáy biển xinh đẹp, sinh sống đủ loại thực vật và động vật."}]}]},{"anh":[{"src":"/images/truc-quan/hsk4/bai-17/nang-tien-ca.webp","w":720,"h":540,"chu":"美人鱼"}],"tu":[{"i":24,"zh":"美人鱼","py":"Měirényú","pos":"Danh từ","vn":"người cá","hv":"Mỹ Nhân Ngư","cum":[{"zh":"美人鱼的故事","py":"Měirényú de gùshi","vn":"câu chuyện nàng tiên cá"},{"zh":"听过美人鱼","py":"tīng guo Měirényú","vn":"từng nghe nàng tiên cá"}],"vd":[{"zh":"我们小时候都听过美人鱼的故事。","py":"Wǒmen xiǎoshíhou dōu tīngguo Měirényú de gùshi.","vn":"Hồi nhỏ chúng ta đều nghe chuyện Người cá."},{"zh":"小时候，妈妈经常给我讲美人鱼的故事。","py":"Xiǎoshíhou, māma jīngcháng gěi wǒ jiǎng měirényú de gùshi.","vn":"Hồi nhỏ, mẹ thường kể cho tôi nghe chuyện nàng tiên cá."}]},{"i":28,"zh":"梦","py":"mèng","pos":"Danh từ","vn":"giấc mơ","hv":"mộng","cum":[{"zh":"做了一个梦","py":"zuò le yí gè mèng","vn":"nằm mơ một giấc"},{"zh":"像在梦里一样","py":"xiàng zài mèng li yíyàng","vn":"như trong mơ"}],"vd":[{"zh":"美极了，就像在梦里一样。","py":"Měi jíle, jiù xiàng zài mèng li yíyàng.","vn":"Đẹp vô cùng, như trong mơ vậy."},{"zh":"昨晚我做了一个奇怪的梦，梦见自己在海底跟鱼说话。","py":"Zuó wǎn wǒ zuòle yí ge qíguài de mèng, mèngjiàn zìjǐ zài hǎidǐ gēn yú shuō huà.","vn":"Tối qua tôi mơ một giấc mơ kỳ lạ, mơ thấy mình nói chuyện với cá dưới đáy biển."}]}]},{"anh":[{"src":"/images/truc-quan/hsk1v3/bai-9/cho-con.webp","w":720,"h":540,"chu":"小狗的毛"}],"tu":[{"i":6,"zh":"毛","py":"máo","pos":"Danh từ","vn":"lông","hv":"mao","cum":[{"zh":"毛很漂亮","py":"máo hěn piàoliang","vn":"lông rất đẹp"},{"zh":"狗毛","py":"gǒu máo","vn":"lông chó"}],"vd":[{"zh":"这只猫的毛又白又长，摸起来很舒服。","py":"Zhè zhī māo de máo yòu bái yòu cháng, mō qilai hěn shūfu.","vn":"Lông con mèo này vừa trắng vừa dài, sờ vào rất thích."},{"zh":"这只小狗的毛又短又干净。","py":"Zhè zhī xiǎogǒu de máo yòu duǎn yòu gānjìng.","vn":"Lông con chó nhỏ này vừa ngắn vừa sạch."}]},{"i":7,"zh":"抱","py":"bào","pos":"Động từ","vn":"bế, bồng, ôm","hv":"bão","cum":[{"zh":"抱一抱它","py":"bào yí bào tā","vn":"ôm nó một cái"},{"zh":"抱着孩子","py":"bào zhe háizi","vn":"bế đứa bé"}],"vd":[{"zh":"每次见了都想抱一抱它。","py":"Měi cì jiànle dōu xiǎng bào yi bào tā.","vn":"Lần nào gặp cũng muốn ôm nó."},{"zh":"妈妈抱着孩子，一边走一边给他讲故事。","py":"Māma bàozhe háizi, yìbiān zǒu yìbiān gěi tā jiǎng gùshi.","vn":"Mẹ bế con, vừa đi vừa kể chuyện cho bé."}]}]},{"anh":[{"src":"/images/truc-quan/hsk5/bai-1/micro-dai.webp","w":720,"h":540,"chu":"广播"}],"tu":[{"i":3,"zh":"广播","py":"guǎngbō","pos":"Danh từ","vn":"chương trình phát thanh/truyền hình","hv":"quảng bá","cum":[{"zh":"听广播","py":"tīng guǎngbō","vn":"nghe đài"},{"zh":"广播里说","py":"guǎngbō li shuō","vn":"trên đài nói"}],"vd":[{"zh":"爷爷每天早上都一边喝茶一边听广播。","py":"Yéye měi tiān zǎoshang dōu yìbiān hē chá yìbiān tīng guǎngbō.","vn":"Ông ngày nào cũng vừa uống trà vừa nghe đài vào buổi sáng."},{"zh":"刚才听广播说明天可能会下大雨，足球比赛恐怕要推迟了。","py":"Gāngcái tīng guǎngbō shuō míngtiān kěnéng huì xià dà yǔ, zúqiú bǐsài kǒngpà yào tuīchí le.","vn":"Vừa nghe đài nói mai có thể mưa to, trận bóng e là phải hoãn."}]},{"i":5,"zh":"倒","py":"dào","pos":"Phó từ","vn":"nhưng, lại (chỉ sự tương phản)","hv":"đảo","cum":[{"zh":"倒是一个好主意","py":"dào shì yí gè hǎo zhǔyi","vn":"lại là ý hay đấy"},{"zh":"倒比骑车还慢","py":"dào bǐ qí chē hái màn","vn":"lại còn chậm hơn đạp xe"}],"vd":[{"zh":"麻烦你给我倒杯咖啡吧，困死我了。","py":"Máfan nǐ gěi wǒ dào bēi kāfēi ba, kùn sǐ wǒ le.","vn":"Làm phiền rót cho tôi cốc cà phê, tôi buồn ngủ chết mất."},{"zh":"去长城倒是一个好主意，那我们明天去吧。","py":"Qù Chángchéng dào shì yí ge hǎo zhǔyi, nà wǒmen míngtiān qù ba.","vn":"Đi Trường Thành thì đúng là ý hay, vậy mai chúng ta đi nhé."}]}]},{"anh":[],"tu":[{"i":4,"zh":"照","py":"zhào","pos":"Động từ","vn":"chụp (ảnh); chiếu","hv":"chiếu","cum":[{"zh":"照照片","py":"zhào zhàopiàn","vn":"chụp ảnh"},{"zh":"多照点儿","py":"duō zhào diǎn ér","vn":"chụp thêm chút"}],"vd":[{"zh":"真可惜，我还想多照点儿香山的照片呢。","py":"Zhēn kěxī, wǒ hái xiǎng duō zhào diǎnr Xiāng Shān de zhàopiàn ne.","vn":"Tiếc thật, tôi còn muốn chụp thêm ảnh Hương Sơn."},{"zh":"熊猫们也变得特别活泼，我还给它们照了不少照片呢。","py":"Xióngmāomen yě biànde tèbié huópō, wǒ hái gěi tāmen zhàole bù shǎo zhàopiàn ne.","vn":"Gấu trúc cũng trở nên rất hoạt bát, tôi còn chụp cho chúng khá nhiều ảnh."}]},{"i":12,"zh":"放暑假","py":"fàng shǔjià","pos":"Cụm động từ","vn":"nghỉ hè","hv":"phóng thử giá","cum":[{"zh":"放暑假","py":"fàng shǔjià","vn":"nghỉ hè"},{"zh":"去年放暑假的时候","py":"qùnián fàng shǔjià de shíhou","vn":"hồi nghỉ hè năm ngoái"}],"vd":[{"zh":"马上就要放暑假了，你有什么安排吗？","py":"Mǎshàng jiù yào fàng shǔjià le, nǐ yǒu shénme ānpái ma?","vn":"Sắp nghỉ hè rồi, bạn có sắp xếp gì không?"},{"zh":"去年放暑假的时候，我也去过一次，我在那儿看了马、熊猫、老虎等动物。","py":"Qùnián fàng shǔjià de shíhou, wǒ yě qùguo yí cì, wǒ zài nàr kànle mǎ, xióngmāo, lǎohǔ děng dòngwù.","vn":"Nghỉ hè năm ngoái tôi cũng đi một lần, ở đó tôi xem ngựa, gấu trúc, hổ và các động vật khác."}]}]},{"anh":[],"tu":[{"i":16,"zh":"活泼","py":"huópō","pos":"Tính từ","vn":"hoạt bát, nhanh nhẹn","hv":"hoạt bát","cum":[{"zh":"性格活泼","py":"xìnggé huópō","vn":"tính cách hoạt bát"},{"zh":"活泼可爱","py":"huópō kě'ài","vn":"hoạt bát đáng yêu"}],"vd":[{"zh":"七岁左右的儿童普遍活泼好动，坐不住。","py":"Qī suì zuǒyòu de értóng pǔbiàn huópō hào dòng, zuòbuzhù.","vn":"Trẻ khoảng bảy tuổi thường hoạt bát hiếu động, không ngồi yên."},{"zh":"A：小李，我给你介绍个女朋友吧，说说你有什么条件。B：我，我喜欢活泼可爱的女孩子。","py":"A: Xiǎo Lǐ, wǒ gěi nǐ jièshào ge nǚ péngyou ba, shuōshuo nǐ yǒu shénme tiáojiàn. B: Wǒ, wǒ xǐhuan huópō kě'ài de nǚ háizi.","vn":"A: Tiểu Lý, tôi giới thiệu bạn gái cho cậu nhé, nói xem cậu có điều kiện gì. B: Tôi, tôi thích cô gái hoạt bát đáng yêu."}]},{"i":1,"zh":"热闹","py":"rènao","pos":"Tính từ","vn":"náo nhiệt","hv":"nhiệt náo","cum":[{"zh":"特别热闹","py":"tèbié rènao","vn":"cực kỳ náo nhiệt"},{"zh":"热闹极了","py":"rènao jí le","vn":"náo nhiệt vô cùng"}],"vd":[{"zh":"入口处排队的人很多，动物园里热闹极了。","py":"Rùkǒu chù pái duì de rén hěn duō, dòngwùyuán li rènao jíle.","vn":"Ở cổng vào rất nhiều người xếp hàng, trong sở thú náo nhiệt vô cùng."},{"zh":"A：你经常参加学校举办的舞会吗？B：不，我从来没参加过，我不太喜欢热闹。","py":"A: Nǐ jīngcháng cānjiā xuéxiào jǔbàn de wǔhuì ma? B: Bù, wǒ cónglái méi cānjiāguo, wǒ bú tài xǐhuan rènao.","vn":"A: Bạn hay dự vũ hội trường tổ chức không? B: Không, tôi chưa từng dự, tôi không thích náo nhiệt lắm."}]}]},{"anh":[],"tu":[{"i":15,"zh":"排队","py":"pái duì","pos":"Động từ","vn":"xếp hàng","hv":"bài đội","cum":[{"zh":"排队买票","py":"pái duì mǎi piào","vn":"xếp hàng mua vé"},{"zh":"排队的人很多","py":"pái duì de rén hěn duō","vn":"nhiều người xếp hàng"}],"vd":[{"zh":"请大家排队上车，不要挤。","py":"Qǐng dàjiā pái duì shàng chē, búyào jǐ.","vn":"Mời mọi người xếp hàng lên xe, đừng chen."},{"zh":"周末电影院门口排队的人特别多。","py":"Zhōumò diànyǐngyuàn ménkǒu páiduì de rén tèbié duō.","vn":"Cuối tuần người xếp hàng trước cửa rạp chiếu phim rất đông."}]},{"i":14,"zh":"入口","py":"rùkǒu","pos":"Danh từ","vn":"cổng vào, lối vào","hv":"nhập khẩu","cum":[{"zh":"在入口等","py":"zài rùkǒu děng","vn":"đợi ở cổng vào"},{"zh":"入口处","py":"rùkǒu chù","vn":"khu vực cổng vào"}],"vd":[{"zh":"请问，地铁站的入口在哪儿？","py":"Qǐngwèn, dìtiě zhàn de rùkǒu zài nǎr?","vn":"Xin hỏi, lối vào ga tàu điện ngầm ở đâu?"},{"zh":"我们十点在博物馆的入口见面吧。","py":"Wǒmen shí diǎn zài bówùguǎn de rùkǒu jiànmiàn ba.","vn":"Chúng ta 10 giờ gặp ở cổng vào bảo tàng nhé."}]}]},{"anh":[],"tu":[{"i":17,"zh":"社会","py":"shèhuì","pos":"Danh từ","vn":"xã hội","hv":"xã hội","cum":[{"zh":"社会的发展","py":"shèhuì de fāzhǎn","vn":"sự phát triển xã hội"},{"zh":"进入社会","py":"jìn rù shèhuì","vn":"bước vào xã hội"}],"vd":[{"zh":"随着社会的发展，京剧也在改变。","py":"Suízhe shèhuì de fāzhǎn, jīngjù yě zài gǎibiàn.","vn":"Cùng với sự phát triển của xã hội, Kinh kịch cũng đang thay đổi."},{"zh":"大学毕业后进入社会，才发现要学的东西还很多。","py":"Dàxué bì yè hòu jìnrù shèhuì, cái fāxiàn yào xué de dōngxi hái hěn duō.","vn":"Sau khi tốt nghiệp bước vào xã hội, mới phát hiện còn nhiều điều phải học."}]},{"i":18,"zh":"竞争","py":"jìngzhēng","pos":"Động từ","vn":"cạnh tranh","hv":"cạnh tranh","cum":[{"zh":"竞争很激烈","py":"jìngzhēng hěn jīliè","vn":"cạnh tranh gay gắt"},{"zh":"人与人之间有竞争","py":"rén yǔ rén zhī jiān yǒu jìngzhēng","vn":"người với người có cạnh tranh"}],"vd":[{"zh":"植物会为了阳光、空气和水而竞争。","py":"Zhíwù huì wèile yángguāng, kōngqì hé shuǐ ér jìngzhēng.","vn":"Cây cối sẽ cạnh tranh vì ánh nắng, không khí và nước."},{"zh":"有竞争才有进步，没有人会永远赢。","py":"Yǒu jìngzhēng cái yǒu jìnbù, méiyǒu rén huì yǒngyuǎn yíng.","vn":"Có cạnh tranh mới có tiến bộ, không ai thắng mãi."}]}]},{"anh":[],"tu":[{"i":10,"zh":"难受","py":"nánshòu","pos":"Tính từ","vn":"bực bội, buồn rầu; khó chịu","hv":"nan thụ","cum":[{"zh":"心里难受","py":"xīn li nánshòu","vn":"trong lòng khó chịu"},{"zh":"有些难受","py":"yǒuxiē nánshòu","vn":"hơi khó chịu"}],"vd":[{"zh":"听到这个消息，她难受得一整天都没吃饭。","py":"Tīngdào zhège xiāoxi, tā nánshòu de yì zhěng tiān dōu méi chī fàn.","vn":"Nghe tin này, cô ấy buồn đến cả ngày không ăn cơm."},{"zh":"感冒了，头疼得很难受。","py":"Gǎnmào le, tóuténg de hěn nánshòu.","vn":"Bị cảm, đầu đau rất khó chịu."}]},{"i":21,"zh":"暖和","py":"nuǎnhuo","pos":"Tính từ","vn":"ấm áp","hv":"noãn hòa","cum":[{"zh":"非常暖和","py":"fēicháng nuǎnhuo","vn":"rất ấm áp"},{"zh":"越来越暖和","py":"yuè lái yuè nuǎnhuo","vn":"ngày càng ấm"}],"vd":[{"zh":"在暖和、水分比较多的地方，叶子往往长得又大又厚。","py":"Zài nuǎnhuo, shuǐfèn bǐjiào duō de dìfang, yèzi wǎngwǎng zhǎng de yòu dà yòu hòu.","vn":"Ở nơi ấm áp, nhiều nước, lá thường mọc vừa to vừa dày."},{"zh":"A：今天很暖和，外面一点儿也不冷，你不用穿这么多衣服。B：好的，那我脱掉一件。","py":"A: Jīntiān hěn nuǎnhuo, wàimiàn yìdiǎnr yě bù lěng, nǐ búyòng chuān zhème duō yīfu. B: Hǎo de, nà wǒ tuōdiào yí jiàn.","vn":"A: Hôm nay rất ấm, ngoài trời không lạnh chút nào, bạn không cần mặc nhiều thế. B: Được, vậy tôi cởi bớt một cái."}]}]},{"anh":[],"tu":[{"i":25,"zh":"公里","py":"gōnglǐ","pos":"Lượng từ","vn":"kilômét","hv":"công lí","cum":[{"zh":"五公里","py":"wǔ gōnglǐ","vn":"năm ki-lô-mét"},{"zh":"离学校两公里","py":"lí xuéxiào liǎng gōnglǐ","vn":"cách trường hai cây số"}],"vd":[{"zh":"就算在几公里深的海底也仍然能看到东西。","py":"Jiùsuàn zài jǐ gōnglǐ shēn de hǎidǐ yě réngrán néng kàndào dōngxi.","vn":"Cho dù ở đáy biển sâu mấy kilômét vẫn có thể nhìn thấy đồ vật."},{"zh":"我家离公司大约五公里，骑车二十分钟左右就到。","py":"Wǒ jiā lí gōngsī dàyuē wǔ gōnglǐ, qí chē èrshí fēnzhōng zuǒyòu jiù dào.","vn":"Nhà tôi cách công ty khoảng 5 km, đạp xe khoảng 20 phút là đến."}]},{"i":26,"zh":"仍然","py":"réngrán","pos":"Phó từ","vn":"vẫn","hv":"nhưng nhiên","cum":[{"zh":"仍然能看到","py":"réngrán néng kàn dào","vn":"vẫn nhìn thấy được"},{"zh":"仍然是0比0","py":"réngrán shì bǐ","vn":"vẫn là 0-0"}],"vd":[{"zh":"人比动物聪明，但动物仍然有很多值得人学习的地方。","py":"Rén bǐ dòngwù cōngming, dàn dòngwù réngrán yǒu hěn duō zhídé rén xuéxí de dìfang.","vn":"Người thông minh hơn động vật, nhưng động vật vẫn có nhiều điểm đáng để người học."},{"zh":"足球决赛时，如果90分钟后仍然是0比0，按照规定，可以进行加时赛来决定输赢。","py":"Zúqiú juésài shí, rúguǒ jiǔshí fēnzhōng hòu réngrán shì líng bǐ líng, ànzhào guīdìng, kěyǐ jìnxíng jiāshísài lái juédìng shū yíng.","vn":"Chung kết bóng đá, nếu sau 90 phút vẫn 0-0, theo quy định có thể đá hiệp phụ để quyết định thắng thua."}]}]},{"anh":[],"tu":[{"i":9,"zh":"严格","py":"yángé","pos":"Tính từ","vn":"nghiêm khắc, nghiêm ngặt","hv":"nghiêm cách","cum":[{"zh":"严格要求自己","py":"yángé yāoqiú zìjǐ","vn":"nghiêm khắc với bản thân"},{"zh":"老师很严格","py":"lǎoshī hěn yángé","vn":"thầy rất nghiêm"}],"vd":[{"zh":"然后它就会严格按照你的要求做了。","py":"Ránhòu tā jiù huì yángé ànzhào nǐ de yāoqiú zuò le.","vn":"Sau đó nó sẽ làm nghiêm ngặt theo yêu cầu của bạn."},{"zh":"我们老师对学生很严格，但是大家都很尊重他。","py":"Wǒmen lǎoshī duì xuésheng hěn yángé, dànshì dàjiā dōu hěn zūnzhòng tā.","vn":"Thầy chúng tôi rất nghiêm với học sinh, nhưng mọi người đều tôn trọng thầy."}]},{"i":8,"zh":"干","py":"gàn","pos":"Động từ","vn":"làm","hv":"cán","cum":[{"zh":"好好儿干","py":"hǎohǎo ér gàn","vn":"làm cho tốt"},{"zh":"干工作","py":"gàn gōngzuò","vn":"làm việc"}],"vd":[{"zh":"每次你让它干什么，它就像能听懂你的话一样去做。","py":"Měi cì nǐ ràng tā gàn shénme, tā jiù xiàng néng tīngdǒng nǐ de huà yíyàng qù zuò.","vn":"Mỗi lần bạn bảo nó làm gì, nó làm như thể hiểu lời bạn vậy."},{"zh":"A：你这篇报道写得很好，以后要继续努力。B：谢谢您，我一定会好好儿干的。","py":"A: Nǐ zhè piān bàodào xiě de hěn hǎo, yǐhòu yào jìxù nǔlì. B: Xièxie nín, wǒ yídìng huì hǎohāor gàn de.","vn":"A: Bài báo này bạn viết rất tốt, sau này tiếp tục cố gắng. B: Cảm ơn, tôi nhất định sẽ làm tốt."}]}]},{"anh":[],"tu":[{"i":27,"zh":"排列","py":"páiliè","pos":"Động từ","vn":"sắp xếp (theo thứ tự)","hv":"bài liệt","cum":[{"zh":"按顺序排列","py":"àn shùnxù páiliè","vn":"xếp theo thứ tự"},{"zh":"排列整齐","py":"páiliè zhěngqí","vn":"xếp ngay ngắn"}],"vd":[{"zh":"请把这些书按照大小排列好，放在书架上。","py":"Qǐng bǎ zhèxiē shū ànzhào dàxiǎo páiliè hǎo, fàng zài shūjià shang.","vn":"Hãy sắp xếp những cuốn sách này theo kích thước, đặt lên giá sách."},{"zh":"学生们排列得整整齐齐，等着老师来照相。","py":"Xuéshengmen páiliè de zhěngzhěng qíqí, děngzhe lǎoshī lái zhào xiàng.","vn":"Học sinh xếp hàng ngay ngắn, đợi thầy đến chụp ảnh."}]}]}],"hoiThoai":{"kieu":"chat","nguoi":[[{"ten":"小夏","anh":"/images/nhan-vat/xiaoxia.svg"},{"ten":"安娜","anh":"/images/nhan-vat/anna.svg"}],[{"ten":"小林","anh":"/images/nhan-vat/xiaolin.svg"},{"ten":"小李","anh":"/images/nhan-vat/lijin.svg"}],[{"ten":"马克","anh":"/images/nhan-vat/make.svg"},{"ten":"小夏","anh":"/images/nhan-vat/xiaoxia.svg"}],[{"ten":"作者","anh":"/images/nhan-vat/tac-gia.svg"}],[{"ten":"作者","anh":"/images/nhan-vat/tac-gia.svg"}]],"anh":[null,null,null,null,null]},"nguonAnh":[{"anh":"/images/hsk4v3/bai-13/anh/rung.webp","tacPham":"Mezmay, Forest, Trees, Russia","tacGia":"Vyacheslav Argenberg","giayPhep":"CC BY 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=130406104"},{"anh":"/images/truc-quan/hsk4/bai-17/may.webp","tacPham":"Cumulus clouds in Russia. img 085","tacGia":"Dmitry Makeev","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0","nguon":"https://commons.wikimedia.org/w/index.php?curid=85149086"},{"anh":"/images/hsk4v3/bai-13/anh/ho.webp","tacPham":"Siberian Tiger (29250157550)","tacGia":"Mathias Appel","giayPhep":"CC0","giayPhepUrl":"https://creativecommons.org/publicdomain/zero/1.0/deed.en","nguon":"https://commons.wikimedia.org/w/index.php?curid=53774197"},{"anh":"/images/truc-quan/hsk4/bai-17/dai-duong.webp","tacPham":"Colorful life in the busy reef, Similan Island THAILAND","tacGia":"Supachaiv","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0","nguon":"https://commons.wikimedia.org/w/index.php?curid=194884241"},{"anh":"/images/truc-quan/hsk4/bai-17/nang-tien-ca.webp","tacPham":"Expo 2010 Denmark Pavilion- Little Mermaid Statue from Copenhagen Harbor 07","tacGia":"Gary Lee Todd, Ph.D.","giayPhep":"CC0","giayPhepUrl":"http://creativecommons.org/publicdomain/zero/1.0/deed.en","nguon":"https://commons.wikimedia.org/w/index.php?curid=103849716"},{"anh":"/images/truc-quan/hsk1v3/bai-9/cho-con.webp","tacPham":"Beagle puppy portrait","tacGia":"Tim Lloyd","giayPhep":"CC BY 2.0","giayPhepUrl":"https://creativecommons.org/licenses/by/2.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=2173356"},{"anh":"/images/truc-quan/hsk5/bai-1/micro-dai.webp","tacPham":"WWOZ radio studios in Jackson Brewery, May 2025 - microphones","tacGia":"Infrogmation","giayPhep":"CC BY-SA 4.0","giayPhepUrl":"https://creativecommons.org/licenses/by-sa/4.0/","nguon":"https://commons.wikimedia.org/w/index.php?curid=165271745"}]};
// ==== hết trucQuanData ====
