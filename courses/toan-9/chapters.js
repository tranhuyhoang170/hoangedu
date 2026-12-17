// Lý thuyết Toán 9 (GDPT 2018). Công thức viết bằng KaTeX: \( ... \) và \[ ... \].
const R = String.raw;

export const chapters = [
{
id: 'he-phuong-trinh', group: 'Đại số',
title: 'Phương trình và hệ hai phương trình bậc nhất hai ẩn',
sum: 'Nghiệm của hệ chính là giao điểm của hai đường thẳng.',
svg: R`<svg viewBox="0 0 240 150" aria-label="Hai đường thẳng cắt nhau tại điểm (2;1)"><g stroke="var(--line)"><line x1="20" y1="110" x2="225" y2="110"/><line x1="60" y1="10" x2="60" y2="142"/></g><line x1="40" y1="10" x2="160" y2="150" stroke="var(--blue)" stroke-width="3"/><line x1="20" y1="150" x2="230" y2="30" stroke="var(--red)" stroke-width="3"/><circle cx="125" cy="88" r="6" fill="var(--ink)"/><text x="133" y="84" font-size="14" fill="var(--ink)" font-weight="700">(2; 1)</text><text x="150" y="140" fill="var(--blue)" font-size="13">2x + y = 5</text><text x="166" y="40" fill="var(--red)" font-size="13">x − y = 1</text></svg>`,
body: R`
<p>Phương trình bậc nhất hai ẩn: \(ax+by=c\) (\(a,b\) không đồng thời bằng 0). Mỗi nghiệm là một cặp số \((x_0;y_0)\); tập nghiệm được biểu diễn bởi một đường thẳng.</p>
<div class="box"><b>Hai cách giải hệ</b><ul><li><b>Thế:</b> rút một ẩn từ một phương trình rồi thay vào phương trình kia.</li><li><b>Cộng đại số:</b> nhân hệ số để một ẩn có hệ số bằng nhau hoặc đối nhau, rồi trừ hoặc cộng hai vế.</li><li><b>Đặt ẩn phụ:</b> khi ẩn nằm ở mẫu, ví dụ đặt \(u=\frac1x,\ v=\frac1y\).</li></ul></div>
<p>Số nghiệm của hệ \(\begin{cases}ax+by=c\\a'x+b'y=c'\end{cases}\) (các hệ số khác 0):</p>
<ul><li>\(\frac{a}{a'}\ne\frac{b}{b'}\): một nghiệm duy nhất (hai đường thẳng cắt nhau).</li><li>\(\frac{a}{a'}=\frac{b}{b'}\ne\frac{c}{c'}\): vô nghiệm (song song).</li><li>\(\frac{a}{a'}=\frac{b}{b'}=\frac{c}{c'}\): vô số nghiệm (trùng nhau).</li></ul>
<div class="box tip"><b>Ví dụ</b>\(\begin{cases}2x+y=5\\x-y=1\end{cases}\). Cộng vế theo vế: \(3x=6\Rightarrow x=2\), suy ra \(y=1\). Hệ có nghiệm \((2;1)\).</div>
<div class="box warn"><b>Lỗi hay gặp</b>Kết luận thiếu, chỉ ghi \(x=2;\ y=1\) mà không viết thành cặp \((2;1)\); trừ hai vế nhưng quên đổi dấu số hạng thứ hai.</div>`,
pr: [
 { q: R`Giải hệ \(\begin{cases}x+2y=5\\2x-y=0\end{cases}\)`, a: R`\((1;2)\)` },
 { q: R`Với giá trị nào của m thì hệ \(\begin{cases}mx+y=1\\x+y=2\end{cases}\) có nghiệm duy nhất?`, a: R`\(m\ne1\)` }
]},
{
id: 'bat-phuong-trinh', group: 'Đại số',
title: 'Phương trình quy về bậc nhất, bất phương trình bậc nhất một ẩn',
sum: 'Nhân hoặc chia hai vế cho số âm thì phải đổi chiều bất đẳng thức.',
svg: R`<svg viewBox="0 0 240 150" aria-label="Trục số biểu diễn tập nghiệm x nhỏ hơn 3"><line x1="15" y1="80" x2="225" y2="80" stroke="var(--ink)" stroke-width="2"/><path d="M225 80l-9-5v10z" fill="var(--ink)"/><path d="M156 80l10-16M168 80l10-16M180 80l10-16M192 80l10-16M204 80l10-16" stroke="var(--red)" stroke-width="2"/><path d="M15 80H144" stroke="var(--blue)" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="80" r="6" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/><text x="146" y="106" font-size="15" fill="var(--ink)" font-weight="700">3</text><text x="44" y="56" font-size="15" fill="var(--blue)" font-weight="700">x &lt; 3</text><text x="30" y="136" font-size="13" fill="var(--mut)">−2x + 6 &gt; 0 ⇔ x &lt; 3</text></svg>`,
body: R`
<div class="box"><b>Phương trình tích</b>\(A\cdot B=0\iff A=0\) hoặc \(B=0\).</div>
<div class="box"><b>Phương trình chứa ẩn ở mẫu: 4 bước</b><ol><li>Tìm điều kiện xác định (mọi mẫu khác 0).</li><li>Quy đồng mẫu hai vế rồi khử mẫu.</li><li>Giải phương trình vừa nhận được.</li><li>Đối chiếu điều kiện, loại nghiệm không thoả mãn, kết luận.</li></ol></div>
<p>Tính chất bất đẳng thức: nếu \(a\gt b\) thì \(a+c\gt b+c\); với \(c\gt0\) thì \(ac\gt bc\); với \(c\lt0\) thì \(ac\lt bc\) (đổi chiều).</p>
<p>Bất phương trình bậc nhất một ẩn: \(ax+b\gt0\) (hoặc \(\lt,\ \ge,\ \le\)) với \(a\ne0\).</p>
<div class="box tip"><b>Ví dụ</b>\(-2x+6\gt0\iff-2x\gt-6\iff x\lt3\) (chia hai vế cho \(-2\) nên đổi chiều).</div>
<div class="box warn"><b>Lỗi hay gặp</b>Quên đối chiếu điều kiện xác định nên giữ lại nghiệm làm mẫu bằng 0; chia cho số âm mà không đổi chiều.</div>`,
pr: [
 { q: R`Giải phương trình \(x^3-4x=0\).`, a: R`\(x\in\{0;\ 2;\ -2\}\)` },
 { q: R`Giải bất phương trình \(5-3x\lt2x-10\).`, a: R`\(x\gt3\)` }
]},
{
id: 'can-thuc', group: 'Đại số',
title: 'Căn bậc hai và căn bậc ba',
sum: 'Phần chắc chắn có trong đề: rút gọn biểu thức chứa căn.',
svg: R`<svg viewBox="0 0 240 150" aria-label="Hình vuông diện tích a có cạnh căn a"><rect x="40" y="25" width="100" height="100" fill="var(--hi)" stroke="var(--ink)" stroke-width="2.5"/><text x="90" y="82" text-anchor="middle" font-size="18" font-weight="800" fill="var(--ink)">S = a</text><text x="90" y="144" text-anchor="middle" font-size="15" fill="var(--red)" font-weight="700">cạnh = √a</text><text x="156" y="50" font-size="15" fill="var(--ink)">√16 = 4</text><text x="156" y="78" font-size="15" fill="var(--ink)">√(A²) = |A|</text><text x="156" y="106" font-size="15" fill="var(--ink)">∛−8 = −2</text></svg>`,
body: R`
<p>\(\sqrt A\) xác định khi và chỉ khi \(A\ge0\). Luôn có \(\sqrt{A^2}=|A|\).</p>
<div class="box"><b>Biến đổi cần thuộc</b>
\[\sqrt{AB}=\sqrt A\sqrt B\ (A,B\ge0),\qquad \sqrt{\tfrac AB}=\tfrac{\sqrt A}{\sqrt B}\ (A\ge0,B\gt0)\]
\[\sqrt{A^2B}=|A|\sqrt B\ (B\ge0)\quad\text{(đưa thừa số ra ngoài dấu căn)}\]
\[\frac{A}{\sqrt B}=\frac{A\sqrt B}{B},\qquad \frac{C}{\sqrt A\pm\sqrt B}=\frac{C(\sqrt A\mp\sqrt B)}{A-B}\]</div>
<p>Hằng đẳng thức hay dùng với căn: \(x-1=(\sqrt x-1)(\sqrt x+1)\), \(x-2\sqrt x+1=(\sqrt x-1)^2\), \(x\sqrt x-1=(\sqrt x-1)(x+\sqrt x+1)\).</p>
<p>Căn bậc ba: \(\sqrt[3]{a^3}=a\) với mọi số \(a\), kể cả số âm.</p>
<div class="box tip"><b>Ví dụ</b>\(\sqrt{12}+\sqrt{27}-\sqrt{48}=2\sqrt3+3\sqrt3-4\sqrt3=\sqrt3\).<br>\(\sqrt{4-2\sqrt3}=\sqrt{(\sqrt3-1)^2}=\sqrt3-1\).</div>
<div class="box warn"><b>Lỗi hay gặp</b>Viết \(\sqrt{(1-\sqrt3)^2}=1-\sqrt3\) là sai vì số này âm; đúng là \(\sqrt3-1\). Và \(\sqrt{a+b}\ne\sqrt a+\sqrt b\).</div>`,
pr: [
 { q: R`Rút gọn \(\sqrt{9-4\sqrt5}\).`, a: R`\(\sqrt5-2\) (vì \((\sqrt5-2)^2=9-4\sqrt5\) và \(\sqrt5\gt2\))` },
 { q: R`Rút gọn \(\dfrac{\sqrt a+1}{\sqrt a-1}-\dfrac{\sqrt a-1}{\sqrt a+1}\) với \(a\ge0,a\ne1\).`, a: R`\(\dfrac{4\sqrt a}{a-1}\)` }
]},
{
id: 'he-thuc-luong', group: 'Hình học',
title: 'Hệ thức lượng trong tam giác vuông',
sum: 'Tỉ số lượng giác dùng để tính chiều cao, khoảng cách trong thực tế.',
svg: R`<svg viewBox="0 0 240 150" aria-label="Tam giác vuông với cạnh đối, kề, huyền"><polygon points="30,125 200,125 200,25" fill="var(--hi)" fill-opacity=".5" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/><path d="M188 125v-12h12" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M70 125a40 40 0 0 0-6-20" fill="none" stroke="var(--red)" stroke-width="3"/><text x="76" y="118" fill="var(--red)" font-size="16" font-weight="800">α</text><text x="206" y="80" font-size="14" fill="var(--blue)" font-weight="700">đối</text><text x="104" y="143" font-size="14" fill="var(--blue)" font-weight="700">kề</text><text x="84" y="64" font-size="14" fill="var(--blue)" font-weight="700" transform="rotate(-30 100 70)">huyền</text></svg>`,
body: R`
\[\sin\alpha=\frac{\text{đối}}{\text{huyền}},\quad\cos\alpha=\frac{\text{kề}}{\text{huyền}},\quad\tan\alpha=\frac{\text{đối}}{\text{kề}},\quad\cot\alpha=\frac{\text{kề}}{\text{đối}}\]
<p>Mẹo nhớ: <b>“Sin đi học, Cos không hư, Tan đoàn kết, Cot kết đoàn”</b>.</p>
<p>Hai góc phụ nhau: \(\sin\alpha=\cos(90^\circ-\alpha)\), \(\tan\alpha=\cot(90^\circ-\alpha)\). Ngoài ra \(\sin^2\alpha+\cos^2\alpha=1\), \(\tan\alpha\cdot\cot\alpha=1\).</p>
<div class="box"><b>Cạnh và góc (tam giác ABC vuông tại A, cạnh huyền BC = a)</b>\(b=a\sin B=a\cos C\), \(c=a\sin C=a\cos B\); \(b=c\tan B=c\cot C\).</div>
<div class="box"><b>Hệ thức với đường cao AH (chứng minh bằng tam giác đồng dạng)</b>\(AB^2=BH\cdot BC\), \(AC^2=CH\cdot BC\), \(AH^2=BH\cdot CH\), \(AB\cdot AC=AH\cdot BC\).</div>
<div class="scroll"><table><tr><th>Góc</th><th>30°</th><th>45°</th><th>60°</th></tr><tr><td>sin</td><td>\(\frac12\)</td><td>\(\frac{\sqrt2}2\)</td><td>\(\frac{\sqrt3}2\)</td></tr><tr><td>cos</td><td>\(\frac{\sqrt3}2\)</td><td>\(\frac{\sqrt2}2\)</td><td>\(\frac12\)</td></tr><tr><td>tan</td><td>\(\frac{\sqrt3}3\)</td><td>1</td><td>\(\sqrt3\)</td></tr></table></div>
<div class="box tip"><b>Ví dụ</b>Bóng cây dài 12 m, tia nắng tạo với mặt đất góc 35°. Chiều cao cây \(h=12\tan35^\circ\approx8{,}40\) m.</div>
<div class="box warn"><b>Lỗi hay gặp</b>Máy tính để chế độ radian (R) thay vì độ (D) nên ra kết quả sai.</div>`,
pr: [
 { q: R`Tam giác ABC vuông tại A có BC = 10 cm, \(\hat B=30^\circ\). Tính AC, AB.`, a: R`\(AC=5\) cm, \(AB=5\sqrt3\approx8{,}66\) cm` },
 { q: R`Một con dốc dài 200 m nghiêng 8° so với phương ngang. Đỉnh dốc cao bao nhiêu mét?`, a: R`\(200\sin8^\circ\approx27{,}8\) m` }
]},
{
id: 'duong-tron', group: 'Hình học',
title: 'Đường tròn, tiếp tuyến, độ dài cung, hình quạt',
sum: 'Tiếp tuyến luôn vuông góc với bán kính tại tiếp điểm.',
svg: R`<svg viewBox="0 0 240 150" aria-label="Đường tròn tâm O, hai tiếp tuyến MA và MB"><circle cx="80" cy="75" r="52" fill="none" stroke="var(--ink)" stroke-width="2.5"/><circle cx="80" cy="75" r="3" fill="var(--ink)"/><line x1="80" y1="75" x2="220" y2="75" stroke="var(--mut)" stroke-dasharray="4 4"/><line x1="99.3" y1="26.7" x2="220" y2="75" stroke="var(--red)" stroke-width="3"/><line x1="99.3" y1="123.3" x2="220" y2="75" stroke="var(--red)" stroke-width="3"/><line x1="80" y1="75" x2="99.3" y2="26.7" stroke="var(--blue)" stroke-width="2.5"/><line x1="80" y1="75" x2="99.3" y2="123.3" stroke="var(--blue)" stroke-width="2.5"/><g font-size="14" font-weight="700" fill="var(--ink)"><text x="64" y="80">O</text><text x="96" y="20">A</text><text x="96" y="142">B</text><text x="224" y="80">M</text></g><text x="130" y="32" font-size="13" fill="var(--red)">MA = MB</text></svg>`,
body: R`
<ul><li>Đường kính là dây lớn nhất. Đường kính vuông góc với một dây thì đi qua trung điểm dây đó.</li><li>Đường thẳng và đường tròn \((O;R)\), khoảng cách từ O đến đường thẳng là \(d\): \(d\lt R\) cắt nhau, \(d=R\) tiếp xúc, \(d\gt R\) không giao nhau.</li><li>Tiếp tuyến vuông góc với bán kính tại tiếp điểm.</li><li>Hai tiếp tuyến tại A, B cắt nhau tại M: \(MA=MB\), MO là tia phân giác của \(\widehat{AMB}\), OM là tia phân giác của \(\widehat{AOB}\).</li><li>Hai đường tròn \((O;R),(O';r)\), \(R\ge r\): cắt nhau khi \(R-r\lt OO'\lt R+r\); tiếp xúc ngoài khi \(OO'=R+r\); tiếp xúc trong khi \(OO'=R-r\).</li></ul>
<div class="box"><b>Cung và hình quạt (cung \(n^\circ\))</b>\[l=\frac{\pi Rn}{180},\qquad S_{\text{quạt}}=\frac{\pi R^2n}{360}=\frac{lR}{2},\qquad S_{\text{vành khuyên}}=\pi(R^2-r^2)\]</div>
<div class="box tip"><b>Ví dụ</b>\(R=6\) cm, cung 60°: \(l=\frac{\pi\cdot6\cdot60}{180}=2\pi\approx6{,}28\) cm; \(S_{\text{quạt}}=\frac{\pi\cdot36\cdot60}{360}=6\pi\) cm².</div>
<div class="box warn"><b>Lỗi hay gặp</b>Nhầm công thức chu vi \(2\pi R\) với diện tích \(\pi R^2\); quên chia 180 hoặc 360.</div>`,
pr: [
 { q: R`Đường tròn bán kính 5 cm, dây AB cách tâm 3 cm. Tính AB.`, a: R`\(AB=2\sqrt{25-9}=8\) cm` },
 { q: R`Tính diện tích hình vành khuyên giới hạn bởi hai đường tròn đồng tâm bán kính 5 cm và 3 cm.`, a: R`\(16\pi\approx50{,}27\) cm²` }
]},
{
id: 'goc-noi-tiep', group: 'Hình học',
title: 'Góc nội tiếp, tứ giác nội tiếp, đa giác đều',
sum: 'Chìa khoá của hầu hết bài hình chứng minh trong đề thi.',
svg: R`<svg viewBox="0 0 240 150" aria-label="Góc nội tiếp bằng nửa góc ở tâm"><circle cx="120" cy="75" r="62" fill="none" stroke="var(--ink)" stroke-width="2.5"/><path d="M120 75L76.2 118.8M120 75L163.8 118.8" stroke="var(--blue)" stroke-width="3"/><path d="M120 13L76.2 118.8M120 13L163.8 118.8" stroke="var(--red)" stroke-width="3"/><path d="M111 33a22 22 0 0 0 18 0" fill="none" stroke="var(--red)" stroke-width="2.5"/><path d="M108 87a17 17 0 0 0 24 0" fill="none" stroke="var(--blue)" stroke-width="2.5"/><g font-size="13" font-weight="700"><text x="138" y="40" fill="var(--red)">x</text><text x="134" y="102" fill="var(--blue)">2x</text><text x="114" y="8" fill="var(--ink)">C</text><text x="60" y="132" fill="var(--ink)">A</text><text x="168" y="132" fill="var(--ink)">B</text><text x="108" y="72" fill="var(--ink)">O</text></g></svg>`,
body: R`
<ul><li>Góc ở tâm có số đo bằng số đo cung bị chắn.</li><li>Góc nội tiếp có số đo bằng <b>nửa</b> số đo cung bị chắn. Các góc nội tiếp cùng chắn một cung (hoặc chắn các cung bằng nhau) thì bằng nhau.</li><li>Góc nội tiếp chắn nửa đường tròn là góc vuông.</li></ul>
<div class="box"><b>Tứ giác nội tiếp</b>Tổng hai góc đối bằng 180°. Cách chứng minh tứ giác nội tiếp:<ol><li>Tổng hai góc đối bằng 180°.</li><li>Hai đỉnh kề nhau cùng nhìn cạnh nối hai đỉnh còn lại dưới hai góc bằng nhau (đặc biệt: cùng bằng 90°, khi đó 4 điểm thuộc đường tròn đường kính cạnh đó).</li></ol></div>
<ul><li>Tâm đường tròn ngoại tiếp tam giác là giao ba đường trung trực; tâm đường tròn nội tiếp là giao ba đường phân giác.</li><li>Tam giác vuông: tâm đường tròn ngoại tiếp là trung điểm cạnh huyền.</li><li>Tam giác đều cạnh \(a\): \(R=\frac{a\sqrt3}{3}\), \(r=\frac{a\sqrt3}{6}\).</li><li>Đa giác đều n cạnh: các phép quay tâm O góc \(k\cdot\frac{360^\circ}{n}\) biến đa giác thành chính nó. Lục giác đều nội tiếp \((O;R)\) có cạnh bằng R.</li></ul>
<div class="box tip"><b>Ví dụ</b>Tứ giác ABCD nội tiếp có \(\hat A=70^\circ\) thì \(\hat C=110^\circ\). Góc nội tiếp chắn cung 120° bằng 60°.</div>
<div class="box warn"><b>Lỗi hay gặp</b>Nhầm góc nội tiếp với góc ở tâm nên quên chia đôi; khẳng định tứ giác nội tiếp khi chỉ có hai góc kề bù.</div>`,
pr: [
 { q: R`Tính bán kính đường tròn ngoại tiếp tam giác đều cạnh 6 cm.`, a: R`\(2\sqrt3\) cm` },
 { q: R`Hình nào sau đây luôn nội tiếp được đường tròn: hình thoi, hình chữ nhật, hình bình hành?`, a: R`Hình chữ nhật (hai góc đối đều 90°, tổng 180°).` }
]},
{
id: 'ham-so-bac-hai', group: 'Đại số',
title: 'Hàm số y = ax², phương trình bậc hai, định lí Vi-ét',
sum: 'Phần nặng điểm nhất của đại số trong đề thi.',
svg: R`<svg viewBox="0 0 240 150" aria-label="Parabol với a dương và a âm"><g stroke="var(--line)"><line x1="10" y1="75" x2="230" y2="75"/><line x1="120" y1="6" x2="120" y2="146"/></g><path d="M60 8Q120 142 180 8" fill="none" stroke="var(--blue)" stroke-width="3"/><path d="M50 142Q120 8 190 142" fill="none" stroke="var(--red)" stroke-width="3"/><text x="184" y="22" font-size="13" fill="var(--blue)" font-weight="700">a &gt; 0</text><text x="190" y="138" font-size="13" fill="var(--red)" font-weight="700">a &lt; 0</text><text x="124" y="90" font-size="13" fill="var(--ink)">O</text></svg>`,
body: R`
<p>Đồ thị \(y=ax^2\ (a\ne0)\) là một parabol đỉnh O, nhận trục Oy làm trục đối xứng. \(a\gt0\): bề lõm hướng lên, O là điểm thấp nhất. \(a\lt0\): bề lõm hướng xuống, O là điểm cao nhất.</p>
<div class="box"><b>Công thức nghiệm của \(ax^2+bx+c=0\ (a\ne0)\)</b>\[\Delta=b^2-4ac;\qquad\Delta\gt0:\ x_{1,2}=\frac{-b\pm\sqrt\Delta}{2a};\qquad\Delta=0:\ x_1=x_2=-\frac b{2a};\qquad\Delta\lt0:\ \text{vô nghiệm}\]Khi \(b=2b'\): \(\Delta'=b'^2-ac\), \(x_{1,2}=\frac{-b'\pm\sqrt{\Delta'}}{a}\).</div>
<div class="box"><b>Định lí Vi-ét</b>Nếu phương trình có nghiệm \(x_1,x_2\) thì \(S=x_1+x_2=-\frac ba,\ P=x_1x_2=\frac ca\).<ul><li>\(a+b+c=0\Rightarrow x_1=1,\ x_2=\frac ca\); \(a-b+c=0\Rightarrow x_1=-1,\ x_2=-\frac ca\).</li><li>Hai số có tổng S, tích P là nghiệm của \(X^2-SX+P=0\) (điều kiện \(S^2\ge4P\)).</li><li>\(ac\lt0\) thì phương trình luôn có hai nghiệm trái dấu.</li><li>Hai nghiệm dương: \(\Delta\ge0,\ S\gt0,\ P\gt0\). Hai nghiệm âm: \(\Delta\ge0,\ S\lt0,\ P\gt0\).</li></ul></div>
<div class="box tip"><b>Biểu thức đối xứng hay gặp</b>\(x_1^2+x_2^2=S^2-2P\); \(\frac1{x_1}+\frac1{x_2}=\frac SP\); \((x_1-x_2)^2=S^2-4P\); \(x_1^3+x_2^3=S^3-3SP\).</div>
<div class="box warn"><b>Lỗi hay gặp</b>Dùng Vi-ét khi chưa kiểm tra phương trình có nghiệm; tìm được m nhưng quên đối chiếu điều kiện của \(\Delta\).</div>`,
pr: [
 { q: R`Giải phương trình \(x^2-2\sqrt3x+2=0\).`, a: R`\(\Delta'=1\Rightarrow x=\sqrt3\pm1\)` },
 { q: R`Lập phương trình bậc hai có hai nghiệm là 3 và \(-5\).`, a: R`\(x^2+2x-15=0\)` }
]},
{
id: 'tan-so', group: 'Thống kê – Xác suất',
title: 'Tần số, tần số tương đối, biểu đồ',
sum: 'Đọc bảng, đọc biểu đồ: phần dễ lấy điểm.',
svg: R`<svg viewBox="0 0 240 150" aria-label="Biểu đồ hình quạt"><g transform="translate(75 75)"><path d="M0 0L0-60A60 60 0 0 1 35.3 48.5Z" fill="var(--blue)"/><path d="M0 0L35.3 48.5A60 60 0 0 1-48.5 35.3Z" fill="var(--red)"/><path d="M0 0L-48.5 35.3A60 60 0 0 1-35.3-48.5Z" fill="var(--hi)"/><path d="M0 0L-35.3-48.5A60 60 0 0 1 0-60Z" fill="var(--mut)"/></g><g font-size="13" fill="var(--ink)"><rect x="150" y="30" width="12" height="12" fill="var(--blue)"/><text x="168" y="41">Giỏi 40%</text><rect x="150" y="55" width="12" height="12" fill="var(--red)"/><text x="168" y="66">Khá 25%</text><rect x="150" y="80" width="12" height="12" fill="var(--hi)"/><text x="168" y="91">TB 25%</text><rect x="150" y="105" width="12" height="12" fill="var(--mut)"/><text x="168" y="116">Yếu 10%</text></g></svg>`,
body: R`
<ul><li><b>Tần số</b> \(m\) của một giá trị: số lần giá trị đó xuất hiện trong mẫu dữ liệu.</li><li><b>Tần số tương đối</b>: \(f=\frac mn\cdot100\%\), với \(n\) là tổng số dữ liệu.</li><li>Bảng tần số ghép nhóm: mỗi nhóm có dạng \([a;b)\), gồm các giá trị \(x\) với \(a\le x\lt b\).</li><li>Biểu đồ cột biểu diễn tần số; biểu đồ hình quạt tròn biểu diễn tần số tương đối, góc ở tâm của mỗi phần bằng \(f\cdot360^\circ\).</li><li>Số trung bình: \(\bar x=\frac{m_1x_1+m_2x_2+\dots+m_kx_k}{n}\).</li></ul>
<div class="box tip"><b>Ví dụ</b>Điểm của 20 bạn: 5 (2 bạn), 6 (5), 7 (7), 8 (4), 9 (2). Tần số tương đối của điểm 7 là \(\frac7{20}=35\%\), góc quạt \(0{,}35\cdot360^\circ=126^\circ\).</div>
<div class="box warn"><b>Lỗi hay gặp</b>Đếm nhầm giá trị ở đầu mút nhóm (giá trị bằng b thuộc nhóm sau); tổng tần số tương đối phải bằng 100%, hãy cộng lại để kiểm tra.</div>`,
pr: [
 { q: R`Tung đồng xu 50 lần thấy 20 lần mặt sấp. Tần số tương đối của mặt sấp là bao nhiêu?`, a: R`\(40\%\)` },
 { q: R`Trong biểu đồ hình quạt, một nhóm chiếm 15%. Góc ở tâm của hình quạt đó bằng bao nhiêu?`, a: R`\(54^\circ\)` }
]},
{
id: 'xac-suat', group: 'Thống kê – Xác suất',
title: 'Xác suất của biến cố',
sum: 'Đếm đúng không gian mẫu là xong một nửa bài.',
svg: R`<svg viewBox="0 0 240 150" aria-label="Hai con xúc xắc"><g transform="rotate(-8 70 75)"><rect x="30" y="35" width="80" height="80" rx="14" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.5"/><g fill="var(--red)"><circle cx="50" cy="55" r="7"/><circle cx="70" cy="75" r="7"/><circle cx="90" cy="95" r="7"/></g></g><g transform="rotate(10 170 75)"><rect x="130" y="35" width="80" height="80" rx="14" fill="var(--blue)"/><g fill="#fff"><circle cx="150" cy="55" r="7"/><circle cx="190" cy="55" r="7"/><circle cx="150" cy="95" r="7"/><circle cx="190" cy="95" r="7"/></g></g><text x="120" y="146" text-anchor="middle" font-size="13" fill="var(--ink)">3 + 4 = 7 · P = 6/36 = 1/6</text></svg>`,
body: R`
<ul><li><b>Phép thử ngẫu nhiên</b>: biết trước các kết quả có thể xảy ra nhưng không biết trước kết quả nào.</li><li><b>Không gian mẫu</b> \(\Omega\): tập hợp tất cả các kết quả có thể.</li><li>Khi các kết quả <b>đồng khả năng</b>: \(P(A)=\frac{n(A)}{n(\Omega)}\), luôn có \(0\le P(A)\le1\).</li><li>Liệt kê bằng bảng (gieo 2 xúc xắc: bảng 6×6 = 36 ô) hoặc sơ đồ cây.</li></ul>
<div class="box"><b>Lấy có hoàn lại và không hoàn lại</b>Hộp có n vật, lấy lần lượt 2 vật: có hoàn lại thì \(n\cdot n\) kết quả; không hoàn lại thì \(n(n-1)\) kết quả; lấy đồng thời 2 vật thì \(\frac{n(n-1)}2\) kết quả (liệt kê các cặp).</div>
<div class="box tip"><b>Ví dụ</b>Gieo hai con xúc xắc cân đối. Biến cố “tổng số chấm bằng 7” gồm (1,6), (2,5), (3,4), (4,3), (5,2), (6,1): 6 kết quả. \(P=\frac6{36}=\frac16\).</div>
<div class="box warn"><b>Lỗi hay gặp</b>Coi (1,6) và (6,1) là một kết quả khi hai xúc xắc phân biệt; lấy không hoàn lại mà đếm như có hoàn lại.</div>`,
pr: [
 { q: R`Gieo một đồng xu hai lần. Tính xác suất có ít nhất một lần xuất hiện mặt ngửa.`, a: R`\(\frac34\)` },
 { q: R`Túi có 4 bi đỏ và 6 bi xanh. Lấy ngẫu nhiên 1 bi, tính xác suất được bi đỏ.`, a: R`\(\frac4{10}=\frac25\)` }
]},
{
id: 'tru-non-cau', group: 'Hình học',
title: 'Hình trụ, hình nón, hình cầu',
sum: 'Bài toán thực tế: bồn nước, phễu, quả bóng… Xem thêm ở mục Hình học 3D.',
svg: R`<svg viewBox="0 0 240 150" aria-label="Hình trụ, nón, cầu"><g stroke="var(--ink)" stroke-width="2"><ellipse cx="45" cy="40" rx="28" ry="9" fill="var(--hi)"/><path d="M17 40v70a28 9 0 0 0 56 0V40" fill="var(--hi)" fill-opacity=".45"/><path d="M95 110L122 30L149 110" fill="var(--blue)" fill-opacity=".25"/><ellipse cx="122" cy="110" rx="27" ry="8" fill="var(--blue)" fill-opacity=".25"/><circle cx="195" cy="75" r="32" fill="var(--red)" fill-opacity=".2"/><ellipse cx="195" cy="75" rx="32" ry="9" fill="none" stroke-dasharray="4 3"/></g><g font-size="13" fill="var(--ink)" font-weight="700" text-anchor="middle"><text x="45" y="140">Trụ</text><text x="122" y="140">Nón</text><text x="195" y="140">Cầu</text></g></svg>`,
body: R`
<div class="scroll"><table><tr><th>Hình</th><th>Tạo ra khi quay</th><th>Diện tích xung quanh</th><th>Thể tích</th></tr>
<tr><td>Trụ (r, h)</td><td>hình chữ nhật quanh một cạnh</td><td>\(2\pi rh\)</td><td>\(\pi r^2h\)</td></tr>
<tr><td>Nón (r, h, l)</td><td>tam giác vuông quanh một cạnh góc vuông</td><td>\(\pi rl\)</td><td>\(\frac13\pi r^2h\)</td></tr>
<tr><td>Cầu (R)</td><td>nửa hình tròn quanh đường kính</td><td>\(S=4\pi R^2\)</td><td>\(\frac43\pi R^3\)</td></tr></table></div>
<p>Hình nón: đường sinh \(l=\sqrt{r^2+h^2}\). Diện tích toàn phần: trụ \(2\pi rh+2\pi r^2\), nón \(\pi rl+\pi r^2\). Khai triển mặt xung quanh hình trụ là hình chữ nhật \(2\pi r\times h\); của hình nón là hình quạt bán kính \(l\), góc \(\frac{360^\circ r}{l}\).</p>
<div class="box tip"><b>Ví dụ</b>Bồn nước hình trụ \(r=0{,}5\) m, \(h=1{,}2\) m: \(V=\pi\cdot0{,}25\cdot1{,}2=0{,}3\pi\approx0{,}942\) m³ \(\approx942\) lít.</div>
<div class="box warn"><b>Lỗi hay gặp</b>Đề cho <b>đường kính</b> mà thay thẳng vào bán kính; quên đổi đơn vị (1 m³ = 1000 lít, 1 dm³ = 1 lít, 1 cm³ = 1 ml).</div>
<p><a class="btn sm pri" href="#/toan-9/hinh-3d">Mở phòng Hình học 3D →</a></p>`,
pr: [
 { q: R`Hộp sữa hình trụ có đường kính đáy 8 cm, cao 12 cm. Tính thể tích.`, a: R`\(192\pi\approx603{,}2\) cm³` },
 { q: R`Tính diện tích mặt cầu có đường kính 10 cm.`, a: R`\(100\pi\approx314{,}2\) cm²` }
]}
];
