/* Tu tien Han ngu 修仙 (/tu-tien) — xem tu-tien.js o may chu.
   · GET /api/tu-tien[?cap=]: canh gioi, tiem nang, cong phap (moi bai 1 cong phap) cua 1 cap.
   · Tu luyen: POST /api/tu-tien/luyen { u } → POST /api/tu-tien/tra-loi (may chu cham, tinh tang cong phap).
   · Do kiep: POST /api/tu-tien/kiep → POST /api/tu-tien/kiep/tra-loi (co gio moi cau, sai 3 cau la that bai).
   · Cau xep tu: CauDT (cau-dt.js). Sao: SaoGame (moi cau tu luyen dung +1, tran sao tro choi). Khong hien pinyin. */
(function () {
  'use strict';

  function $(s, r) { return (r || document).querySelector(s); }
  function $all(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function luuDoc(k, md) { try { var v = localStorage.getItem(k); return v == null ? md : v; } catch (e) { return md; } }
  function luuGhi(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* bo qua */ } }
  var HAN = /[㐀-鿿]/;

  // mau linh khi theo canh gioi: [sang, dam]
  var MAU = [
    ['#cfc8bb', '#8d8577'], ['#7ed6a1', '#2e8b57'], ['#6cc4ea', '#2779a7'], ['#ffd166', '#d9931a'],
    ['#ffa46b', '#d4611f'], ['#f47c6a', '#c23a2a'], ['#c98be0', '#8444a3'], ['#9c8cff', '#5b45d6'],
    ['#63d8c4', '#1f9482'], ['#8ea2ff', '#3c50c4'], ['#ffb3d1', '#d9558c'], ['#ffe07a', '#e0a100'],
    ['#a6ecff', '#2aa3c9'], ['#fff0a8', '#f0a500'],
  ];
  function mau(cg) { return MAU[Math.max(0, Math.min(MAU.length - 1, cg || 0))]; }

  var S = { du: null, lt: null, kp: null, tieng: luuDoc('hyv_tt_tieng', '1') !== '0', dang: false };

  /* ---------------- dang nhap & API ---------------- */
  function auth() {
    try { var a = JSON.parse(localStorage.getItem('hyv_auth') || 'null'); return a && a.token ? a : null; } catch (e) { return null; }
  }
  function loiMang(e) {
    if (e && e.name === 'AbortError') throw e;
    var x = new Error('Mất kết nối mạng — em kiểm tra wifi/4G rồi thử lại nhé.'); x.mang = true; throw x;
  }
  function goi(url, body) {
    var a = auth(), h = { 'Content-Type': 'application/json' };
    if (a) h.Authorization = 'Bearer ' + a.token;
    return fetch(url, body ? { method: 'POST', headers: h, body: JSON.stringify(body) } : { headers: h }).catch(loiMang).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { var e = new Error(j.error || 'Lỗi mạng, thử lại nhé.'); e.status = r.status; e.j = j; throw e; }
        return j;
      });
    });
  }
  var baoHen = null;
  function bao(t, kieu) {
    var el = $('#ttBao');
    el.textContent = t; el.className = 'tt-bao' + (kieu ? ' is-' + kieu : ''); el.hidden = false;
    clearTimeout(baoHen);
    baoHen = setTimeout(function () { el.hidden = true; }, 3200);
  }

  /* ---------------- am thanh: bo tong hop o /js/tu-tien-am.js (TTAm) ---------------- */
  function tieng(k, o) { if (S.tieng && window.TTAm) window.TTAm.tieng(k, o); }
  function noi(t) {
    if (!t || !S.tieng) return;
    if (window.DocZh) { window.DocZh.doc(t, { m: HAN.test(t) && t.length > 4 ? 'cau' : 'tu' }); return; }
    try {
      var u = new SpeechSynthesisUtterance(t); u.lang = 'zh-CN'; u.rate = 0.85;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) { /* may khong doc duoc */ }
  }

  /* ---------------- canh ve tay: nui, may, tu si ngoi thien ---------------- */
  function veTuSi(cg, x, y) {
    var m = mau(cg), ao = cg === 0 ? '#efe6d6' : '#fdfaf2', bay = cg >= 4;
    return '<g class="tt-tusi' + (bay ? ' is-bay' : '') + '" transform="translate(' + x + ' ' + y + ')">' +
      (cg > 0 ? '<circle class="tt-hao" r="62" cy="-34" fill="' + m[0] + '" opacity=".38"/>' +
        '<circle class="tt-hao tt-hao-2" r="44" cy="-34" fill="' + m[0] + '" opacity=".45"/>' +
        '<g class="tt-vong"><circle r="58" cy="-34" fill="none" stroke="' + m[1] + '" stroke-width="2.5" stroke-dasharray="3 14" stroke-linecap="round" opacity=".8"/></g>' : '') +
      '<g class="tt-nguoi" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' +
        '<path d="M-36 8 Q-44 -8 -20 -10 L20 -10 Q44 -8 36 8 Q0 22 -36 8Z" fill="' + ao + '"/>' +           // chan xep bang
        '<path d="M-19 -9 Q-22 -40 0 -42 Q22 -40 19 -9 Q0 -3 -19 -9Z" fill="' + ao + '"/>' +               // than
        '<path d="M-17 -34 Q-34 -22 -27 0" fill="none"/><path d="M17 -34 Q34 -22 27 0" fill="none"/>' +   // tay ao
        '<path d="M-8 -41 L0 -24 L8 -41" fill="none" stroke="' + m[1] + '" stroke-width="4"/>' +           // co ao
        '<path d="M-18 -14 Q0 -8 18 -14" fill="none" stroke="' + m[1] + '" stroke-width="4"/>' +           // dai lung
        '<circle cx="-26" cy="2" r="4.5" fill="#ffe0bd"/><circle cx="26" cy="2" r="4.5" fill="#ffe0bd"/>' +
        '<circle cx="0" cy="-58" r="17.5" fill="#ffe0bd"/>' +
        '<path d="M-17.5 -60 Q-17 -78 0 -78 Q17 -78 17.5 -60 Q9 -69 0 -67 Q-9 -69 -17.5 -60Z" fill="#2b1d3a"/>' +
        '<circle cx="0" cy="-82" r="6.5" fill="#2b1d3a"/>' +
        '<path d="M-10 -82 L10 -82" stroke="#e0a63a" stroke-width="3"/>' +
        '<path d="M-10 -56 q3.5 3.5 7 0M3 -56 q3.5 3.5 7 0" fill="none" stroke-width="2.4"/>' +
        '<path d="M-3 -48 q3 2.4 6 0" fill="none" stroke-width="2.2"/>' +
      '</g>' +
      '<circle cx="-11" cy="-51" r="3.2" fill="#ff9aa2" opacity=".6"/><circle cx="11" cy="-51" r="3.2" fill="#ff9aa2" opacity=".6"/>' +
      (cg >= 3 ? '<path d="M0 -69 l3 4 -3 4 -3 -4z" fill="#e5533d" stroke="#2b1d3a" stroke-width="1.2"/>' : '') +
    '</g>';
  }
  function may(x, y, s, lop) {
    return '<g class="tt-may ' + (lop || '') + '" transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-34 8 Q-44 8 -42 -1 Q-40 -10 -29 -8 Q-27 -20 -13 -19 Q-3 -27 8 -19 Q22 -22 26 -10 Q40 -11 40 0 Q40 8 30 8Z" fill="#fff" stroke="#2b1d3a" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="M-20 0 q6 -8 14 -2 M2 -2 q7 -7 14 0" fill="none" stroke="#2b1d3a" stroke-width="2" stroke-linecap="round" opacity=".45"/></g>';
  }
  // kieu: '' (dong phu) | 'kiep' (troi giong)
  function veCanh(cg, kieu) {
    var kp = kieu === 'kiep', m = mau(cg);
    var id = 'ttG' + (kp ? 'k' : 'd') + Math.floor(Math.random() * 1e6);
    return '<svg viewBox="0 0 360 210" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
        (kp ? '<stop offset="0" stop-color="#27224a"/><stop offset=".65" stop-color="#4b3f78"/><stop offset="1" stop-color="#7a6aa6"/>'
          : '<stop offset="0" stop-color="#bfe6e0"/><stop offset=".6" stop-color="#e9f5e6"/><stop offset="1" stop-color="#fff3d9"/>') +
      '</linearGradient></defs>' +
      '<rect width="360" height="210" fill="url(#' + id + ')"/>' +
      (kp ? '' : '<circle cx="286" cy="52" r="26" fill="#ffe9a8" stroke="#f0c25a" stroke-width="3"/>') +
      '<path d="M0 150 L42 92 L70 122 L108 66 L150 128 L196 84 L236 132 L278 78 L322 126 L360 96 L360 210 L0 210Z" fill="' + (kp ? '#3b3364' : '#a9d3c9') + '"/>' +
      '<path d="M-10 176 L36 128 L64 150 L104 112 L138 158 L360 210 L-10 210Z" fill="' + (kp ? '#2e2752' : '#6fae9f') + '" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M370 172 L318 118 L296 142 L262 110 L226 160 L0 210 L370 210Z" fill="' + (kp ? '#2e2752' : '#7fbfa8') + '" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"/>' +
      (kp ? '<g class="tt-maygiong"><path d="M-20 0 H380 V34 Q340 54 300 38 Q262 60 222 40 Q184 62 146 40 Q104 60 70 38 Q30 56 -20 36Z" fill="#1c1838" stroke="#0f0c24" stroke-width="3"/>' +
          '<path d="M30 22 q18 10 36 0 M130 24 q20 12 40 0 M236 22 q18 10 36 0" fill="none" stroke="#5b4f8a" stroke-width="3" stroke-linecap="round"/></g>'
        : may(62, 54, 0.9, 'm1') + may(214, 36, 0.62, 'm2') + may(318, 108, 0.7, 'm3')) +
      // tang da
      '<path d="M112 210 Q110 176 134 170 L226 170 Q250 176 248 210Z" fill="' + (kp ? '#5d557e' : '#b8afc9') + '" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M128 172 Q180 160 232 172 Q180 182 128 172Z" fill="' + (kp ? '#746c98' : '#d7d0e4') + '" stroke="#2b1d3a" stroke-width="3" stroke-linejoin="round"/>' +
      (kp ? '<ellipse class="tt-khien" cx="180" cy="128" rx="62" ry="66" fill="' + m[0] + '" fill-opacity=".16" stroke="#ffe07a" stroke-width="3.5" stroke-dasharray="10 7"/>' : '') +
      veTuSi(cg, 180, 162) +
      (kp ? '<path class="tt-set" d="M196 30 L168 84 L188 86 L162 140 L214 78 L192 76 L214 30Z" fill="#fff6c2" stroke="#ffd23a" stroke-width="3" stroke-linejoin="round"/>' : '') +
      '</svg>';
  }
  function pipHtml(tang, vm) {
    var h = '';
    for (var i = 1; i <= 9; i++) h += '<i class="' + (i <= tang ? 'co' : '') + '"></i>';
    return '<span class="tt-pip' + (vm ? ' is-vm' : '') + '" role="img" aria-label="Tầng ' + tang + ' trên 9">' + h + '</span>';
  }
  function bacTang(t, vm) { return vm ? 'vm' : t >= 7 ? 'c' : t >= 4 ? 'b' : t >= 1 ? 'a' : 'o'; }

  /* ---------------- tong quan ---------------- */
  function tai(cap) {
    return goi('/api/tu-tien' + (cap ? '?cap=' + encodeURIComponent(cap) : '')).then(function (du) {
      S.du = du;
      ve();
      return du;
    });
  }
  function ve() {
    var du = S.du;
    $('#ttDang').hidden = true;
    $('#ttKhach').hidden = true;
    veDongPhu();
    var coMo = du.capDs.some(function (c) { return c.mo > 0; });
    $('#ttTrong').hidden = coMo;
    $('#ttKinhCac').hidden = false;
    veSach();
    $('#ttBac').hidden = false;
    veBac();
  }
  function veDongPhu() {
    var du = S.du, cg = du.canhGioi[du.cg], m = mau(du.cg), box = $('#ttDongPhu');
    box.hidden = false;
    box.style.setProperty('--khi', m[0]); box.style.setProperty('--khi-dam', m[1]);
    $('#ttCanh').innerHTML = veCanh(du.cg);
    $('#ttCg').innerHTML = esc(cg.ten) + ' <b lang="zh">' + esc(cg.zh) + '</b>';
    $('#ttVm').textContent = du.vm;
    $('#ttTuVi').textContent = (du.tuVi || 0).toLocaleString('vi-VN');
    var nut = $('#ttKiepNut');
    if (!du.sau) {
      $('#ttTnSo').textContent = du.tiemNang;
      $('#ttTnI').style.width = '100%';
      $('#ttTnLoi').textContent = 'Em đã lên tới cảnh giới cao nhất. Bái phục!';
      nut.hidden = true;
      return;
    }
    nut.hidden = false;
    $('#ttTnSo').textContent = du.tiemNang + ' / ' + du.sau.can;
    $('#ttTnI').style.width = Math.min(100, Math.round(du.tiemNang / du.sau.can * 100)) + '%';
    $('#ttTnThanh').setAttribute('aria-valuenow', du.tiemNang); $('#ttTnThanh').setAttribute('aria-valuemax', du.sau.can);
    var thieu = Math.ceil((du.sau.can - du.tiemNang) / du.luat.tiemNang);
    nut.textContent = '⚡ Độ kiếp lên ' + du.sau.ten;
    nut.disabled = !du.duocKiep;
    nut.classList.toggle('is-san', !!du.duocKiep);
    $('#ttTnLoi').textContent = du.duocKiep ? 'Đủ tiềm năng rồi — độ kiếp để lên ' + du.sau.ten + ' ' + du.sau.zh + '!'
      : du.nghi && du.duDiem ? 'Vừa độ kiếp chưa qua. Tu luyện xong 1 lượt bất kì rồi độ kiếp lại nhé.'
      : 'Cần thêm ' + thieu + ' công pháp viên mãn để độ kiếp lên ' + du.sau.ten + ' ' + du.sau.zh + '.';
  }
  function veSach() {
    var du = S.du, sel = $('#ttCap');
    sel.innerHTML = du.capDs.map(function (c) {
      return '<option value="' + esc(c.id) + '"' + (c.id === du.cap ? ' selected' : '') + '>' + esc(c.ten) + ' — viên mãn ' + c.vm + '/' + c.tong + '</option>';
    }).join('');
    var mo = du.cp.filter(function (c) { return c.mo; }).length;
    $('#ttKinhGhi').textContent = mo ? 'Đã lĩnh ngộ ' + mo + '/' + du.cp.length + ' công pháp của cấp này. Mỗi công pháp viên mãn +' + du.luat.tiemNang + ' tiềm năng.'
      : 'Em chưa lĩnh ngộ công pháp nào của cấp này.';
    var khoa = du.cp.filter(function (c) { return !c.mo; });
    $('#ttSach').innerHTML = du.cp.filter(function (c) { return c.mo; }).map(function (c) {
      var b = bacTang(c.tang, c.vm);
      var bia = '<div class="tt-bia"><span class="tt-quyen">Quyển ' + esc(c.so == null ? '' : c.so) + '</span>' +
        '<b class="tt-sach-zh" lang="zh">' + esc(c.zh || c.ten) + '</b>' +
        '<span class="tt-tang">' + (c.mo ? (c.vm ? '圆满' : 'Tầng ' + c.tang) : '🔒') + '</span></div>';
      var tt;
      if (!c.mo) {
        tt = '<p class="tt-sach-ten">' + esc(c.ten) + '</p>' +
          '<p class="tt-sach-khoa">Học xong Bài ' + esc(c.so) + ' để lĩnh ngộ' + (c.lam ? ' (em đã làm ' + c.lam + '/' + du.luat.canPhan + ' phần)' : '') + '.</p>' +
          '<a class="tt-nut tt-nut-phu" href="' + esc(c.u) + '">Vào học bài →</a>';
      } else {
        tt = '<p class="tt-sach-ten">' + esc(c.ten) + '</p>' + pipHtml(c.tang, c.vm) +
          '<p class="tt-sach-so">' + (c.vm ? 'Viên mãn — đã thuộc ' + c.tu.tong + ' từ và ngữ pháp của bài'
            : 'Từ vựng ' + c.tu.co + '/' + c.tu.tong + (c.np.tong ? ' · Ngữ pháp ' + c.np.co + '/' + c.np.tong : '')) + '</p>' +
          '<button type="button" class="tt-nut ' + (c.vm ? 'tt-nut-phu' : 'tt-nut-chinh') + '" data-luyen="' + esc(c.u) + '">' + (c.vm ? 'Ôn lại' : c.pt ? 'Tu luyện tiếp' : 'Bắt đầu tu luyện') + '</button>';
      }
      return '<article class="tt-sach is-' + b + (c.mo ? '' : ' is-khoa') + '">' + bia + '<div class="tt-sach-tt">' + tt + '</div></article>';
    }).join('');
    // cong phap chua linh ngo: dong gon, bam vao la mo bai hoc; chi hien 3 quyen dau, con lai bam "Xem them"
    var hk = $('#ttKhoa');
    hk.hidden = !khoa.length;
    if (khoa.length) {
      var HIEN = S.moKhoa ? khoa.length : 3;
      hk.innerHTML = '<h3>Chưa lĩnh ngộ <span>— học xong bài (Kiểm tra cuối bài, hoặc ' + du.luat.canPhan + ' phần của bài) để mở</span></h3><div class="tt-khoa-ds">' +
        khoa.slice(0, HIEN).map(function (c) {
          return '<a class="tt-khoa-o" href="' + esc(c.u) + '"><span class="tt-khoa-ic" aria-hidden="true">🔒</span>' +
            '<span class="tt-khoa-chu"><b>Quyển ' + esc(c.so) + ' · <span lang="zh">' + esc(c.zh || c.ten) + '</span></b>' +
            '<small>' + esc(c.ten) + (c.lam ? ' · em đã làm ' + c.lam + '/' + du.luat.canPhan + ' phần' : '') + '</small></span>' +
            '<span class="tt-khoa-di" aria-hidden="true">Học →</span></a>';
        }).join('') + '</div>' +
        (khoa.length > HIEN ? '<button type="button" class="tt-nut tt-nut-phu tt-khoa-them" data-them>Xem thêm ' + (khoa.length - HIEN) + ' công pháp chưa lĩnh ngộ</button>' : '');
    }
  }
  function veBac() {
    var du = S.du;
    $('#ttBacDs').innerHTML = du.canhGioi.map(function (c, i) {
      var m = mau(i), tt = i < du.cg ? 'qua' : i === du.cg ? 'nay' : 'sau';
      return '<li class="is-' + tt + '" style="--khi:' + m[0] + ';--khi-dam:' + m[1] + '">' +
        '<span class="tt-bac-cau" aria-hidden="true">' + (i < du.cg ? '✓' : '') + '</span>' +
        '<b>' + esc(c.ten) + '</b><span lang="zh">' + esc(c.zh) + '</span>' +
        '<small>' + (i === 0 ? 'Khởi đầu' : c.can + ' tiềm năng') + (i === du.cg ? ' · em đang ở đây' : '') + '</small></li>';
    }).join('');
    var nay = $('#ttBacDs .is-nay'), khung = $('#ttBacDs');
    if (nay) khung.scrollLeft = Math.max(0, nay.offsetLeft - khung.offsetLeft - 130);
    var l = du.luat;
    $('#ttLuat').innerHTML = [
      'Mỗi bài học là một <b>công pháp</b>. Em học xong bài nào trên web (làm Kiểm tra cuối bài, hoặc ' + l.canPhan + ' phần của bài) thì lĩnh ngộ công pháp đó. Bài thầy cô giao cho lớp được mở sẵn.',
      '<b>Tu luyện</b>: mỗi từ của bài cần trả lời đúng ' + l.tuCan + ' lần (lần đầu chọn nghĩa, lần sau chọn chữ Hán), ngữ pháp cần đúng ' + l.npCan + ' câu khác nhau. Thuộc hết thì công pháp lên tầng 9 — <b>viên mãn</b>.',
      'Mỗi công pháp viên mãn cho <b>' + l.tiemNang + ' điểm tiềm năng</b>.',
      'Đủ tiềm năng thì <b>độ kiếp</b>: một bài kiểm tra lấy từ các công pháp đã viên mãn, mỗi câu có giờ. Sai ' + l.mang + ' câu là thất bại — tu luyện xong 1 lượt rồi độ kiếp lại.',
      'Độ kiếp thành công: lên cảnh giới mới và được thưởng ' + l.sao + ' ⭐.',
    ].map(function (t) { return '<li>' + t + '</li>'; }).join('');
  }
  /* ---------------- Phong Van Bang 风云榜 ---------------- */
  var DANH = { 1: ['Trạng Nguyên', '状元'], 2: ['Bảng Nhãn', '榜眼'], 3: ['Thám Hoa', '探花'] };
  var TEN_THE = { lop: 'Đồng môn', web: 'Thiên hạ', tuan: 'Tuần này' };
  S.pham = luuDoc('hyv_tt_bang', '');
  function conLai(ms) {
    var h = Math.floor(ms / 3600000), ngay = Math.floor(h / 24);
    return ngay ? ngay + ' ngày ' + (h % 24) + ' giờ' : Math.max(1, h) + ' giờ';
  }
  function soBang(x, tuan) {
    return tuan ? '+' + (x.tvt || 0).toLocaleString('vi-VN') + ' tu vi tuần này'
      : x.vm + ' viên mãn · ' + (x.tv || 0).toLocaleString('vi-VN') + ' tu vi';
  }
  function chipCg(cg) {
    var c = S.du.canhGioi[cg] || S.du.canhGioi[0], m = mau(cg);
    return '<span class="tt-bang-cg" style="--khi:' + m[0] + ';--khi-dam:' + m[1] + '">' + esc(c.ten) + '</span>';
  }
  function veBuc(x, tuan) {
    var d = DANH[x.hang] || DANH[3], m = mau(x.cg);
    return '<div class="tt-buc tt-buc-' + x.hang + (x.laEm ? ' is-em' : '') + '" style="--khi:' + m[0] + ';--khi-dam:' + m[1] + '">' +
      '<span class="tt-buc-danh"><b lang="zh">' + d[1] + '</b>' + d[0] + '</span>' +
      '<svg class="tt-buc-nv" viewBox="-70 -104 140 124" aria-hidden="true">' + veTuSi(x.cg, 0, 8) + '</svg>' +
      '<b class="tt-buc-ten">' + esc(x.ten) + (x.laEm ? ' <em>(em)</em>' : '') + '</b>' +
      chipCg(x.cg) +
      '<span class="tt-buc-so">' + soBang(x, tuan) + '</span>' +
      '<span class="tt-buc-be"><i>' + x.hang + '</i></span></div>';
  }
  function taiBang(pham) {
    if (typeof pham === 'string') { S.pham = pham; luuGhi('hyv_tt_bang', pham); } // .then(taiBang) truyen vao du lieu tong quan -> bo qua
    var ghi = $('#ttBangGhi');
    goi('/api/tu-tien/bang' + (S.pham ? '?pham=' + S.pham : '')).then(function (b) {
      if (!S.du) return;
      S.pham = b.pham;
      var tuan = b.pham === 'tuan', ds = b.ds || [];
      $('#ttBang').hidden = false;
      $('#ttTabLop').hidden = !b.coLop;
      $all('.tt-pvb-the [data-pham]').forEach(function (n) { n.setAttribute('aria-selected', n.dataset.pham === b.pham ? 'true' : 'false'); });
      var chip = $('#ttHangChip');
      chip.hidden = !b.hang;
      $('#ttHangChu').textContent = 'Hạng ' + b.hang + ' · ' + TEN_THE[b.pham];
      ghi.innerHTML = (b.pham === 'lop' ? 'Các bạn lớp <b>' + esc(b.tenLop || 'của em') + '</b> · xếp theo cảnh giới'
        : b.pham === 'web' ? 'Tu sĩ cả web · xếp theo cảnh giới'
        : 'Tu vi kiếm được từ thứ Hai · còn <b>' + conLai(b.conMs) + '</b> là sang tuần mới') +
        (b.hang ? ' — em đang <b>hạng ' + b.hang + '</b>.' : tuan ? ' — tuần này em chưa tu luyện, vào luyện 1 lượt là có tên!' : ' — em tu luyện 1 lượt là có tên trên bảng!');
      if (!ds.length) {
        $('#ttBangDai').innerHTML = '';
        $('#ttBangDs').innerHTML = '<li class="tt-bang-trong">Bảng còn trống — em hãy là người đầu tiên khắc tên! ✨</li>';
        return;
      }
      var buc = ds.length >= 3 ? ds.slice(0, 3) : [];
      // buc vinh danh: hang 2 - hang 1 - hang 3
      $('#ttBangDai').innerHTML = buc.length ? [buc[1], buc[0], buc[2]].map(function (x) { return veBuc(x, tuan); }).join('') : '';
      var con = ds.slice(buc.length), truoc = buc.length ? buc[buc.length - 1].hang : 0;
      $('#ttBangDs').innerHTML = con.map(function (x) {
        var cach = x.hang > truoc + 1 && x.laEm && con.indexOf(x) === con.length - 1 && con.length > 1 ? '<li class="tt-bang-cach" aria-hidden="true">⋯</li>' : '';
        truoc = x.hang;
        return cach + '<li class="' + (x.laEm ? 'is-em' : '') + (x.hang === 1 ? ' is-1' : '') + '"><span class="tt-bang-hang">' + x.hang + '</span>' +
          '<span class="tt-bang-ten">' + esc(x.ten) + (x.laEm ? ' <em>(em)</em>' : '') + '</span>' +
          chipCg(x.cg) +
          '<span class="tt-bang-so">' + soBang(x, tuan) + '</span></li>';
      }).join('');
    }).catch(function () { if (!$('#ttBangDs').children.length) $('#ttBang').hidden = true; else ghi.textContent = 'Chưa tải được bảng — em thử lại nhé.'; });
  }
  $all('.tt-pvb-the [data-pham]').forEach(function (n) {
    n.addEventListener('click', function () { if (n.getAttribute('aria-selected') !== 'true') { tieng('cham'); taiBang(n.dataset.pham); } });
  });

  /* ---------------- ve 1 cau hoi (dung chung tu luyen + do kiep) ---------------- */
  var CHU = ['A', 'B', 'C', 'D'];
  function veCau(noiEl, q, so, tong, gui) {
    var laDS = !q.k && q.opts.length === 2 && q.opts[0] === 'Đúng';
    var de = '';
    if (q.k === 'xep') {
      de = q.ctx ? '<p class="tt-ctx tt-ctx-lon">«' + esc(q.ctx) + '»</p>' : '';
    } else {
      if (q.zh) {
        var zh = esc(q.zh).replace(/_{2,}/, '<span class="tt-o" data-o></span>');
        de += '<div class="tt-de" lang="zh"><span>' + zh + '</span>' +
          (q.loai === 'tu' ? '<button type="button" class="tt-loa" data-noi="' + esc(q.zh) + '" aria-label="Nghe đọc">🔊</button>' : '') + '</div>';
      }
      if (q.ctx) de += '<p class="tt-ctx' + (q.zh ? '' : ' tt-ctx-lon') + '">' + esc(q.ctx) + '</p>';
    }
    var goiY = q.goi ? '<button type="button" class="tt-goi-nut" data-goi>💡 Gợi ý</button><p class="tt-goi" hidden>' + esc(q.goi) + '</p>' : '';
    var lua = q.k === 'xep' ? '<div class="tt-xep" data-xep></div>'
      : '<div class="tt-lua' + (laDS ? ' is-ds' : '') + '">' + q.opts.map(function (o, i) {
        var zhO = HAN.test(o);
        return '<button type="button" class="tt-lc" data-chon="' + i + '"><span class="tt-chu" aria-hidden="true">' + (laDS ? (i === 0 ? 'Đ' : 'S') : CHU[i]) + '</span>' +
          '<span class="tt-lc-chu"' + (zhO ? ' lang="zh"' : '') + '>' + esc(o) + '</span></button>';
      }).join('') + '</div>';
    noiEl.innerHTML = '<div class="tt-cau is-' + (q.loai === 'tu' ? 'tu' : 'np') + '">' +
      '<div class="tt-cau-dau"><span class="tt-cau-so">Câu ' + so + '/' + tong + '</span><span class="tt-cau-loai">' + (q.loai === 'tu' ? 'Từ vựng' : 'Ngữ pháp') + '</span></div>' +
      '<p class="tt-lenh">' + esc(q.lenh) + '</p>' + de + goiY + lua + '<div class="tt-kq" data-kq hidden></div></div>';
    var khoa = false;
    function nop(b) { if (khoa) return; khoa = true; noiEl.querySelector('.tt-cau').classList.add('is-khoa'); gui(b); }
    if (q.k === 'xep') window.CauDT.ve(noiEl.querySelector('[data-xep]'), q, nop);
    $all('[data-chon]', noiEl).forEach(function (b) {
      b.addEventListener('click', function () { if (khoa) return; b.classList.add('is-chon'); nop({ chon: +b.getAttribute('data-chon') }); });
    });
    var g = noiEl.querySelector('[data-goi]');
    if (g) g.addEventListener('click', function () { g.hidden = true; noiEl.querySelector('.tt-goi').hidden = false; });
    return { moKhoa: function () { khoa = false; noiEl.querySelector('.tt-cau').classList.remove('is-khoa'); $all('.is-chon', noiEl).forEach(function (x) { x.classList.remove('is-chon'); }); } };
  }
  // danh dau dap an + khung ket qua; tra ve phan tu khung ket qua de them nut
  function hienKq(noiEl, q, kq, them) {
    var cauDung = '';
    if (q.k === 'xep') cauDung = String(kq.dap || '');
    else {
      $all('[data-chon]', noiEl).forEach(function (b) {
        var i = +b.getAttribute('data-chon');
        b.disabled = true;
        if (i === kq.dap) b.classList.add('is-dung');
        else if (b.classList.contains('is-chon')) b.classList.add('is-sai');
      });
      var o = noiEl.querySelector('[data-o]');
      if (o && q.opts[kq.dap] != null) { o.textContent = q.opts[kq.dap]; o.classList.add('is-dien'); cauDung = q.zh.replace(/_{2,}/, q.opts[kq.dap]); }
    }
    var h = '<p class="tt-kq-dau">' + (kq.dung ? '✓ Chính xác!' : kq.quaGio ? '⏱ Hết giờ!' : '✗ Chưa đúng') + '</p>';
    if (kq.tu) h += '<p class="tt-kq-tu"><b lang="zh">' + esc(kq.tu.zh) + '</b> = ' + esc(kq.tu.nghia) + ' <button type="button" class="tt-loa" data-noi="' + esc(kq.tu.zh) + '" aria-label="Nghe đọc">🔊</button></p>';
    else if (q.k === 'xep') h += '<p class="tt-kq-tu"><span class="tt-kq-nhan">Câu đúng:</span> <b lang="zh">' + esc(cauDung) + '</b> <button type="button" class="tt-loa" data-noi="' + esc(cauDung) + '" aria-label="Nghe đọc">🔊</button></p>';
    else if (!kq.dung && q.opts[kq.dap] != null) h += '<p class="tt-kq-tu"><span class="tt-kq-nhan">Đáp án:</span> <b' + (HAN.test(q.opts[kq.dap]) ? ' lang="zh"' : '') + '>' + esc(q.opts[kq.dap]) + '</b></p>';
    if (kq.why) h += '<p class="tt-kq-vi">' + esc(kq.why) + '</p>';
    h += them || '';
    var box = noiEl.querySelector('[data-kq]');
    box.innerHTML = h; box.hidden = false;
    box.className = 'tt-kq ' + (kq.dung ? 'is-dung' : 'is-sai');
    box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    return box;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-noi]');
    if (b) { noi(b.getAttribute('data-noi')); return; }
    if (e.target.closest('#ttTieng')) return;
    if (e.target.closest('.cdt-the')) return; // the tu da keu o pointerdown
    if (e.target.closest('[data-goi]')) tieng('goi');
    else if (e.target.closest('button, a.tt-nut, .tt-ve')) tieng('cham');
  });
  // the tu trong cau xep: CauDT ve lai ngay khi cham nen khong co su kien click
  document.addEventListener('pointerdown', function (e) {
    if (e.target.closest && e.target.closest('.cdt-the[data-i]')) tieng('the');
  });

  /* ---------------- tu luyen ---------------- */
  function capNhatCp(cp) {
    if (!cp) return;
    $('#ttLuyenPip').outerHTML = pipHtml(cp.tang, cp.vm).replace('class="tt-pip', 'id="ttLuyenPip" class="tt-pip');
    $('#ttLuyenI').style.width = (cp.vm ? 100 : cp.pt) + '%';
  }
  function moLuyen(u) {
    if (S.dang) return;
    S.dang = true;
    goi('/api/tu-tien/luyen', { u: u }).then(function (l) {
      S.dang = false;
      S.lt = { id: l.id, u: u, cau: l.cau, i: 0, dung: 0, on: l.on, cp: l.cp, tangDau: l.cp.tang, vmDau: l.cp.vm, vienMan: false, chuoi: 0 };
      if (window.SaoGame) window.SaoGame.batDauVan();
      if (window.NhoTu) window.NhoTu.batDauVan();
      $('#ttLuyenTen').innerHTML = 'Quyển ' + esc(l.cp.so) + ' · <span lang="zh">' + esc(l.cp.zh || l.cp.ten) + '</span>';
      capNhatCp(l.cp);
      $('#ttLuyen').hidden = false;
      document.body.classList.add('tt-mo');
      tieng('mo');
      cauLuyen();
    }).catch(function (e) { S.dang = false; bao(e.message, 'loi'); });
  }
  function cauLuyen() {
    var lt = S.lt, q = lt.cau[lt.i], noiEl = $('#ttLuyenNoi');
    $('#ttLuyenDem').textContent = (lt.i + 1) + '/' + lt.cau.length;
    var dk = veCau(noiEl, q, lt.i + 1, lt.cau.length, function (b) {
      goi('/api/tu-tien/tra-loi', Object.assign({ id: lt.id, i: lt.i }, b)).then(function (kq) {
        if (kq.dung) { lt.dung++; lt.chuoi++; tieng('dung', { chuoi: lt.chuoi }); if (window.SaoGame) window.SaoGame.dung(); }
        else { lt.chuoi = 0; tieng('sai'); if (window.SaoGame) window.SaoGame.sai(); }
        // tu vung sai -> lich on cua trang chu (nho-tu.js); cong phap = bai em da hoc nen duoc them tu moi vao lich
        if (kq.tu && window.NhoTu) { try { window.NhoTu.ghi({ zh: kq.tu.zh, py: kq.tu.py || '', vn: kq.tu.nghia, url: lt.u, on: 1 }, !!kq.dung); } catch (e) { /* bo qua */ } }
        lt.cp = kq.cp || lt.cp;
        Object.assign(S.du, { cg: kq.cg, vm: kq.vm, tiemNang: kq.tiemNang, tuVi: kq.tuVi, sau: kq.sau, duocKiep: kq.duocKiep, duDiem: kq.duDiem, nghi: kq.nghi });
        capNhatCp(lt.cp);
        var ghi = '';
        if (kq.dung && kq.tinh) ghi = '<p class="tt-kq-diem">+1 tu vi' + (kq.lenTang && !kq.vienMan ? ' · công pháp lên <b>tầng ' + lt.cp.tang + '</b>!' : '') + '</p>';
        else if (kq.dung && kq.nhanh) ghi = '<p class="tt-kq-diem is-mo">Em trả lời nhanh quá nên câu này chưa được tính — đọc kĩ rồi hãy chọn nhé.</p>';
        if (kq.vienMan) { lt.vienMan = true; ghi = '<p class="tt-kq-diem is-vm">圆满 Công pháp viên mãn! +' + S.du.luat.tiemNang + ' tiềm năng</p>'; setTimeout(function () { tieng('vm'); }, 450); }
        else if (kq.lenTang) setTimeout(function () { tieng('tang'); }, 450);
        var cuoi = lt.i >= lt.cau.length - 1;
        var box = hienKq(noiEl, q, kq, ghi + '<button type="button" class="tt-nut tt-nut-chinh tt-nut-tiep" data-tiep>' + (cuoi ? 'Xem kết quả' : 'Câu tiếp →') + '</button>');
        var nut = box.querySelector('[data-tiep]');
        nut.addEventListener('click', function () { lt.i++; if (lt.i >= lt.cau.length) ketLuyen(); else cauLuyen(); });
        nut.focus({ preventScroll: true });
      }).catch(function (e) {
        if (e.j && e.j.het) { bao(e.message, 'loi'); dongLuyen(); return; }
        bao(e.message, 'loi'); dk.moKhoa();
        if (q.k === 'xep') cauLuyen(); // ve lai de xep lai
      });
    });
  }
  function ketLuyen() {
    var lt = S.lt, cp = lt.cp, du = S.du;
    var h = '<div class="tt-ket' + (lt.vienMan ? ' is-vm' : '') + '">' +
      '<p class="tt-ket-ic" aria-hidden="true">' + (lt.vienMan ? '📜' : '🧘') + '</p>' +
      '<h2>' + (lt.vienMan ? '<span lang="zh">圆满</span> Công pháp viên mãn!' : lt.on ? 'Ôn xong một lượt' : 'Xong một lượt tu luyện') + '</h2>' +
      '<p class="tt-ket-dung">Đúng <b>' + lt.dung + '/' + lt.cau.length + '</b> câu</p>' +
      pipHtml(cp.tang, cp.vm) +
      '<p class="tt-ket-tang">' + (cp.vm ? (lt.vienMan ? '+' + du.luat.tiemNang + ' tiềm năng — em đang có ' + du.tiemNang + (du.sau && du.tiemNang < du.sau.can ? ' / ' + du.sau.can : '') + ' điểm' : 'Công pháp này đã viên mãn — ôn lại để nhớ lâu.')
        : (cp.tang > lt.tangDau ? 'Tầng ' + lt.tangDau + ' → <b>tầng ' + cp.tang + '</b>' : 'Tầng ' + cp.tang) + ' · Từ vựng ' + cp.tu.co + '/' + cp.tu.tong + (cp.np.tong ? ' · Ngữ pháp ' + cp.np.co + '/' + cp.np.tong : '')) + '</p>' +
      (window.SaoGame ? window.SaoGame.tongKetHtml() : '') +
      '<div class="tt-ket-nut">' +
        (du.duocKiep ? '<button type="button" class="tt-nut tt-nut-kiep is-san" data-kiep>⚡ Độ kiếp lên ' + esc(du.sau.ten) + '</button>' : '') +
        (cp.vm ? '' : '<button type="button" class="tt-nut tt-nut-chinh" data-nua>Tu luyện tiếp</button>') +
        '<button type="button" class="tt-nut tt-nut-phu" data-ve>Về động phủ</button>' +
      '</div></div>';
    var noiEl = $('#ttLuyenNoi');
    noiEl.innerHTML = h;
    setTimeout(function () { tieng('ket'); }, 120);
    $('#ttLuyenDem').textContent = '';
    var u = lt.u;
    var n = noiEl.querySelector('[data-nua]'), k = noiEl.querySelector('[data-kiep]');
    if (n) n.addEventListener('click', function () { moLuyen(u); });
    if (k) k.addEventListener('click', function () { dongLuyen(); hoiKiep(); });
    noiEl.querySelector('[data-ve]').addEventListener('click', dongLuyen);
  }
  function dongLuyen() {
    $('#ttLuyen').hidden = true;
    document.body.classList.remove('tt-mo');
    S.lt = null;
    tai(S.du && S.du.cap).then(taiBang).catch(function () { /* giu man cu */ });
  }

  /* ---------------- do kiep ---------------- */
  function hoiKiep() {
    var du = S.du;
    if (!du.sau) return;
    if (!du.duocKiep) { bao($('#ttTnLoi').textContent, 'loi'); return; }
    var m = mau(du.cg + 1);
    $('#ttKiepTen').innerHTML = 'Độ kiếp lên ' + esc(du.sau.ten) + ' <span lang="zh">' + esc(du.sau.zh) + '</span>';
    $('#ttKiepLoi').textContent = ''; $('#ttKiepMang').innerHTML = '';
    $('#ttKiepCanh').innerHTML = veCanh(du.cg, 'kiep');
    $('#ttKiepGio').hidden = true;
    $('#ttKiep').style.setProperty('--khi', m[0]);
    $('#ttKiepNoi').innerHTML = '<div class="tt-ket tt-kp-chao">' +
      '<h2>Thiên kiếp sắp giáng xuống!</h2>' +
      '<ul><li><b>' + du.sau.so + ' đạo lôi kiếp</b> = ' + du.sau.so + ' câu hỏi lấy từ các công pháp em đã viên mãn.</li>' +
      '<li>Mỗi câu có giờ. Trả lời đúng là đỡ được một đạo sét.</li>' +
      '<li>Em có <b>' + du.luat.mang + ' lớp hộ thể</b> — sai ' + du.luat.mang + ' câu là độ kiếp thất bại.</li>' +
      '<li>Thất bại hoặc bỏ giữa chừng: tu luyện xong 1 lượt rồi mới độ kiếp lại được.</li></ul>' +
      '<div class="tt-ket-nut"><button type="button" class="tt-nut tt-nut-kiep is-san" data-bd>⚡ Bắt đầu độ kiếp</button>' +
      '<button type="button" class="tt-nut tt-nut-phu" data-sau>Để sau</button></div></div>';
    $('#ttKiep').hidden = false;
    document.body.classList.add('tt-mo', 'tt-kp-mo');
    setTimeout(function () { tieng('kiepchao'); }, 150);
    $('#ttKiepNoi [data-sau]').addEventListener('click', function () { dongKiep(false); });
    $('#ttKiepNoi [data-bd]').addEventListener('click', function () {
      if (S.dang) return;
      S.dang = true;
      goi('/api/tu-tien/kiep', {}).then(function (k) {
        S.dang = false;
        S.kp = { id: k.id, cau: k.cau, i: 0, sai: 0, mang: k.mang, den: k.den, hen: null, xong: false };
        S.du.nghi = true; S.du.duocKiep = false;
        if (window.NhoTu) window.NhoTu.batDauVan();
        tieng('kiepbd');
        if (S.tieng && window.TTAm) window.TTAm.gioBat();
        veMang();
        cauKiep();
      }).catch(function (e) { S.dang = false; bao(e.message, 'loi'); dongKiep(true); });
    });
  }
  function veMang() {
    var kp = S.kp, h = '';
    for (var i = 0; i < kp.mang; i++) h += '<i class="' + (i < kp.mang - kp.sai ? 'co' : '') + '">🛡️</i>';
    $('#ttKiepMang').innerHTML = h;
    $('#ttKiepLoi').textContent = 'Lôi kiếp ' + Math.min(kp.i + 1, kp.cau.length) + '/' + kp.cau.length;
  }
  function dungGio() { var kp = S.kp; if (kp && kp.hen) { clearTimeout(kp.hen); kp.hen = null; } if (kp && kp.tich) { clearTimeout(kp.tich); clearInterval(kp.tich); kp.tich = null; } var t = $('#ttKiepGio i'); if (t) { var w = getComputedStyle(t).width; t.style.transition = 'none'; t.style.width = w; } }
  function cauKiep() {
    var kp = S.kp, q = kp.cau[kp.i], noiEl = $('#ttKiepNoi'), canh = $('#ttKiepCanh');
    canh.classList.remove('is-chan', 'is-trung');
    veMang();
    var daGui = false;
    function gui(b) {
      if (daGui) return;
      daGui = true;
      dungGio();
      goi('/api/tu-tien/kiep/tra-loi', Object.assign({ id: kp.id, i: kp.i }, b)).then(function (kq) {
        kp.sai = kq.sai;
        if (kq.tu && window.NhoTu) { try { window.NhoTu.ghi({ zh: kq.tu.zh, py: kq.tu.py || '', vn: kq.tu.nghia }, !!kq.dung); } catch (e) { /* bo qua */ } }
        void canh.offsetWidth;
        canh.classList.add(kq.dung ? 'is-chan' : 'is-trung');
        tieng('set');
        setTimeout(function () { tieng(kq.dung ? 'chan' : 'vo'); }, 260);
        veMang();
        if (kq.ket) {
          kp.xong = true;
          Object.assign(S.du, { cg: kq.cg, vm: kq.vm, tiemNang: kq.tiemNang, tuVi: kq.tuVi, sau: kq.sau, duocKiep: kq.duocKiep, duDiem: kq.duDiem, nghi: kq.nghi });
        }
        var box = hienKq(noiEl, q, kq, '<button type="button" class="tt-nut tt-nut-chinh tt-nut-tiep" data-tiep>' + (kq.ket ? 'Xem kết quả' : 'Đạo sét tiếp theo →') + '</button>');
        var nut = box.querySelector('[data-tiep]');
        nut.addEventListener('click', function () { if (kq.ket) ketKiep(kq); else { kp.i++; cauKiep(); } });
        nut.focus({ preventScroll: true });
      }).catch(function (e) {
        bao(e.message, 'loi');
        if (e.j && e.j.het) { dongKiep(true); return; }
        daGui = false; cauKiep();
      });
    }
    veCau(noiEl, q, kp.i + 1, kp.cau.length, gui);
    // dong ho
    var gio = $('#ttKiepGio'), thanh = gio.querySelector('i');
    gio.hidden = false;
    thanh.style.transition = 'none'; thanh.style.width = '100%';
    void thanh.offsetWidth;
    thanh.style.transition = 'width ' + q.giay + 's linear'; thanh.style.width = '0%';
    kp.hen = setTimeout(function () { tieng('hetgio'); gui({ het: true }); }, q.giay * 1000);
    // 5 giay cuoi: go mo dem nguoc
    kp.tich = setTimeout(function () {
      var con = 5;
      tieng('tich');
      kp.tich = setInterval(function () { con--; if (con <= 0) { clearInterval(kp.tich); kp.tich = null; return; } tieng('tich', { gap: con <= 2 }); }, 1000);
    }, Math.max(0, q.giay - 5) * 1000);
  }
  function ketKiep(kq) {
    var du = S.du, qua = kq.ket === 'qua', cg = du.canhGioi[du.cg], m = mau(du.cg), noiEl = $('#ttKiepNoi');
    $('#ttKiepGio').hidden = true;
    if (window.TTAm) window.TTAm.gioTat();
    var canh = $('#ttKiepCanh');
    canh.classList.remove('is-chan', 'is-trung');
    if (qua) {
      canh.classList.add('is-qua');
      canh.innerHTML = veCanh(du.cg);
      tieng('dotpha');
      noiEl.innerHTML = '<div class="tt-ket is-vm" style="--khi:' + m[0] + ';--khi-dam:' + m[1] + '">' +
        '<p class="tt-ket-nho">Độ kiếp thành công!</p>' +
        '<h2 class="tt-ket-cg">' + esc(cg.ten) + ' <b lang="zh">' + esc(cg.zh) + '</b></h2>' +
        '<p class="tt-ket-tang">Em đã đột phá lên cảnh giới mới' + (kq.sao ? ' · thưởng <b>+' + kq.sao + ' ⭐</b>' : '') + '</p>' +
        (du.sau ? '<p class="tt-ket-dung">Cảnh giới kế tiếp: ' + esc(du.sau.ten) + ' — cần ' + du.sau.can + ' tiềm năng.</p>' : '') +
        '<div class="tt-ket-nut"><button type="button" class="tt-nut tt-nut-chinh" data-ve>Về động phủ</button></div></div>';
    } else {
      noiEl.innerHTML = '<div class="tt-ket">' +
        '<p class="tt-ket-ic" aria-hidden="true">🌩️</p><h2>Độ kiếp chưa qua</h2>' +
        '<p class="tt-ket-tang">Hộ thể đã vỡ hết. Không sao — tu luyện thêm 1 lượt cho vững rồi độ kiếp lại nhé.</p>' +
        '<div class="tt-ket-nut"><button type="button" class="tt-nut tt-nut-chinh" data-ve>Về động phủ tu luyện</button></div></div>';
      tieng('thua');
    }
    noiEl.querySelector('[data-ve]').addEventListener('click', function () { dongKiep(true); });
  }
  function dongKiep(taiLai) {
    dungGio();
    if (window.TTAm) window.TTAm.gioTat();
    $('#ttKiep').hidden = true;
    $('#ttKiepCanh').classList.remove('is-qua', 'is-chan', 'is-trung');
    document.body.classList.remove('tt-mo', 'tt-kp-mo');
    S.kp = null;
    if (taiLai) tai(S.du && S.du.cap).then(taiBang).catch(function () { /* giu man cu */ });
  }

  /* ---------------- su kien ---------------- */
  $('#ttSach').addEventListener('click', function (e) {
    var b = e.target.closest('[data-luyen]');
    if (b) moLuyen(b.getAttribute('data-luyen'));
  });
  $('#ttKhoa').addEventListener('click', function (e) {
    if (e.target.closest('[data-them]')) { S.moKhoa = true; veSach(); }
  });
  $('#ttCap').addEventListener('change', function () {
    S.moKhoa = false;
    luuGhi('hyv_tt_cap', this.value);
    tai(this.value).catch(function (e) { bao(e.message, 'loi'); });
  });
  $('#ttKiepNut').addEventListener('click', hoiKiep);
  $('#ttLuyenDong').addEventListener('click', dongLuyen);
  $('#ttKiepDong').addEventListener('click', function () {
    var kp = S.kp;
    if (kp && !kp.xong && !window.confirm('Bỏ độ kiếp giữa chừng sẽ tính là thất bại. Em vẫn muốn thoát?')) return;
    dongKiep(!!kp);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('#ttLuyen').hidden) dongLuyen();
    else if (!$('#ttKiep').hidden) $('#ttKiepDong').click();
  });
  var nutTieng = $('#ttTieng');
  function veTieng() { nutTieng.textContent = S.tieng ? '🔊' : '🔇'; nutTieng.setAttribute('aria-pressed', S.tieng ? 'true' : 'false'); }
  nutTieng.addEventListener('click', function () {
    S.tieng = !S.tieng; luuGhi('hyv_tt_tieng', S.tieng ? '1' : '0'); veTieng();
    if (window.TTAm) window.TTAm.datBat(S.tieng);
    if (!S.tieng) { try { speechSynthesis.cancel(); } catch (e) { /* bo qua */ } }
    else { tieng('goi'); if (S.kp && !S.kp.xong && window.TTAm) window.TTAm.gioBat(); }
  });
  veTieng();
  if (window.TTAm) window.TTAm.datBat(S.tieng);

  /* ---------------- khoi dong ---------------- */
  if (!auth()) {
    $('#ttDang').hidden = true;
    $('#ttCanhKhach').innerHTML = veCanh(3);
    $('#ttKhach').hidden = false;
  } else {
    tai(luuDoc('hyv_tt_cap', '')).then(taiBang).catch(function (e) {
      if (e.status === 401) {
        $('#ttDang').hidden = true;
        $('#ttCanhKhach').innerHTML = veCanh(3);
        $('#ttKhach').hidden = false;
        return;
      }
      $('#ttDang').textContent = e.message + ' Tải lại trang để thử lại.';
    });
  }
})();
