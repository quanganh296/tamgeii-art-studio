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

Dự án đã tích hợp sẵn workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Sau khi bạn tạo repo trống trên GitHub:

1. Đẩy code lên nhánh `main`:
   ```bash
   git remote add origin https://github.com/<USERNAME>/<TEN-REPO>.git
   git push -u origin main
   ```
2. Vào **Settings → Pages** trên repository GitHub của bạn, tại mục **Build and deployment → Source** chọn **GitHub Actions**.
3. Đợi ~30 giây để GitHub Actions hoàn tất — website sẽ online tại `https://<USERNAME>.github.io/<TEN-REPO>/`.

