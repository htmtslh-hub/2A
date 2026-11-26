# Báo cáo nghiệm thu QA — Maritime Drop (`maritime-drop` / `t363`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `premium` · **Danh mục:** `commerce`
- **ZIP bàn giao:** `web/product/giao-dien-web/maritime-drop/maritime-drop.zip` (`17.981` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `6ef51df78216807b9da5b5f5f776d594d84efac24e41af66169834d140b1883f`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`40.89%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`98.5 / 100 [FORGEFRAME_GOLD]`** (`-1.5đ` A1.4 do bố cục gồm 4 section cô đọng thay vì 5)
- **Preview video (`quay-preview.mjs`):** `451.497` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `maritime-drop-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Hero trình bày bộ sưu tập áo kỹ thuật chống thấm với hình cắt may SVG, chọn kích cỡ S–XL, giá tham khảo và CTA `[data-next]` + `#reserve`. |
| D02 | PASS | Biến đổi triệt để từ prompt `sale-ring` (xám lâm sàng + áo đen + vòng xanh coban) sang rêu tối (`#131915`) + vàng cúc tín hiệu (`#E8A427`/`#F7C55C`) + san hô dịu (`#FF9C82`), 4 bản vẽ cắt may áo kỹ thuật SVG và vòng chữ ma trận điểm xoay finite RAF. |
| D03 | PASS | 4 section rõ chức năng: sân khấu vòng ma trận + chọn size, giá treo 4 mẫu áo (`LOT 01`–`LOT 04`), bảng thông số đo `<table>` tự động tô sáng theo size đang chọn, phiếu xuất yêu cầu hỏi hàng `.txt` cục bộ. |
| D04 | PASS | Toàn bộ màu, bo góc và thời lượng nằm trong `:root`; font hệ thống + số `tabular-nums`. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png`: tương phản rõ nét trên nền tối, bảng đo cuộn ngang gọn trong khung riêng trên 375px. |
| D06 | PASS | 100% nội dung tiếng Anh tự nhiên đúng ngữ cảnh thời trang kỹ thuật hàng hải. |
| D07 | PASS | Công khai giá minh hoạ và thương hiệu hư cấu (`Tideweave Archive`, `archive@tideweavegoods.example`), nêu rõ không kèm giỏ hàng/thanh toán. |
| D08 | PASS | 4 mã `LOT 01`–`LOT 04`, bảng size `S`–`XL` và địa chỉ email nhất quán toàn trang và khớp 100% Edit Map (`checks.json` PASS). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `17.981` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chuyển 4 mẫu áo, `[data-next]`, chọn size `S`–`XL` tô sáng dòng bảng đo, xuất `.txt`, `mailto:` và menu mobile hoạt động chuẩn. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA toàn bộ cặp chữ/nền tối và nút/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo `#twOrbitBand` giữa chuyển động `translate(0, 0) -> translate(25.0, -6.2) -> translate(0, 0)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp 100%, tài liệu rõ ràng. |
| Q09 | PASS | `quay-preview.mjs` + soi `maritime-drop-contact.jpg` | 3 ảnh `.webp` và video `.mp4` 15s khớp đúng nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | PASS (chặn ẩn danh) | `sync-gdrive.mjs` + `/api/download?id=t363` | Đồng bộ Google Drive (`premium`) và xác minh chặn tải ẩn danh `401`; chưa thử thanh toán trả phí thật. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `40.89%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
