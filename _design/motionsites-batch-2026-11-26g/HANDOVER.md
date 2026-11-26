# Bàn giao ca G MotionSites — 26-11-2026

Hoàn thành ca 7 trong ngày (`1 Free + 2 Premium`: `t368`–`t370`, nâng tổng sản lượng ngày 26/11 lên **`21` mẫu = `7 Free + 14 Premium`**), tự viết độc lập từ 3 prompt tiếp theo chưa dùng (`forecast-center`, `pro-ai-deck`, `automation-machines-hero`) với **biến đổi triệt để màu sắc, vật thể SVG chủ đạo và >= 20% cấu trúc/tương tác**, đạt tuyệt đối **ForgeScore v2.0 `100/100`** cả 3 mẫu, kiểm định đa trình duyệt và deploy Production `READY`: **`dpl_DB2VHJN3A4okPNTGESJQdj8GEtyt`** tại `https://forgezone.store` (không Git push).

## 1. Ba sản phẩm đã phát hành (Ca G)

1. **`t368` / `barometer-bay` (Free — `education`)** · `https://forgezone.store/?mau=t368`
   - **Nguồn gợi ý**: `forecast-center` (nền ảnh bão đêm tối `#04121B` + thẻ kính mờ Jakarta).
   - **Biến đổi màu, vật thể & +20% tính năng**: Nền cát hải đồ sáng (`#F4F2EC`) + xanh hải quân (`#12324A`) + hổ phách (`#8C4700`); dựng **bảng quan trắc khí tượng 2 cột với biểu đồ đường áp suất 6 ngày SVG nội tuyến** chạy finite RAF qua 4 trạm ven biển (`Reykjavik`, `Bergen`, `Halifax`, `Ushuaia`), nút chuyển đổi **`°C / °F`** toàn trang, bảng tổng hợp 6 ngày `<table>`, danh sách 3 cảm biến `<ol>`, trích dẫn & `<details>` hiệu chuẩn và xuất bản tin `.txt` cục bộ.
   - **Gói ZIP**: `17.921` byte (6 file `WEB-STATIC-1`) · SHA-256 `491d85124d927a9a6ba8f4c376079ab57bf72fe47ec89c2fba055ee2cf0aaea7` · DOM max `33.45%` · ForgeScore **`100/100`**.

2. **`t369` / `foliodeck-stage` (Premium — `communication`)** · `https://forgezone.store/?mau=t369`
   - **Nguồn gợi ý**: `pro-ai-deck` (nền ảnh rừng đêm đen + chữ serif nghiêng + phân trang `01 / 07`).
   - **Biến đổi màu, vật thể & +20% tính năng**: Xanh rừng vân sam (`#0D1916`) + vàng giấy da (`#E8C56E`) + xanh ngọc (`#6ED6B2`); dựng **sân khấu trình chiếu 5 trang slide tương tác với đèn lồng hình học SVG nội tuyến** chạy finite RAF, hỗ trợ nút Trước/Sau + **phím mũi tên Trái/Phải** + thanh tiến độ `<progress>`, dải 5 thẻ slide `<ol>`, gợi ý nhịp diễn giả `<blockquote>`, khung ghi chú `<textarea>` và xuất kịch bản `.md` cục bộ.
   - **Gói ZIP**: `17.965` byte (6 file `WEB-STATIC-1`) · SHA-256 `21b2814959ebbe476c6c5873e633b50330a2afd919dda93f4592675d085a929f` · DOM max `43.60%` · ForgeScore **`100/100`**.

3. **`t370` / `kinetix-gantry` (Premium — `portfolio`)** · `https://forgezone.store/?mau=t370`
   - **Nguồn gợi ý**: `automation-machines-hero` (nền đen `#000000` + tay máy 3D xám đơn sắc).
   - **Biến đổi màu, vật thể & +20% tính năng**: Bê tông kỹ thuật sáng (`#EEECE6`) + than thép (`#1E2429`) + đỏ son kỹ thuật (`#B33616`) + coban thép (`#1E4D7A`); dựng **hồ sơ datasheet kỹ thuật với cánh tay robot 2 khớp nối động học SVG nội tuyến** (`#kgShoulderJoint` + `#kgElbowJoint`) xoay finite RAF qua 4 chế độ trạm, form `<fieldset>` (`Demo only`) tính sản lượng chu kỳ & `<meter>`, ma trận 3 gói trạm `<table>`, 3 `<details>` tiêu chuẩn dung sai, khung xem trước `<pre>` và xuất cấu hình `.json` cục bộ.
   - **Gói ZIP**: `17.917` byte (6 file `WEB-STATIC-1`) · SHA-256 `049079dd805d0b0fc032df7211486865e99e64e242185fa14f3b21f8182bba34` · DOM max `33.45%` · ForgeScore **`100/100`**.

## 2. Xác minh & giới hạn

- **QA gói cuối**: `check-template.mjs --version 1.0.0 --motion-default-on` PASS 100% trên Chromium `153.0.8010.12` và Firefox `155.0` (4 khổ `1440`/`820`/`375`/`320`, `0` lỗi axe-core, contrast, bàn phím, menu mobile, zoom `200%`, OS reduced-motion default-ON + `#motionToggleBtn`, `file://`, no-JS, offline); tương tác thực + đo biến thiên frame giữa chuyển động dưới OS `reducedMotion: 'reduce'` PASS `6/6` trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`; đã soi trực quan đủ 6 ảnh chụp desktop/mobile (phát hiện & khoá `grid-template-columns: minmax(0, 1fr)` cho mobile `375px` trên `barometer-bay` và `kinetix-gantry` rồi đóng gói & kiểm lại) cùng 3 bảng contact sheet video.
- **Cổng hệ thống**: `ForgeScore v2.0` **`100/100`** cả 3 mẫu (`0` điểm trừ), `306/306` video preview (`184.52 MiB`, mỗi clip mới có `2` lượt click thật), `sync-gdrive.mjs` (`307/307`, đồng bộ sạch 3 gói mới, giữ nguyên `304` gói cũ), `check-memberships.cjs` (`2.413` checks), `typecheck`, `next build` PASS.
- **Live post-deploy (`dpl_DB2VHJN3A4okPNTGESJQdj8GEtyt`)**: `21/21` tài nguyên tĩnh online khớp SHA-256; tải miễn phí `t368` trả `200` đúng `17.921` B & khớp SHA-256 ZIP; `t369`/`t370` chặn ẩn danh `401`; `9/9` demo & trang chi tiết (`/?mau=t368..t370`, video MP4 `960×600`, `readyState: 4`, đúng revision, `0` lỗi) PASS trên Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` và Firefox `155.0`.
- **Chưa kiểm**: Safari/WebKit thật, thiết bị iOS/Android vật lý và luồng thanh toán trả phí thật cho `t369`/`t370`.
