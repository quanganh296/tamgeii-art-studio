# Tâm Art Studio — Website Tranh Vẽ Fanart & Fine Art Prints

Website doanh nghiệp bán tranh vẽ Fanart, Art Print Giclée và dịch vụ vẽ Commission theo yêu cầu, được thiết kế chuẩn 100% theo **Cấu trúc Website 5 trang** và **Bộ KPI nội dung**.

## Cấu trúc Website (5 Trang Chính)

| Trang | Đường dẫn | Thành phần chính |
|---|---|---|
| **1. Trang Chủ** | `index.html` | 1.1 Giới thiệu Cty • 1.2 Sản phẩm • 1.3 Tin Tức • 1.4 K/H nói về chúng tôi • 1.5 Đối tác của chúng tôi • 1.6 Footer |
| **2. Giới thiệu** | `gioi-thieu.html` | Chi tiết giới thiệu về DN • Cột phải chèn SP/DA nổi bật • 1.3 Tin Tức • 1.4 K/H nói về chúng tôi • 1.5 Đối tác • 1.6 Footer |
| **3. Sản phẩm** | `san-pham.html` | Danh mục show tất cả SP • Cột trái xuất hiện từng danh mục con SP • 1.5 Đối tác của chúng tôi • 1.6 Footer |
| **4. Tin tức/Tuyển dụng** | `tin-tuc.html` | Danh mục show tất cả mục tin tức • Cột trái Báo chí nói về chúng tôi • 1.4 K/H nói về chúng tôi • 1.5 Đối tác • 1.6 Footer |
| **5. Liên hệ** | `lien-he.html` | Thông tin liên hệ (Tên DN, Đ/c, Mail, Đth) • Bản đồ hướng dẫn KH đến DN • Cột trái form điền thông tin KH • 1.4 K/H nói về chúng tôi • 1.6 Footer |

### Trang chi tiết & tiện ích đi kèm
- `chi-tiet-san-pham.html`: Chi tiết 5 bài sản phẩm với tính năng **xem trước khung tranh trực tiếp** (Khung đen bảo tàng / Khung gỗ sồi / Không khung) và chọn phiên bản kích thước.
- `chi-tiet-tin-tuc.html`: Chi tiết 4 bài tin tức + 1 bài tin tuyển dụng tích hợp form nộp Portfolio.
- `404.html`: Trang báo lỗi đường dẫn URL tùy biến cho GitHub Pages.

## KPI Nội dung đã hoàn thiện
- **5 bài sản phẩm**: `Sakura Ronin`, `Cyber Kitsune 2099`, `Astral Celestial Mage`, `Whisper of the Moss Forest`, `Gói Vẽ Chibi & Fanart Commission`.
- **4 bài tin tức**: Triển lãm Sắc Màu Khung Hình 2026, Bảo quản tranh Fine Art, Hậu trường in Giclée, Xu hướng decor góc làm việc & gaming.
- **1 bài tin tuyển dụng**: Họa sĩ Minh họa Digital Painting / Fanart Artist (Full-time & Freelance).

## Tự động Deploy lên Web bằng GitHub Pages

Website triển khai trực tiếp từ nhánh `main` (thư mục `/ (root)`) của GitHub Pages:

- **Link website chính thức:** https://quanganh296.github.io/tamgeii-art-studio/
- **Cách cập nhật web:** Mỗi khi chỉnh sửa nội dung và `git push origin main`, GitHub Pages sẽ tự động cập nhật bản mới trong ~30–60 giây.
- File `.nojekyll` đã được đặt ở thư mục gốc giúp GitHub Pages phục vụ đầy đủ các file HTML, CSS, JS, hình ảnh và trang lỗi `404.html`.

