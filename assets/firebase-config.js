/* Cấu hình Firebase của HoangEdu.
   Khi còn để null, trang chạy như cũ: không cần đăng nhập, tiến độ lưu trên từng máy.
   Dán cấu hình lấy ở Firebase Console › Project settings › Your apps › Web app, ví dụ:
   export const firebaseConfig = {
     apiKey: '…', authDomain: 'hoangedu-xxxx.firebaseapp.com', projectId: 'hoangedu-xxxx',
     storageBucket: '…', messagingSenderId: '…', appId: '…'
   };
   Các khoá này được phép công khai; dữ liệu được bảo vệ bằng firestore.rules. */
export const firebaseConfig = null;
