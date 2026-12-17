// Ngữ văn 10 (chương trình GDPT 2018): kiến thức theo thể loại, kĩ năng viết và đề kiểm tra.
const src = '<p class="muted" style="font-size:14px">(Ngữ liệu do Học Dễ Hiểu biên soạn hoặc trích văn học dân gian, văn học trung đại)</p>';

const chapters = [
{ id: 'than-thoai-su-thi', group: 'Đọc hiểu theo thể loại', icon: '⚡', title: 'Thần thoại và sử thi', sum: 'Không gian, thời gian cổ sơ; nhân vật thần, người anh hùng cộng đồng; lối kể trùng điệp, so sánh phóng đại.',
  body: `<h3>Thần thoại</h3><ul><li>Giải thích nguồn gốc vũ trụ, loài người, hiện tượng tự nhiên.</li><li>Nhân vật là thần, có sức mạnh phi thường; không gian vũ trụ, thời gian “thuở xưa”.</li></ul>
<h3>Sử thi</h3><ul><li>Kể về người anh hùng đại diện cho sức mạnh, khát vọng cộng đồng (ví dụ Đăm Săn – sử thi Ê-đê).</li><li>Nghệ thuật: so sánh, phóng đại, lặp lại (trùng điệp), lời kể trang trọng; người kể khách quan, ngợi ca.</li></ul>
<div class="box tip"><b>Câu hỏi hay gặp</b>Chỉ ra chi tiết kì ảo / phóng đại và tác dụng; vẻ đẹp người anh hùng; ý nghĩa với cộng đồng.</div>`,
  pr: [{ q: 'Vì sao sử thi hay dùng phép so sánh phóng đại khi tả người anh hùng?', a: 'Để tôn vinh sức mạnh, vẻ đẹp phi thường của người anh hùng, thể hiện niềm tự hào và lí tưởng của cộng đồng.' }] },
{ id: 'tho-duong-luat', group: 'Đọc hiểu theo thể loại', icon: '❖', title: 'Thơ Đường luật và thơ Nôm Nguyễn Trãi, Hồ Xuân Hương', sum: 'Thất ngôn bát cú: đề – thực – luận – kết; niêm, luật, vần, đối; bút pháp tả cảnh ngụ tình, ước lệ.',
  body: `<table><tr><th>Phần</th><th>Câu</th><th>Nhiệm vụ</th></tr><tr><td>Đề</td><td>1–2</td><td>Mở ý, nêu cảnh/tình</td></tr><tr><td>Thực</td><td>3–4</td><td>Triển khai, thường đối nhau</td></tr><tr><td>Luận</td><td>5–6</td><td>Bàn luận, mở rộng, đối nhau</td></tr><tr><td>Kết</td><td>7–8</td><td>Khép lại, bộc lộ tâm trạng</td></tr></table>
<p>Vần: một vần bằng ở cuối các câu 1, 2, 4, 6, 8. Đối: câu 3–4 và 5–6.</p>
<div class="box">Thơ Nôm Đường luật Việt hoá: dùng từ thuần Việt, câu lục ngôn xen thất ngôn (Nguyễn Trãi), hình ảnh đời thường, giọng điệu riêng (Hồ Xuân Hương: táo bạo, phá cách).</div>`,
  pr: [{ q: 'Trong bài thất ngôn bát cú, những cặp câu nào phải đối?', a: 'Câu 3–4 (thực) và câu 5–6 (luận).' }] },
{ id: 'van-ban-nghi-luan-10', group: 'Đọc hiểu theo thể loại', icon: '⚖', title: 'Văn nghị luận trung đại và hiện đại', sum: 'Hệ thống luận đề – luận điểm – lí lẽ – bằng chứng; cách lập luận và yếu tố biểu cảm trong văn nghị luận.',
  body: `<p>Văn nghị luận trung đại (hịch, cáo, chiếu…) thường lập luận chặt chẽ, dùng điển tích, câu văn biền ngẫu, giọng hùng hồn. Văn nghị luận hiện đại bàn về vấn đề xã hội, văn học với lí lẽ và bằng chứng gần gũi.</p>
<ul><li>Xác định luận đề, luận điểm.</li><li>Nhận xét cách sắp xếp luận điểm, mối quan hệ lí lẽ – bằng chứng.</li><li>Chỉ ra yếu tố biểu cảm và tác dụng tăng sức thuyết phục.</li></ul>`,
  pr: [{ q: 'Yếu tố biểu cảm trong văn nghị luận có tác dụng gì?', a: 'Thể hiện tình cảm, thái độ người viết, tác động vào cảm xúc người đọc, làm lập luận thuyết phục hơn.' }] },
{ id: 'kich-ban-cheo-tuong', group: 'Đọc hiểu theo thể loại', icon: '🎭', title: 'Kịch bản chèo, tuồng và kịch hiện đại', sum: 'Xung đột, nhân vật, lời thoại (đối thoại, độc thoại, bàng thoại), chỉ dẫn sân khấu; tính ước lệ, công thức của sân khấu truyền thống.',
  body: `<ul><li><b>Chèo:</b> sân khấu dân gian, nhân vật mang tính loại hình (đào, kép, hề, mụ ác), xen hát và nói, có tiếng đế; tính trào lộng.</li><li><b>Tuồng:</b> nhân vật trung thần – nịnh thần, xung đột gay gắt, ngôn ngữ trang trọng.</li><li><b>Kịch hiện đại:</b> xung đột, hành động kịch, lời thoại khắc hoạ tính cách.</li></ul>
<div class="box">Bàng thoại: nhân vật nói với khán giả mà các nhân vật khác coi như không nghe thấy.</div>`,
  pr: [{ q: 'Thế nào là độc thoại?', a: 'Lời nhân vật tự nói với chính mình, bộc lộ suy nghĩ, tâm trạng.' }] },
{ id: 'tieng-viet-10', group: 'Tiếng Việt', icon: 'Aa', title: 'Tiếng Việt lớp 10: lỗi dùng từ, lỗi câu, phương tiện phi ngôn ngữ', sum: 'Lỗi lặp từ, dùng từ sai nghĩa, lỗi thiếu chủ ngữ/vị ngữ, lỗi logic; biện pháp tu từ đối, chơi chữ, điệp.',
  body: `<table><tr><th>Lỗi</th><th>Ví dụ sai</th><th>Sửa</th></tr>
<tr><td>Dùng từ sai nghĩa</td><td>Bạn ấy rất <i>bàng quang</i> với mọi người.</td><td>bàng quan</td></tr>
<tr><td>Thiếu chủ ngữ</td><td>Qua tác phẩm cho thấy…</td><td>Bỏ “Qua” hoặc thêm chủ ngữ “tác giả”</td></tr>
<tr><td>Lỗi logic</td><td>Em thích các môn Toán, Văn và môn học.</td><td>… Toán, Văn và Tiếng Anh.</td></tr></table>
<p>Phương tiện phi ngôn ngữ (hình ảnh, sơ đồ, số liệu) giúp thông tin trực quan, dễ hiểu.</p>`,
  pr: [{ q: 'Sửa câu: “Qua bài thơ đã cho thấy tình yêu quê hương của tác giả.”', a: 'Bỏ “Qua”: “Bài thơ đã cho thấy…”, hoặc bỏ “đã”: “Qua bài thơ, ta thấy…”.' }] },
{ id: 'viet-nghi-luan-10', group: 'Viết', icon: '✍', title: 'Viết văn nghị luận: phân tích, đánh giá tác phẩm; nghị luận xã hội', sum: 'Phân tích chủ đề và nét đặc sắc nghệ thuật; nghị luận về một vấn đề xã hội; viết báo cáo nghiên cứu.',
  body: `<h3>Bài phân tích, đánh giá một tác phẩm</h3><ol><li>MB: giới thiệu tác phẩm, nêu nhận xét khái quát.</li><li>TB: phân tích chủ đề → nét đặc sắc nghệ thuật → đánh giá giá trị (có trích dẫn).</li><li>KB: khẳng định ý nghĩa, tác động với người đọc.</li></ol>
<h3>Bài nghị luận về một vấn đề xã hội</h3><p>Nêu vấn đề → giải thích → bàn luận đa chiều (lí lẽ + bằng chứng) → phản bác ý kiến trái chiều → bài học, đề xuất.</p>
<div class="box tip"><b>Điểm khác so với lớp 9</b>Lớp 10 yêu cầu <b>đánh giá</b> (không chỉ phân tích), xem xét vấn đề nhiều chiều và biết phản bác có lí lẽ.</div>`,
  pr: [{ q: 'Đánh giá khác phân tích ở điểm nào?', a: 'Phân tích chỉ ra cái hay; đánh giá còn nêu giá trị, đóng góp, hạn chế (nếu có) và ý nghĩa với người đọc.' }] }
];

const quizTopics = ['Thể loại', 'Tiếng Việt', 'Kĩ năng viết'];
const quiz = [
[0, 'Đặc điểm nào là của thần thoại?', ['Kể về người thật việc thật', 'Giải thích nguồn gốc vũ trụ, loài người', 'Viết bằng chữ Nôm', 'Có đề – thực – luận – kết'], 1, 'Thần thoại lí giải thế giới theo trí tưởng tượng của người xưa.'],
[0, 'Người anh hùng sử thi đại diện cho', ['khát vọng cá nhân', 'sức mạnh, khát vọng cộng đồng', 'tầng lớp vua chúa', 'người nghèo khổ'], 1, ''],
[0, 'Bài thơ thất ngôn bát cú có bao nhiêu câu?', ['4', '6', '8', '7'], 2, ''],
[0, 'Hai câu thực trong thơ Đường luật là', ['câu 1–2', 'câu 3–4', 'câu 5–6', 'câu 7–8'], 1, ''],
[0, 'Tiếng đế trong chèo là', ['tiếng nhạc cụ', 'lời của người ngoài sân khấu nói chen vào', 'lời độc thoại', 'lời hát mở màn'], 1, 'Tạo sự giao lưu giữa khán giả và sân khấu.'],
[0, 'Bàng thoại là', ['lời nói với khán giả, nhân vật khác coi như không nghe', 'lời tự nói với mình', 'lời đối đáp', 'lời chỉ dẫn sân khấu'], 0, ''],
[0, 'Đặc điểm câu văn trong cáo, hịch thời trung đại thường là', ['câu ngắn, khẩu ngữ', 'biền ngẫu, đối xứng', 'không có vần', 'chỉ dùng câu hỏi'], 1, ''],
[1, 'Từ nào dùng sai trong câu: “Anh ấy rất bàng quang trước khó khăn của bạn.”', ['anh ấy', 'bàng quang', 'khó khăn', 'trước'], 1, 'Đúng là “bàng quan” (thờ ơ).'],
[1, 'Câu “Qua tác phẩm cho thấy số phận người phụ nữ.” mắc lỗi', ['thiếu chủ ngữ', 'thiếu vị ngữ', 'lặp từ', 'sai chính tả'], 0, '“Qua tác phẩm” là trạng ngữ, câu không còn chủ ngữ.'],
[1, 'Phép đối trong thơ là', ['lặp lại một từ', 'đặt các từ ngữ, câu cân xứng về âm, nghĩa', 'so sánh hai sự vật', 'phóng đại'], 1, ''],
[1, 'Biểu đồ, bảng số liệu trong văn bản thông tin là', ['phương tiện phi ngôn ngữ', 'biện pháp tu từ', 'lời dẫn trực tiếp', 'thành phần biệt lập'], 0, ''],
[2, 'Bài nghị luận phân tích, đánh giá tác phẩm ở lớp 10 cần thêm điều gì so với lớp 9?', ['Tóm tắt dài hơn', 'Đánh giá giá trị, ý nghĩa tác phẩm', 'Chép nhiều thơ hơn', 'Không cần mở bài'], 1, ''],
[2, 'Phản bác ý kiến trái chiều giúp bài nghị luận', ['dài hơn', 'toàn diện, thuyết phục hơn', 'lạc đề', 'mất mạch lạc'], 1, ''],
[2, 'Báo cáo nghiên cứu về một vấn đề cần có', ['chỉ cảm xúc cá nhân', 'mục tiêu, phương pháp, kết quả, nguồn tài liệu', 'chỉ hình ảnh', 'một câu chuyện'], 1, '']
];

const exams = [
{ title: 'Đề kiểm tra Ngữ văn 10 số 1', note: 'Đọc hiểu ca dao về tình nghĩa; viết đoạn văn và bài văn nghị luận xã hội về lòng biết ơn.',
items: [
{ label: 'Phần I. Đọc hiểu', pts: '4,0', q: `<p>Đọc bài ca dao sau và trả lời câu hỏi:</p><blockquote style="font-style:italic">Ơn cha nặng lắm ai ơi,<br>Nghĩa mẹ bằng trời chín tháng cưu mang.</blockquote>${src}
<p><b>Câu 1</b> (0,5đ). Xác định thể thơ.</p><p><b>Câu 2</b> (0,5đ). Chỉ ra thành phần gọi – đáp trong bài ca dao.</p><p><b>Câu 3</b> (1,0đ). Nêu tác dụng của biện pháp so sánh “Nghĩa mẹ bằng trời”.</p><p><b>Câu 4</b> (1,0đ). Nội dung chính của bài ca dao là gì?</p><p><b>Câu 5</b> (1,0đ). Em làm gì để đền đáp công ơn cha mẹ? (5–7 dòng)</p>`,
  sol: `<p><b>1.</b> Lục bát. <b>2.</b> “ai ơi”. <b>3.</b> So sánh nghĩa mẹ với trời: nhấn mạnh công lao to lớn, vô hạn của mẹ, thể hiện lòng biết ơn sâu sắc. <b>4.</b> Ca ngợi công ơn cha mẹ, nhắc nhở đạo hiếu. <b>5.</b> Học tốt, vâng lời, phụ giúp việc nhà, quan tâm, chăm sóc cha mẹ.</p>` },
{ label: 'Phần II. Câu 1', pts: '2,0', q: '<p>Viết đoạn văn (khoảng 200 chữ) phân tích nghệ thuật của bài ca dao trên.</p>', sol: '<p>Thể lục bát nhịp nhàng; lời gọi “ai ơi” tha thiết; so sánh, phóng đại (“bằng trời”); hình ảnh “chín tháng cưu mang” cụ thể; giọng tâm tình, nhắn nhủ.</p>' },
{ label: 'Phần II. Câu 2', pts: '4,0', q: '<p>Viết bài văn nghị luận (khoảng 600 chữ) bàn về lối sống vô cảm của một bộ phận giới trẻ hiện nay.</p>', sol: '<ul><li>Giải thích vô cảm: thờ ơ, không quan tâm đến người khác và các vấn đề xung quanh.</li><li>Biểu hiện: quay video thay vì giúp người gặp nạn, thờ ơ với cha mẹ, chỉ sống trên mạng.</li><li>Nguyên nhân, hậu quả.</li><li>Phản bác: “không can thiệp để tránh rắc rối” – phân tích giới hạn đúng sai.</li><li>Giải pháp, bài học: rèn sự đồng cảm, tham gia hoạt động thiện nguyện.</li></ul>' }
]}];

export default {
  slug: 'van-10', title: 'Ngữ văn 10',
  subtitle: 'Kiến thức Ngữ văn 10 theo thể loại (thần thoại, sử thi, thơ Đường luật, chèo – tuồng, nghị luận), tiếng Việt và kĩ năng viết nghị luận.',
  subjectName: 'Ngữ văn', itemWord: 'Câu', ansLabel: 'Xem gợi ý',
  chapters, quiz, quizTopics, exams,
  theoryTitle: 'Kiến thức Ngữ văn 10', theoryLead: 'Đọc hiểu theo thể loại, tiếng Việt và kĩ năng viết.',
  quizTitle: 'Trắc nghiệm Ngữ văn 10',
  examTitle: 'Đề kiểm tra Ngữ văn 10', examSolLabel: 'Hướng dẫn chấm', examLead: 'Đề tự luận 90 phút: Đọc hiểu 4 điểm, Viết 6 điểm. Viết ra giấy rồi mới mở hướng dẫn chấm.',
  sections: [['', 'Tổng quan', 'book'], ['ly-thuyet', 'Kiến thức', 'book'], ['trac-nghiem', 'Trắc nghiệm', 'check'], ['de-thi', 'Đề kiểm tra', 'star']],
  sectionDesc: { 'ly-thuyet': '6 chủ đề theo thể loại và kĩ năng', 'trac-nghiem': '14 câu kiểm tra nhanh', 'de-thi': 'Đề tự luận có hướng dẫn chấm' }
};
