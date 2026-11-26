# Báo cáo nghiệm thu QA — Barometer Bay (`barometer-bay` / `t368`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `free` · **Danh mục:** `education`
- **ZIP bàn giao:** `web/product/giao-dien-web/barometer-bay/barometer-bay.zip` (`17.921` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `491d85124d927a9a6ba8f4c376079ab57bf72fe47ec89c2fba055ee2cf0aaea7`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`33.45%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`100 / 100 [FORGEFRAME_GOLD]`** (`0` điểm trừ)
- **Preview video (`quay-preview.mjs`):** `479.796` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `barometer-bay-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Hero trình bày bảng quan trắc áp suất ven biển 4 trạm, nút chuyển trạm `[data-next]`, đổi đơn vị `°C / °F` và xuất bản tin cục bộ. |
| D02 | PASS | Biến đổi triệt để từ prompt `forecast-center` (ảnh bão đêm kính mờ) sang nền cát hải đồ sáng (`#F4F2EC`) + xanh hải quân (`#12324A`) + hổ phách (`#8C4700`), biểu đồ đường áp suất 6 ngày SVG chạy finite RAF. |
| D03 | PASS | 5 khu vực rõ chức năng: bảng điều khiển 2 cột (biểu đồ + thanh chọn 4 trạm), bảng tổng hợp 6 ngày `<table>`, 3 cảm biến khí tượng `<ol>`, trích dẫn & `<details>` hiệu chuẩn, xuất bản tin `.txt` cục bộ. |
| D04 | PASS | Toàn bộ token màu, phông (`--font-sans`/`--font-display`/`--font-mono`), bo góc và thời lượng nằm trong `:root`; số `tabular-nums`. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png` (sau khi khoá `grid-template-columns: minmax(0, 1fr)` cho mobile `375px` — không còn bị cắt mép phải). |
| D06 | PASS | 100% nội dung tiếng Anh tự nhiên đúng ngữ cảnh quan trắc khí tượng hàng hải. |
| D07 | PASS | Công khai dữ liệu mẫu (`Barometer Bay`, `desk@barometerbay.example`) và nêu rõ không dùng cho điều hướng hàng hải thực. |
| D08 | PASS | 4 trạm ven biển, đơn vị `°C/°F` đồng bộ toàn trang và Edit Map khớp `7/7` (`checks.json` PASS). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `17.921` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`; đủ 2 breakpoint (`960px`, `820px`). |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chuyển 4 trạm, `[data-next]`, đổi `°C / °F`, mở `<details>`, xuất `.txt`, `mailto:` và menu mobile PASS 100%. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA toàn bộ cặp chữ/nền sáng và nút/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo `#bbMarkerNode`: `translate(175.0, 124.0) -> translate(250.5, 118.6) -> translate(290.0, 138.0)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, ForgeScore `100/100`. |
| Q09 | PASS | `quay-preview.mjs` + soi `barometer-bay-contact.jpg` | 3 ảnh `.webp` và video `.mp4` 15s khớp đúng nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | PASS | `sync-gdrive.mjs` + `/api/download?id=t368` | Đồng bộ Google Drive (`free`) và xác minh tải ZIP thực sau deploy. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `33.45%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
