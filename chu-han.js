/* Thông tin thêm cho một chữ Hán (hộp xem chữ ở tab "Chữ Hán" trang cấp độ, app.js ctMoChu) — 2026-12-26.
   GET /api/thong-tin-chu/:chu → { chu, hv, py, deNham:[{c,hv,py}], thanhPhan:[{p, chu:[{c,hv}]}] }
   - hv: âm Hán Việt của CHỮ, rút từ âm Hán Việt của TỪ trong dữ liệu bài (public/js/*-data.js, trường "hv"):
     từ có số âm tiết = số chữ thì gán từng âm cho từng chữ, lấy âm gặp nhiều nhất (không soạn tay, tự cập nhật khi thêm bài).
   - py: pinyin-pro (âm thường gặp nhất).
   - deNham: nhóm chữ nhìn giống nhau học sinh Việt hay nhầm (bảng DE_NHAM soạn tay bên dưới).
   - thanhPhan: chữ khác có cùng thành phần, theo bảng phân tích chữ của trò Ghép bộ thủ (public/js/tro-nha-bothu-data.js).
   Mọi bảng dựng lần gọi đầu rồi giữ trong bộ nhớ. */
const fs = require('fs');
const path = require('path');

const DE_NHAM = [
  '己已巳', '未末', '土士', '人入八', '大太犬', '天夫', '日曰', '目自白', '买卖', '休体', '午牛', '王玉主',
  '问间闻们', '千干于', '刀力', '免兔晚', '贝见', '鸟乌', '拔拨', '今令', '折拆析', '候侯', '即既', '晴请清情睛',
  '住往', '历厉', '辨辩辫', '戊戌戍', '旦且', '准淮', '找我', '玩完', '坐座', '吧把爸爬', '妈吗码骂', '他她它',
  '跟根很', '场汤扬杨', '话活', '钱线浅', '课棵颗', '待侍持特', '处外', '季李', '由甲申田', '办为', '儿几', '厂广',
  '熟热', '喝渴', '祝视', '衣农', '礼社', '师帅', '乒乓兵', '汽气', '风凤', '怕拍', '象像', '做作', '带常', '第弟',
  '题提', '球求救', '包抱跑饱', '刻该孩', '拿拾', '夏复', '酒洒', '要耍', '鸣呜', '贫贪', '输偷', '壁璧', '冶治',
  '毫毛', '暑署', '幸辛', '竟竞', '慕幕墓暮募', '浇烧绕晓', '检险验脸'
];

// am Han Viet cua bo thu / thanh phan khong dung rieng thanh tu (khong co trong du lieu bai)
const HV_THEM = { '讠': 'ngôn', '彳': 'xích', '亻': 'nhân', '氵': 'thủy', '扌': 'thủ', '忄': 'tâm', '艹': 'thảo', '辶': 'sước', '宀': 'miên',
  '纟': 'mịch', '钅': 'kim', '饣': 'thực', '礻': 'thị', '衤': 'y', '犭': 'khuyển', '阝': 'phụ', '冫': 'băng', '刂': 'đao', '灬': 'hỏa',
  '疒': 'nạch', '尸': 'thi', '巳': 'tỵ', '亍': 'xúc', '攵': 'phộc', '夂': 'tri', '隹': 'chuy', '罒': 'võng', '癶': 'bát', '冖': 'mịch',
  '亠': 'đầu', '勹': 'bao', '匕': 'chủy', '卩': 'tiết', '厶': 'tư', '彐': 'kệ', '彡': 'sam', '廴': 'dẫn', '爫': 'trảo', '耂': 'lão', '丬': 'tường',
  '廾': 'củng', '弋': 'dặc', '殳': 'thù', '戈': 'qua', '斤': 'cân', '欠': 'khiếm', '歹': 'ngạt', '皿': 'mãnh', '禾': 'hòa', '穴': 'huyệt', '酉': 'dậu' };

module.exports = function (app, { PUBLIC_DIR }) {
  let bang = null;
  let pinyin = null;
  try { pinyin = require('pinyin-pro').pinyin; } catch (e) { pinyin = null; }
  const laHan = (c) => /[\u3400-\u9fff]/.test(c);

  function dung() {
    if (bang) return bang;
    const phieu = new Map(); // chu -> Map(am -> so lan)
    const thu = path.join(PUBLIC_DIR, 'js');
    for (const ten of fs.readdirSync(thu)) {
      if (!/-data\.js$/.test(ten)) continue;
      let s = '';
      try { s = fs.readFileSync(path.join(thu, ten), 'utf8'); } catch (e) { continue; }
      const re = /"(zh|hv)"\s*:\s*"([^"]*)"/g;
      let m, zh = '';
      while ((m = re.exec(s))) {
        if (m[1] === 'zh') { zh = m[2]; continue; }
        if (!zh) continue;
        const tu = zh; zh = '';
        const chu = Array.from(tu).filter(laHan), am = m[2].trim().toLowerCase().split(/[\s-]+/).filter(Boolean);
        if (!chu.length || chu.length !== am.length || chu.length !== Array.from(tu).length) continue; // chi tu toan chu Han, so am = so chu
        chu.forEach((c, i) => {
          const a = am[i].replace(/[^a-zà-ỹđ]/gi, '');
          if (!a) return;
          let p = phieu.get(c);
          if (!p) { p = new Map(); phieu.set(c, p); }
          p.set(a, (p.get(a) || 0) + 1);
        });
      }
    }
    const hv = new Map(Object.entries(HV_THEM));
    for (const [c, p] of phieu) hv.set(c, [...p.entries()].sort((a, b) => b[1] - a[1])[0][0]);

    // bang phan tich chu cua tro Ghep bo thu: '好⿰女子' -> thanh phan 女, 子
    const thanhPhanCua = new Map(), chuCo = new Map();
    try {
      const s = fs.readFileSync(path.join(PUBLIC_DIR, 'js', 'tro-nha-bothu-data.js'), 'utf8');
      const re = /([\u4e00-\u9fa5])([\u2ff0-\u2ffb][\u2ff0-\u2ffb\u4e00-\u9fa5]*)/g;
      let m;
      while ((m = re.exec(s))) {
        const c = m[1], ps = [...new Set(Array.from(m[2]).filter(laHan))];
        if (thanhPhanCua.has(c)) continue;
        thanhPhanCua.set(c, ps);
        ps.forEach((p) => { if (!chuCo.has(p)) chuCo.set(p, []); if (!chuCo.get(p).includes(c)) chuCo.get(p).push(c); });
      }
    } catch (e) { /* khong co bang thi bo qua */ }

    const nhom = new Map();
    DE_NHAM.forEach((g) => Array.from(g).forEach((c) => { if (!nhom.has(c)) nhom.set(c, new Set()); Array.from(g).forEach((x) => { if (x !== c) nhom.get(c).add(x); }); }));
    bang = { hv, thanhPhanCua, chuCo, nhom };
    return bang;
  }
  function amPy(c) {
    if (!pinyin) return '';
    try { return pinyin(c, { toneType: 'symbol' }) || ''; } catch (e) { return ''; }
  }
  function mot(c) { const b = dung(); return { c, hv: b.hv.get(c) || '', py: amPy(c) }; }

  app.get('/api/thong-tin-chu/:chu', (req, res) => {
    const c = String(req.params.chu || '');
    if ([...c].length !== 1 || !laHan(c)) return res.status(400).json({ error: 'Một chữ Hán thôi' });
    const b = dung();
    const deNham = [...(b.nhom.get(c) || [])].map(mot);
    const thanhPhan = (b.thanhPhanCua.get(c) || []).map((p) => ({
      p, hv: b.hv.get(p) || '',
      chu: (b.chuCo.get(p) || []).filter((x) => x !== c).slice(0, 8).map((x) => ({ c: x, hv: b.hv.get(x) || '' }))
    })).filter((x) => x.chu.length >= 2);
    res.set('Cache-Control', 'public, max-age=86400');
    res.json({ chu: c, hv: b.hv.get(c) || '', py: amPy(c), deNham, thanhPhan });
  });
  // ca bang Han Viet (tab Chu Han: hien duoi o chu + tim theo am Han Viet)
  app.get('/api/han-viet', (req, res) => {
    const o = {};
    for (const [c, v] of dung().hv) o[c] = v;
    res.set('Cache-Control', 'public, max-age=86400');
    res.json(o);
  });
  return { hvCua: (c) => dung().hv.get(c) || '' };
};
