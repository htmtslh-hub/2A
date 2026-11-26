# Brief sản phẩm — Caliper Wrist (`caliper-wrist`, v1.0.0)

- **Mã catalog dự kiến:** `t365` · **Gói:** `free` · **Danh mục:** `commerce` · **Hồ sơ:** `WEB-STATIC-1`
- **Nguồn gợi ý:** `wellness-device` (nền đen `#0A0A0A`, bình terrarium rêu, tiêu đề `MEASURED`).
- **Biến đổi màu sắc, vật thể & >= 20% cấu trúc:**
  - **Màu sắc:** Đổi sang nền sứ linen sáng `#F6F3ED`, bề mặt `#FAF8F3`, điểm nhấn đất nung `#9E3A1E` và xanh khuynh diệp `#1F5B48`.
  - **Vật thể SVG chủ đạo:** Cảm biến quang học đeo tay không màn hình (`#cwSensorDial`) đặt trên chữ nền `CALIPER`, vòng đo xoay finite RAF 480ms qua 4 kênh (`Sleep Recovery`, `Resting HRV`, `Skin Temp`, `Breath Cadence`).
  - **Tính năng mở rộng (+20%):** Mô phỏng chỉ số sẵn sàng hàng ngày bằng 2 thanh trượt `<input type="range">` (giờ ngủ & cường độ tập), 3 `<article>` cấu trúc phần cứng, `<dl>` thông số kiểm chuẩn + 2 `<details>` hỏi đáp, xuất phiếu thông số `.txt` cục bộ.
- **Quy tắc chuyển động `05/10/2026`:** Mặc định BẬT kể cả khi OS bật `prefers-reduced-motion: reduce`; có nút `#motionToggleBtn` dừng/bật chuyển động thủ công.
