// Bai PHAT AM cua trang Shadowing (loai 'phat-am'). Cung dinh dang voi nguon.js: 'bat dau|ket thuc|chu|nghia Viet' (giay).
//   chu chi co pinyin (b, zh, mā má mǎ mà) hoac co dau ! o dau (!四): may KHONG cham, hoc sinh ghi am roi tu so voi video.
//   nhom: am (bang am) · thanh (thanh dieu) · cap (cap am de nham) · ve (cau liu luoi). meo: cach dat luoi, viet cho hoc sinh Viet.
//   Chi ghi tu / am duoc doc trong video (khong chep loi giang). Cau liu luoi lay tu video giay phep CC BY.
// Sua xong chay: node tools/shadowing/gan.js
module.exports = [
  {
    id: 'pa-thanh-mau', loai: 'phat-am', nhom: 'am', cap: '23 âm', zh: '声母', vi: 'Thanh mẫu: âm đầu b p m f…',
    vid: 'S31XLZ31t-I', kenh: '静说中文', tu: 9,
    meo: 'Âm bật hơi gồm p t k q ch c: đặt tờ giấy trước miệng, đọc đúng thì giấy phải bay. Các âm còn lại giấy gần như đứng yên.',
    cau: `
10.49|11.22|b|gần như p, không bật hơi
12.21|13.08|p|mím môi rồi bật hơi thật mạnh
13.85|14.73|m|như m
15.58|16.44|f|như ph
17.15|18.07|d|gần như t, không bật hơi
18.65|19.64|t|như th, bật hơi mạnh
20.12|21.21|n|như n, hơi ra đằng mũi
21.73|22.77|l|như l, hơi ra hai bên lưỡi
23.36|24.27|g|gần như c, không bật hơi
24.83|25.87|k|như c nhưng bật hơi mạnh
26.36|27.35|h|giữa h và kh
28.28|29.15|j|gần như ch, môi dẹt, không bật hơi
29.78|30.73|q|như j, bật hơi mạnh
31.33|32.34|x|gần như x, mặt lưỡi nâng cao, môi dẹt
33.31|34.26|zh|gần như tr, cong lưỡi, không bật hơi
34.81|35.79|ch|như zh, bật hơi mạnh
36.32|37.50|sh|gần như s, cong lưỡi
38.39|39.48|r|cong lưỡi như sh, có rung cổ họng
40.16|41.15|z|lưỡi thẳng sau răng, không bật hơi
41.64|42.66|c|như z, bật hơi mạnh
43.27|44.39|s|như x, lưỡi thẳng sau răng
45.23|46.24|y|như i
47.02|48.07|w|như u, tròn môi`,
  },
  {
    id: 'pa-van-mau', loai: 'phat-am', nhom: 'am', cap: '24 âm', zh: '韵母', vi: 'Vận mẫu: a o e, ai ei, ang eng…',
    vid: 'S31XLZ31t-I', kenh: '静说中文', tu: 54,
    meo: 'Nhìn khẩu hình trong video rồi soi gương làm theo. Âm đơn giữ nguyên miệng từ đầu đến cuối; âm đuôi ng thì miệng để mở, đừng khép lại.',
    cau: `
55.34|56.16|a|như a, há to
56.92|57.81|o|như ô, giữ tròn môi, không thành “ua”
58.50|59.58|e|giữa ơ và ư, môi dẹt
60.36|61.35|i|như i
61.84|62.88|u|như u
63.41|64.56|ü|đọc i rồi chụm tròn môi, giữ nguyên lưỡi
109.76|110.61|ai|như ai
111.39|112.47|ei|như ây
113.18|114.33|ui|gần như uây
115.18|116.25|ao|như ao
116.87|117.89|ou|như âu
118.37|119.58|iu|gần như iêu, lướt nhanh
120.29|121.35|ie|như iê
121.86|122.98|üe|tròn môi như ü rồi sang ê
123.47|124.56|er|như ơ, cuối âm cong lưỡi
125.38|126.51|an|như an
126.97|128.28|en|như ân
128.93|130.20|in|như in
130.78|131.90|un|gần như uân
132.47|133.68|ün|đọc ü rồi khép n, gần như uyn
134.91|136.09|ang|như ang
137.03|138.24|eng|gần như âng
138.75|140.00|ing|i rồi ng, kết ở cuống lưỡi
140.62|141.80|ong|như ung`,
  },
  {
    id: 'pa-doc-lien', loai: 'phat-am', nhom: 'am', cap: '16 âm', zh: '整体认读音节', vi: 'Âm đọc liền: zhi chi shi, yi wu yu…',
    vid: 'S31XLZ31t-I', kenh: '静说中文', tu: 144,
    meo: 'Các âm này đọc liền một hơi, không đánh vần. Chữ i trong zhi chi shi ri zi ci si không đọc là i: giữ nguyên lưỡi rồi kéo dài âm đầu.',
    cau: `
145.71|146.70|zhi|cong lưỡi, không bật hơi
147.19|148.36|chi|cong lưỡi, bật hơi mạnh
148.81|150.08|shi|cong lưỡi, hơi ra đều
150.65|151.74|ri|cong lưỡi, rung cổ họng
152.29|153.30|zi|lưỡi thẳng, không bật hơi
153.68|154.86|ci|lưỡi thẳng, bật hơi mạnh
155.12|156.36|si|lưỡi thẳng, hơi ra đều
157.07|158.15|yi|đọc như i
158.60|159.69|wu|đọc như u
159.98|161.07|yu|đọc như ü
162.06|163.08|ye|đọc như ie
163.93|164.94|yue|đọc như üe
165.53|166.58|yuan|ü rồi sang en, gần như uyên
167.37|168.44|yin|đọc như in
169.15|170.22|yun|đọc như ün
170.75|171.99|ying|đọc như ing`,
  },
  {
    id: 'pa-bon-thanh', loai: 'phat-am', nhom: 'thanh', cap: '4 thanh', zh: '四声', vi: 'Bốn thanh với a o e i u ü',
    vid: 'HxCMA5Y0svc', kenh: 'Millie Mandarin', phep: 'CC BY', tu: 120,
    meo: 'Cô đọc một tiếng rồi chờ em đọc theo ngay. Thanh 1 như không dấu nhưng cao hơn, thanh 2 gần dấu sắc, thanh 3 xuống thấp, thanh 4 rơi mạnh từ trên xuống.',
    cau: `
121.25|127.85|ā á ǎ à|cao ngang, lên, xuống thấp, rơi mạnh
129.53|136.29|ō ó ǒ ò|giữ tròn môi suốt bốn tiếng
138.19|144.63|ē é ě è|môi dẹt, miệng hé
146.23|153.57|ī í ǐ ì|khóe môi kéo sang hai bên
154.93|162.09|ū ú ǔ ù|chụm tròn môi
163.56|169.94|ǖ ǘ ǚ ǜ|lưỡi như i, môi như u`,
  },
  {
    id: 'pa-bon-thanh-2', loai: 'phat-am', nhom: 'thanh', cap: '4 thanh', zh: '四声练习', vi: 'Bốn thanh với ma, ba, fei, tiao…',
    vid: 'HxCMA5Y0svc', kenh: 'Millie Mandarin', phep: 'CC BY', tu: 182,
    meo: 'Nhìn chữ và đọc trước, rồi bấm nghe cô giáo trong video để tự kiểm tra. Đưa tay vẽ theo thanh khi đọc sẽ dễ đúng hơn.',
    cau: `
186.30|187.38|mā|thanh 1: cao và ngang
190.31|191.19|má|thanh 2: đi lên
195.26|196.44|mǎ|thanh 3: xuống thấp
200.60|201.33|mà|thanh 4: rơi mạnh, ngắn
205.48|206.54|bā|thanh 1: cao và ngang
210.15|210.98|bá|thanh 2: đi lên
214.45|215.51|bǎ|thanh 3: xuống thấp
218.93|219.60|bà|thanh 4: rơi mạnh, ngắn
223.25|224.20|fēi|thanh 1: cao và ngang
227.15|227.91|féi|thanh 2: đi lên
230.94|231.97|fěi|thanh 3: xuống thấp
234.58|235.20|fèi|thanh 4: rơi mạnh, ngắn
237.66|238.60|tiāo|thanh 1: cao và ngang
241.08|242.05|tiáo|thanh 2: đi lên
244.30|245.49|tiǎo|thanh 3: xuống thấp
247.98|248.75|tiào|thanh 4: rơi mạnh, ngắn
251.42|252.38|huō|thanh 1: cao và ngang
254.82|255.63|huó|thanh 2: đi lên
258.08|259.15|huǒ|thanh 3: xuống thấp
261.70|262.38|huò|thanh 4: rơi mạnh, ngắn
264.74|265.95|māo|thanh 1: cao và ngang
268.56|269.45|máo|thanh 2: đi lên
272.74|273.93|mǎo|thanh 3: xuống thấp
277.02|277.83|mào|thanh 4: rơi mạnh, ngắn
281.01|282.15|qiē|thanh 1: cao và ngang
284.77|285.61|qié|thanh 2: đi lên
288.31|289.70|qiě|thanh 3: xuống thấp
292.70|293.47|qiè|thanh 4: rơi mạnh, ngắn
297.14|298.37|xuē|thanh 1: cao và ngang
300.94|301.78|xué|thanh 2: đi lên
304.97|306.29|xuě|thanh 3: xuống thấp
308.99|309.79|xuè|thanh 4: rơi mạnh, ngắn`,
  },
  {
    id: 'pa-cap-thanh-1', loai: 'phat-am', nhom: 'thanh', cap: 'Thanh 1', zh: '第一声', vi: 'Thanh 1 + thanh 1, 2, 3, 4',
    vid: '25iH3laRkVY', kenh: 'XUE Learning Chinese', tu: 7,
    meo: 'Thanh 1 cao và ngang, giữ đều hơi, không xuống giọng. Thanh đứng sau mới là chỗ đổi: 2 đi lên, 3 xuống thấp, 4 rơi mạnh.',
    cau: `
8.35|11.85|今天|hôm nay
12.91|16.81|春天|mùa xuân
17.71|21.55|飞机|máy bay
22.65|26.83|花开|hoa nở
28.29|32.39|歌声|tiếng hát
33.75|37.59|中国|Trung Quốc
38.82|42.71|今年|năm nay
44.11|47.98|高楼|nhà cao tầng
49.27|53.24|天明|trời sáng
54.61|58.89|花园|vườn hoa
60.37|64.57|身体|cơ thể, sức khỏe
65.81|69.67|方法|phương pháp
70.88|74.87|加水|thêm nước
76.25|80.25|开始|bắt đầu
81.59|85.25|风雨|gió mưa
86.08|89.43|工作|công việc
90.93|94.69|天亮|trời sáng
95.93|99.49|车站|bến xe, nhà ga
100.77|104.28|帮助|giúp đỡ
105.47|108.63|音乐|âm nhạc`,
  },
  {
    id: 'pa-cap-thanh-2', loai: 'phat-am', nhom: 'thanh', cap: 'Thanh 2', zh: '第二声', vi: 'Thanh 2 + thanh 1, 2, 3, 4',
    vid: '25iH3laRkVY', kenh: 'XUE Learning Chinese', tu: 109,
    meo: 'Thanh 2 đi từ giữa lên cao, giống lúc hỏi lại “Hả?”. Đừng đọc thành dấu sắc quá ngắn: kéo giọng lên từ từ.',
    cau: `
109.95|113.93|明天|ngày mai
114.79|118.55|昨天|hôm qua
119.70|123.71|国家|đất nước
124.91|128.93|河边|bờ sông
129.99|134.27|云中|trong mây
135.47|139.27|人民|nhân dân
140.17|143.89|银行|ngân hàng
145.07|149.05|同学|bạn học
150.13|153.84|回国|về nước
154.73|158.49|来临|đến, tới gần
159.63|163.19|苹果|quả táo
164.07|167.87|牛奶|sữa bò
168.93|172.87|白酒|rượu trắng
173.92|177.79|如果|nếu
178.61|182.87|门口|cửa ra vào
184.15|187.29|城市|thành phố
188.53|191.85|文化|văn hóa
193.19|196.31|学校|trường học
197.63|201.15|然后|sau đó
202.25|205.55|实用|thiết thực, hữu dụng`,
  },
  {
    id: 'pa-cap-thanh-3', loai: 'phat-am', nhom: 'thanh', cap: 'Thanh 3', zh: '第三声', vi: 'Thanh 3 + thanh 1, 2, 4',
    vid: '25iH3laRkVY', kenh: 'XUE Learning Chinese', tu: 205,
    meo: 'Đứng trước thanh 1, 2, 4 thì thanh 3 chỉ xuống thấp rồi đọc luôn chữ sau, không vòng lên. Đây là nửa thanh 3.',
    cau: `
206.72|210.77|手机|điện thoại
211.97|215.75|老师|thầy cô giáo
216.91|220.93|小声|nhỏ tiếng
226.73|230.67|演出|biểu diễn
231.65|235.29|雨衣|áo mưa
236.39|240.03|旅游|du lịch
240.89|244.89|起来|đứng dậy
245.79|249.55|好人|người tốt
250.53|254.19|语言|ngôn ngữ
254.93|258.77|以前|trước đây
259.87|263.21|考试|thi, kiểm tra
264.41|267.70|走路|đi bộ
268.83|272.02|主要|chủ yếu
273.15|276.46|准备|chuẩn bị
277.57|281.08|好像|hình như`,
  },
  {
    id: 'pa-cap-thanh-4', loai: 'phat-am', nhom: 'thanh', cap: 'Thanh 4', zh: '第四声', vi: 'Thanh 4 + thanh 1, 2, 3, 4',
    vid: '25iH3laRkVY', kenh: 'XUE Learning Chinese', tu: 281,
    meo: 'Thanh 4 rơi mạnh từ cao xuống thấp, ngắn và dứt khoát. Đừng đọc thành dấu huyền kéo dài.',
    cau: `
282.17|286.04|大家|mọi người
286.97|290.85|认真|chăm chỉ, nghiêm túc
291.89|295.93|看天|ngắm trời
296.77|300.71|电灯|đèn điện
301.39|304.94|看书|đọc sách
305.75|309.15|唱歌|hát
309.89|313.59|问题|vấn đề, câu hỏi
314.07|317.71|大学|đại học
318.43|321.85|去年|năm ngoái
322.53|326.25|面条|mì sợi
326.81|330.35|树林|rừng cây
331.21|335.03|电影|phim
335.62|339.32|下午|buổi chiều
339.99|343.70|糯米|gạo nếp
344.33|348.47|代表|đại biểu
348.99|352.83|自己|bản thân
353.59|356.67|再见|tạm biệt
357.61|360.61|现在|bây giờ
361.37|364.46|世界|thế giới
365.31|368.17|快乐|vui vẻ
369.01|371.91|故事|câu chuyện`,
  },
  {
    id: 'pa-ba-ba', loai: 'phat-am', nhom: 'thanh', cap: 'Thanh 3 + 3', zh: '三声变调', vi: 'Hai thanh 3 liền nhau: 你好, 很好…',
    vid: 'fMQmSWQEvF4', kenh: 'Mandobox', tu: 12,
    meo: 'Hai thanh 3 đứng liền thì chữ đầu đọc thành thanh 2: 你好 viết nǐ hǎo nhưng đọc ní hǎo. Mỗi từ trong video được đọc hai lần.',
    cau: `
12.21|14.26|你好|xin chào
15.99|17.95|很好|rất tốt
19.67|21.65|水果|hoa quả
23.36|25.60|洗澡|tắm
27.06|29.21|洗手|rửa tay
30.65|32.72|打扫|quét dọn
34.39|36.53|小指|ngón út
38.04|40.25|手表|đồng hồ đeo tay
41.63|43.76|米粉|bún, bánh phở
45.32|47.41|冷水|nước lạnh
48.91|50.87|老板|ông chủ, bà chủ
52.67|54.70|果酒|rượu hoa quả
56.24|60.50|我买水果。|Tôi mua hoa quả.`,
  },
  {
    id: 'pa-nhe-1', loai: 'phat-am', nhom: 'thanh', cap: 'Thanh 1 + nhẹ', zh: '轻声 1', vi: 'Thanh nhẹ sau thanh 1: 哥哥, 东西…',
    vid: 'heIEIeOjeNM', kenh: 'Mandobox', tu: 9,
    meo: 'Chữ thứ hai đọc nhẹ và ngắn, chỉ bằng nửa chữ đầu, không còn dấu thanh. Sau thanh 1, tiếng nhẹ rơi xuống thấp hơn một chút.',
    cau: `
9.05|11.00|哥哥|anh trai
12.48|14.33|杯子|cốc
15.96|17.92|桌子|bàn
19.59|21.44|叉子|nĩa
23.13|25.12|梳子|lược
26.60|28.45|东西|đồ vật
29.88|31.84|狮子|sư tử
33.32|35.36|包子|bánh bao
37.02|38.78|靴子|ủng, bốt
40.41|42.50|衣服|quần áo
44.02|45.79|鸽子|chim bồ câu
47.36|49.37|椰子|quả dừa
50.91|53.21|梯子|cái thang
54.83|56.98|蝎子|bọ cạp`,
  },
  {
    id: 'pa-nhe-2', loai: 'phat-am', nhom: 'thanh', cap: 'Thanh 2 + nhẹ', zh: '轻声 2', vi: 'Thanh nhẹ sau thanh 2: 朋友, 名字…',
    vid: 'kk3gOM8Cidg', kenh: 'Mandobox', tu: 9,
    meo: 'Chữ đầu đi lên đủ cao rồi buông nhẹ chữ sau. Đừng đọc 子 thành zǐ: ở đây chỉ là zi rất ngắn.',
    cau: `
8.90|10.87|孩子|trẻ con
12.29|14.17|名字|tên
15.62|17.50|朋友|bạn bè
19.07|21.05|学生|học sinh
22.43|24.53|勺子|thìa
25.82|27.77|鞋子|giày
29.12|30.88|鼻子|mũi
32.51|34.49|盒子|hộp
35.94|37.96|瓶子|chai, lọ
39.17|41.21|房子|ngôi nhà
42.54|44.71|橙子|quả cam
45.83|47.93|桃子|quả đào
49.22|51.31|绳子|sợi dây
52.60|54.74|猴子|con khỉ
55.94|58.34|裙子|váy`,
  },
  {
    id: 'pa-nhe-3', loai: 'phat-am', nhom: 'thanh', cap: 'Thanh 3 + nhẹ', zh: '轻声 3', vi: 'Thanh nhẹ sau thanh 3: 早上, 喜欢…',
    vid: 'FNs5bUajSDw', kenh: 'Mandobox', tu: 9,
    meo: 'Chữ đầu xuống thấp và giữ thấp, chữ sau bật nhẹ lên cao hơn. Đây là chỗ duy nhất tiếng nhẹ nghe cao hơn chữ trước.',
    cau: `
9.15|11.08|姐姐|chị gái
12.45|14.30|早上|buổi sáng
15.90|17.83|晚上|buổi tối
19.62|21.70|喜欢|thích
22.91|24.77|饺子|sủi cảo
26.46|28.70|椅子|ghế
29.93|31.90|耳朵|tai
33.35|35.44|眼睛|mắt
36.90|39.28|毯子|chăn mỏng
40.46|42.38|李子|quả mận
43.95|45.98|尺子|thước kẻ
47.45|49.28|本子|quyển vở
51.08|53.29|领子|cổ áo
54.38|56.50|影子|cái bóng`,
  },
  {
    id: 'pa-nhe-4', loai: 'phat-am', nhom: 'thanh', cap: 'Thanh 4 + nhẹ', zh: '轻声 4', vi: 'Thanh nhẹ sau thanh 4: 弟弟, 妹妹…',
    vid: 'S7_d5HIYfDs', kenh: 'Mandobox', tu: 9,
    meo: 'Chữ đầu rơi mạnh, chữ sau chạm đáy rất nhẹ. Nghe như một tiếng rưỡi chứ không phải hai tiếng.',
    cau: `
9.02|10.87|弟弟|em trai
12.35|14.05|妹妹|em gái
15.68|17.53|帽子|mũ
19.01|20.93|裤子|quần
21.86|24.29|钥匙|chìa khóa
25.74|27.79|筷子|đũa
29.16|31.01|袜子|tất
32.60|34.42|兔子|con thỏ
35.88|37.67|镜子|gương
39.57|41.23|叶子|lá cây
42.60|44.36|护士|y tá
45.86|47.84|柿子|quả hồng
49.26|51.16|柜子|tủ
52.37|54.75|盖子|nắp
55.97|58.36|扣子|cúc áo`,
  },
  {
    id: 'pa-bu', loai: 'phat-am', nhom: 'thanh', cap: 'Biến điệu', zh: '“不”的变调', vi: '不 lúc nào đọc bù, bú, bu?',
    vid: 'bUiDg3Sbr4A', kenh: 'AppsLearn Studio', tu: 49,
    meo: '不 bình thường đọc bù. Đứng trước thanh 4 thì đọc bú: 不对 bú duì, 不要 bú yào. Kẹp giữa hai chữ giống nhau thì đọc nhẹ: 忙不忙 máng bu máng.',
    cau: `
49.84|51.22|不，不！|Không, không!
51.62|52.46|我不|tôi không
52.70|53.52|绝不|tuyệt đối không
54.40|55.32|不安|bất an
55.60|56.64|不听|không nghe
56.84|57.92|不单|không chỉ
58.42|59.45|不凡|phi thường
59.64|60.68|不如|không bằng
60.82|61.92|不详|không rõ
62.24|63.74|不久|không lâu
63.90|65.06|不满|không hài lòng
65.14|66.26|不管|bất kể
77.48|78.44|不必|không cần
78.86|79.82|不够|không đủ
80.18|81.22|不但|không những
81.54|82.58|不对|không đúng
82.74|83.70|不要|đừng, không cần
83.94|84.90|不幸|không may
100.46|101.58|酸不酸|chua không?
101.90|102.86|多不多|nhiều không?
103.10|104.14|忙不忙|bận không?
104.34|105.48|甜不甜|ngọt không?
105.76|106.84|冷不冷|lạnh không?
106.91|107.90|病不病|ốm không?
182.82|184.04|苦不苦|đắng không?
192.38|193.40|热不热|nóng không?`,
  },
  {
    id: 'pa-yi', loai: 'phat-am', nhom: 'thanh', cap: 'Biến điệu', zh: '“一”的变调', vi: '一 lúc nào đọc yī, yí, yì, yi?',
    vid: 'B-N9i6Ojqmg', kenh: 'AppsLearn Studio', tu: 59,
    meo: 'Đếm số, số thứ tự, đứng cuối: yī. Trước thanh 4: yí (一定 yí dìng). Trước thanh 1, 2, 3: yì (一般, 一直, 一起). Kẹp giữa động từ lặp lại thì đọc nhẹ: 听一听 tīng yi tīng.',
    cau: `
59.98|62.33|一、二、三|một, hai, ba
62.83|64.59|三百一十五|ba trăm mười lăm
65.25|66.64|第一名|hạng nhất
67.01|68.23|第一等|hạng một, loại một
68.77|70.57|百里挑一|trăm người mới chọn được một
70.93|72.71|表里如一|trong ngoài như một
72.91|74.79|始终如一|trước sau như một
89.81|91.02|一半|một nửa
91.55|92.61|一道|cùng nhau; một đường
93.07|94.19|一定|nhất định
94.69|95.77|一共|tổng cộng
96.23|97.27|一刻|mười lăm phút
97.73|98.99|一个人|một người
115.09|116.37|一般|bình thường
116.80|118.14|一边|một bên; vừa…
118.39|119.69|一些|một vài
120.15|121.53|一同|cùng nhau
121.84|123.17|一直|luôn luôn; thẳng
123.64|124.95|一时|nhất thời
125.61|126.96|一起|cùng nhau
127.40|128.71|一早|từ sáng sớm
129.06|130.41|一场|một trận, một buổi
147.05|148.21|听一听|nghe thử
148.37|149.59|说一说|nói thử
149.91|151.11|穿一穿|mặc thử
151.39|152.53|翻一翻|lật xem
152.71|153.89|吃一吃|ăn thử
154.13|155.39|修一修|sửa một chút
233.56|234.86|万一|lỡ như
245.43|246.89|二十一|hai mươi mốt
247.01|248.09|想一想|nghĩ xem
251.53|252.75|猜一猜|đoán xem`,
  },
  {
    id: 'pa-cap-zh-ch-sh-r', loai: 'phat-am', nhom: 'cap', cap: 'zh ch · sh r', zh: 'zh / ch，sh / r', vi: 'Phân biệt zh với ch, sh với r',
    vid: 'dpQ3IMd4AMg', kenh: 'Grace Mandarin Chinese', tu: 381,
    meo: 'Bốn âm cùng cong lưỡi. zh không bật hơi, ch bật hơi mạnh. sh chỉ có tiếng gió, r thì đặt tay lên cổ thấy rung. Trong video mỗi cặp được đọc hai lượt.',
    cau: `
381.30|388.28|知道 吃饭|biết · ăn cơm
388.36|395.60|直到 迟到|mãi đến · đến muộn
407.55|414.65|势力 日历|thế lực · tờ lịch
414.72|421.40|柿子 日子|quả hồng · ngày tháng`,
  },
  {
    id: 'pa-cap-zh-j', loai: 'phat-am', nhom: 'cap', cap: 'zh ch sh · j q x', zh: 'zh ch sh / j q x', vi: 'Phân biệt zh ch sh với j q x',
    vid: '05BMKdxHjp8', kenh: 'Grace Mandarin Chinese', tu: 298,
    meo: 'zh ch sh: cong đầu lưỡi lên. j q x: đầu lưỡi đặt sau răng dưới, khóe môi kéo sang hai bên như đang cười. Trong video mỗi cặp được đọc hai lượt.',
    cau: `
298.65|306.50|执行 机型|thực hiện · dòng máy
307.10|314.40|日志 日记|nhật ký ghi chép · nhật ký
327.02|333.50|迟到 骑到|đến muộn · đạp xe tới
333.53|340.60|鸡翅 机器|cánh gà · máy móc
363.94|371.85|潮湿 朝西|ẩm ướt · quay về hướng tây
372.00|379.20|演示 演戏|trình diễn, làm mẫu · diễn kịch`,
  },
  {
    id: 'pa-cap-z-c-s', loai: 'phat-am', nhom: 'cap', cap: 'z · c · s', zh: 'z / s，z / c', vi: 'Phân biệt z với s, z với c',
    vid: '-69O93VF404', kenh: 'Grace Mandarin Chinese', tu: 236,
    meo: 'Cả ba âm để lưỡi thẳng sau răng. z chặn hơi rồi nhả nhẹ, c nhả hơi thật mạnh, s để gió ra đều không chặn.',
    cau: `
236.92|238.30|自私|ích kỷ
244.09|245.50|孙子|cháu trai
251.08|252.37|紫色|màu tím
269.82|271.05|早餐|bữa sáng
276.39|277.74|存在|tồn tại
282.90|284.32|自从|từ khi`,
  },
  {
    id: 'pa-zh-ch-sh', loai: 'phat-am', nhom: 've', cap: 'zh ch sh · s', zh: '四和十', vi: 'Bốn và mười',
    vid: 'WNkYLGoUSlk', kenh: '博学教育', phep: 'CC BY', tu: 138,
    meo: '四 sì: đầu lưỡi thẳng, chạm sau răng. 十 shí: cong đầu lưỡi lên vòm miệng. Đọc chậm từng vế trước, đúng rồi mới nhanh dần.',
    cau: `
139.0|140.3|四是四|Bốn là bốn
140.5|142.0|十是十|Mười là mười
142.3|144.1|十四是十四|Mười bốn là mười bốn
144.4|146.5|四十是四十|Bốn mươi là bốn mươi
146.8|149.2|不能把十四说成四十|Đừng nói mười bốn thành bốn mươi
149.3|152.4|也不能把四十说成十四|Cũng đừng nói bốn mươi thành mười bốn`,
  },
  {
    id: 'pa-n-l', loai: 'phat-am', nhom: 've', cap: 'n · l', zh: '刘奶奶和牛奶奶', vi: 'Bà Lưu và bà Ngưu',
    vid: 'cyemZxt6ouA', kenh: '博学教育', phep: 'CC BY', tu: 49,
    meo: 'n: hơi đi ra đằng mũi, bịt mũi lại là không đọc được. l: hơi đi ra hai bên lưỡi, bịt mũi vẫn đọc bình thường.',
    cau: `
49.5|55.2|!刘 牛 榴|họ Lưu, con bò, chữ “lựu” trong 榴莲 (sầu riêng)
64.4|68.1|刘奶奶找牛奶奶买榴莲牛奶|Bà Lưu tìm bà Ngưu mua sữa sầu riêng
68.4|72.0|牛奶奶给刘奶奶拿榴莲牛奶|Bà Ngưu lấy sữa sầu riêng cho bà Lưu
150.4|152.4|榴莲流奶牛角包|Bánh sừng bò sầu riêng chảy sữa
152.6|154.7|流奶榴莲牛角包|Bánh sừng bò chảy sữa sầu riêng
154.8|157.4|牛角流奶榴莲包|Bánh sầu riêng chảy sữa hình sừng bò`,
  },
  {
    id: 'pa-z-c-s', loai: 'phat-am', nhom: 've', cap: 'z c s · zh sh', zh: '四个小孩子', vi: 'Bốn bạn nhỏ đi chợ',
    vid: 'tE_1YdXcjf8', kenh: '博学教育', phep: 'CC BY', tu: 128,
    meo: 'Trong bài có ba chữ phải cong lưỡi: 市 shì, 柿 shì, 只 zhī. Các chữ 四, 子, 滋 thì để lưỡi thẳng sau răng.',
    cau: `
129.0|132.5|四个小孩子，拿着小篮子|Bốn bạn nhỏ, cầm chiếc làn nhỏ
132.8|136.4|来到小集市，要买红柿子|đi đến chợ nhỏ, muốn mua hồng chín đỏ
136.6|140.4|每人买四只，回家乐滋滋|Mỗi bạn mua bốn quả, về nhà vui hớn hở`,
  },
  {
    id: 'pa-an-ang', loai: 'phat-am', nhom: 've', cap: 'an · ang', zh: '扁担和板凳', vi: 'Đòn gánh và ghế dài',
    vid: 'bKBsm8vdxv8', kenh: '博学教育', phep: 'CC BY', tu: 91,
    meo: 'an: đầu lưỡi chạm lên sau răng trên, miệng khép lại. ang: cuống lưỡi nâng lên, miệng vẫn mở rộng đến hết tiếng.',
    cau: `
107.70|108.95|扁担长|Đòn gánh dài
109.10|110.35|板凳宽|Ghế băng rộng
110.52|113.15|扁担想绑在板凳上|Đòn gánh muốn buộc vào ghế băng
113.38|116.62|板凳不让扁担绑在板凳上|Ghế băng không cho đòn gánh buộc vào ghế băng
116.73|119.80|扁担偏要绑在板凳上|Đòn gánh cứ nhất quyết buộc vào ghế băng`,
  },
  {
    id: 'pa-in-ing', loai: 'phat-am', nhom: 've', cap: 'in · ing', zh: '满天星', vi: 'Sao đầy trời',
    vid: 'OVgM7AEDSds', kenh: '博学教育', phep: 'CC BY', tu: 110,
    meo: 'in: kết thúc ở đầu lưỡi, như “in” tiếng Việt. ing: kết thúc ở cuống lưỡi, hơi ra đằng mũi, miệng vẫn mở. Chú ý 星, 晶, 明, 清 là ing, còn 银 là in.',
    cau: `
111.25|113.94|望月空，满天星|Ngắm trời trăng, sao đầy trời
114.28|116.88|亮闪闪，亮晶晶|Sáng lấp lánh, sáng long lanh
117.22|119.44|好像那，小银灯|Giống như những ngọn đèn bạc nhỏ
119.70|122.06|仔细看，看分明|Nhìn cho kỹ, nhìn cho rõ
122.31|124.22|大大小小，密密麻麻|Lớn lớn nhỏ nhỏ, chi chít khắp nơi
124.28|127.80|闪闪烁烁，数也数不清|Lấp la lấp lánh, đếm mãi không hết`,
  },
  {
    id: 'pa-putao', loai: 'phat-am', nhom: 've', cap: 'b / p', zh: '葡萄皮儿', vi: 'Ăn nho không nhả vỏ nho',
    vid: 'nikvl5cK8Oc', kenh: 'FROGLANG', tu: 9,
    meo: 'p bật hơi mạnh: để tờ giấy trước miệng, đọc pú thì giấy bay, đọc bù thì giấy đứng yên. Đọc chậm cho rõ trước, rồi theo bản nhanh ở cuối.',
    cau: `
9.25|10.6|葡萄皮儿|Vỏ nho
13.26|16.35|吃葡萄不吐葡萄皮儿，|Ăn nho không nhả vỏ nho,
16.65|20.05|不吃葡萄倒吐葡萄皮儿。|không ăn nho lại nhả vỏ nho.
28.25|32|吃葡萄不吐葡萄皮儿，不吃葡萄倒吐葡萄皮儿。|Cả câu, đọc nhanh`,
  },
  {
    id: 'pa-chen-cheng', loai: 'phat-am', nhom: 've', cap: 'en / eng', zh: '姓陈和姓程', vi: 'Họ Trần và họ Trình',
    vid: 'Nx7CtNrf5uE', kenh: '博学教育', phep: 'CC BY', tu: 94,
    meo: 'en đóng bằng đầu lưỡi chạm lợi trên (giống “ân”). eng mở miệng hơn, hơi ra sau cổ, lưỡi không chạm lợi (giống “âng”).',
    cau: `
94.9|98.05|姓陈不能说成姓程，|Họ Trần không được nói thành họ Trình,
98.32|101.1|姓程不能说成姓陈，|họ Trình không được nói thành họ Trần,
101.43|105.55|禾木是程，耳东是陈，|chữ 禾 với chữ 木 gợi nhớ họ Trình, chữ 耳 với chữ 东 là họ Trần,
105.8|110.3|如果陈程不分，就会认错人。|nếu không phân biệt Trần với Trình thì sẽ nhận nhầm người.`,
  },
  {
    id: 'pa-qi-jia-yi', loai: 'phat-am', nhom: 've', cap: 'j / q', zh: '七加一，七减一', vi: 'Bảy cộng một, bảy trừ một',
    vid: '5PfIV-mRFAw', kenh: '博学教育', phep: 'CC BY', tu: 90,
    meo: 'j và q cùng chỗ đặt lưỡi: mặt lưỡi áp lên vòm trên. j không bật hơi (jiā, jiǎn), q bật hơi thật mạnh (qī).',
    cau: `
90.8|93.35|七加一，七减一，|Bảy cộng một, bảy trừ một,
93.43|95.9|加完减完等于几？|cộng xong trừ xong bằng mấy?
95.95|98.15|七加一，七减一，|Bảy cộng một, bảy trừ một,
98.2|100.7|加完减完还是七。|cộng xong trừ xong vẫn là bảy.`,
  },
  {
    id: 'pa-qijiang-xijiang', loai: 'phat-am', nhom: 've', cap: 'q / x', zh: '漆匠和锡匠', vi: 'Thợ sơn và thợ thiếc',
    vid: '_GFL9c8vaXA', kenh: '博学教育', phep: 'CC BY', tu: 96,
    meo: 'q bật một luồng hơi mạnh rồi mới ra i (qī). x chỉ cho hơi xì nhẹ qua kẽ lưỡi, không bật (xī), miệng kéo ngang như đang cười.',
    cau: `
96.43|99.1|东边来了个漆匠卖漆，|Phía đông có bác thợ sơn đến bán sơn,
99.32|102.15|西边来了个锡匠卖锡。|phía tây có bác thợ thiếc đến bán thiếc.
102.46|105.2|漆匠说锡匠偷了他的漆，|Thợ sơn bảo thợ thiếc trộm sơn của mình,
105.42|108.4|锡匠说漆匠偷了他的锡。|thợ thiếc bảo thợ sơn trộm thiếc của mình.
108.65|111.8|倒不知是锡匠偷了漆匠的漆，|Chẳng biết là thợ thiếc trộm sơn của thợ sơn,
111.88|114.5|还是漆匠偷了锡匠的锡。|hay thợ sơn trộm thiếc của thợ thiếc.`,
  },
  {
    id: 'pa-nv-xiao-lv', loai: 'phat-am', nhom: 've', cap: 'i / ü', zh: '女小吕和女老李', vi: 'Cô Lữ trẻ và cô Lý già',
    vid: 'hZG4Eev-qBw', kenh: '博学教育', phep: 'CC BY', tu: 85,
    meo: 'Đọc i, giữ nguyên lưỡi rồi chu tròn môi lại là ra ü. lǐ (李) môi dẹt, lǚ (吕) môi tròn.',
    cau: `
85.8|89.1|体育局穿绿雨衣的女小吕，|Cô Lữ ở sở thể dục, người mặc áo mưa xanh,
89.3|92.45|去找穿绿运动衣的女老李。|đi tìm cô Lý mặc áo thể thao xanh.
92.92|95.4|女小吕没找到女老李，|Cô Lữ không tìm thấy cô Lý,
95.58|99.1|女老李也没见着女小吕。|cô Lý cũng chẳng gặp được cô Lữ.`,
  },
  {
    id: 'pa-chuan-chuang', loai: 'phat-am', nhom: 've', cap: 'uan / uang', zh: '船和床', vi: 'Con thuyền và cái giường',
    vid: '2oXq_x_3WGQ', kenh: '博学教育', phep: 'CC BY', tu: 155,
    meo: 'uan (船 chuán) khép lại bằng đầu lưỡi, giống “oan”. uang (床 chuáng, 撞 zhuàng) mở rộng miệng, âm vang trong mũi, giống “oang”.',
    cau: `
155.65|157.6|那边划来一艘船，|Bên kia chèo tới một con thuyền,
157.74|160.05|这边漂去一张床。|bên này trôi đi một cái giường.
160.42|162.65|船床河中互相撞，|Thuyền với giường va nhau giữa sông,
162.77|164.6|不知船撞床，|chẳng biết thuyền đâm giường,
164.65|166.35|还是床撞船。|hay giường đâm thuyền.`,
  },
];
