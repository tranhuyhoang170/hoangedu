// Ngữ pháp và kĩ năng trọng tâm Tiếng Anh 9 cho kỳ thi vào 10.
export const chapters = [
{ id: 'cau-truc-de', group: 'Chiến lược thi', icon: '⏱', title: 'Cấu trúc đề Tiếng Anh Hưng Yên và cách làm 60 phút',
  sum: '40 câu trắc nghiệm, 60 phút, mỗi câu 0,25 điểm. Biết thứ tự làm bài giúp không bị thiếu giờ.',
  body: `
<div class="box"><b>Đề Tiếng Anh vào 10 Hưng Yên (năm 2026)</b>Trắc nghiệm khách quan <b>40 câu, 60 phút</b>, thang 10 điểm. Các dạng: điền vào thông báo, quảng cáo; ngữ pháp – từ vựng; chức năng giao tiếp; sắp xếp câu thành hội thoại, đoạn văn, lá thư; điền từ vào đoạn văn; đọc hiểu; chọn câu đồng nghĩa (viết lại câu).</div>
<h3>Thứ tự làm bài gợi ý</h3>
<ol><li>Ngữ pháp – từ vựng, giao tiếp: làm nhanh, khoảng 30 giây mỗi câu.</li>
<li>Câu đồng nghĩa: nhận ra công thức (bị động, câu ước, câu điều kiện, gián tiếp…).</li>
<li>Điền từ vào thông báo, đoạn văn: đọc cả câu trước và sau chỗ trống.</li>
<li>Sắp xếp câu: tìm câu mở đầu và câu kết trước.</li>
<li>Đọc hiểu: đọc câu hỏi trước, rồi mới đọc bài để tìm thông tin.</li></ol>
<div class="box tip"><b>Mẹo</b>Không bỏ trống câu nào: sai không bị trừ điểm. Câu khó thì đánh dấu, làm câu khác rồi quay lại.</div>`,
  pr: [{ q: 'Mỗi câu trong đề được bao nhiêu điểm?', a: '10 : 40 = 0,25 điểm.' }] },

{ id: 'thi', group: 'Ngữ pháp', icon: '⌚', title: 'Các thì cơ bản và dấu hiệu nhận biết',
  sum: 'Hiện tại đơn, hiện tại tiếp diễn, hiện tại hoàn thành, quá khứ đơn, quá khứ tiếp diễn, quá khứ hoàn thành, tương lai.',
  body: `
<table><tr><th>Thì</th><th>Công thức (khẳng định)</th><th>Dấu hiệu</th></tr>
<tr><td>Hiện tại đơn</td><td>S + V(s/es)</td><td>always, usually, every day, often</td></tr>
<tr><td>Hiện tại tiếp diễn</td><td>S + am/is/are + V-ing</td><td>now, at the moment, Look!, Listen!</td></tr>
<tr><td>Hiện tại hoàn thành</td><td>S + have/has + V3</td><td>since, for, already, yet, ever, never, so far, recently</td></tr>
<tr><td>Quá khứ đơn</td><td>S + V2/V-ed</td><td>yesterday, ago, last…, in 2020</td></tr>
<tr><td>Quá khứ tiếp diễn</td><td>S + was/were + V-ing</td><td>at 8 p.m. yesterday; when / while</td></tr>
<tr><td>Quá khứ hoàn thành</td><td>S + had + V3</td><td>by the time, before, after (hành động xảy ra trước một hành động quá khứ)</td></tr>
<tr><td>Tương lai đơn</td><td>S + will + V</td><td>tomorrow, next…, in the future</td></tr></table>
<div class="box warn"><b>Hay nhầm</b><i>since</i> + mốc thời gian (since 2015); <i>for</i> + khoảng thời gian (for three years).</div>`,
  pr: [{ q: 'She ___ (live) here since 2018.', a: 'has lived' }, { q: 'When I came, they ___ (have) dinner.', a: 'were having' }] },

{ id: 'bi-dong', group: 'Ngữ pháp', icon: '⇄', title: 'Câu bị động',
  sum: 'be + V3/V-ed; bị động với các thì và động từ khuyết thiếu.',
  body: `
<div class="box"><b>Công thức</b>S + <b>be</b> (chia theo thì) + <b>V3/V-ed</b> (+ by O)</div>
<table><tr><th>Chủ động</th><th>Bị động</th></tr>
<tr><td>They build houses.</td><td>Houses <b>are built</b>.</td></tr>
<tr><td>They built the bridge in 2020.</td><td>The bridge <b>was built</b> in 2020.</td></tr>
<tr><td>They have finished the work.</td><td>The work <b>has been finished</b>.</td></tr>
<tr><td>They will open a shop.</td><td>A shop <b>will be opened</b>.</td></tr>
<tr><td>You must do it.</td><td>It <b>must be done</b>.</td></tr></table>
<div class="box tip"><b>Mẹo</b>Chủ ngữ là vật không tự làm hành động (cầu, nhà, sách…) → thường dùng bị động.</div>`,
  pr: [{ q: 'People speak English all over the world. → English ___', a: 'English is spoken all over the world.' }] },

{ id: 'gian-tiep', group: 'Ngữ pháp', icon: '“”', title: 'Câu tường thuật (lời nói gián tiếp)',
  sum: 'Lùi thì, đổi đại từ, trạng từ; câu hỏi Yes/No dùng if/whether, câu hỏi Wh- giữ từ để hỏi.',
  body: `
<table><tr><th>Trực tiếp</th><th>Gián tiếp</th></tr>
<tr><td>am/is/are</td><td>was/were</td></tr><tr><td>V(s/es)</td><td>V2/V-ed</td></tr><tr><td>will / can</td><td>would / could</td></tr>
<tr><td>now / today / tomorrow</td><td>then / that day / the next day</td></tr><tr><td>here / this</td><td>there / that</td></tr></table>
<ul><li>“I am tired,” she said. → She said (that) she <b>was</b> tired.</li>
<li>“Do you like music?” he asked. → He asked me <b>if/whether I liked</b> music.</li>
<li>“Where do you live?” → She asked me <b>where I lived</b>. (không đảo trợ động từ)</li></ul>`,
  pr: [{ q: '“I will call you tomorrow,” Nam said. → Nam said ___', a: 'Nam said (that) he would call me the next day.' }] },

{ id: 'dieu-kien-uoc', group: 'Ngữ pháp', icon: '?', title: 'Câu điều kiện và câu ước (wish)',
  sum: 'Điều kiện loại 1, 2; câu ước ở hiện tại; viết lại câu với if, unless, wish.',
  body: `
<table><tr><th>Loại</th><th>Mệnh đề If</th><th>Mệnh đề chính</th><th>Dùng khi</th></tr>
<tr><td>1</td><td>If + S + V(s/es)</td><td>S + will/can + V</td><td>có thể xảy ra ở hiện tại, tương lai</td></tr>
<tr><td>2</td><td>If + S + V2/were</td><td>S + would/could + V</td><td>không có thật ở hiện tại</td></tr></table>
<p><b>Unless</b> = If … not. Ví dụ: Unless you hurry, you will be late.</p>
<div class="box"><b>Câu ước ở hiện tại</b>S + wish + S + <b>V2/were</b>. Ví dụ: It's a pity I can't swim. → I wish I <b>could</b> swim.</div>
<div class="box tip"><b>Viết lại câu</b>“I don't have a car, so I can't drive.” → If I <b>had</b> a car, I <b>could</b> drive. (khẳng định ↔ phủ định đảo ngược)</div>`,
  pr: [{ q: 'I am not tall, so I can\'t play basketball well. → If I ___', a: 'If I were tall, I could play basketball well.' }] },

{ id: 'menh-de-quan-he', group: 'Ngữ pháp', icon: '↳', title: 'Mệnh đề quan hệ',
  sum: 'who, which, that, whose, whom, where, when; mệnh đề xác định và không xác định.',
  body: `
<table><tr><th>Từ</th><th>Thay cho</th><th>Ví dụ</th></tr>
<tr><td>who</td><td>người (chủ ngữ)</td><td>The boy <b>who</b> is playing is my cousin.</td></tr>
<tr><td>whom</td><td>người (tân ngữ)</td><td>The man <b>whom</b> you met is my teacher.</td></tr>
<tr><td>which</td><td>vật</td><td>The book <b>which</b> I bought is interesting.</td></tr>
<tr><td>whose</td><td>sở hữu</td><td>The girl <b>whose</b> father is a doctor…</td></tr>
<tr><td>where / when</td><td>nơi chốn / thời gian</td><td>the village <b>where</b> I was born</td></tr></table>
<div class="box warn"><b>Không dùng “that”</b>sau dấu phẩy (mệnh đề không xác định) và sau giới từ. Ví dụ: Ha Long Bay, <b>which</b> was recognised by UNESCO, …</div>`,
  pr: [{ q: 'Hanoi, ___ is the capital of Viet Nam, has many lakes.', a: 'which' }] },

{ id: 'to-v-ving', group: 'Ngữ pháp', icon: '→', title: 'Danh động từ (V-ing) và động từ nguyên mẫu (to V)',
  sum: 'Động từ theo sau bởi V-ing, to V; used to; cấu trúc so…that, too…to, enough to.',
  body: `
<ul><li><b>+ V-ing:</b> enjoy, mind, avoid, finish, suggest, practise, look forward to, be interested in, be good at.</li>
<li><b>+ to V:</b> want, decide, hope, plan, agree, learn, would like, need.</li>
<li><b>used to + V:</b> thói quen trong quá khứ (nay không còn).</li></ul>
<div class="box"><b>so…that / too…to / enough to</b>The test was <b>so</b> difficult <b>that</b> we couldn't finish it. = The test was <b>too</b> difficult <b>for us to</b> finish.<br>He is old <b>enough to</b> drive.</div>`,
  pr: [{ q: 'She suggested ___ (have) a picnic.', a: 'having' }] },

{ id: 'so-sanh-tu-loai', group: 'Từ vựng', icon: 'Aa', title: 'So sánh, từ loại và cấu tạo từ',
  sum: 'So sánh hơn, nhất; nhận diện danh từ, tính từ, trạng từ qua hậu tố và vị trí trong câu.',
  body: `
<ul><li>So sánh hơn: tính từ ngắn + <b>-er</b> than; more + tính từ dài + than.</li>
<li>So sánh nhất: <b>the</b> + tính từ ngắn + <b>-est</b>; the most + tính từ dài.</li></ul>
<table><tr><th>Từ loại</th><th>Hậu tố hay gặp</th><th>Vị trí</th></tr>
<tr><td>Danh từ</td><td>-tion, -ment, -ness, -ity, -er/-or</td><td>sau a/an/the, tính từ sở hữu</td></tr>
<tr><td>Tính từ</td><td>-ful, -less, -ous, -al, -ive, -able</td><td>trước danh từ, sau be/become/feel</td></tr>
<tr><td>Trạng từ</td><td>-ly</td><td>bổ nghĩa cho động từ: speaks <b>fluently</b></td></tr></table>`,
  pr: [{ q: 'The ___ (populate) of this city is growing fast.', a: 'population' }] },

{ id: 'cum-dong-tu', group: 'Từ vựng', icon: '⊕', title: 'Cụm động từ, giới từ và kết hợp từ',
  sum: 'turn on/off, look after, give up; interested in, famous for; make a difference, take care of.',
  body: `
<table><tr><th>Cụm từ</th><th>Nghĩa</th></tr>
<tr><td>turn on / turn off</td><td>bật / tắt</td></tr><tr><td>look after = take care of</td><td>chăm sóc</td></tr>
<tr><td>give up</td><td>từ bỏ</td></tr><tr><td>look forward to + V-ing</td><td>mong đợi</td></tr>
<tr><td>end up</td><td>rốt cuộc, cuối cùng thì</td></tr><tr><td>be interested in / good at / famous for / afraid of</td><td>quan tâm / giỏi / nổi tiếng / sợ</td></tr>
<tr><td>make a difference, make progress, do homework, take a trip</td><td>các kết hợp cố định</td></tr></table>`,
  pr: [{ q: 'Hue is famous ___ its citadel.', a: 'for' }] },

{ id: 'giao-tiep', group: 'Kĩ năng', icon: '💬', title: 'Chức năng giao tiếp',
  sum: 'Đáp lại lời mời, cảm ơn, xin lỗi, khen, đề nghị, xin phép, đồng ý – không đồng ý.',
  body: `
<table><tr><th>Lời nói</th><th>Đáp lại phù hợp</th></tr>
<tr><td>Would you like…?</td><td>Yes, please. / No, thanks.</td></tr>
<tr><td>Thank you.</td><td>You're welcome. / It's my pleasure.</td></tr>
<tr><td>I'm sorry…</td><td>Never mind. / That's all right.</td></tr>
<tr><td>Congratulations! / What a nice…!</td><td>Thank you. / Thanks, I'm glad you like it.</td></tr>
<tr><td>How about / Why don't we…?</td><td>That's a good idea. / Sounds great.</td></tr>
<tr><td>Do you mind if I…?</td><td>No, not at all. (= được, cứ tự nhiên)</td></tr>
<tr><td>I think…</td><td>I agree (with you). / I don't think so.</td></tr></table>
<div class="box warn"><b>Sai thường gặp</b>“I'm agree” là sai, đúng là “I agree”.</div>`,
  pr: [{ q: 'A: "Do you mind if I open the window?" B: "___" (đồng ý)', a: 'No, not at all.' }] },

{ id: 'doc-hieu-sap-xep', group: 'Kĩ năng', icon: '📖', title: 'Đọc hiểu, điền từ và sắp xếp câu',
  sum: 'Tìm ý chính, thông tin chi tiết, từ đồng nghĩa, từ quy chiếu; sắp xếp hội thoại, đoạn văn, lá thư.',
  body: `
<h3>Đọc hiểu</h3><ul><li><b>Main idea:</b> đọc câu đầu mỗi đoạn.</li><li><b>Detail:</b> gạch từ khoá câu hỏi rồi dò trong bài.</li><li><b>Closest in meaning:</b> thay từng phương án vào câu, chọn nghĩa hợp.</li><li><b>“It/They” refers to:</b> nhìn danh từ ngay câu trước.</li><li><b>NOT true:</b> loại dần các ý có trong bài.</li></ul>
<h3>Sắp xếp câu</h3><ul><li>Hội thoại: câu chào/câu hỏi mở đầu → trả lời → hỏi tiếp.</li><li>Đoạn văn: câu chủ đề → Firstly / Secondly / Finally → In conclusion.</li><li>Lá thư: Dear… → lời cảm ơn/lí do viết → nội dung → Best wishes, tên.</li></ul>`,
  pr: [{ q: 'Trong đoạn văn, câu có “In conclusion” thường đứng ở đâu?', a: 'Cuối đoạn.' }] }
];
