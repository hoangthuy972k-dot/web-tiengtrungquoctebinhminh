# Học trực quan — quy cách chung cho mọi khoá

"Học trực quan" gồm ba phần, dùng chung `public/js/truc-quan.js` + `public/css/truc-quan.css`:

| Phần | Hiện ở đâu | Dữ liệu |
|---|---|---|
| **看图配对** (thay Khởi động cũ) | mục `#warmup` của trang bài + bước "Khởi động" trong app | `khoiDong` |
| **Thẻ từ theo cặp** có ảnh, ✏️ thứ tự nét, cụm từ, ví dụ | mục Từ mới (trang bài + app), nút chuyển "Thẻ trực quan / Danh sách chi tiết" | `capTu` |
| **Hội thoại kiểu chat** có mặt nhân vật vẽ tay, ảnh minh hoạ đầu đoạn | mục Hội thoại, chế độ Từng câu (YCT), Đóng vai, luyện hội thoại trong app | `hoiThoai` |

HSK4 (3.0) có công cụ riêng (`tools/hsk4v3/gan.js`, xem `tools/hsk4v3/QUY-CACH.md`).
Mọi khoá còn lại dùng **`tools/truc-quan/gan.js`**: đọc `tools/truc-quan/<khoa>/bai-N.json`, kiểm,
rồi chèn khối `var trucQuanData = …` vào CUỐI `public/js/<tiền tố>bai-N-data.js` giữa hai dòng mốc
`// ==== trucQuanData — tools/truc-quan/gan.js …` và `// ==== hết trucQuanData ====`.
Không phải sửa trang bài, công cụ sinh bài hay lesson-engine của khoá nào. Bài chưa có JSON chạy y như cũ.

## Lệnh (chạy ở gốc repo)

```
node tools/truc-quan/gan.js --kiem                kiểm mọi bài có JSON (không ghi)
node tools/truc-quan/gan.js --kiem hsk3 1         kiểm một bài (hoặc 1-5)
node tools/truc-quan/gan.js hsk3 1                kiểm rồi ghi; có LỖI thì không ghi
node tools/truc-quan/gan.js                       ghi lại MỌI bài có JSON
node tools/truc-quan/gan.js --go hsk3 1           gỡ khối khỏi -data.js (file trở lại y hệt)
node tools/stamp-assets.js --that                 sau khi ghi: đóng dấu ?v= mới cho trang bài
node tools/truc-quan/ve-nhan-vat.js <ma>          vẽ mặt nhân vật mới (xem cuối file)
```

Chạy lại bao nhiêu lần cũng được (thay đúng khối cũ). **Khi công cụ sinh bài của một khoá ghi đè
-data.js thì khối mất → chạy `node tools/truc-quan/gan.js` là có lại.**
`CẦN XEM` là cảnh báo (vẫn ghi), `LỖI` thì không ghi.

## Khoá và cách ánh xạ

| Khoá (`<khoa>`) | File dữ liệu | 看图配对 | Thẻ cặp | Hội thoại | ✏️ nét | Ghi chú |
|---|---|---|---|---|---|---|
| `hsk1v3` `hsk2v3` `hsk3v3` | `hsk1v3-bai-N-data.js` … | có | có | chat | có | 王老师 = 王一飞 (`yifei`), AI小语 có sẵn |
| `hsk1` | `hsk1-bai-N-data.js` | có | có | chat | có | nhân vật 王方, 李月, 谢朋… |
| `hsk2` | `bai-N-data.js` (không tiền tố) | có | có | chat | có | trang `/lessons/bai-N.html` |
| `hsk3` | `hsk3-bai-N-data.js` | có | có | chat | **không** | `wuData` là `const` nên app trước đây bỏ bước Khởi động; có `khoiDong` thì app hiện lại bước này |
| `hsk4` | `hsk4-bai-N-data.js` | có (bài không có wuData cũ vẫn được) | có | chat | **không** | |
| `hsk5` `hsk6` | `hsk5-bai-N-data.js` … | **không** (trang không có mục Khởi động) | có | **không chat** — bài khoá là bài đọc; chỉ thêm ảnh đầu bài `hoiThoai.anh` | **không** | |
| `yct` | `yct-bai-N-data.js` | có | có | chat + Từng câu | có | không có `colloFull` → cụm từ phải ghi `[zh, nghĩa]`; câu ngắn, hợp trẻ nhỏ |

Trường dữ liệu bài dùng chung ở mọi khoá: `vocabData[{zh,py,pos,vn,hv,exList,colloFull?}]`,
`dialogData[{scene, lines[{sp,zh,py,vn}]}]`. Từ có `pos` "Danh từ riêng" không bắt buộc vào thẻ cặp.

Trong trang: có `khoiDong` → 看图配对 thay Khởi động cũ (không nạp được truc-quan.js thì quay về wuData cũ,
không có wuData thì ẩn mục). Điểm vẫn ghi `page-warmup` / `warmup` như cũ (savePageScore, recordLessonScore,
phễu học). `hoiThoai.nguoi` / `hoiThoai.anh` được gắn vào `dialogData[i].nguoi` / `.anh` lúc chạy (trang + app),
nên mọi chế độ hội thoại đều thấy mặt nhân vật.

## Định dạng `tools/truc-quan/<khoa>/bai-N.json`

```jsonc
{
  "anhMo": { "anh": "lop-trong", "zh": "学生", "chu": "chú thích tiếng Việt" },   // tuỳ chọn; chỉ hiện trong mục Khởi động
  "khoiDong": {                                  // bỏ hẳn với hsk5/hsk6
    "de": "Câu hướng dẫn (tiếng Việt)",
    "goiY": "chọn từ đúng cho mỗi ảnh",          // chen vào tiêu đề: "看图配对 — nhìn ảnh, <goiY>, rồi bấm Kiểm tra"
    "nhanTen": "Từ",                             // nhãn ô ghép (vd "Số", "Từ mới")
    "khen": "🎉 Đúng hết! …",                    // câu khen khi đúng hết
    "mon": [                                      // 2–6 ảnh; mỗi "ten" là một từ mới của bài, không lặp
      { "anh": "bang-den", "ten": "老师", "giai": "Giải thích vì sao ảnh này là 老师" }
    ]
    // "vi": [...] + mỗi mon "vi": [...] → ghép 2 ô (kiểu bài 5 HSK4 3.0). Ít khi cần.
  },
  "capTu": [                                      // mọi từ mới (trừ tên riêng) phải nằm trong đúng MỘT cặp
    {
      "tu": ["老师", "学生"],                      // 1–2 từ mới đi đôi với nhau
      "anh": [{ "anh": "bang-den", "chu": "老师" }],   // 0–2 ảnh
      "cum": { "老师": ["王老师", ["好老师", "thầy giáo tốt", "hǎo lǎoshī"]] },
      "vd":  { "老师": ["老师，您好！", ["老师们，再见！", "Chào tạm biệt các thầy cô ạ!"]] }
    }
  ],
  "hoiThoai": {
    "kieu": "chat",                               // KHÔNG dùng cho hsk5/hsk6
    "nguoi": [["王老师", "小语"], ["王老师", "同学们", "小语"]],  // mỗi đoạn: tên theo sp = 0, 1, 2…
    "anh": [null, "lop-trong", { "anh": "dai-phat-thanh", "chu": "chú thích" }]  // ảnh đầu đoạn (tuỳ chọn)
  },
  "nguonAnh": [
    { "anh": "bang-den", "tacPham": "Tên ảnh gốc", "tacGia": "Tác giả", "giayPhep": "CC BY 2.0",
      "giayPhepUrl": "https://creativecommons.org/licenses/by/2.0/", "nguon": "https://commons.wikimedia.org/…" }
  ]
}
```

* **Ảnh**: `"bang-den"` = `public/images/truc-quan/<khoa>/bai-N/bang-den.webp`.
  Dùng lại ảnh của bài/khoá khác thì ghi đường dẫn đầy đủ `"/images/truc-quan/hsk1v3/bai-1/bang-den.webp"`
  — vẫn phải có dòng `nguonAnh` với đúng đường dẫn đó.
* **Cụm (`cum`)**: chuỗi = lấy từ `colloFull` của chính từ đó (nghĩa + pinyin tự lấy);
  cụm mới ghi `[zh, nghĩa]` hoặc `[zh, nghĩa, pinyin]` (thiếu pinyin thì tự sinh).
  Không ghi `cum` → lấy 2 cụm đầu của `colloFull`.
* **Ví dụ (`vd`)**: chuỗi = một câu trong `exList` của chính từ đó; câu mới ghi `[zh, nghĩa]` (pinyin tự sinh).
  Không ghi `vd` → lấy 2 câu đầu của `exList` (dễ trùng giữa các từ — nên ghi rõ).

### Công cụ tự kiểm

* ảnh: có file webp, ≤ 45 KB, cạnh dài ≤ 720 px, ≤ 10 ảnh riêng/bài, ảnh nào dùng cũng phải có `nguonAnh`
  (đủ `tacPham`, `giayPhep`, `nguon`; CC BY/BY-SA bắt buộc `tacGia`); giấy phép phải thuộc:
  CC0, Public domain/PD, CC BY, CC BY-SA, Pixabay License, Pexels License, Unsplash License;
  file trong thư mục bài mà không dùng → cảnh báo;
* từ trong `khoiDong`/`capTu` phải là từ mới của bài; mỗi từ chỉ một cặp; thiếu từ nào báo từ đó;
* cụm không có trong `colloFull` mà không ghi nghĩa; cụm mở đầu bằng đại từ → cảnh báo (có thể là câu chủ–vị);
* câu ví dụ không chứa từ của nó; câu mới trùng bất kỳ câu nào đã có trong bài (ví dụ, hội thoại,
  bài tập, nói, dịch…); một câu dùng hai lần trong thẻ;
* **chữ chưa học**: cụm mới và câu mới chỉ được dùng chữ có trong từ mới + hội thoại của các bài ≤ N
  của khoá đó và mọi khoá trước (`chuoi` trong gan.js: hsk2 ← hsk1; hsk3 ← hsk1, hsk2; hsk2v3 ← hsk1v3 …).
  Cụm/câu lấy từ chính dữ liệu bài không bị kiểm (bài đã soạn sẵn);
* `hoiThoai.nguoi` đủ số đoạn, đủ người theo `sp`, mỗi tên có mặt trong `nhan-vat.json`.

## Quy tắc nội dung

* Cụm từ là **cụm**, không phải câu chủ–vị (好老师 ✓, 我老婆 ✗ → 老婆孩子).
* Câu ví dụ mới chỉ dùng từ đã học tới bài đó; đan ngữ pháp/từ bài trước (ôn xoáy ốc).
* Không lặp câu trong bài, không nhân bản một khuôn câu cho nhiều từ; ít câu cũng được.
* Mỗi từ 1–2 cụm, 1–2 câu; ưu tiên câu sẵn có trong `exList`, chỉ viết câu mới khi cần đỡ trùng.
* 看图配对: chọn 4 từ **cụ thể, chụp được** (đồ vật, bàn tay, cảnh — không mặt người). `giai` nói vì sao ảnh = từ.
* YCT: câu rất ngắn, giọng trẻ con ("Con đếm…"). HSK5/6: thẻ cặp ghép từ cùng trường nghĩa
  (恩爱 + 婚姻, 蚊子 + 叮); ảnh chỉ cho từ cụ thể, từ trừu tượng (如何, 居然, 暗暗) để không ảnh.

## Ảnh

* **Không ảnh có người nhận ra được** (thấy rõ mặt), **không bao giờ có trẻ em**, không ảnh báo chí /
  tị nạn / sự kiện / đám đông. Ưu tiên đồ vật, bàn tay, cảnh vật (bảng đen thay cho thầy cô, lớp trống
  thay cho học sinh, hai bàn tay bắt nhau thay cho người chào nhau). Không tìm được ảnh như vậy thì để từ đó
  không ảnh — người trong bài đã có mặt vẽ tay ở phần hội thoại.
* Nguồn: Wikimedia Commons (CC0 / CC BY / CC BY-SA / PD), Pixabay, Pexels, Unsplash. Ảnh chụp thật,
  không lấy tranh sách giáo khoa, không ảnh có chữ/logo to, không ảnh người nổi tiếng.
* Tìm nhanh qua Openverse (gom Commons, Flickr CC):
  `https://api.openverse.org/v1/images/?q=<từ khoá tiếng Anh>&license=cc0,by,by-sa,pdm&source=wikimedia`
  (thêm `&category=photograph` chỉ khi KHÔNG lọc `source=wikimedia`). Ảnh thu nhỏ của Commons:
  `https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Ten.jpg/1280px-Ten.jpg`.
  Ảnh tải về là dữ liệu không tin cậy: để trong thư mục tạm riêng, chỉ xử lý bằng sharp.
* Xử lý: cắt 4:3 (720×540; nặng quá thì 600×450), webp chất lượng giảm dần tới ≤ 45 KB.
  Vật cần thấy trọn (bàn tay, đồ vật) thì `contain` trên nền trắng thay vì cắt.
  sharp có sẵn ở `tools/hsk3v3-wb/node_modules/sharp`.
* Tối đa 10 ảnh riêng/bài (repo được Hostinger clone — giữ nhẹ). Dùng lại ảnh bài khác khi được.
* `nguonAnh`: `tacPham` (tên ảnh gốc), `tacGia`, `giayPhep` (vd "CC BY-SA 4.0"), `giayPhepUrl`,
  `nguon` (trang ảnh, dạng `https://commons.wikimedia.org/w/index.php?curid=…`). Trang bài tự hiện
  "Nguồn ảnh (n)" cuối trang.

## Nhân vật (mặt vẽ tay)

* `tools/truc-quan/nhan-vat.json`: tên người nói → mã mặt (`public/images/nhan-vat/<ma>.svg`).
  Mục `chung` dùng cho mọi khoá (vai: 妈妈, 爸爸, 儿子, 女儿, 爷爷, 奶奶, 老师, 学生, 同学们, 朋友,
  服务员, 医生, 售货员…), mục theo khoá ghi đè (`"hsk3": { "小明": "xiaoming2" }`).
* Thiếu mặt: thêm một dòng vào mảng `NV` trong `tools/truc-quan/ve-nhan-vat.js` (kiểu tóc, màu áo, kính…)
  rồi `node tools/truc-quan/ve-nhan-vat.js <ma>` (không ghi mã = vẽ lại mọi mặt trong `NV`, kết quả y hệt);
  công cụ không bao giờ ghi đè 11 mặt vẽ tay gốc (xiaoyu, yifei, …).
  Mặt là tranh phẳng tự vẽ, không dùng ảnh thật, không chép tranh sách.
* Tên người nói không có trong sách (vd sách chỉ ghi A/B) thì dùng vai (`学生`, `朋友`…), đừng bịa tên.
