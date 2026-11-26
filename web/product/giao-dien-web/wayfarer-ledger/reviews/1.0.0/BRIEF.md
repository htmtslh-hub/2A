# Brief sản phẩm — Wayfarer Ledger (`wayfarer-ledger`, v1.0.0)

- **Mã catalog dự kiến:** `t371` · **Gói:** `free` · **Danh mục:** `entertainment` · **Hồ sơ:** `WEB-STATIC-1`
- **Nguồn gợi ý:** `ai-trip-planner` (nền giấy be sáng, minh hoạ kỳ quan nâu, hộp prompt kính mờ).
- **Biến đổi màu sắc, vật thể & >= 20% cấu trúc:**
  - **Màu sắc:** Đổi sang xanh chạng vạng `#0F1A2B`, bề mặt `#152338`, vàng đèn lồng `#F2B263` và xanh biển `#7DE0C3`, có đủ token phông chữ `--font-sans`/`--font-display`/`--font-mono`.
  - **Vật thể SVG chủ đạo:** Bản đồ đường đồng mức & tuyến tàu ven biển (`#wlTrainDot`) lướt finite RAF 480ms qua 4 hành trình (`Kyoto Rail`, `Bergen Fjord`, `Lisbon Coast`, `Zurich Pass`).
  - **Tính năng mở rộng (+20%):** Bộ chọn thời lượng `3/5/7 ngày` cập nhật danh sách lịch trình `<ol>`, khung nhập ghi chú chuyến đi `<textarea>`, `<dl>` lưu ý hành lý và xuất sổ hành trình `.txt` cục bộ.
- **Quy tắc chuyển động `05/10/2026`:** Mặc định BẬT kể cả khi OS bật `prefers-reduced-motion: reduce`; có nút `#motionToggleBtn` dừng/bật chuyển động thủ công.
