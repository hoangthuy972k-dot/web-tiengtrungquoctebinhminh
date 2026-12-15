# Kho câu hỏi "Đề ôn theo bài khóa"

Mỗi bài học 1 file `<cap>-<bai>.txt` (vd `hsk3-3.txt`). Máy chủ đọc bằng `de-on.js`, kiểm tra bằng `node tools/kiem-de-on.js`.
Mỗi bài khóa bắt đầu bằng `#<bài>.<khóa>`. Chỉ dùng từ và ngữ pháp đã học tính đến hết bài khóa đó.

| Dòng | Nghĩa |
|---|---|
| `G 这件[衬衫\|chènshān]有点儿贵。` | gõ chữ Hán theo pinyin |
| `C 小丽，你[记得]带[把]伞。 \|\| 好,件` | điền đoạn văn; sau `\|\|` là từ thừa |
| `X 我/打算/去北京 = 打算/我/…` | xếp câu; sau `=` là cách xếp khác cũng đúng |
| `D Tên bài` rồi các dòng `¶ đoạn văn` | bài đọc dài, các câu hỏi đi ngay sau |
| `? câu hỏi :: *đúng ;; sai ;; sai # giải thích` | chọn đáp án |
| `?? câu :: Đ # giải thích` (hoặc `S`) | đúng / sai |
| `?= câu hỏi => đáp án` | trả lời ngắn, phải khớp |
| `?~ câu hỏi => câu mẫu :: [ý 1\|cách nói khác] [ý 2]` | trả lời tự viết, chấm theo ý |
| `S câu sai => câu đúng # giải thích` | sửa câu sai |
| `V yêu cầu :: câu gốc => câu đúng` | viết lại câu |
| `T câu tiếng Việt => câu tiếng Trung` | dịch |
| `W đề bài :: từ,từ,từ` | viết đoạn ngắn |

Nhiều đáp án: cách nhau bằng ` / `; phần thay được viết `{a|b|}` (để trống = bỏ được).

ĐÃ GIAO CHO HỌC SINH THÌ KHÔNG XÓA, KHÔNG CHÈN DÒNG VÀO GIỮA: mã câu là số thứ tự trong bài khóa (vd `3.1.G2`).
Muốn thêm câu thì thêm vào CUỐI loại đó. Sửa chữ trong câu thì được.

## Quy tắc soạn (bắt buộc)

Mỗi bài khóa có đủ: `G` 6, `C` 1 (5 chỗ trống + 2 từ thừa), `X` 4, `D` 1 (kèm 6 câu hỏi), `S` 3, `V` 2, `T` 4, `W` 1. Mẫu chuẩn: `hsk3-1.txt`, `hsk3-2.txt`.

1. **Chỉ dùng từ và ngữ pháp đã học** tính đến hết bài khóa đó (HSK 1–2 + các bài trước + các bài khóa trước trong bài này + bài khóa này). Từ mới và ngữ pháp của bài khóa đang soạn phải xuất hiện nhiều; đồng thời cài lại từ và ngữ pháp các bài trước.
2. **Khó và chi tiết.** Bài đọc là một câu chuyện có tình tiết (300–450 chữ, 3–4 đoạn; từ bài 8 trở đi 380–520 chữ), có lời thoại, có chi tiết để suy luận (giờ giấc, tiền, lý do, hiểu lầm). 6 câu hỏi: 2–3 câu chọn `?` (ít nhất 1 câu suy luận hoặc hỏi ý người nói), 1 câu `??`, 1 câu `?=` (thường phải tính), 2 câu `?~`. Câu hỏi không chép nguyên văn câu trong bài.
3. **Mỗi câu chỉ có một cách hiểu.** Câu chọn: đúng một đáp án đúng, câu sai phải sai rõ theo bài. Khung từ `C`: mỗi chỗ chỉ một từ điền được, từ thừa không điền vừa chỗ nào. `S`: câu đề phải sai thật (không phải chỉ kém hay), lỗi là lỗi người Việt hay mắc.
4. **Ghi đủ cách trả lời đúng** cho `S`, `V`, `T`, `X`: đổi vị trí trạng ngữ thời gian, có hoặc không có chủ ngữ, từ đồng nghĩa đã học, có hoặc không có 了, 吧, 的… Dùng `{a|b|}`. Cách viết ĐẦU TIÊN là câu mẫu tự nhiên nhất. Không đưa câu sai vào danh sách. Câu tiếng Việt của `T` phải rõ nghĩa để học sinh không dịch ra hướng khác.
5. `?~`: từ khóa trong `[ ]` lấy từ câu trả lời, không được nằm sẵn trong câu hỏi; ghi vài cách nói khác.
6. Tiếng Trung tự nhiên, đúng ngữ pháp. Tiếng Việt tự nhiên, đủ dấu. Không có pinyin ngoài dòng `G`. Không dùng chuyện nhạy cảm về ngoại hình, tiền bạc gia đình, dân tộc. Không chép câu trong sách giáo khoa hay câu đã có trong `public/js/hsk3-bai-*-data.js`; không lặp câu giữa các dạng.
7. `V`: yêu cầu ghi bằng tiếng Việt, nêu rõ cấu trúc phải dùng. `W`: đề bằng tiếng Việt gần với đời sống học sinh, 6 từ gợi ý của bài khóa.
8. Nhân vật theo sách: 小丽, 小刚, 周明, 周太太, 小明… Không để lại nháp, dấu ba chấm bỏ dở hay câu tự sửa trong file.

Soạn xong chạy `node tools/kiem-de-on.js <số bài> --mem`: dòng `TU LA` là từ chưa học (phải sửa), dòng `(mem)` là chữ lẻ cần tự xem lại có đúng là từ đã học không.

## Các cấp khác (mở rộng 2026-12-16)

Tên file theo cấp: `yct-N`, `hsk1-N` (HSK 1 cũ), `hsk2-N` (HSK 2 cũ, dữ liệu web là `bai-N-data.js`), `hsk3-N`, `hsk4-N`, `hsk5-N`, `hsk6-N`, `hsk1v3-N`, `hsk2v3-N`, `hsk3v3-N`, `hsk4v3-N`.
Số bài khóa của một bài = số mục trong `dialogData` của file dữ liệu bài đó (trường `lesson` của từ vựng cho biết từ thuộc bài khóa nào). Kiểm tra: `node tools/kiem-de-on.js <cấp> <số bài> --mem`.
"Từ đã học" = toàn bộ từ của các cấp dưới cùng bộ sách (3.0 tính theo 3.0, sách cũ tính theo sách cũ) + từ các bài trước của cấp này + từ các bài khóa trước và bài khóa đang soạn.

| Cấp | Bài đọc `D` | Đoạn `W` tối thiểu | Số câu mỗi bài khóa |
|---|---|---|---|
| YCT | 80–150 chữ, 2–3 đoạn, câu rất ngắn | 15 chữ | chuẩn (G6 C1 X4 D1 S3 V2 T4 W1) |
| HSK 1, HSK 1 (3.0) | 100–200 chữ, 2–3 đoạn | 20 chữ | chuẩn |
| HSK 2, HSK 2 (3.0) | 180–320 chữ, 3 đoạn | 30 chữ | chuẩn |
| HSK 3, HSK 3 (3.0) | như phần trên (300–520 chữ) | 50 chữ | chuẩn |
| HSK 4, HSK 4 (3.0) | 400–600 chữ, 4 đoạn | 80 chữ | chuẩn |
| HSK 5 (mỗi bài 1 bài khóa) | 2 bài đọc, mỗi bài 500–700 chữ | 100 chữ | G10 C2 X6 D2 S5 V3 T6 W2 |
| HSK 6 (mỗi bài 1 bài khóa) | 2 bài đọc, mỗi bài 600–800 chữ | 120 chữ | G10 C2 X6 D2 S5 V3 T6 W2 |

Cấp thấp (YCT, HSK 1, HSK 2): câu ngắn, chỉ dùng ngữ pháp đã học; câu hỏi `?~` có thể là câu trả lời ngắn một vế; `S` chọn lỗi người Việt hay mắc ở cấp đó (trật tự thời gian / nơi chốn, 是 thừa, lượng từ, 不/没, 吗 với từ để hỏi…). Cấp cao (HSK 4–6): bài đọc có lập luận, quan điểm, chi tiết suy luận; `V` dùng cấu trúc của bài (连…也, 既…又, 不管…都…).
Nhân vật: dùng tên nhân vật của chính bộ sách cấp đó (xem `dialogData`).
Bài đầu của cấp thấp nhất (YCT, HSK 1, HSK 1 3.0) có rất ít từ: chỉ dùng từ đã học thật (máy chỉ cho sẵn chữ số; 我、是、不、很、吗… chỉ dùng được từ bài khóa dạy chúng). Khi không đủ từ để soạn đủ các dạng mà không lặp câu, thêm dòng `% it` ở đầu file: mỗi bài khóa chỉ cần ít nhất 8 câu, bỏ dạng nào không soạn được (thường là D, C, W). Ít câu mà không lặp vẫn hơn đủ câu mà lặp hoặc dùng từ chưa học.
Tên riêng mới (tên người, địa danh) khai báo ở đầu file bằng một dòng `% ten: 王方 李明 长城`. Dòng bắt đầu bằng `%` là ghi chú, máy bỏ qua.
