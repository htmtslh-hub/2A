# Báo cáo nghiệm thu QA — Kinetix Gantry (`kinetix-gantry` / `t370`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `premium` · **Danh mục:** `portfolio`
- **ZIP bàn giao:** `web/product/giao-dien-web/kinetix-gantry/kinetix-gantry.zip` (`17.917` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `049079dd805d0b0fc032df7211486865e99e64e242185fa14f3b21f8182bba34`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`33.45%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`100 / 100 [FORGEFRAME_GOLD]`** (`0` điểm trừ)
- **Preview video (`quay-preview.mjs`):** `428.486` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `kinetix-gantry-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Datasheet kỹ thuật giới thiệu trạm robot 6 trục độ lặp cao, 4 chế độ trạm, nút xoay tư thế `[data-next]` và xuất JSON kỹ thuật. |
| D02 | PASS | Biến đổi triệt để từ prompt `automation-machines-hero` (nền đen + tay máy xám 3D) sang bê tông kỹ thuật sáng (`#EEECE6`) + than thép (`#1E2429`) + đỏ son (`#B33616`) + coban (`#1E4D7A`), cánh tay robot 2 khớp động học SVG xoay finite RAF. |
| D03 | PASS | 5 khung datasheet rõ chức năng: sân khấu tay máy 2 khớp + `<dl>` góc khớp, form `<fieldset>` (`Demo only`) ước tính sản lượng & `<meter>`, ma trận 3 gói trạm `<table>`, 3 `<details>` tiêu chuẩn dung sai, khối `<pre>` xem trước & tải `.json` cục bộ. |
| D04 | PASS | Toàn bộ token màu, phông (`--font-sans`/`--font-display`/`--font-mono`), bo góc và thời lượng nằm trong `:root`; số `tabular-nums`. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png` (sau khoá `grid-template-columns: minmax(0, 1fr)` trên mobile `375px` — căn khung sạch đẹp). |
| D06 | PASS | 100% nội dung tiếng Anh tự nhiên đúng ngữ cảnh tự động hoá công nghiệp & robot. |
| D07 | PASS | Công khai `Demo only` trong `<form>`, dung sai mẫu và `engineering@kinetixgantry.example`, không kèm kết nối PLC. |
| D08 | PASS | 4 tư thế khớp `J1`/`J2`, bộ tính sản lượng và JSON xem trước đồng bộ nhất quán, Edit Map khớp `7/7` (`checks.json` PASS). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `17.917` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`; đủ 2 breakpoint (`960px`, `820px`). |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chuyển 4 tư thế tay máy, `[data-next]`, kéo thanh tải trọng & đổi tầm với cập nhật `<output>`/`<meter>`/`<pre>`, tải `.json`, `mailto:` và menu mobile PASS 100%. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA toàn bộ cặp chữ/nền sáng, khối JSON tối và nút/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo `#kgShoulderJoint`: `rotate(-28.0) -> rotate(1.5) -> rotate(18.0)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, ForgeScore `100/100`. |
| Q09 | PASS | `quay-preview.mjs` + soi `kinetix-gantry-contact.jpg` | 3 ảnh `.webp` và video `.mp4` 15s khớp đúng nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | PASS (chặn ẩn danh) | `sync-gdrive.mjs` + `/api/download?id=t370` | Đồng bộ Google Drive (`premium`) và xác minh chặn tải ẩn danh `401`; chưa thử thanh toán trả phí thật. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `33.45%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
