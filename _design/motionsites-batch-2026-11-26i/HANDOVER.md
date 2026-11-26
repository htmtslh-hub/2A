# Bàn giao ca I MotionSites — 26-11-2026

Hoàn thành ca 9 trong ngày (`1 Free + 2 Premium`: `t374`–`t376`, nâng tổng sản lượng ngày 26/11 lên **`27` mẫu = `9 Free + 18 Premium`**), tự viết độc lập từ 3 prompt chưa dùng (`immersive-ocean`, `reveal-hero`, `luxury-editorial-ecommerce-design`) với **biến đổi triệt để màu sắc, vật thể SVG chủ đạo và >= 20% cấu trúc/tương tác**, đạt tuyệt đối **ForgeScore v2.0 `100/100`** cả 3 mẫu, kiểm định đa trình duyệt và deploy Production `READY`: **`dpl_5GrpVqZhtektmyK3xEdtb7VgcsbP`** tại `https://forgezone.store` (không Git push).

## 1. Ba sản phẩm đã phát hành (Ca I)

1. **`t374` / `sunwell-foundry` (Free — `portfolio`)** · `https://forgezone.store/?mau=t374`
   - **Nguồn gợi ý**: `immersive-ocean` (nền đen tuyền + video giếng nước dưới biển với đàn cá cam).
   - **Biến đổi màu, vật thể & +20% tính năng**: Nền đá travertine sáng (`#F6F3EC`) + xanh biển sâu (`#0E4D5C`) + đất nung (`#B84422`); dựng **hồ sơ kiến trúc ánh sáng 2 cột với mặt cắt giếng trời lăng kính SVG nội tuyến** (`#swPrismNode`, chạy finite RAF qua 4 công trình), thanh công cụ tính độ rọi & độ chói cục bộ (`<form>`, `Demo only`, `<input type="range">` góc mặt trời, `<select>` kính, `<output>`, `<meter>`), 3 `<article>` lĩnh vực, trích dẫn `<blockquote>` và khung `<pre>` xuất hồ sơ `.txt` cục bộ.
   - **Gói ZIP**: `17.583` byte (6 file `WEB-STATIC-1`) · SHA-256 `92bfd528c675f8be168f59a82f5218321ae27c7d6e6f78bee00dac2017bd293f` · DOM max `24.28%` · ForgeScore **`100/100`**.

2. **`t375` / `aeris-plenum` (Premium — `commerce`)** · `https://forgezone.store/?mau=t375`
   - **Nguồn gợi ý**: `reveal-hero` (nền trắng lâm sàng + ảnh chân dung đeo khẩu trang công nghệ).
   - **Biến đổi màu, vật thể & +20% tính năng**: Nền đá phiến đêm (`#0F171A`) + bạc hà băng (`#6FE3C1`) + đồng ấm (`#E5A25D`); dựng **hồ sơ kỹ thuật 2 cột với mặt cắt buồng lọc dòng tầng SVG nội tuyến** (`#apFlowCartridge`, chạy finite RAF qua 4 mức ồn `18/24/31/42 dBA`), 3 tầng lọc vật liệu, **bảng số lần trao đổi khí ACH & thời gian lọc sạch 99% cho 4 diện tích phòng** (`<table>`) tự tính lại theo chế độ ồn, 2 `<article>` cam kết phần cứng, `<details>` bảo trì và xuất thông số `.json` cục bộ.
   - **Gói ZIP**: `17.424` byte (6 file `WEB-STATIC-1`) · SHA-256 `446c16ba7698659514a69716d917941c2c012585472c66b1d9bb86b97073710f` · DOM max `28.31%` · ForgeScore **`100/100`**.

3. **`t376` / `verbena-apothecary` (Premium — `commerce`)** · `https://forgezone.store/?mau=t376`
   - **Nguồn gợi ý**: `luxury-editorial-ecommerce-design` (trang mỹ phẩm ảnh hồng phấn/be chia đôi).
   - **Biến đổi màu, vật thể & +20% tính năng**: Nền thạch cao ấm (`#F3EFE7`) + xanh ô-liu rừng (`#243B2E`) + hổ phách (`#7D450D`) + mận (`#61243E`); dựng **kệ 4 lọ tinh chất SVG nội tuyến với khung chọn trượt nét đứt** (`#vaDropperGauge`, chạy finite RAF qua 4 mẻ chiết xuất), bộ chuyển đổi **`50 ml Glass / 100 ml Refill`** cập nhật giá minh họa & lượng thủy tinh tiết kiệm, bộ đếm **Khay mẫu cục bộ** (`Add to tray` / `Clear`), nguồn gốc `<dl>` & trích dẫn `<blockquote>`, quy trình 3 bước `<ol>` và xuất danh mục `.txt` cục bộ.
   - **Gói ZIP**: `18.331` byte (6 file `WEB-STATIC-1`) · SHA-256 `e01733cf27f06ce052a887487808489c9ef536e15f5a48426f6d9a83dc4c9531` · DOM max `34.12%` · ForgeScore **`100/100`**.

## 2. Xác minh & giới hạn

- **QA gói cuối**: `check-template.mjs --version 1.0.0 --motion-default-on` PASS 100% trên Chromium `153.0.8010.12` và Firefox `155.0` (4 khổ `1440`/`820`/`375`/`320`, `0` lỗi axe-core, contrast, bàn phím, menu mobile, zoom `200%`, OS reduced-motion default-ON + `#motionToggleBtn`, `file://`, no-JS, offline); tương tác thực + đo biến thiên frame giữa chuyển động dưới OS `reducedMotion: 'reduce'` PASS `6/6` trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`; đã soi trực quan đủ 6 ảnh chụp desktop/mobile và 3 bảng contact sheet video.
- **Cổng hệ thống**: `ForgeScore v2.0` **`100/100`** cả 3 mẫu (`0` điểm trừ), `312/312` video preview (`187.46 MiB`, mỗi clip mới có `2` lượt click thật), `sync-gdrive.mjs` (`313/313`, đồng bộ sạch 3 gói mới, giữ nguyên `310` gói cũ), `check-memberships.cjs` (`2.459` checks), `typecheck`, `next build` PASS.
- **Live post-deploy (`dpl_5GrpVqZhtektmyK3xEdtb7VgcsbP`)**: `21/21` tài nguyên tĩnh online khớp SHA-256; tải miễn phí `t374` trả `200` đúng `17.583` B & khớp SHA-256 ZIP; `t375`/`t376` chặn ẩn danh `401`; `9/9` demo & trang chi tiết (`/?mau=t374..t376`, video MP4 `960×600`, `readyState: 4`, đúng revision, `0` lỗi) PASS trên Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` và Firefox `155.0`.
- **Chưa kiểm**: Safari/WebKit thật, thiết bị iOS/Android vật lý và luồng thanh toán trả phí thật cho `t375`/`t376`.
