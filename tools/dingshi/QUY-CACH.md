# Quy cách soạn 顶石中文 (Capstone Chinese · 高级汉语综合教程)

Sách cao cấp (sau HSK 6) của ĐH Nam Kinh: **8 đơn vị × 3 bài khoá = 24 bài** trên web (`dingshi-bai-1` … `dingshi-bai-24`).
Bài N thuộc đơn vị `u = ceil(N/3)`, là 课文 thứ `k = (N-1) % 3 + 1` của đơn vị đó.

Khuôn: **giống hệt HSK 6** (cô giáo đã duyệt). Trước khi viết, đọc kỹ cả ba file của HSK 6 bài 1:
`public/js/hsk6-bai-1-data.js`, `tools/hsk6-meta/bai-1.json`, `tools/hsk6-npt/bai-1.json`
(và `public/js/hsk6-bai-21-data.js` để xem thêm các dạng `sgkData`). Cùng tên biến, cùng khoá, cùng độ đầy đủ, cùng giọng văn.

Yêu cầu của cô: lấy **toàn bộ** kiến thức của sách (bài khoá, mọi từ trong 生词表, mọi mục 重点句型与词汇 và 成语和惯用语, mọi bài 趁热打铁, phần 学以致用 của đơn vị), không bỏ sót; giảng như giáo viên 10 năm kinh nghiệm dạy học sinh Việt.

## Nguồn (ngoài repo — sách có bản quyền, KHÔNG chép ảnh/chữ OCR vào repo ngoài 3 file đầu ra)

`<SP>` = `C:/Users/Admin/AppData/Local/Temp/claude/e6056d51819a5b03/77e42dd0-944a-49fd-b74b-1161a192d845/scratchpad`

- Ảnh trang: `<SP>/ds2/pNNN.jpg` (NNN = số trang PDF, 3 chữ số). Đọc bằng công cụ Read.
- Chữ OCR của bài: `<SP>/ds-nguon/bai-N.txt` (đánh dấu từng trang). Chữ Hán OCR khá chính xác nhưng **có lỗi**: số thứ tự, dấu câu, chữ gần giống (vd 己/已, 帅/师), và **pinyin OCR hỏng hoàn toàn** → pinyin, từ loại và mọi chỗ nghi ngờ phải đối chiếu **ảnh trang**. Bảng 生词表 OCR tách cột — đọc ảnh để ghép đúng từ ↔ pinyin ↔ từ loại ↔ giải nghĩa.
- Phần 学以致用 của đơn vị: `<SP>/ds-nguon/don-vi-<u>-hoc.txt` (+ ảnh các trang đó).
- Bảng trang: `tools/dingshi/bang-bai.json`.
- Sách **không có đáp án** và **không có audio** → tự giải mọi bài tập thật cẩn thận; trong báo cáo cuối liệt kê đáp án từng câu 趁热打铁 để cô giáo duyệt. Không có file nghe: bài đọc dùng giọng máy như HSK 6.
- Pinyin: có thể dùng `pinyin-pro` (đã cài ở `tools/hsk4v3/node_modules`) để sinh rồi **sửa theo sách / theo biến điệu** (一, 不, 儿化, từ đa âm).

## Ba file đầu ra của bài N (chỉ được ghi đúng 3 file này)

1. `tools/dingshi-meta/bai-N.json` — như `tools/hsk6-meta/bai-1.json`:
   `zh` (tên 课文, đúng sách), `py`, `vn`, `topic` = `"第<u>单元 <tên đơn vị>篇 · <tiếng Việt>"` (đọc tên đơn vị trên ảnh trang đầu bài), `vocabCount` (= số từ 生词表), `synonymCount` (= synonymData.length), `grammar[]` (`point, explain, rule, examples[{zh,py,vn}], errors[{wrong,why,right}]`).
2. `tools/dingshi-npt/bai-N.json` — như `tools/hsk6-npt/bai-1.json` (mỗi điểm: `so, ten, tenVn, cauTruc[], giaiThich, viDu[], loi[], bt[4 khối: Cơ học → … → Giao tiếp]`). Cùng thứ tự, cùng số điểm với `meta.grammar`.
3. `public/js/dingshi-bai-N-data.js` — đủ các biến như `hsk6-bai-1-data.js`:
   `vocabData, dialogData, synonymData, hvBridgeData, matchData, fillData, sortData, errorFixMode ('wordchoice'), errorFixData, translateData, translateDataRev, writingData, speakingData, listenExamData, situationData, registerData, retellData, sgkData`. **Không** làm `trucQuanData`.

## Nội dung từng phần

- **vocabData**: mọi từ 生词表, đúng thứ tự, đúng pinyin/từ loại của sách (dấu * trong sách = từ mở rộng: vẫn đưa vào, thêm câu “(từ mở rộng *)” cuối `usage`). `lesson: 1`. Mỗi từ đủ khoá như HSK 6 (`explain[2]`, `usage`, `collo[4]`, `ex_*`, `exList[3]` — câu 1 lấy đúng câu bài khoá có từ đó, `colloFull[5]`, `patterns[1–2]`, `checkList[2]`). Giải nghĩa dựa trên lời giải nghĩa tiếng Trung của sách, dịch và giảng thêm cho người Việt. Ghi bẫy Hán Việt khi có.
- **dialogData**: 1 phần tử. `scene: "课文<k> · <tên bài>"`, `lines` = **nguyên văn bài khoá**, mỗi đoạn văn một dòng `sp: 0` (đoạn quá dài thì tách theo câu, giữ đúng thứ tự), có `py` và `vn` dịch tự nhiên, sát nghĩa. Bỏ dòng ghi nguồn bài (“本文作者… 引用网址…”) khỏi `lines` nhưng ghi tác giả/nguồn vào cuối `scene` dạng `· Nguồn: <tác giả>, <báo/chương trình>` (không ghi URL). `preQuiz` 10–13 câu đọc hiểu 3 lựa chọn theo đúng nội dung bài.
- **Ngữ pháp (meta.grammar + npt)**: **mỗi mục 重点句型与词汇 là một điểm**, và **mỗi thành ngữ 成语/惯用语** cũng là một điểm (`point` = đúng chữ của sách, vd `换一个角度（来看）`, `不只是……，更是……`, `莫名其妙`). Lấy **đủ 3 câu ví dụ của sách** làm 3 `examples` đầu (sửa lỗi OCR theo ảnh), thêm 1 ví dụ ôn bài cũ. Lời giải thích của sách (vd “时间副词，指过去多年(次)以来”) dịch và giảng kỹ; phân biệt với từ gần nghĩa; nêu sắc thái văn viết/khẩu ngữ. Bài tập `bt` 4 khối như HSK 6 nhưng gọn: khối 1 Cơ học 4–5 câu, khối 2 Bán giao tiếp 3–4 câu, khối 3 Vận dụng 2–3 câu, khối 4 Giao tiếp 1–2 câu.
- **synonymData**: 3 cặp từ gần nghĩa rút từ bài (vd 偏偏/明明, 反倒/反而, 历来/从来) — đủ `same, sameEx, items, quiz[4]`. Sách không có 词语辨析 → **bỏ khoá `sgk`**.
- **hvBridgeData**: như HSK 6 (easy / idiom / trap) với từ của bài.
- **sgkData**: **mọi** bài 趁热打铁 của bài khoá, đúng thứ tự, đúng nguyên văn:
  - 用所给的词语填空 (câu rời hoặc đoạn văn) → `kho` (`dapSgk: false`).
  - 单项选择 → `ab` (4 lựa chọn A–D).
  - 用所给词语回答问题 / 完成句子 / 造句 → `gx` (`tu` = từ bắt buộc, `dap` = câu trả lời mẫu, `giai`).
  - 改写、病句、排序… → `gx` / `bc` / `sx` theo `public/js/bai-tap-sgk.js`.
  - Mỗi phần có `de` (nguyên văn đề, ghi “（趁热打铁 一）”…), `vn` (dịch đề).
- **writingData** (`kieu: "sgk"`) và **speakingData**: lấy từ 学以致用 của đơn vị, chia cho 3 bài:
  `writingData` thêm các khoá: `capDo: "顶石中文 · cao cấp"`, `nhanDe: "写作"`, `nhanDan: "Dàn ý gợi ý"`, `theLoai: "nghi-luan"` (đề nghị luận / so sánh / phản bác — máy chấm AI dùng thang chấm bài luận; chỉ bỏ khoá này nếu đề thật sự là 缩写 tóm tắt bài khoá), và `huongDan: {tieuDe, gioiThieu, buoc[]}` = hướng dẫn kỹ năng viết của sách (vd “如何进行比较”, “反证法”) dịch + giảng cho người Việt, 4–6 bước.
  Bài k nhận **话题 thứ k** (thảo luận → `speakingData.questions`, kèm 3 câu 课前思考 của bài) và **写作 thứ k** (→ `writingData`, giữ nguyên đề + mọi hướng dẫn kỹ năng viết của sách như “如何进行比较”, “反证法”, và các khung câu sách cho → `cauTruc`). Nếu đơn vị có ít 写作/话题 hơn 3: bài thiếu thì tự ra đề viết nghị luận 400–500 chữ theo đúng chủ đề bài khoá, ghi rõ “Đề tự soạn theo chủ đề bài”. Phần 明察暗访 (điều tra/báo cáo) → bài k = 3 của đơn vị, đưa vào `speakingData` (câu cuối, dạng thuyết trình báo cáo). Bài mẫu `model` dùng từ mới + ngữ pháp của bài, đủ số chữ.
- **retellData**: dàn ý tóm tắt bài khoá 5–6 bước (`step`, `cue`, `words`).
- **listenExamData**: 6 câu nghe tự soạn dạng HSK 6 về chủ đề bài, dùng từ của bài (không có audio — máy đọc).
- **situationData** 5, **registerData** 6 (đặc biệt hợp sách này: văn viết báo chí vs khẩu ngữ), **matchData** ≥ 9, **fillData** ≥ 12, **sortData** 8, **errorFixData** ≥ 12, **translateData** 6, **translateDataRev** 5.

## Quy tắc bắt buộc

- **Ôn xoáy ốc**: câu tự đặt (ví dụ thêm, checkList, bt, dịch) lồng từ + ngữ pháp của **các bài 顶石 trước** (`tools/dingshi-npt/bai-*.json` có số nhỏ hơn) và HSK 5–6; ghi rõ trong ghi chú, vd “Ôn 未免 (顶石 Bài 1)”.
- **Không lặp nội dung**: không câu nào dùng lại giữa các phần (vocab ex, grammar viDu, fill, sort, translate, listen…) trừ câu bài khoá ở chỗ quy định. Ít câu hơn còn hơn lặp.
- Học sinh Việt: tiếng Việt tự nhiên, không dịch word-by-word; chỉ ra bẫy Hán Việt, trật tự trạng ngữ, sắc thái văn viết.
- Chuỗi JSON trong 2 file `.json`: **không dùng dấu " ASCII** trong nội dung — dùng “ ” hoặc 「 」. File `.js` cũng nên theo vậy.
- Chủ đề nhạy cảm (chính trị, pháp luật Trung Quốc…): dịch trung thực theo sách, giải thích trung lập, không thêm bình luận chính trị.
- Không sửa file nào khác. Không commit. Không chạy `gan-dingshi.js` (người điều phối chạy).

## Kiểm tra trước khi báo xong

`node tools/dingshi/kiem.js N` phải báo **Không có lỗi**.
Báo cáo cuối (ngắn): số từ, số điểm ngữ pháp, số phần sgk, và **đáp án từng câu 趁热打铁** (để cô duyệt), các chỗ ảnh/OCR mờ phải đoán.
