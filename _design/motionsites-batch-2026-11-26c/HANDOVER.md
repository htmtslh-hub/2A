# Bàn giao ca C MotionSites — 26-11-2026

Hoàn thành ca 3 trong ngày (`1 Free + 2 Premium`: `t356`–`t358`, nâng tổng sản lượng ngày 26/11 lên **`9/9` mẫu = `3 Free + 6 Premium`** theo Phương án B), tự viết hoàn toàn từ 3 prompt tiếp theo (gồm 2 prompt mới đồng bộ cuối cùng `work-stack` và `card-story`) với **biến đổi triệt để màu sắc, vật thể SVG chủ đạo và >= 20% cấu trúc/tương tác**, kiểm tra đa trình duyệt và deploy Production `READY`: **`dpl_zJeBhoqKv8hqs6Bf9gNPvtZtW4YW`** tại `https://forgezone.store` (không Git push).

## 1. Ba sản phẩm đã phát hành (Ca C)

1. **`t356` / `alder-fieldnotes` (Free — `portfolio`)** · `https://forgezone.store/?mau=t356`
   - **Nguồn gợi ý**: `maya-lind-profile` (`2026-10-25`: nền xám be sáng `#EEECE8` + nhấn cam `#EE6A1F` + thẻ hồ sơ ảnh chụp).
   - **Biến đổi màu, vật thể & +20% tính năng**: Xanh phiến đá đêm (`#0F1722`) + đồng hổ phách (`#F0B443` / `#FFD073`) + xanh ngọc (`#5EEAD4`); dựng **máy hiện sóng 16 dải SVG nội tuyến** chạy `requestAnimationFrame` hữu hạn qua 4 bản thu hiện trường, lưới Bento 5 ô (mốc sự nghiệp, băng hiện trường kèm `<meter>`, sách chuyên khảo SVG, bản đồ đường đồng mức vịnh Bergen SVG có chấm tọa độ đồng bộ, 4 bước quy trình), bảng thiết bị `<dl>` và xuất brief `.txt` cục bộ.
   - **Gói ZIP**: `20.207` byte (6 file `WEB-STATIC-1`) · SHA-256 `b42078f98928cd1c7e5091332d3ca29f91284b306d3e3a38cb926ae4d166c0e2` · DOM max `21.59%` · ForgeScore `100/100`.

2. **`t357` / `sable-casedeck` (Premium — `portfolio`)** · `https://forgezone.store/?mau=t357`
   - **Nguồn gợi ý**: Prompt mới ngày `2026-11-08` `work-stack` (nền trắng `#FFFFFF` + ảnh chụp website xếp chồng + nút tròn xanh dương).
   - **Biến đổi màu, vật thể & +20% tính năng**: Ô-liu khói tối (`#171915`) + đỏ son đất nung (`#C83E1B` / `#FF9A76`) + xanh xô thơm (`#B7C99A`) + giấy xương (`#F3EFE6`); dựng **chồng 5 tấm dự án đẳng trục SVG nội tuyến** chạy finite RAF đổi lớp z-index & nâng tấm theo 5 dự án công nghiệp/bao bì, cột inspector thông số `<dl>`, bộ lọc chuyên ngành, bảng danh mục triển lãm `<table>`, quy trình 4 bước và xuất dossier `.json` cục bộ.
   - **Gói ZIP**: `20.265` byte (6 file `WEB-STATIC-1`) · SHA-256 `ddd5acc9e6d8ca12321b4eed9f16caf4674e8a7995625c1a8067ece6d024663f` · DOM max `24.11%` · ForgeScore `100/100`.

3. **`t358` / `vellum-storyboard` (Premium — `commerce`)** · `https://forgezone.store/?mau=t358`
   - **Nguồn gợi ý**: Prompt mới ngày `2026-11-08` `card-story` (nền đen tuyền `#0B0B0B` + lưới thẻ ảnh nghiêng tối màu).
   - **Biến đổi màu, vật thể & +20% tính năng**: Sứ sáng ban ngày (`#F7F4EE`) + thẻ trắng `#FFFFFF` + xanh coban (`#1D3C8A`) + đỏ thẫm biên tập (`#A82424`) + tiêu đề Georgia serif; dựng **sân khấu chia đôi 50/50** với **lưới 9 thẻ biên tập nghiêng SVG nội tuyến** + **đồ thị đường cong cubic-bezier SVG trực tiếp** chạy finite RAF theo 4 preset × 3 thời lượng (`280/440/680ms`), dải 4 nhịp kịch bản `<ol>` kèm `<time>`, 2 mục `<details>` và trình lập shot-list checkbox xuất `.json` cục bộ.
   - **Gói ZIP**: `20.104` byte (6 file `WEB-STATIC-1`) · SHA-256 `0e316371e44648e3c9224c4e15847f9f59522b7e5ecfa84c39eaab341be5a817` · DOM max `31.49%` · ForgeScore `100/100`.

## 2. Xác minh & giới hạn

- **QA gói cuối**: `check-template.mjs --version 1.0.0 --motion-default-on` PASS 100% trên Chromium `153.0.8010.12` và Firefox `155.0` (4 khổ `1440`/`820`/`375`/`320`, axe-core `0` lỗi, contrast, bàn phím, menu mobile, zoom `200%`, OS reduced-motion default-ON + `#motionToggleBtn`, `file://`, no-JS, offline); kiểm thử tương tác thực + đo biến thiên frame giữa chuyển động dưới OS `reducedMotion: 'reduce'` PASS trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`; đã soi trực quan toàn bộ ảnh chụp desktop/mobile (đã phát hiện và chuyển 4 chỗ backtick trong `vellum-storyboard` sang `<code>`, đóng gói và kiểm thử lại toàn phần) cùng 3 bảng contact sheet video.
- **Cổng hệ thống**: `ForgeScore v2.0` **`100/100`** cả 3 mẫu (`0` điểm trừ), `294/294` video preview (`179.12 MiB`, mỗi clip mới có `2` lượt bấm tương tác thật), `sync-gdrive.mjs` (`295/295`, tải 3 gói mới, giữ nguyên 292 gói cũ), `check-memberships.cjs` (`2.321` checks), `typecheck`, `next build` PASS.
- **Live post-deploy (`dpl_zJeBhoqKv8hqs6Bf9gNPvtZtW4YW`)**: `21/21` tài nguyên tĩnh online khớp SHA-256; tải miễn phí `t356` theo redirect `302 -> 200` khớp đúng `20.207` B & SHA-256 ZIP; `t357`/`t358` chặn ẩn danh `401`; `9/9` demo & trang chi tiết (`/?mau=t356..t358`, video MP4 `960×600`, `readyState: 4`, đúng revision, `0` lỗi) PASS trên Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` và Firefox `155.0`.
- **Chưa kiểm**: Safari/WebKit thật, thiết bị iOS/Android vật lý và luồng thanh toán trả phí thật cho `t357`/`t358`.
