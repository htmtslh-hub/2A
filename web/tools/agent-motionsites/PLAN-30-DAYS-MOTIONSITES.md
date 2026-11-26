# MotionSites 30-Day High-Craft Production Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sản xuất cuốn chiếu kho mẫu `motionsites-master-bank.json` trong lộ trình 30 ngày theo chuẩn `ForgeFrame` + `WEB-STATIC-1`, sáng tạo thêm 15–20% với hệ thống skill có sẵn trong máy, đảm bảo 0% trùng lặp giao diện, 0% ảo giác/bịa kết quả, và 100% có video preview 15s quay thật.

**Architecture:** Thay vì ép chạy 20 mẫu/ngày bằng một khung HTML chung (dẫn đến lỗi lặp giao diện và quá tải trình duyệt/Vercel), hệ thống chia kho **605 mẫu chưa dùng** thành các **Đợt (Batch) 3 mẫu/ca × 2 ca/ngày = 6 mẫu MotionSites/ngày (180 mẫu/tháng)** (hoặc tối đa **3 ca × 3 mẫu = 9 mẫu/ngày = 270 mẫu/tháng**). Mỗi mẫu đi qua cổng kiểm tra chống trùng cấu trúc DOM (`DOM-Structure Fingerprint Gate`) trước khi đóng gói `.zip`, quay `.mp4` 15 giây và deploy.

**Tech Stack:** HTML5, CSS3 (`@property`, CSS Grid/Flexbox, `clamp()`), Vanilla ES6+ JS (`requestAnimationFrame` hữu hạn, `IntersectionObserver`), Playwright Chromium/Firefox, FFmpeg H.264, `uiverse-galaxy` CLI (`search.py`), `forgeframe`, `skill-morge`, `neon-orbit-border`.

**Spec:** `E:\DONG_PHU\2A\web\product\giao-dien-web\AGENTS.md`, `E:\DONG_PHU\2A\web\product\giao-dien-web\docs\product-standards.md`, `E:\DONG_PHU\2A\web\tools\agent-motionsites\motionsites-master-bank.json`

## Global Constraints

- **Chống trùng tuyệt đối (`Strict Deduplication`):** Không bao giờ dùng lại `id`, `slug`, `promptHash`, `videoPreviewUrl` đã có trong `state.json` hoặc trong 110 mẫu hiện có của `web/product/giao-dien-web/`.
- **Chống lặp khung giao diện (`Anti-Clone DOM Gate`):** Hai mẫu liên tiếp không được dùng chung một bộ khung HTML/CSS. Trước khi đóng gói, so khớp tập class CSS và cấu trúc thẻ `<section>` với các mẫu đã tạo; nếu độ tương đồng cấu trúc DOM `> 45%` thì từ chối xuất bản và bắt buộc dựng lại theo đúng kiến trúc riêng của prompt.
- **Quy tắc Animation ngày 05/10/2026:** Toàn bộ animation mặc định **BẬT** trên mọi trình duyệt (kể cả khi OS bật `prefers-reduced-motion`). Có nút `Pause/Play Motion` cho phiên hiện tại và dùng `requestAnimationFrame` hữu hạn có hủy lượt cũ khi thao tác mới tới.
- **Quy tắc Sáng tạo +15–20% & Ma trận Phối hợp 6 Skill Tạo Web trong máy:**
  1. **`hallmark` (`E:\DONG_PHU\2A\skill\hallmark\SKILL.md` — Anti-AI-Slop & 21 Macrostructures / 48 Themes):**
     - Dùng `node E:\DONG_PHU\2A\skill\hallmark\scripts\theme.mjs deal` & `theme.mjs draw` để xoay vòng **21 Macrostructures** (`Bento Grid`, `Workbench`, `Manifesto`, `Photographic`, `Specimen`, `Catalogue`, `Narrative Workflow`, `Split Studio`, `Feature Stack`, `Portfolio Grid`, `Component Playground`...) và **6 trục Fingerprint** (`Heading placement | Body composition | Divider language | Button voice | Image treatment | Reveal pattern`) nhằm triệt tiêu 100% hiện tượng các trang web có bố cục lặp lại.
     - Áp dụng kỷ luật **The Floor của Hallmark**: Mọi màu/font đi qua `:root` token; cấm `transition: all`; cấm animate `width/height/top/left` (chỉ dùng `transform` và `opacity`); `overflow-x: clip` trên cả `html` và `body`; lưới chứa ảnh luôn dùng `minmax(0, 1fr)`; mọi nút có `:focus-visible` hiện tức thì.
     - *Lưu ý ưu tiên quy chuẩn dự án:* Theo quy tắc chủ sản phẩm ngày `05/10/2026`, animation trong Forge Zone vẫn **mặc định BẬT trên mọi trình duyệt** (kể cả khi OS bật `prefers-reduced-motion`) kèm nút `Pause/Play Motion`.
  2. **`forgeframe` (`E:\DONG_PHU\2A\skill\forgeframe\SKILL.md` — Reference Fidelity >95%):**
     - Giữ vai trò chủ đạo khi dựng phần gốc từ Prompt/Video của MotionSites hoặc ảnh Pinterest: bám sát bố cục, bảng màu, font chữ và video/ảnh gốc của mẫu tham chiếu trước khi mở rộng thêm 15–20% bằng `hallmark`.
  3. **`skill-morge` (`E:\DONG_PHU\2A\skill\skill-morge\SKILL.md` — Finite RAF & Scroll Choreography):**
     - Phối hợp cùng `hallmark/references/scroll-choreography.md` (`Pinned chapter`, `Scrub-linked headline`, `Progress spine`, `Sticky diptych`) và dùng `requestAnimationFrame` hữu hạn (tự hủy lượt cũ khi có thao tác mới) cho các chuyển cảnh phức tạp và carousel 2 chiều wrap trực tiếp.
  4. **`neon-orbit-border` (`E:\DONG_PHU\2A\skill\neon-orbit-border\SKILL.md` — Conic-Gradient `@property`):**
     - Tạo viền xoay `1.8s–2.4s` cho thẻ tiêu điểm, gói Pricing hoặc trạng thái đang chọn.
  5. **`uiverse-galaxy` (`C:\Users\htmts\.gemini\config\plugins\uiverse-galaxy\skills\uiverse-galaxy\SKILL.md` — 3.800+ Components):**
     - Tra cứu bằng `search.py` để lấy ý tưởng nút bấm, công tắc, thẻ tương tác cho phần +15–20% sáng tạo, sau đó chuẩn hóa toàn bộ màu/font về `:root` token theo chuẩn `hallmark`.
  6. **`hyperframes-animation` & `a11y-debugging` (`C:\Users\htmts\.gemini\skills\hyperframes-animation\SKILL.md`):**
     - Kiểm soát thời lượng (`--dur-micro: 120ms`, `--dur-short: 220ms`, `--dur-long: 420ms`), đường cong easing và kiểm thử tương phản / bàn phím trên 4 viewport.

## Review Focus

- **Nguy cơ 1 — Lặp giao diện giữa các mẫu (`Template Cloning`):** Khi chạy tự động nhiều mẫu, nếu bộ dựng chỉ thay chữ/màu trên cùng 1 khung HTML thì giao diện sẽ giống nhau. Giải pháp: Bắt buộc phân nhánh theo **12 Kiểu Kiến Trúc Giao Diện (12 Distinct Layout Archetypes)** + kiểm tra `DOM-Similarity < 45%` trước khi cho qua QA.
- **Nguy cơ 2 — Ảo giác / Bịa kết quả kiểm thử (`Hallucinated QA`):** Báo PASS khi chưa chạy trình duyệt thật hoặc khi video `.mp4` bị đen/trắng khung hình. Giải pháp: Mọi mẫu phải có file ảnh chụp thật ở 4 viewport (`1440×900`, `1024×768`, `768×1024`, `375×812`) và file `.mp4` `> 100 KB` được kiểm tra bằng `npm --prefix web run previews:check`.
- **Nguy cơ 3 — Quá tải tài nguyên máy & Giới hạn Deploy Vercel:** Nếu nhồi 20 mẫu/ngày trong 1 lần chạy, quá trình quay 20 video FFmpeg + build Next.js sẽ treo RAM/CPU hoặc chạm ngưỡng giới hạn deploy miễn phí/ngày của Vercel. Giải pháp: Chia thành các **Ca nhỏ (3 mẫu/ca)**, mỗi ca chạy trọn vẹn trong ~18–22 phút.
- **Nguy cơ 4 — Tràn ngang trên Mobile (`375px` / `320px`):** Font chữ `clamp()` quá lớn hoặc thanh điều hướng nhiều mục gây `scrollWidth > innerWidth`. Giải pháp: Kiểm tra tự động `overflowX === false` trên cả 4 viewport.
- **Nguy cơ 5 — Xung đột Git với file người dùng đang làm dở:** Luôn kiểm tra `git status` và chỉ `git add` đúng các file của mẫu vừa tạo theo `E:\DONG_PHU\2A\AGENTS.md`.

---

## Phân tích Năng lực Thực tế & Định mức Mỗi Ngày (Trung thực 100%)

### 1. Thời gian thực tế để làm 01 mẫu đạt chuẩn (Không làm ẩu, không rập khuôn)

| Bước công việc | Thời gian thực tế / 1 mẫu | Lý do kỹ thuật không thể cắt bớt |
| :--- | :--- | :--- |
| **1. Đọc Prompt + Phân tích Video/Poster + Tra cứu `uiverse-galaxy`** | `2.0 – 3.0 phút` | Phải đọc kỹ từng section trong `prompt_text`, lấy mã màu/font/video URL và chọn component phù hợp. |
| **2. Dựng mã nguồn độc bản (`index.html`, `styles.css`, `script.js`, docs) + Sáng tạo 15–20%** | `3.5 – 5.0 phút` | Viết cấu trúc DOM riêng biệt theo prompt, thêm hiệu ứng scroll/RAF hữu hạn, viết `README.md` & `CUSTOMISE.md`. |
| **3. Kiểm tra chống trùng DOM + QA 4 Viewport bằng Playwright** | `1.0 – 1.5 phút` | Mở trình duyệt thật kiểm tra `1440px`, `1024px`, `768px`, `375px`, kiểm tra console/pageerror/overflow. |
| **4. Đóng gói `.zip` + Quay Video Preview `.mp4` 15 giây (FFmpeg 30fps)** | `1.5 – 2.0 phút` | Riêng việc quay thật 15 giây trên trình duyệt + encode H.264 `.mp4` + xuất `.webp` mất tối thiểu 60–90 giây/mẫu. |
| **Tổng thời gian thực cho 01 mẫu chất lượng thật** | **`8.0 – 11.5 phút / mẫu`** | **1 Ca 3 mẫu mất khoảng `25 – 35 phút` (tính cả `next build` + `git push` + `vercel deploy`).** |

### 2. Tại sao KHÔNG NÊN ép chạy 20 mẫu/ngày (605 mẫu / 30 ngày)?

- Nếu ép chạy **20 mẫu MotionSites/ngày** + **5 mẫu Pinterest/ngày** = **25 mẫu/ngày**:
  1. **Rủi ro lặp giao diện 100%:** Không thể thiết kế tỉ mỉ 20 cấu trúc DOM hoàn toàn khác nhau mỗi ngày trong một lượt chạy tự động mà không rơi vào công thức lặp lại.
  2. **Quá tải dung lượng Git & Vercel:** 25 mẫu/ngày × 30 ngày = **750 video `.mp4`** (~1.2 GB dữ liệu nhị phân đẩy thẳng vào Git repo `2A`), khiến `git push` và `vercel deploy` bị nghẽn hoặc vượt quota.
  3. **Dễ sinh lỗi ảo giác:** Khi ngữ cảnh (context window) phải gánh cùng lúc 20 mẫu, AI sẽ cắt bớt chi tiết trong prompt và sinh code sơ sài.

### 3. Định mức Chuẩn Năng Lực (Khuyến nghị áp dụng cho Kế hoạch 30 Ngày)

| Phương án | Số mẫu MotionSites / ngày | Số ca / ngày | Tổng sản lượng 30 ngày | Đánh giá chất lượng & độ ổn định |
| :--- | :--- | :--- | :--- | :--- |
| **Phương án A (Khuyên dùng — Chất lượng Cao Nhất)** | **06 mẫu / ngày** (`2 Free + 4 Premium`) | **2 ca / ngày** (`06:00 sáng`: 3 mẫu, `15:00 chiều`: 3 mẫu) | **180 mẫu / tháng** *(Làm hết sạch 100% các mẫu xuất sắc nhất, hoàn tất toàn bộ 605 mẫu trong ~3 tháng)* | **Tuyệt đối an toàn:** Mỗi mẫu có cấu trúc riêng biệt, sáng tạo +15–20% rõ nét, 0% ảo giác, máy chạy nhẹ nhàng. |
| **Phương án B (Tăng tốc — Tối đa năng lực)** | **09 mẫu / ngày** (`3 Free + 6 Premium`) | **3 ca / ngày** (`06:00`, `14:00`, `21:00` — mỗi ca 3 mẫu) | **270 mẫu / tháng** *(Hoàn tất toàn bộ 605 mẫu trong ~2 tháng)* | **Tải cao nhưng kiểm soát được:** Nhờ tách thành 3 ca độc lập (mỗi ca chỉ làm 3 mẫu nên không bị tràn context). |
| **Phương án C (Duy trì nhịp hiện tại)** | **03 mẫu / ngày** (`1 Free + 2 Premium`) | **1 ca / ngày** (`06:00 sáng`: 3 mẫu) | **90 mẫu / tháng** *(Cộng với 5 mẫu Pinterest lúc 09:00 sáng = 8 mẫu/ngày = 240 mẫu/tháng)* | **Ổn định nhất** khi kết hợp song song với Agent Pinterest 09:00 sáng. |

---

## Lộ trình Thực thi 30 Ngày (Chia theo 12 Kiểu Kiến Trúc Giao Diện để Không Trùng Nhau)

### Task 1: Nâng cấp Cổng Chống Trùng Giao Diện (`DOM-Similarity Gate`) & Kết nối Skill (`uiverse-galaxy`, `neon-orbit-border`, `skill-morge`)

**Files:**
- Modify: `web/tools/agent-motionsites/auto-compiler.mjs`
- Modify: `web/tools/agent-motionsites/qa-verifier.mjs`
- Test: `node web/tools/agent-motionsites/qa-verifier.mjs --self-test`

**Interfaces:**
- Consumes: `motionsites-master-bank.json` (`items[].prompt_text`, `items[].videoPreviewUrl`, `items[].imagePreviewUrl`, `items[].category`, `items[].type`)
- Produces: `compileTemplateFromPrompt(item, pricing)` với **12 Archetypes riêng biệt** và `verifyTemplateDomUniqueness(slug)` đảm bảo độ trùng lặp cấu trúc DOM `< 45%`.

- [ ] **Step 1: Mở rộng `auto-compiler.mjs` lên 12 Archetypes riêng biệt + Tích hợp `uiverse-galaxy`, `neon-orbit-border`, `skill-morge`**
  1. `archetype-01-glow-bento`: Thẻ viền phát sáng `conic-gradient` + bộ điều chỉnh blur/palette trực tiếp.
  2. `archetype-02-interactive-calculator`: Bố cục 2 cột với bộ tính giá/ROI thời gian thực + 3 thẻ so sánh động.
  3. `archetype-03-architectural-footer-hub`: Bố cục Dual-Card sáng/tối tương phản + khối 3D nổi + chữ SVG co giãn toàn khung.
  4. `archetype-04-cinematic-inset-frame`: Khung video bo góc `rounded-[2rem]` lọt lòng + thanh nav treo đỉnh (`hanging pill`) + chữ kéo lên theo từng từ (`WordsPullUp`).
  5. `archetype-05-editorial-split-showcase`: Bố cục tạp chí 50/50 cố định cột trái (`sticky`), cuộn từng chương cột phải (`skill-morge` progress).
  6. `archetype-06-floating-saas-command`: Giao diện điều khiển SaaS với bảng phím tắt `Cmd+K` tương tác thật, chuyển tab live telemetry và biểu đồ SVG động.
  7. `archetype-07-kinetic-swiss-grid`: Lưới Brutalist/Swiss có đường kẻ mảnh `1px`, bộ lọc danh mục tức thời và chuyển động cuộn đồng bộ.
  8. `archetype-08-horizontal-product-carousel`: Carousel chuyển sản phẩm 2 chiều wrap trực tiếp theo đúng `skill-morge` (`morge.js` / `requestAnimationFrame` hữu hạn).
  9. `archetype-09-webgl-canvas-particles`: Nền hạt tương tác chuột bằng HTML5 `<canvas>` 2D/3D nhẹ + thẻ kính mờ (`glassmorphism`) và viền `neon-orbit-border`.
  10. `archetype-10-minimal-portfolio-case-study`: Hồ sơ năng lực nghệ sĩ/studio với hiệu ứng rèm mở ảnh theo vị trí cuộn (`scroll-linked reveal`) và xem nhanh dự án.
  11. `archetype-11-web3-tokenomics-terminal`: Bảng điều khiển tài chính/Web3 với bộ quy đổi tỷ giá trực tiếp, thanh tiến độ chu kỳ và bảng thông số `tabular-nums`.
  12. `archetype-12-interactive-pricing-comparison`: Bảng giá đa tầng chuyển đổi Tháng/Năm + bảng so sánh tính năng đóng/mở (`accordion`) + viền `neon-orbit-border` ở gói khuyên dùng.

- [x] **Step 2: Thêm kiểm tra chống trùng cấu trúc DOM trong `qa-verifier.mjs`**
  So sánh tập thẻ/class của mẫu mới với 15 mẫu gần nhất; báo FAIL ngay nếu trùng khung giao diện.

---

### Task 2: Lịch trình Sản xuất Cuốn chiếu 30 Ngày (Theo Thứ tự Ưu tiên Chất lượng)

- [ ] **Tuần 1 (Ngày 1 – Ngày 7):** Làm lần lượt các mẫu `[FREE-001]` đến `[FREE-021]` kết hợp `[PREMIUM-001]` đến `[PREMIUM-021]` (Ưu tiên nhóm Creative Studio, AI SaaS, Interactive Pricing/Sections: *Prisma Creative Studio, Wealth Builder, NeuralKinetics, Ethereal Minimalist, Cybernetic Grid, Lumina AI, Aura Studio...*).
- [ ] **Tuần 2 (Ngày 8 – Ngày 14):** Làm tiếp `[FREE-022]` đến `[FREE-042]` và `[PREMIUM-022]` đến `[PREMIUM-042]` (Nhóm Web3, Fintech, Developer Tools, Product Showcases).
- [ ] **Tuần 3 (Ngày 15 – Ngày 21):** Làm tiếp `[FREE-043]` đến `[FREE-063]` và `[PREMIUM-043]` đến `[PREMIUM-063]` (Nhóm Editorial, Fashion, Architecture, Luxury Agency).
- [ ] **Tuần 4 (Ngày 22 – Ngày 30):** Làm tiếp `[FREE-064]` đến `[FREE-090]` và `[PREMIUM-064]` đến `[PREMIUM-090]` + Tổng rà soát toàn bộ Catalog, kiểm tra toàn bộ `.mp4` và `.zip` trên `https://forgezone.store`.


## Tiến độ đã xác minh — 15/11/2026

- Hoàn thành Task 1 / Step 2: `qa-verifier.mjs` + test, tích hợp vào compiler trước ghi file/đóng gói và preview trước quay. Chi tiết thuật toán, lệnh chạy và giới hạn: `DOM-GATE.md`.
- Cổng dùng 15 source HTML sửa gần nhất; phép đo DOM ancestry/multiset Dice khác phép Jaccard trong ForgeScore cũ. Ngưỡng quyết định `<45%`; không quy đổi điểm giữa hai thuật toán.
- Kiểm thử tự động: 13/13 PASS; probe compiler reject thật giữ nguyên 7 hash source/demo/ZIP/catalog/state; probe preview reject giữ nguyên 995 tài nguyên. Lint: 0 error, 1 warning `vidCenter` có sẵn ngoài phần sửa.
- Quét sáu draft 11/11: `storybook` / `clothing-rail` bị gắn cờ 48.0%; `equilibrium`, `fashion-lookbook`, `balloon-drop`, `blog-showcase` qua riêng cổng DOM. Không sửa cấu trúc giả tạo để hạ điểm; hai mẫu bị gắn cờ cần đối chiếu hình ảnh trước khi quyết định dựng lại.
- ForgeScore cũ trả 97.5 cho sáu draft nhưng cả sáu đều thiếu WebP/MP4. Điểm này không phải chứng nhận nghiệm thu. Chưa chạy QA trình duyệt, kiểm font/tài sản, quay preview hoặc kiểm luồng tải trong lượt này.
- Task 1 / Step 1 và Task 2 vẫn chưa hoàn thành. Không deploy, không cập nhật trạng thái mẫu thành hoàn thành, không sửa source của các draft đang dở.
- Bằng chứng máy: `reviews/2026-11-15-dom-gate.json`, `2026-11-15-integration.json`, `2026-11-15-preview-preflight.json`, `2026-11-15-forgescore.json`.

- Kiểm toán độc lập (review tĩnh) phát hiện wrapper `display:contents` né gate. Đã tái hiện 35.714%, thêm test đỏ rồi sửa; test hồi quy cuối PASS. Việc tái chạy runtime vẫn do agent chính thực hiện, không gán independent runtime PASS.


## Tiến độ tiếp nối — 16/11/2026

- Sáu mẫu storybook, clothing-rail, fashion-lookbook, balloon-drop, blog-showcase và equilibrium đã hoàn thiện và deploy theo ủy quyền của chủ sản phẩm. Hồ sơ: `_design/motionsites-completion/deployment/deployment-report.json`; domain `https://forgezone.store`; deployment `dpl_EAivvBHxr9ooGvgacXvpuV1xThJd`. Checkpoint 15/11 ở trên là lịch sử, không mô tả trạng thái hiện tại.
- Chủ sản phẩm yêu cầu tiếp tục prompt khác, dùng prompt làm gợi ý và chỉnh/viết lại nguồn. Ca mới: vision-reveal (free), dreamcore-landing (premium), art-landing (premium); không sao chép thương hiệu hoặc media tham chiếu.
- Vision Reveal: nguồn riêng đã dựng, sáu file, so sánh poster với RAF hữu hạn, soạn brief cục bộ. QA và kiểm toán độc lập đang chạy; chưa tính mẫu mới hoàn thành hoặc deploy ca mới.


### Kết quả ca mới 16/11/2026 — ĐÃ DEPLOY

- [x] Vision Reveal (t332/free), Dreamcore Landing (t333/premium), Art Landing / Open Form (t334/premium): ba bộ nguồn độc lập dùng prompt làm ý tưởng, mỗi ZIP sáu file, v1.0.0.
- [XÁC MINH] QA Chromium/Firefox bốn khổ, kiểm toán độc lập Edge/Cốc Cốc; DOM gate qua ngưỡng45%, preview quay từ nguồn cuối, 18 file UTF-8 sạch. CLS tải ban đầu <0.1; Art mobile0.
- [XÁC MINH] ZIP cuối:18732 /19193 /19677 byte; tải lại Drive khớp SHA. 21 tệp online khớp nguồn, Vision miễn phí tải đúng ZIP; hai premium chặn anonymous401. 12 lượt demo online và24 lượt trang chi tiết/video online đều PASS. Build/typecheck và270 preview manifest PASS.
- Production READY: `dpl_DXzDPVk98LmVfNTFv77SngjXXjgZ`, https://forgezone.store. Sáu mẫu trước giữ nguyên mọi source/ZIP hash; deployment cũ được giữ lại.
- Hồ sơ: `_design/motionsites-next-batch/HANDOVER.md`. Tiến độ này thay trạng thái đang làm của ca mới ở checkpoint trên; không đánh dấu toàn bộ lịch30 ngày hoàn thành. Không có chứng nhận sáng tạo15% hay fidelity từ điểm heuristic.


### Ca B16/11/2026 — BA MẪU MỚI ĐÃ DEPLOY

- [x] Audio Showcase / Tonefield (t335/free), Urban Jungle (t336/premium), CoderCrest (t337/premium): nguồn độc lập từ ý tưởng prompt. Audio có3WAV tự tổng hợp; Urban cóplanner minh họa; Coder làformatter JSON hoạt động thật.
- [XÁC MINH] ZIP486240 /20043 /19455 byte, QA Chromium/Firefox4khổ, kiểm toán Edge/Cốc Cốc, CLS0 ở12ca tải ban đầu. UTF8:18filetext sạch, thêm3WAV gốc.
- [XÁC MINH] Preview15giây quay bản demo đúng nguồn;273recording khớpmanifest; build/typecheck PASS.24tệp online khớpSHA; ZIPfree đúnggói,2premium chặn anonymous401.12ca demo online và24ca trangchi tiết/video online PASS.
- Production READY `dpl_CPL2SYYTmELuXZfXErPBv2qzeNbi`, https://forgezone.store. Chín mẫu trước giữ nguyên mọi ZIP/source hash; deployment trước giữ lại; không Gitpush.
- Bằng chứng `_design/motionsites-batch-2026-11-16b/HANDOVER.md`. Ca ba mẫu đã hoàn tất; không đánh dấu cả lịch30ngày hoàn thành.


## Manual original batch — 2026-11-17

Completed and deployed t338/pixel-grid-hover (free), t339/clearinvoice-saas-hero and t340/acreage-farming (premium). Independent original source from prompt ideas; finalZIP/browser/Drive/live verification recorded in `_design/motionsites-batch-2026-11-17/HANDOVER.md`. Production `dpl_Fy8B3wH5bDqhFb9VBvHG4mgFPNZF`, READY at https://forgezone.store. Protected maintained sources; no automatic legacy rebuild.


## Manual original batch - 2026-11-17b

Hoan thanh t341/beauty-categories (free), t342/hr-saas-hero va t343/logoisum-video-agency (premium). Nguon doc lap tu goi y prompt; exactZIP/browser/Drive/live verified. Production dpl_Bbt4yUFzK3hsKNVjP19MLVauUQXa READY https://forgezone.store. Evidence: `_design/motionsites-batch-2026-11-17b/HANDOVER.md`. Maintained source protected; no legacy auto-rebuild.


## Ca17c / 17-11-2026

Hoàn thành t344/faq-cta (free), t345/wisa-space và t346/flowmate (premium), nguồn tự viết từ ý tưởng prompt. [XÁC MINH] ZIP/browser/Drive/preview/build/livePASS;282recordings;productionREADY dpl_8FpdMfgeRFN1GovX7uo7FJCKxzpC tại https://forgezone.store. Bảo toàn200file nguồn/ZIP của18mẫu trước. Hồ sơ: `_design/motionsites-batch-2026-11-17c/HANDOVER.md`. Không đánh dấu cả lịch30ngày hoàn tất.


## Ca 25-11-2026 (Thay đổi màu sắc & vật thể chủ đạo)

Hoàn thành `t347/harborline-404` (free — từ prompt `404`/`nexto-404`: đổi sang xanh hải đồ đêm + đồng hổ phách + ngọn hải đăng/la bàn SVG), `t348/kilnform-atelier` (premium — từ `liquid-glass-agency`: đổi sang giấy cát ấm + đất nung + 4 bình gốm kiến trúc SVG) và `t349/solgrid-dispatch` (premium — từ `9`/`web3-eos-hero`: đổi sang đá bazan ấm + đồng mặt trời + sơ đồ PV/inverter/pin LFP 6 cell SVG). [XÁC MINH] 6 file `< 20 KiB` ZIP (`18.900` / `20.118` / `19.949` B), DOM gate `< 45%` (`33.7%` / `25.5%` / `33.7%`), `check-template.mjs --motion-default-on` PASS Chromium/Firefox, Edge/Cốc Cốc tương tác + motion PASS, `285/285` recordings + `previews:check` + `typecheck` + `next build` PASS, Drive `286/286` khớp, production READY `dpl_66DXm1cD9nd7rQ3kUKoeXtbY9Sy8` tại `https://forgezone.store`. Hồ sơ: `_design/motionsites-batch-2026-11-25/HANDOVER.md`. Không Git push; chưa kiểm Safari/WebKit và phần cứng di động thật.


## Ca 26-11-2026 (Cập nhật 6 prompt mới + biến đổi màu sắc, vật thể & >= 20% cấu trúc)

Đồng bộ 6 prompt mới nhất từ MotionSites.ai (`athlete-profile`, `film-discs`, `crystal-scroll`, `work-stack`, `card-story`, `floor-picker`) vào `motionsites-master-bank.json` (748 mục). Hoàn thành `t350/loomfield-tapestry` (free — từ prompt `peculiar-atelier`: đổi sang chàm mực `#0E1420` + vàng nghệ `#E6A732` + đỏ đất madder + khung dệt Jacquard lò xo giảm chấn SVG), `t351/cinevault-reels` (premium — từ prompt mới `film-discs`: đổi sang espresso `#141110` + đỏ máy chiếu `#C2391F` + đồng bạc + máy chiếu 35mm 2 trục quay quán tính SVG & đổi tỷ lệ khung hình) và `t352/veranda-levels` (premium — từ prompt mới `floor-picker`: đổi sang đá vôi sáng `#F4F0E8` + xanh tuyết tùng `#1B4338` + đồng đất nung + mặt cắt gỗ CLT 6 tầng & quỹ đạo nắng SVG). [XÁC MINH] 6 file `< 20 KiB` ZIP (`20.380` / `19.970` / `20.057` B), DOM gate `< 45%` (`33.13%` / `38.93%` / `33.13%`), ForgeScore v2.0 `100/100` cả 3 mẫu, `check-template.mjs --motion-default-on` PASS Chromium `153` & Firefox `155`, tương tác + motion mặc định BẬT PASS trên Edge `158` & Cốc Cốc `156`, `288/288` recordings (`2 real clicks`/clip) + `check-memberships.cjs` (`2.275` checks) + `typecheck` + `next build` PASS, Drive `289/289` khớp, production READY `dpl_Ev7hneLzWnis4ZwhVGgcAUw6Bf3U` tại `https://forgezone.store`, 21/21 tài nguyên online khớp SHA-256, free `t350` tải đúng ZIP, premium `t351`/`t352` chặn ẩn danh `401`. Hồ sơ: `_design/motionsites-batch-2026-11-26/HANDOVER.md`. Không Git push; chưa kiểm Safari/WebKit thật và phần cứng di động thật.


## Ca B 26-11-2026 (Hoàn tất định mức 6/6 mẫu trong ngày — biến đổi màu sắc, vật thể & >= 20% cấu trúc)

Hoàn thành `t353/cipherloom-relay` (free — từ `vela-terms-hero`: đổi sang rừng thông tối `#0E1A18` + xanh ngọc bạc hà `#1B7A5C` + vàng chanh + bảng mạch định tuyến 3 nút SVG & đo entropy mật khẩu), `t354/trackline-dossier` (premium — từ prompt mới `athlete-profile`: đổi sang bê tông sân vận động sáng `#F2F3F0` + xanh coban `#1543A8` + sân điền kinh 400m & đồng hồ bấm giờ SVG theo 4 cự ly) và `t355/quartz-treasury` (premium — từ prompt mới `crystal-scroll`: đổi sang giấy ngà `#F6F3EC` + tím mận `#52234F` + vàng đất + thang kỳ hạn 4 bậc & lăng kính SVG + bảng phân bổ trực tiếp). [XÁC MINH] 6 file `< 20 KiB` ZIP (`19.023` / `18.728` / `19.494` B), DOM gate `< 45%` (`42.59%` / `43.60%` / `35.37%`), ForgeScore v2.0 `100/100` cả 3 mẫu, `check-template.mjs --motion-default-on` PASS Chromium `153` & Firefox `155`, tương tác + motion mặc định BẬT PASS trên Edge `158` & Cốc Cốc `156`, `291/291` recordings (`2 real clicks`/clip) + `check-memberships.cjs` (`2.298` checks) + `typecheck` + `next build` PASS, Drive `292/292` khớp, production READY `dpl_5WT26XX4gJPB6Jh3QLbpUZnNDggf` tại `https://forgezone.store`, 21/21 tài nguyên online khớp SHA-256, free `t353` tải đúng ZIP, premium `t354`/`t355` chặn ẩn danh `401`. Hồ sơ: `_design/motionsites-batch-2026-11-26b/HANDOVER.md`. Không Git push; chưa kiểm Safari/WebKit thật và phần cứng di động thật.


## Ca C 26-11-2026 (Tăng tốc Phương án B: 9/9 mẫu trong ngày — biến đổi màu sắc, vật thể & >= 20% cấu trúc)

Hoàn thành `t356/alder-fieldnotes` (free — từ `maya-lind-profile`: đổi sang xanh phiến đá đêm `#0F1722` + đồng hổ phách `#F0B443` + xanh ngọc `#5EEAD4` + máy hiện sóng SVG 16 dải tần, bản đồ đường đồng mức Bergen, 4 bước quy trình & xuất brief TXT cục bộ), `t357/sable-casedeck` (premium — từ prompt mới `work-stack`: đổi sang ô-liu khói `#171915` + đỏ son đất nung `#C83E1B` + xanh xô thơm + chồng 5 tấm dự án đẳng trục SVG chạy finite RAF, bộ lọc chuyên ngành, bảng danh mục triển lãm & xuất JSON cục bộ) và `t358/vellum-storyboard` (premium — từ prompt mới `card-story`: đổi sang sứ sáng `#F7F4EE` + xanh coban `#1D3C8A` + đỏ thẫm `#A82424` + lưới 9 thẻ nghiêng SVG, đồ thị đường cong cubic-bezier trực tiếp, chọn thời lượng & trình lập shot-list JSON cục bộ). [XÁC MINH] 6 file `< 20 KiB` ZIP (`20.207` / `20.265` / `20.104` B), DOM gate `< 45%` (`21.59%` / `24.11%` / `31.49%`), ForgeScore v2.0 `100/100` cả 3 mẫu, `check-template.mjs --motion-default-on` PASS Chromium `153.0.8010.12` & Firefox `155.0`, tương tác + motion mặc định BẬT PASS trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`, `294/294` recordings (`179.12 MiB`, `2 real clicks`/clip) + `check-memberships.cjs` (`2.321` checks) + `typecheck` + `next build` PASS, Drive `295/295` khớp, production READY `dpl_zJeBhoqKv8hqs6Bf9gNPvtZtW4YW` tại `https://forgezone.store`, 21/21 tài nguyên online khớp SHA-256, free `t356` tải đúng ZIP qua `302 -> 200`, premium `t357`/`t358` chặn ẩn danh `401`, `9/9` demo & trang chi tiết/video online PASS trên Edge/Cốc Cốc/Firefox. Hồ sơ: `_design/motionsites-batch-2026-11-26c/HANDOVER.md`. Không Git push; chưa kiểm Safari/WebKit thật, phần cứng di động thật và thanh toán trả phí thật.


## Ca D 26-11-2026 (Mở rộng 12/12 mẫu trong ngày — biến đổi màu sắc, vật thể & >= 20% cấu trúc)

Hoàn thành `t359/oakhaven-dispatch` (free — từ `norva-staffing-hero`: đổi sang đá sa thạch sáng `#F5F1E8` + xanh tín hiệu `#175C43` + vàng đất + sơ đồ tuyến đường sắt 4 phân khu đẳng trục SVG chạy finite RAF, bộ ước tính giờ công theo ca kíp `<table>` & xuất phiếu gọi kíp TXT cục bộ), `t360/cirrus-passring` (premium — từ `card-ring`: đổi sang chàm đêm sâu `#0C1224` + xanh ngọc bạc hà `#2ED6A1` + vòng quỹ đạo elip 5 thẻ hội viên SVG xoay finite RAF, spotlight thành viên, bảng gói thành viên & xuất thẻ JSON cục bộ) và `t361/almanac-twelve` (premium — từ `year-recap`: đổi sang giấy báo kem `#F6F2EA` + đỏ rượu vang `#7A1C38` + xanh Phổ + dải 6 áp phích halftone SVG trượt theo thước chia vạch tháng & thanh kéo `<input type="range">`, đánh dấu chương & xuất danh sách đọc TXT cục bộ). [XÁC MINH] 6 file `< 20 KiB` ZIP (`17.529` / `18.201` / `18.444` B), DOM gate `< 45%` (`41.29%` / `44.81%` / `39.09%`), ForgeScore v2.0 `100/100` cả 3 mẫu, `check-template.mjs --motion-default-on` PASS Chromium `153.0.8010.12` & Firefox `155.0`, tương tác + motion mặc định BẬT PASS trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`, `297/297` recordings (`180.59 MiB`, `2 real clicks`/clip) + `check-memberships.cjs` (`2.344` checks) + `typecheck` + `next build` PASS, Drive `298/298` khớp, production READY `dpl_6rpRDmeU8dZrECh9voqxjENUayRs` tại `https://forgezone.store`, 21/21 tài nguyên online khớp SHA-256, free `t359` tải đúng ZIP (`17.529` B), premium `t360`/`t361` chặn ẩn danh `401`, `9/9` demo & trang chi tiết/video online PASS trên Edge/Cốc Cốc/Firefox. Hồ sơ: `_design/motionsites-batch-2026-11-26d/HANDOVER.md`. Không Git push; chưa kiểm Safari/WebKit thật, phần cứng di động thật và thanh toán trả phí thật.


## Ca E 26-11-2026 (Mở rộng 15/15 mẫu trong ngày — biến đổi màu sắc, vật thể & >= 20% cấu trúc)

Hoàn thành `t362/solstice-colophon` (free — từ `vantix-footer`: đổi sang đá vôi sáng `#F4F1EA` + nâu đồng `#A63D14` + xanh thông `#1C3B32` + vòm quỹ đạo mặt trời 4 múi giờ SVG chạy finite RAF, hub 3 cột khắc chữ dọc `SOLSTICE`, 3 phạm vi dịch vụ + `<dl>` vận hành & xuất danh thiếp TXT cục bộ), `t363/maritime-drop` (premium — từ `sale-ring`: đổi sang rêu tối `#131915` + vàng cúc tín hiệu `#E8A427` + san hô dịu + 4 bản vẽ cắt may áo kỹ thuật SVG bao quanh bởi vòng chữ ma trận điểm xoay finite RAF, chọn size S–XL tô sáng bảng thông số đo `<table>` & xuất phiếu hỏi hàng TXT cục bộ) và `t364/bastion-chronicle` (premium — từ `dragon-knight`: đổi sang ngà băng sáng `#F3F5F7` + đá phiến sắt `#22354A` + ngọc lục bảo `#135E54` + cầu pháo đài & tháp canh khắc gỗ SVG kèm huy chương 5 hồi xoay finite RAF, từ điển địa danh `<dl>`/`<details>`, danh sách theo dõi tiến độ đọc `<progress>` & xuất ghi chú cốt truyện TXT cục bộ). [XÁC MINH] 6 file `< 20 KiB` ZIP (`17.192` / `17.981` / `18.024` B), DOM gate `< 45%` (`40.65%` / `40.89%` / `42.92%`), ForgeScore v2.0 chuẩn Vàng (`100` / `98.5` / `98.5`), `check-template.mjs --motion-default-on` PASS Chromium `153.0.8010.12` & Firefox `155.0`, tương tác + motion mặc định BẬT PASS trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`, `300/300` recordings (`181.86 MiB`, `2 real clicks`/clip) + `check-memberships.cjs` (`2.367` checks) + `typecheck` + `next build` PASS, Drive `301/301` khớp, production READY `dpl_5CGdpqDRKTnNX8bTMvo6r3HtpTYD` tại `https://forgezone.store`, 21/21 tài nguyên online khớp SHA-256, free `t362` tải đúng ZIP (`17.192` B), premium `t363`/`t364` chặn ẩn danh `401`, `9/9` demo & trang chi tiết/video online PASS trên Edge/Cốc Cốc/Firefox. Hồ sơ: `_design/motionsites-batch-2026-11-26e/HANDOVER.md`. Không Git push; chưa kiểm Safari/WebKit thật, phần cứng di động thật và thanh toán trả phí thật.


## Ca F 26-11-2026 (Mở rộng 18/18 mẫu trong ngày — biến đổi màu sắc, vật thể & >= 20% cấu trúc)

Hoàn thành `t365/caliper-wrist` (free — từ `wellness-device`: đổi sang sứ linen sáng `#F6F3ED` + đất nung `#9E3A1E` + xanh khuynh diệp `#1F5B48` + mặt đồng hồ cảm biến quang học PPG đeo tay SVG xoay finite RAF qua 4 kênh đo, bộ mô phỏng điểm sẵn sàng bằng 2 thanh trượt `<input type="range">`, 3 `<article>` cấu tạo phần cứng, `<dl>`/`<details>` kiểm chuẩn & xuất phiếu thông số TXT cục bộ), `t366/meridian-talent` (premium — từ `grow-ai-hero`: đổi sang kem thạch cao `#F5F2EA` + tím mận `#4B1D4E` + hổ phách `#8C4F00` + giao diện 2 cột bất đối xứng với danh sách bước dọc & dải tuyển dụng 4 chặng SVG chạy finite RAF, form `<select>`/`<output>` tính giờ phỏng vấn `<table>`, trích dẫn `<blockquote>` & khung xem trước `<pre>` xuất hồ sơ JSON cục bộ) và `t367/courtline-pro` (premium — từ `slam-dunk-hero`: đổi sang đá phiến xanh đêm `#0E171D` + vàng chanh `#D7F25A` + đất nung `#FF9A6E` + bản vẽ bóng thi đấu & vạch cung sân gỗ SVG xoay finite RAF qua 4 phiên bản, bộ chọn mặt sân `<fieldset>` cập nhật PSI/độ nảy/`<meter>`, 4 `<article>` sản phẩm, bảng thông số `<table>` tự tô sáng & xuất phiếu trang bị đội TXT cục bộ). [XÁC MINH] 6 file `< 20 KiB` ZIP (`17.663` / `18.421` / `17.854` B), DOM gate `< 45%` (`42.24%` / `38.43%` / `43.96%`), ForgeScore v2.0 chuẩn Vàng (`97` / `97` / `98.5`), `check-template.mjs --motion-default-on` PASS Chromium `153.0.8010.12` & Firefox `155.0`, tương tác + motion mặc định BẬT PASS trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`, `303/303` recordings (`183.16 MiB`, `2 real clicks`/clip) + `check-memberships.cjs` (`2.390` checks) + `typecheck` + `next build` PASS, Drive `304/304` khớp, production READY `dpl_9LBoSR49A6K69Y6bhnJrqPCihWuV` tại `https://forgezone.store`, 21/21 tài nguyên online khớp SHA-256, free `t365` tải đúng ZIP (`17.663` B), premium `t366`/`t367` chặn ẩn danh `401`, `9/9` demo & trang chi tiết/video online (`readyState: 4`) PASS trên Edge/Cốc Cốc/Firefox. Hồ sơ: `_design/motionsites-batch-2026-11-26f/HANDOVER.md`. Không Git push; chưa kiểm Safari/WebKit thật, phần cứng di động thật và thanh toán trả phí thật.


## Ca G 26-11-2026 (Mở rộng 21/21 mẫu trong ngày — biến đổi màu sắc, vật thể & >= 20% cấu trúc)

Hoàn thành `t368/barometer-bay` (free — từ `forecast-center`: đổi sang nền cát hải đồ sáng `#F4F2EC` + xanh hải quân `#12324A` + hổ phách `#8C4700` + biểu đồ đường áp suất 6 ngày SVG chạy finite RAF qua 4 trạm khí tượng ven biển, nút chuyển đổi `°C / °F` toàn trang, bảng tổng hợp 6 ngày `<table>`, 3 cảm biến `<ol>` & xuất bản tin TXT cục bộ), `t369/foliodeck-stage` (premium — từ `pro-ai-deck`: đổi sang xanh rừng vân sam `#0D1916` + vàng giấy da `#E8C56E` + xanh ngọc `#6ED6B2` + sân khấu trình chiếu 5 trang slide với đèn lồng hình học SVG chạy finite RAF, điều hướng phím mũi tên & `<progress>`, gợi ý diễn giả `<blockquote>`, vùng ghi chú `<textarea>` & xuất kịch bản `.md` cục bộ) và `t370/kinetix-gantry` (premium — từ `automation-machines-hero`: đổi sang bê tông kỹ thuật sáng `#EEECE6` + than thép `#1E2429` + đỏ son `#B33616` + coban `#1E4D7A` + cánh tay robot 2 khớp động học SVG xoay finite RAF qua 4 chế độ trạm, form `<fieldset>` (`Demo only`) tính sản lượng chu kỳ & `<meter>`, ma trận 3 gói `<table>`, 3 `<details>` tiêu chuẩn & xuất cấu hình JSON cục bộ). [XÁC MINH] 6 file `< 18 KiB` ZIP (`17.921` / `17.965` / `17.917` B), DOM gate `< 45%` (`33.45%` / `43.60%` / `33.45%`), **ForgeScore v2.0 `100/100`** (`0` điểm trừ cả 3 mẫu), `check-template.mjs --motion-default-on` PASS Chromium `153.0.8010.12` & Firefox `155.0`, tương tác + motion mặc định BẬT PASS trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`, `306/306` recordings (`184.52 MiB`, `2 real clicks`/clip) + `check-memberships.cjs` (`2.413` checks) + `typecheck` + `next build` PASS, Drive `307/307` khớp, production READY `dpl_DB2VHJN3A4okPNTGESJQdj8GEtyt` tại `https://forgezone.store`, 21/21 tài nguyên online khớp SHA-256, free `t368` tải đúng ZIP (`17.921` B), premium `t369`/`t370` chặn ẩn danh `401`, `9/9` demo & trang chi tiết/video online (`readyState: 4`) PASS trên Edge/Cốc Cốc/Firefox. Hồ sơ: `_design/motionsites-batch-2026-11-26g/HANDOVER.md`. Không Git push; chưa kiểm Safari/WebKit thật, phần cứng di động thật và thanh toán trả phí thật.


## Ca H 26-11-2026 (Mở rộng 24/24 mẫu trong ngày — biến đổi màu sắc, vật thể & >= 20% cấu trúc)

Hoàn thành `t371/wayfarer-ledger` (free — từ `ai-trip-planner`: đổi sang xanh lam chạng vạng `#0F1A2B` + cam đèn lồng `#F2B263` + xanh bạc hà `#7DE0C3` + bản đồ địa hình đường sắt chậm SVG chạy finite RAF qua 4 hành lang `Kyoto`/`Bergen`/`Lisbon`/`Zurich`, nút đổi số ngày `3/5/7` cập nhật chặng dừng `<ol>`, khung ghi chú `<textarea>`, thẻ ghi chú vận chuyển `<dl>` & xuất sổ hành trình `.txt` cục bộ), `t372/gridpress-studio` (premium — từ `social-media-posts-hero`: đổi sang giấy lưu trữ sáng `#F5F3EE` + xanh coban `#183B78` + đỏ son `#A82E18` + tường 6 khung in thử SVG kèm kính ngắm nét đứt chạy finite RAF, chuyển tỷ lệ `1:1 / 4:5 / 16:9` đồng bộ bảng lịch đăng `<table>`, 3 `<article>` nguyên tắc lưới, đặc tả bàn giao `<dl>` & xuất brief `.json` cục bộ) và `t373/aegis-mesh` (premium — từ `imperial-vpn`: đổi sang than chì obsidian `#10151C` + đồng champagne `#E3C179` + ngọc lục bảo `#5CE0A8` + khiên lục giác mật mã & lưới chuyển tiếp 4 nút SVG chạy finite RAF qua `Zurich`/`Reykjavik`/`Tokyo`/`Toronto`, form `<fieldset>` (`Demo only`) chọn thuật toán mã hoá + dual-hop/kill-switch tính `<output>` RTT & `<meter>`, 3 `<article>` kiểm toán, trích dẫn `<blockquote>` & xuất file cấu hình WireGuard mẫu `.conf.txt` cục bộ). [XÁC MINH] 6 file `< 20 KiB` ZIP (`18.579` / `18.184` / `20.291` B), DOM gate `< 45%` (`35.36%` / `40.33%` / `26.28%`), **ForgeScore v2.0 `100/100`** (`0` điểm trừ cả 3 mẫu), `check-template.mjs --motion-default-on` PASS Chromium `153.0.8010.12` & Firefox `155.0`, tương tác + motion mặc định BẬT PASS trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`, `309/309` recordings (`186.00 MiB`, `2 real clicks`/clip) + `check-memberships.cjs` (`2.436` checks) + `typecheck` + `next build` PASS, Drive `310/310` khớp, production READY `dpl_EbWCKhx4RARXuDmX4ruPtEvpkkbQ` tại `https://forgezone.store`, 21/21 tài nguyên online khớp SHA-256, free `t371` tải đúng ZIP (`18.579` B), premium `t372`/`t373` chặn ẩn danh `401`, `9/9` demo & trang chi tiết/video online (`readyState >= 3`) PASS trên Edge/Cốc Cốc/Firefox. Hồ sơ: `_design/motionsites-batch-2026-11-26h/HANDOVER.md`. Không Git push; chưa kiểm Safari/WebKit thật, phần cứng di động thật và thanh toán trả phí thật.


## Ca I 26-11-2026 (Mở rộng 27/27 mẫu trong ngày — biến đổi màu sắc, vật thể & >= 20% cấu trúc)

Hoàn thành `t374/sunwell-foundry` (free — từ `immersive-ocean`: đổi sang đá travertine sáng `#F6F3EC` + xanh biển sâu `#0E4D5C` + đất nung `#B84422` + bố cục 2 cột biên tập với mặt cắt giếng trời lăng kính SVG chạy finite RAF qua 4 công trình, thanh công cụ tính độ rọi mặt trời `<form>` (`Demo only`, `<input type="range">`, `<select>`, `<output>`, `<meter>`), 3 `<article>` lĩnh vực & xuất hồ sơ `.txt` cục bộ), `t375/aeris-plenum` (premium — từ `reveal-hero`: đổi sang đá phiến đêm `#0F171A` + bạc hà băng `#6FE3C1` + đồng ấm `#E5A25D` + hồ sơ kỹ thuật 2 cột với mặt cắt buồng lọc dòng tầng SVG chạy finite RAF qua 4 mức ồn `18/24/31/42 dBA`, bảng tính ACH & thời gian lọc 4 diện tích phòng `<table>` cập nhật trực tiếp, 3 tầng lọc & xuất thông số `.json` cục bộ) và `t376/verbena-apothecary` (premium — từ `luxury-editorial-ecommerce-design`: đổi sang thạch cao ấm `#F3EFE7` + xanh ô-liu rừng `#243B2E` + hổ phách `#7D450D` + mận `#61243E` + kệ 4 lọ tinh chất SVG với khung chọn trượt finite RAF, nút đổi dung tích `50 ml Glass / 100 ml Refill` cập nhật giá & lượng thủy tinh tiết kiệm, khay mẫu cục bộ, 3 bước dưỡng & xuất danh mục `.txt`). [XÁC MINH] 6 file `< 19 KiB` ZIP (`17.583` / `17.424` / `18.331` B), DOM gate `< 45%` (`24.28%` / `28.31%` / `34.12%`), **ForgeScore v2.0 `100/100`** (`0` điểm trừ cả 3 mẫu), `check-template.mjs --motion-default-on` PASS Chromium `153.0.8010.12` & Firefox `155.0`, tương tác + motion mặc định BẬT PASS trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`, `312/312` recordings (`187.46 MiB`, `2 real clicks`/clip) + `check-memberships.cjs` (`2.459` checks) + `typecheck` + `next build` PASS, Drive `313/313` khớp, production READY `dpl_5GrpVqZhtektmyK3xEdtb7VgcsbP` tại `https://forgezone.store`, 21/21 tài nguyên online khớp SHA-256, free `t374` tải đúng ZIP (`17.583` B), premium `t375`/`t376` chặn ẩn danh `401`, `9/9` demo & trang chi tiết/video online (`readyState: 4`) PASS trên Edge/Cốc Cốc/Firefox. Hồ sơ: `_design/motionsites-batch-2026-11-26i/HANDOVER.md`. Không Git push; chưa kiểm Safari/WebKit thật, phần cứng di động thật và thanh toán trả phí thật.


## Ca J 26-11-2026 (Chốt tròn 30/30 mẫu trong ngày — biến đổi màu sắc, vật thể & >= 20% cấu trúc)

Hoàn thành `t377/monograph-press` (free — từ `tech-noir-about`: đổi sang giấy báo ấm `#F5F2EB` + xanh Phổ `#16335B` + nâu gỉ `#9B3D12` + bố cục broadsheet có sidebar imprint, thanh trượt máy in chữ đồng SVG chạy finite RAF qua 4 điều khoản hiến chương, thanh `<progress>`, bảng so sánh `<table>`, `<blockquote>` & xuất `.txt` cục bộ), `t378/draftline-atelier` (premium — từ prompt `5` *Glassmorphism Agency Hero*: đổi sang giấy vẽ kiến trúc sáng `#F2F4F0` + xanh thông `#12453B` + đỏ son `#B03318` + thước đo góc bản vẽ SVG xoay finite RAF qua 4 sprint, lưới 2×2 `<article>`, bộ ước tính phạm vi `<form>` (`Demo only`, radio/checkbox/`<output>`/`<meter>`), `<dl>` hồ sơ khách hàng & xuất `.json` cục bộ) và `t379/relayforge-ops` (premium — từ prompt `10` *AI Automation Hero*: đổi sang nền đêm obsidian `#141218` + vàng cúc `#F0B85A` + xanh ngọc `#6BE0D4` + đường ống sự kiện 4 nút SVG chạy finite RAF, khung xem trước `<pre>` YAML khai báo tự cập nhật, `<details>` độ tin cậy, bảng giá 3 gói chuyển Tháng/Năm (-20%) & xuất `.yaml.txt` cục bộ). [XÁC MINH] 6 file `< 18 KiB` ZIP (`17.058` / `17.442` / `17.250` B), DOM gate `< 45%` (`27.70%` / `34.90%` / `32.67%`), **ForgeScore v2.0 `100/100`** (`0` điểm trừ cả 3 mẫu), `check-template.mjs --motion-default-on` PASS Chromium `153.0.8010.12` & Firefox `155.0`, tương tác + motion mặc định BẬT PASS trên Edge `158.0.4370.33` & Cốc Cốc `156.0.8078.102`, `315/315` recordings (`188.76 MiB`, `2 real clicks`/clip) + `check-memberships.cjs` (`2.482` checks) + `typecheck` + `next build` PASS, Drive `316/316` khớp, production READY `dpl_9g3VbVxzeeiE6sNVRUgCuMH9ccSA` tại `https://forgezone.store`, 21/21 tài nguyên online khớp SHA-256, free `t377` tải đúng ZIP (`17.058` B), premium `t378`/`t379` chặn ẩn danh `401`, `9/9` demo & trang chi tiết/video online (`readyState: 4`) PASS trên Edge/Cốc Cốc/Firefox. Hồ sơ: `_design/motionsites-batch-2026-11-26j/HANDOVER.md`. Đã đồng bộ commit & push phạm vi Ca J; chưa kiểm Safari/WebKit thật, phần cứng di động thật và thanh toán trả phí thật.
