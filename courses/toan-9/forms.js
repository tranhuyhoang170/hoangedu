// Dạng bài tổng hợp thi vào 10. part = chỉ số trong mảng parts.
const R = String.raw;

export const parts = [
  'Biểu thức và căn thức',
  'Phương trình, hệ phương trình, bất phương trình',
  'Hàm số y = ax² và phương trình bậc hai',
  'Bài toán thực tế lập phương trình, hệ',
  'Thống kê và xác suất',
  'Hình học thực tế',
  'Hình học đường tròn (chứng minh)',
  'Vận dụng cao'
];

const FIG_TIEPTUYEN = R`<svg viewBox="90 55 370 240" aria-label="Đường tròn O, hai tiếp tuyến AB AC, đường kính BD, điểm E và H"><circle cx="200" cy="170" r="90" fill="none" stroke="var(--ink)" stroke-width="2"/><g stroke="var(--blue)" stroke-width="2.2"><line x1="420" y1="170" x2="236.8" y2="87.9"/><line x1="420" y1="170" x2="236.8" y2="252.1"/></g><g stroke="var(--ink)" stroke-width="1.6"><line x1="200" y1="170" x2="420" y2="170"/><line x1="236.8" y1="87.9" x2="236.8" y2="252.1"/><line x1="236.8" y1="87.9" x2="163.2" y2="252.1"/><line x1="420" y1="170" x2="163.2" y2="252.1"/><line x1="236.8" y1="87.9" x2="277.6" y2="215.5" stroke="var(--red)" stroke-dasharray="5 4"/></g><g fill="var(--ink)"><circle cx="200" cy="170" r="3"/><circle cx="236.8" cy="170" r="3"/><circle cx="277.6" cy="215.5" r="3"/></g><g font-size="15" font-weight="700" fill="var(--ink)"><text x="182" y="164">O</text><text x="426" y="175">A</text><text x="232" y="80">B</text><text x="232" y="272">C</text><text x="146" y="266">D</text><text x="280" y="234">E</text><text x="242" y="164">H</text></g></svg>`;
const FIG_DUONGCAO = R`<svg viewBox="70 40 270 270" aria-label="Tam giác ABC nội tiếp (O), đường cao BE, CF, đường kính AK"><circle cx="200" cy="170" r="110" fill="none" stroke="var(--ink)" stroke-width="2"/><polygon points="171.5,63.7 109.9,233.1 295.3,225" fill="none" stroke="var(--ink)" stroke-width="2"/><g stroke="var(--blue)" stroke-width="2"><line x1="109.9" y1="233.1" x2="230.5" y2="140.5"/><line x1="295.3" y1="225" x2="134.2" y2="166.4"/></g><line x1="230.5" y1="140.5" x2="134.2" y2="166.4" stroke="var(--red)" stroke-width="2.2"/><line x1="171.5" y1="63.7" x2="228.5" y2="276.3" stroke="var(--red)" stroke-dasharray="5 4" stroke-width="2"/><g fill="var(--ink)"><circle cx="200" cy="170" r="3"/><circle cx="176.7" cy="181.8" r="3"/></g><g font-size="14" font-weight="700" fill="var(--ink)"><text x="164" y="56">A</text><text x="92" y="244">B</text><text x="300" y="238">C</text><text x="236" y="138">E</text><text x="116" y="164">F</text><text x="166" y="200">H</text><text x="206" y="166">O</text><text x="226" y="294">K</text></g></svg>`;
const FIG_NUA = R`<svg viewBox="60 10 280 240" aria-label="Nửa đường tròn đường kính AB, tiếp tuyến tại C cắt Ax, By tại M, N"><path d="M80 230A120 120 0 0 1 320 230Z" fill="none" stroke="var(--ink)" stroke-width="2"/><g stroke="var(--blue)" stroke-width="2"><line x1="80" y1="240" x2="80" y2="140"/><line x1="320" y1="240" x2="320" y2="14"/></g><line x1="80" y1="160.7" x2="320" y2="22.2" stroke="var(--red)" stroke-width="2.4"/><g stroke="var(--ink)" stroke-width="1.6"><line x1="200" y1="230" x2="80" y2="160.7"/><line x1="200" y1="230" x2="320" y2="22.2"/><line x1="200" y1="230" x2="140" y2="126.1" stroke-dasharray="4 4"/></g><circle cx="200" cy="230" r="3" fill="var(--ink)"/><g font-size="14" font-weight="700" fill="var(--ink)"><text x="68" y="246">A</text><text x="324" y="246">B</text><text x="196" y="248">O</text><text x="132" y="118">C</text><text x="64" y="160">M</text><text x="326" y="30">N</text></g></svg>`;
const FIG_THANG = R`<svg viewBox="0 0 300 190" aria-label="Thang dựa tường tạo góc 65 độ"><rect x="200" y="10" width="20" height="160" fill="var(--line)"/><line x1="20" y1="170" x2="280" y2="170" stroke="var(--ink)" stroke-width="2"/><line x1="133" y1="170" x2="200" y2="27" stroke="var(--red)" stroke-width="5" stroke-linecap="round"/><path d="M188 170v-12h12" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M160 170a27 27 0 0 0-14-24" fill="none" stroke="var(--blue)" stroke-width="2.5"/><text x="162" y="158" font-size="13" fill="var(--blue)" font-weight="700">65°</text><text x="140" y="90" font-size="14" fill="var(--red)" font-weight="700">4 m</text><text x="150" y="186" font-size="13" fill="var(--ink)">x = ?</text><text x="228" y="100" font-size="13" fill="var(--ink)">h = ?</text></svg>`;
const FIG_BI = R`<svg viewBox="0 0 300 200" aria-label="Bình trụ chứa nước, thả viên bi"><path d="M90 30v140a60 14 0 0 0 120 0V30" fill="none" stroke="var(--ink)" stroke-width="2.5"/><ellipse cx="150" cy="30" rx="60" ry="14" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M90 90v80a60 14 0 0 0 120 0V90" fill="var(--blue)" fill-opacity=".22"/><ellipse cx="150" cy="90" rx="60" ry="14" fill="var(--blue)" fill-opacity=".3" stroke="var(--blue)"/><ellipse cx="150" cy="72" rx="60" ry="14" fill="none" stroke="var(--red)" stroke-dasharray="5 4" stroke-width="2"/><circle cx="150" cy="140" r="26" fill="var(--hi)" stroke="var(--ink)" stroke-width="2"/><text x="220" y="76" font-size="13" fill="var(--red)" font-weight="700">mực mới</text><text x="220" y="96" font-size="13" fill="var(--blue)" font-weight="700">mực cũ</text><text x="138" y="145" font-size="13" font-weight="700" fill="var(--ink)">R=3</text><line x1="150" y1="176" x2="210" y2="176" stroke="var(--ink)"/><text x="160" y="196" font-size="13" fill="var(--ink)">r = 4</text></svg>`;
const FIG_QUAT = R`<svg viewBox="0 0 300 190" aria-label="Quạt giấy hình quạt 120 độ"><path d="M150 170L46 110A120 120 0 0 1 254 110Z" fill="var(--line)" stroke="var(--ink)" stroke-width="2"/><path d="M150 170L115.4 150A40 40 0 0 1 184.6 150Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.5"/><path d="M46 110A120 120 0 0 1 254 110L184.6 150A40 40 0 0 0 115.4 150Z" fill="var(--red)" fill-opacity=".35"/><text x="132" y="80" font-size="14" font-weight="700" fill="var(--ink)">phần giấy</text><text x="140" y="186" font-size="13" fill="var(--ink)">120°</text><text x="62" y="152" font-size="13" fill="var(--ink)">30 cm</text></svg>`;

export const forms = [
/* ===== Phần 0: Biểu thức ===== */
{
id: 'rut-gon', part: 0, level: 'Cơ bản',
title: 'Rút gọn biểu thức chứa căn',
recog: R`Biểu thức có \(\sqrt x\) ở tử và mẫu, đề cho điều kiện như \(x\ge0,\ x\ne4\). Câu hỏi đầu tiên của đề thi gần như luôn là dạng này.`,
steps: [R`Ghi điều kiện xác định (căn \(\ge0\), mẫu \(\ne0\)), dù đề đã cho.`, R`Phân tích các mẫu thành nhân tử: \(x-\sqrt x=\sqrt x(\sqrt x-1)\), \(x-9=(\sqrt x-3)(\sqrt x+3)\).`, R`Tìm mẫu chung, quy đồng, cộng trừ tử số.`, R`Phân tích tử thành nhân tử rồi rút gọn với mẫu.`],
tip: R`Khi thấy \(x-9\) ở mẫu, gần như chắc chắn mẫu chung là \((\sqrt x-3)(\sqrt x+3)\). Sau khi rút gọn, thay thử một giá trị như \(x=4\) vào cả biểu thức ban đầu và kết quả để kiểm tra.`,
ex: [
 { q: R`<p>Rút gọn \(P=\dfrac{\sqrt x}{\sqrt x-1}-\dfrac1{x-\sqrt x}\) với \(x\gt0,\ x\ne1\).</p>`,
   sol: R`<p>\(x-\sqrt x=\sqrt x(\sqrt x-1)\). Mẫu chung \(\sqrt x(\sqrt x-1)\):</p>\[P=\frac{x-1}{\sqrt x(\sqrt x-1)}=\frac{(\sqrt x-1)(\sqrt x+1)}{\sqrt x(\sqrt x-1)}=\frac{\sqrt x+1}{\sqrt x}.\]` },
 { q: R`<p>Rút gọn \(A=\dfrac{\sqrt x}{\sqrt x+3}+\dfrac{2\sqrt x}{\sqrt x-3}-\dfrac{3x+9}{x-9}\) với \(x\ge0,\ x\ne9\).</p>`,
   sol: R`<p>Mẫu chung \((\sqrt x-3)(\sqrt x+3)=x-9\). Tử số:</p>\[\sqrt x(\sqrt x-3)+2\sqrt x(\sqrt x+3)-(3x+9)=x-3\sqrt x+2x+6\sqrt x-3x-9=3\sqrt x-9.\]\[A=\frac{3(\sqrt x-3)}{(\sqrt x-3)(\sqrt x+3)}=\frac{3}{\sqrt x+3}.\]` }
],
pr: [
 { q: R`Rút gọn \(B=\dfrac{\sqrt x}{\sqrt x+2}+\dfrac{4\sqrt x}{x-4}\) với \(x\ge0,\ x\ne4\).`, a: R`\(B=\dfrac{\sqrt x}{\sqrt x-2}\)` },
 { q: R`Rút gọn \(\dfrac{x-\sqrt x}{\sqrt x-1}+\dfrac{x-4}{\sqrt x+2}\) với \(x\ge0,\ x\ne1\).`, a: R`\(2\sqrt x-2\)` }
]},
{
id: 'cau-hoi-phu', part: 0, level: 'Vận dụng',
title: 'Câu hỏi phụ sau khi rút gọn: tính giá trị, so sánh, bất phương trình',
recog: R`Sau khi rút gọn được \(P\), đề hỏi: tính P tại \(x=\dots\); tìm x để \(P=k\), \(P\lt k\); so sánh P với 1; tìm giá trị lớn nhất, nhỏ nhất của P.`,
steps: [R`Tính giá trị: rút gọn \(\sqrt x\) trước (ví dụ \(x=4-2\sqrt3\Rightarrow\sqrt x=\sqrt3-1\)) rồi mới thay.`, R`Giải \(P\lt k\): chuyển vế \(P-k\lt0\), quy đồng, xét dấu tử và mẫu (mẫu thường dương).`, R`So sánh với 1: xét hiệu \(P-1\).`, R`GTLN, GTNN: dùng \(\sqrt x\ge0\) để chặn mẫu hoặc tử.`, R`Kết hợp với điều kiện xác định ở bước cuối.`],
tip: R`Mẫu dạng \(\sqrt x+a\) với \(a\gt0\) luôn dương, nên khi nhân hai vế bất phương trình với nó không đổi chiều.`,
ex: [
 { q: R`<p>Cho \(A=\dfrac{3}{\sqrt x+3}\) (\(x\ge0,\ x\ne9\)). a) Tính A khi \(x=4-2\sqrt3\). b) Tìm giá trị lớn nhất của A. c) Tìm x để \(A\gt\frac12\). d) Tìm x nguyên để A nguyên.</p>`,
   sol: R`<p>a) \(\sqrt x=\sqrt{(\sqrt3-1)^2}=\sqrt3-1\Rightarrow A=\frac{3}{\sqrt3+2}=\frac{3(2-\sqrt3)}{4-3}=6-3\sqrt3\).</p><p>b) \(\sqrt x+3\ge3\Rightarrow A\le1\). \(\max A=1\) khi \(x=0\).</p><p>c) \(\frac3{\sqrt x+3}\gt\frac12\iff6\gt\sqrt x+3\iff\sqrt x\lt3\iff0\le x\lt9\).</p><p>d) \(0\lt A\le1\) nên A nguyên khi \(A=1\iff x=0\).</p>` },
 { q: R`<p>Cho \(P=\dfrac{\sqrt x+1}{\sqrt x}\) (\(x\gt0,\ x\ne1\)). a) So sánh P với 1. b) Tìm x để \(P\lt2\).</p>`,
   sol: R`<p>a) \(P-1=\frac1{\sqrt x}\gt0\Rightarrow P\gt1\).</p><p>b) Vì \(\sqrt x\gt0\): \(P\lt2\iff\sqrt x+1\lt2\sqrt x\iff\sqrt x\gt1\iff x\gt1\).</p>` }
],
pr: [
 { q: R`Với \(P=\dfrac{\sqrt x+2}{\sqrt x+1}\ (x\ge0)\), tìm giá trị lớn nhất của P.`, a: R`\(P=1+\frac1{\sqrt x+1}\le2\); max bằng 2 khi \(x=0\).` },
 { q: R`Với \(Q=\dfrac{-3}{\sqrt x+3}\), tìm x để \(Q=-\frac13\).`, a: R`\(\sqrt x+3=9\Rightarrow x=36\)` }
]},
{
id: 'x-nguyen', part: 0, level: 'Vận dụng',
title: 'Tìm x nguyên để biểu thức nhận giá trị nguyên',
recog: R`Đề hỏi “tìm giá trị nguyên của x để P có giá trị nguyên” hoặc “tìm x để P nguyên”.`,
steps: [R`Tách phần nguyên: \(\frac{\sqrt x+2}{\sqrt x-3}=1+\frac{5}{\sqrt x-3}\).`, R`Lập luận: với x nguyên, nếu \(\sqrt x\) vô tỉ thì P vô tỉ, nên \(\sqrt x\) phải là số nguyên.`, R`Cho mẫu là ước của tử còn lại, liệt kê các trường hợp.`, R`Loại các giá trị \(\sqrt x\lt0\) hoặc vi phạm điều kiện, thử lại.`],
tip: R`Khác với “tìm x nguyên”, câu “tìm x để P nguyên” (x thực) thường giải bằng cách chặn: tìm khoảng giá trị của P rồi xét từng số nguyên trong khoảng đó.`,
ex: [
 { q: R`<p>Tìm x nguyên để \(Q=\dfrac{\sqrt x+2}{\sqrt x-3}\) nhận giá trị nguyên (\(x\ge0,\ x\ne9\)).</p>`,
   sol: R`<p>\(Q=1+\frac5{\sqrt x-3}\). x nguyên mà Q nguyên thì \(\sqrt x\) nguyên và \(\sqrt x-3\in\{\pm1;\pm5\}\).</p><p>\(\sqrt x\in\{4;2;8;-2\}\); loại \(-2\). Vậy \(x\in\{4;16;64\}\). Thử lại: \(x=4\Rightarrow Q=-4\); \(x=16\Rightarrow Q=6\); \(x=64\Rightarrow Q=2\). ✓</p>` },
 { q: R`<p>Tìm x để \(M=\dfrac{2}{\sqrt x+1}\) nhận giá trị nguyên (\(x\ge0\)).</p>`,
   sol: R`<p>\(\sqrt x+1\ge1\Rightarrow0\lt M\le2\). M nguyên nên \(M\in\{1;2\}\).</p><p>\(M=2\iff x=0\); \(M=1\iff\sqrt x=1\iff x=1\). Vậy \(x\in\{0;1\}\).</p>` }
],
pr: [ { q: R`Tìm x nguyên để \(\dfrac{\sqrt x+1}{\sqrt x-1}\) nguyên.`, a: R`\(1+\frac2{\sqrt x-1}\): \(\sqrt x-1\in\{\pm1;\pm2\}\Rightarrow x\in\{0;4;9\}\)` } ]
},

/* ===== Phần 1: Phương trình, hệ ===== */
{
id: 'giai-he', part: 1, level: 'Cơ bản',
title: 'Giải hệ phương trình (thế, cộng, đặt ẩn phụ)',
recog: R`Hệ hai phương trình hai ẩn; nếu ẩn nằm ở mẫu như \(\frac1x,\ \frac1{x-1}\) thì đặt ẩn phụ.`,
steps: [R`Chọn cách: có ẩn hệ số 1 thì dùng thế; hệ số bằng hoặc đối nhau thì cộng đại số.`, R`Ẩn ở mẫu: ghi điều kiện, đặt \(u=\frac1x,\ v=\frac1y\), giải hệ theo u, v.`, R`Tìm lại x, y, đối chiếu điều kiện.`, R`Kết luận nghiệm dạng cặp \((x;y)\) và thử lại.`],
ex: [
 { q: R`<p>Giải hệ \(\begin{cases}3x+2y=7\\x-2y=-3\end{cases}\)</p>`, sol: R`<p>Cộng hai phương trình: \(4x=4\Rightarrow x=1\); thay vào: \(1-2y=-3\Rightarrow y=2\). Nghiệm \((1;2)\).</p>` },
 { q: R`<p>Giải hệ \(\begin{cases}\frac1x+\frac1y=\frac56\\\frac1x-\frac1y=\frac16\end{cases}\)</p>`, sol: R`<p>Điều kiện \(x,y\ne0\). Đặt \(u=\frac1x,\ v=\frac1y\): \(u+v=\frac56,\ u-v=\frac16\Rightarrow u=\frac12,\ v=\frac13\). Vậy \(x=2,\ y=3\). Nghiệm \((2;3)\).</p>` },
 { q: R`<p>Giải hệ \(\begin{cases}\frac{2}{x-1}+\frac{1}{y+1}=3\\\frac{1}{x-1}-\frac{2}{y+1}=-1\end{cases}\)</p>`, sol: R`<p>Điều kiện \(x\ne1,\ y\ne-1\). Đặt \(u=\frac1{x-1},\ v=\frac1{y+1}\): \(2u+v=3,\ u-2v=-1\). Từ phương trình thứ hai \(u=2v-1\Rightarrow5v-2=3\Rightarrow v=1,\ u=1\). Vậy \(x=2,\ y=0\).</p>` }
],
pr: [ { q: R`Giải hệ \(\begin{cases}\frac x2+\frac y3=3\\x-y=1\end{cases}\)`, a: R`\((4;3)\)` }, { q: R`Giải hệ \(\begin{cases}2x+3y=13\\3x-y=3\end{cases}\)`, a: R`\((2;3)\)` } ]
},
{
id: 'he-tham-so', part: 1, level: 'Vận dụng',
title: 'Hệ phương trình chứa tham số',
recog: R`Hệ có tham số m; hỏi điều kiện để hệ có nghiệm duy nhất, vô nghiệm, hoặc nghiệm thoả một điều kiện.`,
steps: [R`Khử một ẩn để được phương trình dạng \(A(m)\cdot x=B(m)\).`, R`Nghiệm duy nhất \(\iff A(m)\ne0\); vô nghiệm \(\iff A(m)=0,\ B(m)\ne0\).`, R`Biểu diễn x, y theo m.`, R`Thay vào điều kiện đề cho, giải tìm m và đối chiếu \(A(m)\ne0\).`],
ex: [
 { q: R`<p>Cho hệ \(\begin{cases}mx+y=5\\2x-y=-2\end{cases}\). a) Tìm m để hệ có nghiệm duy nhất. b) Tìm m để nghiệm thoả \(x+y=4\).</p>`,
   sol: R`<p>a) Cộng hai phương trình: \((m+2)x=3\). Hệ có nghiệm duy nhất \(\iff m\ne-2\).</p><p>b) \(x=\frac3{m+2},\ y=2x+2=\frac6{m+2}+2\). \(x+y=\frac9{m+2}+2=4\iff m+2=\frac92\iff m=\frac52\) (thoả \(m\ne-2\)).</p>` }
],
pr: [ { q: R`Tìm m để hệ \(\begin{cases}x+my=2\\2x+4y=4\end{cases}\) có vô số nghiệm.`, a: R`\(\frac12=\frac m4=\frac24\Rightarrow m=2\)` } ]
},
{
id: 'pt-quy-ve', part: 1, level: 'Cơ bản',
title: 'Phương trình tích, chứa ẩn ở mẫu, trùng phương',
recog: R`Phương trình có thể đưa về tích; có ẩn ở mẫu; hoặc dạng \(ax^4+bx^2+c=0\).`,
steps: [R`Phương trình tích: chuyển hết về một vế, đặt nhân tử chung, dùng \(A\cdot B=0\).`, R`Ẩn ở mẫu: điều kiện, quy đồng, khử mẫu, giải, đối chiếu.`, R`Trùng phương: đặt \(t=x^2\ge0\), giải phương trình bậc hai theo t, loại t âm.`],
ex: [
 { q: R`<p>Giải \(\dfrac{x+2}{x-2}-\dfrac1x=\dfrac{2}{x(x-2)}\).</p>`, sol: R`<p>Điều kiện \(x\ne0,\ x\ne2\). Nhân hai vế với \(x(x-2)\): \(x(x+2)-(x-2)=2\iff x^2+x=0\iff x=0\) hoặc \(x=-1\).</p><p>\(x=0\) không thoả điều kiện. Vậy \(x=-1\).</p>` },
 { q: R`<p>Giải \(x^4-5x^2+4=0\).</p>`, sol: R`<p>Đặt \(t=x^2\ge0\): \(t^2-5t+4=0\), có \(a+b+c=0\) nên \(t=1\) hoặc \(t=4\) (đều nhận). Vậy \(x\in\{\pm1;\pm2\}\).</p>` }
],
pr: [ { q: R`Giải \((x^2-4)(2x-3)=0\).`, a: R`\(x\in\{2;-2;\frac32\}\)` }, { q: R`Giải \(x^4+3x^2-4=0\).`, a: R`\(t=1\) (nhận), \(t=-4\) (loại) ⇒ \(x=\pm1\)` } ]
},
{
id: 'bat-pt', part: 1, level: 'Cơ bản',
title: 'Bất phương trình bậc nhất và bài toán thực tế',
recog: R`Đề có các cụm “không quá”, “tối đa”, “ít nhất”, “nhiều nhất”: lập bất phương trình.`,
steps: [R`Gọi ẩn, điều kiện (thường là số tự nhiên).`, R`Dịch “không quá” thành \(\le\), “ít nhất” thành \(\ge\).`, R`Giải bất phương trình, nhớ đổi chiều khi chia số âm.`, R`Chọn giá trị phù hợp với thực tế (số nguyên lớn nhất hoặc nhỏ nhất).`],
ex: [
 { q: R`<p>Taxi tính 10 000 đồng cho km đầu tiên và 14 000 đồng cho mỗi km tiếp theo. Có 150 000 đồng thì đi được tối đa bao nhiêu km?</p>`, sol: R`<p>Gọi số km là \(x\ (x\ge1)\): \(10000+14000(x-1)\le150000\iff x-1\le10\iff x\le11\). Đi tối đa 11 km.</p>` },
 { q: R`<p>Giải \(\dfrac{2x-1}{3}-\dfrac{x+1}{2}\le1\).</p>`, sol: R`<p>Nhân hai vế với 6: \(2(2x-1)-3(x+1)\le6\iff x-5\le6\iff x\le11\).</p>` }
],
pr: [ { q: R`Giải \(2(x-1)-3\ge5x+4\).`, a: R`\(x\le-3\)` } ]
},

/* ===== Phần 2: Hàm số, bậc hai ===== */
{
id: 'ham-so-y-ax2', part: 2, level: 'Cơ bản',
title: 'Hàm số y = ax²: xác định a, điểm thuộc đồ thị, bài toán thực tế',
recog: R`Đề cho parabol đi qua một điểm, hỏi a; hỏi tọa độ điểm thuộc đồ thị; hoặc công thức thực tế dạng \(s=5t^2\), \(F=av^2\).`,
steps: [R`Điểm \(M(x_0;y_0)\) thuộc đồ thị \(\iff y_0=ax_0^2\).`, R`Vẽ đồ thị: lập bảng 5 giá trị \(x=-2;-1;0;1;2\), nối thành đường cong trơn.`, R`Bài thực tế: thay số đã biết vào công thức, giải tìm đại lượng còn lại, chú ý điều kiện dương.`],
ex: [
 { q: R`<p>Quãng đường vật rơi tự do \(s=5t^2\) (m), t tính bằng giây. Thả vật từ độ cao 80 m, sau bao lâu vật chạm đất?</p>`, sol: R`<p>\(5t^2=80\iff t^2=16\iff t=4\) (vì \(t\gt0\)). Sau 4 giây.</p>` },
 { q: R`<p>Tìm các điểm thuộc parabol \(y=-\frac12x^2\) có tung độ bằng \(-8\).</p>`, sol: R`<p>\(-\frac12x^2=-8\iff x^2=16\iff x=\pm4\). Hai điểm \((4;-8)\) và \((-4;-8)\).</p>` }
],
pr: [ { q: R`Parabol \(y=ax^2\) đi qua \((-3;3)\). Tìm a.`, a: R`\(a=\frac13\)` } ]
},
{
id: 'giai-pt-bac-hai', part: 2, level: 'Cơ bản',
title: 'Giải nhanh phương trình bậc hai',
recog: R`Phương trình \(ax^2+bx+c=0\) với hệ số cụ thể.`,
steps: [R`Thử nhẩm: \(a+b+c=0\) hoặc \(a-b+c=0\).`, R`Nếu b chẵn dùng \(\Delta'\), ngược lại dùng \(\Delta\).`, R`Khuyết hệ số: \(ax^2+bx=0\) đặt x làm nhân tử; \(ax^2+c=0\) chuyển vế.`],
ex: [
 { q: R`<p>Giải \(2026x^2-2025x-1=0\).</p>`, sol: R`<p>\(a+b+c=2026-2025-1=0\Rightarrow x_1=1,\ x_2=\frac ca=-\frac1{2026}\).</p>` },
 { q: R`<p>Giải \(x^2-2\sqrt3x+2=0\).</p>`, sol: R`<p>\(b'=-\sqrt3\), \(\Delta'=3-2=1\Rightarrow x=\sqrt3\pm1\).</p>` },
 { q: R`<p>Giải \(2x^2-7x+3=0\).</p>`, sol: R`<p>\(\Delta=49-24=25\Rightarrow x_1=\frac{7+5}4=3,\ x_2=\frac{7-5}4=\frac12\).</p>` }
],
pr: [ { q: R`Giải \(x^2+8x+15=0\).`, a: R`\(x\in\{-3;-5\}\)` }, { q: R`Giải \(3x^2-5x-2=0\).`, a: R`\(x\in\{2;-\frac13\}\)` } ]
},
{
id: 'dieu-kien-nghiem', part: 2, level: 'Vận dụng',
title: 'Phương trình chứa tham số: điều kiện về nghiệm và dấu nghiệm',
recog: R`Hỏi m để phương trình có nghiệm, hai nghiệm phân biệt, nghiệm kép, hai nghiệm trái dấu, hai nghiệm dương.`,
steps: [R`Tính \(\Delta\) hoặc \(\Delta'\) theo m.`, R`Có nghiệm: \(\Delta\ge0\); hai nghiệm phân biệt: \(\Delta\gt0\); nghiệm kép: \(\Delta=0\).`, R`Trái dấu: \(ac\lt0\) (không cần xét \(\Delta\)).`, R`Hai nghiệm dương: \(\Delta\ge0,\ S\gt0,\ P\gt0\).`],
ex: [
 { q: R`<p>Cho \(x^2-2(m-1)x+m^2-3=0\). Tìm m để phương trình: a) có hai nghiệm phân biệt; b) có nghiệm kép, tìm nghiệm kép; c) có hai nghiệm trái dấu; d) có hai nghiệm dương.</p>`,
   sol: R`<p>\(\Delta'=(m-1)^2-(m^2-3)=-2m+4\).</p><p>a) \(\Delta'\gt0\iff m\lt2\). b) \(m=2\), nghiệm kép \(x=m-1=1\).</p><p>c) \(P=m^2-3\lt0\iff-\sqrt3\lt m\lt\sqrt3\).</p><p>d) \(m\le2\), \(S=2(m-1)\gt0\iff m\gt1\), \(P=m^2-3\gt0\iff|m|\gt\sqrt3\). Kết hợp: \(\sqrt3\lt m\le2\).</p>` }
],
pr: [ { q: R`Tìm m để \(x^2-4x+m=0\) có hai nghiệm phân biệt.`, a: R`\(m\lt4\)` }, { q: R`Chứng minh \(x^2-(m+2)x+m+1=0\) luôn có nghiệm.`, a: R`\(\Delta=m^2\ge0\) với mọi m.` } ]
},
{
id: 'viet-doi-xung', part: 2, level: 'Vận dụng',
title: 'Vi-ét: tính biểu thức đối xứng, lập phương trình',
recog: R`Đề cho phương trình và hỏi giá trị của biểu thức như \(x_1^2+x_2^2\), \(\frac1{x_1}+\frac1{x_2}\) mà không cần giải.`,
steps: [R`Kiểm tra phương trình có nghiệm (\(\Delta\ge0\) hoặc \(ac\lt0\)).`, R`Viết \(S=-\frac ba,\ P=\frac ca\).`, R`Biến đổi biểu thức về S và P.`],
tip: R`\(x_1^2+x_2^2=S^2-2P\); \((x_1-x_2)^2=S^2-4P\); \(x_1^3+x_2^3=S^3-3SP\); \(x_1^2x_2+x_1x_2^2=SP\).`,
ex: [
 { q: R`<p>Cho \(x^2-5x+3=0\) có hai nghiệm \(x_1,x_2\). Tính \(A=x_1^2+x_2^2\), \(B=\frac1{x_1}+\frac1{x_2}\), \(C=|x_1-x_2|\), \(D=x_1^3+x_2^3\). Lập phương trình có hai nghiệm \(2x_1,\ 2x_2\).</p>`,
   sol: R`<p>\(\Delta=13\gt0\). \(S=5,\ P=3\).</p><p>\(A=25-6=19\); \(B=\frac53\); \(C=\sqrt{25-12}=\sqrt{13}\); \(D=125-45=80\).</p><p>Hai số \(2x_1,2x_2\) có tổng 10, tích 12: \(X^2-10X+12=0\).</p>` }
],
pr: [ { q: R`Với \(x^2+3x-5=0\), tính \(x_1^2+x_2^2\).`, a: R`\(9+10=19\)` } ]
},
{
id: 'viet-khong-doi-xung', part: 2, level: 'Vận dụng cao',
title: 'Vi-ét: hệ thức không đối xứng',
recog: R`Điều kiện như \(x_1=2x_2\), \(2x_1+x_2=5\), \(x_1-x_2=1\): không biểu diễn trực tiếp qua S, P được.`,
steps: [R`Tìm điều kiện có nghiệm.`, R`Kết hợp hệ thức đề cho với \(x_1+x_2=S\) để tìm từng nghiệm.`, R`Thay vào \(x_1x_2=P\) hoặc vào phương trình để tìm m.`, R`Nếu phương trình nhẩm được nghiệm (a+b+c=0) thì xét các trường hợp gán nghiệm.`],
ex: [
 { q: R`<p>Tìm m để \(x^2-6x+m=0\) có hai nghiệm thoả \(x_1=2x_2\).</p>`, sol: R`<p>\(x_1+x_2=3x_2=6\Rightarrow x_2=2,\ x_1=4\Rightarrow m=x_1x_2=8\). Kiểm tra \(\Delta'=9-8\gt0\). ✓</p>` },
 { q: R`<p>Tìm m để \(x^2-(m+1)x+m=0\) có hai nghiệm phân biệt thoả \(2x_1+x_2=5\).</p>`, sol: R`<p>\(a+b+c=0\) nên hai nghiệm là 1 và m; phân biệt khi \(m\ne1\).</p><p>Nếu \(x_1=1,\ x_2=m\): \(2+m=5\Rightarrow m=3\). Nếu \(x_1=m,\ x_2=1\): \(2m+1=5\Rightarrow m=2\). Vậy \(m\in\{2;3\}\).</p>` }
],
pr: [ { q: R`Tìm m để \(x^2-7x+m=0\) có hai nghiệm thoả \(x_1-x_2=1\).`, a: R`\(x_1=4,\ x_2=3\Rightarrow m=12\)` } ]
},
{
id: 'parabol-duong-thang', part: 2, level: 'Vận dụng',
title: 'Parabol và đường thẳng: giao điểm, tiếp xúc, diện tích',
recog: R`Đề cho \((P):y=ax^2\) và \((d):y=mx+n\); hỏi tọa độ giao điểm, điều kiện cắt, tiếp xúc, hoặc hệ thức giữa hoành độ giao điểm.`,
steps: [R`Phương trình hoành độ giao điểm: \(ax^2=mx+n\iff ax^2-mx-n=0\).`, R`Số giao điểm bằng số nghiệm: \(\Delta\gt0\) cắt 2 điểm, \(\Delta=0\) tiếp xúc, \(\Delta\lt0\) không giao.`, R`Hai giao điểm nằm hai phía trục tung: \(ac\lt0\).`, R`Áp dụng Vi-ét cho hoành độ; tung độ tính bằng \(y=ax^2\).`],
tip: R`Thử ngay trong mục Trực quan 2D: kéo m để thấy đường thẳng cắt, tiếp xúc, rời parabol.`,
ex: [
 { q: R`<p>Cho \((P):y=x^2\), \((d):y=2x+m\). Tìm m để (d) cắt (P) tại hai điểm có hoành độ thoả \(x_1^2+x_2^2=10\).</p>`, sol: R`<p>\(x^2-2x-m=0\), \(\Delta'=1+m\gt0\iff m\gt-1\). Vi-ét: \(S=2,\ P=-m\). \(4+2m=10\Rightarrow m=3\) (nhận).</p>` },
 { q: R`<p>Cho \((P):y=x^2\), \((d):y=2x+3\). Tìm tọa độ giao điểm A, B và tính diện tích tam giác OAB.</p>`, svg: R`<svg viewBox="0 0 300 220" aria-label="Parabol y=x² cắt đường thẳng y=2x+3 tại A(-1;1), B(3;9)"><line x1="10" y1="200" x2="290" y2="200" stroke="var(--mut)"/><line x1="110" y1="10" x2="110" y2="215" stroke="var(--mut)"/><path d="M50 20Q110 380 170 20" fill="none" stroke="var(--blue)" stroke-width="3"/><path d="M70 200L210 20" stroke="var(--red)" stroke-width="3" opacity=".3"/><line x1="78" y1="190" x2="206" y2="26" stroke="var(--red)" stroke-width="3"/><polygon points="110,200 90,190 170,30" fill="var(--hi)" fill-opacity=".5" stroke="var(--ink)" stroke-width="1.5"/><g font-size="13" font-weight="700" fill="var(--ink)"><text x="72" y="186">A(−1;1)</text><text x="176" y="34">B(3;9)</text><text x="114" y="214">O</text><text x="114" y="142">(0;3)</text></g></svg>`,
   sol: R`<p>\(x^2-2x-3=0\Rightarrow x=-1\) hoặc \(x=3\). \(A(-1;1),\ B(3;9)\).</p><p>(d) cắt Oy tại \(I(0;3)\). \(S_{OAB}=S_{OAI}+S_{OBI}=\frac12\cdot3\cdot1+\frac12\cdot3\cdot3=6\) (đvdt).</p>` }
],
pr: [ { q: R`Tìm m để \(y=2x-m\) tiếp xúc với \(y=x^2\). Tìm tiếp điểm.`, a: R`\(x^2-2x+m=0,\ \Delta'=1-m=0\Rightarrow m=1\), tiếp điểm \((1;1)\)` } ]
},

/* ===== Phần 3: Bài toán thực tế ===== */
{
id: 'chuyen-dong', part: 3, level: 'Vận dụng',
title: 'Toán chuyển động (đi – về, xuôi – ngược dòng)',
recog: R`Có quãng đường, vận tốc, thời gian; “đến sớm hơn”, “muộn hơn”, “xuôi dòng”, “ngược dòng”.`,
steps: [R`Gọi vận tốc (hoặc thời gian) là x, ghi đơn vị và điều kiện.`, R`Lập bảng: quãng đường – vận tốc – thời gian cho từng giai đoạn, dùng \(t=\frac sv\).`, R`Xuôi dòng: \(v_{thực}+v_{nước}\); ngược dòng: \(v_{thực}-v_{nước}\).`, R`Lập phương trình theo hiệu hoặc tổng thời gian; đổi phút ra giờ.`],
ex: [
 { q: R`<p>Ô tô đi quãng đường 120 km. Thực tế xe đi nhanh hơn dự định 10 km/h nên đến sớm 36 phút. Tính vận tốc dự định.</p>`, sol: R`<p>Gọi vận tốc dự định là \(x\) km/h \((x\gt0)\); 36 phút = 0,6 giờ.</p>\[\frac{120}x-\frac{120}{x+10}=0{,}6\iff x^2+10x-2000=0\]<p>\(\Rightarrow x=40\) (nhận), \(x=-50\) (loại). Vận tốc dự định 40 km/h.</p>` },
 { q: R`<p>Ca nô xuôi dòng 48 km rồi ngược dòng 48 km hết tổng cộng 5 giờ. Vận tốc dòng nước 4 km/h. Tính vận tốc thực của ca nô.</p>`, sol: R`<p>Gọi vận tốc thực là \(x\) km/h \((x\gt4)\).</p>\[\frac{48}{x+4}+\frac{48}{x-4}=5\iff5x^2-96x-80=0\]<p>\(\Delta'=48^2+400=2704=52^2\Rightarrow x=20\) (nhận) hoặc \(x=-0{,}8\) (loại). Vận tốc thực 20 km/h.</p>` }
],
pr: [ { q: R`Một người đi xe đạp từ A đến B dài 36 km. Lúc về đi nhanh hơn 3 km/h nên thời gian về ít hơn thời gian đi 36 phút. Tính vận tốc lúc đi.`, a: R`\(\frac{36}x-\frac{36}{x+3}=0{,}6\Rightarrow x^2+3x-180=0\Rightarrow x=12\) km/h` } ]
},
{
id: 'nang-suat', part: 3, level: 'Vận dụng',
title: 'Toán năng suất, làm chung – làm riêng',
recog: R`Hai đội, hai vòi cùng làm; hoặc kế hoạch và thực tế (mỗi ngày làm thêm, xong sớm).`,
steps: [R`Làm xong việc trong x giờ thì 1 giờ làm được \(\frac1x\) công việc.`, R`Cùng làm: cộng phần việc mỗi giờ của từng đội.`, R`Kế hoạch – thực tế: số ngày \(=\frac{\text{tổng sản phẩm}}{\text{năng suất}}\).`],
ex: [
 { q: R`<p>Hai vòi cùng chảy vào bể cạn thì 4 giờ đầy. Chảy riêng, vòi I đầy bể nhanh hơn vòi II 6 giờ. Mỗi vòi chảy riêng bao lâu thì đầy?</p>`, sol: R`<p>Gọi thời gian vòi I là \(x\) giờ \((x\gt4)\): \(\frac1x+\frac1{x+6}=\frac14\iff x^2-2x-24=0\Rightarrow x=6\). Vòi I 6 giờ, vòi II 12 giờ.</p>` },
 { q: R`<p>Theo kế hoạch, xưởng may 360 áo trong một số ngày. Thực tế mỗi ngày may thêm 4 áo nên xong sớm 1 ngày. Kế hoạch mỗi ngày may bao nhiêu áo?</p>`, sol: R`<p>Gọi số áo mỗi ngày theo kế hoạch là x \((x\in\mathbb N^*)\): \(\frac{360}x-\frac{360}{x+4}=1\iff x^2+4x-1440=0\).</p><p>\(\Delta'=1444=38^2\Rightarrow x=36\). Mỗi ngày 36 áo.</p>` }
],
pr: [ { q: R`Hai đội cùng làm một công việc trong 12 ngày thì xong. Đội I làm riêng nhanh hơn đội II 10 ngày. Mỗi đội làm riêng mất bao lâu?`, a: R`Đội I 20 ngày, đội II 30 ngày.` }, { q: R`Tổ dự định trồng 300 cây; mỗi ngày trồng thêm 5 cây nên xong sớm 2 ngày. Mỗi ngày dự định trồng bao nhiêu cây?`, a: R`25 cây` } ]
},
{
id: 'phan-tram', part: 3, level: 'Vận dụng',
title: 'Toán phần trăm, giá cả, lãi suất',
recog: R`Có “tăng a%”, “giảm a%”, “vượt mức”, “lãi suất”, “giảm giá”, tổng tiền hai loại hàng.`,
steps: [R`Tăng \(a\%\): nhân \(1+\frac a{100}\); giảm \(a\%\): nhân \(1-\frac a{100}\).`, R`Hai lần giảm liên tiếp: nhân hai hệ số, không cộng phần trăm.`, R`Hai loại hàng: lập hệ theo tổng số lượng và tổng tiền.`, R`Lãi kép sau n năm: \(A(1+r)^n\).`],
ex: [
 { q: R`<p>Tháng trước hai tổ làm được 800 sản phẩm. Tháng này tổ I vượt 15%, tổ II vượt 20% nên làm được 945 sản phẩm. Tháng trước mỗi tổ làm bao nhiêu?</p>`, sol: R`<p>\(x+y=800\), \(1{,}15x+1{,}2y=945\Rightarrow960-0{,}05x=945\Rightarrow x=300,\ y=500\).</p>` },
 { q: R`<p>Một chiếc áo giảm giá 20%, sau đó giảm tiếp 10% trên giá mới thì còn 360 000 đồng. Tính giá ban đầu.</p>`, sol: R`<p>\(x\cdot0{,}8\cdot0{,}9=360000\Rightarrow x=500000\) đồng. (Không phải giảm 30%!)</p>` },
 { q: R`<p>Rạp bán vé người lớn 60 000 đồng, vé trẻ em 35 000 đồng. Bán 150 vé thu 7 250 000 đồng. Mỗi loại bao nhiêu vé?</p>`, sol: R`<p>\(x+y=150\), \(60x+35y=7250\) (nghìn đồng) \(\Rightarrow25x=2000\Rightarrow x=80,\ y=70\).</p>` }
],
pr: [ { q: R`Mua 2 cái bánh A và 3 cái bánh B hết 210 nghìn; 3 cái A và 1 cái B hết 175 nghìn. Tính giá mỗi loại.`, a: R`A 45 nghìn, B 40 nghìn` }, { q: R`Gửi 100 triệu đồng, lãi suất 6%/năm, lãi nhập gốc. Sau 2 năm được bao nhiêu?`, a: R`\(100\cdot1{,}06^2=112{,}36\) triệu đồng` } ]
},
{
id: 'hinh-hoc-lap-pt', part: 3, level: 'Cơ bản',
title: 'Toán có nội dung hình học (diện tích, chu vi, Py-ta-go)',
recog: R`Mảnh vườn, mảnh đất, khung ảnh hình chữ nhật; tam giác vuông biết cạnh huyền.`,
steps: [R`Gọi một kích thước là x, biểu diễn kích thước còn lại.`, R`Lập phương trình theo diện tích, chu vi hoặc định lí Py-ta-go.`, R`Nếu biết tổng và tích: hai số là nghiệm của \(X^2-SX+P=0\).`],
ex: [
 { q: R`<p>Mảnh vườn hình chữ nhật chu vi 56 m, diện tích 192 m². Tính các kích thước.</p>`, sol: R`<p>Nửa chu vi 28: hai kích thước là nghiệm của \(X^2-28X+192=0\), \(\Delta'=4\Rightarrow X=16;\ 12\). Dài 16 m, rộng 12 m.</p>` },
 { q: R`<p>Tam giác vuông có cạnh huyền 13 cm, hai cạnh góc vuông hơn kém nhau 7 cm. Tính hai cạnh góc vuông.</p>`, sol: R`<p>\(x^2+(x+7)^2=169\iff x^2+7x-60=0\Rightarrow x=5\). Hai cạnh 5 cm và 12 cm.</p>` }
],
pr: [ { q: R`Mảnh đất hình chữ nhật có chiều dài hơn chiều rộng 5 m, diện tích 150 m². Tính chu vi.`, a: R`Rộng 10 m, dài 15 m, chu vi 50 m` } ]
},

/* ===== Phần 4: Thống kê – xác suất ===== */
{
id: 'thong-ke', part: 4, level: 'Cơ bản',
title: 'Bảng tần số, tần số tương đối, biểu đồ',
recog: R`Đề cho bảng số liệu, biểu đồ cột hoặc hình quạt; hỏi tần số tương đối, số phần trăm, góc quạt, số trung bình.`,
steps: [R`Tính tổng n (cộng các tần số).`, R`Tần số tương đối \(=\frac mn\cdot100\%\); góc quạt \(=f\cdot360^\circ\).`, R`Dữ liệu ghép nhóm: chú ý nửa khoảng \([a;b)\).`, R`Kiểm tra tổng phần trăm bằng 100%.`],
ex: [
 { q: R`<p>Thời gian tự học mỗi ngày của 40 học sinh: [0;1): 6, [1;2): 14, [2;3): 15, [3;4): 5. Lập bảng tần số tương đối ghép nhóm.</p>`, sol: R`<div class="scroll"><table><tr><th>Nhóm</th><td>[0;1)</td><td>[1;2)</td><td>[2;3)</td><td>[3;4)</td></tr><tr><th>Tần số tương đối</th><td>15%</td><td>35%</td><td>37,5%</td><td>12,5%</td></tr></table></div>` },
 { q: R`<p>Khảo sát 200 học sinh: xe đạp 45%, xe buýt 20%, bố mẹ đưa 25%, đi bộ 10%. Bao nhiêu bạn đi xe đạp? Góc quạt của nhóm đi bộ?</p>`, sol: R`<p>Xe đạp: \(200\cdot45\%=90\) bạn. Đi bộ: \(10\%\cdot360^\circ=36^\circ\).</p>` }
],
pr: [ { q: R`Điểm bắn cung 20 lượt: 7 (3 lần), 8 (5), 9 (8), 10 (4). Tính tần số tương đối của điểm 9 và điểm trung bình.`, a: R`40%; trung bình \(\frac{173}{20}=8{,}65\)` } ]
},
{
id: 'xac-suat', part: 4, level: 'Vận dụng',
title: 'Tính xác suất bằng liệt kê không gian mẫu',
recog: R`Gieo xúc xắc, tung đồng xu, rút thẻ, lấy bóng; hỏi xác suất của một biến cố.`,
steps: [R`Mô tả phép thử, liệt kê không gian mẫu và đếm \(n(\Omega)\).`, R`Khẳng định các kết quả đồng khả năng (xúc xắc, đồng xu cân đối; thẻ giống nhau).`, R`Liệt kê kết quả thuận lợi \(n(A)\).`, R`\(P(A)=\frac{n(A)}{n(\Omega)}\), rút gọn.`],
ex: [
 { q: R`<p>Viết ngẫu nhiên một số tự nhiên có hai chữ số. Tính xác suất số đó chia hết cho 9.</p>`, sol: R`<p>\(n(\Omega)=90\) (từ 10 đến 99). Thuận lợi: 18, 27, …, 99 có 10 số. \(P=\frac{10}{90}=\frac19\).</p>` },
 { q: R`<p>Hộp có 5 quả bóng đánh số 1 đến 5. Lấy lần lượt 2 quả không hoàn lại. Tính xác suất tổng hai số là số chẵn.</p>`, sol: R`<p>\(n(\Omega)=5\cdot4=20\). Tổng chẵn khi hai số cùng lẻ (\(3\cdot2=6\)) hoặc cùng chẵn (\(2\cdot1=2\)). \(P=\frac8{20}=\frac25\).</p>` },
 { q: R`<p>Hộp có 3 thẻ đỏ (số 1, 2, 3) và 2 thẻ xanh (số 4, 5). Rút đồng thời 2 thẻ. Tính xác suất cả hai thẻ đều đỏ.</p>`, sol: R`<p>Các cặp: {1,2},{1,3},{1,4},{1,5},{2,3},{2,4},{2,5},{3,4},{3,5},{4,5}: 10 kết quả. Hai thẻ đỏ: {1,2},{1,3},{2,3}. \(P=\frac3{10}\).</p>` }
],
pr: [ { q: R`Gieo hai xúc xắc cân đối. Tính xác suất hai mặt có số chấm bằng nhau.`, a: R`\(\frac6{36}=\frac16\)` }, { q: R`Rút ngẫu nhiên 1 thẻ trong 20 thẻ số 1 đến 20. Tính xác suất được số nguyên tố.`, a: R`8 số nguyên tố ⇒ \(\frac25\)` } ]
},

/* ===== Phần 5: Hình học thực tế ===== */
{
id: 'luong-giac-thuc-te', part: 5, level: 'Cơ bản',
title: 'Lượng giác trong thực tế: chiều cao, khoảng cách, góc nâng',
recog: R`Thang dựa tường, bóng cây, diều bay, máy bay cất cánh, góc nhìn lên đỉnh toà nhà.`,
steps: [R`Vẽ tam giác vuông mô phỏng, đánh dấu góc đã biết.`, R`Xác định cạnh cần tìm là đối/kề/huyền so với góc đó.`, R`Chọn tỉ số: biết huyền dùng sin/cos, không có huyền dùng tan.`, R`Tính bằng máy (chế độ độ), làm tròn theo yêu cầu.`],
ex: [
 { q: R`<p>Thang dài 4 m dựa vào tường, tạo với mặt đất góc 65°. Chân thang cách tường bao xa, đỉnh thang cao bao nhiêu?</p>`, svg: FIG_THANG, sol: R`<p>\(x=4\cos65^\circ\approx1{,}69\) m; \(h=4\sin65^\circ\approx3{,}63\) m.</p>` },
 { q: R`<p>Đứng cách chân toà nhà 40 m nhìn lên đỉnh toà nhà cao 30 m (bỏ qua chiều cao mắt). Tính góc nâng.</p>`, sol: R`<p>\(\tan\alpha=\frac{30}{40}=0{,}75\Rightarrow\alpha\approx37^\circ\).</p>` }
],
pr: [ { q: R`Cột cờ có bóng dài 9 m khi tia nắng tạo với mặt đất góc 50°. Tính chiều cao cột cờ.`, a: R`\(9\tan50^\circ\approx10{,}7\) m` }, { q: R`Máy bay cất cánh theo góc 12° so với mặt đất. Bay được 5 km thì ở độ cao bao nhiêu?`, a: R`\(5\sin12^\circ\approx1{,}04\) km` } ]
},
{
id: 'tru-non-cau-thuc-te', part: 5, level: 'Vận dụng',
title: 'Hình trụ, nón, cầu trong thực tế',
recog: R`Bồn nước, lon nước, phễu, ốc quế, quả bóng, thả vật vào bình nước làm nước dâng.`,
steps: [R`Xác định hình và bán kính (đề cho đường kính thì chia 2).`, R`Chọn đúng công thức diện tích hay thể tích theo câu hỏi.`, R`Nước dâng: thể tích vật chìm = diện tích đáy bình × chiều cao dâng thêm.`, R`Đổi đơn vị: 1 dm³ = 1 lít, 1 cm³ = 1 ml.`],
tip: R`Mở mục Hình học 3D, chọn “Cầu trong trụ” để thấy vì sao quả cầu chiếm đúng \(\frac23\) hình trụ bao quanh nó.`,
ex: [
 { q: R`<p>Bình hình trụ bán kính đáy 4 cm đang chứa nước. Thả chìm hoàn toàn viên bi sắt hình cầu bán kính 3 cm. Mực nước dâng thêm bao nhiêu?</p>`, svg: FIG_BI, sol: R`<p>\(V_{bi}=\frac43\pi\cdot27=36\pi\). Chiều cao dâng \(h=\frac{36\pi}{\pi\cdot16}=2{,}25\) cm.</p>` },
 { q: R`<p>Phễu hình nón có đường kính miệng 20 cm, cao 24 cm. Tính diện tích giấy làm mặt xung quanh.</p>`, sol: R`<p>\(r=10,\ l=\sqrt{100+576}=26\). \(S_{xq}=\pi\cdot10\cdot26=260\pi\approx816{,}8\) cm².</p>` },
 { q: R`<p>Lon nước ngọt hình trụ đường kính 6 cm, cao 12 cm. Lon có chứa được 330 ml không?</p>`, sol: R`<p>\(V=\pi\cdot9\cdot12=108\pi\approx339{,}3\) cm³ = 339,3 ml \(\gt330\) ml. Chứa được.</p>` }
],
pr: [ { q: R`Quả bóng rổ đường kính 24 cm. Tính diện tích mặt ngoài và thể tích.`, a: R`\(576\pi\approx1809{,}6\) cm²; \(2304\pi\approx7238{,}2\) cm³` }, { q: R`Đống cát hình nón có chu vi đáy 12,56 m, cao 1,5 m. Tính thể tích (lấy π ≈ 3,14).`, a: R`\(r=2\) m, \(V\approx6{,}28\) m³` } ]
},
{
id: 'cung-quat', part: 5, level: 'Vận dụng',
title: 'Độ dài cung, hình quạt, vành khuyên, đa giác đều',
recog: R`Quạt giấy, kim đồng hồ, bánh xe, đường chạy hình vành khuyên, bông hoa lục giác đều.`,
steps: [R`Xác định bán kính và số đo cung (độ).`, R`\(l=\frac{\pi Rn}{180}\); \(S_{quạt}=\frac{\pi R^2n}{360}\); vành khuyên \(\pi(R^2-r^2)\).`, R`Đa giác đều n cạnh: mỗi góc ở tâm \(\frac{360^\circ}n\).`],
ex: [
 { q: R`<p>Quạt giấy khi mở ra là hình quạt 120°, bán kính 30 cm. Phần dán giấy từ cách tâm 10 cm trở ra. Tính diện tích giấy.</p>`, svg: FIG_QUAT, sol: R`<p>\(S=\frac{120}{360}\pi(30^2-10^2)=\frac{800\pi}3\approx837{,}8\) cm².</p>` },
 { q: R`<p>Kim phút dài 10 cm. Sau 20 phút, đầu kim đi được quãng đường bao nhiêu?</p>`, sol: R`<p>20 phút ứng với \(\frac{20}{60}\cdot360^\circ=120^\circ\). \(l=\frac{\pi\cdot10\cdot120}{180}=\frac{20\pi}3\approx20{,}9\) cm.</p>` }
],
pr: [ { q: R`Lục giác đều nội tiếp đường tròn bán kính 4 cm. Tính cạnh và kể các phép quay tâm O biến lục giác thành chính nó.`, a: R`Cạnh 4 cm; quay 60°, 120°, 180°, 240°, 300°, 360°` } ]
},

/* ===== Phần 6: Hình đường tròn ===== */
{
id: 'tu-giac-noi-tiep', part: 6, level: 'Vận dụng',
title: 'Chứng minh tứ giác nội tiếp, bốn điểm cùng thuộc đường tròn',
recog: R`Câu a của bài hình: “chứng minh tứ giác … nội tiếp” hoặc “bốn điểm … cùng thuộc một đường tròn”.`,
steps: [R`Tìm các góc vuông có sẵn: tiếp tuyến ⊥ bán kính, đường cao, góc nội tiếp chắn nửa đường tròn.`, R`Hai góc vuông ở hai đỉnh đối nhau: tổng 180°.`, R`Hai góc vuông ở hai đỉnh kề nhau cùng nhìn một cạnh: bốn điểm thuộc đường tròn đường kính cạnh đó.`, R`Viết rõ: “Xét tứ giác … có … nên tứ giác … nội tiếp”.`],
ex: [
 { q: R`<p>Từ A ở ngoài (O) kẻ hai tiếp tuyến AB, AC (B, C là tiếp điểm). Chứng minh ABOC nội tiếp.</p>`, svg: FIG_TIEPTUYEN, sol: R`<p>\(\widehat{ABO}=\widehat{ACO}=90^\circ\) (tiếp tuyến vuông góc bán kính) \(\Rightarrow\widehat{ABO}+\widehat{ACO}=180^\circ\). Tứ giác ABOC có tổng hai góc đối bằng 180° nên nội tiếp, tâm là trung điểm AO.</p>` },
 { q: R`<p>Tam giác ABC nhọn, hai đường cao BE, CF. Chứng minh B, C, E, F cùng thuộc một đường tròn.</p>`, svg: FIG_DUONGCAO, sol: R`<p>\(\widehat{BEC}=\widehat{BFC}=90^\circ\): E, F cùng nhìn BC dưới góc vuông nên thuộc đường tròn đường kính BC.</p>` }
],
pr: [ { q: R`Tam giác ABC vuông tại A, đường cao AH. Đường tròn đường kính AH cắt AB, AC tại D, E. Chứng minh ADHE là hình chữ nhật.`, a: R`\(\widehat{ADH}=\widehat{AEH}=90^\circ\) (chắn nửa đường tròn), \(\widehat{DAE}=90^\circ\) ⇒ hình chữ nhật.` } ]
},
{
id: 'dang-thuc-tich', part: 6, level: 'Vận dụng',
title: 'Chứng minh đẳng thức tích bằng tam giác đồng dạng',
recog: R`Câu b: chứng minh \(AE\cdot AC=AF\cdot AB\), \(OH\cdot OA=R^2\), \(MC^2=MA\cdot MB\).`,
steps: [R`Chuyển đẳng thức tích thành tỉ lệ: \(AE\cdot AC=AF\cdot AB\iff\frac{AE}{AF}=\frac{AB}{AC}\).`, R`Tìm hai tam giác chứa các cạnh đó (cạnh tử ở một tam giác, cạnh mẫu ở tam giác kia).`, R`Chứng minh đồng dạng (thường là góc – góc: một góc chung + một cặp góc vuông hoặc góc nội tiếp bằng nhau).`, R`Suy ra tỉ lệ, nhân chéo.`],
ex: [
 { q: R`<p>(Tiếp hình trên) OA cắt BC tại H. Chứng minh \(OA\perp BC\) và \(OH\cdot OA=R^2\). Kẻ đường kính BD, AD cắt (O) tại E. Chứng minh \(AE\cdot AD=AH\cdot AO\).</p>`, svg: FIG_TIEPTUYEN,
   sol: R`<p>\(AB=AC,\ OB=OC\) nên OA là trung trực BC, \(OA\perp BC\) tại H. \(\triangle OHB\sim\triangle OBA\) (chung góc O, góc vuông) \(\Rightarrow OH\cdot OA=OB^2=R^2\).</p><p>\(\widehat{BED}=90^\circ\) nên \(BE\perp AD\). \(\triangle AEB\sim\triangle ABD\) (chung góc A, góc vuông) \(\Rightarrow AB^2=AE\cdot AD\). Tương tự \(\triangle AHB\sim\triangle ABO\Rightarrow AB^2=AH\cdot AO\). Vậy \(AE\cdot AD=AH\cdot AO\).</p>` },
 { q: R`<p>Tam giác ABC nhọn, đường cao BE, CF. Chứng minh \(AE\cdot AC=AF\cdot AB\).</p>`, svg: FIG_DUONGCAO, sol: R`<p>\(\triangle AEB\sim\triangle AFC\) (chung \(\hat A\), \(\widehat{AEB}=\widehat{AFC}=90^\circ\)) \(\Rightarrow\frac{AE}{AF}=\frac{AB}{AC}\Rightarrow AE\cdot AC=AF\cdot AB\).</p>` }
],
pr: [ { q: R`Từ M ngoài (O;R) kẻ tiếp tuyến MC và cát tuyến MAB. Chứng minh \(MC^2=MA\cdot MB\) (gợi ý: dùng Py-ta-go với trung điểm I của AB).`, a: R`\(MC^2=MO^2-R^2\); \(MA\cdot MB=MI^2-IA^2=(MO^2-OI^2)-(R^2-OI^2)=MO^2-R^2\).` } ]
},
{
id: 'tiep-tuyen', part: 6, level: 'Vận dụng',
title: 'Tiếp tuyến và tính chất hai tiếp tuyến cắt nhau',
recog: R`Có tiếp tuyến tại các điểm trên đường tròn, nửa đường tròn với Ax, By; hỏi góc vuông, tích độ dài, diện tích.`,
steps: [R`Ghi ngay các góc vuông tại tiếp điểm.`, R`Hai tiếp tuyến cắt nhau: bằng nhau về độ dài, có tia phân giác.`, R`Hai tia phân giác của hai góc kề bù vuông góc với nhau.`, R`Dùng hệ thức trong tam giác vuông có đường cao.`],
ex: [
 { q: R`<p>Nửa đường tròn (O) đường kính AB = 2R, tiếp tuyến Ax, By. Tiếp tuyến tại C cắt Ax, By tại M, N. a) Chứng minh \(\widehat{MON}=90^\circ\) và \(AM\cdot BN=R^2\). b) Khi \(AM=\frac R2\), tính diện tích AMNB.</p>`, svg: FIG_NUA,
   sol: R`<p>a) OM, ON là phân giác của hai góc kề bù \(\widehat{AOC},\widehat{COB}\) nên \(\widehat{MON}=90^\circ\). Trong tam giác vuông MON, \(OC\perp MN\): \(OC^2=CM\cdot CN\). Mà \(CM=AM,\ CN=BN\) nên \(AM\cdot BN=R^2\).</p><p>b) \(BN=2R\). AMNB là hình thang vuông: \(S=\frac{(\frac R2+2R)\cdot2R}2=\frac{5R^2}2\).</p>` }
],
pr: [ { q: R`Hai tiếp tuyến tại A, B của (O; 6 cm) cắt nhau tại M, OM = 10 cm. Tính MA và AB.`, a: R`\(MA=8\) cm; \(AB=2\cdot\frac{6\cdot8}{10}=9{,}6\) cm` } ]
},
{
id: 'vuong-goc-song-song', part: 6, level: 'Vận dụng cao',
title: 'Chứng minh vuông góc, song song, góc bằng nhau (câu c)',
recog: R`Câu cuối của bài hình: chứng minh \(AK\perp EF\), hai đường song song, điểm cố định, tia phân giác…`,
steps: [R`Dùng tứ giác nội tiếp (câu a) để chuyển góc: góc ngoài bằng góc trong đối diện.`, R`Dùng góc nội tiếp cùng chắn một cung.`, R`Muốn chứng minh vuông góc: chỉ ra tổng hai góc trong một tam giác bằng 90°.`, R`Muốn chứng minh song song: chỉ ra cặp góc so le trong hoặc đồng vị bằng nhau.`],
ex: [
 { q: R`<p>Tam giác ABC nhọn nội tiếp (O), đường cao BE, CF. Kẻ đường kính AK. Chứng minh \(AK\perp EF\).</p>`, svg: FIG_DUONGCAO,
   sol: R`<p>BCEF nội tiếp \(\Rightarrow\widehat{AEF}=\widehat{ABC}\) (góc ngoài bằng góc trong đối diện). \(\widehat{AKC}=\widehat{ABC}\) (cùng chắn cung AC). \(\widehat{ACK}=90^\circ\) (chắn nửa đường tròn) \(\Rightarrow\widehat{KAC}+\widehat{AKC}=90^\circ\).</p><p>Gọi I là giao của AK và EF: \(\widehat{IAE}+\widehat{AEI}=\widehat{KAC}+\widehat{AKC}=90^\circ\Rightarrow\widehat{AIE}=90^\circ\).</p>` }
],
pr: [ { q: R`Tam giác ABC vuông tại A, đường cao AH; D, E là hình chiếu của H trên AB, AC. Chứng minh tứ giác BDEC nội tiếp.`, a: R`\(AD\cdot AB=AE\cdot AC\,(=AH^2)\Rightarrow\triangle ADE\sim\triangle ACB\Rightarrow\widehat{ADE}=\widehat{ACB}\Rightarrow\widehat{BDE}+\widehat{BCE}=180^\circ\).` } ]
},

/* ===== Phần 7: Vận dụng cao ===== */
{
id: 'gtnn-gtln', part: 7, level: 'Vận dụng cao',
title: 'Giá trị lớn nhất, nhỏ nhất và bất đẳng thức',
recog: R`Câu cuối đề (0,5 điểm): “tìm giá trị nhỏ nhất/lớn nhất”, “chứng minh bất đẳng thức”, hoặc bài tối ưu thực tế.`,
steps: [R`Dự đoán dấu “=” (thường các biến bằng nhau hoặc ở biên).`, R`Bình phương: \(A=(\dots)^2+k\ge k\).`, R`Cô-si cho hai số không âm: \(a+b\ge2\sqrt{ab}\); hệ quả \(\frac1a+\frac1b\ge\frac4{a+b}\).`, R`Tách hạng tử sao cho dấu “=” xảy ra đúng điểm dự đoán; kết luận rõ khi nào đạt.`],
tip: R`Trong đề, câu này thường chỉ 0,5 điểm. Hãy làm chắc các câu trước rồi mới quay lại.`,
ex: [
 { q: R`<p>Cho \(x,y\gt0,\ x+y=1\). Tìm giá trị nhỏ nhất của \(P=\frac1x+\frac1y\).</p>`, sol: R`<p>\(P=\frac{1}{xy}\); \(1=x+y\ge2\sqrt{xy}\Rightarrow xy\le\frac14\Rightarrow P\ge4\). Dấu “=” khi \(x=y=\frac12\).</p>` },
 { q: R`<p>Cho \(x\ge2\). Tìm giá trị nhỏ nhất của \(P=x+\frac1x\).</p>`, sol: R`<p>Dấu “=” dự đoán tại \(x=2\): \(P=\left(\frac x4+\frac1x\right)+\frac{3x}4\ge2\sqrt{\frac14}+\frac32=\frac52\). \(\min P=\frac52\) khi \(x=2\).</p>` },
 { q: R`<p>Tìm giá trị nhỏ nhất của \(P=x-2\sqrt{x-1}+5\) với \(x\ge1\).</p>`, sol: R`<p>\(P=(x-1)-2\sqrt{x-1}+1+5=(\sqrt{x-1}-1)^2+5\ge5\). Dấu “=” khi \(x=2\).</p>` },
 { q: R`<p>Có 40 m lưới để rào một mảnh đất hình chữ nhật. Diện tích lớn nhất rào được là bao nhiêu?</p>`, sol: R`<p>Gọi chiều rộng x, chiều dài \(20-x\): \(S=x(20-x)=100-(x-10)^2\le100\). Lớn nhất 100 m² khi là hình vuông cạnh 10 m.</p>` }
],
pr: [ { q: R`Cho \(a,b\gt0,\ a+b=2\). Tìm GTNN của \(a^2+b^2+\frac4{ab}\).`, a: R`6, khi \(a=b=1\)` }, { q: R`Cho \(x,y\gt0,\ x+y\le1\). Tìm GTNN của \(\frac1{x^2+y^2}+\frac1{xy}\).`, a: R`6, khi \(x=y=\frac12\)` } ]
}
];
