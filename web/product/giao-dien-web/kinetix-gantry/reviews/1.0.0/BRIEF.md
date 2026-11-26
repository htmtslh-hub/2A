# Brief sản phẩm — Kinetix Gantry (`kinetix-gantry`, v1.0.0)

- **Mã catalog dự kiến:** `t370` · **Gói:** `premium` · **Danh mục:** `portfolio` · **Hồ sơ:** `WEB-STATIC-1`
- **Nguồn gợi ý:** `automation-machines-hero` (nền đen `#000000`, tay máy công nghiệp 3D xám đơn sắc, chữ `AUTOMATION MACHINES`).
- **Biến đổi màu sắc, vật thể & >= 20% cấu trúc:**
  - **Màu sắc:** Đổi sang nền bê tông kỹ thuật sáng `#EEECE6`, bề mặt `#FAF9F5`, than thép `#1E2429`, đỏ son kỹ thuật `#B33616` và xanh coban `#1E4D7A`, định nghĩa rõ token phông chữ `--font-sans`/`--font-display`/`--font-mono`.
  - **Vật thể SVG chủ đạo:** Cánh tay robot 2 khớp nối động học (`#kgShoulderJoint` + `#kgElbowJoint`) xoay đồng bộ bằng finite RAF 500ms qua 4 chế độ (`Weld Seam`, `Optical Pick`, `Laser Etch`, `Pallet Stack`).
  - **Tính năng mở rộng (+20%):** Bộ tính sản lượng chu kỳ/giờ theo tải trọng & tầm với `<form>` (`Demo only`), 3 `<article>` mô-đun trạm tự động hoá, bảng thông số `<dl>`, khung xem trước `<pre>` và xuất cấu hình trạm `.json` cục bộ.
- **Quy tắc chuyển động `05/10/2026`:** Mặc định BẬT kể cả khi OS bật `prefers-reduced-motion: reduce`; có nút `#motionToggleBtn` dừng/bật chuyển động thủ công.
