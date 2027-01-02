/* 📽 BÀI GIẢNG (slide PowerPoint của cô, 2027-01-02)
   Cô làm slide bằng PowerPoint → tools/slide/dong-goi.js xuất mỗi trang thành ảnh webp (tên có mã băm),
   ảnh nằm ở tên miền phụ âm thanh (SLIDE_BASE, không vào git vì nặng), danh sách trang: bai-giang/danh-sach.json.
   - GET /api/bai-giang            : danh sách bộ slide (tên, số trang) — ai cũng xem được
   - GET /api/bai-giang/:id        : đường dẫn từng trang — chỉ học sinh đã đăng nhập hoặc cô (mật khẩu quản trị)
   Slide có nội dung/ảnh từ giáo trình (bản quyền) → không cho khách xem; trên tên miền phụ .htaccess chặn mở thẳng ảnh
   (phải có Referer từ hihanchinese.online — thẻ <img> gửi referrerpolicy="origin"). */
const fs = require('fs');
const path = require('path');

module.exports = function (app, d) {
  const TEP = path.join(__dirname, 'bai-giang', 'danh-sach.json');
  const BASE = (process.env.SLIDE_BASE || 'https://amthanh.hihanchinese.online/slide').replace(/\/+$/, '');
  let cache = null, cacheLuc = 0;
  function ds() {
    const luc = (() => { try { return fs.statSync(TEP).mtimeMs; } catch (e) { return 0; } })();
    if (!cache || luc !== cacheLuc) {
      try { cache = JSON.parse(fs.readFileSync(TEP, 'utf8')); } catch (e) { cache = { bo: [] }; }
      cacheLuc = luc;
    }
    return cache;
  }
  // co (x-admin-password dung) hoac hoc sinh dang nhap
  const quyen = d.asyncRoute(async (req, res, next) => {
    if (req.headers['x-admin-password']) return d.requireAdmin(req, res, next);
    return d.requireAuth(req, res, next);
  });

  // co: mat khau quan tri qua requireAdmin (co khoa khi sai nhieu lan) — khong tu so sanh o day
  app.get('/api/bai-giang', (req, res, next) => (req.headers['x-admin-password'] ? d.requireAdmin(req, res, next) : next()), d.asyncRoute(async (req, res) => {
    const vao = !!req.headers['x-admin-password'] || !!(await d.optionalUserId(req));
    res.setHeader('Cache-Control', 'private, no-cache');
    res.json({ vao, bo: ds().bo.map((b) => ({ id: b.id, cap: b.cap, bai: b.bai || '', ten: b.ten, soBai: b.so || 0, zh: b.zh || '', vn: b.vn || '', so: b.trang.length, nhom: b.nhom || '' })) });
  }));
  app.get('/api/bai-giang/:id', quyen, (req, res) => {
    const b = ds().bo.find((x) => x.id === String(req.params.id));
    if (!b) return res.status(404).json({ error: 'Không tìm thấy bộ slide này.' });
    res.setHeader('Cache-Control', 'private, no-store');
    res.json({
      id: b.id, cap: b.cap, bai: b.bai || '', ten: b.ten, w: b.w, h: b.h,
      trang: b.trang.map((t) => ({ a: BASE + '/' + b.id + '/' + t.a, n: BASE + '/' + b.id + '/' + t.n, tieu: t.tieu || '', am: Array.isArray(t.am) ? t.am.map((x) => BASE + '/' + b.id + '/' + x) : [] })),
    });
  });
  // May thu (chi khi co SLIDE_DIR): phuc vu anh tu o dia de thu tren may, khong dung tren may chu that
  if (process.env.SLIDE_DIR) {
    app.use('/slide-thu', require('express').static(process.env.SLIDE_DIR, { maxAge: 0 }));
  }
  return {};
};
