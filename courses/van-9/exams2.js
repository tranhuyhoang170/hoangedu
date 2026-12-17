// Đề luyện Văn Hưng Yên số 5–8. Ngữ liệu do Học Dễ Hiểu biên soạn hoặc trích tác phẩm cổ (phạm vi công cộng).
const src = '<p class="muted" style="font-size:14px">(Ngữ liệu do Học Dễ Hiểu biên soạn để luyện tập)</p>';

export const exams2 = [
{
title: 'Đề luyện Văn Hưng Yên số 5', note: 'Văn bản nghị luận về đọc sách; phân tích hai câu cuối “Kiều ở lầu Ngưng Bích”; giải pháp giảm áp lực học tập.',
items: [
{ label: 'Phần I. Đọc hiểu', pts: '4,0', q: `<p>Đọc văn bản sau và thực hiện các yêu cầu:</p>
<blockquote><p>Có người nói: thời nay đã có mạng, cần gì đọc sách. Quả thật, chỉ cần vài giây, ta có thể tìm thấy hàng nghìn thông tin. Nhưng thông tin không phải là hiểu biết. Một đoạn video ngắn cho ta biết “điều gì đã xảy ra”; một cuốn sách hay giúp ta hiểu “vì sao nó xảy ra” và “ta nên sống thế nào”.</p>
<p>Đọc sách là một cuộc trò chuyện chậm rãi. Khi đọc, ta phải dừng lại, suy ngẫm, tưởng tượng. Chính sự chậm rãi ấy – thứ ngày càng hiếm hoi trong cuộc sống vội vã – rèn cho ta sự tập trung và chiều sâu suy nghĩ.</p>
<p>Không ai bắt bạn phải đọc thật nhiều. Chỉ cần mỗi ngày mười lăm phút, trước khi ngủ, hãy cất điện thoại và mở một trang sách. Một năm sau, bạn sẽ ngạc nhiên vì mình đã đi được một quãng đường dài.</p></blockquote>${src}
<p><b>Câu 1</b> (0,5 điểm). Xác định luận đề của văn bản.</p>
<p><b>Câu 2</b> (0,5 điểm). Chỉ ra thành phần biệt lập trong câu: “Chính sự chậm rãi ấy – thứ ngày càng hiếm hoi trong cuộc sống vội vã – rèn cho ta sự tập trung và chiều sâu suy nghĩ.”</p>
<p><b>Câu 3</b> (1,0 điểm). Theo tác giả, thông tin trên mạng và sách khác nhau như thế nào?</p>
<p><b>Câu 4</b> (1,0 điểm). Nhận xét cách tác giả mở đầu văn bản bằng một ý kiến trái chiều.</p>
<p><b>Câu 5</b> (1,0 điểm). Em có đồng tình với lời khuyên “mỗi ngày mười lăm phút… mở một trang sách” không? Vì sao?</p>`,
  sol: `<p><b>Câu 1.</b> Luận đề: đọc sách vẫn cần thiết trong thời đại mạng internet vì giúp ta hiểu sâu và sống tốt hơn. (0,5đ)</p>
<p><b>Câu 2.</b> Thành phần phụ chú: “thứ ngày càng hiếm hoi trong cuộc sống vội vã”. (0,5đ)</p>
<p><b>Câu 3.</b> Thông tin trên mạng nhanh, nhiều nhưng chỉ cho biết “điều gì đã xảy ra”; sách giúp hiểu “vì sao” và “nên sống thế nào”, rèn sự tập trung, chiều sâu suy nghĩ. (1,0đ)</p>
<p><b>Câu 4.</b> Nêu ý kiến trái chiều rồi phản bác giúp văn bản gần gũi, khách quan, tạo đối thoại với người đọc, làm lập luận thuyết phục hơn. (1,0đ)</p>
<p><b>Câu 5.</b> Nêu rõ quan điểm và 2 lí do: lời khuyên vừa sức, dễ thực hiện; thói quen nhỏ đều đặn tạo thay đổi lớn; giúp ngủ ngon hơn khi rời điện thoại… (1,0đ)</p>` },
{ label: 'Phần II. Câu 1', pts: '2,0', q: `<p>Viết đoạn văn (khoảng 200 chữ) phân tích hai câu thơ:</p>
<blockquote style="font-style:italic">Buồn trông gió cuốn mặt duềnh,<br>Ầm ầm tiếng sóng kêu quanh ghế ngồi.</blockquote><p style="text-align:right">(Nguyễn Du, Truyện Kiều)</p>`,
  sol: `<p>Hình thức đoạn văn (0,25đ). Nội dung (1,5đ): cảnh dữ dội – “gió cuốn”, “mặt duềnh” (mặt nước dâng cao), từ láy tượng thanh “ầm ầm”, “tiếng sóng kêu quanh ghế ngồi”: sóng như vây quanh, đe doạ; tâm trạng hoảng sợ, dự cảm giông tố cuộc đời sắp ập đến (Kiều mắc lừa Sở Khanh, rơi vào lầu xanh). Đây là đỉnh điểm của nỗi buồn trong 8 câu cuối; điệp ngữ “Buồn trông”, cảnh từ tĩnh sang động. Đánh giá bút pháp tả cảnh ngụ tình. Sáng tạo, chính tả (0,25đ).</p>` },
{ label: 'Phần II. Câu 2', pts: '4,0', q: '<p>Viết bài văn nghị luận (khoảng 500 chữ) đề xuất giải pháp giúp học sinh lớp 9 giảm áp lực trong mùa thi vào lớp 10.</p>',
  sol: `<ul><li><b>MB:</b> mùa thi vào 10 – áp lực từ kì vọng, khối lượng ôn tập.</li>
<li><b>Thực trạng, biểu hiện:</b> mất ngủ, lo âu, học dồn, so sánh với bạn bè.</li>
<li><b>Nguyên nhân:</b> kì vọng gia đình, tâm lí “đỗ trường điểm”, chưa có kế hoạch ôn tập, thiếu nghỉ ngơi.</li>
<li><b>Giải pháp (trọng tâm):</b> bản thân lập kế hoạch ôn theo tuần, ngủ đủ, vận động, chia sẻ cảm xúc; gia đình đặt kì vọng phù hợp, động viên; nhà trường tư vấn chọn trường, tổ chức thi thử giảm bỡ ngỡ.</li>
<li><b>Phản đề:</b> “áp lực là động lực” – chỉ đúng khi áp lực vừa phải.</li>
<li><b>KB:</b> bình tĩnh, tự tin, mỗi con đường đều có cơ hội.</li></ul>` }
]},
{
title: 'Đề luyện Văn Hưng Yên số 6', note: 'Truyện ngắn “Chiếc xe đạp cũ”; đoạn văn phân tích nhân vật người cha; nghị luận về lòng biết ơn cha mẹ.',
items: [
{ label: 'Phần I. Đọc hiểu', pts: '4,0', q: `<p>Đọc truyện ngắn sau và thực hiện các yêu cầu:</p>
<blockquote><p><b>CHIẾC XE ĐẠP CŨ</b></p>
<p>Ngày Hùng đỗ vào lớp mười, cả lớp nhiều bạn được bố mẹ mua xe đạp điện. Hùng chỉ có chiếc xe đạp cũ của bố, sơn đã tróc, yên xe vá chằng vá đụp. Cậu ngại, sáng nào cũng dắt xe đi thật sớm để không ai nhìn thấy.</p>
<p>Một tối, Hùng thấy bố ngồi ngoài sân, cặm cụi lau từng nan hoa. Bố thay xích mới, quấn lại tay lái bằng băng dính xanh – màu Hùng thích nhất. Thấy con, bố cười:</p>
<p>– Xe cũ nhưng còn chắc lắm. Năm xưa bố đạp nó đi làm thuê khắp mấy xã, nuôi con đến giờ đấy.</p>
<p>Hùng đứng lặng. Cậu nhìn đôi bàn tay chai sạn của bố đen nhẻm dầu mỡ, rồi nhìn chiếc xe bỗng như sáng lên dưới ánh đèn.</p>
<p>Sáng hôm sau, Hùng không đi sớm nữa. Cậu đạp xe chầm chậm qua cổng trường, lưng thẳng, lòng nhẹ tênh.</p></blockquote>${src}
<p><b>Câu 1</b> (0,5 điểm). Xác định ngôi kể của truyện.</p>
<p><b>Câu 2</b> (0,5 điểm). Tìm những chi tiết miêu tả chiếc xe đạp cũ ở đoạn đầu.</p>
<p><b>Câu 3</b> (1,0 điểm). Vì sao lúc đầu Hùng “dắt xe đi thật sớm”?</p>
<p><b>Câu 4</b> (1,0 điểm). Nêu ý nghĩa của chi tiết “chiếc xe bỗng như sáng lên dưới ánh đèn”.</p>
<p><b>Câu 5</b> (1,0 điểm). Từ câu chuyện, em rút ra bài học gì về cách nhìn nhận giá trị của đồ vật và con người?</p>`,
  sol: `<p><b>Câu 1.</b> Ngôi thứ ba. (0,5đ)</p>
<p><b>Câu 2.</b> “sơn đã tróc”, “yên xe vá chằng vá đụp”. (0,5đ)</p>
<p><b>Câu 3.</b> Vì Hùng ngại, tự ti khi so sánh xe cũ của mình với xe đạp điện của bạn bè. (1,0đ)</p>
<p><b>Câu 4.</b> Chiếc xe không đổi, nhưng cách nhìn của Hùng đã đổi: cậu nhận ra chiếc xe chứa đựng mồ hôi, tình yêu thương và sự hi sinh của bố. Chi tiết đánh dấu sự thức tỉnh, trưởng thành của nhân vật. (1,0đ)</p>
<p><b>Câu 5.</b> Giá trị của đồ vật nằm ở tình cảm, kỉ niệm, công sức gắn với nó, không ở vẻ ngoài hay giá tiền; không nên tự ti hay đánh giá người khác qua vật chất; biết trân trọng sự hi sinh của cha mẹ. (1,0đ)</p>` },
{ label: 'Phần II. Câu 1', pts: '2,0', q: '<p>Viết đoạn văn (khoảng 200 chữ) phân tích nhân vật người bố trong truyện “Chiếc xe đạp cũ”.</p>',
  sol: '<p>Người bố tần tảo, vất vả (đạp xe đi làm thuê khắp mấy xã, bàn tay chai sạn đen dầu mỡ); thương con, tinh tế (lặng lẽ sửa xe, quấn tay lái màu con thích); lạc quan, tự hào về chiếc xe – kỉ vật của một đời lao động. Nghệ thuật: khắc hoạ qua hành động, lời nói ngắn, chi tiết đôi bàn tay. Ý nghĩa: hình ảnh người cha thầm lặng, tình phụ tử sâu sắc.</p>' },
{ label: 'Phần II. Câu 2', pts: '4,0', q: '<p>Viết bài văn nghị luận (khoảng 500 chữ) trình bày suy nghĩ của em về lòng biết ơn cha mẹ của người trẻ hôm nay.</p>',
  sol: `<ul><li><b>Giải thích:</b> biết ơn cha mẹ là ghi nhớ, trân trọng công sinh thành, nuôi dưỡng và đền đáp bằng hành động.</li>
<li><b>Vì sao cần biết ơn:</b> cha mẹ hi sinh thầm lặng (dẫn chứng từ truyện “Chiếc xe đạp cũ”, ca dao “Công cha như núi Thái Sơn”).</li>
<li><b>Biểu hiện:</b> lễ phép, học tốt, phụ giúp việc nhà, quan tâm sức khoẻ cha mẹ, không đòi hỏi vật chất quá khả năng gia đình.</li>
<li><b>Phản đề:</b> một bộ phận vô tâm, so bì, coi sự hi sinh của cha mẹ là đương nhiên.</li>
<li><b>Bài học:</b> những việc làm cụ thể mỗi ngày.</li></ul>` }
]},
{
title: 'Đề luyện Văn Hưng Yên số 7', note: 'Thơ tám chữ “Mùa gặt quê mình”; đoạn văn cảm nhận khổ thơ; nghị luận về gìn giữ nghệ thuật truyền thống (chèo).',
items: [
{ label: 'Phần I. Đọc hiểu', pts: '4,0', q: `<p>Đọc bài thơ sau và thực hiện các yêu cầu:</p>
<blockquote style="font-style:italic"><b style="font-style:normal">MÙA GẶT QUÊ MÌNH</b><br>
Tháng năm về đồng làng vàng óng ả<br>Gió nồm nam thơm ngát lúa đầu mùa<br>Cha gánh nắng qua bờ đê nghiêng ngả<br>Mẹ cười giòn trong tiếng máy gặt đưa<br><br>
Sân gạch đỏ rải hạt vàng như mật<br>Rơm phơi khô thơm cả giấc mơ trưa<br>Con đi xa mang theo mùi đồng đất<br>Để nhớ thương hoài một tháng năm xưa</blockquote>${src}
<p><b>Câu 1</b> (0,5 điểm). Xác định thể thơ của bài thơ.</p>
<p><b>Câu 2</b> (0,5 điểm). Tìm những hình ảnh gắn với mùa gặt trong khổ thơ thứ nhất.</p>
<p><b>Câu 3</b> (1,0 điểm). Nêu tác dụng của biện pháp ẩn dụ chuyển đổi cảm giác trong câu “Cha gánh nắng qua bờ đê nghiêng ngả”.</p>
<p><b>Câu 4</b> (1,0 điểm). Mạch cảm xúc của bài thơ vận động như thế nào?</p>
<p><b>Câu 5</b> (1,0 điểm). Từ bài thơ, em hãy nêu suy nghĩ về tình cảm của mỗi người với quê hương (5–7 dòng).</p>`,
  sol: `<p><b>Câu 1.</b> Thơ tám chữ (mỗi dòng 8 chữ). (0,5đ)</p>
<p><b>Câu 2.</b> Đồng làng vàng óng ả, gió nồm nam thơm lúa, cha gánh nắng qua bờ đê, tiếng máy gặt. (0,5đ)</p>
<p><b>Câu 3.</b> “Gánh nắng”: nắng (cảm nhận bằng thị giác, xúc giác) được “gánh” như vật có trọng lượng. Tác dụng: gợi sự vất vả, nhọc nhằn của người cha dưới nắng mùa gặt; câu thơ giàu hình ảnh, thể hiện sự thấu hiểu, biết ơn của người con. (1,0đ)</p>
<p><b>Câu 4.</b> Từ niềm vui, tự hào trước cảnh mùa gặt (khổ 1, nửa đầu khổ 2) chuyển sang nỗi nhớ thương quê khi con đi xa (hai dòng cuối). (1,0đ)</p>
<p><b>Câu 5.</b> Quê hương là nơi nuôi dưỡng tâm hồn; dù đi xa vẫn nhớ; cần trân trọng, góp sức xây dựng quê hương. (1,0đ)</p>` },
{ label: 'Phần II. Câu 1', pts: '2,0', q: '<p>Viết đoạn văn (khoảng 200 chữ) cảm nhận khổ thơ thứ hai của bài thơ “Mùa gặt quê mình”.</p>',
  sol: '<p>So sánh “hạt vàng như mật” – thóc quý, ngọt ngào thành quả lao động; “rơm phơi khô thơm cả giấc mơ trưa” – chuyển đổi cảm giác, mùi rơm thấm vào kí ức tuổi thơ; hai dòng cuối: con đi xa vẫn “mang theo mùi đồng đất”, nỗi “thương hoài” – tình quê bền chặt. Thể thơ tám chữ, vần “mật – đất”, “trưa – xưa”, giọng tha thiết.</p>' },
{ label: 'Phần II. Câu 2', pts: '4,0', q: '<p>Quê hương Hưng Yên – Thái Bình là cái nôi của nghệ thuật chèo. Viết bài văn nghị luận (khoảng 500 chữ) bàn về trách nhiệm của người trẻ trong việc gìn giữ nghệ thuật truyền thống.</p>',
  sol: `<ul><li><b>MB:</b> giới thiệu chèo, nghệ thuật truyền thống – di sản văn hoá của quê hương.</li>
<li><b>Giải thích, vai trò:</b> nghệ thuật truyền thống lưu giữ tâm hồn, đạo lí, bản sắc dân tộc.</li>
<li><b>Thực trạng:</b> nhiều bạn trẻ ít quan tâm, chuộng văn hoá giải trí hiện đại; khán giả chèo thưa dần.</li>
<li><b>Trách nhiệm, giải pháp:</b> tìm hiểu, xem biểu diễn, tham gia câu lạc bộ ở trường; giới thiệu di sản qua mạng xã hội; kết hợp truyền thống với cách thể hiện mới.</li>
<li><b>Phản đề:</b> ý kiến “nghệ thuật cũ lỗi thời” – phản bác.</li>
<li><b>KB:</b> giữ gìn di sản là giữ gìn chính mình.</li></ul>` }
]},
{
title: 'Đề luyện Văn Hưng Yên số 8', note: 'Văn bản thông tin về thói quen dùng điện thoại; đoạn văn về sự tập trung; bài văn về dùng mạng xã hội thông minh.',
items: [
{ label: 'Phần I. Đọc hiểu', pts: '4,0', q: `<p>Đọc văn bản sau và thực hiện các yêu cầu:</p>
<blockquote><p><b>BẠN CÓ ĐANG “NGHIỆN” ĐIỆN THOẠI?</b></p>
<p>Hãy thử tự kiểm tra: bạn có cầm điện thoại ngay khi vừa thức dậy? Bạn có cảm thấy bồn chồn khi không có điện thoại bên cạnh? Bạn có lướt mạng đến khuya dù biết sáng mai phải dậy sớm? Nếu câu trả lời là “có” cho cả ba câu hỏi, có lẽ bạn đang phụ thuộc vào điện thoại.</p>
<p>Các chuyên gia cho rằng ánh sáng xanh từ màn hình làm giảm chất lượng giấc ngủ, còn những thông báo liên tục khiến não bộ khó tập trung lâu vào một việc.</p>
<p>Một số cách đơn giản: tắt thông báo không cần thiết; đặt điện thoại ngoài phòng ngủ; dùng chế độ hẹn giờ; dành thời gian cho thể thao và trò chuyện trực tiếp.</p></blockquote>${src}
<p><b>Câu 1</b> (0,5 điểm). Văn bản trên thuộc loại văn bản nào?</p>
<p><b>Câu 2</b> (0,5 điểm). Chỉ ra thành phần tình thái trong đoạn văn thứ nhất.</p>
<p><b>Câu 3</b> (1,0 điểm). Nhận xét tác dụng của việc mở đầu văn bản bằng ba câu hỏi.</p>
<p><b>Câu 4</b> (1,0 điểm). Theo văn bản, điện thoại ảnh hưởng thế nào đến giấc ngủ và sự tập trung?</p>
<p><b>Câu 5</b> (1,0 điểm). Trong các cách được nêu, em thấy cách nào phù hợp nhất với bản thân? Vì sao?</p>`,
  sol: `<p><b>Câu 1.</b> Văn bản thông tin. (0,5đ)</p>
<p><b>Câu 2.</b> “có lẽ” – thành phần tình thái. (0,5đ)</p>
<p><b>Câu 3.</b> Các câu hỏi giúp người đọc tự liên hệ, tự kiểm tra; tạo sự gần gũi, thu hút; dẫn dắt tự nhiên vào vấn đề. (1,0đ)</p>
<p><b>Câu 4.</b> Ánh sáng xanh làm giảm chất lượng giấc ngủ; thông báo liên tục khiến não khó tập trung lâu. (1,0đ)</p>
<p><b>Câu 5.</b> Chọn một cách và lí giải hợp lí, gắn với thói quen của bản thân. (1,0đ)</p>` },
{ label: 'Phần II. Câu 1', pts: '2,0', q: '<p>Viết đoạn văn (khoảng 200 chữ) bàn về vai trò của sự tập trung trong học tập.</p>',
  sol: '<p>Giải thích tập trung; vai trò: hiểu bài nhanh, nhớ lâu, tiết kiệm thời gian, kết quả cao; dẫn chứng: học 30 phút tập trung hiệu quả hơn 2 giờ vừa học vừa lướt mạng; phê phán thói quen vừa học vừa dùng điện thoại; cách rèn luyện: học theo khung giờ, tắt thông báo, nghỉ ngắn xen kẽ.</p>' },
{ label: 'Phần II. Câu 2', pts: '4,0', q: '<p>Viết bài văn nghị luận (khoảng 500 chữ) với chủ đề: “Người trẻ cần sử dụng mạng xã hội một cách thông minh.”</p>',
  sol: `<ul><li><b>Giải thích:</b> dùng thông minh là dùng có mục đích, có giới hạn, biết chọn lọc và bảo vệ bản thân.</li>
<li><b>Lợi ích khi dùng đúng:</b> học tập, kết nối, lan toả điều tốt (dẫn chứng: các nhóm học tập, chiến dịch thiện nguyện).</li>
<li><b>Tác hại khi lạm dụng:</b> mất thời gian, tin giả, bắt nạt trên mạng, lộ thông tin cá nhân.</li>
<li><b>Giải pháp:</b> đặt giới hạn thời gian, kiểm chứng thông tin, bảo mật tài khoản, ứng xử văn minh.</li>
<li><b>KB:</b> làm chủ công nghệ.</li></ul>` }
]}
];
