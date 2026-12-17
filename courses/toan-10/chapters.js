// Toán 10 (chương trình GDPT 2018): kiến thức trọng tâm theo chủ đề.
const R = String.raw;

const FIG_PARA = R`<svg viewBox="0 0 320 200" aria-label="Parabol y = x² − 4x + 3 với đỉnh I(2; −1)"><g stroke="var(--line)"><line x1="20" y1="150" x2="300" y2="150"/><line x1="60" y1="10" x2="60" y2="195"/></g><path d="M60 60 Q140 220 220 60" fill="none" stroke="var(--blue)" stroke-width="3"/><circle cx="140" cy="140" r="4" fill="var(--red)"/><line x1="140" y1="20" x2="140" y2="195" stroke="var(--red)" stroke-dasharray="4 4"/><g font-size="13" fill="var(--ink)"><text x="146" y="160">I(2; −1)</text><text x="92" y="146">1</text><text x="182" y="146">3</text><text x="230" y="70">y = x² − 4x + 3</text><text x="146" y="30">x = 2</text></g><g fill="var(--blue)"><circle cx="100" cy="150" r="3.5"/><circle cx="180" cy="150" r="3.5"/></g></svg>`;
const FIG_TRI = R`<svg viewBox="0 0 320 200" aria-label="Tam giác ABC với các cạnh a, b, c"><polygon points="60,170 270,170 120,40" fill="var(--soft)" stroke="var(--ink)" stroke-width="2"/><g font-size="15" font-weight="700" fill="var(--ink)"><text x="40" y="184">B</text><text x="276" y="184">C</text><text x="114" y="32">A</text></g><g font-size="14" fill="var(--red)" font-style="italic"><text x="160" y="190">a</text><text x="200" y="100">b</text><text x="74" y="100">c</text></g></svg>`;
const FIG_VEC = R`<svg viewBox="0 0 320 180" aria-label="Quy tắc hình bình hành cộng hai vectơ"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs><polygon points="40,150 200,150 270,50 110,50" fill="var(--soft)" stroke="var(--line)"/><line x1="40" y1="150" x2="200" y2="150" stroke="var(--blue)" stroke-width="3" marker-end="url(#ar)"/><line x1="40" y1="150" x2="110" y2="50" stroke="var(--blue)" stroke-width="3" marker-end="url(#ar)"/><line x1="40" y1="150" x2="270" y2="50" stroke="var(--red)" stroke-width="3" marker-end="url(#ar)"/><g font-size="14" font-weight="700" fill="var(--ink)"><text x="24" y="166">A</text><text x="200" y="168">B</text><text x="274" y="46">C</text><text x="100" y="44">D</text></g><text x="150" y="80" font-size="13" fill="var(--red)">AB + AD = AC</text></svg>`;

export const chapters = [
{ id: 'menh-de-tap-hop', group: 'Đại số', title: 'Mệnh đề và tập hợp', sum: 'Mệnh đề, phủ định, kéo theo, tương đương; tập hợp, các phép toán giao, hợp, hiệu, phần bù; khoảng, đoạn.',
  body: R`
<h3>Mệnh đề</h3>
<ul><li>Mệnh đề là câu khẳng định đúng hoặc sai (không thể vừa đúng vừa sai).</li>
<li>Phủ định của P kí hiệu \(\overline P\). Phủ định của “\(\forall x, P(x)\)” là “\(\exists x, \overline{P(x)}\)”.</li>
<li>\(P\Rightarrow Q\) chỉ sai khi P đúng và Q sai. \(P\Leftrightarrow Q\) đúng khi P, Q cùng đúng hoặc cùng sai.</li></ul>
<h3>Tập hợp</h3>
<div class="box">\(A\cap B=\{x\mid x\in A\text{ và }x\in B\}\); \(A\cup B=\{x\mid x\in A\text{ hoặc }x\in B\}\); \(A\setminus B=\{x\mid x\in A\text{ và }x\notin B\}\); \(C_EA=E\setminus A\) (với \(A\subset E\)).</div>
<p>Các tập con của \(\mathbb R\): \((a;b)=\{x\mid a\lt x\lt b\}\), \([a;b]=\{x\mid a\le x\le b\}\), \([a;+\infty)\), \((-\infty;b)\)…</p>
<div class="box tip"><b>Mẹo</b>Làm phép toán trên khoảng, đoạn: vẽ trục số, gạch bỏ phần không thuộc tập hợp.</div>
<div class="box warn"><b>Hay sai</b>Tập hợp có n phần tử có \(2^n\) tập con (tính cả \(\varnothing\) và chính nó).</div>`,
  pr: [{ q: R`Cho \(A=(-1;3]\), \(B=[2;5)\). Tìm \(A\cap B\), \(A\cup B\), \(A\setminus B\).`, a: R`\(A\cap B=[2;3]\); \(A\cup B=(-1;5)\); \(A\setminus B=(-1;2)\).` },
       { q: R`Phủ định mệnh đề “\(\forall x\in\mathbb R,\ x^2+1\gt0\)”.`, a: R`“\(\exists x\in\mathbb R,\ x^2+1\le0\)” (mệnh đề sai).` }] },

{ id: 'bpt-bac-nhat-hai-an', group: 'Đại số', title: 'Bất phương trình và hệ bất phương trình bậc nhất hai ẩn', sum: 'Miền nghiệm là nửa mặt phẳng; tìm giá trị lớn nhất, nhỏ nhất của biểu thức F = ax + by trên miền đa giác.',
  body: R`
<p>Bất phương trình bậc nhất hai ẩn: \(ax+by\lt c\) (hoặc \(\le,\gt,\ge\)), với a, b không đồng thời bằng 0.</p>
<h3>Biểu diễn miền nghiệm</h3>
<ol><li>Vẽ đường thẳng \(d: ax+by=c\).</li><li>Lấy điểm thử không thuộc d (thường là O(0;0)).</li><li>Nếu điểm thử thoả mãn thì nửa mặt phẳng chứa nó là miền nghiệm; ngược lại lấy nửa còn lại. Gạch bỏ phần không phải miền nghiệm.</li></ol>
<div class="box"><b>Bài toán tối ưu</b>Giá trị lớn nhất, nhỏ nhất của \(F=ax+by\) trên miền nghiệm là đa giác đạt tại một trong các <b>đỉnh</b>. Tính F tại từng đỉnh rồi so sánh.</div>`,
  pr: [{ q: R`Tìm GTLN của \(F=x+2y\) trên miền \(x\ge0,\ y\ge0,\ x+y\le4,\ x\le3\).`, a: R`Các đỉnh (0;0), (3;0), (3;1), (0;4). F lần lượt 0, 3, 5, 8. GTLN là 8 tại (0;4).` }] },

{ id: 'ham-so-bac-hai', group: 'Đại số', title: 'Hàm số bậc hai và đồ thị', svg: FIG_PARA, sum: 'Tập xác định, đồng biến – nghịch biến, đỉnh, trục đối xứng, vẽ parabol \(y=ax^2+bx+c\).',
  body: R`
<div class="box"><b>Parabol \(y=ax^2+bx+c\ (a\ne0)\)</b>Đỉnh \(I\left(-\dfrac b{2a};-\dfrac\Delta{4a}\right)\); trục đối xứng \(x=-\dfrac b{2a}\); bề lõm quay lên nếu \(a\gt0\), xuống nếu \(a\lt0\).</div>
<ul><li>\(a\gt0\): nghịch biến trên \(\left(-\infty;-\frac b{2a}\right)\), đồng biến trên \(\left(-\frac b{2a};+\infty\right)\); giá trị nhỏ nhất là \(-\frac\Delta{4a}\).</li>
<li>\(a\lt0\): ngược lại; giá trị lớn nhất là \(-\frac\Delta{4a}\).</li></ul>
<h3>Các bước vẽ</h3><ol><li>Tìm đỉnh, trục đối xứng.</li><li>Tìm giao với Oy (0; c) và Ox (nghiệm của \(ax^2+bx+c=0\)).</li><li>Lấy thêm điểm đối xứng, nối thành parabol.</li></ol>
<p>Ví dụ: \(y=x^2-4x+3\) có đỉnh \(I(2;-1)\), cắt Ox tại 1 và 3, cắt Oy tại (0; 3).</p>`,
  pr: [{ q: R`Tìm giá trị nhỏ nhất của \(y=2x^2-8x+5\).`, a: R`Đỉnh tại \(x=2\), \(y_{\min}=8-16+5=-3\).` },
       { q: R`Tìm tập xác định của \(y=\sqrt{4-2x}+\dfrac1{x+1}\).`, a: R`\(x\le2\) và \(x\ne-1\): \(D=(-\infty;2]\setminus\{-1\}\).` }] },

{ id: 'dau-tam-thuc', group: 'Đại số', title: 'Dấu của tam thức bậc hai, bất phương trình bậc hai', sum: 'Định lí dấu tam thức “trong trái ngoài cùng”, giải bất phương trình bậc hai, phương trình chứa căn quy về bậc hai.',
  body: R`
<div class="box"><b>Dấu của \(f(x)=ax^2+bx+c\ (a\ne0)\)</b><ul style="margin:6px 0 0">
<li>\(\Delta\lt0\): f(x) cùng dấu với a với mọi x.</li>
<li>\(\Delta=0\): f(x) cùng dấu với a với mọi \(x\ne-\frac b{2a}\).</li>
<li>\(\Delta\gt0\), hai nghiệm \(x_1\lt x_2\): f(x) <b>trái dấu a</b> khi \(x_1\lt x\lt x_2\) (trong), <b>cùng dấu a</b> khi \(x\lt x_1\) hoặc \(x\gt x_2\) (ngoài).</li></ul></div>
<p>Ví dụ: \(x^2-5x+6\le0\iff2\le x\le3\).</p>
<h3>Phương trình chứa căn</h3>
<div class="box">\(\sqrt{f(x)}=g(x)\iff\begin{cases}g(x)\ge0\\f(x)=g^2(x)\end{cases}\); &nbsp; \(\sqrt{f(x)}=\sqrt{g(x)}\iff\begin{cases}f(x)\ge0\ (\text{hoặc }g(x)\ge0)\\f(x)=g(x)\end{cases}\)</div>
<div class="box tip"><b>Điều kiện để \(f(x)\gt0\) với mọi x</b>\(a\gt0\) và \(\Delta\lt0\) (với \(a\ne0\)).</div>`,
  pr: [{ q: R`Giải bất phương trình \(-x^2+x+6\gt0\).`, a: R`Nghiệm \(-2;3\), a < 0 nên dương ở trong: \(-2\lt x\lt3\).` },
       { q: R`Tìm m để \(x^2-2x+m\gt0\) với mọi x.`, a: R`\(\Delta'=1-m\lt0\iff m\gt1\).` },
       { q: R`Giải \(\sqrt{2x+3}=x\).`, a: R`\(x\ge0,\ x^2-2x-3=0\Rightarrow x=3\).` }] },

{ id: 'he-thuc-luong', group: 'Hình học', title: 'Hệ thức lượng trong tam giác', svg: FIG_TRI, sum: 'Giá trị lượng giác từ 0° đến 180°, định lí côsin, định lí sin, công thức diện tích, giải tam giác.',
  body: R`
<p>Với \(0^\circ\le\alpha\le180^\circ\): \(\sin(180^\circ-\alpha)=\sin\alpha\), \(\cos(180^\circ-\alpha)=-\cos\alpha\).</p>
<div class="box"><b>Định lí côsin</b>\[a^2=b^2+c^2-2bc\cos A\]</div>
<div class="box"><b>Định lí sin</b>\[\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R\]</div>
<div class="box"><b>Diện tích</b>\[S=\frac12ab\sin C=\frac{abc}{4R}=pr=\sqrt{p(p-a)(p-b)(p-c)}\ \ \left(p=\frac{a+b+c}2\right)\]</div>
<p>Ứng dụng: đo khoảng cách hai điểm không đến được, chiều cao tháp, khoảng cách giữa hai tàu.</p>`,
  pr: [{ q: R`Tam giác ABC có b = 5, c = 8, \(\widehat A=60^\circ\). Tính a và diện tích.`, a: R`\(a^2=25+64-40=49\Rightarrow a=7\). \(S=\frac12\cdot5\cdot8\cdot\frac{\sqrt3}2=10\sqrt3\).` },
       { q: R`Tam giác có ba cạnh 13, 14, 15. Tính diện tích.`, a: R`\(p=21\), \(S=\sqrt{21\cdot8\cdot7\cdot6}=84\).` }] },

{ id: 'vecto', group: 'Hình học', title: 'Vectơ và các phép toán', svg: FIG_VEC, sum: 'Tổng, hiệu, tích với một số, tích vô hướng; quy tắc ba điểm, hình bình hành, trung điểm, trọng tâm.',
  body: R`
<ul><li><b>Quy tắc ba điểm:</b> \(\vec{AB}+\vec{BC}=\vec{AC}\); \(\vec{AB}-\vec{AC}=\vec{CB}\).</li>
<li><b>Hình bình hành ABCD:</b> \(\vec{AB}+\vec{AD}=\vec{AC}\).</li>
<li><b>Trung điểm I của AB:</b> \(\vec{IA}+\vec{IB}=\vec0\); \(\vec{MA}+\vec{MB}=2\vec{MI}\) với mọi M.</li>
<li><b>Trọng tâm G:</b> \(\vec{GA}+\vec{GB}+\vec{GC}=\vec0\).</li></ul>
<div class="box"><b>Tích vô hướng</b>\(\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos(\vec a,\vec b)\). Trong toạ độ: \(\vec a\cdot\vec b=x_1x_2+y_1y_2\); \(\vec a\perp\vec b\iff\vec a\cdot\vec b=0\).</div>`,
  pr: [{ q: R`Cho tam giác đều ABC cạnh 2. Tính \(\vec{AB}\cdot\vec{AC}\).`, a: R`\(2\cdot2\cdot\cos60^\circ=2\).` },
       { q: R`Cho \(\vec a=(1;2)\), \(\vec b=(4;-2)\). Hai vectơ có vuông góc không?`, a: R`\(4-4=0\): vuông góc.` }] },

{ id: 'toa-do-duong-thang', group: 'Hình học', title: 'Toạ độ, phương trình đường thẳng', sum: 'Toạ độ vectơ, trung điểm, trọng tâm; phương trình tham số, tổng quát; góc và khoảng cách.',
  body: R`
<ul><li>\(\vec{AB}=(x_B-x_A;y_B-y_A)\), \(AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}\).</li>
<li>Trung điểm \(I\left(\frac{x_A+x_B}2;\frac{y_A+y_B}2\right)\); trọng tâm \(G\left(\frac{x_A+x_B+x_C}3;\frac{y_A+y_B+y_C}3\right)\).</li></ul>
<div class="box"><b>Đường thẳng</b>Đi qua \(M(x_0;y_0)\), vectơ pháp tuyến \(\vec n=(a;b)\): \(a(x-x_0)+b(y-y_0)=0\).<br>Vectơ chỉ phương \(\vec u=(u_1;u_2)\): \(\begin{cases}x=x_0+u_1t\\y=y_0+u_2t\end{cases}\).</div>
<div class="box"><b>Khoảng cách và góc</b>\(d(M,\Delta)=\dfrac{|ax_0+by_0+c|}{\sqrt{a^2+b^2}}\); \(\cos(\Delta_1,\Delta_2)=\dfrac{|a_1a_2+b_1b_2|}{\sqrt{a_1^2+b_1^2}\sqrt{a_2^2+b_2^2}}\).</div>`,
  pr: [{ q: R`Viết phương trình đường thẳng đi qua A(1; 2), B(3; 6).`, a: R`\(\vec{AB}=(2;4)\), pháp tuyến (2; −1): \(2x-y=0\).` },
       { q: R`Tính khoảng cách từ M(1; 1) đến \(3x+4y-2=0\).`, a: R`\(\frac{|3+4-2|}5=1\).` }] },

{ id: 'duong-tron-conic', group: 'Hình học', title: 'Đường tròn và ba đường conic', sum: 'Phương trình đường tròn, tiếp tuyến; elip, hypebol, parabol: phương trình chính tắc và các yếu tố.',
  body: R`
<div class="box"><b>Đường tròn</b>Tâm \(I(a;b)\), bán kính R: \((x-a)^2+(y-b)^2=R^2\). Dạng \(x^2+y^2-2ax-2by+c=0\) là đường tròn khi \(a^2+b^2-c\gt0\), \(R=\sqrt{a^2+b^2-c}\).</div>
<p>Tiếp tuyến tại \(M_0\in(C)\): đi qua \(M_0\), nhận \(\vec{IM_0}\) làm vectơ pháp tuyến.</p>
<table><tr><th>Conic</th><th>Phương trình chính tắc</th><th>Ghi nhớ</th></tr>
<tr><td>Elip</td><td>\(\frac{x^2}{a^2}+\frac{y^2}{b^2}=1\ (a\gt b\gt0)\)</td><td>\(c^2=a^2-b^2\), tiêu điểm \((\pm c;0)\), \(MF_1+MF_2=2a\)</td></tr>
<tr><td>Hypebol</td><td>\(\frac{x^2}{a^2}-\frac{y^2}{b^2}=1\)</td><td>\(c^2=a^2+b^2\), \(|MF_1-MF_2|=2a\)</td></tr>
<tr><td>Parabol</td><td>\(y^2=2px\ (p\gt0)\)</td><td>tiêu điểm \(F(\frac p2;0)\), đường chuẩn \(x=-\frac p2\)</td></tr></table>`,
  pr: [{ q: R`Tìm tâm và bán kính của \(x^2+y^2-4x+6y-3=0\).`, a: R`\(I(2;-3)\), \(R=\sqrt{4+9+3}=4\).` },
       { q: R`Elip \(\frac{x^2}{25}+\frac{y^2}{9}=1\) có tiêu điểm nào?`, a: R`\(c=\sqrt{25-9}=4\): \(F_1(-4;0),\ F_2(4;0)\).` }] },

{ id: 'dem-to-hop', group: 'Đại số', title: 'Đại số tổ hợp: quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp', sum: 'Quy tắc cộng, quy tắc nhân; \(P_n\), \(A_n^k\), \(C_n^k\) – khi nào dùng cái nào.',
  body: R`
<ul><li><b>Quy tắc cộng:</b> công việc làm theo một trong các phương án (loại trừ nhau) → cộng.</li>
<li><b>Quy tắc nhân:</b> công việc gồm nhiều công đoạn liên tiếp → nhân.</li></ul>
<div class="box">\(P_n=n!\) &nbsp;·&nbsp; \(A_n^k=\dfrac{n!}{(n-k)!}\) (chọn k và <b>sắp thứ tự</b>) &nbsp;·&nbsp; \(C_n^k=\dfrac{n!}{k!(n-k)!}\) (chọn k, <b>không thứ tự</b>)</div>
<div class="box tip"><b>Câu hỏi then chốt</b>Đổi chỗ hai phần tử đã chọn có ra cách khác không? Có → chỉnh hợp. Không → tổ hợp.</div>`,
  pr: [{ q: 'Có bao nhiêu cách chọn lớp trưởng và lớp phó từ 30 học sinh?', a: R`\(A_{30}^2=870\).` },
       { q: 'Có bao nhiêu cách chọn 3 học sinh từ 10 học sinh đi trực nhật?', a: R`\(C_{10}^3=120\).` },
       { q: 'Có bao nhiêu số tự nhiên có 3 chữ số khác nhau lập từ 1, 2, 3, 4, 5?', a: R`\(A_5^3=60\).` }] },

{ id: 'nhi-thuc-newton', group: 'Đại số', title: 'Nhị thức Newton (n ≤ 5)', sum: 'Khai triển \((a+b)^4\), \((a+b)^5\) bằng tam giác Pascal; tìm hệ số của một số hạng.',
  body: R`
<div class="box">\[(a+b)^4=a^4+4a^3b+6a^2b^2+4ab^3+b^4\]\[(a+b)^5=a^5+5a^4b+10a^3b^2+10a^2b^3+5ab^4+b^5\]</div>
<p>Số hạng tổng quát: \(C_n^ka^{n-k}b^k\). Tam giác Pascal: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1; 1 5 10 10 5 1.</p>`,
  pr: [{ q: R`Tìm hệ số của \(x^3\) trong khai triển \((2x+1)^5\).`, a: R`Số hạng \(C_5^2(2x)^3=10\cdot8x^3\): hệ số 80.` }] },

{ id: 'xac-suat', group: 'Thống kê – Xác suất', title: 'Xác suất cổ điển', sum: 'Không gian mẫu, biến cố, biến cố đối; \(P(A)=\frac{n(A)}{n(\Omega)}\); dùng tổ hợp để đếm.',
  body: R`
<div class="box">\[P(A)=\frac{n(A)}{n(\Omega)},\qquad P(\overline A)=1-P(A)\]</div>
<p>Khi đếm, thường dùng tổ hợp. Ví dụ: hộp có 4 bi đỏ, 6 bi xanh, lấy 3 bi. \(n(\Omega)=C_{10}^3=120\). Xác suất được đúng 2 bi đỏ: \(\frac{C_4^2C_6^1}{120}=\frac{36}{120}=\frac3{10}\).</p>
<div class="box tip"><b>Mẹo “ít nhất một”</b>Tính biến cố đối “không có cái nào” rồi lấy 1 trừ đi.</div>`,
  pr: [{ q: 'Gieo hai con xúc xắc. Tính xác suất tổng số chấm bằng 9.', a: R`(3;6),(4;5),(5;4),(6;3): \(\frac4{36}=\frac19\).` },
       { q: 'Lấy 2 bi từ hộp 3 đỏ, 5 xanh. Tính xác suất có ít nhất 1 bi đỏ.', a: R`\(1-\frac{C_5^2}{C_8^2}=1-\frac{10}{28}=\frac9{14}\).` }] },

{ id: 'thong-ke', group: 'Thống kê – Xác suất', title: 'Các số đặc trưng của mẫu số liệu', sum: 'Số trung bình, trung vị, tứ phân vị, mốt; khoảng biến thiên, khoảng tứ phân vị, phương sai, độ lệch chuẩn; số gần đúng.',
  body: R`
<ul><li><b>Trung vị:</b> sắp xếp tăng dần; n lẻ lấy số chính giữa, n chẵn lấy trung bình hai số giữa.</li>
<li><b>Tứ phân vị</b> \(Q_1,Q_2,Q_3\): chia mẫu thành 4 phần; \(Q_2\) là trung vị. Khoảng tứ phân vị \(\Delta_Q=Q_3-Q_1\).</li>
<li><b>Giá trị ngoại lệ:</b> lớn hơn \(Q_3+1{,}5\Delta_Q\) hoặc nhỏ hơn \(Q_1-1{,}5\Delta_Q\).</li></ul>
<div class="box"><b>Phương sai, độ lệch chuẩn</b>\[s^2=\frac1n\sum(x_i-\bar x)^2=\frac1n\sum x_i^2-\bar x^2,\qquad s=\sqrt{s^2}\]</div>`,
  pr: [{ q: 'Mẫu: 2, 4, 4, 5, 7, 8. Tìm trung bình, trung vị.', a: R`\(\bar x=5\); trung vị \(\frac{4+5}2=4{,}5\).` },
       { q: 'Tính phương sai của mẫu 1, 2, 3, 4, 5.', a: R`\(\bar x=3\), \(s^2=\frac{4+1+0+1+4}5=2\).` }] }
];
