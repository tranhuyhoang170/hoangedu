// Danh mục môn học và khoá học (menu trên cùng được tạo từ đây).
// Thêm khoá mới: tạo thư mục courses/<slug>/index.js rồi đặt ready: true.
const g = (id, n, ready = {}, desc = {}) => [9, 10, 11, 12].map(k => ({
  slug: `${id}-${k}`, grade: 'Lớp ' + k,
  title: k === 9 ? 'Ôn thi vào lớp 10' : n + ' ' + k,
  ready: !!ready[k], desc: desc[k] || 'Sắp có.'
}));
export const catalog = {
  subjects: [
    { id: 'toan', name: 'Toán', short: 'Toán', color: '#1f3fa8',
      desc: 'Đại số, hình học phẳng, hình không gian trực quan, thống kê và xác suất.',
      courses: g('toan', 'Toán', { 9: 1, 10: 1 }, {
        9: 'Theo đề Hưng Yên: 5 đề trắc nghiệm 90 phút tự chấm, 89 bài luyện dạng đề, lý thuyết, hình 3D, bấm máy.',
        10: 'Mệnh đề – tập hợp, bất phương trình, hàm số bậc hai, hệ thức lượng, vectơ, toạ độ, thống kê, xác suất.' }) },
    { id: 'van', name: 'Ngữ văn', short: 'Văn', color: '#b4232a',
      desc: 'Đọc hiểu, tiếng Việt, nghị luận xã hội, nghị luận văn học.',
      courses: g('van', 'Ngữ văn', { 9: 1, 10: 1 }, {
        9: 'Theo đề Hưng Yên: kiến thức, 14 dạng câu hỏi, 30 bài luyện có bài mẫu, 8 đề 120 phút có hướng dẫn chấm.',
        10: 'Thần thoại, sử thi, thơ Đường luật, truyện, văn bản nghị luận và thông tin; kĩ năng viết.' }) },
    { id: 'ly', name: 'Vật lý', short: 'Lý', color: '#7a3fb0', desc: 'Cơ, nhiệt, điện, quang.', courses: g('ly', 'Vật lý') },
    { id: 'hoa', name: 'Hoá học', short: 'Hoá', color: '#c2650a', desc: 'Chất, phản ứng, hoá vô cơ và hữu cơ.', courses: g('hoa', 'Hoá học') },
    { id: 'anh', name: 'Tiếng Anh', short: 'Anh', color: '#0f7a5a', desc: 'Ngữ pháp, từ vựng, phát âm, đọc hiểu, viết.', courses: g('anh', 'Tiếng Anh', { 9: 1 }, { 9: 'Theo đề Hưng Yên: 2 đề 40 câu 60 phút tự chấm, ngữ pháp trọng tâm, giao tiếp, đọc hiểu.' }) }
  ]
};
