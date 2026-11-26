# Bàn giao ca B MotionSites — 26-11-2026

Hoàn thành ca 2 trong ngày (`1 Free + 2 Premium`: `t353`–`t355`, nâng tổng sản lượng ngày 26/11 lên đủ định mức `6/6` mẫu = `2 Free + 4 Premium`), tự viết hoàn toàn từ 3 prompt tiếp theo với **biến đổi triệt để cả màu sắc, vật thể SVG chủ đạo và >= 20% cấu trúc/tương tác**, kiểm tra đa trình duyệt và deploy Production `READY`: **`dpl_5WT26XX4gJPB6Jh3QLbpUZnNDggf`** tại `https://forgezone.store` (không Git push).

## 1. Ba sản phẩm đã phát hành (Ca B)

1. **`t353` / `cipherloom-relay` (Free — `communication`)** · `https://forgezone.store/?mau=t353`
   - **Nguồn gợi ý**: Prompt Free chưa dùng tiếp theo `vela-terms-hero` (`2026-10-25`: cam đào pastel `#F8B682` + icon 3D cam).
   - **Biến đổi màu, vật thể & +20% tính năng**: Rừng thông tối (`#0E1A18`) + xanh ngọc bạc hà (`#1B7A5C` / `#7BE3BC`) + vàng chanh (`#D8E874`); thay bằng **bảng mạch định tuyến mật mã 3 nút SVG nội tuyến** có xung gói tin finite RAF, 4 chế độ bảo mật, bộ đo entropy mật khẩu cục bộ, 3 trụ cột kiến trúc, bảng ranh giới `<dl>` và xuất `.txt` cục bộ.
   - **Gói ZIP**: `19.023` byte (6 file `WEB-STATIC-1`) · SHA-256 `8f727ea3bf44542f49343206159af8174cbb32113ae9b900d48c8b6cab2d49a1` · DOM max `42.59%` · ForgeScore `100/100`.

2. **`t354` / `trackline-dossier` (Premium — `portfolio`)** · `https://forgezone.store/?mau=t354`
   - **Nguồn gợi ý**: Prompt mới ngày `2026-11-09` `athlete-profile` (hồng phấn `#E8BFC3` + đỏ mận `#7A1424` + ảnh chân dung bóng bầu dục + thẻ rookie).
   - **Biến đổi màu, vật thể & +20% tính năng**: Bê tông sân vận động sáng (`#F2F3F0`) + xanh coban đường chạy (`#1543A8`) + xanh lá (`#1E5C35`); thay bằng **sân điền kinh 400m & đồng hồ bấm giờ SVG nội tuyến** chạy finite RAF theo 4 cự ly (`400m`/`800m`/`1500m`/`5000m`), 4 chỉ số sinh cơ học, bảng thành tích giải đấu `<table>`, chu kỳ huấn luyện 4 giai đoạn và xuất press card JSON cục bộ.
   - **Gói ZIP**: `18.728` byte (6 file `WEB-STATIC-1`) · SHA-256 `332f68221a52358fbc052ee0a0a007fa7c7f23de1d34995679459794250d986e` · DOM max `43.60%` · ForgeScore `100/100`.

3. **`t355` / `quartz-treasury` (Premium — `commerce`)** · `https://forgezone.store/?mau=t355`
   - **Nguồn gợi ý**: Prompt mới ngày `2026-11-09` `crystal-scroll` (đen tuyền `#0B0B0C` + pha lê đá đơn sắc + nút trắng tím).
   - **Biến đổi màu, vật thể & +20% tính năng**: Giấy ngà sổ cái (`#F6F3EC`) + tím mận hoàng gia (`#52234F`) + vàng đất (`#7A4F0A`); thay bằng **lăng kính phân bổ & thang kỳ hạn 4 bậc SVG nội tuyến** chạy finite RAF, 4 chiến lược danh mục × 4 mức quy mô vốn, bảng phân bổ 4 kỳ hạn `<table>` tính lại trực tiếp, 3 nguyên tắc lưu ký `<dl>`, trích dẫn ranh giới pháp lý và xuất memo JSON cục bộ.
   - **Gói ZIP**: `19.494` byte (6 file `WEB-STATIC-1`) · SHA-256 `f3ddec8b95f51e19074247ec696e0a8e9c0a8c36e590091c910caef67dbc6a20` · DOM max `35.37%` · ForgeScore `100/100`.

## 2. Xác minh & giới hạn

- **QA gói cuối**: `check-template.mjs --version 1.0.0 --motion-default-on` PASS 100% trên Chromium `153.0.8010.12` và Firefox `155.0` (4 khổ `1440`/`820`/`375`/`320`, axe, contrast, bàn phím, menu mobile, zoom 200%, OS reduced-motion default-ON + pause, `file://`, no-JS, offline); tương tác thực + đo biến thiên frame giữa chuyển động dưới OS `reducedMotion: 'reduce'` PASS trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`; đã kiểm tra trực quan ảnh chụp và 3 bảng contact sheet video.
- **Cổng hệ thống**: `ForgeScore v2.0` `100/100` cả 3 mẫu, `291/291` video preview (`177.37 MiB`, mỗi clip mới có 2 lượt bấm tương tác thật), `sync-gdrive.mjs` (`292/292`, tải 3 gói mới, giữ nguyên 289 gói cũ), `check-memberships.cjs` (`2.298` checks), `typecheck`, `next build` PASS.
- **Live post-deploy (`dpl_5WT26XX4gJPB6Jh3QLbpUZnNDggf`)**: `21/21` tài nguyên tĩnh online khớp SHA-256; tải miễn phí `t353` trả `200` khớp byte Drive ZIP (`19.023` B); `t354`/`t355` chặn ẩn danh `401`; demo & trang chi tiết (`/?mau=t353..t355`, video MP4 `960px`, `readyState >= 2`, `0` lỗi) hoạt động sạch trên Edge `158`, Cốc Cốc `156` và Firefox `155`.
- **Chưa kiểm**: Safari/WebKit thật, thiết bị iPhone/iPad/Android thật và giao dịch thanh toán thật.
