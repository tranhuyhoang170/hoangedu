import { chapters } from './chapters.js';
import { parts, forms } from './forms.js';
import { quiz, quizTopics } from './quiz.js';
import { exams as exams1 } from './exams.js';
import { exams2 } from './exams2.js';
import { bank, bankTopics, bankLevels } from './bank.js';
const exams = [...exams1, ...exams2];

export default {
  slug: 'van-9',
  title: 'Ngữ văn 9 · Ôn thi vào lớp 10',
  subtitle: 'Bám sát đề Hưng Yên (tự luận 120 phút): đọc hiểu, tiếng Việt, viết đoạn văn 200 chữ, bài văn nghị luận.',
  subjectName: 'Ngữ văn', itemWord: 'Câu',
  chapters, parts, forms, quiz, quizTopics, exams, bank, bankTopics, bankLevels,
  bankTitle: 'Luyện theo dạng câu hỏi', bankAnsLabel: 'Xem gợi ý ngắn', bankSolLabel: 'Xem bài làm mẫu',
  bankLead: 'Tự trả lời ra giấy, sau đó mở gợi ý ngắn rồi đối chiếu bài làm mẫu. Đánh dấu bài đã làm để theo dõi tiến độ.',
  ansLabel: 'Xem gợi ý',
  theoryTitle: 'Kiến thức trọng tâm', theoryLead: 'Tiếng Việt, đọc hiểu theo thể loại, kĩ năng viết đoạn và viết bài, chiến lược làm bài 120 phút.',
  formsTitle: 'Các dạng câu hỏi trong đề Văn', formsLead: 'Mỗi dạng có cách nhận diện, các bước làm, bài mẫu và câu tự luyện.',
  exLabel: 'Bài mẫu', solLabel: 'Xem bài làm mẫu',
  quizTitle: 'Trắc nghiệm tiếng Việt và kiến thức văn học',
  examTitle: 'Đề luyện Văn theo cấu trúc Hưng Yên', examSolLabel: 'Hướng dẫn chấm và dàn ý',
  examLead: 'Mỗi đề 120 phút: Phần I Đọc hiểu (4 điểm), Phần II Viết (6 điểm: đoạn văn 2 điểm, bài văn 4 điểm). Ngữ liệu do Học Dễ Hiểu biên soạn hoặc trích tác phẩm văn học cổ. Viết ra giấy như thi thật rồi mới mở hướng dẫn chấm.',
  sections: [
    ['', 'Tổng quan', 'book'],
    ['de-thi', 'Đề luyện Hưng Yên', 'star'],
    ['ly-thuyet', 'Kiến thức', 'book'],
    ['dang-bai', 'Dạng câu hỏi', 'list'],
    ['bai-tap', 'Luyện theo dạng', 'pen'],
    ['trac-nghiem', 'Trắc nghiệm tiếng Việt', 'check']
  ],
  examInfo: ['Đề Ngữ văn vào 10 tỉnh Hưng Yên (kể cả khu vực Thái Bình cũ)', 'Kỳ thi năm 2026: <b>tự luận 120 phút</b>. Phần I Đọc hiểu 4 điểm (văn bản ngoài sách giáo khoa, có câu hỏi tiếng Việt như thành phần biệt lập); Phần II Viết 6 điểm (đoạn văn khoảng 200 chữ và bài văn nghị luận). Hãy theo dõi thông báo chính thức của Sở GD&ĐT Hưng Yên mỗi năm.'],
  roadmap: [
    ['Tiếng Việt: biệt lập, tu từ, câu, liên kết', 'Học chắc để lấy trọn điểm câu hỏi nhỏ', 0, 2],
    ['Đọc hiểu theo thể loại', 'Truyện, thơ, nghị luận, thông tin', 1, 2],
    ['Viết đoạn văn 200 chữ', 'Mỗi tuần 2 đoạn: 1 văn học, 1 xã hội', 2, 3],
    ['Bài văn nghị luận xã hội', 'Dàn ý chuẩn, kho dẫn chứng', 3, 3],
    ['Phân tích truyện, thơ', 'Luyện với văn bản ngoài SGK', 4, 2],
    ['Luyện đề 120 phút', 'Mỗi cuối tuần, dồn ở 2 tuần cuối', 5, 3, 1]
  ],
  sectionDesc: {
    'de-thi': '8 đề 120 phút theo cấu trúc Hưng Yên, có hướng dẫn chấm',
    'ly-thuyet': '11 chủ đề: tiếng Việt, đọc hiểu, viết, chiến lược thi',
    'dang-bai': '14 dạng câu hỏi có bài mẫu',
    'bai-tap': '30 bài luyện theo 6 chủ đề, có gợi ý và bài mẫu',
    'trac-nghiem': '36 câu kiểm tra nhanh tiếng Việt và kiến thức'
  }
};
