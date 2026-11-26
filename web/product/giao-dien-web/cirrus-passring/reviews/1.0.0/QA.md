# Báo cáo nghiệm thu QA — Cirrus PassRing (`cirrus-passring` / `t360`, v1.0.0)

- **Ngày kiểm tra:** 2026-11-26 · **Hồ sơ:** `WEB-STATIC-1` · **Gói:** `premium` · **Danh mục:** `communication`
- **ZIP bàn giao:** `web/product/giao-dien-web/cirrus-passring/cirrus-passring.zip` (`18.201` byte, 6 file thuần, khớp byte với `source/`)
- **SHA-256:** `4abc5d4036fae4d2f1b7da404d190b946b34e9b33f0660f91dada1a6c324f82e`
- **Cổng chống trùng DOM (`qa-verifier.mjs`):** `PASS` — max **`44.81%`** (`< 45%`, 0 xung đột)
- **ForgeScore v2.0:** **`100 / 100 [FORGEFRAME_GOLD]`** (`0` điểm trừ)
- **Preview video (`quay-preview.mjs`):** `590.167` B, `14.97s`, `2` lượt click thật, `0` lỗi, đã soi contact sheet `cirrus-passring-contact.jpg`.

## Kết quả D01–D08 (Thiết kế & Nội dung)

| Mã | Trạng thái | Bằng chứng |
|---|---|---|
| D01 | PASS | Hero nêu rõ danh bạ thẻ hội thủ công, giá trị kết nối trực tiếp và CTA `[data-next]` + `#passlab`. |
| D02 | PASS | Biến đổi triệt để từ prompt `card-ring` (đỏ tươi/kem + ảnh chân dung) sang chàm đêm sâu (`#0C1224`) + xanh ngọc bạc hà (`#2ED6A1`/`#7EF2CB`) + vòng quỹ đạo elip 5 thẻ hội viên SVG. |
| D03 | PASS | 4 section rõ mục đích: sân khấu vòng quỹ đạo + spotlight thành viên, danh bạ chọn nhanh + quy chế `<dl>`, 3 gói thành viên minh hoạ, phòng dựng thẻ xuất `.json` cục bộ. |
| D04 | PASS | Hệ token đầy đủ trong `:root`; tương phản tối ưu trên nền tối. |
| D05 | PASS | Đã soi trực quan `chromium-1440.png` và `chromium-375.png`; sau lần soi đầu đã nâng tâm quỹ đạo lên `14px` tạo khoảng thở thoáng phía trên dòng trạng thái đáy SVG rồi đóng gói & kiểm lại toàn phần. |
| D06 | PASS | Nội dung tiếng Anh sắc nét về 5 nghệ nhân thủ công giả định, không lorem ipsum. |
| D07 | PASS | Công khai dữ liệu demo (`Cirrus PassRing`, 5 hội viên, mức phí minh hoạ, `guild@cirruspassring.example`). |
| D08 | PASS | Mã thẻ `#014`–`#073`, thành phố và chuyên môn nhất quán giữa SVG, spotlight, danh bạ và Edit Map (`7/7`). |

## Kết quả Q01–Q13 (Kỹ thuật & Nghiệm thu)

| Mã | Trạng thái | Trình duyệt / Công cụ | Bằng chứng |
|---|---|---|---|
| Q01 | PASS | `dong-goi.mjs` | Đúng 6 file thuần, ZIP `18.201` B (`< 20.480` B), không minify, không CDN/framework. |
| Q02 | PASS | Chromium `153.0.8010.12`, Firefox `155.0`, Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` | `scrollWidth <= clientWidth` trên `1440`/`820`/`375`/`320` và zoom `200%`; `0` vùng chạm `< 44px`. |
| Q03 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Xoay trước/sau, `[data-next]`, chọn 5 thành viên, chọn gói, xuất `.json`, `mailto:` và menu mobile hoạt động chuẩn. |
| Q04 | PASS | Chromium `153`, Firefox `155` (`checks.json`) | Tương phản đạt AA toàn bộ chữ/nền và nút/focus. |
| Q05 | PASS | Chromium `153`, Firefox `155` | `0` lỗi axe-core, 1 `<h1>`, đủ landmark, `focusable="false"` + nhãn truy cập trên mọi `<svg>`. |
| Q06 | PASS | Chromium `153`, Firefox `155`, Edge `158`, Cốc Cốc `156` | Quy tắc animation `05/10/2026`: mặc định BẬT dưới OS `prefers-reduced-motion: reduce` (đo quỹ đạo `translate(320,222) scale(1.0) -> translate(471.7,205.8) scale(0.948) -> translate(515.9,187.5) scale(0.889)`), `#motionToggleBtn` dừng/bật đúng. |
| Q07 | PASS | Chromium `153`, Firefox `155` | Mở sạch qua `file://`, không JS ở `320px` và offline `320px`. |
| Q08 | PASS | `check-template.mjs`, `evaluate-forgescore.mjs` | Đủ 10 bước, 12 prompt AI, Edit Map khớp `7/7`, tài liệu rõ ràng. |
| Q09 | PASS | `quay-preview.mjs` + soi `cirrus-passring-contact.jpg` | Ảnh `.webp` và video `.mp4` 15s khớp nguồn cuối. |
| Q10 | PASS | Chromium/Firefox/Edge/Cốc Cốc | `0` lỗi console, `0` lỗi pageerror, `0` lỗi mạng `>= 400`. |
| Q11 | NOT TESTED | Safari / WebKit & thiết bị di động vật lý | Chưa kiểm tra trên Safari/WebKit thực và phần cứng iOS/Android thật. |
| Q12 | NOT TESTED | Thanh toán trả phí thật | Đồng bộ Google Drive (`premium`), xác minh `check-memberships.cjs` và chặn ẩn danh `401` trên live; chưa thử thanh toán thật. |
| Q13 | PASS | `qa-verifier.mjs`, `git status` | DOM max `44.81%`, bảo toàn nguyên vẹn toàn bộ file ngoài phạm vi. |
