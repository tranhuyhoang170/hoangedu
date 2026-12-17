import { chapters } from './chapters.js';
import { parts, forms } from './forms.js';
import { quiz, quizTopics } from './quiz.js';
import { exams } from './exams.js';
import { calc } from './calc.js';
import { bank, bankTopics, bankLevels } from './bank.js';
import { hyExams, hyFormat } from './hy.js';
import { hyExams2 } from './hy2.js';

export default {
  slug: 'toan-9',
  title: 'Toán 9 · Ôn thi vào lớp 10',
  subtitle: 'Bám sát đề Hưng Yên (trắc nghiệm 90 phút): đề thi thử tự chấm, luyện bài dạng đề, lý thuyết, hình 3D, bấm máy tính.',
  chapters, parts, forms, quiz, quizTopics, exams, calc, bank, bankTopics, bankLevels,
  sections: [
    ['', 'Tổng quan', 'book'],
    ['de-hung-yen', 'Đề thi Hưng Yên', 'star'],
    ['ly-thuyet', 'Lý thuyết', 'book'],
    ['dang-bai', 'Dạng bài', 'list'],
    ['bai-tap', 'Luyện bài dạng đề', 'pen'],
    ['trac-nghiem', 'Trắc nghiệm nhanh', 'check'],
    ['may-tinh', 'Bấm máy tính', 'calc'],
    ['truc-quan', 'Trực quan 2D', 'wave'],
    ['hinh-3d', 'Hình học 3D', 'cube'],
    ['de-thi', 'Đề tự luận', 'clock']
  ],
  examInfo: ['Đề Toán vào 10 tỉnh Hưng Yên (kể cả khu vực Thái Bình cũ)', 'Kỳ thi năm 2026 dùng đề <b>trắc nghiệm 90 phút</b>: 26 câu nhiều lựa chọn, 2 câu đúng/sai, 6 câu trả lời ngắn. Hãy luyện mục <a href="#/toan-9/de-hung-yen">Đề thi Hưng Yên</a> thật nhiều, và học kĩ <a href="#/toan-9/may-tinh">bấm máy tính</a> để ra kết quả nhanh. Mỗi năm Sở có thể điều chỉnh, nên các em theo dõi thông báo chính thức của Sở GD&ĐT Hưng Yên.'],
  hy: {
    title: 'Đề thi thử theo định dạng Hưng Yên',
    lead: 'Làm trên máy như thi thật: đồng hồ 90 phút, bấm chọn đáp án, nộp bài là có điểm ngay kèm giải thích từng câu. Đề do Học Dễ Hiểu soạn theo đúng cấu trúc đề tuyển sinh lớp 10 Hưng Yên năm 2026, không phải đề chính thức.',
    format: hyFormat, exams: [...hyExams, ...hyExams2],
    sources: 'Cấu trúc đề theo đề tuyển sinh lớp 10 môn Toán năm học 2026–2027 của Sở GD&ĐT Hưng Yên (thi ngày 26/05/2026). Điểm từng phần tính theo cách chấm phổ biến của dạng đề này.'
  },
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
    'de-hung-yen': 'Đề 90 phút đúng định dạng Hưng Yên, nộp bài là có điểm',
    'bai-tap': '89 bài dạng đề, lọc theo chủ đề và mức độ, có lời giải',
    'ly-thuyet': '10 chủ đề có hình vẽ, công thức, lỗi hay gặp',
    'dang-bai': 'Dạng bài tổng hợp có cách làm và lời giải',
    'truc-quan': 'Parabol, giao điểm, lượng giác, góc nội tiếp',
    'hinh-3d': 'Xoay trụ, nón, cầu; phép quay tạo hình; khai triển',
    'may-tinh': 'Casio fx-580VN X, fx-570VN Plus: bấm nhanh ra kết quả',
    'trac-nghiem': 'Chấm ngay, có giải thích và cách bấm máy',
    'de-thi': 'Đề tự luận 120 phút để luyện trình bày, có biểu điểm'
  }
};
