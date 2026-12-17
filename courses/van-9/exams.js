// Đề luyện Ngữ văn theo cấu trúc đề tuyển sinh lớp 10 Hưng Yên: Đọc hiểu 4 điểm, Viết 6 điểm, 120 phút.
// Ngữ liệu đọc hiểu do Học Dễ Hiểu biên soạn; thơ trích từ tác phẩm cổ thuộc phạm vi công cộng.
const src = '<p class="muted" style="font-size:14px">(Ngữ liệu do Học Dễ Hiểu biên soạn để luyện tập)</p>';

export const exams = [
{
title: 'Đề luyện Văn Hưng Yên số 1', note: 'Văn bản nghị luận về sự nỗ lực của cây cỏ; phân tích 8 câu cuối “Kiều ở lầu Ngưng Bích”; nghị luận về ý chí vượt khó.',
items: [
{ label: 'Phần I. Đọc hiểu', pts: '4,0', q: `<p>Đọc văn bản sau và thực hiện các yêu cầu:</p>
<blockquote><p>Mỗi sáng đi học, tôi đi qua một bức tường cũ bên đường. Ở chân tường, giữa hai viên gạch nứt, có một khóm cỏ dại. Chẳng ai tưới, chẳng ai chăm, nó – cái khóm cỏ đến tên cũng chẳng ai buồn gọi – vẫn xanh lên sau mỗi trận mưa.</p>
<p>Có lần, người ta quét vôi lại bức tường, khóm cỏ bị nhổ sạch. Tôi tưởng thế là hết. Vậy mà chỉ vài tuần sau, từ đúng kẽ nứt ấy, mấy mầm xanh lại nhú lên, run rẩy nhưng kiên quyết.</p>
<p>Tôi nghĩ, có lẽ, sự sống không chọn nơi dễ dàng. Nó chỉ chọn những kẻ không chịu bỏ cuộc. Chúng ta cũng vậy. Có những lần cố gắng mà chưa được đền đáp, có những kì thi điểm không như mong đợi. Nhưng nếu khóm cỏ nhỏ bé kia còn biết mọc lại từ một kẽ gạch, thì con người – với trí óc và đôi bàn tay – có lí do gì để nằm yên sau một lần vấp ngã?</p></blockquote>${src}
<p><b>Câu 1</b> (0,5 điểm). Xác định phương thức biểu đạt chính của văn bản.</p>
<p><b>Câu 2</b> (0,5 điểm). Chỉ ra một thành phần biệt lập trong đoạn thứ nhất và gọi tên thành phần đó.</p>
<p><b>Câu 3</b> (1,0 điểm). Nêu tác dụng của biện pháp nhân hoá trong câu: “mấy mầm xanh lại nhú lên, run rẩy nhưng kiên quyết”.</p>
<p><b>Câu 4</b> (1,0 điểm). Em hiểu như thế nào về câu: “sự sống không chọn nơi dễ dàng. Nó chỉ chọn những kẻ không chịu bỏ cuộc”?</p>
<p><b>Câu 5</b> (1,0 điểm). Theo em, người đã nỗ lực nhưng chưa thành công nên làm gì? (Trả lời khoảng 5–7 dòng)</p>`,
  sol: `<p><b>Câu 1.</b> Nghị luận (kết hợp tự sự, miêu tả). (0,5đ)</p>
<p><b>Câu 2.</b> Thành phần phụ chú: “cái khóm cỏ đến tên cũng chẳng ai buồn gọi”. (0,5đ; chỉ đúng cụm từ 0,25đ, gọi đúng tên 0,25đ)</p>
<p><b>Câu 3.</b> Nhân hoá qua từ “run rẩy”, “kiên quyết” (vốn dùng cho người). Tác dụng: làm hình ảnh mầm cỏ sinh động, có hồn; nhấn mạnh sức sống mãnh liệt, ý chí không khuất phục dù yếu ớt; qua đó gửi gắm sự trân trọng nghị lực sống. (1,0đ)</p>
<p><b>Câu 4.</b> Sự sống không đến từ điều kiện thuận lợi mà thuộc về những ai bền bỉ, kiên trì. Hoàn cảnh khó khăn không quyết định tất cả; ý chí không bỏ cuộc mới là điều giúp ta tồn tại và vươn lên. (1,0đ)</p>
<p><b>Câu 5.</b> Gợi ý: bình tĩnh nhìn nhận nguyên nhân; không tự ti, không bỏ cuộc; điều chỉnh cách làm, học hỏi thêm; tiếp tục kiên trì như khóm cỏ mọc lại sau khi bị nhổ. Có liên hệ bản thân hợp lí. (1,0đ)</p>` },
{ label: 'Phần II. Câu 1', pts: '2,0', q: `<p>Viết đoạn văn (khoảng 200 chữ) phân tích tâm trạng của Thuý Kiều trong 8 câu thơ sau:</p>
<blockquote style="font-style:italic">Buồn trông cửa bể chiều hôm,<br>Thuyền ai thấp thoáng cánh buồm xa xa?<br>Buồn trông ngọn nước mới sa,<br>Hoa trôi man mác biết là về đâu?<br>Buồn trông nội cỏ rầu rầu,<br>Chân mây mặt đất một màu xanh xanh.<br>Buồn trông gió cuốn mặt duềnh,<br>Ầm ầm tiếng sóng kêu quanh ghế ngồi.</blockquote>
<p style="text-align:right">(Nguyễn Du, Truyện Kiều)</p>`,
  sol: `<p><b>Yêu cầu hình thức (0,25đ):</b> đúng một đoạn văn, khoảng 200 chữ.</p>
<p><b>Nội dung (1,5đ):</b> bút pháp tả cảnh ngụ tình; bốn cảnh – bốn nỗi buồn: (1) cánh buồm xa – nỗi nhớ nhà, khao khát trở về; (2) hoa trôi – thân phận trôi nổi, câu hỏi tu từ thể hiện lo âu; (3) nội cỏ rầu rầu, một màu xanh xanh – tương lai mờ mịt; (4) gió cuốn, sóng “ầm ầm” – nỗi sợ hãi lên đến đỉnh điểm. Điệp ngữ “Buồn trông” tạo nhịp điệu như những đợt sóng lòng; cảnh đi từ xa đến gần, từ nhạt đến đậm, từ tĩnh đến động.</p>
<p><b>Sáng tạo, chính tả (0,25đ).</b> Xem đoạn mẫu trong mục Dạng bài → “Đoạn văn phân tích một đoạn thơ”.</p>` },
{ label: 'Phần II. Câu 2', pts: '4,0', q: `<p>Từ văn bản ở Phần Đọc hiểu, hãy viết bài văn nghị luận (khoảng 500 chữ) trình bày suy nghĩ của em về ý chí vượt khó của học sinh hiện nay.</p>`,
  sol: `<p><b>Hình thức, bố cục ba phần (0,5đ).</b></p>
<ul><li><b>MB (0,5đ):</b> dẫn từ hình ảnh khóm cỏ mọc lại từ kẽ gạch, nêu vấn đề.</li>
<li><b>Giải thích (0,5đ):</b> ý chí vượt khó là tinh thần, nghị lực không khuất phục trước hoàn cảnh, trở ngại.</li>
<li><b>Bàn luận (1,5đ):</b> biểu hiện (học sinh nghèo vẫn học giỏi, bạn khuyết tật vươn lên, không nản khi điểm thấp); vai trò: giúp đạt mục tiêu, rèn bản lĩnh, truyền cảm hứng; dẫn chứng tiêu biểu, có thật.</li>
<li><b>Phản đề (0,5đ):</b> phê phán lối sống dựa dẫm, dễ bỏ cuộc, đổ lỗi hoàn cảnh.</li>
<li><b>Bài học, KB (0,5đ):</b> đặt mục tiêu, kiên trì từng ngày, biết nhờ giúp đỡ đúng lúc.</li></ul>` }
]},
{
title: 'Đề luyện Văn Hưng Yên số 2', note: 'Tản văn về cánh đồng lúa quê; đoạn văn về lòng biết ơn; nghị luận giải pháp cho việc học sinh nghiện mạng xã hội.',
items: [
{ label: 'Phần I. Đọc hiểu', pts: '4,0', q: `<p>Đọc văn bản sau và thực hiện các yêu cầu:</p>
<blockquote><p>Quê tôi ở vùng đồng bằng ven biển, nơi những cánh đồng lúa trải dài đến tận chân trời. Tháng năm, lúa chín vàng như ai trải tấm thảm khổng lồ dưới nắng. Gió từ biển thổi vào, cả cánh đồng gợn sóng, mùi thơm của lúa chín len vào từng ngõ xóm.</p>
<p>Những ngày ấy, làng thức dậy từ khi trời còn mờ sương. Tiếng gọi nhau í ới, tiếng máy gặt rì rầm, tiếng trẻ con cười giòn trên bờ ruộng. Mẹ tôi đội nón, áo bạc màu, lưng còng xuống cùng những bông lúa nặng hạt. Tôi hiểu, mỗi hạt gạo thơm trên mâm cơm nhà mình đều có giọt mồ hôi của mẹ.</p>
<p>Bây giờ đi học xa, mỗi lần ăn bát cơm trắng, tôi lại nhớ cánh đồng ấy. Hoá ra, quê hương không chỉ là nơi ta sinh ra, mà còn là nơi dạy ta biết quý từng hạt gạo, từng giọt mồ hôi.</p></blockquote>${src}
<p><b>Câu 1</b> (0,5 điểm). Xác định ngôi kể của văn bản.</p>
<p><b>Câu 2</b> (0,5 điểm). Tìm những âm thanh của làng quê vào ngày mùa được nhắc đến trong đoạn thứ hai.</p>
<p><b>Câu 3</b> (1,0 điểm). Chỉ ra và nêu tác dụng của biện pháp so sánh trong câu: “Tháng năm, lúa chín vàng như ai trải tấm thảm khổng lồ dưới nắng.”</p>
<p><b>Câu 4</b> (1,0 điểm). Xác định phép liên kết được dùng giữa hai câu: “Mẹ tôi đội nón, áo bạc màu… Tôi hiểu, mỗi hạt gạo thơm… đều có giọt mồ hôi của mẹ.”</p>
<p><b>Câu 5</b> (1,0 điểm). Câu kết của văn bản gợi cho em suy nghĩ gì về tình yêu quê hương?</p>`,
  sol: `<p><b>Câu 1.</b> Ngôi thứ nhất (người kể xưng “tôi”). (0,5đ)</p>
<p><b>Câu 2.</b> Tiếng gọi nhau í ới, tiếng máy gặt rì rầm, tiếng trẻ con cười giòn. (0,5đ)</p>
<p><b>Câu 3.</b> So sánh lúa chín vàng “như ai trải tấm thảm khổng lồ”. Tác dụng: gợi hình ảnh cánh đồng rộng lớn, rực rỡ, trù phú; thể hiện niềm tự hào, tình yêu của tác giả với quê hương. (1,0đ)</p>
<p><b>Câu 4.</b> Phép lặp: từ “mẹ” được lặp lại (“Mẹ tôi” – “của mẹ”). (1,0đ)</p>
<p><b>Câu 5.</b> Tình yêu quê hương gắn với những điều bình dị; biết ơn người lao động, trân trọng thành quả; dù đi xa vẫn nhớ về cội nguồn. (1,0đ)</p>` },
{ label: 'Phần II. Câu 1', pts: '2,0', q: `<p>Viết đoạn văn (khoảng 200 chữ) trình bày suy nghĩ của em về lòng biết ơn đối với người lao động.</p>`,
  sol: `<p>Giải thích lòng biết ơn → vì sao cần biết ơn người lao động (họ làm ra cơm ăn, áo mặc, đường đi…) → biểu hiện (trân trọng sản phẩm, không lãng phí, lễ phép với cô lao công, bác bảo vệ) → phê phán thói vô ơn, lãng phí → bài học. Đúng hình thức đoạn văn, khoảng 200 chữ.</p>` },
{ label: 'Phần II. Câu 2', pts: '4,0', q: `<p>Viết bài văn nghị luận (khoảng 500 chữ) đề xuất giải pháp cho tình trạng nhiều học sinh dành quá nhiều thời gian cho mạng xã hội.</p>`,
  sol: `<p>Xem dàn ý mẫu ở mục Dạng bài → “Bài văn nghị luận về một vấn đề cần giải quyết”. Trọng tâm là phần giải pháp (1,5đ): cụ thể, khả thi, chia theo bản thân – gia đình – nhà trường – xã hội; có phản bác ý kiến “cấm hẳn điện thoại”.</p>` }
]},
{
title: 'Đề luyện Văn Hưng Yên số 3', note: 'Truyện ngắn “Nồi cơm của bà”; đoạn văn phân tích nhân vật người bà; nghị luận về tinh thần tự học.',
items: [
{ label: 'Phần I. Đọc hiểu', pts: '4,0', q: `<p>Đọc truyện ngắn sau và thực hiện các yêu cầu:</p>
<blockquote><p><b>NỒI CƠM CỦA BÀ</b></p>
<p>Năm ấy Minh học lớp chín, ngày nào cũng học thêm đến tối mịt. Về đến nhà, cậu thường thấy trên bếp một nồi cơm nhỏ được ủ trong chiếc rổ tre, bên cạnh là bát canh rau đã nguội. Bà ngồi bên hiên, quạt nan phe phẩy.</p>
<p>– Sao bà không ăn trước đi? – Minh cằn nhằn. – Cháu đã bảo bà đừng đợi rồi mà.</p>
<p>Bà cười móm mém:</p>
<p>– Ăn một mình thì cơm nó nhạt lắm, cháu ạ.</p>
<p>Minh lắc đầu, ăn vội rồi lên phòng. Cậu nghĩ bà già nên hay nói chuyện vu vơ.</p>
<p>Mùa đông năm sau, bà ốm phải về ở với bác cả trên thành phố. Lần đầu tiên, Minh đi học về, mở nắp nồi thấy trống trơn. Cậu tự nấu cơm, ngồi ăn một mình bên mâm. Bát cơm trắng, nóng hổi, vậy mà sao nhạt thế.</p>
<p>Tối hôm ấy, Minh gọi điện cho bà. Cậu chỉ nói được một câu: “Bà ơi, cháu nhớ nồi cơm của bà”, rồi nghẹn lại.</p></blockquote>${src}
<p><b>Câu 1</b> (0,5 điểm). Xác định ngôi kể của truyện.</p>
<p><b>Câu 2</b> (0,5 điểm). Chỉ ra thành phần biệt lập trong câu: “Ăn một mình thì cơm nó nhạt lắm, cháu ạ.”</p>
<p><b>Câu 3</b> (1,0 điểm). Chi tiết “Bát cơm trắng, nóng hổi, vậy mà sao nhạt thế” có ý nghĩa gì?</p>
<p><b>Câu 4</b> (1,0 điểm). Nhận xét sự thay đổi trong suy nghĩ của nhân vật Minh.</p>
<p><b>Câu 5</b> (1,0 điểm). Thông điệp nào từ truyện có ý nghĩa nhất với em? Vì sao?</p>`,
  sol: `<p><b>Câu 1.</b> Ngôi thứ ba. (0,5đ)</p>
<p><b>Câu 2.</b> “cháu ạ” – thành phần gọi – đáp. (0,5đ)</p>
<p><b>Câu 3.</b> Cơm nóng nhưng “nhạt” vì thiếu bà, thiếu tình thân. Chi tiết cho thấy giá trị của bữa cơm nằm ở sự sum họp, yêu thương; Minh đã thấm thía lời bà. (1,0đ)</p>
<p><b>Câu 4.</b> Ban đầu Minh vô tâm, cho rằng bà nói “vu vơ”; khi bà đi xa, cậu nhận ra tình yêu thương lặng lẽ của bà, biết nhớ thương, hối tiếc. Sự thay đổi từ vô tâm đến thấu hiểu. (1,0đ)</p>
<p><b>Câu 5.</b> Gợi ý: hãy trân trọng người thân khi còn ở bên; quan tâm những điều nhỏ bé như bữa cơm gia đình. Lí giải hợp lí. (1,0đ)</p>` },
{ label: 'Phần II. Câu 1', pts: '2,0', q: `<p>Viết đoạn văn (khoảng 200 chữ) phân tích nhân vật người bà trong truyện “Nồi cơm của bà” ở Phần Đọc hiểu.</p>`,
  sol: `<p>Người bà giàu tình yêu thương, chu đáo (ủ cơm trong rổ tre, chờ cháu); nhẫn nại, bao dung (cười móm mém khi cháu cằn nhằn); câu nói giản dị mà sâu sắc “Ăn một mình thì cơm nó nhạt lắm”. Nghệ thuật: khắc hoạ qua chi tiết đời thường, lời thoại ngắn. Ý nghĩa: hình ảnh người bà Việt Nam tần tảo, là nơi giữ ấm tình thân.</p>` },
{ label: 'Phần II. Câu 2', pts: '4,0', q: `<p>Viết bài văn nghị luận (khoảng 500 chữ) bàn về tinh thần tự học của học sinh.</p>`,
  sol: `<ul><li><b>Giải thích:</b> tự học là chủ động tìm tòi, ôn luyện, không phụ thuộc hoàn toàn vào người dạy.</li>
<li><b>Vai trò:</b> hiểu sâu, nhớ lâu; rèn tính độc lập, kỉ luật; là kĩ năng cần cho cả đời.</li>
<li><b>Dẫn chứng:</b> tấm gương tự học thành tài; học sinh tự ôn theo kế hoạch đạt kết quả cao.</li>
<li><b>Phản đề:</b> học thụ động, chỉ chép giải, lệ thuộc học thêm.</li>
<li><b>Giải pháp, bài học:</b> lập kế hoạch, đặt mục tiêu nhỏ, dùng tài liệu và công nghệ đúng cách.</li></ul>` }
]},
{
title: 'Đề luyện Văn Hưng Yên số 4', note: 'Văn bản thông tin về rác thải nhựa; đoạn văn cảm nhận ca dao “Công cha như núi Thái Sơn”; nghị luận bảo vệ môi trường từ việc nhỏ.',
items: [
{ label: 'Phần I. Đọc hiểu', pts: '4,0', q: `<p>Đọc văn bản sau và thực hiện các yêu cầu:</p>
<blockquote><p><b>VÌ SAO NÊN NÓI “KHÔNG” VỚI TÚI NI LÔNG?</b></p>
<p>Túi ni lông tiện lợi, rẻ và có mặt ở khắp nơi: chợ, cửa hàng, quán ăn. Tuy nhiên, phần lớn túi ni lông được làm từ nhựa có nguồn gốc dầu mỏ, phải mất hàng trăm năm mới phân huỷ trong tự nhiên.</p>
<p>Khi bị chôn lấp, túi ni lông cản trở sự phát triển của cây trồng, làm đất kém màu mỡ. Khi bị vứt xuống sông, biển, chúng trở thành “cái bẫy” với cá, rùa và chim biển. Khi bị đốt, chúng tạo ra khói độc hại cho sức khoẻ con người. Đáng lo hơn, nhựa vỡ thành những hạt rất nhỏ, đi vào nguồn nước và chuỗi thức ăn.</p>
<p>Giải pháp không quá khó: mang theo túi vải khi đi chợ, dùng hộp đựng thức ăn nhiều lần, từ chối ống hút nhựa, phân loại rác tại nhà. Mỗi việc nhỏ, nếu nhiều người cùng làm, sẽ tạo nên thay đổi lớn.</p></blockquote>${src}
<p><b>Câu 1</b> (0,5 điểm). Văn bản trên thuộc kiểu văn bản nào?</p>
<p><b>Câu 2</b> (0,5 điểm). Theo văn bản, túi ni lông gây hại như thế nào khi bị đốt?</p>
<p><b>Câu 3</b> (1,0 điểm). Văn bản trình bày thông tin theo cách nào? Tác dụng?</p>
<p><b>Câu 4</b> (1,0 điểm). Vì sao tác giả đặt từ “cái bẫy” trong dấu ngoặc kép?</p>
<p><b>Câu 5</b> (1,0 điểm). Nêu hai việc làm cụ thể em có thể thực hiện để giảm rác thải nhựa.</p>`,
  sol: `<p><b>Câu 1.</b> Văn bản thông tin. (0,5đ)</p>
<p><b>Câu 2.</b> Tạo ra khói độc hại cho sức khoẻ con người. (0,5đ)</p>
<p><b>Câu 3.</b> Theo quan hệ nguyên nhân – hậu quả – giải pháp; tác dụng: mạch lạc, dễ hiểu, thuyết phục người đọc thay đổi hành vi. (1,0đ)</p>
<p><b>Câu 4.</b> Dấu ngoặc kép đánh dấu từ ngữ dùng với nghĩa đặc biệt (ẩn dụ): túi ni lông giống cái bẫy làm sinh vật biển mắc kẹt, ăn phải mà chết; nhấn mạnh tác hại. (1,0đ)</p>
<p><b>Câu 5.</b> Ví dụ: dùng bình nước cá nhân thay chai nhựa; mang túi vải khi đi chợ cùng mẹ; phân loại rác. (1,0đ)</p>` },
{ label: 'Phần II. Câu 1', pts: '2,0', q: `<p>Viết đoạn văn (khoảng 200 chữ) trình bày cảm nhận của em về bài ca dao:</p>
<blockquote style="font-style:italic">Công cha như núi Thái Sơn,<br>Nghĩa mẹ như nước trong nguồn chảy ra.<br>Một lòng thờ mẹ kính cha,<br>Cho tròn chữ hiếu mới là đạo con.</blockquote>`,
  sol: `<p>Thể lục bát, giọng tâm tình; so sánh “công cha” với “núi Thái Sơn” (to lớn, vững chãi), “nghĩa mẹ” với “nước trong nguồn” (dạt dào, bất tận); hai câu sau là lời khuyên: hiếu thảo, kính trọng cha mẹ là đạo làm con. Liên hệ bổn phận của bản thân.</p>` },
{ label: 'Phần II. Câu 2', pts: '4,0', q: `<p>Viết bài văn nghị luận (khoảng 500 chữ) với chủ đề: “Bảo vệ môi trường bắt đầu từ những việc nhỏ”.</p>`,
  sol: `<ul><li><b>MB:</b> nêu vấn đề, dẫn từ văn bản đọc hiểu.</li>
<li><b>Giải thích:</b> “việc nhỏ” là những hành động thường ngày ai cũng làm được.</li>
<li><b>Vì sao bắt đầu từ việc nhỏ:</b> dễ thực hiện, tạo thói quen, sức lan toả khi nhiều người cùng làm.</li>
<li><b>Biểu hiện, dẫn chứng:</b> phong trào “chủ nhật xanh”, đổi rác lấy cây, dùng túi vải.</li>
<li><b>Phản đề:</b> suy nghĩ “một mình mình thì không thay đổi được gì”.</li>
<li><b>KB:</b> cam kết hành động của bản thân.</li></ul>` }
]}
];
