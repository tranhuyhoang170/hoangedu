// Danh mục môn học và khoá học.
// Thêm khoá mới: tạo thư mục courses/<slug>/index.js rồi khai báo ở đây với ready: true.
export const catalog = {
  subjects: [
    {
      id: 'toan', name: 'Toán', color: '#1f3fa8',
      desc: 'Đại số, hình học phẳng, hình học không gian trực quan, thống kê và xác suất.',
      courses: [
        { slug: 'toan-9', grade: 'Lớp 9', title: 'Ôn thi vào lớp 10', ready: true,
          desc: 'Lý thuyết 10 chủ đề, 27 dạng bài tổng hợp, hình 3D, bấm máy tính, 69 câu trắc nghiệm, 5 đề thi thử.' },
        { slug: 'toan-8', grade: 'Lớp 8', title: 'Toán 8', ready: false, desc: 'Sắp ra mắt.' },
        { slug: 'toan-10', grade: 'Lớp 10', title: 'Toán 10', ready: false, desc: 'Sắp ra mắt.' }
      ]
    },
    {
      id: 'van', name: 'Ngữ văn', color: '#b4232a',
      desc: 'Đọc hiểu, nghị luận xã hội, nghị luận văn học.',
      courses: [{ slug: 'van-9', grade: 'Lớp 9', title: 'Ôn thi vào lớp 10', ready: false, desc: 'Sắp ra mắt.' }]
    },
    {
      id: 'anh', name: 'Tiếng Anh', color: '#0f7a5a',
      desc: 'Ngữ pháp, từ vựng, đọc hiểu, viết lại câu.',
      courses: [{ slug: 'anh-9', grade: 'Lớp 9', title: 'Ôn thi vào lớp 10', ready: false, desc: 'Sắp ra mắt.' }]
    }
  ]
};
