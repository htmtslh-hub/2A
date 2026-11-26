# Báo cáo nghiệm thu QA — Bastion Chronicle (`bastion-chronicle` / `t364`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `premium` · **Danh mục:** `entertainment`
- **ZIP bàn giao:** `web/product/giao-dien-web/bastion-chronicle/bastion-chronicle.zip` (`18.024` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `10e16deb8a2eb94b26ee95eef020f2b3c5cea345836eaac75c025365d4c9a8b8`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`42.92%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`98.5 / 100 [FORGEFRAME_GOLD]`** (`-1.5đ` A1.4 do bố cục gồm 4 section cô đọng thay vì 5)
- **Preview video (`quay-preview.mjs`):** `388.298` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `bastion-chronicle-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Hero giới thiệu biên niên sử 5 hồi vùng đèo cao, nút lật hồi `[data-next]` và xuất ghi chú cốt truyện cục bộ. |
| D02 | PASS | Biến đổi triệt để từ prompt `dragon-knight` (nền đen + hiệp sĩ đồng & rồng lửa) sang ngà băng sáng (`#F3F5F7`) + đá phiến sắt (`#22354A`) + ngọc lục bảo (`#135E54`), minh hoạ cầu pháo đài & tháp canh khắc gỗ SVG kèm huy chương 5 hồi xoay finite RAF. |
| D03 | PASS | 4 section rõ chức năng: tranh khắc gỗ + huy chương 5 hồi (`Act I`–`Act V`) + trích đoạn folio, từ điển địa danh (`<dl>`) + 2 hồ sơ `<details>`, bảng theo dõi tiến độ đọc (`<progress>` + 5 checkbox), khối xuất ghi chú cốt truyện `.txt` cục bộ. |
| D04 | PASS | Toàn bộ màu, bo góc và thời lượng nằm trong `:root`; font serif/sans hệ thống + số `tabular-nums`. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png`: cân đối, sắc nét, không đè chữ, không tràn ngang. |
| D06 | PASS | 100% nội dung tiếng Anh đúng ngữ cảnh biên niên sử hư cấu & hồ sơ thế giới. |
| D07 | PASS | Công khai thế giới hư cấu (`The Chronicle of Ironbridge`, `lore@ironbridgechronicle.example`) trong UI và tài liệu. |
| D08 | PASS | 5 hồi `Act I`–`Act V`, địa danh và địa chỉ email nhất quán toàn trang và khớp 100% Edit Map (`checks.json` PASS). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `18.024` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chọn 5 hồi `Act I`–`V`, `[data-next]`, mở `<details>`, đánh dấu checkbox tiến độ đọc cập nhật `<progress>`, xuất `.txt`, `mailto:` và menu mobile hoạt động chuẩn. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA toàn bộ cặp chữ/nền sáng và nút/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo `#bcCrestWheel`: `rotate(0.0) -> rotate(44.9) -> rotate(72.0)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp 100%, tài liệu rõ ràng. |
| Q09 | PASS | `quay-preview.mjs` + soi `bastion-chronicle-contact.jpg` | 3 ảnh `.webp` và video `.mp4` 15s khớp đúng nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | PASS (chặn ẩn danh) | `sync-gdrive.mjs` + `/api/download?id=t364` | Đồng bộ Google Drive (`premium`) và xác minh chặn tải ẩn danh `401`; chưa thử thanh toán trả phí thật. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `42.92%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
