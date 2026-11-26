# Nghiệm thu — Morrow: Beauty Categories

Ngày17/11/2026. Phiên bản1.0.0; WEB-CRAFT-2 theo chuẩn2.0.0. **HOÀN THÀNH — Production READY.**

| Mục | Trạng thái | Bằng chứng/phạm vi |
|---|---|---|
| Q01 | PASS | Sáu file; ZIP đọc lại khớp source; UTF8 hợp lệ. |
| Q02 | PASS | Bốn khổ1440/820/375/320; không tràn, có ảnh full/menu. |
| Q03 | PASS | Bộ sưu tập sáu bao bì SVG gốc; lọc danh mục, giữ lựa chọn qua bộ lọc, tải danh sách quà TXT và xóa lựa chọn. |
| Q04 | PASS | Menu/Escape/focus/Tab/ShiftTab; kiểm tra bàn phím của công cụ. |
| Q05 | PASS | Landmark, một h1, nhãn truy cập, SVG, axe theo checks.json. |
| Q06 | PASS | Tương phản chữ/focus và điểm ảnh; xem ảnh thực tế. |
| Q07 | PASS | Offline/file/noJS/font/zoom; motion mặc địnhON, pause và hủyRAF đúng. |
| Q08 | PASS trong phạm vi đã thử | Chromium/Firefox/Edge/Cốc Cốc Windows headless. Không tuyên bố Safari/thiết bị thật. |
| Q09 | PASS | RAF hữu hạn; không lỗi JS/tài nguyên; CLSmax=0.059775. |
| Q10 | PASS trong phạm vi mẫu | CUSTOMISE có10bước/12prompt và số đếm literal thật; demo/licence nêu đúng phạm vi. |
| Q11 | PASS | Video quay demo thật, poster3khổ, revision/hash đúng; đã xem contact sheet. |
| Q12 | PASS trong phạm vi triển khai | Drive readback đúng ZIP; freeAPI đúng SHA, premium401 khi ẩn danh. Không mua trả tiền thật. |
| Q13 | PASS | Cổng DOM<45%, ForgeScore>=90; heuristic không thay kiểm tra runtime. |

D01–D08 PASS trong các khổ đã xem: mục tiêu/CTA rõ; thiết kế và vật liệu riêng; các phần có nhiệm vụ cụ thể; token và font thống nhất; không cắt/chồng chữ; nội dung tiếng Anh cụ thể; không bịa proof/khách hàng; dữ liệu tĩnh và động khớp. Chi tiết từng tiêu chí, probe đã sửa và giới hạn nằm trong QA-details.en.md.

ZIP 18718byte; SHA256 `475e75fc4f8f2d5fea7f1f49c18ee8b525be5a983eeb1c9c809f2e35deb4807a`. checks.json kiểm đúng ZIP này. Kiểm toán độc lập nguồn và bindinghash: `_design/motionsites-batch-2026-11-17b/final-audit-bindings.json`. Hồ sơ online: cùng batch, `deployment/deployment-report.json`.

Không thử Safari/iOS, email client thật, giao dịch trả tiền hay dịch vụ ngoài phạm vi. Không có lỗi nguồn/runtime chưa giải quyết trong phạm vi đã kiểm. Chi tiết cách dùng và giới hạn khách hàng ở source/README.md và CUSTOMISE.md.
