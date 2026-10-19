# Kho Mô Phỏng VVK STEM Song Ngữ Ngoại Tuyến (VVK STEM Bilingual Offline Portal)
**Đơn vị phát triển & đóng gói: Trường THPT Võ Văn Kiệt**  
**Nguồn gốc mô phỏng: PhET Interactive Simulations, University of Colorado Boulder (CC BY 4.0)**

Chào mừng bạn đến với **VVK STEM Bilingual Offline Portal** — Cổng tra cứu và khởi chạy ngoại tuyến **120 mô phỏng tương tác Khoa học STEM & Toán học** do **Trường THPT Võ Văn Kiệt** tuyển chọn, chuẩn hóa, Việt hóa và đóng gói, hỗ trợ **100% tiếng Việt 🇻🇳 và tiếng Anh 🇬🇧**.

---

## 🌟 Tính Năng Nổi Bật

- ⚡ **Hoàn toàn Ngoại Tuyến (100% Offline & Zero Tracking)**: Hoạt động trơn tru không cần kết nối Internet, chạy trực tiếp từ ổ cứng, USB flash drive hoặc mạng LAN phòng máy. Đã vô hiệu hóa mã theo dõi (`?yotta=false`) để đảm bảo bảo mật và tính riêng tư.
- 🏫 **Nhận diện VVK STEM**: Tích hợp logo trường THPT Võ Văn Kiệt tối ưu kích thước siêu nhẹ (< 110 KB), hiển thị sắc nét trên thanh điều hướng và biểu tượng trang.
- 🌐 **Song ngữ Việt - Anh**: Mỗi mô phỏng tích hợp 2 phiên bản độc lập (`index_vi.html` và `index_en.html`), chuyển đổi ngôn ngữ tức thì trong giao diện portal và ngay trong trình xem Pop-up Player.
- 🔍 **Tìm kiếm Khái niệm Thông minh (Token & Relevance Ranking)**:
  - Tìm kiếm tức thì theo tiếng Việt có dấu, không dấu, tên tiếng Anh hoặc từ khóa khái niệm chuyên sâu (ví dụ: *khúc xạ, refraction, mạch điện, circuits, axit, ph, đạo hàm, parabol, thấu kính, lực hấp dẫn, trái đất, earth...*).
  - Tự động xếp hạng độ liên quan theo từ khóa (khớp tiêu đề > khớp khái niệm > khớp chủ đề con).
- 🏷️ **Phân loại Môn học & Cấp học**:
  - ⚛️ **Vật lý (Physics - 52 mô phỏng)**: Cơ học, Âm thanh & Sóng, Điện từ học, Quang học, Nhiệt học & Thuyết lượng tử.
  - 📐 **Toán học (Mathematics - 39 mô phỏng)**: Số học, Phân số, Đại số, Đồ thị hàm số, Lượng giác, Xác suất thống kê.
  - 🧪 **Hóa học (Chemistry - 21 mô phỏng)**: Cấu tạo nguyên tử, Phân tử, Dung dịch, Nồng độ & Axit-Bazơ, Trạng thái vật chất.
  - 🧬 **Sinh học (Biology - 4 mô phỏng)**: Biểu hiện Gene, Màng tế bào, Chọn lọc tự nhiên, Tế bào thần kinh.
  - 🌍 **Khoa học Trái đất & Không gian (Earth & Space - 4 mô phỏng)**: Quỹ đạo thiên thể, Hiệu ứng nhà kính, Định luật Kepler, Hệ Mặt trời.
  - 🎓 **Cấp học**: Tiểu học (Lớp 1-5), THCS (Lớp 6-9), THPT (Lớp 10-12), Đại học & Chuyên sâu.
- 🖥️ **Chế độ Máy chiếu & Bảng Tương tác (Projector Mode)**:
  - Khởi chạy trực tiếp trên Player toàn màn hình (Fullscreen).
  - 3 giao diện hiển thị: **Sáng (Light) / Tối (Dark) / Máy chiếu độ tương phản cao (Projector High Contrast)**.
- 🛠️ **Giao diện Mô phỏng Tinh gọn**: Giữ lại các công cụ thiết thực trong giảng dạy: **Ảnh chụp màn hình (Screenshot)** và **Toàn màn hình (Fullscreen)**.
- ⭐ **Cá nhân hóa & Tiện ích**:
  - Đánh dấu **Yêu thích (Bookmarks)**.
  - Tự động ghi nhớ **Mới mở gần đây (Recently Played)** an toàn qua bộ nhớ cục bộ.
- ♿ **Khả năng Tiếp cận (Accessibility - a11y)**:
  - Cho phép thu phóng linh hoạt trên màn hình cảm ứng điện thoại, máy tính bảng (loại bỏ `user-scalable=no`).
  - Hỗ trợ đầy đủ phím tắt bàn phím (Tab, Enter, Space, Esc), bẫy focus trong cửa sổ mô phỏng, nhãn `aria-label` cho các nút chức năng và hỗ trợ `prefers-reduced-motion`.
- 📱 **Hỗ trợ PWA**: Tích hợp `manifest.json` và Service Worker để cài đặt như một ứng dụng độc lập trên máy tính hoặc thiết bị di động.

---

## 🚀 Hướng Dẫn Khởi Chạy

### Cách 1: Mở Trực Tiếp (Khuyên Dùng khi Offline)
1. Mở thư mục chứa dự án.
2. Nhấp đúp vào tệp **`index.html`** để mở trên bất kỳ trình duyệt web hiện đại nào (Chrome, Edge, Cốc Cốc, Firefox, Safari).
3. Sử dụng thanh tìm kiếm hoặc các tab môn học để chọn và trải nghiệm mô phỏng.

### Cách 2: Chạy Qua Máy Chủ Cục Bộ Mini (Khuyên Dùng khi Dạy qua Mạng LAN)
Nếu muốn phát sóng cổng mô phỏng cho học sinh kết nối qua Wi-Fi / LAN lớp học:
```bash
# Khởi chạy server tĩnh cực nhẹ tích hợp sẵn (không cần cài thêm thư viện npm)
npm start
# hoặc: node scripts/serve.js
```
Mở trình duyệt truy cập `http://localhost:3000` hoặc địa chỉ IP máy của giáo viên (ví dụ `http://192.168.1.x:3000`).

### Cách 3: Sao Chép Sang USB / Ổ Cứng Di Động
- Toàn bộ thư mục được tối ưu dung lượng (chỉ còn ~1.08 GB thay vì 1.7 GB trước đây).
- Sao chép vào USB và sử dụng trực tiếp trên bất kỳ máy tính nào mà không cần cài đặt phần mềm phụ trợ.

---

## 🧪 Kiểm Tra Tính Toàn Vẹn & CI (Automated Check)

Dự án cung cấp công cụ tự động kiểm tra tính nhất quán của dữ liệu mô phỏng:
```bash
npm run check
# hoặc: node scripts/check-catalog.js
```
Bộ kiểm tra sẽ tự động rà soát:
- 120 bài học hợp lệ, không trùng lặp ID.
- Đầy đủ 100% tệp mô phỏng tiếng Việt (`index_vi.html`) và tiếng Anh (`index_en.html`).
- Không có thư mục rỗng ngoài danh mục (0 thư mục mồ côi).
- Không còn tệp dư thừa `{id}_*.html` hay tệp `gtm.js`.

---

## 📁 Cấu Trúc Thư Mục

```
vvk-stem-portal/
├── index.html                  # Giao diện chính cổng thông tin VVK STEM Portal
├── manifest.json               # Cấu hình PWA (Progressive Web App)
├── sw.js                       # Service Worker phục vụ bộ nhớ đệm ngoại tuyến
├── package.json                # Khai báo lệnh kiểm tra và server mini
├── LICENSE                     # Giấy phép kép (MIT + PhET CC-BY 4.0)
├── NOTICE                      # Ghi công bản quyền chi tiết & ghi chú hiệu chỉnh PhET
├── README.md                   # Tài liệu hướng dẫn sử dụng và thông tin dự án
├── assets/
│   ├── css/
│   │   └── styles.css          # Giao diện responsive, dark/light/projector, a11y focus
│   ├── js/
│   │   ├── sims-data.js        # Cơ sở dữ liệu 120 mô phỏng kèm từ khóa song ngữ
│   │   └── app.js              # Logic tìm kiếm theo điểm liên quan, lọc, modal, a11y
│   └── img/
│       └── LogoVVK.png         # Logo THPT Võ Văn Kiệt tối ưu hóa (< 110 KB)
├── scripts/
│   ├── check-catalog.js        # Script kiểm tra tự động tính toàn vẹn của catalog
│   └── serve.js                # Máy chủ HTTP tĩnh mini cho mạng LAN
├── .github/
│   └── workflows/
│       └── check.yml           # GitHub Actions CI kiểm tra tự động khi đẩy code
├── acid-base-solutions/        # Thư mục mô phỏng (ví dụ)
│   ├── index_vi.html           # Bản mô phỏng Tiếng Việt
│   └── index_en.html           # Bản mô phỏng English
└── ... (Đúng 120 thư mục mô phỏng tương tác HTML5)
```

---

## 📜 Bản Quyền & Ghi Nguồn (Attribution & Licensing)

- **Các mô phỏng tương tác PhET**: Bản quyền thuộc về **PhET Interactive Simulations, University of Colorado Boulder** (https://phet.colorado.edu), được cấp phép theo giấy phép **Creative Commons Attribution 4.0 International (CC BY 4.0)**.
- **Đóng góp & Biên soạn**: Trường THPT Võ Văn Kiệt thực hiện công tác chọn lọc, chuẩn hóa phân môn theo Chương trình GDPT 2018, Việt hóa, tinh giản menu và đóng gói cổng tra cứu phục vụ giáo viên, học sinh.
- **Mã nguồn Cổng thông tin (Portal UI & Engine)**: Phát hành theo giấy phép **MIT License**.
- Chi tiết các điều khoản và thông báo bản quyền có trong tệp [LICENSE](./LICENSE) và [NOTICE](./NOTICE).
