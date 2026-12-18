// ============ NOI DUNG HOC — them diem den moi: them 1 muc vao NOI + 1 tro choi trong tro-choi.js ============
// x,y: vi tri tren ban do (don vi cua BAN_DO) · nx,ny: cho dat ghim (tranh de len nhau) · tinh: ten tinh trong BAN_DO
const NOI = [
  {
    id: 'bj', zh: '北京', py: 'Běijīng', vi: 'Bắc Kinh', tinh: 'Beijing', mau: '#d8343a', x: 732, y: 335, nx: 700, ny: 268,
    nghia: '北 là phía bắc, 京 là kinh đô: “kinh đô phía bắc”.',
    canh: ['长城', 'Vạn Lý Trường Thành'],
    biet: [
      ['Thủ đô', 'Bắc Kinh là thủ đô của Trung Quốc, từng là kinh đô nhà Nguyên, Minh và Thanh.'],
      ['故宫 Cố Cung', 'Tử Cấm Thành xây xong năm 1420, là nơi ở của 24 vị hoàng đế Minh – Thanh.'],
      ['长城 Trường Thành', 'Cộng tất cả các đoạn qua nhiều đời vua, tường thành dài hơn 21.000 km.']
    ],
    mon: ['北京烤鸭', 'Běijīng kǎoyā', 'Vịt quay Bắc Kinh', 'Da giòn rụm, thái mỏng, cuốn bánh với hành và tương ngọt.'],
    tu: [['长城', 'Chángchéng', 'Trường Thành'], ['故宫', 'Gùgōng', 'Cố Cung'], ['火车', 'huǒchē', 'tàu hoả'], ['长', 'cháng', 'dài'], ['高', 'gāo', 'cao'], ['好汉', 'hǎohàn', 'hảo hán, người giỏi']],
    choi: ['Xây Trường Thành', 'Xếp gạch chữ đúng thứ tự để dựng tường thành.'],
    hoi: [
      ['“北京” nghĩa đen là gì?', ['Kinh đô phía bắc', 'Thành phố bên biển', 'Rừng cây quế', 'Phía nam của mây'], '北 = bắc, 京 = kinh đô.'],
      ['Nơi ở của 24 vị hoàng đế Minh – Thanh tên là gì?', ['故宫', '西湖', '外滩', '火锅'], '故宫 là Cố Cung, còn gọi là Tử Cấm Thành.'],
      ['北京人请你吃什么？', ['北京烤鸭', '过桥米线', '虾饺', '肉夹馍'], 'Người Bắc Kinh mời em ăn vịt quay.']
    ]
  },
  {
    id: 'sh', zh: '上海', py: 'Shànghǎi', vi: 'Thượng Hải', tinh: 'Shanghai', mau: '#7a4bd0', x: 848, y: 515, nx: 922, ny: 478,
    nghia: '上 là lên, 海 là biển: thành phố “hướng ra biển”.',
    canh: ['外滩', 'Bến Thượng Hải'],
    biet: [
      ['外滩 Bến Thượng Hải', 'Một bên sông là nhà cổ kiểu Âu, bên kia là rừng nhà chọc trời Phố Đông.'],
      ['上海中心 cao 632 m', 'Tháp Thượng Hải là toà nhà cao nhất Trung Quốc.'],
      ['地铁 Tàu điện ngầm', 'Mạng tàu điện ngầm Thượng Hải dài hơn 800 km, thuộc loại dài nhất thế giới.']
    ],
    mon: ['小笼包', 'xiǎolóngbāo', 'Tiểu long bao', 'Bánh bao nhỏ hấp trong lồng tre, bên trong có nước súp nóng. Cắn nhẹ kẻo bỏng!'],
    tu: [['地铁', 'dìtiě', 'tàu điện ngầm'], ['站', 'zhàn', 'ga, trạm'], ['往', 'wǎng', 'về phía'], ['东', 'dōng', 'đông'], ['西', 'xī', 'tây'], ['南', 'nán', 'nam'], ['北', 'běi', 'bắc'], ['先…再…', 'xiān… zài…', 'trước… rồi…']],
    choi: ['Lạc giữa tàu điện ngầm', 'Đọc lời chỉ đường rồi chạm đúng ga cần xuống.'],
    hoi: [
      ['Toà nhà cao nhất Trung Quốc nằm ở đâu?', ['上海', '桂林', '西安', '杭州'], 'Tháp Thượng Hải cao 632 m.'],
      ['Ăn 小笼包 cần cẩn thận điều gì?', ['Bên trong có nước súp nóng', 'Bánh rất cay', 'Bánh rất lạnh', 'Bánh có xương'], '小笼包 nổi tiếng vì có nước súp bên trong.'],
      ['上海在中国的哪边？', ['东边', '西边', '北边', '中间'], 'Thượng Hải nằm ở phía đông, sát biển.']
    ]
  },
  {
    id: 'xa', zh: '西安', py: "Xī'ān", vi: 'Tây An', tinh: 'Shaanxi', tinhVi: '陕西 · Thiểm Tây', mau: '#b5651d', x: 613, y: 469, nx: 600, ny: 412,
    nghia: '西 là tây, 安 là bình yên: “phía tây bình yên”.',
    canh: ['兵马俑', 'Đội quân đất nung'],
    biet: [
      ['Tên cũ: 长安 Trường An', 'Kinh đô của nhiều triều đại, trong đó có nhà Hán và nhà Đường.'],
      ['兵马俑 Binh mã dũng', 'Năm 1974, mấy người nông dân đào giếng thì gặp đội quân đất nung của Tần Thuỷ Hoàng.'],
      ['Con đường tơ lụa', 'Đoàn lạc đà chở lụa thời xưa xuất phát từ Trường An đi về phía tây.']
    ],
    mon: ['肉夹馍', 'ròujiāmó', 'Bánh mì kẹp thịt Tây An', 'Thịt hầm thơm băm nhỏ, kẹp trong bánh nướng giòn. Có người gọi vui là “hamburger Trung Quốc”.'],
    tu: [['头', 'tóu', 'đầu'], ['身体', 'shēntǐ', 'thân thể'], ['手', 'shǒu', 'tay'], ['脚', 'jiǎo', 'bàn chân'], ['剑', 'jiàn', 'thanh kiếm'], ['马', 'mǎ', 'ngựa']],
    choi: ['Ráp tượng chiến binh', 'Chiến binh đất nung bị vỡ. Đọc xem anh ấy cần gì rồi đưa đúng mảnh.'],
    hoi: [
      ['Tên cũ của 西安 là gì?', ['长安', '北京', '春城', '羊城'], 'Trường An là kinh đô nhà Hán, nhà Đường.'],
      ['Ai tìm thấy đội quân đất nung năm 1974?', ['Nông dân đào giếng', 'Một nhà vua', 'Thợ lặn', 'Người lái tàu'], 'Họ đào giếng lấy nước thì gặp tượng.'],
      ['“马” trong 兵马俑 là con gì?', ['Con ngựa', 'Con hổ', 'Con gấu trúc', 'Con dê'], '兵 = lính, 马 = ngựa, 俑 = tượng chôn theo.']
    ]
  },
  {
    id: 'cd', zh: '成都', py: 'Chéngdū', vi: 'Thành Đô', tinh: 'Sichuan', tinhVi: '四川 · Tứ Xuyên', mau: '#2f9e57', x: 525, y: 553, nx: 452, ny: 520,
    nghia: 'Thủ phủ tỉnh Tứ Xuyên, quê hương của gấu trúc.',
    canh: ['大熊猫', 'Gấu trúc lớn'],
    biet: [
      ['大熊猫 Gấu trúc', 'Gấu trúc ăn trúc hơn mười tiếng mỗi ngày, có ngày hết vài chục cân.'],
      ['Kinh đô nước Thục', 'Thời Tam Quốc, Lưu Bị lập nước Thục Hán và đóng đô ở Thành Đô.'],
      ['天府之国', 'Đất đai màu mỡ nên Tứ Xuyên được gọi là “xứ sở trời cho”.']
    ],
    mon: ['麻婆豆腐', 'mápó dòufu', 'Đậu phụ Tứ Xuyên', 'Đậu phụ non sốt thịt băm, vừa 麻 (tê) vừa 辣 (cay) nhờ hoa tiêu và ớt.'],
    tu: [['熊猫', 'xióngmāo', 'gấu trúc'], ['竹子', 'zhúzi', 'cây trúc'], ['吃的', 'chī de', 'đồ ăn'], ['喝的', 'hē de', 'đồ uống'], ['动物', 'dòngwù', 'động vật'], ['辣', 'là', 'cay']],
    choi: ['Bữa trưa của gấu trúc', 'Đưa gấu trúc hứng đúng loại đồ đang cần, né đồ sai.'],
    hoi: [
      ['大熊猫最喜欢吃什么？', ['竹子', '鱼', '米饭', '面条'], 'Gấu trúc thích ăn trúc nhất.'],
      ['Vị “麻” trong 麻婆豆腐 là cảm giác gì?', ['Tê đầu lưỡi', 'Ngọt lịm', 'Chua', 'Đắng'], '麻 là tê, do hoa tiêu. Cay là 辣.'],
      ['Thời Tam Quốc, Thành Đô là kinh đô của nước nào?', ['Thục', 'Nguỵ', 'Ngô', 'Tần'], 'Lưu Bị lập nước Thục Hán ở đây.']
    ]
  },
  {
    id: 'cq', zh: '重庆', py: 'Chóngqìng', vi: 'Trùng Khánh', tinh: 'Chongqing', mau: '#e4572e', x: 572, y: 578, nx: 640, ny: 572,
    nghia: '重 (trùng) là hai lần, 庆 là mừng vui: “niềm vui nhân đôi”.',
    canh: ['山城', 'Thành phố núi'],
    biet: [
      ['山城 Thành phố núi', 'Đường phố lên dốc xuống dốc: tầng 1 nhà này có khi ngang tầng 10 nhà kia.'],
      ['Tàu chạy xuyên nhà', 'Ở ga 李子坝, tàu điện chạy xuyên qua một toà chung cư.'],
      ['Hai sông gặp nhau', 'Sông Gia Lăng đổ vào Trường Giang (长江) ngay giữa thành phố.']
    ],
    mon: ['重庆火锅', 'Chóngqìng huǒguō', 'Lẩu Trùng Khánh', 'Nồi lẩu đỏ rực ớt và hoa tiêu, thường chia thành nhiều ô nhỏ.'],
    tu: [['火锅', 'huǒguō', 'lẩu'], ['牛肉', 'niúròu', 'thịt bò'], ['鱼', 'yú', 'cá'], ['鸡蛋', 'jīdàn', 'trứng gà'], ['豆腐', 'dòufu', 'đậu phụ'], ['白菜', 'báicài', 'cải thảo'], ['土豆', 'tǔdòu', 'khoai tây'], ['辣椒', 'làjiāo', 'ớt']],
    choi: ['Phục vụ quán lẩu', 'Đọc khách gọi gì rồi thả đúng món, đúng số lượng vào nồi.'],
    hoi: [
      ['Vì sao 重庆 được gọi là 山城?', ['Vì thành phố nằm trên núi', 'Vì ở cạnh biển', 'Vì có nhiều tuyết', 'Vì có nhiều dê'], '山 là núi, 城 là thành phố.'],
      ['Ở ga 李子坝 có chuyện gì lạ?', ['Tàu chạy xuyên toà nhà', 'Tàu chạy dưới biển', 'Tàu không có cửa', 'Tàu do ngựa kéo'], 'Rất nhiều du khách đứng chờ để chụp ảnh.'],
      ['吃重庆火锅的时候，很多人说：“太……了！”', ['辣', '冷', '高', '远'], '太辣了！= Cay quá!']
    ]
  },
  {
    id: 'hz', zh: '杭州', py: 'Hángzhōu', vi: 'Hàng Châu', tinh: 'Zhejiang', tinhVi: '浙江 · Chiết Giang', mau: '#0e9384', x: 827, y: 541, nx: 905, ny: 570,
    nghia: 'Thủ phủ tỉnh Chiết Giang, thành phố bên Tây Hồ.',
    canh: ['西湖', 'Tây Hồ'],
    biet: [
      ['上有天堂，下有苏杭', 'Câu người xưa khen: trên trời có thiên đường, dưới đất có Tô Châu, Hàng Châu.'],
      ['西湖 Tây Hồ', 'Di sản thế giới UNESCO từ năm 2011. Chuyện Bạch Xà gặp Hứa Tiên xảy ra ở đây.'],
      ['龙井茶 Trà Long Tỉnh', 'Trà xanh nổi tiếng, lá dẹt và thơm, pha bằng nước không quá sôi.']
    ],
    mon: ['东坡肉', 'Dōngpō ròu', 'Thịt Đông Pha', 'Thịt ba chỉ kho mềm tan, đặt theo tên nhà thơ Tô Đông Pha, người từng làm quan ở Hàng Châu.'],
    tu: [['茶叶', 'cháyè', 'lá trà'], ['水', 'shuǐ', 'nước'], ['度', 'dù', 'độ (nhiệt độ)'], ['克', 'kè', 'gam'], ['分钟', 'fēnzhōng', 'phút'], ['湖', 'hú', 'hồ']],
    choi: ['Pha trà Long Tỉnh', 'Đọc công thức của khách, chỉnh nước – trà – thời gian cho đúng.'],
    hoi: [
      ['Câu “上有天堂，下有苏杭” khen điều gì?', ['Tô Châu, Hàng Châu đẹp như thiên đường', 'Bắc Kinh rất rộng', 'Núi ở đây rất cao', 'Món ăn rất cay'], '苏 = Tô Châu, 杭 = Hàng Châu.'],
      ['东坡肉 đặt theo tên ai?', ['Một nhà thơ', 'Một hoàng đế', 'Một ngọn núi', 'Một con sông'], 'Nhà thơ Tô Đông Pha (苏东坡).'],
      ['龙井是什么？', ['一种茶', '一种水果', '一种鱼', '一种花'], 'Long Tỉnh là một loại trà.']
    ]
  },
  {
    id: 'gl', zh: '桂林', py: 'Guìlín', vi: 'Quế Lâm', tinh: 'Guangxi', tinhVi: '广西 · Quảng Tây', mau: '#1d8fb8', x: 648, y: 671, nx: 588, ny: 726,
    nghia: '桂 là cây quế hoa, 林 là rừng: “rừng quế”.',
    canh: ['漓江', 'Sông Li'],
    biet: [
      ['桂林山水甲天下', 'Câu khen nổi tiếng: non nước Quế Lâm đẹp nhất thiên hạ.'],
      ['漓江 trên tờ tiền', 'Cảnh núi bên sông Li được in ở mặt sau tờ 20 tệ.'],
      ['Hàng xóm Việt Nam', 'Quảng Tây giáp Quảng Ninh, Lạng Sơn, Cao Bằng của nước mình.']
    ],
    mon: ['桂林米粉', 'Guìlín mǐfěn', 'Bún gạo Quế Lâm', 'Sợi gạo tròn trơn, trộn nước sốt đậm, thêm đậu rang, dưa chua, thịt thái lát.'],
    tu: [['左边', 'zuǒbian', 'bên trái'], ['右边', 'yòubian', 'bên phải'], ['前面', 'qiánmiàn', 'phía trước'], ['一直', 'yìzhí', 'thẳng, suốt'], ['停', 'tíng', 'dừng'], ['石头', 'shítou', 'hòn đá'], ['船', 'chuán', 'thuyền']],
    choi: ['Chèo bè sông Li', 'Đọc nhanh lời người lái bè rồi chọn hướng trước khi hết giờ.'],
    hoi: [
      ['Phong cảnh sông Li in trên tờ tiền nào?', ['20 tệ', '1 tệ', '50 tệ', '100 tệ'], 'Mặt sau tờ 20 tệ là núi bên sông Li.'],
      ['Quảng Tây giáp tỉnh nào của Việt Nam?', ['Lạng Sơn', 'Đà Nẵng', 'Cần Thơ', 'Nghệ An'], 'Quảng Tây giáp Quảng Ninh, Lạng Sơn, Cao Bằng…'],
      ['“桂林山水甲天下” có nghĩa là gì?', ['Non nước Quế Lâm đẹp nhất thiên hạ', 'Quế Lâm rất lạnh', 'Quế Lâm có nhiều rùa', 'Núi Quế Lâm cao nhất'], '甲 ở đây nghĩa là đứng đầu.']
    ]
  },
  {
    id: 'yn', zh: '云南', py: 'Yúnnán', vi: 'Vân Nam', tinh: 'Yunnan', mau: '#d6418f', x: 496, y: 678, nx: 418, ny: 660,
    nghia: '云 là mây, 南 là nam: “phía nam của mây”.',
    canh: ['丽江', 'Lệ Giang'],
    biet: [
      ['昆明 = 春城', 'Thủ phủ Côn Minh mát mẻ quanh năm nên gọi là “thành phố mùa xuân”.'],
      ['丽江古城 Cổ thành Lệ Giang', 'Phố cổ của người Nạp Tây dưới chân núi tuyết Ngọc Long, di sản UNESCO từ 1997.'],
      ['Xứ sở hoa', 'Chợ hoa Đẩu Nam ở Côn Minh là chợ hoa tươi lớn nhất Trung Quốc.']
    ],
    mon: ['过桥米线', 'guòqiáo mǐxiàn', 'Bún qua cầu', 'Chuyện kể người vợ mang bún qua cầu cho chồng học bài; lớp mỡ nóng giữ canh không nguội.'],
    tu: [['花', 'huā', 'hoa'], ['玫瑰', 'méigui', 'hoa hồng'], ['块', 'kuài', 'đồng, tệ'], ['把', 'bǎ', 'bó (lượng từ)'], ['朵', 'duǒ', 'bông (lượng từ)'], ['一共', 'yígòng', 'tổng cộng']],
    choi: ['Phiên chợ hoa', 'Tính tiền hoa rồi đưa đúng số tiền cho cô bán hàng.'],
    hoi: [
      ['“云南” nghĩa là gì?', ['Phía nam của mây', 'Thành phố mùa xuân', 'Kinh đô phía bắc', 'Bên kia sông'], '云 = mây, 南 = nam.'],
      ['Vì sao 昆明 được gọi là 春城?', ['Vì mát mẻ quanh năm', 'Vì rất nhiều tuyết', 'Vì ở cạnh biển', 'Vì rất nóng'], '春 là mùa xuân.'],
      ['Món nào gắn với chuyện người vợ mang cơm qua cầu?', ['过桥米线', '东坡肉', '锅包肉', '小笼包'], '过桥 = qua cầu.']
    ]
  },
  {
    id: 'hb', zh: '哈尔滨', py: "Hā'ěrbīn", vi: 'Cáp Nhĩ Tân', tinh: 'Heilongjiang', tinhVi: '黑龙江 · Hắc Long Giang', mau: '#2f6fde', x: 872, y: 178, nx: 812, ny: 130,
    nghia: 'Thủ phủ tỉnh Hắc Long Giang, biệt danh 冰城 “thành phố băng”.',
    canh: ['冰雪大世界', 'Thế giới băng tuyết'],
    biet: [
      ['冰城 Thành phố băng', 'Mùa đông có ngày lạnh dưới âm 20 độ.'],
      ['Lễ hội băng tuyết', 'Mỗi mùa đông, người ta xây cả lâu đài bằng băng rồi thắp đèn bên trong.'],
      ['Băng từ sông Tùng Hoa', 'Những khối băng lớn được cắt từ mặt sông 松花江 đóng băng.']
    ],
    mon: ['锅包肉', 'guōbāoròu', 'Thịt chiên chua ngọt', 'Thịt lợn thái lát tẩm bột chiên giòn, áo sốt chua ngọt. Món này ra đời ở Cáp Nhĩ Tân.'],
    tu: [['冰', 'bīng', 'băng'], ['雪', 'xuě', 'tuyết'], ['冷', 'lěng', 'lạnh'], ['灯', 'dēng', 'đèn'], ['城', 'chéng', 'thành phố, thành'], ['河', 'hé', 'sông'], ['滑', 'huá', 'trơn, trượt']],
    choi: ['Tạc đèn băng', 'Chọn đúng bộ chữ để tạc xong chữ băng, đèn sẽ sáng.'],
    hoi: [
      ['Băng để xây lâu đài lấy từ đâu?', ['Sông Tùng Hoa', 'Tủ lạnh', 'Sa mạc', 'Tây Hồ'], '松花江 đóng băng dày vào mùa đông.'],
      ['哈尔滨的冬天怎么样？', ['很冷', '很热', '不冷不热', '常常下雨'], 'Mùa đông ở Cáp Nhĩ Tân rất lạnh.'],
      ['Biệt danh của Cáp Nhĩ Tân là gì?', ['冰城', '春城', '山城', '羊城'], '冰 = băng. 春城 là Côn Minh, 山城 là Trùng Khánh.']
    ]
  },
  {
    id: 'gz', zh: '广州', py: 'Guǎngzhōu', vi: 'Quảng Châu', tinh: 'Guangdong', tinhVi: '广东 · Quảng Đông', mau: '#e08a00', x: 711, y: 714, nx: 782, ny: 742,
    nghia: 'Thủ phủ tỉnh Quảng Đông, biệt danh 羊城 “thành phố dê”.',
    canh: ['广州塔', 'Tháp Quảng Châu'],
    biet: [
      ['羊城 Thành phố dê', 'Truyền thuyết kể năm vị tiên cưỡi năm con dê mang bông lúa đến cho dân.'],
      ['广州塔 cao 600 m', 'Người dân gọi vui là 小蛮腰, “cô eo thon”, vì tháp thắt ở giữa.'],
      ['喝早茶 Uống trà sáng', 'Sáng ra cả nhà đi uống trà, gọi từng lồng điểm tâm nhỏ rồi trò chuyện.']
    ],
    mon: ['虾饺', 'xiājiǎo', 'Há cảo tôm', 'Vỏ bánh trong veo nhìn thấy con tôm hồng bên trong, món không thể thiếu của bữa trà sáng.'],
    tu: [['虾饺', 'xiājiǎo', 'há cảo tôm'], ['烧卖', 'shāomài', 'xíu mại'], ['叉烧包', 'chāshāobāo', 'bánh bao xá xíu'], ['肠粉', 'chángfěn', 'bánh cuốn Quảng Đông'], ['蛋挞', 'dàntà', 'bánh tart trứng'], ['早茶', 'zǎochá', 'trà sáng']],
    choi: ['Lật lồng điểm tâm', 'Mở hai lồng hấp một lúc, tìm cặp chữ Hán và nghĩa giống nhau.'],
    hoi: [
      ['Vì sao 广州 có biệt danh 羊城?', ['Truyền thuyết năm con dê', 'Vì nuôi nhiều ngựa', 'Vì có núi tuyết', 'Vì có gấu trúc'], '羊 là dê, cừu.'],
      ['Người Quảng Châu 喝早茶 vào lúc nào?', ['早上', '晚上', '半夜', '下午五点'], '早 là buổi sáng sớm.'],
      ['广州塔为什么叫“小蛮腰”？', ['Vì tháp thắt eo ở giữa', 'Vì tháp rất thấp', 'Vì tháp làm bằng băng', 'Vì tháp ở trên núi'], '腰 là cái eo.']
    ]
  }
];

// Ten 31 tinh thanh tren ban do: [chu Han, pinyin, tieng Viet]
const TINH = {
  Gansu: ['甘肃', 'Gānsù', 'Cam Túc'], Qinghai: ['青海', 'Qīnghǎi', 'Thanh Hải'], Guangxi: ['广西', 'Guǎngxī', 'Quảng Tây'], Guizhou: ['贵州', 'Guìzhōu', 'Quý Châu'],
  Chongqing: ['重庆', 'Chóngqìng', 'Trùng Khánh'], Beijing: ['北京', 'Běijīng', 'Bắc Kinh'], Fujian: ['福建', 'Fújiàn', 'Phúc Kiến'], Anhui: ['安徽', 'Ānhuī', 'An Huy'],
  Guangdong: ['广东', 'Guǎngdōng', 'Quảng Đông'], Xizang: ['西藏', 'Xīzàng', 'Tây Tạng'], Xinjiang: ['新疆', 'Xīnjiāng', 'Tân Cương'], Hainan: ['海南', 'Hǎinán', 'Hải Nam'],
  Ningxia: ['宁夏', 'Níngxià', 'Ninh Hạ'], Shaanxi: ['陕西', 'Shǎnxī', 'Thiểm Tây'], Shanxi: ['山西', 'Shānxī', 'Sơn Tây'], Hubei: ['湖北', 'Húběi', 'Hồ Bắc'],
  Hunan: ['湖南', 'Húnán', 'Hồ Nam'], Sichuan: ['四川', 'Sìchuān', 'Tứ Xuyên'], Yunnan: ['云南', 'Yúnnán', 'Vân Nam'], Hebei: ['河北', 'Héběi', 'Hà Bắc'],
  Henan: ['河南', 'Hénán', 'Hà Nam'], Liaoning: ['辽宁', 'Liáoníng', 'Liêu Ninh'], Shandong: ['山东', 'Shāndōng', 'Sơn Đông'], Tianjin: ['天津', 'Tiānjīn', 'Thiên Tân'],
  Jiangxi: ['江西', 'Jiāngxī', 'Giang Tây'], Jiangsu: ['江苏', 'Jiāngsū', 'Giang Tô'], Shanghai: ['上海', 'Shànghǎi', 'Thượng Hải'], Zhejiang: ['浙江', 'Zhèjiāng', 'Chiết Giang'],
  Jilin: ['吉林', 'Jílín', 'Cát Lâm'], 'Inner Mongol': ['内蒙古', 'Nèi Měnggǔ', 'Nội Mông'], Heilongjiang: ['黑龙江', 'Hēilóngjiāng', 'Hắc Long Giang']
};

// Danh hieu theo so dam (里)
const HIEU = [[0, 'Lữ khách tập sự'], [900, 'Người xách ba lô'], [2700, 'Bạn đường cao tốc'], [5000, 'Thổ địa bốn phương'], [7500, 'Nhà thám hiểm'], [10000, 'Đại sứ Vạn Dặm']];

// Hinh bieu tuong 64x64 cua tung noi (dung cho ghim, con dau, anh du phong)
const HINH = {
  bj: '<path fill="#8b5e3c" d="M4 50 20 40l10 6 14-10 16 10v14H4z"/><path fill="#c98f5a" d="M18 20h28v30H18z"/><path fill="#8b5e3c" d="M16 14h6v6h4v-6h5v6h4v-6h5v6h4v-6h4v10H16z"/><path fill="#5b3a22" d="M28 50V38a4 4 0 0 1 8 0v12zM23 28h4v5h-4zM37 28h4v5h-4z"/>',
  sh: '<path fill="#8d63e0" d="M30 4h4l1 14h-6z"/><circle cx="32" cy="21" r="5" fill="#ff7bb0"/><path fill="#8d63e0" d="M29 25h6l2 13H27z"/><circle cx="32" cy="41" r="9" fill="#ff5c9c"/><path fill="#6a3fc4" d="M26 48 20 60h5l5-11zM38 48l6 12h-5l-5-11zM30 49h4v11h-4z"/><path fill="#c9b6f5" d="M6 34h9v26H6zM48 28h10v32H48z"/>',
  xa: '<path fill="#8a6a4a" d="M14 60c0-12 8-16 18-16s18 4 18 16z"/><path fill="#b98f66" d="M22 24h20v12c0 7-4 12-10 12s-10-5-10-12z"/><path fill="#6f5236" d="M20 26c0-10 5-15 12-15s12 5 12 15l-4-3H24zM29 4h8v9h-8z"/><path fill="#5a4029" d="M26 30h4v2h-4zM34 30h4v2h-4zM27 38h10l-2 2h-6z"/><path stroke="#5a4029" stroke-width="2" d="M20 52h24M18 57h28"/>',
  cd: '<circle cx="16" cy="16" r="8" fill="#23302b"/><circle cx="48" cy="16" r="8" fill="#23302b"/><ellipse cx="32" cy="33" rx="24" ry="22" fill="#fff"/><ellipse cx="22" cy="32" rx="6" ry="7.500" fill="#23302b" transform="rotate(25 22 32)"/><ellipse cx="42" cy="32" rx="6" ry="7.500" fill="#23302b" transform="rotate(-25 42 32)"/><circle cx="23" cy="31" r="2" fill="#fff"/><circle cx="41" cy="31" r="2" fill="#fff"/><ellipse cx="32" cy="41" rx="4" ry="3" fill="#23302b"/><path d="M26 46q6 5 12 0" fill="none" stroke="#23302b" stroke-width="2" stroke-linecap="round"/><path fill="#3fae5f" d="M46 60 60 40l2 2-13 20z"/>',
  cq: '<path d="M20 14q-4-5 0-10M32 14q-4-5 0-10M44 14q-4-5 0-10" fill="none" stroke="#f3a58c" stroke-width="3" stroke-linecap="round"/><ellipse cx="32" cy="28" rx="27" ry="10" fill="#8a2a14"/><ellipse cx="32" cy="27" rx="23" ry="7" fill="#e8431f"/><path d="M32 20v14M11 27h42" stroke="#8a2a14" stroke-width="2"/><circle cx="20" cy="24" r="2.500" fill="#ffd257"/><circle cx="42" cy="30" r="2.500" fill="#ffd257"/><path fill="#b23a1d" d="M5 29c2 18 12 27 27 27s25-9 27-27c-4 6-14 9-27 9S9 35 5 29z"/>',
  hz: '<path fill="#8fd6c8" d="M2 46h60v14H2z"/><path fill="#0c6e63" d="M32 4l3 5h-6zM24 16l8-7 8 7zM22 26l10-8 10 8zM20 37l12-9 12 9z"/><path fill="#e9b14a" d="M27 16h10v4H27zM26 26h12v4H26zM25 37h14v10H25z"/><path d="M6 52h14M28 55h16M48 51h10" stroke="#fff" stroke-width="2" stroke-linecap="round"/>',
  gl: '<path fill="#59b4c9" d="M2 42h60v18H2z"/><path fill="#2c7d63" d="M2 44c2-18 6-26 10-26s7 8 9 16c2-18 6-28 11-28s9 12 11 26c2-8 4-12 8-12s8 8 11 24z"/><path fill="#c79a52" d="M18 50h30l-3 4H21z"/><path fill="#7a4d1e" d="M33 50V40h2v10z"/><path fill="#f2d089" d="M28 41l6-5 6 5z"/>',
  yn: '<g fill="#f05fa5"><circle cx="32" cy="14" r="10"/><circle cx="48" cy="26" r="10"/><circle cx="42" cy="44" r="10"/><circle cx="22" cy="44" r="10"/><circle cx="16" cy="26" r="10"/></g><circle cx="32" cy="31" r="9" fill="#ffd257"/><path fill="#49a860" d="M30 52h4v10h-4zM34 58q8-8 14-2-6 6-14 2z"/>',
  hb: '<path fill="#bfe3ff" d="M8 60V30l8-8 8 8v30zM40 60V30l8-8 8 8v30z"/><path fill="#8fc8ff" d="M20 60V22L32 6l12 16v38z"/><path fill="#fff" opacity=".7" d="M26 60V26l6-9v43z"/><path fill="#2f6fde" d="M28 60V48a4 4 0 0 1 8 0v12zM12 40h5v6h-5zM47 40h5v6h-5z"/><circle cx="32" cy="32" r="3" fill="#ffd257"/>',
  gz: '<path fill="none" stroke="#e08a00" stroke-width="3" d="M24 60c8-18 8-26 0-42M40 60c-8-18-8-26 0-42M24 18h16M27 26h10M29 34h6M29 42h6M27 50h10"/><path stroke="#e08a00" stroke-width="3" d="M32 18V3"/><ellipse cx="32" cy="18" rx="9" ry="3" fill="#ffc457"/><ellipse cx="32" cy="60" rx="10" ry="3" fill="#b86f00"/>'
};
