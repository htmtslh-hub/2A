# Báo cáo nghiệm thu QA — Almanac Twelve (`almanac-twelve` / `t361`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `premium` · **Danh mục:** `entertainment`
- **ZIP bàn giao:** `web/product/giao-dien-web/almanac-twelve/almanac-twelve.zip` (`18.444` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `ab49a4dfb5a2d4e881f926d54c0960a2ecd03c0a52577c0d9f6d451035512556`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`39.09%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`100 / 100 [FORGEFRAME_GOLD]`** (`0` điểm trừ)
- **Preview video (`quay-preview.mjs`):** `485.672` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `almanac-twelve-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Tiêu đề báo chí nêu rõ niên giám triển lãm & ấn phẩm thường niên kèm CTA `[data-next]` + `#edition`. |
| D02 | PASS | Biến đổi triệt để từ prompt `year-recap` (nền đen ảnh chụp tĩnh vật) sang giấy báo kem lưu trữ (`#F6F2EA`) + đỏ rượu vang (`#7A1C38`) + xanh Phổ (`#1D3A4C`), dải 6 áp phích halftone SVG & thước chia vạch tháng. |
| D03 | PASS | 4 section rõ vai trò: masthead + dải áp phích & thanh kéo `<input type="range">`, lưới 6 chương có đánh dấu bookmark, dải 4 số liệu minh hoạ + `<details>`, khối xuất danh sách đọc `.txt` cục bộ. |
| D04 | PASS | Hệ token đầy đủ trong `:root`, phối Georgia serif với monospace `tabular-nums`. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png`: không cắt chữ, dải poster và thước tháng cân đối. |
| D06 | PASS | 100% nội dung tiếng Anh tự nhiên đúng chủ đề triển lãm & ấn phẩm văn hoá. |
| D07 | PASS | Công khai dữ liệu demo (`Almanac Twelve`, 6 triển lãm, số liệu Demo, `editor@almanactwelve.example`). |
| D08 | PASS | Tên 6 chương, tháng, địa điểm và địa chỉ email nhất quán toàn trang và khớp Edit Map (`7/7`). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `18.444` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Thanh kéo `range`, `[data-next]`, chọn chương, bật/tắt bookmark, xuất `.txt`, `mailto:` và menu mobile hoạt động chuẩn. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA toàn bộ chữ/nền và nút/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo dải trượt `translate(260,0) -> translate(126.9,0) -> translate(54,0)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, tài liệu rõ ràng. |
| Q09 | PASS | `quay-preview.mjs` + soi `almanac-twelve-contact.jpg` | Ảnh `.webp` và video `.mp4` 15s phản ánh đúng bản nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | NOT TESTED | Thanh toán trả phí thật | Đồng bộ Google Drive (`premium`), xác minh `check-memberships.cjs` và chặn ẩn danh `401` trên live; chưa thử thanh toán thật. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `39.09%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
