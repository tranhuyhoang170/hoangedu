# Bật đăng nhập cho HoangEdu (Firebase miễn phí)

Khi `assets/firebase-config.js` còn `null`, trang chạy không cần đăng nhập. Làm 6 bước dưới đây một lần là bật đăng nhập.

1. Vào https://console.firebase.google.com bằng tài khoản Google, bấm **Create a project**, đặt tên `hoangedu`, tắt Google Analytics.
2. **Build › Authentication › Get started › Sign-in method**: bật **Email/Password** (chỉ dòng đầu), Save.
3. **Authentication › Settings › Authorized domains › Add domain**: thêm `tranhuyhoang170.github.io`.
4. **Build › Firestore Database › Create database**: chọn vùng `asia-southeast1` (Singapore), chế độ **production**. Sang tab **Rules**, xoá hết rồi dán nội dung tệp `firestore.rules`, bấm **Publish**.
5. **Project settings (bánh răng) › Your apps › biểu tượng `</>`**: đặt tên `hoangedu`, không chọn Hosting, Register. Sao chép khối `firebaseConfig`.
6. Dán khối đó vào `assets/firebase-config.js` (thay `null`) rồi đẩy lên GitHub.

Sau đó mở trang ngay: màn hình **Tạo tài khoản quản lý** hiện ra. Tài khoản tạo đầu tiên là admin. Hãy làm bước này ngay sau khi bật, vì ai mở trang trước sẽ thành admin.

## Dùng hằng ngày
- Admin vào **Quản lý học sinh › + Tạo tài khoản**: nhập họ tên, tên đăng nhập, mật khẩu (có nút tạo ngẫu nhiên), lớp. Bấm sao chép để gửi cho học sinh.
- Khi tạo hoặc sửa tài khoản, tích các khoá học sinh được học (ô "Cả lớp 9" chọn nhanh cả lớp). Học sinh chỉ thấy và vào được khoá được tích.
- Bấm vào một học sinh để xem tiến độ từng khoá, điểm thi thử, nhật ký học và các máy đã đăng nhập (loại máy, hệ điều hành, trình duyệt, giờ, vị trí gần đúng trên Google Maps nếu học sinh cho phép).
- Khoá / mở khoá tài khoản ở trang chi tiết.
- Học sinh quên mật khẩu: xoá tài khoản đó trong Firebase Console › Authentication › Users, rồi tạo lại đúng tên đăng nhập trên trang. Tiến độ cũ tự chuyển sang.

Gói miễn phí của Firebase đủ cho vài trăm học sinh (50.000 lượt đọc và 20.000 lượt ghi mỗi ngày).

## Tài liệu thầy cô: tải đề lên, máy đọc và giải

Vào **Soạn tài liệu, giải đề** ở menu trái (chỉ tài khoản quản lý thấy).

1. **Khoá API Claude** (làm một lần trên mỗi máy): tạo khoá ở console.anthropic.com › API Keys, nạp tiền ở mục Billing, rồi dán khoá vào trang. Khoá chỉ nằm trong trình duyệt của máy đó, không lưu lên Firebase, không nằm trong mã nguồn, học sinh không thấy. Mỗi đề tốn khoảng 0,2 đến 1 USD tuỳ độ dài.
2. **Tải đề**: chọn khoá học, chọn một file PDF hoặc nhiều ảnh chụp các trang, bấm **Đọc và giải đề**. Đề dài có thể mất vài phút.
3. **Xem lại**: kết quả được lưu nháp ngay. Sửa đề bài, đáp án, lời giải; ô xem trước dưới mỗi câu hiện công thức như học sinh sẽ thấy. Đọc kỹ các câu máy ghi “cần kiểm tra” (câu có hình, chữ mờ).
4. **Đăng cho học sinh**: chỉ học sinh được học khoá đó mới thấy, ở mục **Tài liệu thầy cô**. Trắc nghiệm, đúng/sai và trả lời ngắn được chấm tự động; bài tự luận có nút xem lời giải. Kết quả làm bài hiện trong nhật ký của từng học sinh.

Luật bảo mật cần thêm khối `materials` (đã có trong `firestore.rules`): dán toàn bộ file vào Firestore › Rules rồi bấm Publish.
