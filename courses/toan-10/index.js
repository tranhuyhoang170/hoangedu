import { chapters } from './chapters.js';
import { quiz, quizTopics } from './quiz.js';
import { tests, testFormat } from './tests.js';

export default {
  slug: 'toan-10',
  title: 'Toán 10',
  subtitle: 'Đủ kiến thức Toán 10 (chương trình mới): đại số, hình học toạ độ, vectơ, tổ hợp – xác suất, thống kê. Có đề kiểm tra tự chấm theo định dạng trắc nghiệm mới.',
  subjectName: 'Toán',
  chapters, quiz, quizTopics,
  hy: {
    title: 'Đề kiểm tra Toán 10 tự chấm',
    lead: 'Định dạng trắc nghiệm mới như đề kiểm tra và đề thi tốt nghiệp THPT: 12 câu nhiều lựa chọn, 4 câu đúng/sai, 6 câu trả lời ngắn. Làm trên máy, nộp bài là có điểm và lời giải.',
    format: testFormat, exams: tests
  },
  theoryTitle: 'Kiến thức Toán 10', theoryLead: '12 chủ đề theo chương trình GDPT 2018, mỗi chủ đề có công thức cần nhớ và bài tự luyện.',
  quizTitle: 'Trắc nghiệm nhanh Toán 10',
  sections: [
    ['', 'Tổng quan', 'book'],
    ['ly-thuyet', 'Kiến thức', 'book'],
    ['de-trac-nghiem', 'Đề kiểm tra tự chấm', 'star'],
    ['trac-nghiem', 'Trắc nghiệm nhanh', 'check']
  ],
  roadmap: [
    ['Mệnh đề, tập hợp, BPT hai ẩn', 'Nền tảng ngôn ngữ toán học', 0, 2],
    ['Hàm số bậc hai, tam thức', 'Đồ thị, dấu, bất phương trình', 2, 3],
    ['Hệ thức lượng, vectơ', 'Giải tam giác, tích vô hướng', 4, 3],
    ['Toạ độ, đường thẳng, đường tròn, conic', 'Hình học giải tích', 6, 3],
    ['Tổ hợp, nhị thức, xác suất', 'Đếm đúng là thắng', 8, 3],
    ['Thống kê và luyện đề', 'Làm 2 đề tự chấm', 10, 2, 1]
  ],
  roadTitle: 'Lộ trình học Toán 10 (12 tuần)', roadWeeks: 12,
  sectionDesc: {
    'ly-thuyet': '12 chủ đề có công thức và bài tự luyện',
    'de-trac-nghiem': '2 đề 90 phút (học kì I, học kì II), tự chấm',
    'trac-nghiem': '26 câu kiểm tra nhanh'
  }
};
