// Đề luyện theo định dạng đề Toán vào 10 tỉnh Hưng Yên (từ năm 2026):
// Phần I: 26 câu trắc nghiệm nhiều lựa chọn; Phần II: 2 câu đúng/sai (4 ý); Phần III: 6 câu trả lời ngắn. 90 phút.
// mc: [đề, [A,B,C,D], chỉ số đáp án, giải thích]; tf: {stem, items: [[mệnh đề, đúng?, giải thích]]}; sa: [đề, đáp án (chuỗi số), giải thích]
const R = String.raw;

export const hyFormat = {
  minutes: 90,
  parts: [
    ['Phần I. Trắc nghiệm nhiều phương án lựa chọn', 'Mỗi câu chọn một phương án. Mỗi câu đúng 0,25 điểm.'],
    ['Phần II. Trắc nghiệm đúng sai', 'Mỗi ý chọn Đúng hoặc Sai. Mỗi câu: đúng 1 ý được 0,1 điểm, 2 ý 0,25 điểm, 3 ý 0,5 điểm, cả 4 ý 1 điểm.'],
    ['Phần III. Trắc nghiệm trả lời ngắn', 'Ghi kết quả là một số (dùng dấu phẩy cho số thập phân). Mỗi câu đúng 0,25 điểm.']
  ]
};

export const hyExams = [
{
title: 'Đề luyện Hưng Yên số 1',
note: 'Căn thức, hệ phương trình, Vi-ét, lượng giác thực tế, hình trụ chứa nước, vé tham quan.',
mc: [
[R`Điều kiện xác định của biểu thức \(\sqrt{x-3}\) là`, [R`\(x\gt3\)`, R`\(x\ge3\)`, R`\(x\le3\)`, R`\(x\ne3\)`], 1, R`Biểu thức dưới căn không âm: \(x-3\ge0\).`],
[R`Giá trị của \(\sqrt{0{,}36}+\sqrt{1{,}21}\) bằng`, [R`\(1{,}7\)`, R`\(0{,}17\)`, R`\(1{,}57\)`, R`\(2{,}7\)`], 0, R`\(0{,}6+1{,}1=1{,}7\).`],
[R`Kết quả của \(\sqrt{(1-\sqrt2)^2}\) là`, [R`\(1-\sqrt2\)`, R`\(\sqrt2-1\)`, R`\(1+\sqrt2\)`, R`\(-1-\sqrt2\)`], 1, R`\(\sqrt{A^2}=|A|\), mà \(1-\sqrt2\lt0\) nên kết quả là \(\sqrt2-1\).`],
[R`Căn bậc ba của \(-27\) là`, [R`\(3\)`, R`\(-3\)`, R`\(\pm3\)`, R`không tồn tại`], 1, R`\((-3)^3=-27\). Số âm vẫn có căn bậc ba.`],
[R`Cặp số nào là nghiệm của phương trình \(2x-y=3\)?`, [R`\((1;2)\)`, R`\((2;1)\)`, R`\((0;3)\)`, R`\((3;0)\)`], 1, R`\(2\cdot2-1=3\).`],
[R`Nghiệm của hệ \(\begin{cases}x+y=4\\x-y=2\end{cases}\) là`, [R`\((1;3)\)`, R`\((3;1)\)`, R`\((2;2)\)`, R`\((4;0)\)`], 1, R`Cộng hai phương trình: \(2x=6\Rightarrow x=3,\ y=1\).`],
[R`Phương trình \(x^2-7x+12=0\) có hai nghiệm là`, [R`3 và 4`, R`\(-3\) và \(-4\)`, R`2 và 6`, R`1 và 12`], 0, R`Hai số có tổng 7, tích 12 là 3 và 4.`],
[R`Tổng hai nghiệm của phương trình \(2x^2-6x-5=0\) là`, [R`\(-3\)`, R`\(3\)`, R`\(-\frac52\)`, R`\(\frac52\)`], 1, R`\(ac\lt0\) nên có hai nghiệm; \(S=-\frac ba=3\).`],
[R`Cho hàm số \(y=-2x^2\). Khẳng định nào đúng?`, [R`Hàm số đồng biến khi \(x\gt0\)`, R`Hàm số đồng biến khi \(x\lt0\)`, R`Đồ thị nằm phía trên trục hoành`, R`Giá trị nhỏ nhất của hàm số là 0`], 1, R`\(a=-2\lt0\): đồng biến khi \(x\lt0\), nghịch biến khi \(x\gt0\), đồ thị nằm dưới trục hoành, giá trị lớn nhất là 0.`],
[R`Điểm nào thuộc đồ thị hàm số \(y=\frac12x^2\)?`, [R`\((2;1)\)`, R`\((2;2)\)`, R`\((-2;-2)\)`, R`\((4;4)\)`], 1, R`\(\frac12\cdot2^2=2\).`],
[R`Nghiệm của bất phương trình \(3x-6\gt0\) là`, [R`\(x\gt2\)`, R`\(x\lt2\)`, R`\(x\gt-2\)`, R`\(x\ge2\)`], 0, R`\(3x\gt6\iff x\gt2\).`],
[R`Cho \(a\gt b\). Khẳng định nào đúng?`, [R`\(a-3\lt b-3\)`, R`\(-2a\lt-2b\)`, R`\(2a\lt2b\)`, R`\(-a\gt-b\)`], 1, R`Nhân hai vế với số âm thì đổi chiều bất đẳng thức.`],
[R`Tam giác ABC vuông tại A có AB = 3 cm, BC = 5 cm. Khi đó \(\sin C\) bằng`, [R`\(\frac35\)`, R`\(\frac45\)`, R`\(\frac34\)`, R`\(\frac43\)`], 0, R`Cạnh đối của góc C là AB: \(\sin C=\frac{AB}{BC}=\frac35\).`],
[R`Giá trị của \(\sin^2 35^\circ+\cos^2 35^\circ\) là`, [R`0`, R`1`, R`2`, R`\(\sin70^\circ\)`], 1, R`\(\sin^2\alpha+\cos^2\alpha=1\) với mọi góc nhọn \(\alpha\).`],
[R`Một chiếc thang dài 5 m dựa vào tường, tạo với mặt đất góc \(60^\circ\). Chân thang cách tường`, [R`2,5 m`, R`4,33 m`, R`5 m`, R`2,89 m`], 0, R`\(5\cos60^\circ=2{,}5\) m.`],
[R`Góc nội tiếp chắn cung có số đo \(80^\circ\) có số đo là`, [R`\(160^\circ\)`, R`\(80^\circ\)`, R`\(40^\circ\)`, R`\(20^\circ\)`], 2, R`Góc nội tiếp bằng nửa số đo cung bị chắn.`],
[R`Tứ giác ABCD nội tiếp đường tròn có \(\widehat A=70^\circ\). Số đo \(\widehat C\) là`, [R`\(70^\circ\)`, R`\(110^\circ\)`, R`\(140^\circ\)`, R`\(20^\circ\)`], 1, R`Hai góc đối của tứ giác nội tiếp có tổng \(180^\circ\).`],
[R`Độ dài đường tròn bán kính 3 cm là`, [R`\(3\pi\) cm`, R`\(6\pi\) cm`, R`\(9\pi\) cm`, R`\(12\pi\) cm`], 1, R`\(C=2\pi R=6\pi\).`],
[R`Diện tích hình quạt tròn bán kính 6 cm, góc ở tâm \(60^\circ\) là`, [R`\(6\pi\) cm²`, R`\(2\pi\) cm²`, R`\(12\pi\) cm²`, R`\(36\pi\) cm²`], 0, R`\(S=\frac{\pi\cdot36\cdot60}{360}=6\pi\).`],
[R`Đường tròn ngoại tiếp tam giác vuông có cạnh huyền 10 cm có bán kính`, [R`10 cm`, R`5 cm`, R`20 cm`, R`\(5\sqrt2\) cm`], 1, R`Tâm là trung điểm cạnh huyền, bán kính bằng nửa cạnh huyền.`],
[R`Phép quay tâm O (O là tâm lục giác đều) với góc nào sau đây biến lục giác đều thành chính nó?`, [R`\(45^\circ\)`, R`\(60^\circ\)`, R`\(90^\circ\)`, R`\(150^\circ\)`], 1, R`Các góc là bội của \(\frac{360^\circ}6=60^\circ\).`],
[R`Thể tích hình trụ có bán kính đáy 2 cm, chiều cao 5 cm là`, [R`\(10\pi\) cm³`, R`\(20\pi\) cm³`, R`\(40\pi\) cm³`, R`\(\frac{20\pi}3\) cm³`], 1, R`\(V=\pi r^2h=20\pi\).`],
[R`Diện tích xung quanh hình nón có bán kính đáy 3 cm, đường sinh 5 cm là`, [R`\(15\pi\) cm²`, R`\(30\pi\) cm²`, R`\(24\pi\) cm²`, R`\(12\pi\) cm²`], 0, R`\(S_{xq}=\pi rl=15\pi\).`],
[R`Thể tích hình cầu bán kính 3 cm là`, [R`\(12\pi\) cm³`, R`\(36\pi\) cm³`, R`\(108\pi\) cm³`, R`\(27\pi\) cm³`], 1, R`\(V=\frac43\pi\cdot27=36\pi\).`],
[R`Khảo sát 50 học sinh về môn thể thao yêu thích: bóng đá 20, cầu lông 15, bơi 10, môn khác 5. Tần số tương đối của bóng đá là`, [R`20%`, R`40%`, R`25%`, R`50%`], 1, R`\(\frac{20}{50}=40\%\).`],
[R`Hộp có 3 bi đỏ và 5 bi xanh. Lấy ngẫu nhiên 1 bi. Xác suất lấy được bi đỏ là`, [R`\(\frac35\)`, R`\(\frac38\)`, R`\(\frac58\)`, R`\(\frac13\)`], 1, R`\(\frac3{3+5}=\frac38\).`]
],
tf: [
{ stem: R`Cho phương trình \(x^2-2(m+1)x+m^2+2m=0\) (x là ẩn, m là tham số).`, items: [
  [R`Với \(m=0\), phương trình có nghiệm \(x=0\) và \(x=2\).`, true, R`\(x^2-2x=0\iff x(x-2)=0\).`],
  [R`\(\Delta'=1\) với mọi m nên phương trình luôn có hai nghiệm phân biệt.`, true, R`\(\Delta'=(m+1)^2-(m^2+2m)=1\gt0\).`],
  [R`Hai nghiệm của phương trình là \(m\) và \(m-2\).`, false, R`Nghiệm là \((m+1)\pm1\), tức \(m\) và \(m+2\).`],
  [R`Có đúng hai giá trị của m để \(x_1^2+x_2^2=10\).`, true, R`\(m^2+(m+2)^2=10\iff m^2+2m-3=0\iff m=1\) hoặc \(m=-3\).`]
]},
{ stem: R`Gieo đồng thời hai con xúc xắc cân đối, đồng chất.`, items: [
  [R`Không gian mẫu có 36 phần tử.`, true, R`\(6\cdot6=36\).`],
  [R`Xác suất tổng số chấm bằng 8 là \(\frac5{36}\).`, true, R`(2;6), (3;5), (4;4), (5;3), (6;2): 5 kết quả.`],
  [R`Xác suất hai mặt có số chấm giống nhau là \(\frac1{12}\).`, false, R`Có 6 kết quả giống nhau: \(\frac6{36}=\frac16\).`],
  [R`Xác suất tổng số chấm chia hết cho 5 là \(\frac14\).`, false, R`Tổng 5: 4 kết quả; tổng 10: 3 kết quả. \(P=\frac7{36}\).`]
]}
],
sa: [
[R`Tính giá trị biểu thức \(A=\dfrac{\sqrt{12}-\sqrt{27}+\sqrt{75}}{\sqrt3}\).`, '4', R`\(\frac{2\sqrt3-3\sqrt3+5\sqrt3}{\sqrt3}=4\).`],
[R`Vé vào khu vui chơi: người lớn 80 nghìn đồng, trẻ em 50 nghìn đồng. Một đoàn 30 người trả tổng cộng 1 920 nghìn đồng. Đoàn có bao nhiêu trẻ em?`, '16', R`\(x+y=30,\ 80x+50y=1920\Rightarrow30x=420\Rightarrow x=14\) người lớn, 16 trẻ em.`],
[R`Từ đỉnh một toà nhà cao 20 m, một người nhìn xuống chiếc ô tô đỗ trên đường với góc hạ \(25^\circ\). Ô tô cách chân toà nhà bao nhiêu mét? (làm tròn đến hàng phần mười)`, '42,9', R`\(d=\frac{20}{\tan25^\circ}\approx42{,}9\) m.`],
[R`Một bồn nước hình trụ có đường kính đáy 1,2 m, chiều cao 1,5 m. Bồn chứa đầy được bao nhiêu lít nước? (làm tròn đến hàng đơn vị)`, '1696', R`\(V=\pi\cdot0{,}6^2\cdot1{,}5=0{,}54\pi\approx1{,}696\) m³ ≈ 1696 lít.`],
[R`Gọi \(x_1,x_2\) là hai nghiệm của \(x^2-5x+2=0\). Tính \(x_1^3+x_2^3\).`, '95', R`\(S=5,\ P=2\). \(x_1^3+x_2^3=S^3-3SP=125-30=95\).`],
[R`Một mảnh vườn hình chữ nhật có chu vi 34 m, đường chéo 13 m. Tính diện tích mảnh vườn (m²).`, '60', R`\(x+y=17,\ x^2+y^2=169\Rightarrow2xy=289-169=120\Rightarrow xy=60\).`]
]
},
{
title: 'Đề luyện Hưng Yên số 2',
note: '(P) và (d), hệ thức lượng, con dốc, cánh diều, quả bóng, làm chung công việc, giảm giá hai lần.',
mc: [
[R`Biểu thức \(\dfrac1{\sqrt{x-1}}\) xác định khi`, [R`\(x\ge1\)`, R`\(x\gt1\)`, R`\(x\ne1\)`, R`\(x\lt1\)`], 1, R`Cần \(x-1\gt0\) (dưới căn không âm và mẫu khác 0).`],
[R`\(\sqrt{50}-\sqrt{18}\) bằng`, [R`\(\sqrt{32}\)`, R`\(2\sqrt2\)`, R`\(4\sqrt2\)`, R`\(8\)`], 1, R`\(5\sqrt2-3\sqrt2=2\sqrt2\).`],
[R`Trục căn thức ở mẫu của \(\dfrac1{\sqrt3+1}\) được`, [R`\(\sqrt3-1\)`, R`\(\frac{\sqrt3-1}2\)`, R`\(\frac{\sqrt3+1}2\)`, R`\(\frac{\sqrt3-1}4\)`], 1, R`Nhân cả tử và mẫu với \(\sqrt3-1\): mẫu bằng \(3-1=2\).`],
[R`Giá trị của \(\sqrt[3]8+\sqrt[3]{-1}\) là`, [R`1`, R`3`, R`\(-1\)`, R`7`], 0, R`\(2+(-1)=1\).`],
[R`Nghiệm của hệ \(\begin{cases}2x+y=5\\x-y=1\end{cases}\) là`, [R`\((1;3)\)`, R`\((2;1)\)`, R`\((3;-1)\)`, R`\((2;-1)\)`], 1, R`Cộng hai phương trình: \(3x=6\Rightarrow x=2,\ y=1\).`],
[R`Hệ phương trình nào vô nghiệm?`, [R`\(\begin{cases}x+y=1\\x-y=1\end{cases}\)`, R`\(\begin{cases}x+y=1\\2x+2y=2\end{cases}\)`, R`\(\begin{cases}x+y=1\\2x+2y=3\end{cases}\)`, R`\(\begin{cases}x-y=0\\x+y=2\end{cases}\)`], 2, R`Hai đường thẳng \(x+y=1\) và \(x+y=\frac32\) song song.`],
[R`Phương trình nào là phương trình bậc hai một ẩn?`, [R`\(2x^2-3=0\)`, R`\(0x^2+2x-1=0\)`, R`\(x^3+x=0\)`, R`\(\frac1{x^2}+1=0\)`], 0, R`Dạng \(ax^2+bx+c=0\) với \(a\ne0\).`],
[R`Phương trình \(x^2-4x+4=0\) có`, [R`hai nghiệm phân biệt`, R`nghiệm kép \(x=2\)`, R`nghiệm kép \(x=-2\)`, R`vô nghiệm`], 1, R`\((x-2)^2=0\).`],
[R`Tích hai nghiệm của phương trình \(x^2+3x-10=0\) là`, [R`3`, R`\(-3\)`, R`10`, R`\(-10\)`], 3, R`\(P=\frac ca=-10\).`],
[R`Phương trình \(x^2-2x+m=0\) có nghiệm kép khi`, [R`\(m=1\)`, R`\(m=-1\)`, R`\(m=2\)`, R`\(m=4\)`], 0, R`\(\Delta'=1-m=0\iff m=1\).`],
[R`Đồ thị hàm số \(y=ax^2\) đi qua điểm \(A(-1;3)\). Khi đó a bằng`, [R`\(-3\)`, R`\(3\)`, R`\(\frac13\)`, R`\(-\frac13\)`], 1, R`\(3=a\cdot(-1)^2\).`],
[R`Nghiệm của bất phương trình \(-2x+4\ge0\) là`, [R`\(x\ge2\)`, R`\(x\le2\)`, R`\(x\le-2\)`, R`\(x\ge-2\)`], 1, R`\(-2x\ge-4\iff x\le2\) (chia cho số âm, đổi chiều).`],
[R`Tam giác ABC vuông tại A có AC = 6 cm, \(\widehat B=30^\circ\). Độ dài BC là`, [R`3 cm`, R`\(6\sqrt3\) cm`, R`12 cm`, R`\(4\sqrt3\) cm`], 2, R`\(\sin B=\frac{AC}{BC}\Rightarrow BC=\frac6{0{,}5}=12\).`],
[R`Giá trị của \(\tan45^\circ+\cot45^\circ\) là`, [R`1`, R`2`, R`\(\sqrt2\)`, R`0`], 1, R`\(1+1=2\).`],
[R`Một con dốc dài 50 m, nghiêng \(8^\circ\) so với mặt đất. Đỉnh dốc cao khoảng`, [R`6,96 m`, R`7,03 m`, R`49,51 m`, R`6,30 m`], 0, R`\(h=50\sin8^\circ\approx6{,}96\) m.`],
[R`Góc tạo bởi tiếp tuyến và dây cung chắn cung \(100^\circ\) có số đo là`, [R`\(100^\circ\)`, R`\(50^\circ\)`, R`\(200^\circ\)`, R`\(80^\circ\)`], 1, R`Bằng nửa số đo cung bị chắn.`],
[R`Cho đường tròn (O; 5 cm) và đường thẳng d cách O một khoảng 3 cm. Khi đó d và (O)`, [R`không giao nhau`, R`tiếp xúc nhau`, R`cắt nhau tại hai điểm`, R`cắt nhau tại một điểm`], 2, R`\(d=3\lt R=5\).`],
[R`Hai tiếp tuyến tại A và B của (O) cắt nhau tại M, \(\widehat{AMB}=60^\circ\). Số đo \(\widehat{AOB}\) là`, [R`\(60^\circ\)`, R`\(120^\circ\)`, R`\(90^\circ\)`, R`\(150^\circ\)`], 1, R`Tứ giác MAOB có hai góc vuông: \(\widehat{AOB}=180^\circ-60^\circ\).`],
[R`Độ dài cung \(90^\circ\) của đường tròn bán kính 4 cm là`, [R`\(4\pi\) cm`, R`\(2\pi\) cm`, R`\(\pi\) cm`, R`\(8\pi\) cm`], 1, R`\(l=\frac{\pi\cdot4\cdot90}{180}=2\pi\).`],
[R`Diện tích hình vành khăn giới hạn bởi hai đường tròn đồng tâm bán kính 5 cm và 3 cm là`, [R`\(4\pi\) cm²`, R`\(16\pi\) cm²`, R`\(34\pi\) cm²`, R`\(2\pi\) cm²`], 1, R`\(\pi(25-9)=16\pi\).`],
[R`Mỗi góc trong của lục giác đều có số đo là`, [R`\(60^\circ\)`, R`\(108^\circ\)`, R`\(120^\circ\)`, R`\(135^\circ\)`], 2, R`\(\frac{(6-2)\cdot180^\circ}6=120^\circ\).`],
[R`Hình trụ có bán kính đáy 3 cm, diện tích xung quanh \(24\pi\) cm². Chiều cao hình trụ là`, [R`2 cm`, R`4 cm`, R`8 cm`, R`6 cm`], 1, R`\(2\pi\cdot3\cdot h=24\pi\Rightarrow h=4\).`],
[R`Hình nón có bán kính đáy 6 cm, chiều cao 8 cm. Độ dài đường sinh là`, [R`10 cm`, R`14 cm`, R`\(2\sqrt7\) cm`, R`12 cm`], 0, R`\(l=\sqrt{36+64}=10\).`],
[R`Diện tích mặt cầu có đường kính 10 cm là`, [R`\(400\pi\) cm²`, R`\(100\pi\) cm²`, R`\(25\pi\) cm²`, R`\(\frac{500\pi}3\) cm²`], 1, R`\(4\pi\cdot5^2=100\pi\).`],
[R`Lớp 9A có 40 học sinh, trong đó 12 học sinh đạt loại giỏi. Tỉ lệ học sinh giỏi là`, [R`12%`, R`30%`, R`40%`, R`25%`], 1, R`\(\frac{12}{40}=30\%\).`],
[R`Chọn ngẫu nhiên một số trong các số 1, 2, …, 20. Xác suất chọn được số chia hết cho 4 là`, [R`\(\frac15\)`, R`\(\frac14\)`, R`\(\frac1{20}\)`, R`\(\frac12\)`], 1, R`Các số 4, 8, 12, 16, 20: \(\frac5{20}=\frac14\).`]
],
tf: [
{ stem: R`Cho parabol \((P):y=x^2\) và đường thẳng \((d):y=2x+m\).`, items: [
  [R`Điểm \(M(-2;4)\) thuộc (P).`, true, R`\((-2)^2=4\).`],
  [R`Với \(m=3\), (d) cắt (P) tại hai điểm có hoành độ \(-1\) và 3.`, true, R`\(x^2-2x-3=0\iff x=-1\) hoặc \(x=3\).`],
  [R`(d) tiếp xúc với (P) khi \(m=1\).`, false, R`\(x^2-2x-m=0\) có nghiệm kép khi \(\Delta'=1+m=0\iff m=-1\).`],
  [R`(d) cắt (P) tại hai điểm nằm về hai phía trục tung khi \(m\gt0\).`, true, R`Cần \(x_1x_2=-m\lt0\iff m\gt0\).`]
]},
{ stem: R`Cho tam giác ABC vuông tại A, đường cao AH, AB = 6 cm, AC = 8 cm.`, items: [
  [R`BC = 10 cm.`, true, R`\(\sqrt{36+64}=10\).`],
  [R`AH = 4,8 cm.`, true, R`\(AH=\frac{AB\cdot AC}{BC}=4{,}8\).`],
  [R`BH = 3,8 cm.`, false, R`\(BH=\frac{AB^2}{BC}=3{,}6\) cm.`],
  [R`Tâm đường tròn đi qua A, B, C là điểm H.`, false, R`Tâm là trung điểm cạnh huyền BC.`]
]}
],
sa: [
[R`Tính tổng các nghiệm dương của phương trình \(x^4-13x^2+36=0\).`, '5', R`\(t=x^2\): \(t^2-13t+36=0\Rightarrow t=4;9\Rightarrow x=\pm2;\pm3\). Tổng nghiệm dương \(2+3=5\).`],
[R`Hai người cùng làm thì xong công việc trong 6 ngày. Nếu làm một mình, người thứ nhất xong sớm hơn người thứ hai 5 ngày. Người thứ nhất làm một mình hết bao nhiêu ngày?`, '10', R`\(\frac1x+\frac1{x+5}=\frac16\iff x^2-7x-30=0\iff x=10\).`],
[R`Một cánh diều có dây dài 80 m, dây tạo với mặt đất góc \(50^\circ\) (coi dây căng thẳng). Diều bay cao bao nhiêu mét so với mặt đất? (làm tròn đến hàng đơn vị)`, '61', R`\(80\sin50^\circ\approx61{,}3\) m.`],
[R`Quả bóng đá có đường kính 22 cm. Tính diện tích da làm vỏ bóng (cm², lấy \(\pi\approx3{,}14\), làm tròn đến hàng đơn vị).`, '1520', R`\(4\pi r^2=4\cdot3{,}14\cdot121=1519{,}76\approx1520\).`],
[R`Tìm m để phương trình \(x^2-4x+m=0\) có hai nghiệm thoả mãn \(3x_1+x_2=10\).`, '3', R`\(x_1+x_2=4\). Trừ: \(2x_1=6\Rightarrow x_1=3,\ x_2=1\Rightarrow m=x_1x_2=3\).`],
[R`Một ti vi niêm yết 15 triệu đồng, được giảm 10%, sau đó giảm tiếp 5% trên giá đã giảm. Người mua phải trả bao nhiêu nghìn đồng?`, '12825', R`\(15000\cdot0{,}9\cdot0{,}95=12825\) nghìn đồng.`]
]
},
{
title: 'Đề luyện Hưng Yên số 3',
note: 'Rút gọn có đúng sai, hộp chứa quả bóng, bóng toà nhà, ngọn hải đăng, rút thẻ, mặt bàn tròn.',
mc: [
[R`Với \(x\lt0\), \(\sqrt{x^2}\) bằng`, [R`\(x\)`, R`\(-x\)`, R`\(x^2\)`, R`\(\pm x\)`], 1, R`\(\sqrt{x^2}=|x|=-x\) khi \(x\lt0\).`],
[R`\(\dfrac{\sqrt{27}}{\sqrt3}\) bằng`, [R`9`, R`3`, R`\(3\sqrt3\)`, R`\(\sqrt3\)`], 1, R`\(\sqrt{\frac{27}3}=\sqrt9=3\).`],
[R`Giá trị của \((2-\sqrt3)(2+\sqrt3)\) là`, [R`1`, R`7`, R`\(4-\sqrt3\)`, R`\(-1\)`], 0, R`\(4-3=1\).`],
[R`Với \(a\ge0\), \(\sqrt{4a^2}\) bằng`, [R`\(4a\)`, R`\(2a\)`, R`\(-2a\)`, R`\(2a^2\)`], 1, R`\(\sqrt{(2a)^2}=|2a|=2a\).`],
[R`Cặp số \((1;-1)\) là nghiệm của phương trình nào?`, [R`\(x+y=2\)`, R`\(3x+2y=1\)`, R`\(2x-y=1\)`, R`\(x-2y=-1\)`], 1, R`\(3-2=1\).`],
[R`Nghiệm của hệ \(\begin{cases}3x-2y=4\\x+2y=4\end{cases}\) là`, [R`\((2;1)\)`, R`\((1;2)\)`, R`\((2;-1)\)`, R`\((0;2)\)`], 0, R`Cộng hai phương trình: \(4x=8\Rightarrow x=2,\ y=1\).`],
[R`Phương trình \(5x^2+2x-7=0\) có nghiệm là`, [R`1 và \(\frac75\)`, R`1 và \(-\frac75\)`, R`\(-1\) và \(\frac75\)`, R`\(-1\) và \(-\frac75\)`], 1, R`\(a+b+c=0\) nên \(x_1=1,\ x_2=\frac ca=-\frac75\).`],
[R`Phương trình \(x^2-3x+5=0\)`, [R`có hai nghiệm phân biệt`, R`có nghiệm kép`, R`vô nghiệm`, R`có hai nghiệm trái dấu`], 2, R`\(\Delta=9-20\lt0\).`],
[R`Hai số có tổng bằng 7 và tích bằng 12 là nghiệm của phương trình`, [R`\(x^2+7x+12=0\)`, R`\(x^2-7x+12=0\)`, R`\(x^2-12x+7=0\)`, R`\(x^2-7x-12=0\)`], 1, R`Hai số có tổng S, tích P là nghiệm của \(x^2-Sx+P=0\).`],
[R`Đồ thị hàm số \(y=ax^2\) đi qua điểm \((2;-8)\). Giá trị của a là`, [R`\(2\)`, R`\(-2\)`, R`\(-4\)`, R`\(4\)`], 1, R`\(-8=4a\).`],
[R`Nghiệm của bất phương trình \(2(x-1)\lt x+3\) là`, [R`\(x\lt5\)`, R`\(x\gt5\)`, R`\(x\lt1\)`, R`\(x\lt4\)`], 0, R`\(2x-2\lt x+3\iff x\lt5\).`],
[R`Bạn An có 200 nghìn đồng, mua vở giá 12 nghìn đồng một quyển. An mua được nhiều nhất bao nhiêu quyển?`, [R`15`, R`16`, R`17`, R`18`], 1, R`\(12x\le200\iff x\le16{,}6\dots\), lấy số nguyên lớn nhất là 16.`],
[R`\(\cos60^\circ\) bằng`, [R`\(\frac{\sqrt3}2\)`, R`\(\frac12\)`, R`\(\frac{\sqrt2}2\)`, R`1`], 1, R`Giá trị đặc biệt.`],
[R`Góc nhọn \(\alpha\) có \(\sin\alpha=0{,}6\). Khi đó \(\cos\alpha\) bằng`, [R`0,4`, R`0,8`, R`0,64`, R`0,75`], 1, R`\(\cos\alpha=\sqrt{1-0{,}36}=0{,}8\).`],
[R`Bóng của một toà nhà trên mặt đất dài 30 m khi tia nắng tạo với mặt đất góc \(42^\circ\). Chiều cao toà nhà khoảng`, [R`27,01 m`, R`20,07 m`, R`22,29 m`, R`33,32 m`], 0, R`\(30\tan42^\circ\approx27{,}01\) m.`],
[R`Tứ giác nội tiếp được đường tròn nếu`, [R`có hai góc kề bằng nhau`, R`tổng hai góc đối bằng \(180^\circ\)`, R`có hai cạnh đối song song`, R`có hai đường chéo bằng nhau`], 1, R`Dấu hiệu nhận biết tứ giác nội tiếp.`],
[R`Cho \(\widehat{BAC}=35^\circ\) là góc nội tiếp của (O). Số đo góc ở tâm \(\widehat{BOC}\) là`, [R`\(35^\circ\)`, R`\(70^\circ\)`, R`\(17{,}5^\circ\)`, R`\(145^\circ\)`], 1, R`Góc ở tâm gấp đôi góc nội tiếp cùng chắn một cung.`],
[R`MA, MB là hai tiếp tuyến của (O) (A, B là tiếp điểm), MA = 6 cm. Độ dài MB là`, [R`3 cm`, R`6 cm`, R`12 cm`, R`\(6\sqrt2\) cm`], 1, R`Hai tiếp tuyến cắt nhau thì hai đoạn tiếp tuyến bằng nhau.`],
[R`Đường tròn có chu vi \(10\pi\) cm thì có diện tích là`, [R`\(100\pi\) cm²`, R`\(25\pi\) cm²`, R`\(10\pi\) cm²`, R`\(50\pi\) cm²`], 1, R`\(2\pi R=10\pi\Rightarrow R=5\), \(S=25\pi\).`],
[R`Diện tích hình quạt tròn bán kính 4 cm, góc ở tâm \(90^\circ\) là`, [R`\(4\pi\) cm²`, R`\(2\pi\) cm²`, R`\(16\pi\) cm²`, R`\(8\pi\) cm²`], 0, R`\(\frac{16\pi}4=4\pi\).`],
[R`Phép quay tâm O góc \(90^\circ\) (O là tâm hình vuông ABCD) biến hình vuông ABCD thành`, [R`một hình thoi`, R`chính nó`, R`một hình chữ nhật khác`, R`một tam giác`], 1, R`Hình vuông có \(\frac{360^\circ}4=90^\circ\) nên giữ nguyên.`],
[R`Tỉ số thể tích của hình cầu bán kính 1 cm và hình cầu bán kính 2 cm là`, [R`\(\frac12\)`, R`\(\frac14\)`, R`\(\frac18\)`, R`\(\frac16\)`], 2, R`Thể tích tỉ lệ với lập phương bán kính: \(\left(\frac12\right)^3\).`],
[R`Hình trụ có bán kính đáy và chiều cao cùng bằng 3 cm. Thể tích hình trụ là`, [R`\(9\pi\) cm³`, R`\(27\pi\) cm³`, R`\(18\pi\) cm³`, R`\(81\pi\) cm³`], 1, R`\(\pi\cdot9\cdot3=27\pi\).`],
[R`Hình nón có thể tích \(12\pi\) cm³ và bán kính đáy 3 cm. Chiều cao hình nón là`, [R`\(\frac43\) cm`, R`4 cm`, R`12 cm`, R`3 cm`], 1, R`\(\frac13\pi\cdot9\cdot h=12\pi\Rightarrow h=4\).`],
[R`Biểu đồ hình quạt gồm bốn nhóm A, B, C, D chiếm lần lượt 35%, 25%, x%, 15%. Giá trị của x là`, [R`15`, R`20`, R`25`, R`30`], 2, R`\(100-35-25-15=25\).`],
[R`Tung một đồng xu cân đối hai lần. Xác suất có ít nhất một lần xuất hiện mặt ngửa là`, [R`\(\frac12\)`, R`\(\frac14\)`, R`\(\frac34\)`, R`1`], 2, R`Chỉ có SS là không có mặt ngửa: \(1-\frac14\).`]
],
tf: [
{ stem: R`Cho biểu thức \(P=\dfrac{\sqrt x}{\sqrt x-2}-\dfrac{4}{x-2\sqrt x}\).`, items: [
  [R`Điều kiện xác định của P là \(x\gt0,\ x\ne4\).`, true, R`Cần \(\sqrt x\ne0\) và \(\sqrt x\ne2\).`],
  [R`Rút gọn được \(P=\dfrac{\sqrt x+2}{\sqrt x}\).`, true, R`\(P=\frac{x-4}{\sqrt x(\sqrt x-2)}=\frac{\sqrt x+2}{\sqrt x}\).`],
  [R`Khi \(x=9\) thì \(P=\frac52\).`, false, R`\(P=\frac{3+2}3=\frac53\).`],
  [R`\(P\gt1\) với mọi x thoả mãn điều kiện xác định.`, true, R`\(P=1+\frac2{\sqrt x}\gt1\).`]
]},
{ stem: R`Một hộp hình trụ chứa vừa khít một quả bóng bán kính 5 cm (quả bóng tiếp xúc với hai đáy và mặt xung quanh của hộp).`, items: [
  [R`Chiều cao của hộp là 10 cm.`, true, R`Chiều cao bằng đường kính quả bóng.`],
  [R`Thể tích quả bóng là \(\frac{500\pi}3\) cm³.`, true, R`\(\frac43\pi\cdot125\).`],
  [R`Thể tích của hộp là \(500\pi\) cm³.`, false, R`\(\pi\cdot25\cdot10=250\pi\) cm³.`],
  [R`Phần không gian trống trong hộp bằng \(\frac13\) thể tích hộp.`, true, R`\(250\pi-\frac{500\pi}3=\frac{250\pi}3=\frac13\cdot250\pi\).`]
]}
],
sa: [
[R`Tìm nghiệm dương của phương trình \(x^2+2x-15=0\).`, '3', R`\((x-3)(x+5)=0\).`],
[R`Một ô tô đi quãng đường 150 km. Nếu vận tốc tăng thêm 10 km/h thì đến sớm hơn 30 phút. Tính vận tốc ban đầu của ô tô (km/h).`, '50', R`\(\frac{150}x-\frac{150}{x+10}=\frac12\iff x^2+10x-3000=0\iff x=50\).`],
[R`Hộp có 20 thẻ đánh số từ 1 đến 20. Rút ngẫu nhiên một thẻ. Tính xác suất rút được thẻ có số chia hết cho 3 (viết dạng số thập phân).`, '0,3', R`Các số 3, 6, 9, 12, 15, 18: \(\frac6{20}=0{,}3\).`],
[R`Từ đỉnh ngọn hải đăng cao 40 m, người ta nhìn hai chiếc thuyền ở cùng một phía với góc hạ \(30^\circ\) và \(45^\circ\). Tính khoảng cách giữa hai thuyền (m, làm tròn đến hàng phần mười).`, '29,3', R`Khoảng cách tới chân tháp: \(40\sqrt3\) và 40. Hiệu \(40(\sqrt3-1)\approx29{,}3\) m.`],
[R`Gọi \(x_1,x_2\) là hai nghiệm của \(x^2-6x+4=0\). Tính \((x_1-x_2)^2\).`, '20', R`\((x_1-x_2)^2=S^2-4P=36-16=20\).`],
[R`Một mặt bàn hình tròn có đường kính 1,2 m. Tính diện tích mặt bàn (m², lấy \(\pi\approx3{,}14\), làm tròn đến hàng phần trăm).`, '1,13', R`\(3{,}14\cdot0{,}6^2=1{,}1304\approx1{,}13\).`]
]
}
];
