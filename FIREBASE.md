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

## Tài liệu thầy cô

Vào **Soạn tài liệu** ở menu trái (chỉ tài khoản quản lý thấy), không tốn phí.

1. Đặt tên, chọn khoá, bấm **Tạo và bắt đầu soạn** (tạo bản nháp).
2. Thêm câu trắc nghiệm, đúng/sai, trả lời ngắn hoặc tự luận cùng đáp án và lời giải; ô xem trước dưới mỗi câu hiện công thức như học sinh sẽ thấy.
3. Bấm **Đăng cho học sinh**: chỉ học sinh được học khoá đó thấy ở mục **Tài liệu thầy cô**, máy tự chấm phần trắc nghiệm.

Luật bảo mật cần thêm khối `materials` (đã có trong `firestore.rules`): dán toàn bộ file vào Firestore › Rules rồi bấm Publish.

## Xem lại mật khẩu học sinh

Mật khẩu của tài khoản tạo trên trang (và khi học sinh tự đổi) được lưu trong `secrets/{uid}`. Chỉ **admin chủ** (người tạo trang, ghi trong `meta/setup.by`) đọc được; admin phụ không thấy. Mật khẩu hiện ở danh sách học sinh và trong trang của từng em, kèm nút sao chép để gửi qua Zalo.
Tài khoản tạo trước khi có tính năng này chưa có mật khẩu lưu: xoá tài khoản đó trong Firebase Console › Authentication rồi tạo lại trên trang với cùng tên đăng nhập; tiến độ học được giữ nguyên.

## Phân quyền admin

- **Admin chủ** (người tạo trang): toàn quyền, xem mật khẩu học sinh, tạo/sửa/khoá/xoá các admin phụ.
- **Admin phụ**: tạo và quản lý tài khoản học sinh, soạn tài liệu, xem tiến độ; không xem được mật khẩu, không tạo admin, không sửa được tài khoản quản lý khác.

## Lượt vào trang

Trang quản lý có khung **Lượt vào trang web**: số lượt mở link và số máy khác nhau theo ngày (hôm nay, 7 ngày, 30 ngày, biểu đồ 14 ngày), tính cả người chưa đăng nhập. Chỉ đếm số, không lưu IP hay danh tính. Số liệu nằm ở `stats/{ngày}`; luật chỉ cho cộng thêm 1, không sửa hay xoá được, và chỉ admin đọc được.
