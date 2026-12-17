# HoangEdu · Học miễn phí, ôn thi vào 10 Hưng Yên

Website học miễn phí, bắt đầu với **Toán 9 ôn thi vào lớp 10** (chương trình GDPT 2018):

- Lý thuyết 10 chủ đề có hình minh hoạ, công thức, lỗi hay gặp, bài tự luyện
- 27 dạng bài tổng hợp theo cấu trúc đề thi, có lời giải từng bước
- Trực quan 2D (parabol, giao điểm, lượng giác, góc nội tiếp) và hình học 3D (trụ, nón, cầu, phép quay tạo hình, khai triển)
- Hướng dẫn bấm máy Casio fx-580VN X / fx-570VN Plus
- 69 câu trắc nghiệm chấm ngay, 5 đề thi thử 120 phút có biểu điểm

Trang tĩnh, không cần build: HTML + JavaScript module, công thức dùng KaTeX, hình 3D dùng three.js (tải từ CDN).

## Chạy trên máy

```bash
python3 -m http.server 8000
```

Mở http://localhost:8000

## Thêm môn hoặc lớp mới

1. Tạo `courses/<slug>/index.js` (xem `courses/toan-9/index.js` làm mẫu: `chapters`, `parts`, `forms`, `quiz`, `quizTopics`, `exams`, `calc`, `roadmap`, `sectionDesc`).
2. Khai báo khoá trong `assets/catalog.js` với `ready: true`.

Công thức viết trong chuỗi ``String.raw`...` `` với `\( ... \)` (cùng dòng) và `\[ ... \]` (riêng dòng). Dùng `\lt`, `\gt` thay cho `<`, `>` trong công thức.


## Các khoá đang mở
- **Toán 9 · Ôn thi vào 10 (Hưng Yên):** đề trắc nghiệm 90 phút tự chấm (26 + 2 đúng/sai + 6 trả lời ngắn), 89 bài luyện dạng đề, lý thuyết, hình 3D, hướng dẫn bấm máy.
- **Ngữ văn 9 · Ôn thi vào 10 (Hưng Yên):** 11 chủ đề kiến thức, 14 dạng câu hỏi có bài mẫu, 36 câu trắc nghiệm tiếng Việt, 4 đề tự luận 120 phút có hướng dẫn chấm.
- **Toán 10:** 12 chủ đề, 26 câu trắc nghiệm nhanh, 2 đề kiểm tra tự chấm theo định dạng mới (12 + 4 đúng/sai + 6 trả lời ngắn).
- **Tiếng Anh 9 · Ôn thi vào 10 (Hưng Yên):** 11 chủ đề ngữ pháp và kĩ năng, 30 câu trắc nghiệm nhanh, 2 đề 40 câu 60 phút tự chấm.
- **Ngữ văn 10:** 6 chủ đề theo thể loại và kĩ năng, trắc nghiệm, đề kiểm tra.

Ngữ liệu đọc hiểu môn Văn do Học Dễ Hiểu tự biên soạn hoặc trích văn học dân gian, trung đại (thuộc phạm vi công cộng). Các đề là đề luyện theo định dạng, không phải đề chính thức.

## Đăng nhập và quản lý học sinh
Xem [FIREBASE.md](FIREBASE.md) để bật đăng nhập (admin tạo tài khoản, theo dõi tiến độ, điểm thi và máy đăng nhập của học sinh).

Admin có thể tải đề PDF hoặc ảnh chụp lên mục **Soạn tài liệu, giải đề**: Claude đọc chữ, công thức và giải từng câu, admin xem lại rồi đăng cho học sinh của khoá đó. Xem hướng dẫn trong `FIREBASE.md`.
