// ============ TU DIEN NHO: moi tu trong game -> [pinyin, nghia trong ngu canh]. dung.js bao neu con chu chua co phien am. ============
// Cat cau theo tu dai nhat, nen cum can nghia rieng thi ghi ca cum (vd 一把剑). Nghia '' = khong ghi gi ben duoi.
const TU = {
  我: ['wǒ', 'mình'], 我们: ['wǒmen', 'chúng mình'], 我的: ['wǒ de', 'của ta'], 想: ['xiǎng', 'muốn'], 去: ['qù', 'đi đến'], 坐: ['zuò', 'đi (tàu)'], 很长: ['hěn cháng', 'rất dài'], 很高: ['hěn gāo', 'rất cao'], 也: ['yě', 'cũng'], 不到: ['bú dào', 'chưa đến'], 非: ['fēi', 'không phải'], 好汉: ['hǎohàn', 'hảo hán'],
  往: ['wǎng', 'về phía'], 东: ['dōng', 'đông'], 西: ['xī', 'tây'], 南: ['nán', 'nam'], 北: ['běi', 'bắc'], 一站: ['yí zhàn', '1 ga'], 两站: ['liǎng zhàn', '2 ga'], 三站: ['sān zhàn', '3 ga'], 先: ['xiān', 'trước tiên'], 再: ['zài', 'rồi'], 回: ['huí', 'quay lại'], 人民广场: ['Rénmín Guǎngchǎng', 'Q. trường Nhân dân'], 然后: ['ránhòu', 'sau đó'],
  在哪儿: ['zài nǎr', 'ở đâu'], 没有: ['méiyǒu', 'không có'], 怎么: ['zěnme', 'làm sao'], 拿: ['ná', 'cầm'], 东西: ['dōngxi', 'đồ vật'], 不能: ['bù néng', 'không thể'], 走路: ['zǒulù', 'đi bộ'], 请: ['qǐng', 'xin'], 给我: ['gěi wǒ', 'cho ta'], 一把剑: ['yì bǎ jiàn', 'một thanh kiếm'], 真冷啊: ['zhēn lěng a', 'lạnh quá'], 好朋友: ['hǎo péngyou', 'bạn thân'], 是: ['shì', 'là'], 一匹马: ['yì pǐ mǎ', 'một con ngựa'],
  要: ['yào', 'muốn'], 米饭: ['mǐfàn', 'cơm'], 椅子: ['yǐzi', 'cái ghế'], 苹果: ['píngguǒ', 'quả táo'], 面条: ['miàntiáo', 'mì sợi'], 手机: ['shǒujī', 'điện thoại'], 书: ['shū', 'sách'], 牛奶: ['niúnǎi', 'sữa'], 茶: ['chá', 'trà'], 衣服: ['yīfu', 'quần áo'], 猫: ['māo', 'mèo'], 电脑: ['diànnǎo', 'máy tính'], 鸟: ['niǎo', 'chim'], 狗: ['gǒu', 'chó'], 杯子: ['bēizi', 'cái cốc'],
  我要: ['wǒ yào', 'mình muốn'], 两块: ['liǎng kuài', '2 miếng'], 一块: ['yí kuài', '1 miếng'], 和: ['hé', 'và'], 一条: ['yì tiáo', '1 con'], 三个: ['sān gè', '3 quả'], 一棵: ['yì kē', '1 cây'], 不吃: ['bù chī', 'không ăn'], 来: ['lái', 'cho mình'], 两个: ['liǎng gè', '2 củ'], 一个: ['yí gè', '1 quả'], 四片: ['sì piàn', '4 lát'], 不要: ['bú yào', 'không lấy'],
  绿茶: ['lǜchá', 'trà xanh'], 怕热: ['pà rè', 'sợ nóng'], 用: ['yòng', 'dùng'], 八十度: ['bāshí dù', '80 độ'], 七十五度: ['qīshíwǔ dù', '75 độ'], 的: ['de', ''], 放: ['fàng', 'cho vào'], 三克: ['sān kè', '3 gam'], 一克: ['yí kè', '1 gam'], 等: ['děng', 'đợi'], 两分钟: ['liǎng fēnzhōng', '2 phút'], 一分钟: ['yì fēnzhōng', '1 phút'], 小朋友: ['xiǎopéngyǒu', 'bạn nhỏ'], 喝: ['hē', 'uống'], 淡茶: ['dànchá', 'trà loãng'], 就好: ['jiù hǎo', 'là được'], 跟: ['gēn', 'với'], 第一杯: ['dì yī bēi', 'chén thứ nhất'], 一样: ['yíyàng', 'giống nhau'], 可是: ['kěshì', 'nhưng'], 多放: ['duō fàng', 'cho thêm'], 多等: ['duō děng', 'đợi thêm'], 时间: ['shíjiān', 'thời gian'],
  左: ['zuǒ', 'trái'], 右: ['yòu', 'phải'], 前: ['qián', 'trước'], 走: ['zǒu', 'đi'], 一直: ['yìzhí', 'cứ thẳng'], 有: ['yǒu', 'có'], 都: ['dōu', 'đều'], 水牛: ['shuǐniú', 'con trâu'], 在过河: ['zài guò hé', 'đang qua sông'], 等一下: ['děng yíxià', 'đợi một chút'],
  十块钱: ['shí kuài qián', '10 tệ'], 八块钱: ['bā kuài qián', '8 tệ'], 一把: ['yì bǎ', '1 bó'], 两把: ['liǎng bǎ', '2 bó'], 三把: ['sān bǎ', '3 bó'], 这种: ['zhè zhǒng', 'loại này'], 一朵: ['yì duǒ', '1 bông'], 四朵: ['sì duǒ', '4 bông'], 买: ['mǎi', 'mua'], 十五块: ['shíwǔ kuài', '15 tệ'], 六块: ['liù kuài', '6 tệ'], 五十块: ['wǔshí kuài', '50 tệ'], 四块: ['sì kuài', '4 tệ'], 白花: ['bái huā', 'hoa trắng'], 一共: ['yígòng', 'tổng cộng'], 多少钱: ['duōshao qián', 'bao nhiêu tiền'], 今天: ['jīntiān', 'hôm nay'], 便宜: ['piányi', 'rẻ hơn'],
  北京人: ['Běijīng rén', 'người Bắc Kinh'], 请你: ['qǐng nǐ', 'mời em'], 吃: ['chī', 'ăn'], 什么: ['shénme', 'gì'], 在: ['zài', 'ở'], 中国: ['Zhōngguó', 'Trung Quốc'], 哪边: ['nǎ biān', 'phía nào'], 东边: ['dōngbian', 'phía đông'], 西边: ['xībian', 'phía tây'], 北边: ['běibian', 'phía bắc'], 中间: ['zhōngjiān', 'ở giữa'], 最喜欢: ['zuì xǐhuan', 'thích nhất'], 的时候: ['de shíhou', 'lúc'], 很多人: ['hěn duō rén', 'nhiều người'], 说: ['shuō', 'nói'], 太: ['tài', 'quá'], 了: ['le', ''], 远: ['yuǎn', 'xa'], 龙井: ['Lóngjǐng', 'Long Tỉnh'], 一种: ['yì zhǒng', 'một loại'], 水果: ['shuǐguǒ', 'hoa quả'], 冬天: ['dōngtiān', 'mùa đông'], 怎么样: ['zěnmeyàng', 'thế nào'], 很冷: ['hěn lěng', 'rất lạnh'], 很热: ['hěn rè', 'rất nóng'], 不冷不热: ['bù lěng bú rè', 'không lạnh không nóng'], 常常: ['chángcháng', 'thường'], 下雨: ['xià yǔ', 'có mưa'], 早上: ['zǎoshang', 'buổi sáng'], 晚上: ['wǎnshang', 'buổi tối'], 半夜: ['bànyè', 'nửa đêm'], 下午五点: ['xiàwǔ wǔ diǎn', '5 giờ chiều'], 为什么: ['wèishénme', 'vì sao'], 叫: ['jiào', 'gọi là'], 小蛮腰: ['xiǎo mányāo', 'eo thon'], 服务员: ['fúwùyuán', 'phục vụ ơi'], 越南: ['Yuènán', 'Việt Nam'],
  上海中心: ['Shànghǎi Zhōngxīn', 'Tháp Thượng Hải'], 外滩: ['Wàitān', 'Bến Thượng Hải'], 长安: ["Cháng'ān", 'Trường An'], 兵马俑: ['bīngmǎyǒng', 'tượng binh mã'], 兵: ['bīng', 'lính'], 俑: ['yǒng', 'tượng chôn theo'], 大熊猫: ['dàxióngmāo', 'gấu trúc lớn'], 天府之国: ['tiānfǔ zhī guó', 'xứ sở trời cho'], 李子坝: ['Lǐzǐbà', 'ga Lý Tử Bá'], 长江: ['Cháng Jiāng', 'Trường Giang'], 上有天堂: ['shàng yǒu tiāntáng', 'trên có thiên đường'], 下有苏杭: ['xià yǒu Sū Háng', 'dưới có Tô Hàng'], 龙井茶: ['lóngjǐngchá', 'trà Long Tỉnh'], 苏东坡: ['Sū Dōngpō', 'Tô Đông Pha'], 苏: ['Sū', 'Tô Châu'], 杭: ['Háng', 'Hàng Châu'], 桂: ['guì', 'cây quế'], 林: ['lín', 'rừng'], 桂林山水甲天下: ['Guìlín shānshuǐ jiǎ tiānxià', 'non nước Quế Lâm nhất thiên hạ'], 甲: ['jiǎ', 'đứng đầu'], 昆明: ['Kūnmíng', 'Côn Minh'], 丽江古城: ['Lìjiāng gǔchéng', 'cổ thành Lệ Giang'], 过桥: ['guò qiáo', 'qua cầu'], 云: ['yún', 'mây'], 松花江: ['Sōnghuā Jiāng', 'sông Tùng Hoa'], 冰城: ['bīngchéng', 'thành phố băng'], 春城: ['chūnchéng', 'thành phố mùa xuân'], 山城: ['shānchéng', 'thành phố núi'], 羊城: ['yángchéng', 'thành phố dê'],
  春: ['chūn', 'mùa xuân'], 麻: ['má', 'tê'], 腰: ['yāo', 'eo'], 羊: ['yáng', 'dê'], 早: ['zǎo', 'sớm'], 山: ['shān', 'núi'], 城: ['chéng', 'thành phố'], 重: ['chóng', 'hai lần'], 庆: ['qìng', 'mừng vui'], 上: ['shàng', 'lên'], 海: ['hǎi', 'biển'], 安: ['ān', 'bình yên'], 京: ['jīng', 'kinh đô'], 喝早茶: ['hē zǎochá', 'uống trà sáng'], 元: ['yuán', 'tệ'], 地铁: ['dìtiě', 'tàu điện ngầm'], 停: ['tíng', 'dừng'], 玫瑰: ['méigui', 'hoa hồng'], 花: ['huā', 'hoa'], 石头: ['shítou', 'đá'], 肠粉: ['chángfěn', 'bánh cuốn'], 蛋挞: ['dàntà', 'tart trứng'],
  漓江: ['Lí Jiāng', 'sông Li'], 丽江: ['Lìjiāng', 'Lệ Giang'], 广州塔: ['Guǎngzhōu Tǎ', 'Tháp Quảng Châu'], 冰雪大世界: ['Bīngxuě Dàshìjiè', 'Thế giới băng tuyết'], 陕西: ['Shǎnxī', 'Thiểm Tây'], 四川: ['Sìchuān', 'Tứ Xuyên'], 浙江: ['Zhèjiāng', 'Chiết Giang'], 广西: ['Guǎngxī', 'Quảng Tây'], 黑龙江: ['Hēilóngjiāng', 'Hắc Long Giang'], 广东: ['Guǎngdōng', 'Quảng Đông']
};
for (const n of NOI) {
  const them = (w, py, vi) => { if (!TU[w] && !/…/.test(w)) TU[w] = [py, vi]; };
  them(n.zh, n.py, n.vi); them(n.mon[0], n.mon[1], n.mon[2]); n.tu.forEach(t => them(...t));
}
const DAI_NHAT = Math.max(...Object.keys(TU).map(w => w.length)), LA_HAN = /[一-龥]/;
// Cat chuoi (co the lan tieng Viet) thanh [{ w, py, vi } | { chu }]
function tach(s) {
  const ra = []; let i = 0;
  while (i < s.length) {
    if (!LA_HAN.test(s[i])) { let j = i; while (j < s.length && !LA_HAN.test(s[j])) j++; ra.push({ chu: s.slice(i, j) }); i = j; continue; }
    let d = Math.min(DAI_NHAT, s.length - i); while (d > 1 && !TU[s.substr(i, d)]) d--;
    const w = s.substr(i, d), t = TU[w]; ra.push({ w, py: t ? t[0] : '', vi: t ? t[1] : '', la: !t }); i += d;
  }
  return ra;
}
const oTu = (w, py, vi, them = '') => `<span class="tt"${them}><i class="py">${py || '&nbsp;'}</i><span class="zh">${w}</span><small class="ng">${vi || '&nbsp;'}</small></span>`;
// 1 tu: pinyin / chu / nghia (tu ghep chua co trong tu dien thi noi cac phan)
function chuTu(w) { const a = tach(w); return TU[w] ? oTu(w, ...TU[w]) : oTu(w, a.map(x => x.py || x.chu || '').join(' '), a.map(x => x.vi || '').filter(Boolean).join(' ')); }
// Ca cau chu Han: moi tu 1 cot, cham de nghe rieng tu do. Dau cau dinh vao tu dung truoc (hoac mo ngoac dinh tu sau).
function chuCau(s) {
  const a = tach(s), cot = []; let mo = '';
  a.forEach(x => { if (x.w) { cot.push({ ...x, hien: mo + x.w }); mo = ''; } else { const m = x.chu.match(/^([^“(]*)([“(]?)$/), dau = m ? m[1] : x.chu; if (cot.length) cot[cot.length - 1].hien += dau; else mo += dau; if (m) mo += m[2]; } });
  return `<span class="cau">${cot.map(c => oTu(c.hien, c.py, c.vi, ` data-noi="${c.w}"`)).join('')}</span>`;
}
// Chu Han nam trong cau tieng Viet: pinyin nho tren dau chu
const chuRu = s => tach(s).map(x => x.w ? `<ruby class="zh">${x.w}<rt>${x.py}</rt></ruby>` : x.chu).join('');
