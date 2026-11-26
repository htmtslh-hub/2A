# Báo cáo nghiệm thu QA — Sable CaseDeck (`sable-casedeck` / `t357`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `premium` · **Danh mục:** `portfolio`
- **ZIP bàn giao:** `web/product/giao-dien-web/sable-casedeck/sable-casedeck.zip` (`20.265` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `ddd5acc9e6d8ca12321b4eed9f16caf4674e8a7995625c1a8067ece6d024663f`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`24.11%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`100 / 100 [FORGEFRAME_GOLD]`** (`0` điểm trừ)
- **Preview video (`quay-preview.mjs`):** `617.411` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `sable-casedeck-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Hero giới thiệu rõ xưởng thiết kế công nghiệp/bao bì, giá trị hồ sơ và CTA `[data-next]` + `#inquiry`. |
| D02 | PASS | Biến đổi triệt để từ prompt `work-stack` (nền trắng/xanh dương) sang ô-liu khói (`#171915`) + đỏ son đất nung (`#C83E1B`/`#FF9A76`) + xanh xô thơm (`#B7C99A`), chồng 5 tấm SVG đẳng trục tương tác. |
| D03 | PASS | 5 section bổ trợ rõ ràng: bàn làm việc 3 cột, bộ lọc chuyên ngành + 3 năng lực, bảng danh mục triển lãm `<table>`, quy trình xưởng + trích dẫn, khối xuất hồ sơ JSON cục bộ. |
| D04 | PASS | Hệ token đầy đủ trong `:root`; typography rõ thứ bậc với số `tabular-nums`. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png`: không chồng chữ, bảng cuộn ngang gọn trong khung riêng ở `375px` mà không gây tràn trang. |
| D06 | PASS | Nội dung tiếng Anh sắc nét đúng chuyên ngành công nghiệp & bao bì. |
| D07 | PASS | Công khai dữ liệu demo (`Sable CaseDeck`, 5 dự án mẫu, `studio@sablecasedeck.example`) trong UI và bộ tài liệu. |
| D08 | PASS | Mã số tấm `01`–`05`, vật liệu và năm nhất quán giữa rail, SVG, inspector, bảng và Edit Map (`7/7` khớp). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `20.265` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Chọn tấm, `[data-next]`, lọc chuyên ngành, nút chọn hàng bảng, tải `.json`, `mailto:` và menu mobile hoạt động sạch. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản chữ/nền và nút/focus đạt AA. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT kể cả OS `prefers-reduced-motion: reduce` (đo transform `translate(36,154) -> translate(68.7,69.0) -> translate(86,24)`), nút `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, tài liệu rõ ràng. |
| Q09 | PASS | `quay-preview.mjs` + soi `sable-casedeck-contact.jpg` | Ảnh `.webp` và video `.mp4` 15s phản ánh đúng tương tác chồng thẻ của nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | NOT TESTED | Thanh toán trả phí thật | Đã đồng bộ Google Drive (`premium`), kiểm `check-memberships.cjs` (`2.321` checks) và xác minh chặn ẩn danh `401` trên live; chưa chạy giao dịch thanh toán thật. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `24.11%`, bảo toàn các file ngoài phạm vi. |
