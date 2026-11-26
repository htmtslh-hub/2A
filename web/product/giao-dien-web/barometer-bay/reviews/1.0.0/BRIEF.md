# Brief sản phẩm — Barometer Bay (`barometer-bay`, v1.0.0)

- **Mã catalog dự kiến:** `t368` · **Gói:** `free` · **Danh mục:** `education` · **Hồ sơ:** `WEB-STATIC-1`
- **Nguồn gợi ý:** `forecast-center` (nền ảnh bão sấm tối `#04121B`, thẻ kính mờ Jakarta).
- **Biến đổi màu sắc, vật thể & >= 20% cấu trúc:**
  - **Màu sắc:** Đổi sang nền cát hải đồ sáng `#F4F2EC`, xanh hải quân `#12324A`, hổ phách `#8C4700`, có đủ token phông chữ `--font-sans`/`--font-display`/`--font-mono`.
  - **Vật thể SVG chủ đạo:** Biểu đồ áp suất khí quyển dạng đường cong spline (`#bbMarkerNode`) trượt finite RAF 480ms qua 4 trạm khí tượng (`Reykjavik`, `Bergen`, `Halifax`, `Ushuaia`).
  - **Tính năng mở rộng (+20%):** Nút chuyển đổi `°C / °F` toàn trang, bảng tổng hợp dự báo 6 ngày `<table>`, 3 `<article>` thiết bị khí tượng, `<dl>` + `<details>` hiệu chuẩn và xuất bản tin `.txt` cục bộ.
- **Quy tắc chuyển động `05/10/2026`:** Mặc định BẬT kể cả khi OS bật `prefers-reduced-motion: reduce`; có nút `#motionToggleBtn` dừng/bật chuyển động thủ công.
