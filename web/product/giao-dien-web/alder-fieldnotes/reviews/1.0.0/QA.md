# Báo cáo nghiệm thu QA — Alder Fieldnotes (`alder-fieldnotes` / `t356`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `free` · **Danh mục:** `portfolio`
- **ZIP bàn giao:** `web/product/giao-dien-web/alder-fieldnotes/alder-fieldnotes.zip` (`20.207` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `b42078f98928cd1c7e5091332d3ca29f91284b306d3e3a38cb926ae4d166c0e2`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`21.59%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`100 / 100 [FORGEFRAME_GOLD]`** (`0` điểm trừ)
- **Preview video (`quay-preview.mjs`):** `543.723` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `alder-fieldnotes-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Hero nêu rõ chuyên môn (kiến trúc âm học & thu âm hiện trường), giá trị cụ thể và CTA `#contact` + `[data-next]`. |
| D02 | PASS | Biến đổi triệt để từ prompt `maya-lind-profile` (be/cam) sang xanh phiến đá đêm (`#0F1722`) + đồng hổ phách (`#F0B443`) + xanh ngọc (`#5EEAD4`), máy hiện sóng SVG 16 dải & bản đồ đường đồng mức Bergen SVG. |
| D03 | PASS | 4 section rõ mục đích: hồ sơ + máy hiện sóng, lưới bento 5 ô, bảng thiết bị `<dl>`, trình soạn brief cục bộ `.txt`. |
| D04 | PASS | Toàn bộ màu, cỡ chữ, bo góc và thời lượng khai trong `:root`; font hệ thống + monospace `tabular-nums`. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png`: không cắt chữ, không chồng hình, khoảng cách cân đối. |
| D06 | PASS | 100% nội dung tiếng Anh đúng ngữ cảnh kiến trúc âm học, không lorem ipsum. |
| D07 | PASS | Công khai dữ liệu demo giả định (`Alder Fieldnotes`, `Soren Vane`, `soren@alderfieldnotes.example`) trong UI, `README.md`, `CUSTOMISE.md`, `LICENCE.txt`. |
| D08 | PASS | Email, tên thương hiệu và 4 bản thu nhất quán toàn trang và trong bảng Edit Map (`7/7` khớp số lần xuất hiện). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `20.207` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Mọi link/nút hoạt động thật (`[data-take]`, `[data-next]`, `[data-step]`, `[data-room]`, tải `.txt`, `mailto:`), menu mobile mở/đóng/Escape/resize sạch. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA cho toàn bộ cặp chữ/nền và nút/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT kể cả OS `prefers-reduced-motion: reduce` (đo playhead `120.0 -> 185.0/186.6 -> 224.0`), nút `#motionToggleBtn` tạm dừng/khôi phục đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, `README.md` và `LICENCE.txt` đầy đủ. |
| Q09 | PASS | `quay-preview.mjs` + soi `alder-fieldnotes-contact.jpg` | Ảnh `.webp` (desktop/tablet/mobile) và video `.mp4` 15s phản ánh đúng bản nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | PASS | `sync-gdrive.mjs` + `/api/download?id=t356` | Đã đồng bộ Google Drive (`free`) và xác minh tải live sau deploy. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `21.59%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
