/* Dap an nhieu cho bai IT TU (2026-12-26) — dung chung cho cac bo sinh cau trac nghiem:
   tro-nha.js (trang /game), lop-kiemtra.js (Kiem tra bai cu, On to, the giay, tro dien thoai /choi), nong-trai.js (hoi tu vung).
   Bai chi co 4–8 tu thi dap an sai lap lai, it lua chon, hoac khac loai (so giua danh tu) -> doan bua cung dung.
   · NhieuMuon.tai(urls, soTu): bai dang choi co it hon IT tu -> hoi may chu /api/tu-muon tu cua bai CUNG CAP
     (bai truoc gan nhat truoc, khong bao gio cap khac). Nho trong bo nho trang; loi mang thi tra [] (choi nhu cu).
   · NhieuMuon.bu(tu, ds, muon, opt): them tu muon vao ds (ung vien sai cua bai) cho du opt.du (mac dinh 6) ung vien,
     uu tien cung tu loai, do dai gan bang, bai gan; bo tu trung nghia / trung chu voi dap an. Chon theo bam (hash)
     tu + ung vien: cung mot cau thi cung mot bo, cau khac thi bo khac — khong ngau nhien, de kiem tra khong chap chon.
   Tu muon CHI lam lua chon sai: khong bao gio thanh cau hoi, khong vao lich on / Tu kho / danh sach tu sai.
   Chay duoc trong Node (module.exports) de kiem tra. */
(function (goc) {
  'use strict';
  var IT = 12, DU = 6;

  function str(s) { return s == null ? '' : String(s).replace(/\s+/g, ' ').trim(); }
  function laHan(s) { return /^[㐀-鿿]+$/.test(str(s).replace(/[\s·…（）()]/g, '')); }
  function nghiaGon(vn) { return str(vn).toLowerCase(); }
  // Cac cum nghia "bạn, con, em (gọi người)" -> ['bạn', 'con', 'em']
  function cumNghia(vn) {
    return str(vn).toLowerCase().replace(/\([^)]*\)|（[^）]*）/g, ',').split(/[,;/、]|\bhoặc\b/)
      .map(function (p) { return p.replace(/[.…!?"“”«»]/g, '').replace(/\s+/g, ' ').trim(); }).filter(Boolean);
  }
  // Hai tu trung nghia: cung chu, hoac co mot cum nghia giong het (他 «anh ấy, bạn ấy» / 她 «cô ấy, bạn ấy»)
  function trungNghia(a, b) {
    if (!a || !b) return false;
    if (str(a.zh) && str(a.zh) === str(b.zh)) return true;
    if (nghiaGon(a.vn) && nghiaGon(a.vn) === nghiaGon(b.vn)) return true;
    var ca = cumNghia(a.vn), cb = cumNghia(b.vn);
    return ca.some(function (x) { return cb.indexOf(x) >= 0; });
  }
  // Tu muon: con khong duoc la mot phan chu cua dap an (几岁 / 岁) — hoc sinh chua hoc tu do de phan biet
  function trungChu(a, b) {
    var za = str(a.zh), zb = str(b.zh);
    return !!za && !!zb && (za.indexOf(zb) >= 0 || zb.indexOf(za) >= 0);
  }
  // Tu loai: "Động từ/Giới từ" -> ['động từ', 'giới từ']
  function loai(pos) { return str(pos).toLowerCase().split(/[\/,;]/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function cungLoai(a, b) {
    var la = loai(a.pos), lb = loai(b.pos);
    return la.length > 0 && la.some(function (x) { return lb.indexOf(x) >= 0; });
  }
  // Bam chuoi -> [0, 1): thay cho Math.random de ket qua lap lai duoc
  function bam(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul ? Math.imul(h, 16777619) : (h * 16777619) | 0; }
    return ((h >>> 0) % 10007) / 10007;
  }

  function sach(ds) {
    var thay = {};
    return (Array.isArray(ds) ? ds : []).filter(function (v) {
      if (!v || !str(v.zh) || !str(v.vn) || thay[str(v.zh)]) return false;
      thay[str(v.zh)] = 1;
      return true;
    }).map(function (v, i) { return { zh: str(v.zh), vn: str(v.vn), pos: str(v.pos), py: str(v.py), _muon: 1, _gan: i }; });
  }

  var kho = {};
  function tai(urls, soTu) {
    urls = (Array.isArray(urls) ? urls : []).filter(function (u, i, a) { return /^\/lessons\/[a-z0-9-]+\.html$/.test(u || '') && a.indexOf(u) === i; });
    if (!urls.length || (soTu != null && soTu >= IT) || typeof fetch !== 'function') return Promise.resolve([]);
    var key = urls.slice().sort().join(',');
    if (!kho[key]) {
      kho[key] = fetch('/api/tu-muon?u=' + encodeURIComponent(key))
        .then(function (r) { return r.ok ? r.json() : { tu: [] }; })
        .then(function (d) { return sach(d && d.tu); })
        .catch(function () { delete kho[key]; return []; });
    }
    return kho[key];
  }

  /* tu: dap an; ds: ung vien sai san co (tu cua bai, da loc theo dang cau); muon: tu muon (tai / sach)
     opt.du: so ung vien can co (mac dinh 6); opt.loc(v): dieu kien rieng cua dang cau; opt.tranh: tu khac phai tranh.
     Tra ve MANG TU MUON can them (khong gom ds). Them ca khi ds da du nhung chua co 2 tu cung loai voi dap an. */
  function bu(tu, ds, muon, opt) {
    opt = opt || {};
    ds = Array.isArray(ds) ? ds : [];
    if (!tu || !tu.zh || !Array.isArray(muon) || !muon.length) return [];
    var du = opt.du || DU;
    var coLoai = loai(tu.pos).length > 0;
    var cungLoaiCo = coLoai ? ds.filter(function (v) { return cungLoai(v, tu); }).length : 0;
    var can = Math.max(0, du - ds.length), canLoai = coLoai ? Math.max(0, 2 - cungLoaiCo) : 0;
    if (!can && !canLoai) return [];
    var thayZh = {}, thayVn = {};
    [tu].concat(ds, opt.tranh || []).forEach(function (v) { if (v) { thayZh[str(v.zh)] = 1; thayVn[nghiaGon(v.vn)] = 1; } });
    var han = laHan(tu.zh), dz = str(tu.zh).length, dv = str(tu.vn).length;
    var ung = muon.filter(function (v) {
      return v && v.zh && v.vn && !thayZh[str(v.zh)] && !thayVn[nghiaGon(v.vn)] && laHan(v.zh) === han &&
        !trungNghia(tu, v) && !trungChu(tu, v) && !ds.some(function (w) { return trungNghia(w, v); }) && (!opt.loc || opt.loc(v));
    }).map(function (v) {
      var lv = v.vn.length, d = 0;
      if (coLoai) d += cungLoai(v, tu) ? 4 : 0;
      d += v.zh.length === dz ? 2 : Math.abs(v.zh.length - dz) === 1 ? 1 : 0;
      d += 1.5 * (1 - Math.min(1, Math.abs(lv - dv) / Math.max(dv, 8)));   // nghia dai gan bang: dap an khong noi bat vi dai / ngan
      d -= Math.min(1.5, (v._gan || 0) * 0.03);                              // bai gan hon truoc
      d += bam(str(tu.zh) + '|' + v.zh) * 1.6;                               // moi cau mot bo khac
      return { v: v, d: d, l: coLoai && cungLoai(v, tu) };
    }).sort(function (a, b) { return b.d - a.d; });
    var ra = [];
    function nhan(x) {
      if (ra.indexOf(x.v) >= 0 || ra.some(function (w) { return trungNghia(w, x.v) || w.zh === x.v.zh; })) return false;
      ra.push(x.v);
      return true;
    }
    // truoc het: tu cung loai con thieu; sau do bu cho du so ung vien
    ung.forEach(function (x) { if (canLoai > 0 && x.l && nhan(x)) { canLoai--; can--; } });
    ung.forEach(function (x) { if (can > 0 && nhan(x)) can--; });
    return ra;
  }

  var NM = { IT: IT, DU: DU, tai: tai, bu: bu, sach: sach, trungNghia: trungNghia, trungChu: trungChu, cungLoai: cungLoai, bam: bam };
  if (typeof module !== 'undefined' && module.exports) module.exports = NM;
  if (goc) goc.NhieuMuon = NM;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : null));
