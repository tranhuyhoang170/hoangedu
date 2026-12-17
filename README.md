# Học Dễ Hiểu – Ôn thi vào lớp 10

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
