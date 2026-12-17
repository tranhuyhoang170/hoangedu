import { chapters } from './chapters.js';
import { quiz, quizTopics } from './quiz.js';
import { tests, testFormat } from './tests.js';

// Xáo vị trí đáp án đúng của trắc nghiệm nhanh (dữ liệu ghi đáp án ở vị trí đầu).
const mix = quiz.map((q, i) => { const p = (i * 7 + 3) % 4, o = q[2].slice(1); o.splice(p, 0, q[2][0]); return [q[0], q[1], o, p, q[4]]; });

export default {
  slug: 'anh-9',
  title: 'Tiếng Anh 9 · Ôn thi vào lớp 10',
  subtitle: 'Bám sát đề Hưng Yên (40 câu trắc nghiệm, 60 phút): ngữ pháp trọng tâm, từ vựng, giao tiếp, đọc hiểu và phòng thi tự chấm.',
  subjectName: 'Tiếng Anh',
  chapters, quiz: mix, quizTopics,
  hy: {
    title: 'Đề luyện Tiếng Anh theo định dạng Hưng Yên',
    lead: 'Làm trên máy như thi thật: đồng hồ 60 phút, 40 câu, nộp bài là có điểm kèm giải thích từng câu. Đề do Học Dễ Hiểu soạn theo cấu trúc đề tuyển sinh lớp 10 Hưng Yên năm 2026, không phải đề chính thức.',
    format: testFormat, exams: tests
  },
  theoryTitle: 'Ngữ pháp và kĩ năng trọng tâm', theoryLead: 'Mỗi chủ đề có công thức, ví dụ, lỗi hay gặp và câu tự luyện.',
  quizTitle: 'Trắc nghiệm nhanh Tiếng Anh',
  sections: [
    ['', 'Tổng quan', 'book'],
    ['de-trac-nghiem', 'Đề thi Hưng Yên', 'star'],
    ['ly-thuyet', 'Ngữ pháp & kĩ năng', 'book'],
    ['trac-nghiem', 'Trắc nghiệm nhanh', 'check']
  ],
  examInfo: ['Đề Tiếng Anh vào 10 tỉnh Hưng Yên (kể cả khu vực Thái Bình cũ)', 'Năm 2026: <b>trắc nghiệm 40 câu, 60 phút</b>, thang 10 điểm. Gồm điền thông báo, quảng cáo; ngữ pháp – từ vựng; giao tiếp; sắp xếp câu; điền từ vào đoạn văn; đọc hiểu; câu đồng nghĩa. Hãy theo dõi thông báo chính thức của Sở GD&ĐT Hưng Yên mỗi năm.'],
  roadmap: [
    ['Các thì, bị động, gián tiếp', 'Nền tảng cho câu đồng nghĩa', 0, 2],
    ['Điều kiện, câu ước, mệnh đề quan hệ', 'Dạng hay ra nhất', 2, 2],
    ['Từ loại, cụm động từ, giới từ', 'Học mỗi ngày 10 cụm', 1, 4],
    ['Giao tiếp, sắp xếp câu', 'Thuộc mẫu câu đáp', 4, 2],
    ['Đọc hiểu, điền từ', 'Mỗi ngày 1 bài đọc', 3, 4],
    ['Luyện đề 60 phút', 'Cuối mỗi tuần', 6, 2, 1]
  ],
  sectionDesc: {
    'de-trac-nghiem': '2 đề 40 câu, 60 phút, tự chấm',
    'ly-thuyet': '11 chủ đề ngữ pháp và kĩ năng',
    'trac-nghiem': '30 câu kiểm tra nhanh'
  }
};
