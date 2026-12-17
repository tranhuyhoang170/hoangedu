// Hướng dẫn bấm máy tính Casio fx-580VN X và fx-570VN Plus cho các dạng hay gặp.
// Mỗi bước: chuỗi phím cách nhau bởi dấu cách; "…" là chữ giải thích (không phải phím).
const R = String.raw;

export const calc = [
{
title: R`Cài đặt ban đầu: đơn vị góc là độ`,
use: R`Làm một lần trước khi thi. Mọi bài lượng giác đều cần chế độ độ (màn hình hiện chữ D).`,
m580: [['SHIFT', 'MENU', '2', '1'], 'Cài đặt → Đơn vị góc → Độ'],
m570: [['SHIFT', 'MODE', '3'], 'Chọn Deg'],
ex: R`Kiểm tra: bấm sin 30 = phải ra \(\frac12\). Nếu ra −0,988 thì máy đang ở chế độ radian.`
},
{
title: R`Giải phương trình bậc hai \(ax^2+bx+c=0\)`,
use: R`Ra nghiệm ngay, kể cả nghiệm có căn. Dùng để kiểm tra kết quả tự giải.`,
m580: [['MENU', 'A', '2', '2'], 'Phương trình/Hàm → Đa thức → bậc 2, nhập a = b = c = rồi = để xem từng nghiệm'],
m570: [['MODE', '5', '3'], 'EQN → aX²+bX+c=0, nhập a = b = c = rồi ='],
ex: R`\(2x^2-7x+3=0\): nhập 2 = −7 = 3 = rồi = → \(x_1=3\), = → \(x_2=\frac12\).`,
note: R`Máy fx-580VN X còn hiện tọa độ đỉnh parabol khi bấm = tiếp. Bài tự luận vẫn phải trình bày Δ, máy chỉ để kiểm tra.`,
},
{
title: R`Giải hệ hai phương trình bậc nhất hai ẩn`,
use: R`Hệ dạng \(a_1x+b_1y=c_1,\ a_2x+b_2y=c_2\). Nhớ chuyển hệ về đúng dạng trước khi nhập.`,
m580: [['MENU', 'A', '1', '2'], 'Phương trình/Hàm → Hệ phương trình → 2 ẩn'],
m570: [['MODE', '5', '1'], 'EQN → anX+bnY=cn'],
ex: R`\(\begin{cases}3x+2y=7\\x-2y=-3\end{cases}\): nhập 3 = 2 = 7 = 1 = −2 = −3 = rồi = → \(x=1\), = → \(y=2\).`,
note: R`Hệ chứa \(\frac1x\): đặt ẩn phụ trên giấy, máy giải ra u, v rồi tự suy x, y.`,
},
{
title: R`Kiểm tra bài rút gọn bằng CALC`,
use: R`Cách chắc chắn nhất để biết mình rút gọn đúng hay sai.`,
m580: [['ALPHA', ')'], 'Phím ALPHA ) cho biến X. Nhập biểu thức ban đầu, bấm CALC, nhập một giá trị thoả điều kiện (ví dụ 4), bấm ='],
m570: [['ALPHA', ')'], 'Giống fx-580VN X: nhập biểu thức với X, bấm CALC, nhập giá trị, ='],
ex: R`\(P=\frac{\sqrt x}{\sqrt x-1}-\frac1{x-\sqrt x}\), CALC với X = 4 được 1,5. Kết quả rút gọn \(\frac{\sqrt x+1}{\sqrt x}\) tại 4 cũng là 1,5. Thử thêm X = 9 (cùng ra \(\frac43\)) là yên tâm.`,
note: R`Chọn giá trị là số chính phương (4, 9, 16) để dễ so sánh. Nếu hai kết quả khác nhau là rút gọn sai.`,
},
{
title: R`Giải phương trình bất kỳ bằng SOLVE`,
use: R`Phương trình chứa ẩn ở mẫu, bài toán chuyển động: tìm nhanh nghiệm để đối chiếu.`,
m580: [['ALPHA', 'CALC'], 'Phím này gõ dấu =. Nhập phương trình, bấm SHIFT CALC (SOLVE), nhập giá trị đầu gần nghiệm, bấm ='],
m570: [['SHIFT', 'CALC'], 'Tương tự: nhập phương trình có dấu =, SHIFT CALC, nhập giá trị đầu, ='],
ex: R`\(\frac{120}{X}-\frac{120}{X+10}=0{,}6\), giá trị đầu 30 → \(X=40\).`,
note: R`SOLVE chỉ cho một nghiệm gần giá trị đầu. Muốn tìm nghiệm khác, đổi giá trị đầu (ví dụ −100).`,
},
{
title: R`Lượng giác: tính cạnh và tìm góc`,
use: R`Bài thực tế: thang, bóng cây, góc nâng.`,
m580: [['SHIFT', 'tan'], 'tan⁻¹ (tương tự SHIFT sin, SHIFT cos). Kết quả ra độ thập phân; bấm phím °′″ để đổi ra độ – phút – giây'],
m570: [['SHIFT', 'tan'], 'Giống fx-580VN X'],
ex: R`Thang 4 m, góc 65°: 4 cos 65 = → 1,69 m. Góc nâng có \(\tan\alpha=0{,}75\): SHIFT tan 0.75 = → 36,87° ≈ 37°.`
},
{
title: R`Thống kê: số trung bình và tần số`,
use: R`Bảng có tần số: tính số trung bình nhanh, kiểm tra tổng n.`,
m580: [['SHIFT', 'MENU', '▼', '3', '1'], 'Cài đặt → Thống kê → Tần số: Bật. Sau đó MENU 6 1 (Thống kê 1 biến), nhập cột x và cột tần số, AC, OPTN → Tính toán 1 biến'],
m570: [['SHIFT', 'MODE', '▼', '4', '1'], 'Bật cột FREQ. Sau đó MODE 3 1, nhập dữ liệu, AC, SHIFT 1 → Var → x̄'],
ex: R`Điểm 7, 8, 9, 10 với tần số 3, 5, 8, 4 → \(\bar x=8{,}65\), \(n=20\).`,
note: R`Vị trí mục cài đặt có thể lệch một dòng tuỳ đời máy; tìm dòng Tần số (Frequency).`,
},
{
title: R`Căn thức, phân số và đổi dạng kết quả`,
use: R`Tính nhanh biểu thức số chứa căn; đổi qua lại phân số – thập phân.`,
m580: [['S⇔D'], 'Đổi giữa dạng chính xác (phân số, căn) và số thập phân'],
m570: [['S⇔D'], 'Giống fx-580VN X'],
ex: R`√12 + √27 − √48 = → máy ra \(\sqrt3\). \(\sqrt{4-2\sqrt3}\) → máy ra \(-1+\sqrt3\).`,
note: R`Nếu máy chỉ ra số thập phân (ví dụ 0,732…), bấm S⇔D; nếu vẫn không ra căn thì tự biến đổi trên giấy.`,
}
];
