// 🔍 Tìm nhanh (2026-12-29) — GET /api/tim?q=…
// Tim trong toan bo tu vung cac bai (vocabData trong public/js/<bai>-data.js qua o.tuVungBai) va muc luc bai (data.js):
//   go chu Han · pinyin (co / khong dau, co / khong cach) · nghia tieng Viet (co / khong dau) · am Han Viet · "hsk1 bai 3".
// Tra ve: { tu: [{ zh, py, vn, hv, bai: [{ cap, so, ten, link }] }], bai: [{ cap, so, ten, zh, link }] }.
// Trang / tinh nang (Nong trai, Diem danh…) tim ngay tren may (public/js/tim-nhanh.js), khong qua may chu.
// Chi doc noi dung cong khai (tu vung bai hoc), khong can dang nhap. Chi muc dung 1 lan (luc khoi dong ~30 giay sau), giu trong bo nho.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const boDau = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/ü/g, 'u');
const gon = (s) => boDau(s).replace(/[^a-z0-9\u3400-\u9fff]+/g, ' ').trim();
// giu dau tieng Viet (go co dau thi so dung dau: 'mẹ' khong ra 'mê', 'học' khong ra 'hốc')
const gonDau = (s) => String(s || '').toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const VIET_RIENG = /[ăâêôơưđảãạẻẽẹỉĩịỏõọủũụỷỹỵấầẩẫậắằẳẵặếềểễệốồổỗộớờởỡợứừửữựỳý]/;
const coHan = (s) => /[\u3400-\u9fff]/.test(s);

module.exports = function (app, o) {
  let CM = null; // chi muc

  function lapChiMuc() {
    if (CM) return CM;
    const bai = [], tu = new Map();
    try {
      const d = vm.runInNewContext(
        fs.readFileSync(path.join(__dirname, 'public', 'js', 'data.js'), 'utf8') + '\n;({ levels: APP_DATA.levels, lessons: APP_DATA.lessons })',
        {}, { timeout: 2000 }
      );
      const tenCap = {};
      (d.levels || []).forEach((l) => { tenCap[l.id] = l.name; });
      Object.keys(d.lessons || {}).forEach((lv) => {
        (d.lessons[lv] || []).forEach((b) => {
          if (!b || !b.fullPageUrl) return;
          const url = b.fullPageUrl;
          const x = {
            cap: tenCap[lv] || lv.toUpperCase(), so: b.number, ten: b.title || '', zh: b.titleHanzi || '',
            link: '/?hoc=' + url.slice('/lessons/'.length, -'.html'.length),
          };
          x.k = gon(x.cap + ' ' + x.ten) + ' ' + x.zh;
          x.capK = gon(x.cap).replace(/\s+/g, '');
          bai.push(x);
          (o.tuVungBai(url) || []).forEach((v) => {
            const zh = String(v.zh || '').trim();
            if (!zh || zh.length > 16) return;
            const khoa = zh + '|' + boDau(v.py).replace(/\s+/g, '');
            let w = tu.get(khoa);
            if (!w) {
              w = { zh, py: v.py, vn: v.vn, hv: v.hv || '', bai: [], pyK: boDau(v.py).replace(/[^a-z]/g, ''), vnK: gon(v.vn), vnD: gonDau(v.vn), hvK: gon(v.hv || '') };
              tu.set(khoa, w);
            }
            if (w.bai.length < 6 && !w.bai.includes(x)) w.bai.push(x);
          });
        });
      });
    } catch (e) { console.error('tim-kiem: khong lap duoc chi muc —', e.message); }
    const theoZh = new Map();
    tu.forEach((w) => { if (!theoZh.has(w.zh)) theoZh.set(w.zh, w); });
    CM = { bai, tu: [...tu.values()], theoZh };
    return CM;
  }
  setTimeout(() => { try { lapChiMuc(); } catch (e) { /* bo qua */ } }, 30 * 1000).unref();

  // diem khop nghia: tung nghia cach nhau , ; / ( )
  function diemNghia(vnK, q) {
    if (!q) return 0;
    if (vnK === q) return 85;
    const cum = (' ' + vnK + ' ');
    if (cum.indexOf(' ' + q + ' ') >= 0) return vnK.startsWith(q + ' ') || vnK === q ? 75 : 55;
    if (vnK.startsWith(q)) return 45;
    if (q.length >= 3 && vnK.indexOf(q) >= 0) return 25;
    return 0;
  }

  function tim(qGoc) {
    const cm = lapChiMuc();
    const q = String(qGoc || '').trim().slice(0, 40);
    if (!q) return { tu: [], bai: [] };
    const han = coHan(q);
    const qK = gon(q);
    const qPy = boDau(q).replace(/[^a-z]/g, '');
    // co dau: dau chi tieng Viet co (ă â ê ô ơ ư đ, hoi / nga / nang) -> chac la nghia tieng Viet, khong so pinyin;
    //   chi co sac / huyen (á à é è…) thi co the la pinyin (xièxie) -> so ca hai
    const qD = gonDau(q), coDau = qD !== boDau(qD), chiViet = coDau && VIET_RIENG.test(qD);
    const kq = [];
    cm.tu.forEach((w) => {
      let d = 0;
      if (han) {
        if (w.zh === q) d = 100;
        else if (w.zh.indexOf(q) >= 0) d = 60 - Math.min(20, w.zh.length - q.length);
        else if (q.indexOf(w.zh) >= 0 && w.zh.length >= 2) d = 40;
      } else {
        if (qPy && w.pyK === qPy && !chiViet) d = 90;
        else if (!chiViet && qPy.length >= 2 && w.pyK.startsWith(qPy)) d = 55 - Math.min(15, w.pyK.length - qPy.length);
        d = Math.max(d, coDau ? diemNghia(w.vnD, qD) : diemNghia(w.vnK, qK));
        if (w.hvK && w.hvK === qK) d = Math.max(d, 65);
      }
      if (d > 0) kq.push([d, w]);
    });
    // ca cau / cum chu Han (boi den 1 cau): tach tu theo kieu khop dai nhat, giu dung thu tu trong cau
    if (han && q.length >= 3) {
      const chi = q.replace(/[^\u3400-\u9fff]/g, '');
      const daCo = new Map(kq.map((x) => [x[1], x]));
      let i = 0, k = 0;
      while (i < chi.length) {
        let L = Math.min(8, chi.length - i), w = null;
        for (; L >= 1; L--) { w = cm.theoZh.get(chi.substr(i, L)); if (w) break; }
        if (!w) { i++; continue; }
        const d = 80 - (k++) / 100;
        if (w.zh !== q) { const cu = daCo.get(w); if (cu) cu[0] = Math.max(cu[0], d); else { const x = [d, w]; kq.push(x); daCo.set(w, x); } }
        i += L;
      }
    }
    kq.sort((a, b) => b[0] - a[0] || a[1].zh.length - b[1].zh.length);
    const tu = kq.slice(0, 24).map(([, w]) => ({ zh: w.zh, py: w.py, vn: w.vn, hv: w.hv, bai: w.bai.map((x) => ({ cap: x.cap, so: x.so, ten: x.ten, link: x.link })) }));
    // bai: "hsk1 bai 3" / "hsk 1 3" / ten bai / chu Han ten bai
    const m = /^(.*?)\s*(?:bai\s*)?(\d{1,2})$/.exec(qK);
    const bai = [];
    cm.bai.forEach((x) => {
      let d = 0;
      if (m && m[1] && String(x.so) === m[2] && x.capK.indexOf(m[1].replace(/\s+/g, '').replace(/bai$/, '')) >= 0) d = 90;
      else if (han ? x.zh.indexOf(q) >= 0 : qK.length >= 3 && x.k.indexOf(qK) >= 0) d = 50;
      if (d) bai.push([d, x]);
    });
    bai.sort((a, b) => b[0] - a[0]);
    return { tu, bai: bai.slice(0, 8).map(([, x]) => ({ cap: x.cap, so: x.so, ten: x.ten, zh: x.zh, link: x.link })) };
  }

  app.get('/api/tim', (req, res) => {
    const ip = o.clientIp ? o.clientIp(req) : req.ip;
    if (o.quaNhieu && o.quaNhieu('tim', ip, 90, 60 * 1000)) return res.status(429).json({ error: 'Em tìm nhanh quá — đợi vài giây rồi thử lại nhé.' });
    try {
      res.set('Cache-Control', 'public, max-age=600');
      res.json(tim(req.query.q));
    } catch (e) {
      console.error('tim-kiem:', e.message);
      res.status(500).json({ error: 'Chưa tìm được, em thử lại sau nhé.' });
    }
  });

  // GET /api/tim/bo-go -> { tu: [[zh, py], …] } — "bo go" cho tro ⌨️ Gõ tiếng Trung (tro-nha-gochu.js):
  // moi tu chu Han 1–4 chu cua cac bai, theo thu tu cap (HSK 1 truoc) de xep chu hay gap len dau nhu bo go that.
  let BO_GO = null;
  app.get('/api/tim/bo-go', (req, res) => {
    try {
      if (!BO_GO) {
        const co = new Set(), ds = [];
        lapChiMuc().tu.forEach((w) => {
          if (!/^[\u3400-\u9fff]{1,4}$/.test(w.zh) || !w.py || co.has(w.zh)) return;
          co.add(w.zh);
          ds.push([w.zh, String(w.py).replace(/\s+/g, ' ').trim()]);
        });
        if (ds.length) BO_GO = JSON.stringify({ tu: ds });
        else return res.status(503).json({ error: 'Bộ gõ chưa sẵn sàng, em thử lại sau nhé.' });
      }
      res.set('Cache-Control', 'public, max-age=3600');
      res.type('application/json').send(BO_GO);
    } catch (e) {
      console.error('tim-kiem bo-go:', e.message);
      res.status(500).json({ error: 'Bộ gõ chưa sẵn sàng.' });
    }
  });

  return { tim };
};
