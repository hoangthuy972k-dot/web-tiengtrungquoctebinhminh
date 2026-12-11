/* Xếp câu — cách xếp KHÁC cũng đúng (2026-12-11, cô giáo: "我今年十岁 hoặc 今年我十岁 … đều đúng").
   Trạng ngữ thời gian (今天, 明天下午三点, 十月五号前…) đứng TRƯỚC hoặc SAU chủ ngữ đều đúng:
     我今年十岁。 ⇄ 今年我十岁。     我们中午在学校吃饭。 ⇄ 中午我们在学校吃饭。
   XepCau.khac(words, ans) -> mảng câu đúng khác (không gồm ans);  XepCau.dung(placed, ans, words, alt) -> true/false.
   Dùng chung: trình duyệt (window.XepCau — app.js, lesson-engine.js tự nạp file này) và máy chủ (require, cau-hoi.js). */
(function (goc) {
  'use strict';
  var TU_TG = /^(今天|明天|昨天|后天|前天|今年|明年|去年|前年|现在|刚才|早上|早晨|上午|中午|下午|晚上|夜里|半夜|每天|每年|每周|每月|周末|平时|最近|以前|以后|将来|当时|这时|那时|春天|夏天|秋天|冬天|星期.|周.|礼拜.|上个?星期.?|下个?星期.?|这个?星期.?|上个?月|下个?月|这个?月|上周|下周|这周|本周|今天上午|今天下午|今天晚上|明天上午|明天下午|明天晚上|昨天上午|昨天下午|昨天晚上|今晚|明晚|昨晚|元旦|春节|新年|寒假|暑假)$/;
  var DON_VI = /^(点|点钟|分|刻|半|号|日|月|年|月份|前|后|以前|以后|的时候|时候|多)$/;
  var SO = /^[零〇一二两三四五六七八九十百千几0-9]+$/;
  // tu dong tu / pho tu / gioi tu — khong phai chu ngu
  // o chu ghep san: 七点 · 三点半 · 十月 · 五号 · 2025年
  var SO_TG = /^[零〇一二两三四五六七八九十百千几0-9]+(点|点半|点钟|分|刻|号|日|月|年)[零〇一二两三四五六七八九十0-9]*(分|号|日)?$/;
  var HOI = /几|什么|多少|哪/;
  var DAU = /^[，。？！、,.?!；;：:…]+$/;

  // Ghep lai thu tu cac o theo cau dung (o tu co the bi tron trong du lieu)
  function theoDap(words, ans) {
    var con = words.slice(), out = [], p = 0;
    while (p < ans.length) {
      var best = -1;
      for (var i = 0; i < con.length; i++) {
        var w = con[i];
        if (w && ans.substr(p, w.length) === w && (best < 0 || w.length > con[best].length)) best = i;
      }
      // dau cau / khoang trang khong co o rieng (vd dap an co '。' ma o tu khong co) -> giu nguyen cho do
      if (best < 0) { if (/[\s，。？！、,.?!；;：:…]/.test(ans[p])) { out.push(ans[p]); p++; continue; } return null; }
      out.push(con[best]); p += con[best].length; con.splice(best, 1);
    }
    return con.length ? null : out;
  }
  // Cum thoi gian bat dau o vi tri i: tra ve vi tri sau cum (i neu khong co)
  function cumTg(t, i) {
    var j = i, coTg = false;
    while (j < t.length) {
      if (TU_TG.test(t[j]) || SO_TG.test(t[j]) || (j > i && DON_VI.test(t[j]) && coTg)) { coTg = true; j++; continue; }
      if (SO.test(t[j])) {
        var k = j; while (k < t.length && SO.test(t[k])) k++;
        if (k < t.length && DON_VI.test(t[k]) && !/^(前|后|以前|以后|多|的时候|时候)$/.test(t[k])) { coTg = true; j = k + 1; continue; }
      }
      break;
    }
    return coTg ? j : i;
  }
  // Chu ngu chi nhan dai tu / tu chi nguoi (an toan): 我 · 我们 · 妈妈 · 我儿子 · 我的朋友
  var DT = /^(我|你|他|她|它|您|我们|你们|他们|她们|它们|咱们|大家)$/;
  var NGUOI = /^(爸爸|妈妈|爸妈|父母|哥哥|姐姐|弟弟|妹妹|爷爷|奶奶|外公|外婆|姥姥|姥爷|叔叔|阿姨|老师|学生|同学|朋友|儿子|女儿|孩子|丈夫|妻子|先生|太太|医生|经理|老板|家人)$/;
  // vi tri sau chu ngu bat dau o i (= i neu khong phai chu ngu)
  function chuNgu(t, i) {
    if (DT.test(t[i] || '')) {
      if (NGUOI.test(t[i + 1] || '')) return i + 2;
      if (t[i + 1] === '的' && NGUOI.test(t[i + 2] || '')) return i + 3;
      return i + 1;
    }
    if (NGUOI.test(t[i] || '')) return i + 1;
    return i;
  }
  // sau cum doi cho phai la vi ngu (khong phai dau cau, 的, hay mot chu ngu khac)
  function sauDuoc(w) { return !!w && !DAU.test(w) && w !== '的' && !DT.test(w) && !NGUOI.test(w); }
  function khac(words, ans) {
    if (!Array.isArray(words) || typeof ans !== 'string' || !ans) return [];
    var t = theoDap(words, ans);
    if (!t || t.length < 3) return [];
    var out = [];
    // A: chu ngu + thoi gian + ...  ->  thoi gian + chu ngu + ...
    var s = chuNgu(t, 0);
    if (s > 0) {
      var e = cumTg(t, s);
      if (e > s && sauDuoc(t[e]) && !HOI.test(t.slice(s, e).join(''))) out.push(t.slice(s, e).concat(t.slice(0, s), t.slice(e)).join(''));
    }
    // B: thoi gian + chu ngu + ...  ->  chu ngu + thoi gian + ...
    var e2 = cumTg(t, 0);
    if (e2 > 0) {
      var c = chuNgu(t, e2);
      if (c > e2 && sauDuoc(t[c]) && !HOI.test(t.slice(0, e2).join(''))) out.push(t.slice(e2, c).concat(t.slice(0, e2), t.slice(c)).join(''));
    }
    return out.filter(function (x, i) { return x !== ans && out.indexOf(x) === i; });
  }
  function chuan(s) { return String(s == null ? '' : s).replace(/\s+/g, ''); }
  function dung(placed, ans, words, alt) {
    var p = chuan(placed), a = chuan(ans);
    if (!p) return false;
    if (p === a) return true;
    if ((alt || []).some(function (x) { return chuan(x) === p; })) return true;
    return khac(words || [], a).some(function (x) { return chuan(x) === p; });
  }
  var XepCau = { khac: khac, dung: dung };
  if (typeof module !== 'undefined' && module.exports) module.exports = XepCau;
  else goc.XepCau = XepCau;
})(typeof window !== 'undefined' ? window : this);
