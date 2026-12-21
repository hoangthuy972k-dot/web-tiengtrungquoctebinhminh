# Lời giải sách bài tập (mọi cấp)

Sau khi học sinh bấm **Nộp bài** (phần Mô phỏng đề thi, hoặc nút Nộp bài cuối sách bài tập), mỗi câu hiện:
nhãn Đúng / Chưa đúng / Chưa làm, phương án em chọn, đáp án đúng, lời nghe (nếu data có `script`),
bản dịch (`vn` trong data, hoặc `dich` ở đây) và **💡 Vì sao?** (`why` ở đây).
Bảng điền từ (`blankdrill`) hiện lời giải từng ô khi bấm "Xem đáp án & lời giải".

- File: `public/js/sbt-giai/<bai>.json` (vd `hsk3v3-bai-5.json`), app.js tải riêng khi mở sách bài tập (không làm nặng file bài).
- Khoá: câu đề thi `L`/`R`/`W` + số câu (giống `mtKey` trong app.js); ô bảng điền `D<k>.<o>` — k là thứ tự bảng điền tính trên cả bài, o là thứ tự ô (từ 0).
- Giá trị: `{ "why": "…", "dich": "…" }` — `dich` chỉ khi data chưa có `vn`. Chỉ được dùng `<b>` và `<br>`.

```
node tools/sbt-giai/xem.js hsk3v3-bai-5     # in câu hỏi + khoá để soạn
node tools/sbt-giai/kiem.js                 # đối chiếu tất cả bài: đủ khoá, không thừa, không HTML lạ
```

Khi sửa data sách bài tập (thêm/bớt câu, đổi thứ tự bảng điền) phải chạy lại `kiem.js` và bổ sung lời giải.
Phần Nghe không có lời ghi âm (HSK1 3.0, HSK3 3.0): lời giải chỉ nêu nghĩa các phương án + "Mẹo nghe", không bịa nội dung bài nghe.
