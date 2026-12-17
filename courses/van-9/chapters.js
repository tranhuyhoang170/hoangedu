// Kiến thức trọng tâm Ngữ văn 9 (chương trình GDPT 2018) cho kỳ thi vào 10.
export const chapters = [
{ id: 'cau-truc-de', group: 'Chiến lược thi', icon: '⏱', title: 'Cấu trúc đề Văn Hưng Yên và cách chia thời gian',
  sum: 'Đề tự luận 120 phút: Đọc hiểu 4 điểm, Viết 6 điểm. Biết đề hỏi gì là đã nắm được một nửa số điểm.',
  body: `
<div class="box"><b>Đề Ngữ văn vào 10 Hưng Yên (năm 2026)</b>Tự luận, 120 phút, thang 10 điểm, gồm 2 phần:
<ul><li><b>Phần I. Đọc hiểu (4,0 điểm):</b> một văn bản ngoài sách giáo khoa (năm 2026 là văn bản nghị luận) và khoảng 5 câu hỏi từ nhận biết đến vận dụng, trong đó có câu hỏi tiếng Việt (ví dụ: thành phần biệt lập).</li>
<li><b>Phần II. Viết (6,0 điểm):</b> một đoạn văn (khoảng 200 chữ) và một bài văn nghị luận (khoảng 400–600 chữ).</li></ul></div>
<h3>Chia thời gian 120 phút</h3>
<table><tr><th>Việc</th><th>Thời gian</th></tr>
<tr><td>Đọc kĩ toàn bộ đề, gạch chân từ khoá</td><td>5 phút</td></tr>
<tr><td>Phần I – Đọc hiểu</td><td>25 phút</td></tr>
<tr><td>Câu đoạn văn 200 chữ</td><td>25 phút</td></tr>
<tr><td>Bài văn nghị luận (lập dàn ý 5 phút)</td><td>55 phút</td></tr>
<tr><td>Đọc lại, sửa chính tả</td><td>10 phút</td></tr></table>
<div class="box tip"><b>Mẹo lấy điểm</b>Làm câu dễ trước. Ở Phần I, trả lời đúng trọng tâm, đủ ý là được, không cần viết dài. Phần II là phần nhiều điểm nhất, đừng để thiếu thời gian.</div>
<div class="box warn"><b>Lỗi mất điểm phổ biến</b><ul><li>Đoạn văn viết thành nhiều đoạn, hoặc dài gấp đôi yêu cầu.</li><li>Bài văn thiếu mở bài hoặc kết bài, không có dẫn chứng.</li><li>Lạc đề: đề hỏi “giải pháp” mà chỉ nêu “thực trạng”.</li><li>Sai chính tả, viết tắt, gạch xoá nhiều.</li></ul></div>`,
  pr: [{ q: 'Phần nào trong đề có nhiều điểm nhất và em nên dành khoảng bao nhiêu phút cho nó?', a: 'Bài văn nghị luận (4 điểm), nên dành khoảng 55 phút, trong đó 5 phút lập dàn ý.' }] },

{ id: 'thanh-phan-biet-lap', group: 'Tiếng Việt', icon: '( )', title: 'Thành phần biệt lập',
  sum: 'Bốn thành phần không tham gia nòng cốt câu: tình thái, cảm thán, gọi – đáp, phụ chú. Đề Hưng Yên 2026 đã hỏi phần này.',
  body: `
<p>Thành phần biệt lập là bộ phận <b>không tham gia vào việc diễn đạt nghĩa sự việc</b> của câu. Bỏ đi thì câu vẫn đủ nghĩa cơ bản.</p>
<table><tr><th>Thành phần</th><th>Tác dụng</th><th>Ví dụ</th></tr>
<tr><td><b>Tình thái</b></td><td>Thể hiện cách nhìn, mức độ tin cậy của người nói</td><td><i>Chắc chắn</i>, ngày mai trời sẽ nắng. / <i>Có lẽ</i> bạn ấy đã về.</td></tr>
<tr><td><b>Cảm thán</b></td><td>Bộc lộ cảm xúc (vui, buồn, ngạc nhiên…)</td><td><i>Ôi</i>, quê hương đẹp quá! / <i>Chao ôi</i>, bắt gặp một người như anh ta là một cơ hội hãn hữu.</td></tr>
<tr><td><b>Gọi – đáp</b></td><td>Tạo lập hoặc duy trì quan hệ giao tiếp</td><td><i>Này</i>, cậu có đi không? / <i>Vâng</i>, cháu biết rồi ạ.</td></tr>
<tr><td><b>Phụ chú</b></td><td>Bổ sung, giải thích thêm cho một bộ phận của câu</td><td>Lan – <i>lớp trưởng lớp tôi</i> – học rất giỏi. / Những cây cỏ dại, <i>đến cái tên cũng chẳng ai nhớ</i>, vẫn xanh tốt.</td></tr></table>
<div class="box tip"><b>Cách nhận ra phụ chú</b>Thường nằm giữa hai dấu gạch ngang, hai dấu phẩy, trong dấu ngoặc đơn, hoặc sau dấu hai chấm. Thử bỏ đi: câu vẫn đúng ngữ pháp.</div>
<div class="box"><b>Mẫu trả lời trong đề thi</b>“Thành phần biệt lập phụ chú: <i>…(chép đúng cụm từ)…</i>. Tác dụng: giải thích, bổ sung thông tin về <i>…</i>, giúp người đọc hiểu rõ hơn <i>…</i>.”</div>`,
  pr: [
    { q: 'Chỉ ra và gọi tên thành phần biệt lập: “Hình như, mùa thu đã về trên những hàng cây.”', a: '“Hình như” – thành phần tình thái (thể hiện sự phỏng đoán, chưa chắc chắn).' },
    { q: 'Chỉ ra và gọi tên thành phần biệt lập: “Bà tôi – người cả đời gắn với ruộng đồng – chưa bao giờ than mệt.”', a: '“người cả đời gắn với ruộng đồng” – thành phần phụ chú, giải thích thêm về “bà tôi”.' }] },

{ id: 'bien-phap-tu-tu', group: 'Tiếng Việt', icon: '✦', title: 'Biện pháp tu từ và cách phân tích tác dụng',
  sum: 'So sánh, ẩn dụ, hoán dụ, nhân hoá, điệp ngữ, liệt kê, nói quá, nói giảm, chơi chữ, câu hỏi tu từ – và công thức trả lời 3 bước.',
  body: `
<table><tr><th>Biện pháp</th><th>Dấu hiệu</th><th>Ví dụ</th></tr>
<tr><td>So sánh</td><td>như, là, tựa, bao nhiêu… bấy nhiêu</td><td>Công cha như núi Thái Sơn (ca dao)</td></tr>
<tr><td>Ẩn dụ</td><td>gọi tên sự vật này bằng tên sự vật khác có nét <b>giống nhau</b></td><td>Thuyền về có nhớ bến chăng (thuyền – người đi, bến – người ở)</td></tr>
<tr><td>Hoán dụ</td><td>gọi tên bằng sự vật có quan hệ <b>gần gũi</b> (bộ phận – toàn thể…)</td><td>Bàn tay ta làm nên tất cả</td></tr>
<tr><td>Nhân hoá</td><td>dùng từ chỉ người cho vật</td><td>Hàng tre <i>thì thầm</i> trong gió</td></tr>
<tr><td>Điệp ngữ / điệp cấu trúc</td><td>lặp lại từ, cụm từ, kiểu câu</td><td><i>Buồn trông</i> cửa bể chiều hôm… <i>Buồn trông</i> ngọn nước mới sa (Nguyễn Du)</td></tr>
<tr><td>Liệt kê</td><td>kể ra nhiều sự vật, hành động cùng loại</td><td>Lúa, ngô, khoai, sắn đều tốt</td></tr>
<tr><td>Nói quá</td><td>phóng đại mức độ</td><td>Mồ hôi thánh thót như mưa ruộng cày</td></tr>
<tr><td>Nói giảm, nói tránh</td><td>diễn đạt tế nhị, giảm đau buồn</td><td>Bác đã <i>đi</i> rồi sao, Bác ơi!</td></tr>
<tr><td>Chơi chữ</td><td>dùng từ đồng âm, gần âm, nhiều nghĩa…</td><td>Bà già đi chợ Cầu Đông…</td></tr>
<tr><td>Câu hỏi tu từ</td><td>hỏi mà không cần trả lời, để bộc lộ cảm xúc</td><td>Hoa trôi man mác biết là về đâu?</td></tr></table>
<div class="box"><b>Công thức trả lời “Nêu tác dụng của biện pháp tu từ” (1 điểm)</b><ol>
<li><b>Gọi tên + chỉ ra:</b> Biện pháp … thể hiện qua từ ngữ “…”.</li>
<li><b>Tác dụng nghệ thuật:</b> làm cho câu văn/thơ sinh động, gợi hình, gợi cảm, tạo nhịp điệu…</li>
<li><b>Tác dụng nội dung:</b> nhấn mạnh/khắc hoạ … ; thể hiện tình cảm/thái độ … của tác giả.</li></ol></div>
<div class="box warn"><b>Hay nhầm</b>Ẩn dụ (giống nhau) với hoán dụ (gần gũi). Mẹo: “áo chàm đưa buổi phân li” – áo chàm là trang phục của người Việt Bắc, gắn với người mặc → hoán dụ.</div>`,
  pr: [{ q: 'Nêu tác dụng của phép điệp trong 8 câu cuối đoạn “Kiều ở lầu Ngưng Bích” (bốn lần “Buồn trông”).', a: 'Điệp ngữ “Buồn trông” mở đầu mỗi cặp câu, tạo nhịp điệu trầm buồn như những đợt sóng lòng; nhấn mạnh nỗi buồn triền miên, ngày càng tăng của Thuý Kiều khi cô đơn, lo âu về thân phận.' }] },

{ id: 'cau-va-lien-ket', group: 'Tiếng Việt', icon: '⛓', title: 'Câu ghép, câu rút gọn, câu đặc biệt và liên kết câu',
  sum: 'Nhận diện kiểu câu và các phép liên kết: lặp, thế, nối, liên tưởng – dạng câu hỏi tiếng Việt quen thuộc.',
  body: `
<h3>Các kiểu câu hay hỏi</h3>
<ul><li><b>Câu ghép:</b> có từ hai cụm chủ – vị không bao nhau trở lên. Quan hệ giữa các vế: nguyên nhân – kết quả (vì… nên…), điều kiện – kết quả (nếu… thì…), tương phản (tuy… nhưng…), tăng tiến (không những… mà còn…), lựa chọn (hay, hoặc), bổ sung, nối tiếp.</li>
<li><b>Câu rút gọn:</b> lược bỏ một số thành phần để câu gọn, tránh lặp. Ví dụ: “– Bao giờ cậu về? – <i>Ngày mai.</i>”</li>
<li><b>Câu đặc biệt:</b> không cấu tạo theo mô hình chủ – vị, dùng để gọi đáp, bộc lộ cảm xúc, liệt kê, nêu thời gian – nơi chốn. Ví dụ: “<i>Mùa xuân.</i> Cả làng rộn ràng.”</li></ul>
<h3>Phép liên kết câu</h3>
<table><tr><th>Phép</th><th>Cách nhận biết</th></tr>
<tr><td>Phép lặp</td><td>lặp lại từ ngữ ở câu trước</td></tr>
<tr><td>Phép thế</td><td>dùng đại từ, từ đồng nghĩa thay cho từ ở câu trước (nó, họ, ấy, đó…)</td></tr>
<tr><td>Phép nối</td><td>dùng quan hệ từ, từ chuyển tiếp (nhưng, vì vậy, tuy nhiên, hơn nữa…)</td></tr>
<tr><td>Phép liên tưởng, đồng nghĩa, trái nghĩa</td><td>dùng từ cùng trường nghĩa (trường – lớp – thầy cô)</td></tr></table>
<div class="box tip"><b>Mẫu trả lời</b>“Phép liên kết: phép thế. Từ ‘họ’ ở câu (2) thay thế cho ‘những người nông dân’ ở câu (1).”</div>`,
  pr: [{ q: 'Xác định quan hệ giữa các vế câu: “Tuy trời mưa to nhưng chúng tôi vẫn đến trường đúng giờ.”', a: 'Câu ghép, quan hệ tương phản (tuy… nhưng…).' }] },

{ id: 'tu-ngu-dan-loi', group: 'Tiếng Việt', icon: '“ ”', title: 'Cách dẫn, điển tích điển cố, từ Hán Việt',
  sum: 'Phân biệt dẫn trực tiếp và gián tiếp; hiểu điển tích, điển cố và từ Hán Việt trong văn học trung đại.',
  body: `
<h3>Cách dẫn</h3>
<ul><li><b>Dẫn trực tiếp:</b> nhắc nguyên văn lời nói, ý nghĩ; đặt trong dấu ngoặc kép, thường sau dấu hai chấm. Ví dụ: Bác Hồ dạy: “Không có việc gì khó, chỉ sợ lòng không bền.”</li>
<li><b>Dẫn gián tiếp:</b> thuật lại có điều chỉnh, không dùng ngoặc kép, thường có “rằng”, “là”. Ví dụ: Bác dạy rằng không có việc gì khó, chỉ sợ lòng không bền.</li></ul>
<h3>Điển tích, điển cố</h3>
<p>Câu chuyện, sự việc trong sách xưa được dùng ngắn gọn để gợi nghĩa sâu xa. Ví dụ trong Truyện Kiều: “Tưởng người dưới nguyệt chén đồng” gợi lời thề nguyền dưới trăng giữa Kiều và Kim Trọng.</p>
<h3>Từ Hán Việt</h3>
<p>Tạo sắc thái trang trọng, cổ kính, tao nhã. Ví dụ: “phụ nữ” (trang trọng) thay “đàn bà”, “từ trần” thay “chết”. Trong đề có thể hỏi nghĩa của từ hoặc tác dụng của việc dùng từ Hán Việt.</p>`,
  pr: [{ q: 'Chuyển câu sau sang lời dẫn gián tiếp: Cô giáo nói: “Các em hãy đọc sách mỗi ngày.”', a: 'Cô giáo nói rằng chúng em hãy đọc sách mỗi ngày. (bỏ ngoặc kép, đổi “các em” thành “chúng em”).' }] },

{ id: 'doc-hieu-truyen', group: 'Đọc hiểu', icon: '📖', title: 'Đọc hiểu truyện: truyền kì, truyện thơ Nôm, trinh thám, truyện ngắn',
  sum: 'Ngôi kể, điểm nhìn, cốt truyện, nhân vật, chi tiết tiêu biểu, chủ đề – và đặc trưng từng thể loại lớp 9.',
  body: `
<h3>Những yếu tố của truyện</h3>
<ul><li><b>Ngôi kể:</b> ngôi thứ nhất (người kể xưng “tôi”, kể điều mình chứng kiến – chân thực, bộc lộ cảm xúc) hoặc ngôi thứ ba (người kể giấu mình – khách quan, kể linh hoạt).</li>
<li><b>Điểm nhìn:</b> nhìn sự việc qua mắt ai (người kể hay nhân vật).</li>
<li><b>Nhân vật:</b> thể hiện qua ngoại hình, hành động, lời nói, suy nghĩ, quan hệ với nhân vật khác.</li>
<li><b>Chi tiết tiêu biểu:</b> chi tiết nhỏ mà mang ý nghĩa lớn, thường lặp lại hoặc ở thời điểm quan trọng.</li>
<li><b>Chủ đề:</b> vấn đề chính tác giả muốn gửi gắm.</li></ul>
<h3>Đặc trưng thể loại trong chương trình lớp 9</h3>
<table><tr><th>Thể loại</th><th>Đặc điểm</th></tr>
<tr><td>Truyện truyền kì</td><td>Kết hợp yếu tố hiện thực và yếu tố kì ảo (ma quỷ, thần tiên, giấc mộng); viết bằng chữ Hán (ví dụ: Chuyện người con gái Nam Xương của Nguyễn Dữ).</td></tr>
<tr><td>Truyện thơ Nôm</td><td>Viết bằng chữ Nôm, thể lục bát, có cốt truyện và nhân vật (ví dụ: Truyện Kiều của Nguyễn Du).</td></tr>
<tr><td>Truyện trinh thám</td><td>Xoay quanh một vụ án, có thám tử, nghi phạm, manh mối; người đọc theo dõi quá trình suy luận.</td></tr>
<tr><td>Truyện ngắn hiện đại</td><td>Dung lượng ngắn, ít nhân vật, thường xoay quanh một tình huống truyện đặc sắc.</td></tr></table>`,
  pr: [{ q: 'Ngôi kể thứ nhất có tác dụng gì?', a: 'Câu chuyện trở nên chân thực, gần gũi; người kể dễ bộc lộ trực tiếp suy nghĩ, cảm xúc của mình.' }] },

{ id: 'doc-hieu-tho', group: 'Đọc hiểu', icon: '✎', title: 'Đọc hiểu thơ: thơ tám chữ, song thất lục bát, thơ tự do',
  sum: 'Thể thơ, vần, nhịp, hình ảnh, nhân vật trữ tình, mạch cảm xúc – đọc thơ theo trình tự 4 bước.',
  body: `
<h3>Nhận biết thể thơ</h3>
<ul><li><b>Lục bát:</b> cặp câu 6 – 8 chữ.</li>
<li><b>Song thất lục bát:</b> hai câu 7 chữ, tiếp theo một cặp lục bát (7 – 7 – 6 – 8), ví dụ Chinh phụ ngâm.</li>
<li><b>Thơ tám chữ:</b> mỗi dòng 8 chữ, thường ngắt nhịp 3/2/3, 3/3/2, 2/3/3…; vần chân liên tiếp hoặc gián cách.</li>
<li><b>Thơ tự do:</b> số chữ mỗi dòng không cố định.</li></ul>
<h3>Đọc một đoạn thơ theo 4 bước</h3>
<ol><li>Đọc to, xác định thể thơ, nhân vật trữ tình (ai đang bày tỏ cảm xúc).</li>
<li>Gạch chân hình ảnh, từ ngữ đặc sắc, biện pháp tu từ.</li>
<li>Tìm mạch cảm xúc: cảm xúc bắt đầu từ đâu, phát triển ra sao.</li>
<li>Rút ra chủ đề, thông điệp.</li></ol>
<div class="box"><b>Ví dụ: 8 câu cuối “Kiều ở lầu Ngưng Bích” (Nguyễn Du)</b>
<p style="margin:6px 0 0;font-style:italic">Buồn trông cửa bể chiều hôm,<br>Thuyền ai thấp thoáng cánh buồm xa xa?<br>Buồn trông ngọn nước mới sa,<br>Hoa trôi man mác biết là về đâu?<br>Buồn trông nội cỏ rầu rầu,<br>Chân mây mặt đất một màu xanh xanh.<br>Buồn trông gió cuốn mặt duềnh,<br>Ầm ầm tiếng sóng kêu quanh ghế ngồi.</p>
<p style="margin:8px 0 0">Bút pháp tả cảnh ngụ tình: mỗi cảnh là một tâm trạng. Cảnh đi từ xa đến gần, màu sắc từ nhạt đến đậm, âm thanh từ tĩnh đến động – nỗi buồn của Kiều tăng dần, đỉnh điểm là nỗi sợ hãi trước “tiếng sóng kêu quanh ghế ngồi”.</p></div>`,
  pr: [{ q: 'Xác định thể thơ của đoạn trích trên và nêu dấu hiệu.', a: 'Lục bát: các cặp câu 6 chữ – 8 chữ, vần ở chữ thứ 6 câu lục với chữ thứ 6 câu bát.' }] },

{ id: 'doc-hieu-nghi-luan', group: 'Đọc hiểu', icon: '⚖', title: 'Đọc hiểu văn bản nghị luận và văn bản thông tin',
  sum: 'Luận đề, luận điểm, lí lẽ, bằng chứng; cách trình bày thông tin và phương tiện phi ngôn ngữ.',
  body: `
<h3>Văn bản nghị luận (đề Hưng Yên 2026 dùng dạng này)</h3>
<ul><li><b>Luận đề:</b> vấn đề chính được bàn luận (thường thể hiện ở nhan đề, câu mở đầu hoặc câu kết).</li>
<li><b>Luận điểm:</b> các ý lớn làm sáng tỏ luận đề.</li>
<li><b>Lí lẽ:</b> những lời giải thích, phân tích.</li>
<li><b>Bằng chứng:</b> ví dụ, số liệu, nhân vật, sự việc cụ thể.</li></ul>
<p>Câu hỏi thường gặp: Xác định luận đề? Tác giả dùng bằng chứng nào? Mối quan hệ giữa lí lẽ và bằng chứng? Em có đồng tình với ý kiến…? Thông điệp ý nghĩa nhất?</p>
<h3>Văn bản thông tin</h3>
<ul><li>Cách trình bày: theo trật tự thời gian, nguyên nhân – kết quả, so sánh – đối chiếu, mức độ quan trọng.</li>
<li>Phương tiện phi ngôn ngữ: hình ảnh, sơ đồ, bảng số liệu – giúp thông tin trực quan, dễ hiểu, thuyết phục.</li></ul>
<div class="box tip"><b>Câu “Em có đồng tình không?” (vận dụng)</b>Nêu rõ quan điểm (đồng tình / không đồng tình / đồng tình một phần) → 2 lí do ngắn gọn, có liên hệ thực tế. Không trả lời nước đôi.</div>`,
  pr: [{ q: 'Phân biệt lí lẽ và bằng chứng.', a: 'Lí lẽ là lời giải thích, phân tích, đánh giá; bằng chứng là sự việc, số liệu, ví dụ cụ thể để chứng minh cho lí lẽ.' }] },

{ id: 'doan-van-200', group: 'Viết', icon: '¶', title: 'Viết đoạn văn khoảng 200 chữ',
  sum: 'Một đoạn duy nhất, có câu mở đoạn, thân đoạn, kết đoạn. Mô hình cho đoạn văn học và đoạn xã hội.',
  body: `
<div class="box"><b>Hình thức bắt buộc</b>Một đoạn văn (viết liền, chỉ xuống dòng ở cuối), lùi đầu dòng, khoảng 200 chữ (khoảng 18–22 dòng giấy thi). Không chia ý thành gạch đầu dòng.</div>
<h3>Cấu trúc ba phần</h3>
<ol><li><b>Câu mở đoạn:</b> giới thiệu vấn đề (tác giả – tác phẩm – nội dung cần phân tích, hoặc vấn đề xã hội).</li>
<li><b>Thân đoạn (8–12 câu):</b> triển khai 2–3 ý, mỗi ý có lí lẽ và dẫn chứng (trích thơ, chi tiết truyện, ví dụ thực tế).</li>
<li><b>Câu kết đoạn:</b> khẳng định lại, đánh giá hoặc rút bài học.</li></ol>
<h3>Đoạn văn nghị luận văn học (phân tích đoạn thơ / nhân vật)</h3>
<p>Ý 1: nội dung (cảnh gì, người gì, cảm xúc gì) – trích dẫn từ ngữ, hình ảnh. Ý 2: nghệ thuật (thể thơ, biện pháp tu từ, từ láy, nhịp…) và tác dụng. Ý 3: đánh giá, cảm nhận riêng.</p>
<h3>Đoạn văn nghị luận xã hội</h3>
<p>Giải thích (là gì?) → Biểu hiện / vai trò (vì sao?) → Phản đề (phê phán mặt trái) → Bài học hành động của bản thân.</p>
<div class="box warn"><b>Mất điểm vì</b>Viết quá dài làm thiếu thời gian cho bài văn 4 điểm; chép lại nguyên văn đoạn thơ mà không phân tích; kết đoạn bằng câu hô hào chung chung.</div>`,
  pr: [{ q: 'Đoạn văn 200 chữ nên có khoảng bao nhiêu câu?', a: 'Khoảng 10–14 câu, tuỳ độ dài từng câu.' }] },

{ id: 'nghi-luan-xa-hoi', group: 'Viết', icon: '💬', title: 'Bài văn nghị luận xã hội',
  sum: 'Nghị luận về một vấn đề cần giải quyết hoặc một tư tưởng, đạo lí: dàn ý chuẩn và cách đưa dẫn chứng.',
  body: `
<h3>Dàn ý bài văn nghị luận về một vấn đề cần giải quyết</h3>
<ol><li><b>Mở bài:</b> giới thiệu vấn đề, nêu ý kiến chung.</li>
<li><b>Thân bài:</b><ul><li>Giải thích khái niệm (nếu cần).</li><li>Thực trạng, biểu hiện (có dẫn chứng: ở trường, gia đình, xã hội).</li><li>Nguyên nhân (chủ quan và khách quan).</li><li>Hậu quả hoặc ý nghĩa.</li><li><b>Giải pháp</b> khả thi: bản thân, gia đình, nhà trường, xã hội.</li><li>Ý kiến trái chiều và phản bác.</li></ul></li>
<li><b>Kết bài:</b> khẳng định lại quan điểm, liên hệ bản thân.</li></ol>
<h3>Dàn ý nghị luận về một tư tưởng, đạo lí (lòng biết ơn, ý chí, trung thực…)</h3>
<p>Giải thích → Bàn luận (vì sao đúng, biểu hiện, ý nghĩa) → Phê phán biểu hiện trái ngược → Bài học nhận thức và hành động.</p>
<div class="box tip"><b>Dẫn chứng tốt</b>Cụ thể, có thật, gần gũi: tấm gương học sinh vượt khó ở địa phương, nhân vật lịch sử, nhà khoa học, câu chuyện trong lớp em. Mỗi luận điểm nên có ít nhất một dẫn chứng.</div>`,
  pr: [{ q: 'Lập nhanh ba giải pháp cho vấn đề “học sinh nghiện điện thoại”.', a: 'Bản thân: đặt giờ dùng điện thoại, tắt thông báo khi học. Gia đình: cùng thống nhất “giờ không màn hình”, dành thời gian trò chuyện. Nhà trường: tổ chức câu lạc bộ, hoạt động thể thao, kĩ năng dùng mạng an toàn.' }] },

{ id: 'nghi-luan-van-hoc', group: 'Viết', icon: '📜', title: 'Bài văn phân tích tác phẩm (truyện, thơ)',
  sum: 'Phân tích nội dung và nghệ thuật của một truyện hoặc bài thơ ngoài sách giáo khoa: dàn ý ba phần.',
  body: `
<h3>Phân tích một tác phẩm truyện</h3>
<ol><li><b>Mở bài:</b> tác giả, tác phẩm, vấn đề chính (chủ đề / nhân vật).</li>
<li><b>Thân bài:</b> tóm tắt ngắn tình huống truyện → phân tích chủ đề qua nhân vật, chi tiết tiêu biểu → phân tích nét đặc sắc nghệ thuật (ngôi kể, điểm nhìn, cách xây dựng nhân vật, ngôn ngữ) → đánh giá.</li>
<li><b>Kết bài:</b> khẳng định giá trị, cảm nhận riêng.</li></ol>
<h3>Phân tích một bài thơ</h3>
<p>Đi theo mạch cảm xúc hoặc theo từng khổ: mỗi khổ phân tích hình ảnh, từ ngữ, biện pháp tu từ và cảm xúc; sau cùng khái quát nghệ thuật (thể thơ, giọng điệu, nhịp) và đánh giá.</p>
<div class="box warn"><b>Tránh</b>Kể lại truyện quá dài; diễn xuôi lại bài thơ mà không phân tích “từ này hay ở chỗ nào”.</div>`,
  pr: [{ q: 'Bài phân tích nhân vật cần dựa vào những phương diện nào?', a: 'Ngoại hình, hành động, lời nói, suy nghĩ, quan hệ với các nhân vật khác, lời đánh giá của người kể.' }] }
];
