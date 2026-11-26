# Báo cáo nghiệm thu QA — Caliper Wrist (`caliper-wrist` / `t365`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `free` · **Danh mục:** `commerce`
- **ZIP bàn giao:** `web/product/giao-dien-web/caliper-wrist/caliper-wrist.zip` (`17.663` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `99bcf2b893cef3e066195b882b93b6c28c149b7a36f6e5dd991ce67d1f062fa5`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`42.24%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`97 / 100 [FORGEFRAME_GOLD]`** (`25/25` Kiến trúc, `20/20` Motion, `15/15` Đóng gói/Docs/Previews)
- **Preview video (`quay-preview.mjs`):** `388.751` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `caliper-wrist-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Hero nêu rõ thiết bị vòng đeo tay cảm biến quang học không màn hình, kèm CTA `[data-next]` và lưu phiếu thông số. |
| D02 | PASS | Biến đổi triệt để từ prompt `wellness-device` (nền đen + bình rêu) sang sứ linen sáng (`#F6F3ED`) + đất nung (`#9E3A1E`) + xanh khuynh diệp (`#1F5B48`), đồng hồ cảm biến quang học PPG SVG xoay 4 kênh. |
| D03 | PASS | 5 section rõ chức năng: sân khấu vòng cảm biến quang học, bộ mô phỏng điểm sẵn sàng bằng 2 thanh trượt `<input type="range">`, 3 `<article>` cấu trúc phần cứng, `<dl>`/`<details>` kiểm chuẩn, xuất phiếu `.txt` cục bộ. |
| D04 | PASS | Toàn bộ màu, bo góc và thời lượng nằm trong `:root`; số `tabular-nums`, tiêu đề Georgia serif cân đối. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png` (nâng cấp cụm thấu kính quang học đối xứng & ẩn nút menu desktop sạch sẽ). |
| D06 | PASS | 100% nội dung tiếng Anh tự nhiên đúng ngữ cảnh thiết bị sinh trắc học cá nhân. |
| D07 | PASS | Công khai dữ liệu minh hoạ (`Caliper Wrist`, `hello@caliperinstrument.example`) và khẳng định không phải thiết bị y tế. |
| D08 | PASS | 4 kênh sinh trắc học, công thức mô phỏng và email nhất quán toàn trang, Edit Map khớp `7/7` (`checks.json` PASS). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `17.663` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chuyển 4 kênh đo, `[data-next]`, 2 thanh trượt mô phỏng, xuất `.txt`, `mailto:` và menu mobile (mở/đóng/Escape/resize) PASS 100%. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA toàn bộ cặp chữ/nền và nút/focus (`ratio >= 6.16`). |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo `#cwSensorDial`: `rotate(0.0) -> rotate(59.1) -> rotate(90.0)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, tài liệu đầy đủ. |
| Q09 | PASS | `quay-preview.mjs` + soi `caliper-wrist-contact.jpg` | 3 ảnh `.webp` và video `.mp4` 15s khớp đúng nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | PASS | `sync-gdrive.mjs` + `/api/download?id=t365` | Đồng bộ Google Drive (`free`) và xác minh tải ZIP thực sau deploy. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `42.24%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
