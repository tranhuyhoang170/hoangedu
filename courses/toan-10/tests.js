// Đề kiểm tra Toán 10 theo định dạng trắc nghiệm mới (12 câu nhiều lựa chọn, 4 câu đúng/sai, 6 câu trả lời ngắn).
const R = String.raw;

export const testFormat = {
  minutes: 90, mcPts: 0.25, saPts: 0.5,
  parts: [
    ['Phần I. Trắc nghiệm nhiều phương án lựa chọn', '12 câu, mỗi câu đúng 0,25 điểm (3 điểm).'],
    ['Phần II. Trắc nghiệm đúng sai', '4 câu, mỗi câu 4 ý. Đúng 1 ý 0,1 điểm, 2 ý 0,25 điểm, 3 ý 0,5 điểm, cả 4 ý 1 điểm (4 điểm).'],
    ['Phần III. Trắc nghiệm trả lời ngắn', '6 câu, mỗi câu đúng 0,5 điểm (3 điểm). Ghi kết quả là một số, dùng dấu phẩy cho số thập phân.']
  ]
};

export const tests = [
{
title: 'Đề kiểm tra Toán 10 số 1 (học kì I)',
note: 'Mệnh đề, tập hợp, bất phương trình hai ẩn, hàm số bậc hai, hệ thức lượng, vectơ.',
mc: [
['Câu nào sau đây là một mệnh đề?', ['Hôm nay trời đẹp quá!', R`\(x+1\gt2\)`, '2 là số nguyên tố.', 'Bạn học lớp mấy?'], 2, 'Câu khẳng định có tính đúng sai xác định. “x + 1 > 2” là mệnh đề chứa biến.'],
[R`Cho \(A=\{1;2;3;4\}\), \(B=\{3;4;5\}\). Tập \(A\cap B\) là`, [R`\(\{3;4\}\)`, R`\(\{1;2;3;4;5\}\)`, R`\(\{1;2\}\)`, R`\(\{5\}\)`], 0, 'Các phần tử thuộc cả hai tập.'],
[R`Cho \(A=[-2;3)\), \(B=(1;5]\). Tập \(A\cup B\) là`, [R`\((1;3)\)`, R`\([-2;5]\)`, R`\([-2;1]\)`, R`\((3;5]\)`], 1, 'Vẽ trục số, lấy toàn bộ phần thuộc ít nhất một tập.'],
[R`Tập \(\{a;b;c\}\) có bao nhiêu tập con?`, ['3', '6', '8', '9'], 2, R`\(2^3=8\).`],
[R`Điểm nào thuộc miền nghiệm của bất phương trình \(2x-y\gt1\)?`, [R`\((0;0)\)`, R`\((1;0)\)`, R`\((0;-1)\)`, R`\((1;1)\)`], 1, R`\(2\cdot1-0=2\gt1\). Các điểm còn lại cho 0, 1, 1, không lớn hơn 1.`],
[R`Đỉnh của parabol \(y=x^2-6x+5\) là`, [R`\((3;-4)\)`, R`\((-3;32)\)`, R`\((3;4)\)`, R`\((6;5)\)`], 0, R`\(x=-\frac b{2a}=3\), \(y=9-18+5=-4\).`],
[R`Hàm số \(y=-2x^2+4x+1\) đồng biến trên khoảng`, [R`\((1;+\infty)\)`, R`\((-\infty;1)\)`, R`\((-\infty;-1)\)`, R`\((-1;+\infty)\)`], 1, R`\(a\lt0\), đỉnh tại \(x=1\): đồng biến bên trái đỉnh.`],
[R`Tập xác định của hàm số \(y=\sqrt{x-2}\) là`, [R`\((2;+\infty)\)`, R`\([2;+\infty)\)`, R`\((-\infty;2]\)`, R`\(\mathbb R\)`], 1, R`\(x-2\ge0\).`],
[R`Giá trị của \(\sin150^\circ\) là`, [R`\(\frac12\)`, R`\(-\frac12\)`, R`\(\frac{\sqrt3}2\)`, R`\(-\frac{\sqrt3}2\)`], 0, R`\(\sin150^\circ=\sin30^\circ=\frac12\).`],
[R`Tam giác ABC có \(AC=3\), \(AB=5\), \(\widehat A=120^\circ\). Độ dài BC là`, ['7', R`\(\sqrt{19}\)`, '8', R`\(\sqrt{34}\)`], 0, R`\(BC^2=9+25-2\cdot3\cdot5\cdot\left(-\frac12\right)=49\).`],
[R`Tam giác ABC có \(AB=6\), \(AC=8\), \(\widehat A=30^\circ\). Diện tích tam giác là`, ['24', '12', R`\(12\sqrt3\)`, '48'], 1, R`\(S=\frac12\cdot6\cdot8\cdot\sin30^\circ=12\).`],
[R`Cho hình bình hành ABCD. Khẳng định nào đúng?`, [R`\(\vec{AB}+\vec{AD}=\vec{AC}\)`, R`\(\vec{AB}+\vec{AD}=\vec{BD}\)`, R`\(\vec{AB}=\vec{CD}\)`, R`\(\vec{AB}+\vec{BC}=\vec{CA}\)`], 0, 'Quy tắc hình bình hành.']
],
tf: [
{ stem: R`Cho hàm số \(f(x)=x^2-4x+3\).`, items: [
  [R`Đồ thị có đỉnh \(I(2;-1)\).`, true, R`\(f(2)=4-8+3=-1\).`],
  [R`\(f(x)\lt0\iff1\lt x\lt3\).`, true, 'Hai nghiệm 1 và 3, a > 0 nên âm ở trong khoảng nghiệm.'],
  [R`Hàm số nghịch biến trên \((2;+\infty)\).`, false, 'a > 0 nên hàm số đồng biến bên phải đỉnh.'],
  [R`Giá trị lớn nhất của \(f(x)\) trên đoạn \([0;3]\) bằng 3.`, true, R`\(f(0)=3\), \(f(2)=-1\), \(f(3)=0\).`]] },
{ stem: R`Cho tam giác ABC có \(AB=5\), \(AC=8\), \(\widehat A=60^\circ\).`, items: [
  [R`\(BC=7\).`, true, R`\(BC^2=25+64-2\cdot5\cdot8\cdot\frac12=49\).`],
  ['Diện tích tam giác ABC bằng 20.', false, R`\(S=\frac12\cdot5\cdot8\cdot\frac{\sqrt3}2=10\sqrt3\approx17{,}3\).`],
  [R`Bán kính đường tròn ngoại tiếp \(R=\frac{7\sqrt3}3\).`, true, R`\(R=\frac{BC}{2\sin A}=\frac7{\sqrt3}=\frac{7\sqrt3}3\).`],
  ['Góc B là góc tù.', false, R`\(\cos B=\frac{BC^2+AB^2-AC^2}{2\cdot BC\cdot AB}=\frac{49+25-64}{70}=\frac17\gt0\): góc B nhọn.`]] },
{ stem: R`Trong mặt phẳng toạ độ, cho \(\vec a=(2;-1)\), \(\vec b=(1;3)\).`, items: [
  [R`\(\vec a+\vec b=(3;2)\).`, true, 'Cộng từng toạ độ.'],
  [R`\(\vec a\cdot\vec b=-1\).`, true, R`\(2\cdot1+(-1)\cdot3=-1\).`],
  [R`\(|\vec a|=\sqrt5\).`, true, R`\(\sqrt{4+1}\).`],
  [R`\(\vec a\perp\vec b\).`, false, 'Tích vô hướng khác 0.']] },
{ stem: R`Cho \(A=\{x\in\mathbb R\mid x^2-5x+4=0\}\) và \(B=\{x\in\mathbb N\mid x\lt4\}\).`, items: [
  [R`\(A=\{1;4\}\).`, true, 'Giải phương trình được x = 1, x = 4.'],
  [R`\(A\cap B=\{1\}\).`, true, R`\(B=\{0;1;2;3\}\).`],
  ['Tập B có 4 phần tử.', true, '0, 1, 2, 3.'],
  [R`\(A\cup B\) có 6 phần tử.`, false, R`\(A\cup B=\{0;1;2;3;4\}\) có 5 phần tử.`]] }
],
sa: [
[R`Tìm giá trị lớn nhất của \(F=3x+2y\) trên miền \(x\ge0,\ y\ge0,\ x+y\le5,\ x\le3\).`, '13', R`Các đỉnh (0;0), (3;0), (3;2), (0;5); F lần lượt 0, 9, 13, 10.`],
['Tam giác có ba cạnh 5, 12, 13. Tính diện tích tam giác.', '30', R`\(5^2+12^2=13^2\) nên tam giác vuông: \(S=\frac12\cdot5\cdot12=30\).`],
[R`Từ điểm A cách chân tháp 40 m, nhìn đỉnh tháp dưới góc \(35^\circ\) so với phương nằm ngang. Tính chiều cao tháp (mét, làm tròn đến hàng đơn vị).`, '28', R`\(h=40\tan35^\circ\approx28{,}0\).`],
[R`Quả bóng được ném lên có độ cao \(h(t)=-5t^2+20t+1\) (mét). Độ cao lớn nhất của quả bóng là bao nhiêu mét?`, '21', R`Đỉnh tại \(t=2\): \(h=-20+40+1=21\).`],
[R`Có bao nhiêu giá trị nguyên của m để \(x^2-2mx+4\gt0\) với mọi \(x\in\mathbb R\)?`, '3', R`\(\Delta'=m^2-4\lt0\iff-2\lt m\lt2\): m ∈ {−1; 0; 1}.`],
[R`Cho tam giác đều ABC cạnh 4. Tính \(\vec{AB}\cdot\vec{AC}\).`, '8', R`\(4\cdot4\cdot\cos60^\circ=8\).`]
]},
{
title: 'Đề kiểm tra Toán 10 số 2 (học kì II)',
note: 'Tam thức bậc hai, phương trình chứa căn, toạ độ, đường thẳng, đường tròn, elip, tổ hợp, nhị thức Newton, xác suất, thống kê.',
mc: [
[R`Tam thức \(f(x)=x^2-2x+3\)`, [R`luôn dương với mọi x`, 'luôn âm với mọi x', 'có hai nghiệm phân biệt', 'đổi dấu tại x = 1'], 0, R`\(\Delta'=1-3\lt0\) và a > 0.`],
[R`Tập nghiệm của bất phương trình \(x^2-3x-4\le0\) là`, [R`\([-1;4]\)`, R`\((-\infty;-1]\cup[4;+\infty)\)`, R`\([-4;1]\)`, R`\((-1;4)\)`], 0, 'Nghiệm −1 và 4; a > 0 nên không dương ở đoạn giữa.'],
['Số cách xếp 5 bạn vào một hàng ngang là', ['25', '120', '60', '5'], 1, R`\(P_5=5!=120\).`],
[R`Giá trị của \(C_7^3\) là`, ['35', '210', '21', '7'], 0, R`\(\frac{7\cdot6\cdot5}{3!}=35\).`],
['Số cách chọn 1 lớp trưởng và 1 bí thư từ 6 bạn (một bạn không giữ hai chức) là', ['12', '15', '30', '36'], 2, R`\(A_6^2=30\) vì có thứ tự chức vụ.`],
[R`Hệ số của \(x^2\) trong khai triển \((x+2)^4\) là`, ['6', '12', '24', '16'], 2, R`\(C_4^2\cdot2^2=24\).`],
[R`Đường thẳng đi qua \(M(1;2)\) có vectơ pháp tuyến \(\vec n=(3;-1)\) có phương trình`, [R`\(3x-y-1=0\)`, R`\(3x-y+1=0\)`, R`\(x+3y-7=0\)`, R`\(3x+y-5=0\)`], 0, R`\(3(x-1)-(y-2)=0\).`],
[R`Đường tròn \((x-1)^2+(y+2)^2=9\) có tâm và bán kính là`, [R`\(I(1;-2),\ R=3\)`, R`\(I(-1;2),\ R=3\)`, R`\(I(1;-2),\ R=9\)`, R`\(I(-1;2),\ R=9\)`], 0, 'Đọc trực tiếp từ dạng chính tắc.'],
[R`Khoảng cách từ gốc toạ độ O đến đường thẳng \(3x+4y-10=0\) là`, ['2', '10', '5', R`\(\frac25\)`], 0, R`\(\frac{|-10|}{\sqrt{9+16}}=2\).`],
['Gieo một đồng xu cân đối hai lần. Xác suất cả hai lần xuất hiện mặt ngửa là', [R`\(\frac12\)`, R`\(\frac14\)`, R`\(\frac34\)`, R`\(\frac13\)`], 1, 'Không gian mẫu có 4 kết quả, chỉ 1 kết quả NN.'],
['Số trung bình của mẫu số liệu 3, 5, 7, 9, 11 là', ['5', '7', '9', '35'], 1, R`\(\frac{35}5=7\).`],
[R`Elip \(\frac{x^2}{16}+\frac{y^2}9=1\) có độ dài trục lớn bằng`, ['4', '8', '6', '16'], 1, R`\(a=4\), trục lớn \(2a=8\).`]
],
tf: [
{ stem: R`Cho phương trình \(\sqrt{x+3}=x-3\).`, items: [
  [R`Điều kiện để phương trình có nghiệm là \(x\ge3\).`, true, 'Vế phải phải không âm.'],
  [R`Bình phương hai vế được \(x^2-7x+6=0\).`, true, R`\(x+3=x^2-6x+9\).`],
  ['Phương trình đã cho có hai nghiệm.', false, R`x = 1 bị loại vì \(1\lt3\).`],
  ['Nghiệm của phương trình là x = 6.', true, R`\(\sqrt9=3=6-3\).`]] },
{ stem: 'Một hộp có 5 bi đỏ và 3 bi xanh. Lấy ngẫu nhiên đồng thời 2 bi.', items: [
  ['Số phần tử của không gian mẫu là 28.', true, R`\(C_8^2=28\).`],
  [R`Xác suất lấy được 2 bi đỏ là \(\frac5{14}\).`, true, R`\(\frac{C_5^2}{28}=\frac{10}{28}\).`],
  [R`Xác suất lấy được 2 bi khác màu là \(\frac{15}{56}\).`, false, R`\(\frac{5\cdot3}{28}=\frac{15}{28}\).`],
  [R`Xác suất lấy được ít nhất 1 bi xanh là \(\frac9{14}\).`, true, R`\(1-\frac{10}{28}=\frac{18}{28}\).`]] },
{ stem: R`Trong mặt phẳng Oxy, cho \(A(1;2)\), \(B(3;-2)\), \(C(-1;0)\).`, items: [
  ['Trung điểm của AB là (2; 0).', true, R`\(\left(\frac{1+3}2;\frac{2-2}2\right)\).`],
  [R`\(AB=2\sqrt5\).`, true, R`\(\sqrt{2^2+4^2}=\sqrt{20}\).`],
  [R`Đường thẳng AB có phương trình \(x+2y-4=0\).`, false, R`\(\vec{AB}=(2;-4)\), pháp tuyến (2; 1): \(2x+y-4=0\).`],
  ['Trọng tâm tam giác ABC là G(1; 0).', true, R`\(\left(\frac{1+3-1}3;\frac{2-2+0}3\right)\).`]] },
{ stem: 'Cho mẫu số liệu: 2, 4, 4, 6, 8, 12.', items: [
  ['Số trung bình là 6.', true, R`\(\frac{36}6=6\).`],
  ['Trung vị là 6.', false, R`n chẵn: \(\frac{4+6}2=5\).`],
  ['Mốt là 4.', true, '4 xuất hiện nhiều nhất.'],
  ['Khoảng biến thiên là 10.', true, '12 − 2 = 10.']] }
],
sa: [
['Có bao nhiêu số tự nhiên chẵn có ba chữ số khác nhau được lập từ các chữ số 1, 2, 3, 4, 5?', '24', R`Chữ số hàng đơn vị: 2 cách (2 hoặc 4); hai chữ số còn lại: \(A_4^2=12\). Tổng 24.`],
['Lớp có 15 nam và 10 nữ. Có bao nhiêu cách chọn 3 bạn có cả nam và nữ?', '1725', R`\(C_{25}^3-C_{15}^3-C_{10}^3=2300-455-120=1725\).`],
[R`Tìm hệ số của \(x^3\) trong khai triển \((2x-1)^5\).`, '80', R`\(C_5^2(2x)^3(-1)^2=10\cdot8x^3\).`],
['Gieo hai con xúc xắc cân đối. Tính xác suất tổng số chấm không nhỏ hơn 10 (làm tròn đến hàng phần trăm).', '0,17', R`Có 6 kết quả: (4;6), (6;4), (5;5), (5;6), (6;5), (6;6). \(\frac6{36}\approx0{,}17\).`],
[R`Tính bán kính đường tròn \(x^2+y^2-6x+8y=0\).`, '5', R`\(R=\sqrt{9+16-0}=5\).`],
[R`Hai tàu cùng rời cảng, đi thẳng theo hai hướng hợp với nhau góc \(60^\circ\), vận tốc 30 km/h và 40 km/h. Sau 1 giờ hai tàu cách nhau bao nhiêu km (làm tròn đến hàng đơn vị)?`, '36', R`\(d^2=30^2+40^2-2\cdot30\cdot40\cdot\cos60^\circ=1300\), \(d\approx36{,}06\).`]
]}
];
