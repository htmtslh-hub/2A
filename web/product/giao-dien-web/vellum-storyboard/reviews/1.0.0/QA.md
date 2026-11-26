# Báo cáo nghiệm thu QA — Vellum Storyboard (`vellum-storyboard` / `t358`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `premium` · **Danh mục:** `commerce`
- **ZIP bàn giao:** `web/product/giao-dien-web/vellum-storyboard/vellum-storyboard.zip` (`20.104` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `0e316371e44648e3c9224c4e15847f9f59522b7e5ecfa84c39eaab341be5a817`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`31.49%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`100 / 100 [FORGEFRAME_GOLD]`** (`0` điểm trừ)
- **Preview video (`quay-preview.mjs`):** `671.467` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `vellum-storyboard-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Sân khấu chia đôi 50/50 giới thiệu ngay bộ preset chuyển động, giá trị ứng dụng và CTA `[data-next]` + `#composer`. |
| D02 | PASS | Biến đổi triệt để từ prompt `card-story` (đen tuyền đơn sắc) sang sứ sáng ban ngày (`#F7F4EE`) + xanh coban (`#1D3C8A`) + đỏ thẫm (`#A82424`) + tiêu đề Georgia serif, lưới 9 thẻ nghiêng SVG & đồ thị cubic-bezier trực tiếp. |
| D03 | PASS | 4 section rõ chức năng: sân khấu chia đôi, dải 4 nhịp kịch bản `<ol>`/`<time>`, thẻ thông số + giải đáp `<details>`, trình lập shot-list checkbox & xuất JSON cục bộ. |
| D04 | PASS | Hệ token đồng bộ trong `:root`, dùng thẻ `<code>` chuẩn (đã sửa 4 chỗ backtick sau soi ảnh chụp). |
| D05 | PASS | Đã soi trực quan cả ảnh `chromium-1440.png` bản đã sửa và `chromium-375.png`: lưới nghiêng, đồ thị và form checkbox sắc nét, không tràn/cắt. |
| D06 | PASS | Nội dung tiếng Anh cụ thể cho bộ preset chuyển động, không lorem ipsum. |
| D07 | PASS | Công khai dữ liệu demo (`Vellum Storyboard`, `hello@vellumstoryboard.example`) và nêu rõ không kèm upload/checkout backend. |
| D08 | PASS | 4 preset, thời lượng và nhãn nhất quán toàn trang và khớp Edit Map (`7/7`). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `20.104` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chuyển preset, `[data-next]`, chọn thời lượng `280/440/680ms`, nút nhịp kịch bản, checkbox shot-list, tải `.json`, `mailto:` và menu mobile hoạt động đúng. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA toàn bộ chữ/nền và nút/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT kể cả OS `prefers-reduced-motion: reduce` (đo xoay `rotate(-14.00) -> rotate(-10.06/-9.98) -> rotate(-7.00)`), nút `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, tài liệu rõ ràng. |
| Q09 | PASS | `quay-preview.mjs` + soi `vellum-storyboard-contact.jpg` | Ảnh `.webp` và video `.mp4` 15s phản ánh đúng bản nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | NOT TESTED | Thanh toán trả phí thật | Đã đồng bộ Google Drive (`premium`), kiểm `check-memberships.cjs` (`2.321` checks) và xác minh chặn ẩn danh `401` trên live; chưa chạy giao dịch thanh toán thật. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `31.49%`, bảo toàn các file ngoài phạm vi. |
