# Báo cáo nghiệm thu QA — Courtline Pro (`courtline-pro` / `t367`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `premium` · **Danh mục:** `commerce`
- **ZIP bàn giao:** `web/product/giao-dien-web/courtline-pro/courtline-pro.zip` (`17.854` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `a1444a8ceeaa79406fef892b235a63ab3a4e4473c5e8c0541c81adcdb82d3fa4`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`43.96%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`98.5 / 100 [FORGEFRAME_GOLD]`** (`25/25` Kiến trúc, `20/20` Motion, `20/20` Responsive/A11y, `15/15` Đóng gói/Docs/Previews)
- **Preview video (`quay-preview.mjs`):** `491.820` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `courtline-pro-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Hero khung đấu trường tối giới thiệu 4 phiên bản bóng rổ thi đấu, giá tham khảo, nút xoay phiên bản `[data-next]` và lập phiếu trang bị đội. |
| D02 | PASS | Biến đổi triệt để từ prompt `slam-dunk-hero` (viền cam neon + màn đen + bóng đỏ) sang đá phiến xanh đêm (`#0E171D`) + vàng chanh (`#D7F25A`) + đất nung (`#FF9A6E`), bản vẽ bóng & cung sân gỗ SVG xoay finite RAF. |
| D03 | PASS | 5 section rõ chức năng: sân khấu xoay 4 phiên bản, bộ chọn mặt sân `<fieldset>` cập nhật PSI/độ nảy/`<meter>`, 4 `<article>` sản phẩm, bảng thông số `<table>` tự tô sáng, phiếu xuất trang bị đội `.txt` cục bộ. |
| D04 | PASS | Toàn bộ màu, bo góc và thời lượng nằm trong `:root`; số `tabular-nums`, tương phản chữ/nền tối sắc nét. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png`: cả 4 nút phiên bản xếp 1 hàng gọn trên desktop, bảng cuộn ngang sạch trong khung riêng trên mobile. |
| D06 | PASS | 100% nội dung tiếng Anh tự nhiên đúng ngữ cảnh thiết bị bóng rổ kỹ thuật. |
| D07 | PASS | Công khai giá minh hoạ và thương hiệu hư cấu (`Courtline Pro`, `equipment@courtlinepro.example`), nêu rõ không kèm giỏ hàng/thanh toán. |
| D08 | PASS | 4 phiên bản bóng, thông số PSI/trọng lượng và email nhất quán toàn trang, Edit Map khớp `7/7` (`checks.json` PASS). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `17.854` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chuyển 4 phiên bản bóng, `[data-next]`, chọn 3 mặt sân cập nhật `<meter>` & PSI, tô sáng dòng bảng, xuất `.txt`, `mailto:` và menu mobile PASS 100%. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA/AAA toàn bộ cặp chữ/nền tối và nút vàng chanh/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo `#clBallRig`: `rotate(0.0) -> rotate(57.0) -> rotate(90.0)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, tài liệu rõ ràng. |
| Q09 | PASS | `quay-preview.mjs` + soi `courtline-pro-contact.jpg` | 3 ảnh `.webp` và video `.mp4` 15s khớp đúng nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | PASS (chặn ẩn danh) | `sync-gdrive.mjs` + `/api/download?id=t367` | Đồng bộ Google Drive (`premium`) và xác minh chặn tải ẩn danh `401`; chưa thử thanh toán trả phí thật. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `43.96%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
