# Báo cáo nghiệm thu QA — Meridian Talent (`meridian-talent` / `t366`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `premium` · **Danh mục:** `communication`
- **ZIP bàn giao:** `web/product/giao-dien-web/meridian-talent/meridian-talent.zip` (`18.421` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `11e4de040923419e5384690f2648bd963a32d3d5a1e1cbe108b2c05cf011f98f`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`38.43%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`97 / 100 [FORGEFRAME_GOLD]`** (`25/25` Kiến trúc, `20/20` Motion, `15/15` Đóng gói/Docs/Previews)
- **Preview video (`quay-preview.mjs`):** `481.175` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `meridian-talent-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Hero chia 2 cột bất đối xứng nêu rõ quy trình tuyển dụng 4 chặng có rubric, kèm nút chuyển chặng `[data-next]` và xem JSON trực tiếp. |
| D02 | PASS | Biến đổi triệt để từ prompt `grow-ai-hero` (nền đen + dải xanh coban) sang kem thạch cao (`#F5F2EA`) + tím mận (`#4B1D4E`) + hổ phách (`#8C4F00`), dải tuyển dụng SVG 4 chặng chạy finite RAF. |
| D03 | PASS | 5 section độc lập kiến trúc: split stepper + conduit SVG, form `<select>` + `<output>` + bảng giờ phỏng vấn `<table>`, trích dẫn `<blockquote>` + 3 rubric, danh sách kiểm soát `<ol>`, khung xem trước `<pre>` & tải `.json` cục bộ. |
| D04 | PASS | Toàn bộ màu, bo góc và thời lượng nằm trong `:root`; số `tabular-nums`, tiêu đề Georgia serif rõ ràng. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png`: cân đối, tương phản mạnh, khung `<pre>` cuộn ngang gọn trên 375px. |
| D06 | PASS | 100% nội dung tiếng Anh tự nhiên đúng ngữ cảnh tuyển dụng kỹ thuật & sản phẩm. |
| D07 | PASS | Công khai `Demo only` ngay trong `<form>`, thương hiệu/đối tác minh hoạ và `advisory@meridiantalent.example`, không kèm ATS. |
| D08 | PASS | 4 chặng tuyển dụng, bộ tính giờ phỏng vấn và JSON xem trước đồng bộ nhất quán, Edit Map khớp `7/7` (`checks.json` PASS). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `18.421` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chọn 4 chặng stepper, `[data-next]`, đổi `<select>` cập nhật bảng `<table>` & `<pre>` JSON, tải `.json`, `mailto:` và menu mobile PASS 100%. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA toàn bộ cặp chữ/nền sáng, khối code tối và nút/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo `#mtFlowShuttle`: `translate(102.0, 170.0) -> translate(208.5, 174.5) -> translate(264.0, 204.0)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, tài liệu rõ ràng. |
| Q09 | PASS | `quay-preview.mjs` + soi `meridian-talent-contact.jpg` | 3 ảnh `.webp` và video `.mp4` 15s khớp đúng nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | PASS (chặn ẩn danh) | `sync-gdrive.mjs` + `/api/download?id=t366` | Đồng bộ Google Drive (`premium`) và xác minh chặn tải ẩn danh `401`; chưa thử thanh toán trả phí thật. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `38.43%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
