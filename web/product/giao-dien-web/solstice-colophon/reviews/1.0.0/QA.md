# Báo cáo nghiệm thu QA — Solstice Colophon (`solstice-colophon` / `t362`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `free` · **Danh mục:** `communication`
- **ZIP bàn giao:** `web/product/giao-dien-web/solstice-colophon/solstice-colophon.zip` (`17.192` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `952bc11fd9130c88b103bd4dc29f5d2c127dd47c84ecd7e7c79e1ba6ec1d0537`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`40.65%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`100 / 100 [FORGEFRAME_GOLD]`** (`0` điểm trừ)
- **Preview video (`quay-preview.mjs`):** `495.902` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `solstice-colophon-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Hero nêu rõ danh bạ 4 văn phòng studio kiến trúc & wayfinding, kèm nút chuyển vòm mặt trời `[data-next]` và đặt lịch `mailto:`. |
| D02 | PASS | Biến đổi triệt để từ prompt `vantix-footer` (aurora xanh điện tối) sang nền đá vôi sáng (`#F4F1EA`) + nâu đồng (`#A63D14`) + xanh thông (`#1C3B32`), vòm quỹ đạo mặt trời SVG 4 múi giờ và bảng chữ dọc `SOLSTICE`. |
| D03 | PASS | 4 section rõ chức năng: vòm mặt trời 4 văn phòng (`Lisbon`, `Zurich`, `Kyoto`, `Montreal`), hub điều hướng 3 cột, 3 phạm vi dịch vụ + 3 thông số vận hành (`<dl>`), khối xuất danh thiếp `.txt` cục bộ. |
| D04 | PASS | Toàn bộ màu, bo góc và thời lượng nằm trong `:root`; font hệ thống + số `tabular-nums`. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png`: căn chỉnh rõ ràng, chữ dọc đổi sang thanh ngang sạch trên mobile, không tràn ngang. |
| D06 | PASS | 100% nội dung tiếng Anh tự nhiên đúng ngữ cảnh studio kiến trúc & thương hiệu. |
| D07 | PASS | Công khai dữ liệu demo (`Solstice Colophon`, `hello@solsticefoundry.example`) trong UI và tài liệu. |
| D08 | PASS | 4 văn phòng, múi giờ UTC và email nhất quán toàn trang và khớp 100% Edit Map (`checks.json` PASS). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `17.192` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chọn 4 văn phòng, `[data-next]`, xuất danh thiếp `.txt`, `mailto:` và menu mobile hoạt động chuẩn. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA toàn bộ cặp chữ/nền và nút/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo tọa độ `#sfAstrolabe`: `translate(120.0, 117.0) -> translate(233.7, 94.6) -> translate(294.0, 100.0)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp 100%, tài liệu rõ ràng. |
| Q09 | PASS | `quay-preview.mjs` + soi `solstice-colophon-contact.jpg` | 3 ảnh `.webp` và video `.mp4` 15s khớp đúng nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | PASS | `sync-gdrive.mjs` + `/api/download?id=t362` | Đồng bộ Google Drive (`free`) và xác minh tải ZIP thực sau deploy. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `40.65%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
