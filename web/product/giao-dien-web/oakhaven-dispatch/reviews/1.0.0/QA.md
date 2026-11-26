# Báo cáo nghiệm thu QA — Oakhaven Dispatch (`oakhaven-dispatch` / `t359`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `free` · **Danh mục:** `commerce`
- **ZIP bàn giao:** `web/product/giao-dien-web/oakhaven-dispatch/oakhaven-dispatch.zip` (`17.529` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `8de19b67dd950d377dec748e239dab39e1eeb46e1d16f93a0b168f360a0df170`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`41.29%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`100 / 100 [FORGEFRAME_GOLD]`** (`0` điểm trừ)
- **Preview video (`quay-preview.mjs`):** `462.156` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `oakhaven-dispatch-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Hero nêu rõ dịch vụ điều phối nhân sự đường sắt, giá trị lịch trình và CTA `[data-next]` + `#callout`. |
| D02 | PASS | Biến đổi triệt để từ prompt `norva-staffing-hero` (thành phố đêm xanh lục lam) sang nền đá sa thạch sáng (`#F5F1E8`) + xanh tín hiệu (`#175C43`) + vàng đất (`#8A5200`), sơ đồ 4 phân khu đẳng trục SVG. |
| D03 | PASS | 4 section rõ chức năng: sơ đồ điều phối 4 phân khu, bộ ước tính ca kíp + bảng vai trò `<table>`, 3 tiêu chuẩn an toàn, khối xuất phiếu gọi kíp `.txt` cục bộ. |
| D04 | PASS | Toàn bộ màu, bo góc và thời lượng nằm trong `:root`; font hệ thống + số `tabular-nums`. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png`: bố cục rõ nét, không cắt chữ, không tràn ngang. |
| D06 | PASS | 100% nội dung tiếng Anh đúng ngữ cảnh điều phối kỹ thuật đường sắt. |
| D07 | PASS | Công khai dữ liệu demo (`Oakhaven Dispatch`, mã chứng chỉ, `ops@oakhavendispatch.example`) trong UI và tài liệu. |
| D08 | PASS | 4 phân khu, số giờ công và địa chỉ email nhất quán toàn trang và khớp Edit Map (`7/7`). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `17.529` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chọn phân khu, `[data-next]`, chọn quân số/giờ ca, xuất `.txt`, `mailto:` và menu mobile hoạt động chuẩn. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA toàn bộ cặp chữ/nền và nút/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo tọa độ `translate(114,186) -> translate(219.2,99.0) -> translate(276,52)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, tài liệu rõ ràng. |
| Q09 | PASS | `quay-preview.mjs` + soi `oakhaven-dispatch-contact.jpg` | Ảnh `.webp` và video `.mp4` 15s khớp đúng nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | PASS | `sync-gdrive.mjs` + `/api/download?id=t359` | Đồng bộ Google Drive (`free`) và kiểm tải thực sau deploy. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `41.29%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
