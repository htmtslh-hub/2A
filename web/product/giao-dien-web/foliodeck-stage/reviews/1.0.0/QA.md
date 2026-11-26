# Báo cáo nghiệm thu QA — Foliodeck Stage (`foliodeck-stage` / `t369`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `premium` · **Danh mục:** `communication`
- **ZIP bàn giao:** `web/product/giao-dien-web/foliodeck-stage/foliodeck-stage.zip` (`17.965` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `21b2814959ebbe476c6c5873e633b50330a2afd919dda93f4592675d085a929f`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`43.60%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`100 / 100 [FORGEFRAME_GOLD]`** (`0` điểm trừ)
- **Preview video (`quay-preview.mjs`):** `521.729` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `foliodeck-stage-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Sân khấu keynote trình bày 5 trang slide tương tác, nút Trước/Sau `[data-next]`, phím mũi tên và thanh tiến độ `<progress>`. |
| D02 | PASS | Biến đổi triệt để từ prompt `pro-ai-deck` (ảnh rừng đêm đen) sang xanh rừng vân sam (`#0D1916`) + vàng giấy da (`#E8C56E`) + xanh ngọc (`#6ED6B2`), sân khấu đèn lồng phối cảnh SVG chạy finite RAF. |
| D03 | PASS | 5 section rõ chức năng: sân khấu slide tương tác `<figure>`/`<progress>`, dải 5 thẻ slide `<ol>`, gợi ý nhịp diễn giả `<blockquote>`, 3 `<article>` định dạng bàn giao, sổ ghi chú `<textarea>` xuất `.md` cục bộ. |
| D04 | PASS | Toàn bộ token màu, phông (`--font-sans`/`--font-serif`/`--font-mono`), bo góc và thời lượng nằm trong `:root`; số `tabular-nums`. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png`: cân đối, chữ vàng giấy da tương phản cao trên nền rừng tối, không tràn ngang. |
| D06 | PASS | 100% nội dung tiếng Anh tự nhiên đúng ngữ cảnh thuyết trình chiến lược & pitch deck. |
| D07 | PASS | Công khai nội dung slide mẫu, tên khách hàng demo và `studio@foliodeckstage.example`, nêu rõ không đồng bộ đám mây. |
| D08 | PASS | 5 trang slide, thanh tiến độ và gợi ý diễn giả đồng bộ nhất quán, Edit Map khớp `7/7` (`checks.json` PASS). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `17.965` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`; đủ 2 breakpoint (`960px`, `820px`). |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chuyển 5 slide bằng nút/thẻ/phím mũi tên, cập nhật `<progress>` và trích dẫn, gõ ghi chú `<textarea>`, xuất `.md`, `mailto:` và menu mobile PASS 100%. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA/AAA toàn bộ cặp chữ/nền tối và nút vàng/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo `#fdSlideBeacon`: `translate(130.0, 142.0) -> translate(186.1, 113.1) -> translate(215.0, 118.0)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, ForgeScore `100/100`. |
| Q09 | PASS | `quay-preview.mjs` + soi `foliodeck-stage-contact.jpg` | 3 ảnh `.webp` và video `.mp4` 15s khớp đúng nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | PASS (chặn ẩn danh) | `sync-gdrive.mjs` + `/api/download?id=t369` | Đồng bộ Google Drive (`premium`) và xác minh chặn tải ẩn danh `401`; chưa thử thanh toán trả phí thật. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `43.60%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
