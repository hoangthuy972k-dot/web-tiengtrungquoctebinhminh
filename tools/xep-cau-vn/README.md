# Nghĩa tiếng Việt cho câu "Xếp từ thành câu"

- `nghia.json`: khoá = câu Trung đã bỏ dấu câu và khoảng trắng, giá trị = nghĩa tiếng Việt.
- `dien.js`: gắn nghĩa vào mọi câu xếp chưa có `context` trong `public/js/lop-*.js` (ngân hàng Chế độ lớp học dùng cho Đua kì thú, /choi, /dk, nông trại…). Kiểm tra: `node tools/xep-cau-vn/dien.js --kiem`, phải báo "con thieu: 0".
- `tools/build-lop.js` cũng đọc `nghia.json`, nên sinh lại lop-*.js vẫn giữ nghĩa. Câu mới chưa có nghĩa thì thêm vào `nghia.json` rồi chạy `dien.js`.
- 2026-12-21: 146 câu lấy nghĩa sẵn từ dữ liệu bài học, 1.740 câu dịch mới.
- 2026-12-30: thêm 368 câu (câu điền từ / hỏi–đáp của HSK1–2) để `build-lop.js` gắn "Nghĩa: …" cho câu A/B/C chỉ có chữ Hán.
