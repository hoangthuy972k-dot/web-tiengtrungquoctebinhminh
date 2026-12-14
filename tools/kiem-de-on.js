// Kiem tra kho "Đề ôn theo bài khóa" (de-on/*.txt): node tools/kiem-de-on.js [so bai] [--mem]
//  1. doc duoc, du loai cau, dap an mau tu cham phai dung 100%
//  2. tu vung: bai khoa nao chi duoc dung tu da hoc tinh den bai khoa do (HSK 1-2 + cac bai truoc) — in tu la
//  3. trung cau giua cac bai / trung voi bai tap da co tren web
const fs = require('fs'), path = require('path'), vm = require('vm');
const D = require('../de-on.js');
const JS = path.join(__dirname, '..', 'public', 'js');
const chi = process.argv.find((x) => /^\d+$/.test(x)), MEM = process.argv.includes('--mem');
const ctx = (f) => { const c = { window: {}, document: { addEventListener() {}, querySelector() { return null; } } }; vm.createContext(c); vm.runInContext(fs.readFileSync(path.join(JS, f), 'utf8') + ';this.__v=typeof vocabData!=="undefined"?vocabData:[]', c); return c; };
// Tu HSK 1-2 (chuan cu) + chu hay dung trong SGK nhung khong liet ke thanh tu moi
const GOC = ('爸爸 杯子 北京 本 不 菜 茶 吃 出租车 大 的 点 点儿 电脑 电视 电影 电影院 东西 都 读 对不起 多 多少 儿子 二 饭店 饭馆 饭 飞机 分 分钟 高兴 个 工作 狗 汉语 好 号 喝 和 很 后面 后 回 会 几 家 叫 今天 九 开 看 看见 块 来 老师 了 冷 里 六 妈妈 吗 买 猫 没关系 没有 没 米饭 名字 明天 哪 哪儿 那 那儿 那个 那些 呢 能 你 年 女儿 朋友 漂亮 苹果 七 前面 前 钱 请 去 热 人 认识 三 商店 上 上午 少 谁 什么 十 时候 是 书 水 水果 睡觉 睡 说 四 岁 他 她 它 太 天气 天 听 同学 喂 我 我们 你们 他们 她们 五 喜欢 下 下午 下雨 雨 先生 现在 想 小 小姐 些 写 谢谢 谢 星期 星期天 学生 学习 学 学校 一 一点儿 一下 衣服 医生 医院 椅子 有 有的 月 再见 在 怎么 怎么样 这 这儿 这个 这些 这么 那么 中国 中午 住 桌子 字 昨天 坐 做 ' +
  '八 杯 公斤 办事 分钟后 好了 完了 吧 白 百 帮助 帮 报纸 比 别 别的 宾馆 长 唱歌 出 出去 出来 穿 次 从 错 打 打电话 打篮球 篮球 大家 到 得 等 弟弟 第一 第二 第三 懂 对 房间 非常 服务员 高 告诉 哥哥 给 公共汽车 公司 贵 过 还 还是 孩子 男孩儿 女孩儿 好吃 好看 好喝 好听 好玩儿 黑 黑色 白色 红色 红 火车站 火车 机场 机票 鸡蛋 件 教室 姐姐 介绍 进 近 就 觉得 咖啡 开始 考试 考 可能 可以 课 上课 下课 快 快乐 累 离 两 零 路 旅游 卖 慢 忙 每 每天 妹妹 门 门口 面条 男 您 牛奶 女 旁边 跑步 跑 便宜 票 妻子 起床 千 铅笔 晴 去年 让 日 上班 下班 身体 生病 病 生日 时间 事情 事 手表 手机 手 说话 话 送 虽然 但是 踢足球 题 跳舞 外 外面 完 玩儿 玩 晚上 晚饭 早饭 午饭 往 为什么 问 问题 西瓜 希望 洗 小时 笑 新 姓 休息 雪 下雪 颜色 眼睛 羊肉 药 要 也 已经 一起 意思 有意思 因为 所以 阴 游泳 右边 左边 鱼 远 运动 再 早上 早 晚 丈夫 找 着 真 正在 知道 准备 走 最 一样的 见 早就 走路 下个 上个 没事 不用 有时候 有点儿 菜 汤 车 开车 大学 中学 小学 今年 明年 去年 上山 下山 山 楼下 楼上 多了 一些 一个 起 吃饭 看书 写字 唱 歌 听说 常常 钱 块钱 买卖 儿 们 那边 这边 这样 怎么了 怎么办 为 等等 再说 不过 卖 回家 大门 家里 家人 女的 男的 看看 里面 上面 下面 爱 点 电 号 多大 回来 回去 进来 进去 过来 过去 上来 上去 下来 下去 起来 拿来 拿走 送来 送去 又 几个 对 一直 就是 要是 真的 有人 老 好多 那时候 别人').split(' ');
// 又/老/别人/起来/要是 … se in canh bao rieng neu dung truoc khi hoc (CHUA_HOC)
const CHUA_HOC = { 使: [19, 1], 除了: [15, 1], 又: [4, 1], 别人: [16, 4], 起来: [13, 3], 过去: [2, 1], 上来: [2, 1], 上去: [2, 1], 下来: [2, 1], 下去: [2, 1], 进来: [2, 1], 进去: [2, 1], 过来: [2, 1], 拿走: [1, 1], 老: [8, 4], 一直: [1, 2], 还是: [3, 1], 上山: [2, 1], 下山: [2, 1], 山: [2, 1], 楼下: [2, 3], 楼上: [2, 3], 拿来: [2, 3] };
const TEN_RIENG = ['小丽', '小刚', '周明', '周太太', '小明', '马可', '小红', '李小美', '上海', '大山', '李静', '小云', '李', '王', '张', '周', '小狗', '小猫'];
const tu12 = [];
for (let i = 1; i <= 15; i++) ['hsk1-bai-', 'bai-'].forEach((p) => { const f = p + i + '-data.js'; if (fs.existsSync(path.join(JS, f))) ctx(f).__v.forEach((v) => tu12.push(v.zh)); });
const v3 = [], cauWeb = new Set();
for (let i = 1; i <= 20; i++) {
  const f = 'hsk3-bai-' + i + '-data.js';
  ctx(f).__v.forEach((v) => v.zh.replace(/[（(]/g, ' ').replace(/[）)]/g, ' ').split(/[\s…]+/).filter(Boolean).forEach((z) => { v3.push([z, i, v.lesson]); if (/\((天|儿|了)\)/.test(v.zh)) v3.push([v.zh.replace(/[()]/g, ''), i, v.lesson]); }));
  (fs.readFileSync(path.join(JS, f), 'utf8').match(/"(?:zh|ans|ex_zh|wrong)":\s*"([^"]{8,})"/g) || []).forEach((s) => cauWeb.add(D.chuan(s.split(/:\s*/).slice(1).join(':').replace(/"/g, ''))));
}
const HOC = {}; v3.forEach(([z, b, k]) => { if (!HOC[z] || b * 10 + k < HOC[z][0] * 10 + HOC[z][1]) HOC[z] = [b, k]; });
Object.assign(HOC, CHUA_HOC);
function tuDen(b, k) { const s = new Set(tu12.concat(GOC, TEN_RIENG)); Object.keys(HOC).forEach((z) => { const h = HOC[z]; if (h[0] < b || (h[0] === b && h[1] <= k)) s.add(z); else if (CHUA_HOC[z] || (GOC.indexOf(z) < 0 && tu12.indexOf(z) < 0)) s.delete(z); }); return s; }
// Tach tu: it chu le nhat
function tach(s, tu) {
  const n = s.length, g = new Array(n + 1).fill(Infinity), t = []; g[n] = 0;
  for (let i = n - 1; i >= 0; i--) { for (let l = Math.min(6, n - i); l >= 1; l--) { const w = s.slice(i, i + l); const c = tu.has(w) ? 1 : l === 1 ? 20 : 999; if (c + g[i + l] < g[i]) { g[i] = c + g[i + l]; t[i] = [w, tu.has(w)]; } } }
  const o = []; for (let i = 0; i < n; i += t[i][0].length) o.push(t[i]); return o;
}
let loi = 0; const thay = new Map(), dem = {};
const kho = D.kho().hsk3;
for (const c of kho.cau.values()) {
  const [b, k] = c.khoa.split('.').map(Number);
  const bo = chi && String(b) !== chi;
  dem[c.khoa] = dem[c.khoa] || {}; dem[c.khoa][c.loai] = (dem[c.khoa][c.loai] || 0) + 1;
  const tu = tuDen(b, k), chu = new Set([...tu].join(''));
  const van = [];
  const them = (s) => van.push(String(s));
  if (c.loai === 'G') them(c.truoc + c.da[0] + c.sau); if (c.loai === 'C') { them(c.manh.map((m, i) => m + (c.da[i] || '')).join('')); c.thua.forEach(them); }
  if (c.loai === 'X' || c.loai === 'T' || c.loai === 'S' || c.loai === 'V') them(c.da[0]); if (c.loai === 'S' || c.loai === 'V') them(c.hoi); if (c.loai === 'W') c.tu.forEach(them);
  if (c.loai === 'D') { them(c.ten); c.doan.forEach(them); c.cau.forEach((q) => { them(q.hoi); (q.pa && !q.vn ? q.pa : []).forEach(them); if (q.da) them(q.da[0]); }); }
  const la = new Set(), mem = new Set();
  van.join('。').split(/[^㐀-鿿]+/).filter(Boolean).forEach((s) => tach(s, tu).forEach(([w, ok], i, a) => { if (ok) return; const q = (a[i - 1] ? a[i - 1][0] : '') + '[' + w + ']' + (a[i + 1] ? a[i + 1][0] : ''); (chu.has(w) ? mem : la).add(q); }));
  if (!bo && la.size) { loi++; console.log('TU LA   ' + c.ma + ': ' + [...la].join(' ')); }
  if (!bo && MEM && mem.size) console.log('  (mem) ' + c.ma + ': ' + [...mem].join(' '));
  if (c.loai === 'D') { const n = D.soChu(c.doan.join('')); if (n < 220) { loi++; console.log('BAI DOC NGAN ' + c.ma + ' ' + n); } else if (!bo && MEM) console.log('  ' + c.ma + ' ' + n + ' chu, ' + c.cau.length + ' cau'); }
  van.filter((s) => D.soChu(s) >= 8).slice(0, c.loai === 'D' ? 0 : 1).forEach((s) => { const z = D.chuan(s); if (cauWeb.has(z) && !bo) { loi++; console.log('TRUNG VOI WEB ' + c.ma + ': ' + s); } if (thay.has(z)) { loi++; console.log('TRUNG ' + c.ma + ' = ' + thay.get(z) + ': ' + s); } thay.set(z, c.ma); });
  // dap an mau tu cham phai 100%
  const tl = {}; D.oCua([c]).forEach((x) => { tl[x.ma] = x.q ? (x.q.k === 'chon' ? x.q.dap : x.q.da[0]) : x.i != null ? c.da[x.i] : c.loai === 'W' ? '' : c.da[0]; });
  const r = D.cham([c], tl); if (c.loai !== 'W' && r.diem !== 10) { loi++; console.log('DAP AN MAU KHONG DUNG ' + c.ma, JSON.stringify(r.ct)); }
  if (c.loai === 'S' || c.loai === 'V') { const x = {}; x[c.ma] = c.hoi; if (D.cham([c], x).diem !== 0) { loi++; console.log('CHEP LAI DE VAN CO DIEM ' + c.ma); } }
  D.oCua([c]).forEach((x) => { if (x.q && x.q.y && x.q.y.some((g) => g.some((w) => D.chuan(x.q.hoi).indexOf(D.chuan(w)) >= 0))) { loi++; console.log('Y CHAM NAM SAN TRONG CAU HOI ' + x.ma); } });
}
Object.keys(dem).forEach((k) => { const t = D.LOAI.map((l) => l + (dem[k][l] || 0)).join(' '); const thieu = D.LOAI.filter((l) => (dem[k][l] || 0) < { G: 6, C: 1, X: 4, D: 1, S: 3, V: 2, T: 4, W: 1 }[l]); if (thieu.length) loi++; console.log(k, t, thieu.length ? '<- thieu ' + thieu.join('') : ''); });
console.log(loi ? loi + ' cho can xem' : 'OK', '·', kho.cau.size, 'cau');
process.exit(loi ? 1 : 0);
