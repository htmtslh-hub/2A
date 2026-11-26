# Bàn giao ca D MotionSites — 26-11-2026

Hoàn thành ca 4 trong ngày (`1 Free + 2 Premium`: `t359`–`t361`, nâng tổng sản lượng ngày 26/11 lên **`12` mẫu = `4 Free + 8 Premium`**), tự viết độc lập từ 3 prompt tiếp theo (`norva-staffing-hero`, `card-ring`, `year-recap`) với **biến đổi triệt để màu sắc, vật thể SVG chủ đạo và >= 20% cấu trúc/tương tác**, kiểm định đa trình duyệt và deploy Production `READY`: **`dpl_6rpRDmeU8dZrECh9voqxjENUayRs`** tại `https://forgezone.store` (không Git push).

## 1. Ba sản phẩm đã phát hành (Ca D)

1. **`t359` / `oakhaven-dispatch` (Free — `commerce`)** · `https://forgezone.store/?mau=t359`
   - **Nguồn gợi ý**: `norva-staffing-hero` (`2026-10-24`: thành phố đêm xanh lục lam tối + nút xanh chanh).
   - **Biến đổi màu, vật thể & +20% tính năng**: Đá sa thạch sáng ban ngày (`#F5F1E8`) + xanh tín hiệu đường sắt (`#175C43`) + vàng đất (`#8A5200`); dựng **sơ đồ tuyến đường sắt 4 phân khu đẳng trục SVG nội tuyến** có điểm điều phối chạy `requestAnimationFrame` hữu hạn, bộ ước tính ca kíp (`4/8/16` nhân sự × `8/10/12h`) tự tính lại bảng vai trò chứng chỉ `<table>`, 3 tiêu chuẩn an toàn và xuất phiếu gọi kíp `.txt` cục bộ.
   - **Gói ZIP**: `17.529` byte (6 file `WEB-STATIC-1`) · SHA-256 `8de19b67dd950d377dec748e239dab39e1eeb46e1d16f93a0b168f360a0df170` · DOM max `41.29%` · ForgeScore `100/100`.

2. **`t360` / `cirrus-passring` (Premium — `communication`)** · `https://forgezone.store/?mau=t360`
   - **Nguồn gợi ý**: `card-ring` (`2026-11-08`: nền đỏ tươi `#E63B25` + chữ kem khổng lồ + ảnh thẻ chân dung).
   - **Biến đổi màu, vật thể & +20% tính năng**: Chàm đêm sâu (`#0C1224`) + xanh ngọc bạc hà (`#2ED6A1`/`#7EF2CB`) + xanh dừa cạn (`#A9BEFF`); dựng **vòng quỹ đạo elip 5 thẻ hội viên SVG nội tuyến** xoay `requestAnimationFrame` hữu hạn (tự tính tọa độ `cos/sin`, tỷ lệ độ sâu & z-index), bảng spotlight thành viên, thanh chọn 5 nghệ nhân + quy chế `<dl>`, 3 gói thành viên minh hoạ và trình xuất thẻ `.json` cục bộ.
   - **Gói ZIP**: `18.201` byte (6 file `WEB-STATIC-1`) · SHA-256 `4abc5d4036fae4d2f1b7da404d190b946b34e9b33f0660f91dada1a6c324f82e` · DOM max `44.81%` · ForgeScore `100/100`.

3. **`t361` / `almanac-twelve` (Premium — `entertainment`)** · `https://forgezone.store/?mau=t361`
   - **Nguồn gợi ý**: `year-recap` (`2026-11-07`: nền đen đơn sắc `#111111` + dải ảnh chụp tĩnh vật nhiều màu).
   - **Biến đổi màu, vật thể & +20% tính năng**: Giấy báo kem lưu trữ (`#F6F2EA`) + đỏ rượu vang (`#7A1C38`) + xanh Phổ (`#1D3A4C`) + tiêu đề Georgia serif; dựng **dải 6 áp phích halftone SVG nội tuyến** (`<pattern>`) trượt mượt bằng finite RAF theo **thước chia vạch tháng** và thanh kéo `<input type="range">`, lưới 6 chương có nút đánh dấu bookmark, 4 số liệu minh hoạ + 2 mục `<details>` và xuất danh sách đọc `.txt` cục bộ.
   - **Gói ZIP**: `18.444` byte (6 file `WEB-STATIC-1`) · SHA-256 `ab49a4dfb5a2d4e881f926d54c0960a2ecd03c0a52577c0d9f6d451035512556` · DOM max `39.09%` · ForgeScore `100/100`.

## 2. Xác minh & giới hạn

- **QA gói cuối**: `check-template.mjs --version 1.0.0 --motion-default-on` PASS 100% trên Chromium `153.0.8010.12` và Firefox `155.0` (4 khổ `1440`/`820`/`375`/`320`, `0` lỗi axe-core, contrast, bàn phím, menu mobile, zoom `200%`, OS reduced-motion default-ON + `#motionToggleBtn`, `file://`, no-JS, offline); tương tác thực + đo biến thiên frame giữa chuyển động dưới OS `reducedMotion: 'reduce'` PASS 6/6 trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`; đã soi trực quan ảnh chụp desktop/mobile (nâng tâm quỹ đạo `cirrus-passring` lên `14px` tạo khoảng thở sạch rồi đóng gói & kiểm lại) cùng 3 bảng contact sheet video.
- **Cổng hệ thống**: `ForgeScore v2.0` **`100/100`** cả 3 mẫu (`0` điểm trừ), `297/297` video preview (`180.59 MiB`, mỗi clip mới có `2` lượt click thật), `sync-gdrive.mjs` (`298/298`, đồng bộ tuần tự 3 gói mới, giữ nguyên `295` gói cũ), `check-memberships.cjs` (`2.344` checks), `typecheck`, `next build` PASS.
- **Live post-deploy (`dpl_6rpRDmeU8dZrECh9voqxjENUayRs`)**: `21/21` tài nguyên tĩnh online khớp SHA-256; tải miễn phí `t359` trả `200` đúng `17.529` B & khớp SHA-256 ZIP; `t360`/`t361` chặn ẩn danh `401`; `9/9` demo & trang chi tiết (`/?mau=t359..t361`, video MP4 `960×600`, `readyState >= 3`, đúng revision, `0` lỗi) PASS trên Edge `158.0.4370.33`, Cốc Cốc `156.0.8078.102` và Firefox `155.0`.
- **Chưa kiểm**: Safari/WebKit thật, thiết bị iOS/Android vật lý và luồng thanh toán trả phí thật cho `t360`/`t361`.
