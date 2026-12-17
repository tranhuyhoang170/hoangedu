/* Cấu hình Firebase của HoangEdu.
   Khi còn để null, trang chạy như cũ: không cần đăng nhập, tiến độ lưu trên từng máy.
   Dán cấu hình lấy ở Firebase Console › Project settings › Your apps › Web app, ví dụ:
   export const firebaseConfig = {
     apiKey: '…', authDomain: 'hoangedu-xxxx.firebaseapp.com', projectId: 'hoangedu-xxxx',
     storageBucket: '…', messagingSenderId: '…', appId: '…'
   };
   Các khoá này được phép công khai; dữ liệu được bảo vệ bằng firestore.rules. */
export const firebaseConfig = {
  apiKey: 'AIzaSyCQ6QwWN1P42lw9qb79JtI6Qc9CSg5yD9c',
  authDomain: 'hoan-45f52.firebaseapp.com',
  projectId: 'hoan-45f52',
  storageBucket: 'hoan-45f52.firebasestorage.app',
  messagingSenderId: '425708428110',
  appId: '1:425708428110:web:1eb9f35f877cc2cfdf1c1f'
};
