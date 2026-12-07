# THCSVT STEM Education

Cổng học liệu tương tác Việt–Anh của Trường THCS Vĩnh Thanh với **120 mô phỏng STEM và Toán học**. Giáo viên và học sinh có thể tìm bài theo chủ đề, chọn ngôn ngữ, rồi trình chiếu trên lớp hoặc sử dụng từ bộ tệp đã tải.

[Mở cổng mô phỏng trên GitHub Pages](https://remyvnkhiemtruong.github.io/thcsvt-stem-education/)

## Danh mục học liệu

| Môn | Số mô phỏng | Chủ đề tiêu biểu |
| --- | ---: | --- |
| Vật lý | 52 | Cơ học, điện từ, sóng, quang học và nhiệt học |
| Toán học | 39 | Số học, phân số, đại số, đồ thị và xác suất |
| Hóa học | 21 | Nguyên tử, phân tử, dung dịch, axit và bazơ |
| Sinh học | 4 | Biểu hiện gen, màng tế bào, chọn lọc tự nhiên và nơron |
| Trái Đất và không gian | 4 | Quỹ đạo, định luật Kepler, Hệ Mặt Trời và hiệu ứng nhà kính |

Tìm kiếm theo tên hoặc khái niệm bằng tiếng Việt có dấu, không dấu hoặc tiếng Anh. Có thể lọc theo môn và cấp học, đánh dấu bài yêu thích và xem lại bài đã mở. Khi trình chiếu, bật giao diện tương phản cao hoặc mở mô phỏng toàn màn hình.

## Sử dụng ngoại tuyến

Tải bộ tệp từ **Code → Download ZIP**, giải nén toàn bộ và mở `index.html` trong trình duyệt. Khi chép sang USB, giữ nguyên cấu trúc thư mục để các đường dẫn hoạt động.

Trên GitHub Pages hoặc localhost, service worker lưu giao diện cổng và lưu thêm những tài nguyên đã tải. Dùng bản ZIP đầy đủ để mang theo toàn bộ 120 mô phỏng.

## Chia sẻ qua mạng nội bộ lớp học

Cài Git và Node.js, rồi chạy trên máy giáo viên.

```sh
git clone https://github.com/remyvnkhiemtruong/thcsvt-stem-education.git
cd thcsvt-stem-education
npm start
```

Mở `http://localhost:3000` trên máy giáo viên. Các thiết bị cùng mạng dùng địa chỉ LAN hiển thị trong terminal. Nếu cổng 3000 đang bận, chạy `node scripts/serve.js 3001`. Nhấn **Ctrl+C** để dừng máy chủ.

## Cấu trúc kho

| Đường dẫn | Vai trò |
| --- | --- |
| `index.html` | Giao diện chính và trình mở mô phỏng |
| `assets/js/sims-data.js` | Danh mục, bộ lọc, từ khóa và đường dẫn song ngữ |
| `assets/js/app.js`, `assets/css/styles.css` | Tìm kiếm, trình phát và giao diện |
| `<simulation-id>/` | Bản tiếng Việt `index_vi.html` và tiếng Anh `index_en.html` |
| `manifest.json`, `sw.js` | Cấu hình ứng dụng web và bộ nhớ đệm |
| `scripts/` | Máy chủ tĩnh và công cụ kiểm tra danh mục |

## Kiểm tra danh mục

```sh
npm run check
```

Lệnh kiểm tra số lượng mô phỏng, ID trùng, đường dẫn và từ khóa song ngữ, thư mục ngoài danh mục, bản HTML thừa và tệp `gtm.js` còn sót.

## Giấy phép và ghi công

Mã nguồn giao diện và các script của cổng dùng giấy phép MIT. Các mô phỏng đi kèm dùng CC BY 4.0. Xem tác giả, nguồn học liệu và ghi chú về các thay đổi khi đóng gói trong [NOTICE](NOTICE) và [LICENSE](LICENSE).

Cổng do Trương Minh Khiêm (`RemyVN`) và các cộng tác viên đóng gói cho hoạt động dạy và học.
