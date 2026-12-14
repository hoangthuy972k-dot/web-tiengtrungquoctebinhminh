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
];
