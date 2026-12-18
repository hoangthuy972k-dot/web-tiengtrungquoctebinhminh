// ============ 10 THU THACH — moi noi mot kieu choi. CHOI[id](o, k): o = khung, k = {dung(),sai(),buoc(i,n),phan(ok,html,tiep),xong()} ============
const $c = (o, s) => o.querySelector(s);
// De bang tieng Trung: tung tu co pinyin + nghia (an bot bang nut Goi y) + loa doc ca cau
const deZh = (o, s) => { $c(o, '.de-zh').innerHTML = chuCau(s) + loa(s); };
const phimVi = (w, py, vi) => `<small class="nhan"><span class="zh">${w}</span> <i class="py">${py}</i> <span class="ng">${vi}</span></small>`;
const tron = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const tronKhac = a => { let b, t = 0; do { b = tron(a); } while (b.join() === a.join() && ++t < 9); return b; };

// Hinh nguyen lieu lau (48x48)
const DO_AN = {
  niu: ['牛肉', '<path fill="#c8383f" d="M6 28c0-12 12-18 22-16s16 10 12 18-12 10-20 9S6 36 6 28z"/><path d="M13 26q6-8 14-5M18 33q8 1 14-5" fill="none" stroke="#ffd9d2" stroke-width="3" stroke-linecap="round"/>'],
  yu: ['鱼', '<path fill="#5a9fd0" d="M4 24c8-12 22-12 30 0-8 12-22 12-30 0zM32 24l12-9v18z"/><circle cx="12" cy="22" r="2.500" fill="#12324a"/><path d="M19 17q5 7 0 14" stroke="#d8eefb" stroke-width="2" fill="none"/>'],
  dan: ['鸡蛋', '<path fill="#f4d3a4" d="M24 5c9 0 15 13 15 23a15 15 0 0 1-30 0C9 18 15 5 24 5z"/><path fill="#fff" opacity=".6" d="M17 14c-3 3-4 8-4 11h4c0-4 1-7 3-10z"/>'],
  dou: ['豆腐', '<path fill="#fffbe9" d="M6 18 24 9l18 9-18 9z"/><path fill="#efe4bd" d="M6 18v13l18 9V27z"/><path fill="#dccd98" d="M42 18v13l-18 9V27z"/>'],
  cai: ['白菜', '<path fill="#6dbb4f" d="M24 4c6 0 8 5 13 7s5 9 3 14-6 8-9 10H17c-3-2-7-5-9-10S6 13 11 11s7-7 13-7z"/><path fill="#f6fbe8" d="M17 44c-1-9 2-22 7-28 5 6 8 19 7 28z"/>'],
  tu: ['土豆', '<path fill="#c99a52" d="M7 27c0-10 9-16 19-16s16 6 15 15-9 14-18 14S7 35 7 27z"/><g fill="#8f6628"><circle cx="18" cy="22" r="1.800"/><circle cx="29" cy="19" r="1.800"/><circle cx="32" cy="30" r="1.800"/><circle cx="20" cy="33" r="1.800"/></g>'],
  la: ['辣椒', '<path fill="#e0262d" d="M30 12c8 2 8 12 0 20S12 42 6 40c8-2 12-8 14-16s4-13 10-12z"/><path fill="#3b9b48" d="M27 13c0-5 4-6 8-9l2 3c-3 2-3 4-2 7z"/>']
};

const CHOI = {
  // ---------- Bac Kinh: xep gach thanh cau ----------
  bj(o, k) {
    const cau = [
      [['我', '想', '去', '长城'], 'Mình muốn đi Trường Thành.'],
      [['我们', '坐', '火车', '去', '北京'], 'Chúng mình đi tàu hoả đến Bắc Kinh.'],
      [['长城', '很长', '，', '也', '很高'], 'Trường Thành rất dài, cũng rất cao.'],
      [['不到', '长城', '非', '好汉'], 'Chưa đến Trường Thành thì chưa phải hảo hán.']
    ];
    o.innerHTML = '<div class="de"><p class="de-vi"></p></div><div class="tuong" aria-live="polite"></div><div class="gach"></div>';
    const tuong = $c(o, '.tuong'), gach = $c(o, '.gach');
    let i = 0;
    const ve = () => {
      k.buoc(i, cau.length);
      const [tu, vi] = cau[i]; let vt = 0, loi = 0;
      $c(o, '.de-vi').textContent = vi;
      const hang = document.createElement('div'); hang.className = 'hang';
      tu.forEach(t => { hang.innerHTML += `<span class="o-gach${t === '，' ? ' phay' : ''}">${t === '，' ? '，' : ''}</span>`; });
      tuong.prepend(hang);
      if (tu[0] === '，') vt++;
      gach.innerHTML = tronKhac(tu.filter(t => t !== '，')).map(t => `<button class="vien" data-t="${t}">${chuTu(t)}</button>`).join('');
      gach.onclick = e => {
        const b = e.target.closest('.vien'); if (!b || b.disabled) return;
        if (b.dataset.t === tu[vt]) {
          b.disabled = true; hang.children[vt].innerHTML = chuTu(tu[vt]); hang.children[vt].classList.add('co'); AM.gach(); if (vt < tu.length - 1) noi(tu[vt]); vt++;
          if (tu[vt] === '，') vt++;
          if (vt >= tu.length) {
            loi < 2 ? k.dung() : k.sai(); hang.classList.add('xong');
            k.phan(loi < 2, `${chuCau(tu.join('') + '。')}<span class="vi">${vi}</span>`, () => { ++i < cau.length ? ve() : k.xong(); }, tu.join(''));
          }
        } else { loi++; AM.sai(); rung(b); }
      };
    };
    ve();
  },

  // ---------- Thuong Hai: doc chi duong tau dien ngam ----------
  sh(o, k) {
    const vong = tron([
      ['往东坐两站。', [2, 0], 'Đi về phía đông 2 ga.'],
      ['往北坐一站。', [0, -1], 'Đi về phía bắc 1 ga.'],
      ['先往西坐三站，再往东坐一站。', [-2, 0], 'Trước đi tây 3 ga, rồi đi đông 1 ga.'],
      ['先往南坐两站，再往北坐三站。', [0, -1], 'Trước đi nam 2 ga, rồi đi bắc 3 ga.'],
      ['先往东坐一站，再回人民广场，然后往南坐两站。', [0, 2], 'Đi đông 1 ga, quay lại Quảng trường Nhân dân, rồi đi nam 2 ga.']
    ]);
    const ga = []; for (let x = -3; x <= 3; x++) ga.push([x, 0]); for (let y = -2; y <= 2; y++) if (y) ga.push([0, y]);
    const P = ([x, y]) => [300 + x * 84, 165 + y * 62];
    o.innerHTML = `<div class="de"><p class="de-zh"></p></div>
      <svg class="metro" viewBox="-26 -22 652 376" role="group" aria-label="Sơ đồ tàu điện ngầm rút gọn">
        <path d="M30 165H570" stroke="#35a455" stroke-width="13" stroke-linecap="round"/><path d="M300 22V308" stroke="#e4323c" stroke-width="13" stroke-linecap="round"/>
        ${[['北', 'běi', 'bắc', 300, 6, 1], ['南', 'nán', 'nam', 300, 336, 1], ['西', 'xī', 'tây', 6, 166], ['东', 'dōng', 'đông', 594, 166]].map(([w, p, v, x, y, ng]) => `<text x="${x}" y="${y}" class="huong zh">${w}</text><text class="py" x="${ng ? x - 18 : x}" y="${ng ? y : y - 22}" text-anchor="${ng ? 'end' : 'middle'}">${p}</text><text class="ng" x="${ng ? x + 18 : x}" y="${ng ? y : y + 20}" text-anchor="${ng ? 'start' : 'middle'}">${v}</text>`).join('')}
        ${ga.map((g, n) => { const [x, y] = P(g); return `<g class="ga" data-n="${n}" tabindex="0" role="button" aria-label="Ga ${g[0] || g[1] ? n + 1 : 'trung tâm'}"><circle cx="${x}" cy="${y}" r="29" fill="transparent"/><circle class="vong" cx="${x}" cy="${y}" r="15"/></g>`; }).join('')}
        <text x="310" y="203" class="ten-ga zh">人民广场</text>
        <g class="tau"><rect x="-20" y="-13" width="40" height="26" rx="8" fill="#123a52"/><rect x="-14" y="-7" width="28" height="9" rx="3" fill="#bfeaf5"/><circle cx="-9" cy="8" r="2.500" fill="#ffd257"/><circle cx="9" cy="8" r="2.500" fill="#ffd257"/></g>
      </svg><p class="nho">Tàu luôn xuất phát từ ${chuRu('人民广场')} (Quảng trường Nhân dân).</p>`;
    const tau = $c(o, '.tau'); const dat = g => { const [x, y] = P(g); tau.style.transform = `translate(${x}px,${y}px)`; };
    let i = 0, khoa = false;
    const ve = () => { k.buoc(i, vong.length); khoa = false; dat([0, 0]); o.querySelectorAll('.ga').forEach(g => g.classList.remove('dung', 'sai')); deZh(o, vong[i][0]); };
    const chon = el => {
      if (khoa) return; khoa = true;
      const g = ga[+el.dataset.n], [cau, dich, vi] = vong[i], ok = g[0] === dich[0] && g[1] === dich[1];
      const veTam = () => { dat(dich); };
      o.querySelector(`.ga[data-n="${ga.findIndex(x => x[0] === dich[0] && x[1] === dich[1])}"]`).classList.add('dung');
      if (!ok) el.classList.add('sai');
      veTam(); ok ? k.dung() : k.sai();
      k.phan(ok, `${chuCau(cau)}<span class="vi">${vi}</span>`, () => { ++i < vong.length ? ve() : k.xong(); }, cau);
    };
    $c(o, '.metro').addEventListener('click', e => { const g = e.target.closest('.ga'); if (g) chon(g); });
    $c(o, '.metro').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const g = e.target.closest('.ga'); if (g) { e.preventDefault(); chon(g); } } });
    ve();
  },

  // ---------- Tay An: rap tuong ----------
  xa(o, k) {
    const M = {
      than: '<path fill="#9a7450" d="M70 100h60l12 74H58z"/><path stroke="#6b4c30" stroke-width="3" fill="none" d="M64 122h72M62 142h76M60 160h80M86 100v74M114 100v74"/>',
      dau: '<path fill="#b98f66" d="M80 56h40v22c0 14-8 24-20 24S80 92 80 78z"/><path fill="#6f5236" d="M76 60c0-18 10-28 24-28s24 10 24 28l-8-6H84zM93 18h16v18H93z"/><path fill="#5a4029" d="M87 68h8v4h-8zM105 68h8v4h-8zM90 84h20l-4 4H94z"/>',
      tay: '<path fill="#8a6543" d="M70 102 46 138l14 12 20-26zM130 102l24 36-14 12-20-26z"/><circle cx="51" cy="147" r="10" fill="#b98f66"/><circle cx="149" cy="147" r="10" fill="#b98f66"/>',
      chan: '<path fill="#7d5b3c" d="M72 174h22v40H72zM106 174h22v40h-22z"/><path fill="#4e3722" d="M62 212h34v12H62zM104 212h34v12h-34z"/>',
      kiem: '<path fill="#c9d4da" d="M148 60l6-12 6 12v78h-12z"/><path fill="#e0aa3e" d="M140 136h28v7h-28zM150 143h8v18h-8z"/>',
      ngua: '<path fill="#a87c52" d="M186 214v-40c-8-6-10-18-6-28 6-12 18-18 36-18l14-28 10-12 4 12 16 10-6 14-18 4-4 24c2 10 0 18-4 22v40h-12v-32h-20v32z"/><path fill="#6b4c30" d="M228 100l10-12-2 24-10 22-8-4zM180 150c-10 8-10 24-8 40 6-8 8-20 12-30z"/><circle cx="246" cy="106" r="2.500" fill="#3a2616"/>'
    };
    const viewer = { dau: '70 10 60 98', tay: '30 92 140 75', chan: '54 166 92 64', kiem: '126 42 56 124', than: '50 92 100 88', ngua: '166 82 100 138' };
    const hoi = tron([['dau', '我的头在哪儿？', 'Đầu của ta đâu rồi?'], ['tay', '没有手，我怎么拿东西？', 'Không có tay, ta cầm đồ thế nào?'], ['chan', '没有脚，我不能走路。', 'Không có chân, ta không đi được.'], ['kiem', '请给我一把剑。', 'Xin đưa ta một thanh kiếm.'], ['than', '我没有身体，真冷啊！', 'Ta không có thân, lạnh quá!'], ['ngua', '我的好朋友是一匹马。', 'Bạn thân của ta là một con ngựa.']]);
    o.innerHTML = `<div class="ham"><svg viewBox="0 0 290 240" class="tuong-xa">${['ngua', 'chan', 'than', 'tay', 'dau', 'kiem'].map(m => `<g class="manh" data-m="${m}">${M[m]}</g>`).join('')}</svg><div class="noi"><p class="de-zh"></p></div></div><div class="khay"></div>`;
    let i = 0;
    const khay = $c(o, '.khay');
    const ve = () => {
      k.buoc(i, hoi.length); deZh(o, hoi[i][1]); let loi = 0;
      const con = tron(hoi.slice(i).map(h => h[0]));
      khay.innerHTML = con.map(m => `<button data-m="${m}" aria-label="Mảnh tượng"><svg viewBox="${viewer[m]}">${M[m]}</svg></button>`).join('');
      khay.onclick = e => {
        const b = e.target.closest('button'); if (!b) return; const h = hoi[i];
        if (b.dataset.m !== h[0]) { loi++; AM.sai(); rung(b); b.classList.add('mo'); return; }
        khay.onclick = null; b.style.visibility = 'hidden';
        $c(o, `.manh[data-m="${h[0]}"]`).classList.add('co'); AM.gach();
        loi ? k.sai() : k.dung();
        k.phan(!loi, `${chuCau(h[1])}<span class="vi">${h[2]}</span>`, () => { ++i < hoi.length ? ve() : k.xong(); }, h[1]);
      };
    };
    ve();
  },

  // ---------- Thanh Do: gau truc hung do ----------
  cd(o, k) {
    const L = [
      ['吃的', [['米饭', 1, 'cơm'], ['椅子', 0, 'cái ghế'], ['苹果', 1, 'quả táo'], ['面条', 1, 'mì sợi'], ['手机', 0, 'điện thoại']]],
      ['喝的', [['水', 1, 'nước'], ['书', 0, 'sách'], ['牛奶', 1, 'sữa'], ['茶', 1, 'trà'], ['衣服', 0, 'quần áo']]],
      ['动物', [['猫', 1, 'mèo'], ['电脑', 0, 'máy tính'], ['鸟', 1, 'chim'], ['狗', 1, 'chó'], ['杯子', 0, 'cái cốc']]]
    ];
    const ds = L.flatMap(([loai, a]) => tron(a).map(x => [loai, ...x]));
    o.innerHTML = `<div class="de"><p class="de-zh">${chuCau('熊猫要')}<b class="loai"></b></p></div>
      <div class="rung" tabindex="0" aria-label="Chạm làn để di chuyển gấu trúc"><i></i><i></i><i></i><div class="roi"></div><div class="gau"><svg viewBox="0 0 64 64">${HINH.cd}</svg><span class="ro"></span></div><p class="hien"></p></div>
      <div class="lai"><button data-d="-1" aria-label="Sang trái">◀</button><span class="nho">Hứng đồ đúng, né đồ sai</span><button data-d="1" aria-label="Sang phải">▶</button></div>`;
    const san = $c(o, '.rung'), roi = $c(o, '.roi'), gau = $c(o, '.gau'), hien = $c(o, '.hien');
    let lan = 1, i = -1, t0 = 0, dang = 0, lr = 1, song = true, cu = '';
    const dat = n => { lan = Math.max(0, Math.min(2, n)); gau.style.left = (lan * 33.33 + 16.66) + '%'; };
    san.addEventListener('pointerdown', e => { const r = san.getBoundingClientRect(); dat((e.clientX - r.left) / r.width * 3 | 0); });
    $c(o, '.lai').addEventListener('click', e => { const b = e.target.closest('button'); if (b) dat(lan + +b.dataset.d); });
    const phim = e => { if (!o.isConnected) return removeEventListener('keydown', phim); if (e.key === 'ArrowLeft') dat(lan - 1); if (e.key === 'ArrowRight') dat(lan + 1); };
    addEventListener('keydown', phim);
    const keTiep = () => {
      if (++i >= ds.length) { song = false; k.xong(); return; }
      k.buoc(i, ds.length);
      const b = $c(o, '.loai'); if (cu !== ds[i][0]) { cu = ds[i][0]; b.innerHTML = chuTu(cu); noi(cu); b.classList.remove('doi'); void b.offsetWidth; b.classList.add('doi'); t0 = performance.now() + 1500; } else t0 = performance.now() + 250;
      lr = Math.random() * 3 | 0; roi.innerHTML = chuTu(ds[i][1]); roi.style.left = (lr * 33.33 + 16.66) + '%'; roi.style.transform = 'translate(-50%,-110px)'; dang = 1;
    };
    const khung = t => {
      if (!song || !o.isConnected) return;
      if (dang) {
        const p = Math.max(0, (t - t0) / [3000, 3600, 4400][TD.goi]), H = san.clientHeight;
        roi.style.transform = `translate(-50%,${-110 + p * (H - 15)}px)`;
        if (p >= 1) {
          dang = 0; const [, w, dungLoai, vi] = ds[i], trung = lr === lan, ok = trung === !!dungLoai;
          ok ? (k.dung(), AM.dung()) : (k.sai(), AM.sai(), rung(gau)); noi(w);
          hien.innerHTML = `<b class="zh">${w}</b> ${vi}`; hien.className = 'hien ' + (ok ? 'tot' : 'te'); void hien.offsetWidth; hien.classList.add('bay');
          roi.style.transform = 'translate(-50%,-130px)'; setTimeout(keTiep, 700);
        }
      }
      requestAnimationFrame(khung);
    };
    dat(1); keTiep(); requestAnimationFrame(khung);
  },

  // ---------- Trung Khanh: goi mon lau ----------
  cq(o, k) {
    const don = [
      ['我要两块豆腐和一条鱼。', { dou: 2, yu: 1 }, 'Tôi muốn 2 miếng đậu phụ và 1 con cá.'],
      ['请给我三个鸡蛋、一棵白菜。', { dan: 3, cai: 1 }, 'Cho tôi 3 quả trứng, 1 cây cải thảo.'],
      ['我不吃鱼。来两个土豆、一个辣椒。', { tu: 2, la: 1 }, 'Tôi không ăn cá. Cho 2 củ khoai tây, 1 quả ớt.'],
      ['来四片牛肉、一块豆腐，不要辣椒！', { niu: 4, dou: 1 }, 'Cho 4 lát thịt bò, 1 miếng đậu phụ, không lấy ớt!']
    ];
    o.innerHTML = `<div class="de khach"><p class="de-zh"></p></div><div class="noi-lau"><div class="nuoc"></div></div>
      <div class="ban">${Object.entries(DO_AN).map(([m, [zh, h]]) => `<button data-m="${m}"><svg viewBox="0 0 48 48">${h}</svg>${chuTu(zh)}</button>`).join('')}</div>
      <div class="hai"><button class="nut phu bo">Đổ ra làm lại</button><button class="nut bung">Bưng cho khách</button></div>`;
    let i = 0, noiL = {}, loi = 0, khoa = false; const nuoc = $c(o, '.nuoc');
    const veNoi = () => { const a = Object.entries(noiL).flatMap(([m, n]) => Array(n).fill(m)); nuoc.innerHTML = a.map((m, j) => `<svg viewBox="0 0 48 48" style="left:${18 + (j % 4) * 21}%;top:${a.length > 4 ? (j < 4 ? 34 : 66) : 50}%">${DO_AN[m][1]}</svg>`).join(''); };
    const ve = () => { k.buoc(i, don.length); khoa = false; noiL = {}; loi = 0; veNoi(); deZh(o, don[i][0]); };
    $c(o, '.ban').onclick = e => { const b = e.target.closest('button'); if (!b || khoa) return; const s = Object.values(noiL).reduce((x, y) => x + y, 0); if (s >= 8) return; noiL[b.dataset.m] = (noiL[b.dataset.m] || 0) + 1; AM.nuoc(); veNoi(); };
    $c(o, '.bo').onclick = () => { if (!khoa) { noiL = {}; veNoi(); AM.bam(); } };
    $c(o, '.bung').onclick = () => {
      if (khoa) return; const [cau, can, vi] = don[i], m = new Set([...Object.keys(can), ...Object.keys(noiL)]);
      const ok = [...m].every(x => (can[x] || 0) === (noiL[x] || 0));
      if (!ok && !loi++) { AM.sai(); rung($c(o, '.noi-lau')); bao('Chưa đúng món hoặc số lượng. Em đọc lại rồi sửa nhé!'); return; }
      khoa = true; ok && loi < 1 ? k.dung() : k.sai(); if (!ok) { noiL = { ...can }; veNoi(); }
      k.phan(ok, `${chuCau(cau)}<span class="vi">${vi}</span>`, () => { ++i < don.length ? ve() : k.xong(); }, cau);
    };
    ve();
  },

  // ---------- Hang Chau: pha tra ----------
  hz(o, k) {
    const ct = [
      ['绿茶怕热：用八十度的水，放三克茶叶，等两分钟。', [80, 3, 2], 'Trà xanh sợ nóng: nước 80 độ, 3 gam trà, đợi 2 phút.'],
      ['小朋友喝淡茶：七十五度的水，一克茶叶，一分钟就好。', [75, 1, 1], 'Trẻ em uống trà loãng: nước 75 độ, 1 gam trà, 1 phút là được.'],
      ['跟第一杯一样，可是多放一克茶叶，多等一分钟。', [80, 4, 3], 'Giống chén đầu tiên (80 độ, 3 gam, 2 phút) nhưng thêm 1 gam và thêm 1 phút.']
    ];
    const N = [['水', '度', 60, 100, 5, 'độ'], ['茶叶', '克', 1, 6, 1, 'gam'], ['时间', '分钟', 1, 6, 1, 'phút']];
    o.innerHTML = `<div class="de"><p class="de-zh"></p></div><div class="pha"><svg viewBox="0 0 200 150" class="chen"><g class="khoi"><path d="M80 44q-9-12 0-24M100 40q-9-12 0-26M120 44q-9-12 0-24"/></g><path fill="#fff" d="M38 58h124c0 42-22 72-62 72s-62-30-62-72z"/><path class="tra" d="M46 64h108c-1 32-20 56-54 56S47 96 46 64z"/><path fill="none" stroke="#fff" stroke-width="10" d="M160 70c26-4 26 34-12 34"/><ellipse cx="100" cy="138" rx="66" ry="7" fill="#cfe9e3"/></svg>
      <div class="num">${N.map((n, j) => `<div>${chuTu(n[0])}<div><button data-j="${j}" data-d="-1" aria-label="Giảm ${n[0]}">−</button><output id="pha${j}"></output><button data-j="${j}" data-d="1" aria-label="Tăng ${n[0]}">+</button></div><small class="don">${n[3 + 2]}</small></div>`).join('')}</div></div><p class="nho nhac-hz" hidden>Nhắc lại chén thứ nhất: nước 80 độ, 3 gam trà, đợi 2 phút.</p><div class="hai"><button class="nut">Mời khách uống</button></div>`;
    let i = 0, v = [90, 2, 4], khoa = false, loi = 0;
    const veV = () => { v.forEach((x, j) => $c(o, '#pha' + j).textContent = x); const d = Math.min(1, v[1] * (v[2] + 2) / 34); $c(o, '.tra').style.fill = `hsl(${78 - d * 34} ${50 + d * 26}% ${80 - d * 36}%)`; $c(o, '.khoi').style.opacity = (v[0] - 50) / 50; };
    const ve = () => { k.buoc(i, ct.length); khoa = false; loi = 0; v = [90, 2, 4]; veV(); deZh(o, ct[i][0]); $c(o, '.nhac-hz').hidden = i !== 2; };
    $c(o, '.num').onclick = e => { const b = e.target.closest('button'); if (!b || khoa) return; const j = +b.dataset.j, n = N[j]; v[j] = Math.max(n[2], Math.min(n[3], v[j] + b.dataset.d * n[4])); AM.bam(); veV(); };
    $c(o, '.hai button').onclick = () => {
      if (khoa) return; const [cau, d, vi] = ct[i], sai = d.map((x, j) => x !== v[j]);
      if (sai.some(Boolean) && !loi++) { AM.sai(); rung($c(o, '.pha')); bao('Có số chưa đúng. Em đọc lại công thức nhé!'); return; }
      khoa = true; const ok = !sai.some(Boolean); ok && !loi ? k.dung() : k.sai(); v = d.slice(); veV();
      k.phan(ok, `${chuCau(cau)}<span class="vi">${vi}</span>`, () => { ++i < ct.length ? ve() : k.xong(); }, cau);
    };
    ve();
  },

  // ---------- Que Lam: cheo be ----------
  gl(o, k) {
    const bien = tron([
      ['往左走！', 'L', 'Đi sang trái!'], ['一直往前走！', 'U', 'Cứ đi thẳng!'], ['停！前面有船。', 'S', 'Dừng! Phía trước có thuyền.'],
      ['左边有石头，往右走！', 'R', 'Bên trái có đá, đi sang phải!'], ['右边和前面都有石头！', 'L', 'Bên phải và phía trước đều có đá!'],
      ['左边和右边都有石头！', 'U', 'Bên trái và bên phải đều có đá!'], ['左边和前面都有石头！', 'R', 'Bên trái và phía trước đều có đá!'], ['水牛在过河，等一下！', 'S', 'Trâu đang qua sông, đợi một chút!']
    ]);
    o.innerHTML = `<div class="de bien"><p class="de-zh"></p><div class="gio"><i></i></div></div>
      <div class="song"><svg viewBox="0 0 600 250" preserveAspectRatio="xMidYMid slice"><path fill="#bfe8ee" d="M0 0h600v250H0z"/><path fill="#7fb9a5" d="M0 120c20-70 40-90 60-90s36 40 50 80c12-50 30-84 54-84s40 50 56 90c20-30 34-44 50-44s30 20 44 44c16-60 34-94 60-94s42 50 56 92c14-40 26-60 46-60s40 40 60 66h64v30H0z"/><path fill="#3e8d74" d="M0 130c30-50 50-62 70-62s34 30 48 62zM430 130c18-60 42-84 66-84s50 34 70 84zM240 130c10-24 24-34 38-34s30 12 40 34z"/><path fill="#55aebf" d="M0 126h600v124H0z"/><path class="song-nuoc" stroke="#d6f3f6" stroke-width="3" stroke-linecap="round" d="M40 160h70M220 150h50M430 165h80M120 205h90M340 215h110M30 235h60M520 232h60M270 185h50"/>
      <g class="be"><path fill="#b9853c" d="M-62 18h124l10 10H-72z"/><path stroke="#7a5320" stroke-width="2" d="M-64 23H64"/><path fill="#2f6f8f" d="M-12-8h24l5 27h-34z"/><circle cx="0" cy="-18" r="10" fill="#f3c9a0"/><path fill="#e7c66f" d="M-24-20 0-38l24 18z"/><path stroke="#6b4a1c" stroke-width="4" stroke-linecap="round" d="M14-4 46 34"/></g></svg></div>
      <div class="lai4"><button data-h="L" aria-label="Sang trái">◀${phimVi('左', 'zuǒ', 'trái')}</button><button data-h="U" aria-label="Đi thẳng">▲${phimVi('前', 'qián', 'thẳng')}</button><button data-h="S" aria-label="Dừng" class="dung-lai">■${phimVi('停', 'tíng', 'dừng')}</button><button data-h="R" aria-label="Sang phải">▶${phimVi('右', 'yòu', 'phải')}</button></div>`;
    const be = $c(o, '.be'), gio = $c(o, '.gio i'); let i = 0, khoa = true, het = 0;
    const dich = { L: 'translate(120px,188px)', R: 'translate(480px,188px)', U: 'translate(300px,142px) scale(.7)', S: 'translate(300px,196px)' };
    const ve = () => {
      k.buoc(i, bien.length); khoa = false; be.style.transform = 'translate(300px,196px)'; deZh(o, bien[i][0]);
      gio.style.transition = 'none'; gio.style.width = '100%'; void gio.offsetWidth; const s = [9, 14, 22][TD.goi] + (i < 3 ? 3 : 0); gio.style.transition = `width ${s}s linear`; gio.style.width = '0';
      clearTimeout(het); het = setTimeout(() => o.isConnected && chon(''), s * 1000);
    };
    const chon = h => {
      if (khoa) return; khoa = true; clearTimeout(het); gio.style.transition = 'none'; const [cau, d, vi] = bien[i], ok = h === d;
      be.style.transform = dich[d]; ok ? (k.dung(), AM.nuoc()) : k.sai();
      k.phan(ok, `${chuCau(cau)}<span class="vi">${vi}</span>${h ? '' : ' <span class="vi">Hết giờ rồi, câu sau mình nhanh hơn nhé!</span>'}`, () => { ++i < bien.length ? ve() : k.xong(); }, cau);
    };
    $c(o, '.lai4').onclick = e => { const b = e.target.closest('button'); if (b) chon(b.dataset.h); };
    const phim = e => { if (!o.isConnected) return removeEventListener('keydown', phim); const h = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'S' }[e.key]; if (h) { e.preventDefault(); chon(h); } };
    addEventListener('keydown', phim); ve();
  },

  // ---------- Van Nam: cho hoa ----------
  yn(o, k) {
    const hoa = m => `<g fill="${m}"><circle cx="24" cy="12" r="8"/><circle cx="35" cy="20" r="8"/><circle cx="31" cy="32" r="8"/><circle cx="17" cy="32" r="8"/><circle cx="13" cy="20" r="8"/></g><circle cx="24" cy="23" r="7" fill="#ffd257"/>`;
    const mua = [
      ['玫瑰十块钱一把，我要三把。', 30, 'Hoa hồng 10 tệ một bó, mình lấy 3 bó. 10 × 3 = 30', '#e2336b'],
      ['这种花八块钱一朵，买四朵。', 32, 'Loại hoa này 8 tệ một bông, mua 4 bông. 8 × 4 = 32', '#f29a1f'],
      ['一把玫瑰十五块，一朵白花六块，一共多少钱？', 21, 'Một bó hồng 15 tệ, một bông hoa trắng 6 tệ. 15 + 6 = 21', '#b9a6f0'],
      ['两把花五十块，今天便宜四块。', 46, 'Hai bó hoa 50 tệ, hôm nay rẻ hơn 4 tệ. 50 − 4 = 46', '#d6418f']
    ];
    o.innerHTML = `<div class="de khach"><p class="de-zh"></p></div><div class="quay"><div class="gio-hoa"></div><div class="tra-tien"><span>Em đưa</span><b id="tongTien">0</b><span>tệ</span></div></div>
      <div class="tien">${[1, 5, 10, 20].map(n => `<button data-n="${n}" style="--m:${{ 1: '#6fa36f', 5: '#8d6cc0', 10: '#3f7fc0', 20: '#b8863b' }[n]}"><b>${n}</b><span class="zh">元</span></button>`).join('')}</div>
      <div class="hai"><button class="nut phu bo">Lấy lại tiền</button><button class="nut tra">Trả tiền</button></div>`;
    let i = 0, t = 0, loi = 0, khoa = false; const veT = () => $c(o, '#tongTien').textContent = t;
    const ve = () => { k.buoc(i, mua.length); t = 0; loi = 0; khoa = false; veT(); deZh(o, mua[i][0]); $c(o, '.gio-hoa').innerHTML = [0, 1, 2, 3, 4].map(j => `<svg viewBox="0 0 48 60" style="--j:${j}"><path d="M24 30v28" stroke="#3d9a56" stroke-width="4"/>${hoa(i === 2 && j % 2 ? '#ffffff' : mua[i][3])}</svg>`).join(''); };
    $c(o, '.tien').onclick = e => { const b = e.target.closest('button'); if (!b || khoa || t + +b.dataset.n > 99) return; t += +b.dataset.n; AM.xu(); veT(); };
    $c(o, '.bo').onclick = () => { if (!khoa) { t = 0; veT(); AM.bam(); } };
    $c(o, '.tra').onclick = () => {
      if (khoa) return; const [cau, d, vi] = mua[i], ok = t === d;
      if (!ok && !loi++) { AM.sai(); rung($c(o, '.tra-tien')); bao(t < d ? 'Còn thiếu tiền. Em tính lại nhé!' : 'Đưa thừa rồi. Em tính lại nhé!'); return; }
      khoa = true; ok && !loi ? k.dung() : k.sai(); t = d; veT();
      k.phan(ok, `${chuCau(cau)}<span class="vi">${vi}</span>`, () => { ++i < mua.length ? ve() : k.xong(); }, cau);
    };
    ve();
  },

  // ---------- Cap Nhi Tan: tac chu bang ----------
  hb(o, k) {
    const chu = tron([['冷', '冫', '令', 'lạnh', 0, 'Lạnh như băng.'], ['河', '氵', '可', 'sông', 0, 'Sông thì đầy nước.'], ['灯', '火', '丁', 'đèn', 0, 'Ngày xưa đèn thắp bằng lửa.'], ['城', '土', '成', 'thành phố', 0, 'Tường thành xưa đắp bằng đất.'], ['雪', '雨', '彐', 'tuyết', 1, 'Tuyết cũng từ trên trời rơi xuống như mưa.'], ['冰', '冫', '水', 'băng', 0, 'Nước gặp lạnh thì thành băng.'], ['滑', '氵', '骨', 'trơn', 0, 'Sàn có nước thì rất trơn.']]);
    const bo = [['冫', 'băng'], ['氵', 'nước'], ['火', 'lửa'], ['土', 'đất'], ['雨', 'mưa']];
    o.innerHTML = `<div class="de"><p class="de-vi"></p></div><div class="dem-tuyet"><div class="khoi-bang"></div></div><div class="duc">${bo.map(b => `<button data-b="${b[0]}"><span class="zh">${b[0]}</span><small>bộ ${b[1]}</small></button>`).join('')}</div>`;
    let i = 0, loi = 0, khoa = false; const kb = $c(o, '.khoi-bang');
    const ve = () => { k.buoc(i, chu.length); khoa = false; loi = 0; const c = chu[i]; $c(o, '.de-vi').innerHTML = `Tạc chữ <b>${c[3]}</b> <i class="py">${TU[c[0]][0]}</i><small class="ng goi-bo">${c[5]} Vậy chọn bộ nào?</small>`; kb.className = 'khoi-bang' + (c[4] ? ' doc' : ''); kb.innerHTML = `<span class="thieu">?</span><span class="zh">${c[2]}</span>`; o.querySelectorAll('.duc button').forEach(b => b.disabled = false); };
    $c(o, '.duc').onclick = e => {
      const b = e.target.closest('button'); if (!b || khoa || b.disabled) return; const c = chu[i];
      if (b.dataset.b !== c[1]) { loi++; b.disabled = true; AM.sai(); rung(kb); return; }
      khoa = true; loi ? k.sai() : k.dung(); AM.bang(); kb.className = 'khoi-bang sang'; kb.innerHTML = `<span class="zh">${c[0]}</span>`;
      k.phan(!loi, `${chuCau(c[0])}<span class="vi">${c[0]} = ${c[1]} + ${c[2]}. ${c[5]}</span>`, () => { ++i < chu.length ? ve() : k.xong(); }, c[0]);
    };
    ve();
  },

  // ---------- Quang Chau: lat long diem tam ----------
  gz(o, k) {
    const cap = [['虾饺', 'há cảo tôm'], ['烧卖', 'xíu mại'], ['叉烧包', 'bánh bao xá xíu'], ['肠粉', 'bánh cuốn'], ['蛋挞', 'tart trứng'], ['早茶', 'trà sáng']];
    const the = tron(cap.flatMap(([a, b], j) => [[j, a, 1], [j, b, 0]]));
    o.innerHTML = `<p class="nho giua" role="status">Mở hai lồng: một chữ Hán, một nghĩa tiếng Việt.</p><div class="long">${the.map((t, j) => `<button data-i="${j}" aria-label="Lồng hấp ${j + 1}"><span class="nap"></span><span class="ruot${t[2] ? ' han' : ''}" data-r="${t[1]}">${t[2] ? chuTu(t[1]) : t[1]}</span></button>`).join('')}</div>`;
    let mo = [], xong = 0, khoa = false; const thay = new Set(); k.buoc(0, cap.length);
    $c(o, '.long').onclick = e => {
      const b = e.target.closest('button'); if (!b || khoa || b.classList.contains('mo')) return;
      b.classList.add('mo'); AM.bam(); const j = +b.dataset.i; if (the[j][2]) { noi(the[j][1]); const t = TU[the[j][1]]; $c(o, '.giua').innerHTML = `<b class="zh">${the[j][1]}</b> <i class="py">${t[0]}</i><span class="ng">: tìm lồng “${cap[the[j][0]][1]}”</span>`; } mo.push(j);
      if (mo.length < 2) return;
      const [x, y] = mo, B = n => o.querySelector(`[data-i="${n}"]`);
      if (the[x][0] === the[y][0]) { AM.dung(); k.dung(); B(x).classList.add('khop'); B(y).classList.add('khop'); mo = []; k.buoc(++xong, cap.length); if (xong === cap.length) setTimeout(() => k.xong(), 900); }
      else {
        // chi tinh loi khi ca hai long deu da tung mo (luot dau la lan do)
        if (thay.has(x) && thay.has(y)) k.sai(.5); khoa = true; setTimeout(() => { AM.sai(); B(x).classList.remove('mo'); B(y).classList.remove('mo'); mo = []; khoa = false; }, 1100);
      }
      thay.add(x); thay.add(y);
    };
  }
};
