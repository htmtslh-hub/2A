# QA: WISA: Form & Space 1.0.0

Ngày17/11/2026. Hồ sơ WEB-CRAFT-2; chuẩn2.0.0. Đã deploy và kiểm production.

## Q01: PASS

Sáu file nguồn/ZIP đọc lại khớp, UTF8 strict sạch, không thư viện/font/media ngoài.

## Q02: PASS

ZIP cuối Chromium153/Firefox155 tại1440,820,375,320; Edge157/CốcCốc154 độc lập cùng bốn khổ. Không tràn trang.

## Q03: PASS

Showroom xanh xám, kệ SVG gốc có tỷ lệ và ba khoang. Chiều rộng tổng bằng ba clear width cộng bốn trụ30mm, cao1200/1800 gồm chân100mm, sâu350mm chỉ ghi nhãn. 48 cấu hình màu/kích thước, SVG tự chứa, reset và dữ liệu sai xóa kết quả cũ. Đây là minh họa, không bản vẽ thi công/tải trọng/đặt hàng.

## Q04: PASS

Menu/native controls, Tab/ShiftTab/Escape/focus/link/breakpoint; thao tác bàn phím riêng theo audit.

## Q05: PASS

Một h1, landmark/label/heading/SVG và axe theo checks.json ZIP cuối.

## Q06: PASS trong phạm vi đo

Contrast/focus thực đo trong ZIP; ảnh bốn khổ được xem, chữ nội dung nằm ngoài artwork.

## Q07: PASS

NoJS/offline/file/systemfont/zoom200%; defaultON kể cả reduce/staleoff, pause và finiteRAF cancel. Hidden-tab event tổng hợp; offscreen đo rect thật.

## Q08: PASS trong phạm vi

Windows headless Chromium153.0.8010.12,Firefox155.0,Edge157.0.4341.60,CốcCốc154.0.8037.106. Không Safari/iOS/phím ảo thiết bị thật.

## Q09: PASS

Không JS errors ở các flow đo;12ca initialCLS max0.028607 (<0.1), finiteRAF, không network cho dữ liệu công cụ.

## Q10: PASS trong phạm vi

Editmap literal thực đếm,10bước/12prompt, licence/phạm vi/dữ liệu mẫu đúng. Không thực thi12prompt trên tài khoản AI riêng.

## Q11: PASS

Ba bộ WebP3khổ, MP4H264~14.967s, thao tác thật trong actions;282recordings khớp source/demo/revision. Contact sheet đã xem.

## Q12: PASS

Drive tải lại cả3ZIP khớp SHA, giữ mọi entry/folder cũ. 21asset online khớp;freeZIP đúngSHA,premiumanonymous401;demo/store online được kiểm.

## Q13: PASS

DOM ancestry riêng max40.30%<45%; ForgeScore nội bộ98.5/100>=90. Đây là heuristic, không chứng nhận độc đáo/pháp lý.

## D01–D08: PASS trong phạm vi quan sát

D01 chủ đề/CTA dẫn đến công cụ thật. D02: Showroom xanh xám, kệ SVG gốc có tỷ lệ và ba khoang. Chiều rộng tổng bằng ba clear width cộng bốn trụ30mm, cao1200/1800 gồm chân100mm, sâu350mm chỉ ghi nhãn. 48 cấu hình màu/kích thước, SVG tự chứa, reset và dữ liệu sai xóa kết quả cũ. Đây là minh họa, không bản vẽ thi công/tải trọng/đặt hàng. D03 nội dung và hướng dẫn phục vụ đúng thao tác. D04 token màu/type/spacing/easing và focus rõ. D05 bốn khổ cùng hình/nhãn dài được kiểm. D06 copy cụ thể, không lorem/fake-success. D07 vật liệu gốc, không social-proof/số liệu khách hàng bịa. D08 kết quả và tệp tải thực được parse/mở lại.

## Gói và ràng buộc kiểm toán

ZIP18793byte, SHA256`399e515a5c3338f3f3d07584dc58a083f00f748767f1ad15c324b1a84f15c1ff`. checks.json đúng ZIP này. Source/demo/UTF8/prior200files: completion-manifest.json, previous-products-preserved.json. Kiểm toán độc lập `_design/motionsites-batch-2026-11-17c/independent-wisa/`;9runtimehashes khớp tuyệt đối trong final-audit-bindings.json. Generic size-classifier in STATIC vì gói nhỏ; khai báo chức năng vẫn CRAFT. Không chạy lại nguồn cũ đã chứng minh không đổi.

## Review thiết kế và phép đo đã sửa

Hallmark0FloorFAIL mỗi mẫu; render không có puppeteer-core, được thay bằng Playwright và review ảnh độc lập. Taste source0FAIL/5WARN. Help/WISA final inspector0FAIL tại1440/768/390 với ba ngoại lệ có lý do: few-pictures (trang trợ giúp/kệ tạo từ hình học, không có ảnh sản phẩm thật), still-page (chuyển động hữu hạn khi nhập/chọn, không animation trang trí liên tục), eyebrow (permalink FAQ và nhãn Width/Height/Depth là dữ liệu/chức năng, không kicker). WISA heading768 đã rút còn2dòng và kiểm lại. Flow app inspector0FAIL; heading lớn thuộc phần marketing trước workbench. Border trên form là ranh giới thao tác; outline native controls cần rõ. Palette vàng củaHelp là hướng chủ ý; font thứ3 chỉ file-tree code. WISA labelnumeric dùng systemfallback, không phốifont giữa từ trong câu tiêu đề. Flow số trong heading là counter thật. Không thêm section/ảnh giả để tăng điểm. Thiếu ::selection Flow là điểm trừ nhỏ đã ghi ForgeScore.

Lỗi thực đã sửa: WISA khởi tạo visibility theo rect trước observer, tái kiểm RAF ngoài viewport và đóng gói/quay/deploy lại; Help fragment/filter và samehash; WISA inheritedfinishkeys; Flow targetfooter/brand44px và caption14px. Probe offscreen đầuHelp/Flow còn một phần bảng trong viewport nên không dùng để kết luận; followup xác nhận rect ra ngoài trước đoRAF. Help initialhash: browser có thể để BODYactive sau DOMContentLoaded, nhưng target mở/hiện và Tabđầu đúngsummary; không ép focus muộn. Dữ liệu lỗi nhập không ghi đè kết quả tốt.

## Giới hạn

Không kiểm Safari/iOS/hardware, email client thật, mua premium thật, kết cấu/tải trọng vật lý. Chỉ xác minh quyền anonymous bị401; không giả giao dịch thanh toán. Điểm design không phải fidelity hay chứng nhận bản quyền. Helper một lần trong_design không phải Tool/Agent xuất xưởng. Pháp bảo: using-agent-skills/bridge, incremental workflow, Hallmark custom, taste-skill, skill-morge principles, kiểm toán research read-only, công cụ đóng gói/preview/Drive/Vercel của dự án.
