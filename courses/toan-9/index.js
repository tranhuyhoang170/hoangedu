import { chapters } from './chapters.js';
import { parts, forms } from './forms.js';
import { quiz, quizTopics } from './quiz.js';
import { exams } from './exams.js';
import { calc } from './calc.js';

export default {
  slug: 'toan-9',
  title: 'Toán 9 · Ôn thi vào lớp 10',
  subtitle: 'Theo chương trình GDPT 2018: lý thuyết, dạng bài tổng hợp, hình 3D, bấm máy tính, trắc nghiệm và đề thi thử.',
  chapters, parts, forms, quiz, quizTopics, exams, calc,
  // [tên, ghi chú, tuần bắt đầu (0-8), số tuần, luyện đề?]
  roadmap: [
    ['Căn thức và rút gọn', 'Phần A · dạng 1–3', 0, 2],
    ['Phương trình, hệ, bất phương trình', 'Phần B · dạng 4–7', 1.5, 1.5],
    ['y = ax², phương trình bậc hai, Vi-ét', 'Phần C · dạng 8–13', 2.5, 2],
    ['Bài toán thực tế lập phương trình', 'Phần D · dạng 14–17', 4, 1.5],
    ['Thống kê và xác suất', 'Phần E · dạng 18–19', 4.5, 1],
    ['Lượng giác, trụ – nón – cầu, cung', 'Phần F · dạng 20–22', 5, 1.5],
    ['Hình học đường tròn chứng minh', 'Phần G · dạng 23–26', 5, 3],
    ['Bấm máy tính và luyện đề 120 phút', 'Mỗi cuối tuần, dồn ở 2 tuần cuối', 6, 2, 1]
  ],
  sectionDesc: {
    'ly-thuyet': '10 chủ đề có hình vẽ, công thức, lỗi hay gặp',
    'dang-bai': 'Dạng bài tổng hợp có cách làm và lời giải',
    'truc-quan': 'Parabol, giao điểm, lượng giác, góc nội tiếp',
    'hinh-3d': 'Xoay trụ, nón, cầu; phép quay tạo hình; khai triển',
    'may-tinh': 'Casio fx-580VN X, fx-570VN Plus: bấm nhanh ra kết quả',
    'trac-nghiem': 'Chấm ngay, có giải thích và cách bấm máy',
    'de-thi': 'Bấm giờ 120 phút, lời giải và biểu điểm'
  }
};
