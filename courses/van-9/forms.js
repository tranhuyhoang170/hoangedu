// Các dạng câu hỏi trong đề Ngữ văn vào 10 và cách làm.
export const parts = ['Đọc hiểu: nhận biết', 'Đọc hiểu: thông hiểu', 'Đọc hiểu: vận dụng', 'Viết đoạn văn', 'Viết bài văn'];

const NGU_LIEU_1 = `<blockquote>Có người hỏi một bác nông dân già: “Vì sao năm nào bác cũng gieo hạt sớm hơn mọi người?”. Bác cười: “Hạt giống không biết đợi người lười. Nó chỉ nảy mầm cho người đã chuẩn bị đất từ trước.” Câu trả lời ấy, giản dị như hạt thóc, lại chứa cả một bài học. Thành công hiếm khi đến từ một buổi sáng may mắn. Nó là kết quả của những ngày lặng lẽ cày xới, vun trồng mà chẳng ai nhìn thấy.</blockquote><p class="muted" style="font-size:14px">(Ngữ liệu do Học Dễ Hiểu biên soạn)</p>`;

export const forms = [
{ id: 'the-loai-ngoi-ke', part: 0, level: 'Cơ bản', title: 'Xác định thể loại, phương thức biểu đạt, ngôi kể, thể thơ',
  recog: 'Câu hỏi mở đầu phần đọc hiểu, thường 0,5 điểm: “Xác định thể thơ / ngôi kể / phương thức biểu đạt chính / kiểu văn bản”.',
  steps: ['Đọc lướt toàn văn bản, chú ý hình thức (số chữ mỗi dòng, người kể xưng “tôi” hay không).', 'Trả lời đúng một cụm từ, có thể kèm dấu hiệu nhận biết ngắn.', 'Không viết dài: câu này chỉ cần 1 dòng.'],
  tip: 'Phương thức biểu đạt có 6 loại: tự sự, miêu tả, biểu cảm, nghị luận, thuyết minh, hành chính – công vụ. Văn bản nêu ý kiến, có lí lẽ → nghị luận.',
  ex: [{ q: `<p>Đọc đoạn văn và xác định phương thức biểu đạt chính:</p>${NGU_LIEU_1}`, sol: '<p>Phương thức biểu đạt chính: <b>nghị luận</b> (đoạn văn nêu quan điểm “thành công là kết quả của sự chuẩn bị bền bỉ” và dùng câu chuyện bác nông dân làm dẫn chứng).</p>' }],
  pr: [{ q: 'Đoạn thơ có các dòng 7 – 7 – 6 – 8 chữ lặp lại là thể thơ gì?', a: 'Song thất lục bát.' }] },

{ id: 'tim-chi-tiet', part: 0, level: 'Cơ bản', title: 'Tìm chi tiết, hình ảnh, từ ngữ trong văn bản',
  recog: '“Tìm những từ ngữ / hình ảnh / chi tiết cho thấy…”, “Theo tác giả, … là gì?”.',
  steps: ['Gạch chân câu hỏi để biết cần tìm cái gì.', 'Quay lại văn bản, tìm đúng vị trí.', 'Chép chính xác, đặt trong ngoặc kép; nếu nhiều thì liệt kê đủ.'],
  ex: [{ q: `<p>Theo đoạn văn sau, thành công là kết quả của điều gì?</p>${NGU_LIEU_1}`, sol: '<p>Thành công là kết quả của “những ngày lặng lẽ cày xới, vun trồng mà chẳng ai nhìn thấy”.</p>' }],
  pr: [{ q: 'Khi chép chi tiết từ văn bản, em cần lưu ý gì?', a: 'Chép đúng nguyên văn, đặt trong ngoặc kép, đủ ý câu hỏi yêu cầu, không tự diễn đạt lại.' }] },

{ id: 'tieng-viet-biet-lap', part: 0, level: 'Cơ bản', title: 'Chỉ ra thành phần biệt lập (tình thái, cảm thán, gọi – đáp, phụ chú)',
  recog: '“Chỉ ra / gọi tên thành phần biệt lập trong câu…”. Đề Hưng Yên 2026 hỏi thành phần phụ chú.',
  steps: ['Tìm bộ phận có thể bỏ đi mà câu vẫn đủ nghĩa.', 'Đối chiếu: thái độ tin cậy → tình thái; cảm xúc → cảm thán; gọi, thưa → gọi – đáp; giải thích thêm → phụ chú.', 'Trả lời: “Thành phần … : ‘…’”, nếu đề hỏi tác dụng thì nêu thêm.'],
  ex: [{ q: '<p>Chỉ ra thành phần biệt lập và nêu tác dụng: “Những cây cỏ dại – đến cái tên cũng chẳng ai nhớ – vẫn kiên nhẫn xanh lên sau mỗi trận mưa.”</p>', sol: '<p>Thành phần phụ chú: “đến cái tên cũng chẳng ai nhớ”. Tác dụng: bổ sung thông tin về sự nhỏ bé, vô danh của cây cỏ dại, qua đó làm nổi bật sức sống bền bỉ đáng trân trọng của chúng.</p>' }],
  pr: [{ q: 'Gọi tên thành phần biệt lập: “Vâng, con sẽ cố gắng hơn ạ.”', a: '“Vâng” – thành phần gọi – đáp.' }] },

{ id: 'tieng-viet-tu-tu', part: 1, level: 'Vận dụng', title: 'Nêu tác dụng của biện pháp tu từ',
  recog: '“Chỉ ra và nêu tác dụng của biện pháp tu từ … trong câu / đoạn …” – thường 1 điểm.',
  steps: ['Gọi tên đúng biện pháp và chỉ ra từ ngữ thể hiện.', 'Tác dụng nghệ thuật: gợi hình, gợi cảm, sinh động, tạo nhịp điệu.', 'Tác dụng nội dung: nhấn mạnh điều gì, thể hiện tình cảm gì của tác giả.'],
  tip: 'Thiếu một trong ba ý trên thường mất 0,25 điểm. Học thuộc công thức “Gọi tên – Nghệ thuật – Nội dung”.',
  ex: [{ q: '<p>Nêu tác dụng của biện pháp so sánh trong câu: “Câu trả lời ấy, giản dị như hạt thóc, lại chứa cả một bài học.”</p>', sol: '<p>Biện pháp so sánh: “giản dị <i>như</i> hạt thóc”. Tác dụng: làm câu văn gần gũi, gợi hình ảnh quen thuộc của làng quê; nhấn mạnh câu trả lời mộc mạc, đời thường nhưng chứa đựng bài học sâu sắc về sự chuẩn bị và lao động bền bỉ.</p>' }],
  pr: [{ q: 'Chỉ ra biện pháp tu từ trong câu: “Hàng tre thì thầm trong gió.”', a: 'Nhân hoá: “thì thầm” – làm hàng tre trở nên gần gũi, có hồn như con người.' }] },

{ id: 'noi-dung-chinh', part: 1, level: 'Vận dụng', title: 'Nêu nội dung chính, luận đề, chủ đề',
  recog: '“Nêu nội dung chính của đoạn trích”, “Xác định luận đề”, “Văn bản bàn về vấn đề gì?”.',
  steps: ['Tìm câu chủ đề (thường ở đầu hoặc cuối đoạn).', 'Trả lời bằng một câu khái quát: Đoạn trích bàn về / thể hiện …', 'Không kể lại chi tiết.'],
  ex: [{ q: `<p>Nêu nội dung chính của đoạn văn:</p>${NGU_LIEU_1}`, sol: '<p>Đoạn văn khẳng định: thành công không đến từ may mắn mà là kết quả của sự chuẩn bị chu đáo và lao động bền bỉ, thầm lặng.</p>' }],
  pr: [{ q: 'Luận đề thường nằm ở đâu trong văn bản nghị luận?', a: 'Ở nhan đề, câu mở đầu hoặc câu kết của văn bản.' }] },

{ id: 'hieu-y-nghia', part: 1, level: 'Vận dụng', title: 'Hiểu ý nghĩa một câu nói, hình ảnh',
  recog: '“Em hiểu như thế nào về câu / hình ảnh …?”, “Vì sao tác giả cho rằng…?”.',
  steps: ['Giải thích nghĩa đen (nếu có hình ảnh).', 'Giải thích nghĩa bóng, liên hệ với nội dung văn bản.', 'Khái quát ý nghĩa, có thể nêu bài học.'],
  ex: [{ q: '<p>Em hiểu như thế nào về câu nói: “Hạt giống không biết đợi người lười.”?</p>', sol: '<p>Nghĩa đen: hạt giống gieo đúng thời vụ mới nảy mầm; người chậm trễ sẽ lỡ mùa. Nghĩa bóng: cơ hội không chờ đợi ai; chỉ người chủ động, chăm chỉ chuẩn bị trước mới nắm bắt được cơ hội và đạt thành quả.</p>' }],
  pr: [{ q: 'Khi giải thích một hình ảnh ẩn dụ, em cần làm gì trước?', a: 'Giải thích nghĩa đen của hình ảnh, sau đó mới nêu nghĩa bóng.' }] },

{ id: 'thong-diep', part: 2, level: 'Vận dụng', title: 'Rút ra thông điệp, bài học, lời khuyên',
  recog: '“Thông điệp nào ý nghĩa nhất với em? Vì sao?”, “Lời khuyên cho người đã nỗ lực mà chưa thành công” (đề Hưng Yên 2026).',
  steps: ['Nêu rõ một thông điệp / lời khuyên (một câu).', 'Giải thích vì sao: 2–3 câu, gắn với lứa tuổi học sinh.', 'Có thể nêu hành động cụ thể của bản thân.'],
  tip: 'Viết thành đoạn ngắn 5–7 câu. Thông điệp phải xuất phát từ văn bản, không lấy ý ngoài lề.',
  ex: [{ q: '<p>Từ đoạn văn về bác nông dân, hãy nêu một lời khuyên cho người đã cố gắng nhưng chưa thành công.</p>', sol: '<p>Lời khuyên: <b>đừng nản lòng, hãy kiên trì “cày xới” thêm</b>. Thành quả cần thời gian, giống hạt giống cần đất tốt và đủ ngày mới nảy mầm. Chưa thành công có thể vì sự chuẩn bị chưa đủ, nên cần nhìn lại cách làm, bổ sung kiến thức, kĩ năng rồi tiếp tục. Với học sinh, đó là ôn bài đều đặn mỗi ngày thay vì chỉ học dồn trước kì thi.</p>' }],
  pr: [{ q: 'Thông điệp có cần gắn với bản thân không?', a: 'Nên có: liên hệ ngắn với việc học tập, sinh hoạt của em sẽ làm câu trả lời thuyết phục hơn.' }] },

{ id: 'dong-tinh', part: 2, level: 'Vận dụng', title: 'Bày tỏ sự đồng tình hay không đồng tình với ý kiến',
  recog: '“Em có đồng tình với quan điểm … không? Vì sao?”.',
  steps: ['Nêu rõ: đồng tình / không đồng tình / đồng tình một phần.', 'Đưa 2 lí lẽ, mỗi lí lẽ có ví dụ ngắn.', 'Câu kết khẳng định lại.'],
  ex: [{ q: '<p>Em có đồng tình với ý kiến “Thành công hiếm khi đến từ một buổi sáng may mắn” không? Vì sao?</p>', sol: '<p>Em đồng tình. Thứ nhất, may mắn chỉ là yếu tố nhất thời; nếu không có năng lực, ta cũng không giữ được thành quả. Thứ hai, thực tế những người giỏi như vận động viên, nhà khoa học đều trải qua nhiều năm luyện tập. Ngay cả việc đỗ vào lớp 10 cũng cần cả quá trình ôn luyện chứ không phải nhờ “trúng tủ”.</p>' }],
  pr: [{ q: 'Có được trả lời “vừa đồng tình vừa không” không?', a: 'Được, nếu em nêu rõ đồng tình ở điểm nào, không đồng tình ở điểm nào, có lí lẽ cho từng phần.' }] },

{ id: 'doan-phan-tich-tho', part: 3, level: 'Vận dụng', title: 'Đoạn văn phân tích một đoạn thơ',
  recog: '“Viết đoạn văn (khoảng 200 chữ) phân tích / cảm nhận đoạn thơ…” – 2 điểm.',
  steps: ['Câu mở: tác giả, tác phẩm, nội dung đoạn thơ.', 'Phân tích hình ảnh, từ ngữ, biện pháp tu từ theo trình tự dòng thơ; trích dẫn ngắn.', 'Nêu đặc sắc nghệ thuật (thể thơ, nhịp, giọng điệu).', 'Câu kết: đánh giá, cảm xúc của em.'],
  ex: [{ q: '<p>Viết đoạn văn khoảng 200 chữ phân tích 8 câu cuối đoạn “Kiều ở lầu Ngưng Bích” (Nguyễn Du).</p>', sol: `<p><i>Đoạn văn mẫu:</i> Tám câu thơ cuối đoạn trích “Kiều ở lầu Ngưng Bích” là bức tranh tâm trạng đặc sắc của Thuý Kiều, được Nguyễn Du khắc hoạ bằng bút pháp tả cảnh ngụ tình. Điệp ngữ “Buồn trông” mở đầu mỗi cặp câu như những đợt sóng lòng dồn dập. Hình ảnh “thuyền ai thấp thoáng cánh buồm xa xa” gợi nỗi nhớ nhà, khao khát được trở về của người con xa xứ. Cánh “hoa trôi man mác” trên “ngọn nước mới sa” là ẩn dụ cho thân phận trôi nổi, vô định của Kiều; câu hỏi tu từ “biết là về đâu?” xoáy sâu nỗi lo âu. Màu “xanh xanh” trải dài của “nội cỏ rầu rầu” làm cảnh vật như héo úa, nhạt nhoà, gợi tương lai mờ mịt. Cuối cùng, âm thanh “ầm ầm tiếng sóng kêu quanh ghế ngồi” cho thấy nỗi sợ hãi đã lên đến đỉnh điểm. Cảnh được miêu tả từ xa đến gần, màu sắc từ nhạt đến đậm, âm thanh từ tĩnh đến động, tương ứng với nỗi buồn ngày càng tăng. Qua đó, Nguyễn Du thể hiện tấm lòng cảm thông sâu sắc với số phận người phụ nữ trong xã hội cũ.</p>` }],
  pr: [{ q: 'Bút pháp “tả cảnh ngụ tình” là gì?', a: 'Mượn cảnh vật để gửi gắm, bộc lộ tâm trạng, cảm xúc của nhân vật. Cảnh là phương tiện, tình là mục đích.' }] },

{ id: 'doan-phan-tich-nhan-vat', part: 3, level: 'Vận dụng', title: 'Đoạn văn phân tích nhân vật trong truyện',
  recog: '“Viết đoạn văn (khoảng 200 chữ) phân tích nhân vật … trong văn bản ở Phần Đọc hiểu.”',
  steps: ['Câu mở: giới thiệu nhân vật và nét nổi bật nhất.', 'Phân tích 2–3 phẩm chất, mỗi phẩm chất dựa vào chi tiết (hành động, lời nói, suy nghĩ).', 'Nhận xét nghệ thuật xây dựng nhân vật.', 'Câu kết: ý nghĩa của nhân vật.'],
  ex: [{ q: '<p>Viết câu mở đoạn cho đề: “Phân tích nhân vật người bà trong truyện ngắn ‘Nồi cơm của bà’”.</p>', sol: '<p>“Trong truyện ngắn ‘Nồi cơm của bà’, hình ảnh người bà hiện lên giản dị mà ấm áp, là hiện thân của tình yêu thương lặng lẽ, hi sinh của thế hệ đi trước dành cho con cháu.”</p>' }],
  pr: [{ q: 'Nên lấy dẫn chứng gì khi phân tích nhân vật?', a: 'Chi tiết về hành động, lời nói, suy nghĩ, ngoại hình của nhân vật được trích ngắn từ văn bản.' }] },

{ id: 'doan-nlxh', part: 3, level: 'Vận dụng', title: 'Đoạn văn nghị luận xã hội 200 chữ',
  recog: '“Viết đoạn văn (khoảng 200 chữ) trình bày suy nghĩ về …” (lòng biết ơn, sự kiên trì, tự học…).',
  steps: ['Mở đoạn: nêu vấn đề.', 'Giải thích ngắn khái niệm.', 'Vai trò / ý nghĩa (2 ý), có dẫn chứng.', 'Phê phán biểu hiện trái ngược.', 'Kết đoạn: bài học của bản thân.'],
  ex: [{ q: '<p>Viết đoạn văn khoảng 200 chữ về ý nghĩa của sự kiên trì trong học tập.</p>', sol: '<p><i>Đoạn mẫu:</i> Kiên trì là chìa khoá quan trọng giúp học sinh vững bước trên con đường học tập. Kiên trì là bền bỉ theo đuổi mục tiêu, không bỏ cuộc trước khó khăn. Trước hết, kiến thức được xây dựng từng ngày như những viên gạch; chỉ người chăm chỉ ôn luyện mới có nền tảng vững chắc. Bên cạnh đó, kiên trì rèn cho ta bản lĩnh: mỗi bài toán khó giải được sau nhiều lần thử là một lần ta tự tin hơn. Nhiều tấm gương học sinh nghèo vượt khó, ngày phụ giúp gia đình, tối vẫn học bài dưới ánh đèn, đã đỗ vào những trường tốt nhờ sự bền bỉ ấy. Ngược lại, có bạn chỉ học dồn khi sắp thi, gặp bài khó là bỏ qua, nên kết quả thất thường. Bản thân em sẽ lập kế hoạch ôn tập mỗi ngày, kiên nhẫn với những môn còn yếu, để tự tin bước vào kì thi vào lớp 10.</p>' }],
  pr: [{ q: 'Phần “phê phán biểu hiện trái ngược” có bắt buộc không?', a: 'Không bắt buộc nhưng nên có 1–2 câu để đoạn văn sâu sắc, toàn diện hơn.' }] },

{ id: 'bai-nlxh-van-de', part: 4, level: 'Vận dụng cao', title: 'Bài văn nghị luận về một vấn đề cần giải quyết',
  recog: '“Viết bài văn nghị luận trình bày giải pháp cho vấn đề …” (nghiện mạng xã hội, áp lực học tập, rác thải nhựa…).',
  steps: ['Mở bài: dẫn dắt, nêu vấn đề.', 'Thân bài: thực trạng → nguyên nhân → hậu quả → giải pháp (trọng tâm) → phản bác ý kiến trái chiều.', 'Kết bài: khẳng định, kêu gọi, liên hệ bản thân.'],
  tip: 'Đề hỏi “giải pháp” thì phần giải pháp phải dài nhất, cụ thể, khả thi, chia theo chủ thể: bản thân – gia đình – nhà trường – xã hội.',
  ex: [{ q: '<p>Lập dàn ý: “Viết bài văn nghị luận đề xuất giải pháp cho tình trạng học sinh dành quá nhiều thời gian cho mạng xã hội.”</p>', sol: '<ul><li><b>MB:</b> Mạng xã hội là công cụ hữu ích nhưng nhiều học sinh đang lệ thuộc vào nó.</li><li><b>Thực trạng:</b> lướt điện thoại nhiều giờ mỗi ngày, thức khuya, xem trong giờ học.</li><li><b>Nguyên nhân:</b> nội dung hấp dẫn, thiếu kĩ năng tự quản, thiếu hoạt động thay thế, gia đình ít quan tâm.</li><li><b>Hậu quả:</b> giảm sút học tập, sức khoẻ, ngại giao tiếp trực tiếp, dễ gặp thông tin xấu.</li><li><b>Giải pháp:</b> bản thân đặt giới hạn thời gian, tắt thông báo khi học; gia đình có “giờ không màn hình”; nhà trường tổ chức câu lạc bộ, thể thao; xã hội kiểm soát nội dung độc hại.</li><li><b>Phản bác:</b> ý kiến “cấm hẳn điện thoại” là không hợp lí – cần dùng đúng cách.</li><li><b>KB:</b> Làm chủ công nghệ thay vì để công nghệ làm chủ mình.</li></ul>' }],
  pr: [{ q: 'Kể 3 chủ thể khi đề xuất giải pháp.', a: 'Bản thân học sinh, gia đình, nhà trường (có thể thêm xã hội).' }] },

{ id: 'bai-nlxh-tu-tuong', part: 4, level: 'Vận dụng cao', title: 'Bài văn nghị luận về một tư tưởng, đạo lí',
  recog: 'Đề bàn về một phẩm chất, quan niệm sống: lòng biết ơn, trung thực, ý chí, “thất bại là mẹ thành công”…',
  steps: ['Giải thích từ khoá và ý nghĩa cả câu.', 'Bàn luận: vì sao đúng? biểu hiện? ý nghĩa với cá nhân, xã hội? (có dẫn chứng)', 'Mở rộng, phản đề: phê phán lối sống trái ngược.', 'Bài học nhận thức và hành động.'],
  ex: [{ q: '<p>Giải thích ý “Uống nước nhớ nguồn” để mở đầu thân bài.</p>', sol: '<p>“Nước” là thành quả ta đang hưởng; “nguồn” là nơi tạo ra thành quả đó: tổ tiên, cha mẹ, thầy cô, những người đi trước. Câu tục ngữ nhắc nhở khi hưởng thành quả phải biết ơn và đền đáp những người đã tạo ra nó.</p>' }],
  pr: [{ q: 'Dẫn chứng nào phù hợp cho đề lòng biết ơn?', a: 'Phong trào đền ơn đáp nghĩa, ngày Thương binh – Liệt sĩ 27/7, ngày Nhà giáo 20/11, việc chăm sóc ông bà, cha mẹ.' }] },

{ id: 'bai-phan-tich-truyen', part: 4, level: 'Vận dụng cao', title: 'Bài văn phân tích một truyện ngắn',
  recog: '“Viết bài văn phân tích truyện …” (truyện ngoài SGK cho kèm trong đề).',
  steps: ['MB: tác giả, tác phẩm, đánh giá chung.', 'TB: tóm tắt ngắn → chủ đề → nhân vật và chi tiết tiêu biểu → nghệ thuật (tình huống, ngôi kể, ngôn ngữ).', 'KB: khẳng định giá trị, cảm nghĩ.'],
  ex: [{ q: '<p>Nêu các luận điểm khi phân tích một truyện ngắn có tình huống bất ngờ.</p>', sol: '<ul><li>Tình huống truyện và ý nghĩa của nó.</li><li>Nhân vật bộc lộ phẩm chất qua tình huống.</li><li>Chi tiết đặc sắc, kết thúc bất ngờ và tác dụng.</li><li>Chủ đề, thông điệp.</li></ul>' }],
  pr: [{ q: 'Phần tóm tắt truyện trong bài phân tích nên dài bao nhiêu?', a: 'Ngắn gọn, khoảng 3–5 câu, chỉ để dẫn vào phần phân tích.' }] }
];
