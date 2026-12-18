// ============ PHIM GIOI THIEU moi noi (chieu khi tau den ga) ============
// File phim: public/video/ho-chieu/<id>.mp4 (dung bang dung-phim.js, khong tieng, 4 canh x 5 giay). Phu de o day, khop tung canh:
// [chu Han, nghia]. Tu moi ghi vao tu-dien.js. tg: nguoi quay (giay phep Pexels; rieng Cap Nhi Tan: Wikimedia Commons CC BY-SA 4.0).
const GIAY_CANH = 5;
const PHIM = {
  bj: { tg: 'Tom Fisk, Giang Vu, photolife simon, Polina Tankilevitch', ds: [['欢迎来到北京！', 'Chào mừng em đến Bắc Kinh!'], ['长城真长啊！', 'Trường Thành dài thật đấy!'], ['这是故宫，很大，也很漂亮。', 'Đây là Cố Cung, rất rộng và cũng rất đẹp.'], ['北京烤鸭很好吃！', 'Vịt quay Bắc Kinh rất ngon!']] },
  sh: { tg: 'lewei Wang, LayG Traveller, Usman AbdulrasheedGambo', ds: [['欢迎来到上海！', 'Chào mừng em đến Thượng Hải!'], ['这里有很多高楼。', 'Ở đây có rất nhiều nhà cao tầng.'], ['江上有一条大船。', 'Trên sông có một con tàu lớn.'], ['晚上的外滩真漂亮！', 'Bến Thượng Hải buổi tối đẹp thật!']] },
  xa: { tg: 'LayG Traveller, Paul Bill', ds: [['欢迎来到西安！', 'Chào mừng em đến Tây An!'], ['你看，这么多兵马俑！', 'Em xem, nhiều tượng binh mã thế này!'], ['他们两千多岁了。', 'Họ hơn hai nghìn tuổi rồi.'], ['城墙上有一口大钟。', 'Trên tường thành có một quả chuông lớn.']] },
  cd: { tg: 'Maciej Głowiński, LayG Traveller, Chiara Gelso', ds: [['欢迎来到成都！', 'Chào mừng em đến Thành Đô!'], ['你看，大熊猫！', 'Em xem, gấu trúc kìa!'], ['它很喜欢吃竹子。', 'Nó rất thích ăn trúc.'], ['成都人喜欢去公园喝茶。', 'Người Thành Đô thích ra công viên uống trà.']] },
  cq: { tg: 'LayG Traveller, H&CO', ds: [['欢迎来到重庆！', 'Chào mừng em đến Trùng Khánh!'], ['你看，地铁开进楼里了！', 'Em xem, tàu điện chạy vào trong toà nhà kìa!'], ['晚上的洪崖洞真漂亮！', 'Hồng Nhai Động buổi tối đẹp thật!'], ['重庆火锅很辣！', 'Lẩu Trùng Khánh rất cay!']] },
  hz: { tg: 'LayG Traveller, Acres of Film, 夕云 简', ds: [['欢迎来到杭州！', 'Chào mừng em đến Hàng Châu!'], ['我们坐船去看西湖吧。', 'Mình đi thuyền ngắm Tây Hồ nhé.'], ['春天，湖边有很多花。', 'Mùa xuân, bên hồ có rất nhiều hoa.'], ['请喝一杯龙井茶！', 'Mời em uống một chén trà Long Tỉnh!']] },
  gl: { tg: 'Zhicheng Wu, Cfq938888 Chen, LayG Traveller', ds: [['欢迎来到桂林！', 'Chào mừng em đến Quế Lâm!'], ['这里的山真好看！', 'Núi ở đây đẹp thật!'], ['漓江的水很绿。', 'Nước sông Li rất xanh.'], ['我们去坐竹筏吧！', 'Mình đi bè tre nhé!']] },
  yn: { tg: 'LayG Traveller, chet ong', ds: [['欢迎来到云南！', 'Chào mừng em đến Vân Nam!'], ['洱海的水很蓝。', 'Nước hồ Nhĩ Hải rất xanh.'], ['昆明的花又多又便宜。', 'Hoa ở Côn Minh vừa nhiều vừa rẻ.'], ['早上的雪山真漂亮！', 'Núi tuyết buổi sáng đẹp thật!']] },
  hb: { tg: 'Techyan', gp: 'CC BY-SA 4.0', ds: [['欢迎来到哈尔滨！', 'Chào mừng em đến Cáp Nhĩ Tân!'], ['这些房子是冰做的。', 'Những ngôi nhà này làm bằng băng.'], ['冰里面有灯！', 'Trong băng có đèn!'], ['晚上的冰城真漂亮！', 'Thành phố băng buổi tối đẹp thật!']] },
  gz: { tg: 'Slava Kol, LayG Traveller, Sapol Churanon', ds: [['欢迎来到广州！', 'Chào mừng em đến Quảng Châu!'], ['这条江叫珠江。', 'Con sông này tên là Châu Giang.'], ['晚上，广州塔会变颜色！', 'Buổi tối, Tháp Quảng Châu biết đổi màu!'], ['早上，我们去喝早茶。', 'Buổi sáng, mình đi uống trà sáng.']] }
};
