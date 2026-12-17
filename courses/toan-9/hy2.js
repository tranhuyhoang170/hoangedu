// Đề luyện Hưng Yên số 4, 5 (cùng định dạng với hy.js).
const R = String.raw;
// m(đề, [đúng, nhiễu1, nhiễu2, nhiễu3], vị trí đáp án đúng, giải thích)
const m = (q, opts, pos, why) => { const o = opts.slice(1); o.splice(pos, 0, opts[0]); return [q, o, pos, why]; };

export const hyExams2 = [
{
title: 'Đề luyện Hưng Yên số 4',
note: 'Rút gọn có tham số nguyên, nhãn lồng và vải, mảnh vườn, cột cờ, bồn nước hình trụ, tần số tương đối.',
mc: [
m(R`Điều kiện xác định của \(\sqrt{2x-4}\) là`, [R`\(x\ge2\)`, R`\(x\gt2\)`, R`\(x\le2\)`, R`\(x\ge-2\)`], 2, R`\(2x-4\ge0\iff x\ge2\).`),
m(R`Giá trị của \(\sqrt{12}+\sqrt{27}-\sqrt{48}\) là`, [R`\(\sqrt3\)`, R`\(2\sqrt3\)`, R`\(0\)`, R`\(5\sqrt3\)`], 1, R`\(2\sqrt3+3\sqrt3-4\sqrt3=\sqrt3\).`),
m(R`Giá trị của \(\sqrt[3]{-8}+\sqrt{16}\) là`, [R`\(2\)`, R`\(6\)`, R`\(-6\)`, R`\(-2\)`], 0, R`\(-2+4=2\).`),
m(R`Trục căn thức ở mẫu: \(\dfrac2{\sqrt3-1}\) bằng`, [R`\(\sqrt3+1\)`, R`\(\sqrt3-1\)`, R`\(2(\sqrt3+1)\)`, R`\(\frac{\sqrt3+1}2\)`], 3, R`\(\frac{2(\sqrt3+1)}{3-1}=\sqrt3+1\).`),
m('Phương trình nào là phương trình bậc nhất hai ẩn?', [R`\(x+2y=3\)`, R`\(x^2+y=1\)`, R`\(xy=2\)`, R`\(\frac1x+y=0\)`], 2, 'Dạng ax + by = c với a, b không đồng thời bằng 0.'),
m(R`Nghiệm của hệ \(\begin{cases}2x+y=5\\x-y=1\end{cases}\) là`, [R`\((2;1)\)`, R`\((1;2)\)`, R`\((3;-1)\)`, R`\((2;-1)\)`], 0, R`Cộng hai phương trình: \(3x=6\Rightarrow x=2,\ y=1\).`),
m(R`Nghiệm của bất phương trình \(3x-6\gt0\) là`, [R`\(x\gt2\)`, R`\(x\lt2\)`, R`\(x\gt-2\)`, R`\(x\ge2\)`], 1, R`\(3x\gt6\iff x\gt2\).`),
m(R`Nghiệm của phương trình \((x-1)(2x+4)=0\) là`, [R`\(x=1;\ x=-2\)`, R`\(x=-1;\ x=2\)`, R`\(x=1;\ x=2\)`, R`\(x=1;\ x=-4\)`], 3, R`\(x-1=0\) hoặc \(2x+4=0\).`),
m(R`Điều kiện xác định của phương trình \(\dfrac1{x-2}+3=\dfrac x{x+1}\) là`, [R`\(x\ne2,\ x\ne-1\)`, R`\(x\ne2\)`, R`\(x\ne-1\)`, R`\(x\ne-2,\ x\ne1\)`], 2, 'Các mẫu khác 0.'),
m(R`Điểm nào thuộc đồ thị hàm số \(y=-2x^2\)?`, [R`\((1;-2)\)`, R`\((1;2)\)`, R`\((-1;2)\)`, R`\((2;-4)\)`], 0, R`\(-2\cdot1^2=-2\).`),
m(R`Đồ thị hàm số \(y=ax^2\) đi qua \(A(2;8)\). Giá trị của a là`, [R`\(2\)`, R`\(4\)`, R`\(\frac12\)`, R`\(16\)`], 3, R`\(8=4a\Rightarrow a=2\).`),
m(R`Phương trình \(x^2-5x+6=0\) có hai nghiệm là`, ['2 và 3', '−2 và −3', '1 và 6', '−1 và 6'], 1, R`\((x-2)(x-3)=0\).`),
m(R`Biệt thức \(\Delta\) của phương trình \(2x^2-3x-5=0\) bằng`, ['49', '−31', '31', '1'], 2, R`\(\Delta=9+40=49\).`),
m(R`Phương trình \(x^2+3x-10=0\) có tổng hai nghiệm bằng`, [R`\(-3\)`, R`\(3\)`, R`\(-10\)`, R`\(10\)`], 0, R`Vi-ét: \(x_1+x_2=-\frac ba=-3\).`),
m('Phương trình nào có hai nghiệm trái dấu?', [R`\(x^2-2x-7=0\)`, R`\(x^2-2x+1=0\)`, R`\(x^2+5x+6=0\)`, R`\(2x^2+x+3=0\)`], 3, R`\(ac=-7\lt0\).`),
m(R`Phương trình \(x^2-2x+m=0\) có nghiệm kép khi`, [R`\(m=1\)`, R`\(m=-1\)`, R`\(m=2\)`, R`\(m=0\)`], 1, R`\(\Delta'=1-m=0\).`),
m(R`Tam giác ABC vuông tại A có \(AB=6\), \(AC=8\). Giá trị \(\sin B\) là`, [R`\(0{,}8\)`, R`\(0{,}6\)`, R`\(0{,}75\)`, R`\(\frac43\)`], 0, R`\(BC=10\), \(\sin B=\frac{AC}{BC}=0{,}8\).`),
m(R`Cho góc nhọn \(\alpha\) có \(\sin\alpha=0{,}6\). Khi đó \(\cos\alpha\) bằng`, [R`\(0{,}8\)`, R`\(0{,}4\)`, R`\(0{,}64\)`, R`\(0{,}75\)`], 2, R`\(\cos\alpha=\sqrt{1-0{,}36}=0{,}8\).`),
m('Một chiếc thang dài 4 m dựa vào tường, chân thang cách chân tường 2 m. Góc tạo bởi thang và mặt đất là', [R`\(60^\circ\)`, R`\(30^\circ\)`, R`\(45^\circ\)`, R`\(75^\circ\)`], 3, R`\(\cos\alpha=\frac24=\frac12\Rightarrow\alpha=60^\circ\).`),
m('Đường tròn tâm O bán kính 5 cm, dây AB cách O một khoảng 3 cm. Độ dài AB là', ['8 cm', '4 cm', '6 cm', '10 cm'], 0, R`Nửa dây \(=\sqrt{25-9}=4\), dây dài 8 cm.`),
m('Cho (O; 5 cm) và đường thẳng d cách O một khoảng 5 cm. Vị trí của d và (O) là', ['tiếp xúc', 'cắt nhau tại hai điểm', 'không giao nhau', 'd đi qua tâm O'], 1, 'd = R nên tiếp xúc.'),
m(R`Góc nội tiếp chắn cung có số đo \(100^\circ\) thì có số đo là`, [R`\(50^\circ\)`, R`\(100^\circ\)`, R`\(200^\circ\)`, R`\(80^\circ\)`], 2, 'Bằng nửa số đo cung bị chắn.'),
m(R`Tứ giác ABCD nội tiếp đường tròn có \(\widehat A=80^\circ\). Số đo \(\widehat C\) là`, [R`\(100^\circ\)`, R`\(80^\circ\)`, R`\(160^\circ\)`, R`\(40^\circ\)`], 0, R`Tổng hai góc đối bằng \(180^\circ\).`),
m(R`Độ dài cung \(60^\circ\) của đường tròn bán kính 6 cm là`, [R`\(2\pi\) cm`, R`\(6\pi\) cm`, R`\(\pi\) cm`, R`\(12\pi\) cm`], 3, R`\(l=\frac{\pi\cdot6\cdot60}{180}=2\pi\).`),
m(R`Thể tích hình cầu bán kính 3 cm là`, [R`\(36\pi\) cm³`, R`\(12\pi\) cm³`, R`\(27\pi\) cm³`, R`\(108\pi\) cm³`], 1, R`\(V=\frac43\pi\cdot27=36\pi\).`),
m('Gieo một con xúc xắc cân đối. Xác suất xuất hiện mặt có số chấm là số nguyên tố là', [R`\(\frac12\)`, R`\(\frac13\)`, R`\(\frac23\)`, R`\(\frac16\)`], 2, 'Các số nguyên tố 2, 3, 5: 3 trên 6 kết quả.')
],
tf: [
{ stem: R`Cho biểu thức \(A=\dfrac{\sqrt x}{\sqrt x-3}+\dfrac{2\sqrt x}{\sqrt x+3}-\dfrac{3x+9}{x-9}\).`, items: [
  [R`Điều kiện xác định là \(x\ge0,\ x\ne9\).`, true, R`\(x\ge0\) để căn có nghĩa, \(x\ne9\) để mẫu khác 0.`],
  [R`Rút gọn được \(A=\dfrac3{3-\sqrt x}\).`, true, R`Tử chung: \(x+3\sqrt x+2x-6\sqrt x-3x-9=-3(\sqrt x+3)\), nên \(A=\frac{-3}{\sqrt x-3}\).`],
  ['Khi x = 4 thì A = 3.', true, R`\(\frac3{3-2}=3\).`],
  ['Có đúng 3 giá trị nguyên của x để A nhận giá trị nguyên.', false, R`\(3-\sqrt x\in\{\pm1;\pm3\}\) cho x ∈ {0; 4; 16; 36}: có 4 giá trị.`]] },
{ stem: 'Ở chợ quê Hưng Yên, mua 2 kg nhãn và 3 kg vải hết 190 nghìn đồng; mua 3 kg nhãn và 2 kg vải hết 185 nghìn đồng. Gọi x, y (nghìn đồng) lần lượt là giá 1 kg nhãn và 1 kg vải.', items: [
  [R`Ta có hệ \(\begin{cases}2x+3y=190\\3x+2y=185\end{cases}\).`, true, 'Lập theo hai lần mua.'],
  [R`\(x+y=75\).`, true, R`Cộng hai phương trình: \(5(x+y)=375\).`],
  ['Giá 1 kg nhãn là 40 nghìn đồng.', false, R`Trừ hai phương trình: \(y-x=5\), nên \(x=35,\ y=40\).`],
  ['Mua 5 kg nhãn và 4 kg vải hết 335 nghìn đồng.', true, R`\(5\cdot35+4\cdot40=335\).`]] }
],
sa: [
[R`Tìm nghiệm lớn hơn của phương trình \(x^2-7x+10=0\).`, '5', 'Hai nghiệm 2 và 5.'],
['Một mảnh vườn hình chữ nhật có chu vi 56 m và diện tích 192 m². Tính chiều dài mảnh vườn (mét).', '16', R`Dài + rộng = 28, dài × rộng = 192: là nghiệm của \(t^2-28t+192=0\), được 16 và 12.`],
[R`Gọi \(x_1,x_2\) là hai nghiệm của \(x^2-4x-3=0\). Tính \(x_1^2+x_2^2\).`, '22', R`\(S^2-2P=16+6=22\).`],
[R`Bóng của một cột cờ trên mặt đất dài 9 m, tia nắng tạo với mặt đất góc \(40^\circ\). Tính chiều cao cột cờ (mét, làm tròn đến hàng phần mười).`, '7,6', R`\(h=9\tan40^\circ\approx7{,}55\).`],
['Một bồn nước hình trụ có đường kính đáy 1,2 m, chiều cao 1,5 m. Tính thể tích bồn (m³, làm tròn đến hàng phần mười).', '1,7', R`\(V=\pi\cdot0{,}6^2\cdot1{,}5=0{,}54\pi\approx1{,}70\).`],
['Trong bài kiểm tra của lớp 9A có 40 học sinh, 12 bạn đạt điểm 8. Tần số tương đối của điểm 8 là bao nhiêu phần trăm?', '30', R`\(\frac{12}{40}=30\%\).`]
]
},
{
title: 'Đề luyện Hưng Yên số 5',
note: 'Parabol và đường thẳng, phương trình chứa tham số, ca nô trên sông Hồng, cánh diều, nón lá, rút thẻ.',
mc: [
m(R`Giá trị của \(\sqrt{(-5)^2}\) là`, [R`\(5\)`, R`\(-5\)`, R`\(\pm5\)`, R`\(25\)`], 3, R`\(\sqrt{A^2}=|A|\).`),
m(R`Kết quả của \(\sqrt{18}:\sqrt2\) là`, [R`\(3\)`, R`\(9\)`, R`\(\sqrt{16}\)`, R`\(6\)`], 0, R`\(\sqrt{18:2}=\sqrt9\).`),
m(R`Kết quả của \((\sqrt5-2)(\sqrt5+2)\) là`, [R`\(1\)`, R`\(3\)`, R`\(9\)`, R`\(\sqrt5\)`], 2, R`Hằng đẳng thức: \(5-4=1\).`),
m('Khẳng định nào đúng?', [R`\(2\sqrt3\gt\sqrt{11}\)`, R`\(2\sqrt3\lt\sqrt{11}\)`, R`\(2\sqrt3=\sqrt{11}\)`, R`\(2\sqrt3\lt3\)`], 1, R`\(2\sqrt3=\sqrt{12}\gt\sqrt{11}\).`),
m(R`Cặp số \((1;-1)\) là nghiệm của hệ nào?`, [R`\(\begin{cases}x+y=0\\x-y=2\end{cases}\)`, R`\(\begin{cases}x+y=2\\x-y=0\end{cases}\)`, R`\(\begin{cases}x+y=0\\x-y=0\end{cases}\)`, R`\(\begin{cases}2x+y=3\\x-y=2\end{cases}\)`], 3, 'Thay x = 1, y = −1 vào từng hệ.'),
m(R`Hệ \(\begin{cases}x+2y=4\\2x+4y=8\end{cases}\)`, ['có vô số nghiệm', 'vô nghiệm', 'có nghiệm duy nhất', 'có đúng hai nghiệm'], 0, 'Phương trình thứ hai gấp đôi phương trình thứ nhất.'),
m(R`Nghiệm của bất phương trình \(-2x+4\ge0\) là`, [R`\(x\le2\)`, R`\(x\ge2\)`, R`\(x\le-2\)`, R`\(x\lt2\)`], 2, 'Chia cho số âm phải đổi chiều.'),
m(R`Nghiệm của phương trình \(\dfrac x{x-1}=2\) là`, [R`\(x=2\)`, R`\(x=1\)`, R`\(x=-2\)`, 'vô nghiệm'], 1, R`\(x=2x-2\Rightarrow x=2\) (thoả \(x\ne1\)).`),
m(R`Đồ thị hàm số \(y=\frac12x^2\) đi qua điểm`, [R`\((2;2)\)`, R`\((2;1)\)`, R`\((1;2)\)`, R`\((2;4)\)`], 0, R`\(\frac12\cdot4=2\).`),
m(R`Hàm số \(y=ax^2\) với \(a\lt0\) đồng biến khi`, [R`\(x\lt0\)`, R`\(x\gt0\)`, R`\(x\ne0\)`, 'với mọi x'], 3, 'a < 0: đồng biến khi x < 0, nghịch biến khi x > 0.'),
m(R`Nghiệm của phương trình \(3x^2-12=0\) là`, [R`\(x=\pm2\)`, R`\(x=2\)`, R`\(x=\pm4\)`, R`\(x=4\)`], 2, R`\(x^2=4\).`),
m(R`Phương trình \(x^2+4x+4=0\)`, [R`có nghiệm kép \(x=-2\)`, R`có nghiệm kép \(x=2\)`, 'vô nghiệm', 'có hai nghiệm phân biệt'], 1, R`\((x+2)^2=0\).`),
m('Phương trình nào vô nghiệm?', [R`\(x^2+x+1=0\)`, R`\(x^2-x-1=0\)`, R`\(x^2-4=0\)`, R`\(x^2+2x+1=0\)`], 0, R`\(\Delta=1-4\lt0\).`),
m('Hai số có tổng bằng 7 và tích bằng 12 là nghiệm của phương trình', [R`\(x^2-7x+12=0\)`, R`\(x^2+7x+12=0\)`, R`\(x^2-12x+7=0\)`, R`\(x^2+7x-12=0\)`], 3, R`Vi-ét đảo: \(x^2-Sx+P=0\).`),
m(R`Phương trình \(x^2-6x+m=0\) có một nghiệm \(x_1=2\). Nghiệm còn lại là`, [R`\(4\)`, R`\(-4\)`, R`\(8\)`, R`\(3\)`], 2, R`\(x_1+x_2=6\).`),
m('Tung một đồng xu 50 lần, mặt ngửa xuất hiện 28 lần. Tần số tương đối của mặt ngửa là', ['56%', '28%', '44%', '50%'], 0, R`\(\frac{28}{50}=56\%\).`),
m('Một hộp có 3 bi đỏ và 2 bi xanh cùng kích thước. Lấy ngẫu nhiên 1 bi. Xác suất lấy được bi đỏ là', [R`\(\frac35\)`, R`\(\frac25\)`, R`\(\frac32\)`, R`\(\frac13\)`], 1, '3 bi đỏ trên 5 bi.'),
m(R`Tam giác ABC vuông tại A có \(AB=3\), \(BC=5\). Giá trị \(\cos B\) là`, [R`\(\frac35\)`, R`\(\frac45\)`, R`\(\frac34\)`, R`\(\frac43\)`], 3, R`\(\cos B=\frac{AB}{BC}\).`),
m(R`Tam giác vuông có cạnh huyền 10 cm và một góc nhọn \(30^\circ\). Cạnh đối diện góc \(30^\circ\) dài`, ['5 cm', R`\(5\sqrt3\) cm`, '10 cm', R`\(10\sqrt3\) cm`], 0, R`\(10\sin30^\circ=5\).`),
m('Tâm đường tròn ngoại tiếp tam giác vuông là', ['trung điểm cạnh huyền', 'trọng tâm tam giác', 'đỉnh góc vuông', 'giao ba đường phân giác'], 2, 'Cạnh huyền là đường kính.'),
m('Bán kính đường tròn ngoại tiếp tam giác đều cạnh 6 cm là', [R`\(2\sqrt3\) cm`, R`\(3\sqrt3\) cm`, R`\(\sqrt3\) cm`, R`\(6\sqrt3\) cm`], 1, R`\(R=\frac a{\sqrt3}=\frac6{\sqrt3}=2\sqrt3\).`),
m('Hai tiếp tuyến tại A và B của (O) cắt nhau tại M. Khẳng định đúng là', ['MA = MB', 'MA = OA', 'MA = AB', 'MO = MA'], 0, 'Tính chất hai tiếp tuyến cắt nhau.'),
m(R`Góc tạo bởi tiếp tuyến và dây cung chắn cung \(120^\circ\) có số đo`, [R`\(60^\circ\)`, R`\(120^\circ\)`, R`\(240^\circ\)`, R`\(30^\circ\)`], 3, 'Bằng nửa số đo cung bị chắn.'),
m(R`Diện tích hình quạt tròn bán kính 4 cm, cung \(90^\circ\) là`, [R`\(4\pi\) cm²`, R`\(2\pi\) cm²`, R`\(16\pi\) cm²`, R`\(8\pi\) cm²`], 2, R`\(\frac{\pi\cdot16\cdot90}{360}=4\pi\).`),
m('Hình nón có bán kính đáy 3 cm, đường sinh 5 cm. Diện tích xung quanh là', [R`\(15\pi\) cm²`, R`\(12\pi\) cm²`, R`\(24\pi\) cm²`, R`\(30\pi\) cm²`], 0, R`\(S_{xq}=\pi rl\).`),
m('Lục giác đều nội tiếp đường tròn bán kính R có độ dài cạnh bằng', ['R', R`\(R\sqrt2\)`, R`\(R\sqrt3\)`, '2R'], 1, 'Lục giác đều gồm 6 tam giác đều cạnh R.')
],
tf: [
{ stem: R`Cho parabol \((P): y=x^2\) và đường thẳng \((d): y=2x+3\).`, items: [
  [R`Điểm \(A(-2;4)\) thuộc (P).`, true, R`\((-2)^2=4\).`],
  ['(d) cắt (P) tại hai điểm phân biệt.', true, R`\(x^2-2x-3=0\) có \(\Delta'=4\gt0\).`],
  ['Hoành độ các giao điểm là −1 và 3.', true, R`\((x+1)(x-3)=0\).`],
  [R`Một giao điểm của (d) và (P) là \((3;6)\).`, false, R`Với x = 3 thì y = 9: giao điểm \((3;9)\).`]] },
{ stem: R`Cho phương trình \(x^2-2(m+1)x+m^2+3=0\) (m là tham số).`, items: [
  [R`\(\Delta'=2m-2\).`, true, R`\((m+1)^2-(m^2+3)=2m-2\).`],
  ['Phương trình có hai nghiệm phân biệt khi m > 1.', true, R`\(\Delta'\gt0\iff m\gt1\).`],
  ['Khi m = 3, phương trình có hai nghiệm 2 và 6.', true, R`\(x^2-8x+12=0\).`],
  [R`Có hai giá trị của m để \(x_1^2+x_2^2=8\).`, false, R`\(S^2-2P=2m^2+8m-2=8\Rightarrow m=1\) hoặc \(m=-5\); cần \(m\ge1\) nên chỉ có m = 1.`]] }
],
sa: [
[R`Giải hệ \(\begin{cases}3x-y=5\\x+2y=4\end{cases}\) rồi tính \(x+y\).`, '3', R`\(y=3x-5\Rightarrow7x=14\): x = 2, y = 1.`],
['Một ca nô xuôi dòng sông Hồng 30 km rồi ngược dòng 20 km hết tổng cộng 2 giờ 45 phút. Vận tốc dòng nước là 2 km/h. Tính vận tốc ca nô khi nước yên lặng (km/h).', '18', R`\(\frac{30}{v+2}+\frac{20}{v-2}=\frac{11}4\iff11v^2-200v+36=0\), được \(v=18\) (loại \(v=\frac2{11}\)).`],
[R`Một con diều bay với sợi dây dài 50 m, dây tạo với mặt đất góc \(35^\circ\). Tính độ cao của diều (mét, làm tròn đến hàng phần mười, coi dây căng thẳng).`, '28,7', R`\(50\sin35^\circ\approx28{,}68\).`],
[R`Một chiếc nón lá có đường kính vành 40 cm, chiều cao 15 cm. Tính diện tích lá phủ mặt nón (diện tích xung quanh, cm², lấy \(\pi\approx3{,}14\)).`, '1570', R`\(r=20,\ l=\sqrt{20^2+15^2}=25\), \(S=3{,}14\cdot20\cdot25=1570\).`],
['Rút ngẫu nhiên 1 thẻ từ 20 thẻ đánh số từ 1 đến 20. Tính xác suất rút được thẻ ghi số chia hết cho 3 (viết dạng số thập phân).', '0,3', 'Có 6 số: 3, 6, 9, 12, 15, 18. Xác suất 6/20.'],
[R`Gọi \(x_1,x_2\) là hai nghiệm của \(x^2-5x+2=0\). Tính \(\frac1{x_1}+\frac1{x_2}\).`, '2,5', R`\(\frac{x_1+x_2}{x_1x_2}=\frac52\).`]
]
}
];
