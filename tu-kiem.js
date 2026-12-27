'use strict';
// "Kiem tra may chu" (2026-12-20): co bam 1 nut o /admin (tab 🛠) la biet cac phan luu du lieu cua hoc sinh co chay that khong.
//  - Ghi thu + doc lai bang CHINH ham cua tung tinh nang (m.kiem) tren 1 ket noi rieng, trong 1 giao dich roi HUY (ROLLBACK):
//    hoc sinh gia khong bao gio duoc luu, khong ai thay, khong vao bang xep hang.
//  - Kem so ban ghi that + lan luu gan nhat: co so la hoc sinh da dung duoc.
// d.kiemDb (AsyncLocalStorage, server.js): trong luc thu, d.db() tra ve ket noi dang giao dich; ngoai luc do khong doi gi.
const crypto = require('crypto');

// [ten module, nhan hien cho co, bang, cot thoi gian]
const PHAN = [
  ['bai-thi', 'Xem lại bài thi thử HSK', 'bai_thi_luu', 'at_ms'],
  ['man-choi', 'Sao màn chơi và xếp hạng lớp', 'man_choi', 'updated_ms'],
  ['on-tap', 'Từ sai trong trò chơi vào lịch ôn', 'scores', 'updated_at'],
  ['so-tu', 'Sổ từ của em', 'so_tu', 'updated_ms'],
  ['vui-hoc', 'Nhiệm vụ vui học', 'vui_hoc', 'updated_ms'],
  ['ho-chieu', 'Hộ Chiếu Vạn Dặm', 'ho_chieu', 'updated_ms'],
  ['tu-tien', 'Tu tiên Hán ngữ', 'tu_tien', 'updated_ms'],
  ['tiem-ben-song', 'Tiệm nhỏ bến sông', 'tiem_ben_song', 'updated_ms'],
  ['chuoi-giu', 'Thẻ giữ chuỗi / sửa chuỗi', 'chuoi_giu', 'updated_ms'],
  ['so-tay', 'Chữ cần viết lại / kế hoạch thi', 'so_tay', 'updated_ms'],
  ['hop-qua', 'Hộp quà mỗi ngày', 'hop_qua', 'updated_ms'],
];

module.exports = function (app, d) {
  let dang = false;

  async function thu() {
    const pool = d.db();
    const [eng] = await pool.query('SELECT TABLE_NAME AS t, ENGINE AS e FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE()');
    const loaiBang = {};
    eng.forEach((r) => { loaiBang[r.t] = String(r.e || ''); });
    const kq = [];
    for (const [ten, nhan, bang, cot] of PHAN) {
      const x = { ten, nhan, ok: false, loi: '', n: 0, cuoi: 0 };
      kq.push(x);
      if (!loaiBang[bang]) { x.loi = 'Chưa có bảng ' + bang + ' trong cơ sở dữ liệu'; continue; }
      try {
        const [[r]] = await pool.query('SELECT COUNT(DISTINCT user_id) AS n, MAX(' + cot + ') AS c FROM ' + bang);
        x.n = Number(r.n) || 0;
        x.cuoi = r.c instanceof Date ? r.c.getTime() : Number(r.c) || 0;
      } catch (e) { x.loi = e.message; }
    }
    const conn = await pool.getConnection();
    const uid = crypto.randomUUID();
    let hong = false;
    try {
      // khong phai InnoDB thi khong huy duoc -> khong ghi thu
      if (loaiBang.users !== 'InnoDB') throw new Error('Bảng users không phải InnoDB nên không ghi thử được.');
      await conn.beginTransaction();
      await conn.query('INSERT INTO users (id, name, email, level, password_salt, password_hash, created_at) VALUES (?,?,?,?,?,?,?)',
        [uid, 'Kiểm tra máy chủ', uid + '@kiem-tra.invalid', 'hsk1', '-', '-', new Date()]);
      for (let i = 0; i < PHAN.length; i++) {
        const x = kq[i], ten = PHAN[i][0], fn = d.kiem[ten];
        if (x.loi) continue;
        if (loaiBang[PHAN[i][2]] !== 'InnoDB') { x.loi = 'Bảng ' + PHAN[i][2] + ' không phải InnoDB, không ghi thử được'; continue; }
        try {
          if (!fn) throw new Error('Tính năng chưa chạy trên máy chủ');
          await d.kiemDb.run(conn, () => fn(uid));
          x.ok = true;
        } catch (e) { x.loi = String(e.message || e).slice(0, 300); }
      }
    } catch (e) {
      kq.forEach((x) => { if (!x.ok && !x.loi) x.loi = String(e.message || e).slice(0, 300); });
    } finally {
      try { await conn.rollback(); } catch (e) { hong = true; }
      if (hong) conn.destroy(); else conn.release();
    }
    const [[sot]] = await pool.query('SELECT COUNT(*) AS n FROM users WHERE id = ?', [uid]);
    return { db: true, kq, sach: !Number(sot.n), luc: Date.now() };
  }

  app.post('/api/admin/tu-kiem', d.requireAdmin, d.asyncRoute(async (req, res) => {
    res.set('Cache-Control', 'no-store');
    if (!d.USE_DB) return res.json({ db: false });
    if (dang) return res.status(429).json({ error: 'Đang kiểm tra rồi, cô đợi vài giây nhé.' });
    dang = true;
    try { res.json(await thu()); } catch (e) { res.status(500).json({ error: 'Không nối được cơ sở dữ liệu: ' + String(e.message || e).slice(0, 200) }); } finally { dang = false; }
  }));
  return {};
};
// So 2 ban ghi: khac nhau thi bao ro
module.exports.giong = function (a, b, gi) {
  if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('Đọc lại không giống lúc ghi (' + gi + ')');
};
